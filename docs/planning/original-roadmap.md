# **LINGUA — Full Project Development Roadmap**

**Language Intervention and Neurorehabilitation through Guided User Assistance**

*Advancing human communication through intelligent technology.*

Repository

`lingua-ai`

Project duration

**24 weeks**

Development approach

**Modular, agentic AI**

Weekly commitment

**6–10 hours**

Project type

**Independent research**

Primary objective

**NUS MSc (SLP) portfolio**

## **1. Project vision**

LINGUA is an autonomous, multilingual and multimodal AI research platform designed to investigate how intelligent technologies can support speech, language and functional communication.

The platform will automate:

- User onboarding
- Baseline communication activities
- Speech and language analysis
- Communication performance profiling
- Personalised practice planning
- Exercise generation
- Interactive practice sessions
- Feedback and cueing
- Difficulty adaptation
- Progress monitoring
- Assistive communication
- Research literature processing
- Model benchmarking
- Research report generation

The long-term objective is to develop an integrated research ecosystem at the intersection of computer science and speech-language pathology.

### **1.1 Portfolio objectives**

NUS accepts applicants from different academic disciplines but gives preference to relevant backgrounds in anatomy, linguistics, physiology or psychology. It also evaluates communication, critical reasoning, professionalism, reflectiveness and other personal competencies.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://medicine.nus.edu.sg\&sz=32)

medicine.nus.edu.sg



LINGUA should therefore demonstrate more than your software engineering abilities.

| Competency               | Portfolio evidence                                  |
| ------------------------ | --------------------------------------------------- |
| Computer science         | Full-stack platform and system architecture         |
| Artificial intelligence  | Multimodal AI and autonomous workflows              |
| Linguistics              | Phonetics, phonology, syntax and semantics          |
| Neuroscience             | Understanding neurological communication disorders  |
| Clinical reasoning       | Evidence-informed exercise design and limitations   |
| Research                 | Experimental methodology and statistical evaluation |
| Healthcare ethics        | Privacy, consent, safety and autonomy               |
| Human-centred design     | Accessible communication interfaces                 |
| Professional development | Clinical learning and reflective documentation      |

# **2. Product ecosystem**

LINGUA will consist of six interconnected products.

**LINGUA Coach**

Autonomous speech and language practice

Personalised exercises, interactive conversations, automated cueing and adaptive feedback.

**LINGUA Analytics**

Computational speech and language analysis

Acoustic features, linguistic analysis, descriptive performance profiles and longitudinal monitoring.

**LINGUA Connect**

Augmentative and alternative communication

Communication boards, predictive phrases, alternative input and multilingual communication.

**LINGUA Knowledge**

Evidence-informed knowledge engine

Research ingestion, retrieval-augmented generation, source verification and knowledge representation.

**LINGUA Research Lab**

Automated research experimentation

Benchmarking, simulated sessions, bias analysis, model comparison and reproducible experiments.

**LINGUA Academy**

Speech-language pathology education

Interactive anatomy, physiology, linguistics and simulated clinical case studies.

# **3. Clinical domain coverage**

The NUS MSc (Speech & Language Pathology) curriculum covers five major areas across adult and paediatric populations: speech, language, voice, fluency and swallowing.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://medicine.nus.edu.sg\&sz=32)

medicine.nus.edu.sg



LINGUA's long-term architecture should accommodate all five.

| Clinical domain                   | Proposed functionality                                     | Priority |
| --------------------------------- | ---------------------------------------------------------- | -------- |
| Aphasia                           | Word retrieval, comprehension and functional communication | P0       |
| AAC                               | Symbol-based and alternative communication                 | P0       |
| Dysarthria                        | Intelligibility and acoustic analysis                      | P1       |
| Multilingual communication        | Language-specific and code-switching analysis              | P1       |
| Apraxia of speech                 | Speech sequencing research activities                      | P2       |
| Voice disorders                   | Acoustic voice visualisation                               | P2       |
| Stuttering                        | Descriptive fluency analysis                               | P2       |
| Speech sound disorders            | Articulation and phonological practice prototypes          | P2       |
| Developmental language disorders  | Vocabulary, grammar and comprehension prototypes           | P2       |
| Cognitive-communication disorders | Attention, memory and communication activities             | P2       |
| Social communication              | Functional interaction scenarios                           | P2       |
| Dysphagia                         | Anatomy and physiology education                           | P3       |

