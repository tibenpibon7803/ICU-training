/*
 * Diabetic ketoacidosis (DKA) — FULL-format lesson (Endocrine 1d). Page data for ShockUI + CardioUI + LessonUI + EndoUI
 * (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js (criteria, trend, spot, meds),
 * assets/lesson/lesson.js (points, redflags) and assets/endo/endo.js (pathway, glabs, ktrap)).
 *
 * CLINICAL SOURCE OF TRUTH: Umpierrez GE et al., Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care
 * 2024;47(8):1257-1275 (ADA / EASD / JBDS / AACE / DTS). Treatment thresholds were checked against the
 * full text on PubMed Central (PMC11272983); the figure images were not viewed. Values used:
 *   Diagnosis: glucose ≥ 200 mg/dL or known diabetes; BOHB ≥ 3.0 mmol/L or urine ketones ≥ 2+; pH < 7.3 and/or HCO3 < 18.
 *   Severity: mild pH > 7.25 to < 7.30 or HCO3 15–18; moderate 7.0–7.25 or 10 to < 15; severe < 7.0 or < 10; BOHB > 6 = severe.
 *   Fluids: isotonic saline or balanced crystalloid 500–1,000 mL/h for the first 2–4 h (250 mL boluses if older, HF, dialysis).
 *   K: < 3.5 hold insulin, replace (10 mEq/h in the text; 10–20 in summaries); keep 4–5; add when < 5.0, 20–30 mEq per liter.
 *   Insulin 0.1 units/kg/h; at glucose < 250 add D5–D10 and drop to 0.05 units/kg/h, glucose about 200 until resolved.
 *   Bicarbonate only pH < 7.0 (100 mmol in 400 mL sterile water, repeat every 2 h until > 7.0). Phosphate not routine.
 *   Resolution: BOHB < 0.6 plus pH ≥ 7.3 or HCO3 ≥ 18; anion gap is a fallback only. Basal SC insulin 1–2 h before the drip stops.
 *   Older ADA 2009 values still taught: glucose > 250, K 3.3, dextrose at 200, bicarbonate pH < 6.9, gap ≤ 12 as an endpoint.
 * Phosphate: the 2024 text prints "< 1.0 mmol/L" (about 3 mg/dL); 2009 used < 1.0 mg/dL. Both are stated in the lesson note.
 * Deficits (water about 100 mL/kg; K 3–6 mEq/kg) are standard teaching values.
 *
 * PATIENTS (fictional). Ms. A, 24, she / her, 60 kg (SAME NUMBERS in modules/endocrine/journey-dka.html):
 *   time   glu  Na  Cl  HCO3 gap  pH   PaCO2 BOHB  K
 *   0 h    486 130  96   6   28  7.12  19   6.8  5.4   HR 124 BP 92/54 RR 32 SpO2 98
 *   1 h    440 131  99   6   26   —    —    6.5  5.1   after 1 L; insulin 6 units/h starts
 *   3 h    340 134 106   9   19  7.23  22   5.0  3.4   after 2 h of insulin: hold it, give KCl
 *   4 h    335 135 106   9   20   —    —    5.1  3.8   insulin back on, KCl in every liter
 *   6 h    232 137 110  12   15  7.29  26   3.0  3.9   D5 + insulin 3 units/h
 *   8 h    205 138 111  14   13   —    —    1.8  4.1
 *   10 h   195 138 111  16   11   —    —    0.9  4.2
 *   12 h   190 139 112  18    9  7.33  35   0.5  4.2   resolved; basal insulin; drip off at 14 h
 * Mr. J, 58, he / him, 90 kg, type 2 on empagliflozin, 2 days after bowel surgery:
 *   0 h 164/138/104/8 gap 26, pH 7.18, PaCO2 22, BOHB 6.1, K 4.4; 4 h 118/139/108/12 gap 19, pH 7.29, PaCO2 26, K 4.0;
 *   14 h 152/140/112/19 gap 9, pH 7.35, PaCO2 36, BOHB 0.5, K 4.1.
 * Checks: gap = Na − (Cl + HCO3); pH = 6.1 + log10(HCO3 / (0.03 × PaCO2)); expected PaCO2 = 1.5 × HCO3 + 8 ± 2 (6 → 17 ± 2);
 *   corrected Na 130 + 1.6 × 3.86 = 136; effective osm 2 × 130 + 486/18 = 287; insulin 0.1 × 60 = 6 units/h, 0.05 × 60 = 3.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '1d. Diabetic ketoacidosis' }],
    end: 'Done with DKA?',
    next: { pre: 'Next', label: 'Hyperosmolar hyperglycemic state (HHS)', href: 'hhs.html' },
    endLinks: [{ label: 'Watch: DKA, the 3D journey', href: 'journey-dka.html', icon: 'play' },
      { label: 'Related: HHS (DKA vs HHS side by side)', href: 'hhs.html#compare', icon: 'drop' },
      { label: 'Skill: EKG for nurses (see K⁺ change the strip)', href: '../cardiovascular/ekg.html', icon: 'pulse' },
      { label: 'Related: Hypovolemic shock (the empty tank)', href: '../shock/hypovolemic.html', icon: 'tank' },
      { label: 'Related: Distributive shock (sepsis as the trigger)', href: '../shock/distributive.html#septic', icon: 'virus' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Diabetic Ketoacidosis (DKA)',
    lead: 'No insulin: fat turns into acid, sugar pulls the water out. Refill the tank, check the potassium, then run insulin until the ketones are gone, not just until the glucose looks better.',
    eyebrow: 'CCRN test plan · Endocrine 1d',
    format: { type: 'full', min: 55 },
    hero: ['#0b2545', '#0b5563', '#d9820b'],
    chips: ['Fluids first', 'K⁺ < 3.5: hold insulin', 'Insulin 0.1 units/kg/h', 'Glucose < 250: add dextrose', 'Close the gap, not the glucose', 'Basal insulin 1–2 h before the drip stops'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: inside DKA', sub: 'A short narrated 3D journey with the same patient you meet below.', components: ['journey'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside: Ms. A', sub: 'Pick a moment, then tap the numbered chips to assess her.', components: ['bedside'] },
      { id: 'inside', nav: 'What went wrong', title: 'What went wrong', sub: 'One missing hormone, two disasters: acid and dehydration. Tap through the picture.', components: ['pathway'] },
      { id: 'numbers', nav: 'The numbers', title: 'The numbers: gap, sodium, osmolality', sub: 'Three sums from one basic metabolic panel. Then check: is it DKA?', components: ['glabs', 'criteria@dx'] },
      { id: 'potassium', nav: 'K⁺ trap', title: 'The potassium trap', sub: 'The lab says high. The body is nearly empty. Insulin springs the trap.', components: ['ktrap'],
        links: [{ label: 'See K⁺ change the strip (EKG for nurses)', href: '../cardiovascular/ekg.html', ghost: true }] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it in order', sub: 'Seven moves. Then follow Ms. A for 12 hours and watch which number closes last.', components: ['steps', 'trend@course'] },
      { id: 'meds', nav: 'Drugs + fluids', title: 'Drug and fluid cards', sub: 'Tap a card to flip it: Give or Hold if.', components: ['meds'] },
      { id: 'watchfor', nav: 'Watch for', title: 'Watch for', sub: 'Most harm in DKA comes from the treatment. Tap a card.', components: ['redflags'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? DKA simulator', sub: 'Two patients: Ms. A, and a man whose glucose looks almost normal.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-dka.html?embed=1',
    href: 'journey-dka.html',
    title: '3D animation: inside DKA',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    dka: 'Diabetic ketoacidosis (DKA)', hhs: 'Hyperosmolar hyperglycemic state (HHS)', dm: 'Diabetes mellitus, types 1 and 2', hyper: 'Hyperglycemia',
    acid: 'Acid-base imbalance', fe: 'Fluid and electrolyte imbalances', sepsis: 'Sepsis',
    lytes: 'Manage patient fluid and electrolyte balance', resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', family: 'Provide patient and family-centered care',
    edu: 'Facilitation of Learning'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine', icon: 'drop', items: ['d. ' + TP.dka, 'c. ' + TP.dm, 'e. ' + TP.hyper, 'f. ' + TP.hhs] },
      { label: 'Multisystem', icon: 'grid', items: ['1. ' + TP.acid, '8. ' + TP.fe, '16. ' + TP.sepsis] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.resp, TP.emerg, TP.family] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions (General). Endocrine sits in the area with Hematology/Immunology, GI, Renal/GU and Integumentary: together 21% of the exam.'
  };

  /* ---------- 2) bedside ---------- */
  var X_GLU = { key: 'glu', label: 'Glucose', unit: 'mg/dL' }, X_K = { key: 'k', label: 'K⁺', unit: 'mEq/L', dec: 1 }, X_GAP = { key: 'gap', label: 'Anion gap', unit: 'mEq/L' };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 70, hi: 105, critLo: 65 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critLo: 8, critHi: 30 },
    glu: { lo: 100, hi: 250, critLo: 70, critHi: 400 }, k: { lo: 3.5, hi: 5.0, critLo: 3.5, critHi: 6.0 }, gap: { hi: 12, critHi: 20 }
  };
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU · Bed 3', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Three things in one patient: <b>acid</b> (breathing, breath, belly), <b>dry</b> (skin, pulse, BP) and <b>potassium</b> (the ECG). Reassess all three every hour.',
    pearls: [
      { icon: 'lungs', text: '<b>Deep, fast, regular breathing with a good SpO₂</b> is not anxiety: it is the body blowing off acid.' },
      { icon: 'gi', text: '<b>Belly pain</b> often comes from the acidosis. It should fade as the acid clears. If not, look for a surgical cause.' },
      { icon: 'search', text: 'Always hunt the <b>trigger</b>: missed insulin, infection, new diabetes, MI, pancreatitis, SGLT2 inhibitor, steroids.' }
    ],
    extras: [X_GLU, X_K, X_GAP], ranges: RANGES,
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'gas', label: 'Gas + ketones' }, { key: 'panel', label: 'Panel' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patient. <b>Ms. A:</b> 24, 60 kg, type 1 diabetes. Vomiting for 2 days and stopped her insulin because she wasn\'t eating.',
    stages: [
      { id: 'arr', label: 'Arrival', short: 'Arrival', sub: '0 h', sev: 'critical', tag: 'Severe DKA',
        vitals: { hr: 124, sbp: 92, dbp: 54, spo2: 98, rr: 32, temp: 36.8, pleth: 0.4, rhythm: 'stach', glu: 486, k: 5.4, gap: 28 },
        patient: { pallor: 0.4, sweat: 0, dry: 1, mental: 2, rr: 32, neck: -0.8, urine: 0.4, conc: 0.4, crackles: 0 },
        info: { story: '2 days of vomiting, no insulin for 2 days. "I wasn\'t eating, so I stopped it."', gas: 'pH 7.12 · PaCO₂ 19 · HCO₃⁻ 6 · beta-hydroxybutyrate (BOHB) 6.8', panel: 'Na⁺ 130 · Cl⁻ 96 · K⁺ 5.4 · glucose 486 · gap 28', plan: '2 IVs, isotonic fluid now, 12-lead, K⁺ result before insulin' } },
      { id: 'h3', label: '3 hours in', short: '3 h', sub: 'insulin 2 h', sev: 'severe', tag: 'K⁺ falling',
        vitals: { hr: 106, sbp: 108, dbp: 66, spo2: 98, rr: 26, temp: 36.9, pleth: 0.7, rhythm: 'stach', glu: 340, k: 3.4, gap: 19 },
        patient: { pallor: 0.2, sweat: 0, dry: 0.6, mental: 1, rr: 26, neck: -0.4, urine: 0.6, conc: 0.3, crackles: 0 },
        info: { story: 'Fluids running. Insulin 6 units/h for 2 hours. Legs feel heavy.', gas: 'pH 7.23 · PaCO₂ 22 · HCO₃⁻ 9 · BOHB 5.0', panel: 'Na⁺ 134 · Cl⁻ 106 · K⁺ 3.4 · glucose 340 · gap 19', plan: 'K⁺ under 3.5: hold the insulin, replace K⁺, tell the provider' } },
      { id: 'h12', label: '12 hours in', short: '12 h', sub: 'resolved', sev: 'normal', tag: 'Resolved',
        vitals: { hr: 84, sbp: 114, dbp: 70, spo2: 99, rr: 16, temp: 36.9, pleth: 1, rhythm: 'sinus', glu: 190, k: 4.2, gap: 9 },
        patient: { pallor: 0, sweat: 0, dry: 0.1, mental: 0, rr: 16, neck: 0, urine: 0.7, conc: 0.1, crackles: 0 },
        info: { story: 'Awake, hungry, no belly pain.', gas: 'pH 7.33 · PaCO₂ 35 · HCO₃⁻ 18 · BOHB 0.5', panel: 'Na⁺ 139 · Cl⁻ 112 · K⁺ 4.2 · glucose 190 · gap 9', plan: 'Basal insulin now; keep the drip 1–2 more hours' } }
    ],
    zoom: [{ label: 'Face', icon: 'face', viewBox: '148 94 124 93' }, { label: 'Chest', icon: 'lungs', viewBox: '200 140 170 128' }],
    hotspots: [
      { id: 'kuss', x: 400, y: 120, ax: 286, ay: 200, icon: 'lungs', title: 'Breathing: Kussmaul', short: 'Kussmaul',
        look: ['Deep, fast, regular, no wheeze: blowing off CO₂', 'Expected PaCO₂ = 1.5 × HCO₃⁻ + 8 (± 2): for 6, that is 15–19', 'A PaCO₂ higher than expected = tiring. That is an emergency'],
        now: ['RR 32, deep. PaCO₂ 19: compensating fully', 'RR 26, less deep', 'RR 16, quiet'] },
      { id: 'breath', x: 270, y: 70, ax: 212, ay: 152, icon: 'face', title: 'Breath: fruity', short: 'Breath',
        look: ['Acetone smell, like nail polish remover or overripe fruit', 'Not everyone can smell it: its absence rules out nothing'],
        now: ['Fruity from the doorway', 'Faint', 'Gone'] },
      { id: 'dry', x: 96, y: 150, ax: 200, ay: 156, icon: 'drop', title: 'Mucosa + skin: dry', short: 'Dry',
        look: ['Dry tongue, flat neck veins, slow capillary refill', 'Typical water deficit in DKA about 100 mL/kg: near 6 L for her', 'Skin warm and flushed is possible even without infection'],
        now: ['Tongue like paper, refill 4 s', 'Tongue moist at the edges, refill 3 s', 'Moist, refill 2 s'] },
      { id: 'belly', x: 480, y: 170, ax: 380, ay: 262, icon: 'gi', title: 'Belly pain + vomiting', short: 'Belly',
        look: ['Diffuse pain, nausea, slow gut: tracks with the acidosis', 'Drowsy + vomiting = aspiration risk: head up, suction ready, NPO', 'Pain that stays after the acid clears: imaging, lipase'],
        now: ['Diffuse pain 7/10, no guarding', 'Pain 3/10, nausea better', 'None, asking for food'] },
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['Alert → drowsy → stupor tracks severity', 'Getting <b>worse</b> while the labs get better: think cerebral edema or low glucose', 'GCS every hour'],
        now: ['Drowsy, answers when called', 'Awake, oriented', 'Fully alert'] },
      { id: 'ecg', x: 560, y: 52, icon: 'pulse', title: 'ECG', short: 'ECG',
        look: ['High K⁺: tall, narrow T waves', 'Low K⁺: flat T, U wave, PVCs', 'Also looks for the trigger: a silent MI'],
        now: ['Sinus tach, T waves a little tall (K⁺ 5.4)', 'Flatter T waves, a small U wave (K⁺ 3.4)', 'Normal sinus rhythm'] },
      { id: 'urine', x: 560, y: 250, icon: 'kidney', title: 'Urine', short: 'Urine',
        look: ['Pouring out early (sugar drags water), then falling as she dries up', 'Confirm urine output before giving K⁺', 'Dipsticks miss BOHB: use a <b>blood</b> ketone'],
        now: ['Large volumes at home; now 20 mL/h. Ketones 3+', '45 mL/h', '60 mL/h'] }
    ]
  };

  /* ---------- 3) what went wrong ---------- */
  D.pathway = {
    intro: 'Follow the numbers on the picture. Left side makes <b>acid</b>. Right side loses <b>water and potassium</b>.',
    steps: [
      { label: 'No insulin', title: 'The key is missing', text: 'Without insulin, cells can\'t take in glucose. Stress hormones (glucagon, cortisol, catecholamines) rise and make everything worse.', see: 'Missed doses, new type 1 diabetes, a pump that failed, or an illness that outruns the usual dose.', num: 'Ms. A: no insulin for 2 days' },
      { label: 'Glucose locked out', title: 'Sugar piles up in the blood', text: 'The blood is full of fuel the cells can\'t use, and the liver makes even more. K⁺ drifts <b>out</b> of the cells.', see: 'High glucose, hunger turning to nausea, weakness, a falsely comforting K⁺.', num: 'Ms. A: glucose 486, K⁺ 5.4' },
      { label: 'Fat breaks down', title: 'The body burns fat instead', text: 'With no insulin to stop it, fat tissue pours fatty acids into the blood.', see: 'Weight loss in new type 1 diabetes.' },
      { label: 'Ketones = acid', title: 'The liver turns fat into ketones', text: 'The main one is <b>beta-hydroxybutyrate (BOHB)</b>. Ketones are acids: they use up bicarbonate and open the anion gap.', see: 'Belly pain, vomiting, fruity breath.', num: 'Ms. A: BOHB 6.8, HCO₃⁻ 6, gap 28' },
      { label: 'Lungs fight back', title: 'Kussmaul breathing', text: 'The lungs blow off CO₂ to lift the pH. It is compensation: <b>don\'t sedate it</b>, and avoid intubation unless she truly fails.', see: 'RR 32, deep, SpO₂ 98% on room air.', num: 'Ms. A: PaCO₂ 19, pH 7.12' },
      { label: 'Water + K⁺ lost', title: 'Osmotic diuresis', text: 'Glucose spills into the urine and drags water, Na⁺ and K⁺ with it. Vomiting adds more. Now she is dry <b>and</b> short of K⁺.', see: 'Thirst, polyuria, tachycardia, low BP, then little urine.', num: 'Ms. A: HR 124, BP 92/54' }
    ],
    fixes: [
      { id: 'fluid', label: 'Fluids', icon: 'drop', title: 'Fluids refill the tank.', text: 'Kidneys wake up and clear glucose, stress hormones fall. But <b>fluids alone don\'t stop the ketones</b>.' },
      { id: 'insulin', label: 'Insulin', icon: 'syringe', title: 'Insulin shuts the fat tap.', text: 'Ketones stop, and cells take in glucose. K⁺ also rushes <b>back into the cells</b>, so the blood level drops fast.' },
      { id: 'k', label: 'Potassium', icon: 'bolt', title: 'Potassium keeps the heart safe.', text: 'Replace it as insulin drives it into the cells. Aim for 4–5 mEq/L.' }
    ]
  };

  /* ---------- 4) the numbers ---------- */
  D.glabs = {
    intro: 'The gap is the hidden acid: the space left when chloride and bicarbonate don\'t add up to sodium.',
    start: { na: 130, cl: 96, hco3: 6, glu: 486 },
    presets: [
      { label: 'Ms. A, arrival', vals: { na: 130, cl: 96, hco3: 6, glu: 486 }, say: '<b>Gap 28:</b> lots of ketone acid. The low Na⁺ is mostly dilution by glucose.' },
      { label: 'Ms. A, 6 h', vals: { na: 137, cl: 110, hco3: 12, glu: 232 }, say: '<b>Glucose looks fine, gap still 15.</b> She still needs insulin.' },
      { label: 'Glucose 164, SGLT2', vals: { na: 138, cl: 104, hco3: 8, glu: 164 }, say: '<b>Near-normal glucose, gap 26.</b> The gap catches what the glucometer misses.' },
      { label: 'After liters of saline', vals: { na: 140, cl: 116, hco3: 15, glu: 185 }, say: '<b>Gap 9 but HCO₃⁻ 15:</b> ketones probably gone (confirm with BOHB), too much chloride. Saline acidosis, usually harmless, slow to clear.' }
    ],
    note: 'Low albumin hides a gap: add about 2.5 for every 1 g/dL below 4. Corrected Na⁺ uses 1.6 per 100 mg/dL of glucose above 100 (some use 2.4). Labs that include K⁺ in the gap use a higher normal range.'
  };
  D.dx = {
    title: 'Is it DKA? D + K + A',
    intro: 'Turn on what the patient has. DKA needs all three letters (2024 criteria).',
    items: [
      { id: 'd', label: 'D: diabetes', sub: 'glucose ≥ 200 mg/dL or known diabetes', icon: 'drop' },
      { id: 'k', label: 'K: ketones', sub: 'blood BOHB ≥ 3.0 mmol/L, or urine ketones 2+ or more', icon: 'flask' },
      { id: 'a', label: 'A: acid', sub: 'pH < 7.3 and/or HCO₃⁻ < 18', icon: 'ph' },
      { id: 's', label: 'Severe', sub: 'pH < 7.0, HCO₃⁻ < 10, BOHB > 6, or stupor', icon: 'warn' }
    ],
    results: [
      { need: ['d', 'k', 'a', 's'], label: 'Severe DKA', sev: 'critical', text: '<b>ICU.</b> IV insulin drip, hourly glucose, K⁺ every 2–4 h. Ms. A is here: HCO₃⁻ 6 and BOHB 6.8, even though her pH is 7.12.' },
      { need: ['d', 'k', 'a'], label: 'DKA', sev: 'severe', text: 'Mild: pH 7.25–7.30 or HCO₃⁻ 15–18, alert. Moderate: pH 7.0–7.25 or HCO₃⁻ 10 to 15. Uncomplicated mild or moderate cases may get SC rapid-acting insulin outside the ICU.' }
    ],
    none: { label: 'Not DKA yet', sev: 'info', text: 'A letter is missing. High glucose without ketones: think HHS. Ketones and acid without diabetes: starvation or alcohol.' },
    tiers: ['Not DKA yet', 'DKA', 'Severe DKA'],
    presets: [{ label: 'Ms. A', on: ['d', 'k', 'a', 's'] }, { label: 'SGLT2, glucose 164', on: ['d', 'k', 'a', 's'] }, { label: 'HHS: glucose 972, BOHB 0.9', on: ['d'] }]
  };

  /* ---------- 5) potassium ---------- */
  D.ktrap = {
    intro: 'Watch the purple dots. Each move shows what the <b>lab</b> says and what the <b>body</b> still has.',
    states: [
      { id: 'norm', label: 'Healthy', sev: 'normal', serum: 4.2, cell: 24, blood: 4, body: 1, bodyLabel: 'Full', text: 'Almost all K⁺ (about 98%) lives <b>inside</b> the cells. The blood holds only a sliver.' },
      { id: 'dka', label: 'DKA arrival', sub: 'no insulin', sev: 'severe', serum: 5.4, cell: 13, blood: 7, body: 0.6, bodyLabel: 'Short by about 240 mEq', urine: true, text: 'No insulin and high osmolality push K⁺ <b>out</b> of the cells, then the kidneys and vomiting throw it away. The lab reads 5.4. <b>She is not high: she is empty.</b>' },
      { id: 'ins', label: 'Insulin, no K⁺', sub: '2 h later', sev: 'critical', serum: 3.4, cell: 16, blood: 2, body: 0.58, insulin: true, urine: true, bodyLabel: 'Still short', text: 'Insulin drives K⁺ <b>back into</b> the cells and fluids dilute it. 5.4 on arrival, 5.1 when insulin starts, 3.4 two hours later. Left alone: PVCs, weak breathing muscles, VF.' },
      { id: 'rep', label: 'Insulin + KCl', sub: 'the fix', sev: 'normal', serum: 4.2, cell: 21, blood: 4, body: 0.85, insulin: true, iv: true, bodyLabel: 'Refilling over days', text: 'KCl 20–30 mEq in each liter holds the blood level at 4–5 while the cells refill. Check Mg²⁺ too: low magnesium keeps K⁺ low.' }
    ],
    gate: {
      title: 'The K⁺ gate: may the insulin start?', intro: 'Slide the potassium, or tap a patient.', start: 5.4,
      presets: [{ label: 'Ms. A, arrival: 5.4', v: 5.4 }, { label: 'Ms. A, 3 h: 3.4', v: 3.4 }, { label: 'Ms. A, 4 h: 3.8', v: 3.8 }],
      bands: [
        { max: 3.5, sev: 'critical', ins: 'stop', k: 'give', label: 'Under 3.5: gate shut', text: '<b>Hold (or pause) insulin.</b> Give KCl 10 mEq/h (up to 20 by central line, per protocol) on a cardiac monitor until K⁺ is above 3.5. Keep the fluids going.' },
        { max: 5.05, sev: 'normal', ins: 'go', k: 'add', label: '3.5 to 5.0: gate open, bring potassium', text: 'Insulin 0.1 units/kg/h <b>and</b> KCl 20–30 mEq in each liter, if she is making urine. Keep K⁺ at 4–5.' },
        { sev: 'severe', ins: 'go', k: 'wait', label: 'Over 5.0: insulin alone, for now', text: 'Insulin will bring it down. <b>No KCl yet:</b> recheck in 2 hours and start it as soon as K⁺ is under 5.0. ECG changes? Treat as hyperkalemia.' }
      ],
      note: 'Cut-offs: 2024 consensus report. Older ADA (2009) teaching uses <b>3.3</b> instead of 3.5; many books and protocols still do. Body-store bars and dots are not to scale; the 240 mEq is 4 mEq/kg (usual range 3–6) for 60 kg. Some 2024 summaries list 10–20 mEq per liter. The report sets 3.5 for <b>starting</b> insulin; pausing a running drip below the cut-off is common protocol practice (some use 3.3). Call the provider and follow yours.'
    }
  };

  /* ---------- 6) fix it ---------- */
  D.fix = { steps: [
    { icon: 'drop', title: 'Fluids first', bullets: ['Isotonic crystalloid <b>500–1,000 mL/h for the first 2–4 h</b>', 'Balanced solution (LR, Plasma-Lyte) or 0.9% saline; balanced means less chloride acidosis', 'Then slow down by BP, urine output and Na⁺'], warn: 'Older adult, heart failure or dialysis: 250 mL boluses, listen to the lungs after each one.', more: 'DKA thickens the blood: expect clot prevention (low-molecular-weight heparin SC) per order.' },
    { icon: 'bolt', title: 'Check potassium', bullets: ['Under 3.5: <b>replace first, no insulin</b>', '3.5 to 5.0: KCl 20–30 mEq per liter with the insulin', 'Over 5.0: insulin, recheck in 2 h'], warn: 'KCl: always by pump. Usually ≤ 10 mEq/h peripheral, up to 20 mEq/h central with monitoring. <b>Do the sum:</b> mEq per liter × liters per hour. 20 mEq/L at 500 mL/h = 10 mEq/h; 30 mEq/L at 1 L/h = 30 mEq/h: too fast. Count every K⁺ source.' },
    { icon: 'syringe', title: 'Insulin drip', bullets: ['Regular insulin <b>0.1 units/kg/h</b>: 6 units/h for 60 kg', 'Glucose every hour; aim for a fall of about 50–75 mg/dL per hour', 'No fall? Check the line, the pump and the bag before raising the rate'], more: 'A bolus (0.1 units/kg) is only needed when the drip will be delayed. Prime and waste about 20 mL so insulin coats the tubing. Uncomplicated mild or moderate DKA can be treated with SC rapid-acting insulin.' },
    { icon: 'cube', title: 'Glucose < 250: add dextrose', bullets: ['Add <b>D5–D10</b> to the fluids', 'Halve the insulin: <b>0.05 units/kg/h</b>', 'Hold glucose near 200 until the ketones clear'], warn: 'Don\'t stop the insulin because the glucose looks good: the acid is still there.', more: 'Older ADA (2009) teaching added dextrose at 200 in DKA. The 2024 report uses 250.' },
    { icon: 'block', title: 'Rarely: bicarb, phosphate', bullets: ['Bicarbonate only if <b>pH &lt; 7.0</b> (older books: 6.9)', 'Phosphate only if low <b>with</b> weakness, breathing or heart trouble', 'Routine use of either: no benefit'], more: 'Bicarbonate can lower K⁺, slow ketone clearance and add to brain swelling. Phosphate can drop calcium.' },
    { icon: 'search', title: 'Treat the trigger', bullets: ['Infection, missed insulin, MI, pancreatitis, drugs', 'Cultures, 12-lead, lipase, pregnancy test as the story suggests', 'WBC is often high from DKA itself. Fever is not: look for infection'] },
    { icon: 'clock', title: 'Resolved? Overlap', bullets: ['<b>BOHB &lt; 0.6</b> plus <b>pH ≥ 7.3 or HCO₃⁻ ≥ 18</b>', 'Give SC basal insulin, then keep the drip running <b>1–2 more hours</b>', 'Eating: add mealtime insulin'], warn: 'IV insulin is gone in minutes. No overlap = ketones back by the next shift.', more: 'Older protocols call it resolved when the anion gap is ≤ 12. The 2024 report prefers blood ketones, because saline can leave a low HCO₃⁻ after the ketones are gone. No ketone meter? The gap is the fallback.' }
  ] };
  D.course = {
    title: 'Ms. A: tap an hour',
    intro: '<b>Close the gap, not the glucose.</b> Which line gets back to normal first, and which one last?',
    labels: ['0 h', '1 h', '3 h', '4 h', '6 h', '8 h', '10 h', '12 h'], start: 4,
    series: [
      { key: 'glu', label: 'Glucose', unit: 'mg/dL', color: '#c77700', type: 'bar', max: 520, vals: [486, 440, 340, 335, 232, 205, 195, 190] },
      { key: 'gap', label: 'Gap', unit: 'mEq/L', color: '#d32f2f', type: 'line', max: 32, vals: [28, 26, 19, 20, 15, 13, 11, 9] },
      { key: 'bohb', label: 'BOHB', unit: 'mmol/L', color: '#2b8a3e', type: 'line', max: 9, vals: [6.8, 6.5, 5.0, 5.1, 3.0, 1.8, 0.9, 0.5] },
      { key: 'k', label: 'K⁺', unit: 'mEq/L', color: '#7048e8', type: 'line', max: 8, vals: [5.4, 5.1, 3.4, 3.8, 3.9, 4.1, 4.2, 4.2] }
    ],
    marks: [
      { i: 1, sev: 'moderate', title: 'Insulin on.', text: '1 L is in and K⁺ is 5.1: start 6 units/h, no KCl yet, recheck in 2 h.' },
      { i: 2, sev: 'critical', title: 'K⁺ 3.4.', text: 'Insulin paused, KCl running, fluids continue. Notice the gap stall while the insulin is off.' },
      { i: 4, sev: 'severe', title: 'Glucose 232, gap 15.', text: '<b>The trap.</b> Add D5, cut insulin to 3 units/h. Stopping it here brings the ketones back.' },
      { i: 7, sev: 'normal', title: 'Resolved.', text: 'BOHB 0.5, pH 7.33, HCO₃⁻ 18. Basal insulin now, drip off at 14 h.' }
    ],
    note: 'Fictional course. Each line has its own scale.'
  };

  /* ---------- 7) cards ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'fluid',
    groups: [{ id: 'fluid', label: 'Fluids' }, { id: 'insulin', label: 'Insulin' }, { id: 'lyte', label: 'Electrolytes' }],
    items: [
      { id: 'iso', group: 'fluid', name: 'Isotonic crystalloid', icon: 'drop', tag: 'first', dose: 'LR, Plasma-Lyte or 0.9% saline: 500–1,000 mL/h for 2–4 h',
        give: ['Before insulin: restores BP and kidney flow', 'Balanced fluids cleared DKA sooner than saline in a trial subgroup'],
        hold: ['Crackles, new O₂ need: slow down', 'Older adult, heart failure, dialysis: 250 mL at a time', 'Much saline: chloride acidosis'] },
      { id: 'dex', group: 'fluid', name: 'Dextrose 5–10%', icon: 'cube', tag: 'glucose < 250', dose: 'Added to the running fluids; titrate to glucose about 200',
        give: ['So insulin can keep running until ketones clear', '<b>Euglycemic DKA:</b> from the start'],
        hold: ['Not a reason to stop insulin', 'Glucose climbing: check the insulin line first', 'D10 or stronger: watch the vein'] },
      { id: 'reg', group: 'insulin', name: 'Regular insulin IV', icon: 'syringe', tag: 'high alert', dose: '0.1 units/kg/h; 0.05 units/kg/h once glucose < 250',
        give: ['After fluids start <b>and</b> K⁺ is 3.5 or more', 'Own line, pump, two-nurse check', 'Glucose every hour'],
        hold: ['<b>K⁺ &lt; 3.5</b>', 'Glucose &lt; 70: treat, then restart lower with more dextrose', 'Never stop just because glucose is normal'] },
      { id: 'basal', group: 'insulin', name: 'Basal insulin SC', icon: 'clock', tag: 'the overlap', dose: 'Glargine, detemir or degludec: home dose, or per protocol',
        give: ['<b>1–2 h before</b> the drip stops', 'Type 1: basal every day, even NPO', 'Some units give a low dose early, with the drip'],
        hold: ['Not a substitute for the drip while acidotic', 'Kidney failure: lower dose, watch for lows'] },
      { id: 'kcl', group: 'lyte', name: 'Potassium chloride', icon: 'bolt', tag: 'high alert', dose: '20–30 mEq per liter for K⁺ 3.5–5.0; if < 3.5, 10 mEq/h (up to 20 central, per protocol)',
        give: ['Goal K⁺ 4–5', 'By pump; ≤ 10 mEq/h peripheral, up to 20 central, <b>all bags added together</b>', 'Check and replace Mg²⁺'],
        hold: ['K⁺ &gt; 5.0', 'No urine: ask first', '<b>Never IV push</b>', 'Burning at the site'] },
      { id: 'bic', group: 'lyte', name: 'Sodium bicarbonate', icon: 'flask', tag: 'pH < 7.0 only', dose: '100 mmol in 400 mL sterile water; repeat every 2 h until pH > 7.0',
        give: ['Only for <b>pH &lt; 7.0</b>', 'Or life-threatening hyperkalemia'],
        hold: ['pH 7.0 or higher: no benefit', 'Drops K⁺ further: check it first', 'Not in the same line as calcium'] },
      { id: 'phos', group: 'lyte', name: 'Phosphate', icon: 'flask', tag: 'not routine', dose: 'Potassium phosphate 20–30 mmol added to fluids, when needed',
        give: ['Low phosphate <b>plus</b> muscle, breathing or heart weakness'],
        hold: ['Low number, no symptoms: usually watch', 'Can cause <b>low calcium</b>', 'Kidney failure', 'Count its K⁺ in the total'] }
    ]
  };

  /* ---------- 8) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now', all: 'All' },
    items: [
      { icon: 'bolt', label: 'Hypokalemia', when: 'first hours of insulin', sev: 'critical', signs: ['K⁺ &lt; 3.5; flat T, U wave, PVCs', 'Weak legs, shallow breathing'], do: ['<b>Pause insulin</b> per protocol, KCl by pump, Mg²⁺', 'Monitor on, recheck in 1–2 h, call the provider'] },
      { icon: 'drop', label: 'Hypoglycemia', when: 'dextrose forgotten', sev: 'severe', signs: ['Glucose &lt; 70; sweaty, shaky, confused', 'Hourly check missed'], do: ['D50W 25 g IV per protocol, recheck in 15 min', 'Lower the rate and raise the dextrose; <b>don\'t leave insulin off</b>'] },
      { icon: 'brain', label: 'Cerebral edema', when: 'rare in adults (< 0.1%)', sev: 'critical', signs: ['New headache, vomiting, drowsier as labs improve', 'Pupils change, bradycardia with high BP'], do: ['Head up, call now, airway ready', '<b>Mannitol or hypertonic saline</b> per order, before the CT', 'Slow the fluids'] },
      { icon: 'lungs', label: 'Fluid overload', when: 'liters in', sev: 'severe', signs: ['Crackles, rising O₂ need, S3', 'Heart failure, kidney failure, older adult'], do: ['Slow or stop the bolus, sit up', 'Oxygen, call; reassess volume'] },
      { icon: 'refresh', label: 'The gap reopens', when: 'drip off too soon', sev: 'severe', signs: ['HCO₃⁻ falls, BOHB and gap rise', 'Nausea and deep breathing come back'], do: ['Check: was basal insulin given 1–2 h before?', '<b>Restart the drip</b>, recheck the trigger'] },
      { icon: 'search', label: 'Euglycemic DKA', when: 'SGLT2 inhibitor (-gliflozin)', sev: 'critical', signs: ['Glucose &lt; 200, yet nausea, deep breathing, gap high', 'Surgery, fasting, low-carb diet, cut insulin, pregnancy'], do: ['<b>Send BOHB + gas</b>: don\'t trust the glucose', 'Stop the drug; dextrose <b>with</b> insulin from the start'] }
    ]
  };

  /* ---------- 9) guided simulator ----------
   * Deterministic teaching model; every lab set is taken from the tables in the header. */
  function n(x) { return Math.round(x); }
  function now(s) { return 'HR ' + n(s.hr) + ', BP ' + n(s.sbp) + '/' + n(s.dbp) + ', RR ' + n(s.rr); }
  function labs(s) { return 'glucose ' + n(s.glu) + ', K⁺ ' + s.k.toFixed(1) + ', gap ' + gapOf(s); }
  function gapOf(s) { return s.na - s.cl - s.hco3; }
  function set(s, o) { for (var k in o) s[k] = o[k]; }
  var WRONG_A = {
    bicarb: 'Her pH is above 7.0: bicarbonate brings no benefit and pushes K⁺ lower.',
    stopins: 'Insulin is the only thing that stops ketones. Never stop it for the glucose.',
    rate: 'The rate is not the problem. More insulin now only brings low K⁺ and low glucose faster.',
    sedate: 'She is not anxious: deep breathing is keeping her alive. Sedation would drop her pH.'
  };
  var STEPS_A = [
    { id: 'fluid', label: 'Fluids', accept: ['fluid'], ok: ['assess'], cue: function (s) { return 'Ms. A, 24, 60 kg. Drowsy, breathing deep and fast. ' + now(s) + '. Fingerstick 486. Labs are on the way.'; }, ask: 'What goes first?',
      why: '<b>1 L of balanced crystalloid over the first hour.</b> BP and kidney flow come first, and it buys time for the K⁺ result.',
      wrong: { ins: 'Not yet: she is empty and you don\'t know her K⁺. Insulin first can drop both.', kadd: 'K⁺ is not back, and she has barely made urine.', d5: 'Glucose is 486. Dextrose comes when it falls under 250.', basal: 'Too slow, and poorly absorbed in shock.' } },
    { id: 'gate', label: 'K⁺ gate', accept: ['chk'], ok: ['assess'], cue: function (s) { return 'After 1 L: ' + now(s) + '. The insulin bag arrives from pharmacy.'; }, ask: 'Before you hang it?',
      why: '<b>K⁺ 5.1, urine 40 mL/h.</b> Over 5.0: the insulin gate is open, no KCl yet.',
      wrong: { ins: 'Almost. What one result must you see first?', kadd: 'You need the number before you add any.', d5: 'Not at this glucose.', basal: 'Some units continue home basal early, but it never replaces the drip. What must you know before insulin?', fluid: 'Fluids are already running. What are you missing?' } },
    { id: 'ins', label: 'Insulin', accept: ['ins'], ok: ['assess'], cue: function (s) { return 'K⁺ 5.1, gap 26, glucose 440. Fluids at 500 mL/h.'; }, ask: 'Next?',
      why: '<b>Regular insulin 0.1 × 60 = 6 units/h.</b> Glucose every hour, K⁺ in 2 hours.',
      wrong: { kadd: 'Over 5.0: wait. Recheck in 2 h and start as soon as it is under 5.0.', basal: 'Some units continue home basal alongside the drip. It can\'t replace the drip in severe DKA.', d5: 'Not until glucose is under 250.', pause: 'K⁺ is safe. Waiting lets the acid build.', fluid: 'Fluids are running. They don\'t stop ketones.' } },
    { id: 'low', label: 'K⁺ 3.4', all: ['pause', 'kadd'], ok: ['assess', 'fluid'], cue: function (s) { return '2 h of insulin: ' + labs(s) + '. Flat T waves, one PVC. Legs feel heavy. A central line is in.'; }, ask: 'Two actions. What do you do?',
      why: { pause: '<b>Insulin paused per protocol, provider called:</b> every unit pushes more K⁺ into the cells. Restart as soon as K⁺ is over 3.5.', kadd: '<b>KCl 20 mEq/h, only because it is a central line</b> and she is on the monitor (peripheral: 10 mEq/h). Mg²⁺ sent.' }, okWhy: { fluid: 'Good: fluids keep running. Now the K⁺.' },
      wrong: { d5: 'Glucose is 340: not yet.', basal: 'Adds insulin while K⁺ is low.', ins: 'More insulin at K⁺ 3.4 risks VF.' } },
    { id: 'back', label: 'Resume', accept: ['ins'], ok: ['assess'], cue: function (s) { return '1 h later: ' + labs(s) + '. The gap has stopped falling. KCl 20–30 mEq is now in each liter.'; }, ask: 'And the insulin?',
      why: '<b>Back to 6 units/h</b> with KCl in every liter. K⁺ is over 3.5, and the ketones need insulin.',
      wrong: { pause: 'K⁺ is 3.8: the gate is open. Ketones are building.', d5: 'Glucose is 335: not yet.', basal: 'Basal alone is too slow. The drip must go back on.', kadd: 'KCl is already in the fluids.', fluid: 'Running. What is missing?' } },
    { id: 'dex', label: 'Dextrose', all: ['d5', 'half'], ok: ['assess'], cue: function (s) { return '6 h: ' + labs(s) + ', HCO₃⁻ 12, BOHB 3.0. She feels better.'; }, ask: 'Glucose is under 250. Two changes?',
      why: { d5: '<b>D5 in the fluids:</b> sugar for the insulin to work with.', half: '<b>0.05 × 60 = 3 units/h.</b> Slower, but never off until the ketones clear.' },
      wrong: { stopins: '<b>The classic mistake.</b> Glucose 232, but the gap is 15 and BOHB 3.0: stop now and DKA returns.', pause: 'K⁺ is 3.9: no reason to pause. The gap is still open.', basal: 'It may be ordered early, but it does not fix this: the glucose is under 250.', kadd: 'KCl is already in the fluids.' } },
    { id: 'basal', label: 'Basal', accept: ['basal'], ok: ['assess'], cue: function (s) { return '12 h: pH 7.33, HCO₃⁻ 18, BOHB 0.5, ' + labs(s) + '. Hungry.'; }, ask: 'She meets the criteria. What next?',
      why: '<b>Her home glargine, SC, now.</b> It needs time to start working.',
      wrong: { stopins: 'Not yet: IV insulin is gone in minutes and nothing has replaced it.', pause: 'Same as stopping: no insulin on board.', d5: 'Already running; she can eat soon.', half: 'Already at 3 units/h.' } },
    { id: 'over', label: 'Overlap', accept: ['overlap'], ok: ['assess'], cue: function () { return 'Glargine given at 12:00. The tray is here, with mealtime insulin ordered.'; }, ask: 'When does the drip come off?',
      why: '<b>After 1–2 hours of overlap.</b> Gap still 9 at the next check. Then teach the sick-day rules.',
      wrong: { stopins: 'Too soon: glargine has not started to work.', ins: 'She is resolved. No need to go back up.' } }
  ];
  var WRONG_B = {
    ins: 'Insulin alone at this glucose: he will go low before the ketones clear.',
    wait250: 'It may never reach 250: the drug keeps spilling glucose into the urine. The acid can\'t wait.',
    ondans: 'It treats the nausea, not the reason for it. Gap 26 needs an answer.',
    restart: 'Not now: the drug caused this. Restarting is a specialist decision, often never.',
    bicarb: 'His pH is above 7.0: no benefit.'
  };
  var STEPS_B = [
    { id: 'find', label: 'Find it', accept: ['bohb'], ok: ['assess', 'stopgl'], okWhy: { stopgl: 'Yes, hold it now. Then prove what this acid is.' }, cue: function (s) { return 'Mr. J, 58, 90 kg, type 2 diabetes on empagliflozin. Day 2 after bowel surgery, barely eating, nauseated. ' + now(s) + '. Glucose 164, HCO₃⁻ 8, gap 26, lactate 1.4.'; }, ask: 'What do you ask for?',
      why: '<b>BOHB 6.1, pH 7.18, PaCO₂ 22.</b> Euglycemic DKA: the glucose hid it.',
      wrong: { fluidd: 'He will need it. First send the BOHB and gas: it takes a minute.', combo: 'First confirm the diagnosis.', d10: 'First find out why the gap is 26.', basal: 'First find out why the gap is 26.' } },
    { id: 'stop', label: 'Stop + refill', all: function (s) { return s.gl ? ['stopgl', 'fluidd'] : ['fluidd']; }, ok: ['assess', 'stopgl'], okWhy: { stopgl: 'Already held. Now his volume.' }, cue: function (s) { return 'Euglycemic DKA. K⁺ 4.4. The evening empagliflozin ' + (s.gl ? 'is due.' : 'is on hold.'); }, ask: 'What does he need now?',
      why: { stopgl: '<b>Empagliflozin held</b> and flagged on the chart. Its effect can last for days.', fluidd: '<b>Balanced crystalloid bolus, plus dextrose on its own pump.</b> His glucose is already under 200, so dextrose starts now and insulin follows right away. Don\'t bolus the dextrose bag.' },
      wrong: { combo: 'Next step. First the cause and the volume.', d10: 'Not yet: crystalloid for his volume first, with D5 on its own pump.', basal: 'Too slow for an acid this deep.' } },
    { id: 'combo', label: 'Insulin + sugar', accept: ['combo'], ok: ['assess'], cue: function (s) { return 'Fluids running. ' + now(s) + '. ' + labs(s) + '.'; }, ask: 'Glucose is 160. What about insulin?',
      why: '<b>Insulin drip with dextrose and KCl together.</b> Insulin stops the ketones, dextrose keeps him safe, KCl holds the K⁺.',
      wrong: { basal: 'Too slow for a pH of 7.18.', d10: 'Sugar alone won\'t stop ketones without insulin.' } },
    { id: 'more', label: 'Glucose 118', accept: ['d10'], ok: ['assess'], cue: function (s) { return '4 h: ' + labs(s) + ', BOHB 3.8, pH 7.29.'; }, ask: 'Glucose is falling. What do you change?',
      why: '<b>More dextrose (D10) so the insulin can keep running.</b> The gap is still 19. Some protocols also drop to 0.05 units/kg/h under 250: follow yours, but don\'t stop it.',
      wrong: { stopins: 'The gap is 19: stop insulin and the ketones climb again. Feed the insulin instead.', basal: 'It does not fix a falling glucose. What does?', combo: 'Already running.' } },
    { id: 'done', label: 'Overlap', accept: ['basal'], ok: ['assess'], cue: function (s) { return '14 h: ' + labs(s) + ', BOHB 0.5, pH 7.35. He is eating.'; }, ask: 'Ready to come off the drip?',
      why: '<b>Basal insulin SC, drip off 1–2 h later.</b> Keep checking BOHB: ketones can come back while the drug lingers.',
      wrong: { stopins: 'Nothing is on board yet. What goes in first?', d10: 'He is eating and at 152.', combo: 'He has cleared it.' } },
    { id: 'teach', label: 'Teach', accept: ['teach'], ok: ['assess'], cue: function () { return 'Day 4, going home. "My sugar was fine. How would I know?"'; }, ask: 'What does he need most?',
      why: '<b>Sick-day rule:</b> not eating, vomiting or having surgery = stop the -gliflozin and check ketones even if the sugar is normal. FDA: stop 3 days before surgery (ertugliflozin 4).',
      wrong: { basal: 'Already done.', combo: 'He is well now.', d10: 'He is well now.' } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: [X_GLU, X_K, X_GAP], title: 'DKA simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'DKA simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Ms. A', sub: 'glucose 486', bag: 'LR', start: 'Ms. A, 24, type 1 diabetes, vomiting for 2 days, no insulin.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (s) { return '<b>' + now(s) + ', ' + labs(s) + '.</b> <b>Take-home:</b> fluids, then K⁺, then insulin. Pause insulin under 3.5. Dextrose under 250, never stop for the glucose. Basal insulin 1–2 h before the drip ends.'; } },
      { id: 'b', label: 'Mr. J', sub: 'glucose 164', bag: 'LR+D5', start: 'Mr. J, 58, day 2 after bowel surgery, nauseated. Glucose 164.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (s) { return '<b>' + now(s) + ', ' + labs(s) + '.</b> <b>Take-home:</b> a sick patient on a -gliflozin with a high gap has DKA until BOHB says no. Stop the drug, dextrose and insulin together, treat until the ketones clear.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Reassess patient + monitor', short: 'reassess', icon: 'steth', kind: 'test' },
      { id: 'fluid', label: 'Balanced crystalloid 1 L', short: 'fluids', icon: 'drop', kind: 'fluid', only: ['a'] },
      { id: 'chk', label: 'Look up K⁺ + urine output', short: 'check K⁺', icon: 'search', kind: 'test', only: ['a'] },
      { id: 'ins', label: 'Insulin drip 0.1 units/kg/h', short: 'insulin', icon: 'syringe', kind: 'blood' },
      { id: 'kadd', label: 'KCl infusion by pump', short: 'KCl', icon: 'bolt', kind: 'blood', only: ['a'] },
      { id: 'pause', label: 'Pause the insulin for now', short: 'pause insulin', icon: 'clock', kind: 'blood', only: ['a'] },
      { id: 'd5', label: 'Add D5 to the fluids', short: 'D5', icon: 'cube', kind: 'fluid', only: ['a'] },
      { id: 'half', label: 'Insulin to 0.05 units/kg/h', short: 'halve insulin', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'rate', label: 'Insulin to 0.2 units/kg/h', short: 'double insulin', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'sedate', label: 'Lorazepam for the breathing', short: 'lorazepam', icon: 'brain', kind: 'blood', only: ['a'] },
      { id: 'bohb', label: 'BOHB + blood gas', short: 'BOHB + gas', icon: 'flask', kind: 'test', only: ['b'] },
      { id: 'ondans', label: 'Ondansetron, recheck at noon', short: 'ondansetron', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'stopgl', label: 'Hold the empagliflozin', short: 'hold SGLT2i', icon: 'block', kind: 'test', only: ['b'] },
      { id: 'fluidd', label: 'Crystalloid bolus + D5 by pump', short: 'fluids + D5', icon: 'drop', kind: 'fluid', only: ['b'] },
      { id: 'combo', label: 'Insulin + dextrose + KCl', short: 'insulin + dextrose', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'wait250', label: 'Wait for glucose over 250', short: 'wait', icon: 'clock', kind: 'test', only: ['b'] },
      { id: 'd10', label: 'Change D5 to D10', short: 'D10', icon: 'cube', kind: 'fluid', only: ['b'] },
      { id: 'bicarb', label: 'Bicarbonate infusion', short: 'bicarbonate', icon: 'flask', kind: 'blood' },
      { id: 'stopins', label: 'Stop the insulin drip', short: 'stop insulin', icon: 'x', kind: 'blood' },
      { id: 'basal', label: 'Basal insulin SC', short: 'basal insulin', icon: 'syringe', kind: 'blood' },
      { id: 'overlap', label: 'Drip off in 1\u2060–\u20602\u00a0h', short: 'overlap', icon: 'clock', kind: 'test', only: ['a'] },
      { id: 'restart', label: 'Give the empagliflozin', short: 'SGLT2i', icon: 'gauge', kind: 'blood', only: ['b'] },
      { id: 'teach', label: 'Teach sick-day rules', short: 'teach', icon: 'user', kind: 'test', only: ['b'] }
    ],
    init: function (sc) {
      var s = sc.id === 'a' ? { scn: 'a', hr: 124, sbp: 92, dbp: 54, spo2: 98, rr: 32, glu: 486, na: 130, cl: 96, hco3: 6, bohb: 6.8, k: 5.4, ph: 7.12 } :
        { scn: 'b', hr: 112, sbp: 106, dbp: 64, spo2: 97, rr: 28, glu: 164, na: 138, cl: 104, hco3: 8, bohb: null, k: 4.4, ph: null };
      set(s, { t: 0, fl: 0, ins: 0, kcl: false, dex: false, harm: false, basal: false, rep: false, over: false, seen: false, gl: true });
      return s;
    },
    act: function (s, id) {
      var m = '', v = 'info', a = s.scn === 'a';
      if (id === 'assess') { s.t += 2; m = 'Reassessed: ' + now(s) + '; ' + (a && !s.seen && !s.ins ? 'fingerstick ' + n(s.glu) : labs(s)) + '.'; }
      else if (id === 'fluid') { s.t += 60; s.fl += 1000; if (s.fl === 1000) set(s, { hr: 112, sbp: 102, dbp: 60, rr: 30, glu: 440, na: 131, cl: 99, hco3: 6, bohb: 6.5, k: 5.1 }); m = '1 L in: ' + now(s) + '. Refill faster, 40 mL of urine.'; v = 'normal'; }
      else if (id === 'chk') { s.t += 2; s.seen = true; m = 'K⁺ <b>' + s.k.toFixed(1) + '</b>, urine 40 mL/h.'; }
      else if (id === 'ins' && a) {
        var blind = !s.seen; s.seen = true;
        if (s.k < 3.5) { s.harm = true; s.t += 30; s.k = 2.9; s.hr = 128; m = 'Insulin at K⁺ under 3.5: K⁺ now <b>2.9</b>, runs of PVCs.'; v = 'critical'; }
        else if (!s.rep) { s.t += 120; s.ins = 0.1; if (s.fl) { set(s, { hr: 106, sbp: 108, dbp: 66, rr: 26, glu: 340, na: 134, cl: 106, hco3: 9, bohb: 5.0, k: 3.4, ph: 7.23 }); m = '6 units/h for 2 h: ' + labs(s) + '. <b>K⁺ dropped by 1.7 in 2 h.</b>'; v = 'severe'; } else { s.harm = true; set(s, { sbp: 78, dbp: 44, hr: 134, glu: 380, k: 3.6, na: 132, cl: 99, hco3: 7 }); m = 'Insulin before fluids: water follows glucose into the cells. ' + now(s) + '. <b>Pressure falls.</b>'; v = 'critical'; } }
        else { s.t += 120; s.ins = 0.1; if (s.glu > 250) set(s, { hr: 96, sbp: 112, dbp: 68, rr: 22, glu: 232, na: 137, cl: 110, hco3: 12, bohb: 3.0, k: 3.9, ph: 7.29 }); m = '6 units/h again, KCl in every liter. 2 h later: ' + labs(s) + '.'; v = 'normal'; }
        if (blind) { s.harm = true; m += ' <b>You never looked at the K⁺ first.</b>'; v = 'critical'; }
      } else if (id === 'ins') { s.t += 60; s.harm = true; s.ins = 0.1; s.glu = 62; s.k = 3.6; s.hr = 118; m = 'Insulin without sugar: glucose <b>62</b>, sweaty, shaky.'; v = 'critical'; }
      else if (id === 'kadd') {
        s.t += 5;
        if (s.k > 5) { s.harm = true; s.k += 0.7; m = 'KCl at a K⁺ over 5.0: now ' + s.k.toFixed(1) + ', T waves taller.'; v = 'critical'; }
        else { s.kcl = true; m = 'KCl 20 mEq/h by pump, central line, on the monitor.'; v = 'normal'; if (s.ins === 0) rep(s); }
      } else if (id === 'pause') { s.t += 5; s.ins = 0; m = 'Insulin paused. Fluids continue.'; v = 'info'; if (s.kcl && s.k < 3.5) rep(s); }
      else if (id === 'd5') { s.t += 5; s.dex = true; if (s.glu > 250) { s.glu += 60; m = 'Dextrose at a high glucose: now ' + n(s.glu) + '.'; v = 'moderate'; } else { m = 'D5 in the fluids at 200 mL/h.'; v = 'normal'; clear(s); } }
      else if (id === 'half' && s.k < 3.5) { s.t += 30; s.harm = true; s.ins = 0.05; s.k = 2.9; s.hr = 128; m = 'Insulin at K⁺ under 3.5, even at half rate: K⁺ now <b>2.9</b>, runs of PVCs.'; v = 'critical'; }
      else if (id === 'half') { s.t += 5; s.ins = 0.05; m = 'Insulin 3 units/h.'; v = 'normal'; if (s.glu > 250) { m += ' Glucose is still high: this only slows ketone clearance.'; v = 'moderate'; } else clear(s); }
      else if (id === 'rate') { s.t += 60; s.harm = true; s.k = Math.max(2.6, s.k - 0.9); s.glu = Math.max(58, s.glu - 170); m = '12 units/h: ' + labs(s) + '. Too fast.'; v = 'critical'; }
      else if (id === 'sedate') { s.t += 20; s.harm = true; s.rr = 12; s.ph = 6.92; s.spo2 = 92; m = 'RR 12: CO₂ climbs, pH <b>6.92</b>. She stops answering.'; v = 'critical'; }
      else if (id === 'bohb' && s.bohb != null) { s.t += 10; m = 'BOHB <b>' + s.bohb.toFixed(1) + '</b>, gap ' + gapOf(s) + '.'; v = s.bohb < 0.6 ? 'normal' : 'severe'; }
      else if (id === 'bohb') { s.t += 10; s.bohb = 6.1; s.ph = 7.18; m = 'BOHB <b>6.1</b>, pH 7.18, PaCO₂ 22: euglycemic DKA.'; v = 'critical'; }
      else if (id === 'ondans') { s.t += 180; s.harm = true; s.hr = 122; s.rr = 34; s.hco3 = 5; s.cl = 105; m = 'Noon: less nausea, RR 34, HCO₃⁻ 5. <b>Three hours lost.</b>'; v = 'critical'; }
      else if (id === 'stopgl') { s.t += 2; s.gl = false; m = 'Empagliflozin held, provider and pharmacy told.'; v = 'normal'; }
      else if (id === 'fluidd') { s.t += 60; s.fl += 1000; s.dex = true; set(s, { hr: 104, sbp: 114, dbp: 68, glu: Math.min(s.glu, 160) }); m = '1 L crystalloid in, D5 by pump: ' + now(s) + ', glucose ' + n(s.glu) + '.'; v = 'normal'; }
      else if (id === 'combo') { s.t += 240; s.ins = 0.1; s.dex = true; s.kcl = true; if (s.bohb == null) s.bohb = 6.1; set(s, { hr: 96, sbp: 118, dbp: 70, rr: 22, glu: 118, na: 139, cl: 108, hco3: 12, bohb: 3.8, k: 4.0, ph: 7.29 }); m = '9 units/h with dextrose and KCl. 4 h later: ' + labs(s) + '.'; v = 'normal'; }
      else if (id === 'wait250') { s.t += 240; s.harm = true; s.hr = 120; s.rr = 34; s.hco3 = 5; s.cl = 106; m = '4 h later: glucose 158, HCO₃⁻ 5. <b>Worse.</b>'; v = 'critical'; }
      else if (id === 'd10') { s.t += 5; if (s.ins) { s.t += 595; set(s, { hr: 84, sbp: 122, dbp: 72, rr: 16, glu: 152, na: 140, cl: 112, hco3: 19, bohb: 0.5, k: 4.1, ph: 7.35 }); m = 'D10, insulin unchanged. 10 h later: ' + labs(s) + '.'; v = 'normal'; } else { s.glu += 40; m = 'Glucose ' + n(s.glu) + ', gap unchanged: ketones need insulin.'; v = 'moderate'; } }
      else if (id === 'bicarb') { s.t += 60; s.harm = true; s.k = Math.max(2.8, s.k - 0.5); m = 'Bicarbonate in: K⁺ falls to ' + s.k.toFixed(1) + '. No faster recovery.'; v = 'severe'; }
      else if (id === 'stopins') { s.t += 120; if ((s.bohb == null || s.bohb >= 0.6 || !s.basal)) { s.harm = true; s.hco3 = Math.max(4, s.hco3 - 4); s.bohb = (s.bohb || 6.1) + 2; s.glu += 70; m = 'Drip off. 2 h later: HCO₃⁻ ' + s.hco3 + ', gap ' + gapOf(s) + '. <b>Ketones are back.</b>'; v = 'critical'; } else m = 'Drip off.'; s.ins = 0; }
      else if (id === 'basal') { s.t += 5; s.basal = true; m = 'Basal insulin given SC.'; v = 'normal'; }
      else if (id === 'overlap') { s.t += 90; if (s.basal && s.bohb < 0.6) { s.over = true; s.ins = 0; m = 'Drip off 90 min after the glargine. Gap ' + gapOf(s) + ', glucose ' + n(s.glu) + '.'; v = 'normal'; } else { s.harm = true; m = s.basal ? 'Drip off before the ketones cleared (BOHB ' + s.bohb.toFixed(1) + '): the gap will reopen.' : 'Drip off with no basal insulin on board: the gap will reopen.'; v = 'critical'; } }
      else if (id === 'restart') { s.t += 5; s.harm = true; s.gl = true; m = 'Empagliflozin given: more ketones, more water lost.'; v = 'critical'; }
      else if (id === 'teach') { s.t += 20; m = 'He teaches it back: "Sick or fasting: stop the pill, check ketones, call."'; v = 'normal'; }
      return { text: m, sev: v };
      function rep(q) { q.t += 60; q.rep = true; set(q, { glu: 335, na: 135, cl: 106, hco3: 9, bohb: 5.1, k: 3.8, hr: 102 }); m += ' <b>1 h later: K⁺ 3.8.</b>'; }
      function clear(q) { if (q.dex && q.ins === 0.05) { q.t += 360; set(q, { hr: 84, sbp: 114, dbp: 70, rr: 16, spo2: 99, glu: 190, na: 139, cl: 112, hco3: 18, bohb: 0.5, k: 4.2, ph: 7.33 }); m += ' <b>6 h later:</b> ' + labs(q) + '.'; } }
    },
    derive: function (s) {
      var mp = kit().map(s), g = gapOf(s), al = [];
      if (mp < 65) al.push({ sev: 'critical', text: 'MAP ' + mp + ' &lt; 65.' });
      if (s.k < 3.5) al.push({ sev: 'critical', text: 'K⁺ ' + s.k.toFixed(1) + ': insulin gate shut.' });
      if (s.glu < 70) al.push({ sev: 'critical', text: 'Glucose ' + n(s.glu) + ': treat now.' });
      if (s.glu < 250 && s.ins && !s.dex) al.push({ sev: 'severe', text: 'Glucose under 250 and no dextrose running.' });
      return {
        vitals: { hr: s.hr, sbp: s.sbp, dbp: s.dbp, spo2: s.spo2, rr: s.rr, pleth: mp < 70 ? 0.5 : 0.9, rhythm: s.hr > 100 ? 'stach' : 'sinus', glu: s.glu, k: s.k, gap: g },
        patient: { pallor: mp < 70 ? 0.4 : 0.1, sweat: s.glu < 70 ? 0.7 : 0, dry: s.fl ? (g > 15 ? 0.6 : 0.2) : 1, mental: g > 24 ? 2 : g > 15 ? 1 : 0, rr: s.rr, neck: s.fl ? -0.3 : -0.8, urine: s.fl ? 0.6 : 0.3, conc: 0.3, crackles: 0 },
        alerts: al,
        labs: [{ label: 'BOHB', value: s.bohb == null ? '?' : s.bohb.toFixed(1), dir: 'high', sev: s.bohb == null ? 'info' : s.bohb >= 3 ? 'critical' : s.bohb >= 0.6 ? 'moderate' : 'normal' },
          { label: 'HCO₃⁻', value: String(s.hco3), dir: 'low', sev: s.hco3 < 10 ? 'critical' : s.hco3 < 18 ? 'moderate' : 'normal' },
          { label: 'Insulin', value: s.ins ? n(s.ins * (s.scn === 'a' ? 60 : 90) * 10) / 10 + ' units/h' : 'off', sev: s.ins ? 'normal' : 'info' }],
        totals: [{ label: 'elapsed', value: s.t < 90 ? s.t + ' min' : (s.t / 60).toFixed(1) + ' h' }].concat(s.fl ? [{ label: 'bolus', value: s.fl / 1000 + ' L' }] : [])
      };
    },
    checks: [
      { label: 'MAP ≥ 65', hint: 'Fluids first', test: function (v) { return kit().map(v) >= 65; } },
      { label: 'K⁺ 3.5–5.0', hint: 'Check it before and every 2 h', test: function (v) { return v.k >= 3.5 && v.k <= 5.05; } },
      { label: 'Glucose ≥ 70', hint: 'Dextrose when under 250', test: function (v) { return v.glu >= 70; } },
      { label: 'Ketones cleared', hint: 'BOHB under 0.6', test: function (v, s) { return s.bohb != null && s.bohb < 0.6; } },
      { label: 'Safe choices', hint: 'Order matters', test: function (v, s) { return s.harm ? false : null; } }
    ]
  };

  /* ---------- 10) quiz (15) ---------- */
  D.quiz = [
    { tag: 'First move', plan: [TP.dka, TP.lytes],
      q: 'A 30-year-old with DKA has a BP of 84/50, HR 130, glucose 610 mg/dL and a pH of 7.08. Potassium is pending. Which order should the nurse carry out FIRST?',
      options: ['Regular insulin 0.1 units/kg IV bolus', 'Sodium bicarbonate 100 mmol IV', 'Balanced crystalloid 1 L IV', 'Potassium chloride 20 mEq in the first liter'], answer: 2,
      why: 'Volume first: it restores perfusion and is safe while K⁺ is pending. Insulin waits for the K⁺, KCl waits for the result and urine, and bicarbonate is only considered under pH 7.0.' },
    { tag: 'K⁺ gate', plan: [TP.dka, TP.fe],
      q: 'A patient with DKA has received 1.5 L of fluid. Potassium is 3.1 mEq/L and an insulin infusion has just been ordered. What should the nurse do?',
      options: ['Start the infusion and add potassium to the next liter', 'Hold the insulin and replace potassium first', 'Start the infusion at half the ordered rate', 'Give the insulin subcutaneously instead'], answer: 1,
      why: 'Under 3.5 mEq/L (3.3 in older protocols), insulin by any route can drop K⁺ to a lethal level. Replace K⁺, recheck, then start.' },
    { tag: 'Calculate', plan: [TP.acid],
      q: 'Labs: Na⁺ 134, Cl⁻ 98, HCO₃⁻ 9, glucose 520. What is the anion gap?',
      options: ['18 mEq/L', '27 mEq/L', '36 mEq/L', '45 mEq/L'], answer: 1,
      why: '134 − (98 + 9) = 27. Use the measured sodium, not the corrected one. Normal is about 8–12.' },
    { tag: 'Glucose falls', plan: [TP.dka, TP.meds],
      q: 'Six hours into DKA treatment, glucose is 225 mg/dL, HCO₃⁻ is 11 and the anion gap is 20. Which change should the nurse anticipate?',
      options: ['Stop the insulin infusion and check glucose hourly', 'Switch to a sliding scale before meals', 'Raise the insulin rate until the gap closes', 'Add dextrose to the fluids and lower the insulin rate'], answer: 3,
      why: 'The gap is open, so insulin must continue. Dextrose (D5–D10) with insulin at 0.05 units/kg/h holds glucose near 200 while ketones clear.' },
    { tag: 'Breathing', plan: [TP.acid, TP.emerg],
      q: 'A patient with DKA has an HCO₃⁻ of 8. An hour ago the PaCO₂ was 20 with a respiratory rate of 34. Now the PaCO₂ is 34 and the rate is 18. How should the nurse interpret this?',
      options: ['The acidosis is resolving', 'The patient is tiring', 'The fluids are working', 'The pain is controlled'], answer: 1,
      why: 'Expected PaCO₂ is 1.5 × 8 + 8 = 20. A PaCO₂ of 34 with the same HCO₃⁻ means compensation is failing, so pH falls fast. Call now and prepare for airway support.' },
    { tag: 'Resolved?', plan: [TP.dka, TP.resp],
      q: 'Which set of results meets the 2024 consensus criteria for resolution of DKA?',
      options: ['BOHB 0.4, pH 7.34, HCO₃⁻ 19', 'BOHB 1.9, pH 7.31, HCO₃⁻ 17', 'Glucose 140, pH 7.24, HCO₃⁻ 13', 'Urine ketones trace, HCO₃⁻ 14'], answer: 0,
      why: 'Resolution = BOHB under 0.6 plus pH ≥ 7.3 or HCO₃⁻ ≥ 18. A normal glucose proves nothing, and urine ketones lag behind the blood.' },
    { tag: 'Transition', plan: [TP.meds, TP.dka],
      q: 'DKA has resolved and the patient is eating. Glargine is due at 18:00. When should the insulin infusion be stopped?',
      options: ['At 17:00, so the two do not overlap', 'At 18:00, as the glargine goes in', 'Between 19:00 and 20:00', 'The next morning, after breakfast'], answer: 2,
      why: 'IV insulin is gone within minutes and basal insulin needs 1–2 hours to work. Overlap 1–2 hours or the ketones come back.' },
    { tag: 'Euglycemic', plan: [TP.dka, TP.emerg],
      q: 'Two days after surgery, a patient who takes dapagliflozin has nausea, RR 30, glucose 172, HCO₃⁻ 10 and lactate 1.1. Which test should the nurse request?',
      options: ['Beta-hydroxybutyrate', 'Hemoglobin A1C', 'Serum amylase', 'Urine sodium'], answer: 0,
      why: 'An SGLT2 inhibitor + surgery + poor intake + high-gap acidosis = euglycemic DKA until proven otherwise. The glucose can stay under 200.' },
    { tag: 'Euglycemic care', plan: [TP.dka, TP.meds],
      q: 'Euglycemic DKA is confirmed: glucose 158, K⁺ 4.3. Which plan is correct?',
      options: ['Fluids only until glucose rises above 250', 'Insulin infusion without dextrose until glucose is 100', 'Dextrose infusion without insulin until ketones clear', 'Insulin infusion with dextrose from the start'], answer: 3,
      why: 'Insulin turns off ketones; dextrose from the start prevents a low. Neither works alone.' },
    { tag: 'ECG', plan: [TP.fe, TP.emerg],
      q: 'Two hours after starting insulin for DKA, the monitor shows flat T waves, U waves and new PVCs. What is the MOST likely cause?',
      options: ['Potassium has moved into the cells', 'Calcium has risen from dehydration', 'Bicarbonate has overcorrected the pH', 'Sodium has fallen from the free water'], answer: 0,
      why: 'Insulin moves K⁺ into the cells. Pause insulin if K⁺ is under 3.5, replace K⁺ and Mg²⁺, and recheck.' },
    { tag: 'Neuro change', plan: [TP.emerg],
      q: 'A 19-year-old with improving DKA labs complains of a new headache, vomits, and becomes hard to wake. Glucose is 210 mg/dL. What should the nurse suspect?',
      options: ['Hypoglycemia', 'Cerebral edema', 'Opioid effect', 'Normal fatigue'], answer: 1,
      why: 'Mental status that worsens as the labs improve is cerebral edema until proven otherwise: rare in adults, more often in the young. Head up, call, mannitol or hypertonic saline per order.' },
    { tag: 'Chloride', plan: [TP.acid, TP.resp],
      q: 'After 7 L of 0.9% saline: BOHB 0.4, Na⁺ 141, Cl⁻ 117, HCO₃⁻ 15, anion gap 9. What best explains the low HCO₃⁻?',
      options: ['Persistent ketoacidosis', 'New lactic acidosis', 'Excess chloride from saline', 'Failure of the insulin infusion'], answer: 2,
      why: 'Ketones are gone and the gap is closed: 141 − (117 + 15) = 9. This is hyperchloremic (non-gap) acidosis from saline. It clears with time; it is not a reason for more insulin.' },
    { tag: 'Stalled', plan: [TP.dka, TP.meds],
      q: 'Glucose has not fallen in the first 2 hours of an insulin infusion for DKA. What should the nurse do FIRST?',
      options: ['Trace the line, pump and insulin bag', 'Double the infusion rate', 'Give an extra liter of dextrose', 'Ask for a bicarbonate infusion'], answer: 0,
      why: 'Common causes are mechanical: a clamped or infiltrated line, a wrong rate, tubing not primed. Rule those out before raising the dose.' },
    { type: 'sata', tag: 'Triggers', plan: [TP.dka, TP.sepsis],
      q: 'Which findings in a patient with DKA should prompt a search for a trigger beyond missed insulin? Select all that apply.',
      options: ['Temperature 38.9 °C', 'White cell count 14,000', 'ST depression on the ECG', 'Epigastric pain with a high lipase', 'Fruity breath'], answer: [0, 2, 3],
      why: 'Fever, ischemia and pancreatitis need their own work-up. A moderate leukocytosis and fruity breath can come from DKA itself.' },
    { tag: 'Teaching', plan: [TP.dm, TP.family],
      q: 'A patient with type 1 diabetes is going home after DKA that began with a stomach virus. Which statement shows the teaching worked?',
      options: ['"If I can\'t eat, I\'ll skip my long-acting insulin that day."', '"Sick days: basal insulin stays, ketones get checked."', '"If my sugar is under 250, I can\'t have DKA."', '"If I vomit, I\'ll wait a day before I call."'], answer: 1,
      why: 'Basal insulin continues even when not eating. Check glucose and ketones often, drink fluids, and call early for vomiting or ketones.' }
  ];

  /* ---------- 11) references ---------- */
  D.refs = {
    list: [
      'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-1275. doi:10.2337/dci24-0032',
      'Kitabchi AE, Umpierrez GE, Miles JM, Fisher JN. Hyperglycemic crises in adult patients with diabetes. Diabetes Care. 2009;32(7):1335-1343. doi:10.2337/dc09-9032',
      'Self WH, Evans CS, Jenkins CA, et al. Clinical effects of balanced crystalloids vs saline in adults with diabetic ketoacidosis: a subgroup analysis of cluster randomized clinical trials. JAMA Netw Open. 2020;3(11):e2024596. doi:10.1001/jamanetworkopen.2020.24596',
      'Long B, Lentz S, Koyfman A, Gottlieb M. Euglycemic diabetic ketoacidosis: etiologies, evaluation, and management. Am J Emerg Med. 2021;44:157-160. doi:10.1016/j.ajem.2021.02.015',
      'US Food and Drug Administration. FDA revises labels of SGLT2 inhibitors for diabetes to include warnings about too much acid in the blood and serious urinary tract infections. Drug Safety Communication, with March 2020 labeling update. Accessed December 2026. https://www.fda.gov/drugs/drug-safety-and-availability/fda-revises-labels-sglt2-inhibitors-diabetes-include-warnings-about-too-much-acid-blood-and-serious',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'Treatment thresholds follow the 2024 consensus report, checked against its full text (figure images not viewed). Pausing a running drip for low K⁺ is common protocol practice, not a rule in the report. Where 2009 numbers are still widely taught (K⁺ 3.3, dextrose at 200, bicarbonate under pH 6.9, glucose over 250 to diagnose, anion gap as the end point), the lesson says so. Phosphate: the 2024 text gives under 1.0 mmol/L (about 3 mg/dL) with weakness; 2009 used under 1.0 mg/dL. Water and potassium deficits, insulin line priming, KCl infusion rates and the expected-PaCO₂ formula are standard teaching values.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
