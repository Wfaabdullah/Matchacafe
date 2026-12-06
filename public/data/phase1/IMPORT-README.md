# MATCHA CAFE Phase 1 package in this prototype

The original package files are preserved in this folder. Its manifest identifies version 0.1.0 as `architecture_and_planning`, awaiting approval. It contains schema definitions, planned content indexes, source metadata, a test taxonomy, UI mapping, and proposed reward triggers. It contains no learner-ready lessons, question banks, dialogues, reading passages, audio, or reviewed model answers. Its planned titles must not be shown as completed lessons.

## Import flow

1. Prepare a versioned JSON package with a `manifest.json` and one or more typed content records. Keep user learning status outside package files.
2. Validate JSON syntax, manifest identity/version/type/status, record schema, required content IDs, origins and source/page references; reject duplicates or report them for review.
3. Preserve uploaded source files and original package meaning. Mark records as Draft/Imported/Reviewed/Published; only reviewed learner content may appear in learning libraries.
4. Store content and per-user status separately. In this prototype the Inbox validates individual JSON syntax only and local progress is browser-specific; there is no automatic Claude connection or database importer.

## Preview behavior

The Inbox shows four records as planning/reference entries and clearly states that no lessons are imported. Audio-required items are not playable until audio assets exist. Speaking remains self-assessed; no automated language scoring is provided. IELTS results are practice scores, not official scores.