-

  P0

  &#x20;Essential for the first release.


-

  P1

  &#x20;Essential for the full research release.


-

  P2

  &#x20;Expansion modules.


-

  P3

  &#x20;Longer-term educational development.



I would not attempt to implement every disorder simultaneously. Aphasia and AAC should form the clinically grounded core, with the other domains added through a common plugin architecture.

# **4. Overall architecture**

### **4.1 Technology stack**

| Component           | Recommended technology             |
| ------------------- | ---------------------------------- |
| Frontend            | Next.js, React, TypeScript         |
| UI framework        | Tailwind CSS, shadcn/ui            |
| Backend             | Python, FastAPI                    |
| Agent orchestration | LangGraph                          |
| LLM integration     | Provider-independent model adapter |
| Speech recognition  | Whisper, wav2vec 2.0               |
| Speech synthesis    | Multilingual TTS                   |
| Acoustic analysis   | Parselmouth, Praat, librosa        |
| Phoneme alignment   | Montreal Forced Aligner            |
| NLP                 | spaCy, Hugging Face Transformers   |
| Machine learning    | PyTorch                            |
| Database            | PostgreSQL                         |
| Vector search       | pgvector                           |
| Background jobs     | Redis-backed task queue            |
| Audio storage       | S3-compatible storage              |
| Research analysis   | Jupyter, SciPy, statsmodels        |
| Experiment tracking | MLflow                             |
| Visualisations      | Recharts, Plotly                   |
| Testing             | Pytest, Vitest, Playwright         |
| Deployment          | Docker Compose                     |
| CI/CD               | GitHub Actions                     |
| Documentation       | MkDocs                             |

Given your full-stack and AI engineering experience, I recommend a **modular monolith first**, rather than introducing numerous independent microservices immediately. Neo4j, Temporal and dedicated vector databases can be introduced later if the complexity warrants them.

### **4.2 Repository structure**

```plaintext
lingua-ai/
├── apps/
│   ├── web/
│   └── api/
├── lingua/
│   ├── agents/
│   ├── orchestration/
│   ├── speech/
│   ├── language/
│   ├── exercises/
│   ├── adaptation/
│   ├── conversation/
│   ├── aac/
│   ├── knowledge/
│   ├── analytics/
│   ├── safety/
│   └── evaluation/
├── domains/
│   ├── aphasia/
│   ├── dysarthria/
│   ├── apraxia/
│   ├── voice/
│   ├── fluency/
│   ├── paediatric/
│   └── dysphagia-education/
├── research/
│   ├── experiments/
│   ├── notebooks/
│   ├── benchmarks/
│   ├── protocols/
│   └── reports/
├── data/
│   ├── manifests/
│   ├── synthetic/
│   └── exercises/
├── docs/
│   ├── architecture/
│   ├── clinical-foundations/
│   ├── literature-review/
│   ├── ethics/
│   ├── learning-journal/
│   └── decisions/
├── tests/
├── infra/
├── scripts/
├── .github/
│   └── workflows/
├── docker-compose.yml
├── CONTRIBUTING.md
├── SECURITY.md
├── ROADMAP.md
├── LICENSE
└── README.md
```

Restricted datasets, personal information and sensitive audio recordings must not be committed to the repository.

# **5. Master development timeline**

## **24-week implementation plan**

Development phases and milestones

Week 4

**v0.1 — Platform**

Week 8

**v0.2 — Aphasia MVP**

Week 12

**v0.3 — Autonomous coach**

Week 16

**v0.4 — Multilingual AI**

Week 20

**v0.5 — Research Lab**

Week 24

**v1.0 — Portfolio release**

# **6. Detailed implementation roadmap**

## **Phase 1 — Project foundation**

Weeks 1–2

### **Week 1: Clinical research and requirements**

