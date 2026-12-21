/*
 * Heart failure — page data for ShockUI + CardioUI (formats: notes at the top of assets/shock/shock.js and
 * assets/cardio/cardio.js). Fields marked "html" there may contain simple inline HTML.
 * Clinical source of truth: 2022 AHA/ACC/HFSA heart failure guideline (Heidenreich PA, et al.), 2024 ACC Expert Consensus
 * Decision Pathway for treatment of HFrEF (Maddox TM, et al.), 2017 AHA scientific statement on CPR in patients with
 * ventricular assist devices, 2020/2025 AHA CPR & ECC guidelines, and the CCRN Exam Handbook bibliography (Hartjes 2023;
 * Perpetua & Keegan; Johnson 2023 AACN Procedure Manual; Hardin & Kaplow 2025). Test-plan wording in D.exam and quiz `plan`
 * tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, Adult CCRN Test Plan.
 * Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '11. Heart failure' }],
    end: 'Done with heart failure?',
    endLinks: [{ label: 'Related: Cardiomyopathy (dilated, HOCM, Takotsubo)', href: 'cardiomyopathy.html', icon: 'heart' },
      { label: 'Related: Structural heart defects (valve disease, murmurs)', href: 'structural-heart-defects.html', icon: 'heart' },
      { label: 'Related: Lung assessment (crackles, wheeze, percussion)', href: '../pulmonary/lung-assessment.html', icon: 'steth' },
      { label: 'Skill: Heart assessment (S3 gallop, murmurs)', href: 'heart-assessment.html', icon: 'steth' },
      { label: 'Related: Acute pulmonary edema (flash edema, SCAPE, CPAP / BiPAP)', href: '../pulmonary/acute-pulmonary-edema.html', icon: 'lungs' },
      { label: 'Related: Pulmonary hypertension (RV failure, WHO group 2)', href: '../pulmonary/pulmonary-hypertension.html', icon: 'lungs' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Heart Failure',
    lead: 'The pump can\'t keep up: congestion backs up (wet) and perfusion falls (cold). Know the profile, then treat it.',
    eyebrow: 'CCRN test plan · Cardiovascular 11',
    format: { type: 'full', min: 60 },
    hero: ['#0b2545', '#173f73', '#1c7ed6'],
    chips: ['HFrEF: EF ≤ 40%', 'Warm/cold · wet/dry', 'IV loop ≥ home dose', '4 pillars of GDMT', 'Call: +2–3 lb/day or +5 lb/week'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: inside a failing heart', sub: '3D, narrated: weak pump → backup → the body fights back → treatment.', components: ['journey'] },
      { id: 'types', nav: 'HF types', title: 'HF types at a glance', sub: 'Tap a type. "Compare all" puts them side by side.', components: ['classify'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Pick a stage. Tap the numbered chips: left-sided vs right-sided signs.', components: ['bedside'] },
      { id: 'profiles', nav: 'Warm/cold, wet/dry', title: 'Warm or cold? Wet or dry?', sub: 'Tap a box for the numbers and the treatment. Then move the dot on the Starling curve.', components: ['quadrant', 'starling'] },
      { id: 'inside', nav: 'Inside the body', title: 'Inside the body: the vicious cycle', sub: 'Step through the cycle, then tap a drug to see where it breaks it.', components: ['body', 'cycle'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: ADHF priorities and meds', sub: 'Step through care, build the 4 pillars, flip the drug cards.', components: ['steps', 'pillars', 'meds'] },
      { id: 'devices', nav: 'Devices & home', title: 'Devices and going home', sub: 'ICD, CRT and LVAD basics. Then teach: zones and the daily-weight rule.', components: ['devices', 'zones'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? ADHF simulator', sub: 'Two decompensated patients. Every choice changes the monitor.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-hf.html?embed=1',
    href: 'journey-hf.html',
    title: '3D animation: inside a failing heart',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    hf: 'Heart failure',
    cs: 'Cardiogenic shock',
    cm: 'Cardiomyopathy',
    dys: 'Dysrhythmias',
    ape: 'Acute pulmonary edema',
    fe: 'Fluid and electrolyte imbalances',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    mMcs: 'mechanical circulatory support devices',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    nippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    fluid: 'Manage patient fluid and electrolyte balance',
    resp: 'Evaluate patient’s response to interventions',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    family: 'Provide patient and family-centered care',
    learn: 'Facilitation of Learning'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['11. ' + TP.hf, '8. ' + TP.cs, '9. ' + TP.cm, '10. ' + TP.dys] },
      { label: 'Respiratory · Multisystem', icon: 'lungs', items: ['1. ' + TP.ape, '8. ' + TP.fe] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.early, TP.rhythm] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mMcs, TP.mHemo, TP.nippv, TP.meds] },
      { label: 'General · Professional caring', icon: 'star', items: [TP.fluid, TP.resp, TP.family, 'E. ' + TP.learn] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Cardiovascular is 13% of the exam.'
  };

  /* ---------- 2) HF types at a glance ---------- */
  D.classify = {
    label: 'Ways to classify heart failure',
    sets: [
      { id: 'ef', label: 'By EF', sub: 'echo', icon: 'heart',
        rows: [{ key: 'ef', label: 'LVEF' }, { key: 'prob', label: 'Main problem' }, { key: 'heart', label: 'The heart' }, { key: 'tx', label: 'Proven therapy' }],
        items: [
          { id: 'hfref', label: 'HFrEF: reduced EF', short: 'HFrEF', sub: '≤ 40%', sev: 'critical', vis: { type: 'ef', ef: 0.28, wall: 'thin', note: 'Dilated, weak squeeze' },
            text: '"Systolic" HF: the LV <b>can\'t squeeze</b>. Most of the drug evidence is here.',
            rows: { ef: '<b>≤ 40%</b>', prob: 'Pumping (systolic)', heart: 'Dilated LV, thin walls; S3', tx: '<b>4 pillars of GDMT</b> (ARNI/ACEi/ARB, β-blocker, MRA, SGLT2i) + diuretic for congestion; ICD / CRT if EF stays ≤ 35%' } },
          { id: 'hfmref', label: 'HFmrEF: mildly reduced EF', short: 'HFmrEF', sub: '41–49%', sev: 'moderate', vis: { type: 'ef', ef: 0.45, wall: 'normal', note: 'In between' },
            text: 'In between: often behaves like HFrEF. Recheck the EF; it may drift.',
            rows: { ef: '<b>41–49%</b>', prob: 'Mixed', heart: 'Mildly reduced squeeze', tx: 'SGLT2i; consider the HFrEF drugs (weaker evidence); diuretic for congestion' } },
          { id: 'hfpef', label: 'HFpEF: preserved EF', short: 'HFpEF', sub: '≥ 50%', sev: 'severe', vis: { type: 'ef', ef: 0.6, wall: 'thick', note: 'Thick, stiff: fills poorly' },
            text: '"Diastolic" HF: squeezes fine, but the <b>stiff LV can\'t relax and fill</b>. Older adults, HTN, obesity, diabetes, AF.',
            rows: { ef: '<b>≥ 50%</b> + HF signs + ↑ filling pressure / BNP', prob: 'Filling (diastolic)', heart: 'Thick, stiff LV; S4; big LA', tx: 'Diuretic for congestion, <b>SGLT2i</b>; control BP, rate / rhythm of AF, weight' } },
          { id: 'hfimpef', label: 'HFimpEF: improved EF', short: 'HFimpEF', sub: '→ > 40%', sev: 'normal', vis: { type: 'ef', ef: 0.48, from: 0.3, wall: 'normal', note: 'Was ≤ 40%, now > 40%' },
            text: 'EF was ≤ 40% and <b>recovered to &gt; 40%</b> on treatment. Not "cured".',
            rows: { ef: 'Previous ≤ 40%, now <b>&gt; 40%</b>', prob: 'Recovered pumping', heart: 'Reverse remodeling', tx: '<b>Keep GDMT going</b>: stopping it can make the EF fall again' } }
        ] },
      { id: 'side', label: 'Left vs right', sub: 'where it backs up', icon: 'lungs',
        rows: [{ key: 'backs', label: 'Backs up into' }, { key: 'signs', label: 'Signs' }, { key: 'cause', label: 'Common cause' }, { key: 'pressure', label: 'Pressures' }],
        items: [
          { id: 'left', label: 'Left-sided HF', short: 'Left', sub: 'lungs', sev: 'severe', vis: { type: 'side', side: 'left' },
            text: 'Left = <b>Lungs</b>. The LV fails → pressure backs up through the LA into the pulmonary veins.',
            rows: { backs: '<b>Lungs</b> (pulmonary congestion)', signs: 'Dyspnea, orthopnea, PND, crackles, S3, cough, <b>pink frothy sputum</b>, ↓ SpO₂', cause: 'MI / CAD, HTN, valve disease, cardiomyopathy', pressure: '<b>↑ PAWP</b> (&gt; 18 mmHg)' } },
          { id: 'right', label: 'Right-sided HF', short: 'Right', sub: 'body', sev: 'moderate', vis: { type: 'side', side: 'right' },
            text: 'Right = <b>Rest of the body</b>. The RV fails → pressure backs up into the veins, liver, gut and legs.',
            rows: { backs: '<b>Systemic veins</b>', signs: '<b>JVD</b>, hepatojugular reflux, dependent edema, ascites, hepatomegaly, RUQ pain, anorexia, weight gain', cause: '<b>Left HF (most common)</b>, pulmonary HTN, COPD (cor pulmonale), RV infarct, PE', pressure: '<b>↑ CVP / RAP</b>' } },
          { id: 'both', label: 'Biventricular HF', short: 'Both', sub: 'lungs + body', sev: 'critical', vis: { type: 'side', side: 'both' },
            text: 'Long-standing left HF → pulmonary HTN → the RV fails too.',
            rows: { backs: 'Lungs <b>and</b> systemic veins', signs: 'Crackles + JVD + edema + ascites', cause: 'Advanced HF of any cause', pressure: '↑ PAWP and ↑ CVP' } }
        ] },
      { id: 'course', label: 'Acute vs chronic', sub: 'time course', icon: 'clock',
        rows: [{ key: 'what', label: 'What' }, { key: 'look', label: 'Looks like' }, { key: 'do', label: 'Priority' }],
        items: [
          { id: 'chronic', label: 'Chronic HF', short: 'Chronic', sub: 'stable', sev: 'mild', vis: { type: 'course', mode: 'chronic' },
            text: 'Stable symptoms over months on oral meds.',
            rows: { what: 'Compensated: neurohormones in check (for now)', look: 'Dry weight, stable NYHA class', do: '<b>GDMT</b> titration, self-care, devices' } },
          { id: 'acute', label: 'Acute decompensated HF (ADHF)', short: 'ADHF', sub: 'hours–days', sev: 'critical', vis: { type: 'course', mode: 'acute' },
            text: 'New or worsening symptoms that need urgent (often IV) therapy. Most are "<b>warm and wet</b>".',
            rows: { what: 'Decompensation, or de novo acute HF', look: 'Congestion ± low output: weight ↑, dyspnea, crackles, edema', do: '<b>Profile it</b> (warm/cold, wet/dry), relieve congestion, protect perfusion, find the trigger' } }
        ] },
      { id: 'stage', label: 'Stages + NYHA', sub: 'A–D · I–IV', icon: 'list',
        rows: [{ key: 'who', label: 'Who' }, { key: 'goal', label: 'Goal' }],
        ladder: { title: 'NYHA class (symptoms; can go up or down)',
          pairs: [
            { id: 'n1', label: 'I', text: 'No limits: ordinary activity is fine' },
            { id: 'n2', label: 'II', text: 'Slight limits: ordinary activity → symptoms' },
            { id: 'n3', label: 'III', text: 'Marked limits: less than ordinary activity → symptoms' },
            { id: 'n4', label: 'IV', text: 'Symptoms at rest; any activity = discomfort' }
          ],
          map: { a: [], b: [], c: ['n1', 'n2', 'n3', 'n4'], d: ['n4'] },
          note: 'ACC/AHA stages only move forward (you never go back to stage B). NYHA class changes with treatment.' },
        items: [
          { id: 'a', label: 'Stage A: at risk', short: 'A', sub: 'at risk', sev: 'normal', text: 'No symptoms, normal heart: <b>risk factors</b> only.',
            rows: { who: 'HTN, diabetes, obesity, CAD, cardiotoxic drugs, family history of cardiomyopathy', goal: 'Treat risk factors: BP, glucose (SGLT2i in diabetes), lipids, exercise' } },
          { id: 'b', label: 'Stage B: pre-HF', short: 'B', sub: 'structure ↑', sev: 'mild', text: 'No symptoms, but the <b>heart is already changed</b>.',
            rows: { who: 'Old MI, low EF, LVH, valve disease, or ↑ filling pressure / BNP', goal: 'ACEi (ARB) + β-blocker if EF ≤ 40%; ICD if EF ≤ 30% after MI' } },
          { id: 'c', label: 'Stage C: symptomatic HF', short: 'C', sub: 'symptoms', sev: 'severe', text: 'Current or <b>past HF symptoms</b>. NYHA I–IV.',
            rows: { who: 'Most ICU HF patients', goal: '<b>GDMT</b> by EF type, diuretics, devices, self-care teaching' } },
          { id: 'd', label: 'Stage D: advanced HF', short: 'D', sub: 'advanced', sev: 'critical', text: 'Symptoms at rest, repeated admissions <b>despite GDMT</b>.',
            rows: { who: 'Inotrope-dependent, intolerant of GDMT, recurrent ICD shocks', goal: 'Advanced therapies (LVAD, transplant), palliative care, goals-of-care talk' } }
        ] }
    ],
    note: 'Definitions: 2022 AHA/ACC/HFSA guideline. HFpEF needs evidence of ↑ filling pressure (e.g., natriuretic peptides, echo, PAWP).'
  };

  /* ---------- 3) bedside ---------- */
  var WT_TILE = { key: 'wt', label: 'Weight Δ', unit: 'kg', fmt: function (r) { return (r > 0.05 ? '+' : r < -0.05 ? '−' : '') + Math.abs(r).toFixed(1); } };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 94, critLo: 90 },
    rr: { lo: 12, hi: 20, critLo: 8, critHi: 29 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    pp: { lo: 30, critLo: 20 },
    uo: { lo: 30, critLo: 20 },
    lact: { hi: 2, critHi: 4 },
    wt: { hi: 0.9, critHi: 2 },
    cvp: { lo: 2, hi: 8, critHi: 14 }, pawp: { lo: 8, hi: 12, critHi: 18 }, ci: { lo: 2.5, hi: 4.0, critLo: 2.2 }, svr: { lo: 800, hi: 1200 }
  };
  D.bedside = {
    stageTitle: 'Stage',
    infoTitle: 'what you find',
    monitorTitle: 'ICU · Bed 7',
    bagLabel: 'D5W',
    mapTarget: 65,
    teaching: '<b>Profile every HF patient:</b> wet? (congestion) and cold? (low perfusion). Weight gain and orthopnea come <b>before</b> crackles. Cool skin, a narrow pulse pressure, confusion and ↓ urine mean <b>cold</b>: call early.',
    pearls: [
      { icon: 'lungs', text: '<b>Left = Lungs:</b> dyspnea, orthopnea, PND, crackles, S3, pink frothy sputum, ↓ SpO₂.' },
      { icon: 'user', text: '<b>Right = Rest of body:</b> JVD, hepatojugular reflux, edema, ascites, hepatomegaly.' },
      { icon: 'pulse', text: '<b>Proportional pulse pressure</b> (SBP − DBP) ÷ SBP &lt; 25% ≈ CI &lt; 2.2: cold.' }
    ],
    extras: ['pp', 'uo', WT_TILE, 'lact'],
    hemo: { title: 'PA catheter (if placed)', keys: ['cvp', 'pawp', 'ci', 'svr'] },
    ranges: RANGES,
    infoRows: [{ key: 'profile', label: 'Profile' }, { key: 'bnp', label: 'NT-proBNP' }, { key: 'cxr', label: 'Chest x-ray' }, { key: 'heart', label: 'Heart sounds' }, { key: 'priority', label: 'Priority' }],
    stages: [
      { id: 'comp', label: 'Compensated chronic HFrEF', short: 'Compensated', col: 'Comp.', sub: 'warm & dry', sev: 'normal',
        vitals: { hr: 74, sbp: 108, dbp: 68, spo2: 96, rr: 16, temp: 36.8, pleth: 0.85, rhythm: 'sinus', uo: 60, wt: 0, lact: 1.0, cvp: 6, pawp: 12, ci: 2.5, svr: 1250 },
        patient: { pallor: 0.15, sweat: 0, mental: 0, neck: 0, urine: 0.55, conc: 0.25, edema: 0, crackles: 0, rr: 16 },
        info: { profile: 'Warm & dry (A)', bnp: '900 pg/mL (his baseline)', cxr: 'Cardiomegaly, clear lungs', heart: 'Soft S3 possible', priority: 'GDMT, daily weights, teach' } },
      { id: 'cong', label: 'Creeping congestion', short: 'Congested', col: 'Cong.', sub: 'getting wet', sev: 'moderate',
        vitals: { hr: 92, sbp: 132, dbp: 82, spo2: 92, rr: 22, temp: 36.9, pleth: 0.8, rhythm: 'sinus', uo: 35, wt: 2.4, lact: 1.3, cvp: 12, pawp: 22, ci: 2.3, svr: 1450 },
        patient: { pallor: 0.25, sweat: 0.2, mental: 0, neck: 0.6, urine: 0.4, conc: 0.4, edema: 0.6, crackles: 0.4, rr: 22 },
        info: { profile: 'Warm & wet (B)', bnp: '4,800 pg/mL (↑↑)', cxr: 'Cephalization, Kerley B lines, effusions', heart: 'S3 gallop', priority: 'IV loop diuretic, strict I&O, daily weight' } },
      { id: 'flash', label: 'Acute pulmonary edema', short: 'Pulm. edema', col: 'Edema', sub: 'warm & wet', sev: 'severe',
        vitals: { hr: 118, sbp: 186, dbp: 104, spo2: 84, rr: 34, temp: 37.0, pleth: 0.7, rhythm: 'sinus', uo: 25, wt: 3.0, lact: 1.8, cvp: 14, pawp: 30, ci: 2.6, svr: 1900 },
        patient: { pallor: 0.35, sweat: 0.9, cyan: 0.25, mental: 1, neck: 0.7, urine: 0.35, conc: 0.45, edema: 0.6, crackles: 1, rr: 34 },
        info: { profile: 'Warm & wet (B), hypertensive', bnp: '9,600 pg/mL', cxr: 'Bilateral "bat-wing" edema', heart: 'S3, tachycardic', priority: 'Upright, NIPPV, IV nitro + loop diuretic' } },
      { id: 'cold', label: 'Cold & wet: low output', short: 'Cold & wet', col: 'Cold', sub: 'shock risk', sev: 'critical',
        vitals: { hr: 116, sbp: 86, dbp: 70, spo2: 89, rr: 28, temp: 36.2, pleth: 0.35, rhythm: 'sinus', uo: 12, wt: 3.4, lact: 3.6, cvp: 17, pawp: 28, ci: 1.6, svr: 2100 },
        patient: { pallor: 0.75, mottle: 0.45, sweat: 0.5, cyan: 0.3, mental: 2, neck: 0.9, urine: 0.15, conc: 0.75, edema: 0.8, crackles: 0.8, rr: 28 },
        info: { profile: 'Cold & wet (C)', bnp: '14,000 pg/mL', cxr: 'Edema, effusions', heart: 'S3; pulsus alternans', priority: 'Inotrope, hold β-blocker, shock team / MCS' } }
    ],
    signs: [
      { label: 'Fatigue, dyspnea on exertion', from: 0, early: true },
      { label: 'Weight gain, orthopnea, PND', from: 1, early: true },
      { label: 'JVD, edema, crackles, S3', from: 1 },
      { label: 'SpO₂ < 90%, pink frothy sputum', from: 2 },
      { label: 'Cool skin, narrow PP, ↓UO, confusion', from: 3, late: true }
    ],
    zoom: [
      { label: 'Face + neck', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Chest + arm', icon: 'heart', viewBox: '220 140 150 112' }
    ],
    hotspots: [
      { id: 'breath', x: 338, y: 112, ax: 276, ay: 178, icon: 'lungs', title: 'Breathing: dyspnea, orthopnea, PND', short: 'Dyspnea',
        look: ['Orthopnea: how many pillows? (more = worse)', 'PND: wakes up gasping 1–2 h after lying down', 'Tripod, 2–3 word sentences = distress'],
        now: ['Dyspnea on stairs only, 1 pillow', '3 pillows, woke up gasping (PND)', 'Bolt upright, can\'t lie flat, 2-word sentences', 'Tachypneic, tiring'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'steth', title: 'Lungs: crackles, sputum, SpO₂', short: 'Crackles',
        look: ['Crackles from the bases up (left-sided)', 'Pink frothy sputum = alveolar edema', 'SpO₂ < 90% / ↑ work of breathing → NIPPV'],
        now: ['Clear', 'Fine crackles at the bases', 'Crackles to the apices, pink frothy sputum', 'Crackles halfway up'] },
      { id: 's3', x: 236, y: 300, ax: 258, ay: 205, icon: 'heart', title: 'Heart sounds: S3, S4', short: 'S3',
        look: ['S3 ("Ken-tuck-y") = volume overload, ↑ filling pressure (HFrEF)', 'S4 ("Ten-nes-see") = stiff LV (HFpEF, HTN)', 'New murmur: MR from a dilated LV'],
        now: ['Soft S3', 'S3 gallop', 'S3, tachycardic', 'S3; pulse strength alternates (pulsus alternans)'] },
      { id: 'jvd', x: 196, y: 228, ax: 210, ay: 174, icon: 'user', title: 'JVD + hepatojugular reflux', short: 'JVD',
        look: ['HOB 30–45°: JVD > 3 cm above the sternal angle = ↑ CVP', 'Hepatojugular reflux: press RUQ 10 s → neck veins rise and stay up', 'Right-sided (systemic) congestion'],
        now: ['Flat at 45°', 'JVD to the jaw at 45°; HJR positive', 'JVD', 'JVD, HJR positive'] },
      { id: 'liver', x: 306, y: 300, ax: 300, ay: 236, icon: 'gi', title: 'Abdomen: liver, ascites', short: 'Liver',
        look: ['Hepatomegaly, RUQ tenderness', 'Ascites: girth ↑, fluid wave', 'Gut edema: anorexia, nausea, early fullness, poor oral med absorption'],
        now: ['Normal', 'Mild RUQ fullness, poor appetite', 'Liver edge 3 cm below the costal margin', 'Tender liver, ascites; LFTs rising (congestion + low flow)'] },
      { id: 'edema', x: 520, y: 300, ax: 566, ay: 218, icon: 'legs', title: 'Edema', short: 'Edema',
        look: ['Dependent: ankles, shins; sacrum if in bed', 'Grade pitting 1+ to 4+', 'Plus scrotal / abdominal wall edema = anasarca'],
        now: ['Trace ankle edema', '2+ pitting to the shins, sacral edema', '2+ pitting', '3+ pitting to the knees, sacral'] },
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin + extremities: warm or cold?', short: 'Warm/cold',
        look: ['Warm, pink = perfused', 'Cool, mottled knees, slow cap refill = cold (low output)', 'Narrow pulse pressure, weak / alternating pulse'],
        now: ['Warm, pink', 'Warm', 'Warm, sweaty', 'Cool, mottled knees, cap refill 4 s'] },
      { id: 'mental', x: 150, y: 78, ax: 190, ay: 116, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['Anxiety from air hunger', 'New confusion / sleepiness = ↓ brain perfusion (cold) or ↑ CO₂', 'Fatigue, poor concentration'],
        now: ['Alert, oriented', 'Alert, a bit anxious', 'Anxious, frightened', 'Confused, sleepy'] },
      { id: 'urine', x: 470, y: 330, ax: 396, ay: 330, icon: 'drop', title: 'Urine output', short: 'Urine',
        look: ['↓ renal perfusion → RAAS → Na⁺/water kept', 'Goal ≥ 0.5 mL/kg/h; after IV loop diuretic expect a brisk response', 'Rising Cr: congestion ("venous") or low output (cold)'],
        now: ['60 mL/h', '35 mL/h, concentrated', '25 mL/h', '12 mL/h, dark; Cr 2.1 (baseline 1.2)'] },
      { id: 'weight', x: 500, y: 52, icon: 'scale', title: 'Daily weight', short: 'Weight',
        look: ['Best early marker of fluid: 1 kg ≈ 1 L retained', 'Same scale, same time, after voiding, before breakfast', 'Call: +2–3 lb (1 kg) in a day or +5 lb (2 kg) in a week'],
        now: ['At dry weight', '+2.4 kg in 5 days', '+3 kg', '+3.4 kg'] },
      { id: 'bnp', x: 580, y: 52, icon: 'flask', title: 'BNP / NT-proBNP', short: 'BNP',
        look: ['Released by stretched ventricles: higher = more wall stress', 'BNP < 100 or NT-proBNP < 300 pg/mL makes acute HF unlikely', 'Falsely ↑ in renal failure; ↓ in obesity. On sacubitril/valsartan trend <b>NT-proBNP</b> (BNP rises with the drug)'],
        now: ['900 (baseline)', '4,800', '9,600', '14,000'] }
    ]
  };

  /* ---------- 4) warm/cold, wet/dry ---------- */
  D.quadrant = {
    x: { label: 'Wet = congestion', lo: 'Dry', hi: 'Wet', cut: 'PAWP > 18' },
    y: { label: 'Cold = low perfusion', hi: 'Warm', lo: 'Cold', cut: 'CI < 2.2' },
    start: 'ww',
    items: [
      { id: 'wd', pos: 'wd', letter: 'A', label: 'Warm & dry', share: 'compensated', sev: 'normal',
        hemo: [{ k: 'CI', v: '≥ 2.2', dir: 'nl' }, { k: 'PAWP', v: '≤ 18', dir: 'nl' }, { k: 'SVR', v: 'normal', dir: 'nl' }],
        signs: ['No congestion, good perfusion', 'Stable weight, NYHA I–II'],
        tx: ['<b>Optimize GDMT</b>', 'Teach: daily weights, sodium, meds'],
        note: 'The goal profile for every HF patient at discharge.' },
      { id: 'ww', pos: 'ww', letter: 'B', label: 'Warm & wet', share: 'most common (~ 2/3)', sev: 'moderate',
        hemo: [{ k: 'CI', v: '≥ 2.2', dir: 'nl' }, { k: 'PAWP', v: '> 18', dir: 'up' }, { k: 'SVR', v: 'nl / ↑', dir: 'up' }],
        signs: ['Orthopnea, PND, crackles, S3', 'JVD, HJR, edema, ascites, weight ↑', 'Warm skin, normal pulse pressure; BP often high'],
        tx: ['<b>IV loop diuretic</b> (≥ home oral dose)', '<b>Vasodilator</b> (IV NTG; nitroprusside) if BP is high', 'O₂ / NIPPV for distress or SpO₂ &lt; 90%'],
        avoid: ['Fluids', 'Inotropes: perfusion is fine'],
        note: 'Hypertensive "flash" pulmonary edema lives here: afterload is the problem → vasodilate fast.' },
      { id: 'cd', pos: 'cd', letter: 'L', label: 'Cold & dry', share: 'least common', sev: 'mild',
        hemo: [{ k: 'CI', v: '< 2.2', dir: 'down' }, { k: 'PAWP', v: '≤ 18', dir: 'down' }, { k: 'SVR', v: '↑', dir: 'up' }],
        signs: ['Fatigue, cool extremities, ↓ UO, dizziness', 'No crackles, flat neck veins', 'Often over-diuresed or under-filled'],
        tx: ['<b>Cautious fluid challenge</b> if filling is low; reassess', 'Hold / reduce diuretics and vasodilators', 'Inotrope if still low output'],
        note: 'Check for over-diuresis: ↑ BUN/Cr, orthostatic BP, weight below dry weight.' },
      { id: 'cw', pos: 'cw', letter: 'C', label: 'Cold & wet', share: 'highest risk', sev: 'critical',
        hemo: [{ k: 'CI', v: '< 2.2', dir: 'down' }, { k: 'PAWP', v: '> 18', dir: 'up' }, { k: 'SVR', v: '↑↑', dir: 'up' }],
        signs: ['Congestion <b>plus</b> cool, mottled skin', 'Narrow pulse pressure, ↓ UO, confusion, ↑ lactate, ↑ Cr', 'Low or "normal" BP from ↑ SVR'],
        tx: ['<b>Inotrope</b>: dobutamine or milrinone', 'Vasopressor (norepinephrine) if MAP &lt; 65', 'Diurese once perfusion improves', '<b>Shock team</b>: PA catheter, MCS (IABP, Impella, ECMO)'],
        avoid: ['Starting / continuing β-blocker', 'Vasodilators if hypotensive', 'Fluid boluses'],
        note: 'This is cardiogenic shock or about to be. Escalate early.' }
    ],
    clues: [
      { title: 'Wet? (congestion)', icon: 'drop', sev: 'info', items: ['<b>Orthopnea</b> (most sensitive symptom)', 'JVD, hepatojugular reflux', 'Edema, ascites, weight gain', 'Crackles, S3 (crackles can be absent in chronic HF)'] },
      { title: 'Cold? (low perfusion)', icon: 'thermo', sev: 'critical', items: ['Cool, mottled extremities', '<b>Narrow pulse pressure</b> (proportional PP &lt; 25%)', 'Confusion, sleepiness, ↓ UO', '↑ lactate, ↑ Cr; low BP (late), pulsus alternans'] }
    ],
    gameTitle: 'Sort the patient',
    cases: [
      { text: 'BP 194/108, HR 112, RR 32, SpO₂ 86%. Crackles to the apices, pink frothy sputum. Skin warm and sweaty.', answer: 'ww', why: 'Congested with good perfusion (high BP, warm). Upright, NIPPV, IV nitroglycerin, IV loop diuretic.' },
      { text: 'BP 84/70, HR 118. Cool mottled knees, new confusion, UO 10 mL/h. JVD, crackles, 3+ edema. Lactate 3.8.', answer: 'cw', why: 'Narrow pulse pressure (14), cool, confused, oliguric = cold; JVD, crackles, edema = wet. Inotrope, shock team.' },
      { text: 'Day 4 of diuresis: BP 92/60 (dizzy when standing), HR 104, flat neck veins, clear lungs, no edema. BUN 48, Cr 2.0 (baseline 1.1). Weight 2 kg below dry weight.', answer: 'cd', why: 'Over-diuresed: dry and under-perfused. Hold the diuretic, cautious fluid per orders, recheck.' },
      { text: 'Clinic follow-up: BP 112/70, HR 68, walks 2 blocks without symptoms, at dry weight, warm, no JVD or edema.', answer: 'wd', why: 'Compensated. Keep titrating GDMT and keep teaching.' },
      { text: 'BP 138/86, HR 96, warm hands. Slept in a chair for 3 nights, +2.5 kg, JVD, 2+ edema, bibasilar crackles.', answer: 'ww', why: 'Wet (orthopnea, weight, JVD, edema) with good perfusion. IV loop diuretic ≥ home dose; strict I&O.' },
      { text: 'PA catheter: CI 1.8, PAWP 26, SVR 1900, CVP 16. SBP 96, cool feet.', answer: 'cw', why: 'CI &lt; 2.2 (cold) with PAWP &gt; 18 (wet) and high SVR. Inotrope ± afterload reduction if BP allows.' }
    ]
  };
  D.starling = {
    x: { label: 'Preload (PAWP, mmHg)', short: 'PAWP', unit: 'mmHg', max: 36, min: 4, cut: 18, cutLabel: '18' },
    y: { label: 'Cardiac index', short: 'CI', unit: 'L/min/m²', max: 5.5, cut: 2.2, cutLabel: 'CI 2.2' },
    family: { max: [1.9, 2.6, 3.2, 3.8, 4.4], k: 7 },
    normal: 4, normalLabel: 'Normal heart',
    labels: { warm: 'Warm', cold: 'Cold', wet: 'wet', dry: 'dry' },
    starts: [
      { id: 'ww', label: 'Warm & wet', p: 1, x: 28, text: 'Failing heart (red curve: flat and low). Lots of preload, little extra output: <b>congested</b>, still perfused.' },
      { id: 'cw', label: 'Cold & wet', p: 0, x: 28, text: 'Very weak pump: even at PAWP 28 the CI is &lt; 2.2. <b>Cold and wet.</b> Diuretics alone won\'t fix the output.' }
    ],
    actions: [
      { id: 'diur', label: 'Loop diuretic', icon: 'drop', dx: -8, text: '↓ preload: the dot slides <b>left</b> along the same curve. Big drop in PAWP, small drop in CI on a flat curve.' },
      { id: 'vaso', label: 'Vasodilator', icon: 'syringe', dp: 1, dx: -5, text: '↓ preload <b>and</b> ↓ afterload: the heart ejects more easily, so you jump to a <b>higher curve</b> and slide left.' },
      { id: 'ino', label: 'Inotrope', icon: 'heart', dp: 1, dx: -3, text: '↑ contractility: <b>up</b> to a higher curve (more output at the same filling).' },
      { id: 'fluid', label: 'Fluid bolus', icon: 'drop', dx: 6, text: '↑ preload: slides <b>right</b>. On a flat, failing curve that adds congestion, not output.' },
      { id: 'reset', label: 'Reset', icon: 'refresh', reset: true, text: '' }
    ]
  };

  /* ---------- 5) inside the body ---------- */
  D.body = { gauge: false, baseline: { hr: 75, sv: 70, svr: 1100, map: 90 }, steps: [
    { title: '1 · The pump is injured', text: 'MI, HTN, cardiomyopathy, valve disease: <b>↓ contractility → ↓ SV → ↓ CO</b>.',
      parts: ['heart'], state: { gauge: 0.45, hr: 78, contractility: 0.4 },
      labels: [{ part: 'heart', text: 'Weak squeeze, ↓ SV' }],
      heart: { hr: 78, sv: 48, svr: 1150, map: 80 } },
    { title: '2 · SNS switches on', text: 'Baroreceptors sense ↓ BP → <b>↑ HR, ↑ contractility, vasoconstriction</b>. Helps today, toxic long term.',
      parts: ['baro', 'brain', 'adrenalM', 'aorta'], state: { gauge: 0.5, hr: 98, constrict: 0.6, contractility: 0.5, signals: ['sns'] },
      labels: [{ part: 'baro', text: '↓ BP sensed' }, { part: 'adrenalM', text: 'Norepi ↑' }],
      heart: { hr: 98, sv: 50, svr: 1500, map: 88 } },
    { title: '3 · RAAS', text: 'Kidneys sense ↓ flow → renin → <b>angiotensin II</b> (squeezes vessels) → <b>aldosterone</b> (keeps Na⁺ + water, wastes K⁺, scars the heart).',
      parts: ['kidneys', 'adrenalC', 'lungs'], state: { gauge: 0.68, hr: 98, constrict: 0.8, contractility: 0.5, signals: ['raas'] },
      labels: [{ part: 'kidneys', text: 'Renin' }, { part: 'adrenalC', text: 'Aldosterone' }],
      heart: { hr: 98, sv: 50, svr: 1650, map: 92 } },
    { title: '4 · ADH', text: 'Pituitary releases ADH: more <b>water kept</b> → dilutional <b>hyponatremia</b> (Na⁺ &lt; 135 = worse prognosis).',
      parts: ['pituitary', 'kidneys'], state: { gauge: 0.8, hr: 98, constrict: 0.8, contractility: 0.5, signals: ['adh'] },
      labels: [{ part: 'pituitary', text: 'ADH' }, { part: 'kidneys', text: 'H₂O kept, ↓ Na⁺' }],
      heart: { hr: 98, sv: 50, svr: 1650, map: 92 } },
    { title: '5 · Overloaded', text: '<b>↑ Preload</b> (fluid) + <b>↑ afterload</b> (squeeze) → congestion in lungs and veins; wall stress and O₂ demand ↑.',
      parts: ['lungs', 'veins', 'liver', 'heart'], state: { gauge: 0.95, hr: 108, constrict: 0.9, contractility: 0.45, congestion: 1, enlarged: 0.5, signals: ['sns', 'raas', 'adh'] },
      labels: [{ part: 'lungs', text: 'Pulmonary congestion' }, { part: 'liver', text: 'Congested liver' }, { part: 'veins', text: '↑ CVP, edema' }],
      heart: { hr: 108, sv: 42, svr: 1800, map: 88 } },
    { title: '6 · Remodeling', text: 'The LV <b>dilates, thins and scars</b> (fibrosis): EF falls further → ↓ CO → the cycle spins faster.',
      parts: ['heart'], state: { gauge: 0.95, hr: 112, constrict: 0.9, contractility: 0.3, congestion: 1, enlarged: 1, fail: true, signals: ['sns', 'raas', 'adh'] },
      labels: [{ part: 'heart', text: 'Dilated, fibrotic LV' }],
      heart: { hr: 112, sv: 34, svr: 1900, map: 80 } },
    { title: '7 · Break the cycle', text: '<b>GDMT</b> blocks SNS (β-blocker), RAAS (ARNI / ACEi / ARB, MRA) and adds SGLT2i; diuretics drain the fluid → <b>reverse remodeling</b>.',
      parts: ['heart', 'kidneys'], state: { gauge: 0.55, hr: 72, constrict: 0.2, contractility: 0.7, congestion: 0.1, enlarged: 0.4 },
      labels: [{ part: 'heart', text: 'EF can improve' }, { part: 'kidneys', text: 'Na⁺ + water out' }],
      heart: { hr: 72, sv: 60, svr: 1150, map: 82 } }
  ] };
  D.cycle = {
    label: 'The neurohormonal vicious cycle of heart failure',
    intro: 'Every "fix" the body makes adds load to a weak pump. GDMT cuts the loop in several places at once.',
    center: { title: 'Natriuretic|peptides', sub: 'BNP: the body\'s|own brake' },
    nodes: [
      { id: 'co', label: '↓ Cardiac output', sub: 'weak pump' },
      { id: 'sns', label: 'SNS ↑', sub: '↑ HR, vasoconstriction' },
      { id: 'raas', label: 'RAAS ↑', sub: 'Ang II + aldosterone' },
      { id: 'adh', label: 'ADH ↑', sub: 'water kept, ↓ Na⁺' },
      { id: 'load', label: '↑ Preload + afterload', sub: 'congestion, wall stress' },
      { id: 'remodel', label: 'Remodeling', sub: 'dilation, fibrosis' }
    ],
    breakLabel: 'Break the cycle: tap a drug',
    hint: 'Each drug shows where it cuts the loop. "4 pillars" shows them all at once.',
    pillarsLabel: '4 pillars together',
    pillarsText: 'Started together (or in quick sequence), the 4 pillars cut CV death and HF admissions far more than any one drug: about a 60% relative reduction vs older ACEi/ARB + β-blocker therapy.',
    breakers: [
      { id: 'bb', label: 'β-blocker', group: 'pillar', at: ['sns', 'remodel'], tag: '↓ mortality', short: 'blocks the SNS, slows HR, reverses remodeling',
        text: 'Carvedilol, metoprolol <b>succinate</b>, bisoprolol only. Blocks chronic SNS toxicity, slows HR (longer filling), improves EF over months. Start low, go slow; <b>not</b> while cold or in shock.' },
      { id: 'arni', label: 'ARNI', group: 'pillar', at: ['raas', 'center', 'remodel'], tag: '↓ mortality', short: 'blocks RAAS and boosts natriuretic peptides',
        text: 'Sacubitril/valsartan: valsartan blocks angiotensin II; sacubitril blocks <b>neprilysin</b>, the enzyme that breaks down natriuretic peptides → more vasodilation and natriuresis. Preferred over ACEi/ARB.' },
      { id: 'acei', label: 'ACEi / ARB', at: ['raas', 'remodel'], tag: '↓ mortality', short: 'blocks angiotensin II',
        text: 'Use when an ARNI is not possible. ↓ Ang II → ↓ afterload, ↓ aldosterone, less remodeling.' },
      { id: 'mra', label: 'MRA', group: 'pillar', at: ['raas', 'remodel'], tag: '↓ mortality', short: 'blocks aldosterone (Na⁺ retention, fibrosis)',
        text: 'Spironolactone, eplerenone: block aldosterone → less Na⁺/water retention, less fibrosis, keeps K⁺. Watch K⁺ and creatinine.' },
      { id: 'sglt2', label: 'SGLT2i', group: 'pillar', at: ['load', 'remodel'], tag: '↓ mortality', short: 'natriuresis + glucose out; ↓ preload, protects heart and kidney',
        text: 'Dapagliflozin, empagliflozin: glucose and Na⁺ out in the urine (mild diuresis), better myocardial energetics, kidney protection. Works with or without diabetes; benefit in HFrEF <b>and</b> HFpEF.' },
      { id: 'loop', label: 'Loop diuretic', at: ['load'], tag: 'symptoms only', short: 'drains the fluid',
        text: 'Furosemide, bumetanide, torsemide: relieve congestion fast. <b>No proven mortality benefit</b>: use the lowest dose that keeps the patient dry.' },
      { id: 'hisdn', label: 'Hydralazine + nitrate', at: ['load'], tag: '↓ mortality (selected)', short: 'afterload + preload ↓',
        text: 'Hydralazine (arterial) + isosorbide dinitrate (venous): ↓ afterload and preload. Added for self-identified Black patients with NYHA III–IV on GDMT, or when ARNI/ACEi/ARB can\'t be used.' },
      { id: 'ivab', label: 'Ivabradine', at: ['sns'], tag: '↓ HF admissions', short: 'slows the sinus node only',
        text: 'Blocks the If ("funny") current in the SA node: ↓ HR without ↓ contractility. EF ≤ 35%, <b>sinus rhythm</b>, resting HR ≥ 70 on the max tolerated β-blocker.' },
      { id: 'dig', label: 'Digoxin', at: ['co'], tag: '↓ HF admissions', short: '↑ contractility a little, ↓ HR',
        text: 'Mild inotrope, slows AV conduction. Reduces admissions, not deaths. Narrow therapeutic window: watch K⁺, renal function, toxicity.' },
      { id: 'tolv', label: 'Tolvaptan', at: ['adh'], tag: 'selected', short: 'blocks ADH (V2)',
        text: 'Vasopressin V2 antagonist: free-water excretion for severe hyponatremia. Correct Na⁺ slowly (osmotic demyelination). Not routine GDMT.' }
    ]
  };

  /* ---------- 6) fix it ---------- */
  D.fix = { steps: [
    { icon: 'bed', title: 'Position + airway', bullets: ['<b>High Fowler\'s, legs dependent</b>: ↓ venous return, easier breathing', 'O₂ only if SpO₂ &lt; 90%; avoid hyperoxia', 'Distress / pulmonary edema → <b>NIPPV</b> (CPAP / BiPAP); intubate if failing or can\'t protect the airway'] },
    { icon: 'target', title: 'Profile it', bullets: ['<b>Wet?</b> Orthopnea, JVD, edema, crackles, weight', '<b>Cold?</b> Cool skin, narrow PP, confusion, ↓ UO, lactate', 'Cold → think cardiogenic shock: escalate now'] },
    { icon: 'drop', title: 'Decongest', bullets: ['<b>IV loop diuretic ≥ the total daily oral dose</b> (e.g., home furosemide 40 mg PO → 40–100 mg IV)', 'Check response in ~2–6 h: UO ≥ 100–150 mL/h; poor → double the dose, add a thiazide (metolazone) per orders', 'Strict I&O, <b>daily weight</b> (same scale, same time)'] },
    { icon: 'flask', title: 'Labs + rhythm', bullets: ['BMP daily or more: <b>K⁺ and Mg²⁺ fall</b> with diuresis (keep K⁺ ≥ 4.0, Mg²⁺ ≥ 2.0 per protocol)', 'Na⁺ (hyponatremia), BUN/Cr, NT-proBNP, troponin, lactate if cold', 'Telemetry: AF, VT, digoxin toxicity'] },
    { icon: 'syringe', title: 'Vasodilate (if BP allows)', bullets: ['Hypertensive / pulmonary edema: <b>IV nitroglycerin</b>, titrate fast', 'Nitroprusside for severe HTN or acute MR (arterial line)', 'Hold if SBP &lt; 90–100, PDE-5 inhibitor, preload-dependent (RV infarct, severe AS)'] },
    { icon: 'heart', title: 'Support the pump (cold)', bullets: ['<b>Inotrope:</b> dobutamine or milrinone; norepinephrine if MAP &lt; 65', '<b>Hold β-blocker</b> and ARNI / ACEi in low-output states', 'Shock team: PA catheter, MCS (IABP, Impella, ECMO), advanced HF'] },
    { icon: 'search', title: 'Find the trigger', bullets: ['Missed meds, salt / fluid, uncontrolled HTN', 'Ischemia (ACS), AF / arrhythmia, infection, anemia, thyroid, PE', 'Bad drugs: <b>NSAIDs</b>, diltiazem / verapamil (HFrEF), thiazolidinediones'] },
    { icon: 'home', title: 'Before discharge', bullets: ['Start / restart <b>GDMT</b> once stable and euvolemic', 'Teach: daily weight, sodium, meds, when to call', 'Follow-up visit within 7 days; cardiac rehab, vaccines'] }
  ] };
  D.pillars = {
    roof: { title: 'HFrEF: GDMT', sub: '↓ death + ↓ HF admissions' },
    base: 'Loop diuretic as needed for congestion (symptoms, not survival)',
    countText: '{n} of {N} pillars built: tap each one.',
    doneText: 'All 4 pillars in place: start them together or in quick sequence, at low doses, then titrate.',
    items: [
      { id: 'arni', label: 'ARNI', drugs: 'sacubitril/valsartan (or ACEi / ARB)', icon: 'pill', color: '#1565c0',
        text: 'Blocks RAAS + boosts natriuretic peptides. <b>First choice</b> over ACEi / ARB in NYHA II–III.',
        start: 'Low dose (e.g., 24/26 mg BID); <b>36 h after the last ACEi dose</b>.',
        watch: ['BP (hypotension), K⁺, creatinine', '<b>Angioedema</b>: never with a history of it, never with an ACEi', 'Trend NT-proBNP, not BNP'] },
      { id: 'bb', label: 'β-blocker', drugs: 'carvedilol · metoprolol succinate · bisoprolol', icon: 'heart', color: '#0e7c86',
        text: 'Only these 3 have mortality data. Blocks SNS toxicity; EF improves over months.',
        start: 'When <b>euvolemic and warm</b> (not in shock or while congested). Start low, double every ~2 weeks.',
        watch: ['HR &lt; 50–60, SBP &lt; 90 with symptoms, AV block', 'Fatigue / mild fluid gain early: usually transient', 'Continue home dose in ADHF unless cold / shock'] },
      { id: 'mra', label: 'MRA', drugs: 'spironolactone · eplerenone', icon: 'kidney', color: '#6d28d9',
        text: 'Blocks aldosterone: less Na⁺ retention and fibrosis.',
        start: 'Only if <b>K⁺ &lt; 5.0</b> and eGFR &gt; 30. Stop K⁺ supplements.',
        watch: ['<b>K⁺ and creatinine</b> at ~3 days, 1 week, then monthly', 'Hyperkalemia with ACEi / ARB / ARNI, NSAIDs', 'Gynecomastia (spironolactone → eplerenone)'] },
      { id: 'sglt2', label: 'SGLT2i', drugs: 'dapagliflozin · empagliflozin', icon: 'drop', color: '#e8590c',
        text: 'Benefit with or without diabetes, in HFrEF and HFpEF. Mild diuretic effect.',
        start: '10 mg once daily; no titration. Small early eGFR dip is expected.',
        watch: ['<b>Euglycemic DKA</b>: hold when NPO / acutely ill, 3 days before surgery', 'Genital yeast infections, UTI', 'Volume depletion with loop diuretics'] }
    ]
  };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'iv', label: 'ADHF (IV)' }, { id: 'gdmt', label: 'GDMT pillars' }, { id: 'add', label: 'Add-ons' }],
    items: [
      { id: 'loop', group: 'iv', name: 'Loop diuretics', icon: 'drop', tag: 'wet', dose: 'Furosemide IV ≥ home oral dose (e.g., 40–100 mg); bumetanide 1 mg ≈ furosemide 40 mg IV',
        give: ['Congestion (wet): fast symptom relief', 'Venodilation within minutes, diuresis in ~30 min', 'Strict I&O, daily weight, BMP + Mg²⁺'],
        hold: ['SBP &lt; 90 / hypoperfusion (cold): perfuse first', 'Anuria; severe ↓ K⁺ or ↓ Na⁺ (notify)', 'Rapid high IV dose → <b>ototoxicity</b> (push slowly)', 'Sulfa allergy: ask (ethacrynic acid is the non-sulfa option)'] },
      { id: 'ntg', group: 'iv', name: 'Nitroglycerin IV', icon: 'syringe', tag: 'warm & wet', dose: '10–20 mcg/min, titrate every 3–5 min (high doses in pulmonary edema)',
        give: ['Hypertensive ADHF, acute pulmonary edema', '↓ preload (venodilation) ± ↓ afterload at high dose', 'BP every 5 min while titrating'],
        hold: ['SBP &lt; 90–100 or symptomatic hypotension', 'PDE-5 inhibitor: sildenafil / vardenafil ≤ 24 h, tadalafil ≤ 48 h', 'RV infarct, severe aortic stenosis (preload-dependent)', 'Headache is common; tolerance after ~24 h'] },
      { id: 'snp', group: 'iv', name: 'Nitroprusside', icon: 'syringe', tag: 'afterload', dose: '0.3 mcg/kg/min, titrate to effect (max 10, short time); arterial line',
        give: ['Severe HTN with ADHF, acute MR / VSD: ↓ afterload fast', 'Potent arterial + venous dilator; seconds to act and to wear off', 'Protect the bag from light'],
        hold: ['Hypotension; ACS (coronary steal)', '<b>Cyanide</b> toxicity: metabolic acidosis, ↑ lactate, ↑ SvO₂, confusion', '<b>Thiocyanate</b> (renal failure, &gt; 2–3 days): tinnitus, blurred vision, delirium, seizures', 'Hepatic or renal failure: higher risk'] },
      { id: 'dobu', group: 'iv', name: 'Dobutamine', icon: 'heart', tag: 'cold', dose: '2.5–10 mcg/kg/min (β1 agonist)',
        give: ['Cold & wet: ↑ contractility, ↑ CO', 'Short half-life (2 min): easy to titrate off', 'Continuous ECG: arrhythmias'],
        hold: ['Tachyarrhythmias, new ischemia', 'Hypotension (β2 vasodilation): add a vasopressor', 'Blunted if on a β-blocker → consider milrinone', 'Hypertrophic obstructive CM'] },
      { id: 'mil', group: 'iv', name: 'Milrinone', icon: 'heart', tag: 'cold', dose: '0.125–0.75 mcg/kg/min; bolus usually skipped',
        give: ['Inodilator (PDE-3): ↑ contractility + ↓ SVR and PVR', 'Works <b>even on a β-blocker</b> (no β receptor needed)', 'Good when PA pressures are high'],
        hold: ['<b>Hypotension</b> (vasodilator): may need norepinephrine', '<b>Renal impairment</b>: renally cleared, half-life ↑ → reduce dose', 'Arrhythmias; thrombocytopenia'] },
      { id: 'arni', group: 'gdmt', name: 'ARNI: sacubitril/valsartan', icon: 'pill', tag: 'pillar', dose: '24/26 → 97/103 mg PO BID',
        give: ['HFrEF NYHA II–III: preferred RAAS blocker', 'Start in hospital once stable', 'Monitor BP, K⁺, creatinine'],
        hold: ['<b>ACEi in the last 36 h</b> (angioedema)', 'History of angioedema', 'SBP &lt; 90–100, K⁺ &gt; 5.0, AKI', 'Pregnancy'] },
      { id: 'acei', group: 'gdmt', name: 'ACE inhibitor / ARB', icon: 'pill', tag: 'if no ARNI', dose: 'e.g., lisinopril, enalapril; losartan, valsartan',
        give: ['When ARNI is not possible', 'ARB if ACEi cough', 'Check K⁺ / Cr in 1–2 weeks'],
        hold: ['Angioedema (ACEi), pregnancy', 'Bilateral renal artery stenosis, AKI', 'SBP &lt; 90, K⁺ &gt; 5.0', 'Never ACEi + ARNI together'] },
      { id: 'bb', group: 'gdmt', name: 'β-blocker (HF-proven)', icon: 'heart', tag: 'pillar', dose: 'Carvedilol 3.125 mg BID · metoprolol succinate 12.5–25 mg daily · bisoprolol 1.25 mg daily',
        give: ['Stable, euvolemic HFrEF: start low, go slow', 'Continue home dose in ADHF if warm', 'Carvedilol: with food (α-blocker: orthostasis)'],
        hold: ['<b>Cold / cardiogenic shock / on inotropes</b>', 'Don\'t start while still congested', 'HR &lt; 50–60, SBP &lt; 90 with symptoms', '2nd / 3rd° AV block without a pacer; active bronchospasm'] },
      { id: 'mra', group: 'gdmt', name: 'MRA: spironolactone / eplerenone', icon: 'kidney', tag: 'pillar', dose: 'Spironolactone 12.5–25 mg daily · eplerenone 25 mg daily',
        give: ['HFrEF NYHA II–IV with K⁺ &lt; 5.0, eGFR &gt; 30', 'K⁺ + Cr at ~3 days, 1 week, then monthly', 'Stop routine K⁺ supplements'],
        hold: ['<b>K⁺ ≥ 5.5</b> (don\'t start if ≥ 5.0)', 'eGFR &lt; 30 or rising Cr', 'Painful gynecomastia (switch to eplerenone)'] },
      { id: 'sglt2', group: 'gdmt', name: 'SGLT2 inhibitor', icon: 'drop', tag: 'pillar', dose: 'Dapagliflozin 10 mg or empagliflozin 10 mg daily',
        give: ['HFrEF, HFmrEF and HFpEF, with or without diabetes', 'No titration; small early eGFR dip is OK', 'Teach genital hygiene'],
        hold: ['<b>Euglycemic DKA</b> risk: NPO, acute illness, 3 days before surgery', 'Type 1 diabetes', 'Recurrent genital / urinary infections', 'eGFR below the label cut-off; dialysis'] },
      { id: 'dig', group: 'add', name: 'Digoxin', icon: 'pill', tag: 'admissions', dose: '0.125 mg daily (renal dosing); level 0.5–0.9 ng/mL',
        give: ['Symptomatic HFrEF despite GDMT; AF rate control', 'Apical pulse 1 full minute first', 'Keep K⁺ and Mg²⁺ normal'],
        hold: ['Apical HR &lt; 60 (or per order); new AV block', '<b>Toxicity:</b> nausea, anorexia, yellow-green halos, confusion, new arrhythmias', '<b>Hypokalemia</b> ↑ toxicity; amiodarone, verapamil ↑ levels', 'Antidote: digoxin immune fab'] },
      { id: 'hisdn', group: 'add', name: 'Hydralazine + isosorbide dinitrate', icon: 'pill', tag: 'selected', dose: '37.5 mg/20 mg TID → 75 mg/40 mg TID',
        give: ['Self-identified Black patients, NYHA III–IV on GDMT', 'Or can\'t take ARNI / ACEi / ARB (renal, angioedema)', 'Monitor BP, headache'],
        hold: ['Hypotension', 'PDE-5 inhibitor use', 'Lupus-like syndrome (hydralazine): joint pain, fever, rash'] },
      { id: 'ivab', group: 'add', name: 'Ivabradine', icon: 'heart', tag: 'HR ≥ 70', dose: '2.5–5 mg BID, titrate to HR 50–60',
        give: ['EF ≤ 35%, <b>sinus rhythm</b>, resting HR ≥ 70 on max β-blocker', 'Teach: phosphenes (brief bright spots), usually fade'],
        hold: ['ADHF, SBP &lt; 90, HR &lt; 50–60', 'AF, sick sinus, 3rd° block, pacer-dependent', 'Pregnancy; strong CYP3A4 inhibitors'] }
    ]
  };

  /* ---------- 7) devices + going home ---------- */
  D.devices = {
    label: 'Devices',
    sets: [{ id: 'dev', label: 'Devices', compareLabel: 'Compare all',
      rows: [{ key: 'who', label: 'Who gets it' }, { key: 'does', label: 'What it does' }, { key: 'nurse', label: 'Nursing' }, { key: 'alarm', label: 'Red flags' }],
      items: [
        { id: 'icd', label: 'ICD: implantable cardioverter-defibrillator', short: 'ICD', sub: 'sudden death', sev: 'severe', vis: { type: 'device', dev: 'icd' },
          text: 'Senses VT / VF → anti-tachycardia pacing or a <b>shock</b>. Also paces for bradycardia.',
          rows: { who: '<b>EF ≤ 35%</b>, NYHA II–III on ≥ 3 months of GDMT, &gt; 40 days after MI (primary prevention); survivors of VT / VF', does: 'Prevents sudden cardiac death; does <b>not</b> improve pump function', nurse: 'Magnet over it suspends shocks (pacing continues); arm / shoulder limits after implant; MRI only if conditional', alarm: 'One shock and feels well → call the clinic; ≥ 2 shocks or unwell → 911' } },
        { id: 'crt', label: 'CRT: cardiac resynchronization therapy', short: 'CRT', sub: 'biventricular', sev: 'moderate', vis: { type: 'device', dev: 'crt' },
          text: 'Paces <b>both ventricles</b> at once (LV lead via the coronary sinus) so a wide-QRS heart squeezes together.',
          rows: { who: '<b>EF ≤ 35%</b>, sinus rhythm, <b>LBBB with QRS ≥ 150 ms</b>, NYHA II–IV on GDMT', does: 'Resynchronizes → ↑ EF, ↓ symptoms, ↓ death; usually combined with an ICD (CRT-D)', nurse: 'Aim for ~100% biventricular pacing: loss of capture or fast AF lowers it', alarm: 'Diaphragm / hiccup twitch (LV lead stimulating the phrenic nerve), pocket hematoma' } },
        { id: 'lvad', label: 'LVAD: left ventricular assist device', short: 'LVAD', sub: 'continuous flow', sev: 'critical', vis: { type: 'device', dev: 'lvad' },
          text: 'A pump at the LV apex pushes blood into the aorta <b>continuously</b>. Bridge to transplant or destination therapy.',
          rows: { who: 'Stage D HFrEF despite GDMT', does: 'Continuous flow → often <b>no palpable pulse</b>, automated BP and SpO₂ may fail', nurse: '<b>MAP by Doppler</b> (goal ~ 70–90 or per program); assess perfusion: mentation, skin, UO. Sterile driveline dressing; anticoagulation: warfarin (INR goal per program, often 2–3) ± aspirin per program', alarm: 'Low flow: hypovolemia, bleeding, RV failure, tamponade, suction event. High power: pump thrombosis (dark urine, ↑ LDH). GI bleeding, driveline infection, stroke' } }
      ] }],
    note: 'Unresponsive LVAD patient: check the pump (hum, controller) and perfusion. Poor perfusion (e.g., Doppler MAP &lt; 50 or ETCO₂ &lt; 20) → start compressions per the AHA LVAD algorithm. Defibrillate as usual. Temporary MCS (IABP, Impella, ECMO): see <a href="../shock/index.html">shock states</a>.'
  };
  D.zones = {
    teach: [
      { icon: 'scale', text: '<b>Weigh every morning</b>: after voiding, before breakfast, same scale, same clothes. Write it down.' },
      { icon: 'flask', text: '<b>Sodium:</b> about 2 g/day (2,000 mg) unless told otherwise. Read labels; avoid canned, processed, fast food.' },
      { icon: 'drop', text: '<b>Fluids:</b> limit (often 1.5–2 L/day) only if your team asks, e.g., low sodium or severe congestion.' },
      { icon: 'pill', text: '<b>Meds every day</b>, even when you feel well. No NSAIDs (ibuprofen, naproxen). Ask before any new drug.' },
      { icon: 'legs', text: '<b>Move:</b> cardiac rehab, daily walks. Vaccines, no smoking, limit alcohol.' }
    ],
    weight: {
      title: 'Daily-weight check: when to call', unit: 'lb', step: 0.5, day: 2, week: 5,
      rule: 'Rule used here: call for a gain of 2 lb or more in a day, or 5 lb or more in a week (many programs use 2–3 lb/day). Tap a day, then use − / + to change it.',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      presets: [
        { label: 'Steady week', vals: [182, 181.5, 182, 182.5, 182, 181.5, 182] },
        { label: 'Slow creep', vals: [182, 183, 183.5, 184.5, 185.5, 186.5, 187.5] },
        { label: 'Overnight jump', vals: [182, 182, 182.5, 182, 185, 185.5, 186] }
      ],
      texts: { ok: 'No call needed. Keep weighing every morning.', call: 'call your HF team today.', day: 'Up 2 lb or more since yesterday: fluid, not fat.', week: 'Up 5 lb or more this week: fluid is building up.' }
    },
    signsLabel: 'If you notice',
    doLabel: 'Then',
    items: [
      { id: 'green', label: 'Green: all clear', sev: 'normal', icon: 'check', signs: ['Weight steady', 'Breathing as usual, no new swelling', 'Can do your usual activities'], do: 'Keep taking your meds and weighing daily.' },
      { id: 'yellow', label: 'Yellow: call today', sev: 'mild', icon: 'phone', signs: ['+2–3 lb in a day or +5 lb in a week', 'More short of breath, more pillows, new cough', 'More swelling, bloated, dizzy, more tired'], do: 'Call your HF clinic / provider today: meds may need changing.' },
      { id: 'red', label: 'Red: call 911', sev: 'critical', icon: 'warn', signs: ['Short of breath at rest, can\'t lie down', 'Chest pain, fainting, confusion', 'Pink frothy sputum, ICD shocks more than once'], do: 'Call 911. Do not drive yourself.' }
    ]
  };

  /* ---------- 8) guided simulator ----------
   * One shared action set; two scenarios. Sequences follow the 2022 AHA/ACC/HFSA guideline (ADHF care) and AACN / Hartjes
   * priorities: A) warm & wet hypertensive pulmonary edema: upright + O₂ → NIPPV → IV NTG + IV loop diuretic → strict I&O,
   * daily weight + labs → replace K⁺ → 12-lead for the trigger. B) cold & wet: O₂ → inotrope → hold β-blocker/ARNI →
   * diurese → shock team / MCS → trend perfusion. Wrong choices: patient unchanged in guided mode (engine rule). */
  function v(st) { return { hr: Math.round(st.hr), sbp: Math.round(st.sbp), dbp: Math.round(st.dbp), map: kit().map({ sbp: Math.round(st.sbp), dbp: Math.round(st.dbp) }) }; }
  function now(st) { var x = v(st); return 'BP ' + x.sbp + '/' + x.dbp + ', HR ' + x.hr + ', RR ' + Math.round(st.rr) + ', SpO₂ ' + Math.round(st.spo2) + '%'; }
  function setV(st, o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); }
  function add(st, o) { Object.keys(o).forEach(function (k) { st[k] = (st[k] || 0) + o[k]; }); }
  function clampSt(st) {
    var c = kit().clamp;
    st.spo2 = c(st.spo2, 70, 99); st.rr = c(st.rr, 10, 40); st.crack = c(st.crack, 0, 1); st.pawp = c(st.pawp, 6, 36);
    st.cvp = c(st.cvp, 2, 22); st.ci = c(st.ci, 1.2, 3.6); st.uo = c(st.uo, 5, 400); st.svr = c(st.svr, 700, 2600);
  }
  function perfText(st) { return st.cold ? 'cool, mottled knees' : 'warm skin'; }
  function assessText(st) {
    return 'Reassessed: ' + now(st) + ', UO ' + Math.round(st.uo) + ' mL/h, ' + perfText(st) + ', lungs ' + (st.crack > 0.6 ? 'crackles to the apices' : st.crack > 0.25 ? 'crackles at the bases' : 'nearly clear') + '.';
  }
  var WRONG = {
    fluid: 'Wet: the lungs are already flooded (PAWP high, crackles). Fluid adds congestion, not output.',
    morphine: 'Morphine is not routine in acute HF: respiratory depression, more intubations, worse outcomes. Treat the cause (preload / afterload).',
    bb: 'Not now: don\'t start or up-titrate a β-blocker during decompensation. It can tip a weak pump into low output.',
    k: 'Check the labs first: no K⁺ replacement without a value.',
    intubate: 'Not first: awake and protecting the airway. Try NIPPV; intubate if it fails, mental status falls or the airway is at risk.',
    norepi: 'MAP is above 65: a vasopressor adds afterload to a weak pump. Use it if MAP stays &lt; 65.'
  };
  var WRONG_A = Object.assign({}, WRONG, {
    dobutamine: 'She is warm (BP 180s, warm skin): perfusion is fine. Inotropes ↑ HR, O₂ demand and arrhythmias. Not for warm &amp; wet.',
    milrinone: 'She is warm: no inotrope. Milrinone also drops BP and lingers in renal impairment.',
    holdmeds: 'BP is high: no reason to hold GDMT now. Continue home meds unless there is hypotension, low output or AKI.',
    shockteam: 'Warm and well perfused: this is not cardiogenic shock. Treat the congestion and the afterload.',
    norepi: 'BP is already 180s: a vasopressor would raise afterload and worsen the pulmonary edema.'
  });
  var WRONG_B = Object.assign({}, WRONG, {
    nippv: 'Confused and hypotensive: NIPPV can drop preload and BP, and he can\'t reliably protect his airway. Start O₂ first; escalate (high-flow or intubation) if he tires.',
    ntg: 'SBP 86: no vasodilator when hypotensive and cold. It drops BP and coronary perfusion further.',
    furosemide: 'Diuretics barely work when the kidneys are underperfused (UO 12). Improve output first (inotrope), then diurese.',
    bb: 'Cold: hold the β-blocker. It lowers contractility in a low-output state.',
    intubate: 'Not yet: SpO₂ improves with O₂. Intubation (positive pressure + sedation) can crash a cold patient\'s BP; plan it with the team if he tires.',
    milrinone: 'SBP 86 and Cr 2.1: milrinone vasodilates and builds up in renal impairment (BP falls further). Dobutamine first; milrinone is an option when BP allows or when β-blockade blunts dobutamine.'
  });
  var STEPS_A = [
    { id: 'pos', label: 'Upright + O₂', all: ['position', 'o2'],
      cue: function (st) { return 'Arrived by EMS: bolt upright, gasping, pink frothy sputum, crackles to the apices. ' + now(st) + ' on room air. Warm, sweaty.'; },
      why: { position: 'High Fowler\'s, legs dependent: less venous return (preload), easier breathing.', o2: 'Non-rebreather while you set up NIPPV: SpO₂ 84% is well below 90%.' },
      wrong: { ntg: 'Right drug, but first sit her up and get O₂ on: positioning and oxygen take seconds.', furosemide: 'Right drug, but first sit her up and get O₂ on: positioning and oxygen take seconds.' } },
    { id: 'nippv', label: 'NIPPV', accept: ['nippv'],
      cue: function (st) { return 'On 15 L non-rebreather: ' + now(st) + '. Tripoding, speaking 2–3 words.'; },
      why: 'BiPAP: recruits flooded alveoli, ↓ work of breathing, and ↑ intrathoracic pressure ↓ preload and LV afterload. Works fast in cardiogenic pulmonary edema.' },
    { id: 'tx', label: 'Nitro + diuretic', all: ['ntg', 'furosemide'],
      cue: function (st) { return 'On BiPAP: ' + now(st) + '. Still crackles to the apices. Home: furosemide 40 mg PO daily (ran out 4 days ago).'; },
      why: { ntg: 'IV nitroglycerin, titrated up fast: ↓ preload and afterload in minutes. SBP far above 100, no PDE-5 inhibitor: safe.', furosemide: 'Furosemide IV ≥ the home oral dose (here 80 mg IV): venodilation now, diuresis in ~30 min.' } },
    { id: 'mon', label: 'I&O + labs', all: ['io', 'labs'],
      cue: function (st) { return 'Diuresing: ' + now(st) + ', UO ' + Math.round(st.uo) + ' mL/h.'; },
      ask: 'How do you track the response?',
      why: { io: 'Strict I&O (Foley only if needed) and a daily weight on the same scale. Target: net negative, early UO ≥ 100–150 mL/h.', labs: 'BMP + Mg²⁺ now and after diuresis (K⁺ and Mg²⁺ fall → arrhythmias), NT-proBNP, troponin.' } },
    { id: 'k', label: 'Replace K⁺', accept: ['k'],
      cue: function (st) { return '2 h later: 1.2 L out. Labs: K⁺ ' + st.k.toFixed(1) + ', Mg²⁺ 1.6. Monitor: occasional PVCs.'; },
      why: 'Replace K⁺ and Mg²⁺ per protocol (goal K⁺ ≥ 4.0, Mg²⁺ ≥ 2.0): loop diuretics waste both, raising the risk of VT and digoxin toxicity.' },
    { id: 'ecg', label: 'Find the trigger', accept: ['ecg'],
      cue: function (st) { return 'Breathing easier: ' + now(st) + '.'; },
      ask: 'What else must you check?',
      why: '12-lead ECG: rule out ACS and AF as the trigger. Hers: sinus tachycardia, LVH, no acute ST changes. Trigger = ran out of meds + salty meals + uncontrolled BP.' }
  ];
  var STEPS_B = [
    { id: 'o2', label: 'O₂', accept: ['o2'], ok: ['position', 'labs', 'io', 'ecg'],
      cue: function (st) { return 'Ischemic cardiomyopathy, EF 20%. Confused, cool mottled knees, JVD, crackles, 3+ edema. ' + now(st) + ' on room air, UO 12 mL/h, lactate 3.6.'; },
      why: 'O₂ by nasal cannula / high-flow to SpO₂ ≥ 90% (avoid hyperoxia).',
      okWhy: { position: 'OK: semi-Fowler\'s. Now the oxygen.', labs: 'OK: labs sent (lactate, BMP, troponin). Oxygen first, though.', io: 'OK: strict I&O started.', ecg: 'OK: 12-lead shows sinus tachycardia, old Q waves, no new ST elevation.' } },
    { id: 'ino', label: 'Inotrope', accept: ['dobutamine'],
      cue: function (st) { return 'Cold and wet: ' + now(st) + ' (pulse pressure ' + (v(st).sbp - v(st).dbp) + '), cool mottled skin, confused, UO ' + Math.round(st.uo) + ' mL/h.'; },
      ask: 'What does his pump need first?',
      why: 'Dobutamine 2.5 mcg/kg/min (β1): ↑ contractility → ↑ CI. With SBP 86 and Cr 2.1 it is the safer first inotrope (milrinone vasodilates and accumulates in AKI). Watch HR, ectopy, BP.' },
    { id: 'team', label: 'Shock team', accept: ['shockteam'], anytime: true,
      cue: function (st) { return 'Inotrope running: ' + now(st) + '. He arrived hypoperfused: SBP 86, lactate 3.6, UO 12 mL/h, confused.'; },
      ask: 'Who do you call now?',
      why: 'Shock team <b>early</b>: SCAI stage C at presentation (hypoperfusion). PA catheter to tailor therapy; MCS (IABP, Impella, ECMO) if not improving; advanced HF consult.' },
    { id: 'hold', label: 'Hold the harm', accept: ['holdmeds'], anytime: true,
      cue: function (st) { return 'On the inotrope: ' + now(st) + '. 09:00 meds due: carvedilol 12.5 mg, sacubitril/valsartan 49/51 mg.'; },
      ask: 'The 09:00 meds are due. What do you do?',
      why: 'Hold the β-blocker and ARNI; notify. A β-blocker lowers contractility in a low-output state; the ARNI drops BP and kidney perfusion. Restart when warm and stable.' },
    { id: 'diur', label: 'Diurese', accept: ['furosemide'],
      cue: function (st) { return 'Warmer: ' + now(st) + ', UO ' + Math.round(st.uo) + ' mL/h. Still wet: crackles, JVD, PAWP ' + Math.round(st.pawp) + '.'; },
      why: 'Now that the kidneys are perfused, IV furosemide ≥ home dose works. Strict I&O, K⁺, Mg²⁺, Cr.' },
    { id: 'trend', label: 'Trend perfusion', accept: ['labs'],
      cue: function (st) { return 'Hour 2: ' + now(st) + ', UO ' + Math.round(st.uo) + ' mL/h.'; },
      ask: 'How do you know it is working?',
      why: function (st) { return 'Trend lactate (now ' + st.lact.toFixed(1) + '), UO, Cr, K⁺, mental status and skin. ' + assessText(st); } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: ['pp', 'uo', WT_TILE, 'lact'], hemo: { title: 'PA catheter', keys: ['cvp', 'pawp', 'ci', 'svr'] }, title: 'ADHF simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'ADHF simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Warm & wet', sub: 'pulmonary edema', bag: 'D5W', start: '74-year-old woman, HFpEF + hypertension, ran out of meds: severe dyspnea, pink frothy sputum. BP 188/106, HR 118, RR 34, SpO₂ 84%. Warm.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>Net ' + (st.out - st.inn >= 0 ? '−' : '+') + Math.abs(Math.round(st.out - st.inn)) + ' mL, SpO₂ ' + Math.round(st.spo2) + '% on ' + (st.nippv ? 'BiPAP' : 'O₂') + '.</b> <b>Take-home:</b> warm &amp; wet hypertensive pulmonary edema = upright, NIPPV, IV nitrates + IV loop diuretic; replace K⁺ / Mg²⁺; find the trigger.'; } },
      { id: 'b', label: 'Cold & wet', sub: 'low output', bag: 'D5W', start: '68-year-old man, EF 20% on carvedilol, sacubitril/valsartan, spironolactone, furosemide: confused, cool mottled legs, BP 86/70, HR 116, UO 12 mL/h.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>CI ' + st.ci.toFixed(1) + ', lactate ' + st.lact.toFixed(1) + ', UO ' + Math.round(st.uo) + ' mL/h.</b> <b>Take-home:</b> cold &amp; wet = support the pump first (inotrope), hold β-blocker / vasodilators, then diurese; call the shock team early.'; } }
    ],
    actions: [
      { id: 'position', label: 'High Fowler\'s, legs down', short: 'upright', icon: 'bed', kind: 'test', enabled: function (s) { return !s.pos; } },
      { id: 'o2', label: 'O₂: NRB / high-flow', short: 'O₂', icon: 'lungs', kind: 'test', enabled: function (s) { return !s.o2; } },
      { id: 'nippv', label: 'BiPAP (NIPPV)', short: 'BiPAP', icon: 'lungs', kind: 'test', enabled: function (s) { return !s.nippv && !s.tube; } },
      { id: 'intubate', label: 'Intubate', short: 'intubate', icon: 'lungs', kind: 'blood', enabled: function (s) { return !s.tube; } },
      { id: 'furosemide', label: 'Furosemide 80 mg IV', short: 'furosemide', icon: 'drop', kind: 'fluid' },
      { id: 'ntg', label: 'Nitroglycerin IV, titrate', short: 'IV NTG', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.ntg; } },
      { id: 'fluid', label: '500 mL NS bolus', short: '500 mL NS', icon: 'drop', kind: 'fluid' },
      { id: 'morphine', label: 'Morphine 4 mg IV', short: 'morphine', icon: 'syringe', kind: 'blood' },
      { id: 'dobutamine', label: 'Dobutamine 2.5 mcg/kg/min', short: 'dobutamine', icon: 'heart', kind: 'blood', enabled: function (s) { return !s.ino; } },
      { id: 'milrinone', label: 'Milrinone 0.25 mcg/kg/min', short: 'milrinone', icon: 'heart', kind: 'blood', enabled: function (s) { return !s.ino; } },
      { id: 'norepi', label: 'Norepinephrine infusion', short: 'norepinephrine', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.ne; } },
      { id: 'holdmeds', label: 'Hold carvedilol + ARNI, notify', short: 'hold meds', icon: 'block', kind: 'test', enabled: function (s) { return !s.held; } },
      { id: 'bb', label: 'Give carvedilol 12.5 mg PO', short: 'carvedilol', icon: 'pill', kind: 'blood' },
      { id: 'io', label: 'Strict I&O + daily weight', short: 'I&O', icon: 'scale', kind: 'test', enabled: function (s) { return !s.io; } },
      { id: 'labs', label: 'Labs: BMP, Mg, lactate, NT-proBNP', short: 'labs', icon: 'flask', kind: 'test' },
      { id: 'k', label: 'Replace K⁺ + Mg²⁺ per protocol', short: 'K⁺/Mg²⁺', icon: 'pill', kind: 'blood' },
      { id: 'ecg', label: '12-lead ECG', short: '12-lead', icon: 'ecg', kind: 'test', enabled: function (s) { return !s.ecg; } },
      { id: 'shockteam', label: 'Call shock team / MCS', short: 'shock team', icon: 'phone', kind: 'test', enabled: function (s) { return !s.team; } }
    ],
    init: function (s) {
      var a = s.id === 'a';
      return a ? { scn: 'a', t: 0, n: 0, sbp: 188, dbp: 106, hr: 118, rr: 34, spo2: 84, pawp: 30, cvp: 13, ci: 2.6, svr: 1900, uo: 20, wt: 3.0, k: 3.9, mg: 1.9, cr: 1.1, na: 138, lact: 1.6, bnp: 9600,
        crack: 1, mental: 1, cold: false, pos: false, o2: false, nippv: false, tube: false, ntg: 0, furo: 0, io: false, labs: 0, kd: false, krep: false, ecg: false, ino: null, ne: false, held: false, team: false, bb: false, inn: 0, out: 0 } :
        { scn: 'b', t: 0, n: 0, sbp: 86, dbp: 70, hr: 116, rr: 28, spo2: 89, pawp: 28, cvp: 17, ci: 1.6, svr: 2100, uo: 12, wt: 3.4, k: 4.8, mg: 2.0, cr: 2.1, na: 128, lact: 3.6, bnp: 14000,
        crack: 0.8, mental: 2, cold: true, pos: false, o2: false, nippv: false, tube: false, ntg: 0, furo: 0, io: false, labs: 0, kd: false, krep: false, ecg: false, ino: null, ne: false, held: false, team: false, bb: false, inn: 0, out: 0 };
    },
    act: function (st, id) {
      var a = st.scn === 'a', msg = '', sev = 'info', T = { position: 1, o2: 1, nippv: 5, intubate: 10, furosemide: 30, ntg: 10, fluid: 15, morphine: 3, dobutamine: 15, milrinone: 15, norepi: 10, holdmeds: 2, bb: 2, io: 2, labs: 20, k: 20, ecg: 5, shockteam: 10 };
      st.t += T[id] || 2; st.n += 1;
      if (id === 'position') {
        st.pos = true; add(st, { rr: -2, spo2: 1 });
        msg = a ? 'High Fowler\'s, legs dangling: breathing a little easier.' : 'Semi-Fowler\'s: comfortable, BP unchanged.'; sev = 'normal';
      } else if (id === 'o2') {
        st.o2 = true; add(st, { spo2: a ? 3 : 4 });
        msg = a ? 'Non-rebreather 15 L: SpO₂ ' + Math.round(st.spo2) + '%. Still tripoding, crackles to the apices.' : 'O₂ by high-flow nasal cannula: SpO₂ ' + Math.round(st.spo2) + '%.'; sev = a ? 'moderate' : 'normal';
      } else if (id === 'nippv') {
        st.nippv = true;
        if (a) { setV(st, { spo2: 92, rr: 26 }); add(st, { sbp: -12, dbp: -6, hr: -6, pawp: -3 }); msg = 'BiPAP 10/5, FiO₂ 60%: SpO₂ 92%, RR 26, less work of breathing.'; sev = 'normal'; }
        else { add(st, { spo2: 3, sbp: -10, dbp: -8 }); st.mental = 3; msg = 'BiPAP on a confused, hypotensive patient: BP ' + v(st).sbp + '/' + v(st).dbp + '; pulling at the mask, vomiting risk.'; sev = 'critical'; }
      } else if (id === 'intubate') {
        st.tube = true; setV(st, { spo2: 97, rr: 16 }); add(st, { sbp: a ? -40 : -22, dbp: a ? -20 : -14 });
        msg = 'Intubated. Sedation + positive pressure: BP ' + v(st).sbp + '/' + v(st).dbp + '.'; sev = a ? 'moderate' : 'critical';
      } else if (id === 'furosemide') {
        st.furo += 1;
        if (a || st.ino) {
          add(st, { uo: a ? 230 : 140, out: 900, wt: -0.9, pawp: -5, cvp: -3, crack: -0.3, spo2: 2, rr: -3, k: -0.6, mg: -0.3 });
          st.kd = true; msg = 'Furosemide 80 mg IV: brisk diuresis, UO ' + Math.round(st.uo) + ' mL/h; crackles easing.'; sev = 'normal';
        } else { add(st, { uo: 8, out: 120, sbp: -6, dbp: -4 }); msg = 'Furosemide 80 mg IV: UO only ' + Math.round(st.uo) + ' mL/h. Underperfused kidneys barely respond; BP ' + v(st).sbp + '/' + v(st).dbp + '.'; sev = 'severe'; }
      } else if (id === 'ntg') {
        if (st.sbp < 100) { st.t -= 10; st.n -= 1; return { text: 'SBP ' + v(st).sbp + ' &lt; 100: hold nitroglycerin.', sev: 'moderate' }; }
        st.ntg = 1;
        if (a) { add(st, { sbp: -42, dbp: -18, pawp: -7, svr: -500, ci: 0.2, rr: -4, spo2: 3, crack: -0.2, hr: -8 }); msg = 'IV nitroglycerin titrated to 100 mcg/min: BP ' + v(st).sbp + '/' + v(st).dbp + ', breathing easier.'; sev = 'normal'; }
        else { add(st, { sbp: -14, dbp: -8 }); msg = 'Nitroglycerin in a hypotensive patient: BP ' + v(st).sbp + '/' + v(st).dbp + '. Stop it.'; sev = 'critical'; }
      } else if (id === 'fluid') {
        add(st, { inn: 500, sbp: 4, dbp: 2, pawp: 4, cvp: 2, spo2: -4, rr: 3, crack: 0.2 });
        msg = '+500 mL NS: SpO₂ ' + Math.round(st.spo2) + '%, more crackles. Wet patients don\'t need fluid.'; sev = 'critical';
      } else if (id === 'morphine') {
        add(st, { rr: -5, spo2: -3, sbp: -10, dbp: -6 }); st.mental = Math.min(3, st.mental + 1);
        msg = 'Morphine 4 mg IV: drowsier, RR ' + Math.round(st.rr) + ', SpO₂ ' + Math.round(st.spo2) + '%. Not routine in acute HF.'; sev = 'severe';
      } else if (id === 'dobutamine' || id === 'milrinone') {
        st.ino = id;
        if (a) { add(st, { hr: 14, sbp: id === 'milrinone' ? -12 : 6, ci: 0.4 }); msg = (id === 'dobutamine' ? 'Dobutamine' : 'Milrinone') + ' in a warm patient: HR ' + v(st).hr + ', more PVCs on the monitor.'; sev = 'severe'; }
        else {
          if (id === 'dobutamine') { setV(st, { ci: 2.2, svr: 1500, uo: 45 }); add(st, { hr: 6, sbp: 6, dbp: -2 }); }
          else { setV(st, { ci: 2.2, svr: 1250, uo: 35 }); add(st, { hr: 4, sbp: -10, dbp: -12, pawp: -4 }); }
          st.cold = false; st.mental = 1; st.lact = 3.0;
          msg = (id === 'dobutamine' ? 'Dobutamine 2.5 mcg/kg/min' : 'Milrinone 0.25 mcg/kg/min (no bolus)') + ': CI ' + st.ci.toFixed(1) + ', knees warmer, more alert, UO ' + Math.round(st.uo) + ' mL/h.'; sev = 'normal';
          if (id === 'milrinone') { msg += ' But BP ' + v(st).sbp + '/' + v(st).dbp + ': milrinone vasodilates and accumulates with Cr 2.1. Dobutamine is the safer first choice here.'; sev = 'moderate'; }
        }
      } else if (id === 'norepi') {
        st.ne = true; add(st, { sbp: 20, dbp: 10, svr: 400, ci: -0.2 });
        msg = 'Norepinephrine: BP ' + v(st).sbp + '/' + v(st).dbp + ', but higher afterload: CI ' + st.ci.toFixed(1) + '.'; sev = a ? 'critical' : 'moderate';
      } else if (id === 'holdmeds') {
        st.held = true; msg = 'Held carvedilol and sacubitril/valsartan; provider notified.'; sev = a ? 'moderate' : 'normal';
      } else if (id === 'bb') {
        st.bb = true; add(st, { hr: -8, sbp: -10, dbp: -6, ci: -0.3, uo: -4 });
        msg = 'Carvedilol 12.5 mg: HR ' + v(st).hr + ', BP ' + v(st).sbp + '/' + v(st).dbp + ', CI ' + st.ci.toFixed(1) + '.'; sev = a ? 'moderate' : 'critical';
      } else if (id === 'io') { st.io = true; msg = 'Strict I&O started; daily weight ordered (same scale, every morning).'; sev = 'normal'; }
      else if (id === 'labs') {
        st.labs += 1;
        if (st.kd && st.scn === 'a') { st.k = Math.min(st.k, 3.2); st.mg = Math.min(st.mg, 1.6); }
        if (st.scn === 'b' && st.ino) st.lact = Math.max(1.8, st.lact - (st.labs > 1 ? 0.8 : 0.3));
        msg = 'Labs: K⁺ ' + st.k.toFixed(1) + ', Mg²⁺ ' + st.mg.toFixed(1) + ', Na⁺ ' + st.na + ', Cr ' + st.cr.toFixed(1) + ', lactate ' + st.lact.toFixed(1) + ', NT-proBNP ' + st.bnp.toLocaleString('en-US') + '.'; sev = st.k < 3.5 || st.lact > 2 ? 'moderate' : 'info';
      } else if (id === 'k') {
        if (st.k >= 3.5 || !st.labs) return { text: st.labs ? 'K⁺ ' + st.k.toFixed(1) + ': no replacement needed.' : 'No K⁺ value yet: draw labs first.', sev: 'moderate' };
        st.krep = true; st.k = 4.1; st.mg = 2.1; msg = 'KCl 40 mEq + Mg sulfate 2 g per protocol: K⁺ 4.1, Mg²⁺ 2.1. PVCs gone.'; sev = 'normal';
      } else if (id === 'ecg') {
        st.ecg = true; msg = a ? '12-lead: sinus tachycardia, LVH, no acute ST changes.' : '12-lead: sinus tachycardia, old anterior Q waves, no new ST elevation.'; sev = 'info';
      } else if (id === 'shockteam') {
        st.team = true;
        if (a) { msg = 'Shock team called: "warm and perfused, not shock". Treat the congestion.'; sev = 'moderate'; }
        else { msg = 'Shock team at the bedside: PA catheter placed; Impella / IABP on standby if lactate doesn\'t clear.'; sev = 'normal'; if (st.ino) { st.lact = Math.max(2.4, st.lact - 0.4); add(st, { uo: 15 }); } }
      }
      clampSt(st);
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var a = st.scn === 'a', pp = st.sbp - st.dbp;
      var vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.rr, pleth: st.cold ? 0.35 : 0.8, rhythm: 'sinus', uo: st.uo, wt: st.wt, lact: st.lact, cvp: st.cvp, pawp: st.pawp, ci: st.ci, svr: st.svr };
      var p = { pallor: st.cold ? 0.7 : 0.25, mottle: st.cold ? 0.45 : 0, sweat: a ? (st.spo2 < 90 ? 0.9 : 0.4) : 0.4, cyan: st.spo2 < 88 ? 0.3 : 0, mental: st.mental,
        neck: st.cvp > 10 ? 0.8 : 0.3, crackles: st.crack, edema: a ? 0.5 : 0.8, urine: Math.min(0.9, 0.15 + st.out / 3000), conc: st.uo > 80 ? 0.2 : 0.6, rr: st.rr };
      var alerts = [];
      var mp = kit().map(st);
      if (st.spo2 < 90) alerts.push({ sev: 'critical', text: 'SpO₂ &lt; 90%: ' + (st.nippv || st.tube ? 'reassess the airway.' : a ? 'O₂ → <b>NIPPV</b>.' : 'O₂ now.') });
      if (st.cold) alerts.push({ sev: 'critical', text: '<b>Cold &amp; wet:</b> narrow pulse pressure (' + Math.round(pp) + '), mottled, confused, UO ' + Math.round(st.uo) + ' mL/h → inotrope, shock team.' });
      if (mp < 65) alerts.push({ sev: 'critical', text: 'MAP ' + mp + ' &lt; 65: vasopressor per orders; stop vasodilators.' });
      if (a && st.sbp > 160) alerts.push({ sev: 'severe', text: 'Hypertensive pulmonary edema: <b>afterload</b> is the problem → IV nitroglycerin.' });
      if (st.crack > 0.5 && !st.furo) alerts.push({ sev: 'moderate', text: 'Wet: IV loop diuretic when perfusion allows.' });
      if (st.kd && st.labs && st.k < 3.5 && !st.krep) alerts.push({ sev: 'severe', text: 'K⁺ ' + st.k.toFixed(1) + ' after diuresis: <b>replace K⁺ and Mg²⁺</b> (PVCs).' });
      if (st.inn >= 500) alerts.push({ sev: 'severe', text: 'Fluid given to a wet patient: stop; reassess lungs.' });
      if (st.bb && st.scn === 'b') alerts.push({ sev: 'critical', text: 'β-blocker in a cold patient: notify; contractility ↓.' });
      if (!st.cold && !a && st.ino && st.lact <= 2.4) alerts.push({ sev: 'normal', text: 'Perfusion improving: keep trending lactate, UO, Cr.' });
      if (a && st.spo2 >= 92 && st.sbp < 150 && st.furo) alerts.push({ sev: 'normal', text: 'Decongesting: SpO₂ ≥ 92%, BP controlled. Keep I&O, weights, K⁺.' });
      var drawn = st.labs > 0;
      return {
        vitals: vt, patient: p, alerts: alerts,
        labs: [
          { label: 'K⁺', value: drawn ? st.k.toFixed(1) : '—', dir: 'low', sev: !drawn ? 'info' : st.k < 3.5 ? 'severe' : st.k > 5 ? 'moderate' : 'normal' },
          { label: 'Mg²⁺', value: drawn ? st.mg.toFixed(1) : '—', dir: 'low', sev: !drawn ? 'info' : st.mg < 1.8 ? 'moderate' : 'normal' },
          { label: 'Na⁺', value: String(st.na), dir: 'low', sev: st.na < 135 ? 'moderate' : 'normal' },
          { label: 'Cr', value: st.cr.toFixed(1), dir: 'high', sev: st.cr > 1.5 ? 'moderate' : 'normal' },
          { label: 'Lactate', value: st.lact.toFixed(1), dir: 'high', sev: st.lact > 4 ? 'critical' : st.lact > 2 ? 'severe' : 'normal' },
          { label: 'NT-proBNP', value: st.bnp.toLocaleString('en-US'), dir: 'high', sev: 'severe' }
        ],
        totals: [{ label: 'elapsed', value: st.t + ' min' }, { label: 'urine out', value: Math.round(st.out) + ' mL' }, { label: 'IV in', value: Math.round(st.inn) + ' mL' }]
      };
    },
    checks: [
      { label: 'SpO₂ ≥ 90%', hint: 'NIPPV if distress', test: function (vv) { return vv.spo2 >= 90; } },
      { label: 'Work of breathing ↓', hint: 'RR < 25', test: function (vv) { return vv.rr < 25; } },
      { label: 'MAP ≥ 65', hint: 'Cold? Inotrope', test: function (vv) { return kit().map(vv) >= 65; } },
      { label: 'Warm (perfused)', hint: function (vv, st) { return st.cold ? 'Cool, mottled, narrow PP' : 'Warm skin, mentation OK'; }, test: function (vv, st) { return !st.cold; } },
      { label: 'Diuresing', hint: 'UO ≥ 100 mL/h after the loop', test: function (vv, st) { return st.furo ? vv.uo >= 100 : null; } },
      { label: 'K⁺ ≥ 4.0', hint: function (vv, st) { return st.labs ? 'K⁺ ' + st.k.toFixed(1) : 'Draw labs'; }, test: function (vv, st) { return st.labs ? st.k >= 4.0 : null; } },
      { label: 'Nitrate safe?', hint: function (vv) { return vv.sbp >= 100 ? 'SBP ≥ 100: yes' : 'SBP < 100: no'; }, test: function () { return null; } }
    ]
  };

  /* ---------- 9) quiz ---------- */
  D.quiz = [
    { tag: 'GDMT', plan: [TP.hf, TP.meds],
      q: 'A patient with HFrEF (EF 25%), NYHA class III, takes lisinopril, metoprolol succinate and furosemide. BP 112/70, K⁺ 4.2, eGFR 58. Which addition is MOST likely to reduce mortality?',
      options: ['Spironolactone', 'Diltiazem', 'Increase furosemide to twice daily', 'Digoxin'], answer: 0,
      why: 'An MRA is one of the 4 pillars (with ARNI/ACEi/ARB, an evidence-based β-blocker and an SGLT2i): K⁺ < 5.0 and eGFR > 30 make it safe to start. Loop diuretics and digoxin help symptoms/admissions, not survival; diltiazem worsens HFrEF.' },
    { tag: 'ARNI', plan: [TP.hf, TP.meds],
      q: 'A patient took lisinopril 10 mg at 08:00 on Monday. The provider switches to sacubitril/valsartan. When is the EARLIEST safe time for the first dose?',
      options: ['Monday at 20:00', 'Tuesday at 08:00', 'Tuesday at 20:00', 'Wednesday at 08:00'], answer: 2,
      why: 'An ACE inhibitor and neprilysin inhibitor together cause angioedema: wait 36 hours after the last ACEi dose (Monday 08:00 + 36 h = Tuesday 20:00).' },
    { type: 'monitor', tag: 'Cold & wet', plan: [TP.hf, TP.cs, TP.hemo], vitals: { hr: 118, sbp: 86, dbp: 70, spo2: 90, rr: 28, ci: 1.7, pawp: 28, svr: 2100 }, extras: ['ci', 'pawp', 'svr'],
      q: 'A patient with ischemic cardiomyopathy has the values shown, cool mottled knees, new confusion and crackles. Which order should the nurse anticipate FIRST?',
      options: ['Dobutamine infusion', 'Nitroglycerin infusion', '0.9% sodium chloride 500 mL bolus', 'Metoprolol 5 mg IV'], answer: 0,
      why: 'Low CI with high PAWP and SVR = cold & wet. Support contractility with an inotrope. Nitroglycerin drops an already low BP, fluid worsens congestion, and a β-blocker lowers contractility.' },
    { tag: 'Pulmonary edema', plan: [TP.ape, TP.hf, TP.nippv],
      q: 'A patient with acute pulmonary edema is sitting upright: BP 196/110, HR 118, RR 34, SpO₂ 85% on a non-rebreather, pink frothy sputum, warm skin. Which order should the nurse QUESTION?',
      options: ['BiPAP', 'Nitroglycerin infusion, titrate rapidly', 'Furosemide 80 mg IV', 'Metoprolol 5 mg IV for the heart rate'], answer: 3,
      why: 'Warm & wet hypertensive pulmonary edema: NIPPV, IV nitrates and an IV loop diuretic. The sinus tachycardia is compensatory; an IV β-blocker during acute decompensation can tip the patient into low output.' },
    { type: 'sata', tag: 'Cold signs', plan: [TP.early, TP.hemo],
      q: 'Which findings suggest a "cold" (low-perfusion) profile in a patient with heart failure? Select all that apply.',
      options: ['BP 92/74', 'New confusion', 'Bibasilar crackles', 'Cool, mottled knees', 'Jugular venous distension', 'Urine output 15 mL/h'], answer: [0, 1, 3, 5],
      why: 'Cold = low perfusion: narrow pulse pressure (18; proportional PP < 25%), altered mentation, cool mottled skin, oliguria. Crackles and JVD are "wet" (congestion) signs.' },
    { tag: 'Right vs left', plan: TP.hf,
      q: 'Which assessment finding is MOST consistent with right-sided heart failure?',
      options: ['Orthopnea', 'Positive hepatojugular reflux', 'Pink frothy sputum', 'Paroxysmal nocturnal dyspnea'], answer: 1,
      why: 'Right = rest of the body: JVD, hepatojugular reflux, edema, ascites, hepatomegaly. Orthopnea, PND and pink frothy sputum come from pulmonary congestion (left-sided).' },
    { tag: 'Milrinone', plan: [TP.cs, TP.meds],
      q: 'A patient with low-output HF has been on milrinone for 2 days. Creatinine rose from 1.1 to 2.4 mg/dL. Which complication should the nurse monitor for MOST closely?',
      options: ['Hypertension', 'Hypotension and ventricular arrhythmias', 'Hyperglycemia', 'Bradycardia'], answer: 1,
      why: 'Milrinone is renally cleared; in renal impairment it accumulates → vasodilation (hypotension) and arrhythmias. The dose is reduced for kidney function.' },
    { tag: 'Nitroprusside', plan: [TP.meds, TP.hemo],
      q: 'A patient with acute mitral regurgitation is on high-dose nitroprusside. Over 6 hours the lactate rises to 5.1, pH falls to 7.28 and SvO₂ rises to 86%. Which complication is MOST likely?',
      options: ['Cyanide toxicity', 'Methemoglobinemia', 'Worsening cardiogenic shock with low output', 'Thiocyanate toxicity'], answer: 0,
      why: 'Cyanide blocks cellular O₂ use: lactic acidosis with a HIGH venous saturation (tissues can\'t extract O₂). Stop the infusion and notify. Thiocyanate builds up over days in renal failure (tinnitus, blurred vision, delirium); low-output shock gives a low SvO₂.' },
    { tag: 'Digoxin', plan: [TP.meds, TP.fe, TP.rhythm],
      q: 'A patient on digoxin and furosemide reports nausea and "yellow halos". HR 54 with new PVCs. Which laboratory result MOST increases the risk of digoxin toxicity?',
      options: ['K⁺ 2.9 mEq/L', 'Na⁺ 136 mEq/L', 'Ca²⁺ 8.8 mg/dL', 'Glucose 168 mg/dL'], answer: 0,
      why: 'Hypokalemia (and hypomagnesemia) increase digoxin binding and toxicity. Hold the dose, notify, check a level and replace K⁺ per orders.' },
    { tag: 'SGLT2i', plan: [TP.meds, TP.hf],
      q: 'A patient with HFrEF on empagliflozin has been NPO for 2 days after surgery. Glucose 176 mg/dL, pH 7.21, HCO₃⁻ 12, serum ketones positive. What is the MOST likely cause?',
      options: ['Euglycemic diabetic ketoacidosis', 'Lactic acidosis from low cardiac output', 'Hyperosmolar hyperglycemic state', 'Contrast-associated kidney injury'], answer: 0,
      why: 'SGLT2 inhibitors can cause ketoacidosis with near-normal glucose, especially when NPO, acutely ill or after surgery. Hold them when NPO / ill and about 3 days before surgery.' },
    { tag: 'MRA', plan: [TP.meds, TP.fe],
      q: 'Which finding requires the nurse to HOLD spironolactone and notify the provider?',
      options: ['K⁺ 5.8 mEq/L', 'Na⁺ 134 mEq/L', 'BP 104/64', 'Weight down 1 kg since yesterday'], answer: 0,
      why: 'Hyperkalemia is the main danger of MRAs, especially with ARNI/ACEi/ARB and kidney dysfunction. Hold if K⁺ ≥ 5.5 (and don\'t start if ≥ 5.0).' },
    { tag: 'LVAD', plan: [TP.mMcs, TP.mHemo],
      q: 'A patient with a continuous-flow LVAD is alert and talking. The nurse cannot palpate a radial pulse and the automated BP cuff reads "error". What is the nurse\'s BEST action?',
      options: ['Start chest compressions', 'Measure the MAP with a Doppler and a manual cuff', 'Call a rapid response for pulseless electrical activity', 'Increase the pump speed'], answer: 1,
      why: 'Continuous flow often leaves no palpable pulse; automated cuffs fail. Use a Doppler (opening pressure ≈ MAP) and assess perfusion (mentation, skin, UO). An alert patient does not need CPR.' },
    { tag: 'Teaching', plan: [TP.learn, TP.family],
      q: 'Which statement by a patient with heart failure shows correct understanding of daily weights?',
      options: ['"I\'ll weigh myself once a week at the clinic."', '"I\'ll weigh every morning after I urinate, before breakfast, and call if I gain 2–3 pounds in a day or 5 pounds in a week."', '"I only need to weigh myself if my ankles swell."', '"I\'ll weigh after dinner when I\'m most likely to be swollen."'], answer: 1,
      why: 'Same time, same scale, after voiding, before eating. A quick gain is fluid: call for +2–3 lb in a day or +5 lb in a week (per the program).' },
    { tag: 'Natriuretic peptides', plan: [TP.hf, TP.meds],
      q: 'A patient started sacubitril/valsartan. Which biomarker should be trended to follow heart-failure status?',
      options: ['BNP', 'NT-proBNP', 'Troponin', 'Procalcitonin'], answer: 1,
      why: 'Sacubitril blocks neprilysin, which breaks down BNP, so BNP rises with the drug itself. NT-proBNP is not a neprilysin substrate and still reflects wall stress.' },
    { tag: 'CRT', plan: [TP.hf, TP.dys],
      q: 'Which patient is the BEST candidate for cardiac resynchronization therapy?',
      options: ['EF 30%, sinus rhythm, LBBB with QRS 160 ms, NYHA III on GDMT', 'EF 55%, AF with rapid ventricular response', 'EF 30%, QRS 90 ms, NYHA I', 'EF 45%, right bundle branch block, no symptoms'], answer: 0,
      why: 'CRT paces both ventricles to fix dyssynchrony: best with EF ≤ 35%, sinus rhythm, LBBB with QRS ≥ 150 ms and NYHA II–IV symptoms on GDMT. It improves EF, symptoms and survival.' }
  ];

  /* ---------- 10) references ---------- */
  D.refs = {
    list: [
      'Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA guideline for the management of heart failure: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2022;145(18):e895-e1032. Also published in J Am Coll Cardiol. 2022;79(17):e263-e421.',
      'Maddox TM, Januzzi JL Jr, Allen LA, et al. 2024 ACC expert consensus decision pathway for treatment of heart failure with reduced ejection fraction: a report of the American College of Cardiology Solution Set Oversight Committee. J Am Coll Cardiol. 2024;83(15):1444-1488.',
      'Vaduganathan M, Claggett BL, Jhund PS, et al. Estimating lifetime benefits of comprehensive disease-modifying pharmacological therapies in patients with heart failure with reduced ejection fraction: a comparative analysis of three randomised controlled trials. Lancet. 2020;396(10244):121-128.',
      'Peberdy MA, Gluck JA, Ornato JP, et al. Cardiopulmonary resuscitation in adults and children with mechanical circulatory support: a scientific statement from the American Heart Association. Circulation. 2017;135(24):e1115-e1134.',
      'Nohria A, Tsang SW, Fang JC, et al. Clinical assessment identifies hemodynamic profiles that predict outcomes in patients admitted with heart failure. J Am Coll Cardiol. 2003;41(10):1797-1804.',
      'Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: adult basic and advanced life support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16 suppl 2):S366-S468.',
      'American Heart Association. 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Perpetua EM, Keegan P. Cardiac Nursing. 7th ed. Philadelphia, PA: Lippincott Williams & Wilkins; 2021.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Hardin SR, Kaplow R. Cardiac Surgery Essentials for Critical Care Nursing. 4th ed. Burlington, MA: Jones & Bartlett Learning; 2025.'
    ],
    note: 'HF definitions, stages and GDMT follow the 2022 AHA/ACC/HFSA guideline and the 2024 ACC ECDP for HFrEF. Warm/cold, wet/dry profiles follow Stevenson (Nohria 2003). Doses are typical adult starting / teaching values; daily-weight call thresholds vary by program. Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
