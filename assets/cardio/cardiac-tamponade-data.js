/*
 * Cardiac tamponade — STANDARD-format lesson. Page data for ShockUI + CardioUI + LessonUI
 * (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js (incl. its add-on blocks "part 3" (pulsus)
 * and "part 6" (sac)) and assets/lesson/lesson.js (case, redflags)).
 * Clinical source of truth: 2015 ESC guidelines for the diagnosis and management of pericardial diseases (Adler 2015),
 * Spodick NEJM 2003 (acute cardiac tamponade), STS expert consensus on resuscitation after cardiac surgery (2017),
 * AACN Core Curriculum (Hartjes 2023) and AACN Procedure Manual (Johnson 2023: pericardiocentesis (assist), chest / mediastinal
 * tube care, epicardial pacing wire removal). Facts and teaching numbers match the obstructive shock lesson
 * (modules/shock/obstructive.html#tamponade) and its 3D journey. Test-plan wording in D.exam and quiz `plan` tags is quoted
 * verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026. Teaching values only; fictional patients.
 * Hemodynamics: MAP = DBP + (SBP − DBP) / 3 (rounded), CO = CI × BSA (2.0 m²), SVR = (MAP − CVP) × 80 / CO.
 */
(function () {
  'use strict';
  var D = {};
  var BSA = 2.0;
  function map(v) { return Math.round(v.dbp + (v.sbp - v.dbp) / 3); }
  function svr(v) { return Math.round((map(v) - v.cvp) * 80 / (v.ci * BSA)); }
  function hemo(v) { v.svr = svr(v); return v; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '5. Cardiac tamponade' }],
    end: 'Done with cardiac tamponade?',
    next: { pre: 'Related', label: 'Obstructive shock: tamponade vs PTX vs PE', href: '../shock/obstructive.html#tamponade' },
    endLinks: [{ label: '3D journey: obstructive shock (tamponade chapter)', href: '../shock/journey-obstructive.html', icon: 'cube' },
      { label: 'Related: Cardiac surgery (post-op care)', href: 'cardiac-surgery.html', icon: 'heart' },
      { label: 'Related: Cardiac catheterization (perforation)', href: 'cardiac-catheterization.html', icon: 'vessel' },
      { label: 'Related: Cardiac infection and inflammation (pericarditis)', href: 'cardiac-infection-inflammation.html', icon: 'heart' },
      { label: 'Related: Cardiac trauma (stab wounds, blunt cardiac injury)', href: 'cardiac-trauma.html', icon: 'heart' }]
  };

  /* ---------- page shell (STANDARD format: key picture → bedside → topic → fix → watch for → mini case → test) ---------- */
  D.page = {
    title: 'Cardiac Tamponade',
    lead: 'Fluid in a stiff sac squeezes the heart so it can\'t fill. Speed matters more than size. Fill it, drain it, don\'t dry it.',
    eyebrow: 'CCRN test plan · Cardiovascular 5',
    format: { type: 'standard', min: 20 },
    hero: ['#3a0b1e', '#7a1d3a', '#e64980'],
    chips: ['Beck triad: ↓ BP · JVD · muffled', 'Pulsus paradoxus > 10 mmHg', 'CVP ≈ PAD ≈ PAWP', 'Fluids yes · diuretics no'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: speed beats size', sub: 'Add fluid to the sac. Switch between fast (post-op, trauma) and slow (cancer, uremia). Watch the curve and the numbers.', components: ['sac'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside', sub: 'Pick a patient. Tap the numbered chips to assess. Watch the ART wave, the ECG and the PA numbers.', components: ['bedside'] },
      { id: 'causes', nav: 'Causes', title: 'Causes: who gets it?', sub: 'Tap a cause for the nursing clue. Fast bleeds are surgical; slow effusions are drained.', components: ['causes'] },
      { id: 'diagnosis', nav: 'Diagnosis', title: 'Diagnosis: effusion vs tamponade', sub: 'Measure pulsus paradoxus with the cuff. Then compare effusion, acute and subacute tamponade.', components: ['pulsus', 'classify'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: fill, bridge, drain', sub: 'Step through care, then flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags at any bedside and after surgery or procedures. Tap a card for signs and what to do.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions for a slow malignant effusion, from the cuff to the drain. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    tamp: 'Cardiac tamponade',
    csurg: 'Cardiac surgery',
    ctrauma: 'Cardiac trauma',
    cath: 'Cardiac/vascular catheterization',
    infl: 'Cardiac infection and inflammatory diseases',
    aortic: 'Aortic aneurysm, dissection, rupture (i.e. thoracic, abdominal)',
    shock: 'Shock states (e.g., distributive, obstructive)',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    resp: 'Evaluate patient’s response to interventions',
    mPeri: 'pericardiocentesis',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    mPace: 'temporary pacing',
    mCath: 'cardiac catheterization',
    mCt: 'chest tubes',
    periop: 'pre- and post-operative care',
    proc: 'procedural care',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    bleed: 'bleeding and clotting disorders',
    mtp: 'transfusion of blood products, exchange transfusions, massive transfusions'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['5. ' + TP.tamp, '4. ' + TP.csurg, '6. ' + TP.ctrauma, '7. ' + TP.cath] },
      { label: 'Multisystem', icon: 'grid', items: ['17. ' + TP.shock] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.early, TP.rhythm, TP.emerg] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mPeri, TP.mHemo, TP.mPace, TP.mCath, TP.mCt, TP.periop, TP.proc, TP.meds, TP.bleed] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: pericardiocentesis, hemodynamic monitoring, temporary pacing and cardiac catheterization are listed under Cardiovascular; pre-/post-operative care, procedural care and medications under General; chest tubes under Respiratory; bleeding and clotting disorders under Hematology and Immunology. Cardiovascular is 13% of the exam.'
  };

  /* ---------- 1) key picture: pericardial pressure–volume lab ---------- */
  // Table by pericardial pressure; the 18 and 24 mmHg rows match the obstructive lesson's "Tamponade" and "Pre-arrest" levels.
  // From 18 mmHg up, CVP tracks the pericardial pressure (transmural pressure ≈ 0) and PAD / PAWP sit within 1–2 mmHg.
  // Top row: terminal slowing (HR falls) as output collapses; SVR stays high.
  D.sac = {
    intro: 'The pericardium is a <b>stiff sac</b>. Past its small reserve, pressure shoots up and squeezes the <b>RA, then the RV</b> in diastole: SV and BP fall, CVP rises.',
    pMax: 30, vMax: 2000, bsa: BSA,
    ticks: [0, 100, 250, 500, 1000, 2000],
    modes: [
      { id: 'fast', label: 'Fast', sub: 'minutes–hours', sev: 'critical', max: 250, step: 5, start: 50, k: 55, p0: 0.6, reserve: 90,
        examples: '<b>Fast</b> (post-op bleed, perforation, trauma, dissection, rupture): no time to stretch, so <b>150–200 mL</b> can be enough.' },
      { id: 'slow', label: 'Slow', sub: 'days–weeks', sev: 'moderate', max: 1800, step: 25, start: 500, k: 450, p0: 0.6, reserve: 1000,
        examples: '<b>Slow</b> (cancer, uremia, pericarditis): the sac stretches and holds <b>1–2 L</b> before the same steep wall.' }
    ],
    table: [
      { p: 0, hr: 80, sbp: 122, dbp: 76, cvp: 5, pad: 10, pawp: 9, sv: 75, paradox: 5 },
      { p: 5, hr: 88, sbp: 120, dbp: 78, cvp: 7, pad: 11, pawp: 10, sv: 68, paradox: 7 },
      { p: 10, hr: 104, sbp: 110, dbp: 80, cvp: 12, pad: 14, pawp: 13, sv: 50, paradox: 10 },
      { p: 14, hr: 116, sbp: 98, dbp: 76, cvp: 15, pad: 17, pawp: 16, sv: 38, paradox: 15 },
      { p: 18, hr: 124, sbp: 86, dbp: 70, cvp: 18, pad: 19, pawp: 18, sv: 27, paradox: 22 },
      { p: 24, hr: 136, sbp: 72, dbp: 58, cvp: 24, pad: 25, pawp: 24, sv: 18, paradox: 26 },
      { p: 30, hr: 100, sbp: 68, dbp: 58, cvp: 29, pad: 30, pawp: 29, sv: 19, paradox: 26 }
    ],
    zones: [
      { p: 0, label: 'Normal: reserve volume', sev: 'normal', text: 'The sac normally holds ~15–50 mL of fluid. Extra fluid still fits on the <b>flat part</b> of the curve: pressure barely changes.' },
      { p: 4, label: 'Effusion: still filling', sev: 'moderate', text: 'Pressure in the sac starts to rise, but the chambers still fill: <b>no collapse</b> on echo. HR and CVP creeping up from here = tamponade is building.' },
      { p: 8, label: 'Early tamponade', sev: 'severe', text: 'The <b>RA collapses</b> (late diastole: the early echo sign); compensatory <b>tachycardia</b>. Pulsus paradoxus appears, pulse pressure narrows. BP may still look OK.' },
      { p: 14, label: 'Tamponade: shock', sev: 'critical', text: 'The <b>RV collapses</b> too. Beck triad, pulsus &gt; 10 mmHg, diastolic pressures <b>equalize</b>, CI falls. Support preload and get it drained.' },
      { p: 22, label: 'Pre-arrest', sev: 'critical', text: 'Output falls off a cliff and the HR starts to slow: terminal bradycardia → <b>PEA</b> follows. Emergency drainage (or open the chest after cardiac surgery).' }
    ],
    collapse: { ra: 8, rv: 14 },
    drain: { ml: 50, label: 'Drain 50 mL' },
    labels: { volume: 'Fluid in the sac' },
    note: 'Teaching model (curve shape after Spodick 2003). CO = HR × SV; CI = CO ÷ 2.0 m²; SVR = (MAP − CVP) × 80 ÷ CO.'
  };

  /* ---------- 2) bedside: monitor + patient hotspots ---------- */
  var PDX_T = { key: 'pdx', label: 'Pulsus parad.', unit: 'mmHg', calc: function (v) { return v.paradox; } };
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'CVICU · Bed 4',
    bagLabel: 'LR',
    mapTarget: 65,
    teaching: '<b>Shock + high CVP + clear lungs</b> (± muffled sounds, pulsus) = think tamponade. A <b>clinical</b> diagnosis: echo confirms.',
    pearls: [
      { icon: 'tube', text: '<b>Post-op</b>: often a <b>localized clot</b>. Tube stops, CVP ↑, BP ↓, pressors ↑; pulsus may be absent.' }
    ],
    extras: ['pp', PDX_T, 'uo'],
    hemo: { title: 'PA catheter', keys: ['cvp', { key: 'pad', label: 'PAD', unit: 'mmHg' }, 'pawp', 'ci', 'svr'] },
    ranges: { pad: { lo: 8, hi: 15 }, pdx: { hi: 10, critHi: 20 }, uo: { lo: 35, critLo: 20 } },
    infoRows: [{ key: 'exam', label: 'Exam' }, { key: 'mon', label: 'Monitor / ECG' }, { key: 'num', label: 'Numbers' }, { key: 'img', label: 'Imaging' }],
    stages: [
      { id: 'n', label: 'Normal', short: 'Normal', sub: 'baseline', sev: 'normal',
        vitals: hemo({ hr: 80, sbp: 122, dbp: 76, spo2: 98, rr: 16, temp: 36.9, pleth: 0.9, rhythm: 'sinus', st: 0, lead: 'II', paradox: 5, ecgAmp: 1, alternans: 0, uo: 60, cvp: 5, pad: 10, pawp: 9, ci: 3.0 }),
        patient: { pallor: 0.1, mottle: 0, sweat: 0, cyan: 0, mental: 0, neck: 0, urine: 0.5, conc: 0.3, edema: 0, crackles: 0, rr: 16, trachea: 0 },
        info: { exam: 'Warm, alert; flat neck veins at 45°; crisp heart sounds', mon: 'Sinus 80, normal voltage; ART falls < 10 mmHg on inspiration', num: 'CVP 2–6, PAD 8–15, PAWP 8–12, CI 2.5–4', img: '—' } },
      { id: 'e', label: 'Large effusion → early tamponade', short: 'Early', sub: 'slow, big', sev: 'moderate', tag: 'Watch closely',
        vitals: hemo({ hr: 100, sbp: 114, dbp: 80, spo2: 97, rr: 20, temp: 37.0, pleth: 0.7, rhythm: 'sinus', st: 0, lead: 'II', paradox: 9, ecgAmp: 0.75, alternans: 0, uo: 40, cvp: 11, pad: 13, pawp: 12, ci: 2.8 }),
        patient: { pallor: 0.25, mottle: 0, sweat: 0.2, cyan: 0, mental: 0, neck: 0.5, urine: 0.4, conc: 0.45, edema: 0, crackles: 0, rr: 20, trachea: 0 },
        info: { exam: 'Dyspnea, orthopnea, chest fullness; mild JVD; heart sounds softer', mon: 'Sinus tach, lower QRS voltage; pulsus ~9 mmHg', num: 'CVP and PAWP creeping up and closer together; CI still OK', img: 'Echo: large effusion + RA collapse (late diastole) = early tamponade; CXR: "water-bottle" heart' } },
      { id: 't', label: 'Acute tamponade', short: 'Tamponade', sub: 'shock', sev: 'critical', tag: 'Beck triad',
        vitals: hemo({ hr: 124, sbp: 86, dbp: 70, spo2: 94, rr: 26, temp: 36.8, pleth: 0.4, rhythm: 'sinus', st: 0, lead: 'II', paradox: 22, ecgAmp: 0.45, alternans: 0.85, uo: 15, cvp: 18, pad: 19, pawp: 18, ci: 1.7 }),
        patient: { pallor: 0.7, mottle: 0.3, sweat: 0.8, cyan: 0.1, mental: 2, neck: 0.9, urine: 0.2, conc: 0.7, edema: 0, crackles: 0, rr: 26, trachea: 0 },
        info: { exam: 'Beck triad: hypotension, JVD, muffled heart sounds; narrow PP; clear lungs; anxious, cool', mon: 'Sinus tach, low voltage, electrical alternans; pulsus 22 mmHg', num: 'CVP ≈ PAD ≈ PAWP (18–19, equalized); CI 1.7; SVR ↑', img: 'Echo: effusion, RA + RV diastolic collapse, plethoric IVC, swinging heart' } },
      { id: 'p', label: 'Post-op tamponade (clot)', short: 'Post-op', sub: 'clotted tube', sev: 'critical', tag: 'Call the surgeon',
        vitals: hemo({ hr: 118, sbp: 84, dbp: 70, spo2: 95, rr: 22, temp: 36.4, pleth: 0.4, rhythm: 'sinus', st: 0, lead: 'II', paradox: 8, ecgAmp: 0.9, alternans: 0, uo: 15, cvp: 19, pad: 20, pawp: 19, ci: 1.6 }),
        patient: { pallor: 0.65, mottle: 0.25, sweat: 0.7, cyan: 0.1, mental: 1, neck: 0.8, urine: 0.2, conc: 0.7, edema: 0, crackles: 0, rr: 22, trachea: 0 },
        info: { exam: '4 h after CABG: chest tube output 180 → 0 mL/h; restless, cool; JVD (heart sounds hard to judge after sternotomy)', mon: 'Sinus tach; pulsus may be absent (localized clot, ventilator)', num: 'CVP 8 → 19, equalizing with PAD and PAWP; CI 1.6; rising norepinephrine need', img: 'CXR: widening mediastinum; TTE may miss a posterior clot: TEE' } }
    ],
    hotspots: [
      { id: 'jvd', x: 196, y: 228, ax: 210, ay: 174, icon: 'user', title: 'Neck veins', short: 'JVD',
        look: ['JVD at 45° = ↑ CVP: blood can\'t get into the squeezed heart', 'Flat neck veins + tamponade picture? Also hypovolemic (bleeding, dialysis): "low-pressure tamponade"', 'Kussmaul sign (JVP rises on inspiration) is more typical of constrictive pericarditis'],
        now: ['Flat at 45°', 'Mildly distended', 'Distended to the jaw', 'Distended; CVP 19'] },
      { id: 'heart', x: 236, y: 300, ax: 258, ay: 205, icon: 'heart', title: 'Heart sounds', short: 'Heart sounds',
        look: ['Muffled, distant heart sounds = fluid between the heart and your stethoscope', 'Beck triad: hypotension + JVD + muffled heart sounds (all three in only a minority)', 'Friction rub = pericarditis; often gone once the effusion is big'],
        now: ['Crisp S1, S2', 'Softer', 'Muffled, distant', 'Hard to judge after sternotomy'] },
      { id: 'pulse', x: 330, y: 254, ax: 342, ay: 216, icon: 'pulse', title: 'BP + pulsus paradoxus', short: 'Pulsus',
        look: ['Hypotension with a narrow pulse pressure; tachycardia', 'ART wave: SBP normally falls < 10 mmHg on inspiration; > 10 = pulsus paradoxus', 'Measure with a cuff: first sound (expiration only) minus sounds on every beat'],
        now: ['122/76; ART dips 5 mmHg', '114/80; dips 9 mmHg', '86/70 (PP 16); dips 22 mmHg', '84/70 (PP 14); dips only 8 mmHg'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'lungs', title: 'Breathing', short: 'Breathing',
        look: ['Dyspnea, tachypnea, orthopnea: prefers to sit up and lean forward', 'Lungs usually clear: the left heart is under-filled, not congested', 'Crackles point to another cause (LV failure)'],
        now: ['RR 16, clear', 'RR 20, orthopnea, clear', 'RR 26, air hunger, clear', 'RR 22, clear'] },
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: 'ECG', short: 'ECG',
        look: ['Sinus tachycardia (compensation)', 'Low-voltage QRS and electrical alternans: the heart swings in the fluid', 'Bradycardia then PEA = imminent arrest'],
        now: ['Sinus 80', 'Sinus tach, lower voltage', 'Sinus tach, low voltage, alternans', 'Sinus tach, normal voltage'] },
      { id: 'pac', x: 420, y: 52, icon: 'gauge', title: 'PA catheter', short: 'PA cath',
        look: ['Equalization of diastolic pressures: CVP ≈ RV diastolic ≈ PAD ≈ PAWP (within ~5 mmHg), all high', 'CO / CI ↓, SVR ↑, SvO₂ ↓', 'A "high wedge" here is compression, not volume overload'],
        now: ['CVP 5, PAD 10, PAWP 9; CI 3.0', 'CVP 11, PAD 13, PAWP 12; CI 2.8', 'CVP 18, PAD 19, PAWP 18; CI 1.7', 'CVP 19, PAD 20, PAWP 19; CI 1.6'] },
      { id: 'tube', x: 120, y: 330, ax: 252, ay: 214, icon: 'tube', title: 'Chest tubes + CXR (post-op)', short: 'Chest tube',
        look: ['Heavy drainage that suddenly drops or stops = clotted tube, blood collecting around the heart', 'Check for clots, kinks, dependent loops; keep patent per protocol; never clamp', 'CXR: widening mediastinum; but don\'t wait for it'],
        now: ['—', '—', 'No tubes', '180 → 0 mL/h; dark clots in the tubing'] },
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin + mentation', short: 'Skin',
        look: ['Cool, clammy, pale: SNS vasoconstriction', 'Anxious, restless, "sense of doom" → confusion as output falls'],
        now: ['Warm, alert', 'Warm, a bit anxious', 'Cool, clammy, anxious', 'Cool, restless'] },
      { id: 'uo', x: 580, y: 52, icon: 'kidney', title: 'Urine output', short: 'Urine',
        look: ['Oliguria (< 0.5 mL/kg/h) = low output reaching the kidneys', 'Improves within hours once the sac is drained'],
        now: ['60 mL/h', '40 mL/h', '15 mL/h', '15 mL/h'] }
    ]
  };

  /* ---------- 3) causes ---------- */
  D.causesLayout = 'list';
  D.causes = [
    { group: 'After surgery or a procedure (fast)', color: '#c92a2a', icon: 'scalpel', items: [
      { icon: 'heart', label: 'Cardiac surgery', note: 'Bleeding or localized clot, mostly in the first 24 h; later with anticoagulation.' },
      { icon: 'needle', label: 'Pacing wire removal', note: 'Can tear the atrium or a vessel: bedrest, frequent VS for ~1 h (per protocol).' },
      { icon: 'vessel', label: 'Cath lab or line perforation', note: 'PCI, pacing lead, ablation, TAVR, rarely a line: hypotension on the table or hours later.' }
    ] },
    { group: 'Trauma and catastrophes (fast)', color: '#e8590c', icon: 'bolt', items: [
      { icon: 'car', label: 'Chest trauma', note: 'Penetrating ("cardiac box") or blunt; FAST has a pericardial view. Surgery.' },
      { icon: 'vessel', label: 'Type A aortic dissection', note: 'Commonest killer in type A. If hypotensive: stop esmolol / nicardipine; OR now; small controlled drainage only as a bridge if no surgeon.' },
      { icon: 'heart', label: 'MI: free-wall rupture', note: 'Days 1–5 after a large transmural MI: sudden shock, PEA. Emergency surgery.' }
    ] },
    { group: 'Medical (often slow)', color: '#1971c2', icon: 'drop', items: [
      { icon: 'cell', label: 'Cancer · hypothyroidism', note: 'Large, recurrent effusions: drain; window if it recurs. Hypothyroid: tamponade rare.' },
      { icon: 'kidney', label: 'Uremia / dialysis', note: 'Dialysis heparin makes it bloody; fluid removal can unmask tamponade.' },
      { icon: 'virus', label: 'Pericarditis', note: 'Viral / idiopathic, bacterial, TB, lupus, post-MI, post-pericardiotomy.' },
      { icon: 'clot', label: 'Anticoagulants / coagulopathy', note: 'Warfarin, DOACs, heparin, lytics, low platelets: small effusion → fast bleed.' }
    ] }
  ];

  /* ---------- 4) diagnosis: pulsus lab (same levels as the obstructive lesson; SBP shown = expiratory peak) + compare ---------- */
  D.pulsus = {
    intro: '<b>Lower the BP cuff</b>: first sound (expiration only) minus sounds on every beat = pulsus paradoxus. Shaded = inspiration.',
    start: 2, heart: false,
    levels: [
      { id: 'none', label: 'Normal', sub: 'no effusion', sev: 'normal', effusion: 0, hr: 80, sbp: 122, dbp: 76, paradox: 5, pres: { cvp: 5, rvdp: 5, pad: 10, pawp: 9 }, ecg: { amp: 1, alt: 0 },
        text: 'Inspiration normally lowers SBP a little (&lt; 10 mmHg): more blood fills the right heart, slightly less the left.' },
      { id: 'small', label: 'Early', sub: 'compensated', sev: 'moderate', effusion: 0.4, hr: 104, sbp: 112, dbp: 78, paradox: 9, pres: { cvp: 11, rvdp: 12, pad: 15, pawp: 14 }, ecg: { amp: 0.75, alt: 0 },
        text: 'Early tamponade: the sac starts to limit filling (RA collapse on echo). Tachycardia keeps the output up. Pressures creep up and come closer together.' },
      { id: 'tamp', label: 'Tamponade', sub: 'shock', sev: 'critical', effusion: 0.8, hr: 124, sbp: 96, dbp: 70, paradox: 22, pres: { cvp: 18, rvdp: 18, pad: 19, pawp: 18 }, ecg: { amp: 0.45, alt: 0.85 },
        text: 'On inspiration the RV fills and the septum bulges into the small LV (<b>interdependence</b>): <b>SBP falls &gt; 10 mmHg</b>. Diastolic pressures <b>equalize</b>.' },
      { id: 'arrest', label: 'Pre-arrest', sub: 'decompensated', sev: 'critical', effusion: 1, hr: 136, sbp: 72, dbp: 58, paradox: 26, pres: { cvp: 24, rvdp: 24, pad: 25, pawp: 24 }, ecg: { amp: 0.4, alt: 0.6 },
        text: 'Output falls off a cliff → PEA. Emergency <b>pericardiocentesis</b> (or open the chest after cardiac surgery); fluid to support preload while setting up.' }
    ],
    note: 'May be <b>absent</b>: localized post-op clot, severe AR, ASD, positive-pressure ventilation. Also seen in severe asthma / COPD, massive PE.'
  };
  D.classify = {
    label: 'Compare',
    note: 'Tamponade is a <b>clinical</b> diagnosis: an effusion <b>plus</b> hemodynamic compromise, confirmed by echo. Size alone doesn\'t decide; speed does.',
    sets: [
      { id: 'type', label: 'Effusion vs tamponade', icon: 'drop', compareLabel: 'Compare all',
        rows: [{ key: 'look', label: 'Patient' }, { key: 'echo', label: 'Echo' }, { key: 'tx', label: 'Treatment' }],
        items: [
          { id: 'eff', label: 'Pericardial effusion', short: 'Effusion', sub: 'no squeeze', sev: 'moderate',
            text: 'Fluid in the sac, but the heart still fills. <b>Not</b> an emergency by itself.',
            rows: { what: 'Fluid in the sac; filling not limited', look: 'May have no symptoms; BP, HR, CVP normal; no pulsus', echo: 'Fluid around the heart; <b>no</b> chamber collapse', tx: 'Treat the cause, serial echo. Drain if large, symptomatic, or for diagnosis (infection, cancer)' } },
          { id: 'acute', label: 'Acute tamponade', short: 'Acute', sub: 'minutes–hours', sev: 'critical',
            text: 'A <b>small, fast</b> collection (often 150–200 mL of blood) overwhelms the stiff sac.',
            rows: { what: 'Blood or clot after surgery, a procedure, trauma, dissection, rupture', look: 'Sudden shock: ↓ BP, ↑ HR, JVD, muffled sounds, pulsus &gt; 10; PEA', echo: 'RA + RV diastolic collapse, plethoric IVC; post-op: <b>localized clot</b> (TEE)', tx: '<b>Emergency</b> drainage: pericardiocentesis, or surgery (post-op, trauma, dissection, rupture). Fluids meanwhile' } },
          { id: 'sub', label: 'Subacute tamponade', short: 'Subacute', sub: 'days–weeks', sev: 'severe',
            text: 'A <b>slow</b> effusion stretches the sac: often 1–2 L before the pressure rises.',
            rows: { what: 'Cancer, uremia, pericarditis, hypothyroidism', look: 'Dyspnea, orthopnea, fatigue, chest fullness, tachycardia; BP held until late', echo: 'Large effusion, swinging heart, chamber collapse; CXR "water-bottle" heart', tx: 'Echo-guided pericardiocentesis (drain left in); pericardial window if it recurs' } }
        ] },
      { id: 'tests', label: 'Tests', icon: 'search', compareLabel: 'Compare all',
        rows: [{ key: 'shows', label: 'Shows' }, { key: 'pearl', label: 'Pearl' }],
        items: [
          { id: 'echo', label: 'Echo / POCUS', short: 'Echo', sub: 'test of choice', sev: 'critical',
            text: 'Bedside, fast, repeatable: the key test.',
            rows: { shows: 'Effusion; <b>RA collapse</b> (late diastole, early sign), <b>RV early-diastolic collapse</b>; plethoric IVC that doesn\'t collapse; swinging heart', pearl: 'Guides the needle. After cardiac surgery a TTE can miss a posterior clot: TEE' } },
          { id: 'ecg', label: '12-lead ECG', short: 'ECG', sub: 'clues', sev: 'severe',
            text: 'Supports, does not diagnose.',
            rows: { shows: 'Sinus tach, <b>low voltage</b>, <b>electrical alternans</b>; diffuse ST ↑ / PR ↓ if pericarditis', pearl: 'Alternans + tachycardia is highly suggestive of a large effusion' } },
          { id: 'pac', label: 'PA catheter', short: 'PA cath', sub: 'post-op ICU', sev: 'severe',
            text: 'Common after cardiac surgery.',
            rows: { shows: '<b>Equalized</b> CVP ≈ PAD ≈ PAWP, CO / CI ↓, SvO₂ ↓', pearl: 'Trend it: rising CVP + falling CI after heavy then absent chest tube drainage' } },
          { id: 'cxr', label: 'Chest x-ray', short: 'CXR', sub: 'slow, late', sev: 'moderate',
            text: 'Insensitive in acute tamponade.',
            rows: { shows: 'Slow effusion: big "water-bottle" heart. Post-op: <b>widening mediastinum</b>', pearl: 'A normal-size heart does <b>not</b> rule out acute tamponade. Never delay for it' } },
          { id: 'ct', label: 'CT / MRI', short: 'CT', sub: 'stable only', sev: 'info',
            text: 'For loculated effusions, trauma or dissection, in a stable patient.',
            rows: { shows: 'Size and site of the collection, cause (dissection, tumor)', pearl: 'Unstable patients don\'t go to the scanner' } }
        ] }
    ]
  };

  /* ---------- 5) fix it ---------- */
  D.fix = { steps: [
    { icon: 'warn', title: 'Recognize + call', bullets: ['<b>Shock + JVD / ↑ CVP + clear lungs</b> (± muffled sounds, pulsus &gt; 10) = think tamponade', '<b>Call the provider / cardiac surgeon STAT</b>; rapid response; stay with the patient', 'Bedside <b>echo (POCUS)</b> now. Don\'t wait for a CXR or CT if unstable'] },
    { icon: 'drop', title: 'Fill + bridge', bullets: ['<b>IV fluid bolus</b> (250–500 mL crystalloid; blood if bleeding) so the RA / RV can fill against the sac', '<b>Norepinephrine</b> as a <b>bridge</b> only: buys minutes, never fixes it. Inotropes add little: the heart is squeezed, not weak', 'Large-bore IV, type and crossmatch, coags; keep HR up: <b>no β-blockers</b>'],
      warn: 'No diuretics, nitrates or other vasodilators: the high CVP / wedge is compression, not fluid overload.' },
    { icon: 'lungs', title: 'Protect the squeeze', bullets: ['Avoid intubation and <b>high PEEP</b> if possible: positive pressure cuts venous return → collapse / PEA', 'If unavoidable: proceduralist ready, pressor running, small breaths, low PEEP', 'Oxygen; position of comfort (often sitting up)'] },
    { icon: 'needle', title: 'Drain it', bullets: ['<b>Echo-guided pericardiocentesis</b> (subxiphoid or apical), often leaving a drain', 'Nurse: consent / time-out, <b>HOB 30–45°</b>, continuous ECG + ART, cautious low-dose sedation / analgesia (can drop preload), <b>atropine 1 mg</b> drawn up for a vasovagal reaction, emergency cart at the bedside', '<b>Surgery</b> instead for post-op clot, trauma, type A dissection, free-wall rupture: re-exploration; <b>emergency resternotomy</b> at the bedside if arresting'] },
    { icon: 'tube', title: 'Drain + tube care', bullets: ['<b>Pericardial drain</b>: large effusions out &lt; 1 L at a time (sudden RV / LV failure, pulmonary edema = decompression syndrome); output, patency, sterile dressing; usually out when &lt; 25–30 mL/24 h (per protocol)', '<b>Re-accumulation</b>: drain stops while HR, CVP, pulsus climb', '<b>Mediastinal tubes</b>: patent, no kinks or dependent loops; <b>no routine stripping</b>, gentle milking only per protocol; <b>never clamp</b>', 'Report over the ordered limit (often &gt; 100–200 mL/h) <b>or a sudden stop</b>; correct coagulopathy, warm the patient'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'give', label: 'Give' }, { id: 'avoid', label: 'Avoid' }],
    items: [
      { id: 'fluid', group: 'give', name: 'IV fluid bolus', icon: 'drop', tag: 'first', dose: 'Crystalloid 250–500 mL (blood if bleeding); reassess after each',
        give: ['Helps the RA / RV fill against the sac', 'Best if also dry (bleeding, dialysis)'],
        hold: ['Liters of fluid: can worsen the squeeze', 'Never a reason to delay drainage'] },
      { id: 'ne', group: 'give', name: 'Norepinephrine', icon: 'syringe', tag: 'bridge', dose: 'NE 0.05–0.5 mcg/kg/min to MAP ≥ 65',
        give: ['Hold MAP until drainage', 'Rising NE need post-op: think tamponade'],
        hold: ['Never instead of the procedure', 'Inotropes (dobutamine) add little: the heart is squeezed, not weak; β₂ dilation can drop BP'] },
      { id: 'prot', group: 'give', name: 'Protamine · blood products', icon: 'blood', tag: 'post-op', dose: 'Protamine ~1 mg per 100 units residual heparin (ACT-guided), slow IV; PRBC, FFP, platelets, cryo by labs',
        give: ['Post-op bleeding with ↑ ACT / coagulopathy; warm the patient', '<b>Hold anticoagulants</b>; reverse per provider'],
        hold: ['Protamine too fast: hypotension, anaphylaxis, pulmonary HTN', 'Risk: fish allergy, NPH insulin'] },
      { id: 'dry', group: 'avoid', name: 'Diuretics · nitrates · β-blockers', icon: 'block', tag: 'avoid', dose: 'Furosemide, nitroglycerin, nitroprusside; metoprolol, esmolol, diltiazem',
        give: ['None in tamponade'],
        hold: ['Venodilators / diuretics: preload falls → BP collapses (high CVP ≠ overload)', 'Rate slowers blunt the <b>compensatory tachycardia</b> (CO = HR × tiny SV)'] }
    ]
  };

  /* ---------- 6) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'any', label: 'Any patient' }, { id: 'post', label: 'Post-op · procedure' }],
    items: [
      { group: 'post', icon: 'tube', label: 'Chest tube output stops', when: 'After heavy drainage', sev: 'critical',
        signs: ['Heavy drainage (e.g., 150–200 mL/h), then little or none', 'Clots in the tubing; CVP ↑, BP ↓, HR ↑', 'Norepinephrine climbing, UO ↓, lactate ↑; widening mediastinum'],
        do: ['Check patency: kinks, loops, clots (gentle milking per protocol)', '<b>Notify the surgeon STAT</b>; fluid; echo (TEE if windows are poor)', 'Think tamponade, not only "vasoplegia"; <b>never clamp</b>'] },
      { group: 'any', icon: 'pulse', label: 'Pulsus paradoxus > 10', when: 'ART or cuff', sev: 'severe',
        signs: ['SBP falls &gt; 10 mmHg on inspiration', 'Pleth amplitude swings with breathing'],
        do: ['Measure with the cuff; report the number', 'Echo; prepare for drainage', 'Absent pulsus does <b>not</b> rule it out (post-op clot, PPV)'] },
      { group: 'any', icon: 'gauge', label: 'Equalizing pressures', when: 'PA catheter', sev: 'severe',
        signs: ['CVP ≈ PAD ≈ PAWP (within ~5 mmHg), all high', 'CO / CI, SvO₂ falling'],
        do: ['Notify; echo', 'No diuretic for the "high wedge"'] },
      { group: 'any', icon: 'ecg', label: 'Electrical alternans', when: 'Low voltage', sev: 'severe',
        signs: ['QRS height alternates beat to beat', 'Low-voltage QRS, sinus tachycardia'],
        do: ['12-lead; echo; notify'] },
      { group: 'any', icon: 'heart', label: 'PEA arrest', when: 'Reversible cause: H\'s and T\'s', sev: 'critical',
        signs: ['Organized rhythm, no pulse', 'Often after bradycardia, falling BP, rising CVP'],
        do: ['CPR + ACLS; name <b>tamponade</b> as a reversible "T"', 'Emergency pericardiocentesis', 'After cardiac surgery: <b>emergency resternotomy</b> (STS: within ~5 min)'] },
      { group: 'post', icon: 'needle', label: 'After epicardial wire removal', when: 'First hour', sev: 'severe',
        signs: ['Hypotension, tachycardia, JVD, chest pain, restlessness'],
        do: ['Before: coags / platelets and anticoagulant timing per protocol', '<b>Bedrest</b> with frequent VS for about 1 h (per protocol)', 'Signs: notify STAT, echo'] },
      { group: 'post', icon: 'drop', label: 'After pericardiocentesis', when: 'Drain in place', sev: 'severe',
        signs: ['Re-accumulation: CVP ↑, pulsus returns, drain stops', 'Dysrhythmias; ↓ breath sounds (pneumothorax)', 'Bloody tap that clots (heart or coronary puncture)'],
        do: ['Continuous ECG, VS, drain output and patency', 'CXR per order; notify for any of these'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  D.case = {
    title: 'Ms. R, 59: lung cancer, short of breath',
    intro: 'Lung cancer on chemotherapy. A week of worse dyspnea, now can\'t lie flat. Home meds include furosemide. ICU from the ED: JVD, <b>clear lungs</b>, soft heart sounds; ECG sinus tach, low voltage, <b>electrical alternans</b>.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'pdx', label: 'Pulsus', unit: 'mmHg' }],
    ranges: { pdx: { hi: 10, critHi: 20 } },
    start: { hr: 112, sbp: 104, dbp: 80, spo2: 93, pdx: 18 },
    steps: [
      { label: 'Recognize', cue: 'Cuff: first sounds at <b>104</b> (expiration only), every beat at <b>86</b>. The ED note says "CHF: diurese".',
        options: [
          { text: 'Report pulsus 18 and suspected tamponade; request a STAT echo', ok: true, why: 'Pulsus 104 − 86 = <b>18 mmHg</b>, plus JVD, clear lungs, low voltage and alternans = tamponade until proven otherwise. Echo confirms it.' },
          { text: 'Give the ordered furosemide 40 mg IV for the JVD', why: 'High venous pressure with clear lungs is compression, not overload. A diuretic drops preload and BP.' },
          { text: 'Lay her flat for a better chest x-ray', why: 'She can\'t breathe flat, and a CXR can\'t confirm tamponade.' },
          { text: 'Recheck the pulsus in 4 hours', why: 'Pulsus 18 with tachycardia is decompensating: don\'t wait.' }
        ] },
      { label: 'Fill + hold', cue: 'Echo: large effusion, <b>RA and RV diastolic collapse</b>, plethoric IVC. Cardiology is coming to drain it.',
        vitals: { hr: 120, sbp: 94, dbp: 76, pdx: 20 },
        options: [
          { text: 'Hold the furosemide; give the ordered fluid bolus', ok: true, why: 'Volume helps the squeezed RA / RV fill. Diuretics and venodilators do the opposite.' },
          { text: 'Give IV metoprolol for the HR of 120', why: 'The tachycardia is compensating for a tiny stroke volume. Slowing it drops CO.' },
          { text: 'Start nitroglycerin for her chest pressure', why: 'A venodilator lowers preload: BP can collapse.' },
          { text: 'Lay her flat and start BiPAP', why: 'Positive pressure cuts venous return; she breathes best sitting up.' }
        ],
        after: { hr: 114, sbp: 100, dbp: 78 } },
      { label: 'Set up', cue: 'Bedside <b>echo-guided pericardiocentesis</b> is planned. How do you prepare?',
        options: [
          { text: 'Time-out, HOB 30–45°, ECG + BP monitoring, atropine and cart ready', ok: true, why: 'Head up pools fluid inferiorly toward the needle. Continuous monitoring catches dysrhythmias and vasovagal reactions; atropine is drawn up <b>before</b> the needle goes in.' },
          { text: 'Flat supine with deep sedation so she lies still', why: 'Flat is poorly tolerated, and deep sedation venodilates: preload and BP fall. Use cautious low-dose sedation.' },
          { text: 'Hold all fluids until the drain is in', why: 'Preload support continues until the sac is decompressed.' },
          { text: 'Pause the monitor alarms to avoid artifact', why: 'This is exactly when dysrhythmias and vasovagal reactions happen.' }
        ] },
      { label: 'Vasovagal', cue: 'As the needle enters, she turns pale and sweaty. Echo: needle in the sac, not the heart.',
        vitals: { hr: 44, sbp: 70, dbp: 40 },
        options: [
          { text: 'Tell the operator; pause; give atropine 1 mg IV as ordered', ok: true, why: 'Sudden <b>bradycardia + hypotension</b> during the procedure = vasovagal. Pause the needle, atropine, then continue.' },
          { text: 'Start chest compressions', why: 'She has a pulse and a rhythm. Treat the bradycardia.' },
          { text: 'Prepare for synchronized cardioversion', why: 'Cardioversion is for unstable tachycardia, not a vagal bradycardia.' },
          { text: 'Give adenosine 6 mg rapid IV push', why: 'Adenosine slows the heart further.' }
        ],
        after: { hr: 92, sbp: 124, dbp: 76, spo2: 97, pdx: 6 } },
      { label: 'Drain care', cue: '<b>800 mL</b> of bloody fluid out (kept under 1 L at once); drain left in, cytology sent. Day 2: the drain <b>stops</b>.',
        vitals: { hr: 116, sbp: 100, dbp: 82, spo2: 95, pdx: 14 },
        options: [
          { text: 'Check the drain for kinks or clots, notify, prepare a repeat echo', ok: true, why: 'Output stopping while HR and pulsus climb = <b>re-accumulation</b> behind a blocked drain. Malignant effusions often recur: a <b>pericardial window</b> may follow.' },
          { text: 'Remove the drain: output has stopped', why: 'A drain comes out when output is low (&lt; 25–30 mL/24 h) <b>and</b> she is stable, not when it is blocked.' },
          { text: 'Give furosemide for the rising HR', why: 'Diuretics drop preload in tamponade.' },
          { text: 'Document "effusion resolved"', why: 'Rising HR and pulsus say the fluid is back.' }
        ],
        after: { hr: 90, sbp: 122, dbp: 76, spo2: 97, pdx: 6 } }
    ],
    summary: 'Slow effusion: dyspnea, JVD with clear lungs, pulsus &gt; 10, low voltage + alternans → echo. Hold diuretics, support preload, set up for echo-guided drainage (HOB up, atropine ready), drain &lt; 1 L at a time, and watch the drain for re-accumulation.'
  };

  /* ---------- 8) test ---------- */
  D.quiz = [
    { tag: 'Measure pulsus', plan: [TP.tamp, TP.mHemo],
      q: 'With a manual cuff, the nurse hears the first Korotkoff sounds at 124 mmHg, only during expiration. Sounds are heard with every beat at 106 mmHg. How should this be interpreted?',
      options: ['Pulsus paradoxus of 18 mmHg: abnormal', 'Pulsus paradoxus of 18 mmHg: normal', 'Pulsus paradoxus of 9 mmHg: normal', 'True systolic BP is 106 mmHg: no paradox'], answer: 0,
      why: 'Pulsus paradoxus = the pressure at the first (expiratory-only) sounds minus the pressure at which sounds are heard with every beat: 124 − 106 = 18 mmHg. More than 10 mmHg is abnormal and, with hypotension and JVD, points to tamponade.' },
    { tag: 'Equalization', plan: [TP.tamp, TP.mHemo, TP.hemo],
      q: 'Four hours after valve surgery: BP 84/66 (MAP 72), HR 122, CVP 19, PAD 20, PAWP 19 mmHg, CO 3.0 L/min, CI 1.5, SVR 1413. What do these numbers suggest?',
      options: ['Cardiac tamponade', 'Hypovolemia from bleeding', 'Left ventricular failure', 'Vasodilatory shock'], answer: 0,
      why: 'Equalized diastolic pressures (CVP ≈ PAD ≈ PAWP, all high) with low CI and high SVR = tamponade. Hypovolemia has low CVP and PAWP; LV failure has a PAWP well above the CVP; vasodilatory shock has a low SVR.' },
    { tag: 'Post-op chest tube', plan: [TP.tamp, TP.csurg, TP.mCt, TP.periop],
      q: 'Two hours after CABG, mediastinal tube output was 180 mL/h for 2 hours and is now 10 mL/h. HR 118, BP 88/72, CVP 17 mmHg (was 8). What is the nurse\'s FIRST action?',
      options: ['Check tube patency and notify the surgeon now', 'Record the lower output as improvement', 'Clamp the tube and obtain a chest x-ray', 'Give furosemide for the rising CVP'], answer: 0,
      why: 'A sudden fall in drainage after heavy output, with rising CVP, falling BP and narrowing pulse pressure, means the tube may be clotted and blood is collecting around the heart. Check patency (per protocol) and get the surgeon now. Never clamp; no diuretics.' },
    { tag: 'PEA', plan: [TP.tamp, TP.rhythm, TP.emerg],
      q: 'Two hours after a PCI complicated by a coronary guidewire perforation, a patient becomes unresponsive. The monitor shows sinus rhythm at 110/min; no pulse. CPR is started; neck veins were distended. Which intervention is MOST likely to restore circulation?',
      options: ['Emergency pericardiocentesis', 'Synchronized cardioversion', 'Atropine 1 mg IV push, repeated in 3 minutes', 'Transcutaneous pacing'], answer: 0,
      why: 'PEA with JVD after a coronary perforation suggests tamponade, a reversible cause (one of the H\'s and T\'s). Emergency needle drainage restores filling (surgery if bleeding continues). Cardioversion is for unstable tachycardia with a pulse; atropine and pacing do not treat PEA.' },
    { tag: 'Speed vs size', plan: [TP.tamp],
      q: 'Which statement about pericardial fluid and tamponade is correct?',
      options: ['A rapid 150–200 mL bleed can cause tamponade', 'Tamponade needs at least 1 L of fluid in the sac', 'A slow effusion causes tamponade sooner', 'Effusion size alone defines tamponade'], answer: 0,
      why: 'The pericardium is stiff: once its small reserve is used up, pressure rises steeply. A fast bleed can cause tamponade with 150–200 mL; a slow effusion lets the sac stretch to 1–2 L first. Tamponade is defined by hemodynamic compromise, not size.' },
    { tag: 'Pericardiocentesis', plan: [TP.mPeri, TP.proc, TP.meds],
      q: 'During echo-guided pericardiocentesis, HR falls from 110 to 46/min and BP to 70/40; the patient is pale and sweaty. Which medication should the nurse have ready to give?',
      options: ['Atropine 1 mg IV', 'Adenosine 6 mg rapid IV push', 'Metoprolol 5 mg IV push', 'Nitroglycerin 0.4 mg sublingual'], answer: 0,
      why: 'Sudden bradycardia and hypotension during the procedure suggest a vasovagal reaction: pause the needle and give atropine. Adenosine, β-blockers and nitrates would worsen the patient.' },
    { tag: 'Question the order', plan: [TP.tamp, TP.meds],
      q: 'A patient with echo-confirmed tamponade awaits pericardiocentesis. BP 86/68, HR 126, CVP 18 mmHg. Which order should the nurse question?',
      options: ['Furosemide 40 mg IV now', '0.9% sodium chloride 500 mL bolus', 'Norepinephrine titrated to MAP ≥ 65', 'Type and crossmatch 2 units of RBCs'], answer: 0,
      why: 'Diuretics (and nitrates or other vasodilators) reduce preload: in tamponade the heart can fill only with a high venous pressure, so BP can collapse. Fluid, a vasopressor bridge and blood availability are appropriate.' },
    { tag: 'Wire removal', plan: [TP.tamp, TP.mPace, TP.csurg],
      q: 'Thirty minutes after epicardial pacing wire removal on post-op day 4, the patient reports chest pressure. HR 120, BP 88/70 (was 124/72), neck veins distended. What is the PRIORITY?',
      options: ['Notify the provider STAT and prepare for an echo', 'Give acetaminophen and reassess the pain in 1 hour', 'Walk the patient to improve venous return', 'Apply transcutaneous pacing pads and observe'], answer: 0,
      why: 'Removing epicardial wires can tear a vessel or the atrium. New hypotension, tachycardia, narrow pulse pressure and JVD = tamponade until proven otherwise: notify now, keep the patient in bed, prepare for echo and drainage.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Adler Y, Charron P, Imazio M, et al. 2015 ESC guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964.',
      'Spodick DH. Acute cardiac tamponade. N Engl J Med. 2003;349(7):684-690.',
      'Society of Thoracic Surgeons Task Force on Resuscitation After Cardiac Surgery. The Society of Thoracic Surgeons expert consensus for the resuscitation of patients who arrest after cardiac surgery. Ann Thorac Surg. 2017;103(3):1005-1020.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: adult basic and advanced life support: 2020 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2020;142(16 suppl 2):S366-S468.',
      'Hardin SR, Kaplow R. Cardiac Surgery Essentials for Critical Care Nursing. 4th ed. Burlington, MA: Jones & Bartlett Learning; 2025.'
    ],
    note: 'Pericardiocentesis assistance, mediastinal / chest tube care (patency; no routine stripping) and epicardial pacing wire removal (bedrest and monitoring time) follow the AACN Procedure Manual and local protocols, which vary. Chest tube notify thresholds are surgeon- and unit-specific. Staged drainage (under 1 L at a time) and drain removal (under 25–30 mL/24 h) follow the 2015 ESC guideline; atropine dosing and the H\'s and T\'s follow AHA ACLS. Verify against current editions, newer pericardial guidelines, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