- Define project objectives and intended use.
- Review the NUS speech-language pathology curriculum.
- Study speech, language, hearing and communication.
- Understand aphasia, dysarthria and apraxia of speech.
- Conduct a preliminary literature review.
- Document existing speech and language software.
- Identify research gaps.
- Establish project boundaries and ethical principles.

### **Week 2: Software architecture**

- Define functional and non-functional requirements.
- Create system architecture and data flow diagrams.
- Establish database schemas.
- Define common domain interfaces.
- Set up the GitHub repository.
- Configure development environments.
- Establish testing conventions and CI pipelines.
- Define accessibility and security requirements.

### **Deliverables**

- `PROPOSAL.md`
- `REQUIREMENTS.md`
- `ARCHITECTURE.md`
- `ROADMAP.md`
- `ETHICS.md`
- Preliminary literature review
- Initial risk register

**Completion criteria:** The project has a defined scope, research direction, architecture and reproducible development environment.

## **Phase 2 — Core application platform**

Weeks 3–4

### **Week 3: Backend infrastructure**

- FastAPI application.
- PostgreSQL integration.
- Database migrations.
- Authentication and session management.
- User preference management.
- Model-provider interfaces.
- Audio storage abstraction.
- Background processing.
- Structured logging.

### **Week 4: Frontend infrastructure**

Build the initial pages:

| Page         | Function                                 |
| ------------ | ---------------------------------------- |
| Landing page | Project overview and research disclaimer |
| Dashboard    | Communication goals and practice history |
| Onboarding   | Language and accessibility preferences   |
| Practice     | Interactive activity interface           |
| Analytics    | Descriptive results and visualisations   |
| AAC          | Alternative communication board          |
| Research Lab | Experiment management                    |
| Knowledge    | Research exploration                     |
| Academy      | Clinical education                       |
| Settings     | Privacy, language and accessibility      |

Implement keyboard navigation, adjustable text sizes, high contrast, reduced cognitive load, accessible controls and alternatives to voice input.

Target WCAG 2.2 AA compliance, while recognising that formal accessibility testing requires more than automated checks.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.w3.org\&sz=32)

w3.org



**Release:** `v0.1.0`

## **Phase 3 — Speech and language processing engines**

Weeks 5–6

### **Week 5: Speech processing**

Implement:

- Browser microphone recording
- Audio preprocessing
- Voice activity detection
- Noise and recording-quality checks
- Speech-to-text
- Timestamp extraction
- Pitch tracking
- Speech and articulation rate estimation
- Pause detection
- Phoneme alignment
- Recognition uncertainty estimation

### **Week 6: Language processing**

Implement descriptive analysis of:

- Lexical diversity
- Word retrieval task responses
- Sentence structure
- Grammatical patterns
- Semantic similarity
- Narrative content
- Repetition
- Task-relevant information
- Multilingual text normalisation

Each result must distinguish between:

1. What the user actually communicated.
2. What the system recognised.
3. What the system inferred.
4. What remains uncertain.

**Completion criteria:** Speech and text inputs can be converted into structured outputs with traceable model versions and uncertainty indicators.

## **Phase 4 — Aphasia and exercise engine**

Weeks 7–8

### **Week 7: Exercise framework**

Develop a common exercise schema containing:

- Exercise type
- Learning objective
- Target language
- Difficulty
- Prompt
- Expected response
- Acceptable alternatives
- Cue hierarchy
- Evaluation method
- Source or rationale
- Accessibility requirements

### **Exercise library**

| Exercise category      | Examples                            |
| ---------------------- | ----------------------------------- |
| Naming                 | Picture and object naming           |
| Word retrieval         | Semantic and phonological cues      |
| Receptive language     | Word-to-picture matching            |
| Expressive language    | Sentence completion                 |
| Auditory comprehension | Listen and select                   |
| Reading comprehension  | Short text and questions            |
| Semantic processing    | Categorisation and associations     |
| Functional language    | Requests and everyday communication |

### **Week 8: Automated baseline and evaluation**

Create non-diagnostic baseline activities, a task selection engine and a descriptive communication profile.

Implement structured naming and comprehension evaluation with:

- Correct response
- Acceptable alternative
- Partial completion
- Uncertain response
- Skipped activity

