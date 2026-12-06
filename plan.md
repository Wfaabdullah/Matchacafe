# MATCHA CAFE — Implementation Plan

## Approved scope
Build a responsive, coherent English-learning web prototype with all 20 requested sections, using the supplied Matcha Cafe design specification as the visual source of truth. The supplied Phase 1 ZIP is architecture/planning only: its indexes are all planned, so they must not be presented as learner-ready lessons. Temporary demo interactions/content will be labeled. No external AI, audio scoring, official IELTS scoring, cloud sync, or user account will be implied.

## Technical approach
- Frontend: React + TypeScript + Vite, with reusable components and a single responsive application shell.
- State: a versioned `localStorage` adapter for user progress, test results, rewards, purchases, settings, and stickers. Keep reward logic centralized and deduplicate rewards by activity key.
- Content: typed demo data kept separate from UI; `public/data/phase1` preserves the approved package's schemas, indexes, source register and test/gamification structures. Add schema/manifest validation and clearly identify package indexes as planning records, never available lessons.
- Visuals: warm cream/peach/sage palette, rounded serif display headings and readable sans-serif learning text, grouped navigation, warm cards, accessible contrast and visible focus. Use the generated room-only illustration in the dashboard hero. No replacement character artwork: the original Matcha Girl assets were not included.
- Responsive shell: full grouped sidebar on desktop, compact icon rail/collapsible navigation on tablet, bottom navigation with a More sheet on mobile. Respect touch target and long-content requirements.

## Application structure
- `src/App.tsx`: route/section state, page composition and shared shell.
- `src/data.ts`: navigation, demo catalog, test taxonomy and scenario fixtures.
- `src/storage.ts`: typed localStorage adapter, defaults, reward calculation and duplicate protection.
- `src/components/`: reusable cards, progress, badges, buttons, navigation and empty states.
- `src/styles.css`: palette tokens, typography, responsive layout and interaction states.
- `public/data/phase1/`: unmodified planning package files with an import README.
- `public/manus-routes.json`: declared app routes for the preview environment.

## Build sequence
1. Write the design/architecture and outcomes; configure project diagnostics.
2. Implement tokens, application shell, navigation, home/dashboard and responsive view.
3. Implement all 20 distinct section views and core interactions, prioritizing Test Room, Conversation Cafe, Sticker Studio, Shop/Wardrobe, and Learning Inbox.
4. Incorporate Phase 1 schemas and indexes as planning/import references, and document the demo/import limitations.
5. Start the managed preview and validate compilation, diagnostics, declared route manifest and representative UI flows with code/HTTP checks.
6. Save an implementation checkpoint to the project's existing Manus-managed repository; do not publish publicly or rebind the supplied empty GitHub repository.

## Data and limitations
Browser localStorage is device/browser-specific and is not cloud synchronization. The supplied character assets were not attached; the dashboard will use the room illustration with a clearly reserved mascot area. Phase 1's 650 items are planned indexes with no finished lessons or exercises and will not be shown as available content. Audio, account login, external Claude import integration, AI feedback and backend persistence remain future work.
