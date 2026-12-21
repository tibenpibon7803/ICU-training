/*
 * Chronic conditions (e.g., COPD, asthma, bronchitis, emphysema) — STANDARD-format lesson (Respiratory 6). Page data for
 * ShockUI + CardioUI + PulmUI + LessonUI + LungSoundsUI (formats: notes at the top of assets/shock/shock.js (bedside, steps,
 * quiz, exam), assets/cardio/cardio.js (meds, spot), assets/pulm/pulm.js ("part 6": airways, peakflow), assets/lesson/lesson.js
 * (points, redflags, case) and assets/pulm/lung-sounds.js (lscredits; quiz play button)).
 * Clinical source of truth: GOLD 2026 report (2027 edition published Nov 2026, not yet reviewed here) (spirometry: post-
 * bronchodilator FEV₁/FVC < 0.70; ABE assessment; exacerbations: SABA ± SAMA, prednisone 40 mg × 5 days, antibiotics for 3
 * cardinal symptoms, or 2 if purulence is one, or ventilation (5–7 days; 5 often enough), NIV first for pH ≤ 7.35 with PaCO₂ ≥ 45, methylxanthines
 * not recommended; roflumilast, chronic azithromycin; alpha-1 antitrypsin screening once; vaccines; pulmonary rehab), GINA 2026
 * report (published May 5, 2026: acute asthma severity (talks in words, PEF ≤ 50%, drowsy / confused / silent chest =
 * life-threatening), O₂ if SpO₂ < 92%, not above 95% (GINA 2026 revised the targets; older wording 93–95%), SABA + ipratropium for severe exacerbations, prednisolone 40–50 mg
 * 5–7 days, IV magnesium 2 g over 20 min for severe attacks not responding; LABA never without ICS; ICS-formoterol reliever),
 * NAEPP 2020 focused update (Cloutier: SMART with ICS-formoterol), ERS/ATS 2017 NIV (Rochwerg), BTS 2017 oxygen (O'Driscoll:
 * 88–92% for those at risk of hypercapnia; nebs driven by compressed air with O₂ by cannula, or O₂-driven ≤ ~6 min) and the AACN Core Curriculum (Hartjes 2023).
 * Not verified in the primary text in this session (goldcopd.org and ginasthma.org could not be reached): the GOLD 2026 and
 * GINA 2026 numbers above were checked against the ARF lesson (same GOLD values), journal / secondary summaries and long-
 * standing guideline wording; GINA 2026 changed parts of acute asthma care and the full report was not reviewed.
 * Theophylline target range differs by lab (5–15 mcg/mL in current practice; older texts 10–20): taught as "narrow, check the level".
 * Overlap is linked, not repeated: ABG lab, O₂ ladder, BiPAP lab, CO₂ narcosis, intubation → acute-respiratory-failure.html;
 * wheeze / silent chest / diminished sounds → lung-assessment.html; tension pneumothorax → ../shock/obstructive.html#ptx.
 * Status asthmaticus (Respiratory 11: heliox, ventilating asthma) and Mechanical ventilation complications (Respiratory 7:
 * auto-PEEP) are not live yet: named, not linked (no "coming soon" link pattern on lesson pages).
 * The recordings are the Lung assessment ones (assets/audio/lung-sounds/vesicular.mp3, wheeze-asthma.mp3 (theSimTech), rhonchi.mp3
 * (SPRSound, child, CC BY 4.0); the "diminished" demo = the normal recording 12 dB quieter) with credit lines built from clips.json.
 * Number checks (pH = 6.1 + log(HCO₃⁻ / 0.03·PaCO₂)): 58/32 → 7.37 (shown 7.36); 38/24 → 7.42; 30/22 → 7.49; 42/24 → 7.38;
 * 58/26 → 7.27; 58/31 → 7.35 (case step 4); 62/31 → 7.32; 68/31 → 7.28; 56/33 → 7.39 (≈). Case MAP: 152/86 → 108; 146/82 → 103; 138/78 → 98; 130/74 → 93.
 * Spirometry: normal 3.2/4.0 = 0.80; bronchitis 1.6/3.4 = 0.47 → 1.75/3.5 = 0.50; emphysema 1.3/3.6 = 0.36 → 1.4/3.7 = 0.38;
 * asthma attack 1.7/3.6 = 0.47 → 3.0/3.9 = 0.77. Teaching values; fictional patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '6. Chronic conditions' }],
    end: 'Done with COPD and asthma?',
    next: { pre: 'Next', label: 'Respiratory list', href: '../../index.html#respiratory' },
    endLinks: [
      { label: 'Related: Acute respiratory failure (ABG lab, oxygen ladder, BiPAP lab, CO₂ narcosis)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: Status asthmaticus (the tiring patient, ICU ladder, ventilating asthma)', href: 'status-asthmaticus.html', icon: 'lungs' },
      { label: 'Related: Pneumonia (the infection behind many flares)', href: 'acute-respiratory-infection.html', icon: 'lungs' },
      { label: 'Related: Mechanical ventilation complications (auto-PEEP and breath stacking on the vent)', href: 'mechanical-ventilation-complications.html', icon: 'lungs' },
      { label: 'Related: Obstructive shock (tension pneumothorax)', href: '../shock/obstructive.html#ptx', icon: 'lungs' },
      { label: 'Skill: Lung assessment (wheeze, diminished sounds, silent chest)', href: 'lung-assessment.html#ls-wheeze', icon: 'steth' },
      { label: 'Related: Pulmonary hypertension (cor pulmonale, WHO group 3)', href: 'pulmonary-hypertension.html', icon: 'lungs' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Chronic Respiratory Conditions: COPD and Asthma',
    lead: 'Narrow airways, trapped air. Know which airway you are treating, keep a CO₂ retainer at 88–92%, open the airways fast, and spot the asthma patient who is tiring before the PaCO₂ does.',
    eyebrow: 'CCRN test plan · Respiratory 6',
    format: { type: 'standard', min: 25 },
    hero: ['#0b2545', '#0f4c5c', '#1c7ed6'],
    chips: ['FEV₁/FVC < 0.70', 'COPD: SpO₂ 88–92%', 'pH ≤ 7.35 + PaCO₂ ≥ 45 = BiPAP', 'Prednisone 40 mg × 5 days', 'Normal PaCO₂ in asthma = danger', 'Silent chest = arrest coming'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: four airways', sub: 'Pick an airway. Watch the breath out, give albuterol, play the sound, read the gas.', components: ['airways'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Pick a patient. Tap the numbered chips to assess.', components: ['bedside'],
        links: [{ label: 'Wheeze and silent chest (Lung assessment)', href: 'lung-assessment.html#ls-wheeze', ghost: true }] },
      { id: 'copd', nav: 'COPD flare', title: 'COPD flare: what set it off, how to fix it', sub: 'Tap a chip for the short version, then step through the care.', components: ['points@copdwhy', 'steps@copdfix'],
        links: [{ label: 'Oxygen ladder + BiPAP lab (Acute respiratory failure)', href: 'acute-respiratory-failure.html#fix', ghost: true }, { label: 'ABG lab', href: 'acute-respiratory-failure.html#abg', ghost: true }] },
      { id: 'asthma', nav: 'Asthma attack', title: 'Asthma attack: how bad, what first?', sub: 'Slide the peak flow. Then tap a late sign: it overrides any number.', components: ['peakflow', 'steps@asthmafix', 'points@asthmapts'] },
      { id: 'drugs', nav: 'Drugs', title: 'Inhalers and drugs', sub: 'Flip the cards, play "Which one is the rescue?", then teach the spacer.', components: ['meds', 'spot@rescue', 'points@mdi'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags from the lungs, the heart and the drugs. Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: COPD flare, ED to unit', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz', 'lscredits'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    chr: 'Chronic conditions (e.g., COPD, asthma, bronchitis, emphysema)',
    arf: 'Acute respiratory failure',
    status: 'Status asthmaticus',
    pleural: 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)',
    ventc: 'Mechanical ventilation complications',
    pht: 'Pulmonary hypertension',
    mO2: 'oxygen therapy delivery devices',
    mNippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    mVent: 'mechanical ventilation',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    lytes: 'Manage patient fluid and electrolyte balance',
    resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    learn: 'Facilitation of Learning'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['6. ' + TP.chr, '4. ' + TP.arf, '11. ' + TP.status, '8. ' + TP.pleural, '10. ' + TP.pht] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mO2, TP.mNippv, TP.mVent, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.resp, TP.emerg, TP.lytes] },
      { label: 'Professional Caring & Ethical Practice', icon: 'user', items: ['E. ' + TP.learn] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. In the second group the first three are Respiratory actions and medications is General; the three nursing actions are General. Respiratory is 12% of the exam.'
  };

  /* ---------- 1) key picture: four airways (pulm.js part 6) ---------- */
  D.lsAudio = { base: '../../assets/audio/lung-sounds/' };
  D.airways = {
    types: [
      { id: 'normal', label: 'Normal', sub: 'for comparison', sev: 'normal',
        what: 'Wide airway, thin wall, elastic air sacs that spring back and push the air out.',
        pic: { wall: 0, mucus: 0, spasm: 0, red: 0, alv: 'normal', chest: 'normal' },
        spiro: { fvc: 4.0, fev1: 3.2 },
        sound: { clip: 'vesicular', label: 'Vesicular', text: 'soft, low; the breath in is longer than the breath out.' },
        abg: { ph: 7.40, paco2: 40, hco3: 24, pao2: 95, sev: 'normal', text: 'Normal gas. Most of the breath (≈ 80%) leaves in the first second.' } },
      { id: 'bronch', label: 'Chronic bronchitis', sub: 'COPD: airway', sev: 'moderate',
        what: '<b>Inflamed, thick, mucus-filled</b> bronchi. Productive cough ≥ 3 months a year for 2 years in a row.',
        nick: 'Old label "blue bloater" (cyanosis, edema from cor pulmonale): a simplified, historic picture. Most patients have both bronchitis and emphysema.',
        pic: { wall: 0.8, mucus: 0.8, spasm: 0.2, red: 0.6, alv: 'normal', trap: 1, chest: 'normal' },
        spiro: { fvc: 3.4, fev1: 1.6 }, post: { fvc: 3.5, fev1: 1.75 },
        postText: 'Barely changes: COPD is <b>not fully reversible</b>. Still below 0.70 after the bronchodilator = COPD.',
        sound: { clip: 'rhonchi', label: 'Rhonchi', text: 'low-pitched, coarse sounds from mucus in the big airways; may clear with a cough.' },
        abg: { ph: 7.36, paco2: 58, hco3: 32, pao2: 58, sev: 'moderate', text: '<b>Chronic compensated respiratory acidosis</b>: high PaCO₂, kidneys keep HCO₃⁻ high, pH near normal. A <b>CO₂ retainer</b>: SpO₂ target 88–92%.' },
        points: ['Hypoxemia → polycythemia, pulmonary hypertension, <b>cor pulmonale</b>', 'Frequent infections trigger flares'] },
      { id: 'emph', label: 'Emphysema', sub: 'COPD: air sacs', sev: 'severe',
        what: '<b>Destroyed alveolar walls</b>: big floppy sacs, lost elastic recoil, small airways collapse on the way out and <b>trap air</b>.',
        nick: 'Old label "pink puffer" (thin, pursed-lip breathing, near-normal gas until late): historic and simplified.',
        pic: { wall: 0.15, mucus: 0, spasm: 0, red: 0.1, alv: 'destroyed', chest: 'barrel', label: 'Collapses on the way out' },
        spiro: { fvc: 3.6, fev1: 1.3 }, post: { fvc: 3.7, fev1: 1.4 },
        postText: 'Hardly moves: lost recoil cannot be opened with a drug.',
        sound: { clip: 'diminished', label: 'Diminished', text: 'quiet breath sounds with a long breath out; hyperresonant to percussion.' },
        abg: { ph: 7.42, paco2: 38, hco3: 24, pao2: 70, sev: 'mild', text: 'Often near normal until late: works hard (RR ↑, pursed lips) to keep the PaCO₂ down.' },
        points: ['<b>Barrel chest</b>, flat diaphragms, thin, tripod position', 'Bullae can rupture: <b>pneumothorax</b>', 'Young, lower-lobe emphysema: think <b>alpha-1 antitrypsin</b>'] },
      { id: 'asthma', label: 'Asthma attack', sub: 'reversible', sev: 'critical',
        what: '<b>Bronchospasm + inflammation + mucus plugs</b>. Between attacks the airway can be normal: obstruction is <b>reversible</b>.',
        pic: { wall: 0.5, mucus: 0.5, spasm: 1, red: 0.8, alv: 'normal', trap: 1, chest: 'barrel', chestCap: ['Hyperinflated', 'in the attack'] },
        postPic: { spasm: 0.1, red: 0.5 },
        spiro: { fvc: 3.6, fev1: 1.7 }, post: { fvc: 3.9, fev1: 3.0 },
        postText: 'Opens up: <b>reversible</b> obstruction is the hallmark of asthma. The inflammation still needs a steroid.',
        sound: { clip: 'wheeze-asthma', label: 'Wheeze', text: 'high-pitched whistle, mostly on the breath out. Getting <b>quieter</b> without improving = silent chest.' },
        abgs: [
          { id: 'early', label: 'Early', ph: 7.49, paco2: 30, hco3: 22, pao2: 72, sev: 'moderate', text: '<b>Respiratory alkalosis</b>: breathing fast blows CO₂ off. Expected early in an attack.' },
          { id: 'tiring', label: 'Tiring', ph: 7.38, paco2: 42, hco3: 24, pao2: 64, sev: 'critical', text: '"Normal" PaCO₂ in a wheezing, breathless patient = <b>tiring</b>. Danger sign: call the provider, prepare for ICU.' },
          { id: 'failing', label: 'Failing', ph: 7.27, paco2: 58, hco3: 26, pao2: 55, sev: 'critical', text: '<b>Acute respiratory acidosis</b>: ventilatory failure. Drowsy, silent chest: intubation is near.' }
        ] }
    ],
    note: 'Teaching picture, not to scale. Spirometry numbers are examples; COPD is diagnosed with post-bronchodilator FEV₁/FVC &lt; 0.70 (GOLD). "Blue bloater" and "pink puffer" are old, simplified labels you may still see.'
  };

  /* ---------- 2) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'Step-down · Bed 3',
    teaching: 'Look before you listen: <b>speech</b> (sentences, phrases, words), <b>position</b> (tripod), <b>accessory muscles</b>, <b>mental status</b>. A quiet chest in a breathless patient is not good news.',
    extras: ['temp', { key: 'paco2', label: 'PaCO₂', unit: 'mmHg' }],
    ranges: { spo2: { lo: 88, critLo: 85 }, paco2: { lo: 35, hi: 45, critLo: 25, critHi: 55 }, temp: { lo: 36, hi: 38, critLo: 35, critHi: 39.5 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'exam', label: 'Exam' }, { key: 'labs', label: 'ABG + labs' }, { key: 'plan', label: 'Verdict' }],
    stages: [
      { id: 'copd', label: 'COPD flare', short: 'COPD flare', sub: 'home O₂ 2 L', sev: 'severe', tag: 'AECOPD',
        vitals: { hr: 108, sbp: 148, dbp: 84, spo2: 86, rr: 28, temp: 37.8, pleth: 0.8, rhythm: 'sinus', st: 0, lead: 'II', paco2: 62 },
        patient: { pallor: 0.1, mottle: 0, sweat: 0.3, cyan: 0.35, mental: 0, neck: 0.1, conc: 0.3, edema: 0.1, crackles: 0.1, rr: 28, trachea: 0, airway: 'nc' },
        info: { story: 'Age 71, he uses 2 L O₂ at home; 3 days of more breathlessness and thicker green sputum after a cold', exam: 'Tripod, pursed lips, neck muscles working; wheeze, quiet bases; speaks in phrases', labs: 'ABG 7.32 / 62 / 31 (acute-on-chronic); K 3.6; WBC 12.1', plan: 'AECOPD with acute-on-chronic hypercapnia: controlled O₂ 88–92%, nebs, prednisone, antibiotics; BiPAP if pH ≤ 7.35 persists' } },
      { id: 'asthma', label: 'Asthma: tiring', short: 'Asthma', sub: 'PaCO₂ 46', sev: 'critical', tag: 'Danger',
        vitals: { hr: 132, sbp: 126, dbp: 74, spo2: 89, rr: 14, temp: 37.0, pleth: 0.5, rhythm: 'sinus', st: 0, lead: 'II', paco2: 46 },
        patient: { pallor: 0.2, mottle: 0, sweat: 0.6, cyan: 0.3, mental: 2, neck: 0, conc: 0.4, edema: 0, crackles: 0, rr: 14, trachea: 0, airway: 'mask' },
        info: { story: 'Age 24, she had 2 hours of continuous nebs in the ED; RR was 36, now 14 and shallow', exam: 'One word at a time, then stops; drowsy; chest almost silent; pulsus paradoxus 22 mmHg', labs: 'ABG 7.30 / 46 / 22; PEF unable', plan: 'Life-threatening asthma: call for help now, transfer to ICU now, prepare to intubate (Status asthmaticus)' } },
      { id: 'cp', label: 'COPD + cor pulmonale', short: 'Cor pulmonale', sub: 'swollen legs', sev: 'moderate', tag: 'Right HF',
        vitals: { hr: 96, sbp: 132, dbp: 78, spo2: 87, rr: 24, temp: 36.8, pleth: 0.8, rhythm: 'sinus', st: 0, lead: 'II', paco2: 56 },
        patient: { pallor: 0, mottle: 0, sweat: 0.1, cyan: 0.45, mental: 0, neck: 0.8, conc: 0.4, edema: 0.8, crackles: 0, rr: 24, trachea: 0, airway: 'nc' },
        info: { story: 'Age 66, they have severe COPD and skipped home O₂ for weeks ("the tubing bothers me")', exam: 'JVD, 3+ leg edema, enlarged liver; barrel chest; diminished breath sounds, no crackles', labs: 'Hct 56% (polycythemia); BNP mildly ↑; echo: big RV, PA pressure ↑', plan: 'Cor pulmonale: O₂ to 88–92% (relaxes pulmonary vessels), cautious diuretic, long-term O₂ ≥ 15 h/day' } }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['Anxious, restless = hypoxemia early', 'Drowsy, confused = CO₂ rising or exhaustion: late sign', 'Morning headache, sleepy on O₂ = CO₂ retention'],
        now: ['Alert, anxious', 'Drowsy, eyes closing between words', 'Alert'] },
      { id: 'speech', x: 300, y: 64, ax: 206, ay: 152, icon: 'mic', title: 'Speech + lips', short: 'Speech',
        look: ['Sentences → phrases → words → none', 'Pursed-lip breathing: back-pressure keeps small airways open on the way out', 'Central cyanosis (lips, tongue): late'],
        now: ['Phrases; pursed lips', 'Single words; blue lips', 'Sentences; dusky lips'] },
      { id: 'neck', x: 96, y: 150, ax: 198, ay: 160, icon: 'neck', title: 'Neck: muscles + veins', short: 'Neck',
        look: ['Accessory muscles (sternocleidomastoid), retractions above the clavicles', 'JVD: right heart strain (cor pulmonale) or high intrathoracic pressure'],
        now: ['Neck muscles working hard', 'Retractions; exhausted', 'JVD to the jaw at 45°'] },
      { id: 'chest', x: 400, y: 120, ax: 286, ay: 200, icon: 'lungs', title: 'Chest + breath sounds', short: 'Chest',
        look: ['Barrel chest, tripod position, long breath out', 'Wheeze; diminished sounds; hyperresonance', 'Silent chest in asthma: almost no air moving'],
        now: ['Barrel chest; tripod; wheeze, quiet bases', 'Almost silent chest', 'Barrel chest; diminished, no crackles'] },
      { id: 'hands', x: 560, y: 210, ax: 382, ay: 208, icon: 'hand', title: 'Hands + legs', short: 'Hands, legs',
        look: ['Clubbing is NOT a COPD sign: look for lung cancer, bronchiectasis, fibrosis', 'Leg edema, big liver = right heart failure (cor pulmonale)', 'Tremor: albuterol'],
        now: ['Fine tremor after nebs; no edema', 'Sweaty, cold hands', '3+ pitting edema both legs; no clubbing'] },
      { id: 'pulsus', x: 500, y: 52, icon: 'pulse', title: 'Pulsus paradoxus', short: 'Pulsus',
        look: ['SBP falls > 10 mmHg on inspiration (art-line wave or cuff)', 'Wide swings = severe asthma; it can fade when the patient is too tired to make big pressure swings'],
        now: ['8 mmHg', '22 mmHg', '6 mmHg'] },
      { id: 'gas', x: 580, y: 52, icon: 'flask', title: 'SpO₂ + ABG', short: 'ABG',
        look: ['COPD retainer: SpO₂ 88–92%; ABG 30–60 min after any O₂ change', 'Asthma: low PaCO₂ early; normal or rising PaCO₂ = tiring', 'Compare with the patient\'s baseline HCO₃⁻'],
        now: ['86% on 2 L; 7.32 / 62 / 31', '89% on mask; 7.30 / 46 / 22', '87% on 2 L; 7.39 / 56 / 33'] }
    ]
  };

  /* ---------- 3) COPD flare ---------- */
  D.copdwhy = { items: [
    { icon: 'virus', sev: 'severe', label: 'Triggers', text: '<b>Viral or bacterial infection</b> (most), air pollution, smoke, stopping inhalers or O₂, poor inhaler technique. Rule out the mimics: PE, HF, pneumothorax, pneumonia.' },
    { icon: 'list', sev: 'info', label: 'GOLD A · B · E', text: 'Groups by symptoms and flares. <b>E</b> = ≥ 2 moderate flares or ≥ 1 hospital stay a year: start <b>LAMA + LABA</b>, add ICS if eosinophils ≥ 300. Still flaring on triple therapy with high eosinophils: a <b>biologic</b> (dupilumab, mepolizumab) is an option. The admission itself moves the patient to E.' },
    { icon: 'heart', sev: 'moderate', label: 'Cor pulmonale', text: 'Chronic hypoxemia squeezes the lung arteries → pulmonary hypertension → <b>right heart failure</b> (JVD, edema, big liver). Best treatment: <b>oxygen</b> ≥ 15 h/day when resting PaO₂ ≤ 55 or SpO₂ ≤ 88%.' },
    { icon: 'cell', sev: 'mild', label: 'Alpha-1 antitrypsin', text: 'Inherited lack of the enzyme shield: <b>early</b> (&lt; 45), <b>lower-lobe</b> emphysema, sometimes liver disease. Screen every COPD patient once; IV augmentation therapy for some.' }
  ] };
  D.copdfix = { steps: [
    { icon: 'lungs', title: 'A: open the Airways', bullets: ['<b>SABA ± SAMA</b>: albuterol + ipratropium by neb or MDI with spacer', 'Keep long-acting inhalers going (or restart before discharge)', 'CO₂ retainer: drive nebs with <b>compressed air</b>, O₂ by cannula alongside to keep 88–92% (O₂-driven neb max ~6 min) (BTS 2017)', 'IV aminophylline / theophylline: <b>not</b> recommended (side effects)'] },
    { icon: 'drop', title: 'B: controlled oxygen', bullets: ['Venturi or low-flow cannula to <b>SpO₂ 88–92%</b>', 'ABG within 30–60 min of starting or changing O₂', 'Too much O₂ → CO₂ narcosis: <a href="acute-respiratory-failure.html#inside">see why</a>'],
      warn: 'Never withhold O₂ from a hypoxemic COPD patient: titrate it.' },
    { icon: 'vent', title: 'BiPAP for acidosis', bullets: ['<b>pH ≤ 7.35 with PaCO₂ ≥ 45</b> despite treatment = NIV first (best-proven indication)', 'Recheck ABG in 1–2 h; worse, vomiting or can\'t protect airway → intubate', 'Settings and troubleshooting: <a href="acute-respiratory-failure.html#fix">BiPAP lab</a>'] },
    { icon: 'syringe', title: 'C: corticosteroids', bullets: ['<b>Prednisone 40 mg</b> daily × <b>5 days</b> (oral works as well as IV)', 'Glucose checks; watch K⁺, mood, sleep'] },
    { icon: 'bug', title: 'Antibiotics when…', bullets: ['More <b>dyspnea + sputum volume + purulence</b>, or 2 of these if purulence is one', 'Or needs NIV or a ventilator', 'Usually <b>5–7 days</b> (5 often enough) (e.g., amoxicillin-clavulanate, doxycycline, per local guide)'] },
    { icon: 'home', title: 'Before they go home', bullets: ['<b>Stop smoking</b>: the one thing that slows COPD; offer nicotine replacement in hospital', 'Inhaler technique (teach-back), <b>pulmonary rehab</b>, vaccines (flu, COVID-19, pneumococcal, RSV, Tdap, zoster)', 'DVT prophylaxis while admitted; early mobility; follow-up visit soon after discharge'] }
  ] };

  /* ---------- 4) asthma ---------- */
  D.peakflow = {
    best: 480, start: 60, min: 10,
    intro: 'Peak expiratory flow (PEF) as % of the patient\'s best (or predicted). Best effort of 3 blows, standing or sitting up.',
    zones: [
      { min: 80, label: 'Green', short: 'Green ≥ 80%', sub: '≥ 80%', sev: 'normal', signs: ['Talks in sentences', 'No night waking, normal activity'], do: ['Usual controller', 'Know the triggers'] },
      { min: 50, label: 'Yellow: mild–moderate', short: 'Yellow', sub: '50–79%', sev: 'moderate', signs: ['Talks in phrases, prefers sitting', 'RR ↑, HR 100–120, SpO₂ 90–95%', 'PaCO₂ <b>low</b> (blowing it off)'], do: ['SABA by MDI + spacer, repeat as ordered', 'Oral steroid; reassess PEF in 1 h', 'O₂ only if SpO₂ &lt; 92%; not above 95%'] },
      { min: 10, label: 'Red: severe', short: 'Red < 50%', sub: '< 50%', sev: 'severe', signs: ['Talks in <b>words</b>, hunched forward, agitated', 'RR &gt; 30, HR &gt; 120, accessory muscles, SpO₂ &lt; 90%', 'Pulsus paradoxus', 'GINA severe: PEF ≤ 50% of best or predicted'], do: ['SABA + <b>ipratropium</b>, repeated or continuous', 'Systemic steroid now; O₂ if SpO₂ &lt; 92%, not above 95%', 'Not improving: IV <b>magnesium</b> 2 g; call the provider / ICU'] }
    ],
    danger: { label: 'Any late sign? Tap it', title: 'Life-threatening: impending arrest',
      items: [{ id: 'silent', label: 'Silent chest' }, { id: 'drowsy', label: 'Drowsy or confused' }, { id: 'co2', label: 'PaCO₂ normal or rising' }, { id: 'speak', label: 'Can\'t speak' }, { id: 'brady', label: 'Slowing RR or HR' }],
      text: 'One late sign trumps any peak flow: the patient is <b>tiring</b>. Do not wait for a number.',
      do: ['Stay, call for help (rapid response / ICU)', 'Continuous SABA + ipratropium, IV steroid, IV magnesium', 'Prepare for intubation; no sedatives outside a planned intubation'] },
    note: 'Zones: home asthma action plan (NAEPP). Severity signs: GINA. A peak flow is often impossible in a severe attack: do not delay treatment to get one.'
  };
  D.asthmafix = { steps: [
    { icon: 'drop', title: 'Sit up, oxygen, monitor', bullets: ['Upright; give O₂ if <b>SpO₂ &lt; 92%</b>, not above <b>95%</b> (higher is not better)', 'Continuous SpO₂ + cardiac monitor; watch speech, RR, mental status'] },
    { icon: 'lungs', title: 'SABA early and often', bullets: ['<b>Albuterol</b> every 20 min for the first hour (neb or 4–10 puffs MDI + spacer), continuous neb if severe', '<b>+ Ipratropium</b> in severe attacks'] },
    { icon: 'syringe', title: 'Systemic steroid within 1 h', bullets: ['<b>Prednisone/prednisolone 40–50 mg</b> PO (IV methylprednisolone if can\'t swallow), usually 5–7 days', 'Steroids take hours: the SABA buys the time'] },
    { icon: 'bolt', title: 'Not improving? Magnesium', bullets: ['<b>Magnesium sulfate 2 g IV over 20 min</b> for a severe attack not responding', 'Watch BP, reflexes, RR; flushing is common'] },
    { icon: 'warn', title: 'Reassess at 1 h: who is tiring?', bullets: ['Normal or rising PaCO₂, drowsy, silent chest = <b>ICU, prepare to intubate</b> (Status asthmaticus, Respiratory 11)', 'No sedatives; no routine antibiotics or chest X-ray unless pneumonia or pneumothorax is suspected'] }
  ] };
  D.asthmapts = { items: [
    { icon: 'flame', sev: 'moderate', label: 'Triggers', text: 'Viral colds, allergens, smoke, cold air, exercise, stopping the controller, NSAIDs or aspirin in some patients.' },
    { icon: 'pill', sev: 'severe', label: 'Aspirin / NSAID asthma', text: '<b>AERD</b>: asthma + nasal polyps + attacks after aspirin or NSAIDs. Flag the allergy; use acetaminophen.' },
    { icon: 'heart', sev: 'severe', label: 'No nonselective β-blocker', text: 'Propranolol, nadolol, timolol eye drops can trigger severe bronchospasm. Cardioselective (metoprolol) only if needed, with monitoring.' },
    { icon: 'brain', sev: 'critical', label: 'No sedatives', text: 'Anxiety in asthma is air hunger. Sedation removes the drive that keeps the patient alive.' },
    { icon: 'warn', sev: 'critical', label: 'Or is it anaphylaxis?', text: 'Wheeze + hives, swelling or low BP after an exposure (food, drug, sting): think <b>anaphylaxis</b>. <b>IM epinephrine first</b>, then the asthma drugs.' }
  ] };

  /* ---------- 5) drugs ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / report', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'rescue', label: 'Rescue' }, { id: 'daily', label: 'Daily' }, { id: 'sys', label: 'IV · PO' }, { id: 'copd', label: 'COPD add-ons' }],
    start: 'rescue',
    items: [
      { id: 'alb', group: 'rescue', name: 'Albuterol', icon: 'lungs', tag: 'SABA: the rescue', dose: '2.5–5 mg neb or 4–10 puffs MDI + spacer, every 20 min × 3 in an attack; continuous neb if severe',
        give: ['Quick relief in minutes, lasts 4–6 h', 'Check HR, SpO₂, breath sounds before and after; K⁺ with repeated doses'],
        hold: ['<b>Tachycardia</b>, new arrhythmia, chest pain: report', '<b>Hypokalemia</b> (shifts K⁺ into cells); tremor, anxiety are expected', 'Paradoxical bronchospasm (rare)'] },
      { id: 'ipra', group: 'rescue', name: 'Ipratropium', icon: 'lungs', tag: 'SAMA', dose: '0.5 mg neb (often mixed with albuterol) every 20 min × 3 in severe asthma; every 4–6 h in COPD flares',
        give: ['Adds bronchodilation to albuterol: COPD flares, severe asthma', 'Fit the mask well'],
        hold: ['Mist in the eyes can worsen <b>narrow-angle glaucoma</b>', 'Urinary retention (BPH), dry mouth'] },
      { id: 'lama', group: 'daily', name: 'LAMA / LABA', icon: 'pill', tag: 'maintenance', dose: 'Tiotropium, umeclidinium (LAMA); salmeterol, formoterol, vilanterol (LABA); once or twice daily',
        give: ['COPD backbone: keep them going in hospital or restart before discharge', 'Same time every day'],
        hold: ['<b>Not for rescue</b> (salmeterol is slow to act)', 'Asthma: a <b>LABA never without an ICS</b> (deaths with LABA alone)'] },
      { id: 'ics', group: 'daily', name: 'Inhaled steroid (ICS)', icon: 'pill', tag: 'controller', dose: 'Fluticasone, budesonide, beclomethasone; daily. Budesonide-formoterol can be the reliever too (GINA, NAEPP 2020)',
        give: ['Asthma controller (the anti-inflammatory); COPD with eosinophils ≥ 300 or frequent flares', '<b>Rinse, gargle and spit</b> after each dose'],
        hold: ['Thrush, hoarse voice: check technique and rinsing', 'Not a rescue alone (works over days)', 'COPD: pneumonia risk ↑'] },
      { id: 'pred', group: 'sys', name: 'Prednisone / methylprednisolone', icon: 'syringe', tag: 'systemic steroid', dose: 'COPD: prednisone 40 mg PO × 5 days. Asthma: prednisone 40–50 mg PO 5–7 days, or methylprednisolone IV if unable to swallow',
        give: ['Within 1 h in an asthma attack', 'With food, in the morning'],
        hold: ['<b>Hyperglycemia</b> (glucose checks), hypokalemia', '<b>Delirium</b>, insomnia, mood change; GI bleed; infection'] },
      { id: 'mg', group: 'sys', name: 'Magnesium sulfate', icon: 'syringe', tag: 'severe asthma', dose: '2 g IV over 20 min (single dose)',
        give: ['Severe attack not responding to SABA + steroid', 'BP, RR, reflexes during and after'],
        hold: ['<b>Hypotension</b>, loss of deep tendon reflexes, RR ↓ = toxicity: stop, report (calcium gluconate antidote)', 'Kidney failure: dose with care'] },
      { id: 'theo', group: 'copd', name: 'Theophylline / aminophylline', icon: 'pill', tag: 'narrow range', dose: 'By level (often 5–15 mcg/mL); rarely used',
        give: ['Only when ordered after other drugs; check levels', 'Not recommended for flares (GOLD) or attacks (GINA)'],
        hold: ['<b>Toxicity</b>: nausea, vomiting, <b>tachyarrhythmias</b>, <b>seizures</b>', 'Levels ↑ with ciprofloxacin, clarithromycin, erythromycin, cimetidine, HF, liver disease; ↓ with smoking'] },
      { id: 'rof', group: 'copd', name: 'Roflumilast', icon: 'pill', tag: 'PDE-4 inhibitor', dose: '500 mcg PO daily (often 250 mcg for 4 weeks first)',
        give: ['Severe COPD with chronic bronchitis and flares despite inhalers', 'Not a bronchodilator: never for rescue'],
        hold: ['Diarrhea, nausea, <b>weight loss</b>', '<b>Depression, suicidal thoughts</b>: report'] },
      { id: 'azi', group: 'copd', name: 'Azithromycin (long-term)', icon: 'pill', tag: 'fewer flares', dose: '250 mg daily or 500 mg 3 times a week, per provider',
        give: ['Fewer COPD flares (best in former smokers)', 'Baseline ECG (QTc) and hearing'],
        hold: ['<b>QTc</b> prolongation with other QT drugs', 'Hearing loss, resistance'] },
      { id: 'abx', group: 'copd', name: 'Flare antibiotics', icon: 'bug', tag: 'AECOPD', dose: 'Amoxicillin-clavulanate, doxycycline or a macrolide, usually 5–7 days (local guide; Pseudomonas risk → culture first)',
        give: ['More sputum + purulence + dyspnea, or on NIV / ventilator', 'Sputum culture if severe or recent antibiotics'],
        hold: ['Allergy history; new watery diarrhea (C. diff)'] }
    ]
  };
  D.rescue = {
    title: 'Which one is the rescue?', prompt: 'A patient asks what to grab when they can\'t breathe. Sort each inhaler.', cols: 3,
    labels: { next: 'Next inhaler', again: 'New round', perfect: 'perfect: you know your rescue inhalers.', retry: 'right. Play again.' },
    options: [{ id: 'rescue', label: 'Rescue', icon: 'bolt', sev: 'critical' }, { id: 'daily', label: 'Daily only', icon: 'clock', sev: 'info' }, { id: 'both', label: 'Both (MART)', icon: 'sync', sev: 'moderate' }],
    cases: [
      { clues: ['Albuterol MDI', 'Works in minutes'], answer: 'rescue', why: 'SABA: the classic quick-relief inhaler. Using it more than usual = poor control.' },
      { clues: ['Tiotropium', 'LAMA, once a day'], answer: 'daily', why: 'Long-acting maintenance bronchodilator for COPD. Too slow and too long-acting for rescue.' },
      { clues: ['Salmeterol', 'LABA'], answer: 'daily', why: 'Slow onset: never for rescue. In asthma, never without an ICS.' },
      { clues: ['Fluticasone', 'inhaled steroid'], answer: 'daily', why: 'Controller: calms inflammation over days. Rinse and spit.' },
      { clues: ['Budesonide-formoterol', 'ICS + fast LABA'], answer: 'both', why: 'Formoterol works fast: GINA and NAEPP 2020 use it as both the daily controller and the reliever (MART / SMART), by the patient\'s written plan.' },
      { clues: ['Ipratropium MDI', 'COPD: short-acting'], answer: 'rescue', why: 'SAMA: short-acting relief in COPD. In an asthma attack it is only an add-on to albuterol, never the rescue on its own.' },
      { clues: ['Fluticasone-salmeterol', 'ICS + slow LABA'], answer: 'daily', why: 'Salmeterol is slow: maintenance only, not a reliever.' },
      { clues: ['Montelukast tablet', 'leukotriene blocker'], answer: 'daily', why: 'Oral controller; no role in an attack. Watch for mood changes and nightmares.' }
    ]
  };
  D.mdi = { items: [
    { icon: 'refresh', sev: 'info', label: 'Shake + spacer', text: 'Cap off, shake, attach the spacer (valved holding chamber). First use or not used for days: prime it.' },
    { icon: 'lungs', sev: 'info', label: 'Breathe out', text: 'All the way out, away from the mouthpiece.' },
    { icon: 'play', sev: 'moderate', label: 'Seal, press, inhale', text: 'Lips sealed, press <b>once</b>, then a <b>slow deep</b> breath (3–5 s). Whistle = too fast.' },
    { icon: 'clock', sev: 'moderate', label: 'Hold 10 s', text: 'Hold the breath ~10 s (or 4–6 normal breaths through the spacer if they can\'t). Wait ~1 min between puffs.' },
    { icon: 'drop', sev: 'severe', label: 'Rinse after ICS', text: 'Rinse, gargle, <b>spit</b> after a steroid inhaler: prevents thrush and hoarseness.' },
    { icon: 'check', sev: 'normal', label: 'Teach-back', text: 'Watch them do it. Most patients use inhalers wrong; check at every visit and before discharge.' }
  ] };

  /* ---------- 6) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'lung', label: 'Lungs' }, { id: 'heart', label: 'Heart' }, { id: 'drug', label: 'From the drugs' }],
    items: [
      { group: 'lung', icon: 'brain', label: 'Rising PaCO₂', when: 'On O₂, tiring', sev: 'critical',
        signs: ['Drowsy, confused, headache, flushed, bounding pulse', 'pH falling; asthma: "normal" PaCO₂ while still wheezing'],
        do: ['Titrate O₂ down to 88–92% (COPD), never off', 'ABG; BiPAP or intubation: <a href="acute-respiratory-failure.html#fix">Acute respiratory failure</a>'] },
      { group: 'lung', icon: 'steth', label: 'Silent chest', when: 'Severe asthma', sev: 'critical',
        signs: ['Wheeze fades but breathing is not easier', 'Can\'t speak, drowsy, SpO₂ falling'],
        do: ['Call for help now; continuous nebs, IV steroid, IV Mg', 'Prepare for intubation'] },
      { group: 'lung', icon: 'warn', label: 'Pneumothorax', when: 'Emphysema bullae, NIV, vent', sev: 'critical',
        signs: ['<b>Sudden</b> sharp chest pain + dyspnea, SpO₂ ↓', 'Absent sounds one side, hyperresonance; tension: BP ↓, trachea shift'],
        do: ['O₂, call, ultrasound / CXR; chest tube', 'Tension: needle decompression now: <a href="../shock/obstructive.html#ptx">Obstructive shock</a>'] },
      { group: 'lung', icon: 'vent', label: 'Auto-PEEP (breath stacking)', when: 'Vent or bagging', sev: 'critical',
        signs: ['BP falls after intubation; rising peak and plateau pressures', 'Flow does not reach zero before the next breath'],
        do: ['Briefly disconnect and let the patient exhale', 'Report: slower rate, shorter inspiration, bronchodilator'] },
      { group: 'heart', icon: 'heart', label: 'Right heart failure', when: 'Long-standing COPD', sev: 'severe',
        signs: ['JVD, leg edema, big liver, weight gain', 'Hypoxemia makes it worse', 'Any flare raises heart risk for months: watch for ACS / HF (troponin, BNP per order)'],
        do: ['O₂ to target (relaxes lung vessels)', 'Cautious diuretic, daily weight; avoid hypovolemia'] },
      { group: 'heart', icon: 'ecg', label: 'Arrhythmias', when: 'Flare + albuterol', sev: 'moderate',
        signs: ['Sinus tach, AF, <b>multifocal atrial tachycardia</b> (≥ 3 P-wave shapes)'],
        do: ['Fix hypoxemia, K⁺, Mg²⁺; review theophylline and SABA doses', 'Report a new rhythm; 12-lead'] },
      { group: 'drug', icon: 'flask', label: 'Low K⁺', when: 'SABA + steroids', sev: 'severe',
        signs: ['K⁺ &lt; 3.5; weakness, PVCs, U waves'],
        do: ['Report, replace per protocol; check Mg²⁺', 'Monitor the rhythm'] },
      { group: 'drug', icon: 'drop', label: 'High glucose · delirium', when: 'Steroids', sev: 'moderate',
        signs: ['Glucose &gt; 180, new confusion, insomnia'],
        do: ['Glucose checks, insulin per protocol', 'Delirium screen; shortest steroid course'] }
    ]
  };

  /* ---------- 7) mini case: AECOPD ---------- */
  D.case = {
    title: 'Mr. D, 69: "My puffer isn\'t working"',
    intro: 'Severe COPD, 2 L O₂ at home, 45 pack-years. Three days of a cold, now more breathless with thick green sputum. In the ED: <b>tripod, pursed lips</b>, speaking in phrases, wheeze and quiet bases.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }, { key: 'paco2', label: 'PaCO₂', unit: 'mmHg' }],
    ranges: { spo2: { lo: 88, critLo: 85 }, paco2: { lo: 35, hi: 45, critLo: 25, critHi: 55 } },
    start: { hr: 112, sbp: 152, dbp: 86, spo2: 84, rr: 30, paco2: 60 },
    steps: [
      { label: 'Oxygen', cue: 'SpO₂ <b>84%</b> on his home 2 L. He is alert. His last clinic ABG had HCO₃⁻ 32.',
        options: [
          { text: 'Venturi 28%: SpO₂ 88–92%, ABG within 1 h', ok: true, why: 'Controlled O₂ to the 88–92% target, then a gas to check the CO₂ (BTS 2017, GOLD).' },
          { text: 'Non-rebreather at 15 L/min until SpO₂ is above 95%', why: 'Uncontrolled high FiO₂ in a CO₂ retainer can push the PaCO₂ up (CO₂ narcosis).' },
          { text: 'Take the O₂ off: he retains CO₂', why: 'Hypoxemia kills faster than CO₂. Titrate O₂; never withhold it.' },
          { text: 'Leave him on 2 L: that is his baseline', why: '84% is below his target. Give enough O₂ to reach 88–92%.' }
        ],
        after: { spo2: 89 } },
      { label: 'Drugs', cue: 'SpO₂ 89% on Venturi 28%. Still wheezing, RR 30.',
        options: [
          { text: 'Albuterol + ipratropium nebs; prednisone 40 mg', ok: true, why: 'SABA + SAMA open the airways (he retains CO₂: air-driven nebs with O₂ by cannula, BTS 2017); prednisone 40 mg × 5 days shortens the flare (GOLD).' },
          { text: 'IV aminophylline loading dose, then an infusion', why: 'Methylxanthines are not recommended for flares: more side effects (arrhythmias, seizures) without benefit.' },
          { text: 'Morphine 4 mg IV for the breathlessness', why: 'Opioids can depress the drive in hypercapnia. Treat the airways first.' },
          { text: 'Salmeterol 2 puffs now', why: 'A slow long-acting bronchodilator is not a rescue drug.' }
        ],
        after: { hr: 118, rr: 28 } },
      { label: 'The gas', cue: 'ABG at 1 h: <b>7.28 / 68 / 31</b>, PaO₂ 58. Rousable but sleepy, coughs well, no vomiting.',
        vitals: { paco2: 68, rr: 28 },
        options: [
          { text: 'Start BiPAP; repeat the ABG in 1–2 h', ok: true, why: 'BiPAP (e.g., 12/5): pH ≤ 7.35 with PaCO₂ ≥ 45 despite treatment: NIV is the best-proven indication (ERS/ATS 2017, GOLD). See the <a href="acute-respiratory-failure.html#fix">BiPAP lab</a>.' },
          { text: 'Intubate now', why: 'He is rousable, protects his airway and has no contraindication: NIV first. Intubate if NIV fails.' },
          { text: 'Turn the O₂ up to 40% to rest his breathing', why: 'SpO₂ is in target. More O₂ will not fix the CO₂ and may raise it.' },
          { text: 'Lorazepam to help him rest', why: 'Sedation in hypercapnic failure can stop his breathing.' }
        ],
        after: { paco2: 58, rr: 22, hr: 104, spo2: 90 } },
      { label: 'Antibiotic?', cue: 'On BiPAP, pH 7.35. More sputum, now <b>purulent</b>; temp 38.1 °C. CXR: hyperinflation, no infiltrate.',
        options: [
          { text: 'Expect an antibiotic for 5–7 days (e.g., amoxicillin-clavulanate)', ok: true, why: 'Purulence + more sputum + dyspnea, and he needs NIV: antibiotics are indicated, usually for 5–7 days (5 often enough).' },
          { text: 'No antibiotic: the chest X-ray is clear', why: 'A flare does not need pneumonia on X-ray to need antibiotics: purulent sputum and NIV are the triggers.' },
          { text: 'Vancomycin + piperacillin-tazobactam', why: 'Too broad without MRSA or Pseudomonas risk factors.' },
          { text: 'Wait 48 h for the sputum culture', why: 'Start empirically; the culture guides later changes.' }
        ],
        vitals: { hr: 100 },
        after: { paco2: 52, hr: 96, rr: 20 } },
      { label: 'Day 2', cue: 'Off BiPAP on 2 L, SpO₂ 90%. HR 118, fine tremor, <b>K⁺ 3.1</b>, glucose 238.',
        vitals: { hr: 118, sbp: 138, dbp: 78, spo2: 90, rr: 20, paco2: 50 },
        options: [
          { text: 'Report; replace K⁺, check Mg²⁺, insulin per protocol', ok: true, why: 'Albuterol + steroids lower K⁺ and raise glucose: treat the side effects, not stop the treatment. Rhythm monitoring.' },
          { text: 'Stop the prednisone because of the glucose', why: 'Treat hyperglycemia with insulin; the 5-day course has a proven benefit.' },
          { text: 'Hold all nebs until HR < 100, recheck K⁺ in the morning', why: 'Mild tachycardia and tremor are expected; report, do not leave the airway untreated.' },
          { text: 'Give potassium 20 mEq by IV push', why: 'IV potassium is never pushed: dilute and infuse per protocol.' }
        ],
        after: { hr: 98, sbp: 130, dbp: 74, spo2: 91, rr: 18, paco2: 48 } }
    ],
    summary: 'AECOPD: O₂ to 88–92% → SABA + SAMA, prednisone 40 mg × 5 days → BiPAP for pH ≤ 7.35 with PaCO₂ ≥ 45 → antibiotics for purulence or NIV → watch K⁺ and glucose → before discharge: smoking cessation, inhaler teach-back, pulmonary rehab, vaccines.'
  };

  /* ---------- 8) test ---------- */
  D.lscredits = {
    title: 'Sound credits',
    intro: 'The recordings on this page are the ones on the <a href="lung-assessment.html">Lung assessment</a> page: theSimTech Clinical Audio Database (the source does not state how each clip was made) and SPRSound (children’s patient recordings, CC BY 4.0; the rhonchi clip is from a child). They are not synthesized. "Diminished" is the normal recording played 12 dB quieter. ICU Training is free, has no ads and is non-commercial: the recordings are used for non-commercial educational use only.',
    items: [{ clip: 'vesicular', name: 'Vesicular (normal)' }, { clip: 'wheeze-asthma', name: 'Wheeze (asthma)' }, { clip: 'rhonchi', name: 'Rhonchi' }, { clip: 'diminished', name: 'Diminished (demo)' }],
    onlyUsed: true
  };
  D.quiz = [
    { tag: 'Asthma', plan: [TP.chr, TP.status, TP.emerg],
      q: 'A patient with an asthma attack had a PaCO₂ of 30 mmHg on arrival. After 1 hour of nebulizers it is 44 mmHg, the wheeze is quieter and the patient answers in single words. What is the priority?',
      options: ['Call for help and prepare for intubation', 'Document the improvement in the PaCO₂', 'Space the nebulizers out to every 4 hours now', 'Give lorazepam for the anxiety'], answer: 0,
      why: 'A "normal" PaCO₂ in a patient still in an attack means fatigue, not recovery. With a quieter chest and single words this is life-threatening asthma: escalate now. Sedatives can stop the breathing.' },
    { tag: 'Oxygen', plan: [TP.chr, TP.mO2],
      q: 'A patient with COPD and a home HCO₃⁻ of 34 mEq/L has an SpO₂ of 83% on 2 L/min. Which order should the nurse expect?',
      options: ['Venturi mask to keep SpO₂ 88–92%', 'Non-rebreather mask to keep SpO₂ above 98%', 'Remove the oxygen and recheck in 30 minutes', 'Keep 2 L/min because it is the home setting'], answer: 0,
      why: 'A high HCO₃⁻ points to chronic CO₂ retention: controlled O₂ to 88–92% (BTS 2017, GOLD) and an ABG within 30–60 min. High FiO₂ can raise the PaCO₂; withholding O₂ leaves the patient hypoxemic.' },
    { tag: 'BiPAP', plan: [TP.chr, TP.mNippv, TP.arf],
      q: 'After nebulizers and steroids, a patient with a COPD exacerbation has an ABG of pH 7.29, PaCO₂ 70 mmHg. The patient is drowsy but rousable and coughing well. What should the nurse anticipate?',
      options: ['Bilevel positive airway pressure (BiPAP)', 'Immediate endotracheal intubation and ventilation', 'A non-rebreather mask at 15 L/min', 'An IV sodium bicarbonate infusion'], answer: 0,
      why: 'Acute hypercapnic acidosis (pH ≤ 7.35, PaCO₂ ≥ 45) in a COPD flare: NIV first (ERS/ATS 2017, GOLD). Intubate if NIV fails or there are contraindications. Bicarbonate does not treat a respiratory acidosis.' },
    { tag: 'Drug effects', plan: [TP.meds, TP.lytes],
      q: 'A patient receiving albuterol nebulizers every 2 hours and IV methylprednisolone has new PVCs on the monitor. Which lab result should the nurse check first?',
      options: ['Potassium', 'Calcium', 'Sodium', 'Phosphorus'], answer: 0,
      why: 'β₂-agonists shift potassium into cells and steroids increase its loss: hypokalemia causes PVCs and U waves. Check K⁺ (and Mg²⁺), report and replace per protocol.' },
    { tag: 'Listen', plan: [TP.chr, TP.resp], fig: '<button type="button" class="ls-qplay" data-clip="wheeze-asthma"></button>', figCap: 'Heard over both lungs. Play it, then answer.',
      q: 'The nurse hears this sound in a patient with an asthma attack. Twenty minutes later the sound is gone, but the patient is more breathless and drowsy. What does this mean?',
      options: ['Airflow is so low that the wheeze has stopped', 'The bronchospasm has fully resolved', 'Secretions have cleared from the large airways', 'The albuterol has started to take effect'], answer: 0,
      why: 'This is a wheeze. Losing it while distress and drowsiness grow = <b>silent chest</b>: too little air moves to make a sound. It is a sign of impending respiratory arrest, not recovery.' },
    { tag: 'Pneumothorax', plan: [TP.chr, TP.pleural, TP.emerg],
      q: 'A patient with bullous emphysema suddenly reports sharp right chest pain and severe dyspnea. Breath sounds are absent on the right. What should the nurse do first?',
      options: ['Give oxygen and notify the provider immediately', 'Give an albuterol nebulizer and reassess', 'Encourage pursed-lip breathing', 'Give a PRN dose of oral analgesic'], answer: 0,
      why: 'Sudden pain, dyspnea and absent breath sounds in emphysema = ruptured bulla with pneumothorax. O₂ and urgent notification for imaging and a chest tube; watch for tension (hypotension, tracheal shift).' },
    { tag: 'Theophylline', plan: [TP.meds, TP.chr],
      q: 'A patient on theophylline is started on ciprofloxacin. Two days later the patient has vomiting and a heart rate of 142/min. What is the nurse\'s best action?',
      options: ['Hold the theophylline and request a level', 'Give an antiemetic and continue both drugs', 'Give the theophylline dose with food', 'Ask for a higher theophylline dose'], answer: 0,
      why: 'Ciprofloxacin raises theophylline levels. Vomiting and tachyarrhythmia are signs of toxicity (seizures can follow): hold, check the level, report.' },
    { tag: 'Teaching', plan: [TP.learn, TP.meds, TP.chr],
      q: 'Which statement by a patient with asthma shows correct understanding of the inhalers?',
      options: ['I rinse my mouth and spit after the steroid inhaler', 'I use my salmeterol inhaler first when I wheeze', 'I stop the steroid inhaler when I feel well', 'I take a fast breath when I press the inhaler'], answer: 0,
      why: 'Rinsing and spitting after an ICS prevents thrush and hoarseness. Salmeterol is slow (not a rescue), the controller is taken daily even when well, and an MDI needs a slow deep breath (ideally through a spacer).' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Global Initiative for Chronic Obstructive Lung Disease (GOLD). Global Strategy for the Diagnosis, Management, and Prevention of Chronic Obstructive Pulmonary Disease: 2026 Report. GOLD; 2025. Accessed December 2026. https://goldcopd.org/2026-gold-report-and-pocket-guide/ (2027 edition now available; not yet reviewed for this lesson).',
      'Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention, 2026 update. GINA; published May 2026. Accessed December 2026. https://ginasthma.org/reports/',
      'Expert Panel Working Group of the National Heart, Lung, and Blood Institute (NHLBI) administered and coordinated National Asthma Education and Prevention Program Coordinating Committee (NAEPPCC); Cloutier MM, Baptist AP, Blake KV, et al. 2020 focused updates to the asthma management guidelines: a report from the National Asthma Education and Prevention Program Coordinating Committee Expert Panel Working Group. J Allergy Clin Immunol. 2020;146(6):1217-1270. doi:10.1016/j.jaci.2020.10.003',
      'Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426. doi:10.1183/13993003.02426-2016',
      'O\'Driscoll BR, Howard LS, Earis J, Mak V; British Thoracic Society Emergency Oxygen Guideline Group. BTS guideline for oxygen use in adults in healthcare and emergency settings. Thorax. 2017;72(Suppl 1):ii1-ii90. doi:10.1136/thoraxjnl-2016-209729',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'COPD diagnosis, ABE groups, exacerbation care (SABA ± SAMA, prednisone 40 mg × 5 days, antibiotic criteria and 5–7-day course (5 often enough), NIV for pH ≤ 7.35 with PaCO₂ ≥ 45, no methylxanthines), roflumilast, azithromycin, biologics (dupilumab, mepolizumab), alpha-1 screening and long-term O₂: GOLD 2026; the GOLD 2027 report (November 2026) is now available and has not yet been reviewed for this lesson. Acute asthma: severity signs, ipratropium, ICS-formoterol reliever and no LABA without ICS follow GINA; O₂ only if SpO₂ &lt; 92%, not above 95% follows published summaries of GINA 2026 (which revised the older 93–95% target). Systemic steroid dose (prednisolone 40–50 mg, 5–7 days) and IV magnesium 2 g are long-standing GINA wording; GINA 2026 changes to them were not verified, and the full 2026 report was not reviewed. Nebulizers driven by air in CO₂ retainers: BTS 2017. SMART: NAEPP 2020. NIV: ERS/ATS 2017. O₂ targets: BTS 2017. Asthma action-plan zones (green ≥ 80%, yellow 50–79%, red &lt; 50%) are the long-standing NAEPP home plan; GINA calls PEF ≤ 50% severe. Theophylline ranges differ by laboratory. Doses are typical adult teaching values: verify against current product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
