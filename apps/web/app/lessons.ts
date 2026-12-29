const nidcd = "https://www.nidcd.nih.gov/health/";
const asha = "https://www.asha.org/practice-portal/clinical-topics/";
const voice = nidcd + "taking-care-your-voice";
const development = nidcd + "speech-and-language";

export type Lesson = {
  title: string;
  idea: string;
  scene: string;
  question: string;
  options: [string, string, string];
  answer: number;
  reason: string;
  source: string;
  lab?: "listener" | "planning" | "voice" | "fluency";
};
export const lessons: Lesson[] = [
  {
    title: "How speech works",
    idea: "Speech is the sound we make with coordinated movements. Language lets us share ideas using words or signs. Communication also includes gestures and pictures.",
    scene:
      "Mei points to a picture of water. Her friend understands and brings a glass.",
    question: "What can we tell from this exchange?",
    options: [
      "Mei cannot speak.",
      "The picture carried her message.",
      "Mei cannot understand words.",
    ],
    answer: 1,
    reason:
      "The friend understood her request. We have no information about why Mei chose a picture.",
    source: "https://www.asha.org/public/speech/disorders/aac/",
  },
  {
    title: "Breathing for speech",
    idea: "Your diaphragm is a muscle below your lungs. As it contracts, your chest cavity expands and air comes in. Most speech uses air flowing out of the lungs through the windpipe.",
    scene:
      "Imagine air moving from the lungs up to the voice box. Now imagine the tongue shaping that sound.",
    question: "Which part supplies the outgoing air?",
    options: ["Lungs", "Tongue", "Lips"],
    answer: 0,
    reason:
      "The lungs supply airflow. Other structures turn that airflow into recognisable speech sounds.",
    source: "https://www.nhlbi.nih.gov/health/lungs/breathing-benefits",
  },
  {
    title: "Phonation",
    idea: "Your larynx is the voice box in your neck. Inside it are two small folds of tissue. Airflow can set them vibrating. Making voice this way is called phonation.",
    scene:
      "Compare the buzzing sound at the start of “zoo” with the hiss at the start of “sun”. The tongue positions are similar.",
    question: "What usually adds the buzz to /z/?",
    options: ["A faster tongue", "A higher jaw", "Vocal fold vibration"],
    answer: 2,
    reason:
      "The folds normally vibrate for /z/. Air passing through a narrow space in the mouth contributes the hiss in both sounds.",
    source: voice,
  },
  {
    title: "Articulation",
    idea: "The lips, tongue and jaw shape sounds. The roof of the mouth includes a hard front part and a softer back part. Small changes in where air is blocked can change a word.",
    scene:
      "At the start of “pie”, the lips come together. At the start of “tie”, the tongue touches the ridge behind the upper teeth.",
    question: "What changed between the two starting sounds?",
    options: [
      "The meaning of the vowel",
      "Where airflow was blocked",
      "Which lung supplied the air",
    ],
    answer: 1,
    reason:
      "This is called place of articulation. Both sounds involve briefly stopping and releasing the airflow.",
    source: "https://pressbooks.pub/essentialsoflinguistics/chapter/2-7-classifying-consonants/",
  },
  {
    title: "Brain and language",
    idea: "Connected brain areas help us understand words, choose a message and organise speech. In most people, the left side has an important role in language. Aphasia can affect speaking, understanding, reading or writing.",
    scene: "Jun points to a key when asked, but pauses when asked to name it.",
    question: "Which observation stays closest to the evidence?",
    options: [
      "Jun selected the key and paused during naming.",
      "Jun has damage in one exact brain area.",
      "Jun has forgotten what keys are for.",
    ],
    answer: 0,
    reason:
      "Recognition and naming make different demands. One response cannot locate a brain injury or establish a diagnosis.",
    source: nidcd + "aphasia",
  },
  {
    title: "Dysarthria",
    lab: "listener",
    idea: "Dysarthria affects how speech movements are carried out. Strength, speed, precision or coordination can change. Breathing, voice and articulation can all be involved.",
    scene:
      "Sam knows what he wants to say. One listener understands the whole message. Another misses two words. How easily a listener can make out speech is called intelligibility.",
    question: "What else could affect what the listener hears?",
    options: [
      "Only the speaker’s vocabulary",
      "Only the speaker’s age",
      "Background noise and listener familiarity",
    ],
    answer: 2,
    reason:
      "Understanding speech depends on the listening situation too. The listener comparison cannot isolate a motor problem.",
    source: asha + "dysarthria-in-adults/",
  },
  {
    title: "Apraxia of speech",
    lab: "planning",
    idea: "Before speaking, the brain plans and coordinates a sequence of movements. Acquired apraxia of speech can disrupt planning or programming even when the muscles have enough strength.",
    scene:
      "An adult tries a longer word several times. The sounds differ on some attempts. The listener also wonders about rhythm and stress.",
    question: "Which question explores motor planning?",
    options: [
      "How heavy is the object?",
      "How do movement sequences and stress change across attempts?",
      "Can the listener spell the word?",
    ],
    answer: 1,
    reason:
      "Planning includes the order and timing of movements. Variable attempts alone cannot diagnose apraxia. Apraxia, dysarthria and aphasia can occur together.",
    source: asha + "acquired-apraxia-of-speech/",
  },
  {
    title: "Voice and pitch",
    lab: "voice",
    idea: "Pitch is how high or low a voice sounds. Fundamental frequency estimates how often a vibration pattern repeats each second. We measure this in hertz (Hz). Loudness is a different property.",
    scene:
      "A fictional speaker raises their pitch at the end of a question. The last few dots sit higher on the graph.",
    question: "What does a higher dot show here?",
    options: ["Higher estimated frequency", "Greater loudness", "More effort"],
    answer: 0,
    reason:
      "The chart only plots frequency over time. It does not measure effort, vocal health or how loud the speaker sounded.",
    source: asha + "voice-disorders/",
  },
  {
    title: "Fluency and stuttering",
    lab: "fluency",
    idea: "Fluency describes the flow and timing of speech. People sometimes repeat, pause or restart. Stuttering can involve sound repetitions, stretched sounds or blocks where speech feels stuck. A written transcript misses much of that experience.",
    scene:
      "Rae repeats a word and pauses. She says what matters most to her is having enough time to finish her story.",
    question: "Which observation best includes Rae’s own perspective?",
    options: [
      "Her pause lasted 0.6 seconds.",
      "She repeated one word.",
      "She wants time to finish her story.",
    ],
    answer: 2,
    reason:
      "Timing is only part of the picture. Effort, feelings and participation matter. A count cannot tell us how the experience affected Rae.",
    source: asha + "fluency-disorders/",
  },
  {
    title: "Learning language",
    idea: "Children learn links between sounds or signs, people, objects and actions during everyday interactions. Receptive language is what someone understands. Expressive language is what they convey.",
    scene:
      "In a fictional story, Kai hears “Where is the ball?” and points to it. Later Kai signs “more”.",
    question:
      "Which observation gives a clue about understanding the question?",
    options: [
      "Signing “more” later",
      "Pointing to the ball in response",
      "The size of the ball",
    ],
    answer: 1,
    reason:
      "Pointing fits the question. The sign is an example of expressing a message. More examples across settings would give us a fuller picture.",
    source: development,
  },
  {
    title: "Child communication",
    idea: "Communication can develop through gaze, gestures, sounds, signs and words. A milestone describes a skill often seen around a particular stage. One moment gives only a small part of a child’s story.",
    scene:
      "In a fictional family, Lin uses Mandarin with grandparents, English at preschool and gestures with both. An English-only list leaves out many things Lin communicates.",
    question: "What information would make the description more complete?",
    options: [
      "Examples from both languages and familiar people",
      "Only English words spoken today",
      "Only the longest sentence",
    ],
    answer: 0,
    reason:
      "Opportunities to use each language vary by setting. A multilingual child’s communication is distributed across people and places. This story is not a developmental screen.",
    source:
      "https://www.asha.org/practice-portal/professional-issues/multilingual-service-delivery/",
  },
  {
    title: "Swallowing anatomy",
    idea: "The mouth prepares food and the tongue moves it back. During the throat phase, several structures work together to protect the airway. The oesophagus is a muscular tube that carries material toward the stomach.",
    scene:
      "Trace this simplified route on paper. Mouth → throat → oesophagus → stomach. The windpipe leads to the lungs and is a separate path.",
    question: "Which tube leads toward the stomach?",
    options: ["Windpipe", "Voice box", "Oesophagus"],
    answer: 2,
    reason:
      "The oesophagus connects the throat to the stomach. This anatomy lesson cannot assess swallowing safety or guide eating and drinking.",
    source: asha + "adult-dysphagia/",
  },
  {
    title: "Case review",
    idea: "A useful case note separates what happened, what the person says matters and what we still need to learn.",
    scene:
      "After a stroke, Devi points to tea, says “茶”, then pauses before saying “tea”. Devi wants to order independently. Her family says she used both languages before the stroke.",
    question: "Which note is most useful for the next conversation?",
    options: [
      "The language switch proves a new problem.",
      "Devi used a gesture and two languages. Ask what has changed for her.",
      "The pause proves a speech movement disorder.",
    ],
    answer: 1,
    reason:
      "The note keeps Devi’s communication options visible. Her language history and priorities help frame further questions. The exchange cannot establish why she paused.",
    source: asha + "aphasia/",
  },
];
