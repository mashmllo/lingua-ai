# Development setup

## Phase 1: run locally

Use Node.js 24.19.0 (the version verified on the initial workstation). No npm dependencies or model keys are needed for the foundation scripts.

```powershell
node --version
npm run demo
npm test
```

If PowerShell blocks `npm.ps1`, use `npm.cmd run demo` and `npm.cmd test`, or run `node scripts/demo.mjs` and `node --test` directly. No execution-policy change is needed.

The demo prints only fictional fixtures. It does not recognise speech, grade answers, generate audio, run a server or contact a model. The built-in [Node test runner](https://nodejs.org/learn/test-runner/using-test-runner) checks the eligibility policy without package installation.

## Phase 2 on Windows

Python 3.14.6 and Node 24.19.0 were verified locally. For a fresh checkout use the installed interpreter directly if Windows shortcuts fail.

```powershell
& "$env:LOCALAPPDATA\Python\pythoncore-3.14-64\python.exe" -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
npm.cmd ci --prefix apps/web
npm.cmd run dev
```

Open http://127.0.0.1:3000 and http://127.0.0.1:8000/docs. Stop with Ctrl+C. Restart after Python changes. The launcher uses the virtual environment directly. Run `npm.cmd run test:api`, `npm.cmd test` and `npm.cmd --prefix apps/web run build` for checks. If npm cannot verify the registry certificate, try setting `$env:NODE_USE_SYSTEM_CA="1"` in that shell.

SQLite uses ignored lingua.db by default. For PostgreSQL, start Docker Desktop, set POSTGRES_PASSWORD to a private URL-safe local value in PowerShell, then run the following in the same shell.

```powershell
docker compose up -d --wait db
$env:DATABASE_URL="postgresql+pg8000://lingua:${env:POSTGRES_PASSWORD}@127.0.0.1:55432/lingua"
npm.cmd run dev
```

The API reads shell variables directly. Check /api/health for the database name. The two databases have independent sessions. TEST_DATABASE_URL is for a disposable test database only. PostgreSQL 17 passed local integration tests using pg8000 and a standalone server. The Docker Desktop startup timed out.

Run `npm.cmd --prefix apps/web run test:browser` with the local studio running on port 3000. Playwright uses installed Edge on Windows and Chromium on Linux. It creates and deletes a disposable account in the local demo. Use only a development database. The browser checks cover a keyboard path, saved preferences, account actions, narrow screens and automated accessibility rules. Assistive technology and participant evaluation remain separate work.

## Working conventions

- Keep the existing Apache-2.0 licence.
- Preserve user changes; review diffs before committing. Do not commit recordings, `.env` files, restricted data or credentials.
- Add tests for observable behavior and relevant failures. Use unit tests for deterministic policy, integration tests for service/storage boundaries and end-to-end checks for complete journeys as those layers appear.
- Document rationale and limitations alongside features. Never invent learner reflections, participant observations or benchmark results.
- GitHub Actions is configured for the foundation checks. Local success does not mean remote CI has run; it must execute after a push.
