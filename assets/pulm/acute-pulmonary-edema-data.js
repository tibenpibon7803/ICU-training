/*
 * Acute pulmonary edema — STANDARD-format lesson (Respiratory 1). Page data for ShockUI + CardioUI + PulmUI + LessonUI +
 * LungSoundsUI (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js (classify, meds, contra),
 * assets/pulm/pulm.js ("part 2": edema; classify picture vis type 'cxr'), assets/lesson/lesson.js (case, redflags) and
 * assets/pulm/lung-sounds.js (lscards, lscredits)).
 * Clinical source of truth: 2022 AHA/ACC/HFSA heart failure guideline (Heidenreich 2022: IV loop diuretic at a dose ≥ the home
 * oral dose, BNP), 2021 ESC heart failure guideline (McDonagh 2021: O₂ if SpO₂ < 90%, NIV early for respiratory distress,
 * IV vasodilators when SBP > 110, routine opiates not recommended, intubation for failure on O₂ / NIV, diuretic response:
 * spot urine Na < 50–70 mEq/L at 2 h or UO < 100–150 mL/h over 6 h = inadequate; acute-phase content unchanged by the 2023
 * focused update, McDonagh 2023), ERS/ATS 2017 NIV
 * guideline (Rochwerg 2017: bilevel NIV or CPAP for cardiogenic pulmonary edema), the 2019 TRALI consensus redefinition
 * (Vlaar 2019: within 6 h, hypoxemia, bilateral infiltrates, no / not-main left atrial hypertension), the ISBT 2018 TACO
 * surveillance definition (validated in Wiersum-Osselton 2019: within 12 h, respiratory distress and / or pulmonary edema +
 * cardiovascular changes, fluid overload, ↑ BNP) and the AACN Core Curriculum (Hartjes 2023).
 * Overlap is linked, not repeated: ADHF types, profiles, GDMT → ../cardiovascular/heart-failure.html; ARDS (definitions,
 * ventilation, proning) → ards.html; BP targets and drips in hypertensive emergencies → ../cardiovascular/hypertensive-crisis.html;
 * papillary muscle rupture, acute MR / AS → ../cardiovascular/structural-heart-defects.html; low output, inotropes, MCS →
 * ../shock/cardiogenic.html; crackles → lung-assessment.html#ls-fine-crackles; S3 → ../cardiovascular/heart-assessment.html#ls-s3.
 * The crackles player reuses the Lung assessment recording (assets/audio/lung-sounds/fine-crackles.mp3, SPRSound, CC BY 4.0) and
 * its credit line from clips.json, exactly as on that page.
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 * Teaching values only (protocols vary, e.g. high-dose nitroglycerin); fictional patients.
 * Classic X-ray bands used by the key picture (teaching approximation): PAWP 13–18 cephalization, 18–25 interstitial
 * (Kerley B, cuffing, effusions), > 25 alveolar (bat wing). MAP = DBP + (SBP − DBP) / 3.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '1. Acute pulmonary edema' }],
    end: 'Done with acute pulmonary edema?',
    next: { pre: 'Next', label: 'Respiratory list', href: '../../index.html#respiratory' },
    endLinks: [
      { label: 'Related: Heart failure (types, warm / cold, wet / dry, GDMT)', href: '../cardiovascular/heart-failure.html', icon: 'heart' },
      { label: 'Related: ARDS (the leak that needs a ventilator)', href: 'ards.html', icon: 'lungs' },
      { label: 'Related: Acute pulmonary embolism (sudden dyspnea with clear lungs)', href: 'pulmonary-embolus.html', icon: 'clot' },
      { label: 'Related: Acute respiratory failure (ABGs, oxygen ladder, when NIV fails)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: Hypertensive crisis (BP targets, IV drips)', href: '../cardiovascular/hypertensive-crisis.html', icon: 'gauge' },
      { label: 'Related: Cardiogenic shock (low output, inotropes)', href: '../shock/cardiogenic.html', icon: 'pump' },
      { label: 'Skill: Lung assessment (crackles)', href: 'lung-assessment.html#ls-fine-crackles', icon: 'steth' }
    ]
  };

  /* ---------- page shell (STANDARD: key picture → bedside → which kind → fix → watch for → hear it → mini case → test) ---------- */
  D.page = {
    title: 'Acute Pulmonary Edema',
    lead: 'Fluid floods the lungs from the blood side: pushed out by pressure (cardiogenic) or let out by a leaky membrane (non-cardiogenic). Sit them up, unload the heart, give them pressure.',
    eyebrow: 'CCRN test plan · Respiratory 1',
    format: { type: 'standard', min: 20 },
    hero: ['#0b2545', '#0d3c75', '#1565c0'],
    chips: ['PAWP > 18 = cardiogenic', 'Upright, legs down', 'CPAP / BiPAP early', 'SCAPE: high-dose NTG', 'No routine morphine'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: push or leak?', sub: 'Drag the pressure up, or damage the membrane. Watch the fluid move and the X-ray change.', components: ['edema'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Pick a patient. Tap the numbered chips to assess.', components: ['bedside'] },
      { id: 'which', nav: 'Which kind?', title: 'Cardiogenic or not? TACO or TRALI?', sub: 'Side-by-side tables. The third tab lists the other leaks.', components: ['classify'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: upright, pressure, unload', sub: 'Step through care, sort the NIV patients, then flip the drug cards.', components: ['steps', 'contra', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags on NIV, on the drips and after diuresis. Tap a card.', components: ['redflags'] },
      { id: 'hear', nav: 'Hear it', title: 'Hear it: crackles', sub: 'Fine crackles: small airways snapping open through fluid.', components: ['lscards@lscrk'],
        links: [{ label: 'All lung sounds', href: 'lung-assessment.html#ls-fine-crackles', ghost: true }, { label: 'S3 gallop (heart sounds)', href: '../cardiovascular/heart-assessment.html#ls-s3', ghost: true }] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions in SCAPE. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz', 'lscredits'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    ape: 'Acute pulmonary edema',
    ards: 'Acute respiratory distress syndrome (ARDS)',
    arf: 'Acute respiratory failure',
    hf: 'Heart failure',
    htn: 'Hypertensive crisis',
    acs: 'Acute coronary syndrome',
    cs: 'Cardiogenic shock',
    shd: 'Structural heart defects (acquired and congenital, including valvular disease)',
    transf: 'Transfusion reactions (e.g., TRALI, TACO)',
    nippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    o2: 'oxygen therapy delivery devices',
    airway: 'airway management',
    prev: 'prevention of complications related to mechanical ventilation and NIPPV',
    blood: 'transfusion of blood products, exchange transfusions, massive transfusions',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    co: 'Recognize early signs of decreased cardiac output',
    resp: 'Evaluate patient’s response to interventions',
    fluid: 'Manage patient fluid and electrolyte balance',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['1. ' + TP.ape, '3. ' + TP.ards, '4. ' + TP.arf] },
      { label: 'Cardiovascular', icon: 'heart', items: ['11. ' + TP.hf, '12. ' + TP.htn, '1. ' + TP.acs, '8. ' + TP.cs, '14. ' + TP.shd] },
      { label: 'Hematology and Immunology', icon: 'blood', items: ['2f. ' + TP.transf] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.nippv, TP.o2, TP.airway, TP.prev, TP.blood, TP.mHemo, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.co, TP.resp, TP.fluid, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. "Recognize indications…" group: the first four are listed under Respiratory, transfusion under Hematology and Immunology, hemodynamic monitoring under Cardiovascular, medications under General. Nursing actions: the first under Cardiovascular, the others under General. Respiratory is 12% of the exam.'
  };

  /* ---------- 1) key picture: Starling forces (pulm.js part 2) ---------- */
  D.edema = {
    intro: 'Fluid leaves the capillary when the <b>push</b> (hydrostatic pressure ≈ PAWP) beats the <b>pull</b> (albumin, oncotic pressure). Lymphatics clear a little extra. Too much push = <b>cardiogenic</b>. A torn membrane = <b>non-cardiogenic</b> (leak).',
    pawp: { min: 4, max: 36, start: 10, cut: 18 },
    leak: { start: 0 },
    presets: [
      { id: 'n', label: 'Normal', sub: 'PAWP 10', sev: 'normal', pawp: 10, leak: 0 },
      { id: 'i', label: 'Interstitial', sub: 'PAWP 22', sev: 'moderate', pawp: 22, leak: 0 },
      { id: 'c', label: 'Flash / SCAPE', sub: 'PAWP 30', sev: 'critical', pawp: 30, leak: 0 },
      { id: 'l', label: 'Leak (ARDS, TRALI)', sub: 'PAWP 10', sev: 'severe', pawp: 10, leak: 0.85 }
    ],
    stages: [
      { id: 'dry', label: 'Dry', sev: 'normal',
        cardio: 'Push and pull nearly balance. The small extra fluid is carried away by the <b>lymphatics</b>.',
        leak: 'Push and pull nearly balance. The small extra fluid is carried away by the <b>lymphatics</b>.' },
      { id: 'early', label: 'Early', sev: 'mild',
        cardio: 'PAWP ~13–18: lymph flow rises and keeps up. Upper-lobe vessels fill (<b>cephalization</b>). Mild dyspnea on exertion.',
        leak: 'The membrane starts to leak <b>protein-rich</b> fluid even at a normal PAWP. The X-ray can still look nearly clear.',
        mixed: 'Some extra pressure plus a mild leak: fluid starts to collect in the interstitium sooner than with either alone.' },
      { id: 'inter', label: 'Interstitial', sev: 'moderate',
        cardio: 'PAWP ~18–25: lymphatics are overwhelmed. Fluid thickens the walls: <b>Kerley B lines</b>, cuffing, small effusions. Tachypnea, fine crackles at the bases.',
        leak: 'Protein pulls more water out with it. Stiff lungs, tachypnea, falling SpO₂.',
        mixed: 'High pressure plus a leaky membrane: the interstitium fills at a lower PAWP than pressure alone. Pressure signs (cephalization, Kerley B) plus patchy leak.' },
      { id: 'alv', label: 'Alveolar flooding', sev: 'critical',
        cardio: 'PAWP &gt; 25: fluid floods the alveoli. <b>Bat-wing</b> opacities, crackles to the apices, <b>pink frothy sputum</b>, SpO₂ falls: O₂ cannot cross water (shunt).',
        leak: 'Alveoli fill with protein-rich fluid: <b>patchy, peripheral</b> opacities, normal heart size, no Kerley lines. Diuretics barely help: think <a href="ards.html">ARDS</a>, TRALI.',
        mixed: 'High pressure plus a leaky membrane: the alveoli flood at a lower PAWP than pressure alone. Treat the pressure (nitrate, diuretic if overloaded) <b>and</b> the cause of the leak.' }
    ],
    cxr: {
      cardio: [[0, 'Clear lungs: lower-zone vessels bigger than upper'], [1, '<b>Cephalization</b>: upper-lobe vessels as big as lower'], [2, '<b>Kerley B lines</b>: short horizontal lines at the lateral bases'], [2, 'Small <b>effusions</b>; heart often large (may be normal in flash edema)'], [3, '<b>Bat-wing</b> (perihilar) opacities, both sides']],
      leak: [[1, '<b>Patchy, peripheral</b> opacities on both sides'], [1, 'Normal heart size; no Kerley lines, few effusions', true], [3, 'Dense areas with <b>air bronchograms</b>', true]]
    },
    us: [
      '<b>A-lines</b> (horizontal echoes of the pleura): dry, aerated lung.',
      'A few <b>B-lines</b> (vertical "comet tails" from the pleura) appear before the X-ray changes.',
      '<b>≥ 3 B-lines</b> per zone in ≥ 2 zones on both sides = interstitial edema.',
      'Confluent B-lines ("white lung"). Pressure: even, both sides, shrink with diuresis. Leak: patchy, with spared areas and an irregular pleural line.'
    ],
    note: 'Teaching model. The PAWP bands are the classic X-ray correlation; real patients vary (a flash rise can flood the alveoli before the X-ray catches up). Low albumin lowers the pull but rarely causes edema on its own.'
  };

  /* ---------- 2) bedside: SCAPE, TACO, TRALI ---------- */
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'ICU · Bed 4',
    bagLabel: 'IV',
    mapTarget: 65,
    teaching: 'Same wet lungs, three different stories. <b>BP, neck veins, temperature and timing</b> tell you push (cardiogenic, TACO) from leak (TRALI).',
    pearls: [
      { icon: 'clock', text: 'Both can start during the transfusion. TRALI: within <b>6 h</b>; TACO: within <b>12 h</b>. Stop the transfusion first, then tell them apart by BP, JVD, BNP and fever.' }
    ],
    extras: ['temp', 'uo'],
    ranges: { uo: { lo: 30, critLo: 20 }, spo2: { lo: 92, critLo: 88 } },
    infoRows: [{ key: 'exam', label: 'Exam' }, { key: 'mon', label: 'Monitor' }, { key: 'labs', label: 'Labs + imaging' }, { key: 'plan', label: 'Verdict' }],
    stages: [
      { id: 'scape', label: 'Flash edema: SCAPE', short: 'SCAPE', sub: 'BP 210/120', sev: 'critical', tag: 'NIV',
        vitals: { hr: 122, sbp: 210, dbp: 120, spo2: 84, rr: 36, temp: 36.8, pleth: 0.55, rhythm: 'sinus', st: 0, lead: 'II', uo: 20 },
        patient: { pallor: 0.35, mottle: 0, sweat: 0.9, cyan: 0.35, mental: 1, neck: 0.5, urine: 0.25, conc: 0.4, edema: 0.2, crackles: 1, rr: 36, flush: 0, trachea: 0, airway: 'niv' },
        info: { exam: 'Woke up gasping; bolt upright, can say 2–3 words; pink frothy sputum; crackles to the apices; cool, clammy', mon: 'Sinus tach 122; SpO₂ 84% on a non-rebreather → CPAP just applied', labs: 'BNP 1,240; troponin mildly ↑; CXR bat-wing; B-lines everywhere', plan: 'Sympathetic crashing APE: CPAP / BiPAP now + high-dose NTG' } },
      { id: 'taco', label: 'During a transfusion: TACO', short: 'TACO', sub: 'BP ↑, JVD', sev: 'severe', tag: 'Push',
        vitals: { hr: 108, sbp: 178, dbp: 96, spo2: 88, rr: 30, temp: 37.2, pleth: 0.75, rhythm: 'sinus', st: 0, lead: 'II', uo: 25 },
        patient: { pallor: 0.25, mottle: 0, sweat: 0.4, cyan: 0.15, mental: 0, neck: 0.8, urine: 0.3, conc: 0.4, edema: 0.6, crackles: 0.85, rr: 30, flush: 0, trachea: 0, airway: 'nc' },
        info: { exam: 'Age 84, HF (EF 30%); 2nd unit of PRBCs over 1 h + 2 L IV fluid today; JVD, S3, crackles, leg edema', mon: 'Sinus 108; BP up from 136/70', labs: 'BNP 1,450 (380 before); CXR: bigger heart, edema, effusions', plan: 'TACO: stop, sit up, O₂, IV loop diuretic, report' } },
      { id: 'trali', label: 'During a transfusion: TRALI', short: 'TRALI', sub: 'BP ↓, fever', sev: 'critical', tag: 'Leak',
        vitals: { hr: 126, sbp: 84, dbp: 50, spo2: 80, rr: 34, temp: 38.6, pleth: 0.45, rhythm: 'sinus', st: 0, lead: 'II', uo: 15 },
        patient: { pallor: 0.45, mottle: 0.2, sweat: 0.6, cyan: 0.45, mental: 1, neck: -0.2, urine: 0.2, conc: 0.5, edema: 0, crackles: 0.8, rr: 34, flush: 0, trachea: 0, airway: 'nc' },
        info: { exam: 'Age 45, post-op bleeding; 1 h into plasma (FFP); flat neck veins; crackles both sides; frothy secretions', mon: 'Sinus tach 126; BP down from 122/74; fever 38.6', labs: 'BNP 90; WBC falls (transient leukopenia); echo: normal LV; CXR: bilateral infiltrates', plan: 'TRALI: stop, O₂ / intubate, support BP, NO diuretic, report' } }
    ],
    hotspots: [
      { id: 'airway', x: 254, y: 96, ax: 201, ay: 152, icon: 'airway', title: 'Airway + sputum', short: 'Airway',
        look: ['Pink, frothy sputum = alveolar flooding', 'Talking in words, not sentences; tripod or bolt upright', 'Can they protect the airway and follow commands? (needed for NIV)'],
        now: ['CPAP mask just applied: sealed; pink frothy sputum; follows commands', 'Short sentences; no froth yet', 'Frothy pink secretions; drowsy: airway at risk'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'lungs', title: 'Breathing + crackles', short: 'Breathing',
        look: ['RR, work of breathing, accessory muscles, SpO₂', 'Fine crackles start at the bases and climb as edema worsens', 'Wheeze can occur too ("cardiac asthma")'],
        now: ['RR 36, crackles to the apices', 'RR 30, crackles halfway up', 'RR 34, crackles both sides'] },
      { id: 'neck', x: 130, y: 205, ax: 214, ay: 160, icon: 'neck', title: 'Neck veins (JVD)', short: 'JVD',
        look: ['JVD, S3, edema, weight gain = volume (push)', 'Flat neck veins + edema = leak, not overload'],
        now: ['Mild JVD', '<b>JVD</b> to the angle of the jaw at 45°', '<b>Flat</b>'] },
      { id: 'iv', x: 112, y: 62, ax: 76, ay: 96, icon: 'blood', title: 'IV: transfusion?', short: 'IV / blood',
        look: ['Any blood product in the last 6–12 h? Stop it first; keep the line open with NS (new tubing)', 'Rate and volume: total intake vs output'],
        now: ['No blood; saline lock', '2nd unit PRBCs, 1 h, + 2 L fluid today', 'Plasma (FFP), started 1 h ago'] },
      { id: 'temp', x: 330, y: 254, ax: 342, ay: 216, icon: 'thermo', title: 'Skin + temperature', short: 'Skin',
        look: ['Cool, clammy, diaphoretic = sympathetic surge or low output', 'Fever + hypotension during a transfusion: TRALI (or sepsis, hemolysis)'],
        now: ['Cool, clammy, sweaty; 36.8 °C', 'Warm; 37.2 °C', '<b>Fever 38.6 °C</b>, mottled knees'] },
      { id: 'bp', x: 420, y: 52, icon: 'gauge', title: 'BP + heart', short: 'BP',
        look: ['High BP = push (SCAPE, TACO): unload with nitrates', 'Low BP = leak (TRALI) or pump failure: no nitrates, no diuretic until perfused', 'New murmur after an MI? Papillary muscle rupture'],
        now: ['210/120: high afterload', '178/96: up from 136/70', '<b>84/50</b>: down from 122/74'] },
      { id: 'uo', x: 580, y: 52, icon: 'kidney', title: 'Urine + balance', short: 'Urine',
        look: ['Hourly UO, strict I&amp;O, daily weight', 'Expect a brisk response within 1–2 h of an IV loop diuretic'],
        now: ['20 mL/h', '25 mL/h; +2.8 L today', '15 mL/h'] },
      { id: 'labs', x: 120, y: 330, icon: 'flask', title: 'Labs + imaging', short: 'Labs',
        look: ['BNP / NT-proBNP (BNP &lt; 100 makes HF unlikely), troponin, ABG, K, Mg, creatinine', 'CXR, lung ultrasound (B-lines), echo (LV, valves)', 'Transfusion reaction: return bag + tubing; blood bank work-up'],
        now: ['BNP 1,240; ABG 7.24 / 52 / 58', 'BNP 1,450 (380 before)', 'BNP 90; echo normal LV'] }
    ]
  };

  /* ---------- 3) which kind? (CardioUI classify; pictures: pulm.js vis 'cxr') ---------- */
  D.classify = {
    sets: [
      { id: 'cvn', label: 'Cardiogenic vs not', sub: 'push or leak', startCompare: true, compareLabel: 'Side by side',
        rows: [{ key: 'why', label: 'Mechanism' }, { key: 'pawp', label: 'PAWP' }, { key: 'bnp', label: 'BNP' }, { key: 'echo', label: 'Echo' }, { key: 'xray', label: 'X-ray' }, { key: 'diur', label: 'Diuretic' }, { key: 'time', label: 'Timing' }],
        items: [
          { id: 'cardio', label: 'Cardiogenic', short: 'Cardiogenic', sub: 'pressure', sev: 'severe', vis: { type: 'cxr', kind: 'cardio', stage: 3 },
            text: 'High left-sided pressure pushes protein-poor fluid out.',
            rows: { why: '↑ hydrostatic pressure (LV failure, MI, valve, HTN, volume)', pawp: '<b>&gt; 18 mmHg</b>', bnp: 'High (&gt; 500 likely; &lt; 100 unlikely)', echo: 'Low EF, stiff LV or bad valve; big LA', xray: 'Big heart, cephalization, Kerley B, effusions, bat wing', diur: '<b>Improves fast</b> (with nitrates)', time: 'Minutes (flash) to days' } },
          { id: 'leak', label: 'Non-cardiogenic', short: 'Non-cardiogenic', sub: 'leak', sev: 'critical', vis: { type: 'cxr', kind: 'leak', stage: 3 },
            text: 'A damaged membrane lets protein-rich fluid out at a normal pressure.',
            rows: { why: '↑ permeability (ARDS, TRALI) or extreme pressure swings (neurogenic, post-obstructive)', pawp: '<b>≤ 18 mmHg</b> (not high enough to explain the edema; often normal, 6–12)', bnp: 'Usually low or mildly ↑', echo: 'Normal LV and valves', xray: 'Patchy, peripheral; normal heart; few effusions', diur: '<b>Little help</b>; may drop BP', time: 'Hours after the insult (ARDS: within 1 week)' } }
        ] },
      { id: 'tt', label: 'TACO vs TRALI', sub: 'during a transfusion', startCompare: true, compareLabel: 'Side by side',
        rows: [{ key: 'what', label: 'What' }, { key: 'when', label: 'Onset' }, { key: 'bp', label: 'BP' }, { key: 'temp', label: 'Fever' }, { key: 'vol', label: 'JVD · BNP' }, { key: 'diur', label: 'Diuretic' }, { key: 'do', label: 'Do' }],
        items: [
          { id: 'taco', label: 'TACO', short: 'TACO', sub: 'too much, too fast', sev: 'severe', vis: { type: 'cxr', kind: 'cardio', stage: 2 },
            text: 'Transfusion-associated circulatory overload: volume the heart cannot handle.',
            rows: { what: 'Hydrostatic (cardiogenic) edema; risk: age &gt; 70, HF, kidney disease, positive balance, fast rate', when: 'Within <b>12 h</b>', bp: '<b>Hypertension</b>, wide pulse pressure', temp: 'Usually none (can occur)', vol: '<b>JVD</b>, S3, edema; <b>BNP high</b> (&gt; 1.5 × pre-transfusion)', diur: '<b>Improves</b>', do: 'Stop, sit up, O₂, IV loop diuretic; report. Prevent: one unit, then reassess; slow rate' } },
          { id: 'trali', label: 'TRALI', short: 'TRALI', sub: 'leak', sev: 'critical', vis: { type: 'cxr', kind: 'leak', stage: 3 },
            text: 'Transfusion-related acute lung injury: donor antibodies activate neutrophils in the lung.',
            rows: { what: 'Permeability edema (ARDS-like); often plasma-rich products (FFP, platelets)', when: 'Within <b>6 h</b>', bp: '<b>Hypotension</b> (sometimes high)', temp: '<b>Fever</b>, chills; transient leukopenia', vol: 'Flat neck veins; <b>BNP low</b>; PAWP normal', diur: '<b>Worse</b>: avoid', do: 'Stop, O₂ → intubate (6 mL/kg PBW), fluids / pressors; report to the blood bank (donor work-up)' } }
        ] },
      { id: 'other', label: 'Other leaks', sub: 'non-cardiogenic', cols: 3, colsSm: 3, compareLabel: 'Compare all',
        rows: [{ key: 'trig', label: 'Trigger' }, { key: 'clue', label: 'Clue' }, { key: 'do', label: 'Do' }],
        items: [
          { id: 'ards', label: 'ARDS', short: 'ARDS', sub: 'sepsis, pneumonia', sev: 'critical', text: 'Diffuse inflammatory leak. Full lesson: <a href="ards.html">ARDS</a>.',
            rows: { trig: 'Sepsis, pneumonia, aspiration, pancreatitis, trauma', clue: 'P/F ≤ 300 on PEEP, bilateral infiltrates, not explained by the heart', do: 'Lung-protective ventilation, PEEP, prone; conservative fluids' } },
          { id: 'npe', label: 'Post-obstructive', short: 'Post-obstructive', sub: 'negative pressure', sev: 'severe', text: 'Gasping against a closed glottis sucks fluid into the alveoli.',
            rows: { trig: 'Laryngospasm at extubation, choking, strangulation, airway tumor', clue: 'Young, muscular; pink froth within minutes to ~2 h after the obstruction', do: 'O₂, CPAP / PEEP; usually clears in 12–48 h' } },
          { id: 'neuro', label: 'Neurogenic', short: 'Neurogenic', sub: 'brain injury', sev: 'severe', text: 'A catecholamine storm after a brain insult.',
            rows: { trig: 'SAH, TBI, seizures, ICH', clue: 'Hypoxemia minutes to hours after the insult', do: 'Treat the brain; O₂ / PEEP; often resolves in 48–72 h' } },
          { id: 'reexp', label: 'Re-expansion', short: 'Re-expansion', sub: 'after a tap', sev: 'moderate', text: 'A lung collapsed for days re-expands too fast.',
            rows: { trig: 'Large thoracentesis or chest tube for a big effusion / pneumothorax', clue: 'Cough, chest tightness, falling SpO₂ during or soon after drainage', do: 'Stop / clamp per order; limit to ~1–1.5 L at a time; O₂' } },
          { id: 'hape', label: 'High altitude', short: 'High altitude', sub: '> 2,500 m', sev: 'moderate', text: 'Uneven hypoxic vasoconstriction over-pressurizes some capillaries.',
            rows: { trig: 'Fast ascent above ~2,500 m', clue: 'Dyspnea at rest, cough, day 2–4 at altitude', do: '<b>Descend</b>, O₂; nifedipine' } },
          { id: 'tox', label: 'Opioid / salicylate', short: 'Opioid · ASA', sub: 'toxic', sev: 'severe', text: 'Drugs that injure the membrane.',
            rows: { trig: 'Heroin / opioid overdose, salicylate toxicity', clue: 'Edema after naloxone revival; ASA: tinnitus, mixed acid–base', do: 'Airway, O₂ / PEEP; ASA: bicarbonate, dialysis' } }
        ] }
    ],
    note: 'PAWP &gt; 18 mmHg points to a cardiogenic cause (the 2012 Berlin ARDS definition dropped the PAWP rule: both can coexist). TRALI: 2019 consensus redefinition. TACO: ISBT 2018 surveillance criteria. Other transfusion reactions (hemolytic, allergic, febrile) are a separate test-plan item (Hematology and Immunology 2f).'
  };

  /* ---------- 4) fix it ---------- */
  D.fix = { steps: [
    { icon: 'bed', title: 'Upright, legs down', bullets: ['<b>High Fowler\'s</b>, legs dangling: less venous return (preload)', 'Stop any transfusion or IV fluid that is running', 'Continuous SpO₂, ECG; arterial line if titrating drips'] },
    { icon: 'lungs', title: 'Oxygen → NIV early', bullets: ['O₂ if SpO₂ &lt; 90%; do not wait for an ABG', '<b>CPAP / BiPAP</b> for distress (RR &gt; 25, SpO₂ &lt; 90%): ↑ intrathoracic pressure ↓ <b>preload and afterload</b>, reopens alveoli, cuts intubations', 'CPAP 5–10 cmH₂O, or BiPAP IPAP 10–15 / EPAP 5–8; BiPAP if CO₂ is rising'],
      more: 'Start low, mask sealed, stay with the patient, coach the breathing. Reassess RR, work of breathing, SpO₂, mental status and an ABG within <b>1–2 h</b>. No NIV if the patient cannot protect the airway, is vomiting, is unstable or has facial trauma: sort them in the game below.' },
    { icon: 'syringe', title: 'Unload: vasodilate', bullets: ['<b>SCAPE</b> (very high BP): <b>high-dose IV nitroglycerin</b>, titrated up every few minutes per protocol', 'Hold if SBP &lt; 90–100, <b>RV infarct</b>, PDE-5 inhibitor (24–48 h)', 'Severe AS or obstructive HOCM: great caution only (small doses, arterial line, per provider)', 'Severe HTN: nitroprusside, nicardipine or clevidipine: see <a href="../cardiovascular/hypertensive-crisis.html">Hypertensive crisis</a>'],
      warn: 'Avoid IV fluids "for the BP" in SCAPE: the problem is fluid in the wrong place and a squeezed circulation, not a dry patient.' },
    { icon: 'drop', title: 'Diurese if overloaded', bullets: ['IV loop diuretic: dose <b>≥ the home oral dose</b> (furosemide 20–40 mg if diuretic-naive)', 'UO hourly (adequate: ≥ 100–150 mL/h over the first 6 h, or spot urine Na ≥ 50–70 mEq/L at 2 h); <b>K and Mg</b>, creatinine, daily weight', 'Leak (TRALI, ARDS) or low BP: no reflex diuretic'] },
    { icon: 'search', title: 'Treat the cause', bullets: ['12-lead + troponin: <b>ACS → cath lab</b>', 'Rhythm: AF with RVR, brady: rate or rhythm control', 'New murmur: acute MR / AS, papillary rupture: <a href="../cardiovascular/structural-heart-defects.html">Structural heart</a>', 'Missed meds, salt, NSAIDs, kidney failure (dialysis)'] },
    { icon: 'warn', title: 'No routine morphine · know when to intubate', bullets: ['Morphine is <b>not routine</b>: respiratory depression, vomiting on a mask, more intubations', 'Intubate: worse on NIV (RR, SpO₂ &lt; 90% on high FiO₂, rising CO₂, acidosis), ↓ LOC, can\'t protect airway, shock, arrest', 'Low output (cold + wet, hypotension): inotrope: <a href="../shock/cardiogenic.html">Cardiogenic shock</a>'] }
  ] };

  /* NIV: go or no-go? (CardioUI contra) */
  D.contra = {
    title: 'NIV: go or no-go?',
    prompt: 'Tap each patient with acute pulmonary edema who should NOT get CPAP / BiPAP (intubate or treat first). Then Check.',
    labels: { abs: 'No-go', rel: 'Caution', no: 'Go: NIV fits' },
    items: [
      { text: 'GCS 8, snoring, not following commands', kind: 'abs', why: 'Cannot protect the airway: intubate.' },
      { text: 'Vomiting', kind: 'abs', why: 'Aspiration risk under a full-face mask: no NIV.' },
      { text: 'BP 74/40, mottled, on norepinephrine', kind: 'abs', why: 'Hemodynamically unstable: positive pressure can drop the BP further; secure the airway and support the circulation.' },
      { text: 'Facial fractures after a fall', kind: 'abs', why: 'The mask cannot seal and may harm: no NIV.' },
      { text: 'Anxious, keeps lifting the mask', kind: 'rel', why: 'Coach, stay at the bedside, adjust the fit. NIV can still work; watch closely.' },
      { text: 'Thick secretions, weak cough', kind: 'rel', why: 'Relative: suction, frequent checks; low threshold to intubate.' },
      { text: 'BP 214/118, pink froth, alert', kind: 'no', why: 'Classic SCAPE: NIV + high-dose nitroglycerin. Pressure lowers preload and afterload.' },
      { text: 'PaCO₂ 56, pH 7.29, awake', kind: 'no', why: 'Hypercapnia with a protected airway: BiPAP helps ventilation. Recheck the ABG in 1–2 h.' }
    ]
  };

  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'first', label: 'First line' }, { id: 'more', label: 'BP · low output' }],
    start: 'first',
    items: [
      { id: 'ntg', group: 'first', name: 'Nitroglycerin', icon: 'syringe', tag: 'preload + afterload', dose: 'SL 0.4 mg every 5 min, then IV: start ~10–20 mcg/min and titrate every 3–5 min. <b>SCAPE</b>: high-dose protocols (e.g., ≥ 100 mcg/min, IV boluses) per order',
        give: ['High or normal BP with pulmonary edema (SBP &gt; 110)', 'Arterial line or BP every 5 min while titrating; headache is common'],
        hold: ['SBP &lt; 90–100 or symptomatic hypotension', '<b>RV infarct</b> (preload-dependent)', '<b>PDE-5 inhibitor</b>: sildenafil / vardenafil 24 h, tadalafil 48 h', 'Caution, not routine hold: severe AS, obstructive HOCM (small doses, arterial line, per provider)'] },
      { id: 'loop', group: 'first', name: 'Furosemide · bumetanide', icon: 'drop', tag: 'loop diuretic', dose: 'Furosemide IV 20–40 mg if naive, or <b>≥ home daily oral dose</b> IV (bumetanide 1 mg ≈ furosemide 40 mg PO ≈ 20 mg IV)',
        give: ['Volume overload: JVD, edema, weight gain, TACO', 'Strict I&amp;O, hourly UO, daily weight; creatinine', 'Replace K (goal ≥ 4) and Mg (goal ≥ 2) alongside: watch for dysrhythmias', 'Large doses: IV no faster than 4 mg/min (ototoxicity)'],
        hold: ['Hypotension, shock, leak without overload (TRALI)', 'Severe hypokalemia (e.g., K &lt; 3.0) or arrhythmias: notify before the next dose', 'Anuria'] },
      { id: 'o2', group: 'first', name: 'CPAP / BiPAP', icon: 'mask', tag: 'NIV', dose: 'CPAP 5–10 cmH₂O; or BiPAP IPAP 10–15 / EPAP 5–8; FiO₂ to SpO₂ ≥ 90%',
        give: ['Respiratory distress, SpO₂ &lt; 90% despite O₂', 'Rising CO₂ or tiring: BiPAP'],
        hold: ['Cannot protect airway, ↓ LOC, vomiting', 'Hemodynamic instability, facial trauma, arrest', 'Worse after 1–2 h: intubate'] },
      { id: 'snp', group: 'more', name: 'Nitroprusside', icon: 'syringe', tag: 'arterial + venous', dose: '0.3 mcg/kg/min, titrate every few minutes; arterial line',
        give: ['Severe HTN with pulmonary edema; acute MR / AR (afterload cut)', 'Protect from light'],
        hold: ['Hypotension; cyanide / thiocyanate toxicity (high dose, long use, kidney failure)', 'ACS (coronary steal)'] },
      { id: 'ccb', group: 'more', name: 'Nicardipine · clevidipine', icon: 'syringe', tag: 'afterload', dose: 'Nicardipine 5 mg/h ↑ 2.5 mg/h every 5–15 min (max 15); clevidipine 1–2 mg/h, double every 90 s',
        give: ['Hypertensive emergency with pulmonary edema: smooth afterload cut', 'Usually with a nitrate and diuretic'],
        hold: ['Hypotension; severe aortic stenosis', 'Clevidipine: soy or egg allergy'] },
      { id: 'ino', group: 'more', name: 'Dobutamine · milrinone', icon: 'heart', tag: 'low output', dose: 'Dobutamine 2.5–10 mcg/kg/min; milrinone 0.125–0.75 mcg/kg/min (renal dosing)',
        give: ['Cold and wet: low output, hypoperfusion despite filling', 'Bridge while the cause is fixed (see Cardiogenic shock)'],
        hold: ['Tachydysrhythmias, ischemia', 'Milrinone: hypotension, kidney failure (accumulates)'] }
    ]
  };

  /* ---------- 5) watch for (redflags) ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'niv', label: 'On NIV' }, { id: 'tx', label: 'From treatment' }, { id: 'dz', label: 'From the disease' }],
    items: [
      { group: 'niv', icon: 'lungs', label: 'Failing NIV', when: 'Reassess at 1–2 h', sev: 'critical',
        signs: ['RR rising, accessory muscles, can\'t finish words', 'SpO₂ &lt; 90% on high FiO₂', 'Exhaustion, paradoxical breathing'],
        do: ['Call the provider and RT now; prepare for intubation', 'Check mask fit and leaks', 'ABG'] },
      { group: 'niv', icon: 'brain', label: 'Confusion · CO₂ retention', when: 'Drowsy on the mask', sev: 'critical',
        signs: ['New confusion, somnolence, headache', 'PaCO₂ rising, pH falling'],
        do: ['ABG now; BiPAP settings per order', 'Cannot protect airway: intubate', 'Hold sedatives and opioids'] },
      { group: 'niv', icon: 'warn', label: 'Vomiting · aspiration', when: 'Full-face mask', sev: 'severe',
        signs: ['Nausea, retching, gastric distension', 'New coarse crackles, falling SpO₂'],
        do: ['Remove the mask, suction, turn to the side', 'Antiemetic per order; reassess NIV'] },
      { group: 'tx', icon: 'gauge', label: 'Hypotension after nitrates', when: 'High-dose NTG, NIV', sev: 'critical',
        signs: ['SBP &lt; 90, dizziness, ↓ LOC', 'Check: RV infarct? PDE-5 inhibitor? dry?'],
        do: ['Stop / reduce the NTG; lay flatter', 'Notify; 12-lead with right-sided leads', 'Small fluid bolus only per order'] },
      { group: 'tx', icon: 'ecg', label: 'Low K · low Mg after diuresis', when: 'Brisk diuresis', sev: 'severe',
        signs: ['K &lt; 3.5 (goal ≥ 4), Mg &lt; 2 (cardiac goal ≥ 2)', 'PVCs, U waves, long QT, weakness'],
        do: ['Replace K and Mg per protocol', 'Monitor rhythm; recheck labs', 'Hold digoxin if toxic'] },
      { group: 'tx', icon: 'kidney', label: 'Oliguria despite diuretic', when: 'Check at 2 h and 6 h', sev: 'severe',
        signs: ['Spot urine Na &lt; 50–70 mEq/L at 2 h or UO &lt; 100–150 mL/h in the first 6 h (ESC 2021)', 'UO &lt; 0.5 mL/kg/h, rising creatinine', 'Weight not falling, still wet'],
        do: ['Notify: double the dose, add a thiazide, or ultrafiltration / dialysis', 'Bladder scan, check the catheter', 'Low output? Think inotrope'] },
      { group: 'dz', icon: 'heart', label: 'New murmur after an MI', when: 'Days 2–7', sev: 'critical',
        signs: ['Sudden pulmonary edema + shock', 'New holosystolic murmur at the apex (papillary muscle rupture, acute MR) or left sternal border with a thrill (VSR)'],
        do: ['STAT echo; notify', 'Afterload reduction, IABP / MCS; urgent surgery', 'See <a href="../cardiovascular/structural-heart-defects.html">Structural heart</a>'] },
      { group: 'dz', icon: 'pulse', label: 'Cold and wet: low output', when: 'Pump failing', sev: 'critical',
        signs: ['SBP &lt; 90, cool mottled skin, confusion, lactate ↑, UO ↓', 'Narrow pulse pressure'],
        do: ['No nitrates; inotrope ± vasopressor per order', 'See <a href="../shock/cardiogenic.html">Cardiogenic shock</a>'] }
    ]
  };

  /* ---------- 6) hear it: fine crackles (LungSoundsUI; same recording and credit as the Lung assessment page) ---------- */
  D.lsAudio = { base: '../../assets/audio/lung-sounds/' };
  D.lscrk = {
    items: [
      { id: 'fine-crackles', name: 'Fine crackles', clip: 'fine-crackles', tag: 'Popping · brief', sev: 'moderate', sub: 'Old term: rales.',
        means: 'Small airways <b>snapping open</b> through fluid: in edema they start at the bases and climb',
        wvnote: 'Patient recording from a child (SPRSound). Yellow bars: each breath experts marked as fine crackles. Listen for tiny, sharp clicks in clusters.',
        chips: ['Tiny, high, sharp', 'Late inspiration', 'Do not clear with cough'], diag: { i: 3, e: 1, w: 1, p: 1, adv: 'fine' },
        more: [['In pulmonary edema', 'Both bases first; to the apices = alveolar flooding. Track the level each hour'],
          ['Also listen for', '<b>S3</b> (volume overload) at the apex; a <b>new murmur</b> after an MI'],
          ['Nurse action', 'Rising crackles + SpO₂ ↓ + RR ↑: report, sit up, O₂ / NIV']] }
    ]
  };
  D.lscredits = {
    title: 'Sound credits',
    intro: 'The crackles recording on this page is the one on the <a href="lung-assessment.html">Lung assessment</a> page (SPRSound, children’s patient recordings, CC BY 4.0). It is not synthesized. ICU Training is free, has no ads and is non-commercial.',
    items: [{ clip: 'fine-crackles', name: 'Fine crackles' }],
    onlyUsed: true
  };

  /* ---------- 7) mini case: SCAPE ---------- */
  D.case = {
    title: 'Mr. T, 68: "I can\'t breathe"',
    intro: 'Hypertension, HFpEF, missed his BP pills for 3 days. Woke at 0300 gasping. Bolt upright, <b>pink frothy sputum</b>, crackles to the apices, diaphoretic, alert. On a non-rebreather.',
    start: { hr: 118, sbp: 212, dbp: 124, spo2: 84, rr: 36 },
    steps: [
      { label: 'First move', cue: 'BP <b>212/124</b>, SpO₂ <b>84%</b> on a non-rebreather, RR 36. Follows commands; no vomiting.',
        options: [
          { text: 'Sit him up, legs down; start CPAP / BiPAP', ok: true, why: 'Upright with legs dependent cuts venous return. NIV lowers preload and afterload, reopens flooded alveoli and reduces intubation. He is awake and protecting his airway.' },
          { text: 'Morphine 4 mg IV to ease the air hunger', why: 'Not routine: respiratory depression, vomiting under a mask and more intubations. Fix the cause of the air hunger: pressure and unloading.' },
          { text: 'Intubate now: SpO₂ is below 85%', why: 'He is awake and protecting his airway. NIV + nitrates usually turn SCAPE around within an hour; intubate if he fails.' },
          { text: 'Nasal cannula 6 L/min and recheck in 15 min', why: 'Too little support for SpO₂ 84% on a non-rebreather with RR 36. He needs upright positioning and NIV now.' }
        ],
        after: { spo2: 88, rr: 32, sbp: 208, dbp: 120 } },
      { label: 'Unload', cue: 'On CPAP 8 cmH₂O, FiO₂ 0.6. Still 208/120. No PDE-5 inhibitor; 12-lead: sinus tach, no ST elevation.',
        options: [
          { text: 'High-dose IV nitroglycerin, titrated fast', ok: true, why: 'SCAPE is an afterload and fluid-shift crisis. High-dose nitrates drop preload and afterload within minutes. Arterial line or BP every few minutes.' },
          { text: 'Furosemide 40 mg IV, recheck in an hour', why: 'A diuretic takes time and SCAPE is mostly fluid in the wrong place, not total overload. Nitrates first; a diuretic can follow.' },
          { text: 'Metoprolol 5 mg IV for HR 118', why: 'The tachycardia is compensation. A β-blocker in acute decompensation can tip him into low output.' },
          { text: 'NS 500 mL to protect the kidneys first', why: 'More volume into flooded lungs. No fluid in SCAPE.' }
        ],
        after: { hr: 104, sbp: 164, dbp: 94, spo2: 93, rr: 24 } },
      { label: 'Diurese', cue: '20 min later: 164/94, SpO₂ 93%, RR 24. Weight up 3 kg this week, ankle edema. Home furosemide 40 mg PO twice daily.',
        options: [
          { text: 'IV furosemide ≥ his home daily dose', ok: true, why: 'He is also overloaded (weight, edema). IV dose ≥ the total home oral dose (here 80 mg+), then hourly UO, K, Mg, creatinine.' },
          { text: 'No diuretic: SCAPE is never overloaded', why: 'Many are not, but he has weight gain and edema: diurese once the BP is controlled.' },
          { text: 'IV furosemide 10 mg', why: 'Too small for someone on 80 mg a day by mouth. Start at least at the home daily dose, IV.' },
          { text: 'Stop the nitroglycerin first', why: 'Keep unloading; taper only as the BP and breathing settle.' }
        ],
        after: { hr: 98, sbp: 150, dbp: 86, spo2: 95, rr: 22 } },
      { label: 'Watch', cue: '2 h: 1.6 L of urine. New runs of PVCs. K 3.0, Mg 1.5.',
        options: [
          { text: 'Replace K and Mg per protocol; notify', ok: true, why: 'Loop diuretics waste K and Mg: dysrhythmias. Replace per protocol, monitor the rhythm, recheck labs.' },
          { text: 'Give another furosemide dose: he is still wet', why: 'Fix the electrolytes first; the next dose is a provider decision once K and Mg are safe.' },
          { text: 'Lidocaine bolus for the PVCs', why: 'Treat the cause (low K and Mg), not the beats.' },
          { text: 'Stop the cardiac monitor alarms: PVCs are benign', why: 'Frequent PVCs with low K / Mg can lead to VT. Keep monitoring.' }
        ],
        after: { hr: 90, sbp: 138, dbp: 80, spo2: 96, rr: 18 } },
      { label: 'Reassess', cue: '4 h: 138/80, HR 90, RR 18, SpO₂ 96% on CPAP FiO₂ 0.4. Comfortable, talking in sentences.',
        options: [
          { text: 'Trial off NIV to O₂, taper NTG, find the cause', ok: true, why: 'Wean as he improves: nasal O₂ with close checks, taper the nitrate as oral meds restart. Echo, troponin trend, why he missed his pills. Start or up-titrate GDMT before discharge (see <a href="../cardiovascular/heart-failure.html">Heart failure</a>). Teach daily weights and salt.' },
          { text: 'Keep CPAP for 24 h no matter what', why: 'Wean when the work of breathing and oxygenation allow; long mask time brings skin breakdown and delirium.' },
          { text: 'Stop the nitroglycerin suddenly: BP is normal', why: 'Abrupt stop can rebound the BP. Taper while oral meds take over.' },
          { text: 'Give 1 L NS: he has diuresed a lot', why: 'He is improving and not dry. No fluid unless there are signs of hypovolemia.' }
        ],
        after: { hr: 86, sbp: 132, dbp: 78, spo2: 95, rr: 16 } }
    ],
    summary: 'SCAPE: upright → CPAP / BiPAP → high-dose nitroglycerin (no fluid, no routine morphine) → IV loop diuretic if overloaded → K / Mg and urine → wean and find the cause.'
  };

  /* ---------- 8) test ---------- */
  D.quiz = [
    { tag: 'Starling', plan: [TP.ape, TP.hf, TP.mHemo],
      q: 'A patient has a PAWP of 28 mmHg and new bilateral perihilar opacities. Which mechanism best explains the edema?',
      options: ['Raised pulmonary capillary hydrostatic pressure', 'Increased permeability of the alveolar–capillary membrane', 'Low plasma oncotic pressure from hypoalbuminemia', 'Blocked lymphatic drainage from the interstitium'], answer: 0,
      why: 'PAWP reflects left atrial pressure, which pushes fluid out of the pulmonary capillaries. Above ~18 mmHg the lymphatics are overwhelmed (interstitial edema); above ~25 the alveoli flood. A permeability leak (ARDS, TRALI) floods the lungs at a normal PAWP.' },
    { tag: 'SCAPE', plan: [TP.ape, TP.htn, TP.nippv],
      q: 'A patient has BP 218/122 mmHg, SpO₂ 83% on a non-rebreather, RR 38/min and pink frothy sputum. They are alert and following commands. Which orders should the nurse anticipate FIRST?',
      options: ['CPAP and high-dose IV nitroglycerin', 'Morphine 4 mg IV for air hunger', 'NS 500 mL before any vasodilator', 'Metoprolol 5 mg IV for the tachycardia'], answer: 0,
      why: 'Sympathetic crashing acute pulmonary edema: NIV (↓ preload and afterload, fewer intubations) and high-dose nitrates. Morphine is not routine; fluid worsens the flooding; a β-blocker can precipitate low output in acute decompensation.' },
    { tag: 'Nitrates', plan: [TP.meds, TP.ape],
      q: 'Before starting a nitroglycerin infusion for acute pulmonary edema, which finding should the nurse report first?',
      options: ['Tadalafil taken 20 hours ago', 'Headache rated 4 out of 10', 'BP 188/104 mmHg', 'HR 112/min, sinus rhythm'], answer: 0,
      why: 'Nitrates with a PDE-5 inhibitor (sildenafil or vardenafil within 24 h, tadalafil within 48 h) can cause profound hypotension. High BP and tachycardia are reasons to unload, and headache is an expected side effect.' },
    { tag: 'TACO', plan: [TP.transf, TP.blood],
      q: 'An 82-year-old with heart failure becomes dyspneic during a second unit of PRBCs: BP 182/98 mmHg, JVD, crackles, afebrile; BNP 1,450 pg/mL (380 before). After stopping the transfusion, which action is MOST appropriate?',
      options: ['Sit upright, give O₂ and IV furosemide', 'Give diphenhydramine and resume the unit', 'Give a 1 L NS bolus through new tubing', 'Give epinephrine 0.3 mg IM'], answer: 0,
      why: 'Hypertension, JVD and a sharp BNP rise within 12 h of transfusion = TACO (hydrostatic edema). Treat like cardiogenic edema: upright, O₂, loop diuretic; report it. Prevent with one unit at a time and slower rates in high-risk patients.' },
    { tag: 'TRALI', plan: [TP.transf, TP.ards, TP.meds],
      q: 'One hour into a plasma transfusion, a patient develops fever 38.7 °C, BP 82/48 mmHg, SpO₂ 80% and bilateral infiltrates. The echo shows normal LV function. Which order should the nurse question?',
      options: ['Furosemide 40 mg IV', 'Notify the blood bank', 'O₂ to keep SpO₂ ≥ 92%', 'Return the bag and tubing'], answer: 0,
      why: 'Fever, hypotension, hypoxemia and infiltrates within 6 h with a normal heart = TRALI, a permeability leak. Diuretics do not help and worsen the hypotension. Stop the transfusion, support oxygenation (often intubation with lung-protective settings) and BP, and report to the blood bank for the donor work-up.' },
    { tag: 'NIV', plan: [TP.nippv, TP.airway, TP.prev],
      q: 'Which patient with acute pulmonary edema is NOT a candidate for BiPAP?',
      options: ['GCS 8 and vomiting', 'PaCO₂ 54 mmHg and awake', 'BP 196/104 mmHg and anxious', 'SpO₂ 86% on a non-rebreather and alert'], answer: 0,
      why: 'NIV needs a patient who can protect the airway and is not vomiting: GCS 8 with vomiting needs intubation. Hypercapnia in an awake patient, hypertension and hypoxemia despite O₂ are indications.' },
    { tag: 'Post-obstructive', plan: [TP.ape, TP.airway],
      q: 'A healthy 22-year-old has laryngospasm at extubation that breaks after a few minutes. Twenty minutes later they have pink frothy secretions and SpO₂ 86%. What is the most likely cause?',
      options: ['Post-obstructive pulmonary edema', 'Aspiration pneumonitis from gastric contents', 'Transfusion-related acute lung injury', 'Acute MI with left ventricular failure'], answer: 0,
      why: 'Forceful inspiration against a closed glottis creates very negative intrathoracic pressure that pulls fluid into the alveoli (negative-pressure pulmonary edema). Typical in young muscular patients within minutes to a few hours. Treatment: O₂ and CPAP / PEEP; it usually clears in 12–48 h.' },
    { tag: 'After MI', plan: [TP.acs, TP.shd, TP.ape],
      q: 'Day 3 after an inferior MI, a patient suddenly develops pulmonary edema, hypotension and a new holosystolic murmur at the apex radiating to the axilla. The nurse suspects:',
      options: ['Papillary muscle rupture', 'Ventricular septal rupture', 'Post-MI (Dressler) pericarditis', 'Right ventricular infarction'], answer: 0,
      why: 'Acute mitral regurgitation from papillary muscle rupture (often the posteromedial muscle, inferior MI) floods the lungs: apical holosystolic murmur radiating to the axilla. A VSR murmur is loudest at the left sternal border, often with a thrill. STAT echo, afterload reduction, IABP / MCS and urgent surgery.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA guideline for the management of heart failure: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2022;145(18):e895-e1032.',
      'McDonagh TA, Metra M, Adamo M, et al. 2021 ESC guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J. 2021;42(36):3599-3726.',
      'McDonagh TA, Metra M, Adamo M, et al. 2023 Focused Update of the 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J. 2023;44(37):3627-3639.',
      'Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.',
      'Vlaar APJ, Toy P, Fung M, et al. A consensus redefinition of transfusion-related acute lung injury. Transfusion. 2019;59(7):2465-2476.',
      'Wiersum-Osselton JC, Whitaker B, Grey S, et al. Revised international surveillance case definition of transfusion-associated circulatory overload: a classification agreement validation study. Lancet Haematol. 2019;6(7):e350-e358.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'O₂, NIV, IV vasodilators (SBP > 110), "no routine opiates" and intubation criteria follow the 2021 ESC heart failure guideline (acute-phase recommendations unchanged in the 2023 focused update, which added rapid pre-discharge GDMT up-titration); diuretic-response checks (spot urine Na at 2 h, UO over 6 h) the 2021 ESC guideline; IV loop diuretic dosing (≥ the home oral dose) the 2022 AHA/ACC/HFSA guideline; CPAP or bilevel NIV for cardiogenic pulmonary edema the 2017 ERS/ATS guideline. TRALI: 2019 consensus redefinition; TACO: ISBT 2018 surveillance definition (validated by Wiersum-Osselton 2019). High-dose nitroglycerin regimens for SCAPE vary between institutions and are not set by these guidelines: follow your protocol. The PAWP–X-ray bands are a classic teaching approximation. Verify against current editions and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
