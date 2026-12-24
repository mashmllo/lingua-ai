# Lesson 2 · How does LINGUA remember a choice?

Open [Settings](http://127.0.0.1:3000/#settings). Choose larger text. Watch the words grow before you save. React holds a draft in the tab, like writing in pencil. Save, then refresh. The new size comes back because a second copy lives in the database.

1. The **frontend** is the part you can see. Find `save()` in [page.tsx](../../apps/web/app/page.tsx).
2. **HTTP** is the way the browser sends a request and receives a reply. Here it sends `PUT /api/preferences`. PUT asks to replace your saved choices. The data travels as JSON, a labelled list of values.
3. An **API** is the set of requests the server understands. Find `Preferences` and `save` in [main.py](../../apps/api/main.py). FastAPI checks each value. A checkbox must be true or false. An unsupported value gets a 422 reply before any change is saved.
4. A **cookie** acts like a claim ticket. The server matches it to a guest row. Anyone using the same browser profile can share that ticket. It expires after seven days.
5. A **migration** gives the database its columns. Look at [the first migration](../../apps/api/migrations/001_profiles.sql). Each guest gets one row. The server checks which migrations already ran so a restart preserves your rows.

## Make a prediction

Try [Practice](http://127.0.0.1:3000/#practice). Choose unclear speech and open Analytics. Predict what will survive a refresh, the count or the text size.

<details><summary>Check your answer</summary>

The count disappears because it lives in the tab's working memory. The size returns because the browser sends its ticket and the API retrieves the row. The practice request only asks whether a fictional example is ready to evaluate.

</details>

![An uncertain transcript prompts clarification](../phase-02-practice.png)

For a second experiment compare unclear speech with confirmed speech. Confirmation tells us which words to check. Deciding whether those words fit the task is a separate step.

## A visitor pass and a permanent locker

Try [Settings](http://127.0.0.1:3000/#settings). Save larger text as a guest. Return to Settings and choose **New account**. Use a fictional name and a unique demo password. Sign out. Sign back in and check the text size.

Think of your account as a locker. **Authentication** means checking that you can unlock it. The server stores an Argon2 password hash, which lets it verify your password without saving the original. A **session** is a temporary pass, so you can use the studio without unlocking the locker on every click. **Authorisation** means checking which locker that pass lets you open. Signing out cancels this pass. Deleting the account removes the locker and cancels every pass for it.

## Why this matters in speech-language therapy

Imagine Mei understands the question and knows which picture she wants, but the labels are too small to read. A missed selection could reflect the display. First ask how she prefers to respond and make the controls usable. Then consider what the activity measures.

Compare two tasks. In one, Mei sees a cup and names it. In the other, she hears “cup” and selects its picture from several choices. The first asks her to retrieve a word. The second supplies the word and asks her to recognise its meaning among options. The choice of input can change what we learn. Record the prompt, choices and support before comparing results. See [ASHA on aphasia assessment](https://www.asha.org/practice-portal/clinical-topics/aphasia/).

The current demo only checks whether a fictional response can proceed. Its counts cannot establish language ability. Which parts of a task would you keep the same if you wanted to compare two sessions?
