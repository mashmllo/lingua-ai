# Phase 6 · Getting a message across

## The tea experiment

Imagine you are in a busy café. You know exactly what you want, but finding the word “tea” takes time. You point to a picture of tea. The server asks “Hot or iced?” You say “hot”. The server brings hot tea.

Three different things happened.

1. **Word retrieval** means finding a word you want to use. Naming a picture of tea is one way to practise this.
2. **Functional communication** means using a message to accomplish something in everyday life. Here the goal is ordering the right drink.
3. **Communication repair** happens when people work together to clear up a misunderstanding or fill in a gap. The server helped by asking a specific question. You could answer with one word.

A person with aphasia may have difficulty finding words, understanding language, reading or writing. A short answer alone tells us very little about why someone used it. In this café, “hot” answers the question completely. See [ASHA on aphasia](https://www.asha.org/public/speech/disorders/aphasia/).

## Why practise a conversation?

**Generalisation** means carrying a skill from one setting to another. Think of the difference between finding “tea” on a practice card and ordering a drink while a queue builds behind you. The second task also involves listening, taking turns and adapting when the server asks an unexpected question.

In the [Big CACTUS trial](https://pubmed.ncbi.nlm.nih.gov/31397288/), people with chronic aphasia after stroke improved at finding practised words that mattered to them. The study did not find an improvement in conversation. This is why we keep those outcomes separate. The study did not test LINGUA.

## AAC in plain language

[AAC](https://www.asha.org/public/speech/disorders/aac/) stands for **augmentative and alternative communication**. When you say “hot” while pointing to tea, the picture adds to your speech. That is augmentative. When you use just the tiles to order, the board carries the whole request. That is alternative. Both can happen in the same conversation.

A communication partner can give someone time, offer choices and check what they meant. Think about how much control the speaker keeps. Can they say “no”, change their mind, ask for a break or correct the device? That is why Connect has an editable message, a stop button and an independent board that never requires a score.

## Try it yourself

Open [AAC](http://127.0.0.1:3000/#aac) and choose **Practise a conversation**.

- Send “tea”. The partner asks about temperature. Send “hot”. Two turns supplied the two details.
- Start over and type “warm chai”. The same example matches in one turn.
- Start over and try “I don’t want hot tea”. Both words are present, but the meaning has changed. The partner should ask again.
- Try “a steaming cuppa”. A human might understand. Our rules miss “cuppa”. This tells us about the program’s vocabulary. It cannot tell us how well you communicate.
- Switch to **My board**. Tap **I want** to see suggested completions. Write a fictional phrase like “Please give me a minute” and pin it under **Customise my board**.

## Read the code

In [conversation.ts](../../apps/web/app/conversation.ts), each scene has two details. Imagine two empty boxes marked “drink” and “temperature”. Each reply can fill either box. The array `known` remembers which boxes are filled. A few negative or conflicting expressions clear the boxes so we can ask again. This simple check can still miss a correction or accept an unrelated sentence containing both words.

[Connect](../../apps/web/app/connect.tsx) connects the practice partner to the [standalone board](../../apps/web/public/connect.html). A recording goes through the local speech lab and waits for confirmation. A tile and a typed word use the same message editor. Suggestions come from matching the start of a phrase in a small list. No training data is collected.

The partner is scripted in English. Board translations are starter examples for review by fluent speakers. Neither a matched example nor a missed one measures clinical progress. A useful future experiment would compare the rules with independent human judgments on fictional requests, tracking missed meanings and mistaken matches separately.

**Reflection** · If someone orders correctly with two taps and someone else says a full sentence but gets the wrong drink, what would you record for each person? Which outcome would matter to the customer?
