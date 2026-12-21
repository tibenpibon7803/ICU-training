/*
 * Hypovolemic shock — page data for ShockUI (format: see the notes at the top of shock.js).
 * TEMPLATE: to build another shock page, copy modules/shock/hypovolemic.html (a ~15-line shell),
 * copy this file, keep the same keys and change the content. Fields marked "html" in shock.js may
 * contain simple inline HTML (<b>, <i>); everything else is plain text.
 * Teaching values only. Sources: see D.refs (CCRN Exam Handbook bibliography titles, ATLS 11th ed. (2025), ATLS 10th
 * ed. + classic class table, CRASH-2, HALT-IT). Normal values are standard adult reference ranges. Test-plan item names in D.exam and
 * quiz `plan` tags are quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, Adult CCRN Test Plan.
 */
(function () {
  'use strict';

  var D = {};

  /* ---------- navigation (back bar, breadcrumb, sticky back link, end-of-page bar) ---------- */
  D.backnav = {
    back: { label: 'Shock states', href: 'index.html' },
    links: [{ label: 'Multisystem', href: '../../index.html#multisystem', icon: 'grid' }, { label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: '../../index.html#multisystem' }, { label: '17. Shock states', href: 'index.html' }, { label: 'Hypovolemic' }],
    end: 'Done with hypovolemic shock?',
    next: { label: 'Cardiogenic shock', href: 'cardiogenic.html' },
    endLinks: [{ label: 'Related: DKA (volume lost through the kidneys)', href: '../endocrine/dka.html', icon: 'drop' }]
  };

  /* ---------- page shell (hero + sections) ---------- */
  D.page = {
    title: 'Hypovolemic Shock',
    lead: 'Empty tank: lost volume → ↓ preload → ↓ cardiac output → ↓ O₂ to cells.',
    eyebrow: 'CCRN test plan · Multisystem 17',
    format: { type: 'full', min: 45 },
    hero: ['#0b2545', '#13427a', '#d32f2f'],
    chips: [
      { label: 'CVP', dir: 'down', nl: '2–6' }, { label: 'PAWP', dir: 'down', nl: '8–12' }, { label: 'CO', dir: 'down', nl: '4–8' },
      { label: 'SVR', dir: 'up', nl: '800–1200' }, { label: 'HR', dir: 'up', nl: '60–100' }, { label: 'ScvO₂', dir: 'down', nl: '70–80%' }
    ],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: follow the blood', sub: 'About 2½ minutes, narrated: bleed → compensate → cells starve → rescue.', components: ['journey'] },
      { id: 'causes', nav: 'Causes', title: 'Causes', sub: 'Blood out, or fluid out. Tap a cause.', components: ['causes'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Pick a stage. Tap the numbered chips to assess.', components: ['bedside'] },
      { id: 'body', nav: 'Inside the body', title: 'Inside the body', sub: 'How the body fights back, step by step. Watch the heart numbers.', components: ['body'] },
      { id: 'cell', nav: 'Cell level', title: 'At the cell level', sub: 'Drag the O₂ slider to the left.', components: ['cell'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it', sub: 'The nurse\'s priorities, in order.', components: ['steps', 'tiles', 'triad'] },
      { id: 'fluids', nav: 'IV solutions', title: 'Choose your IV solution', sub: 'Tap a fluid. Pick a scenario.', components: ['fluids'] },
      { id: 'sim', nav: 'Bolus simulator', title: 'Bolus simulator', sub: 'Treat, then reassess. Watch for overload.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 3D journey (embedded iframe; engine pauses it offscreen) ---------- */
  D.journey = {
    src: 'journey-hypovolemic.html?embed=1',
    href: 'journey-hypovolemic.html',
    title: '3D animation: follow the blood through hypovolemic shock',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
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
   * HR/BP/PP/RR/UO/mental-status numbers = the classic ATLS teaching table (9th ed. and earlier); the base
   * deficit and blood-product rows were added in the 10th ed. (which showed the vital signs as trend arrows).
   * ATLS 11th ed. (2025) moves away from the four % classes toward a graded severity scale; infoNote says so
   * in hedged, original wording (no 11th-ed numbers or details invented; verify against the ACS manual). */
  D.bedside = {
    stageTitle: 'Hemorrhage class',
    infoTitle: 'classic ATLS teaching table',
    infoNote: 'The vital-sign, urine and mental-status numbers above are the <b>classic class I–IV teaching values</b> (ATLS 9th ed. and earlier); the base-deficit and blood-product rows were added in the 10th ed., which showed the vital signs as trend arrows. <b>ATLS 11th ed. (2025)</b> moves away from the four % classes toward a graded severity scale that includes the response to resuscitation. Either way, act on the trend: rising HR and shock index, narrowing pulse pressure, falling urine output and mentation. <i>Table adapted from the ATLS hemorrhage classification (ATLS 9th ed. Table 3.1; 10th ed. Table 3-1), American College of Surgeons; not reviewed or endorsed by the ACS.</i>',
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
        vitals: { hr: 78, sbp: 122, dbp: 78, spo2: 98, rr: 16, temp: 36.9, uo: 60, cr: 1.5, pleth: 1, cvp: 4, pawp: 10, ci: 3.4, svr: 1040, scvo2: 75 },
        patient: { pallor: 0, mottle: 0, sweat: 0, cyan: 0, mental: 0, neck: 0, urine: 0.6, conc: 0.1, dry: 0 },
        info: { loss: '0%', ml: '—', hr: '60–100', sbp: 'Normal', pp: 'Normal (~40)', rr: '12–20', uo: '≥ 0.5 mL/kg/h', mental: 'Calm, oriented', bd: '0 to −2', blood: '—' } },
      { id: 'c1', label: 'Class I', short: 'I', sub: '< 15%', sev: 'mild',
        vitals: { hr: 96, sbp: 128, dbp: 84, spo2: 98, rr: 18, temp: 36.8, uo: 42, cr: 1.8, pleth: 0.9, cvp: 3, pawp: 9, ci: 3.3, svr: 1160, scvo2: 72 },
        patient: { pallor: 0.15, mottle: 0, sweat: 0.1, cyan: 0, mental: 1, neck: -0.15, urine: 0.45, conc: 0.3, dry: 0.15 },
        info: { loss: '< 15%', ml: '< 750 mL', hr: '< 100', sbp: 'Normal', pp: 'Normal or ↑', rr: '14–20', uo: '> 30 mL/h', mental: 'Slightly anxious', bd: '0 to −2', blood: 'Monitor' } },
      { id: 'c2', label: 'Class II', short: 'II', sub: '15–30%', sev: 'moderate',
        vitals: { hr: 114, sbp: 118, dbp: 92, spo2: 97, rr: 24, temp: 36.6, uo: 25, cr: 3, pleth: 0.62, cvp: 2, pawp: 7, ci: 2.6, svr: 1520, scvo2: 66 },
        patient: { pallor: 0.42, mottle: 0.05, sweat: 0.45, cyan: 0, mental: 2, neck: -0.55, urine: 0.28, conc: 0.55, dry: 0.45 },
        info: { loss: '15–30%', ml: '750–1500 mL', hr: '100–120', sbp: 'Normal', pp: '↓ Narrow', rr: '20–30', uo: '20–30 mL/h', mental: 'Mildly anxious', bd: '−2 to −6', blood: 'Possible' } },
      { id: 'c3', label: 'Class III', short: 'III', sub: '31–40%', sev: 'severe', tag: 'BP falls',
        vitals: { hr: 132, sbp: 82, dbp: 62, spo2: 94, rr: 32, temp: 36.2, uo: 10, cr: 4, pleth: 0.38, cvp: 1, pawp: 5, ci: 1.6, svr: 1690, scvo2: 58 },
        patient: { pallor: 0.72, mottle: 0.3, sweat: 0.8, cyan: 0.1, mental: 3, neck: -0.85, urine: 0.12, conc: 0.8, dry: 0.65 },
        info: { loss: '31–40%', ml: '1500–2000 mL', hr: '120–140', sbp: '↓ Decreased', pp: '↓ Narrow', rr: '30–40', uo: '5–15 mL/h', mental: 'Anxious, confused', bd: '−6 to −10', blood: 'Yes' } },
      { id: 'c4', label: 'Class IV', short: 'IV', sub: '> 40%', sev: 'critical', tag: 'Life-threatening',
        vitals: { hr: 148, sbp: 64, dbp: 50, spo2: 89, rr: 38, temp: 35.6, uo: 2, cr: 6, pleth: 0.16, cvp: 0, pawp: 3, ci: 1.2, svr: 1820, scvo2: 50 },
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

  /* ---------- c) inside the body: ONE stepper = body map + one line + heart / CO gauge ----------
   * heart: teaching numbers kept self-consistent with MAP ≈ CO × SVR / 80 + CVP (normal SV 60–100 mL, SVR 800–1200). */
  D.body = { gauge: { label: 'Vol', color: '#d32f2f' }, baseline: { hr: 75, sv: 75, svr: 1200, map: 88 }, steps: [
    { title: '1 · Volume is lost', text: 'Less blood returns to the heart → ↓ preload → <b>↓ stroke volume</b>.',
      parts: ['veins', 'heart'], state: { vol: 0.88, hr: 78 },
      labels: [{ part: 'veins', text: '↓ venous return' }, { part: 'heart', text: '↓ filling → ↓ SV' }],
      heart: { hr: 78, sv: 66, svr: 1200, map: 80 } },
    { title: '2 · Baroreceptors fire', text: 'Carotid + aortic sensors detect the drop → brainstem switches on the <b>SNS</b>.',
      parts: ['baro', 'brain'], state: { vol: 0.85, hr: 86, signals: ['sns'] },
      labels: [{ part: 'baro', text: '↓ stretch sensed' }, { part: 'brain', text: 'SNS on' }],
      heart: { hr: 86, sv: 60, svr: 1250, map: 83 } },
    { title: '3 · Sympathetic surge', text: 'Epinephrine + norepinephrine: <b>↑ HR, ↑ contractility</b> prop up CO.',
      parts: ['adrenalM', 'heart'], state: { vol: 0.8, hr: 104, signals: ['sns'] },
      labels: [{ part: 'adrenalM', text: 'Epi + norepi' }, { part: 'heart', text: '↑ HR, ↑ squeeze' }],
      heart: { hr: 104, sv: 50, svr: 1250, map: 83 } },
    { title: '4 · Vessels constrict', text: '<b>↑ SVR holds the BP</b>; skin, gut, kidneys get less flow. Pulse pressure narrows.',
      parts: ['aorta', 'skin', 'gut', 'kidneys'], state: { vol: 0.74, hr: 116, constrict: 1, shunt: 1, signals: ['sns'] },
      labels: [{ part: 'aorta', text: '↑ SVR' }, { part: 'skin', text: 'Cool, pale' }],
      heart: { hr: 116, sv: 36, svr: 1550, map: 82 } },
    { title: '5 · RAAS', text: 'Renin → angiotensin II (squeezes vessels) → aldosterone: kidneys <b>keep Na⁺ + water</b>.',
      parts: ['kidneys', 'lungs', 'adrenalC'], state: { vol: 0.74, hr: 116, constrict: 1, shunt: 1, signals: ['raas'] },
      labels: [{ part: 'adrenalC', text: 'Aldosterone' }, { part: 'kidneys', text: 'Renin' }],
      heart: { hr: 116, sv: 36, svr: 1600, map: 85 } },
    { title: '6 · ADH', text: 'Pituitary releases ADH (vasopressin): water kept, vessels squeezed → <b>small, dark urine</b>.',
      parts: ['pituitary', 'kidneys'], state: { vol: 0.75, hr: 114, constrict: 1, shunt: 1, signals: ['adh'] },
      labels: [{ part: 'pituitary', text: 'ADH' }, { part: 'kidneys', text: 'H₂O kept → ↓ UO' }],
      heart: { hr: 114, sv: 37, svr: 1600, map: 86 } },
    { title: '7 · Compensation fails', text: 'Losses outrun compensation: too fast to fill → <b>CO ↓, BP ↓</b> → lactate, MODS.',
      parts: ['heart', 'brain', 'kidneys'], state: { vol: 0.52, hr: 148, constrict: 1, shunt: 1, fail: true, contractility: 0.3 },
      labels: [{ part: 'heart', text: 'Too fast to fill' }, { part: 'brain', text: 'Confused' }, { part: 'kidneys', text: 'AKI' }],
      heart: { hr: 148, sv: 20, svr: 1300, map: 49 } }
  ] };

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
  // whole-blood loss does not lower Hgb by itself (it lags); Hgb falls mainly by crystalloid hemodilution below
  function bleed(st) { if (st.bleeding) { st.deficit = Math.min(4000, st.deficit + 250); } }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  // keep every lab inside physiologic limits however many times a button is pressed
  function bound(st) {
    st.hgb = cl(st.hgb, 3, 18); st.ica = Math.round(cl(st.ica, 0.7, 1.35) * 100) / 100;   // 2 decimals: what is shown is what is judged st.inr = cl(st.inr, 0.9, 3.5);
    st.temp = cl(st.temp, 33.5, 38); st.cl = cl(st.cl, 95, 118); st.hco3 = cl(st.hco3, 12, 30);
    st.deficit = cl(st.deficit, 0, 4000); st.excess = cl(st.excess, 0, 3000);
  }
  function fill(st, ml) {
    // ml of effective intravascular volume added; anything beyond the deficit is overload
    var used = Math.min(st.deficit, ml);
    st.deficit -= used;
    st.excess += ml - used;
  }
  // the simulator itself appends the "what changed" numbers (HR 128→118 …) to every log line
  function vmsg(st, pre) { return pre + '.' + (st.hem && st.bleeding ? ' Still bleeding.' : ''); }

  /* guided mode: one ordered list of expected steps per scenario (format: see "sim.guide" in shock.js).
   * Sequences follow ATLS 11th ed. (bleeding control first, blood products early), ATLS 10th ed. (initial crystalloid bolus of 1 L, then blood)
   * and AACN: hemorrhage = call for blood, stop the source, blood 1:1(:1) early with crystalloid ≤ 1 L, TXA < 3 h, warm products, replace iCa²⁺, resuscitate to perfusion endpoints.
   * Non-hemorrhagic volume loss = isotonic boluses, reassess after EACH one, stop when perfused / not responsive. */
  // "Perfused" = the bedside endpoints the learner sees (D.sim.checks that carry a `miss` text: HR, MAP, UO,
  // mental status, cap refill, lactate), not a hidden deficit. Lungs / overload are judged separately.
  function ends(st) {
    var d = D.sim.derive(st), r = d.vitals;
    var v = { hr: Math.round(r.hr), sbp: Math.round(r.sbp), dbp: Math.round(r.dbp), uo: Math.round(r.uo), cr: +(+r.cr).toFixed(1) };
    v.map = kit().map(v);
    var miss = [];
    D.sim.checks.forEach(function (c) { if (c.miss && c.test(v, st, d) === false) miss.push(c.miss(v, st, d)); });
    return { v: v, miss: miss, over: d.overload > 0.4 };
  }
  function perfused(st) { var e = ends(st); return !e.miss.length && !e.over; }
  function missing(st) { return ends(st).miss.join(', '); }
  function vit(st) { var v = D.sim.derive(st).vitals; return { hr: Math.round(v.hr), bp: Math.round(v.sbp) + '/' + Math.round(v.dbp), map: kit().map({ sbp: Math.round(v.sbp), dbp: Math.round(v.dbp) }), uo: Math.round(v.uo) }; }
  function now(st) { var v = vit(st); return 'HR ' + v.hr + ', MAP ' + v.map + ', UO ' + v.uo + ' mL/h'; }
  function reassess(st) {
    var e = ends(st);
    return 'Reassessed: ' + now(st) + ', lactate ' + st.lact.toFixed(1) + ', lungs ' + (e.over ? 'crackles' : 'clear') + '. ' +
      (e.over ? '<b>Overloaded: stop fluids.</b>' : !e.miss.length ? '<b>Endpoints met: perfused.</b>' : '<b>Still under-perfused:</b> ' + e.miss.join(', ') + '.');
  }
  var NOBLEED = 'No bleeding here: replace what she lost with isotonic crystalloid.';
  function ratio(st) { return st.rbc + ' PRBC : ' + st.ffp + ' plasma'; }
  function oneOne(st) { var a = []; if (st.rbc <= st.ffp) a.push('prbc'); if (st.ffp <= st.rbc) a.push('ffp'); return a; }
  var STEPS_HEM = [
    { id: 'blood-call', label: 'Call for blood', all: ['labs', 'mtp'], ok: ['prbc'],
      cue: function (st) { var v = vit(st); return 'Pelvic fracture. HR ' + v.hr + ', BP ' + v.bp + ', still bleeding. Two 14 G IVs are in.'; },
      why: { labs: 'Type & crossmatch now so blood bank can match units; baseline Hgb, INR, fibrinogen, lactate, iCa²⁺.',
        mtp: 'Severe hemorrhagic shock (class III on the classic table) with ongoing bleeding: activate MTP so PRBC, plasma and platelets arrive together (1:1:1).' },
      okWhy: { prbc: 'OK: emergency-release O-neg PRBC can start now (ATLS). You still need the blood bank behind it.' },
      wrong: { ffp: 'Plasma comes from the blood bank: get the products coming first.' } },
    { id: 'source', label: 'Stop the source', accept: ['ctrl'], parallel: true, ok: ['prbc', 'ffp'],
      cue: function (st) { return 'Blood is on the way. ' + now(st) + '. The pelvis keeps bleeding.'; },
      why: 'Hemorrhage control is the definitive fix: pelvic binder now, then OR / IR. Volume can\'t outrun an open bleed.',
      okWhy: { prbc: 'OK: blood can run meanwhile, but volume can\'t outrun an open bleed.', ffp: 'OK: plasma can run meanwhile, but volume can\'t outrun an open bleed.' } },
    { id: 'one-one', label: 'Blood 1:1', all: ['prbc', 'ffp'],
      cue: function (st) { return 'Binder on, OR / IR called. ' + now(st) + ', lactate ' + st.lact.toFixed(1) + '. MTP cooler is here.'; },
      why: { prbc: 'Warmed PRBC restores O₂-carrying volume. Use a blood warmer: cold blood worsens bleeding.',
        ffp: 'Plasma with PRBC (1:1) replaces clotting factors and treats the coagulopathy (INR ↑).' },
      wrong: { prbc: 'Keep it 1:1: plasma goes with each PRBC.', ffp: 'Keep it 1:1: PRBC goes with each plasma.' } },
    // TXA is time-critical: accepted at ANY earlier step (anytime), and blood may keep running meanwhile
    { id: 'txa', label: 'TXA < 3 h', accept: ['txa'], parallel: true, anytime: true, ok: oneOne,
      cue: function (st) { return ratio(st) + ' in. ' + now(st) + '. Injury 40 min ago.'; },
      why: 'TXA 1 g IV as early as possible, within 3 h of injury: fewer bleeding deaths (CRASH-2). After 3 h it can harm.',
      okWhy: { prbc: 'Fine: blood keeps running while TXA is drawn up (keep 1:1).', ffp: 'Fine: blood keeps running while TXA is drawn up (keep 1:1).' },
      wrong: { prbc: 'Keep it 1:1: plasma goes with each PRBC.', ffp: 'Keep it 1:1: PRBC goes with each plasma.' } },
    { id: 'ca', label: 'Replace iCa²⁺', accept: ['ca'], anytime: function (st) { return st.ica < 1.12; },
      cue: function (st) { return 'Citrate in stored blood binds calcium: iCa²⁺ ' + st.ica.toFixed(2) + ' mmol/L (normal 1.12–1.32).'; },
      why: 'Low iCa²⁺ weakens contraction and clotting: replace per protocol during MTP.' },
    { id: 'more', label: 'Continue 1:1', accept: oneOne,
      ok: function (st) { return st.ica < 1.12 ? ['assess', 'ca'] : ['assess']; },
      until: function (st) { return perfused(st) && st.rbc === st.ffp; },
      cue: function (st) { var m = missing(st); return now(st) + ', lactate ' + st.lact.toFixed(1) + '. ' + (m ? 'Still under-perfused: ' + m + '.' : 'Endpoints met, but ' + ratio(st) + '.') + ' Hgb lags: treat perfusion, not the Hgb.'; },
      why: function (st, d, g, id) {
        var m = missing(st);
        return (id === 'prbc' ? 'Warmed PRBC, 1:1 with plasma.' : 'Plasma, 1:1 with PRBC.') +
          (m ? ' Still under-perfused: ' + m + '.' : st.rbc !== st.ffp ? ' Endpoints met: balance 1:1 (' + ratio(st) + '), then stop.' : ' Endpoints met at ' + ratio(st) + '.');
      },
      okWhy: { assess: function (st) { var m = missing(st); return 'Good habit: reassess between units. ' + (m ? 'Still under-perfused: ' + m + '. Keep going 1:1.' : 'Endpoints met: balance 1:1 (' + ratio(st) + ').'); },
        ca: 'Yes: citrate keeps lowering iCa²⁺. During MTP, replace it whenever it is < 1.12.' },
      wrong: { prbc: 'Keep 1:1: give plasma before the next PRBC.', ffp: 'Keep 1:1: give PRBC before the next plasma.',
        ca: function (st) { return 'iCa²⁺ ' + st.ica.toFixed(2) + ' is normal: recheck after the next units.'; } } },
    { id: 'stop', label: 'Recheck iCa²⁺ & stop', all: function (st) { return st.ica < 1.12 ? ['ca', 'stopfl'] : ['stopfl']; }, ok: ['assess'],
      cue: function (st) { return now(st) + ', lactate ' + st.lact.toFixed(1) + ', ' + ratio(st) + '. More units → more citrate: iCa²⁺ ' + st.ica.toFixed(2) + '.'; },
      why: { ca: 'Recheck iCa²⁺ after more units and replace: citrate keeps binding it.',
        stopfl: 'Endpoints met (MAP ≥ 65, UO ≥ 0.5 mL/kg/h, lactate clearing): stop products here, watch for rebleeding.' },
      okWhy: { assess: function (st) { return reassess(st).replace(/<[^>]+>/g, '') + ' Decide what comes next.'; } },
      wrong: { prbc: 'Endpoints met and bleeding controlled: more blood now = over-transfusion. Stop.',
        ffp: 'Endpoints met at 1:1, INR improving: no more plasma needed now.',
        ca: function (st) { return 'iCa²⁺ ' + st.ica.toFixed(2) + ' is normal: not needed now.'; } } }
  ];
  var WRONG_HEM = {
    lr: 'Hemorrhage needs blood, not crystalloid: it dilutes clotting factors and Hgb. With blood available, skip it (ATLS 10th ed.: an initial crystalloid bolus of 1 L at most, then blood; the 11th ed. names blood products, including whole blood, as the ideal fluid).',
    ns: 'Hemorrhage needs blood, not NS: it dilutes clotting factors and adds chloride. With blood available, skip it (ATLS 10th ed.: an initial crystalloid bolus of 1 L at most, then blood; the 11th ed. names blood products, including whole blood, as the ideal fluid).',
    plr: 'Avoid PLR with a pelvic fracture / active bleeding: it can worsen the bleed.',
    ca: function (st) { return st.ica < 1.12 ? 'iCa²⁺ ' + st.ica.toFixed(2) + ' is low: replace it, but first finish this step.' : 'iCa²⁺ ' + st.ica.toFixed(2) + ' is normal: not needed yet. Recheck after blood.'; },
    assess: 'You already know the answer: still in shock. Act first, then reassess.',
    stopfl: function (st) { var m = missing(st); return m ? 'Not yet: still in shock (' + m + '). Keep resuscitating.' : st.bleeding ? 'Not yet: still bleeding.' : 'Not yet: balance 1:1 first (' + ratio(st) + ').'; }
  };
  var STEPS_GI = [
    { id: 'bolus1', label: 'First bolus', accept: ['lr', 'ns'], ok: ['plr', 'labs'],
      cue: function (st) { var v = vit(st); return 'Day 3 vomiting / diarrhea. HR ' + v.hr + ', BP ' + v.bp + ' (narrow PP), UO ' + v.uo + ' mL/h, lungs clear.'; },
      why: { lr: 'Isotonic, balanced 500 mL bolus (LR): replaces lost volume without a chloride load.',
        ns: 'Isotonic NS works. For large volumes LR is preferred (less hyperchloremic acidosis).' },
      okWhy: { plr: 'Fine: PLR shows she is fluid responsive. Now give the bolus.', labs: 'Good: BMP for K⁺ / Na⁺ / HCO₃⁻. Don\'t delay the bolus.' },
      wrong: { assess: 'Baseline is already clear: dry and under-perfused. Give a bolus, then reassess.' } },
    { id: 'reassess1', label: 'Reassess', accept: ['assess'], ok: ['plr', 'labs'],
      cue: function (st) { return '500 mL in. Has it helped? Is it safe to give more?'; },
      why: function (st) { return 'Reassess after EVERY bolus. ' + reassess(st).replace(/<[^>]+>/g, ''); },
      okWhy: { plr: 'PLR: still fluid responsive. Now reassess the full picture.', labs: 'Labs sent. Now reassess after the bolus.' },
      wrong: { lr: 'Reassess first: check HR, MAP, UO and lungs after every bolus.', ns: 'Reassess first: check HR, MAP, UO and lungs after every bolus.' } },
    { id: 'repeat', label: 'Bolus ↔ reassess', ok: ['plr', 'labs'],
      accept: function (st, d, g) { return g.last === 'assess' ? ['lr', 'ns'] : ['assess']; },
      until: function (st, d, g) { return perfused(st) && g.last === 'assess'; },
      cue: function (st, d, g) { return g.last === 'assess' ? now(st) + ', lungs clear. Still under-perfused: ' + (missing(st) || 'not yet') + '.' : '500 mL in. Check before the next one.'; },
      why: function (st, d, g, id) { return id === 'assess' ? reassess(st).replace(/<[^>]+>/g, '') : 'Still dry, lungs clear: another 500 mL isotonic bolus.'; },
      okWhy: { plr: 'PLR: still fluid responsive.', labs: 'Labs sent.' },
      wrong: { lr: 'Reassess after EACH bolus before giving the next.', ns: 'Reassess after EACH bolus before giving the next.',
        assess: 'You just reassessed: still dry, lungs clear. Give the next bolus.' } },
    { id: 'stop', label: 'Endpoints met: stop', accept: ['stopfl', 'plr'], ok: ['assess', 'labs'],
      cue: function (st) { return 'After ' + (st.cryst / 1000).toFixed(1) + ' L: ' + now(st) + ', lactate ' + st.lact.toFixed(1) + ', lungs clear.'; },
      ask: 'Does she still need fluid?',
      why: function (st, d, g, id) {
        if (id === 'stopfl') return 'Endpoints met (HR < 100, MAP ≥ 65, UO ≥ 0.5 mL/kg/h, lactate clearing): stop boluses, maintenance / PO, keep reassessing (overload risk).';
        return st.plr ? 'PLR: still preload-responsive, but the endpoints are met. Responsive ≠ needs fluid: stop boluses, keep reassessing.' : 'PLR: SV ↑ < 10% = not fluid responsive. Stop boluses, keep reassessing (overload risk).';
      },
      okWhy: { assess: 'Still perfused: endpoints met. Now decide: more fluid or not?', labs: 'Labs sent.' },
      wrong: { lr: 'Endpoints met: more fluid now only adds overload risk.', ns: 'Endpoints met: more fluid now only adds overload risk.' } }
  ];
  var WRONG_GI = { prbc: NOBLEED, ffp: NOBLEED, mtp: NOBLEED, txa: 'No bleeding: TXA has no role here.',
    ca: 'iCa²⁺ is normal: calcium is not needed.',
    stopfl: function (st) { var m = missing(st); return m ? 'Not yet: still under-perfused (' + m + ').' : 'Reassess first: confirm the endpoints, then decide.'; } };
  function wrap(st, list) { var v = vit(st); return 'Now: HR ' + v.hr + ', MAP ' + v.map + ', UO ' + v.uo + ' mL/h, lactate ' + st.lact.toFixed(1) + ' (' + list + '). '; }

  D.sim = {
    weight: 70,
    ranges: D.bedside.ranges,
    monitor: { extras: ['pp', 'si', 'uo', 'cr', 'lact'], title: 'Bolus simulator' },
    labels: { checks: 'Reassess after every bolus', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'hem', label: 'Trauma: bleeding', sub: 'Class III', hem: true, bleeding: true, deficit: 1750, hgb: 9.8, bag: 'LR',
        start: 'MVC, pelvic fracture. HR 130s, BP 80s/60s. Two 14 G IVs in. Still bleeding.', steps: STEPS_HEM, wrong: WRONG_HEM,
        summary: function (st) { return '<b>' + ratio(st) + '</b>' + (st.cryst ? ', ' + (st.cryst / 1000).toFixed(1) + ' L crystalloid' : ', no crystalloid') + '. ' + wrap(st, 'endpoints met') +
          '<b>Take-home:</b> stop the source, blood 1:1 early, TXA &lt; 3 h, replace Ca²⁺, stop at the endpoints.'; } },
      { id: 'gi', label: 'Vomiting / diarrhea', sub: 'no bleeding', hem: false, bleeding: false, deficit: 900, hgb: 15.8, bag: 'LR',
        start: 'Day 3 of gastroenteritis. Dry, restless. HR ~108, BP ~120/89 (narrow PP), UO ~30 mL/h. No bleeding.', steps: STEPS_GI, wrong: WRONG_GI,
        summary: function (st) { return '<b>Total ' + (st.cryst / 1000).toFixed(1) + ' L</b> isotonic crystalloid in ' + (st.cryst / 500) + ' boluses. ' + wrap(st, 'endpoints met, lungs clear') +
          '<b>Take-home:</b> bolus → reassess → stop when perfused, before overload.'; } }
    ],
    // the first 7 = the original Free play set, same order; guided:true actions show in Guided mode only
    actions: [
      { id: 'lr', label: '500 mL LR bolus', short: '500 mL LR', icon: 'drop', kind: 'fluid' },
      { id: 'ns', label: '500 mL NS bolus', short: '500 mL NS', icon: 'drop', kind: 'fluid' },
      { id: 'prbc', label: '1 unit PRBC', short: 'PRBC', icon: 'blood', kind: 'blood' },
      { id: 'ffp', label: '1 unit plasma', short: 'plasma', icon: 'blood', kind: 'blood' },
      { id: 'ctrl', label: 'Control bleeding', short: 'binder → OR / IR', icon: 'bandage', kind: 'key', enabled: function (s) { return s.hem && s.bleeding; } },
      { id: 'plr', label: 'Passive leg raise', short: 'PLR', icon: 'legs', kind: 'test' },
      { id: 'ca', label: 'Give calcium', short: 'calcium', icon: 'syringe', kind: 'test' },
      { id: 'mtp', label: 'Activate MTP', short: 'MTP', icon: 'blood', kind: 'blood', guided: true, enabled: function (s) { return !s.mtp; } },
      { id: 'txa', label: 'TXA 1 g IV', short: 'TXA', icon: 'syringe', kind: 'test', guided: true, enabled: function (s) { return !s.txa; } },
      { id: 'labs', label: 'Type & crossmatch + labs', short: 'T&C + labs', icon: 'flask', kind: 'test', guided: true, enabled: function (s) { return !s.labs; } },
      { id: 'assess', label: 'Reassess: HR, MAP, UO, lungs', short: 'reassess', icon: 'steth', kind: 'test', guided: true },
      { id: 'stopfl', label: 'Stop boluses, keep monitoring', short: 'stop boluses', icon: 'block', kind: 'key', guided: true }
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
        st.hgb -= st.hgb * 0.03; st.inr += st.hem ? 0.05 : 0; st.temp -= 0.05;   // hemodilution: ~3% per 500 mL
        if (a === 'ns') { st.cl = Math.min(118, st.cl + 2); st.hco3 = Math.max(14, st.hco3 - 1); }
        bleed(st);
        msg = vmsg(st, '+500 mL ' + (a === 'lr' ? 'LR' : 'NS'));
      } else if (a === 'prbc') {
        if (!st.hem) { return { text: 'No bleeding or anemia (Hgb ' + st.hgb.toFixed(1) + '): blood is not indicated here.', sev: 'moderate' }; }
        st.rbc += 1; st.t += 20; fill(st, 330); st.hgb += 1; st.ica -= 0.04; st.temp -= 0.02;   // ~1 g/dL per unit; warmed blood
        bleed(st);
        msg = vmsg(st, '+1 unit PRBC (warmed)');
      } else if (a === 'ffp') {
        if (!st.hem) { return { text: 'No bleeding or coagulopathy: plasma is not indicated here.', sev: 'moderate' }; }
        st.ffp += 1; st.t += 20; fill(st, 250); st.inr = Math.max(1.0, st.inr - 0.15); st.ica -= 0.03;
        bleed(st);
        msg = vmsg(st, '+1 unit plasma');
      } else if (a === 'ctrl') {
        if (!st.hem || !st.bleeding) { return { text: 'No active bleeding to control.', sev: 'info' }; }
        st.bleeding = false; st.t += 30;
        msg = 'Bleeding controlled (OR / IR). Now volume can catch up.'; sev = 'normal';
      } else if (a === 'plr') {
        if (st.hem) {
          return { text: '<b>Avoid PLR</b> with a pelvic fracture' + (st.bleeding ? ' / active hemorrhage: stop the source, give blood.' : ': use other dynamic measures (e.g., SV / pulse-pressure variation, a small fluid challenge with SV monitoring).'), sev: 'severe' };
        }
        st.t += 2;
        st.plr = st.deficit > 300;
        msg = st.plr ? (perfused(st) ? 'PLR (test): SV ↑ ~12% → still preload-responsive, but the endpoints are met. Responsive ≠ needs fluid: stop boluses, reassess.' : 'PLR (test): SV ↑ ~18% → fluid responsive. More volume may help.') : 'PLR (test): SV ↑ < 10% → not fluid responsive. Stop boluses, reassess.';
        sev = st.plr ? 'info' : 'normal';
        return { text: msg, sev: sev };
      } else if (a === 'ca') {
        if (st.ica < 1.12) { st.ica = 1.16; st.t += 5; return { text: 'Calcium given per protocol → iCa²⁺ 1.16 mmol/L.', sev: 'normal' }; }
        return { text: 'iCa²⁺ ' + st.ica.toFixed(2) + ' is normal — calcium not needed.', sev: 'moderate' };
      } else if (a === 'labs') {
        st.labs = true; st.t += 5;
        return { text: st.hem ? 'Sent: type &amp; crossmatch, CBC, INR / fibrinogen, lactate, iCa²⁺, ABG.' : 'Sent: BMP (K⁺, Na⁺, HCO₃⁻, Cr), lactate.', sev: 'info' };
      } else if (a === 'mtp') {
        if (!st.hem) { return { text: 'No hemorrhage: massive transfusion is not indicated.', sev: 'moderate' }; }
        st.mtp = true; st.t += 2;
        return { text: '<b>MTP activated:</b> PRBC + plasma + platelets 1:1:1, through a blood warmer.', sev: 'info' };
      } else if (a === 'txa') {
        if (!st.hem) { return { text: 'No traumatic bleeding: TXA is not indicated.', sev: 'moderate' }; }
        st.txa = true; st.t += 10;
        return { text: '<b>TXA 1 g IV</b> over 10 min (within 3 h of injury), then 1 g over 8 h.', sev: 'normal' };
      } else if (a === 'stopfl') {
        st.stopped = true;
        return { text: perfused(st) ? 'Boluses stopped: endpoints met. Maintenance / PO, reassess often' + (st.hem ? ', watch for rebleeding.' : '.') : 'Boluses stopped, but perfusion is not back: ' + missing(st) + '.', sev: perfused(st) ? 'normal' : 'moderate' };
      } else if (a === 'assess') {
        st.t += 5;
        return { text: reassess(st), sev: perfused(st) ? 'normal' : 'info' };
      }
      // lactate moves halfway toward the perfusion target after each timed action
      st.lact = kit().ease(st.lact, lactTarget(st.deficit / 5000), 0.5);
      st.plr = null;
      bound(st);
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var f = Math.min(0.5, st.deficit / 5000);
      var v = {};
      ['hr', 'sbp', 'dbp', 'spo2', 'rr', 'uo', 'cr', 'pleth'].forEach(function (k) { v[k] = stageInterp(f, 'vitals', k); });
      var p = {};
      ['pallor', 'mottle', 'sweat', 'cyan', 'mental', 'neck', 'urine', 'conc', 'dry'].forEach(function (k) { p[k] = stageInterp(f, 'patient', k); });
      var ol = Math.min(2, st.excess / 800);             // overload level: needs repeated overshoot (~2–3 extra boluses)
      if (st.ica < 1.0) v.hr += 4;
      if (ol > 0) {                                       // pulmonary edema: HR, RR up and SpO2 down with each bolus
        v.hr += 22 * ol; v.rr += 12 * ol; v.spo2 -= 7 * ol;
      }
      v.temp = st.temp; v.lact = st.lact;
      p.neck = ol > 0.25 ? Math.min(1, p.neck + ol * 1.6) : p.neck;
      p.crackles = ol > 0.4 ? Math.min(1, ol + 0.3) : 0;
      p.edema = Math.min(1, Math.max(0, (st.cryst - 2000) / 3000) + ol * 0.6);
      p.cyan = Math.min(1, p.cyan + ol * 0.5);
      if (ol > 0.4) p.mental = Math.max(p.mental, 2);
      var alerts = [];
      if (st.hem && st.bleeding && (st.cryst + st.rbc + st.ffp) > 0) alerts.push({ sev: 'severe', text: f >= 0.06 ? 'Still bleeding: volume can\'t keep up. <b>Stop the source.</b>' : 'Still bleeding: <b>stop the source</b> (OR / IR) — volume alone is not the fix.' });
      if (st.hem && st.bleeding && st.cryst >= 1000) alerts.push({ sev: 'moderate', text: '≥ 1 L crystalloid in hemorrhage (beyond the ATLS 10th ed. initial bolus): <b>switch to blood products.</b>' });
      if (st.hem && st.bleeding && f >= 0.2 && st.rbc === 0) alerts.push({ sev: 'severe', text: 'Hemorrhage with shock: <b>give blood now</b> (MTP). Don\'t wait for the Hgb: it lags.' });
      if (st.hem && !st.bleeding && st.hgb < 7) alerts.push({ sev: 'severe', text: 'Hgb &lt; 7 g/dL: <b>transfuse PRBC</b> per protocol.' });
      if (st.hem && st.rbc >= 3 && st.ffp < st.rbc / 2) alerts.push({ sev: 'moderate', text: '<b>Massive transfusion:</b> give plasma (and platelets) ~1:1:1 with PRBC.' });
      if (st.hem && !st.bleeding && st.hgb > 10) alerts.push({ sev: 'mild', text: 'Bleeding controlled, Hgb &gt; 10: <b>avoid over-transfusing</b> (restrictive target 7–9 once stable).' });
      if (ol > 0 && ol <= 0.4) alerts.push({ sev: 'mild', text: 'Deficit replaced: more fluid now = <b>overload risk</b>. Reassess before the next bolus.' });
      if (ol > 0.4) alerts.push({ sev: 'critical', text: '<b>Fluid overload:</b> crackles, ↓ SpO₂, ↑ RR, JVD, edema. STOP fluids, raise HOB, notify provider.' });
      if (st.ica < 1.05) alerts.push({ sev: 'moderate', text: 'Low ionized Ca²⁺ (citrate from transfusion). Replace per protocol.' });
      if (st.cl >= 110) alerts.push({ sev: 'mild', text: 'Cl⁻ rising, HCO₃⁻ falling: hyperchloremic acidosis from NS. Prefer a balanced fluid.' });
      if (f < 0.06 && ol <= 0.4 && !st.bleeding && !(st.hem && st.hgb < 7)) alerts.push({ sev: 'normal', text: 'Perfusion restored. Stop boluses, keep reassessing.' });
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
      { label: 'HR < 100', hint: 'Falling HR = improving', miss: function (v) { return 'HR ' + v.hr + ' (≥ 100)'; }, test: function (v) { return v.hr < 100; } },
      { label: 'MAP ≥ 65', hint: 'Normal MAP 70–105; goal ≥ 65', miss: function (v) { return 'MAP ' + v.map + ' (< 65)'; }, test: function (v) { return (v.map != null ? v.map : kit().map(v)) >= 65; } },
      { label: 'UO ≥ 0.5 mL/kg/h', hint: '≥ 35 mL/h at 70 kg', miss: function (v) { return 'UO ' + v.uo + ' mL/h (< 0.5 mL/kg/h)'; }, test: function (v) { return v.uo >= 35; } },
      { label: 'Mental status', miss: function () { return 'still anxious'; }, hint: function (v, s, d) { return d.patient.mental < 1.5 ? 'Calm, oriented' : (d.overload > 0.4 ? 'Restless: hypoxia from overload?' : 'Anxious / confused: still under-perfused'); }, test: function (v, s, d) { return d.patient.mental < 1.5; } },
      { label: 'Cap refill < 2 s', hint: 'Warm, pink periphery', miss: function (v) { return 'cap refill ' + v.cr.toFixed(1) + ' s (≥ 2)'; }, test: function (v) { return v.cr < 2; } },
      { label: 'Lactate clearing', hint: '↓ ≥ 10% or < 2 mmol/L', miss: function (v, s) { return 'lactate ' + s.lact.toFixed(1) + ' (not clearing)'; }, test: function (v, s) { return s.lact < 2 || s.lact <= s.lact0 * 0.9; } },
      // information only — "not responsive" is the right endpoint once perfusion is back, so it is never pass/fail
      { label: 'Fluid responsive? (PLR)',
        hint: function (v, s) { return s.plr === true ? (perfused(s) ? 'Responsive, but endpoints met: no fluid needed' : 'Responsive: more volume may help') : s.plr === false ? 'Not responsive: stop boluses' : 'Test with a passive leg raise'; },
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
      options: ['Falling systolic blood pressure', 'Narrowing pulse pressure with tachycardia', 'Bradycardia', 'Warm, flushed skin with bounding peripheral pulses'], answer: 1,
      why: 'Pulse pressure fell from 46 to 24 as SVR rose to hold the BP. With tachycardia, this comes before hypotension, which is a late sign.' },
    { tag: 'Decompensation', plan: [TP.gi, TP.shock],
      q: 'A patient with an acute upper GI hemorrhage has HR 104, BP 128/96, RR 22 and is anxious. Which finding would MOST indicate progression to decompensated shock?',
      options: ['Anxiety and restlessness', 'Shock index rising from 0.7 to 0.8 over the past hour', 'Urine output of 0.6 mL/kg/h', 'Systolic BP below 90 mm Hg with mottling'], answer: 3,
      why: 'Hypotension and mottling mean compensation has failed. Anxiety and a rising shock index are early warnings; 0.6 mL/kg/h is still adequate urine output.' },
    { type: 'monitor', tag: 'Read the monitor', plan: TP.hemo, vitals: { hr: 132, sbp: 84, dbp: 66, spo2: 94, rr: 32, uo: 10, cvp: 1, ci: 1.7, svr: 1670, scvo2: 58 },
      extras: ['si', 'uo', 'cvp', 'ci', 'svr', 'scvo2'],
      q: 'A 70-kg patient with a bleeding pelvic fracture has the monitor values shown. Using the classic ATLS teaching table, which hemorrhage class is MOST likely?',
      options: ['Class I', 'Class II', 'Class III', 'Class IV'], answer: 2,
      why: 'HR 120–140, falling SBP, RR 30–40, UO 5–15 mL/h and a shock index of 1.6 = Class III (31–40% loss). Low CVP, low CI, high SVR and low ScvO₂ fit the empty tank.' },
    { tag: 'Prioritize', plan: [TP.emerg, TP.shock],
      q: 'A patient arrives after a motorcycle crash, bleeding briskly from a thigh wound. BP 82/60, HR 138, RR 28, SpO₂ 95%. Which intervention should the nurse anticipate as the highest PRIORITY?',
      options: ['Start a norepinephrine infusion titrated to a MAP of 65 mm Hg', 'Control bleeding with direct pressure or a tourniquet', 'Insert an indwelling urinary catheter', 'Draw a CBC and wait for the hemoglobin result before giving blood'], answer: 1,
      why: 'Stop the source first, then restore volume: ATLS 11th ed. puts control of life-threatening external bleeding first in the primary survey (xABCDE). Hemoglobin lags early in acute bleeding, and vasopressors are not first-line in hypovolemia.' },
    { tag: 'Hemodynamics', plan: [TP.hemo, TP.shock],
      q: 'A patient with a pulmonary artery catheter has BP 96/75, CVP 1 mm Hg, PAWP 4 mm Hg, CI 1.8 L/min/m², SVR 1,800 dynes·s/cm⁵. These values are MOST consistent with which condition?',
      options: ['Hypovolemic shock', 'Cardiogenic shock', 'Early septic shock', 'Massive pulmonary embolism'], answer: 0,
      why: 'Empty tank: low preload (CVP, PAWP), low CI, high SVR. Cardiogenic has high PAWP; early septic has low SVR; massive PE has a high CVP.' },
    { tag: 'Fluid choice', plan: [TP.fluid, TP.fe],
      q: 'After 2 days of vomiting and diarrhea, a patient has HR 124, BP 92/68, dry mucous membranes and no signs of bleeding. Which fluid should the nurse anticipate for INITIAL resuscitation?',
      options: ['Dextrose 5% in water (D5W)', '0.45% sodium chloride to replace free-water losses', 'Isotonic crystalloid bolus (LR or normal saline)', 'Hydroxyethyl starch (hetastarch) to expand plasma volume'], answer: 2,
      why: 'Isotonic fluid stays in the extracellular space. Hypotonic fluids shift into cells; HES carries an FDA boxed warning (mortality, kidney injury, bleeding).' },
    { tag: 'Blood + IV fluids', plan: TP.tx,
      q: 'A trauma patient has lactated Ringer\'s infusing through the only IV line when 2 units of PRBCs arrive. Which action is MOST appropriate?',
      options: ['Piggyback the PRBCs into the LR line at the port closest to the patient', 'Prime the blood tubing with 0.9% sodium chloride only', 'Prime the blood tubing with D5W to keep the vein open', 'Dilute the PRBCs with LR to speed the flow'], answer: 1,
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
      options: ['Give another 1 L bolus', 'Stop fluids, sit the patient up and notify the provider', 'Place the patient in Trendelenburg position to support the BP', 'Increase maintenance fluid to 150 mL/h and recheck in 1 hour'], answer: 1,
      why: 'These are signs of fluid overload / pulmonary edema. Stop fluids, sit up, give O₂, notify (diuretic per orders).' },
    { tag: 'Responsiveness', plan: [TP.resp, TP.hemo],
      q: 'After 2 L of crystalloid, a patient remains hypotensive (BP 88/56, HR 118). Which finding BEST predicts that the patient will respond to more fluid?',
      options: ['A central venous pressure (CVP) of 8 mm Hg at end-expiration', 'Stroke volume rises ≥ 10–15% with a passive leg raise', 'Hemoglobin of 9 g/dL', 'A heart rate below 100/min'], answer: 1,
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
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago, IL: American College of Surgeons; 2025.',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago, IL: American College of Surgeons; 2018.',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 9th ed. Chicago, IL: American College of Surgeons; 2012.',
      'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2). Lancet. 2010;376(9734):23-32.',
      'HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT). Lancet. 2020;395(10241):1927-1936.',
      'U.S. Food and Drug Administration. Labeling changes on mortality, kidney injury, and excess bleeding with hydroxyethyl starch products. FDA Safety Communication; July 2021.'
    ],
    note: 'Clinical values reflect these references; verify against your current editions and local protocols. Normal values shown are standard adult reference ranges. Hemorrhage severity and the priority of bleeding control (xABCDE) follow ATLS 11th ed.; the vital-sign class values are the classic teaching table (9th ed.), with the base-deficit and blood-product rows from the 10th ed. (which showed vital signs as trend arrows); the 1 L figure is the 10th ed. initial crystalloid bolus (the 11th ed. favors blood products, including whole blood). Hemodynamic numbers are fictional teaching values: SVR = (MAP − CVP) × 80 ÷ CO, with CO = CI × BSA and BSA 2.0 m².',
    disclaimer: 'For education only. Values are typical teaching values for a 70 kg adult. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
