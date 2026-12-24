# Lesson 1: what are we trying to measure?

Imagine Mei, a fictional adult at a hawker centre. She wants tea without sugar. She says “tea”, points to the sugar jar and shakes her head. The stallholder asks “Tea, no sugar?” Mei nods and gets the drink she wanted.

**Did Mei succeed?** First decide what you were trying to find out. She got her order across. We did not hear her produce the word “sugar”. We also have no reason to assume she was unable to say it. People gesture all the time.

## Week 1 · Follow the message

Think through what it takes to answer “What would you like?” These processes interact. The table separates them to make the differences easier to see.

| Part | What it means in Mei's example | A question worth asking |
| --- | --- | --- |
| Hearing | Accessing the sounds of the question | Was the stall noisy? |
| Receptive language | Understanding the question | Did she understand that she was being asked to choose? |
| Semantics | Connecting words to meanings | Does “sugar” refer to the ingredient she wants left out? |
| Word retrieval | Finding the word for an idea | Could she describe the ingredient while the name escaped her? |
| Syntax | Arranging words to express relationships | How does “no sugar” change the order? |
| Motor planning | Preparing the sequence of speech movements | How will the lips, jaw and tongue move together? |
| Motor execution | Carrying out the movements with breath and voice | Could the listener hear the spoken words clearly? |
| Pragmatics | Using context and taking turns | How did the stallholder check the meaning of the gesture? |

Try saying “tea” slowly. Feel your tongue touch just behind your upper teeth and release for the first sound. Hold the vowel and notice the vibration in your throat. You just explored **articulation** (shaping sounds) and **phonation** (making voice). Now type “tea”. The meaning can travel through a different route.

**Phonetics** looks at how sounds are made and heard. **Phonology** looks at how a language uses sounds to distinguish words. In English, swapping the first sound of “tea” for the first sound of “key” changes the word. A transcript alone cannot tell us what the tongue actually did.

## What a speech-language therapist might do

A speech-language therapist (SLT, also called an SLP) starts by finding out what matters to the person. Suppose Mei says she wants to order breakfast independently again after a stroke. The therapist could explore what happens in conversation, how she understands questions, and which kinds of support she finds useful. They would consider her usual languages, hearing, vision, reading, movement and the environment.

| Fictional activity | What it helps explore | Why interpretation needs care |
| --- | --- | --- |
| Ask Mei to point to tea among three pictures | Understanding a spoken word and selecting a picture | Hearing, picture recognition and pointing all affect the result |
| Show tea and ask “What is this?” | Retrieving and producing a name | An unfamiliar picture or a speech movement difficulty could affect the answer |
| Say “tea” and invite her to repeat it | Producing a word after hearing a model | The model supplies the word, so the task differs from naming |
| Ask her to order from a different menu | Communicating a goal in a new situation | A partner's questions and the menu layout can help or hinder |

A therapist builds a picture across tasks. One answer cannot establish a diagnosis. A person can also use more than one language in an interaction. Ask what they normally say at that stall before treating a response as unexpected.

### What does therapy look like?

Suppose Mei wants to practise finding the word “tea”. A **cue** is a hint. A meaning cue might be “It's a drink made from leaves.” A sound cue might be “It starts with /t/.” A written choice might show “tea” and “coffee”. A model supplies the whole word for repetition. Each changes how much and what kind of information the person receives. There is no universal best order.

If Mei says “tea” after a hint, record the hint. Compare that with finding the word independently later. If her immediate goal is getting breakfast, she may prefer to point to the menu and carry on. Asking her to repeat every word could get in the way of that goal.

A therapist can also work with a communication partner. In the example the stallholder pauses, checks the order and lets Mei confirm or correct it. This is **communication repair**, the work people do together to clear up a misunderstanding. A helpful partner gives time and leaves room for the person to say something unexpected.

