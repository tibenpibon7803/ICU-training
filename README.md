# ICU Training

Quick, detailed and interactive review for ICU nurses preparing for the **AACN Adult CCRN** exam.
Organized exactly like the official Adult CCRN Test Plan (CCRN Exam Handbook — Direct Care, November 2026;
exams on and after November 12, 2025). Published with GitHub Pages: https://tibenpibon7803.github.io/ICU-training/

Pure HTML/CSS/vanilla JS. No build step, no CDNs, no external fonts. Use **relative links only** (the site lives under a subpath).

## Structure
- `index.html` — home: hero, search, exam at a glance, live lessons, area cards (by exam weight), full test-plan outline.
- `assets/site/curriculum.js` — **single source of truth** for the test plan (`window.CURRICULUM`): areas → subgroups → topics, verbatim titles/numbers, exam weights, search aliases, lesson tier, live/soon status, Testable Nursing Actions.
- `assets/site/site.css` + `site.js` — shared chrome any page can reuse: sticky header (logo, Home, Test plan, Search), search combobox (`/` to search, ↑ ↓ Enter Esc), search dialog on non-home pages, badges, buttons, footer, lesson-template classes. All classes are prefixed `icu-`, tokens `--icu-`.
- `assets/site/home.css` + `home.js` — home-page layout and rendering (outline, filters, copy-link, deep-link highlight).
- `assets/style.css` — legacy minimal stylesheet (palette-matched) for plain pages.
- `modules/module-template.html` — starting point for a new lesson (new look + back-nav convention).
- `modules/shock/` — Shock states lessons: `index.html` (overview), `hypovolemic.html`, `journey-hypovolemic.html` (3D). Shared code in `assets/shock/`; Three.js vendored in `assets/vendor/three/`.

## Links and anchors
- Areas: `index.html#cardiovascular`, `#respiratory`, `#endo-heme-gi-renal-integ`, `#msk-neuro-behavioral`, `#multisystem`, `#professional`.
- Every topic: `index.html#t-<slug>` (e.g. `#t-ards`, `#t-shock-states`) — the page scrolls to it and highlights it. Each row has a copy-link button.
- Nursing actions: `index.html#na-<area-id>` and `#na-general` (opens the collapsible list).
- Lesson back nav: `← <parent topic>` · `<Area>` (`../../index.html#<area-id>`) · `Home`.

## Lesson tiers (length follows exam weight)
- `full` — deep dive (like Shock): high-yield cornerstones of the bigger areas.
- `standard` — core lesson: one key visual, recognize, priorities, 3–5 question quiz.
- `quick` — one-screen recap + a few questions (narrower topics, Professional Caring subcategories).

## Add a topic lesson
1. Copy `modules/module-template.html` to `modules/<topic>/index.html` (fix `../` depth in every path).
2. Fill in the content (fictional cases only) and the back nav.
3. In `assets/site/curriculum.js`, on that topic set `href: 'modules/<topic>/index.html'` and `status: 'live'` (paths are from the site root). Extra pages under a topic go in `lessons: [{ title, href, status: 'live', aliases: [] }]`.
4. Optionally add a card to “Live interactive lessons” in `index.html`.
Search, the outline, badges and counts update automatically.

To reuse the header + search on a lesson page, add `<div data-icu-header data-current="lesson"></div>`, link `assets/site/site.css`, and load `assets/site/curriculum.js` then `assets/site/site.js` (relative paths).

## Publishing
GitHub: Settings → Pages → Source “Deploy from a branch” → `main`, folder `/ (root)`.

## Content rules
Use only fictional or fully de-identified patient cases. Never commit real patient data.
Not affiliated with AACN; test-plan wording is quoted for study alignment, with the source cited in the footer.
