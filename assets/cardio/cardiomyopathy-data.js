/*
 * Cardiomyopathy — STANDARD-format lesson. Page data for ShockUI + CardioUI + LessonUI
 * (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js ("part 9": hearts, obstruct; classify; meds)
 * and assets/lesson/lesson.js (case, redflags)).
 * Clinical source of truth: 2024 AHA/ACC/AMSSM/HRS/PACES/SCMR hypertrophic cardiomyopathy guideline (Ommen: β-blocker first,
 * verapamil / diltiazem if not tolerated, disopyramide add-on, cardiac myosin inhibitor with echo EF monitoring, septal reduction,
 * AF → anticoagulate regardless of CHA₂DS₂-VASc, ICD risk markers, avoid vasodilators / high-dose diuretics, phenylephrine for
 * acute hypotension), 2022 AHA/ACC/HFSA heart failure guideline (Heidenreich; citation as in hf-data.js: GDMT is linked, not
 * repeated), 2023 ESC cardiomyopathy guidelines (Arbelo: phenotypes incl. ARVC), 2023 ACC expert consensus decision pathway on
 * cardiac amyloidosis (Kittleson), International Expert Consensus on Takotsubo Syndrome (Ghadri 2018, parts I and II),
 * HFA/ESC position statement on peripartum cardiomyopathy (Bauersachs 2019) and AACN Core Curriculum (Hartjes 2023).
 * Overlap is linked, not repeated: GDMT pillars, warm/cold–wet/dry and devices → heart-failure.html; Takotsubo shock and MCS →
 * ../shock/cardiogenic.html; ICD, AF and VT → dysrhythmias.html. Test-plan wording in D.exam and quiz `plan` tags is quoted
 * verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026. Teaching values only (protocols vary); fictional patients.
 * Hemodynamics: MAP = DBP + (SBP − DBP) / 3 = (SBP + 2·DBP) / 3 (rounded), CO = CI × BSA (2.0 m²), SVR = (MAP − CVP) × 80 / CO.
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
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '9. Cardiomyopathy' }],
    end: 'Done with cardiomyopathy?',
    next: { pre: 'Next', label: 'Cardiovascular list', href: '../../index.html#cardiovascular' },
    endLinks: [
      { label: 'Related: Heart failure (GDMT, devices)', href: 'heart-failure.html', icon: 'heart' },
      { label: 'Related: Dysrhythmias (AF, VT, ICD)', href: 'dysrhythmias.html', icon: 'ecg' },
      { label: 'Related: Cardiogenic shock', href: '../shock/cardiogenic.html', icon: 'heart' },
      { label: 'Related: Conduction defects (long QT, LBBB)', href: 'conduction-defects.html', icon: 'ecg' },
      { label: 'Related: Structural heart defects (AS vs HOCM murmur, valves)', href: 'structural-heart-defects.html', icon: 'heart' },
      { label: 'Related: Cardiac infection and inflammation (myocarditis)', href: 'cardiac-infection-inflammation.html', icon: 'heart' },
      { label: 'Skill: Heart assessment (S3, S4, murmurs)', href: 'heart-assessment.html', icon: 'steth' }
    ]
  };

  /* ---------- page shell (STANDARD) ---------- */
  D.page = {
    title: 'Cardiomyopathy',
    lead: 'Four sick hearts, four different plans. Name the heart first: what helps the dilated heart can crash the obstructed one.',
    eyebrow: 'CCRN test plan · Cardiovascular 9',
    format: { type: 'standard', min: 20 },
    hero: ['#0b1d33', '#4a1d2e', '#ff6b6b'],
    chips: ['Dilated: weak squeeze', 'HOCM: Valsalva → louder', 'HOCM ↓ BP: fluid + phenylephrine', 'HCM + AF: anticoagulate'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: four hearts', sub: 'Tap a heart. Watch it beat, then read the one thing to avoid.', components: ['hearts'] },
      { id: 'hocm', nav: 'HOCM lab', title: 'HOCM: murmur and obstruction lab', sub: 'Tap maneuvers, drugs and states. Predict first: louder or softer?', components: ['obstruct'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Pick a patient and tap the numbered chips.', components: ['bedside'] },
      { id: 'types', nav: 'Causes + types', title: 'Causes and special types', sub: 'Pick a group, then tap a card. "Compare all" lines them up.', components: ['classify'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: the plan depends on the heart', sub: 'Step through the priorities, then flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags in cardiomyopathy. Filter, then tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions for a young patient with HOCM after surgery. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    cm: 'Cardiomyopathy',
    hf: 'Heart failure',
    dys: 'Dysrhythmias',
    cs: 'Cardiogenic shock',
    acs: 'Acute coronary syndrome',
    struct: 'Structural heart defects (acquired and congenital, including valvular disease)',
    inf: 'Cardiac infection and inflammatory diseases',
    stroke: 'Stroke (e.g., hemorrhagic, ischemic)',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    fluid: 'Manage patient fluid and electrolyte balance',
    eval: 'Evaluate patient’s response to interventions',
    family: 'Provide patient and family-centered care',
    mcs: 'mechanical circulatory support devices',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    mCath: 'cardiac catheterization',
    pace: 'temporary pacing',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    periop: 'pre- and post-operative care'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['9. ' + TP.cm, '1. ' + TP.acs, '3. ' + TP.inf, '8. ' + TP.cs, '10. ' + TP.dys, '11. ' + TP.hf, '14. ' + TP.struct] },
      { label: 'Nursing actions (Cardiovascular · General)', icon: 'check', items: [TP.hemo, TP.early, TP.rhythm, TP.emerg, TP.fluid, TP.eval, TP.family] },
      { label: 'Recognize indications for and manage patients with/requiring: (Cardiovascular · General)', icon: 'list', items: [TP.mHemo, TP.mcs, TP.mCath, TP.pace, TP.meds, TP.periop] }
    ],
    source: 'Quoted from the CCRN Exam Handbook (Direct Care), Nov 2026. The test plan lists "9. Cardiomyopathy" without examples. Last two groups: Testable Nursing Actions (Cardiovascular, General).'
  };

  /* ---------- 1) key picture: four hearts (CardioUI part 9 'hearts') ---------- */
  // Schematic EF (1 − Vs/Vd, V ∝ L·w²): dilated ≈ 20%, HOCM ≈ 68%, restrictive ≈ 51%, Takotsubo ≈ 33%, normal outline ≈ 62%.
  D.hearts = {
    intro: 'Dashed line = a normal LV. Tap <b>Systole</b> to see who squeezes and who does not.',
    start: 'dcm',
    viewBox: '78 0 262 300',
    labels: { efNote: 'From the drawing: how much the LV cavity shrinks with each beat' },
    rows: [{ key: 'prob', label: 'Problem' }, { key: 'ef', label: 'EF' }, { key: 'cause', label: 'Key causes' }, { key: 'sign', label: 'Hallmark' }],
    note: 'Schematic, not to scale (long-axis view: atria on top, apex at the bottom; patient\'s right = your left). Heart failure therapy (GDMT, devices): <a href="heart-failure.html#fix">heart failure lesson</a>.',
    items: [
      { id: 'dcm', label: 'Dilated cardiomyopathy', short: 'Dilated', sub: 'big + weak', sev: 'severe', tag: 'Systolic problem', figText: 'big, thin-walled, round left ventricle that barely squeezes; leaky mitral valve',
        d: { wb: 54, wa: 64, L: 138, t: 6, rv: 52, lar: 34, rar: 30, amy: 40, pmx: 0.9, pmy: 30 },
        s: { wb: 50, wa: 58, L: 132, t: 7, rv: 46, lar: 32, rar: 28, amx: 0.42, amy: 14, pmx: 0.5, pmy: 14 },
        marks: { mr: true },
        tags: [{ x: 214, y: 292, text: 'Big, round, weak LV' }, { x: 314, y: 186, text: 'Thin\nwall', ax: 285, ay: 206, from: [300, 198] }],
        rows: { prob: '<b>Systolic</b>: weak squeeze (pump failure)', ef: '<b>≤ 40%</b>, often &lt; 30% (HFrEF)', cause: '<b>Ischemic</b> CM (most common cause of a big, weak LV), plus non-ischemic: genetic, alcohol, cocaine, chemo, myocarditis, peripartum, tachycardia', sign: '<b>S3</b>, JVD, crackles, low output; functional MR; VT / AF; LV thrombus' },
        avoid: '<b>Verapamil / diltiazem</b> at any time (harmful in HFrEF); starting or up-titrating a <b>β-blocker</b> while cold and wet; <b>extra fluid</b> when congested.' },
      { id: 'hcm', label: 'Hypertrophic obstructive cardiomyopathy (HOCM)', short: 'HOCM', sub: 'thick + obstructed', sev: 'critical', tag: 'Diastolic + outflow obstruction', figText: 'thick septum narrowing the outflow tract; the mitral leaflet is pulled toward the septum in systole (SAM)',
        d: { wb: 32, wa: 22, L: 106, t: 17, sep: 18, rv: 42, lar: 38, rar: 26, amh: 0.3, amx: 0.25, amy: 34, pmx: 0.9, pmy: 24 },
        s: { wb: 22, wa: 11, L: 90, t: 22, sep: 20, rv: 36, lar: 36, rar: 22, amh: 0.3, amx: -0.65, amy: 22, pmx: 0.62, pmy: 12 },
        marks: { sam: true, lvoto: true, mr: true },
        tags: [{ x: 128, y: 262, text: 'Thick\nseptum', ax: 178, ay: 160, from: [130, 250] }, { x: 300, y: 180, text: 'SAM: leaflet\npulled into\nthe outflow', ax: 220, ay: 136, from: [292, 168] }],
        rows: { prob: '<b>Diastolic</b> (thick, stiff) + <b>dynamic LV outflow obstruction</b>', ef: 'Normal or high (often &gt; 65%)', cause: 'Genetic: <b>autosomal dominant</b> sarcomere genes; screen first-degree relatives', sign: 'Harsh systolic murmur <b>louder with Valsalva or standing</b>; syncope; sudden death in young athletes' },
        avoid: 'Anything that <b>empties or whips</b> the LV: dehydration, nitrates and other vasodilators, big diuretic doses, positive inotropes, tachycardia.' },
      { id: 'rcm', label: 'Restrictive cardiomyopathy', short: 'Restrictive', sub: 'stiff + big atria', sev: 'moderate', tag: 'Diastolic problem', figText: 'normal-size, stiff, speckled ventricles with very large atria',
        d: { wb: 34, wa: 30, L: 108, t: 13, rv: 40, lar: 45, rar: 38, amy: 34 },
        s: { wb: 26, wa: 21, L: 98, t: 16, rv: 34, lar: 44, rar: 37 },
        marks: { speckle: true },
        tags: [{ x: 214, y: 290, text: 'Stiff walls, normal-size LV' }, { x: 336, y: 16, text: 'Big atria', anchor: 'end', ax: 286, ay: 56 }],
        rows: { prob: '<b>Diastolic</b>: stiff walls, poor filling', ef: 'Normal or near-normal (≥ 50%) until late', cause: '<b>Amyloid</b> (ATTR, AL), sarcoid, hemochromatosis, radiation, idiopathic', sign: 'Big atria, JVD, edema, ascites; amyloid: <b>low-voltage ECG with thick walls</b>; AF' },
        avoid: '<b>Over-diuresis</b> (preload-dependent: the BP falls), <b>verapamil / diltiazem</b> and <b>digoxin</b> in amyloid without expert input, and fast AF.' },
      { id: 'tts', label: 'Takotsubo (stress) cardiomyopathy', short: 'Takotsubo', sub: 'apical balloon', sev: 'severe', tag: 'Regional, reversible', figText: 'apex balloons and does not squeeze while the base contracts hard',
        d: { wb: 44, wa: 46, L: 126, t: 10, rv: 44, lar: 30, rar: 26 },
        s: { wb: 24, wa: 50, L: 124, t: 13, rv: 38, lar: 28, rar: 22, amx: 0.3, amy: 12, pmx: 0.42, pmy: 12 },
        marks: { balloon: true },
        tags: [{ x: 214, y: 293, text: 'Apex balloons, does not squeeze' }, { x: 300, y: 112, text: 'Base\nsqueezes\nhard', ax: 252, ay: 134, from: [272, 124] }],
        rows: { prob: '<b>Systolic</b>, regional: stunned apex, hyperkinetic base', ef: 'Often 20–40% at first; <b>recovers</b> in days to weeks', cause: 'Emotional or physical stress: <b>catecholamine surge</b>; mostly postmenopausal women', sign: 'Chest pain, ST elevation, troponin <b>modest</b> for the wall-motion problem; <b>no culprit occlusion</b> on cath' },
        avoid: '<b>Catecholamine inotropes</b> (dobutamine, epinephrine) in Takotsubo shock: they can worsen it, and with LVOT obstruction they are contraindicated. Also avoid calling it Takotsubo before a cath has ruled out ACS.' }
    ]
  };

  /* ---------- 2) HOCM murmur + obstruction lab (CardioUI part 9 'obstruct') ---------- */
  D.obstruct = {
    intro: 'The obstruction is <b>dynamic</b>: a smaller or harder-squeezing LV pulls the mitral leaflet into the outflow tract.',
    base: 40, min: 5, max: 150, unit: 'mmHg',
    cuts: [{ at: 30, label: '≥ 30 obstruction', sev: 'severe' }, { at: 50, label: '≥ 50 significant', sev: 'critical' }],
    grades: [{ min: 0, label: '1/6' }, { min: 30, label: '2/6' }, { min: 50, label: '3/6' }, { min: 85, label: '4/6' }, { min: 120, label: '5/6' }],
    items: [
      { id: 'valsalva', label: 'Valsalva', sub: 'bear down', icon: 'lungs', d: 45, pre: -1, cmp: -1, why: 'Straining cuts venous return: a <b>smaller LV</b> lets the septum and the mitral leaflet meet. Louder.' },
      { id: 'stand', label: 'Stand up', sub: 'from squatting', icon: 'user', ex: 'pos', d: 30, pre: -1, cmp: -1, why: 'Blood pools in the legs: <b>less preload</b>, smaller LV. Louder. Also why HCM syncope happens on standing or after exercise.' },
      { id: 'dry', label: 'Dehydration', sub: 'NPO, bleeding, diuretic', icon: 'drop', d: 35, pre: -1, why: '<b>Low preload</b> from fluid loss or a diuretic: more obstruction, lower BP. Fill the tank.' },
      { id: 'ntg', label: 'Nitroglycerin', sub: 'vasodilator', icon: 'pill', d: 45, pre: -1, aft: -1, why: 'Venodilation (↓ preload) plus arterial dilation (↓ afterload): <b>two hits</b>. Avoid nitrates and other vasodilators in HOCM.' },
      { id: 'tachy', label: 'Tachycardia', sub: 'fever, pain, AF', icon: 'pulse', d: 25, pre: -1, con: 1, why: 'Short diastole = <b>less filling</b>, and a harder squeeze. Treat fever and pain; slow the rate.' },
      { id: 'dobu', label: 'Dobutamine', sub: 'inotrope', icon: 'syringe', d: 50, con: 1, aft: -1, why: '<b>↑ Contractility</b> (and β₂ vasodilation): the LV slams shut around the leaflet. Inotropes worsen obstruction.' },
      { id: 'squat', label: 'Squat', sub: 'from standing', icon: 'legs', ex: 'pos', d: -25, pre: 1, aft: 1, cmp: 1, why: 'Squatting pushes blood back to the heart (↑ preload) and squeezes leg arteries (↑ afterload): <b>bigger LV</b>. Softer.' },
      { id: 'grip', label: 'Handgrip', sub: 'sustained', icon: 'hand', d: -15, aft: 1, cmp: -1, why: '<b>↑ Afterload</b> keeps more blood in the LV and holds the outflow tract open. Softer.' },
      { id: 'legs', label: 'Leg raise', sub: 'passive', icon: 'bed', ex: 'pos', d: -20, pre: 1, cmp: 1, why: 'Leg blood returns to the heart: <b>↑ preload</b>. Softer.' },
      { id: 'fluid', label: 'IV fluid bolus', sub: 'isotonic', icon: 'drop', d: -20, pre: 1, why: '<b>↑ Preload</b> fills the LV and opens the outflow tract: first move for HOCM with low BP.' },
      { id: 'phenyl', label: 'Phenylephrine', sub: 'pure α₁', icon: 'syringe', d: -30, aft: 1, why: 'Pure vasoconstrictor: <b>↑ afterload</b> without ↑ contractility or HR. The pressor of choice for HOCM hypotension.' },
      { id: 'bb', label: 'β-blocker', sub: 'esmolol, metoprolol', icon: 'heart', d: -25, con: -1, pre: 1, why: '<b>↓ Contractility and HR</b>: longer filling time, bigger LV. First-line drug for obstructive HCM.' }
    ],
    compare: { label: 'Aortic stenosis', text: 'The AS murmur follows flow: <b>softer</b> with Valsalva, standing and handgrip; <b>louder</b> with squatting and leg raise (opposite of HOCM for preload).' },
    rule: '<b>Rule:</b> a <b>smaller</b> LV (↓ preload, ↓ afterload) or a <b>harder, faster</b> squeeze (↑ contractility, ↑ HR) = more obstruction, <b>louder</b> murmur, lower BP. Fill it, squeeze the arteries, slow it down = softer.'
  };

  /* ---------- 3) bedside: monitor + hotspots (3 patients) ---------- */
  // Dilated: 90/68 → MAP 75; CVP 16, CI 1.7 (CO 3.4) → SVR (75 − 16) × 80 / 3.4 = 1388 (cold + wet).
  // HOCM:    78/48 → MAP 58; CVP 3,  CI 2.0 (CO 4.0) → SVR (58 − 3) × 80 / 4.0 = 1100 (empty LV after NTG + furosemide).
  // Takotsubo: 106/70 → MAP 82; CVP 8, CI 2.2 (CO 4.4) → SVR (82 − 8) × 80 / 4.4 = 1345.
  var V_DCM = hemo({ hr: 112, sbp: 90, dbp: 68, spo2: 89, rr: 28, temp: 36.2, pleth: 0.35, rhythm: 'sinus', rhythmLabel: 'Sinus tach 112', st: 0, lead: 'II', uo: 15, lact: 3.4, cvp: 16, pawp: 28, ci: 1.7 });
  var V_HCM = hemo({ hr: 128, sbp: 78, dbp: 48, spo2: 97, rr: 22, temp: 37.2, pleth: 0.35, rhythm: 'sinus', rhythmLabel: 'Sinus tach 128', st: 0, lead: 'II', uo: 20, lact: 2.6, cvp: 3, pawp: 7, ci: 2.0 });
  var V_TTS = hemo({ hr: 104, sbp: 106, dbp: 70, spo2: 94, rr: 22, temp: 36.9, pleth: 0.6, rhythm: 'sinus', rhythmLabel: 'Sinus tach 104 · ST ↑ V2–V5', st: 2, lead: 'V3', uo: 40, lact: 1.8, cvp: 8, pawp: 20, ci: 2.2 });
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'CICU · Bed 6',
    bagLabel: 'UO',
    mapTarget: 65,
    teaching: 'Three hearts, three opposite plans. Dilated: <b>less volume, more squeeze</b>. Obstructed: <b>more volume, less squeeze</b>. Takotsubo: <b>cath first</b>, then support.',
    pearls: [
      { icon: 'steth', text: '<b>Listen before you treat</b>: an S3 points to a weak, overfilled LV; a harsh systolic murmur that grows as the BP falls points to outflow obstruction.' }
    ],
    extras: ['uo', 'lact'],
    hemo: { title: 'PA catheter', keys: ['cvp', 'pawp', 'ci', 'svr'] },
    ranges: { cvp: { lo: 2, hi: 8 }, pawp: { lo: 6, hi: 12, critHi: 20 }, uo: { lo: 35, critLo: 20 } },
    infoRows: [{ key: 'exam', label: 'Exam' }, { key: 'num', label: 'Numbers' }, { key: 'clue', label: 'Clue' }, { key: 'plan', label: 'Do' }],
    stages: [
      { id: 'dcm', label: 'Decompensated dilated CM', short: 'Dilated', sub: 'cold + wet', sev: 'critical', tag: 'Diurese + inotrope',
        vitals: V_DCM,
        patient: { pallor: 0.5, mottle: 0.4, sweat: 0.3, cyan: 0.15, mental: 1, neck: 0.9, urine: 0.15, conc: 0.8, edema: 0.7, crackles: 0.8, rr: 28, trachea: 0 },
        info: { exam: 'Idiopathic dilated CM, EF 15%: orthopnea, S3, JVD, crackles, 3+ edema; cool, mottled knees', num: 'BP 90/68 (MAP 75), HR 112; CVP 16, PAWP 28, CI 1.7, SVR 1388', clue: 'High filling pressures + low CI + narrow pulse pressure = cold and wet', plan: 'O₂ / NIV, IV loop diuretic, inotrope (dobutamine or milrinone) per order; hold new β-blocker doses; HF team' } },
      { id: 'hocm', label: 'HOCM: low BP after nitro + diuretic', short: 'HOCM', sub: 'emptied LV', sev: 'critical', tag: 'Fluids + phenylephrine',
        vitals: V_HCM,
        patient: { pallor: 0.7, mottle: 0.1, sweat: 0.6, cyan: 0, mental: 1, neck: -0.5, urine: 0.3, conc: 0.6, edema: 0, crackles: 0, rr: 22, trachea: 0 },
        info: { exam: 'Known HCM, age 58: got SL nitroglycerin and IV furosemide for "chest pain and CHF"; fainted getting up to the commode', num: 'BP 78/48 (MAP 58), HR 128; CVP 3, PAWP 7, CI 2.0, SVR 1100', clue: 'Harsh systolic murmur at the left sternal border, louder now than on admission', plan: 'Flat, legs up; IV fluid bolus; stop nitrates and diuretics; β-blocker to slow the HR; phenylephrine if still low' } },
      { id: 'tts', label: 'Takotsubo after emotional stress', short: 'Takotsubo', sub: 'stress', sev: 'severe', tag: 'Cath first',
        vitals: V_TTS,
        patient: { pallor: 0.4, mottle: 0, sweat: 0.7, cyan: 0, mental: 1, neck: 0.2, urine: 0.45, conc: 0.5, edema: 0, crackles: 0.25, rr: 22, trachea: 0 },
        info: { exam: 'Woman, 68: crushing chest pain an hour after her husband\'s funeral; anxious, sweaty', num: 'BP 106/70 (MAP 82), HR 104; CVP 8, PAWP 20, CI 2.2, SVR 1345', clue: 'ST ↑ V2–V5; troponin modest; echo: apical ballooning, hyperkinetic base; cath: no culprit occlusion', plan: 'STEMI pathway first (cath); then supportive care; echo for LVOT obstruction and LV thrombus; QTc' } }
    ],
    hotspots: [
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin + mentation', short: 'Skin',
        look: ['Cool, mottled, slow refill = low output (cold)', 'Pale, sweaty, light-headed after standing = HOCM obstruction or arrhythmia', 'Anxious and sweaty with chest pain: treat as ACS until the cath says otherwise'],
        now: ['Cool, mottled knees; refill 4 s', 'Pale, clammy; fainted on standing', 'Sweaty, anxious, pink'] },
      { id: 'jvd', x: 196, y: 228, ax: 210, ay: 174, icon: 'user', title: 'Neck veins', short: 'JVD',
        look: ['JVD = high right-sided filling (dilated, restrictive)', 'Flat neck veins in HOCM with hypotension = the LV is empty: give volume', 'Restrictive or constrictive: JVD that rises on inspiration (Kussmaul sign)'],
        now: ['JVD to the jaw', 'Flat', 'Mildly raised'] },
      { id: 'heart', x: 236, y: 300, ax: 258, ay: 205, icon: 'steth', title: 'Heart sounds', short: 'Heart sounds',
        look: ['S3 gallop = dilated, overfilled, weak LV', 'S4 = stiff LV (HCM, restrictive)', 'Harsh crescendo–decrescendo systolic murmur at the left sternal border: louder with Valsalva or standing = HOCM', 'Holosystolic apical murmur = mitral regurgitation (dilated annulus or SAM)'],
        now: ['S3 + soft holosystolic apical murmur', 'Loud harsh systolic murmur, louder than on admission', 'S4; no murmur'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'lungs', title: 'Lungs', short: 'Lungs',
        look: ['Crackles + orthopnea = high PAWP (wet)', 'Crackles in HOCM come from stiffness and mitral leak: diuretics only gently, if at all', 'Watch SpO₂ and work of breathing'],
        now: ['Crackles halfway up; SpO₂ 89%', 'Clear', 'Fine basal crackles'] },
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: 'ECG', short: 'ECG',
        look: ['HCM: LVH voltage, deep septal Q waves, giant T inversion (apical HCM)', 'Amyloid: low voltage despite thick walls', 'Takotsubo: ST elevation, then deep T inversion and long QTc (torsades risk)', 'All types: AF, NSVT, VT'],
        now: ['Sinus tach; LBBB; PVC runs', 'Sinus tach; LVH with strain', 'ST ↑ V2–V5; QTc 486 ms'] },
      { id: 'echo', x: 420, y: 52, icon: 'heart', title: 'Echo', short: 'Echo',
        look: ['EF and chamber size: dilated vs thick vs stiff', 'HOCM: septal thickness, SAM, LVOT gradient at rest and with Valsalva', 'Takotsubo: apical ballooning, LVOT gradient, LV thrombus'],
        now: ['LV dilated, EF 15%; moderate MR', 'Septum 24 mm; SAM; LVOT gradient 96 mmHg', 'Apical ballooning, EF 35%; LVOT gradient 18 mmHg'] },
      { id: 'labs', x: 580, y: 52, icon: 'flask', title: 'Labs', short: 'Labs',
        look: ['BNP / NT-proBNP, lactate, creatinine, K⁺, Mg²⁺', 'Troponin: Takotsubo rise is modest for the wall motion', 'New cardiomyopathy: TSH, iron studies, free light chains (AL amyloid)'],
        now: ['NT-proBNP 9800; lactate 3.4; creatinine 1.9', 'Lactate 2.6; K⁺ 3.4 after the diuretic', 'Troponin modest; NT-proBNP high'] },
      { id: 'urine', x: 470, y: 330, ax: 396, ay: 330, icon: 'drop', title: 'Urine output', short: 'Urine',
        look: ['< 0.5 mL/kg/h = poor perfusion', 'Dilated, wet: goal is a brisk diuresis', 'HOCM or restrictive: a fall after diuresis = too dry'],
        now: ['15 mL/h', '20 mL/h after a 400 mL diuresis', '40 mL/h'] }
    ]
  };

  /* ---------- 4) causes + special types (CardioUI classify) ---------- */
  var RT = [{ key: 'who', label: 'Who / why' }, { key: 'clue', label: 'Clue' }, { key: 'do', label: 'Nursing focus' }];
  D.classify = {
    label: 'Group',
    note: 'GDMT and devices for a dilated, weak heart: <a href="heart-failure.html#fix">heart failure</a>. Takotsubo and myocarditis in shock, MCS: <a href="../shock/cardiogenic.html#causes">cardiogenic shock</a>. VT, AF, ICD: <a href="dysrhythmias.html">dysrhythmias</a>.',
    sets: [
      { id: 'dil', label: 'Big + weak', sub: 'causes', icon: 'heart', compareLabel: 'Compare all', rows: RT, cols: 4, colsSm: 4,
        items: [
          { id: 'isch', label: 'Ischemic', short: 'Ischemic', sub: 'CAD, old MI', sev: 'severe', text: 'Scar from MI leaves a big, weak ventricle: the most common cause of one. Guidelines call it ischemic cardiomyopathy, strictly not "DCM".',
            rows: { who: 'Prior MI, CAD, risk factors', clue: 'Q waves, regional wall-motion loss', do: 'Ischemia workup; GDMT; revascularize if viable' } },
          { id: 'gen', label: 'Genetic / idiopathic', short: 'Genetic', sub: 'familial', sev: 'moderate', text: 'Inherited variants (e.g., titin) or no cause found.',
            rows: { who: 'Young or middle-aged; family history of HF or sudden death', clue: 'Conduction disease, arrhythmias', do: 'Family history; relatives screened (ECG, echo)' } },
          { id: 'etoh', label: 'Alcohol', short: 'Alcohol', sub: 'toxic', sev: 'moderate', text: 'Long, heavy drinking is directly toxic to myocytes.',
            rows: { who: 'Heavy use for years', clue: 'AF, nutritional deficits', do: '<b>Stop drinking</b>: EF can recover; withdrawal care, thiamine' } },
          { id: 'coke', label: 'Cocaine / stimulants', short: 'Cocaine', sub: 'meth too', sev: 'severe', text: 'Catecholamine excess, vasospasm and myocyte injury.',
            rows: { who: 'Cocaine, methamphetamine', clue: 'Young patient, HTN, chest pain', do: 'Urine drug screen; avoid β-blocker in acute cocaine intoxication per provider; counsel' } },
          { id: 'chemo', label: 'Chemotherapy', short: 'Chemo', sub: 'cardiotoxic', sev: 'severe', text: '<b>Anthracyclines</b> (doxorubicin: dose-related, often permanent); <b>trastuzumab</b> (often reversible).',
            rows: { who: 'Cancer survivors: <b>anthracyclines</b> (cumulative dose), <b>trastuzumab</b>', clue: 'EF drop on serial echo', do: 'Baseline + follow-up echo; report dyspnea, edema' } },
          { id: 'myo', label: 'Myocarditis', short: 'Myocarditis', sub: 'viral, drug', sev: 'critical', text: 'Inflammation after a viral illness or an immune checkpoint inhibitor.',
            rows: { who: 'Young; recent viral illness; checkpoint inhibitor', clue: 'Chest pain, troponin ↑, arrhythmia, fast HF', do: 'Can become fulminant: watch for shock; MCS link' } },
          { id: 'tachy', label: 'Tachycardia-induced', short: 'Tachy-induced', sub: 'reversible', sev: 'moderate', text: 'Weeks of a fast rate (AF, flutter, frequent PVCs) wear the LV out.',
            rows: { who: 'Uncontrolled AF / flutter, PVC burden', clue: 'EF improves once the rate is controlled', do: 'Rate or rhythm control (cardioversion, ablation)' } },
          { id: 'meta', label: 'Thyroid + thiamine', short: 'Thyroid / B1', sub: 'metabolic', sev: 'mild', text: 'Hyper- or hypothyroidism; thiamine deficiency (wet beriberi: high-output HF).',
            rows: { who: 'Thyroid disease; alcohol use, malnutrition', clue: 'Abnormal TSH; edema with warm skin (beriberi)', do: 'Thyroid treatment; <b>thiamine</b> replacement' } }
        ] },
      { id: 'stiff', label: 'Thick or stiff', sub: 'HCM, restrictive', icon: 'heart', compareLabel: 'Compare all', rows: RT, cols: 4, colsSm: 3,
        items: [
          { id: 'hcm', label: 'Hypertrophic cardiomyopathy', short: 'HCM', sub: 'genetic', sev: 'critical', text: 'Unexplained thick LV (≥ 15 mm), most often the septum; about 2 in 3 have outflow obstruction at rest or with provocation.',
            rows: { who: '<b>Autosomal dominant</b> sarcomere genes', clue: 'Murmur louder with Valsalva; syncope; abnormal ECG', do: '<b>Screen first-degree relatives</b> (ECG, echo, genetic testing); avoid dehydration' } },
          { id: 'scd', label: 'Young athlete sudden death', short: 'Athlete SCD', sub: 'VF', sev: 'critical', text: 'HCM is a leading cause of sudden cardiac death in young people.',
            rows: { who: 'Exertional syncope, family history of SCD', clue: 'Massive LVH, NSVT, apical aneurysm, scar on MRI', do: 'Risk assessment → <b>ICD</b> if high risk; shared decision on sports' } },
          { id: 'attr', label: 'Amyloid: ATTR', short: 'ATTR amyloid', sub: 'transthyretin', sev: 'severe', text: 'Misfolded transthyretin: wild-type (older men) or hereditary.',
            rows: { who: 'Older men; carpal tunnel, spinal stenosis years earlier', clue: '<b>Low-voltage ECG with thick walls</b>; positive PYP scan <b>after AL is excluded</b> (free light chains, immunofixation)', do: 'Gentle diuresis; avoid verapamil / diltiazem; β-blockers often poorly tolerated; tafamidis per cardiology' } },
          { id: 'al', label: 'Amyloid: AL', short: 'AL amyloid', sub: 'light chain', sev: 'critical', text: 'Plasma-cell disorder: light chains deposit in the heart and kidneys.',
            rows: { who: 'Myeloma spectrum', clue: 'Free light chains, proteinuria, macroglossia', do: '<b>Urgent</b> hematology (chemotherapy); fragile BP' } },
          { id: 'sarc', label: 'Sarcoidosis', short: 'Sarcoid', sub: 'granulomas', sev: 'severe', text: 'Granulomas infiltrate the heart and conduction system.',
            rows: { who: 'Known or suspected sarcoid', clue: '<b>Heart block</b>, VT in a young adult', do: 'Pacing / ICD; steroids per provider' } },
          { id: 'hemo', label: 'Hemochromatosis', short: 'Iron', sub: 'overload', sev: 'moderate', text: 'Iron overload (genetic or from many transfusions).',
            rows: { who: 'Hereditary; chronic transfusions', clue: 'High ferritin, liver disease, diabetes, bronze skin', do: 'Phlebotomy or chelation per provider' } },
          { id: 'rad', label: 'Radiation', short: 'Radiation', sub: 'chest RT', sev: 'moderate', text: 'Chest radiation years ago scars myocardium, valves and pericardium.',
            rows: { who: 'Lymphoma, breast cancer survivors', clue: 'Valve disease, CAD and constriction too', do: 'Look for constriction (surgically treatable)' } },
          { id: 'cp', label: 'Constrictive pericarditis (not a cardiomyopathy)', short: 'Constriction', sub: 'mimic', sev: 'info', text: 'A stiff, thick <b>pericardium</b> squeezes a normal heart: looks restrictive but the muscle is fine.',
            rows: { who: 'Prior cardiac surgery, radiation, TB', clue: 'Kussmaul sign, pericardial knock, thick pericardium on CT / MRI', do: '<b>Pericardiectomy</b> can cure it: the distinction matters' } }
        ] },
      { id: 'special', label: 'Special types', sub: 'stress, pregnancy, RV', icon: 'star', compareLabel: 'Compare all', rows: RT,
        items: [
          { id: 'tts', label: 'Takotsubo (stress) cardiomyopathy', short: 'Takotsubo', sub: 'broken heart', sev: 'severe', text: 'A <b>catecholamine surge</b> stuns the apex; the base squeezes hard. Usually recovers in days to weeks.',
            rows: { who: '<b>Postmenopausal women</b>; emotional or physical stress (grief, surgery, sepsis) → <b>catecholamine surge</b>', clue: 'ST ↑, modest troponin, apical ballooning, <b>no culprit</b> on cath', do: 'Cath first; watch LVOT obstruction, shock, LV thrombus, long QTc; repeat echo' } },
          { id: 'ppcm', label: 'Peripartum cardiomyopathy', short: 'Peripartum', sub: 'late pregnancy', sev: 'critical', text: 'New HF with <b>EF &lt; 45%</b> around delivery with no other cause.',
            rows: { who: '<b>End of pregnancy or the months after delivery</b> (most in the first month postpartum); age &gt; 30, multiple pregnancies or twins, African ancestry, preeclampsia / HTN', clue: 'Dyspnea, orthopnea, edema dismissed as "normal pregnancy"', do: '<b>No ACEi / ARB / ARNI in pregnancy</b>; after delivery, enalapril or captopril if breastfeeding (no ARNI); bromocriptine per ESC with anticoagulation; LV thrombus watch' } },
          { id: 'arvc', label: 'Arrhythmogenic RV cardiomyopathy', short: 'ARVC', sub: 'RV, VT', sev: 'critical', text: 'Fibrofatty tissue replaces RV muscle: a source of <b>VT</b> and sudden death.',
            rows: { who: 'Young adults, athletes; familial', clue: 'Palpitations, syncope, VT (LBBB pattern), epsilon wave', do: 'Avoid endurance and competitive sport; <b>ICD</b> if high risk; family screening' } }
        ] }
    ]
  };

  /* ---------- 5) fix it ---------- */
  D.fix = { steps: [
    { icon: 'search', title: 'Which heart is it?', bullets: ['<b>Echo</b>: EF, wall thickness, chamber size, LVOT gradient, wall motion', 'Exam: S3 (dilated) vs harsh murmur that changes with preload (HOCM)', 'New cardiomyopathy with chest pain + ST changes: <b>cath first</b>'],
      warn: 'Dilated and obstructed hearts need opposite drugs. Confirm the type before giving vasodilators, diuretics or inotropes.' },
    { icon: 'heart', title: 'Dilated: wet and cold', bullets: ['O₂ / NIV; <b>IV loop diuretic</b>; strict I&amp;O, daily weight', 'Low output: <b>inotrope</b> (dobutamine or milrinone) per order', 'Continue home GDMT unless shock; no new negative inotropes: <a href="heart-failure.html#fix">GDMT</a>'] },
    { icon: 'drop', title: 'HOCM: low BP', bullets: ['<b>Stop</b> nitrates, diuretics and inotropes; flat, legs up', '<b>IV fluid bolus</b>; slow the HR (<b>β-blocker</b>); treat fever and pain', 'Still low: <b>phenylephrine</b> (pure α); restore sinus rhythm if AF'] },
    { icon: 'gauge', title: 'Restrictive + Takotsubo', bullets: ['Restrictive: diurese <b>gently</b>, watch BP + creatinine; amyloid therapy per cardiology', 'Takotsubo: supportive; echo for <b>LVOT obstruction</b> (cautious fluids, watch the lungs; β-blocker, phenylephrine) and LV thrombus', 'Takotsubo shock without LVOTO: MCS rather than more catecholamines: <a href="../shock/cardiogenic.html#mcs">MCS</a>'] },
    { icon: 'ecg', title: 'Rhythm, clots + sudden death', bullets: ['Telemetry; K⁺ ≥ 4, Mg²⁺ ≥ 2; QTc (Takotsubo)', '<b>HCM + AF: anticoagulate</b> regardless of CHA₂DS₂-VASc', 'ICD for high SCD risk; teach family screening (HCM, genetic DCM)'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    start: 'hocm',
    groups: [{ id: 'hocm', label: 'HOCM' }, { id: 'dcm', label: 'Dilated + low output' }, { id: 'rc', label: 'Rhythm + clots' }, { id: 'proc', label: 'Devices + procedures' }],
    items: [
      { id: 'bb', group: 'hocm', name: 'β-blocker · verapamil', icon: 'pill', tag: 'HOCM first line', dose: 'Oral metoprolol / propranolol / nadolol (IV esmolol per order); verapamil or diltiazem instead, not both',
        give: ['<b>Obstructive HCM</b>: β-blocker first; verapamil / diltiazem if a β-blocker fails or is not tolerated', 'Dilated / HFrEF: β-blocker only (carvedilol, metoprolol succinate, bisoprolol) as <b>GDMT</b> once stable'],
        hold: ['Cardiogenic shock; <b>cold and wet</b> (don\'t start or up-titrate)', 'Verapamil / diltiazem: <b>severe obstruction with hypotension</b> or dyspnea at rest; any <b>HFrEF</b> (harmful)', 'Bradycardia, AV block without a pacer; bronchospasm (β-blocker)'] },
      { id: 'diso', group: 'hocm', name: 'Disopyramide', icon: 'pill', tag: 'add-on', dose: 'Oral class IA; always with a β-blocker or CCB (it can speed AV conduction in AF)',
        give: ['Ongoing obstructive symptoms despite a β-blocker or CCB (expert centers)', 'Negative inotrope: less squeeze, less obstruction'],
        hold: ['<b>QTc</b> prolongation; other QT-prolonging drugs', 'Anticholinergic effects: <b>urinary retention</b>, glaucoma, dry mouth'] },
      { id: 'mava', group: 'hocm', name: 'Mavacamten', icon: 'pill', tag: 'cardiac myosin inhibitor', dose: 'Oral daily; dose set by scheduled <b>echo</b> (LVEF, gradient); REMS program',
        give: ['Symptomatic <b>obstructive HCM</b> despite a β-blocker or CCB', 'Lowers contractility → less obstruction, less dyspnea'],
        hold: ['<b>LVEF &lt; 50%</b>: interrupt and notify (risk of systolic HF)', 'New HF symptoms or an illness that can drop the EF (infection, arrhythmia)', 'Pregnancy: effective contraception (it can make hormonal contraceptives less effective; method per label)', 'Interacting drugs (CYP2C19 / CYP3A4) per pharmacist'] },
      { id: 'phen', group: 'hocm', name: 'Phenylephrine', icon: 'syringe', tag: 'HOCM hypotension', dose: 'IV bolus or infusion to MAP per order, with fluid',
        give: ['<b>Hypotension in HOCM</b> (or Takotsubo with LVOT obstruction) after fluids', 'Pure α₁: ↑ afterload without ↑ contractility or HR'],
        hold: ['Reflex bradycardia', 'Dilated, weak LV with low CI: afterload ↑ drops output'] },
      { id: 'loop', group: 'dcm', name: 'Loop diuretic', icon: 'syringe', tag: 'furosemide, bumetanide', dose: 'IV, ≥ the home oral dose in ADHF; titrate to urine output',
        give: ['<b>Dilated, congested</b> (wet): crackles, JVD, high PAWP', 'Restrictive: small, careful doses'],
        hold: ['HOCM: only gently, if at all (↓ preload → ↑ obstruction)', '<b>Restrictive / amyloid</b>: preload-dependent; stop when BP or creatinine worsens', 'Hypotension, hypokalemia'] },
      { id: 'vaso', group: 'dcm', name: 'Nitrates · vasodilators', icon: 'syringe', tag: 'NTG, nitroprusside', dose: 'IV NTG to symptoms + BP; nitroprusside with an arterial line',
        give: ['Dilated LV with pulmonary edema and <b>high SVR</b>, SBP adequate', 'Afterload reduction helps a weak LV'],
        hold: ['<b>HOCM</b> (↓ preload + afterload → ↑ obstruction)', 'SBP &lt; 90; PDE-5 inhibitor in the last 24–48 h', 'Restrictive: preload-dependent'] },
      { id: 'ino', group: 'dcm', name: 'Dobutamine · milrinone', icon: 'syringe', tag: 'inotropes', dose: 'Dobutamine 2.5–10, milrinone 0.125–0.75 mcg/kg/min per order',
        give: ['Dilated LV with <b>low output</b> (cold): bridge to recovery, device or transplant', 'Milrinone if on a β-blocker'],
        hold: ['<b>HOCM</b> or Takotsubo with LVOT obstruction', 'Tachyarrhythmias, VT', 'Milrinone: hypotension (vasodilator), kidney failure'] },
      { id: 'dig', group: 'rc', name: 'Digoxin', icon: 'pill', tag: 'caution', dose: 'Oral or IV; low dose; level and K⁺ guided',
        give: ['Dilated / HFrEF with persistent symptoms; AF rate control add-on'],
        hold: ['<b>Amyloid</b>: binds amyloid fibrils, toxicity at "normal" levels; use only with expert input', '<b>HOCM with obstruction</b> (positive inotrope)', 'Low K⁺, kidney failure, high level, AV block'] },
      { id: 'ac', group: 'rc', name: 'Anticoagulation', icon: 'clot', tag: 'AF · LV thrombus', dose: 'DOAC (first choice in HCM AF) or warfarin; heparin in hospital',
        give: ['<b>AF in HCM</b> (and cardiac amyloid): anticoagulate <b>regardless of CHA₂DS₂-VASc</b>', '<b>LV thrombus</b> in dilated CM or Takotsubo (usually ≥ 3 months)', 'Peripartum CM on bromocriptine: at least prophylactic dose'],
        hold: ['Active bleeding; bleeding-risk procedures per plan', 'Mechanical valve or pregnancy: warfarin / heparin rules differ'] },
      { id: 'icd', group: 'proc', name: 'ICD', icon: 'zap', tag: 'sudden death prevention', dose: 'Transvenous or subcutaneous; wearable while recovery is possible',
        give: ['Survived VF or sustained VT (secondary prevention)', 'Dilated: EF ≤ 35% despite ≥ 3 months of GDMT', 'HCM: family SCD, unexplained syncope, wall ≥ 30 mm, NSVT, apical aneurysm, EF &lt; 50%'],
        hold: ['Reversible causes (Takotsubo, early myocarditis or peripartum CM: wait, wearable)', 'Shock delivered: assess, 12-lead, report (see dysrhythmias lesson)'] },
      { id: 'srt', group: 'proc', name: 'Septal reduction', icon: 'scalpel', tag: 'myectomy · alcohol ablation', dose: '<b>Myectomy</b> or <b>alcohol septal ablation</b> (a controlled septal MI) at expert centers',
        give: ['Obstructive HCM, gradient ≥ 50 mmHg, symptoms despite drugs'],
        hold: ['After ablation: watch for <b>complete heart block</b> (temporary pacing wire; some need a pacemaker), VT, CK rise', 'After myectomy: heart block, VSD, AF'] },
      { id: 'tx', group: 'proc', name: 'LVAD · transplant', icon: 'pump', tag: 'end stage', dose: 'Advanced HF team: inotrope bridge → LVAD or transplant',
        give: ['End-stage dilated CM; selected HCM / restrictive (transplant; small stiff LVs suit LVADs poorly)', 'Devices and MCS: see the cardiogenic shock and heart failure lessons'],
        hold: ['Goals of care and candidacy first; palliative care is part of the plan'] }
    ]
  };

  /* ---------- 6) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'hcm', label: 'HCM' }, { id: 'dcm', label: 'Dilated' }, { id: 'other', label: 'Other' }],
    items: [
      { group: 'hcm', icon: 'brain', label: 'Syncope or near-syncope on exertion', when: 'HCM: sudden death risk', sev: 'critical',
        signs: ['Faints during or right after exercise, or on standing', 'Palpitations before the faint'],
        do: ['Telemetry; 12-lead; orthostatic BP', 'Report: ICD risk assessment; no strenuous activity until seen'] },
      { group: 'hcm', icon: 'gauge', label: 'Hypotension after nitro or a diuretic', when: 'HOCM: obstruction worse', sev: 'critical',
        signs: ['BP falls, HR rises; murmur <b>louder</b>', 'Light-headed, syncope'],
        do: ['Stop the drug; flat, legs up; <b>IV fluid</b>', 'β-blocker for the HR; <b>phenylephrine</b> per order; no inotropes'] },
      { group: 'hcm', icon: 'ecg', label: 'New atrial fibrillation', when: 'Stiff LV loses the atrial kick', sev: 'severe',
        signs: ['Irregular rhythm, often fast', 'Sudden dyspnea, ↓ BP (HCM, restrictive)'],
        do: ['Unstable: synchronized cardioversion', 'Rate / rhythm control; <b>anticoagulate</b> (HCM: regardless of score)'] },
      { group: 'hcm', icon: 'pacer', label: 'Heart block after alcohol septal ablation', when: 'First days after the procedure', sev: 'critical',
        signs: ['New RBBB, then dropped beats or complete heart block', 'Bradycardia, ↓ BP'],
        do: ['Keep the temporary pacing wire working (capture, sensing)', 'Continuous ECG; report; permanent pacemaker if it persists'] },
      { group: 'dcm', icon: 'zap', label: 'Sustained VT or ICD shocks', when: 'Any cardiomyopathy', sev: 'critical',
        signs: ['Wide-complex tachycardia; one or more ICD shocks', 'Pulseless: VF / pulseless VT'],
        do: ['ACLS: pulseless → shock + CPR; with pulse + unstable → synchronized', 'K⁺, Mg²⁺; amiodarone per order; interrogate the ICD'] },
      { group: 'dcm', icon: 'thermo', label: 'Low output: cold, confused, oliguric', when: 'Dilated, decompensating', sev: 'critical',
        signs: ['Cool, mottled; narrow pulse pressure; confusion', 'UO &lt; 0.5 mL/kg/h; lactate ↑; CI &lt; 2.2'],
        do: ['Notify: inotrope; shock team; MCS', 'Hold new negative inotropes; strict I&amp;O'] },
      { group: 'dcm', icon: 'brain', label: 'LV thrombus · embolic stroke', when: 'Dilated, Takotsubo, peripartum', sev: 'critical',
        signs: ['New facial droop, weakness, speech change', 'Cold, pulseless limb; flank pain (renal infarct)'],
        do: ['Stroke alert; last known well; CT', 'Echo for LV thrombus; anticoagulation per provider'] },
      { group: 'other', icon: 'preg', label: 'Dyspnea in late pregnancy or after delivery', when: 'Peripartum CM missed', sev: 'severe',
        signs: ['Orthopnea, PND, cough, edema "just from pregnancy"', 'Tachycardia, crackles, SpO₂ ↓'],
        do: ['BNP + echo: don\'t dismiss it', 'No ACEi / ARB / ARNI while pregnant; OB + cardiology'] },
      { group: 'other', icon: 'heart', label: 'Takotsubo worse on catecholamines', when: 'LVOT obstruction', sev: 'severe',
        signs: ['BP falls further with dobutamine or more norepinephrine', 'New systolic murmur'],
        do: ['Echo for an LVOT gradient', 'If obstructed: cautious fluids (watch the lungs), short-acting β-blocker, phenylephrine per order; MCS if shock (IABP can worsen LVOTO)'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  // Start 82/50 → MAP 61. After bolus 90/56 → MAP 67. After β-blocker 96/60 → MAP 72. Dips 84/52 → MAP 63.
  // After phenylephrine 104/66 → MAP 79.
  D.case = {
    title: 'Mr. B, 24: HOCM, day 1 after leg surgery',
    intro: 'Known obstructive HCM (home metoprolol, held since surgery). Tibia fixation yesterday; <b>NPO</b> since midnight, IV at 30 mL/h. Now: temp <b>38.6 °C</b>, HR <b>128</b>, BP <b>82/50</b>, chest discomfort, a loud harsh systolic murmur. Basilar crackles.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'temp', label: 'Temp', unit: '°C' }],
    ranges: { temp: { lo: 36, hi: 38, critHi: 39 } },
    start: { hr: 128, sbp: 82, dbp: 50, spo2: 95, temp: 38.6 },
    steps: [
      { label: 'Question orders', cue: 'The resident orders <b>SL nitroglycerin</b> for the chest discomfort and <b>IV furosemide</b> for the crackles.',
        ask: 'What do you do with these two orders?',
        options: [
          { text: 'Hold both and call: they worsen the obstruction', ok: true, why: 'Nitroglycerin drops preload and afterload; furosemide drops preload. In HOCM both make the LV smaller and the <b>obstruction worse</b>, and his BP is already 82/50. Question the orders and suggest volume.' },
          { text: 'Give the nitroglycerin, then the furosemide', why: 'Both shrink an already-empty, obstructed LV: the BP can collapse. The crackles come from a stiff ventricle and mitral leak, not fluid overload.' },
          { text: 'Give only the furosemide for the crackles', why: 'He has been NPO with a fever: he is <b>dry</b>. A diuretic lowers preload and makes the outflow obstruction worse.' },
          { text: 'Give both at half the ordered dose', why: 'A smaller dose of the wrong drug is still the wrong drug. In HOCM with hypotension, nitrates and diuretics are avoided.' }
        ] },
      { label: 'Fill the tank', cue: 'The resident agrees and asks what you suggest first for the BP.',
        options: [
          { text: 'IV isotonic fluid bolus', ok: true, why: '<b>Preload first</b>: a bolus fills the LV, widens the outflow tract and softens the murmur. He has been NPO and febrile.' },
          { text: 'Dobutamine infusion for the low BP', why: 'An inotrope squeezes the LV harder around the mitral leaflet: <b>more obstruction</b>, more tachycardia, lower BP.' },
          { text: 'Dopamine titrated to a MAP of 65', why: 'Dopamine adds inotropy and tachycardia: both worsen dynamic obstruction. Volume first; if a pressor is needed, a pure α-agonist.' },
          { text: 'Sit him upright with legs dangling', why: 'Upright with legs down pools blood in the legs: <b>less preload</b>, louder murmur, lower BP. Keep him flat, legs up.' }
        ],
        after: { hr: 120, sbp: 90, dbp: 56 } },
      { label: 'Slow the rate', cue: 'After 1 L: BP 90/56, HR still 120, temp 38.6 °C. Murmur a little softer.',
        options: [
          { text: 'Antipyretic + the ordered IV β-blocker', ok: true, why: 'A <b>slower HR</b> means longer filling and a bigger LV; a β-blocker also lowers contractility. Treat the fever that drives the rate. Restart his home β-blocker when he can take it.' },
          { text: 'IV digoxin to strengthen the beat', why: 'Digoxin is a positive inotrope: it worsens obstruction. Strengthening the squeeze is the opposite of what he needs.' },
          { text: 'Atropine 1 mg IV to support the BP', why: 'Atropine speeds the heart further: shorter filling, more obstruction. His problem is too fast, not too slow.' },
          { text: 'Wait: the HR will settle as the BP rises', why: 'Fever and a fast rate keep the LV small. Slowing the rate is part of the treatment, not an afterthought.' }
        ],
        after: { hr: 98, sbp: 96, dbp: 60, temp: 37.9 } },
      { label: 'Pressor choice', cue: 'An hour later: BP <b>84/52</b>, HR 102 after a second liter. The team wants a vasopressor.',
        vitals: { hr: 102, sbp: 84, dbp: 52 },
        options: [
          { text: 'Phenylephrine infusion', ok: true, why: 'Pure α₁: raises <b>afterload</b>, which keeps the LV fuller and the outflow tract open, without adding contractility or HR.' },
          { text: 'Dobutamine at a low dose', why: 'Even low-dose dobutamine raises contractility and HR (and its β₂ effect lowers afterload): all three worsen HOCM obstruction.' },
          { text: 'Milrinone to unload the heart', why: 'Milrinone is an inotrope and a vasodilator: both worsen dynamic obstruction and lower the BP.' },
          { text: 'Nitroglycerin drip for the crackles', why: 'Vasodilators lower preload and afterload: the worst choice in HOCM with hypotension.' }
        ],
        after: { hr: 92, sbp: 104, dbp: 66 } },
      { label: 'Reassess', cue: 'Phenylephrine running. BP 104/66 (MAP 79), HR 92. You listen again.',
        ask: 'Which finding tells you the obstruction is easing?',
        options: [
          { text: 'The murmur is softer', ok: true, why: 'In HOCM the murmur tracks the <b>LVOT gradient</b>: softer = less obstruction. With the BP up and HR down, keep him euvolemic, restart oral β-blocker, cardiology consult; no diuretic unless truly overloaded.' },
          { text: 'The murmur is louder', why: 'Louder means a bigger gradient and more obstruction: the wrong direction.' },
          { text: 'HR back up to 120', why: 'A faster rate shortens filling and worsens obstruction.' },
          { text: 'Urine output has fallen', why: 'Less urine suggests poor perfusion or not enough volume, not improvement.' }
        ] }
    ],
    summary: 'HOCM with low BP: <b>fill it</b> (fluid), <b>slow it</b> (β-blocker, treat fever), <b>squeeze the arteries</b> (phenylephrine). Avoid nitrates, diuretics, inotropes and tachycardia. Listen: a softer murmur = less obstruction.'
  };

  /* ---------- 8) test ---------- */
  D.quiz = [
    { tag: 'HOCM murmur', plan: [TP.cm, TP.struct],
      q: 'A patient with hypertrophic obstructive cardiomyopathy has a harsh systolic murmur at the left sternal border. Which maneuver will make this murmur LOUDER?',
      options: ['Valsalva strain', 'Squatting from a standing position', 'Sustained handgrip', 'Passive leg raise while supine'], answer: 0,
      why: 'Valsalva lowers venous return, so the LV gets smaller and the septum and mitral leaflet meet: more outflow obstruction, louder murmur. Squatting, leg raise (↑ preload) and handgrip (↑ afterload) make the LV bigger and the murmur softer. The aortic stenosis murmur behaves the opposite way with preload.' },
    { tag: 'HOCM hypotension', plan: [TP.cm, TP.hemo, TP.meds],
      q: 'After IV furosemide, a patient with obstructive HCM has BP 80/50 mmHg and HR 118/min; lungs are clear. A 1 L fluid bolus brings the BP only to 84/52 mmHg. Which vasopressor should the nurse anticipate?',
      options: ['Phenylephrine', 'Dobutamine', 'Dopamine at a high dose', 'Milrinone'], answer: 0,
      why: 'Phenylephrine is a pure α₁-agonist: it raises afterload, keeps the LV fuller and holds the outflow tract open without increasing contractility or heart rate. Dobutamine, dopamine and milrinone increase contractility (and dobutamine and milrinone also dilate), worsening dynamic obstruction.' },
    { tag: 'Dilated CM, cold + wet', plan: [TP.cm, TP.hf, TP.early, TP.mHemo],
      q: 'A patient with dilated cardiomyopathy (EF 15%) is confused with cool, mottled knees and crackles. BP 96/70 mmHg, CVP 14, PAWP 26 mmHg, CI 1.8 L/min/m², SVR 1444 dyn·s/cm⁵. Which orders should the nurse anticipate?',
      options: ['An IV loop diuretic and an inotrope such as dobutamine', 'A 1 L isotonic fluid bolus, then reassess', 'IV metoprolol to slow the heart rate', 'Phenylephrine to raise the SVR'], answer: 0,
      why: 'High filling pressures with a low cardiac index and high SVR = cold and wet. The plan is to remove volume (IV loop diuretic) and support the pump (inotrope such as dobutamine or milrinone). A bolus adds to congestion, a new β-blocker dose depresses a failing pump, and phenylephrine raises afterload on a weak LV.' },
    { tag: 'Restrictive (amyloid)', plan: [TP.cm, TP.fluid, TP.eval],
      q: 'A patient with ATTR cardiac amyloidosis is 3 L net negative after IV furosemide. He is dizzy; BP 84/56 mmHg, HR 108/min; creatinine has risen from 1.2 to 1.9 mg/dL. What is the MOST likely explanation?',
      options: ['Over-diuresis of a stiff, preload-dependent ventricle', 'Digoxin toxicity from amyloid binding', 'New outflow tract obstruction from septal hypertrophy', 'Cardiac tamponade from an amyloid pericardial effusion'], answer: 0,
      why: 'Stiff, restrictive ventricles need adequate filling pressure to maintain stroke volume. Aggressive diuresis quickly drops cardiac output, BP and kidney perfusion. Diurese gently and watch BP and creatinine. Nothing suggests digoxin, obstruction or tamponade here.' },
    { tag: 'Takotsubo', plan: [TP.cm, TP.acs, TP.mCath],
      q: 'A 70-year-old woman has chest pain and ST elevation in V2–V5 after her son\'s death. Troponin is mildly elevated. Which finding BEST supports Takotsubo syndrome rather than an anterior STEMI?',
      options: ['Apical ballooning with no culprit lesion on cath', 'ST elevation across the precordial leads V2 through V5', 'Onset within an hour of a stressful emotional event', 'A troponin level above the upper reference limit'], answer: 0,
      why: 'Takotsubo cannot be diagnosed at the bedside: an anterior STEMI looks the same. The cath shows no culprit coronary occlusion, and the ventriculogram or echo shows apical ballooning with a hyperkinetic base. Stress, ST elevation and troponin all occur in both; the troponin rise is usually modest for the size of the wall-motion problem.' },
    { tag: 'Peripartum CM', plan: [TP.cm, TP.hf, TP.meds, TP.family],
      q: 'A patient at 36 weeks of pregnancy is diagnosed with peripartum cardiomyopathy (EF 30%). Which order should the nurse question?',
      options: ['Lisinopril 5 mg daily', 'Metoprolol succinate 25 mg daily', 'Furosemide 20 mg IV', 'Hydralazine with isosorbide dinitrate'], answer: 0,
      why: 'ACE inhibitors, ARBs and ARNIs are fetotoxic and contraindicated during pregnancy; they can be started after delivery (some are compatible with breastfeeding). β-blockers, loop diuretics for congestion and hydralazine–nitrate for afterload are used in pregnancy. Bromocriptine may be added per ESC guidance, with anticoagulation.' },
    { tag: 'HCM + AF', plan: [TP.cm, TP.rhythm, TP.dys, TP.stroke],
      q: 'A 45-year-old with hypertrophic cardiomyopathy has new paroxysmal atrial fibrillation. CHA₂DS₂-VASc score is 0. What should the nurse expect?',
      options: ['Oral anticoagulation, such as a DOAC', 'No stroke prevention because the score is 0', 'Aspirin 81 mg daily instead of an anticoagulant', 'Anticoagulation only if an episode lasts longer than 48 hours'], answer: 0,
      why: 'In HCM, AF carries a high stroke risk whatever the CHA₂DS₂-VASc score, so oral anticoagulation (a DOAC first choice) is recommended regardless of the score. Aspirin is not a substitute. AF is also poorly tolerated in HCM (loss of the atrial kick in a stiff LV): restore or control the rhythm.' },
    { tag: 'Mavacamten', plan: [TP.cm, TP.meds, TP.eval],
      q: 'A patient taking mavacamten for obstructive HCM has a scheduled echocardiogram: LVEF 46% (68% before starting). He feels well. What should the nurse do?',
      options: ['Hold the next dose and notify the prescriber', 'Increase the dose because the obstruction is worse', 'Continue the drug; this drop is expected and harmless', 'Give the dose and recheck the echo in 6 months'], answer: 0,
      why: 'Mavacamten, a cardiac myosin inhibitor, lowers contractility. An LVEF below 50% means the effect has gone too far and can cause systolic heart failure: the drug is interrupted and the prescriber notified. That is why it is dosed and monitored by scheduled echocardiograms under a restricted program.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Ommen SR, Ho CY, Asif IM, et al. 2024 AHA/ACC/AMSSM/HRS/PACES/SCMR guideline for the management of hypertrophic cardiomyopathy: a report of the American Heart Association/American College of Cardiology Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(23):e1239-e1311.',
      'Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA guideline for the management of heart failure: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2022;145(18):e895-e1032. Also published in J Am Coll Cardiol. 2022;79(17):e263-e421.',
      'Arbelo E, Protonotarios A, Gimeno JR, et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J. 2023;44(37):3503-3626.',
      'Kittleson MM, Ruberg FL, Ambardekar AV, et al. 2023 ACC expert consensus decision pathway on comprehensive multidisciplinary care for the patient with cardiac amyloidosis: a report of the American College of Cardiology Solution Set Oversight Committee. J Am Coll Cardiol. 2023;81(11):1076-1126.',
      'Ghadri JR, Wittstein IS, Prasad A, et al. International expert consensus document on Takotsubo syndrome (part I): clinical characteristics, diagnostic criteria, and pathophysiology. Eur Heart J. 2018;39(22):2032-2046.',
      'Ghadri JR, Wittstein IS, Prasad A, et al. International expert consensus document on Takotsubo syndrome (part II): diagnostic workup, outcome, and management. Eur Heart J. 2018;39(22):2047-2062.',
      'Bauersachs J, König T, van der Meer P, et al. Pathophysiology, diagnosis and management of peripartum cardiomyopathy: a position statement from the Heart Failure Association of the European Society of Cardiology Study Group on peripartum cardiomyopathy. Eur J Heart Fail. 2019;21(7):827-843.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.'
    ],
    note: 'HCM drug sequence, AF anticoagulation regardless of CHA₂DS₂-VASc, cardiac myosin inhibitor EF monitoring, septal reduction thresholds and ICD risk markers follow the 2024 HCM guideline; GDMT and ADHF care the 2022 HF guideline (details in the heart failure lesson); phenotypes and ARVC the 2023 ESC cardiomyopathy guidelines; amyloid the 2023 ACC pathway; Takotsubo the international expert consensus; peripartum cardiomyopathy and bromocriptine the HFA/ESC position statement. Maneuver effects and gradient numbers in the HOCM lab are simplified teaching values. Verify against current editions, product labels (mavacamten REMS) and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses and thresholds are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
