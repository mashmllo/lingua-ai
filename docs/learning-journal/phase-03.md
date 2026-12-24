# Lesson 3 · From a breath to a message

Open [Research Lab](http://127.0.0.1:3000/#research-lab). You can complete this lesson using typed examples. For the optional microphone experiment, use fictional speech on the local preview. Record for up to 15 seconds. Stop, then choose whether to discard the clip or analyse it locally.

## Week 5 · How does air turn into “tea”?

Say “tea” slowly at a comfortable volume. Notice your tongue touch just behind your upper teeth, then move away. Hold the vowel briefly if comfortable.

1. **Respiration** supplies the air. As you breathe out, air moves up from your lungs.
2. **Phonation** creates the buzz in the vowel. Two small folds in the larynx (voice box) vibrate as air passes through. Some speech sounds use little or no vibration.
3. **Resonance** shapes the sound. The shape of the spaces in your throat and mouth changes which frequencies stand out.
4. **Articulation** shapes speech sounds with movements of the tongue, lips and jaw. For the first sound of “tea”, the tongue briefly blocks and releases air. All these processes overlap.

Compare a gentle “ssss” with “zzzz”. The mouth shapes are similar. You may feel a buzz with “zzzz”. The difference is **voicing**. That is why a blank section on a pitch graph can contain perfectly audible speech. See [NIDCD on voice production](https://www.nidcd.nih.gov/health/taking-care-your-voice).

### From sound to numbers

A microphone measures changing air pressure. The browser takes 16,000 measurements each second. Each one occupies two bytes. One second therefore uses 32,000 bytes. Find the limit for 15 seconds in [speech.py](../../apps/api/speech.py).

- **Pitch** is how high or low a sound seems. An estimated fundamental frequency of 120 Hz means the sound pattern repeats about 120 times a second. The tracker looks for repeating patterns in 60 millisecond windows. Its approximate search range is 65–500 Hz. Missing points, octave errors and noise are possible.
- **Level** describes signal size. dBFS measures it relative to the digital maximum. Moving the microphone changes it. It cannot tell you a person's vocal strength.
- **Activity** uses 20 millisecond frames. The program checks their energy against a threshold. Background voices can look active. Quiet consonants can look silent. Clipping means the signal hit the recording limit and some detail may be lost.

### Try the pause experiment

Record “Tea, no sugar, please” once naturally. Repeat it with a deliberate pause after “tea”. Confirm or correct the words each time. Compare the quiet gaps and rates. The first measurement spans the first to last detected activity. The second subtracts internal quiet gaps of 0.30 seconds or longer. The threshold is a design choice.

Suppose four words take four seconds including a one-second gap. Four divided by four times 60 gives **60 words per minute**. Excluding the gap gives four divided by three times 60, or **80 words per minute**. Both describe the same recording. The second is a rough word-based estimate of articulation rate. A more detailed study might count syllables and manually verify pause boundaries.

A speech-language therapist might ask whether a pause helped the listener follow, whether the person needed time to find a word, or whether taking a breath felt difficult. Imagine a listener in a busy café. A deliberate pause might improve understanding. Ask the speaker and listener before interpreting a slower rate. See [ASHA on speech assessment](https://www.asha.org/practice-portal/clinical-topics/dysarthria-in-adults/).

### How did the computer decide what I said?

PocketSphinx uses an acoustic model, a pronunciation dictionary and a language model to choose a likely word sequence. Its bundled US English model can mishear Singapore English, names, code-switching and atypical speech. The raw score does not give a reliable probability that the person made an error.

A **phoneme** is a sound category that can distinguish words. “Tea” and “key” differ in their first phoneme, /t/ versus /k/. Slashes indicate a phonemic transcription. The model uses dictionary codes such as T and IY. **Forced alignment** takes guessed words and fits their expected sounds to time intervals. If the guess is wrong, a neat-looking alignment may also be wrong. Editing the words does not realign the original clip. See [PocketSphinx decoder documentation](https://pocketsphinx.readthedocs.io/en/latest/pocketsphinx.html).

## Week 6 · What did the person communicate?

Try these in the text box. Guess the result before clicking Analyse text.

| Message | What to notice |
| --- | --- |
| Tea, no sugar, please. | Four tokens, four distinct forms. Both reference concepts are detected. |
| Tea, tea, no sugar, please. | Five tokens, four distinct forms. The distinct fraction drops to 80%. The person might be emphasising or repairing a message. |
| I don't want tea. | The word tea appears, but the speaker rejects it. A keyword match alone could lead to the wrong order. |
| First I ordered tea. Then I changed my mind. | Sequence words and pronouns offer clues. The rules cannot reconstruct the full story. |
| Tea, 不要糖。 | The mixed example uses English words and individual Chinese characters. A count across these units has limited meaning. |

**Lexical diversity** describes how varied the words are. Dividing unique tokens by total tokens is sensitive to length. **Syntax** concerns how words are organised. **Semantics** concerns meaning. **Pragmatics** includes how a listener uses context. At a stall, “Tea, please” can be a complete request even without a full sentence.

Inspect [language.py](../../apps/api/language.py). The rules count repeated tokens, pronouns, punctuation-delimited lengths and selected concepts. Overlap with a two-concept reference is a narrow similarity measure. Full grammar parsing, narrative interpretation, word retrieval assessment and multilingual modelling remain future work. See [ASHA on aphasia](https://www.asha.org/practice-portal/clinical-topics/aphasia/).

## Your turn

Mei says “Tea … no sugar.” The recognizer returns “tea sugar”. She corrects the transcript. Write four lines describing the recording, the recognition guess, the software's inference and the remaining uncertainty. Which two letters changed the order? How would you check that the listener understood?

<details><summary>Compare your reasoning</summary>

The recording contains an audible utterance and a gap. The model omitted “no”. The corrected words support a request for unsweetened tea. The cause of the gap and the listener's understanding remain open. The stallholder could check “Tea without sugar?” and leave Mei time to respond. Counting that omission as Mei's language error would misattribute the model's mistake.

</details>
