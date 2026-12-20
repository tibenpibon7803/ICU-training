/*
 * Acute respiratory distress syndrome (ARDS) — page data for ShockUI + CardioUI + PulmUI (formats: notes at the top of
 * assets/shock/shock.js, assets/cardio/cardio.js and assets/pulm/pulm.js). Fields marked "html" there may contain simple
 * inline HTML.
 * Clinical source of truth: Berlin definition (ARDS Definition Task Force, JAMA 2012); new global definition (Matthay,
 * AJRCCM 2024); ATS/ESICM/SCCM mechanical ventilation in ARDS guideline (Fan, AJRCCM 2017) and its 2024 ATS update (Qadir,
 * AJRCCM 2024: corticosteroids, VV-ECMO, NMBA in early severe ARDS, higher PEEP without recruitment maneuvers, no prolonged
 * recruitment maneuvers); ESICM 2023 ARDS guideline (Grasselli); ARDSNet ARMA 2000 (VT 6 mL/kg PBW, Pplat ≤ 30) + ARDSNet
 * PEEP/FiO₂ tables (ALVEOLI 2004); PROSEVA 2013 (prone ≥ 16 h, P/F < 150); ACURASYS 2010 / ROSE 2019 (NMBA); FACTT 2006
 * (conservative fluids); driving pressure (Amato 2015); DEXA-ARDS 2020 (dexamethasone regimen); PADIS 2018 (sedation); and the
 * CCRN Exam Handbook bibliography (Hartjes 2023; Johnson 2023 AACN Procedure Manual). Test-plan wording in D.exam and quiz
 * `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, Adult CCRN Test Plan.
 * Teaching values only; fictional patients.
 * Number checks used on this page: PBW (male) = 50 + 0.91 × (cm − 152.4); 175 cm → 70.6 kg → 6 mL/kg ≈ 420 mL.
 * Driving pressure = Pplat − PEEP; static compliance = VT ÷ (Pplat − PEEP). P/F = PaO₂ ÷ FiO₂ (FiO₂ as a fraction).
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '3. ARDS' }],
    end: 'Done with ARDS?',
    endLinks: [{ label: 'Related: Distributive shock (septic shock, the #1 cause of ARDS)', href: '../shock/distributive.html', icon: 'drop' },
      { label: 'Related: Obstructive shock (tension pneumothorax on the ventilator)', href: '../shock/obstructive.html#ptx', icon: 'lungs' },
      { label: 'Related: Lung assessment (crackles, bronchial breath sounds, percussion)', href: 'lung-assessment.html', icon: 'steth' },
      { label: 'Related: Pneumonia (the #1 lung cause of ARDS: CAP, VAP, aspiration)', href: 'acute-respiratory-infection.html', icon: 'lungs' },
      { label: 'Related: Acute pulmonary edema (cardiogenic vs non-cardiogenic, TRALI)', href: 'acute-pulmonary-edema.html', icon: 'lungs' },
      { label: 'Related: Acute pulmonary embolism (dead space, RV strain, intubation risk)', href: 'pulmonary-embolus.html', icon: 'clot' },
      { label: 'Related: Mechanical ventilation complications (peak vs plateau, DOPES, VILI, weaning)', href: 'mechanical-ventilation-complications.html', icon: 'lungs' },
      { label: 'Related: Acute respiratory failure (type 1 vs 2, ABGs, high-flow, BiPAP, RSI)', href: 'acute-respiratory-failure.html', icon: 'lungs' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Acute Respiratory Distress Syndrome (ARDS)',
    lead: 'Leaky capillaries flood the alveoli: a small, stiff "baby lung" is left to breathe. Protect it, open it, turn the patient over.',
    eyebrow: 'CCRN test plan · Respiratory 3',
    format: { type: 'full', min: 60 },
    hero: ['#0b2545', '#0d3c75', '#1565c0'],
    chips: ['P/F ≤ 300 on PEEP ≥ 5', 'VT 6 mL/kg PBW', 'Pplat ≤ 30', 'Driving pressure < 15', 'Prone ≥ 16 h if P/F < 150'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: inside an ARDS lung', sub: '3D, narrated: injury → leak → collapse → the ventilator and the prone turn.', components: ['journey'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Pick a stage. Tap the numbered chips: what you see, hear and measure.', components: ['bedside'] },
      { id: 'inside', nav: 'Inside the lungs', title: 'Inside the lungs', sub: 'Phases of the injury, why more O₂ fails, and where the fluid sits in 3D.', components: ['alveolus', 'classify@lungview'] },
      { id: 'define', nav: 'Definition', title: 'Is it ARDS?', sub: 'Berlin vs the 2024 global definition, a P/F calculator, and ARDS vs cardiogenic edema.', components: ['classify@define', 'calc@pfcalc', 'classify@vsedema'] },
      { id: 'vent', nav: 'Protect the lung', title: 'Lung-protective ventilation', sub: 'Set the VT by height, read the plateau, keep the driving pressure low, pick PEEP from the table.', components: ['lpv', 'wave', 'peeptab'] },
      { id: 'rescue', nav: 'Rescue', title: 'Rescue: prone and beyond', sub: 'Tap the pins for prone care, then compare the other rescue options.', components: ['prone', 'classify@rescue'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: priorities and meds', sub: 'Step through the care, then flip the drug cards: Give or Hold if.', components: ['steps', 'meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Ventilator simulator', sub: 'Two ARDS emergencies. Every choice changes the monitor and the vent.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-ards.html?embed=1',
    href: 'journey-ards.html',
    title: '3D animation: inside an ARDS lung',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    ards: 'Acute respiratory distress syndrome (ARDS)',
    arf: 'Acute respiratory failure',
    inf: 'Acute respiratory infection (e.g., pneumonia)',
    ventc: 'Mechanical ventilation complications',
    pleural: 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)',
    ape: 'Acute pulmonary edema',
    sepsis: 'Sepsis',
    mods: 'Multi-organ dysfunction syndrome (MODS)',
    mVent: 'mechanical ventilation',
    mNippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    mProne: 'prone positioning',
    mGas: 'therapeutic gases (e.g., oxygen, nitric oxide, heliox, CO2)',
    mPrev: 'prevention of complications related to mechanical ventilation and NIPPV',
    mMon: 'respiratory monitoring devices (e.g., SPO2, SVO2, ETCO2)',
    mEcmo: 'extracorporeal membrane oxygenation (ECMO)',
    sed: 'sedation',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    alarm: 'Manage device alarms based on change in patient condition',
    resp: 'Evaluate patient’s response to interventions',
    fluid: 'Manage patient fluid and electrolyte balance',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['3. ' + TP.ards, '4. ' + TP.arf, '5. ' + TP.inf, '7. ' + TP.ventc, '8. ' + TP.pleural, '1. ' + TP.ape] },
      { label: 'Multisystem', icon: 'grid', items: ['16. ' + TP.sepsis, '12. ' + TP.mods] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mVent, TP.mProne, TP.mNippv, TP.mGas, TP.mPrev, TP.mMon, TP.mEcmo, TP.sed, TP.meds] },
      { label: 'General nursing actions', icon: 'check', items: [TP.alarm, TP.resp, TP.fluid, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: ECMO is listed under Multisystem; sedation and medications under General. Respiratory is 12% of the exam.'
  };

  /* ---------- 2) bedside ---------- */
  var FIO2_TILE = { key: 'fio2', label: 'FiO₂', unit: '%' };
  var PF_TILE = { key: 'pf', label: 'P/F', unit: 'PaO₂ ÷ FiO₂' };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 92, critLo: 88 },
    rr: { lo: 12, hi: 24, critLo: 8, critHi: 32 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    lact: { hi: 2, critHi: 4 },
    fio2: { hi: 50, critHi: 70 },
    pf: { lo: 300, critLo: 150 },
    vt: { hi: 460, critHi: 520 },
    pplat: { hi: 30, critHi: 35 },
    dp: { hi: 14, critHi: 18 },
    ppk: { hi: 35, critHi: 45 },
    ph: { lo: 7.3, hi: 7.45, critLo: 7.2 },
    peep: {}
  };
  D.bedside = {
    stageTitle: 'Stage',
    infoTitle: 'what you find',
    monitorTitle: 'ICU · Bed 4',
    bagLabel: 'LR',
    mapTarget: 65,
    teaching: '<b>Watch the oxygen need, not only the SpO₂.</b> More and more O₂ for the same SpO₂, a rising RR and new crackles on both sides = ARDS coming. Calculate the <b>P/F</b> with every gas. Once intubated, the <b>plateau pressure</b> and the <b>tidal volume per kg of predicted body weight</b> are your vital signs.',
    pearls: [
      { icon: 'lungs', text: '<b>Refractory hypoxemia:</b> FiO₂ goes up, PaO₂ barely moves = <b>shunt</b>. Fix the lung (PEEP, prone), not the gas.' },
      { icon: 'calc', text: '<b>P/F</b> = PaO₂ ÷ FiO₂: PaO₂ 64 on FiO₂ 0.8 = <b>80</b> (severe).' },
      { icon: 'vent', text: '<b>Vent alarm + falling SpO₂:</b> take the patient off the vent and bag (DOPE). Peak <i>and</i> plateau up = stiff lung or pneumothorax.' }
    ],
    extras: ['temp', FIO2_TILE, PF_TILE, 'lact'],
    ranges: RANGES,
    infoRows: [{ key: 'support', label: 'O₂ / vent' }, { key: 'abg', label: 'ABG · P/F' }, { key: 'cxr', label: 'Chest imaging' }, { key: 'priority', label: 'Priority' }],
    infoNote: 'Fictional patient: 52-year-old man, 175 cm, 100 kg (predicted body weight 70.6 kg), pneumonia with septic shock on norepinephrine.',
    stages: [
      { id: 'pna', label: 'Septic pneumonia (ED)', short: 'Pneumonia', col: 'ED', sub: 'one lobe', sev: 'moderate',
        vitals: { hr: 112, sbp: 104, dbp: 62, spo2: 92, rr: 26, temp: 39.1, pleth: 0.7, rhythm: 'sinus', fio2: 36, pf: 200, lact: 2.6 },
        patient: { pallor: 0.2, flush: 0.3, sweat: 0.4, mental: 0, crackles: 0.4, rr: 26, airway: 'nc', urine: 0.4, conc: 0.5 },
        info: { support: 'Nasal cannula 4 L/min (FiO₂ ≈ 0.36)', abg: 'PaO₂ 72 → P/F 200', cxr: 'Right lower lobe consolidation only', priority: 'Sepsis bundle. P/F 200 but one lobe: not ARDS (yet)' } },
      { id: 'hfnc', label: 'Early ARDS on high-flow', short: 'High-flow', col: 'Day 1', sub: 'both lungs', sev: 'severe',
        vitals: { hr: 124, sbp: 98, dbp: 56, spo2: 89, rr: 36, temp: 38.8, pleth: 0.6, rhythm: 'sinus', fio2: 70, pf: 90, lact: 3.1 },
        patient: { pallor: 0.3, flush: 0.2, sweat: 0.8, cyan: 0.2, mental: 1, crackles: 0.8, rr: 36, airway: 'hfnc', urine: 0.3, conc: 0.6 },
        info: { support: 'High-flow 50 L/min, FiO₂ 0.7', abg: 'PaO₂ 63 → P/F 90; SpO₂/FiO₂ 89 ÷ 0.7 = 127', cxr: 'New bilateral patchy opacities; echo: normal LV', priority: 'Meets the 2024 global definition (HFNC ≥ 30 L/min). Tiring: plan intubation' } },
      { id: 'vent', label: 'Intubated: severe ARDS', short: 'Severe', col: 'Day 1–2', sub: 'vent alarms', sev: 'critical',
        vitals: { hr: 118, sbp: 98, dbp: 58, spo2: 88, rr: 18, temp: 38.6, pleth: 0.55, rhythm: 'sinus', fio2: 80, pf: 80, lact: 3.4 },
        patient: { pallor: 0.35, sweat: 0.4, cyan: 0.25, mental: 2, crackles: 1, rr: 18, airway: 'ett', urine: 0.25, conc: 0.7 },
        info: { support: 'Volume control: VT 600 (set by actual weight), PEEP 5, FiO₂ 0.8; Ppeak 45, Pplat 35', abg: 'PaO₂ 64 → P/F 80 (severe)', cxr: 'Diffuse bilateral opacities, air bronchograms', priority: 'VT 420 (6 mL/kg PBW), Pplat ≤ 30, PEEP table, then prone' } },
      { id: 'better', label: 'After protective vent + prone', short: 'Improving', col: 'Day 3', sub: 'off pressors', sev: 'moderate',
        vitals: { hr: 94, sbp: 116, dbp: 66, spo2: 94, rr: 26, temp: 37.8, pleth: 0.85, rhythm: 'sinus', fio2: 50, pf: 180, lact: 1.4 },
        patient: { pallor: 0.15, sweat: 0.1, mental: 2, crackles: 0.6, rr: 26, airway: 'ett', urine: 0.6, conc: 0.3, edema: 0.4 },
        info: { support: 'VT 420, RR 26, PEEP 10, FiO₂ 0.5 (table); Pplat 24, ΔP 14', abg: 'PaO₂ 90 → P/F 180', cxr: 'Opacities stable', priority: 'Off norepinephrine: conservative fluids (diurese); daily sedation interruption' } }
    ],
    signs: [
      { label: 'Fever, tachypnea, dyspnea', from: 0, early: true },
      { label: 'More O₂ needed for the same SpO₂', from: 1, early: true },
      { label: 'Bilateral crackles, accessory muscles', from: 1 },
      { label: 'P/F ≤ 100, high vent pressures', at: [2], late: true },
      { label: 'Positive fluid balance, edema', from: 3 }
    ],
    zoom: [
      { label: 'Face + airway', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Chest + arm', icon: 'lungs', viewBox: '220 140 150 112' }
    ],
    hotspots: [
      { id: 'breath', x: 338, y: 112, ax: 276, ay: 178, icon: 'lungs', title: 'Work of breathing', short: 'Breathing',
        look: ['RR > 30, accessory muscles, nasal flaring, 2–3 word sentences', 'Big efforts on high-flow can injure the lung too (patient self-inflicted lung injury)', 'Once intubated: breath stacking, double triggering = dyssynchrony'],
        now: ['RR 26, mild accessory muscle use', 'RR 36, tripod, neck muscles working', 'On the vent, RR set 18; sedated', 'RR 26 (set), synchronous'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'steth', title: 'Lung sounds', short: 'Crackles',
        look: ['Crackles on both sides (fluid-filled alveoli)', 'Bronchial breath sounds over consolidation', 'One side silent on the vent = pneumothorax or mainstem tube'],
        now: ['Crackles right base only', 'Crackles both sides, halfway up', 'Coarse crackles everywhere', 'Crackles at both bases'] },
      { id: 'vent', x: 236, y: 300, ax: 200, ay: 192, icon: 'vent', title: 'Airway + ventilator', short: 'Vent',
        look: ['ETT depth at the teeth (e.g., 23 cm), cuff pressure 20–30 cmH₂O, ETCO₂ waveform', 'High-pressure alarm: biting, secretions, kinks, bronchospasm, pneumothorax, stiffer lung', 'Low-pressure / low-volume alarm: disconnect or cuff leak'],
        now: ['Nasal cannula 4 L', 'High-flow 50 L/min, FiO₂ 0.7', 'VT 600, PEEP 5: Ppeak 45, Pplat 35: too much volume', 'VT 420, PEEP 10: Pplat 24, driving pressure 14'] },
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin, lips, temperature', short: 'Skin',
        look: ['Cyanosis is late; SpO₂ can mislead with poor perfusion or dark skin', 'Fever: the source of the sepsis drives the ARDS', 'Warm and flushed (early sepsis) or cool and mottled (shock)'],
        now: ['Flushed, 39.1 °C', 'Sweaty, dusky lips', 'Dusky, 38.6 °C', 'Pink, 37.8 °C'] },
      { id: 'mental', x: 150, y: 78, ax: 190, ay: 116, icon: 'brain', title: 'Mental status + sedation', short: 'Mentation',
        look: ['Restless, anxious = hypoxemia until proven otherwise', 'On the vent: RASS and CPOT every 4 h (analgesia first)', 'Paralyzed (NMBA): no movement does not mean comfortable: deep sedation first'],
        now: ['Alert, anxious', 'Agitated, pulling at the cannula', 'RASS −4 on propofol + fentanyl', 'RASS −1, daily sedation interruption'] },
      { id: 'urine', x: 470, y: 330, ax: 396, ay: 330, icon: 'drop', title: 'Urine + fluid balance', short: 'Fluids',
        look: ['Shock first: fluids + norepinephrine to MAP ≥ 65', 'Once off pressors: conservative fluids, diurese to a negative balance', 'Daily weight, strict I&O, K⁺, Mg²⁺, creatinine'],
        now: ['40 mL/h', '30 mL/h, +3 L', '25 mL/h, +6 L', '120 mL/h after furosemide; net −1.4 L today'] },
      { id: 'abg', x: 500, y: 52, icon: 'flask', title: 'ABG: P/F ratio', short: 'P/F',
        look: ['P/F = PaO₂ ÷ FiO₂ (as a decimal)', 'Berlin: mild 201–300 · moderate 101–200 · severe ≤ 100, all on PEEP ≥ 5', 'pH goal ≥ 7.30: raise the RR (up to 35) first; at RR 35, accept a lower pH (permissive hypercapnia)'],
        now: ['72 ÷ 0.36 = 200', '63 ÷ 0.7 = 90', '64 ÷ 0.8 = 80', '90 ÷ 0.5 = 180'] },
      { id: 'cxr', x: 580, y: 52, icon: 'search', title: 'Chest x-ray / CT / ultrasound', short: 'Imaging',
        look: ['Bilateral opacities not fully explained by effusions, collapse or nodules', 'CT: dense in the back (dependent) when supine', 'Echo / BNP to look for a cardiac cause'],
        now: ['RLL consolidation', 'New bilateral opacities', 'Diffuse "white" lungs', 'Stable'] }
    ]
  };

  /* ---------- 3) inside the lungs ---------- */
  D.alveolus = {
    intro: 'Slide through the phases. Then run the <b>oxygen test</b>: change the FiO₂ and the PEEP and watch the PaO₂.',
    phases: [
      { id: 'norm', label: 'Healthy', sub: 'baseline', sev: 'normal', shunt: 0.05, recruit: 0,
        look: { fluid: 0, hyaline: 0, cells: 0, surf: 1, type2: 0, fibro: 0 },
        text: 'Thin wall, dry air space, surfactant keeps the alveolus open. O₂ crosses in a fraction of a second.' },
      { id: 'exud', label: 'Exudative', sub: 'days 1–7', sev: 'critical', shunt: 0.42, recruit: 0.55,
        look: { fluid: 0.75, hyaline: 0.9, cells: 1, surf: 0.25, type2: 0, fibro: 0 },
        text: 'A trigger (sepsis, pneumonia, aspiration, trauma, pancreatitis, transfusion) injures the capillary and the alveolar wall. <b>Protein-rich fluid leaks in</b>.',
        bullets: ['Neutrophils + cytokines damage the barrier', '<b>Hyaline membranes</b> line the alveoli', 'Surfactant lost → alveoli collapse (atelectasis)', 'Blood passes airless alveoli = <b>shunt</b>'] },
      { id: 'prol', label: 'Proliferative', sub: 'days 7–21', sev: 'severe', shunt: 0.28, recruit: 0.35,
        look: { fluid: 0.35, hyaline: 0.4, cells: 0.3, surf: 0.55, type2: 1, fibro: 0.15 },
        text: 'Repair starts: <b>type II cells</b> multiply and make new surfactant; fluid is cleared. Many patients recover here.',
        bullets: ['Oxygenation slowly improves', 'Lung still stiff: keep protecting it', 'Weaning starts'] },
      { id: 'fib', label: 'Fibrotic', sub: 'some, after ~3 weeks', sev: 'moderate', shunt: 0.22, recruit: 0.08,
        look: { fluid: 0.1, hyaline: 0.1, cells: 0, surf: 0.6, type2: 0.3, fibro: 1 },
        text: 'In some patients, <b>scar (collagen)</b> replaces the alveolar wall: stiff, small lungs, dead space, a long wean.',
        bullets: ['Low compliance, high PaCO₂', 'PEEP helps little: little left to recruit', 'Pulmonary hypertension can follow'] }
    ],
    o2: { title: 'Oxygen test: does more O₂ fix it?', note: 'Teaching model: PaO₂ from a simple shunt equation (Hb 12, PaCO₂ 40, a–v O₂ difference 5 mL/dL). In a shunt, blood never meets the gas, so raising FiO₂ adds little. PEEP (and proning) reopen alveoli that can still be recruited.' }
  };
  D.lungview = {
    lungs3d: true,
    lungs3dLabel: 'Rotatable 3D lungs, airways, pulmonary arteries, heart and chest wall, tinted where the lung is fluid-filled and airless, with a gravity arrow',
    sets: [{ id: 'where', label: 'Where the fluid goes', compareLabel: 'Compare all',
      rows: [{ key: 'where', label: 'Airless lung' }, { key: 'why', label: 'Why' }, { key: 'so', label: 'So what' }],
      items: [
        { id: 'normal', label: 'Healthy lungs', short: 'Healthy', sub: 'open', sev: 'normal', vis: { type: 'ct', pattern: 'none', note: 'Air everywhere' },
          text: 'Both lungs full of air, top to bottom.', l3d: { focus: 'front' },
          rows: { where: 'None', why: 'Surfactant keeps alveoli open', so: 'Compliance ~ 60–100 mL/cmH₂O' } },
        { id: 'supine', label: 'ARDS lying on the back', short: 'ARDS supine', sub: 'back is airless', sev: 'critical', vis: { type: 'ct', pattern: 'dependent', note: 'Dependent (back) regions airless' },
          text: 'Heavy, wet lung + the weight of the heart and belly squash the <b>back</b> (dependent) regions. Only the front stays open: the <b>"baby lung"</b>. Seen here from the side.',
          l3d: { fluid: { pattern: 'dependent', amount: 1 }, focus: 'side' },
          rows: { where: '<b>Dependent</b> (back) regions', why: 'Gravity + lung weight + heart and abdomen pressing', so: 'A normal VT all goes to the small open part → overstretch. <b>Use 6 mL/kg PBW</b>' } },
        { id: 'prone', label: 'ARDS lying prone', short: 'ARDS prone', sub: 'back reopens', sev: 'moderate', vis: { type: 'ct', pattern: 'prone', note: 'Prone: less, more even' },
          text: 'Turned onto the belly, the large <b>back</b> regions reopen; the smaller front becomes dependent. Air and blood flow match better and the stretch spreads out.',
          l3d: { fluid: { pattern: 'dependent', amount: 0.55, prone: true }, focus: 'side' },
          rows: { where: 'Front (now dependent): <b>less</b> and more even', why: 'The back has more lung; the heart no longer lies on it; the chest wall shape fits', so: 'Better V/Q and oxygenation; less overstretch. <b>Mortality benefit</b> in P/F &lt; 150 (PROSEVA)' } },
        { id: 'cardio', label: 'Cardiogenic pulmonary edema', short: 'Cardiogenic', sub: 'around the hila', sev: 'severe', vis: { type: 'ct', pattern: 'hilar', note: 'Bat-wing, around the hila' },
          text: 'High left-sided pressure pushes <b>low-protein</b> fluid out: it starts around the hila ("bat wing"), often with effusions and a big heart.',
          l3d: { fluid: { pattern: 'hilar', amount: 1 }, focus: 'front' },
          rows: { where: 'Central, around the hila; effusions', why: 'High PAWP (pressure), not a leak', so: 'Diuretics, nitrates, NIPPV: it clears in hours. See heart failure' } }
      ] }],
    note: 'The 3D tint is schematic (a teaching model). Picture slices: anterior up, the patient\'s right on screen left, as on a CT.'
  };

  /* ---------- 4) definition ---------- */
  D.define = {
    sets: [{ id: 'def', label: 'Definitions', startCompare: true, compareLabel: 'Side by side',
      rows: [{ key: 'time', label: 'Timing' }, { key: 'img', label: 'Imaging' }, { key: 'orig', label: 'Origin' }, { key: 'oxy', label: 'Oxygenation' }, { key: 'sup', label: 'Support needed' }, { key: 'sev', label: 'Severity' }],
      items: [
        { id: 'berlin', label: 'Berlin definition (2012)', short: 'Berlin 2012', sub: 'the classic', sev: 'info',
          rows: { time: 'Within <b>1 week</b> of a known insult or new / worse symptoms', img: 'Bilateral opacities on <b>chest x-ray or CT</b>, not fully explained by effusions, collapse or nodules', orig: 'Not fully explained by <b>heart failure or fluid overload</b> (echo if no risk factor)', oxy: '<b>P/F ≤ 300</b>', sup: 'PEEP or CPAP <b>≥ 5</b> cmH₂O', sev: 'Mild 201–300 · Moderate 101–200 · Severe <b>≤ 100</b>' } },
        { id: 'global', label: 'Global definition (2024)', short: 'Global 2024', sub: 'the update', sev: 'severe',
          rows: { time: 'Same: within 1 week', img: 'Same, plus <b>lung ultrasound</b> (by trained users)', orig: 'Same', oxy: 'P/F ≤ 300 <b>or SpO₂/FiO₂ ≤ 315</b> (if SpO₂ ≤ 97%)', sup: 'Adds <b>non-intubated</b> ARDS: high-flow <b>≥ 30 L/min</b> or NIV/CPAP ≥ 5; resource-limited settings: no PEEP or flow minimum', sev: 'Intubated: same P/F bands; S/F mild 236–315 · moderate 149–235 · severe ≤ 148' } }
      ] }],
    note: 'Berlin: ARDS Definition Task Force, JAMA 2012. Global definition: Matthay et al., AJRCCM 2024 (a consensus proposal that builds on Berlin; validation studies are ongoing).'
  };
  D.pfcalc = {
    intro: 'Slide the values from the blood gas. FiO₂ goes in as a fraction: 60% = 0.6.',
    tabs: [
      { id: 'pf', label: 'P/F ratio', sub: 'ABG', icon: 'calc', name: 'P/F ratio', unit: 'mmHg', dec: 0,
        formula: 'P/F = PaO₂ ÷ FiO₂',
        inputs: [{ key: 'pao2', label: 'PaO₂', unit: 'mmHg', min: 40, max: 160, step: 1, value: 66 }, { key: 'fio2', label: 'FiO₂', unit: '%', min: 21, max: 100, step: 1, value: 60 }, { key: 'peep', label: 'PEEP / CPAP', unit: 'cmH₂O', min: 0, max: 20, step: 1, value: 10 }],
        calc: function (v) { return Math.round(v.pao2 / (v.fio2 / 100)); },
        show: function (v, r) { return v.pao2 + ' ÷ ' + (v.fio2 / 100).toFixed(2) + ' = <b>' + r + '</b>' + (v.peep < 5 ? '<br><b>PEEP &lt; 5:</b> Berlin needs PEEP / CPAP ≥ 5 to grade it.' : ''); },
        bands: [{ max: 101, sev: 'critical', label: 'Severe range (≤ 100)', text: 'Severe ARDS range: lung-protective ventilation, higher PEEP, <b>prone</b>, consider NMBA; ECMO center if it stays low.' },
          { max: 201, sev: 'severe', label: 'Moderate range (101–200)', text: 'Moderate: if P/F stays <b>&lt; 150</b> on FiO₂ ≥ 0.6 and PEEP ≥ 5 → prone ≥ 16 h/day.' },
          { max: 301, sev: 'moderate', label: 'Mild range (201–300)', text: 'Mild range: protective VT, PEEP per table, treat the cause.' },
          { sev: 'normal', label: '> 300: not ARDS range', text: 'Above 300: oxygenation does not meet ARDS criteria.' }],
        scale: { min: 0, max: 500 },
        presets: [{ label: 'Healthy, room air', vals: { pao2: 95, fio2: 21, peep: 0 } }, { label: 'Day 1 on the vent', vals: { pao2: 64, fio2: 80, peep: 5 } }, { label: 'After PEEP + prone', vals: { pao2: 92, fio2: 60, peep: 14 } }] },
      { id: 'sf', label: 'SpO₂/FiO₂', sub: 'no ABG', icon: 'calc', name: 'SpO₂/FiO₂ ratio', unit: '', dec: 0,
        formula: 'S/F = SpO₂ ÷ FiO₂ (only if SpO₂ ≤ 97%)',
        inputs: [{ key: 'spo2', label: 'SpO₂', unit: '%', min: 80, max: 100, step: 1, value: 89 }, { key: 'fio2', label: 'FiO₂', unit: '%', min: 21, max: 100, step: 1, value: 70 }],
        calc: function (v) { return Math.round(v.spo2 / (v.fio2 / 100)); },
        show: function (v, r) { return v.spo2 + ' ÷ ' + (v.fio2 / 100).toFixed(2) + ' = <b>' + r + '</b>' + (v.spo2 > 97 ? '<br><b>SpO₂ &gt; 97%:</b> the curve is flat up there; S/F is not valid. Get an ABG or lower the FiO₂.' : ''); },
        bands: [{ max: 149, sev: 'critical', label: 'Severe range (≤ 148)', text: 'Severe range (intubated patients, 2024 global definition).' },
          { max: 236, sev: 'severe', label: 'Moderate range (149–235)', text: 'Moderate range.' },
          { max: 316, sev: 'moderate', label: 'Mild range (236–315)', text: '≤ 315 meets the oxygenation criterion of the global definition (with high-flow ≥ 30 L/min or PEEP ≥ 5).' },
          { sev: 'normal', label: '> 315', text: 'Does not meet the oxygenation criterion.' }],
        scale: { min: 0, max: 480 },
        presets: [{ label: 'High-flow, day 1', vals: { spo2: 89, fio2: 70 } }, { label: 'SpO₂ 99% on 0.4', vals: { spo2: 99, fio2: 40 } }] }
    ],
    note: 'Severity bands follow Berlin (P/F) and the 2024 global definition (S/F). Both require bilateral opacities and timing within 1 week; neither is enough alone.'
  };
  D.vsedema = {
    sets: [{ id: 'vs', label: 'ARDS vs cardiogenic edema', startCompare: true, compareLabel: 'Side by side',
      rows: [{ key: 'cause', label: 'Cause' }, { key: 'fluid', label: 'Edema fluid' }, { key: 'pawp', label: 'PAWP' }, { key: 'bnp', label: 'BNP' }, { key: 'echo', label: 'Echo' }, { key: 'img', label: 'Imaging' }, { key: 'tx', label: 'Responds to' }],
      items: [
        { id: 'ards', label: 'ARDS (leak)', short: 'ARDS', sub: 'permeability', sev: 'critical',
          rows: { cause: 'Sepsis, pneumonia, aspiration, trauma, pancreatitis, transfusion (TRALI)', fluid: '<b>Protein-rich</b> exudate', pawp: '<b>≤ 18</b> mmHg (historic cut-off; not required now)', bnp: 'Normal or mildly ↑', echo: 'Normal LV, may show RV strain', img: 'Patchy, peripheral, <b>dependent</b>; few effusions; normal heart size', tx: 'Days–weeks: protective ventilation, PEEP, prone' } },
        { id: 'cpe', label: 'Cardiogenic edema (pressure)', short: 'Cardiogenic', sub: 'hydrostatic', sev: 'severe',
          rows: { cause: 'LV failure, MI, valve disease, fluid overload (TACO)', fluid: '<b>Low-protein</b> transudate', pawp: '<b>&gt; 18</b> mmHg', bnp: '<b>High</b>', echo: 'Low EF, high filling pressures, valve lesion', img: 'Central "bat wing", Kerley B lines, <b>effusions</b>, big heart', tx: 'Hours: diuretic, nitrates, NIPPV' } }
      ] }],
    note: 'Both can coexist (sepsis + fluid overload). A PA catheter is not needed to diagnose ARDS; echo is the usual check.'
  };

  /* ---------- 5) lung-protective ventilation ---------- */
  D.lpv = {
    intro: 'Tidal volume comes from <b>height and sex</b> (predicted body weight), never from the scale.',
    start: { sex: 'm', cm: 175, mlkg: 6, pplat: 28, peep: 14 },
    note: 'ARDSNet protocol: start at 8 mL/kg PBW and reduce to 6 within 4 h; if Pplat &gt; 30, go down 1 mL/kg at a time to 4. pH goal ≥ 7.30: raise the RR first (up to 35); once at RR 35, a lower pH is accepted (permissive hypercapnia; protocol floor 7.15). Driving pressure &lt; 15 cmH₂O is a widely used target (Amato 2015).'
  };
  D.wave = {
    intro: 'Same patient, 420 mL breaths. Pick a problem and compare the <b>peak</b> (airways + lung) with the <b>plateau</b> (lung + chest wall only, measured during a no-flow hold).',
    vt: 420, peep: 14, flow: 60,
    presets: [
      { id: 'base', label: 'Protected', sub: 'baseline', sev: 'normal', R: 10, C: 30,
        text: 'VT 420, PEEP 14: plateau 28 (≤ 30), driving pressure 14 (&lt; 15). Peak − plateau = 10: normal airways.' },
      { id: 'res', label: 'Airway problem', sub: 'peak ↑ only', sev: 'moderate', R: 26, C: 30,
        text: '<b>Peak ↑, plateau unchanged</b> = more <b>resistance</b> in the tube or airways. The lung itself is no stiffer.',
        causes: ['secretions / mucus plug', 'biting the tube', 'kinked tubing', 'bronchospasm'], fix: 'Suction, bite block, check tubing, bronchodilator.' },
      { id: 'comp', label: 'Stiff lung', sub: 'both ↑', sev: 'critical', R: 10, C: 14,
        text: '<b>Peak and plateau both ↑</b> = <b>compliance</b> fell: the lung (or chest wall) got stiffer.',
        causes: ['pneumothorax', 'mainstem intubation', 'worse ARDS / edema', 'abdominal distension', 'atelectasis'], fix: 'Listen both sides, check tube depth, chest x-ray; sudden + hypotension = treat as tension pneumothorax.' },
      { id: 'vol', label: 'Too much volume', sub: 'VT 700', sev: 'severe', R: 10, C: 30, vt: 700,
        text: 'VT 700 (≈ 10 mL/kg PBW): plateau 37, driving pressure 23. The baby lung is overstretched: <b>volutrauma</b>.',
        causes: ['VT set by actual weight', 'VT raised to "fix" a high PaCO₂'], fix: 'Back to 6 mL/kg PBW; raise RR for the CO₂.' }
    ]
  };
  D.peeptab = {
    intro: 'Pick the lowest FiO₂ that keeps the target, and read the PEEP above it. Slide or tap a column.',
    tables: [
      { id: 'low', label: 'Lower PEEP / higher FiO₂', sub: 'ARDSNet', cols: [[0.3, '5'], [0.4, '5'], [0.4, '8'], [0.5, '8'], [0.5, '10'], [0.6, '10'], [0.7, '10'], [0.7, '12'], [0.7, '14'], [0.8, '14'], [0.9, '14'], [0.9, '16'], [0.9, '18'], [1.0, '18–24']] },
      { id: 'high', label: 'Higher PEEP / lower FiO₂', sub: 'ARDSNet', cols: [[0.3, '5'], [0.3, '8'], [0.3, '10'], [0.3, '12'], [0.3, '14'], [0.4, '14'], [0.4, '16'], [0.5, '16'], [0.5, '18'], [0.5, '20'], [0.6, '20'], [0.7, '20'], [0.8, '20'], [0.8, '22'], [0.9, '22'], [1.0, '22'], [1.0, '24']] }
    ],
    goal: '<b>Oxygenation goal:</b> PaO₂ 55–80 mmHg or SpO₂ 88–95%. Not higher: extra O₂ and extra pressure both injure.',
    note: 'Tables from the ARDSNet protocol (ALVEOLI 2004). The 2024 ATS update suggests <b>higher PEEP</b> in moderate–severe ARDS, <b>without</b> recruitment maneuvers; ESICM 2023 makes no recommendation for or against PEEP titration by table. After each PEEP change: check plateau, driving pressure, BP and SpO₂.'
  };

  /* ---------- 6) rescue ---------- */
  D.prone = {
    intro: 'Prone positioning is the rescue with the strongest survival evidence. Start <b>early</b> and stay prone long enough.',
    criteria: [
      { label: 'P/F < 150', text: 'on FiO₂ ≥ 0.6, PEEP ≥ 5' },
      { label: '≥ 16 h/day', text: 'consecutive; repeat daily' },
      { label: 'Early', text: 'first 12–36 h of ventilation' },
      { label: 'Stop when', text: 'P/F ≥ 150 for ≥ 4 h back supine (PEEP ≤ 10, FiO₂ ≤ 0.6)' }
    ],
    spots: [
      { id: 'ett', x: 16, y: 104, label: 'ETT + airway', icon: 'vent', sev: 'critical', care: ['Mark the tube depth; suction before the turn', 'One person at the head <b>owns the airway</b> and calls the turn', 'After: tube depth, breath sounds both sides, ETCO₂ waveform, vent pressures'] },
      { id: 'face', x: 50, y: 112, label: 'Face + eyes', icon: 'eye', sev: 'severe', care: ['Head turned, face on foam; <b>turn the head + arms every 2 h</b> (swimmer position)', 'Eye lubricant, lids closed: corneal abrasion, ischemic optic injury', 'Expect facial edema; pad forehead, chin, cheek'] },
      { id: 'arms', x: 50, y: 74, label: 'Arms + shoulders', icon: 'user', sev: 'moderate', care: ['Swimmer position: one arm up (shoulder ≤ 90°), one down; swap with the head turn', 'Avoid brachial plexus stretch'] },
      { id: 'lines', x: 104, y: 90, label: 'Lines + drains', icon: 'syringe', sev: 'severe', care: ['Trim and secure lines; vasoactive lines on the side that stays reachable', 'Drains and Foley moved to the foot end; chest tube below the chest', 'ECG leads to the back after the turn'] },
      { id: 'chest', x: 120, y: 126, label: 'Chest + breasts', icon: 'lungs', sev: 'moderate', care: ['Pad the chest; check breasts and genitals are not compressed', 'Face, chest, iliac crests and knees are the most common pressure-injury sites'] },
      { id: 'belly', x: 176, y: 122, label: 'Abdomen + feeding', icon: 'gi', sev: 'moderate', care: ['Belly <b>hangs free</b>: less pressure on the diaphragm', '<b>Keep enteral feeding</b> with the bed in reverse Trendelenburg; check residuals / vomiting per protocol'] },
      { id: 'pelvis', x: 200, y: 108, label: 'Pelvis + knees', icon: 'bed', sev: 'moderate', care: ['Pad iliac crests and knees', 'Check skin every turn: pressure injuries are the most common complication'] },
      { id: 'feet', x: 318, y: 106, label: 'Feet + toes', icon: 'legs', sev: 'mild', care: ['Pillow under the shins: toes off the mattress', 'Ankles neutral'] }
    ],
    checklist: { title: 'Before the turn', items: ['Enough staff: 4–5, one at the head', 'Deep sedation (± NMBA) and analgesia', 'Pre-oxygenate (FiO₂ 1.0), suction ETT and mouth', 'Pause feeding, secure tube, lines, drains', 'Eye care, ECG leads ready to move', 'Plan for an arrest: CPR can start prone (compressions on the back)'] },
    note: 'Prone criteria and duration: PROSEVA (Guérin 2013); ATS/ESICM/SCCM 2017: strong recommendation for prone positioning &gt; 12 h/day in severe ARDS. Contraindications include an unstable spine, open chest or abdomen, raised ICP and massive hemoptysis; check local protocol.'
  };
  D.rescue = {
    sets: [{ id: 'opts', label: 'Rescue options', cols: 4, colsSm: 4, compareLabel: 'Compare all',
      rows: [{ key: 'who', label: 'Who' }, { key: 'ev', label: 'Evidence' }, { key: 'rn', label: 'Nursing' }],
      items: [
        { id: 'prone', label: 'Prone positioning', short: 'Prone', sub: '≥ 16 h', sev: 'normal',
          rows: { who: 'P/F &lt; 150 on FiO₂ ≥ 0.6, PEEP ≥ 5', ev: '<b>↓ mortality</b> (PROSEVA); strong recommendation (2017)', rn: 'Pressure injuries, ETT security, eyes, lines, feeding (see the map above)' } },
        { id: 'nmba', label: 'Neuromuscular blockade', short: 'NMBA', sub: 'early severe', sev: 'moderate',
          rows: { who: 'Early severe ARDS, dyssynchrony despite deep sedation', ev: 'ACURASYS (2010) benefit, ROSE (2019) none: ATS 2024 <b>suggests</b> (conditional); ESICM 2023 recommends against routine continuous infusion (strong)', rn: '<b>Deep sedation first</b>; train-of-four 1–2/4; eye care; reposition; weakness risk' } },
        { id: 'fluids', label: 'Conservative fluids', short: 'Dry lungs', sub: 'off shock', sev: 'normal',
          rows: { who: 'Out of shock (off vasopressors)', ev: 'FACTT: more ventilator-free days, no mortality difference', rn: 'Furosemide to a negative balance; daily weight, I&amp;O, K⁺, Mg²⁺, creatinine' } },
        { id: 'steroid', label: 'Corticosteroids', short: 'Steroids', sub: 'ATS 2024', sev: 'moderate',
          rows: { who: 'ARDS (ATS 2024 conditional, moderate certainty); best data early', ev: 'e.g., DEXA-ARDS: dexamethasone ↓ mortality; questions remain (e.g., influenza)', rn: 'Glucose checks, infection signs, ICU weakness (with NMBA)' } },
        { id: 'peep', label: 'Higher PEEP, no recruitment maneuvers', short: 'PEEP', sub: 'no RM', sev: 'moderate',
          rows: { who: 'Moderate–severe ARDS', ev: 'ATS 2024: higher PEEP suggested; <b>prolonged recruitment maneuvers: strong recommendation against</b> (harm in ART trial)', rn: 'After each change: BP, SpO₂, plateau, driving pressure; barotrauma signs' } },
        { id: 'ino', label: 'Inhaled nitric oxide', short: 'iNO', sub: 'bridge', sev: 'mild',
          rows: { who: 'Refractory hypoxemia as a short bridge (not routine)', ev: 'Improves oxygenation briefly; <b>no mortality benefit</b>; possible kidney injury', rn: 'Methemoglobin, NO₂ levels; never stop abruptly (rebound)' } },
        { id: 'ecmo', label: 'VV-ECMO', short: 'ECMO', sub: 'last resort', sev: 'critical',
          rows: { who: 'Selected severe ARDS failing the steps above', ev: 'EOLIA (2018) + meta-analyses: ATS 2024 suggests in selected patients (conditional)', rn: 'Refer early to an ECMO center; anticoagulation, cannula sites, circuit checks, bleeding' } }
      ] }],
    note: 'Sources: ATS/ESICM/SCCM 2017 (Fan) and 2024 ATS update (Qadir); ESICM 2023 (Grasselli). Recommendations are conditional unless marked.'
  };

  /* ---------- 7) fix it ---------- */
  D.fix = { steps: [
    { icon: 'vent', title: 'Protect the lung', bullets: ['<b>VT 6 mL/kg PBW</b> (range 4–8) from height and sex', '<b>Pplat ≤ 30</b> (inspiratory hold) and driving pressure <b>&lt; 15</b>', 'pH goal ≥ 7.30: raise RR (up to 35) first; at RR 35, accept a lower pH (permissive hypercapnia)'] },
    { icon: 'gauge', title: 'PEEP + FiO₂', bullets: ['PEEP/FiO₂ table; higher PEEP in moderate–severe ARDS', 'Goal <b>SpO₂ 88–95%</b> or PaO₂ 55–80', 'No prolonged high-pressure recruitment maneuvers'] },
    { icon: 'brain', title: 'Analgesia + sedation', bullets: ['Analgesia first (fentanyl), then propofol / dexmedetomidine', 'RASS + CPOT; light sedation when you can', '<b>Deep</b> sedation for prone and before any NMBA'] },
    { icon: 'bed', title: 'Prone early', bullets: ['P/F &lt; 150 on FiO₂ ≥ 0.6 → prone <b>≥ 16 h/day</b>', 'Team of 4–5; protect airway, eyes, skin, lines', 'Repeat daily until P/F stays ≥ 150 supine'] },
    { icon: 'drop', title: 'Fluids: wet then dry', bullets: ['Shock: fluid + <b>norepinephrine</b> to MAP ≥ 65', 'Once off vasopressors: <b>conservative fluids</b>, diurese', 'Daily weight, strict I&amp;O, electrolytes'] },
    { icon: 'flask', title: 'Treat the cause', bullets: ['Cultures, early antibiotics, source control', 'Corticosteroids per provider (ATS 2024 suggests)', 'Aspiration, pancreatitis, transfusion (TRALI): name it'] },
    { icon: 'check', title: 'Prevent harm', bullets: ['HOB 30–45°, oral care, daily sedation interruption + SBT when ready', 'DVT and stress-ulcer prophylaxis, glucose control', 'Watch for <b>barotrauma</b>: sudden high pressures + falling SpO₂ + low BP'] },
    { icon: 'warn', title: 'Still hypoxemic?', bullets: ['NMBA in early severe ARDS (cisatracurium)', 'Call an <b>ECMO center</b> early', 'iNO only as a short bridge'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'sed', label: 'Sedation + NMBA' }, { id: 'other', label: 'Fluids, steroids, pressors' }],
    items: [
      { id: 'cis', group: 'sed', name: 'Cisatracurium (NMBA)', icon: 'syringe', tag: 'early severe', dose: '0.15–0.2 mg/kg IV, then 1–3 mcg/kg/min per protocol (ACURASYS: 15 mg, then 37.5 mg/h × 48 h)',
        give: ['Early severe ARDS: dyssynchrony, high pressures, proning', '<b>Only after deep sedation + analgesia</b>', 'Train-of-four goal 1–2 of 4; eye lubricant, reposition q2h', 'Hofmann elimination: OK in kidney or liver failure'],
        hold: ['Patient not deeply sedated (awareness under paralysis)', 'Prolonged use: ICU-acquired weakness (more with steroids)', 'Myasthenia; aminoglycosides, Mg²⁺ ↑ the block', 'TOF 0/4: too deep, notify'] },
      { id: 'prop', group: 'sed', name: 'Propofol', icon: 'syringe', tag: 'sedation', dose: '5–50 mcg/kg/min; titrate to the RASS goal',
        give: ['Fast on / off: good for daily interruption', 'Deep sedation for prone / NMBA', 'Count the lipid calories (1.1 kcal/mL)'],
        hold: ['<b>Hypotension</b> (common): MAP &lt; 65', 'Triglycerides high (check every 48 h)', '<b>PRIS</b>: acidosis, rhabdo, ↑ K⁺, arrhythmia (high dose &gt; 48 h)', 'Change tubing every 12 h (strict asepsis)'] },
      { id: 'fent', group: 'sed', name: 'Fentanyl', icon: 'hand', tag: 'analgesia first', dose: '25–50 mcg IV bolus; infusion 25–100 mcg/h, titrate to CPOT',
        give: ['Analgesia-first sedation (CPOT)', 'Ventilator and ETT discomfort', 'Few BP effects'],
        hold: ['Hypotension, bradycardia', 'Chest-wall rigidity with large fast boluses', 'Builds up in fat: slow wake-up', 'Constipation: bowel regimen'] },
      { id: 'dex', group: 'sed', name: 'Dexmedetomidine', icon: 'syringe', tag: 'light sedation', dose: '0.2–1.5 mcg/kg/h, usually no bolus',
        give: ['Light, cooperative sedation; no respiratory depression', 'Weaning, SBT, delirium-prone patients', 'Can stay on during extubation'],
        hold: ['<b>Not for deep sedation</b>: not enough for prone or NMBA', 'Bradycardia, heart block, hypotension', 'Hypovolemia'] },
      { id: 'furo', group: 'other', name: 'Furosemide', icon: 'drop', tag: 'conservative fluids', dose: '20–40 mg IV, titrate to a negative balance',
        give: ['Off vasopressors (FACTT: ≥ 12 h) with a positive balance', 'Daily weight, strict I&amp;O', 'K⁺, Mg²⁺, creatinine daily'],
        hold: ['<b>Still in shock</b> or on vasopressors', 'Rising creatinine with low urine output: notify', 'K⁺ &lt; 3.5 or Mg²⁺ low until replaced'] },
      { id: 'steroid', group: 'other', name: 'Dexamethasone (or methylprednisolone)', icon: 'pill', tag: 'ATS 2024', dose: 'Example (DEXA-ARDS): dexamethasone 20 mg IV daily × 5 days, then 10 mg × 5 days; regimen per provider',
        give: ['ARDS: ATS 2024 suggests corticosteroids (conditional)', 'Glucose checks every 4–6 h', 'GI prophylaxis per order'],
        hold: ['Uncontrolled hyperglycemia: notify, insulin', 'Untreated infection; influenza ARDS (data unclear): ask', 'With NMBA: more weakness'] },
      { id: 'ne', group: 'other', name: 'Norepinephrine', icon: 'syringe', tag: 'MAP ≥ 65', dose: '0.05–0.5 mcg/kg/min (or 2–30 mcg/min); titrate to MAP ≥ 65',
        give: ['Septic shock behind the ARDS', 'PEEP and sedation lower BP: support it, do not drop the PEEP', 'Central line preferred; arterial line'],
        hold: ['Hypovolemia uncorrected (give fluid first in early sepsis)', 'Extravasation: phentolamine', 'Ischemic digits, arrhythmias at high doses'] }
    ]
  };

  /* ---------- 8) guided simulator ----------
   * One shared action set; two scenarios. Sequences follow ARDSNet / ATS 2017 + 2024 and AACN priorities:
   * A) septic pneumonia ARDS on VT 600 (actual weight): VT 6 mL/kg PBW (420) → RR up for CO₂ → inspiratory hold (Pplat 26,
   *    ΔP 21) → PEEP per table (FiO₂ 0.8 → 14; compliance 20 → 30: Pplat 28, ΔP 14) → ABG (P/F 110) → prone.
   * B) sudden high pressures on the vent (tension pneumothorax after a subclavian line): bag + DOPE → listen →
   *    needle decompression → chest tube → re-check the plateau. Wrong choices: patient unchanged in guided mode (engine rule).
   * Model: Pplat = PEEP + VT ÷ C; Ppeak = Pplat + R·flow (10 cmH₂O at 60 L/min); P/F = PaO₂ ÷ FiO₂. */
  var PBW = 70.6;
  function n(x) { return Math.round(x); }
  function pp(st) { var pl = st.peep + st.vt / st.C; return { pplat: pl, ppk: pl + st.Rf, dp: pl - st.peep }; }
  function now(st) { return 'SpO₂ ' + n(st.spo2) + '%, BP ' + n(st.sbp) + '/' + n(st.dbp) + ', HR ' + n(st.hr); }
  function ventTxt(st) { var p = pp(st); return 'VT ' + st.vt + ', RR ' + st.rr + ', PEEP ' + st.peep + ', FiO₂ ' + st.fio2.toFixed(1) + ' → Ppeak ' + n(p.ppk) + ', Pplat ' + n(p.pplat); }
  function setV(st, o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; }); }
  function lab(st) { st.pfLab = st.pao2 / st.fio2; st.pao2Lab = st.pao2; }   // P/F + PaO₂ tiles show the last ABG, not live values
  function add(st, o) { Object.keys(o).forEach(function (k) { st[k] = (st[k] || 0) + o[k]; }); floor(st); }
  function floor(st) { st.sbp = Math.max(40, Math.min(200, st.sbp)); st.dbp = Math.max(20, Math.min(st.sbp - 5, st.dbp)); st.hr = Math.max(30, Math.min(180, st.hr)); }
  var WRONG = {
    fio2: 'More oxygen barely moves the PaO₂ in a shunt, and FiO₂ 1.0 has its own toxicity. Fix the lung: VT, PEEP, prone.',
    vtup: 'Never raise VT to blow off CO₂: it overstretches the baby lung (volutrauma). Raise the RR instead (up to 35) and accept some hypercapnia.',
    rm: 'Not routine: the 2024 ATS update suggests higher PEEP <b>without</b> recruitment maneuvers and recommends against prolonged high-pressure ones (harm in trials: barotrauma, hypotension).',
    ino: 'Inhaled NO is not first-line: it improves oxygenation briefly but has no survival benefit. Use the proven steps first.',
    ecmo: 'Not yet: VV-ECMO is for severe ARDS that fails protective ventilation, PEEP and prone. Do those first (but call the ECMO center early if it fails).',
    fluid: 'MAP is ≥ 65 on norepinephrine and the lungs are leaking: extra fluid worsens the edema. Titrate the vasopressor if MAP falls.',
    lasix: 'Still in septic shock on norepinephrine: conservative fluids (diuresis) start once the patient is off vasopressors.',
    needle: 'No sign of a pneumothorax: breath sounds equal, plateau rose only with the VT.',
    ctube: 'No pneumothorax here.',
    cxr: 'Imaging will not fix this now. Change the ventilator settings first.',
    nmba: 'Never paralyze before deep sedation and analgesia, and it is not the first step: protect the lung (VT, PEEP) first.',
    bag: 'He is not crashing from an acute event: the settings are the problem. Change them on the vent.',
    listen: 'Good habit, but breath sounds are equal and coarse on both sides. The settings need fixing.',
    suction: 'Secretions are scant and the peak − plateau gap is normal: not an airway plug. Fix the settings.'
  };
  var WRONG_B = {
    cxr: 'Do not wait for an x-ray: high peak <b>and</b> plateau, one silent side, low BP = tension pneumothorax. Treat now.',
    sedate: 'Peak <b>and</b> plateau both rose: compliance fell. This is not agitation; sedation will drop the BP further.',
    nmba: 'Paralysis does not fix a pneumothorax; the plateau shows the lung itself is stiff and squeezed.',
    peep: 'More PEEP raises the pressure in the chest and drops BP further. Decompress first.',
    fio2: 'You are already bagging with 100% O₂: find and treat the cause.',
    fluid: 'The BP is low from the air pressing on the heart and great veins: decompress the chest.',
    vt6: 'VT is already 420 (6 mL/kg PBW). Something new happened.',
    vtup: 'More volume into a squeezed lung: higher pressures, more air leak.',
    rrup: 'Not the problem: find the cause of the high pressures.',
    rm: 'A recruitment maneuver in a pneumothorax makes it worse.',
    ino: 'Not now: this is a mechanical emergency.',
    prone: 'Never turn an unstable patient with an untreated pneumothorax.',
    lasix: 'Not now: BP 78/46.',
    ecmo: 'Treat the reversible cause first: decompress.',
    abg: 'Do not wait for a gas: the monitor already tells you this is an emergency.',
    hold: 'You already know the plateau is high. Find out why: off the vent, bag, assess.'
  };
  var STEPS_A = [
    { id: 'vt', label: 'Fix the VT', accept: ['vt6'],
      cue: function (st) { return 'Day 1, intubated for septic pneumonia; on norepinephrine. 175 cm, 100 kg. ' + ventTxt(st) + '. ' + now(st) + '.'; },
      ask: 'What do you change first?',
      why: 'VT 600 was set by actual weight (6 mL/kg × 100 kg) = <b>8.5 mL/kg PBW</b>. PBW for a 175 cm man = 50 + 0.91 × (175 − 152.4) = <b>70.6 kg</b> → 6 mL/kg ≈ <b>420 mL</b>.',
      wrong: { peep: 'Good later, but first stop the overstretch: Pplat 35 &gt; 30 on a VT of 8.5 mL/kg PBW.', prone: 'Prone comes after the settings are protective (and the patient has had time to stabilize).', abg: 'You already have a gas: P/F 80. Fix the settings first.', hold: 'The plateau is already known: 35. Change what made it high.' } },
    { id: 'rr', label: 'Keep the CO₂', accept: ['rrup'], ok: ['abg'],
      cue: function (st) { return 'VT 420. ABG 20 min later: pH ' + st.ph.toFixed(2) + ', PaCO₂ ' + n(st.paco2) + '. ' + now(st) + '.'; },
      ask: 'The PaCO₂ rose. What now?',
      why: 'Raise the <b>RR</b> (here 18 → 26) to keep minute ventilation; Goal pH ≥ 7.30; ARDSNet allows up to 35. Only at RR 35 is a lower pH accepted (permissive hypercapnia).',
      okWhy: { abg: 'OK: the same gas again. The fix is the rate.' } },
    { id: 'hold', label: 'Read the plateau', accept: ['hold'],
      cue: function (st) { return 'RR 26: pH ' + st.ph.toFixed(2) + ', PaCO₂ ' + n(st.paco2) + '. Ppeak ' + n(pp(st).ppk) + '. ' + now(st) + ', FiO₂ ' + st.fio2.toFixed(1) + '.'; },
      ask: 'How do you check this VT is safe?',
      why: function (st) { var p = pp(st); return 'Inspiratory hold: Pplat <b>' + n(p.pplat) + '</b> (≤ 30, OK) but driving pressure ' + n(p.pplat) + ' − ' + st.peep + ' = <b>' + n(p.dp) + '</b> (≥ 15): compliance 420 ÷ ' + n(p.dp) + ' = 20 mL/cmH₂O. Very little open lung on PEEP 5.'; } },
    { id: 'peep', label: 'PEEP to the table', accept: ['peep'],
      cue: function (st) { return 'Pplat 26, ΔP 21 on PEEP 5, FiO₂ 0.8. ' + now(st) + '.'; },
      ask: 'SpO₂ is still low on FiO₂ 0.8. What next?',
      why: 'PEEP/FiO₂ table: FiO₂ 0.8 → <b>PEEP 14</b>. Recruited alveoli raise compliance to 30: Pplat 14 + 420 ÷ 30 = <b>28</b>, driving pressure <b>14</b>. Watch the BP after a PEEP increase.' },
    { id: 'abg', label: 'Check the gas', accept: ['abg'],
      cue: function (st) { return 'PEEP 14: ' + ventTxt(st) + '. ' + now(st) + '.'; },
      ask: 'How do you know if it worked?',
      why: function (st) { return 'ABG: PaO₂ ' + n(st.pao2) + ' on FiO₂ 0.8 → P/F ' + n(st.pao2) + ' ÷ 0.8 = <b>' + n(st.pao2 / st.fio2) + '</b>. Better, but still &lt; 150.'; } },
    { id: 'prone', label: 'Turn him', accept: ['prone'], ok: function (st) { return st.sed ? ['sedate', 'nmba'] : ['sedate']; },
      wrong: { nmba: 'Never paralyze an awake patient: deep sedation and analgesia first, then consider the NMBA.' },
      cue: function (st) { return 'P/F ' + n(st.pao2 / st.fio2) + ' on FiO₂ 0.8, PEEP 14; ΔP 14. ' + now(st) + '. Norepinephrine 0.1 mcg/kg/min, MAP stable.'; },
      ask: 'P/F is still below 150. What now?',
      why: 'P/F &lt; 150 on FiO₂ ≥ 0.6 and PEEP ≥ 5 → <b>prone ≥ 16 h</b> (PROSEVA: lower mortality). Deep sedation, team of 4–5, airway owner at the head.',
      okWhy: { sedate: 'OK: deep sedation (RASS −4/−5) is needed for proning. Now turn him.', nmba: 'OK: cisatracurium after deep sedation (ATS 2024: suggested in early severe ARDS). Now the proven step: prone.' } }
  ];
  var STEPS_B = [
    { id: 'bag', label: 'Off the vent', accept: ['bag'], ok: ['suction'],
      cue: function (st) { return 'Day 2, supine, VT 420, PEEP 14, FiO₂ 0.6. 15 min after a left subclavian line attempt: high-pressure alarm. Ppeak ' + n(pp(st).ppk) + ' (was 38), Pplat ' + n(pp(st).pplat) + ' (was 28). ' + now(st) + '.'; },
      ask: 'Alarm, SpO₂ falling, BP low. First?',
      why: 'Disconnect and <b>bag with 100% O₂</b>: it removes the ventilator from the problem (DOPE: Displacement, Obstruction, Pneumothorax, Equipment). The bag is very stiff.',
      okWhy: { suction: 'OK: the catheter passes easily and returns little. Not an Obstruction. Now take him off the vent.' } },
    { id: 'look', label: 'Assess the chest', accept: ['listen'], ok: ['suction'],
      cue: function (st) { return 'Bagging: very stiff. ' + now(st) + '. Tube still 23 cm at the teeth, ETCO₂ waveform present.'; },
      ask: 'Not displaced. Next?',
      why: '<b>No breath sounds on the left</b>, trachea shifted right, left chest hyperresonant, JVD. Peak and plateau both up + one silent side + low BP = <b>tension pneumothorax</b> (barotrauma or the line).',
      okWhy: { suction: 'OK: the catheter passes easily. Not a plug.' } },
    { id: 'dec', label: 'Decompress', accept: ['needle'],
      cue: function (st) { return 'Left side silent, trachea to the right. ' + now(st) + '.'; },
      ask: 'What does he need now?',
      why: 'Needle decompression (provider: 4th–5th ICS just anterior to the midaxillary line, or 2nd ICS midclavicular): rush of air, BP and SpO₂ up, pressures fall.' },
    { id: 'tube', label: 'Chest tube', accept: ['ctube'],
      cue: function (st) { return 'After the needle: ' + now(st) + '. ' + ventTxt(st) + '.'; },
      ask: 'The needle is a bridge. What next?',
      why: 'Chest tube to suction (−20 cmH₂O); tidaling, air leak in the water seal chamber. Then a chest x-ray to confirm the position.' },
    { id: 'recheck', label: 'Re-check the vent', accept: ['hold'], ok: ['abg', 'cxr'],
      cue: function (st) { return 'Back on the ventilator, chest tube bubbling. ' + now(st) + '.'; },
      ask: 'Back on the vent. What do you confirm?',
      why: function (st) { var p = pp(st); return 'Inspiratory hold: Pplat <b>' + n(p.pplat) + '</b>, driving pressure <b>' + n(p.dp) + '</b>: protective again. Keep Pplat ≤ 30 to lower the risk of another air leak.'; },
      okWhy: { abg: 'OK: gas improving. Still check the plateau.', cxr: 'OK: chest x-ray: lung re-expanded, tube in place.' } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: [{ key: 'vt', label: 'VT', unit: 'mL' }, { key: 'ppk', label: 'Ppeak', unit: 'cmH₂O' }, { key: 'pplat', label: 'Pplat', unit: 'cmH₂O' }, { key: 'dp', label: 'ΔP', unit: 'Pplat − PEEP' }],
      hemo: { title: 'Ventilator + ABG', keys: [FIO2_TILE, { key: 'peep', label: 'PEEP', unit: 'cmH₂O' }, PF_TILE, { key: 'ph', label: 'pH', unit: '', dec: 2 }] }, title: 'Ventilator simulator', mapTarget: 65 },
    labels: { checks: 'Check after every change', actions: 'Ventilator + bedside actions', monitor: 'Ventilator simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Septic ARDS', sub: 'set the vent', bag: 'LR', start: '52-year-old man, 175 cm, 100 kg, septic pneumonia, intubated: VT 600, PEEP 5, FiO₂ 0.8. SpO₂ 88%, P/F 80, Pplat 35.', steps: STEPS_A, wrong: WRONG,
        summary: function (st) { var p = pp(st); return '<b>VT ' + st.vt + ' (' + (st.vt / PBW).toFixed(1) + ' mL/kg PBW), Pplat ' + n(p.pplat) + ', ΔP ' + n(p.dp) + ', P/F ' + n(st.pao2 / st.fio2) + '.</b> <b>Take-home:</b> VT by PBW, plateau ≤ 30 and driving pressure &lt; 15, PEEP by table, raise RR for CO₂, then prone if P/F &lt; 150.'; } },
      { id: 'b', label: 'High pressures', sub: 'barotrauma', bag: 'LR', start: 'Same patient, day 2, after a left subclavian line attempt: high-pressure alarm, Ppeak 56, Pplat 46, SpO₂ 82%, BP 78/46.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { var p = pp(st); return '<b>Pplat ' + n(p.pplat) + ', SpO₂ ' + n(st.spo2) + '%, BP ' + n(st.sbp) + '/' + n(st.dbp) + '.</b> <b>Take-home:</b> alarm + falling SpO₂ → off the vent and bag (DOPE). Peak and plateau both up with a silent side and low BP = tension pneumothorax: decompress, chest tube. See <a href="../shock/obstructive.html#ptx">Obstructive shock</a>.'; } }
    ],
    actions: [
      { id: 'vt6', label: 'VT 420 mL (6 mL/kg PBW)', short: 'VT 420', icon: 'vent', kind: 'test', enabled: function (s) { return s.vt !== 420; } },
      { id: 'vtup', label: 'VT 700 mL (blow off CO₂)', short: 'VT 700', icon: 'vent', kind: 'blood', enabled: function (s) { return s.vt !== 700; } },
      { id: 'rrup', label: 'RR 18 → 26', short: 'RR 26', icon: 'vent', kind: 'test', enabled: function (s) { return s.rr < 26; } },
      { id: 'hold', label: 'Inspiratory hold: read Pplat', short: 'Pplat', icon: 'clock', kind: 'test' },
      { id: 'peep', label: 'PEEP ↑ per table (→ 14)', short: 'PEEP 14', icon: 'gauge', kind: 'test', enabled: function (s) { return s.peep < 14; } },
      { id: 'fio2', label: 'FiO₂ 1.0', short: 'FiO₂ 1.0', icon: 'lungs', kind: 'blood', enabled: function (s) { return s.fio2 < 1; } },
      { id: 'abg', label: 'ABG', short: 'ABG', icon: 'flask', kind: 'test' },
      { id: 'sedate', label: 'Deep sedation: fentanyl + propofol', short: 'deep sedation', icon: 'brain', kind: 'test', enabled: function (s) { return !s.sed; } },
      { id: 'nmba', label: 'Cisatracurium infusion', short: 'cisatracurium', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.nmb; } },
      { id: 'prone', label: 'Prone ≥ 16 h', short: 'prone', icon: 'prone', kind: 'test', enabled: function (s) { return !s.prone; } },
      { id: 'rm', label: 'Recruitment maneuver 40 cmH₂O × 40 s', short: 'recruitment', icon: 'gauge', kind: 'blood' },
      { id: 'ino', label: 'Inhaled nitric oxide', short: 'iNO', icon: 'lungs', kind: 'blood', enabled: function (s) { return !s.ino; } },
      { id: 'fluid', label: '500 mL LR bolus', short: '500 mL LR', icon: 'drop', kind: 'fluid' },
      { id: 'lasix', label: 'Furosemide 40 mg IV', short: 'furosemide', icon: 'drop', kind: 'fluid' },
      { id: 'suction', label: 'Suction the ETT', short: 'suction', icon: 'vent', kind: 'test' },
      { id: 'bag', label: 'Disconnect, bag with 100% O₂', short: 'bag', icon: 'hand', kind: 'test', enabled: function (s) { return !s.bagged; } },
      { id: 'listen', label: 'Listen: both sides, trachea', short: 'assess chest', icon: 'steth', kind: 'test' },
      { id: 'needle', label: 'Needle decompression (provider)', short: 'needle', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.needled; } },
      { id: 'ctube', label: 'Chest tube (provider)', short: 'chest tube', icon: 'lungs', kind: 'blood', enabled: function (s) { return !s.tube; } },
      { id: 'cxr', label: 'STAT chest x-ray', short: 'chest x-ray', icon: 'search', kind: 'test' },
      { id: 'ecmo', label: 'Call the ECMO center', short: 'ECMO call', icon: 'phone', kind: 'test', enabled: function (s) { return !s.ecmo; } }
    ],
    init: function (s) {
      var base = { t: 0, sed: false, nmb: false, prone: false, ino: false, ecmo: false, bagged: false, needled: false, tube: false, labs: 0, inn: 0, temp: 38.6, lact: 3.4, Rf: 10 };
      return s.id === 'a' ? Object.assign(base, { scn: 'a', vt: 600, rr: 18, peep: 5, fio2: 0.8, C: 20, pao2: 64, paco2: 46, ph: 7.31, spo2: 88, hr: 118, sbp: 98, dbp: 58, ptx: false }) :
        Object.assign(base, { scn: 'b', vt: 420, rr: 26, peep: 14, fio2: 0.6, C: 13.1, pao2: 48, paco2: 52, ph: 7.27, spo2: 82, hr: 134, sbp: 78, dbp: 46, ptx: true, lact: 2.8 });
    },
    act: function (st, id) {
      var a = st.scn === 'a', msg = '', sev = 'info', p, T = { vt6: 2, vtup: 2, rrup: 2, hold: 1, peep: 15, fio2: 2, abg: 20, sedate: 10, nmba: 10, prone: 30, rm: 5, ino: 15, fluid: 15, lasix: 30, suction: 2, bag: 1, listen: 1, needle: 3, ctube: 20, cxr: 20, ecmo: 10 };
      st.t += T[id] || 2;
      if (id === 'vt6') {
        st.vt = 420; if (!st.ptx) { setV(st, { paco2: 56, ph: 7.24 }); }
        p = pp(st); msg = 'VT 420 mL (5.9 mL/kg PBW). Ppeak ' + n(p.ppk) + ', Pplat ' + n(p.pplat) + '. Less volume per breath: PaCO₂ will rise.'; sev = 'normal';
      } else if (id === 'vtup') {
        st.vt = 700; p = pp(st); add(st, { spo2: -1, sbp: -6, dbp: -3 }); if (!st.ptx) setV(st, { paco2: 42, ph: 7.34 });
        msg = 'VT 700: Ppeak ' + n(p.ppk) + ', Pplat <b>' + n(p.pplat) + '</b> &gt; 30. PaCO₂ falls, the baby lung is overstretched (volutrauma).'; sev = 'critical';
      } else if (id === 'rrup') {
        st.rr = 26; if (!st.ptx && st.vt <= 450) setV(st, { paco2: 47, ph: 7.30 }); else if (!st.ptx) setV(st, { paco2: 38, ph: 7.38 });
        msg = 'RR 26: minute ventilation back to ~11 L/min. pH ' + st.ph.toFixed(2) + ', PaCO₂ ' + n(st.paco2) + '. Watch for auto-PEEP at high rates.'; sev = 'normal';
      } else if (id === 'hold') {
        p = pp(st); msg = 'Inspiratory hold 0.5 s: Pplat <b>' + n(p.pplat) + '</b>, PEEP ' + st.peep + ' → driving pressure <b>' + n(p.dp) + '</b>, compliance ' + n(st.vt / p.dp) + ' mL/cmH₂O.';
        sev = p.pplat > 30 ? 'critical' : p.dp >= 15 ? 'moderate' : 'normal';
      } else if (id === 'peep') {
        st.peep = 14;
        if (st.ptx) { add(st, { sbp: -10, dbp: -6, spo2: -2 }); msg = 'PEEP 14 → more pressure in a chest with a tension pneumothorax: BP ' + n(st.sbp) + '/' + n(st.dbp) + '.'; sev = 'critical'; }
        else { st.C = 30; setV(st, { spo2: 92, pao2: 88 }); add(st, { sbp: -6, dbp: -4, hr: -4 }); p = pp(st); msg = 'PEEP 14 (table: FiO₂ 0.8 → 14). Alveoli reopen: compliance 30, Pplat ' + n(p.pplat) + ', ΔP ' + n(p.dp) + '. SpO₂ 92%. BP ' + n(st.sbp) + '/' + n(st.dbp) + ': MAP still ≥ 65.'; sev = 'normal'; }
      } else if (id === 'fio2') {
        var was = st.pao2; st.fio2 = 1; st.pao2 = st.ptx ? st.pao2 + 2 : st.pao2 + 5; add(st, { spo2: 1 }); lab(st);
        msg = 'FiO₂ 1.0: PaO₂ ' + n(was) + ' → ' + n(st.pao2) + '. Shunt: blood passing airless alveoli never meets the oxygen.'; sev = 'moderate';
      } else if (id === 'abg') {
        st.labs += 1; lab(st); msg = 'ABG: pH ' + st.ph.toFixed(2) + ', PaCO₂ ' + n(st.paco2) + ', PaO₂ ' + n(st.pao2) + ' on FiO₂ ' + st.fio2.toFixed(1) + ' → <b>P/F ' + n(st.pao2 / st.fio2) + '</b>. Lactate ' + st.lact.toFixed(1) + '.';
        sev = st.pao2 / st.fio2 <= 100 ? 'critical' : st.pao2 / st.fio2 < 150 ? 'severe' : 'moderate';
      } else if (id === 'sedate') {
        st.sed = true; add(st, { sbp: st.ptx ? -10 : -2, dbp: st.ptx ? -6 : -2 });
        msg = st.ptx ? 'Sedation in a crashing patient: BP ' + n(st.sbp) + '/' + n(st.dbp) + '. The pressures do not change.' : 'Fentanyl + propofol: RASS −4. BP ' + n(st.sbp) + '/' + n(st.dbp) + ' (norepinephrine titrated to MAP ≥ 65).'; sev = st.ptx ? 'critical' : 'normal';
      } else if (id === 'nmba') {
        st.nmb = true;
        if (!st.sed) { msg = 'Cisatracurium <b>without deep sedation</b>: the patient may be awake and paralyzed. Never.'; sev = 'critical'; }
        else { msg = 'Cisatracurium infusion: synchronous with the vent; TOF goal 1–2/4, eye care.'; sev = 'normal'; if (!st.ptx) add(st, { spo2: 1 }); }
      } else if (id === 'prone') {
        if (st.ptx) { msg = 'Turning a crashing patient with an untreated pneumothorax: SpO₂ ' + n(st.spo2 - 4) + '%. Stop.'; add(st, { spo2: -4 }); sev = 'critical'; }
        else {
          st.prone = true; st.sed = true; st.t += 960; setV(st, { peep: Math.min(st.peep, 10), fio2: 0.6, pao2: 92, spo2: 95, hr: 102, sbp: 108, dbp: 62, lact: 2.0, paco2: 46, ph: 7.32 }); lab(st);
          p = pp(st); msg = '16 h prone: FiO₂ weaned to 0.6 and PEEP to ' + st.peep + ' (table), Pplat ' + n(p.pplat) + ', ΔP ' + n(p.dp) + '. PaO₂ 92 → <b>P/F 153</b>. SpO₂ 95%. Skin, eyes, ETT checked every 2 h.'; sev = 'normal';
        }
      } else if (id === 'rm') {
        add(st, { sbp: -22, dbp: -12, hr: 10 }); msg = '40 cmH₂O for 40 s: BP drops to ' + n(st.sbp) + '/' + n(st.dbp) + '; SpO₂ blips up, then drifts back. Not routine (barotrauma, hypotension).'; sev = 'critical';
      } else if (id === 'ino') {
        st.ino = true; st.pao2 += 8; lab(st); add(st, { spo2: 2 }); msg = 'iNO 20 ppm: PaO₂ ↑ to ' + n(st.pao2) + '. A short bridge only: no survival benefit.'; sev = 'moderate';
      } else if (id === 'ecmo') {
        st.ecmo = true; msg = a ? 'ECMO center: "Optimize first: VT 6 mL/kg, PEEP, prone; call back if P/F stays &lt; 80." Good to call early.' : 'ECMO center called. The cause right now is reversible.'; sev = 'moderate';
      } else if (id === 'fluid') {
        st.inn += 500; add(st, { sbp: 4, dbp: 2, spo2: -2 }); st.pao2 -= 4; msg = '+500 mL LR: BP ' + n(st.sbp) + '/' + n(st.dbp) + ', SpO₂ ' + n(st.spo2) + '%: leaky lungs take the fluid.'; sev = st.ptx ? 'moderate' : 'severe';
      } else if (id === 'lasix') {
        add(st, { sbp: -8, dbp: -4 }); msg = 'Furosemide in septic shock: BP ' + n(st.sbp) + '/' + n(st.dbp) + '. Conservative fluids start once off vasopressors.'; sev = 'severe';
      } else if (id === 'suction') {
        msg = st.ptx ? 'Catheter passes easily, scant secretions: no plug.' : 'Scant thin secretions. Peak − plateau gap unchanged.'; sev = 'info';
      } else if (id === 'bag') {
        st.bagged = true;
        if (st.ptx) { add(st, { spo2: 2 }); msg = 'Off the vent, bagging 100% O₂: <b>very stiff</b> to bag. SpO₂ ' + n(st.spo2) + '%.'; sev = 'severe'; }
        else { msg = 'Bagging: no change. The vent was not the problem.'; sev = 'info'; st.bagged = false; }
      } else if (id === 'listen') {
        msg = st.ptx ? '<b>Absent breath sounds left</b>, trachea deviated right, hyperresonant left chest, JVD.' : 'Coarse crackles on both sides, equal air entry. Trachea midline.'; sev = st.ptx ? 'critical' : 'info';
      } else if (id === 'needle') {
        if (!st.ptx) { msg = 'No pneumothorax: needle not indicated (risk of creating one).'; sev = 'critical'; }
        else { st.needled = true; st.C = 25; setV(st, { sbp: 104, dbp: 60, hr: 116, spo2: 88, pao2: 56 }); p = pp(st); msg = 'Needle decompression: rush of air. BP 104/60, SpO₂ 88%. Ppeak ' + n(p.ppk) + ', Pplat ' + n(p.pplat) + '.'; sev = 'moderate'; }
      } else if (id === 'ctube') {
        if (!st.ptx) { msg = 'No pneumothorax: no chest tube.'; sev = 'critical'; }
        else { st.tube = true; st.ptx = false; st.C = 30; setV(st, { sbp: 112, dbp: 64, hr: 104, spo2: 93, pao2: 74, paco2: 46, ph: 7.32 }); p = pp(st); msg = 'Chest tube placed: tidaling, air leak in the water seal. SpO₂ 93%, BP 112/64. Ppeak ' + n(p.ppk) + '.'; sev = 'normal'; st.bagged = false; }
      } else if (id === 'cxr') {
        msg = st.tube ? 'Chest x-ray: lung re-expanded, tube in place, ETT 4 cm above the carina.' : st.ptx ? 'Waiting 20 min for the film: SpO₂ ' + n(st.spo2 - 4) + '%, BP falling.' : 'Diffuse bilateral opacities, ETT in good position.';
        if (st.ptx) add(st, { spo2: -4, sbp: -8, dbp: -4 }); sev = st.ptx ? 'critical' : 'info';
      }
      var c = kit().clamp;
      st.spo2 = c(st.spo2, 60, 99); st.pao2 = c(st.pao2, 35, 200);
      floor(st);
      if (kit().map(st) < 45 && !/Peri-arrest/.test(msg)) { msg += ' <b>Peri-arrest</b> (MAP ' + kit().map(st) + '): restart the scenario.'; sev = 'critical'; }
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      if (st.pfLab == null) lab(st);
      var p = pp(st), pf = st.pfLab;
      var vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.rr, temp: st.temp, pleth: st.sbp < 90 ? 0.4 : 0.75, rhythm: 'sinus',
        vt: st.vt, ppk: Math.round(p.ppk), pplat: Math.round(p.pplat), dp: Math.round(p.dp), fio2: Math.round(st.fio2 * 100), peep: st.peep, pf: Math.round(pf), ph: st.ph, lact: st.lact };
      var pt = { pallor: st.sbp < 90 ? 0.5 : 0.25, mottle: st.sbp < 85 ? 0.3 : 0, sweat: 0.3, cyan: st.spo2 < 88 ? 0.3 : 0.05, mental: st.sed || st.prone ? 3 : 2,
        crackles: 0.9, rr: st.rr, airway: 'ett', trachea: st.ptx ? 0.8 : 0, neck: st.ptx ? 0.7 : 0, urine: 0.35, conc: 0.6 };
      var alerts = [];
      if (st.spo2 < 88) alerts.push({ sev: 'critical', text: 'SpO₂ &lt; 88%: ' + (st.ptx ? 'off the vent, bag, <b>DOPE</b>.' : 'fix the lung (PEEP, prone), not only the FiO₂.') });
      if (p.pplat > 30) alerts.push({ sev: 'critical', text: 'Pplat ' + Math.round(p.pplat) + ' &gt; 30: ' + (st.ptx ? 'peak <b>and</b> plateau up: stiff lung / pneumothorax.' : 'lower the VT.') });
      if (st.vt / PBW > 6.5) alerts.push({ sev: 'severe', text: 'VT ' + st.vt + ' = ' + (st.vt / PBW).toFixed(1) + ' mL/kg PBW: target <b>6</b> (420 mL).' });
      if (p.pplat <= 30 && p.dp >= 15) alerts.push({ sev: 'moderate', text: 'Driving pressure ' + Math.round(p.dp) + ' ≥ 15: lung is stiff; PEEP per table, keep VT low.' });
      if (st.ph < 7.3) alerts.push({ sev: 'moderate', text: 'pH ' + st.ph.toFixed(2) + ' &lt; 7.30: ' + (st.rr < 35 ? 'raise the RR (up to 35); do not raise the VT.' : 'RR at 35: accept (permissive hypercapnia).') });
      if (kit().map(st) < 65) alerts.push({ sev: 'critical', text: 'MAP ' + kit().map(st) + ' &lt; 65: ' + (st.ptx ? 'tension physiology: decompress.' : 'titrate norepinephrine.') });
      if (!st.ptx && !st.prone && pf < 150 && st.peep >= 14) alerts.push({ sev: 'severe', text: 'P/F ' + Math.round(pf) + ' &lt; 150 on FiO₂ ≥ 0.6: <b>prone ≥ 16 h</b>.' });
      if (st.nmb && !st.sed) alerts.push({ sev: 'critical', text: 'NMBA without sedation: sedate deeply now.' });
      if (!st.ptx && p.pplat <= 30 && p.dp < 15 && st.vt === 420) alerts.push({ sev: 'normal', text: 'Protective: VT 6 mL/kg PBW, Pplat ≤ 30, ΔP &lt; 15.' });
      return {
        vitals: vt, patient: pt, alerts: alerts,
        labs: [
          { label: 'PaO₂', value: String(Math.round(st.pao2Lab)), dir: 'low', sev: st.pao2Lab < 55 ? 'critical' : st.pao2Lab < 65 ? 'severe' : 'normal' },
          { label: 'PaCO₂', value: String(Math.round(st.paco2)), dir: 'high', sev: st.paco2 > 55 ? 'moderate' : 'normal' },
          { label: 'pH', value: st.ph.toFixed(2), dir: 'low', sev: st.ph < 7.25 ? 'severe' : st.ph < 7.3 ? 'moderate' : 'normal' },
          { label: 'P/F', value: String(Math.round(pf)), dir: 'low', sev: pf <= 100 ? 'critical' : pf < 150 ? 'severe' : pf <= 200 ? 'moderate' : 'mild' },
          { label: 'Lactate', value: st.lact.toFixed(1), dir: 'high', sev: st.lact > 4 ? 'critical' : st.lact > 2 ? 'severe' : 'normal' }
        ],
        totals: [{ label: 'elapsed', value: (st.t >= 120 ? (st.t / 60).toFixed(1) + ' h' : st.t + ' min') }, { label: 'VT/kg PBW', value: (st.vt / PBW).toFixed(1) }, { label: 'IV in', value: st.inn + ' mL' }]
      };
    },
    checks: [
      { label: 'SpO₂ 88–95%', hint: 'Not higher, not lower', test: function (vv) { return vv.spo2 >= 88 && vv.spo2 <= 95; } },
      { label: 'VT ≈ 6 mL/kg PBW', hint: 'PBW 70.6 kg → 420 mL', test: function (vv) { return vv.vt <= 460; } },
      { label: 'Pplat ≤ 30', hint: 'Inspiratory hold', test: function (vv) { return vv.pplat <= 30; } },
      { label: 'Driving pressure < 15', hint: 'Pplat − PEEP', test: function (vv) { return vv.dp < 15; } },
      { label: 'pH ≥ 7.30', hint: 'Raise RR (up to 35), not VT', test: function (vv) { return vv.ph >= 7.3; } },
      { label: 'MAP ≥ 65', hint: 'Norepinephrine; watch PEEP + sedation', test: function (vv) { return kit().map(vv) >= 65; } },
      { label: 'Prone needed?', hint: function (vv) { return vv.pf < 150 ? 'P/F ' + vv.pf + ' < 150: yes' : 'P/F ' + vv.pf + ' ≥ 150'; }, test: function () { return null; } }
    ]
  };

  /* ---------- 9) quiz ---------- */
  var WAVE_FIG = (function () {
    // pressure-time sketch: before (dashed) and now (solid); peak rises, plateau unchanged
    function wave(pk, pl, cls) {
      var y = function (v) { return (118 - v * 2.4).toFixed(1); };
      return '<path class="' + cls + '" d="M8 ' + y(10) + ' L30 ' + y(10) + ' L32 ' + y(pk - 16) + ' L74 ' + y(pk) + ' L80 ' + y(pl) + ' L104 ' + y(pl) + ' L112 ' + y(14) + ' C120 ' + y(11) + ' 130 ' + y(10) + ' 150 ' + y(10) + ' L172 ' + y(10) + '"/>';
    }
    return '<svg viewBox="0 0 230 124" role="img" aria-label="Pressure waveforms: earlier peak 32 and plateau 26; now peak 48 and plateau 26" style="max-width:340px;width:100%;background:#0f1b2b;border-radius:10px">' +
      '<g fill="none" stroke-width="2">' + wave(32, 26, 'q-old').replace('class="q-old"', 'stroke="#868e96" stroke-dasharray="4 3"') + wave(48, 26, 'q-new').replace('class="q-new"', 'stroke="#ffd43b"') + '</g>' +
      '<text x="176" y="10" fill="#ffd43b" font-size="10" font-weight="700">now: peak 48</text><text x="176" y="24" fill="#ced4da" font-size="10">before: peak 32</text><text x="176" y="58" fill="#8ce99a" font-size="10" font-weight="700">plateau 26</text><text x="176" y="70" fill="#8ce99a" font-size="10">(both)</text>' +
      '<text x="4" y="114" fill="#9fb3c8" font-size="9">PEEP 10</text></svg>';
  })();
  D.quiz = [
    { tag: 'Berlin severity', plan: [TP.ards, TP.mVent],
      q: 'Three days after acute pancreatitis, an intubated patient has new bilateral opacities and a normal LV on echo. PEEP 10 cmH₂O, FiO₂ 0.6, PaO₂ 66 mmHg. How is this classified under the Berlin definition?',
      options: ['Mild ARDS', 'Moderate ARDS', 'Severe ARDS', 'Does not meet ARDS criteria'], answer: 1,
      why: 'P/F = 66 ÷ 0.6 = 110, on PEEP ≥ 5: moderate (101–200). Timing (within 1 week), bilateral opacities and a non-cardiac origin are met.' },
    { tag: 'PBW', plan: [TP.mVent, TP.ards],
      q: 'A woman with ARDS is 165 cm tall and weighs 98 kg. What initial tidal volume best matches 6 mL/kg of predicted body weight?',
      options: ['340 mL', '390 mL', '450 mL', '590 mL'], answer: 0,
      why: 'Female PBW = 45.5 + 0.91 × (165 − 152.4) = 57.0 kg; × 6 = 342 mL. Setting VT by actual weight (98 kg × 6 = 588 mL) overstretches the small open lung.' },
    { tag: 'Driving pressure', plan: [TP.mVent, TP.mMon],
      q: 'A patient on volume control has VT 400 mL, PEEP 12, peak pressure 34 and plateau pressure 28 cmH₂O. Which values are correct?',
      options: ['Driving pressure 16; compliance 25 mL/cmH₂O', 'Driving pressure 22; compliance 18 mL/cmH₂O', 'Driving pressure 6; compliance 67 mL/cmH₂O', 'Driving pressure 28; compliance 14 mL/cmH₂O'], answer: 0,
      why: 'Driving pressure = plateau − PEEP = 28 − 12 = 16 (above the < 15 target). Static compliance = VT ÷ (plateau − PEEP) = 400 ÷ 16 = 25 mL/cmH₂O. Peak − PEEP and peak − plateau include airway resistance.' },
    { tag: 'Peak vs plateau', plan: [TP.ventc, TP.alarm], fig: WAVE_FIG, figCap: 'Same patient, 1 hour apart (volume control).',
      q: 'A ventilated patient\'s peak pressure rose from 32 to 48 cmH₂O while the plateau pressure stayed 26. SpO₂ 93%, BP stable. What is the MOST likely cause?',
      options: ['Mucus plugging the tube', 'Right tension pneumothorax', 'Worsening ARDS edema', 'Right mainstem intubation'], answer: 0,
      why: 'A higher peak with an unchanged plateau = more resistance in the airways or tube (secretions, biting, kinks, bronchospasm). A pneumothorax, mainstem tube or worse ARDS lowers compliance and raises the plateau too.' },
    { type: 'monitor', tag: 'Vent emergency', plan: [TP.pleural, TP.ventc, TP.emerg], vitals: { hr: 136, sbp: 74, dbp: 42, spo2: 80, rr: 26 },
      q: 'A patient with ARDS has the values shown. Peak pressure went from 36 to 54 and plateau from 27 to 45 cmH₂O over 2 minutes; breath sounds are absent on the left. After bagging with 100% O₂, which intervention should the nurse anticipate NEXT?',
      options: ['STAT portable chest x-ray', 'Needle decompression, then a chest tube', 'Raise PEEP to 18 cmH₂O', 'Deepen sedation and add a neuromuscular blocker'], answer: 1,
      why: 'Peak and plateau both up + a silent side + hypotension = tension pneumothorax. Decompress now; an x-ray delays care, more PEEP worsens it, and sedation does not treat a mechanical cause.' },
    { tag: 'Prone: who', plan: [TP.mProne, TP.ards],
      q: 'Which patient is the BEST candidate for prone positioning?',
      options: ['P/F 260 on FiO₂ 0.4 and PEEP 8, day 2', 'P/F 120 on FiO₂ 0.7 and PEEP 12, intubated 20 h', 'P/F 110 with an unstable thoracic spine fracture', 'P/F 140 with a MAP of 52 on two rising vasopressors'], answer: 1,
      why: 'PROSEVA criteria: P/F < 150 on FiO₂ ≥ 0.6 and PEEP ≥ 5, early in the course. An unstable spine is a contraindication; profound, worsening shock should be stabilized first. P/F 260 is mild.' },
    { type: 'sata', tag: 'Prone care', plan: [TP.mProne, TP.mPrev],
      q: 'Which actions are appropriate for a patient in the prone position? Select all that apply.',
      options: ['Turn the head and swap the arm positions every 2 hours', 'Stop enteral feeding for the whole prone session', 'Pad the forehead, chest, iliac crests and knees', 'Confirm ETT depth and bilateral breath sounds after the turn', 'Return supine at once if SpO₂ dips to 89% during repositioning', 'Lubricate the eyes and keep the lids closed'], answer: [0, 2, 3, 5],
      why: 'Swimmer position changes, padding of pressure points, airway checks after every turn and eye care prevent the common complications. Feeding usually continues (reverse Trendelenburg). A brief SpO₂ dip within the 88–95% goal is not a reason to abandon proning.' },
    { tag: 'NMBA + sedation', plan: [TP.sed, TP.meds],
      q: 'A patient receiving cisatracurium has a train-of-four of 1/4. Heart rate rose from 86 to 124, BP from 118/70 to 172/98, and tears are seen on the cheeks. What should the nurse do FIRST?',
      options: ['Increase the sedation and analgesia per orders', 'Increase the cisatracurium infusion rate', 'Give IV labetalol for the blood pressure', 'Document it as an expected response to paralysis'], answer: 0,
      why: 'Under paralysis, pain or awareness shows only as tachycardia, hypertension and tearing. NMBAs have no sedative or analgesic effect: deepen sedation and analgesia and notify the provider. The TOF 1/4 is at goal.' },
    { tag: 'TOF goal', plan: [TP.sed, TP.meds],
      q: 'What is the usual train-of-four goal for a patient on a continuous neuromuscular blocker infusion?',
      options: ['0 of 4 twitches', '1–2 of 4 twitches', '4 of 4 twitches', '3–4 of 4 with fade'], answer: 1,
      why: '1–2 twitches out of 4 means about 80–90% of receptors are blocked: enough without overdosing. 0/4 = too deep (prolonged weakness); 3–4/4 = too light.' },
    { tag: 'Conservative fluids', plan: [TP.fluid, TP.ards],
      q: 'Day 4 of ARDS: off norepinephrine for 24 h, MAP 78, urine 40 mL/h, net fluid balance +9 L, P/F 140. Which order should the nurse anticipate?',
      options: ['Furosemide IV to a negative fluid balance', 'Lactated Ringer\'s 1 L bolus for the urine output', 'Restart norepinephrine at 0.05 mcg/kg/min', 'Increase the maintenance IV rate to 150 mL/h'], answer: 0,
      why: 'Once out of shock, a conservative fluid strategy (diuresis) shortens ventilation (FACTT). Strict I&O, daily weight, K⁺, Mg²⁺ and creatinine.' },
    { tag: 'Permissive hypercapnia', plan: [TP.mVent, TP.resp],
      q: 'After VT is lowered to 6 mL/kg PBW, the ABG shows pH 7.27, PaCO₂ 58, PaO₂ 70 on FiO₂ 0.5, PEEP 10. Plateau 27, RR already 35. What is the BEST response?',
      options: ['Raise VT to 8 mL/kg PBW to lower the PaCO₂', 'Keep the settings: this pH is acceptable', 'Give sodium bicarbonate 100 mEq IV now', 'Raise the RR to 42 breaths/min'], answer: 1,
      why: 'The goal is pH ≥ 7.30, and the first fix is the rate, but the RR is already at the ARDSNet maximum of 35. Now the lower pH is accepted (permissive hypercapnia; protocol floor 7.15). A higher VT causes volutrauma; RR 42 risks auto-PEEP; bicarbonate is not routine at pH 7.27.' },
    { tag: 'ARDS vs cardiac', plan: [TP.ards, TP.ape],
      q: 'Which finding BEST supports cardiogenic pulmonary edema rather than ARDS?',
      options: ['PAWP 26 mmHg', 'Bilateral infiltrates on the chest x-ray', 'P/F ratio of 150', 'Onset within 48 hours of septic shock'], answer: 0,
      why: 'A high wedge pressure means hydrostatic (cardiogenic) edema. Both conditions show bilateral infiltrates and a low P/F; sepsis is the most common cause of ARDS.' },
    { tag: 'Global definition', plan: [TP.ards, TP.mNippv],
      q: 'A patient with pneumonia, not intubated, is on high-flow nasal cannula 50 L/min, FiO₂ 0.6, SpO₂ 91%, with new bilateral opacities on lung ultrasound. How does the 2024 global definition classify this patient?',
      options: ['Meets criteria: non-intubated ARDS', 'Not ARDS until PEEP ≥ 5 is applied', 'Not ARDS without an arterial blood gas', 'Not ARDS without a chest CT scan'], answer: 0,
      why: 'The global definition accepts high-flow ≥ 30 L/min, SpO₂/FiO₂ ≤ 315 (91 ÷ 0.6 = 152, with SpO₂ ≤ 97%) and lung ultrasound for bilateral opacities.' },
    { tag: 'Shunt', plan: [TP.ards, TP.arf],
      q: 'FiO₂ is raised from 0.6 to 1.0 and the PaO₂ only rises from 62 to 68 mmHg. Which mechanism explains this?',
      options: ['Intrapulmonary shunt', 'Dead-space ventilation', 'Alveolar hypoventilation', 'Diffusion limitation'], answer: 0,
      why: 'Blood passing collapsed, fluid-filled alveoli never meets the oxygen, so more FiO₂ adds little: refractory hypoxemia. PEEP and proning reopen alveoli. Hypoventilation and diffusion problems respond well to O₂.' },
    { tag: 'Inhaled NO', plan: [TP.mGas, TP.ards],
      q: 'Which statement about inhaled nitric oxide in ARDS is correct?',
      options: ['It is first-line for moderate ARDS', 'It lowers mortality when started early', 'It can improve oxygenation, with no proven survival benefit', 'It replaces the need for prone positioning'], answer: 2,
      why: 'iNO dilates vessels in ventilated areas and can raise the PaO₂ for a while, but trials show no survival benefit (and possible kidney injury). Use only as a short rescue bridge; wean slowly (rebound).' }
  ];

  /* ---------- 10) references ---------- */
  D.refs = {
    list: [
      'ARDS Definition Task Force; Ranieri VM, Rubenfeld GD, Thompson BT, et al. Acute respiratory distress syndrome: the Berlin Definition. JAMA. 2012;307(23):2526-2533.',
      'Matthay MA, Arabi Y, Arroliga AC, et al. A new global definition of acute respiratory distress syndrome. Am J Respir Crit Care Med. 2024;209(1):37-47.',
      'Fan E, Del Sorbo L, Goligher EC, et al. An official American Thoracic Society/European Society of Intensive Care Medicine/Society of Critical Care Medicine clinical practice guideline: mechanical ventilation in adult patients with acute respiratory distress syndrome. Am J Respir Crit Care Med. 2017;195(9):1253-1263.',
      'Qadir N, Sahetya S, Munshi L, et al. An update on management of adult patients with acute respiratory distress syndrome: an official American Thoracic Society clinical practice guideline. Am J Respir Crit Care Med. 2024;209(1):24-36.',
      'Grasselli G, Calfee CS, Camporota L, et al. ESICM guidelines on acute respiratory distress syndrome: definition, phenotyping and respiratory support strategies. Intensive Care Med. 2023;49(7):727-759.',
      'Acute Respiratory Distress Syndrome Network. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. N Engl J Med. 2000;342(18):1301-1308.',
      'Brower RG, Lanken PN, MacIntyre N, et al. Higher versus lower positive end-expiratory pressures in patients with the acute respiratory distress syndrome. N Engl J Med. 2004;351(4):327-336.',
      'Amato MBP, Meade MO, Slutsky AS, et al. Driving pressure and survival in the acute respiratory distress syndrome. N Engl J Med. 2015;372(8):747-755.',
      'Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome. N Engl J Med. 2013;368(23):2159-2168.',
      'Papazian L, Forel JM, Gacouin A, et al. Neuromuscular blockers in early acute respiratory distress syndrome. N Engl J Med. 2010;363(12):1107-1116.',
      'National Heart, Lung, and Blood Institute PETAL Clinical Trials Network; Moss M, Huang DT, Brower RG, et al. Early neuromuscular blockade in the acute respiratory distress syndrome. N Engl J Med. 2019;380(21):1997-2008.',
      'National Heart, Lung, and Blood Institute Acute Respiratory Distress Syndrome (ARDS) Clinical Trials Network; Wiedemann HP, Wheeler AP, Bernard GR, et al. Comparison of two fluid-management strategies in acute lung injury. N Engl J Med. 2006;354(24):2564-2575.',
      'Villar J, Ferrando C, Martínez D, et al. Dexamethasone treatment for the acute respiratory distress syndrome: a multicentre, randomised controlled trial. Lancet Respir Med. 2020;8(3):267-276.',
      'Combes A, Hajage D, Capellier G, et al. Extracorporeal membrane oxygenation for severe acute respiratory distress syndrome. N Engl J Med. 2018;378(21):1965-1975.',
      'Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Definitions follow Berlin 2012 and the 2024 global definition (a consensus proposal under validation). Ventilation targets follow ARDSNet and the ATS/ESICM/SCCM 2017 guideline; rescue therapies follow the 2024 ATS update and ESICM 2023, which differ on NMBA and PEEP titration. Doses are typical adult teaching values; verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
