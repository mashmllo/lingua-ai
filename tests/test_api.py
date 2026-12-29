import json
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from apps.api.main import app

headers = {"X-Lingua": "demo"}


@pytest.fixture
def client(tmp_path, monkeypatch):
    import os
    monkeypatch.setenv("DATABASE_URL", os.getenv("TEST_DATABASE_URL", f"sqlite:///{tmp_path}/test.db"))
    with TestClient(app, headers=headers) as c:
        yield c


def test_contract(client):
    for example in json.loads(Path("data/synthetic/response-cases.json").read_text()):
        assert client.post("/api/eligibility", json=example["response"]).json() == example["expected"]
    assert client.post("/api/eligibility", json={"input":"private"}).status_code == 422


def test_ownership(client):
    assert client.get("/api/health").json()["status"] == "ok"
    prefs = client.post("/api/session").json()
    first = client.cookies["lingua"]
    prefs["large"] = True
    assert client.put("/api/preferences", json=prefs).status_code == 200
    restored = client.post("/api/session").json()
    assert restored == prefs
    assert restored["large"] is True
    assert client.put("/api/preferences", json=restored).status_code == 200
    assert client.put("/api/preferences", json=dict(prefs, language="xx")).status_code == 422
    client.cookies.clear()
    assert client.put("/api/preferences", json=prefs).status_code == 401
    assert not client.post("/api/session").json()["large"]
    client.delete("/api/session")
    client.cookies.set("lingua", first)
    assert client.post("/api/session").json()["large"]
    client.delete("/api/session")
    client.cookies.set("lingua", first)
    assert client.put("/api/preferences", json=prefs).status_code == 401

def test_account_lifecycle(client):
    import secrets
    credentials = {"username": secrets.token_hex(8), "password": secrets.token_urlsafe(20)}
    prefs = client.post("/api/session").json()
    guest = client.cookies["lingua"]
    prefs["contrast"] = True
    client.put("/api/preferences", json=prefs).raise_for_status()
    client.post("/api/account/register", json=credentials).raise_for_status()
    first = client.cookies["lingua"]
    assert first != guest
    assert client.post("/api/session").json() == prefs
    client.cookies.clear()
    client.cookies.set("lingua", guest)
    assert client.put("/api/preferences", json=prefs).status_code == 401
    client.cookies.clear()
    client.post("/api/session")
    assert client.post("/api/account/register", json=credentials).status_code == 409
    wrong = dict(credentials, password="wrong-password")
    assert client.post("/api/account/login", json=wrong).status_code == 401
    assert client.get("/api/account").json()["username"] is None
    client.post("/api/account/login", json=credentials).raise_for_status()
    prefs["large"] = True
    client.put("/api/preferences", json=prefs).raise_for_status()
    second = client.cookies["lingua"]
    client.delete("/api/session").raise_for_status()
    client.cookies.set("lingua", second)
    assert client.put("/api/preferences", json=prefs).status_code == 401
    client.cookies.clear()
    client.post("/api/account/login", json=credentials).raise_for_status()
    assert client.post("/api/session").json() == prefs
    client.delete("/api/account").raise_for_status()
    client.cookies.set("lingua", first)
    assert client.put("/api/preferences", json=prefs).status_code == 401
    assert client.post("/api/account/login", json=credentials).status_code == 401


def test_language_observations(client):
    original = "Ｔｅａ, tea! 然后不要糖。"
    result = client.post("/api/language", json={"text": original}).json()
    assert result["input"] == original
    assert result["repeated"] == {"tea": 2}
    assert result["sentence_lengths"] == [2, 5]
    assert result["concept_overlap"] == 1
    assert "time or sequence" in result["concepts"]
    assert "correct" not in result
    assert client.post("/api/language", json={"text": "..."}).status_code == 422


def test_recording_boundaries(client):
    h = {"content-type": "application/octet-stream"}
    url = "/api/speech"
    quiet = bytes(32000)
    assert client.post(url, headers=h, content=quiet).status_code == 403
    h["x-audio-consent"] = "local-once"
    for size, status in [(8001, 422), (200, 422), (480002, 413)]:
        assert client.post(url, headers=h, content=bytes(size)).status_code == status
    data = client.post(url, headers=h, content=quiet).json()
    assert data["recognition"] is None
    assert data["acoustics"]["median_hz"] is None
    assert data["acoustics"]["gaps"] == []
    assert data["status"] == "unavailable"


def test_public_sample_if_available():
    import os
    from apps.api.speech import analyze
    if not os.getenv("LINGUA_TEST_PCM"):
        pytest.skip("Optional PocketSphinx goforward sample")
    raw = Path(os.environ["LINGUA_TEST_PCM"]).read_bytes()
    data = analyze(raw)
    assert data["status"] == "uncertain"
    assert data["recognition"]["transcript"] == "go forward ten meters"
    assert len(data["recognition"]["phones"]) > 4
    assert data["acoustics"]["pitch"]
    from apps.api.speech import acoustics
    joined = acoustics(raw + bytes(16000) + raw)
    assert joined["gaps"]
    assert joined["articulation_seconds"] < joined["span"]


def test_evidence_search(client):
    url = "/api/evidence"
    result = client.post(url, json={"query": "Does computer practice improve conversation?"}).json()
    assert result["snapshot"].startswith("v1-")
    finding, = result["results"]
    assert finding["direction"] == "unclear"
    assert finding["url"] == "https://pubmed.ncbi.nlm.nih.gov/31397288/"
    for value in (" ", "x" * 181):
        assert client.post(url, json={"query": value}).status_code == 422


def test_language_prompt_preference(client):
    prefs = client.post("/api/session").json()
    prefs["language"] = "zh-SG"
    assert client.put("/api/preferences", json=prefs).status_code == 200
    assert client.post("/api/session").json()["language"] == "zh-SG"
    assert client.put("/api/preferences", json=dict(prefs, language="xx")).status_code == 422
