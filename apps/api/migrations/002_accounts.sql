CREATE TABLE accounts (
    username VARCHAR(32) PRIMARY KEY,
    password_hash TEXT NOT NULL,
    preferences TEXT NOT NULL
)
