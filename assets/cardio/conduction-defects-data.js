/*
 * Myocardial conduction system defects (long QT, WPW / pre-excitation, bundle branch and fascicular blocks, Brugada) —
 * STANDARD-format lesson. Page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js,
 * assets/cardio/cardio.js ("part 5": rhythm library incl. lqt, wpw, pafib, tdprun, brug; "part 10": wiring, qtlab, lead
 * snippets; spot, classify, meds) and assets/lesson/lesson.js (case, redflags)).
 * Clinical source of truth: AHA/ACCF scientific statement on prevention of torsade de pointes in hospital settings (Drew 2010:
 * QTc > 470 ms men / > 480 ms women ≈ 99th percentile = prolonged; > 500 ms or a rise > 60 ms = high risk; magnesium, K⁺ / Mg²⁺,
 * stop the drug, pacing / isoproterenol for pause-dependent torsades), 2017 AHA/ACC/HRS ventricular arrhythmia / SCD guideline
 * (Al-Khatib 2018: congenital LQTS, Brugada, β-blockers, ICD), 2015 ACC/AHA/HRS SVT guideline (Page 2016: AVRT, pre-excited
 * AF: procainamide or ibutilide, avoid AV-nodal blockers incl. IV amiodarone, ablation), 2023 ACC/AHA/ACCP/HRS AF guideline
 * (Joglar 2024), 2018 ACC/AHA/HRS bradycardia and conduction delay guideline (Kusumoto 2019: BBB, alternating BBB),
 * 2009 AHA/ACCF/HRS ECG standardization statements (Surawicz: intraventricular conduction; Rautaharju: QT), AHA ECG
 * monitoring practice standards (Sandau 2017), 2020 AHA adult ALS + 2025 AHA Guidelines for CPR and ECC (energies, doses as in
 * dysrhythmias-data.js) and the AACN Core Curriculum (Hartjes 2023). Overlap is linked, not repeated: heart blocks, AF, ACLS,
 * pacing and ICDs → dysrhythmias.html; LBBB + Sgarbossa on the 12-lead → acs.html#ecg; HCM / ARVC → cardiomyopathy.html.
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 * Teaching values only (protocols vary); fictional patients.
 * Numbers: RR (s) = 60 ÷ HR; Bazett QTc = QT ÷ √RR; Fridericia QTc = QT ÷ ∛RR; MAP = (SBP + 2·DBP) / 3 (rounded).
 *   Bedside 1: QT 500 ms, HR 75 → RR 0.80 s, √0.80 = 0.894 → QTc 559 ms. Case: QT 480 ms, HR 76 → RR 0.789 s, √ = 0.889 → QTc 540.
 *   Quiz 1: QT 440 ms, HR 90 → RR 0.667 s, √ = 0.816 → QTc 539 ms (Fridericia ∛0.667 = 0.874 → 504 ms).
 */
