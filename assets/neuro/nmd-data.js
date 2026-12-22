/*
 * Neuromuscular disorders — QUICK-format lesson (Neurological 2i, test plan I.D.2i). Page data for ShockUI + CardioUI spot + NgtUI ngtabs
 * + IcpUI icpick + NsurgUI (assets/neuro/nsurg.js: nspic path, crisis; nstire).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search summary only, [T] = common teaching, no source opened.
 *  - 20/30/40: vital capacity under 20 mL/kg, NIF (MIP) weaker than -30, MEP under 40, or a fall over 30% went with needing a ventilator in Guillain-Barre: Lawn 2001 [S].
 *    Same lines as the live autoimmune and spinal cord injury lessons. Studied in Guillain-Barre; used in myasthenia by habit [T]. About 17% of patients who never needed a ventilator also had a vital capacity under 20: critical care reference site [S].
 *  - Airway team is called as soon as one 20/30/40 line or the 30% fall is crossed: same trigger as the live autoimmune lesson. Under 15 mL/kg = at the bedside now: Leonhard 2019 gives under 15-20 mL/kg or under 1 L (read for the live autoimmune lesson) [F].
 *  - Tool numbers (fictional): 60 kg, first set 2,400 mL = 40 mL/kg, NIF -60, MEP 80. "Close" colors (25 mL/kg, -40, 50, fall over 15%) and the SpO2 / CO2 steps are a teaching model [T]. A CO2 that rises only late: same model as the autoimmune lesson.
 *  - Normal oxygen does not rule out high CO2: in 297 blood gases, high CO2 with normal oxygen in 36% (motor neuron disease) and 54% (other neuromuscular disease): Gray 2024 [S].
 *  - Oxygen without breathing support can raise CO2 in neuromuscular weakness: small case series, reviews [S].
 *  - ALS: BiPAP often from a vital capacity under 50% of predicted, or earlier with symptoms; longer survival: Dorst 2019 and cohort studies [S]. Page gives no percent.
 *  - Guillain-Barre: legs then arms, reflexes down or gone; IVIG 0.4 g/kg a day x 5 days, exchange about five sessions, equal; steroids no help; mind intact: Leonhard 2019 [F], van Doorn 2023 [S]. BP and rhythm swings: Leonhard 2019 [F]. Suction can drop the pulse, short-acting drugs [T].
 *  - Succinylcholine contraindicated in Guillain-Barre (potassium, arrest): case reports [S]. In ALS (denervated muscle) also avoided [T].
 *  - Myasthenia: steroids can worsen it first, about 20-40%, mostly weeks 1-2; pyridostigmine often held on the ventilator; infection is the top trigger; exchange lowers Ca2+ and washes drugs out; IVIG boxed warning clots and kidney; hives, wheeze or low BP = stop: live autoimmune lesson, all [S].
 *  - Drug list: fluoroquinolones (boxed warning), IV magnesium, beta-blockers, macrolides: Myasthenia Gravis Foundation of America list [S]. Aminoglycosides: 2021 review [S]. "Not absolute bans" [S].
 *  - Cholinergic crisis signs, rare today: reviews [S].
 *  - Muscle weakness from critical illness: see the live Muscular deconditioning lesson.
 * PATIENTS (fictional): five in the game, one each in the questions. Q1 65 kg: 2,730 / 65 = 42; 1,690 / 65 = 26; fall 38%.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', AUTO = '../hematology/autoimmune-disorders.html', DEC = '../musculoskeletal/muscular-deconditioning.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2i. Neuromuscular disorders' }],
    end: 'Done with neuromuscular disorders?',
    next: { pre: 'Next', label: 'Neurosurgery', href: 'neurosurgery.html' },
    endLinks: [{ label: 'Deeper: myasthenia and Guillain-Barré', href: AUTO, icon: 'virus' }]
  };
  D.page = {
    title: 'Neuromuscular disorders (e.g., ALS, neuromyopathies)',
    lead: 'Weak legs are scary. Weak breathing kills, and SpO₂ tells you last.',
    eyebrow: 'CCRN test plan · Neurological 2i',
    format: { type: 'quick', min: 8 },
    hero: ['#2b1240', '#6b2f86', '#f7a36b'],
    chips: ['20 / 30 / 40', 'SpO₂ drops last', 'No “sux” in GBS'],
    sections: [
      { id: 'path', nav: 'The break', title: 'Key picture: where does it break?', components: ['nspic@path'] },
      { id: 'tire', nav: 'Breathing', title: 'Who is tiring?', components: ['nstire'] },
      { id: 'mg', nav: 'Myasthenia', title: 'Myasthenia: too little or too much?', components: ['ngtabs@mgTabs', 'nspic@crisis', 'icpick@drugs'] },
      { id: 'care', nav: 'Care', title: 'At the bedside', components: ['icpick@care'] },
      { id: 'game', nav: 'Game', title: 'Five weak patients', components: ['spot'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.path = { art: 'path', cols: 4, start: 1, items: [
    { id: 'als', label: 'ALS', sev: 'severe', rows: [['brain', 'Motor neurons die', 'thin, twitching muscles. Speech, swallow, breath go. <b>Feeling stays.</b>'], ['hand', 'Watch', 'choking, weak cough, morning headache (CO₂).', 'do']] },
    { id: 'gbs', label: 'GBS', sev: 'critical', rows: [['spine', 'Nerve cover is stripped', 'often after an infection. <b>Climbs up from the feet, reflexes gone.</b>'], ['hand', 'Watch', 'breathing, BP and pulse swings.', 'do']] },
    { id: 'mg', label: 'MG', sev: 'critical', rows: [['eye', 'Message is blocked', '<b>droopy lids, double vision.</b> Tires with use, better with rest. Reflexes stay.'], ['hand', 'Watch', 'swallow, voice, breathing.', 'do']] },
    { id: 'cim', label: 'CIM', sev: 'moderate', rows: [['legs', 'Muscle itself is sick', 'after sepsis, long ICU stay. Both sides weak, hard to wean. <b>Face usually spared.</b>'], ['user', 'Do', 'move early: <a href="' + DEC + '">Muscular deconditioning</a>.', 'do']] }
  ] };

  D.nstire = {
    who: '<b>Ms. T, 60 kg, GBS.</b> This is her first set. Slide down: what alarms first?', kg: 60, base: { vc: 2400, nif: 60, mep: 80 }, max: { vc: 2800, nif: 80, mep: 100 },
    text: {
      ok: '<b>No line crossed.</b> Repeat on schedule. The trend matters most.',
      near: '<b>Getting close.</b> Tell the team. Repeat sooner.',
      call: '<b>Call now, airway team too.</b> Under 20, 30 or 40, or down more than 30%.',
      tube: '<b>Under 15 mL/kg: airway team at the bedside now.</b> A planned tube is safer than a crash tube.'
    },
    note: 'VC = vital capacity. Lines from a GBS study, used in MG too. Wet voice, weak neck, short phrases: call.'
  };

  D.mgTabs = { tabs: [{ label: 'Two crises', icon: 'eye', show: ['nspic@crisis'] }, { label: 'Risky drugs', icon: 'nspill', show: ['icpick@drugs'] }] };
  D.crisis = { art: 'crisis', cols: 2, items: [
    { id: 'less', label: 'Myasthenic', sev: 'critical', rows: [['warn', 'Too little drug effect', 'infection, surgery, missed pills. <b>Common.</b>'], ['check', 'Expect', 'airway, find the trigger, IVIG or exchange.', 'do']] },
    { id: 'more', label: 'Cholinergic', sev: 'severe', rows: [['warn', 'Too much drug effect', 'wet everywhere, slow pulse, diarrhea. <b>Rare.</b>'], ['check', 'Expect', 'airway, hold pyridostigmine, atropine, per order.', 'do']] }
  ], note: 'Not sure? Airway first, and call. No “test” pill.' };
  D.drugs = { cols: 3, items: [
    { label: 'Antibiotics', icon: 'virus', sev: 'critical', rows: [['icban', 'Ask first', '<b>gentamicin, levofloxacin, ciprofloxacin, azithromycin.</b>', 'nv'], ['phone', 'Do', 'infection is the top trigger: get a safer one fast, not none.', 'do']] },
    { label: 'Magnesium', icon: 'flask', sev: 'critical', rows: [['icban', 'IV Mg²⁺', 'blocks the same gap. Only if truly needed.', 'nv'], ['lungs', 'Do', 'slow, with breathing watched. Ask pharmacy.', 'do']] },
    { label: 'Heart', icon: 'heart', sev: 'severe', rows: [['warn', 'Beta-blockers', 'can make MG worse. Some eye drops too.'], ['phone', 'Do', 'ask before the first dose. Don’t stop a home dose alone.', 'do']] },
    { label: 'Steroids', icon: 'nspill', sev: 'severe', rows: [['warn', 'Help later', 'but MG can get <b>worse first</b>, mostly in weeks 1–2.'], ['lungs', 'Do', 'keep up the breathing checks.', 'do']] },
    { label: 'Paralytics', icon: 'syringe', sev: 'critical', rows: [['warn', 'MG', 'reacts strongly to rocuronium: long block.'], ['ictalk', 'Do', '<b>say “myasthenia” out loud</b> before the tube.', 'do']] },
    { label: 'Home pills', icon: 'clock', sev: 'moderate', rows: [['clock', 'Pyridostigmine', '<b>on time.</b> Can’t swallow? Call for another way.'], ['lungs', 'On the vent', 'often held: more spit. Get the order.']] }
  ], note: 'A warning list, not a ban list: sometimes there is no better drug.' };

  D.care = { cols: 3, items: [
    { label: 'IVIG', icon: 'droplets', sev: 'moderate', rows: [['clock', 'Give', 'start slow, step up. Vitals each step.'], ['warn', 'Watch', 'headache, chills: slow it, call. Clots, kidneys. <b>Hives, wheeze or low BP: stop, call.</b>']] },
    { label: 'Exchange', icon: 'refresh', sev: 'severe', rows: [['warn', 'Watch', 'low BP, <b>tingling lips = low Ca²⁺</b>, bleeding, line.'], ['clock', 'Drugs', 'ask which doses to give <b>after</b>: it washes them out.', 'do']] },
    { label: 'GBS swings', icon: 'pulse', sev: 'critical', rows: [['heart', 'BP and pulse jump', 'both ways. Suction can stop the pulse: be ready.'], ['syringe', 'Treat', 'short-acting drugs, small doses, per order. <b>Steroids don’t help GBS.</b>']] },
    { label: 'Tube', icon: 'lungs', sev: 'critical', rows: [['icban', 'GBS, ALS', '<b>no succinylcholine:</b> K⁺ can jump and stop the heart.', 'nv'], ['ictalk', 'Say it', 'name the disease before drugs are drawn up.', 'do']] },
    { label: 'ALS: air', icon: 'nsmask', sev: 'critical', rows: [['lungs', 'BiPAP', 'does the lifting. <b>Oxygen alone can hide a rising CO₂.</b>'], ['phone', 'Do', 'low SpO₂: give O₂, <b>and</b> call for breathing help and a gas. Suction, cough assist.', 'do']] },
    { label: 'ALS: voice', icon: 'nstalk', sev: 'info', rows: [['nstalk', 'Mind usually clear', 'letter board, eye blinks, a call light he can press.'], ['user', 'Ask early', 'tube, trach, comfort? <b>His goals, before the crisis.</b>', 'do']] }
  ] };

  D.spot = {
    title: 'Where is the break?', cols: 2,
    labels: { it: '', next: 'Next patient', perfect: 'perfect. You found every break.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'n', label: 'Motor neuron' }, { id: 'g', label: 'Nerve' }, { id: 'j', label: 'Gap' }, { id: 'm', label: 'Muscle' }],
    cases: [
      { clues: ['Ms. O, 34: diarrhea 2 weeks ago', 'Tingling feet, then weak legs, now arms', 'No knee reflexes'], answer: 'g', why: 'Climbing, no reflexes: Guillain-Barré. Vital capacity and NIF now.' },
      { clues: ['Mr. P, 61: lids droop by evening', 'Sees double, chews slowly', 'Better after a nap'], answer: 'j', why: 'Tires with use: myasthenia. Check swallow and breathing.' },
      { clues: ['Mr. W, 58: weaker for 10 months', 'Thin, twitching hands, slurred speech', 'Feels touch everywhere'], answer: 'n', why: 'Wasting and twitching with normal feeling: ALS.' },
      { clues: ['Ms. J, 66: septic shock, day 12 on the vent', 'Both arms and legs barely lift', 'Smiles and frowns well'], answer: 'm', why: 'Weak limbs, face spared, after sepsis: critical illness weakness. Nerves are often sick too.' },
      { clues: ['Ms. L, 45: got levofloxacin yesterday', 'Nasal voice, lids down, neck weak', 'Reflexes normal'], answer: 'j', why: 'Hidden myasthenia, unmasked by a drug. Call: breathing check, other antibiotic.' }
    ]
  };

  var TP = { nm: 'Neuromuscular disorders (e.g., ALS, neuromyopathies)', sw: 'swallow evaluation', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['i. ' + TP.nm] }, { label: 'Nursing actions', icon: 'check', items: [TP.sw] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Trend', plan: [TP.nm, TP.emerg], q: 'Mr. E, 65 kg, has Guillain-Barré. Vital capacity was 2,730 mL (42 mL/kg) at 08:00 and is 1,690 mL (26 mL/kg) at 16:00. SpO₂ 97%, CO₂ 39. What should the nurse do?',
      options: ['Repeat it at the next shift', 'Start oxygen at 2 L by cannula', 'Call now: he is tiring fast', 'Chart it: 26 is a safe number'], answer: 2, why: 'He lost 38% in 8 hours. More than 30% down is a warning by itself. SpO₂ and CO₂ look fine until late.' },
    { tag: 'Drug check', plan: [TP.nm], q: 'Ms. H has myasthenia gravis and pneumonia. Which new order should the nurse question first?',
      options: ['Gentamicin IV every 24 hours', 'Acetaminophen for fever', 'Heparin under the skin', 'Swallow evaluation today'], answer: 0, why: 'Aminoglycosides weaken the nerve-to-muscle signal. She still needs an antibiotic quickly: ask for a safer one.' },
    { tag: 'ALS', plan: [TP.nm, TP.emerg], q: 'Mr. C has ALS and wears 4 L oxygen. SpO₂ is 96%, but he is sleepy with a morning headache. RR 26, shallow. What does the nurse suspect?',
      options: ['A normal night without good sleep', 'Rising CO₂ from weak breathing', 'Too little oxygen in his blood', 'A new side effect of his feeding'], answer: 1, why: 'Oxygen keeps the SpO₂ pretty while CO₂ climbs. He needs a blood gas and help with breathing, such as BiPAP, if it fits his goals.' },
    { tag: 'Airway', plan: [TP.nm], q: 'A patient with Guillain-Barré, weak for 10 days, needs a breathing tube. Which drug on the tray should make the nurse speak up?',
      options: ['Rocuronium', 'Ketamine', 'Etomidate', 'Succinylcholine'], answer: 3, why: 'Weak, nerve-damaged muscle can pour out potassium after succinylcholine. The heart can stop.' },
    { tag: 'Crisis', plan: [TP.nm, TP.emerg], q: 'Ms. B takes pyridostigmine. She is weak, drools, has diarrhea, HR 46 and pinpoint pupils. Which picture fits best?',
      options: ['Myasthenic crisis: too little drug effect', 'Guillain-Barré: nerves losing their cover', 'Cholinergic crisis: too much drug effect', 'Steroid dip: weaker in the first weeks'], answer: 2, why: 'Tiny pupils, wet and slow pulse mean too much signal. Airway first. Expect an order to hold the drug, and atropine.' }
  ];
  D.refs = {
    list: [
      'Lawn ND, Fletcher DD, Henderson RD, Wolter TD, Wijdicks EFM. Anticipating mechanical ventilation in Guillain-Barré syndrome. Arch Neurol. 2001;58(6):893-898.',
      'Leonhard SE, Mandarakas MR, Gondim FAA, et al. Diagnosis and management of Guillain-Barré syndrome in ten steps. Nat Rev Neurol. 2019;15(11):671-683. doi:10.1038/s41582-019-0250-9',
      'van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society guideline on diagnosis and treatment of Guillain-Barré syndrome. Eur J Neurol. 2023;30(12):3646-3674. doi:10.1111/ene.16073',
      'Narayanaswami P, Sanders DB, Wolfe G, et al. International consensus guidance for management of myasthenia gravis: 2020 update. Neurology. 2021;96(3):114-122. doi:10.1212/WNL.0000000000011124',
      'Myasthenia Gravis Foundation of America. MG cautionary drugs. myasthenia.org.',
      'Dorst J, Ludolph AC. Non-invasive ventilation in amyotrophic lateral sclerosis. Ther Adv Neurol Disord. 2019;12:1756286419857040.',
      'Gray E, Menadue C, Piper A, Wong K, Kiernan M, Yee B. Hypercapnia is not excluded by normoxia in neuromuscular disease patients: implications for oximetry. ERJ Open Res. 2024;10(4):00927-2023.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2019 Guillain-Barré article was read in full for our autoimmune lesson; everything else as abstracts or search extracts. Oxygen raising CO₂ in ALS rests on small case series. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
