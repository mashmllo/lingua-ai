# Architecture

Phase 2 runs Next.js and FastAPI locally. The diagram below includes future components. Guest authentication uses a random HttpOnly cookie with a hashed lookup key. Profiles expire after seven days. New sessions trigger expired-row cleanup. SQL migrations run at startup. SQLite is the local default with optional PostgreSQL. Practice history and AAC drafts live in browser memory. Model and audio interfaces have no live provider. The Python eligibility endpoint shares the Phase 1 fixtures.

### Local account lifecycle

Registration copies saved guest settings into an account and replaces the guest session. Login verifies an Argon2 hash and issues a fresh session cookie. The server derives ownership from the session on each request. Logout revokes one session. Deleting an account cascades to every linked session. SQLite foreign key enforcement is enabled on each connection. The local demo has no password recovery or external identity provider. Public deployment requires a separate security review including abuse controls and HTTPS.

### Phase 3 processing

Practice captures mono PCM through a browser AudioWorklet at 16 kHz for at most 15 seconds. Stop releases the input device. Analyse sends the in-memory clip to the loopback API with a one-use consent indication. This header records a client choice and does not authenticate a caller. The API limits size and concurrent recognition. The local deployment has no recording store or external inference service. Cancelling after submission cannot recall an already received request.

The [speech module](apps/api/speech.py) produces acoustic observations and an unconfirmed PocketSphinx draft. Only the reviewed text or a separately typed sample reaches the [language module](apps/api/language.py) through the UI. Editing a transcript leaves previously inferred sound boundaries unchanged. Neither endpoint writes to the account database. A future hosted version requires new consent wording and deployment controls.

### Phase 4 practice

The browser selects a fixed plan and evaluates reviewed answers with deterministic rules in apps/web/app/exercises.ts. Practice uses the local Phase 3 recognition endpoint only for speech. Raw answers stay out of the session report. The mounted page retains the latest completed observations for Analytics. Refresh clears them. This client-side demonstration is unsuitable for trusted scoring or longitudinal comparisons.

### Phase 5 adaptive coach

The [coach policy](apps/web/app/coach.ts) builds a pool of English activities from the exercise library and controlled templates. The orchestrator in Practice reuses the fixed activity renderer, speech review, evaluator and profile. The user chooses a goal. Each Continue event commits one observation, recomputes difficulty and picks an unused item. Four observations produce a report and the next plan. The [policy tests](tests/coach.test.mjs) cover both levels, both goals and twenty rotations.

The active checkpoint includes activity IDs, hints, choices shown, mode, listening and reading support and pending feedback. The browser saves it alongside up to five finished reports in sessionStorage. The API returns a session-specific opaque identifier for matching checkpoints on reload. It conveys no API authority. The client reconstructs activities from the library and rejects malformed or stale plans. No draft, transcript, password, cookie or audio enters the checkpoint. This is local demo state. It can be edited by a browser user, is not synchronised across tabs, and must not be used as a trusted clinical record.

## Modular monolith

Use a Next.js/TypeScript web application and one Python/FastAPI backend whose internal modules have explicit boundaries. A module is a responsibility in code; it does not require its own server. This keeps a solo project easier to run and debug while leaving interfaces available for later separation.

```mermaid
flowchart LR
    Person[User: text, selections, optional speech] --> Web[Next.js accessible interface]
    Web --> API[FastAPI: ownership and validation]
    API --> Session[Session and exercise services]
    Session --> Policy[Uncertainty and scope policy]
    Session --> Providers[Speech and language adapters]
    API --> DB[(PostgreSQL)]
    API --> Storage[Authorised audio storage adapter]
    Providers --> External[Optional model provider]
    Lab[Separate research runner] --> Synthetic[Synthetic or authorised datasets]
    Lab --> Providers
```

This is a target data flow, not evidence of deployed services. Audio leaves the browser only after explicit consent, an approved destination and a retention policy exist. Research runs do not silently reuse practice data.

## Boundaries

| Location | Responsibility | Timing |
| --- | --- | --- |
| `apps/web/` | Accessible views and interaction state | Phase 2 |
| `apps/api/` | HTTP, request validation, authentication, ownership | Phase 2 |
| `lingua/` | Python exercises, sessions, evaluation and provider interfaces | Phase 2 onward |
| `domains/` | Domain-specific exercise rules behind shared interfaces | Phase 4 onward |
| `research/` | Reproducible experiments isolated from practice | Phase 10 |
| `data/synthetic/` | Clearly labelled fictional fixtures | Phase 1 onward |
| `scripts/` | Local tooling and a small executable teaching model | Phase 1 |
| `docs/` | Design rationale, evidence and learning notes | Phase 1 onward |

Create modules when used rather than populating empty directories. The Node teaching policy is not a second production backend; the future Python backend must implement and verify the same contract before this example is retired.

## Initial relational schema design

These are proposed entities, not executed migrations.

