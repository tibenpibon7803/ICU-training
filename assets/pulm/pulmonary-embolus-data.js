/*
 * Acute pulmonary embolus (PE) — page data for ShockUI + CardioUI + PulmUI (formats: notes at the top of assets/shock/shock.js,
 * assets/cardio/cardio.js (classify, contra, meds, criteria (part 4), acls (part 5)) and assets/pulm/pulm.js (part 3: score,
 * pecg, rvspiral, vis 'pa')). Fields marked "html" there may contain simple inline HTML.
 * Clinical source of truth: 2019 ESC acute PE guideline (Konstantinides 2020); 2026 AHA/ACC multisociety acute PE guideline
 * (Creager 2026: clinical categories A–E, LMWH preferred over UFH when parenteral anticoagulation is needed and no
 * reperfusion is planned, DOAC over VKA, PERT); CHEST 2021 VTE guideline (Stevens 2021); ASH 2020 VTE treatment guideline
 * (Ortel 2020); AHA scientific statement on interventional therapies (Giri 2019); 2025 AHA guidelines for CPR and ECC, Part 10
 * special circumstances (Cao 2025: PE-related arrest; replaces the 2020 / 2023 AHA ACLS sources); ERC 2025 special
 * circumstances (consider CPR 60–90 min after thrombolysis for suspected PE); alteplase US labeling (PE: 100 mg over 2 h;
 * heparin restarted when aPTT or thrombin time ≤ 2× normal); and the CCRN Exam Handbook bibliography (Hartjes 2023).
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026,
 * Adult CCRN Test Plan (assets/site/curriculum.js). Teaching values only; fictional patients.
 * Massive PE as obstructive shock (hemodynamic profile, reperfusion compare) is taught in modules/shock/obstructive.html#pe:
 * this page links to it rather than repeating it. Lung / heart sounds: modules/pulmonary/lung-assessment.html,
 * modules/cardiovascular/heart-assessment.html.
 * Number checks: Wells two-level (> 4 = likely); age-adjusted D-dimer = age × 10 µg/L FEU after 50 (age 72 → 720);
 * UFH 80 units/kg + 18 units/kg/h (78 kg → 6,240 units ≈ 6,200; 1,404 ≈ 1,400 units/h); enoxaparin 1 mg/kg q12h (78 kg → 80 mg).
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '2. Acute pulmonary embolus' }],
    end: 'Done with pulmonary embolism?',
    endLinks: [{ label: 'Watch: Follow the clot (3D journey)', href: 'journey-pe.html', icon: 'play' },
      { label: 'Related: Obstructive shock (massive PE, tamponade, tension PTX)', href: '../shock/obstructive.html#pe', icon: 'clot' },
      { label: 'Related: Vascular disorders (DVT, the source of most PEs)', href: '../cardiovascular/vascular-disorders.html', icon: 'vessel' },
      { label: 'Related: Acute respiratory failure (type 1 hypoxemia, A–a gradient, intubation)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: Lung assessment (why the lungs often sound clear)', href: 'lung-assessment.html', icon: 'steth' },
      { label: 'Related: Heart assessment (loud P2, right-sided S3)', href: '../cardiovascular/heart-assessment.html', icon: 'heart' },
      { label: 'Related: Pulmonary hemorrhage (hemoptysis on anticoagulants, reversal)', href: 'pulmonary-hemorrhage.html', icon: 'lungs' },
      { label: 'Related: Pulmonary hypertension (CTEPH after PE, the crashing RV)', href: 'pulmonary-hypertension.html', icon: 'lungs' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Acute Pulmonary Embolism (PE)',
    lead: 'A clot from the legs jams the lung\'s arteries: air still moves, blood doesn\'t. Suspect it, anticoagulate early, protect the right ventricle.',
    eyebrow: 'CCRN test plan · Respiratory 2',
    format: { type: 'full', min: 55 },
    hero: ['#2b1055', '#3b2a8a', '#5f3dc4'],
    chips: ['Sudden dyspnea + clear lungs', 'Wells > 4 = likely', 'D-dimer: age × 10 after 50', 'Heparin before the scan', 'Shock = lysis'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: follow the clot', sub: 'About 2½ minutes, narrated: from a calf vein to the lungs, and how heparin and alteplase fix it.', components: ['journey'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Pick a moment. Tap the numbered chips: what you see, hear and measure.', components: ['bedside'] },
      { id: 'clot', nav: 'Where is the clot?', title: 'Where is the clot?', sub: 'Pick a size. The lung behind the clot turns grey: air in, no blood. Tap the clot to name it.', components: ['classify@clotview'] },
      { id: 'inside', nav: 'Inside the body', title: 'Inside the body: the RV failure spiral', sub: 'Slide the clot burden. Then try fluids, intubation, a pressor, lysis.', components: ['rvspiral'],
        links: [{ label: 'Massive PE as obstructive shock (hemodynamic profile) →', href: '../shock/obstructive.html#pe', ghost: true }] },
      { id: 'diagnose', nav: 'Diagnose', title: 'Diagnose: who needs a scan?', sub: 'Walk the pathway, score the patient, pick the test, read the ECG.', components: ['acls@dx', 'score', 'classify@tests', 'pecg'] },
      { id: 'risk', nav: 'Risk', title: 'Risk: how sick is this PE?', sub: 'Tick the findings: the risk class lights up. Then see the treatment for each.', components: ['criteria@riskcheck', 'classify@risk'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: anticoagulate, reperfuse, support', sub: 'Step through the care. Screen for lysis. Flip the drug cards: Give or Hold if.', components: ['steps', 'contra', 'classify@reperf', 'meds'] },
      { id: 'prevent', nav: 'Prevention', title: 'Prevention: Virchow and VTE prophylaxis', sub: 'Tap a corner of the triad. Then other emboli: fat and air.', components: ['triad', 'classify@prevent', 'classify@others'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? PE simulator', sub: 'Two patients: a post-op PE that crashes, and a PE arrest. Every choice changes the monitor.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-pe.html?embed=1',
    href: 'journey-pe.html',
    title: '3D animation: follow the clot',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    pe: 'Acute pulmonary embolus',
    arf: 'Acute respiratory failure',
    shock: 'Shock states (e.g., distributive, obstructive)',
    coag: 'Coagulopathies (e.g., ITP, DIC, HIT)',
    fx: 'Fractures',
    vasc: 'Vascular disorders (e.g., arterial/venous stenosis)',
    mO2: 'oxygen therapy delivery devices',
    mBleed: 'bleeding and clotting disorders',
    mEcmo: 'extracorporeal membrane oxygenation (ECMO)',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    periop: 'pre- and post-operative care',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    prior: 'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['2. ' + TP.pe, '4. ' + TP.arf] },
      { label: 'Other body systems', icon: 'grid', items: ['Multisystem 17. ' + TP.shock, 'Cardiovascular 15. ' + TP.vasc, 'Hematology 2c. ' + TP.coag, 'Musculoskeletal 1b. ' + TP.fx] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mBleed, TP.mO2, TP.meds, TP.periop, TP.mEcmo] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.prior, TP.resp, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Third group: bleeding and clotting disorders (Hematology), oxygen therapy delivery devices (Respiratory), ECMO (Multisystem), medications and pre- and post-operative care (General). Respiratory is 12% of the exam.'
  };

  /* ---------- 2) bedside ---------- */
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 92, critLo: 88 },
    rr: { lo: 12, hi: 24, critLo: 8, critHi: 30 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    si: { hi: 0.9, critHi: 1.3 },
    lact: { hi: 2, critHi: 4 }
  };
  D.bedside = {
    stageTitle: 'Moment',
    infoTitle: 'what you find',
    monitorTitle: 'Ortho · Bed 12',
    bagLabel: 'LR',
    mapTarget: 65,
    teaching: '<b>Sudden dyspnea, tachycardia and hypoxemia with CLEAR lungs</b> in a patient with a reason to clot (surgery, immobility, cancer, estrogen, prior VTE) = PE until proven otherwise. The SpO₂ falls but the chest x-ray looks almost normal: the problem is <b>blood flow</b>, not air.',
    pearls: [
      { icon: 'lungs', text: '<b>Dead space:</b> alveoli get air but no blood. ETCO₂ falls while the RR climbs; PaCO₂ is usually <b>low</b> (hyperventilation).' },
      { icon: 'heart', text: '<b>The RV is the killer:</b> new JVD, hypotension or syncope = the RV is failing. Call for help now.' },
      { icon: 'clot', text: '<b>High suspicion + no bleeding risk:</b> start heparin <b>before</b> the CT result.' }
    ],
    extras: ['si', 'temp', 'lact'],
    ranges: RANGES,
    infoRows: [{ key: 'o2', label: 'O₂' }, { key: 'abg', label: 'ABG' }, { key: 'ecg', label: '12-lead' }, { key: 'priority', label: 'Priority' }],
    infoNote: 'Fictional patient: 67-year-old woman, 78 kg, day 3 after a right total hip arthroplasty. On enoxaparin prophylaxis, but 2 doses were missed for a wound check. Lives alone; takes oral estrogen.',
    stages: [
      { id: 'day2', label: 'Day 2: recovering', short: 'Day 2', col: 'Day 2', sub: 'baseline', sev: 'normal',
        vitals: { hr: 84, sbp: 132, dbp: 78, spo2: 96, rr: 16, temp: 37.2, pleth: 0.9, rhythm: 'sinus', lact: 1.0 },
        patient: { pallor: 0.05, sweat: 0, mental: 0, neck: 0, rr: 16, urine: 0.5, conc: 0.3 },
        info: { o2: 'Room air', abg: 'Not needed', ecg: 'Sinus rhythm 84', priority: 'Walk 3× a day, SCDs in bed, enoxaparin on time' } },
      { id: 'pe', label: 'Day 3: sudden dyspnea', short: 'PE', col: 'Day 3', sub: 'BP holding', sev: 'severe',
        vitals: { hr: 118, sbp: 104, dbp: 68, spo2: 86, rr: 30, temp: 37.9, pleth: 0.7, rhythm: 'sinus', lact: 2.1 },
        patient: { pallor: 0.25, sweat: 0.6, cyan: 0.15, mental: 1, neck: 0.45, rr: 30, airway: 'nc', urine: 0.4, conc: 0.5 },
        info: { o2: '4 L nasal cannula: still 86%', abg: 'pH 7.48, PaCO₂ 30, PaO₂ 54: respiratory alkalosis, hypoxemia, wide A–a gradient', ecg: 'Sinus tach 118, T inversion V1–V3', priority: 'O₂ up, call, heparin unless bleeding, CTPA' } },
      { id: 'massive', label: 'An hour later: syncope', short: 'High risk', col: 'Day 3 +1 h', sub: 'shock', sev: 'critical',
        vitals: { hr: 134, sbp: 78, dbp: 50, spo2: 82, rr: 34, temp: 37.8, pleth: 0.35, rhythm: 'sinus', lact: 4.4 },
        patient: { pallor: 0.6, mottle: 0.25, sweat: 0.85, cyan: 0.45, mental: 2, neck: 0.95, rr: 34, airway: 'hfnc', urine: 0.2, conc: 0.8 },
        info: { o2: 'High-flow 60 L/min, FiO₂ 1.0', abg: 'pH 7.31, lactate 4.4: now perfusion failure', ecg: 'Sinus tach 134, S1Q3T3, new RBBB', priority: 'High-risk PE: norepinephrine, PERT, reperfusion' } }
    ],
    signs: [
      { label: 'Sudden dyspnea, tachypnea, anxiety', from: 1, early: true },
      { label: 'Pleuritic chest pain, cough, hemoptysis', from: 1 },
      { label: 'Tachycardia, SpO₂ ↓ with clear lungs', from: 1, early: true },
      { label: 'JVD, syncope, SBP < 90, cool skin', at: [2], late: true }
    ],
    zoom: [
      { label: 'Face + neck', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Legs', icon: 'legs', viewBox: '420 170 200 150' }
    ],
    hotspots: [
      { id: 'calf', x: 560, y: 318, ax: 548, ay: 236, icon: 'legs', title: 'Legs: the source', short: 'Calf',
        look: ['One-sided calf or thigh swelling, warmth, tenderness along the deep veins', 'Measure both calves 10 cm below the tibial tuberosity: > 3 cm difference counts', 'Homans sign is unreliable: don\'t rely on it. A normal leg does NOT rule out PE'],
        now: ['Both calves 36 cm, soft', 'Right calf 40 cm vs left 36 cm, tender, warm', 'Right leg swollen to the thigh'] },
      { id: 'jvd', x: 196, y: 228, ax: 210, ay: 174, icon: 'user', title: 'Neck veins', short: 'JVD',
        look: ['JVD = the RV is backing up (pressure overload)', 'Flat neck veins + hypotension = think bleeding instead', 'Loud P2 and a right-sided S3 may be heard: see Heart assessment'],
        now: ['Flat at 45°', 'Mildly distended', 'Distended to the jaw'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'steth', title: 'Breath sounds', short: 'Lungs',
        look: ['Often clear: the airways and alveoli are normal', 'Maybe a pleural rub or fine crackles over an infarct; small effusion', 'Clear lungs + hypoxemia + tachycardia = PE until proven otherwise'],
        now: ['Clear', 'Clear; RR 30, shallow; pain on deep breaths (pleuritic)', 'Clear, fast and shallow'] },
      { id: 'cough', x: 254, y: 96, ax: 216, ay: 140, icon: 'drop', title: 'Cough + hemoptysis', short: 'Hemoptysis',
        look: ['Hemoptysis (blood-streaked sputum) = pulmonary infarct, usually a smaller distal clot', 'Pleuritic pain: worse on breathing in, sharp, one side', 'Counts in the Wells score (1 point)'],
        now: ['None', 'Blood-streaked sputum ×1', 'No cough'] },
      { id: 'mental', x: 150, y: 78, ax: 190, ay: 116, icon: 'brain', title: 'Mental status', short: 'Anxiety',
        look: ['Sudden anxiety, "something is wrong" = hypoxemia', 'Syncope = a big clot (the LV briefly empties): high risk', 'Confusion = low output'],
        now: ['Calm, chatting', 'Anxious, restless, "I can\'t get a breath"', 'Fainted on the commode; now drowsy'] },
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: '12-lead ECG', short: 'ECG',
        look: ['Most common: sinus tachycardia (and a normal ECG is common)', 'RV strain: T inversion V1–V4, new RBBB, S1Q3T3 (classic but uncommon)', 'New AF can be the first sign'],
        now: ['Sinus 84', 'Sinus tach 118, T inversion V1–V3', 'Sinus tach 134, S1Q3T3, new RBBB'] },
      { id: 'abg', x: 580, y: 52, icon: 'flask', title: 'ABG + labs', short: 'ABG',
        look: ['Respiratory alkalosis (low PaCO₂), hypoxemia, wide A–a gradient', 'A normal PaO₂ does not exclude PE', 'Troponin and BNP up = a strained RV (worse risk class)'],
        now: ['Not drawn', 'pH 7.48, PaCO₂ 30, PaO₂ 54; troponin ↑, BNP ↑', 'pH 7.31, PaCO₂ 34, PaO₂ 50; lactate 4.4'] }
    ]
  };

  /* ---------- 3) where is the clot? (3D lungs; flat 'pa' pictures as the fallback) ---------- */
  D.clotview = {
    lungs3d: true,
    lungs3dLabel: 'Rotatable 3D chest: lungs, airways, pulmonary arteries and heart, showing the selected clot, the grey unperfused lung behind it and the size of the right ventricle',
    sets: [{ id: 'size', label: 'Clot location', compareLabel: 'Compare all',
      rows: [{ key: 'blocked', label: 'Blocked' }, { key: 'vq', label: 'V/Q' }, { key: 'rv', label: 'RV' }, { key: 'look', label: 'Typical picture' }, { key: 'risk', label: 'Usual risk' }],
      items: [
        { id: 'saddle', label: 'Saddle embolus', short: 'Saddle', sub: 'at the fork', sev: 'critical', vis: { type: 'pa', clot: 'saddle', note: 'Clot straddles the bifurcation' },
          l3d: { clot: 'saddle', heart: 'rv', focus: 'hilum' },
          text: 'A long clot rides the fork of the pulmonary trunk into <b>both</b> main arteries. Much of the arterial bed is blocked at once: the RV pressure-overloads.',
          rows: { blocked: 'Both main PAs (often partly: blood still squeezes past)', vq: 'Large <b>dead space</b> both lungs; hypoxemia from flow diverted to the open lung', rv: 'Acute dilation, septum bows into the LV', look: 'Syncope, hypotension, JVD, profound hypoxemia; may arrest (PEA)', risk: 'Often high or intermediate-high (not always: the clinical picture decides)' } },
        { id: 'main', label: 'Main pulmonary artery', short: 'Main PA', sub: 'one lung', sev: 'severe', vis: { type: 'pa', clot: 'rpa', note: 'Right main PA blocked' },
          l3d: { clot: 'rpa', heart: 'rv', focus: 'hilum' },
          text: 'One whole lung loses its blood supply. All of the cardiac output now goes through the other lung.',
          rows: { blocked: 'One main PA (here: right)', vq: 'One lung = dead space; the open lung is over-perfused (low V/Q areas)', rv: 'Often dilated', look: 'Dyspnea, tachycardia, SpO₂ ↓, chest pain', risk: 'Intermediate (check RV + troponin)' } },
        { id: 'lobar', label: 'Lobar pulmonary artery', short: 'Lobar', sub: 'one lobe', sev: 'moderate', vis: { type: 'pa', clot: 'lobar', note: 'Right lower lobe artery blocked' },
          l3d: { clot: 'rll', focus: 'rll' },
          text: 'A lobe loses its flow. The rest of the bed takes over: the RV usually copes.',
          rows: { blocked: 'One lobar artery (here: right lower lobe, a common spot)', vq: 'Dead space in one lobe', rv: 'Usually normal', look: 'Dyspnea, pleuritic pain, tachycardia', risk: 'Low or intermediate-low' } },
        { id: 'seg', label: 'Segmental pulmonary artery', short: 'Segmental', sub: 'small', sev: 'mild', vis: { type: 'pa', clot: 'seg', note: 'Small distal clot: a grey wedge' },
          l3d: { clot: 'seg_rll', focus: 'rll' },
          text: 'A small distal clot. Near the pleura it can cause a <b>pulmonary infarct</b>: pleuritic pain, hemoptysis, a small effusion, a wedge on CT.',
          rows: { blocked: 'A segmental branch', vq: 'Small dead-space wedge', rv: 'Normal', look: 'Pleuritic pain, hemoptysis, rub; vitals near normal', risk: 'Low (often outpatient DOAC)' } }
      ] }],
    note: 'Why the SpO₂ falls when the problem is dead space: the blood is diverted to the open lung, which cannot fully load it (low V/Q), surfactant falls in the unperfused areas, and in severe PE a low cardiac output drops the venous O₂. The size of the clot is not the whole story: risk is judged by the <b>RV and the blood pressure</b>.'
  };

  /* ---------- 4) RV failure spiral ---------- */
  D.rvspiral = {
    intro: 'The thin-walled RV is built for <b>low pressure</b>. Block enough of the pulmonary arteries and it can\'t push through: it balloons, shoves the septum into the LV, and the whole heart\'s output falls. Slide the clot burden and watch the chain light up.',
    start: 30,
    presets: [{ label: 'Small clot · 15%', burden: 15 }, { label: 'Submassive · 50%', burden: 50 }, { label: 'Massive · 75%', burden: 75 }],
    chain: [
      { id: 'clot', label: 'Clot in the pulmonary arteries', sub: 'plus vasoconstrictors (serotonin, thromboxane)' },
      { id: 'pvr', label: 'PVR ↑ → RV afterload ↑', sub: 'an acute RV can\'t make > ~40 mmHg' },
      { id: 'rv', label: 'RV dilates, wall stress ↑', sub: 'RV O₂ demand ↑' },
      { id: 'septum', label: 'Septum shifts into the LV', sub: 'the "D" sign on echo' },
      { id: 'lv', label: 'LV under-filled', sub: 'low preload (PAWP normal or low)' },
      { id: 'co', label: 'Cardiac output ↓', sub: 'tachycardia, cool skin' },
      { id: 'bp', label: 'BP ↓ (MAP < 65)', sub: 'obstructive shock' },
      { id: 'isch', label: 'RV ischemia', sub: 'RV coronary flow = MAP − RV pressure' }
    ],
    moves: [
      { id: 'small', label: '500 mL fluid', icon: 'drop', sev: 'moderate', set: { fluid: 500 },
        text: 'At most a <b>small, cautious bolus (≤ 500 mL)</b> and only if the CVP is low. With a dilated RV the extra volume mostly stretches the RV further.' },
      { id: 'big', label: '2 L wide open', icon: 'drop', sev: 'critical', set: { fluid: 2000 },
        text: '<b>Harmful once the RV is dilated:</b> the RV over-stretches, the septum bows further into the LV, LV filling and output FALL. More fluid is not more output here.' },
      { id: 'ppv', label: 'Intubate (positive pressure)', icon: 'vent', sev: 'critical', set: { ppv: true },
        text: '<b>Dangerous:</b> induction drugs drop the SVR and the BP; positive pressure squeezes the pulmonary vessels (RV afterload ↑) and cuts venous return. A failing RV can arrest. Avoid if possible; if unavoidable: pressor running, low tidal volumes and PEEP, experts at the bedside.' },
      { id: 'ne', label: 'Norepinephrine', icon: 'syringe', sev: 'normal', set: { ne: true },
        text: '<b>First-line pressor:</b> raises the MAP and so the RV coronary perfusion pressure; breaks the ischemia link. It buys time; it does not remove the clot.' },
      { id: 'dobu', label: 'Dobutamine', icon: 'heart', sev: 'moderate', set: { ino: true },
        text: 'Inotrope for a low cardiac index with a dilated RV, <b>added to</b> norepinephrine (it can drop the BP by vasodilation).' },
      { id: 'lysis', label: 'Reperfuse (lysis / catheter)', icon: 'bolt', sev: 'normal', set: { lysis: true },
        text: '<b>The real fix:</b> dissolving or removing the clot lowers the PVR; the RV shrinks within hours and the septum moves back. Heparin alone only stops the clot from growing.' }
    ],
    note: 'Teaching model, not physiology: numbers show direction, not exact values. A previously healthy RV generates a mean PA pressure of about 40 mmHg at most: a very high PA pressure suggests chronic pulmonary hypertension. Massive PE as obstructive shock: <a href="../shock/obstructive.html#pe">Obstructive shock lesson</a>.'
  };

  /* ---------- 5) diagnose ---------- */
  D.dx = {
    tabs: [
      { id: 'stable', label: 'Suspected PE, BP stable', sub: 'most patients', icon: 'search', sev: 'moderate', start: 's0', nodes: {
        s0: { title: 'How likely is PE? (Wells)', text: 'Score it below. If PE is likely and bleeding risk is low, <b>start anticoagulation while you wait</b> for imaging.',
          opts: [{ label: 'Unlikely (≤ 4)', to: 's1', sev: 'normal' }, { label: 'Likely (> 4)', to: 's4', sev: 'severe' }] },
        s1: { title: 'Very low suspicion? PERC', text: 'Only when your gut says < 15%: all 8 PERC items negative = no testing.',
          opts: [{ label: 'All 8 negative', to: 'sN', sev: 'normal' }, { label: 'Any positive', to: 's2', sev: 'moderate' }] },
        sN: { title: 'PE ruled out clinically', sev: 'normal', do: ['No D-dimer, no CT', 'Look for another cause; return if worse'] },
        s2: { title: 'D-dimer (age-adjusted)', text: 'High sensitivity, low specificity: a <b>negative</b> result rules out; a positive result only means "image".',
          opts: [{ label: 'Below the cut-off', to: 'sE', sev: 'normal' }, { label: 'Above the cut-off', to: 's4', sev: 'moderate' }] },
        sE: { title: 'PE excluded', sev: 'normal', do: ['No CT needed', 'Find the real cause of the symptoms'] },
        s4: { title: 'CT pulmonary angiogram', text: 'First choice. V/Q scan if contrast is a problem (severe kidney injury, contrast allergy) or in pregnancy.',
          opts: [{ label: 'Clot seen', to: 'sT', sev: 'severe' }, { label: 'No clot', to: 'sX', sev: 'normal' }] },
        sT: { title: 'PE: treat + stratify', sev: 'severe', do: ['Anticoagulate (if not started)', 'Risk class: BP, RV on CT/echo, troponin, sPESI', 'Intermediate-high: monitored bed, PERT aware'] },
        sX: { title: 'Good-quality CTPA negative', sev: 'normal', do: ['PE excluded in most patients', 'Stop empiric anticoagulation per provider'] } } },
      { id: 'unstable', label: 'Suspected PE + shock', sub: 'no time for CT', icon: 'heart', sev: 'critical', start: 'u0', nodes: {
        u0: { title: 'Bedside echo now', text: 'Too unstable to travel to CT. O₂, heparin bolus, norepinephrine, call PERT. Look at the RV.',
          opts: [{ label: 'RV dilated / dysfunctional', to: 'u1', sev: 'critical' }, { label: 'RV normal', to: 'u2', sev: 'normal' }] },
        u1: { title: 'Treat as high-risk PE', sev: 'critical', do: ['<b>Reperfusion</b>: systemic alteplase unless contraindicated', 'CTPA once stabilized, if feasible', 'Lysis contraindicated → catheter or surgical therapy; ECMO as a bridge'] },
        u2: { title: 'PE unlikely to cause this shock', sev: 'normal', do: ['A normal RV almost excludes PE as the cause of shock', 'Look for bleeding, sepsis, tamponade, pump failure'] } } },
      { id: 'preg', label: 'Pregnant', sub: 'protect two', icon: 'user', sev: 'info', start: 'p0', nodes: {
        p0: { title: 'Leg symptoms?', text: 'PE is a leading cause of maternal death. Don\'t skip testing because of the fetus: the radiation dose of either scan is low.',
          opts: [{ label: 'Yes: leg ultrasound first', to: 'p1', sev: 'moderate' }, { label: 'No leg symptoms', to: 'p2', sev: 'info' }] },
        p1: { title: 'Compression ultrasound', opts: [{ label: 'DVT found', to: 'pT', sev: 'severe' }, { label: 'No DVT', to: 'p2', sev: 'info' }] },
        p2: { title: 'Lung imaging', do: ['Normal chest x-ray: perfusion (V/Q) scan or CTPA per local protocol', 'Abnormal chest x-ray: CTPA'], opts: [{ label: 'PE confirmed', to: 'pT', sev: 'severe' }] },
        pT: { title: 'Treat in pregnancy', sev: 'severe', do: ['<b>LMWH</b> (weight-based)', '<b>No warfarin</b> (teratogenic) and <b>no DOACs</b>', 'High-risk PE: lysis or embolectomy are still options'] } } }
    ]
  };
  D.score = {
    intro: 'Tap the findings that apply, or try a patient. The <b>D-dimer</b> tab shows the age-adjusted cut-off.',
    tabs: [
      { id: 'wells', label: 'Wells', sub: 'pre-test', icon: 'calc', title: 'Wells score for PE (two-level)',
        use: 'Clinical probability before any test. > 4 = PE <b>likely</b> → CTPA; ≤ 4 = <b>unlikely</b> → D-dimer (or PERC first if very low).',
        items: [
          { id: 'dvt', label: 'Clinical signs of DVT', sub: 'leg swelling + pain on palpation of the deep veins', pts: 3 },
          { id: 'alt', label: 'PE is the most likely diagnosis', sub: 'more likely than anything else', pts: 3 },
          { id: 'hr', label: 'Heart rate > 100', pts: 1.5 },
          { id: 'imm', label: 'Immobilized ≥ 3 days or surgery in the last 4 weeks', pts: 1.5 },
          { id: 'prev', label: 'Previous DVT or PE', pts: 1.5 },
          { id: 'hemo', label: 'Hemoptysis', pts: 1 },
          { id: 'ca', label: 'Cancer', sub: 'treated within 6 months or palliative', pts: 1 }
        ],
        bands: [{ max: 4.5, sev: 'normal', label: 'PE unlikely (≤ 4)', text: 'Next: <b>D-dimer</b> (age-adjusted). Negative = PE excluded; positive = CTPA.' },
          { sev: 'severe', label: 'PE likely (> 4)', text: 'Go straight to <b>CTPA</b>; skip the D-dimer. Start heparin while waiting unless bleeding risk is high.' }],
        presets: [{ label: 'Bed 12: post-op hip, calf swollen', on: ['dvt', 'alt', 'hr', 'imm', 'hemo'] }, { label: 'Young, pleuritic pain after a cold', on: ['hr'] }] },
      { id: 'perc', label: 'PERC', sub: 'who skips testing', icon: 'check', title: 'PE rule-out criteria (PERC)',
        use: 'Use <b>only</b> when clinical suspicion is already very low (gut feeling < 15%). Any item present = PERC positive: don\'t stop here.',
        unit: 'items present',
        items: [
          { id: 'age', label: 'Age ≥ 50', pts: 1 }, { id: 'hr', label: 'Heart rate ≥ 100', pts: 1 }, { id: 'sat', label: 'SpO₂ < 95% on room air', pts: 1 },
          { id: 'leg', label: 'One-sided leg swelling', pts: 1 }, { id: 'hemo', label: 'Hemoptysis', pts: 1 },
          { id: 'surg', label: 'Surgery or trauma in the last 4 weeks', sub: 'needing general anesthesia / hospital', pts: 1 },
          { id: 'prev', label: 'Previous DVT or PE', pts: 1 }, { id: 'horm', label: 'Estrogen use', sub: 'oral contraceptive, hormone therapy', pts: 1 }
        ],
        bands: [{ max: 1, sev: 'normal', label: 'PERC negative', text: 'Low suspicion + all 8 absent: <b>no D-dimer, no CT</b>. The risk of missed PE is lower than the harm of testing.' },
          { sev: 'moderate', label: 'PERC positive', text: 'Can\'t rule out at the bedside: next is the <b>D-dimer</b>.' }],
        presets: [{ label: '28 y, sharp pain after coughing', on: [] }, { label: 'Bed 12', on: ['age', 'hr', 'sat', 'leg', 'hemo', 'surg', 'horm'] }] },
      { id: 'dd', label: 'D-dimer', sub: 'age-adjusted', icon: 'flask', kind: 'ddimer', title: 'Age-adjusted D-dimer (PE unlikely only)',
        use: 'D-dimer rises with age, so a fixed 500 cut-off sends many older patients to CT. After 50: cut-off = <b>age × 10 µg/L</b> (FEU). Only for patients with PE <b>unlikely</b>.',
        age: { min: 20, max: 95, value: 72 }, dd: { min: 100, max: 2000, step: 10, value: 640 }, base: 500, ageFrom: 50, perYear: 10, unit: 'µg/L FEU',
        texts: { neg: 'Below the cut-off with low or intermediate probability: <b>PE excluded</b>, no CT.', pos: 'Above the cut-off: <b>CTPA</b>. A high D-dimer is not specific: surgery, cancer, infection, pregnancy and age raise it too.' },
        presets: [{ label: '72 y, D-dimer 640', age: 72, dd: 640 }, { label: '45 y, D-dimer 640', age: 45, dd: 640 }, { label: '84 y, D-dimer 1,100', age: 84, dd: 1100 }] },
      { id: 'spesi', label: 'sPESI', sub: 'severity', icon: 'gauge', title: 'Simplified PE Severity Index (after diagnosis)',
        use: 'Predicts 30-day mortality once PE is confirmed. 0 = low risk (if the RV and troponin are also normal); ≥ 1 = at least intermediate.',
        items: [
          { id: 'age', label: 'Age > 80', pts: 1 }, { id: 'ca', label: 'Cancer', pts: 1 }, { id: 'cp', label: 'Chronic heart failure or chronic lung disease', pts: 1 },
          { id: 'hr', label: 'Heart rate ≥ 110', pts: 1 }, { id: 'sbp', label: 'Systolic BP < 100', pts: 1 }, { id: 'sat', label: 'SaO₂ < 90%', pts: 1 }
        ],
        bands: [{ max: 1, sev: 'normal', label: 'sPESI 0', text: 'Low risk if RV and troponin are normal: early discharge or home treatment with a DOAC may be possible.' },
          { sev: 'severe', label: 'sPESI ≥ 1', text: '<b>Intermediate risk</b> at least: check the RV (echo / CT) and troponin to split intermediate-high from intermediate-low.' }],
        presets: [{ label: 'Bed 12 on day 3', on: ['hr', 'sat'] }] }
    ],
    note: 'Wells two-level model (Wells 2000), PERC (Kline 2004/2008), age-adjusted D-dimer (ADJUST-PE 2014; ESC 2019), sPESI (Jiménez 2010). Units vary by lab (µg/L FEU = ng/mL FEU); use your lab\'s cut-off. Scores support, never replace, clinical judgment.'
  };
  D.tests = {
    sets: [{ id: 'tests', label: 'Tests for PE', cols: 3, colsSm: 3, compareLabel: 'Compare all',
      rows: [{ key: 'shows', label: 'Shows' }, { key: 'when', label: 'Best when' }, { key: 'limits', label: 'Limits' }, { key: 'nurse', label: 'Nursing' }],
      items: [
        { id: 'ctpa', label: 'CT pulmonary angiogram', short: 'CTPA', sub: 'first choice', sev: 'info',
          text: 'IV contrast fills the pulmonary arteries: a clot is a dark filling defect. Also shows RV:LV ratio and other causes.',
          rows: { shows: 'The clot itself; RV/LV ratio > 1 = RV strain', when: 'Most patients; stable enough to travel', limits: 'Contrast (kidney injury, allergy), radiation, travel when unstable', nurse: '18–20 G antecubital IV, renal function, allergy check (premedicate per protocol), monitored transport' } },
        { id: 'vq', label: 'Ventilation/perfusion scan', short: 'V/Q', sub: 'no contrast', sev: 'info',
          text: 'Inhaled and injected tracers: areas ventilated but NOT perfused (mismatch) = PE.',
          rows: { shows: 'Mismatched perfusion defects', when: '<b>Severe kidney injury, contrast allergy, pregnancy</b> (perfusion-only scan), young patients', limits: 'Non-diagnostic if the chest x-ray is abnormal (COPD, pneumonia); not at night in many hospitals', nurse: 'No contrast; tracer precautions per nuclear medicine' } },
        { id: 'echo', label: 'Bedside echocardiogram', short: 'Echo', sub: 'unstable', sev: 'severe',
          text: 'Doesn\'t see most clots, but sees what the clot does to the RV.',
          rows: { shows: 'Dilated RV (RV:LV > 1), <b>McConnell sign</b> (RV free wall akinetic, apex moving), <b>D-shaped septum</b>, clot in transit', when: '<b>Shock</b>: too unstable for CT; risk stratification', limits: 'Normal echo does not rule out a small PE', nurse: 'Bring the machine to the patient; keep monitoring' } },
        { id: 'cus', label: 'Leg compression ultrasound', short: 'Leg US', sub: 'find the DVT', sev: 'moderate',
          text: 'A vein that doesn\'t compress has a clot. Proximal DVT + PE symptoms = treat.',
          rows: { shows: 'DVT in the femoral / popliteal veins', when: 'Pregnancy, contrast problems, leg symptoms', limits: 'Normal legs don\'t rule out PE (the clot may have all left)', nurse: 'Bedside; no transport' } },
        { id: 'abg', label: 'Arterial blood gas', short: 'ABG', sub: 'support', sev: 'mild',
          text: 'Supports, never proves, PE.',
          rows: { shows: '<b>Respiratory alkalosis</b> (PaCO₂ ↓ from hyperventilation), hypoxemia, <b>wide A–a gradient</b>', when: 'Hypoxemic or tiring patients', limits: 'Can be normal; a rising PaCO₂ = tiring or huge dead space', nurse: 'Note FiO₂; Allen test; <b>hold pressure longer</b> if lysis is possible (avoid arterial sticks)' } },
        { id: 'bio', label: 'Troponin + BNP', short: 'Trop + BNP', sub: 'RV strain', sev: 'severe',
          text: 'Not for diagnosis: for <b>risk</b>. A stretched, ischemic RV leaks troponin and BNP.',
          rows: { shows: 'Troponin ↑ = RV injury; BNP/NT-proBNP ↑ = RV stretch', when: 'Every confirmed PE (risk class)', limits: 'Raised in many illnesses; normal values are reassuring', nurse: 'Trend; report a rise with BP or HR change' } }
      ] }],
    note: 'Chest x-ray: often near-normal (that is the clue); may show atelectasis, a small effusion, a wedge-shaped infarct (Hampton hump) or an oligemic area (Westermark sign).'
  };
  var Pn = [0.9, 0.09, 0.02];
  D.pecg = {
    intro: 'The ECG in PE is about the <b>right heart</b>. Tap a finding. None of them is sensitive: a normal ECG never rules out PE.',
    rr: 0.6,
    items: [
      { id: 'tach', label: 'Sinus tachycardia', short: 'Sinus tach', sub: 'most common', sev: 'moderate', freq: 'most common',
        strip: { rhythm: 'stach', rate: 118, label: 'Lead II: sinus tachycardia 118' },
        text: 'The most common ECG finding in PE: a fast, regular sinus rhythm (hypoxemia, pain, low stroke volume).',
        look: ['Rate > 100, P before every QRS', 'Unexplained tachycardia after surgery: think PE', 'New atrial fibrillation or flutter can also appear'] },
      { id: 's1q3t3', label: 'S1 Q3 T3', short: 'S1Q3T3', sub: 'classic, uncommon', sev: 'severe', freq: 'classic, ~10–20%',
        leads: [
          { label: 'I', shape: { comps: [Pn, [7, 0.235, 0.0095], [-5.5, 0.266, 0.011], [2.2, 0.5, 0.05, 0.036]] }, note: 'deep S in lead I' },
          { label: 'III', shape: { comps: [Pn, [-3.2, 0.212, 0.007], [6, 0.24, 0.01], [-0.8, 0.27, 0.008], [-2.4, 0.5, 0.05, 0.036]] }, note: 'Q wave + inverted T in III' }
        ],
        text: 'A large S in lead I, a Q wave in lead III and an inverted T in lead III: acute RV strain (the heart\'s axis swings right).',
        look: ['Famous but <b>uncommon</b> and not specific', 'Absent in most PEs'] },
      { id: 'twi', label: 'RV strain: T inversion V1–V4', short: 'T inv V1–V4', sub: 'RV strain', sev: 'severe', freq: 'common in bigger PE',
        leads: [
          { label: 'V1', shape: { comps: [Pn, [2, 0.22, 0.008], [-9, 0.25, 0.012], [-2.6, 0.5, 0.05, 0.04]] } },
          { label: 'V2', shape: { comps: [Pn, [3.5, 0.222, 0.008], [-10, 0.252, 0.012], [-3, 0.5, 0.05, 0.04]] } },
          { label: 'V3', shape: { comps: [Pn, [6, 0.228, 0.009], [-6, 0.256, 0.011], [-2.4, 0.5, 0.05, 0.04]] } },
          { label: 'V4', shape: { comps: [Pn, [10, 0.232, 0.0095], [-3, 0.26, 0.009], [-1.4, 0.5, 0.05, 0.036]] } }
        ],
        text: 'Inverted T waves in the right precordial leads = the RV is strained. Linked with RV dysfunction and a worse outcome.',
        look: ['Can mimic anterior ischemia (Wellens-like)', 'Plus III and aVF inversion: think PE more than ACS'] },
      { id: 'rbbb', label: 'New right bundle branch block', short: 'New RBBB', sub: 'RV stretch', sev: 'severe', freq: 'less common',
        leads: [{ label: 'V1', shape: 'rbbb-v1', note: 'rsR′ ("rabbit ears")' }, { label: 'V6', shape: 'rbbb-v6', note: 'wide slurred S' }],
        text: 'The stretched RV slows the right bundle: QRS ≥ 0.12 s (complete) or 0.10–0.12 s (incomplete). New = RV strain.',
        look: ['Compare with an old ECG: new matters', 'With hypotension = high-risk features'] },
      { id: 'norm', label: 'Normal ECG', short: 'Normal', sub: 'doesn\'t rule out', sev: 'normal', freq: 'common',
        strip: { rhythm: 'nsr', rate: 88, label: 'Lead II: normal sinus rhythm' },
        text: 'Many patients with PE, even large ones, have a normal ECG. Its main job in the work-up is to look for <b>other</b> causes (STEMI, pericarditis).',
        look: ['Normal ECG + high clinical suspicion = still image'] }
    ],
    note: 'Teaching tracings drawn by the site (schematic), not patient recordings.'
  };

  /* ---------- 6) risk ---------- */
  D.riskcheck = {
    title: 'ESC risk class: tick what this patient has',
    intro: 'After PE is confirmed (or strongly suspected). The class decides <b>where</b> the patient goes and <b>how hard</b> you treat.',
    items: [
      { id: 'shock', label: 'Hemodynamic instability', sub: 'SBP < 90 for ≥ 15 min or a drop ≥ 40, needs a pressor, shock, or arrest', icon: 'heart' },
      { id: 'rv', label: 'RV dysfunction on echo or CT', sub: 'RV:LV > 1, McConnell sign, D-shaped septum', icon: 'search' },
      { id: 'trop', label: 'Troponin elevated', sub: 'RV myocardial injury', icon: 'flask' },
      { id: 'spesi', label: 'sPESI ≥ 1 (or PESI III–V)', sub: 'age > 80, cancer, heart / lung disease, HR ≥ 110, SBP < 100, SaO₂ < 90%', icon: 'gauge' }
    ],
    results: [
      { need: ['shock'], label: 'High risk', sev: 'critical', text: '<b>Massive PE</b> (AHA/ACC 2026 category E). Heparin bolus + <b>reperfusion now</b> (systemic alteplase unless contraindicated), norepinephrine, PERT.' },
      { need: ['rv', 'trop'], label: 'Intermediate-high', sev: 'severe', text: 'Normal BP but a <b>failing RV</b> (both RV dysfunction and troponin; "submassive"). Anticoagulate, ICU / step-down monitoring, PERT aware; <b>rescue reperfusion</b> if it decompensates. Routine full-dose lysis is not advised.' },
      { need: ['rv'], label: 'Intermediate-low', sev: 'moderate', text: 'One of RV dysfunction or troponin. Anticoagulate (LMWH or DOAC), monitored bed, watch for change.' },
      { need: ['trop'], label: 'Intermediate-low', sev: 'moderate', text: 'One of RV dysfunction or troponin. Anticoagulate (LMWH or DOAC), monitored bed, watch for change.' },
      { need: ['spesi'], label: 'Intermediate-low', sev: 'moderate', text: 'sPESI ≥ 1 with a normal RV and troponin. Anticoagulate; admit.' }
    ],
    none: { label: 'Low risk', sev: 'normal', text: 'sPESI 0, normal RV and troponin. A <b>DOAC</b>; early discharge or home treatment may be possible with follow-up.' },
    tiers: ['Low risk', 'Intermediate-low', 'Intermediate-high', 'High risk'],
    presets: [
      { label: 'Bed 12: day 3, BP 104/68, RV dilated, troponin ↑', on: ['rv', 'trop', 'spesi'] },
      { label: 'Bed 12, 1 h later: BP 78/50', on: ['shock', 'rv', 'trop', 'spesi'] },
      { label: '34 y, segmental PE, HR 92', on: [] }
    ]
  };
  D.risk = {
    sets: [{ id: 'risk', label: 'Treatment by risk class', compareLabel: 'Compare all',
      rows: [{ key: 'def', label: 'Definition' }, { key: 'aha', label: 'AHA/ACC 2026 / older US term' }, { key: 'where', label: 'Where' }, { key: 'tx', label: 'Treatment' }, { key: 'nurse', label: 'Nursing focus' }],
      items: [
        { id: 'high', label: 'High risk', short: 'High', sub: 'shock', sev: 'critical',
          text: 'The RV is failing <b>now</b>: obstructive shock. Minutes matter.',
          rows: { def: 'Hemodynamic instability (or arrest)', aha: 'Category E (E1 shock, E2 refractory shock / arrest) · "massive"', where: 'ICU; PERT now', tx: 'UFH bolus + infusion → <b>systemic alteplase 100 mg over 2 h</b>; if contraindicated or fails: catheter-directed therapy or surgical embolectomy; VA-ECMO as a bridge', nurse: 'Norepinephrine, cautious fluid (≤ 500 mL), avoid intubation if possible, lysis bleeding + neuro checks' } },
        { id: 'ihigh', label: 'Intermediate-high', short: 'Int-high', sub: 'RV + troponin', sev: 'severe',
          text: 'Normal BP, but the RV is dilated <b>and</b> troponin is up. Can crash within hours.',
          rows: { def: 'No shock; RV dysfunction <b>and</b> troponin ↑', aha: 'Category C3 (D1 transient hypotension / D2 normotensive shock = deteriorating: PERT; advanced therapy may be considered) · "submassive"', where: 'ICU or step-down; PERT aware', tx: 'Anticoagulation (UFH while reperfusion may be needed, else LMWH); <b>no routine full-dose lysis</b>; rescue lysis or catheter therapy if it decompensates. D1–D2 (AHA/ACC 2026): advanced therapy may be considered (PERT)', nurse: 'Continuous BP, HR, SpO₂, shock index, lactate, UO; early warning' } },
        { id: 'ilow', label: 'Intermediate-low', short: 'Int-low', sub: 'one marker', sev: 'moderate',
          text: 'Symptomatic but stable with at most one marker of strain.',
          rows: { def: 'No shock; sPESI ≥ 1 and at most one of RV dysfunction / troponin', aha: 'Category C1–C2', where: 'Monitored ward bed', tx: 'LMWH, or a DOAC (apixaban / rivaroxaban can start without heparin)', nurse: 'Vitals trend, SpO₂, bleeding, teaching' } },
        { id: 'low', label: 'Low risk', short: 'Low', sub: 'sPESI 0', sev: 'normal',
          text: 'Small PE in a well patient.',
          rows: { def: 'sPESI 0, normal RV and troponin', aha: 'Category B (A = incidental, no symptoms)', where: 'Early discharge or home with follow-up', tx: '<b>DOAC</b> preferred over warfarin', nurse: 'Teach: dose, missed doses, bleeding signs, when to return' } }
      ] }],
    note: 'Risk classes from the 2019 ESC guideline; the 2026 AHA/ACC guideline uses clinical categories A–E (with RV, biomarker and respiratory modifiers): mapping shown is approximate. <b>PERT</b> (PE Response Team: ICU, cardiology, pulmonary, interventional, cardiac surgery, emergency medicine) decides advanced therapy quickly for high and intermediate-high risk.'
  };

  /* ---------- 7) fix it ---------- */
  D.fix = { steps: [
    { icon: 'lungs', title: 'Oxygen + call', bullets: ['O₂ to SpO₂ ≥ 90% (nasal cannula → high-flow)', 'Rapid response / provider; PERT if unstable or RV strain', 'Two IVs; labs: CBC, coags, type and screen, troponin, BNP, lactate'] },
    { icon: 'clot', title: 'Anticoagulate early', bullets: ['High suspicion + low bleeding risk: <b>start before imaging</b>', '<b>UFH</b> if lysis / a procedure may follow, in shock, or with severe kidney injury (short, reversible); otherwise <b>LMWH</b> or a DOAC', 'Weight, baseline platelets, aPTT / anti-Xa, creatinine'], warn: 'Heparin <b>stops growth</b> and new clot; the body\'s own plasmin slowly dissolves the old one. It does not dissolve the clot fast.' },
    { icon: 'bolt', title: 'Reperfuse if high risk', bullets: ['<b>Alteplase 100 mg IV over 2 h</b> after the contraindication screen', 'UFH: many US protocols pause it during alteplase and restart when aPTT ≤ 2× normal', 'Contraindicated or failed → catheter-directed therapy, surgical embolectomy; VA-ECMO bridge'] },
    { icon: 'heart', title: 'Support the RV', bullets: ['<b>Norepinephrine</b> first for hypotension; dobutamine for low output', 'Fluid: <b>≤ 500 mL</b>, only if CVP low', '<b>Avoid intubation</b> if possible; if needed: pressor running, low PEEP and VT, experts present'] },
    { icon: 'brain', title: 'During + after lysis', bullets: ['Neuro checks + vitals <b>q15 min</b> during the infusion, then per protocol', 'Headache, neuro change, major bleeding → <b>stop the infusion</b>, notify, CT', 'No IM injections, arterial sticks, new central lines; pressure on puncture sites'] },
    { icon: 'flask', title: 'Anticoagulant safety', bullets: ['aPTT / anti-Xa per nomogram q6 h until stable', '<b>Platelets</b> every 2–3 days on heparin: a fall ≥ 50% (day 5–10) = suspect <b>HIT</b>', 'Bleeding checks: gums, urine, stool, wound, hip hematoma, Hgb'] },
    { icon: 'warn', title: 'IVC filter: rarely', bullets: ['Only if anticoagulation is <b>contraindicated</b> (or clots recur despite it)', 'Doesn\'t treat the PE; retrieve when anticoagulation is possible', 'Not routine with anticoagulation'] },
    { icon: 'check', title: 'Teach + prevent', bullets: ['Usually ≥ 3 months anticoagulation; longer if unprovoked', 'Fall precautions, soft toothbrush, electric razor, no NSAIDs without asking', 'Walk early, SCDs in bed, leg exercises on long trips'] }
  ] };
  D.contra = {
    title: 'Lysis screen: can this patient get alteplase?',
    prompt: 'Bed 12 is in shock from PE. Tap every ABSOLUTE contraindication to systemic thrombolysis, then Check.',
    items: [
      { text: 'Hemorrhagic stroke at any time', kind: 'abs', why: 'Absolute: any prior intracranial bleed (or a stroke of unknown cause).' },
      { text: 'Ischemic stroke 2 months ago', kind: 'abs', why: 'Absolute: ischemic stroke in the previous 3 months (6 months on the ESC 2019 list).' },
      { text: 'Brain tumor', kind: 'abs', why: 'Absolute: central nervous system neoplasm.' },
      { text: 'Hip replacement 3 days ago', kind: 'abs', why: 'Absolute in ESC 2019 (relative in some US lists): 3 days after a joint replacement, the bleeding risk favors catheter or surgical therapy. This is Bed 12.' },
      { text: 'Active GI bleeding', kind: 'abs', why: 'Absolute: active bleeding.' },
      { text: 'Known bleeding disorder', kind: 'abs', why: 'Absolute: bleeding diathesis.' },
      { text: 'TIA 3 months ago', kind: 'rel', why: 'Relative: TIA within 6 months.' },
      { text: 'Taking warfarin, INR 2.6', kind: 'rel', why: 'Relative: oral anticoagulation. Weigh against the risk of dying from the PE.' },
      { text: '34 weeks pregnant', kind: 'rel', why: 'Relative: pregnancy or first week postpartum. High-risk PE in pregnancy can still be lysed.' },
      { text: 'SBP 190 despite treatment', kind: 'rel', why: 'Relative: refractory hypertension (SBP > 180).' },
      { text: 'Age 81', kind: 'no', why: 'Not a contraindication on its own (bleeding risk rises with age: relative in some lists).' },
      { text: 'Creatinine 2.4', kind: 'no', why: 'Not a contraindication to alteplase (it matters for CT contrast and LMWH dosing).' }
    ]
  };
  D.reperf = {
    sets: [{ id: 'rep', label: 'Getting the clot out', cols: 6, colsSm: 3, compareLabel: 'Compare all',
      rows: [{ key: 'who', label: 'Who' }, { key: 'how', label: 'How' }, { key: 'nurse', label: 'Nursing' }],
      items: [
        { id: 'ac', label: 'Anticoagulation alone', short: 'Heparin', sub: 'everyone', sev: 'info', vis: { type: 'pa', clot: 'rpa', rv: 0.2, note: 'Stops growth; the clot shrinks slowly' },
          text: 'The base of every plan: stops the clot growing while the body\'s fibrinolysis clears it over days to weeks.',
          rows: { who: 'Every PE without a contraindication; the only treatment needed for low and intermediate risk', how: 'UFH, LMWH, fondaparinux, or a DOAC', nurse: 'Dose by weight, aPTT / anti-Xa, platelets (HIT), bleeding checks' } },
        { id: 'sys', label: 'Systemic thrombolysis', short: 'Alteplase', sub: 'high risk', sev: 'critical', vis: { type: 'pa', clot: 'none', note: 'Plasminogen → plasmin dissolves fibrin' },
          text: 'Turns plasminogen into plasmin, which cuts the fibrin in the clot. Fastest reperfusion, through any IV.',
          rows: { who: 'High-risk PE without contraindications; intermediate-high that decompensates', how: '<b>Alteplase 100 mg IV over 2 h</b> (arrest: bolus dosing per protocol, e.g. 50 mg)', nurse: 'Screen, 2 IVs, baseline neuro, q15 min neuro + vitals, bleeding precautions, heparin restart per aPTT' } },
        { id: 'cdt', label: 'Catheter-directed therapy', short: 'Catheter', sub: 'lysis risky', sev: 'severe', vis: { type: 'pa', clot: 'lobar', note: 'Catheter in the PA at the clot' },
          text: 'Through a femoral or jugular vein into the PA: aspirate the clot (mechanical thrombectomy) and/or drip low-dose lytic at the clot.',
          rows: { who: 'High risk with lysis contraindicated or failed; selected intermediate-high (PERT decision)', how: 'Mechanical thrombectomy (no lytic) or catheter-directed low-dose lysis', nurse: 'Access site + distal pulses, bleeding, Hgb (blood loss with aspiration), keep the leg straight per protocol' } },
        { id: 'surg', label: 'Surgical embolectomy', short: 'Surgery', sub: 'OR', sev: 'severe', vis: { type: 'pa', clot: 'saddle', note: 'Open removal on bypass' },
          text: 'Open-chest clot removal on cardiopulmonary bypass.',
          rows: { who: 'High risk when lysis is contraindicated or fails; clot in transit in the right heart', how: 'Sternotomy, bypass, pulmonary arteriotomy', nurse: 'Post-cardiac-surgery care: chest tubes, bleeding, RV function, rhythm' } },
        { id: 'ecmo', label: 'VA-ECMO', short: 'ECMO', sub: 'bridge', sev: 'critical', vis: { type: 'pa', clot: 'saddle', note: 'Bypasses the blocked lungs' },
          text: 'Drains venous blood, oxygenates it and pumps it into the aorta, bypassing the blocked lungs and the failing RV.',
          rows: { who: 'Refractory shock or arrest: a <b>bridge</b> to embolectomy, catheter therapy or recovery', how: 'Femoral vein → pump + oxygenator → femoral artery', nurse: 'Limb perfusion, anticoagulation, circuit checks, bleeding' } },
        { id: 'ivc', label: 'IVC filter', short: 'IVC filter', sub: 'only if no anticoagulation', sev: 'moderate', vis: { type: 'pa', clot: 'none', note: 'Catches new clots from the legs' },
          text: 'A basket in the inferior vena cava that catches new clots from the legs. It does NOT treat the PE.',
          rows: { who: '<b>Only</b> if anticoagulation is contraindicated (e.g., active bleeding) or clots recur despite it', how: 'Placed through a vein by interventional radiology', nurse: 'Retrieve when anticoagulation becomes possible; filters can clot or migrate' } }
      ] }],
    note: 'Massive PE as obstructive shock, with its own reperfusion compare: <a href="../shock/obstructive.html#pe">Obstructive shock lesson</a>.'
  };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'ac', label: 'Anticoagulants' }, { id: 'lys', label: 'Lysis + reversal' }, { id: 'rv', label: 'RV support' }],
    items: [
      { id: 'ufh', group: 'ac', name: 'Unfractionated heparin (UFH)', icon: 'clot', tag: 'IV, reversible', dose: '80 units/kg IV bolus, then 18 units/kg/h; aPTT or anti-Xa q6 h by nomogram',
        give: ['Shock, possible lysis or a procedure, severe kidney injury: short half-life, <b>protamine</b> reverses it', 'Baseline CBC, aPTT, creatinine; weight-based', 'Two-nurse check of pump rate and concentration (high-alert drug)'],
        hold: ['Active bleeding, recent intracranial bleed', '<b>Platelets fall ≥ 50%</b> (day 5–10) or new clot on heparin: suspect HIT; stop ALL heparin incl. flushes', 'During alteplase per many US protocols; restart when aPTT ≤ 2× normal'] },
      { id: 'enox', group: 'ac', name: 'Enoxaparin (LMWH)', icon: 'syringe', tag: 'SC', dose: '1 mg/kg SC q12h (or 1.5 mg/kg daily); CrCl < 30: 1 mg/kg daily',
        give: ['Preferred parenteral anticoagulant for most stable PE (AHA/ACC 2026)', 'Pregnancy: drug of choice', 'Predictable: no routine monitoring (anti-Xa in kidney disease, obesity, pregnancy)'],
        hold: ['Severe kidney injury, shock or likely lysis: use UFH instead', 'Platelets falling: HIT can happen (less often than with UFH)', 'Epidural catheter: timing rules (spinal hematoma)'] },
      { id: 'doac', group: 'ac', name: 'Apixaban / rivaroxaban', icon: 'pill', tag: 'oral, factor Xa', dose: 'Apixaban 10 mg BID × 7 days, then 5 mg BID. Rivaroxaban 15 mg BID with food × 21 days, then 20 mg daily',
        give: ['Low and intermediate-low risk: <b>preferred over warfarin</b>', 'No heparin lead-in needed (dabigatran and edoxaban need 5 days of parenteral first)', 'Teach: same time daily, don\'t double a missed dose'],
        hold: ['Pregnancy, breastfeeding; severe kidney / liver disease; antiphospholipid syndrome', 'Strong CYP3A4 / P-gp interacting drugs', 'Major bleeding: hold; 4-factor PCC per protocol (andexanet alfa is no longer available in the US)'] },
      { id: 'warf', group: 'ac', name: 'Warfarin', icon: 'pill', tag: 'bridge', dose: 'Start with heparin; overlap ≥ 5 days AND INR 2–3 for 24 h before stopping heparin',
        give: ['When DOACs can\'t be used (mechanical valve, antiphospholipid syndrome, severe kidney disease)', 'Target <b>INR 2–3</b>', 'Teach: consistent vitamin K intake, INR checks, many interactions'],
        hold: ['Pregnancy (teratogenic)', 'INR above range or bleeding: hold, vitamin K ± 4-factor PCC per protocol', 'Never alone at the start: early prothrombotic phase (protein C falls first)'] },
      { id: 'tpa', group: 'lys', name: 'Alteplase (tPA)', icon: 'bolt', tag: 'high risk', dose: '<b>100 mg IV over 2 h</b>. Arrest: bolus dosing per protocol (e.g., 50 mg)',
        give: ['High-risk PE after the contraindication screen; PE arrest', 'Two large-bore IVs, baseline neuro, CBC, fibrinogen, type and screen', 'Neuro checks + vitals q15 min'],
        hold: ['Absolute contraindications: prior hemorrhagic stroke, ischemic stroke < 6 months, CNS tumor, major surgery / trauma / head injury < 3 weeks, active bleeding, bleeding disorder', '<b>New headache, neuro change or major bleeding: stop</b>, notify, CT', 'No IM shots, arterial sticks or new central lines'] },
      { id: 'prot', group: 'lys', name: 'Protamine', icon: 'syringe', tag: 'heparin reversal', dose: '1 mg per 100 units of UFH given in the last ~2–3 h (max 50 mg), slow IV over 10 min',
        give: ['Major bleeding on UFH (or partial reversal of LMWH)', 'Recheck aPTT after the dose'],
        hold: ['Fish allergy, prior protamine, NPH insulin use: anaphylaxis risk; have epinephrine ready', 'Fast push: hypotension, bradycardia, pulmonary hypertension', 'Too much protamine is itself an anticoagulant'] },
      { id: 'ne', group: 'rv', name: 'Norepinephrine', icon: 'syringe', tag: 'first-line', dose: '0.05–0.5 mcg/kg/min; titrate to MAP ≥ 65',
        give: ['Hypotension in PE: ↑ MAP = ↑ RV coronary perfusion', 'Start early, peripherally if needed (per protocol), then central line', 'Arterial line'],
        hold: ['Never instead of reperfusion', 'Extravasation: stop, phentolamine per protocol', 'Not a reason to give big fluid boluses first'] },
      { id: 'dobu', group: 'rv', name: 'Dobutamine', icon: 'heart', tag: 'low output', dose: '2–10 mcg/kg/min',
        give: ['Low cardiac index with a dilated RV, added to norepinephrine', 'Watch the MAP: it can vasodilate'],
        hold: ['Hypotension without a vasopressor', 'Tachyarrhythmias'] }
    ]
  };

  /* ---------- 8) prevention ---------- */
  D.triad = {
    title: 'Virchow\'s triad', center: 'Venous clot', intro: 'Tap a corner: what causes it, and how nurses prevent it. Any two together raise the risk a lot.',
    corners: [
      { icon: 'bed', label: 'Stasis', points: ['Bed rest, paralysis, sedation, long flights, casts', 'Heart failure, AF, obesity, pregnancy (pressure on the IVC)', 'Prevent: <b>early mobility</b>, SCDs (intermittent pneumatic compression), leg exercises'] },
      { icon: 'blood', label: 'Hypercoagulability', points: ['Cancer, estrogen (pills, hormone therapy), pregnancy / postpartum', 'Sepsis, dehydration, inherited thrombophilia, HIT, prior VTE', 'Prevent: <b>LMWH / UFH / DOAC prophylaxis</b>, hydration'] },
      { icon: 'vessel', label: 'Endothelial injury', points: ['Surgery (hip / knee, pelvis), trauma, fractures, burns', 'Central lines, IV drug use, smoking', 'Prevent: careful line care, remove lines early'] }
    ]
  };
  D.prevent = {
    sets: [{ id: 'vte', label: 'VTE prophylaxis', compareLabel: 'Compare all',
      rows: [{ key: 'what', label: 'What' }, { key: 'who', label: 'Who' }, { key: 'nurse', label: 'Nursing' }],
      items: [
        { id: 'mob', label: 'Early mobility', short: 'Move', sub: 'everyone', sev: 'normal',
          text: 'The calf muscle pump empties the deep veins. Walking is the cheapest prophylaxis.',
          rows: { what: 'Out of bed and walking as soon as safe; ankle pumps in bed', who: 'Every patient who can', nurse: 'Mobility plan each shift; physical therapy; avoid pillows under the knees' } },
        { id: 'scd', label: 'Mechanical: SCDs', short: 'SCDs', sub: 'no bleeding risk', sev: 'info',
          text: 'Intermittent pneumatic compression sleeves squeeze the calves in cycles.',
          rows: { what: 'Sequential compression devices (IPC), on whenever in bed', who: 'High bleeding risk (instead of drugs) or added to drugs in very high risk', nurse: 'On ≥ 18 h/day, correct size; skin checks; <b>not on a leg with a known DVT</b> or ischemia' } },
        { id: 'drug', label: 'Pharmacologic', short: 'Drugs', sub: 'most inpatients', sev: 'moderate',
          text: 'Low-dose anticoagulant to prevent new clot.',
          rows: { what: 'Enoxaparin 40 mg SC daily, UFH 5,000 units SC q8–12h; after hip / knee replacement also DOAC or aspirin per surgeon', who: 'At-risk medical and surgical patients without high bleeding risk', nurse: '<b>Don\'t miss doses</b> (missed doses = VTE); platelets; timing around epidurals and surgery' } },
        { id: 'ext', label: 'Extended prophylaxis', short: 'At home', sub: 'after discharge', sev: 'mild',
          text: 'Risk continues after discharge.',
          rows: { what: 'Continued prophylaxis for weeks after major orthopedic or cancer surgery', who: 'Hip / knee replacement, hip fracture, major abdominal-pelvic cancer surgery', nurse: 'Teach self-injection or pills, adherence, bleeding signs' } }
      ] }]
  };
  D.others = {
    sets: [{ id: 'emb', label: 'Not every embolus is a clot', startCompare: true, compareLabel: 'Side by side',
      rows: [{ key: 'when', label: 'When' }, { key: 'look', label: 'Looks like' }, { key: 'do', label: 'Do' }, { key: 'prevent', label: 'Prevent' }],
      items: [
        { id: 'fat', label: 'Fat embolism', short: 'Fat', sub: 'long-bone fracture', sev: 'severe',
          rows: { when: '<b>24–72 h</b> after a long-bone (femur) or pelvic fracture, or orthopedic surgery', look: 'Triad: <b>hypoxemia</b> (first), <b>confusion</b>, <b>petechiae</b> (chest, axilla, conjunctiva); fever, tachycardia; fat in urine or retina', do: 'O₂ (may need ventilation like ARDS), supportive care; no proven specific drug', prevent: '<b>Early fracture fixation</b>, careful handling, immobilize the fracture' } },
        { id: 'air', label: 'Venous air embolism', short: 'Air', sub: 'central lines', sev: 'critical',
          rows: { when: 'Central line insertion or <b>removal</b>, disconnected line, neurosurgery in the sitting position', look: 'Sudden dyspnea, chest pain, hypotension, "mill-wheel" murmur, ETCO₂ falls, arrest', do: 'Clamp / cover the site, <b>left side down + Trendelenburg</b> (traps air in the RA apex), 100% O₂, aspirate via the line if possible; CPR if needed', prevent: 'Line removal: supine / Trendelenburg; Valsalva or exhale if breathing on their own (end-inspiration if on the ventilator); occlusive dressing for 24 h; Luer locks, no air in tubing' } }
      ] }],
    note: 'Amniotic fluid embolism (sudden collapse at or just after delivery, with DIC) is taught with obstetric emergencies.'
  };

  /* ---------- 9) guided simulator ----------
   * Deterministic teaching model. A) post-op PE, intermediate-high → high risk (ESC 2019, AHA/ACC 2026, Giri 2019):
   * O₂ + call → Wells (likely) → heparin before imaging → CTPA → echo + troponin (intermediate-high) → ICU + PERT →
   * decompensates → norepinephrine → lysis screen (hip surgery 3 days ago = absolute contraindication) → catheter-directed
   * therapy → access-site / bleeding checks + aPTT / platelets. B) PE arrest (2025 AHA guidelines, Part 10; ERC 2025): CPR → epinephrine →
   * alteplase bolus → keep compressing (CPR 60–90 min may be needed after lysis) → ROSC → norepinephrine + neuro / bleeding
   * checks. Wrong choices: patient unchanged in guided mode (engine rule). */
  function MAPst(st) { return kit().map({ sbp: Math.round(st.sbp), dbp: Math.round(st.dbp) }); }
  function now(st) { return st.arrest ? 'no pulse (' + (st.rhythm === 'pea' ? 'PEA' : 'arrest') + ')' : 'BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp) + ' (MAP ' + MAPst(st) + '), HR ' + Math.round(st.hr) + ', SpO₂ ' + Math.round(st.spo2) + '%'; }
  function add(st, o) { Object.keys(o).forEach(function (k) { st[k] = (st[k] || 0) + o[k]; }); }
  function setv(st, o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); }
  function settle(st) {
    var c = kit().clamp;
    st.sbp = c(st.sbp, 40, 170); st.dbp = c(st.dbp, 25, 100); if (st.dbp > st.sbp - 10) st.dbp = st.sbp - 10;
    st.spo2 = c(st.spo2, 60, 99); st.hr = c(st.hr, 40, 160); st.cvp = c(st.cvp, 2, 26);
    var m = MAPst(st);
    st.uo = st.arrest ? 0 : Math.round(m < 55 ? 5 : m < 65 ? 15 : 40);
    st.mental = st.arrest ? 4 : st.rosc ? 3 : m < 55 ? 3 : m < 65 ? 2 : st.spo2 < 88 ? 1 : 0;
  }
  function tick(st) {
    var m = MAPst(st);
    if (!st.arrest && m >= 65) st.lact = Math.max(1.1, st.lact * 0.88);
    else st.lact = Math.min(12, st.lact + (st.arrest ? 0.6 : 0.2));
    st.lact = Math.round(st.lact * 10) / 10;
  }
  function crash(st) {
    st.crashed = true; setv(st, { sbp: 80, dbp: 52, hr: 134, spo2: Math.min(st.spo2, 86), rr: 34, cvp: 18 }); st.lact = Math.max(st.lact, 3.8);
  }
  function reassess(st) {
    if (st.scn === 'b') return st.arrest ? 'Unresponsive, no carotid pulse, monitor shows an organized rhythm at ' + Math.round(st.hr) + ' = <b>PEA</b>. ETCO₂ ' + (st.cprOn ? '14' : '—') + ' mmHg.' :
      'Pulse present: ' + now(st) + '. Unresponsive (sedated after ROSC), pupils equal, no bleeding from IV sites.';
    return 'Reassessed: ' + now(st) + ', RR ' + Math.round(st.rr) + ', CVP ' + Math.round(st.cvp) + ', UO ' + st.uo + ' mL/h. ' +
      (st.relieved ? 'Breathing easier, JVD less, warm hands.' : st.crashed ? '<b>JVD, cool mottled knees, drowsy</b>; lungs clear.' : 'Anxious, lungs clear, right calf swollen and tender.');
  }
  var WRONG_A = {
    ddimer: 'PE is <b>likely</b> (Wells > 4): a D-dimer can\'t rule it out. Go straight to CTPA.',
    ctpa: function (st) { return st.hep ? 'Almost: first finish what is being asked.' : 'High suspicion and no bleeding risk: <b>start heparin first</b>; waiting for the CT result delays treatment and lets the clot grow.'; },
    vq: 'Her kidneys are fine and she has no contrast allergy or pregnancy: CTPA is faster, available now, and shows the RV.',
    fluid2: 'With a dilated RV a big bolus bows the septum into the LV and the output falls. At most ≤ 500 mL, only if the CVP is low.',
    intubate: 'Induction and positive pressure can collapse a failing RV into arrest. Oxygen by high-flow first; intubate only if unavoidable, with a pressor running.',
    lysis: function (st) { return st.screened ? '<b>Hip replacement 3 days ago</b> = major surgery &lt; 3 weeks: absolute in ESC 2019 (relative in some US lists). 3 days after a joint replacement the bleeding risk (joint and wound) favors catheter-directed or surgical therapy.' : 'Never before the contraindication screen.'; },
    filter: 'An IVC filter is only for patients who <b>cannot</b> be anticoagulated. She can: the filter would not treat this PE.',
    furosemide: 'The high CVP is a blocked pipe, not fluid overload: a diuretic drops preload and the BP.',
    wells: 'Already scored: PE likely.',
    icu: 'She needs monitoring, but first the step being asked.',
    dobu: 'Possibly later for a low cardiac index, but first the MAP: norepinephrine.'
  };
  var STEPS_A = [
    { id: 'o2', label: 'O₂ + call', all: ['o2', 'call'], ok: ['assess'],
      cue: function (st) { return '67-year-old woman, day 3 after a right hip replacement; 2 enoxaparin doses missed. Sudden dyspnea and sharp right chest pain on the commode. ' + now(st) + ' on 4 L, RR ' + Math.round(st.rr) + ', lungs clear, anxious.'; },
      why: { o2: 'O₂ up (high-flow or non-rebreather) to SpO₂ ≥ 90%.', call: 'Rapid response / provider now: sudden hypoxemia after surgery is an emergency.' },
      okWhy: { assess: function (st) { return reassess(st); } } },
    { id: 'wells', label: 'How likely?', accept: ['wells'], ok: ['assess', 'labs'],
      cue: function (st) { return 'Provider at the bedside. ' + now(st) + '. Right calf 4 cm bigger than the left, blood-streaked sputum.'; },
      ask: 'Before any test, what do you work out?',
      why: 'Wells: DVT signs 3 + PE most likely 3 + HR > 100 1.5 + surgery 1.5 + hemoptysis 1 = <b>10: PE likely</b>.',
      okWhy: { labs: 'Labs sent: CBC, coags, creatinine, type and screen, troponin, BNP, lactate.' } },
    { id: 'hep', label: 'Anticoagulate', accept: ['heparin'], ok: ['labs', 'assess'],
      cue: function (st) { return 'PE likely. Platelets 220, creatinine 0.8, no active bleeding; hip wound dry. CT can take her in 40 min. ' + now(st) + '.'; },
      ask: 'What now, before the scan?',
      why: '<b>Heparin before imaging</b>: high probability and low bleeding risk. UFH 80 units/kg bolus (≈ 6,200 units) + 18 units/kg/h, because reperfusion may be needed. Restarting her enoxaparin prophylaxis is not enough.',
      okWhy: { labs: 'Labs sent: baseline aPTT, platelets and creatinine before heparin.' } },
    { id: 'ct', label: 'Confirm', accept: ['ctpa'], ok: ['assess'],
      cue: function (st) { return 'On a heparin infusion. ' + now(st) + '. Stable enough to travel with a monitor.'; },
      ask: 'How do you confirm?',
      why: 'CTPA: bilateral lobar and right main PA clots, <b>RV:LV ratio 1.3</b>. Monitored transport with the nurse.' },
    { id: 'strat', label: 'Risk class', all: ['echo', 'trop'], ok: ['assess'],
      cue: function (st) { return 'PE confirmed. ' + now(st) + ', sPESI 2 (HR ≥ 110, SaO₂ < 90%).'; },
      ask: 'BP is holding. What sets her risk class?',
      why: { echo: 'Echo: <b>dilated RV</b>, McConnell sign, flattened septum, no clot in transit.', trop: 'Troponin ↑ and BNP ↑: the RV is injured and stretched. With RV dysfunction = <b>intermediate-high risk</b>.' } },
    { id: 'icu', label: 'Watch closely', all: ['icu', 'pert'], ok: ['assess'],
      cue: function (st) { return 'Intermediate-high risk PE ("submassive"). ' + now(st) + '.'; },
      ask: 'No routine full-dose lysis. What now?',
      why: { icu: 'ICU: continuous BP (arterial line), HR, SpO₂, shock index, lactate, UO. Rescue therapy ready.', pert: 'PERT notified: plan for rescue reperfusion if she decompensates.' } },
    { id: 'map', label: 'Hold the MAP', accept: ['norepi'], ok: ['assess', 'fluid250'],
      cue: function (st) { return '1 h later: she faints. ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', knees mottled.'; },
      ask: 'Now high risk. MAP is low: what first?',
      why: 'Norepinephrine: raises MAP and RV coronary perfusion. With a dilated RV and CVP 18, a big bolus would worsen the septal shift.',
      okWhy: { fluid250: 'A small cautious bolus is acceptable, but it won\'t fix this: start the pressor.' } },
    { id: 'screen', label: 'Lysis screen', accept: ['screen'], ok: ['assess'],
      cue: function (st) { return 'On norepinephrine: ' + now(st) + '. PERT: high-risk PE, reperfuse now.'; },
      why: 'Screen: <b>right hip replacement 3 days ago = major surgery &lt; 3 weeks</b>: absolute in ESC 2019 (relative in some US lists). 3 days after a joint replacement the bleeding risk favors catheter or surgical therapy.' },
    { id: 'rep', label: 'Reperfuse', accept: ['cdt'], ok: ['assess'],
      cue: function (st) { return 'No systemic lysis. ' + now(st) + '. Cath lab ready in 20 min.'; },
      ask: 'Which reperfusion?',
      why: '<b>Catheter-directed mechanical thrombectomy</b>: clot aspirated from both PAs without a systemic lytic. Surgical embolectomy is the alternative; VA-ECMO if she arrests.' },
    { id: 'after', label: 'Watch for harm', all: ['bleed', 'aptt'],
      cue: function (st) { return 'Back from the cath lab: ' + now(st) + '. Right jugular access, heparin restarted.'; },
      ask: 'What do you monitor now?',
      why: { bleed: 'Access site, hip wound, neuro checks; Hgb (aspiration loses blood).', aptt: 'aPTT / anti-Xa per nomogram q6 h; platelets every 2–3 days (HIT).' } }
  ];
  var WRONG_B = {
    defib: 'PEA is <b>not shockable</b>: CPR and epinephrine.',
    lysisArr: function (st) { return st.cprN ? 'Yes soon, but first epinephrine as early as possible in a non-shockable arrest.' : 'Start compressions first: no one gets lysis without CPR running.'; },
    stopcpr: function (st) { return st.lysed ? 'Too early: after a lytic in PE, <b>keep CPR going (60–90 min may be needed)</b> to let it work.' : 'There is a likely reversible cause (PE): treat it, don\'t stop.'; },
    epi: 'Start compressions first.',
    norepi: 'No pulse: CPR first.',
    ecpr: 'Call for it if your center has ECPR, but start CPR now.'
  };
  var STEPS_B = [
    { id: 'cpr', label: 'Compressions', accept: ['cpr'],
      cue: '58-year-old man, admitted yesterday with an intermediate-risk PE, on a heparin infusion. You find him unresponsive, not breathing normally, no carotid pulse. Monitor: organized rhythm at 118.',
      ask: 'What do you do FIRST?',
      why: 'Call a code and <b>start high-quality CPR</b> (100–120/min, 5–6 cm, full recoil). Organized rhythm without a pulse = <b>PEA</b>.' },
    { id: 'epi', label: 'Epinephrine', accept: ['epi'],
      cue: 'CPR running, pads on: PEA. IV in place.', ask: 'Which drug, as soon as possible?',
      why: 'Epinephrine 1 mg IV every 3–5 min, as early as possible in a non-shockable rhythm.' },
    { id: 'lysis', label: 'Treat the cause', accept: ['lysisArr'], ok: ['ecpr'],
      cue: 'Rhythm check: still PEA. Known PE, on heparin: the H\'s and T\'s point to thrombosis (pulmonary).',
      ask: 'What treats the cause?',
      why: '<b>Alteplase IV bolus</b> per the arrest protocol (e.g., 50 mg). AHA: thrombolysis is reasonable when PE is the confirmed cause (and may be considered when suspected), or surgical / catheter clot removal where available. Stop the heparin infusion per protocol.',
      okWhy: { ecpr: 'ECPR / ECMO team called (where available): it can bridge, but lysis is given now.' } },
    { id: 'keep', label: 'Keep going', accept: ['cpr'], ok: ['epi', 'assess'], until: function (st) { return st.rosc; },
      cue: function (st) { return st.cprAfter ? 'Lytic in. CPR cycle ' + st.cprAfter + ' after lysis: still PEA, ETCO₂ rising slowly (' + (14 + st.cprAfter * 4) + ' mmHg).' : 'Alteplase given. Rhythm check: PEA.'; },
      ask: 'Stop or continue?',
      why: function (st) { return st.rosc ? '<b>ROSC</b> after ' + st.cprAfter + ' cycles post-lysis. The lytic needs time: ERC 2025 suggests considering <b>CPR for 60–90 min</b> after giving it in suspected PE.' : 'Continue CPR with epinephrine every 3–5 min: the lytic needs time to work.'; },
      okWhy: { epi: 'Epinephrine every 3–5 min while in PEA.' } },
    { id: 'post', label: 'After ROSC', all: ['norepi', 'bleed'],
      cue: function (st) { return 'ROSC: ' + now(st) + '. Intubated during the code.'; },
      ask: 'Post-ROSC priorities?',
      why: { norepi: 'Norepinephrine to MAP ≥ 65 (RV coronary perfusion); SpO₂ 90–98%.', bleed: 'Neuro + bleeding checks: lysis + CPR = chest, airway and IV-site bleeding risk; CT head if neuro change.' } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: ['si', 'lact'], title: 'PE simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'PE simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Post-op PE → crash', sub: 'intermediate-high', bag: 'LR', start: '67-year-old woman, day 3 after hip replacement: sudden dyspnea, HR 118, BP 104/68, RR 30, SpO₂ 86% on 4 L.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>' + now(st) + ', lactate ' + st.lact.toFixed(1) + ', fluid ' + st.fluid + ' mL.</b> <b>Take-home:</b> Wells likely → heparin before the scan → CTPA → RV + troponin = intermediate-high: watch closely. Hypotension = high risk: norepinephrine, screen, and if lysis is contraindicated (recent surgery) go catheter-directed or surgical.'; } },
      { id: 'b', label: 'PE arrest (PEA)', sub: 'high risk', bag: 'NS', start: '58-year-old man with a known PE on heparin: found unresponsive, no pulse, organized rhythm on the monitor.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>ROSC after ' + st.cprAfter + ' CPR cycles post-lysis.</b> <b>Take-home:</b> PEA + known PE = CPR, epinephrine, alteplase bolus, then keep compressing (60–90 min may be needed); after ROSC: norepinephrine, neuro and bleeding checks.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Reassess: vitals, JVD, lungs, skin', short: 'reassess', icon: 'steth', kind: 'test' },
      { id: 'o2', label: 'O₂: high-flow / non-rebreather', short: 'O₂', icon: 'lungs', kind: 'test', only: ['a'], enabled: function (s) { return !s.o2; } },
      { id: 'call', label: 'Call rapid response / provider', short: 'call', icon: 'phone', kind: 'test', only: ['a'], enabled: function (s) { return !s.called; } },
      { id: 'wells', label: 'Calculate the Wells score', short: 'Wells', icon: 'calc', kind: 'test', only: ['a'], enabled: function (s) { return !s.wells; } },
      { id: 'labs', label: 'Labs: CBC, coags, troponin, lactate', short: 'labs', icon: 'flask', kind: 'test', only: ['a'] },
      { id: 'ddimer', label: 'D-dimer, wait for the result', short: 'D-dimer', icon: 'flask', kind: 'test', only: ['a'] },
      { id: 'heparin', label: 'UFH bolus + infusion', short: 'heparin', icon: 'clot', kind: 'key', only: ['a'], enabled: function (s) { return !s.hep; } },
      { id: 'ctpa', label: 'CT pulmonary angiogram', short: 'CTPA', icon: 'search', kind: 'test', only: ['a'], enabled: function (s) { return !s.ctpa; } },
      { id: 'vq', label: 'V/Q scan', short: 'V/Q', icon: 'search', kind: 'test', only: ['a'] },
      { id: 'echo', label: 'Bedside echo', short: 'echo', icon: 'heart', kind: 'test', only: ['a'], enabled: function (s) { return !s.echo; } },
      { id: 'trop', label: 'Troponin + BNP', short: 'troponin', icon: 'flask', kind: 'test', only: ['a'], enabled: function (s) { return !s.trop; } },
      { id: 'icu', label: 'ICU: arterial line, continuous monitoring', short: 'ICU', icon: 'bed', kind: 'test', only: ['a'], enabled: function (s) { return !s.icu; } },
      { id: 'pert', label: 'Notify PERT', short: 'PERT', icon: 'phone', kind: 'test', only: ['a'], enabled: function (s) { return !s.pert; } },
      { id: 'fluid250', label: 'Fluid 250 mL (cautious)', short: '250 mL', icon: 'drop', kind: 'fluid', only: ['a'] },
      { id: 'fluid2', label: 'Fluid 2 L wide open', short: '2 L', icon: 'drop', kind: 'fluid', only: ['a'] },
      { id: 'furosemide', label: 'Furosemide 40 mg IV', short: 'furosemide', icon: 'drop', kind: 'fluid', only: ['a'] },
      { id: 'norepi', label: 'Norepinephrine to MAP ≥ 65', short: 'norepinephrine', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.ne; } },
      { id: 'dobu', label: 'Dobutamine 5 mcg/kg/min', short: 'dobutamine', icon: 'heart', kind: 'blood', only: ['a'], enabled: function (s) { return !s.dobuOn; } },
      { id: 'intubate', label: 'Intubate now', short: 'intubate', icon: 'vent', kind: 'blood', only: ['a'], enabled: function (s) { return !s.intub; } },
      { id: 'screen', label: 'Lysis contraindication screen', short: 'lysis screen', icon: 'list', kind: 'test', only: ['a'], enabled: function (s) { return !s.screened; } },
      { id: 'lysis', label: 'Alteplase 100 mg over 2 h', short: 'alteplase', icon: 'bolt', kind: 'key', only: ['a'], enabled: function (s) { return !s.relieved; } },
      { id: 'cdt', label: 'Catheter-directed thrombectomy', short: 'catheter', icon: 'heart', kind: 'key', only: ['a'], enabled: function (s) { return !s.relieved; } },
      { id: 'filter', label: 'IVC filter', short: 'IVC filter', icon: 'block', kind: 'key', only: ['a'] },
      { id: 'cpr', label: 'CPR: 2-minute cycle', short: 'CPR', icon: 'hand', kind: 'key', only: ['b'] },
      { id: 'defib', label: 'Defibrillate', short: 'shock', icon: 'bolt', kind: 'blood', only: ['b'] },
      { id: 'epi', label: 'Epinephrine 1 mg IV', short: 'epinephrine', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'lysisArr', label: 'Alteplase IV bolus (arrest dose)', short: 'alteplase bolus', icon: 'bolt', kind: 'key', only: ['b'], enabled: function (s) { return !s.lysed; } },
      { id: 'ecpr', label: 'Call ECMO team (ECPR)', short: 'ECPR', icon: 'phone', kind: 'test', only: ['b'], enabled: function (s) { return !s.ecpr; } },
      { id: 'stopcpr', label: 'Stop resuscitation', short: 'stop', icon: 'x', kind: 'test', only: ['b'] },
      { id: 'bleed', label: 'Neuro + bleeding + site checks', short: 'bleeding checks', icon: 'brain', kind: 'test' },
      { id: 'aptt', label: 'aPTT / anti-Xa + platelets', short: 'aPTT', icon: 'flask', kind: 'test', only: ['a'] }
    ],
    init: function (s) {
      var st = s.id === 'a' ?
        { scn: 'a', sbp: 104, dbp: 68, hr: 118, spo2: 86, rr: 30, cvp: 12, lact: 2.1, arrest: false, rhythm: 'sinus' } :
        { scn: 'b', sbp: 60, dbp: 35, hr: 118, spo2: 70, rr: 0, cvp: 20, lact: 6.2, arrest: true, rhythm: 'pea' };
      Object.assign(st, { t: 0, o2: false, called: false, wells: false, hep: s.id === 'b', ctpa: false, echo: false, trop: false, icu: false, pert: false, ne: false, dobuOn: false,
        intub: s.id === 'b', screened: false, relieved: false, crashed: false, fluid: 0, lysed: false, cdt: false, filter: false, bleedN: 0, apttN: 0, labs: 0,
        cprN: 0, cprOn: false, cprAfter: 0, epiN: 0, rosc: false, ecpr: false, harm: false });
      settle(st);
      return st;
    },
    act: function (st, id) {
      var a = st.scn === 'a', msg = '', sev = 'info';
      var T = { assess: 2, o2: 2, call: 3, wells: 2, labs: 10, ddimer: 45, heparin: 5, ctpa: 40, vq: 90, echo: 10, trop: 30, icu: 20, pert: 5, fluid250: 10, fluid2: 30, furosemide: 10, norepi: 8, dobu: 8, intubate: 15, screen: 5, lysis: 120, cdt: 60, filter: 45, cpr: 2, defib: 1, epi: 1, lysisArr: 1, ecpr: 1, stopcpr: 1, bleed: 5, aptt: 10 };
      st.t += T[id] || 2;
      if (st.arrest && ['cpr', 'defib', 'epi', 'lysisArr', 'ecpr', 'stopcpr', 'assess'].indexOf(id) < 0) return { text: 'No pulse: <b>CPR first</b>.', sev: 'critical' };
      if (id === 'assess') { msg = reassess(st); sev = st.arrest || st.crashed && !st.relieved ? 'critical' : 'info'; }
      else if (id === 'o2') { st.o2 = true; add(st, { spo2: 6 }); msg = 'Non-rebreather 15 L: SpO₂ ' + Math.round(st.spo2) + '%. A little better: the problem is flow, not air.'; sev = 'normal'; }
      else if (id === 'call') { st.called = true; msg = 'Rapid response team and provider at the bedside in 3 min.'; sev = 'normal'; }
      else if (id === 'wells') { st.wells = true; msg = 'Wells = 10: <b>PE likely</b>.'; sev = 'severe'; }
      else if (id === 'labs') { st.labs += 1; msg = 'Platelets 220, aPTT 30 s, creatinine 0.8, Hgb 10.9, lactate ' + st.lact.toFixed(1) + '.'; }
      else if (id === 'ddimer') { msg = 'D-dimer 4,800 µg/L after 45 min: positive, as expected after surgery. It changed nothing.'; sev = 'moderate'; }
      else if (id === 'heparin') { st.hep = true; msg = 'UFH 6,200 units IV bolus, then 1,400 units/h; aPTT in 6 h.'; sev = 'normal'; }
      else if (id === 'ctpa') { st.ctpa = true; msg = 'CTPA: clots in the right main and left lower lobe PAs; RV:LV 1.3.'; sev = 'severe'; }
      else if (id === 'vq') { msg = 'V/Q scan after 90 min: high probability. Slower, and it doesn\'t show the RV.'; sev = 'moderate'; }
      else if (id === 'echo') { st.echo = true; msg = 'Echo: dilated RV, McConnell sign, D-shaped septum.'; sev = 'severe'; }
      else if (id === 'trop') { st.trop = true; msg = 'Troponin ↑ (3× upper limit), NT-proBNP ↑.'; sev = 'severe'; }
      else if (id === 'icu') { st.icu = true; msg = 'Moved to ICU: arterial line, continuous monitoring.'; sev = 'normal'; }
      else if (id === 'pert') { st.pert = true; msg = 'PERT aware: rescue plan ready if she decompensates.'; sev = 'normal'; }
      else if (id === 'fluid250') { st.fluid += 250; add(st, st.crashed && !st.relieved ? { sbp: 2, cvp: 1 } : { sbp: 1, cvp: 1 }); msg = '+250 mL: ' + now(st) + ', CVP ' + Math.round(st.cvp) + '. Small gain at best.'; sev = 'moderate'; }
      else if (id === 'fluid2') { st.fluid += 2000; st.harm = true; add(st, { sbp: -10, dbp: -6, cvp: 6, spo2: -3, hr: 6 }); msg = '+2 L: CVP ' + Math.round(st.cvp) + ', ' + now(st) + '. The RV over-stretched: output fell.'; sev = 'critical'; }
      else if (id === 'furosemide') { st.harm = true; add(st, { sbp: -12, dbp: -8, cvp: -3 }); msg = 'Furosemide: ' + now(st) + '. Preload fell.'; sev = 'critical'; }
      else if (id === 'norepi') { st.ne = true; add(st, { sbp: 22, dbp: 14, hr: 2 }); msg = 'Norepinephrine titrated: ' + now(st) + '.'; sev = MAPst(st) >= 65 ? 'normal' : 'moderate'; }
      else if (id === 'dobu') { st.dobuOn = true; add(st, { hr: 6, sbp: -2, dbp: -4 }); msg = 'Dobutamine: HR ' + Math.round(st.hr) + ', ' + now(st) + '.'; sev = 'moderate'; }
      else if (id === 'intubate') { st.intub = true; st.harm = true; add(st, { sbp: -28, dbp: -18, hr: 8 }); setv(st, { spo2: 90 }); msg = 'Induction + positive pressure: ' + now(st) + '. Near-arrest: push-dose pressor, pads on.'; sev = 'critical'; }
      else if (id === 'screen') { st.screened = true; msg = 'Screen: <b>hip replacement 3 days ago</b> (major surgery &lt; 3 weeks): absolute in ESC 2019, relative in some US lists. The bleeding risk favors catheter or surgical therapy.'; sev = 'severe'; }
      else if (id === 'lysis') {
        st.lysed = true; st.relieved = true; st.harm = true; setv(st, { sbp: 108, dbp: 64, hr: 108, spo2: 92, cvp: 11 });
        msg = 'Alteplase 100 mg over 2 h: BP better, but the <b>hip wound is filling with blood</b>, Hgb 10.9 → 7.8. Recent major surgery was a contraindication.'; sev = 'critical';
      } else if (id === 'cdt') {
        st.cdt = true; st.relieved = true; setv(st, { sbp: 112, dbp: 70, hr: 104, spo2: 93, cvp: 10, rr: 24 }); if (st.ne) add(st, { sbp: 6, dbp: 2 });
        msg = 'Mechanical thrombectomy: clot aspirated from both PAs; mean PA pressure 38 → 24. ' + now(st) + '. Norepinephrine weaning.'; sev = 'normal';
      } else if (id === 'filter') { st.filter = true; msg = 'IVC filter placed: catches new leg clots, but this PE is unchanged: ' + now(st) + '.'; sev = 'severe'; }
      else if (id === 'cpr') {
        if (!st.arrest) return { text: 'There is a pulse: no CPR.', sev: 'moderate' };
        st.cprN += 1; st.cprOn = true;
        if (st.lysed) { st.cprAfter += 1; if (st.cprAfter >= 3) { st.arrest = false; st.rosc = true; setv(st, { rhythm: 'sinus', hr: 116, sbp: 84, dbp: 52, spo2: 91, rr: 16, cvp: 16 }); msg = 'CPR cycle ' + st.cprAfter + ' after lysis → pulse check: <b>ROSC</b>. ' + now(st) + '.'; sev = 'normal'; } else { msg = 'CPR 2 min (cycle ' + st.cprAfter + ' after lysis): still PEA; ETCO₂ ' + (14 + st.cprAfter * 4) + ' mmHg.'; sev = 'severe'; } }
        else { msg = 'High-quality CPR 2 min: still PEA. ETCO₂ 14 mmHg.'; sev = 'severe'; }
      } else if (id === 'defib') { msg = 'Shock delivered into PEA: no effect. PEA is not shockable.'; sev = 'critical'; }
      else if (id === 'epi') {
        st.epiN += 1;
        if (st.arrest) { msg = 'Epinephrine 1 mg IV #' + st.epiN + ' (q3–5 min).'; sev = 'moderate'; }
        else { add(st, { sbp: 40, dbp: 20, hr: 30 }); msg = 'Epinephrine 1 mg with a pulse: ' + now(st) + '. Dangerous.'; sev = 'critical'; }
      } else if (id === 'lysisArr') { st.lysed = true; msg = 'Alteplase IV bolus given; heparin infusion paused. Continue CPR.'; sev = 'normal'; }
      else if (id === 'ecpr') { st.ecpr = true; msg = 'ECMO team paged: 40 min away. Continue CPR.'; }
      else if (id === 'stopcpr') { msg = 'Resuscitation stopped. (In free play: the run ends here; press Restart.)'; sev = 'critical'; st.stopped = true; }
      else if (id === 'bleed') {
        st.bleedN += 1;
        msg = a ? (st.lysed ? 'Hip wound tense, oozing; Hgb 7.8. Neuro intact.' : st.cdt ? 'Neck access site dry, hip wound dry, neuro intact, Hgb 10.1.' : 'No bleeding; neuro intact.') : 'Pupils equal, no bleeding from the ET tube or IV sites; CT head when stable if any neuro concern.';
        sev = a && st.lysed ? 'critical' : 'normal';
      } else if (id === 'aptt') { st.apttN += 1; msg = 'aPTT 72 s (in range), anti-Xa 0.45; platelets 210 (baseline 220).'; sev = 'normal'; }
      // the intermediate-high patient decompensates once she is in the ICU (guided), or after ~2 h untreated (free play)
      if (a && !st.crashed && !st.relieved && ((st.icu && st.pert) || st.t >= 150)) { crash(st); msg += ' <b>Then: she faints. ' + now(st) + '.</b>'; sev = 'critical'; }
      tick(st); settle(st);
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var m = MAPst(st), cold = m < 65 || st.arrest;
      var vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.rr, pleth: cold ? 0.35 : 0.8, rhythm: st.rhythm, lact: st.lact };
      var p = st.arrest ? { pallor: 0.95, cyan: 0.8, mental: 4, sweat: 0.2, neck: 0.8, urine: 0.2, conc: 0.6, airway: 'ett' } :
        { pallor: cold ? 0.6 : 0.25, mottle: cold ? 0.25 : 0, sweat: cold ? 0.8 : 0.5, cyan: st.spo2 < 88 ? 0.4 : 0, mental: st.mental, neck: st.cvp > 14 ? 0.9 : st.cvp > 9 ? 0.45 : 0.1,
          rr: st.rr, airway: st.intub ? 'ett' : st.o2 ? 'hfnc' : 'nc', urine: Math.min(0.9, 0.15 + st.uo / 200), conc: st.uo > 30 ? 0.3 : 0.7 };
      var alerts = [];
      if (st.arrest) alerts.push({ sev: 'critical', text: '<b>PEA:</b> CPR, epinephrine q3–5 min, treat the cause (PE: thrombolysis).' });
      if (!st.arrest && m < 65) alerts.push({ sev: 'critical', text: 'MAP ' + m + ' &lt; 65: <b>high-risk PE</b>. Norepinephrine; reperfusion.' });
      if (!st.arrest && st.spo2 < 90) alerts.push({ sev: 'severe', text: 'SpO₂ ' + Math.round(st.spo2) + '%: more O₂.' });
      if (st.scn === 'a' && st.wells && !st.hep) alerts.push({ sev: 'severe', text: 'PE likely: <b>anticoagulate</b> unless bleeding risk is high.' });
      if (st.fluid > 500) alerts.push({ sev: 'severe', text: st.fluid + ' mL given with a dilated RV: stop fluids.' });
      if (st.lysed && st.scn === 'a') alerts.push({ sev: 'critical', text: 'Lysis after recent surgery: bleeding. Stop, notify, transfuse per protocol.' });
      if (st.rosc) alerts.push({ sev: 'normal', text: 'ROSC: MAP ≥ 65, SpO₂ 90–98%, neuro + bleeding checks.' });
      if (st.relieved && m >= 65) alerts.push({ sev: 'normal', text: 'Reperfused: RV unloading. Trend lactate, UO, bleeding.' });
      return {
        vitals: vt, patient: p, alerts: alerts,
        labs: [
          { label: 'Lactate', value: st.lact.toFixed(1), dir: 'high', sev: st.lact >= 4 ? 'critical' : st.lact >= 2 ? 'severe' : 'normal' },
          { label: 'CVP', value: Math.round(st.cvp) + ' mmHg', dir: 'high', sev: st.cvp > 15 ? 'critical' : st.cvp > 9 ? 'moderate' : 'normal' },
          { label: 'Heparin', value: st.hep ? 'running' : 'not started', sev: st.hep ? 'normal' : 'moderate' },
          { label: 'Clot', value: st.relieved || st.rosc ? 'reperfused' : 'in place', sev: st.relieved || st.rosc ? 'normal' : 'critical' }
        ],
        totals: [{ label: 'elapsed', value: st.t + ' min' }, { label: 'fluid', value: st.fluid + ' mL' }].concat(st.scn === 'b' ? [{ label: 'CPR after lysis', value: st.cprAfter + ' cycles' }] : [])
      };
    },
    checks: [
      { label: 'Perfusing rhythm', hint: function (vv, st) { return st.arrest ? 'PEA: CPR' : 'Pulse present'; }, test: function (vv, st) { return st.scn === 'b' ? !st.arrest : null; } },
      { label: 'MAP ≥ 65', hint: 'Norepinephrine, not big fluids', test: function (vv, st) { return st.arrest ? false : kit().map(vv) >= 65; } },
      { label: 'SpO₂ ≥ 90%', hint: 'High-flow O₂; avoid intubation', test: function (vv, st) { return st.arrest ? false : vv.spo2 >= 90; } },
      { label: 'Anticoagulated', hint: function (vv, st) { return st.hep ? 'Heparin running' : 'Heparin before imaging if PE likely'; }, test: function (vv, st) { return st.hep ? true : st.wells ? false : null; } },
      { label: 'Clot treated', hint: function (vv, st) { return st.scn === 'a' ? 'High risk: reperfuse (screen first)' : 'Lysis + CPR'; }, test: function (vv, st) { return st.relieved || st.rosc ? true : st.crashed || st.arrest ? false : null; } },
      { label: 'No harm from fluid / intubation / lysis', hint: 'Fluid ≤ 500 mL; no lysis after recent surgery', test: function (vv, st) { return st.harm ? false : null; } }
    ]
  };

  /* ---------- 10) quiz (15) ---------- */
  D.quiz = [
    { tag: 'Recognize', plan: [TP.pe, TP.prior],
      q: 'A patient is 2 days after a knee replacement. The patient suddenly becomes short of breath and anxious. HR 122, RR 32, SpO₂ 87% on 2 L, lungs clear. What should the nurse suspect FIRST?',
      options: ['Pulmonary embolism', 'Atelectasis from shallow breathing', 'Opioid-induced respiratory depression', 'Fluid overload from intraoperative fluids'], answer: 0,
      why: 'Sudden dyspnea, tachycardia and hypoxemia with clear lungs after orthopedic surgery = PE until proven otherwise. Opioids cause a LOW RR; fluid overload gives crackles; atelectasis develops gradually with diminished bases and usually milder hypoxemia.' },
    { tag: 'ABG', plan: [TP.pe, TP.arf],
      q: 'Which arterial blood gas is MOST typical of an acute, non-massive pulmonary embolism?',
      options: ['pH 7.30, PaCO₂ 55, PaO₂ 58', 'pH 7.48, PaCO₂ 30, PaO₂ 60', 'pH 7.32, PaCO₂ 38, HCO₃⁻ 18', 'pH 7.40, PaCO₂ 40, PaO₂ 95'], answer: 1,
      why: 'Hyperventilation lowers the PaCO₂ (respiratory alkalosis) and V/Q mismatch lowers the PaO₂. A rising PaCO₂ suggests fatigue or a huge dead space; a normal gas does not exclude PE.' },
    { tag: 'Wells', plan: [TP.pe, TP.prior],
      q: 'A patient\'s Wells score is 7. Which is the MOST appropriate next diagnostic step?',
      options: ['D-dimer level', 'Apply the PERC rule', 'Chest x-ray, then reassess', 'CT pulmonary angiogram'], answer: 3,
      why: 'Wells > 4 = PE likely: go straight to imaging (CTPA). D-dimer and PERC are only for patients with low or unlikely pre-test probability; a negative D-dimer cannot safely exclude PE when it is likely.' },
    { tag: 'D-dimer', plan: [TP.pe],
      q: 'A 74-year-old with PE "unlikely" by Wells has a D-dimer of 650 µg/L FEU. Using the age-adjusted cut-off, what does this mean?',
      options: ['Positive: order a CTPA', 'Negative: PE is excluded', 'Indeterminate: repeat it in 6 hours', 'Positive: start heparin and skip imaging'], answer: 1,
      why: 'Over age 50 the cut-off is age × 10 = 740 µg/L. 650 is below it: PE is excluded without CT. Age adjustment avoids many unnecessary scans in older adults.' },
    { tag: 'Imaging choice', plan: [TP.pe],
      q: 'A patient with suspected PE has an estimated GFR of 18 mL/min and a normal chest x-ray. Which test is preferred?',
      options: ['CT pulmonary angiogram with contrast', 'Repeat the D-dimer', 'Ventilation/perfusion (V/Q) scan', 'Transesophageal echocardiogram'], answer: 2,
      why: 'Severe kidney injury (or contrast allergy, or pregnancy) favors a V/Q scan, which needs no iodinated contrast and is most reliable when the chest x-ray is normal.' },
    { tag: 'ECG', plan: [TP.pe],
      q: 'Which ECG finding is MOST common in acute pulmonary embolism?',
      options: ['S1Q3T3 pattern', 'New right bundle branch block', 'ST elevation in V1–V4', 'Sinus tachycardia'], answer: 3,
      why: 'Sinus tachycardia is the most frequent finding. S1Q3T3, new RBBB and T-wave inversion in V1–V4 reflect RV strain but are less common; ST elevation suggests another diagnosis.' },
    { type: 'monitor', tag: 'Risk class', plan: [TP.pe, TP.hemo], vitals: { hr: 116, sbp: 108, dbp: 70, spo2: 91, rr: 26 },
      q: 'CTPA confirms PE. Echo shows a dilated RV and the troponin is elevated. The monitor is shown. What is this patient\'s risk class?',
      options: ['Low risk', 'Intermediate-low risk', 'Intermediate-high risk', 'High risk: hemodynamic instability'], answer: 2,
      why: 'Normotensive with BOTH RV dysfunction and a raised troponin = intermediate-high ("submassive"). Anticoagulate, monitor closely, and be ready for rescue reperfusion. High risk requires hemodynamic instability.' },
    { tag: 'Hypotension', plan: [TP.pe, TP.shock, TP.emerg],
      q: 'A patient with a large PE becomes hypotensive: BP 78/50, CVP 19, JVD, lungs clear. Which intervention should the nurse anticipate FIRST to support the blood pressure?',
      options: ['Rapid infusion of 2 L of crystalloid', 'Furosemide 40 mg IV', 'Nitroglycerin infusion', 'Norepinephrine infusion'], answer: 3,
      why: 'The RV is already over-distended (CVP 19): large boluses bow the septum into the LV and lower output. Norepinephrine raises MAP and RV coronary perfusion. Diuretics and nitrates drop preload and BP.' },
    { tag: 'Anticoagulation', plan: [TP.pe, TP.meds],
      q: 'A patient with a Wells score of 9 is waiting 1 hour for a CTPA. Platelets and coagulation tests are normal and there is no bleeding. What should the nurse anticipate?',
      options: ['Start anticoagulation now, before the scan', 'Hold anticoagulation until the CT is read', 'Give aspirin 325 mg and wait for imaging', 'Place an IVC filter before the scan'], answer: 0,
      why: 'With high clinical probability and low bleeding risk, anticoagulation starts while diagnostic testing is underway. Delay lets the clot propagate; aspirin is not treatment; filters are only for patients who cannot be anticoagulated.' },
    { type: 'sata', tag: 'Lysis', plan: [TP.pe, TP.mBleed],
      q: 'A patient with high-risk PE may receive alteplase. Which findings are ABSOLUTE contraindications to systemic thrombolysis? Select all that apply.',
      options: ['Ischemic stroke 2 months ago', 'Known brain tumor', 'Age 78', 'Hemorrhagic stroke 6 years ago', 'Taking warfarin with INR 2.2'], answer: [0, 1, 3],
      why: 'Absolute: any prior hemorrhagic stroke, recent ischemic stroke (3 months; 6 months on the ESC list), CNS neoplasm, active bleeding, bleeding disorder. Major surgery or trauma within 3 weeks is absolute on the ESC 2019 list and relative on some US lists. Oral anticoagulation is relative; age alone is not a contraindication.' },
    { tag: 'During lysis', plan: [TP.pe, TP.meds, TP.emerg],
      q: 'One hour into an alteplase infusion for PE, the patient reports a sudden severe headache and becomes confused. What is the nurse\'s FIRST action?',
      options: ['Give acetaminophen and recheck in 30 minutes', 'Slow the infusion to half the rate', 'Stop the alteplase infusion', 'Restart the heparin infusion'], answer: 2,
      why: 'Sudden headache or neurologic change during lysis = intracranial hemorrhage until proven otherwise: stop the infusion, notify the provider, and prepare for an emergent head CT.' },
    { tag: 'HIT', plan: [TP.coag, TP.meds],
      q: 'On day 6 of a heparin infusion for PE, platelets fall from 240,000 to 98,000/mm³ and the left arm is swollen. What should the nurse do?',
      options: ['Continue the heparin infusion and recheck the platelet count tomorrow morning', 'Stop all heparin, including flushes, and notify the provider', 'Switch to enoxaparin', 'Transfuse platelets'], answer: 1,
      why: 'A fall of more than 50% after day 5 with a new clot suggests heparin-induced thrombocytopenia. Stop ALL heparin (LMWH cross-reacts) and expect a non-heparin anticoagulant such as argatroban. Platelet transfusion is generally avoided.' },
    { tag: 'Intubation', plan: [TP.pe, TP.arf],
      q: 'A patient with massive PE is tiring, SpO₂ 86% on high-flow oxygen. The team plans intubation. Why does the nurse prepare a vasopressor first?',
      options: ['Positive pressure and induction drugs can cause RV collapse and arrest', 'Sedatives raise the risk of a hypertensive crisis', 'Intubation worsens the pulmonary clot burden', 'The vasopressor prevents aspiration during induction'], answer: 0,
      why: 'Induction agents lower vascular tone, and positive pressure raises RV afterload and cuts venous return. A failing RV may arrest. Norepinephrine running and push-dose pressors ready reduce this risk.' },
    { tag: 'Air embolism', plan: [TP.emerg, TP.prior],
      q: 'While a central venous catheter is removed, the patient gasps, becomes hypotensive and confused. After occluding the site, how should the nurse position the patient?',
      options: ['High Fowler\'s with the legs dangling over the bedside', 'Left side down with the head lowered', 'Right side down, flat', 'Prone with the head raised'], answer: 1,
      why: 'Suspected venous air embolism: left lateral decubitus and Trendelenburg keep air in the right atrium apex away from the RV outflow. Give 100% oxygen and call for help.' },
    { tag: 'Fat embolism', plan: [TP.fx, TP.prior],
      q: 'A patient 36 hours after a femur fracture develops hypoxemia, new confusion and a petechial rash over the chest. Which condition is MOST likely?',
      options: ['Fat embolism syndrome', 'Thrombotic pulmonary embolism', 'Sepsis from a wound infection', 'Delirium from opioids'], answer: 0,
      why: 'The triad of hypoxemia, neurologic change and petechiae 24–72 h after a long-bone fracture points to fat embolism. Care is supportive; early fracture fixation helps prevent it.' }
  ];

  /* ---------- 11) references ---------- */
  D.refs = {
    list: [
      'Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J. 2020;41(4):543-603.',
      'Creager MA, Barnes GD, Giri J, et al. 2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN guideline for the evaluation and management of acute pulmonary embolism in adults: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2026;153(12):e977-e1051.',
      'Stevens SM, Woller SC, Baumann Kreuziger L, et al. Antithrombotic therapy for VTE disease: second update of the CHEST guideline and expert panel report. Chest. 2021;160(6):e545-e608.',
      'Ortel TL, Neumann I, Ageno W, et al. American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism. Blood Adv. 2020;4(19):4693-4738.',
      'Giri J, Sista AK, Weinberg I, et al. Interventional therapies for acute pulmonary embolism: current status and principles for the development of novel evidence: a scientific statement from the American Heart Association. Circulation. 2019;140(20):e774-e801.',
      'Cao D, Arens AM, Chow SL, et al. Part 10: adult and pediatric special circumstances of resuscitation: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(16 suppl 2):S578-S672. doi:10.1161/CIR.0000000000001380',
      'Lott C, Truhlář A, et al. European Resuscitation Council Guidelines 2025: special circumstances in resuscitation. Resuscitation. 2025;215(suppl 1):110753. doi:10.1016/j.resuscitation.2025.110753',
      'Wells PS, Anderson DR, Rodger M, et al. Derivation of a simple clinical model to categorize patients probability of pulmonary embolism: increasing the models utility with the SimpliRED D-dimer. Thromb Haemost. 2000;83(3):416-420.',
      'Kline JA, Courtney DM, Kabrhel C, et al. Prospective multicenter evaluation of the pulmonary embolism rule-out criteria. J Thromb Haemost. 2008;6(5):772-780.',
      'Righini M, Van Es J, Den Exter PL, et al. Age-adjusted D-dimer cutoff levels to rule out pulmonary embolism: the ADJUST-PE study. JAMA. 2014;311(11):1117-1124.',
      'Jiménez D, Aujesky D, Moores L, et al. Simplification of the pulmonary embolism severity index for prognostication in patients with acute symptomatic pulmonary embolism. Arch Intern Med. 2010;170(15):1383-1389.',
      'Meyer G, Vicaut E, Danays T, et al. Fibrinolysis for patients with intermediate-risk pulmonary embolism. N Engl J Med. 2014;370(15):1402-1411.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Risk classes follow the 2019 ESC guideline; the 2026 AHA/ACC guideline (clinical categories A–E; LMWH preferred over UFH when parenteral anticoagulation is needed and no reperfusion is planned) is mapped approximately. Arrest care: 2025 AHA guidelines, Part 10 (thrombolysis for PE-related arrest) and the ERC 2025 suggestion to consider CPR for 60–90 min after a lytic. Heparin during alteplase: the US label restarts heparin when the aPTT is ≤ 2× normal; ESC 2019 allows continuing UFH. Doses are typical adult teaching values; verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
