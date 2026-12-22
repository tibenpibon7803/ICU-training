/*
 * Hyperosmolar hyperglycemic state (HHS) — STANDARD-format lesson (Endocrine 1f). Page data for ShockUI + CardioUI + LessonUI +
 * EndoUI (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js (spot, meds), assets/lesson/lesson.js
 * (redflags, case) and assets/endo/endo.js (versus, inslevel, osmlab, glabs)). Links to dka.html for the potassium gate, ketone
 * biology and overlap instead of repeating them.
 *
 * CLINICAL SOURCE OF TRUTH: Umpierrez GE et al., Diabetes Care 2024;47(8):1257-1275 (2024 consensus report). Treatment thresholds
 * were checked against the full text (PMC11272983); figure images not viewed. Used here: glucose ≥ 600 mg/dL; effective osmolality > 300 or total > 320 mOsm/kg; BOHB < 3.0 (or urine ketones
 * < 2+); pH ≥ 7.3 and HCO3 ≥ 15; altered mental status common but no longer required. Fluids 500–1,000 mL/h for the first 2–4 h
 * (250 mL boluses if frail / HF). Fall limits: osmolality 3–8 mOsm/kg/h, glucose no more than 90–120 mg/dL/h, Na+ no more than
 * 10 mEq/L in 24 h. Insulin 0.05 units/kg/h; 0.1 when mixed DKA/HHS. 0.45% saline only if osmolality stops falling despite enough
 * fluid + insulin. Dextrose when glucose < 250 (2009: 300 in HHS). K gate as in DKA. Resolution: osmolality < 300, glucose < 250,
 * urine > 0.5 mL/kg/h, cognition improved. Prophylactic LMWH unless contraindicated. In-hospital deaths: DKA 3%, HHS 5%, mixed 8%;
 * cerebral edema < 0.1% of adult events.
 * JBDS 2023 (Mustafa, Diabet Med): start insulin only once glucose stops falling with fluids alone, unless ketonemia. Abstract only.
 * Older teaching: effective osmolality > 320. Deficits (water DKA ~100, HHS 100–200 mL/kg; K DKA 3–6, HHS 4–6 mEq/kg) are review values.
 *
 * PATIENT (fictional; bedside + mini case): Mr. R, 71, he / him, 80 kg, type 2 diabetes, pneumonia.
 *   time  glu  Na   eff osm  notes
 *   0 h   972  138  330      Cl 102, HCO3 22 (gap 14), pH 7.36, PaCO2 40, BOHB 0.9, BUN 56 → total 350; K 4.6, Cr 2.1
 *   2 h   760  139  320      fluids only: glucose −106/h, osm −5/h
 *   5 h   588  141  315      glucose has stalled (596 at 4 h) → insulin 0.05 × 80 = 4 units/h; K 4.1
 *   7 h   300  140  297      too fast: glucose −144/h, osm −9/h, new headache and drowsiness
 *   24 h  214  140  292      resolved: osm < 300, awake, urine 64 mL/h (0.8 mL/kg/h)
 * Checks: 2 × 138 + 972/18 = 330; + 56/2.8 = 350; 278 + 42.2 = 320; 282 + 32.7 = 315; 280 + 16.7 = 297; 280 + 11.9 = 292;
 *   pH = 6.1 + log10(22 / (0.03 × 40)) = 7.36; corrected Na 138 + 1.6 × 8.72 = 152.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '1f. Hyperosmolar hyperglycemic state' }],
    end: 'Done with HHS?',
    next: { pre: 'Next', label: 'SIADH (too much ADH)', href: 'siadh.html' },
    endLinks: [
      { label: 'Related: DKA (potassium gate, anion gap, simulator)', href: 'dka.html', icon: 'drop' },
      { label: 'Related: Diabetes insipidus (the other big urine output)', href: 'diabetes-insipidus.html', icon: 'drop' },
      { label: 'Related: Hypovolemic shock (the empty tank)', href: '../shock/hypovolemic.html', icon: 'tank' },
      { label: 'Related: Pneumonia (a common trigger)', href: '../pulmonary/acute-respiratory-infection.html', icon: 'lungs' },
      { label: 'Related: Pulmonary embolus (why the heparin matters)', href: '../pulmonary/pulmonary-embolus.html', icon: 'clot' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Hyperosmolar Hyperglycemic State (HHS)',
    lead: 'Less acid than DKA, far drier, and deadlier. Sugar has been pulling water out for days. Refill slowly enough for the brain, and go easy on the insulin.',
    eyebrow: 'CCRN test plan · Endocrine 1f',
    format: { type: 'standard', min: 20 },
    hero: ['#0b2545', '#0e5a70', '#d9820b'],
    chips: ['Glucose ≥ 600', 'Osmolality > 300', 'Little or no ketones', 'Fluids first', 'Osmolality down 3–8 per hour', 'Insulin 0.05 units/kg/h'],
    sections: [
      { id: 'compare', nav: 'DKA vs HHS', title: 'The key picture: DKA vs HHS', sub: 'Same missing insulin, two different patients. Tap a row to see why.', components: ['versus', 'spot'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: Mr. R', sub: 'Pick a moment, then tap the numbered chips.', components: ['bedside'] },
      { id: 'why', nav: 'Why no ketones', title: 'Why so few ketones?', sub: 'Slide the insulin. A trickle is enough to stop fat breakdown, but not to move sugar.', components: ['inslevel'],
        links: [{ label: 'How ketones form (DKA lesson)', href: 'dka.html#inside', ghost: true }] },
      { id: 'osm', nav: 'How fast', title: 'How fast should it fall?', sub: 'The brain has adapted to thick blood. Drop it too fast and water rushes in.', components: ['osmlab'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it in order', sub: 'Water first, insulin later and at half the DKA dose.', components: ['steps', 'meds'],
        links: [{ label: 'The potassium gate (DKA lesson)', href: 'dka.html#potassium', ghost: true }] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Brain, clots, lungs. Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: Mr. R, the first 24 hours', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    hhs: 'Hyperosmolar hyperglycemic state (HHS)', dka: 'Diabetic ketoacidosis (DKA)', dm: 'Diabetes mellitus, types 1 and 2', hyper: 'Hyperglycemia',
    fe: 'Fluid and electrolyte imbalances', seiz: 'seizure precautions',
    lytes: 'Manage patient fluid and electrolyte balance', resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine', icon: 'drop', items: ['f. ' + TP.hhs, 'd. ' + TP.dka, 'e. ' + TP.hyper, 'c. ' + TP.dm] },
      { label: 'Multisystem', icon: 'grid', items: ['8. ' + TP.fe] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.meds, TP.seiz] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.resp, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Medications and the nursing actions are General; seizure precautions is Neurological.'
  };

  /* ---------- 1) key picture ---------- */
  D.versus = {
    a: { label: 'DKA', sub: 'acid + dry', art: 'young' }, b: { label: 'HHS', sub: 'very dry + drowsy', art: 'old' },
    rows: [
      { label: 'Typical patient', icon: 'user', a: 'Younger, <b>type 1</b>', b: 'Older, <b>type 2</b>', why: 'Not a rule: type 2 can have DKA (especially on an SGLT2 inhibitor), and HHS can be the first sign of diabetes at any age.' },
      { label: 'Onset', icon: 'clock', a: '<b>Hours</b> to a few days', b: '<b>Days</b> to weeks', why: 'Acid makes people feel terrible quickly. Without acid, thirst and slow confusion are missed for days.' },
      { label: 'Glucose (mg/dL)', icon: 'drop', a: '<b>≥ 200</b> (can be normal)', b: '<b>≥ 600</b>', why: 'Days of osmotic diuresis dry out the kidneys, so sugar can\'t leave and climbs higher.', bar: { min: 0, max: 1200, a: [200, 600], b: [600, 1200], norm: [70, 140], cut: { v: 600, label: '600' } } },
      { label: 'Ketones: BOHB (mmol/L)', icon: 'flask', a: '<b>≥ 3.0</b>', b: '<b>&lt; 3.0</b>', why: 'The HHS patient still makes a little insulin: enough to keep fat locked away.', bar: { min: 0, max: 10, a: [3, 10], b: [0.5, 2.9], cut: { v: 3, label: '3.0' } } },
      { label: 'pH', icon: 'ph', a: '<b>&lt; 7.30</b>', b: '<b>≥ 7.30</b>', why: 'No ketone flood, no big gap. A low pH in HHS means mixed disease, lactate or kidney failure.', bar: { min: 6.8, max: 7.5, a: [6.9, 7.29], b: [7.3, 7.42], cut: { v: 7.3, label: '7.30' } } },
      { label: 'Effective osmolality (mOsm/kg)', icon: 'gauge', a: 'Often <b>under 300</b>', b: '<b>&gt; 300</b>', why: '2 × Na⁺ + glucose ÷ 18. Older books use 320 for this number; the 2024 report uses 300 (or a total osmolality over 320).', bar: { min: 260, max: 380, a: [280, 305], b: [305, 370], norm: [275, 295], cut: { v: 300, label: '300' } } },
      { label: 'Water missing (mL/kg)', icon: 'tank', a: 'About <b>100</b>', b: '<b>100–200</b>', why: 'For an 80 kg adult: up to 16 L. This is why fluid, not insulin, is the main treatment.', bar: { min: 0, max: 200, a: [70, 110], b: [110, 200] } },
      { label: 'At the door', icon: 'lungs', a: '<b>Kussmaul</b>, fruity, belly pain', b: '<b>Drowsy</b>, seizure, focal weakness', why: 'Acid drives breathing and belly pain. High osmolality shrinks brain cells: it can look exactly like a stroke, and clear with water.' },
      { label: 'Insulin drip', icon: 'syringe', a: '<b>0.1</b> units/kg/h', b: '<b>0.05</b> units/kg/h, after fluids', why: 'Fluids alone bring the glucose down in HHS. Early, strong insulin drops osmolality and BP too fast. Mixed DKA/HHS: use 0.1.' },
      { label: 'Deaths in hospital', icon: 'warn', a: 'About <b>3%</b>', b: 'About <b>5%</b> (mixed: 8%)', why: 'Older, sicker, found later, with a serious trigger such as sepsis or a heart attack.' }
    ],
    note: 'About 1 in 3 patients has features of both. Low pH or BOHB ≥ 3.0 with a high osmolality = mixed DKA/HHS: treat the ketones as DKA. Altered mental status is common in HHS but is no longer required for the diagnosis.'
  };
  D.spot = {
    title: 'Which one is it?', prompt: 'Read the clues. Pick one.', cols: 3,
    labels: { next: 'Next patient', again: 'Play again', perfect: 'perfect: you read the labs, not just the glucose.', retry: 'right. Try them again.' },
    options: [{ id: 'dka', label: 'DKA', icon: 'flask', sev: 'critical' }, { id: 'hhs', label: 'HHS', icon: 'drop', sev: 'moderate' }, { id: 'mix', label: 'Mixed', icon: 'grid', sev: 'severe' }],
    cases: [
      { clues: ['Glucose 1,040', 'pH 7.37 · BOHB 0.6', 'Na⁺ 141 · osmolality 340'], answer: 'hhs', why: 'Very high osmolality, no acid, no ketones: HHS. 2 × 141 + 1,040 ÷ 18 = 340.' },
      { clues: ['Glucose 188', 'pH 7.15 · BOHB 5.8', 'On dapagliflozin'], answer: 'dka', why: 'Ketones + acid + known diabetes = DKA, whatever the glucose says.' },
      { clues: ['Glucose 860', 'pH 7.12 · BOHB 5.1', 'Na⁺ 142 · osmolality 332'], answer: 'mix', why: 'Ketones and acid <b>and</b> osmolality over 300: mixed. Insulin at the DKA rate, osmolality watched like HHS.' }
    ]
  };

  /* ---------- 2) bedside ---------- */
  var X_GLU = { key: 'glu', label: 'Glucose', unit: 'mg/dL' }, X_OSM = { key: 'osm', label: 'Eff. osm', unit: 'mOsm/kg' }, X_NA = { key: 'na', label: 'Na⁺', unit: 'mEq/L' };
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU · Bed 8', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Older, slow, silent. The family says "sleepy since the weekend". Work out the <b>effective osmolality</b> yourself: <b>2 × Na⁺ + glucose ÷ 18</b>.',
    extras: [X_GLU, X_NA, X_OSM],
    ranges: { hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 70, hi: 105, critLo: 65 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 30 }, temp: { lo: 36, hi: 38, critHi: 39 }, glu: { lo: 100, hi: 300, critLo: 70, critHi: 600 }, osm: { hi: 299, critHi: 320 }, na: { lo: 135, hi: 145, critLo: 125, critHi: 155 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patient. <b>Mr. R:</b> 71, 80 kg, type 2 diabetes on metformin, pneumonia.',
    stages: [
      { id: 'arr', label: 'Arrival', short: 'Arrival', sub: 'osm 330', sev: 'critical', tag: 'HHS',
        vitals: { hr: 118, sbp: 94, dbp: 56, spo2: 94, rr: 22, temp: 38.4, pleth: 0.4, rhythm: 'stach', glu: 972, na: 138, osm: 330 },
        patient: { pallor: 0.3, sweat: 0, dry: 1, mental: 3, rr: 22, neck: -1, urine: 0.15, conc: 1, crackles: 0.3 },
        info: { story: 'Cough for a week, drinking soda for thirst, confused for 3 days.', labs: 'Na⁺ 138 (corrected 152) · K⁺ 4.6 · BUN 56 · Cr 2.1 · pH 7.36 · BOHB 0.9', plan: 'Fluids now, cultures + antibiotic, neuro check, glucose + Na⁺ hourly' } },
      { id: 'h24', label: '24 hours in', short: '24 h', sub: 'osm 292', sev: 'normal', tag: 'Resolved',
        vitals: { hr: 82, sbp: 122, dbp: 70, spo2: 97, rr: 16, temp: 37.4, pleth: 0.9, rhythm: 'sinus', glu: 214, na: 140, osm: 292 },
        patient: { pallor: 0, sweat: 0, dry: 0.2, mental: 0, rr: 16, neck: 0, urine: 0.6, conc: 0.2, crackles: 0.1 },
        info: { story: 'Awake, knows his daughter, left arm strong again.', labs: 'Na⁺ 140 · K⁺ 4.2 · Cr 1.4 · urine 64 mL/h', plan: 'Basal insulin, then drip off 1–2 h later; heparin and heels continue' } }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['Tracks the osmolality: slow, sleepy, stupor', 'GCS and pupils <b>every hour</b>'], now: ['GCS 12, sleepy, wrong year', 'GCS 15'] },
      { id: 'focal', x: 300, y: 64, ax: 250, ay: 190, icon: 'bolt', title: 'Focal signs + seizures', short: 'Focal',
        look: ['Weak arm, visual loss, twitching of one limb', 'Rule out a stroke; many clear with rehydration', 'Seizure precautions'], now: ['Left arm drifts; CT head: no bleed', 'No drift'] },
      { id: 'dry', x: 96, y: 150, ax: 200, ay: 156, icon: 'drop', title: 'Dehydration', short: 'Dry',
        look: ['Dry tongue, sunken eyes, flat neck veins, slow refill', 'Deficit up to 200 mL/kg'], now: ['Tongue cracked, refill 5 s', 'Moist, refill 2 s'] },
      { id: 'breath', x: 420, y: 120, ax: 286, ay: 200, icon: 'lungs', title: 'Breathing', short: 'Breathing',
        look: ['No Kussmaul, no fruity breath', 'Listen for the trigger: pneumonia'], now: ['RR 22, crackles right base', 'RR 16, fewer crackles'] },
      { id: 'urine', x: 560, y: 250, icon: 'kidney', title: 'Urine', short: 'Urine',
        look: ['Goal over 0.5 mL/kg/h: 40 mL/h for him', 'Low urine + high Cr: careful with K⁺'], now: ['15 mL/h, dark', '64 mL/h, clear'] },
      { id: 'legs', x: 480, y: 350, ax: 470, ay: 300, icon: 'legs', title: 'Legs + skin', short: 'Legs',
        look: ['Thick blood + stillness = clots: calf swelling, new O₂ need', 'Heels, sacrum, feet: pressure injury and wounds'], now: ['No swelling; red left heel', 'Heels off the bed, on heparin'] }
    ]
  };

  /* ---------- 3) why little ketosis ---------- */
  D.inslevel = {
    start: 26,
    zones: [
      { max: 9, at: 3, label: 'None: DKA', short: 'DKA', sev: 'critical', text: '<b>No insulin.</b> Fat pours out, the liver makes ketones: acid within hours. Glucose is locked out too.' },
      { max: 45, at: 26, label: 'A little: HHS', short: 'HHS', sev: 'moderate', text: '<b>A trickle of insulin.</b> Fat stays put, so few ketones and no warning acid. But glucose still can\'t enter the cells: it climbs for days and drags out liters of water.' },
      { at: 80, label: 'Enough: healthy', short: 'Healthy', sev: 'normal', text: '<b>Enough insulin.</b> Fat stays put <b>and</b> glucose goes into the cells.' }
    ]
  };

  /* ---------- 4) controlled fall ---------- */
  D.osmlab = {
    intro: 'Mr. R starts at <b>330 mOsm/kg</b>. Slide the hourly fall and keep the line inside the green corridor.',
    start: 330, goal: 300, lo: 3, hi: 8, rate: 5,
    presets: [{ label: 'Too slow', v: 2 }, { label: 'Just right', v: 5 }, { label: 'Too fast', v: 12 }],
    zones: {
      slow: '<b>Under 3 per hour.</b> Still dry, clots and kidney injury likely. More fluid? Check input against urine. Osmolality stuck despite enough fluid and insulin: consider 0.45% saline.',
      ok: '<b>3 to 8 per hour.</b> Glucose should fall no faster than 90–120 mg/dL per hour. Na⁺ often rises a little as glucose drops: expected, as long as the osmolality is falling.',
      fast: '<b>Over 8 per hour.</b> Water rushes into brain cells: headache, drowsier, seizure. Slow the fluid, lower or pause the insulin, neuro check, call.'
    },
    note: 'Limits (2024 consensus): osmolality 3–8 mOsm/kg per hour, glucose no faster than 90–120 mg/dL per hour, Na⁺ no more than 10 mEq/L down in 24 h. The lines are a teaching model.'
  };

  /* ---------- 5) fix it + cards ---------- */
  D.fix = { steps: [
    { icon: 'drop', title: 'Fluids first', bullets: ['Isotonic crystalloid 500–1,000 mL/h for 2–4 h, then by BP, urine and osmolality', 'Older adult, heart or kidney failure: <b>250 mL boluses</b>, reassess after each', 'Fluids alone drop the glucose'], warn: 'Listen to the lungs after every bolus.' },
    { icon: 'gauge', title: 'Track the fall', bullets: ['Glucose, Na⁺ and osmolality every hour at first', 'Osmolality down <b>3–8 per hour</b>', '0.45% saline only if osmolality stalls despite enough fluid and insulin'] },
    { icon: 'syringe', title: 'Insulin, low and later', bullets: ['<b>0.05 units/kg/h</b>: 4 units/h for 80 kg', 'Many wait until glucose stops falling with fluids alone', 'K⁺ under 3.5: hold it. BOHB ≥ 3.0, pH < 7.3 or HCO₃⁻ < 18: 0.1, as in DKA'], warn: 'Insulin before fluids can collapse the BP.' },
    { icon: 'cube', title: 'Glucose < 250: dextrose', bullets: ['Add D5–D10, keep insulin at 0.05', 'Hold 200–250 (per protocol) until osmolality is under 300 and he is awake'], more: 'Older ADA (2009) teaching added dextrose at 300 in HHS.' },
    { icon: 'search', title: 'Find the trigger', bullets: ['Infection is the most common: cultures, antibiotic early', 'MI, stroke, new steroids, missed drugs, no access to water'] },
    { icon: 'check', title: 'Resolved?', bullets: ['Osmolality <b>&lt; 300</b>, glucose &lt; 250', 'Urine &gt; 0.5 mL/kg/h, thinking clearly', 'Basal insulin SC, then drip off <b>1–2 h</b> later'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'fl',
    groups: [{ id: 'fl', label: 'Fluid + K⁺' }, { id: 'in', label: 'Insulin + heparin' }],
    items: [
      { id: 'iso', group: 'fl', name: 'Isotonic crystalloid', icon: 'drop', tag: 'main treatment', dose: '500–1,000 mL/h for the first 2–4 h; 250 mL at a time in older adults, heart or kidney failure',
        give: ['LR, Plasma-Lyte or 0.9% saline', 'Replace the deficit over 24–48 h'], hold: ['Crackles, rising O₂ need', 'Osmolality falling over 8 per hour'] },
      { id: 'reg', group: 'in', name: 'Regular insulin IV', icon: 'syringe', tag: 'high alert', dose: '0.05 units/kg/h (mixed DKA/HHS: 0.1)',
        give: ['After fluids, K⁺ 3.5 or more', 'Glucose every hour'], hold: ['<b>K⁺ &lt; 3.5</b>, BP still low', 'Glucose falling over 120 per hour'] },
      { id: 'kcl', group: 'fl', name: 'Potassium chloride', icon: 'bolt', tag: 'high alert', dose: '20–30 mEq per liter when K⁺ is 3.5–5.0',
        give: ['Goal 4–5; the deficit is as big as in DKA', 'By pump, never push; mEq/L × L/h = mEq/h (≤ 10 peripheral, ≤ 20 central)'], hold: ['K⁺ &gt; 5.0', 'Kidney injury with little urine: ask first'] },
      { id: 'hep', group: 'in', name: 'Enoxaparin or heparin SC', icon: 'clot', tag: 'prophylaxis', dose: 'Enoxaparin 40 mg SC daily, or heparin 5,000 units SC every 8–12 h',
        give: ['Thick blood, inflammation and bed rest', 'Until he is up and walking'], hold: ['Bleeding, very low platelets, HIT', 'CrCl &lt; 30: lower enoxaparin dose, or heparin'] }
    ]
  };

  /* ---------- 6) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'brain', label: 'Brain swelling', when: 'osmolality falling fast', sev: 'critical', signs: ['Headache, drowsier after waking up', 'Pupil change, bradycardia with high BP'], do: ['Head up, airway, <b>call now</b>', 'Slow fluids and insulin; mannitol or hypertonic saline per order'] },
      { icon: 'bolt', label: 'Seizure', when: 'high osmolality or a fast fall', sev: 'critical', signs: ['One-sided twitching or generalized', 'Often stops as osmolality is corrected'], do: ['Side-lying, suction, O₂, fingerstick', 'Lorazepam per order; recheck Na⁺ + osmolality'] },
      { icon: 'clot', label: 'Clot: DVT, PE, stroke', when: 'first days', sev: 'severe', signs: ['Swollen calf, new O₂ need, chest pain', 'Weakness that doesn\'t clear with water'], do: ['Check: is prophylaxis on board?', 'Urgent imaging, tell the provider'] },
      { icon: 'lungs', label: 'Fluid overload', when: 'liters in, old heart', sev: 'severe', signs: ['Crackles, S3, rising O₂ need'], do: ['Stop the bolus, sit up, O₂', 'Smaller boluses, reassess each one'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  D.case = {
    title: 'Mr. R, 71, 80 kg',
    intro: 'Pneumonia, 3 days of confusion. Glucose 972, Na⁺ 138, <b>effective osmolality 330</b>, pH 7.36, BOHB 0.9, K⁺ 4.6. No heart failure.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'glu', label: 'Glucose', unit: 'mg/dL' }, { key: 'osm', label: 'Eff. osm', unit: 'mOsm/kg' }],
    ranges: { glu: { lo: 100, hi: 300, critLo: 70, critHi: 600 }, osm: { hi: 299, critHi: 320 } },
    start: { hr: 118, sbp: 94, dbp: 56, glu: 972, osm: 330 },
    steps: [
      { label: 'Start', cue: 'Two IVs are in. What goes first?', options: [
        { text: 'LR 250 mL boluses, recheck each time', ok: true, why: 'Volume first: BP, kidneys and brain. He is 71 with injured kidneys: small boluses, lungs and BP after each, about 1 L in the first hour if he tolerates it. Glucose will start to fall with fluid alone.' },
        { text: 'Insulin 0.1 units/kg/h, then fluids', why: 'Insulin first pulls glucose and water into the cells: his BP of 94 would fall further. The dose is for DKA.' },
        { text: '0.45% saline 1 L over the first hour', why: 'Hypotonic fluid stays out of the vessels and drops osmolality fast. Keep it for an osmolality that stalls.' },
        { text: 'Bicarbonate 100 mmol over 2 hours', why: 'pH 7.36: there is nothing to treat.' }], after: { hr: 104, sbp: 108, dbp: 62 } },
      { label: '2 h', cue: '2 h of fluid, no insulin: glucose 760, Na⁺ 139, osmolality 320. Easier to wake.', vitals: { glu: 760, osm: 320 }, options: [
        { text: 'Same plan, recheck in an hour', ok: true, why: 'Glucose −106 per hour, osmolality −5 per hour: inside the corridor.' },
        { text: 'Start insulin to speed things up', why: 'It is already falling at the right speed. Faster risks the brain.' },
        { text: 'Stop fluids: Na⁺ is going up', why: 'Na⁺ rises as glucose falls and water moves back into the cells. The osmolality is falling: carry on.' },
        { text: 'Change the fluid to 3% saline', why: 'That raises the osmolality. He needs water and volume.' }] },
      { label: '5 h', cue: 'Glucose 596, then 588 an hour later. Na⁺ 141, osmolality 315, K⁺ 4.1, urine 45 mL/h. BP 118/66.', vitals: { hr: 96, sbp: 118, dbp: 66, glu: 588, osm: 315 }, options: [
        { text: 'Insulin 4 units/h, KCl in the fluids', ok: true, why: 'Glucose has stalled on fluids alone, he is filled, K⁺ is over 3.5 and he is making urine: 0.05 × 80 = 4 units/h, with KCl 20–30 mEq per liter.' },
        { text: 'Insulin 8 units/h, no KCl for now', why: '8 units/h is the DKA dose, and K⁺ 4.1 will fall as soon as insulin runs.' },
        { text: 'Add D5 to the fluids, no insulin yet', why: 'Dextrose comes when glucose is under 250.' },
        { text: 'Hold insulin until K⁺ is above 5.0', why: 'The gate is 3.5. Over 5.0 only means "no KCl yet".' }] },
      { label: '7 h', cue: 'New headache, harder to wake. Glucose 300, Na⁺ 140, osmolality 297. That is 18 points in 2 hours.', vitals: { hr: 78, sbp: 142, dbp: 78, glu: 300, osm: 297 }, options: [
        { text: 'Call, head up, slow insulin and fluids', ok: true, why: '9 mOsm/kg per hour is too fast, and he is worse as the numbers improve: cerebral edema until proven otherwise. Pupils, airway, mannitol or 3% saline per order, CT.' },
        { text: 'Let him rest: the glucose is nearly there', why: 'Sleepier as the labs improve is an emergency, not rest.' },
        { text: 'Give acetaminophen and recheck at 9 h', why: 'Two hours is too long for a swelling brain.' },
        { text: 'Lorazepam 2 mg IV in case he seizes', why: 'No seizure yet, and it hides the neuro exam.' }], after: { hr: 84, sbp: 128, dbp: 72 } },
      { label: '24 h', cue: 'CT normal, slower plan worked. Glucose 214, osmolality 292, urine 64 mL/h, GCS 15, eating breakfast.', vitals: { hr: 82, sbp: 122, dbp: 70, glu: 214, osm: 292 }, options: [
        { text: 'Basal insulin now, drip off in 1–2 h', ok: true, why: 'Resolved: osmolality under 300, glucose under 250, urine over 0.5 mL/kg/h, awake. Overlap prevents a rebound.' },
        { text: 'Drip off now, sliding scale at lunch', why: 'No basal insulin on board: glucose climbs right back.' },
        { text: 'Keep the drip until glucose is under 100', why: 'That risks a low. Resolution is about osmolality and thinking.' },
        { text: 'Stop heparin: he has recovered', why: 'He is still at risk until he is up and walking.' }] }
    ],
    summary: '<b>Take-home:</b> fluids first, osmolality down 3–8 per hour, insulin 0.05 units/kg/h when glucose stalls, neuro check every hour, heparin, and the trigger. Sleepier as the labs improve = call.'
  };

  /* ---------- 8) quiz (8) ---------- */
  D.quiz = [
    { tag: 'Which one?', plan: [TP.hhs, TP.dka],
      q: 'A 74-year-old is confused. Glucose 1,010 mg/dL, Na⁺ 140, pH 7.36, HCO₃⁻ 21, BOHB 0.8. Which condition fits BEST?',
      options: ['Diabetic ketoacidosis', 'Lactic acidosis', 'Hyperosmolar hyperglycemic state', 'Euglycemic ketoacidosis from a drug'], answer: 2,
      why: 'Effective osmolality = 280 + 56 = 336, with no acidosis and BOHB under 3.0: HHS.' },
    { tag: 'Calculate', plan: [TP.hhs, TP.fe],
      q: 'Na⁺ is 144 mEq/L and glucose is 900 mg/dL. What is the effective osmolality?',
      options: ['294 mOsm/kg', '316 mOsm/kg', '338 mOsm/kg', '376 mOsm/kg'], answer: 2,
      why: '2 × 144 + 900 ÷ 18 = 288 + 50 = 338. Over 300 supports HHS.' },
    { tag: 'First move', plan: [TP.hhs, TP.lytes],
      q: 'A patient with HHS has a BP of 88/50, HR 124 and K⁺ 4.4. Which order should the nurse start FIRST?',
      options: ['Insulin infusion at 0.05 units/kg/h', 'Isotonic crystalloid 1 L', '0.45% saline with dextrose 5%', 'Potassium chloride 20 mEq over 1 h'], answer: 1,
      why: 'The tank is empty. Isotonic fluid restores perfusion and starts lowering glucose. Insulin before volume can collapse the BP.' },
    { tag: 'Too fast?', plan: [TP.hhs, TP.resp],
      q: 'Over 2 hours, effective osmolality in a patient with HHS fell from 346 to 322 mOsm/kg. What should the nurse do?',
      options: ['Continue the plan', 'Increase the insulin', 'Change to 0.45% saline', 'Report it and slow the treatment'], answer: 3,
      why: '24 in 2 h is 12 per hour; the limit is 3–8. Slow down, repeat the neuro check and tell the provider.' },
    { tag: 'Sodium', plan: [TP.fe, TP.resp],
      q: 'After 3 hours of fluids for HHS, glucose fell from 1,000 to 690 mg/dL and Na⁺ rose from 136 to 140. The patient is more alert. How should the nurse read this?',
      options: ['Expected: osmolality is falling', 'Dangerous: stop the isotonic fluids', 'Dangerous: start hypertonic saline', 'Expected only if insulin is running'], answer: 0,
      why: 'Osmolality went from 328 to 318, about 3 per hour: inside the safe 3–8 range. Na⁺ rises as water leaves the blood for the cells.' },
    { tag: 'Insulin', plan: [TP.hhs, TP.meds],
      q: 'A 90 kg patient with HHS has had 4 L of fluid. BP is 124/70, K⁺ 4.0, and glucose has stayed near 560 mg/dL for 2 hours. BOHB is 0.7. Which insulin order should the nurse expect?',
      options: ['None until glucose is above 600', '4.5 units/h IV', '9 units/h IV', '18 units/h IV'], answer: 1,
      why: '0.05 units/kg/h × 90 kg = 4.5 units/h, once glucose stops falling with fluids. 0.1 (9 units/h) is for DKA or mixed disease.' },
    { tag: 'Focal signs', plan: [TP.hhs, TP.emerg],
      q: 'A patient with HHS has new right-arm twitching for 1 minute. Which action comes FIRST?',
      options: ['Draw a repeat lactate', 'Increase the insulin infusion', 'Turn to the side and protect the airway', 'Apply a soft wrist restraint'], answer: 2,
      why: 'Focal seizures are a known sign of high osmolality. Safety and airway first, then fingerstick, benzodiazepine per order, Na⁺ and osmolality.' },
    { tag: 'Complications', plan: [TP.hhs, TP.meds],
      q: 'Which order is MOST important to question if it is missing on day 1 of HHS care?',
      options: ['Prophylactic heparin', 'Bicarbonate infusion', 'Daily urine ketones', 'Oral metformin'], answer: 0,
      why: 'HHS is prothrombotic: thick blood, inflammation, immobility. Give prophylaxis unless there is a contraindication.' }
  ];

  /* ---------- 9) references ---------- */
  D.refs = {
    list: [
      'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-1275. doi:10.2337/dci24-0032',
      'Mustafa OG, Haq M, Dashora U, Castro E, Dhatariya KK. Management of hyperosmolar hyperglycaemic state (HHS) in adults: an updated guideline from the Joint British Diabetes Societies (JBDS) for Inpatient Care Group. Diabet Med. 2023;40(3):e15005.',
      'Stoner GD. Hyperosmolar hyperglycemic state. Am Fam Physician. 2017;96(11):729-736.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'Criteria and treatment limits follow the 2024 consensus report, checked against its full text (figure images not viewed). Holding glucose at 200–250 is a protocol target. Waiting for glucose to stall before starting insulin is the JBDS approach; the 2024 report describes it as an option. Older numbers still taught: effective osmolality over 320, dextrose at 300. Water and potassium deficits and heparin doses are standard teaching values.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