The system must not automatically classify uncertain speech recognition as an incorrect answer.

**Release:** `v0.2.0`

**Completion criteria:** LINGUA can run a complete independent aphasia-oriented demonstration session with text or speech responses.

## **Phase 5 — Autonomous AI coach**

Weeks 9–10

### **Week 9: Agent orchestration**

Implement the following specialised components as constrained agents or deterministic services where appropriate.

| Agent            | Responsibility                             |
| ---------------- | ------------------------------------------ |
| Orchestrator     | Coordinates the entire session             |
| Profile Agent    | Summarises observed task performance       |
| Planning Agent   | Generates an appropriate practice schedule |
| Exercise Agent   | Selects and generates exercises            |
| Speech Agent     | Invokes acoustic and recognition tools     |
| Language Agent   | Interprets linguistic responses            |
| Evaluation Agent | Scores task performance                    |
| Feedback Agent   | Generates supportive feedback              |
| Adaptation Agent | Adjusts future activities                  |
| Safety Agent     | Enforces scope and uncertainty rules       |
| Progress Agent   | Updates performance history                |

### **Week 10: Autonomous session workflow**

Implement:

- Autonomous exercise selection
- Progressive cueing
- Difficulty adjustment
- Session interruption and recovery
- User-requested breaks
- Automatic progress updates
- Next-session planning
- Failure handling
- Alternative response methods

The system should adapt to confirmed performance without interpreting it as a clinical diagnosis.

**Completion criteria:** A user can start and finish a personalised practice session without a human operating the platform.

## **Phase 6 — Functional communication and AAC**

Weeks 11–12

### **Week 11: Functional communication simulator**

This should become one of LINGUA's primary research differentiators.

The Big CACTUS randomised trial found that self-managed computerised aphasia therapy improved word retrieval but did not demonstrate equivalent improvement in everyday conversation.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://pubmed.ncbi.nlm.nih.gov\&sz=32)

pubmed.ncbi.nlm.nih.gov



LINGUA could investigate how AI evaluates communication in unfamiliar, realistic scenarios rather than only scoring isolated words.

**Ordering food**

**Shopping**

**Public transport**

**Telephone calls**

**Medical appointments**

**Social conversations**

**Workplace interactions**

**Daily communication**

The conversation engine should evaluate whether the intended message was communicated, accept multiple valid expressions and avoid treating perfect grammar as the sole measure of successful communication.

### **Week 12: LINGUA Connect**

Implement AAC functionality:

- Customisable communication boards
- Symbol and text combinations
- Phrase prediction
- Text-to-speech
- Frequently used messages
- Multilingual vocabulary
- Alternative input modes
- Offline communication board
- User-controlled message editing

**Release:** `v0.3.0`

## **Phase 7 — Evidence-informed knowledge engine**

Weeks 13–14

### **Week 13: Research ingestion pipeline**

The system automatically processes research from permitted sources such as:

- PubMed
- PubMed Central
- ASHA Practice Portal
- Open-access research journals
- Institutional research repositories

Pipeline:

```plaintext
Source discovery
    ↓
Metadata and permission checks
    ↓
Document extraction
    ↓
Study classification
    ↓
Evidence extraction
    ↓
Chunking and indexing
    ↓
Candidate knowledge update
    ↓
Validation and versioning
```

Automatically extract:

- Research title and authors
- Publication date
- Study population
- Study design
- Intervention or technology
- Outcome measures
- Findings
- Limitations
- DOI and source references

### **Week 14: RAG and evidence retrieval**

Implement:

- Semantic and keyword search
- Hybrid retrieval
- Reranking
- Structured evidence extraction
- Citation generation
- Contradictory evidence identification
- Source provenance
- Versioned knowledge snapshots

The system can automatically ingest and organise new research, but unreviewed findings must not automatically change active practice protocols.

**Completion criteria:** Evidence-related outputs are traceable to their original sources, with appropriate abstention when supporting evidence is insufficient.

## **Phase 8 — Multilingual intelligence**

Weeks 15–16

### **Week 15: Language architecture**

Create a language plugin system.

