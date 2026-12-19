/*
 * Structural heart defects (acquired and congenital, including valvular disease) — STANDARD-format lesson. Page data for
 * ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js ("part 11":
 * valves; classify, meds) and assets/lesson/lesson.js (case, redflags)).
 * Clinical source of truth: 2020 ACC/AHA valvular heart disease guideline (Otto 2021: stages and severe AS / MS / MR / AR,
 * TAVR vs SAVR by age and risk, TEER, PMBC, mechanical valve INR goals 2.5 / 3.0, no DOACs with mechanical valves or rheumatic
 * MS + AF, bridging, bioprosthetic and TAVR antithrombotics), 2018 AHA/ACC adult congenital heart disease guideline (Stout 2019)
 * and its replacement, the 2025 ACC/AHA/HRS/ISACHD/SCAI ACHD guideline (Gurvitz; online Dec 2025, Circulation 2026;153(8):e115-e251; its
 * full text was not reviewed here, so the congenital cards keep to long-standing points shared by both), AHA scientific
 * statement on prevention of viridans group streptococcal infective endocarditis (Wilson 2021: who gets dental prophylaxis,
 * amoxicillin 2 g, no clindamycin), AHA scientific statement on mechanical complications of acute MI (Damluji 2021: papillary
 * muscle rupture, VSR), 2025 ACC/AHA ACS guideline (Rao), 2022 ACC/AHA aortic disease guideline (Isselbacher: acute AR with type
 * A dissection), 2021 AHA/ASA secondary stroke prevention guideline (Kleindorfer: PFO closure) and the AACN Core Curriculum
 * (Hartjes 2023). Overlap is linked, not repeated: post-op care, epicardial pacing, mechanical-valve teaching → cardiac-surgery.html;
 * mechanical complications of MI → acs.html#complications and ../shock/cardiogenic.html; IABP / MCS → ../shock/cardiogenic.html#mcs;
 * HOCM murmur → cardiomyopathy.html#hocm; dissection → aortic.html. Test-plan wording in D.exam and quiz `plan` tags is quoted
 * verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026. Teaching values only (protocols vary); fictional patients.
 * Hemodynamics: MAP = DBP + (SBP − DBP) / 3 (rounded), CO = CI × BSA (2.0 m²), SVR = (MAP − CVP) × 80 / CO (rounded).
 */
