/*
 * Cardiogenic shock — page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js,
 * assets/cardio/cardio.js (incl. the add-on block at its end: calc, iabp, vis 'mcs') and assets/lesson/lesson.js).
 * Fields marked "html" there may contain simple inline HTML.
 * Clinical source of truth: AHA scientific statement on contemporary management of cardiogenic shock (van Diepen 2017),
 * SCAI SHOCK stage classification expert consensus update (Naidu 2022), 2025 ACC/AHA/ACEP/NAEMSP/SCAI ACS guideline
 * (cardiogenic shock: emergent revascularization of the culprit artery, MCS selection), DanGer Shock 2024, ECLS-SHOCK 2023,
 * IABP-SHOCK II 2012, SHOCK 1999, CULPRIT-SHOCK 2017, SOAP II 2010, 2022 AHA/ACC/HFSA HF guideline, and the CCRN Exam Handbook
 * bibliography (Hartjes 2023; Johnson 2023 AACN Procedure Manual). Test-plan wording in D.exam and quiz `plan` tags is quoted
 * verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, Adult CCRN Test Plan.
 * Teaching values only (BSA 2.0 m² for CO = CI × BSA); fictional patients.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }
  var BSA = 2.0;
  function mapOf(v) { return v.dbp + (v.sbp - v.dbp) / 3; }
  function cpoOf(v) { var co = v.co != null ? v.co : (v.ci || 0) * BSA; return mapOf(v) * co / 451; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Shock states', href: 'index.html' },
    links: [{ label: 'Multisystem', href: '../../index.html#multisystem', icon: 'grid' }, { label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: '../../index.html#multisystem' }, { label: '17. Shock states', href: 'index.html' }, { label: 'Cardiogenic' }],
    end: 'Done with cardiogenic shock?',
    next: { label: 'Obstructive shock', href: 'obstructive.html' },
    endLinks: [{ label: 'Related: Cardiomyopathy (HOCM, Takotsubo)', href: '../cardiovascular/cardiomyopathy.html', icon: 'heart' },
      { label: 'Related: Cardiac infection and inflammation (fulminant myocarditis)', href: '../cardiovascular/cardiac-infection-inflammation.html', icon: 'heart' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Cardiogenic Shock',
    lead: 'The pump fails: ↓ cardiac output → hypoperfusion, while pressure backs up into the lungs. Cold and wet.',
    eyebrow: 'CCRN test plan · Cardiovascular 8 · Multisystem 17',
    format: { type: 'full', min: 60 },
    hero: ['#0b2545', '#173f73', '#c2255c'],
    chips: [
      { label: 'CI', dir: 'down', nl: '2.5–4' }, { label: 'PAWP', dir: 'up', nl: '8–12' }, { label: 'CVP', dir: 'up', nl: '2–6' },
      { label: 'SVR', dir: 'up', nl: '800–1200' }, { label: 'SvO₂', dir: 'down', nl: '60–75%' }, { label: 'CPO', dir: 'down', nl: '~1 W' }
    ],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: inside cardiogenic shock', sub: 'About 2½ minutes, narrated: the pump fails → the spiral → the shock team breaks it.', components: ['journey'] },
      { id: 'causes', nav: 'Causes', title: 'Causes', sub: 'Mostly a big MI. Tap a cause.', components: ['causes'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside: SCAI stages A → E', sub: 'Pick a stage. Tap the numbered chips to assess.', components: ['bedside'] },
      { id: 'hemo', nav: 'Numbers', title: 'Hemodynamics: the numbers', sub: 'What defines CS on the PA catheter. Then calculate cardiac power and PAPi.', components: ['tiles', 'calc'] },
      { id: 'inside', nav: 'Inside the body', title: 'Inside the body: the death spiral', sub: 'Step through the spiral. Then tap a fix to see where it breaks it.', components: ['body', 'cycle'] },
      { id: 'lvrv', nav: 'LV vs RV', title: 'LV vs RV shock + mechanical complications', sub: 'Same shock, opposite fluid rules. "Compare all" puts them side by side.', components: ['classify'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: priorities and drugs', sub: 'Step through care. Flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'mcs', nav: 'MCS', title: 'Mechanical circulatory support', sub: 'Tap a device. Time the balloon. Then troubleshoot the alarms.', components: ['devices', 'iabp', 'redflags'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Cardiogenic shock simulator', sub: 'Two patients: LV and RV shock. Every choice changes the monitor.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-cardiogenic.html?embed=1',
    href: 'journey-cardiogenic.html',
    title: '3D animation: inside cardiogenic shock',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    cs: 'Cardiogenic shock',
    acs: 'Acute coronary syndrome',
    cath: 'Cardiac/vascular catheterization',
    dys: 'Dysrhythmias',
    struct: 'Structural heart defects (acquired and congenital, including valvular disease)',
    shock: 'Shock states (e.g., distributive, obstructive)',
    mods: 'Multi-organ dysfunction syndrome (MODS)',
    ape: 'Acute pulmonary edema',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    alarm: 'Manage device alarms based on change in patient condition',
    resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    mMcs: 'mechanical circulatory support devices',
    mEcmo: 'extracorporeal membrane oxygenation (ECMO)',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    mCath: 'cardiac catheterization',
    mPace: 'temporary pacing',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    collab: 'Collaboration'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['8. ' + TP.cs, '1. ' + TP.acs, '7. ' + TP.cath, '10. ' + TP.dys, '14. ' + TP.struct] },
      { label: 'Multisystem · Respiratory', icon: 'lungs', items: ['Multisystem 17. ' + TP.shock, 'Multisystem 12. ' + TP.mods, 'Respiratory 1. ' + TP.ape] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.early, TP.rhythm, TP.alarm, TP.resp, TP.emerg] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mMcs, TP.mHemo, TP.mCath, TP.mPace, TP.meds, TP.mEcmo] },
      { label: 'Professional caring', icon: 'star', items: ['D. ' + TP.collab] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Cardiovascular is 13% of the exam; Multisystem 16%.'
  };

  /* ---------- 1) causes ---------- */
  D.causes = [
    { group: 'Acute MI: LV pump failure', color: '#c92a2a', icon: 'heart', items: [
      { icon: 'heart', label: 'Large MI (often anterior)', note: 'The classic cause (historically ~80% of CS): about 40% or more of the LV stops squeezing. LAD occlusion most often. Time is muscle.' },
      { icon: 'clock', label: 'Late or failed reperfusion', note: 'Late presentation, reinfarction, stent thrombosis: more dead and stunned muscle.' }
    ] },
    { group: 'Mechanical complications of MI', color: '#e8590c', icon: 'warn', items: [
      { icon: 'pulse', label: 'Papillary muscle rupture', note: 'Acute severe mitral regurgitation: sudden pulmonary edema + shock, new apical murmur, giant v waves on the PAWP tracing.' },
      { icon: 'heart', label: 'Ventricular septal rupture', note: 'Left-to-right shunt: new harsh holosystolic murmur, O₂ step-up from RA to PA. Usually days 3–5.' },
      { icon: 'drop', label: 'LV free wall rupture', note: 'Bleeding into the pericardium: tamponade, PEA arrest. Emergency pericardiocentesis as a bridge to surgery.' }
    ] },
    { group: 'Right ventricle', color: '#7048e8', icon: 'lungs', items: [
      { icon: 'heart', label: 'RV infarct', note: 'Inferior STEMI from a proximal RCA occlusion. Hypotension + JVD + clear lungs. Preload-dependent: no nitrates or diuretics.' },
      { icon: 'lungs', label: 'Acute RV pressure overload', note: 'Massive PE or a pulmonary hypertension crisis can fail the RV (see obstructive shock).' }
    ] },
    { group: 'Not ischemic', color: '#1971c2', icon: 'virus', items: [
      { icon: 'refresh', label: 'Acute-on-chronic HF', note: 'End-stage cardiomyopathy that decompensates. In many CICUs now as common as MI-related CS.' },
      { icon: 'virus', label: 'Fulminant myocarditis', note: 'Often young, after a viral illness; troponin up, normal coronaries. May need MCS as a bridge to recovery.' },
      { icon: 'bolt', label: 'Arrhythmias', note: 'VT storm, AF with RVR, complete heart block: too fast to fill or too slow to pump.' },
      { icon: 'brain', label: 'Takotsubo (stress)', note: 'Apical ballooning after emotional or physical stress. If LV outflow obstruction: avoid inotropes, careful fluids.' },
      { icon: 'pulse', label: 'Valve disaster', note: 'Acute aortic or mitral regurgitation (endocarditis, dissection), critical aortic stenosis.' },
      { icon: 'pill', label: 'Drugs, post-op', note: 'β-blocker / calcium-channel blocker overdose; after cardiac surgery (post-cardiotomy shock).' }
    ] }
  ];

  /* ---------- 2) bedside: SCAI SHOCK stages A–E ---------- */
  var CPO_TILE = { key: 'cpo', label: 'CPO', unit: 'W', dec: 2, calc: cpoOf };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 94, critLo: 90 },
    rr: { lo: 12, hi: 20, critLo: 8, critHi: 29 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    pp: { lo: 30, critLo: 20 },
    uo: { lo: 35, critLo: 20 },
    lact: { hi: 2, critHi: 4 },
    cvp: { lo: 2, hi: 6, critHi: 15 }, pawp: { lo: 8, hi: 12, critHi: 18 }, ci: { lo: 2.5, hi: 4.0, critLo: 2.2 }, svr: { lo: 800, hi: 1200 },
    svo2: { lo: 60, hi: 75, critLo: 50 }, cpo: { lo: 0.8, critLo: 0.6 }
  };
  function stv(o) { o.svr = Math.round((mapOf(o) - o.cvp) * 80 / o.co); return o; }
  D.bedside = {
    stageTitle: 'SCAI stage',
    infoTitle: 'what defines the stage',
    infoNote: '<b>SCAI SHOCK stages (2022 update)</b> describe severity at the bedside and are reassessed over time: patients move up and down. Add the modifier <b>"A"</b> after a cardiac arrest (e.g., C<sub>A</sub>); arrest with coma carries the worst prognosis.',
    monitorTitle: 'CICU · Bed 3',
    bagLabel: 'NE',
    mapTarget: 65,
    teaching: '<b>Hypotension is not required.</b> Cool, clammy skin, a narrow pulse pressure, new confusion, ↓ urine and a lactate ≥ 2 mean <b>hypoperfusion</b> = shock, even with a "normal" BP (high SVR). Stage it, call early.',
    pearls: [
      { icon: 'pulse', text: '<b>Narrow pulse pressure</b> = small stroke volume. Proportional PP (SBP − DBP) ÷ SBP &lt; 25% ≈ CI &lt; 2.2.' },
      { icon: 'lungs', text: '<b>LV shock is wet:</b> crackles, S3, ↑ PAWP. <b>RV shock</b>: JVD with <b>clear lungs</b>.' },
      { icon: 'flask', text: '<b>Lactate ≥ 2</b> + cold = SCAI C. Rising despite drugs = D: escalate.' }
    ],
    extras: ['pp', 'uo', 'lact'],
    hemo: { title: 'PA catheter', keys: ['cvp', 'pawp', 'ci', 'svr', 'svo2', CPO_TILE] },
    ranges: RANGES,
    infoRows: [{ key: 'scai', label: 'Definition' }, { key: 'perf', label: 'Perfusion / exam' }, { key: 'bp', label: 'Blood pressure' }, { key: 'lact', label: 'Lactate (mmol/L)' }, { key: 'hemo', label: 'Hemodynamics' }, { key: 'tx', label: 'Typical care' }],
    stages: [
      { id: 'a', label: 'A · At risk', short: 'A', col: 'A', sub: 'at risk', sev: 'normal',
        vitals: stv({ hr: 92, sbp: 126, dbp: 78, spo2: 96, rr: 18, temp: 36.8, pleth: 0.9, rhythm: 'sinus', st: 3, lead: 'V2', uo: 55, lact: 1.4, cvp: 7, pawp: 15, ci: 2.6, co: 5.2, svo2: 68 }),
        patient: { pallor: 0.15, mottle: 0, sweat: 0.35, cyan: 0, mental: 0, neck: 0.1, urine: 0.5, conc: 0.3, edema: 0, crackles: 0.1, rr: 18 },
        info: { scai: 'At risk: large MI or HF, no shock yet', perf: 'Warm, well perfused, alert', bp: 'Normal', lact: '< 2', hemo: 'CI ≥ 2.5; CVP, PAWP normal or mildly ↑', tx: 'Reperfuse fast; trend HR, pulse pressure, UO, mentation' } },
      { id: 'b', label: 'B · Beginning', short: 'B', col: 'B', sub: 'pre-shock', sev: 'mild',
        vitals: stv({ hr: 112, sbp: 88, dbp: 62, spo2: 94, rr: 22, temp: 36.7, pleth: 0.7, rhythm: 'sinus', st: 3, lead: 'V2', uo: 40, lact: 1.7, cvp: 10, pawp: 19, ci: 2.2, co: 4.4, svo2: 62 }),
        patient: { pallor: 0.35, mottle: 0, sweat: 0.5, cyan: 0, mental: 1, neck: 0.3, urine: 0.4, conc: 0.45, edema: 0, crackles: 0.3, rr: 22 },
        info: { scai: 'Beginning (pre-shock): hypotension or tachycardia, without hypoperfusion', perf: 'Still warm; JVD or crackles may appear', bp: 'SBP < 90, MAP < 60 or ↓ > 30 from baseline; or HR ↑', lact: '< 2', hemo: 'CI ≥ 2.2 (falling)', tx: 'Shock team aware; small fluid only if dry; consider inotrope' } },
      { id: 'c', label: 'C · Classic', short: 'C', col: 'C', sub: 'hypoperfusion', sev: 'moderate', tag: 'Shock',
        vitals: stv({ hr: 120, sbp: 86, dbp: 68, spo2: 91, rr: 26, temp: 36.5, pleth: 0.45, rhythm: 'sinus', st: 3, lead: 'V2', uo: 20, lact: 3.4, cvp: 14, pawp: 26, ci: 1.6, co: 3.2, svo2: 52 }),
        patient: { pallor: 0.65, mottle: 0.3, sweat: 0.8, cyan: 0.15, mental: 2, neck: 0.55, urine: 0.2, conc: 0.7, edema: 0.1, crackles: 0.6, rr: 26 },
        info: { scai: 'Classic: hypoperfusion that needs drugs or a device beyond volume', perf: 'Cold, clammy, ↓ UO, new confusion; mottling may start', bp: 'Usually low (relative hypotension); may be "normal"', lact: '≥ 2', hemo: 'CI < 2.2, PAWP > 15, CPO < 0.6 W', tx: 'Norepinephrine ± inotrope, emergent PCI, PA catheter, MCS decision' } },
      { id: 'd', label: 'D · Deteriorating', short: 'D', col: 'D', sub: 'failing therapy', sev: 'severe', tag: 'Escalate',
        vitals: stv({ hr: 128, sbp: 80, dbp: 62, spo2: 89, rr: 30, temp: 36.3, pleth: 0.3, rhythm: 'sinus', st: 3, lead: 'V2', uo: 10, lact: 5.8, cvp: 16, pawp: 30, ci: 1.4, co: 2.8, svo2: 45 }),
        patient: { pallor: 0.8, mottle: 0.6, sweat: 0.9, cyan: 0.3, mental: 3, neck: 0.7, urine: 0.1, conc: 0.85, edema: 0.2, crackles: 0.8, rr: 30 },
        info: { scai: 'Deteriorating: worse despite initial therapy (≈ 30 min)', perf: 'Any of C, getting worse', bp: 'Falling on 1–2 drugs', lact: 'Rising (often > 5)', hemo: 'CI ↓, PAWP ↑, CPO ≤ 0.4 W', tx: 'Escalate: more drugs and/or MCS' } },
      { id: 'e', label: 'E · Extremis', short: 'E', col: 'E', sub: 'collapse', sev: 'critical', tag: 'Life-threatening',
        vitals: stv({ hr: 138, sbp: 66, dbp: 50, spo2: 85, rr: 32, temp: 36.0, pleth: 0.12, rhythm: 'sinus', st: 3, lead: 'V2', uo: 0, lact: 9.6, cvp: 20, pawp: 34, ci: 1.0, co: 2.0, svo2: 36 }),
        patient: { pallor: 1, mottle: 0.9, sweat: 1, cyan: 0.55, mental: 4, neck: 0.85, urine: 0.03, conc: 1, edema: 0.2, crackles: 0.9, rr: 32 },
        info: { scai: 'Extremis: circulatory collapse, refractory arrest, ECPR', perf: 'Near-pulseless, mottled, unresponsive', bp: 'Profound hypotension despite max support (or CPR)', lact: 'Often ≥ 8', hemo: 'CPO < 0.3 W; multiple devices', tx: 'VA-ECMO / ECPR per team; goals-of-care conversation' } }
    ],
    signs: [
      { label: 'Tachycardia, narrow PP', from: 1, early: true },
      { label: 'Anxious, restless', from: 1, early: true },
      { label: 'JVD, crackles, S3', from: 1 },
      { label: 'Cool, clammy skin', from: 2 },
      { label: 'UO < 0.5 mL/kg/h', from: 2 },
      { label: 'Lactate ≥ 2, SvO₂ < 60%', from: 2 },
      { label: 'New confusion', from: 2 },
      { label: 'Mottling; worse on drugs', from: 3, late: true },
      { label: 'Collapse, arrest', from: 4, late: true }
    ],
    zoom: [
      { label: 'Face + neck', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Chest + arm', icon: 'heart', viewBox: '220 140 150 112' }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 78, ax: 190, ay: 116, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['Anxious → restless → confused → lethargic', 'New confusion = ↓ brain perfusion (cold)'],
        now: ['Alert, anxious (chest pain)', 'Restless', 'Confused, slow to answer', 'Agitated, then drowsy', 'Unresponsive'] },
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin: cold and clammy?', short: 'Skin',
        look: ['Cool, pale, sweaty = SNS vasoconstriction ("cold")', 'Mottling starts at the knees: score it and trend it', 'Cap refill &gt; 3 s'],
        now: ['Warm, sweaty (pain)', 'Cool hands', 'Cold, clammy, pale', 'Mottled knees, cap refill 5 s', 'Mottled to the thighs, dusky'] },
      { id: 'jvd', x: 196, y: 228, ax: 210, ay: 174, icon: 'user', title: 'Neck veins: JVD', short: 'JVD',
        look: ['JVD at 45° = ↑ CVP: RV or biventricular failure', '<b>RV infarct:</b> JVD + clear lungs + hypotension', 'Kussmaul sign (JVD rises on inspiration): RV infarct'],
        now: ['Flat at 45°', 'JVD 4 cm', 'JVD to the jaw', 'JVD to the jaw', 'Distended'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'steth', title: 'Lungs: crackles', short: 'Crackles',
        look: ['LV failure → ↑ PAWP → crackles, pink frothy sputum, ↓ SpO₂', 'Shock with <b>clear</b> lungs: think RV, hypovolemia or obstruction'],
        now: ['Clear', 'Fine bibasilar crackles', 'Crackles halfway up', 'Crackles to the apices, frothy sputum', 'Wet; bag-mask / ventilator'] },
      { id: 's3', x: 236, y: 300, ax: 258, ay: 205, icon: 'heart', title: 'Heart sounds: S3, new murmur', short: 'S3 / murmur',
        look: ['S3 = high filling pressure, failing LV', '<b>New holosystolic murmur</b> after MI = papillary muscle rupture or VSR: call now', 'Muffled sounds + JVD + hypotension = tamponade (free wall rupture)'],
        now: ['S4', 'S3', 'S3 gallop', 'S3; soft new systolic murmur?', 'Distant, fast'] },
      { id: 'pulse', x: 330, y: 254, ax: 342, ay: 216, icon: 'pulse', title: 'Pulse + pulse pressure', short: 'Pulse',
        look: ['Narrow pulse pressure = small stroke volume', 'Weak, thready; pulsus alternans in severe LV failure', 'Dysrhythmias are common: VT, AF, heart block'],
        now: ['2+, regular; PP 48', '1+ to 2+; PP 26', 'Thready; PP 18', 'Weak; PP 18', 'Barely palpable'] },
      { id: 'urine', x: 470, y: 330, ax: 396, ay: 330, icon: 'drop', title: 'Urine output', short: 'Urine',
        look: ['Goal ≥ 0.5 mL/kg/h: hourly with a Foley', '↓ UO is an early sign of kidney hypoperfusion; Cr rises later'],
        now: ['55 mL/h', '40 mL/h', '20 mL/h, dark', '10 mL/h', 'Anuric'] },
      { id: 'lact', x: 500, y: 52, icon: 'flask', title: 'Lactate', short: 'Lactate',
        look: ['≥ 2 mmol/L with hypoperfusion = SCAI C', 'Trend every 1–2 h: clearing = therapy working', 'Rising despite therapy = SCAI D: escalate'],
        now: ['1.4', '1.7', '3.4', '5.8 and rising', '9.6'] },
      { id: 'svo2', x: 580, y: 52, icon: 'gauge', title: 'SvO₂ (PA) / ScvO₂ (CVC)', short: 'SvO₂',
        look: ['Low flow → tissues extract more O₂ → <b>SvO₂ &lt; 60%</b>', 'Normal SvO₂ 60–75%; ScvO₂ 70–80%', 'Also ↓ with anemia, hypoxemia, fever, shivering'],
        now: ['68%', '62%', '52%', '45%', '36%'] }
    ]
  };

  /* ---------- 3) hemodynamics: numbers + calculators ---------- */
  D.tiles = [
    { icon: 'gauge', sev: 'critical', title: 'Hypotension', big: 'SBP < 90', text: 'For ≥ 30 min, MAP &lt; 60–65, or drugs needed to hold it. <b>Normotensive CS exists</b> (very high SVR).' },
    { icon: 'heart', sev: 'severe', title: 'Cardiac index', big: 'CI < 2.2', text: 'L/min/m² (&lt; 1.8 without support). Normal 2.5–4.0.' },
    { icon: 'lungs', sev: 'severe', title: 'Filling pressure', big: 'PAWP > 15–18', text: 'mmHg: the LV is full but can\'t empty. <b>RV shock:</b> CVP &gt; 15 with a normal or low PAWP.' },
    { icon: 'pipes', sev: 'moderate', title: 'SVR', big: '↑ > 1200', text: 'Compensatory vasoconstriction = ↑ afterload. A <b>low</b> SVR suggests mixed shock (SIRS, sepsis).' },
    { icon: 'drop', sev: 'moderate', title: 'SvO₂', big: '< 60%', text: 'Low flow: tissues pull more O₂ out of each red cell.' },
    { icon: 'bolt', sev: 'critical', title: 'Cardiac power', big: 'CPO < 0.6 W', text: 'MAP × CO ÷ 451. The strongest hemodynamic predictor of death in CS.' },
    { icon: 'flask', sev: 'severe', title: 'Lactate', big: '≥ 2 mmol/L', text: 'Hypoperfusion marker that defines SCAI C. Trend it every 1–2 h: <b>clearing = working</b>.' },
    { icon: 'drop', sev: 'moderate', title: 'Urine output', big: '< 0.5 mL/kg/h', text: 'Early kidney hypoperfusion. Hourly with a Foley; creatinine rises later.' }
  ];
  D.calc = {
    intro: 'Move the sliders or tap an example patient.',
    tabs: [
      { id: 'cpo', label: 'Cardiac power', sub: 'CPO', icon: 'bolt', name: 'Cardiac power output', unit: 'W', dec: 2,
        formula: 'CPO (W) = <b>MAP × CO ÷ 451</b>',
        inputs: [{ key: 'map', label: 'MAP', unit: 'mmHg', min: 40, max: 110, step: 1, value: 66 }, { key: 'co', label: 'Cardiac output', unit: 'L/min', min: 1, max: 8, step: 0.1, value: 3.4 }],
        calc: function (v) { return v.map * v.co / 451; },
        show: function (v, r) { return 'MAP ' + v.map + ' × CO ' + v.co.toFixed(1) + ' ÷ 451 = <b>' + r.toFixed(2) + ' W</b>'; },
        scale: { min: 0, max: 1.6 },
        bands: [
          { max: 0.6, sev: 'critical', label: '< 0.6 W: cardiogenic shock range', text: 'Low cardiac power = high mortality. Escalate: inotrope, shock team, MCS evaluation.' },
          { max: 1.0, sev: 'moderate', label: '0.6–0.99 W: borderline', text: 'Reduced reserve. Watch the trend with lactate, UO and mentation.' },
          { sev: 'normal', label: '≈ 1 W or more: normal', text: 'Normal resting cardiac power is about 1 W.' }
        ],
        presets: [
          { label: 'Normal', vals: { map: 92, co: 5.0 } }, { label: 'SCAI C', vals: { map: 74, co: 3.2 } },
          { label: 'On norepinephrine only', vals: { map: 70, co: 2.8 } }, { label: 'After Impella', vals: { map: 78, co: 5.0 } }
        ] },
      { id: 'papi', label: 'PAPi', sub: 'RV function', icon: 'lungs', name: 'Pulmonary artery pulsatility index', unit: '', dec: 2,
        formula: 'PAPi = <b>(PA systolic − PA diastolic) ÷ RAP</b> (RAP = CVP)',
        inputs: [{ key: 'pas', label: 'PA systolic', unit: 'mmHg', min: 10, max: 80, step: 1, value: 32 }, { key: 'pad', label: 'PA diastolic', unit: 'mmHg', min: 4, max: 45, step: 1, value: 20 }, { key: 'rap', label: 'RAP / CVP', unit: 'mmHg', min: 2, max: 30, step: 1, value: 18 }],
        calc: function (v) { return Math.max(0, v.pas - v.pad) / v.rap; },
        show: function (v, r) { return '(' + v.pas + ' − ' + v.pad + ') ÷ ' + v.rap + ' = <b>' + r.toFixed(2) + '</b>' + (v.pas <= v.pad ? ' (check the numbers: PA systolic must exceed diastolic)' : ''); },
        scale: { min: 0, max: 4 },
        bands: [
          { max: 0.9, sev: 'critical', label: '< 0.9: RV failure', text: 'The RV can\'t create a PA pulse against its own filling pressure. Think RV infarct: <b>no nitrates or diuretics</b>, cautious fluid, inotrope, AV sync, RV support if refractory.' },
          { max: 1.85, sev: 'moderate', label: '0.9–1.85: RV at risk', text: 'Borderline RV function (cut-offs vary by setting; &lt; 1.85 predicts RV failure after LVAD).' },
          { sev: 'normal', label: '≥ 1.85: RV coping', text: 'The RV generates a good PA pulse for its filling pressure.' }
        ],
        presets: [
          { label: 'RV infarct', vals: { pas: 30, pad: 20, rap: 18 } }, { label: 'LV shock', vals: { pas: 48, pad: 28, rap: 10 } }, { label: 'Normal', vals: { pas: 25, pad: 10, rap: 5 } }
        ] },
      { id: 'svr', label: 'SVR', sub: 'afterload', icon: 'pipes', name: 'Systemic vascular resistance', unit: 'dyn·s/cm⁵', dec: 0,
        formula: 'SVR = <b>(MAP − CVP) × 80 ÷ CO</b>',
        inputs: [{ key: 'map', label: 'MAP', unit: 'mmHg', min: 40, max: 110, step: 1, value: 74 }, { key: 'cvp', label: 'CVP', unit: 'mmHg', min: 0, max: 25, step: 1, value: 14 }, { key: 'co', label: 'Cardiac output', unit: 'L/min', min: 1, max: 10, step: 0.1, value: 3.2 }],
        calc: function (v) { return Math.max(0, v.map - v.cvp) * 80 / v.co; },
        show: function (v, r) { return '(' + v.map + ' − ' + v.cvp + ') × 80 ÷ ' + v.co.toFixed(1) + ' = <b>' + Math.round(r) + '</b>'; },
        scale: { min: 0, max: 2400 },
        bands: [
          { max: 800, sev: 'severe', label: '< 800: low', text: 'Vasodilated: distributive physiology. In CS this means <b>mixed shock</b> (SIRS, sepsis, drug effect).' },
          { max: 1201, sev: 'normal', label: '800–1200: normal', text: 'Normal afterload.' },
          { sev: 'moderate', label: '> 1200: high', text: 'Compensatory vasoconstriction: the classic CS picture. It props up the BP but adds afterload to a weak pump.' }
        ],
        presets: [{ label: 'SCAI C', vals: { map: 74, cvp: 14, co: 3.2 } }, { label: 'Mixed shock', vals: { map: 60, cvp: 12, co: 5.2 } }, { label: 'Normal', vals: { map: 90, cvp: 5, co: 5.5 } }] }
    ],
    note: 'CO = CI × BSA. CPO cut-off from the SHOCK trial registry (Fincke 2004); PAPi cut-offs from RV-infarct and LVAD cohorts. Teaching values; use your unit\'s calculator and protocols.'
  };

  /* ---------- 4) inside the body: the death spiral ---------- */
  D.body = { gauge: false, baseline: { hr: 75, sv: 70, svr: 1100, map: 90 }, steps: [
    { title: '1 · The pump is stunned', text: 'A big MI (often the LAD): ≥ 40% of the LV stops squeezing → <b>↓ stroke volume</b>.',
      parts: ['heart'], state: { hr: 92, contractility: 0.35 },
      labels: [{ part: 'heart', text: 'Dead + stunned muscle' }],
      heart: { hr: 92, sv: 48, svr: 1200, map: 84 } },
    { title: '2 · Output falls', text: 'CO = HR × SV falls → <b>↓ BP and ↓ flow</b> to the brain, kidneys and gut.',
      parts: ['heart', 'aorta', 'kidneys', 'brain'], state: { hr: 100, contractility: 0.3 },
      labels: [{ part: 'aorta', text: '↓ BP' }, { part: 'kidneys', text: '↓ flow' }],
      heart: { hr: 100, sv: 40, svr: 1250, map: 76 } },
    { title: '3 · SNS fires', text: 'Baroreceptors → <b>↑ HR + vasoconstriction (↑ SVR)</b>: BP propped up, but afterload and O₂ demand climb.',
      parts: ['baro', 'brain', 'adrenalM', 'aorta', 'skin'], state: { hr: 118, constrict: 0.8, contractility: 0.3, signals: ['sns'] },
      labels: [{ part: 'baro', text: '↓ BP sensed' }, { part: 'skin', text: 'Cold, clammy' }],
      heart: { hr: 118, sv: 34, svr: 1650, map: 80 } },
    { title: '4 · RAAS + ADH', text: 'Kidneys keep Na⁺ + water → <b>more preload</b> into a pump that can\'t empty → LVEDP and PAWP climb.',
      parts: ['kidneys', 'adrenalC', 'pituitary'], state: { hr: 118, constrict: 0.9, contractility: 0.3, signals: ['raas', 'adh'] },
      labels: [{ part: 'adrenalC', text: 'Aldosterone' }, { part: 'pituitary', text: 'ADH' }],
      heart: { hr: 118, sv: 34, svr: 1700, map: 80 } },
    { title: '5 · Lungs flood', text: '↑ PAWP → <b>pulmonary edema</b> → hypoxemia → even less O₂ for the heart.',
      parts: ['lungs', 'pa', 'heart'], state: { hr: 122, constrict: 0.9, contractility: 0.25, congestion: 1, enlarged: 0.5, signals: ['sns', 'raas'] },
      labels: [{ part: 'lungs', text: 'Pulmonary edema' }, { part: 'heart', text: '↑ LVEDP' }],
      heart: { hr: 122, sv: 32, svr: 1750, map: 78 } },
    { title: '6 · Coronaries starve', text: 'Low diastolic BP + fast HR (short diastole) + ↑ wall stress → <b>↓ coronary perfusion → more ischemia</b>.',
      parts: ['heart', 'aorta'], state: { hr: 128, constrict: 0.9, contractility: 0.2, congestion: 1, enlarged: 0.6, signals: ['sns'] },
      labels: [{ part: 'heart', text: 'More ischemia' }, { part: 'aorta', text: '↓ diastolic BP' }],
      heart: { hr: 128, sv: 28, svr: 1750, map: 70 } },
    { title: '7 · The spiral wins', text: 'Lactate, AKI, confusion; SIRS can drop the SVR → <b>refractory shock and MODS</b> unless the loop is broken.',
      parts: ['heart', 'brain', 'kidneys', 'gut', 'liver'], state: { hr: 136, constrict: 0.6, contractility: 0.15, congestion: 1, enlarged: 0.7, fail: true, signals: ['sns', 'raas', 'adh'] },
      labels: [{ part: 'brain', text: 'Confused' }, { part: 'kidneys', text: 'AKI' }, { part: 'liver', text: 'Shock liver' }],
      heart: { hr: 136, sv: 22, svr: 1400, map: 58 } }
  ] };
  D.cycle = {
    label: 'The death spiral of cardiogenic shock',
    intro: 'Each turn of the loop kills more muscle. The shock team breaks it in several places at once.',
    center: { title: 'Hypoperfusion|→ lactate', sub: 'SIRS: vasodilation|→ MODS' },
    nodes: [
      { id: 'isch', label: 'Ischemia', sub: 'dead + stunned muscle' },
      { id: 'co', label: '↓ SV + ↓ CO', sub: 'weak squeeze' },
      { id: 'bp', label: '↓ BP', sub: '↓ MAP and diastolic BP' },
      { id: 'sns', label: 'SNS + RAAS ↑', sub: '↑ HR, ↑ SVR, Na⁺ kept' },
      { id: 'load', label: '↑ Afterload + LVEDP', sub: 'wall stress, wet lungs' },
      { id: 'cor', label: '↓ O₂ supply, ↑ demand', sub: '→ more ischemia' }
    ],
    breakLabel: 'Break the spiral: tap a fix',
    hint: 'Each fix shows where it cuts the loop. "Shock team" shows the core four at once.',
    pillarsLabel: 'Shock team: all at once',
    pillarsText: 'The shock team (interventional and HF cardiology, cardiac surgery, critical care) works in parallel: open the artery, hold the MAP, support the pump, decide on MCS. Team-based, protocolized care is linked to better survival.',
    breakers: [
      { id: 'pci', label: 'Emergent PCI (culprit)', group: 'pillar', at: ['isch', 'cor'], tag: '↓ mortality', short: 'restores flow in the culprit artery',
        text: 'Emergency revascularization of the <b>culprit</b> artery (PCI, or CABG if not suitable) is the therapy proven to improve survival in MI-related CS (SHOCK trial). Don\'t delay it to "stabilize". Other lesions: staged later, not during the shock (CULPRIT-SHOCK).' },
      { id: 'ne', label: 'Norepinephrine', group: 'pillar', at: ['bp', 'center'], tag: 'first-line pressor', short: 'restores MAP and coronary perfusion pressure',
        text: 'Raises MAP and diastolic BP (coronary perfusion pressure). Goal MAP ≥ 65. It adds afterload: use the lowest dose that perfuses.' },
      { id: 'ino', label: 'Inotrope', group: 'pillar', at: ['co'], tag: '↑ CO', short: 'dobutamine or milrinone',
        text: '↑ Contractility → ↑ SV and CO. Costs O₂ (↑ HR, arrhythmias): lowest effective dose, shortest time.' },
      { id: 'mcs', label: 'MCS (Impella, IABP, ECMO)', group: 'pillar', at: ['co', 'load', 'cor'], tag: 'selected patients', short: 'mechanical support',
        text: '<b>Impella</b> pulls blood out of the LV: ↑ CO, ↓ LVEDP and wall stress (DanGer Shock: lower 180-day mortality in STEMI-CS, more bleeding and limb ischemia). <b>IABP</b> ↑ diastolic coronary flow, ↓ afterload (no routine benefit, IABP-SHOCK II). <b>VA-ECMO</b> gives full flow and O₂ but ↑ LV afterload.' },
      { id: 'vent', label: 'O₂ / PPV; diuresis when perfused', at: ['load'], tag: 'supportive', short: 'treats congestion and hypoxemia',
        text: 'O₂ to SpO₂ ≥ 90%; NIPPV or intubation for pulmonary edema (positive pressure ↓ preload and LV afterload; expect BP to fall at induction). Loop diuretic once MAP and perfusion allow.' },
      { id: 'rate', label: 'Fix the rhythm', at: ['co'], tag: 'supportive', short: 'rate control, AV sync',
        text: 'Treat VT / AF (amiodarone, cardioversion), pace bradycardia or AV block: a stiff, ischemic ventricle needs a normal rate and the atrial kick.' }
    ]
  };

  /* ---------- 5) LV vs RV + mechanical complications ---------- */
  D.classify = {
    label: 'LV vs RV shock',
    sets: [
      { id: 'side', label: 'LV vs RV', sub: 'which pump fails', icon: 'heart',
        rows: [{ key: 'cause', label: 'Typical cause' }, { key: 'look', label: 'Looks like' }, { key: 'num', label: 'Numbers' }, { key: 'ecg', label: 'ECG / echo' }, { key: 'give', label: 'Give' }, { key: 'avoid', label: 'Avoid' }],
        items: [
          { id: 'lv', label: 'LV cardiogenic shock', short: 'LV', sub: 'wet lungs', sev: 'critical', vis: { type: 'side', side: 'left', note: 'Backs up into the lungs' },
            text: 'The LV can\'t empty: <b>cold and wet</b>. The most common form.',
            rows: { cause: 'Anterior MI (LAD), cardiomyopathy, myocarditis', look: 'Crackles, pink frothy sputum, S3, ↓ SpO₂, cold skin, narrow PP', num: '<b>PAWP &gt; 18</b>, CI &lt; 2.2, SVR ↑, CVP normal or ↑', ecg: 'Anterior ST elevation; echo: low EF', give: 'Norepinephrine, inotrope, emergent PCI, O₂ / PPV, MCS (Impella); diuretic once perfused', avoid: '<b>Fluid boluses</b>, β-blockers, nitrates or morphine when hypotensive' } },
          { id: 'rv', label: 'RV cardiogenic shock', short: 'RV', sub: 'clear lungs', sev: 'severe', vis: { type: 'side', side: 'right', note: 'Backs up into the veins' },
            text: 'The RV can\'t push blood through the lungs, so the LV is <b>under-filled</b>. Classic triad: <b>hypotension + JVD + clear lungs</b>.',
            rows: { cause: 'Inferior STEMI with proximal RCA occlusion (RV involved in 30–50%); PE, pulmonary HTN', look: 'JVD, Kussmaul sign, clear lungs; bradycardia or AV block common', num: '<b>CVP &gt; 15</b> with normal or low PAWP (RAP/PAWP &gt; 0.8), <b>PAPi &lt; 0.9</b>', ecg: '<b>ST↑ ≥ 1 mm in V4R</b>; echo: dilated, weak RV', give: '<b>Preload:</b> cautious bolus (250–500 mL) with reassessment to CVP ~10–15; inotrope; norepinephrine / vasopressin; <b>keep AV sync</b> (AV sequential pacing, cardiovert AF); PCI of the RCA; RV support if refractory', avoid: '<b>Nitrates, diuretics, morphine</b>, PDE-5 inhibitors; high PEEP; too much fluid (CVP &gt; 15 bulges the septum into the LV)' } },
          { id: 'bi', label: 'Biventricular shock', short: 'Both', sub: 'lungs + veins', sev: 'critical', vis: { type: 'side', side: 'both', note: 'Backs up everywhere' },
            text: 'Both pumps fail: wet lungs <b>and</b> high CVP. Highest mortality.',
            rows: { cause: 'Large MI, end-stage cardiomyopathy, myocarditis', look: 'Crackles + JVD + edema, cold', num: 'PAWP ↑ and CVP ↑, CI ↓↓, low PAPi', ecg: 'Echo: both ventricles weak', give: 'Pressor + inotrope, early shock team; often needs VA-ECMO or biventricular support', avoid: 'Fluids; β-blockers; delays in escalation' } }
        ] },
      { id: 'mech', label: 'Mechanical complications', sub: 'days 1–7', icon: 'warn',
        rows: [{ key: 'when', label: 'When' }, { key: 'sign', label: 'Signs' }, { key: 'clue', label: 'Key clue' }, { key: 'do', label: 'Do' }],
        items: [
          { id: 'pmr', label: 'Papillary muscle rupture (acute MR)', short: 'Papillary', sub: 'acute MR', sev: 'critical',
            text: 'The posteromedial papillary muscle (single blood supply, inferior MI) tears: the mitral valve flails.',
            rows: { when: 'About 2–7 days after MI', sign: 'Sudden pulmonary edema + shock; <b>new holosystolic murmur at the apex</b> radiating to the axilla (may be soft)', clue: '<b>Giant v waves</b> on the PAWP tracing; echo flail leaflet', do: 'Afterload reduction if BP allows (nitroprusside), IABP or Impella as a bridge → <b>emergency surgery</b>' } },
          { id: 'vsr', label: 'Ventricular septal rupture', short: 'VSR', sub: 'L → R shunt', sev: 'critical',
            text: 'A hole in the infarcted septum shunts blood from the LV to the RV.',
            rows: { when: 'Often days 3–5 (can be within 24 h)', sign: 'New <b>harsh holosystolic murmur at the left lower sternal border</b> ± thrill; biventricular failure', clue: '<b>O₂ step-up</b>: SvO₂ in the PA ≥ 5–8% higher than in the RA', do: 'IABP / MCS bridge, afterload reduction if BP allows → surgical or percutaneous closure' } },
          { id: 'fwr', label: 'LV free wall rupture', short: 'Free wall', sub: 'tamponade', sev: 'critical',
            text: 'The thin infarcted wall tears: blood fills the pericardium.',
            rows: { when: 'First week (often 1–5 days)', sign: 'Sudden chest pain, hypotension, JVD, muffled heart sounds, pulsus paradoxus → <b>PEA arrest</b>', clue: 'Pericardial effusion on echo; <b>equal diastolic pressures</b> (CVP ≈ PAD ≈ PAWP)', do: 'Emergency pericardiocentesis as a bridge, fluids, <b>emergency surgery</b>' } }
        ] }
    ],
    note: 'Mechanical complications are now rare (&lt; 1%) with fast PCI but very lethal. Risk: older age, female sex, first MI, late presentation. Suspect one with sudden shock or a new murmur in the first week after MI.'
  };

  /* ---------- 6) fix it ---------- */
  D.fix = { steps: [
    { icon: 'eye', title: 'Recognize + stage', bullets: ['Tachycardia, narrow PP, cool clammy skin, ↓ UO, confusion, lactate ≥ 2', '<b>Don\'t wait for SBP &lt; 90</b>: hypoperfusion = shock', 'Name the SCAI stage; re-stage often'] },
    { icon: 'lungs', title: 'Oxygen + airway', bullets: ['O₂ to SpO₂ ≥ 90% (avoid hyperoxia)', 'Pulmonary edema → NIPPV if awake and BP tolerates', 'Intubation: <b>pressor running before induction</b> (BP falls)'] },
    { icon: 'phone', title: 'Cath lab + shock team', bullets: ['STEMI or MI-CS → <b>emergent angiography + PCI of the culprit</b> (CABG if not suitable)', 'Culprit only now; other lesions later (CULPRIT-SHOCK)', 'Shock team: interventional, HF, cardiac surgery, ICU'] },
    { icon: 'syringe', title: 'Hold the MAP', bullets: ['<b>Norepinephrine</b> first-line, titrate to MAP ≥ 65', 'Central line + arterial line', 'Dopamine not preferred (more arrhythmias); vasopressin add-on'], warn: '<b>Hypotension kills the coronaries:</b> correct it fast, but don\'t chase BP alone. Perfusion is the goal.' },
    { icon: 'heart', title: 'Support the pump', bullets: ['Low CO with adequate MAP → <b>dobutamine or milrinone</b>', 'Watch HR, ectopy, BP; milrinone: renal dosing', '<b>Hold β-blockers</b>, CCBs, nitrates, morphine when hypotensive'] },
    { icon: 'drop', title: 'Volume: LV vs RV', bullets: ['<b>LV (wet):</b> no routine boluses; diuretic once perfused', '<b>RV:</b> cautious 250–500 mL bolus, reassess (CVP ~10–15)', 'Strict I&amp;O, hourly UO, daily weight'] },
    { icon: 'gauge', title: 'Measure', bullets: ['PA catheter: CI, PAWP, CVP, SvO₂, <b>CPO</b>, PAPi', 'Lactate every 1–2 h, BMP, LFTs, troponin', 'Continuous ECG: VT, AF, heart block'] },
    { icon: 'bolt', title: 'Escalate: MCS', bullets: ['SCAI C not improving or D → shock team decides', 'STEMI-CS: <b>Impella CP</b> in selected patients (DanGer Shock)', '<b>No routine IABP</b> (IABP-SHOCK II) or <b>routine VA-ECMO</b> (ECLS-SHOCK): reserve ECMO for refractory shock / arrest'] },
    { icon: 'refresh', title: 'Reassess', bullets: ['MAP ≥ 65, CI ≥ 2.2, CPO ≥ 0.6, UO ≥ 0.5 mL/kg/h', 'Lactate clearing, warm skin, clear mentation', 'Not improving in ~30 min = SCAI D: escalate'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'press', label: 'Vasopressors' }, { id: 'ino', label: 'Inotropes' }, { id: 'other', label: 'Other' }],
    items: [
      { id: 'ne', group: 'press', name: 'Norepinephrine', icon: 'syringe', tag: 'first-line', dose: '0.05–0.5 mcg/kg/min (or 2–30 mcg/min) via central line; titrate to MAP ≥ 65',
        give: ['CS with MAP &lt; 65: <b>first-line</b> vasopressor (α1 + some β1)', '↑ MAP and coronary perfusion pressure, fewer arrhythmias than dopamine', 'Arterial line; BP every 2–5 min while titrating'],
        hold: ['Don\'t use it instead of fixing the cause (PCI, MCS)', 'Extravasation: stop, aspirate, <b>phentolamine</b> per protocol', 'High dose → ↑ afterload, limb / gut ischemia: add an inotrope or MCS', 'Uncorrected hypovolemia (RV: fill cautiously first)'] },
      { id: 'vaso', group: 'press', name: 'Vasopressin', icon: 'syringe', tag: 'add-on', dose: '0.03–0.04 units/min (fixed dose, not titrated like NE)',
        give: ['Add-on when norepinephrine needs climb', 'V1 vasoconstriction; <b>does not raise PVR</b>: useful in RV failure', 'Catecholamine-sparing'],
        hold: ['Not a first-line or solo agent in CS', 'Digital, skin, gut or coronary ischemia', 'Hyponatremia (V2 effect) with prolonged use'] },
      { id: 'epi', group: 'press', name: 'Epinephrine', icon: 'syringe', tag: 'refractory', dose: '0.01–0.5 mcg/kg/min',
        give: ['Refractory shock / bridge (β1 + α1)', '↑ HR, contractility and SVR', 'Cardiac arrest: 1 mg IV every 3–5 min'],
        hold: ['Tachyarrhythmias, ↑ myocardial O₂ demand', '<b>Raises lactate</b> (β2 effect): don\'t misread it as worse perfusion', 'More refractory shock than NE in MI-CS (OptimaCC)'] },
      { id: 'dopa', group: 'press', name: 'Dopamine', icon: 'syringe', tag: 'not preferred', dose: '5–20 mcg/kg/min',
        give: ['Rarely: symptomatic bradycardia when pacing isn\'t ready (ACLS)', 'Dose-dependent β1 then α1 effects'],
        hold: ['<b>Not preferred in CS:</b> more arrhythmias and higher mortality in the CS subgroup of SOAP II', 'Tachyarrhythmias (AF, VT)', 'Extravasation (vesicant)'] },
      { id: 'dobu', group: 'ino', name: 'Dobutamine', icon: 'heart', tag: 'inotrope', dose: '2.5–10 mcg/kg/min (β1)',
        give: ['Low CO with adequate MAP: ↑ contractility', 'Short half-life (~2 min): easy to titrate', 'Continuous ECG; trend CI, SvO₂, lactate, UO'],
        hold: ['Tachyarrhythmias, new ischemia', 'Hypotension (β2 vasodilation): add norepinephrine', 'Blunted by β-blockers → consider milrinone', 'LV outflow obstruction (HOCM, Takotsubo with LVOTO)'] },
      { id: 'mil', group: 'ino', name: 'Milrinone', icon: 'heart', tag: 'inodilator', dose: '0.125–0.75 mcg/kg/min; bolus usually skipped',
        give: ['PDE-3 inhibitor: ↑ contractility + ↓ SVR and <b>↓ PVR</b> (good for the RV)', 'Works on a β-blocker (no β receptor needed)', 'Similar outcomes to dobutamine in CS (DOREMI)'],
        hold: ['<b>Hypotension</b>: vasodilator, may need norepinephrine', '<b>Renal impairment</b>: cleared by the kidneys → reduce dose (long half-life)', 'Arrhythmias; thrombocytopenia'] },
      { id: 'furo', group: 'other', name: 'Furosemide', icon: 'drop', tag: 'once perfused', dose: '40–80 mg IV (≥ home oral dose if on a loop); infusion per protocol',
        give: ['LV shock with pulmonary edema <b>once MAP and perfusion are restored</b>', 'Strict I&amp;O, K⁺ / Mg²⁺, Cr', 'Expect UO ≥ 100–150 mL/h within hours'],
        hold: ['<b>Hypotension / cold</b>: underperfused kidneys barely respond; BP falls', '<b>RV infarct</b>: preload-dependent', 'Rapid high IV dose → ototoxicity'] },
      { id: 'hep', group: 'other', name: 'Heparin (with MCS)', icon: 'clot', tag: 'MCS', dose: 'Per device protocol: ACT, aPTT or anti-Xa targets; Impella purge with heparin or bicarbonate',
        give: ['Anticoagulation for Impella, VA-ECMO, IABP (per protocol)', 'Prevents pump and cannula thrombosis', 'Monitor platelets, Hgb, sites, neuro checks'],
        hold: ['<b>Bleeding</b> (access site, GI, intracranial): notify, follow protocol', 'Platelets fall ≥ 50% → suspect <b>HIT</b>: notify, bicarbonate purge per protocol', 'Supratherapeutic ACT / aPTT'] }
    ]
  };

  /* ---------- 7) MCS: explorer + IABP timing + troubleshooting ---------- */
  D.devices = {
    label: 'Temporary MCS devices',
    sets: [{ id: 'mcs', label: 'MCS', compareLabel: 'Compare all',
      rows: [{ key: 'how', label: 'How it works' }, { key: 'helps', label: 'What it does' }, { key: 'pos', label: 'Position check' }, { key: 'nurse', label: 'Nursing' }, { key: 'red', label: 'Watch for' }],
      items: [
        { id: 'iabp', label: 'IABP: intra-aortic balloon pump', short: 'IABP', sub: 'counterpulsation', sev: 'moderate', vis: { type: 'mcs', dev: 'iabp', note: 'Descending thoracic aorta' },
          text: 'A 30–50 mL helium balloon <b>inflates in diastole</b> (dicrotic notch) and <b>deflates just before systole</b>.',
          rows: { how: 'Femoral (or axillary) catheter; balloon tip ~2 cm below the <b>left subclavian</b>, above the renal arteries', helps: '↑ Diastolic (coronary) perfusion, ↓ afterload and O₂ demand; CO ↑ only ~0.5 L/min. Needs some LV function and a steady trigger. <b>No routine use in MI-CS</b> (IABP-SHOCK II); bridge for MR / VSR', pos: 'Daily CXR: tip at the 2nd–3rd intercostal space (about the carina). <b>Left radial pulse</b> (too high) and <b>UO / flank pain</b> (too low)', nurse: 'HOB ≤ 30°, leg straight; distal pulses, color, temp q15 min × 1 h then q1h; platelets (thrombocytopenia); check timing at 1:2', red: 'Limb ischemia, bleeding, <b>blood in the helium line</b> (rupture), thrombocytopenia. Avoid with moderate–severe AR or aortic dissection' } },
        { id: 'impella', label: 'Impella: microaxial flow pump', short: 'Impella', sub: 'LV → aorta', sev: 'severe', vis: { type: 'mcs', dev: 'impella', note: 'Across the aortic valve' },
          text: 'A catheter pump sits <b>across the aortic valve</b>: it pulls blood from the LV and ejects it into the aorta.',
          rows: { how: 'Femoral (CP: up to ~3.5–4 L/min) or axillary (5.5: up to ~5.5 L/min). Impella RP version supports the RV', helps: '↑ CO and MAP, <b>unloads the LV</b> (↓ LVEDP, wall stress, O₂ demand). <b>DanGer Shock:</b> lower 180-day mortality in STEMI-CS (not comatose after arrest), but more bleeding, limb ischemia, kidney injury', pos: 'Echo-guided; console "position" alarms (placement signal changes from aortic to ventricular); never pull or push it yourself', nurse: 'Leg straight; limb checks; <b>purge</b> fluid and pressure; urine color (hemolysis); ACT/aPTT; Hgb, platelets, LDH, plasma-free Hgb', red: '<b>Hemolysis</b> (pink/red/tea urine), suction alarms (low volume, RV failure, malposition), migration, bleeding, limb ischemia. Contraindicated: LV thrombus, mechanical aortic valve, severe AS / AR' } },
        { id: 'ecmo', label: 'VA-ECMO: venoarterial ECMO', short: 'VA-ECMO', sub: 'full support', sev: 'critical', vis: { type: 'mcs', dev: 'ecmo', note: 'Femoral vein → pump + oxygenator → femoral artery' },
          text: 'Drains venous blood, adds O₂ and pumps it back <b>up the aorta</b>: heart <b>and</b> lung support.',
          rows: { how: 'Peripheral: femoral vein (to the RA) → pump + oxygenator → femoral artery (retrograde flow up the aorta); 3–6 L/min', helps: 'Full circulatory and gas-exchange support: SCAI D–E, refractory arrest (ECPR). <b>No routine use</b> in MI-CS (ECLS-SHOCK); it ↑ LV afterload', pos: 'Cannula positions by imaging; secure lines; watch flow vs pump speed', nurse: '<b>Distal perfusion cannula</b> + limb checks; <b>right radial</b> SpO₂/ABG (differential hypoxia); arterial pulse pressure (LV ejecting?); anticoagulation; circuit checks', red: '<b>LV distension</b> (PP &lt; 10, pink frothy secretions), <b>North–South (Harlequin) hypoxia</b>, limb ischemia, bleeding, stroke, hemolysis, chattering lines (low volume)' } },
        { id: 'vad', label: 'VADs: LVAD, RVAD, BiVAD', short: 'VAD', sub: 'bridge or destination', sev: 'mild', vis: { type: 'mcs', dev: 'vad', note: 'Pump at the LV apex → aorta' },
          text: 'Surgically placed pumps: temporary (e.g., CentriMag) or durable LVAD for <b>stage D heart failure</b>.',
          rows: { how: 'LVAD: LV apex → aorta. RVAD: RA / RV → PA. BiVAD: both', helps: 'Bridge to recovery, decision, transplant, or destination therapy', pos: 'Pump speed / flow / power on the controller', nurse: 'Continuous flow → often <b>no palpable pulse</b>: MAP by Doppler; driveline care; anticoagulation (warfarin ± aspirin per program)', red: '<b>RV failure after LVAD</b>, low flow (hypovolemia, tamponade), pump thrombosis (↑ power, ↑ LDH, dark urine), GI bleeding, driveline infection, stroke' } }
      ] }],
    note: 'Device choice is a shock-team decision based on the SCAI stage, which ventricle fails, vascular access, bleeding risk and goals of care. Durable LVAD care: see <a href="../cardiovascular/heart-failure.html#devices">heart failure</a>.'
  };
  D.iabp = {
    intro: 'Pick a timing. The waveform redraws at <b>1:2 assist</b> (every other beat augmented) so you can compare assisted and unassisted beats.',
    modes: [
      { id: 'ok', label: 'Correct timing', sev: 'normal', inflate: 'ok', deflate: 'ok',
        look: ['Inflation at the <b>dicrotic notch</b>: a sharp V, then a diastolic peak (PDP) <b>higher than</b> the patient\'s systole', 'BAEDP <b>lower</b> than the patient\'s own end-diastolic pressure (PAEDP)', 'Assisted systole (APSP) <b>lower</b> than unassisted systole (PSP)'],
        effect: ['↑ Diastolic pressure → ↑ coronary perfusion', '↓ Afterload → ↓ LV work and O₂ demand', 'Modest ↑ CO'],
        fix: 'Check timing at 1:2 after insertion and with any change in HR or rhythm. Trigger: ECG R wave (or arterial pressure).' },
      { id: 'ei', label: 'Early inflation', sev: 'severe', inflate: 'early', deflate: 'ok',
        look: ['Inflation <b>before the dicrotic notch</b>: augmentation merges into systole; no notch'],
        effect: ['<b>Premature aortic valve closure</b>', '↑ LVEDV, LVEDP and PAWP; ↓ stroke volume', '↑ Afterload and O₂ demand; may cause aortic regurgitation'],
        fix: 'Move inflation later, to the dicrotic notch.' },
      { id: 'li', label: 'Late inflation', sev: 'moderate', inflate: 'late', deflate: 'ok',
        look: ['Inflation <b>after the dicrotic notch</b>: the notch is visible, then a late, lower peak'],
        effect: ['Less diastolic augmentation → <b>less coronary perfusion</b>', 'Sub-optimal benefit, not directly harmful'],
        fix: 'Move inflation earlier, to the dicrotic notch.' },
      { id: 'ed', label: 'Early deflation', sev: 'moderate', inflate: 'ok', deflate: 'early',
        look: ['Sharp drop after the diastolic peak, then a <b>U-shaped</b> plateau before systole; BAEDP ≈ PAEDP, APSP ≈ PSP'],
        effect: ['Sub-optimal coronary perfusion', 'Possible <b>retrograde coronary and carotid flow</b> → angina', 'No afterload reduction'],
        fix: 'Move deflation later, to just before systole.' },
      { id: 'ld', label: 'Late deflation', sev: 'critical', inflate: 'ok', deflate: 'late',
        look: ['<b>BAEDP ≥ PAEDP</b>: the balloon is still inflated as the LV starts to eject; widened augmentation, slow rise of the assisted systole'],
        effect: ['<b>Most dangerous error:</b> the LV ejects against an inflated balloon → <b>↑ afterload</b>', '↑ O₂ consumption, ↓ CO, worse ischemia'],
        fix: 'Move deflation earlier: complete before the aortic valve opens (before the R wave / systolic upstroke).' }
    ],
    game: { title: 'Spot the timing error', prompt: 'Read the waveform (1:2 assist). What is the balloon doing?' }
  };
  D.redflags = {
    labels: { signs: 'You see', do: 'Do now', all: 'All' },
    filters: [{ id: 'iabp', label: 'IABP' }, { id: 'imp', label: 'Impella' }, { id: 'ecmo', label: 'VA-ECMO' }, { id: 'any', label: 'Any device' }],
    items: [
      { icon: 'hand', label: 'Weak left radial pulse', when: 'IABP too high', sev: 'critical', group: 'iabp',
        signs: ['↓ Left radial pulse, cool left hand', 'Possible neuro changes (left subclavian / carotid flow)'],
        do: ['Compare both radials; notify now', 'CXR to check the tip; provider repositions'] },
      { icon: 'kidney', label: '↓ UO, flank pain, ↑ Cr', when: 'IABP too low', sev: 'severe', group: 'iabp',
        signs: ['Sudden ↓ urine output', 'Flank or back pain; rising creatinine'],
        do: ['Notify; CXR / imaging of the tip', 'Hourly UO with every IABP patient'] },
      { icon: 'drop', label: 'Blood in the helium tubing', when: 'Balloon rupture', sev: 'critical', group: 'iabp',
        signs: ['Brown flecks or blood in the gas line', 'Loss of augmentation, gas-loss alarm'],
        do: ['<b>Stop pumping</b>, clamp the catheter per protocol, notify immediately', 'Prepare for urgent removal (a still balloon clots and can become entrapped)'] },
      { icon: 'pulse', label: 'Augmentation falls', when: 'IABP trigger / timing', sev: 'moderate', group: 'iabp',
        signs: ['New AF, tachycardia or a poor ECG trigger', 'Diastolic peak lower than before'],
        do: ['Check lead / trigger source; re-time at 1:2', 'Treat the rhythm; notify'] },
      { icon: 'drop', label: 'Pink, red or tea-colored urine', when: 'Impella hemolysis', sev: 'severe', group: 'imp',
        signs: ['Urine color change; ↑ plasma-free Hgb, LDH, bilirubin; ↓ Hgb', 'Often with suction or malposition'],
        do: ['Notify; check position alarm, send hemolysis labs', 'Provider / echo to reposition or lower the performance level; protect the kidneys'] },
      { icon: 'warn', label: 'Suction alarm', when: 'Impella under-filled', sev: 'severe', group: 'imp',
        signs: ['↓ Flow, suction alarm', 'Low CVP, bleeding, RV failure or tamponade'],
        do: ['Check volume status, CVP, bleeding; notify', 'Provider lowers P-level; echo for position and RV'] },
      { icon: 'target', label: 'Position alarm', when: 'Impella migrated', sev: 'critical', group: 'imp',
        signs: ['Placement signal changes (aortic ↔ ventricular)', 'Lower flow, new hemolysis or arrhythmia'],
        do: ['Keep the leg straight; do <b>not</b> pull or push the catheter', 'Notify; echo-guided repositioning by the provider'] },
      { icon: 'flask', label: 'Purge pressure alarm', when: 'Impella purge', sev: 'moderate', group: 'imp',
        signs: ['High or low purge pressure / flow alarm'],
        do: ['Check purge tubing for kinks, the purge bag and connections', 'Follow the console prompts; notify per protocol'] },
      { icon: 'lungs', label: 'Low SpO₂ in the right hand', when: 'ECMO differential hypoxia', sev: 'critical', group: 'ecmo',
        signs: ['Right radial SpO₂ / PaO₂ low, legs well oxygenated', 'Native LV ejects poorly oxygenated blood from sick lungs to the brain and coronaries (North–South / Harlequin)'],
        do: ['Monitor SpO₂ and ABGs from the <b>right</b> arm', 'Notify: ↑ ventilator support; team may change the configuration (e.g., V-AV)'] },
      { icon: 'heart', label: 'Pulse pressure < 10, frothy secretions', when: 'ECMO LV distension', sev: 'critical', group: 'ecmo',
        signs: ['Flat arterial waveform (aortic valve not opening), ↑ PAWP', 'Pink frothy secretions, worsening pulmonary edema'],
        do: ['Notify now: LV venting (Impella, IABP) or inotrope per team', 'Echo; watch for LV / aortic root thrombus'] },
      { icon: 'legs', label: 'Cold, mottled cannulated leg', when: 'ECMO / any femoral device', sev: 'critical', group: 'ecmo',
        signs: ['Pale, cool, mottled leg; weak Doppler signal; pain, numbness', 'Low NIRS on the limb'],
        do: ['Check the distal perfusion cannula is flowing and unkinked', 'Notify immediately: compartment syndrome risk'] },
      { icon: 'refresh', label: 'Chattering lines, ↓ flow', when: 'ECMO low volume', sev: 'severe', group: 'ecmo',
        signs: ['Venous line shaking ("chatter"), flow drops at the same speed', 'Bleeding, tamponade, hypovolemia'],
        do: ['Notify; volume per order; check for bleeding', 'Don\'t increase pump speed on your own'] },
      { icon: 'clot', label: 'Bleeding or falling platelets', when: 'Any device + anticoagulation', sev: 'severe', group: 'any',
        signs: ['Oozing or hematoma at the site, GI bleed, neuro change', 'Platelets ↓ (IABP, heparin: HIT?)'],
        do: ['Pressure, notify, check ACT / aPTT / anti-Xa, CBC', 'Neuro checks: new deficit = stroke protocol'] },
      { icon: 'bed', label: 'Immobility', when: 'Any femoral device', sev: 'moderate', group: 'any',
        signs: ['Leg must stay straight; HOB limits', 'Skin breakdown, VAP, delirium, deconditioning'],
        do: ['Log-roll with help, pressure injury prevention, oral care', 'Early mobility plan when the device allows (axillary access)'] }
    ]
  };

  /* ---------- 8) guided simulator ----------
   * Deterministic teaching model. Sequences: AHA 2017 CS statement, SCAI 2022, 2025 ACC/AHA ACS guideline (CS section),
   * DanGer Shock / ECLS-SHOCK / IABP-SHOCK II. A) anterior STEMI → SCAI C: O₂ + 12-lead → norepinephrine for MAP ≥ 65 →
   * cath lab (culprit PCI) + shock team → dobutamine → PA catheter numbers → Impella CP → limb + UO + labs.
   * B) RV infarct: stop nitro + V4R → cath lab → cautious bolus → reassess → AV-sequential pacing → inotrope → trend.
   * Wrong choices: patient unchanged in guided mode (engine rule). CO = CI × 2.0 m²; SVR and CPO are derived. */
  function MAPst(st) { return kit().map({ sbp: Math.round(st.sbp), dbp: Math.round(st.dbp) }); }
  function CPOst(st) { return MAPst(st) * st.ci * BSA / 451; }
  function now(st) { return 'BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp) + ' (MAP ' + MAPst(st) + '), HR ' + Math.round(st.hr); }
  function add(st, o) { Object.keys(o).forEach(function (k) { st[k] = (st[k] || 0) + o[k]; }); }
  function settle(st) {
    var c = kit().clamp, m;
    st.sbp = c(st.sbp, 50, 170); st.dbp = c(st.dbp, 30, 100); if (st.dbp > st.sbp - 6) st.dbp = st.sbp - 6;
    st.ci = c(st.ci, 0.8, 3.6); st.cvp = c(st.cvp, 2, 24); st.pawp = c(st.pawp, 4, 36); st.spo2 = c(st.spo2, 75, 99); st.rr = c(st.rr, 10, 36);
    st.crack = c(st.crack, 0, 1); st.hr = c(st.hr, 30, 160);
    m = MAPst(st);
    st.svo2 = Math.round(c(40 + (st.ci - 1.0) * 16, 30, 74));
    var perf = st.ci >= 2.2 && m >= 65;
    st.uo = Math.round((m < 55 ? 5 : perf ? 50 : m >= 65 && st.ci >= 1.9 ? 30 : 15) + (st.furoUO || 0));
    st.mental = m < 55 ? 3 : perf ? 0 : st.ci < 1.8 || m < 65 ? 2 : 1;
  }
  function lactNew(st) {
    var m = MAPst(st);
    if (st.ci >= 2.2 && m >= 65) st.lact = Math.max(1.3, st.lact * 0.7);
    else if (st.ci < 1.8 && m < 65) st.lact = Math.min(14, st.lact + 0.8);
    else st.lact = Math.min(14, st.lact + 0.1);
    st.lact = Math.round(st.lact * 10) / 10;
  }
  function numbers(st) {
    return 'CI ' + st.ci.toFixed(1) + ', PAWP ' + Math.round(st.pawp) + ', CVP ' + Math.round(st.cvp) + ', SvO₂ ' + st.svo2 + '%, SVR ' + Math.round((MAPst(st) - st.cvp) * 80 / (st.ci * BSA)) + ', CPO ' + CPOst(st).toFixed(2) + ' W';
  }
  function reassess(st) {
    return 'Reassessed: ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', lungs ' + (st.crack > 0.5 ? 'crackles' : st.crack > 0.2 ? 'a few crackles' : 'clear') + ', UO ' + st.uo + ' mL/h, CI ' + st.ci.toFixed(1) + '.';
  }
  var OKB = ['norepi', 'vaso', 'labs', 'team'];
  var WRONG = {
    morphine: 'Morphine drops BP and the drive to breathe and is linked to worse outcomes in shock. Relieve ischemic pain by reperfusing.',
    bb: 'Never a β-blocker in cardiogenic shock: it removes the SNS support that is holding up the BP and CO.',
    dopamine: 'Dopamine is not preferred: more arrhythmias and higher mortality in the cardiogenic-shock subgroup of SOAP II. Use norepinephrine.',
    ntg: 'No nitrates in hypotension: they drop preload, BP and coronary perfusion pressure.'
  };
  var WRONG_A = Object.assign({}, WRONG, {
    fluid: 'He is wet (crackles, SpO₂ low, PAWP high): a bolus floods the lungs without raising CO. Fluid only if clearly dry.',
    furosemide: 'Not yet: underperfused kidneys barely respond and BP falls. Restore perfusion first, then diurese.',
    intubate: 'Not now: awake, SpO₂ improving with O₂. Induction + positive pressure can crash the BP; if he tires, intubate with a pressor running.',
    pace: 'Sinus tachycardia: no pacing indication.',
    rvleads: 'Anterior STEMI: right-sided leads are for inferior STEMI (RV infarct). Focus on the LV.',
    vaso: 'Vasopressin is an add-on when norepinephrine needs climb. Start with norepinephrine.',
    milrinone: 'With MAP just at goal, milrinone\'s vasodilation and long (renal) half-life can drop the BP. Dobutamine first here; milrinone if on a β-blocker or when BP allows.',
    iabp: 'Routine IABP is not recommended in MI-related CS: no mortality benefit in IABP-SHOCK II. Consider it mainly as a bridge for mechanical complications (MR, VSR).',
    ecmo: 'Routine VA-ECMO did not lower mortality in MI-related CS (ECLS-SHOCK) and caused more bleeding and limb ischemia. Reserve it for refractory shock or arrest (SCAI D–E).',
    assess: 'You already know he is in shock: act first, then reassess.'
  });
  var WRONG_B = Object.assign({}, WRONG, {
    ntg: 'Nitroglycerin is what dropped her BP: an infarcted RV lives on preload. Stop it, don\'t restart it.',
    furosemide: 'Preload-dependent RV: a diuretic empties the RV further and the BP falls. Lungs are clear: no diuretic.',
    intubate: 'Avoid if possible: positive pressure ↑ RV afterload and ↓ venous return. SpO₂ is fine on O₂.',
    impella: 'Impella CP supports the LEFT ventricle; this is RV failure. RV devices (e.g., Impella RP, VA-ECMO) are for RV shock that stays refractory after reperfusion, pacing, fluid and inotropes.',
    iabp: 'An IABP helps the LV (afterload, coronary flow); it does little for an RV infarct.',
    ecmo: 'Not first: reperfuse, fill, pace and add an inotrope. VA-ECMO is for refractory RV shock or arrest.',
    o2: 'SpO₂ is 95%: she doesn\'t need more O₂ (avoid hyperoxia). Fix the RV problem.',
    pac: 'A PA catheter can help later, but treat what you already see: stop nitro, fill, pace, reperfuse.',
    dopamine: 'Not preferred: arrhythmias. For the bradycardia she needs pacing; for MAP, norepinephrine or vasopressin.',
    fluid: function (st) { return 'CVP ' + Math.round(st.cvp) + ' and the BP no longer rises: more fluid now over-stretches the RV and bulges the septum into the LV (less LV filling). Support the RV with an inotrope instead.'; },
    norepi: function (st) { return MAPst(st) >= 65 ? 'MAP is ' + MAPst(st) + ': no pressor needed now. A vasopressor adds afterload; the RV needs contractility.' : 'OK to support MAP, but not the priority at this step.'; }
  });
  var STEPS_A = [
    { id: 'recog', label: 'O₂ + 12-lead', all: ['o2', 'ecg'], ok: ['labs'],
      cue: function (st) { return '62-year-old man, 3 h of crushing chest pain. Cool, clammy, restless. ' + now(st) + ', RR ' + Math.round(st.rr) + ', SpO₂ ' + Math.round(st.spo2) + '% on room air, crackles at both bases, UO ' + st.uo + ' mL/h.'; },
      why: { o2: 'O₂ to SpO₂ ≥ 90% (avoid hyperoxia). With pulmonary edema, be ready for NIPPV or intubation.', ecg: '12-lead: ST elevation V1–V4 = anterior STEMI (LAD). With hypoperfusion this is STEMI with cardiogenic shock, SCAI C.' },
      okWhy: { labs: function (st) { return 'Good: lactate ' + st.lact.toFixed(1) + ', troponin, BMP, CBC, coags sent. Finish O₂ and the ECG.'; } } },
    { id: 'map', label: 'Hold the MAP', accept: ['norepi'], anytime: true, ok: ['labs'],
      cue: function (st) { return 'Anterior STEMI with shock. ' + now(st) + ', cool and confused, lactate ' + st.lact.toFixed(1) + '.'; },
      why: 'Norepinephrine is the first-line vasopressor in CS: raises MAP and coronary perfusion pressure with fewer arrhythmias than dopamine. Titrate to MAP ≥ 65 (central + arterial line).' },
    { id: 'cath', label: 'Cath lab + shock team', all: ['cath', 'team'], ok: ['labs'],
      cue: function (st) { return 'On norepinephrine: ' + now(st) + '. Still cold, UO ' + st.uo + ' mL/h.'; },
      ask: 'Who do you call?',
      why: { cath: 'Emergent angiography + PCI of the <b>culprit</b> (LAD): the therapy proven to save lives in MI-related CS (SHOCK trial). Don\'t delay it to "stabilize"; other lesions later (CULPRIT-SHOCK).', team: 'Shock team: interventional + HF cardiology, cardiac surgery, critical care. They decide on the PA catheter and MCS together.' } },
    { id: 'ino', label: 'Support the pump', accept: ['dobutamine'], ok: ['labs'],
      cue: function (st) { return 'LAD opened with a stent. ' + now(st) + ' on norepinephrine, but still cold: cap refill 4 s, UO ' + st.uo + ' mL/h, crackles.'; },
      ask: 'MAP is at goal, output is not. What next?',
      why: 'Dobutamine (β1) ↑ contractility and CO. With MAP only just at goal it is the usual first inotrope (milrinone vasodilates more and is renally cleared).' },
    { id: 'pac', label: 'PA catheter', accept: ['pac'], ok: ['labs'],
      cue: function (st) { return 'On norepinephrine + dobutamine: ' + now(st) + ', UO ' + st.uo + ' mL/h. The team wants numbers.'; },
      why: function (st) { return 'PA catheter: ' + numbers(st) + '. CI &lt; 2.2 and CPO &lt; 0.6 W on two drugs: still SCAI C, high risk. Time to decide on MCS.'; } },
    { id: 'mcs', label: 'MCS decision', accept: ['impella'], ok: ['labs'],
      cue: function (st) { return 'CPO ' + CPOst(st).toFixed(2) + ' W, PAWP ' + Math.round(st.pawp) + ' on two drugs. STEMI-CS, not post-arrest, femoral arteries OK.'; },
      ask: 'Which support does the shock team choose?',
      why: 'Impella CP (microaxial flow pump): unloads the LV and ↑ CO. In STEMI-CS (not comatose after arrest) DanGer Shock showed lower 180-day mortality, at the cost of more bleeding, limb ischemia and kidney injury. Reasonable in selected patients (2025 ACS guideline).' },
    { id: 'watch', label: 'Limb + urine + labs', all: ['limb', 'labs'],
      cue: function (st) { return 'Impella CP running via the right femoral artery. ' + now(st) + ', CI ' + st.ci.toFixed(1) + '.'; },
      ask: 'What do you monitor now?',
      why: { limb: 'Right leg: Doppler pulses, color, temperature, sensation, movement (q15 min after insertion, then hourly per policy); keep the leg straight; site for bleeding or hematoma.', labs: function (st) { return 'Lactate ' + st.lact.toFixed(1) + ' (clearing), UO ' + st.uo + ' mL/h, Cr; hemolysis screen (plasma-free Hgb, LDH; urine color: pink, red or tea = hemolysis); ACT / aPTT for the heparin purge.'; } } }
  ];
  var STEPS_B = [
    { id: 'rv', label: 'Spot the RV', all: ['stopntg', 'rvleads'], ok: OKB,
      cue: function (st) { return '70-year-old woman, inferior STEMI. The ED started IV nitroglycerin for pain. Now ' + now(st) + ' (3° AV block), JVD, lungs CLEAR, SpO₂ ' + Math.round(st.spo2) + '%.'; },
      why: { stopntg: 'Stop the nitroglycerin: venodilation drops preload, and an infarcted RV lives on preload (same for morphine, diuretics, PDE-5 inhibitors).', rvleads: 'Right-sided ECG: ST elevation ≥ 1 mm in V4R = RV infarct (proximal RCA). Hypotension + JVD + clear lungs is the classic triad.' },
      okWhy: { norepi: 'OK: norepinephrine supports the MAP while you fix the RV problem.', vaso: 'OK: vasopressin supports MAP without raising pulmonary vascular resistance.', labs: 'Labs sent: lactate, troponin, BMP.', team: 'Shock team aware.' } },
    { id: 'cath', label: 'Cath lab', accept: ['cath'], anytime: true, ok: OKB,
      cue: function (st) { return 'V4R: ST elevation 1.5 mm. ' + now(st) + ', CVP ' + Math.round(st.cvp) + '.'; },
      why: 'Emergent PCI of the right coronary artery: reperfusion is the definitive fix, and RV function often recovers well.',
      okWhy: { norepi: 'OK: supports MAP meanwhile.', vaso: 'OK: supports MAP meanwhile.', labs: 'Labs sent.', team: 'Shock team aware.' } },
    { id: 'fill', label: 'Fluid challenge', accept: ['fluid'], ok: OKB,
      cue: function (st) { return 'Nitro off, cath lab activated. ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', lungs clear.'; },
      ask: 'The RV needs something. What?',
      why: 'Cautious bolus (250–500 mL) with reassessment: the infarcted RV needs preload to push blood through the lungs to the LV. Target CVP about 10–15 mmHg.',
      okWhy: { norepi: 'OK: MAP support; the RV still needs preload.', vaso: 'OK: MAP support; the RV still needs preload.', labs: 'Labs sent.', team: 'Shock team aware.' } },
    { id: 'reass', label: 'Reassess', accept: ['assess'], ok: OKB,
      cue: function () { return '500 mL in. Did it help? Is more safe?'; },
      why: function (st) { return reassess(st) + ' Responded, lungs still clear. CVP is near the top of the target: no more boluses for now.'; },
      okWhy: { labs: 'Labs sent.', team: 'Shock team aware.', norepi: 'OK: MAP support.', vaso: 'OK: MAP support.' },
      wrong: { fluid: 'Reassess first: BP, CVP and lungs after every bolus.' } },
    { id: 'pace', label: 'AV sync', accept: ['pace'], anytime: true, ok: OKB,
      cue: function (st) { return 'Better after fluid, but still 3° AV block at ' + Math.round(st.hr) + '/min. Atropine 1 mg IV: no change.'; },
      why: 'Temporary pacing, AV sequential if possible: restores the rate <b>and</b> the atrial kick a stiff RV depends on. Keep AV synchrony (cardiovert AF if unstable).',
      okWhy: { labs: 'Labs sent.', team: 'Shock team aware.', norepi: 'OK: MAP support while pacing is set up.', vaso: 'OK: MAP support while pacing is set up.' } },
    { id: 'ino', label: 'Support the RV', accept: ['dobutamine', 'milrinone'], ok: OKB,
      cue: function (st) { return 'AV paced at 80. ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', lungs clear, CI ' + st.ci.toFixed(1) + ', UO ' + st.uo + ' mL/h.'; },
      ask: 'Still low output. What next?',
      why: { dobutamine: 'Dobutamine ↑ RV contractility → more flow through the lungs to the LV. Preload is already optimized (CVP ~14).', milrinone: 'Milrinone ↑ contractility and lowers pulmonary vascular resistance (RV afterload). Watch the BP: it also vasodilates.' },
      okWhy: { labs: 'Labs sent.', team: 'Shock team aware.', norepi: 'OK: MAP support.', vaso: 'OK: MAP support.' } },
    { id: 'trend', label: 'Trend it', accept: ['labs'], ok: ['assess', 'team'],
      cue: function (st) { return 'Hour 1: ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', CI ' + st.ci.toFixed(1) + '.'; },
      ask: 'How do you know it is working?',
      why: function (st) { return 'Lactate ' + st.lact.toFixed(1) + ' and falling, UO ' + st.uo + ' mL/h, mentation, skin. Keep it up: no nitrates, no diuretics, AV sync.'; },
      okWhy: { assess: function (st) { return reassess(st); }, team: 'Shock team aware.' } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: ['pp', 'uo', 'lact'], hemo: { title: 'PA catheter', keys: ['cvp', 'pawp', 'ci', 'svr', 'svo2', CPO_TILE] }, title: 'Cardiogenic shock simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Cardiogenic shock simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'LV: anterior STEMI', sub: 'SCAI C', bag: 'NE', start: '62-year-old man, anterior STEMI, 3 h of pain: cool, clammy, restless. BP 78/56, HR 118, SpO₂ 87%, crackles, UO 15 mL/h, lactate 3.6.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>CI ' + st.ci.toFixed(1) + ', CPO ' + CPOst(st).toFixed(2) + ' W, lactate ' + st.lact.toFixed(1) + ', UO ' + st.uo + ' mL/h.</b> <b>Take-home:</b> recognize SCAI C, norepinephrine for MAP ≥ 65, emergent culprit PCI with the shock team, inotrope, read the PA numbers, MCS by team decision, then watch the limb, urine and labs.'; } },
      { id: 'b', label: 'RV infarct', sub: 'clear lungs', bag: 'LR', start: '70-year-old woman, inferior STEMI on IV nitroglycerin: BP 76/50, HR 40 (3° AV block), JVD, clear lungs, SpO₂ 95%.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>' + now(st) + ', CVP ' + Math.round(st.cvp) + ', CI ' + st.ci.toFixed(1) + ', lactate ' + st.lact.toFixed(1) + '.</b> <b>Take-home:</b> RV infarct = stop nitrates, right-sided leads, reperfuse the RCA, cautious fluid with reassessment, AV-sequential pacing, inotrope; no diuretics.'; } }
    ],
    actions: [
      { id: 'o2', label: 'O₂ to SpO₂ ≥ 90%', short: 'O₂', icon: 'lungs', kind: 'test', enabled: function (s) { return !s.o2; } },
      { id: 'ecg', label: '12-lead ECG', short: '12-lead', icon: 'ecg', kind: 'test', enabled: function (s) { return !s.ecg; } },
      { id: 'rvleads', label: 'Right-sided ECG (V4R)', short: 'V4R', icon: 'ecg', kind: 'test', enabled: function (s) { return !s.rvl; } },
      { id: 'labs', label: 'Labs: lactate, BMP, troponin', short: 'labs', icon: 'flask', kind: 'test' },
      { id: 'cath', label: 'Cath lab: emergent PCI', short: 'cath lab', icon: 'heart', kind: 'key', enabled: function (s) { return !s.cath; } },
      { id: 'team', label: 'Call the shock team', short: 'shock team', icon: 'phone', kind: 'test', enabled: function (s) { return !s.team; } },
      { id: 'norepi', label: 'Norepinephrine to MAP ≥ 65', short: 'norepinephrine', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.ne; } },
      { id: 'vaso', label: 'Vasopressin 0.03 units/min', short: 'vasopressin', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.vaso; } },
      { id: 'dopamine', label: 'Dopamine infusion', short: 'dopamine', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.dopa; } },
      { id: 'dobutamine', label: 'Dobutamine 2.5 mcg/kg/min', short: 'dobutamine', icon: 'heart', kind: 'blood', enabled: function (s) { return !s.ino; } },
      { id: 'milrinone', label: 'Milrinone 0.25 mcg/kg/min', short: 'milrinone', icon: 'heart', kind: 'blood', enabled: function (s) { return !s.ino; } },
      { id: 'fluid', label: 'Fluid bolus 500 mL LR', short: '500 mL LR', icon: 'drop', kind: 'fluid' },
      { id: 'assess', label: 'Reassess: BP, CVP, lungs', short: 'reassess', icon: 'steth', kind: 'test' },
      { id: 'ntg', label: 'Nitroglycerin IV', short: 'nitroglycerin', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.ntgOn; } },
      { id: 'stopntg', label: 'Stop the nitroglycerin', short: 'stop nitro', icon: 'block', kind: 'key', enabled: function (s) { return !!s.ntgOn; } },
      { id: 'furosemide', label: 'Furosemide 40 mg IV', short: 'furosemide', icon: 'drop', kind: 'fluid' },
      { id: 'morphine', label: 'Morphine 4 mg IV', short: 'morphine', icon: 'syringe', kind: 'blood' },
      { id: 'bb', label: 'Metoprolol 5 mg IV', short: 'metoprolol', icon: 'pill', kind: 'blood' },
      { id: 'pace', label: 'Temporary pacing (AV sequential)', short: 'pacing', icon: 'bolt', kind: 'key', enabled: function (s) { return !s.pace; } },
      { id: 'intubate', label: 'Intubate', short: 'intubate', icon: 'lungs', kind: 'blood', enabled: function (s) { return !s.tube; } },
      { id: 'pac', label: 'PA catheter: read the numbers', short: 'PA catheter', icon: 'gauge', kind: 'test', enabled: function (s) { return !s.pac; } },
      { id: 'impella', label: 'Impella CP', short: 'Impella CP', icon: 'pump', kind: 'key', enabled: function (s) { return !s.mcs; } },
      { id: 'iabp', label: 'IABP', short: 'IABP', icon: 'balloon', kind: 'key', enabled: function (s) { return !s.mcs; } },
      { id: 'ecmo', label: 'VA-ECMO', short: 'VA-ECMO', icon: 'refresh', kind: 'key', enabled: function (s) { return !s.mcs; } },
      { id: 'limb', label: 'Limb + site check (access leg)', short: 'limb check', icon: 'legs', kind: 'test', enabled: function (s) { return !!s.mcs; } }
    ],
    init: function (s) {
      var st = s.id === 'a' ?
        { scn: 'a', t: 0, sbp: 78, dbp: 56, hr: 118, spo2: 87, rr: 28, cvp: 14, pawp: 26, ci: 1.6, lact: 3.6, crack: 0.7, rhythm: 'sinus', lead: 'V2', stmm: 3.5, rv: false, ntgOn: false } :
        { scn: 'b', t: 0, sbp: 76, dbp: 50, hr: 40, spo2: 95, rr: 20, cvp: 10, pawp: 8, ci: 1.5, lact: 3.0, crack: 0, rhythm: 'chb', lead: 'III', stmm: 3, rv: true, ntgOn: true };
      Object.assign(st, { o2: false, ecg: false, rvl: false, cath: false, team: false, ne: false, vaso: false, dopa: false, ino: null, pace: false, tube: false, pac: false, mcs: null, limb: false, labs: 0, fluid: 0, furo: 0, furoUO: 0, bb: false, morph: false });
      settle(st); st.lact0 = st.lact;
      return st;
    },
    act: function (st, id) {
      var a = st.scn === 'a', msg = '', sev = 'info', m0 = MAPst(st);
      var T = { o2: 2, ecg: 5, rvleads: 5, labs: 20, cath: 45, team: 5, norepi: 10, vaso: 10, dopamine: 10, dobutamine: 15, milrinone: 15, fluid: 15, assess: 5, ntg: 5, stopntg: 2, furosemide: 30, morphine: 3, bb: 5, pace: 15, intubate: 15, pac: 20, impella: 30, iabp: 30, ecmo: 45, limb: 5 };
      st.t += T[id] || 2;
      st.furoUO = 0;
      if (id === 'o2') {
        st.o2 = true; add(st, { spo2: a ? 5 : 2, rr: -2 }); msg = 'O₂ by high-flow nasal cannula: SpO₂ ' + Math.round(st.spo2) + '%.'; sev = a ? 'normal' : 'moderate';
        if (!a) msg += ' She didn\'t need it (SpO₂ was 95%).';
      } else if (id === 'ecg') {
        st.ecg = true; msg = a ? '12-lead: ST elevation V1–V4, reciprocal ST depression inferiorly = <b>anterior STEMI</b>.' : '12-lead: ST elevation II, III, aVF (III &gt; II), 3° AV block = <b>inferior STEMI</b>.'; sev = 'severe';
      } else if (id === 'rvleads') {
        st.rvl = true; msg = st.rv ? 'V4R: <b>ST elevation 1.5 mm</b> = RV infarct (proximal RCA).' : 'V4R: no ST elevation (no RV involvement).'; sev = st.rv ? 'severe' : 'info';
      } else if (id === 'labs') {
        st.labs += 1; lactNew(st);
        msg = 'Labs: lactate ' + st.lact.toFixed(1) + (st.lact < st.lact0 * 0.9 ? ' (clearing)' : st.lact > st.lact0 ? ' (rising)' : '') + ', troponin high, K⁺ 4.2, Cr ' + (st.uo < 20 ? '1.6' : '1.2') + (st.mcs === 'impella' ? ', plasma-free Hgb normal, LDH 310' : '') + '.';
        sev = st.lact >= 4 ? 'severe' : st.lact >= 2 ? 'moderate' : 'normal';
      } else if (id === 'cath') {
        st.cath = true; st.stmm = 1; add(st, { ci: 0.1 });
        msg = a ? 'Cath lab: culprit <b>LAD</b> opened with a stent (TIMI 3 flow). The stunned LV will take days to recover.' : 'Cath lab: culprit <b>proximal RCA</b> opened with a stent. RV function usually recovers over hours to days.'; sev = 'normal';
      } else if (id === 'team') {
        st.team = true; msg = 'Shock team activated: interventional + HF cardiology, cardiac surgery, critical care.'; sev = 'normal';
      } else if (id === 'norepi') {
        st.ne = true; add(st, { sbp: 12, dbp: 8, hr: 2, ci: -0.05, pawp: 1 }); msg = 'Norepinephrine titrated: ' + now(st) + '.'; sev = MAPst(st) >= 65 ? 'normal' : 'moderate';
      } else if (id === 'vaso') {
        st.vaso = true; add(st, { sbp: 8, dbp: 6 }); msg = 'Vasopressin 0.03 units/min: ' + now(st) + '.'; sev = 'info';
      } else if (id === 'dopamine') {
        st.dopa = true; add(st, { hr: 18, sbp: 8, dbp: 2, ci: 0.1 }); msg = 'Dopamine: HR ' + Math.round(st.hr) + ' with runs of PVCs; BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp) + '. Not preferred in CS.'; sev = 'severe';
      } else if (id === 'dobutamine' || id === 'milrinone') {
        st.ino = id;
        if (id === 'dobutamine') add(st, { ci: st.rv ? 0.35 : 0.25, hr: st.pace ? 0 : 4, sbp: 2, dbp: -1, pawp: -2 });
        else add(st, { ci: st.rv ? 0.4 : 0.3, hr: st.pace ? 0 : 3, sbp: -6, dbp: -7, pawp: -4, cvp: -1 });
        msg = (id === 'dobutamine' ? 'Dobutamine 2.5 mcg/kg/min' : 'Milrinone 0.25 mcg/kg/min (no bolus)') + ': CI ' + st.ci.toFixed(1) + ', ' + now(st) + '.'; sev = 'normal';
        if (id === 'milrinone' && MAPst(st) < 65) { msg += ' BP fell: milrinone vasodilates.'; sev = 'moderate'; }
      } else if (id === 'fluid') {
        st.fluid += 500;
        if (st.rv && st.cvp < 14) { add(st, { sbp: 10, dbp: 5, cvp: 4, pawp: 3, ci: 0.2 }); msg = '+500 mL LR: ' + now(st) + ', CVP ' + Math.round(st.cvp) + '. Responded; lungs clear.'; sev = 'normal'; }
        else if (st.rv) { add(st, { sbp: -2, cvp: 4, ci: -0.05 }); msg = '+500 mL LR: CVP ' + Math.round(st.cvp) + ', no BP response. The RV is over-stretched: septum shifting into the LV.'; sev = 'severe'; }
        else { add(st, { sbp: 2, dbp: 1, pawp: 4, cvp: 2, spo2: -4, rr: 3, crack: 0.15 }); msg = '+500 mL LR: SpO₂ ' + Math.round(st.spo2) + '%, more crackles, PAWP ' + Math.round(st.pawp) + '. No gain in output.'; sev = 'critical'; }
      } else if (id === 'assess') {
        msg = reassess(st); sev = 'info';
      } else if (id === 'ntg') {
        st.ntgOn = true; add(st, { sbp: -14, dbp: -8, cvp: -2, pawp: -2 }); msg = 'Nitroglycerin started: ' + now(st) + '. Stop it.'; sev = 'critical';
      } else if (id === 'stopntg') {
        st.ntgOn = false; add(st, { sbp: 8, dbp: 5, cvp: 1 }); msg = 'Nitroglycerin stopped: ' + now(st) + '.'; sev = 'normal';
      } else if (id === 'furosemide') {
        st.furo += 1;
        if (st.rv) { add(st, { sbp: -10, dbp: -6, cvp: -3, ci: -0.15 }); msg = 'Furosemide in a preload-dependent RV: ' + now(st) + ', CVP ' + Math.round(st.cvp) + '.'; sev = 'critical'; }
        else if (st.ci >= 2.2 && m0 >= 65) { add(st, { pawp: -5, cvp: -2, crack: -0.3, spo2: 2, rr: -2 }); st.furoUO = 110; msg = 'Furosemide 40 mg IV: brisk diuresis, crackles easing.'; sev = 'normal'; }
        else { add(st, { sbp: -4, dbp: -3 }); st.furoUO = 5; msg = 'Furosemide 40 mg IV: almost no urine; BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp) + '. Underperfused kidneys barely respond.'; sev = 'severe'; }
      } else if (id === 'morphine') {
        st.morph = true; add(st, { sbp: -8, dbp: -5, rr: -4, spo2: -2 }); msg = 'Morphine 4 mg IV: ' + now(st) + ', drowsier.'; sev = 'severe';
      } else if (id === 'bb') {
        st.bb = true; add(st, { hr: -12, ci: -0.3, sbp: -10, dbp: -6 }); msg = 'Metoprolol 5 mg IV: ' + now(st) + ', CI ' + st.ci.toFixed(1) + '. Contractility fell.'; sev = 'critical';
      } else if (id === 'pace') {
        st.pace = true;
        if (st.rhythm === 'chb') { st.rhythm = 'sinus'; st.hr = 80; add(st, { ci: 0.15, sbp: 8, dbp: 4 }); msg = 'AV-sequential pacing at 80/min, 100% capture: ' + now(st) + ', CI ' + st.ci.toFixed(1) + '.'; sev = 'normal'; }
        else { msg = 'Pacing wires placed, but the rhythm is sinus tachycardia: no indication.'; sev = 'moderate'; }
      } else if (id === 'intubate') {
        st.tube = true; st.spo2 = 97; st.rr = 16; add(st, { sbp: st.ne ? -8 : -18, dbp: st.ne ? -6 : -10 }); if (st.rv) add(st, { ci: -0.2, cvp: 2 });
        msg = 'Intubated: SpO₂ 97%, but induction + positive pressure: ' + now(st) + '.'; sev = st.ne ? 'moderate' : 'critical';
      } else if (id === 'pac') {
        st.pac = true; msg = 'PA catheter: ' + numbers(st) + '.'; sev = CPOst(st) < 0.6 ? 'severe' : 'info';
      } else if (id === 'impella' || id === 'iabp' || id === 'ecmo') {
        st.mcs = id;
        if (id === 'impella') { add(st, st.rv ? { ci: 0.1, sbp: 2 } : { ci: 0.7, sbp: 2, dbp: 8, pawp: -8, crack: -0.3, spo2: 3, hr: -8 }); msg = 'Impella CP running (P-level per team): ' + now(st) + ', CI ' + st.ci.toFixed(1) + ', PAWP ' + Math.round(st.pawp) + '.' + (st.rv ? ' Little help: it supports the LV, not the RV.' : ''); }
        else if (id === 'iabp') { add(st, { ci: 0.15, dbp: 4, pawp: -2 }); msg = 'IABP 1:1: diastolic augmentation, ' + now(st) + ', CI ' + st.ci.toFixed(1) + '. Modest effect.'; }
        else { add(st, { ci: 1.0, sbp: 6, dbp: 12, pawp: 4, spo2: 6 }); msg = 'VA-ECMO 4 L/min: ' + now(st) + '. Pulse pressure ' + Math.round(st.sbp - st.dbp) + ': watch for LV distension.'; }
        sev = 'info';
      } else if (id === 'limb') {
        st.limb = true; msg = 'Access leg: Doppler pulses present, warm, moving; site dry, no hematoma.'; sev = 'normal';
      }
      settle(st);
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var m = MAPst(st), co = st.ci * BSA, cold = st.ci < 2.2 || m < 65;
      var vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.rr, pleth: cold ? 0.35 : 0.8, rhythm: st.rhythm, rhythmLabel: st.pace && st.rhythm === 'sinus' && st.rv ? 'AV paced' : '', lead: st.lead, st: st.stmm,
        uo: st.uo, lact: st.lact, cvp: st.cvp, pawp: st.pawp, ci: st.ci, co: co, svr: Math.round((m - st.cvp) * 80 / co), svo2: st.svo2 };
      var p = { pallor: cold ? 0.7 : 0.3, mottle: st.ci < 1.8 ? 0.4 : 0, sweat: cold ? 0.7 : 0.3, cyan: st.spo2 < 88 ? 0.3 : 0, mental: st.mental,
        neck: st.cvp > 12 ? 0.85 : st.cvp > 8 ? 0.5 : 0.2, crackles: st.crack, edema: 0.1, urine: Math.min(0.9, 0.12 + st.uo / 200), conc: st.uo > 40 ? 0.3 : 0.7, rr: st.rr };
      var alerts = [], cpo = CPOst(st);
      if (m < 65) alerts.push({ sev: 'critical', text: 'MAP ' + m + ' &lt; 65: ' + (st.ne ? 'titrate the pressor, fix the cause.' : '<b>norepinephrine</b> (RV: after stopping nitrates and a cautious bolus).') });
      if (st.ntgOn && st.sbp < 100) alerts.push({ sev: 'critical', text: 'Nitroglycerin running with SBP &lt; 100: <b>stop it</b>.' });
      if (st.rhythm === 'chb') alerts.push({ sev: 'severe', text: '3° AV block, HR ' + Math.round(st.hr) + ': loss of the atrial kick → <b>pace (AV sequential)</b>.' });
      if (cold && !(m < 65)) alerts.push({ sev: 'severe', text: '<b>Cold:</b> CI ' + st.ci.toFixed(1) + ', UO ' + st.uo + ' mL/h: MAP alone is not perfusion.' });
      if (cpo < 0.6) alerts.push({ sev: 'severe', text: 'CPO ' + cpo.toFixed(2) + ' W (&lt; 0.6): high-risk shock. Shock team, MCS evaluation.' });
      if (!st.rv && st.fluid > 0) alerts.push({ sev: 'severe', text: 'Fluid in LV shock: more crackles, ↓ SpO₂. <b>Stop fluids.</b>' });
      if (st.rv && st.cvp > 15) alerts.push({ sev: 'severe', text: 'CVP ' + Math.round(st.cvp) + ' &gt; 15: stop boluses (septal shift). Inotrope.' });
      if (st.spo2 < 90) alerts.push({ sev: 'critical', text: 'SpO₂ ' + Math.round(st.spo2) + '%: O₂; NIPPV / intubation if failing (pressor ready).' });
      if (st.bb) alerts.push({ sev: 'critical', text: 'β-blocker given in shock: notify; contractility ↓.' });
      if (st.dopa) alerts.push({ sev: 'moderate', text: 'Dopamine: arrhythmias. Switch to norepinephrine.' });
      if (st.mcs === 'ecmo' && st.sbp - st.dbp < 12) alerts.push({ sev: 'severe', text: 'VA-ECMO with a narrow pulse pressure: <b>LV distension?</b> Check PAWP, echo; LV vent.' });
      if (st.mcs && !st.limb) alerts.push({ sev: 'moderate', text: 'Femoral device in: <b>check the access leg</b> (pulses, color, temperature) and the site.' });
      if (st.mcs === 'impella') alerts.push({ sev: 'info', text: 'Impella: watch urine color (hemolysis), purge and position alarms.' });
      if (!cold && st.lact <= 2.4 && st.labs > 1) alerts.push({ sev: 'normal', text: 'Perfusion improving: keep trending lactate, UO, CI.' });
      return {
        vitals: vt, patient: p, alerts: alerts,
        labs: [
          { label: 'Lactate', value: st.lact.toFixed(1), dir: 'high', sev: st.lact >= 4 ? 'critical' : st.lact >= 2 ? 'severe' : 'normal' },
          { label: 'SvO₂', value: st.svo2 + '%', dir: 'low', sev: st.svo2 < 50 ? 'critical' : st.svo2 < 60 ? 'moderate' : 'normal' },
          { label: 'CPO', value: cpo.toFixed(2) + ' W', dir: 'low', sev: cpo < 0.6 ? 'critical' : cpo < 0.8 ? 'moderate' : 'normal' },
          { label: 'Troponin', value: 'high', dir: 'high', sev: 'severe' }
        ],
        totals: [{ label: 'elapsed', value: st.t + ' min' }, { label: 'fluid', value: st.fluid + ' mL' }, { label: 'support', value: st.mcs ? ({ impella: 'Impella', iabp: 'IABP', ecmo: 'ECMO' })[st.mcs] : 'none' }]
      };
    },
    checks: [
      { label: 'MAP ≥ 65', hint: 'Norepinephrine first-line', test: function (vv) { return kit().map(vv) >= 65; } },
      { label: 'CI ≥ 2.2', hint: function (vv, st) { return 'CI ' + st.ci.toFixed(1) + ' L/min/m²'; }, test: function (vv, st) { return st.ci >= 2.2; } },
      { label: 'CPO ≥ 0.6 W', hint: function (vv, st) { return 'MAP × CO ÷ 451 = ' + CPOst(st).toFixed(2); }, test: function (vv, st) { return CPOst(st) >= 0.6; } },
      { label: 'UO ≥ 0.5 mL/kg/h', hint: '≥ 35 mL/h', test: function (vv) { return vv.uo >= 35; } },
      { label: 'SpO₂ ≥ 90%', hint: 'O₂; PPV if failing', test: function (vv) { return vv.spo2 >= 90; } },
      { label: 'Lactate clearing', hint: function (vv, st) { return st.labs ? 'Lactate ' + st.lact.toFixed(1) : 'Draw labs to trend'; }, test: function (vv, st) { return st.labs ? st.lact <= st.lact0 * 0.9 || st.lact < 2 : null; } },
      { label: 'Lungs / CVP', hint: function (vv, st) { return st.rv ? 'RV: CVP ' + Math.round(st.cvp) + ' (target 10–15), lungs clear' : st.crack > 0.4 ? 'Crackles: no fluids' : 'Lungs clearing'; }, test: function (vv, st) { return st.rv ? (st.cvp >= 10 && st.cvp <= 15 ? true : st.cvp > 15 ? false : null) : st.crack <= 0.4; } },
      { label: 'Nitrate safe?', hint: function (vv, st) { return st.rv ? 'RV infarct: never' : vv.sbp >= 100 ? 'SBP ≥ 100' : 'SBP < 100: no'; }, test: function () { return null; } }
    ]
  };

  /* ---------- 9) quiz ---------- */
  var IABP_FIG = window.CardioUI && window.CardioUI.iabpSVG ? window.CardioUI.iabpSVG({ inflate: 'ok', deflate: 'late' }, { strip: false, title: 'IABP arterial waveform at 1:2 assist: the balloon-assisted end-diastolic pressure is higher than the patient\'s own end-diastolic pressure.' }) : '';
  D.quiz = [
    { tag: 'SCAI stage', plan: [TP.cs, TP.early],
      q: 'Six hours after an anterior STEMI, a patient has HR 112, BP 96/80 (baseline 132/84), cool hands, new restlessness, urine output 20 mL/h for 2 hours and a lactate of 2.8 mmol/L. Which SCAI SHOCK stage BEST describes this patient?',
      options: ['Stage A: at risk', 'Stage B: beginning (pre-shock)', 'Stage C: classic cardiogenic shock', 'Stage E: extremis'], answer: 2,
      why: 'Hypoperfusion (cool skin, oliguria, altered mentation, lactate ≥ 2) defines stage C even though the SBP is above 90: normotensive cardiogenic shock with a narrow pulse pressure. Stage B is hypotension or tachycardia without hypoperfusion.' },
    { type: 'monitor', tag: 'Read the numbers', plan: [TP.hemo, TP.mHemo], vitals: { hr: 118, sbp: 84, dbp: 66, spo2: 90, rr: 26, cvp: 14, pawp: 28, ci: 1.6, svr: 1450 }, extras: ['cvp', 'pawp', 'ci', 'svr'],
      q: 'A patient has the hemodynamic values shown, cool clammy skin and bibasilar crackles. Which shock state do these values MOST suggest?',
      options: ['Cardiogenic shock', 'Hypovolemic shock', 'Septic (distributive) shock', 'Obstructive shock from a massive pulmonary embolism'], answer: 0,
      why: 'Low CI with a high PAWP and high SVR = the pump is failing and backing up into the lungs. Hypovolemia has low PAWP and CVP; septic shock has low SVR; massive PE raises the CVP with a normal or low PAWP.' },
    { tag: 'Cardiac power', plan: [TP.hemo, TP.cs],
      q: 'A patient in cardiogenic shock has MAP 66 mmHg and cardiac output 3.4 L/min. What is the cardiac power output (CPO), and what does it mean?',
      options: ['0.50 W: low cardiac power, high risk of death', '0.50 W: within the normal range for a resting adult', '1.0 W: normal cardiac power, no added risk', '2.2 W: adequate output for this MAP'], answer: 0,
      why: 'CPO = MAP × CO ÷ 451 = 66 × 3.4 ÷ 451 ≈ 0.50 W. Below 0.6 W is the strongest hemodynamic predictor of death in cardiogenic shock (normal is about 1 W): escalate care.' },
    { tag: 'Vasopressor', plan: [TP.meds, TP.cs],
      q: 'After the culprit artery is opened, a patient with STEMI-related cardiogenic shock has MAP 58 mmHg, HR 116 and cool extremities. Which vasopressor should the nurse anticipate FIRST?',
      options: ['Norepinephrine', 'Dopamine', 'Phenylephrine', 'Vasopressin alone'], answer: 0,
      why: 'Norepinephrine is first-line in cardiogenic shock. Dopamine caused more arrhythmias and higher mortality in the cardiogenic subgroup of SOAP II; phenylephrine raises afterload with no inotropy; vasopressin is an add-on.' },
    { tag: 'Inotrope', plan: [TP.meds, TP.resp],
      q: 'A patient with cardiogenic shock who took carvedilol at home remains at CI 1.7 L/min/m² on dobutamine 7.5 mcg/kg/min. MAP is 72 mmHg on norepinephrine. Which drug is MOST likely to improve contractility?',
      options: ['Milrinone', 'Metoprolol', 'Phenylephrine', 'Nitroglycerin'], answer: 0,
      why: 'β-blockade blunts dobutamine. Milrinone (PDE-3 inhibitor) increases contractility without the β receptor. Watch for hypotension and adjust for renal function.' },
    { tag: 'RV infarct', plan: [TP.acs, TP.cs, TP.meds],
      q: 'A patient with an inferior STEMI has BP 78/50, HR 54, jugular venous distension and clear lungs. V4R shows 1.5 mm ST elevation. Which order should the nurse QUESTION?',
      options: ['0.9% sodium chloride 500 mL bolus, then reassess', 'Nitroglycerin 0.4 mg SL for chest pain', 'Prepare for emergent PCI', 'Continuous ECG and BP monitoring'], answer: 1,
      why: 'RV infarct is preload-dependent: nitrates (and diuretics, morphine) drop preload and can crash the BP. A cautious fluid bolus with reassessment and emergent reperfusion are appropriate.' },
    { tag: 'AV sync', plan: [TP.mPace, TP.rhythm],
      q: 'A patient with an RV infarct is in complete heart block at 38/min after atropine 1 mg, BP 76/48, CVP 14 after fluid. Which intervention is BEST?',
      options: ['AV sequential temporary pacing', 'Furosemide 40 mg IV to unload the congested RV', 'Metoprolol 5 mg IV to slow the junctional rhythm', 'A second 1 L fluid bolus over 15 minutes'], answer: 0,
      why: 'Pacing restores the rate, and AV-sequential pacing restores the atrial kick that a stiff, infarcted RV depends on. More fluid with CVP 14 risks over-distending the RV.' },
    { tag: 'IABP timing', plan: [TP.mMcs, TP.alarm], fig: IABP_FIG,
      figCap: 'Arterial waveform, 1:2 assist. PSP / APSP: unassisted / assisted systole; PDP: augmented diastole; BAEDP / PAEDP: assisted / patient end-diastolic pressure.',
      q: 'The nurse assesses this intra-aortic balloon pump waveform at 1:2 assist. Which timing error is shown, and what is its effect?',
      options: ['Late deflation: the LV ejects against an inflated balloon', 'Early inflation: the balloon closes the aortic valve prematurely', 'Late inflation: diastolic augmentation and coronary flow are reduced', 'Correct timing: augmentation is optimal, no change needed'], answer: 0,
      why: 'The balloon-assisted end-diastolic pressure (BAEDP) is higher than the patient\'s own end-diastolic pressure (PAEDP): the balloon is still inflated when systole begins. This is the most dangerous error: move deflation earlier.' },
    { tag: 'IABP position', plan: [TP.mMcs, TP.alarm],
      q: 'An hour after IABP insertion, the left radial pulse is weak and the left hand is cool; the right radial pulse is strong. What should the nurse suspect?',
      options: ['The balloon is too high and is occluding the left subclavian artery', 'The balloon is too low and is occluding the renal arteries', 'The balloon has ruptured and helium is entering the aorta', 'Deflation is set too early in the cardiac cycle'], answer: 0,
      why: 'The balloon tip should sit about 2 cm below the left subclavian artery. Migration upward compromises left arm (and possibly cerebral) flow: notify for a CXR and repositioning. Too low shows as ↓ urine output or flank pain.' },
    { tag: 'Impella', plan: [TP.mMcs, TP.alarm],
      q: 'On day 1 of Impella CP support, the urine turns tea-colored. Plasma-free hemoglobin and LDH are rising and the hemoglobin is falling. What is the MOST likely cause?',
      options: ['Pump-related hemolysis from malposition or suction', 'Rhabdomyolysis from immobility and limb ischemia', 'Contrast-induced kidney injury after the PCI', 'Urinary catheter trauma from anticoagulation'], answer: 0,
      why: 'The microaxial pump can shear red cells, especially when malpositioned or with suction events. Notify, check the position alarm and volume status; echo-guided repositioning or a lower performance level may be needed.' },
    { tag: 'VA-ECMO', plan: [TP.mMcs, TP.mEcmo, TP.hemo],
      q: 'A patient on femoral VA-ECMO has a recovering LV and severe pulmonary edema. Right radial PaO₂ is 52 mmHg; post-oxygenator PaO₂ is 380 mmHg. What is the MOST likely explanation?',
      options: ['Differential (North–South) hypoxia', 'Oxygenator failure in the ECMO circuit', 'Pulse oximeter malfunction on the right hand', 'Left ventricular thrombus with embolization'], answer: 0,
      why: 'The native LV ejects poorly oxygenated blood (from the edematous lungs) to the coronaries, brain and right arm, while ECMO blood perfuses the lower body. Monitor SpO₂ / ABG from the right arm; increase ventilator support; the team may change the configuration.' },
    { type: 'sata', tag: 'LV distension', plan: [TP.mEcmo, TP.mMcs, TP.hemo],
      q: 'Which findings suggest LV distension in a patient on peripheral VA-ECMO? Select all that apply.',
      options: ['Arterial pulse pressure < 10 mmHg', 'Pink frothy secretions in the endotracheal tube', 'Rising PAWP', 'Aortic valve not opening on echo', 'Warm, well-perfused legs'], answer: [0, 1, 2, 3],
      why: 'Retrograde ECMO flow raises LV afterload; a weak LV may stop ejecting (flat arterial waveform, closed aortic valve), so pressure backs up into the lungs. LV venting (e.g., Impella, IABP) or inotropes may be needed. Warm legs reflect ECMO flow, not LV function.' },
    { tag: 'Mechanical complication', plan: [TP.struct, TP.acs, TP.emerg],
      q: 'Four days after an inferior MI, a patient suddenly develops pulmonary edema and hypotension. A new holosystolic murmur is heard at the apex radiating to the axilla, and the PAWP tracing shows giant v waves. What is the MOST likely cause?',
      options: ['Papillary muscle rupture', 'Ventricular septal rupture with a left-to-right shunt', 'Left ventricular free wall rupture with tamponade', 'Reinfarction of the LAD territory'], answer: 0,
      why: 'Acute severe MR fills the left atrium in systole → giant v waves. The posteromedial papillary muscle (single blood supply) is at risk with inferior MI. Afterload reduction and MCS bridge to emergency surgery.' },
    { tag: 'VSR', plan: [TP.struct, TP.mHemo],
      q: 'Three days after an anterior MI, a patient has a new harsh holosystolic murmur at the left lower sternal border. SvO₂ is 58% in the right atrium and 79% in the pulmonary artery. What do these findings indicate?',
      options: ['Ventricular septal rupture', 'Papillary muscle rupture with acute mitral regurgitation', 'Cardiac tamponade from free wall rupture', 'Early sepsis with a high-output state'], answer: 0,
      why: 'An O₂ step-up between the RA and PA means oxygenated LV blood is crossing the septum into the RV. VSR needs MCS bridging and surgical or percutaneous closure.' },
    { tag: 'Revascularization', plan: [TP.cs, TP.mCath, TP.collab],
      q: 'A patient with STEMI and cardiogenic shock has a totally occluded LAD and severe narrowing of the RCA and circumflex. Which strategy should the nurse anticipate?',
      options: ['Emergent PCI of the culprit LAD only', 'Immediate PCI of all three arteries in the same session', 'Stabilize with medications for 24 hours, then angiography', 'Fibrinolysis, then transfer for elective angiography'], answer: 0,
      why: 'Emergent revascularization of the culprit artery saves lives in MI-related cardiogenic shock (SHOCK trial). Routine multivessel PCI during the shock increased death or kidney failure (CULPRIT-SHOCK). Delaying to "stabilize" costs myocardium.' }
  ];

  /* ---------- 10) references ---------- */
  D.refs = {
    list: [
      'van Diepen S, Katz JN, Albert NM, et al. Contemporary management of cardiogenic shock: a scientific statement from the American Heart Association. Circulation. 2017;136(16):e232-e268.',
      'Naidu SS, Baran DA, Jentzer JC, et al. SCAI SHOCK stage classification expert consensus update: a review and incorporation of validation studies. J Am Coll Cardiol. 2022;79(9):933-946.',
      'Rao SV, O\'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI guideline for the management of patients with acute coronary syndromes: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2025;151(13):e771-e862.',
      'Møller JE, Engstrøm T, Jensen LO, et al; DanGer Shock Investigators. Microaxial flow pump or standard care in infarct-related cardiogenic shock. N Engl J Med. 2024;390(15):1382-1393.',
      'Thiele H, Zeymer U, Akin I, et al; ECLS-SHOCK Investigators. Extracorporeal life support in infarct-related cardiogenic shock. N Engl J Med. 2023;389(14):1286-1297.',
      'Thiele H, Zeymer U, Neumann FJ, et al; IABP-SHOCK II Trial Investigators. Intraaortic balloon support for myocardial infarction with cardiogenic shock. N Engl J Med. 2012;367(14):1287-1296.',
      'Hochman JS, Sleeper LA, Webb JG, et al; SHOCK Investigators. Early revascularization in acute myocardial infarction complicated by cardiogenic shock. N Engl J Med. 1999;341(9):625-634.',
      'Thiele H, Akin I, Sandri M, et al; CULPRIT-SHOCK Investigators. PCI strategies in patients with acute myocardial infarction and cardiogenic shock. N Engl J Med. 2017;377(25):2419-2432.',
      'De Backer D, Biston P, Devriendt J, et al; SOAP II Investigators. Comparison of dopamine and norepinephrine in the treatment of shock. N Engl J Med. 2010;362(9):779-789.',
      'Mathew R, Di Santo P, Jung RG, et al. Milrinone as compared with dobutamine in the treatment of cardiogenic shock. N Engl J Med. 2021;385(6):516-525.',
      'Fincke R, Hochman JS, Lowe AM, et al. Cardiac power is the strongest hemodynamic correlate of mortality in cardiogenic shock: a report from the SHOCK trial registry. J Am Coll Cardiol. 2004;44(2):340-348.',
      'Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA guideline for the management of heart failure: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2022;145(18):e895-e1032.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'SCAI stages follow the 2022 SCAI update; revascularization and MCS selection follow the 2025 ACC/AHA ACS guideline and the cited trials. IABP care, timing and troubleshooting follow the AACN Procedure Manual. Doses are typical adult teaching values; device specifics vary by manufacturer. Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses and device settings are typical adult teaching values. Always follow provider orders, your institution\'s protocols, device instructions and product labels.'
  };

  window.SHOCK_DATA = D;
})();