**Generalisation** means carrying a skill into a new situation. Saying a word during practice, ordering from a familiar stall and ordering from a new menu are three different observations. Ask which one matters to Mei. See [NIDCD on aphasia and family support](https://www.nidcd.nih.gov/health/aphasia) and [ASHA on assessment and intervention](https://www.asha.org/practice-portal/clinical-topics/aphasia/).

## Speech, language, hearing and communication

Speech concerns producing a spoken signal. Language concerns understanding and expressing meaning through a structured symbol system, including spoken and written language. Hearing provides access to acoustic information. Communication is broader: a person can communicate through speech, writing, selections, gesture or an AAC system.

These distinctions explain why a transcript alone cannot describe a person's communication ability. Our software observes performance in a particular task under particular conditions.

## Three different clinical concepts

**Aphasia** is an acquired language disorder that can affect expression and understanding across modalities. **Dysarthria** concerns motor execution of speech and can involve weakness or impaired coordination. **Acquired apraxia of speech** concerns planning/programming speech movements. These conditions can coexist; this conceptual distinction is not a diagnostic checklist.

Sources: ASHA on [aphasia](https://www.asha.org/practice-portal/clinical-topics/aphasia/), [dysarthria](https://www.asha.org/practice-portal/clinical-topics/dysarthria-in-adults/) and [acquired apraxia](https://www.asha.org/practice-portal/clinical-topics/acquired-apraxia-of-speech/).

## Why AAC belongs in the core

AAC supplements or provides alternatives to speech. It can include low-tech boards and gestures as well as software. A board is a communication route, so access should not depend on passing a practice activity. Vocabulary and message editing should stay under user control. See [ASHA's AAC overview](https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/).

## Worked example: observation versus inference

Imagine a fictional task with the expected answer `cup`. A simulated recognizer returns `cap` and marks it uncertain.

1. Original signal: speech input; its intended words are not established.
2. Recognition: the model returned `cap`.
3. Possible interpretation: the participant might have said `cap`, or recognition might be wrong.
4. Justified system behavior: ask for confirmation or allow typing/selection.

It would be unjustified to conclude that the person has a word-retrieval problem. The teaching policy keeps this response `uncertain` and does not grade it. For a typed answer, the original text is directly available, but whether it is a valid alternative still requires an evaluator and task context.

## Measurement validity

Reliability asks whether a measurement behaves consistently. Validity asks whether evidence supports the interpretation we give that measurement. A repeatable transcript error is reliable behavior but still a poor basis for interpreting language ability.

The Big CACTUS trial studied computerised word-finding practice in chronic post-stroke aphasia. Gains on trained words did not establish the same benefit in conversation. That motivates measuring different outcomes separately, not a claim that our future scenario engine will improve real-world communication. See [the trial report](https://doi.org/10.1016/S1474-4422(19)30192-9).

## Try it

### Week 2 · Turn an observation into software

| Phase 1 decision | Where it lives | Why it matters |
| --- | --- | --- |
| Decide the question | [Proposal](../../PROPOSAL.md) | Count how often software rejects a valid response and how often it avoids making a decision |
| Write a rule we can check | [Requirements F04–F05](../../REQUIREMENTS.md) | Keep the recognizer's guess separate from confirmed input |
| Give each part a job | [Architecture](../../ARCHITECTURE.md) | Recognition proposes words, a policy decides whether to proceed, and a later evaluator compares the answer with the goal |
| Anticipate harm | [Risk register R01](../ethics/risk-register.md) | A faulty transcript could lead to unfair feedback |
| Test the rule | [Fictional cases](../../data/synthetic/response-cases.json) | The same examples now run against JavaScript and Python |

Imagine ten valid answers. A simple checker wrongly rejects two. Another checker rejects none but sends all ten back for confirmation. Its false correction rate is zero, yet its **coverage** is also zero because it evaluated nothing. Report both numbers. These are invented teaching numbers.

### Check your reasoning

Mei points to “no sugar” on a communication board. Can we record a successful request? Can we record independent spoken naming? Can we infer aphasia?

<details><summary>Reveal the reasoning</summary>

If her partner understood the intended request, that communication goal was met. Independent spoken naming was unobserved. The selection tells us nothing decisive about a diagnosis. If we only saw a button press, even the partner's understanding remains unknown.

</details>

Continue to [Lesson 2](../learning-journal/phase-02.md) to see how the browser and API implement the uncertainty rule.

Run `npm run demo` at the repository root. Read `scripts/response-policy.mjs`, then run `npm test`.

Explain in your own words: why is `ready_for_evaluation` different from `correct`? What changes when the user confirms an uncertain transcript? Why must a failed recognizer never be counted as a wrong answer? Record your reasoning in the learning journal before moving on.
