# Phase 9 · What happens when we say “tea”?

Think of a drink stall. You want tea. Your friend hears “key”. Where did the message change?

## Follow the word

1. **Language.** You choose an idea and find a word for it. The brain uses connected regions to handle language. Aphasia can make it harder to understand or express language, including when reading or writing. See [NIDCD on aphasia](https://www.nidcd.nih.gov/health/aphasia).
2. **Motor planning.** The brain organises the order and timing of speech movements. Think of arranging the steps of a dance. [Acquired apraxia of speech](https://www.asha.org/practice-portal/clinical-topics/acquired-apraxia-of-speech/) can affect this planning.
3. **Motor execution.** Nerves and muscles carry out those movements. [Dysarthria](https://www.asha.org/practice-portal/clinical-topics/dysarthria-in-adults/) can affect their strength, precision, speed or coordination.
4. **Air, voice and shape.** Air moves out of the lungs. The tongue briefly holds back air for the /t/. As you move into the vowel, the vocal folds vibrate. Your tongue, lips and jaw shape the sound. See [NIDCD on voice production](https://www.nidcd.nih.gov/health/taking-care-your-voice).
5. **Listening.** Your friend hears the sounds and interprets them. A noisy room can make this harder. Your friend might ask, “Did you say tea?” That gives you a chance to clarify.

These parts work together. A difference between the word you intended and the word a listener wrote down cannot tell us which part was involved. Language and motor speech difficulties can also occur together.

## Four experiments in Academy

Open [Academy](http://127.0.0.1:3000/#academy). Each experiment uses invented data.

### 1. How much did the listener understand?

Choose **Dysarthria**. Listener 2 wrote “Please bring the blue back” for “Please bring my blue bag”. Three words match in the same position. Switch to listener 3. Four match and one was marked unclear.

**Intelligibility** describes how well speech can be understood. We kept the imagined recording fixed and changed the listener. The difference therefore cannot show that the speaker improved. Our comparison also assumes each word has an aligned slot. It would be misleading to apply the same calculation to unrestricted conversation.

### 2. What changes across attempts?

Choose **Apraxia of speech**. Compare the first two rows of the banana table. Only the second position differs. Now show all four rows. A difference also appears at position three.

The program counts distinct labels in each column. It never sees a motor plan. The labels are deliberately simple. Real assessment also considers features such as rhythm, stress and transitions between sounds. Variation by itself cannot identify apraxia.

### 3. Where does a voice come from?

Choose **Voice and pitch** and select **Rising**. The dots rise from 130 to 215 Hz. Hertz means cycles per second. Pitch is the experience of high and low sound. Loudness is different. A quiet sound can have a high pitch.

Select **Missing data**. One point remains. We cannot describe a change from a single point. The software reports too little information. A missing estimate might mean noise, a sound without regular vibration or a tracking error. It does not automatically mean silence.

The optional adult Research Lab uses the same summary on a real acoustic track. The minimum and maximum can be pulled apart by a single tracking mistake. They are descriptive figures for that clip. They cannot tell us the health of the vocal folds. See [ASHA on voice](https://www.asha.org/practice-portal/clinical-topics/voice-disorders/).

### 4. What does a pause mean?

Choose **Fluency and stuttering**. Label the second “I” as repeated and the quiet interval as uncertain. Change one label. The counts change even though the example stayed the same. The counts describe the choices of the person labelling the example.

A person might pause to think, breathe, wait for a turn or for another reason. A person who stutters may also experience effort or avoidance that a transcript misses. One useful question is “Did you get to say what you wanted?” See [ASHA on fluency](https://www.asha.org/practice-portal/clinical-topics/fluency-disorders/).

## Two more areas speech-language therapists study

**Child communication.** Understanding a request and producing a message make different demands. Think of a child pointing to a ball after hearing its name, then using a sign to ask for another turn. What does each observation tell you? The examples are fictional. The [NIDCD development overview](https://www.nidcd.nih.gov/health/speech-and-language) explains why communication development involves more than counting spoken words.

**Swallowing.** The throat is a shared region for breathing and swallowing. Several structures coordinate to protect the airway while material moves toward the oesophagus. **Dysphagia** means difficulty swallowing. The lesson covers the anatomy only. It cannot evaluate a person's swallow, select a food texture or prescribe an exercise. See [ASHA on swallowing](https://www.asha.org/practice-portal/clinical-topics/adult-dysphagia/).

## Your turn

In the final fictional case, Devi gestures, uses Mandarin and English, and pauses. Write one observation, one question you would ask Devi and one conclusion you cannot justify. Think back to [Phase 8](phase-08.md) and how people switch languages in everyday life.
