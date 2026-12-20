/*
 * Obstructive shock — page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js,
 * assets/cardio/cardio.js (incl. its add-on blocks "part 2" (calc, iabp) and "part 3" (pulsus, trend, site, spot, vis 'obst'))
 * and assets/lesson/lesson.js (redflags)). Fields marked "html" there may contain simple inline HTML.
 * Clinical source of truth: 2015 ESC guidelines on pericardial diseases (Adler 2015), 2019 ESC acute PE guidelines
 * (Konstantinides 2019/2020), AHA scientific statement on interventional therapies for acute PE (Giri 2019), AHA scientific
 * statement on massive and submassive PE (Jaff 2011), ATLS 11th ed (2025) and 10th ed (2018), AACN Core Curriculum (Hartjes 2023) and AACN
 * Procedure Manual (Johnson 2023). Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam
 * Handbook (Direct Care), Nov 2026, Adult CCRN Test Plan. Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }
  var BSA = 2.0;

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Shock states', href: 'index.html' },
    links: [{ label: 'Multisystem', href: '../../index.html#multisystem', icon: 'grid' }, { label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: '../../index.html#multisystem' }, { label: '17. Shock states', href: 'index.html' }, { label: 'Obstructive' }],
    end: 'Done with obstructive shock?',
    next: { label: 'Distributive shock', href: 'distributive.html' },
    endLinks: [{ label: 'Related: Cardiac trauma (stab wounds, the cardiac box)', href: '../cardiovascular/cardiac-trauma.html', icon: 'heart' }, { label: 'Related: Vascular disorders (DVT, the source of most PEs)', href: '../cardiovascular/vascular-disorders.html', icon: 'vessel' }, { label: 'Go deeper: Acute pulmonary embolism lesson (Wells, D-dimer, risk classes, anticoagulation)', href: '../pulmonary/pulmonary-embolus.html', icon: 'clot' }, { label: 'Related: ARDS (high-pressure alarms, lung-protective ventilation)', href: '../pulmonary/ards.html', icon: 'lungs' },
      { label: 'Related: Pleural space abnormalities (pneumothorax types, chest tube care, air leaks)', href: '../pulmonary/pleural-space-abnormalities.html', icon: 'lungs' },
      { label: 'Related: Lung assessment (absent breath sounds, hyperresonance)', href: '../pulmonary/lung-assessment.html', icon: 'steth' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Obstructive Shock',
    lead: 'The pump and the tank are fine: the PIPE is blocked. Low output despite enough volume, with high CVP. Find it, relieve it, fast.',
    eyebrow: 'CCRN test plan · Multisystem 17 · Cardiovascular 5 · Respiratory 2 + 8',
    format: { type: 'full', min: 60 },
    hero: ['#2b1055', '#4a1d8f', '#7048e8'],
    chips: [
      { label: 'CVP', dir: 'up', nl: '2–6' }, { label: 'CO / CI', dir: 'down', nl: '2.5–4' }, { label: 'SVR', dir: 'up', nl: '800–1200' },
      { label: 'PAWP', dir: 'var', nl: '8–12' }, { label: 'SvO₂', dir: 'down', nl: '60–75%' }, 'Lungs usually clear'
    ],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: inside obstructive shock', sub: 'About 2½ minutes, narrated: three ways to block the pipe, and how to unblock each.', components: ['journey'] },
      { id: 'causes', nav: 'Causes', title: 'Causes: three ways to block the pipe', sub: 'Pick a cause. "Compare all" puts them side by side.', components: ['classify', 'causes'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside: which obstruction?', sub: 'Pick a cause. Tap the numbered chips to assess. Watch the ART wave, the ECG and the trachea.', components: ['bedside'] },
      { id: 'inside', nav: 'Inside the body', title: 'Inside the body: blocked flow', sub: 'Step through what happens when blood can\'t get into, or out of, the heart.', components: ['body'] },
      { id: 'tamponade', nav: 'Tamponade', title: 'Cardiac tamponade', sub: 'Grow the effusion. Measure pulsus paradoxus with the cuff. Then read a post-op chest tube.', components: ['pulsus', 'trend'],
        links: [{ label: 'Go deeper: Cardiac tamponade lesson (Cardiovascular 5) →', href: '../cardiovascular/cardiac-tamponade.html', ghost: true }] },
      { id: 'ptx', nav: 'Tension PTX', title: 'Tension pneumothorax + chest tubes', sub: 'A clinical diagnosis: decompress, don\'t wait for the x-ray. Find the needle sites, then troubleshoot the chest tube.', components: ['site', 'redflags'] },
      { id: 'pe', nav: 'Massive PE', title: 'Massive (high-risk) pulmonary embolism', sub: 'Classify the risk, screen for lysis, pick the reperfusion.', components: ['devices', 'contra', 'repair'] },
      { id: 'compare', nav: 'Spot it', title: 'Spot the obstruction', sub: 'Read the clues, name the block. Then compare the numbers with the other shocks.', components: ['spot', 'profiles'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: relieve the obstruction', sub: 'Step through care. Flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Obstructive shock simulator', sub: 'Three patients: post-op tamponade, a ventilated tension pneumothorax, a massive PE.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-obstructive.html?embed=1',
    href: 'journey-obstructive.html',
    title: '3D animation: inside obstructive shock',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    shock: 'Shock states (e.g., distributive, obstructive)',
    mods: 'Multi-organ dysfunction syndrome (MODS)',
    tamp: 'Cardiac tamponade',
    csurg: 'Cardiac surgery',
    ctrauma: 'Cardiac trauma',
    pe: 'Acute pulmonary embolus',
    pleural: 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)',
    vent: 'Mechanical ventilation complications',
    ttrauma: 'Thoracic and airway trauma (e.g., fractured rib, lung contusion, tracheal perforation)',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    alarm: 'Manage device alarms based on change in patient condition',
    resp: 'Evaluate patient’s response to interventions',
    mPeri: 'pericardiocentesis',
    mCt: 'chest tubes',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    mVent: 'mechanical ventilation',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    mPeri2: 'pre- and post-operative care',
    mBleed: 'bleeding and clotting disorders',
    collab: 'Collaboration'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Multisystem', icon: 'grid', items: ['17. ' + TP.shock, '12. ' + TP.mods] },
      { label: 'Cardiovascular', icon: 'heart', items: ['5. ' + TP.tamp, '4. ' + TP.csurg, '6. ' + TP.ctrauma] },
      { label: 'Respiratory', icon: 'lungs', items: ['2. ' + TP.pe, '8. ' + TP.pleural, '7. ' + TP.vent, '12. ' + TP.ttrauma] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.early, TP.emerg, TP.alarm, TP.resp] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mPeri, TP.mCt, TP.mHemo, TP.mVent, TP.meds, TP.mPeri2, TP.mBleed] },
      { label: 'Professional caring', icon: 'star', items: ['D. ' + TP.collab] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Multisystem is 16% of the exam; Cardiovascular 13%; Respiratory 12%.'
  };

  /* ---------- 1) causes: the three classic obstructions (classify) + the full list (causes) ---------- */
  D.classify = {
    label: 'Obstructive shock causes',
    lungs3d: true,   // one interactive 3D lungs view (assets/cardio/lungs3d.js) in place of the flat pictures, when WebGL works; l3d per item
    lungs3dLabel: 'Rotatable 3D chest: lungs, airways, pulmonary arteries, heart and chest wall, showing the selected obstruction (tamponade fluid, a collapsed lung with mediastinal shift and the needle and chest tube sites, or a saddle pulmonary embolism)',
    sets: [{ id: 'three', label: 'The big three', compareLabel: 'Compare all',
      rows: [{ key: 'block', label: 'What blocks flow' }, { key: 'look', label: 'Looks like' }, { key: 'clue', label: 'Key clue' }, { key: 'num', label: 'Numbers' }, { key: 'fix', label: 'Relieve it' }, { key: 'avoid', label: 'Avoid' }],
      items: [
        { id: 'tamp', label: 'Cardiac tamponade', short: 'Tamponade', sub: 'fluid squeezes the heart', sev: 'critical', vis: { type: 'obst', kind: 'tamponade', note: 'Fluid in the pericardial sac' },
          l3d: { heart: 'effusion', focus: 'heart' },
          text: 'Fluid or clot in the pericardium raises the pressure around the heart: the <b>RA and RV can\'t fill</b> in diastole, so stroke volume falls.',
          rows: { block: 'Pericardial pressure &gt; filling pressure: blood can\'t get IN', look: '<b>Beck triad:</b> hypotension, JVD, muffled heart sounds. Tachycardia, narrow pulse pressure', clue: '<b>Pulsus paradoxus &gt; 10 mmHg</b>; low-voltage QRS, <b>electrical alternans</b>; echo: effusion with RA/RV diastolic collapse', num: '<b>Equalized</b> diastolic pressures: CVP ≈ PAD ≈ PAWP (all ↑); CI ↓', fix: '<b>Pericardiocentesis</b> (echo-guided); after cardiac surgery or trauma: <b>surgical</b> re-exploration / window. Fluids to support preload meanwhile', avoid: '<b>Diuretics, vasodilators</b> (nitrates), and positive-pressure ventilation if possible' } },
        { id: 'ptx', label: 'Tension pneumothorax', short: 'Tension PTX', sub: 'air compresses heart + veins', sev: 'critical', vis: { type: 'obst', kind: 'ptx', note: 'Trapped air pushes the mediastinum away' },
          l3d: { collapse: { side: 'r' }, shift: { toward: 'l' }, pins: ['ics2_r', 'ics4_r', 'ics5_r'], focus: 'front' },
          text: 'A one-way valve lets air into the pleural space with every breath. Pressure builds, the lung collapses and the <b>mediastinum shifts</b>, kinking the vena cavae: venous return stops.',
          rows: { block: 'Intrathoracic pressure ↑ → vena cavae compressed: blood can\'t get back', look: 'Sudden dyspnea, ↓ SpO₂, <b>absent breath sounds</b> + hyperresonance on one side, JVD, hypotension; tracheal deviation away (<b>late</b>)', clue: 'On a ventilator: <b>peak AND plateau pressures rise</b>, low tidal volume / high-pressure alarm. Risk: trauma, central line, PPV, barotrauma', num: 'CVP ↑, CO ↓; don\'t wait for numbers or an x-ray', fix: '<b>Immediate needle decompression</b> (adult: 4th/5th ICS just anterior to the MAL, or 2nd ICS MCL) → <b>chest tube</b>', avoid: '<b>Waiting for the chest x-ray</b>; clamping a chest tube; high PEEP' } },
        { id: 'pe', label: 'Massive (high-risk) pulmonary embolism', short: 'Massive PE', sub: 'clot blocks the PA', sev: 'critical', vis: { type: 'obst', kind: 'pe', note: 'Clot in the pulmonary artery; RV dilates' },
          l3d: { clot: 'saddle', heart: 'rv', focus: 'hilum' },
          text: 'A big clot blocks the pulmonary arteries: the thin <b>RV can\'t push against the sudden afterload</b>, dilates and fails; the septum bows into the LV, which under-fills.',
          rows: { block: 'Clot in the pulmonary artery: blood can\'t get OUT of the RV', look: 'Sudden dyspnea, pleuritic pain, syncope, <b>hypoxemia</b>, tachycardia, JVD, clear lungs; DVT signs; <b>SBP &lt; 90 for ≥ 15 min</b> = high risk', clue: 'ECG: sinus tach, <b>S1Q3T3</b>, new RBBB, T inversion V1–V4; echo: dilated RV, <b>McConnell sign</b>, <b>D-shaped septum</b>; troponin + BNP ↑', num: 'CVP ↑, PA pressure ↑, <b>PAWP normal or low</b>, CI ↓', fix: 'Heparin + <b>reperfusion</b>: systemic alteplase 100 mg over 2 h; catheter-directed therapy or surgical embolectomy if lysis contraindicated or fails; ECMO as a bridge (PERT)', avoid: '<b>Large fluid boluses</b> (≤ 500 mL only if CVP low); intubation if avoidable (RV collapse)' } }
      ] }],
    note: 'All three: <b>shock + JVD + clear lungs</b> (high CVP, low output). Each is reversible in minutes if the block is relieved, and fatal if it isn\'t: suspect, call, relieve.'
  };
  D.causes = [
    { group: 'Pericardial', color: '#9c36b5', icon: 'heart', items: [
      { icon: 'scalpel', label: 'After cardiac surgery', note: 'Clot behind the sternum, often localized: chest tube output drops or stops, CVP rises, BP falls. Surgical re-exploration.' },
      { icon: 'car', label: 'Chest trauma', note: 'Stab or blunt injury: hemopericardium. Surgery (pericardiocentesis only as a bridge).' },
      { icon: 'heart', label: 'Free wall rupture, dissection', note: 'After MI (days 1–5) or type A aortic dissection into the pericardium: emergency surgery.' },
      { icon: 'flask', label: 'Malignancy, uremia, infection', note: 'Slow effusions (cancer, kidney failure, TB, viral or bacterial pericarditis): a liter can collect before shock. Pericardiocentesis.' },
      { icon: 'syringe', label: 'Procedures', note: 'Cardiac perforation during catheterization, ablation, pacing-wire placement or wire removal.' }
    ] },
    { group: 'Intrathoracic pressure', color: '#e8590c', icon: 'lungs', items: [
      { icon: 'lungs', label: 'Tension pneumothorax', note: 'Trauma, central line insertion, barotrauma on positive pressure, ruptured bulla. Needle, then chest tube.' },
      { icon: 'refresh', label: 'Auto-PEEP (breath stacking)', note: 'Asthma/COPD on a ventilator with too little exhale time: trapped air raises intrathoracic pressure. Disconnect and let the patient exhale.' },
      { icon: 'blood', label: 'Massive hemothorax', note: 'Blood fills the pleural space: hypovolemia + compression. Chest tube, blood, surgery.' },
      { icon: 'gi', label: 'Abdominal compartment syndrome', note: 'High abdominal pressure pushes the diaphragm up and squeezes the IVC: venous return falls.' }
    ] },
    { group: 'Pulmonary vascular', color: '#5f3dc4', icon: 'clot', items: [
      { icon: 'clot', label: 'Massive pulmonary embolism', note: 'DVT clot blocks the PA: acute RV failure. The commonest obstructive shock in many ICUs.' },
      { icon: 'drop', label: 'Air, fat, amniotic fluid emboli', note: 'Air: central line entry or removal (left side down, Trendelenburg, 100% O₂). Fat: long-bone fractures. Amniotic fluid: delivery.' },
      { icon: 'pulse', label: 'Pulmonary hypertension crisis', note: 'A pressure-loaded RV fails after a trigger (hypoxia, acidosis, PPV, missed vasodilator).' }
    ] },
    { group: 'Outflow / great vessels', color: '#1971c2', icon: 'pipes', items: [
      { icon: 'heart', label: 'Critical aortic stenosis, LVOT obstruction', note: 'Some texts group these as obstructive: fixed or dynamic outflow block. Avoid vasodilators and tachycardia.' },
      { icon: 'pipes', label: 'Vena cava compression', note: 'Tumor (SVC syndrome), late pregnancy supine (IVC: tilt left), large abdominal masses.' }
    ] }
  ];

  /* ---------- 2) bedside: one patient, four pictures ---------- */
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 94, critLo: 90 },
    rr: { lo: 12, hi: 20, critLo: 8, critHi: 29 },
    pp: { lo: 30, critLo: 20 },
    uo: { lo: 35, critLo: 20 },
    lact: { hi: 2, critHi: 4 },
    cvp: { lo: 2, hi: 6, critHi: 15 }, pad: { lo: 8, hi: 15, critHi: 20 }, pawp: { lo: 8, hi: 12, critHi: 18 }, ci: { lo: 2.5, hi: 4.0, critLo: 2.2 },
    pdx: { hi: 10, critHi: 15 }, ppk: { hi: 35, critHi: 40 }, ct: { hi: 150, critHi: 200 }
  };
  var PAD_T = { key: 'pad', label: 'PAD', unit: 'mmHg' };
  var PDX_T = { key: 'pdx', label: 'Pulsus parad.', unit: 'mmHg', calc: function (v) { return v.paradox; } };
  D.bedside = {
    stageTitle: 'Obstruction',
    infoTitle: 'what gives it away',
    infoNote: 'All three share <b>shock + high CVP + clear lungs</b>. The bedside exam (breath sounds, heart sounds, trachea, pulsus) and a quick <b>POCUS / echo</b> tell them apart in minutes.',
    monitorTitle: 'ICU · Bed 9',
    bagLabel: 'LR',
    mapTarget: 65,
    teaching: 'Same shock, three different blocks. <b>Shock + JVD + clear lungs</b> = think obstruction. Then find which one: it changes the fix.',
    pearls: [
      { icon: 'pulse', text: '<b>Pulsus paradoxus &gt; 10 mmHg</b>: SBP falls with each breath in. Watch the ART wave.' },
      { icon: 'lungs', text: '<b>One silent side + rising airway pressures</b> = tension pneumothorax until proven otherwise.' },
      { icon: 'ecg', text: '<b>Low voltage + alternans</b> = big effusion. <b>S1Q3T3, new RBBB</b> = RV strain (PE).' }
    ],
    signsTitle: 'Signs by cause',
    signsIcon: 'list',
    extras: ['pp', PDX_T, 'uo', 'lact'],
    hemo: { title: 'Central line / PA catheter', keys: ['cvp', PAD_T, 'pawp', 'ci'] },
    ranges: RANGES,
    infoRows: [{ key: 'what', label: 'What blocks flow' }, { key: 'exam', label: 'Exam' }, { key: 'ecg', label: 'ECG / monitor' }, { key: 'num', label: 'Numbers' }, { key: 'img', label: 'Imaging' }, { key: 'tx', label: 'Relieve it' }],
    stages: [
      { id: 'n', label: 'Normal', short: 'Normal', col: 'N', sub: 'baseline', sev: 'normal',
        vitals: { hr: 82, sbp: 124, dbp: 76, spo2: 97, rr: 16, temp: 36.9, pleth: 0.9, rhythm: 'sinus', st: 0, lead: 'II', paradox: 4, ecgAmp: 1, alternans: 0, uo: 50, lact: 1.1, cvp: 5, pad: 10, pawp: 9, ci: 3.0 },
        patient: { pallor: 0.1, mottle: 0, sweat: 0, cyan: 0, mental: 0, neck: 0, urine: 0.5, conc: 0.3, edema: 0, crackles: 0, rr: 16, trachea: 0 },
        info: { what: 'Nothing: free filling and emptying', exam: 'Warm, alert; breath sounds equal; heart sounds crisp', ecg: 'Sinus; normal voltage; ART falls < 10 mmHg with inspiration', num: 'CVP 2–6, PAD 8–15, PAWP 8–12, CI 2.5–4', img: '—', tx: '—' } },
      { id: 't', label: 'Cardiac tamponade', short: 'Tamponade', col: 'T', sub: 'fluid squeezes', sev: 'critical', tag: 'Beck triad',
        vitals: { hr: 124, sbp: 86, dbp: 70, spo2: 94, rr: 26, temp: 36.8, pleth: 0.4, rhythm: 'sinus', st: 0, lead: 'II', paradox: 22, ecgAmp: 0.45, alternans: 0.85, uo: 15, lact: 3.8, cvp: 18, pad: 19, pawp: 18, ci: 1.7 },
        patient: { pallor: 0.7, mottle: 0.3, sweat: 0.8, cyan: 0.1, mental: 2, neck: 0.9, urine: 0.2, conc: 0.7, edema: 0, crackles: 0, rr: 26, trachea: 0 },
        info: { what: 'Pericardial fluid or clot: the RA and RV can\'t fill', exam: 'Beck triad: hypotension, JVD, muffled heart sounds; narrow PP; clear lungs', ecg: 'Sinus tach, low voltage, electrical alternans; pulsus paradoxus > 10', num: 'CVP ≈ PAD ≈ PAWP (equalized, all high); CI ↓', img: 'Echo: effusion, RA/RV diastolic collapse, plethoric IVC; CXR: big “water-bottle” heart (slow effusions)', tx: 'Pericardiocentesis, or surgery after cardiac surgery / trauma; fluids meanwhile' } },
      { id: 'p', label: 'Tension pneumothorax', short: 'Tension PTX', col: 'P', sub: 'air compresses', sev: 'critical', tag: 'Decompress now',
        vitals: { hr: 134, sbp: 78, dbp: 52, spo2: 82, rr: 34, temp: 36.9, pleth: 0.35, rhythm: 'sinus', st: 0, lead: 'II', paradox: 12, ecgAmp: 1, alternans: 0, uo: 15, lact: 4.2, cvp: 20, pad: 14, pawp: 10, ci: 1.8 },
        patient: { pallor: 0.65, mottle: 0.2, sweat: 0.8, cyan: 0.55, mental: 2, neck: 0.9, urine: 0.2, conc: 0.7, edema: 0, crackles: 0, rr: 34, trachea: 0.9 },
        info: { what: 'Trapped pleural air: lung collapses, mediastinum shifts, cavae kink', exam: 'Absent breath sounds + hyperresonance on one side, JVD, distress, cyanosis; tracheal deviation away (late); subcutaneous emphysema', ecg: 'Sinus tach; on a ventilator: high peak AND plateau pressure', num: 'CVP ↑, CI ↓: don\'t wait for numbers', img: 'Clinical diagnosis: no x-ray first. POCUS: no lung sliding', tx: 'Needle decompression now, then chest tube' } },
      { id: 'e', label: 'Massive pulmonary embolism', short: 'Massive PE', col: 'E', sub: 'clot blocks PA', sev: 'critical', tag: 'High risk',
        vitals: { hr: 126, sbp: 80, dbp: 56, spo2: 84, rr: 32, temp: 37.4, pleth: 0.35, rhythm: 'sinus', st: 0, lead: 'II', paradox: 6, ecgAmp: 1, alternans: 0, uo: 20, lact: 4.0, cvp: 18, pad: 26, pawp: 7, ci: 1.8 },
        patient: { pallor: 0.6, mottle: 0.2, sweat: 0.8, cyan: 0.5, mental: 2, neck: 0.8, urine: 0.25, conc: 0.7, edema: 0, crackles: 0, rr: 32, trachea: 0 },
        info: { what: 'Clot in the pulmonary artery: the RV can\'t empty', exam: 'Sudden dyspnea, hypoxemia, JVD, clear lungs, syncope; leg swelling (DVT)', ecg: 'Sinus tach, S1Q3T3, new RBBB, T inversion V1–V4 (RV strain)', num: 'CVP ↑, PA pressure ↑, PAWP low or normal, CI ↓; troponin + BNP ↑', img: 'CT pulmonary angiogram if stable enough; bedside echo: dilated RV, McConnell sign, D-shaped septum', tx: 'Heparin + systemic lysis (alteplase); CDT, surgery or ECMO per PERT' } }
    ],
    signs: [
      { label: 'Hypotension, tachycardia', at: [1, 2, 3] },
      { label: 'JVD / ↑ CVP', at: [1, 2, 3] },
      { label: 'Clear lungs', at: [0, 1, 2, 3] },
      { label: 'Muffled heart sounds', at: [1] },
      { label: 'Pulsus paradoxus > 10', at: [1] },
      { label: 'Low voltage, alternans', at: [1] },
      { label: 'Equalized diastolic pressures', at: [1] },
      { label: 'Absent breath sounds one side', at: [2] },
      { label: '↑ Peak + plateau (vent)', at: [2] },
      { label: 'Tracheal deviation', at: [2], late: true },
      { label: 'Sudden hypoxemia', at: [2, 3] },
      { label: 'S1Q3T3, new RBBB', at: [3] },
      { label: 'High CVP, low PAWP', at: [3] }
    ],
    zoom: [
      { label: 'Face + neck', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Chest', icon: 'lungs', viewBox: '220 140 150 112' }
    ],
    hotspots: [
      { id: 'jvd', x: 196, y: 228, ax: 210, ay: 174, icon: 'user', title: 'Neck veins', short: 'JVD',
        look: ['JVD at 45° = ↑ CVP: the blood can\'t get through', '<b>Shock + JVD</b> = cardiogenic or obstructive. Clear lungs point to obstruction (or RV failure)', 'Kussmaul sign (JVD rises on inspiration): constriction, RV failure'],
        now: ['Flat at 45°', 'Distended to the jaw', 'Distended (may be flat if also bleeding)', 'Distended'] },
      { id: 'trach', x: 110, y: 214, ax: 200, ay: 160, icon: 'search', title: 'Trachea', short: 'Trachea',
        look: ['Feel the trachea in the sternal notch', '<b>Deviated away</b> from a tension pneumothorax: a <b>LATE</b> sign. Don\'t wait for it', 'Midline in tamponade and PE'],
        now: ['Midline', 'Midline', 'Shifted away from the right side', 'Midline'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'steth', title: 'Breath sounds + percussion', short: 'Lungs',
        look: ['Listen both sides, compare: apex, axilla, base', '<b>Absent + hyperresonant</b> on one side = pneumothorax', 'Crackles point away from obstruction (LV failure)'],
        now: ['Clear, equal', 'Clear, equal', 'ABSENT on the right, hyperresonant; subcutaneous crackling', 'Clear, equal (maybe a pleural rub)'] },
      { id: 'heart', x: 236, y: 300, ax: 258, ay: 205, icon: 'heart', title: 'Heart sounds', short: 'Heart sounds',
        look: ['<b>Muffled, distant</b> = fluid around the heart (Beck triad)', 'Loud P2, right-sided S3 = RV strain (PE)', 'Friction rub = pericarditis (often gone once the effusion is big)'],
        now: ['Crisp S1, S2', 'Muffled, distant', 'Normal, fast', 'Loud P2, right-sided S3'] },
      { id: 'pulse', x: 330, y: 254, ax: 342, ay: 216, icon: 'pulse', title: 'Pulse + pulsus paradoxus', short: 'Pulsus',
        look: ['Watch the ART wave: SBP normally falls &lt; 10 mmHg on inspiration', '<b>&gt; 10 mmHg = pulsus paradoxus</b>: tamponade (also severe asthma, COPD, massive PE)', 'Measure with a cuff: first sound (expiration only) minus sounds on every beat'],
        now: ['ART dips 4 mmHg', 'ART dips 22 mmHg: pulsus paradoxus', 'Thready; dips 12 mmHg', 'Weak; dips 6 mmHg'] },
      { id: 'vent', x: 420, y: 52, icon: 'gauge', title: 'Airway pressures (if ventilated)', short: 'Vent',
        look: ['<b>Peak AND plateau both ↑</b> = stiff lung or chest: pneumothorax, mainstem intubation, ARDS', 'Peak ↑, plateau normal = airway resistance: secretions, biting, bronchospasm', 'Sudden alarm + ↓ SpO₂ + ↓ BP: disconnect, bag, assess (DOPE)'],
        now: ['Not ventilated', 'Not ventilated (avoid PPV if possible)', 'If ventilated: Ppeak 52, Pplat 40', 'Not ventilated (avoid intubation if possible)'] },
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: 'ECG clues', short: 'ECG',
        look: ['<b>Low voltage + electrical alternans</b>: heart swinging in a big effusion', '<b>S1Q3T3, new RBBB, T inversion V1–V4</b>: RV strain (PE)', 'PEA arrest is common in all three: think obstruction in PEA'],
        now: ['Sinus 82', 'Sinus tach, low voltage, alternans', 'Sinus tach', 'Sinus tach, S1Q3T3, incomplete RBBB'] },
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin + perfusion', short: 'Skin',
        look: ['Cool, clammy, pale: SNS vasoconstriction (SVR ↑)', 'Cyanosis = hypoxemia (PTX, PE)', 'Subcutaneous emphysema (crackling under the skin) with air leaks'],
        now: ['Warm, pink', 'Cool, clammy', 'Cool, cyanotic; crepitus over the chest', 'Cool, cyanotic lips'] },
      { id: 'lact', x: 580, y: 52, icon: 'flask', title: 'Lactate + urine', short: 'Lactate',
        look: ['Lactate ≥ 2 + oliguria = hypoperfusion', 'They improve within minutes to hours once the block is relieved'],
        now: ['1.1; UO 50 mL/h', '3.8; UO 15 mL/h', '4.2; UO 15 mL/h', '4.0; UO 20 mL/h'] }
    ]
  };

  /* ---------- 3) inside the body ---------- */
  D.body = { gauge: false, baseline: { hr: 80, sv: 70, svr: 1050, map: 92 }, steps: [
    { title: '1 · The pipe is blocked', text: 'Pump and tank are fine. Something <b>outside the pump</b> blocks flow: fluid around the heart, air in the chest, or a clot in the PA.',
      parts: ['pericardium', 'lungs', 'pa'], state: { hr: 96, contractility: 1 },
      labels: [{ part: 'pericardium', text: 'Tamponade' }, { part: 'lungs', text: 'Tension PTX' }, { part: 'pa', text: 'PE' }],
      heart: { hr: 96, sv: 52, svr: 1150, map: 84 } },
    { title: '2 · Blood backs up', text: 'Venous blood can\'t get in (tamponade, PTX) or the RV can\'t empty (PE): it backs up → <b>JVD, CVP ↑</b>. Lungs stay clear.',
      parts: ['veins', 'heart'], state: { hr: 108, contractility: 1 },
      labels: [{ part: 'veins', text: 'JVD, CVP ↑' }, { part: 'heart', text: 'RA/RV squeezed' }],
      heart: { hr: 108, sv: 42, svr: 1250, map: 78 } },
    { title: '3 · The left side runs dry', text: 'Little blood reaches the LV → <b>↓ stroke volume → ↓ CO and BP</b>, despite a "full" tank.',
      parts: ['heart', 'aorta', 'kidneys', 'brain'], state: { hr: 118, contractility: 1 },
      labels: [{ part: 'heart', text: 'LV under-filled' }, { part: 'aorta', text: '↓ BP, narrow PP' }],
      heart: { hr: 118, sv: 34, svr: 1400, map: 70 } },
    { title: '4 · SNS fires', text: 'Baroreceptors → <b>↑ HR, vasoconstriction (↑ SVR)</b>: cold, clammy. It buys minutes, not a fix.',
      parts: ['baro', 'brain', 'adrenalM', 'skin'], state: { hr: 128, constrict: 0.85, signals: ['sns'] },
      labels: [{ part: 'baro', text: '↓ BP sensed' }, { part: 'skin', text: 'Cold, clammy' }],
      heart: { hr: 128, sv: 30, svr: 1650, map: 72 } },
    { title: '5 · The RV starts to fail', text: 'PE: the RV dilates, the <b>septum bows into the LV</b>, RV coronary flow falls → RV ischemia. Big fluid boluses make it worse.',
      parts: ['heart', 'pa'], state: { hr: 132, constrict: 0.85, enlarged: 0.4, contractility: 0.6, signals: ['sns'] },
      labels: [{ part: 'heart', text: 'RV dilates, septum shifts' }, { part: 'pa', text: '↑ PA pressure' }],
      heart: { hr: 132, sv: 26, svr: 1700, map: 64 } },
    { title: '6 · Organs starve', text: 'Lactate, oliguria, confusion → <b>PEA arrest</b> if the block stays. Think obstruction in every PEA (the "Ts" of ACLS).',
      parts: ['brain', 'kidneys', 'gut', 'liver', 'heart'], state: { hr: 138, constrict: 0.9, contractility: 0.5, fail: true, signals: ['sns', 'raas', 'adh'] },
      labels: [{ part: 'brain', text: 'Confused' }, { part: 'kidneys', text: 'Oliguria' }, { part: 'heart', text: '→ PEA' }],
      heart: { hr: 138, sv: 20, svr: 1700, map: 52 } },
    { title: '7 · Relieve it: flow returns', text: 'Drain the fluid, release the air, open the PA: <b>CO and BP rebound within minutes</b>. The cure is mechanical, not a drug.',
      parts: ['pericardium', 'lungs', 'pa', 'heart'], state: { hr: 98, constrict: 0.3, contractility: 1 },
      labels: [{ part: 'pericardium', text: 'Drained' }, { part: 'lungs', text: 'Decompressed' }, { part: 'pa', text: 'Reperfused' }],
      heart: { hr: 98, sv: 62, svr: 1150, map: 84 } }
  ] };

  /* ---------- 4) tamponade lab + post-op chest tube trend ---------- */
  D.pulsus = {
    intro: 'Choose the effusion. Watch the <b>ART wave</b> over breathing (shaded = inspiration), the pressures and the ECG. Then <b>lower the BP cuff</b> to measure pulsus paradoxus.',
    levels: [
      { id: 'none', label: 'Normal', sub: 'no effusion', sev: 'normal', effusion: 0, hr: 80, sbp: 122, dbp: 76, paradox: 5, pres: { cvp: 5, rvdp: 5, pad: 10, pawp: 9 }, ecg: { amp: 1, alt: 0 },
        text: 'Inspiration normally lowers SBP a little (&lt; 10 mmHg): more blood fills the right heart, slightly less the left.' },
      { id: 'small', label: 'Early', sub: 'compensated', sev: 'moderate', effusion: 0.4, hr: 104, sbp: 112, dbp: 78, paradox: 9, pres: { cvp: 11, rvdp: 12, pad: 15, pawp: 14 }, ecg: { amp: 0.75, alt: 0 },
        text: 'Early tamponade: pressure in the sac starts to limit filling. Tachycardia keeps the output up. Pressures creep up and come closer together.',
        signs: ['Tachycardia, rising CVP', 'Echo: effusion, early RA collapse'] },
      { id: 'tamp', label: 'Tamponade', sub: 'shock', sev: 'critical', effusion: 0.8, hr: 124, sbp: 96, dbp: 70, paradox: 22, pres: { cvp: 18, rvdp: 18, pad: 19, pawp: 18 }, ecg: { amp: 0.45, alt: 0.85 },
        text: 'The heart fills only as much as the sac allows. On inspiration the RV fills and the septum bulges into the small LV: <b>SBP falls &gt; 10 mmHg (pulsus paradoxus)</b>. Diastolic pressures <b>equalize</b>.',
        signs: ['<b>Beck triad:</b> hypotension, JVD, muffled heart sounds', 'Low voltage + electrical alternans', 'Echo: RA + RV diastolic collapse, plethoric IVC'] },
      { id: 'arrest', label: 'Pre-arrest', sub: 'decompensated', sev: 'critical', effusion: 1, hr: 136, sbp: 72, dbp: 58, paradox: 26, pres: { cvp: 24, rvdp: 24, pad: 25, pawp: 24 }, ecg: { amp: 0.4, alt: 0.6 },
        text: 'Output falls off a cliff → PEA arrest. Emergency <b>pericardiocentesis</b> (or open the chest after cardiac surgery). Give fluid to support preload while setting up.',
        signs: ['Narrow pulse pressure, near-pulseless', 'Bradycardia then PEA = imminent arrest'] }
    ],
    note: 'Teaching values. Pulsus paradoxus may be <b>absent</b> with a very high LV diastolic pressure, ASD, severe AR or localized clot (post-op). On positive-pressure ventilation the swing reverses (SBP rises on the ventilator breath). Echo confirms; clinical picture decides.'
  };
  D.trend = {
    title: 'Post-CABG chest tube: tap an hour',
    intro: 'POD 0 after CABG. The mediastinal tube drained steadily, then almost nothing. Is that good news?',
    labels: ['19:00', '20:00', '21:00', '22:00', '23:00', '23:30'],
    start: 0,
    series: [
      { key: 'ct', label: 'Chest tube', unit: 'mL/h', color: '#c92a2a', type: 'bar', max: 260, vals: [180, 160, 150, 40, 5, 0] },
      { key: 'cvp', label: 'CVP', unit: 'mmHg', color: '#5f3dc4', type: 'line', max: 30, vals: [8, 9, 10, 14, 18, 21] },
      { key: 'sbp', label: 'SBP', unit: 'mmHg', color: '#1971c2', type: 'line', max: 150, vals: [118, 114, 108, 96, 84, 72] }
    ],
    marks: [
      { i: 3, sev: 'severe', title: 'Output suddenly falls.', text: 'Not "the bleeding stopped" while the CVP climbs and the BP falls: the tube may be <b>clotted</b> and blood is collecting around the heart. Check the tube for clots and kinks (gentle milking per protocol), assess, call.' },
      { i: 4, sev: 'critical', title: 'Tamponade picture.', text: 'Output stopped + <b>CVP ↑, SBP ↓, narrow PP</b>, tachycardia, ↓ UO, maybe widening mediastinum on CXR and equalizing pressures. <b>Notify the surgeon now</b>; volume to support preload; no diuretics or vasodilators.' },
      { i: 5, sev: 'critical', title: 'Pre-arrest.', text: 'Prepare for <b>emergency re-exploration</b>: in the OR, or bedside sternotomy (open-chest tray) if arresting. Post-op clot is often localized: a needle rarely drains it.' }
    ],
    note: 'Notify thresholds vary by surgeon and unit (often &gt; 100–200 mL/h, or a sudden stop after heavy drainage). Never strip routinely; keep tubing free of dependent loops.'
  };

  /* ---------- 5) tension pneumothorax: needle site + chest tube troubleshooting ---------- */
  D.site = {
    title: 'Needle decompression sites',
    prompt: '<b>Right</b> tension pneumothorax in an adult. Where can the needle go? Find <b>both</b> accepted sites (the lines are on the patient\'s right).',
    side: 'right',
    need: 2,
    spots: [
      { id: 'a', x: 32.8, y: 29, label: '2nd ICS, midclavicular line', ok: true, why: 'Classic site: above the 3rd rib, in the midclavicular line. In adults the chest wall here is often too thick for a standard needle, so ATLS (10th and 11th ed.) prefers the lateral site. This classic site is still accepted and is the pediatric site in ATLS.' },
      { id: 'b', x: 18, y: 54, label: '4th–5th ICS, just anterior to the midaxillary line', ok: true, why: '<b>Preferred site in adults (ATLS 10th ed.; further supported in the 11th ed.)</b>: thinner chest wall, higher success. The same "safe triangle" is used for the chest tube.' },
      { id: 'c', x: 44.5, y: 25, label: '2nd ICS next to the sternum', ok: false, why: 'Too medial: risk of the <b>internal mammary artery</b> and the heart and great vessels. Stay in the midclavicular line.' },
      { id: 'd', x: 32.8, y: 76, label: '7th ICS below the nipple', ok: false, why: 'Too low: below the diaphragm on expiration → <b>liver</b> (right) or spleen (left) injury.' },
      { id: 'e', x: 67.2, y: 29, label: '2nd ICS MCL, LEFT side', ok: false, why: 'Wrong side: decompress the side with absent breath sounds (the trachea deviates <b>away</b> from it).' }
    ],
    done: 'Both found. After the needle: a rush of air, BP and SpO₂ recover, then a <b>chest tube</b> (definitive). The needle is a bridge: it can kink or dislodge, so recheck often.'
  };
  D.redflags = {
    labels: { signs: 'You see', do: 'Do', all: 'All' },
    filters: [{ id: 'norm', label: 'Normal?' }, { id: 'air', label: 'Air leak' }, { id: 'emerg', label: 'Emergency' }],
    items: [
      { icon: 'waves', label: 'Tidaling in the water seal', when: 'Normal (patent tube)', sev: 'normal', group: 'norm',
        signs: ['Water level rises and falls with breathing (rises on spontaneous inspiration; reverses on PPV)', 'Stops when the lung re-expands, or the tube is kinked or clotted'],
        do: ['No tidaling + still breathing hard: check for kinks, clots, dependent loops', 'Keep the unit upright, below the chest'] },
      { icon: 'drop', label: 'Gentle bubbling: suction chamber', when: 'Normal (wet suction)', sev: 'normal', group: 'norm',
        signs: ['Continuous gentle bubbling in the suction-control chamber', 'Dry suction: the float/bellows indicator shows suction is on'],
        do: ['Suction usually −20 cmH₂O per order', 'Vigorous bubbling only evaporates the water faster: turn the wall suction down'] },
      { icon: 'refresh', label: 'Bubbling in the water seal', when: 'Air leak', sev: 'moderate', group: 'air',
        signs: ['Intermittent (with exhalation/cough): air leaving the pleura, expected with a PTX', 'Continuous: a leak in the lung or in the system'],
        do: ['Check from the dressing down: connections tight, tube not pulled back (eyelet outside the chest)', 'Brief clamp checks only to <b>locate</b> a leak, per protocol; notify a new or increasing leak'] },
      { icon: 'hand', label: 'Crackling under the skin', when: 'Subcutaneous emphysema', sev: 'moderate', group: 'air',
        signs: ['Crepitus around the site, spreading to the neck or face', 'Tube blocked or malpositioned'],
        do: ['Mark the edges and trend them; check tube patency', 'Notify if spreading, voice change or breathing worse'] },
      { icon: 'block', label: 'Tube clamped', when: 'Danger: tension risk', sev: 'critical', group: 'emerg',
        signs: ['Clamp left on during transport or after a check', 'New distress, ↓ SpO₂, ↓ BP while air was leaking'],
        do: ['<b>Never clamp routinely</b>: unclamp now', 'Clamp only briefly (leak check, changing the unit, trial before removal per order)'] },
      { icon: 'tube', label: 'Tube disconnected from the unit', when: 'Open system', sev: 'critical', group: 'emerg',
        signs: ['Tubing separated from the drainage unit', 'Air entering the chest'],
        do: ['<b>Submerge the end 2–3 cm in sterile water</b> (or reconnect a new sterile unit) right away', 'Assess breathing; notify; CXR per order'] },
      { icon: 'bandage', label: 'Tube pulled out of the chest', when: 'Dislodged', sev: 'critical', group: 'emerg',
        signs: ['Tube out; air may suck in through the site', 'Distress, ↓ SpO₂'],
        do: ['Cover with a <b>sterile occlusive dressing taped on three sides</b> (lets air out)', 'Notify now; watch for tension; prepare for a new tube'] },
      { icon: 'blood', label: 'Sudden heavy bloody drainage', when: 'Bleeding', sev: 'critical', group: 'emerg',
        signs: ['&gt; 100–200 mL/h of bright blood (or per surgeon parameters)', 'Falling Hgb, BP, rising HR'],
        do: ['Notify now; send Hgb, coags; prepare blood', 'Post-op: a <b>sudden stop</b> after heavy drainage + rising CVP = tamponade'] }
    ]
  };

  /* ---------- 6) massive PE: risk classes (devices), lysis screen (contra), reperfusion options (repair) ---------- */
  D.devices = {
    label: 'PE risk',
    sets: [{ id: 'risk', label: 'PE risk class', compareLabel: 'Compare all',
      rows: [{ key: 'def', label: 'Definition' }, { key: 'aha', label: 'AHA term' }, { key: 'look', label: 'Looks like' }, { key: 'tx', label: 'Treatment' }, { key: 'nurse', label: 'Nursing' }],
      items: [
        { id: 'high', label: 'High risk (massive)', short: 'High', sub: 'shock', sev: 'critical',
          text: '<b>Hemodynamic instability</b> from the PE: the RV is failing now. This is obstructive shock.',
          rows: { def: '<b>SBP &lt; 90 for ≥ 15 min</b> (or ↓ ≥ 40 mmHg), needs a vasopressor, obstructive shock with hypoperfusion, or cardiac arrest', aha: 'Massive PE', look: 'Hypotension, hypoxemia, JVD, syncope, lactate ↑', tx: '<b>UFH + systemic thrombolysis</b> (alteplase 100 mg IV over 2 h). If contraindicated or failed: surgical embolectomy or catheter-directed therapy; VA-ECMO as a bridge', nurse: 'Norepinephrine, cautious fluid, avoid intubation if possible; bleeding and neuro checks after lysis' } },
        { id: 'ih', label: 'Intermediate-high risk (submassive)', short: 'Int-high', sub: 'RV strain + troponin', sev: 'severe',
          text: 'Normotensive, but <b>both</b> RV dysfunction (echo/CT) <b>and</b> a raised troponin. Can crash in hours.',
          rows: { def: 'BP stable; RV dysfunction on echo or CT <b>and</b> elevated troponin (PESI III–V or sPESI ≥ 1)', aha: 'Submassive PE', look: 'Tachycardia, dyspnea, O₂ need; "normal" BP', tx: 'Anticoagulation (UFH preferred: may need rescue); <b>no routine full-dose lysis</b> (PEITHO: bleeding offset benefit); rescue reperfusion if it decompensates; CDT per PERT', nurse: 'Monitor in ICU/step-down: BP, HR, SpO₂, shock index, lactate; early warning of decompensation' } },
        { id: 'il', label: 'Intermediate-low risk', short: 'Int-low', sub: 'one marker', sev: 'moderate',
          text: 'Normotensive with one (or no) marker of RV strain but a high clinical score.',
          rows: { def: 'BP stable; RV dysfunction <b>or</b> troponin (one or none), PESI III–V / sPESI ≥ 1', aha: 'Submassive (lower risk)', look: 'Symptomatic but stable', tx: 'Anticoagulation (LMWH or DOAC usually)', nurse: 'Monitored bed; watch for change' } },
        { id: 'low', label: 'Low risk', short: 'Low', sub: 'stable', sev: 'normal',
          text: 'Stable, low clinical score, no RV strain.',
          rows: { def: 'PESI I–II or sPESI 0; no RV dysfunction or troponin rise', aha: 'Low-risk PE', look: 'Mild symptoms', tx: 'DOAC; early discharge or home treatment may be possible', nurse: 'Teach: anticoagulant, bleeding signs, adherence' } }
      ] }],
    note: 'Risk classes from the 2019 ESC PE guideline (AHA terms in brackets). The PE Response Team (PERT: ICU, cardiology, pulmonary, interventional, surgery) decides reperfusion for high and intermediate-high risk.'
  };
  D.contra = {
    title: 'Alteplase screen',
    prompt: 'A patient with massive PE may get systemic alteplase. Tap every ABSOLUTE contraindication, then Check.',
    labels: { abs: 'Absolute', rel: 'Relative', no: 'Not a contraindication' },
    items: [
      { text: 'Hemorrhagic stroke 2 years ago', kind: 'abs', why: 'Any history of hemorrhagic stroke (or stroke of unknown origin) is absolute.' },
      { text: 'Ischemic stroke 2 months ago', kind: 'abs', why: 'Ischemic stroke in the previous 6 months (ESC 2019).' },
      { text: 'Brain tumor (CNS neoplasm)', kind: 'abs', why: 'Central nervous system neoplasm: bleeding risk.' },
      { text: 'Laparotomy 10 days ago', kind: 'abs', why: 'Major trauma, surgery or head injury in the previous 3 weeks.' },
      { text: 'Active GI bleeding', kind: 'abs', why: 'Active bleeding or a known bleeding diathesis.' },
      { text: 'On warfarin (INR 2.4)', kind: 'rel', why: 'Oral anticoagulation: relative. Weigh against the risk of death from the PE.' },
      { text: 'Pregnant, 30 weeks', kind: 'rel', why: 'Pregnancy or first postpartum week: relative.' },
      { text: 'BP 190/110 before the event', kind: 'rel', why: 'Refractory hypertension (SBP &gt; 180): relative.' },
      { text: 'CPR for 6 minutes (traumatic)', kind: 'rel', why: 'Traumatic resuscitation: relative. In PE arrest, lysis may still be given.' },
      { text: 'Troponin and BNP elevated', kind: 'no', why: 'Markers of RV strain: part of the indication, not a contraindication.' },
      { text: 'SBP 78 on norepinephrine', kind: 'no', why: 'Shock is the indication for systemic lysis.' },
      { text: 'Hip replacement 8 months ago', kind: 'no', why: 'Remote surgery is not a contraindication (only the previous 3 weeks).' }
    ]
  };
  D.repair = {
    label: 'Reperfusion options',
    sets: [{ id: 'rep', label: 'Reperfusion for high-risk PE', compareLabel: 'Compare all',
      rows: [{ key: 'who', label: 'For whom' }, { key: 'how', label: 'How' }, { key: 'nurse', label: 'Nursing' }, { key: 'watch', label: 'Watch for' }],
      items: [
        { id: 'lysis', label: 'Systemic thrombolysis', short: 'Lysis', sub: 'first-line', sev: 'critical',
          text: 'Clot-dissolving drug through any IV: fastest, available everywhere.',
          rows: { who: '<b>High-risk PE</b> without contraindications (Class I, ESC 2019)', how: '<b>Alteplase 100 mg IV over 2 h</b> (in arrest: accelerated 0.6 mg/kg over 15 min, max 50 mg). Heparin during alteplase: many US protocols pause UFH and restart when aPTT &lt; 2× normal (labeling); ESC 2019 allows continuing it. Follow your protocol', nurse: 'Two large IVs; no IM injections or arterial sticks; neuro checks + vitals every 15 min; bleeding precautions', watch: '<b>Intracranial hemorrhage</b> (headache, neuro change: stop the infusion, CT), major bleeding, angioedema' } },
        { id: 'cdt', label: 'Catheter-directed therapy', short: 'CDT', sub: 'cath lab', sev: 'severe',
          text: 'A catheter in the PA: low-dose lysis at the clot and/or mechanical aspiration (thrombectomy).',
          rows: { who: 'Lysis contraindicated or failed; intermediate-high risk that worsens; per PERT and local expertise', how: 'Femoral or jugular venous access; infusion catheters (hours) or large-bore aspiration (one session)', nurse: 'Access site + distal pulses; infusion and heparin per protocol; PA pressures, RV response', watch: 'Access bleeding, arrhythmia, PA injury; recurrent shock' } },
        { id: 'surg', label: 'Surgical embolectomy', short: 'Surgery', sub: 'OR', sev: 'severe',
          text: 'Open-chest removal of the clot on cardiopulmonary bypass.',
          rows: { who: 'High-risk PE when lysis is contraindicated or failed; clot in transit in the right heart', how: 'Sternotomy, bypass, pulmonary arteriotomy', nurse: 'Post-cardiac-surgery care: bleeding, chest tubes, RV function, rhythm', watch: 'RV failure, bleeding, tamponade' } },
        { id: 'ecmo', label: 'VA-ECMO', short: 'ECMO', sub: 'bridge', sev: 'moderate',
          text: 'Drains venous blood, oxygenates it and pumps it back: bypasses the blocked lungs and the failing RV.',
          rows: { who: 'Refractory shock or arrest (ECPR), as a <b>bridge</b> to embolectomy, CDT or recovery', how: 'Femoral venous drainage → pump + oxygenator → femoral artery', nurse: 'Limb perfusion, anticoagulation, circuit checks, right-radial SpO₂', watch: 'Bleeding, limb ischemia, LV distension' } }
      ] }],
    note: '<b>Anticoagulation for all:</b> start unfractionated heparin right away (weight-based bolus + infusion) unless bleeding; UFH is preferred while lysis or a procedure is possible (short half-life, reversible with protamine). An IVC filter is only for patients who cannot be anticoagulated or clot again despite it.'
  };

  /* ---------- 7) spot it + hemodynamic profiles vs the other shocks ---------- */
  D.spot = {
    title: 'Spot the obstruction',
    prompt: 'Read the clues. Which is it?',
    options: [
      { id: 'tamp', label: 'Cardiac tamponade', icon: 'heart', sev: 'critical' },
      { id: 'ptx', label: 'Tension pneumothorax', icon: 'lungs', sev: 'severe' },
      { id: 'pe', label: 'Massive PE', icon: 'clot', sev: 'moderate' },
      { id: 'no', label: 'Not obstructive', icon: 'x', sev: 'info' }
    ],
    cases: [
      { clues: ['4 h after CABG', 'Chest tube 180 → 0 mL/h', 'CVP 8 → 20', 'BP 84/70'], answer: 'tamp', why: 'Output stopped while CVP climbs and BP falls: the tube clotted and blood is collecting around the heart. Notify the surgeon now.' },
      { clues: ['ARDS on the ventilator', 'Peak 32 → 54, plateau 26 → 42', 'Absent breath sounds right', 'SpO₂ 80%, BP 74/48'], answer: 'ptx', why: 'Peak and plateau both rising + one silent side + shock = tension pneumothorax. Disconnect, bag, needle, chest tube.' },
      { clues: ['Day 4 after hip fracture repair', 'Sudden dyspnea, syncope', 'SpO₂ 84%, lungs clear', 'New RBBB, S1Q3T3'], answer: 'pe', why: 'Post-op immobility + sudden hypoxemia with clear lungs + RV strain on the ECG = PE.' },
      { clues: ['Metastatic lung cancer', 'Pulsus paradoxus 24 mmHg', 'Low-voltage QRS, electrical alternans', 'Muffled heart sounds'], answer: 'tamp', why: 'Malignant effusion. Alternans + pulsus + Beck: echo-guided pericardiocentesis.' },
      { clues: ['Fall onto the right chest, rib fractures', 'Hyperresonant right chest', 'Trachea shifted left', 'JVD, BP 70/40'], answer: 'ptx', why: 'Trauma + hyperresonance + deviation away from the injured side. Decompress now (tracheal shift is late).' },
      { clues: ['Echo: dilated RV, McConnell sign', 'D-shaped septum', 'CVP 18, PAWP 6', 'Troponin + BNP ↑'], answer: 'pe', why: 'Pressure-overloaded RV with an under-filled LV (low PAWP). Classic acute PE.' },
      { clues: ['CVP 18, PAD 19, PAWP 18', 'Echo: RA + RV diastolic collapse', 'HR 126, BP 86/72'], answer: 'tamp', why: 'Equalized diastolic pressures + chamber collapse on echo = tamponade.' },
      { clues: ['Subclavian line placed 15 min ago', 'Sudden SpO₂ fall, BP 76/50', 'Subcutaneous crackling over the chest'], answer: 'ptx', why: 'Line insertion can puncture the pleura. Shock + hypoxemia + crepitus: think tension pneumothorax.' },
      { clues: ['Fever 39.4 °C, warm skin', 'SVR 560, CI 4.8', 'CVP 4'], answer: 'no', why: 'High output, low SVR, low CVP = distributive (septic) shock, not an obstruction.' },
      { clues: ['Anterior STEMI', 'Crackles, S3', 'PAWP 28, CVP 12'], answer: 'no', why: 'A very high PAWP with wet lungs = the LV pump is failing: cardiogenic shock.' }
    ]
  };
  D.profiles = {
    cols: [
      { key: 'hr', label: 'HR', normal: '60–100' },
      { key: 'cvp', label: 'CVP', normal: '2–6' },
      { key: 'pawp', label: 'PAWP', normal: '8–12' },
      { key: 'co', label: 'CO / CI', normal: '4–8 / 2.5–4' },
      { key: 'svr', label: 'SVR', normal: '800–1200' },
      { key: 'svo2', label: 'SvO₂', normal: '60–75%' }
    ],
    rows: [
      { name: 'Obstructive: tamponade', color: '#9c36b5', v: { hr: 'up', cvp: 'up', pawp: 'up', co: 'down', svr: 'up', svo2: 'down' },
        clue: '<b>Equalized</b> high diastolic pressures (CVP ≈ PAD ≈ PAWP). Beck triad, pulsus paradoxus.' },
      { name: 'Obstructive: tension PTX', color: '#862e9c', v: { hr: 'up', cvp: 'up', pawp: 'var', co: 'down', svr: 'up', svo2: 'down' },
        clue: 'Clinical diagnosis: absent breath sounds, high airway pressures, JVD. Decompress; don\'t wait for numbers.' },
      { name: 'Obstructive: massive PE', color: '#7048e8', v: { hr: 'up', cvp: 'up', pawp: 'down/nl', co: 'down', svr: 'up', svo2: 'down' },
        clue: '<b>High CVP with a normal or low PAWP</b> (RV can\'t empty, LV under-filled). Hypoxemia, clear lungs.' },
      { name: 'Hypovolemic', color: '#c92a2a', v: { hr: 'up', cvp: 'down', pawp: 'down', co: 'down', svr: 'up', svo2: 'down' },
        clue: 'Everything low except HR and SVR. <b>Flat</b> neck veins: the opposite of obstruction.' },
      { name: 'Cardiogenic (LV)', color: '#e8590c', v: { hr: 'up', cvp: 'up', pawp: 'up', co: 'down', svr: 'up', svo2: 'down' },
        clue: '<b>PAWP much higher than CVP</b>, crackles, S3. Not equalized; lungs wet.' },
      { name: 'Distributive (septic, warm)', color: '#1971c2', v: { hr: 'up', cvp: 'down/nl', pawp: 'down/nl', co: 'up', svr: 'down', svo2: 'up/nl' },
        clue: '<b>Low SVR, high CO</b>, warm skin. The pipes are too wide, not blocked.' }
    ]
  };

  /* ---------- 8) fix it ---------- */
  D.fix = { steps: [
    { icon: 'eye', title: 'Recognize', bullets: ['Shock + <b>JVD / high CVP</b> + clear lungs = think obstruction', 'Which one? Breath sounds, heart sounds, trachea, pulsus, ECG', 'POCUS / echo at the bedside; <b>no x-ray for tension PTX</b>'] },
    { icon: 'phone', title: 'Call + set up', bullets: ['Notify the provider STAT: surgeon (post-op), PERT (PE)', 'Bring the needle-decompression, chest-tube or pericardiocentesis tray', 'Code cart, defib pads on; PEA is common'] },
    { icon: 'hand', title: 'Relieve the block', bullets: ['<b>Tension PTX:</b> needle now → chest tube', '<b>Tamponade:</b> echo-guided pericardiocentesis; post-op / trauma: surgery', '<b>Massive PE:</b> heparin + alteplase; CDT, surgery or ECMO if lysis fails or can\'t be given'], warn: '<b>The fix is mechanical.</b> Drugs and fluid only buy minutes: don\'t let them delay the procedure.' },
    { icon: 'drop', title: 'Bridge: preload + MAP', bullets: ['Tamponade / PTX: fluid bolus supports filling', 'PE: <b>≤ 500 mL</b> only if CVP is low; the RV is already overloaded', '<b>Norepinephrine</b> for MAP ≥ 65; no diuretics or vasodilators'] },
    { icon: 'lungs', title: 'Airway + ventilator', bullets: ['O₂ to SpO₂ ≥ 90%', '<b>Avoid intubation / PPV if possible</b>: ↓ venous return, ↑ RV afterload', 'Already ventilated + sudden high pressures: <b>disconnect, bag, assess</b>'] },
    { icon: 'tube', title: 'After relief', bullets: ['Chest tube: tidaling, bubbling, output; never clamp routinely', 'Pericardial drain: output, re-accumulation (pulsus, CVP)', 'After lysis: neuro checks every 15 min, bleeding precautions'] },
    { icon: 'refresh', title: 'Reassess', bullets: ['MAP ≥ 65, CVP falling, pulsus ≤ 10, SpO₂ ≥ 90%', 'Lactate clearing, UO ≥ 0.5 mL/kg/h, mentation', 'Worse again? Re-accumulation, a kinked needle, recurrent clot'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'press', label: 'Bridge' }, { id: 'pe', label: 'PE drugs' }, { id: 'avoid', label: 'Caution' }],
    items: [
      { id: 'ne', group: 'press', name: 'Norepinephrine', icon: 'syringe', tag: 'first-line', dose: '0.05–0.5 mcg/kg/min (or 2–30 mcg/min); titrate to MAP ≥ 65',
        give: ['Hypotension while the obstruction is relieved', 'PE: first-line pressor: ↑ MAP and RV coronary perfusion', 'Arterial line; central line when possible'],
        hold: ['Never instead of the procedure (needle, drain, lysis)', 'Extravasation: stop, <b>phentolamine</b> per protocol', 'Uncorrected hypovolemia in tamponade / PTX: fill first'] },
      { id: 'fluid', group: 'press', name: 'Fluid bolus', icon: 'drop', tag: 'bridge', dose: 'Tamponade / PTX: 250–500 mL crystalloid (blood if bleeding). PE: ≤ 500 mL only if CVP low',
        give: ['<b>Tamponade:</b> a higher filling pressure helps the RA/RV fill against the sac', 'Tension PTX: temporizes while decompressing', 'Post-op bleeding: blood products per protocol'],
        hold: ['<b>PE with high CVP</b> or a dilated RV: more volume bows the septum into the LV', 'Reassess after every bolus: BP, CVP, SpO₂', 'Don\'t delay the definitive fix to give fluid'] },
      { id: 'vaso', group: 'press', name: 'Vasopressin', icon: 'syringe', tag: 'add-on', dose: '0.03–0.04 units/min',
        give: ['Add-on when norepinephrine needs climb', 'Does not raise pulmonary vascular resistance: kind to the RV'],
        hold: ['Not a solo first-line agent', 'Digital, gut or skin ischemia', 'Hyponatremia with prolonged use'] },
      { id: 'dobu', group: 'press', name: 'Dobutamine', icon: 'heart', tag: 'RV support', dose: '2–10 mcg/kg/min',
        give: ['PE with a low cardiac index despite MAP support: ↑ RV contractility', 'Use with norepinephrine (it can vasodilate)'],
        hold: ['Hypotension without a pressor', 'Tachyarrhythmias', '<b>Tamponade:</b> inotropes add little; the heart is squeezed, not weak'] },
      { id: 'ufh', group: 'pe', name: 'Unfractionated heparin', icon: 'clot', tag: 'all PE', dose: '80 units/kg IV bolus, then 18 units/kg/h; aPTT or anti-Xa every 6 h (nomogram)',
        give: ['Start as soon as PE is suspected (unless bleeding)', '<b>Preferred in high-risk PE</b>: short half-life, reversible (protamine), fits lysis and procedures', 'Platelets at baseline and every 2–3 days (HIT)'],
        hold: ['Active bleeding, recent intracranial bleed', '<b>During the 2-h alteplase infusion</b> per many US protocols (labeling; ESC 2019 allows continuing UFH): restart when aPTT &lt; 2× normal', 'Platelets fall ≥ 50% → suspect HIT: stop all heparin, notify'] },
      { id: 'tpa', group: 'pe', name: 'Alteplase (tPA)', icon: 'bolt', tag: 'high-risk PE', dose: '<b>100 mg IV over 2 h</b>. Arrest: 0.6 mg/kg over 15 min (max 50 mg)',
        give: ['High-risk (massive) PE without absolute contraindications', 'Two large-bore IVs; baseline neuro exam, CBC, fibrinogen, type and screen', 'Neuro checks and vitals every 15 min during and after'],
        hold: ['<b>Absolute contraindications</b>: hemorrhagic stroke ever, ischemic stroke &lt; 6 months, CNS tumor, major surgery/trauma &lt; 3 weeks, active bleeding', '<b>New headache, neuro change, or major bleeding: stop the infusion</b>, notify, CT', 'No IM injections, arterial sticks or new central lines'] },
      { id: 'avoid', group: 'avoid', name: 'Diuretics + vasodilators', icon: 'block', tag: 'avoid', dose: 'Furosemide, nitroglycerin, nitroprusside, morphine (venodilation)',
        give: ['Not for obstructive shock: the high CVP is a <b>blocked pipe</b>, not too much volume', 'Only later, once the block is relieved, if truly fluid overloaded'],
        hold: ['<b>Tamponade, PTX, PE:</b> ↓ preload → ↓ filling → BP crashes', 'High CVP + clear lungs + shock: ask "what is blocking flow?"'] }
    ]
  };

  /* ---------- 9) guided simulator ----------
   * Deterministic teaching model. A) post-CABG tamponade (Hartjes 2023; AACN Procedure Manual; 2015 ESC pericardial):
   * check the tube + assess → call the surgeon → bridge (fluid + norepinephrine) → echo + set up → re-exploration → reassess.
   * B) ventilated tension PTX (ATLS 10th ed. sequence, adult site as in the 11th ed.; DOPE): disconnect + bag → assess + suction → needle (provider) → chest tube →
   * check the system + CXR → ABG. C) massive PE (ESC 2019, AHA Giri 2019): O₂ → ECG + echo → heparin → norepinephrine →
   * PERT → lysis screen → alteplase → neuro/bleeding checks. Wrong choices: patient unchanged in guided mode (engine rule). */
  function MAPst(st) { return kit().map({ sbp: Math.round(st.sbp), dbp: Math.round(st.dbp) }); }
  function now(st) { return 'BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp) + ' (MAP ' + MAPst(st) + '), HR ' + Math.round(st.hr); }
  function add(st, o) { Object.keys(o).forEach(function (k) { st[k] = (st[k] || 0) + o[k]; }); }
  function setv(st, o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); }
  function settle(st) {
    var c = kit().clamp, m;
    st.sbp = c(st.sbp, 50, 170); st.dbp = c(st.dbp, 30, 100); if (st.dbp > st.sbp - 8) st.dbp = st.sbp - 8;
    st.ci = c(st.ci, 0.8, 3.8); st.cvp = c(st.cvp, 2, 26); st.spo2 = c(st.spo2, 70, 99); st.hr = c(st.hr, 40, 160); st.paradox = c(st.paradox, 0, 30);
    m = MAPst(st);
    var perf = st.ci >= 2.2 && m >= 65;
    st.uo = Math.round(m < 55 ? 5 : perf ? 45 : m >= 62 ? 25 : 12);
    st.mental = m < 55 ? 3 : perf ? 0 : 2;
  }
  function tick(st) {
    var m = MAPst(st);
    if (st.ci >= 2.2 && m >= 65) st.lact = Math.max(1.2, st.lact * 0.8);
    else st.lact = Math.min(12, st.lact + 0.15);
    st.lact = Math.round(st.lact * 10) / 10;
  }
  function reassess(st) {
    var s = st.scn;
    return 'Reassessed: ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', SpO₂ ' + Math.round(st.spo2) + '%, UO ' + st.uo + ' mL/h' +
      (s === 'a' ? (st.relieved ? ', heart sounds crisp, pulsus ' + Math.round(st.paradox) + ' mmHg.' : ', <b>heart sounds muffled</b>, JVD, pulsus paradoxus <b>' + Math.round(st.paradox) + ' mmHg</b> on the art line; CVP ' + Math.round(st.cvp) + ' ≈ PAD ' + Math.round(st.pad) + ' ≈ PAWP ' + Math.round(st.pawp) + ' (equalized).') :
        s === 'b' ? (st.relieved ? ', breath sounds returning on the right, trachea midline.' : ': <b>absent breath sounds on the right</b>, hyperresonant, trachea shifted left, JVD. ETT 23 cm at the lip (unchanged).') :
          (st.relieved ? ', less dyspneic.' : ', JVD, lungs clear, left calf swollen.'));
  }
  var COMMON_WRONG = {
    furosemide: 'High CVP here is a blocked pipe, not fluid overload. A diuretic drops preload and the BP crashes.',
    ntg: 'A vasodilator drops preload and BP: the heart can barely fill as it is.',
    lysis: 'Thrombolysis treats a clot in the PA; it is not this patient\'s problem (and it would make bleeding worse).',
    pert: 'PERT is the pulmonary embolism response team: not this patient\'s problem.'
  };
  var WRONG_A = Object.assign({}, COMMON_WRONG, {
    intubate: 'Avoid if you can: induction and positive pressure cut venous return and can arrest a tamponade patient. If unavoidable: surgeon present, pressor running, ready to open.',
    needle: 'Breath sounds are equal and the airway is quiet: no pneumothorax. This is blood around the heart.',
    pericardio: 'After cardiac surgery the blood is often clotted and localized behind the sternum: a needle rarely drains it and can injure the heart or grafts. The fix is surgical re-exploration.',
    heparin: 'He is bleeding into the mediastinum: no anticoagulation.',
    reexplore: 'Not yet: the surgeon must be called and the team set up first.',
    dobutamine: 'The heart is squeezed, not weak: an inotrope adds little. Support preload and pressure, and get the clot out.',
    cxr: 'A CXR may show a widening mediastinum, but it must not delay calling the surgeon.',
    bag: 'He is breathing on his own (extubated 1 h ago): no ventilator to disconnect.',
    o2: 'SpO₂ is 94%: O₂ is fine, but it doesn\'t fix this shock.'
  });
  var WRONG_B = Object.assign({}, COMMON_WRONG, {
    cxr: 'Don\'t wait for the x-ray: tension pneumothorax is a <b>clinical diagnosis</b>. Every minute of delay risks PEA arrest.',
    peep: 'More PEEP raises intrathoracic pressure further and cuts venous return: worse.',
    sedate: 'This is not dyssynchrony: both peak and plateau rose (stiff chest), and the BP is falling. Find and fix the cause.',
    fluid: 'Fluid may buy a few minutes, but the fix is decompression. Don\'t delay it.',
    norepi: 'A pressor won\'t open the kinked vena cava. Decompress first.',
    pericardio: 'Heart sounds are normal and the right chest is silent: this is air in the pleura, not fluid around the heart.',
    intubate: 'She is already intubated.',
    ctube: 'A chest tube is the definitive fix, but it takes minutes to set up: needle-decompress first in tension.',
    surgeon: 'Call the provider to the bedside, yes, but first separate vent from patient: disconnect and bag.',
    echo: 'No time: a silent hyperresonant side with shock is enough. Decompress.',
    o2: 'Already on FiO₂ 1.0 on the ventilator. Disconnect and bag to find the cause.',
    needle: function (st) { return st.bagged ? 'Almost: confirm in seconds first (listen, feel the trachea, pass a suction catheter), so the needle goes into the right chest.' : 'First disconnect and bag: it tells you in seconds whether the problem is the ventilator or the patient.'; }
  });
  var WRONG_C = Object.assign({}, COMMON_WRONG, {
    lysis: 'Not before the screen: check for absolute contraindications (bleeding, stroke, recent surgery) first.',
    fluid: function (st) { return 'CVP ' + Math.round(st.cvp) + ' with a dilated RV: more volume bows the septum into the LV and the output falls. Give ≤ 500 mL only if the CVP is low.'; },
    intubate: 'Avoid if possible: induction drugs vasodilate and positive pressure raises RV afterload: the RV can collapse into arrest. If unavoidable: pressor running, experts present.',
    cdt: 'Second-line here: catheter-directed therapy is for patients who can\'t get, or fail, systemic lysis (or per PERT where available). This patient has no contraindication.',
    needle: 'Breath sounds are equal: no pneumothorax.',
    pericardio: 'No effusion on echo: this is a pressure-overloaded RV.',
    pert: 'Yes, but not yet: first oxygen and confirm RV strain, start heparin and hold the MAP.',
    cxr: 'A CXR won\'t change the plan in a shocked PE. Bedside echo + ECG confirm RV strain fast.',
    dobutamine: 'Maybe later for a low CI, but first the MAP (norepinephrine) and reperfusion.'
  });
  var STEPS_A = [
    { id: 'tube', label: 'Tube + assess', all: ['ctcheck', 'assess'], ok: ['labs', 'cxr'],
      cue: function (st) { return '68-year-old man, 4 h after CABG ×3, extubated 1 h ago. The mediastinal tube drained 150–180 mL/h, now NOTHING for 45 min. ' + now(st) + ', CVP ' + Math.round(st.cvp) + ' (was 8), UO ' + st.uo + ' mL/h.'; },
      ask: 'The tube stopped draining. What do you do first?',
      why: { ctcheck: 'Tube check: no kinks or dependent loops, but dark clots in the tubing; gentle milking (per protocol) frees 20 mL, then nothing. A tube that stops after heavy drainage, with rising CVP, may be <b>clotted off</b>.', assess: function (st) { return reassess(st) + ' This is <b>tamponade</b> until proven otherwise.'; } },
      okWhy: { labs: 'Labs sent: Hgb, platelets, coags, fibrinogen, ACT, lactate. Finish the bedside check.', cxr: 'CXR ordered (may show a widening mediastinum): don\'t let it delay the call.' } },
    { id: 'call', label: 'Call the surgeon', accept: ['surgeon'], anytime: true, ok: ['labs'],
      cue: function (st) { return 'Equalized pressures, pulsus ' + Math.round(st.paradox) + ' mmHg, ' + now(st) + '.'; },
      ask: 'Who needs to know now?',
      why: 'Post-op tamponade is a <b>surgical emergency</b>: the cardiac surgeon to the bedside STAT, OR alerted. Report: output stopped, CVP 8 → 19, BP falling, pulsus, equalized pressures.' },
    { id: 'bridge', label: 'Bridge', all: ['fluid', 'norepi'], ok: ['labs'],
      cue: function (st) { return 'Surgeon on the way (10 min). ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', UO ' + st.uo + ' mL/h.'; },
      ask: 'How do you keep him alive until then?',
      why: { fluid: 'Volume (crystalloid, or blood if Hgb is low) raises filling pressure so the RA/RV can fill against the clot: a temporary bridge.', norepi: 'Norepinephrine supports MAP and coronary perfusion while the team sets up. No diuretics, no vasodilators.' } },
    { id: 'prep', label: 'Confirm + set up', all: ['echo', 'prep'], ok: ['labs', 'cxr'],
      cue: function (st) { return 'Surgeon at the bedside. ' + now(st) + '.'; },
      ask: 'What does the team need now?',
      why: { echo: 'Bedside echo: clot behind the sternum compressing the RA and RV, diastolic collapse. Confirms tamponade (but a negative TTE doesn\'t exclude a localized clot).', prep: 'Set up for re-exploration: blood products ready (crossmatch), consent per team, OR alerted, <b>open-chest tray at the bedside</b> in case he arrests first.' } },
    { id: 'open', label: 'Re-exploration', accept: ['reexplore'],
      cue: function (st) { return 'Team and blood ready. ' + now(st) + ', pulsus ' + Math.round(st.paradox) + '.'; },
      why: 'Re-exploration: clot evacuated, a bleeding graft side-branch tied. The heart fills again: CVP falls, BP and output rebound within minutes.' },
    { id: 'after', label: 'Reassess', all: ['assess', 'labs'],
      cue: function (st) { return 'Back from the OR. ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', CI ' + st.ci.toFixed(1) + '.'; },
      ask: 'How do you know it worked?',
      why: { assess: function (st) { return reassess(st); }, labs: function (st) { return 'Lactate ' + st.lact.toFixed(1) + ' (clearing), Hgb 9.4, coags corrected. Chest tube draining 60 mL/h of thin blood: keep it patent and trend it.'; } } }
  ];
  var STEPS_B = [
    { id: 'dope', label: 'Disconnect + bag', accept: ['bag'],
      cue: function (st) { return '54-year-old woman with ARDS on volume control (Vt 400 mL, PEEP 12). A right subclavian line was placed 20 min ago. High-pressure alarm: Ppeak ' + Math.round(st.ppk) + ' (was 30), Pplat ' + Math.round(st.pplat) + ' (was 24), SpO₂ ' + Math.round(st.spo2) + '%, ' + now(st) + '.'; },
      ask: 'The ventilator is alarming. First move?',
      why: 'Disconnect and <b>hand-bag with 100% O₂</b>: it separates a ventilator problem from a patient problem (DOPE: Displacement, Obstruction, Pneumothorax, Equipment). The bag is <b>stiff</b>: the problem is in the patient.' },
    { id: 'find', label: 'Find the cause', all: ['assess', 'suction'], ok: ['surgeon'],
      cue: function (st) { return 'Bagging is hard. SpO₂ ' + Math.round(st.spo2) + '%, ' + now(st) + '.'; },
      ask: 'Displacement? Obstruction? Pneumothorax?',
      why: { assess: function (st) { return reassess(st) + ' Not displaced: this is a <b>tension pneumothorax</b>.'; }, suction: 'Suction catheter passes freely, few secretions: the tube is <b>not obstructed</b>.' },
      okWhy: { surgeon: 'Provider called to the bedside STAT with the needle-decompression and chest-tube kits.' } },
    { id: 'needle', label: 'Decompress', accept: ['needle'],
      cue: function (st) { return 'Right chest silent, trachea shifting left. ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%.'; },
      ask: 'What now?',
      why: 'Needle decompression by the provider, right now: 4th/5th ICS just anterior to the midaxillary line (preferred in adults, ATLS 10th and 11th ed.) or 2nd ICS midclavicular line (classic site, still accepted). A <b>rush of air</b>; venous return restored.' },
    { id: 'tube', label: 'Chest tube', accept: ['ctube'],
      cue: function (st) { return 'Decompressed: ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%. The needle is a temporary fix.'; },
      why: 'Chest tube (4th/5th ICS, mid-axillary "safe triangle") to a drainage system at −20 cmH₂O suction: the <b>definitive</b> treatment. On a ventilator, a pneumothorax always needs a tube.' },
    { id: 'check', label: 'Check the system', all: ['ctcheck', 'cxr'],
      cue: function (st) { return 'Tube in and connected. ' + now(st) + ', Ppeak ' + Math.round(st.ppk) + '.'; },
      ask: 'What do you check?',
      why: { ctcheck: 'Tidaling present; <b>bubbling in the water seal</b> with each ventilator breath = air leak from the lung (expected now); connections taped; unit upright below the chest; no dependent loops; dressing occlusive.', cxr: 'CXR: tube in place, lung re-expanded, central line tip at the cavoatrial junction.' } },
    { id: 'vent', label: 'Re-check the vent', accept: ['labs'], ok: ['assess'],
      cue: function (st) { return 'Ppeak ' + Math.round(st.ppk) + ', Pplat ' + Math.round(st.pplat) + ', SpO₂ ' + Math.round(st.spo2) + '%.'; },
      ask: 'Is ventilation OK now?',
      why: function (st) { return 'ABG: pH 7.33, PaCO₂ 46, PaO₂ 82 on FiO₂ 0.7: wean FiO₂; Pplat ' + Math.round(st.pplat) + ' (keep ≤ 30). Lactate ' + st.lact.toFixed(1) + ' clearing.'; },
      okWhy: { assess: function (st) { return reassess(st); } } }
  ];
  var STEPS_C = [
    { id: 'o2', label: 'Oxygen', accept: ['o2'], ok: ['labs'],
      cue: function (st) { return '46-year-old woman, 3 days after a 14-hour flight, on oral contraceptives. Sudden dyspnea and syncope. ' + now(st) + ' for 20 min, SpO₂ ' + Math.round(st.spo2) + '% on room air, RR ' + Math.round(st.rr) + ', JVD, lungs clear, swollen left calf.'; },
      why: 'O₂ (high-flow nasal cannula) to SpO₂ ≥ 90%. Avoid intubation if at all possible.',
      okWhy: { labs: 'Labs sent: troponin, BNP, lactate, CBC, coags, fibrinogen, type and screen.' } },
    { id: 'rv', label: 'Confirm RV strain', all: ['ecg', 'echo'], ok: ['labs'],
      cue: function (st) { return 'On HFNC: SpO₂ ' + Math.round(st.spo2) + '%, ' + now(st) + '.'; },
      ask: 'Too unstable for CT. How do you confirm?',
      why: { ecg: '12-lead: sinus tachycardia, <b>S1Q3T3</b>, incomplete RBBB, T inversion V1–V3: RV strain.', echo: 'Bedside echo: <b>dilated RV</b> (RV:LV &gt; 1), McConnell sign, <b>D-shaped septum</b>, no effusion. In a shocked patient this is enough to treat as high-risk PE.' } },
    { id: 'hep', label: 'Anticoagulate', accept: ['heparin'], anytime: true, ok: ['labs'],
      cue: function (st) { return 'High-risk (massive) PE. ' + now(st) + '.'; },
      ask: 'Which drug, right now?',
      why: 'Unfractionated heparin 80 units/kg bolus, then 18 units/kg/h: preferred while lysis or a procedure is possible (short half-life, reversible).' },
    { id: 'map', label: 'Hold the MAP', accept: ['norepi'], ok: ['labs'],
      cue: function (st) { return now(st) + ', CVP ' + Math.round(st.cvp) + ', CI ' + st.ci.toFixed(1) + '.'; },
      ask: 'MAP is low. Fluid or pressor?',
      why: 'Norepinephrine: raises MAP and RV coronary perfusion pressure. With CVP 18 and a dilated RV, a big bolus would make the septal shift worse.' },
    { id: 'pert', label: 'Call PERT', accept: ['pert'], ok: ['labs'],
      cue: function (st) { return 'On norepinephrine: ' + now(st) + '.'; },
      ask: 'Who decides reperfusion?',
      why: 'PE Response Team (ICU, cardiology, pulmonary, interventional, cardiac surgery): decides reperfusion fast, together.' },
    { id: 'screen', label: 'Lysis screen', accept: ['screen'], ok: ['labs'],
      cue: function () { return 'PERT: high-risk PE, recommends systemic thrombolysis if no contraindication.'; },
      why: 'Screen: no stroke or intracranial bleed ever, no surgery or trauma in 3 weeks, no active bleeding, not pregnant, BP not severely high. <b>No absolute contraindication.</b>' },
    { id: 'lysis', label: 'Reperfuse', accept: ['lysis'],
      cue: function (st) { return 'Cleared for lysis. ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%.'; },
      why: '<b>Alteplase 100 mg IV over 2 h</b>. Heparin: many US protocols pause UFH during the alteplase and restart when aPTT &lt; 2× normal (labeling); ESC 2019 allows continuing it. Follow your protocol. Within the hour: BP up, HR down, CVP falling.' },
    { id: 'watch', label: 'Bleeding watch', all: ['neuro', 'labs'],
      cue: function (st) { return 'Alteplase finished. ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%.'; },
      ask: 'What do you monitor now?',
      why: { neuro: 'Neuro checks + vitals every 15 min (headache, new deficit = stop, CT); all sites for bleeding; no IM or arterial sticks.', labs: function (st) { return 'Lactate ' + st.lact.toFixed(1) + ' (clearing), aPTT for restarting heparin, fibrinogen, Hgb.'; } } }
  ];
  var CT_T = { key: 'ct', label: 'Chest tube', unit: 'mL/h', calc: function (v) { return v.ctOn ? v.ct : null; } };
  var PPK_T = { key: 'ppk', label: 'Ppeak', unit: 'cmH₂O', calc: function (v) { return v.vent ? v.ppk : null; } };
  D.sim = {
    ranges: RANGES,
    monitor: { extras: ['pp', PDX_T, CT_T, PPK_T, 'lact'], hemo: { title: 'Lines', keys: ['cvp', PAD_T, 'pawp', 'ci'] }, title: 'Obstructive shock simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Obstructive shock simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Post-CABG tamponade', sub: 'tube stopped', bag: 'LR', start: '68-year-old man, 4 h after CABG: chest tube output 180 → 0 mL/h, CVP 8 → 19, BP 84/70, HR 128.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>' + now(st) + ', CVP ' + Math.round(st.cvp) + ', pulsus ' + Math.round(st.paradox) + ' mmHg, lactate ' + st.lact.toFixed(1) + '.</b> <b>Take-home:</b> a chest tube that stops after heavy drainage + rising CVP + falling BP = tamponade. Call the surgeon, bridge with volume and a pressor, no diuretics, re-explore.'; } },
      { id: 'b', label: 'Vent: tension PTX', sub: 'high pressures', bag: 'NS', start: '54-year-old woman with ARDS on the ventilator, 20 min after a right subclavian line: Ppeak 52, Pplat 40, SpO₂ 82%, BP 76/50.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, Ppeak ' + Math.round(st.ppk) + '.</b> <b>Take-home:</b> high peak AND plateau + silent side + shock = tension PTX. Disconnect and bag, confirm in seconds, needle now (no x-ray first), then a chest tube and a system check.'; } },
      { id: 'c', label: 'Massive PE', sub: 'high risk', bag: 'NS', start: '46-year-old woman after a long flight: syncope, BP 78/52 for 20 min, SpO₂ 84%, JVD, clear lungs.', steps: STEPS_C, wrong: WRONG_C,
        summary: function (st) { return '<b>' + now(st) + ', CVP ' + Math.round(st.cvp) + ', SpO₂ ' + Math.round(st.spo2) + '%, lactate ' + st.lact.toFixed(1) + '.</b> <b>Take-home:</b> high-risk PE = O₂, confirm RV strain at the bedside, heparin, norepinephrine (not big fluids), PERT, lysis screen, alteplase 100 mg over 2 h, then neuro and bleeding checks.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Assess: heart + breath sounds, JVD', short: 'assess', icon: 'steth', kind: 'test' },
      { id: 'ctcheck', label: 'Check the chest tube / system', short: 'tube check', icon: 'tube', kind: 'test', enabled: function (s) { return s.scn !== 'b' || s.tube; } },
      { id: 'labs', label: 'Labs / ABG / lactate', short: 'labs', icon: 'flask', kind: 'test' },
      { id: 'o2', label: 'O₂: high-flow nasal cannula', short: 'O₂', icon: 'lungs', kind: 'test', enabled: function (s) { return !s.o2; } },
      { id: 'ecg', label: '12-lead ECG', short: '12-lead', icon: 'ecg', kind: 'test', enabled: function (s) { return !s.ecg; } },
      { id: 'echo', label: 'Bedside echo / POCUS', short: 'echo', icon: 'heart', kind: 'test', enabled: function (s) { return !s.echo; } },
      { id: 'cxr', label: 'Portable chest x-ray', short: 'CXR', icon: 'lungs', kind: 'test', enabled: function (s) { return !s.cxr; } },
      { id: 'surgeon', label: 'Call surgeon / provider STAT', short: 'call', icon: 'phone', kind: 'test', enabled: function (s) { return !s.called; } },
      { id: 'pert', label: 'Activate PERT', short: 'PERT', icon: 'phone', kind: 'test', enabled: function (s) { return !s.pertOn; } },
      { id: 'fluid', label: 'Fluid bolus 500 mL', short: '500 mL', icon: 'drop', kind: 'fluid' },
      { id: 'norepi', label: 'Norepinephrine to MAP ≥ 65', short: 'norepinephrine', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.ne; } },
      { id: 'dobutamine', label: 'Dobutamine 5 mcg/kg/min', short: 'dobutamine', icon: 'heart', kind: 'blood', enabled: function (s) { return !s.dobu; } },
      { id: 'furosemide', label: 'Furosemide 40 mg IV', short: 'furosemide', icon: 'drop', kind: 'fluid' },
      { id: 'ntg', label: 'Nitroglycerin IV', short: 'nitroglycerin', icon: 'syringe', kind: 'blood' },
      { id: 'bag', label: 'Disconnect + bag (100% O₂)', short: 'bag', icon: 'hand', kind: 'key', enabled: function (s) { return !s.bagged; } },
      { id: 'suction', label: 'Pass a suction catheter', short: 'suction', icon: 'tube', kind: 'test', enabled: function (s) { return !s.sx; } },
      { id: 'peep', label: 'Increase PEEP', short: '↑ PEEP', icon: 'gauge', kind: 'blood' },
      { id: 'sedate', label: 'Sedate + paralyze', short: 'paralyze', icon: 'syringe', kind: 'blood' },
      { id: 'intubate', label: 'Intubate', short: 'intubate', icon: 'lungs', kind: 'blood', enabled: function (s) { return !s.vent; } },
      { id: 'needle', label: 'Needle decompression (provider)', short: 'needle', icon: 'needle', kind: 'key', enabled: function (s) { return !s.needled; } },
      { id: 'ctube', label: 'Chest tube insertion (provider)', short: 'chest tube', icon: 'tube', kind: 'key', enabled: function (s) { return !s.tube; } },
      { id: 'pericardio', label: 'Pericardiocentesis (provider)', short: 'pericardiocentesis', icon: 'syringe', kind: 'key', enabled: function (s) { return !s.peri; } },
      { id: 'prep', label: 'Set up re-exploration / open-chest tray', short: 'set up OR', icon: 'scalpel', kind: 'test', enabled: function (s) { return !s.prepped; } },
      { id: 'reexplore', label: 'Surgical re-exploration', short: 're-exploration', icon: 'scalpel', kind: 'key', enabled: function (s) { return !s.reex; } },
      { id: 'heparin', label: 'Heparin bolus + infusion', short: 'heparin', icon: 'clot', kind: 'blood', enabled: function (s) { return !s.hep; } },
      { id: 'screen', label: 'Lysis contraindication screen', short: 'lysis screen', icon: 'list', kind: 'test', enabled: function (s) { return !s.screened; } },
      { id: 'lysis', label: 'Alteplase 100 mg over 2 h', short: 'alteplase', icon: 'bolt', kind: 'key', enabled: function (s) { return !s.lysed; } },
      { id: 'cdt', label: 'Catheter-directed therapy', short: 'CDT', icon: 'heart', kind: 'key', enabled: function (s) { return !s.lysed; } },
      { id: 'neuro', label: 'Neuro + bleeding checks q15 min', short: 'neuro checks', icon: 'brain', kind: 'test' }
    ],
    init: function (s) {
      var st;
      if (s.id === 'a') st = { scn: 'a', sbp: 84, dbp: 70, hr: 128, spo2: 94, rr: 24, cvp: 19, pad: 20, pawp: 19, ci: 1.6, lact: 3.6, paradox: 20, ecgAmp: 0.7, alt: 0, ct: 0, ctOn: true, vent: false, ppk: 0, pplat: 0, trach: 0 };
      else if (s.id === 'b') st = { scn: 'b', sbp: 76, dbp: 50, hr: 134, spo2: 82, rr: 22, cvp: 20, pad: 14, pawp: 10, ci: 1.8, lact: 3.2, paradox: 14, ecgAmp: 1, alt: 0, ct: 0, ctOn: false, vent: true, ppk: 52, pplat: 40, trach: 0.7 };
      else st = { scn: 'c', sbp: 78, dbp: 52, hr: 126, spo2: 84, rr: 32, cvp: 18, pad: 26, pawp: 7, ci: 1.7, lact: 4.2, paradox: 6, ecgAmp: 1, alt: 0, ct: 0, ctOn: false, vent: false, ppk: 0, pplat: 0, trach: 0 };
      Object.assign(st, { t: 0, relieved: false, o2: s.id === 'b', ecg: false, echo: false, cxr: false, called: false, pertOn: false, ne: false, dobu: false, bagged: false, sx: false, needled: false, tube: false, peri: false, prepped: false, reex: false, hep: false, screened: false, lysed: false, fluid: 0, furo: false, labs: 0, neuroN: 0 });
      settle(st); st.lact0 = st.lact;
      return st;
    },
    act: function (st, id) {
      var s = st.scn, msg = '', sev = 'info';
      var T = { assess: 3, ctcheck: 3, labs: 15, o2: 2, ecg: 5, echo: 8, cxr: 15, surgeon: 5, pert: 5, fluid: 10, norepi: 8, dobutamine: 10, furosemide: 10, ntg: 5, bag: 1, suction: 1, peep: 2, sedate: 3, intubate: 15, needle: 2, ctube: 15, pericardio: 20, prep: 15, reexplore: 60, heparin: 5, screen: 5, lysis: 120, cdt: 90, neuro: 5 };
      st.t += T[id] || 2;
      if (id === 'assess') { msg = reassess(st); }
      else if (id === 'ctcheck') {
        if (s === 'a' && !st.relieved) { msg = 'Chest tube: no kinks or loops; dark clots in the tubing. Gentle milking frees 20 mL, then nothing. Output 0 mL/h.'; sev = 'severe'; }
        else if (s === 'b' && st.tube) { msg = 'Tidaling present; bubbling in the water seal with each breath (air leak from the lung); connections taped; unit below the chest; −20 cmH₂O.'; sev = 'normal'; }
        else if (s === 'a') { msg = 'New chest tubes patent, draining ' + st.ct + ' mL/h of thin blood.'; sev = 'normal'; }
        else { msg = 'No chest tube in place.'; }
      } else if (id === 'labs') {
        st.labs += 1;
        msg = s === 'a' ? 'Labs: Hgb ' + (st.relieved ? '9.4' : '8.6') + ', platelets 112, INR 1.4, fibrinogen 180, lactate ' + st.lact.toFixed(1) + '.' : s === 'b' ? 'ABG: pH ' + (st.relieved ? '7.33, PaCO₂ 46, PaO₂ 82' : '7.21, PaCO₂ 62, PaO₂ 52') + ' on FiO₂ ' + (st.relieved ? '0.7' : '1.0') + '; lactate ' + st.lact.toFixed(1) + '.' :
          'Labs: troponin ↑, BNP ↑, lactate ' + st.lact.toFixed(1) + ', D-dimer ↑, fibrinogen ' + (st.lysed ? '210' : '320') + ', Hgb 12.6.';
        sev = st.lact >= 4 ? 'severe' : st.lact >= 2 ? 'moderate' : 'normal';
      } else if (id === 'o2') {
        st.o2 = true; add(st, { spo2: s === 'c' ? 6 : 2 }); msg = 'HFNC 50 L/min, FiO₂ 0.8: SpO₂ ' + Math.round(st.spo2) + '%.'; sev = 'normal';
      } else if (id === 'ecg') {
        st.ecg = true; msg = s === 'c' ? '12-lead: sinus tach, <b>S1Q3T3</b>, incomplete RBBB, T inversion V1–V3.' : s === 'a' ? '12-lead: sinus tach, low-voltage QRS.' : '12-lead: sinus tach.'; sev = s === 'c' ? 'severe' : 'info';
      } else if (id === 'echo') {
        st.echo = true; msg = s === 'c' ? 'Echo: dilated RV, McConnell sign, D-shaped septum, no effusion.' : s === 'a' ? 'Echo: clot behind the sternum compressing the RA/RV, diastolic collapse.' : 'POCUS: no lung sliding on the right.'; sev = 'severe';
      } else if (id === 'cxr') {
        st.cxr = true; msg = s === 'a' ? 'CXR: widened mediastinum.' : s === 'b' ? (st.tube ? 'CXR: tube in place, lung re-expanded.' : 'CXR taken 15 min later: large right tension pneumothorax (the delay cost 15 minutes).') : 'CXR: clear lungs.';
        sev = s === 'b' && !st.tube ? 'critical' : 'info';
        if (s === 'b' && !st.relieved) add(st, { sbp: -8, dbp: -6, spo2: -4 });
      } else if (id === 'surgeon') {
        st.called = true; msg = s === 'a' ? 'Cardiac surgeon notified: coming to the bedside; OR alerted.' : 'Provider at the bedside.'; sev = 'normal';
      } else if (id === 'pert') {
        st.pertOn = true; msg = 'PERT activated: high-risk PE; recommends systemic lysis if no contraindication.'; sev = 'normal';
      } else if (id === 'fluid') {
        st.fluid += 500;
        if (st.relieved) { add(st, { cvp: 2 }); msg = '+500 mL: CVP ' + Math.round(st.cvp) + '. No longer needed.'; }
        else if (s === 'c') { add(st, { cvp: 3, sbp: -2, ci: -0.1 }); msg = '+500 mL: CVP ' + Math.round(st.cvp) + ', no BP gain: the RV is over-stretched.'; sev = 'severe'; }
        else { add(st, { sbp: 8, dbp: 4, cvp: 2, ci: 0.15, paradox: -2 }); msg = '+500 mL: ' + now(st) + ', CVP ' + Math.round(st.cvp) + '. A bridge, not a fix.'; sev = 'moderate'; }
      } else if (id === 'norepi') {
        st.ne = true; add(st, { sbp: 12, dbp: 8, hr: 2 }); msg = 'Norepinephrine titrated: ' + now(st) + '.'; sev = MAPst(st) >= 65 ? 'normal' : 'moderate';
      } else if (id === 'dobutamine') {
        st.dobu = true; add(st, { ci: s === 'c' ? 0.2 : 0.05, hr: 6, sbp: -2, dbp: -3 }); msg = 'Dobutamine: CI ' + st.ci.toFixed(1) + ', ' + now(st) + '.';
      } else if (id === 'furosemide') {
        st.furo = true; add(st, { sbp: -12, dbp: -8, cvp: -2, ci: -0.25 }); msg = 'Furosemide: ' + now(st) + ', CI ' + st.ci.toFixed(1) + '. Preload fell.'; sev = 'critical';
      } else if (id === 'ntg') {
        add(st, { sbp: -14, dbp: -9, cvp: -2, ci: -0.2 }); msg = 'Nitroglycerin: ' + now(st) + '. Stop it.'; sev = 'critical';
      } else if (id === 'bag') {
        st.bagged = true; msg = s === 'b' ? 'Disconnected, bagging 100% O₂: the bag is <b>stiff</b>; SpO₂ ' + Math.round(st.spo2) + '%.' : 'No ventilator to disconnect.'; sev = s === 'b' ? 'severe' : 'info';
      } else if (id === 'suction') {
        st.sx = true; msg = s === 'b' ? 'Suction catheter passes easily; scant secretions.' : 'Not intubated: suction as needed.';
      } else if (id === 'peep') {
        if (s === 'b') { add(st, { sbp: -8, dbp: -5, ppk: 4, pplat: 4, spo2: -2 }); msg = 'PEEP ↑: ' + now(st) + ', Ppeak ' + Math.round(st.ppk) + '. Worse.'; sev = 'critical'; } else msg = 'Not ventilated.';
      } else if (id === 'sedate') {
        if (st.vent) { add(st, { sbp: -10, dbp: -6 }); msg = 'Sedated + paralyzed: ' + now(st) + '; pressures unchanged.'; sev = 'severe'; } else msg = 'Not intubated: no paralysis.';
      } else if (id === 'intubate') {
        st.vent = true; st.ppk = 30; st.pplat = 22; st.spo2 = Math.max(st.spo2, 92);
        add(st, st.relieved ? { sbp: -8, dbp: -5 } : { sbp: -20, dbp: -14, ci: -0.3 }); msg = 'Intubated: induction + positive pressure: ' + now(st) + '.'; sev = st.relieved ? 'moderate' : 'critical';
      } else if (id === 'needle') {
        st.needled = true;
        if (s === 'b' && !st.relieved) { st.relieved = true; setv(st, { sbp: 104, dbp: 64, hr: 112, spo2: 90, cvp: 10, pad: 13, pawp: 10, ci: 2.5, ppk: 36, pplat: 28, paradox: 6, trach: 0 }); msg = 'Needle decompression, right: <b>rush of air</b>. ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, Ppeak ' + Math.round(st.ppk) + '.'; sev = 'normal'; }
        else { msg = 'No air on decompression: no pneumothorax. A needle can create one.'; sev = 'severe'; }
      } else if (id === 'ctube') {
        st.tube = true;
        if (s === 'b') { if (!st.relieved) { st.relieved = true; setv(st, { sbp: 104, dbp: 64, hr: 112, cvp: 10, pad: 13, pawp: 10, ci: 2.5, paradox: 6, trach: 0 }); } setv(st, { spo2: 94, ppk: 31, pplat: 25, ctOn: true, ct: 30 }); msg = 'Right chest tube to −20 cmH₂O: air leak bubbling, 30 mL serosanguinous. SpO₂ ' + Math.round(st.spo2) + '%, Ppeak ' + Math.round(st.ppk) + '.'; sev = 'normal'; }
        else { msg = 'Chest tube placed: no air, no fluid. Not this patient\'s problem.'; sev = 'severe'; }
      } else if (id === 'pericardio') {
        st.peri = true;
        if (s === 'a' && !st.relieved) { add(st, { sbp: 2 }); msg = 'Needle: 10 mL, then a dry tap: the blood is clotted and localized. No improvement.'; sev = 'severe'; }
        else { msg = 'No effusion: dry tap.'; sev = 'severe'; }
      } else if (id === 'prep') {
        st.prepped = true; msg = s === 'a' ? '4 units crossmatched, OR ready, open-chest tray at the bedside.' : 'Not indicated.';
      } else if (id === 'reexplore') {
        st.reex = true;
        if (s === 'a') { st.relieved = true; setv(st, { sbp: 118, dbp: 70, hr: 104, cvp: 10, pad: 13, pawp: 11, ci: 2.6, paradox: 6, ecgAmp: 1, ct: 60 }); msg = 'Re-exploration: 400 mL of clot evacuated, a bleeding graft side-branch tied. ' + now(st) + ', CVP ' + Math.round(st.cvp) + ', CI ' + st.ci.toFixed(1) + '.'; sev = 'normal'; }
        else { msg = 'No surgical indication.'; sev = 'severe'; }
      } else if (id === 'heparin') {
        st.hep = true; msg = s === 'a' ? 'Heparin in a bleeding post-op patient: more mediastinal bleeding.' : 'UFH 80 units/kg bolus, 18 units/kg/h; aPTT in 6 h.'; sev = s === 'a' ? 'critical' : 'normal';
      } else if (id === 'screen') {
        st.screened = true; msg = s === 'c' ? 'Screen: no absolute contraindication.' : 'Screen done.'; sev = 'normal';
      } else if (id === 'lysis' || id === 'cdt') {
        st.lysed = true;
        if (s === 'c') { st.relieved = true; setv(st, { sbp: 108, dbp: 66, hr: 104, spo2: 93, cvp: 11, pad: 20, pawp: 9, ci: 2.5 }); msg = (id === 'lysis' ? 'Alteplase 100 mg over 2 h' : 'Catheter-directed therapy') + ': ' + now(st) + ', SpO₂ ' + Math.round(st.spo2) + '%, CVP ' + Math.round(st.cvp) + '.'; sev = 'normal'; }
        else { add(st, { sbp: -6, dbp: -4 }); msg = 'Lytic given without a clot to dissolve: bleeding.'; sev = 'critical'; }
      } else if (id === 'neuro') {
        st.neuroN += 1; msg = 'GCS 15, pupils equal and reactive, no headache; IV sites dry, no bleeding.'; sev = 'normal';
      }
      tick(st); settle(st);
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var m = MAPst(st), cold = st.ci < 2.2 || m < 65, s = st.scn;
      var vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.vent ? 22 : st.rr, pleth: cold ? 0.35 : 0.8, rhythm: 'sinus', rhythmLabel: '', lead: 'II', st: 0,
        paradox: st.paradox, ecgAmp: st.ecgAmp, alternans: st.alt, uo: st.uo, lact: st.lact, cvp: st.cvp, pad: st.pad, pawp: st.pawp, ci: st.ci, ct: st.ct, ctOn: st.ctOn, ppk: st.ppk, vent: st.vent };
      var p = { pallor: cold ? 0.7 : 0.25, mottle: st.ci < 1.8 ? 0.3 : 0, sweat: cold ? 0.7 : 0.2, cyan: st.spo2 < 88 ? 0.5 : 0, mental: st.mental,
        neck: st.cvp > 14 ? 0.9 : st.cvp > 9 ? 0.45 : 0.1, crackles: 0, edema: 0, urine: Math.min(0.9, 0.12 + st.uo / 200), conc: st.uo > 35 ? 0.3 : 0.7, rr: vt.rr, trachea: st.trach };
      var alerts = [];
      if (m < 65) alerts.push({ sev: 'critical', text: 'MAP ' + m + ' &lt; 65: ' + (st.relieved ? 'titrate the pressor.' : '<b>relieve the obstruction</b>; bridge with ' + (s === 'c' ? 'norepinephrine' : 'volume + norepinephrine') + '.') });
      if (s === 'a' && !st.relieved) alerts.push({ sev: 'critical', text: 'Chest tube output stopped + CVP ' + Math.round(st.cvp) + ' + BP ↓: <b>tamponade</b> until proven otherwise. Call the surgeon.' });
      if (s === 'b' && st.ppk > 40) alerts.push({ sev: 'critical', text: 'Ppeak ' + Math.round(st.ppk) + ', Pplat ' + Math.round(st.pplat) + ': both high + shock = <b>tension pneumothorax?</b> Disconnect, bag, decompress.' });
      if (s === 'c' && !st.relieved) alerts.push({ sev: 'critical', text: 'SBP &lt; 90 for ≥ 15 min with RV strain = <b>high-risk PE</b>: heparin + reperfusion.' });
      if (st.paradox > 10 && !st.vent) alerts.push({ sev: 'severe', text: 'Pulsus paradoxus ' + Math.round(st.paradox) + ' mmHg (&gt; 10).' });
      if (st.spo2 < 90) alerts.push({ sev: 'critical', text: 'SpO₂ ' + Math.round(st.spo2) + '%: O₂' + (s === 'b' ? ', bag 100%' : '') + '.' });
      if (st.furo) alerts.push({ sev: 'critical', text: 'Diuretic given in obstructive shock: preload ↓. Notify; support volume.' });
      if (s === 'c' && st.fluid > 500) alerts.push({ sev: 'severe', text: 'More than 500 mL in PE with CVP ' + Math.round(st.cvp) + ': stop fluids, septal shift.' });
      if (st.lysed && s === 'c') alerts.push({ sev: 'info', text: 'After lysis: neuro checks + vitals q15 min, bleeding precautions, no IM or arterial sticks.' });
      if (st.tube && s === 'b') alerts.push({ sev: 'info', text: 'Chest tube: keep unclamped, below the chest, no dependent loops.' });
      if (st.relieved && !cold) alerts.push({ sev: 'normal', text: 'Obstruction relieved: output restored. Trend lactate, UO, CVP.' });
      return {
        vitals: vt, patient: p, alerts: alerts,
        labs: [
          { label: 'Lactate', value: st.lact.toFixed(1), dir: 'high', sev: st.lact >= 4 ? 'critical' : st.lact >= 2 ? 'severe' : 'normal' },
          { label: 'CVP', value: Math.round(st.cvp) + ' mmHg', dir: 'high', sev: st.cvp > 15 ? 'critical' : st.cvp > 8 ? 'moderate' : 'normal' },
          { label: 'Pulsus', value: Math.round(st.paradox) + ' mmHg', dir: 'high', sev: st.paradox > 10 ? 'severe' : 'normal' },
          { label: s === 'b' ? 'Ppeak' : s === 'a' ? 'Chest tube' : 'SpO₂', value: s === 'b' ? Math.round(st.ppk) + ' cmH₂O' : s === 'a' ? st.ct + ' mL/h' : Math.round(st.spo2) + '%', sev: s === 'b' ? (st.ppk > 40 ? 'critical' : 'normal') : s === 'a' ? (st.relieved ? 'normal' : 'critical') : (st.spo2 < 90 ? 'critical' : 'normal') }
        ],
        totals: [{ label: 'elapsed', value: st.t + ' min' }, { label: 'fluid', value: st.fluid + ' mL' }, { label: 'block', value: st.relieved ? 'relieved' : 'present' }]
      };
    },
    checks: [
      { label: 'MAP ≥ 65', hint: 'Bridge: volume (not PE) + norepinephrine', test: function (vv) { return kit().map(vv) >= 65; } },
      { label: 'Obstruction relieved', hint: function (vv, st) { return st.scn === 'a' ? 'Surgeon: re-exploration' : st.scn === 'b' ? 'Needle, then chest tube' : 'Heparin + reperfusion'; }, test: function (vv, st) { return st.relieved; } },
      { label: 'CVP falling (≤ 12)', hint: function (vv, st) { return 'CVP ' + Math.round(st.cvp); }, test: function (vv, st) { return st.cvp <= 12; } },
      { label: 'CI ≥ 2.2', hint: function (vv, st) { return 'CI ' + st.ci.toFixed(1) + ' L/min/m²'; }, test: function (vv, st) { return st.ci >= 2.2; } },
      { label: 'SpO₂ ≥ 90%', hint: 'O₂; fix the cause', test: function (vv) { return vv.spo2 >= 90; } },
      { label: 'Pulsus ≤ 10', hint: function (vv, st) { return 'Pulsus ' + Math.round(st.paradox) + ' mmHg'; }, test: function (vv, st) { return st.paradox <= 10; } },
      { label: 'Lactate clearing', hint: function (vv, st) { return st.labs ? 'Lactate ' + st.lact.toFixed(1) : 'Draw labs to trend'; }, test: function (vv, st) { return st.labs ? st.lact <= st.lact0 * 0.9 || st.lact < 2 : null; } },
      { label: 'No diuretic / vasodilator', hint: 'They drop preload', test: function (vv, st) { return st.furo ? false : null; } }
    ]
  };

  /* ---------- 10) quiz ---------- */
  D.quiz = [
    { tag: 'Beck triad', plan: [TP.tamp, TP.hemo],
      q: 'Which set of findings is Beck triad, the classic sign of acute cardiac tamponade?',
      options: ['Hypotension, jugular venous distension, muffled heart sounds', 'Hypertension, bradycardia, irregular respirations', 'Hypotension, tachycardia, crackles with an S3', 'Tracheal deviation, absent breath sounds, hypotension'], answer: 0,
      why: 'Fluid around the heart limits filling (hypotension), backs blood up into the veins (JVD) and dampens sound transmission (muffled heart sounds). Hypertension + bradycardia + irregular respirations is Cushing triad (↑ ICP); crackles + S3 is LV failure; tracheal deviation + absent breath sounds is tension pneumothorax.' },
    { tag: 'Pulsus paradoxus', plan: [TP.tamp, TP.hemo],
      q: 'While slowly deflating a BP cuff, the nurse first hears Korotkoff sounds only during expiration at 128 mmHg, and hears them with every beat at 106 mmHg. What does this mean?',
      options: ['Pulsus paradoxus of 22 mmHg', 'A normal respiratory variation in systolic pressure of 22 mmHg', 'Pulsus alternans from severe left ventricular failure', 'An auscultatory gap caused by a poorly fitted cuff'], answer: 0,
      why: 'Pulsus paradoxus = the difference between the first sounds (expiration only) and sounds with every beat: 128 − 106 = 22 mmHg. More than 10 mmHg is abnormal: tamponade (also severe asthma, COPD, massive PE).' },
    { tag: 'Post-op tamponade', plan: [TP.csurg, TP.tamp, TP.emerg, TP.mCt],
      q: 'Four hours after CABG, mediastinal chest tube output falls from 160 mL/h to 10 mL/h. CVP has risen from 9 to 19 mmHg, BP is 86/72 and HR 126. What is the nurse\'s PRIORITY?',
      options: ['Notify the cardiac surgeon immediately and prepare for re-exploration', 'Give furosemide 40 mg IV for the rising CVP', 'Document that the bleeding has stopped and decrease the chest tube suction', 'Increase the norepinephrine and recheck in 1 hour'], answer: 0,
      why: 'A sudden stop after heavy drainage, with rising CVP and falling BP, means blood is collecting around the heart (clotted tube): post-op tamponade, a surgical emergency. Diuretics drop preload; waiting costs the patient.' },
    { type: 'monitor', tag: 'Equalized pressures', plan: [TP.hemo, TP.mHemo, TP.tamp],
      vitals: { hr: 128, sbp: 84, dbp: 70, spo2: 94, rr: 26, cvp: 19, pad: 20, pawp: 19, ci: 1.6 }, extras: ['cvp', 'pad', 'pawp', 'ci'],
      q: 'A patient has these PA catheter values, clear lungs and muffled heart sounds. Which condition do these numbers MOST suggest?',
      options: ['Cardiac tamponade', 'Left ventricular cardiogenic shock', 'Hypovolemic shock', 'Septic shock'], answer: 0,
      why: 'CVP ≈ PA diastolic ≈ PAWP (within ~5 mmHg, all high) = equalization of diastolic pressures: the pericardial pressure sets every chamber\'s filling pressure. LV shock has a PAWP far above the CVP; hypovolemia has low pressures; sepsis has a low SVR.' },
    { tag: 'Tamponade care', plan: [TP.tamp, TP.meds],
      q: 'A patient with a large malignant pericardial effusion has BP 88/70, HR 122 and pulsus paradoxus of 18 mmHg while awaiting pericardiocentesis. Which order should the nurse QUESTION?',
      options: ['Furosemide 40 mg IV now', '0.9% sodium chloride 500 mL bolus', 'Prepare the pericardiocentesis tray and continuous ECG monitoring', 'Bedside echocardiogram'], answer: 0,
      why: 'In tamponade the heart fills only because the venous pressure is high: diuretics (and vasodilators) lower preload and can precipitate arrest. Fluid supports filling as a bridge to drainage.' },
    { tag: 'Pericardiocentesis', plan: [TP.mPeri, TP.emerg],
      q: 'During an echo-guided pericardiocentesis, the monitor suddenly shows ST elevation and frequent PVCs. What does this MOST likely indicate?',
      options: ['The needle is touching the ventricular epicardium', 'The effusion has been completely drained and the heart has re-expanded', 'An acute STEMI unrelated to the pericardiocentesis', 'Normal findings during pericardial drainage'], answer: 0,
      why: 'Needle contact with the myocardium causes ST elevation (injury current) and ectopy: tell the provider at once so the needle is withdrawn. Monitor for ventricular puncture, coronary laceration, pneumothorax and re-accumulation afterward.' },
    { tag: 'Ventilator pressures', plan: [TP.vent, TP.alarm, TP.mVent],
      q: 'A ventilated patient\'s peak inspiratory pressure rises from 30 to 50 cmH₂O and the plateau pressure from 24 to 42 cmH₂O. SpO₂ and BP are falling. What is the MOST likely cause?',
      options: ['Tension pneumothorax', 'Mucus plug in the endotracheal tube', 'Patient biting the endotracheal tube', 'Bronchospasm'], answer: 0,
      why: 'When peak AND plateau rise together, compliance has fallen (lung or chest wall): pneumothorax, mainstem intubation, worsening ARDS. A rising peak with an unchanged plateau means airway resistance (secretions, biting, bronchospasm).' },
    { tag: 'Tension PTX', plan: [TP.pleural, TP.emerg],
      q: 'After a subclavian central line insertion, a patient becomes acutely dyspneic, BP 72/40, SpO₂ 81%, with absent breath sounds and hyperresonance on the right and distended neck veins. Which action should the nurse anticipate FIRST?',
      options: ['Immediate needle decompression of the right chest', 'Portable chest x-ray to confirm the pneumothorax first', 'Chest CT with contrast to look for other injuries', 'A 1 L fluid bolus and recheck in 30 minutes'], answer: 0,
      why: 'Tension pneumothorax is a clinical diagnosis: decompress immediately, then place a chest tube. Waiting for imaging risks PEA arrest.' },
    { tag: 'Needle site', plan: [TP.pleural, TP.ttrauma],
      q: 'According to ATLS, which site is preferred for needle decompression of a tension pneumothorax in an adult?',
      options: ['4th or 5th intercostal space, just anterior to the midaxillary line', '2nd intercostal space immediately lateral to the sternum', '7th intercostal space in the midclavicular line', 'Suprasternal notch'], answer: 0,
      why: 'ATLS prefers the 4th/5th ICS just anterior to the midaxillary line in adults (10th ed.; further supported in the 11th ed.): thinner chest wall, higher success. The 2nd ICS midclavicular line is the classic site, still accepted, and the pediatric site in ATLS. Next to the sternum risks the internal mammary artery; too low risks the liver or spleen.' },
    { tag: 'Chest tube', plan: [TP.mCt, TP.emerg],
      q: 'A patient\'s chest tube becomes disconnected from the drainage unit while repositioning. What should the nurse do FIRST?',
      options: ['Submerge the end of the chest tube 2–3 cm in sterile water (or reconnect a new sterile unit)', 'Clamp the chest tube near the insertion site and leave it clamped until the provider arrives', 'Remove the chest tube and apply a dry gauze dressing', 'Elevate the drainage unit above the level of the chest'], answer: 0,
      why: 'A water seal restores one-way flow (air out, not in). Leaving a tube clamped can cause a tension pneumothorax; the unit must stay below the chest so drainage doesn\'t flow back.' },
    { tag: 'High-risk PE', plan: [TP.pe, TP.shock],
      q: 'Which finding classifies an acute pulmonary embolism as high risk (massive)?',
      options: ['Systolic BP < 90 mmHg for at least 15 minutes, or a vasopressor needed', 'Elevated troponin with a normal blood pressure', 'Right ventricular dilation on CT with a normal blood pressure', 'D-dimer more than 10 times the upper limit of normal'], answer: 0,
      why: 'Hemodynamic instability (sustained hypotension, vasopressor need, obstructive shock or arrest) defines high-risk / massive PE. RV dysfunction plus troponin without hypotension is intermediate-high risk (submassive).' },
    { tag: 'Alteplase', plan: [TP.pe, TP.meds],
      q: 'The provider orders systemic thrombolysis for a patient with high-risk PE and no contraindications. Which alteplase regimen should the nurse anticipate?',
      options: ['100 mg IV infused over 2 hours', '0.9 mg/kg over 60 minutes with 10% as a bolus', '15 mg bolus, then 0.75 mg/kg over 30 minutes, then 0.5 mg/kg over 60 minutes', '2 mg into the catheter, dwell 2 hours'], answer: 0,
      why: 'The standard PE regimen is 100 mg IV over 2 hours (accelerated 0.6 mg/kg over 15 min in cardiac arrest). B is the stroke dose, C the STEMI regimen, D a catheter-clearance dose.' },
    { tag: 'Lysis screen', plan: [TP.pe, TP.mBleed, TP.meds],
      q: 'Which history is an ABSOLUTE contraindication to systemic thrombolysis for pulmonary embolism?',
      options: ['Hemorrhagic stroke 3 years ago', 'Total hip replacement 8 months ago', 'Age 74 years', 'Elevated troponin'], answer: 0,
      why: 'Any prior hemorrhagic stroke is an absolute contraindication (also ischemic stroke within 6 months, CNS tumor, major surgery or trauma within 3 weeks, active bleeding). Remote surgery and age alone are not.' },
    { tag: 'Fluids in PE', plan: [TP.pe, TP.meds, TP.resp],
      q: 'A patient with massive PE has BP 80/54, CVP 19 mmHg and a dilated right ventricle on echo. Which order should the nurse QUESTION?',
      options: ['0.9% sodium chloride 1,000 mL bolus', 'Norepinephrine titrated to MAP ≥ 65 mmHg', 'Unfractionated heparin bolus and infusion', 'High-flow nasal cannula oxygen'], answer: 0,
      why: 'The RV is already overloaded: a large bolus dilates it further, bows the septum into the LV and lowers output. Give ≤ 500 mL only if the CVP is low; norepinephrine, heparin and reperfusion are the priorities.' },
    { type: 'sata', tag: 'RV strain', plan: [TP.pe, TP.hemo],
      q: 'Which findings suggest right ventricular strain in a patient with acute pulmonary embolism? Select all that apply.',
      options: ['S1Q3T3 pattern on the ECG', 'New right bundle branch block', 'McConnell sign on echocardiography', 'D-shaped interventricular septum', 'Electrical alternans'], answer: [0, 1, 2, 3],
      why: 'S1Q3T3, new RBBB and T-wave inversion in V1–V4 reflect acute RV pressure overload; on echo, a dilated RV with apical sparing (McConnell) and a flattened, D-shaped septum. Electrical alternans points to a large pericardial effusion.' }
  ];

  /* ---------- 11) references ---------- */
  D.refs = {
    list: [
      'Adler Y, Charron P, Imazio M, et al; ESC Scientific Document Group. 2015 ESC guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964.',
      'Konstantinides SV, Meyer G, Becattini C, et al; ESC Scientific Document Group. 2019 ESC guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J. 2020;41(4):543-603.',
      'Giri J, Sista AK, Weinberg I, et al. Interventional therapies for acute pulmonary embolism: current status and principles for the development of novel evidence: a scientific statement from the American Heart Association. Circulation. 2019;140(20):e774-e801.',
      'Jaff MR, McMurtry MS, Archer SL, et al. Management of massive and submassive pulmonary embolism, iliofemoral deep vein thrombosis, and chronic thromboembolic pulmonary hypertension: a scientific statement from the American Heart Association. Circulation. 2011;123(16):1788-1830.',
      'Meyer G, Vicaut E, Danays T, et al; PEITHO Investigators. Fibrinolysis for patients with intermediate-risk pulmonary embolism. N Engl J Med. 2014;370(15):1402-1411.',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago, IL: American College of Surgeons; 2025.',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago, IL: American College of Surgeons; 2018.',
      'Spodick DH. Acute cardiac tamponade. N Engl J Med. 2003;349(7):684-690.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Pericardial management follows the 2015 ESC guideline; PE risk classes, thrombolysis and contraindications follow the 2019 ESC guideline and the AHA scientific statements; the preferred adult needle-decompression site follows ATLS 11th ed. (unchanged from the 10th); the 2nd ICS midclavicular line is described as the classic, still-accepted site (pediatric site in ATLS 10th ed.); the ventilated-patient sequence follows ATLS 10th ed.; chest tube and pericardiocentesis nursing follow the AACN Procedure Manual. Doses are typical adult teaching values. Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses and settings are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
