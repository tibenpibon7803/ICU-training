/*
 * Distributive shock — page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js,
 * assets/cardio/cardio.js (incl. its add-on blocks "part 2" (calc), "part 3" (spot) and "part 4" (receptors, criteria,
 * vis 'vessel')) and assets/lesson/lesson.js (titrate, redflags)). Fields marked "html" there may contain simple inline HTML.
 * 'name@key' in a section's components = a second instance of a component fed from D[key] (shock.js mount).
 * Clinical source of truth: Surviving Sepsis Campaign 2021 (Evans 2021), Sepsis-3 (Singer 2016), anaphylaxis 2023 practice
 * parameter update (Golden 2024, AAAAI/ACAAI) and World Allergy Organization guidance 2020 (Cardona 2020), AANS/CNS 2013
 * acute cervical spine and spinal cord injury guidelines (Walters 2013), 2024 AO Spine/Praxis guideline on hemodynamic
 * management of acute SCI (Kwon 2024), AACN Core Curriculum (Hartjes 2023) and AACN Procedure Manual (Johnson 2023).
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026,
 * Adult CCRN Test Plan. Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Shock states', href: 'index.html' },
    links: [{ label: 'Multisystem', href: '../../index.html#multisystem', icon: 'grid' }, { label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: '../../index.html#multisystem' }, { label: '17. Shock states', href: 'index.html' }, { label: 'Distributive' }],
    end: 'Done with distributive shock? That completes all four shock types.',
    next: { pre: 'Finish', label: 'compare all four on the overview', href: 'index.html' },
    endLinks: [{ label: 'Related: ARDS (sepsis is its #1 cause: lung-protective ventilation, proning)', href: '../pulmonary/ards.html', icon: 'lungs' },
      { label: 'Related: Pneumonia (the most common source of sepsis: cultures, antibiotics, steroids)', href: '../pulmonary/acute-respiratory-infection.html', icon: 'lungs' },
      { label: 'Related: Adrenal insufficiency (when pressors do not work)', href: '../endocrine/adrenal-insufficiency.html', icon: 'gland' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Distributive Shock',
    lead: 'The tank and the pump are fine: the PIPES dilate (and often leak). SVR falls, blood pools, and the volume is suddenly too small for the space. Septic, anaphylactic, neurogenic.',
    eyebrow: 'CCRN test plan · Multisystem 16 + 17 · Neurological 2f',
    format: { type: 'full', min: 60 },
    hero: ['#0b2c4d', '#1864ab', '#3bc9db'],
    chips: [
      { label: 'SVR', dir: 'down', nl: '800–1200' }, { label: 'CVP', dir: 'down/nl', nl: '2–6' }, { label: 'CO / CI', dir: 'var', nl: '2.5–4' },
      { label: 'HR', dir: 'var', nl: '60–100' }, { label: 'ScvO₂', dir: 'up/nl', nl: '70–80%' }, 'Warm skin early'
    ],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: inside distributive shock', sub: 'About 2½ minutes, narrated: why wide, leaky pipes drop the pressure, and how each cause is fixed.', components: ['journey'] },
      { id: 'causes', nav: 'Causes', title: 'Causes: three ways the pipes go wide', sub: 'Pick a cause. "Compare all" puts septic, anaphylactic and neurogenic side by side.', components: ['classify', 'causes'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside: which distributive shock?', sub: 'Pick a picture. Tap the numbered chips to assess. Watch the HR, the temperature and the SVR.', components: ['bedside'] },
      { id: 'inside', nav: 'Inside the body', title: 'Inside the body: wide, leaky pipes', sub: 'Step through what happens when vascular tone is lost.', components: ['body'] },
      { id: 'septic', nav: 'Septic', title: 'Septic shock', sub: 'Name it (Sepsis-3), run the hour-1 bundle, then do the bedside math. The full Sepsis lesson (Multisystem 16) is coming separately.', components: ['criteria', 'pillars', 'calc@calcSepsis', 'classify@warmCold'] },
      { id: 'pressors', nav: 'Vasopressors', title: 'Vasopressors: which receptor does what?', sub: 'Tap a drug: its receptors light up and HR, SVR, CO and MAP change. Then climb the septic shock ladder.', components: ['receptors'] },
      { id: 'anaphylaxis', nav: 'Anaphylaxis', title: 'Anaphylactic shock', sub: 'Recognize it in seconds. Epinephrine IM first: everything else comes after.', components: ['tiles', 'contra', 'calc@calcAna', 'redflags'] },
      { id: 'neurogenic', nav: 'Neurogenic', title: 'Neurogenic shock', sub: 'Cord injury at T6 or above: hypotension with a SLOW heart and warm, dry skin. Rule out bleeding first.', components: ['classify@neuroCmp', 'titrate', 'redflags@neuroFlags'] },
      { id: 'match', nav: 'Match it', title: 'Match the shock', sub: 'Read SVR, CO, CVP, HR and the skin: name the shock. Then compare all the profiles.', components: ['spot', 'profiles'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: fill, squeeze, treat the cause', sub: 'Step through care. Flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Distributive shock simulator', sub: 'Three patients: septic shock from pneumonia, anaphylaxis to an IV antibiotic, neurogenic shock after a C5 injury.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-distributive.html?embed=1',
    href: 'journey-distributive.html',
    title: '3D animation: inside distributive shock',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    shock: 'Shock states (e.g., distributive, obstructive)',
    sepsis: 'Sepsis',
    sirs: 'Systemic inflammatory response syndrome (SIRS)',
    mods: 'Multi-organ dysfunction syndrome (MODS)',
    infect: 'Infectious diseases',
    hai: 'Healthcare-associated infections',
    pna: 'Acute respiratory infection (e.g., pneumonia)',
    sci: 'Acute spinal cord injury',
    neuro: 'Neurogenic shock',
    txr: 'Transfusion reactions (e.g., TRALI, TACO)',
    adrenal: 'Adrenal insufficiency',
    early: 'Early sepsis identification',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    resp: 'Evaluate patient’s response to interventions',
    fluid: 'Manage patient fluid and electrolyte balance',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    vasc: 'vascular access',
    pace: 'temporary pacing',
    spinal: 'spinal precautions',
    temp: 'temperature monitoring and regulation devices',
    airway: 'airway management'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Multisystem', icon: 'grid', items: ['17. ' + TP.shock, '16. ' + TP.sepsis, '20. ' + TP.sirs, '12. ' + TP.mods, '10. ' + TP.infect, '9. ' + TP.hai] },
      { label: 'Neurological', icon: 'brain', items: ['a. ' + TP.sci, 'f. ' + TP.neuro] },
      { label: 'Respiratory · Hematology/Immunology · Endocrine', icon: 'lungs', items: ['Respiratory 5. ' + TP.pna, 'Hematology/Immunology 2f. ' + TP.txr, 'Endocrine 1a. ' + TP.adrenal] },
      { label: 'Nursing actions', icon: 'check', items: [TP.early, TP.hemo, TP.emerg, TP.resp, TP.fluid] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.meds, TP.mHemo, TP.vasc, TP.pace, TP.spinal, TP.temp, TP.airway] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Anaphylaxis is not listed as its own item: it is tested as a distributive shock state (and as a transfusion or drug reaction). Multisystem is 16% of the exam; Musculoskeletal, Neurological, Behavioral/Psychosocial 18%.'
  };

  /* ---------- 1) causes: the three distributive shocks (classify, tabbed) + the full list (causes) ---------- */
  D.classify = {
    label: 'Distributive shock causes',
    sets: [{ id: 'three', label: 'The big three', compareLabel: 'Compare all',
      rows: [{ key: 'why', label: 'Why the pipes widen' }, { key: 'look', label: 'Looks like' }, { key: 'hr', label: 'Heart rate' }, { key: 'skin', label: 'Skin' }, { key: 'num', label: 'Numbers' }, { key: 'first', label: 'First move' }, { key: 'fix', label: 'Then' }],
      items: [
        { id: 'sep', label: 'Septic shock', short: 'Septic', sub: 'infection', sev: 'critical', vis: { type: 'vessel', kind: 'septic', note: 'Dilated, leaky, inflamed' },
          text: 'The body\'s response to infection goes wrong: cytokines and <b>nitric oxide</b> relax the arterioles, the capillaries leak, and the heart is depressed. The commonest shock in the ICU.',
          rows: { why: 'Infection → cytokines, nitric oxide → vasodilation + capillary leak + cells that can\'t use O₂', look: 'Fever or hypothermia, tachypnea, confusion, oliguria; a source (lungs, urine, abdomen, skin, line)', hr: '<b>Tachycardia</b>', skin: 'Early: <b>warm, flushed</b>, bounding pulses. Late: cold, mottled', num: 'SVR ↓, CO ↑ (warm) → ↓ (cold), CVP ↓/nl, ScvO₂ ↑ early, <b>lactate ↑</b>', first: '<b>Hour-1 bundle:</b> lactate, cultures, antibiotics, 30 mL/kg crystalloid, norepinephrine for MAP ≥ 65', fix: 'Source control, vasopressin, hydrocortisone; reassess perfusion' } },
        { id: 'ana', label: 'Anaphylactic shock', short: 'Anaphylactic', sub: 'allergen', sev: 'critical', vis: { type: 'vessel', kind: 'anaph', note: 'Mast cells flood histamine: fast leak' },
          text: 'An allergen triggers <b>mast cells</b> to dump histamine and other mediators within minutes: massive vasodilation, leak (up to a third of the plasma in 10 min), bronchospasm and airway swelling.',
          rows: { why: 'IgE (or direct) mast-cell activation → histamine, tryptase, leukotrienes → vasodilation + leak + bronchospasm', look: '<b>Minutes</b> after a drug, contrast, latex, food, sting or blood: hives, angioedema, stridor, wheeze, vomiting, collapse', hr: '<b>Tachycardia</b> (bradycardia can be pre-arrest)', skin: 'Flushed, <b>hives</b>, swollen lips and tongue (but ~10–20% have no skin signs)', num: 'SVR ↓, CVP ↓, CO ↓ (leak), SpO₂ ↓', first: '<b>Stop the trigger. Epinephrine 0.5 mg IM, anterolateral thigh</b> (repeat every 5–15 min)', fix: 'Airway, O₂, lie flat legs up, 1–2 L crystalloid; epinephrine infusion if refractory; antihistamines and steroids only after' } },
        { id: 'neu', label: 'Neurogenic shock', short: 'Neurogenic', sub: 'cord injury', sev: 'severe', vis: { type: 'vessel', kind: 'neuro', note: 'Sympathetic signal cut: wide, no leak' },
          text: 'A cord injury at <b>T6 or above</b> (usually cervical) cuts the sympathetic outflow: vessels lose their tone and the heart loses its accelerator. The vagus is unopposed.',
          rows: { why: 'Lost sympathetic tone below the injury → vasodilation, unopposed vagal tone → <b>bradycardia</b>', look: 'Trauma with a cervical or high thoracic cord injury; paralysis, sensory level; priapism', hr: '<b>BRADYCARDIA</b> (or a normal HR despite hypotension)', skin: '<b>Warm, dry</b>, pink below the injury; poikilothermia (takes room temperature)', num: 'SVR ↓, CVP ↓, CO ↓/nl, HR ↓', first: '<b>Rule out hemorrhage first</b>; spinal precautions; airway (C3–C5 = diaphragm)', fix: 'Fluids, then a pressor with α + β (norepinephrine), atropine or pacing for bradycardia; MAP 85–90 per protocol' } }
      ] }],
    note: 'All three: <b>low SVR</b> and a vascular space too big for the blood volume (relative hypovolemia). Tell them apart by the story, the <b>heart rate</b> and the skin: septic = fever + tachycardia; anaphylaxis = minutes after a trigger + hives / wheeze; neurogenic = cord injury + <b>bradycardia</b> + warm dry skin.'
  };
  D.causes = [
    { group: 'Septic', color: '#1971c2', icon: 'virus', items: [
      { icon: 'lungs', label: 'Pneumonia', note: 'The commonest source of sepsis in the ICU, including ventilator-associated pneumonia.' },
      { icon: 'kidney', label: 'Urinary tract (urosepsis)', note: 'Pyelonephritis, obstructed kidney (stone) or a catheter (CAUTI): obstruction needs drainage.' },
      { icon: 'gi', label: 'Abdomen', note: 'Perforation, peritonitis, abscess, cholangitis, ischemic bowel: often needs source control.' },
      { icon: 'hand', label: 'Skin + soft tissue', note: 'Cellulitis, infected pressure injury, necrotizing fasciitis (surgical emergency: pain out of proportion).' },
      { icon: 'syringe', label: 'Lines + devices', note: 'CLABSI, infected ports, pacemakers, prostheses: remove the device once new access works.' }
    ] },
    { group: 'Anaphylactic', color: '#0c8599', icon: 'bee', items: [
      { icon: 'pill', label: 'Drugs', note: 'β-lactam and other antibiotics, NSAIDs, neuromuscular blockers, chemotherapy, monoclonal antibodies.' },
      { icon: 'flask', label: 'IV contrast', note: 'Iodinated contrast (direct mast-cell release; prior reaction = higher risk).' },
      { icon: 'hand', label: 'Latex', note: 'Gloves, catheters: risk with spina bifida, many surgeries, health-care workers.' },
      { icon: 'drop', label: 'Food', note: 'Peanut, tree nut, shellfish, fish, milk, egg: commonest trigger outside the hospital.' },
      { icon: 'bee', label: 'Insect stings', note: 'Bees, wasps, hornets, fire ants.' },
      { icon: 'blood', label: 'Blood products', note: 'Anaphylactic transfusion reaction (e.g., IgA deficiency): stop the transfusion, epinephrine.' }
    ] },
    { group: 'Neurogenic', color: '#2b8a3e', icon: 'spine', items: [
      { icon: 'spine', label: 'Cervical / high thoracic cord injury', note: 'Above T6 (most often cervical): falls, motor-vehicle crashes, diving, sports.' },
      { icon: 'syringe', label: 'High spinal anesthesia', note: 'A spinal or epidural block that climbs too high: same physiology, usually temporary.' },
      { icon: 'brain', label: 'Severe brain or brainstem injury', note: 'Loss of central sympathetic outflow (e.g., herniation, brain death).' }
    ] },
    { group: 'Other vasodilatory', color: '#5c7cfa', icon: 'pipes', items: [
      { icon: 'gland', label: 'Adrenal crisis', note: 'No cortisol: hypotension that does not respond to fluids and pressors → IV hydrocortisone.' },
      { icon: 'heart', label: 'Vasoplegia after bypass', note: 'Low SVR after cardiopulmonary bypass: norepinephrine, vasopressin, sometimes methylene blue.' },
      { icon: 'flask', label: 'Liver failure, pancreatitis', note: 'Severe systemic inflammation without infection (SIRS) can look exactly like septic shock.' },
      { icon: 'warn', label: 'Toxins + drugs', note: 'Vasodilator, calcium channel blocker or α-blocker overdose; toxic shock syndrome (toxin-mediated).' }
    ] }
  ];

  /* ---------- 2) bedside: one monitor, five pictures ---------- */
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 94, critLo: 90 },
    rr: { lo: 12, hi: 20, critLo: 8, critHi: 29 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    pp: { lo: 30, hi: 60, critLo: 20 },
    uo: { lo: 35, critLo: 20 },
    cr: { hi: 3, critHi: 5 },
    lact: { hi: 2, critHi: 4 },
    cvp: { lo: 2, hi: 6, critHi: 15 }, ci: { lo: 2.5, hi: 4.0, critLo: 2.2 }, svr: { lo: 800, hi: 1200, critLo: 600 }, scvo2: { lo: 70, hi: 80, critLo: 60 }
  };
  D.bedside = {
    stageTitle: 'Picture',
    infoTitle: 'what gives it away',
    infoNote: 'All four shocks share <b>low SVR</b>. The story, the <b>heart rate</b>, the temperature and the skin tell them apart in a minute.',
    monitorTitle: 'ICU · Bed 4',
    bagLabel: 'LR',
    mapTarget: 65,
    teaching: 'Same pipes problem, different triggers. <b>Low BP + warm skin + wide pulse pressure</b> = think distributive. Then: fever? hives? cord injury?',
    pearls: [
      { icon: 'thermo', text: '<b>Warm shock</b> fools you: pink, warm, bounding pulses, yet MAP 55 and lactate 4.' },
      { icon: 'pulse', text: '<b>Hypotension + bradycardia</b> after trauma = neurogenic. But <b>rule out bleeding</b> first.' },
      { icon: 'bee', text: '<b>Minutes after a new drug</b>: hives, wheeze, stridor, low BP = anaphylaxis → IM epinephrine.' }
    ],
    signsTitle: 'Signs by picture',
    signsIcon: 'list',
    extras: ['pp', 'temp', 'cr', 'uo', 'lact'],
    hemo: { title: 'Central line / arterial line', keys: ['cvp', 'ci', 'svr', 'scvo2'] },
    ranges: RANGES,
    infoRows: [{ key: 'what', label: 'What happened' }, { key: 'exam', label: 'Exam' }, { key: 'num', label: 'Numbers' }, { key: 'tx', label: 'First moves' }],
    stages: [
      { id: 'n', label: 'Normal', short: 'Normal', col: 'N', sub: 'baseline', sev: 'normal',
        vitals: { hr: 78, sbp: 124, dbp: 76, spo2: 98, rr: 16, temp: 36.9, pleth: 0.9, rhythm: 'sinus', uo: 55, cr: 2, lact: 1.0, cvp: 5, ci: 3.0, svr: 1160, scvo2: 74 },
        patient: { pallor: 0.1, mottle: 0, sweat: 0, cyan: 0, mental: 0, neck: 0, urine: 0.5, conc: 0.3, edema: 0, crackles: 0, rr: 16, flush: 0, hives: 0, lipEdema: 0 },
        info: { what: 'Normal tone: arterioles partly constricted by the SNS', exam: 'Warm, alert, CRT ≤ 2 s', num: 'SVR 800–1200, CI 2.5–4, CVP 2–6, ScvO₂ 70–80%', tx: '—' } },
      { id: 'w', label: 'Septic shock: warm (early)', short: 'Warm', col: 'W', sub: 'septic', sev: 'severe', tag: 'Hyperdynamic',
        vitals: { hr: 122, sbp: 86, dbp: 40, spo2: 93, rr: 28, temp: 39.3, pleth: 0.85, rhythm: 'sinus', uo: 18, cr: 2, lact: 4.1, cvp: 4, ci: 4.1, svr: 500, scvo2: 82 },
        patient: { pallor: 0, mottle: 0, sweat: 0.3, cyan: 0, mental: 1, neck: -0.3, urine: 0.2, conc: 0.7, edema: 0, crackles: 0.3, rr: 28, flush: 0.6, hives: 0, lipEdema: 0 },
        info: { what: 'Infection: nitric oxide dilates arterioles; capillaries leak; heart pumps hard', exam: 'Fever, flushed warm skin, bounding pulses, wide PP, confusion, tachypnea', num: '<b>SVR ↓↓, CI ↑</b>, CVP ↓/nl, <b>ScvO₂ high</b> (cells can\'t extract O₂), lactate ↑', tx: 'Lactate, cultures, antibiotics ≤ 1 h, 30 mL/kg crystalloid, norepinephrine for MAP ≥ 65' } },
      { id: 'c', label: 'Septic shock: cold (late)', short: 'Cold', col: 'C', sub: 'septic', sev: 'critical', tag: 'Ominous',
        vitals: { hr: 134, sbp: 76, dbp: 54, spo2: 89, rr: 34, temp: 35.6, pleth: 0.3, rhythm: 'sinus', uo: 5, cr: 5, lact: 7.4, cvp: 6, ci: 1.9, svr: 1160, scvo2: 56 },
        patient: { pallor: 0.6, mottle: 0.85, sweat: 0.6, cyan: 0.25, mental: 2, neck: -0.2, urine: 0.05, conc: 0.9, edema: 0.3, crackles: 0.5, rr: 34, flush: 0, hives: 0, lipEdema: 0 },
        info: { what: 'Sepsis-induced myocardial depression + ongoing leak: output falls', exam: 'Cold, <b>mottled</b> knees, CRT &gt; 3 s, narrow PP, hypothermia, obtunded, anuric', num: '<b>CI ↓</b>, SVR variable (may rise), ScvO₂ ↓, lactate ↑↑; MODS (ARDS, AKI, DIC)', tx: 'Pressors (NE + vasopressin), check fluid responsiveness, inotrope (dobutamine) or epinephrine for low output' } },
      { id: 'a', label: 'Anaphylactic shock', short: 'Anaphyl.', col: 'A', sub: 'allergen', sev: 'critical', tag: 'IM epi now',
        vitals: { hr: 128, sbp: 74, dbp: 38, spo2: 88, rr: 30, temp: 37.0, pleth: 0.4, rhythm: 'sinus', uo: 20, cr: 3, lact: 3.0, cvp: 2, ci: 3.2, svr: 600, scvo2: 66 },
        patient: { pallor: 0, mottle: 0, sweat: 0.4, cyan: 0.25, mental: 1, neck: -0.5, urine: 0.3, conc: 0.5, edema: 0, crackles: 0, rr: 30, flush: 0.85, hives: 1, lipEdema: 0.9 },
        info: { what: 'Allergen → mast cells → histamine: vasodilation + leak + bronchospasm in minutes', exam: 'Hives, flushing, <b>angioedema</b> (lips, tongue), <b>stridor</b>, hoarse voice, <b>wheeze</b>, vomiting, faint', num: 'SVR ↓, CVP ↓ (leak), CI ↓, SpO₂ ↓', tx: 'Stop the trigger, <b>epinephrine 0.5 mg IM thigh</b>, O₂ + airway, flat with legs up, 1–2 L crystalloid' } },
      { id: 'u', label: 'Neurogenic shock', short: 'Neuro', col: 'U', sub: 'C5 injury', sev: 'severe', tag: 'Slow + warm',
        vitals: { hr: 46, sbp: 80, dbp: 42, spo2: 95, rr: 22, temp: 35.8, pleth: 0.75, rhythm: 'sinus', rhythmLabel: 'Sinus brady', uo: 30, cr: 2, lact: 2.2, cvp: 3, ci: 3.0, svr: 690, scvo2: 68 },
        patient: { pallor: 0, mottle: 0, sweat: 0, cyan: 0, mental: 0, neck: -0.3, urine: 0.35, conc: 0.4, edema: 0, crackles: 0, rr: 22, flush: 0.35, hives: 0, lipEdema: 0 },
        info: { what: 'Cord injury above T6: sympathetic outflow cut; vagus unopposed', exam: '<b>Bradycardia</b>, warm, <b>dry</b>, pink skin below the injury; flaccid limbs, sensory level; diaphragmatic breathing', num: 'SVR ↓, HR ↓, CVP ↓, CI ↓/nl', tx: 'Rule out bleeding, spinal precautions, airway, fluids, norepinephrine, atropine; MAP 85–90 per protocol' } }
    ],
    signs: [
      { label: 'Hypotension, low SVR', at: [1, 2, 3, 4] },
      { label: 'Tachycardia', at: [1, 2, 3] },
      { label: 'Bradycardia', at: [4] },
      { label: 'Warm, flushed skin', at: [1, 3, 4] },
      { label: 'Cold, mottled skin', at: [2], late: true },
      { label: 'Fever (or hypothermia)', at: [1, 2] },
      { label: 'High ScvO₂', at: [1] },
      { label: 'Lactate ≥ 4', at: [1, 2] },
      { label: 'Hives, angioedema', at: [3] },
      { label: 'Stridor, wheeze', at: [3] },
      { label: 'Dry skin, poikilothermia', at: [4] },
      { label: 'Paralysis, sensory level', at: [4] }
    ],
    zoom: [
      { label: 'Face + neck', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Chest + arm', icon: 'hand', viewBox: '220 140 190 142' }
    ],
    hotspots: [
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'hand', title: 'Skin: warm or cold?', short: 'Skin',
        look: ['<b>Warm, flushed + low BP</b> = vasodilation (distributive)', 'Cold, clammy = compensating vasoconstriction (hypovolemic, cardiogenic, obstructive, late septic)', '<b>Mottling</b> of the knees = poor perfusion: score it and trend it'],
        now: ['Warm, pink', 'Hot, flushed, a little damp', 'Cold, mottled knees', 'Flushed, hives on the chest and arms', 'Warm, dry, pink (no sweating below the injury)'] },
      { id: 'cap', x: 396, y: 178, ax: 380, ay: 210, icon: 'hand', title: 'Capillary refill', short: 'Cap refill', demo: 'caprefill',
        look: ['Press a fingertip 10 s, release, count', '&gt; 3 s = poor peripheral perfusion', 'SSC 2021: use <b>capillary refill time</b> with lactate to guide resuscitation'],
        now: ['2 s', 'Brisk, 2 s (warm phase)', '5 s', '3 s', '2 s'] },
      { id: 'face', x: 146, y: 170, ax: 200, ay: 154, icon: 'face', title: 'Lips, tongue, voice', short: 'Airway',
        look: ['<b>Swollen lips or tongue, hoarse voice, stridor</b> = upper airway angioedema: call for airway help now', 'Ask the patient to speak: a muffled or hoarse voice is an early warning', 'Swelling can close the airway within minutes'],
        now: ['Normal', 'Dry mucosa', 'Dry, cracked', 'Lips and tongue swollen, hoarse, inspiratory stridor', 'Normal; voice weak'] },
      { id: 'breath', x: 304, y: 150, ax: 272, ay: 190, icon: 'lungs', title: 'Breathing + lungs', short: 'Lungs',
        look: ['Tachypnea is an early sepsis sign (RR ≥ 22 is a qSOFA point)', '<b>Wheeze</b> = bronchospasm (anaphylaxis); crackles = pneumonia or ARDS', 'C3–C5 injury: weak diaphragm, paradoxical breathing: trend vital capacity'],
        now: ['Clear, RR 16', 'Crackles right base, RR 28', 'Crackles both sides (ARDS), RR 34', 'Diffuse <b>wheeze</b>, RR 30, using accessory muscles', 'Clear; belly breathing, weak cough'] },
      { id: 'pulse', x: 330, y: 254, ax: 342, ay: 216, icon: 'pulse', title: 'Pulse + pulse pressure', short: 'Pulse',
        look: ['<b>Bounding pulse, wide pulse pressure</b> (low diastolic) = low SVR', 'A thready, narrow pulse = low output (late septic, hypovolemic)', 'Neurogenic: a <b>slow</b> pulse despite hypotension'],
        now: ['Strong, 78', 'Bounding, 122; diastolic 40', 'Thready, 134', 'Rapid, weak, 128', 'Full but slow, 46'] },
      { id: 'temp', x: 254, y: 30, ax: 214, ay: 96, icon: 'thermo', title: 'Temperature', short: 'Temp',
        look: ['Fever &gt; 38 °C or <b>hypothermia &lt; 36 °C</b> both fit sepsis (hypothermia = worse prognosis)', 'Neurogenic: <b>poikilothermia</b>: can\'t shiver or sweat below the injury: warm or cool the room, not just the patient', 'Anaphylaxis: usually normal'],
        now: ['36.9 °C', '39.3 °C', '35.6 °C', '37.0 °C', '35.8 °C, cool room'] },
      { id: 'mental', x: 150, y: 78, ax: 190, ay: 116, icon: 'brain', title: 'Mental status + neuro', short: 'Neuro',
        look: ['New confusion = organ dysfunction (brain perfusion) and a qSOFA point', 'Anaphylaxis: anxiety, "sense of doom"', 'SCI: motor and sensory level, every hour at first'],
        now: ['Alert, oriented', 'Confused, restless', 'Obtunded', 'Anxious, "I feel like I\'m dying"', 'Alert; no movement or sensation below the shoulders'] },
      { id: 'urine', x: 396, y: 330, icon: 'drop', title: 'Urine output', short: 'Urine',
        look: ['Goal ≥ 0.5 mL/kg/h', 'Oliguria = kidney hypoperfusion (and an organ-dysfunction point)', 'SCI: urinary retention: Foley (a full bladder can trigger autonomic dysreflexia later)'],
        now: ['55 mL/h', '18 mL/h, concentrated', '5 mL/h', '20 mL/h', '30 mL/h via a new Foley'] },
      { id: 'lact', x: 500, y: 52, icon: 'flask', title: 'Lactate + labs', short: 'Lactate',
        look: ['Lactate &gt; 2 = hypoperfusion (or impaired clearance); ≥ 4 = start 30 mL/kg', 'Repeat in 2–4 h if &gt; 2: aim for it to fall', 'Sepsis labs: CBC, creatinine, bilirubin, platelets, coags, ABG (SOFA)'],
        now: ['1.0', '4.1; WBC 18.6, creatinine 1.9', '7.4; platelets 62, bilirubin 3.1', '3.0; tryptase sent', '2.2'] }
    ]
  };

  /* ---------- 3) inside the body ---------- */
  D.body = { gauge: { label: 'Eff. vol', color: '#1971c2' }, baseline: { hr: 78, sv: 70, svr: 1050, map: 90 }, steps: [
    { title: '1 · A trigger', text: 'An <b>infection</b>, an <b>allergen</b> or a <b>cord injury</b>. The tank and the pump are still fine.',
      parts: ['lungs', 'skin', 'brain'], state: { vol: 1, hr: 88 },
      labels: [{ part: 'lungs', text: 'Infection' }, { part: 'skin', text: 'Allergen' }, { part: 'brain', text: 'SNS cut (SCI)' }],
      heart: { hr: 88, sv: 70, svr: 1000, map: 88 } },
    { title: '2 · The pipes dilate', text: 'Nitric oxide, histamine or lost sympathetic tone relax the arterioles and veins: <b>SVR falls</b>, blood pools.',
      parts: ['aorta', 'veins', 'skin'], state: { vol: 0.85, hr: 100, dilate: 0.8 },
      labels: [{ part: 'aorta', text: 'SVR ↓' }, { part: 'veins', text: 'Blood pools' }],
      heart: { hr: 100, sv: 62, svr: 640, map: 70 } },
    { title: '3 · The pipes leak', text: 'Septic and anaphylactic capillaries open: plasma moves to the tissues. <b>Relative hypovolemia</b>: same blood, bigger, leakier space.',
      parts: ['veins', 'lungs', 'skin', 'gut'], state: { vol: 0.65, hr: 112, dilate: 0.85, leak: 0.8 },
      labels: [{ part: 'skin', text: 'Edema, hives' }, { part: 'lungs', text: 'Leak, wheeze' }],
      heart: { hr: 112, sv: 54, svr: 560, map: 62 } },
    { title: '4 · Warm phase (septic)', text: 'The heart races to fill the wide pipes: <b>CO ↑</b>, bounding pulses, warm skin, but <b>ScvO₂ is high</b>: cells can\'t use the O₂.',
      parts: ['heart', 'skin', 'aorta'], state: { vol: 0.7, hr: 124, dilate: 0.85, leak: 0.6, signals: ['sns'] },
      labels: [{ part: 'heart', text: 'CO ↑ (HR ↑)' }, { part: 'skin', text: 'Warm, flushed' }],
      heart: { hr: 124, sv: 66, svr: 500, map: 64 } },
    { title: '5 · Neurogenic is different', text: 'No sympathetic outflow: <b>no reflex tachycardia</b>. The vagus wins: <b>bradycardia</b>, warm dry skin, no leak.',
      parts: ['brain', 'heart', 'adrenalM', 'skin'], state: { vol: 0.85, hr: 48, dilate: 0.8 },
      labels: [{ part: 'brain', text: 'SNS cut above T6' }, { part: 'heart', text: 'HR ↓ (vagus)' }, { part: 'skin', text: 'Warm, dry' }],
      heart: { hr: 48, sv: 66, svr: 620, map: 58 } },
    { title: '6 · Cold phase (late septic)', text: 'Inflammation depresses the heart and the leak continues: <b>CO falls</b>, skin turns cold and mottled, ScvO₂ drops, lactate climbs.',
      parts: ['heart', 'skin', 'kidneys'], state: { vol: 0.55, hr: 134, dilate: 0.5, leak: 0.8, constrict: 0.4, contractility: 0.6, signals: ['sns', 'raas', 'adh'] },
      labels: [{ part: 'heart', text: 'Depressed pump' }, { part: 'skin', text: 'Cold, mottled' }],
      heart: { hr: 134, sv: 34, svr: 1200, map: 56 } },
    { title: '7 · Organs fail (MODS)', text: 'Lungs (ARDS), kidneys (AKI), liver, gut, brain and clotting (DIC) fail one after another. <b>Every hour counts.</b>',
      parts: ['lungs', 'kidneys', 'liver', 'gut', 'brain'], state: { vol: 0.5, hr: 138, dilate: 0.6, leak: 0.9, contractility: 0.5, fail: true, signals: ['sns', 'raas', 'adh'] },
      labels: [{ part: 'lungs', text: 'ARDS' }, { part: 'kidneys', text: 'AKI' }, { part: 'liver', text: 'Bilirubin ↑' }],
      heart: { hr: 138, sv: 30, svr: 900, map: 50 } },
    { title: '8 · Fix: fill, squeeze, treat the cause', text: '<b>Fill</b> (crystalloid), <b>squeeze</b> (norepinephrine; epinephrine in anaphylaxis), and <b>treat the cause</b>: antibiotics + source control, stop the allergen, protect the cord.',
      parts: ['veins', 'aorta', 'heart'], state: { vol: 0.9, hr: 96, dilate: 0.2, leak: 0.2, contractility: 1 },
      labels: [{ part: 'veins', text: 'Fill' }, { part: 'aorta', text: 'Squeeze: SVR ↑' }],
      heart: { hr: 96, sv: 66, svr: 900, map: 74 } }
  ] };

  /* ---------- 4) septic shock: Sepsis-3 checker (criteria), hour-1 bundle (pillars), bedside math (calc), warm vs cold ---------- */
  D.criteria = {
    title: 'Sepsis-3: name it',
    intro: 'Tick what the patient has (or tap an example). The definition lights up. Sepsis-3 (2016) replaced "SIRS + infection" with <b>infection + organ dysfunction</b>.',
    items: [
      { id: 'inf', label: 'Suspected or confirmed infection', sub: 'cultures sent, antibiotics started', icon: 'virus' },
      { id: 'sofa', label: 'Acute organ dysfunction', sub: 'SOFA score up ≥ 2 points (e.g., confusion, P/F ↓, creatinine ↑, platelets ↓)', icon: 'kidney' },
      { id: 'press', label: 'Vasopressor needed for MAP ≥ 65', sub: 'hypotension persisting', icon: 'syringe' },
      { id: 'lact', label: 'Lactate > 2 mmol/L', sub: 'despite adequate fluid resuscitation', icon: 'flask' }
    ],
    results: [
      { need: ['inf', 'sofa', 'press', 'lact'], label: 'Septic shock', sev: 'critical', text: 'Sepsis + <b>vasopressor for MAP ≥ 65 + lactate &gt; 2 despite adequate fluids</b>. Hospital mortality &gt; 40% (Sepsis-3). Run the bundle, find the source.' },
      { need: ['inf', 'sofa', 'press'], label: 'Sepsis + hypotension', sev: 'severe', text: 'Needs a pressor, but septic shock (Sepsis-3) also needs <b>lactate &gt; 2 after adequate fluids</b>. Check the lactate and fluid status. Treat now either way.' },
      { need: ['inf', 'sofa'], label: 'Sepsis', sev: 'severe', text: '<b>Life-threatening organ dysfunction caused by a dysregulated host response to infection</b> (SOFA ↑ ≥ 2). Antibiotics fast (within 1 h if shock is possible, within 3 h if not), lactate, cultures.' },
      { need: ['inf'], label: 'Infection', sev: 'moderate', text: 'Infection without organ dysfunction (yet). Screen often: new confusion, RR ≥ 22, SBP ≤ 100 (qSOFA points) or a rising lactate = reassess for sepsis. SSC 2021: don\'t use qSOFA <b>alone</b> to screen.' }
    ],
    none: { label: 'Not sepsis', sev: 'normal', text: 'No infection suspected: if the patient is hypotensive, look for another cause of shock (bleeding, pump, obstruction, anaphylaxis, cord injury, adrenal crisis).' },
    tiers: ['Not sepsis', 'Infection', 'Sepsis', 'Sepsis + hypotension', 'Septic shock'],
    presets: [
      { label: 'UTI, alert, normal labs', on: ['inf'] },
      { label: 'Pneumonia + confusion + creatinine 2.1', on: ['inf', 'sofa'] },
      { label: 'Urosepsis on NE, lactate 4.6 after 30 mL/kg', on: ['inf', 'sofa', 'press', 'lact'] }
    ]
  };
  D.pillars = {
    roof: { title: 'Hour-1 bundle', sub: 'start all within 1 hour of recognition (time zero)' },
    base: 'Recognize sepsis early · septic shock is a medical emergency',
    countText: '{n} of {N} bundle elements started: tap each one.',
    doneText: 'Bundle started. Now reassess: MAP, CRT, lactate, urine, fluid responsiveness.',
    items: [
      { id: 'lact', label: 'Lactate', drugs: 'repeat if > 2', icon: 'flask', color: '#5c7cfa',
        text: 'Measure lactate. If it is <b>&gt; 2 mmol/L, repeat within 2–4 h</b> and aim for it to fall. A lactate ≥ 4 means hypoperfusion: start the 30 mL/kg bolus.',
        watch: ['Lactate can rise without hypoperfusion (liver failure, epinephrine, metformin)', 'Pair it with <b>capillary refill time</b> (SSC 2021)'] },
      { id: 'cult', label: 'Cultures', drugs: 'before abx', icon: 'virus', color: '#2b8a3e',
        text: '<b>Blood cultures (at least 2 sets) before antibiotics</b>, if it causes no substantial delay. Plus cultures of the likely source (sputum, urine, wound, line).',
        watch: ['Don\'t delay antibiotics waiting for a difficult draw', 'From a line: one set peripheral + one from each lumen per policy'] },
      { id: 'abx', label: 'Antibiotics', drugs: '≤ 1 hour', icon: 'pill', color: '#c92a2a',
        text: '<b>Broad-spectrum antibiotics within 1 hour</b> for probable septic shock or high likelihood of sepsis (each hour of delay raises mortality). Possible sepsis without shock: assess fast, give within 3 h if concern persists.',
        start: 'Give the fastest-acting drug first (β-lactam push or short infusion), then the others; consider MRSA / Pseudomonas / fungal coverage per risk.',
        watch: ['Allergy check: anaphylaxis to the first dose happens (see Anaphylaxis)', 'De-escalate daily once cultures are back'] },
      { id: 'fluid', label: 'Fluids', drugs: '30 mL/kg', icon: 'drop', color: '#1971c2',
        text: 'For hypotension or lactate ≥ 4: <b>30 mL/kg IV crystalloid within the first 3 h</b>. Prefer <b>balanced crystalloids</b> (LR, Plasma-Lyte) over saline. <b>No starches.</b>',
        start: 'Give it in boluses and <b>reassess after each</b>: MAP, CRT, lactate, lungs, and dynamic tests (passive leg raise, SV or pulse-pressure variation).',
        watch: ['Crackles, falling SpO₂, rising CVP with no BP gain = stop', 'Albumin is an option after large crystalloid volumes'] },
      { id: 'press', label: 'Pressors', drugs: 'MAP ≥ 65', icon: 'syringe', color: '#e8590c',
        text: 'If hypotensive during or after fluids: <b>norepinephrine first-line</b>, titrated to <b>MAP ≥ 65</b> (the 2026 guideline suggests 60–65 at age 65 or older; follow the order). Start it peripherally (large proximal vein) rather than waiting for a central line.',
        watch: ['Arterial line as soon as practical', 'Peripheral site: check hourly; extravasation → stop, phentolamine per protocol'] }
    ]
  };
  D.calcSepsis = {
    intro: '<b>Bedside math.</b> Move the sliders or tap an example patient.',
    tabs: [
      { id: 'bolus', label: '30 mL/kg', sub: 'first 3 h', icon: 'drop', name: 'Initial crystalloid volume', unit: 'mL', dec: 0,
        formula: 'Volume = <b>30 mL × weight (kg)</b>, balanced crystalloid, in boluses with reassessment',
        inputs: [{ key: 'kg', label: 'Weight', unit: 'kg', min: 40, max: 160, step: 1, value: 70 }],
        calc: function (v) { return 30 * v.kg; },
        show: function (v, r) { return '30 × ' + v.kg + ' kg = <b>' + Math.round(r).toLocaleString('en-US') + ' mL</b> ≈ ' + Math.round(r / 500) + ' boluses of 500 mL'; },
        scale: { min: 0, max: 5000 },
        bands: [
          { max: 2500, sev: 'info', label: 'Give in 500–1,000 mL boluses', text: 'Reassess after <b>each</b> bolus: MAP, CRT, lactate, breath sounds, SpO₂. Don\'t wait for the full volume to start norepinephrine if the MAP is &lt; 65.' },
          { sev: 'moderate', label: 'Large volume: reassess often', text: 'Heavier patients get big volumes; some protocols use ideal body weight when BMI &gt; 30. Watch for overload (crackles, ↓ SpO₂) and use dynamic tests.' }
        ],
        presets: [{ label: 'Small, 50 kg', vals: { kg: 50 } }, { label: '70 kg', vals: { kg: 70 } }, { label: '110 kg', vals: { kg: 110 } }] },
      { id: 'plr', label: 'Leg raise', sub: 'fluid responsive?', icon: 'legs', name: 'Change in stroke volume', unit: '%', dec: 0,
        formula: 'ΔSV = <b>(SV after − SV before) ÷ SV before × 100</b>. Passive leg raise = a reversible 300 mL "bolus"',
        inputs: [{ key: 'b', label: 'SV before (semi-recumbent)', unit: 'mL', min: 20, max: 120, step: 1, value: 52 }, { key: 'a', label: 'SV with legs raised', unit: 'mL', min: 20, max: 140, step: 1, value: 60 }],
        calc: function (v) { return (v.a - v.b) / v.b * 100; },
        show: function (v, r) { return '(' + v.a + ' − ' + v.b + ') ÷ ' + v.b + ' × 100 = <b>' + (r >= 0 ? '+' : '') + Math.round(r) + '%</b>'; },
        scale: { min: -20, max: 40 },
        bands: [
          { max: 10, sev: 'severe', label: '< 10%: not fluid responsive', text: 'More fluid won\'t raise output: it will only leak and cause edema. Use (or increase) the <b>vasopressor</b> and look for other causes.' },
          { sev: 'normal', label: '≥ 10%: fluid responsive', text: 'The heart is on the steep part of the Starling curve: a bolus should raise SV and output. Give it, then retest.' }
        ],
        presets: [{ label: 'Responsive', vals: { b: 48, a: 58 } }, { label: 'Not responsive', vals: { b: 55, a: 57 } }, { label: 'Leaking + full', vals: { b: 62, a: 60 } }] },
      { id: 'ne', label: 'NE dose', sub: 'when to add', icon: 'syringe', name: 'Norepinephrine dose', unit: 'mcg/kg/min', dec: 2,
        formula: 'mcg/kg/min = <b>mcg/min ÷ weight (kg)</b>',
        inputs: [{ key: 'mcg', label: 'Norepinephrine', unit: 'mcg/min', min: 1, max: 60, step: 1, value: 12 }, { key: 'kg', label: 'Weight', unit: 'kg', min: 40, max: 160, step: 1, value: 70 }],
        calc: function (v) { return v.mcg / v.kg; },
        show: function (v, r) { return v.mcg + ' mcg/min ÷ ' + v.kg + ' kg = <b>' + r.toFixed(2) + ' mcg/kg/min</b>'; },
        scale: { min: 0, max: 0.8 },
        bands: [
          { max: 0.25, sev: 'moderate', label: '< 0.25: titrate norepinephrine', text: 'Titrate to MAP ≥ 65. Keep reassessing volume status and perfusion.' },
          { max: 0.5, sev: 'severe', label: '0.25–0.5: add vasopressin', text: 'SSC 2021: <b>add vasopressin 0.03 units/min</b> rather than escalating norepinephrine (usually started at 0.25–0.5). If the need persists ≥ 4 h at ≥ 0.25: <b>hydrocortisone 200 mg/day</b>.' },
          { sev: 'critical', label: '> 0.5: refractory', text: 'Add <b>epinephrine</b>; check for cardiac dysfunction (echo: dobutamine or epinephrine), adrenal insufficiency, missed source, acidosis, hypocalcemia. Angiotensin II is an option in some centers.' }
        ],
        presets: [{ label: 'Early', vals: { mcg: 8, kg: 70 } }, { label: 'Add vasopressin', vals: { mcg: 24, kg: 80 } }, { label: 'Refractory', vals: { mcg: 45, kg: 75 } }] }
    ],
    note: 'Teaching values: follow your protocol for weights, concentrations and titration.'
  };
  D.warmCold = {
    label: 'Warm vs cold septic shock',
    title: 'Warm vs cold septic shock', icon: 'thermo',
    sets: [{ id: 'wc', label: 'Septic shock hemodynamics', compareLabel: 'Compare both',
      rows: [{ key: 'co', label: 'CO / CI' }, { key: 'svr', label: 'SVR' }, { key: 'skin', label: 'Skin + pulses' }, { key: 'pp', label: 'Pulse pressure' }, { key: 'scvo2', label: 'ScvO₂ / SvO₂' }, { key: 'tx', label: 'Focus' }],
      items: [
        { id: 'warm', label: 'Warm (hyperdynamic, early)', short: 'Warm', sub: 'early', sev: 'severe',
          text: 'The pipes are wide open and the heart works hard to fill them. Looks deceptively well: pink and warm.',
          rows: { co: '<b>↑ (high)</b>: CI &gt; 4', svr: '<b>↓↓</b> (e.g., 400–600)', skin: 'Warm, flushed, <b>bounding</b> pulses, CRT brisk', pp: '<b>Wide</b> (low diastolic)', scvo2: '<b>High or normal</b> (&gt; 70–80%): cells can\'t extract or use O₂', tx: 'Fluids if responsive, norepinephrine (raise SVR), antibiotics + source control' } },
        { id: 'cold', label: 'Cold (hypodynamic, late)', short: 'Cold', sub: 'late', sev: 'critical',
          text: 'Leak and septic cardiomyopathy drop the output; the SNS clamps down. Looks like cardiogenic or hypovolemic shock. Ominous.',
          rows: { co: '<b>↓ (low)</b>: CI &lt; 2.2', svr: 'Variable: normal or <b>↑</b>', skin: 'Cold, <b>mottled</b>, thready pulses, CRT &gt; 3 s', pp: 'Narrow', scvo2: '<b>Low</b> (&lt; 70%): tissues extract all they can', tx: 'Pressors + check volume; <b>dobutamine or epinephrine</b> for low output (echo); treat the cause; MODS support' } }
      ] }],
    note: 'Not every patient goes warm → cold, and both can coexist. Follow the trend: CI, ScvO₂, CRT, lactate, urine.'
  };

  /* ---------- 5) vasopressor receptor explorer ---------- */
  D.receptors = {
    intro: 'Receptors decide what a drug does. <b>α₁</b> squeezes the pipes (SVR ↑), <b>β₁</b> drives the pump (HR, contractility ↑), <b>β₂</b> opens airways and vessels, <b>V₁</b> squeezes without catecholamines.',
    receptors: [
      { id: 'a1', label: 'α₁', where: 'Arteries + veins', effect: 'Vasoconstriction: <b>SVR ↑</b>, venous return ↑', icon: 'vessel', color: '#c92a2a' },
      { id: 'b1', label: 'β₁', where: 'Heart', effect: '<b>HR ↑, contractility ↑</b>', icon: 'heart', color: '#e8590c' },
      { id: 'b2', label: 'β₂', where: 'Bronchi, vessels, mast cells', effect: 'Bronchodilation, vasodilation, ↓ mediator release', icon: 'lungs', color: '#0c8599' },
      { id: 'v1', label: 'V₁', where: 'Vascular smooth muscle', effect: 'Vasoconstriction: works in acidosis; spares catecholamines', icon: 'drop', color: '#5f3dc4' },
      { id: 'd1', label: 'D₁', where: 'Kidney + gut vessels', effect: 'Renal / splanchnic vasodilation (low-dose dopamine)', icon: 'kidney', color: '#2b8a3e' },
      { id: 'at1', label: 'AT₁', where: 'Vascular smooth muscle', effect: 'Vasoconstriction via the renin–angiotensin system', icon: 'gland', color: '#862e9c' }
    ],
    drugs: [
      { id: 'ne', label: 'Norepinephrine', short: 'Norepi', sub: 'Levophed', tag: 'first-line', dose: '0.05–0.5 mcg/kg/min (or 2–30 mcg/min); titrate to MAP ≥ 65',
        hits: { a1: 3, b1: 2 }, fx: { hr: 0, svr: 2, co: 0, map: 2 },
        text: 'Mostly α₁ with some β₁: raises SVR and MAP, keeps the output up, little change in HR. <b>First-line in septic shock</b> (and in most shock).',
        use: ['Septic and most distributive shock', 'Neurogenic shock (α + β: supports HR too)'], watch: ['Extravasation: phentolamine', 'Ischemic digits, arrhythmias at high doses'] },
      { id: 'epi', label: 'Epinephrine', short: 'Epi', sub: 'Adrenalin', tag: 'anaphylaxis', dose: 'Anaphylaxis: <b>0.5 mg IM</b> (1 mg/mL), anterolateral thigh. Infusion: 0.05–0.5 mcg/kg/min (or 1–20 mcg/min)',
        hits: { a1: 3, b1: 3, b2: 2 }, fx: { hr: 2, svr: 1, co: 2, map: 2 },
        text: 'α₁ + β₁ + β₂: squeezes the pipes, drives the pump, opens the bronchi and <b>stops mast-cell release</b>. The anaphylaxis drug; 2nd/3rd agent in septic shock.',
        use: ['<b>Anaphylaxis: IM first</b>, infusion if refractory', 'Septic shock: added to norepinephrine (+ vasopressin) for a low MAP or low output'], watch: ['Tachycardia, arrhythmias, myocardial ischemia', 'Lactate rises (β₂ metabolic effect): don\'t misread as worse perfusion', 'Hyperglycemia'] },
      { id: 'vaso', label: 'Vasopressin', short: 'Vasopressin', sub: 'ADH', tag: 'add-on', dose: '<b>0.03 units/min</b> (fixed; up to 0.04)',
        hits: { v1: 3 }, fx: { hr: 0, svr: 2, co: 0, map: 1 },
        text: 'Non-catecholamine: V₁ receptors squeeze the vessels even in acidosis. Septic shock often has a <b>relative vasopressin deficiency</b>. Spares norepinephrine.',
        use: ['Septic shock: add when norepinephrine reaches ~0.25–0.5 mcg/kg/min', 'Not used alone as first-line'], watch: ['Digital, gut or skin ischemia', 'Hyponatremia', 'Not titrated like a catecholamine'] },
      { id: 'phe', label: 'Phenylephrine', short: 'Phenyl', sub: 'Neo-Synephrine', tag: 'pure α', dose: '0.5–6 mcg/kg/min (or 10–200 mcg/min); bolus 50–200 mcg (e.g., anesthesia)',
        hits: { a1: 3 }, fx: { hr: -1, svr: 2, co: -1, map: 2 },
        text: 'Pure α₁: raises SVR and MAP but can drop CO and causes <b>reflex bradycardia</b>. Useful when tachyarrhythmias limit other drugs.',
        use: ['Vasodilation with tachyarrhythmia', 'Transient hypotension (e.g., anesthesia)'], watch: ['<b>Neurogenic shock: bradycardia gets worse</b>', 'Low CO, organ ischemia', 'Not recommended for septic shock except selected cases'] },
      { id: 'dopa', label: 'Dopamine', short: 'Dopamine', sub: 'dose-dependent', tag: 'not first-line', dose: '2–20 mcg/kg/min: low D₁ → mid β₁ → high α₁',
        hits: { d1: 2, b1: 2, a1: 1 }, fx: { hr: 2, svr: 'var', co: 1, map: 1 },
        text: 'Dose-dependent: dopamine receptors, then β₁, then α₁. More <b>tachyarrhythmias</b> than norepinephrine. "Renal-dose" dopamine does not protect the kidneys.',
        use: ['Only in selected patients (e.g., bradycardia, low arrhythmia risk)', 'Symptomatic bradycardia when atropine fails (ACLS)'], watch: ['Tachyarrhythmias', 'SSC 2021: suggests <b>against</b> it in septic shock'] },
      { id: 'ang', label: 'Angiotensin II', short: 'Angio II', sub: 'Giapreza', tag: 'refractory', dose: '20 ng/kg/min; titrate (max 80 ng/kg/min in the first 3 h, then ≤ 40)',
        hits: { at1: 3 }, fx: { hr: 0, svr: 2, co: 0, map: 2 },
        text: 'Raises MAP through AT₁ receptors (renin–angiotensin system). An option for <b>refractory vasodilatory shock</b> on high-dose catecholamines.',
        use: ['Refractory septic or vasodilatory shock, per local protocol'], watch: ['<b>Thrombosis</b>: VTE prophylaxis needed', 'Limited evidence; not in SSC first-line steps'] },
      { id: 'dobu', label: 'Dobutamine', short: 'Dobutamine', sub: 'inotrope', tag: 'low CO', dose: '2–20 mcg/kg/min (usually 2.5–10)',
        hits: { b1: 3, b2: 1, a1: 1 }, fx: { hr: 1, svr: -1, co: 2, map: 0 },
        text: 'Mostly β₁: a stronger pump with mild vasodilation (β₂). <b>Not a vasopressor</b>: MAP may fall. Septic cardiomyopathy with low output despite adequate MAP and volume.',
        use: ['Septic shock with cardiac dysfunction and persistent hypoperfusion', 'Cardiogenic shock'], watch: ['Hypotension (needs a vasopressor with it)', 'Tachyarrhythmias'] }
    ],
    ladder: { title: 'Septic shock: the vasopressor ladder (SSC 2021)', steps: [
      { drug: 'ne', label: 'Norepinephrine', when: 'First-line, titrated to <b>MAP ≥ 65</b>; start peripherally rather than delay (during or after the 30 mL/kg).' },
      { drug: 'vaso', label: '+ Vasopressin', when: 'Add <b>0.03 units/min</b> instead of escalating norepinephrine; usually when NE reaches <b>0.25–0.5 mcg/kg/min</b>.' },
      { drug: 'epi', label: '+ Epinephrine', when: 'MAP still inadequate on norepinephrine + vasopressin: <b>add epinephrine</b>.' },
      { label: '+ Hydrocortisone', when: 'Ongoing vasopressor requirement (NE or epi ≥ 0.25 mcg/kg/min for ≥ 4 h): <b>hydrocortisone 200 mg/day IV</b> (50 mg every 6 h or infusion).' },
      { drug: 'dobu', label: 'Low output?', when: 'Cardiac dysfunction with hypoperfusion despite adequate volume and MAP: <b>add dobutamine or switch to epinephrine</b> (echo first).' }
    ], note: 'Anaphylaxis: epinephrine IM first, then an epinephrine infusion. Neurogenic: norepinephrine (α + β); avoid pure α (phenylephrine) when bradycardic.' },
    note: 'Pips = relative receptor strength at usual doses (simplified; effects are dose-dependent). Arrows = typical net effect in a shocked patient.'
  };

  /* ---------- 6) anaphylaxis: signs (tiles), first-minutes sort (contra), IM epi dose (calc), watch for (redflags) ---------- */
  D.tiles = [
    { icon: 'hand', sev: 'moderate', title: 'Skin + mucosa', big: '~80–90%', text: 'Hives, flushing, itch, <b>angioedema</b> of lips, tongue, uvula. <b>No skin signs does not rule it out.</b>' },
    { icon: 'airway', sev: 'critical', title: 'Airway', big: 'Stridor', text: 'Throat tightness, hoarse or muffled voice, drooling, inspiratory stridor: call for airway help now.' },
    { icon: 'lungs', sev: 'severe', title: 'Breathing', big: 'Wheeze', text: 'Bronchospasm, dyspnea, cough, ↓ SpO₂. Worse with asthma or β-blockers.' },
    { icon: 'heart', sev: 'critical', title: 'Circulation', big: 'BP ↓', text: 'Hypotension, tachycardia, syncope, collapse; SBP &lt; 90 or a fall &gt; 30% from baseline.' },
    { icon: 'gi', sev: 'mild', title: 'Gut', big: 'Cramps', text: 'Crampy pain, vomiting, diarrhea (food and stings especially).' },
    { icon: 'clock', sev: 'info', title: 'Timing', big: 'Minutes', text: 'IV drug: seconds to minutes. <b>Most deaths happen within the first hour</b>, from airway or shock.' }
  ];
  D.contra = {
    title: 'Anaphylaxis: what comes first?',
    prompt: 'An IV antibiotic was started 3 minutes ago: hives, wheeze, BP 74/38. Tap every action for the FIRST minutes, then Check.',
    labels: { abs: 'First minutes', rel: 'After epinephrine (adjunct)', no: 'Wrong move' },
    items: [
      { text: 'Stop the infusion (keep the IV, new tubing)', kind: 'abs', why: 'Remove the trigger first: every second of infusion adds allergen.' },
      { text: 'Epinephrine 0.5 mg IM, anterolateral thigh', kind: 'abs', why: 'First-line, as soon as anaphylaxis is recognized. No absolute contraindication. Repeat every 5–15 min if needed.' },
      { text: 'Lay flat with legs raised', kind: 'abs', why: 'Restores venous return. Sitting up suddenly can cause fatal "empty ventricle" arrest (sit up only if breathing is worse lying down, and never stand).' },
      { text: 'High-flow O₂, assess the airway', kind: 'abs', why: 'Hypoxemia and angioedema: 100% O₂; prepare for a difficult airway.' },
      { text: 'Rapid crystalloid bolus 1–2 L', kind: 'abs', why: 'Up to a third of the plasma leaks out within minutes: large-volume fluid for hypotension.' },
      { text: 'Diphenhydramine 25–50 mg IV', kind: 'rel', why: 'H₁ antihistamine: helps itch and hives only. Second-line: never instead of or before epinephrine.' },
      { text: 'Methylprednisolone IV', kind: 'rel', why: 'Steroids act in hours; no proven benefit for the acute reaction or for preventing biphasic reactions (2023 parameter). Adjunct only.' },
      { text: 'Glucagon if on a β-blocker and refractory', kind: 'rel', why: 'β-blockers blunt epinephrine; glucagon raises cAMP independent of β receptors (1–5 mg IV over 5 min, then infusion).' },
      { text: 'Help the patient sit up to vomit', kind: 'no', why: 'Sudden upright posture empties the ventricle: arrest. Roll to the side, keep flat.' },
      { text: 'Epinephrine 1 mg IV push (1 mg/mL)', kind: 'no', why: 'That is the arrest dose and the wrong concentration: arrhythmias, MI. IV epinephrine = a titrated infusion by experienced staff (or 1 mg IV only in cardiac arrest).' },
    ]
  };
  D.calcAna = {
    intro: 'Weight-based IM epinephrine: 0.01 mg/kg of the 1 mg/mL (1:1,000) solution, maximum 0.5 mg in adults.',
    tabs: [
      { id: 'im', label: 'IM epinephrine', sub: 'thigh', icon: 'syringe', name: 'IM epinephrine dose', unit: 'mg', dec: 2,
        formula: 'Dose = <b>0.01 mg/kg</b> (max <b>0.5 mg</b> adult), 1 mg/mL → mL = mg',
        inputs: [{ key: 'kg', label: 'Weight', unit: 'kg', min: 10, max: 120, step: 1, value: 70 }],
        calc: function (v) { return Math.min(0.5, 0.01 * v.kg); },
        show: function (v, r) { return '0.01 × ' + v.kg + ' kg = ' + (0.01 * v.kg).toFixed(2) + ' mg' + (0.01 * v.kg > 0.5 ? ' → capped at <b>0.5 mg</b>' : ' → <b>' + r.toFixed(2) + ' mg</b>') + ' = <b>' + r.toFixed(2) + ' mL</b> of 1 mg/mL, IM anterolateral thigh'; },
        scale: { min: 0, max: 0.6 },
        bands: [
          { max: 0.3, sev: 'info', label: 'Child-size dose', text: 'Weight-based; autoinjectors come as 0.1, 0.15 and 0.3 mg.' },
          { max: 0.5, sev: 'moderate', label: 'Weight-based dose', text: 'Inject into the <b>vastus lateralis</b> (anterolateral thigh): fastest, highest levels. Repeat every 5–15 min if no response.' },
          { sev: 'severe', label: 'Adult maximum: 0.5 mg', text: '0.5 mg IM (0.5 mL of 1 mg/mL). <b>Repeat every 5–15 min</b> as needed. After 2–3 doses with ongoing shock: start an epinephrine infusion (refractory anaphylaxis).' }
        ],
        presets: [{ label: 'Child 20 kg', vals: { kg: 20 } }, { label: 'Teen 40 kg', vals: { kg: 40 } }, { label: 'Adult 80 kg', vals: { kg: 80 } }] },
      { id: 'rep', label: 'Repeat clock', sub: 'q5–15 min', icon: 'timer', name: 'Minutes since the last IM dose', unit: 'min', dec: 0,
        formula: 'No improvement or worse? <b>Repeat IM epinephrine every 5–15 min</b>',
        inputs: [{ key: 'm', label: 'Since last dose', unit: 'min', min: 0, max: 30, step: 1, value: 3 }],
        calc: function (v) { return v.m; },
        show: function (v) { return v.m + ' min since the last dose'; },
        scale: { min: 0, max: 30 },
        bands: [
          { max: 5, sev: 'info', label: '< 5 min: reassess', text: 'Airway, breathing, BP, skin. Keep flat, O₂, fluids running. Prepare the next dose.' },
          { max: 15, sev: 'moderate', label: '5–15 min: repeat if not better', text: 'Still hypotensive, wheezy or swelling? <b>Give the next IM dose now.</b>' },
          { sev: 'critical', label: '> 15 min: overdue', text: 'Don\'t wait. Refractory (no response to 2 doses + fluids): <b>epinephrine infusion</b>, call for critical-care / anesthesia help; glucagon if on a β-blocker.' }
        ],
        presets: [{ label: '2 min', vals: { m: 2 } }, { label: '8 min', vals: { m: 8 } }, { label: '20 min', vals: { m: 20 } }] }
    ],
    note: 'Never give the 1 mg/mL concentration IV push. IV epinephrine for anaphylaxis is a titrated infusion on a monitor.'
  };
  D.redflags = {
    labels: { signs: 'You see', do: 'Do', all: 'All' },
    items: [
      { icon: 'airway', label: 'Airway closing', when: 'Angioedema', sev: 'critical',
        signs: ['Hoarse or muffled voice, stridor, drooling', 'Tongue or uvula swelling'],
        do: ['Epinephrine now (repeat), 100% O₂', 'Call anesthesia / airway team early: <b>difficult airway</b>; surgical airway kit at the bedside'] },
      { icon: 'refresh', label: 'Refractory anaphylaxis', when: 'No response to 2 IM doses + fluids', sev: 'critical',
        signs: ['Persistent hypotension or bronchospasm', 'Rising lactate'],
        do: ['<b>Epinephrine infusion</b> titrated on a monitor; more fluid', 'Add norepinephrine or vasopressin if needed; consider ECMO in arrest'] },
      { icon: 'heart', label: 'On a β-blocker', when: 'Blunted epinephrine', sev: 'severe',
        signs: ['Bradycardia, refractory hypotension', 'Poor response to repeated epinephrine'],
        do: ['<b>Glucagon 1–5 mg IV over 5 min</b>, then 5–15 mcg/min infusion', 'Protect the airway: glucagon causes vomiting'] },
      { icon: 'clock', label: 'Biphasic reaction', when: 'Hours later', sev: 'moderate',
        signs: ['Symptoms return after full recovery, without re-exposure (~5%; usually within 12 h)', 'Higher risk: severe reaction, &gt; 1 epinephrine dose'],
        do: ['Observe: extended monitoring (often ≥ 6 h or admit) after severe reactions', 'Teach: epinephrine autoinjector, allergy band, follow-up with allergy'] },
      { icon: 'blood', label: 'During a transfusion', when: 'Anaphylactic transfusion reaction', sev: 'critical',
        signs: ['Minutes into the unit: hypotension, wheeze, angioedema, often no fever', 'Think IgA deficiency'],
        do: ['<b>Stop the transfusion</b>, keep the line open with NS (new tubing), epinephrine', 'Notify the provider + blood bank; return the bag and tubing'] },
      { icon: 'flask', label: 'Confirm + document', when: 'After stabilization', sev: 'info',
        signs: ['Serum tryptase 1–2 h after onset (peaks then) helps confirm', 'The likely trigger'],
        do: ['Allergy in the chart and on the band; report the drug reaction', 'Refer to allergy; teach avoidance + autoinjector'] }
    ]
  };

  /* ---------- 7) neurogenic shock: look-alikes (classify), MAP + HR titration (titrate), watch for (redflags) ---------- */
  D.neuroCmp = {
    label: 'Neurogenic shock and look-alikes',
    title: 'Neurogenic shock vs its look-alikes', icon: 'spine',
    sets: [{ id: 'sci', label: 'After a spinal cord injury', compareLabel: 'Compare all',
      rows: [{ key: 'what', label: 'What it is' }, { key: 'bp', label: 'BP + HR' }, { key: 'skin', label: 'Skin' }, { key: 'when', label: 'When' }, { key: 'do', label: 'Do' }],
      items: [
        { id: 'neuro', label: 'Neurogenic shock', short: 'Neurogenic', sub: 'circulation', sev: 'severe', vis: { type: 'vessel', kind: 'neuro', note: 'No sympathetic tone' },
          text: 'A <b>hemodynamic</b> problem: lost sympathetic tone (injury at T6 or above) → vasodilation + unopposed vagus.',
          rows: { what: 'Distributive shock from lost sympathetic outflow', bp: '<b>Hypotension + bradycardia</b>', skin: '<b>Warm, dry</b>, pink; poikilothermia', when: 'Minutes to hours after injury; can last days to weeks', do: 'Rule out bleeding, fluids, <b>norepinephrine</b>, atropine / pacing; MAP goal per protocol (commonly 85–90)' } },
        { id: 'spinal', label: 'Spinal shock', short: 'Spinal shock', sub: 'reflexes', sev: 'moderate',
          text: 'A <b>neurologic</b> state, not a circulatory shock: temporary loss of ALL reflexes and tone below the injury.',
          rows: { what: 'Flaccid paralysis, <b>areflexia</b>, absent bulbocavernosus reflex, urinary retention', bp: 'May be normal (unless neurogenic shock too)', skin: 'Normal', when: 'Hours to days or weeks; ends when reflexes return (then spasticity)', do: 'Don\'t judge the final injury level yet; bladder + bowel care, skin, DVT prophylaxis' } },
        { id: 'hem', label: 'Hemorrhagic shock', short: 'Hemorrhage', sub: 'trauma bleeding', sev: 'critical',
          text: 'Trauma that injures the spine often injures the chest, abdomen, pelvis or long bones too. <b>Hypotension after trauma = bleeding until proven otherwise.</b>',
          rows: { what: 'Hypovolemic shock from blood loss', bp: 'Hypotension + <b>tachycardia</b> (may be blunted by a cord injury or β-blocker)', skin: '<b>Cold, clammy</b>, pale (above the injury)', when: 'Any time after trauma', do: 'FAST / CT, stop the bleeding, blood products (not pressors first)' } },
        { id: 'ad', label: 'Autonomic dysreflexia', short: 'Dysreflexia', sub: 'later', sev: 'critical',
          text: 'The opposite problem, <b>later</b> (after spinal shock ends), injury at <b>T6 or above</b>: a stimulus below the injury triggers a massive sympathetic surge.',
          rows: { what: 'Uncontrolled reflex vasoconstriction below the injury', bp: '<b>Severe hypertension</b> (SBP 20–40 above baseline) + <b>bradycardia</b>', skin: 'Flushed and sweaty <b>above</b> the injury; pale, cool below; pounding headache', when: 'Weeks to years after injury (after spinal shock resolves)', do: '<b>Sit up</b>, loosen clothing, find the trigger (bladder first, then bowel, skin); antihypertensive if SBP stays ≥ 150' } }
      ] }],
    note: 'Neurogenic shock and spinal shock often occur together, and the names get mixed up. The exam favorite: <b>hypotension + bradycardia + warm, dry skin</b> after a cervical injury.'
  };
  D.titrate = {
    intro: 'C5 injury, bleeding ruled out. Bring the <b>MAP to the protocol goal</b> (commonly 85–90 mmHg for up to 7 days, to perfuse the injured cord) and keep the <b>HR ≥ 60</b>. Pick drugs and watch both gauges.',
    gauges: [
      { key: 'map', label: 'MAP', unit: 'mmHg', min: 40, max: 120, lo: 85, hi: 90, target: '85–90', start: 58 },
      { key: 'hr', label: 'Heart rate', unit: '/min', min: 30, max: 140, lo: 60, hi: 100, target: '60–100', start: 44 }
    ],
    meter: { label: 'Spinal cord perfusion', lo: 'poor', hi: 'good', calc: function (st) { return Math.max(0, Math.min(1, (st.map - 50) / 40)); } },
    actions: [
      { id: 'fluid', label: 'Crystalloid 1 L', sub: 'fill the wide pipes', icon: 'drop', apply: function (st) {
        var n = st.given.fluid || 0; var d = n <= 1 ? 8 : n <= 2 ? 3 : 0; st.map += d;
        if (n > 2) return { text: 'No further MAP gain: the tank is full. More fluid now = pulmonary edema (and a weak cough). Use a vasopressor.', sev: 'severe' };
        return { text: 'MAP ↑ ' + d + '. Neurogenic shock is relative hypovolemia: some fluid first, but it rarely fixes it alone.', sev: 'moderate' }; } },
      { id: 'ne', label: 'Norepinephrine', sub: 'α + β₁', icon: 'syringe', apply: function (st) {
        st.map += 9; st.hr += 6;
        return { text: 'MAP ↑ 9, HR ↑ 6: α₁ restores tone and β₁ supports the slow heart. The usual first choice.', sev: 'normal' }; } },
      { id: 'phe', label: 'Phenylephrine', sub: 'pure α₁', icon: 'syringe', apply: function (st) {
        st.map += 10; st.hr -= 8;
        return { text: 'MAP ↑ 10, but <b>HR ↓ 8 (reflex bradycardia)</b>. Pure α: use with caution in a bradycardic cord injury.', sev: st.hr < 50 ? 'critical' : 'severe' }; } },
      { id: 'atropine', label: 'Atropine 1 mg IV', sub: 'block the vagus', icon: 'heart', apply: function (st) {
        st.hr += 22; st.map += 3;
        return { text: 'HR ↑ 22: vagal block. Short-acting: repeat every 3–5 min (max 3 mg). Pre-oxygenate before suctioning.', sev: 'normal' }; } },
      { id: 'dopa', label: 'Dopamine', sub: 'β₁ + α (dose)', icon: 'heart', apply: function (st) {
        st.map += 6; st.hr += 14;
        return { text: 'MAP ↑ 6, HR ↑ 14. An alternative for bradycardia with hypotension; watch for tachyarrhythmias.', sev: 'moderate' }; } },
      { id: 'pace', label: 'Transcutaneous pacing', sub: 'refractory bradycardia', icon: 'bolt', apply: function (st) {
        if (st.hr >= 60) return { text: 'HR is already ≥ 60: pacing not needed.', sev: 'info' };
        st.hr = 70; st.map += 4;
        return { text: 'Paced at 70: capture confirmed with a pulse. For bradycardia that doesn\'t respond to drugs (sedate/analgesia for comfort).', sev: 'normal' }; } }
    ],
    goal: { test: function (st) { return st.map >= 85 && st.map <= 92 && st.hr >= 60 && st.hr <= 100; },
      text: 'In the green: MAP 85–90 and HR ≥ 60. Arterial line, hourly neuro checks, keep warm, Foley, and wean the pressor only per protocol.' },
    labels: { log: 'What happened (latest first)' }
  };
  D.neuroFlags = {
    labels: { signs: 'You see', do: 'Do', all: 'All' },
    items: [
      { icon: 'lungs', label: 'Breathing fails', when: 'C3–C5 injury (diaphragm)', sev: 'critical',
        signs: ['Rising RR, weak cough, paradoxical (belly) breathing', '<b>Vital capacity falling</b> (&lt; 15–20 mL/kg), rising PaCO₂'],
        do: ['Trend VC / NIF; early elective intubation (manual in-line stabilization)', 'Suction carefully: <b>vagal bradycardia</b> (pre-oxygenate, atropine ready)'] },
      { icon: 'pulse', label: 'Profound bradycardia', when: 'Suction, turning, hypoxia', sev: 'critical',
        signs: ['HR &lt; 40, pauses, even asystole (first 1–2 weeks)', 'Hypotension worsens'],
        do: ['Atropine; pre-oxygenate before suctioning', 'Pacing (transcutaneous → transvenous) if recurrent; norepinephrine or dopamine'] },
      { icon: 'thermo', label: 'Poikilothermia', when: 'Can\'t shiver or sweat', sev: 'moderate',
        signs: ['Body temperature drifts with the room', 'Hypothermia after CT, OR, cold fluids'],
        do: ['Warm the room, blankets, warmed fluids', 'Avoid overheating too: no sweating below the injury'] },
      { icon: 'warn', label: 'Autonomic dysreflexia', when: 'Later, T6 and above', sev: 'critical',
        signs: ['Sudden severe hypertension + bradycardia', 'Pounding headache, flushing + sweating above the injury, stuffy nose'],
        do: ['<b>Sit upright</b>, lower the legs, loosen clothing', 'Find the trigger: <b>bladder</b> (kinked Foley, retention) → bowel → skin; antihypertensive if SBP ≥ 150 persists'] },
      { icon: 'spine', label: 'Spinal precautions', when: 'Until cleared', sev: 'info',
        signs: ['Collar, log-roll, flat or reverse Trendelenburg per order', 'New weakness or a rising level'],
        do: ['Log-roll with enough staff; neuro checks (motor, sensory level) hourly at first', 'Notify any loss of function'] },
      { icon: 'clot', label: 'VTE + skin', when: 'Immobile, flaccid', sev: 'moderate',
        signs: ['Very high DVT/PE risk', 'Pressure injury within hours (no sensation)'],
        do: ['Pharmacologic prophylaxis when bleeding risk allows (usually within 72 h) + compression devices', 'Turn every 2 h; pressure-redistribution surface'] }
    ]
  };

  /* ---------- 8) match the shock (spot) + hemodynamic profiles ---------- */
  D.spot = {
    title: 'Match the shock',
    prompt: 'Read SVR, CO, CVP, HR and the skin. Which shock is it?',
    options: [
      { id: 'hypo', label: 'Hypovolemic', icon: 'tank', sev: 'critical' },
      { id: 'cardio', label: 'Cardiogenic', icon: 'pump', sev: 'severe' },
      { id: 'obst', label: 'Obstructive', icon: 'block', sev: 'moderate' },
      { id: 'sep', label: 'Septic (warm)', icon: 'virus', sev: 'info' },
      { id: 'ana', label: 'Anaphylactic', icon: 'bee', sev: 'mild' },
      { id: 'neu', label: 'Neurogenic', icon: 'spine', sev: 'normal' }
    ],
    cases: [
      { clues: ['SVR 480 ↓', 'CI 5.0 ↑', 'CVP 4', 'HR 124', 'Hot, flushed; T 39.4 °C'], answer: 'sep', why: 'Low SVR + HIGH output + fever + warm skin = warm (hyperdynamic) septic shock.' },
      { clues: ['SVR 620 ↓', 'CI 2.2', 'CVP 3', '<b>HR 44</b>', 'Warm, dry; C6 fracture'], answer: 'neu', why: 'Low SVR with a SLOW heart and warm dry skin after a cervical injury = neurogenic shock (rule out bleeding too).' },
      { clues: ['SVR 540 ↓', 'CVP 1', 'HR 132', 'Hives, stridor, wheeze', '4 min into IV contrast'], answer: 'ana', why: 'Minutes after a trigger + skin + airway + low SVR = anaphylaxis. IM epinephrine now.' },
      { clues: ['SVR 1700 ↑', 'CI 1.8 ↓', 'CVP 1 ↓', 'HR 128', 'Cold, pale; GI bleed'], answer: 'hypo', why: 'Everything low except HR and SVR, flat neck veins, a bleed: hypovolemic.' },
      { clues: ['SVR 1600 ↑', 'CI 1.7 ↓', 'PAWP 28 ↑', 'HR 118', 'Cold, crackles, S3'], answer: 'cardio', why: 'High PAWP with wet lungs and low output = the pump is failing: cardiogenic.' },
      { clues: ['SVR 1500 ↑', 'CI 1.8 ↓', 'CVP 19 ↑', 'HR 126', 'Clear lungs, JVD, pulsus 22'], answer: 'obst', why: 'High CVP + clear lungs + pulsus paradoxus = obstruction (tamponade).' },
      { clues: ['SVR 900', 'CI 1.9 ↓', 'ScvO₂ 52%', 'HR 136', 'Cold, mottled; day 2 of urosepsis'], answer: 'sep', why: 'Septic shock can turn COLD: septic cardiomyopathy drops the output. The story (infection) gives it away.' },
      { clues: ['BP 70/30 after a spinal block', 'HR 50', 'Warm, dry legs', 'No hives, no wheeze'], answer: 'neu', why: 'A high spinal block cuts sympathetic outflow just like a cord injury: hypotension + bradycardia. Fluids, a vasopressor (with β or + atropine).' }
    ]
  };
  D.profiles = {
    cols: [
      { key: 'hr', label: 'HR', normal: '60–100' },
      { key: 'cvp', label: 'CVP', normal: '2–6' },
      { key: 'pawp', label: 'PAWP', normal: '8–12' },
      { key: 'co', label: 'CO / CI', normal: '4–8 / 2.5–4' },
      { key: 'svr', label: 'SVR', normal: '800–1200' },
      { key: 'svo2', label: 'SvO₂ / ScvO₂', normal: '60–75% / 70–80%' }
    ],
    rows: [
      { name: 'Septic (early, warm)', color: '#1971c2', v: { hr: 'up', cvp: 'down/nl', pawp: 'down/nl', co: 'up', svr: 'down', svo2: 'up/nl' },
        clue: 'Warm shock: <b>high CO, low SVR</b>, high SvO₂ (cells can\'t use O₂). Lactate ↑.' },
      { name: 'Septic (late, cold)', color: '#1864ab', v: { hr: 'up', cvp: 'down', pawp: 'down', co: 'down', svr: 'var', svo2: 'down' },
        clue: 'Cold shock: CO falls (myocardial depression), SvO₂ drops. Ominous.' },
      { name: 'Anaphylactic', color: '#0c8599', v: { hr: 'up', cvp: 'down', pawp: 'down', co: 'down', svr: 'down', svo2: 'down/nl' },
        clue: 'Low SVR + leak. Hives, wheeze, angioedema. <b>IM epinephrine</b> first.' },
      { name: 'Neurogenic', color: '#2b8a3e', v: { hr: 'down', cvp: 'down', pawp: 'down', co: 'down', svr: 'down', svo2: 'down/nl' },
        clue: '<b>Bradycardia</b> + hypotension + warm, dry skin (lost sympathetic tone).' },
      { name: 'Hypovolemic', color: '#c92a2a', v: { hr: 'up', cvp: 'down', pawp: 'down', co: 'down', svr: 'up', svo2: 'down' },
        clue: 'Everything low except HR and SVR. Cold, flat neck veins.' },
      { name: 'Cardiogenic (LV)', color: '#e8590c', v: { hr: 'up', cvp: 'up', pawp: 'up', co: 'down', svr: 'up', svo2: 'down' },
        clue: '<b>High PAWP</b> + low CO = pump failure. Crackles, S3.' },
      { name: 'Obstructive (tamponade)', color: '#7048e8', v: { hr: 'up', cvp: 'up', pawp: 'up', co: 'down', svr: 'up', svo2: 'down' },
        clue: '<b>Equalized</b> high pressures, clear lungs, JVD.' }
    ]
  };

  /* ---------- 9) fix it ---------- */
  D.fix = { steps: [
    { icon: 'eye', title: 'Recognize', bullets: ['Low BP + <b>warm skin / wide pulse pressure</b> = think distributive', 'Screen early: infection + new confusion, RR ≥ 22, SBP ≤ 100, lactate', 'Which one? Fever (septic), minutes after a trigger (anaphylaxis), cord injury + slow HR (neurogenic)'] },
    { icon: 'warn', title: 'Treat the cause', bullets: ['<b>Septic:</b> cultures → antibiotics ≤ 1 h; source control as soon as practical', '<b>Anaphylaxis:</b> stop the trigger → <b>epinephrine 0.5 mg IM</b> thigh', '<b>Neurogenic:</b> rule out bleeding; spinal precautions; airway'], warn: 'Each cause has one first move that matters most: <b>antibiotics</b>, <b>IM epinephrine</b>, <b>rule out hemorrhage</b>.' },
    { icon: 'drop', title: 'Fill the pipes', bullets: ['Septic hypoperfusion: <b>30 mL/kg balanced crystalloid</b> in 3 h, in boluses', 'Anaphylaxis: 1–2 L rapidly; lie flat, legs up', 'Neurogenic: modest volume (1–2 L); then pressor'], visual: 'plr' },
    { icon: 'syringe', title: 'Squeeze the pipes', bullets: ['<b>Norepinephrine</b> first-line, MAP ≥ 65 (sepsis)', 'Add <b>vasopressin 0.03 units/min</b>, then epinephrine', 'Anaphylaxis: repeat IM epi → epinephrine infusion. Neurogenic: NE, atropine / pacing; MAP 85–90 per protocol'] },
    { icon: 'pill', title: 'Adjuncts', bullets: ['Septic: <b>hydrocortisone 200 mg/day</b> if ongoing vasopressor need', 'Anaphylaxis: H₁/H₂ antihistamines, steroids, albuterol <b>after</b> epinephrine; glucagon on β-blockers', 'No starches; insulin if glucose ≥ 180 (target 144–180)'] },
    { icon: 'refresh', title: 'Reassess', bullets: ['MAP, CRT, mottling, mentation, UO ≥ 0.5 mL/kg/h', '<b>Repeat lactate</b> within 2–4 h if &gt; 2; dynamic fluid tests (PLR, SV variation)', 'Watch for overload, ARDS, biphasic reaction, bradycardia with suction'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'press', label: 'Pressors' }, { id: 'sep', label: 'Sepsis' }, { id: 'ana', label: 'Anaphylaxis' }, { id: 'neu', label: 'Neurogenic' }],
    items: [
      { id: 'ne', group: 'press', name: 'Norepinephrine', icon: 'syringe', tag: 'first-line', dose: '0.05–0.5 mcg/kg/min (or 2–30 mcg/min); MAP ≥ 65 (neurogenic: per protocol, commonly 85–90)',
        give: ['First-line vasopressor in septic shock', 'Neurogenic shock: α + β₁ supports BP and HR', 'Start peripherally (proximal vein) rather than delay; arterial line'],
        hold: ['Don\'t use it to replace volume in a patient who is still fluid responsive', 'Extravasation: stop, <b>phentolamine</b> per protocol', 'Ischemic digits, new arrhythmias: notify'] },
      { id: 'vaso', group: 'press', name: 'Vasopressin', icon: 'syringe', tag: 'add-on', dose: '<b>0.03 units/min</b> (fixed dose)',
        give: ['Add to norepinephrine at ~0.25–0.5 mcg/kg/min instead of escalating', 'Works in acidosis (non-catecholamine)'],
        hold: ['Not a solo first-line pressor', 'Digital, skin or gut ischemia', 'Hyponatremia'] },
      { id: 'epiinf', group: 'press', name: 'Epinephrine infusion', icon: 'syringe', tag: '2nd / 3rd line', dose: '0.05–0.5 mcg/kg/min (or 1–20 mcg/min); central line preferred',
        give: ['Septic shock: MAP inadequate on NE + vasopressin, or low output', '<b>Refractory anaphylaxis</b> after 2–3 IM doses'],
        hold: ['Tachyarrhythmias, myocardial ischemia', 'Lactate and glucose rise (β₂ effect): interpret with care'] },
      { id: 'phe', group: 'press', name: 'Phenylephrine', icon: 'syringe', tag: 'pure α', dose: '0.5–6 mcg/kg/min (or 10–200 mcg/min)',
        give: ['Vasodilation with tachyarrhythmia limiting other drugs', 'Short-term (e.g., anesthesia-related hypotension)'],
        hold: ['<b>Bradycardia</b> (neurogenic shock): reflex slowing', 'Low cardiac output'] },
      { id: 'lr', group: 'sep', name: 'Balanced crystalloid (LR)', icon: 'drop', tag: 'preferred', dose: '<b>30 mL/kg</b> within 3 h for hypoperfusion, in boluses',
        give: ['Sepsis-induced hypotension or lactate ≥ 4', 'Balanced (LR, Plasma-Lyte) preferred over 0.9% saline', 'Reassess after every bolus'],
        hold: ['Not fluid responsive (PLR ΔSV &lt; 10%)', 'Crackles, ↓ SpO₂, rising CVP without BP gain', '<b>Never hydroxyethyl starch</b> (AKI, death)'] },
      { id: 'abx', group: 'sep', name: 'Broad-spectrum antibiotics', icon: 'pill', tag: '≤ 1 h', dose: 'Per source and local antibiogram; first dose fast (β-lactam first)',
        give: ['Within 1 h for probable septic shock or high likelihood of sepsis', 'After blood cultures, if that causes no real delay', 'MRSA / Pseudomonas / antifungal cover by risk'],
        hold: ['Allergy history: anaphylaxis risk (watch the first minutes)', 'De-escalate daily; levels for vancomycin / aminoglycosides'] },
      { id: 'hc', group: 'sep', name: 'Hydrocortisone', icon: 'gland', tag: 'steroid', dose: '<b>200 mg/day IV</b>: 50 mg every 6 h or continuous infusion',
        give: ['Septic shock with ongoing vasopressor need (NE/epi ≥ 0.25 mcg/kg/min for ≥ 4 h)', 'Known adrenal insufficiency or chronic steroids (stress dose)'],
        hold: ['Not for sepsis without shock', 'Hyperglycemia (check glucose), hypernatremia; taper per protocol'] },
      { id: 'epiim', group: 'ana', name: 'Epinephrine IM', icon: 'syringe', tag: 'FIRST', dose: '<b>0.5 mg IM</b> (0.5 mL of 1 mg/mL), anterolateral thigh; 0.01 mg/kg max 0.5 mg; repeat every 5–15 min',
        give: ['As soon as anaphylaxis is recognized: <b>no absolute contraindication</b>', 'Older age, heart disease, β-blocker: still give it'],
        hold: ['<b>Never the 1 mg/mL solution IV push</b> outside cardiac arrest', 'Don\'t delay for antihistamines or steroids'] },
      { id: 'adj', group: 'ana', name: 'Antihistamines + steroids', icon: 'pill', tag: 'adjunct', dose: 'Diphenhydramine 25–50 mg IV; famotidine 20 mg IV; methylprednisolone per order',
        give: ['After epinephrine: itch, hives, flushing', 'Albuterol for persistent wheeze'],
        hold: ['<b>Never instead of epinephrine</b>: no effect on airway or shock', 'Diphenhydramine: sedation, hypotension if pushed fast'] },
      { id: 'glu', group: 'ana', name: 'Glucagon', icon: 'syringe', tag: 'β-blocked', dose: '1–5 mg IV over 5 min, then 5–15 mcg/min',
        give: ['Anaphylaxis refractory to epinephrine in a patient on a β-blocker'],
        hold: ['Vomiting: protect the airway (side-lying)', 'Hyperglycemia'] },
      { id: 'atr', group: 'neu', name: 'Atropine', icon: 'heart', tag: 'bradycardia', dose: '1 mg IV every 3–5 min (max 3 mg)',
        give: ['Symptomatic bradycardia in neurogenic shock', 'Before suctioning or turning if bradycardia recurs (per order)'],
        hold: ['Doses &lt; 0.5 mg can paradoxically slow the HR', 'Not effective: pacing, dopamine or epinephrine'] }
    ]
  };

  /* ---------- 10) guided simulator ----------
   * Deterministic teaching model. A) septic shock from pneumonia (SSC 2021): recognize + call → lactate + cultures →
   * antibiotics ≤ 1 h → 30 mL/kg balanced crystalloid + dynamic reassessment → norepinephrine → vasopressin → hydrocortisone →
   * source control (empyema drain) → repeat lactate. B) anaphylaxis to an IV antibiotic (2023 practice parameter; WAO 2020):
   * stop the infusion → IM epinephrine → O₂ + flat legs up → fluids → repeat IM epinephrine → adjuncts → observe + document.
   * C) neurogenic shock after a C5 injury (AANS/CNS 2013; AO Spine 2024): spine + airway → rule out hemorrhage → fluid →
   * norepinephrine → atropine → MAP goal per protocol → temperature + bladder. Wrong choices: patient unchanged in guided mode. */
  var KG = 70;
  function MAPst(st) { return kit().map({ sbp: Math.round(st.sbp), dbp: Math.round(st.dbp) }); }
  function now(st) { return 'BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp) + ' (MAP ' + MAPst(st) + '), HR ' + Math.round(st.hr); }
  function add(st, o) { Object.keys(o).forEach(function (k) { st[k] = (st[k] || 0) + o[k]; }); }
  function setv(st, o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); }
  function settle(st) {
    var c = kit().clamp, m;
    st.sbp = c(st.sbp, 50, 200); st.dbp = c(st.dbp, 25, 110); if (st.dbp > st.sbp - 10) st.dbp = st.sbp - 10;
    st.hr = c(st.hr, 30, 180); st.spo2 = c(st.spo2, 70, 100); st.ci = c(st.ci, 1.2, 5.5); st.cvp = c(st.cvp, 0, 18); st.svr = c(st.svr, 350, 1800);
    st.temp = c(st.temp, 34.5, 40.5); st.lip = c(st.lip, 0, 1); st.hives = c(st.hives, 0, 1); st.crt = c(st.crt, 1, 6);
    m = MAPst(st);
    var goal = st.scn === 'c' ? 65 : 65;
    st.uo = Math.round(m < 55 ? 6 : m >= goal ? (st.scn === 'c' ? 45 : st.lact < 3 ? 45 : 30) : 15);
    st.mental = m < 55 ? 2 : m < 65 ? 1 : 0;
  }
  function tick(st) {
    var m = MAPst(st);
    if (st.scn === 'a') {
      var treated = st.abx && st.fluid >= 1500 && m >= 65;
      if (treated) st.lact = Math.max(1.4, st.lact * (st.src ? 0.78 : 0.88)); else st.lact = Math.min(12, st.lact + 0.15);
    } else if (st.scn === 'b') {
      if (st.infusing) { add(st, { sbp: -3, dbp: -2, spo2: -1, lip: 0.04 }); st.lact = Math.min(8, st.lact + 0.2); }
      else if (m >= 65) st.lact = Math.max(1.2, st.lact * 0.85);
    } else {
      if (m >= 65) st.lact = Math.max(1.0, st.lact * 0.9); else st.lact = Math.min(6, st.lact + 0.1);
    }
    st.lact = Math.round(st.lact * 10) / 10;
  }
  function reassess(st) {
    var s = st.scn, m = MAPst(st);
    if (s === 'a') return 'Reassessed: ' + now(st) + ', T ' + st.temp.toFixed(1) + ' °C, RR ' + Math.round(st.rr) + ', SpO₂ ' + Math.round(st.spo2) + '%, CRT ' + Math.round(st.crt) + ' s, UO ' + st.uo + ' mL/h, ' + (st.mental ? 'confused' : 'oriented') + '; skin ' + (m < 65 ? 'warm and flushed, bounding pulses' : 'warm, pulses full') + '; crackles right base.';
    if (s === 'b') return 'Reassessed: ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, RR ' + Math.round(st.rr) + '; ' + (st.wheeze ? '<b>diffuse wheeze</b>' : 'air entry good, no wheeze') + ', ' + (st.lip > 0.5 ? '<b>lips and tongue swollen, hoarse</b>' : st.lip > 0.2 ? 'lip swelling settling, voice normal' : 'no angioedema') + ', ' + (st.hives > 0.5 ? 'hives spreading' : 'hives fading') + '.';
    return 'Reassessed: ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, RR ' + Math.round(st.rr) + ', T ' + st.temp.toFixed(1) + ' °C; skin <b>warm and dry</b> below the shoulders; no movement or sensation below C5; diaphragmatic breathing, weak cough.';
  }
  var WRONG_A = {
    hes: 'Hydroxyethyl starch causes kidney injury and increases mortality in sepsis: SSC 2021 recommends <b>against</b> starches.',
    ns: 'Saline works, but SSC 2021 suggests <b>balanced crystalloids</b> (LR, Plasma-Lyte): less hyperchloremic acidosis and kidney injury. Choose LR.',
    phe: 'Phenylephrine is not recommended in septic shock (except selected cases): norepinephrine is first-line.',
    dobu: 'The output is HIGH (warm shock, CI 4.4). This is a pipes problem: an inotrope adds tachycardia and vasodilation.',
    furo: 'She is hypotensive and fluid-depleted from the leak: a diuretic drops preload further.',
    epiim: 'IM epinephrine treats anaphylaxis. This is septic shock: no allergen exposure, no hives or stridor.',
    stop: 'Nothing is infusing that caused this.',
    h1h2: 'Antihistamines don\'t treat septic shock.',
    atropine: 'HR is 124: no bradycardia.',
    situp: 'Keep the head of bed up 30° for the airway, but sitting her bolt upright won\'t fix the shock.',
    mps: 'High-dose methylprednisolone is not a sepsis therapy. The steroid for septic shock is hydrocortisone 200 mg/day, and only with an ongoing vasopressor need.'
  };
  var WRONG_B = {
    h1h2: function (st) { return st.epi ? 'Not yet: antihistamines only help the itch and hives. Airway, position, fluids and (if needed) a second epinephrine dose come first.' : 'Antihistamines only help the itch and hives: they don\'t open the airway or raise the BP. <b>Epinephrine IM first</b>; adjuncts after.'; },
    steroid: 'Steroids take hours and don\'t treat the acute reaction. Epinephrine first.',
    epiiv: '<b>1 mg IV push of 1 mg/mL is the cardiac-arrest dose</b>: severe hypertension, VT, MI. Use IM 0.5 mg; IV epinephrine only as a titrated infusion if refractory.',
    situp: 'Sitting or standing a patient in anaphylactic shock can cause sudden <b>"empty ventricle" cardiac arrest</b>. Keep flat with legs up (on the side if vomiting).',
    glucagon: 'He takes no β-blocker. Glucagon is for epinephrine-resistant anaphylaxis in β-blocked patients.',
    lr: 'Not a 30 mL/kg sepsis bolus: he needs <b>1–2 L rapidly</b> for the leak, right after epinephrine.',
    hes: 'No starches. Crystalloid for the leak.',
    abx: 'The antibiotic IS the trigger: never restart it.',
    ne: 'Epinephrine is the drug for anaphylaxis: α₁ + β₁ + β₂ + mast-cell stabilization. Norepinephrine is only an add-on for refractory shock.',
    cultures: 'Not the problem now: this is an allergic reaction to the drug.',
    phe: 'Pure α doesn\'t open the airway or stop mast-cell release: epinephrine.',
    albuterol: function (st) { return st.epi ? 'Albuterol helps a persistent wheeze, but the shock comes first.' : 'Albuterol treats the wheeze only: epinephrine treats the airway, the lungs AND the shock. Epinephrine first.'; },
    mps: 'Steroids take hours and don\'t treat the acute reaction. Epinephrine first.'
  };
  var WRONG_C = {
    phe: 'Pure α₁: the BP rises, but <b>reflex bradycardia</b> drops an HR of 46 even lower. Use an agent with β₁ (norepinephrine).',
    mps: 'High-dose methylprednisolone (NASCIS protocol) is <b>not recommended</b> for acute SCI (AANS/CNS 2013): infections, GI bleeding, no proven benefit.',
    situp: 'Spinal precautions: keep flat / log-roll until the spine is cleared (sitting up is the fix for autonomic dysreflexia, much later).',
    dobu: 'Dobutamine can vasodilate and drop the BP further: he needs tone (α) plus rate (β₁).',
    epiim: 'No allergen, no hives: this is not anaphylaxis.',
    abx: 'No sign of infection: this is a cord injury.',
    hes: 'No starches.',
    furo: 'Hypotensive with relative hypovolemia: no diuretic.',
    h1h2: 'Not an allergic reaction.',
    lr: 'He needs fluid, but not a 30 mL/kg sepsis bolus: give 1 L and reassess (over-filling causes pulmonary edema with a weak cough).',
    vaso: 'Vasopressin has no β effect: the bradycardia stays. Norepinephrine first.'
  };
  var STEPS_A = [
    { id: 'rec', label: 'Recognize', all: ['assess', 'call'], ok: ['o2'],
      cue: function (st) { return '67-year-old woman, 3 days of cough and fever, now confused. ' + now(st) + ', T ' + st.temp.toFixed(1) + ' °C, RR ' + Math.round(st.rr) + ', SpO₂ ' + Math.round(st.spo2) + '% on 4 L. Warm, flushed skin.'; },
      ask: 'Is this sepsis? What do you do first?',
      why: { assess: function (st) { return reassess(st) + ' Infection + new confusion + RR ≥ 22 + low BP: <b>sepsis, probably septic shock</b>.'; }, call: 'Sepsis alert / provider at the bedside: this is <b>time zero</b> for the hour-1 bundle.' },
      okWhy: { o2: 'O₂ up to SpO₂ 92–96%: good, but it doesn\'t treat the shock.' } },
    { id: 'labs', label: 'Lactate + cultures', all: ['lactate', 'cultures'], ok: ['o2'],
      cue: function (st) { return 'Provider at the bedside. ' + now(st) + '. Two IVs in.'; },
      ask: 'Before the first antibiotic dose?',
      why: { lactate: function (st) { return 'Lactate <b>' + st.lact.toFixed(1) + '</b> (≥ 4 = hypoperfusion: 30 mL/kg). Repeat within 2–4 h.'; }, cultures: 'Two sets of blood cultures + sputum, drawn <b>before antibiotics</b> (took 6 min: no real delay).' },
      wrong: { abx: 'Almost: draw the blood cultures first (a few minutes) so the organism can be found. Only if cultures would delay antibiotics do you give the antibiotics first.' } },
    { id: 'abx', label: 'Antibiotics', accept: ['abx'],
      cue: function (st) { return 'Cultures drawn, ' + st.t + ' min since recognition. ' + now(st) + '.'; },
      ask: 'What must happen within the first hour?',
      why: function (st) { return 'Broad-spectrum antibiotics (piperacillin-tazobactam + vancomycin, per protocol) started at <b>' + st.t + ' min</b>: within 1 h, as SSC 2021 recommends for probable septic shock.'; } },
    { id: 'fluid', label: 'Fluids + reassess', all: ['lr', 'plr'],
      cue: function (st) { return 'Lactate ' + st.lact.toFixed(1) + ', ' + now(st) + '. Weight ' + KG + ' kg.'; },
      ask: 'How much fluid, which kind, and how do you know when to stop?',
      why: { lr: function (st) { return '<b>30 mL/kg balanced crystalloid = 2,100 mL LR</b> in 500 mL boluses, reassessing after each: ' + now(st) + ', CRT ' + Math.round(st.crt) + ' s.'; },
        plr: function (st) { return st.fluid >= 2000 ? 'Passive leg raise: SV 58 → 60 mL (<b>+3%</b>): no longer fluid responsive. More fluid would just leak. MAP still low: pressor.' : 'Passive leg raise: SV 48 → 56 mL (<b>+17%</b>): fluid responsive. Give the bolus.'; } } },
    { id: 'ne', label: 'Norepinephrine', accept: ['ne'], anytime: true,
      cue: function (st) { return 'After 2.1 L: ' + now(st) + '. Lungs: a few more crackles.'; },
      ask: 'MAP is still below 65. Next?',
      why: function (st) { return '<b>Norepinephrine</b> started peripherally (proximal vein) and titrated to MAP ≥ 65; arterial line placed. Over 2 h the leak continues: it now takes <b>0.3 mcg/kg/min</b> to hold ' + now(st) + '.'; } },
    { id: 'vaso', label: 'Second pressor', accept: ['vaso'],
      cue: function (st) { return 'Norepinephrine 0.3 mcg/kg/min (21 mcg/min). ' + now(st) + '.'; },
      ask: 'Norepinephrine is climbing. What does SSC 2021 suggest?',
      why: function (st) { return '<b>Vasopressin 0.03 units/min</b> added (rather than escalating norepinephrine): norepinephrine weaned to 0.18. ' + now(st) + '.'; } },
    { id: 'hc', label: 'Steroid', accept: ['hc'],
      cue: function (st) { return '4 h on norepinephrine ≥ 0.25 mcg/kg/min, now NE 0.18 + vasopressin. ' + now(st) + '.'; },
      ask: 'Ongoing vasopressor need. Anything else?',
      why: '<b>Hydrocortisone 200 mg/day</b> (50 mg IV every 6 h): faster shock reversal with an ongoing vasopressor requirement. Check glucose.' },
    { id: 'src', label: 'Source control', accept: ['source'],
      cue: function () { return 'CT chest: right lower lobe pneumonia with a <b>loculated pleural collection</b>.'; },
      ask: 'Is there a source to control?',
      why: 'Source control: a chest tube drains 450 mL of pus (empyema); pleural fluid to the lab. SSC: control the source <b>as soon as medically and logistically practical</b>.' },
    { id: 'rep', label: 'Repeat lactate', all: ['lactate', 'assess'],
      cue: function (st) { return '6 h after time zero. ' + now(st) + ', NE 0.1 + vasopressin.'; },
      ask: 'Is the resuscitation working?',
      why: { lactate: function (st) { return 'Repeat lactate <b>' + st.lact.toFixed(1) + '</b> (from 4.6): clearing. Keep trending every 2–4 h until normal.'; }, assess: function (st) { return reassess(st) + ' CRT normal, more alert, urine improving.'; } } }
  ];
  var STEPS_B = [
    { id: 'stop', label: 'Stop the trigger', accept: ['stop'], ok: ['call'],
      cue: function (st) { return '58-year-old man, 3 min into his first dose of IV ceftriaxone: "My throat feels tight." Hives, wheeze, ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%.'; },
      ask: 'Anaphylaxis. First move?',
      why: 'Infusion <b>stopped</b> (line kept open with new tubing and saline). Every second of infusion was adding allergen.',
      okWhy: { call: 'Rapid response called, airway cart coming. Good: now treat.' } },
    { id: 'epi', label: 'Epinephrine', accept: ['epiim'], anytime: true, ok: ['call'],
      cue: function (st) { return 'Trigger stopped. ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, hoarse voice.'; },
      ask: 'The drug that treats all of it?',
      why: function (st) { return '<b>Epinephrine 0.5 mg IM</b> (0.5 mL of 1 mg/mL) in the <b>anterolateral thigh</b>: α₁ reverses vasodilation and swelling, β₁ supports the heart, β₂ opens the airway and stops mast-cell release. ' + now(st) + '.'; },
      okWhy: { call: 'Help called. Now the epinephrine: don\'t wait for the team.' } },
    { id: 'abc', label: 'Airway + position', all: ['o2', 'legs'], ok: ['call'],
      cue: function (st) { return 'Epinephrine in. ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, wheezing; he wants to sit up.'; },
      ask: 'Breathing and position?',
      why: { o2: function (st) { return 'Non-rebreather 15 L/min: SpO₂ ' + Math.round(st.spo2) + '%. Airway cart and anesthesia aware (angioedema).'; }, legs: 'Kept <b>supine with legs raised</b> (not sat up): blood returns to the heart. Sitting up suddenly can cause "empty ventricle" arrest.' },
      okWhy: { call: 'Team arriving.' } },
    { id: 'fluid', label: 'Fluids', accept: ['bolus'],
      cue: function (st) { return now(st) + ': the leak continues.'; },
      ask: 'He is still hypotensive. What else?',
      why: function (st) { return 'Crystalloid <b>1 L rapidly</b> (up to 1–2 L): replaces the plasma that leaked. ' + now(st) + '.'; } },
    { id: 'epi2', label: 'Repeat epinephrine', accept: ['epiim'],
      cue: function (st) { return '6 min after the first dose: ' + now(st) + ', still wheezing, lips swollen.'; },
      ask: 'Not better. Next?',
      why: function (st) { return '<b>Second IM dose</b> (repeat every 5–15 min as needed): ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, voice clearer. If a third dose doesn\'t work: epinephrine infusion.'; } },
    { id: 'adj', label: 'Adjuncts', all: ['h1h2', 'albuterol'], ok: ['steroid'],
      cue: function (st) { return now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%. Still itchy, a faint wheeze.'; },
      ask: 'Now the second-line drugs?',
      why: { h1h2: 'Diphenhydramine 50 mg + famotidine 20 mg IV: for the itch and hives (adjuncts, after epinephrine).', albuterol: 'Albuterol nebulizer: the last of the wheeze clears.' },
      okWhy: { steroid: 'Methylprednisolone given per order: an adjunct only; it does not prevent biphasic reactions.' } },
    { id: 'obs', label: 'Observe + document', accept: ['observe'],
      cue: function (st) { return 'Stable: ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%. "Can I go back to the floor?"'; },
      why: 'Extended observation (severe reaction, 2 doses: biphasic risk), tryptase sent, <b>ceftriaxone allergy</b> in the chart and on the band, drug reaction reported, epinephrine autoinjector teaching and allergy referral.' }
  ];
  var STEPS_C = [
    { id: 'abc', label: 'Spine + airway', all: ['spine', 'assess'], ok: ['o2'],
      cue: function (st) { return '34-year-old man, dived into a shallow lake. C5 burst fracture on CT, no movement below the shoulders. ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, RR ' + Math.round(st.rr) + '.'; },
      ask: 'He just arrived in the ICU. First?',
      why: { spine: 'Spinal precautions: collar on, log-roll, flat. <b>C3–C5 keeps the diaphragm alive</b>: vital capacity 1.4 L, trend it.', assess: function (st) { return reassess(st) + ' Hypotension + <b>bradycardia</b> + warm dry skin = neurogenic shock pattern.'; } },
      okWhy: { o2: 'O₂ to SpO₂ ≥ 94%.' } },
    { id: 'bleed', label: 'Rule out bleeding', accept: ['fast'],
      cue: function (st) { return now(st) + '. Warm, dry, slow pulse.'; },
      ask: 'Before you call it neurogenic shock?',
      why: '<b>Hemorrhage first</b>: FAST negative, pelvis stable, no long-bone fractures, Hgb 13.8. A cord injury can blunt the tachycardia of bleeding, so it must be ruled out.' },
    { id: 'fill', label: 'Fill', accept: ['bolus'],
      cue: function (st) { return 'No bleeding found. ' + now(st) + ', CVP ' + Math.round(st.cvp) + '.'; },
      why: function (st) { return 'Crystalloid 1 L: ' + now(st) + ', CVP ' + Math.round(st.cvp) + '. Some volume refills the wide pipes, but fluid alone rarely fixes neurogenic shock (and over-filling floods weak lungs).'; } },
    { id: 'press', label: 'Pressor', accept: ['ne'],
      cue: function (st) { return now(st) + ' after 1 L.'; },
      ask: 'Which vasopressor?',
      why: function (st) { return '<b>Norepinephrine</b>: α₁ restores tone, β₁ supports the slow heart. ' + now(st) + '.'; } },
    { id: 'brady', label: 'Bradycardia', accept: ['atropine'],
      cue: function (st) { return now(st) + '. With suctioning the HR drops into the 30s and he becomes light-headed.'; },
      ask: 'The slow heart?',
      why: function (st) { return '<b>Atropine 1 mg IV</b>: ' + now(st) + '. Pre-oxygenate and keep atropine ready before suctioning; recurrent bradycardia → pacing.'; } },
    { id: 'goal', label: 'MAP goal', accept: ['titrate'],
      cue: function (st) { return now(st) + '. Spine surgery planned in the morning.'; },
      ask: 'What MAP do you aim for?',
      why: function (st) { return 'Norepinephrine titrated to the protocol MAP goal: ' + now(st) + '. AANS/CNS 2013: <b>MAP 85–90 for 7 days</b>; AO Spine 2024 suggests at least 75–80 (up to 90–95) for 3–7 days. Follow your protocol (commonly 85–90).'; } },
    { id: 'care', label: 'Temperature + bladder', all: ['warm', 'foley'],
      cue: function (st) { return 'T ' + st.temp.toFixed(1) + ' °C, bladder scan 820 mL. ' + now(st) + '.'; },
      ask: 'What else does this injury need now?',
      why: { warm: 'Warm room, blankets, warmed fluids: <b>poikilothermia</b>, he can\'t shiver or sweat below the injury.', foley: 'Indwelling catheter: retention (spinal shock). Later, a full bladder is the #1 trigger of <b>autonomic dysreflexia</b>.' } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: ['pp', 'temp', 'cr', 'uo', 'lact'], hemo: { title: 'Lines', keys: ['cvp', 'ci', 'svr', 'scvo2'] }, title: 'Distributive shock simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Distributive shock simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Septic shock', sub: 'pneumonia', bag: 'LR', start: '67-year-old woman, 3 days of cough and fever, now confused: BP 82/44, HR 124, T 39.2 °C, RR 30, lactate 4.6.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>' + now(st) + ', lactate ' + st.lact.toFixed(1) + ', UO ' + st.uo + ' mL/h, antibiotics at ' + (st.abxT == null ? '—' : st.abxT + ' min') + '.</b> <b>Take-home:</b> recognize, lactate + cultures, antibiotics within 1 h, 30 mL/kg balanced crystalloid with dynamic reassessment, norepinephrine to MAP ≥ 65, vasopressin, hydrocortisone, source control, repeat lactate.'; } },
      { id: 'b', label: 'Anaphylaxis', sub: 'IV antibiotic', bag: 'NS', start: '58-year-old man, 3 min into IV ceftriaxone: throat tight, hives, wheeze, BP 74/38, SpO₂ 88%.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, epinephrine IM × ' + st.epi + '.</b> <b>Take-home:</b> stop the trigger, epinephrine 0.5 mg IM thigh (repeat every 5–15 min), O₂, flat with legs up, 1–2 L crystalloid; antihistamines, albuterol and steroids only after; observe for a biphasic reaction and document the allergy.'; } },
      { id: 'c', label: 'Neurogenic shock', sub: 'C5 injury', bag: 'NS', start: '34-year-old man after a diving injury: C5 fracture, quadriplegic, BP 78/40, HR 46, warm and dry.', steps: STEPS_C, wrong: WRONG_C,
        summary: function (st) { return '<b>' + now(st) + ', T ' + st.temp.toFixed(1) + ' °C.</b> <b>Take-home:</b> spinal precautions and the diaphragm, rule out hemorrhage, modest fluid, norepinephrine (α + β), atropine or pacing for bradycardia, MAP goal per protocol (commonly 85–90), keep warm, empty the bladder.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Assess: vitals, skin, lungs, neuro', short: 'assess', icon: 'steth', kind: 'test' },
      { id: 'call', label: 'Call provider / rapid response', short: 'call', icon: 'phone', kind: 'test', enabled: function (s) { return !s.called; } },
      { id: 'o2', label: 'O₂: titrate up', short: 'O₂', icon: 'lungs', kind: 'test', enabled: function (s) { return !s.o2; } },
      { id: 'lactate', only: ['a'], label: 'Lactate + labs', short: 'lactate', icon: 'flask', kind: 'test' },
      { id: 'cultures', only: ['a'], label: 'Blood cultures × 2', short: 'cultures', icon: 'virus', kind: 'test', enabled: function (s) { return !s.cult; } },
      { id: 'abx', only: ['a', 'b'], label: 'Broad-spectrum antibiotics', short: 'antibiotics', icon: 'pill', kind: 'key', enabled: function (s) { return !s.abx; } },
      { id: 'lr', label: 'LR 30 mL/kg (in 500 mL boluses)', short: '30 mL/kg LR', icon: 'drop', kind: 'fluid', enabled: function (s) { return !s.lrDone; } },
      { id: 'ns', only: ['a'], label: '0.9% saline 2 L', short: '2 L saline', icon: 'drop', kind: 'fluid' },
      { id: 'hes', only: ['a', 'b'], label: 'Hydroxyethyl starch 500 mL', short: 'starch', icon: 'drop', kind: 'fluid' },
      { id: 'bolus', only: ['b', 'c'], label: 'Crystalloid 1 L rapid', short: '1 L bolus', icon: 'drop', kind: 'fluid' },
      { id: 'plr', only: ['a'], label: 'Passive leg raise test (ΔSV)', short: 'leg raise', icon: 'legs', kind: 'test' },
      { id: 'ne', label: 'Norepinephrine infusion', short: 'norepinephrine', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.ne; } },
      { id: 'vaso', only: ['a', 'c'], label: 'Vasopressin 0.03 units/min', short: 'vasopressin', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.vaso; } },
      { id: 'phe', label: 'Phenylephrine infusion', short: 'phenylephrine', icon: 'syringe', kind: 'blood' },
      { id: 'dobu', only: ['a', 'c'], label: 'Dobutamine 5 mcg/kg/min', short: 'dobutamine', icon: 'heart', kind: 'blood' },
      { id: 'hc', only: ['a'], label: 'Hydrocortisone 50 mg IV q6h', short: 'hydrocortisone', icon: 'gland', kind: 'blood', enabled: function (s) { return !s.hc; } },
      { id: 'source', only: ['a'], label: 'Image + drain the source', short: 'source control', icon: 'scalpel', kind: 'key', enabled: function (s) { return !s.src; } },
      { id: 'stop', only: ['b'], label: 'Stop the infusion (new tubing)', short: 'stop infusion', icon: 'block', kind: 'key', enabled: function (s) { return !s.stopped; } },
      { id: 'epiim', label: 'Epinephrine 0.5 mg IM (thigh)', short: 'IM epinephrine', icon: 'syringe', kind: 'key' },
      { id: 'epiiv', only: ['b'], label: 'Epinephrine 1 mg IV push', short: 'IV epi push', icon: 'syringe', kind: 'blood' },
      { id: 'legs', only: ['b'], label: 'Lay flat, legs raised', short: 'legs up', icon: 'bed', kind: 'test', enabled: function (s) { return !s.legs; } },
      { id: 'situp', only: ['b', 'c'], label: 'Sit the patient upright', short: 'sit up', icon: 'bed', kind: 'test' },
      { id: 'h1h2', only: ['b'], label: 'Diphenhydramine + famotidine IV', short: 'H₁/H₂', icon: 'pill', kind: 'blood', enabled: function (s) { return !s.h1; } },
      { id: 'albuterol', only: ['b'], label: 'Albuterol nebulizer', short: 'albuterol', icon: 'lungs', kind: 'blood', enabled: function (s) { return !s.alb; } },
      { id: 'steroid', only: ['b'], label: 'Steroid IV (methylpred 125 mg)', short: 'methylpred', icon: 'pill', kind: 'blood', enabled: function (s) { return !s.ster; } },
      { id: 'glucagon', only: ['b'], label: 'Glucagon 1 mg IV', short: 'glucagon', icon: 'syringe', kind: 'blood' },
      { id: 'observe', only: ['b'], label: 'Observe, tryptase, document allergy', short: 'observe + document', icon: 'list', kind: 'test', enabled: function (s) { return !s.obs; } },
      { id: 'spine', only: ['c'], label: 'Spinal precautions + VC', short: 'spine + VC', icon: 'spine', kind: 'test', enabled: function (s) { return !s.spine; } },
      { id: 'fast', only: ['c'], label: 'Trauma survey / FAST, Hgb', short: 'FAST', icon: 'search', kind: 'test', enabled: function (s) { return !s.fast; } },
      { id: 'mps', only: ['a', 'c'], label: 'High-dose steroid (NASCIS)', short: 'high-dose steroid', icon: 'pill', kind: 'blood' },
      { id: 'atropine', only: ['c'], label: 'Atropine 1 mg IV', short: 'atropine', icon: 'heart', kind: 'blood' },
      { id: 'titrate', only: ['c'], label: 'Titrate pressor to protocol MAP goal', short: 'MAP goal', icon: 'gauge', kind: 'blood', enabled: function (s) { return s.ne && !s.goal; } },
      { id: 'warm', only: ['c'], label: 'Warm room, blankets, warm fluids', short: 'warm', icon: 'thermo', kind: 'test', enabled: function (s) { return !s.warmed; } },
      { id: 'foley', only: ['c'], label: 'Bladder scan + Foley', short: 'Foley', icon: 'drop', kind: 'test', enabled: function (s) { return !s.foley; } },
      { id: 'furo', label: 'Furosemide 40 mg IV', short: 'furosemide', icon: 'drop', kind: 'fluid' }
    ],
    init: function (s) {
      var st;
      if (s.id === 'a') st = { scn: 'a', sbp: 82, dbp: 44, hr: 124, spo2: 91, rr: 30, temp: 39.2, lact: 4.6, cvp: 4, ci: 4.4, svr: 480, scvo2: 80, crt: 3, wheeze: false, lip: 0, hives: 0, flush: 0.6 };
      else if (s.id === 'b') st = { scn: 'b', sbp: 74, dbp: 38, hr: 128, spo2: 88, rr: 30, temp: 37.0, lact: 3.0, cvp: 2, ci: 3.2, svr: 600, scvo2: 66, crt: 3, wheeze: true, lip: 0.8, hives: 1, flush: 0.85, infusing: true };
      else st = { scn: 'c', sbp: 78, dbp: 40, hr: 46, spo2: 94, rr: 22, temp: 35.8, lact: 2.2, cvp: 3, ci: 3.0, svr: 660, scvo2: 68, crt: 2, wheeze: false, lip: 0, hives: 0, flush: 0.35 };
      Object.assign(st, { t: 0, called: false, o2: false, cult: false, abx: false, abxT: null, fluid: 0, lrDone: false, ne: false, vaso: false, hc: false, src: false, stopped: s.id !== 'b', epi: 0, legs: false, h1: false, h1First: false, alb: false, ster: false, obs: false, spine: false, fast: false, goal: false, warmed: false, foley: false, phe: false, hes: false, furo: false, labs: 0, situp: false, epiiv: false });
      settle(st); st.lact0 = st.lact;
      return st;
    },
    act: function (st, id) {
      var s = st.scn, msg = '', sev = 'info';
      var T = { assess: 3, call: 2, o2: 1, lactate: 5, cultures: 6, abx: 10, lr: 60, ns: 40, hes: 20, bolus: 10, plr: 3, ne: 30, vaso: 10, phe: 10, dobu: 10, hc: 5, source: 60, stop: 1, epiim: 1, epiiv: 1, legs: 1, situp: 1, h1h2: 3, albuterol: 5, steroid: 3, glucagon: 3, observe: 5, spine: 3, fast: 10, mps: 15, atropine: 2, titrate: 15, warm: 5, foley: 5, furo: 5 };
      st.t += T[id] || 2;
      if (id === 'assess') { msg = reassess(st); }
      else if (id === 'call') { st.called = true; msg = s === 'a' ? 'Sepsis alert called: provider at the bedside. This is time zero.' : s === 'b' ? 'Rapid response called; airway cart and anesthesia coming.' : 'Trauma / neurosurgery team notified.'; sev = 'normal'; }
      else if (id === 'o2') { st.o2 = true; add(st, { spo2: s === 'b' && st.lip > 0.5 ? 3 : 4 }); msg = 'O₂ titrated: SpO₂ ' + Math.round(st.spo2) + '%.'; sev = 'normal'; }
      else if (id === 'lactate') {
        st.labs += 1;
        msg = 'Lactate <b>' + st.lact.toFixed(1) + '</b>' + (s === 'a' ? (st.labs === 1 ? '; WBC 19.2, creatinine 1.9, platelets 118, bilirubin 1.4.' : (st.lact < st.lact0 ? ' (falling from ' + st.lact0.toFixed(1) + ').' : ' (not falling).')) : s === 'b' ? '; tryptase sent.' : '; Hgb 13.8.');
        sev = st.lact >= 4 ? 'severe' : st.lact >= 2 ? 'moderate' : 'normal';
      } else if (id === 'cultures') { st.cult = true; msg = s === 'a' ? 'Blood cultures × 2 + sputum sent, before antibiotics.' : 'Cultures sent (no infection suspected).'; sev = s === 'a' ? 'normal' : 'info'; }
      else if (id === 'abx') {
        st.abx = true; st.abxT = st.t;
        if (s === 'b') { st.infusing = true; add(st, { sbp: -10, dbp: -6, spo2: -3, lip: 0.15, hives: 0.2 }); st.wheeze = true; msg = 'Antibiotic restarted: the reaction worsens. ' + now(st) + '.'; sev = 'critical'; }
        else { msg = 'Broad-spectrum antibiotics started at ' + st.t + ' min' + (st.cult ? ' (after cultures).' : ' (no cultures drawn first).'); sev = st.t <= 60 ? 'normal' : 'severe'; }
      } else if (id === 'lr' || id === 'ns' || id === 'hes') {
        var vol = id === 'lr' ? 30 * KG : id === 'ns' ? 2000 : 500;
        st.fluid += vol; if (id === 'lr') st.lrDone = true; if (id === 'hes') st.hes = true;
        if (s === 'a') {
          if (st.fluid <= 2600) { add(st, { sbp: 8 * vol / 2100, dbp: 4 * vol / 2100, cvp: 4 * vol / 2100, ci: 0.3 * vol / 2100, crt: -0.8 * vol / 2100 }); }
          else { add(st, { cvp: 2, spo2: -2, rr: 2 }); }
          msg = (id === 'lr' ? 'LR 2,100 mL (30 mL/kg)' : id === 'ns' ? '0.9% saline 2 L (Cl⁻ 112: hyperchloremic)' : 'Starch 500 mL (kidney injury risk)') + ': ' + now(st) + ', CVP ' + Math.round(st.cvp) + (st.fluid > 2600 ? '. Crackles increasing: <b>not fluid responsive</b> any more.' : '.');
          sev = id === 'hes' ? 'critical' : st.fluid > 2600 ? 'severe' : 'moderate';
        } else if (s === 'c') { add(st, { sbp: st.fluid > 2500 ? 0 : 6, dbp: st.fluid > 2500 ? 0 : 3, cvp: 3, spo2: st.fluid > 2500 ? -3 : 0 }); msg = 'Fluid: ' + now(st) + (st.fluid > 2500 ? '. SpO₂ falling, crackles: too much for weak respiratory muscles.' : '.'); sev = st.fluid > 2500 ? 'severe' : 'moderate'; }
        else { add(st, { sbp: 6, dbp: 4, cvp: 2 }); msg = 'Fluid: ' + now(st) + '.'; sev = 'moderate'; }
      } else if (id === 'bolus') {
        st.fluid += 1000;
        if (s === 'b') { add(st, { sbp: 10, dbp: 6, cvp: 2, hr: -8 }); msg = '1 L crystalloid wide open: ' + now(st) + '.'; sev = MAPst(st) >= 65 ? 'normal' : 'moderate'; }
        else if (s === 'c') { var big = st.fluid > 2500; add(st, { sbp: big ? 0 : 6, dbp: big ? 0 : 3, cvp: big ? 3 : 2, spo2: big ? -3 : 0 }); msg = '1 L crystalloid: ' + now(st) + ', CVP ' + Math.round(st.cvp) + (big ? '. Crackles + SpO₂ falling: stop fluids, use a pressor.' : '.'); sev = big ? 'severe' : 'moderate'; }
        else { add(st, { sbp: 4, dbp: 2, cvp: 2, ci: 0.1 }); msg = '1 L crystalloid: ' + now(st) + '.'; sev = 'moderate'; }
      } else if (id === 'plr') {
        msg = st.fluid >= 2000 ? 'Leg raise: SV +3%: <b>not fluid responsive</b>.' : 'Leg raise: SV +17%: <b>fluid responsive</b>.'; sev = 'info';
      } else if (id === 'ne') {
        st.ne = true;
        if (s === 'a') { setv(st, { sbp: 96, dbp: 52, hr: 118 }); st.neDose = 0.3; msg = 'Norepinephrine titrated (arterial line placed): ' + now(st) + ' on 0.3 mcg/kg/min.'; }
        else if (s === 'b') { add(st, { sbp: 10, dbp: 8 }); msg = 'Norepinephrine: ' + now(st) + '; the wheeze and swelling are unchanged.'; sev = 'moderate'; }
        else { add(st, { sbp: 16, dbp: 10, hr: 6 }); msg = 'Norepinephrine: ' + now(st) + '.'; }
        sev = MAPst(st) >= 65 ? 'normal' : 'moderate';
      } else if (id === 'vaso') {
        st.vaso = true;
        if (s === 'a' && st.ne) { setv(st, { sbp: 104, dbp: 58, hr: 108 }); st.neDose = 0.18; msg = 'Vasopressin 0.03 units/min: ' + now(st) + '; norepinephrine weaned to 0.18.'; sev = 'normal'; }
        else { add(st, { sbp: 8, dbp: 6 }); msg = 'Vasopressin: ' + now(st) + (s === 'c' ? '; HR unchanged (no β effect).' : '.'); sev = 'moderate'; }
      } else if (id === 'phe') {
        st.phe = true; add(st, { sbp: 12, dbp: 8, hr: s === 'c' ? -10 : -6, ci: -0.3 }); msg = 'Phenylephrine: ' + now(st) + ' (reflex slowing).'; sev = s === 'c' ? 'critical' : 'severe';
      } else if (id === 'dobu') {
        add(st, { hr: 10, sbp: -4, dbp: -6, ci: 0.4 }); msg = 'Dobutamine: ' + now(st) + ', CI ' + st.ci.toFixed(1) + '.'; sev = 'severe';
      } else if (id === 'hc') {
        st.hc = true; if (s === 'a') { add(st, { sbp: 4, dbp: 2 }); st.neDose = 0.1; msg = 'Hydrocortisone 50 mg IV q6h: ' + now(st) + '; norepinephrine 0.1. Glucose 196: insulin per protocol.'; sev = 'normal'; } else { msg = 'Hydrocortisone given: no immediate effect.'; }
      } else if (id === 'source') {
        st.src = true; msg = s === 'a' ? 'CT: RLL pneumonia + loculated empyema → chest tube: 450 mL of pus. <b>Source controlled.</b>' : 'No source to drain.'; sev = s === 'a' ? 'normal' : 'severe';
      } else if (id === 'stop') {
        st.stopped = true; st.infusing = false; msg = 'Infusion stopped; IV kept open with saline on new tubing.'; sev = 'normal';
      } else if (id === 'epiim') {
        st.epi += 1;
        if (s === 'b') {
          if (st.epi === 1) { add(st, { sbp: 14, dbp: 10, hr: 4, spo2: 3, lip: -0.3, hives: -0.2 }); }
          else if (st.epi === 2) { add(st, { sbp: 16, dbp: 10, spo2: 4, lip: -0.35, hives: -0.3 }); st.hr = Math.min(st.hr, 106); }
          else { add(st, { sbp: 6, dbp: 3, hr: 10 }); }
          msg = 'Epinephrine 0.5 mg IM, anterolateral thigh (dose ' + st.epi + '): ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%.'; sev = MAPst(st) >= 65 ? 'normal' : 'moderate';
        } else { add(st, { hr: 14, sbp: 8, dbp: 4 }); msg = 'IM epinephrine: HR ' + Math.round(st.hr) + '. Not indicated here.'; sev = 'severe'; }
      } else if (id === 'epiiv') {
        st.epiiv = true; setv(st, { sbp: 198, dbp: 110, hr: 168 }); msg = '1 mg IV push: <b>BP 198/110, HR 168, runs of VT</b>, chest pain. Arrest dose in a patient with a pulse.'; sev = 'critical';
      } else if (id === 'legs') {
        st.legs = true; add(st, { sbp: 6, dbp: 3, hr: s === 'b' ? -4 : 0 }); msg = 'Flat, legs raised: ' + now(st) + '.'; sev = 'normal';
      } else if (id === 'situp') {
        st.situp = true; if (s === 'b') { add(st, { sbp: -22, dbp: -14, hr: 10 }); msg = 'Sat upright: <b>' + now(st) + '</b>, grey, near-syncope. Lie him back down with legs up.'; sev = 'critical'; }
        else if (s === 'c') { add(st, { sbp: -14, dbp: -8 }); msg = 'Sat up (spine not cleared): ' + now(st) + ' (orthostatic drop).'; sev = 'critical'; }
        else { msg = 'Head of bed 30°.'; }
      } else if (id === 'h1h2') {
        st.h1 = true; if (!st.epi) st.h1First = true; add(st, { hives: -0.4 }); msg = 'Diphenhydramine + famotidine: itch and hives ease; ' + now(st) + (st.wheeze ? ', still wheezing.' : '.'); sev = st.epi ? 'normal' : 'severe';
      } else if (id === 'albuterol') {
        st.alb = true; if (s === 'b') { st.wheeze = false; add(st, { spo2: 2 }); } msg = 'Albuterol: ' + (s === 'b' ? 'wheeze clears; SpO₂ ' + Math.round(st.spo2) + '%.' : 'no bronchospasm to treat.'); sev = s === 'b' ? 'normal' : 'info';
      } else if (id === 'steroid') {
        st.ster = true; msg = 'Methylprednisolone 125 mg IV: works over hours; no immediate change.';
      } else if (id === 'glucagon') {
        add(st, { hr: 6 }); msg = 'Glucagon: nausea, HR ' + Math.round(st.hr) + '. Not on a β-blocker.'; sev = 'severe';
      } else if (id === 'observe') {
        st.obs = true; msg = 'Observation ordered (biphasic risk), tryptase drawn, allergy documented and banded, reaction reported, autoinjector teaching.'; sev = 'normal';
      } else if (id === 'spine') {
        st.spine = true; msg = 'Collar on, log-roll, flat; vital capacity 1.4 L (≈ 20 mL/kg): trend every 4 h.'; sev = 'normal';
      } else if (id === 'fast') {
        st.fast = true; msg = s === 'c' ? 'FAST negative, pelvis stable, Hgb 13.8: <b>no hemorrhage</b>.' : 'Not a trauma patient.'; sev = s === 'c' ? 'normal' : 'info';
      } else if (id === 'mps') {
        msg = 'High-dose methylprednisolone given: no proven benefit; ↑ infections and GI bleeding.'; sev = 'severe';
      } else if (id === 'atropine') {
        if (st.hr >= 60) { add(st, { hr: 15 }); msg = 'Atropine: HR ' + Math.round(st.hr) + ' (tachycardia).'; sev = 'severe'; }
        else { add(st, { hr: 22, sbp: 4, dbp: 2 }); msg = 'Atropine 1 mg: ' + now(st) + '.'; sev = 'normal'; }
      } else if (id === 'titrate') {
        st.goal = true; if (s === 'c') setv(st, { sbp: 124, dbp: 70 }); else setv(st, { sbp: 112, dbp: 62 }); msg = 'Pressor titrated to goal: ' + now(st) + '.'; sev = 'normal';
      } else if (id === 'warm') {
        st.warmed = true; st.temp = s === 'c' ? 36.6 : st.temp; msg = 'Warming: T ' + st.temp.toFixed(1) + ' °C.'; sev = 'normal';
      } else if (id === 'foley') {
        st.foley = true; msg = s === 'c' ? 'Bladder scan 820 mL → Foley: 800 mL drained.' : 'Foley placed: hourly output.'; sev = 'normal';
      } else if (id === 'furo') {
        st.furo = true; add(st, { sbp: -10, dbp: -6, cvp: -2 }); msg = 'Furosemide: ' + now(st) + '. Preload fell.'; sev = 'critical';
      }
      // scenario A: once antibiotics, fluid and source are in, the fever and flush settle
      if (s === 'a' && st.abx && st.src) { st.temp = Math.max(37.6, st.temp - 0.6); st.flush = 0.25; st.crt = Math.min(st.crt, 2); add(st, { rr: -2, spo2: 1 }); }
      if (s === 'a' && st.abx && st.lrDone && st.ne) st.crt = Math.min(st.crt, 2.5);
      tick(st); settle(st);
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var m = MAPst(st), s = st.scn;
      var cold = s === 'a' ? false : m < 60 && s === 'b';
      var vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.rr, temp: st.temp, pleth: m < 60 ? 0.45 : 0.85, rhythm: 'sinus', rhythmLabel: st.hr < 60 ? 'Sinus brady' : '', lead: 'II', st: 0,
        uo: st.uo, cr: st.crt, lact: st.lact, cvp: st.cvp, ci: st.ci, svr: Math.round(st.svr + (st.ne ? 260 : 0) + (st.vaso ? 140 : 0) + (st.goal ? 120 : 0) + (st.phe ? 200 : 0) + (s === 'b' ? st.epi * 150 : 0)), scvo2: st.scvo2 };
      var p = { pallor: cold ? 0.4 : 0, mottle: 0, sweat: s === 'c' ? 0 : 0.3, cyan: st.spo2 < 88 ? 0.4 : 0, mental: st.mental, neck: -0.3, crackles: s === 'a' ? (st.fluid > 2600 ? 0.6 : 0.3) : 0, edema: 0,
        urine: Math.min(0.9, 0.12 + st.uo / 200), conc: st.uo > 35 ? 0.3 : 0.7, rr: st.rr, flush: st.flush, hives: st.hives, lipEdema: st.lip };
      var alerts = [];
      if (s === 'c') { if (m < 85) alerts.push({ sev: m < 65 ? 'critical' : 'severe', text: 'MAP ' + m + ': below the SCI protocol goal (commonly 85–90).' }); }
      else if (m < 65) alerts.push({ sev: 'critical', text: 'MAP ' + m + ' &lt; 65: ' + (s === 'b' ? '<b>epinephrine IM</b>, flat with legs up, fluids.' : 'fluids if responsive + <b>norepinephrine</b>.') });
      if (s === 'a' && !st.abx && st.t >= 45) alerts.push({ sev: 'severe', text: st.t + ' min since time zero and no antibiotics: give them within 1 h.' });
      if (s === 'a' && st.abx && st.abxT > 60) alerts.push({ sev: 'severe', text: 'Antibiotics started after 1 h (' + st.abxT + ' min).' });
      if (s === 'a' && st.hes) alerts.push({ sev: 'critical', text: 'Starch given: kidney injury risk. Stop; use crystalloid.' });
      if (s === 'a' && st.fluid > 2600) alerts.push({ sev: 'severe', text: 'Over 2.6 L with more crackles: reassess before more fluid (PLR).' });
      if (s === 'b' && st.infusing) alerts.push({ sev: 'critical', text: 'The antibiotic is still running: <b>stop the infusion</b>.' });
      if (s === 'b' && st.lip > 0.5) alerts.push({ sev: 'critical', text: 'Angioedema + hoarse voice: <b>airway at risk</b>. Epinephrine, airway team.' });
      if (s === 'b' && st.h1First) alerts.push({ sev: 'severe', text: 'Antihistamine given before epinephrine: it doesn\'t treat airway or shock.' });
      if (st.epiiv) alerts.push({ sev: 'critical', text: 'IV push of the arrest dose: severe hypertension and VT. Treat arrhythmias; notify.' });
      if (st.situp && s === 'b') alerts.push({ sev: 'critical', text: 'Upright posture in anaphylaxis: risk of "empty ventricle" arrest. Lie flat, legs up.' });
      if (s === 'c' && st.hr < 50) alerts.push({ sev: 'severe', text: 'HR ' + Math.round(st.hr) + ': bradycardia (unopposed vagus). Atropine ready; pacing if refractory.' });
      if (s === 'c' && st.phe && st.hr < 60) alerts.push({ sev: 'critical', text: 'Pure α in a bradycardic cord injury: reflex bradycardia. Switch to norepinephrine.' });
      if (s === 'c' && st.temp < 36) alerts.push({ sev: 'moderate', text: 'T ' + st.temp.toFixed(1) + ' °C: poikilothermia. Warm the room and fluids.' });
      if (st.spo2 < 90) alerts.push({ sev: 'critical', text: 'SpO₂ ' + Math.round(st.spo2) + '%: O₂, assess the airway.' });
      if (st.furo) alerts.push({ sev: 'critical', text: 'Diuretic in distributive shock: preload ↓. Notify.' });
      if (!alerts.length && m >= 65) alerts.push({ sev: 'normal', text: 'Perfusion improving. Keep reassessing: MAP, CRT, lactate, urine.' });
      return {
        vitals: vt, patient: p, alerts: alerts,
        labs: [
          { label: 'Lactate', value: st.lact.toFixed(1), dir: 'high', sev: st.lact >= 4 ? 'critical' : st.lact >= 2 ? 'severe' : 'normal' },
          { label: 'SVR', value: vt.svr + '', dir: 'low', sev: vt.svr < 600 ? 'critical' : vt.svr < 800 ? 'severe' : 'normal' },
          s === 'a' ? { label: 'Antibiotics', value: st.abxT == null ? 'not yet' : st.abxT + ' min', sev: st.abxT == null ? (st.t >= 45 ? 'severe' : 'moderate') : st.abxT <= 60 ? 'normal' : 'severe' }
            : s === 'b' ? { label: 'IM epi doses', value: st.epi + '', sev: st.epi ? 'normal' : 'critical' }
              : { label: 'Temp', value: st.temp.toFixed(1) + ' °C', sev: st.temp < 36 ? 'moderate' : 'normal' }
        ],
        totals: [{ label: 'elapsed', value: st.t + ' min' }, { label: 'fluid', value: st.fluid + ' mL' }, { label: s === 'a' ? 'norepinephrine' : s === 'b' ? 'trigger' : 'pressor', value: s === 'a' ? (st.ne ? (st.neDose || 0.1).toFixed(2) + ' mcg/kg/min' : 'off') : s === 'b' ? (st.infusing ? 'running' : 'stopped') : (st.ne ? 'NE' + (st.goal ? ' at goal' : '') : 'none') }]
      };
    },
    checks: [
      { label: 'MAP at goal', hint: function (vv, st) { return st.scn === 'c' ? 'SCI: per protocol, commonly 85–90' : '≥ 65 mmHg'; }, test: function (vv, st) { return kit().map(vv) >= (st.scn === 'c' ? 85 : 65); } },
      { label: 'Cause treated', hint: function (vv, st) { return st.scn === 'a' ? 'Antibiotics ≤ 1 h + source control' : st.scn === 'b' ? 'Stop the trigger + IM epinephrine' : 'Hemorrhage ruled out'; },
        test: function (vv, st) { return st.scn === 'a' ? (st.abx && st.src) : st.scn === 'b' ? (st.stopped && !st.infusing && st.epi > 0) : st.fast; } },
      { label: 'Antibiotics within 1 h', hint: 'Septic shock: after cultures', test: function (vv, st) { return st.scn !== 'a' ? null : st.abxT == null ? (st.t > 60 ? false : null) : st.abxT <= 60; } },
      { label: 'SpO₂ ≥ 92%', hint: 'O₂; airway', test: function (vv) { return vv.spo2 >= 92; } },
      { label: 'HR 60–110', hint: function (vv, st) { return st.scn === 'c' ? 'Atropine / pacing for bradycardia' : 'Treat the cause'; }, test: function (vv) { return vv.hr >= 60 && vv.hr <= 110; } },
      { label: 'Lactate clearing', hint: function (vv, st) { return st.labs ? 'Lactate ' + st.lact.toFixed(1) : 'Draw a lactate to trend'; }, test: function (vv, st) { return st.labs ? st.lact <= st.lact0 * 0.9 || st.lact < 2 : null; } },
      { label: 'No harmful move', hint: 'No starch, no IV epi push, no sitting up in anaphylaxis, no pure α when bradycardic', test: function (vv, st) { return (st.hes || st.epiiv || (st.situp && st.scn !== 'a') || (st.phe && st.scn === 'c') || st.furo) ? false : null; } }
    ]
  };

  /* ---------- 11) quiz ---------- */
  D.quiz = [
    { tag: 'Sepsis-3', plan: [TP.sepsis, TP.shock, TP.early],
      q: 'A patient with pneumonia remains hypotensive after adequate fluid resuscitation. Which findings meet the Sepsis-3 definition of SEPTIC SHOCK?',
      options: ['A vasopressor is required to keep MAP ≥ 65 mmHg and the serum lactate is > 2 mmol/L', 'Temperature > 38 °C, HR > 90, RR > 20 and WBC > 12,000/mm³', 'SBP ≤ 100 mmHg, RR ≥ 22 and altered mentation', 'Lactate ≥ 4 mmol/L with a MAP of 70 mmHg'], answer: 0,
      why: 'Sepsis-3: septic shock = sepsis + vasopressor needed for MAP ≥ 65 + lactate > 2 mmol/L despite adequate fluids. B is the old SIRS criteria; C is qSOFA (a bedside risk prompt, not a definition); D is hypoperfusion without hypotension.' },
    { tag: 'Hour-1 bundle', plan: [TP.sepsis, TP.early, TP.emerg],
      q: 'A confused patient with a urinary infection has BP 84/46 and lactate 4.2 mmol/L. Two IVs are in place. Which action should the nurse take FIRST?',
      options: ['Draw two sets of blood cultures, then give the ordered broad-spectrum antibiotics', 'Give the antibiotics now and draw blood cultures after the first dose is finished', 'Wait for the urinalysis and culture results before starting antibiotics', 'Insert a central line before starting any fluids or antibiotics'], answer: 0,
      why: 'Cultures take minutes and should be drawn before antibiotics when they don\'t cause a substantial delay; antibiotics follow within 1 hour. Waiting for results or a central line delays life-saving therapy (fluids and even norepinephrine can start peripherally).' },
    { tag: '30 mL/kg', plan: [TP.sepsis, TP.fluid],
      q: 'A 70-kg patient has sepsis-induced hypotension. Per the Surviving Sepsis Campaign 2021, which initial fluid order is MOST appropriate?',
      options: ['Lactated Ringer\'s 2,100 mL within the first 3 hours, given in boluses with reassessment', '0.9% sodium chloride 1,000 mL over 8 hours', 'Hydroxyethyl starch 500 mL rapidly', '5% dextrose in water 2,000 mL over 3 hours'], answer: 0,
      why: '30 mL/kg × 70 kg = 2,100 mL of crystalloid within 3 h, with balanced crystalloids (LR, Plasma-Lyte) suggested over saline and reassessment after each bolus. Starches are harmful; D5W does not stay in the vessels.' },
    { tag: 'First-line pressor', plan: [TP.shock, TP.meds, TP.hemo],
      q: 'After 30 mL/kg of crystalloid, a patient in septic shock has a MAP of 58 mmHg and is no longer fluid responsive. Which vasopressor should the nurse anticipate FIRST?',
      options: ['Norepinephrine titrated to MAP ≥ 65 mmHg', 'Dopamine 5 mcg/kg/min, titrated up', 'Phenylephrine titrated to MAP ≥ 65 mmHg', 'Dobutamine 5 mcg/kg/min to raise cardiac output'], answer: 0,
      why: 'Norepinephrine is first-line in septic shock (α₁ + some β₁). SSC 2021 suggests against dopamine (arrhythmias); phenylephrine is pure α and reduces output; dobutamine is an inotrope, not a vasopressor.' },
    { tag: 'Vasopressin', plan: [TP.shock, TP.meds],
      q: 'A septic patient requires norepinephrine 0.35 mcg/kg/min to keep MAP at 65 mmHg. Which order should the nurse anticipate NEXT?',
      options: ['Add vasopressin 0.03 units/min', 'Increase norepinephrine until MAP is 85 mmHg', 'Replace norepinephrine with dopamine', 'Add nitroglycerin to improve microcirculation'], answer: 0,
      why: 'SSC 2021 suggests adding vasopressin (0.03 units/min) rather than escalating norepinephrine, typically at 0.25–0.5 mcg/kg/min. It acts on V₁ receptors (works in acidosis) and spares catecholamines. The usual MAP target is 65.' },
    { tag: 'Hydrocortisone', plan: [TP.shock, TP.meds, TP.adrenal],
      q: 'A patient has been on norepinephrine 0.3 mcg/kg/min plus vasopressin for 5 hours. Which additional therapy does the Surviving Sepsis Campaign suggest?',
      options: ['Hydrocortisone 200 mg/day IV', 'Methylprednisolone 30 mg/kg IV bolus', 'Fludrocortisone alone by mouth', 'No steroid: steroids are contraindicated in sepsis'], answer: 0,
      why: 'For septic shock with an ongoing vasopressor requirement (e.g., NE or epinephrine ≥ 0.25 mcg/kg/min for ≥ 4 h), SSC 2021 suggests IV hydrocortisone 200 mg/day (50 mg every 6 h or an infusion). Watch glucose.' },
    { tag: 'Fluid responsiveness', plan: [TP.fluid, TP.mHemo, TP.resp],
      q: 'During a passive leg raise, a septic patient\'s stroke volume rises from 50 to 58 mL. How should the nurse interpret this?',
      options: ['The patient is fluid responsive: a fluid bolus is likely to raise cardiac output', 'The patient is not fluid responsive: start a diuretic', 'The test is invalid unless the CVP is above 12 mmHg', 'The patient has cardiogenic shock'], answer: 0,
      why: 'SV rose 16% (≥ 10%) with the "auto-bolus" of the leg raise: the heart is preload responsive. SSC 2021 prefers dynamic measures (PLR, SV or pulse-pressure variation) over static ones like the CVP.' },
    { type: 'monitor', tag: 'Warm septic shock', plan: [TP.hemo, TP.mHemo, TP.sepsis],
      vitals: { hr: 124, sbp: 86, dbp: 40, spo2: 93, rr: 28, temp: 39.4, cvp: 4, ci: 4.8, svr: 430, scvo2: 84 }, extras: ['temp', 'cvp', 'ci', 'svr', 'scvo2'],
      q: 'A febrile patient has warm, flushed skin and these values. Which type of shock do they MOST suggest?',
      options: ['Early (warm) septic shock', 'Hypovolemic shock from insensible losses', 'Cardiogenic shock from septic cardiomyopathy', 'Neurogenic shock'], answer: 0,
      why: 'Low SVR + high cardiac index + high ScvO₂ (cells can\'t extract or use O₂) + fever = hyperdynamic septic shock. Hypovolemic and cardiogenic shock have a high SVR and low CI; neurogenic shock has bradycardia.' },
    { tag: 'Anaphylaxis: first', plan: [TP.shock, TP.emerg, TP.meds],
      q: 'Five minutes into an IV antibiotic, a patient develops hives, wheezing, a hoarse voice and BP 76/40. The nurse stops the infusion. What is the PRIORITY next action?',
      options: ['Epinephrine 0.5 mg IM (1 mg/mL), anterolateral thigh', 'Diphenhydramine 50 mg IV push, then reassess the airway', 'Methylprednisolone 125 mg IV to stop the reaction', 'Epinephrine 1 mg (1 mg/mL) IV push'], answer: 0,
      why: 'IM epinephrine 0.01 mg/kg (max 0.5 mg in adults) into the vastus lateralis is first-line and should not be delayed. Antihistamines and steroids are adjuncts. 1 mg IV push of 1 mg/mL is the cardiac-arrest dose and can cause severe hypertension and ventricular arrhythmias.' },
    { tag: 'Position', plan: [TP.shock, TP.emerg],
      q: 'A patient in anaphylactic shock who has received IM epinephrine says he feels faint and asks to sit up. BP is 80/44. What should the nurse do?',
      options: ['Keep him supine with the legs elevated', 'Help him sit upright to ease his breathing', 'Help him stand to use the bathroom', 'Place him in high Fowler position'], answer: 0,
      why: 'Sudden upright posture during anaphylactic shock can empty the ventricles and cause cardiac arrest. Keep the patient flat with legs raised (semi-reclined only if breathing is worse lying down; side-lying if vomiting).' },
    { tag: 'β-blocker', plan: [TP.meds, TP.shock],
      q: 'A patient taking metoprolol remains hypotensive after three doses of IM epinephrine and 2 L of crystalloid for anaphylaxis. Which drug should the nurse anticipate?',
      options: ['Glucagon IV', 'Propranolol IV', 'Additional diphenhydramine', 'Naloxone IV'], answer: 0,
      why: 'β-blockers blunt the response to epinephrine. Glucagon raises cAMP independent of β receptors (1–5 mg IV over 5 min, then an infusion). Protect the airway: it often causes vomiting.' },
    { tag: 'Biphasic', plan: [TP.shock, TP.resp],
      q: 'A patient recovered fully from anaphylaxis after two doses of IM epinephrine. Which teaching or plan is MOST important?',
      options: ['Extended observation: symptoms can recur hours later', 'Discharge as soon as the hives fade, since steroids prevent any recurrence', 'Antihistamines alone for any recurrence at home', 'No follow-up is needed after a first episode'], answer: 0,
      why: 'Biphasic reactions occur in about 5% (usually within 12 h); risk is higher after severe reactions or more than one epinephrine dose, so observe longer. Steroids have not been shown to prevent them. Teach the autoinjector, document the allergy and refer to allergy.' },
    { tag: 'Neurogenic signs', plan: [TP.neuro, TP.sci, TP.hemo],
      q: 'Two hours after a C6 spinal cord injury, which set of findings is MOST consistent with neurogenic shock?',
      options: ['BP 78/42, HR 48, warm and dry skin', 'BP 78/42, HR 132, cool and clammy skin', 'BP 196/110, HR 50, flushing above the injury', 'BP 78/42, HR 128, hives and wheezing'], answer: 0,
      why: 'Lost sympathetic tone (injury at T6 or above) causes vasodilation with unopposed vagal tone: hypotension, BRADYCARDIA, warm dry skin. B suggests hemorrhage; C is autonomic dysreflexia (a later complication); D is anaphylaxis.' },
    { tag: 'Neurogenic care', plan: [TP.neuro, TP.sci, TP.meds, TP.pace],
      q: 'A patient with a new C5 injury has BP 82/44 and HR 44 after 1 L of crystalloid. A FAST exam is negative. Which treatment plan is MOST appropriate?',
      options: ['Norepinephrine titrated to the protocol MAP goal (commonly 85–90 mmHg) and atropine for symptomatic bradycardia', 'Phenylephrine as the only agent and repeat 1 L boluses until the HR rises', 'High-dose methylprednisolone and fluid restriction to protect the cord', 'Dobutamine and furosemide to unload the heart and lungs'], answer: 0,
      why: 'Bleeding has been ruled out: give a vasopressor with α and β₁ activity (norepinephrine) and treat bradycardia with atropine (pacing if refractory). Guidelines target a MAP of about 85–90 mmHg for up to 7 days (AANS/CNS 2013; per local protocol). Pure α agents can worsen the bradycardia; high-dose steroids are not recommended.' },
    { type: 'sata', tag: 'Autonomic dysreflexia', plan: [TP.sci, TP.emerg],
      q: 'A patient with a T4 spinal cord injury from 6 months ago suddenly has a pounding headache, BP 198/104, HR 52 and flushing above the injury. Which actions are appropriate? Select all that apply.',
      options: ['Sit the patient upright and lower the legs', 'Check the urinary catheter for kinks and the bladder for distension', 'Loosen tight clothing and check for a pressure source on the skin', 'Lay the patient flat with the legs raised', 'Give an antihypertensive per order if SBP stays ≥ 150 mmHg after removing the trigger'], answer: [0, 1, 2, 4],
      why: 'Autonomic dysreflexia (injury at T6 or above): sit up to pool blood in the legs, loosen clothing, find and remove the trigger (bladder first, then bowel, skin), then a fast-acting antihypertensive if SBP stays ≥ 150. Lying flat with legs up raises the BP further.' }
  ];

  /* ---------- 12) references ---------- */
  D.refs = {
    list: [
      'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143.',
      'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-810.',
      'Levy MM, Evans LE, Rhodes A. The Surviving Sepsis Campaign bundle: 2018 update. Crit Care Med. 2018;46(6):997-1000.',
      'Hernández G, Ospina-Tascón GA, Damiani LP, et al. Effect of a resuscitation strategy targeting peripheral perfusion status vs serum lactate levels on 28-day mortality among patients with septic shock: the ANDROMEDA-SHOCK randomized clinical trial. JAMA. 2019;321(7):654-664.',
      'Russell JA, Walley KR, Singer J, et al. Vasopressin versus norepinephrine infusion in patients with septic shock. N Engl J Med. 2008;358(9):877-887.',
      'Venkatesh B, Finfer S, Cohen J, et al. Adjunctive glucocorticoid therapy in patients with septic shock. N Engl J Med. 2018;378(9):797-808.',
      'Golden DBK, Wang J, Waserman S, et al. Anaphylaxis: a 2023 practice parameter update. Ann Allergy Asthma Immunol. 2024;132(2):124-176.',
      'Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472.',
      'Walters BC, Hadley MN, Hurlbert RJ, et al. Guidelines for the management of acute cervical spine and spinal cord injuries: 2013 update. Neurosurgery. 2013;60(suppl 1):82-91.',
      'Kwon BK, Tetreault LA, Martin AR, et al. A clinical practice guideline for the management of patients with acute spinal cord injury: recommendations on hemodynamic management. Global Spine J. 2024;14(3 suppl):187S-211S.',
      'Consortium for Spinal Cord Medicine. Evaluation and Management of Autonomic Dysreflexia and Other Autonomic Dysfunctions: Preventing the Highest Immediate Threats to Life Following Spinal Cord Injury. Washington, DC: Paralyzed Veterans of America; 2020.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Sepsis definitions follow Sepsis-3; the bundle, fluids, vasopressors, corticosteroids and source control follow the Surviving Sepsis Campaign 2021. Anaphylaxis management follows the 2023 AAAAI/ACAAI practice parameter update and WAO 2020 guidance. Neurogenic shock MAP goals follow the AANS/CNS 2013 guideline (MAP 85–90 mmHg for 7 days) and the 2024 AO Spine/Praxis guideline (suggests MAP of at least 75–80 and no higher than 90–95 for 3–7 days): follow your protocol. Doses are typical adult teaching values. Hemodynamic numbers are fictional teaching values: SVR = (MAP − CVP) × 80 ÷ CO, with CO = CI × BSA and BSA 2.0 m². Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses and settings are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
