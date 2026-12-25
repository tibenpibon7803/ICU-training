# ICU Training

Quick, detailed and interactive review for ICU nurses preparing for the **AACN Adult CCRN** exam.
Organized by the published Adult CCRN Test Plan (CCRN Exam Handbook — Direct Care, November 2026;
exams on and after November 12, 2025).

**Live site: https://icutraining.org** (GitHub Pages with a custom domain — the `CNAME` file in the repo root; do not delete or edit it).
Source: https://github.com/tibenpibon7803/ICU-training

Pure HTML/CSS/vanilla JS. No build step, no CDNs, no external fonts. Use **relative links only** for internal links (pages must also work from a local server or a fork's subpath).
Absolute `https://icutraining.org/...` URLs are used only where they must be absolute: canonical / Open Graph tags in `<head>`.

## Structure
- `index.html` — home: hero, search, exam at a glance, the ICU room with the nursing skills, live lessons, area cards (by exam weight), full test-plan outline.
- `assets/site/curriculum.js` — **single source of truth** for the test plan (`window.CURRICULUM`): areas → subgroups → topics, verbatim titles/numbers, exam weights, search aliases, lesson tier, live/soon status, Testable Nursing Actions.
- `assets/site/site.css` + `site.js` — shared chrome any page can reuse: sticky header (logo, Home, Test plan, Search), search combobox (`/` to search, ↑ ↓ Enter Esc), search dialog on non-home pages, badges, buttons, footer, lesson-template classes. All classes are prefixed `icu-`, tokens `--icu-`.
- `assets/site/home.css` + `home.js` — home-page layout and rendering (outline, filters, copy-link, deep-link highlight).
- `assets/style.css` — legacy minimal stylesheet (palette-matched) for plain pages.
- `modules/module-template.html` — starting point for a new lesson (new look + back-nav convention, share-card `<head>` block, footer pattern).
- `assets/room/` — the ICU room on the home page (`room.js`, `room.css`, `img/`, `CREDITS.txt`): one drawing, seven stops, every nursing skill. It reads `window.CURRICULUM.skills` in `curriculum.js`, so **a new skill is added once**: an item in `lessons` with its `stop` (`assess`, `monitor`, `lines`, `airway`, `skin`, `emergency`, `kidney`). It then shows in the room, on `modules/skills/index.html` and on the skills website. Tips and colors of a stop are in `stops`; camera views and label positions are in `VIEW` in `room.js`.
- `?v=…` on the script and style links of `index.html` and `modules/skills/index.html`: **change it in both files whenever a file in `assets/site/` or `assets/room/` changes** (use the date). Browsers keep the old files for a while, and an old `curriculum.js` leaves the room empty.
- `tools/skills-site/` — builds the separate skills website from the same room and the same skill list: `node tools/skills-site/build.js <output folder>`. Its links open the lessons on icutraining.org. `node tools/skills-site/build.js --inside` builds `nurse-skills-room/`, the copy that is online at icutraining.org/nurse-skills-room/ until the site has its own address. That copy reads this site's own skill list, so a new skill shows up there without a rebuild. It has `noindex`, so search engines leave it out.
- `assets/og/` — share-card images (1200×630 PNG, < 300 KB) used by `og:image`; `default.png` is the site card. Made by `tools/og/` (not linked from the site).
- `assets/3d/` — the 3D heart (`heart.glb` + `heart-points.json`), the 3D aorta (`aorta.glb` + `aorta-points.json`) and the 3D lungs (`lungs.glb` + `lungs-points.json`) from Z-Anatomy / BodyParts3D, **CC BY-SA 4.0** (credits: `assets/3d/CREDITS.txt`, `legal.html#credits-3d`). Built by `tools/heart3d/`, `tools/aorta3d/` and `tools/lungs3d/` (Blender `bpy`; the atlas is not in the repo). Shown by `assets/cardio/heart3d.js` (ACS lesson's `ecg12` and `complications`, data flag `heart3d: true`), `assets/cardio/aorta3d.js` (aortic lesson's `aorta`, data flag `aorta3d: true`) and `assets/cardio/lungs3d.js` (reusable: lobes, collapse + air, mediastinal shift, PA clots + perfusion, heart ghost, chest-wall needle / chest tube sites; used by the obstructive shock lesson's `classify` "big three" cards, data flag `lungs3d: true` + `l3d` per item); all are ES modules on the shared viewer core `assets/cardio/view3d.js` (lazy, fall back to the flat SVG; the page needs the `three` import map).
- `assets/icons/` — favicon (`favicon.svg`, `favicon-32.png`) and `apple-touch-icon.png` (180 px); `favicon.ico` in the root.
- `modules/shock/` — Shock states lessons: `index.html` (overview), `hypovolemic.html`, `cardiogenic.html`, `obstructive.html`, `distributive.html` (each with data in `assets/shock/<type>-data.js`) and their 3D journeys `journey-<type>.html` (actors for the new types in `assets/shock/journey-actors-shock.js`). Shared code in `assets/shock/`; Three.js vendored in `assets/vendor/three/`.

## Test bank (practice question sets)
- `testbank/index.html` — the Test bank page: sets grouped by test-plan area (`#<area-id>`), the exam simulation first in its area,
  and "Sources & references" per set (`#sources`, `#src-<set name>`). Rendered by `assets/testbank/index.js` (references live there).
- `testbank/<name>.html` — 13 self-contained practice sets (own questions, rationales, study / exam modes and styles). They are
  **built**, not hand-edited: the originals and `build-icutraining.js` live outside this repo (the author's `ccrn-quizzes` folder).
  `node build-icutraining.js <path-to-this-repo>` rewrites title / description / canonical / share-card tags, drops external fonts,
  and adds the site footer (legal lines, feedback, "About this set" source note) and `assets/testbank/testbank.js` + `.css`
  ("← Test bank" + "Copy my results" bar; each page's `window.TB_PAGE` names its results container and what to leave out of the copy).
- The list of sets is `window.CURRICULUM.testbank` at the end of `assets/site/curriculum.js` (name, title, area, n, modes, aliases,
  `featured`, `same`). It feeds search ("Practice questions: …"), the header's "Test bank" link, the Test bank strip under each
  home area card (`home.js` `testbankStrip`, styles `.acard-wrap` / `.acard-tb` in `home.css`) and the Test bank page.
- Changed here by hand on 2026-12-25: `integumentary.html`, question IN-07 (calcium leak: dry warm or cold pack per policy). Make the same change in the
  original before the next build, or the build will bring the old wording back.
- The same sets also run on a separate Netlify site (ccrn-practice-quizzes), built by `build.ps1` in the same folder. Leave that site alone.

## Links and anchors
- Areas: `index.html#cardiovascular`, `#respiratory`, `#endo-heme-gi-renal-integ`, `#msk-neuro-behavioral`, `#multisystem`, `#professional`.
- Every topic: `index.html#t-<slug>` (e.g. `#t-ards`, `#t-shock-states`) — the page scrolls to it and highlights it. Each row has a copy-link button.
- Nursing actions: `index.html#na-<area-id>` and `#na-general` (opens the collapsible list).
- Lesson back nav: `← <parent topic>` · `<Area>` (`../../index.html#<area-id>`) · `Home`.

## Lesson tiers / formats (length follows exam weight)
Full spec: header of `assets/lesson/lesson.js`. Every format shares the header + search, back nav `← <Area>` | Home,
breadcrumb, "On the CCRN exam" panel (verbatim test-plan items), end nav card, AMA references + disclaimer, and shows a
hero badge from `page.format = { type: 'full'|'standard'|'quick', min }` ("Lesson format: Standard · ~25 min").
- `full` (~45–60 min) — Watch (3D journey) → Bedside → Inside → topic sections → Fix it → guided simulator → Test (12–15 Q).
  Examples: `modules/cardiovascular/acs.html`, `heart-failure.html`, `dysrhythmias.html` (rhythm-strip library, ACLS
  flowcharts, shock and pacer labs in `assets/cardio/cardio.js` part 5), `modules/shock/hypovolemic.html`.
- `standard` (~20–25 min, no 3D) — Key picture (one interactive hero infographic) → Bedside (monitor + hotspots, or a
  signs grid) → 1–2 topic sections → Fix it (steps + Give/Hold-if cards) → Watch for (red flags) → Mini case (3–5
  "What's next?" steps) → Test (8 Q). Examples: `modules/cardiovascular/aortic.html` (+ `assets/cardio/aortic-data.js`), `modules/cardiovascular/cardiac-tamponade.html` (+ `assets/cardio/cardiac-tamponade-data.js`; key picture = `sac` P–V lab from cardio.js part 6), `modules/cardiovascular/hypertensive-crisis.html` (+ `assets/cardio/hypertensive-crisis-data.js`; key picture = `crisis` urgency-vs-emergency map + `autoreg` curve from cardio.js part 7), `modules/cardiovascular/cardiac-surgery.html` (+ `assets/cardio/cardiac-surgery-data.js`; key picture = `lines` tubes-and-lines map with a time slider from cardio.js part 8; arrest = `acls` CALS flowchart), `modules/cardiovascular/cardiac-catheterization.html` (+ `assets/cardio/cardiac-catheterization-data.js`; key picture = `lines` access-site map with `extra` heart layer, `figLabel` and `outMark: 'fade'`; radial vs femoral = a `startCompare` classify set)), `modules/cardiovascular/cardiomyopathy.html` (+ `assets/cardio/cardiomyopathy-data.js`; key picture = `hearts` morphing, beating four-heart schematic from cardio.js part 9 with a cropped `viewBox`; HOCM murmur lab = `obstruct`), `modules/cardiovascular/conduction-defects.html` (+ `assets/cardio/conduction-defects-data.js`; key picture = `wiring` conduction-system map with per-tab ECG strips / lead snippets and a `qtlab` QTc lab from cardio.js part 10; ECG strips reuse the dysrhythmias rhythm library), `modules/cardiovascular/structural-heart-defects.html` (+ `assets/cardio/structural-heart-defects-data.js`; key picture = `valves` beating four-valve heart with murmur timing strip, chest listening map and maneuver chips from cardio.js part 11; congenital = a `classify@congenital` instance), `modules/pulmonary/acute-pulmonary-edema.html` (+ `assets/pulm/acute-pulmonary-edema-data.js`; key picture = `edema` Starling-forces lab (push vs leak) with a schematic chest X-ray and lung-ultrasound sketch from `assets/pulm/pulm.js` part 2; TACO vs TRALI = a `startCompare` classify set with `cxr` pictures; NIV go / no-go = `contra`; crackles = one `lscards` card that reuses the Lung assessment recording and credit; bedside patient on NIV = Patient param `airway: 'niv'`).
- `quick` (~5 min) — At a glance (flip-card deck) → 5 must-know icon chips → Red flags → Test (5 Q).
  Example: `modules/cardiovascular/vascular-interventions.html` (+ `assets/cardio/vascular-interventions-data.js`), `modules/cardiovascular/cardiac-infection-inflammation.html` (+ `assets/cardio/cardiac-infection-inflammation-data.js`; key picture = a flip deck whose cards each light up one heart layer, then a 2-item `startCompare` classify (pericarditis vs STEMI with inline ECGs) and `meds` cards in place of the must-know chips).

Shared code: `assets/shock/shock.js` (page shell, bedside, steps, tiles, quiz, exam, refs), `assets/cardio/cardio.js`
(cardiac add-ons incl. `aorta`, `armbp`, `repair`), `assets/lesson/lesson.js` + `lesson.css` (generic short-format
components: `titrate`, `case`, `flashcards`, `points`, `redflags`).

## Skill pages (supporting skills, not numbered test-plan items)
A topic in `curriculum.js` with `skill: true` (and `num: null`) is a supplementary skill: the outline shows "Skill" instead
of a number, search shows "<area code> · Skill", and it is left out of every topic count. Hero eyebrow "<Area> · Skill",
`page.format = { type: 'skill', label: 'Skill', min }`. First one: `modules/pulmonary/lung-assessment.html`
(+ `assets/pulm/lung-assessment-data.js`), built with `assets/pulm/lung-sounds.js` + `.css` (`lsmap` where-to-listen chest,
`lscards` playable sound cards with waveform + pitch map, `lscompare` A/B player, `lsguide` decision guide, `lstable`,
`lsperc` percussion cards + "try it yourself" (visual only, no audio), `lsmatrix` findings by condition, `lscredits` sound
credits after the references; quiz play buttons). Its sounds come from third-party sources (the site generates none): theSimTech Clinical Audio
Database (non-commercial permission; the source does not state how each clip was made; the cystic fibrosis clip is a patient
recording) and SPRSound (children's patient recordings, CC BY 4.0). `python3 tools/lungsounds/prepare_real.py` downloads the
originals (SHA-256 checked), trims, notch-filters mains hum where present, filters, normalizes and writes `assets/audio/lung-sounds/*.mp3` + `clips.json`
(envelope, pitch map, credit; phases and SPRSound expert annotations only where reliable). Every player shows a credit line (table and matrix: one shared line naming the clip just played; quiz: no patient details);
credits also in `assets/audio/CREDITS.txt` and `legal.html#credits-lung`. Bronchial / bronchovesicular sounds and percussion
have no recording: shown as diagrams and text.

`modules/skills/ventilator.html` ("The ventilator: what a nurse looks at", stop 4 of the room) = `assets/skills/ventlook.js` + `.css` + `-data.js`: `vnwalk` (ten stops, a camera that
follows the air), `vnscreen` (tap a number or wave), `vnalarm` (four alarms, each cause marked in the drawing), `vnroles` (nurse, RT, provider), then `dfquiz` from `defib.js`. The curves
come from `PulmVent.model` (`assets/pulm/vent.js`); the body is the room's picture (`assets/room/img/`). The machine is an own, generic drawing. Sources: top of `ventlook-data.js`.

Second skill: `modules/cardiovascular/heart-assessment.html` (+ `assets/cardio/heart-assessment-data.js`). It reuses the
lung-sounds components (the shared sound engine: one `<audio>`, players with waveform + playhead, credit lines, `lsmap`,
`lscards`, `lscompare`, `lsguide`, `lstable`, `lsindex`, `lscredits`, quiz play buttons) through options that the lung page
does not use (`lsmap.views[].svg` / `vb` / `dotR` / `hitFit` / `buttons` / `ariaFull` / `spot.more`, `lscards` `fig`, `lsbar.legend` as html, `lscompare.hint`, systole /
diastole `phases` and `ticks` in clips.json), plus `assets/cardio/heart-sounds.js` + `.css` (`hstimeline` heartbeat timeline:
ECG + carotid pulse + heart sounds, tap a sound to see where it falls; `hssplit` split S2 with breathing; `HeartSounds.glyph()`
timing diagrams on the cards; `HeartSounds.chestSVG()` flat chest + heart for the 5 listening spots). Sounds: theSimTech
heart clips (non-commercial permission; the source does not state how they were made, and each repeats one identical beat;
ICU Training synthesized none) and the CirCor DigiScope
Phonocardiogram Dataset (patient recordings of children and young people, ODC-By 1.0; murmur annotations, no diagnoses).
`python3 tools/heartsounds/prepare_real.py` downloads the originals (SHA-256 checked; CirCor = the official PhysioNet zip via
its Hugging Face mirror, every member checked against the package's SHA256SUMS.txt), trims to whole heartbeats (seamless Loop),
filters, normalizes and writes `assets/audio/heart-sounds/*.mp3` + `clips.json` (envelope, pitch map, credit, S1 / S2 marks).
Credits in `assets/audio/CREDITS.txt` and `legal.html#credits-heart`. Aortic regurgitation and the pericardial friction rub
have no licensed recording: shown as timing diagrams and text.

Third skill: `modules/cardiovascular/ekg.html` (+ `assets/cardio/ekg-data.js`), "EKG for nurses": a nurse-friendly overview
that links to the Dysrhythmias and Conduction defects lessons for depth. Built from `assets/cardio/cardio.js` part 12
(`ekgread` live strip + 5 steps + calipers, `ekgpaper` boxes and rate rules, `ekgleads` electrode placement, `danger` the
never-miss rhythms with priority actions, `lytes` electrolyte lab where `CardioUI.rhythm.morph` redraws the strip from K⁺ /
Ca²⁺ / Mg²⁺ shape anchors), the part 5 `strips` explorer (optional `see`, `danger`, `weight`, `first`, `only: 'game'` for a
game-only 2nd instance), the part 3 `spot` game (artifact or arrest; which electrolyte), LessonUI `redflags`, and three
quizzes (`strips@nameGame`, `quiz@firstQuiz`, `quiz`). No audio; strips are procedural.

## Add a topic lesson
1. Copy `modules/module-template.html` to `modules/<topic>/index.html` (fix `../` depth in every path).
2. Fill in the content (fictional cases only) and the back nav.
3. In `assets/site/curriculum.js`, on that topic set `href: 'modules/<topic>/index.html'` and `status: 'live'` (paths are from the site root). Extra pages under a topic go in `lessons: [{ title, href, status: 'live', aliases: [] }]`.
4. Add its card to “Live interactive lessons” in `index.html`, inside the panel of its topic (`#lessons-heart`, `#lessons-lungs`, …). The tile and page counts update themselves. Tile pictures: `assets/lessons/img/` (credits: `assets/room/CREDITS.txt`).
5. Add the share-card `<head>` block + an OG image (see “Share cards” below). Footer + feedback button come automatically from `site.js`.
Search, the outline, badges and counts update automatically.

To reuse the header + search on a lesson page, add `<div data-icu-header data-current="lesson"></div>`, link `assets/site/site.css`, and load `assets/site/curriculum.js` then `assets/site/site.js` (relative paths).

## Footer and feedback (automatic)
`assets/site/site.js` adds these to every page that loads it — nothing to copy per lesson:
- **Site footer block**: “Not affiliated with or endorsed by the American Association of Critical-Care Nurses (AACN) or the AACN
  Certification Corporation. CCRN® is a registered service mark of AACN Certification Corporation.” · “Educational review only — not medical advice; follow your institution's protocols.” · a feedback button · “© 2026 ICU
  Training · icutraining.org” · a “Legal & credits” link to `legal.html`. It is appended to the page's `<footer class="icu-ftr">` (keep the lesson's own disclaimer/sources there),
  or to `[data-icu-footer]`, or a new footer is added at the end of `<body>` (data-built lesson pages).
- **“Report an error / suggest a fix”** card at the end of each lesson: inside an element marked `data-icu-feedback-slot` if the page
  has one, otherwise right after the end-of-page nav (`.bn-end`, else `.icu-pager`). It opens a pre-filled GitHub issue in a new tab (title `[Feedback] <page title>`, body with the
  canonical page URL, label `feedback`; needs a free GitHub account). Any `<a data-icu-feedback>` gets the same URL.
- The feedback URL, footer text and origin live in **one place**: `window.ICU_SITE` near the top of the chrome code in `site.js`
  (`feedbackUrl(page)` gets `{ title, url }`). To move to a Google Form, change `feedbackUrl` and `feedbackNote` there.
- Nothing is added when a page is embedded (`?embed=1` or inside an iframe) or has `<body data-icu-footer="off">`. The standalone 3D
  journey pages use that and carry a compact static legal line + feedback link + “Legal & credits” link in their own footer
  (hidden when embedded; on phones a short “Not affiliated with or endorsed by AACN” line stays visible outside Sources).

## Share cards (Open Graph) for a new lesson
Link previews (WhatsApp, iMessage, Slack, Facebook, LinkedIn, X) read **static** tags in `<head>` — crawlers don't run JS.
1. Add an entry to `tools/og/cards.json`: `{ "name": "<file-name>", "area": "Cardiovascular", "accent": "#d32f2f", "title": "...", "bullets": [3 short features] }`
   (area accents: see `ICU.areaColor` in `site.js`).
2. Render it: `node tools/og/render.js <file-name>` → `assets/og/<file-name>.png` (1200×630, deviceScaleFactor 1, palette-quantized by
   `tools/og/optimize.py` to stay < 300 KB; needs Playwright + Python Pillow). Check the PNG; long titles shrink automatically.
3. Copy the `<!-- share card -->` block from `modules/module-template.html` into the lesson's `<head>` and fill in: `canonical` + `og:url`
   (`https://icutraining.org/modules/<area>/<file>.html`), `og:title`, `og:description` (one or two short, compelling lines, e.g. “Heart
   failure for the CCRN — warm/cold wet/dry, Starling curve, GDMT, guided ADHF simulator & 3D journey. Free interactive review for ICU
   nurses.”), `og:image` (absolute URL) and `og:image:alt`. Keep `og:type` `article` (`website` only on the home page).
   The template sits in `modules/`, so in a `modules/<area>/` lesson change the icon hrefs to `../../assets/icons/...`, and delete the
   template's `<meta name="robots" content="noindex">`.
4. 3D journey pages reuse their lesson's card image. After deploying, test a URL with a preview debugger (e.g. Facebook Sharing
   Debugger / LinkedIn Post Inspector) to refresh cached previews.

## Publishing
GitHub: Settings → Pages → Source “Deploy from a branch” → `main`, folder `/ (root)`. Custom domain: `icutraining.org` (from `CNAME`;
keep “Enforce HTTPS” on).

Search: `robots.txt` points crawlers to `sitemap.xml`, which lists every page that has a canonical link and no `noindex`.
After adding or removing a page, run `node tools/sitemap/build.js` and commit `sitemap.xml` with it (the Test bank
build script runs it for you). Google Search Console is verified by `google3f8162e06cb1d0ae.html`: keep that file.

## Content rules
Use only fictional or fully de-identified patient cases. Never commit real patient data.
Write all questions and text originally: never paste text or questions from question banks, review books, the CCRN exam or exam recall. Cite guidelines rather than quoting them.
Not affiliated with AACN; test-plan wording is quoted for study alignment, with the source cited in the footer.

## Legal, credits and licenses
- `legal.html` — site-wide “Legal & credits” page (disclaimers, trademarks, sources & attribution policy, third-party licenses,
  AI-assistance note, copyright, contact). Linked from every footer (site.js) and every journey footer.
- `assets/vendor/THIRD-PARTY-NOTICES.txt` — notices for three.js (MIT), icon paths adapted from Lucide (ISC) / Feather (MIT)
  and Material Icons (Apache-2.0, full text in `assets/vendor/LICENSE-APACHE-2.0.txt`). Add an entry whenever you copy or
  adapt third-party code, icons or media.
- Narration voice credits: `assets/audio/CREDITS.txt` (rewritten by `generate_narration.sh`; the script refuses
  non-commercial / share-alike voices).
- The site's own content: © 2026 ICU Training, all rights reserved (no open license chosen yet).
- CCRN® is a registered service mark of AACN Certification Corporation. Use “CCRN” only as plain text to name the exam.
