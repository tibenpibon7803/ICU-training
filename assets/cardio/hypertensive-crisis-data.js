/*
 * Hypertensive crisis — STANDARD-format lesson. Page data for ShockUI + CardioUI + LessonUI
 * (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js (incl. its add-on block "part 7": crisis, autoreg)
 * and assets/lesson/lesson.js (case, redflags)).
 * Clinical source of truth: 2017 ACC/AHA high blood pressure guideline (Whelton 2018: hypertensive emergency vs urgency, the
 * ≤ 25% first-hour rule, compelling conditions, IV drug table), 2019 AHA/ASA acute ischemic stroke guideline (Powers 2019),
 * 2022 AHA/ASA spontaneous ICH guideline (Greenberg 2022), ACOG Practice Bulletin 222 (2020), 2022 ACC/AHA aortic disease
 * guideline (Isselbacher 2022) and AACN Core Curriculum (Hartjes 2023). Aortic dissection targets match the aortic lesson
 * (modules/cardiovascular/aortic.html): β-blocker first, HR ≤ 60, SBP 100–120; timing here "< 120 within 20 min" (nursing texts;
 * 2017 ACC/AHA: < 120 within the first hour). 2025 AHA/ACC (Jones) renames urgency "severe hypertension without acute
 * target-organ damage": noted in D.refs.note only (volume/pages not verified, so not in the reference list).
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 * BP math: MAP = (SBP + 2 · DBP) / 3 = DBP + (SBP − DBP) / 3 (rounded). Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};
  function map(s, d) { return Math.round(d + (s - d) / 3); }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '12. Hypertensive crisis' }],
    end: 'Done with hypertensive crisis?',
    next: { pre: 'Next', label: 'Cardiovascular list', href: '../../index.html#cardiovascular' },
    endLinks: [{ label: 'Related: Aortic dissection', href: 'aortic.html', icon: 'vessel' }, { label: 'Related: Acute coronary syndrome', href: 'acs.html', icon: 'heart' }, { label: 'Related: Acute pulmonary edema (SCAPE)', href: '../pulmonary/acute-pulmonary-edema.html', icon: 'lungs' }]
  };

  /* ---------- page shell (STANDARD format: key picture → bedside → speed → exceptions → fix → watch for → mini case → test) ---------- */
  D.page = {
    title: 'Hypertensive Crisis',
    lead: 'It is the organ damage, not the number. Lower it on purpose: not too fast, not to normal, except where the exceptions say so.',
    eyebrow: 'CCRN test plan · Cardiovascular 12',
    format: { type: 'standard', min: 20 },
    hero: ['#2b0a0a', '#7a1d1d', '#f03e3e'],
    chips: ['> 180/120 + organ damage = emergency', 'Hour 1: ↓ SBP ≤ 25%', 'Dissection: β-blocker first, SBP < 120', 'No SL nifedipine'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: urgency or emergency?', sub: 'Move the BP, then tap any acute organ damage. Watch the label flip.', components: ['crisis'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside', sub: 'Pick a patient. Tap the numbered chips to assess head to toe.', components: ['bedside'] },
      { id: 'speed', nav: 'How fast', title: 'How fast to lower: the autoregulation curve', sub: 'Drag the first-hour drop. Switch brains. Tap the timeline.', components: ['autoreg'] },
      { id: 'exceptions', nav: 'Exceptions', title: 'Compelling exceptions: their own targets', sub: 'Tap a condition. "Compare all" puts the targets side by side.', components: ['classify@exceptions'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: priorities and drips', sub: 'Step through care, then flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags from the disease and from the drips. Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    htn: 'Hypertensive crisis',
    aortic: 'Aortic aneurysm, dissection, rupture (i.e. thoracic, abdominal)',
    acs: 'Acute coronary syndrome',
    hf: 'Heart failure',
    ape: 'Acute pulmonary edema',
    aki: 'Acute kidney injury (AKI), acute tubular necrosis (ATN)',
    enceph: 'Encephalopathy',
    stroke: 'Stroke (e.g., hemorrhagic, ischemic)',
    seizure: 'Seizure disorders',
    nonadh: 'Medical non-adherence',
    sud: 'Substance use disorder',
    maternal: 'Life-threatening maternal/fetal complications (e.g., eclampsia, HELLP syndrome, maternal/fetal transfusion, placental abruption, placenta previa)',
    tox: 'Toxic ingestion/inhalations/exposure',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    seizP: 'seizure precautions'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['12. ' + TP.htn, '2. ' + TP.aortic, '1. ' + TP.acs, '11. ' + TP.hf] },
      { label: 'Respiratory · Renal · Neurological', icon: 'brain', items: ['Respiratory 1. ' + TP.ape, 'Renal 4a. ' + TP.aki, 'Neurological 2c. ' + TP.enceph, 'Neurological 2d. ' + TP.stroke, 'Neurological 2l. ' + TP.seizure] },
      { label: 'Behavioral · Multisystem', icon: 'grid', items: ['Behavioral 3d. ' + TP.nonadh, 'Behavioral 3i. ' + TP.sud, 'Multisystem 11. ' + TP.maternal, 'Multisystem 22. ' + TP.tox] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.resp, TP.emerg] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mHemo, TP.meds, TP.seizP] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: hemodynamic monitoring is listed under Cardiovascular, medications under General, seizure precautions under Neurological. Cardiovascular is 13% of the exam.'
  };

  /* ---------- 1) key picture: urgency vs emergency ---------- */
  D.crisis = {
    intro: 'Crisis = BP <b>&gt; 180</b> and/or <b>&gt; 120</b>. <b>Urgency</b>: no new organ damage. <b>Emergency</b>: severe BP + <b>acute target-organ damage</b> (lower numbers in pregnancy, dissection, previously normal BP).',
    cut: { sbp: 180, dbp: 120 },
    bp: { min: 150, max: 250, start: 196, step: 2 },
    dbp: function (s) { return Math.round(40 + 0.45 * s); },
    organs: [
      { id: 'brain', label: 'Brain', icon: 'brain', findings: [
        { id: 'enceph', label: 'Encephalopathy', text: 'Severe headache, vomiting, confusion, ↓ LOC, seizures, visual changes. Cerebral edema (PRES): reversible with <b>controlled</b> lowering.' },
        { id: 'ich', label: 'ICH (brain bleed)', text: 'Sudden headache, vomiting, focal deficit, ↓ LOC. CT first. Smooth control to SBP 130–140.', speed: 'ICH: SBP 130–140 (not &lt; 130)' },
        { id: 'stroke', label: 'Ischemic stroke', text: 'Focal deficit (face, arm, speech). <b>Permissive</b> BP protects the penumbra unless a lytic or thrombectomy is planned.', speed: 'Ischemic stroke: permissive (treat only ≥ 220/120) unless lytic or thrombectomy (&lt; 185/110 before, ≤ 180/105 for 24 h)' }
      ] },
      { id: 'eyes', label: 'Eyes', icon: 'eye', findings: [
        { id: 'papill', label: 'Papilledema', text: 'Swollen optic disc on fundoscopy: raised intracranial pressure from hypertensive encephalopathy ("malignant hypertension").' },
        { id: 'retina', label: 'Retinal bleeds', text: 'Flame hemorrhages, cotton-wool spots, exudates; blurred or lost vision. Acute retinopathy = organ damage.' }
      ] },
      { id: 'heart', label: 'Heart', icon: 'heart', findings: [
        { id: 'acs', label: 'ACS', text: 'Chest pressure, ST changes, rising troponin: high afterload ↑ O₂ demand.', speed: 'ACS: nitroglycerin ± β-blocker, SBP &lt; 140' }
      ] },
      { id: 'lungs', label: 'Lungs', icon: 'lungs', findings: [
        { id: 'ape', label: 'Pulmonary edema', text: 'Sudden dyspnea, crackles, pink frothy sputum, ↓ SpO₂ ("flash" pulmonary edema): the LV can\'t eject against the pressure.', speed: 'Pulmonary edema: NTG + loop diuretic, SBP &lt; 140' }
      ] },
      { id: 'aorta', label: 'Aorta', icon: 'vessel', findings: [
        { id: 'diss', label: 'Aortic dissection', text: 'Tearing chest / back pain, arm BP difference &gt; 20 mmHg, pulse deficit. The fastest target of all.', speed: 'Dissection: β-blocker first; HR ≤ 60, SBP &lt; 120 in 20 min' }
      ] },
      { id: 'kidneys', label: 'Kidneys', icon: 'kidney', findings: [
        { id: 'aki', label: 'AKI (↑ creatinine)', text: 'Rising creatinine, oliguria: hypertensive nephrosclerosis / thrombotic microangiopathy (schistocytes).' },
        { id: 'hema', label: 'Hematuria', text: 'New blood or protein in the urine = acute kidney damage.' }
      ] },
      { id: 'uterus', label: 'Pregnancy', icon: 'preg', findings: [
        { id: 'preecl', label: 'Preeclampsia', text: 'Pregnant (≥ 20 weeks) or up to 6 weeks postpartum: headache, visual changes, RUQ pain, ↓ platelets, ↑ LFTs (HELLP).', speed: 'Preeclampsia: treat ≥ 160/110 within 30–60 min + magnesium' },
        { id: 'eclampsia', label: 'Eclampsia', text: 'Seizure in preeclampsia: airway, left lateral, <b>magnesium sulfate</b>, BP control, deliver.' }
      ] }
    ],
    triggers: { label: 'Catecholamine / drug triggers (severe surge)', items: [
      { id: 'cocaine', label: 'Cocaine / meth', icon: 'flask', text: 'Sympathomimetic surge: agitation, tachycardia, chest pain. <b>Benzodiazepines first</b>; no β-blocker alone (unopposed α).', speed: 'Sympathomimetic: benzodiazepine first, no β-blocker alone' },
      { id: 'pheo', label: 'Pheochromocytoma', icon: 'flask', text: 'Paroxysms of headache, sweating, palpitations, pallor. Catecholamine-secreting tumor.', speed: 'Pheo: phentolamine (α) before any β-blocker' },
      { id: 'maoi', label: 'MAOI + tyramine', icon: 'flask', text: 'MAOI + tyramine (aged cheese, cured meat, tap beer) or an interacting drug (e.g., meperidine, sympathomimetics, linezolid): catecholamine surge. Phentolamine; stop the trigger.' },
      { id: 'withdraw', label: 'Clonidine / β-blocker stopped', icon: 'flask', emergency: false, text: 'Abrupt stop → rebound surge (tachycardia, ischemia). <b>No organ damage → urgency</b>: restart the drug orally. With organ damage: emergency (phentolamine or labetalol). Teach: never stop suddenly.' }
    ] },
    rows: [{ key: 'where', label: 'Where' }, { key: 'drug', label: 'Drug' }, { key: 'line', label: 'Monitoring' }, { key: 'speed', label: 'How fast' }],
    verdicts: {
      none: { label: 'Not a crisis', sub: 'below 180/120, no organ damage', sev: 'mild',
        rows: { where: 'Recheck after 5 min of rest with the right cuff', drug: 'Oral: restart or adjust home meds', line: 'Cuff', speed: 'Over days to weeks (goal &lt; 130/80)' } },
      urgency: { label: 'URGENCY', sub: 'severe BP, no acute organ damage', sev: 'moderate',
        rows: { where: 'ED / clinic; often home with follow-up in days. <b>Not ICU</b>', drug: '<b>Oral</b>: restart or add home meds', line: 'Cuff (correct size, both arms)', speed: 'Gradually over 24–48 h. No IV push "to chase the number"' } },
      emergency: { label: 'EMERGENCY', sub: 'acute target-organ damage', sev: 'critical',
        rows: { where: '<b>ICU</b>', drug: '<b>IV titratable</b> infusion (nicardipine, clevidipine, labetalol, esmolol...)', line: '<b>Arterial line</b>; BP every 5–15 min while titrating; neuro checks, UO', speed: '<b>No compelling exception:</b> SBP ↓ <b>≤ 25% in hour 1</b> → ~160/100–110 over 2–6 h → normal over 24–48 h' },
        low: 'Below 180/120 but organs are being damaged: <b>still an emergency</b> (e.g., pregnancy ≥ 160/110, dissection, pulmonary edema).' }
    },
    labels: { bp: 'Blood pressure', finds: 'Tap any acute organ damage', exc: 'Compelling exception' }
  };

  /* ---------- 2) how fast: autoregulation + timeline ---------- */
  // Start 240/140 → MAP 173. Hour-1 limit (−25%): 180/105 → MAP 130. Chronic HTN lower limit ~110: ischemia from a ~37% drop.
  D.autoreg = {
    intro: 'The brain keeps its flow steady over a range of MAP. <b>Chronic HTN shifts that range right</b>: a "normal" BP can starve a hypertensive brain, heart and kidneys.',
    start: { sbp: 240, dbp: 140 },
    safe: 25, max: 50,
    curves: [
      { id: 'chronic', label: 'Chronic HTN', sub: 'curve shifted right', lo: 110, hi: 180, sev: 'critical' },
      { id: 'normal', label: 'Normal brain', sub: 'previously normal BP', lo: 60, hi: 150, sev: 'info',
        note: 'A previously normotensive brain (e.g., acute glomerulonephritis, preeclampsia) breaks through at lower pressures. Preeclampsia is an exception with its own target: <b>below 160/110 within 30–60 min</b>.' }
    ],
    texts: {
      none: 'MAP {map}: not lowered yet. An emergency with organ damage needs <b>controlled lowering now</b>: IV titratable drip. Drag the slider.',
      ok: 'MAP {map} sits on the flat part: brain flow holds. Hour 1 = SBP down by <b>no more than 25%</b> (here no lower than ~{s25}/{d25}, MAP {m25}).',
      over: 'A {pct}% drop is more than the hour-1 limit. Flow still holds (MAP {map} &gt; {lo}), but the margin is gone: slow the titration.',
      low: 'MAP {map} is below this brain\'s lower limit (~{lo}): flow falls → <b>ischemia</b> of brain, heart and kidneys. New confusion, dizziness, chest pain, oliguria: <b>slow or stop the drip</b>.',
      high: 'MAP {map} is above this brain\'s upper limit (~{hi}): autoregulation breaks through → hyperperfusion and cerebral edema = <b>hypertensive encephalopathy</b>. A brain used to normal BP breaks through at lower numbers.'
    },
    phases: [
      { id: 'h1', time: 'Hour 1', label: 'SBP ↓ ≤ 25%', sev: 'severe', pct: 25,
        text: '<b>240/140 (MAP {map0}) → no lower than ~{s25}/{d25} (MAP {m25})</b> in the first hour. IV titratable drip, arterial line, BP every 5–15 min.' },
      { id: 'h6', time: 'Hours 2–6', label: '→ ~160/100–110', sev: 'moderate',
        text: 'If stable (neuro status, urine output, no chest pain), lower to about <b>160/100–110</b> over the next 2–6 h.' },
      { id: 'h48', time: '24–48 h', label: '→ normal', sev: 'normal',
        text: 'Then <b>cautiously to normal over 24–48 h</b> while oral meds take over (long-term goal &lt; 130/80). <b>Compelling exceptions</b> (dissection, preeclampsia, pheo, stroke, ICH...) follow their own targets: next section.' }
    ],
    note: 'Teaching model of cerebral autoregulation (limits vary between patients). 2017 ACC/AHA: no compelling condition → SBP ↓ by no more than 25% in hour 1, then to ~160/100–110 over the next 2–6 h, then to normal over 24–48 h.',
    labels: { drop: 'BP drop in hour 1' }
  };

  /* ---------- 3) compelling exceptions (CardioUI classify format, 2nd instance) ---------- */
  D.exceptions = {
    label: 'Exceptions',
    note: '2017 ACC/AHA: SBP &lt; 140 in hour 1 for severe preeclampsia / eclampsia and pheochromocytoma crisis, SBP &lt; 120 within the first hour for dissection; this site uses the faster 20-min dissection target, matching the aortic lesson (2022 ACC/AHA, AACN Core Curriculum). Stroke: 2019 AHA/ASA; ICH: 2022 AHA/ASA, updated to the 2026 goal (read in summary, see the Stroke lesson); pregnancy: ACOG Practice Bulletin 222. SBP &lt; 140 in pulmonary edema and ACS is expert consensus.',
    sets: [
      { id: 'exc', label: 'Exceptions', compareLabel: 'Compare all', cols: 8, colsSm: 4,
        rows: [{ key: 'target', label: 'Target' }, { key: 'first', label: 'Give' }, { key: 'avoid', label: 'Avoid' }, { key: 'why', label: 'Why' }],
        items: [
          { id: 'diss', label: 'Aortic dissection', short: 'Dissection', sub: 'fastest', sev: 'critical',
            rows: { target: '<b>HR ≤ 60</b> and <b>SBP 100–120 (&lt; 120) within 20 min</b>', first: '<b>β-blocker first</b> (esmolol, labetalol); then nicardipine, clevidipine or nitroprusside; IV opioid for pain', avoid: 'Vasodilator alone (reflex tachycardia ↑ shear), hydralazine; anticoagulants', why: 'Cut the force of each beat (dP/dt) on the torn wall' } },
          { id: 'preg', label: 'Severe preeclampsia / eclampsia', short: 'Preeclampsia', sub: '≥ 160/110', sev: 'critical',
            rows: { target: 'SBP ≥ 160 or DBP ≥ 110 (persistent 15 min): treat <b>within 30–60 min</b>; goal below 160/110 (often 140–150/90–100)', first: 'IV <b>labetalol</b>, IV <b>hydralazine</b> or oral immediate-release <b>nifedipine</b>; <b>magnesium sulfate</b> for seizures', avoid: '<b>Nitroprusside</b> (fetal cyanide: last resort), <b>ACE inhibitors / ARBs</b> (fetal toxicity); over-lowering (placental flow)', why: 'Severe-range BP causes maternal stroke; postpartum (≤ 6 weeks) counts too' } },
          { id: 'pheo', label: 'Pheochromocytoma crisis', short: 'Pheo', sub: 'α first', sev: 'severe',
            rows: { target: 'SBP &lt; 140 in hour 1', first: '<b>Phentolamine</b> (α-blocker) first; β-blocker only after α-blockade, for tachycardia', avoid: '<b>β-blocker before α</b>: unopposed α → BP spikes; catecholamine-releasing drugs (e.g., metoclopramide)', why: 'Catecholamine surge from the tumor' } },
          { id: 'ais', label: 'Acute ischemic stroke', short: 'Ischemic stroke', sub: 'permissive', sev: 'moderate',
            rows: { target: 'No lytic <b>and</b> no thrombectomy: treat only if <b>≥ 220/120</b> (lower ≈ 15% in 24 h). Alteplase or thrombectomy: <b>&lt; 185/110 before</b>, <b>≤ 180/105 during and 24 h after</b>', first: 'Labetalol, nicardipine or clevidipine', avoid: 'Lowering a non-lytic patient\'s BP "to normal"; SBP &lt; 140 right after successful thrombectomy (harm in trials); SL nifedipine', why: 'The penumbra lives on collateral flow: pressure-passive' } },
          { id: 'ich', label: 'Intracerebral hemorrhage', short: 'ICH', sub: 'SBP 130–140', sev: 'severe',
            rows: { target: 'SBP 150–220: lower to <b>130–140</b> (2026 guideline; the 2022 one said ~140, keep 130–150), start fast and reach it within ~1 h; <b>not &lt; 130</b>', first: 'Nicardipine, clevidipine or labetalol: smooth, sustained control', avoid: 'SBP &lt; 130 (harm), big rapid drops (e.g., &gt; 70 mmHg) and BP swings', why: 'Limit hematoma growth without starving the brain' } },
          { id: 'coc', label: 'Cocaine / sympathomimetic', short: 'Cocaine', sub: 'no β alone', sev: 'severe',
            rows: { target: 'Calm the surge; usual 25% rule unless ACS or dissection', first: '<b>Benzodiazepines first</b>; then phentolamine, nitroglycerin or a calcium channel blocker', avoid: '<b>Pure β-blockers</b> (e.g., metoprolol, esmolol): unopposed α → more vasoconstriction, coronary spasm', why: 'α + β catecholamine excess' } },
          { id: 'ape', label: 'Acute pulmonary edema', short: 'Pulm. edema', sub: 'unload', sev: 'severe',
            rows: { target: 'Lower promptly: <b>SBP &lt; 140</b>', first: '<b>Nitroglycerin</b> (high dose) or nitroprusside + <b>IV loop diuretic</b>; NIV (CPAP / BiPAP)', avoid: 'β-blockers in decompensated HF; hydralazine alone', why: 'Afterload backs blood into the lungs; nitrates cut preload and afterload' } },
          { id: 'acs', label: 'Acute coronary syndrome', short: 'ACS', sub: 'O₂ demand', sev: 'severe',
            rows: { target: '<b>SBP &lt; 140</b>', first: '<b>Nitroglycerin</b>; β-blocker (esmolol, labetalol, metoprolol) if no HF, shock or bradycardia', avoid: 'Hydralazine (reflex tachycardia), nitroprusside (coronary steal); NTG after a PDE-5 inhibitor', why: 'Cut myocardial O₂ demand (HR × BP), dilate coronaries' } }
        ] }
    ]
  };

  /* ---------- 4) bedside: monitor + patient hotspots ---------- */
  var GCS = { key: 'gcs', label: 'GCS', unit: '', calc: function (v) { return v.gcs; } };
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'ICU · Bed 7',
    bagLabel: 'UO',
    mapTarget: 65,
    teaching: '<b>High BP + new organ damage</b> = emergency. Same BP without damage = urgency. Look head to toe.',
    pearls: [
      { icon: 'gauge', text: 'Before you treat a number: <b>right cuff size, both arms, repeat</b> after rest. A small cuff reads falsely high.' }
    ],
    extras: ['uo', GCS],
    ranges: { uo: { lo: 30, critLo: 20 }, gcs: { lo: 15, critLo: 14 } },
    infoRows: [{ key: 'exam', label: 'Exam' }, { key: 'mon', label: 'Monitor / ECG' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Verdict' }],
    stages: [
      { id: 'u', label: 'Urgency: ran out of pills', short: 'Urgency', sub: 'no damage', sev: 'moderate',
        vitals: { hr: 84, sbp: 204, dbp: 124, spo2: 98, rr: 16, temp: 36.8, pleth: 0.85, rhythm: 'sinus', st: 0, lead: 'II', uo: 60, gcs: 15 },
        patient: { pallor: 0.05, mottle: 0, sweat: 0, cyan: 0, mental: 0, neck: 0, urine: 0.5, conc: 0.3, edema: 0, crackles: 0, rr: 16, flush: 0.25, trachea: 0 },
        info: { exam: 'Mild headache; alert, oriented; clear lungs; normal fundi; no chest pain', mon: 'Sinus 84; LVH voltage, no ST changes', labs: 'Creatinine at baseline, UA bland, troponin negative', plan: 'Urgency: restart oral meds, recheck; not ICU' } },
      { id: 'e', label: 'Emergency: encephalopathy + AKI', short: 'Brain + kidney', sub: 'emergency', sev: 'critical', tag: 'ICU',
        vitals: { hr: 96, sbp: 228, dbp: 134, spo2: 96, rr: 20, temp: 37.0, pleth: 0.8, rhythm: 'sinus', st: 0, lead: 'II', uo: 15, gcs: 13 },
        patient: { pallor: 0.1, mottle: 0, sweat: 0.3, cyan: 0, mental: 2, neck: 0, urine: 0.2, conc: 0.85, edema: 0, crackles: 0, rr: 20, flush: 0.45, trachea: 0 },
        info: { exam: 'Severe headache, vomiting, confused (GCS 13), blurred vision; papilledema', mon: 'Sinus 96; LVH with strain', labs: 'Creatinine 1.0 → 2.6; hematuria + proteinuria; troponin normal', plan: 'Emergency: ICU, arterial line, IV nicardipine; ≤ 25% in hour 1' } },
      { id: 'h', label: 'Emergency: pulmonary edema + ACS', short: 'Heart + lungs', sub: 'emergency', sev: 'critical', tag: 'ICU',
        vitals: { hr: 112, sbp: 214, dbp: 126, spo2: 88, rr: 30, temp: 36.9, pleth: 0.6, rhythm: 'sinus', st: -1.5, lead: 'II', uo: 30, gcs: 15 },
        patient: { pallor: 0.35, mottle: 0, sweat: 0.75, cyan: 0.25, mental: 1, neck: 0.3, urine: 0.35, conc: 0.5, edema: 0.2, crackles: 0.9, rr: 30, flush: 0, trachea: 0 },
        info: { exam: 'Bolt upright, pink frothy sputum, crackles to the apices; chest pressure 7/10', mon: 'Sinus tach 112; new ST depression V4–V6', labs: 'Troponin rising; BNP high; CXR: bilateral edema', plan: 'Emergency: high-dose NTG + IV furosemide, CPAP / BiPAP; SBP < 140' } }
    ],
    hotspots: [
      { id: 'neuro', x: 254, y: 96, ax: 200, ay: 126, icon: 'brain', title: 'Neuro', short: 'Neuro',
        look: ['Severe headache, vomiting, confusion, ↓ LOC, seizure = encephalopathy (or ICH)', 'Focal deficit (weakness, aphasia, facial droop) = stroke or ICH: stroke alert, CT', 'GCS + pupils q1h (more often while titrating); seizure precautions'],
        now: ['Mild headache; alert, oriented', 'Severe headache, vomiting; confused (GCS 13)', 'Anxious, alert; no focal deficit'] },
      { id: 'eyes', x: 140, y: 150, ax: 196, ay: 134, icon: 'eye', title: 'Eyes + nose', short: 'Eyes',
        look: ['Blurred or lost vision, papilledema, flame hemorrhages, cotton-wool spots = acute retinopathy', 'Epistaxis is common with high BP: pressure, lean forward. Not an emergency on its own'],
        now: ['Vision normal; brief nosebleed this morning', 'Blurred vision; papilledema', 'Vision normal'] },
      { id: 'chest', x: 236, y: 300, ax: 258, ay: 205, icon: 'heart', title: 'Chest + back pain', short: 'Chest',
        look: ['Pressure / tightness → ACS: 12-lead, troponin', 'Tearing chest or back pain → dissection: both arms, CTA, β-blocker first', 'No anticoagulant until dissection is excluded'],
        now: ['None', 'None', 'Crushing pressure 7/10'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'lungs', title: 'Breathing', short: 'Breathing',
        look: ['Dyspnea, orthopnea, crackles, pink frothy sputum, ↓ SpO₂ = acute pulmonary edema', 'Sit up, O₂ / CPAP or BiPAP; nitroglycerin + IV loop diuretic'],
        now: ['RR 16, clear', 'RR 20, clear', 'RR 30, crackles to the apices, SpO₂ 88%'] },
      { id: 'arms', x: 330, y: 254, ax: 342, ay: 216, icon: 'pulse', title: 'BP: cuff + both arms', short: 'Both arms',
        look: ['Right cuff: bladder length encircles ≥ 80% of the arm (width ≈ 40%); too small reads falsely high', 'Arm at heart level, back supported, feet flat; repeat after rest', 'BP in both arms: a difference > 20 mmHg → think dissection'],
        now: ['R 204/124 · L 200/122; repeat 202/124', 'R 228/134 · L 224/132', 'R 214/126 · L 210/124'] },
      { id: 'uo', x: 580, y: 52, icon: 'kidney', title: 'Kidneys + urine', short: 'Urine',
        look: ['Oliguria (< 0.5 mL/kg/h), ↑ creatinine, hematuria, proteinuria = kidney damage', 'Hourly UO, strict I&O, avoid nephrotoxins', 'New oliguria during treatment = BP may be falling too fast'],
        now: ['60 mL/h, clear', '15 mL/h, tea-colored (hematuria)', '30 mL/h'] },
      { id: 'art', x: 420, y: 52, icon: 'gauge', title: 'Arterial line', short: 'Art line',
        look: ['Arterial line for any IV titratable drip: beat-to-beat BP', 'Level and zero at the phlebostatic axis; a damped waveform under-reads SBP', 'Confirm a surprising number before a big titration change'],
        now: ['Not needed: cuff BP', 'Placed: 228/134 (MAP 165)', 'Placed: 214/126 (MAP 155)'] },
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: 'ECG', short: 'ECG',
        look: ['LVH ± strain = long-standing HTN', 'New ST depression / elevation, T inversion = ischemia: 12-lead, troponin', 'During treatment: reflex tachycardia (nicardipine, hydralazine) or bradycardia / block (labetalol, esmolol)'],
        now: ['Sinus 84; LVH voltage', 'Sinus 96; LVH with strain', 'Sinus tach 112; new ST depression V4–V6'] },
      { id: 'labs', x: 120, y: 330, icon: 'flask', title: 'Labs + tests', short: 'Labs',
        look: ['BMP / creatinine, urinalysis (blood, protein), CBC + smear (schistocytes), troponin, BNP; CXR; head CT if neuro signs', 'Urine tox screen (cocaine, meth) and a pregnancy test in anyone who could be pregnant'],
        now: ['Creatinine 1.0, UA bland, troponin negative', 'Creatinine 2.6 (baseline 1.0); UA blood + protein; tox and hCG negative', 'Troponin rising; BNP high; creatinine 1.3'] }
    ]
  };

  /* ---------- 5) fix it ---------- */
  D.fix = { steps: [
    { icon: 'gauge', title: 'Confirm the number', bullets: ['<b>Right cuff size</b>, arm at heart level, repeat after rest', 'BP in <b>both arms</b> (&gt; 20 mmHg difference → dissection?)', 'Ask: missed meds? Drugs (cocaine, meth, MAOI)? Pregnant / postpartum?'] },
    { icon: 'search', title: 'Hunt for organ damage', bullets: ['Neuro exam + GCS, vision, fundi; chest pain, crackles, SpO₂', '12-lead ECG, troponin, BMP / creatinine, urinalysis, CBC + smear, BNP, CXR', 'Head CT if neuro signs; CTA if dissection is possible; <b>tox screen</b> and <b>pregnancy test</b>'] },
    { icon: 'bed', title: 'Emergency → ICU set-up', bullets: ['<b>Arterial line</b>; continuous ECG, SpO₂', 'Dedicated IV line for a <b>titratable infusion</b> (nicardipine, clevidipine, labetalol, esmolol...); enalaprilat and fenoldopam are rarely used', 'Urgency (no damage) → oral meds, not ICU'], warn: 'No sublingual nifedipine and no repeated IV pushes to "chase" a number: uncontrolled drops cause stroke and MI.' },
    { icon: 'clock', title: 'Lower it on schedule', bullets: ['No compelling condition: SBP ↓ <b>≤ 25% in hour 1</b> → ~160/100–110 over 2–6 h → normal over 24–48 h', 'Exceptions: dissection (β-blocker first, SBP &lt; 120 in 20 min), preeclampsia, pheo, stroke, ICH, cocaine', 'BP every 5–15 min while titrating'] },
    { icon: 'eye', title: 'Watch, then hand over to oral', bullets: ['Neuro q1h, <b>UO hourly</b>; new confusion, chest pain or oliguria as BP falls = <b>too fast</b>: slow / stop, notify', 'Seizure precautions in encephalopathy and eclampsia', 'Oral meds <b>before</b> weaning; find the cause (adherence, cost, drugs); teach: never stop clonidine or β-blockers suddenly'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'drip', label: 'First-line drips' }, { id: 'spec', label: 'Special cases' }],
    start: 'drip',
    items: [
      { id: 'nicardipine', group: 'drip', name: 'Nicardipine', icon: 'syringe', tag: 'CCB', dose: '5 mg/h IV, ↑ 2.5 mg/h every 5–15 min, <b>max 15 mg/h</b>',
        give: ['Most emergencies: predictable, titratable', 'Arterial line; peripheral line: watch the site'],
        hold: ['Hypotension, too-fast drop', '<b>Reflex tachycardia</b> (add a β-blocker in dissection)', 'Severe aortic stenosis'] },
      { id: 'clevidipine', group: 'drip', name: 'Clevidipine', icon: 'syringe', tag: 'CCB', dose: '1–2 mg/h IV, double every 90 s, then smaller steps every 5–10 min; max per labeling (32 mg/h)',
        give: ['Ultra-short acting (minutes): easy to titrate', '<b>Lipid emulsion</b> (~2 kcal/mL): count the calories, aseptic handling'],
        hold: ['<b>Soy or egg allergy</b>', 'Defective lipid metabolism (pathologic hyperlipidemia, lipoid nephrosis, pancreatitis with hyperlipidemia)', 'Severe aortic stenosis'] },
      { id: 'labetalol', group: 'drip', name: 'Labetalol', icon: 'heart', tag: 'α + β', dose: '20 mg IV over 2 min, then 20–80 mg every 10 min (<b>max 300 mg total</b>), or infusion 0.5–2 mg/min',
        give: ['HR and BP both high; dissection, stroke, ICH, pregnancy', 'Check HR and BP before each dose'],
        hold: ['HR &lt; 60, 2nd / 3rd-degree <b>heart block</b>', '<b>Decompensated HF</b>', '<b>Asthma / bronchospasm</b>', 'Acute cocaine / meth intoxication'] },
      { id: 'esmolol', group: 'drip', name: 'Esmolol', icon: 'heart', tag: 'β1', dose: '500 mcg/kg over 1 min, then 50–300 mcg/kg/min',
        give: ['<b>Ultra-short</b> (half-life ~9 min): first in dissection', 'Perioperative HTN, tachycardia'],
        hold: ['Bradycardia, heart block', 'Decompensated HF, cardiogenic shock', 'Cocaine (unopposed α)'] },
      { id: 'snp', group: 'drip', name: 'Nitroprusside', icon: 'syringe', tag: 'arterial + venous', dose: 'Start 0.3 (0.25–0.5) mcg/kg/min, titrate every few minutes; <b>max 10 mcg/kg/min for ≤ 10 min</b>',
        give: ['Very potent, seconds to act: arterial line', '<b>Protect from light</b>; thiosulfate with high doses'],
        hold: ['<b>Cyanide / thiocyanate toxicity</b>: metabolic acidosis, ↑ lactate, confusion (risk: high dose, prolonged use, renal / hepatic failure)', '↑ ICP; ACS (coronary steal); pregnancy'] },
      { id: 'ntg', group: 'spec', name: 'Nitroglycerin', icon: 'syringe', tag: 'venous', dose: '5 mcg/min IV, ↑ 5 mcg/min every 3–5 min (max 200)',
        give: ['<b>ACS</b> and <b>pulmonary edema</b>: ↓ preload (+ afterload at high dose)', 'Headache is common'],
        hold: ['<b>PDE-5 inhibitor</b> in the last 24–48 h', 'RV infarct, hypotension', 'Weak alone for other emergencies'] },
      { id: 'hydralazine', group: 'spec', name: 'Hydralazine', icon: 'syringe', tag: 'pregnancy', dose: '5–10 mg IV over 2 min; pregnancy: repeat every 20 min per protocol',
        give: ['<b>Severe preeclampsia</b> (with labetalol, nifedipine)'],
        hold: ['Unpredictable, long-lasting drop', '<b>Reflex tachycardia</b>: avoid in dissection, ACS'] },
      { id: 'phentolamine', group: 'spec', name: 'Phentolamine', icon: 'block', tag: 'α-blocker', dose: '5 mg IV, repeat every 10 min as needed',
        give: ['<b>Pheochromocytoma</b>, cocaine, MAOI crisis', 'Antidote for vasopressor <b>extravasation</b> (SC infiltration)'],
        hold: ['Tachycardia, angina (reflex)', 'Hypotension'] }
    ]
  };

  /* ---------- 6) watch for (redflags) ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'drip', label: 'From the drips' }, { id: 'dz', label: 'From the disease' }],
    items: [
      { group: 'drip', icon: 'brain', label: 'BP dropping too fast', when: 'Below the shifted autoregulation range', sev: 'critical',
        signs: ['New confusion, dizziness, ↓ LOC, focal deficit', 'Chest pain, ST changes', 'Oliguria, ↑ creatinine'],
        do: ['<b>Decrease or stop the drip</b>; notify the provider', 'Neuro check, 12-lead, UO; head CT if no better', 'Re-set the target: ≤ 25% in hour 1'] },
      { group: 'drip', icon: 'flask', label: 'Nitroprusside toxicity', when: 'High dose, > 24–48 h, renal / hepatic failure', sev: 'critical',
        signs: ['Metabolic acidosis, ↑ lactate, ↑ SvO₂ (cyanide)', 'Confusion, seizures, tinnitus, blurred vision (thiocyanate)', 'Needing more drug for the same effect'],
        do: ['Stop the infusion; notify', 'ABG, lactate, thiocyanate level', 'Antidote per order (hydroxocobalamin, sodium thiosulfate)'] },
      { group: 'drip', icon: 'pulse', label: 'Reflex tachycardia', when: 'Nicardipine, hydralazine, nitrates', sev: 'severe',
        signs: ['HR rising as BP falls', 'Palpitations, chest pain'],
        do: ['Notify; consider a β-blocker (first in dissection, ACS)', 'Check volume status'] },
      { group: 'drip', icon: 'heart', label: 'Bradycardia · heart block', when: 'Labetalol, esmolol', sev: 'severe',
        signs: ['HR &lt; 50–60, new PR prolongation, 2nd / 3rd-degree block', 'Wheeze (bronchospasm), new crackles (HF)'],
        do: ['Hold the dose / stop the drip', 'Atropine and pacing per ACLS if unstable', 'Switch to a non-β drug'] },
      { group: 'drip', icon: 'drop', label: 'Hypotension after the drip starts', when: 'Often volume depleted (pressure natriuresis)', sev: 'severe',
        signs: ['SBP below target, MAP &lt; 65', 'Dizziness, ↓ UO'],
        do: ['Stop / reduce the drip; lay flat', 'Fluid bolus per order', 'Check the art line (level, damping) vs a cuff'] },
      { group: 'dz', icon: 'bolt', label: 'Seizure', when: 'Encephalopathy, eclampsia', sev: 'critical',
        signs: ['Tonic-clonic activity, post-ictal ↓ LOC', 'Pregnant / postpartum: eclampsia'],
        do: ['Airway, side-lying, suction, O₂; time it', 'Benzodiazepine; eclampsia: <b>magnesium sulfate</b>', 'Control BP; seizure precautions'] },
      { group: 'dz', icon: 'brain', label: 'New neuro change', when: 'ICH or stroke', sev: 'critical',
        signs: ['Sudden severe headache, vomiting, ↓ GCS', 'Unequal pupils, weakness, aphasia'],
        do: ['Stroke alert; STAT head CT', 'Hold anticoagulants; follow the ICH or stroke targets', 'Neuro checks every 15 min'] },
      { group: 'dz', icon: 'vessel', label: 'Tearing chest / back pain', when: 'Aortic dissection', sev: 'critical',
        signs: ['Abrupt tearing pain, arm BP difference &gt; 20 mmHg', 'Pulse deficit, new AR murmur, neuro deficit'],
        do: ['<b>β-blocker first</b>: HR ≤ 60, then SBP &lt; 120 within 20 min', 'No anticoagulants; CTA; surgery consult', 'See the aortic lesson'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  // 228/134 → MAP 165. Hour-1 floor (−25%): MAP 124 (SBP 171). Too-fast drop: 128/78 → MAP 95 (−42%).
  var S0 = { sbp: 228, dbp: 134 }, M0 = map(S0.sbp, S0.dbp), M25 = Math.round(M0 * 0.75), SB25 = Math.round(S0.sbp * 0.75);
  D.case = {
    title: 'Mr. D, 58: "Worst headache, I can\'t see right"',
    intro: 'Ran out of his BP pills 5 days ago. Severe headache, vomiting, now confused. Fundi: <b>papilledema</b>. Creatinine 2.6 (baseline 1.0), hematuria.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'uo', label: 'UO', unit: 'mL/h' }, { key: 'gcs', label: 'GCS', unit: '/15' }],
    ranges: { uo: { lo: 30, critLo: 20 }, gcs: { lo: 15, critLo: 14 } },
    start: { hr: 96, sbp: S0.sbp, dbp: S0.dbp, uo: 15, gcs: 13 },
    steps: [
      { label: 'Name it', cue: 'BP <b>228/134</b> in both arms with the right cuff. Confused, papilledema, new AKI.', ask: 'Urgency or emergency?',
        options: [
          { text: 'Emergency: ICU, art line, IV titratable drip', ok: true, why: 'Acute damage to brain, eyes and kidneys = <b>hypertensive encephalopathy with AKI</b>. Severe BP + organ damage = emergency: ICU, arterial line, IV titratable drug.' },
          { text: 'Urgency: restart his home pills and recheck in 2 h', why: 'Confusion, papilledema and new AKI are acute organ damage. Oral meds and a recheck are for urgency (no damage).' },
          { text: 'Head CT first; no BP treatment until it is read', why: 'Get the CT (rule out ICH / stroke), but don\'t delay controlled lowering: set up the ICU drip in parallel.' },
          { text: 'Pain is driving the BP: give an opioid and recheck', why: 'Pain can raise BP, but papilledema and AKI are not from pain. Treat the emergency.' }
        ] },
      { label: 'First orders', cue: 'ICU bed ready. Head CT: <b>no bleed</b>. Which orders do you anticipate?',
        options: [
          { text: 'Art line + nicardipine 5 mg/h, titrate up', ok: true, why: 'Titratable and predictable: ↑ 2.5 mg/h every 5–15 min (max 15 mg/h). The arterial line gives beat-to-beat BP.' },
          { text: 'Sublingual nifedipine 10 mg now', why: 'Sudden, uncontrolled fall: stroke, MI, death. Not titratable; <b>never</b> for a hypertensive emergency.' },
          { text: 'Oral clonidine 0.2 mg, then 0.1 mg every hour', why: 'An urgency tool: slow, not titratable, sedating, rebound risk. An emergency needs an IV titratable drip.' },
          { text: 'Repeat IV pushes until the BP is normal', why: 'Pushes cause swings and overshoot; "normal" is the wrong target in hour 1.' }
        ],
        after: { hr: 100, sbp: 220, dbp: 130 } },
      { label: 'Set the target', cue: 'Start <b>228/134, MAP ' + M0 + '</b>. Where should he be at the end of hour 1?',
        options: [
          { text: 'MAP no lower than ~' + M25 + ' (SBP ~' + SB25 + ')', ok: true, why: '≤ 25% in hour 1: ' + M0 + ' × 0.75 ≈ <b>' + M25 + '</b> (SBP 228 × 0.75 ≈ ' + SB25 + '). Then ~160/100–110 over 2–6 h and normal over 24–48 h: his autoregulation curve is shifted right.' },
          { text: '120/80 within the hour to protect his kidneys', why: 'Too fast: below his shifted autoregulation range → brain, heart and kidney ischemia.' },
          { text: 'SBP below 140 within the hour', why: 'That pace is for preeclampsia / eclampsia, pheo (SBP &lt; 140) and ICH (130–140); dissection is even faster (&lt; 120). Not for hypertensive encephalopathy.' },
          { text: 'No lowering for 24 h: permissive hypertension', why: 'Permissive BP is for ischemic stroke without lytics. Encephalopathy needs controlled lowering now.' }
        ],
        after: { hr: 98, sbp: 172, dbp: 102, uo: 25, gcs: 14 } },
      { label: 'Too fast', cue: 'Hour 2: the drip was turned up to 15 mg/h "to get him normal". Now <b>128/78 (MAP 95)</b>, a 42% drop. Newly drowsy, nauseated; UO 10 mL/h.',
        vitals: { hr: 106, sbp: 128, dbp: 78, uo: 10, gcs: 12 },
        options: [
          { text: 'Turn the drip down or pause it; neuro check', ok: true, why: 'Notify the provider. Hypoperfusion from a too-rapid drop below his autoregulation limit. Back off, let MAP return to the planned range, recheck neuro and UO; head CT if no better.' },
          { text: 'Keep titrating up: he is finally normotensive and resting quietly', why: 'Normal for you is ischemic for him. New drowsiness + oliguria = hypoperfusion.' },
          { text: 'Give IV lorazepam for the restlessness and nausea', why: 'Sedation hides the neuro exam. The problem is perfusion: reduce the drip.' },
          { text: 'Start norepinephrine to raise the MAP', why: 'Remove the cause first: turn down the vasodilator. A pressor is not the answer to over-treatment.' }
        ],
        after: { hr: 96, sbp: 166, dbp: 100, uo: 30, gcs: 14 } },
      { label: 'Keep it steady', cue: 'Hour 3: <b>166/100</b>, more awake, UO 30 mL/h.',
        options: [
          { text: 'Aim ~160/100–110 by hour 6; oral meds first', ok: true, why: 'Neuro checks and UO hourly; start oral meds before weaning the drip. Then normal over 24–48 h. Overlap oral agents with the drip, and find out why he ran out (cost, access, side effects).' },
          { text: 'Stop the drip and switch to oral clonidine', why: 'Encephalopathy and AKI are still resolving: wean only once oral meds are working. Clonidine sedates (clouds the neuro exam) and rebounds if missed.' },
          { text: 'Aim for 120/80 by hour 6 to protect the kidneys', why: 'Too fast: normal is reached over 24–48 h, not 6 h.' },
          { text: 'Space BP checks to once per shift now that he is better', why: 'While titrating: arterial line, BP every 5–15 min, then per protocol.' }
        ],
        after: { hr: 88, sbp: 158, dbp: 98, uo: 45, gcs: 15 } }
    ],
    summary: 'Organ damage = emergency → ICU, arterial line, IV titratable drug → ≤ 25% in hour 1 (MAP ' + M0 + ' → ~' + M25 + ') → ~160/100–110 by 6 h → normal over 24–48 h. Too fast = new neuro signs or oliguria: back off.'
  };

  /* ---------- 8) test ---------- */
  D.quiz = [
    { tag: 'Do the math', plan: [TP.htn, TP.enceph, TP.hemo],
      q: 'A patient with hypertensive encephalopathy has BP 210/130 mmHg (MAP 157). Which MAP is the most appropriate goal at the end of the first hour?',
      options: ['About 118 mmHg', 'About 94 mmHg', 'About 80 mmHg', 'About 157 mmHg, unchanged'], answer: 0,
      why: 'Lower by no more than 25% in hour 1: 157 × 0.75 ≈ 118 mmHg (SBP 210 × 0.75 ≈ 158). 94 is a 40% drop and 80 is "normal": both risk ischemia in a brain whose autoregulation is shifted right. Leaving it unchanged ignores ongoing organ damage.' },
    { tag: 'Dissection', plan: [TP.aortic, TP.htn, TP.meds],
      q: 'A patient with an acute type B aortic dissection has BP 198/112 mmHg and HR 104/min. Which medication should the nurse expect to start FIRST?',
      options: ['Esmolol infusion', 'Nicardipine infusion', 'Nitroprusside infusion', 'Hydralazine IV'], answer: 0,
      why: 'β-blocker first: lower HR to ≤ 60 and the force of ejection, then add a vasodilator to bring SBP below 120 within 20 minutes. A vasodilator first causes reflex tachycardia and more shear on the tear.' },
    { tag: 'Cocaine', plan: [TP.sud, TP.tox, TP.meds],
      q: 'A 26-year-old after cocaine use has BP 204/118 mmHg, HR 128/min, agitation and chest pain. Which order should the nurse question?',
      options: ['Metoprolol 5 mg IV', 'Lorazepam 2 mg IV', 'Sublingual nitroglycerin 0.4 mg', 'Phentolamine 5 mg IV'], answer: 0,
      why: 'A pure β-blocker in acute cocaine toxicity leaves α-receptors unopposed: worse vasoconstriction, coronary spasm and higher BP. Benzodiazepines come first; nitroglycerin, phentolamine or a calcium channel blocker can follow.' },
    { tag: 'Nitroprusside', plan: [TP.meds, TP.htn],
      q: 'Day 3 of a nitroprusside infusion at 6 mcg/kg/min in a patient with chronic kidney disease. New confusion, lactate 6.8 mmol/L, metabolic acidosis and SvO₂ 84%. The nurse suspects:',
      options: ['Cyanide / thiocyanate toxicity', 'Too-rapid BP reduction', 'Early septic shock', 'Recurrent hypertensive encephalopathy'], answer: 0,
      why: 'Nitroprusside releases cyanide (metabolized to thiocyanate, cleared by the kidneys). High dose, prolonged use and renal failure raise the risk. Cyanide blocks O₂ use: lactic acidosis with a HIGH SvO₂. Stop the drip and notify; antidote per order.' },
    { tag: 'Clevidipine', plan: [TP.meds, TP.htn],
      q: 'Which finding in the history should make the nurse question an order for clevidipine?',
      options: ['Allergy to soy and eggs', 'Penicillin allergy with hives', 'Asthma treated with an inhaled steroid', 'Type 2 diabetes on metformin'], answer: 0,
      why: 'Clevidipine is a lipid emulsion containing soybean oil and egg yolk phospholipids: contraindicated with soy or egg allergy and with defective lipid metabolism. It provides about 2 kcal/mL.' },
    { tag: 'Stroke + lytics', plan: [TP.stroke, TP.htn],
      q: 'A patient with acute ischemic stroke is otherwise eligible for alteplase. BP is 196/114 mmHg. Which action is MOST appropriate?',
      options: ['Lower BP below 185/110, then give alteplase', 'Treat only if BP rises above 220/120', 'Give alteplase now and recheck the BP in 1 hour', 'Lower SBP below 140 before alteplase'], answer: 0,
      why: 'Before alteplase, BP must be < 185/110 (e.g., labetalol or nicardipine) and then kept ≤ 180/105 during and for 24 hours after. The 220/120 threshold applies only to patients who are NOT getting a lytic or thrombectomy.' },
    { tag: 'Preeclampsia', plan: [TP.maternal, TP.htn, TP.meds],
      q: 'A patient at 32 weeks\' gestation has BP 168/112 and 166/114 mmHg fifteen minutes apart, with a severe headache. Which plan is BEST?',
      options: ['IV labetalol within 30–60 minutes and magnesium sulfate', 'Nitroprusside infusion titrated to 120/80 mmHg', 'Recheck BP in 4 hours and treat only if it is still high', 'Enalaprilat 1.25 mg IV every 6 hours'], answer: 0,
      why: 'Severe-range BP (≥ 160 systolic or ≥ 110 diastolic, persistent 15 min) in preeclampsia is treated within 30–60 minutes with IV labetalol, IV hydralazine or oral immediate-release nifedipine; magnesium sulfate prevents eclamptic seizures. ACE inhibitors are contraindicated in pregnancy; nitroprusside is a last resort.' },
    { tag: 'Urgency vs emergency', plan: [TP.htn, TP.aki, TP.emerg],
      q: 'Which patient has a hypertensive EMERGENCY?',
      options: ['BP 186/112, new hematuria, creatinine 1.0 → 2.4', 'BP 222/128, mild headache, normal exam and normal labs', 'BP 198/124 after missed doses; anxious but well', 'BP 190/116 with stable chronic kidney disease'], answer: 0,
      why: 'Acute target-organ damage (here, acute kidney injury with hematuria) defines an emergency, even at a lower number. A higher BP without acute damage is an urgency: oral meds and close follow-up.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Whelton PK, Carey RM, Aronow WS, et al. 2017 ACC/AHA/AAPA/ABC/ACPM/AGS/APhA/ASH/ASPC/NMA/PCNA guideline for the prevention, detection, evaluation, and management of high blood pressure in adults: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines. Hypertension. 2018;71(6):e13-e115.',
      'Powers WJ, Rabinstein AA, Ackerson T, et al. Guidelines for the early management of patients with acute ischemic stroke: 2019 update to the 2018 guidelines for the early management of acute ischemic stroke: a guideline for healthcare professionals from the American Heart Association/American Stroke Association. Stroke. 2019;50(12):e344-e418.',
      'Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 guideline for the management of patients with spontaneous intracerebral hemorrhage: a guideline from the American Heart Association/American Stroke Association. Stroke. 2022;53(7):e282-e361.',
      'American College of Obstetricians and Gynecologists. Gestational hypertension and preeclampsia: ACOG Practice Bulletin, Number 222. Obstet Gynecol. 2020;135(6):e237-e260.',
      'Isselbacher EM, Preventza O, Hamilton Black J III, et al. 2022 ACC/AHA guideline for the diagnosis and management of aortic disease: a report of the American Heart Association/American College of Cardiology Joint Committee on Clinical Practice Guidelines. Circulation. 2022;146(24):e334-e482.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Emergency vs urgency, the first-hour ≤ 25% rule, compelling conditions and IV drug doses follow the 2017 ACC/AHA guideline; stroke and ICH targets the 2019 and 2022 AHA/ASA guidelines, with the 2026 ICH goal; severe hypertension in pregnancy ACOG Practice Bulletin 222; aortic dissection targets match the aortic lesson (2022 ACC/AHA). Verify against current editions, product labels (e.g., clevidipine maximum dose and lipid limits) and local protocols. The 2025 AHA/ACC high blood pressure guideline renames urgency "severe hypertension without acute target-organ damage" and keeps the ≤ 25% first-hour rule and the compelling-condition targets; the exam may still say "urgency". Dissection HR target: ≤ 60 in many nursing texts; the 2022 ACC/AHA aortic guideline accepts 60–80 if lower is not tolerated (see the aortic lesson).',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
