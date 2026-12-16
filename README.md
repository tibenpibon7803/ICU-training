# ICU Training

ICU training material, published as a website with GitHub Pages.

## Structure
- `index.html`: home page listing the modules
- `modules/`: one HTML page per module (copy `module-template.html` to start a new one)
- `assets/style.css`: shared styling
- `modules/shock/`: interactive shock modules (`index.html` overview, `hypovolemic.html` = template for other shock types)
- `assets/shock/`: shared shock components (`shock.js`, `shock.css`) and per-page data files (`*-data.js`). A new shock page = copy `hypovolemic.html` + write a new data file (format documented at the top of `shock.js`).
- 3D journeys: `modules/shock/journey-hypovolemic.html` (engine `assets/shock/journey3d.js`, data `journey-*-data.js`, Three.js vendored in `assets/vendor/three/`). A shock page embeds one with the `journey` component (data key `journey: {src: 'journey-x.html?embed=1', title, aspect}`).
- CCRN alignment: test-plan chips (`exam` data key) and quiz `plan` tags quote the CCRN Exam Handbook (Direct Care), Nov 2026, Adult CCRN Test Plan.

## Publishing
In the repo on GitHub: Settings → Pages → Source "Deploy from a branch" → branch `main`, folder `/ (root)`.

## Content rules
Use only fictional or fully de-identified patient cases. Never commit real patient data.
