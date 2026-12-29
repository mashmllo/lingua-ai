# Implementation tracker

The [original supplied roadmap](docs/planning/original-roadmap.md) is preserved verbatim as planning context. This file tracks verified work; the 24-week schedule is a target rather than an automatic release commitment.

| Phase | Weeks | Deliverable | Status |
| --- | --- | --- | --- |
| 1 | 1–2 | Scope, research, architecture, tooling and first theory lesson | Local setup verified |
| 2 | 3–4 | FastAPI and Next.js studio | v0.1.0 local milestone verified |
| 3 | 5–6 | Speech and language adapters with provenance | Local baseline, see [Lesson 3](docs/learning-journal/phase-03.md) |
| 4 | 7–8 | Exercise engine and aphasia-oriented synthetic demo | [Local demo](docs/learning-journal/phase-04.md) |
| 5 | 9–10 | Constrained autonomous session workflow | [Local rule-based coach](docs/learning-journal/phase-05.md) |
| 6 | 11–12 | Functional scenarios and independent AAC board | [Local v0.3.0](docs/learning-journal/phase-06.md) |
| 7 | 13–14 | Versioned evidence ingestion and retrieval | [Local evidence pilot](docs/learning-journal/phase-07.md) |
| 8 | 15–16 | Mandarin and code-switching research prototype | [Local v0.4.0](docs/learning-journal/phase-08.md) |
| 9 | 17–18 | Extended domains and educational Academy | [Local teaching prototypes](docs/learning-journal/phase-09.md) |
| 10 | 19–20 | Seeded experiments and benchmarking | Next |
| 11 | 21–22 | Integration, accessibility, failure and security evaluation | Planned; checks also happen in earlier phases |
| 12 | 23–24 | Report, demonstration and portfolio release | Planned |

## Phase 1 evidence

- [x] Proposal, intended use and research question.
- [x] Functional and non-functional requirements with acceptance evidence.
- [x] Architecture, data flow, initial schema design and common interfaces.
- [x] Ethics commitments and initial risk register.
- [x] Preliminary source review and existing-software scan (not a systematic review).
- [x] Clinical/technical lesson and reflection prompts.
- [x] Dependency-free local checks and GitHub Actions configuration.
- [x] Fictional response fixtures and executable uncertainty eligibility example.
- [x] Python 3.14.6 environment, pinned dependencies and API tests.

- [ ] User completes first reflection and confirms understanding; no answers fabricated.
- [ ] GitHub Actions executes remotely after these changes are pushed.

## Phase 2 evidence

- Ten studio views, guest access, optional local accounts, persisted preferences, session revocation and account deletion.
- The API tests passed against SQLite and standalone PostgreSQL 17, including migrations, guest isolation, login and revocation. Docker Desktop and remote CI remain unverified.
- Two Edge checks passed, including a keyboard journey, account lifecycle, narrow layout and selected axe rules across ten views. Formal accessibility evaluation remains in Phase 11.
- Model and audio storage interfaces are defined. Background work currently clears expired sessions. No live speech model or audio collection is enabled.

See [Lesson 2](docs/learning-journal/phase-02.md) and [development setup](docs/development.md). This milestone is local. No public release has been published.
