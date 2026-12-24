# LINGUA project proposal

Status: Phase 1 draft, 24 December 2026. Independent engineering research and education.

## Intended use

Build a reproducible research prototype for accessible communication practice and for investigating errors in AI-mediated feedback. Begin with adult-oriented, fictional aphasia practice examples and text-based AAC. English is the initial implementation language; Mandarin and code-switching are later research work.

The initial audience is the developer, portfolio reviewers and people exploring a synthetic demonstration. The software is not validated for clinical use. It will not diagnose, prescribe treatment, infer a disorder from a score, assess swallowing safety or claim therapeutic benefit. Human-participant research is a separate, supervised undertaking.

## First useful demonstration

A person selects preferences, completes a short naming or comprehension activity, requests a cue, answers by text or a selection, skips or takes a break, and sees a descriptive session summary. An AAC board allows user-edited messages independently of practice scores. Speech input follows after the text workflow is reliable.

## Research question

Does explicitly deferring uncertain recognition reduce false corrections relative to a naive exact-match evaluator on a fixed, independently labelled synthetic fixture set?

This is a proposed engineering experiment, not an established finding. Report false corrections, coverage (fraction evaluated rather than deferred), latency and failure cases together. Deferring everything must not appear to be a successful evaluator. Freeze evaluation fixtures before tuning the policy; later speech benchmarks require speaker-independent splits.

## Scope and feasibility

The supplied 24-week roadmap describes an ambitious destination. At 6–10 hours weekly, prioritise a small Coach, Connect and Research Lab demonstration. Defer extended clinical domains, complex multi-agent orchestration and additional languages if the core is incomplete. Each phase gets a working increment, explanation, checks and an honest status update.

Success means someone can reproduce the demonstration and its engineering measurements and understand its limitations. Admission decisions and clinical outcomes are outside the project's control.

See [requirements](REQUIREMENTS.md), [architecture](ARCHITECTURE.md), [ethics](ETHICS.md), [evidence notes](docs/literature-review/preliminary-review.md) and [phase tracker](ROADMAP.md).
