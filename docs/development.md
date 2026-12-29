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

## Phases 3–5 on Windows

Use Python 3.12 and Node 24.19.0. The offline PocketSphinx wheel used here is available for Python 3.12 on Windows. The Phase 2 Python 3.14 environment can stay separate. For a fresh checkout use the commands below, substituting the path to Python 3.12 if the launcher is unavailable.

```powershell
py -3.12 -m venv .venv312
.\.venv312\Scripts\python.exe -m pip install -r requirements.txt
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

### Optional end-to-end speech fixture

The tests accept the upstream [PocketSphinx goforward recording](https://github.com/cmusphinx/pocketsphinx/blob/master/test/data/goforward.raw). Keep this sample outside Git. For the API set LINGUA_TEST_PCM to its absolute path. For the browser set LINGUA_TEST_WAV to a mono 16 kHz signed 16-bit WAV copy. The browser uses a simulated microphone. Without those variables the two recording tests are skipped. Microphone denial and silence tests still run.

## Phase 8 verification

Use [Languages](http://127.0.0.1:3000/#languages) with synthetic replies. The six exercises compare the text against three rule sets. The Edge tests simulate the local recognition API to cover missing packs and draft confirmation. They cannot measure real accent handling. To check an installed voice, select a prompt and choose **Hear prompt**. If a matching local voice is unavailable, keep using the written prompt. On-device recognition is a separate browser feature. See [MDN on local speech support](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/available_static).

On the Phase 8 Windows workstation the locked TypeScript 7.1.2 package lacked its native `tsc.exe` after a clean install. The local fallback used for verification was `npm.cmd install --prefix apps/web --no-save typescript@6.0.3`. This uses the JavaScript compiler without editing the lockfile. A subsequent `npm.cmd ci --prefix apps/web` restores the locked dependencies.

## Working conventions

- Keep the existing Apache-2.0 licence.
- Preserve user changes; review diffs before committing. Do not commit recordings, `.env` files, restricted data or credentials.
- Add tests for observable behavior and relevant failures. Use unit tests for deterministic policy, integration tests for service/storage boundaries and end-to-end checks for complete journeys as those layers appear.
- Document rationale and limitations alongside features. Never invent learner reflections, participant observations or benchmark results.
- GitHub Actions is configured for the foundation checks. Local success does not mean remote CI has run; it must execute after a push.
