# Lesson 4 · What helped the word come to mind?

Open [Practice](http://127.0.0.1:3000/#practice) and choose **First check-in**. This is a repeatable starting activity for learning about the software. It has no clinical norms or diagnostic cutoffs.

## Week 7 · Naming, recognition and everyday use

Imagine Mei sees a cup at a café. She picks it up and shows how to drink from it. When asked for its name she says “the thing for tea”. Her gesture and description give us clues about what she understands. A therapist would still need more examples to understand why the word was hard to produce.

**Aphasia** can affect understanding and expressing language after brain injury. Difficulty retrieving a word is sometimes called **anomia**. It can feel like having a familiar name on the tip of your tongue. A single word-finding lapse is common and cannot establish aphasia. See [ASHA's clinical overview](https://www.asha.org/practice-portal/clinical-topics/aphasia/).

| Try this | What the task supplies | What you can observe |
| --- | --- | --- |
| Name the picture | A picture and a question | Whether a label was produced in that response mode |
| Pick the apple | The word and three pictures | Whether the matching image was selected |
| Complete a sentence | Grammar and meaning around a missing word | Whether the speaker can use that context |
| Request tea without sugar | A drink and a preference | Which example phrases the software recognises |

A spoken answer requires speech production. Typing adds spelling and keyboard demands. Selecting a choice can help someone communicate without generating a word from scratch. Each route can be useful. Keep track of which route worked.

### Try two kinds of hints

Choose **Finding words**. For the cup picture, ask for a hint. “You drink from it” activates related meaning. This is a **semantic cue**. Ask again. The first sound /k/ gives a clue to the sound pattern. This is a **phonological cue**. These are examples of supports, and their usefulness varies by person and task. The app uses a fixed order for demonstration.

If Mei says “mug”, the object has another plausible name. If she says “coffee”, she might be naming the contents. Ask what she meant. A useful follow-up might be “Did you mean the drink or what holds it?” The interpretation still belongs to the speaker.

### Listening and reading

In **Understanding messages**, listen for a direction. Repeat the recording if helpful. Compare that with reading the instruction. Hearing, attention and holding a spoken message in memory may all affect the first attempt. The written version stays visible. The report identifies written support so the two conditions can be distinguished.

## Week 8 · How the app evaluates a response

The [exercise library](../../apps/web/app/exercises.ts) is a set of reusable activity cards. Each has an objective, language, difficulty, prompt, example answer, alternatives, partial examples, options, hints, method, rationale and access instructions. The plan selects an ordered set of cards. The [session component](../../apps/web/app/practice.tsx) shows one at a time and records an observation after Continue.

1. A skip stays separate from an attempt.
2. Unconfirmed speech stays uncertain even if the guessed word matches.
3. The evaluator normalises text and checks the example, known alternatives and listed partial responses.
4. A different fixed choice is identified separately. Unfamiliar free text stays open for review.
5. The summary counts matches with and without added support. Choosing from options is built into comprehension tasks. Revealing options on a naming task adds help, even if you later switch back to typing.

**Limits.** This small English library has one item per category. Repeating an item can make the answer familiar. A matching phrase cannot prove a listener understood, a partial phrase can be useful in context, and the rules miss valid paraphrases. The US English speech recognizer can mishear accents and atypical speech. The summary cannot establish disorder severity or improvement.

**Reflection.** Mei points to the correct picture after hearing the word but cannot name the picture aloud. What evidence do you have about recognition? What would you still want to know about her vision, spelling, speech movements and preferred language? How would your goal change if she simply wanted to order her drink?

## Listening material

The [PocketSphinx test recording](https://github.com/cmusphinx/pocketsphinx/blob/master/test/data/goforward.raw) is packaged as a mono WAV with the [upstream licence](../../apps/web/public/pocketsphinx-license.txt). It is a fixed demonstration asset. Recordings made in Practice are transient and excluded from the repository.
