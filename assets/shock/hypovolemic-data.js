/*
 * Hypovolemic shock — page data for ShockUI (format: see the notes at the top of shock.js).
 * TEMPLATE: to build another shock page, copy modules/shock/hypovolemic.html (a ~15-line shell),
 * copy this file, keep the same keys and change the content. Fields marked "html" in shock.js may
 * contain simple inline HTML (<b>, <i>); everything else is plain text.
 * Teaching values only. Sources: see D.refs (CCRN Exam Handbook bibliography titles, ATLS 10th ed. + classic class
 * table, CRASH-2, HALT-IT). Normal values are standard adult reference ranges. Test-plan item names in D.exam and
 * quiz `plan` tags are quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, Adult CCRN Test Plan.
 */
(function () {
  'use strict';

  var D = {};

  /* ---------- page shell (hero + sections) ---------- */
  D.page = {
    title: 'Hypovolemic Shock',
    lead: 'Empty tank: lost volume → ↓ preload → ↓ cardiac output → ↓ O₂ to cells.',
    crumbs: [{ label: 'ICU Training', href: '../../index.html' }, { label: 'Shock', href: 'index.html' }, { label: 'Hypovolemic' }],
    hero: ['#5c0f16', '#b02a37', '#d9480f'],
    chips: [
      { label: 'CVP', dir: 'down', nl: '2–6' }, { label: 'PAWP', dir: 'down', nl: '8–12' }, { label: 'CO', dir: 'down', nl: '4–8' },
      { label: 'SVR', dir: 'up', nl: '800–1200' }, { label: 'HR', dir: 'up', nl: '60–100' }, { label: 'ScvO₂', dir: 'down', nl: '70–80%' }
    ],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: follow the blood', sub: 'About 70 seconds, inside the body: bleed → compensate → cells starve → rescue.', components: ['journey'] },
      { id: 'causes', nav: 'Causes', title: 'Causes', sub: 'Blood out, or fluid out. Tap a cause.', components: ['causes'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Pick a stage. Tap the numbered chips to assess.', components: ['bedside'] },
      { id: 'body', nav: 'Inside the body', title: 'Inside the body', sub: 'How the body fights back. Then zoom into the vessels and the heart.', components: ['body', 'vessels', 'co'] },
      { id: 'cell', nav: 'Cell level', title: 'At the cell level', sub: 'Drag the O₂ slider to the left.', components: ['cell'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it', sub: 'The nurse\'s priorities, in order.', components: ['steps', 'tiles', 'triad'] },
      { id: 'fluids', nav: 'IV solutions', title: 'Choose your IV solution', sub: 'Tap a fluid. Pick a scenario.', components: ['fluids'] },
      { id: 'sim', nav: 'Bolus simulator', title: 'Bolus simulator', sub: 'Treat, then reassess. Watch for overload.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} CCRN-style questions. Single best answer.', components: ['exam', 'quiz'],
        links: [{ label: '← Shock overview', href: 'index.html', ghost: true }, { label: 'All modules', href: '../../index.html', ghost: true }] }
    ]
  };

  /* ---------- 3D journey (embedded iframe; engine pauses it offscreen) ---------- */
  D.journey = {
    src: 'journey-hypovolemic.html?embed=1',
    href: 'journey-hypovolemic.html',
    title: '3D animation: follow the blood through hypovolemic shock',
    caption: 'Auto-plays with captions. Tap the player to pause or skip scenes.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items this module covers (quoted verbatim) ---------- */
  var TP = {
    shock: 'Shock states',
    fluid: 'Fluid and electrolyte imbalances',
    mods: 'Multi-organ dysfunction syndrome (MODS)',
    acid: 'Acid-base imbalance',
    gi: 'Acute GI hemorrhage',
    txr: 'Transfusion reactions (e.g., TRALI, TACO)',
    tbi: 'Traumatic brain injury (e.g., epidural, subdural, concussion, non-accidental trauma)',
    edema: 'Acute pulmonary edema',
    early: 'Recognize early signs of decreased cardiac output',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    resp: 'Evaluate patient\u2019s response to interventions',
    fe: 'Manage patient fluid and electrolyte balance',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    tx: 'Transfusion of blood products, exchange transfusions, massive transfusions',
    meds: 'Medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Multisystem', icon: 'list', items: [TP.shock, TP.fluid, TP.mods, TP.acid] },
      { label: 'Gastrointestinal', icon: 'gi', items: [TP.gi] },
      { label: 'Hematology', icon: 'blood', items: [TP.txr] },
      { label: 'Nursing actions', icon: 'check', items: [TP.early, TP.hemo, TP.resp, TP.fe, TP.tx] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (in effect for exams on or after November 12, 2025). Clinical judgment is 80% of the exam; Multisystem 16%.'
  };

  /* ---------- a) causes ---------- */
  D.causes = [
    { group: 'Hemorrhage (blood loss)', color: '#c92a2a', icon: 'blood', items: [
      { icon: 'car', label: 'Trauma', note: 'Chest, abdomen, pelvis, long bones, external wounds.' },
      { icon: 'gi', label: 'GI bleed', note: 'Ulcer, varices. Hematemesis, melena, hematochezia.' },
      { icon: 'scalpel', label: 'Post-op', note: 'Check drains, dressings, abdominal girth, Hgb trend.' },
      { icon: 'heart', label: 'Vascular / OB', note: 'Ruptured AAA, postpartum hemorrhage.' }
    ] },
    { group: 'Fluid loss (non-hemorrhagic)', color: '#1971c2', icon: 'drop', items: [
      { icon: 'droplets', label: 'Vomiting / diarrhea', note: 'Loss of water, Na⁺, K⁺ (and Cl⁻ with vomiting).' },
      { icon: 'flame', label: 'Burns', note: 'Plasma leaks into tissue — biggest loss in first 24 h.' },
      { icon: 'cube', label: 'DKA / osmotic diuresis', note: 'High glucose pulls water out in the urine.' },
      { icon: 'glass', label: 'Diabetes insipidus', note: 'No ADH → liters of dilute urine.' },
      { icon: 'waves', label: 'Third-spacing', note: 'Pancreatitis, bowel obstruction, ascites: fluid leaves vessels.' },
      { icon: 'kidney', label: 'Over-diuresis', note: 'Aggressive diuretics, salt-wasting kidneys.' }
    ] }
  ];

  /* ---------- b) bedside: hemorrhage classes ----------
   * Numbers = the classic ATLS teaching table (9th ed. and earlier). ATLS 10th ed. replaced them with
   * trend arrows + base deficit; both are shown (infoRows + infoNote). */
  D.bedside = {
    stageTitle: 'Hemorrhage class',
    infoTitle: 'classic ATLS table',
    infoNote: '<b>ATLS 10th ed.</b> teaches trends instead of numbers: HR ↔ / ↔↑ / ↑ / ↑↑ · SBP ↔ / ↔ / ↔↓ / ↓ · UO ↔ / ↔ / ↓ / ↓↓ · GCS ↔ / ↔ / ↓ / ↓, plus base deficit. Numbers above are the classic teaching values (9th ed. and earlier).',
    monitorTitle: 'ICU · Bed 7',
    bagLabel: 'LR',
    mapTarget: 65,
    teaching: '<b>Hypotension is a LATE sign.</b> Tachycardia, a narrow pulse pressure and a <b>shock index &gt; 0.9</b> come first.',
    pearls: [
      { icon: 'heart', text: '<b>No tachycardia ≠ no shock.</b> Beta-blockers, calcium-channel blockers, pacemakers, elderly, athletes, pregnancy and hypothermia blunt the HR. Trend the whole picture.' },
      { icon: 'gauge', text: '<b>Shock index</b> = HR ÷ SBP. Normal 0.5–0.7; <b>&gt; 0.9</b> = look for hidden bleeding.' }
    ],
    extras: ['pp', 'si', 'uo', 'cr', 'temp'],
    hemo: { title: 'Central line / PA catheter', keys: ['cvp', 'pawp', 'ci', 'svr', 'scvo2'] },
    ranges: {
      hr: { lo: 60, hi: 100, critLo: 40, critHi: 120 },
      map: { lo: 70, hi: 105, critLo: 65 },
      spo2: { lo: 94, critLo: 90 },
      rr: { lo: 12, hi: 20, critLo: 8, critHi: 29 },
      temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
      uo: { lo: 35, critLo: 20 },
      cr: { hi: 2, critHi: 4 },
      pp: { lo: 30, critLo: 20 },
      lact: { hi: 2, critHi: 4 },
      si: { hi: 0.9, critHi: 1.3 },
      cvp: { lo: 2, hi: 6 }, pawp: { lo: 8, hi: 12 }, ci: { lo: 2.5, hi: 4.0, critLo: 2.0 }, svr: { lo: 800, hi: 1200 }, scvo2: { lo: 70, hi: 80, critLo: 60 }
    },
    stages: [
      { id: 'n', label: 'Normal', short: 'Normal', col: 'N', sub: 'baseline', sev: 'normal',
        vitals: { hr: 78, sbp: 122, dbp: 78, spo2: 98, rr: 16, temp: 36.9, uo: 60, cr: 1.5, pleth: 1, cvp: 4, pawp: 10, ci: 3.0, svr: 1000, scvo2: 75 },
        patient: { pallor: 0, mottle: 0, sweat: 0, cyan: 0, mental: 0, neck: 0, urine: 0.6, conc: 0.1, dry: 0 },
        info: { loss: '0%', ml: '—', hr: '60–100', sbp: 'Normal', pp: 'Normal (~40)', rr: '12–20', uo: '≥ 0.5 mL/kg/h', mental: 'Calm, oriented', bd: '0 to −2', blood: '—' } },
      { id: 'c1', label: 'Class I', short: 'I', sub: '< 15%', sev: 'mild',
        vitals: { hr: 96, sbp: 128, dbp: 84, spo2: 98, rr: 18, temp: 36.8, uo: 42, cr: 1.8, pleth: 0.9, cvp: 3, pawp: 9, ci: 2.9, svr: 1150, scvo2: 72 },
        patient: { pallor: 0.15, mottle: 0, sweat: 0.1, cyan: 0, mental: 1, neck: -0.15, urine: 0.45, conc: 0.3, dry: 0.15 },
        info: { loss: '< 15%', ml: '< 750 mL', hr: '< 100', sbp: 'Normal', pp: 'Normal or ↑', rr: '14–20', uo: '> 30 mL/h', mental: 'Slightly anxious', bd: '0 to −2', blood: 'Monitor' } },
      { id: 'c2', label: 'Class II', short: 'II', sub: '15–30%', sev: 'moderate',
        vitals: { hr: 114, sbp: 118, dbp: 92, spo2: 97, rr: 24, temp: 36.6, uo: 25, cr: 3, pleth: 0.62, cvp: 2, pawp: 7, ci: 2.5, svr: 1400, scvo2: 66 },
        patient: { pallor: 0.42, mottle: 0.05, sweat: 0.45, cyan: 0, mental: 2, neck: -0.55, urine: 0.28, conc: 0.55, dry: 0.45 },
        info: { loss: '15–30%', ml: '750–1500 mL', hr: '100–120', sbp: 'Normal', pp: '↓ Narrow', rr: '20–30', uo: '20–30 mL/h', mental: 'Mildly anxious', bd: '−2 to −6', blood: 'Possible' } },
      { id: 'c3', label: 'Class III', short: 'III', sub: '31–40%', sev: 'severe', tag: 'BP falls',
        vitals: { hr: 132, sbp: 82, dbp: 62, spo2: 94, rr: 32, temp: 36.2, uo: 10, cr: 4, pleth: 0.38, cvp: 1, pawp: 5, ci: 2.0, svr: 1650, scvo2: 58 },
        patient: { pallor: 0.72, mottle: 0.3, sweat: 0.8, cyan: 0.1, mental: 3, neck: -0.85, urine: 0.12, conc: 0.8, dry: 0.65 },
        info: { loss: '31–40%', ml: '1500–2000 mL', hr: '120–140', sbp: '↓ Decreased', pp: '↓ Narrow', rr: '30–40', uo: '5–15 mL/h', mental: 'Anxious, confused', bd: '−6 to −10', blood: 'Yes' } },
      { id: 'c4', label: 'Class IV', short: 'IV', sub: '> 40%', sev: 'critical', tag: 'Life-threatening',
        vitals: { hr: 148, sbp: 64, dbp: 50, spo2: 89, rr: 38, temp: 35.6, uo: 2, cr: 6, pleth: 0.16, cvp: 0, pawp: 3, ci: 1.6, svr: 1800, scvo2: 50 },
        patient: { pallor: 1, mottle: 0.85, sweat: 1, cyan: 0.45, mental: 4, neck: -1, urine: 0.03, conc: 1, dry: 0.85 },
        info: { loss: '> 40%', ml: '> 2000 mL', hr: '> 140', sbp: '↓↓ Greatly decreased', pp: '↓ Narrow', rr: '> 35', uo: 'Negligible', mental: 'Confused, lethargic', bd: 'below −10', blood: 'Massive transfusion protocol' } }
    ],
    infoRows: [
      { key: 'loss', label: 'Blood loss' }, { key: 'ml', label: 'Volume (70 kg)' }, { key: 'hr', label: 'Heart rate' },
      { key: 'sbp', label: 'Systolic BP' }, { key: 'pp', label: 'Pulse pressure' }, { key: 'rr', label: 'Resp. rate' },
      { key: 'uo', label: 'Urine output' }, { key: 'mental', label: 'Mental status' },
      { key: 'bd', label: 'Base deficit (mEq/L)' }, { key: 'blood', label: 'Blood products' }
    ],
    signs: [
      { label: 'Anxiety, restlessness', from: 1, early: true },
      { label: 'Tachycardia > 100', from: 2, early: true },
      { label: 'Narrow pulse pressure', from: 2, early: true },
      { label: 'Shock index > 0.9', from: 2, early: true },
      { label: 'Tachypnea', from: 2 },
      { label: 'Cool, pale, clammy skin', from: 2 },
      { label: 'Cap refill > 2 s', from: 2 },
      { label: 'UO < 0.5 mL/kg/h', from: 2 },
      { label: 'Hypotension', from: 3, late: true },
      { label: 'Confusion, lethargy', from: 3, late: true },
      { label: 'Mottling, anuria', from: 4, late: true }
    ],
    // zoomed insets (crop of the same patient drawing, viewBox x y w h)
    zoom: [
      { label: 'Face + neck', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Hand', icon: 'hand', viewBox: '318 186 80 60' }
    ],
    // x,y = pin; ax,ay = point on the body (leader line). viewBox 640 x 420.
    hotspots: [
      { id: 'mental', x: 150, y: 78, ax: 190, ay: 116, icon: 'brain', title: 'Mental status', short: 'Mental',
        look: ['Restless → anxious → confused → lethargic', 'Often the first sign of ↓ brain perfusion'],
        now: ['Calm, oriented', 'Slightly anxious', 'Mildly anxious, restless', 'Anxious, confused', 'Confused, lethargic'] },
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'hand', title: 'Skin', short: 'Skin',
        look: ['Pale, cool, clammy = SNS vasoconstriction', 'Mottling = late; starts at knees and extremities'],
        now: ['Warm, pink, dry', 'Slightly pale, cool', 'Pale, cool, clammy', 'Cold, clammy, ashen', 'Cold, ashen; mottled limbs'] },
      { id: 'mouth', x: 146, y: 170, ax: 200, ay: 154, icon: 'face', title: 'Mucous membranes', short: 'Mucosa',
        look: ['Dry mouth and lips, thirst', 'Sunken eyes = fluid loss'],
        now: ['Moist, pink', 'Slightly dry, thirsty', 'Dry, thirsty', 'Very dry, pale lips', 'Dry, cracked, dusky lips'] },
      { id: 'neck', x: 196, y: 228, ax: 210, ay: 174, icon: 'user', title: 'Neck veins', short: 'Neck veins',
        look: ['Flat neck veins = low preload (↓ CVP)', 'JVD = overload, cardiogenic or obstructive'],
        now: ['Visible, normal', 'Normal', 'Flat when supine', 'Flat', 'Flat, collapsed'] },
      { id: 'breath', x: 304, y: 150, ax: 272, ay: 190, icon: 'lungs', title: 'Breathing', short: 'Breathing',
        look: ['↑ RR from SNS + blowing off CO₂ (acidosis)', 'Lungs should be clear (crackles = overload)'],
        now: ['RR 16, easy', 'RR 18, easy', 'RR 24, tachypneic', 'RR 32, labored', 'RR 38, shallow, air hunger'] },
      { id: 'pulse', x: 330, y: 254, ax: 342, ay: 216, icon: 'pulse', title: 'Peripheral pulses', short: 'Pulses',
        look: ['Weak, thready, rapid', 'Compare radial vs. central (femoral, carotid)'],
        now: ['2+ strong, regular', '2+, slightly fast', '1+, fast', '1+ weak, thready', 'Radial absent, weak central'] },
      { id: 'cap', x: 396, y: 178, ax: 380, ay: 210, icon: 'hand', title: 'Capillary refill', short: 'Cap refill', demo: 'caprefill',
        look: ['Press nail bed 5 s, release, count', 'Normal < 2 s; delayed = vasoconstriction'],
        now: ['< 2 s', '~ 2 s', '~ 3 s, delayed', '~ 4 s, delayed', '> 5 s'] },
      { id: 'urine', x: 396, y: 330, icon: 'drop', title: 'Urine output', short: 'Urine',
        look: ['Goal ≥ 0.5 mL/kg/h (≈ 35 mL/h at 70 kg)', 'Dark, small volume = ADH + aldosterone at work', 'BUN:Cr > 20:1 suggests prerenal'],
        now: ['60 mL/h, pale yellow', '~ 40 mL/h', '20–30 mL/h, darker', '5–15 mL/h, dark amber', 'Negligible'] }
    ]
  };

  /* ---------- c) inside the body ---------- */
  D.body = { gauge: { label: 'Vol', color: '#c92a2a' }, steps: [
    { title: '1 · Volume is lost', text: 'Less blood returns to the heart → ↓ preload → ↓ stroke volume.',
      parts: ['veins', 'heart'], state: { vol: 0.75, hr: 78 },
      callouts: [{ part: 'veins', text: '↓ venous return (CVP falls)' }, { part: 'heart', text: 'Less filling → ↓ SV' }],
      chain: ['↓ Volume', '↓ Preload', '↓ SV', '↓ CO', '↓ BP'] },
    { title: '2 · Baroreceptors fire', text: 'Carotid and aortic stretch receptors sense the drop and alert the brainstem.',
      parts: ['baro', 'brain'], state: { vol: 0.75, hr: 80, signals: ['sns'] },
      callouts: [{ part: 'baro', text: '↓ stretch detected' }, { part: 'brain', text: 'Vasomotor center turns on the SNS' }],
      chain: ['↓ Stretch', 'Brainstem', 'SNS on'] },
    { title: '3 · Sympathetic surge', text: 'Adrenal medulla releases epinephrine + norepinephrine.',
      parts: ['adrenalM', 'heart'], state: { vol: 0.74, hr: 108, signals: ['sns'] },
      callouts: [{ part: 'adrenalM', text: 'Epinephrine + norepinephrine' }, { part: 'heart', text: '↑ HR, ↑ contractility' }],
      chain: ['SNS', 'Catecholamines', '↑ HR', '↑ Contractility'] },
    { title: '4 · The heart compensates', text: 'CO = HR × SV. SV is falling; HR rises but only partly offsets it.',
      parts: ['heart'], state: { vol: 0.72, hr: 124, signals: ['sns'] },
      callouts: [{ part: 'heart', text: 'Tachycardia = early sign' }],
      chain: ['↓ SV', '↑ HR', 'CO partly held'] },
    { title: '5 · Vessels constrict', text: 'Arterioles squeeze → ↑ SVR holds the BP. Diastolic BP holds → pulse pressure narrows.',
      parts: ['aorta', 'skin'], state: { vol: 0.7, hr: 124, constrict: 1, signals: ['sns'] },
      callouts: [{ part: 'aorta', text: '↑ SVR (afterload)' }, { part: 'skin', text: 'Cool, pale, slow cap refill' }],
      chain: ['α₁ vasoconstriction', '↑ SVR', '↑ DBP', 'Narrow PP'] },
    { title: '6 · Blood is shunted', text: 'Flow is diverted away from skin, gut and kidneys toward heart and brain.',
      parts: ['brain', 'heart', 'gut', 'kidneys', 'skin'], state: { vol: 0.7, hr: 124, constrict: 1, shunt: 1 },
      callouts: [{ part: 'brain', text: 'Protected' }, { part: 'heart', text: 'Protected' }, { part: 'gut', text: '↓ flow → ileus, GI ischemia' }, { part: 'kidneys', text: '↓ flow → ↓ urine' }, { part: 'skin', text: 'Cold, clammy' }],
      chain: ['Skin, gut, kidneys ↓', 'Heart + brain ↑'] },
    { title: '7 · RAAS', text: 'Low kidney flow → renin → angiotensin II → aldosterone.',
      parts: ['kidneys', 'liver', 'lungs', 'adrenalC'], state: { vol: 0.7, hr: 122, constrict: 1, shunt: 1, signals: ['raas'] },
      callouts: [{ part: 'kidneys', text: 'Renin released' }, { part: 'liver', text: 'Angiotensinogen → Ang I' }, { part: 'lungs', text: 'ACE: Ang I → Ang II' }, { part: 'adrenalC', text: 'Aldosterone: keeps Na⁺ + H₂O, excretes K⁺' }],
      chain: ['Renin', 'Angiotensin I', 'ACE (lungs)', 'Angiotensin II', 'Vasoconstriction + aldosterone', 'Na⁺/H₂O kept, K⁺ lost'] },
    { title: '8 · ADH', text: 'Posterior pituitary releases ADH → kidneys hold water → small, dark urine.',
      parts: ['pituitary', 'kidneys'], state: { vol: 0.7, hr: 122, constrict: 1, shunt: 1, signals: ['adh'] },
      callouts: [{ part: 'pituitary', text: 'ADH (vasopressin) released' }, { part: 'kidneys', text: 'Water reabsorbed → ↓ UO' }],
      chain: ['↓ Volume / ↑ osmolality', 'ADH', 'H₂O reabsorbed', '↓ UO, concentrated'] },
    { title: '9 · Compensation fails', text: 'Losses continue → CO and BP fall → cells go anaerobic → organ failure.',
      parts: ['heart', 'brain', 'kidneys'], state: { vol: 0.52, hr: 150, constrict: 1, shunt: 1, fail: true, contractility: 0.3 },
      callouts: [{ part: 'heart', text: 'Too fast to fill: SV + CO fall' }, { part: 'brain', text: 'Confusion → lethargy' }, { part: 'kidneys', text: 'AKI' }],
      chain: ['↓ CO', 'Hypotension', 'Anaerobic metabolism', 'Lactic acidosis', 'MODS'] }
  ] };

  /* ---------- c2) close-up: artery / capillary / vein / heart, per stage ---------- */
  D.vessels = {
    title: 'Zoom in: vessels + heart',
    stages: [
      { label: 'Normal', short: 'N', sev: 'normal', hr: 78, art: 0, vein: 1, refill: 0, lv: 1,
        tags: { artery: 'Normal tone', cap: 'Balanced', vein: 'Full, round', heart: 'Normal filling' } },
      { label: 'Class I', short: 'I', sev: 'mild', hr: 96, art: 0.25, vein: 0.8, refill: 0.3, lv: 0.88,
        tags: { artery: 'Slight squeeze', cap: 'Fluid pulled in', vein: 'Less full', heart: 'Slightly less fill' } },
      { label: 'Class II', short: 'II', sev: 'moderate', hr: 114, art: 0.55, vein: 0.55, refill: 0.65, lv: 0.7,
        tags: { artery: 'Constricted · ↑ SVR', cap: 'Refill from tissues', vein: 'Flattening · ↓ CVP', heart: '↓ Preload · ↓ SV' } },
      { label: 'Class III', short: 'III', sev: 'severe', hr: 132, art: 0.8, vein: 0.3, refill: 0.85, lv: 0.5,
        tags: { artery: 'Tight · ↑↑ SVR', cap: 'Maximal refill', vein: 'Flat · CVP low', heart: 'Under-filled' } },
      { label: 'Class IV', short: 'IV', sev: 'critical', hr: 148, art: 1, vein: 0.12, refill: 0.5, lv: 0.3,
        tags: { artery: 'Maximal squeeze', cap: 'Refill can\'t keep up', vein: 'Collapsed', heart: 'Nearly empty · ↓↓ CO' } }
    ]
  };

  /* CO = HR × SV: HR rises only partly, so CO drifts down from Class II on; ↑ SVR holds BP for a while. */
  D.co = {
    title: 'Role of the heart',
    label: 'Blood volume lost',
    max: 50,
    model: function (f) {
      var sv = 70 * (1 - 1.7 * f);
      var hr = Math.min(150, 72 + 150 * f);
      if (hr > 140) sv = sv * (1 - (hr - 140) * 0.012);
      sv = Math.max(8, sv);
      var co = hr * sv / 1000;
      var r = { hr: hr, sv: sv };
      if (f < 0.05) { r.note = 'Normal: no compensation needed.'; r.sev = 'normal'; }
      else if (co >= 4) { r.note = 'Compensating: HR rises but cannot fully offset the falling SV. Vasoconstriction (↑ SVR) holds the BP.'; r.sev = 'moderate'; }
      else { r.note = 'Decompensated: CO falls → BP drops. A very fast HR leaves less time to fill.'; r.sev = 'critical'; }
      return r;
    }
  };

  /* ---------- d) cell level ---------- */
  D.cell = {
    points: [
      { o2: 0, lactate: 12, ph: 6.95 }, { o2: 15, lactate: 9, ph: 7.05 }, { o2: 30, lactate: 5.5, ph: 7.18 },
      { o2: 50, lactate: 3, ph: 7.3 }, { o2: 70, lactate: 1.4, ph: 7.38 }, { o2: 100, lactate: 1.0, ph: 7.4 }
    ],
    phases: [
      { min: 70, label: 'Aerobic', chip: 'Aerobic', atp: '36–38', sev: 'normal', mito: 'on', text: 'O₂ in → mitochondria make plenty of ATP.' },
      { min: 45, label: 'O₂ debt', chip: 'O₂ debt', atp: '↓ falling', sev: 'mild', mito: 'mixed', text: 'Not enough O₂ → some glucose ends as lactate.' },
      { min: 25, label: 'Anaerobic', chip: 'Anaerobic · lactate', atp: '2', sev: 'moderate', mito: 'off', text: 'No O₂ → only 2 ATP. Pyruvate → lactate → metabolic acidosis.' },
      { min: 10, label: 'Pump failure', chip: 'Na⁺/K⁺ pump fails', atp: '2', sev: 'severe', mito: 'off', pumpFail: true, swell: 1, text: 'No ATP for the Na⁺/K⁺ pump → Na⁺ + water rush in → cell swells.' },
      { min: 0, label: 'Cell death', chip: 'Lysis → MODS', atp: '0', sev: 'critical', mito: 'off', pumpFail: true, swell: 1.25, lysis: true, text: 'Membrane ruptures → enzymes + inflammation → MODS.' }
    ]
  };

  /* ---------- e) fix it ---------- */
  D.fix = { steps: [
    { icon: 'eye', title: 'Recognize', bullets: ['Tachycardia + narrow pulse pressure + anxiety = <b>early</b>', 'Shock index &gt; 0.9, ↓ UO, cool skin, ↑ lactate', 'Do not wait for hypotension'] },
    { icon: 'phone', title: 'Call for help', bullets: ['Rapid response / provider now', 'SBAR: source, vitals, trend', 'Hemorrhage → activate massive transfusion protocol'] },
    { icon: 'syringe', title: 'Access', visual: 'gauges', bullets: ['2 large-bore PIVs: <b>14–16 G</b>', 'No access fast? → <b>IO</b>', 'Short + wide = fastest flow'] },
    { icon: 'bandage', title: 'Stop the source', bullets: ['Direct pressure / tourniquet', 'Surgery or IR embolization', 'GI bleed → endoscopy; reverse anticoagulants per orders', 'Fluid loss → treat the cause'] },
    { icon: 'legs', title: 'Position', visual: 'plr', bullets: ['Keep <b>supine</b>', '<b>PLR = a TEST</b> of fluid responsiveness (~150–300 mL, ~1 min, reversible), not a treatment', 'No PLR with pelvic / spine / leg fracture or ↑ ICP'], warn: '<b>Trendelenburg is not recommended</b> — little benefit, impairs breathing.' },
    { icon: 'lungs', title: 'Oxygen', bullets: ['O₂ to keep SpO₂ ≥ 94% (per protocol)', 'Protect the airway if LOC falls', 'DO₂ needs Hgb + SaO₂ + flow'] },
    { icon: 'flask', title: 'Labs', bullets: ['CBC (Hgb <b>lags</b> early!), type & crossmatch', 'Lactate, ABG / base deficit', 'Coags, BMP, ionized Ca²⁺'] },
    { icon: 'drop', title: 'Fluids / blood', visual: 'mtp', bullets: ['Bleeding → <b>blood early</b> (~1:1:1), limit crystalloid (≤ 1 L)', 'Non-hemorrhagic → isotonic crystalloid bolus', 'Warm all fluids and blood'], warn: '<b>Vasopressors are not first-line</b> — fill the tank first.' },
    { icon: 'refresh', title: 'Reassess', bullets: ['After every bolus: HR, MAP ≥ 65, UO, mentation, cap refill', 'Lactate clearance', 'PLR / SV ↑ ≥ 10–15% = responsive; not responsive + perfused → stop'] }
  ] };

  D.tiles = [
    { icon: 'gauge', sev: 'moderate', title: 'Permissive hypotension', big: 'SBP 80–90', text: 'Trauma bleeding, until surgical control. <b>Not in TBI</b> (keep SBP ≥ 100–110).' },
    { icon: 'syringe', sev: 'severe', title: 'Vasopressors?', big: 'Tank first', text: 'Hypovolemia is a contraindication to norepinephrine until volume is replaced.' },
    { icon: 'clock', sev: 'info', title: 'TXA (trauma)', big: '≤ 3 h', text: 'Within 3 h of injury, per protocol.<details class="tile-more"><summary>Dose</summary>e.g., 1 g IV over 10 min, then 1 g over 8 h (CRASH-2).</details>' },
    { icon: 'thermo', sev: 'mild', title: 'Keep warm', big: '> 36 °C', text: 'Warmer for fluids and blood. Hypothermia &lt; 35 °C slows clotting enzymes and platelets → more bleeding.' }
  ];

  D.triad = {
    title: 'Lethal triad (trauma)', center: 'Death spiral', intro: 'Tap a corner. Each one makes the other two worse.',
    corners: [
      { icon: 'snow', label: 'Hypothermia', points: ['Cold fluids, exposure, ↓ heat production', 'Slows clotting enzymes and platelets', 'Prevent: warmer for fluids and blood, warm blankets'] },
      { icon: 'ph', label: 'Acidosis', points: ['Anaerobic metabolism → lactate', 'Large-volume NS → hyperchloremic acidosis', 'Fix: restore perfusion; follow lactate + base deficit'] },
      { icon: 'clot', label: 'Coagulopathy', points: ['Factors lost and diluted by crystalloid', 'Worse when cold and acidotic', 'Fix: balanced transfusion, TXA, Ca²⁺, fibrinogen'] }
    ]
  };

  /* ---------- f) fluids ---------- */
  D.fluids = {
    items: [
      { id: 'ns', name: '0.9% NaCl', kind: 'crystalloid', tag: 'Isotonic crystalloid', tonic: 'Isotonic (308)', color: '#d0ebff', fill: 0.8,
        dist: { iv: 250, is: 750, ic: 0 },
        use: ['Non-hemorrhagic losses (vomiting, diarrhea)', 'The only crystalloid for the blood transfusion line', 'Vomiting with hypochloremic alkalosis'],
        se: ['Hyperchloremic metabolic acidosis (large volumes)', 'Acidosis shifts K⁺ out of cells', 'Hypernatremia', 'Fluid overload, edema'],
        watch: ['Cl⁻ and HCO₃⁻ on BMP', 'Lung sounds, SpO₂, edema', 'I&O, daily weight'],
        comp: { na: 154, cl: 154, k: 0, ca: 0, other: '—' } },
      { id: 'lr', name: "Lactated Ringer's", kind: 'crystalloid', tag: 'Balanced crystalloid', tonic: 'Isotonic (~273)', color: '#e7f5ff', fill: 0.8,
        dist: { iv: 240, is: 720, ic: 40 },
        use: ['Common first choice for resuscitation', 'Trauma, burns, surgical losses', 'Less acidosis than NS'],
        se: ['Contains <b>K⁺ 4 mEq/L</b> (small amount; does not usually worsen hyperkalemia)', 'Has <b>Ca²⁺</b> — not in the same line as blood', 'Lactate is cleared by the liver — caution in severe liver failure', 'Slightly hypotonic — caution in TBI'],
        watch: ['K⁺ and lactate trend', 'Line compatibility with blood', 'Lung sounds, edema'],
        comp: { na: 130, cl: 109, k: 4, ca: 3, other: 'Lactate 28' } },
      { id: 'pl', name: 'Plasma-Lyte A', kind: 'crystalloid', tag: 'Balanced crystalloid', tonic: 'Isotonic (294)', color: '#e3fafc', fill: 0.8,
        dist: { iv: 250, is: 750, ic: 0 },
        use: ['Balanced alternative to LR or NS', 'No Ca²⁺', 'Less hyperchloremia than NS'],
        se: ['Fluid overload', 'Contains K⁺ 5 and Mg²⁺', 'Cost; not stocked everywhere'],
        watch: ['Lung sounds, edema', 'K⁺, Mg²⁺'],
        comp: { na: 140, cl: 98, k: 5, ca: 0, other: 'Mg 3, acetate 27, gluconate 23' } },
      { id: 'alb', name: 'Albumin 5%', kind: 'colloid', tag: 'Colloid', tonic: 'Iso-oncotic', color: '#fff3bf', fill: 0.7,
        dist: { iv: 800, is: 200, ic: 0 },
        use: ['Add-on when large crystalloid volumes are needed', 'Not first-line in hypovolemia', 'Often used in cirrhosis / liver failure, per provider'],
        se: ['Costly, blood-derived', 'Fluid overload (expands fast)', 'Rare allergic reaction'],
        watch: ['Lung sounds, SpO₂, JVD', 'BP response', 'Infusion reaction'] },
      { id: 'prbc', name: 'PRBCs', kind: 'blood', tag: 'Blood product', tonic: 'Isotonic', color: '#c92a2a', fill: 0.85,
        dist: { iv: 1000, is: 0, ic: 0 },
        use: ['Hemorrhage: restores volume <b>and</b> O₂ carrying', 'Massive transfusion ≈ 1:1:1 with plasma + platelets', 'Hgb lags early — treat the bleeding'],
        se: ['Transfusion reactions (hemolytic, febrile, allergic)', '<b>TACO</b> (overload), <b>TRALI</b> (lung injury)', 'Citrate → <b>↓ ionized Ca²⁺</b>', 'Hyperkalemia, hypothermia'],
        watch: ['Vitals: baseline, 15 min, per policy', 'Fever, chills, back pain, dyspnea, hives = reaction', '<b>Reaction → STOP</b>, keep vein open with NS (new tubing), notify provider + blood bank, return bag/tubing', 'iCa²⁺, K⁺, temp; blood warmer', 'Only 0.9% NaCl in the line'] },
      { id: 'ffp', name: 'Plasma + platelets', kind: 'blood', tag: 'Massive transfusion', tonic: 'Isotonic', color: '#ffd43b', fill: 0.75,
        dist: { iv: 1000, is: 0, ic: 0 },
        use: ['Massive transfusion ~1:1:1 (plasma : platelets : RBC)', 'Replaces clotting factors', 'Cryo if fibrinogen low'],
        se: ['TACO, TRALI', 'Allergic reactions', 'Platelets: bacterial contamination risk', 'Citrate → hypocalcemia'],
        watch: ['Plasma: ABO-compatible; <b>AB = universal donor</b> (reverse of RBCs)', 'Platelets: room temp, <b>never refrigerate</b>; warmer per policy', 'PT/INR, fibrinogen, platelets (TEG/ROTEM if available)', 'iCa²⁺ — replace per protocol'] },
      { id: 'd5w', name: 'D5W', kind: 'avoid', tag: 'Not for shock', tonic: 'Hypotonic in the body', color: '#f1f3f5', fill: 0.8,
        dist: { iv: 80, is: 250, ic: 670 },
        use: ['Free water: moves <b>into cells</b>', 'Only ~8% stays in vessels', 'For hypernatremia or as a carrier — not shock'],
        se: ['Hyperglycemia', 'Hyponatremia', 'Cerebral edema'],
        watch: ['Na⁺, glucose', 'Neuro checks'],
        comp: { na: 0, cl: 0, k: 0, ca: 0, other: 'Dextrose 50 g/L' } },
      { id: 'half', name: '0.45% NaCl', kind: 'avoid', tag: 'Not for shock', tonic: 'Hypotonic', color: '#f1f3f5', fill: 0.8,
        dist: { iv: 170, is: 500, ic: 330 },
        use: ['Hypotonic: shifts into cells', 'Poor volume expander', 'For maintenance / hypernatremia — not shock'],
        se: ['Hyponatremia', 'Cerebral edema', 'Cell swelling'],
        watch: ['Na⁺', 'Neuro checks'],
        comp: { na: 77, cl: 77, k: 0, ca: 0, other: '—' } },
      { id: 'hes', name: 'Hetastarch (HES)', kind: 'avoid', tag: 'Avoid', tonic: 'Synthetic colloid', color: '#f1f3f5', fill: 0.8,
        dist: { iv: 900, is: 100, ic: 0 },
        use: ['Synthetic starch: harm outweighs benefit', 'FDA boxed warning: ↑ mortality, AKI, bleeding', 'Not for critically ill, sepsis or trauma resuscitation'],
        se: ['AKI, need for dialysis', 'Coagulopathy, bleeding', '↑ Mortality'],
        watch: ['Question the order', 'Creatinine, UO, bleeding'] }
    ],
    scenarios: [
      { id: 'trauma', label: 'Trauma, bleeding', icon: 'car', picks: ['prbc', 'ffp'], avoid: ['hes', 'd5w', 'half'],
        note: 'Blood products early (~1:1:1), crystalloid ≤ 1 L, warm everything, TXA ≤ 3 h, permissive hypotension until bleeding controlled (not in TBI).' },
      { id: 'gi', label: 'GI bleed', icon: 'gi', picks: ['prbc', 'lr'], avoid: ['hes', 'd5w', 'half'],
        note: 'Crystalloid only as a bridge; PRBCs per protocol; urgent endoscopy; reverse anticoagulants per orders. Once stable: transfuse to Hgb ~7 (8 if CAD); do not over-transfuse varices. Per orders: IV PPI; varices → octreotide + antibiotics. TXA not routine.' },
      { id: 'vd', label: 'Vomiting / diarrhea', icon: 'droplets', picks: ['lr', 'ns'], avoid: ['d5w', 'half', 'hes'],
        note: 'Isotonic crystalloid bolus (e.g., 500–1000 mL), then reassess. Replace K⁺. Vomiting → NS corrects hypochloremic alkalosis.' },
      { id: 'burn', label: 'Burns', icon: 'flame', picks: ['lr'], avoid: ['d5w', 'half', 'hes'],
        note: 'LR is the classic burn fluid; burn formula guides the first 24 h; titrate to UO ≥ 0.5 mL/kg/h (adult).' },
      { id: 'dka', label: 'DKA', icon: 'cube', picks: ['ns', 'lr'], avoid: ['hes'],
        note: 'Isotonic crystalloid first. Insulin once K⁺ ≥ 3.3. Add dextrose as glucose falls (per protocol).' },
      { id: 'k', label: 'High K⁺', icon: 'warn', picks: ['lr', 'pl'], avoid: ['hes'],
        note: 'Balanced crystalloid (LR / Plasma-Lyte) is acceptable: its small K⁺ does not usually raise serum K⁺. Large NS volumes → hyperchloremic acidosis → K⁺ shifts out of cells. Follow K⁺, treat the cause.' },
      { id: 'liver', label: 'Severe liver failure', icon: 'flask', picks: ['alb'], avoid: ['hes'],
        note: 'Caution with LR (the liver clears lactate). Albumin often used, per provider. Follow lactate, glucose and Na⁺.' }
    ]
  };

  /* ---------- g) bolus simulator (deterministic teaching model) ----------
   * Effective intravascular volume per action: crystalloid 500 mL → ~125 mL stays (≈ 1/4, as in the fluids panel),
   * PRBC ~330 mL, plasma ~250 mL. Vitals come from the bedside stages via ShockUI.simKit.stageInterp. */
  var ANCH_F = [0, 0.1, 0.22, 0.35, 0.46];
  function kit() { return window.ShockUI.simKit; }
  function stageInterp(f, group, key) { return kit().stageInterp(D.bedside.stages, ANCH_F, f, group, key); }
  function lactTarget(f) { return 1 + Math.max(0, f - 0.08) * 16; }
  function bleed(st) { if (st.bleeding) { st.deficit += 250; st.hgb -= 0.3; } }
  function fill(st, ml) {
    // ml of effective intravascular volume added; anything beyond the deficit is overload
    var used = Math.min(st.deficit, ml);
    st.deficit -= used;
    st.excess += ml - used;
  }
  function vmsg(st, pre) {
    var v = D.sim.derive(st).vitals;
    return pre + ' → HR ' + Math.round(v.hr) + ', MAP ' + Math.round(kit().map(v)) + ', UO ' + Math.round(v.uo) + ' mL/h';
  }

  D.sim = {
    weight: 70,
    ranges: D.bedside.ranges,
    monitor: { extras: ['pp', 'si', 'uo', 'cr', 'lact'], title: 'Bolus simulator' },
    labels: { checks: 'Reassess after every bolus' },
    scenarios: [
      { id: 'hem', label: 'Trauma: bleeding', sub: 'Class III', hem: true, bleeding: true, deficit: 1750, hgb: 9.8, bag: 'LR',
        start: 'MVC, pelvic fracture. HR 130s, BP 80s/60s. Two 14 G IVs in. Still bleeding.' },
      { id: 'gi', label: 'Vomiting / diarrhea', sub: 'no bleeding', hem: false, bleeding: false, deficit: 900, hgb: 15.8, bag: 'LR',
        start: 'Day 3 of gastroenteritis. Dry, restless. HR ~108, BP ~120/89 (narrow PP), UO ~30 mL/h. No bleeding.' }
    ],
    actions: [
      { id: 'lr', label: '500 mL LR bolus', icon: 'drop', kind: 'fluid' },
      { id: 'ns', label: '500 mL NS bolus', icon: 'drop', kind: 'fluid' },
      { id: 'prbc', label: '1 unit PRBC', icon: 'blood', kind: 'blood' },
      { id: 'ffp', label: '1 unit plasma', icon: 'blood', kind: 'blood' },
      { id: 'ctrl', label: 'Control bleeding', icon: 'bandage', kind: 'key', enabled: function (s) { return s.hem && s.bleeding; } },
      { id: 'plr', label: 'Passive leg raise', icon: 'legs', kind: 'test' },
      { id: 'ca', label: 'Give calcium', icon: 'syringe', kind: 'test' }
    ],
    init: function (s) {
      var st = { hem: s.hem, bleeding: s.bleeding, deficit: s.deficit, excess: 0, cryst: 0, rbc: 0, ffp: 0, hgb: s.hgb,
        ica: 1.16, inr: s.hem ? 1.4 : 1.1, cl: 104, hco3: s.hem ? 19 : 20, temp: s.hem ? 35.9 : 36.8, t: 0, plr: null, bag: s.bag };
      st.lact = lactTarget(st.deficit / 5000); st.lact0 = st.lact;
      return st;
    },
    act: function (st, a) {
      var msg, sev = 'info';
      if (a === 'lr' || a === 'ns') {
        st.cryst += 500; st.t += 15; st.bag = a === 'lr' ? 'LR' : 'NS';
        fill(st, 125);                      // ~1/4 of 500 mL stays intravascular; the rest goes interstitial (edema)
        st.hgb -= 0.35; st.inr += st.hem ? 0.05 : 0; st.temp -= 0.05;
        if (a === 'ns') { st.cl = Math.min(118, st.cl + 2); st.hco3 = Math.max(14, st.hco3 - 1); }
        bleed(st);
        msg = vmsg(st, '+500 mL ' + (a === 'lr' ? 'LR' : 'NS'));
      } else if (a === 'prbc') {
        if (!st.hem) { return { text: 'No bleeding or anemia (Hgb ' + st.hgb.toFixed(1) + '): blood is not indicated here.', sev: 'moderate' }; }
        st.rbc += 1; st.t += 20; fill(st, 330); st.hgb += 0.8; st.ica -= 0.04; st.temp -= 0.05;
        bleed(st);
        msg = vmsg(st, '+1 unit PRBC (warmed)');
      } else if (a === 'ffp') {
        if (!st.hem) { return { text: 'No bleeding or coagulopathy: plasma is not indicated here.', sev: 'moderate' }; }
        st.ffp += 1; st.t += 20; fill(st, 250); st.inr = Math.max(1.0, st.inr - 0.15); st.ica -= 0.03;
        bleed(st);
        msg = vmsg(st, '+1 unit plasma');
      } else if (a === 'ctrl') {
        st.bleeding = false; st.t += 30;
        msg = 'Bleeding controlled (OR / IR). Now volume can catch up.'; sev = 'normal';
      } else if (a === 'plr') {
        if (st.hem) {
          return { text: '<b>Avoid PLR</b> with a pelvic fracture' + (st.bleeding ? ' / active hemorrhage: stop the source, give blood.' : ': use other dynamic measures (e.g., SV / pulse-pressure variation, a small fluid challenge with SV monitoring).'), sev: 'severe' };
        }
        st.t += 2;
        st.plr = st.deficit > 300;
        msg = st.plr ? 'PLR (test): SV ↑ ~18% → fluid responsive. More volume may help.' : 'PLR (test): SV ↑ < 10% → not fluid responsive. Stop boluses, reassess.';
        sev = st.plr ? 'info' : 'normal';
        return { text: msg, sev: sev };
      } else if (a === 'ca') {
        if (st.ica < 1.12) { st.ica = 1.16; return { text: 'Calcium given per protocol → iCa²⁺ 1.16 mmol/L.', sev: 'normal' }; }
        return { text: 'iCa²⁺ ' + st.ica.toFixed(2) + ' is normal — calcium not needed.', sev: 'moderate' };
      }
      // lactate moves halfway toward the perfusion target after each timed action
      st.lact = kit().ease(st.lact, lactTarget(st.deficit / 5000), 0.5);
      st.plr = null;
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var f = Math.min(0.5, st.deficit / 5000);
      var v = {};
      ['hr', 'sbp', 'dbp', 'spo2', 'rr', 'uo', 'cr', 'pleth'].forEach(function (k) { v[k] = stageInterp(f, 'vitals', k); });
      var p = {};
      ['pallor', 'mottle', 'sweat', 'cyan', 'mental', 'neck', 'urine', 'conc', 'dry'].forEach(function (k) { p[k] = stageInterp(f, 'patient', k); });
      var ol = Math.min(2, st.excess / 400);             // overload level: rises with every extra bolus
      if (st.ica < 1.0) v.hr += 4;
      if (ol > 0) {                                       // pulmonary edema: HR, RR up and SpO2 down with each bolus
        v.hr += 22 * ol; v.rr += 12 * ol; v.spo2 -= 7 * ol;
      }
      v.temp = st.temp; v.lact = st.lact;
      p.neck = ol > 0.15 ? Math.min(1, p.neck + ol * 1.6) : p.neck;
      p.crackles = ol > 0.25 ? Math.min(1, ol + 0.3) : 0;
      p.edema = Math.min(1, Math.max(0, (st.cryst - 2000) / 3000) + ol * 0.6);
      p.cyan = Math.min(1, p.cyan + ol * 0.5);
      if (ol > 0.25) p.mental = Math.max(p.mental, 2);
      var alerts = [];
      if (st.hem && st.bleeding && (st.cryst + st.rbc + st.ffp) > 0) alerts.push({ sev: 'severe', text: 'Still bleeding: volume can\'t keep up. <b>Stop the source.</b>' });
      if (st.hem && st.bleeding && st.cryst >= 1000) alerts.push({ sev: 'moderate', text: '≥ 1 L crystalloid in hemorrhage (ATLS): <b>switch to blood products.</b>' });
      if (st.hem && st.hgb < 7) alerts.push({ sev: 'severe', text: 'Hgb &lt; 7 g/dL: <b>transfuse PRBC</b> per protocol.' });
      if (ol > 0.25) alerts.push({ sev: 'critical', text: '<b>Fluid overload:</b> crackles, ↓ SpO₂, ↑ RR, JVD, edema. STOP fluids, raise HOB, notify provider.' });
      if (st.ica < 1.05) alerts.push({ sev: 'moderate', text: 'Low ionized Ca²⁺ (citrate from transfusion). Replace per protocol.' });
      if (st.cl >= 110) alerts.push({ sev: 'mild', text: 'Cl⁻ rising, HCO₃⁻ falling: hyperchloremic acidosis from NS. Prefer a balanced fluid.' });
      if (f < 0.06 && ol <= 0.25 && !st.bleeding) alerts.push({ sev: 'normal', text: 'Perfusion restored. Stop boluses, keep reassessing.' });
      var labs = [
        { label: 'Hgb', value: st.hgb.toFixed(1) + ' g/dL', dir: 'low', sev: st.hgb < 7 ? 'critical' : st.hgb < 10 ? 'moderate' : 'normal' },
        { label: 'Lactate', value: st.lact.toFixed(1), dir: 'high', sev: st.lact >= 4 ? 'critical' : st.lact >= 2 ? 'moderate' : 'normal' },
        { label: 'iCa²⁺', value: st.ica.toFixed(2), dir: 'low', sev: st.ica < 1.0 ? 'critical' : st.ica < 1.12 ? 'moderate' : 'normal' },
        { label: 'Cl⁻', value: String(st.cl), dir: 'high', sev: st.cl >= 110 ? 'moderate' : 'normal' },
        { label: 'HCO₃⁻', value: String(st.hco3), dir: 'low', sev: st.hco3 < 18 ? 'critical' : st.hco3 < 22 ? 'moderate' : 'normal' }
      ];
      if (st.hem) labs.push({ label: 'INR', value: st.inr.toFixed(1), dir: 'high', sev: st.inr >= 1.5 ? 'critical' : st.inr > 1.2 ? 'moderate' : 'normal' });
      return {
        vitals: v, patient: p, alerts: alerts, labs: labs, overload: ol,
        totals: [
          { label: 'crystalloid', value: (st.cryst / 1000).toFixed(1) + ' L' },
          { label: 'PRBC', value: st.rbc + ' u' },
          { label: 'plasma', value: st.ffp + ' u' },
          { label: 'elapsed', value: st.t + ' min' }
        ]
      };
    },
    checks: [
      { label: 'HR < 100', hint: 'Falling HR = improving', test: function (v) { return v.hr < 100; } },
      { label: 'MAP ≥ 65', hint: 'Normal MAP 70–105; goal ≥ 65', test: function (v) { return v.dbp + (v.sbp - v.dbp) / 3 >= 65; } },
      { label: 'UO ≥ 0.5 mL/kg/h', hint: '≥ 35 mL/h at 70 kg', test: function (v) { return v.uo >= 35; } },
      { label: 'Mental status', hint: function (v, s, d) { return d.patient.mental < 1.5 ? 'Calm, oriented' : (d.overload > 0.25 ? 'Restless: hypoxia from overload?' : 'Anxious / confused: still under-perfused'); }, test: function (v, s, d) { return d.patient.mental < 1.5; } },
      { label: 'Cap refill < 2 s', hint: 'Warm, pink periphery', test: function (v) { return v.cr < 2; } },
      { label: 'Lactate clearing', hint: '↓ ≥ 10% or < 2 mmol/L', test: function (v, s) { return s.lact < 2 || s.lact <= s.lact0 * 0.9; } },
      // information only — "not responsive" is the right endpoint once perfusion is back, so it is never pass/fail
      { label: 'Fluid responsive? (PLR)',
        hint: function (v, s) { return s.plr === true ? 'Responsive: more volume may help' : s.plr === false ? 'Not responsive: stop boluses' : 'Test with a passive leg raise'; },
        test: function () { return null; } },
      { label: 'Lungs clear, no JVD', hint: 'Crackles / JVD = STOP fluids', test: function (v, s, d) { return d.overload <= 0.25; } }
    ]
  };

  /* ---------- h) quiz ----------
   * CCRN item style: short vignette (vitals where useful) → 4 options → single best answer.
   * plan = test-plan item(s) (TP above), shown after answering. Answer keys re-checked against D.refs. */
  D.quiz = [
    { tag: 'Early signs', plan: [TP.early, TP.shock],
      q: 'A patient is 6 hours post bowel resection. Over 2 hours: HR 84 → 112, BP 124/78 → 118/94, RR 18 → 24, and the patient is restless. Which finding is the MOST likely early indicator of hypovolemia?',
      options: ['Falling systolic blood pressure', 'Narrowing pulse pressure with tachycardia', 'Bradycardia', 'Warm, flushed skin'], answer: 1,
      why: 'Pulse pressure fell from 46 to 24 as SVR rose to hold the BP. With tachycardia, this comes before hypotension, which is a late sign.' },
    { tag: 'Decompensation', plan: [TP.gi, TP.shock],
      q: 'A patient with an acute upper GI hemorrhage has HR 104, BP 128/96, RR 22 and is anxious. Which finding would MOST indicate progression to decompensated shock?',
      options: ['Anxiety and restlessness', 'Shock index rising from 0.7 to 0.8', 'Urine output of 0.6 mL/kg/h', 'Systolic BP below 90 mm Hg with mottled skin'], answer: 3,
      why: 'Hypotension and mottling mean compensation has failed. Anxiety and a rising shock index are early warnings; 0.6 mL/kg/h is still adequate urine output.' },
    { type: 'monitor', tag: 'Read the monitor', plan: TP.hemo, vitals: { hr: 132, sbp: 84, dbp: 66, spo2: 94, rr: 32, uo: 10, cvp: 1, ci: 2.0, svr: 1650, scvo2: 58 },
      extras: ['si', 'uo', 'cvp', 'ci', 'svr', 'scvo2'],
      q: 'A 70-kg patient with a bleeding pelvic fracture has the monitor values shown. Using the classic ATLS teaching table, which hemorrhage class is MOST likely?',
      options: ['Class I', 'Class II', 'Class III', 'Class IV'], answer: 2,
      why: 'HR 120–140, falling SBP, RR 30–40, UO 5–15 mL/h and a shock index of 1.6 = Class III (31–40% loss). Low CVP, low CI, high SVR and low ScvO₂ fit the empty tank.' },
    { tag: 'Prioritize', plan: [TP.emerg, TP.shock],
      q: 'A patient arrives after a motorcycle crash, bleeding briskly from a thigh wound. BP 82/60, HR 138, RR 28, SpO₂ 95%. Which intervention should the nurse anticipate as the highest PRIORITY?',
      options: ['Start a norepinephrine infusion', 'Control the bleeding with direct pressure or a tourniquet', 'Insert an indwelling urinary catheter', 'Draw a CBC and wait for the hemoglobin result'], answer: 1,
      why: 'Stop the source first, then restore volume. Hemoglobin lags early in acute bleeding, and vasopressors are not first-line in hypovolemia.' },
    { tag: 'Hemodynamics', plan: [TP.hemo, TP.shock],
      q: 'A patient with a pulmonary artery catheter has CVP 1 mm Hg, PAWP 4 mm Hg, CI 1.8 L/min/m², SVR 1,800 dynes·s/cm⁵. These values are MOST consistent with which condition?',
      options: ['Hypovolemic shock', 'Cardiogenic shock', 'Early septic shock', 'Massive pulmonary embolism'], answer: 0,
      why: 'Empty tank: low preload (CVP, PAWP), low CI, high SVR. Cardiogenic has high PAWP; early septic has low SVR; massive PE has a high CVP.' },
    { tag: 'Fluid choice', plan: [TP.fluid, TP.fe],
      q: 'After 2 days of vomiting and diarrhea, a patient has HR 124, BP 92/68, dry mucous membranes and no signs of bleeding. Which fluid should the nurse anticipate for INITIAL resuscitation?',
      options: ['Dextrose 5% in water (D5W)', '0.45% sodium chloride', 'Isotonic crystalloid bolus (LR or 0.9% sodium chloride)', 'Hydroxyethyl starch (hetastarch)'], answer: 2,
      why: 'Isotonic fluid stays in the extracellular space. Hypotonic fluids shift into cells; HES carries an FDA boxed warning (mortality, kidney injury, bleeding).' },
    { tag: 'Blood + IV fluids', plan: TP.tx,
      q: 'A trauma patient has lactated Ringer\'s infusing through the only IV line when 2 units of PRBCs arrive. Which action is MOST appropriate?',
      options: ['Piggyback the PRBCs into the running LR line', 'Transfuse through tubing primed with 0.9% sodium chloride only', 'Prime the blood tubing with D5W', 'Dilute the PRBCs with LR to speed the flow'], answer: 1,
      why: 'Only 0.9% sodium chloride goes with blood. LR contains calcium, which binds the citrate anticoagulant and can clot the unit; D5W can hemolyze red cells.' },
    { tag: 'Massive transfusion', plan: [TP.tx, TP.fluid],
      q: 'During a massive transfusion protocol, after 8 units of PRBCs, the patient reports perioral tingling, has muscle twitching, and the QT interval is prolonged. Which condition is the MOST likely cause?',
      options: ['Hyperkalemia', 'Hypocalcemia from citrate', 'Transfusion-related acute lung injury (TRALI)', 'Hypermagnesemia'], answer: 1,
      why: 'Citrate in stored blood binds calcium. Check ionized Ca²⁺ and replace per protocol; also watch K⁺ and temperature (use a blood warmer).' },
    { tag: 'Transfusion reaction', plan: TP.txr,
      q: 'One hour into a 4th unit of PRBCs, a patient develops acute dyspnea. SpO₂ 84%, BP 86/50, T 38.4 °C, CVP 3 mm Hg, no JVD; chest x-ray shows new bilateral infiltrates. Which complication is MOST likely?',
      options: ['Transfusion-associated circulatory overload (TACO)', 'Transfusion-related acute lung injury (TRALI)', 'Acute hemolytic transfusion reaction', 'Febrile non-hemolytic reaction'], answer: 1,
      why: 'TRALI: hypoxemia and bilateral infiltrates within 6 h, often with fever and hypotension, without volume overload. TACO brings hypertension, JVD and a high CVP. Stop the transfusion and support oxygenation.' },
    { tag: 'Trauma', plan: [TP.tbi, TP.shock],
      q: 'Permissive hypotension (SBP about 80–90 mm Hg until bleeding is controlled) is planned for bleeding trauma patients. In which patient should it be AVOIDED?',
      options: ['Penetrating abdominal trauma', 'Pelvic fracture with bleeding', 'Traumatic brain injury', 'Splenic laceration'], answer: 2,
      why: 'The injured brain needs perfusion pressure; hypotension worsens secondary brain injury.' },
    { tag: 'Overload', plan: [TP.resp, TP.edema],
      q: 'A patient in hypovolemic shock has received 4 L of crystalloid. SpO₂ is now 89%, RR 30, with bilateral crackles and JVD. Which intervention should the nurse anticipate as the IMMEDIATE priority?',
      options: ['Give another 1 L bolus', 'Stop the fluids, raise the head of the bed and notify the provider', 'Place the patient in Trendelenburg position', 'Increase maintenance fluid to 150 mL/h'], answer: 1,
      why: 'These are signs of fluid overload / pulmonary edema. Stop fluids, sit up, give O₂, notify (diuretic per orders).' },
    { tag: 'Responsiveness', plan: [TP.resp, TP.hemo],
      q: 'After 2 L of crystalloid, a patient remains hypotensive (BP 88/56, HR 118). Which finding BEST predicts that the patient will respond to more fluid?',
      options: ['CVP of 8 mm Hg', 'Stroke volume rises ≥ 10–15% with a passive leg raise', 'Hemoglobin of 9 g/dL', 'A heart rate below 100/min'], answer: 1,
      why: 'Dynamic tests (PLR with a stroke-volume change) predict fluid responsiveness better than a static CVP. PLR is a test, not a treatment.' },
    { tag: 'Vasopressors', plan: [TP.meds, TP.shock],
      q: 'A patient in hemorrhagic shock (BP 78/50, HR 136, CVP 1 mm Hg) has a new norepinephrine order; no volume has been given yet. Which nursing action is MOST appropriate?',
      options: ['Start the infusion and titrate to MAP 65 mm Hg', 'Clarify the order: replace volume first', 'Give a 1 mg IV push of norepinephrine', 'Infuse it through a 22-gauge hand IV'], answer: 1,
      why: 'Norepinephrine is not a substitute for volume: squeezing an empty tank worsens ischemia. It is used in hypovolemia only as a short emergency bridge while volume is replaced.' }
  ];

  /* ---------- i) references (titles cited as in the CCRN Exam Handbook bibliography) ---------- */
  D.refs = {
    list: [
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Delgado SA. AACN Essentials of Critical Care Nursing. 5th ed. New York, NY: McGraw-Hill; 2023.',
      'Johnson KL. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Infusion Nurses Society. Infusion Therapy Standards of Practice. 9th ed. Infusion Nurses Society; 2024.',
      'McQuillan KA, Makic MBF. Trauma Nursing: From Resuscitation through Rehabilitation. 5th ed. St. Louis, MO: Saunders/Elsevier; 2019.',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago, IL: American College of Surgeons; 2018.',
      'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2). Lancet. 2010;376(9734):23-32.',
      'HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT). Lancet. 2020;395(10241):1927-1936.',
      'U.S. Food and Drug Administration. Labeling changes on mortality, kidney injury, and excess bleeding with hydroxyethyl starch products. FDA Safety Communication; July 2021.'
    ],
    note: 'Clinical values reflect these references; verify against your current editions and local protocols. Normal values shown are standard adult reference ranges. ATLS 10th ed. describes hemorrhage classes with trend arrows and base deficit and limits crystalloid; the numeric class values shown are the classic teaching table from earlier editions (9th ed.).',
    disclaimer: 'For education only. Values are typical teaching values for a 70 kg adult. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
