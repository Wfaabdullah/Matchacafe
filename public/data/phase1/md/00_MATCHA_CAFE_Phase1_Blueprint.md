# MATCHA CAFE - Phase 1: Academic Foundation and Project Architecture

**Package:** MATCHA_CAFE_PHASE1_ARCHITECTURE  |  **Version:** 0.1.0  |  **Date:** 2026-12-06  |  **Phase status:** Awaiting your approval

> **Honesty note.** This document is a *plan*. No lesson, test, dialogue, model answer or vocabulary entry has been written yet. Every item below has the status **Planned**. The only thing that has been *Researched* is the structure of your five uploaded books (front matter, contents and introductions), and that is partial. I have not read these books in full.

---

## 0. How to read the status labels

| Status | Meaning | Exit criterion |
|---|---|---|
| planned | Listed in an approved index with an ID. No content exists. | Index approved |
| researched | Sources identified and mapped; explanations/facts verified; no learner-facing content yet. | Source map + research notes complete |
| developed | Full learner-facing content drafted to the schema (EN + AR, examples, exercises, answer key). | Schema-valid draft |
| reviewed | Second-pass check done: language accuracy, answer-key audit, Arabic review, copyright check. | Review checklist signed off |
| ready_for_import | Validated JSON/MD/CSV in a versioned package with manifest; imports cleanly into Manus. | Validator passes + import test OK |

### Where the project stands right now

| Status | Number of content items |
|---|---|
| Planned | 650 index entries (+ 31 test subtypes, 5 test categories, 16 reward triggers) |
| Researched | 5 source books registered (structure only, partially read). 0 content items researched. |
| Developed | 0 |
| Reviewed | 0 |
| Ready for Manus import | 0 |

### Decisions I need from you (short list - details in Section 17)

- **D1** - Learner starting level / target exam date / weekly hours
- **D2** - Academic vs General Training priority
- **D3** - Listening/pronunciation audio route
- **D4** - Section placement for Pronunciation, Writing and Reading
- **D5** - 5 vs 4 difficulty levels in the UI
- **D6** - Approve the pilot vertical slice (Phase 1.5) before mass production
- **D7** - Arabic review process

---

## 1. Project architecture

### 1.1 Layers

```
 SOURCE LAYER        Books / PDFs  ->  Source Register (SRC-xxx)  ->  Extraction packages (traceable)
        |
 CONTENT LIBRARY     Lessons, vocabulary, questions, dialogues, passages, model answers, topic cards
        |                 (each with content_id, level, skill, source refs, status, version)
 PACKAGES            Small validated bundles (JSON + MD + CSV) with manifest  -> PKG-xxx
        |
 MANUS IMPORT        Website sections: IELTS Academy, English Library, Conversation Cafe, Business English,
        |            Listening Lounge, Vocabulary Garden, Matcha Test Room, Topic Wheel, My Library (Inbox)
 LEARNER STATE       Per-user learning status, scores, XP/coins (built by Manus; references content_id only)
```

### 1.2 Design principles (drawn from your rules)

- Accuracy over quantity; never attribute invented content to a book; never invent IELTS questions or page numbers.
- Four content origins are always labelled: **source-derived**, **own explanation**, **new practice example**, **independent research**.
- Content is separated from learner progress. Content files never contain a learner's status; the Inbox stores it per user.
- Nothing is overwritten silently. IDs are permanent; changes create new versions with a revision log.
- Packages are small (target: under about 15 lessons or 200 items) so each can be validated and imported reliably.
- Original writing only. Books are references, not text to be copied (see Section 12 copyright rules).
- Arabic support is part of every teaching item, but Arabic text is reviewed separately (see Gaps).

### 1.3 ID and version scheme

| Prefix | Meaning | Example |
|---|---|---|
| GRAM | Grammar lesson | GRAM-025 |
| PRON | Pronunciation lesson | PRON-003 |
| WRIT | Writing lesson | WRIT-019 |
| WMA | Writing model-answer slot | WMA-044 |
| SPEAK | Speaking / conversation lesson | SPEAK-017 |
| SPKT1 / SPKT3 | IELTS Part 1 / Part 3 theme | SPKT1-007 |
| VOCS | Vocabulary set (category) | VOCS-009 |
| VOC- | Individual vocabulary entry (future) | VOC-000123 |
| READ / LIST | Reading / listening lesson | READ-014 |
| TPC | Topic Wheel card | TPC-021 |
| TEST-xxx | Test category / subtype | TEST-REA-TFN |
| Q- | Question (future) | Q-GRAM-025-004 |
| SRC | Source book | SRC-002 |
| PKG | Content package | PKG-010 |
| GM / MS | Reward trigger / milestone | GM-04 |

Versions use semantic versioning (`MAJOR.MINOR.PATCH`). Planned items are `0.0.0`; the first drafted version is `0.1.0`; first reviewed-and-approved version is `1.0.0`. Every change adds a line to `revision_log`.

### 1.4 Mapping to your website mock-up

I studied your mock-up (Home screen and Test Room). The academic content maps to its sections like this:

| Website section | What it shows (from mock-up) | Content domains that feed it |
|---|---|---|
| Home / My Room | Study Plan, Quick Practice, Topic Wheel, Test Room, My Library, Sticker Book buttons; daily quests; goal widget | Study plan data, daily quest definitions, topic wheel |
| My Goals | IELTS goal (Band 7.0+), progress, days left, plan and tracking | IELTS pathway (13-week skeleton), milestones, diagnostic |
| IELTS Academy (Band 7+) | IELTS-specific lessons, Task 1 / Task 2, question-type strategies, mocks | Writing W2/W3, Reading R2, Listening L2, Speaking S1, Test Room mocks |
| English Library (Grammar and More) | Grammar library, pronunciation, general writing foundations, reading skills | Grammar G1-G6, Pronunciation P1-P7, Writing W1/W6, Reading R1 |
| Conversation Cafe (Speak Naturally) | Everyday and discussion dialogues, speaking skills | Speaking S2, S4, S5 |
| Business English (Work and Finance) | Professional conversations, business writing, business vocabulary | Speaking S3, Writing W5, Vocabulary V3 |
| Listening Lounge (Listen and Learn) | Listening skills, script banks, audio practice | Listening L1-L3 (audio-dependent) |
| Vocabulary Garden (Words and Expressions) | Word sets, collocations, word formation, flashcards | Vocabulary V1-V5 |
| Matcha Test Room (Practice and Excel) | 5 test cards, 3 modes, difficulty selector | Test Room structure and banks |
| Sticker Studio / Achievements | Rewards | Gamification triggers |
| Settings | - | - |

**Points to confirm with you / Manus:**

- Pronunciation, Writing Academy and Reading Academy have no dedicated sidebar entry in the mock-up. Proposed placement: Pronunciation and general Writing/Reading under 'English Library'; IELTS Writing/Reading under 'IELTS Academy'. Needs your/Manus's confirmation.
- 'My Library' (home button) is treated as the front door to My Learning Inbox (status tracking).
- Mock-up shows 'Band 7.0+, 65%, 45 days left' and the date July 4, 2026 - treated as placeholder data, not as the learner's actual plan.
- Mock-up lists 4 difficulty levels vs 5 in the spec (see Test Room).

---

## 2. Complete English learning curriculum

### 2.1 Levels

| Platform level | CEFR | Approx. IELTS | What the learner can do |
|---|---|---|---|
| Beginner | A1-A2 | below ~4.0 | Handles familiar everyday exchanges; basic sentences |
| Intermediate | B1 | ~4.0-5.0 | Deals with common situations; connected simple text |
| Upper Intermediate | B2 | ~5.5-6.5 | Fluent enough for regular interaction; clear detailed text |
| Advanced | C1 | ~7.0-8.0 | Flexible, effective language for academic and professional use |
| IELTS Band 7+ | C1 (some C2) | 7.0+ | Exam-targeted advanced practice and refinement |

*IELTS-to-CEFR figures are approximate and are for planning only; they will be verified against official IELTS/Cambridge guidance in Phase 2.*

### 2.2 Nine curriculum tracks

| # | Track | Main library sections | Primary website section |
|---|---|---|---|
| 1 | General English | Grammar G1-G3, Vocabulary V1/V5, Reading R1, Listening L1 | English Library |
| 2 | Academic English | Writing W6, Vocabulary V2, Grammar G4 | English Library / IELTS Academy |
| 3 | Professional English | Writing W5, Speaking S3, Vocabulary V3 | Business English |
| 4 | Business English | Vocabulary V3, Speaking S3, Topic Wheel (Business/Finance/Economics) | Business English |
| 5 | IELTS Academic | W2, W3, R2, L2, S1, Test Room mocks | IELTS Academy |
| 6 | IELTS General Training | W4 (letters) + GT reading/writing resources (Gap) | IELTS Academy |
| 7 | Advanced communication | G4, S4, S5, V4 | Conversation Cafe |
| 8 | Pronunciation and fluency | P1-P7, S5 | English Library / Conversation Cafe |
| 9 | Critical thinking and discussion | S4, W6, Topic Wheel | Conversation Cafe |

### 2.3 Learning loop for every topic

Learn (explanation EN+AR) -> See (examples: general / academic / business / conversation) -> Practise (original exercises) -> Check (answer key + explanations) -> Review (revision summary) -> Test (Test Room, linked by `linked_lessons`) -> Revisit (status *Needs Review* if score is low).

---

## 3. IELTS curriculum (Academic and General Training)

### 3.1 Verified test format

| Component | Structure | Notes |
|---|---|---|
| Listening | 4 parts, 40 items, ~30 min + 10 min transfer (paper) | Part 1 conversation (social), Part 2 monologue (social), Part 3 conversation up to 4 speakers (educational), Part 4 monologue (academic). Recording played once. |
| Academic Reading | 3 sections, 40 items, 60 min | Texts from journals, books, magazines, newspapers; at least one with detailed logical argument. |
| Academic Writing | 2 tasks, 60 min | Task 1: >= 150 words (~20 min): describe graph/table/chart/diagram/map/process. Task 2: >= 250 words (~40 min): essay; counts twice as much as Task 1. |
| General Training Reading / Writing | Reading 3 sections 40 items 60 min; Writing 2 tasks 60 min | GT Writing Task 1 is a letter (details to be verified from official sources - SRC-001 covers Academic only). |
| Speaking | 3 parts, 11-14 min | Part 1 (4-5 min), Part 2 (1 min prep + 1-2 min talk), Part 3 (4-5 min). |

Rows 1, 2, 3 and 5 were verified against the introduction of IELTS 19 Academic (SRC-001, printed pp.5-6). The General Training row is general knowledge and must be verified against official IELTS sources in Phase 2.

