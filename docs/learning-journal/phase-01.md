# Phase 1 learning journal

Learner responses intentionally left open.

Start with [Mei's breakfast order](../clinical-foundations/01-communication.md). Write down what you observed, what you inferred and what you would ask Mei. Then write two separate goals for the same scene, one about retrieving a word and one about conveying the order.

## How we will work

Each phase follows: concept → small implementation → observe behavior → explain why → check understanding → record limitations. Read the code with the lesson beside it. Predict the output before running an example.

## Engineering theory

**Requirements** turn a goal into observable behavior. “Handle uncertainty” is vague; “failed recognition must not reach answer grading” can be checked.

**Contracts** define what one component may send another. The response contract prevents a future frontend, recognizer and evaluator from silently interpreting the same field differently.

**Separation of concerns** gives each component one reason to change. A speech provider decodes a signal; an evaluator compares a confirmed response with an activity; neither should diagnose a person.

**Modular monolith** means modules share a backend deployment but communicate through explicit interfaces. It reduces deployment work while preserving boundaries.

**Tests as examples** capture important promises: speech failure means defer; confirmed input is merely eligible for later evaluation. Synthetic examples check software behavior, not clinical benefit.

## Exercise (20–30 minutes)

1. Read the clinical lesson and proposal.
2. Predict every result in `data/synthetic/response-cases.json`.
3. Run the demo and tests; compare with your predictions.
4. Explain how a skipped response differs from an uncertain response.
5. Suggest a valid alternative to an expected answer and explain why exact matching could reject it unfairly.

## Your reflection

- What did I learn about language versus speech?
- What assumption did I change?
- Which design decision follows from that change?
- What can this prototype measure, and what can it not establish?
- What do I still need to ask a qualified speech-language therapist?

## NUS curriculum connection

The [NUS course overview](https://medicine.nus.edu.sg/dgms/SLP/Downloads/Courses_revised.pdf) includes anatomy/physiology, linguistic foundations, development, research methods and professional practice. Use it as a study map, not an assertion that this project replaces formal clinical learning or satisfies admissions criteria. Review programme details again when preparing an application.
