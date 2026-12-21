/*
 * Mechanical ventilation complications — page data for ShockUI + CardioUI + PulmUI + LessonUI (formats: notes at the top of
 * assets/shock/shock.js, assets/cardio/cardio.js (classify, calc, meds, contra, spot, criteria, acls), assets/pulm/vent.js
 * (part 6: vlab waveform lab, vcomp complication map, PulmVent.fig static waveforms), assets/lesson/lesson.js (redflags,
 * points, case)). Fields marked "html" there may contain simple inline HTML.
 * Clinical source of truth: ATS/ESICM/SCCM ARDS ventilation guideline (Fan 2017: VT 4–8 mL/kg PBW,
 * plateau ≤ 30) + 2024 ATS update (Qadir: higher PEEP without prolonged recruitment maneuvers, NMBA in early severe ARDS,
 * corticosteroids, ECMO); ACCP/ATS liberation guidelines 2017 (Ouellette, Chest;
 * Schmidt executive summary + Girard, AJRCCM: SBT with inspiratory pressure augmentation (PS 5–8), protocols that minimize
 * sedation, preventive NIV after extubation in high-risk patients, cuff-leak test when at high risk of stridor, systemic steroids
 * ≥ 4 h before extubation when the cuff-leak test fails); PADIS 2018 (Devlin) + 2025 focused update (Lewis: dexmedetomidine
 * over propofol when light sedation / less delirium is the priority; no recommendation for or against antipsychotics for
 * delirium); ABCDEF bundle (Pun 2019); SHEA/IDSA/APIC 2022 VAP/VAE prevention (Klompas); CDC NHSN VAE protocol (January 2026:
 * VAC → IVAC → PVAP); AACN Practice Alert on oral care (2026); and the CCRN Exam Handbook bibliography (Hartjes 2023).
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026,
 * Adult CCRN Test Plan (assets/site/curriculum.js). Teaching values only; fictional patients.
 * Not repeated here (linked instead): intubation / RSI, first vent settings, NIV (acute-respiratory-failure.html); plateau,
 * driving pressure, PEEP tables, proning (ards.html); VAP bundle (acute-respiratory-infection.html#prevent); auto-PEEP in
 * asthma / COPD (chronic-respiratory-conditions.html); tension pneumothorax + chest tubes (../shock/obstructive.html#ptx).
 *
 * PATIENTS (keep the same numbers in the 3D journey, modules/pulmonary/journey-mvc.html):
 *  Bed 12 (bedside + simulator A + SBT mini case): 62-year-old man (he / him), 175 cm (PBW 70.6 kg), pneumonia → ARDS,
 *   day 3 on the ventilator. VC-AC VT 420 (6 mL/kg PBW), RR 22, PEEP 10, FiO₂ 0.5.
 *   Stable: HR 96, BP 122/72, SpO₂ 94%, Ppeak 32, Pplat 24 (driving pressure 14), VT out 420, ETCO₂ 38.
 *   Sudden desaturation (left tension pneumothorax): HR 134, BP 78/48, SpO₂ 79%, Ppeak 50, Pplat 42, VT out 420, ETCO₂ 24.
 *   After needle + chest tube: HR 104, BP 112/66, SpO₂ 92%, Ppeak 34, Pplat 26, ETCO₂ 36.
 *   Day 9 (SBT): FiO₂ 0.40, PEEP 5, off norepinephrine; SBT RR 24, VT 400 → RSBI 60.
 *  Bed 4 (simulator B): 71-year-old woman (she / her) with severe COPD, intubated yesterday. VC-AC VT 400, PEEP 5.
 *   Mucus plug: Ppeak 46, Pplat 20 (peak − plateau 26) → suction → Ppeak 30. Then RR raised to 26: auto-PEEP, total PEEP
 *   15 (set 5), BP 82/46 → disconnect → BP 108/60 → RR 14 + bronchodilator: total PEEP 7, BP 118/68.
 * Number checks: PBW male 50 + 0.91 × (175 − 152.4) = 70.6 kg → 6 mL/kg = 424 ≈ 420. RSBI = RR ÷ VT (L): 24 ÷ 0.40 = 60.
 * Driving pressure = Pplat − PEEP; resistance part = Ppeak − Pplat.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }
  var PV = window.PulmVent;
  var VBASE = { vt: 450, peep: 5, rr: 16, flow: 60, R: 8, C: 45, limit: 35 };
  function vf(set, o) { return PV ? PV.fig(Object.assign({}, VBASE, set), o) : ''; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '7. Mechanical ventilation complications' }],
    end: 'Done with ventilator complications?',
    endLinks: [{ label: 'Watch: When the ventilator hurts (3D journey)', href: 'journey-mvc.html', icon: 'play' },
      { label: 'Related: Acute respiratory failure (intubation, first vent settings, DOPE, alarm sorter)', href: 'acute-respiratory-failure.html#airway', icon: 'lungs' },
      { label: 'Related: ARDS (plateau ≤ 30, driving pressure, PEEP tables, proning)', href: 'ards.html#vent', icon: 'lungs' },
      { label: 'Related: Pneumonia (VAP bundle lab: head of bed, cuff pressure)', href: 'acute-respiratory-infection.html#prevent', icon: 'lungs' },
      { label: 'Related: COPD and asthma (trapped air, auto-PEEP)', href: 'chronic-respiratory-conditions.html', icon: 'lungs' },
      { label: 'Related: Status asthmaticus (asthma vent settings, auto-PEEP after intubation)', href: 'status-asthmaticus.html#vent', icon: 'lungs' },
      { label: 'Related: Obstructive shock (tension pneumothorax, needle sites, chest tubes)', href: '../shock/obstructive.html#ptx', icon: 'lungs' },
      { label: 'Related: Pleural space abnormalities (pneumothorax on the vent, chest tube center, air leaks)', href: 'pleural-space-abnormalities.html', icon: 'lungs' },
      { label: 'Skill: EKG for nurses (QT watch with haloperidol and quetiapine)', href: '../cardiovascular/ekg.html', icon: 'ecg' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Mechanical Ventilation Complications',
    lead: 'The ventilator keeps the patient alive and can hurt them too. Read the pressures, fix the crisis fast, prevent the slow harms, and get the tube out as soon as it is safe.',
    eyebrow: 'CCRN test plan · Respiratory 7',
    format: { type: 'full', min: 60 },
    hero: ['#0b2545', '#10457a', '#1c7ed6'],
    chips: ['Desat on the vent: bag with 100%', 'Peak ↑ only = airways', 'Peak + plateau ↑ = lung', 'Plateau ≤ 30', 'Cuff 20–30 cmH₂O', 'SAT + SBT daily', 'RSBI < 105'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: when the ventilator hurts', sub: 'About 2½ minutes, narrated: overstretch, a burst alveolus, trapped air, and the way back off the vent.', components: ['journey'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Bed 12 on the vent. Pick a moment, then tap the numbered chips.', components: ['bedside'] },
      { id: 'waves', nav: 'Waveform lab', title: 'Vent waveform lab', sub: 'Pick a problem. Watch the screen, press the holds, then try the fix.', components: ['vlab', 'spot@wavespot'] },
      { id: 'dope', nav: 'Desat: DOPES', title: 'Sudden desaturation on the vent', sub: 'Tap through the crisis algorithm. Bag first, then DOPES.', components: ['acls@dope'],
        links: [{ label: 'Vent alarm sorter (ARF lesson) →', href: 'acute-respiratory-failure.html#airway', ghost: true }] },
      { id: 'harms', nav: 'Complications', title: 'Complication map', sub: 'Tap a body area: what to watch for and what to do.', components: ['vcomp'] },
      { id: 'wean', nav: 'Liberation', title: 'Liberation: getting off the vent', sub: 'ABCDEF, the readiness screen, RSBI, when to stop an SBT, after the tube. Then SBT day.', components: ['points@abcdef', 'criteria@ready', 'calc@rsbi', 'contra@sbtfail', 'points@extub', 'case'] },
      { id: 'meds', nav: 'Drugs', title: 'Drug cards', sub: 'Sedation, paralysis, delirium, prophylaxis, extubation. Flip: Give or Hold if.', components: ['meds'] },
      { id: 'watchfor', nav: 'Watch for', title: 'Watch for', sub: 'Red flags on the vent and after extubation. Tap a card.', components: ['redflags'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Ventilator crisis simulator', sub: 'Two patients: a sudden desaturation, and a COPD patient with high pressures and a falling BP.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-mvc.html?embed=1',
    href: 'journey-mvc.html',
    title: '3D animation: when the ventilator hurts',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    ventc: 'Mechanical ventilation complications',
    ards: 'Acute respiratory distress syndrome (ARDS)',
    arf: 'Acute respiratory failure',
    inf: 'Acute respiratory infection (e.g., pneumonia)',
    chronic: 'Chronic conditions (e.g., COPD, asthma, bronchitis, emphysema)',
    pleural: 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)',
    hai: 'Healthcare-associated infections',
    delir: 'Delirium',
    pi: 'Pressure injury',
    mVent: 'mechanical ventilation',
    mPrev: 'prevention of complications related to mechanical ventilation and NIPPV',
    mAirway: 'airway management',
    mTrach: 'tracheostomy',
    mNippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    mTubes: 'chest tubes',
    mMon: 'respiratory monitoring devices (e.g., SPO2, SVO2, ETCO2)',
    mob: 'early mobility',
    capno: 'capnography (ETCO2)',
    sed: 'sedation',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    alarm: 'Manage device alarms based on change in patient condition',
    resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    pain: 'Conduct pain assessments',
    hacq: 'Monitor and implement strategies to prevent hospital acquired infections',
    behav: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['7. ' + TP.ventc, '3. ' + TP.ards, '4. ' + TP.arf, '5. ' + TP.inf, '8. ' + TP.pleural] },
      { label: 'Other areas', icon: 'grid', items: ['Multisystem 9. ' + TP.hai, 'Behavioral 3c. ' + TP.delir, 'Integumentary 5d. ' + TP.pi] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mVent, TP.mPrev, TP.mAirway, TP.mTrach, TP.mNippv, TP.mTubes, TP.mMon, TP.mob, TP.capno, TP.sed, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.alarm, TP.emerg, TP.resp, TP.pain, TP.hacq, TP.behav] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Third group: the first seven are Respiratory, early mobility is Musculoskeletal, capnography (ETCO2), sedation and medications are General. Respiratory is 12% of the exam.'
  };

  /* ---------- 2) bedside: Bed 12 ---------- */
  var VT_TILE = { key: 'vte', label: 'VT out', unit: 'mL' };
  var PK_TILE = { key: 'ppk', label: 'Ppeak', unit: 'cmH₂O' };
  var PL_TILE = { key: 'ppl', label: 'Pplat', unit: 'cmH₂O' };
  var CO2_TILE = { key: 'etco2', label: 'ETCO₂', unit: 'mmHg' };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 92, critLo: 88 },
    rr: { lo: 12, hi: 24, critLo: 8, critHi: 30 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    ppk: { hi: 35, critHi: 40 },
    ppl: { hi: 28, critHi: 30 },
    vte: { lo: 350, critLo: 250 },
    etco2: { lo: 35, hi: 45, critLo: 25, critHi: 55 }
  };
  D.bedside = {
    stageTitle: 'Moment',
    infoTitle: 'what you find',
    monitorTitle: 'ICU · Bed 12',
    bagLabel: 'NS',
    mapTarget: 65,
    teaching: '<b>Look at the patient, then the vent, then the monitor.</b> A vent alarm is a patient problem until proven otherwise. <b>Peak</b> = airways + lung; <b>plateau</b> (inspiratory hold) = lung only. Every shift: tube depth at the lip, cuff pressure, ETCO₂ waveform, RASS + CAM-ICU, skin under the tube.',
    pearls: [
      { icon: 'vent', text: '<b>Sudden desaturation:</b> disconnect and bag with 100% O₂. Better = machine problem. Not better = patient problem: <b>DOPES</b>.' },
      { icon: 'lungs', text: '<b>Peak AND plateau up + BP down</b> = stiff lung or tension pneumothorax. <b>Peak up, plateau the same</b> = airway: suction, bite block, kink.' },
      { icon: 'warn', text: '<b>ETCO₂ waveform gone</b> = tube out or disconnected until proven otherwise.' }
    ],
    extras: [PK_TILE, PL_TILE, VT_TILE, CO2_TILE],
    ranges: RANGES,
    infoRows: [{ key: 'vent', label: 'Vent' }, { key: 'press', label: 'Pressures' }, { key: 'problem', label: 'Problem' }, { key: 'priority', label: 'Priority' }],
    infoNote: 'Fictional patient. <b>Bed 12:</b> 62-year-old man, 175 cm (predicted body weight 70.6 kg), pneumonia with ARDS, day 3 on the ventilator. Fentanyl + propofol infusions.',
    stages: [
      { id: 'stable', label: 'Stable on the vent', short: 'Stable', col: 'Stable', sub: '08:00', sev: 'moderate',
        vitals: { hr: 96, sbp: 122, dbp: 72, spo2: 94, rr: 22, temp: 37.8, pleth: 0.8, rhythm: 'sinus', ppk: 32, ppl: 24, vte: 420, etco2: 38 },
        patient: { pallor: 0.1, sweat: 0.1, mental: 2, crackles: 0.5, rr: 22, airway: 'ett', urine: 0.5, conc: 0.4, trachea: 0 },
        info: { vent: 'VC-AC · VT 420 (6 mL/kg PBW) · RR 22 · PEEP 10 · FiO₂ 0.5', press: 'Peak 32 · plateau 24 · driving pressure 14', problem: 'None now: lung-protective settings', priority: 'Prevent harm: cuff 20–30, HOB 30–45°, SAT + SBT screen, mouth care' } },
      { id: 'desat', label: 'Sudden desaturation', short: 'Desat', col: '10:40', sub: 'alarm', sev: 'critical',
        vitals: { hr: 134, sbp: 78, dbp: 48, spo2: 79, rr: 22, temp: 37.8, pleth: 0.4, rhythm: 'stach', ppk: 50, ppl: 42, vte: 420, etco2: 24 },
        patient: { pallor: 0.45, sweat: 0.6, cyan: 0.35, mental: 2, crackles: 0.3, rr: 22, airway: 'ett', urine: 0.45, conc: 0.4, neck: 0.7, trachea: 0.6 },
        info: { vent: 'Same settings · high-pressure alarm ringing', press: 'Peak 50 · plateau 42 · both up', problem: 'Left tension pneumothorax (barotrauma)', priority: 'Bag 100% O₂, call for help, DOPES → needle decompression + chest tube' } }
    ],
    zoom: [
      { label: 'Face + tube', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Chest + neck', icon: 'lungs', viewBox: '200 140 170 128' }
    ],
    hotspots: [
      { id: 'ett', x: 150, y: 70, ax: 206, ay: 150, icon: 'ruler', title: 'Tube depth at the lip', short: 'ETT mark',
        look: ['Check the cm mark at the lip or teeth every shift and after every move (e.g., 23 cm)', 'Deeper than charted = right mainstem risk; shallower = cuff near the cords', 'Secure it; reposition oral tubes per protocol to protect the lips'],
        now: ['23 cm at the lip, as charted', '23 cm at the lip: not displaced'] },
      { id: 'cuff', x: 254, y: 96, ax: 214, ay: 158, icon: 'gauge', title: 'Cuff: pressure + leak', short: 'Cuff',
        look: ['Cuff pressure 20–30 cmH₂O by manometer every shift (and after moves)', '< 20: secretions slip past (VAP), air leaks out (low VT, gurgling at the mouth)', '> 30: blood flow to the tracheal wall falls: ulcers, stenosis'],
        now: ['24 cmH₂O, no air at the mouth', '25 cmH₂O, no leak: the cuff is not the problem'] },
      { id: 'chest', x: 396, y: 124, ax: 286, ay: 200, icon: 'lungs', title: 'Chest rise', short: 'Rise',
        look: ['Equal rise both sides with each vent breath', 'One side lagging = pneumothorax, mainstem tube, mucus plug with collapse', 'Patient breaths between vent breaths, double breaths, belly sucking in = dyssynchrony'],
        now: ['Equal, synchronous', 'Left side barely moves, left chest looks bigger'] },
      { id: 'sounds', x: 470, y: 176, ax: 300, ay: 214, icon: 'steth', title: 'Breath sounds', short: 'Sounds',
        look: ['Listen both sides, front and back, after any alarm', 'Absent on one side: pneumothorax or mainstem; coarse rhonchi: suction', 'Wheeze: bronchospasm (peak up, plateau same)'],
        now: ['Crackles both bases, equal air entry', 'Absent on the left; crackles on the right'] },
      { id: 'subq', x: 338, y: 300, ax: 262, ay: 188, icon: 'hand', title: 'Subcutaneous emphysema', short: 'Crepitus',
        look: ['Crackling under the fingers (like Rice Krispies) at the neck, chest or face', 'Air leaking from the lung or airway: barotrauma, pneumothorax, tracheal injury', 'Mark the edge with a pen and watch if it spreads'],
        now: ['None', 'Crepitus over the left upper chest'] },
      { id: 'trachea', x: 96, y: 160, ax: 209, ay: 178, icon: 'user', title: 'Trachea + neck veins', short: 'Trachea',
        look: ['Trachea midline above the sternal notch', 'Shifted away from one side + distended neck veins + hypotension = tension pneumothorax (a late sign: don\'t wait for it)'],
        now: ['Midline, flat neck veins', 'Shifted to the right, neck veins distended'] },
      { id: 'belly', x: 500, y: 300, ax: 380, ay: 262, icon: 'gi', title: 'Abdomen', short: 'Belly',
        look: ['Tight, distended belly pushes the diaphragm up: plateau rises (chest wall stiffness)', 'Check gastric tube placement and residual per protocol; bowel sounds, stools', 'Stress ulcer bleeding: coffee-ground aspirate, melena, Hb drop'],
        now: ['Soft, OG tube on low suction', 'Soft: not the cause'] },
      { id: 'rass', x: 300, y: 64, ax: 196, ay: 128, icon: 'brain', title: 'Sedation (RASS) + pain (CPOT)', short: 'RASS',
        look: ['Analgesia first; target light sedation (RASS −2 to 0) unless paralyzed or in severe ARDS', 'Agitation or fighting the vent: pain? hypoxemia? full bladder? delirium? Don\'t just sedate', 'Daily SAT paired with the SBT'],
        now: ['RASS −2, CPOT 1', 'RASS +1, coughing, CPOT 4: why?'] },
      { id: 'cam', x: 96, y: 60, ax: 188, ay: 120, icon: 'eye', title: 'Delirium (CAM-ICU)', short: 'CAM-ICU',
        look: ['CAM-ICU every shift once RASS ≥ −3', 'Positive = acute change or fluctuation + inattention + (disorganized thinking or altered level of consciousness)', 'Hypoactive delirium is the most missed'],
        now: ['Negative this morning', 'Not testable now: crisis first'] },
      { id: 'skin', x: 254, y: 150, ax: 212, ay: 152, icon: 'face', title: 'Skin at the tube + mouth', short: 'Skin',
        look: ['Lips, corners of the mouth, tongue, cheeks under the tube holder: device-related pressure injury', 'Move the tube side to side per protocol; padding under ties', 'Mouth care with tooth brushing on schedule'],
        now: ['Small red area at the left lip corner: tube moved to the right', 'Same: later'] },
      { id: 'vent', x: 560, y: 52, icon: 'vent', title: 'Vent screen', short: 'Vent',
        look: ['Peak, plateau (hold), PEEP, exhaled VT, RR, minute volume, alarms', 'Peak − plateau > 10 = airway resistance problem', 'Plateau > 30 or driving pressure ≥ 15 = overstretch risk'],
        now: ['Peak 32, plateau 24, VT 420, no alarm', 'High-pressure alarm: peak 50, plateau 42'] }
    ]
  };

  /* ---------- 3) waveform lab ---------- */
  D.vlab = {
    intro: 'Volume control: the vent pushes the same <b>VT</b> at a constant flow, so the <b>pressure</b> shows how hard that was. <span class="vl-key"><b style="color:#b8860b">pressure</b> · <b style="color:#0c8599">flow</b> · <b style="color:#7048e8">volume</b></span>',
    base: VBASE,
    problems: [
      { id: 'normal', label: 'Normal', sub: 'baseline', sev: 'normal',
        text: 'Peak 23, plateau 15 (hold), PEEP 5. Flow returns to zero before every breath; the volume comes all the way back.' },
      { id: 'res', label: 'Resistance ↑', sub: 'peak only', sev: 'severe', set: { tau: 0.4 },
        text: '<b>Peak ↑, plateau the same</b>: the push is through a narrow pipe. The lung itself is no stiffer.',
        causes: [
          { id: 'sec', label: 'Secretions', set: { R: 28, tau: 0.4 }, do: 'Suction (only when needed: coarse sounds, visible secretions, sawtooth flow). Humidify. Mobilize.' },
          { id: 'bite', label: 'Biting', set: { R: 36, tau: 0.4 }, do: 'Bite block. Assess pain and sedation (CPOT, RASS) first.',
            fix: { label: 'Bite block + pain/sedation review', set: { R: 8, tau: 0.36 }, text: 'Bite block in, pain treated: peak back to 23. Plateau never changed.' } },
          { id: 'kink', label: 'Kinked tube', set: { R: 32, tau: 0.4 }, do: 'Trace the circuit from the patient to the vent; straighten; drain water from the tubing.',
            fix: { label: 'Straighten the circuit', set: { R: 8, tau: 0.36 }, text: 'Tubing straightened and drained: peak back to 23. Plateau never changed.' } },
          { id: 'bronch', label: 'Bronchospasm', set: { R: 30, tau: 1.6 }, do: 'Bronchodilator (in-line MDI or neb). Wheeze + flow slow to return to zero: watch for trapped air.',
            fix: { label: 'Bronchodilator', set: { R: 12, tau: 0.6 }, text: 'In-line bronchodilator: airways open, peak down to 27, flow back to zero before the next breath. Plateau never changed.' } }
        ],
        fix: { label: 'Suction / clear it', set: { R: 8, tau: 0.36 }, text: 'Cleared: peak back to 23. Plateau never changed.' } },
      { id: 'comp', label: 'Compliance ↓', sub: 'peak + plateau', sev: 'critical',
        text: '<b>Peak AND plateau ↑</b> (peak − plateau stays normal): the lung or chest wall got stiff. Same VT, more pressure: higher driving pressure = more lung injury.',
        causes: [
          { id: 'ptx', label: 'Pneumothorax', set: { C: 16 }, do: '<b>BP falling + one side silent + trachea shifted = tension pneumothorax:</b> bag with 100% O₂, needle decompression, chest tube. Don\'t wait for the x-ray.',
            fix: { label: 'Needle + chest tube', set: { C: 45 }, text: 'Air out (needle, then chest tube): lung re-expanded, plateau back to 15, peak 23.' } },
          { id: 'main', label: 'Mainstem tube', set: { C: 22 }, do: 'Tube too deep (usually right): left side quiet. Check the cm at the lip; RT pulls back to the charted depth per order; chest x-ray.',
            fix: { label: 'Pull back to charted cm', set: { C: 45 }, text: 'Tube pulled back to the charted cm (per order): left side ventilated again, plateau back to 15, peak 23. Chest x-ray to confirm; re-secure.' } },
          { id: 'ards', label: 'Worse ARDS / edema', set: { C: 20 }, do: 'Lower VT toward 4–6 mL/kg PBW to keep plateau ≤ 30; check PEEP, fluids, prone if P/F &lt; 150.',
            fix: { label: 'Lower VT (plateau ≤ 30)', set: { vt: 280 }, text: 'VT lowered toward 4 mL/kg PBW (280 mL), per order: plateau 19, driving pressure 14. The lung is still stiff; the ARDS itself improves over days. Accept a higher CO₂.' } },
          { id: 'abd', label: 'Tight belly', set: { C: 24 }, do: 'Decompress the stomach (OG to suction), bladder pressure for intra-abdominal hypertension, head up.',
            fix: { label: 'Decompress the belly', set: { C: 40 }, text: 'Stomach decompressed, cause treated: chest wall softer, plateau down to 16, peak 24.' } }
        ] },
      { id: 'auto', label: 'Auto-PEEP', sub: 'trapped air', sev: 'critical', set: { rr: 24, R: 20, tau: 2.9, patient: 'COPD on the vent: BP falling, neck veins up, quiet chest.' },
        text: '<b>Flow does not return to zero</b> before the next breath: air is trapped (breath stacking). Pressure on the airway gauge still reads PEEP 5; the <b>expiratory hold</b> shows the real alveolar pressure.',
        do: 'BP falling? <b>Disconnect for 10–30 s</b> and let the air out (gentle chest pressure if needed). Then: slower rate, shorter inspiration / more expiratory time, bronchodilator, treat pain and air hunger.',
        fix: { label: 'Slow the rate', set: { rr: 12, R: 14 }, text: 'RR 12 + bronchodilator: longer exhale, flow reaches (nearly) zero, total PEEP drops from 15 to about 7–8, BP recovers.' } },
      { id: 'leak', label: 'Leak / disconnect', sub: 'low pressure', sev: 'severe',
        text: '<b>Low pressure + low exhaled VT</b>: the air the vent pushes doesn\'t come back. The volume trace never returns to baseline.',
        causes: [
          { id: 'cuff', label: 'Cuff leak', set: { leak: 0.3 }, do: 'Gurgling at the mouth? Check cuff pressure (20–30). Tube depth: a tube that slid up puts the cuff at the cords. Still leaking = notify; tube exchange may be needed.',
            fix: { label: 'Re-inflate the cuff', set: { leak: 0 }, text: 'Cuff at 25 cmH₂O, tube at the charted cm: sealed, pressures and exhaled VT back to normal.' } },
          { id: 'disc', label: 'Disconnected', set: { disc: true }, do: '<b>Reconnect.</b> Check every joint from the tube to the vent. Patient off the vent and distressed: bag with 100% O₂.',
            fix: { label: 'Reconnect', set: { disc: false }, text: 'Reconnected and every joint checked: pressures and exhaled VT back to normal.' } },
          { id: 'ext', label: 'Tube out', set: { disc: true, patient: 'Patient talking or moaning, ETCO₂ waveform gone.' }, do: '<b>Unplanned extubation:</b> call for help, stay with the patient, bag-mask with 100% O₂ if not breathing well; prepare to re-intubate.',
            fix: { label: 'Re-intubate (team)', set: { disc: false }, text: 'New tube confirmed with waveform ETCO₂: pressures and VT back.' } }
        ] },
      { id: 'dys', label: 'Dyssynchrony', sub: 'fighting the vent', sev: 'moderate',
        text: 'The patient\'s brain and the vent disagree. The waveform shows it before the patient looks distressed.',
        causes: [
          { id: 'dbl', label: 'Double trigger', set: { dbl: true }, do: 'Two breaths stacked = almost double VT (overstretch). Patient wants a bigger or longer breath: tell RT and the provider (settings, longer inspiratory time), treat pain and anxiety.' },
          { id: 'starve', label: 'Flow starvation', set: { starve: 10 }, do: 'Pressure curve sags (scooped) while the patient pulls harder than the set flow. Raise the flow or change the mode per RT / provider; treat the cause of air hunger (fever, acidosis, pain).' }
        ],
        fix: { label: 'Match the vent', set: { dbl: false, starve: 0 }, text: 'Settings matched to the patient: one smooth breath, normal pressure curve.' } }
    ],
    labels: { hold: 'Inspiratory hold', ehold: 'Expiratory hold' }
  };
  D.wavespot = {
    title: 'Read the screen',
    prompt: 'What is the problem?',
    cols: 2,
    labels: { next: 'Next screen', again: 'Read again', perfect: 'perfect: you can read a vent screen.', retry: 'right. Read them again.' },
    options: [{ id: 'res', label: 'Airway resistance ↑', icon: 'block', sev: 'severe' }, { id: 'comp', label: 'Stiff lung / chest', icon: 'lungs', sev: 'critical' },
      { id: 'auto', label: 'Auto-PEEP', icon: 'clock', sev: 'critical' }, { id: 'leak', label: 'Leak / disconnect', icon: 'drop', sev: 'info' }],
    cases: [
      { fig: vf({ R: 30, tau: 0.4 }, { hold: 'insp', vol: false, label: 'Pressure peak 45 with plateau 15 during an inspiratory hold' }), clues: ['Peak 45, plateau 15 (hold)', 'Coarse rhonchi'], answer: 'res', why: 'Peak − plateau = 30: the push is through the airways (secretions). <b>Suction.</b>' },
      { fig: vf({ C: 18 }, { hold: 'insp', vol: false, label: 'Peak 38 with plateau 30' }), clues: ['Peak 38, plateau 30', 'Left side quiet, tube 27 cm (was 23)'], answer: 'comp', why: 'Both up = compliance. Tube too deep (right mainstem): one lung takes the whole VT. Pull back to the charted depth per order.' },
      { fig: vf({ rr: 24, R: 20, tau: 2.9 }, { hold: 'exp', label: 'Expiratory flow does not return to zero; expiratory hold shows total PEEP 15 with set PEEP 5' }), clues: ['COPD, BP 84/48', 'Expiratory hold: 15 (set 5)'], answer: 'auto', why: 'Flow never reaches zero, total PEEP 15 vs set 5 = 10 of auto-PEEP. <b>Disconnect briefly</b>, then slow the rate.' },
      { fig: vf({ leak: 0.3 }, { label: 'Low peak pressure; the volume trace does not return to baseline' }), clues: ['Gurgling at the mouth', 'Exhaled VT 315 (set 450)'], answer: 'leak', why: 'Cuff leak: low pressure, low exhaled VT, volume never comes back. Check cuff pressure and tube depth.' },
      { fig: vf({ R: 32, tau: 0.4 }, { vol: false, label: 'Sharp high peak pressure' }), clues: ['Peak 47, plateau 15', 'Agitated, teeth clenched on the tube'], answer: 'res', why: 'Biting = obstruction: bite block, and ask why (pain, delirium, light sedation).' },
      { fig: vf({ C: 20 }, { hold: 'insp', vol: false, label: 'Peak 36, plateau 28' }), clues: ['Peak 36, plateau 28', 'Belly tense, bladder pressure 24'], answer: 'comp', why: 'A tight abdomen stiffens the chest wall: plateau rises. Decompress, tell the provider (intra-abdominal hypertension).' },
      { fig: vf({ disc: true }, { label: 'Flat pressure line near zero, flow out with no return' }), clues: ['Pressure near 0', 'SpO₂ falling, ETCO₂ gone'], answer: 'leak', why: 'Disconnected (or tube out). Reconnect; ETCO₂ gone with a patient who is talking = extubated: bag-mask and call for help.' }
    ]
  };

  /* ---------- 4) DOPES crisis algorithm ---------- */
  D.dope = {
    tabs: [
      { id: 'desat', label: 'Sudden desaturation', sub: 'DOPES', icon: 'vent', sev: 'critical', start: 'd0', nodes: {
        d0: { title: 'SpO₂ falling, alarm ringing', sev: 'critical', text: '<b>Call for help.</b> FiO₂ to 100% isn\'t enough: <b>disconnect from the vent and bag with 100% O₂</b> (PEEP valve). Feel the bag.',
          opts: [{ label: 'Better with the bag', to: 'eq', sev: 'normal' }, { label: 'Still bad, bag stiff', to: 'd1', sev: 'critical' }] },
        eq: { title: 'E: Equipment (the machine)', sev: 'moderate', do: ['Keep bagging; RT checks the vent, circuit, O₂ supply, settings', 'Swap the circuit or the vent if faulty', 'Back on only when it works'] },
        d1: { title: 'D: Displacement?', text: 'ETCO₂ waveform? cm at the lip? Air at the mouth, patient vocalizing?',
          opts: [{ label: 'ETCO₂ gone / tube out', to: 'dx', sev: 'critical' }, { label: 'Deeper, one side quiet', to: 'dm', sev: 'severe' }, { label: 'Tube OK', to: 'o1', sev: 'normal' }] },
        dx: { title: 'Tube out: unplanned extubation', sev: 'critical', do: ['Remove a partly out tube per protocol; <b>never push it back in</b>', 'Bag-mask 100% O₂ (oral airway, jaw thrust)', 'Airway team + RSI drugs + new tube; waveform ETCO₂ after'] },
        dm: { title: 'Mainstem intubation', sev: 'severe', do: ['Tube too deep (usually right): left side quiet', 'RT / provider pulls back to the charted cm', 'Chest x-ray; re-secure and re-chart the depth'] },
        o1: { title: 'O: Obstruction?', text: 'Pass a suction catheter. Biting? Kinked tubing?',
          opts: [{ label: 'Won\'t pass / thick plug', to: 'ox', sev: 'severe' }, { label: 'Passes easily', to: 'p1', sev: 'normal' }] },
        ox: { title: 'Clear the obstruction', sev: 'severe', do: ['Suction; bite block; straighten the circuit', 'Catheter won\'t pass at all = blocked tube: <b>replace the tube</b>', 'Then: humidify, analgesia, sedation review'] },
        p1: { title: 'P: Pneumothorax?', text: 'Chest rise, breath sounds both sides, trachea, neck veins, BP. Peak AND plateau up?',
          opts: [{ label: 'One side silent + BP falling', to: 'px', sev: 'critical' }, { label: 'Equal both sides', to: 's1', sev: 'normal' }] },
        px: { title: 'Tension pneumothorax', sev: 'critical', do: ['<b>Needle decompression now</b> (provider): 4th–5th ICS just anterior to the midaxillary line (preferred in adults, ATLS) or 2nd ICS midclavicular line (classic site)', 'Then a chest tube; don\'t wait for the x-ray', 'Back on the vent at lung-protective settings'], note: 'Needle sites and chest tubes: Obstructive shock lesson.' },
        s1: { title: 'S: Stacked breaths?', text: 'COPD or asthma? Flow not back to zero? BP falling, especially while bagging fast?',
          opts: [{ label: 'Yes: air trapping', to: 'sx', sev: 'critical' }, { label: 'No', to: 'zz', sev: 'info' }] },
        sx: { title: 'Auto-PEEP', sev: 'critical', do: ['<b>Disconnect 10–30 s</b>; gentle chest pressure if needed', 'Bag slowly (8–10 /min); vent: lower rate, more exhale time', 'Bronchodilator; treat pain and air hunger'] },
        zz: { title: 'Look wider', sev: 'info', do: ['Bronchospasm, mucus plug deeper, worse ARDS, PE, pulmonary edema', 'ABG, chest x-ray, bedside ultrasound', 'Sedation / pain / dyssynchrony: CPOT, RASS'] } } },
      { id: 'extub', label: 'Unplanned extubation', sub: 'tube out', icon: 'warn', sev: 'severe', start: 'u0', nodes: {
        u0: { title: 'Tube out (or cuff at the cords)', sev: 'critical', text: 'Talking or moaning, ETCO₂ waveform gone, low-pressure alarm, tube shorter at the lip. <b>Call for help, stay with the patient.</b>',
          opts: [{ label: 'Breathing well', to: 'u1', sev: 'normal' }, { label: 'Struggling / SpO₂ falling', to: 'u2', sev: 'critical' }] },
        u1: { title: 'Support + watch', sev: 'moderate', do: ['Remove the tube fully (cuff down); O₂ by mask or high-flow', 'Sit up, suction the mouth; SpO₂, RR, work of breathing, stridor', 'Provider decides: watch (some never need it back) or re-intubate'] },
        u2: { title: 'Bag + re-intubate', sev: 'critical', do: ['Bag-mask 100% O₂ with an oral airway', 'Airway team, RSI drugs, suction, video laryngoscope', 'Waveform ETCO₂ to confirm'] } },
        note: 'Prevention: secure the tube, check the cm mark each shift, light sedation with a plan, treat delirium, explain to the patient; restraints only per policy.' }
    ]
  };

  /* ---------- 5) complication map ---------- */
  D.vcomp = {
    zones: [{ id: 'lungs', label: 'Lungs', icon: 'lungs' }, { id: 'heart', label: 'Heart', icon: 'heart' }, { id: 'airway', label: 'Airway', icon: 'vent' },
      { id: 'face', label: 'Mouth + face', icon: 'face' }, { id: 'brain', label: 'Brain', icon: 'brain' }, { id: 'gut', label: 'Gut', icon: 'gi' },
      { id: 'legs', label: 'Legs', icon: 'legs' }, { id: 'body', label: 'Whole body', icon: 'user' }],
    items: [
      { id: 'vili', zone: 'lungs', sev: 'critical', icon: 'lungs', label: 'Ventilator-induced lung injury', when: 'baro · volu · atelec · biotrauma',
        signs: ['<b>Barotrauma:</b> high pressure → air leak (pneumothorax, subcutaneous emphysema)', '<b>Volutrauma:</b> too much volume overstretches alveoli; <b>atelectrauma:</b> open-close-open of collapsed units', '<b>Biotrauma:</b> the injured lung releases inflammatory mediators → other organs fail'],
        do: ['VT 6 mL/kg PBW (4–8), <b>plateau ≤ 30</b>, driving pressure &lt; 15', 'Enough PEEP to keep units open', 'Prevent double triggering (stacked breaths)'], link: { label: 'Lung-protective ventilation (ARDS)', href: 'ards.html#vent' } },
      { id: 'ptx', zone: 'lungs', sev: 'critical', icon: 'warn', label: 'Pneumothorax', when: 'sudden, any time',
        signs: ['Sudden SpO₂ fall, peak + plateau up, BP down', 'One side silent, hyperresonant; subcutaneous air', 'Late: trachea shifted away, distended neck veins'],
        do: ['Bag 100% O₂; needle decompression + chest tube', 'Don\'t wait for the x-ray when unstable'], link: { label: 'Tension pneumothorax (Obstructive shock)', href: '../shock/obstructive.html#ptx' } },
      { id: 'vap', zone: 'lungs', sev: 'severe', icon: 'virus', label: 'Ventilator-associated pneumonia', when: '> 48 h on the vent',
        signs: ['New fever, purulent secretions, rising WBC', 'More O₂ or PEEP needed; new infiltrate'],
        do: ['Bundle (SHEA 2022): HOB 30–45°, daily SAT + SBT, oral care with toothbrushing (no chlorhexidine), early mobility, circuit changed only if soiled or broken', 'Also: subglottic suction tube if the vent is expected &gt; 48–72 h; cuff 20–30 cmH₂O to stop leaks and protect the trachea', 'Cultures before antibiotics'], link: { label: 'VAP bundle lab (Pneumonia lesson)', href: 'acute-respiratory-infection.html#prevent' } },
      { id: 'vae', zone: 'lungs', sev: 'moderate', icon: 'flask', label: 'Ventilator-associated events', when: 'CDC surveillance',
        signs: ['<b>VAC:</b> ≥ 2 days stable or improving, then daily minimum PEEP up ≥ 3 or FiO₂ up ≥ 0.20 for ≥ 2 days', '<b>IVAC:</b> VAC + temp &gt; 38 / &lt; 36 or WBC ≥ 12,000 / ≤ 4,000 + a new antimicrobial ≥ 4 days', '<b>PVAP:</b> IVAC + purulent secretions and / or a positive respiratory culture'],
        do: ['Causes: pneumonia, fluid overload, atelectasis, ARDS', 'Same prevention: less sedation, SAT + SBT, conservative fluids, mobility'] },
      { id: 'o2tox', zone: 'lungs', sev: 'moderate', icon: 'drop', label: 'Oxygen toxicity', when: 'high FiO₂ for long',
        signs: ['FiO₂ &gt; 0.6 for &gt; 24–48 h', 'Absorption atelectasis; worsening lung injury'],
        do: ['Wean FiO₂ to the lowest that keeps the target (often SpO₂ 92–96%; 88–95% in ARDS)', 'Use PEEP, not only O₂'] },
      { id: 'autop', zone: 'heart', sev: 'critical', icon: 'heart', label: 'Auto-PEEP → hypotension', when: 'COPD, asthma, fast rates',
        signs: ['Flow not back to zero; expiratory hold shows total PEEP &gt; set', 'BP falls, neck veins up, quiet chest; can cause PEA'],
        do: ['Disconnect 10–30 s', 'Slower rate, longer exhale, bronchodilator; treat air hunger'] },
      { id: 'lowco', zone: 'heart', sev: 'severe', icon: 'heart', label: 'Low cardiac output with PEEP', when: 'high PEEP, low volume',
        signs: ['Positive pressure squeezes the veins in the chest: less venous return, lower preload', 'BP drops after intubation or a PEEP increase, worse when dry'],
        do: ['Check BP after every PEEP change', 'Volume status, fluid per order; vasopressor if needed', 'Avoid more PEEP than the lung needs'] },
      { id: 'cuff', zone: 'airway', sev: 'severe', icon: 'gauge', label: 'Tracheal injury, stenosis', when: 'cuff too tight, long tube time',
        signs: ['Cuff pressure &gt; 30 cmH₂O (or under-inflated &lt; 20: leaks, aspiration)', 'Later: stridor, tracheomalacia, tracheoesophageal fistula (feeds in secretions)'],
        do: ['Cuff <b>20–30 cmH₂O</b> by manometer every shift', 'Minimal-occlusion technique per policy; no "just add air"'] },
      { id: 'self', zone: 'airway', sev: 'critical', icon: 'warn', label: 'Self-extubation', when: 'agitated, delirious, light sedation',
        signs: ['Hands near the tube, pulling, low-pressure alarm, ETCO₂ gone', 'Voice = tube out'],
        do: ['Call for help, bag-mask, prepare to re-intubate', 'Prevent: secure tube, explain, treat pain + delirium, restraints only per policy'] },
      { id: 'asp', zone: 'airway', sev: 'severe', icon: 'drop', label: 'Aspiration', when: 'secretions above the cuff',
        signs: ['Secretions pool above the cuff and leak past it', 'Tube feed in suctioned secretions; new infiltrate'],
        do: ['HOB 30–45°, cuff 20–30, subglottic suction', 'Gastric tube position checks per protocol; hold feeds when lying flat'] },
      { id: 'sinus', zone: 'face', sev: 'mild', icon: 'face', label: 'Sinusitis', when: 'nasal tubes',
        signs: ['Fever without another source, purulent nasal drainage', 'Nasal tubes block sinus drainage'],
        do: ['Prefer oral tubes', 'Look for it when the fever has no source'] },
      { id: 'pi', zone: 'face', sev: 'moderate', icon: 'bandage', label: 'Pressure injury', when: 'tube, ties, prone',
        signs: ['Lips, mouth corners, tongue, cheeks, ears under ties', 'Prone: face, chin, chest, knees'],
        do: ['Move the oral tube side to side per protocol; padding', 'Prone: reposition head, foam on the face, check every 2 h'] },
      { id: 'delir', zone: 'brain', sev: 'severe', icon: 'brain', label: 'Delirium', when: 'up to most ventilated patients',
        signs: ['CAM-ICU positive: acute change + inattention + disorganized thinking or altered LOC', 'Hypoactive: quiet, easy to miss'],
        do: ['ABCDEF bundle: lighter sedation, avoid benzodiazepines, sleep, mobility, family, glasses + hearing aids', 'Look for causes: hypoxemia, infection, drugs, withdrawal'] },
      { id: 'oversed', zone: 'brain', sev: 'moderate', icon: 'drop', label: 'Oversedation', when: 'deep infusions',
        signs: ['RASS −3 to −5 when the goal is −2 to 0', 'Longer vent time, more delirium, more pressure injury'],
        do: ['Analgesia first; light sedation target', 'Daily SAT paired with the SBT'] },
      { id: 'gi', zone: 'gut', sev: 'severe', icon: 'gi', label: 'Stress ulcer, GI bleed', when: 'vent > 48 h + other risks',
        signs: ['Coffee-ground aspirate, melena, Hb falling', 'Also: ileus, constipation, distension (raises plateau)'],
        do: ['Stress ulcer prophylaxis for high-risk patients per protocol', 'Early enteral nutrition, bowel regimen'] },
      { id: 'dvt', zone: 'legs', sev: 'severe', icon: 'legs', label: 'DVT / PE', when: 'immobile, inflamed',
        signs: ['Unilateral leg swelling; sudden ↑ dead space (ETCO₂ falls, PaCO₂ rises), tachycardia'],
        do: ['Pharmacologic prophylaxis (heparin or enoxaparin) unless bleeding risk; SCDs', 'Early mobility'], link: { label: 'Pulmonary embolism lesson', href: 'pulmonary-embolus.html' } },
      { id: 'icuaw', zone: 'body', sev: 'moderate', icon: 'user', label: 'ICU weakness + diaphragm', when: 'days of rest',
        signs: ['Symmetric limb weakness; weak cough', 'Diaphragm thins within days of full support: fails SBTs'],
        do: ['Early mobility (E of ABCDEF)', 'Let the patient trigger breaths; avoid needless paralysis', 'Limit steroids + paralytics together'] },
      { id: 'fluid', zone: 'body', sev: 'mild', icon: 'drop', label: 'Fluid retention', when: 'positive pressure',
        signs: ['Positive pressure + stress raise ADH: less urine, edema', 'Positive balance, weight up'],
        do: ['Daily weight, strict I&O', 'Conservative fluids once off pressors; diuretic per order'] },
      { id: 'dep', zone: 'body', sev: 'moderate', icon: 'vent', label: 'Ventilator dependence', when: 'failed SBTs, long stay',
        signs: ['Repeated SBT failure; weakness, delirium, fluid overload, malnutrition'],
        do: ['Find the reason for each failure', 'Tracheostomy discussion; rehab and nutrition'] }
    ]
  };

  /* ---------- 6) liberation ---------- */
  D.abcdef = { items: [
    { icon: 'steth', label: 'A: Assess, prevent, manage pain', text: 'CPOT or BPS every 4 h and before procedures. <b>Analgesia first</b>, then sedation.' },
    { icon: 'clock', label: 'B: Both SAT + SBT', text: 'Daily <b>spontaneous awakening trial</b>, then (if passed) a <b>spontaneous breathing trial</b>, paired.' },
    { icon: 'drop', label: 'C: Choice of sedation', text: 'Light sedation (RASS −2 to 0). Propofol or dexmedetomidine over benzodiazepines; dexmedetomidine preferred when light sedation or less delirium is the priority (PADIS 2025).' },
    { icon: 'brain', label: 'D: Delirium', text: 'CAM-ICU every shift; prevent and treat causes; sleep at night.' },
    { icon: 'legs', label: 'E: Early mobility', text: 'Sit, dangle, stand, walk: even on the vent when safe.' },
    { icon: 'user', label: 'F: Family', text: 'Engage the family at the bedside and in rounds.' }
  ] };
  D.ready = {
    title: 'Ready for an SBT today?',
    intro: 'Tick what is true (or tap a day). Every ventilated patient gets screened <b>every day</b>. First the SAT: stop or lower sedation, keep pain controlled.',
    items: [
      { id: 'cause', label: 'Cause improving', sub: 'pneumonia treated, secretions less', icon: 'check' },
      { id: 'oxy', label: 'Oxygenation OK', sub: 'FiO₂ ≤ 0.4–0.5 and PEEP ≤ 5–8', icon: 'lungs' },
      { id: 'hemo', label: 'Hemodynamically stable', sub: 'no or low-dose vasopressor, no active ischemia', icon: 'heart' },
      { id: 'trig', label: 'Breathes on their own', sub: 'triggers breaths', icon: 'vent' },
      { id: 'awake', label: 'Passed the SAT', sub: 'RASS −1 to +1, follows simple commands', icon: 'brain' },
      { id: 'cough', label: 'Cough + secretions OK', sub: 'strong cough, not suctioning every hour', icon: 'drop' }
    ],
    results: [
      { need: ['cause', 'oxy', 'hemo', 'trig', 'awake', 'cough'], label: 'Start the SBT', sev: 'normal', text: '<b>SBT for 30–120 min</b> on pressure support 5–8 with PEEP 5 (or a T-piece). Stay close; check RSBI and failure signs.' },
      { need: ['cause', 'oxy', 'hemo', 'trig'], label: 'Wake up first', sev: 'moderate', text: 'Lungs ready, brain not yet: <b>do the SAT</b> (safety screen first: no seizures, alcohol withdrawal, paralytic, active ischemia, high ICP). Then re-screen.' }
    ],
    none: { label: 'Not today', sev: 'severe', text: 'Keep supporting; screen again tomorrow. Still do a SAT if it is safe: lighter sedation shortens vent time.' },
    tiers: ['Not today', 'Wake up first', 'Start the SBT'],
    presets: [
      { label: 'Bed 12, day 3: FiO₂ 0.5, PEEP 10', on: ['trig'] },
      { label: 'Day 9: FiO₂ 0.4, PEEP 5, RASS −3', on: ['cause', 'oxy', 'hemo', 'trig', 'cough'] },
      { label: 'Day 9 after the SAT: RASS 0', on: ['cause', 'oxy', 'hemo', 'trig', 'awake', 'cough'] }
    ]
  };
  D.rsbi = {
    intro: 'Rapid shallow breathing index: in the first minutes of the SBT, <b>fast and shallow</b> = likely to fail.',
    tabs: [
      { id: 'rsbi', label: 'RSBI', sub: 'f ÷ VT', icon: 'calc', name: 'RSBI', unit: 'breaths/min/L', dec: 0,
        formula: 'RSBI = RR ÷ VT in <b>liters</b> (e.g., 400 mL = 0.40 L)',
        inputs: [{ key: 'rr', label: 'Respiratory rate', unit: '/min', min: 4, max: 60, step: 1, value: 24 }, { key: 'vt', label: 'Spontaneous VT', unit: 'mL', min: 100, max: 900, step: 10, value: 400 }],
        calc: function (v) { return v.rr / (v.vt / 1000); },
        show: function (v, r) { return v.rr + ' ÷ ' + (v.vt / 1000).toFixed(2) + ' = <b>' + Math.round(r) + '</b>' + ''; },
        bands: [{ max: 105, sev: 'normal', label: '< 105: likely to pass', text: 'Keep going: watch the patient, not just the number.' }, { sev: 'critical', label: '≥ 105: likely to fail', text: 'Rapid shallow breathing. Assess for distress; tell the team; usually back to rest settings.' }],
        band: function (v) {
          if (v.rr > 35) return { sev: 'critical', label: 'RR > 35: stop criterion', text: 'RR &gt; 35 sustained means the SBT has failed, whatever the RSBI. Back to rest settings; tell the team.' };
          if (v.rr < 8) return { sev: 'moderate', label: 'RR < 8: check the patient', text: 'Very slow breathing: oversedated or apneic spells? Check RASS, ETCO₂ and apnea alarms before reading the RSBI.' };
          return null;
        },
        scale: { min: 0, max: 200 },
        presets: [{ label: 'Bed 12: RR 24, VT 400', vals: { rr: 24, vt: 400 } }, { label: 'RR 38, VT 280', vals: { rr: 38, vt: 280 } }, { label: 'RR 30, VT 300', vals: { rr: 30, vt: 300 } }] }
    ],
    note: 'RSBI (Yang and Tobin): a predictor, not a rule. Measure it on minimal support in the first minutes of the trial.'
  };
  D.sbtfail = {
    title: 'Stop the SBT?',
    prompt: 'Bed 12 is 30 min into his SBT (baseline HR 88, BP 124/72). Tap every finding that means STOP and put him back on rest settings. Then Check.',
    labels: { abs: 'Stop: back to rest settings', rel: 'Watch closely', no: 'OK: keep going' },
    items: [
      { text: 'RR 38 for over 5 min', kind: 'abs', why: 'RR &gt; 35 sustained = failure.' },
      { text: 'SpO₂ 87%', kind: 'abs', why: 'SpO₂ &lt; 90% = failure.' },
      { text: 'HR 88 → 118', kind: 'abs', why: '34% rise: HR change &gt; 20% (or &gt; 140) = failure.' },
      { text: 'BP 124 → 166 systolic', kind: 'abs', why: 'SBP change &gt; 20% (or &gt; 180 / &lt; 90) = failure.' },
      { text: 'Sweaty, anxious, agitated', kind: 'abs', why: 'Diaphoresis, agitation, anxiety = failure signs.' },
      { text: 'Neck muscles working, belly sucks in', kind: 'abs', why: 'Accessory muscles, paradoxical breathing = tiring.' },
      { text: 'RR 24, calm', kind: 'no', why: 'Fine.' },
      { text: 'HR 88 → 96', kind: 'no', why: '9%, under 20%: fine.' },
      { text: 'Coughs up secretions on his own', kind: 'no', why: 'Good: a strong cough predicts success after extubation.' },
      { text: 'Anxious at first, settles with coaching', kind: 'rel', why: 'Coach and watch; worsening = failure.' }
    ]
  };
  D.extub = { items: [
    { icon: 'gauge', label: 'Cuff-leak test', text: 'For patients at <b>high risk of stridor</b> (long or traumatic intubation, big tube, female, airway swelling): deflate the cuff and measure the leak. No leak → steroids <b>at least 4 h before</b> extubation (no need to repeat the test).' },
    { icon: 'lungs', label: 'After extubation', text: 'High-risk patients (older, heart failure, COPD, hypercapnia, weak cough) go straight onto <b>NIV or high-flow</b>, not a plain mask.' },
    { icon: 'warn', label: 'Stridor', text: 'High-pitched noise on breathing in: sit up, cool humidified O₂, <b>racemic epinephrine</b> neb, steroid per order; worsening or SpO₂ falling = re-intubate.' },
    { icon: 'drop', label: 'Swallow + cough', text: 'NPO until a swallow screen; cough, deep breathe, mobilize. Watch for hoarseness, dysphagia, aspiration.' },
    { icon: 'vent', label: 'Tracheostomy', text: 'Discussed when a long vent course is expected (often after 1–2 weeks). Comfort, less sedation, easier weaning. Spare inner cannula + obturator + same-size and one-size-smaller trach at the bedside.' },
    { icon: 'warn', label: 'Trach out', text: '<b>Fresh trach (&lt; 7 days) dislodged:</b> call the airway team; oxygen to face <i>and</i> stoma; bag-mask from above if needed. Don\'t blindly force it back.' }
  ] };
  D.case = {
    title: 'Bed 12, day 9: SBT day',
    intro: 'Pneumonia treated, chest tube out. On VC-AC with FiO₂ 0.40, PEEP 5, off norepinephrine. Propofol 30 mcg/kg/min + fentanyl 50 mcg/h. RASS −3.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }],
    start: { hr: 88, sbp: 124, dbp: 72, spo2: 96, rr: 18 },
    steps: [
      { label: 'Morning', cue: 'Safety screen for a SAT: no seizures, no alcohol withdrawal, no paralytic, no ischemia. RASS −3.',
        options: [
          { text: 'Stop the propofol (SAT) and watch him wake', ok: true, why: 'SAT first: the brain has to be awake to breathe. Keep analgesia per protocol.' },
          { text: 'Start an SBT now on the current propofol dose', why: 'At RASS −3 he will under-breathe and fail. Wake first (B of ABCDEF: both, paired).' },
          { text: 'Wait until the FiO₂ is 0.21', why: 'FiO₂ ≤ 0.4–0.5 with PEEP ≤ 5–8 is enough to try.' },
          { text: 'Plan a tracheostomy for tomorrow', why: 'Not before trying: he may well pass today.' }
        ] },
      { label: 'SAT', cue: '35 min off propofol: RASS 0, follows commands, CAM-ICU negative, CPOT 1.',
        options: [
          { text: 'Start the SBT: PS 5 / PEEP 5 for 30–120 min', ok: true, why: 'Passed the SAT and the screen: SBT with low pressure support (ACCP/ATS 2017).' },
          { text: 'Restart propofol at the old rate to keep him calm', why: 'He is calm and comfortable: restarting now wastes the day. If sedation is needed again, restart at half the dose.' },
          { text: 'Extubate now, no trial', why: 'The SBT tests whether he can breathe without the vent: do it first.' },
          { text: 'Lorazepam 1 mg IV to keep him calm', why: 'Benzodiazepines raise delirium risk and slow weaning.' }
        ],
        after: { rr: 24 } },
      { label: 'RSBI', cue: '2 min into the SBT: RR 24, spontaneous VT 400 mL.',
        options: [
          { text: 'RSBI 60: keep going', ok: true, why: '24 ÷ 0.40 = 60, well under 105.' },
          { text: 'RSBI 6,000: stop the trial', why: 'VT goes in liters: 400 mL = 0.40 L. 24 ÷ 0.40 = 60.' },
          { text: 'RSBI 9.6: too low, stop', why: 'That is 24 × 0.40. Divide: 24 ÷ 0.40 = 60.' },
          { text: 'Need an ABG before RSBI', why: 'RSBI is just rate ÷ volume from the vent screen.' }
        ] },
      { label: 'Decide', cue: '60 min: RR 24, SpO₂ 95%, HR 96, BP 128/74, calm. Strong cough, few secretions. Cuff leak present.',
        options: [
          { text: 'Passed: extubate with the team, then high-flow', ok: true, why: 'Passed SBT + cough + airway OK. He is at higher risk (long course): high-flow or NIV right after extubation.' },
          { text: 'Passed, but rest overnight and extubate tomorrow', why: 'A passed SBT means extubate today: each extra day adds risk.' },
          { text: 'Failed: RR 24 is too fast', why: 'Failure is RR &gt; 35. 24 is fine.' },
          { text: 'Repeat the SBT in 4 h to be sure', why: 'One passed SBT is enough.' }
        ],
        after: { rr: 22, spo2: 95 } },
      { label: 'Stridor', cue: '20 min after extubation on high-flow: high-pitched noise breathing in, hoarse, RR 28, SpO₂ 92%.',
        vitals: { rr: 28, spo2: 92, hr: 108 },
        options: [
          { text: 'Sit him up, racemic epi neb, call the team', ok: true, why: 'Post-extubation stridor (laryngeal edema): racemic epinephrine, steroid per order, close watch; worse = re-intubate.' },
          { text: 'Lorazepam for anxiety', why: 'Sedation hides the airway problem and depresses breathing.' },
          { text: 'Normal post-tube hoarseness: recheck in 4 hours', why: 'Stridor is an airway emergency, not hoarseness.' },
          { text: 'Suction the mouth and wait', why: 'Not enough: treat the swelling now.' }
        ],
        after: { rr: 22, spo2: 95, hr: 96 } }
    ],
    summary: '<b>Take-home:</b> screen daily, SAT then SBT, RSBI = RR ÷ VT (L) &lt; 105, stop on RR &gt; 35, SpO₂ &lt; 90, HR / BP change &gt; 20%, distress. Passed = extubate; support the high-risk patient with high-flow or NIV; stridor = racemic epinephrine and a re-intubation plan.'
  };

  /* ---------- 7) drug cards ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    start: 'sed',
    groups: [{ id: 'sed', label: 'Sedation + pain' }, { id: 'nmb', label: 'Paralysis' }, { id: 'delir', label: 'Delirium' }, { id: 'proph', label: 'Prophylaxis' }, { id: 'extub', label: 'Extubation' }],
    items: [
      { id: 'fentanyl', group: 'sed', name: 'Fentanyl', icon: 'syringe', tag: 'analgesia first', dose: '25–100 mcg/h IV infusion (bolus 25–50 mcg for procedures); titrate to CPOT',
        give: ['<b>Analgesia first:</b> pain drives agitation and dyssynchrony', 'Before turns, suction, chest tubes'],
        hold: ['RR low on a spontaneous mode, hypotension', 'Accumulates in obesity and with long infusions: daily SAT'] },
      { id: 'propofol', group: 'sed', name: 'Propofol', icon: 'drop', tag: 'sedation', dose: '5–50 mcg/kg/min; titrate to RASS goal (often −2 to 0)',
        give: ['Short-acting: wakes fast for the SAT', 'Lipid emulsion: count the kcal (1.1 kcal/mL)'],
        hold: ['<b>Hypotension</b> (vasodilates)', '<b>PRIS</b> (high doses &gt; 4 mg/kg/h, long use): metabolic acidosis, rising lactate, rhabdo, arrhythmias', '<b>Triglycerides</b> high: check them after about 48 h', 'Strict aseptic technique: change tubing per policy'] },
      { id: 'dex', group: 'sed', name: 'Dexmedetomidine', icon: 'drop', tag: 'light sedation', dose: '0.2–1.5 mcg/kg/h (no bolus in the unstable)',
        give: ['Light, rousable sedation; can stay on through the SBT and extubation', 'Less delirium than benzodiazepines'],
        hold: ['<b>Bradycardia</b>, heart block', 'Hypotension', 'Not for deep sedation or with a paralytic'] },
      { id: 'midaz', group: 'sed', name: 'Midazolam', icon: 'syringe', tag: 'avoid', dose: '1–2 mg IV as needed; infusions avoided when possible',
        give: ['Seizures, alcohol withdrawal, deep sedation when others fail'],
        hold: ['<b>Delirium</b> and longer vent time vs propofol / dexmedetomidine', 'Accumulates in liver and kidney failure, obesity'] },
      { id: 'nmb', group: 'nmb', name: 'Cisatracurium / rocuronium', icon: 'bolt', tag: 'paralytic', dose: 'Cisatracurium infusion 1–3 mcg/kg/min (organ-independent breakdown); rocuronium per order',
        give: ['Severe ARDS with dyssynchrony, high ICP, shivering on cooling', '<b>Deep sedation + analgesia BEFORE and during</b>: paralyzed patients can\'t show pain or awareness', 'TOF goal often 1–2 of 4 twitches; <b>eye care</b> (lubricant, lids closed)'],
        hold: ['Not sedated', 'Long courses + steroids: ICU-acquired weakness', 'Alarms matter more: they can\'t breathe if disconnected'] },
      { id: 'halo', group: 'delir', name: 'Haloperidol', icon: 'brain', tag: 'antipsychotic', dose: '0.5–5 mg IV / PO per order, short-term',
        give: ['Distressing agitation or hallucinations in delirium, short term', 'Find and fix the cause first'],
        hold: ['<b>QTc &gt; 500 ms</b> or rising; low K⁺ / Mg²⁺', 'Rigidity, fever (NMS); extrapyramidal effects', 'Not routine: the 2025 PADIS update makes no recommendation for or against antipsychotics to treat delirium'] },
      { id: 'quet', group: 'delir', name: 'Quetiapine', icon: 'pill', tag: 'antipsychotic', dose: '25–50 mg PO / tube twice daily, titrate per order',
        give: ['Agitated delirium, often at night', 'Stop once the delirium clears'],
        hold: ['<b>QTc prolongation</b>', 'Oversedation, hypotension'] },
      { id: 'ppi', group: 'proph', name: 'Pantoprazole / famotidine', icon: 'pill', tag: 'stress ulcer', dose: 'Pantoprazole 40 mg IV / PO daily; famotidine 20 mg IV twice daily (lower in kidney failure)',
        give: ['High risk: vent &gt; 48 h with other risks, coagulopathy, shock, prior GI bleed (per protocol)'],
        hold: ['No longer high risk (stop at transfer / extubation per protocol)', 'C. difficile and pneumonia risk with acid suppression', 'Famotidine: confusion in kidney failure'] },
      { id: 'hep', group: 'proph', name: 'Heparin / enoxaparin', icon: 'syringe', tag: 'DVT', dose: 'Heparin 5,000 units SC every 8–12 h; enoxaparin 40 mg SC daily (adjust if CrCl &lt; 30)',
        give: ['Every immobile ventilated patient without a bleeding contraindication', 'Plus SCDs'],
        hold: ['Active bleeding, platelets very low, <b>HIT</b>', 'Before procedures per protocol; epidural catheter timing'] },
      { id: 'repi', group: 'extub', name: 'Racemic epinephrine', icon: 'lungs', tag: 'stridor', dose: '2.25% solution, 0.5 mL in 3 mL NS by nebulizer; repeat per order',
        give: ['<b>Post-extubation stridor</b>: shrinks swollen airway tissue'],
        hold: ['Tachycardia, arrhythmia, ischemia', 'Rebound swelling after 1–2 h: keep watching'] },
      { id: 'ster', group: 'extub', name: 'Methylprednisolone / dexamethasone', icon: 'pill', tag: 'pre-extubation', dose: 'Per order, e.g., methylprednisolone 20 mg IV every 4 h, starting 12 h (at least 4 h) before extubation',
        give: ['High-risk patient who <b>fails the cuff-leak test</b> but is otherwise ready'],
        hold: ['Hyperglycemia: check glucose', 'Not needed when the cuff leak is present'] }
    ]
  };

  /* ---------- 8) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'vent', label: 'On the vent' }, { id: 'after', label: 'After extubation' }],
    items: [
      { group: 'vent', icon: 'vent', label: 'High pressure + desaturation', when: 'any time', sev: 'critical',
        signs: ['Peak up, SpO₂ and BP down', 'One side not moving, subcutaneous air'],
        do: ['Bag with 100% O₂, call for help: <b>DOPES</b>', 'Needle decompression if tension pneumothorax'] },
      { group: 'vent', icon: 'warn', label: 'ETCO₂ gone', when: 'low-pressure alarm', sev: 'critical',
        signs: ['Flat capnogram, patient vocalizing', 'Tube shorter at the lip'],
        do: ['Tube out until proven otherwise', 'Bag-mask, airway team'] },
      { group: 'vent', icon: 'heart', label: 'BP falls on the vent', when: 'COPD, asthma, new PEEP', sev: 'critical',
        signs: ['Flow not back to zero, total PEEP &gt; set', 'After a PEEP or rate increase'],
        do: ['Disconnect 10–30 s', 'Slow the rate; fluids / pressor per order'] },
      { group: 'vent', icon: 'gauge', label: 'Plateau > 30', when: 'every check', sev: 'severe',
        signs: ['Plateau &gt; 30 or driving pressure ≥ 15', 'VT &gt; 8 mL/kg PBW'],
        do: ['Notify; lower VT per protocol', 'Look for a cause (mainstem, belly, worse ARDS)'] },
      { group: 'vent', icon: 'virus', label: 'New VAP / VAE', when: 'day 2 and later', sev: 'severe',
        signs: ['FiO₂ or PEEP needs rising for 2 days', 'Fever, purulent secretions'],
        do: ['Notify; cultures before antibiotics', 'Re-check the bundle'] },
      { group: 'vent', icon: 'brain', label: 'Delirium or oversedation', when: 'every shift', sev: 'moderate',
        signs: ['CAM-ICU positive', 'RASS deeper than goal'],
        do: ['Lighten sedation, SAT', 'Treat causes; avoid benzodiazepines'] },
      { group: 'after', icon: 'warn', label: 'Post-extubation stridor', when: 'first hours', sev: 'critical',
        signs: ['High-pitched noise on inspiration', 'Hoarse, retractions, SpO₂ falling'],
        do: ['Sit up, racemic epinephrine, call', 'Re-intubation ready'] },
      { group: 'after', icon: 'lungs', label: 'Extubation failure', when: 'up to 48–72 h', sev: 'severe',
        signs: ['RR &gt; 35, accessory muscles, rising CO₂', 'Weak cough, pooled secretions'],
        do: ['High-flow or NIV if high-risk', 'Don\'t let NIV delay a needed re-intubation'] }
    ]
  };

  /* ---------- 9) guided simulator ----------
   * Deterministic teaching model. A) Bed 12 (ARDS, day 3): left tension pneumothorax. Bag with 100% O₂ (no better: patient
   * problem) → rule out D + O (tube depth + ETCO₂, suction passes) → listen: left silent, trachea right → needle decompression →
   * chest tube + x-ray → back on lung-protective settings. Wrong: raise PEEP, more sedation, wait for the x-ray, silence the alarm.
   * B) Bed 4 (COPD): mucus plug (peak 46, plateau 20) → inspiratory hold → suction → auto-PEEP after RR raised to 26 (BP 82/46)
   * → expiratory hold (total PEEP 15) → disconnect → RR 14 + bronchodilator. Wrong: paralytic, raise PEEP, faster rate,
   * norepinephrine alone. Wrong choices: patient unchanged in guided mode (engine rule); applied in free play. */
  function now(st) { return 'SpO₂ ' + Math.round(st.spo2) + '%, HR ' + Math.round(st.hr) + ', BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp); }
  function vent(st) { return 'peak ' + Math.round(st.ppk) + ', plateau ' + Math.round(st.ppl) + (st.tpeep ? ', total PEEP ' + st.tpeep : ''); }
  function settle(st) {
    var c = kit().clamp;
    st.sbp = c(st.sbp, 40, 190); st.dbp = c(st.dbp, 20, 110); if (st.dbp > st.sbp - 20) st.dbp = st.sbp - 20;
    st.hr = c(st.hr, 30, 170); st.spo2 = c(st.spo2, 50, 100); st.ppk = c(st.ppk, 5, 70); st.ppl = c(st.ppl, 5, 60); st.etco2 = c(st.etco2, 0, 70);
  }
  var WRONG_A = {
    peep: 'More PEEP pushes more air into a lung that is already leaking: the pneumothorax grows and the BP falls further. <b>Find the cause first.</b>',
    sedate: 'The alarm is from the lung, not from agitation: more sedation drops the BP and hides the problem.',
    cxr: function (st) { return st.dec ? 'Almost: first the step being asked.' : 'Tension pneumothorax is a <b>clinical diagnosis</b>. Waiting 20 min for an x-ray with a BP of 78 risks a PEA arrest.'; },
    silence: 'Never silence and raise the limit without finding the cause: the alarm is telling the truth.',
    fio2up: 'FiO₂ 100% on the vent is fine, but it doesn\'t answer the question "machine or patient?". <b>Bag him.</b>',
    vtup: 'Bigger breaths raise the plateau again: barotrauma is how this started. Stay at 6 mL/kg PBW.'
  };
  var STEPS_A = [
    { id: 'bag', label: 'Bag first', accept: ['bag'], ok: ['assess'],
      cue: function (st) { return 'Bed 12, day 3. High-pressure alarm. ' + now(st) + '. Vent: ' + vent(st) + '.'; },
      ask: 'First action?',
      why: '<b>Disconnect and bag with 100% O₂</b> (call for help). The bag is stiff and the SpO₂ stays low: it is the <b>patient</b>, not the vent.' },
    { id: 'tube', label: 'D + O', all: ['tube', 'suction'], ok: ['assess'],
      cue: function (st) { return 'Bagging with 100%: ' + now(st) + '. Bag stiff.'; },
      ask: 'Work through DOPES: the tube first. What two checks?',
      why: { tube: '<b>D:</b> 23 cm at the lip (as charted), ETCO₂ waveform present: not displaced.', suction: '<b>O:</b> the suction catheter passes easily, scant secretions: not obstructed.' } },
    { id: 'find', label: 'P?', accept: ['listen'], ok: ['assess'],
      cue: function (st) { return 'Tube in place and open. ' + now(st) + '.'; },
      ask: 'Next?',
      why: '<b>P:</b> left side silent and hyperresonant, trachea shifted right, neck veins distended, crepitus left chest = <b>tension pneumothorax</b>.' },
    { id: 'dec', label: 'Decompress', accept: ['needle'], ok: ['fluid'],
      cue: function (st) { return 'Left tension pneumothorax. ' + now(st) + '.'; },
      ask: 'What now?',
      why: '<b>Needle decompression</b> (provider, at the bedside): rush of air, SpO₂ and BP climb.',
      okWhy: { fluid: '500 mL bolus: a little help for the BP; the air must come out.' } },
    { id: 'ctube', label: 'Chest tube', all: ['ctube', 'cxr'],
      cue: function (st) { return 'After the needle: ' + now(st) + '. ' + vent(st) + '.'; },
      ask: 'The needle is a bridge. Next two things?',
      why: { ctube: 'Chest tube on the left, water seal with suction per order; air leak bubbling.', cxr: 'Chest x-ray now: tube position, lung re-expanded.' } },
    { id: 'back', label: 'Protect', accept: ['lpv'],
      cue: function (st) { return 'Back on the vent: ' + now(st) + '. ' + vent(st) + '.'; },
      ask: 'How do you set the vent now?',
      why: '<b>Same lung-protective settings:</b> VT 420 (6 mL/kg PBW), plateau 26 (≤ 30), driving pressure 16 (≥ 15): tell the provider and RT; the usual move is a smaller VT (toward 4–5 mL/kg PBW), accepting a higher CO₂. Wean FiO₂ to SpO₂ 88–95%.' }
  ];
  var WRONG_B = {
    paralyze: 'She isn\'t fighting the vent: the pressure is in the airway. A paralytic won\'t move mucus.',
    peep: 'Raising PEEP adds pressure and doesn\'t clear the airway (and with trapped air it can drop the BP further).',
    rateup: 'A faster rate leaves less time to exhale: <b>more trapped air</b>, more auto-PEEP, lower BP.',
    norepi: 'A vasopressor treats the number, not the trapped air. <b>Let the air out first.</b>',
    bite: function (st) { return st.plug ? 'She is not biting: teeth apart, the tube is free.' : 'Not now.'; },
    sedate: function (st) { return st.phase < 2 ? 'Sedation won\'t clear a mucus plug.' : 'Almost: first the step being asked.'; }
  };
  var STEPS_B = [
    { id: 'hold', label: 'Read it', accept: ['ihold'], ok: ['assess'],
      cue: function (st) { return 'Bed 4, COPD, intubated yesterday. High-pressure alarm. ' + now(st) + '. Peak ' + st.ppk + '. Coarse rhonchi.'; },
      ask: 'What do you need to know first about this pressure?',
      why: '<b>Inspiratory hold:</b> plateau 20. Peak − plateau = 26: an <b>airway resistance</b> problem, not a stiff lung.' },
    { id: 'clear', label: 'Clear it', accept: ['suction'], ok: ['assess'],
      cue: function (st) { return 'Peak 46, plateau 20. ' + now(st) + '. Rhonchi, sawtooth flow.'; },
      ask: 'Fix it?',
      why: '<b>Suction:</b> a thick mucus plug comes out; peak 30. (Then, an hour later, a new problem.)' },
    { id: 'trap', label: 'Find it', accept: ['ehold'], ok: ['assess', 'fluid'],
      cue: function (st) { return 'RR now 26 (raised for a PaCO₂ of 62). ' + now(st) + '. Flow doesn\'t reach zero; neck veins up.'; },
      ask: 'The BP is falling. Confirm the cause?',
      why: '<b>Expiratory hold:</b> total PEEP 15 with set PEEP 5 = <b>10 of auto-PEEP</b>. Trapped air squeezes the heart.',
      okWhy: { fluid: '250 mL bolus: BP up a little. The cause is still in the chest.' } },
    { id: 'out', label: 'Let it out', accept: ['disconnect'],
      cue: function (st) { return 'Auto-PEEP 10. ' + now(st) + '.'; },
      ask: 'Fastest fix?',
      why: '<b>Disconnect for 20 s:</b> a long hiss of air, BP back up within a minute.' },
    { id: 'fix', label: 'Prevent', all: ['slow', 'bronch'], ok: ['sedate'],
      cue: function (st) { return 'Reconnected. ' + now(st) + '. The provider asks what to change.'; },
      ask: 'Two changes to stop it happening again?',
      why: { slow: '<b>RR back to 14</b>, shorter inspiratory time: more time to exhale. Accept a higher PaCO₂ (pH ≥ 7.20–7.25).', bronch: '<b>Albuterol in-line</b> (+ steroid per order): wider airways empty faster.' },
      okWhy: { sedate: 'Fentanyl for air hunger and pain: fewer fast breaths. Good, but the settings come first.' } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: [PK_TILE, PL_TILE, VT_TILE, CO2_TILE], title: 'Ventilator crisis simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Ventilator crisis simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Sudden desat', sub: 'Bed 12 · ARDS', bag: 'NS', start: 'Bed 12, day 3 on the vent (pneumonia + ARDS): high-pressure alarm, SpO₂ 79%, BP 78/48, peak 50, plateau 42.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>' + now(st) + ', ' + vent(st) + '.</b> <b>Take-home:</b> bag with 100% O₂ first; D and O ruled out at the tube; one side silent + BP falling + peak AND plateau up = tension pneumothorax: decompress without waiting for the x-ray, chest tube, back to lung-protective settings.'; } },
      { id: 'b', label: 'High pressure, low BP', sub: 'Bed 4 · COPD', bag: 'NS', start: 'Bed 4: 71-year-old woman with COPD, intubated yesterday. High-pressure alarm: peak 46, SpO₂ 87%.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>' + now(st) + ', ' + vent(st) + '.</b> <b>Take-home:</b> hold to read the plateau; peak − plateau large = airway (suction); a falling BP with flow that never reaches zero = auto-PEEP: confirm with an expiratory hold, disconnect, then slow the rate and open the airways.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Reassess: look, listen, vent screen', short: 'reassess', icon: 'steth', kind: 'test' },
      { id: 'bag', label: 'Disconnect + bag with 100% O₂', short: 'bag 100%', icon: 'lungs', kind: 'key', only: ['a'], enabled: function (s) { return !s.bagged; } },
      { id: 'fio2up', label: 'FiO₂ 100% on the vent', short: 'FiO₂ 100%', icon: 'gauge', kind: 'test', only: ['a'] },
      { id: 'silence', label: 'Silence alarm, raise the limit', short: 'silence alarm', icon: 'clock', kind: 'test', only: ['a'] },
      { id: 'tube', label: 'Check tube depth + ETCO₂ waveform', short: 'tube + ETCO₂', icon: 'ruler', kind: 'test', only: ['a'], enabled: function (s) { return !s.tubeOk; } },
      { id: 'suction', label: 'Pass a suction catheter', short: 'suction', icon: 'drop', kind: 'test', enabled: function (s) { return s.scn === 'a' ? !s.suct : s.plug; } },
      { id: 'listen', label: 'Listen both sides, trachea, neck veins', short: 'listen', icon: 'steth', kind: 'test', only: ['a'], enabled: function (s) { return !s.found; } },
      { id: 'needle', label: 'Needle decompression (provider)', short: 'needle', icon: 'syringe', kind: 'key', only: ['a'], enabled: function (s) { return !s.dec; } },
      { id: 'ctube', label: 'Assist chest tube placement', short: 'chest tube', icon: 'lungs', kind: 'key', only: ['a'], enabled: function (s) { return !s.ct; } },
      { id: 'cxr', label: 'Chest x-ray', short: 'x-ray', icon: 'search', kind: 'test', only: ['a'], enabled: function (s) { return !s.xr; } },
      { id: 'peep', label: 'Raise PEEP', short: 'PEEP up', icon: 'gauge', kind: 'test' },
      { id: 'sedate', label: 'More sedation / analgesia', short: 'sedation', icon: 'drop', kind: 'blood' },
      { id: 'fluid', label: 'Fluid bolus', short: 'fluid bolus', icon: 'drop', kind: 'fluid' },
      { id: 'lpv', label: 'Back on vent: VT 420, check plateau', short: 'VT 420', icon: 'vent', kind: 'test', only: ['a'], enabled: function (s) { return s.dec && !s.onVent; } },
      { id: 'vtup', label: 'Back on vent: VT 600 for oxygen', short: 'VT 600', icon: 'vent', kind: 'test', only: ['a'], enabled: function (s) { return s.dec && !s.onVent; } },
      { id: 'ihold', label: 'Inspiratory hold (plateau)', short: 'insp. hold', icon: 'clock', kind: 'test', only: ['b'] },
      { id: 'ehold', label: 'Expiratory hold (total PEEP)', short: 'exp. hold', icon: 'clock', kind: 'test', only: ['b'] },
      { id: 'bite', label: 'Bite block', short: 'bite block', icon: 'block', kind: 'test', only: ['b'] },
      { id: 'paralyze', label: 'Paralytic (cisatracurium)', short: 'paralytic', icon: 'bolt', kind: 'blood', only: ['b'] },
      { id: 'rateup', label: 'Rate up to 30 for the CO₂', short: 'RR 30', icon: 'vent', kind: 'test', only: ['b'] },
      { id: 'disconnect', label: 'Disconnect 20 s, let it out', short: 'disconnect', icon: 'vent', kind: 'key', only: ['b'], enabled: function (s) { return s.phase === 2 && !s.out; } },
      { id: 'slow', label: 'RR 14, shorter inspiration', short: 'RR 14', icon: 'clock', kind: 'key', only: ['b'], enabled: function (s) { return s.phase === 2 && !s.slow; } },
      { id: 'bronch', label: 'Albuterol in-line', short: 'albuterol', icon: 'lungs', kind: 'blood', only: ['b'], enabled: function (s) { return !s.bron; } },
      { id: 'norepi', label: 'Norepinephrine', short: 'norepinephrine', icon: 'syringe', kind: 'blood', only: ['b'] }
    ],
    init: function (s) {
      var st = s.id === 'a' ?
        { scn: 'a', hr: 134, sbp: 78, dbp: 48, spo2: 79, rr: 22, ppk: 50, ppl: 42, vte: 420, etco2: 24, tpeep: 0 } :
        { scn: 'b', hr: 108, sbp: 132, dbp: 76, spo2: 87, rr: 16, ppk: 46, ppl: 20, vte: 400, etco2: 44, tpeep: 0 };
      Object.assign(st, { t: 0, bagged: false, tubeOk: false, suct: false, found: false, dec: false, ct: false, xr: false, onVent: false, harm: false, vtBig: false,
        phase: 0, plug: s.id === 'b', out: false, slow: false, bron: false, held: false, fluid: 0 });
      settle(st);
      return st;
    },
    act: function (st, id) {
      var a = st.scn === 'a', msg = '', sev = 'info';
      var T = { assess: 2, bag: 1, fio2up: 1, silence: 1, tube: 1, suction: 1, listen: 1, needle: 2, ctube: 15, cxr: 20, peep: 2, sedate: 3, fluid: 10, lpv: 3, vtup: 3,
        ihold: 1, ehold: 1, bite: 2, paralyze: 3, rateup: 5, disconnect: 1, slow: 5, bronch: 5, norepi: 5 };
      st.t += T[id] || 2;
      if (id === 'assess') {
        if (a) msg = 'Reassessed: ' + now(st) + '. ' + (st.dec ? 'Left side moving again, air entry both sides.' : st.found ? 'Left side silent, trachea right.' : 'Left chest barely moves.') + ' Vent: ' + vent(st) + '.';
        else msg = 'Reassessed: ' + now(st) + '. ' + (st.plug ? 'Coarse rhonchi, sawtooth flow.' : st.phase === 2 && !st.out ? 'Quiet chest, neck veins up, flow never reaches zero.' : 'Air moving both sides, mild wheeze.') + ' Peak ' + Math.round(st.ppk) + '.';
        sev = (a && !st.dec) || (!a && (st.plug || (st.phase === 2 && !st.out))) ? 'severe' : 'info';
      } else if (id === 'bag') { st.bagged = true; st.spo2 += 1; msg = 'Off the vent, bagging 100% O₂ with a PEEP valve: <b>the bag is stiff</b>, SpO₂ ' + Math.round(st.spo2) + '%. Not the machine.'; sev = 'severe'; }
      else if (id === 'fio2up') { st.spo2 += 1; msg = 'FiO₂ 1.0: SpO₂ ' + Math.round(st.spo2) + '%. Barely moves.'; sev = 'severe'; }
      else if (id === 'silence') { st.harm = true; st.sbp -= 6; st.spo2 -= 3; msg = 'Alarm silenced, limit raised to 60. Two minutes later: ' + now(st) + '. <b>Worse.</b>'; sev = 'critical'; }
      else if (id === 'tube') { st.tubeOk = true; msg = '23 cm at the lip, as charted; ETCO₂ waveform present (' + st.etco2 + '). Not displaced.'; sev = 'info'; }
      else if (id === 'suction') {
        if (a) { st.suct = true; msg = 'Catheter passes easily; scant thin secretions. Not obstructed.'; sev = 'info'; }
        else {
          st.plug = false; st.phase = 2; st.t += 60;
          msg = 'Thick mucus plug out: peak 30, plateau 19, SpO₂ 93%. <b>1 h later:</b> the provider raised the rate to 26 for a PaCO₂ of 62. Now ';
          st.rr = 26; st.sbp = 82; st.dbp = 46; st.hr = 118; st.spo2 = 91; st.ppk = 44; st.ppl = 30; st.etco2 = 34;
          msg += now(st) + ', peak 44. Flow never reaches zero.'; sev = 'critical';
        }
      } else if (id === 'listen') { st.found = true; msg = '<b>Left: no breath sounds</b>, hyperresonant, crepitus; trachea shifted right; neck veins distended. ' + now(st) + '.'; sev = 'critical'; }
      else if (id === 'needle') { st.dec = true; st.spo2 = 88; st.sbp = 104; st.dbp = 62; st.hr = 112; st.ppk = 36; st.ppl = 28; st.etco2 = 34; msg = 'Needle decompression, left side: <b>rush of air</b>. ' + now(st) + '.'; sev = 'moderate'; }
      else if (id === 'ctube') { st.ct = true; st.sbp = 110; st.dbp = 66; st.hr = 106; st.spo2 = 90; msg = 'Left chest tube in: water seal + suction, air leak bubbling. ' + now(st) + '.'; sev = 'normal'; }
      else if (id === 'cxr') {
        st.xr = true;
        if (!st.dec) { st.harm = true; st.sbp -= 16; st.dbp -= 10; st.spo2 -= 6; st.hr += 10; msg = 'Waiting 20 min for the film: ' + now(st) + '. <b>Pre-arrest.</b> The film shows a large left pneumothorax with shift.'; sev = 'critical'; }
        else { msg = 'Chest x-ray: left lung re-expanded, chest tube in good position, ETT 4 cm above the carina.'; sev = 'info'; }
      } else if (id === 'peep') { st.harm = true; st.sbp -= 10; st.dbp -= 6; st.ppk += 4; st.ppl += 4; msg = 'PEEP up: ' + now(st) + ', ' + vent(st) + '. <b>BP fell.</b>'; sev = 'critical'; }
      else if (id === 'sedate') {
        if (!a && st.phase === 2 && st.slow) { st.rr = 14; msg = 'Fentanyl bolus: breathing settles, RR 14.'; sev = 'normal'; }
        else { st.sbp -= 10; st.dbp -= 6; if ((a && !st.dec) || (!a && st.plug)) st.harm = true; msg = 'Sedation bolus: ' + now(st) + '.' + (a && !st.dec ? ' <b>BP worse</b>, problem unchanged.' : ''); sev = a && !st.dec ? 'critical' : 'moderate'; }
      } else if (id === 'fluid') { st.fluid += a ? 500 : 250; st.sbp += 6; st.dbp += 4; msg = (a ? '500' : '250') + ' mL bolus: ' + now(st) + '.'; sev = kit().map(st) >= 65 ? 'normal' : 'moderate'; }
      else if (id === 'lpv') { st.onVent = true; st.spo2 = 92; st.sbp = 112; st.ppk = 34; st.ppl = 26; st.etco2 = 36; st.hr = 104; msg = 'VC-AC VT 420, RR 22, PEEP 10, FiO₂ 1.0 → weaning: ' + now(st) + ', ' + vent(st) + '.'; sev = 'normal'; }
      else if (id === 'vtup') { st.onVent = true; st.vtBig = true; st.harm = true; st.vte = 600; st.ppk = 44; st.ppl = 36; st.spo2 = 92; msg = 'VT 600 (8.5 mL/kg PBW): ' + vent(st) + '. <b>Plateau 36: the same injury that caused the leak.</b>'; sev = 'critical'; }
      else if (id === 'ihold') { st.held = true; msg = 'Inspiratory hold: <b>plateau ' + st.ppl + '</b>. Peak − plateau = ' + (st.ppk - st.ppl) + (st.ppk - st.ppl > 10 ? ': airway resistance.' : ': normal airways.'); sev = st.ppk - st.ppl > 10 ? 'severe' : 'info'; }
      else if (id === 'ehold') { st.tpeep = st.phase === 2 && !st.out ? 15 : st.slow ? 7 : 5; msg = 'Expiratory hold: <b>total PEEP ' + st.tpeep + '</b> (set 5)' + (st.tpeep - 5 >= 3 ? ': auto-PEEP ' + (st.tpeep - 5) + '.' : ': no trapped air.'); sev = st.tpeep - 5 >= 3 ? 'critical' : 'info'; }
      else if (id === 'bite') { msg = st.plug ? 'Bite block placed; teeth were apart. Peak unchanged.' : 'Bite block placed.'; sev = 'info'; }
      else if (id === 'paralyze') { st.harm = true; st.sbp -= 6; msg = 'Paralyzed: ' + (st.plug ? 'peak still ' + st.ppk + ' (the plug is still there).' : now(st) + '.') + ' Now fully dependent on the vent and the sedation.'; sev = 'critical'; }
      else if (id === 'rateup') {
        st.harm = true;
        if (st.phase === 2) { st.sbp -= 14; st.dbp -= 8; st.ppl += 3; st.ppk += 3; msg = 'RR 30: even less time to exhale. ' + now(st) + '. <b>More trapped air.</b>'; sev = 'critical'; }
        else { msg = 'RR 30: less time to exhale in a COPD lung: air trapping starts. Peak ' + st.ppk + '.'; sev = 'severe'; }
      } else if (id === 'disconnect') { st.out = true; st.tpeep = 0; st.sbp = 108; st.dbp = 60; st.hr = 104; st.ppk = 34; st.ppl = 22; st.etco2 = 40; msg = 'Disconnected 20 s: long hiss of air. ' + now(st) + '.'; sev = 'normal'; }
      else if (id === 'slow') { st.slow = true; st.rr = 16; st.sbp = 118; st.dbp = 68; st.hr = 96; st.ppk = 30; st.ppl = 18; st.etco2 = 46; msg = 'RR 14, inspiratory time shortened: flow reaches zero, total PEEP 7. ' + now(st) + '.'; sev = 'normal'; }
      else if (id === 'bronch') { if (!st.bron && !st.slow) st.ppk = Math.max(26, st.ppk - 3); st.bron = true; msg = 'Albuterol 8 puffs in-line: less wheeze, peak ' + st.ppk + '.'; sev = 'normal'; }
      else if (id === 'norepi') { st.sbp += 14; st.dbp += 8; if (st.phase === 2 && !st.out) st.harm = true; msg = 'Norepinephrine 0.05 mcg/kg/min: ' + now(st) + '.'; sev = 'moderate'; }
      settle(st);
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var m = kit().map(st);
      var vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.rr, pleth: m < 65 ? 0.4 : 0.8, rhythm: st.hr > 100 ? 'stach' : 'sinus', ppk: st.ppk, ppl: st.ppl, vte: st.vte, etco2: st.etco2 };
      var p = { pallor: m < 65 ? 0.45 : 0.15, sweat: st.spo2 < 88 ? 0.6 : 0.2, cyan: st.spo2 < 85 ? 0.35 : 0, mental: 2, rr: st.rr, airway: 'ett', crackles: st.scn === 'a' ? 0.4 : 0.2, urine: 0.4, conc: 0.4,
        neck: (st.scn === 'a' && !st.dec) || (st.scn === 'b' && st.phase === 2 && !st.out) ? 0.7 : 0, trachea: st.scn === 'a' && !st.dec ? 0.6 : 0 };
      var alerts = [];
      if (st.spo2 < 88) alerts.push({ sev: 'critical', text: 'SpO₂ ' + Math.round(st.spo2) + '%: bag with 100% O₂, find the cause.' });
      if (m < 65) alerts.push({ sev: 'critical', text: 'MAP ' + m + ' &lt; 65.' });
      if (st.ppk >= 40) alerts.push({ sev: 'severe', text: 'High-pressure alarm: peak ' + Math.round(st.ppk) + '.' });
      if (st.ppl > 30 && st.onVent) alerts.push({ sev: 'severe', text: 'Plateau ' + st.ppl + ' &gt; 30: lower the VT.' });
      if (st.scn === 'b' && st.phase === 2 && !st.out) alerts.push({ sev: 'critical', text: 'Flow never returns to zero: trapped air.' });
      return {
        vitals: vt, patient: p, alerts: alerts,
        labs: st.scn === 'a' ? [
          { label: 'Airway', value: st.tubeOk ? '23 cm, ETCO₂ ✓' : 'check', sev: st.tubeOk ? 'normal' : 'info' },
          { label: 'Left chest', value: st.ct ? 'chest tube' : st.dec ? 'decompressed' : st.found ? 'silent' : '?', sev: st.dec ? 'normal' : st.found ? 'critical' : 'info' },
          { label: 'Driving P', value: String(st.ppl - 10), dir: 'high', sev: st.ppl - 10 >= 15 ? 'severe' : 'normal' }
        ] : [
          { label: 'Peak − plat', value: st.held || st.phase > 0 ? String(st.ppk - st.ppl) : '?', dir: 'high', sev: st.ppk - st.ppl > 10 ? 'severe' : 'normal' },
          { label: 'Total PEEP', value: st.tpeep ? String(st.tpeep) : '?', dir: 'high', sev: st.tpeep >= 8 ? 'critical' : 'normal' },
          { label: 'Set RR', value: st.phase === 2 && !st.slow ? '26' : '14', sev: st.phase === 2 && !st.slow ? 'severe' : 'info' }
        ],
        totals: [{ label: 'elapsed', value: st.t + ' min' }].concat(st.fluid ? [{ label: 'fluid', value: st.fluid + ' mL' }] : [])
      };
    },
    checks: [
      { label: 'SpO₂ ≥ 88%', hint: 'Bag, then find the cause', test: function (vv) { return vv.spo2 >= 88; } },
      { label: 'MAP ≥ 65', hint: 'Tension PTX / auto-PEEP drop the BP', test: function (vv) { return kit().map(vv) >= 65; } },
      { label: 'Peak < 40', hint: 'Find why it is high', test: function (vv) { return vv.ppk < 40; } },
      { label: 'Plateau ≤ 30', hint: 'Lung-protective', test: function (vv, st) { return st.scn === 'a' && !st.onVent ? null : vv.ppl <= 30; } },
      { label: 'Safe choices', hint: 'No waiting for x-ray, no PEEP / rate up blindly', test: function (vv, st) { return st.harm ? false : null; } }
    ]
  };

  /* ---------- 10) quiz (15) ---------- */
  D.quiz = [
    { tag: 'Waveform', plan: [TP.ventc, TP.alarm], fig: vf({ R: 30, tau: 0.4 }, { hold: 'insp', vol: false, label: 'Peak pressure 45, plateau 15 during an inspiratory hold' }), figCap: 'Volume control, VT 450, PEEP 5. Inspiratory hold on the first breath.',
      q: 'The high-pressure alarm sounds. Based on the waveform, what should the nurse do FIRST?',
      options: ['Suction the endotracheal tube', 'Ask for a lower tidal volume', 'Prepare for needle decompression', 'Increase the PEEP'], answer: 0,
      why: 'Peak 45 with a normal plateau 15: peak − plateau = 30, a resistance problem in the tube or airways (secretions, biting, kink, bronchospasm). The lung is not stiffer, so a pneumothorax is unlikely and the VT is not the problem.' },
    { tag: 'Peak vs plateau', plan: [TP.ventc, TP.mVent],
      q: 'A ventilated patient\'s peak pressure rises from 28 to 42 cmH₂O and the plateau from 22 to 36 cmH₂O over 10 minutes. Which cause is MOST likely?',
      options: ['Kinked ventilator tubing', 'Mucus plug in the endotracheal tube', 'Patient biting the tube', 'Right mainstem intubation'], answer: 3,
      why: 'Peak and plateau rising together = lower compliance (stiff lung or chest): mainstem intubation, pneumothorax, worse ARDS, abdominal distension. Kinks, plugs and biting raise the peak only.' },
    { tag: 'Driving pressure', plan: [TP.ards, TP.mVent],
      q: 'A patient on PEEP 12 has a peak pressure of 34 and a plateau pressure of 29 cmH₂O. What is the driving pressure?',
      options: ['5 cmH₂O', '17 cmH₂O', '22 cmH₂O', '29 cmH₂O'], answer: 1,
      why: 'Driving pressure = plateau − PEEP = 29 − 12 = 17 (aim &lt; 15). Peak − plateau (5) is the airway resistance part.' },
    { tag: 'DOPE', plan: [TP.emerg, TP.alarm],
      q: 'A ventilated patient\'s SpO₂ drops suddenly from 95% to 80% and the high-pressure alarm sounds. What should the nurse do FIRST?',
      options: ['Increase the FiO₂ on the ventilator to 100%', 'Give a sedation bolus', 'Order a stat chest x-ray', 'Bag with 100% O₂ off the ventilator'], answer: 3,
      why: 'Bagging with 100% O₂ supports the patient and separates a machine problem (better on the bag) from a patient problem (DOPES). The x-ray and sedation come later, if at all.' },
    { tag: 'Tension PTX', plan: [TP.ventc, TP.pleural, TP.emerg],
      q: 'While being bagged, a ventilated patient has absent breath sounds on the left, tracheal deviation to the right and a BP of 74/40. Which intervention should the nurse anticipate NEXT?',
      options: ['Stat portable chest x-ray', 'Needle decompression of the left chest', 'Increase PEEP to 15', 'Pull the endotracheal tube back 2 cm and re-tape it'], answer: 1,
      why: 'Tension pneumothorax is a clinical diagnosis: decompress now, then place a chest tube. Waiting for the film risks a PEA arrest; more PEEP makes it worse.' },
    { tag: 'Auto-PEEP', plan: [TP.ventc, TP.chronic, TP.resp], fig: vf({ rr: 24, R: 20, tau: 2.9 }, { hold: 'exp', vol: false, label: 'Expiratory flow does not return to zero; expiratory hold shows total PEEP 15 with set PEEP 5' }), figCap: 'Patient with COPD, set PEEP 5, RR 24. BP 82/46.',
      q: 'The BP is falling. Which action is BEST right now?',
      options: ['Raise the respiratory rate to lower the PaCO₂', 'Start norepinephrine', 'Briefly disconnect from the vent', 'Increase the tidal volume'], answer: 2,
      why: 'Flow never returns to zero and total PEEP is 15 vs set 5: auto-PEEP is squeezing venous return. A brief disconnect lets the trapped air out; then slow the rate and lengthen expiration. A faster rate or bigger VT traps more air.' },
    { tag: 'Low pressure', plan: [TP.alarm, TP.mAirway],
      q: 'A low-pressure / low exhaled volume alarm sounds. The nurse hears gurgling at the patient\'s mouth. What should the nurse check FIRST?',
      options: ['Cuff pressure and tube depth', 'The high-pressure alarm limit', 'Serum potassium', 'The PEEP setting'], answer: 0,
      why: 'Air escaping past the cuff: an under-inflated cuff or a tube that has slipped up so the cuff sits at the cords. Check cuff pressure (20–30 cmH₂O) and the cm mark at the lip.' },
    { tag: 'Cuff pressure', plan: [TP.mPrev, TP.ventc],
      q: 'Which endotracheal cuff pressure range should the nurse maintain?',
      options: ['5–10 cmH₂O', '10–15 cmH₂O', '20–30 cmH₂O', '35–45 cmH₂O'], answer: 2,
      why: 'Below 20, secretions leak past the cuff (VAP) and air escapes; above 30, tracheal mucosal blood flow falls (ulcers, stenosis, tracheoesophageal fistula). Measure with a manometer.' },
    { tag: 'VAP', plan: [TP.hai, TP.mPrev, TP.hacq], type: 'sata',
      q: 'Which interventions help prevent ventilator-associated pneumonia? Select all that apply.',
      options: ['Head of bed 30–45°', 'Daily SAT paired with an SBT', 'Routine circuit changes every 24 hours', 'Oral care with tooth brushing', 'Instilling normal saline before every suction'], answer: [0, 1, 3],
      why: 'Head up, daily SAT + SBT and oral care with brushing are SHEA 2022 essential practices (with early mobility). Circuits are changed only when soiled or broken; routine saline instillation is not recommended.' },
    { tag: 'VAE', plan: [TP.hai, TP.ventc],
      q: 'After 3 stable days on PEEP 5 and FiO₂ 0.40, a patient needs PEEP 10 and FiO₂ 0.60 for the next 2 days. Under CDC surveillance this is BEST described as:',
      options: ['Confirmed ventilator-associated pneumonia', 'Acute respiratory distress syndrome', 'Normal variation', 'Ventilator-associated condition (VAC)'], answer: 3,
      why: 'VAC: after ≥ 2 days of stable or improving oxygenation, a sustained (≥ 2 day) rise in daily minimum PEEP ≥ 3 or FiO₂ ≥ 0.20. Infection signs + new antimicrobials make it IVAC; purulent secretions or positive cultures make it possible VAP.' },
    { tag: 'SAT + SBT', plan: [TP.mVent, TP.sed],
      q: 'A ventilated patient on propofol has FiO₂ 0.40, PEEP 5, stable BP off vasopressors and RASS −3. What should the nurse do FIRST to move toward extubation?',
      options: ['Start a spontaneous breathing trial on the current sedation', 'Perform a spontaneous awakening trial', 'Request a tracheostomy consult', 'Wait for a FiO₂ of 0.21'], answer: 1,
      why: 'Pair them: SAT first (patient awake, RASS −1 to +1), then the SBT. A deeply sedated patient will under-breathe and fail the SBT.' },
    { tag: 'RSBI', plan: [TP.mVent, TP.resp],
      q: 'Two minutes into a spontaneous breathing trial, a patient\'s RR is 30 and the spontaneous VT is 250 mL. What is the RSBI, and what does it suggest?',
      options: ['7.5: likely to succeed', '60: likely to succeed', '120: likely to fail', '1,200: equipment error'], answer: 2,
      why: 'RSBI = RR ÷ VT in liters = 30 ÷ 0.25 = 120. Above 105 = rapid shallow breathing, likely to fail.' },
    { tag: 'SBT failure', plan: [TP.mVent, TP.resp], type: 'sata',
      q: 'During a spontaneous breathing trial, which findings mean the trial should be stopped? Select all that apply.',
      options: ['RR 38 for more than 5 minutes', 'SpO₂ 87%', 'HR rising from 90 to 96 beats/min', 'Diaphoresis and agitation', 'Paradoxical abdominal movement'], answer: [0, 1, 3, 4],
      why: 'Stop for RR &gt; 35, SpO₂ &lt; 90%, HR or BP change &gt; 20%, diaphoresis, agitation, accessory muscle use or paradoxical breathing. An HR rise of about 7% is fine.' },
    { tag: 'Stridor', plan: [TP.mAirway, TP.emerg],
      q: 'Thirty minutes after extubation a patient has high-pitched inspiratory noise, hoarseness and SpO₂ 91%. Which medication should the nurse anticipate FIRST?',
      options: ['Racemic epinephrine by nebulizer', 'Lorazepam IV', 'Furosemide IV', 'Albuterol 4 puffs by MDI with a spacer'], answer: 0,
      why: 'Post-extubation stridor from laryngeal edema: sit up, racemic epinephrine, a steroid per order, and be ready to re-intubate. Sedatives depress breathing.' },
    { tag: 'Sedation', plan: [TP.sed, TP.meds],
      q: 'A patient sedated with propofol for 4 days develops a rising lactate, metabolic acidosis and new wide-complex beats. What should the nurse suspect?',
      options: ['Ventilator-associated pneumonia', 'Dexmedetomidine withdrawal', 'Auto-PEEP', 'Propofol-related infusion syndrome'], answer: 3,
      why: 'PRIS: high-dose or long propofol infusions → metabolic acidosis, rising lactate, rhabdomyolysis, high triglycerides, arrhythmias and cardiac failure. Notify, stop the propofol per order, switch sedative.' }
  ];

  /* ---------- 11) references ---------- */
  D.refs = {
    list: [
      'Fan E, Del Sorbo L, Goligher EC, et al. An official American Thoracic Society/European Society of Intensive Care Medicine/Society of Critical Care Medicine clinical practice guideline: mechanical ventilation in adult patients with acute respiratory distress syndrome. Am J Respir Crit Care Med. 2017;195(9):1253-1263.',
      'Qadir N, Sahetya S, Munshi L, et al. An update on management of adult patients with acute respiratory distress syndrome: an official American Thoracic Society clinical practice guideline. Am J Respir Crit Care Med. 2024;209(1):24-36.',
      'Ouellette DR, Patel S, Girard TD, et al. Liberation from mechanical ventilation in critically ill adults: an official American College of Chest Physicians/American Thoracic Society clinical practice guideline: inspiratory pressure augmentation during spontaneous breathing trials, protocols minimizing sedation, and noninvasive ventilation immediately after extubation. Chest. 2017;151(1):166-180. doi:10.1016/j.chest.2016.10.036',
      'Schmidt GA, Girard TD, Kress JP, et al. Official executive summary of an American Thoracic Society/American College of Chest Physicians clinical practice guideline: liberation from mechanical ventilation in critically ill adults. Am J Respir Crit Care Med. 2017;195(1):115-119.',
      'Girard TD, Alhazzani W, Kress JP, et al. An official American Thoracic Society/American College of Chest Physicians clinical practice guideline: liberation from mechanical ventilation in critically ill adults. Rehabilitation protocols, ventilator liberation protocols, and cuff leak tests. Am J Respir Crit Care Med. 2017;195(1):120-133. doi:10.1164/rccm.201610-2075ST',
      'Yang KL, Tobin MJ. A prospective study of indexes predicting the outcome of trials of weaning from mechanical ventilation. N Engl J Med. 1991;324(21):1445-1450. doi:10.1056/NEJM199105233242101',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago, IL: American College of Surgeons; 2025.',
      'Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.',
      'Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727. doi:10.1097/CCM.0000000000006574',
      'Pun BT, Balas MC, Barnes-Daly MA, et al. Caring for critically ill patients with the ABCDEF bundle: results of the ICU Liberation Collaborative in over 15,000 adults. Crit Care Med. 2019;47(1):3-14.',
      'Klompas M, Branson R, Cawcutt K, et al. Strategies to prevent ventilator-associated pneumonia, ventilator-associated events, and nonventilator hospital-acquired pneumonia in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2022;43(6):687-713. doi:10.1017/ice.2022.88',
      'Centers for Disease Control and Prevention, National Healthcare Safety Network. Ventilator-Associated Event (VAE). In: NHSN Patient Safety Component Manual, Chapter 10. January 2026. Accessed December 2026. https://www.cdc.gov/nhsn/pdfs/pscmanual/10-vae_final.pdf',
      'American Association of Critical-Care Nurses. AACN Practice Alert: Implementing effective oral care practices for acutely and critically ill patients. AACN; February 2026. Accessed December 2026. https://www.aacn.org/clinical-resources/practice-alerts/implementing-effective-oral-care-practices-for-acutely-and-critically-ill-patients',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Ventilation targets: ATS/ESICM/SCCM 2017 and the 2024 ATS ARDS update. Liberation (SBT on pressure support, sedation protocols, NIV after extubation in high-risk patients, cuff-leak test and steroids): ACCP/ATS 2017. Sedation and delirium: PADIS 2018 and the 2025 focused update; ABCDEF: Pun 2019. VAP prevention: SHEA/IDSA/APIC 2022; VAE definitions: CDC NHSN 2026. Teaching waveforms are a simplified model, not a ventilator. The 2026 AACN oral care Practice Alert full text is for AACN members; only its public summary was reviewed for this lesson. RSBI cut-off 105: Yang and Tobin 1991 (citation verified on PubMed; abstract reviewed). Needle decompression sites: ATLS (4th–5th ICS just anterior to the midaxillary line preferred in adults; 2nd ICS midclavicular line is the classic site), as in the Obstructive shock lesson.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