### 3.2 Skill-by-skill content map

| Skill | Teaching content | Practice content | Test Room |
|---|---|---|---|
| Listening | L1 skills (paraphrase, note-taking, numbers, accents); L2 question types | L3 original script banks (audio needed) | Listening Tests (blocked until audio exists) |
| Reading | R1 skills; R2 each question type (TFNG, headings, matching, completion...) | R3 original passage banks | Reading Tests + full 60-min mock |
| Writing (Academic) | W2 Task 1 (7 visual types, overview, data language); W3 Task 2 (5 essay types, task response) | Model Answer slots WMA (Task 1: 28, Task 2: 105) | Writing Tests with criteria checklist |
| Writing (General Training) | W4 letters (formal / semi-formal / informal) | WMA GT slots (15) | Writing Tests - Letters |
| Speaking | S1 Parts 1-3; S5 fluency strategies; pronunciation P6 | SPKT1 (30 themes), SPKT3 (12 themes), Part 2 cue-card categories | Speaking Tests (self-assessed) |
| Grammar and Vocabulary | G6 Grammar for IELTS skills; V2 academic vocabulary | Test Room Grammar and Vocabulary | Grammar and Vocabulary Tests |

### 3.3 Proposed 13-week pathway skeleton (feeds the Study Plan)

| Weeks | Focus | Activities | Content domains needed |
|---|---|---|---|
| Week 1 | Diagnostic and Foundations | Placement test; IELTS format tour; sentence structure and tense checkpoints; vocabulary system setup | G1-G2, W1, S1 overview, R1/L1 basics |
| Weeks 2-3 | Accuracy Base | Tenses, passive, modals, conditionals; paragraph writing; skimming/scanning; note-taking | G2-G3, W1, R1, L1 |
| Weeks 4-5 | Task 1 Block | Line/bar/pie/table; overview paragraph; data language; Part 1 speaking | W2, G6 (Task 1), V2 (data language), S1 |
| Weeks 6-7 | Task 2 Block 1 | Question analysis; opinion and discussion essays; idea banks; Part 2 speaking | W3, G3-G4, S1 |
| Week 8 | Mid-point Checkpoint | First full mock in Exam Mode; error analysis; plan adjustment | Test Room mocks |
| Weeks 9-10 | Task 2 Block 2 + Reading/Listening Types | Adv/disadv, problem-solution, two-part; TFNG, matching headings; map/plan labelling | W3, R2, L2, S1 Part 3 |
| Weeks 11-12 | Band 7 Refinement | Complex grammar, hedging, collocations, lexical precision; Part 3 abstract discussion; maps/process/mixed charts | G4, V2, W2/W3, S4 |
| Week 13 | Mock Weeks and Polish | Two full mocks; targeted revision; timing | Test Room mocks, 'Needs Review' items |

> This is a content-sequencing skeleton for the Study Plan, not a promise of a Band 7.0 outcome. It assumes the learner starts around B2 (upper-intermediate); the learner's real level is unknown until a diagnostic exists. Reaching IELTS 7.0 in ~90 days depends on starting level and study hours. IELTS 7.0-8.0 corresponds approximately to CEFR C1.

---

## 4. Grammar Library index (96 planned lessons)

Every lesson will follow the 17-part template in your brief (title, objectives, level, detailed explanation, Arabic explanation, formulas, positive/negative/question forms, examples in four registers, common mistakes, comparisons, practice, answer key, answer explanations, revision summary).

*Source candidate* = the book that *appears* to cover that topic. For SRC-002 this is based only on the topic list in its introduction and has NOT been verified page by page.

**G1 Foundation** (18)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| GRAM-001 | Parts of Speech: Overview | A1 | B | - |
| GRAM-002 | Sentence Structure: Subject, Verb, Object | A1 | B | SRC-002 |
| GRAM-003 | Nouns: Types, Plurals and Possessives | A1 | B | - |
| GRAM-004 | Countable and Uncountable Nouns | A2 | B | - |
| GRAM-005 | Pronouns: Personal, Possessive, Reflexive, Relative Overview | A1 | B | - |
| GRAM-006 | Articles: a / an / the | A1 | B | SRC-002 |
| GRAM-007 | Zero Article and Advanced Article Use | B2 | B | SRC-002 |
| GRAM-008 | Determiners and Demonstratives | A2 | B | - |
| GRAM-009 | Adjectives: Types, Order and Position | A2 | B | SRC-002 |
| GRAM-010 | Adverbs: Types and Position | B1 | B | - |
| GRAM-011 | Verbs: Main, Auxiliary and Modal Overview | A1 | B | - |
| GRAM-012 | Stative and Dynamic Verbs | B1 | B | - |
| GRAM-013 | Prepositions of Time, Place and Movement | A2 | B | SRC-002 |
| GRAM-014 | Dependent Prepositions (adjective / verb / noun + preposition) | B1-B2 | B | SRC-002 |
| GRAM-015 | Conjunctions: Coordinating and Subordinating | A2 | B | - |
| GRAM-016 | Subject-Verb Agreement | B1 | B | - |
| GRAM-017 | Sentence Types: Simple, Compound, Complex | B1 | B | - |
| GRAM-018 | Numbers, Dates and Quantities | A1 | B | - |

**G2 Tenses** (17)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| GRAM-019 | Present Simple | A1 | A | SRC-002 |
| GRAM-020 | Present Continuous | A1 | A | SRC-002 |
| GRAM-021 | Present Simple vs Present Continuous | A2 | A | SRC-002 |
| GRAM-022 | Past Simple | A1 | A | SRC-002 |
| GRAM-023 | Past Continuous | A2 | A | SRC-002 |
| GRAM-024 | Past Simple vs Past Continuous | B1 | A | SRC-002 |
| GRAM-025 | Present Perfect Simple | B1 | A | SRC-002 |
| GRAM-026 | Present Perfect Continuous | B1 | A | SRC-002 |
| GRAM-027 | Present Perfect vs Past Simple | B1 | A | SRC-002 |
| GRAM-028 | Past Perfect Simple | B2 | A | SRC-002 |
| GRAM-029 | Past Perfect Continuous | B2 | A | SRC-002 |
| GRAM-030 | Future Forms: will, going to, Present Continuous, Present Simple | A2 | A | SRC-002 |
| GRAM-031 | Future Continuous | B2 | A | SRC-002 |
| GRAM-032 | Future Perfect (Simple and Continuous) | B2 | A | SRC-002 |
| GRAM-033 | Used to, Would and Be/Get Used To | B1 | A | - |
| GRAM-034 | Time Expressions and Sequencing | B1 | A | - |
| GRAM-035 | Mixed Tenses in Narrative and Explanation | B2 | A | SRC-002 |

**G3 Intermediate Grammar** (24)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| GRAM-036 | Modal Verbs: Ability, Permission, Obligation, Advice | B1 | A | SRC-002 |
| GRAM-037 | Modal Verbs: Deduction and Speculation (Present and Past) | B2 | A | SRC-002 |
| GRAM-038 | Conditionals: Zero and First | B1 | A | SRC-002 |
| GRAM-039 | Conditionals: Second and Third | B1-B2 | A | SRC-002 |
| GRAM-040 | Mixed Conditionals | B2 | A | SRC-002 |
| GRAM-041 | Passive Voice: Present and Past | B1 | A | SRC-002 |
| GRAM-042 | Passive Voice: All Tenses and Modals | B2 | A | SRC-002 |
| GRAM-043 | Reported Speech: Statements | B1 | A | SRC-002 |
| GRAM-044 | Reported Speech: Questions, Commands and Reporting Verbs | B2 | A | SRC-002 |
| GRAM-045 | Relative Clauses: Defining and Non-defining | B1-B2 | A | - |
| GRAM-046 | Gerunds and Infinitives | B1 | A | SRC-002 |
| GRAM-047 | Verb Patterns with Change of Meaning (stop, remember, try, regret) | B2 | A | SRC-002 |
| GRAM-048 | Comparatives and Superlatives | A2 | A | - |
| GRAM-049 | Advanced Comparison Structures (the more... the more, as... as, far/by far) | B2 | A | - |
| GRAM-050 | Quantifiers | B1 | A | - |
| GRAM-051 | Question Formation and Question Tags | A2 | A | SRC-002 |
| GRAM-052 | Indirect Questions | B1-B2 | A | SRC-002 |
| GRAM-053 | Phrasal Verbs: Meaning, Separability, Patterns | B1-B2 | A | SRC-002 |
| GRAM-054 | Causative Structures (have / get something done) | B2 | A | - |
| GRAM-055 | So, Such, Too, Enough | B1 | A | - |
| GRAM-056 | Wishes, Regrets and Preferences (wish, if only, would rather) | B2 | A | SRC-002 |
| GRAM-057 | Linking Words: Contrast, Reason, Result, Purpose | B1-B2 | A | - |
| GRAM-058 | Word Formation: Prefixes and Suffixes | B1-B2 | A | SRC-002 |
| GRAM-059 | Participle Adjectives (-ed / -ing) | B1 | A | SRC-002 |

