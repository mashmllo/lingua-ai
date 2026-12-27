# Lesson 5 · How a coach chooses the next activity

Open [Practice](http://127.0.0.1:3000/#practice), choose **Find a word** and press **Start coach**. Each round has four activities. You can pause, skip or change how you answer. The coach has no timer for thinking. A single microphone recording still has a 15-second limit.

## A little experiment

Start with a fresh coach history. Type “mug” for the cup, then “key” for the lock. Press Continue after each. The third activity asks you to order tea without sugar. Try answering “tea”. Notice which detail the example still needs. The fourth activity returns to one word and offers a clue.

Now ask for the clue. “It has bristles” gives information about meaning. “The word starts with tooth” supplies part of the word itself. A person may find one kind of clue more helpful than the other. Record which information was available when the answer came. A successful response after a clue is useful evidence about that attempt.

## What would a speech-language therapist want to know?

Imagine Mei points to the correct picture of a cup, then struggles to name it. She might recognise the object and know what it does. Finding the word, saying it aloud and typing it each place different demands on her. A therapist might ask which language Mei usually uses at breakfast, whether she could hear the question, and what she wants to be able to do at the stall. A single observation cannot distinguish all these possibilities.

**Cueing** means offering information that helps someone respond. **Fading** means gradually reducing that help when appropriate. The coach lets the user request a meaning or sound clue, then offers the next item without revealing its answer. A choice presented as part of a matching activity is part of that task. Showing choices in a naming activity gives extra help. Switching back to typing still leaves the fact that the options were visible.

**Generalisation** asks whether a practiced skill carries into a new setting. The café example is a small step from naming an object to expressing a preference. Even a perfect match in the app leaves an unanswered question. Did a real listener understand what Mei wanted? The [Big CACTUS trial](https://pubmed.ncbi.nlm.nih.gov/31397288/) illustrates why trained word retrieval and conversation should be measured separately. For assessment and intervention context see [ASHA on aphasia](https://www.asha.org/practice-portal/clinical-topics/aphasia/) and [NIDCD's aphasia overview](https://www.nidcd.nih.gov/health/aphasia).

## The programming idea

Think of the coach as a set of recipe cards. The **orchestrator** chooses which card to use, waits for a response, asks the evaluator what happened and then picks another card. The same starting state and events produce the same decision. That makes the decision easy to reproduce and question.

| Observation | Next decision | Why |
| --- | --- | --- |
| Two matches without added help in the round | Move to level 2 | Try a two-detail request or a short story |
| Match with extra support | Hold level and offer a hint | Keep the support available and reset the match count |
| Partial answer or different choice | Return to level 1 and offer a hint | Try one detail at a time |
| Skip or uncertain answer | Preserve level, hint offer and count | Avoid using missing evidence as an error |

These thresholds are engineering hypotheses. The levels describe prompt complexity only. Task types change across levels, so success cannot be compared as if this were a standardised scale. A user who always selects from word options on naming items will stay at the introductory level. On the understanding path selection is part of the task.

Follow [adapt and nextTask](../../apps/web/app/coach.ts) to see the policy. [Practice](../../apps/web/app/practice.tsx) coordinates input, cues, feedback and progress. The [evaluator](../../apps/web/app/exercises.ts) only knows a small list of examples. Unfamiliar phrasing can remain uncertain. There is no generative model choosing treatment.

## Recovery and next time

Pause keeps a typed draft while you stay on the screen. Leaving Practice or refreshing drops the draft and microphone recording. Use Resume coach to recover the current card, support already shown and any feedback awaiting Continue. Continue counts it once. The next round carries forward the ending level, rotates the starting example and resets the match count. The latest goal is suggested. You can pick the other goal or a fixed session instead.

The current tab keeps up to five coach reports in session storage. Analytics lets you clear them. Signing out in this tab also clears them. This is temporary practice history, with no server record of your answers or cross-device sync. If browser storage is blocked, keep the page open.

## Reflection

Mei gives the requested drink but omits “without sugar”. Would she have done the same if the stallholder already knew her usual order? What would you ask before interpreting the omission? Which information would you keep constant if you wanted to compare two rounds?
