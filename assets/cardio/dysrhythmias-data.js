/*
 * Dysrhythmias — page data for ShockUI + CardioUI (formats: notes at the top of assets/shock/shock.js and
 * assets/cardio/cardio.js, incl. the "part 5" block at its end: rhythm library, strips, conduction, rtools, acls, shocks,
 * pacer) + LessonUI. Fields marked "html" there may contain simple inline HTML.
 * Clinical source of truth: 2020 AHA Guidelines for CPR and ECC, adult BLS/ALS (Panchal 2020) + 2023 AHA focused update
 * on adult ACLS (Perman 2024) + 2025 AHA Guidelines for CPR and ECC (Circulation 2025: first synchronized shock AF ≥ 200 J, flutter 200 J,
 * narrow-complex 100 J, monomorphic VT 100 J per its electrical cardioversion algorithm; IV before
 * IO); 2023 ACC/AHA/ACCP/HRS atrial fibrillation guideline (Joglar 2024); 2015 ACC/AHA/HRS SVT
 * guideline (Page 2016); 2018 ACC/AHA/HRS bradycardia guideline (Kusumoto 2019); 2017 AHA/ACC/HRS ventricular
 * arrhythmia / SCD guideline (Al-Khatib 2018); AHA practice standards for ECG monitoring (Sandau 2017); AHA/ACCF torsades
 * prevention statement (Drew 2010); AACN Core Curriculum (Hartjes 2023) and AACN Procedure Manual (Johnson 2023).
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026,
 * Adult CCRN Test Plan. Teaching values only; energies and doses are typical adult values (device / protocol specific).
 * Fictional patients.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }
  var RH = window.CardioUI && window.CardioUI.rhythm;
  function fig(id, rate, label) { return RH ? RH.strip(id, { rate: rate, label: label }) : ''; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '10. Dysrhythmias' }],
    end: 'Done with dysrhythmias?',
    next: { label: 'Heart failure', href: 'heart-failure.html' },
    endLinks: [{ label: 'Related: Conduction defects (long QT, WPW, BBB, Brugada)', href: 'conduction-defects.html', icon: 'ecg' },
      { label: 'Related: Cardiac trauma (commotio cordis → VF)', href: 'cardiac-trauma.html', icon: 'zap' },
      { label: 'Related: Thyroid disorders (storm, fast AF, amiodarone)', href: '../endocrine/thyroid-disorders.html', icon: 'gland' },
      { label: 'Skill: EKG for nurses (read the strip, act fast)', href: 'ekg.html', icon: 'ecg' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Dysrhythmias',
    lead: 'Read the strip, decide stable or unstable, then fix it: drugs, shocks or pacing.',
    eyebrow: 'CCRN test plan · Cardiovascular 10',
    format: { type: 'full', min: 60 },
    hero: ['#0b2545', '#173f73', '#d32f2f'],
    chips: [
      { label: 'PR', nl: '0.12–0.20 s' }, { label: 'QRS', nl: '< 0.12 s' }, { label: 'QTc', nl: '< 0.45–0.46 s' },
      'Unstable → shock or pace', 'Stable → drugs'
    ],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: inside the conduction system', sub: 'Narrated 3D tour: one heartbeat, then what goes wrong.', components: ['journey'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside: stable or unstable?', sub: 'The first ACLS question. Pick a patient, tap the numbered chips.', components: ['bedside'] },
      { id: 'basics', nav: 'Rhythm basics', title: 'Inside the heart: rhythm basics', sub: 'Watch the impulse travel. Tap a wave to measure it. Then the tools.', components: ['conduction', 'rtools'] },
      { id: 'explorer', nav: 'Strips', title: 'Rhythm-strip explorer', sub: 'Pick an origin, then a rhythm. Then play "Name that rhythm".', components: ['strips'] },
      { id: 'acls', nav: 'Fix it: ACLS', title: 'Fix it: ACLS decisions', sub: 'Tap your way through each algorithm.', components: ['acls'] },
      { id: 'electrical', nav: 'Shocks', title: 'Electrical therapy: defibrillate or synchronize?', sub: 'Run the defibrillator: SYNC → Charge → Clear → Shock.', components: ['shocks'] },
      { id: 'pacing', nav: 'Pacing', title: 'Pacing lab', sub: 'Turn the knobs, troubleshoot the strips, pace through the skin.', components: ['pacer'] },
      { id: 'meds', nav: 'Drugs', title: 'Antiarrhythmics and ACLS drugs', sub: 'Flip a card: Give on the front, Hold if on the back.', components: ['meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Dysrhythmia simulator', sub: 'Three patients: AF that turns unstable, complete heart block, VF arrest.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions, many with a strip. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-dysrhythmias.html?embed=1',
    href: 'journey-dysrhythmias.html',
    title: '3D animation: inside the conduction system',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    dys: 'Dysrhythmias',
    cond: 'Myocardial conduction system defects (e.g., prolonged QT interval, Wolff-Parkinson-White)',
    surg: 'Cardiac surgery',
    lytes: 'Fluid and electrolyte imbalances',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    alarm: 'Manage device alarms based on change in patient condition',
    resp: 'Evaluate patient’s response to interventions',
    fe: 'Manage patient fluid and electrolyte balance',
    mPace: 'temporary pacing',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    sed: 'sedation',
    proc: 'procedural care',
    collab: 'Collaboration'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['10. ' + TP.dys, '13. ' + TP.cond, '4. ' + TP.surg] },
      { label: 'Multisystem', icon: 'grid', items: ['8. ' + TP.lytes] },
      { label: 'Nursing actions', icon: 'check', items: [TP.rhythm, TP.hemo, TP.early, TP.emerg, TP.alarm, TP.resp, TP.fe] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mPace, TP.meds, TP.sed, TP.proc] },
      { label: 'Professional caring', icon: 'star', items: ['D. ' + TP.collab] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Cardiovascular is 13% of the exam.'
  };

  /* ---------- 1) bedside: stable vs unstable ---------- */
  var RANGES = { hr: { lo: 50, hi: 110, critLo: 40, critHi: 150 } };
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'the decision',
    monitorTitle: 'Telemetry · Bed 4',
    bagLabel: 'NS',
    mapTarget: 65,
    ranges: RANGES,
    extras: ['pp', 'temp', 'uo'],
    teaching: '<b>Rate alone does not decide.</b> Ask: is THIS rhythm causing <b>hypotension, altered mental status, signs of shock, ischemic chest discomfort or acute heart failure</b>? Any one = <b>unstable</b> → electricity (shock if fast, pace if slow). None = <b>stable</b> → 12-lead, find the cause, drugs.',
    signsTitle: 'The 5 signs of instability',
    signsIcon: 'warn',
    infoRows: [{ key: 'rhythm', label: 'Rhythm' }, { key: 'signs', label: 'Instability signs' }, { key: 'decision', label: 'Decision' }, { key: 'action', label: 'First action' }],
    stages: [
      { id: 'fs', label: 'SVT 180, stable', short: 'Fast', sub: 'stable', col: 'Fast ✓', sev: 'moderate',
        vitals: { hr: 180, sbp: 124, dbp: 78, spo2: 97, rr: 20, temp: 36.8, pleth: 0.75, rhythm: 'svt', uo: 50 },
        patient: { pallor: 0.15, sweat: 0.2, mental: 0, crackles: 0, neck: 0.1, urine: 0.5, conc: 0.3, rr: 20 },
        info: { rhythm: 'Regular narrow-complex tachycardia 180 (SVT)', signs: 'None: palpitations only', decision: 'Stable', action: 'Vagal maneuver → adenosine 6 mg rapid push' } },
      { id: 'fu', label: 'SVT 180, unstable', short: 'Fast', sub: 'unstable', col: 'Fast ✗', sev: 'critical',
        vitals: { hr: 180, sbp: 76, dbp: 50, spo2: 89, rr: 28, temp: 36.6, pleth: 0.3, rhythm: 'svt', uo: 10 },
        patient: { pallor: 0.75, sweat: 0.85, mottle: 0.2, cyan: 0.2, mental: 2, crackles: 0.6, neck: 0.5, urine: 0.15, conc: 0.7, rr: 28 },
        info: { rhythm: 'Same SVT 180', signs: 'BP 76/50, confused, chest pressure, crackles', decision: 'Unstable', action: 'Synchronized cardioversion (sedate if time)' } },
      { id: 'ss', label: 'Sinus brady 46, stable', short: 'Slow', sub: 'stable', col: 'Slow ✓', sev: 'mild',
        vitals: { hr: 46, sbp: 118, dbp: 70, spo2: 97, rr: 14, temp: 36.7, pleth: 0.8, rhythm: 'sbrady', uo: 55 },
        patient: { pallor: 0.1, sweat: 0, mental: 0, crackles: 0, neck: 0.1, urine: 0.55, conc: 0.3, rr: 14 },
        info: { rhythm: 'Sinus bradycardia 46 (on metoprolol)', signs: 'None: alert, warm, BP normal', decision: 'Stable', action: 'Monitor; review meds (β-blocker); find the cause' } },
      { id: 'su', label: '3rd-degree block 35, unstable', short: 'Slow', sub: 'unstable', col: 'Slow ✗', sev: 'critical',
        vitals: { hr: 35, sbp: 72, dbp: 40, spo2: 91, rr: 24, temp: 36.6, pleth: 0.3, rhythm: 'chb3', uo: 8 },
        patient: { pallor: 0.7, sweat: 0.8, mottle: 0.25, mental: 2, crackles: 0.45, neck: 0.4, urine: 0.12, conc: 0.75, rr: 24 },
        info: { rhythm: 'Complete heart block, wide escape 35', signs: 'BP 72/40, near-syncope, confused, cool', decision: 'Unstable', action: 'Atropine 1 mg (don\'t wait) → transcutaneous pacing' } }
    ],
    signs: [
      { label: 'Hypotension', at: [1, 3], late: true },
      { label: 'Altered mental status', at: [1, 3] },
      { label: 'Signs of shock (cool, clammy, ↓ UO)', at: [1, 3] },
      { label: 'Ischemic chest discomfort', at: [1] },
      { label: 'Acute heart failure (crackles, ↓ SpO₂)', at: [1, 3] },
      { label: 'Palpitations, anxiety (not instability)', at: [0, 1] }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 78, ax: 190, ay: 116, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['New confusion, agitation, near-syncope = brain not perfused', 'Ask: "Do you feel faint?"'],
        now: ['Alert, anxious: "my heart is racing"', 'Confused, slow to answer', 'Alert, oriented', 'Near-syncope, confused'] },
      { id: 'chest', x: 236, y: 300, ax: 258, ay: 205, icon: 'heart', title: 'Chest discomfort', short: 'Chest pain',
        look: ['Fast rates shorten diastole: less coronary filling, more O₂ demand', 'Ischemic pressure, new ST depression = instability'],
        now: ['None', 'Crushing chest pressure 7/10', 'None', 'None'] },
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin: signs of shock', short: 'Skin',
        look: ['Cool, clammy, pale or mottled', 'Cap refill > 3 s, weak thready pulse, narrow pulse pressure'],
        now: ['Warm, pink', 'Cool, clammy, pale', 'Warm, pink', 'Cool, mottled knees'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'steth', title: 'Lungs: acute heart failure', short: 'Crackles',
        look: ['New crackles, ↓ SpO₂, dyspnea, pink frothy sputum', 'Too fast to fill or too slow to pump → backs up'],
        now: ['Clear', 'Crackles at both bases, SpO₂ 89%', 'Clear', 'Bibasilar crackles'] },
      { id: 'urine', x: 470, y: 330, ax: 396, ay: 330, icon: 'drop', title: 'Urine output', short: 'Urine',
        look: ['< 0.5 mL/kg/h = kidneys underperfused'],
        now: ['50 mL/h', '10 mL/h, dark', '55 mL/h', '8 mL/h'] },
      { id: 'mon', x: 560, y: 52, icon: 'ecg', title: 'Monitor: rhythm + 12-lead', short: '12-lead',
        look: ['Confirm in 2 leads; print a strip', '12-lead if it does not delay care of an unstable patient'],
        now: ['Narrow, regular, 180, no visible P', 'Same SVT 180; ST depression', 'Sinus 46, PR 0.18', 'P waves march through, wide escape 35'] }
    ]
  };

  /* ---------- 2) inside the heart: conduction + tools ---------- */
  D.conduction = {
    intro: 'SA node → atria → AV node (the pause) → His → bundle branches → Purkinje → ventricles.',
    waves: [
      { id: 'p', label: 'P', norm: '≤ 0.11 s, upright in II', parts: ['sa', 'atria'], text: 'SA node fires, both atria depolarize. One upright P before every QRS = the impulse started in the sinus node.' },
      { id: 'pr', label: 'PR', norm: '0.12–0.20 s', parts: ['atria', 'av'], text: 'Start of P to start of QRS: atria + the <b>AV node delay</b>. &gt; 0.20 s = 1st-degree block. &lt; 0.12 s = junctional or pre-excitation (WPW: delta wave).' },
      { id: 'qrs', label: 'QRS', norm: '< 0.12 s', parts: ['his', 'bb', 'purk', 'vent'], text: 'His → bundle branches → Purkinje → ventricles depolarize. <b>≥ 0.12 s = wide</b>: ventricular origin, bundle branch block, paced, hyperkalemia.' },
      { id: 'st', label: 'ST', norm: 'flat (isoelectric)', parts: ['vent'], text: 'Ventricles fully depolarized (plateau). ST elevation or depression ≥ 1 mm in 2 contiguous leads → 12-lead (ischemia).' },
      { id: 't', label: 'T', norm: 'upright in II', parts: ['vent'], text: 'Ventricular repolarization: the <b>vulnerable period</b>. A PVC or an unsynchronized shock on the T wave (R-on-T) can trigger VF. Peaked T = hyperkalemia.' },
      { id: 'qt', label: 'QT', norm: 'QTc < 0.45 s (men), < 0.46 (women)', parts: ['bb', 'purk', 'vent'], text: 'Start of QRS to end of T: all ventricular activity. Correct for rate (QTc). <b>QTc &gt; 0.50 s = high risk of torsades.</b>' }
    ]
  };
  D.rtools = {
    rate: {
      strips: [{ rhythm: 'nsr', rate: 80, label: 'Sinus', why: 'regular: 1500 ÷ 19 small boxes ≈ 80 too' }, { rhythm: 'afib', rate: 110, label: 'AF', why: 'irregular: the 6-second method is the one to use' }, { rhythm: 'sbrady', rate: 50, label: 'Brady' }, { rhythm: 'chb3', rate: 40, label: '3rd-degree', why: 'ventricular rate; count the P waves for the atrial rate (90)' }],
      note: 'Regular rhythms: 1500 ÷ small boxes between two R waves, or 300 ÷ big boxes (300-150-100-75-60-50).'
    },
    steps: {
      examples: [
        { rhythm: 'avb1', rate: 70, label: 'Strip A', name: '1st-degree AV block', notes: { rate: '7 QRS × 10 = 70/min', reg: 'Regular (R-R all equal)', p: 'Upright, one before every QRS', pr: '<b>0.30 s, constant</b> (&gt; 0.20)', qrs: '0.08 s: narrow' } },
        { rhythm: 'wenck', label: 'Strip B', name: '2nd-degree type I (Wenckebach)', notes: { rate: 'Ventricular 60, atrial 80', reg: 'Irregular, in groups ("grouped beating")', p: 'Upright; more P waves than QRS (4:3)', pr: '<b>Lengthens</b> 0.18 → 0.28 → 0.35, then a P is <b>not conducted</b> (dropped QRS)', qrs: 'Narrow' } },
        { rhythm: 'mobitz2', label: 'Strip C', name: '2nd-degree type II (Mobitz II)', notes: { rate: 'Ventricular 60, atrial 80', reg: 'Irregular (pauses where a P is dropped)', p: 'Upright; some not followed by a QRS', pr: '<b>Constant</b> 0.18, then a sudden drop', qrs: 'Often wide (block below the AV node)' } },
        { rhythm: 'chb3', rate: 40, label: 'Strip D', name: '3rd-degree (complete) AV block', notes: { rate: 'Ventricular 40, atrial 90', reg: 'R-R regular; P-P regular', p: 'March through, even into the QRS and T', pr: '<b>Varies: no relationship</b> (AV dissociation)', qrs: 'Wide: ventricular escape' } },
        { rhythm: 'afib', rate: 100, label: 'Strip E', name: 'Atrial fibrillation', notes: { rate: '10 QRS × 10 = 100/min', reg: '<b>Irregularly irregular</b>', p: 'None: wavy fibrillatory baseline', pr: 'None', qrs: 'Narrow' } }
      ]
    },
    qtc: {
      id: 'qtc', label: 'QTc', name: 'QTc (Bazett)', unit: 'ms', dec: 0, icon: 'calc',
      intro: 'Measure QT in a lead with a clear T end (often II), then correct for rate.',
      note: 'Bazett over-corrects at fast rates and under-corrects at slow rates. Check the QTc before and after QT-prolonging drugs (e.g., haloperidol, ondansetron, methadone, macrolides, fluoroquinolones, sotalol, dofetilide, ibutilide).',
      formula: 'QTc = QT ÷ √RR &nbsp;(RR in seconds = 60 ÷ HR)',
      inputs: [{ key: 'qt', label: 'QT', unit: 'ms', min: 280, max: 640, step: 10, value: 400 }, { key: 'hr', label: 'Heart rate', unit: '/min', min: 40, max: 150, step: 5, value: 60 }],
      calc: function (v) { return v.qt / Math.sqrt(60 / v.hr); },
      show: function (v, r) { var rr = 60 / v.hr; if (v.qt >= rr * 1000 * 0.9) return '<b>Not possible:</b> at HR ' + v.hr + ' the R-R interval is only ' + Math.round(rr * 1000) + ' ms, and the QT must end well before the next QRS. Re-measure the QT.'; return v.qt + ' ÷ √' + rr.toFixed(2) + ' = ' + v.qt + ' ÷ ' + Math.sqrt(rr).toFixed(2) + ' = <b>' + Math.round(r) + ' ms</b>'; },
      bands: [
        { max: 450, sev: 'normal', label: 'Normal', text: 'Normal QTc (&lt; 450 ms men, &lt; 460 ms women).' },
        { max: 500, sev: 'moderate', label: 'Prolonged', text: 'Prolonged: review QT-prolonging drugs, keep K⁺ ≥ 4 and Mg²⁺ ≥ 2, trend the QTc.' },
        { sev: 'critical', label: '> 500 ms: torsades risk', text: '<b>&gt; 500 ms (or ↑ &gt; 60 ms from baseline): high risk of torsades.</b> Notify, hold the offending drug per order, replace K⁺ / Mg²⁺, continuous monitoring.' }
      ],
      scale: { min: 300, max: 650 },
      presets: [{ label: 'Normal', vals: { qt: 400, hr: 60 } }, { label: 'Tachycardic', vals: { qt: 360, hr: 110 } }, { label: 'On haloperidol', vals: { qt: 480, hr: 80 } }]
    }
  };

  /* ---------- 3) rhythm-strip explorer ---------- */
  var OBS = ['Monitor; find and treat the cause', '12-lead; check K⁺, Mg²⁺, drugs'];
  D.strips = {
    groups: [
      { id: 'sinus', label: 'Sinus', sev: 'normal' }, { id: 'atrial', label: 'Atrial', sev: 'moderate' }, { id: 'junc', label: 'Junctional', sev: 'mild' },
      { id: 'av', label: 'AV blocks', sev: 'severe' }, { id: 'vent', label: 'Ventricular', sev: 'critical' }, { id: 'paced', label: 'Paced', sev: 'info' }
    ],
    items: [
      { id: 'nsr', rhythm: 'nsr', rate: 80, name: 'Normal sinus rhythm', short: 'NSR', group: 'sinus', sev: 'normal',
        crit: { rate: '60–100', reg: 'Regular', p: '1 upright per QRS', pr: '0.12–0.20', qrs: '< 0.12' }, look: 'Every box ticked: the reference for everything else.',
        stable: ['Nothing to fix: document the strip (rate, PR, QRS, QT)'], unstable: ['Sinus rhythm but unstable? Look for a non-rhythm cause (bleeding, sepsis, PE)'] },
      { id: 'sbrady', rhythm: 'sbrady', rate: 50, name: 'Sinus bradycardia', short: 'Sinus brady', group: 'sinus', sev: 'mild',
        crit: { rate: '< 60', reg: 'Regular', p: '1 upright per QRS', pr: 'Normal', qrs: 'Narrow' }, look: 'Normal sinus pattern, just slow. Athletes, sleep, β-blockers, ↑ ICP, hypothermia, inferior MI.',
        stable: ['Monitor; review β-blocker, CCB, digoxin, dexmedetomidine', 'Treat the cause (hypoxia, hypothermia, ↑ ICP)'], unstable: ['Atropine 1 mg IV q3–5 min (max 3 mg)', 'Then TCP, or dopamine / epinephrine drip'], meds: ['Atropine', 'Dopamine', 'Epinephrine'] },
      { id: 'stach', rhythm: 'stach', rate: 120, name: 'Sinus tachycardia', short: 'Sinus tach', group: 'sinus', sev: 'moderate',
        crit: { rate: '100–~150', reg: 'Regular', p: 'Upright (may merge with T)', pr: 'Normal or short', qrs: 'Narrow' }, look: 'A response, not a disease: gradual onset, rate varies with the cause.',
        stable: ['<b>Treat the cause</b>: pain, fever, hypovolemia, bleeding, hypoxia, sepsis, PE, anxiety, withdrawal', 'Do not cardiovert or "rate control" a compensating heart'], unstable: ['Instability comes from the cause (shock, bleeding): fix it'] },
      { id: 'sarr', rhythm: 'sarr', rate: 70, name: 'Sinus arrhythmia', short: 'Sinus arrhythmia', group: 'sinus', sev: 'normal',
        crit: { rate: '60–100', reg: 'Irregular with breathing', p: 'Identical, 1 per QRS', pr: 'Constant', qrs: 'Narrow' }, look: 'R-R speeds up with inspiration and slows with expiration. Normal, common in the young.',
        stable: ['No treatment'], unstable: ['Not a cause of instability: look elsewhere'] },
      { id: 'pac', rhythm: 'pac', name: 'Premature atrial contractions', short: 'PACs', group: 'atrial', sev: 'mild',
        crit: { rate: 'Underlying', reg: 'Irregular (early beats)', p: 'Early P, different shape', pr: 'May differ', qrs: 'Narrow' }, look: 'An early beat with an odd-looking P wave, then a pause that is less than compensatory (the sinus node resets).',
        stable: ['Monitor; reduce caffeine, nicotine, stress', 'Check K⁺, Mg²⁺; frequent PACs can precede AF'], unstable: ['PACs alone do not cause instability'] },
      { id: 'afib', rhythm: 'afib', rate: 110, name: 'Atrial fibrillation', short: 'AF', group: 'atrial', sev: 'severe',
        crit: { rate: 'Atrial 350–600; ventricular varies', reg: '<b>Irregularly irregular</b>', p: 'None: fibrillatory waves', pr: 'None', qrs: 'Narrow' }, look: 'No P waves, wavy baseline, R-R never repeats. Loses the atrial kick (≈ 20–30% of CO).',
        stable: ['Rate control: β-blocker or diltiazem. HFrEF: β-blocker (if not decompensated) or digoxin; <b>no diltiazem</b>. Decompensated HF / hypotension: IV amiodarone or digoxin', 'CHA₂DS₂-VASc → anticoagulation; ≥ 48 h: 3 weeks anticoagulation or TEE before cardioversion', 'Fix K⁺, Mg²⁺; post-op, thyroid, alcohol, sepsis'], unstable: ['<b>Synchronized cardioversion</b> ≥ 200 J biphasic (device-specific)', 'Sedate; start anticoagulation as soon as possible'], meds: ['Diltiazem', 'Metoprolol / esmolol', 'Amiodarone', 'Digoxin', 'DOAC / heparin'] },
      { id: 'flutter', rhythm: 'flutter', rate: 75, name: 'Atrial flutter', short: 'Flutter', group: 'atrial', sev: 'moderate',
        crit: { rate: 'Atrial ~300; vent 75–150', reg: 'Usually regular', p: '<b>Sawtooth F waves</b> (II, III, aVF)', pr: 'Not measurable', qrs: 'Narrow' }, look: 'Sawtooth baseline; here 4:1. A regular rate of exactly 150 = suspect 2:1 flutter.',
        stable: ['Rate control like AF; anticoagulation rules like AF', 'Cure: ablation (cavotricuspid isthmus)'], unstable: ['Synchronized cardioversion, start at 200 J (device-specific)'], meds: ['Diltiazem', 'β-blocker', 'Ibutilide'] },
      { id: 'svt', rhythm: 'svt', rate: 180, name: 'SVT (AVNRT)', short: 'SVT', group: 'atrial', sev: 'severe',
        crit: { rate: '150–250', reg: 'Regular', p: 'Hidden (in the QRS)', pr: 'Not measurable', qrs: 'Narrow' }, look: 'Sudden on, sudden off, regular, narrow, no visible P. Re-entry around the AV node.',
        stable: ['<b>Vagal maneuvers</b> (modified Valsalva)', '<b>Adenosine 6 mg rapid push</b> + 20 mL flush, then 12 mg', 'Then β-blocker or diltiazem; ablation is curative'], unstable: ['Synchronized cardioversion, start at 100 J (adenosine while setting up if it is quick)'], meds: ['Adenosine', 'Diltiazem', 'β-blocker'] },
      { id: 'mat', rhythm: 'mat', rate: 110, name: 'Multifocal atrial tachycardia', short: 'MAT', group: 'atrial', sev: 'moderate',
        crit: { rate: '> 100', reg: 'Irregular', p: '<b>≥ 3 different shapes</b>', pr: 'Varies', qrs: 'Narrow' }, look: 'Looks like AF but every QRS has a P wave, in 3+ shapes. Classic in COPD / hypoxia.',
        stable: ['<b>Treat the lungs</b>: hypoxia, COPD flare, theophylline', 'Correct K⁺ and Mg²⁺; diltiazem if needed'], unstable: ['Cardioversion does NOT work (automatic focus): fix the cause'] },
      { id: 'wap', rhythm: 'wap', rate: 70, name: 'Wandering atrial pacemaker', short: 'WAP', group: 'atrial', sev: 'normal',
        crit: { rate: '< 100', reg: 'Slightly irregular', p: '≥ 3 shapes, changing', pr: 'Varies', qrs: 'Narrow' }, look: 'MAT\'s slow cousin: the pacemaker drifts between sites, P shape changes beat to beat.',
        stable: ['Usually benign: monitor'], unstable: ['Rarely causes instability'] },
      { id: 'junc', rhythm: 'junc', rate: 50, name: 'Junctional rhythm', short: 'Junctional', group: 'junc', sev: 'mild',
        crit: { rate: '40–60', reg: 'Regular', p: '<b>Inverted</b> before, hidden in, or after the QRS', pr: '< 0.12 (if seen)', qrs: 'Narrow' }, look: 'The AV junction takes over: inverted P in II with a short PR, or no P.',
        stable: ['Check digoxin level, ischemia (inferior MI), post-op', 'Monitor; treat the cause'], unstable: ['Brady algorithm: atropine → pacing'], meds: ['Atropine'] },
      { id: 'ajunc', rhythm: 'ajunc', rate: 80, name: 'Accelerated junctional rhythm', short: 'Accel. junctional', group: 'junc', sev: 'moderate',
        crit: { rate: '60–100', reg: 'Regular', p: 'Inverted, here after the QRS', pr: 'None (retrograde P)', qrs: 'Narrow' }, look: 'Junctional rhythm faster than its 40–60 rate: think <b>digoxin toxicity</b>, MI, after cardiac surgery.',
        stable: ['Check the digoxin level and K⁺', 'Treat the cause; often resolves'], unstable: ['Rare: AV-sequential pacing restores the atrial kick'], meds: ['Digoxin immune fab (if toxic)'] },
      { id: 'avb1', rhythm: 'avb1', rate: 70, name: 'First-degree AV block', short: '1st degree', group: 'av', sev: 'mild',
        crit: { rate: 'Underlying', reg: 'Regular', p: '1 per QRS', pr: '<b>> 0.20, constant</b>', qrs: 'Narrow' }, look: 'Every P conducts, just slowly. Long PR, nothing dropped.',
        stable: ['Monitor the PR; review AV-nodal drugs (β-blocker, CCB, digoxin, amiodarone)'], unstable: ['Rarely the cause of instability'] },
      { id: 'wenck', rhythm: 'wenck', name: '2nd-degree AV block type I (Wenckebach)', short: 'Type I', group: 'av', sev: 'moderate',
        crit: { rate: 'Atrial > ventricular', reg: 'Grouped, irregular', p: 'Some not conducted', pr: '<b>Longer, longer, drop</b>', qrs: 'Narrow' }, look: 'PR lengthens until a P fails to conduct (QRS dropped), then resets. Block in the AV node: usually benign (inferior MI, vagal, drugs).',
        stable: ['Monitor; hold AV-nodal drugs per order'], unstable: ['Atropine usually works (nodal block); then pacing'], meds: ['Atropine'] },
      { id: 'mobitz2', rhythm: 'mobitz2', name: '2nd-degree AV block type II (Mobitz II)', short: 'Type II', group: 'av', sev: 'severe', tag: 'Pace',
        crit: { rate: 'Atrial > ventricular', reg: 'Irregular (drops)', p: 'Some not conducted', pr: '<b>Constant</b>, then a drop', qrs: 'Often wide' }, look: 'Same PR every time, then a P with no QRS. Block below the AV node: can suddenly become complete block.',
        stable: ['<b>Pacing pads on</b>, notify; transvenous / permanent pacemaker likely', 'Anterior MI association'], unstable: ['Atropine may be tried but often fails: <b>pace</b> (TCP, then transvenous)'], meds: ['Atropine (often ineffective)', 'Dopamine', 'Epinephrine'] },
      { id: 'chb3', rhythm: 'chb3', rate: 40, name: '3rd-degree (complete) AV block', short: '3rd degree', group: 'av', sev: 'critical', tag: 'Pace',
        crit: { rate: 'V 20–40 (wide) or 40–60 (narrow)', reg: 'P-P and R-R each regular', p: 'March through', pr: '<b>No relationship</b>', qrs: 'Wide (ventricular escape)' }, look: 'Atria and ventricles beat independently: P waves land anywhere, even in the QRS or T.',
        stable: ['Pads on, notify: transvenous then permanent pacemaker', 'Never give lidocaine / amiodarone to a ventricular escape rhythm'], unstable: ['Atropine (likely ineffective) → <b>transcutaneous pacing</b> or dopamine / epinephrine drip'], meds: ['Atropine', 'Dopamine', 'Epinephrine'] },
      { id: 'pvc', rhythm: 'pvc', name: 'Sinus rhythm with a PVC', short: 'PVC', group: 'vent', sev: 'mild',
        crit: { rate: 'Underlying', reg: 'Irregular (early beat)', p: 'None before the PVC', pr: 'None', qrs: '<b>Wide, bizarre</b>, T opposite' }, look: 'Early wide beat, no P, then a full compensatory pause. Watch for couplets, runs, R-on-T.',
        stable: ['Check K⁺, Mg²⁺, O₂, ischemia, caffeine, drugs (digoxin)', 'Treat the cause; antiarrhythmics only if symptomatic'], unstable: ['Frequent or runs + instability: treat as VT'] },
      { id: 'bigem', rhythm: 'bigem', name: 'Ventricular bigeminy', short: 'Bigeminy', group: 'vent', sev: 'moderate',
        crit: { rate: 'Count all; pulse may be half', reg: 'Pattern: normal, PVC, normal…', p: 'Before the sinus beats', pr: 'Normal in sinus beats', qrs: 'Every 2nd beat wide' }, look: 'Every other beat is a PVC. The PVC may not make a pulse: count an apical or arterial rate.',
        stable: ['K⁺, Mg²⁺, digoxin level, ischemia', 'Check for a pulse deficit'], unstable: ['Treat the cause; if runs of VT, VT algorithm'] },
      { id: 'idio', rhythm: 'idio', rate: 30, name: 'Idioventricular rhythm', short: 'Idioventricular', group: 'vent', sev: 'severe',
        crit: { rate: '20–40', reg: 'Regular', p: 'None', pr: 'None', qrs: 'Wide' }, look: 'The ventricles are the last backup pacemaker. Often a dying heart.',
        stable: ['It is an escape rhythm: <b>never suppress</b> it (no lidocaine / amiodarone)'], unstable: ['Atropine, <b>pacing</b>, epinephrine / dopamine; no pulse = PEA'] },
      { id: 'aivr', rhythm: 'aivr', rate: 70, name: 'Accelerated idioventricular (AIVR)', short: 'AIVR', group: 'vent', sev: 'moderate',
        crit: { rate: '40–100', reg: 'Regular', p: 'None', pr: 'None', qrs: 'Wide' }, look: 'Wide and slow-ish: classic <b>reperfusion rhythm</b> after PCI or lytics. Usually self-limited.',
        stable: ['Monitor: benign, transient', 'Do not suppress'], unstable: ['Rarely: atropine / pacing to restore an atrial rhythm'] },
      { id: 'vtm', rhythm: 'vtm', rate: 170, name: 'Monomorphic VT', short: 'VT', group: 'vent', sev: 'critical',
        crit: { rate: '100–250', reg: 'Regular', p: 'Usually not seen (AV dissociation)', pr: 'None', qrs: '<b>Wide, all the same</b>' }, look: '3 or more PVCs in a row = VT. Wide regular tachycardia: treat as VT until proven otherwise.',
        stableLabel: 'Pulse, stable', unstableLabel: 'Unstable / no pulse',
        stable: ['12-lead; amiodarone 150 mg over 10 min (or procainamide)', 'Adenosine only if regular and monomorphic', 'K⁺, Mg²⁺, ischemia'], unstable: ['Pulse + unstable: <b>synchronized</b> cardioversion (~100 J)', 'No pulse: <b>defibrillate</b>, CPR, epinephrine, amiodarone'], meds: ['Amiodarone', 'Procainamide', 'Lidocaine'] },
      { id: 'tdp', rhythm: 'tdp', name: 'Torsades de pointes', short: 'Torsades', group: 'vent', sev: 'critical',
        crit: { rate: '200–250', reg: 'Irregular', p: 'None', pr: 'None', qrs: '<b>Twists</b> around the baseline' }, look: 'Polymorphic VT with a long QT: the complexes grow and shrink like a twisted ribbon.',
        stableLabel: 'Pulse, runs', unstableLabel: 'Unstable / no pulse',
        stable: ['<b>Magnesium 2 g IV</b>', 'Stop QT-prolonging drugs; K⁺ ≥ 4, Mg²⁺', 'Overdrive pacing or isoproterenol if pause-dependent'], unstable: ['<b>Defibrillate</b> (unsynchronized), CPR', 'Magnesium 2 g IV push'], meds: ['Magnesium', 'Isoproterenol'] },
      { id: 'vfib', rhythm: 'vfib', name: 'Ventricular fibrillation', short: 'VF', group: 'vent', sev: 'critical', tag: 'No pulse',
        crit: { rate: 'None', reg: 'Chaotic', p: 'None', pr: 'None', qrs: 'None: wavy baseline' }, look: 'Chaotic quivering, no QRS, no pulse. Check the patient first: artifact? leads off?',
        stableLabel: 'Check first', unstableLabel: 'Pulseless',
        stable: ['Unresponsive? no pulse? Not a loose lead?'], unstable: ['<b>Defibrillate ASAP</b>, CPR 2 min', 'Epinephrine after the 2nd shock; amiodarone or lidocaine after the 3rd'], meds: ['Epinephrine', 'Amiodarone', 'Lidocaine'] },
      { id: 'asys', rhythm: 'asystole', name: 'Asystole', short: 'Asystole', group: 'vent', sev: 'critical', tag: 'No pulse',
        crit: { rate: 'None', reg: 'None', p: 'None (or P only)', pr: 'None', qrs: 'None' }, look: 'Flat line: confirm in 2 leads, check the gain and connections. Fine VF can hide here.',
        stableLabel: 'Check first', unstableLabel: 'Pulseless',
        stable: ['Leads on? gain up? second lead?'], unstable: ['CPR, <b>epinephrine ASAP</b> then q3–5 min', '<b>No shock</b>, no atropine; H\'s and T\'s'], meds: ['Epinephrine'] },
      { id: 'pea', rhythm: 'pea', rate: 60, name: 'PEA (pulseless electrical activity)', short: 'PEA', group: 'vent', sev: 'critical', tag: 'No pulse', game: false,
        crit: { rate: 'Any', reg: 'Any', p: 'Any', pr: 'Any', qrs: 'Any organized rhythm' }, look: 'This looks like sinus rhythm, but there is <b>no pulse</b>. PEA is a clinical diagnosis: treat the patient, not the monitor.',
        stableLabel: 'Check', unstableLabel: 'Pulseless',
        stable: ['Organized rhythm + no pulse = PEA'], unstable: ['CPR, epinephrine ASAP; no shock', 'Find the cause: H\'s and T\'s (hypovolemia, tamponade, tension PTX, PE…)'], meds: ['Epinephrine'] },
      { id: 'apace', rhythm: 'apace', rate: 70, name: 'Atrial paced (AAI)', short: 'A-paced', group: 'paced', sev: 'info',
        crit: { rate: 'Set rate', reg: 'Regular', p: 'Spike → P', pr: 'Normal', qrs: 'Narrow (own conduction)' }, look: 'Spike before each P, then the patient\'s own narrow QRS. Needs intact AV conduction.',
        stable: ['Document mode, rate; check capture and sensing'], unstable: ['Loss of capture: check output, connections'] },
      { id: 'vpace', rhythm: 'vpace', rate: 70, name: 'Ventricular paced (VVI)', short: 'V-paced', group: 'paced', sev: 'info',
        crit: { rate: 'Set rate', reg: 'Regular', p: 'None / dissociated', pr: 'None', qrs: 'Spike → <b>wide</b> QRS' }, look: 'Spike then a wide QRS (the impulse spreads cell-to-cell from the RV lead), T opposite.',
        stable: ['Every spike captures? Pulse matches the rate?'], unstable: ['Troubleshoot: output, sensing, connections; TCP backup'] },
      { id: 'dpace', rhythm: 'dpace', rate: 70, name: 'Dual-chamber paced (DDD)', short: 'AV-paced', group: 'paced', sev: 'info',
        crit: { rate: 'Set rate', reg: 'Regular', p: 'A spike → P', pr: 'AV delay', qrs: 'V spike → wide' }, look: 'Two spikes per beat: atrium, then ventricle after the programmed AV delay. Keeps the atrial kick.',
        stable: ['Document mode, rate, AV delay'], unstable: ['Troubleshoot each chamber'] },
      { id: 'ftc', rhythm: 'ftc', name: 'Failure to capture', short: 'No capture', group: 'paced', sev: 'critical',
        crit: { rate: 'Below set rate', reg: 'Pauses', p: 'Own P waves (block)', pr: '—', qrs: '<b>Spike, no QRS</b>' }, look: 'Pacer fires (spike) but the heart does not respond. Lead moved, threshold rose, output too low.',
        stable: ['↑ Output (mA); check connections, battery', 'Turn to the left side; CXR for lead position; fix K⁺ / acidosis'], unstable: ['TCP while fixing; call'] },
      { id: 'fts', rhythm: 'fts', name: 'Undersensing (failure to sense)', short: 'Undersensing', group: 'paced', sev: 'severe',
        crit: { rate: 'Mixed', reg: 'Irregular', p: 'Own P waves', pr: '—', qrs: 'Spikes land <b>anywhere</b>' }, look: 'The pacer ignores the patient\'s own beats and fires into them, even on T waves (R-on-T → VT/VF).',
        stable: ['Make it <b>more</b> sensitive: <b>lower the mV number</b>', 'Check lead position'], unstable: ['VT / VF: defibrillate'] },
      { id: 'ovs', rhythm: 'ovs', name: 'Oversensing (failure to pace)', short: 'Oversensing', group: 'paced', sev: 'severe',
        crit: { rate: 'Below set rate', reg: 'Pauses', p: 'Own P waves (block)', pr: '—', qrs: '<b>No spike</b> when one is due' }, look: 'A pause longer than the pacing interval with no spike: noise, muscle or T waves were "sensed" and inhibited pacing.',
        stable: ['Make it <b>less</b> sensitive: <b>raise the mV number</b>', 'Remove EMI; check connections'], unstable: ['Asynchronous mode / TCP if pacer-dependent'] }
    ],
    game: { title: 'Name that rhythm', prompt: 'A random 6-second strip. Which rhythm is it? Build a streak.' }
  };

  /* ---------- 4) ACLS flowcharts ---------- */
  D.acls = {
    tabs: [
      { id: 'brady', label: 'Bradycardia', sub: 'HR < 50', icon: 'heart', sev: 'severe', start: 'b0', nodes: {
        b0: { title: 'Slow and causing symptoms?', text: 'Airway, O₂ if SpO₂ &lt; 90%, monitor, IV, 12-lead. Look for causes: hypoxia, drugs, ↑ K⁺, inferior MI.',
          opts: [{ label: 'Unstable', to: 'b1', sev: 'critical' }, { label: 'Stable', to: 'bS', sev: 'normal' }] },
        bS: { title: 'Stable: monitor + find the cause', sev: 'normal', do: ['Review β-blockers, CCBs, digoxin, dexmedetomidine', '<b>Mobitz II or 3rd-degree</b>: pads on and call, even if stable'] },
        b1: { title: 'Atropine', sev: 'severe', drugs: [{ name: 'Atropine', dose: '1 mg IV, repeat q3–5 min, <b>max 3 mg</b>' }],
          note: 'Often ineffective in Mobitz II / 3rd-degree with wide QRS (block below the AV node) and after heart transplant (no vagal nerve). Don\'t delay pacing.',
          opts: [{ label: 'Worked', to: 'bOK', sev: 'normal' }, { label: 'Ineffective', to: 'b2', sev: 'critical' }] },
        bOK: { title: 'Response: keep watching', sev: 'normal', do: ['Pads stay on; treat the cause', 'Recurs → pacing'] },
        b2: { title: 'Pace or drip', sev: 'critical', do: ['<b>Transcutaneous pacing</b>: rate 60–80, ↑ mA to capture, confirm a <b>femoral</b> pulse, analgesia + sedation'],
          drugs: [{ name: 'Dopamine', dose: '5–20 mcg/kg/min' }, { name: 'Epinephrine', dose: '2–10 mcg/min' }], opts: [{ label: 'Then', to: 'b3' }] },
        b3: { title: 'Definitive care', sev: 'info', do: ['Expert consult: <b>transvenous pacing</b>', 'Permanent pacemaker if not reversible'] } } },
      { id: 'tachy', label: 'Tachycardia', sub: 'with a pulse', icon: 'pulse', sev: 'critical', start: 't0', nodes: {
        t0: { title: 'Fast (usually ≥ 150) with a pulse', text: 'Airway, O₂ if hypoxemic, monitor, IV, BP. Is the rhythm causing instability?',
          opts: [{ label: 'Unstable', to: 'tU', sev: 'critical' }, { label: 'Stable', to: 'tS', sev: 'normal' }] },
        tU: { title: 'Synchronized cardioversion', sev: 'critical', do: ['Sedate if conscious and time allows; press <b>SYNC</b>: a marker on every R wave', 'First shock (biphasic, per device): AF ≥ 200 J; flutter 200 J; SVT 100 J; monomorphic VT 100 J', '<b>Re-press SYNC</b> before each extra shock', 'Polymorphic VT or no pulse → <b>defibrillate</b>'],
          note: 'Regular narrow complex? Adenosine may be tried while you set up, if it causes no delay.' },
        tS: { title: 'Stable: QRS width?', opts: [{ label: 'Narrow (< 0.12 s)', to: 'tN', sev: 'info' }, { label: 'Wide (≥ 0.12 s)', to: 'tW', sev: 'severe' }] },
        tN: { title: 'Narrow: regular or irregular?', opts: [{ label: 'Regular (SVT)', to: 'tNR', sev: 'info' }, { label: 'Irregular (AF / MAT)', to: 'tNI', sev: 'moderate' }] },
        tNR: { title: 'Regular narrow: SVT', do: ['<b>Vagal maneuvers</b> (modified Valsalva)', 'Run a strip during each drug: the response names the rhythm'],
          drugs: [{ name: 'Adenosine', dose: '6 mg <b>rapid</b> IV push, proximal port, 20 mL flush; then 12 mg' }, { name: 'Recurs / fails', dose: 'Diltiazem or β-blocker' }],
          note: 'Warn the patient: brief chest pressure, flushing, a few seconds of asystole. Flutter waves revealed = not SVT.' },
        tNI: { title: 'Irregular narrow: AF / flutter / MAT', do: ['<b>Rate control</b>: β-blocker or diltiazem. HFrEF: β-blocker (if not decompensated) or digoxin, <b>no diltiazem</b>; decompensated HF / hypotension: IV amiodarone or digoxin', '<b>Pre-excited AF (WPW)</b>: no AV-nodal blockers; procainamide or ibutilide, or cardiovert', 'AF ≥ 48 h or unknown: 3 weeks anticoagulation or TEE before cardioversion; ≥ 4 weeks after', 'MAT: treat hypoxia / COPD, K⁺, Mg²⁺'],
          drugs: [{ name: 'Diltiazem', dose: '0.25 mg/kg IV over 2 min; 5–15 mg/h' }, { name: 'Metoprolol', dose: '2.5–5 mg IV over 2 min, up to 3 doses' }] },
        tW: { title: 'Wide and stable: VT until proven otherwise', do: ['12-lead; expert consultation', 'Adenosine <b>only if regular and monomorphic</b>'],
          drugs: [{ name: 'Amiodarone', dose: '150 mg IV over 10 min; repeat if needed; then 1 mg/min' }, { name: 'Procainamide', dose: '20–50 mg/min to max 17 mg/kg; stop if ↓ BP or QRS widens &gt; 50%' }],
          note: 'Polymorphic? See Torsades. Deteriorates? Synchronized cardioversion.' } } },
      { id: 'arrest', label: 'Arrest', sub: 'no pulse', icon: 'zap', sev: 'critical', start: 'a0', hts: true, nodes: {
        a0: { title: 'No pulse: start CPR', sev: 'critical', do: ['Call for help; CPR 100–120/min, ≥ 2 in (5 cm), full recoil, minimal pauses', 'O₂, pads on: shockable rhythm?'],
          opts: [{ label: 'VF / pulseless VT', to: 'aV', sev: 'critical' }, { label: 'Asystole / PEA', to: 'aA', sev: 'severe' }] },
        aV: { title: 'Shockable: VF / pVT', sev: 'critical', do: ['<b>Shock</b>: biphasic 120–200 J per device (unknown: max), then <b>CPR 2 min</b> at once', 'IV first; IO if IV not quickly obtained', '<b>After the 2nd shock: epinephrine</b> 1 mg q3–5 min', '<b>After the 3rd: amiodarone</b> 300 mg, then 150 mg, <b>or lidocaine</b> 1–1.5 mg/kg, then 0.5–0.75', 'Waveform capnography; treat H\'s &amp; T\'s'],
          opts: [{ label: 'ROSC', to: 'aR', sev: 'normal' }, { label: 'Now asystole / PEA', to: 'aA', sev: 'severe' }] },
        aA: { title: 'Non-shockable: asystole / PEA', sev: 'severe', do: ['CPR in 2-min cycles; <b>epinephrine 1 mg ASAP</b>, then q3–5 min', 'No shock, no atropine', 'Asystole: confirm in 2 leads; PEA: hunt the cause'],
          opts: [{ label: 'Now VF / pVT', to: 'aV', sev: 'critical' }, { label: 'ROSC', to: 'aR', sev: 'normal' }] },
        aR: { title: 'ROSC: post-arrest care', sev: 'normal', do: ['Signs: pulse + BP, abrupt sustained ↑ ETCO₂ (often ≥ 40), arterial waveform', 'SpO₂ 90–98%, PaCO₂ 35–45; SBP ≥ 90, MAP ≥ 65', '12-lead: STEMI → cath lab', 'Not following commands: deliberate temperature control 32–37.5 °C per protocol; prevent fever'] } } },
      { id: 'tdp', label: 'Torsades', sub: 'long QT', icon: 'refresh', sev: 'critical', start: 'q0', nodes: {
        q0: { title: 'Polymorphic VT with a long QT', text: 'The QRS twists around the baseline. Is there a pulse, and is the patient stable?',
          opts: [{ label: 'No pulse / unstable', to: 'qU', sev: 'critical' }, { label: 'Pulse, self-ending runs', to: 'qS', sev: 'severe' }] },
        qU: { title: 'Defibrillate', sev: 'critical', do: ['<b>Unsynchronized</b>: the device cannot sync to a twisting QRS', 'CPR + arrest algorithm'], drugs: [{ name: 'Magnesium', dose: '2 g IV push (arrest)' }] },
        qS: { title: 'Prevent the next run', sev: 'severe', drugs: [{ name: 'Magnesium sulfate', dose: '2 g IV over 5–15 min (even if Mg is normal)' }],
          do: ['<b>Stop QT-prolonging drugs</b>', 'Correct <b>K⁺ to ≥ 4</b> and Mg²⁺', 'Pause-dependent / slow: <b>overdrive pacing</b> or <b>isoproterenol</b>', 'Avoid amiodarone and procainamide: they prolong QT'] } } }
    ],
    hts: { title: 'H\'s and T\'s: reversible causes', items: [
      { id: 'hvol', group: 'H', label: 'Hypovolemia', clue: 'Bleeding, flat neck veins, narrow-complex fast PEA', fix: 'Volume, blood; stop the bleeding' },
      { id: 'hox', group: 'H', label: 'Hypoxia', clue: 'Airway problem, low SpO₂, cyanosis', fix: 'Oxygenate; confirm the airway (ETCO₂)' },
      { id: 'hion', group: 'H', label: 'Hydrogen ion (acidosis)', clue: 'pH &lt; 7.2, DKA, renal failure, prolonged arrest', fix: 'Ventilate; bicarbonate only for specific causes' },
      { id: 'hk', group: 'H', label: 'Hypo- / hyperkalemia', clue: 'High: peaked T, wide QRS, dialysis patient. Low: U waves, torsades', fix: 'High: calcium, insulin + glucose, bicarbonate. Low: K⁺ + Mg²⁺' },
      { id: 'htemp', group: 'H', label: 'Hypothermia', clue: 'Core temp &lt; 30 °C, Osborn (J) waves', fix: 'Active rewarming (ECMO); drugs / shocks work poorly until warmer' },
      { id: 'tptx', group: 'T', label: 'Tension pneumothorax', clue: 'High airway pressure, absent breath sounds, JVD, trauma / central line', fix: 'Needle decompression, chest tube' },
      { id: 'ttamp', group: 'T', label: 'Tamponade', clue: 'JVD, muffled sounds, PEA; after cardiac surgery', fix: 'Pericardiocentesis; reopen the chest (post-op)' },
      { id: 'ttox', group: 'T', label: 'Toxins', clue: 'Overdose: digoxin, TCA (wide QRS), β-blocker, CCB, opioid', fix: 'Antidote: digoxin immune fab, bicarbonate, glucagon, calcium, naloxone' },
      { id: 'tpe', group: 'T', label: 'Thrombosis: pulmonary', clue: 'Sudden PEA, DVT risk, ↑ RV on echo', fix: 'Fibrinolytic; ECMO / thrombectomy per team' },
      { id: 'tmi', group: 'T', label: 'Thrombosis: coronary', clue: 'Chest pain before arrest, STEMI, VF', fix: 'Cath lab / PCI after ROSC' }
    ] }
  };

  /* ---------- 5) electrical therapy ---------- */
  D.shocks = {
    modes: [
      { id: 'defib', label: 'Defibrillation', sub: 'VF / pulseless VT', sev: 'critical', rhythm: 'vfib', needSync: false, energy: '200 J biphasic', after: 'nsr', afterRate: 90,
        hint: 'Pulseless VF. Which buttons, in which order? Is SYNC needed?',
        rows: [{ label: 'For', html: 'VF, pulseless VT, unstable polymorphic VT' }, { label: 'SYNC', html: '<b>Off</b>: fires the instant you press' },
          { label: 'Energy', html: 'Biphasic 120–200 J per manufacturer (unknown: maximum); monophasic 360 J' }, { label: 'After', html: '<b>CPR at once</b> for 2 min; then rhythm check' }],
        noSync: 'Nothing happens: in SYNC mode the defibrillator waits for an R wave, and VF has none. Turn SYNC <b>off</b> and shock.',
        ok: 'Shock delivered instantly. <b>Resume CPR now</b> for 2 minutes: an organized rhythm on the screen still needs a pulse check at the 2-minute rhythm check.' },
      { id: 'sync', label: 'Synchronized cardioversion', sub: 'unstable, with a pulse', sev: 'severe', rhythm: 'afib', rate: 150, needSync: true, energy: '200 J biphasic', after: 'nsr', afterRate: 80,
        hint: 'Unstable AF with RVR, BP 76/48, sedated. Which buttons, in which order?',
        rows: [{ label: 'For', html: 'Unstable tachycardia <b>with a pulse</b>: AF, flutter, SVT, monomorphic VT' }, { label: 'SYNC', html: '<b>On</b>: marker on every R wave; the shock waits for the next R (hold the button)' },
          { label: 'Energy', html: 'First shock, biphasic: AF ≥ 200 J; flutter 200 J; SVT 100 J; monomorphic VT 100 J (per device)' }, { label: 'Before', html: 'Consent if time, <b>sedation + analgesia</b>, airway kit, suction' },
          { label: 'After', html: '<b>Re-press SYNC</b> before another shock; rhythm, BP, airway, sedation recovery' }],
        ok: 'Shock timed to an R wave → <b>sinus rhythm</b>. The device has reset to SYNC OFF: press SYNC again before any second shock.',
        rOnT: 'Unsynchronized shock landed on the T wave (R-on-T) → <b>VF</b>. Defibrillate now and start CPR. A patient with a pulse needs SYNC.' }
    ],
    safety: ['"I\'m clear, you\'re clear, everybody clear": look before you press.', 'O₂ away from the chest, nitro patch off, skin dry, pads not directly over an implanted device.'],
    pads: [
      { id: 'al', label: 'Anterolateral', text: 'Right pad below the right clavicle; left pad at the apex (left mid-axillary line). Quick and standard for arrest.' },
      { id: 'ap', label: 'Anteroposterior', text: 'Front pad over the heart (left of the sternum), back pad between the left scapula and the spine. Preferred for transcutaneous pacing; common for AF cardioversion; good with an implanted device.' }
    ]
  };

  /* ---------- 6) pacing lab ---------- */
  D.pacer = {
    gen: {
      intro: 'Temporary transvenous pacing wire, VVI (demand). Change one knob at a time and watch the strip.',
      thr: 2, under: 'mobitz',
      rates: [40, 50, 60, 70, 80, 90, 100], outputs: [0.5, 1, 2, 3, 5, 10, 15, 20], sens: [0.5, 1, 2, 3, 5, 10, 20],
      start: { rate: 60, output: 5, sens: 2 },
      texts: {
        ok: 'Demand pacing works: own beats are sensed (no spike over them), the pacer fills the pauses, and every spike captures.',
        ftc: '<b>Failure to capture:</b> the output is below this patient\'s threshold (2 mA). Increase the mA (usually 2–3 × threshold).',
        under: '<b>Undersensing:</b> the mV number is too high, so the pacer can\'t "see" the own beats and fires into them, even on T waves (R-on-T). Make it MORE sensitive: lower the mV.',
        over: '<b>Oversensing:</b> the mV number is so low that T waves are "sensed" as beats, so pacing is inhibited and pauses appear. Make it LESS sensitive: raise the mV.'
      }
    },
    problems: [{ id: 'ftc', label: 'Failure to capture' }, { id: 'under', label: 'Undersensing' }, { id: 'over', label: 'Oversensing' }, { id: 'nopace', label: 'No output' }, { id: 'ok', label: 'Working normally' }],
    fixes: [{ id: 'output', label: 'Increase the output (mA)' }, { id: 'moresens', label: 'Lower the mV number' }, { id: 'lesssens', label: 'Raise the mV number' }, { id: 'connect', label: 'Check connections + battery' }, { id: 'none', label: 'No change: keep monitoring' }],
    cases: [
      { id: 'c1', label: 'Post-op day 1, pacer-dependent after valve surgery.', set: { rate: 70, output: 5, sens: 2, miss: [2, 4, 5] }, thr: 2, under: 'chb', problem: 'ftc', fix: 'output',
        why: 'Spikes with no QRS after them = <b>failure to capture</b>. Increase the mA; check connections and the battery; turn to the left side; CXR / 12-lead for a dislodged lead; fix K⁺ and acidosis. TCP pads on as backup.' },
      { id: 'c2', label: 'Own rhythm has come back; the pacer is still on.', set: { rate: 60, output: 5, sens: 20 }, thr: 1, under: 'sinus', problem: 'under', fix: 'moresens',
        why: 'Spikes fall anywhere, even on T waves: the pacer is not sensing the own QRS = <b>undersensing</b>. Make it <b>more</b> sensitive by <b>lowering the mV number</b>; check the lead. A spike on a T wave can trigger VT / VF.' },
      { id: 'c3', label: 'Shivering patient, pacer-dependent.', set: { rate: 70, output: 5, sens: 0.5, noise: [[2.0, 3.6]] }, thr: 1, under: 'chb', problem: 'over', fix: 'lesssens',
        why: 'A pause with no spike while muscle artifact is on the strip: the pacer "sensed" noise (and T waves) and held back = <b>oversensing</b>. Make it <b>less</b> sensitive by <b>raising the mV number</b>; remove EMI. Dependent and unstable: asynchronous mode / TCP.' },
      { id: 'c4', label: 'Patient returned from CT, pacer-dependent, dizzy.', set: { rate: 70, output: 5, sens: 2, off: true }, thr: 1, under: 'chb', problem: 'nopace', fix: 'connect',
        why: 'No spikes at all = <b>no output</b>. Check every connection (often loosened during transport) and the battery, then call; TCP if unstable. If connections are fine, think oversensing.' },
      { id: 'c5', label: 'Temporary wire as backup for intermittent block.', set: { rate: 60, output: 5, sens: 2 }, thr: 1, under: 'mobitz', problem: 'ok', fix: 'none',
        why: 'Own beats are sensed (no spike over them); the pacer fires only in the pauses and every spike captures: <b>normal demand pacing</b>. Document settings; threshold checks per protocol.' }
    ],
    tcp: { thr: 70, rate: 70,
      steps: ['Pads: <b>anterior–posterior</b> (or anterolateral) + ECG leads on', 'Mode <b>demand</b>, rate <b>60–80</b> (here 70)', '↑ <b>mA</b> until <b>electrical capture</b>: a wide QRS + T after every spike; then set the output slightly above the threshold per protocol (safety margin)', 'Confirm <b>mechanical capture</b>: <b>femoral</b> pulse (or pleth / arterial line) at the paced rate', '<b>Analgesia + sedation</b>; check the skin; prepare for transvenous pacing'],
      pulse: { carotid: '<b>Not reliable:</b> the current makes the neck muscles jerk, which feels like a carotid pulse. Use the femoral artery (or pleth / art line).', femoral: 'Femoral pulse at 70/min, matching the paced rate: <b>mechanical capture confirmed</b>. Recheck BP and mentation; analgesia + sedation.' } },
    nbg: {
      letters: [
        { pos: 1, label: 'Chamber paced', opts: [{ k: 'O', label: 'None' }, { k: 'A', label: 'Atrium' }, { k: 'V', label: 'Ventricle' }, { k: 'D', label: 'Dual (A + V)' }] },
        { pos: 2, label: 'Chamber sensed', opts: [{ k: 'O', label: 'None' }, { k: 'A', label: 'Atrium' }, { k: 'V', label: 'Ventricle' }, { k: 'D', label: 'Dual (A + V)' }] },
        { pos: 3, label: 'Response to sensing', opts: [{ k: 'O', label: 'None' }, { k: 'T', label: 'Triggered' }, { k: 'I', label: 'Inhibited' }, { k: 'D', label: 'Dual (T + I)' }] }
      ],
      presets: [
        { code: 'VVI', text: '<b>VVI</b>: paces and senses the ventricle; an own beat inhibits pacing. Temporary transvenous wires, AF with slow ventricular response.' },
        { code: 'AAI', text: '<b>AAI</b>: atrium only. Needs intact AV conduction (sick sinus).' },
        { code: 'DDD', text: '<b>DDD</b>: paces and senses both chambers; keeps AV synchrony (the atrial kick). A 4th letter <b>R</b> (DDDR) = rate response to activity.' },
        { code: 'VOO', text: '<b>VOO / DOO</b>: asynchronous, fixed rate, ignores own beats (pacemaker + magnet, or EMI during surgery). Risk: a spike on a T wave.' }
      ]
    },
    icd: [
      { icon: 'pulse', label: 'ATP (anti-tachycardia pacing)', text: 'Fast pacing bursts break VT: painless, often unnoticed.' },
      { icon: 'zap', label: 'ICD shock', text: 'VF, or VT that ATP did not stop: painful. One shock and well → call the clinic; ≥ 2 shocks or unwell → emergency. CPR and external shocks are safe (pads not over the device).' },
      { icon: 'target', label: 'Magnet', text: '<b>Pacemaker:</b> asynchronous pacing at the magnet rate. <b>ICD:</b> suspends shocks / ATP (pacing unchanged); remove the magnet to restore therapy.' },
      { icon: 'warn', label: 'Wires: microshock', text: 'Temporary and <b>epicardial</b> wires (after cardiac surgery, commonly atrial right of the sternum, ventricular left) lead straight to the heart: gloves to touch them, cap / insulate the ends, no other electrical device contact.' }
    ]
  };

  /* ---------- 7) meds: Give / Hold-if ---------- */
  D.meds = {
    groups: [{ id: 'tachy', label: 'Fast rhythms' }, { id: 'brady', label: 'Slow rhythms' }, { id: 'arrest', label: 'Arrest / VT' }, { id: 'af', label: 'AF: digoxin, clots' }],
    start: 'tachy',
    items: [
      { id: 'adeno', group: 'tachy', name: 'Adenosine', icon: 'syringe', tag: 'SVT', dose: '6 mg <b>rapid</b> IV push, then 20 mL NS flush; 12 mg if needed',
        give: ['Stable regular narrow-complex tachycardia (SVT) after vagal maneuvers', 'Proximal (antecubital) IV, two-syringe or stopcock, raise the arm', 'Run a strip; warn: chest pressure, flushing, brief asystole'],
        hold: ['Irregular or polymorphic wide rhythm; <b>pre-excited AF (WPW)</b>', '2nd / 3rd-degree block, sick sinus without a pacer', 'Severe asthma (bronchospasm)', 'Reduce to 3 mg: central line, heart transplant, dipyridamole or carbamazepine; theophylline / caffeine blunt it'] },
      { id: 'dilt', group: 'tachy', name: 'Diltiazem', icon: 'syringe', tag: 'Rate', dose: '0.25 mg/kg IV over 2 min (≈ 15–20 mg); 0.35 mg/kg after 15 min; 5–15 mg/h',
        give: ['AF / flutter rate control; SVT after adenosine', 'Recheck HR and BP 5–10 min after each dose'],
        hold: ['SBP &lt; 90 or signs of shock', '<b>HFrEF / decompensated HF</b> (negative inotrope)', 'Pre-excited AF (WPW); 2nd / 3rd-degree block', 'Already on IV β-blocker (profound brady)'] },
      { id: 'bb', group: 'tachy', name: 'Metoprolol / esmolol', icon: 'pill', tag: 'Rate', dose: 'Metoprolol 2.5–5 mg IV over 2 min, up to 3 doses. Esmolol 500 mcg/kg bolus, 50–300 mcg/kg/min',
        give: ['AF / flutter rate control, SVT, post-op AF', 'Esmolol: minutes-long half-life, easy to stop'],
        hold: ['HR &lt; 60, SBP &lt; 90–100', 'Decompensated HF, cardiogenic shock', 'Bronchospasm; high-degree block; pre-excited AF'] },
      { id: 'amio', group: 'tachy', name: 'Amiodarone', icon: 'syringe', tag: 'VT · AF', dose: 'With a pulse: 150 mg over 10 min, then 1 mg/min × 6 h, 0.5 mg/min × 18 h. Arrest: 300 mg push, then 150 mg',
        give: ['Stable wide-complex / VT; VF / pVT after the 3rd shock', 'AF rate or rhythm control when HF limits other drugs', 'Central line for long infusions; in-line filter'],
        hold: ['Hypotension, bradycardia, AV block', '<b>Long QTc</b> / torsades', 'Pre-excited AF (IV form)', 'Watch: phlebitis; raises digoxin and warfarin levels; thyroid, liver, lung toxicity (long term)'] },
      { id: 'proc', group: 'tachy', name: 'Procainamide', icon: 'syringe', tag: 'WPW', dose: '20–50 mg/min until rhythm stops, ↓ BP, QRS widens &gt; 50%, or 17 mg/kg; then 1–4 mg/min',
        give: ['<b>Pre-excited AF (WPW)</b>; stable monomorphic VT', 'BP and QRS / QT every few minutes during loading'],
        hold: ['<b>Prolonged QT</b>, torsades', 'Hypotension, HF', 'Renal failure (active metabolite NAPA)'] },
      { id: 'ibut', group: 'tachy', name: 'Ibutilide', icon: 'syringe', tag: 'Convert', dose: '1 mg IV over 10 min (≥ 60 kg); may repeat once',
        give: ['Chemical conversion of recent-onset AF / flutter (anticoagulation rules apply)', 'Correct K⁺ and Mg²⁺ first; defibrillator at the bedside'],
        hold: ['QTc prolonged, hypokalemia', '<b>Torsades risk</b>: ECG monitoring ≥ 4 h after the dose', 'Severe LV dysfunction'] },
      { id: 'atro', group: 'brady', name: 'Atropine', icon: 'syringe', tag: 'Brady', dose: '1 mg IV q3–5 min, max 3 mg',
        give: ['Symptomatic bradycardia: first drug', 'Sinus brady, Wenckebach (nodal blocks respond best)'],
        hold: ['Don\'t delay pacing: <b>Mobitz II / 3rd-degree with wide QRS</b>, heart transplant (likely ineffective)', 'Caution in ACS (↑ O₂ demand)', 'Not part of the arrest algorithm (asystole / PEA)'] },
      { id: 'dopa', group: 'brady', name: 'Dopamine', icon: 'syringe', tag: 'Brady', dose: '5–20 mcg/kg/min',
        give: ['Symptomatic bradycardia when atropine fails (alternative to pacing)', 'Large vein / central line; titrate to HR and BP'],
        hold: ['Tachyarrhythmias', 'Watch: extravasation (phentolamine), ischemia'] },
      { id: 'epi', group: 'arrest', name: 'Epinephrine', icon: 'syringe', tag: 'Arrest', dose: 'Arrest: 1 mg IV / IO q3–5 min. Brady drip: 2–10 mcg/min',
        give: ['Asystole / PEA: as soon as possible', 'VF / pVT: after the 2nd shock', 'Bradycardia drip when atropine fails'],
        hold: ['Push-dose and drip concentrations differ: double-check', 'Watch: tachyarrhythmias, ischemia, extravasation'] },
      { id: 'mag', group: 'arrest', name: 'Magnesium sulfate', icon: 'syringe', tag: 'Torsades', dose: '2 g IV: push in arrest; over 5–15 min with a pulse',
        give: ['<b>Torsades de pointes</b> (even with normal Mg)', 'Low Mg²⁺ with arrhythmias; keep Mg²⁺ ≥ 2'],
        hold: ['Renal failure: risk of toxicity', 'Watch: hypotension, flushing, ↓ reflexes, respiratory depression'] },
      { id: 'lido', group: 'arrest', name: 'Lidocaine', icon: 'syringe', tag: 'VF / VT', dose: '1–1.5 mg/kg IV, then 0.5–0.75 mg/kg (max 3 mg/kg); drip 1–4 mg/min',
        give: ['VF / pVT: alternative to amiodarone', 'Stable VT (alternative)'],
        hold: ['Escape rhythms (idioventricular, 3rd-degree): never', 'Toxicity: confusion, perioral numbness, tinnitus, seizures; lower dose in elderly, liver failure, HF'] },
      { id: 'dig', group: 'af', name: 'Digoxin', icon: 'pill', tag: 'AF + HF', dose: 'IV load in divided doses; target level ~0.5–0.9 ng/mL (HF)',
        give: ['AF rate control in HFrEF or hypotension (slow onset)', 'Apical pulse for 1 full minute before each dose'],
        hold: ['HR &lt; 60 (or per order); <b>K⁺ &lt; 3.5</b> (↑ toxicity), ↑ Ca²⁺, ↓ Mg²⁺, renal failure', '<b>Toxicity</b>: nausea, vomiting, yellow-green halos, confusion; PVCs, bigeminy, PAT with block, AV block → digoxin immune fab'] },
      { id: 'anti', group: 'af', name: 'Anticoagulants (AF)', icon: 'clot', tag: 'Stroke', dose: 'DOAC (apixaban, rivaroxaban, edoxaban, dabigatran) preferred; heparin around cardioversion',
        give: ['CHA₂DS₂-VASc ≥ 2 (men) / ≥ 3 (women): anticoagulate', 'AF ≥ 48 h or unknown: 3 weeks before cardioversion (or TEE), ≥ 4 weeks after'],
        hold: ['Active bleeding; recent surgery per surgeon', 'Mechanical valve or moderate–severe mitral stenosis: <b>warfarin</b>, not a DOAC', 'Renal dosing; reversal: idarucizumab (dabigatran), 4F-PCC per protocol (Xa inhibitors; andexanet alfa withdrawn from the US market Dec 2025)'] }
    ]
  };

  /* ---------- 8) guided simulator ----------
   * Deterministic teaching model (2020/2025 AHA ALS algorithms, 2023 AF guideline). A) post-op AF with RVR: stable → assess,
   * 12-lead, K / Mg, rate control, CHA₂DS₂-VASc → deteriorates → pads + SYNC + sedation → synchronized shock → sinus.
   * B) complete heart block: recognize → atropine (fails) → TCP pads + rate 70 → ↑ mA to capture → femoral pulse →
   * sedation → transvenous pacer. C) VF arrest: code + CPR → shock → CPR → check → shock → CPR + epinephrine → check →
   * shock → CPR + amiodarone + H's & T's → ROSC → post-arrest care. Wrong choices: patient unchanged in guided mode. */
  function now(st) { return 'HR ' + Math.round(st.hr) + ', BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp); }
  function chg(st, o) { Object.keys(o).forEach(function (k) { st[k] = (st[k] || 0) + o[k]; }); }
  var ARREST = { vfib: 1, asystole: 1 };
  var STEPS_A = [
    { id: 'st', label: 'Stable?', accept: ['assess'],
      cue: function (st) { return '72-year-old woman, post-op day 2 after a colectomy: palpitations. Monitor: irregular narrow tachycardia, ' + now(st) + '.'; },
      ask: 'First question?',
      why: function (st) { return 'Stable: ' + now(st) + ', alert, no chest pain, lungs clear. No instability sign → no shock now; work it up and control the rate.'; } },
    { id: 'ecg', label: '12-lead', accept: ['ecg'],
      cue: 'Stable. You want to name the rhythm for sure.',
      why: '12-lead: irregularly irregular, no P waves, narrow QRS = <b>AF with RVR</b> (onset this morning). No ST elevation.' },
    { id: 'labs', label: 'Labs', accept: ['labs'],
      cue: 'AF with RVR after surgery. What often drives it?',
      why: 'K⁺ 3.2, Mg²⁺ 1.4, Hgb 10.9, TSH pending. Post-op AF triggers: low K⁺ / Mg²⁺, pain, fluid shifts, infection, β-blocker withdrawal.' },
    { id: 'kmg', label: 'Replace', accept: ['kmg'],
      cue: 'K⁺ 3.2, Mg²⁺ 1.4.',
      why: 'Replace per protocol (target K⁺ ≥ 4, Mg²⁺ ≥ 2): low levels keep AF going and raise the risk of torsades with QT-prolonging drugs.' },
    { id: 'rate', label: 'Rate control', accept: ['diltiazem', 'metoprolol'], ok: ['digoxin'],
      okWhy: { digoxin: 'Digoxin works slowly (hours): fine as an add-on in HF or hypotension, not the fastest choice here.' },
      cue: function (st) { return 'Still AF, ' + now(st) + ', EF 60% on last echo.'; },
      ask: 'BP is fine. What controls the rate?',
      why: { diltiazem: 'Diltiazem 0.25 mg/kg IV over 2 min: rate slows. Normal EF and BP: a calcium channel blocker or β-blocker is first-line.', metoprolol: 'Metoprolol 5 mg IV over 2 min: rate slows. Normal EF and BP: β-blocker or diltiazem is first-line (β-blocker also treats post-op adrenergic drive).' } },
    { id: 'chads', label: 'Stroke risk', accept: ['chads'],
      cue: function (st) { return 'Rate controlled: ' + now(st) + '. Age 72, hypertension.'; },
      ask: 'What else does every AF patient need?',
      why: 'CHA₂DS₂-VASc = 3 (age 65–74, female, hypertension): anticoagulation recommended. Timing after surgery: discuss bleeding risk with the surgeon. Onset &lt; 48 h, but any elective cardioversion follows the anticoagulation rules.' },
    { id: 'watch', label: 'Reassess', accept: ['reassess'],
      cue: 'Plan in place. An hour passes.',
      ask: 'What now?',
      why: function (st) { return 'Reassessed: AF with RVR again, ' + now(st) + ', <b>confused, chest pressure, crackles</b>. She is now <b>unstable</b>: electricity, not more drugs.'; } },
    { id: 'prep', label: 'Prepare', all: ['pads', 'sync', 'sedate'],
      cue: function (st) { return 'UNSTABLE: ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, confused. Provider at the bedside.'; },
      ask: 'Set up for the shock: 3 things, any order.',
      why: { pads: 'Multifunction pads on (anteroposterior or anterolateral); O₂ away from the chest.', sync: 'SYNC pressed: a marker sits on every R wave. Without it, a shock on the T wave can cause VF.', sedate: 'Brief sedation + analgesia (e.g., midazolam / etomidate + fentanyl per provider), airway equipment and suction ready.' },
      wrong: { shock: 'Not yet: pads, SYNC and sedation first (it takes seconds).' } },
    { id: 'shock', label: 'Shock', accept: ['shock'],
      cue: 'Pads on, SYNC markers on every R wave, sedated. Charged to 200 J.',
      ask: '"I\'m clear, you\'re clear, everybody clear."',
      why: 'Synchronized shock 200 J → <b>sinus rhythm</b>. Recheck BP, airway and sedation recovery; start anticoagulation as soon as bleeding risk allows; replace K⁺ / Mg²⁺.' }
  ];
  var WRONG_A = {
    adenosine: 'Adenosine does not convert AF (the atria are not using the AV node circuit): it only briefly slows the rate. It is for regular narrow SVT.',
    amio: 'With a normal EF and BP, rate control comes first (β-blocker or diltiazem). Amiodarone can chemically cardiovert: stroke risk if AF has lasted ≥ 48 h without anticoagulation.',
    defib: 'Unsynchronized shocks are for pulseless VF / VT. A patient with a pulse needs a <b>synchronized</b> shock, or it may land on a T wave → VF.',
    shock: function (st) { return st.phase === 1 ? 'She is stable: no hypotension, confusion, chest pain or heart failure. Electricity is for instability.' : 'Prepare first.'; },
    sync: function (st) { return st.phase === 1 ? 'No shock indicated while she is stable.' : ''; },
    pads: function (st) { return st.phase === 1 ? 'Reasonable to have nearby, but not the priority while she is stable.' : ''; },
    sedate: 'No procedure planned yet: sedation now only drops her BP.',
    atropine: 'She is fast, not slow.',
    cpr: 'She has a pulse: no CPR.',
    check: 'She has a pulse: assess her instead.',
    reassess: function (st) { return st.phase === 1 && !st.rated ? 'Treat first, then reassess.' : 'Finish this step first.'; }
  };
  var STEPS_B = [
    { id: 'id', label: 'Name it', accept: ['ecg'],
      cue: function (st) { return '68-year-old man, dizzy, near-syncope at the bathroom: ' + now(st) + ', cool, confused. Monitor: slow and wide.'; },
      ask: 'Unstable bradycardia. Confirm the rhythm:',
      why: 'P waves march through at 90, wide QRS at 34, no relationship = <b>3rd-degree (complete) AV block</b> with a ventricular escape.' },
    { id: 'atro', label: 'First drug', accept: ['atropine'],
      cue: 'Complete heart block, BP 70s, confused.',
      ask: 'First drug?',
      why: 'Atropine 1 mg IV: <b>no change</b>, as expected in a wide-escape (infranodal) block. Reasonable to try, but don\'t wait for it: move to pacing.',
      ok: ['pads'], okWhy: { pads: 'Right: pads on while atropine is given; don\'t wait for it. Now the drug.' } },
    { id: 'tcp', label: 'Set up', all: function (st) { return st.pads ? ['tcp_on'] : ['pads', 'tcp_on']; },
      cue: function (st) { return 'Atropine did nothing. ' + now(st) + '.'; },
      ask: 'Atropine failed. Next?',
      why: { pads: 'Pads anteroposterior (preferred for pacing) + ECG leads on.', tcp_on: 'Pacer on: <b>demand</b> mode, rate <b>70</b>, output starts at 0 mA.' },
      okWhy: { dopamine: 'Also acceptable per ACLS (dopamine 5–20 mcg/kg/min) while pacing is set up.', epidrip: 'Also acceptable per ACLS (epinephrine 2–10 mcg/min) while pacing is set up.' }, ok: ['dopamine', 'epidrip'] },
    { id: 'ma', label: 'Capture', accept: ['ma'], until: function (st) { return st.ma >= 80; },
      cue: function (st) { return 'Pacing at 70, output ' + st.ma + ' mA: spikes, ' + (st.ma >= 80 ? 'wide QRS after each.' : 'nothing after them.'); },
      ask: 'Spikes but no QRS. What do you do?',
      why: function (st) { return st.ma >= 80 ? 'Output 80 mA: <b>electrical capture</b>, a wide QRS + T after every spike. Then set the output slightly above the threshold per protocol (safety margin).' : 'Output ' + st.ma + ' mA: still no capture. Keep going.'; } },
    { id: 'mech', label: 'Pulse', accept: ['femoral'],
      cue: 'Electrical capture on the monitor.',
      ask: 'Is the heart actually pumping?',
      why: 'Femoral pulse at 70/min, matching the paced rate: <b>mechanical capture</b>. BP 104/62.' },
    { id: 'comfort', label: 'Comfort', accept: ['sedate'],
      cue: 'Captured and perfusing. He is grimacing with every beat.',
      why: 'Transcutaneous pacing hurts: analgesia (e.g., fentanyl) ± sedation, titrated to BP. Check the skin under the pads.' },
    { id: 'tvp', label: 'Definitive', accept: ['tvp'],
      cue: 'Stable on TCP. This is a bridge.',
      ask: 'Next?',
      why: 'Cardiology for a <b>transvenous pacer</b> (then a permanent one if not reversible). Look for causes: inferior MI, ↑ K⁺, digoxin, β-blocker / CCB.' }
  ];
  var WRONG_B = {
    carotid: 'Muscle twitching from the pacer feels like a carotid pulse. Check a <b>femoral</b> pulse (or pleth / arterial line).',
    amio: 'Never suppress a ventricular escape rhythm: it is the only thing keeping him alive.',
    lido: 'Never suppress a ventricular escape rhythm: it is the only thing keeping him alive.',
    adenosine: 'Adenosine blocks the AV node further: dangerous in complete heart block.',
    metoprolol: 'A β-blocker slows him further.',
    diltiazem: 'A calcium channel blocker slows him further.',
    tvp: function (st) { return st.paced ? 'Yes, but first make sure he is safe on TCP.' : 'Transvenous pacing takes time: start transcutaneous pacing now as the bridge.'; },
    ma: function (st) { return st.on ? 'Do this step first.' : 'Pacer is not on yet.'; },
    femoral: function (st) { return st.ma >= 80 ? 'Do this step first.' : 'No electrical capture yet: a pulse check now only shows the escape rate.'; }
  };
  var STEPS_C = [
    { id: 'code', label: 'Recognize', all: ['code', 'cpr'],
      cue: 'Your patient (post-MI day 1) goes unresponsive. Monitor: chaotic waves. No pulse in 10 s.',
      ask: 'Two things, now:',
      why: { code: 'Code called, defibrillator coming. Check the patient, not just the monitor (leads off can look like VF).', cpr: 'CPR: 100–120/min, ≥ 2 in deep, full recoil, minimal pauses. Switch compressors every 2 min.' } },
    { id: 's1', label: 'Shock 1', accept: ['defib'],
      cue: 'Defibrillator here, pads on: VF.',
      why: 'Defibrillate 200 J biphasic (per device). VF is shockable: every minute without a shock lowers survival.' },
    { id: 'c1', label: 'CPR', accept: ['cpr'],
      cue: 'Shock delivered.',
      ask: 'Right after the shock?',
      why: 'Resume CPR <b>immediately</b> for 2 minutes: no pulse check right after a shock. IV access now (IO if IV is not quickly obtained).' },
    { id: 'k1', label: 'Check', accept: ['check'],
      cue: '2 minutes of CPR done.',
      why: 'Rhythm check (&lt; 10 s): still <b>VF</b>.' },
    { id: 's2', label: 'Shock 2', accept: ['defib'],
      cue: 'Still VF.',
      why: 'Second shock, then straight back to CPR.' },
    { id: 'c2', label: 'CPR + drug', all: ['cpr', 'epi'],
      cue: 'Second shock delivered.',
      ask: 'CPR, and which drug now?',
      why: { cpr: 'CPR 2 min.', epi: '<b>Epinephrine 1 mg IV</b> (after the 2nd shock in VF), then every 3–5 min. Flush 20 mL, raise the arm.' } },
    { id: 'k2', label: 'Check', accept: ['check'],
      cue: '2 minutes later.',
      why: 'Rhythm check: still <b>VF</b>.' },
    { id: 's3', label: 'Shock 3', accept: ['defib'],
      cue: 'Still VF.',
      why: 'Third shock, back to CPR.' },
    { id: 'c3', label: 'CPR', accept: ['cpr'],
      cue: 'Third shock delivered. Refractory VF.',
      ask: 'Right after the shock?',
      why: 'CPR 2 min; waveform capnography: ETCO₂ 18 mmHg (good compressions: aim &gt; 10).' },
    { id: 'aa', label: 'Antiarrhythmic', accept: ['amio', 'lido'], parallel: true,
      cue: 'CPR running after the 3rd shock.',
      ask: 'Which drug now?',
      why: { amio: '<b>Amiodarone 300 mg IV push</b> (second dose 150 mg). Lidocaine 1–1.5 mg/kg is an accepted alternative.', lido: '<b>Lidocaine 1–1.5 mg/kg IV</b>: an accepted alternative to amiodarone.' } },
    { id: 'ht', label: 'Why?', accept: ['hts'], parallel: true,
      cue: 'Refractory VF on CPR.',
      ask: 'Think about why:',
      why: 'H\'s &amp; T\'s: ABG, K⁺ 3.1, Mg²⁺ 1.3 → replace K⁺ / Mg²⁺. Post-MI: coronary thrombosis likely → cath lab after ROSC.' },
    { id: 'k3', label: 'Check', accept: ['check'],
      cue: 'ETCO₂ suddenly jumps from 18 to 42 mmHg.',
      ask: 'What does that suggest?',
      why: 'Rhythm check: organized sinus tachycardia with a <b>pulse</b> = <b>ROSC</b>. A sudden sustained ETCO₂ rise is often the first sign.' },
    { id: 'post', label: 'Post-arrest', all: ['ecg', 'rosc'],
      cue: function (st) { return 'ROSC: ' + now(st) + ', intubated, not following commands.'; },
      ask: 'Post-arrest care: two priorities.',
      why: { ecg: '12-lead: new ST elevation V1–V4 → <b>cath lab</b>.', rosc: 'SpO₂ 90–98%, PaCO₂ 35–45, SBP ≥ 90 / MAP ≥ 65 (norepinephrine if needed); deliberate temperature control 32–37.5 °C per protocol, prevent fever.' } }
  ];
  var WRONG_C = {
    sync: 'VF has no R waves to sync to: in SYNC mode the defibrillator will not fire. Defibrillate (unsynchronized).',
    shock: 'In SYNC mode the shock waits for an R wave, and VF has none. Use defibrillation (unsynchronized).',
    atropine: 'Atropine is not part of the arrest algorithm (removed in 2010).',
    adenosine: 'Adenosine is for stable regular SVT, never for VF.',
    check: function (st) { return st.cpr ? 'Finish the 2-minute CPR cycle before a rhythm check.' : 'Start CPR first; check the rhythm at 2 minutes.'; },
    epi: function (st) { return st.shocks < 2 ? 'In VF, epinephrine comes after the 2nd shock. Shock and CPR first.' : 'Not now.'; },
    amio: function (st) { return st.shocks < 3 ? 'Amiodarone comes after the 3rd shock in refractory VF.' : 'Not now.'; },
    lido: function (st) { return st.shocks < 3 ? 'Lidocaine (like amiodarone) comes after the 3rd shock.' : 'Not now.'; },
    defib: function (st) { return st.rhythm === 'vfib' ? 'CPR between shocks: 2 minutes, then a rhythm check.' : 'There is a pulse now: no shock.'; },
    cpr: function (st) { return st.rhythm === 'vfib' ? 'Not now: the defibrillator is ready.' : 'There is a pulse: no CPR.'; },
    femoral: 'Use the rhythm check (≤ 10 s pulse + rhythm) at 2 minutes.'
  };
  D.sim = {
    ranges: RANGES,
    monitor: { extras: ['pp', 'temp'], title: 'Dysrhythmia simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Dysrhythmia simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'AF → unstable', sub: 'sync shock', bag: 'LR', start: '72-year-old woman, post-op day 2 (colectomy): palpitations, AF 148, BP 116/72, alert.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>' + now(st) + ', sinus rhythm.</b> <b>Take-home:</b> stable AF = 12-lead, K⁺ / Mg²⁺, rate control, CHA₂DS₂-VASc. Unstable = pads + SYNC + sedation → synchronized shock (re-press SYNC for each shock).'; } },
      { id: 'b', label: 'Complete heart block', sub: 'pace', bag: 'NS', start: '68-year-old man: near-syncope, HR 34, BP 72/40, confused, cool.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>Paced at 70, ' + now(st) + '.</b> <b>Take-home:</b> unstable 3rd-degree block = atropine (don\'t wait) → transcutaneous pacing: demand, rate 60–80, ↑ mA to capture, <b>femoral</b> pulse, analgesia + sedation → transvenous pacer.'; } },
      { id: 'c', label: 'VF arrest', sub: 'defibrillate', bag: 'NS', start: 'Post-MI patient, suddenly unresponsive: VF on the monitor.', steps: STEPS_C, wrong: WRONG_C,
        summary: function (st) { return '<b>ROSC after ' + st.shocks + ' shocks: ' + now(st) + '.</b> <b>Take-home:</b> shock → CPR 2 min → check; epinephrine after the 2nd shock, amiodarone after the 3rd; hunt H\'s &amp; T\'s; then 12-lead, oxygenation, MAP ≥ 65, temperature control.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Assess: BP, mentation, chest pain, lungs', short: 'assess', icon: 'steth', kind: 'test', only: ['a'] },
      { id: 'ecg', label: '12-lead ECG / rhythm strip', short: '12-lead', icon: 'ecg', kind: 'test' },
      { id: 'labs', label: 'Labs: K⁺, Mg²⁺, CBC, TSH', short: 'labs', icon: 'flask', kind: 'test', only: ['a'] },
      { id: 'kmg', label: 'Replace K⁺ and Mg²⁺', short: 'K⁺/Mg²⁺', icon: 'drop', kind: 'fluid', only: ['a'], enabled: function (s) { return !s.kmg; } },
      { id: 'diltiazem', label: 'Diltiazem 0.25 mg/kg IV', short: 'diltiazem', icon: 'syringe', kind: 'blood', only: ['a', 'b'] },
      { id: 'metoprolol', label: 'Metoprolol 5 mg IV', short: 'metoprolol', icon: 'pill', kind: 'blood', only: ['a', 'b'] },
      { id: 'digoxin', label: 'Digoxin IV load', short: 'digoxin', icon: 'pill', kind: 'blood', only: ['a'] },
      { id: 'adenosine', label: 'Adenosine 6 mg rapid push', short: 'adenosine', icon: 'syringe', kind: 'blood' },
      { id: 'amio', label: 'Amiodarone', short: 'amiodarone', icon: 'syringe', kind: 'blood' },
      { id: 'chads', label: 'CHA₂DS₂-VASc + anticoagulation plan', short: 'CHA₂DS₂-VASc', icon: 'clot', kind: 'test', only: ['a'], enabled: function (s) { return !s.chads; } },
      { id: 'reassess', label: 'Reassess in 1 hour', short: 'reassess', icon: 'clock', kind: 'test', only: ['a'] },
      { id: 'pads', label: 'Apply multifunction pads', short: 'pads', icon: 'paddle', kind: 'key', only: ['a', 'b'], enabled: function (s) { return !s.pads; } },
      { id: 'sync', label: 'Press SYNC (check R-wave markers)', short: 'SYNC', icon: 'sync', kind: 'key', only: ['a', 'c'], enabled: function (s) { return !s.sync; } },
      { id: 'sedate', label: 'Sedation + analgesia', short: 'sedation', icon: 'syringe', kind: 'blood', only: ['a', 'b'] },
      { id: 'shock', label: 'Shock 200 J (as set)', short: 'shock', icon: 'zap', kind: 'key', only: ['a', 'c'] },
      { id: 'defib', label: 'Defibrillate 200 J (unsynchronized)', short: 'defibrillate', icon: 'zap', kind: 'key', only: ['a', 'c'] },
      { id: 'atropine', label: 'Atropine 1 mg IV', short: 'atropine', icon: 'syringe', kind: 'blood' },
      { id: 'tcp_on', label: 'Pacer on: demand, rate 70', short: 'pacer on', icon: 'pacer', kind: 'key', only: ['b'], enabled: function (s) { return !s.on; } },
      { id: 'ma', label: 'Increase output +20 mA', short: '+20 mA', icon: 'bolt', kind: 'key', only: ['b'] },
      { id: 'carotid', label: 'Check carotid pulse', short: 'carotid', icon: 'hand', kind: 'test', only: ['b'] },
      { id: 'femoral', label: 'Check femoral pulse', short: 'femoral', icon: 'hand', kind: 'test', only: ['b', 'c'] },
      { id: 'dopamine', label: 'Dopamine 5 mcg/kg/min', short: 'dopamine', icon: 'syringe', kind: 'blood', only: ['b'], enabled: function (s) { return !s.dopa; } },
      { id: 'epidrip', label: 'Epinephrine 2 mcg/min drip', short: 'epi drip', icon: 'syringe', kind: 'blood', only: ['b'], enabled: function (s) { return !s.epid; } },
      { id: 'lido', label: 'Lidocaine 1–1.5 mg/kg IV', short: 'lidocaine', icon: 'syringe', kind: 'blood', only: ['b', 'c'] },
      { id: 'tvp', label: 'Call cardiology: transvenous pacer', short: 'transvenous', icon: 'phone', kind: 'test', only: ['b'] },
      { id: 'code', label: 'Call a code, get the defibrillator', short: 'code', icon: 'phone', kind: 'test', only: ['c'], enabled: function (s) { return !s.code; } },
      { id: 'cpr', label: 'CPR 2 minutes', short: 'CPR', icon: 'hand', kind: 'key', only: ['a', 'c'] },
      { id: 'check', label: 'Rhythm + pulse check (< 10 s)', short: 'rhythm check', icon: 'pulse', kind: 'test', only: ['a', 'c'] },
      { id: 'epi', label: 'Epinephrine 1 mg IV', short: 'epinephrine', icon: 'syringe', kind: 'blood', only: ['c'] },
      { id: 'hts', label: 'Search H\'s & T\'s (ABG, K⁺, ETCO₂)', short: 'H\'s & T\'s', icon: 'search', kind: 'test', only: ['c'], enabled: function (s) { return !s.hts; } },
      { id: 'rosc', label: 'Post-ROSC bundle: O₂, MAP, temperature', short: 'post-ROSC', icon: 'thermo', kind: 'test', only: ['c'] }
    ],
    init: function (s) {
      var st;
      if (s.id === 'a') st = { scn: 'a', phase: 1, hr: 148, sbp: 116, dbp: 72, spo2: 96, rr: 20, rhythm: 'afib', k: 3.2, mg: 1.4, mental: 0, crack: 0, chest: false };
      else if (s.id === 'b') st = { scn: 'b', phase: 1, hr: 34, sbp: 72, dbp: 40, spo2: 92, rr: 22, rhythm: 'chb3', mental: 2, crack: 0.3, chest: false, ma: 0 };
      else st = { scn: 'c', phase: 1, hr: 0, sbp: 0, dbp: 0, spo2: 0, rr: 0, rhythm: 'vfib', mental: 4, crack: 0, chest: false, shocks: 0, epiN: 0, aa: false, cprN: 0, etco2: 0 };
      Object.assign(st, { t: 0, assessed: false, ecg: false, labs: false, kmg: false, rated: false, chads: false, pads: false, sync: false, sedated: false, on: false, paced: false, code: false, cpr: false, hts: false, rosc: false, dopa: false, epid: false, atro: 0 });
      if (st.scn !== 'c') Object.assign(st, { shocks: 0, epiN: 0, aa: false, cprN: 0, etco2: 0 });
      return st;
    },
    act: function (st, id) {
      var msg = '', sev = 'info', T = { assess: 2, ecg: 3, labs: 20, kmg: 30, diltiazem: 10, metoprolol: 10, digoxin: 30, adenosine: 2, amio: 10, chads: 5, reassess: 60, pads: 1, sync: 1, sedate: 3, shock: 1, defib: 1, atropine: 3, tcp_on: 1, ma: 1, carotid: 1, femoral: 1, dopamine: 5, epidrip: 5, lido: 2, tvp: 30, code: 1, cpr: 2, check: 1, epi: 1, hts: 2, rosc: 10 };
      st.t += T[id] || 1;
      var arrest = !!ARREST[st.rhythm];
      if (id === 'assess') {
        st.assessed = true;
        msg = st.phase === 1 ? 'Assessment: ' + now(st) + ', alert, no chest pain, lungs clear: <b>stable</b>.' : 'Assessment: ' + now(st) + ', ' + (st.mental ? 'confused, ' : 'alert, ') + (st.chest ? 'chest pressure, ' : '') + (st.crack > 0.3 ? 'crackles' : 'lungs clear') + '.';
        sev = st.phase === 2 ? 'critical' : 'normal';
      } else if (id === 'ecg') {
        st.ecg = true;
        if (st.scn === 'a') msg = st.rhythm === 'afib' ? '12-lead: irregularly irregular, no P waves, narrow QRS = <b>AF with RVR</b>.' : '12-lead: sinus rhythm, no acute ST changes.';
        else if (st.scn === 'b') msg = st.paced ? '12-lead: paced rhythm, 100% capture; inferior Q waves (old).' : '12-lead: <b>complete heart block</b>, atrial 90, wide escape 34; no ST elevation.';
        else msg = st.rosc ? '12-lead: ST elevation V1–V4: anterior STEMI → cath lab.' : 'No 12-lead during CPR: rhythm on the monitor is VF.';
        sev = 'severe';
      } else if (id === 'labs') {
        st.labs = true; msg = 'Labs: K⁺ ' + st.k.toFixed(1) + ', Mg²⁺ ' + st.mg.toFixed(1) + ', Hgb 10.9, troponin negative, TSH pending.'; sev = st.k < 3.5 ? 'moderate' : 'normal';
      } else if (id === 'kmg') {
        st.kmg = true; st.k = 4.1; st.mg = 2.1; msg = 'KCl and magnesium sulfate infused per protocol: K⁺ 4.1, Mg²⁺ 2.1.'; sev = 'normal';
      } else if (id === 'diltiazem' || id === 'metoprolol') {
        if (st.scn === 'b') { chg(st, { hr: -4, sbp: -8, dbp: -4 }); msg = (id === 'diltiazem' ? 'Diltiazem' : 'Metoprolol') + ': ' + now(st) + '. Slower and lower.'; sev = 'critical'; }
        else if (st.phase === 2) { chg(st, { hr: -12, sbp: -12, dbp: -8 }); msg = 'In an unstable patient: ' + now(st) + '. BP fell further.'; sev = 'critical'; }
        else if (st.rhythm === 'afib') { st.rated = true; st.hr = id === 'diltiazem' ? 102 : 106; chg(st, { sbp: -6, dbp: -4 }); msg = (id === 'diltiazem' ? 'Diltiazem 0.25 mg/kg IV over 2 min' : 'Metoprolol 5 mg IV over 2 min') + ': AF ' + now(st) + '.'; sev = 'normal'; }
        else { chg(st, { hr: -8, sbp: -6, dbp: -3 }); msg = 'Given: ' + now(st) + '.'; }
      } else if (id === 'digoxin') {
        st.rated = st.rated || false; chg(st, { hr: -6 }); msg = 'Digoxin load started: modest slowing over hours, ' + now(st) + '.'; sev = 'info';
      } else if (id === 'adenosine') {
        if (st.rhythm === 'afib') { msg = 'Adenosine: a few seconds of slowing showing fibrillatory waves, then AF at ' + Math.round(st.hr) + ' again.'; sev = 'moderate'; }
        else if (st.scn === 'b') { chg(st, { hr: -4, sbp: -6 }); msg = 'Adenosine in complete heart block: pauses, ' + now(st) + '.'; sev = 'critical'; }
        else { msg = 'No effect: adenosine does nothing for VF.'; sev = 'critical'; }
      } else if (id === 'amio') {
        if (arrest) { st.aa = true; msg = 'Amiodarone 300 mg IV push, flushed.'; sev = 'info'; }
        else if (st.scn === 'b') { chg(st, { hr: -4, sbp: -6 }); msg = 'Amiodarone suppresses the escape rhythm: ' + now(st) + '.'; sev = 'critical'; }
        else { st.rated = true; st.hr = 112; chg(st, { sbp: -8, dbp: -4 }); msg = 'Amiodarone 150 mg over 10 min: AF ' + now(st) + '.'; sev = 'moderate'; }
      } else if (id === 'chads') {
        st.chads = true; msg = 'CHA₂DS₂-VASc 3 (age 65–74, female, HTN): anticoagulation recommended; timing with the surgeon (bleeding risk).'; sev = 'info';
      } else if (id === 'reassess') {
        if (st.phase === 1 && st.rated) {
          st.phase = 2; st.hr = 168; st.sbp = 78; st.dbp = 46; st.spo2 = 91; st.rr = 26; st.mental = 2; st.crack = 0.6; st.chest = true;
          msg = '1 h later: AF ' + now(st) + ', confused, chest pressure, crackles, SpO₂ 91%: <b>unstable</b>.'; sev = 'critical';
        } else { msg = 'Reassessed: ' + now(st) + ', unchanged.'; }
      } else if (id === 'pads') {
        st.pads = true; msg = st.scn === 'b' ? 'Multifunction pads on, anteroposterior; ECG leads attached.' : 'Multifunction pads on; O₂ away from the chest.'; sev = 'normal';
      } else if (id === 'sync') {
        if (arrest) { st.sync = true; msg = 'SYNC on: no markers appear (VF has no R waves).'; sev = 'severe'; }
        else { st.sync = true; msg = 'SYNC on: a marker on every R wave.'; sev = 'normal'; }
      } else if (id === 'sedate') {
        st.sedated = true; if (st.scn === 'a') { chg(st, { sbp: -4, dbp: -2 }); st.mental = Math.max(st.mental, 1); } else if (st.paced) st.mental = 0;
        msg = st.scn === 'b' ? 'Fentanyl 25 mcg IV + low-dose midazolam: comfortable, BP holding.' : 'Etomidate + fentanyl per provider: sedated, airway equipment ready.'; sev = 'normal';
      } else if (id === 'shock' || id === 'defib') {
        var synced = id === 'shock' && st.sync;
        if (arrest) {
          if (id === 'shock' && st.sync) { msg = 'Shock button held: nothing fires (SYNC on, no R waves). VF continues.'; sev = 'critical'; }
          else {
            st.shocks += 1; st.sync = false;
            msg = 'Shock ' + st.shocks + ' delivered (200 J biphasic). Resume CPR now.'; sev = 'severe';
          }
        } else if (synced) {
          st.rhythm = 'nsr'; st.hr = 88; st.sbp = 118; st.dbp = 70; st.spo2 = 95; st.rr = 18; st.mental = st.sedated ? 1 : 0; st.crack = 0.2; st.chest = false; st.phase = 3; st.sync = false;
          msg = 'Synchronized shock 200 J → <b>sinus rhythm 88</b>, BP 118/70. (SYNC reset to off.)'; sev = 'normal';
        } else {
          st.rhythm = 'vfib'; st.hr = 0; st.sync = false; msg = 'Unsynchronized shock landed on a T wave → <b>VF</b>. Defibrillate and start CPR!'; sev = 'critical';
        }
      } else if (id === 'atropine') {
        st.atro += 1;
        if (st.scn === 'b') { msg = 'Atropine 1 mg IV: no change (' + now(st) + '): wide-escape block below the AV node.'; sev = 'moderate'; }
        else if (arrest) { msg = 'Atropine given: no effect in arrest.'; sev = 'moderate'; }
        else { chg(st, { hr: 8 }); msg = 'Atropine: ' + now(st) + '. She did not need it.'; sev = 'moderate'; }
      } else if (id === 'tcp_on') {
        st.on = true; st.rhythm = st.ma >= 80 ? 'tcp' : 'tcpnc'; msg = 'Pacer on: demand, rate 70, 0 mA. Spikes appear, nothing captured yet.'; sev = 'info';
      } else if (id === 'ma') {
        if (!st.on) { msg = 'The pacer is off.'; sev = 'moderate'; }
        else {
          st.ma = Math.min(140, st.ma + 20);
          if (st.ma >= 80) { st.paced = true; st.rhythm = 'tcp'; st.hr = 70; st.sbp = 104; st.dbp = 62; st.spo2 = 95; st.mental = 1; msg = 'Output ' + st.ma + ' mA: <b>electrical capture</b>.'; sev = 'normal'; }
          else { st.rhythm = 'tcpnc'; msg = 'Output ' + st.ma + ' mA: spikes, no capture.'; sev = 'moderate'; }
        }
      } else if (id === 'carotid') {
        msg = st.paced ? 'Carotid "pulse" felt, but it could be muscle twitching from the pacer. Not reliable.' : 'Carotid pulse at 34.'; sev = 'moderate';
      } else if (id === 'femoral') {
        msg = arrest ? 'No femoral pulse.' : st.paced ? 'Femoral pulse 70, matches the paced rate: mechanical capture.' : 'Femoral pulse ' + Math.round(st.hr) + '.'; sev = st.paced ? 'normal' : 'moderate';
      } else if (id === 'dopamine' || id === 'epidrip') {
        if (id === 'dopamine') st.dopa = true; else st.epid = true;
        if (!st.paced) { chg(st, { sbp: 8, dbp: 4, hr: 2 }); } msg = (id === 'dopamine' ? 'Dopamine 5 mcg/kg/min' : 'Epinephrine 2 mcg/min') + ': ' + now(st) + '.'; sev = 'info';
      } else if (id === 'lido') {
        if (arrest) { st.aa = true; msg = 'Lidocaine 1.5 mg/kg IV push.'; sev = 'info'; }
        else { chg(st, { hr: -4, sbp: -6 }); msg = 'Lidocaine suppresses the escape rhythm: ' + now(st) + '.'; sev = 'critical'; }
      } else if (id === 'tvp') {
        msg = 'Cardiology paged: transvenous pacing wire via the right IJ planned; keep TCP running until it captures.'; sev = 'normal';
      } else if (id === 'code') {
        st.code = true; msg = 'Code called; defibrillator and team on the way.'; sev = 'severe';
      } else if (id === 'cpr') {
        if (arrest) { st.cpr = true; st.cprN += 1; st.etco2 = 18; msg = 'High-quality CPR for 2 minutes (ETCO₂ 18).'; sev = 'info'; }
        else { msg = 'There is a pulse: no CPR.'; sev = 'moderate'; }
      } else if (id === 'check') {
        st.cpr = false;
        if (arrest && st.shocks >= 3 && st.epiN >= 1 && st.aa && st.cprN >= 3) {
          st.rhythm = 'stach'; st.hr = 112; st.sbp = 96; st.dbp = 60; st.spo2 = 93; st.rr = 14; st.mental = 4; st.rosc = true; st.etco2 = 42;
          msg = 'Rhythm check: sinus tachycardia with a pulse: <b>ROSC</b>. ' + now(st) + '.'; sev = 'normal';
        } else if (arrest && st.scn === 'a' && st.shocks >= 1 && st.cprN >= 1) {
          st.rhythm = 'nsr'; st.hr = 96; st.sbp = 98; st.dbp = 58; st.spo2 = 93; st.rr = 18; st.mental = 2; st.phase = 3;
          msg = 'Rhythm check: sinus rhythm with a pulse: <b>ROSC</b>, ' + now(st) + '. Lesson: a patient with a pulse needs <b>SYNC</b>.'; sev = 'normal';
        } else if (arrest) { msg = 'Rhythm check: still <b>VF</b>, no pulse.' + (st.scn === 'a' ? ' Defibrillate, then CPR 2 min.' : ''); sev = 'critical'; }
        else { msg = 'Pulse present: ' + now(st) + '.'; sev = 'normal'; }
      } else if (id === 'epi') {
        if (arrest) { st.epiN += 1; msg = 'Epinephrine 1 mg IV, 20 mL flush (dose ' + st.epiN + ').'; sev = 'info'; }
        else { chg(st, { hr: 20, sbp: 30, dbp: 14 }); msg = 'Epinephrine 1 mg with a pulse: ' + now(st) + '. Dangerous.'; sev = 'critical'; }
      } else if (id === 'hts') {
        st.hts = true; msg = 'ABG pH 7.18, K⁺ 3.1, Mg²⁺ 1.3, glucose 160. Replacing K⁺ / Mg²⁺. Likely coronary thrombosis (post-MI).'; sev = 'moderate';
      } else if (id === 'rosc') {
        if (st.rosc) { st.sbp = 112; st.dbp = 68; st.spo2 = 96; st.hr = 104; msg = 'Norepinephrine to MAP ≥ 65, FiO₂ to SpO₂ 90–98%, temperature control started: ' + now(st) + '.'; sev = 'normal'; }
        else { msg = 'No ROSC yet.'; sev = 'moderate'; }
      }
      var c = kit().clamp;
      if (!ARREST[st.rhythm]) { st.sbp = c(st.sbp, 40, 200); st.dbp = c(st.dbp, 20, 110); if (st.dbp > st.sbp - 8) st.dbp = st.sbp - 8; st.hr = c(st.hr, 20, 220); }
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var arrest = !!ARREST[st.rhythm], lowBP = !arrest && kit().map(st) < 65;
      var vt = arrest ? { hr: 0, sbp: 40, dbp: 20, spo2: 60, rr: st.cpr ? 10 : 0, pleth: 0.02, rhythm: st.rhythm, rhythmLabel: st.cpr ? 'VF · CPR' : undefined, temp: 36.4 } :
        { hr: st.hr, sbp: st.sbp, dbp: st.sbp > 0 ? st.dbp : 20, spo2: st.spo2, rr: st.rr, pleth: lowBP ? 0.3 : 0.8, rhythm: st.rhythm, temp: 36.8 };
      if (arrest) vt.rr = st.cpr ? 10 : 4;
      var p = { pallor: arrest ? 0.9 : lowBP ? 0.7 : 0.2, mottle: arrest ? 0.5 : 0, sweat: lowBP ? 0.7 : 0.1, cyan: arrest ? 0.6 : 0, mental: arrest ? 4 : st.mental,
        crackles: st.crack, neck: 0.2, urine: lowBP || arrest ? 0.15 : 0.5, conc: lowBP ? 0.7 : 0.3, rr: arrest ? 0 : st.rr };
      var alerts = [];
      if (arrest) alerts.push({ sev: 'critical', text: (st.rhythm === 'vfib' ? 'VF' : 'Asystole') + ', no pulse: ' + (st.rhythm === 'vfib' ? '<b>defibrillate</b>, CPR 2 min between shocks.' : 'CPR + epinephrine.') });
      if (st.scn === 'a' && st.phase === 2) alerts.push({ sev: 'critical', text: '<b>Unstable</b> AF: hypotension, confusion, chest pressure → synchronized cardioversion.' });
      if (st.scn === 'a' && st.phase === 1 && st.labs && st.k < 3.5) alerts.push({ sev: 'moderate', text: 'K⁺ ' + st.k.toFixed(1) + ', Mg²⁺ ' + st.mg.toFixed(1) + ': replace (K⁺ ≥ 4, Mg²⁺ ≥ 2).' });
      if (st.sync && !arrest && st.rhythm !== 'nsr') alerts.push({ sev: 'info', text: 'SYNC on: markers on the R waves.' });
      if (st.scn === 'b' && !st.paced) alerts.push({ sev: 'critical', text: 'Unstable bradycardia (3rd-degree): ' + (st.on ? '↑ mA until capture.' : 'atropine, then <b>pace</b>.') });
      if (st.scn === 'b' && st.paced && !st.sedated) alerts.push({ sev: 'moderate', text: 'Pacing hurts: analgesia + sedation.' });
      if (lowBP && !arrest && !(st.scn === 'b' && !st.paced) && !(st.scn === 'a' && st.phase === 2)) alerts.push({ sev: 'severe', text: 'MAP &lt; 65.' });
      if (st.rosc && st.sbp >= 100) alerts.push({ sev: 'normal', text: 'ROSC: 12-lead, oxygenation, MAP ≥ 65, temperature control.' });
      var labs = st.scn === 'a' ? [
        { label: 'K⁺', value: st.labs || st.kmg ? st.k.toFixed(1) : '—', dir: 'low', sev: !st.labs && !st.kmg ? 'info' : st.k < 3.5 ? 'moderate' : 'normal' },
        { label: 'Mg²⁺', value: st.labs || st.kmg ? st.mg.toFixed(1) : '—', dir: 'low', sev: !st.labs && !st.kmg ? 'info' : st.mg < 2 ? 'moderate' : 'normal' },
        { label: 'CHA₂DS₂-VASc', value: st.chads ? '3' : '—', sev: st.chads ? 'moderate' : 'info' }
      ] : st.scn === 'b' ? [
        { label: 'Output', value: st.ma + ' mA', sev: st.paced ? 'normal' : 'moderate' },
        { label: 'Capture', value: st.paced ? 'yes' : 'no', sev: st.paced ? 'normal' : 'critical' },
        { label: 'Atropine', value: st.atro + ' mg' }
      ] : [
        { label: 'Shocks', value: String(st.shocks), sev: 'info' },
        { label: 'Epinephrine', value: st.epiN + ' mg', sev: 'info' },
        { label: 'ETCO₂', value: st.etco2 ? st.etco2 + ' mmHg' : '—', dir: 'low', sev: st.etco2 >= 40 ? 'normal' : st.etco2 > 10 ? 'moderate' : 'info' }
      ];
      return { vitals: vt, patient: p, alerts: alerts, labs: labs,
        totals: [{ label: 'elapsed', value: st.t + ' min' }, { label: 'rhythm', value: (CU_LIB()[st.rhythm] || {}).label || st.rhythm }] };
    },
    checks: [
      { label: 'Pulse present', hint: 'No pulse → CPR + arrest algorithm', test: function (vv, st) { return !ARREST[st.rhythm]; } },
      { label: 'MAP ≥ 65', hint: 'Low BP from the rhythm = unstable', test: function (vv, st) { return ARREST[st.rhythm] ? false : kit().map(vv) >= 65; } },
      { label: 'HR 50–110', hint: function (vv, st) { return ARREST[st.rhythm] ? 'No rate' : 'HR ' + Math.round(st.hr); }, test: function (vv, st) { return ARREST[st.rhythm] ? false : st.hr >= 50 && st.hr <= 110; } },
      { label: 'Mental status', hint: function (vv, st) { var m = ARREST[st.rhythm] ? 4 : st.mental; return m === 1 ? (st.sedated ? 'Sedated' : 'Drowsy') : ['Alert', '', 'Confused', 'Obtunded', 'Unresponsive'][m]; }, test: function (vv, st) { return ARREST[st.rhythm] ? false : st.mental === 0 ? true : st.mental === 1 && st.sedated ? null : false; } },
      { label: 'SYNC before a shock', hint: function (vv, st) { return st.scn === 'c' ? 'VF: defibrillate, no SYNC' : st.sync ? 'Markers on R waves' : 'Off'; }, test: function (vv, st) { return st.scn === 'a' && st.phase === 2 ? st.sync : null; } },
      { label: 'Capture confirmed', hint: function (vv, st) { return st.scn === 'b' ? (st.paced ? 'Femoral pulse = paced rate' : 'No capture') : 'Pacing scenario'; }, test: function (vv, st) { return st.scn === 'b' ? st.paced : null; } }
    ]
  };
  function CU_LIB() { return (window.CardioUI && window.CardioUI.rhythm && window.CardioUI.rhythm.lib) || {}; }

  /* ---------- 9) quiz ---------- */
  D.quiz = [
    { tag: 'Stable AF', plan: [TP.rhythm, TP.dys, TP.meds], fig: fig('afib', 140, 'Rhythm strip: irregularly irregular narrow-complex rhythm, no P waves, rate about 140'), figCap: '6-second strip, lead II.',
      q: 'Two days after abdominal surgery, a patient has the rhythm shown at about 140/min, BP 124/76, is alert and denies chest pain. Lungs are clear. Which intervention should the nurse anticipate FIRST?',
      options: ['Synchronized cardioversion at 120 J', 'Adenosine 6 mg rapid IV push', 'IV diltiazem for rate control', 'Defibrillation at 200 J'], answer: 2,
      why: 'Stable AF with RVR: rate control (diltiazem or a β-blocker), check K⁺ / Mg²⁺, assess stroke risk. Cardioversion is for instability. Adenosine does not convert AF. Defibrillation is for pulseless rhythms.' },
    { tag: 'Name it', plan: [TP.rhythm, TP.dys], fig: fig('flutter', 75, 'Rhythm strip: sawtooth baseline with a narrow QRS every fourth wave'), figCap: '6-second strip, lead II.',
      q: 'Which rhythm is shown?',
      options: ['Atrial fibrillation with a controlled rate', 'Atrial flutter, 4:1', 'Multifocal atrial tachycardia', 'Sinus rhythm with frequent PACs'], answer: 1,
      why: 'Regular sawtooth F waves (~300/min) with a QRS after every 4th = atrial flutter with 4:1 conduction. AF has an irregular fibrillatory baseline; MAT has ≥ 3 distinct P shapes; PACs are early beats from a sinus baseline.' },
    { tag: 'Mobitz II', plan: [TP.rhythm, TP.mPace], fig: fig('mobitz2', null, 'Rhythm strip: constant PR intervals with an occasional P wave not followed by a QRS'), figCap: '6-second strip, lead II. Patient alert, BP 108/64.',
      q: 'A patient with an anterior MI develops the rhythm shown. Which action is MOST appropriate?',
      options: ['Place pacing pads; prepare to pace', 'Give atropine 1 mg and expect a lasting response', 'Document Wenckebach and keep monitoring as usual', 'Give metoprolol 5 mg IV to protect the myocardium'], answer: 0,
      why: 'Constant PR with a suddenly dropped QRS = 2nd-degree type II. The block is below the AV node and can progress to complete heart block without warning: pads on, notify, transvenous pacing is likely. Atropine is often ineffective; this is not Wenckebach (PR does not lengthen); a β-blocker worsens the block.' },
    { tag: 'Pacer: capture', plan: [TP.mPace, TP.alarm], fig: fig('ftc', null, 'Rhythm strip: pacing spikes at a regular rate; several spikes are not followed by a QRS'), figCap: 'Temporary transvenous pacer, VVI 70.',
      q: 'A patient with a temporary transvenous pacemaker has this strip and becomes lightheaded. Which action should the nurse take FIRST?',
      options: ['Raise the sensitivity number (mV)', 'Lower the rate to 50/min', 'Turn the generator off and on again', 'Increase the output (mA)'], answer: 3,
      why: 'Spikes without a QRS = failure to capture. Increase the output, then check connections, the battery and lead position (turn the patient, CXR). Sensitivity changes treat sensing problems; lowering the rate makes the bradycardia worse.' },
    { tag: 'Pacer: sensing', plan: [TP.mPace, TP.alarm], fig: fig('fts', null, 'Rhythm strip: sinus beats with pacing spikes falling at random points, including on T waves'), figCap: 'Temporary pacer VVI 60, sensitivity 20 mV.',
      q: 'The strip shows pacing spikes falling within the patient\'s own QRS complexes and T waves. Which change should the nurse anticipate?',
      options: ['Raise the mV number to make the pacer less sensitive', 'Lower the mV number to make the pacer more sensitive', 'Increase the output (mA) until every spike captures', 'Increase the rate to overdrive the sinus rhythm'], answer: 1,
      why: 'Undersensing: the pacer does not "see" intrinsic beats and fires into them; a spike on the T wave can cause VT / VF. Increase sensitivity by lowering the mV setting (and check lead position). Raising the mV makes undersensing worse.' },
    { tag: 'QTc', plan: [TP.cond, TP.meds],
      q: 'A patient on IV haloperidol has HR 100/min and a measured QT of 0.40 s. Using Bazett\'s formula, what is the QTc and its significance?',
      options: ['About 0.52 s: high torsades risk', 'About 0.40 s: normal', 'About 0.67 s: needs defibrillation', 'About 0.31 s: short QT'], answer: 0,
      why: 'RR = 60 ÷ 100 = 0.6 s; √0.6 ≈ 0.77; 0.40 ÷ 0.77 ≈ 0.52 s. QTc &gt; 0.50 s is high risk for torsades: notify, review QT-prolonging drugs, keep K⁺ ≥ 4 and Mg²⁺ ≥ 2.' },
    { tag: 'Torsades', plan: [TP.cond, TP.rhythm, TP.meds], fig: fig('tdp', null, 'Rhythm strip: polymorphic wide-complex tachycardia twisting around the baseline'), figCap: 'Runs ending on their own; BP 104/68 between runs.',
      q: 'A patient with a QTc of 560 ms has recurrent self-terminating runs of the rhythm shown and is alert between runs. Which medication should the nurse prepare FIRST?',
      options: ['Amiodarone 150 mg IV over 10 minutes', 'Procainamide 20–50 mg/min infusion', 'Adenosine 6 mg rapid IV push', 'Magnesium sulfate 2 g IV'], answer: 3,
      why: 'Torsades de pointes: magnesium 2 g IV, stop QT-prolonging drugs, correct K⁺. Amiodarone and procainamide prolong the QT further. Pulseless or sustained and unstable: defibrillate (unsynchronized).' },
    { tag: 'Digoxin', plan: [TP.meds, TP.lytes, TP.fe],
      q: 'A patient on digoxin and furosemide reports nausea and yellow-green halos around lights. HR is 52 with new ventricular bigeminy. Which laboratory value MOST increases the risk of digoxin toxicity?',
      options: ['Sodium 138 mEq/L', 'Creatinine 0.8 mg/dL', 'Potassium 2.9 mEq/L', 'Magnesium 2.2 mg/dL'], answer: 2,
      why: 'Hypokalemia (often from loop diuretics) increases digoxin binding and toxicity; low Mg²⁺, high Ca²⁺ and renal failure also raise risk. Hold digoxin, notify, check a level and K⁺; digoxin immune fab for life-threatening toxicity.' },
    { tag: 'Adenosine', plan: [TP.meds, TP.rhythm],
      q: 'A stable patient has a regular narrow-complex tachycardia at 188/min that did not respond to vagal maneuvers. How should the nurse give the prescribed adenosine?',
      options: ['6 mg IV over 2 minutes through a hand vein', '6 mg rapid IV push at a proximal port, then a 20 mL saline flush', '12 mg diluted in 50 mL, infused over 10 minutes', '6 mg IV push slowly, then wait 10 minutes to flush'], answer: 1,
      why: 'Adenosine has a half-life of seconds: push rapidly at the port closest to the heart, flush immediately with 20 mL, raise the arm, and run a strip. If no conversion, 12 mg. Warn about brief chest pressure, flushing and asystole.' },
    { tag: 'Cardioversion', plan: [TP.proc, TP.sed, TP.rhythm],
      q: 'A patient in AF with RVR becomes hypotensive and confused. The team prepares for synchronized cardioversion. Which action is MOST important before delivering the shock?',
      options: ['Set the energy to 360 J monophasic', 'Increase the O₂ flow at the patient\'s face', 'Confirm a sync marker on each R wave', 'Hold sedation so the patient can report pain'], answer: 2,
      why: 'Without synchronization the shock can land on the T wave (R-on-T) and cause VF. Sedate a conscious patient if time allows, move O₂ away from the chest, and use the device\'s recommended energy (AF ≥ 200 J biphasic per 2025 AHA).' },
    { type: 'sata', tag: 'Cardioversion safety', plan: [TP.proc, TP.sed],
      q: 'Which actions are correct for synchronized cardioversion? Select all that apply.',
      options: ['Press SYNC again before each additional shock', 'Give sedation to a conscious patient if time allows', 'Move the oxygen source away from the chest', 'Use synchronized mode for pulseless VT', 'Announce "clear" and look before shocking'], answer: [0, 1, 2, 4],
      why: 'Many defibrillators return to unsynchronized mode after each shock. Sedation, O₂ away from the chest, and a visual "all clear" are standard. Pulseless VT is defibrillated (unsynchronized): there may be no R waves to sync to and delay is lethal.' },
    { tag: 'AF + cardioversion', plan: [TP.dys, TP.meds, TP.collab],
      q: 'A stable patient has AF of unknown duration and is not anticoagulated. The provider wants to restore sinus rhythm electively. What should the nurse anticipate?',
      options: ['TEE first, or 3 weeks of anticoagulation', 'Cardioversion today, since the patient is hemodynamically stable', 'Aspirin 325 mg, then cardioversion within the hour', 'Adenosine to convert the rhythm chemically first'], answer: 0,
      why: 'AF ≥ 48 h or of unknown duration may have a left atrial appendage clot: 3 weeks of therapeutic anticoagulation (or a TEE showing no thrombus) before cardioversion, and at least 4 weeks after. Aspirin is not adequate; adenosine does not convert AF.' },
    { tag: 'Heart block', plan: [TP.rhythm, TP.mPace, TP.emerg], fig: fig('chb3', 40, 'Rhythm strip: regular P waves unrelated to slow wide QRS complexes'), figCap: 'BP 74/40, confused.',
      q: 'A patient has the rhythm shown, BP 74/40 and new confusion. Atropine 1 mg IV had no effect. What is the next priority?',
      options: ['Repeat atropine every minute up to 6 mg', 'Give adenosine 6 mg to reset the AV node', 'Start amiodarone 150 mg IV over 10 minutes', 'Start transcutaneous pacing'], answer: 3,
      why: 'Unstable complete heart block with a wide escape (block below the AV node) rarely responds to atropine (max 3 mg): pace (or dopamine / epinephrine drip) and arrange transvenous pacing. Adenosine and amiodarone can suppress the escape rhythm.' },
    { tag: 'TCP', plan: [TP.mPace, TP.resp],
      q: 'During transcutaneous pacing, the monitor shows a wide QRS after every pacing spike at 80 mA. What should the nurse do next?',
      options: ['Feel for a femoral pulse', 'Feel for a carotid pulse', 'Lower the output to 40 mA', 'Stop sedation to assess the patient'], answer: 0,
      why: 'Electrical capture must be confirmed as mechanical capture: a pulse at the paced rate. Skeletal muscle twitching from TCP can mimic a carotid pulse, so check the femoral artery (or pleth / arterial line). Keep analgesia and sedation going.' },
    { tag: 'VF', plan: [TP.emerg, TP.rhythm, TP.meds],
      q: 'A patient in VF has received 2 shocks with CPR between them and still has no pulse. Which drug should be given now, during CPR?',
      options: ['Amiodarone 150 mg IV over 10 minutes', 'Atropine 1 mg IV, repeated in 3 minutes', 'Epinephrine 1 mg IV', 'Adenosine 12 mg rapid IV push'], answer: 2,
      why: 'In shockable arrest, epinephrine 1 mg is given after the 2nd shock (then every 3–5 min); amiodarone 300 mg comes after the 3rd shock (150 mg over 10 min is the dose for VT with a pulse). Atropine and adenosine have no role in VF.' }
  ];

  /* ---------- 10) references ---------- */
  D.refs = {
    list: [
      'Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: adult basic and advanced life support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16 suppl 2):S366-S468.',
      'American Heart Association. 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025.',
      'Perman SM, Elmer J, Maciel CB, et al. 2023 American Heart Association focused update on adult advanced cardiovascular life support: an update to the American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2024;149(5):e254-e273.',
      'Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS guideline for the diagnosis and management of atrial fibrillation: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(1):e1-e156.',
      'Page RL, Joglar JA, Caldwell MA, et al. 2015 ACC/AHA/HRS guideline for the management of adult patients with supraventricular tachycardia: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines and the Heart Rhythm Society. Circulation. 2016;133(14):e506-e574.',
      'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS guideline on the evaluation and management of patients with bradycardia and cardiac conduction delay: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines and the Heart Rhythm Society. Circulation. 2019;140(8):e382-e482.',
      'Al-Khatib SM, Stevenson WG, Ackerman MJ, et al. 2017 AHA/ACC/HRS guideline for management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines and the Heart Rhythm Society. Circulation. 2018;138(13):e272-e391.',
      'Sandau KE, Funk M, Auerbach A, et al. Update to practice standards for electrocardiographic monitoring in hospital settings: a scientific statement from the American Heart Association. Circulation. 2017;136(19):e273-e344.',
      'Drew BJ, Ackerman MJ, Funk M, et al. Prevention of torsade de pointes in hospital settings: a scientific statement from the American Heart Association and the American College of Cardiology Foundation. Circulation. 2010;121(8):1047-1060.',
      'American Association of Critical-Care Nurses. AACN Practice Alert: accurate dysrhythmia monitoring in adults. Crit Care Nurse. 2016;36(6):e26-e34.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'ACLS algorithms and drug doses follow the 2020 AHA adult ALS guidelines, the 2023 focused update and the 2025 AHA Guidelines for CPR and ECC (initial synchronized cardioversion energy: AF ≥ 200 J, flutter 200 J, narrow-complex tachycardia 100 J, monomorphic VT 100 J; IV access before IO; deliberate temperature control); defibrillation and cardioversion energies are device-specific (follow the manufacturer). AF rate control, anticoagulation and cardioversion follow the 2023 ACC/AHA/ACCP/HRS guideline. Pacing, cardioversion and ECG monitoring procedures follow the AACN Procedure Manual and the AHA practice standards. Verify against current editions and local protocols. Flowcharts are an original teaching summary based on the AHA Guidelines for CPR and ECC (Panchal 2020; Perman 2024; 2025 update); they are not reproductions of AHA algorithm graphics and are not reviewed or endorsed by the American Heart Association.',
    disclaimer: 'For education only. Patients are fictional; doses, energies and device settings are typical adult teaching values. Always follow provider orders, your institution\'s protocols, device instructions and product labels.'
  };

  window.SHOCK_DATA = D;
})();