```plaintext
LanguagePlugin
├── Text normalisation
├── Tokenisation
├── Phonological representation
├── Speech recognition adapter
├── Speech synthesis adapter
├── Exercise generation
├── Response evaluation
└── Cultural vocabulary
```

Initial language support:

| Language                        | Scope                    |
| ------------------------------- | ------------------------ |
| Singapore English               | Primary implementation   |
| Mandarin                        | Secondary implementation |
| English–Mandarin code-switching | Research prototype       |
| Malay                           | Future expansion         |
| Tamil                           | Future expansion         |
| Cantonese                       | Future expansion         |
| Hokkien                         | Future expansion         |

### **Week 16: Multilingual analysis**

Implement:

- Automatic language identification
- Language switching
- Code-switching detection
- Language-specific exercise libraries
- Multilingual responses
- Accent-aware evaluation
- Cross-language model comparison

This is especially relevant to Singapore. Multilingual communication differences must not be mistaken for disorders simply because they differ from monolingual norms.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.asha.org\&sz=32)

asha.org



**Release:** `v0.4.0`

## **Phase 9 — Extended clinical domains and Academy**

Weeks 17–18

### **Week 17: Extended speech modules**

Develop research prototypes for:

- Dysarthria
- Apraxia of speech
- Voice analysis
- Fluency analysis

