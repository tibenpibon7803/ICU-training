/*
 * Acute respiratory failure (ARF) — page data for ShockUI + CardioUI + PulmUI + LessonUI (formats: notes at the top of
 * assets/shock/shock.js, assets/cardio/cardio.js (classify, calc, meds, contra, spot) and assets/pulm/pulm.js (part 4: abg,
 * vq, odc, copdo2, o2ladder, bipap, classify picture vis 'gas'), assets/lesson/lesson.js (redflags)). Fields marked "html"
 * there may contain simple inline HTML.
 * Clinical source of truth: GOLD 2026 report (2027 edition published Nov 2026, not yet reviewed here) (exacerbations: SABA ± SAMA, prednisone 40 mg × 5 days, antibiotics when
 * sputum purulence / ventilation, NIV first for acute hypercapnic failure); ERS/ATS 2017 NIV guideline (Rochwerg: bilevel
 * NIV for COPD exacerbation with acidosis pH ≤ 7.35); BTS/ICS 2016 acute hypercapnic failure guideline (Davidson: SpO₂
 * 88–92%, start NIV when pH < 7.35 and PaCO₂ > 6.5 kPa persist after medical therapy, review at 1–2 h, IPAP up to 20–30 over
 * 10–30 min; start here 12/5 everywhere); BTS 2017 oxygen guideline (O'Driscoll: target ranges, 88–92% for those at risk of hypercapnia; Venturi masks);
 * ERS 2022 HFNC guideline (Oczkowski: HFNC over conventional O₂ and over NIV in acute hypoxemic failure); ROX index (Roca
 * 2019: ≥ 4.88 at 2, 6 or 12 h = lower risk of intubation; < 2.85 / 3.47 / 3.85 at 2 / 6 / 12 h = high risk); DAS 2018
 * critically ill intubation guideline (Higgs: preoxygenation, apneic oxygenation, modified RSI, waveform capnography for
 * every intubation); RSI trial (Casey 2025/2026: ketamine vs etomidate, same mortality, more collapse with ketamine); PREOXI (Gibbs 2024: NIV preoxygenation halves hypoxemia vs O₂ mask); O₂-induced hypercapnia in COPD
 * (Robinson 2000: fall in ventilation separates retainers; Abdo & Heunks 2012: V/Q worsening + Haldane + fall in ventilation, not just "hypoxic drive"; Austin
 * 2010: titrated O₂ lowers mortality); acid–base compensation rules (Berend 2014); and the CCRN Exam Handbook bibliography
 * (Hartjes 2023). Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct
 * Care), Nov 2026, Adult CCRN Test Plan (assets/site/curriculum.js). Teaching values only; fictional patients.
 * Not repeated here (linked instead): ARDS, lung-protective ventilation, proning (ards.html); CPAP / BiPAP in pulmonary
 * edema (acute-pulmonary-edema.html); breath sounds (lung-assessment.html); PE (pulmonary-embolus.html).
 * Number checks (Henderson–Hasselbalch 6.1 + log(HCO₃⁻ ÷ 0.03·PaCO₂)): 72/30 → 7.24; 90/31 → 7.16; 30/22 → 7.49;
 * 60/26 → 7.26; 62/26 → 7.25; 55/30 → 7.36; 58/33 → 7.38; 55/17 → 7.11; 26/12 → 7.29; 40/12 → 7.10; 40/13 → 7.13; 48/36 → 7.50. Acute expected HCO₃⁻ at PaCO₂ 72:
 * 24 + 3.2 = 27; chronic 24 + 11.2–12.8 = 35–37; 30 lies between → acute-on-chronic. A–a on room air at PaCO₂ 72, PaO₂ 54:
 * 0.21 × 713 = 149.7 − 90 = 59.7 − 54 = 6 (normal: hypoventilation). ROX 88 ÷ 1.0 ÷ 36 = 2.4. PBW (male, 175 cm) 70.6 kg →
 * 6–8 mL/kg = 420–560 mL.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }
  function hh(pc, hc) { return Math.round((6.1 + Math.log(hc / (0.03 * pc)) / Math.LN10) * 100) / 100; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '4. Acute respiratory failure' }],
    end: 'Done with acute respiratory failure?',
    endLinks: [{ label: 'Watch: Two ways to fail (3D journey)', href: 'journey-arf.html', icon: 'play' },
      { label: 'Related: ARDS (lung-protective ventilation, proning)', href: 'ards.html', icon: 'lungs' },
      { label: 'Related: Pneumonia (CAP vs VAP, severe CAP criteria, VAP bundle)', href: 'acute-respiratory-infection.html', icon: 'lungs' },
      { label: 'Related: Acute pulmonary edema (CPAP / BiPAP + nitro)', href: 'acute-pulmonary-edema.html', icon: 'lungs' },
      { label: 'Related: Acute pulmonary embolism (hypoxemia with clear lungs)', href: 'pulmonary-embolus.html', icon: 'clot' },
      { label: 'Related: COPD and asthma (flare care, inhalers, the tiring asthma patient)', href: 'chronic-respiratory-conditions.html', icon: 'lungs' },
      { label: 'Related: Status asthmaticus (intubating and ventilating severe asthma)', href: 'status-asthmaticus.html', icon: 'lungs' },
      { label: 'Related: Mechanical ventilation complications (vent waveforms, DOPES, SAT + SBT)', href: 'mechanical-ventilation-complications.html', icon: 'lungs' },
      { label: 'Skill: Lung assessment (wheeze, crackles, silent chest)', href: 'lung-assessment.html', icon: 'steth' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Acute Respiratory Failure',
    lead: 'The lungs can fail two ways: they can\'t get O₂ in (type 1) or can\'t get CO₂ out (type 2). Read the gas, match the support, know when to intubate.',
    eyebrow: 'CCRN test plan · Respiratory 4',
    format: { type: 'full', min: 60 },
    hero: ['#0b2545', '#10457a', '#1c7ed6'],
    chips: ['Type 1: PaO₂ < 60', 'Type 2: PaCO₂ > 50 + pH < 7.35', 'COPD: SpO₂ 88–92%', 'BiPAP if pH < 7.35', 'ROX ≥ 4.88 = reassuring', 'ETCO₂ confirms the tube'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: two ways to fail', sub: 'About 2½ minutes, narrated: oxygen in, CO₂ out, and what happens when each one breaks.', components: ['journey'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Two patients. Tap the numbered chips: what you see, hear and measure.', components: ['bedside'] },
      { id: 'types', nav: 'Type 1 vs 2', title: 'Type 1 vs type 2', sub: 'Pick a type, then a mechanism. Then do the math: A–a gradient and P/F.', components: ['classify@types', 'classify@mech', 'calc@gascalc'] },
      { id: 'abg', nav: 'ABG lab', title: 'ABG lab', sub: 'Five steps, one at a time. Then solve the gases yourself.', components: ['abg', 'spot@abgspot'] },
      { id: 'inside', nav: 'Inside the body', title: 'Inside the body: the O₂–CO₂ story', sub: 'Slide air vs blood, shift the curve, and see why too much O₂ hurts a CO₂ retainer.', components: ['vq', 'odc', 'copdo2'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: climb the oxygen ladder', sub: 'From nasal cannula to the ventilator. Tap a rung, move the flow, then sort the patients.', components: ['o2ladder', 'calc@roxcalc', 'spot@who', 'bipap', 'contra@nivscreen'] },
      { id: 'airway', nav: 'Intubate + vent', title: 'Intubation and the ventilator', sub: 'RSI step by step, first vent settings, then sort the alarms.', components: ['steps@rsi', 'tiles@ventset', 'spot@alarms', 'tiles@dope', 'meds'],
        links: [{ label: 'Lung-protective ventilation in ARDS →', href: 'ards.html#vent', ghost: true }] },
      { id: 'watchfor', nav: 'Watch for', title: 'Watch for', sub: 'Red flags on oxygen, on NIV and after the tube. Tap a card.', components: ['redflags'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Respiratory failure simulator', sub: 'Two patients: COPD with CO₂ narcosis, and pneumonia failing high-flow. Every choice changes the monitor.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) 3D journey (built separately; embedded lazily) ---------- */
  D.journey = {
    src: 'journey-arf.html?embed=1',
    href: 'journey-arf.html',
    title: '3D animation: two ways to fail',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' },
    maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    arf: 'Acute respiratory failure',
    chronic: 'Chronic conditions (e.g., COPD, asthma, bronchitis, emphysema)',
    inf: 'Acute respiratory infection (e.g., pneumonia)',
    ards: 'Acute respiratory distress syndrome (ARDS)',
    ventc: 'Mechanical ventilation complications',
    acid: 'Acid-base imbalance',
    tox: 'Toxic ingestion/inhalations/exposure',
    mAirway: 'airway management',
    mVent: 'mechanical ventilation',
    mNippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    mO2: 'oxygen therapy delivery devices',
    mPrev: 'prevention of complications related to mechanical ventilation and NIPPV',
    mRsi: 'rapid sequence intubation (RSI)',
    mMon: 'respiratory monitoring devices (e.g., SPO2, SVO2, ETCO2)',
    mGas: 'therapeutic gases (e.g., oxygen, nitric oxide, heliox, CO2)',
    capno: 'capnography (ETCO2)',
    sed: 'sedation',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    alarm: 'Manage device alarms based on change in patient condition',
    resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    prior: 'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['4. ' + TP.arf, '6. ' + TP.chronic, '5. ' + TP.inf, '3. ' + TP.ards, '7. ' + TP.ventc] },
      { label: 'Multisystem', icon: 'grid', items: ['1. ' + TP.acid, '22. ' + TP.tox] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mO2, TP.mNippv, TP.mAirway, TP.mRsi, TP.mVent, TP.mPrev, TP.mMon, TP.mGas, TP.capno, TP.sed, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.prior, TP.alarm, TP.resp, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Third group: the first eight are Respiratory, capnography (ETCO2), sedation and medications are General. Respiratory is 12% of the exam.'
  };

  /* ---------- 2) bedside ---------- */
  var FIO2_TILE = { key: 'fio2', label: 'FiO₂', unit: '%' };
  var PH_TILE = { key: 'ph', label: 'pH', unit: 'ABG', dec: 2 };
  var CO2_TILE = { key: 'paco2', label: 'PaCO₂', unit: 'mmHg' };
  var PO2_TILE = { key: 'pao2', label: 'PaO₂', unit: 'mmHg' };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 92, critLo: 88 },
    rr: { lo: 12, hi: 24, critLo: 10, critHi: 30 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    fio2: { hi: 50, critHi: 70 },
    ph: { lo: 7.35, hi: 7.45, critLo: 7.25, critHi: 7.55 },
    paco2: { lo: 35, hi: 45, critHi: 60 },
    pao2: { lo: 80, critLo: 60 },
    lact: { hi: 2, critHi: 4 }
  };
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what you find',
    monitorTitle: 'Step-down · Bed 7',
    bagLabel: 'NS',
    mapTarget: 65,
    teaching: '<b>Tachypnea is the first and best early sign</b>, long before the SpO₂ falls. Restless, sweaty, sitting up, using the neck muscles, talking in short phrases = <b>distress</b>. Drowsy, a <b>slowing</b> RR, paradoxical breathing, a "quiet" patient = <b>failure</b>: they are tiring, not getting better.',
    pearls: [
      { icon: 'lungs', text: '<b>Type 1</b> (hypoxemic): PaO₂ &lt; 60, PaCO₂ low or normal. <b>Type 2</b> (hypercapnic): PaCO₂ &gt; 50 with pH &lt; 7.35.' },
      { icon: 'brain', text: '<b>CO₂ narcosis:</b> a COPD patient who goes quiet and sleepy on high-flow O₂ is not resting: check an ABG.' },
      { icon: 'warn', text: '<b>Falling RR in a tired patient = about to stop.</b> Call for help before the SpO₂ drops.' }
    ],
    extras: [FIO2_TILE, PH_TILE, CO2_TILE, PO2_TILE],
    ranges: RANGES,
    infoRows: [{ key: 'o2', label: 'O₂' }, { key: 'abg', label: 'ABG' }, { key: 'type', label: 'Type' }, { key: 'priority', label: 'Priority' }],
    infoNote: 'Fictional patients. <b>Bed 7:</b> 71-year-old with severe COPD (home 2 L O₂ at night), 3 days of more cough, green sputum and breathlessness. <b>Bed 9:</b> 54-year-old man, previously well, 4 days of fever and cough: right-sided pneumonia.',
    stages: [
      { id: 'copd', label: 'Bed 7: COPD, drowsy', short: 'COPD', col: 'COPD', sub: 'type 2', sev: 'severe',
        vitals: { hr: 112, sbp: 154, dbp: 88, spo2: 86, rr: 28, temp: 37.6, pleth: 0.8, rhythm: 'sinus', fio2: 21, ph: 7.24, paco2: 72, pao2: 54 },
        patient: { flush: 0.35, sweat: 0.55, cyan: 0.15, mental: 1, neck: 0.3, rr: 28, urine: 0.5, conc: 0.4 },
        info: { o2: 'Room air (took the cannula off)', abg: '7.24 / 72 / 54, HCO₃⁻ 30: acute-on-chronic respiratory acidosis', type: 'Type 2 (hypercapnic) + hypoxemia', priority: 'Controlled O₂ to 88–92% (Venturi 28%), nebs, steroid, BiPAP' } },
      { id: 'narc', label: 'Bed 7, 1 h later on 6 L', short: 'CO₂ narcosis', col: '+1 h on 6 L', sub: 'tiring', sev: 'critical',
        vitals: { hr: 98, sbp: 162, dbp: 92, spo2: 97, rr: 12, temp: 37.6, pleth: 0.8, rhythm: 'sinus', fio2: 44, ph: 7.16, paco2: 90, pao2: 92 },
        patient: { flush: 0.5, sweat: 0.4, mental: 3, neck: 0.3, rr: 12, airway: 'nc', urine: 0.45, conc: 0.4 },
        info: { o2: 'Nasal cannula 6 L/min (someone turned it up): SpO₂ 97%', abg: '7.16 / 90 / 92, HCO₃⁻ 31: worse', type: 'Type 2, worsening (CO₂ narcosis)', priority: 'Call now. O₂ down to 88–92%, BiPAP if rousable, else intubate' } },
      { id: 'pna', label: 'Bed 9: pneumonia', short: 'Pneumonia', col: 'Pneumonia', sub: 'type 1', sev: 'critical',
        vitals: { hr: 124, sbp: 108, dbp: 64, spo2: 84, rr: 34, temp: 39.2, pleth: 0.65, rhythm: 'sinus', fio2: 80, ph: 7.49, paco2: 30, pao2: 52 },
        patient: { pallor: 0.2, flush: 0.3, sweat: 0.8, cyan: 0.35, mental: 1, crackles: 0.6, rr: 34, airway: 'nrb', urine: 0.35, conc: 0.6 },
        info: { o2: 'Non-rebreather 15 L/min (FiO₂ ≈ 0.6–0.8): SpO₂ 84%', abg: '7.49 / 30 / 52, HCO₃⁻ 22: respiratory alkalosis + severe hypoxemia', type: 'Type 1 (hypoxemic): shunt from consolidation', priority: 'High-flow nasal cannula, antibiotics, ROX at 2 h, ready to intubate' } }
    ],
    signsTitle: 'Early → late signs of respiratory distress',
    signs: [
      { label: 'Tachypnea, tachycardia, restless, anxious', at: [0, 2], early: true },
      { label: 'Accessory muscles, tripod, short phrases', at: [0, 2], early: true },
      { label: 'Sweating, BP up (catecholamines)', at: [0, 1, 2], early: true },
      { label: 'Drowsy, confused, headache (CO₂)', at: [0, 1], late: true },
      { label: 'RR slowing, shallow or paradoxical', at: [1], late: true },
      { label: 'Cyanosis, SpO₂ < 85% on high O₂', at: [2], late: true }
    ],
    zoom: [
      { label: 'Face + neck', icon: 'face', viewBox: '148 94 124 93' },
      { label: 'Chest + hand', icon: 'lungs', viewBox: '230 150 160 120' }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['Early hypoxemia: restless, anxious, agitated', 'Rising CO₂: headache, drowsy, confused, then unresponsive (CO₂ narcosis)', 'Can they protect the airway? Rousable to voice, cough, swallow = NIV may be possible'],
        now: ['Drowsy, rouses to voice, answers slowly', 'Rouses only to a firm shake; mumbles', 'Restless, frightened, pulling at the mask'] },
      { id: 'speech', x: 300, y: 64, ax: 206, ay: 152, icon: 'mic', title: 'Speech: words, phrases, sentences', short: 'Speech',
        look: ['Full sentences = OK. Short phrases = moderate. 1–2 words = severe', 'Silent and still = exhausted, not better', 'Ask a question that needs a sentence; count the words per breath'],
        now: ['3–4 word phrases', 'Mumbles single words', '2 words per breath'] },
      { id: 'sweat', x: 96, y: 112, ax: 188, ay: 120, icon: 'drop', title: 'Skin: sweat, flush', short: 'Diaphoresis',
        look: ['Diaphoresis = catecholamine surge (work of breathing, hypoxemia)', 'Warm, flushed, bounding pulse = high CO₂ (vasodilation)', 'Cool, mottled = shock: think sepsis'],
        now: ['Sweaty, warm, flushed', 'Warm, flushed, less sweaty', 'Drenched, hot (39.2 °C)'] },
      { id: 'lips', x: 254, y: 104, ax: 212, ay: 148, icon: 'face', title: 'Lips + tongue: cyanosis', short: 'Cyanosis',
        look: ['Central cyanosis (lips, tongue) = late: SpO₂ often &lt; 85%', 'Hard to see in anemia and in dark skin: check the tongue and gums', 'Pink lips on high O₂ do not mean the CO₂ is OK'],
        now: ['Dusky lips', 'Pink (on 6 L): looks "better", isn\'t', 'Blue lips and tongue'] },
      { id: 'neck', x: 196, y: 238, ax: 209, ay: 176, icon: 'user', title: 'Neck + accessory muscles', short: 'Accessory',
        look: ['Sternocleidomastoid and scalenes pulling, supraclavicular retractions', 'Tripod position (leaning forward on the arms)', 'Pursed-lip breathing in COPD (keeps the airways open)'],
        now: ['Neck muscles working, tripod, pursed lips', 'Muscles relaxed: too tired (or too sleepy) to try', 'Retractions, tripod on the bed table'] },
      { id: 'chest', x: 396, y: 124, ax: 286, ay: 200, icon: 'lungs', title: 'Breathing pattern', short: 'Pattern',
        look: ['RR > 30 = distress; a falling RR without improvement = fatigue', '<b>Paradoxical breathing</b>: the belly sinks in as the chest rises = tired diaphragm, impending arrest', 'Wheeze (COPD, asthma); crackles (pneumonia, edema); a silent chest = no air moving'],
        now: ['RR 28, prolonged expiration, wheeze', 'RR 12, shallow; belly moves in on inspiration (paradoxical)', 'RR 34, shallow; crackles and bronchial breath sounds right lower lobe'] },
      { id: 'hands', x: 448, y: 176, ax: 366, ay: 212, icon: 'hand', title: 'Hands: asterixis, warmth', short: 'Asterixis',
        look: ['<b>Asterixis</b> (flapping tremor with the wrists cocked back) = CO₂ retention (also liver / kidney failure)', 'Warm hands, bounding pulse = hypercapnia', 'Clubbing = chronic lung disease, not acute'],
        now: ['Fine tremor (albuterol)', 'Coarse flap when the arms are held out', 'Cold fingers, no flap'] },
      { id: 'spo2', x: 500, y: 52, icon: 'pulse', title: 'SpO₂ + RR on the monitor', short: 'SpO₂',
        look: ['SpO₂ only shows oxygen: it can be 97% while the CO₂ climbs', 'COPD with CO₂ retention: target <b>88–92%</b>; most others 94–98% (BTS 2017; many ICUs use 92–96%)', 'Poor perfusion, cold hands, nail polish = unreliable'],
        now: ['86% on room air', '97% on 6 L: too high for this patient', '84% on a non-rebreather'] },
      { id: 'abg', x: 580, y: 52, icon: 'flask', title: 'ABG', short: 'ABG',
        look: ['pH + PaCO₂ = the ventilation; PaO₂ + FiO₂ = the oxygenation', 'Type 2: PaCO₂ &gt; 50 with pH &lt; 7.35', 'Repeat 1–2 h after any change (BiPAP, O₂)'],
        now: ['7.24 / 72 / 54, HCO₃⁻ 30', '7.16 / 90 / 92, HCO₃⁻ 31', '7.49 / 30 / 52, HCO₃⁻ 22'] }
    ]
  };

  /* ---------- 3) type 1 vs type 2 ---------- */
  D.types = {
    sets: [{ id: 'types', label: 'Types of respiratory failure', cols: 5, colsSm: 3, compareLabel: 'Compare all',
      rows: [{ key: 'abg', label: 'ABG' }, { key: 'mech', label: 'Mechanism' }, { key: 'causes', label: 'Typical causes' }, { key: 'o2', label: 'Response to O₂' }, { key: 'aa', label: 'A–a gradient' }, { key: 'fix', label: 'Support' }],
      items: [
        { id: 't1', label: 'Type 1: hypoxemic', short: 'Type 1', sub: 'O₂ can\'t get in', sev: 'severe', vis: { type: 'gas', kind: 'shunt' },
          text: 'The oxygen can\'t get from the alveoli into the blood. The CO₂ still gets out (it crosses 20× more easily), so the PaCO₂ is normal or low.',
          rows: { abg: 'PaO₂ &lt; 60 (SpO₂ &lt; 90%); PaCO₂ normal or <b>low</b>; pH normal or high', mech: 'V/Q mismatch, shunt, diffusion limit', causes: 'Pneumonia, ARDS, pulmonary edema, PE, atelectasis', o2: 'V/Q mismatch: good. <b>Shunt: poor</b> (needs PEEP, prone)', aa: 'Wide', fix: 'O₂ → high-flow → CPAP / intubation with PEEP' } },
        { id: 't2', label: 'Type 2: hypercapnic', short: 'Type 2', sub: 'CO₂ can\'t get out', sev: 'critical', vis: { type: 'gas', kind: 'hypovent' },
          text: 'The pump fails: breaths are too small or too few, so CO₂ piles up and the pH falls. O₂ falls too (CO₂ takes up room in the alveoli).',
          rows: { abg: 'PaCO₂ &gt; 50 with pH &lt; 7.35; PaO₂ often low too', mech: 'Hypoventilation (brain, nerves, muscles, chest wall) or an airway load too heavy for tired muscles', causes: 'COPD / asthma exacerbation, opioids, sedatives, neuromuscular disease (Guillain–Barré, myasthenia), obesity hypoventilation, chest trauma', o2: 'Corrects the PaO₂ but <b>not the CO₂</b>; too much O₂ can raise it', aa: 'Normal in pure hypoventilation (drugs, weakness); wide when lung disease too (COPD)', fix: 'Controlled O₂ (88–92%) + <b>BiPAP</b>; reverse drugs; intubate if failing' } },
        { id: 'mix', label: 'Mixed', short: 'Mixed', sub: 'both', sev: 'critical', vis: { type: 'gas', kind: 'mixed' },
          text: 'A hypoxemic patient who tires out: the CO₂ starts to climb. A "normal" PaCO₂ in a patient breathing 35 times a minute means they are tiring.',
          rows: { abg: 'Low PaO₂ <b>and</b> high (or rising) PaCO₂', mech: 'Lung disease + respiratory muscle fatigue', causes: 'Severe pneumonia or ARDS in a tiring patient; COPD with pneumonia', o2: 'Partial', aa: 'Wide', fix: 'Usually intubation' } },
        { id: 't3', label: 'Type 3: perioperative', short: 'Type 3', sub: 'after surgery', sev: 'moderate', vis: { type: 'gas', kind: 'atel' },
          text: 'A teaching label for post-op failure from <b>atelectasis</b>: anesthesia, pain, opioids and a big belly stop deep breaths, so the bases collapse.',
          rows: { abg: 'Usually hypoxemic (type 1 picture), sometimes high CO₂ (opioids)', mech: 'Atelectasis (shunt) ± hypoventilation', causes: 'Upper abdominal or chest surgery, obesity, pain, opioids', o2: 'Partial; reopening the alveoli is the fix', aa: 'Wide', fix: 'Sit up, mobilize, incentive spirometry, pain control, CPAP' } },
        { id: 't4', label: 'Type 4: shock', short: 'Type 4', sub: 'low flow', sev: 'severe', vis: { type: 'gas', kind: 'shock' },
          text: 'A teaching label for shock: the breathing muscles steal cardiac output and O₂ the brain and gut need. Ventilating takes that load off.',
          rows: { abg: 'Metabolic acidosis, high lactate; PaO₂ may be normal', mech: 'Low cardiac output + high O₂ cost of breathing', causes: 'Septic, cardiogenic, hypovolemic shock', o2: 'Treat the shock', aa: 'Variable', fix: 'Intubate early if tiring; pressors, fluids, source control' } }
      ] }],
    note: 'Types 1 and 2 are the standard split on the exam. "Type 3" (perioperative) and "type 4" (shock) are teaching labels used in some textbooks; not every source uses them.'
  };
  D.mech = {
    sets: [{ id: 'mech', label: 'Why are the gases abnormal? Six mechanisms', cols: 6, colsSm: 3, compareLabel: 'Compare all',
      rows: [{ key: 'what', label: 'What happens' }, { key: 'ex', label: 'Examples' }, { key: 'aa', label: 'A–a gradient' }, { key: 'o2', label: 'More O₂?' }],
      items: [
        { id: 'vq', label: 'V/Q mismatch', short: 'V/Q', sub: 'most common', sev: 'moderate', vis: { type: 'gas', kind: 'vq' },
          rows: { what: 'Some alveoli get too little air for the blood that passes them', ex: 'COPD, asthma, pneumonia (early), PE (the open lung is over-perfused)', aa: 'Wide', o2: '<b>Yes</b>: even a little air with more O₂ loads the blood' } },
        { id: 'shunt', label: 'Shunt', short: 'Shunt', sub: 'V/Q = 0', sev: 'critical', vis: { type: 'gas', kind: 'shunt' },
          rows: { what: 'Blood passes alveoli with <b>no</b> air at all (flooded or collapsed)', ex: 'Pneumonia (consolidated), ARDS, pulmonary edema, atelectasis, intracardiac shunt', aa: 'Very wide', o2: '<b>Poor</b>: O₂ never reaches that blood. Reopen the alveoli (PEEP, prone)' } },
        { id: 'diff', label: 'Diffusion limit', short: 'Diffusion', sub: 'thick wall', sev: 'mild', vis: { type: 'gas', kind: 'diffusion' },
          rows: { what: 'The membrane is thick: O₂ needs longer to cross; worse with exercise (less time)', ex: 'Pulmonary fibrosis, interstitial lung disease', aa: 'Wide', o2: 'Yes' } },
        { id: 'hypo', label: 'Hypoventilation', short: 'Hypovent.', sub: 'type 2', sev: 'severe', vis: { type: 'gas', kind: 'hypovent' },
          rows: { what: 'Too little air in and out: CO₂ rises, and by the alveolar gas equation the alveolar O₂ falls', ex: 'Opioids, sedatives, stroke, Guillain–Barré, myasthenia, obesity hypoventilation, COPD fatigue', aa: '<b>Normal</b> (if the lungs are normal)', o2: 'Fixes the PaO₂, <b>not the CO₂</b>: needs ventilation' } },
        { id: 'fio2', label: 'Low inspired O₂', short: 'Low FiO₂', sub: 'altitude', sev: 'info', vis: { type: 'gas', kind: 'lowfio2' },
          rows: { what: 'Less O₂ in the air breathed', ex: 'High altitude, smoke / fire, O₂ supply failure, a disconnected O₂ line', aa: 'Normal', o2: 'Yes' } },
        { id: 'dead', label: 'Dead space', short: 'Dead space', sub: 'no blood', sev: 'severe', vis: { type: 'gas', kind: 'deadspace' },
          rows: { what: 'Air reaches alveoli that get <b>no blood</b>: wasted breaths. Mostly raises the CO₂ (or the work to keep it normal)', ex: 'PE, low cardiac output, high PEEP / overdistension, COPD (emphysema)', aa: 'Wide (from the V/Q mismatch around it)', o2: 'Partial' } }
      ] }],
    note: 'The A–a gradient splits the causes: a <b>normal</b> gradient with low PaO₂ = hypoventilation or low inspired O₂ (the lungs themselves are fine); a <b>wide</b> gradient = a lung problem (V/Q, shunt, diffusion).'
  };
  D.gascalc = {
    intro: 'Two numbers that turn an ABG into a diagnosis. Try the presets, then move the sliders.',
    tabs: [
      { id: 'aa', label: 'A–a gradient', sub: 'is it the lung?', icon: 'calc', name: 'A–a gradient', unit: 'mmHg', dec: 0,
        formula: 'PAO₂ = FiO₂ × (P<sub>atm</sub> − 47) − PaCO₂ ÷ 0.8 · A–a = PAO₂ − PaO₂ · normal on room air ≈ age ÷ 4 + 4',
        inputs: [{ key: 'fio2', label: 'FiO₂', unit: '%', min: 21, max: 100, step: 1, value: 21 }, { key: 'paco2', label: 'PaCO₂', unit: 'mmHg', min: 20, max: 100, step: 1, value: 72 },
          { key: 'pao2', label: 'PaO₂', unit: 'mmHg', min: 30, max: 500, step: 1, value: 54 }, { key: 'age', label: 'Age', unit: 'years', min: 18, max: 95, step: 1, value: 71 },
          { key: 'patm', label: 'Barometric pressure', unit: 'mmHg (760 = sea level)', min: 500, max: 780, step: 5, value: 760 }],
        calc: function (v) { var pA = v.fio2 / 100 * (v.patm - 47) - v.paco2 / 0.8; return v.pao2 > pA + 5 ? NaN : pA - v.pao2; },
        show: function (v, r) {
          var pA = v.fio2 / 100 * (v.patm - 47) - v.paco2 / 0.8, n = v.age / 4 + 4;
          return 'PAO₂ = ' + (v.fio2 / 100).toFixed(2) + ' × (' + v.patm + ' − 47) − ' + v.paco2 + ' ÷ 0.8 = <b>' + Math.round(pA) + '</b>. A–a = ' + Math.round(pA) + ' − ' + v.pao2 + ' = <b>' + Math.round(r) + '</b>. ' +
            (v.fio2 > 21 ? 'On O₂ the normal gradient rises (up to ~60+ on 100%): judge oxygenation with the P/F instead.' : r <= n ? 'Normal for age ' + v.age + ' (≤ ' + Math.round(n) + ')' + (v.pao2 < 80 ? ': low PaO₂ from <b>hypoventilation</b> or low inspired O₂.' : '.') : 'Wider than normal for age ' + v.age + ' (≈ ' + Math.round(n) + '): a <b>lung</b> problem (V/Q, shunt, diffusion).');
        },
        bands: [{ max: 15, sev: 'normal', label: 'Normal (young adult)', text: 'The lungs exchange gas normally.' }, { max: 25, sev: 'mild', label: 'Normal for older adults', text: 'Rises with age: compare with age ÷ 4 + 4.' }, { sev: 'severe', label: 'Wide', text: 'V/Q mismatch, shunt or diffusion: look in the lung.' }],
        scale: { min: 0, max: 80 },
        presets: [{ label: 'Bed 7 (COPD): 72 / 54, room air', vals: { fio2: 21, paco2: 72, pao2: 54, age: 71, patm: 760 } }, { label: 'Opioid overdose: 70 / 58', vals: { fio2: 21, paco2: 70, pao2: 58, age: 30, patm: 760 } },
          { label: 'Pneumonia: 34 / 52, room air', vals: { fio2: 21, paco2: 34, pao2: 52, age: 54, patm: 760 } }, { label: 'Healthy, mountain top (Patm 500)', vals: { fio2: 21, paco2: 30, pao2: 52, age: 30, patm: 500 } }] },
      { id: 'pf', label: 'P/F ratio', sub: 'how bad?', icon: 'gauge', name: 'P/F ratio', unit: '', dec: 0,
        formula: 'P/F = PaO₂ ÷ FiO₂ (FiO₂ as a decimal) · normal ≈ 400–500',
        inputs: [{ key: 'pao2', label: 'PaO₂', unit: 'mmHg', min: 30, max: 500, step: 1, value: 52 }, { key: 'fio2', label: 'FiO₂', unit: '%', min: 21, max: 100, step: 1, value: 80 }],
        calc: function (v) { return v.pao2 / (v.fio2 / 100); },
        show: function (v, r) { return v.pao2 + ' ÷ ' + (v.fio2 / 100).toFixed(2) + ' = <b>' + Math.round(r) + '</b>.' + (r <= 300 ? ' With bilateral opacities not from the heart and PEEP ≥ 5: ARDS (see the ARDS lesson).' : ''); },
        bands: [{ max: 100.5, sev: 'critical', label: '≤ 100: severe', text: 'Severe hypoxemia: intubation, PEEP, proning if ARDS.' }, { max: 200.5, sev: 'severe', label: '101–200: moderate', text: 'Moderate: high-flow or ventilator support.' }, { max: 300.5, sev: 'moderate', label: '201–300: mild', text: 'Mild impairment.' }, { sev: 'normal', label: '> 300', text: 'Near normal oxygenation.' }],
        scale: { min: 0, max: 500 },
        presets: [{ label: 'Bed 9 on a non-rebreather: 52 / 0.8', vals: { pao2: 52, fio2: 80 } }, { label: 'Bed 9 on high-flow: 58 / 1.0', vals: { pao2: 58, fio2: 100 } }, { label: 'Healthy: 95 on room air', vals: { pao2: 95, fio2: 21 } }] }
    ],
    note: 'P<sub>atm</sub> 760 mmHg at sea level; 47 mmHg = water vapor; 0.8 = respiratory quotient. Teaching formula; some labs report the A–a gradient automatically.'
  };

  /* ---------- 4) ABG lab ---------- */
  D.abg = {
    intro: 'Read every gas the same way, in the same order. Pick a patient, press <b>Next step</b>, and say the answer before you look.',
    start: 'copd', age: 60,
    presets: [
      { id: 'copd', label: 'Bed 7 today', sub: 'COPD', sev: 'severe', paco2: 72, hco3: 30, pao2: 54, fio2: 0.21, text: '<b>Bed 7:</b> COPD, 3 days worse, drowsy, RR 28, room air.' },
      { id: 'acute', label: 'Opioid overdose', sub: 'acute', sev: 'critical', paco2: 60, hco3: 26, pao2: 58, fio2: 0.21, text: 'Post-op day 1, PCA morphine, pinpoint pupils, RR 8, room air.' },
      { id: 'chronic', label: 'Bed 7 at home', sub: 'chronic', sev: 'moderate', paco2: 55, hco3: 30, pao2: 60, fio2: 0.21, text: '<b>Bed 7</b> last month at clinic, feeling well, room air: their usual gas.' },
      { id: 'ralk', label: 'Bed 9', sub: 'pneumonia', sev: 'severe', paco2: 30, hco3: 22, pao2: 52, fio2: 0.8, text: '<b>Bed 9:</b> pneumonia, RR 34, on a non-rebreather (FiO₂ ≈ 0.8).' },
      { id: 'mixed', label: 'Septic, tiring', sub: 'mixed', sev: 'critical', paco2: 55, hco3: 17, pao2: 64, fio2: 0.6, text: 'Septic shock, lactate 6, was breathing 36/min, now 14/min and drowsy.' },
      { id: 'macid', label: 'DKA', sub: 'compensating', sev: 'moderate', paco2: 26, hco3: 12, pao2: 98, fio2: 0.21, text: 'DKA, deep fast breathing (Kussmaul), alert.' },
      { id: 'tired', label: 'DKA, tired', sub: '"normal" CO₂', sev: 'critical', paco2: 40, hco3: 12, pao2: 92, fio2: 0.21, text: 'Same DKA patient 6 h later: breathing slower, drowsy. The PaCO₂ is "normal".' },
      { id: 'malk', label: 'Vomiting', sub: 'alkalosis', sev: 'mild', paco2: 48, hco3: 36, pao2: 80, fio2: 0.21, text: '3 days of vomiting, on furosemide; weak and tired.' }
    ],
    rules: [
      { label: 'Order', text: 'pH → PaCO₂ → HCO₃⁻ → which one matches the pH (primary) → compensation → oxygenation.' },
      { label: 'Normals', text: 'pH 7.35–7.45 · PaCO₂ 35–45 · HCO₃⁻ 22–26 · PaO₂ 80–100.' },
      { label: 'Respiratory acidosis', text: 'Acute: HCO₃⁻ ↑ <b>1</b> per 10 PaCO₂ (pH ↓ ~0.08). Chronic: HCO₃⁻ ↑ <b>3.5–4</b> per 10 (pH ↓ ~0.03). In between = <b>acute-on-chronic</b>.' },
      { label: 'Respiratory alkalosis', text: 'Acute: HCO₃⁻ ↓ 2 per 10. Chronic: ↓ 4–5 per 10.' },
      { label: 'Metabolic acidosis', text: 'Expected PaCO₂ = 1.5 × HCO₃⁻ + 8 (± 2). Higher = the lungs are failing to keep up.' },
      { label: 'Memory hook', text: 'In a <b>respiratory</b> problem the pH and PaCO₂ arrows point <b>opposite</b> ways (CO₂ ↑, pH ↓). In a <b>metabolic</b> problem the pH and HCO₃⁻ arrows point the <b>same</b> way.' }
    ],
    note: 'Compensation rules: Berend 2014 (physiological approach). Compensation never overshoots: a pH on the "wrong" side of 7.40 means a second process. Values are teaching examples; the pH shown is calculated from PaCO₂ and HCO₃⁻.'
  };
  function gasFig(ph, pc, hc, po, f) {
    return '<div class="abg-strip" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div style="--sev:#1971c2"><span>pH</span><b>' + ph.toFixed(2) + '</b></div><div style="--sev:#1971c2"><span>PaCO₂</span><b>' + pc + '</b></div>' +
      '<div style="--sev:#1971c2"><span>HCO₃⁻</span><b>' + hc + '</b></div><div style="--sev:#1971c2"><span>PaO₂</span><b>' + po + '</b><small>' + (f || 'room air') + '</small></div></div>';
  }
  D.abgspot = {
    title: 'Solve it: name the gas', prompt: 'Read it in order (pH, PaCO₂, HCO₃⁻, compensation), then pick.', cols: 2,
    labels: { next: 'Next gas', again: 'New set', done: 'Done', perfect: 'perfect: you can read a gas.', retry: 'right. Run the set again: speed comes with reps.' },
    options: [{ id: 'aRA', label: 'Acute resp. acidosis', sev: 'critical' }, { id: 'cRA', label: 'Chronic (compensated) resp. acidosis', sev: 'moderate' },
      { id: 'acRA', label: 'Acute-on-chronic resp. acidosis', sev: 'severe' }, { id: 'RAlk', label: 'Respiratory alkalosis', sev: 'info' },
      { id: 'MA', label: 'Metabolic acidosis (compensated)', sev: 'severe' }, { id: 'MAlk', label: 'Metabolic alkalosis', sev: 'mild' },
      { id: 'mix', label: 'Mixed resp. + metabolic acidosis', sev: 'critical' }],
    cases: [
      { fig: gasFig(7.26, 60, 26, 62), clues: ['Post-op, PCA opioid, RR 8, pinpoint pupils'], answer: 'aRA', why: 'pH low, PaCO₂ high = respiratory. Expected acute HCO₃⁻ = 24 + 2 = 26: matches. No time to compensate. Naloxone, stimulate, support ventilation.' },
      { fig: gasFig(7.36, 62, 34, 60), clues: ['COPD clinic visit, feels at baseline'], answer: 'cRA', why: 'pH low-normal (acid side), PaCO₂ high, HCO₃⁻ high. Chronic expectation 24 + 3.5–4 × 2.2 ≈ 32–33: fully compensated. Their normal.' },
      { fig: gasFig(7.24, 80, 33, 50), clues: ['COPD, 3 days worse, drowsy'], answer: 'acRA', why: 'Acute would give HCO₃⁻ ≈ 28; chronic ≈ 38–40. It is 33: in between = a chronic retainer with an acute rise on top. BiPAP territory.' },
      { fig: gasFig(7.5, 29, 22, 58), clues: ['Pneumonia, RR 32, anxious'], answer: 'RAlk', why: 'pH high, PaCO₂ low = respiratory alkalosis (acute: HCO₃⁻ down 2 per 10). Hypoxemia drives the fast breathing: a type 1 picture.' },
      { fig: gasFig(7.29, 32, 15, 96), clues: ['Septic, lactate 5, RR 28'], answer: 'MA', why: 'pH low, HCO₃⁻ low = metabolic. Winter: 1.5 × 15 + 8 = 30.5 ± 2 → 28–33. PaCO₂ 32 fits: compensating.' },
      { fig: gasFig(7.16, 52, 18, 70, 'FiO₂ 0.5'), clues: ['Cardiac arrest, just after ROSC'], answer: 'mix', why: 'pH very low; PaCO₂ high (acid) AND HCO₃⁻ low (acid): both point the same way = mixed respiratory + metabolic acidosis.' },
      { fig: gasFig(7.49, 46, 34, 82), clues: ['NG suction 3 days, on furosemide'], answer: 'MAlk', why: 'pH high, HCO₃⁻ high = metabolic alkalosis. Expected PaCO₂ 0.7 × 34 + 21 ≈ 45: appropriate (slower breathing). Replace chloride and potassium.' },
      { fig: gasFig(7.13, 40, 13, 90), clues: ['DKA, drowsy, breathing slower now'], answer: 'mix', why: 'Metabolic acidosis, but Winter expects PaCO₂ 1.5 × 13 + 8 ≈ 26–30. A PaCO₂ of 40 is <b>too high</b>: a respiratory acidosis too. The patient is tiring: call, prepare to support ventilation.' }
    ]
  };

  /* ---------- 5) inside the body ---------- */
  D.vq = {
    intro: 'Every alveolus is a deal between <b>air</b> (V) and <b>blood</b> (Q). Slide the balance. Then press <b>Give 60% O₂</b> at each end.',
    start: 0, o2: 0.6,
    zones: [
      { id: 'shunt', max: -0.92, label: 'Shunt', sev: 'critical', text: 'No air reaches this alveolus: blood leaves as blue as it came in (PO₂ 40). Mixed with good blood, it drags the PaO₂ down.', causes: 'consolidated pneumonia, ARDS, pulmonary edema, collapsed lung (atelectasis), mucus plug.' },
      { id: 'low', max: -0.12, label: 'Low V/Q', sev: 'moderate', text: 'Some air, not enough for the blood flow. Blood leaves partly loaded. <b>The commonest cause of hypoxemia.</b>', causes: 'COPD, asthma, early pneumonia, secretions.' },
      { id: 'match', max: 0.12, label: 'Matched', sev: 'normal', text: 'Air and blood in balance: PO₂ ≈ 100, PCO₂ ≈ 40. O₂ in, CO₂ out.', causes: 'healthy lung.' },
      { id: 'high', max: 0.92, label: 'High V/Q', sev: 'mild', text: 'More air than blood: the little blood is well loaded but much of the breath is wasted.', causes: 'emphysema, low cardiac output, over-distension on the ventilator.' },
      { id: 'dead', max: 1, label: 'Dead space', sev: 'severe', text: 'Air, but no blood: a wasted breath. The CO₂ has nowhere to come from, so the patient must breathe more to keep the PaCO₂ normal. ETCO₂ falls while the PaCO₂ rises.', causes: 'pulmonary embolism, cardiac arrest / very low output, high PEEP.' }
    ],
    note: 'Teaching model of West\'s O₂–CO₂ diagram for a single lung unit (inspired air PO₂ 150, venous blood PO₂ 40 and PCO₂ 46). A real lung is millions of units with a spread of V/Q.'
  };
  D.odc = {
    intro: 'Hemoglobin\'s grip on oxygen changes with the tissue around it. Tap the chips to shift the curve; drag the PaO₂.',
    start: 60,
    shifts: [
      { id: 'temp', label: 'Fever', dir: 'right', d: 4, text: '<b>Fever</b> (and exercising muscle): Hb releases more O₂ where it is needed.' },
      { id: 'acid', label: 'Acidosis (H⁺ ↑)', dir: 'right', d: 4, text: '<b>Acidosis</b> (the Bohr effect): lower pH loosens the grip.' },
      { id: 'co2', label: 'CO₂ ↑', dir: 'right', d: 3, text: '<b>High CO₂</b>: works through the pH and binds Hb directly.' },
      { id: 'dpg', label: '2,3-DPG ↑', dir: 'right', d: 4, text: '<b>2,3-DPG ↑</b> (chronic hypoxemia, anemia, altitude): a long-term adaptation.' },
      { id: 'cold', label: 'Hypothermia', dir: 'left', d: -5, text: '<b>Hypothermia</b> (also targeted temperature management): Hb holds on; the SpO₂ looks good, the tissues get less.' },
      { id: 'alk', label: 'Alkalosis', dir: 'left', d: -4, text: '<b>Alkalosis</b>, e.g. over-ventilation on the vent: tighter grip.' },
      { id: 'bank', label: 'Banked blood (2,3-DPG ↓)', dir: 'left', d: -4, text: '<b>Stored blood</b> is low in 2,3-DPG: a massive transfusion shifts left for a while.' },
      { id: 'cohb', label: 'Carbon monoxide', dir: 'left', d: -6, text: '<b>Carbon monoxide</b> shifts the curve left AND takes O₂\'s seats; the pulse oximeter reads it as normal. Needs co-oximetry and 100% O₂.' }
    ],
    marks: [{ p: 27, label: 'P50: 50%' }, { p: 40, label: '40 → 75% (venous)' }, { p: 60, label: '60 → ≈ 90%' }],
    note: 'Severinghaus equation (normal P50 26.8 mmHg); shifts are illustrative sizes. Memory hook: <b>Right = Release</b> to the tissues; Left = Locked on. Below a PaO₂ of 60 the curve is steep: small falls in PaO₂ cause big falls in SpO₂.'
  };
  D.copdo2 = {
    intro: 'A patient who retains CO₂. Slide the SpO₂ the oxygen is pushing them to, and watch the CO₂.',
    start: 90, target: [88, 92], base: { paco2: 66, hco3: 30 },
    parts: [
      { id: 'vq', label: '1. V/Q gets worse', text: 'Hypoxic vessels in poorly ventilated areas constrict (hypoxic pulmonary vasoconstriction). Extra O₂ opens them: blood flows back to bad alveoli, dead space rises, CO₂ stays in.' },
      { id: 'haldane', label: '2. Haldane effect', text: 'Fully oxygenated Hb carries less CO₂, so CO₂ is pushed off Hb into the plasma: the PaCO₂ rises.' },
      { id: 'drive', label: '3. Breathing falls', text: 'In CO₂ retainers, ventilation falls measurably on high O₂ (Robinson 2000); "loss of hypoxic drive" alone does not explain it.' }
    ],
    texts: {
      low: '<b>Below 88%:</b> hypoxemia is the bigger danger. Give more O₂. <b>Never withhold oxygen</b> from a hypoxemic patient for fear of CO₂.',
      ok: '<b>88–92%:</b> the target for patients at risk of CO₂ retention. Enough O₂ for the tissues, little extra CO₂. Use a <b>Venturi mask</b> (fixed FiO₂) or a low-flow cannula and titrate.',
      high: '<b>Above 92%:</b> the CO₂ climbs, the pH falls, they get sleepy. Turn the O₂ <b>down</b> to 88–92% (do not stop it) and get an ABG.'
    },
    note: 'Teaching model (direction, not exact values). Mechanisms: Robinson 2000; Abdo & Heunks 2012. In a prehospital trial, titrated O₂ (88–92%) cut COPD deaths compared with high-flow O₂ (Austin 2010). Target ranges: BTS 2017.'
  };

  /* ---------- 6) fix it: O₂ ladder, ROX, who goes on what, BiPAP, NIV screen ---------- */
  D.o2ladder = {
    intro: 'Climb only as high as the patient needs. Each rung: how much O₂ it really gives, and when to move up.',
    start: 'nc',
    rungs: [
      { id: 'nc', label: 'Nasal cannula', short: 'Cannula', sub: '1–6 L/min', sev: 'normal', icon: 'lungs', flow: { min: 1, max: 6, step: 1, value: 2 }, fio2: { a: 21, b: 4 }, range: [24, 44],
        text: 'Rule of thumb: about <b>21% + 4% per liter</b>. Mouth breathing and fast breathing dilute it.',
        use: ['Mild hypoxemia, stable breathing', 'COPD: start at 1–2 L/min and titrate to 88–92%'], watch: ['&gt; 6 L/min adds little and dries the nose: move up', 'Humidify above ~4 L/min; check the ears and nares for pressure injury'] },
      { id: 'mask', label: 'Simple face mask', short: 'Simple mask', sub: '5–10 L/min', sev: 'mild', icon: 'mask', flow: { min: 5, max: 10, step: 1, value: 6 }, fio2: { a: 15, b: 4.5 }, range: [40, 60],
        text: 'Needs at least <b>5 L/min</b> to flush exhaled CO₂ out of the mask.',
        use: ['Moderate hypoxemia, short term (e.g., transport)'], watch: ['Never below 5 L/min (rebreathing CO₂)', 'Variable FiO₂: not for CO₂ retainers'] },
      { id: 'venturi', label: 'Venturi mask', short: 'Venturi', sub: 'fixed FiO₂', sev: 'info', icon: 'mask', fio2: { list: [{ v: 24, label: '24%' }, { v: 28, label: '28%' }, { v: 31, label: '31%' }, { v: 35, label: '35%' }, { v: 40, label: '40%' }, { v: 60, label: '60%' }], start: 1 }, range: [24, 60],
        text: 'A jet sucks in room air at a fixed ratio: the FiO₂ stays the same however the patient breathes. Set the O₂ flow printed on the adaptor.',
        use: ['<b>COPD / CO₂ retainers</b>: precise, low FiO₂ (24–28%) to hit 88–92%', 'Patients with variable breathing'], watch: ['Use the flow printed on each adaptor', 'Keep the entrainment ports uncovered (no sheets, no hands)'] },
      { id: 'nrb', label: 'Non-rebreather', short: 'NRB', sub: '10–15 L/min', sev: 'moderate', icon: 'mask', flow: { min: 10, max: 15, step: 1, value: 15 }, fio2: { a: 20, b: 4 }, range: [60, 80],
        text: 'One-way valves + a reservoir bag. The bag must stay at least a third full on inspiration.',
        use: ['Severe hypoxemia, short term: trauma, CO poisoning, bridge to high-flow', 'Preoxygenation if nothing better is ready'], watch: ['Bag collapses = flow too low: turn it up', '<b>Not for CO₂ retainers</b> unless critically hypoxemic (then titrate down fast)', 'Real FiO₂ is lower with a leaky fit'] },
      { id: 'hfnc', label: 'High-flow nasal cannula', short: 'High-flow', sub: 'up to 60 L/min', sev: 'severe', icon: 'lungs', flow: { min: 20, max: 60, step: 5, value: 50 }, fio2: { set: [21, 100, 60] }, range: [21, 100],
        text: 'Heated, humidified gas at a flow higher than the patient\'s own breathing: a <b>precise FiO₂</b>, flushes dead space (lowers CO₂ a little), a little PEEP (≈ 1 cmH₂O per 10 L/min, mouth closed).',
        use: ['<b>Acute hypoxemic failure</b> (pneumonia): preferred over plain O₂ and over NIV (ERS 2022)', 'After extubation in selected patients; preoxygenation and apneic oxygenation'], watch: ['<b>ROX at 2, 6, 12 h</b>: falling = failing', 'Don\'t let it delay a needed intubation', 'Nare and cheek pressure; condensation in the tubing'] },
      { id: 'niv', label: 'NIV: BiPAP / CPAP', short: 'BiPAP', sub: 'IPAP + EPAP', sev: 'critical', icon: 'vent', fio2: { set: [21, 100, 30] }, range: [21, 100],
        text: '<b>BiPAP</b> (IPAP + EPAP) helps ventilation: first choice in hypercapnic COPD. <b>CPAP</b> splints the alveoli open: first choice in cardiogenic pulmonary edema. Try the BiPAP lab below.',
        use: ['COPD exacerbation with pH ≤ 7.35 and PaCO₂ &gt; 45 (BiPAP)', 'Cardiogenic pulmonary edema (CPAP or BiPAP)', 'Obesity hypoventilation; selected immunocompromised'], watch: ['Mask fit, leaks, skin over the nose bridge', 'Gastric distension, vomiting, aspiration', 'ABG at 1–2 h: not better = intubate'] },
      { id: 'ett', label: 'Intubation + ventilator', short: 'Intubate', sub: 'definitive', sev: 'critical', icon: 'vent', fio2: { set: [21, 100, 100] }, range: [21, 100],
        text: 'Protects the airway and takes over the work of breathing. Start at FiO₂ 1.0, then titrate down by SpO₂.',
        use: ['Can\'t protect the airway, failed NIV / high-flow, exhaustion, coma, shock', 'pH &lt; 7.25 not improving on NIV, or getting worse'], watch: ['ETCO₂ confirms the tube', 'Post-intubation hypotension', 'VAP bundle, sedation, daily awakening + breathing trials'] }
    ],
    note: 'FiO₂ values are typical estimates: they vary with breathing pattern and fit. Flows per BTS 2017; FiO₂ values are typical textbook estimates. HFNC per ERS 2022.'
  };
  D.roxcalc = {
    intro: 'On high-flow? Score it at <b>2, 6 and 12 h</b>. The ROX index is quick and bedside.',
    tabs: [
      { id: 'rox', label: 'ROX index', sub: 'HFNC working?', icon: 'calc', name: 'ROX index', unit: '', dec: 2,
        formula: 'ROX = (SpO₂ ÷ FiO₂) ÷ RR · FiO₂ as a decimal',
        inputs: [{ key: 'spo2', label: 'SpO₂', unit: '%', min: 70, max: 100, step: 1, value: 90 }, { key: 'fio2', label: 'FiO₂', unit: '%', min: 21, max: 100, step: 1, value: 60 }, { key: 'rr', label: 'Respiratory rate', unit: '/min', min: 8, max: 50, step: 1, value: 28 },
          { key: 'h', label: 'Hours on high-flow', unit: 'h', min: 1, max: 12, step: 1, value: 2 }],
        calc: function (v) { return (v.spo2 / (v.fio2 / 100)) / v.rr; },
        show: function (v, r) {
          var cut = v.h <= 3 ? 2.85 : v.h <= 8 ? 3.47 : 3.85, at = v.h <= 3 ? 2 : v.h <= 8 ? 6 : 12;
          return (v.spo2 < 88 ? '<b>SpO₂ below target: escalate whatever the ROX.</b> ' : '') + '(' + v.spo2 + ' ÷ ' + (v.fio2 / 100).toFixed(2) + ') ÷ ' + v.rr + ' = <b>' + r.toFixed(2) + '</b>. At about ' + at + ' h: ≥ 4.88 = lower risk of intubation; &lt; ' + cut + ' = high risk of failure' + (r < cut ? ' → <b>this patient: prepare to intubate</b>.' : r >= 4.88 ? ' → reassuring: keep going, re-score.' : ' → grey zone: re-score in 1–2 h, look at the whole patient.') + (v.rr < 12 ? ' A slow RR in a tiring patient is not reassuring.' : '');
        },
        bands: [{ max: 2.85, sev: 'critical', label: '< 2.85: failing', text: 'High risk of HFNC failure at any time point: call, prepare to intubate.' }, { max: 3.85, sev: 'severe', label: '2.85–3.85: at risk', text: 'Below the 6-h (3.47) or 12-h (3.85) cut-offs = high risk at those times.' },
          { max: 4.88, sev: 'moderate', label: '3.85–4.88: grey zone', text: 'Not yet reassuring: re-score in 1–2 h.' }, { sev: 'normal', label: '≥ 4.88: reassuring', text: 'Lower risk of needing intubation.' }],
        scale: { min: 0, max: 10 },
        presets: [{ label: 'Bed 9 at 2 h: 88% / 1.0 / RR 36', vals: { spo2: 88, fio2: 100, rr: 36, h: 2 } }, { label: 'Improving at 6 h: 95% / 0.5 / RR 22', vals: { spo2: 95, fio2: 50, rr: 22, h: 6 } }, { label: 'Grey zone at 12 h: 92% / 0.6 / RR 34', vals: { spo2: 92, fio2: 60, rr: 34, h: 12 } }] }
    ],
    note: 'ROX index: Roca 2019 (pneumonia with acute hypoxemic failure on HFNC). A predictor, not an order: a patient who is exhausted, confused or in shock needs intubation whatever the number.'
  };
  D.who = {
    title: 'Who goes on what?', prompt: 'Pick the BEST next support for each patient.', cols: 3,
    labels: { next: 'Next patient', again: 'New round', perfect: 'perfect: right support, right patient.', retry: 'right. Play again.' },
    options: [{ id: 'nc', label: 'Nasal cannula', icon: 'lungs', sev: 'normal' }, { id: 'venturi', label: 'Venturi mask', icon: 'mask', sev: 'info' }, { id: 'nrb', label: 'Non-rebreather', icon: 'mask', sev: 'moderate' },
      { id: 'hfnc', label: 'High-flow', icon: 'lungs', sev: 'severe' }, { id: 'bipap', label: 'BiPAP', icon: 'vent', sev: 'critical' }, { id: 'ett', label: 'Intubate', icon: 'vent', sev: 'critical' }],
    cases: [
      { clues: ['COPD exacerbation, alert', 'SpO₂ 85% on room air', 'ABG 7.38 / 52 / 50'], answer: 'venturi', why: 'pH normal: no indication for NIV yet. Controlled O₂ (Venturi 24–28%) to 88–92%, nebs, steroid, then repeat the ABG.' },
      { clues: ['COPD exacerbation, rousable', 'ABG 7.27 / 74 after nebs and steroid', 'Can cough and swallow'], answer: 'bipap', why: 'Acute hypercapnic acidosis (pH 7.25–7.35) despite medical treatment = BiPAP, the best-proven NIV indication.' },
      { clues: ['Pneumonia, RR 32', 'SpO₂ 86% on 6 L cannula', 'Alert, no vomiting'], answer: 'hfnc', why: 'Acute hypoxemic failure: high-flow nasal cannula beats plain O₂ and NIV here (ERS 2022). Score the ROX.' },
      { clues: ['Pneumonia on high-flow 60 L, FiO₂ 1.0', 'ROX 2.4 at 2 h', 'Now paradoxical breathing'], answer: 'ett', why: 'HFNC is failing (ROX &lt; 2.85, exhaustion). Delayed intubation after HFNC failure is linked to worse outcomes: intubate.' },
      { clues: ['Post-op day 2, SpO₂ 92% on room air', 'Comfortable, RR 18'], answer: 'nc', why: 'Mild hypoxemia, comfortable: a nasal cannula at 1–2 L/min, incentive spirometry, mobilize.' },
      { clues: ['Smoke inhalation in a house fire', 'Headache, confusion', 'SpO₂ "100%"'], answer: 'nrb', why: 'Suspect carbon monoxide: the SpO₂ lies. 100% O₂ by non-rebreather now, co-oximetry (COHb); watch the airway for burns.' },
      { clues: ['COPD, ABG 7.21 / 88', 'Vomiting, GCS 8'], answer: 'ett', why: 'Can\'t protect the airway and vomiting = NIV is contraindicated. Intubate.' },
      { clues: ['Obese, sleepy after surgery', 'ABG 7.30 / 62', 'Rousable, no vomiting'], answer: 'bipap', why: 'Hypercapnic acidosis from obesity hypoventilation (plus opioids): BiPAP, head of bed up, review opioid doses.' }
    ]
  };
  D.bipap = {
    intro: '<b>IPAP</b> pushes each breath bigger → blows off CO₂. <b>EPAP</b> keeps alveoli open → oxygen (and in COPD helps trigger). The gap between them, the <b>pressure support</b>, is what moves CO₂. Patient: Bed 7, 7.24 / 72.',
    start: { ipap: 12, epap: 5, fio2: 0.24 },
    presets: [{ label: 'Start: 12 / 5', sub: 'PS 7', ipap: 12, epap: 5, fio2: 0.24 }, { label: 'Raise IPAP: 16 / 5', sub: 'PS 11', ipap: 16, epap: 5, fio2: 0.24 }, { label: 'EPAP only: 10 / 8', sub: 'PS 2', ipap: 10, epap: 8, fio2: 0.24 }, { label: 'Too high: 25 / 5', sub: 'stomach', ipap: 25, epap: 5, fio2: 0.35 }],
    base: { paco2: 72, hco3: 30, chronic: 55, vt0: 260, rr0: 30, dead: 150, pao2: 40 },
    target: [88, 92],
    note: 'Teaching model, not physiology: real responses vary. Typical start (local protocols based on BTS/ICS 2016): EPAP 4–5, IPAP 10–15 (12 here, as in the simulator); raise IPAP by 2–5 every 10–30 min toward 20 (up to 30 with expert input) as tolerated; ABG at 1–2 h. To lower CO₂: raise the IPAP (pressure support). To raise O₂: raise the FiO₂ or EPAP. Raising the EPAP alone shrinks the pressure support.'
  };
  D.nivscreen = {
    title: 'Is NIV safe for this patient?',
    prompt: 'A COPD patient has pH 7.26, PaCO₂ 78. Tap every finding that RULES OUT a trial of NIV (go straight to intubation), then Check.',
    labels: { abs: 'No NIV: intubate', rel: 'Caution: NIV only with very close watch', no: 'OK for NIV' },
    items: [
      { text: 'Respiratory arrest / gasping', kind: 'abs', why: 'Needs immediate bag-mask ventilation and intubation.' },
      { text: 'Vomiting, can\'t clear secretions', kind: 'abs', why: 'A mask over a vomiting mouth = aspiration. Can\'t protect the airway.' },
      { text: 'Unresponsive, GCS 7', kind: 'abs', why: 'Can\'t protect the airway. (A drowsy but rousable CO₂ narcosis patient may still get a closely watched trial.)' },
      { text: 'Fresh facial fractures', kind: 'abs', why: 'Mask won\'t seal; risk of pneumocephalus. Also recent upper airway or esophageal surgery.' },
      { text: 'BP 70/40 on norepinephrine', kind: 'abs', why: 'Hemodynamic instability: positive pressure worsens it; intubate in a controlled way.' },
      { text: 'Agitated, pulling the mask off', kind: 'rel', why: 'Uncooperative: coach, try a different mask, consider light sedation (e.g., dexmedetomidine) with close watch. Can\'t tolerate = intubate.' },
      { text: 'Copious secretions but strong cough', kind: 'rel', why: 'Relative: needs frequent breaks for suction.' },
      { text: 'Drowsy but rouses to voice', kind: 'no', why: 'Common in CO₂ narcosis: NIV often wakes them up as the CO₂ falls. Reassess at 1–2 h; worse = intubate.' },
      { text: 'Very short of breath, RR 30', kind: 'no', why: 'That is why NIV is needed.' },
      { text: 'pH 7.26, PaCO₂ 78', kind: 'no', why: 'The indication: acute hypercapnic acidosis (pH ≤ 7.35).' }
    ]
  };

  /* ---------- 7) intubation + ventilator ---------- */
  D.rsi = { steps: [
    { icon: 'warn', title: 'When to intubate', bullets: ['Can\'t protect the airway (GCS ≤ 8, vomiting, no cough / gag)', 'Failing NIV or high-flow: pH falling, ROX low, exhaustion, paradoxical breathing', 'Refractory hypoxemia; shock; expected course (e.g., airway burns)'], warn: 'Don\'t wait for the arrest: a <b>planned</b> intubation is far safer than a crash one.' },
    { icon: 'list', title: 'Prepare (SOAP-ME)', bullets: ['<b>S</b>uction on · <b>O</b>₂ (BVM with PEEP valve, high-flow) · <b>A</b>irway gear (video laryngoscope, bougie, tubes, supraglottic rescue)', '<b>P</b>harmacy: induction, paralytic, push-dose pressor, post-intubation sedation · <b>M</b>onitors on, cycling BP q2–3 min · <b>E</b>TCO₂ ready', 'Two IVs; fluid bolus or pressor ready if MAP low; head up 20–30° (ramped if obese)'] },
    { icon: 'lungs', title: 'Preoxygenate 3–5 min', bullets: ['Non-rebreather at flush rate, or BVM with PEEP, or <b>NIV</b> (best for hypoxemic patients: PREOXI 2024)', 'Target SpO₂ as high as possible; denitrogenate the lungs', '<b>Apneic oxygenation</b>: leave a high-flow / nasal cannula on during the attempt'] },
    { icon: 'syringe', title: 'Induce + paralyze', bullets: ['Induction: <b>etomidate</b> 0.3 mg/kg or <b>ketamine</b> 1–2 mg/kg (lower doses in shock; pressor ready). In the 2025 RSI trial ketamine caused more peri-intubation collapse, with no mortality difference', 'Paralytic: <b>rocuronium</b> 1.2 mg/kg or <b>succinylcholine</b> 1.5 mg/kg (NOT with high K⁺, burns or crush &gt; 24–48 h, neuromuscular disease, malignant hyperthermia)', 'Nurse: give in order, time it, call out SpO₂ and HR; limit attempts'] },
    { icon: 'gauge', title: 'Confirm the tube', bullets: ['<b>Waveform ETCO₂</b>: a sustained square wave over ≥ 6 breaths = in the trachea (the gold standard)', 'Chest rise, breath sounds both sides, none over the stomach, misting', 'Chest x-ray for <b>depth</b> (tip 3–5 cm above the carina), not for trachea vs esophagus; record cm at the teeth'], warn: 'No ETCO₂ waveform = <b>esophageal until proven otherwise</b>. "If in doubt, take it out."' },
    { icon: 'heart', title: 'After the tube', bullets: ['<b>Post-intubation hypotension</b> is common: lost sympathetic drive + sedation + positive pressure. Fluid bolus and/or norepinephrine', 'Start analgesia-first sedation promptly (paralytic outlasts induction drug: awareness risk)', 'OG tube, HOB ≥ 30°, secure the tube, ABG in 20–30 min'] }
  ] };
  D.ventset = [
    { icon: 'vent', sev: 'info', title: 'Mode', big: 'Volume A/C', text: 'Assist-control, volume-targeted: every breath gets the set tidal volume. Pressure control is also common.' },
    { icon: 'calc', sev: 'normal', title: 'Tidal volume', big: '6–8 mL/kg PBW', text: 'By <b>predicted</b> body weight (height + sex), never actual weight. ARDS: 6 mL/kg. Calculator in the <a href="ards.html#vent">ARDS lesson</a>.' },
    { icon: 'clock', sev: 'moderate', title: 'Rate', big: '14–20 /min', text: 'Match the minute ventilation the patient needed before (higher for metabolic acidosis). <b>COPD / asthma:</b> slower rate, long expiration (avoid air trapping, auto-PEEP).' },
    { icon: 'lungs', sev: 'severe', title: 'FiO₂', big: '1.0 → titrate', text: 'Start high, then wean to SpO₂ 92–96% (88–92% in CO₂ retainers) within the first hour.' },
    { icon: 'gauge', sev: 'mild', title: 'PEEP', big: '5 cmH₂O +', text: '5 as a start; higher for hypoxemia (PEEP/FiO₂ table in ARDS). Watch the BP.' },
    { icon: 'flask', sev: 'info', title: 'Check', big: 'ABG 20–30 min', text: 'pH and PaCO₂ guide the rate; plateau pressure ≤ 30; cuff pressure 20–30 cmH₂O; ETCO₂ continuous.' }
  ];
  D.alarms = {
    title: 'Vent alarm sorter: high or low pressure?', prompt: 'What alarm will this cause?', cols: 2,
    labels: { next: 'Next alarm', again: 'Sort again', perfect: 'perfect: you can read the vent.', retry: 'right. Sort again.' },
    options: [{ id: 'high', label: 'High pressure', icon: 'warn', sev: 'critical' }, { id: 'low', label: 'Low pressure / low volume', icon: 'drop', sev: 'info' }],
    cases: [
      { clues: ['Patient biting the tube'], answer: 'high', why: 'Obstruction (O of DOPE): bite block, sedation.' },
      { clues: ['Thick secretions, coarse rhonchi'], answer: 'high', why: 'Obstruction: suction.' },
      { clues: ['Sudden SpO₂ fall, one side silent, BP dropping'], answer: 'high', why: '<b>Pneumothorax</b> (P of DOPE): peak AND plateau up. Off the vent, bag, needle decompression / chest tube.' },
      { clues: ['Wheezing, bronchospasm'], answer: 'high', why: 'Airway resistance: peak up, plateau normal. Bronchodilator.' },
      { clues: ['Coughing, fighting the vent'], answer: 'high', why: 'Dyssynchrony: treat pain / anxiety, check settings.' },
      { clues: ['Kinked tubing under the patient'], answer: 'high', why: 'Equipment (E of DOPE): straighten it.' },
      { clues: ['Circuit disconnected at the tube'], answer: 'low', why: 'Disconnection: reconnect; check every connection.' },
      { clues: ['Gurgling at the mouth, cuff pressure 8'], answer: 'low', why: 'Cuff leak: check cuff pressure (20–30 cmH₂O); tube may have slipped up (Displacement).' },
      { clues: ['Tube now 18 cm at the teeth (was 23)'], answer: 'low', why: '<b>Displacement</b>: the cuff is at or above the cords. Call for help; bag; prepare to re-intubate.' },
      { clues: ['Chest tube with a large air leak'], answer: 'low', why: 'Volume escapes through a bronchopleural fistula: low exhaled volume.' }
    ]
  };
  D.dope = [
    { icon: 'right', sev: 'critical', title: 'D: Displacement', text: 'Tube out or in too far (right mainstem). Check cm at the teeth, ETCO₂ waveform, breath sounds both sides.' },
    { icon: 'block', sev: 'severe', title: 'O: Obstruction', text: 'Secretions, biting, kink, mucus plug. Pass a suction catheter: if it won\'t pass, the tube is blocked.' },
    { icon: 'lungs', sev: 'critical', title: 'P: Pneumothorax', text: 'High pressures, one side silent, falling SpO₂ and BP, tracheal shift (late). Decompress.' },
    { icon: 'vent', sev: 'moderate', title: 'E: Equipment', text: 'Vent, circuit, O₂ supply. <b>Disconnect and bag with 100% O₂</b>: if the patient improves, the problem was the machine.' }
  ];
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    start: 'rsi',   // RSI drugs first: shorter page on phones; the chips show the rest
    groups: [{ id: 'airway', label: 'Open the airways' }, { id: 'rsi', label: 'RSI drugs' }, { id: 'sed', label: 'Sedation + reversal' }],
    items: [
      { id: 'albuterol', group: 'airway', name: 'Albuterol', icon: 'lungs', tag: 'SABA', dose: '2.5 mg nebulized (or 4–8 puffs MDI + spacer) every 20 min × 3, then every 1–4 h',
        give: ['First-line bronchodilator in COPD and asthma exacerbations', 'With ipratropium in the first hours', 'On BiPAP: in-line nebulizer or MDI with an adaptor'],
        hold: ['Tachycardia, new arrhythmia, tremor', '<b>Hypokalemia</b> (shifts K⁺ into cells): check K⁺ with frequent doses', 'Nebulizers driven by O₂ in CO₂ retainers: drive with air + O₂ by cannula, or limit to ~6 min'] },
      { id: 'ipratropium', group: 'airway', name: 'Ipratropium', icon: 'lungs', tag: 'SAMA', dose: '0.5 mg nebulized every 4–6 h (often combined with albuterol)',
        give: ['COPD exacerbation: added to albuterol (GOLD)', 'Dries secretions a little'],
        hold: ['Glaucoma: keep the mist out of the eyes (mask)', 'Urinary retention (prostate)'] },
      { id: 'steroid', group: 'airway', name: 'Prednisone / methylprednisolone', icon: 'pill', tag: 'steroid', dose: 'Prednisone 40 mg PO daily × 5 days (COPD exacerbation); IV methylprednisolone if can\'t swallow',
        give: ['Shortens recovery and improves lung function in COPD exacerbations (GOLD)', 'Oral is as good as IV when the patient can swallow'],
        hold: ['Check glucose (hyperglycemia), mood, infection risk', 'Not for longer than needed in an exacerbation'] },
      { id: 'abx', group: 'airway', name: 'Antibiotics', icon: 'virus', tag: 'cause', dose: 'COPD: when sputum is purulent (+ more dyspnea or volume) or ventilation is needed, 5 days per local guide. Pneumonia: per CAP guideline, within 1 h if septic',
        give: ['Cultures first (blood, sputum) if they don\'t delay the dose', 'Treats the cause of most type 1 failure (pneumonia)'],
        hold: ['Allergies; QT drugs (macrolides, quinolones)', 'Renal dose adjustment'] },
      { id: 'ketamine', group: 'rsi', name: 'Ketamine', icon: 'syringe', tag: 'induction', dose: '1–2 mg/kg IV (reduce the dose in shock)',
        give: ['<b>Bronchodilator</b>; keeps respiratory drive (asthma, COPD)', 'Either ketamine or etomidate is acceptable. In the 2025 RSI trial ketamine caused more peri-intubation hypotension / collapse than etomidate, with no mortality difference'],
        hold: ['Shock: reduce the dose and have a pressor ready (catecholamine-depleted patients drop their BP)', 'Raises HR and BP: caution in ACS, aortic dissection', 'Emergence reactions (treat with a benzodiazepine)'] },
      { id: 'etomidate', group: 'rsi', name: 'Etomidate', icon: 'syringe', tag: 'induction', dose: '0.3 mg/kg IV',
        give: ['Little effect on the BP: less peri-intubation collapse than ketamine in the 2025 RSI trial', 'Fast on, short (3–5 min): start sedation right after'],
        hold: ['Single dose suppresses cortisol briefly (debated in sepsis)', 'Myoclonus; no analgesia'] },
      { id: 'roc', group: 'rsi', name: 'Rocuronium', icon: 'syringe', tag: 'paralytic', dose: '1.2 mg/kg IV for RSI; lasts 45–90 min; reversal: sugammadex',
        give: ['Safe in <b>hyperkalemia</b>, burns, crush, neuromuscular disease', 'Long duration: start sedation + analgesia immediately'],
        hold: ['Paralyzed ≠ sedated: never paralyze without sedation running', 'Long apnea if the airway fails: rescue plan ready'] },
      { id: 'sux', group: 'rsi', name: 'Succinylcholine', icon: 'bolt', tag: 'paralytic', dose: '1.5 mg/kg IV; onset 45–60 s, lasts 6–10 min',
        give: ['Fastest onset, shortest action'],
        hold: ['<b>Hyperkalemia</b> (raises K⁺ ~0.5 mEq/L; much more in the conditions below)', 'Burns or crush injury after 24–48 h, denervation (stroke, spinal cord injury), prolonged immobility, neuromuscular disease', 'History of <b>malignant hyperthermia</b>; bradycardia (especially repeat doses)'] },
      { id: 'propofol', group: 'sed', name: 'Propofol', icon: 'drop', tag: 'sedation', dose: '5–50 mcg/kg/min; titrate to RASS goal (often −2 to 0)',
        give: ['Fast on and off: daily awakening trials', 'Analgesia first (fentanyl), then propofol'],
        hold: ['<b>Hypotension</b> (common after intubation)', 'Triglycerides, pancreatitis; lipid calories', 'Propofol infusion syndrome (high dose, long use): acidosis, rhabdo, arrhythmia'] },
      { id: 'dex', group: 'sed', name: 'Dexmedetomidine', icon: 'drop', tag: 'sedation', dose: '0.2–1.5 mcg/kg/h (no bolus in the unstable)',
        give: ['<b>No respiratory depression</b>: can be used carefully on NIV for an anxious patient', 'Arousable, cooperative sedation; less delirium'],
        hold: ['Bradycardia, heart block, hypotension', 'Not for deep sedation (paralysis)'] },
      { id: 'naloxone', group: 'sed', name: 'Naloxone', icon: 'syringe', tag: 'opioid reversal', dose: '0.04–0.4 mg IV, repeat every 2–3 min to an RR ≥ 10 (larger doses in overdose without opioid dependence)',
        give: ['Opioid-induced hypoventilation (RR low, pinpoint pupils, high CO₂)', 'Support ventilation (BVM) while it works'],
        hold: ['Lasts shorter than many opioids: watch for re-sedation; infusion may be needed', 'Large doses in opioid-dependent patients: withdrawal, pain crisis, pulmonary edema'] },
      { id: 'flumazenil', group: 'sed', name: 'Flumazenil', icon: 'syringe', tag: 'rarely', dose: '0.2 mg IV over 30 s, repeat to 1 mg',
        give: ['Procedural benzodiazepine over-sedation in a patient not on long-term benzodiazepines'],
        hold: ['<b>Seizures</b> in chronic benzodiazepine users, seizure disorders, tricyclic overdose', 'Short-acting: re-sedation'] }
    ]
  };

  /* ---------- 8) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'o2', label: 'On oxygen' }, { id: 'niv', label: 'On NIV / high-flow' }, { id: 'vent', label: 'After the tube' }],
    items: [
      { group: 'o2', icon: 'brain', label: 'CO₂ narcosis', when: 'COPD on too much O₂', sev: 'critical',
        signs: ['SpO₂ &gt; 92% in a known CO₂ retainer', 'New drowsiness, headache, flushed warm skin, asterixis', 'RR slowing, "peaceful" patient'],
        do: ['Turn the O₂ <b>down</b> to 88–92% (never off)', 'ABG now; BiPAP if pH &lt; 7.35', 'Hold sedatives and opioids'] },
      { group: 'o2', icon: 'warn', label: 'Tiring out', when: 'Any distress', sev: 'critical',
        signs: ['RR falling without other improvement', 'Paradoxical (belly-in) breathing, can\'t speak', 'Rising PaCO₂ in a hypoxemic patient ("normal" CO₂ at RR 35)'],
        do: ['Call the provider / rapid response now', 'Prepare for NIV or intubation', 'Stay at the bedside'] },
      { group: 'niv', icon: 'flask', label: 'BiPAP not working', when: 'ABG at 1–2 h', sev: 'critical',
        signs: ['PaCO₂ the same or higher, pH falling', 'Worsening mental status', 'RR still &gt; 30'],
        do: ['Check fit, leaks, settings, synchrony', 'Notify: pH &lt; 7.25 or falling = intubate', 'Don\'t let NIV become a delay'] },
      { group: 'niv', icon: 'lungs', label: 'High-flow failing', when: 'ROX at 2, 6, 12 h', sev: 'severe',
        signs: ['ROX &lt; 2.85 (2 h) / 3.47 (6 h) / 3.85 (12 h)', 'FiO₂ climbing, SpO₂ falling', 'Exhaustion, new confusion'],
        do: ['Notify; prepare for a <b>planned</b> intubation', 'Keep the high-flow on for preoxygenation'] },
      { group: 'niv', icon: 'drop', label: 'Vomiting · aspiration', when: 'Full-face mask', sev: 'severe',
        signs: ['Nausea, retching, a tight distended belly (air in the stomach)', 'New coarse crackles, falling SpO₂'],
        do: ['Remove the mask, suction, turn to the side', 'Lower the IPAP if &gt; 20; antiemetic; NG per order', 'Reassess: can\'t protect the airway = intubate'] },
      { group: 'niv', icon: 'face', label: 'Skin breakdown', when: 'Mask on for hours', sev: 'moderate',
        signs: ['Red or broken skin on the nose bridge, cheeks, ears', 'Eye irritation from leaks'],
        do: ['Protective dressing on the nose bridge early', 'Right mask size; rotate interfaces; scheduled breaks', 'Mouth care and fluids'] },
      { group: 'vent', icon: 'heart', label: 'Post-intubation hypotension', when: 'First 30 min', sev: 'critical',
        signs: ['SBP &lt; 90, MAP &lt; 65 after induction', 'Worse with high PEEP, air trapping (COPD)'],
        do: ['Fluid bolus and/or norepinephrine', 'COPD: disconnect briefly to let trapped air out, slow the rate', 'Check for tension pneumothorax'] },
      { group: 'vent', icon: 'gauge', label: 'Tube not confirmed', when: 'Any doubt', sev: 'critical',
        signs: ['No ETCO₂ waveform or a fading one', 'Gurgling over the stomach, SpO₂ falling'],
        do: ['Esophageal until proven otherwise: <b>take it out</b>, bag, re-intubate', 'Never rely on breath sounds or the x-ray alone'] },
      { group: 'vent', icon: 'vent', label: 'Sudden high-pressure alarm', when: 'With SpO₂ falling', sev: 'critical',
        signs: ['Peak pressure up, SpO₂ and BP down', 'One side not moving'],
        do: ['Off the vent, bag with 100% O₂: <b>DOPE</b>', 'Suction; check the tube depth; decompress if pneumothorax'] }
    ]
  };

  /* ---------- 9) guided simulator ----------
   * Deterministic teaching model. A) COPD with acute-on-chronic hypercapnic failure (GOLD 2026, BTS/ICS 2016, ERS/ATS 2017,
   * BTS 2017): Venturi 28% to SpO₂ 88–92% → albuterol + ipratropium, prednisone, antibiotics → BiPAP → lower FiO₂ when SpO₂ > 92 →
   * ABG at 1 h improving → skin protection + aspiration precautions. Wrong: NRB / 6 L cannula (CO₂ narcosis), lorazepam, waiting.
   * B) Pneumonia with type 1 failure (ERS 2022 HFNC, Roca 2019 ROX, DAS 2018, PREOXI 2024, RSI trial 2025): HFNC (vomited once: no BiPAP) →
   * cultures + antibiotics → ROX at 2 h = 2.4 → preoxygenate + set up → etomidate + rocuronium (K⁺ 6.1: no succinylcholine) →
   * waveform ETCO₂ → post-intubation hypotension (fluid / norepinephrine) → VT 6–8 mL/kg PBW → analgesia-first sedation + OG / HOB.
   * Wrong choices: patient unchanged in guided mode (engine rule); applied in free play. */
  var PBW_B = 70.6;
  function now(st) { return 'SpO₂ ' + Math.round(st.spo2) + '%, RR ' + Math.round(st.rr) + ', HR ' + Math.round(st.hr) + ', BP ' + Math.round(st.sbp) + '/' + Math.round(st.dbp); }
  function gas(st) { return st.ph.toFixed(2) + ' / ' + Math.round(st.paco2) + ' / ' + Math.round(st.pao2) + ' (HCO₃⁻ ' + st.hco3 + ')'; }
  function setCO2(st, pc) { st.paco2 = Math.round(pc); st.ph = hh(st.paco2, st.hco3); }
  function spo2Of(po) { var p = Math.max(1, po); return 100 / (23400 / (p * p * p + 150 * p) + 1); }
  function setPO2(st, po) { st.pao2 = Math.round(po); st.spo2 = Math.round(spo2Of(po)); }
  function settle(st) {
    var c = kit().clamp;
    st.sbp = c(st.sbp, 50, 190); st.dbp = c(st.dbp, 28, 110); if (st.dbp > st.sbp - 15) st.dbp = st.sbp - 15;
    st.hr = c(st.hr, 40, 160); st.rr = c(st.rr, 6, 44); st.spo2 = c(st.spo2, 60, 100); st.paco2 = c(st.paco2, 25, 120);
    if (st.scn === 'a') st.mental = st.intub ? 3 : st.paco2 >= 95 ? 3 : st.paco2 >= 80 ? 2 : st.paco2 >= 64 ? 1 : 0;
    else st.mental = st.intub ? 3 : st.spo2 < 82 ? 2 : 1;
  }
  function reassess(st) {
    if (st.scn === 'a') return 'Reassessed: ' + now(st) + '. ' + (st.intub ? 'Intubated, sedated; chest rising both sides.' : st.mental >= 3 ? '<b>Rouses only to a firm shake</b>, warm flushed hands, coarse flap.' : st.mental >= 2 ? 'Drowsy, slurred answers, asterixis.' : st.mental === 1 ? 'Drowsy but answers; accessory muscles, wheeze.' : 'Awake, talking in sentences, less wheeze.') + (st.niv ? ' Mask sealing, small leak.' : '');
    return 'Reassessed: ' + now(st) + '. ' + (st.intub ? 'Intubated: chest rising both sides' + (st.conf ? ', ETCO₂ waveform present.' : '.') : st.tired ? '<b>Paradoxical breathing, 2-word answers, sweating.</b>' : 'Frightened, tripod, crackles and bronchial breathing right base.');
  }
  var WRONG_A = {
    nrb: 'A non-rebreather (FiO₂ ≈ 0.8) drives their SpO₂ to 99%: V/Q worsens, Haldane effect, the CO₂ climbs and they get sleepier. Controlled O₂: <b>Venturi 24–28%</b> to 88–92%.',
    nc6: '6 L/min gives an unpredictable FiO₂ of ~45%: SpO₂ 97% in a CO₂ retainer = CO₂ narcosis. Use a <b>Venturi</b> mask and titrate to 88–92%.',
    lorazepam: 'A sedative in a drowsy patient with a PaCO₂ of 72 slows the breathing further: respiratory arrest. Anxiety here is from the CO₂ and the work of breathing: treat those.',
    wait: 'pH 7.24 is an emergency: waiting 4 h lets the CO₂ climb. Act now.',
    intubate: function (st) { return st.mental >= 3 || st.ph < 7.15 ? 'Almost: but first the step being asked.' : 'They are rousable, can cough and has no contraindication: <b>BiPAP first</b> (it avoids intubation in most COPD patients). Intubate if it fails.'; },
    abg: function (st) { return st.niv ? 'Too early: give the BiPAP and the O₂ change time to work; the ABG comes at 1 h.' : 'You already have a gas: 7.24 / 72. Act on it first.'; },
    hfnc: 'High-flow can be tried in hypercapnic COPD only when NIV is not tolerated. With pH 7.24 the proven first choice is <b>BiPAP</b>.'
  };
  var STEPS_A = [
    { id: 'o2', label: 'Controlled O₂', accept: ['venturi'], ok: ['assess'],
      cue: function (st) { return '71-year-old with severe COPD, 3 days worse; took the cannula off. Drowsy but answers. ' + now(st) + ' on room air. ABG ' + gas(st) + '.'; },
      ask: 'Oxygen first: which device?',
      why: '<b>Venturi 28%</b>: a fixed FiO₂ that will not overshoot. Target SpO₂ <b>88–92%</b> (BTS 2017, GOLD).' },
    { id: 'meds', label: 'Open the airways', all: ['nebs', 'steroid', 'abx'], ok: ['assess'],
      cue: function (st) { return 'On Venturi 28%: ' + now(st) + '. Wheeze both sides, green sputum.'; },
      ask: 'Treat the exacerbation: what three things?',
      why: { nebs: 'Albuterol 2.5 mg + ipratropium 0.5 mg nebulized (driven by air, O₂ by cannula to keep 88–92%).', steroid: 'Prednisone 40 mg PO (× 5 days): faster recovery.', abx: 'Purulent sputum + needs ventilatory support = antibiotics.' } },
    { id: 'niv', label: 'Ventilate', accept: ['bipap'], ok: ['assess'],
      cue: function (st) { return 'After nebs: still drowsy, rousable, coughing. ' + now(st) + '. Repeat ABG ' + gas(st) + '.'; },
      ask: 'pH still below 7.35 with a high CO₂. Next?',
      why: '<b>BiPAP</b> (e.g., IPAP 12 → up to 20, EPAP 5, FiO₂ to 88–92%): bigger breaths blow off CO₂. pH 7.25–7.35 with hypercapnia = the best-proven NIV indication.' },
    { id: 'titrate', label: 'Fine-tune O₂', accept: ['fio2down'], ok: ['assess', 'ipapup'],
      cue: function (st) { return 'On BiPAP 15/5, FiO₂ 0.30: ' + now(st) + '. Mask fits.'; },
      ask: 'The SpO₂ is 95%. Anything to change?',
      why: '<b>Lower the FiO₂</b> to bring the SpO₂ back to 88–92%: above 92% the CO₂ can climb again.',
      okWhy: { ipapup: 'IPAP raised to 18: more pressure support. Fine, but the SpO₂ is the problem now.' } },
    { id: 'abg1h', label: 'Recheck', accept: ['abg'], ok: ['assess'],
      cue: function (st) { return 'One hour on BiPAP. ' + now(st) + '. More awake.'; },
      ask: 'How do you know it is working?',
      why: function (st) { return '<b>ABG at 1 h:</b> ' + gas(st) + '. pH up, CO₂ down = NIV is working. Not better at 1–2 h (or worse) = intubate.'; } },
    { id: 'protect', label: 'Prevent harm', all: ['skin', 'hob'],
      cue: function (st) { return 'Improving on BiPAP: ' + now(st) + '. They will need it for hours.'; },
      ask: 'What do you protect against now?',
      why: { skin: 'Nose-bridge dressing, right mask size, planned breaks: pressure injury is common.', hob: 'HOB ≥ 30°, watch for gastric distension and vomiting; nothing by mouth while on the full mask; mouth care.' } }
  ];
  var WRONG_B = {
    bipapB: 'He vomited 20 min ago and is nauseated: a full-face mask risks aspiration. And for de novo hypoxemic failure (pneumonia) <b>high-flow</b> is preferred over NIV (ERS 2022).',
    wait: function (st) { return st.roxDone ? 'ROX 2.4 at 2 h, now paradoxical breathing: waiting = a crash intubation later. <b>Prepare to intubate now.</b>' : 'Too early to judge: but don\'t just wait; do the step being asked.'; },
    rsiSux: 'K⁺ is <b>6.1</b>: succinylcholine raises K⁺ further (arrhythmia, arrest). Use <b>rocuronium</b> 1.2 mg/kg.',
    rsiRoc: function (st) { return st.preox ? 'Almost: but finish getting ready first.' : 'Not yet: <b>preoxygenate and set up</b> first, or he desaturates during the attempt.'; },
    cxr: function (st) { return st.intub && !st.conf ? '<b>Waveform ETCO₂ first</b>: the x-ray shows depth, not whether the tube is in the trachea.' : 'Not now.'; },
    vtBig: 'VT 700 mL = 9.9 mL/kg PBW: volutrauma. Use <b>6–8 mL/kg PBW</b> (≈ 420–560 mL for 175 cm).',
    sedate: function (st) { return kit().map(st) < 65 ? 'MAP is below 65: propofol now drops it further. <b>Fix the BP first.</b>' : 'Almost: first the step being asked.'; },
    nrb: 'He is already on a non-rebreather at 84%: escalate.'
  };
  var STEPS_B = [
    { id: 'hfnc', label: 'Escalate O₂', accept: ['hfnc'], ok: ['assess'],
      cue: function (st) { return '54-year-old man, right lower lobe pneumonia. ' + now(st) + ' on a non-rebreather. Alert, frightened; vomited once 20 min ago. ABG ' + gas(st) + '.'; },
      ask: 'Which support next?',
      why: '<b>High-flow nasal cannula</b> 60 L/min, FiO₂ 1.0: preferred for acute hypoxemic failure; no mask over a vomiting mouth.' },
    { id: 'cause', label: 'Treat the cause', all: ['cultures', 'abx'], ok: ['assess', 'labs'],
      cue: function (st) { return 'On high-flow: ' + now(st) + '. Temp 39.2 °C, lactate 2.8.'; },
      ask: 'What treats the cause?',
      why: { cultures: 'Blood cultures × 2 and sputum, before the antibiotic (without delaying it).', abx: 'Community-acquired pneumonia regimen per protocol, within 1 h (sepsis).' },
      okWhy: { labs: 'Labs: K⁺ 6.1 (AKI, creatinine 2.3), lactate 2.8, WBC 19.' } },
    { id: 'rox', label: 'Score HFNC', accept: ['rox'], ok: ['assess', 'labs'],
      cue: function (st) { return '2 hours on high-flow. ' + now(st) + ' on FiO₂ 1.0. Sweating.'; },
      ask: 'Is the high-flow working?',
      why: 'ROX = (88 ÷ 1.0) ÷ 36 = <b>2.4</b>: below 2.85 at 2 h = high risk of failure. Plus paradoxical breathing: time to intubate, <b>planned</b>.' },
    { id: 'prep', label: 'Get ready', all: ['preox', 'setup'], ok: ['labs'],
      cue: function (st) { return 'Team called for intubation. ' + now(st) + '.'; },
      ask: 'Before any drug is pushed?',
      why: { preox: 'Preoxygenate 3–5 min: keep high-flow on (apneic oxygenation) + BVM with PEEP valve, or NIV. Head up 30°.', setup: 'Suction, video laryngoscope, bougie, tubes, ETCO₂, push-dose pressor, fluid; BP cycling q2 min.' } },
    { id: 'rsi', label: 'RSI', accept: ['rsiRoc'], ok: ['labs'],
      cue: function (st) { return 'Ready. ' + now(st) + '. K⁺ 6.1. BP soft.'; },
      ask: 'Which RSI drugs?',
      why: '<b>Etomidate 0.3 mg/kg</b> (or ketamine; in the 2025 RSI trial ketamine caused more peri-intubation collapse) + <b>rocuronium 1.2 mg/kg</b>: the K⁺ of 6.1 drives the paralytic choice. Tube in on the first pass.' },
    { id: 'confirm', label: 'Confirm', accept: ['etco2'],
      cue: function (st) { return 'Tube in. ' + now(st) + '.'; },
      ask: 'How do you confirm it is in the trachea?',
      why: '<b>Waveform capnography</b>: a square wave, ETCO₂ 38 over 6 breaths. Breath sounds both sides; 23 cm at the teeth. Chest x-ray next for depth.' },
    { id: 'bp', label: 'Hold the BP', accept: ['bolus', 'norepi'], ok: ['bolus', 'norepi', 'assess'],
      cue: function (st) { return '5 min after intubation: ' + now(st) + ' (MAP ' + kit().map(st) + ').'; },
      ask: 'The BP has fallen. Now?',
      why: function (st, d, g, id) { return id === 'norepi' ? '<b>Norepinephrine</b>: post-intubation hypotension (lost sympathetic drive, sedation, positive pressure, sepsis). A fluid bolus is fine too.' : '<b>500 mL bolus</b>: post-intubation hypotension. If the MAP stays &lt; 65, norepinephrine.'; } },
    { id: 'vent', label: 'Set the vent', accept: ['ventset'],
      cue: function (st) { return 'MAP ' + kit().map(st) + '. RT asks for settings. 175 cm male (PBW 70.6 kg).'; },
      ask: 'Initial ventilator settings?',
      why: '<b>VC-AC, VT 420 (6 mL/kg PBW), RR 22, PEEP 8, FiO₂ 1.0</b> then titrate to SpO₂ 92–96%. ABG in 30 min; plateau ≤ 30.' },
    { id: 'after', label: 'Settle in', all: ['sedate', 'og'],
      cue: function (st) { return 'On the vent: ' + now(st) + '. The rocuronium will last ~1 h.'; },
      ask: 'What does he need now?',
      why: { sedate: 'Analgesia-first: fentanyl, then propofol to RASS −2 to 0 (deeper only while paralyzed). Never paralyzed without sedation.', og: 'OG tube, HOB ≥ 30°, tube secured, chest x-ray: tip 4 cm above the carina.' } }
  ];
  D.sim = {
    ranges: RANGES,
    monitor: { extras: [FIO2_TILE, PH_TILE, CO2_TILE, PO2_TILE], title: 'Respiratory failure simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Respiratory failure simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'COPD: CO₂ rising', sub: 'type 2', bag: 'NS', start: '71-year-old with COPD: drowsy, RR 28, SpO₂ 86% on room air, ABG 7.24 / 72 / 54.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (st) { return '<b>ABG ' + gas(st) + ', SpO₂ ' + Math.round(st.spo2) + '%.</b> <b>Take-home:</b> controlled O₂ to 88–92% (Venturi), bronchodilators + steroid + antibiotic, BiPAP for pH &lt; 7.35, keep the SpO₂ from creeping above 92%, ABG at 1–2 h; not better = intubate.'; } },
      { id: 'b', label: 'Pneumonia: failing HFNC', sub: 'type 1', bag: 'NS', start: '54-year-old man with pneumonia: RR 34, SpO₂ 84% on a non-rebreather, ABG 7.49 / 30 / 52.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (st) { return '<b>' + now(st) + ', MAP ' + kit().map(st) + '.</b> <b>Take-home:</b> high-flow for hypoxemic failure, treat the cause, ROX at 2 h; failing = planned intubation: preoxygenate, the right drugs (no succinylcholine with high K⁺), waveform ETCO₂, treat post-intubation hypotension, VT 6–8 mL/kg PBW.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Reassess: mental status, work of breathing', short: 'reassess', icon: 'steth', kind: 'test' },
      { id: 'abg', label: 'ABG', short: 'ABG', icon: 'flask', kind: 'test', only: ['a'] },
      { id: 'venturi', label: 'Venturi mask 28%', short: 'Venturi 28%', icon: 'mask', kind: 'key', only: ['a'], enabled: function (s) { return s.dev !== 'venturi' && !s.niv && !s.intub; } },
      { id: 'nc6', label: 'Nasal cannula 6 L/min', short: 'cannula 6 L', icon: 'lungs', kind: 'key', only: ['a'], enabled: function (s) { return !s.niv && !s.intub; } },
      { id: 'nrb', label: 'Non-rebreather 15 L/min', short: 'non-rebreather', icon: 'mask', kind: 'key', enabled: function (s) { return s.dev !== 'nrb' && !s.niv && !s.intub; } },
      { id: 'nebs', label: 'Albuterol + ipratropium nebs', short: 'nebs', icon: 'lungs', kind: 'blood', only: ['a'], enabled: function (s) { return !s.nebs; } },
      { id: 'steroid', label: 'Prednisone 40 mg PO', short: 'prednisone', icon: 'pill', kind: 'blood', only: ['a'], enabled: function (s) { return !s.steroid; } },
      { id: 'abx', label: 'Antibiotics', short: 'antibiotics', icon: 'syringe', kind: 'blood', enabled: function (s) { return !s.abx; } },
      { id: 'lorazepam', label: 'Lorazepam 1 mg IV for anxiety', short: 'lorazepam', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'bipap', label: 'BiPAP 12/5, FiO₂ 0.30', short: 'BiPAP', icon: 'vent', kind: 'key', only: ['a'], enabled: function (s) { return !s.niv && !s.intub; } },
      { id: 'hfnc', label: 'High-flow nasal cannula 60 L, FiO₂ 1.0', short: 'high-flow', icon: 'lungs', kind: 'key', enabled: function (s) { return !s.hfnc && !s.intub; } },
      { id: 'ipapup', label: 'Raise IPAP to 18', short: 'IPAP 18', icon: 'vent', kind: 'test', only: ['a'], enabled: function (s) { return s.niv && !s.ipapUp; } },
      { id: 'fio2down', label: 'Lower FiO₂ (SpO₂ 88–92%)', short: 'FiO₂ down', icon: 'gauge', kind: 'test', only: ['a'], enabled: function (s) { return s.niv && !s.fio2Down; } },
      { id: 'skin', label: 'Nose-bridge dressing, mask fit, breaks', short: 'skin care', icon: 'face', kind: 'test', only: ['a'], enabled: function (s) { return !s.skin; } },
      { id: 'hob', label: 'HOB ≥ 30°, aspiration precautions', short: 'HOB 30°', icon: 'bed', kind: 'test', only: ['a'], enabled: function (s) { return !s.hob; } },
      { id: 'intubate', label: 'Intubate', short: 'intubate', icon: 'vent', kind: 'key', only: ['a'], enabled: function (s) { return !s.intub; } },
      { id: 'wait', label: 'Recheck in 2–4 h', short: 'wait', icon: 'clock', kind: 'test' },
      { id: 'bipapB', label: 'BiPAP full-face mask', short: 'BiPAP', icon: 'vent', kind: 'key', only: ['b'], enabled: function (s) { return !s.intub; } },
      { id: 'cultures', label: 'Blood + sputum cultures', short: 'cultures', icon: 'flask', kind: 'test', only: ['b'], enabled: function (s) { return !s.cult; } },
      { id: 'labs', label: 'Labs: BMP, lactate, CBC', short: 'labs', icon: 'flask', kind: 'test', only: ['b'] },
      { id: 'rox', label: 'Calculate the ROX index', short: 'ROX', icon: 'calc', kind: 'test', only: ['b'], enabled: function (s) { return s.hfnc && !s.intub; } },
      { id: 'preox', label: 'Preoxygenate (HFNC on + BVM with PEEP)', short: 'preoxygenate', icon: 'lungs', kind: 'test', only: ['b'], enabled: function (s) { return !s.preox && !s.intub; } },
      { id: 'setup', label: 'Set up: suction, VL, ETCO₂, push-dose pressor', short: 'set up', icon: 'list', kind: 'test', only: ['b'], enabled: function (s) { return !s.setup && !s.intub; } },
      { id: 'rsiRoc', label: 'RSI: etomidate + rocuronium', short: 'etomidate + rocuronium', icon: 'syringe', kind: 'key', only: ['b'], enabled: function (s) { return !s.intub; } },
      { id: 'rsiSux', label: 'RSI: etomidate + succinylcholine', short: 'etomidate + succinylcholine', icon: 'bolt', kind: 'key', only: ['b'], enabled: function (s) { return !s.intub; } },
      { id: 'etco2', label: 'Waveform ETCO₂ + breath sounds', short: 'ETCO₂', icon: 'gauge', kind: 'test', only: ['b'], enabled: function (s) { return s.intub && !s.conf; } },
      { id: 'cxr', label: 'Chest x-ray', short: 'chest x-ray', icon: 'search', kind: 'test', only: ['b'] },
      { id: 'bolus', label: 'Fluid bolus 500 mL', short: '500 mL', icon: 'drop', kind: 'fluid', only: ['b'] },
      { id: 'norepi', label: 'Norepinephrine to MAP ≥ 65', short: 'norepinephrine', icon: 'syringe', kind: 'blood', only: ['b'], enabled: function (s) { return !s.ne; } },
      { id: 'ventset', label: 'Vent: VT 420, RR 22, PEEP 8, FiO₂ 1.0', short: 'VT 420', icon: 'vent', kind: 'test', only: ['b'], enabled: function (s) { return s.intub && !s.vent; } },
      { id: 'vtBig', label: 'Vent: VT 700, RR 14, PEEP 5', short: 'VT 700', icon: 'vent', kind: 'test', only: ['b'], enabled: function (s) { return s.intub && !s.vent; } },
      { id: 'sedate', label: 'Fentanyl + propofol infusion', short: 'fentanyl + propofol', icon: 'drop', kind: 'blood', only: ['b'], enabled: function (s) { return s.intub && !s.sed; } },
      { id: 'og', label: 'OG tube, HOB 30°, secure tube', short: 'OG + HOB', icon: 'bed', kind: 'test', only: ['b'], enabled: function (s) { return s.intub && !s.og; } }
    ],
    init: function (s) {
      var st = s.id === 'a' ?
        { scn: 'a', hr: 112, sbp: 154, dbp: 88, rr: 28, spo2: 86, pao2: 54, paco2: 72, hco3: 30, ph: 7.24, fio2: 0.21, dev: '' } :
        { scn: 'b', hr: 124, sbp: 108, dbp: 64, rr: 34, spo2: 84, pao2: 52, paco2: 30, hco3: 22, ph: 7.49, fio2: 0.8, dev: 'nrb' };
      Object.assign(st, { t: 0, nebs: false, steroid: false, abx: false, niv: false, hfnc: false, intub: false, ipapUp: false, fio2Down: false, skin: false, hob: false, harm: false, abgN: 0,
        cult: false, roxDone: false, tired: false, preox: false, setup: false, conf: false, ne: false, fluid: 0, vent: false, sed: false, og: false, vtBig: false, lorazepam: false, arrest: false });
      settle(st);
      return st;
    },
    act: function (st, id) {
      var a = st.scn === 'a', msg = '', sev = 'info';
      var T = { assess: 2, abg: 15, venturi: 3, nc6: 2, nrb: 2, nebs: 20, steroid: 5, abx: 10, lorazepam: 5, bipap: 15, hfnc: 10, ipapup: 5, fio2down: 3, skin: 5, hob: 2, intubate: 20, wait: 120,
        bipapB: 10, cultures: 10, labs: 15, rox: 2, preox: 5, setup: 5, rsiRoc: 5, rsiSux: 5, etco2: 1, cxr: 20, bolus: 10, norepi: 5, ventset: 5, vtBig: 5, sedate: 5, og: 10 };
      st.t += T[id] || 2;
      if (id === 'assess') { msg = reassess(st); sev = st.mental >= 2 || st.tired ? 'severe' : 'info'; }
      else if (id === 'abg') {
        st.abgN += 1;
        if (st.niv && !st.intub) { st.t = Math.max(st.t, st.nivT + 60); if (!st.lorazepam && st.dev !== 'nrb' && st.dev !== 'nc6') setCO2(st, st.ipapUp ? 58 : 61); }
        msg = 'ABG' + (st.niv ? ' at 1 h on BiPAP' : '') + ': <b>' + gas(st) + '</b>' + (st.ph >= 7.3 && st.niv ? ': improving.' : st.ph < 7.25 ? ': getting worse.' : '.');
        sev = st.ph < 7.25 ? 'critical' : st.ph < 7.35 ? 'severe' : 'normal';
      } else if (id === 'venturi') { st.dev = 'venturi'; st.fio2 = 0.28; setPO2(st, 58); msg = 'Venturi 28%: ' + now(st) + '. On target.'; sev = 'normal'; }
      else if (id === 'nc6') { st.dev = 'nc6'; st.fio2 = 0.44; st.harm = true; setPO2(st, 92); setCO2(st, st.paco2 + 14); st.rr -= 10; msg = 'Cannula 6 L: SpO₂ ' + st.spo2 + '% … then they go quiet. ABG ' + gas(st) + ': <b>CO₂ narcosis</b>.'; sev = 'critical'; }
      else if (id === 'nrb' && !a && st.hfnc) { st.harm = true; msg = 'Stepping down from high-flow to a non-rebreather lowers the FiO₂ and the flow: <b>escalate, don\'t de-escalate</b>. ' + now(st) + ' (still on high-flow).'; sev = 'severe'; }
      else if (id === 'nrb') {
        st.dev = 'nrb'; st.fio2 = 0.8;
        if (a) { st.harm = true; setPO2(st, 160); setCO2(st, st.paco2 + 16); st.rr -= 10; msg = 'Non-rebreather: SpO₂ ' + st.spo2 + '%. 30 min later they are hard to rouse: ABG ' + gas(st) + '. <b>CO₂ narcosis.</b>'; sev = 'critical'; }
        else { msg = 'Already on a non-rebreather: ' + now(st) + '.'; sev = 'moderate'; }
      } else if (id === 'nebs') { st.nebs = true; st.hr += 6; st.rr -= 2; setCO2(st, st.paco2 - 3); msg = 'Albuterol + ipratropium (air-driven, O₂ by cannula): less wheeze. HR ' + Math.round(st.hr) + '. ABG ' + gas(st) + '.'; sev = 'normal'; }
      else if (id === 'steroid') { st.steroid = true; msg = 'Prednisone 40 mg PO given (5-day course).'; sev = 'normal'; }
      else if (id === 'abx') { st.abx = true; msg = a ? 'Antibiotic per local guide (purulent sputum + needs ventilatory support).' : 'Ceftriaxone + azithromycin given within the hour.'; sev = 'normal'; }
      else if (id === 'lorazepam') { st.lorazepam = true; st.harm = true; setCO2(st, st.paco2 + 18); st.rr -= 12; msg = 'Lorazepam: they stop "fighting"… RR ' + Math.round(st.rr) + ', ABG ' + gas(st) + '. <b>Near respiratory arrest.</b>'; sev = 'critical'; }
      else if (id === 'bipap') { st.niv = true; st.nivT = st.t; st.dev = 'niv'; st.fio2 = 0.3; setPO2(st, 78); st.rr = 22; st.hr -= 6; msg = 'BiPAP 12/5 → 15/5, FiO₂ 0.30: bigger breaths, RR 22. ' + now(st) + '.'; sev = st.spo2 > 92 ? 'moderate' : 'normal'; }
      else if (id === 'ipapup') { st.ipapUp = true; msg = 'IPAP 18 / EPAP 5: pressure support 13; VT ~520 mL.'; sev = 'normal'; }
      else if (id === 'fio2down') { st.fio2Down = true; st.fio2 = 0.24; setPO2(st, 58); msg = 'FiO₂ 0.24: ' + now(st) + '. Back in 88–92%.'; sev = 'normal'; }
      else if (id === 'skin') { st.skin = true; msg = 'Foam dressing on the nose bridge; mask resized; breaks planned with nasal cannula.'; sev = 'normal'; }
      else if (id === 'hob') { st.hob = true; msg = 'HOB 35°, abdomen soft, no nausea; NPO on the mask, mouth care.'; sev = 'normal'; }
      else if (id === 'intubate') { st.intub = true; st.dev = 'ett'; st.fio2 = 0.4; setPO2(st, 70); setCO2(st, 58); st.rr = 14; st.sbp -= 30; st.dbp -= 16; msg = 'Intubated: ' + now(st) + '. Post-intubation BP drop; slow rate to avoid air trapping.'; sev = st.mental >= 3 || st.harm ? 'normal' : 'moderate'; }
      else if (id === 'wait') {
        st.harm = true;
        if (a) { setCO2(st, st.paco2 + (st.niv ? 2 : 10)); st.rr -= st.niv ? 0 : 6; msg = 'Two hours later: ' + now(st) + ', ABG ' + gas(st) + '. ' + (st.niv ? 'No better.' : '<b>Worse: drowsier.</b>'); sev = 'critical'; }
        else { st.tired = true; st.spo2 = Math.max(72, st.spo2 - 6); st.rr = 40; st.hr += 10; msg = 'An hour later: ' + now(st) + '. <b>Exhausted, paradoxical breathing.</b>'; sev = 'critical'; }
      } else if (id === 'hfnc') { st.hfnc = true; st.dev = 'hfnc'; st.fio2 = 1.0; setPO2(st, 58); st.rr = 32; msg = 'High-flow 60 L/min, FiO₂ 1.0: ' + now(st) + '. A little calmer.'; sev = 'moderate'; }
      else if (id === 'bipapB') { st.harm = true; st.dev = 'niv'; st.spo2 = Math.max(74, st.spo2 - 6); msg = 'Full-face BiPAP: he retches into the mask; suctioned; new crackles. ' + now(st) + '. <b>Aspiration.</b>'; sev = 'critical'; }
      else if (id === 'cultures') { st.cult = true; msg = 'Blood cultures × 2 and sputum sent.'; sev = 'normal'; }
      else if (id === 'labs') { msg = 'K⁺ <b>6.1</b>, creatinine 2.3 (AKI), lactate 2.8, WBC 19.'; sev = 'severe'; }
      else if (id === 'rox') { st.roxDone = true; st.tired = true; st.t = Math.max(st.t, 120); st.spo2 = 88; st.rr = 36; st.hr = 128; msg = '2 h: SpO₂ 88%, FiO₂ 1.0, RR 36 → ROX = 88 ÷ 1.0 ÷ 36 = <b>2.4</b> (&lt; 2.85). Paradoxical breathing.'; sev = 'critical'; }
      else if (id === 'preox') { st.preox = true; st.spo2 = 93; msg = 'Head up, high-flow left on + BVM with PEEP 10: SpO₂ 93% after 3 min.'; sev = 'normal'; }
      else if (id === 'setup') { st.setup = true; msg = 'Suction on, video laryngoscope + bougie, tubes 7.5 / 8.0, ETCO₂ attached, phenylephrine push-dose drawn up, 2 IVs.'; sev = 'normal'; }
      else if (id === 'rsiRoc' || id === 'rsiSux') {
        st.intub = true; st.dev = 'ett'; st.sbp = 82; st.dbp = 48; st.hr = 112;
        if (!st.preox) { st.harm = true; st.spo2 = 74; } else st.spo2 = 91;
        if (id === 'rsiSux') { st.harm = true; st.hr = 48; msg = 'Etomidate + succinylcholine: tube in, then <b>peaked T waves and bradycardia 48</b> (K⁺ 6.1 → higher). Calcium, insulin + dextrose per protocol.'; sev = 'critical'; }
        else { msg = 'Etomidate 20 mg + rocuronium 85 mg: first-pass intubation. ' + (st.preox ? 'SpO₂ lowest 91%.' : '<b>SpO₂ fell to 74% during the attempt</b> (no preoxygenation).') + ' Now ' + now(st) + '.'; sev = st.preox ? 'moderate' : 'critical'; }
      } else if (id === 'etco2') { st.conf = true; msg = 'Waveform ETCO₂: square waves, 38 mmHg sustained; breath sounds both sides; 23 cm at the teeth.'; sev = 'normal'; }
      else if (id === 'cxr') { msg = st.intub ? 'Chest x-ray: ETT tip 4 cm above the carina; dense right lower lobe consolidation.' : 'Chest x-ray: right lower and middle lobe consolidation.'; sev = 'info'; if (st.intub && !st.conf) st.harm = true; }
      else if (id === 'bolus') { st.fluid += 500; st.sbp += 10; st.dbp += 6; msg = '+500 mL: ' + now(st) + ' (MAP ' + kit().map(st) + ').'; sev = kit().map(st) >= 65 ? 'normal' : 'moderate'; }
      else if (id === 'norepi') { st.ne = true; st.sbp += 22; st.dbp += 12; msg = 'Norepinephrine 0.08 mcg/kg/min: ' + now(st) + ' (MAP ' + kit().map(st) + ').'; sev = 'normal'; }
      else if (id === 'ventset') { st.vent = true; st.spo2 = 94; st.rr = 22; setCO2(st, 38); msg = 'VC-AC VT 420 (6 mL/kg PBW), RR 22, PEEP 8, FiO₂ 1.0: ' + now(st) + '. Plateau 26.'; sev = 'normal'; }
      else if (id === 'vtBig') { st.vent = true; st.vtBig = true; st.harm = true; st.spo2 = 92; st.rr = 14; msg = 'VT 700 (9.9 mL/kg PBW): plateau 36. Volutrauma risk.'; sev = 'critical'; }
      else if (id === 'sedate') { st.sed = true; if (kit().map(st) < 65) { st.harm = true; st.sbp -= 14; st.dbp -= 8; msg = 'Propofol with a low MAP: ' + now(st) + '. <b>Worse hypotension.</b>'; sev = 'critical'; } else { st.sbp -= 6; msg = 'Fentanyl 50 mcg/h + propofol 20 mcg/kg/min: RASS −2. ' + now(st) + '.'; sev = 'normal'; } }
      else if (id === 'og') { st.og = true; msg = 'OG tube placed (x-ray confirmed), HOB 30°, tube secured at 23 cm.'; sev = 'normal'; }
      if (a && st.paco2 >= 100 && !st.intub) { st.rr = 6; msg += ' <b>They are barely breathing: bag-mask and intubate.</b>'; sev = 'critical'; }
      settle(st);
      return { text: msg, sev: sev };
    },
    derive: function (st) {
      var m = kit().map(st);
      var vt = { hr: st.hr, sbp: st.sbp, dbp: st.dbp, spo2: st.spo2, rr: st.rr, pleth: m < 65 ? 0.4 : 0.8, rhythm: st.hr < 50 ? 'sbrady' : st.hr > 100 ? 'stach' : 'sinus', fio2: Math.round(st.fio2 * 100), ph: st.ph, paco2: st.paco2, pao2: st.pao2 };
      var aw = st.dev === 'nc6' ? 'nc' : st.dev === 'venturi' ? 'venturi' : st.dev === 'nrb' ? 'nrb' : st.dev === 'hfnc' ? 'hfnc' : st.dev === 'niv' ? 'niv' : st.dev === 'ett' ? 'ett' : '';
      var p = { flush: st.scn === 'a' && st.paco2 > 60 ? 0.5 : 0.25, sweat: st.intub ? 0.2 : st.tired ? 0.9 : 0.6, cyan: st.spo2 < 86 ? 0.4 : 0, mental: st.mental, rr: st.rr, airway: aw, crackles: st.scn === 'b' ? 0.6 : 0, neck: 0.2,
        pallor: m < 65 ? 0.4 : 0.1, urine: 0.4, conc: 0.5 };
      var alerts = [];
      if (st.scn === 'a' && st.spo2 > 92 && !st.intub) alerts.push({ sev: 'severe', text: 'SpO₂ ' + st.spo2 + '% in a CO₂ retainer: target <b>88–92%</b>.' });
      if (st.spo2 < 88 && !(st.scn === 'a' && st.spo2 >= 86 && !st.intub)) alerts.push({ sev: 'critical', text: 'SpO₂ ' + st.spo2 + '%: escalate support.' });
      if (st.ph < 7.25) alerts.push({ sev: 'critical', text: 'pH ' + st.ph.toFixed(2) + ': severe acidosis. ' + (st.niv ? 'Failing NIV? Intubate.' : 'Ventilatory support now.') });
      if (st.scn === 'a' && st.mental >= 3 && !st.intub) alerts.push({ sev: 'critical', text: 'Hard to rouse: CO₂ narcosis. Can\'t protect the airway = intubate.' });
      if (st.tired && !st.intub) alerts.push({ sev: 'critical', text: 'Exhausted, paradoxical breathing: <b>planned intubation now</b>.' });
      if (st.intub && st.scn === 'b' && !st.conf) alerts.push({ sev: 'critical', text: 'Tube not confirmed: <b>waveform ETCO₂</b>.' });
      if (m < 65) alerts.push({ sev: 'critical', text: 'MAP ' + m + ' &lt; 65: fluid bolus and/or norepinephrine.' });
      if (st.vtBig) alerts.push({ sev: 'severe', text: 'VT 700 = 9.9 mL/kg PBW: lower to 6–8 mL/kg (420–560).' });
      if (st.niv && st.ph >= 7.3 && !st.intub) alerts.push({ sev: 'normal', text: 'NIV working: pH ' + st.ph.toFixed(2) + '. Keep going; protect skin; watch for vomiting.' });
      var rox = st.scn === 'b' && st.hfnc && st.roxDone && !st.intub ? ((st.spo2 / st.fio2) / st.rr) : null;
      return {
        vitals: vt, patient: p, alerts: alerts,
        labs: st.scn === 'a' ? [
          { label: 'pH', value: st.ph.toFixed(2), dir: 'low', sev: st.ph < 7.25 ? 'critical' : st.ph < 7.35 ? 'severe' : 'normal' },
          { label: 'PaCO₂', value: String(st.paco2), dir: 'high', sev: st.paco2 > 80 ? 'critical' : st.paco2 > 60 ? 'severe' : 'moderate' },
          { label: 'O₂', value: st.intub ? 'ventilator' : st.niv ? 'BiPAP, FiO₂ ' + st.fio2.toFixed(2) : st.dev ? { venturi: 'Venturi 28%', nc6: 'cannula 6 L', nrb: 'non-rebreather' }[st.dev] : 'room air', sev: st.spo2 > 92 && !st.intub ? 'severe' : 'normal' }
        ] : [
          { label: 'ROX', value: rox == null ? '—' : rox.toFixed(1), dir: 'low', sev: rox == null ? 'info' : rox < 2.85 ? 'critical' : rox < 4.88 ? 'moderate' : 'normal' },
          { label: 'K⁺', value: '6.1', dir: 'high', sev: 'severe' },
          { label: 'Airway', value: st.intub ? (st.conf ? 'ETT confirmed' : 'ETT: confirm!') : st.hfnc ? 'high-flow' : 'non-rebreather', sev: st.intub && !st.conf ? 'critical' : 'info' }
        ],
        totals: [{ label: 'elapsed', value: st.t >= 120 ? (st.t / 60).toFixed(1) + ' h' : st.t + ' min' }].concat(st.scn === 'b' ? [{ label: 'fluid', value: st.fluid + ' mL' }] : [])
      };
    },
    checks: [
      { label: 'SpO₂ on target', hint: function (vv, st) { return st.scn === 'a' ? '88–92% (CO₂ retainer)' : '≥ 92%'; }, test: function (vv, st) { return st.scn === 'a' ? (st.intub ? null : vv.spo2 >= 88 && vv.spo2 <= 92) : vv.spo2 >= 92; } },
      { label: 'pH improving', hint: 'BiPAP for pH < 7.35', test: function (vv, st) { return st.scn === 'a' ? st.ph >= 7.3 : null; } },
      { label: 'No sedatives / too much O₂', hint: 'Narcosis risk', test: function (vv, st) { return st.scn === 'a' ? (st.harm ? false : null) : null; } },
      { label: 'Tube confirmed (ETCO₂)', hint: 'Waveform capnography', test: function (vv, st) { return st.scn === 'b' && st.intub ? st.conf : null; } },
      { label: 'MAP ≥ 65', hint: 'Post-intubation hypotension', test: function (vv, st) { return st.scn === 'b' ? kit().map(vv) >= 65 : null; } },
      { label: 'Safe choices (b)', hint: 'No succinylcholine with K⁺ 6.1; VT ≤ 8 mL/kg PBW', test: function (vv, st) { return st.scn === 'b' && st.harm ? false : null; } }
    ]
  };

  /* ---------- 10) quiz (15) ---------- */
  D.quiz = [
    { tag: 'ABG', plan: [TP.arf, TP.acid],
      q: 'A patient with COPD has an ABG of pH 7.25, PaCO₂ 78 mmHg, HCO₃⁻ 33 mEq/L, PaO₂ 52 mmHg on room air. How should the nurse interpret it?',
      options: ['Acute-on-chronic respiratory acidosis with hypoxemia', 'Fully compensated respiratory acidosis', 'Metabolic alkalosis with respiratory compensation', 'Acute respiratory acidosis without any renal compensation yet'], answer: 0,
      why: 'pH low + PaCO₂ high = respiratory acidosis. Acute compensation would give HCO₃⁻ ≈ 28; chronic ≈ 37–39. HCO₃⁻ 33 sits between: a chronic retainer with a new acute rise. The pH is not normal, so it is not fully compensated.' },
    { tag: 'ABG', plan: [TP.arf, TP.acid],
      q: 'A postoperative patient on a morphine PCA has RR 7 and pinpoint pupils. ABG: pH 7.25, PaCO₂ 62, HCO₃⁻ 26. Which interpretation is correct?',
      options: ['Partly compensated metabolic acidosis from opioid toxicity', 'Acute (uncompensated) respiratory acidosis', 'Chronic respiratory acidosis', 'Mixed respiratory and metabolic acidosis'], answer: 1,
      why: 'Low pH with a high PaCO₂ is respiratory. HCO₃⁻ rises only about 1 per 10 mmHg acutely (expected ≈ 26), so there is no meaningful compensation yet. Stimulate, support ventilation and give naloxone per order.' },
    { tag: 'ABG', plan: [TP.acid, TP.arf, TP.emerg],
      q: 'A patient in DKA has pH 7.13, HCO₃⁻ 13, PaCO₂ 40. The RR has fallen from 32 to 16 and the patient is drowsy. What does the PaCO₂ indicate?',
      options: ['Normal ventilation for this patient', 'Appropriate respiratory compensation for the metabolic acidosis', 'A respiratory acidosis is developing: the patient is tiring', 'A metabolic alkalosis is developing'], answer: 2,
      why: 'Expected PaCO₂ = 1.5 × 13 + 8 ± 2 ≈ 26–30. A PaCO₂ of 40 is too high: the lungs can no longer compensate (mixed acidosis). This patient needs urgent help with ventilation.' },
    { tag: 'ABG', plan: [TP.arf, TP.acid],
      q: 'Which ABG is MOST consistent with acute hypoxemic (type 1) respiratory failure from pneumonia?',
      options: ['pH 7.49, PaCO₂ 30, PaO₂ 52', 'pH 7.30, PaCO₂ 60, PaO₂ 70', 'pH 7.38, PaCO₂ 58, HCO₃⁻ 33', 'pH 7.30, PaCO₂ 32, HCO₃⁻ 15'], answer: 0,
      why: 'Type 1: low PaO₂ (< 60) with a low or normal PaCO₂: hypoxemia drives fast breathing and a respiratory alkalosis. Option 2 is type 2; option 3 is compensated chronic CO₂ retention; option 4 is metabolic acidosis.' },
    { tag: 'O₂ in COPD', plan: [TP.chronic, TP.mO2, TP.mGas],
      q: 'A patient with a COPD exacerbation is on a 6 L/min nasal cannula with SpO₂ 98%. The patient has become sleepy and difficult to rouse. What should the nurse do FIRST?',
      options: ['Let the patient sleep: the work of breathing is finally easing', 'Switch to a non-rebreather mask', 'Titrate the oxygen down to SpO₂ 88–92% and obtain an ABG', 'Stop all oxygen until the patient wakes up'], answer: 2,
      why: 'Suspect CO₂ narcosis from too much O₂ (V/Q worsening, Haldane effect, some fall in ventilation). Titrate down to 88–92% (never stop O₂), get an ABG and prepare for BiPAP.' },
    { tag: 'Device', plan: [TP.mO2, TP.chronic],
      q: 'Which oxygen device delivers the most PRECISE low FiO₂ for a patient who retains CO₂?',
      options: ['Nasal cannula at 4 L/min', 'Simple face mask at 6 L/min', 'Venturi mask with a 28% adaptor', 'Non-rebreather mask with the reservoir bag kept inflated'], answer: 2,
      why: 'A Venturi mask entrains room air at a fixed ratio, so the FiO₂ stays constant whatever the patient\'s breathing pattern. Cannula and simple-mask FiO₂ vary with breathing; a non-rebreather gives a high FiO₂.' },
    { tag: 'NIV', plan: [TP.mNippv, TP.chronic],
      q: 'Which patient is the BEST candidate for a trial of BiPAP?',
      options: ['COPD exacerbation, pH 7.28, PaCO₂ 70, rousable and coughing', 'Pneumonia, actively vomiting, SpO₂ 86%', 'Opioid overdose with GCS 6, RR 4, pinpoint pupils and no gag', 'Facial fractures after a car crash, SpO₂ 89%'], answer: 0,
      why: 'Acute hypercapnic acidosis (pH 7.25–7.35) in COPD is the strongest NIV indication. Vomiting, coma (unable to protect the airway) and facial trauma are contraindications.' },
    { tag: 'BiPAP settings', plan: [TP.mNippv, TP.resp],
      q: 'A patient on BiPAP 10/5 still has a PaCO₂ of 74 after 1 hour; SpO₂ is 90%. Which change BEST lowers the PaCO₂?',
      options: ['Increase EPAP to 8', 'Increase IPAP to 15', 'Increase FiO₂ to 0.5', 'Switch to CPAP 10'], answer: 1,
      why: 'Pressure support (IPAP − EPAP) drives tidal volume and CO₂ removal. Raising the EPAP alone narrows the difference; more FiO₂ raises SpO₂ above target; CPAP gives no pressure support.' },
    { tag: 'NIV failure', plan: [TP.mNippv, TP.resp, TP.emerg],
      q: 'Two hours after starting BiPAP, a COPD patient\'s pH has fallen from 7.27 to 7.21, PaCO₂ has risen, and the patient is now difficult to rouse. What should the nurse anticipate?',
      options: ['Continue BiPAP and recheck the ABG in 4 hours', 'Switch to a non-rebreather mask', 'Give lorazepam to improve mask tolerance', 'Endotracheal intubation'], answer: 3,
      why: 'Worsening acidosis and mental status despite NIV = NIV failure. Delaying intubation worsens outcomes. Sedatives would further depress breathing.' },
    { tag: 'High-flow', plan: [TP.mNippv, TP.inf, TP.resp],
      q: 'A patient with pneumonia on high-flow nasal cannula (FiO₂ 1.0) has SpO₂ 88% and RR 36 at 2 hours. The ROX index is 2.4. What does this suggest?',
      options: ['High-flow is working', 'High risk of high-flow failure: prepare for intubation', 'High-flow is succeeding, so the FiO₂ can now be weaned slowly', 'The patient should be switched to a simple face mask'], answer: 1,
      why: 'ROX = (SpO₂ ÷ FiO₂) ÷ RR = 88 ÷ 1.0 ÷ 36 ≈ 2.4. Below 2.85 at 2 h predicts failure; ≥ 4.88 is reassuring. Plan a controlled intubation rather than waiting for an arrest.' },
    { tag: 'RSI', plan: [TP.mRsi, TP.meds],
      q: 'A patient with acute kidney injury and a potassium of 6.3 mEq/L needs rapid sequence intubation. Which paralytic should the nurse anticipate?',
      options: ['Succinylcholine', 'Rocuronium', 'Vecuronium by slow infusion', 'No paralytic'], answer: 1,
      why: 'Succinylcholine raises serum potassium and is avoided in hyperkalemia. Rocuronium at 1.2 mg/kg gives fast intubating conditions without raising potassium; sugammadex can reverse it.' },
    { tag: 'ETCO₂', plan: [TP.mAirway, TP.capno],
      q: 'Immediately after intubation, which finding BEST confirms the tube is in the trachea?',
      options: ['Bilateral breath sounds', 'Condensation in the tube', 'Chest x-ray showing the tube tip above the carina', 'A sustained waveform on continuous capnography'], answer: 3,
      why: 'Waveform capnography that persists over several breaths is the most reliable confirmation. Breath sounds and misting can mislead; the chest x-ray shows depth, not tracheal vs esophageal placement.' },
    { type: 'monitor', tag: 'Post-intubation', plan: [TP.mRsi, TP.emerg], vitals: { hr: 118, sbp: 78, dbp: 44, spo2: 94, rr: 22 },
      q: 'Five minutes after intubation with etomidate and rocuronium, the monitor is shown. ETCO₂ waveform is present. What is the MOST likely cause?',
      options: ['Esophageal intubation', 'Post-intubation hypotension', 'Allergic reaction to rocuronium', 'Right mainstem intubation'], answer: 1,
      why: 'Loss of sympathetic drive, induction drugs and positive intrathoracic pressure (less venous return) commonly drop the BP after intubation. Treat with fluid and/or a vasopressor; check for tension pneumothorax if pressures are high.' },
    { tag: 'Vent alarm', plan: [TP.alarm, TP.mVent, TP.ventc],
      q: 'A ventilated patient\'s high-pressure alarm sounds. SpO₂ falls to 82%, the left chest is not moving and the BP is 82/50. What should the nurse do FIRST?',
      options: ['Silence the alarm and reposition the patient', 'Increase the FiO₂ on the ventilator and wait', 'Disconnect and bag with 100% oxygen', 'Increase the high-pressure alarm limit'], answer: 2,
      why: 'Sudden high pressures with hypoxemia and hypotension: take the patient off the vent and bag (DOPE). One-sided absent movement with shock suggests tension pneumothorax: needle decompression and a chest tube.' },
    { type: 'sata', tag: 'Distress', plan: [TP.arf, TP.prior],
      q: 'Which findings are LATE signs of respiratory failure? Select all that apply.',
      options: ['Paradoxical abdominal movement', 'Anxiety and restlessness', 'Decreasing level of consciousness', 'Tachypnea', 'Respiratory rate slowing without clinical improvement'], answer: [0, 2, 4],
      why: 'Anxiety, restlessness and tachypnea are early compensatory signs. A tired diaphragm (paradoxical breathing), falling consciousness and a slowing RR without improvement mean the patient is failing: call for help and prepare for ventilatory support.' }
  ];

  /* ---------- 11) references ---------- */
  D.refs = {
    list: [
      'Global Initiative for Chronic Obstructive Lung Disease (GOLD). Global Strategy for the Diagnosis, Management, and Prevention of Chronic Obstructive Pulmonary Disease: 2026 Report. GOLD; 2025. Accessed December 2026. https://goldcopd.org/2026-gold-report-and-pocket-guide/ (2027 edition now available; not yet reviewed for this lesson).',
      'Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426. doi:10.1183/13993003.02426-2016',
      'Davidson AC, Banham S, Elliott M, et al. BTS/ICS guideline for the ventilatory management of acute hypercapnic respiratory failure in adults. Thorax. 2016;71(suppl 2):ii1-ii35.',
      'O\'Driscoll BR, Howard LS, Earis J, Mak V. BTS guideline for oxygen use in adults in healthcare and emergency settings. Thorax. 2017;72(suppl 1):ii1-ii90. doi:10.1136/thoraxjnl-2016-209729',
      'Oczkowski S, Ergan B, Bos L, et al. ERS clinical practice guidelines: high-flow nasal cannula in acute respiratory failure. Eur Respir J. 2022;59(4):2101574.',
      'Roca O, Caralt B, Messika J, et al. An index combining respiratory rate and oxygenation to predict outcome of nasal high-flow therapy. Am J Respir Crit Care Med. 2019;199(11):1368-1376. doi:10.1164/rccm.201803-0589OC',
      'Higgs A, McGrath BA, Goddard C, et al. Guidelines for the management of tracheal intubation in critically ill adults. Br J Anaesth. 2018;120(2):323-352. doi:10.1016/j.bja.2017.10.021',
      'Gibbs KW, Semler MW, Driver BE, et al. Noninvasive ventilation for preoxygenation during emergency intubation. N Engl J Med. 2024;390(23):2165-2177.',
      'Casey JD, et al. Ketamine or etomidate for tracheal intubation of critically ill adults. N Engl J Med. 2026;394(16):1608-1620. doi:10.1056/NEJMoa2511420 (published online December 2025).',
      'Robinson TD, Freiberg DB, Regnis JA, Young IH. The role of hypoventilation and ventilation-perfusion redistribution in oxygen-induced hypercapnia during acute exacerbations of chronic obstructive pulmonary disease. Am J Respir Crit Care Med. 2000;161(5):1524-1529.',
      'Abdo WF, Heunks LM. Oxygen-induced hypercapnia in COPD: myths and facts. Crit Care. 2012;16(5):323.',
      'Austin MA, Wills KE, Blizzard L, Walters EH, Wood-Baker R. Effect of high flow oxygen on mortality in chronic obstructive pulmonary disease patients in prehospital setting: randomised controlled trial. BMJ. 2010;341:c5462.',
      'Berend K, de Vries AP, Gans RO. Physiological approach to assessment of acid-base disturbances. N Engl J Med. 2014;371(15):1434-1445.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'COPD exacerbation care follows the GOLD 2026 report; the GOLD 2027 report (November 2026) is now available and has not yet been reviewed for this lesson. NIV indications and settings: ERS/ATS 2017 and BTS/ICS 2016. Oxygen targets: BTS 2017. HFNC: ERS 2022; ROX cut-offs: Roca 2019. Intubation: DAS 2018 critically ill guideline, PREOXI 2024 and the RSI trial (ketamine vs etomidate, 2025). Drug doses are typical adult teaching values; verify against current product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
