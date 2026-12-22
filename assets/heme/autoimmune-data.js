/*
 * Autoimmune disorders: lupus, myasthenia gravis, Guillain-Barré — STANDARD-format lesson (Hematology and Immunology 2b).
 * Page data for ShockUI + CardioUI + LessonUI + EndoUI (tri) + HemeUI (attack, fvc, duo). Formats: notes at the top of those files.
 *
 * SOURCES. [F] = full text opened, relevant sections read (figures not viewed). [S] = abstract, guideline page or search summary ONLY.
 *  [F] Leonhard 2019 (PMC6821638, GBS in ten steps): legs → arms → cranial muscles, tingling first, reflexes down or absent, back / limb pain; two thirds
 *      had an infection in the 6 weeks before; peak within 2 weeks; dysautonomia incl. pupils, bowel, bladder; ICU if breathing,
 *      swallowing, BP or rhythm unstable or fast progression; imminent failure: can't count to 15 in one breath, VC < 15-20 mL/kg or < 1 L;
 *      count of 19 or less predicts ventilation; 20/30/40 rule; up to 22% ventilated in week 1; not all have dyspnea; IVIG 0.4 g/kg/day x 5
 *      (start within 2 weeks), plasma exchange 200-250 mL/kg in five sessions (within 4 weeks), equal; steroids no benefit, oral may harm;
 *      exchange then IVIG no better; two thirds of deaths in the recovery phase; mind, vision, hearing intact; corneal ulcers, pain, low
 *      Na+, urinary retention; about 80% walk alone at 6 months.
 *  [S] van Doorn 2023 (EAN / PNS guideline): IVIG 0.4 g/kg x 5 days; exchange 12-15 L in 4-5 sessions; against oral, weakly against IV steroids.
 *  [S] Lawn 2001: VC < 20, MIP weaker than -30, MEP < 40, or a fall over 30% predicted ventilation.
 *  [S] Myasthenic crisis (Wendell 2011; Narayanaswami 2021 consensus; 2021 systematic review PMC8297431): infection is the top trigger; stop
 *      pyridostigmine during crisis on a ventilator (secretions); IVIG or exchange; BiPAP can spare a tube in some without high CO2.
 *  [S] Steroids in MG: transient worsening in about 20-40%, mostly in the first 2 weeks. Exchange: about five, alternate days.
 *  [S] IVIG in MG: 1-2 g/kg total; 2 g/kg no better than 1 g/kg in one trial. IVIG boxed warning: clots, kidney injury. Headache, aseptic
 *      meningitis, hemolysis; slow the rate.
 *  [S] Plasma exchange: low ionized Ca2+ (citrate), low BP (about 20% of adverse events), clotting factors and fibrinogen down, drugs removed: retime routine doses with
 *      pharmacy (PMC7284838; Crit Care 2024 letter 10.1186/s13054-024-05077-w). "Do not delay a first sepsis dose" is general sepsis practice, not from these.
 *  [S] Intubation: succinylcholine contraindicated in GBS (K+, arrest; 1991 letter and case reports); MG: resistant, 1.5-2 mg/kg quoted; rocuronium about
 *      half dose or less, long block. Doses on the page are only "higher" / "about half": the airway team decides.
 *  [S] MGFA cautionary list: fluoroquinolones and telithromycin carry a boxed warning; macrolides, IV magnesium, beta-blockers, procainamide,
 *      checkpoint inhibitors; not absolute bans. Aminoglycosides: 2021 review ("definite").
 *  [S] MG neck strength / breath count correlate with FVC (21 patients).
 *  [S] Cholinergic crisis: small pupils, slow pulse, drool, diarrhea, twitching; atropine can hide it (StatPearls and others).
 *  [S] Lupus: fever either way; high CRP leans infection but pericarditis / arthritis raise it too; low WBC in both; falling C3 / C4, rising
 *      anti-dsDNA lean flare; procalcitonin helps, not decisive. Pericarditis 11-54%, tamponade about 1%.
 *  [S] KDIGO 2024 lupus nephritis: methylprednisolone 250-500 mg IV a day x 1-3 days, then oral prednisone.
 *  [S] EULAR 2019 (APS): no rivaroxaban if triple positive; warfarin INR 2-3 (or 3-4). Catastrophic APS: 3 or more organs within a week;
 *      heparin + steroid + exchange or IVIG.
 *  [S] MHRA Drug Safety Update, June 2019: DOACs as a class (rivaroxaban, apixaban, dabigatran, edoxaban) not recommended in APS, above all triple positive.
 *  Stress-dose steroid: assets/endo/adrenal-data.js.
 *  [S] Pyridostigmine 30-60 min before meals (NHS Scotland Q&A; an Australian leaflet says 30-45). MGFA: ask neurology about continuing it when intubated.
 *  [S] GBS dysautonomia: short-acting BP drugs, atropine / temporary pacing for bradycardia (reviews). Suction and bladder as triggers: textbook.
 *  Teaching assumptions / textbook knowledge (not checked at source): IV vs PO pyridostigmine differ; hydroxychloroquine advice; MG has normal reflexes, sensation and pupils; every 4-6 h FVC schedule (order / policy decides); patients' numbers and speed of change; eye care.
 *
 * PATIENTS (fictional). Bedside monitor holds NIF as the size of the pull (28 = −28 cmH2O), so a weak pull flags LOW, not HIGH.
 *  Mr. K, 52, he, 70 kg, GBS (bedside + breathing tracker). First FVC 2,800 mL = 40 mL/kg.
 *    08:00 2,800 (40) NIF -60 MEP 80 SpO2 97 CO2 38 | 12:00 2,310 (33, -18%) | 16:00 1,820 (26, -35%) -38 / 50, SpO2 96
 *    20:00 1,330 (19) -28 / 38, SpO2 95, CO2 44 | 22:00 980 (14) -20 / 28, SpO2 91, CO2 56. IVIG 0.4 x 70 = 28 g a day.
 *  Ms. R, 34, she, 62 kg, MG for 4 years, pneumonia (mini case). FVC 1,550 (25) → 1,180 (19, -24%) → day 4 1,490 (24) → day 6 1,300 (21).
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '2b. Autoimmune disorders' }],
    end: 'Done with autoimmune disorders?',
    next: { pre: 'Next', label: 'Hematology list', href: '../../index.html#endo-heme-gi-renal-integ' },
    endLinks: [
      { label: 'Related: Acute respiratory failure (ABG, intubation)', href: '../pulmonary/acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: Cardiac tamponade', href: '../cardiovascular/cardiac-tamponade.html', icon: 'heart' },
      { label: 'Related: Adrenal insufficiency (stress dose)', href: '../endocrine/adrenal-insufficiency.html#stress', icon: 'gland' }
    ]
  };

  D.page = {
    title: 'Autoimmune Disorders: Lupus, Myasthenia, Guillain-Barré',
    lead: 'The body attacks itself. In two of them the muscles of breathing fail, quietly, while SpO₂ still looks fine.',
    eyebrow: 'CCRN test plan · Hematology and Immunology 2b',
    format: { type: 'standard', min: 20 },
    hero: ['#2b0a1a', '#8f1d3f', '#e03131'],
    chips: ['GBS: feet up, no reflexes', 'MG: eyes down, tires', 'Lupus: any organ', 'FVC < 20 mL/kg: call', 'SpO₂ drops last'],
    sections: [
      { id: 'attack', nav: 'The attack', title: 'The key picture: where is the attack?', sub: 'Pick a disease, then tap 1, 2, 3 to see it spread.', components: ['attack'] },
      { id: 'breath', nav: 'Breathing watch', title: 'Breathing watch: 20 / 30 / 40', sub: 'Tap through one night. Then try your own numbers.', components: ['fvc', 'points@checks'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: Mr. K, Guillain-Barré', sub: 'Pick a moment, then tap the numbered chips.', components: ['bedside'] },
      { id: 'mg', nav: 'Myasthenia', title: 'Myasthenia: too little or too much drug?', sub: 'Both are weak. Look at the pupils and the secretions.', components: ['duo', 'spot'] },
      { id: 'treat', nav: 'Treat', title: 'What works where', sub: 'Tap a row for why, then the cards.', components: ['tri', 'meds'] },
      { id: 'lupus', nav: 'Lupus', title: 'Lupus in the ICU', sub: 'Fever: flare or infection? Assume infection until proven otherwise.', components: ['duo@lupusfever', 'points@lupus'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: Ms. R, six days', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    au: 'Autoimmune disorders (e.g., lupus, myasthenia gravis, Guillain-Barré syndrome)', nm: 'Neuromuscular disorders (e.g., ALS, neuromyopathies)',
    arf: 'Acute respiratory failure', tam: 'Cardiac tamponade', air: 'airway management', rsi: 'rapid sequence intubation (RSI)', sw: 'swallow evaluation',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Hematology and Immunology', icon: 'drop', items: ['b. ' + TP.au] },
      { label: 'Neurological · Respiratory · Cardiovascular', icon: 'brain', items: ['i. ' + TP.nm, { text: '4. ' + TP.arf, href: '../pulmonary/acute-respiratory-failure.html' }, { text: '5. ' + TP.tam, href: '../cardiovascular/cardiac-tamponade.html' }] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.air, TP.rsi, TP.sw, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.hemo] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.attack = { items: [
    { id: 'nerve', label: 'Nerve', sub: 'Guillain-Barré', color: '#1864ab', title: 'Guillain-Barré (GBS):', text: 'days to weeks after a gut or chest infection. Worst within about 2 weeks, then slow recovery.',
      stages: [
        { label: 'Feet, legs', text: 'Tingling toes, then both legs give way. Back or leg pain is common.' },
        { label: 'Arms', text: '<b>Climbs up</b>, both sides. Knee reflexes are gone.' },
        { label: 'Breathing', text: 'Chest and face. BP and pulse swing. The mind stays <b>clear</b>.' }],
      rows: [['legs', 'Weakness', '<b>Goes up</b>, both sides, steady'], ['knee', 'Reflexes', '<b>Low or gone</b>'], ['hand', 'Feeling', 'Tingling, numb, pain'], ['eye', 'Pupils', 'Usually normal; can be slow']] },
    { id: 'junction', label: 'Junction', sub: 'Myasthenia', color: '#8f4700', title: 'Myasthenia gravis (MG):', text: 'nerve is fine, muscle is fine, the message between them is blocked.',
      stages: [
        { label: 'Eyes', text: 'Droopy lids, double vision. Worse in the evening.' },
        { label: 'Face, throat', text: 'Nasal voice, tired chewing, choking. <b>Now the airway is at risk.</b>' },
        { label: 'Breathing', text: '<b>Myasthenic crisis.</b> Weak neck, weak shoulders, weak breath.' }],
      rows: [['lid', 'Weakness', '<b>Goes down</b> from the eyes. <b>Worse with use</b>, better with rest'], ['knee', 'Reflexes', '<b>Normal</b>'], ['hand', 'Feeling', '<b>Normal</b>'], ['eye', 'Pupils', '<b>Normal</b> (tiny = think overdose)']] },
    { id: 'organs', label: 'Many organs', sub: 'Lupus (SLE)', color: '#a61e4d', title: 'Lupus (SLE):', text: 'antibodies against the body’s own cells. Flares and quiet times.',
      stages: [
        { label: 'Skin, joints', text: 'Rash over cheeks and nose, sore joints, fever, tired.' },
        { label: 'Kidneys', text: '<b>Nephritis:</b> foamy or bloody urine, swelling, high BP. Often no pain.' },
        { label: 'Heart, lungs, brain', text: 'Fluid around heart or lungs, clots, seizures, confusion.' }],
      rows: [['user', 'Weakness', 'No set pattern: tired, sore'], ['knee', 'Reflexes', 'Normal, unless brain or cord is hit'], ['kidney', 'Labs', 'Low blood counts, protein in urine'], ['clot', 'Extra risk', 'Clots (antiphospholipid), infection']] }
  ] };

  /* ---------- 2) breathing watch ---------- */
  D.fvc = {
    who: 'Mr. K, 70 kg', kg: 70, base: 2800,
    trend: [
      { t: '08:00', fvc: 2800, nif: 60, mep: 80, spo2: 97, co2: 38, text: '<b>First set.</b> Write it down: every later number is compared with this one.' },
      { t: '12:00', fvc: 2310, nif: 50, mep: 66, spo2: 97, co2: 38, text: '<b>Going down.</b> No line crossed, but the trend is clear. Tell the team, check more often.' },
      { t: '16:00', fvc: 1820, nif: 38, mep: 50, spo2: 96, co2: 39, text: '<b>Call now.</b> FVC is 26 mL/kg but has fallen <b>35%</b>. SpO₂ and CO₂ look perfect. This is the moment to plan.' },
      { t: '20:00', fvc: 1330, nif: 28, mep: 38, spo2: 95, co2: 44, text: '<b>All three lines crossed.</b> Airway team at the bedside. A planned tube is far safer than a crash tube.' },
      { t: '22:00', fvc: 980, nif: 20, mep: 28, spo2: 91, co2: 56, text: '<b>Too late.</b> SpO₂ and CO₂ change only now, <b>6 hours</b> after the FVC warned us.' }
    ],
    texts: {
      ok: '<b>No line crossed.</b> Keep repeating on schedule: trend beats any single number.',
      near: '<b>Getting close.</b> Tell the team and repeat sooner.',
      call: '<b>Call now.</b> At risk of respiratory failure, whatever the SpO₂ says.',
      tube: '<b>FVC under 15 mL/kg: airway team now.</b> Many teams would intubate. The clinical picture decides.'
    },
    note: 'How often: per order or policy, commonly every 4 to 6 h, more often if falling. Use the same weight each time (many units use ideal weight). NIF is also called MIP. Weak lips leak: use a mask if the mouthpiece doesn’t seal.'
  };
  D.checks = { items: [
    { icon: 'mic', label: 'Count in one breath', sev: 'critical', text: 'Big breath in, count out loud. In GBS <b>19 or less</b> predicts a ventilator; can’t reach <b>15</b> = trouble is close. Same speed every time, and chart it.' },
    { icon: 'neck', label: 'Lift the head', sev: 'severe', text: 'Lying flat, lift the head and hold. Weak neck often goes with a weak diaphragm. No machine needed.' },
    { icon: 'glass', label: 'Swallow and cough', sev: 'severe', text: 'Wet voice, drooling, weak cough: <b>NPO</b>, head up, suction ready, ask for a swallow evaluation. BiPAP is a poor choice if the patient can’t clear secretions.' },
    { icon: 'lungs', label: 'Why SpO₂ is late', sev: 'info', text: 'Weak muscles move less air, but healthy lungs keep oxygen up for hours. Extra oxygen hides it longer. A “normal” CO₂ in someone breathing 30 a minute means <b>tiring</b>.' }
  ] };

  /* ---------- 3) bedside ---------- */
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU · Bed 6', bagLabel: 'NS', mapTarget: 65,
    teaching: 'Awake, scared, and <b>hearing every word</b>. Two things kill in GBS: weak breathing, and an autonomic system that <b>swings BP and pulse</b> with no warning.',
    extras: [{ key: 'fvc', label: 'FVC', unit: 'mL/kg' }, { key: 'nif', label: 'NIF (minus)', unit: 'cmH₂O' }, { key: 'co2', label: 'PaCO₂', unit: 'mmHg' }],
    ranges: { hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 65, hi: 105, critLo: 60, critHi: 130 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 20, critHi: 30 }, fvc: { lo: 30, critLo: 20 }, nif: { lo: 40, critLo: 30 }, co2: { lo: 35, hi: 45, critHi: 50 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patient. <b>Mr. K:</b> 52, 70 kg. Diarrhea 2 weeks ago, tingling feet 4 days ago, can’t walk since yesterday.',
    stages: [
      { id: 'a', label: '08:00, admission', short: '08:00', sub: 'legs weak', sev: 'mild', tag: 'Watch',
        vitals: { hr: 92, sbp: 142, dbp: 84, spo2: 97, rr: 16, pleth: 0.9, rhythm: 'sinus', fvc: 40, nif: 60, co2: 38 },
        patient: { pallor: 0, mental: 0, rr: 16, neck: 0, urine: 0.4 },
        info: { story: 'Talks in full sentences. Legs barely lift, no knee reflexes.', plan: 'FVC schedule, IVIG 28 g today (0.4 g/kg), clot prevention' } },
      { id: 'b', label: '20:00, tiring', short: '20:00', sub: 'before the tube', sev: 'critical', tag: 'Call now',
        vitals: { hr: 118, sbp: 158, dbp: 92, spo2: 95, rr: 30, pleth: 0.8, rhythm: 'sinus', fvc: 19, nif: 28, co2: 44 },
        patient: { pallor: 0.1, mental: 1, rr: 30, neck: 0, urine: 0.4, sweat: 0.6, airway: 'nc' },
        info: { story: 'Counts to 13 in one breath. Soft, wet voice. “I’m fine, just tired.”', plan: 'Airway team. Say out loud: “GBS, no succinylcholine”' } },
      { id: 'c', label: 'Day 3, BP storm', short: 'Day 3', sub: 'ventilated', sev: 'severe', tag: 'Dysautonomia',
        vitals: { hr: 126, sbp: 194, dbp: 108, spo2: 98, rr: 16, pleth: 0.9, rhythm: 'sinus', fvc: 10, nif: 14, co2: 39 },
        patient: { pallor: 0, mental: 0, rr: 16, neck: 0, urine: 0.9, sweat: 0.8, flush: 0.4, airway: 'ett' },
        info: { story: 'BP 194/108 now. During the last suction: pulse 38, BP 84/46.', plan: 'Fix triggers. If a drug is needed: small, short-acting, per order' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'eye', title: 'Face and eyes', short: 'Face', look: ['Weak eyelids don’t close: lubricate, protect the cornea', 'Can’t talk? Set up yes / no with whatever still moves'], now: ['Smile a little uneven', 'Can’t close eyes tightly, drools', 'Blinks once for yes'] },
      { id: 'air', x: 330, y: 60, ax: 226, ay: 140, icon: 'lungs', title: 'Airway', short: 'Airway', look: ['Secretions, voice, cough, head lift', 'Suction can trigger a very slow pulse: pre-oxygenate, keep it short'], now: ['Strong cough', 'Wet voice, weak cough', 'Suction: pulse 38 for 10 seconds'] },
      { id: 'heart', x: 460, y: 150, ax: 262, ay: 190, icon: 'pulse', title: 'BP and rhythm', short: 'BP swings', look: ['Swings with turning, suction, a full bladder', 'Drugs can overshoot. Atropine and pacing pads close by, per policy'], now: ['Steady', 'Climbing with effort', '194/108, then 84/46'] },
      { id: 'bladder', x: 500, y: 340, ax: 415, ay: 320, icon: 'kidney', title: 'Bladder and bowel', short: 'Bladder', look: ['Retention and ileus are common', 'Bladder scan: a full bladder can set off a BP storm'], now: ['Catheter in, draining', 'Bag has not filled for 3 h, scan 450 mL: catheter blocked?', 'Catheter kinked: 700 mL drains, BP settles'] },
      { id: 'legs', x: 470, y: 250, ax: 380, ay: 262, icon: 'legs', title: 'Legs and skin', short: 'Legs', look: ['Clot prevention, turning, heel and nerve padding', 'Pain is real: burning, aching. Treat it'], now: ['Barely lift', 'No movement', 'No movement, burning pain'] }
    ]
  };

  /* ---------- 4) myasthenia ---------- */
  D.duo = {
    cols: [{ label: 'Myasthenic crisis', sub: 'too little drug effect', color: '#8f4700', art: 'mg' }, { label: 'Cholinergic crisis', sub: 'too much drug effect', color: '#5f3dc4', art: 'chol' }],
    rows: [
      { label: 'Pupils', icon: 'eye', cells: ['<b>Normal</b>', '<b>Tiny</b>'], why: 'The quickest clue. MG does not touch the pupils. Extra acetylcholine makes them pinpoint.' },
      { label: 'Secretions', icon: 'droplets', cells: ['Pool: can’t swallow', '<b>Pour</b>: tears, drool, sweat, diarrhea'], why: 'Both have a wet airway. Overdose makes <b>new</b> fluid everywhere. Atropine or glycopyrrolate can hide these signs.' },
      { label: 'Pulse + muscles', icon: 'pulse', cells: ['Fast, weak and still', '<b>Slow</b>, twitching, cramps'], why: 'Twitching means the muscle is overloaded with signal, then it fails.' },
      { label: 'Usual story', icon: 'virus', cells: ['<b>Infection</b>, surgery, missed pills, new drug', 'Doses raised, kidneys failing'], why: 'Infection is the number one trigger. Pyridostigmine leaves through the kidneys. Cholinergic crisis is rare today.' },
      { label: 'Do', icon: 'check', cells: ['Airway, find trigger, IVIG or exchange', 'Airway, <b>hold the drug</b>, atropine per order'], why: 'Can’t tell? The first step is the same: <b>protect the airway</b> and ask to hold pyridostigmine. Never give “one extra pill” to test.' }
    ]
  };
  D.spot = {
    title: 'New order for a patient with MG', prompt: 'Give it, or call first?', cols: 2,
    labels: { it: 'Better: ', next: 'Next order', again: 'Play again', perfect: 'perfect: no crisis on your shift.', retry: 'right. Play again to lock it in.' },
    options: [{ id: 'ok', label: 'Usually fine', icon: 'check', sev: 'normal' }, { id: 'call', label: 'Call first', icon: 'phone', sev: 'critical' }],
    cases: [
      { clues: ['Levofloxacin IV', 'Pneumonia'], answer: 'call', why: 'Fluoroquinolones carry a <b>boxed warning</b> in MG. Macrolides (azithromycin) and aminoglycosides (gentamicin) are risky too. Ask for another antibiotic, fast.' },
      { clues: ['Magnesium sulfate 2 g IV', 'Mg²⁺ 1.6'], answer: 'call', why: 'IV magnesium blocks the same junction. Only if really needed, slowly, with breathing watched.' },
      { clues: ['Acetaminophen 650 mg', 'Fever 38.6 °C'], answer: 'ok', why: 'Not on the MG caution list. Heat makes MG weaker, so treating fever helps.' },
      { clues: ['Metoprolol 25 mg', 'New order for BP'], answer: 'call', why: 'Beta-blockers can add weakness. Sometimes needed: then start low and watch.' },
      { clues: ['Ceftriaxone 1 g IV', 'Pneumonia, no allergy'], answer: 'ok', why: 'A common choice in MG. Untreated infection is the bigger danger, so don’t delay it. Watch strength with <b>any</b> new drug.' }
    ]
  };

  /* ---------- 5) treatment ---------- */
  D.tri = {
    cols: [{ label: 'GBS', sub: 'nerve', color: '#1864ab' }, { label: 'MG', sub: 'junction', color: '#8f4700' }, { label: 'Lupus', sub: 'organs', color: '#a61e4d' }],
    rows: [
      { label: 'IVIG or plasma exchange', icon: 'blood', cells: ['<b>Yes</b>, one of them', '<b>Yes</b>, in crisis', 'Special cases'], why: 'GBS: start IVIG within 2 weeks of the first weakness, exchange within 4. Equal results. One after the other is no better. In lupus they are for severe problems such as widespread clots.' },
      { label: 'Steroids', icon: 'pill', hot: true, cells: ['<b>No help</b>', '<b>Yes</b>, but may dip first', '<b>Yes</b>, main drug'], why: '<b>The exam row.</b> GBS: eight trials, no benefit, and pills may harm. MG: about 20–40% get weaker for a while, mostly in the first 2 weeks, so start with breathing watched.' },
      { label: 'Succinylcholine', icon: 'syringe', cells: ['<b>AVOID</b>: K⁺ surge', 'Needs more, less reliable', 'Usual rules'], why: 'In GBS the muscle grows extra receptors: potassium pours out and the heart can stop. In MG few receptors are left, so it works poorly at normal doses.' },
      { label: 'Rocuronium', icon: 'syringe', cells: ['Usual choice', '<b>Very sensitive</b>: lower dose', 'Usual rules'], why: 'In MG often about half the dose or less, and the block can last for hours. The airway team chooses. Your job: <b>say the diagnosis out loud</b> before the drugs are drawn up.' },
      { label: 'Pyridostigmine', icon: 'clock', cells: ['No', '<b>On time</b>. Often held on the vent', 'No'], why: 'It adds secretions. Many teams hold it while intubated and restart before extubation. <b>Get the order:</b> don’t hold or give it on your own.' }
    ]
  };
  D.meds = {
    labels: { give: 'Give', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'b',
    groups: [{ id: 'b', label: 'GBS + MG' }, { id: 'm', label: 'MG' }, { id: 'l', label: 'Lupus' }],
    items: [
      { id: 'ivig', group: 'b', name: 'IVIG', icon: 'droplets', tag: 'borrowed antibodies', dose: 'GBS: 0.4 g/kg IV daily for 5 days. MG: 1–2 g/kg total, split over days',
        give: ['Start slow, step up per pharmacy table', 'Vitals before, at each step, after'], hold: ['<b>Headache, chills:</b> slow or pause, call', 'Boxed warning: <b>clots, kidney injury</b>. Keep hydrated', 'Wheeze, hives, low BP: stop'] },
      { id: 'plex', group: 'b', name: 'Plasma exchange', icon: 'refresh', tag: 'washes antibodies out', dose: 'About 5 sessions, often every other day, through a large dialysis-type line',
        give: ['<b>Daily drugs after</b>, not before: they get washed out', 'IVIG just given? Ask before exchange'], hold: ['<b>Tingling lips, cramps:</b> low Ca²⁺ from citrate', 'Low BP, bleeding (clotting factors drop)', 'Line infection'] },
      { id: 'pyr', group: 'm', name: 'Pyridostigmine', icon: 'pill', tag: 'more signal', dose: 'Dose per order. <b>Time-critical</b>: 30–60 min before meals helps swallowing',
        give: ['Exactly on time, also overnight if ordered', 'NPO? Call for another route'], hold: ['Tiny pupils, drool, slow pulse: <b>too much</b>', 'IV and PO doses are not the same: double-check', 'On the ventilator: ask about holding'] },
      { id: 'pred', group: 'm', name: 'Prednisone', icon: 'gland', tag: 'slow, long-term', dose: 'Per order. Often low and slow, or high once IVIG / exchange has started',
        give: ['Morning, with food', 'Glucose checks'], hold: ['<b>May get weaker first</b>, mostly weeks 1–2', 'FVC checks go on', 'Never stop suddenly'] },
      { id: 'pulse', group: 'l', name: 'Methylprednisolone', icon: 'gland', tag: 'organ-saving pulse', dose: 'Kidney flare: often 250–500 mg IV a day for 1–3 days, then prednisone',
        give: ['Slow infusion, on a monitor', 'Infection looked for first'], hold: ['Glucose, BP, K⁺, sleep, mood', 'Hides fever'] },
      { id: 'hcq', group: 'l', name: 'Hydroxychloroquine', icon: 'pill', tag: 'the daily shield', dose: 'Home dose per order. Don’t let it drop off the list',
        give: ['Nearly all lupus patients take it', 'Stopping it can start a flare'], hold: ['<b>Long QT</b>: ECG, other QT drugs', 'Kidney failure: dose check'] }
    ]
  };

  /* ---------- 6) lupus ---------- */
  D.lupusfever = {
    cols: [{ label: 'Leans flare', sub: 'lupus is active', color: '#a61e4d', art: 'flare' }, { label: 'Leans infection', sub: 'on immune-blocking drugs', color: '#2b6e3a', art: 'bug' }],
    rows: [
      { label: 'Clues', icon: 'search', cells: ['Rash, sore joints, mouth sores, <b>like last time</b>', 'Shaking chills, cough, burning urine, <b>one spot</b>'], why: 'Ask the patient: “Does this feel like your usual flare?” Steroids can hide fever and belly pain.' },
      { label: 'Labs', icon: 'flask', cells: ['C3 / C4 <b>fall</b>, anti-dsDNA rises, blood in urine', '<b>CRP</b> and procalcitonin high, WBC high'], why: 'No single test decides. CRP also rises with inflamed joints or heart sac. A <b>low</b> WBC fits both.' },
      { label: 'Do', icon: 'check', cells: ['Steroids, organ checks', '<b>Cultures, early antibiotics</b>'], why: 'It can be both. In shock, don’t wait for the answer: cultures, antibiotics per order, and ask about stress-dose steroid.' }
    ]
  };
  D.lupus = { items: [
    { icon: 'kidney', label: 'Nephritis', sev: 'severe', text: 'Foamy or cola urine, new swelling, high BP, creatinine up. Urine protein, hourly output, daily weight. Avoid NSAIDs and ask about contrast.' },
    { icon: 'heart', label: 'Heart sac', sev: 'critical', text: 'Sharp chest pain, better sitting forward: <b>pericarditis</b>, common in lupus. Tamponade is rare (about 1 in 100) but deadly: low BP, full neck veins, narrowing pulse pressure. See <a href="../cardiovascular/cardiac-tamponade.html">Cardiac tamponade</a>.' },
    { icon: 'clot', label: 'Clots', sev: 'critical', text: '<b>Antiphospholipid antibodies</b> make blood clot, though the aPTT may read long. Never let the anticoagulant lapse without a plan. High-risk (“triple positive”): warfarin, <b>not a DOAC</b> (rivaroxaban, apixaban). <b>3 or more organs within a week</b> = catastrophic form: heparin, steroid, exchange or IVIG.' },
    { icon: 'gland', label: 'Stress dose', sev: 'moderate', text: 'On prednisone for weeks? The adrenals sleep. Low BP that ignores pressors: ask about hydrocortisone. See <a href="../endocrine/adrenal-insufficiency.html#stress">Who needs a stress dose?</a>' }
  ] };

  /* ---------- 7) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'lungs', label: 'Quiet breathing failure', when: 'GBS, MG', sev: 'critical', signs: ['Short phrases, weak neck, wet voice', 'FVC &lt; 20 mL/kg, NIF weaker than −30, or down 30%'], do: ['Sit up, suction, NPO, call the airway team', 'Name the disease before RSI drugs'] },
      { icon: 'pulse', label: 'Pulse crashes with suction', when: 'GBS, any day', sev: 'critical', signs: ['Pulse in the 30s, pause, BP falls'], do: ['<b>Stop the trigger</b>, oxygen, call', 'Atropine per order, pacing pads on'] },
      { icon: 'gauge', label: 'Sudden BP storm', when: 'GBS', sev: 'severe', signs: ['BP very high, sweating, flushed', 'Minutes later it may be very low'], do: ['Pain? Full bladder? Kinked tube? Fix that first', 'Drug needed: <b>short-acting, small dose</b> per order'] },
      { icon: 'heart', label: 'Lupus: chest pain, then low BP', when: 'any time', sev: 'critical', signs: ['Full neck veins, narrow pulse pressure', 'Or one swollen leg, sudden low SpO₂: clot'], do: ['Call, bedside echo, 12-lead', 'Ask about the anticoagulant: missed doses?'] }
    ]
  };

  /* ---------- 8) mini case ---------- */
  D.case = {
    title: 'Ms. R, 34, 62 kg',
    intro: 'Myasthenia for 4 years. Three days of cough, 38.7 °C, droopy lids, nasal voice. Chest X-ray: pneumonia. FVC 1,550 mL (<b>25 mL/kg</b>).',
    tiles: [{ key: 'fvc', label: 'FVC', unit: 'mL/kg' }, { key: 'nif', label: 'NIF', unit: 'cmH₂O' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }],
    ranges: { fvc: { lo: 30, critLo: 20 }, nif: { hi: -40, critHi: -30 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 20, critHi: 30 } },
    start: { fvc: 25, nif: -38, spo2: 96, rr: 22 },
    steps: [
      { label: 'Antibiotic', cue: 'New order: levofloxacin 750 mg IV now. What do you do?', options: [
        { text: 'Hang it now: sepsis can’t wait', why: 'Speed matters, but this class can push her into respiratory failure. A safer drug can start within minutes.' },
        { text: 'Hold all antibiotics until morning', why: 'Infection is what drives the crisis. Waiting makes it worse.' },
        { text: 'Call: ask for an antibiotic safer in MG', ok: true, why: 'Boxed warning for fluoroquinolones in MG. The order becomes ceftriaxone, given right away. Ask pharmacy to screen every new drug.' },
        { text: 'Give half the dose and watch closely', why: 'You can’t change a dose alone, and half still carries the risk.' }] },
      { label: '4 hours later', cue: 'FVC 1,180 mL (<b>19 mL/kg</b>), NIF −27. Pupils normal. She can’t hold her head up. SpO₂ 95%. Next?', vitals: { fvc: 19, nif: -27, spo2: 95, rr: 28 }, options: [
        { text: 'Call the airway team for a planned tube', ok: true, why: 'Under 20 mL/kg, NIF weaker than −30, weak neck, poor swallow. Plan it while SpO₂ is still good.' },
        { text: 'Get an ABG and call if the CO₂ is high', why: 'CO₂ climbs late. Waiting for it uses up the safe window. Call first.' },
        { text: 'Give an extra pyridostigmine tablet now', why: 'Choking risk by mouth, more secretions, and an extra dose needs an order.' },
        { text: 'Raise the oxygen and recheck in 2 hours', why: 'Oxygen fixes the number on the screen, not the weak muscles.' }] },
      { label: 'On the vent', cue: 'Intubated with a small rocuronium dose. Thick, copious secretions. Pyridostigmine by tube is due now. Next?', vitals: { fvc: 12, nif: -18, spo2: 98, rr: 16 }, options: [
        { text: 'Give it: MG drugs may never be missed', why: 'True on the ward. On a ventilator it mostly adds secretions.' },
        { text: 'Give double to get her off the vent', why: 'Too much causes weakness too: cholinergic crisis.' },
        { text: 'Skip it and just chart “patient NPO”', why: 'Holding may be right, but it is not your decision alone. Get the order and a restart plan.' },
        { text: 'Call to ask if it should be held for now', ok: true, why: 'Many teams hold it while intubated and restart before extubation. The order now says: hold, review daily.' }] },
      { label: 'IVIG', cue: 'IVIG day 1. After the third rate increase she writes “bad headache” and shivers. BP 128/76, no rash, no wheeze.', options: [
        { text: 'Keep the rate: headache is always harmless', why: 'Often mild, but it can be the start of a meningitis-like reaction. Act on it.' },
        { text: 'Pause or slow it, check vitals, and call', ok: true, why: 'Most reactions are rate-related. Per order: acetaminophen, fluids, then restart slower. Neck stiffness, dark urine or chest pain: stop and call again.' },
        { text: 'Stop it for good and list it as an allergy', why: 'This reaction usually settles at a slower rate. She needs this drug.' },
        { text: 'Speed it up so that it finishes sooner', why: 'Faster means more reactions, clots and kidney injury.' }] },
      { label: 'Day 6', cue: 'Extubated on day 4 (FVC 24 mL/kg). Prednisone was started on day 3. Today her lids droop again and FVC is 21 mL/kg. What is likely?', vitals: { fvc: 21, nif: -36, spo2: 97, rr: 20 }, options: [
        { text: 'An early dip from the steroid: call, watch FVC', ok: true, why: 'Up to about 2 in 5 get weaker before they get better, mostly in the first 2 weeks. More frequent FVC, tell the team, look for new infection. The steroid stays unless they change it.' },
        { text: 'Steroid allergy: stop the prednisone today', why: 'Not an allergy. Stopping suddenly is dangerous.' },
        { text: 'She is only tired: check again tomorrow', why: 'She is 1 mL/kg above the line. Tomorrow is too late.' },
        { text: 'IVIG has failed: she needs a ventilator now', why: 'Not at these numbers. Watch closely, plan early.' }], after: { fvc: 26, nif: -44, spo2: 98, rr: 16 } }
    ],
    summary: '<b>Take-home:</b> in MG, screen every new drug, trust the FVC and the neck, not the SpO₂, tube early and calmly, and expect a dip when steroids start.'
  };

  /* ---------- 9) quiz ---------- */
  D.quiz = [
    { tag: 'Which disease?', plan: [TP.au, TP.nm],
      q: 'A patient has had weakness for 3 days. Which set of findings points to Guillain-Barré rather than myasthenia gravis?',
      options: ['Droopy lids that are worse in the evening', 'Double vision, with normal knee reflexes', 'Numb feet, weak legs, no knee reflexes', 'Nasal voice that improves after a rest'], answer: 2,
      why: 'GBS hits the nerve: feeling and reflexes go, and it climbs. MG hits the junction: eyes and throat first, tires with use, reflexes and feeling normal.' },
    { tag: 'Breathing', plan: [TP.arf, TP.air],
      q: 'GBS, 80 kg. FVC was 3,000 mL this morning and is 1,520 mL now. NIF −26. SpO₂ 96%, PaCO₂ 41, RR 28. What is the BEST action?',
      options: ['Call the airway team to plan a tube now', 'Repeat the FVC with the morning labs', 'Start 4 L of oxygen and recheck in an hour', 'Wait: call when PaCO₂ goes above 50'], answer: 0,
      why: '19 mL/kg, down 49%, NIF weaker than −30. SpO₂ and CO₂ change last. A PaCO₂ of 41 at 28 breaths a minute is a warning.' },
    { tag: 'Weak on treatment', plan: [TP.au, TP.meds],
      q: 'A patient with MG had pyridostigmine doses raised twice this week. Now: weak, HR 46, pinpoint pupils, drooling, diarrhea, twitching. After airway support, what should the nurse expect?',
      options: ['An extra dose of pyridostigmine by mouth', 'Pyridostigmine held and atropine ordered', 'A magnesium infusion to stop the twitching', 'Metoprolol to protect the heart muscle'], answer: 1,
      why: 'Tiny pupils + slow pulse + pouring secretions = too much drug (cholinergic crisis). Magnesium and beta-blockers would add weakness.' },
    { tag: 'Intubation', plan: [TP.rsi, TP.au],
      q: 'The team is preparing to intubate a patient with GBS who has not moved the legs for 8 days. Which drug on the tray should the nurse speak up about?',
      options: ['Ketamine', 'Rocuronium', 'Propofol', 'Succinylcholine'], answer: 3,
      why: 'Paralyzed muscle releases a surge of potassium after succinylcholine: cardiac arrest. Rocuronium is the usual choice in GBS.' },
    { tag: 'BP storm', plan: [TP.hemo, TP.au],
      q: 'A ventilated patient with GBS suddenly has BP 206/114 and is sweating. An hour ago BP was 88/50. What should the nurse do FIRST?',
      options: ['Give a long-acting BP pill through the tube', 'Double the sedation until the BP is normal', 'Look for a trigger, such as a full bladder', 'Give a fast bolus of fluid to prevent a drop'], answer: 2,
      why: 'Unstable nerves overreact to pain, suction or a blocked catheter. Fix that, then call. If a drug is needed: small and short-acting, because BP can drop soon after.' },
    { tag: 'Steroid or not?', plan: [TP.au, TP.meds],
      q: 'The family of a patient with GBS asks, “My cousin with myasthenia got prednisone. Why not here?” Which answer is BEST?',
      options: ['“Trials show steroids don’t help in GBS.”', '“Steroids are too strong for a weak heart.”', '“Prednisone will be started after the IVIG.”', '“Steroids only work in younger patients.”'], answer: 0,
      why: 'Eight trials found no benefit in GBS, and pills may even harm. IVIG or plasma exchange works. In MG steroids do help, over weeks.' },
    { tag: 'Timing', plan: [TP.meds, TP.au],
      q: 'A patient with MG has plasma exchange at 10:00. The MAR lists routine daily doses of enoxaparin, prednisone and an IV antibiotic at 09:00. What is the BEST plan?',
      options: ['Give all three early, before the session', 'Skip all of the doses until tomorrow', 'Give them during the exchange itself', 'Ask to move the doses until after it'], answer: 3,
      why: 'Exchange can wash drugs out with the plasma. Retime with pharmacy. A first antibiotic dose for sepsis is different: do not delay it, call. Watch for tingling lips (low calcium), low BP and bleeding.' },
    { tag: 'Lupus', plan: [TP.tam, TP.emerg],
      q: 'A patient with lupus had sharp chest pain for 2 days that eased when leaning forward. Now BP 86/70, HR 124, full neck veins, clear lungs. What should the nurse prepare for?',
      options: ['A furosemide push and fluid restriction', 'Bedside echo and draining the heart sac', 'A higher dose of the home NSAID by mouth', 'A lung scan first, then a repeat BP check'], answer: 1,
      why: 'Pericarditis that turned into tamponade: narrow pulse pressure (16), full neck veins, clear lungs. Call now. Furosemide would drop the filling pressure and BP further.' }
  ];

  D.refs = {
    list: [
      'Leonhard SE, Mandarakas MR, Gondim FAA, et al. Diagnosis and management of Guillain-Barré syndrome in ten steps. Nat Rev Neurol. 2019;15(11):671-683. doi:10.1038/s41582-019-0250-9',
      'van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society guideline on diagnosis and treatment of Guillain-Barré syndrome. Eur J Neurol. 2023;30(12):3646-3674. doi:10.1111/ene.16073',
      'Lawn ND, Fletcher DD, Henderson RD, Wolter TD, Wijdicks EFM. Anticipating mechanical ventilation in Guillain-Barré syndrome. Arch Neurol. 2001;58(6):893-898.',
      'Wendell LC, Levine JM. Myasthenic crisis. Neurohospitalist. 2011;1(1):16-22.',
      'Narayanaswami P, Sanders DB, Wolfe G, et al. International consensus guidance for management of myasthenia gravis: 2020 update. Neurology. 2021;96(3):114-122. doi:10.1212/WNL.0000000000011124',
      'Myasthenia Gravis Foundation of America. MG cautionary drugs. myasthenia.org.',
      'Kidney Disease: Improving Global Outcomes (KDIGO) Lupus Nephritis Work Group. KDIGO 2024 clinical practice guideline for the management of lupus nephritis. Kidney Int. 2024;105(1S):S1-S69.',
      'Tektonidou MG, Andreoli L, Limper M, et al. EULAR recommendations for the management of antiphospholipid syndrome in adults. Ann Rheum Dis. 2019;78(10):1296-1304. doi:10.1136/annrheumdis-2019-215213',
      'Medicines and Healthcare products Regulatory Agency. Direct-acting oral anticoagulants (DOACs): increased risk of recurrent thrombotic events in patients with antiphospholipid syndrome. Drug Safety Update. June 2019. gov.uk.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2019 Guillain-Barré article was read online (figures not viewed). Everything on myasthenia, lupus, IVIG side effects, plasma exchange and paralytic drugs was checked in abstracts and search summaries only; a few bedside points (suction and bladder triggers in GBS, normal reflexes in MG) are standard teaching. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