(function () {
  'use strict';
  var D = {};
  var CU = window.CardioUI || {}, RH = CU.rhythm;
  function fig(id, rate, label, sec) { return RH ? RH.strip(id, { rate: rate, label: label, sec: sec || 4 }) : ''; }
  function lead(shape, label, o) { return CU.lead ? CU.lead(shape, Object.assign({ label: label, beats: 1, rr: 0.8, h: 22, cls: 'ld-sm' }, o || {})) : ''; }
  function map(v) { return Math.round((v.sbp + 2 * v.dbp) / 3); }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '13. Conduction defects' }],
    end: 'Done with conduction defects?',
    next: { pre: 'Next', label: 'Cardiovascular list', href: '../../index.html#cardiovascular' },
    endLinks: [
      { label: 'Related: Dysrhythmias (ACLS, heart blocks, pacing, ICD)', href: 'dysrhythmias.html', icon: 'ecg' },
      { label: 'Related: Acute coronary syndrome (12-lead, LBBB)', href: 'acs.html', icon: 'heart' },
      { label: 'Related: Cardiomyopathy', href: 'cardiomyopathy.html', icon: 'heart' },
      { label: 'Skill: EKG for nurses (read the strip, act fast)', href: 'ekg.html', icon: 'ecg' }
    ]
  };

  /* ---------- page shell (STANDARD) ---------- */
  D.page = {
    title: 'Conduction defects',
    lead: 'Long QT, WPW, bundle branch blocks and Brugada: find where the wiring fails, read its ECG sign, and know which drug can kill.',
    eyebrow: 'CCRN test plan · Cardiovascular 13',
    format: { type: 'standard', min: 20 },
    hero: ['#0b1d33', '#3b1f4f', '#ffa94d'],
    chips: ['QTc > 500 ms = torsades risk', 'Torsades → magnesium 2 g IV', 'Pre-excited AF: no AV-nodal blockers', 'New LBBB + chest pain → ACS'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: the wiring', sub: 'Tap a problem: where it lives, what the ECG shows.', components: ['wiring'] },
      { id: 'qt', nav: 'QT lab', title: 'QT lab: measure, correct, stack the risk', sub: 'Move the sliders, then stack risk factors.', components: ['qtlab'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Pick a patient and tap the numbered chips.', components: ['bedside'] },
      { id: 'wpw', nav: 'WPW', title: 'WPW and pre-excitation', sub: 'Which way the loop runs decides the QRS width and the drug.', components: ['wiring@circuits', 'spot'] },
      { id: 'bbb', nav: 'BBB + Brugada', title: 'Bundle branch blocks, fascicles and Brugada', sub: 'Pick a group, then tap a card.', components: ['classify'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it', sub: 'Priorities first, then the drug cards.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags. Filter, then tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions. A wrong choice is not applied: read why, retry.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    cond: 'Myocardial conduction system defects (e.g., prolonged QT interval, Wolff-Parkinson-White)',
    dys: 'Dysrhythmias',
    acs: 'Acute coronary syndrome',
    lytes: 'Fluid and electrolyte imbalances',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    co: 'Recognize early signs of decreased cardiac output',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    fe: 'Manage patient fluid and electrolyte balance',
    alarm: 'Manage device alarms based on change in patient condition',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    pace: 'temporary pacing'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['13. ' + TP.cond, '10. ' + TP.dys, '1. ' + TP.acs] },
      { label: 'Multisystem', icon: 'grid', items: ['8. ' + TP.lytes] },
      { label: 'Nursing actions (Cardiovascular · General)', icon: 'check', items: [TP.rhythm, TP.co, TP.emerg, TP.fe, TP.alarm] },
      { label: 'Recognize indications for and manage patients with/requiring: (Cardiovascular · General)', icon: 'list', items: [TP.meds, TP.pace] }
    ],
    source: 'Quoted from the CCRN Exam Handbook (Direct Care), Nov 2026: Adult CCRN Test Plan and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture: the wiring (CardioUI part 10 'wiring') ---------- */
  var ROWS = [{ key: 'see', label: 'What you see on the ECG' }, { key: 'why', label: 'Why it matters' }];
  D.wiring = {
    start: 'lqt',
    rows: ROWS,
    figLabel: 'Red dashes = the impulse.',
    note: 'Heart blocks, AF, ACLS and pacing are taught in <a href="dysrhythmias.html">dysrhythmias</a>; LBBB on the 12-lead with Sgarbossa in <a href="acs.html#ecg">acute coronary syndrome</a>.',
    tabs: [
      { id: 'norm', label: 'Normal conduction', short: 'Normal', sub: 'the baseline', sev: 'normal', tag: 'The AV node is the brake',
        figText: 'SA node, internodal paths, AV node, His, both bundles and Purkinje fire in order.',
        flow: ['atr', 'his', 'rbb', 'lbb', 'lafb', 'lpfb', 'purk'], on: ['sa', 'av'], hide: ['kent'], hit: ['sa', 'atr', 'av', 'his', 'purk'],
        strip: { rhythm: 'nsr', rate: 75, lead: 'II', marks: [{ a: 0.84, b: 1.0, label: 'PR 0.16', y: 5.6 }, { a: 1.0, b: 1.08, label: 'QRS 0.08', y: 27.5 }, { a: 1.8, b: 2.16, label: 'QT 0.36', y: 27.5 }] },
        rows: { see: 'PR <b>0.12–0.20 s</b> · QRS <b>&lt; 0.12 s</b> · QTc <b>&lt; 450 ms</b> (men) / <b>&lt; 460 ms</b> (women)', why: 'SA node → atria → <b>AV node pause</b> → His → right bundle + left anterior and posterior fascicles → Purkinje: both ventricles fire together (narrow QRS), then recharge (T wave).' } },
      { id: 'lqt', label: 'Long QT', short: 'Long QT', sub: 'slow recharge', sev: 'critical', tag: 'QT 500 ÷ √0.80 = QTc 559 ms',
        figText: 'Ventricles glow: they repolarize slowly and unevenly.',
        cap: 'Glowing ventricles = slow, uneven recharge.', slow: true, on: ['purk'], hide: ['kent'], hit: ['vent'],
        tags: [{ x: 150, y: 232, text: 'slow, uneven\nrecharge' }],
        strip: { rhythm: 'lqt', rate: 75, qt: 0.5, lead: 'II', marks: [{ a: 0.2, b: 0.7, label: 'QT 0.50 s', y: 27.5 }, { a: 0.2, b: 1.0, label: 'R-R 0.80 s', y: 5.6 }] },
        rows: { see: 'T wave ends far from the QRS: QTc <b>&gt; 470 ms</b> (men) / <b>&gt; 480 ms</b> (women); broad or notched T, U waves', why: 'Ventricles <b>recharge (repolarize) slowly</b> and unevenly: K⁺ channels blocked by drugs, low K⁺ / Mg²⁺ / Ca²⁺, slow rates, or an inherited channel defect.' },
        danger: '<b>Torsades de pointes</b>: a PVC landing on the long T (R-on-T) twists into polymorphic VT → VF. QTc &gt; 500 ms or a rise &gt; 60 ms = high risk.' },
      { id: 'wpw', label: 'Wolff-Parkinson-White (pre-excitation)', short: 'WPW', sub: 'extra wire', sev: 'severe', tag: 'Kent bundle skips the AV node',
        figText: 'An accessory pathway (Kent bundle) crosses from the left atrium to the left ventricle and pre-excites its wall.',
        cap: 'Red dashes = the impulse; purple = the accessory pathway (Kent bundle).', flow: ['atr', 'kent', 'his', 'lbb', 'rbb'], on: ['kent'], zone: ['pre'], hit: ['kent'],
        tags: [{ x: 272, y: 196, text: 'fires\nearly' }],
        strip: { rhythm: 'wpw', rate: 75, lead: 'II', marks: [{ a: 0.9, b: 1.0, label: 'PR 0.10', y: 5.6 }, { a: 1.0, b: 1.13, label: 'QRS 0.13', y: 27.5 }] },
        rows: { see: '<b>Short PR</b> (&lt; 0.12 s) + <b>delta wave</b> (slurred QRS upstroke) + <b>wide QRS</b>', why: 'An extra wire (accessory pathway, the <b>Kent bundle</b>) skips the AV-node pause and starts part of the ventricle early (pre-excitation). It can also form a loop: AVRT.' },
        danger: 'AF can race down the extra wire at 250–300/min: <b>pre-excited AF → VF</b>. AV-nodal blockers push even more impulses down it.' },
      { id: 'rbbb', label: 'Right bundle branch block', short: 'RBBB', sub: 'right late', sev: 'moderate', tag: 'V1: rsR′ "rabbit ears"',
        figText: 'The right bundle is blocked; the right ventricle is activated late, through muscle.',
        flow: ['atr', 'his', 'lbb', 'lafb', 'lpfb'], on: ['sa', 'av'], block: ['rbb'], hide: ['kent'], hit: ['rbb'],
        leads: [{ shape: 'rbbb-v1', label: 'V1', marks: [{ a: 0.2, b: 0.335, label: 'QRS 0.13' }], rr: 0.9, beats: 2 }, { shape: 'rbbb-v6', label: 'V6', rr: 0.9, beats: 2 }],
        rows: { see: 'QRS <b>≥ 0.12 s</b> · <b>rsR′ in V1–V2</b> · wide, slurred S in I and V6', why: 'The left ventricle fires on time; the right fires late, cell to cell. Often benign; a <b>new</b> one: think RV strain (PE), MI, after right heart cath or alcohol septal ablation. Known RBBB before TAVR → high risk of complete heart block afterwards.' },
        danger: '<b>RBBB + left anterior fascicular block</b> (bifascicular) leaves one fascicle: new PR prolongation, dropped beats or syncope → risk of complete heart block. Pads on.' },
      { id: 'lbbb', label: 'Left bundle branch block', short: 'LBBB', sub: 'left late', sev: 'severe', tag: 'V1: deep QS',
        figText: 'The left bundle is blocked; the left ventricle is activated late, after the right.',
        flow: ['atr', 'his', 'rbb'], on: ['sa', 'av'], block: ['lbb'], hide: ['kent'], hit: ['lbb', 'lafb', 'lpfb'],
        leads: [{ shape: 'lbbb-v1', label: 'V1', base: 12, rr: 0.9, beats: 2 }, { shape: 'lbbb-v6', label: 'V6', marks: [{ a: 0.21, b: 0.35, label: 'QRS 0.14' }], rr: 0.9, beats: 2 }],
        rows: { see: 'QRS <b>≥ 0.12 s</b> · <b>deep QS or rS in V1</b> · broad, notched R in I, aVL, V5–V6 (no septal q) · ST–T <b>opposite</b> the QRS (discordant)', why: 'The right ventricle fires first; the left (the big pump) is late and out of sync. Usually structural disease (HF, hypertension, CAD, aortic stenosis) or after TAVR. Standard STEMI criteria do not apply.' },
        danger: '<b>New LBBB with ischemic symptoms</b> may hide an acute coronary occlusion: treat as possible ACS, look for Sgarbossa (concordant) changes; the cath-lab decision is the clinician\'s.',
        link: { label: 'LBBB + Sgarbossa on the 12-lead (ACS)', href: 'acs.html#ecg' } },
      { id: 'brug', label: 'Brugada syndrome', short: 'Brugada', sub: 'sodium channel', sev: 'critical', tag: 'Coved ST ↑ in V1–V2',
        figText: 'The right ventricular outflow tract is shaded: a sodium-channel problem there, not a blocked wire.',
        flow: ['atr', 'his', 'rbb', 'lbb', 'lafb', 'lpfb'], on: ['sa', 'av'], cap: 'Red dashes = the impulse; shaded = RV outflow tract.', zone: ['rvot'], hide: ['kent'], hit: ['vent'],
        tags: [{ x: 108, y: 184, text: 'RVOT' }],
        leads: [{ shape: 'brug-v1', label: 'V1', marks: [{ a: 0.26, b: 0.48, label: 'coved ST ↑', y: 27 }], rr: 0.9, beats: 2 }, { shape: 'brug-v2', label: 'V2', rr: 0.9, beats: 2 }],
        rows: { see: '<b>Coved ST elevation ≥ 2 mm</b> sloping down into a <b>negative T</b> in V1–V2 (type 1), often with an RBBB-like look', why: 'Inherited <b>sodium-channel</b> disease (often SCN5A) in the <b>RV outflow tract</b>. The ECG may look normal until fever or a sodium-channel blocker unmasks it.' },
        danger: '<b>Polymorphic VT / VF</b>, often at rest or in sleep; triggered by <b>fever</b>, sodium-channel blockers, cocaine and heavy alcohol. Treat fever fast; ICD after arrest or arrhythmic syncope.' }
    ]
  };

  /* ---------- 2) QT lab (CardioUI part 10 'qtlab') ---------- */
  D.qtlab = {
    intro: 'Prolonged: <b>&gt; 470 ms</b> men, <b>&gt; 480 ms</b> women. Torsades risk: <b>&gt; 500 ms</b> or <b>+60 ms</b>.',
    qt: { min: 280, max: 700, step: 10, value: 440 },
    hr: { min: 40, max: 150, step: 5, value: 75, neutral: true },
    base: { min: 360, max: 520, step: 10, value: 430, neutral: true },
    sex: 'f',
    cut: { normM: 450, normF: 460, m: 470, f: 480, high: 500, delta: 60 },
    meterMax: 16,
    groups: [{ id: 'drug', label: 'Drugs' }, { id: 'lyte', label: 'Electrolytes' }, { id: 'pt', label: 'Patient' }],
    risks: [
      { id: 'halo', group: 'drug', label: 'Haloperidol', pts: 2, tip: 'IV haloperidol, especially repeated or high doses: baseline QTc and K⁺ / Mg²⁺ first; nondrug delirium care.' },
      { id: 'ond', group: 'drug', label: 'IV ondansetron', pts: 1, tip: 'Dose-related QT prolongation; ask for the lowest dose or another antiemetic when the QTc is long.' },
      { id: 'meth', group: 'drug', label: 'Methadone', pts: 2, tip: 'Higher doses prolong the QT: ECG before and during therapy.' },
      { id: 'sot', group: 'drug', label: 'Sotalol', pts: 3, tip: 'Class III antiarrhythmic: dosed by kidney function, started with QTc monitoring.' },
      { id: 'dof', group: 'drug', label: 'Dofetilide', pts: 3, tip: 'Started in hospital on continuous ECG for at least 3 days; QTc checked after each dose and the dose cut or stopped if it rises.' },
      { id: 'amio', group: 'drug', label: 'Amiodarone', pts: 1, tip: 'Lengthens the QT a lot but rarely causes torsades alone; risk rises with other QT drugs or low K⁺ / Mg²⁺.' },
      { id: 'azi', group: 'drug', label: 'Azithromycin', pts: 1, tip: 'Macrolide: adds QT risk, mostly with other risk factors.' },
      { id: 'levo', group: 'drug', label: 'Levofloxacin', pts: 1, tip: 'Fluoroquinolone: adds QT risk, mostly with other risk factors.' },
      { id: 'lowk', group: 'lyte', label: 'K⁺ < 3.5', pts: 2, tip: 'Low K⁺ slows repolarization. Replace to K⁺ ≥ 4.' },
      { id: 'lowmg', group: 'lyte', label: 'Mg²⁺ < 1.7', pts: 2, tip: 'Replace to Mg²⁺ ≥ 2; low Mg²⁺ also keeps K⁺ low.' },
      { id: 'lowca', group: 'lyte', label: 'Low Ca²⁺', pts: 1, tip: 'Hypocalcemia lengthens the ST segment (and the QT).' },
      { id: 'brady', group: 'pt', label: 'Bradycardia / pauses', pts: 2, tip: 'Slow rates and pauses lengthen the QT: pause-dependent torsades.' },
      { id: 'fem', group: 'pt', label: 'Female', sex: 'f', pts: 1, tip: 'Women have longer QTc values and about 2 of 3 drug-induced torsades cases.' },
      { id: 'old', group: 'pt', label: 'Age > 65', pts: 1, tip: 'Older age, more drugs, less kidney clearance.' },
      { id: 'hf', group: 'pt', label: 'Heart failure', pts: 2, tip: 'HF and a low EF raise the risk (and the drug count).' },
      { id: 'lqts', group: 'pt', label: 'Congenital LQTS', pts: 3, tip: 'Inherited channel defect: avoid every QT drug when possible.' },
      { id: 'cold', group: 'pt', label: 'Hypothermia', pts: 1, tip: 'Cold slows repolarization (also during temperature control after arrest).' }
    ],
    qtcPts: { border: 1, prolonged: 2, high: 4, delta: 2 },
    levels: [
      { max: 3, label: 'Low', sev: 'normal', text: 'Routine monitoring; check the QTc when a QT drug is added.' },
      { max: 7, label: 'Moderate', sev: 'moderate', text: 'Baseline and follow-up QTc; keep K⁺ ≥ 4 and Mg²⁺ ≥ 2; avoid adding another QT drug.' },
      { max: 11, label: 'High', sev: 'severe', text: 'Continuous ECG; QTc at least every 8–12 h and after dose changes; review every QT drug with the prescriber.' },
      { label: 'Very high', sev: 'critical', text: 'Hold the offending drug per protocol and notify; replace K⁺ / Mg²⁺; magnesium and pads ready.' }
    ],
    presets: [
      { label: 'Normal', vals: { qt: 400, hr: 60, base: 410, sex: 'm' }, text: 'At 60/min the R-R is 1.00 s, so QTc = QT.' },
      { label: 'Fast HR', vals: { qt: 340, hr: 120, base: 420, sex: 'm' }, text: 'At fast rates Bazett reads too long: compare Fridericia.' },
      { label: 'Slow HR', vals: { qt: 480, hr: 50, base: 440, sex: 'f' }, risks: ['brady'], text: 'At slow rates Bazett reads too short: compare Fridericia.' },
      { label: 'Bed 1', vals: { qt: 500, hr: 75, base: 450, sex: 'f' }, risks: ['halo', 'ond', 'lowk', 'lowmg', 'fem'], text: 'The bedside patient: 500 ÷ √0.80 = 559 ms, up 109 ms, plus four drug and electrolyte risks.' }
    ],
    measure: [
      'Measure in <b>lead II or V5</b> (a clear T end), from the <b>start of the QRS to the end of the T wave</b>.',
      'Use the <b>same lead</b> every time and average a few beats (more in AF).',
      'QTc at baseline, after starting or raising a QT drug, with new low K⁺ / Mg²⁺, and at least every 8–12 h while risk is high.',
      'Wide QRS (BBB, paced): the QT includes the wide QRS, so the QTc <b>overestimates</b> repolarization. Use the <b>JT interval</b> (QT − QRS) or the unit\'s wide-QRS method and trend it.'
    ],
    note: 'Cut-offs: AHA/ACCF torsades statement (2010); 450 / 460 ms (2009 ECG standards) = "borderline". The meter is a teaching aid, not a validated score.'
  };

  /* ---------- 3) bedside: monitor + hotspots (3 patients) ---------- */
  // Bed 1: QT 500 ms at HR 75 → RR 0.80 s → QTc 559 ms. BP 112/64 → MAP 80.
  // Bed 2: pre-excited AF ~250; BP 92/58 → MAP 69 (QTc not measurable).  Bed 3: 39.4 °C, HR 112, BP 108/66 → MAP 80; QTc 440.
  var V_TDP = { hr: 75, sbp: 112, dbp: 64, spo2: 95, rr: 20, temp: 37.2, pleth: 0.8, rhythm: 'tdprun', rhythmLabel: 'Sinus · R-on-T · torsades runs', lead: 'II', qtc: 559, k: 3.1, mg: 1.4 };
  var V_PAF = { hr: 250, sbp: 92, dbp: 58, spo2: 96, rr: 24, temp: 36.9, pleth: 0.35, rhythm: 'pafib', rhythmLabel: 'Irregular, wide ~250: pre-excited AF', lead: 'II', qtc: null, k: 4.1, mg: 2.0 };
  var V_BRU = { hr: 112, sbp: 108, dbp: 66, spo2: 97, rr: 22, temp: 39.4, pleth: 0.7, rhythm: 'brug', rhythmLabel: 'Sinus tach 112 · coved ST ↑', lead: 'V1', qtc: 440, k: 4.0, mg: 2.1 };
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'ICU · Bed 1–3',
    mapTarget: 65,
    teaching: 'Three emergencies, three first moves: <b>magnesium</b> for torsades, <b>no AV-nodal blocker</b> for pre-excited AF, <b>treat the fever</b> in Brugada. Wide and fast? Ask: <b>regular?</b> <b>same shape?</b> <b>long QT</b> between runs?',
    extras: [{ key: 'qtc', label: 'QTc', unit: 'ms' }, { key: 'k', label: 'K⁺', unit: 'mEq/L', dec: 1 }, { key: 'mg', label: 'Mg²⁺', unit: 'mg/dL', dec: 1 }, 'temp'],
    ranges: { hr: { lo: 50, hi: 110, critLo: 40, critHi: 150 }, qtc: { lo: 350, hi: 470, critHi: 500 }, k: { lo: 3.5, hi: 5, critLo: 3.0, critHi: 6 }, mg: { lo: 1.7, hi: 2.4, critLo: 1.2 }, temp: { lo: 36, hi: 38, critHi: 39.5 } },
    infoRows: [{ key: 'who', label: 'Patient' }, { key: 'num', label: 'Numbers' }, { key: 'clue', label: 'Clue' }, { key: 'plan', label: 'Do now' }],
    stages: [
      { id: 'tdp', label: 'Long QT with runs of torsades', short: 'Torsades', sub: 'QTc 559', sev: 'critical', tag: 'Magnesium',
        vitals: V_TDP,
        patient: { pallor: 0.4, mottle: 0, sweat: 0.4, cyan: 0, mental: 2, neck: 0, urine: 0.4, conc: 0.6, edema: 0.2, crackles: 0, rr: 20, trachea: 0 },
        info: { who: 'Woman, 54: septic, vomiting, hyperactive delirium; IV haloperidol + IV ondansetron; furosemide', num: 'HR 75, BP 112/64 (MAP ' + map(V_TDP) + '); QT 500 ms at R-R 0.80 s → QTc 559 ms (baseline 450); K⁺ 3.1, Mg²⁺ 1.4', clue: 'PVC → pause → a beat with an even longer T → a PVC on that T → twisting runs that stop on their own', plan: 'Check her (pulse?), pads on; magnesium 2 g IV; hold haloperidol + ondansetron and notify; K⁺ ≥ 4, Mg²⁺ ≥ 2; defibrillate if pulseless' } },
      { id: 'paf', label: 'WPW with pre-excited atrial fibrillation', short: 'Pre-excited AF', sub: '~250, wide', sev: 'critical', tag: 'No AV-nodal blockers',
        vitals: V_PAF,
        patient: { pallor: 0.5, mottle: 0, sweat: 0.6, cyan: 0, mental: 1, neck: 0, urine: 0.4, conc: 0.4, edema: 0, crackles: 0, rr: 24, trachea: 0 },
        info: { who: 'Man, 24: "WPW on an old ECG", never treated; palpitations and light-headed at the gym', num: 'HR ~250, irregular; BP 92/58 (MAP ' + map(V_PAF) + '); alert, no chest pain', clue: 'Irregular + wide + QRS shape changes beat to beat + very fast = pre-excited AF (not plain AF, not VT)', plan: 'Pads on; no adenosine, β-blocker, diltiazem, digoxin or IV amiodarone; procainamide per order; synchronized cardioversion if BP or mentation falls' } },
      { id: 'bru', label: 'Brugada pattern unmasked by fever, with syncope', short: 'Brugada + fever', sub: '39.4 °C', sev: 'severe', tag: 'Treat the fever',
        vitals: V_BRU,
        patient: { pallor: 0.1, mottle: 0, sweat: 0.5, cyan: 0, mental: 0, neck: 0, urine: 0.5, conc: 0.5, edema: 0, crackles: 0.1, rr: 22, trachea: 0, flush: 0.6 },
        info: { who: 'Man, 38: influenza; fainted at rest this morning; his brother died suddenly at 35', num: 'Temp 39.4 °C, HR 112, BP 108/66 (MAP ' + map(V_BRU) + '); K⁺ 4.0, Mg²⁺ 2.1; QTc 440', clue: 'V1: coved ST elevation ≥ 2 mm into a negative T (Brugada type 1), new with the fever', plan: 'Antipyretic now + cooling; continuous ECG, pads on; avoid sodium-channel blockers (e.g., procainamide); EP consult: ICD for arrhythmic syncope' } }
    ],
    hotspots: [
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: 'Rhythm strip', short: 'Strip',
        look: ['Long QT: T ends past the midpoint of the R-R; T-wave alternans; U waves', 'Torsades: twisting QRS around the baseline, often after a short–long–short sequence', 'Pre-excited AF: irregular, wide, > 200/min, QRS shape varies', 'Brugada: look at V1–V2, not lead II'],
        now: ['QTc 559; R-on-T PVCs; 4–8 s runs of torsades', 'Irregular wide-complex tachycardia, ~250, changing QRS', 'V1: coved ST ↑ 3 mm, negative T; QTc 440'] },
      { id: 'mar', x: 420, y: 52, icon: 'pill', title: 'Medication list', short: 'Meds',
        look: ['QT drugs: haloperidol, IV ondansetron, methadone, macrolides, fluoroquinolones, sotalol, dofetilide', 'Pre-excited AF: question adenosine, β-blockers, diltiazem / verapamil, digoxin, IV amiodarone', 'Brugada: avoid sodium-channel blockers (procainamide, flecainide) and cocaine'],
        now: ['Haloperidol 5 mg IV PRN (3 doses today); ondansetron 4 mg IV q6h; furosemide', 'None at home; diltiazem has been drawn up "for fast AF"', 'Acetaminophen ordered but not given yet'] },
      { id: 'labs', x: 580, y: 52, icon: 'flask', title: 'Labs', short: 'Labs',
        look: ['K⁺ (goal ≥ 4), Mg²⁺ (goal ≥ 2), Ca²⁺', 'Drug levels where used; TSH, troponin when indicated', 'Infection workup when fever unmasks Brugada'],
        now: ['K⁺ 3.1, Mg²⁺ 1.4, ionized Ca²⁺ low-normal', 'K⁺ 4.1, Mg²⁺ 2.0; troponin negative', 'K⁺ 4.0, Mg²⁺ 2.1; influenza A positive'] },
      { id: 'brain', x: 254, y: 96, ax: 216, ay: 140, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['Brief faint or "seizure" during a run = no cardiac output', 'Delirium is the clue to the QT drugs that follow', 'Confusion or falling BP during a tachycardia = unstable'],
        now: ['Agitated; "blacked out" for seconds during a run', 'Alert, anxious, palpitations', 'Alert now; flushed and febrile'] },
      { id: 'pulse', x: 236, y: 300, ax: 258, ay: 205, icon: 'pulse', title: 'Pulse', short: 'Pulse',
        look: ['Check a pulse with every wide run: no pulse = defibrillate + CPR', 'Very fast irregular rhythm: pulse deficit (apical faster than radial)', 'Weak, thready pulse + low BP = unstable'],
        now: ['Pulse present between runs; lost during long runs', 'Radial ~150, apical ~250: pulse deficit', 'Strong, regular, fast'] },
      { id: 'temp', x: 338, y: 168, ax: 268, ay: 186, icon: 'thermo', title: 'Temperature', short: 'Temp',
        look: ['Fever unmasks Brugada and triggers VF: treat it early', 'Hypothermia lengthens the QT', 'Sepsis: more drugs, more electrolyte loss'],
        now: ['37.2 °C', '36.9 °C', '39.4 °C'] }
    ]
  };

  /* ---------- 4) WPW: circuits (wiring instance) + "Block the AV node?" (spot) ---------- */
  D.circuits = {
    start: 'ortho',
    rows: [{ key: 'see', label: 'On the monitor' }, { key: 'do', label: 'Do' }],
    labels: { pick: 'Pick a rhythm', danger: 'Watch out' },
    figLabel: 'Red dashes = the impulse; purple = Kent bundle.',
    tabs: [
      { id: 'sinus', label: 'Sinus rhythm with WPW', short: 'Sinus + WPW', sub: 'at rest', sev: 'moderate', tag: 'No loop yet',
        figText: 'Sinus impulse goes down both the AV node and the Kent bundle; the LV wall is pre-excited.',
        flow: ['atr', 'kent', 'his', 'rbb', 'lbb'], on: ['sa', 'kent'], zone: ['pre'],
        strip: { rhythm: 'wpw', rate: 75, lead: 'II' },
        rows: { see: 'Short PR, delta wave, wide QRS; normal rate', do: 'Usually no acute treatment. Teach: report palpitations or fainting. Referral for catheter ablation (curative).' } },
      { id: 'ortho', label: 'Orthodromic AVRT', short: 'Orthodromic', sub: 'narrow, regular', sev: 'moderate', tag: 'Down the AV node, up the Kent',
        figText: 'The loop goes down the AV node and bundles and back up the Kent bundle to the atria.',
        flow: ['his', 'rbb', 'lbb', 'lafb', 'lpfb', 'kent'], rev: ['kent'], on: ['av', 'kent'],
        strip: { rhythm: 'svt', rate: 200, lead: 'II' },
        rows: { see: 'Regular, narrow tachycardia ~150–250/min; the delta wave disappears during the run', do: 'Vagal maneuvers → adenosine. Recurs: β-blocker or diltiazem only per EP / provider order, with caution (pre-excitation at rest). Unstable → synchronized cardioversion.' },
        danger: 'Adenosine can trigger AF in WPW: have the defibrillator ready when you push it.' },
      { id: 'anti', label: 'Antidromic AVRT', short: 'Antidromic', sub: 'wide, regular', sev: 'severe', tag: 'Down the Kent, up the AV node',
        figText: 'The loop goes down the Kent bundle through the ventricle and back up the bundles and AV node.',
        flow: ['kent', 'purk', 'his', 'rbb', 'lbb', 'lafb', 'lpfb'], rev: ['his', 'rbb', 'lbb', 'lafb', 'lpfb'], on: ['av', 'kent'], zone: ['pre'],
        strip: { rhythm: 'vtm', rate: 200, lead: 'II' },
        rows: { see: 'Regular, wide tachycardia: looks like VT', do: 'Treat as VT if in doubt: stable → procainamide per order (expert consult); unstable → synchronized cardioversion.' },
        danger: 'Wide and regular is VT until proven otherwise; do not reach for diltiazem or a β-blocker.' },
      { id: 'paf', label: 'Pre-excited atrial fibrillation', short: 'Pre-excited AF', sub: 'wide, irregular', sev: 'critical', tag: 'AF races down the Kent',
        figText: 'Chaotic atria fire hundreds of impulses; many race down the Kent bundle, which has no brake.',
        af: true, flow: ['kent'], on: ['kent'], zone: ['pre'],
        strip: { rhythm: 'pafib', rate: 250, lead: 'II' },
        rows: { see: 'Irregular, wide, very fast (often > 200–250/min); QRS shape changes beat to beat', do: 'Unstable → synchronized cardioversion. Stable → procainamide (or ibutilide). Definitive: catheter ablation.' },
        danger: 'No adenosine, β-blockers, diltiazem / verapamil, digoxin or IV amiodarone: slowing the AV node sends even more impulses down the Kent bundle → VF.' }
    ]
  };
  D.spot = {
    title: 'Block the AV node?',
    prompt: 'Is an AV-nodal blocker (adenosine, β-blocker, diltiazem, digoxin) safe here?',
    cols: 3,
    options: [
      { id: 'ok', label: 'Nodal blocker OK', icon: 'check', sev: 'normal' },
      { id: 'no', label: 'Avoid blockers', icon: 'block', sev: 'critical' },
      { id: 'shock', label: 'Cardiovert now', icon: 'zap', sev: 'severe' }
    ],
    labels: { next: 'Next patient', perfect: 'perfect: you know when the AV node is the only brake.', retry: 'right. Replay to lock it in.' },
    cases: [
      { fig: fig('svt', 210, 'Regular narrow tachycardia, 210 per minute'), clues: ['Known WPW; palpitations for 20 min', 'BP 118/76, talking, no chest pain'], answer: 'ok',
        why: 'Regular and narrow = <b>orthodromic AVRT</b>: the loop runs down the AV node, so blocking the node breaks it. Vagal maneuvers, then <b>adenosine</b> with pads on and the defibrillator ready. A β-blocker or diltiazem only per EP or provider order, with caution, because the resting ECG shows pre-excitation.' },
      { fig: fig('pafib', 240, 'Irregular wide tachycardia, about 240 per minute'), clues: ['Known WPW; QRS shape changes beat to beat', 'BP 110/70, alert; order: diltiazem 0.25 mg/kg IV'], answer: 'no',
        why: '<b>Pre-excited AF.</b> Diltiazem slows only the AV node and leaves the Kent bundle wide open: faster ventricular rate → VF. Question the order: procainamide (or ibutilide) for a stable patient.' },
      { fig: fig('pafib', 280, 'Irregular wide tachycardia, about 280 per minute'), clues: ['Delta waves on an old ECG', 'BP 72/40, confused, clammy'], answer: 'shock',
        why: 'Pre-excited AF with <b>hypotension and altered mentation</b> = unstable: <b>synchronized cardioversion</b> now (AF ≥ 200 J biphasic per device). No AV-nodal blockers.' },
      { fig: fig('afib', 140, 'Irregular narrow tachycardia, about 140 per minute'), clues: ['No WPW history; narrow QRS; old ECG: normal PR, no delta wave', 'BP 124/80, mild palpitations'], answer: 'ok',
        why: 'Ordinary AF with RVR and <b>no pre-excitation</b>: rate control with diltiazem or a β-blocker is standard (see dysrhythmias).' },
      { fig: fig('pafib', 230, 'Irregular wide tachycardia, about 230 per minute'), clues: ['Young adult, delta waves when in sinus rhythm', 'BP 112/70; order: amiodarone 150 mg IV over 10 min'], answer: 'no',
        why: '<b>IV amiodarone</b> has AV-nodal blocking effects and can speed conduction down the pathway in pre-excited AF: avoid it. Procainamide (or ibutilide), or cardioversion.' },
      { fig: fig('svt', 220, 'Regular narrow tachycardia, 220 per minute'), clues: ['Known WPW', 'BP 76/44, chest pain, pale and clammy'], answer: 'shock',
        why: 'Even a "safe" orthodromic AVRT needs electricity when it causes <b>hypotension and ischemic chest pain</b>: synchronized cardioversion (SVT: start at 100 J, per device).' }
    ]
  };

  /* ---------- 5) bundle branch blocks, fascicles, Brugada + congenital LQTS (classify) ---------- */
  var RB = [{ key: 'ecg', label: 'ECG' }, { key: 'means', label: 'What it means' }, { key: 'do', label: 'Nursing focus' }];
  var RI = [{ key: 'ecg', label: 'ECG' }, { key: 'trig', label: 'Triggers' }, { key: 'do', label: 'Treatment' }];
  D.classify = {
    label: 'Group',
    note: '<b>V1 "turn signal":</b> QRS <b>up</b> in V1 = <b>right</b> BBB; <b>down</b> = <b>left</b>. New LBBB + chest pain: <a href="acs.html#ecg">Sgarbossa (ACS)</a>; pacing: <a href="dysrhythmias.html#pacing">pacing lab</a>.',
    sets: [
      { id: 'bb', label: 'Bundle branches', sub: 'RBBB, LBBB', icon: 'ecg', compareLabel: 'Compare all', rows: RB, cols: 4, colsSm: 2,
        items: [
          { id: 'rbbb', label: 'Right bundle branch block', short: 'RBBB', sub: 'V1 up', sev: 'moderate', text: lead('rbbb-v1', 'V1') + ' QRS points <b>up</b> in V1: rsR′.',
            rows: { ecg: 'QRS ≥ 0.12 s; <b>rsR′ in V1–V2</b>; wide slurred S in I, V6', means: 'Right ventricle activated late. Can be normal; new: PE (RV strain), MI, after right heart cath, septal ablation', do: 'Compare with old ECGs; look for the cause; watch for an added fascicular block' } },
          { id: 'lbbb', label: 'Left bundle branch block', short: 'LBBB', sub: 'V1 down', sev: 'severe', text: lead('lbbb-v1', 'V1', { h: 24, base: 8 }) + ' QRS points <b>down</b> in V1: deep QS.',
            rows: { ecg: 'QRS ≥ 0.12 s; <b>QS or rS in V1</b>; broad notched R in I, aVL, V5–V6; ST–T discordant', means: 'Left ventricle activated late and out of sync; usually structural disease or after TAVR. Standard STEMI criteria unreliable', do: 'Compare with old ECGs; dyssynchrony in HF (CRT candidate); with symptoms → next card' } },
          { id: 'newl', label: 'New LBBB + ischemic chest pain', short: 'New LBBB + pain', sub: 'possible ACS', sev: 'critical', text: 'LBBB alone is <b>not</b> a STEMI equivalent, but with ischemic symptoms it may hide an acute occlusion.',
            rows: { ecg: 'LBBB not known to be old + <b>Sgarbossa</b>: concordant ST ↑ ≥ 1 mm, concordant ST ↓ ≥ 1 mm in V1–V3, or discordant ST ↑ ≥ 25% of the S depth (modified)', means: 'Concordant changes, shock or acute HF raise the chance of an acute coronary occlusion', do: 'ACS pathway: serial 12-leads, troponin; <b>notify now</b>; cath lab = <b>clinician decision</b>; watch for heart block' } },
          { id: 'alt', label: 'Alternating bundle branch block', short: 'Alternating BBB', sub: 'both bundles', sev: 'critical', text: 'RBBB on one ECG or beat, LBBB on another: both bundles are failing.',
            rows: { ecg: 'RBBB and LBBB alternate (beat to beat or tracing to tracing)', means: 'Disease of both bundles: <b>sudden complete heart block</b> is likely', do: '<b>Pads on</b>, temporary pacing ready; notify: permanent pacemaker; no new AV-nodal blockers' } }
        ] },
      { id: 'fas', label: 'Fascicles', sub: 'hemiblocks', icon: 'ecg', compareLabel: 'Compare all', rows: RB, cols: 4, colsSm: 2,
        items: [
          { id: 'lafb', label: 'Left anterior fascicular block', short: 'LAFB', sub: 'left axis', sev: 'mild', text: lead('lafb-i', 'I') + lead('lafb-avf', 'aVF') + ' I up, aVF down = <b>left axis</b>.',
            rows: { ecg: 'Left axis deviation (about −45° or more); qR in I and aVL, rS in II, III, aVF; QRS &lt; 0.12 s', means: 'Thin fascicle with one blood supply (LAD): common, often benign alone', do: 'Document; matters when it joins an RBBB' } },
          { id: 'lpfb', label: 'Left posterior fascicular block', short: 'LPFB', sub: 'right axis', sev: 'moderate', text: 'I down, aVF up = <b>right axis</b>, after other causes are excluded.',
            rows: { ecg: 'Right axis deviation; rS in I, qR in III; rule out RVH, PE and lateral MI first', means: 'Thick fascicle with two blood supplies: rare, usually extensive disease', do: 'Look for the cause; high risk with RBBB' } },
          { id: 'bif', label: 'Bifascicular block', short: 'Bifascicular', sub: 'RBBB + LAFB', sev: 'severe', text: 'Two of three fascicles are out: <b>one fascicle</b> carries every beat.',
            rows: { ecg: 'RBBB + LAFB (most common) or RBBB + LPFB', means: 'One fascicle left; risk rises with PR prolongation, Mobitz II, syncope', do: 'Continuous ECG; watch the PR and dropped beats; syncope → notify, pads available' } },
          { id: 'tri', label: '"Trifascicular" block', short: '"Trifascicular"', sub: '+ long PR', sev: 'critical', text: 'Bifascicular block + 1st-degree AV block: disease may reach the last fascicle.',
            rows: { ecg: 'Bifascicular block + PR &gt; 0.20 s (or alternating BBB)', means: 'Possible disease in all three fascicles: <b>complete heart block</b> risk', do: '<b>Pacer pads on</b> if new, with syncope, Mobitz II or CHB; temporary pacing ready' } }
        ] },
      { id: 'inh', label: 'Inherited', sub: 'Brugada, LQTS', icon: 'user', compareLabel: 'Compare all', rows: RI, cols: 4, colsSm: 2,
        items: [
          { id: 'brugada', label: 'Brugada syndrome', short: 'Brugada', sub: 'Na⁺ channel', sev: 'critical', text: lead('brug-v1', 'V1') + ' Coved ST ↑ into a negative T.',
            rows: { ecg: 'Type 1: <b>coved ST ↑ ≥ 2 mm</b> → negative T in V1–V2, spontaneous or unmasked', trig: '<b>Fever</b>, sodium-channel blockers (procainamide, flecainide, some psychotropics), cocaine, heavy alcohol, large meals; VF at rest or in sleep', do: '<b>Treat fever</b> early; avoid trigger drugs; <b>ICD</b> after arrest or arrhythmic syncope; electrical storm: isoproterenol or quinidine per EP; screen family' } },
          { id: 'lqt1', label: 'Long QT type 1', short: 'LQT1', sub: 'exertion', sev: 'severe', text: 'Most common type: events with <b>exercise</b>, especially <b>swimming</b>.',
            rows: { ecg: 'Long QTc with a broad-based T wave', trig: '<b>Exertion, swimming</b> (K⁺ channel, KCNQ1)', do: '<b>β-blocker</b> (nadolol, propranolol); avoid QT drugs; K⁺ / Mg²⁺ normal; ICD if arrest' } },
          { id: 'lqt2', label: 'Long QT type 2', short: 'LQT2', sub: 'sudden noise', sev: 'severe', text: 'Events with <b>sudden noise or startle</b>; higher risk after delivery.',
            rows: { ecg: 'Long QTc with a low, notched (bifid) T wave', trig: '<b>Alarm clock, phone, startle, emotion</b>; <b>postpartum</b> months (K⁺ channel, KCNH2)', do: '<b>β-blocker</b>; keep K⁺ normal; quiet alarms, no sudden noise; avoid QT drugs; ICD if arrest' } },
          { id: 'lqt3', label: 'Long QT type 3', short: 'LQT3', sub: 'sleep', sev: 'severe', text: 'Events at <b>rest or in sleep</b>, when the heart is slow.',
            rows: { ecg: 'Long QTc with a long flat ST and a late T wave', trig: '<b>Rest, sleep</b>, slow heart rates (Na⁺ channel, SCN5A)', do: 'β-blocker per EP (mexiletine may be added); avoid QT drugs and bradycardia; ICD if high risk' } }
        ] }
    ]
  };

  /* ---------- 6) fix it ---------- */
  D.fix = { steps: [
    { icon: 'search', title: 'Patient first', bullets: ['Wide run: <b>pulse?</b> None → CPR + <b>unsynchronized defibrillation</b>', 'Pulse but unstable: <b>synchronized</b> cardioversion (pre-excited AF, AVRT)', 'Between runs: 12-lead for QTc, delta wave, BBB, coved ST in V1–V2'],
      warn: 'Unstable torsades / polymorphic VT: no single R wave to sync to → <b>defibrillate</b>.' },
    { icon: 'syringe', title: 'Torsades', bullets: ['<b>Magnesium sulfate 2 g IV</b> over 5–15 min (push if pulseless), even if Mg²⁺ is normal', '<b>Stop QT drugs</b> and notify; replace to <b>K⁺ ≥ 4</b>, <b>Mg²⁺ ≥ 2</b>', 'Pause-dependent: raise the HR (<b>isoproterenol</b> or <b>overdrive pacing</b>) per order'],
      warn: 'Avoid amiodarone, procainamide, sotalol and ibutilide in torsades with a long QT: they lengthen it further.' },
    { icon: 'zap', title: 'WPW', bullets: ['Unstable → <b>synchronized cardioversion</b> (AF ≥ 200 J biphasic per device)', 'Stable pre-excited AF → <b>procainamide</b> (or ibutilide); <b>no</b> adenosine, β-blockers, diltiazem / verapamil, digoxin, IV amiodarone', 'Orthodromic AVRT: vagal → adenosine, defibrillator ready; cure = <b>ablation</b>'] },
    { icon: 'ecg', title: 'Blocks + inherited', bullets: ['New LBBB + ischemic symptoms → ACS pathway, Sgarbossa, notify; bifascicular + new long PR, Mobitz II or alternating BBB → <b>pads on</b>, pacing ready', 'Brugada: <b>antipyretics</b> early; avoid sodium-channel blockers, cocaine, heavy alcohol', 'Congenital LQTS: <b>β-blocker</b>, no QT drugs, no isoproterenol; arrest or arrhythmic syncope → <b>ICD</b>; screen family'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    start: 'tdp',
    groups: [{ id: 'tdp', label: 'Long QT' }, { id: 'wpw', label: 'WPW' }, { id: 'dev', label: 'Devices' }],
    items: [
      { id: 'mag', group: 'tdp', name: 'Magnesium sulfate', icon: 'syringe', tag: 'torsades: first', dose: '2 g IV over 5–15 min with a pulse; 2 g IV push in arrest',
        give: ['<b>Torsades de pointes</b>, even when Mg²⁺ is normal', 'Low Mg²⁺: replace to ≥ 2 mg/dL'],
        hold: ['Kidney failure: toxicity risk (level, reflexes)', 'Watch: hypotension, flushing, ↓ reflexes, ↓ breathing'] },
      { id: 'kcl', group: 'tdp', name: 'Potassium chloride', icon: 'syringe', tag: 'K⁺ ≥ 4', dose: 'IV by pump per protocol (peripheral usually ≤ 10 mEq/h) or oral',
        give: ['K⁺ &lt; 4 with a long QT, PVCs or torsades; replace Mg²⁺ too'],
        hold: ['Oliguria, kidney failure, K⁺ ≥ 5', '<b>Never IV push</b>: infusion pump only'] },
      { id: 'iso', group: 'tdp', name: 'Isoproterenol', icon: 'syringe', tag: 'pause-dependent', dose: 'IV infusion (e.g., 2–10 mcg/min) per order, titrated to a faster heart rate',
        give: ['<b>Pause-dependent</b> torsades when magnesium is not enough; bridge to overdrive pacing'],
        hold: ['<b>Congenital long QT</b> (adrenergic triggers: LQT1, LQT2)', 'Myocardial ischemia, tachyarrhythmias'] },
      { id: 'qtd', group: 'tdp', name: 'QT-prolonging drugs', icon: 'block', tag: 'question + hold', dose: 'Haloperidol, IV ondansetron, methadone, macrolides, fluoroquinolones, sotalol, dofetilide',
        give: ['Clear indication, baseline QTc, K⁺ ≥ 4, Mg²⁺ ≥ 2; recheck the QTc after each start or dose rise'],
        hold: ['<b>QTc &gt; 500 ms</b> or a rise &gt; 60 ms: hold per protocol and notify', 'Torsades, R-on-T PVCs, low K⁺ / Mg²⁺, bradycardia'] },
      { id: 'proc', group: 'wpw', name: 'Procainamide', icon: 'syringe', tag: 'pre-excited AF', dose: '20–50 mg/min IV until the rhythm stops, BP falls, QRS widens &gt; 50% or 17 mg/kg is given; then 1–4 mg/min',
        give: ['<b>Stable pre-excited AF</b>: slows the accessory pathway', 'Stable regular wide-complex tachycardia (antidromic AVRT, VT)', 'BP and QRS / QT every few minutes while loading'],
        hold: ['<b>Long QT</b> or torsades', '<b>Hypotension</b>, HF; QRS widens &gt; 50%', '<b>Brugada</b> (sodium-channel blocker)', 'Kidney failure (active metabolite NAPA)'] },
      { id: 'ibut', group: 'wpw', name: 'Ibutilide', icon: 'syringe', tag: 'alternative', dose: '1 mg IV over 10 min (≥ 60 kg); may repeat once',
        give: ['Pre-excited AF or flutter (alternative to procainamide)', 'Correct K⁺ and Mg²⁺ first; defibrillator at the bedside'],
        hold: ['<b>Prolongs the QT: torsades risk</b>; ECG monitoring ≥ 4 h after the dose', 'QTc already long, low K⁺ / Mg²⁺, severe LV dysfunction'] },
      { id: 'adeno', group: 'wpw', name: 'Adenosine', icon: 'syringe', tag: 'orthodromic only', dose: '6 mg rapid IV push + 20 mL flush; then 12 mg',
        give: ['<b>Orthodromic AVRT</b> (regular, narrow) after vagal maneuvers', 'Defibrillator ready: it can trigger AF in WPW'],
        hold: ['<b>Irregular wide tachycardia</b> / pre-excited AF', 'Polymorphic wide rhythm; 2nd / 3rd-degree block; severe asthma'] },
      { id: 'avn', group: 'wpw', name: 'β-blockers · diltiazem · digoxin', icon: 'pill', tag: 'AV-nodal blockers', dose: 'Rate-control drugs for ordinary AF; question them in WPW',
        give: ['Narrow AF / flutter <b>without</b> pre-excitation', 'Orthodromic AVRT after adenosine, per order (caution: pre-excitation on the resting ECG)'],
        hold: ['<b>Pre-excited AF</b>: blocking the node sends more impulses down the Kent bundle → VF', 'Hypotension; HF (diltiazem / verapamil); high-degree block'] },
      { id: 'sync', group: 'dev', name: 'Synchronized cardioversion', icon: 'zap', tag: 'unstable, pulse', dose: 'SYNC on; AF ≥ 200 J biphasic, SVT 100 J to start (device-specific); sedate if time allows',
        give: ['<b>Unstable</b> pre-excited AF or AVRT with a pulse', 'Stable but drugs failed'],
        hold: ['<b>Pulseless</b> rhythm or polymorphic VT / torsades → defibrillate instead', 'Re-press SYNC before each extra shock'] },
      { id: 'defib', group: 'dev', name: 'Defibrillation', icon: 'zap', tag: 'unsynchronized', dose: 'Biphasic 120–200 J per device (unknown: maximum); CPR at once',
        give: ['Pulseless VT / VF, including pulseless torsades', 'Unstable polymorphic VT even with a pulse (cannot sync)'],
        hold: ['Organized rhythm with a pulse that can be synced → synchronized cardioversion'] },
      { id: 'pace', group: 'dev', name: 'Overdrive / temporary pacing', icon: 'pacer', tag: 'pauses + blocks', dose: 'Transvenous pacing at a faster rate per order; transcutaneous pads as a bridge',
        give: ['Recurrent pause-dependent torsades', 'Bifascicular block with Mobitz II, CHB or alternating BBB'],
        hold: ['Check capture and sensing after every change (see the pacing lab)'] },
      { id: 'icd', group: 'dev', name: 'ICD · ablation', icon: 'zap', tag: 'long term', dose: 'ICD for survivors and high risk (Brugada, LQTS); radiofrequency ablation of the accessory pathway (WPW)',
        give: ['Brugada after arrest or arrhythmic syncope; congenital LQTS after arrest, or syncope / VT despite a β-blocker', 'WPW with pre-excited AF or AVRT: ablation is <b>curative</b>'],
        hold: ['Reversible cause (drug-induced torsades, low K⁺ / Mg²⁺): fix the cause; no ICD for that alone', 'After ablation: access site, rhythm, tamponade signs (rare)'] }
    ]
  };

  /* ---------- 7) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    start: 'qt',
    filters: [{ id: 'qt', label: 'Long QT' }, { id: 'wpw', label: 'WPW' }, { id: 'bbb', label: 'BBB + Brugada' }],
    items: [
      { group: 'qt', icon: 'ruler', label: 'QTc > 500 ms or up > 60 ms', when: 'After a new QT drug or a K⁺ / Mg²⁺ drop', sev: 'critical',
        signs: ['QTc &gt; 500 ms, or &gt; 60 ms above baseline', 'T-wave alternans, U waves'],
        do: ['Hold the drug per protocol; notify', 'K⁺ ≥ 4, Mg²⁺ ≥ 2; continuous ECG; pads nearby'] },
      { group: 'qt', icon: 'ecg', label: 'R-on-T PVCs, short–long–short', when: 'Warning before torsades', sev: 'critical',
        signs: ['PVC landing on the T wave', 'PVC → pause → longer QT → PVC'],
        do: ['Magnesium 2 g IV per order; check K⁺ / Mg²⁺', 'Pause-dependent: isoproterenol or overdrive pacing per order'] },
      { group: 'qt', icon: 'pill', label: 'New QT drug with low K⁺ / Mg²⁺', when: 'Delirium, nausea, infection orders', sev: 'severe',
        signs: ['Haloperidol, IV ondansetron, methadone, azithromycin, levofloxacin, sotalol, dofetilide', 'K⁺ &lt; 4, Mg²⁺ &lt; 2, bradycardia, HF, female, age &gt; 65'],
        do: ['Baseline QTc before the first dose; replace electrolytes', 'Question the order; ask for an alternative'] },
      { group: '*', icon: 'brain', label: 'Syncope or a "seizure"', when: 'Long QT, WPW or Brugada', sev: 'critical',
        signs: ['Brief collapse, seizure-like jerks, nighttime gasping', 'Often torsades or VF that stopped by itself'],
        do: ['Continuous ECG; 12-lead; review the monitor memory', 'Never write it off as "just a faint"'] },
      { group: 'wpw', icon: 'zap', label: 'Irregular, wide, very fast (> 200)', when: 'Pre-excited AF', sev: 'critical',
        signs: ['Irregular R-R; QRS shape varies beat to beat', 'Rate 200–300; delta wave on an old ECG'],
        do: ['Pads on; <b>no AV-nodal blockers</b>', 'Unstable → synchronized cardioversion; stable → procainamide per order'] },
      { group: 'wpw', icon: 'block', label: 'AV-nodal blocker ordered in WPW', when: '"Rate control" for wide AF', sev: 'severe',
        signs: ['Adenosine, diltiazem, metoprolol, digoxin or IV amiodarone for fast AF with delta waves'],
        do: ['Hold and question the order', 'Suggest procainamide or cardioversion per protocol'] },
      { group: 'bbb', icon: 'heart', label: 'New BBB with chest pain', when: 'Possible acute MI', sev: 'critical',
        signs: ['LBBB (or RBBB) not on old ECGs + ischemic symptoms', 'Concordant ST changes (Sgarbossa)'],
        do: ['ACS pathway: serial 12-leads, troponin; notify now', 'Cath decision: clinician; watch for heart block'] },
      { group: 'bbb', icon: 'pacer', label: 'Alternating BBB, or bifascicular + new long PR', when: 'Heading for complete heart block', sev: 'critical',
        signs: ['RBBB and LBBB alternate, or RBBB + left axis with a lengthening PR', 'Dropped beats, dizziness, syncope'],
        do: ['<b>Pacer pads on</b>; temporary pacing ready', 'Notify: permanent pacemaker; avoid new AV-nodal blockers'] },
      { group: 'bbb', icon: 'thermo', label: 'Fever in Brugada', when: 'Unmasks it; triggers VF', sev: 'critical',
        signs: ['Temp ≥ 38 °C in known Brugada (or coved ST ↑ V1–V2)', 'Palpitations, syncope, nighttime agonal breathing'],
        do: ['Antipyretic + cooling at once; continuous ECG', 'Defibrillator ready; avoid sodium-channel blockers'] }
    ]
  };

  /* ---------- 8) mini case ---------- */
  // QT 480 ms at HR 76 → RR 60/76 = 0.789 s, √0.789 = 0.889 → QTc 480 ÷ 0.889 = 540 ms (baseline 450: +90 ms).
  // Start 124/70 → MAP 88. After magnesium 120/70 → MAP 87. Pulseless run: no BP. After ROSC 108/64 → MAP 79.
  D.case = {
    title: 'Mr. T, 81: hip fracture, ICU day 3',
    intro: 'Hyperactive delirium on <b>IV haloperidol</b> PRN, <b>IV ondansetron</b> for nausea, <b>levofloxacin</b> for pneumonia, plus furosemide. <b>K⁺ 3.1</b>, <b>Mg²⁺ 1.4</b>. QT 0.48 s at HR 76 → <b>QTc 540 ms</b> (baseline 450). Alarm: R-on-T PVC, then 6 s of twisting polymorphic VT that stops.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'qtc', label: 'QTc', unit: 'ms' }],
    ranges: { qtc: { lo: 350, hi: 470, critHi: 500 } },
    start: { hr: 76, sbp: 124, dbp: 70, spo2: 94, qtc: 540 },
    steps: [
      { label: 'Patient first', cue: 'The run has stopped: sinus 76 with frequent PVCs. He is drowsy but rousable.',
        ask: 'What do you do first?',
        options: [
          { text: 'Assess him, confirm a pulse, place pads', ok: true, why: 'Treat the patient, not the monitor: responsiveness, pulse, call for help, <b>pads on</b> in case the next run does not stop. He has a pulse and a BP: torsades with a pulse that ended by itself.' },
          { text: 'IV haloperidol 2 mg to calm him for safety', why: 'Haloperidol lengthens the QT: more of the trigger. Safety first means the rhythm and the pulse.' },
          { text: 'Synchronized cardioversion at 100 J', why: 'He is back in sinus with a pulse. And polymorphic VT cannot be synchronized: if a run does not stop and he has no pulse, defibrillate (unsynchronized).' },
          { text: 'Adenosine 6 mg rapid IV push', why: 'Adenosine is for regular narrow SVT. Here it does nothing useful, and the pauses it causes can feed pause-dependent torsades.' }
        ] },
      { label: 'First drug', cue: 'Pulse present, BP 124/70. Two more short runs in 5 minutes. The provider asks what to prepare.',
        options: [
          { text: 'Magnesium sulfate 2 g IV', ok: true, why: '<b>Magnesium</b> is first-line for torsades, even when the level is normal (his is low at 1.4): 2 g IV over 5–15 min with a pulse, push if pulseless.' },
          { text: 'Procainamide 20–50 mg/min infusion', why: 'Procainamide lengthens the QT: wrong for torsades with a long QT.' },
          { text: 'Amiodarone 150 mg IV over 10 minutes', why: 'Amiodarone lengthens the QT further: avoid it in torsades with a long QT.' },
          { text: 'Diltiazem 15 mg IV over 2 minutes', why: 'Slowing the rate lengthens the pauses that set up pause-dependent torsades; diltiazem has no role here.' }
        ],
        after: { hr: 80, sbp: 120, dbp: 70 } },
      { label: 'Stop the trigger', cue: 'Magnesium is running. The MAR shows haloperidol due now, ondansetron at 10:00 and levofloxacin at 12:00.',
        options: [
          { text: 'Hold the QT drugs and notify the provider', ok: true, why: 'Haloperidol, IV ondansetron and levofloxacin all lengthen the QT; with low K⁺ and Mg²⁺ they set this up. Hold them, notify, and ask for alternatives (nondrug delirium care, another antiemetic and antibiotic with the pharmacist).' },
          { text: 'Give the haloperidol: agitation raises his risk', why: 'More haloperidol adds to the QT prolongation that triggered the torsades.' },
          { text: 'Give all three, then recheck the QTc in 24 hours', why: 'QTc 540 with torsades: waiting a day is unsafe. Hold and notify now.' },
          { text: 'Switch the ondansetron from IV to oral only', why: 'A route change does not remove the risk, and two other QT drugs remain. All three need review now.' }
        ] },
      { label: 'Fix the lytes', cue: 'The provider agrees and asks for your electrolyte plan. K⁺ 3.1, Mg²⁺ 1.4, creatinine 1.0.',
        options: [
          { text: 'IV K⁺ and Mg²⁺: K⁺ ≥ 4, Mg²⁺ ≥ 2', ok: true, why: 'Replace <b>both</b> per protocol to <b>K⁺ ≥ 4</b> and <b>Mg²⁺ ≥ 2</b>: low levels slow repolarization, and low Mg²⁺ keeps K⁺ from correcting. Kidney function is normal.' },
          { text: 'Oral potassium tomorrow if it is still low', why: 'Too slow: low K⁺ and Mg²⁺ are prolonging the QT right now.' },
          { text: 'Potassium only; magnesium will follow it', why: 'It works the other way: low Mg²⁺ keeps K⁺ low (renal wasting) and itself lengthens the QT. Replace both.' },
          { text: 'IV KCl 20 mEq push to correct it fast', why: '<b>Never IV push potassium</b>: it can stop the heart. Infuse by pump per protocol.' }
        ],
        after: { hr: 82, qtc: 510 } },
      { label: 'Pulseless run', cue: 'An hour later another run starts and does not stop. He is unresponsive with no pulse. The monitor shows torsades.',
        vitals: { hr: 250, sbp: null, dbp: null, spo2: null },
        options: [
          { text: 'Defibrillate (unsynchronized) + CPR', ok: true, why: 'Pulseless polymorphic VT = shockable arrest: <b>defibrillate</b> (unsynchronized), CPR at once, magnesium 2 g IV push, epinephrine per ACLS. He converts to sinus 84 with a pulse.' },
          { text: 'Synchronized cardioversion at 100 J', why: 'Sync needs a clear R wave: in torsades the shock may be delayed or never fire. Pulseless = defibrillate.' },
          { text: 'Procainamide 20 mg/min while CPR starts', why: 'Pulseless: electricity first. Procainamide also lengthens the QT.' },
          { text: 'Another 2 g of magnesium, then observe', why: 'Magnesium is part of it, but a pulseless patient needs defibrillation and CPR now, not observation.' }
        ],
        after: { hr: 84, sbp: 108, dbp: 64, spo2: 95, qtc: 520 } }
    ],
    summary: 'Torsades with a long QT: <b>check the pulse</b> → <b>magnesium 2 g IV</b> → <b>stop QT drugs</b> → <b>K⁺ ≥ 4, Mg²⁺ ≥ 2</b> → pulseless = <b>defibrillate</b>. Avoid amiodarone and procainamide; raise a slow rate (isoproterenol or pacing) if pause-dependent.'
  };

  /* ---------- 9) test ---------- */
  D.quiz = [
    { tag: 'QTc', plan: [TP.cond, TP.rhythm, TP.meds],
      q: 'A patient receiving IV ondansetron has a heart rate of 90/min and a measured QT interval of 0.44 s. Using Bazett\'s formula, which QTc and nursing response are correct?',
      options: ['About 440 ms: normal, no action needed', 'About 539 ms: hold the next dose and notify', 'About 359 ms: the QT interval is short', 'About 660 ms: the tracing must be artifact'], answer: 1,
      why: 'RR = 60 ÷ 90 = 0.667 s; √0.667 = 0.816; 0.44 ÷ 0.816 = 0.539 s ≈ 539 ms (Fridericia ≈ 504 ms). QTc > 500 ms = high torsades risk: hold the QT drug per protocol, notify, check K⁺ / Mg²⁺. 359 multiplies instead of dividing; 660 divides by RR instead of its square root.' },
    { tag: 'Torsades', plan: [TP.cond, TP.dys, TP.meds],
      fig: RH ? RH.strip('tdprun', { label: 'Sinus rhythm with a long QT, an R-on-T PVC and a self-terminating run of polymorphic VT' }) : '',
      q: 'A patient has repeated self-terminating runs of the rhythm shown and a pulse between runs. Magnesium is 2.2 mg/dL and potassium 4.3 mEq/L. Which order should the nurse anticipate first?',
      options: ['Procainamide infusion at 20 mg/min', 'Amiodarone 300 mg IV push', 'Synchronized cardioversion at 50 J', 'Magnesium sulfate 2 g IV'], answer: 3,
      why: 'Torsades de pointes: magnesium 2 g IV is first-line even when the level is normal; stop QT drugs and keep K⁺ ≥ 4. Procainamide and amiodarone lengthen the QT. Polymorphic VT cannot be synchronized; a pulseless run needs defibrillation.' },
    { tag: 'Pre-excited AF', plan: [TP.cond, TP.rhythm, TP.co, TP.meds],
      q: 'A 26-year-old with Wolff-Parkinson-White has an irregular wide-complex tachycardia at 240/min with changing QRS shapes. BP 110/70 mmHg; alert. Which plan should the nurse expect?',
      options: ['Adenosine 6 mg rapid IV push, then 12 mg if needed', 'IV procainamide; no AV-nodal blocking drugs', 'IV diltiazem for rate control', 'IV amiodarone, then digoxin'], answer: 1,
      why: 'Stable pre-excited AF: procainamide (or ibutilide) slows the accessory pathway. Adenosine, diltiazem, β-blockers, digoxin and IV amiodarone slow the AV node and can send more impulses down the pathway → VF. Unstable → synchronized cardioversion.' },
    { tag: 'WPW ECG', plan: [TP.cond, TP.rhythm],
      q: 'Which findings on a 12-lead ECG in sinus rhythm suggest a Wolff-Parkinson-White pattern?',
      options: ['Long PR, narrow QRS and peaked T waves', 'rsR′ in V1 with a wide S wave in V6', 'Short PR, delta wave and a wide QRS', 'Coved ST elevation in V1–V2 with negative T waves'], answer: 2,
      why: 'The accessory pathway skips the AV-node delay (short PR < 0.12 s) and starts the ventricle early (delta wave), widening the QRS. rsR′ in V1 is RBBB; coved ST elevation in V1–V2 is Brugada type 1.' },
    { tag: 'RBBB vs LBBB', plan: [TP.cond, TP.rhythm],
      q: 'A 12-lead ECG shows a QRS of 0.14 s with an rsR′ ("rabbit ears") pattern in V1 and a wide, slurred S wave in leads I and V6. How should the nurse interpret this?',
      options: ['Left anterior fascicular block', 'Right bundle branch block', 'Left bundle branch block', 'Brugada type 1 pattern'], answer: 1,
      why: 'QRS ≥ 0.12 s with the terminal R′ up in V1 ("turn signal up") = right BBB: the right ventricle fires late. LBBB has a deep QS or rS in V1 and broad notched R waves in I and V6. LAFB does not widen the QRS to 0.14 s; Brugada shows coved ST elevation.' },
    { tag: 'New LBBB', plan: [TP.cond, TP.acs, TP.emerg],
      q: 'A patient with 40 minutes of crushing chest pain has an LBBB not seen on prior ECGs and 2 mm ST elevation in V5–V6, in the same direction as the QRS. What is the nurse\'s priority?',
      options: ['Wait for the troponin result before calling', 'Document it: ST changes are expected with LBBB', 'Notify the provider now for a possible acute MI', 'Apply pads and prepare to pace for the LBBB'], answer: 2,
      why: 'Concordant ST elevation ≥ 1 mm is a Sgarbossa criterion: with ischemic symptoms it points to an acute coronary occlusion. Notify now; the cath-lab decision is the clinician\'s. Discordant ST changes are expected in LBBB, concordant ones are not. Waiting for troponin delays reperfusion.' },
    { tag: 'Brugada', plan: [TP.cond, TP.emerg, TP.meds],
      q: 'A 34-year-old with known Brugada syndrome is admitted with pneumonia; temperature 39.2 °C. Which nursing action is the priority?',
      options: ['Give the antipyretic now; continuous ECG', 'Ask for procainamide to prevent VF', 'Hold antipyretics to follow the fever curve', 'Vital signs every 4 hours; no telemetry'], answer: 0,
      why: 'Fever unmasks the Brugada pattern and triggers VF: treat it promptly (antipyretic, cooling) and keep the patient on continuous ECG with a defibrillator nearby. Procainamide is a sodium-channel blocker: it worsens Brugada.' },
    { tag: 'QT drug + low K⁺ / Mg²⁺', plan: [TP.cond, TP.fe, TP.meds],
      q: 'A patient with K⁺ 3.2 mEq/L, Mg²⁺ 1.5 mg/dL and a baseline QTc of 486 ms has a new order for IV azithromycin. What should the nurse do first?',
      options: ['Give the dose and recheck the QTc tomorrow', 'Replace K⁺ and Mg²⁺ and discuss the order', 'Infuse it more slowly to prevent torsades', 'Hold the electrolytes until the dose is in'], answer: 1,
      why: 'A QT drug on top of a prolonged QTc and low K⁺ / Mg²⁺ stacks the torsades risk. Replace to K⁺ ≥ 4 and Mg²⁺ ≥ 2 and discuss the order (an alternative antibiotic, QTc monitoring). A slower infusion does not remove the QT effect.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Drew BJ, Ackerman MJ, Funk M, et al. Prevention of torsade de pointes in hospital settings: a scientific statement from the American Heart Association and the American College of Cardiology Foundation. Circulation. 2010;121(8):1047-1060.',
      'Al-Khatib SM, Stevenson WG, Ackerman MJ, et al. 2017 AHA/ACC/HRS guideline for management of patients with ventricular arrhythmias and the prevention of sudden cardiac death: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines and the Heart Rhythm Society. Circulation. 2018;138(13):e272-e391.',
      'Page RL, Joglar JA, Caldwell MA, et al. 2015 ACC/AHA/HRS guideline for the management of adult patients with supraventricular tachycardia: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines and the Heart Rhythm Society. Circulation. 2016;133(14):e506-e574.',
      'Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS guideline for the diagnosis and management of atrial fibrillation: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(1):e1-e156.',
      'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS guideline on the evaluation and management of patients with bradycardia and cardiac conduction delay: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines and the Heart Rhythm Society. Circulation. 2019;140(8):e382-e482.',
      'Surawicz B, Childers R, Deal BJ, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part III: intraventricular conduction disturbances. Circulation. 2009;119(10):e235-e240.',
      'Rautaharju PM, Surawicz B, Gettes LS, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part IV: the ST segment, T and U waves, and the QT interval. Circulation. 2009;119(10):e241-e250.',
      'Sandau KE, Funk M, Auerbach A, et al. Update to practice standards for electrocardiographic monitoring in hospital settings: a scientific statement from the American Heart Association. Circulation. 2017;136(19):e273-e344.',
      'Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: adult basic and advanced life support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16 suppl 2):S366-S468.',
      'Perman SM, Elmer J, Maciel CB, et al. 2023 American Heart Association focused update on adult advanced cardiovascular life support: an update to the American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2024;149(5):e254-e273.',
      'American Heart Association. 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.'
    ],
    note: 'QTc cut-offs, torsades risk factors and management (magnesium, K⁺ / Mg²⁺, stopping QT drugs, pacing or isoproterenol for pause-dependent torsades) follow the AHA/ACCF torsades statement; congenital LQTS and Brugada care the 2017 ventricular arrhythmia guideline; AVRT and pre-excited AF the 2015 SVT and 2023 AF guidelines; bundle branch and fascicular blocks the 2018 bradycardia / conduction delay guideline and the 2009 ECG standards; doses and energies match the dysrhythmias lesson (2020 AHA ECC, 2023 ACLS focused update, 2025 AHA ECC). ECG drawings are schematic teaching morphologies, and the torsades-risk meter is a teaching aid, not a validated score. Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses, energies and thresholds are typical adult teaching values. Always follow provider orders, your institution\'s protocols, device instructions and product labels.'
  };

  window.SHOCK_DATA = D;
})();