**G4 Advanced Grammar** (20)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| GRAM-060 | Inversion after Negative and Limiting Adverbials | C1 | A | SRC-002 |
| GRAM-061 | Cleft Sentences (It is... that / What... is) | C1 | A | SRC-002 |
| GRAM-062 | Subjunctive and Formal Alternatives | C1 | A | - |
| GRAM-063 | Participle Clauses | C1 | A | SRC-002 |
| GRAM-064 | Reduced Relative Clauses | C1 | A | - |
| GRAM-065 | Advanced Conditionals (inverted, implied, provided that, but for) | C1 | A | SRC-002 |
| GRAM-066 | Complex Sentence Structures | C1 | A | SRC-002 |
| GRAM-067 | Nominalisation | C1 | A | - |
| GRAM-068 | Emphasis and Fronting | C1 | A | - |
| GRAM-069 | Advanced Linking Devices and Discourse Markers | C1 | A | - |
| GRAM-070 | Advanced Clause Structures (noun clauses, adverbial clauses) | C1 | A | SRC-002 |
| GRAM-071 | Formal and Academic Grammar | C1 | A | - |
| GRAM-072 | Ellipsis and Substitution | C1 | A | - |
| GRAM-073 | Hedging and Cautious Language | C1 | A | - |
| GRAM-074 | Concession and Contrast Structures | C1 | A | - |
| GRAM-075 | Parallelism and Balanced Structures | C1 | A | - |
| GRAM-076 | Advanced Passives and Impersonal Structures (It is said that...) | C1 | A | SRC-002 |
| GRAM-077 | Past Modals and Nuance (should have, needn't have, could have) | C1 | A | SRC-002 |
| GRAM-078 | Complex Noun Phrases: Pre- and Post-modification | C1 | A | - |
| GRAM-079 | Advanced Word Formation | C1-C2 | A | SRC-002 |

**G5 Additional Areas** (11)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| GRAM-080 | Punctuation 1: Full Stops, Commas, Apostrophes | B1 | A | - |
| GRAM-081 | Punctuation 2: Semicolons, Colons, Dashes, Brackets | B2 | A | - |
| GRAM-082 | Capitalisation | A2 | A | - |
| GRAM-083 | Sentence Fragments | B1 | A | - |
| GRAM-084 | Run-on Sentences and Comma Splices | B1 | A | - |
| GRAM-085 | Common Grammar Errors: Learner Error Clinic (articles, prepositions, agreement) | B1-B2 | A | - |
| GRAM-086 | Common Grammar Errors: Tense, Word Order and Sentence Structure | B1-B2 | A | - |
| GRAM-087 | Formal vs Informal Grammar | B2 | A | - |
| GRAM-088 | Spoken vs Written Grammar | B2 | A | - |
| GRAM-089 | Word Order and Adverb Placement | B1 | A | - |
| GRAM-090 | Reference and Substitution Words (this, that, such, the former) | B2 | A | - |

**G6 Grammar for IELTS Skills** (6)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| GRAM-091 | Grammar for Task 1: Describing Trends, Comparisons and Proportions | B2 | A | - |
| GRAM-092 | Grammar for Task 1: Maps and Processes (past, present, passive) | B2 | A | - |
| GRAM-093 | Grammar for Task 2: Opinion, Concession and Evaluation Structures | B2-C1 | A | - |
| GRAM-094 | Grammar for Task 2: Complex Sentences that Stay Accurate | C1 | A | - |
| GRAM-095 | Grammar for Speaking: Hypotheticals, Past Experience, Future Plans | B2 | A | - |
| GRAM-096 | Grammatical Range and Accuracy: What Band 7 Looks Like | C1+ | A | - |

---

## 5. Pronunciation Library index (42 planned lessons)

**Audio is mandatory.** Written guides will include IPA, sound descriptions, example words/sentences, common mistakes and exercises, but they do not replace listening practice. Each lesson carries an `audio_assets` list; lessons stay *blocked_audio* until real recordings exist.

**P1 IPA and Sound System** (2)

| ID | Title | Level | Wave |
|---|---|---|---|
| PRON-001 | Introduction to the International Phonetic Alphabet (IPA) | A1 | A |
| PRON-002 | Reading a Dictionary Pronunciation Entry | A2 | A |

**P2 Vowels** (5)

| ID | Title | Level | Wave |
|---|---|---|---|
| PRON-003 | Short Vowels /ɪ e æ ʌ ɒ ʊ ə/ | A2 | A |
| PRON-004 | Long Vowels /iː ɑː ɔː uː ɜː/ | A2 | A |
| PRON-005 | Diphthongs /eɪ aɪ ɔɪ əʊ aʊ ɪə eə ʊə/ | B1 | A |
| PRON-006 | The Schwa /ə/ and Unstressed Vowels | B1 | A |
| PRON-007 | Vowel Minimal Pairs (ship/sheep, bed/bad, cut/cart, etc.) | B1 | A |

**P3 Consonants** (9)

| ID | Title | Level | Wave |
|---|---|---|---|
| PRON-008 | Plosives /p b t d k g/ and Aspiration | A2 | A |
| PRON-009 | Fricatives /f v s z ʃ ʒ h/ | A2 | A |
| PRON-010 | The TH Sounds /θ/ and /ð/ | A2 | A |
| PRON-011 | Affricates /tʃ/ and /dʒ/ | A2 | A |
| PRON-012 | Nasals /m n ŋ/ | A2 | A |
| PRON-013 | Approximants /l r w j/ | B1 | A |
| PRON-014 | Voiced and Voiceless Consonants | B1 | A |
| PRON-015 | Consonant Minimal Pairs (p/b, f/v, s/z, l/r, etc.) | B1 | A |
| PRON-016 | Difficult Sound Combinations and Consonant Clusters | B2 | A |

**P4 Word-level Pronunciation** (6)

| ID | Title | Level | Wave |
|---|---|---|---|
| PRON-017 | Syllables and Syllable Structure | A2 | B |
| PRON-018 | Word Stress: Rules and Patterns | B1 | B |
| PRON-019 | Word Stress: Suffixes, Compounds and Stress Shift | B2 | B |
| PRON-020 | Silent Letters | B1 | B |
| PRON-021 | Regular Endings: -ed and -s / -es | A2 | B |
| PRON-022 | Spelling-to-Sound Patterns | B1 | B |

**P5 Connected Speech** (7)

| ID | Title | Level | Wave |
|---|---|---|---|
| PRON-023 | Linking: Consonant to Vowel | B1 | B |
| PRON-024 | Linking: Vowel to Vowel (intrusive /j/ /w/ /r/) | B2 | B |
| PRON-025 | Weak Forms of Function Words | B1 | B |
| PRON-026 | Reduction in Fast Speech | B2 | B |
| PRON-027 | Elision | B2 | B |
| PRON-028 | Assimilation | B2 | B |
| PRON-029 | Contractions and Their Spoken Forms | A2 | B |

**P6 Rhythm, Stress and Intonation** (6)

| ID | Title | Level | Wave |
|---|---|---|---|
| PRON-030 | Sentence Stress | B1 | A |
| PRON-031 | Natural Speech Rhythm (stress-timed English) | B2 | A |
| PRON-032 | Thought Groups, Pausing and Chunking | B2 | A |
| PRON-033 | Intonation: Falling and Rising Patterns | B1 | A |
| PRON-034 | Intonation: Questions, Lists, Uncertainty and Attitude | B2 | A |
| PRON-035 | Contrastive and Emphatic Stress | B2 | A |

**P7 Varieties and Professional Use** (7)

| ID | Title | Level | Wave |
|---|---|---|---|
| PRON-036 | British and American Pronunciation Differences | B2 | B |
| PRON-037 | Understanding Different Accents (listening-focused) | B2 | B |
| PRON-038 | Pronunciation for IELTS Speaking: What Examiners Listen For | B2-C1 | B |
| PRON-039 | Pronunciation for Presentations and Meetings | C1 | B |
| PRON-040 | Pronouncing Numbers, Names, Acronyms and Dates | B1 | B |
| PRON-041 | Pronouncing Academic and Business Vocabulary | C1 | B |
| PRON-042 | Shadowing and Self-Recording Practice Methods | B1 | B |

---

## 6. Writing Academy index (60 planned lessons + 162 model-answer slots)

**W1 Writing Foundations** (14)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| WRIT-001 | Sentence Construction | B1 | A | - |
| WRIT-002 | Sentence Variety and Combining | B2 | A | - |
| WRIT-003 | Paragraph Development | B1 | A | - |
| WRIT-004 | Topic Sentences | B1 | A | - |
| WRIT-005 | Supporting Details and Examples | B1 | A | - |
| WRIT-006 | Coherence: Logical Flow of Ideas | B2 | A | - |
| WRIT-007 | Cohesion: Linking, Reference and Substitution | B2 | A | - |
| WRIT-008 | Punctuation for Writers | B1 | A | - |
| WRIT-009 | Paraphrasing | B2 | A | - |
| WRIT-010 | Summarising | B2 | A | - |
| WRIT-011 | Argument Development | B2 | A | - |
| WRIT-012 | Planning Under Time Pressure | B2 | A | - |
| WRIT-013 | Editing and Proofreading Your Own Writing | B2 | A | - |
| WRIT-014 | Avoiding Memorised Templates and Repetition | B2 | A | - |

**W2 IELTS Academic Task 1** (11)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| WRIT-015 | Task 1 Overview: Criteria, Structure, Timing | B2 | A | SRC-001 |
| WRIT-016 | Writing the Overview Paragraph | B2 | A | - |
| WRIT-017 | Selecting and Grouping Key Features | B2 | A | - |
| WRIT-018 | Data Language: Trends, Comparisons, Proportions | B2 | A | - |
| WRIT-019 | Line Graphs | B2 | A | - |
| WRIT-020 | Bar Charts | B2 | A | - |
| WRIT-021 | Pie Charts | B2 | A | - |
| WRIT-022 | Tables | B2 | A | - |
| WRIT-023 | Maps | B2-C1 | A | - |
| WRIT-024 | Process Diagrams | B2-C1 | A | - |
| WRIT-025 | Mixed Charts | C1 | A | - |

**W3 IELTS Academic Task 2** (13)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| WRIT-026 | Task 2 Overview: Criteria, Structure, Timing | B2 | A | SRC-001 |
| WRIT-027 | Analysing the Question and Question Types | B2 | A | - |
| WRIT-028 | Introductions and Position Statements | B2 | A | - |
| WRIT-029 | Body Paragraphs: Idea, Explanation, Example | B2 | A | - |
| WRIT-030 | Conclusions | B2 | A | - |
| WRIT-031 | Opinion Essays | B2 | A | - |
| WRIT-032 | Discussion Essays | B2 | A | - |
| WRIT-033 | Advantages and Disadvantages Essays | B2 | A | - |
| WRIT-034 | Problem and Solution Essays | B2 | A | - |
| WRIT-035 | Two-Part Question Essays | B2 | A | - |
| WRIT-036 | Generating Ideas Quickly: Idea Banks by Topic | B2 | A | - |
| WRIT-037 | Task Response: Addressing Every Part of the Question | C1 | A | - |
| WRIT-038 | From Band 6 to Band 7: Common Weaknesses and Fixes | C1+ | A | - |

**W4 IELTS General Training Letters** (5)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| WRIT-039 | General Training Letters: Overview and Bullet-Point Coverage | B1 | B | - |
| WRIT-040 | Formal Letters | B1-B2 | B | - |
| WRIT-041 | Semi-Formal Letters | B1-B2 | B | - |
| WRIT-042 | Informal Letters | B1 | B | - |
| WRIT-043 | Tone, Register and Letter Conventions | B2 | B | - |

**W5 Professional Writing** (8)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| WRIT-044 | Business Emails | B2 | B | - |
| WRIT-045 | Email Tone, Politeness and Directness | B2 | B | - |
| WRIT-046 | Formal Correspondence | B2-C1 | B | - |
| WRIT-047 | Reports | C1 | B | - |
| WRIT-048 | Proposals | C1 | B | - |
| WRIT-049 | Meeting Summaries and Minutes | B2 | B | - |
| WRIT-050 | Professional Messages (chat, Teams/Slack style) | B1-B2 | B | - |
| WRIT-051 | Workplace Documentation (handovers, SOPs, status updates) | C1 | B | - |

**W6 Advanced Academic Writing** (9)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| WRIT-052 | Academic Arguments | C1 | C | - |
| WRIT-053 | Critical Analysis | C1 | C | - |
| WRIT-054 | Evidence-Based Writing and Referencing | C1 | C | - |
| WRIT-055 | Comparing and Contrasting | B2-C1 | C | - |
| WRIT-056 | Cause and Effect | B2-C1 | C | - |
| WRIT-057 | Evaluating Arguments | C1 | C | - |
| WRIT-058 | Academic Tone and Register | C1 | C | - |
| WRIT-059 | Research-Based Discussion | C1 | C | - |
| WRIT-060 | Stance, Hedging and Boosting in Academic Writing | C1 | C | - |

### 6.1 Model Answer Library - slot grid (all empty)

| Group | Slots | Structure |
|---|---|---|
| MA1 Task 2 | 105 | 5 essay types x 21 topics (Education, Technology, AI, Environment, Healthcare, Business, Finance, Economics, Employment, Leadership, Society, Culture, Globalisation, Government, Media, Psychology, Science, Urban Development, Transportation, Consumer Behaviour, Personal Development) |
| MA2 Task 1 | 28 | 7 visual types x 4 |
| MA3 General Training | 15 | 3 letter types x 5 |
| MA4 Professional | 14 | 7 document types x 2 |

Rules: every model answer is original; band targets (7.0 / 7.5 / 8.0) are **educational estimates only**, never presented as official examiner scores; each includes the 14 fields from your brief. The grid is in `json/model_answer_slots.json`. Wave A covers all Task 1 slots and Task 2 for the first 8 topics; remaining topics are Wave C.

---

## 7. Speaking and Conversation Library index (64 planned lessons)

**S1 IELTS Speaking** (14)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| SPEAK-001 | IELTS Speaking Overview: Format, Criteria, Timing | B2 | A | SRC-001 |
| SPEAK-002 | Part 1: Answering Familiar-Topic Questions Naturally | B2 | A | - |
| SPEAK-003 | Part 2: Structuring a Long Turn (1 minute prep, 1-2 minutes talk) | B2 | A | - |
| SPEAK-004 | Part 2: Describing a Person | B2 | A | - |
| SPEAK-005 | Part 2: Describing a Place | B2 | A | - |
| SPEAK-006 | Part 2: Describing an Object or Possession | B2 | A | - |
| SPEAK-007 | Part 2: Describing an Event or Experience | B2 | A | - |
| SPEAK-008 | Part 2: Describing an Activity, Skill or Habit | B2 | A | - |
| SPEAK-009 | Part 2: Describing Media (book, film, programme, website) | B2 | A | - |
| SPEAK-010 | Part 2: Describing a Decision, Change or Achievement | B2 | A | - |
| SPEAK-011 | Part 3: Discussing Abstract Ideas | C1 | A | - |
| SPEAK-012 | Part 3: Comparing Past, Present and Future | C1 | A | - |
| SPEAK-013 | Part 3: Causes, Consequences and Solutions | C1 | A | - |
| SPEAK-014 | Part 3: Speculating and Evaluating | C1 | A | - |

**S2 Everyday Conversations** (18)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| SPEAK-015 | Introductions and Greetings | A1 | B | - |
| SPEAK-016 | Meeting People and Small Talk | A2 | B | - |
| SPEAK-017 | Asking Questions | A2 | B | - |
| SPEAK-018 | Shopping | A2 | B | - |
| SPEAK-019 | Restaurants and Cafes | A2 | B | - |
| SPEAK-020 | Travel Planning and Transport | B1 | B | - |
| SPEAK-021 | Airports | B1 | B | - |
| SPEAK-022 | Hotels and Accommodation | B1 | B | - |
| SPEAK-023 | Asking For and Giving Directions | A2 | B | - |
| SPEAK-024 | Telephone Conversations | B1 | B | - |
| SPEAK-025 | Expressing Opinions | B1 | B | - |
| SPEAK-026 | Agreeing and Disagreeing | B1 | B | - |
| SPEAK-027 | Making Requests and Offers | B1 | B | - |
| SPEAK-028 | Giving Advice and Suggestions | B1 | B | - |
| SPEAK-029 | Explaining Problems and Making Complaints | B1-B2 | B | - |
| SPEAK-030 | Social Discussions: Plans, News and Current Events | B2 | B | - |
| SPEAK-031 | Health and Doctor Visits | B1 | B | - |
| SPEAK-032 | Banking, Services and Bureaucracy | B2 | B | - |

**S3 Professional and Business Conversations** (16)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| SPEAK-033 | Job Interviews: Common Questions and Strong Answers | B2-C1 | B | - |
| SPEAK-034 | Introducing Yourself Professionally | B2 | B | - |
| SPEAK-035 | Workplace Communication: Colleagues and Daily Tasks | B2 | B | - |
| SPEAK-036 | Business Meetings: Contributing, Interrupting, Clarifying | B2-C1 | B | - |
| SPEAK-037 | Presentations: Opening, Structuring, Closing | C1 | B | - |
| SPEAK-038 | Presentations: Handling Questions | C1 | B | - |
| SPEAK-039 | Negotiations | C1 | B | - |
| SPEAK-040 | Discussing Financial Results | C1 | B | - |
| SPEAK-041 | Explaining Data and Charts Aloud | B2-C1 | B | - |
| SPEAK-042 | Discussing Budgets and Costs | C1 | B | - |
| SPEAK-043 | Giving Recommendations | C1 | B | - |
| SPEAK-044 | Communicating with Managers | B2-C1 | B | - |
| SPEAK-045 | Communicating with Clients | B2-C1 | B | - |
| SPEAK-046 | Team Collaboration and Stand-ups | B2 | B | - |
| SPEAK-047 | Problem Solving and Escalation | C1 | B | - |
| SPEAK-048 | Networking and Professional Small Talk | B2 | B | - |

**S4 Discussion and Critical Thinking** (8)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| SPEAK-049 | Expressing and Supporting Opinions | B2 | A | - |
| SPEAK-050 | Supporting Arguments with Evidence and Examples | B2-C1 | A | - |
| SPEAK-051 | Challenging Ideas Politely | C1 | A | - |
| SPEAK-052 | Comparing Options and Weighing Trade-offs | B2-C1 | A | - |
| SPEAK-053 | Explaining Causes | B2-C1 | A | - |
| SPEAK-054 | Discussing Consequences | B2-C1 | A | - |
| SPEAK-055 | Hypothetical Situations | B2-C1 | A | - |
| SPEAK-056 | Abstract Topics: Values, Progress, Responsibility | C1 | A | - |

**S5 Speaking Skills and Fluency Strategies** (8)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| SPEAK-057 | Extending Answers: Reason, Example, Comparison | B2 | A | - |
| SPEAK-058 | Natural Fillers and Discourse Markers (and when not to overuse them) | B2 | A | - |
| SPEAK-059 | Paraphrasing on the Fly When You Forget a Word | B2 | A | - |
| SPEAK-060 | Self-Correction and Recovering from Mistakes | B2 | A | - |
| SPEAK-061 | Hedging and Softening Opinions in Speech | C1 | A | - |
| SPEAK-062 | Reusable Sentence Frames (adaptable, not memorised answers) | B2 | A | - |
| SPEAK-063 | Handling Unfamiliar Topics | C1 | A | - |
| SPEAK-064 | Building Fluency: Shadowing, Timed Talks, Recording Yourself | B1-B2 | A | - |

### 7.1 IELTS Speaking theme banks (planned)

- **Part 1 themes (30):** Work, Studies, Hometown, Home and Accommodation, Family, Friends, Daily Routine, Free Time, Hobbies, Food and Cooking, Weather, Technology, Transport, Shopping, Clothes, Music, Reading, Sport and Exercise, Holidays and Travel, Social Media, Neighbours, Celebrations and Festivals, Health, Money, Photographs, Languages, Colours, Time Management, Sleep, Gifts.
- **Part 3 themes (12):** Education, Work and Careers, Technology and AI, Environment, Society and Community, Media and Advertising, Culture and Tradition, Health and Lifestyle, Travel and Tourism, Money and Consumption, Family and Generations, Government and Public Services.

These are common topic *areas*, not official or current IELTS questions. Part 2 is organised by cue-card *category* (person, place, object, event, activity, media, decision/change) rather than by memorised cards.

Each conversation scenario will follow your 13-part format (context, dialogue, Arabic translation, vocabulary, expressions, professional alternatives, pronunciation notes, grammar used, alternative responses, practice questions, role-play). The teaching emphasis is reusable sentence frames, not memorised answers.

---

## 8. Vocabulary and Business English index (52 planned categories)

Each category will contain individual entries with the 12 fields from your brief (word, Arabic meaning, IPA, definition, register, synonyms, differences between synonyms, collocations, general/academic/business examples, common misuse). Precision, naturalness and collocation come before "sophisticated" word choice.

*Source note:* SRC-005 unit ranges below come from its printed contents page. Units 79-96 section boundaries should be re-checked against page images.

**V1 Themed Everyday and Social Vocabulary** (9)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| VOCS-001 | Study and Academic Life (VIU units 1-2) | C1 | B | SRC-005 |
| VOCS-002 | Applying for Jobs and Interviews (VIU units 3-4) | C1 | B | SRC-005 |
| VOCS-003 | Workplace: Colleagues, Routines, Satisfaction, Careers (VIU units 5-7) | C1 | B | SRC-005 |
| VOCS-004 | People: Qualities, Appearance, Personality (VIU units 8-10) | C1 | B | SRC-005 |
| VOCS-005 | Relationships, Emotions and Reactions (VIU units 11-15) | C1 | B | SRC-005 |
| VOCS-006 | Leisure, Fashion, Home, Socialising (VIU units 16-19) | C1 | B | SRC-005 |
| VOCS-007 | Arts, Books and Entertainment (VIU units 20-22) | C1 | B | SRC-005 |
| VOCS-008 | Food and Eating Out (VIU units 23-24) | C1 | B | SRC-005 |
| VOCS-009 | Travel, Transport and Tourism (VIU units 25-27) | C1 | B | SRC-005 |

**V2 IELTS and Academic Topic Vocabulary** (15)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| VOCS-010 | Environment, Weather and Nature (VIU units 28-33) | C1 | A | SRC-005 |
| VOCS-011 | Society, Law, Politics and Beliefs (VIU units 34-44) | C1 | A | SRC-005 |
| VOCS-013 | Media, Advertising and News (VIU units 47-50) | C1 | A | SRC-005 |
| VOCS-014 | Health and Medicine (VIU units 51-54) | C1 | A | SRC-005 |
| VOCS-015 | Technology and Industry (VIU units 55-58) | C1 | A | SRC-005 |
| VOCS-034 | Academic Core Vocabulary (research needed: academic word lists) | B2-C1 | A | - |
| VOCS-035 | Academic Collocations for Essays | C1 | A | - |
| VOCS-036 | Task 1 Data and Trend Vocabulary | B2 | A | - |
| VOCS-037 | Linking and Signposting Vocabulary | B2 | A | - |
| VOCS-038 | Education Vocabulary (IELTS topic) | B2-C1 | A | - |
| VOCS-039 | Technology and Artificial Intelligence Vocabulary | B2-C1 | A | - |
| VOCS-040 | Science and Research Vocabulary | C1 | A | - |
| VOCS-041 | Psychology and Human Behaviour Vocabulary | C1 | A | - |
| VOCS-042 | Urban Development and Transport Vocabulary | B2-C1 | A | - |
| VOCS-043 | Globalisation, Culture and Society Vocabulary | B2-C1 | A | - |

**V3 Business, Finance and Workplace** (10)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| VOCS-012 | Economy and Personal Finance (VIU units 45-46) | C1 | B | SRC-005 |
| VOCS-044 | Business Core: Companies, Strategy, Operations | B2-C1 | B | - |
| VOCS-045 | Finance and Accounting Vocabulary | C1 | B | - |
| VOCS-046 | Economics Vocabulary | C1 | B | - |
| VOCS-047 | Marketing and Consumer Behaviour Vocabulary | B2-C1 | B | - |
| VOCS-048 | Management and Leadership Vocabulary | C1 | B | - |
| VOCS-049 | HR and Employment Vocabulary | B2-C1 | B | - |
| VOCS-050 | Meetings, Negotiation and Presentation Vocabulary | C1 | B | - |
| VOCS-051 | Project Management and Workplace Technology Vocabulary | B2-C1 | B | - |
| VOCS-052 | Business Idioms and Phrasal Verbs | C1 | B | - |

**V4 Language Functions and Academic Style** (4)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| VOCS-016 | Abstract Concepts: Space, Time, Cause, Comparison, Number (VIU units 59-71) | C1 | B | SRC-005 |
| VOCS-017 | Functional Language: Permission, Complaints, Apologies, Praise, Agreement (VIU units 72-78) | C1 | B | SRC-005 |
| VOCS-018 | Academic Writing and Style Vocabulary (VIU units 79-84) | C1 | B | SRC-005 |
| VOCS-019 | Register, Variation and Headlines (VIU units 97-101) | C1 | B | SRC-005 |

**V5 Language System and Word Knowledge** (14)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| VOCS-020 | Everyday Core Vocabulary (A1-B1 gaps; no source yet) | A2 | B | - |
| VOCS-021 | Word Families | B2 | B | - |
| VOCS-022 | Word Formation: Prefixes (VIU unit 86) | B2 | B | SRC-005 |
| VOCS-023 | Word Formation: Suffixes and Word-Building (VIU units 87-88) | B2 | B | SRC-005 |
| VOCS-024 | Abbreviations and Acronyms (VIU unit 85) | B2 | B | SRC-005 |
| VOCS-025 | Synonyms and Antonyms: Choosing the Precise Word | B2-C1 | B | - |
| VOCS-026 | Easily Confused Words (VIU unit 90) | B2 | B | SRC-005 |
| VOCS-027 | Words with Many Meanings (VIU unit 91) | C1 | B | SRC-005 |
| VOCS-028 | Collocations: Verb + Noun, Adjective + Noun, Adverb + Adjective (VIU unit 92) | C1 | B | SRC-005 |
| VOCS-029 | Phrasal Verbs (VIU unit 95 + original development) | B2-C1 | B | SRC-005 |
| VOCS-030 | Idioms and Fixed Expressions (VIU unit 94) | C1 | B | SRC-005 |
| VOCS-031 | Connotation and Metaphor (VIU units 93, 96) | C1 | B | SRC-005 |
| VOCS-032 | Formal Expressions and Register Pairs (basic vs precise) | C1 | B | SRC-005 |
| VOCS-033 | C2-Level Vocabulary Tiers (selected from the C2 word list) | C2 | B | SRC-003 |

### 8.1 How the C2 word list (SRC-003) is used

Level tagging and headword selection only. Definitions and examples are NOT copied. About 1,792 headword lines were detected by a rough text pattern; the true count is unverified.

---

## 9. Reading and Listening Academy indexes

### Reading (31 planned)

**R1 Reading Skills** (12)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| READ-001 | Skimming | B1 | A | - |
| READ-002 | Scanning | B1 | A | - |
| READ-003 | Identifying Main Ideas | B1 | A | - |
| READ-004 | Identifying Supporting Details | B1 | A | - |
| READ-005 | Understanding Context | B2 | A | - |
| READ-006 | Vocabulary in Context | B2 | A | - |
| READ-007 | Inference | B2 | A | - |
| READ-008 | Recognising the Writer's Opinion | C1 | A | - |
| READ-009 | Identifying Tone | C1 | A | - |
| READ-010 | Understanding Reference Words | B2 | A | - |
| READ-011 | Distinguishing Facts from Opinions | B2 | A | - |
| READ-012 | Understanding Complex Passages | C1 | A | - |

**R2 IELTS Reading Question-Type Strategies** (12)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| READ-013 | Multiple Choice | B2 | A | SRC-001 |
| READ-014 | True / False / Not Given | B2 | A | SRC-001 |
| READ-015 | Yes / No / Not Given (writer's views) | C1 | A | SRC-001 |
| READ-016 | Matching Headings | B2 | A | SRC-001 |
| READ-017 | Matching Information | B2 | A | SRC-001 |
| READ-018 | Matching Features | B2 | A | SRC-001 |
| READ-019 | Matching Sentence Endings | B2 | A | SRC-001 |
| READ-020 | Sentence Completion | B2 | A | SRC-001 |
| READ-021 | Summary / Note / Table / Flow-chart Completion | B2 | A | SRC-001 |
| READ-022 | Diagram-Label Completion | B2 | A | SRC-001 |
| READ-023 | Short-Answer Questions | B2 | A | SRC-001 |
| READ-024 | Time Management Across 3 Passages | C1+ | A | - |

**R3 Original Passage Banks** (7)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| READ-025 | Passage Bank: Science and Technology | B2-C1 | B | - |
| READ-026 | Passage Bank: Environment | B2-C1 | B | - |
| READ-027 | Passage Bank: Society and Culture | B2-C1 | B | - |
| READ-028 | Passage Bank: Business and Economics | B2-C1 | B | - |
| READ-029 | Passage Bank: Health and Psychology | B2-C1 | B | - |
| READ-030 | Passage Bank: History and Education | B2-C1 | B | - |
| READ-031 | Passage Bank: Workplace and Professional Texts | B2-C1 | B | - |

### Listening (21 planned)

**L1 Listening Skills** (9)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| LIST-001 | Identifying Main Ideas | B1 | A | - |
| LIST-002 | Listening for Specific Information | B1 | A | - |
| LIST-003 | Recognising Paraphrases | B2 | A | - |
| LIST-004 | Note-Taking | B2 | A | - |
| LIST-005 | Understanding Different Accents | B2 | A | - |
| LIST-006 | Identifying Speaker Attitudes | C1 | A | - |
| LIST-007 | Recognising Numbers, Dates and Names | B1 | A | - |
| LIST-008 | Following Long Discussions and Lectures | C1 | A | - |
| LIST-009 | Spelling and Word-Limit Rules in Answers | B2 | A | - |

**L2 IELTS Listening Question-Type Strategies** (4)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| LIST-010 | Form, Note, Table and Flow-chart Completion | B2 | A | SRC-001 |
| LIST-011 | Multiple Choice and Matching | B2 | A | SRC-001 |
| LIST-012 | Plan, Map and Diagram Labelling | B2 | A | SRC-001 |
| LIST-013 | Sentence and Summary Completion; Short Answers | B2 | A | SRC-001 |

**L3 Original Script Banks (audio required)** (8)

| ID | Title | Level | Wave | Source candidate |
|---|---|---|---|---|
| LIST-014 | Section 1 Practice: Everyday Conversations | B1-B2 | B | - |
| LIST-015 | Section 2 Practice: Social Monologues and Announcements | B2 | B | - |
| LIST-016 | Section 3 Practice: Academic Discussions | B2-C1 | B | - |
| LIST-017 | Section 4 Practice: Academic Lectures | C1 | B | - |
| LIST-018 | Business Discussions and Presentations | B2-C1 | B | - |
| LIST-019 | Interviews | B2 | B | - |
| LIST-020 | News and Reports | B2-C1 | B | - |
| LIST-021 | Educational Talks | B2-C1 | B | - |

Scripts without audio are labelled "text-based listening practice - audio required to function as a real listening test".

---

## 10. Matcha Test Room - complete structure

Five independent categories (matching your five mock-up cards), three modes, five difficulty levels.

### 10.1 Categories and subtypes


**Writing Tests** (`TEST-WRI`)

| Subtype ID | Name | Grading | Suggested time (min) |
|---|---|---|---|
| TEST-WRI-ESS | Essay Writing (IELTS Task 2 style) | self_assess_with_rubric | 40 |
| TEST-WRI-RPT | Report Writing (workplace / academic) | self_assess_with_rubric | 30 |
| TEST-WRI-LET | Letters (IELTS General Training style) | self_assess_with_rubric | 20 |
| TEST-WRI-GRF | Graphs and Charts (IELTS Task 1 style) | self_assess_with_rubric | 20 |
| TEST-WRI-EML | Business Emails | self_assess_with_rubric | 15 |
| TEST-WRI-PAR | Paraphrasing | auto_partial_plus_model | 10 |

- Feedback shown: Model answer; Criteria checklist (Task Response/Achievement, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy); Language upgrade suggestions; Linked revision lessons
- **Caution:** Feedback is educational and automated/self-assessed. It is NOT an official IELTS examiner score. Band estimates must be labelled 'educational estimate'.


**Reading Tests** (`TEST-REA`)

| Subtype ID | Name | Grading | Suggested time (min) |
|---|---|---|---|
| TEST-REA-MCQ | Multiple Choice | auto | 20 |
| TEST-REA-TFN | True / False / Not Given (and Yes / No / Not Given) | auto | 20 |
| TEST-REA-MHD | Matching Headings (and other matching) | auto | 20 |
| TEST-REA-SEN | Sentence / Summary Completion | auto_with_accepted_variants | 20 |
| TEST-REA-CMP | Reading Comprehension (mixed, full passage) | auto | 20 |
| TEST-REA-FULL | Full Reading Mock (3 passages, 40 items, 60 min) | auto | 60 |

- Feedback shown: Correct answer; Evidence location in passage; Why each wrong option fails (MCQ/TFNG); Skill tag + linked lesson; Vocabulary list
- **Caution:** All passages and items are original. No official IELTS questions are reproduced.


**Listening Tests** (`TEST-LIS`)

| Subtype ID | Name | Grading | Suggested time (min) |
|---|---|---|---|
| TEST-LIS-CON | Conversations (Sections 1 and 3 style) | auto | 15 |
| TEST-LIS-LEC | Academic Lectures (Section 4 style) | auto | 15 |
| TEST-LIS-NOT | Note Completion | auto_with_accepted_variants | 10 |
| TEST-LIS-MCQ | Multiple Choice | auto | 10 |
| TEST-LIS-MAP | Map / Plan Labelling | auto | 10 |
| TEST-LIS-FULL | Full Listening Mock (4 parts, 40 items, ~30 min, heard once) | auto | 40 |

- Feedback shown: Correct answer; Script excerpt with the answer highlighted; Paraphrase map (question wording vs script wording); Distractor explanation
- **Caution:** Written scripts are NOT a listening test. Each item needs an audio recording (TTS or human); items stay 'blocked_audio' until audio exists. IELTS plays the recording once only; Exam Mode must do the same.


**Speaking Tests** (`TEST-SPE`)

| Subtype ID | Name | Grading | Suggested time (min) |
|---|---|---|---|
| TEST-SPE-P1 | IELTS Speaking Part 1 | self_assess_with_model | 5 |
| TEST-SPE-P2 | IELTS Speaking Part 2 (1 min prep, 1-2 min talk) | self_assess_with_model | 4 |
| TEST-SPE-P3 | IELTS Speaking Part 3 | self_assess_with_model | 5 |
| TEST-SPE-DLY | Daily Conversations | self_assess_with_model | 5 |
| TEST-SPE-BUS | Business Discussions | self_assess_with_model | 6 |
| TEST-SPE-SIT | Describe a Situation | self_assess_with_model | 3 |
| TEST-SPE-OPN | Opinion Questions | self_assess_with_model | 3 |

- Feedback shown: Strong model response; Useful expressions; Vocabulary; Grammar structures; Suggested improvements; Alternative ways to say the same idea
- **Caution:** No audio is analysed. The platform must NOT claim to evaluate pronunciation or fluency. Self-assessment checklist only.


**Grammar and Vocabulary Tests** (`TEST-GVT`)

| Subtype ID | Name | Grading | Suggested time (min) |
|---|---|---|---|
| TEST-GVT-COR | Grammar Correction | auto | 10 |
| TEST-GVT-SEN | Sentence Building | auto_with_accepted_variants | 10 |
| TEST-GVT-SYN | Advanced Synonyms | auto | 10 |
| TEST-GVT-COL | Collocations | auto | 10 |
| TEST-GVT-WFM | Word Formation | auto_with_accepted_variants | 10 |
| TEST-GVT-ERR | Error Detection | auto | 10 |

- Feedback shown: Correct answer; Rule explanation; Why each distractor fails; Linked grammar lesson; Useful vocabulary
- **Caution:** Every grammar item is original and independently checked; items from SRC-002 are never copied.


### 10.2 Modes

| Mode | Label | Rules |
|---|---|---|
| practice | Practice Mode | One question at a time; immediate feedback after each answer; explanation always shown; no timer; can retry. |
| exam | Exam Mode | Timed; no feedback until submission; full results report afterwards; autosubmit at time-out; listening audio plays once. |
| daily_challenge | Daily Challenge | One short test per day (5-10 min). Rotation: deterministic by date so it is the same for the learner all day; avoids repeating a category two days in a row. |

Daily Challenge rotation (proposal): Grammar & Vocabulary -> Reading -> Writing (Paraphrasing / short task) -> Listening -> Speaking (self-assessment) -> Mixed -> Topic Wheel challenge.

### 10.3 Difficulty levels

Beginner, Intermediate, Upper Intermediate, Advanced, IELTS Band 7+. Your spec defines 5 difficulty levels (Beginner, Intermediate, Upper Intermediate, Advanced, IELTS Band 7+). The mock-up of the Test Room shows only 4 (Beginner, Intermediate, Advanced, Band 7+). Recommendation: keep all 5 in the data model; Manus decides whether the UI shows 4 or 5.

### 10.4 Answer and feedback system (every test)

Correct answers - detailed explanations - why incorrect options are incorrect - relevant grammar rule - useful vocabulary - suggested revision lessons (linked by `content_id`).

- **Speaking self-assessment:** after the learner answers, show a strong model response, useful expressions, vocabulary, grammar structures, suggested improvements, alternative ways to say it. The platform never claims to have analysed pronunciation or fluency.
- **Writing assessment:** four criteria (Task Response/Achievement, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy). Official public band descriptors must be researched from the IELTS website and cited (Gap). All feedback is labelled *educational feedback, not an official IELTS score*.
- **Result metrics:** score_raw, score_percent, estimated_band_educational (reading/listening conversion table - to be researched), time_taken, skill_breakdown, weak_topics, suggested_revision_lessons.

---

## 11. Matcha Topic Wheel (80 planned cards across 16 topics)

Each card contains: Topic introduction, Background information, Useful vocabulary, Advanced expressions, Discussion questions, Speaking practice, Reading recommendations, Listening recommendations, YouTube search suggestions (search phrases + URL template; no invented video links), Summary-writing exercise.

YouTube links are generated by the website from search phrases using the URL template `https://www.youtube.com/results?search_query={phrase}`. I will not list specific video URLs unless verified.

| Topic | Planned sub-topics |
|---|---|
| Business | Startups and Entrepreneurship; Remote Work; Corporate Ethics; Brand Strategy; Supply Chains |
| Finance | Personal Budgeting; Investing Basics; Inflation; Cryptocurrency and Digital Money; Banking and Credit |
| Economics | Supply and Demand; Unemployment; Global Trade; Inequality; The Gig Economy |
| Technology | Smartphones and Daily Life; Cybersecurity; Automation and Jobs; Social Media; The Internet of Things |
| Artificial Intelligence | AI in Education; AI in Healthcare; Ethics of AI; AI and Creativity; AI at Work |
| Science | Space Exploration; Medical Breakthroughs; Renewable Energy Science; Genetics; How Scientists Verify Claims |
| Psychology | Memory and Learning; Motivation and Habits; Stress and Wellbeing; Decision-Making Biases; Social Influence |
| Environment | Climate Change; Biodiversity; Waste and Recycling; Sustainable Cities; Water and Food Security |
| Education | Online Learning; University vs Vocational Training; Testing and Assessment; Lifelong Learning; Bilingual Education |
| Culture | Tradition vs Modernity; Language and Identity; Food Cultures; Festivals; Cultural Exchange |
| History | Industrial Revolution; Ancient Trade Routes; Scientific Revolutions; Migration Through History; The Printing Press |
| Health | Mental Health; Nutrition and Diet; Public Health Policy; Sleep and Productivity; Ageing Populations |
| Society | Urbanisation; Volunteering; Generational Change; Crime and Punishment; Social Media and Relationships |
| Globalisation | Global Brands; Migration; English as a Global Language; Outsourcing; Tourism and Local Cultures |
| Leadership | Leading Remote Teams; Decision-Making Under Pressure; Emotional Intelligence; Giving Feedback; Leadership vs Management |
| Innovation | Design Thinking; Inventions That Changed Life; Innovation in Small Business; Open Source; Failing Fast |

---

## 12. Book ingestion and source tracking workflow

### 12.1 Step-by-step

1. **Register** - assign `SRC-xxx`; record title, authors, edition, ISBN, page count, level, file condition, copyright handling.
2. **Inspect file** - text layer or scanned? If scanned, OCR (tesseract is available in the workspace) and keep the raw OCR for traceability.
3. **Build page crosswalk** - printed page number <-> PDF page index. (Needed already: SRC-001's printed contents reach p.143 but the PDF has 139 pages.)
4. **Map structure** - chapters/units/tests with page ranges, level, learning outcomes.
5. **Extract (traceable)** - for each concept: topic, brief paraphrase, source_id + chapter/unit + page, relation label (source_derived / own_explanation / new_example / independent_research).
6. **Compare with the cumulative content index** - decide for each item: *new*, *already covered*, *needs deeper explanation*, *conflicts with existing source*, *becomes a lesson*, *becomes a test*.
7. **Reconcile duplicates** - combine complementary explanations, keep important distinctions, cite all relevant sources.
8. **Write original content** - never copy chapters, long passages or question banks.
9. **Update registers** - source register, coverage tracker, version log.
10. **Report** - what is new, what changed, what remains.

### 12.2 Copyright rules (apply to every book)

- No reproduction of chapters, long passages, full exercise sets, official test questions, scripts or sample answers.
- Short attributed references only (book, unit/test, page).
- All explanations, examples, exercises and tests are newly written.
- Third-party compilations (e.g. SRC-003) are used for level tagging and selection only.

### 12.3 Source register (what I actually found)

| ID | Title | Level | Pages (PDF) | File condition | Status |
|---|---|---|---|---|---|
| SRC-001 | IELTS 19 Academic: Authentic Practice Tests (Student's Book with Answers with Audio with Resource Bank) | IELTS Academic (all bands; test-format reference) | 139 | Mixed: PDF pages 1-20 have a text layer (front matter, introduction, start of Test 1). PDF pages 21-139 are image-only and need OCR. | registered - front matter and introduction read; tests not yet processed |
| SRC-002 | English Grammar Exercises with Answers, Part 2: Your Quest Towards C2 (3045 multiple-choice items) | Not stated for Part 2 in the pages read. The introduction says the series has four levels and that Part 1 is Pre-intermediate (A2). Part 2's level is UNVERIFIED and must be determined from item difficulty. | 398 | Fully text-based; easy to extract. | registered - introduction and first items read |
| SRC-003 | Word List for Level C2 (based on the English Vocabulary Profile) | CEFR C2 | 1071 | Fully text-based. | registered - front matter and first entries read |
| SRC-004 | Cambridge Certificate in Advanced English 1 for Updated Exam, with Answers (CAE) | CEFR C1 (per the book's own introduction) | 192 | Entirely image-only (no text layer). OCR required; tesseract is available in the workspace and produced usable text on a test of pages 2-9. | registered - cover, introduction and contents (partial) read via OCR |
| SRC-005 | English Vocabulary in Use: Advanced, Third Edition (with answers and eBook) | CEFR C1-C2 (upper-intermediate to advanced per the introduction) | 303 | Text layer present. The file also contains cover/advert pages for related Cambridge titles, which add noise. | registered - front matter, full contents and introduction read |


#### SRC-001 - key observations

- **Intended use:** Exam-format reference, answer-key structure, analysis of the official sample Writing answers (to learn what Band-level writing looks like). Not a source of reusable text.
- **Page note:** Printed contents run to p.143 but the PDF has 139 pages, so PDF page index does NOT equal printed page number. A page crosswalk must be built before any page-level citation is stored.
- **Limitations:** No audio file included (title says 'with Audio'); Academic only - no General Training content; No teaching explanations - practice tests and answer keys only
- **Next actions:** OCR PDF pages 21-139; Build PDF-to-printed page crosswalk; Catalogue question types per test/section; Catalogue the sample Writing answers (task type, topic only)

#### SRC-002 - key observations

- **Intended use:** Raw material for original grammar practice: topic coverage, item-type ideas, common error patterns. Items are re-written, never copied.
- **Page note:** Section boundaries (Answers, Conclusion) located by text search, not yet by page number.
- **Limitations:** Exercises and answer key only - no explanations observed in the exercise pages (answer section not yet inspected); Self-published: at least one apparent typo seen ('Marry' for 'Mary'); every item must be independently checked before any use; No Arabic support; Three-option items are easier to guess than IELTS-style formats
- **Next actions:** Determine true difficulty level by sampling every 25th item; Build topic-to-item-range map (item number to page); Audit answer key against a sample of 100 items

#### SRC-003 - key observations

- **Intended use:** Level tagging (is this word C2?), headword selection, IPA and word-family cross-checking, collocation/sense disambiguation.
- **Page note:** Alphabetical; entries begin after the abbreviations page (~p.3-4).
- **Limitations:** C2 only - no B1/B2/C1 lists provided; IPA is British-style; American variants not given; Not every IELTS-useful word is C2 - the list is a tagging aid, not a study syllabus
- **Next actions:** Parse into a headword table (word, POS, IPA, sense, level); Verify the true entry count; Cross-match with SRC-005 index

#### SRC-004 - key observations

- **Intended use:** C1-level reading/use-of-English skill ideas, writing-genre models (article, report, proposal, review), speaking-task formats. Not an IELTS format reference.
- **Page note:** OCR contents page read for Tests 1-2 only.
- **Limitations:** 2008 exam format; the Cambridge C1 Advanced exam has since been revised, so task formats should be re-verified before being presented as current; Audio CDs not included; Scanned - OCR errors expected
- **Next actions:** OCR full contents; Catalogue Use of English task types; Catalogue writing genres

#### SRC-005 - key observations

- **Intended use:** Backbone for the Vocabulary Garden: themes, collocation sets, word formation, register, academic-writing vocabulary. Words are re-explained originally.
- **Page note:** Printed page numbers are known for units (e.g. Unit 1 = p.8); the PDF page offset is not yet calibrated.
- **Limitations:** C1-C2 only; Arabic meanings and IPA for each word must be added/verified by us; Business/finance coverage limited to a few units (e.g. 45-46)
- **Next actions:** Parse index (p.277 onward) into a headword table with unit numbers; Calibrate PDF page offset; Extract unit-level headword lists


### 12.4 How the five books fit the curriculum

| Curriculum area | SRC-001 IELTS 19 | SRC-002 Grammar Pt 2 | SRC-003 C2 list | SRC-004 CAE 1 | SRC-005 VIU Advanced |
|---|---|---|---|---|---|
| Grammar | - | Primary (exercise topics) | - | Use of English task ideas | Light |
| Vocabulary | Context only | Word formation items | Level tags, IPA, word family | Context only | Primary |
| Reading | Format reference | - | - | C1 text types (idea source) | - |
| Listening | Format + scripts (audio missing) | - | - | Format (audio missing) | - |
| Writing | Sample answers (analysis only) | - | - | Genre ideas (article/report/proposal/review) | Academic-writing vocabulary units 79-84 |
| Speaking | Format reference | - | - | Task format reference | Functional language units 72-78 |
| Tests | Question-type catalogue | Item-type ideas | - | Task-type catalogue | Exercise types |

---

## 13. My Learning Inbox - content structure

Every content item is classified by: **Subject** (Grammar, Pronunciation, Writing, Speaking, Vocabulary, Reading, Listening, Topic Wheel, Tests) - **Category** (module) - **Topic** - **Level** - **Skill** - **Source book** - **Chapter** - **Page** - **Prerequisites** - **Related lessons**. Learner-side fields live in a separate per-user record:

```json
{
  "user_id": "u_001",
  "content_id": "GRAM-025",
  "learning_status": "in_progress",      // not_started | in_progress | completed | needs_review
  "attempts": 2,
  "best_score": 80,
  "last_opened": "2026-12-06T10:00:00+03:00",
  "notes": ""
}
```

- **Learning statuses:** Not Started, In Progress, Completed, Needs Review. A test score below 70% in a linked test automatically proposes *Needs Review* (rule to be confirmed by Manus).
- **Adding new books:** extraction packages create *new* content IDs or *new versions* of existing IDs. Existing content is never replaced unless you explicitly ask; the revision log records every change.
- **Relationship fields:** `prerequisites` and `related_lessons` are empty in the index and are filled during Phase 3 development of each module (listing them now would be guesswork).

---

## 14. Structured export system for Manus

### 14.1 File formats

| Format | Used for |
|---|---|
| JSON | Lessons, vocabulary entries, questions, answer keys, test definitions, categories, metadata, source registers |
| Markdown | Long explanations, model answers, reference documents, import instructions |
| CSV / XLSX | Trackers, content inventories, vocabulary banks, question banks |

### 14.2 Package folder layout (every future package)

```
PKG-010_grammar_tenses_part1_v0.1.0/
  manifest.json            <- package name, version, inventory, counts, sources, missing elements
  lessons/GRAM-019.json ... (one file per lesson, schema-validated)
  lessons_md/GRAM-019.md   <- optional readable copy
  questions/Q-GRAM-019-*.json (or questions.json)
  answer_keys.json
  vocabulary.csv / vocabulary.json
  sources.json             <- source references used
  IMPORT_INSTRUCTIONS.md   <- which website section, order, linking rules
  CHANGELOG.md
```

### 14.3 Manifest fields required by your brief

Package name - Version - Content inventory - File inventory - Number of lessons - Number of exercises - Source references - Missing elements - Import instructions.

### 14.4 Schemas provided now

`json/schemas.json` defines: shared envelope, grammar lesson, pronunciation lesson, vocabulary entry, question, model answer, dialogue scenario, reading passage, listening item, test, topic card, achievement, inbox item. `json/template_grammar_lesson_EMPTY.json` is a deliberately empty template.

### 14.5 Validation rules (to be run before every package)

- Valid JSON; matches schema; IDs unique and never reused.
- Every question has an answer and an explanation; every lesson has an answer key.
- Every `source_references` entry has source_id and a relation label.
- No lesson is marked *ready_for_import* with missing Arabic, answer explanations or (for pronunciation/listening) audio.
- Counts in the manifest equal counts of files.

---

## 15. Gamification triggers (proposal)

Rewards are tied to completed learning actions only.

| ID | Trigger | Qualifying rule | XP | Coins | Achievement | Sticker theme |
|---|---|---|---|---|---|---|
| GM-01 | Complete a grammar lesson | Read lesson + score >= 70% on its practice set | 30 | 10 | First Rule Learned | Matcha latte art |
| GM-02 | Finish a reading passage | Attempt all items; time spent >= 50% of suggested time | 40 | 12 | Bookworm Sip | Tea and books |
| GM-03 | Complete a listening test | All items answered after one play-through | 40 | 12 | Good Listener | Headphones and flowers |
| GM-04 | Write an essay | Meets minimum word count and self-assessment checklist submitted | 60 | 20 | Wordsmith | Fountain pen and petals |
| GM-05 | Complete a speaking scenario | Model answer opened after the learner's attempt; self-check submitted | 40 | 12 | Chatty Cafe Regular | Speech bubbles |
| GM-06 | Learn 20 new words | 20 distinct words marked 'learned' AND passed a quick recall check | 25 | 8 | Vocabulary Gardener | Seedlings |
| GM-07 | Finish a weekly learning challenge | All 5 weekly tasks completed | 150 | 50 | Weekly Warrior | Cherry blossoms |
| GM-08 | Complete a full IELTS mock test (all 4 skills) | Exam Mode, all sections submitted | 300 | 100 | Mock Test Master | Golden tea set |
| GM-09 | Complete a full Reading or Listening mock | Exam Mode, 40 items | 120 | 40 | Full-Length Focus | Matcha cake |
| GM-10 | Daily challenge completed | Finish the day's challenge | 20 | 5 | Daily Sip | Calendar bunny |
| GM-11 | 3-day / 7-day / 30-day study streak | At least one qualifying activity per calendar day | 50 / 120 / 400 | 15 / 40 / 150 | Streak: Warm Cup / Steady Brew / Matcha Master | Steaming cups |
| GM-12 | Pronunciation lesson with self-recording | Completes all repetition exercises and marks self-recording done (not analysed) | 30 | 10 | Sound Explorer | Microphone and flowers |
| GM-13 | Score improvement | +10 percentage points over the learner's previous attempt in the same test type | 50 | 20 | Level Up | Rising sun |
| GM-14 | Revisit a 'Needs Review' item and pass it | Pass on re-attempt | 35 | 10 | Second Chance | Pressed flower |
| GM-15 | Topic Wheel completed | Reads topic card, does speaking practice and summary writing | 80 | 25 | Wheel Spinner | Spinning wheel |
| GM-16 | Complete a learning module | All lessons in a module reach 'Completed' | 200 | 60 | Module Complete | Furniture voucher theme |

**Rules:**
- Rewards only fire from completed learning activities that meet a qualifying rule - never from simply opening a page.
- Each content_id can pay out its full reward once; repeats pay 25% (to prevent farming).
- Timed minimums prevent instant-click completion.
- XP / coin values are first-draft proposals for Manus to balance against shop prices; they are not tested numbers.
- The mock-up shows coins, gems and an energy bar; gems/energy economies are not defined here (open question).

**Milestones:**
| ID | Milestone | Definition |
|---|---|---|
| MS-01 | Diagnostic completed | Placement test done; starting level set |
| MS-02 | Week 2: Foundations checked | Tense and sentence-structure checkpoints passed |
| MS-03 | Task 1 and Task 2 basics | First scored self-assessed Task 1 and Task 2 |
| MS-04 | Halfway: 45-day mock | First full IELTS-style mock in Exam Mode |
| MS-05 | Band 7 target readiness | Two consecutive mocks at the learner's own Band 7 estimate (educational estimate only) |

---

## 16. Phased roadmap

### 16.1 Phases

| Phase | Name | Deliverables | Gate | Status |
|---|---|---|---|---|
| Phase 1 | Project architecture (this package) | Blueprint, indexes, schemas, source register, coverage tracker, roadmap | YOU approve the architecture and answer the open decisions | In review |
| Phase 1.5 | Pilot vertical slice (recommended) | One of each content type end-to-end: 1 grammar lesson, 1 vocabulary set (20 words), 1 reading passage + test, 1 dialogue, 1 model answer, 1 pronunciation lesson, 10 test items, validator run | Manus confirms the pilot imports and renders in the correct website sections | Proposed |
| Phase 2 | Book processing | Source register v1 (page-level); extraction packages for SRC-001..005; OCR for SRC-001 (pp.21-139) and SRC-004; page crosswalks; 'new / covered / deeper / conflicting / lesson / test' decisions | Each extraction package reviewed | Not started |
| Phase 3 | Content development (waves) | Wave A: IELTS Band 7 critical path. Wave B: General and professional English. Wave C: expansion | Package-by-package review before 'ready for import' | Not started |
| Phase 4 | Test bank development | Original items, answer keys, distractor explanations, audio list | Item audit sample of 10% per bank | Not started |
| Phase 5 | Manus handoff | Validated packages, import instructions, section placement guide | Import test passes | Not started |
| Phase 6 | Continuous expansion | Process new books into the existing library with version history | Per book | Ongoing |

### 16.2 Production waves

| Wave | Scope | Includes |
|---|---|---|
| Wave A | IELTS Band 7 critical path (target: usable within the 90-day window) | G2 Tenses; G3 Intermediate Grammar; G4 Advanced Grammar (selected); G5 Additional Areas; G6 Grammar for IELTS Skills; W1; W2; W3; S1; S4; S5; R1; R2; L1; L2; V2; Test Room: Reading, Writing, Grammar and Vocabulary first; Listening after audio solution; P1-P3 and P6 for speaking |
| Wave B | General and professional English | G1 Foundation (diagnostic-driven); W4; W5; S2; S3; V1; V3; V4; V5; P4, P5, P7; R3; L3; Topic Wheel |
| Wave C | Expansion and depth | W6; Remaining model-answer topic grid; Extra passage/script banks; Extra Test Room banks; Book-derived deep dives |

Index entries per wave: Wave A: 330, Wave B: 246, Wave C: 74.

### 16.3 First packages (proposed order)

| Package | Name | Domain | Approx. size | Wave |
|---|---|---|---|---|
| PKG-001 | Pilot vertical slice | Mixed | 1 of each type | Phase 1.5 |
| PKG-010 | Grammar: Tenses part 1 (present and past) | Grammar | approx. 10 lessons | Wave A |
| PKG-011 | Grammar: Tenses part 2 (perfect and future) | Grammar | approx. 12 lessons | Wave A |
| PKG-012 | Grammar: Intermediate part 1 | Grammar | approx. 12 lessons | Wave A |
| PKG-013 | Grammar: Intermediate part 2 | Grammar | approx. 12 lessons | Wave A |
| PKG-014 | Grammar: Advanced for Band 7 | Grammar | approx. 12 lessons | Wave A |
| PKG-020 | Writing: IELTS Task 1 complete | Writing | approx. 11 lessons + model answers | Wave A |
| PKG-021 | Writing: IELTS Task 2 complete | Writing | approx. 14 lessons + model answers | Wave A |
| PKG-030 | Speaking: IELTS Parts 1-3 | Speaking | approx. 14 lessons + dialogues/model responses | Wave A |
| PKG-040 | Reading: skills and question types | Reading | approx. 24 lessons | Wave A |
| PKG-050 | Vocabulary: IELTS/academic core | Vocabulary | approx. 10 sets | Wave A |
| PKG-060 | Test Room: starter banks (Reading/Writing/Grammar-Vocab) | Tests | approx. 15 tests | Wave A |
| PKG-070 | Pronunciation: sounds and stress | Pronunciation | approx. 20 lessons (audio blocked) | Wave A/B |

*Sizes are rough planning estimates to keep each package small enough to import and review. They are not commitments.*

**Why a pilot slice first:** it proves the schema, Arabic right-to-left rendering, answer-key display, status tracking and import before any large investment. Cost of finding a schema problem after 100 lessons is much higher than after 6.

---

## 17. What still requires source books, research or your decisions

### 17.1 Gaps

| Area | What is missing | What is needed | Priority |
|---|---|---|---|
| Learner profile | Current level, target date, weekly study hours, and which IELTS module (Academic vs General) is the priority. The 90-day plan cannot be sized without these. A diagnostic test is also needed. | Information from you | High |
| Pronunciation | No pronunciation book uploaded; no audio. Needs a phonetics reference and an audio plan (TTS vs recorded). | Source book or independent research + audio | High |
| Audio for all listening/pronunciation | SRC-001 'with audio' has no audio file here. Listening and pronunciation content stay 'blocked_audio' until an audio route is chosen. | Decision: TTS, human recordings or licensed audio | High |
| IELTS Writing assessment criteria | Official public band descriptors are not in the uploaded files; they must be researched from ielts.org and cited. | Independent research | High |
| IELTS Speaking and Writing method sources | SRC-001 offers practice tests and sample Writing answers only; no teaching text. Need a strategy-based source or original development after research. | Source book / research | Medium |
| General Training IELTS | SRC-001 is Academic only; no GT letters or reading texts are provided. | GT source book or research | Medium |
| Foundation levels (A1-B1) | All five books are intermediate-to-C2. Foundation grammar and vocabulary have no source. | Source books (e.g. Part 1 of the grammar series, mentioned inside SRC-002) | Medium |
| Business English | Only light coverage (SRC-005 units 45-46). Needs a business English source or research. | Source book / research | Medium |
| Academic vocabulary | No academic word list provided; research a published list and check its licence. | Independent research | Medium |
| Arabic quality | Arabic explanations need a native-quality review process and a glossary of consistent grammar terms. | Reviewer / agreed glossary | High |
| Grammar source quality | SRC-002 is self-published with at least one apparent typo and no explanations in the pages read; it cannot be treated as an authority. | Audit + an authoritative grammar reference | High |
| Pending OCR and page crosswalks | SRC-001 pp.21-139 and all of SRC-004 are image-only. PDF page numbers differ from printed page numbers. | Phase 2 task | Medium |
| C1 Advanced format currency | SRC-004 (2008) predates the current C1 Advanced format. Verify before presenting any format as current. | Research | Low |
| Band-conversion tables | Raw score to estimated band conversion for Reading/Listening must come from published official guidance (not invented). | Independent research | Medium |
| Gems / energy economy | The mock-up shows gems and an energy bar; no rules defined. | Decision (Manus/you) | Low |

### 17.2 Decisions needed from you

| ID | Decision | Why it matters |
|---|---|---|
| D1 | Learner starting level / target exam date / weekly hours | Needed to size Wave A and the 13-week pathway. If unknown, Phase 1.5 will include a diagnostic test. |
| D2 | Academic vs General Training priority | Your spec lists both; the goal states Academic Band 7+. Proposed: Academic first, General Training letters in Wave B. |
| D3 | Listening/pronunciation audio route | Text-to-speech is fastest but must be labelled synthetic; human recordings are higher quality but slower. |
| D4 | Section placement for Pronunciation, Writing and Reading | These have no sidebar entry in the mock-up (see UI map). |
| D5 | 5 vs 4 difficulty levels in the UI | Data model keeps 5; UI choice is Manus's. |
| D6 | Approve the pilot vertical slice (Phase 1.5) before mass production | Recommended: it tests schemas, Arabic rendering and import before hundreds of lessons exist. |
| D7 | Arabic review process | Who reviews Arabic text? Agree a terminology glossary early. |

---

## 18. Coverage tracker summary

| Domain | Planned items | Researched | Developed | Reviewed | Ready for Manus |
|---|---|---|---|---|---|
| Grammar | 96 | 0 | 0 | 0 | 0 |
| Pronunciation | 42 | 0 | 0 | 0 | 0 |
| Writing | 60 | 0 | 0 | 0 | 0 |
| Speaking | 64 | 0 | 0 | 0 | 0 |
| Speaking Topic Bank | 42 | 0 | 0 | 0 | 0 |
| Vocabulary | 52 | 0 | 0 | 0 | 0 |
| Reading | 31 | 0 | 0 | 0 | 0 |
| Listening | 21 | 0 | 0 | 0 | 0 |
| Model Answers | 162 | 0 | 0 | 0 | 0 |
| Topic Wheel | 80 | 0 | 0 | 0 | 0 |
| **Total** | 650 | 0 | 0 | 0 | 0 |

| Production wave | Items |
|---|---|
| Wave A | 330 |
| Wave B | 246 |
| Wave C | 74 |

The row-level tracker is `csv/coverage_tracker.csv`.

---

## 19. Package inventory (this deliverable)

| File | Purpose |
|---|---|
| md/00_MATCHA_CAFE_Phase1_Blueprint.md | This document |
| md/README_IMPORT_FOR_MANUS.md | What Manus may and may not do with Phase 1 files |
| json/source_register.json | Five registered books with verified structure |
| json/grammar_index.json, pronunciation_index.json, writing_index.json, speaking_index.json, speaking_topic_bank.json, vocabulary_index.json, reading_index.json, listening_index.json, model_answer_slots.json, topic_wheel.json | Indexes (planned items with IDs, levels, waves, source candidates) |
| json/test_room_structure.json | 5 categories, subtypes, modes, levels |
| json/gamification_triggers.json | Reward triggers and milestones |
| json/ielts_curriculum.json, ui_section_map.json, roadmap.json, gaps_and_open_decisions.json | Curriculum, UI mapping, roadmap, gaps |
| json/schemas.json, template_grammar_lesson_EMPTY.json | Content schemas |
| csv/coverage_tracker.csv, source_register.csv, gaps.csv, package_plan.csv | Trackers |
| manifest.json | Package manifest |

---

*End of Phase 1 blueprint. Nothing in this package should be presented to learners as finished educational content.*
