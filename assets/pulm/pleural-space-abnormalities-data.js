/*
 * Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions) — STANDARD-format lesson
 * (Respiratory 8). Page data for ShockUI + CardioUI + PulmUI + LessonUI + LungSoundsUI (formats: notes at the top of
 * assets/shock/shock.js (bedside, steps, quiz, exam), assets/cardio/cardio.js (meds), assets/pulm/pulm.js ("part 7":
 * pleura, lights, ctube), assets/lesson/lesson.js (points, redflags, case) and assets/pulm/lung-sounds.js (lscredits)).
 * Clinical source of truth: BTS Guideline for pleural disease 2023 (Roberts: conservative care an option for minimally
 * symptomatic primary spontaneous pneumothorax; needle aspiration, ambulatory device or small-bore drain when intervention is
 * needed; pleural infection: pH ≤ 7.2 (or pus, positive Gram stain / culture) → drain, small-bore tube; intrapleural tPA +
 * DNase for drainage failure; image-guided aspiration), BTS Clinical Statement on pleural procedures 2023 (Asciak: ≤ 1.5 L per
 * aspiration, stop for chest tightness, pain, persistent cough or worse breathlessness; ultrasound; re-expansion pulmonary
 * edema), ATLS 11th ed. (adult needle-decompression site 4th–5th ICS just anterior to the midaxillary line, the wording used in
 * ../../assets/shock/obstructive-data.js and mechanical-ventilation-complications-data.js; massive hemothorax > 1,500 mL on
 * insertion or > 200 mL/h for 2–4 h → thoracotomy (also stated in Merck Manual / AAST summaries; the ATLS text itself was not
 * read in this session)), Light 1972 (criteria; the original absolute cut-off was pleural LDH > 200 IU; today's version
 * "> 2/3 of the serum upper limit of normal" is the one taught), MIST2 (Rahman 2011: alteplase 10 mg + dornase alfa 5 mg
 * intrapleurally twice daily for 3 days; dose from the trial registry), AACN Procedure Manual 8th ed. (chest tube
 * placement, care, removal) and the AACN Core Curriculum (Hartjes 2023).
 * Not verified in the primary text in this session: "no routine chest X-ray after an uncomplicated, asymptomatic
 * ultrasound-guided aspiration" (only a secondary summary of the BTS 2023 statement was found): taught softly ("not always
 * needed; per policy"). Chylothorax triglyceride > 110 mg/dL is long-standing textbook wording.
 * Overlap is linked, not repeated: tension pneumothorax hemodynamics + needle sites → ../shock/obstructive.html#ptx;
 * barotrauma / DOPES on the vent → mechanical-ventilation-complications.html#dope; breath sounds + percussion →
 * lung-assessment.html; parapneumonic basics → acute-respiratory-infection.html; re-expansion edema vs other edema →
 * acute-pulmonary-edema.html. The recordings are the Lung assessment ones (vesicular, diminished (= the normal recording
 * 12 dB quieter), pleural friction rub; theSimTech) with credit lines built from clips.json. No synthetic audio.
 * Light's numbers: HF 2.0/6.8 = 0.29, 90/220 = 0.41; cirrhosis 1.4/6.0 = 0.23, 70/200 = 0.35; pneumonia 4.2/7.0 = 0.60,
 * 380/230 = 1.65; empyema 4.8/6.6 = 0.73, 1400/240 = 5.83; cancer 4.5/6.5 = 0.69, 420/210 = 2.0; PE 3.6/6.8 = 0.53,
 * 240/220 = 1.09; ULN 250 → 2/3 = 167. Case MAP: 128/74 → 92; 118/70 → 86; 78/50 → 59; 108/64 → 79. Teaching values;
 * fictional patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '8. Pleural space' }],
    end: 'Done with the pleural space?',
    next: { pre: 'Next', label: 'Respiratory list', href: '../../index.html#respiratory' },
    endLinks: [
      { label: 'Related: Obstructive shock (tension pneumothorax: hemodynamics, needle sites)', href: '../shock/obstructive.html#ptx', icon: 'lungs' },
      { label: 'Related: Mechanical ventilation complications (barotrauma, DOPES)', href: 'mechanical-ventilation-complications.html#dope', icon: 'lungs' },
      { label: 'Related: Pneumonia (where most empyemas start)', href: 'acute-respiratory-infection.html', icon: 'lungs' },
      { label: 'Related: Acute pulmonary edema (crackles, Starling forces)', href: 'acute-pulmonary-edema.html', icon: 'lungs' },
      { label: 'Skill: Lung assessment (diminished sounds, dullness, hyperresonance)', href: 'lung-assessment.html#together', icon: 'steth' },
      { label: 'Related: Pulmonary hemorrhage (massive hemoptysis, bleeding side down)', href: 'pulmonary-hemorrhage.html', icon: 'lungs' },
      { label: 'Related: Thoracic and airway trauma (rib fractures, flail chest, torn airway)', href: 'thoracic-airway-trauma.html', icon: 'lungs' },
      { label: 'Related: Thoracic surgery (lobectomy vs pneumonectomy, bronchopleural fistula)', href: 'thoracic-surgery.html', icon: 'lungs' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Pleural Space Abnormalities: Air, Blood, Fluid, Pus',
    lead: 'Something gets between the lung and the chest wall. Tell air from fluid at the bedside, run a chest tube safely, and catch the patient who is turning a simple problem into tension, bleeding or sepsis.',
    eyebrow: 'CCRN test plan · Respiratory 8',
    format: { type: 'standard', min: 20 },
    hero: ['#0b2545', '#0f4c5c', '#1c7ed6'],
    chips: ['Air: hyperresonant', 'Fluid: dull', 'Tension: needle first', 'Water seal 2 cm', 'Suction −20 cmH₂O', '> 1,500 mL = surgeon', 'Tap ≤ 1.5 L'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'What’s in the pleural space?', sub: 'Pick a problem. Switch to the X-ray. Play the sound.', components: ['pleura'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Pick a patient. Tap the numbered chips to assess.', components: ['bedside'] },
      { id: 'effusion', nav: 'Effusion', title: 'Effusion: transudate or exudate?', sub: 'Pick a patient: Light’s criteria decide. Then the tap.', components: ['lights', 'points@tap'] },
      { id: 'tube', nav: 'Chest tube', title: 'Chest tube center', sub: 'Tap a chamber. Pick what you see. Find the leak.', components: ['ctube', 'points@ctdo'] },
      { id: 'ptx', nav: 'Pneumothorax', title: 'Pneumothorax: the treatment ladder', sub: 'From watch-and-wait to the OR.', components: ['steps@ptxfix'],
        links: [{ label: 'Tension: needle sites (Obstructive shock)', href: '../shock/obstructive.html#ptx', ghost: true }, { label: 'DOPES on the vent', href: 'mechanical-ventilation-complications.html#dope', ghost: true }] },
      { id: 'drugs', nav: 'Drugs', title: 'Drugs and procedures', sub: 'Give / Hold if. Tap a card.', components: ['meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags. Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: the line, the lung, the leak', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz', 'lscredits'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    pleural: 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)',
    ventc: 'Mechanical ventilation complications',
    ari: 'Acute respiratory infection (e.g., pneumonia)',
    trauma: 'Thoracic and airway trauma (e.g., fractured rib, lung contusion, tracheal perforation)',
    surg: 'Thoracic surgery',
    mTubes: 'chest tubes',
    mTap: 'thoracentesis',
    mVent: 'mechanical ventilation',
    mO2: 'oxygen therapy delivery devices',
    pain: 'Conduct pain assessments',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    resp: 'Evaluate patient’s response to interventions',
    proc: 'procedural care',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['8. ' + TP.pleural, '7. ' + TP.ventc, '5. ' + TP.ari, '12. ' + TP.trauma, '13. ' + TP.surg] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mTubes, TP.mTap, TP.mVent, TP.mO2, TP.proc, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.resp, TP.pain] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. In the second group the first four are Respiratory actions; procedural care and medications are General. The three nursing actions are General. Respiratory is 12% of the exam.'
  };

  /* ---------- 1) key picture (pulm.js part 7: pleura) ---------- */
  D.lsAudio = { base: '../../assets/audio/lung-sounds/' };
  var DIM = { clip: 'diminished', label: 'Diminished', text: 'quiet on the sick side (demo: the normal recording, quieter). Absent = nothing at all.' };
  D.pleura = {
    rows: [{ key: 'sounds', label: 'Breath sounds', icon: 'steth' }, { key: 'perc', label: 'Percussion', icon: 'hand' }, { key: 'trachea', label: 'Trachea', icon: 'neck' },
      { key: 'xray', label: 'Chest X\u2011ray', icon: 'xray' }, { key: 'do', label: 'Do now', icon: 'check' }],
    items: [
      { id: 'normal', label: 'Normal', sub: 'compare', sev: 'normal',
        what: 'Two layers of pleura with a <b>thin film of fluid</b> between them: the lung follows the chest wall.',
        pic: {}, tags: [[8, 20, 'Pleura: lung touches the chest wall']], xtags: [[8, 20, 'Lung markings to the edge']],
        sounds: [{ clip: 'vesicular', label: 'Vesicular', text: 'soft, equal on both sides.' }],
        rows: { sounds: 'Vesicular, equal', perc: 'Resonant', trachea: 'Midline', xray: 'Markings reach the chest wall; sharp costophrenic angles', do: 'Compare side to side at every assessment' } },
      { id: 'ptx', label: 'Pneumo\u00ADthorax', sub: 'air', sev: 'moderate',
        what: '<b>Air</b> between the layers: the lung falls away. <b>Primary</b> = healthy lung; <b>secondary</b> = lung disease (COPD), less reserve; <b>iatrogenic</b> = line, tap, ventilator.',
        pic: { air: 0.45 }, tags: [[8, 20, 'Air: lung pulled away']], xtags: [[8, 20, 'Visceral pleural line'], [8, 33, 'No markings outside it']],
        stags: [[8, 20, 'Supine: no edge at the top'], [56, 238, 'Deep sulcus sign']],
        sounds: [DIM],
        rows: { sounds: 'Diminished → absent', perc: '<b>Hyper</b>resonant', trachea: 'Midline', xray: 'Pleural line, no markings beyond. <b>Supine</b> (ICU): air rises to the front → <b>deep sulcus sign</b>', do: 'O₂, sit up, call. Size + symptoms decide: watch, aspirate or tube (ladder below)' } },
      { id: 'tension', label: 'Tension', sub: 'air + pressure', sev: 'critical',
        what: 'A one-way valve: air gets in, can’t get out. Pressure squeezes the heart’s inflow: <b>BP ↓, JVD, SpO₂ ↓</b>; on the vent, peak + plateau ↑.',
        pic: { air: 0.9, shift: 1, flat: 1 }, tags: [[8, 20, 'Lung collapsed'], [312, 20, 'Pushed away', 'end'], [56, 238, 'Flat diaphragm']],
        xtags: [[8, 20, 'Black, no markings'], [312, 20, 'Shift away', 'end'], [56, 238, 'Flat diaphragm']],
        stags: [[8, 20, 'Don’t wait for a film'], [312, 20, 'Shift away', 'end']],
        sounds: [{ clip: 'diminished', label: 'Absent', text: 'no breath sounds on the sick side (the demo plays “diminished”).' }],
        rows: { sounds: 'Absent', perc: 'Hyperresonant', trachea: '<b>Away</b> from the sick side (late)', xray: '<b>Clinical diagnosis</b>: treat before the film', do: '<b>Needle decompression now</b> (provider): 4th–5th ICS just anterior to the midaxillary line (preferred in adults, ATLS 11th ed.) or 2nd ICS midclavicular line (classic site, per local policy). Then a chest tube. <a href="../shock/obstructive.html#ptx">Obstructive shock</a>' } },
      { id: 'open', label: 'Open', sub: 'sucking wound', sev: 'severe',
        what: 'A hole in the chest wall: air is <b>sucked in</b> with each breath (hissing, bubbling wound).',
        pic: { air: 0.6, wound: true }, tags: [[8, 20, 'Air in through the wound'], [8, 186, 'Wound']], xtags: [[8, 20, 'Pneumothorax + wound']],
        sounds: [DIM],
        rows: { sounds: 'Diminished; wound hisses', perc: 'Hyperresonant', trachea: 'Midline (unless tension builds)', xray: 'Pneumothorax; air in soft tissue', do: '<b>Vented chest seal</b>, or sterile occlusive dressing taped on <b>3 sides</b>. Chest tube away from the wound. Tension signs: lift the seal' } },
      { id: 'hemo', label: 'Hemo\u00ADthorax', sub: 'blood', sev: 'critical',
        what: '<b>Blood</b>: trauma, a line or procedure, anticoagulation. Two problems: a squeezed lung and <b>blood loss</b> (a chest can hide liters).',
        pic: { fluid: 0.55, kind: 'blood' }, tags: [[8, 20, 'Blood pools at the base']], xtags: [[8, 20, 'White from the base up'], [8, 33, 'Meniscus up the side']],
        stags: [[8, 20, 'Supine: hazy side, no meniscus']],
        sounds: [DIM],
        rows: { sounds: 'Diminished at the base', perc: '<b>Dull</b>', trachea: 'Midline; away if massive', xray: 'Upright: meniscus. Supine: one side hazy', do: 'Two large-bore IVs, type + crossmatch, chest tube. <b>&gt; 1,500 mL at once or &gt; 200 mL/h for 2–4 h</b> = surgeon (ATLS)' } },
      { id: 'effusion', label: 'Effusion', sub: 'fluid', sev: 'mild',
        what: 'Fluid from <b>pressure</b> (transudate: HF, cirrhosis, nephrotic) or a <b>leaky, inflamed pleura</b> (exudate: pneumonia, cancer, PE).',
        pic: { fluid: 0.45, kind: 'serous' }, tags: [[8, 20, 'Fluid: lung pushed up']], xtags: [[8, 20, 'Meniscus sign'], [8, 33, 'Blunted angle']],
        stags: [[8, 20, 'Supine: veil-like haze']],
        sounds: [DIM, { clip: 'friction-rub', label: 'Pleural rub', text: 'inflamed layers grate; often fades once fluid separates them.' }],
        rows: { sounds: 'Diminished at the base; a rub may come first', perc: '<b>Dull</b>', trachea: 'Midline; away if very large', xray: 'Blunted costophrenic angle, meniscus', do: 'Sit up, O₂ to target, treat the cause. Large, new or unclear: ultrasound-guided tap (below)' } },
      { id: 'empyema', label: 'Empyema', sub: 'pus', sev: 'severe',
        what: '<b>Pus</b>, usually after pneumonia. Fever that won’t settle on antibiotics: look for it.',
        pic: { fluid: 0.3, kind: 'pus', loc: true }, tags: [[8, 20, 'Pus in walled-off pockets']], xtags: [[8, 20, 'Lens-shaped pockets'], [8, 33, 'Don’t move with position']],
        sounds: [DIM],
        rows: { sounds: 'Diminished', perc: 'Dull', trachea: 'Midline', xray: 'Loculated pockets; ultrasound / CT shows septations', do: 'Cultures, antibiotics, <b>drain</b> (small-bore tube). Not draining: tPA + DNase or surgery (VATS)' } },
      { id: 'chylo', label: 'Chylo\u00ADthorax', sub: 'lymph', sev: 'moderate',
        what: '<b>Chyle</b> (lymph) from a torn thoracic duct: chest surgery, trauma, lymphoma. Milky; triglycerides &gt; 110 mg/dL.',
        pic: { fluid: 0.4, kind: 'chyle' }, tags: [[8, 20, 'Milky lymph']], xtags: [[8, 20, 'Looks like any effusion']],
        sounds: [DIM],
        rows: { sounds: 'Diminished', perc: 'Dull', trachea: 'Midline', xray: 'Like any effusion', do: 'Drain; low-fat diet with medium-chain triglycerides or NPO + parenteral nutrition; watch fluid, protein and lymphocyte losses' } }
    ],
    note: 'Teaching picture, not to scale; the sick side is drawn on the patient’s right. Trachea <b>toward</b> the sick side = volume loss (lobar collapse), not a pleural problem. How to listen and percuss: <a href="lung-assessment.html#together">Lung assessment</a>.'
  };

  /* ---------- 2) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'ICU · Bed 4',
    teaching: '<b>Look, feel, listen, then the tube.</b> Chest rise, trachea, neck veins and crepitus, both sides apex to base, then follow the chest tube from the dressing to the unit.',
    extras: ['temp'],
    ranges: { temp: { lo: 36, hi: 38, critLo: 35, critHi: 39.5 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'exam', label: 'Exam' }, { key: 'labs', label: 'Tests' }, { key: 'plan', label: 'Verdict' }],
    stages: [
      { id: 'ptx', label: 'Vent + new line', short: 'Pneumothorax', sub: 'after a subclavian CVC', sev: 'critical', tag: 'PTX',
        vitals: { hr: 118, sbp: 104, dbp: 62, spo2: 86, rr: 22, temp: 37.2, pleth: 0.6, rhythm: 'sinus', st: 0, lead: 'II' },
        patient: { pallor: 0.2, mottle: 0, sweat: 0.4, cyan: 0.3, mental: 1, neck: 0.4, conc: 0.4, edema: 0, crackles: 0, rr: 22, trachea: 0, airway: 'ett' },
        info: { story: 'Age 64, he is ventilated for pneumonia; right subclavian line placed 15 min ago', exam: 'Right chest rises less; absent sounds and hyperresonance on the right; crepitus at the right neck', labs: 'Peak 42, plateau 34 cmH₂O (was 26); bedside ultrasound: no lung sliding on the right', plan: 'Iatrogenic pneumothorax on positive pressure: FiO₂ up, call now, chest tube. BP or SpO₂ falling = tension: needle first' } },
      { id: 'hemo', label: 'Trauma', short: 'Hemothorax', sub: 'chest tube draining', sev: 'severe', tag: 'Bleeding',
        vitals: { hr: 124, sbp: 92, dbp: 58, spo2: 93, rr: 28, temp: 36.1, pleth: 0.4, rhythm: 'sinus', st: 0, lead: 'II' },
        patient: { pallor: 0.6, mottle: 0.2, sweat: 0.5, cyan: 0, mental: 1, neck: -0.6, conc: 0.6, edema: 0, crackles: 0, rr: 28, trachea: 0, airway: 'nrb' },
        info: { story: 'Age 38, she was the driver in a car crash; left chest tube placed 1 h ago', exam: 'Left base dull, diminished; flat neck veins; splints with pain', labs: 'Tube: 900 mL at insertion, then 250 mL bright red in the last hour; Hgb 10.9 → 8.6', plan: 'Ongoing bleeding: surgeon now, blood products. &gt; 200 mL/h for 2–4 h or unstable = OR (ATLS)' } },
      { id: 'emp', label: 'Pneumonia, day 5', short: 'Empyema', sub: 'still febrile', sev: 'moderate', tag: 'Pus',
        vitals: { hr: 112, sbp: 118, dbp: 70, spo2: 91, rr: 26, temp: 39.1, pleth: 0.8, rhythm: 'sinus', st: 0, lead: 'II' },
        patient: { pallor: 0.1, mottle: 0, sweat: 0.5, cyan: 0.1, mental: 0, neck: 0, conc: 0.3, edema: 0, crackles: 0.2, rr: 26, trachea: 0, airway: 'nc' },
        info: { story: 'Age 57, they are on day 5 of antibiotics for right lower lobe pneumonia; fever is back', exam: 'Right base dull, diminished; pain on deep breaths', labs: 'Ultrasound: septated effusion. Tap: cloudy, pH 7.05, glucose 38 mg/dL', plan: 'Complicated parapneumonic effusion / empyema: small-bore chest tube + antibiotics; tPA + DNase if it won’t drain' } }
    ],
    hotspots: [
      { id: 'trachea', x: 300, y: 64, ax: 206, ay: 152, icon: 'neck', title: 'Trachea', short: 'Trachea',
        look: ['Midline above the sternal notch?', 'Away from the sick side = tension or a huge effusion (late sign)', 'Toward = volume loss (collapse), not a pleural problem'],
        now: ['Midline', 'Midline', 'Midline'] },
      { id: 'neck', x: 96, y: 150, ax: 198, ay: 160, icon: 'hand', title: 'Neck: veins + crepitus', short: 'Neck',
        look: ['JVD = high chest pressure (tension); flat veins = blood loss', 'Crepitus (crackling under the fingers) = subcutaneous emphysema: mark the edge + time'],
        now: ['Crepitus right neck + upper chest; mild JVD', 'Flat neck veins', 'No JVD, no crepitus'] },
      { id: 'rise', x: 400, y: 120, ax: 286, ay: 200, icon: 'lungs', title: 'Chest rise + breath sounds', short: 'Chest',
        look: ['Does one side lag? Air, fluid or pain', 'Absent + hyperresonant = air; diminished + dull = fluid', 'Compare side to side, apex to base'],
        now: ['Right lags; absent sounds, hyperresonant', 'Left lags, splints; left base dull', 'Right lags; right base dull, rub above it'] },
      { id: 'site', x: 560, y: 210, ax: 382, ay: 208, icon: 'bandage', title: 'Tube site + dressing', short: 'Site',
        look: ['Dressing dry, occlusive; tube mark at the skin unchanged', 'Hissing at the site = air entering there', 'Red skin, pus = site infection'],
        now: ['No tube yet; line site clean', 'Left 5th ICS, midaxillary; dressing dry', 'Right small-bore tube; dressing dry'] },
      { id: 'drain', x: 500, y: 52, icon: 'drop', title: 'Drainage', short: 'Drainage',
        look: ['Colour: straw (serous), pink, bright red (active bleeding), cloudy (pus), milky (chyle)', 'Mark level + time on the unit', 'Bloody output that suddenly stops = clot until proven otherwise'],
        now: ['No tube yet', '900 mL, then 250 mL/h, bright red, warm', '320 mL cloudy yellow since insertion'] },
      { id: 'gas', x: 580, y: 52, icon: 'vent', title: 'SpO₂ + vent', short: 'SpO₂',
        look: ['Vent: peak AND plateau rise together (stiff chest), tidal volume falls in pressure modes', 'SpO₂, ETCO₂ and work of breathing trend'],
        now: ['86% on FiO₂ 0.6; peak 42, plateau 34', '93% on a non-rebreather', '91% on 4 L'] }
    ]
  };

  /* ---------- 3) effusion (pulm.js part 7: lights) ---------- */
  D.lights = {
    uln: 250,
    presets: [
      { id: 'hf', label: 'Heart failure', v: { pp: 2.0, sp: 6.8, pl: 90, sl: 220 },
        cause: '<b>Heart failure</b>: pressure pushes fluid out. The most common cause; often both sides.', next: 'Treat the HF (diuretic). Tap only if one-sided, febrile, painful or not responding.' },
      { id: 'liver', label: 'Cirrhosis', sub: '/ nephrotic', v: { pp: 1.4, sp: 6.0, pl: 70, sl: 200 },
        cause: '<b>Low albumin</b> (cirrhosis, nephrotic syndrome): less pull keeps fluid in the vessels. Cirrhosis: ascites crosses the diaphragm (usually right).', next: 'Treat the cause. Repeated taps lose protein.' },
      { id: 'pna', label: 'Pneumonia', v: { pp: 4.2, sp: 7.0, pl: 380, sl: 230, ph: 7.36, glu: 90, look: 'clear' },
        cause: '<b>Parapneumonic</b>: the inflamed pleura leaks. pH above 7.2 with LDH &lt; 900 and normal glucose: antibiotics are usually enough (pH 7.2–7.4 with high LDH or low glucose, or septations: consider a drain).', next: 'Fever still there after 3–5 days: repeat ultrasound; think empyema.' },
      { id: 'emp', label: 'Empyema', v: { pp: 4.8, sp: 6.6, pl: 1400, sl: 240, ph: 6.95, glu: 30, look: 'pus' },
        cause: '<b>Pus</b>, or <b>pH ≤ 7.2</b> = complicated infection: it will not clear with antibiotics alone.', next: '<b>Drain it</b> (small-bore chest tube) + antibiotics; tPA + DNase if loculated (MIST2); VATS if that fails.' },
      { id: 'ca', label: 'Cancer', v: { pp: 4.5, sp: 6.5, pl: 420, sl: 210, ph: 7.30, glu: 80, look: 'bloody' },
        cause: '<b>Malignant</b>: often large, bloody and keeps coming back. Send cytology.', next: 'Recurs: indwelling pleural catheter or talc pleurodesis.' },
      { id: 'pe', label: 'PE', v: { pp: 3.6, sp: 6.8, pl: 240, sl: 220 },
        cause: '<b>Pulmonary embolism</b>: usually a small exudate, sometimes bloody.', next: 'Small effusion + sudden dyspnea + tachycardia: think <a href="pulmonary-embolus.html">PE</a>.' }
    ],
    note: 'Light’s criteria (1972; LDH cut-off as used today): any one = exudate. Upper normal LDH here 250 U/L (labs differ). Diuretics can make a heart-failure effusion look like an exudate. Teaching values.'
  };
  D.tap = { items: [
    { icon: 'list', sev: 'info', label: 'Before', text: 'Consent, time-out. Coags, platelets and anticoagulants checked and held <b>per protocol</b>. Baseline vitals + SpO₂. <b>Ultrasound</b> marks the spot (BTS 2023: always image-guided). Position: <b>sitting up, leaning forward</b> over a padded table. Can’t sit (ventilated): supine, head up 30–45°, the sick side at the bed edge and that arm across the chest, as the provider sets it up.' },
    { icon: 'eye', sev: 'moderate', label: 'During', text: 'No sudden moves or coughing. Watch SpO₂, HR, BP; a vasovagal drop (HR + BP ↓) is common. <b>Stop</b> for chest tightness, pain, persistent cough or more dyspnea (BTS 2023).' },
    { icon: 'drop', sev: 'severe', label: '≤ 1.5 L', text: 'Usually no more than <b>1.5 L at a time</b> (BTS 2023): faster, bigger drainage risks <b>re-expansion pulmonary edema</b>.' },
    { icon: 'check', sev: 'normal', label: 'After', text: 'Samples: protein, LDH, glucose, cells, Gram stain + culture, cytology; <b>pH</b> in a blood-gas syringe (not for frank pus: it damages the analyser and already means drain); serum protein + LDH too. Watch for <b>pneumothorax</b> (dyspnea, pain, SpO₂ ↓), bleeding, hypotension. A routine X-ray is not always needed after an easy ultrasound-guided tap: get one for symptoms, air drawn back, several passes, or per policy.' }
  ] };

  /* ---------- 4) chest tube center (pulm.js part 7: ctube) ---------- */
  D.ctube = {
    parts: [
      { id: 'patient', label: 'Insertion site', text: '<b>Triangle of safety</b> (green): 4th–5th ICS, midaxillary line, between the edges of the pectoralis major and latissimus dorsi. <b>Small-bore</b> (Seldinger, often ≤ 14 Fr) for most pneumothoraces and infections; a <b>larger tube</b> for blood, per the provider.', check: ['Dressing dry + occlusive; tube mark at the skin', 'Crepitus around the site (mark the edge)', 'Pain: treat it so the patient breathes deeply'] },
      { id: 'tubing', label: 'Tubing', text: 'Straight to the unit, <b>no dependent loops</b> (a loop full of fluid blocks drainage), no kinks. Connections taped or banded. Coil extra tubing flat on the bed.' },
      { id: 'collect', label: 'Collection', text: 'Drainage collects here. <b>Mark the level and time</b> (hourly or as ordered). Never empty it; replace the unit when full.', check: ['Colour + amount per hour', 'Sudden change: report'] },
      { id: 'seal', label: 'Water seal', text: '<b>One-way valve</b>: 2 cm of water lets air out, not back in. <b>Tidaling</b>: the water rises when the patient breathes in and falls on the breath out (the reverse on a ventilator) = the tube is open. <b>Bubbling</b> = air leaving the chest.', check: ['Keep the water at the 2 cm line', 'Bubbling only with a cough or breath out: air still leaving the pleural space (expected with a pneumothorax; should lessen day by day)', 'Continuous bubbling: an air leak'] },
      { id: 'suction', label: 'Suction control', text: 'Sets the suction (usually <b>−20 cmH₂O</b>, per order), not the wall regulator. Wet: the water height. Dry: a dial.' }
    ],
    suction: {
      wet: '<b>Wet</b>: the height of the water sets the suction. Gentle bubbling is normal; vigorous bubbling only evaporates the water. Top up to the ordered level.',
      dry: '<b>Dry</b>: set the dial (usually −20 cmH₂O). The indicator (float or bellows) shows suction is working. Quiet.',
      off: '<b>Off</b> = water seal only (gravity drainage). Still a closed, one-way system; tidaling is easier to see.'
    },
    scenarios: [
      { id: 'normal', label: 'Tidaling', sev: 'normal', ws: 'tidal', ml: 240, color: 'serous',
        title: 'Normal: tidaling, no leak', means: 'The water seal rises and falls with breathing: the tube is open. Serous to pink drainage, slowing down.',
        do: ['Assess the patient first: breath sounds, SpO₂, RR, pain, site', 'Mark the level + time', 'Unit upright, <b>below the chest</b>, no loops'] },
      { id: 'leak', label: 'Bubbling', sev: 'severe', ws: 'bubble', ml: 240, color: 'serous', game: true,
        title: 'Continuous bubbling = air leak', means: 'Air enters all the time: from the <b>patient</b> (lung, or air sucked in at the site) or the <b>system</b> (loose connector, cracked unit). Bubbling only on breath out or cough = an expected, resolving pneumothorax leak.',
        do: ['Patient first: SpO₂, breath sounds, new crepitus', 'Dressing + site, then every connection', 'New or bigger leak: tell the provider'] },
      { id: 'still', label: 'No tidaling', sev: 'moderate', ws: 'still', ml: 260, color: 'serous',
        title: 'No tidaling: healed or blocked?', means: '<b>Good:</b> the lung is up and seals the space (breath sounds back, X-ray: lung expanded). <b>Bad:</b> a kink, a clot, a fluid-filled loop, or the patient lying on the tube.',
        do: ['Follow the tube from the chest to the unit', 'Drain a loop: lift the tubing so fluid runs into the unit', 'Patient worse, no cause found: call; X-ray'] },
      { id: 'stop', label: 'Output stopped', sev: 'critical', ws: 'still', ml: 900, color: 'blood',
        title: 'Bloody drainage suddenly stops', means: 'After steady bloody output, a sudden stop is a <b>clot in the tube</b> until proven otherwise: blood keeps collecting inside (after heart surgery: <a href="../cardiovascular/cardiac-tamponade.html">tamponade</a>).',
        do: ['Assess now: HR, BP, SpO₂, breath sounds, trachea', 'Kinks, loops, position', 'No routine stripping; gentle milking only per policy', 'Call the provider now'] },
      { id: 'bleed', label: 'Bloody output', sev: 'critical', ws: 'tidal', ml: 1600, color: 'blood',
        title: 'Massive hemothorax', means: '<b>&gt; 1,500 mL right after insertion</b>, or <b>&gt; 200 mL/h for 2–4 h</b>, or repeated transfusions needed = ongoing bleeding: thoracotomy (ATLS).',
        do: ['Call the surgeon now; type + crossmatch; massive transfusion per order', 'Measure output every 15–60 min; keep the tube open', 'Never clamp to “stop the bleeding”'] },
      { id: 'disc', label: 'Disconnected', sev: 'critical', ws: 'still', ml: 240, color: 'serous', tube: 'disc',
        title: 'Tube disconnected from the unit', means: 'The one-way valve is gone: air can be sucked back into the chest.',
        do: ['Put the tube end about <b>2 cm under sterile water</b> (a quick water seal), or reconnect at once', 'New sterile unit if contaminated (per policy)', 'Assess for pneumothorax; tell the provider'] },
      { id: 'out', label: 'Tube out', sev: 'critical', ws: 'still', ml: 240, color: 'serous', tube: 'out',
        title: 'Chest tube pulled out', means: 'Air can enter through the hole: an open pneumothorax.',
        do: ['Gloved hand over the site, then a sterile occlusive dressing <b>taped on 3 sides</b> (or a vented seal) if no tension, per policy', 'Stay: SpO₂, breath sounds, tension signs', 'Tension signs: lift a side of the dressing; call', 'Notify; prepare a new tube; X-ray'] }
    ],
    game: {
      intro: 'Clamp <b>one point at a time, for seconds only</b> (per policy), starting next to the chest. Does the bubbling stop?',
      clamps: [{ id: 'a', label: 'at the chest' }, { id: 'b', label: 'past the connector' }, { id: 'c', label: 'at the unit' }],
      leaks: [
        { id: 'pt', label: 'Patient / site', at: 0, why: 'It stops with the clamp right at the chest: the air comes from the patient. Check the dressing (air sucked in at the site?) and the tube marks (a side hole outside the chest?). A lung leak is expected after a pneumothorax; report a new or bigger one.' },
        { id: 'conn', label: 'Connector', at: 1, why: 'Clamp A: still bubbling, so the leak is past it. Clamp B: it stops. The leak is between A and B: tighten or replace the connector and band it.' },
        { id: 'unit', label: 'Drainage unit', at: 3, why: 'It bubbles with every clamp, even at the unit: the unit itself leaks. Replace the drainage unit.' }
      ]
    },
    note: 'Never leave a bubbling tube clamped: tension. Don’t clamp for transport. Teaching drawing of a three-chamber unit; follow the manufacturer’s instructions.'
  };
  D.ctdo = { items: [
    { icon: 'check', sev: 'normal', label: 'Below, no loops', text: 'Unit upright and <b>below chest level</b>, also during transport and turning. Coil extra tubing flat: a dependent loop full of fluid blocks drainage. Knocked over: set it upright, check the water, assess.' },
    { icon: 'block', sev: 'critical', label: 'Don’t clamp or strip', text: '<b>Not routinely.</b> Clamp briefly only to find a leak, change the unit, or a trial <b>on order</b>: a clamped tube with an air leak → tension. Stripping creates very high negative pressure; gentle milking only per policy (e.g., clots after heart surgery).' },
    { icon: 'heart', sev: 'moderate', label: 'Pain + lungs', text: 'Analgesia so they cough, deep breathe and walk. Incentive spirometer. Pain scores before and after.' },
    { icon: 'clock', sev: 'info', label: 'Removal', text: 'Premedicate. Breathing on their own: out at <b>end-expiration or during a Valsalva</b> (breath hold), per policy. On the ventilator: at <b>end-inspiration</b>. Occlusive dressing at once; X-ray after. Watch for dyspnea (recurrence).' }
  ] };

  /* ---------- 5) pneumothorax ladder (shock.js steps) ---------- */
  D.ptxfix = { steps: [
    { icon: 'eye', title: 'Primary, few symptoms (any size)', bullets: ['<b>Observe</b>: conservative care is an option even for a large one if symptoms are minimal (BTS 2023)', 'O₂ if hypoxemic; a follow-up film', 'Teach: come back at once if more breathless'] },
    { icon: 'needle', title: 'Symptomatic', bullets: ['<b>Needle aspiration</b>, an <b>ambulatory device</b> or a small-bore chest tube (BTS 2023)', 'Secondary (COPD and others): usually a chest tube and admission'] },
    { icon: 'vent', title: 'Ventilated', bullets: ['Positive pressure keeps feeding the leak: <b>chest tube</b>', 'Sudden desaturation on the vent: <a href="mechanical-ventilation-complications.html#dope">DOPES</a>'], warn: 'On a ventilator any pneumothorax can turn into tension within minutes.' },
    { icon: 'warn', title: 'Tension', bullets: ['<b>Needle decompression first</b> (provider): 4th–5th ICS just anterior to the midaxillary line (preferred in adults, ATLS 11th ed.) or 2nd ICS midclavicular line (classic site, per local policy)', 'Then a chest tube', 'Hemodynamics + needle sites: <a href="../shock/obstructive.html#ptx">Obstructive shock</a>'], warn: 'A clinical diagnosis: don’t wait for the X-ray.' },
    { icon: 'scalpel', title: 'Recurrent or leak won’t stop', bullets: ['Thoracic surgery (<b>VATS</b>) ± pleurodesis', 'Stop smoking; no flying until the team confirms it has resolved'] }
  ] };

  /* ---------- 6) drugs (cardio.js meds) ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Hold / call if' },
    groups: [{ id: 'pain', label: 'Pain' }, { id: 'pleura', label: 'Pleural drugs' }, { id: 'other', label: 'O₂ + anticoagulants' }], start: 'pain',
    items: [
      { id: 'opioid', group: 'pain', name: 'Opioids', icon: 'syringe', tag: 'Pain', dose: 'e.g., morphine, hydromorphone, fentanyl; scheduled + PRN, often PCA. Add acetaminophen.',
        give: ['Pain stops deep breaths and coughing → atelectasis, pneumonia', 'Before tube removal, procedures, walking', 'Reassess pain + sedation'],
        hold: ['RR &lt; 10–12, more sedated, SpO₂ falling', 'Hypotension'] },
      { id: 'block', group: 'pain', name: 'Intercostal / regional block', icon: 'needle', tag: 'Pain', dose: 'Local anesthetic (e.g., bupivacaine) by the provider or anesthesia; dose by weight.',
        give: ['Rib fractures, chest tubes, after VATS', 'Fewer opioids, better breathing'],
        hold: ['<b>LAST</b>: perioral numbness, tinnitus, confusion, seizure, arrhythmia → stop, call, lipid emulsion per protocol', 'Site infection; coagulopathy (per protocol)'] },
      { id: 'tpa', group: 'pleura', name: 'Intrapleural tPA + DNase', icon: 'tube', tag: 'Empyema', dose: 'Alteplase 10 mg + dornase alfa 5 mg via the chest tube, twice daily for 3 days (MIST2); clamp ~1 h after each dose, per protocol.',
        give: ['Infected, loculated effusion that is not draining', 'Premedicate for pain; chart output after unclamping'],
        hold: ['Bloody drainage, Hgb falling', 'Large air leak (bronchopleural fistula)', 'Anticoagulation or coagulopathy (per protocol)'] },
      { id: 'abx', group: 'pleura', name: 'Antibiotics for empyema', icon: 'pill', tag: 'Empyema', dose: 'IV per culture + local guide, with <b>anaerobic</b> cover (e.g., ampicillin-sulbactam); oral when improving; usually weeks.',
        give: ['Cultures (blood + pleural) first, without delaying the dose', 'Drainage is still needed: antibiotics alone don’t clear pus'],
        hold: ['Allergy, rash; C. difficile diarrhea', 'Kidney dosing; drug levels'] },
      { id: 'o2', group: 'other', name: 'Oxygen', icon: 'drop', tag: 'Pneumothorax', dose: 'High-concentration O₂ (e.g., reservoir mask) per order for a pneumothorax being observed in hospital; weak evidence.',
        give: ['High FiO₂ washes nitrogen out of the blood: the pleural air (mostly nitrogen) is absorbed faster', 'Hypoxemia: titrate to target'],
        hold: ['<b>CO₂ retainers</b> (COPD, often the secondary pneumothorax): target 88–92%; drowsy or PaCO₂ rising: call'] },
      { id: 'anticoag', group: 'other', name: 'Anticoagulants: before a tap or tube', icon: 'clot', tag: 'Procedures', dose: 'Warfarin, DOACs, heparin, LMWH: hold and check labs <b>per protocol</b> before elective procedures.',
        give: ['Note the last dose time; INR, platelets', 'Restart when the team says, watching the drainage colour'],
        hold: ['Emergency (tension, massive hemothorax): do not delay the procedure'] }
    ]
  };

  /* ---------- 7) watch for ---------- */
  D.redflags = {
    items: [
      { icon: 'warn', label: 'Tension pneumothorax', when: 'Vent, trauma, after a line', sev: 'critical',
        signs: ['Sudden distress, SpO₂ ↓, BP ↓, JVD; absent sounds one side', 'Vent: peak + plateau ↑; trachea away (late)'],
        do: ['Call for help; needle decompression (provider), then chest tube', 'Has a tube? Check it is open: no clamp, kink or loop (a bubbling tube that goes quiet as they worsen)'] },
      { icon: 'blood', label: 'Massive output', when: 'Trauma, after surgery', sev: 'critical',
        signs: ['&gt; 1,500 mL at insertion; &gt; 200 mL/h for 2–4 h', 'HR ↑, BP ↓, Hgb ↓'],
        do: ['Surgeon now; blood products; keep the tube open'] },
      { icon: 'lungs', label: 'Re-expansion pulmonary edema', when: 'Big, fast drainage', sev: 'severe',
        signs: ['Cough, chest tightness, dyspnea, SpO₂ ↓ during or after drainage', 'Crackles, frothy sputum on the drained side'],
        do: ['Stop or clamp the drainage, O₂, sit up, call', 'Prevent: ≤ 1.5 L at a time'] },
      { icon: 'hand', label: 'Spreading subcutaneous emphysema', when: 'Air leak, blocked tube', sev: 'severe',
        signs: ['Crepitus moving to the neck, face, eyelids; voice change'],
        do: ['Mark the edge + time; check the tube is open and inside the chest', 'Neck or face swelling with breathing trouble: airway emergency'] },
      { icon: 'thermo', label: 'Fever, purulent drainage', when: 'Infection', sev: 'moderate',
        signs: ['Fever, cloudy or foul drainage, red site'],
        do: ['Cultures; report; imaging', 'Not clearing: tPA + DNase or surgery'] }
    ]
  };

  /* ---------- 8) mini case ---------- */
  D.case = {
    title: 'Mr. K, 66: the line, the lung, the leak',
    intro: 'Ventilated for pneumonia, stable on volume control. A <b>right subclavian central line</b> was placed 20 minutes ago.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'peak', label: 'Peak', unit: 'cmH₂O' }],
    ranges: { peak: { lo: 10, hi: 30, critLo: 5, critHi: 40 } },
    start: { hr: 96, sbp: 128, dbp: 74, spo2: 95, rr: 18, peak: 28 },
    steps: [
      { label: 'First look', cue: 'SpO₂ 95 → <b>88%</b>, peak pressure 28 → <b>38</b> with the plateau up too. The right chest moves less; breath sounds absent on the right. BP 118/70.',
        vitals: { spo2: 88, peak: 38, hr: 112, sbp: 118, dbp: 70 },
        options: [
          { text: 'More FiO₂, call now, urgent imaging', ok: true, why: 'New absent sounds on the side of a new line, with rising peak <b>and</b> plateau = pneumothorax. On positive pressure it can become tension: oxygen, call, image now.' },
          { text: 'Suction the tube and recheck in an hour', why: 'Suction is fine for a plug, but one-sided absent sounds after a subclavian line point to a pneumothorax. Don’t wait an hour.' },
          { text: 'Give a sedative bolus for dyssynchrony', why: 'Sedation hides the problem. Find the cause first.' },
          { text: 'Lower the PEEP to zero to drop the pressures', why: 'Worsens oxygenation and does not remove the air.' }
        ],
        after: { spo2: 91 } },
      { label: 'It worsens', cue: 'Before the film: BP <b>78/50</b>, HR 134, SpO₂ 82%, JVD, peak 44. The trachea is drifting left.',
        vitals: { sbp: 78, dbp: 50, hr: 134, spo2: 82, peak: 44 },
        options: [
          { text: 'Needle decompression, right chest, now', ok: true, why: 'Shock + absent sounds + shift = tension. Needle first: 4th–5th ICS just anterior to the midaxillary line (preferred in adults, ATLS 11th ed.) or 2nd ICS midclavicular line per local policy. Then a chest tube. Don’t wait for the X-ray.' },
          { text: 'Fluid bolus and norepinephrine, then wait for the chest X-ray to confirm', why: 'Fluids buy seconds; the air must come out. Tension is a clinical diagnosis.' },
          { text: 'Pull the central line back 2 cm', why: 'The line is not what is compressing the heart: the air is.' },
          { text: 'Increase the tidal volume to improve SpO₂', why: 'More pressure feeds the tension.' }
        ],
        after: { sbp: 108, dbp: 64, hr: 112, spo2: 92, peak: 30 } },
      { label: 'Set up', cue: 'A rush of air. The provider places a right chest tube (5th ICS, midaxillary). You set up the unit.',
        options: [
          { text: '2 cm water seal, −20 suction, unit below chest', ok: true, why: 'A standard three-chamber setup: 2 cm water seal, suction at the ordered level (usually −20), below the chest, no loops. Then an X-ray for tube position.' },
          { text: 'Water seal at 20 cm and the suction chamber at 2 cm', why: 'Swapped: the water seal is 2 cm; the suction control sets −20.' },
          { text: 'Unit on the bed next to his chest, easy to see', why: 'Above or level with the chest, fluid can run back in. Keep it below.' },
          { text: 'Clamp the tube until the X-ray confirms its position', why: 'A clamped tube with an air leak can re-create tension.' }
        ],
        after: { spo2: 94, hr: 104, sbp: 116, dbp: 68, peak: 27 } },
      { label: 'Bubbling', cue: 'Next morning: <b>continuous bubbling</b> in the water seal, more than yesterday. New crackling under the skin around the site; the tube mark is 3 cm further out. SpO₂ 94%.',
        options: [
          { text: 'Check site + connectors, then a brief clamp at the dressing', ok: true, why: 'Patient first, then the site and connectors. A clamp held for seconds right at the dressing stops the bubbling, so the leak is on the patient side. New crepitus at the site plus the tube mark moved out means a side hole is now outside the chest. Re-secure the tube without pushing it in, cover the site, and tell the provider (reposition or replace; X-ray). On the ventilator, never hold the clamp longer than seconds.' },
          { text: 'Clamp the tube until the leak heals', why: 'A clamped tube with an active leak → tension.' },
          { text: 'Turn the wall suction up until the water-seal bubbling settles down', why: 'The suction chamber sets the suction; more wall suction does not fix a leak.' },
          { text: 'Strip the tubing toward the unit', why: 'Routine stripping is not recommended and does not find a leak.' }
        ],
        after: { spo2: 95 } },
      { label: 'Tube out', cue: 'Day 4, extubated: no bubbling for 24 h, lung up on X-ray, little drainage. Removal is ordered.',
        options: [
          { text: 'Premedicate, breath hold, seal, X-ray', ok: true, why: 'Analgesia first; off the ventilator now, so out at end-expiration or during a Valsalva (breath hold, per policy) so air is not sucked in (on a ventilator: at end-inspiration); seal the site; X-ray and watch for dyspnea.' },
          { text: 'Pull it while he coughs, leave the site open to drain', why: 'An open site lets air in. Seal it at once.' },
          { text: 'Pull it; X-ray only if he complains', why: 'Check for a recurrent pneumothorax per policy; he may not feel a small one.' },
          { text: 'Clamp it for 24 h first without asking', why: 'Clamp trials are done only on order.' }
        ],
        after: { hr: 92, sbp: 124, dbp: 72, spo2: 96, peak: null } }
    ],
    summary: 'Pneumothorax on the vent: rising peak + plateau, absent sounds → call + image → tension (shock) = needle first, then a chest tube → 2 cm water seal, −20 suction, below the chest → continuous bubbling: patient first, then find the leak with brief clamps → remove with a breath hold, seal, X-ray.'
  };

  /* ---------- 9) test ---------- */
  D.lscredits = {
    title: 'Sound credits',
    intro: 'The recordings on this page are the ones on the <a href="lung-assessment.html">Lung assessment</a> page: theSimTech Clinical Audio Database (the source does not state how each clip was made). They are not synthesized. "Diminished" is the normal recording played 12 dB quieter. ICU Training is free, has no ads and is non-commercial: the recordings are used for non-commercial educational use only.',
    items: [{ clip: 'vesicular', name: 'Vesicular (normal)' }, { clip: 'diminished', name: 'Diminished (demo)' }, { clip: 'friction-rub', name: 'Pleural friction rub' }],
    onlyUsed: true
  };
  D.quiz = [
    { tag: 'Air leak', plan: [TP.mTubes, TP.pleural],
      q: 'A patient has a chest tube for a hemothorax and no pneumothorax. The nurse sees new continuous bubbling in the water seal chamber. What should the nurse do first?',
      options: ['Check the dressing and tubing connections', 'Document it as an expected finding', 'Add water to the suction control chamber', 'Clamp the tube near the chest until the provider arrives'], answer: 0,
      why: 'Continuous bubbling = air entering the system. Without a lung leak, look for it at the site and the connections first (brief clamping to localize only per policy). Prolonged clamping can cause tension; the suction chamber does not cause water-seal bubbling.' },
    { tag: 'Tidaling', plan: [TP.mTubes, TP.resp],
      q: 'Tidaling has stopped in the water seal chamber of a patient with a chest tube for a pneumothorax. Breath sounds are now equal on both sides and SpO₂ is 97% on room air; the tubing is free of kinks and loops. What does this mean?',
      options: ['The lung has re-expanded', 'The tubing is kinked and must be replaced', 'The suction is set too high and should be lowered', 'An air leak has developed in the drainage unit'], answer: 0,
      why: 'Tidaling stops when the lung re-expands and closes the space. With equal sounds, good SpO₂ and open tubing that is the reason. Without them, look for a kink, clot or dependent loop. An air leak causes bubbling, not loss of tidaling.' },
    { tag: 'Hemothorax', plan: [TP.pleural, TP.trauma, TP.emerg],
      q: 'After a chest tube is placed for a traumatic hemothorax, 1,600 mL of blood drains at once. HR is 128/min and BP 86/50 mmHg. What is the priority?',
      options: ['Notify the surgeon for possible thoracotomy', 'Clamp the chest tube to slow the bleeding', 'Milk the tubing every 15 minutes', 'Raise the drainage unit to the level of the bed'], answer: 0,
      why: 'More than 1,500 mL on insertion (or more than 200 mL/h for 2–4 h) means ongoing bleeding: thoracotomy (ATLS), with blood products. Clamping hides the bleeding and can compress the lung; the unit stays below the chest.' },
    { tag: 'Tube out', plan: [TP.mTubes, TP.emerg],
      q: 'A patient’s chest tube is accidentally pulled out during a turn. There are no signs of tension. What should the nurse do first?',
      options: ['Cover the site with a sterile occlusive dressing taped on 3 sides', 'Reinsert the tube and secure it with tape', 'Lay the patient flat and wait for the provider', 'Apply a dry gauze dressing and recheck in an hour'], answer: 0,
      why: 'Cover the hole at once so air cannot be sucked in, with an occlusive dressing taped on 3 sides (or a vented seal), per policy; then assess and notify. Never reinsert. Watch for tension: if it develops, lift the dressing.' },
    { tag: 'Empyema', plan: [TP.pleural, TP.ari, TP.mTubes],
      q: 'A patient with pneumonia still has a fever on day 5 of antibiotics. Thoracentesis yields cloudy fluid with pH 7.05 and glucose 38 mg/dL. What should the nurse anticipate?',
      options: ['Chest tube drainage', 'A loop diuretic for a transudate', 'A repeat thoracentesis in 1 week', 'Stopping antibiotics to repeat the cultures'], answer: 0,
      why: 'pH of 7.2 or less with low glucose = complicated parapneumonic effusion or empyema: it needs drainage (small-bore chest tube) plus antibiotics (BTS 2023). If it does not drain, intrapleural tPA + DNase or surgery. It is an exudate, not a transudate.' },
    { tag: 'Thoracentesis', plan: [TP.mTap, TP.emerg],
      q: 'During thoracentesis, after 1,300 mL has been removed, the patient develops a persistent cough and chest tightness. What should the nurse do?',
      options: ['Ask the provider to stop and assess the patient', 'Encourage deep breaths so the tap can finish', 'Give a cough suppressant and continue slowly', 'Lay the patient flat to ease the cough'], answer: 0,
      why: 'Cough and chest tightness are signs to stop (BTS 2023): they can come before re-expansion pulmonary edema. Usually no more than 1.5 L is removed at once. Assess SpO₂, breath sounds and vital signs.' },
    { tag: 'Tension', plan: [TP.pleural, TP.ventc, TP.emerg],
      q: 'Minutes after a subclavian line is placed, a ventilated patient has rising peak and plateau pressures, absent breath sounds on the right, BP 76/48 mmHg and distended neck veins. What should the nurse anticipate first?',
      options: ['Needle decompression', 'A chest X-ray to confirm before treatment', 'More sedation and analgesia', 'Bronchoscopy to remove a mucus plug'], answer: 0,
      why: 'Tension pneumothorax is a clinical diagnosis: decompress first (4th–5th ICS just anterior to the midaxillary line in adults, ATLS 11th ed., or 2nd ICS midclavicular line per local policy), then a chest tube. Waiting for an X-ray can be fatal.' },
    { tag: 'Listen', plan: [TP.pleural, TP.resp], fig: '<button type="button" class="ls-qplay" data-clip="friction-rub"></button>', figCap: 'Heard at the right lower chest on day 1. Play it, then answer.',
      q: 'A patient with pleuritic chest pain has this sound on day 1. On day 3 the sound is gone, the pain is less, and the right base is dull with diminished breath sounds. What is the most likely explanation?',
      options: ['Fluid now separates the pleural layers', 'The pleural inflammation has fully resolved', 'Secretions have cleared from the bronchi', 'A pneumothorax has developed on that side'], answer: 0,
      why: 'This is a pleural friction rub: inflamed layers grating. Fluid between them stops the rub, and dullness with diminished sounds at the base means an effusion, not recovery. A pneumothorax would be hyperresonant.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42. doi:10.1136/thorax-2022-219784',
      'Asciak R, Bedawi EO, Bhatnagar R, et al. British Thoracic Society Clinical Statement on pleural procedures. Thorax. 2023;78(Suppl 3):s43-s68. doi:10.1136/thorax-2022-219371',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago, IL: American College of Surgeons; 2025.',
      'Light RW, Macgregor MI, Luchsinger PC, Ball WC Jr. Pleural effusions: the diagnostic separation of transudates and exudates. Ann Intern Med. 1972;77(4):507-513. doi:10.7326/0003-4819-77-4-507',
      'Rahman NM, Maskell NA, West A, et al. Intrapleural use of tissue plasminogen activator and DNase in pleural infection. N Engl J Med. 2011;365(6):518-526. doi:10.1056/NEJMoa1012740',
      'O\'Driscoll BR, Howard LS, Earis J, Mak V. BTS guideline for oxygen use in adults in healthcare and emergency settings. Thorax. 2017;72(suppl 1):ii1-ii90. doi:10.1136/thoraxjnl-2016-209729',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Pneumothorax ladder (conservative care, aspiration, ambulatory device, small-bore drain), pleural infection (pH ≤ 7.2 → drain; 7.2–7.4 with LDH > 900 IU/L or glucose ≤ 72 mg/dL favours a drain; intrapleural tPA + DNase) and image-guided aspiration: BTS 2023 guideline. Aspiration volume (≤ 1.5 L), stop signs and re-expansion pulmonary edema: BTS 2023 clinical statement; the advice that a routine X-ray is not always needed after an uncomplicated aspiration was found only in a secondary summary of that statement and is taught as "per policy". Needle-decompression site: ATLS 11th ed. (same wording as the Obstructive shock lesson); massive hemothorax thresholds (> 1,500 mL; > 200 mL/h for 2–4 h): as summarised from ATLS by Merck/MSD Manual and AAST; the ATLS 11th ed. text itself was not reviewed (sources give 2, 3 or 2–4 h). Light’s criteria: Light 1972 (the original absolute cut-off was pleural LDH > 200 IU; the "two-thirds of the upper limit of normal" form is the one used today). tPA + DNase doses: MIST2 (Rahman 2011; given as separate instillations, each clamped 1 h; concurrent instillation per local protocol). High-flow O₂ for observed pneumothorax: BTS oxygen guideline 2017; weak evidence, not addressed in BTS 2023 pleural. Chest tube care, clamping, stripping and removal: AACN Procedure Manual and local policy. Doses are typical adult teaching values: verify against current product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and the drainage system manufacturer\'s instructions.'
  };

  window.SHOCK_DATA = D;
})();
