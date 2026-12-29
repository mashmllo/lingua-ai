# LINGUA

**Language Intervention and Neurorehabilitation through Guided User Assistance**

*Advancing human communication through intelligent technology.*

LINGUA is an autonomous, multilingual AI-powered research platform exploring the intersection of computer science and speech-language pathology.

The platform integrates multimodal artificial intelligence, acoustic signal processing, computational linguistics, adaptive learning and evidence-informed knowledge retrieval to support personalised speech and language practice, accessible communication and longitudinal performance analysis.

## Objectives

- Automate speech and language practice workflows.
- Enable personalised and adaptive communication activities.
- Support multilingual and culturally responsive communication.
- Investigate the reliability and limitations of AI in speech-language pathology.
- Promote accessibility, user autonomy and responsible healthcare innovation.
- Bridge computational research and evidence-based clinical practice.

## Core Modules

- **LINGUA Coach** - Autonomous speech and language practice.
- **LINGUA Analytics** - Acoustic and linguistic performance analysis.
- **LINGUA Connect** - Augmentative and alternative communication (AAC).
- **LINGUA Knowledge** - Evidence-informed research and knowledge retrieval.
- **LINGUA Research Lab** - Automated experimentation, benchmarking and evaluation.

## Research and Clinical Disclaimer

LINGUA is an independent research and educational software prototype. It is not a clinically validated medical device and is not intended to diagnose communication disorders, prescribe treatment or replace qualified speech-language therapists.

## Phase 9 · Speech science and Academy

Open [Academy](http://127.0.0.1:3000/#academy) after starting the studio with `npm.cmd run dev`. Try **Dysarthria** to compare listeners, **Apraxia of speech** to explore repeated syllables, **Voice and pitch** to read a frequency plot or **Fluency and stuttering** to label fictional events. Each of the 13 lessons includes an explanation, a case or demonstration, a question with feedback and a source. Progress clears on reload.

The [lesson notes](docs/learning-journal/phase-09.md) explain what these observations can tell us. Academy collects no recordings. Child examples are fictional and swallowing content covers anatomy only. The existing adult [Research Lab](http://127.0.0.1:3000/#research-lab) also shows frequency range and total quiet time under **Pitch and sound timing**.

## Phase 8 · Languages (v0.4.0)

After [setup](docs/development.md), run `npm.cmd run dev` and open [Languages](http://127.0.0.1:3000/#languages). Select **Try a mixed example**, then **Compare reply**. Switch prompts between Singapore English and Mandarin across six activities. Settings saves the starting prompt language. Coach remains in English.

The prototype compares three text rules using a small bilingual vocabulary. Unknown words leave the response open. Optional speech requires compatible local browser voices or recognition packs. The [lesson](docs/learning-journal/phase-08.md) explores code-switching, word finding and tones. No clinical or accent assessment is performed.

## Phase 7 · Knowledge

Start both servers with `npm.cmd run dev` after [setup](docs/development.md). Open [Knowledge](http://127.0.0.1:3000/#knowledge) and compare **Word finding** with **Everyday communication**. Five outcome summaries from three publications include PubMed links and limitations. Search uses a small concept dictionary and keyword matches. See [Lesson 7](docs/learning-journal/phase-07.md) and the [local import and review guide](docs/evidence.md).

## Phase 6 · Connect (v0.3.0)

Run `npm.cmd run dev` and open [AAC](http://127.0.0.1:3000/#aac). Choose **Practise a conversation**, select **Tea**, then **Send to partner**. Try answering the follow-up with just “hot”. Eight English situations accept text, symbol choices or confirmed speech. The partner uses limited word rules and can misunderstand requests.

**My board** offers English, Mandarin and Malay tiles. **Download offline board** saves a standalone HTML file with standard tiles. Voice output requires a matching local browser voice. Explicitly saved pins are shared across local accounts on this browser and survive sign-out and account deletion. Use **Erase all pins** on each board to clear them. Use only fictional content. See [Lesson 6](docs/learning-journal/phase-06.md).

## Phase 5 · Adaptive coach

After [setup](docs/development.md), run `npm.cmd run dev` and open [Practice](http://127.0.0.1:3000/#practice). Choose **Find a word** or **Understand a message**, then **Start coach**. Each four-item round adjusts the next prompt using transparent rules. The [lesson](docs/learning-journal/phase-05.md) explains the choices. Resume an interrupted coach round in the same tab or clear the last five rounds from Analytics. The coach uses local templates and has no model key requirement.

## Phase 4 · Fixed practice (v0.2.0)

From the project root, run `npm.cmd run dev` after [setup](docs/development.md). Open [Practice](http://127.0.0.1:3000/#practice), choose First check-in or Full practice, then start. Try a hint, type an answer, select an option or confirm a speech transcript. Continue after each response to reach your session summary. Analytics retains the latest completed round in tab memory until refresh. Leaving Practice discards unfinished work. See [Lesson 4](docs/learning-journal/phase-04.md).

## Phase 3 · Speech and language

Use the [Python 3.12 setup](docs/development.md) and run `npm.cmd run dev`. Open [Research Lab](http://127.0.0.1:3000/#research-lab) and follow [Lesson 3](docs/learning-journal/phase-03.md). Try typing first. Optional recordings stay in memory and go to the local API only when you choose Analyse recording. The bundled recognizer uses US English. Review its draft before analysing the words.

## Phase 2 preview (v0.1.0)

New to speech-language therapy? Begin with [Lesson 1 · What counts as successful communication?](docs/clinical-foundations/01-communication.md).

From the project root, run `npm.cmd run dev` after [setup](docs/development.md). Open [the studio](http://127.0.0.1:3000) and try [Lesson 2](docs/learning-journal/phase-02.md). Use a guest session or open Settings to create a local demo account. Accounts retain preferences across sign-ins. Practice counts and communication drafts stay in the tab. Speech examples are fictional. The six-product vision remains a longer-term goal.

Read [Lesson 1](docs/clinical-foundations/01-communication.md), [roadmap](ROADMAP.md), [requirements](REQUIREMENTS.md), [architecture](ARCHITECTURE.md) and [ethics](ETHICS.md).
