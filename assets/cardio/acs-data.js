/*
 * Acute coronary syndrome — page data for ShockUI + CardioUI (formats: notes at the top of assets/shock/shock.js
 * and assets/cardio/cardio.js). Fields marked "html" there may contain simple inline HTML.
 * Clinical source of truth: 2025 ACC/AHA/ACEP/NAEMSP/SCAI ACS guideline (Rao SV, et al.), Fourth Universal Definition of
 * MI (2018), 2013 ACCF/AHA STEMI guideline (fibrinolytic and nitrate contraindication tables, still referenced),
 * 2020 AHA CPR & ECC guidelines (+ 2025 update), and the CCRN Exam Handbook bibliography (Hartjes 2023; Perpetua &
 * Keegan 2021; Jacobson 2021; Johnson 2023). Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from
 * the CCRN Exam Handbook (Direct Care), Nov 2026, Adult CCRN Test Plan. Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '1. Acute coronary syndrome' }],
    end: 'Done with acute coronary syndrome?',
    endLinks: [{ label: 'Related: Cardiac catheterization (after PCI)', href: 'cardiac-catheterization.html', icon: 'vessel' },
      { label: 'Related: Conduction defects (LBBB, bundle branch blocks)', href: 'conduction-defects.html', icon: 'ecg' },
      { label: 'Related: Structural heart defects (papillary muscle rupture, VSR, murmurs)', href: 'structural-heart-defects.html', icon: 'heart' },
      { label: 'Related: Cardiac infection and inflammation (pericarditis vs STEMI)', href: 'cardiac-infection-inflammation.html', icon: 'heart' },
      { label: 'Skill: Heart assessment (new murmur, S4, pericardial rub)', href: 'heart-assessment.html', icon: 'steth' },
      { label: 'Skill: EKG for nurses (ST elevation, never-miss rhythms)', href: 'ekg.html', icon: 'ecg' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Acute Coronary Syndrome',
    lead: 'A clot in a coronary artery: ↓ O₂ supply → ischemia → injury → infarction. Time is muscle.',
    eyebrow: 'CCRN test plan · Cardiovascular 1',
    format: { type: 'full', min: 60 },
    hero: ['#0b2545', '#13427a', '#d32f2f'],
    chips: ['12-lead ≤ 10 min', 'FMC/door-to-device ≤ 90 min', 'Door-to-needle ≤ 30 min', 'Aspirin chewed', 'O₂ only if SpO₂ < 90%'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: inside a heart attack', sub: '3D, narrated: plaque → clot → ischemia → cath lab.', components: ['journey'] },
      { id: 'spectrum', nav: 'ACS spectrum', title: 'The ACS spectrum', sub: 'UA + NSTEMI = NSTE-ACS. Tap to compare.', components: ['spectrum'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Pick a stage. Tap the numbered chips to assess.', components: ['bedside'] },
      { id: 'ecg', nav: '12-lead ECG', title: '12-lead ECG explorer', sub: 'Tap a territory: leads, culprit artery, what to watch for.', components: ['ecg12'] },
      { id: 'inside', nav: 'Inside the heart', title: 'Inside the heart', sub: 'Step through the clot. Drag the time. Balance the scale.', components: ['ischemia', 'balance', 'troponin'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: time goals and meds', sub: 'Tap the timeline, step through care, flip the cards, play the lytic game.', components: ['timeline', 'steps', 'meds', 'contra'] },
      { id: 'complications', nav: 'Complications', title: 'Complications', sub: 'Tap a number or a card. Filter by time.', components: ['complications'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? STEMI simulator', sub: 'Two STEMI patients. Every choice changes the monitor.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-acs.html?embed=1',
    href: 'journey-acs.html',
    title: '3D animation: inside a heart attack',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    acs: 'Acute coronary syndrome',
    cath: 'Cardiac/vascular catheterization',
    cs: 'Cardiogenic shock',
    dys: 'Dysrhythmias',
    tamp: 'Cardiac tamponade',
    struct: 'Structural heart defects (acquired and congenital, including valvular disease)',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    mCath: 'cardiac catheterization', mEndo: 'endovascular procedures', mMcs: 'mechanical circulatory support devices',
    mPeri: 'pericardiocentesis', mPace: 'temporary pacing',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    pain: 'Conduct pain assessments',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['1. ' + TP.acs, '5. ' + TP.tamp, '7. ' + TP.cath, '8. ' + TP.cs, '10. ' + TP.dys, '14. ' + TP.struct] },
      { label: 'Nursing actions', icon: 'check', items: [TP.rhythm, TP.hemo, TP.early] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mCath, TP.mEndo, TP.mMcs, TP.mPeri, TP.mPace] },
      { label: 'General', icon: 'star', items: [TP.emerg, TP.pain, TP.meds] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Cardiovascular is 13% of the exam.'
  };

  /* ---------- 2) ACS spectrum ---------- */
  D.spectrum = {
    compareLabel: 'Compare all',
    rows: [{ key: 'vessel', label: 'Vessel' }, { key: 'trop', label: 'Troponin' }, { key: 'ecg', label: '12-lead ECG' }, { key: 'damage', label: 'Muscle' }, { key: 'tx', label: 'Treatment' }],
    items: [
      { id: 'ua', label: 'Unstable angina', short: 'UA', sub: 'partial · trop −', sev: 'moderate', occl: 0.65, damage: 'none', trop: 'neg',
        ecg: { st: -1.5, t: -1.5 }, ecgLabel: 'ST↓ / T↓ (or normal)',
        rows: { vessel: 'Partial occlusion (non-occlusive thrombus)', trop: '<b>Normal</b>: no necrosis', ecg: 'ST depression, T inversion, or normal', damage: 'Ischemia, no necrosis', tx: 'Antithrombotics; invasive strategy timed by risk' } },
      { id: 'nstemi', label: 'NSTEMI', short: 'NSTEMI', sub: 'partial · trop +', sev: 'severe', occl: 0.82, damage: 'sub', trop: 'pos',
        ecg: { st: -1.5, t: -1.5 }, ecgLabel: 'ST↓ / T↓ (or normal)',
        rows: { vessel: 'Partial (or brief total) occlusion', trop: '<b>Rises</b> above the 99th percentile', ecg: 'ST depression, T inversion, or normal: <b>no</b> ST↑', damage: 'Subendocardial necrosis', tx: 'Antithrombotics; cath <b>immediately</b> if very high risk (shock, VT/VF, refractory pain), else &lt; 24 h if high risk' } },
      { id: 'stemi', label: 'STEMI', short: 'STEMI', sub: 'complete · trop +', sev: 'critical', occl: 1, damage: 'trans', trop: 'pos',
        ecg: { st: 3.5, t: 5 }, ecgLabel: 'ST elevation',
        rows: { vessel: '<b>Complete</b> occlusion', trop: 'Rises — do <b>not</b> wait for it', ecg: 'New ST↑ in 2 contiguous leads (or an equivalent)', damage: 'Transmural infarction', tx: '<b>Reperfuse now:</b> PCI ≤ 90 min, or lytic ≤ 30 min if PCI not timely' } }
    ],
    types: { title: 'Which kind of MI?', items: [
      { id: 't1', label: 'Type 1 MI', text: 'Plaque rupture or erosion → <b>thrombus</b>. Antithrombotics + coronary angiography.' },
      { id: 't2', label: 'Type 2 MI', text: '<b>O₂ supply–demand mismatch</b>, no acute thrombus: tachyarrhythmia, anemia, hypotension, hypoxemia, spasm. <b>Treat the cause.</b>' },
      { id: 'inj', label: 'Myocardial injury', text: 'Troponin ↑ <b>without</b> ischemia (sepsis, myocarditis, PE, CKD, contusion). Not an MI.' }
    ] }
  };

  /* ---------- 3) bedside ---------- */
  var ST_TILE = { key: 'st', label: 'ST', unit: 'mm', fmt: function (r) { return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r).toFixed(1); } };
  var PAIN_TILE = { key: 'pain', label: 'Pain', unit: '/10' };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 40, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 94, critLo: 90 },
    rr: { lo: 12, hi: 20, critLo: 8, critHi: 29 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    pp: { lo: 30, critLo: 20 },
    st: { lo: -0.9, hi: 0.9, critLo: -1.9, critHi: 1.9 },
    pain: { hi: 3, critHi: 6 },
    cvp: { lo: 2, hi: 6, critHi: 12 }, pawp: { lo: 8, hi: 12, critHi: 18 }, ci: { lo: 2.5, hi: 4.0, critLo: 2.2 }, svr: { lo: 800, hi: 1200 }
  };
  D.bedside = {
    stageTitle: 'Stage',
    infoTitle: 'what you find',
    monitorTitle: 'ICU · Bed 4',
    bagLabel: 'NS',
    mapTarget: 65,
    teaching: '<b>12-lead within 10 min.</b> Women, older adults and people with diabetes more often have <b>no classic chest pain</b>: dyspnea, fatigue, nausea, epigastric or back pain.',
    pearls: [
      { icon: 'heart', text: '<b>Inferior MI + ↓BP + JVD + clear lungs = RV infarct.</b> Get V4R. No nitrates; give fluid.' },
      { icon: 'lungs', text: '<b>Crackles + S3 + ↓BP + ↓UO = LV failure</b> → cardiogenic shock (large anterior MI).' }
    ],
    extras: ['pp', ST_TILE, PAIN_TILE, 'temp'],
    hemo: { title: 'PA catheter (if placed)', keys: ['cvp', 'pawp', 'ci', 'svr'] },
    ranges: RANGES,
    infoRows: [{ key: 'ecg', label: '12-lead' }, { key: 'trop', label: 'hs-troponin' }, { key: 'heart', label: 'Heart sounds' }, { key: 'lungs', label: 'Lungs' }, { key: 'priority', label: 'Priority' }],
    stages: [
      { id: 'onset', label: 'Chest pain onset', short: 'Onset', sub: '0–30 min', sev: 'moderate',
        vitals: { hr: 104, sbp: 156, dbp: 94, spo2: 96, rr: 22, temp: 36.9, pleth: 0.9, rhythm: 'sinus', st: 0.6, lead: 'V2', pain: 8, cvp: 6, pawp: 12, ci: 2.8, svr: 1350 },
        patient: { pallor: 0.3, sweat: 0.7, mental: 2, neck: 0, urine: 0.5, conc: 0.3 },
        info: { ecg: 'Sinus tach; hyperacute T waves', trop: 'May still be normal: repeat at 1–2 h', heart: 'S4 (stiff, ischemic LV)', lungs: 'Clear', priority: '12-lead ≤ 10 min, aspirin, monitor, IV' } },
      { id: 'stemi', label: 'Anterior STEMI evolving', short: 'STEMI', sub: 'anterior', sev: 'severe',
        vitals: { hr: 98, sbp: 142, dbp: 88, spo2: 95, rr: 22, temp: 37.0, pleth: 0.85, rhythm: 'sinus', st: 3.5, lead: 'V2', pain: 8, cvp: 7, pawp: 15, ci: 2.6, svr: 1350 },
        patient: { pallor: 0.45, sweat: 0.9, mental: 2, neck: 0, urine: 0.45, conc: 0.35 },
        info: { ecg: 'ST↑ V1–V4; reciprocal ST↓ II, III, aVF', trop: 'Rising (don\'t wait for it)', heart: 'S4', lungs: 'Clear', priority: 'Activate cath lab: FMC-to-device ≤ 90 min' } },
      { id: 'rv', label: 'Inferior STEMI + RV infarct', short: 'RV MI', sub: 'inferior', sev: 'severe',
        vitals: { hr: 52, sbp: 86, dbp: 56, spo2: 95, rr: 20, temp: 36.8, pleth: 0.6, rhythm: 'sinus', st: 3, lead: 'III', pain: 7, cvp: 16, pawp: 8, ci: 2.0, svr: 1500 },
        patient: { pallor: 0.5, sweat: 0.8, mental: 2, neck: 0.9, urine: 0.35, conc: 0.45 },
        info: { ecg: 'ST↑ II, III, aVF + ST↑ in V4R', trop: 'Rising', heart: 'Often normal; maybe right-sided S3/S4', lungs: '<b>Clear</b> (the key clue)', priority: 'Hold nitrates, NS bolus, watch for AV block' } },
      { id: 'shock', label: 'LV failure → cardiogenic shock', short: 'Shock', sub: 'LV failure', sev: 'critical',
        vitals: { hr: 122, sbp: 82, dbp: 56, spo2: 88, rr: 32, temp: 36.4, pleth: 0.35, rhythm: 'sinus', st: 3, lead: 'V2', pain: 7, cvp: 14, pawp: 26, ci: 1.7, svr: 1800 },
        patient: { pallor: 0.8, mottle: 0.4, sweat: 1, cyan: 0.3, mental: 3, neck: 0.5, crackles: 1, urine: 0.15, conc: 0.7 },
        info: { ecg: 'Extensive anterior ST↑', trop: 'High', heart: 'S3 gallop', lungs: 'Crackles, pink frothy sputum', priority: 'Emergency PCI, vasopressor/inotrope, MCS' } },
      { id: 'vf', label: 'Complication: VF arrest', short: 'VF', sub: 'arrest', sev: 'critical',
        vitals: { hr: 0, sbp: 30, dbp: 15, spo2: 70, rr: 4, temp: 36.4, pleth: 0, rhythm: 'vf', st: 0, lead: 'II', pain: 0, cvp: 14, pawp: 20, ci: 0.5, svr: 1800 },
        patient: { pallor: 0.95, mottle: 0.5, sweat: 0.3, cyan: 0.8, mental: 4, neck: 0.2, urine: 0.1, conc: 0.7 },
        info: { ecg: 'Ventricular fibrillation', trop: '—', heart: 'No pulse, no heart sounds', lungs: 'Agonal / apneic', priority: 'Defibrillate now, CPR 2 min, ACLS' } }
    ],
    signs: [
      { label: 'Chest pressure, diaphoresis', from: 0, early: true },
      { label: 'ST elevation', from: 1 },
      { label: 'Hypotension', from: 2 },
      { label: 'JVD', from: 2 },
      { label: 'Crackles, S3, ↓UO', from: 3, late: true },
      { label: 'No pulse', from: 4, late: true }
    ],
    zoom: [
      { label: 'Face + neck', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Chest + arm', icon: 'heart', viewBox: '220 140 150 112' }
    ],
    hotspots: [
      { id: 'pain', x: 336, y: 112, ax: 262, ay: 192, icon: 'heart', title: 'Chest pain / pressure', short: 'Chest pain',
        look: ['Pressure, squeezing, tightness, > 10–20 min', 'Not relieved by rest; ask OPQRST, rate 0–10'],
        now: ['8/10 pressure, 25 min', '8/10 crushing pressure', '7/10 pressure + nausea', '7/10, now short of breath', 'Unresponsive'] },
      { id: 'rad', x: 306, y: 268, ax: 300, ay: 222, icon: 'hand', title: 'Radiation', short: 'Radiation',
        look: ['Jaw, neck, left (or both) arm, back, epigastrium', 'Arm/jaw pain alone can be the only symptom'],
        now: ['To jaw and left arm', 'Jaw + left arm', 'Epigastric, nauseated', 'Jaw + both arms', '—'] },
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'droplets', title: 'Skin: diaphoresis, pallor', short: 'Skin',
        look: ['Cool, clammy, pale = SNS surge', 'Gray / mottled = low output'],
        now: ['Sweaty, pale', 'Diaphoretic, pale', 'Cool, clammy', 'Cold, mottled, ashen', 'Cyanotic'] },
      { id: 'mental', x: 150, y: 78, ax: 190, ay: 116, icon: 'brain', title: 'Anxiety / mental status', short: 'Anxiety',
        look: ['Restless, sense of doom', 'Confusion = ↓ brain perfusion (late)'],
        now: ['Anxious, "something is wrong"', 'Anxious, restless', 'Anxious, lightheaded', 'Confused, agitated', 'Unresponsive'] },
      { id: 'gi', x: 146, y: 170, ax: 200, ay: 154, icon: 'gi', title: 'Nausea / vomiting', short: 'Nausea',
        look: ['Vagal: common with inferior MI', 'Epigastric "indigestion" can be ACS'],
        now: ['Mild nausea', 'Nauseated', 'Vomiting (vagal)', 'Nauseated', '—'] },
      { id: 'sob', x: 338, y: 166, ax: 276, ay: 178, icon: 'lungs', title: 'Breathing / lungs', short: 'Lungs',
        look: ['Dyspnea can be the only symptom', 'Crackles = LV failure; clear lungs + JVD = RV'],
        now: ['RR 22, clear', 'RR 22, clear', 'RR 20, CLEAR', 'RR 32, crackles to apices', 'Agonal'] },
      { id: 'sounds', x: 270, y: 300, ax: 258, ay: 205, icon: 'steth', title: 'Heart sounds', short: 'S3 / S4',
        look: ['S4 = stiff ischemic LV', 'S3 = LV failure (volume overload)', 'New murmur = papillary muscle or septal rupture'],
        now: ['S4', 'S4', 'Normal or soft', 'S3 gallop', 'None'] },
      { id: 'neck', x: 196, y: 228, ax: 210, ay: 174, icon: 'user', title: 'Neck veins (JVD)', short: 'JVD',
        look: ['JVD + clear lungs = RV infarct', 'JVD + crackles = biventricular failure'],
        now: ['Flat', 'Flat', 'Distended (JVD)', 'Distended', 'Distended'] },
      { id: 'who', x: 470, y: 138, icon: 'info', title: 'Atypical presentations', short: 'Atypical',
        look: ['Women: dyspnea, fatigue, nausea, back/jaw pain', 'Older adults: confusion, dyspnea, syncope', 'Diabetes: silent ischemia (neuropathy)'],
        now: ['Ask about all of these', 'Same', 'Nausea, fatigue', 'Dyspnea', '—'] }
    ]
  };

  /* ---------- 4) 12-lead explorer ---------- */
  D.ecg12 = {
    heart3d: true,   // 3D heart (assets/cardio/heart3d.js) instead of the flat coronary drawing; h3d:{clot, view} per item
    base: {
      I: { p: 1, q: 0.5, r: 7, s: 1, t: 2 }, II: { p: 1.5, q: 0.5, r: 10, s: 1, t: 3 }, III: { p: 0.5, r: 4, s: 2, t: 1 },
      aVR: { p: -1, r: 1, s: 7, t: -2 }, aVL: { p: 0.5, q: 0.5, r: 4, s: 2, t: 1 }, aVF: { p: 1, q: 0.3, r: 7, s: 1, t: 2 },
      V1: { p: 0.8, r: 1.5, s: 9, t: 0.5 }, V2: { p: 0.8, r: 3, s: 12, t: 4 }, V3: { p: 0.8, r: 6, s: 7, t: 4 },
      V4: { p: 1, r: 12, s: 5, t: 4 }, V5: { p: 1, q: 0.8, r: 13, s: 2, t: 3 }, V6: { p: 1, q: 1, r: 11, s: 1, t: 2.5 },
      V3R: { p: 0.6, r: 1.5, s: 7, t: 0.5 }, V4R: { p: 0.6, r: 2, s: 6, t: 0.5 }, V5R: { p: 0.5, r: 2, s: 5, t: 0.5 },
      V7: { p: 0.6, q: 0.5, r: 5, s: 1, t: 1.5 }, V8: { p: 0.5, q: 0.5, r: 4, s: 1, t: 1.2 }, V9: { p: 0.5, q: 0.4, r: 3, s: 1, t: 1 }
    },
    views: { I: 'lateral wall (LCx / diagonal)', II: 'inferior wall (RCA)', III: 'inferior wall (RCA)', aVR: 'right upper heart: ST↑ here = LMCA / diffuse ischemia clue',
      aVL: 'high lateral wall (LCx / diagonal)', aVF: 'inferior wall (RCA)', V1: 'septum and RV', V2: 'septum / anterior (LAD)', V3: 'anterior wall (LAD)',
      V4: 'anterior wall (LAD)', V5: 'low lateral wall', V6: 'low lateral wall (LCx)', V3R: 'right ventricle', V4R: 'right ventricle (proximal RCA)',
      V5R: 'right ventricle', V7: 'posterior wall (LCx / RCA)', V8: 'posterior wall', V9: 'posterior wall' },
    arteries: { rca: 'RCA', lad: 'LAD', lcx: 'LCx', lm: 'Left main', pda: 'PDA', diag: 'Diagonal', om: 'Obtuse marginal', lcxp: 'LCx' },
    territories: [
      { id: 'inferior', label: 'Inferior', h3d: { clot: 'rcai', view: 'inferior' }, title: 'Inferior STEMI', culprit: 'RCA (most) or LCx', artery: ['rca', 'pda'], regions: ['inf'], occ: [62, 166],
        elev: { II: 2, III: 3, aVF: 2.5 }, depr: { I: 1, aVL: 2 }, key: 'III',
        note: 'ST↑ III &gt; II and ST↓ in I favor the RCA.',
        watch: ['<b>Bradycardia, AV block</b> (RCA feeds the AV node): atropine, pacing if symptomatic', '<b>Low BP?</b> Get V4R before any nitrate (RV infarct)', 'Nausea, vomiting (vagal). Check V7–V9 for posterior extension'] },
      { id: 'rv', label: 'RV', h3d: { clot: 'rca', view: 'rightbelow' }, title: 'Right ventricular infarction', culprit: 'Proximal RCA', artery: ['rca', 'pda'], regions: ['rv', 'inf'], occ: [104, 74], show: 'right',
        elev: { II: 2, III: 3, aVF: 2.5, V1: 1, V3R: 1, V4R: 1.5, V5R: 1 }, depr: { I: 1, aVL: 2 }, key: 'V4R',
        note: 'Inferior STEMI + ST↑ in V4R = RV involvement.',
        watch: ['<b>Hypotension + JVD + clear lungs</b>', '<b>Avoid nitrates</b>, diuretics, morphine: the RV is preload-dependent', '<b>Give IV fluid</b> for hypotension; inotrope if no response', 'Brady / AV block: may need AV-sequential pacing'] },
      { id: 'anterior', label: 'Anterior', h3d: { clot: 'lad', view: 'lao' }, title: 'Anterior STEMI', culprit: 'LAD', artery: ['lad', 'diag'], regions: ['ant', 'sept'], occ: [176, 128],
        elev: { V1: 1, V2: 3, V3: 3.5, V4: 2.5 }, depr: { II: 1, III: 1.5, aVF: 1 }, key: 'V3',
        note: 'Largest territory: the "widow-maker" LAD.',
        watch: ['<b>LV failure → cardiogenic shock</b>', 'New BBB, <b>Mobitz II / 3° block</b> (infranodal): pacing, atropine rarely works', 'VT/VF; later LV aneurysm and LV thrombus'] },
      { id: 'septal', label: 'Septal', h3d: { clot: 'ladp', view: 'front' }, title: 'Septal STEMI', culprit: 'Proximal LAD (septal branches)', artery: ['lad'], regions: ['sept'], occ: [186, 98],
        elev: { V1: 2, V2: 2.5 }, depr: {}, key: 'V2',
        note: 'Often part of an anteroseptal MI (V1–V4).',
        watch: ['Bundle branch blocks, Mobitz II, 3° block: pads on, pacing ready', 'Septal rupture (days 3–5): new harsh murmur'] },
      { id: 'lateral', label: 'Lateral', h3d: { clot: 'lcxm', view: 'lateral' }, title: 'Lateral STEMI', culprit: 'LCx or diagonal (LAD)', artery: ['lcx', 'om', 'diag'], regions: ['lat'], occ: [232, 102],
        elev: { I: 1.5, aVL: 2, V5: 1.5, V6: 1.5 }, depr: { III: 1.5, aVF: 1 }, key: 'aVL',
        note: 'High lateral (I, aVL) ± low lateral (V5, V6).',
        watch: ['LV dysfunction, HF', 'LCx occlusion can be ECG-"silent": trust symptoms + troponin', 'Papillary muscle dysfunction → new MR murmur'] },
      { id: 'posterior', label: 'Posterior', h3d: { clot: 'lcxd', view: 'postlat' }, title: 'Posterior STEMI', culprit: 'LCx or RCA (PDA)', artery: ['lcx', 'lcxp', 'pda'], regions: ['post'], occ: [250, 196], show: 'post',
        elev: { V7: 1, V8: 1, V9: 1 }, depr: { V1: 1.5, V2: 2.5, V3: 2 }, over: { V1: { r: 5, s: 4, t: 2.5 }, V2: { r: 9, s: 5, t: 4.5 } }, key: 'V8',
        note: 'ST↓ V1–V3 with tall R and upright T = mirror image of posterior ST↑.',
        watch: ['<b>Get V7–V9</b>: ST↑ ≥ 0.5 mm confirms a STEMI-equivalent', 'Often with inferior or lateral MI', 'Posteromedial papillary muscle rupture → acute MR'] }
    ],
    equivalents: [
      { id: 'post', label: 'Posterior MI', territory: 'posterior', title: 'Posterior STEMI', tag: 'STEMI-equivalent',
        note: 'ST↓ V1–V3 (tall R, upright T). Confirm with V7–V9.',
        watch: ['Treat as STEMI: <b>cath lab</b>', 'Do not dismiss it as "just ST depression"'] },
      { id: 'dewinter', label: 'de Winter T', h3d: { clot: 'ladp', view: 'lao' }, title: 'de Winter T waves', tag: 'STEMI-equivalent', culprit: 'Proximal LAD', artery: ['lad', 'diag'], regions: ['ant', 'sept'], occ: [186, 98],
        leads: { V1: { st: -1, t: 5 }, V2: { st: -1.5, t: 9, tw: 1.2 }, V3: { st: -2, t: 10, tw: 1.2 }, V4: { st: -2, t: 9, tw: 1.2 }, V5: { st: -1.5, t: 7 }, V6: { st: -1, t: 5 }, aVR: { st: 1 } },
        mark: { V1: 'eq', V2: 'eq', V3: 'eq', V4: 'eq', V5: 'eq', V6: 'eq', aVR: '' }, badge: { V1: 'tall T', V2: 'tall T', V3: 'tall T', V4: 'tall T', V5: 'tall T', V6: 'tall T' },
        note: '1–3 mm upsloping ST↓ at the J point in V1–V6 with tall, symmetric T waves (often slight ST↑ in aVR).',
        watch: ['Treat as an anterior STEMI: <b>cath lab</b> per cardiology', 'Can evolve to classic ST↑: repeat ECGs'] },
      { id: 'lmca', label: 'aVR / LMCA', h3d: { clot: 'lm', view: 'leftfront' }, title: 'ST↑ aVR + diffuse ST↓', tag: 'Clinician decision', culprit: 'Left main or 3-vessel disease (or global ischemia)',
        artery: ['lm', 'lad', 'lcx', 'diag', 'om'], regions: ['ant', 'sept', 'lat'], occ: [180, 74],
        leads: { aVR: { st: 2 }, V1: { st: 1 }, I: { st: -1.5 }, II: { st: -2 }, III: { st: -1 }, aVF: { st: -1.5 }, aVL: { st: -0.5 }, V3: { st: -1.5 }, V4: { st: -2.5 }, V5: { st: -2.5 }, V6: { st: -2 } },
        note: 'ST↑ in aVR and/or V1 with ST↓ ≥ 1 mm in ≥ 8 leads: LMCA / multivessel ischemia, or severe supply–demand mismatch.',
        watch: ['High risk: cardiogenic shock, VT/VF', 'Urgent angiography is a <b>clinician decision</b>; look for non-coronary causes (anemia, tachyarrhythmia, hypotension)'] },
      { id: 'lbbb', label: 'New LBBB', title: 'LBBB + Sgarbossa', tag: 'Clinician decision', culprit: 'Unknown from the ECG alone', artery: [], regions: [],
        all: { w: 2.2, q: 0 },
        leads: { V1: { r: 0.4, s: 11, st: 2.5, t: 3 }, V2: { r: 0.5, s: 12, st: 3, t: 4 }, V3: { r: 1, s: 10, st: 2.5, t: 3.5 }, V4: { r: 4, s: 7, st: 1, t: 1 },
          I: { r: 9, s: 0, st: -1, t: -2 }, aVL: { r: 7, s: 0, st: -1, t: -2 }, V5: { r: 11, s: 0, st: 1.5, t: 2.5 }, V6: { r: 10, s: 0, st: 1.5, t: 2 },
          II: { r: 6, s: 1, t: 1 }, III: { r: 2, s: 3, t: 0.5 }, aVF: { r: 4, s: 2, t: 1 }, aVR: { r: 0.5, s: 7, st: 0.5, t: 1.5 } },
        mark: { V1: '', V2: '', V3: '', V4: '', I: '', aVL: '', aVR: '', V5: 'ste', V6: 'ste' }, badge: { V5: 'concordant', V6: 'concordant' },
        note: 'Wide QRS; ST normally goes opposite the QRS (discordant, V1–V3 here). LBBB alone is <b>not</b> a STEMI-equivalent. Sgarbossa: <b>concordant</b> ST↑ ≥ 1 mm (V5–V6 here), concordant ST↓ ≥ 1 mm in V1–V3, or discordant ST↑ ≥ 25% of the S depth (modified).',
        watch: ['Ischemic symptoms + LBBB: <b>clinician decision</b> for the cath lab', 'Shock or acute HF with LBBB → emergent angiography'] },
      { id: 'wellens', label: 'Wellens', h3d: { clot: 'ladp', view: 'lao' }, title: 'Wellens pattern (look-alike)', tag: 'Not a STEMI: high risk', culprit: 'Critical proximal LAD stenosis', artery: ['lad'], regions: ['ant'], occ: [184, 104],
        leads: { V2: { t: -5, st: 0.3, tw: 1.1 }, V3: { t: -5.5, st: 0.3, tw: 1.1 }, V4: { t: -3 } },
        mark: { V2: 'eq', V3: 'eq', V4: 'eq' }, badge: { V2: 'deep T↓', V3: 'deep T↓', V4: 'T↓' },
        note: 'Deep symmetric (or biphasic) T inversion in V2–V3, seen <b>pain-free</b>.',
        watch: ['High risk of a large anterior MI: urgent cardiology / angiography', '<b>No stress testing</b>'] }
    ],
    criteria: {
      title: 'STEMI criteria: new ST↑ at the J point',
      lines: ['<b>≥ 1 mm</b> in <b>2 contiguous leads</b> (all leads except V2–V3)', 'V2–V3: ≥ 2 mm men ≥ 40 y · ≥ 2.5 mm men &lt; 40 y · ≥ 1.5 mm women',
        'Posterior V7–V9: ≥ 0.5 mm (≥ 1 mm men &lt; 40 y) · right V3R–V4R: ≥ 0.5 mm (≥ 1 mm men &lt; 30 y)',
        'Contiguous: <b>inferior</b> II, III, aVF · <b>lateral</b> I, aVL, V5, V6 · <b>anterior</b> V1–V6'],
      v23: { label: 'V2–V3 cut-off for your patient', opts: [{ id: 'm40', label: 'Man ≥ 40', mm: '2' }, { id: 'm39', label: 'Man < 40', mm: '2.5' }, { id: 'w', label: 'Woman', mm: '1.5' }] },
      extra: ['LBBB, paced rhythm, LVH: ST criteria do not apply — clinician decision', 'Nondiagnostic ECG + ongoing pain: repeat every 15–30 min'],
      source: 'Fourth Universal Definition of MI (2018), used by the 2025 ACC/AHA ACS guideline.'
    },
    evolution: { title: 'ECG evolution: drag through time', stages: [
      { label: 'Normal', time: 'baseline', text: 'Before the occlusion.' },
      { label: 'Hyperacute T', time: 'minutes', text: 'Tall, broad T waves: the earliest sign. Repeat the ECG.' },
      { label: 'ST elevation', time: 'min–hours', text: 'Injury current: ST↑ in facing leads, ST↓ reciprocal. Reperfuse now.' },
      { label: 'Q waves', time: 'hours', text: 'Q waves = necrosis; R waves shrink while ST is still up.' },
      { label: 'T inversion', time: 'hours–days', text: 'ST returns toward baseline; T waves invert.' },
      { label: 'Old MI', time: 'weeks +', text: 'Q waves persist (scar). ST↑ that persists for weeks: think LV aneurysm.' }
    ] }
  };

  /* ---------- 5) inside the heart ---------- */
  D.ischemia = {
    steps: [
      { label: 'Plaque', art: 0, text: 'Atherosclerotic plaque: lipid core under a <b>thin fibrous cap</b>. Flow still OK.' },
      { label: 'Rupture', art: 1, text: 'The cap <b>ruptures or erodes</b>: collagen and tissue factor meet the blood.', drugs: ['Statin: stabilizes plaque'] },
      { label: 'Platelets', art: 2, text: 'Platelets <b>adhere and activate</b>, releasing TXA₂ and ADP that recruit more.', drugs: ['Aspirin: blocks TXA₂', 'P2Y12 inhibitor: blocks ADP'] },
      { label: 'Aggregation', art: 3, text: 'GP IIb/IIIa + fibrinogen link platelets into a <b>clump</b>. Partial block = UA / NSTEMI.', drugs: ['GP IIb/IIIa inhibitor (selected, cath lab)'] },
      { label: 'Thrombus', art: 4, text: 'Thrombin builds a <b>fibrin mesh</b>: occlusive red thrombus = STEMI. No flow → ischemia → injury → infarction.', drugs: ['Anticoagulant: UFH, enoxaparin, bivalirudin', 'Reperfusion: PCI or fibrinolytic'] }
    ],
    time: { max: 360, fixLabel: 'Open the artery now (PCI)',
      pts: [[0, 0], [20, 0], [40, 0.12], [90, 0.35], [180, 0.65], [270, 0.85], [360, 1]],
      phases: [
        { to: 20, label: 'Ischemia: reversible', text: 'Cells switch to anaerobic metabolism; the wall stops contracting. Restore flow now and it all recovers.' },
        { to: 60, label: 'Injury → necrosis starts', text: 'Necrosis begins in the <b>subendocardium</b> (farthest from the epicardial artery, highest wall stress).' },
        { to: 180, label: 'Wavefront moves outward', text: 'The infarct spreads toward the epicardium. <b>Every minute of delay costs muscle.</b>' },
        { to: 360, label: 'Nearly transmural', text: 'By ~ 6 h most of the wall is necrotic: little left to save. Q waves appear.' }
      ] }
  };
  D.balance = {
    title: 'Myocardial O₂ supply vs demand',
    t1: 'clot',
    items: [
      { id: 'clot', kind: 'problem', label: 'Coronary thrombus', supply: -3, note: 'Type 1 MI: the pipe is blocked. Only reperfusion fixes it.' },
      { id: 'tachy', kind: 'problem', label: 'HR 140', supply: -1, demand: 2, note: '↑ demand, and a shorter diastole = less coronary filling time.' },
      { id: 'hypo', kind: 'problem', label: 'BP 78/40', supply: -2, note: 'Coronaries fill in diastole: low diastolic BP = low coronary perfusion pressure.' },
      { id: 'anemia', kind: 'problem', label: 'Hgb 6.5', supply: -2, note: 'Less O₂ carried per mL of blood.' },
      { id: 'hypox', kind: 'problem', label: 'SpO₂ 84%', supply: -2, note: 'Less O₂ loaded in the lungs.' },
      { id: 'htn', kind: 'problem', label: 'BP 210/110', demand: 2, note: '↑ afterload = ↑ wall stress = ↑ O₂ demand.' },
      { id: 'pain', kind: 'problem', label: 'Pain, fever, anxiety', demand: 1, note: 'Catecholamines raise HR, BP and contractility.' },
      { id: 'reperf', kind: 'fix', label: 'PCI / fibrinolytic', supply: 4, needs: 'clot', note: 'Reperfusion restores flow: the definitive fix for type 1 MI.' },
      { id: 'bb', kind: 'fix', label: 'Treat the cause of the tachycardia', demand: -2, supply: 1, needs: 'tachy', note: 'Pain, fever, volume, arrhythmia: fix the driver → ↓ HR, longer diastole. Compensatory tachycardia (low BP, anemia, hypoxemia): <b>do not β-block</b>.' },
      { id: 'ntg', kind: 'fix', label: 'Nitroglycerin', demand: -1, supply: 1, note: 'Venodilation ↓ preload = ↓ wall stress; dilates coronaries. Not with ↓BP / RV infarct.' },
      { id: 'o2', kind: 'fix', label: 'O₂', supply: 2, needs: 'hypox', note: 'Helps only when SpO₂ &lt; 90%.' },
      { id: 'prbc', kind: 'fix', label: 'Transfuse', supply: 2, needs: 'anemia', note: 'Per provider order and transfusion threshold.' },
      { id: 'bp', kind: 'fix', label: 'Restore BP', supply: 2, needs: 'hypo', note: 'Treat the cause: fluid / vasopressor per orders → coronary perfusion pressure ↑.' },
      { id: 'iv', kind: 'fix', label: 'Lower BP (IV NTG)', demand: -2, needs: 'htn', note: 'Afterload ↓ = wall stress ↓.' },
      { id: 'calm', kind: 'fix', label: 'Analgesia, antipyretic', demand: -1, needs: 'pain', note: 'Less catecholamine drive.' }
    ],
    texts: {
      ok: '<b>Balanced:</b> supply ≥ demand. No ischemia.',
      bad: '<b>Demand &gt; supply → ischemia.</b> Add fixes.',
      type1: 'Thrombus on board = <b>type 1 MI</b>: antithrombotics + reperfusion.',
      type2: 'No thrombus? A troponin rise from a mismatch like this = <b>type 2 MI</b>: treat the cause.'
    }
  };
  D.troponin = {
    curves: [
      { id: 'hs', label: 'hs-troponin', color: '#d32f2f', pts: [[0, 0.3], [0.5, 0.5], [1, 1.2], [2, 3], [3, 8], [6, 40], [12, 120], [24, 250], [48, 160], [96, 60], [168, 12], [240, 3], [336, 1.2]] },
      { id: 'ck', label: 'CK-MB', color: '#1565c0', pts: [[0, 0.3], [3, 0.6], [4, 1.1], [6, 3], [12, 10], [20, 15], [24, 13], [36, 5], [48, 1.6], [72, 0.8], [96, 0.6], [336, 0.5]] }
    ],
    phases: [
      { to: 1, text: '<b>Too early to rule out:</b> hs-troponin may still be normal. Repeat at 1–2 h (0/1 h or 0/2 h pathway) and repeat the ECG.' },
      { to: 6, text: '<b>Rising:</b> hs-troponin detectable within ~1–3 h; older assays ~3–6 h. A rise and/or fall above the 99th percentile = myocardial injury.' },
      { to: 48, text: '<b>Peak ~ 24 h</b> (earlier after reperfusion: "washout"). Bigger peak = bigger infarct.' },
      { to: 96, text: '<b>CK-MB normal again in 2–3 days:</b> helps time a re-infarction.' },
      { to: 336, text: '<b>Troponin stays up 7–14 days.</b> Re-infarction = a new rise &gt; 20% from the last value.' }
    ],
    draws: { label: 'Serial hs-troponin', at: [0.75, 2.75], text: ['<b>0 h draw</b> (45 min after onset): below the 99th percentile. Too early to rule out.', '<b>2 h draw:</b> clear rise (delta) + ischemic symptoms → <b>MI ruled in</b>. No ST↑ = NSTEMI.'] }
  };

  /* ---------- 6) fix it ---------- */
  D.timeline = {
    paths: [
      { id: 'pci', label: 'PCI hospital', sub: 'or EMS direct', max: 100, marks: [
        { t: 0, at: '0', short: 'FMC / door', icon: 'user', sev: 'info', detail: 'First medical contact (EMS or ED door) starts the clock. Monitor, IV, aspirin.' },
        { t: 10, at: '≤ 10\'', short: '12-lead read', icon: 'ecg', sev: 'moderate', detail: '12-lead <b>acquired and read within 10 min</b>. EMS can transmit it and pre-activate the cath lab. Nondiagnostic + ongoing pain: repeat every 15–30 min.' },
        { t: 14, at: 'ASAP', short: 'Meds + cath lab', icon: 'pill', sev: 'mild', detail: 'Activate the cath lab. Aspirin chewed; anticoagulant + P2Y12 inhibitor per cardiology; NTG if safe; O₂ only if SpO₂ &lt; 90%.' },
        { t: 90, at: '≤ 90\'', short: 'Device (PCI)', icon: 'zap', sev: 'critical', detail: '<b>FMC-to-device ≤ 90 min</b> (door-to-balloon). Primary PCI is the preferred reperfusion when it can be done in time.' }
      ] },
      { id: 'nonpci', label: 'Non-PCI hospital', sub: 'transfer', max: 130, marks: [
        { t: 0, at: '0', short: 'Door', icon: 'user', sev: 'info', detail: 'Arrival at a hospital without a cath lab.' },
        { t: 10, at: '≤ 10\'', short: '12-lead read', icon: 'ecg', sev: 'moderate', detail: '12-lead read within 10 min. STEMI → call the PCI center now.' },
        { t: 30, at: '≤ 30\'', short: 'Lytic or out', icon: 'syringe', sev: 'severe', detail: 'Transfer can meet FMC-to-device ≤ 120 min? <b>Door-in-door-out ≤ 30 min.</b> If not: <b>fibrinolytic within 30 min</b> of arrival (symptoms &lt; 12 h, no contraindications).' },
        { t: 120, at: '≤ 120\'', short: 'Device (transfer)', icon: 'zap', sev: 'critical', detail: '<b>FMC-to-device ≤ 120 min</b> when transferred for primary PCI.' }
      ] },
      { id: 'lytic', label: 'After a lytic', sub: 'next steps', max: 100, marks: [
        { t: 0, at: '0', short: 'Lytic given', icon: 'syringe', sev: 'info', detail: 'Fibrinolytic given. Neuro checks (ICH), bleeding precautions; continue aspirin, clopidogrel, anticoagulant.' },
        { t: 30, at: '60–90\'', short: 'Reperfused?', icon: 'ecg', sev: 'moderate', detail: 'Signs of reperfusion: pain relief, <b>≥ 50% ST resolution</b>, reperfusion arrhythmia (AIVR).' },
        { t: 60, at: 'Failed', short: 'Rescue PCI', icon: 'warn', sev: 'critical', detail: 'No reperfusion, shock or acute severe HF → <b>immediate transfer for angiography (rescue PCI)</b>.' },
        { t: 95, at: '2–24 h', short: 'Routine cath', icon: 'zap', sev: 'mild', detail: 'Successful lytic → transfer for angiography <b>within 2–24 h</b>.' }
      ] }
    ],
    note: 'Goals per the 2025 ACC/AHA/ACEP/NAEMSP/SCAI ACS guideline. NSTE-ACS: invasive timing by risk: immediate if refractory angina, shock, VT/VF, mechanical complication or acute HF.'
  };
  D.fix = { steps: [
    { icon: 'ecg', title: 'Recognize', bullets: ['12-lead <b>≤ 10 min</b>; repeat every 15–30 min if nondiagnostic', 'Pressure → jaw, arm, back; diaphoresis, dyspnea, nausea', 'Atypical in women, older adults, diabetes'] },
    { icon: 'pulse', title: 'Monitor', bullets: ['Continuous ECG, defibrillator / pads ready', 'IV access; serial hs-troponin (0 and 1–2 h)', 'K⁺ and Mg²⁺ (replace per protocol), CBC, coags, BMP'] },
    { icon: 'pill', title: 'Antithrombotics', bullets: ['Aspirin 162–325 mg <b>chewed</b>', 'P2Y12 inhibitor + anticoagulant per cardiology', 'NTG for pain if safe; O₂ only if SpO₂ &lt; 90%'] },
    { icon: 'zap', title: 'Reperfuse', bullets: ['STEMI: primary PCI, <b>FMC-to-device ≤ 90 min</b>', 'PCI not timely (&gt; 120 min): <b>lytic ≤ 30 min</b>', 'NSTE-ACS: invasive strategy timed by risk'] },
    { icon: 'eye', title: 'Watch', bullets: ['VF / VT, brady, AV block', '↓BP, crackles, S3, ↓UO = ↓ cardiac output', 'Bleeding; any new murmur'] },
    { icon: 'bandage', title: 'After PCI', bullets: ['Site, distal pulses, vitals per protocol', 'Femoral: position per protocol; radial: band deflation protocol', 'Back / flank pain + ↓BP = retroperitoneal bleed'] },
    { icon: 'heart', title: 'Prevent the next one', bullets: ['<b>DAPT adherence</b> (stent thrombosis)', 'High-intensity statin, β-blocker, ACEi / ARB as indicated', 'Smoking cessation, cardiac rehab referral'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip' },
    items: [
      { id: 'asa', name: 'Aspirin', icon: 'pill', tag: 'first', dose: '<b>162–325 mg chewed</b> (non-enteric) ASAP; then 81 mg daily',
        give: ['Every suspected ACS', 'Chewing = faster platelet block', 'Lifelong; with a P2Y12 = DAPT'],
        hold: ['True aspirin allergy → P2Y12 inhibitor alone', 'Active major bleeding: notify'] },
      { id: 'p2y12', name: 'P2Y12 inhibitor', icon: 'pill', tag: 'DAPT', dose: 'Ticagrelor 180 mg or prasugrel 60 mg (PCI) · clopidogrel 600 mg (PCI when the others are unsuitable) · <b>with a lytic:</b> clopidogrel 300 mg (≤ 75 y), 75 mg with no load (&gt; 75 y)',
        give: ['With aspirin = DAPT (usually 12 months)', 'Ticagrelor or prasugrel preferred for PCI', 'Clopidogrel is the P2Y12 with fibrinolysis', 'With ticagrelor: aspirin maintenance ≤ 100 mg'],
        hold: ['<b>Prasugrel: prior stroke / TIA</b>; generally avoid if ≥ 75 y or &lt; 60 kg', 'Prior intracranial bleed (ticagrelor)', 'Active bleeding; urgent CABG likely (stop days before)'] },
      { id: 'ac', name: 'Anticoagulant', icon: 'syringe', tag: 'all ACS', dose: 'UFH weight-based IV · enoxaparin · bivalirudin (PCI)',
        give: ['With antiplatelets in all ACS', 'UFH: aPTT / anti-Xa per protocol', 'Enoxaparin: renal dose if CrCl &lt; 30'],
        hold: ['Active bleeding', 'HIT history → bivalirudin, not heparin', 'Fondaparinux alone not for PCI'] },
      { id: 'ntg', name: 'Nitroglycerin', icon: 'pill', tag: 'pain', dose: '<b>0.4 mg SL q5 min × 3</b>; IV for ongoing pain, HTN or HF',
        give: ['Ischemic chest pain', 'Hypertension, pulmonary congestion', 'BP before every dose'],
        hold: ['SBP &lt; 90 or ≥ 30 below baseline', '<b>RV infarct</b> (preload-dependent)', 'PDE-5 inhibitor: ≤ 24 h (sildenafil, vardenafil), ≤ 48 h (tadalafil)', 'HR &lt; 50 or &gt; 100 (no HF)', 'Severe aortic stenosis'] },
      { id: 'o2', name: 'Oxygen', icon: 'lungs', dose: 'Only if <b>SpO₂ &lt; 90%</b> or respiratory distress',
        give: ['SpO₂ &lt; 90%', 'Respiratory distress, HF, shock'],
        hold: ['SpO₂ ≥ 90%: routine O₂ has no benefit', 'Avoid hyperoxia'] },
      { id: 'mso4', name: 'Morphine (IV opioid)', icon: 'syringe', dose: '2–4 mg IV for pain <b>not relieved</b> by nitrates',
        give: ['Refractory ischemic pain', 'Reassess pain, RR, BP'],
        hold: ['Hypotension, RV infarct', 'Respiratory depression', 'Delays oral P2Y12 absorption; masks ischemia'] },
      { id: 'bb', name: 'Beta-blocker', icon: 'heart', tag: 'oral', dose: '<b>Oral</b> within 24 h (e.g., metoprolol). No routine IV.',
        give: ['No HF, no low output, no shock risk', '↓ HR + O₂ demand, ↓ VF, ↓ reinfarction', 'Long term if EF ≤ 40%'],
        hold: ['HF, low-output state, <b>cardiogenic shock risk</b>', 'Shock-risk signs: age &gt; 70, SBP &lt; 120, HR &gt; 110 or &lt; 60, Killip &gt; I', 'PR &gt; 0.24 s, 2nd / 3rd° AV block (no pacer)', 'Active asthma / reactive airway', 'Acute cocaine or meth intoxication'] },
      { id: 'statin', name: 'High-intensity statin', icon: 'pill', dose: 'Atorvastatin 40–80 mg or rosuvastatin 20–40 mg, start early',
        give: ['All ACS, whatever the LDL', 'Add ezetimibe / PCSK9i if LDL stays high', 'Lipids in 4–8 weeks'],
        hold: ['Active liver disease', 'Pregnancy', 'Rhabdomyolysis / severe myalgia (CK)'] },
      { id: 'acei', name: 'ACE inhibitor / ARB', icon: 'pill', dose: 'Oral within 24 h when indicated; ARB if ACEi intolerant',
        give: ['EF ≤ 40%, HTN, diabetes, stable CKD', 'Anterior MI, HF', 'Monitor BP, K⁺, creatinine'],
        hold: ['SBP &lt; 100 or shock', 'No IV ACEi in the first 24 h (hypotension)', 'AKI, K⁺ &gt; 5.0', 'Angioedema history (ACEi), pregnancy'] }
    ]
  };
  D.contra = {
    title: 'Fibrinolytic: tap the ABSOLUTE contraindications',
    prompt: 'A STEMI patient at a non-PCI hospital. Select every absolute contraindication, then check.',
    labels: { abs: 'Absolute', rel: 'Relative', no: 'Not a contraindication' },
    items: [
      { text: 'Hemorrhagic stroke 5 years ago', kind: 'abs', why: 'ANY prior intracranial hemorrhage.' },
      { text: 'Ischemic stroke 6 weeks ago', kind: 'abs', why: 'Ischemic stroke within 3 months (unless acute stroke < 4.5 h).' },
      { text: 'Tearing chest pain to the back, unequal arm BPs', kind: 'abs', why: 'Suspected aortic dissection.' },
      { text: 'Active GI bleeding now', kind: 'abs', why: 'Active bleeding or bleeding diathesis (not menses).' },
      { text: 'Known cerebral AVM', kind: 'abs', why: 'Structural cerebral vascular lesion.' },
      { text: 'Malignant brain tumor', kind: 'abs', why: 'Malignant intracranial neoplasm.' },
      { text: 'Facial fractures from a fall 4 weeks ago', kind: 'abs', why: 'Significant closed-head or facial trauma within 3 months.' },
      { text: 'BP 190/115 on arrival', kind: 'rel', why: 'SBP > 180 or DBP > 110 on presentation (absolute only if unresponsive to emergency therapy).' },
      { text: 'Ischemic stroke 8 months ago', kind: 'rel', why: 'Prior ischemic stroke > 3 months ago.' },
      { text: 'Takes warfarin', kind: 'rel', why: 'Oral anticoagulant therapy.' },
      { text: '15 minutes of traumatic CPR', kind: 'rel', why: 'Traumatic or prolonged (> 10 min) CPR.' },
      { text: 'Pregnant', kind: 'rel', why: 'Pregnancy.' },
      { text: 'Menstruating', kind: 'no', why: 'Menses is specifically excluded.' },
      { text: 'Age 79', kind: 'no', why: 'Age alone is not a contraindication.' }
    ]
  };

  /* ---------- 7) complications ---------- */
  D.complications = {
    heart3d: true,   // cardiac items with h3d:{at (point in assets/3d/heart-points.json), push?, off?, view?, glow?} get pins on the 3D heart
    phases: [{ id: 'early', label: 'Hours', sub: '0–48 h' }, { id: 'days', label: 'Days', sub: '1–14 d' }, { id: 'weeks', label: 'Weeks' }, { id: 'pci', label: 'After PCI' }],
    items: [
      { id: 'vf', label: 'VF / VT', phase: 'early', when: 'Highest in the first hours', sev: 'critical', icon: 'zap', pin: [160, 128], h3d: { at: 'antwall' },
        signs: ['Unresponsive, no pulse (VF / pulseless VT)', 'Risk: first hours of STEMI, ongoing ischemia, low K⁺ / Mg²⁺, low EF'],
        do: ['<b>Defibrillate</b> now, then CPR 2 min (ACLS)', 'Epinephrine after the 2nd shock; amiodarone or lidocaine if refractory', 'Keep K⁺ ≥ 4.0 and Mg²⁺ ≥ 2.0 per protocol', 'No prophylactic antiarrhythmics'] },
      { id: 'brady', label: 'Bradycardia, AV block', phase: 'early', when: 'Hours–days', sev: 'severe', icon: 'pulse', pin: [118, 92], h3d: { at: 'avnode', view: 'crux', off: [0.05, 0.04, 0] },
        signs: ['<b>Inferior MI</b>: sinus brady, Mobitz I, 3° with narrow escape (AV node, often transient)', '<b>Anterior MI</b>: Mobitz II / 3° with wide escape (infranodal): unstable'],
        do: ['Symptomatic: atropine 1 mg IV q3–5 min (max 3 mg)', 'Pacing: transcutaneous → transvenous (anterior MI blocks)', 'Temporary pacer: check capture, sensing, thresholds'] },
      { id: 'lvf', label: 'LV failure → cardiogenic shock', phase: 'early', when: 'Hours–days (large anterior MI)', sev: 'critical', icon: 'heart', pin: [205, 150], h3d: { at: 'lvmid' },
        signs: ['↓BP, ↑HR, cool clammy skin, ↓UO, confusion', 'Crackles, S3, ↑PAWP, ↓CI, ↑lactate'],
        do: ['Emergency revascularization', 'Vasopressor / inotrope per orders; MCS per the shock team (microaxial flow pump in selected STEMI shock; routine IABP not recommended)', 'Culprit-vessel PCI', 'No IV β-blocker; careful with fluids if congested'],
        link: { label: 'Shock states lesson', href: '../shock/index.html' } },
      { id: 'pmr', label: 'Papillary muscle rupture', phase: 'days', when: 'Day 2–7 · inferior / posterior MI', sev: 'critical', icon: 'steth', pin: [160, 200], h3d: { at: 'papillarypm', view: 'inferior' },
        signs: ['Sudden pulmonary edema, shock', 'New holosystolic murmur, apex → axilla (can be soft)', 'Large V waves on the PAWP tracing'],
        do: ['Stat echo; afterload reduction, MCS', 'Emergency mitral valve surgery'] },
      { id: 'vsr', label: 'Ventricular septal rupture', phase: 'days', when: 'Day 3–5 (range 1–14)', sev: 'critical', icon: 'steth', pin: [118, 172], h3d: { at: 'septum' },
        signs: ['New harsh holosystolic murmur, left sternal border ± thrill', 'Biventricular failure, shock', '<b>O₂ saturation step-up</b> RA → PA'],
        do: ['Stat echo; MCS', 'Surgical or percutaneous closure'] },
      { id: 'fwr', label: 'Free wall rupture → tamponade', phase: 'days', when: 'Day 1–7', sev: 'critical', icon: 'warn', pin: [212, 196], h3d: { at: 'freewall' },
        signs: ['Sudden ↓BP, JVD, muffled heart sounds (Beck triad)', 'Pulsus paradoxus → sudden PEA'],
        do: ['Call for help: emergency pericardiocentesis', 'Emergency surgery', 'Risk: first MI, older age, women, late reperfusion'] },
      { id: 'peri', label: 'Early pericarditis', phase: 'days', when: 'Day 1–3', sev: 'mild', icon: 'flame', pin: [226, 66], h3d: { at: 'pericard', push: 0.03 },
        signs: ['Sharp, pleuritic pain, better sitting forward', 'Pericardial friction rub', 'Diffuse ST↑ + PR depression'],
        do: ['Aspirin (higher dose) per orders', '<b>Avoid other NSAIDs and steroids</b> early after MI (impair scar healing)', 'Rule out reinfarction and effusion'] },
      { id: 'aneur', label: 'LV aneurysm / LV thrombus', phase: 'weeks', when: 'Weeks (large anterior MI)', sev: 'moderate', icon: 'target', pin: [152, 228], h3d: { at: 'apex' },
        signs: ['Persistent ST↑, HF, VT', 'Thrombus → embolic stroke, limb ischemia'],
        do: ['Echo / MRI; anticoagulation for LV thrombus per orders', 'Neuro and pulse checks'] },
      { id: 'dressler', label: 'Dressler syndrome', phase: 'weeks', when: 'Weeks to months', sev: 'mild', icon: 'thermo', pin: [26, 120], h3d: { at: 'pericardl', push: 0.03 },
        signs: ['Fever, pleuritic chest pain, rub', 'Pericardial / pleural effusion (immune-mediated)'],
        do: ['Aspirin ± colchicine per orders', 'Avoid other NSAIDs / steroids early after MI', 'Watch for tamponade'] },
      { id: 'stent', label: 'Stent thrombosis', phase: 'pci', when: 'Hours–months; highest early', sev: 'critical', icon: 'clot', pin: [186, 92], h3d: { at: 'ladmid', view: 'lao', glow: ['lad'] },
        signs: ['Sudden chest pain, new ST↑', 'Often after stopping DAPT'],
        do: ['Treat as STEMI: 12-lead, cath lab', 'Teach: never stop DAPT without the cardiologist'] },
      { id: 'site', label: 'Access-site bleeding / hematoma', phase: 'pci', when: 'First hours', sev: 'moderate', icon: 'bandage', pin: [334, 168],
        signs: ['Swelling, firmness, oozing', 'Pain; ↓BP if large'],
        do: ['Manual pressure <b>above</b> the puncture (femoral)', 'Mark the edges, check distal pulses, notify', 'Radial: compression band protocol'] },
      { id: 'rp', label: 'Retroperitoneal bleed', phase: 'pci', when: 'First 24 h (femoral)', sev: 'critical', icon: 'blood', pin: [376, 140],
        signs: ['Back, flank or groin pain', '↓BP, ↑HR, ↓Hgb; often <b>no</b> groin hematoma', 'Flank bruising (late)'],
        do: ['Notify STAT; flat; IV fluid / blood per orders', 'Hold anticoagulant per orders; CT'] },
      { id: 'pulse', label: 'Loss of distal pulse', phase: 'pci', when: 'First hours', sev: 'severe', icon: 'legs', pin: [316, 280],
        signs: ['Cool, pale, painful limb; weak or absent pulse', 'Paresthesia, weakness'],
        do: ['Compare with baseline and the other side; Doppler', 'Notify immediately (thrombus, dissection)'] },
      { id: 'cin', label: 'Contrast-associated AKI', phase: 'pci', when: '24–72 h', sev: 'moderate', icon: 'kidney', pin: [322, 116],
        signs: ['Creatinine ↑ at 48–72 h, ↓UO'],
        do: ['Hydrate per protocol', 'Hold nephrotoxins; metformin per protocol', 'Monitor creatinine, I&amp;O'] }
    ]
  };

  /* ---------- 8) guided simulator ----------
   * One shared action set; two scenarios. Sequences follow the 2025 ACC/AHA ACS guideline and 2020 AHA ACLS:
   * A) inferior STEMI + RV infarct: 12-lead ≤ 10 min → cath lab (activate as soon as the ECG shows STEMI) → aspirin →
   *    V4R → no nitrates, NS bolus → anticoagulant + P2Y12 per cardiology → symptomatic 3° AV block: atropine → reassess.
   * B) anterior STEMI → VF: 12-lead → cath lab → aspirin → NTG (SBP OK, no PDE-5) → antithrombotics → VF: shock →
   *    CPR 2 min → ROSC: reassess. Wrong choices: patient unchanged in guided mode (engine rule). */
  function v(st) { return { hr: Math.round(st.hr), sbp: Math.round(st.sbp), dbp: Math.round(st.dbp), map: kit().map({ sbp: Math.round(st.sbp), dbp: Math.round(st.dbp) }) }; }
  function now(st) { var x = v(st); return 'HR ' + x.hr + ', BP ' + x.sbp + '/' + x.dbp + ', SpO₂ ' + Math.round(st.spo2) + '%, pain ' + st.pain + '/10'; }
  function setV(st, o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); }
  function events(st) {        // deterministic complications, triggered by progress (never by a wrong pick)
    var msg = '';
    if (st.scn === 'a' && st.cath && st.ac && st.p2y12 && !st.bradyDone) {
      st.brady = true; st.bradyDone = true; setV(st, { hr: 38, sbp: 78, dbp: 48, rhythm: 'chb' }); st.mental = 2;
      msg = ' <b>Monitor alarm:</b> HR 38, 3° AV block with a narrow escape; BP 78/48; dizzy.';
    }
    if (st.scn === 'b' && st.cath && st.ac && st.p2y12 && !st.vfDone) {
      st.arrest = true; st.vfDone = true; setV(st, { rhythm: 'vf' });
      msg = ' <b>Monitor alarm: VF.</b> Unresponsive, no pulse.';
    }
    return msg;
  }
  function assessText(st) {
    if (st.arrest) return 'No pulse: VF on the monitor.';
    return 'Reassessed: ' + now(st) + ', rhythm ' + (st.rhythm === 'chb' ? '3° AV block' : st.paced ? 'paced' : 'sinus') + ', lungs ' + (st.fluid > 1500 ? 'crackles' : 'clear') + (st.scn === 'a' ? ', JVD' : '') + '.';
  }
  var WRONG = {
    o2: function (st) { return 'SpO₂ ' + Math.round(st.spo2) + '%: routine O₂ adds nothing when SpO₂ ≥ 90%. Give it only if &lt; 90% or in distress.'; },
    morphine: 'Opioids only for pain not relieved by nitrates: they drop BP and preload, mask ischemia and delay oral P2Y12 absorption.',
    bb: 'No IV β-blocker now: low BP / bradycardia / shock risk. Oral β-blocker within 24 h only when none of these.',
    defib: 'There is a pulse: never shock a perfusing rhythm.',
    cpr: 'The patient has a pulse: no CPR.',
    epi: 'Not in cardiac arrest.',
    amio: 'No VT / VF now.',
    atropine: function (st) { return 'HR ' + Math.round(st.hr) + ' and no symptomatic bradycardia: atropine only raises O₂ demand.'; },
    pace: 'No symptomatic bradycardia: pacing is not indicated now.',
    assess: 'You know enough to act: do the priority first, then reassess.'
  };
  var WRONG_A = Object.assign({}, WRONG, {
    ntg: 'Inferior STEMI with soft BP, JVD and clear lungs = suspect RV infarct. Nitrates drop preload and can crash the BP.',
    fluid: function (st) { return st.recg ? 'Not now: finish this step first.' : 'Confirm RV involvement first (V4R), then give fluid.'; },
    morphine: 'Morphine drops preload (dangerous with an RV infarct) and delays P2Y12 absorption: only for refractory pain.'
  });
  var WRONG_B = Object.assign({}, WRONG, {
    bb: 'Not the priority: no routine IV β-blocker in acute STEMI (a large anterior MI can tip into HF / shock). Start an oral β-blocker within 24 h if no HF, low output, shock risk or AV block.',
    rightecg: 'Anterior STEMI: right-sided leads add nothing here. Treat and reperfuse.',
    fluid: 'BP is high and the lungs are clear: no fluid needed (a big anterior MI can tip into pulmonary edema).'
  });
  var CATH_WHY = 'STEMI: activate the cath lab now. Primary PCI, FMC-to-device ≤ 90 min.';
  var STEPS_A = [
    { id: 'ecg', label: '12-lead ≤ 10 min', accept: ['ecg12'],
      cue: function (st) { return 'Arrived 2 min ago: crushing chest pressure for 40 min, nauseated, diaphoretic. ' + now(st) + '.'; },
      why: '12-lead within 10 min: ST↑ II, III, aVF (III &gt; II), reciprocal ST↓ I, aVL = inferior STEMI.',
      wrong: { asa: 'Aspirin is right and fast, but the 12-lead comes first: it must be done and read within 10 min.' } },
    { id: 'cath', label: 'Cath lab', accept: ['cath'], anytime: function (st) { return st.ecg; }, ask: 'The ECG shows STEMI. What is the priority call?',
      cue: function (st) { return 'Inferior STEMI on the 12-lead, ' + st.t + ' min since arrival. ' + now(st) + '.'; },
      why: CATH_WHY },
    { id: 'asa', label: 'Aspirin', accept: ['asa'], anytime: true,
      cue: function (st) { return 'Cath lab team on the way. ' + now(st) + '.'; },
      why: 'Aspirin 324 mg chewed: blocks thromboxane A₂ → less platelet aggregation. Give in every ACS without a true allergy.' },
    { id: 'recg', label: 'Right-sided ECG', accept: ['rightecg'], ask: 'Before any nitrate: what do you check?',
      cue: function (st) { return 'Inferior STEMI with ' + now(st) + ', JVD, lungs clear.'; },
      why: 'Every inferior STEMI: record V4R. ST↑ 1.5 mm in V4R = RV infarction (proximal RCA).' },
    { id: 'fluid', label: 'Fluid, no nitrates', accept: ['fluid'],
      cue: function (st) { return 'V4R confirms RV infarct. ' + now(st) + ', JVD, lungs clear.'; },
      why: 'The infarcted RV needs preload: 500 mL NS bolus, then recheck BP and lungs. No nitrates, diuretics or morphine.' },
    { id: 'anti', label: 'Anticoagulant + P2Y12', all: ['ac', 'p2y12'],
      cue: function (st) { return 'After the bolus: ' + now(st) + ', lungs still clear. Antithrombotics next.'; },
      why: { ac: 'UFH IV bolus + infusion (weight-based) per protocol: stops thrombin and fibrin.', p2y12: 'P2Y12 inhibitor per cardiology (e.g., ticagrelor 180 mg): with aspirin = DAPT.' } },
    { id: 'brady', label: 'Treat the block', accept: ['atropine'],
      cue: function (st) { return 'Monitor alarm: ' + now(st) + '. 3° AV block, narrow escape. Dizzy, pale.'; },
      why: 'Symptomatic bradycardia: atropine 1 mg IV (repeat q3–5 min, max 3 mg). Inferior-MI blocks are usually AV-nodal and often respond. No response → pacing.',
      wrong: { pace: 'Pacing is next if atropine fails. With a narrow, AV-nodal escape after an inferior MI, give atropine first.' } },
    { id: 're', label: 'Reassess', accept: ['assess'],
      cue: function (st) { return 'After atropine: ' + now(st) + '.'; },
      why: function (st) { return assessText(st) + ' Keep pads on and pacing ready: the block may return on the way to the cath lab.'; } }
  ];
  var STEPS_B = [
    { id: 'ecg', label: '12-lead ≤ 10 min', accept: ['ecg12'],
      cue: function (st) { return 'Chest pressure for 30 min, diaphoretic. ' + now(st) + ', lungs clear. No PDE-5 inhibitor use.'; },
      why: '12-lead within 10 min: ST↑ V1–V4, reciprocal ST↓ II, III, aVF = anterior STEMI (LAD).',
      wrong: { asa: 'Aspirin is right and fast, but the 12-lead comes first: it must be done and read within 10 min.' } },
    { id: 'cath', label: 'Cath lab', accept: ['cath'], anytime: function (st) { return st.ecg; }, ask: 'The ECG shows STEMI. What is the priority call?',
      cue: function (st) { return 'Anterior STEMI on the 12-lead, ' + st.t + ' min since arrival. ' + now(st) + '.'; },
      why: CATH_WHY },
    { id: 'asa', label: 'Aspirin', accept: ['asa'], anytime: true,
      cue: function (st) { return 'Cath lab team on the way. ' + now(st) + '.'; },
      why: 'Aspirin 324 mg chewed (non-enteric): fastest platelet inhibition.' },
    { id: 'ntg', label: 'Nitroglycerin', accept: ['ntg'],
      cue: function (st) { return 'Ongoing pain: ' + now(st) + '. No RV involvement, no PDE-5 inhibitor.'; },
      why: function (st) { return 'NTG 0.4 mg SL (q5 min, max 3): SBP ≥ 90, HR 50–100, no RV infarct, no PDE-5 → safe. Now ' + now(st) + '.'; },
      wrong: { morphine: 'Nitrates first; opioids only for pain refractory to nitrates (and they delay P2Y12 absorption).' } },
    { id: 'anti', label: 'Anticoagulant + P2Y12', all: ['ac', 'p2y12'],
      cue: function (st) { return 'Pain easing: ' + now(st) + '. Antithrombotics in next.'; },
      why: { ac: 'UFH IV bolus + infusion per protocol.', p2y12: 'P2Y12 inhibitor per cardiology (e.g., ticagrelor 180 mg).' } },
    { id: 'shock', label: 'Shock VF', accept: ['defib'], ok: ['cpr'],
      cue: 'VF on the monitor. Unresponsive, no pulse. Defibrillator at the bedside.', ask: 'What do you do FIRST?',
      why: 'Witnessed VF with a defibrillator ready: shock immediately (biphasic, energy per device).',
      okWhy: { cpr: 'OK: compressions while the pads charge, but shock without delay.' },
      wrong: { epi: 'In VF, shock first. Epinephrine comes after the 2nd shock.', amio: 'Shock first. Amiodarone (or lidocaine) is for VF that persists after the 3rd shock.' } },
    { id: 'cpr', label: 'CPR 2 min', accept: ['cpr'],
      cue: 'Shock delivered.', ask: 'What now?',
      why: 'Resume CPR immediately for 2 min (no pulse check right after the shock). Rhythm check: sinus with a pulse = ROSC.',
      wrong: { defib: 'Do not stack shocks: 2 min of CPR first, then check the rhythm.', epi: 'Epinephrine comes after the 2nd shock: start CPR now.', assess: 'No pulse check right after a shock: CPR first.' } },
    { id: 'rosc', label: 'Post-ROSC', accept: ['assess'],
      cue: function (st) { return 'ROSC: ' + now(st) + '.'; },
      why: function (st) { return assessText(st) + ' Post-ROSC: avoid SBP &lt; 90 / MAP &lt; 65, SpO₂ 92–98%, 12-lead, straight to the cath lab.'; } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: ['pp', ST_TILE, PAIN_TILE], title: 'STEMI simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'STEMI simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Inferior + RV', sub: 'STEMI', bag: 'NS', start: '64-year-old man: crushing chest pressure, nausea, sweating. HR 58, BP 94/60, JVD, lungs clear.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>Door-to-cath-lab call: ' + (st.cathT != null ? st.cathT + ' min' : '—') + '.</b> No nitrates, ' + st.fluid + ' mL NS. <b>Take-home:</b> inferior STEMI → V4R; RV infarct = preload-dependent: fluids, no nitrates; watch for AV block.'; } },
      { id: 'b', label: 'Anterior → VF', sub: 'STEMI', bag: 'NS', start: '58-year-old woman: chest pressure 30 min, sweaty. HR 96, BP 146/90, lungs clear.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>' + st.shocks + ' shock' + (st.shocks === 1 ? '' : 's') + ', ROSC.</b> <b>Take-home:</b> anterior STEMI: NTG if safe, cath lab fast; VF → shock first, then CPR 2 min.'; } }
    ],
    actions: [
      { id: 'ecg12', label: '12-lead ECG', short: '12-lead', icon: 'ecg', kind: 'test', enabled: function (s) { return !s.ecg; } },
      { id: 'asa', label: 'Aspirin 324 mg chewed', short: 'aspirin', icon: 'pill', kind: 'key', enabled: function (s) { return !s.asa; } },
      { id: 'ntg', label: 'Nitroglycerin 0.4 mg SL', short: 'NTG SL', icon: 'pill', kind: 'blood', enabled: function (s) { return s.ntg < 3 && !s.arrest; } },
      { id: 'o2', label: 'Oxygen 4 L NC', short: 'O₂', icon: 'lungs', kind: 'test' },
      { id: 'morphine', label: 'Morphine 4 mg IV', short: 'morphine', icon: 'syringe', kind: 'blood' },
      { id: 'rightecg', label: 'Right-sided ECG (V4R)', short: 'V4R', icon: 'ecg', kind: 'test', enabled: function (s) { return !s.recg; } },
      { id: 'fluid', label: '500 mL NS bolus', short: '500 mL NS', icon: 'drop', kind: 'fluid' },
      { id: 'ac', label: 'Heparin (UFH) per protocol', short: 'UFH', icon: 'syringe', kind: 'key', enabled: function (s) { return !s.ac; } },
      { id: 'p2y12', label: 'P2Y12 inhibitor (per cardiology)', short: 'P2Y12', icon: 'pill', kind: 'key', enabled: function (s) { return !s.p2y12; } },
      { id: 'cath', label: 'Activate cath lab', short: 'cath lab', icon: 'zap', kind: 'key', enabled: function (s) { return !s.cath; } },
      { id: 'bb', label: 'Metoprolol 5 mg IV', short: 'IV metoprolol', icon: 'heart', kind: 'blood' },
      { id: 'atropine', label: 'Atropine 1 mg IV', short: 'atropine', icon: 'syringe', kind: 'blood' },
      { id: 'pace', label: 'Transcutaneous pacing', short: 'pacing', icon: 'pulse', kind: 'test' },
      { id: 'defib', label: 'Defibrillate', short: 'shock', icon: 'bolt', kind: 'blood' },
      { id: 'cpr', label: 'CPR 2 min', short: 'CPR', icon: 'hand', kind: 'blood' },
      { id: 'epi', label: 'Epinephrine 1 mg IV', short: 'epinephrine', icon: 'syringe', kind: 'blood' },
      { id: 'amio', label: 'Amiodarone 300 mg IV', short: 'amiodarone', icon: 'syringe', kind: 'blood' },
      { id: 'assess', label: 'Reassess: vitals, rhythm, lungs, pain', short: 'reassess', icon: 'steth', kind: 'test' }
    ],
    init: function (s) {
      var a = s.id === 'a';
      return { scn: s.id, t: 2, n: 0, ecg: false, ecgT: null, asa: false, ntg: 0, recg: false, rv: a, fluid: 0, ac: false, p2y12: false, cath: false, cathT: null,
        o2: false, morph: false, bb: false, brady: false, bradyDone: false, paced: false, arrest: false, vfDone: false, shocks: 0, rosc: false,
        hr: a ? 58 : 96, sbp: a ? 94 : 146, dbp: a ? 60 : 90, spo2: a ? 95 : 96, rr: a ? 20 : 20, pain: 8, rhythm: 'sinus', stmm: a ? 3 : 3.5, lead: a ? 'III' : 'V2', mental: 2 };
    },
    act: function (st, id) {
      var a = st.scn === 'a', msg = '', sev = 'info', T = { ecg12: 5, asa: 2, ntg: 5, o2: 1, morphine: 3, rightecg: 4, fluid: 15, ac: 3, p2y12: 3, cath: 2, bb: 3, atropine: 3, pace: 4, defib: 1, cpr: 2, epi: 1, amio: 1, assess: 2 };
      st.t += T[id] || 1; st.n += 1;
      if (st.arrest && ['defib', 'cpr', 'epi', 'amio', 'assess'].indexOf(id) < 0) return { text: 'No pulse: <b>VF</b>. Defibrillate and start CPR first.', sev: 'critical' };
      if (id === 'ecg12') {
        st.ecg = true; st.ecgT = st.t;
        msg = '12-lead at ' + st.t + ' min: ' + (a ? '<b>ST↑ II, III, aVF</b> (III &gt; II), ST↓ I, aVL = <b>inferior STEMI</b>.' : '<b>ST↑ V1–V4</b>, ST↓ II, III, aVF = <b>anterior STEMI</b>.');
        sev = 'severe';
      } else if (id === 'asa') { st.asa = true; msg = 'Aspirin 324 mg chewed.'; sev = 'normal'; }
      else if (id === 'ntg') {
        if (a) { st.ntg += 1; setV(st, { sbp: st.sbp - 24, dbp: st.dbp - 14, hr: st.hr + 6 }); st.pain = Math.max(0, st.pain - 1); msg = '<b>NTG in an RV infarct: BP crashed to ' + v(st).sbp + '/' + v(st).dbp + '.</b> Stop nitrates; NS bolus; notify.'; sev = 'critical'; }
        else if (st.sbp < 90) { return { text: 'SBP ' + v(st).sbp + ' &lt; 90: hold NTG.', sev: 'moderate' }; }
        else { st.ntg += 1; setV(st, { sbp: st.sbp - 10, dbp: st.dbp - 5 }); st.pain = Math.max(2, st.pain - 2); msg = 'NTG 0.4 mg SL #' + st.ntg + ': pain ' + st.pain + '/10, BP ' + v(st).sbp + '/' + v(st).dbp + '.'; sev = 'normal'; }
      } else if (id === 'o2') {
        st.o2 = true; st.spo2 = Math.min(100, st.spo2 + 2);
        msg = st.spo2 - 2 >= 90 ? 'O₂ on: SpO₂ ' + Math.round(st.spo2) + '%. Not needed when SpO₂ ≥ 90%.' : 'O₂ on for hypoxemia.'; sev = st.spo2 - 2 >= 90 ? 'moderate' : 'normal';
      } else if (id === 'morphine') {
        st.morph = true; st.pain = Math.max(1, st.pain - 3); setV(st, { sbp: st.sbp - (a ? 12 : 8), dbp: st.dbp - (a ? 8 : 4), rr: st.rr - 2 });
        msg = 'Morphine 4 mg IV: pain ' + st.pain + '/10, BP ' + v(st).sbp + '/' + v(st).dbp + '. May delay P2Y12 absorption.'; sev = 'moderate';
      } else if (id === 'rightecg') {
        st.recg = true;
        if (a) { setV(st, { sbp: st.sbp - 6, dbp: st.dbp - 4 }); msg = 'V4R: <b>ST↑ 1.5 mm = RV infarction.</b> Preload-dependent: no nitrates; fluid for hypotension.'; sev = 'severe'; }
        else msg = 'V4R: no ST↑. No RV involvement.';
      } else if (id === 'fluid') {
        st.fluid += 500;
        if (a) { setV(st, { sbp: Math.min(118, st.sbp + 12), dbp: Math.min(74, st.dbp + 8), hr: st.brady ? st.hr : Math.max(60, st.hr + 2) }); msg = '+500 mL NS: BP ' + v(st).sbp + '/' + v(st).dbp + ', lungs ' + (st.fluid > 1500 ? 'crackles: stop' : 'clear') + '.'; sev = st.fluid > 1500 ? 'moderate' : 'normal'; }
        else { setV(st, { sbp: st.sbp + 4, dbp: st.dbp + 2, rr: st.rr + (st.fluid > 500 ? 3 : 0), spo2: st.spo2 - (st.fluid > 500 ? 3 : 0) }); msg = '+500 mL NS: not needed; ' + (st.fluid > 500 ? 'crackles at the bases now.' : 'watch the lungs.'); sev = 'moderate'; }
      } else if (id === 'ac') { st.ac = true; msg = 'UFH IV bolus + infusion per protocol.'; sev = 'normal'; }
      else if (id === 'p2y12') { st.p2y12 = true; msg = 'Ticagrelor 180 mg PO (per cardiology).'; sev = 'normal'; }
      else if (id === 'cath') { st.cath = true; st.cathT = st.t; msg = 'Cath lab activated at ' + st.t + ' min (goal: device ≤ 90 min).'; sev = 'normal'; }
      else if (id === 'bb') {
        st.bb = true; setV(st, { hr: Math.max(30, st.hr - 14), sbp: st.sbp - 12, dbp: st.dbp - 8 });
        msg = 'IV metoprolol: HR ' + v(st).hr + ', BP ' + v(st).sbp + '/' + v(st).dbp + '. ' + (a ? '<b>Worse brady + hypotension.</b>' : 'No routine IV β-blocker in acute STEMI.'); sev = a ? 'critical' : 'moderate';
      } else if (id === 'atropine') {
        if (st.brady) { st.brady = false; setV(st, { hr: 68, sbp: 104, dbp: 66, rhythm: 'sinus' }); st.mental = 1; msg = 'Atropine 1 mg IV: sinus 68, BP 104/66. Dizziness gone.'; sev = 'normal'; }
        else { setV(st, { hr: st.hr + 22 }); msg = 'Atropine without symptomatic bradycardia: HR ' + v(st).hr + ' → more O₂ demand.'; sev = 'moderate'; }
      } else if (id === 'pace') {
        if (st.brady) { st.brady = false; st.paced = true; setV(st, { hr: 70, sbp: 102, dbp: 64, rhythm: 'sinus', rhythmLabel: 'Paced 70' }); st.mental = 1; msg = 'Transcutaneous pacing at 70 with capture: BP 102/64. Sedation / analgesia; check capture and pulse.'; sev = 'normal'; }
        else return { text: 'No symptomatic bradycardia: pacing not indicated.', sev: 'moderate' };
      } else if (id === 'defib') {
        if (!st.arrest) return { text: 'There is a pulse: never shock a perfusing rhythm.', sev: 'critical' };
        st.shocks += 1; msg = 'Shock #' + st.shocks + ' delivered. Resume CPR immediately.'; sev = 'severe';
      } else if (id === 'cpr') {
        if (!st.arrest) return { text: 'There is a pulse: no CPR.', sev: 'moderate' };
        if (st.shocks > 0) { st.arrest = false; st.rosc = true; setV(st, { rhythm: 'sinus', hr: 108, sbp: 98, dbp: 62, spo2: 94, rr: 16, pain: 0 }); st.mental = 3; msg = 'CPR 2 min → rhythm check: sinus with a pulse. <b>ROSC.</b>'; sev = 'normal'; }
        else { msg = 'CPR 2 min: still VF. <b>Shock now.</b>'; sev = 'critical'; }
      } else if (id === 'epi') {
        if (st.arrest) { msg = 'Epinephrine 1 mg IV (q3–5 min): in VF, after the 2nd shock.'; sev = 'moderate'; }
        else { setV(st, { hr: st.hr + 30, sbp: st.sbp + 40, dbp: st.dbp + 20 }); msg = 'Epinephrine 1 mg IV with a pulse: HR ' + v(st).hr + ', BP ' + v(st).sbp + '/' + v(st).dbp + '. Dangerous.'; sev = 'critical'; }
      } else if (id === 'amio') {
        msg = st.arrest ? 'Amiodarone 300 mg IV: for VF / pVT that persists after the 3rd shock.' : 'No VT / VF: amiodarone not indicated.'; sev = 'moderate';
      } else if (id === 'assess') { return { text: assessText(st), sev: st.arrest || st.brady || st.sbp < 90 ? 'severe' : 'info' }; }
      var ev = events(st);
      if (ev) sev = 'critical';
      return { text: msg + ev, sev: sev };
    },
    derive: function (st) {
      var a = st.scn === 'a', vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.rr, pleth: st.sbp < 90 ? 0.5 : 0.85, rhythm: st.rhythm, rhythmLabel: st.rhythmLabel, st: st.arrest ? 0 : st.stmm, lead: st.arrest ? 'II' : st.lead, pain: st.arrest ? 0 : st.pain };
      if (!st.paced) delete vt.rhythmLabel;
      var over = st.fluid > 1500 || (!a && st.fluid > 500);
      var p = { pallor: 0.45, sweat: 0.85, mental: st.mental, neck: a ? 0.85 : 0, urine: 0.4, conc: 0.4, crackles: over ? 0.8 : 0 };
      if (st.sbp < 90 || st.brady) { p.pallor = 0.7; p.mental = Math.max(p.mental, 2); }
      if (st.arrest) { p = { pallor: 0.95, cyan: 0.8, mental: 4, sweat: 0.3, neck: 0.2, urine: 0.3, conc: 0.5 }; vt.spo2 = 70; vt.rr = 4; }
      if (st.rosc) { p.mental = 3; p.sweat = 0.5; }
      var alerts = [];
      if (st.arrest) alerts.push({ sev: 'critical', text: '<b>VF, no pulse:</b> defibrillate, CPR 2 min, ACLS.' });
      if (st.brady) alerts.push({ sev: 'critical', text: '<b>Symptomatic 3° AV block:</b> atropine; pacing if no response.' });
      if (!st.ecg && st.t >= 10) alerts.push({ sev: 'severe', text: 'No 12-lead yet: goal is <b>≤ 10 min</b> from arrival.' });
      if (st.ecg && !st.cath) alerts.push({ sev: 'severe', text: 'STEMI: <b>activate the cath lab</b> (device ≤ 90 min).' });
      if (a && st.ecg && !st.recg) alerts.push({ sev: 'moderate', text: 'Inferior STEMI: record <b>V4R</b> before any nitrate.' });
      if (a && st.ntg) alerts.push({ sev: 'critical', text: 'Nitrate given in an RV infarct: <b>fluid bolus</b>, no more nitrates.' });
      if (!st.arrest && st.sbp < 90 && !st.brady) alerts.push({ sev: 'severe', text: 'SBP &lt; 90: ' + (a ? 'RV infarct → <b>NS bolus</b>.' : 'look for the cause; no nitrates.') });
      if (over) alerts.push({ sev: 'moderate', text: 'Crackles: <b>stop fluids</b>, reassess.' });
      if (st.rosc) alerts.push({ sev: 'normal', text: 'ROSC: keep MAP ≥ 65, SpO₂ 92–98%, 12-lead, cath lab.' });
      var trop = Math.round(68 + st.t * 2.2);
      return {
        vitals: vt, patient: p, alerts: alerts,
        labs: [
          { label: 'hs-cTnT', value: trop + ' ng/L', dir: 'high', sev: trop > 100 ? 'critical' : 'moderate' },
          { label: 'K⁺', value: '4.1', dir: 'low', sev: 'normal' },
          { label: 'Mg²⁺', value: '2.0', dir: 'low', sev: 'normal' },
          { label: 'Cr', value: '1.0', dir: 'high', sev: 'normal' }
        ],
        totals: [{ label: 'since arrival', value: st.t + ' min' }, { label: 'NS', value: st.fluid + ' mL' }, { label: 'NTG', value: st.ntg + ' SL' }]
      };
    },
    checks: [
      { label: '12-lead ≤ 10 min', hint: function (vv, st) { return st.ecg ? 'Done at ' + st.ecgT + ' min' : 'Not yet (' + st.t + ' min)'; }, test: function (vv, st) { return st.ecg ? st.ecgT <= 10 : st.t <= 10 ? null : false; } },
      { label: 'Aspirin chewed', hint: '162–325 mg', test: function (vv, st) { return st.asa ? true : null; } },
      { label: 'Cath lab activated', hint: function (vv, st) { return st.cath ? 'At ' + st.cathT + ' min' : 'Device ≤ 90 min'; }, test: function (vv, st) { return st.cath ? true : st.ecg ? false : null; } },
      { label: 'Nitrate safe?', hint: function (vv, st) { return st.scn === 'a' ? (st.recg ? 'No: RV infarct' : 'Check V4R first') : vv.sbp >= 90 ? 'Yes: SBP ≥ 90, HR 50–100, no PDE-5' : 'No: SBP < 90'; }, test: function () { return null; } },
      { label: 'SBP ≥ 90', hint: 'MAP ≥ 65', test: function (vv, st) { return !st.arrest && vv.sbp >= 90; } },
      { label: 'SpO₂ ≥ 90%', hint: 'O₂ only if < 90%', test: function (vv, st) { return !st.arrest && vv.spo2 >= 90; } },
      { label: 'Perfusing rhythm', hint: function (vv, st) { return st.arrest ? 'VF!' : st.brady ? '3° AV block' : 'Yes'; }, test: function (vv, st) { return !st.arrest && !st.brady; } }
    ]
  };

  /* ---------- 9) quiz ---------- */
  D.quiz = [
    { tag: 'Priority', plan: [TP.acs, TP.emerg],
      q: 'A 62-year-old reports 30 minutes of substernal pressure radiating to the jaw, with diaphoresis. Which action is the nurse\'s highest PRIORITY on arrival?',
      options: ['Obtain and read a 12-lead ECG within 10 minutes', 'Draw a troponin and wait for the result before treating', 'Give morphine 4 mg IV for the pain', 'Apply oxygen at 4 L/min by nasal cannula'], answer: 0,
      why: 'The 12-lead decides STEMI vs NSTE-ACS and the reperfusion path, so it is done and read within 10 min. Troponin lags; O₂ only if SpO₂ < 90%; opioids only for refractory pain.' },
    { tag: 'ECG territory', plan: [TP.acs, TP.rhythm],
      q: 'A 12-lead shows 3 mm ST elevation in II, III and aVF, with ST depression in I and aVL. Which coronary artery is MOST likely occluded?',
      options: ['Left anterior descending', 'Right coronary artery', 'Left main', 'First diagonal'], answer: 1,
      why: 'Inferior STEMI (II, III, aVF) is usually the RCA (sometimes the LCx); I and aVL show the reciprocal change. Next: V4R for RV involvement.' },
    { type: 'monitor', tag: 'RV infarct', plan: [TP.acs, TP.hemo], vitals: { hr: 54, sbp: 84, dbp: 54, spo2: 96, rr: 20, cvp: 16, pawp: 8 }, extras: ['cvp', 'pawp'],
      q: 'A patient with an inferior STEMI has the values shown, JVD and clear lungs; V4R shows 1.5 mm ST elevation. Which order should the nurse anticipate FIRST?',
      options: ['Nitroglycerin 0.4 mg SL', 'IV 0.9% sodium chloride bolus', 'Furosemide 40 mg IV', 'Morphine 4 mg IV'], answer: 1,
      why: 'RV infarction: the RV is preload-dependent (high CVP, low PAWP, clear lungs). Give volume. Nitrates, diuretics and morphine drop preload and can crash the BP.' },
    { tag: 'Nitrates', plan: [TP.acs, TP.meds],
      q: 'A patient with ongoing ischemic chest pain has a nitroglycerin 0.4 mg SL order. Which finding should make the nurse HOLD the dose and notify the provider?',
      options: ['BP 132/78, HR 88', 'Took sildenafil 12 hours ago', 'Pain still 6/10 after the first dose', 'Headache after the first dose'], answer: 1,
      why: 'PDE-5 inhibitor + nitrate → profound hypotension (sildenafil/vardenafil within 24 h, tadalafil within 48 h). Persistent pain is a reason to repeat (up to 3 doses); headache is an expected side effect.' },
    { tag: 'Posterior MI', plan: [TP.acs, TP.rhythm],
      q: 'A patient with chest pain has 2 mm horizontal ST depression in V1–V3 with tall R waves and upright T waves. What should the nurse do NEXT?',
      options: ['Repeat the troponin in 6 hours', 'Record posterior leads V7–V9', 'Treat it as stable angina', 'Record lead V4R only'], answer: 1,
      why: 'ST depression in V1–V3 can be the mirror image of a posterior STEMI. ST elevation ≥ 0.5 mm in V7–V9 confirms a STEMI-equivalent that needs emergent reperfusion.' },
    { tag: 'Heart block', plan: [TP.dys, TP.mPace],
      q: 'On day 1 after a large anterior STEMI, the monitor shows third-degree AV block with a wide-QRS escape at 34/min. BP 76/40 and the patient is confused. Which intervention should the nurse anticipate as the PRIORITY?',
      options: ['Transcutaneous pacing', 'Adenosine 6 mg rapid IV push', 'Digoxin 0.25 mg IV', 'Metoprolol 5 mg IV'], answer: 0,
      why: 'Blocks after an anterior MI are infranodal (wide escape) and unstable; atropine rarely helps. Pace now: transcutaneous, then transvenous.' },
    { tag: 'Mechanical complication', plan: [TP.acs, TP.struct],
      q: 'Three days after an inferior-posterior MI, a patient develops sudden dyspnea, crackles to the apices, BP 84/50 and a new holosystolic murmur at the apex radiating to the axilla. The PAWP tracing shows large V waves. Which complication is MOST likely?',
      options: ['Ventricular septal rupture', 'Papillary muscle rupture', 'Dressler syndrome', 'Right ventricular infarction'], answer: 1,
      why: 'Acute mitral regurgitation from papillary-muscle rupture (the posteromedial muscle has a single blood supply). VSR gives a harsh murmur at the left sternal border and an O₂ step-up from RA to PA.' },
    { tag: 'Tamponade', plan: [TP.tamp, TP.emerg, TP.mPeri],
      q: 'Five days after a first STEMI, a 74-year-old woman suddenly becomes hypotensive with JVD and muffled heart sounds. The monitor shows sinus rhythm but no pulse is palpable. Along with CPR, which intervention should the nurse anticipate IMMEDIATELY?',
      options: ['Defibrillation', 'Emergency pericardiocentesis', 'Amiodarone 300 mg IV', 'Fluid restriction'], answer: 1,
      why: 'Free-wall rupture → hemopericardium → tamponade (Beck triad) → PEA. Relieve the tamponade (pericardiocentesis, emergency surgery). PEA is not shockable.' },
    { tag: 'Troponin', plan: TP.acs,
      q: 'A patient arrives 45 minutes after chest pain began. The first high-sensitivity troponin is below the 99th percentile and the ECG is nondiagnostic. What is the BEST next step?',
      options: ['Discharge: MI is ruled out', 'Repeat hs-troponin at 1–2 hours and repeat the ECG if symptoms persist', 'Recheck troponin in 12 hours', 'Order a CK-MB instead'], answer: 1,
      why: 'Troponin can still be normal this early. Serial hs-troponin (0 and 1–2 h) detects the rise; repeat ECGs while pain persists.' },
    { tag: 'Fibrinolytics', plan: [TP.acs, TP.meds],
      q: 'A STEMI patient at a hospital without PCI is being evaluated for fibrinolytic therapy. Which history is an ABSOLUTE contraindication?',
      options: ['Ischemic stroke 2 months ago', 'BP 168/96 on arrival', 'Currently menstruating', 'Age 79'], answer: 0,
      why: 'Ischemic stroke within 3 months is absolute. SBP > 180 or DBP > 110 would be relative; menses and age alone are not contraindications.' },
    { tag: 'Time goals', plan: TP.acs,
      q: 'A STEMI patient arrives at a hospital without PCI 2 hours after symptom onset. Transfer to the nearest PCI center will take 150 minutes. Which plan is MOST appropriate?',
      options: ['Transfer for primary PCI without other reperfusion', 'Fibrinolytic within 30 minutes of arrival, then transfer', 'Admit and repeat troponin in 3 hours', 'Fibrinolytic only if pain persists after 6 hours'], answer: 1,
      why: 'When first-medical-contact-to-device time will exceed 120 min, give a fibrinolytic within 30 min (no contraindications), then transfer for angiography (2–24 h, or immediately if reperfusion fails or shock develops).' },
    { tag: 'After PCI', plan: [TP.cath, TP.mCath],
      q: 'Four hours after PCI through the right femoral artery, a patient reports new back and flank pain. HR 118, BP 86/50; the groin is soft with no hematoma. Which complication is MOST likely?',
      options: ['Retroperitoneal bleeding', 'Contrast-associated acute kidney injury', 'Stent thrombosis', 'Vasovagal reaction'], answer: 0,
      why: 'Retroperitoneal bleeding often has no groin hematoma: back/flank pain, hypotension, tachycardia. Notify STAT, lie flat, volume/blood, hold anticoagulant per orders, CT.' },
    { tag: 'Type 2 MI', plan: [TP.acs, TP.hemo],
      q: 'A patient in septic shock has HR 142, BP 84/50, Hgb 6.4 g/dL and a rising troponin. Coronary angiography last year showed no significant disease. Which intervention BEST addresses the cause of the troponin rise?',
      options: ['Activate the cath lab', 'Give a P2Y12 inhibitor and heparin', 'Correct the supply–demand imbalance: anemia, hypotension, tachycardia', 'Give IV metoprolol to slow the heart rate'], answer: 2,
      why: 'Type 2 MI: an O₂ supply–demand mismatch without acute plaque rupture. Fix the cause (transfuse per orders, restore BP, treat sepsis). A β-blocker in shock is harmful.' },
    { tag: 'Beta-blocker', plan: [TP.meds, TP.early],
      q: 'A patient with an anterior STEMI has HR 112, BP 94/60, bibasilar crackles, an S3 and SpO₂ 90%. Metoprolol 5 mg IV is ordered. What is the nurse\'s BEST action?',
      options: ['Give it slowly over 5 minutes', 'Hold it and clarify: signs of heart failure and shock risk', 'Give it only if the HR stays above 100', 'Give the same dose orally instead'], answer: 1,
      why: 'β-blockers are avoided with HF, a low-output state or risk of cardiogenic shock: the tachycardia may be compensating. Early oral β-blocker is for patients without these signs.' },
    { tag: 'VF', plan: [TP.dys, TP.rhythm, TP.emerg],
      q: 'A monitored patient 6 hours after a STEMI suddenly becomes unresponsive; the monitor shows ventricular fibrillation. A defibrillator is at the bedside. What should the nurse do FIRST?',
      options: ['Defibrillate', 'Give epinephrine 1 mg IV', 'Give amiodarone 300 mg IV', 'Record a 12-lead ECG'], answer: 0,
      why: 'Witnessed VF with a defibrillator ready: shock immediately, then CPR for 2 min. Epinephrine after the 2nd shock; amiodarone or lidocaine for refractory VF.' }
  ];

  /* ---------- 10) references ---------- */
  D.refs = {
    list: [
      'Rao SV, O\'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI guideline for the management of patients with acute coronary syndromes: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2025;151(13):e771-e862. Also published in J Am Coll Cardiol. 2025.',
      'Thygesen K, Alpert JS, Jaffe AS, et al. Fourth universal definition of myocardial infarction (2018). Circulation. 2018;138(20):e618-e651.',
      'O\'Gara PT, Kushner FG, Ascheim DD, et al. 2013 ACCF/AHA guideline for the management of ST-elevation myocardial infarction. Circulation. 2013;127(4):e362-e425.',
      'Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR guideline for the evaluation and diagnosis of chest pain. Circulation. 2021;144(22):e368-e454.',
      'Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: adult basic and advanced life support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16 suppl 2):S366-S468.',
      'American Heart Association. 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Perpetua EM, Keegan P. Cardiac Nursing. 7th ed. Philadelphia, PA: Lippincott Williams & Wilkins; 2021.',
      'Jacobson C, Marzin K, Weber C. Cardiovascular Nursing Practice: Cardiac Arrhythmias and 12 Lead ECG Interpretation. 3rd ed. Cardiovascular Nursing Education Associates; 2021.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Time goals, drug choices and STEMI criteria follow the 2025 ACC/AHA ACS guideline and the Fourth Universal Definition of MI. Fibrinolytic and nitrate contraindication lists follow the 2013 ACCF/AHA STEMI guideline tables. ACLS steps follow the AHA guidelines. Verify against current editions and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
