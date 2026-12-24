import os
from pathlib import Path

from sqlalchemy import create_engine, event, text


def database():
    url = os.getenv("DATABASE_URL", "sqlite:///lingua.db")
    if not url.startswith(("sqlite:///", "postgresql+pg8000://")):
        raise ValueError("Use SQLite or postgresql+pg8000 for DATABASE_URL")
    engine = create_engine(url, pool_pre_ping=True)
    if engine.dialect.name == "sqlite":
        @event.listens_for(engine, "connect")
        def enable_foreign_keys(connection, _):
            connection.execute("PRAGMA foreign_keys=ON")
    return engine


def migrate(engine):
    with engine.begin() as conn:
        if engine.dialect.name == "postgresql":
            conn.execute(text("SELECT pg_advisory_xact_lock(432218)"))
        conn.execute(text("CREATE TABLE IF NOT EXISTS migrations (version TEXT PRIMARY KEY)"))
        for file in sorted(Path(__file__).with_name("migrations").glob("*.sql")):
            params = {"version": file.name}
            if not conn.scalar(text("SELECT version FROM migrations WHERE version=:version"), params):
                conn.execute(text(file.read_text(encoding="utf8")))
                conn.execute(text("INSERT INTO migrations VALUES (:version)"), params)
