# Delivery outcomes

## 1. Shared application shell and responsive navigation
- Implement all 20 requested sections with functional navigation.
- Desktop: grouped left sidebar and compact status bar; tablet: responsive/collapsible navigation; mobile: Home, Learn, Tests, Shop, More bottom navigation and a menu sheet.
- Preserve the same visual language across desktop, iPad and mobile; avoid horizontal overflow; provide 48 px minimum touch controls, keyboard focus, semantic labels and reduced-motion behavior.

## 2. Home / My Room and learning dashboard
- Show a welcoming room, level/XP, coins/gems, energy/focus/happiness, streak, daily quests, study plan, continue learning, IELTS shortcut, daily challenge and achievements.
- Use the supplied palette, room reference and Matcha Girl design reference. A transparent prototype cutout derived from the supplied screenshot is included; do not substitute a different character or present the cutout as the canonical source artwork.

## 3. Learning sections
- Provide distinct, appropriate section layouts for My Goals, IELTS Academy, English Library, Pronunciation Academy, Writing Academy, Conversation Cafe, Business English, Listening Lounge, Reading Academy and Vocabulary Garden.
- Include categories, progress, filters/search where appropriate, saved/completion interactions and clearly labeled demonstration content.
- Do not imply speech grading, writing feedback, functional audio assets or official IELTS score calculations.

## 4. Matcha Test Room
- Show all five categories: Writing, Reading, Listening, Speaking, Grammar & Vocabulary.
- Expose Practice, Exam and Daily Random Challenge modes and Beginner, Intermediate, Upper Intermediate, Advanced, IELTS Band 7+ difficulty.
- Implement test setup, answer selection, question navigation, answer submission, score/results, explanations, retry and local history. Exam mode hides answer reveal until submission. No official IELTS score claims.

## 5. Conversation Cafe
- Provide scenario/category browsing, difficulty, dialogue turns, expressions, vocabulary, alternatives, practice/repeat controls, completion and favorites, using labeled demonstration scenarios.

## 6. Learning Inbox and Phase 1 package readiness
- Search/filter/preview imported/planning records and show source/review information.
- Validate JSON package manifests and required fields; identify duplicates where practical; preserve original files and references; make completion user-state separate from content.
- Keep the supplied Phase 1 content indexes marked planned and never display them as available learner lessons. Preserve its content schemas, test structure, UI map, reward triggers, roadmap and sources as planning references.
- Include import documentation and example package instructions; do not claim automatic Claude integration.

## 7. Sticker Studio, Sticker Book, Shop, Wardrobe
- Provide editable sticker text/background/pose/expression/outfit/accessory/decor controls, preview, reset and save to Sticker Book (limited to available mock options). Use the reference-derived Matcha Girl cutout; alternate poses and layered outfit art are not included.
- Provide sticker collection, shopping with currency checks and confirmation, owned item state, wardrobe reset/save, and local persistence.

## 8. Remaining utility pages and gamification
- Provide Topic Wheel spin and result, goals/planner tabs, achievements, settings and preferences.
- Centralize XP/coin/energy/focus/happiness and activity reward calculation; award only after completion and prevent duplicate rewards.
- Respect reduce-motion preference and do not interrupt tests with celebration overlays.

## 9. Persistence, integrity and delivery
- Keep prototype data in a replaceable storage adapter using localStorage; disclose that it is browser/device-specific, not cloud sync.
- Use accessible controls, empty/error/loading/completion states where relevant, no under-12px text, and readable long-form learning layout.
- Start the managed preview, resolve actionable diagnostics, and verify build plus route manifest and representative flows.
- Save a checkpoint to the active Manus-managed repository. Do not publish or silently switch to the linked GitHub repository.

## 10. Exclusions until separately implemented or assets provided
- The original isolated Matcha Girl master file was not supplied. The current transparent prototype cutout is a reference-derived AI edit, not the canonical source; retain her defining appearance and do not introduce a different character.
- Phase 1 ZIP contains no developed or reviewed learner-facing learning items. All indexes are planned (650 entries); audio-dependent items stay unavailable until assets exist.
- No secure account, cloud sync, external database, real Claude connection, AI tutor, AI writing correction, pronunciation scoring, licensed audio, or official IELTS rating is included.