[Voice Biometrics: The Essential Guide | PHONEXIA](https://images.openai.com/static-rsc-4/BZJ3QweXUrlTNy-7IfufBLzzEs5hF2e_UXJBciQc6bsyIer9RL9AvesiTfYdh1K3IOWxtS3oN9YsMyg60Mc6uQdA9p8vcgZHHv-DLzryYGrCc_dhLFmG0xskDCRCR_9AUsMaji9ospbS0PyFS7-aPuc_oSmKp4Rug8_E3ts_i2o?purpose=inline)

**Speech production**

Articulation and motor speech

[Praat tutorial | Maria Gouskova](https://images.openai.com/static-rsc-4/Xxkj4ftxMtGiDJBJdQQPygn9KysQgvyZfLr6VMy0zhbqfCGaxYOKLzKg0RNCG4B_k_fhMQUcKsj1jtk4d6e-skfHo56sGaQMDGs_E-bDfDZdVvSSymmHlvvas6hZtL8LkzRC7brdOsm4LAuOApPBh2xhy7lAkj-kwagy6a2LyXM?purpose=inline)

**Speech analysis**

Acoustic characteristics

[Larynx - Superior View | Carlson Stock Art](https://images.openai.com/static-rsc-4/tl-qYzT_rzb5c91Rxfsw9tMnqfPAiEnZtYwa05uy5TtDIYMTH_b3oSxJxeyw3Vc6JykcPcK9wzQI08__sCxM80sRu1ok3GV6R5c1AK0yrA41tCdVqZP1BmMeoKHMTwC4NECAaje6xb5MJB5SfCdgAvhUE2KpQ0Mp0D6ii1qV75w?purpose=inline)

**Voice**

Phonation and vocal anatomy

[What Is Speech-Language Pathology?](https://images.openai.com/static-rsc-4/KHxo8KLFuP8ljJyctVnAqUcIEP91qejW5Qz5VzbFoVSAN-_-9jh8tnPPIhRSmPHnUbXtz70TLt-hvj5KRdiW9et1rmL7jBgaJb9Y_uY7c1qUNSiqaRwelZKa3ocTL3OkN5GLlQBt5xw7k27Dohcg2NUg38iHXRDE3C0MDOACTq8?purpose=inline)

**Neurolinguistics**

Brain and language networks

### **Week 18: LINGUA Academy**

Develop interactive learning modules covering:

- Anatomy of speech production
- Respiratory system
- Phonation
- Articulation
- Neuroanatomy
- Language acquisition
- Paediatric communication development
- Voice and fluency
- Swallowing anatomy and physiology
- Simulated clinical case studies

Dysphagia functionality should remain educational. It should not recommend food consistencies, prescribe swallowing exercises or assess whether an individual can safely swallow.

Paediatric modules should initially use fictional cases and educational demonstrations rather than collecting children's recordings.

## **Phase 10 — Automated Research Lab**

Weeks 19–20

### **Week 19: Experiment infrastructure**

The research laboratory should operate independently of the user-facing practice platform.

Implement:

- Dataset connectors
- Synthetic user profiles
- Experiment configuration
- Automated session simulation
- Model selection
- Seeded, reproducible testing
- Background experiment execution
- Results storage
- Metric calculation
- Error analysis

### **Week 20: Automated benchmarking**

| Experiment               | Comparison                                        |
| ------------------------ | ------------------------------------------------- |
| Speech recognition       | Whisper vs wav2vec 2.0                            |
| Language evaluation      | Exact matching vs semantic evaluation             |
| Evidence grounding       | RAG vs non-RAG generation                         |
| Adaptation               | Static vs adaptive task selection                 |
| Orchestration            | Single agent vs multi-agent workflow              |
| Communication            | Isolated naming vs functional scenarios           |
| Error handling           | Conventional scoring vs uncertainty-aware scoring |
| Multilingual performance | English vs Mandarin vs code-switching             |

### **Potential datasets**

| Dataset                                                                                                         | Research application             |
| --------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| [AphasiaBank](https://talkbank.org/aphasia/index.html?utm_source=chatgpt.com)                                   | Aphasia and language analysis    |
| [Speech Accessibility Project](https://speechaccessibilityproject.beckman.illinois.edu/?utm_source=chatgpt.com) | Atypical speech recognition      |
| UA-Speech                                                                                                       | Dysarthric speech recognition    |
| Synthetic test fixtures                                                                                         | Software and workflow validation |

AphasiaBank requires faculty-advisor involvement for student access to restricted resources. The Speech Accessibility Project requires a data-use agreement and institutional authorisation.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://talkbank.org\&sz=32)

talkbank.org+1



Do not make access to these datasets a prerequisite for the core MVP.

**Release:** `v0.5.0`

## **Phase 11 — Validation and security**

Weeks 21–22

### **Week 21: Software validation**

| Test category       | Coverage                                  |
| ------------------- | ----------------------------------------- |
| Unit tests          | Individual processing functions           |
| Integration tests   | Interaction between modules               |
| End-to-end tests    | Complete autonomous sessions              |
| Regression tests    | Model and software updates                |
| Accessibility tests | Navigation and input alternatives         |
| Performance tests   | Latency and resource utilisation          |
| AI evaluation       | Grounding and response accuracy           |
| Failure tests       | Unavailable models, noise and uncertainty |

### **Week 22: Security and safety**

Apply your cybersecurity background to implement:

- Data encryption
- Explicit microphone permissions
- Consent management
- Audio retention controls
- Data export and deletion
- Access control
- Secure API authentication
- Prompt-injection resistance
- Dependency scanning
- Secret scanning
- Audit trails
- Separation of public and restricted research data

Test adversarial and difficult scenarios:

- Poor-quality recordings
- Speech recognition failure
- Unsupported languages
- Incorrect research citations
- Overconfident evaluation
- Requests for medical diagnosis
- User distress or fatigue
- Model timeout or service failure

Singapore's HSA regulates digital health products based in part on their intended medical purpose. A future version intended to diagnose, treat or monitor medical conditions would require appropriate regulatory consideration; a disclaimer alone would not exempt it.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.hsa.gov.sg\&sz=32)

Health Sciences Authority



## **Phase 12 — Portfolio and final release**

Weeks 23–24

### **Week 23: Research documentation**

Prepare an independent research report containing:

1. Abstract
2. Introduction
3. Clinical background
4. Literature review
5. Research questions
6. System architecture
7. Methodology
8. Evaluation
9. Results
10. Discussion
11. Ethical considerations
12. Limitations
13. Future work
14. References

### **Proposed research title**

*Towards Autonomous Multilingual Speech and Language Technologies: Evaluating Reliability, Accessibility and Functional Communication in AI-Assisted Practice.*

### **Week 24: Portfolio deployment**

- Publish the research prototype.
- Finalise repository documentation.
- Record a demonstration video.
- Publish reproducible research scripts.
- Prepare architecture diagrams.
- Prepare a research poster.
- Create a project presentation.
- Write a personal reflection.
- Prepare NUS interview talking points.

**Release:** `v1.0.0`

# **7. Research evaluation framework**

The platform should evaluate engineering reliability separately from potential clinical effectiveness.

| Metric                     | Measures                                        |
| -------------------------- | ----------------------------------------------- |
| Word error rate (WER)      | Speech recognition errors                       |
| Character error rate (CER) | Character-level recognition errors              |
| Phoneme error rate         | Phonetic recognition performance                |
| Macro F1-score             | Label classification performance                |
| False correction rate      | Valid responses incorrectly rejected            |
| Uncertainty calibration    | Relationship between confidence and correctness |
| Abstention accuracy        | Appropriate deferral of uncertain results       |
| Functional task success    | Completion of predefined communication goals    |
| Citation accuracy          | Whether referenced sources support the output   |
| Task completion rate       | System usability                                |
| Response latency           | Processing efficiency                           |
| Subgroup performance gaps  | Language and accent-related differences         |

### **Illustrative research dashboard**

**Model evaluation**

Illustrative data

Word error rate by speech category — lower is better

Model A

Model B

0%10%20%30%40%Typical speechAtypical speech AAtypical speech BCode-switching

False correction rate in simulated tasks

0%7%14%21%28%Exact matchSemanticUncertainty-aware

These values illustrate the proposed reporting interface. They are not actual model evaluation results.

### **Research methodology requirements**

- Separate training, validation and test datasets.
- Use speaker-independent splits for speech benchmarks.
- Prevent test-data leakage.
- Compare against simple baseline methods.
- Record model versions and experiment configurations.
- Report uncertainty and confidence intervals where appropriate.
- Analyse unsuccessful cases, not only successful cases.
- Publish negative findings honestly.
- Distinguish synthetic results from real-world observations.

Synthetic user simulations can demonstrate software reliability but cannot establish therapeutic effectiveness. Any clinical effectiveness study would require appropriate supervision, participants and ethical approval.

# **8. Parallel clinical learning roadmap**

Since your primary objective is admission to NUS's speech-language pathology programme, I would run this alongside software development rather than leaving clinical study until the end.

| Weeks | Learning topics                                                             |
| ----- | --------------------------------------------------------------------------- |
| 1–2   | Introduction to speech-language pathology and professional responsibilities |
| 3–4   | Anatomy and physiology of speech production                                 |
| 5–6   | Phonetics, phonology and the International Phonetic Alphabet                |
| 7–8   | Aphasia and neuroanatomy of language                                        |
| 9–10  | Clinical reasoning and intervention principles                              |
| 11–12 | AAC and functional communication                                            |
| 13–14 | Evidence-based practice and research methodology                            |
| 15–16 | Multilingualism and sociolinguistics                                        |
| 17–18 | Dysarthria, apraxia, voice, fluency and swallowing                          |
| 19–20 | Child language development and developmental psychology                     |
| 21–22 | Healthcare ethics and interprofessional practice                            |
| 23–24 | Case reasoning, reflective practice and interview preparation               |

### **Weekly time allocation**

**Available weekly study time**

# **8 h**

Software development

4.0 h

Clinical foundations

2.0 h

Research and evaluation

1.2 h

Documentation and reflection

0.8 h

Total estimated commitment over 24 weeks

**192 hours**

Take clinical learning notes in your repository and document how they informed your engineering decisions.

# **9. Clinical exposure and portfolio development**

NUS strongly encourages applicants to obtain job shadowing experience in both adult and paediatric settings.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://medicine.nus.edu.sg\&sz=32)

medicine.nus.edu.sg



I would make this a parallel workstream.

### **Adult clinical exposure**

- Neurological rehabilitation
- Aphasia
- Dysarthria
- Dysphagia
- Voice disorders
- Communication following stroke

### **Paediatric clinical exposure**

- Speech sound disorders
- Language development
- Developmental communication difficulties
- AAC
- Family-centred care
- Early intervention

After each shadowing experience, write a reflection addressing:

- What was the client's communication need?
- How did the therapist approach the situation?
- What clinical factors could not be captured by software?
- How was the client's autonomy respected?
- What assumptions about speech therapy changed?
- How could technology appropriately support the therapist or client?

Do not document identifiable patient information.

# **10. GitHub project management**

Create a GitHub Project titled **LINGUA — Development & Research Roadmap**.

### **Issue labels**

type: feature

type: bug

type: research

type: documentation

type: testing

type: clinical-learning

domain: aphasia

domain: speech

domain: language

domain: aac

domain: multilingual

domain: safety

priority: P0

priority: P1

priority: P2

priority: P3

blocked

needs-validation

### **Development workflow**

1. Backlog
2. Clinical and technical requirements defined
3. Ready for development
4. Implementation in progress
5. Code review and automated testing
6. Research and safety validation
7. Documentation and release

### **Definition of done**

Every feature must include:

- Documented requirements
- Clinical or technical rationale
- Implementation
- Automated tests
- Error and uncertainty handling
- Accessibility considerations
- Safety assessment
- User documentation
- Known limitations

This will make the repository demonstrate engineering maturity rather than simply containing a working AI application.

# **11. Release acceptance criteria**

| Version | Minimum requirements                                           |
| ------- | -------------------------------------------------------------- |
| v0.1    | Reproducible application and core interface                    |
| v0.2    | Independent aphasia-oriented exercise session                  |
| v0.3    | Autonomous planning, feedback, conversation and AAC            |
| v0.4    | Evidence retrieval and multilingual prototype                  |
| v0.5    | Reproducible automated research experiments                    |
| v1.0    | Stable, documented, accessible and evaluated portfolio release |

The final system should allow someone to clone the repository, configure a supported model and launch a demonstration with seeded, non-sensitive data.

# **12. Master portfolio checklist**

**Overall completion**

## **0%**

0 of 28 deliverables completed

**Project foundation**

0/4

Project proposal

System requirements

Architecture documentation

Clinical foundations documentation

**Software implementation**

0/6

LINGUA Coach

LINGUA Analytics

LINGUA Connect

LINGUA Knowledge

LINGUA Research Lab

LINGUA Academy

**Research and evaluation**

0/6

Literature review

Research methodology

Automated benchmarks

Multilingual bias evaluation

Failure-case analysis

Independent research report

**Ethics and governance**

0/4

Data privacy documentation

Clinical limitations

Accessibility evaluation

Safety and security testing

**NUS application preparation**

0/8

Adult job shadowing reflection

Paediatric job shadowing reflection

Clinical learning journal

Public GitHub repository

Working demonstration

Demonstration video

Research poster

Personal statement preparation

# **13. Long-term roadmap beyond v1.0**

| Version | Proposed direction                                                                |
| ------- | --------------------------------------------------------------------------------- |
| v1.1    | Advanced acoustic and phonological analysis                                       |
| v1.2    | Expanded Singapore multilingual support                                           |
| v1.3    | Paediatric speech and language research modules                                   |
| v1.4    | Advanced AAC and accessibility                                                    |
| v1.5    | Multimodal and visual articulation analysis                                       |
| v2.0    | Clinician-configurable research and collaboration platform                        |
| Future  | Supervised clinical feasibility studies and institutional research collaborations |

# **14. Overall success criteria**

For your NUS application, I would prioritise the following four outcomes.

**Technical achievement**\
A fully functioning, autonomous and well-engineered application.

**Clinical understanding**\
Clear understanding of communication disorders and the role of a speech therapist.

**Research capability**\
Reproducible experiments, critical evaluation and honest reporting.

**Professional suitability**\
Empathy, ethical judgement, reflection and commitment to patient-centred care.

**My recommendation:** make LINGUA your flagship interdisciplinary project, much like CRADLE demonstrates your cybersecurity and software engineering capabilities, but use LINGUA to demonstrate your transition towards speech-language pathology.

The proposed 24-week schedule assumes part-time, solo development. It is ambitious, particularly for multilingual analysis and the extended clinical domains. If necessary, defer those expansion modules rather than compromising the quality of the core aphasia, AAC and research functionality.

Full operational automation is the objective, but autonomous clinical diagnosis and treatment are deliberately outside the scope. LINGUA should demonstrate that you understand both the capabilities of AI and when human clinical expertise is essential.