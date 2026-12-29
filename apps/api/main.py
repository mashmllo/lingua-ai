import hashlib
import json
import logging
import os
import secrets
import time
from threading import BoundedSemaphore
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from sqlalchemy.exc import IntegrityError
from pydantic import Field, SecretStr
from contextlib import asynccontextmanager
from typing import Literal

from fastapi import BackgroundTasks, FastAPI, HTTPException, Request, Response
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, StrictBool, model_validator
from sqlalchemy import text

from .db import database, migrate
from . import speech, language, evidence
from starlette.concurrency import run_in_threadpool

TTL = 7 * 86400
hasher = PasswordHasher()
dummy = hasher.hash(secrets.token_urlsafe())
slots = BoundedSemaphore(2)


class Strict(BaseModel):
    model_config = ConfigDict(extra="forbid")


class Preferences(Strict):
    language: Literal["en-SG", "zh-SG"]
    mode: Literal["text", "selection"]
    large: StrictBool
    contrast: StrictBool
    onboarded: StrictBool


class Credentials(Strict):
    username: str = Field(pattern=r"^[a-zA-Z0-9_-]{3,32}$")
    password: SecretStr = Field(min_length=12, max_length=128)


class Input(Strict):
    mode: Literal["text", "selection", "speech"]
    value: str | None


class Recognition(Strict):
    status: Literal["confirmed", "uncertain", "failed"]
    transcript: str | None
    providerVersion: str


class Attempt(Strict):
    input: Input
    recognition: Recognition | None
    skipped: StrictBool

    @model_validator(mode="after")
    def check_source(self):
        if self.input.mode == "speech":
            if self.input.value is not None or not self.recognition or not self.recognition.providerVersion.strip():
                raise ValueError("Missing speech provenance")
        elif self.recognition:
            raise ValueError("Unexpected recognition")
        return self


def digest(token):
    return hashlib.sha256(token.encode()).hexdigest()


@asynccontextmanager
async def lifespan(app):
    engine = database()
    migrate(engine)
    app.state.engine = engine
    yield
    engine.dispose()


app = FastAPI(lifespan=lifespan)


@app.post("/api/language")
def analyze_text(message: language.Message):
    try:
        return language.describe(message.text)
    except ValueError:
        raise HTTPException(422, "Enter words") from None


@app.post("/api/speech")
async def analyze_speech(request: Request):
    if request.headers.get("x-audio-consent") != "local-once":
        raise HTTPException(403, "Local processing requires permission")
    if request.headers.get("content-type") != "application/octet-stream":
        raise HTTPException(415, "Expected 16 kHz mono PCM")
    raw = bytearray()
    async for chunk in request.stream():
        if len(raw) + len(chunk) > speech.LIMIT:
            raise HTTPException(413, "Maximum 15 seconds")
        raw.extend(chunk)
    if len(raw) < 8000 or len(raw) % 2:
        raise HTTPException(422, "Invalid or short sample")
    if not speech.capacity.acquire(blocking=False):
        raise HTTPException(429, "Please retry shortly")
    try:
        return await run_in_threadpool(speech.analyze, bytes(raw))
    finally:
        speech.capacity.release()


@app.middleware("http")
async def audit(request: Request, next_handler):
    if request.method not in ("GET", "HEAD") and request.headers.get("x-lingua") != "demo":
        return JSONResponse({"detail": "Missing demo header"}, 403)
    response = await next_handler(request)
    response.headers["Cache-Control"] = "no-store"
    logging.getLogger("uvicorn.error").info(json.dumps({
        "method": request.method, "route": getattr(request.scope.get("route"), "path", "unknown"),
        "status": response.status_code,
    }))
    return response


@app.exception_handler(RequestValidationError)
async def invalid(request, exc):
    return JSONResponse({"detail": "Check the supplied fields and supported choices."}, 422)


class EvidenceQuery(Strict):
    query: str = Field(min_length=1, max_length=180, pattern=r"\S")


@app.post("/api/evidence")
def lookup(body: EvidenceQuery):
    return evidence.search(body.query)


@app.get("/api/health")
def health():
    with app.state.engine.connect() as conn:
        conn.execute(text("SELECT 1"))
    return {"status": "ok", "database": app.state.engine.dialect.name}


def cleanup(engine):
    with engine.begin() as conn:
        conn.execute(text("DELETE FROM profiles WHERE expires <= :now"), {"now": int(time.time())})


def current(request):
    return dict(key=digest(request.cookies.get("lingua", "")), now=int(time.time()))


def issue(conn, response, tasks, username=None):
    token = secrets.token_urlsafe(32)
    conn.execute(text("INSERT INTO profiles(token_hash, expires, username) VALUES (:key,:expires,:user)"),
                 dict(key=digest(token), expires=int(time.time()) + TTL, user=username))
    response.set_cookie("lingua", token, httponly=True, samesite="strict",
                        secure=os.getenv("COOKIE_SECURE") == "1", max_age=TTL)
    tasks.add_task(cleanup, app.state.engine)