| Entity | Important fields and relationships |
| --- | --- |
| users | UUID primary key; authentication subject; created_at; avoid diagnoses |
| preferences | user_id FK; language tag; input mode; text size; contrast |
| consents | UUID; user_id FK; purpose; policy_version; granted_at; revoked_at |
| exercises | composite identity (exercise_id, version); language; prompt; alternatives; cues; rationale |
| sessions | UUID; user_id FK; status; started_at; ended_at |
| responses | UUID; session_id FK; exercise identity/version FK; original input; recognition; interpretation; outcome; uncertainty; policy/model versions |
| audio_assets | UUID; user_id FK; response_id FK; protected object key; consent_id FK; expires_at; deletion status |
| experiments | UUID; immutable configuration; seed; dataset manifest/version; source revision; metrics |

Use a uniqueness constraint on authentication subjects and one preferences row per user. Enforce exercise-version references and ownership consistency for linked sessions, responses and audio. Use timezone-aware timestamps. Keep confidence nullable, not zero by default; missing confidence is not certainty. Define deletion to remove response content and objects as well as database pointers; failed object deletion must retry and remain visible.

## Common interfaces

`SpeechRecognizer.transcribe(audio, language)` returns transcript candidates, provider/model version and uncertainty, never a diagnosis. `ResponseEvaluator.evaluate(exercise, confirmed_response)` returns a descriptive task result. `ExerciseRepository.get(id, version)` returns immutable exercise content. `AudioStore.put/get/delete` checks ownership and retention. `SessionService` coordinates these deterministic interfaces before adding autonomous planning.

Use in-memory/test adapters first. Add PostgreSQL migrations, object storage and provider integrations in Phase 2 onward. Add Redis jobs only when real long-running work exists. LangGraph, vector search and MLflow belong to later phases, not foundation dependencies.

## Decisions

1. Prefer a modular monolith to multiple independently deployed services.
2. Start with deterministic, inspectable behavior before generative orchestration.
3. Preserve uncertainty and provenance at module boundaries.
4. Keep AAC accessible without a model provider or a practice score.
5. Defer exact dependency versions and locking until each application is scaffolded and tested.

## Phase 9 · Academy

[Academy](apps/web/app/academy.tsx) renders the [lesson library](apps/web/app/lessons.ts) and optional interactive demonstrations. The studio holds the selected lesson and completed lesson indices in React memory so learners can switch views. Changing lessons clears the current demonstration and selected answer. Reloading clears progress. No Academy content is submitted to the API or Coach.

The [observation functions](apps/web/app/speech-observations.ts) compare aligned word or syllable labels, count annotations and summarise frequency estimates and quiet intervals. The Research Lab reuses the frequency and timing summary with existing acoustic data. Academy uses fictional samples exclusively. Neither path estimates diagnosis or severity. Child and swallowing lessons have no recording, assessment or treatment workflow.

## Phase 8 · Languages

The [language registry](apps/web/app/languages.ts) pairs parallel prompts with shared concept IDs, local expressions, phonetic hints and speech locale preferences. Text analysis splits scripts and applies English word lookup or longest-known Mandarin forms. Unknown tokens interrupt switch counting and prevent a match. A result compares English, Mandarin and bilingual coverage rules on the same text. This constrained model cannot distinguish all languages that share a script, identify a speaker's accent or assess language impairment.

Only the initial prompt locale is stored through the existing preferences endpoint. The [Languages view](apps/web/app/language-lab.tsx) keeps drafts and results in component memory. It checks browser support for on-device recognition before starting and limits each attempt to 15 seconds. It accepts no cloud fallback and uses only local synthesis voices. Recognition uses one locale at a time and can miss switches. It never sends the transcript to Coach or the English speech lab. Browser tests simulate the speech adapter. Real device and multilingual speaker evaluation remain open.

## Phase 7 · Knowledge

The [importer](apps/api/ingest.py) stages rights-declared local PubMed XML in private storage. Only an explicitly selected educational snapshot enters the [outcome index](apps/api/evidence.py). POST `/api/evidence` combines lexical and dictionary concept matches, checks query coverage, reranks outcomes and groups differing directions for comparison. Each result carries a PubMed link and generated citation. No imported content changes practice protocols. See the [review workflow](docs/evidence.md).

## Phase 6 · Connect

The studio embeds the same self-contained HTML board offered for download. A same-origin frame exposes the editor to the React practice partner. The partner keeps matched detail indices in memory and sends no turns to the Coach or Analytics. Optional microphone input uses the existing speech lab and waits for confirmation. The standalone file has no network dependencies or microphone feature. Speech output selects a browser voice marked local for the selected language, with a written fallback.

Drafts and unsaved pins live in memory. Only explicit device saves write shortcuts to localStorage under `lingua.connect.pins.v1`. This browser-level store is independent of account deletion and sign-out. Erase all pins removes the local copy. Downloading the static board does not export pins or drafts. Storage for file URLs varies by browser.
