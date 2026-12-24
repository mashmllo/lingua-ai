# Requirements

Status: initial specification. Unless explicitly identified as implemented in ROADMAP.md, these are planned requirements.

## Functional requirements and acceptance evidence

| ID | Requirement | Acceptance evidence | Phase |
| --- | --- | --- | --- |
| F01 | Start a synthetic demonstration without personal details or model credentials | Seeded local demo starts without external AI | 2 |
| F02 | Set language, text size, contrast and response mode | Preferences survive a refresh; unsupported languages explained | 2 |
| F03 | Complete, skip, pause and resume a practice activity | Session state integration tests, including interruption | 4–5 |
| F04 | Preserve original input, recognition, interpretation and uncertainty separately | Response contract and integration tests | 1 contract; 3 implementation |
| F05 | Defer uncertain recognition instead of grading it as wrong | Eligibility policy tests now; evaluator integration later | 1 policy; 4 integration |
| F06 | Allow acceptable alternatives and record cues used | Versioned exercise fixtures and evaluation tests | 4 |
| F07 | Keep AAC messages editable and available without practice completion | Keyboard-only AAC journey and offline check | 6 |
| F08 | Record model, policy, exercise and experiment versions | Reproduce a seeded report from recorded configuration | 3–10 |
| F09 | Support audio only through explicit recording action and consent | Permission denial, cancellation and provider-failure checks | 3 |
| F10 | Support export, deletion and retention settings before persisting personal data | Ownership and deletion integration tests | 2 schema; before personal-data use |
| F11 | Keep unreviewed retrieved evidence from changing active activities | Reviewed knowledge snapshot gate | 7 |

## Non-functional requirements

| ID | Requirement | How to verify |
| --- | --- | --- |
| N01 | Target WCAG 2.2 AA; do not claim conformance before evaluation | Automated checks plus keyboard, zoom, focus and assistive-technology review |
| N02 | Provide text or selection alternatives; no forced speech or timed response | Complete a full demo without microphone or timer |
| N03 | Keep credentials, raw audio and restricted datasets out of Git | Ignore rules, review and later secret scanning; ignore rules alone are insufficient |
| N04 | Use synthetic fixtures by default and avoid logging response content | Log review and explicit storage policy tests |
| N05 | Protect ownership on every user-scoped API operation | Negative cross-user integration tests before authenticated release |
| N06 | Fail clearly when a provider is unavailable; never fabricate a transcript | Timeout and failure injection tests |
| N07 | Document installation, run and test commands | Clean-environment CI; distinguish local results from CI results |
| N08 | Report technical performance separately from clinical effectiveness | Report review; no therapeutic conclusions from synthetic fixtures |

Accessibility reference: [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/). Specific implementation checks include visible and unobscured keyboard focus, text resizing, non-colour status cues and labelled controls. Passing a subset is not full conformance.

## Response contract v0.1

`input` contains `{ mode: "text" | "speech" | "selection", value: string | null }`. For speech, `value` is null: the original audio is not a string transcript. A future authorised storage adapter can attach a separately controlled audio reference.

`recognition` is null for non-speech input, otherwise `{ transcript: string | null, status: "confirmed" | "uncertain" | "failed", providerVersion: string }`. Confirmed means explicitly confirmed by the user in this teaching model; a provider confidence number alone does not confirm the message.

`skipped` is a boolean. The Phase 1 eligibility policy returns `{ status: "ready_for_evaluation" | "uncertain" | "not_evaluated", reason: string }`. Ready means the input can be passed to a later evaluator. It says nothing about correctness.

Later evaluation records will separately include the interpreted answer, outcome (`correct`, `acceptable_alternative`, `partial`, `uncertain`, `skipped` or `incorrect`), rationale, source versions and unresolved questions. The eligibility policy must not generate those interpretations.
