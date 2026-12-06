# Phase 1 package - notes for Manus

**Package:** MATCHA_CAFE_PHASE1_ARCHITECTURE v0.1.0 (2026-12-06)

## What this package is
An academic architecture and planning package. It contains indexes, schemas, a source register, a test-room structure, gamification triggers and a roadmap.

## What this package is NOT
It contains **no learner-facing lessons, questions, tests, dialogues, passages or model answers**. Every item in the indexes has `status: planned`. Do not display index titles to learners as if they were available lessons.

## How you may use it now
1. Use `json/schemas.json` and `json/template_grammar_lesson_EMPTY.json` to design the import pipeline and database.
2. Use `json/test_room_structure.json` to build the Test Room shell (5 cards, 3 modes, 5 levels).
3. Use `json/ui_section_map.json` to decide where each domain appears (open points are listed there).
4. Use `json/gamification_triggers.json` as a starting economy; values are proposals to balance.
5. Use `csv/coverage_tracker.csv` as the master list of content IDs. IDs are permanent.

## Rules for content that will arrive later
- Content arrives in small versioned packages with a `manifest.json`.
- Learning status (not_started / in_progress / completed / needs_review) is stored per user and references `content_id`; it is never stored inside content files.
- Items with `audio_required: true` must not be shown as working listening/pronunciation exercises until audio assets exist.
- Band estimates are always labelled "educational estimate"; never display them as official IELTS scores.
- Speaking is self-assessed. The site must not claim to evaluate pronunciation or fluency.
- YouTube links are built from search phrases with the URL template in `topic_wheel.json`.

## Counts
{
  "Grammar": 96,
  "Pronunciation": 42,
  "Writing": 60,
  "Speaking": 64,
  "Speaking Topic Bank": 42,
  "Vocabulary": 52,
  "Reading": 31,
  "Listening": 21,
  "Model Answers": 162,
  "Topic Wheel": 80
}
Total planned index entries: 650