@app.get("/api/account")
def account(request: Request):
    with app.state.engine.connect() as conn:
        params = current(request)
        row = conn.execute(text(
            "SELECT username FROM profiles WHERE token_hash=:key AND expires>:now"), params).first()
        return {"username": row.username if row else None,
                "practice_scope": digest("practice:" + params["key"]) if row else None}


@app.post("/api/account/{action}")
def authenticate(action: Literal["register", "login"], credentials: Credentials,
                 request: Request, response: Response, tasks: BackgroundTasks):
    username = credentials.username.lower()
    password = credentials.password.get_secret_value()
    if not slots.acquire(blocking=False):
        raise HTTPException(429, "Try again shortly")
    try:
        with app.state.engine.begin() as conn:
            if action == "register":
                prefs = conn.execute(text("""SELECT language, mode, large, contrast, onboarded
                    FROM profiles WHERE token_hash=:key AND expires>:now AND username IS NULL"""),
                    current(request)).mappings().first()
                if not prefs:
                    raise HTTPException(401, "Start a guest session first")
                try:
                    conn.execute(text("INSERT INTO accounts VALUES (:name,:hash,:prefs)"), dict(
                        name=username, hash=hasher.hash(password), prefs=json.dumps(dict(prefs))))
                except IntegrityError:
                    raise HTTPException(409, "Choose another username") from None
            else:
                stored = conn.scalar(text("SELECT password_hash FROM accounts WHERE username=:name"),
                                     dict(name=username))
                try:
                    hasher.verify(stored or dummy, password)
                except VerifyMismatchError:
                    raise HTTPException(401, "Check username and password") from None
                if not stored:
                    raise HTTPException(401, "Check username and password")
            conn.execute(text("DELETE FROM profiles WHERE token_hash=:key"), current(request))
            issue(conn, response, tasks, username)
    finally:
        slots.release()
    return {"username": username}


@app.delete("/api/account")
def delete_account(request: Request, response: Response):
    with app.state.engine.begin() as conn:
        deleted = conn.execute(text("""DELETE FROM accounts WHERE username=(
            SELECT username FROM profiles WHERE token_hash=:key AND expires>:now)"""), current(request))
        if not deleted.rowcount:
            raise HTTPException(401, "Sign in first")
    response.delete_cookie("lingua")
    return {"deleted": True}


@app.post("/api/session")
def start(request: Request, response: Response, tasks: BackgroundTasks):
    token = request.cookies.get("lingua", "")
    now = int(time.time())
    with app.state.engine.begin() as conn:
        row = conn.execute(text("SELECT * FROM profiles WHERE token_hash=:key AND expires>:now"),
                           {"key": digest(token), "now": now}).mappings().first()
        if not row:
            issue(conn, response, tasks)
            return dict(language="en-SG", mode="text", large=False, contrast=False, onboarded=False)
        if row["username"]:
            row = json.loads(conn.scalar(text("SELECT preferences FROM accounts WHERE username=:name"),
                                         dict(name=row["username"])))
        # SQLite returns raw SQL booleans as 0/1. Keep the JSON contract identical.
        return {k: bool(row[k]) if k in ("large", "contrast", "onboarded") else row[k]
                for k in Preferences.model_fields}


@app.put("/api/preferences")
def save(request: Request, prefs: Preferences):
    with app.state.engine.begin() as conn:
        user = conn.scalar(text("SELECT username FROM profiles WHERE token_hash=:key AND expires>:now"),
                           current(request))
        if user:
            conn.execute(text("UPDATE accounts SET preferences=:prefs WHERE username=:name"),
                         dict(prefs=prefs.model_dump_json(), name=user))
            return prefs
        updated = conn.execute(text("""UPDATE profiles SET language=:language, mode=:mode,
            large=:large, contrast=:contrast, onboarded=:onboarded
            WHERE token_hash=:key AND expires>:now"""),
            dict(**prefs.model_dump(), key=digest(request.cookies.get("lingua", "")), now=int(time.time())))
        if not updated.rowcount:
            raise HTTPException(401, "Session expired")
    return prefs


@app.delete("/api/session")
def end(request: Request, response: Response):
    with app.state.engine.begin() as conn:
        conn.execute(text("DELETE FROM profiles WHERE token_hash=:key"),
                     {"key": digest(request.cookies.get("lingua", ""))})
    response.delete_cookie("lingua")
    return {"deleted": True}


@app.post("/api/eligibility")
def eligibility(attempt: Attempt):
    recognition = attempt.recognition
    if attempt.skipped:
        return dict(status="not_evaluated", reason="user_skipped")
    if recognition and recognition.status != "confirmed":
        return dict(status="uncertain", reason="recognition_needs_confirmation")
    value = recognition.transcript if recognition else attempt.input.value
    if not value or not value.strip():
        return dict(status="not_evaluated", reason="no_response")
    return dict(status="ready_for_evaluation", reason="explicit_input_available")
