# Phase 8 · One request, two languages

## Start at the drinks stall

Open [Languages](http://127.0.0.1:3000/#languages). Imagine Mei is ordering a drink in Singapore. Tap **Try a mixed example** and **Compare reply**.

> 我要 hot tea

“我要” means “I want”. The rest is in English. Mei changed languages once inside a sentence. This is called **code-switching**. People can also switch between sentences or when a new person joins a conversation. Many fluent speakers do it. See [ASHA’s multilingual guidance](https://www.asha.org/practice-portal/professional-issues/multilingual-service-delivery/).

### What would a speech-language therapist want to know?

Imagine two people say those exact words.

- Mei has always ordered this way with her family. The stallholder understands her.
- Jun used to order in Mandarin. Since a stroke, he reports that he often gets stuck on familiar words in both languages. English helps him finish this order.

The sentence alone cannot tell us which story fits. A therapist would want to learn what languages each person used before, where and with whom they used them, what has changed and which conversations matter to them. They might explore understanding and expression in each relevant language with a qualified interpreter when needed. See [ASHA on aphasia](https://www.asha.org/practice-portal/clinical-topics/aphasia/) and [multilingual assessment](https://www.asha.org/practice-portal/professional-issues/multilingual-service-delivery/).

**Word finding** is getting from an idea to a word. Imagine you can picture an apple, point to it and describe its taste, yet the name takes time to come. Saying 苹果 might help you get the fruit you wanted. A clinician exploring English naming would also want to know whether you could retrieve “apple” in English. These are two separate questions. Keep the language used and the support provided with the observation.

Try switching the prompt while keeping the same answer. Did the message change? Did the person get another clue? Seeing the translation before answering changes the task. Comparing the two attempts as if they were identical would be misleading.

## Listen for sounds

**Phonology** is about how a language uses sounds to distinguish words. English “tea” and “key” start with different sounds. Mandarin also uses pitch patterns called **tones** to distinguish words. For example, 妈 (mā, mother) and 马 (mǎ, horse) have different tones. See [Trinity University’s Mandarin tone examples](https://faculty.trinity.edu/sfield/chin1501/Tones.pdf).

Press **Show hint**. The marks in rè chá show the tones of 热茶. The symbols between slashes, such as /tiː/, give one English pronunciation. Speakers can have different accents. A text transcript has lost much of the sound information. Even a perfect transcription cannot tell us exactly how the person pronounced the words.

Try imagining the microphone heard “hot key”. There are several possibilities, including a recognition error and noise. This is why the speech adapter leaves an editable draft and the learner chooses when to compare it.

## What the computer does

The [language packs](../../apps/web/app/languages.ts) are like two small picture dictionaries with the same page numbers for shared ideas.

1. **Normalisation** makes ＴＥＡ and tea comparable.
2. **Tokenisation** separates useful pieces. Mandarin normally has no spaces between words. The parser looks for the longest known form, so 巴士 stays together.
3. **Language identification** checks which list recognises each piece. A writing system is only a clue. Several languages share Chinese characters, and English letters can spell names or words from other languages.
4. **Concept matching** links 茶 and tea to the same drink. An unknown word leaves the reply open. The software cannot assume an unfamiliar word is harmless.
5. **Comparison** runs the same reply through three sets of rules. A single-language rule requires every piece to be in its own dictionary. The bilingual rule can use both. These are simple text models. They do not compare speech recognition accuracy.

### Try a small experiment

Stay on the hot tea activity. Predict the result before each comparison.

| Reply | English rules | Mandarin rules | Bilingual rules |
| --- | --- | --- | --- |
| Hot tea, please | Matched | Open | Matched |
| 我要热茶 | Open | Matched | Matched |
| 我要 hot tea | Open | Open | Matched |
| 我不要热茶 | Open | Open | Open |

The last message means “I don’t want hot tea”. The extra 不 reverses the meaning. Our small dictionary leaves this reply open because it cannot interpret that part. It does not understand negation generally. The system can also accept odd combinations if they contain only familiar words.

**Reflection** · If Mei always uses “MRT” when speaking Mandarin, should an automatic switch count change her practice level? What would you ask her before interpreting that word?