(function () {
  'use strict';
  var D = {};
  var BSA = 2.0;
  function map(v) { return Math.round(v.dbp + (v.sbp - v.dbp) / 3); }
  function svr(v) { return Math.round((map(v) - v.cvp) * 80 / (v.ci * BSA)); }
  function hemo(v) { v.svr = svr(v); return v; }
  // PAWP tracing (teaching drawing): a and v waves; giant = acute MR (v ≈ 50 mmHg over a mean of ≈ 30)
  function pawp(giant) {
    var pts = [], i, x, y, base = 58, sc = giant ? 1.6 : 0.9;
    for (i = 0; i <= 260; i += 2) {
      var ph = (i % 100) / 100;
      var a = Math.exp(-Math.pow((ph - 0.12) / 0.05, 2)) * 12, v = Math.exp(-Math.pow((ph - 0.55) / (giant ? 0.09 : 0.06), 2)) * (giant ? 34 : 11);
      x = 20 + i; y = base - (a + v) * sc * 0.9; pts.push((i ? 'L' : 'M') + x + ' ' + y.toFixed(1));
    }
    return '<svg viewBox="0 0 300 74" role="img" aria-label="' + (giant ? 'PAWP tracing with giant v waves, much taller than the a waves' : 'Normal PAWP tracing') + '" style="width:100%;max-width:340px;display:block;margin:6px 0;background:#0b2545;border-radius:10px">' +
      '<path d="M20 58H290" stroke="#33507a" stroke-width="1"/><path d="' + pts.join('') + '" fill="none" stroke="#ffd43b" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<text x="' + (20 + 12) + '" y="' + (giant ? 30 : 40) + '" fill="#9fb8d8" font-size="10" font-weight="700" text-anchor="middle">a</text>' +
      '<text x="' + (20 + 55) + '" y="' + (giant ? 8 : 36) + '" fill="#ff8787" font-size="11" font-weight="800" text-anchor="middle">' + (giant ? 'giant v' : 'v') + '</text>' +
      '<text x="290" y="70" fill="#9fb8d8" font-size="9" text-anchor="end">PAWP' + (giant ? ': mean 30, v waves to 52 mmHg' : '') + '</text></svg>';
  }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '14. Structural heart defects' }],
    end: 'Done with structural heart defects?',
    next: { pre: 'Next', label: 'Cardiovascular list', href: '../../index.html#cardiovascular' },
    endLinks: [
      { label: 'Related: Cardiac surgery (valve surgery, mechanical valves)', href: 'cardiac-surgery.html', icon: 'heart' },
      { label: 'Related: Acute coronary syndrome (papillary muscle rupture, VSR)', href: 'acs.html#complications', icon: 'heart' },
      { label: 'Related: Cardiomyopathy (HOCM murmur vs AS)', href: 'cardiomyopathy.html#hocm', icon: 'heart' },
      { label: 'Related: Heart failure', href: 'heart-failure.html', icon: 'heart' },
      { label: 'Related: Cardiogenic shock (IABP, MCS)', href: '../shock/cardiogenic.html#mcs', icon: 'pump' },
      { label: 'Related: Cardiac infection and inflammation (endocarditis)', href: 'cardiac-infection-inflammation.html', icon: 'heart' },
      { label: 'Skill: Heart assessment (hear the murmurs, S3, S4, clicks, snaps)', href: 'heart-assessment.html', icon: 'steth' }
    ]
  };

  /* ---------- page shell (STANDARD) ---------- */
  D.page = {
    title: 'Structural heart defects',
    lead: 'Valves that will not open, valves that leak, and holes that should have closed. Hear it, picture the flow, then match the drug to the lesion.',
    eyebrow: 'CCRN test plan · Cardiovascular 14',
    format: { type: 'standard', min: 20 },
    hero: ['#0b1d33', '#3d2a14', '#ffa94d'],
    chips: ['AS: no nitro, keep it full + slow', 'Acute MR / AR: surgical emergency', 'AR: no IABP', 'Mechanical valve: warfarin, no DOAC'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: four valves, five murmurs', sub: 'Tap a valve problem. Watch the flow, follow the playhead on the murmur strip, then try a maneuver.', components: ['valves'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Pick a patient and tap the numbered chips.', components: ['bedside'] },
      { id: 'goals', nav: 'Acute vs chronic', title: 'Goals and acute vs chronic', sub: 'Stenosis and regurgitation need opposite settings. The same leak is a different disease when it appears overnight.', components: ['classify'] },
      { id: 'repair', nav: 'Valve procedures', title: 'Fixing the valve: TAVR, TEER, surgery, anticoagulation', sub: 'Pick a group, then tap a card. "Compare all" lines them up.', components: ['repair'] },
      { id: 'congenital', nav: 'Congenital', title: 'Congenital defects in adults', sub: 'Holes, narrowings and repaired hearts that grow up.', components: ['classify@congenital'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: match the plan to the lesion', sub: 'Step through the priorities, then flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags. Filter, then tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions for a patient 3 days after an MI. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    struct: 'Structural heart defects (acquired and congenital, including valvular disease)',
    acs: 'Acute coronary syndrome',
    aortic: 'Aortic aneurysm, dissection, rupture (i.e. thoracic, abdominal)',
    inf: 'Cardiac infection and inflammatory diseases',
    csurg: 'Cardiac surgery',
    cs: 'Cardiogenic shock',
    hf: 'Heart failure',
    dys: 'Dysrhythmias',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    eval: 'Evaluate patient’s response to interventions',
    family: 'Provide patient and family-centered care',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    mcs: 'mechanical circulatory support devices',
    endo: 'endovascular procedures',
    mCath: 'cardiac catheterization',
    pace: 'temporary pacing',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    periop: 'pre- and post-operative care'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['14. ' + TP.struct, '1. ' + TP.acs, '2. ' + TP.aortic, '3. ' + TP.inf, '4. ' + TP.csurg, '8. ' + TP.cs, '11. ' + TP.hf] },
      { label: 'Nursing actions (Cardiovascular · General)', icon: 'check', items: [TP.hemo, TP.early, TP.rhythm, TP.emerg, TP.eval, TP.family] },
      { label: 'Recognize indications for and manage patients with/requiring: (Cardiovascular · General)', icon: 'list', items: [TP.mHemo, TP.mcs, TP.endo, TP.mCath, TP.pace, TP.meds, TP.periop] }
    ],
    source: 'Quoted from the CCRN Exam Handbook (Direct Care), Nov 2026. The test plan lists "14. Structural heart defects (acquired and congenital, including valvular disease)" without further examples. Last two groups: Testable Nursing Actions (Cardiovascular, General).'
  };

  /* ---------- 1) key picture: four valves (CardioUI part 11 'valves') ---------- */
  var LEFT = { valsalva: -1, squat: 1, insp: 0 };
  D.valves = {
    intro: '<b>Stenosis</b> = the valve will not open: the chamber behind it pushes harder (<b>pressure</b> overload, thick wall). <b>Regurgitation</b> = it will not close: blood sloshes back (<b>volume</b> overload, big chamber).',
    start: 'as',
    rows: [{ key: 'prob', label: 'Flow problem' }, { key: 'who', label: 'Which chamber suffers' }, { key: 'cause', label: 'Common causes' }, { key: 'sign', label: 'Hallmark signs' }],
    labels: { sysNow: 'Systole: ventricles squeeze', diaNow: 'Diastole: ventricles fill' },
    note: 'Schematic, not to scale (front view: patient\'s right = your left). Tap a valve in the drawing or a dot on the chest. HOCM murmur lab: <a href="cardiomyopathy.html#hocm">cardiomyopathy</a>.',
    maneuvers: [
      { id: 'valsalva', label: 'Valsalva / stand', sub: '↓ preload', icon: 'lungs', text: 'Straining or standing cuts venous return: less blood crosses every valve, so <b>most murmurs soften</b>. Exceptions that get louder: <b>HOCM</b> and mitral valve prolapse.' },
      { id: 'squat', label: 'Squat / leg raise', sub: '↑ preload', icon: 'legs', text: 'More venous return (and, with squatting, more afterload): <b>most murmurs get louder</b>. HOCM and mitral valve prolapse get softer.' },
      { id: 'grip', label: 'Handgrip', sub: '↑ afterload', icon: 'hand', text: 'Sustained handgrip raises SVR: <b>regurgitant</b> murmurs (MR, AR, VSD) get louder; AS and HOCM get softer.' },
      { id: 'insp', label: 'Inspiration', sub: '↑ right-heart filling', icon: 'lungs', text: 'Breathing in pulls more blood into the right heart: <b>right-sided</b> murmurs (TR) get louder (Carvallo sign). Left-sided murmurs are louder on expiration.' }
    ],
    items: [
      { id: 'norm', label: 'Normal valves', short: 'Normal', sub: 'one-way doors', sev: 'normal', tag: 'Baseline', figText: 'four thin valves; mitral and tricuspid open in diastole, aortic and pulmonic open in systole',
        murmur: { shape: 'none', text: '<b>S1</b> = mitral + tricuspid close (start of systole). <b>S2</b> = aortic + pulmonic close (start of diastole). No murmur.' },
        listen: { at: [], pos: 'Dots: <b>A</b>ortic, <b>P</b>ulmonic, <b>E</b>rb point, <b>T</b>ricuspid, <b>M</b>itral (apex). Tap one.' },
        rows: { prob: 'None: AV valves open in <b>diastole</b>, semilunar valves in <b>systole</b>', who: 'Stenosis → thick wall (pressure). Regurgitation → big chamber (volume)', cause: '—', sign: 'Systolic murmur sits between S1 and S2 (AS, MR, TR, VSD); diastolic after S2 (AR, MS). <b>Diastolic murmurs are always abnormal.</b>' },
        key: 'Name a murmur by <b>timing</b>, <b>where it is loudest</b>, <b>where it radiates</b> and <b>what changes it</b>.' },
      { id: 'as', label: 'Aortic stenosis', short: 'AS', sub: 'stiff, narrow', sev: 'critical', tag: 'Systolic murmur', load: 'pressure', valve: 'ao', kind: 'sten',
        figText: 'thick, calcified aortic valve opens only a little; turbulent jet into the aorta; thick left ventricular wall',
        g: { lvw: 2.0, ao: 1.12 }, hot: ['lv'],
        tags: [{ x: 300, y: 300, text: 'Thick LV wall', anchor: 'end' }, { x: 250, y: 62, text: 'Stiff, narrow\nvalve', ax: 202, ay: 140, from: [236, 74] }],
        murmur: { shape: 'ejection', peak: 0.21, s2: 0.55, text: '<b>Systolic</b> crescendo–decrescendo (ejection), harsh. Severe: peaks <b>late</b>, S2 soft or absent.' },
        listen: { at: ['ao'], rad: 'carotid', pos: 'Sitting, diaphragm' },
        man: { valsalva: -1, squat: 1, grip: -1, insp: 0 }, foil: { label: 'HOCM', man: { valsalva: 1, squat: -1, grip: -1, insp: 0 } },
        rows: { prob: 'Valve will not open: the LV must squeeze much harder to eject', who: '<b>LV</b>: concentric hypertrophy; stiff, needs a full tank and the atrial kick', cause: 'Calcific (older adults); <b>bicuspid valve</b> (younger); rheumatic', sign: '<b>Angina, syncope, heart failure</b>; weak, slow-rising carotid pulse; narrow pulse pressure' },
        key: 'Severe AS is <b>preload-dependent</b> with a fixed outflow: avoid nitrates, vasodilators and hypovolemia; keep sinus rhythm and a slow-normal HR; treat hypotension with phenylephrine or norepinephrine.' },
      { id: 'ar', label: 'Aortic regurgitation', short: 'AR', sub: 'leaks in diastole', sev: 'severe', tag: 'Diastolic murmur', load: 'volume', valve: 'ao', kind: 'regurg',
        figText: 'aortic valve does not close; in diastole blood falls back from the aorta into a big left ventricle',
        g: { lv: 1.22, ao: 1.2 }, hot: ['lv', 'ao'],
        tags: [{ x: 300, y: 300, text: 'Big LV', anchor: 'end' }, { x: 252, y: 62, text: 'Falls back\nin diastole', ax: 210, ay: 186, from: [238, 74] }],
        murmur: { shape: 'early-dia', end: 0.74, text: '<b>Diastolic</b> decrescendo starting at S2, high-pitched, blowing. Acute AR: short and soft.' },
        listen: { at: ['erb', 'ao'], pos: 'Sitting up, leaning forward, breath held after breathing out' },
        man: { valsalva: -1, squat: 1, grip: 1, insp: 0 },
        rows: { prob: 'Valve will not close: blood falls back into the LV in diastole', who: '<b>LV</b> dilates over years (chronic); a normal-size LV cannot absorb a sudden leak (acute)', cause: 'Chronic: bicuspid valve, dilated aortic root, rheumatic. <b>Acute</b>: endocarditis, type A dissection, trauma', sign: 'Chronic: <b>wide pulse pressure</b>, bounding pulses. Acute: tachycardia, pulmonary edema, shock' },
        key: '<b>Forward and fast</b>: lower afterload; a normal-to-fast HR shortens diastole (less time to leak). <b>No IABP</b>; avoid bradycardia. Acute severe AR = surgical emergency.' },
      { id: 'ms', label: 'Mitral stenosis', short: 'MS', sub: 'LA cannot empty', sev: 'moderate', tag: 'Diastolic murmur', load: 'pressure', loadText: 'Pressure overload: big LA', valve: 'mi', kind: 'sten',
        figText: 'thick mitral valve domes and opens narrowly in diastole; very large left atrium; left ventricle small',
        g: { la: 1.32, rv: 1.1, lv: 0.92 }, hot: ['la'],
        tags: [{ x: 272, y: 52, text: 'Big LA: AF, clots' }],
        murmur: { shape: 'rumble', snap: true, presys: true, s1: 1.35, text: '<b>Diastolic</b>: opening snap (OS), then a low rumble; loud S1; presystolic accent (lost in AF).' },
        listen: { at: ['mi'], pos: 'Left side-lying, <b>bell</b>' },
        man: { valsalva: -1, squat: 1, insp: 0 },
        rows: { prob: 'Narrow mitral orifice: the LA cannot empty in diastole', who: '<b>LA</b> (pressure): AF, clots → pulmonary HTN → <b>RV</b>. The LV is spared (underfilled)', cause: '<b>Rheumatic</b> heart disease (most); mitral annular calcification in older adults', sign: 'Dyspnea and pulmonary edema when the HR rises (fever, pregnancy, AF); hemoptysis; AF; stroke' },
        key: '<b>Slow it down</b>: a longer diastole lets the LA empty. AF → rate control and <b>warfarin</b> (no DOACs in rheumatic MS with AF).' },
      { id: 'mr', label: 'Mitral regurgitation', short: 'MR', sub: 'leaks in systole', sev: 'severe', tag: 'Systolic murmur', load: 'volume', valve: 'mi', kind: 'regurg',
        figText: 'mitral leaflets do not meet; in systole a jet goes back into a big left atrium; left ventricle large',
        g: { la: 1.25, lv: 1.15 }, hot: ['la', 'lv'],
        tags: [{ x: 272, y: 52, text: 'Big LA' }, { x: 300, y: 300, text: 'Big LV', anchor: 'end' }],
        murmur: { shape: 'holo', s1: 0.7, text: '<b>Holosystolic</b> (S1 to S2), blowing; soft S1. Acute MR: may be short, soft or absent.' },
        listen: { at: ['mi'], rad: 'axilla', pos: 'Diaphragm; left side-lying helps' },
        man: { valsalva: -1, squat: 1, grip: 1, insp: 0 },
        rows: { prob: 'Valve will not close: part of each beat goes back into the LA', who: '<b>LA + LV</b> dilate (chronic). Acute: small, stiff LA → <b>giant v waves</b>, flash pulmonary edema', cause: 'Primary: prolapse, flail leaflet, endocarditis, <b>papillary muscle rupture</b> (MI). Secondary: dilated LV (HF)', sign: 'Chronic: AF, fatigue, dyspnea. Acute: flash pulmonary edema, shock' },
        key: '<b>Unload the LV</b>: lower afterload (nitroprusside; IABP in acute MR) so blood goes forward. Avoid pure vasoconstrictors. Acute severe MR = surgical emergency.' },
      { id: 'tr', label: 'Tricuspid regurgitation', short: 'TR', sub: 'right-sided leak', sev: 'mild', tag: 'Systolic murmur', load: 'volume', valve: 'tr', kind: 'regurg',
        figText: 'tricuspid leaflets do not meet; in systole blood jets back into a big right atrium; right ventricle large',
        g: { ra: 1.28, rv: 1.18 }, hot: ['ra', 'rv'],
        tags: [{ x: 6, y: 66, text: 'Big RA + RV', anchor: 'start' }],
        murmur: { shape: 'holo', text: '<b>Holosystolic</b>, softer and lower than MR; <b>louder on inspiration</b>.' },
        listen: { at: ['tr'], pos: 'Louder on inspiration' },
        man: { valsalva: -1, squat: 1, insp: 1 },
        rows: { prob: 'Tricuspid leaks back into the RA in systole', who: '<b>RA + RV</b> dilate; venous congestion', cause: 'Secondary: pulmonary HTN, left-heart disease, RV dilation, pacer / ICD lead. Primary: endocarditis (IV drug use)', sign: 'JVD with large v waves, pulsatile liver, ascites, edema' },
        key: 'Treat the cause and diurese. <b>IV drug use + fever + new TR murmur</b> = right-sided endocarditis until proven otherwise.' }
    ]
  };

  /* ---------- 2) bedside: monitor + hotspots (3 patients) ---------- */
  // AS after nitro: 74/54 → MAP 61; CVP 7, CI 1.8 (CO 3.6) → SVR (61 − 7) × 80 / 3.6 = 1200. PP 20.
  // Acute AR (type A dissection): 92/48 → MAP 63; CVP 12, CI 1.9 (CO 3.8) → SVR (63 − 12) × 80 / 3.8 = 1074. PP 44 (not wide).
  // MS + AF: 96/62 → MAP 73; CVP 11, CI 2.0 (CO 4.0) → SVR (73 − 11) × 80 / 4.0 = 1240.
  var V_AS = hemo({ hr: 112, sbp: 74, dbp: 54, spo2: 95, rr: 22, temp: 36.8, pleth: 0.3, rhythm: 'sinus', rhythmLabel: 'Sinus tach 112', st: -1, lead: 'II', uo: 20, lact: 2.8, cvp: 7, pawp: 14, ci: 1.8 });
  var V_AR = hemo({ hr: 124, sbp: 92, dbp: 48, spo2: 88, rr: 30, temp: 36.9, pleth: 0.35, rhythm: 'sinus', rhythmLabel: 'Sinus tach 124', st: 0, lead: 'II', uo: 15, lact: 4.1, cvp: 12, pawp: 30, ci: 1.9 });
  var V_MS = hemo({ hr: 148, sbp: 96, dbp: 62, spo2: 89, rr: 30, temp: 37.1, pleth: 0.45, rhythm: 'afib', rhythmLabel: 'AF with RVR 148', st: 0, lead: 'II', uo: 30, lact: 2.2, cvp: 11, pawp: 30, ci: 2.0 });
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'CVICU · Bed 4',
    bagLabel: 'UO',
    mapTarget: 65,
    teaching: 'Three sick valves, three opposite fixes. Stenosis: <b>fill it and slow it</b>. Acute leak: <b>unload it and fix it in the OR</b>. MS in AF: <b>slow the rate</b> so the LA can empty.',
    pearls: [
      { icon: 'steth', text: '<b>Listen at every assessment</b> and compare with the last one: a new murmur, a louder murmur or a murmur that disappears can be the first sign.' },
      { icon: 'gauge', text: 'In MS the PAWP reads the <b>LA</b>, not the LV: a high PAWP with a small, underfilled LV.' }
    ],
    extras: ['pp', 'uo', 'lact'],
    hemo: { title: 'PA catheter', keys: ['cvp', 'pawp', 'ci', 'svr'] },
    ranges: { cvp: { lo: 2, hi: 8 }, pawp: { lo: 6, hi: 12, critHi: 20 }, uo: { lo: 35, critLo: 20 } },
    infoRows: [{ key: 'exam', label: 'Exam' }, { key: 'num', label: 'Numbers' }, { key: 'clue', label: 'Clue' }, { key: 'plan', label: 'Do' }],
    stages: [
      { id: 'as', label: 'Critical AS: syncope after nitro', short: 'AS', sub: 'emptied, stiff LV', sev: 'critical', tag: 'Fluid + phenylephrine',
        vitals: V_AS,
        patient: { pallor: 0.7, mottle: 0.2, sweat: 0.6, cyan: 0, mental: 1, neck: -0.3, urine: 0.3, conc: 0.6, edema: 0.1, crackles: 0.1, rr: 22, trachea: 0 },
        info: { exam: 'Man, 81, known severe AS (valve area 0.6 cm²), waiting for TAVR. Got SL nitroglycerin for chest pain, fainted 4 minutes later', num: 'BP 74/54 (MAP 61), pulse pressure 20, HR 112; CVP 7, PAWP 14, CI 1.8, SVR 1200', clue: 'Harsh late-peaking systolic murmur at the 2nd right ICS → carotids; weak, slow carotid upstroke', plan: 'Flat; stop nitrates; small fluid bolus; phenylephrine or norepinephrine per order; 12-lead; expedite valve team (TAVR or balloon valvuloplasty)' } },
      { id: 'ar', label: 'Acute AR: type A dissection', short: 'Acute AR', sub: 'sudden leak', sev: 'critical', tag: 'OR now',
        vitals: V_AR,
        patient: { pallor: 0.6, mottle: 0.35, sweat: 0.8, cyan: 0.1, mental: 1, neck: 0.5, urine: 0.15, conc: 0.7, edema: 0, crackles: 0.7, rr: 30, trachea: 0 },
        info: { exam: 'Woman, 58, HTN: tearing chest pain to the back an hour ago; now short of breath, cool and clammy', num: 'BP 92/48 (MAP 63), pulse pressure 44 (not wide), HR 124; CVP 12, PAWP 30, CI 1.9, SVR 1074', clue: 'Short, soft early diastolic murmur at the left sternal border; CT: type A dissection with severe AR on echo', plan: 'Emergency surgery; no anti-impulse drugs while hypotensive; check for tamponade; inotrope / pressor per order as a bridge; <b>no IABP</b>' } },
      { id: 'ms', label: 'Rheumatic MS with new AF', short: 'MS + AF', sub: 'too fast to fill', sev: 'severe', tag: 'Slow the rate',
        vitals: V_MS,
        patient: { pallor: 0.3, mottle: 0, sweat: 0.5, cyan: 0.15, mental: 0, neck: 0.5, urine: 0.4, conc: 0.5, edema: 0.2, crackles: 0.75, rr: 30, trachea: 0 },
        info: { exam: 'Woman, 36, rheumatic fever as a child; palpitations and pink frothy sputum since this morning', num: 'BP 96/62 (MAP 73), HR 148 AF; CVP 11, PAWP 30, CI 2.0, SVR 1240', clue: 'Loud S1, opening snap, low diastolic rumble at the apex (bell, left side); echo: valve area 1.0 cm², big LA, small LV', plan: 'Rate control (β-blocker or diltiazem per order); cardioversion if unstable; heparin → warfarin; IV loop diuretic; pregnancy test' } }
    ],
    hotspots: [
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin + mentation', short: 'Skin',
        look: ['Cool, clammy, slow refill = low output', 'Syncope or near-syncope: AS (exertion, vasodilators) or arrhythmia', 'Cyanosis: severe pulmonary edema, or a right-to-left shunt (Eisenmenger)'],
        now: ['Pale, sweaty; fainted after nitro', 'Cool, clammy, mottled knees', 'Anxious, dusky lips'] },
      { id: 'pulse', x: 196, y: 228, ax: 210, ay: 174, icon: 'pulse', title: 'Neck: pulse + veins', short: 'Pulse + JVD',
        look: ['AS: weak, slow-rising carotid (parvus et tardus)', 'Chronic AR: bounding "water-hammer" pulse, wide pulse pressure', 'TR: JVD with big v waves; MS: JVD when the right heart fails'],
        now: ['Weak, slow carotid upstroke; flat neck veins', 'Fast, thready pulse; mild JVD', 'Irregular pulse; JVD'] },
      { id: 'heart', x: 236, y: 300, ax: 258, ay: 205, icon: 'steth', title: 'Heart sounds', short: 'Heart sounds',
        look: ['Systolic ejection murmur at the 2nd right ICS → carotids = AS', 'Early diastolic blowing murmur, left sternal border = AR', 'Opening snap + diastolic rumble at the apex = MS', 'Holosystolic apical murmur → axilla = MR'],
        now: ['Harsh, late-peaking systolic murmur; soft S2', 'Short, soft early diastolic murmur', 'Loud S1, opening snap, rumble'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'lungs', title: 'Lungs', short: 'Lungs',
        look: ['Crackles, pink frothy sputum = high LA pressure', 'Acute MR / AR: pulmonary edema within minutes to hours', 'MS: edema whenever the HR rises'],
        now: ['Few basal crackles', 'Crackles to the mid-lungs; SpO₂ 88%', 'Crackles halfway up; pink frothy sputum'] },
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: 'ECG', short: 'ECG',
        look: ['AS: LVH with strain; new LBBB or heart block after TAVR', 'MS / MR: AF, big P waves (LA enlargement)', 'Dissection into the right coronary: inferior ST elevation'],
        now: ['Sinus tach, LVH with strain, ST ↓', 'Sinus tach, no ST elevation', 'AF with RVR 148'] },
      { id: 'echo', x: 420, y: 52, icon: 'heart', title: 'Echo', short: 'Echo',
        look: ['Severe AS: jet ≥ 4 m/s, mean gradient ≥ 40 mmHg, area ≤ 1.0 cm²', 'Leak size, LV size and EF, pulmonary pressure', 'TEE: endocarditis, LA thrombus before cardioversion or balloon valvotomy'],
        now: ['Mean gradient 52 mmHg; area 0.6 cm²; EF 55%', 'Severe AR; dissection flap in the aortic root; small effusion', 'Mitral area 1.0 cm²; big LA; small LV'] },
      { id: 'labs', x: 580, y: 52, icon: 'flask', title: 'Labs', short: 'Labs',
        look: ['Troponin, BNP / NT-proBNP, lactate', 'Blood cultures × 3 before antibiotics when endocarditis is possible', 'INR, aPTT before procedures; type and crossmatch'],
        now: ['Troponin mildly ↑; lactate 2.8', 'Lactate 4.1; type and cross 6 units', 'TSH normal; hCG negative; NT-proBNP high'] },
      { id: 'urine', x: 470, y: 330, ax: 396, ay: 330, icon: 'drop', title: 'Urine output', short: 'Urine',
        look: ['< 0.5 mL/kg/h = poor perfusion', 'After diuresis in AS: falling UO + BP = too dry'],
        now: ['20 mL/h', '15 mL/h', '30 mL/h'] }
    ]
  };

  /* ---------- 3) goals + acute vs chronic (CardioUI classify) ---------- */
  var GR = [{ key: 'pre', label: 'Preload' }, { key: 'aft', label: 'Afterload' }, { key: 'hr', label: 'Heart rate' }, { key: 'rhy', label: 'Rhythm' }, { key: 'avoid', label: 'Avoid' }];
  var AR4 = [{ key: 'pace', label: 'How fast' }, { key: 'heart', label: 'The heart' }, { key: 'see', label: 'You see' }, { key: 'do', label: 'Do' }];
  D.classify = {
    label: 'View',
    note: 'Memory hook: <b>stenosis = full, slow, squeezed</b> (keep preload and SVR, slow HR); <b>regurgitation = forward, fast, open</b> (lower SVR, normal-to-fast HR). Mechanical complications of MI: <a href="acs.html#complications">ACS</a>; dissection: <a href="aortic.html">aortic disease</a>.',
    sets: [
      { id: 'goals', label: 'Hemodynamic goals', sub: 'by lesion', icon: 'gauge', compareLabel: 'Compare all', startCompare: true, rows: GR,
        items: [
          { id: 'as', label: 'Aortic stenosis', short: 'AS', sub: 'full + slow', sev: 'critical',
            rows: { pre: '<b>Keep full</b>: no hypovolemia, gentle diuresis', aft: '<b>Keep up</b>: treat ↓ BP fast (phenylephrine, norepinephrine)', hr: '<b>Slow-normal</b> (about 60–80)', rhy: '<b>Sinus</b>: the stiff LV needs the atrial kick', avoid: 'Nitrates, vasodilators, tachycardia, dehydration' } },
          { id: 'ms', label: 'Mitral stenosis', short: 'MS', sub: 'slow', sev: 'moderate',
            rows: { pre: 'Enough, not too much: <b>diurese</b> for congestion', aft: 'Keep normal', hr: '<b>Slow</b>: long diastole lets the LA empty', rhy: 'Sinus; AF → rate control + <b>warfarin</b>', avoid: 'Tachycardia (fever, pain, pregnancy, AF), fluid overload' } },
          { id: 'ar', label: 'Aortic regurgitation', short: 'AR', sub: 'forward + fast', sev: 'severe',
            rows: { pre: 'Keep normal', aft: '<b>Lower</b>: vasodilator (nitroprusside in acute AR)', hr: '<b>Normal to fast</b> (less diastole = less leak)', rhy: 'Sinus', avoid: '<b>Bradycardia</b>, β-blocker load, pure vasoconstrictors, <b>IABP</b>' } },
          { id: 'mr', label: 'Mitral regurgitation', short: 'MR', sub: 'forward', sev: 'severe',
            rows: { pre: 'Keep normal; diurese if congested', aft: '<b>Lower</b>: nitroprusside, IABP (acute MR)', hr: 'Normal to slightly fast', rhy: 'Sinus; AF → rate control + anticoagulation', avoid: 'Pure vasoconstrictors (phenylephrine), bradycardia' } }
        ] },
      { id: 'acute', label: 'Acute vs chronic', sub: 'MR + AR', icon: 'clock', compareLabel: 'Compare all', startCompare: true, rows: AR4,
        items: [
          { id: 'cmr', label: 'Chronic MR', short: 'Chronic MR', sub: 'years', sev: 'moderate',
            rows: { pace: 'Years', heart: 'LA and LV <b>dilate</b> and absorb the leak', see: 'Holosystolic apical murmur → axilla; AF; fatigue, dyspnea late', do: 'Follow LV size and EF; repair, replacement or TEER before the LV fails; GDMT for secondary MR' } },
          { id: 'amr', label: 'Acute MR', short: 'Acute MR', sub: 'hours', sev: 'critical',
            rows: { pace: 'Minutes to hours: <b>papillary muscle rupture</b> (2–7 days after MI), chordal rupture, endocarditis', heart: 'Small, stiff LA: pressure shoots up (<b>giant v waves</b>)', see: '<b>Flash pulmonary edema</b>, shock; murmur may be soft, short or absent', do: 'Nitroprusside if the MAP allows, <b>IABP</b> or other MCS, intubation; <b>emergency surgery</b>' } },
          { id: 'car', label: 'Chronic AR', short: 'Chronic AR', sub: 'years', sev: 'moderate',
            rows: { pace: 'Years', heart: 'LV <b>dilates</b> (eccentric hypertrophy)', see: '<b>Wide pulse pressure</b> (e.g., 160/50), bounding pulses, head bobbing', do: 'Treat BP; surgery when symptoms start or the LV dilates / EF falls' } },
          { id: 'aar', label: 'Acute AR', short: 'Acute AR', sub: 'hours', sev: 'critical',
            rows: { pace: 'Minutes to hours: <b>type A dissection</b>, endocarditis, trauma', heart: 'Normal-size LV: LVEDP shoots up', see: 'Tachycardia, pulmonary edema, shock; pulse pressure <b>not</b> wide; short, soft murmur', do: '<b>Emergency surgery</b>; nitroprusside ± dobutamine as a bridge (endocarditis, trauma). Dissection: straight to the OR, drugs per surgeon; <b>no IABP</b>; avoid slowing the HR' } }
        ] }
    ]
  };

  /* ---------- 4) valve procedures + anticoagulation (CardioUI classify 'repair') ---------- */
  var PR = [{ key: 'how', label: 'How' }, { key: 'who', label: 'Who' }, { key: 'watch', label: 'Nursing watch after' }];
  var AC = [{ key: 'drug', label: 'Antithrombotic' }, { key: 'goal', label: 'Goal / duration' }, { key: 'teach', label: 'Nursing + teaching' }];
  D.repair = {
    label: 'Group',
    note: 'Sternotomy care, epicardial wires and post-op bleeding: <a href="cardiac-surgery.html">cardiac surgery</a>. Endocarditis itself: <a href="cardiac-infection-inflammation.html">cardiac infection</a>. INR goals and antithrombotic choices follow the 2020 ACC/AHA valve guideline; your team may individualize them.',
    sets: [
      { id: 'aortic', label: 'Aortic valve', sub: 'TAVR vs SAVR', icon: 'heart', compareLabel: 'Compare all', startCompare: true, rows: PR,
        items: [
          { id: 'tavr', label: 'TAVR (transcatheter aortic valve replacement)', short: 'TAVR', sub: 'catheter', sev: 'info', text: 'A bioprosthetic valve on a stent is placed inside the old valve, usually through the femoral artery.',
            rows: { how: 'Catheter, usually <b>transfemoral</b>; no sternotomy, no bypass', who: 'Symptomatic severe AS; favored at age <b>&gt; 80</b>, either TAVR or SAVR at <b>65–80</b> (shared decision), or high surgical risk', watch: '<b>Heart block / new LBBB</b> (telemetry; can appear days later), access-site bleeding and limb pulses, <b>stroke</b> (neuro checks), kidney injury (contrast), paravalvular leak' } },
          { id: 'savr', label: 'SAVR (surgical aortic valve replacement)', short: 'SAVR', sub: 'open surgery', sev: 'moderate', text: 'Open-heart surgery on bypass: mechanical or bioprosthetic valve.',
            rows: { how: 'Sternotomy, cardiopulmonary bypass', who: 'Younger (favored at <b>&lt; 65</b>), bicuspid valve with aortic disease, also needs CABG or other surgery', watch: 'Cardiac surgery care: bleeding, tamponade, AF, <b>heart block</b> (epicardial pacing wires), wound' } },
          { id: 'bav', label: 'Balloon aortic valvuloplasty', short: 'Balloon', sub: 'bridge only', sev: 'severe', text: 'A balloon cracks the valve open for a while.',
            rows: { how: 'Catheter balloon across the valve', who: 'Unstable severe AS as a <b>bridge</b> to TAVR or SAVR', watch: 'Restenosis within months; acute AR, stroke, access bleeding' } }
        ] },
      { id: 'mitral', label: 'Mitral valve', sub: 'TEER, repair', icon: 'heart', compareLabel: 'Compare all', rows: PR,
        items: [
          { id: 'teer', label: 'Mitral TEER (transcatheter edge-to-edge repair, e.g., MitraClip)', short: 'TEER', sub: 'MitraClip', sev: 'info', text: 'A clip grabs both leaflets in the middle: two smaller openings, less leak.',
            rows: { how: 'Femoral <b>vein</b> → across the atrial septum (transseptal) → clip', who: 'Severe primary MR at high surgical risk; secondary MR with HF symptoms despite GDMT', watch: 'Groin venous bleeding, <b>tamponade</b>, a new or louder murmur (clip detached from one leaflet), stroke' } },
          { id: 'rep', label: 'Surgical mitral repair', short: 'Repair', sub: 'keep own valve', sev: 'normal', text: 'Leaflet repair + annuloplasty ring: preferred over replacement when feasible.',
            rows: { how: 'Sternotomy or minimally invasive surgery', who: 'Primary (degenerative) MR: prolapse, flail', watch: 'Cardiac surgery care; residual MR; AF' } },
          { id: 'mvr', label: 'Mitral valve replacement', short: 'MVR', sub: 'mechanical or tissue', sev: 'moderate', text: 'When repair is not possible (rheumatic, endocarditis, papillary muscle rupture).',
            rows: { how: 'Open surgery', who: 'Unrepairable valve; emergency for papillary muscle rupture', watch: 'Mechanical: <b>warfarin INR 3.0</b> for life; tissue: warfarin 3–6 months if low bleeding risk' } },
          { id: 'pmbc', label: 'Balloon mitral commissurotomy', short: 'Balloon MS', sub: 'rheumatic MS', sev: 'moderate', text: 'A balloon splits the fused commissures of a rheumatic valve.',
            rows: { how: 'Femoral vein, transseptal balloon', who: 'Severe rheumatic MS with a pliable valve, <b>no LA thrombus</b> (TEE first), little MR', watch: 'New MR, tamponade, stroke' } }
        ] },
      { id: 'valves', label: 'Valves + clots', sub: 'anticoagulation', icon: 'clot', compareLabel: 'Compare all', rows: AC,
        items: [
          { id: 'mech', label: 'Mechanical valve', short: 'Mechanical', sub: 'warfarin for life', sev: 'severe', text: 'Lasts for life, clots for life.',
            rows: { drug: '<b>Warfarin</b> (± aspirin if low bleeding risk). <b>No DOACs</b>', goal: 'INR <b>2.5</b>: aortic, no risk factors. INR <b>3.0</b>: aortic with risk factors (AF, prior clot, LV dysfunction, hypercoagulable, older-generation valve) or <b>mitral</b>', teach: 'Crisp clicks are normal: <b>muffled clicks</b> + dyspnea or emboli = valve thrombosis. Bridging when warfarin is held: usually for mechanical mitral or aortic with risk factors' } },
          { id: 'bio', label: 'Surgical bioprosthetic valve', short: 'Tissue valve', sub: 'no lifelong warfarin', sev: 'moderate', text: 'Pig or cow tissue: lasts about 10–20 years.',
            rows: { drug: 'Aspirin 75–100 mg; or warfarin early on', goal: 'Warfarin INR 2.5 for 3–6 months is reasonable if low bleeding risk (mitral especially)', teach: 'Structural degeneration over years → new murmur, HF; valve-in-valve TAVR possible. AF later: a DOAC is an option' } },
          { id: 'tavrv', label: 'TAVR valve', short: 'TAVR valve', sub: 'tissue valve', sev: 'info', text: 'A tissue valve: no lifelong warfarin for the valve itself.',
            rows: { drug: 'Aspirin 75–100 mg lifelong if no other reason for anticoagulation', goal: 'Lifelong; clopidogrel or warfarin added only for specific indications', teach: 'Report new dyspnea, syncope, chest pain; dental prophylaxis' } },
          { id: 'ie', label: 'Endocarditis prophylaxis', short: 'IE prophylaxis', sub: 'dental work', sev: 'info', text: 'Only for the highest-risk hearts and only for dental work on the gums or tooth roots (or that perforates the oral mucosa).',
            rows: { drug: '<b>Amoxicillin 2 g PO</b> 30–60 min before. Penicillin allergy: cephalexin 2 g (if no anaphylaxis, angioedema or hives), azithromycin or clarithromycin 500 mg, or doxycycline 100 mg', goal: 'Who: <b>prosthetic valve</b> (incl. TAVR) or prosthetic material for valve repair; <b>prior endocarditis</b>; unrepaired cyanotic congenital disease; repaired with prosthetic material (first 6 months, or a leak next to it); transplant with valve disease', teach: 'Not for GI / GU procedures or native valve disease alone. Good dental hygiene matters most' } }
        ] }
    ]
  };

  /* ---------- 5) congenital in adults (CardioUI classify @congenital) ---------- */
  var CR = [{ key: 'flow', label: 'What happens' }, { key: 'clue', label: 'Clue' }, { key: 'do', label: 'Nursing focus' }];
  D.congenital = {
    label: 'Group',
    note: 'Adults with congenital heart disease do best when an ACHD center is involved, especially before surgery, anesthesia or pregnancy. Post-MI VSR in detail: <a href="../shock/cardiogenic.html">cardiogenic shock</a>.',
    sets: [
      { id: 'holes', label: 'Holes (shunts)', sub: 'ASD, VSD, PDA, PFO', icon: 'heart', compareLabel: 'Compare all', rows: CR, cols: 5, colsSm: 3,
        items: [
          { id: 'asd', label: 'Atrial septal defect (ASD)', short: 'ASD', sub: 'atria', sev: 'moderate', text: 'Left → right shunt between the atria.',
            rows: { flow: 'RA, RV and lungs get extra volume', clue: '<b>Fixed split S2</b>; soft pulmonic flow murmur; often found in adults: dyspnea, AF, stroke', do: 'Closure (device or surgery) if the RV is enlarged and pulmonary pressures allow; <b>no air in IV lines</b>' } },
          { id: 'vsd', label: 'Ventricular septal defect (VSD)', short: 'VSD', sub: 'ventricles', sev: 'moderate', text: 'Left → right shunt between the ventricles.',
            rows: { flow: 'LV volume overload; lungs flooded if large', clue: 'Harsh <b>holosystolic</b> murmur at the left lower sternal border, often a thrill (small VSD = loud)', do: 'Large, unrepaired: pulmonary HTN → Eisenmenger. Endocarditis risk' } },
          { id: 'vsr', label: 'Post-MI ventricular septal rupture', short: 'Post-MI VSR', sub: 'acquired VSD', sev: 'critical', text: 'Infarcted septum tears, usually 3–5 days after MI (late or no reperfusion).',
            rows: { flow: 'Sudden left → right shunt: RV and lungs flooded, forward output falls', clue: 'New harsh holosystolic murmur + thrill; shock; PA catheter: <b>O₂ step-up</b> from RA to PA', do: 'Inotrope, afterload reduction, IABP or MCS; <b>surgical or transcatheter closure</b>' } },
          { id: 'pda', label: 'Patent ductus arteriosus (PDA)', short: 'PDA', sub: 'aorta → PA', sev: 'mild', text: 'The fetal duct between aorta and pulmonary artery stays open.',
            rows: { flow: 'Aorta → PA shunt: LA and LV volume overload', clue: '<b>Continuous "machinery" murmur</b> below the left clavicle; wide pulse pressure', do: 'Device closure if significant; large and late: Eisenmenger (cyanotic toes, pink fingers)' } },
          { id: 'pfo', label: 'Patent foramen ovale (PFO)', short: 'PFO', sub: 'flap', sev: 'info', text: 'A flap that never sealed: present in about 1 in 4 adults, usually harmless.',
            rows: { flow: 'Opens when RA pressure &gt; LA (cough, strain, PEEP, PE): venous clot or air → brain', clue: 'Stroke in a younger adult with no other cause (<b>paradoxical embolism</b>); bubble-study echo', do: '<b>Air-free IV lines</b>; PFO closure for selected patients 18–60 with a PFO-related stroke' } }
        ] },
      { id: 'other', label: 'Narrowings + repaired', sub: 'coarctation, TOF', icon: 'vessel', compareLabel: 'Compare all', rows: CR,
        items: [
          { id: 'coa', label: 'Coarctation of the aorta', short: 'Coarctation', sub: 'arm vs leg', sev: 'severe', text: 'A narrowing of the aorta just past the left subclavian artery.',
            rows: { flow: 'High BP above the narrowing, low BP below it', clue: 'HTN in the arms, <b>weak, delayed femoral pulses</b>, arm SBP &gt; leg SBP (normally legs ≥ arms); <b>rib notching</b> on CXR; often a bicuspid aortic valve', do: 'BP in arm <b>and</b> leg; stent or surgery; lifelong follow-up: re-narrowing, HTN, aneurysm at the repair' } },
          { id: 'tof', label: 'Repaired tetralogy of Fallot', short: 'Repaired TOF', sub: 'grown up', sev: 'moderate', text: 'Four parts at birth: VSD, RV outflow / pulmonary stenosis, overriding aorta, RV hypertrophy. Repaired in childhood.',
            rows: { flow: 'Years later: leaky pulmonary valve → <b>RV dilation</b>', clue: 'RBBB on ECG; palpitations, atrial or ventricular arrhythmias, syncope', do: 'Telemetry; pulmonary valve replacement (often transcatheter) when the RV dilates; ICD for selected patients' } },
          { id: 'eis', label: 'Eisenmenger syndrome', short: 'Eisenmenger', sub: 'shunt reversed', sev: 'critical', text: 'A large shunt left open for years scars the lung vessels; pulmonary pressure rises until the shunt runs right → left.',
            rows: { flow: 'Blue blood bypasses the lungs: <b>cyanosis</b>, clubbing, erythrocytosis', clue: 'Baseline SpO₂ often in the 80s; hemoptysis, stroke, brain abscess', do: '<b>Avoid</b>: dehydration, sudden vasodilation or hypotension (more right → left shunt), <b>air in IV lines</b> (filters), routine phlebotomy. Pregnancy: very high risk. ACHD team for any procedure' } },
          { id: 'bav', label: 'Bicuspid aortic valve', short: 'Bicuspid valve', sub: 'most common', sev: 'mild', text: 'Two cusps instead of three: about 1–2% of people.',
            rows: { flow: 'Early AS or AR (often age 40–60); dilated ascending aorta', clue: 'Ejection click and systolic murmur in a younger adult; family history', do: 'Echo surveillance of valve and aorta; BP control; screen first-degree relatives' } }
        ] }
    ]
  };

  /* ---------- 6) fix it ---------- */
  D.fix = { steps: [
    { icon: 'steth', title: 'Name the lesion', bullets: ['Listen and <b>compare with the last exam</b>: timing, place, radiation', '<b>Echo</b> (TEE for endocarditis, prosthetic valves, LA clot)', 'New murmur + instability: call now; think MI rupture, dissection, endocarditis'],
      warn: 'Stenosis and regurgitation need opposite drugs. Know the lesion before giving nitrates, pressors or rate-slowing drugs.' },
    { icon: 'drop', title: 'Stenosis: full + slow', bullets: ['AS: <b>no nitrates</b> or vasodilators; diurese gently; ↓ BP → small bolus + <b>phenylephrine</b> or norepinephrine', 'MS: <b>slow the HR</b> (β-blocker, diltiazem); treat fever and pain; diurese for congestion', 'AF: cardioversion if unstable; anticoagulate (rheumatic MS: <b>warfarin</b>)'] },
    { icon: 'heart', title: 'Acute leak: unload + OR', bullets: ['<b>Nitroprusside</b> if the MAP allows; dobutamine for low output', 'Acute MR: <b>IABP</b> or other MCS. Acute AR: <b>no IABP</b>; avoid bradycardia', 'Intubate for respiratory failure; <b>call the surgeon early</b>'] },
    { icon: 'ecg', title: 'After TAVR or TEER', bullets: ['TAVR: <b>telemetry</b> for heart block / new LBBB; access site + distal pulses; neuro checks', 'TEER: groin vein site; <b>tamponade</b> (↓ BP, ↑ JVD); a louder murmur', 'Bed rest and site checks per protocol; mobilize early'] },
    { icon: 'clot', title: 'Valves for life', bullets: ['Mechanical valve: <b>warfarin</b> to the INR goal; no DOACs; bridging per plan', 'Dental prophylaxis for the highest-risk hearts', 'Teach: dyspnea, syncope, chest pain, fever, bleeding, muffled valve clicks'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    start: 'sten',
    groups: [{ id: 'sten', label: 'Stenosis' }, { id: 'reg', label: 'Acute leak' }, { id: 'ac', label: 'Clots' }, { id: 'abx', label: 'Prevention' }],
    items: [
      { id: 'phen', group: 'sten', name: 'Phenylephrine', icon: 'syringe', tag: 'pure α', dose: '0.5–6 mcg/kg/min (or 10–200 mcg/min) to the MAP goal; norepinephrine is an alternative',
        give: ['<b>Hypotension in AS</b> (after a small bolus if dry): raises coronary perfusion pressure without speeding the HR', 'Also HOCM with low BP'],
        hold: ['<b>Acute MR or AR</b>: ↑ afterload pushes more blood backward', 'Reflex bradycardia (bad in AR)', 'Weak LV with low CI'] },
      { id: 'rate', group: 'sten', name: 'β-blocker · diltiazem', icon: 'heart', tag: 'rate control', dose: 'Metoprolol 2.5–5 mg IV over 2 min, up to 3 doses. Esmolol 500 mcg/kg, then 50–300 mcg/kg/min. Diltiazem 0.25 mg/kg IV, then 5–15 mg/h',
        give: ['<b>MS</b> with AF or sinus tachycardia: longer diastole → LA empties, pulmonary edema eases', 'AF rate control in other valve disease'],
        hold: ['<b>Acute AR</b>: a slower HR means more time to leak', 'Cardiogenic shock, hypotension, heart block', 'Diltiazem: HFrEF'] },
      { id: 'loop', group: 'sten', name: 'Loop diuretic', icon: 'drop', tag: 'furosemide', dose: '40–80 mg IV (≥ home oral dose if on a loop); titrate to urine output',
        give: ['Pulmonary congestion in MS, MR or AR', 'AS with congestion: <b>small doses</b>, watch BP and UO'],
        hold: ['<b>AS</b> with low BP or a dry patient (preload-dependent)', 'Hypokalemia (AF, arrhythmias)', 'Shock: perfuse first'] },
      { id: 'snp', group: 'reg', name: 'Nitroprusside', icon: 'syringe', tag: 'afterload ↓', dose: 'Start 0.3 (0.25–0.5) mcg/kg/min, titrate every few minutes; arterial line; <b>max 10 mcg/kg/min for ≤ 10 min</b>',
        give: ['<b>Acute MR or AR</b> with an adequate MAP: lower SVR = more forward flow, less leak', 'Bridge to surgery, often with an inotrope or IABP'],
        hold: ['Hypotension (MAP &lt; 65): support first', '<b>Severe AS</b> (except under expert invasive monitoring)', 'Cyanide / thiocyanate risk: kidney or liver failure, long or high-dose use'] },
      { id: 'dobu', group: 'reg', name: 'Dobutamine', icon: 'heart', tag: 'inotrope', dose: '2.5–10 mcg/kg/min (β1)',
        give: ['Low output in acute MR or AR (the HR rise helps in AR)', 'With nitroprusside when the BP is borderline'],
        hold: ['Tachyarrhythmias, VT', 'HOCM', '<b>Aortic dissection</b>: more shear on the torn wall (per surgeon only)'] },
      { id: 'iabp', group: 'reg', name: 'IABP', icon: 'balloon', tag: 'MCS', dose: 'Inflates in diastole, deflates just before systole; 1:1 per protocol',
        give: ['<b>Acute MR</b> or post-MI <b>VSR</b> as a bridge to surgery: ↓ afterload, ↑ coronary perfusion', 'Cardiogenic shock (selected patients)'],
        hold: ['<b>Moderate or severe AR</b>: diastolic inflation drives blood back into the LV', '<b>Aortic dissection</b>', 'Severe peripheral artery disease'] },
      { id: 'warf', group: 'ac', name: 'Warfarin', icon: 'pill', tag: 'vitamin K antagonist', dose: 'Oral daily to the INR goal: mechanical aortic 2.5 (3.0 with risk factors), mechanical mitral 3.0; rheumatic MS + AF 2.0–3.0',
        give: ['<b>Mechanical valves</b> (lifelong)', '<b>Rheumatic MS with AF</b> or LA thrombus', 'Tissue mitral valve: first 3–6 months if low bleeding risk'],
        hold: ['Active bleeding: notify; vitamin K, 4F-PCC per protocol (mechanical valve: weigh clot risk)', 'Before procedures: per the bridging plan', 'Never switch a mechanical valve to a DOAC'] },
      { id: 'hep', group: 'ac', name: 'Heparin bridge', icon: 'clot', tag: 'UFH · LMWH', dose: 'UFH infusion (aPTT / anti-Xa nomogram) or enoxaparin 1 mg/kg SC every 12 h',
        give: ['Warfarin held for a procedure: mechanical <b>mitral</b>, or aortic with risk factors', 'INR below goal with a mechanical valve in hospital'],
        hold: ['Bleeding; <b>HIT</b> (platelets ↓ ≥ 50%)', 'Hours before surgery per plan', 'Mechanical aortic valve without risk factors: usually no bridge needed'] },
      { id: 'doac', group: 'ac', name: 'DOACs', icon: 'block', tag: 'apixaban, rivaroxaban, dabigatran', dose: 'Fixed oral doses; no INR',
        give: ['AF with native valve disease other than rheumatic MS', 'AF with a tissue valve (usually ≥ 3 months after implant)'],
        hold: ['<b>Any mechanical valve</b>: contraindicated (more valve clots)', '<b>Rheumatic moderate or severe MS with AF</b>: use warfarin'] },
      { id: 'amox', group: 'abx', name: 'Dental prophylaxis', icon: 'pill', tag: 'endocarditis prevention', dose: '<b>Amoxicillin 2 g PO</b> 30–60 min before. Allergy: cephalexin 2 g (no anaphylaxis, angioedema or hives), azithromycin or clarithromycin 500 mg, or doxycycline 100 mg',
        give: ['Highest-risk hearts (prosthetic valve, prior endocarditis, selected congenital) before dental work on gums or tooth roots'],
        hold: ['GI / GU procedures, TEE, routine injections', 'Native valve disease alone (e.g., bicuspid valve, MVP without prior endocarditis)', 'Clindamycin: no longer recommended for this'] }
    ]
  };

  /* ---------- 7) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'acute', label: 'Acute valve' }, { id: 'post', label: 'After a procedure' }, { id: 'chd', label: 'Valves + congenital' }],
    items: [
      { group: 'acute', icon: 'steth', label: 'New murmur + flash pulmonary edema after MI', when: 'Days 2–7: papillary muscle or septal rupture', sev: 'critical',
        signs: ['Sudden dyspnea, crackles, ↓ SpO₂, ↓ BP', 'New holosystolic murmur (MR may be soft); giant v waves or O₂ step-up'],
        do: ['Call the provider + rapid response; stat echo', 'Afterload reduction, IABP / MCS; surgical team'] },
      { group: 'acute', icon: 'brain', label: 'Syncope or hypotension with severe AS', when: 'Exertion, nitrates, sedation, dehydration', sev: 'critical',
        signs: ['Faints, chest pain, BP falls fast', 'Late-peaking murmur, weak carotid'],
        do: ['Flat; stop vasodilators; small bolus', 'Phenylephrine / norepinephrine per order; valve team'] },
      { group: 'acute', icon: 'vessel', label: 'Tearing pain + new diastolic murmur', when: 'Type A dissection with acute AR', sev: 'critical',
        signs: ['Chest or back pain, pulse or BP difference between arms', 'Pulmonary edema, shock, tamponade signs'],
        do: ['CT / echo; emergency surgery', 'No IABP; no anticoagulants'] },
      { group: 'acute', icon: 'thermo', label: 'Fever + new murmur', when: 'Endocarditis (prosthetic valve, IV drug use)', sev: 'severe',
        signs: ['Fever, new or changing murmur, emboli (stroke, splinter hemorrhages)', 'New heart block (aortic root abscess)'],
        do: ['<b>Blood cultures × 3 before antibiotics</b>', 'Echo (TEE); telemetry; notify'] },
      { group: 'post', icon: 'pacer', label: 'Heart block after TAVR', when: 'Hours to days', sev: 'critical',
        signs: ['New LBBB, then dropped beats or complete heart block', 'Bradycardia, dizziness, ↓ BP'],
        do: ['Pacing pads on; temporary pacing per protocol', 'Report; permanent pacemaker evaluation'] },
      { group: 'post', icon: 'blood', label: 'Access-site or retroperitoneal bleed', when: 'TAVR (artery), TEER (vein)', sev: 'severe',
        signs: ['Groin swelling, back or flank pain', '↓ BP, ↑ HR, ↓ Hgb; cool, pulseless limb'],
        do: ['Manual pressure; flat; notify', 'CBC, type and cross; CT'] },
      { group: 'post', icon: 'heart', label: 'Tamponade after a transcatheter procedure', when: 'Transseptal or wire injury', sev: 'critical',
        signs: ['↓ BP, ↑ JVD, muffled sounds, pulsus paradoxus', 'Effusion on echo'],
        do: ['Notify now; echo', 'Pericardiocentesis setup'] },
      { group: 'chd', icon: 'clot', label: 'Muffled mechanical valve clicks', when: 'Valve thrombosis (low INR)', sev: 'critical',
        signs: ['Softer or absent clicks, new murmur', 'Dyspnea, emboli, shock'],
        do: ['Check INR; echo / fluoroscopy', 'Heparin; thrombolysis or surgery per team'] },
      { group: 'chd', icon: 'lungs', label: 'Eisenmenger: deeper cyanosis', when: 'Dehydration, vasodilators, air embolism', sev: 'severe',
        signs: ['SpO₂ below their baseline, confusion', 'Sudden neuro deficit (paradoxical embolism)'],
        do: ['IV fluids as ordered; avoid vasodilators', 'Air filters, no bubbles; ACHD team'] }
    ]
  };

  /* ---------- 8) mini case ---------- */
  // Start 88/56 → MAP 67. After IABP + nitroprusside 96/62 → MAP 73 (augmented diastolic not shown). Later 100/64 → MAP 76.
  // PA catheter: PAWP mean 30, v waves 52; CI 1.7 (CO 3.4), CVP 14 → SVR (67 − 14) × 80 / 3.4 = 1247. SvO₂ RA 61% = PA 62% (no step-up).
  D.case = {
    title: 'Mr. T, 66: day 3 after an inferior-posterior MI',
    intro: 'Late presentation; RCA stented 3 days ago. At 03:00 he wakes up gasping. HR <b>118</b>, BP <b>88/56</b>, SpO₂ <b>85%</b> on 4 L, RR 34. Crackles to the apices, pink frothy sputum. A <b>new holosystolic murmur</b> at the apex that was not there yesterday.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }],
    start: { hr: 118, sbp: 88, dbp: 56, spo2: 85, rr: 34 },
    steps: [
      { label: 'First move', cue: 'New murmur, flash pulmonary edema and hypotension 3 days after an MI.',
        options: [
          { text: 'Sit him up, oxygen / NIV, call the provider + rapid response, stat echo', ok: true, why: 'This picture (day 2–7, new murmur, sudden pulmonary edema, shock) is a <b>mechanical complication</b> until proven otherwise: papillary muscle rupture or septal rupture. Support oxygenation and get an echo now.' },
          { text: 'SL nitroglycerin 0.4 mg for the pulmonary edema', why: 'His BP is 88/56: a nitrate can drop it further. Afterload reduction is coming, but as a titrated drip with an arterial line, after the diagnosis.' },
          { text: 'A 500 mL fluid bolus for the low BP', why: 'His lungs are flooded. More volume raises LA pressure further; this is not hypovolemia.' },
          { text: 'Furosemide 40 mg IV and recheck in an hour', why: 'A diuretic alone misses a surgical emergency and does nothing for the low output. Call now.' }
        ] },
      { label: 'Read the numbers', cue: 'Echo: flail posterior mitral leaflet. A PA catheter is in: PAWP mean 30 mmHg, CI 1.7; SvO₂ RA 61%, PA 62%.' + pawp(true),
        ask: 'What does the PAWP tracing confirm?',
        options: [
          { text: 'Severe acute MR: giant v waves, no O₂ step-up', ok: true, why: 'Blood jets into a small, stiff LA in systole: tall <b>v waves</b>. There is <b>no O₂ step-up</b> from RA to PA, which argues against a septal rupture (left → right shunt). Papillary muscle rupture fits an inferior-posterior MI.' },
          { text: 'Ventricular septal rupture with a left-to-right shunt', why: 'A VSR raises the PA saturation above the RA saturation (O₂ step-up). Here RA and PA are the same.' },
          { text: 'Cardiac tamponade with equalized pressures', why: 'Tamponade gives equal diastolic pressures and a blunted y descent, not giant v waves; the echo shows a flail leaflet.' },
          { text: 'RV infarction with a high RA pressure', why: 'RV infarct: high CVP with clear lungs and a low PAWP. He has a PAWP of 30 and pulmonary edema.' }
        ] },
      { label: 'Unload', cue: 'Intubated. BP 90/58, HR 116. The surgeon is on the way; the OR needs about an hour.',
        vitals: { hr: 116, sbp: 90, dbp: 58, spo2: 93, rr: 18 },
        options: [
          { text: 'IABP plus a nitroprusside drip titrated to the MAP, per order', ok: true, why: 'Lower afterload sends more blood <b>forward</b> instead of back into the LA. The IABP lowers afterload in systole and raises diastolic pressure; nitroprusside adds unloading if the MAP holds.' },
          { text: 'Phenylephrine to bring the SBP above 110', why: 'A pure vasoconstrictor raises afterload: more blood goes backward through the torn valve, and the PAWP climbs.' },
          { text: 'IV metoprolol to slow the HR to 70', why: 'His tachycardia supports output. A β-blocker in cardiogenic shock can push him into arrest.' },
          { text: 'Hold all support until the OR is ready', why: 'He is in cardiogenic shock now. Mechanical and drug support bridge him safely to surgery.' }
        ],
        after: { hr: 108, sbp: 96, dbp: 62, spo2: 95 } },
      { label: 'Check the balloon', cue: 'After IABP insertion his urine output falls from 45 to 8 mL/h. Left radial pulse strong; both legs warm with pulses.',
        options: [
          { text: 'Suspect a low balloon over the renal arteries: check position, notify', ok: true, why: 'A sudden fall in urine output after IABP placement suggests the balloon sits too low and blocks the <b>renal arteries</b>. The tip should sit about 2 cm below the left subclavian artery (2nd–3rd ICS, near the carina, on CXR). Check the X-ray and notify.' },
          { text: 'Give a fluid bolus for prerenal oliguria', why: 'His filling pressures are high. The timing points to the device, not to volume.' },
          { text: 'Increase the nitroprusside to improve kidney flow', why: 'A drug change does not fix a balloon blocking the renal arteries; it may also drop the MAP.' },
          { text: 'Expected after contrast: recheck creatinine tomorrow', why: 'Contrast injury does not drop urine output within minutes of a new device. Act now.' }
        ] },
      { label: 'Definitive fix', cue: 'Balloon repositioned; urine output picks up. BP 100/64, CI 2.0.',
        vitals: { hr: 104, sbp: 100, dbp: 64, spo2: 96, rr: 18 },
        ask: 'What is the definitive treatment?',
        options: [
          { text: 'Emergency mitral valve surgery (repair or replacement)', ok: true, why: 'Papillary muscle rupture with severe acute MR is a <b>surgical emergency</b>; drugs and the IABP only buy time. Transcatheter repair is considered only for selected patients who cannot have surgery.' },
          { text: 'Repeat PCI to restore flow to the papillary muscle', why: 'The muscle is already torn. Reperfusion cannot reattach it.' },
          { text: 'Fibrinolytic therapy to open any residual clot', why: 'No role here, and it would raise bleeding risk before surgery.' },
          { text: 'Diuresis now, then elective valve surgery in 6 weeks', why: 'Severe acute MR in shock rarely survives weeks of medical therapy. He needs surgery now.' }
        ] }
    ],
    summary: 'New murmur + flash pulmonary edema 2–7 days after MI = mechanical complication. <b>Giant v waves</b> without an O₂ step-up = acute MR. Unload (nitroprusside, IABP / MCS), avoid pure vasoconstrictors, and get him to the OR.'
  };

  /* ---------- 9) test ---------- */
  D.quiz = [
    { tag: 'AS + nitrates', plan: [TP.struct, TP.meds, TP.hemo],
      q: 'A patient with severe aortic stenosis (valve area 0.7 cm²) reports chest pressure. BP 108/70 mmHg, HR 92/min. A new order reads: nitroglycerin 0.4 mg SL now. What should the nurse do?',
      options: ['Give it and recheck the BP in 5 minutes', 'Hold it and clarify the order with the provider', 'Give half the dose with the head of bed flat', 'Give it after a 250 mL fluid bolus'], answer: 1,
      why: 'Severe AS is preload-dependent and the outflow is fixed: a nitrate can drop preload and BP suddenly and cause syncope or arrest. Hold and clarify; chest pain in severe AS is treated by the team (oxygen if needed, careful ischemia workup, valve team), not with routine nitrates. A smaller dose or a bolus first does not make it safe.' },
    { tag: 'MS + PAWP', plan: [TP.struct, TP.mHemo, TP.hemo],
      q: 'A patient with severe rheumatic mitral stenosis is in sinus rhythm at 104/min. PAWP 28 mmHg, CI 2.0 L/min/m². Echo: small, underfilled LV with normal function. What does the high PAWP mean here?',
      options: ['The LV is overfilled and needs a diuretic', 'It reflects LA pressure, not LV filling', 'The PA catheter has wedged too far distally', 'There is a large left-to-right shunt at the atria'], answer: 1,
      why: 'The PAWP reflects LA pressure. In MS the narrowed valve keeps a gradient between the LA and the LV in diastole, so the PAWP <b>overestimates</b> LV filling: the LV here is small and underfilled. Tachycardia shortens diastole and raises the gradient, so slowing the HR lowers the PAWP. Chasing the PAWP down with large diuretic doses can drop the cardiac output.' },
    { tag: 'Murmur', plan: [TP.struct, TP.early],
      q: 'A patient has a blowing, high-pitched decrescendo murmur that starts right after S2, heard best at the left sternal border with the patient sitting up and leaning forward. BP 162/48 mmHg. Which lesion fits?',
      options: ['Rheumatic mitral stenosis', 'Aortic regurgitation', 'Aortic stenosis', 'Mitral regurgitation'], answer: 1,
      why: 'An early diastolic decrescendo murmur with a wide pulse pressure (162/48) is chronic aortic regurgitation. MS is a low diastolic rumble at the apex after an opening snap; AS and MR are systolic murmurs.' },
    { tag: 'MS + AF', plan: [TP.struct, TP.dys, TP.meds],
      q: 'A patient with moderate rheumatic mitral stenosis has new atrial fibrillation, now rate-controlled. Which long-term stroke prevention should the nurse anticipate?',
      options: ['Warfarin to an INR of 2.0–3.0', 'Apixaban twice daily', 'Aspirin 81 mg daily', 'No anticoagulant if the CHA₂DS₂-VASc score is low'], answer: 0,
      why: 'Rheumatic moderate or severe MS with AF carries a very high stroke risk regardless of the CHA₂DS₂-VASc score, and DOACs have not been shown to be safe and effective here (the INVICTUS trial favored warfarin). The 2020 ACC/AHA valve guideline recommends a vitamin K antagonist.' },
    { tag: 'After TAVR', plan: [TP.struct, TP.endo, TP.rhythm, TP.pace],
      q: 'The day after transfemoral TAVR, a patient\'s monitor shows a new LBBB, then complete heart block at 38/min. BP 82/48 mmHg; he is dizzy. What is the nurse\'s FIRST action?',
      options: ['Give a 1 L fluid bolus', 'Obtain an urgent echocardiogram', 'Start transcutaneous pacing', 'Check the femoral access site'], answer: 2,
      why: 'The new valve frame can injure the conduction system next to it: LBBB and complete heart block are common after TAVR and can appear days later. Symptomatic complete heart block with hypotension needs pacing now (transcutaneous, then transvenous), then evaluation for a permanent pacemaker. The other actions can follow.' },
    { tag: 'IABP', plan: [TP.struct, TP.mcs, TP.cs],
      q: 'For which patient is an intra-aortic balloon pump contraindicated?',
      options: ['Acute MR from papillary muscle rupture', 'Ventricular septal rupture after MI', 'Cardiogenic shock after anterior STEMI', 'Severe aortic regurgitation from endocarditis'], answer: 3,
      why: 'The balloon inflates in diastole: with an incompetent aortic valve it drives more blood back into the LV. Moderate or severe AR (and aortic dissection) are contraindications. In acute MR and VSR the IABP helps by lowering afterload.' },
    { tag: 'Coarctation', plan: [TP.struct, TP.hemo],
      q: 'A 24-year-old has an arm BP of 172/94 mmHg, a thigh BP of 112/70 mmHg and weak, delayed femoral pulses. Which chest x-ray finding supports the likely diagnosis?',
      options: ['Kerley B lines', 'Widened mediastinum', 'Notching of the lower rib borders', 'A boot-shaped heart with an upturned apex'], answer: 2,
      why: 'High arm and low leg pressures with weak, delayed femoral pulses suggest coarctation of the aorta. Enlarged intercostal collateral arteries erode the underside of the ribs (rib notching). A boot-shaped heart is classic for unrepaired tetralogy of Fallot in children.' },
    { tag: 'Eisenmenger', plan: [TP.struct, TP.family, TP.emerg],
      q: 'A patient with Eisenmenger syndrome from an unrepaired VSD is admitted for a hip fracture repair. Baseline SpO₂ is 84%. Which nursing action is MOST important?',
      options: ['Titrate oxygen to keep SpO₂ above 94%', 'Use air filters on every IV line and remove all bubbles', 'Restrict IV fluids to prevent right heart failure and edema', 'Prepare for phlebotomy because the hematocrit is 62%'], answer: 1,
      why: 'Blood crosses right → left, so venous air or clot can go straight to the brain (paradoxical embolism): use air filters and meticulous line care. These patients also need IV fluids while NPO (dehydration worsens the shunt and hyperviscosity). Their baseline SpO₂ is low and will not reach 94%; routine phlebotomy is avoided (only for hyperviscosity symptoms after fluids).' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Otto CM, Nishimura RA, Bonow RO, et al. 2020 ACC/AHA guideline for the management of patients with valvular heart disease: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2021;143(5):e72-e227.',
      'Stout KK, Daniels CJ, Aboulhosn JA, et al. 2018 AHA/ACC guideline for the management of adults with congenital heart disease: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines. Circulation. 2019;139(14):e698-e800.',
      'Gurvitz M, Krieger EV, Fuller S, et al. 2025 ACC/AHA/HRS/ISACHD/SCAI guideline for the management of adults with congenital heart disease: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2026;153(8):e115-e251. doi:10.1161/CIR.0000000000001402',
      'Wilson WR, Gewitz M, Lockhart PB, et al. Prevention of viridans group streptococcal infective endocarditis: a scientific statement from the American Heart Association. Circulation. 2021;143(20):e963-e978.',
      'Damluji AA, van Diepen S, Katz JN, et al. Mechanical complications of acute myocardial infarction: a scientific statement from the American Heart Association. Circulation. 2021;144(2):e16-e35.',
      'Rao SV, O\'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI guideline for the management of patients with acute coronary syndromes: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2025;151(13):e771-e862.',
      'Isselbacher EM, Preventza O, Hamilton Black J III, et al. 2022 ACC/AHA guideline for the diagnosis and management of aortic disease: a report of the American Heart Association/American College of Cardiology Joint Committee on Clinical Practice Guidelines. Circulation. 2022;146(24):e334-e482.',
      'Kleindorfer DO, Towfighi A, Chaturvedi S, et al. 2021 guideline for the prevention of stroke in patients with stroke and transient ischemic attack: a guideline from the American Heart Association/American Stroke Association. Stroke. 2021;52(7):e364-e467.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.'
    ],
    note: 'Severity thresholds, TAVR vs SAVR by age and risk, TEER and balloon commissurotomy indications, mechanical valve INR goals (2.5 / 3.0), no DOACs with mechanical valves or rheumatic MS + AF, bridging and bioprosthetic / TAVR antithrombotics follow the 2020 ACC/AHA valve guideline. Congenital cards keep to points shared by the 2018 ACHD guideline and its 2025 replacement. Dental prophylaxis follows the 2021 AHA statement; mechanical complications of MI the 2021 AHA statement; PFO closure the 2021 AHA/ASA stroke prevention guideline. Murmur maneuvers are simplified bedside teaching. Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses and thresholds are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
