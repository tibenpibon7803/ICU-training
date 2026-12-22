/*
 * Neurological storming (paroxysmal sympathetic hyperactivity, PSH) — QUICK-format lesson (Neurological 2h, test plan I.D.2h). Page data for ShockUI
 * + LessonUI redflags + CardioUI spot + IcpUI icpick (assets/skills/icp.js) + SeizureUI ststorm (assets/neuro/seizure.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  All [F] from the 2020 review PMC7052349 unless marked: six signs (fast heart, fast breathing, high BP, high temperature, sweat, posturing); few patients show all six; fast heart in almost all; up to 72% of attacks follow harmless
 *    stimuli; triggers pain, suction, passive motion, turning; often starts within the first week after the injury; energy use in an attack 3 times the baseline; weight loss 25-29% by rehab; hot painful joints = extra bone;
 *    PSH is a diagnosis of exclusion (infection, drug fever, neuroleptic malignant syndrome, muscle breakdown, dehydration, seizure, lung clot).
 *  PSH-AM [F]: signs scored 0-3 each + likelihood tool 1 point per item; under 8 unlikely, 8-16 possible, 17 or more probable. [S] nurses usually chart the signs part, 11 likelihood items. The table itself is not reproduced.
 *  DRUGS [F, same review, Table 1; adult ranges from small studies]: morphine 1-10 mg IV (to 20 in severe cases); propranolol 20-60 mg every 4-6 h by mouth or tube; clonidine 100 mcg every 8-12 h; dexmedetomidine 0.2-0.7 mcg/kg/h;
 *    gabapentin from 100 mg every 8 h; bromocriptine 1-25 mg every 12 h, under 40 mg a day, can lower BP and raise seizure risk; baclofen from 5 mg every 8 h. Fentanyl: page gives no dose. No drug is proven best.
 *  LOOK-ALIKES: [S] serotonin: within about 12-24 h, clonus, wide pupils; neuroleptic malignant: days, lead-pipe stiffness, high CK. [L] thyroid storm: fever, HR 130+, AF (thyroid-data.js). [L] seizure and EEG (seizure-data.js).  [T] the other clues; full bladder and noise as triggers; "no calm gaps" for sepsis;
 *    haloperidol and metoclopramide can cause neuroleptic malignant syndrome; baclofen pump withdrawal; metoprolol reaches the brain less; clonidine and baclofen are not stopped suddenly.
 *  [T] numbers in the switch (HR 84 to 148 and so on) are a sketch of one patient; score them only with the real tool.
 * PATIENTS (fictional): switch Mr. T; game Mr. K, Ms. D, Mr. F, Mrs. G; quiz Mr. A, Ms. B, Mr. N, Mr. R, Ms. U.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', THY = '../endocrine/thyroid-disorders.html#treat', SEP = '../skills/rapid-response-sepsis.html#sepsis', PE = '../pulmonary/pulmonary-embolus.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2h. Neurological storming' }],
    end: 'Done with storming?',
    next: { pre: 'Next', label: 'Neurologic infectious disease', href: 'neurologic-infectious-disease.html' },
    endLinks: [{ label: 'Related: seizures', href: 'seizure-disorders.html', icon: 'bolt' }]
  };
  D.page = {
    title: 'Neurological storming',
    lead: 'After a brain injury, a small touch can set off the whole “fight or flight” system.',
    eyebrow: 'CCRN test plan · Neurological 2h',
    format: { type: 'quick', min: 8 },
    hero: ['#2a1636', '#6b2a5b', '#ff8787'],
    chips: ['Six signs together', 'Find the trigger', 'Rule out others'],
    sections: [
      { id: 'switch', nav: 'The switch', title: 'Key picture: tap a trigger', components: ['ststorm'] },
      { id: 'other', nav: 'Look-alikes', title: 'Storm, or something else?', components: ['icpick@like', 'spot'] },
      { id: 'treat', nav: 'Treat', title: 'Stop it, then prevent it', components: ['icpick@treat'] },
      { id: 'care', nav: 'Care + family', title: 'All day, and for the family', components: ['icpick@care', 'redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.ststorm = {
    base: { hr: 84, rr: 16, sbp: 124, temp: 37.2 }, storm: { hr: 148, rr: 38, sbp: 188, temp: 39.2 }, stop: 'Take the trigger away',
    calm: '<b>Mr. T, 26, day 6 after a severe head injury.</b> Quiet now, but the brakes are broken.',
    triggers: [
      { label: 'Turning', icon: 'bed', k: 1, on: '<b>Storm.</b> Minutes to hours if nothing changes. Six signs up at the same time.', off: '<b>Slower.</b> Pain drug <b>before</b> the turn, two helpers, slow hands, warm sheets.' },
      { label: 'Suction', icon: 'lungs', k: 1, on: '<b>Storm.</b> Coughing sets it off. Check the tube and SpO₂ first.', off: '<b>Calmer.</b> Suction only when needed, short pass, oxygen first, pain drug ready.' },
      { label: 'Noise', icon: 'szear', k: .6, on: '<b>A smaller storm.</b> Alarm, TV and three voices at once.', off: '<b>Calmer.</b> One voice, dim light, alarms answered fast.' },
      { label: 'Full bladder', icon: 'szbag', k: .85, on: '<b>Storm, and nobody touched him.</b> Look under the blanket.', off: '<b>Kinked catheter, 800 mL.</b> Check bladder and bowel every time.' },
      { label: 'Pain', icon: 'bolt', k: .9, on: '<b>Storm.</b> A broken rib or a tight cast can’t be told in words.', off: '<b>Calmer.</b> Treat pain on a schedule, not only when it storms.' },
      { label: 'Cold, wet', icon: 'droplets', k: .6, on: '<b>A smaller storm.</b> A wet gown or cold bath is enough.', off: '<b>Calmer.</b> Dry, light sheet, no shivering.' }
    ],
    score: { title: 'The PSH-AM score, the idea', bands: [['Under 8', 'unlikely', 'normal'], ['8–16', 'possible', 'moderate'], ['17 or more', 'probable', 'critical']], text: '0 to 3 points per sign, plus points for the story. Few patients show all six. Vital signs above are a sketch.' }
  };

  D.like = { cols: 4, start: 0, items: [
    { label: 'Sepsis', sev: 'critical', rows: [['eye', 'Clue', 'BP often <b>low</b>. No calm time between attacks.'], ['flask', 'Check', 'cultures, lactate, lungs, urine, lines. <a href="' + SEP + '">Sepsis</a>', 'do']] },
    { label: 'Lung clot', sev: 'critical', rows: [['eye', 'Clue', '<b>SpO₂ drops</b>, leg swollen, stays fast.'], ['flask', 'Check', 'CT of the lungs. <a href="' + PE + '">PE</a>', 'do']] },
    { label: 'Seizure', sev: 'critical', rows: [['eye', 'Clue', 'rhythmic jerks, eyes to one side, no trigger.'], ['szeeg', 'Check', 'EEG. A storm shows no seizure on it.', 'do']] },
    { label: 'Drug stopped', sev: 'severe', rows: [['eye', 'Clue', 'fentanyl, sedation, alcohol or <b>baclofen</b> stopped in the last days.'], ['list', 'Check', 'yesterday’s MAR. Baclofen pump empty? <b>Emergency.</b>', 'do']] },
    { label: 'Pain, tube', sev: 'severe', rows: [['eye', 'Clue', 'new after a procedure, tube move or fall.'], ['hand', 'Check', 'airway first, then head to toe.', 'do']] },
    { label: 'Serotonin', sev: 'severe', rows: [['eye', 'Clue', 'within a day of a new drug (linezolid, fentanyl, SSRI). <b>Foot beats when you push it (clonus)</b>, wide pupils.'], ['phone', 'Do', 'stop the drug, call pharmacy.', 'do']] },
    { label: 'NMS', sev: 'severe', rows: [['eye', 'Clue', 'neuroleptic malignant syndrome: days after haloperidol or metoclopramide. <b>Stiff like a pipe</b>, high fever, CK very high.'], ['phone', 'Do', 'stop the drug, cool, call.', 'do']] },
    { label: 'Thyroid', sev: 'moderate', rows: [['eye', 'Clue', 'AF, vomiting, big thyroid, missed pills.'], ['flask', 'Check', 'TSH, free T4. <a href="' + THY + '">Thyroid storm</a>', 'do']] }
  ], note: 'Storming is what is left after these are checked. The first attack always gets a call.' };

  D.spot = {
    title: 'Which one fits?', cols: 2,
    labels: { next: 'Next patient', perfect: 'perfect. You checked before you named it.', retry: 'right. Play again to lock it in.', done: 'See my score', it: 'It fits ', right: 'Right: ' },
    options: [{ id: 'psh', label: 'Storming' }, { id: 'sep', label: 'Sepsis' }, { id: 'pe', label: 'Lung clot' }, { id: 'ser', label: 'Serotonin' }],
    cases: [
      { clues: ['Mr. K, 22, head injury, day 8', 'HR 144, BP 182/94, after <b>every turn</b>', 'Then calm. Cultures, EEG clean'], answer: 'psh', why: 'Same trigger, signs rise together, calm in between, other causes checked.' },
      { clues: ['Ms. D, 40, head injury, day 10', 'HR 128, <b>BP 84/46</b>, 39.1 °C, never calm', 'Thick yellow sputum'], answer: 'sep', why: 'Low BP and no calm gaps. Storms push BP up.' },
      { clues: ['Mr. F, 51, pelvis and head injury', 'HR 132, RR 34, <b>SpO₂ 85%</b>, sudden', 'Left calf swollen'], answer: 'pe', why: 'Oxygen falls and stays low. A storm alone rarely does that.' },
      { clues: ['Mrs. G, 63, on an SSRI', '<b>Linezolid started yesterday</b>', 'Sweaty, wide pupils, foot beats'], answer: 'ser', why: 'New drug, fast start, clonus. Stop it and call.' }
    ]
  };

  D.treat = { cols: 3, start: 0, items: [
    { label: '1 Trigger', sev: 'critical', rows: [['eye', 'Look', 'airway, tube, kinks, bladder, bowel, skin, wet sheets, noise. <b>One minute, head to toe.</b>', 'do'], ['thermo', 'Cool', 'light sheet, fan, acetaminophen per order. No shivering.', 'do']] },
    { label: '2 Break it', sev: 'critical', rows: [['syringe', 'Morphine', 'the fast one. Reports use <b>1–10 mg IV</b>, start low per order. Fentanyl is the other choice.', 'do'], ['lungs', 'Watch', 'breathing, BP. It can drop fast when the storm ends.', 'nv']] },
    { label: '3 Block it', sev: 'severe', rows: [['heart', 'Propranolol', 'often <b>20–60 mg every 4–6 h</b> by tube. Reaches the brain; metoprolol does less.', 'do'], ['warn', 'Hold, ask', 'slow heart, low BP, asthma. Can hide a low sugar.', 'nv']] },
    { label: '4 Calm it', sev: 'severe', rows: [['drop', 'Dexmedetomidine', '<b>0.2–0.7 mcg/kg/h</b>. Still wakes for neuro checks.'], ['szpill', 'Clonidine', 'often 100 mcg every 8–12 h. Don’t stop suddenly.'], ['warn', 'Both', 'slow heart, low BP.', 'nv']] },
    { label: '5 Prevent', sev: 'moderate', rows: [['szpill', 'Gabapentin', 'for touch that hurts. Starts low, less in weak kidneys.'], ['szpill', 'Bromocriptine', 'for heat and sweat. Can lower BP and raise seizure risk.'], ['szpill', 'Baclofen', 'for stiffness. <b>Never stop suddenly.</b>', 'nv']] },
    { label: '6 Feed', sev: 'moderate', rows: [['flame', 'Why', 'an attack burns up to <b>3 times</b> the usual energy.'], ['check', 'Do', 'dietitian, daily weight, count sweat as fluid lost. Don’t stop feeds for long.', 'do']] }
  ], note: 'From one review of small studies. Follow the order.' };

  D.care = { cols: 4, start: 0, items: [
    { label: 'Chart it', sev: 'info', rows: [['list', 'Write', 'time, trigger, the six signs, how long, what helped. <b>The pattern makes the diagnosis.</b>', 'do']] },
    { label: 'Group it', sev: 'info', rows: [['clock', 'Plan', 'bundle care after the pain drug works, then real quiet time.', 'do']] },
    { label: 'Body', sev: 'moderate', rows: [['bandage', 'Skin', 'dry often, turn slowly.'], ['hand', 'Joints', 'warm, stiff hip or elbow: extra bone may grow. Call.']] },
    { label: 'Family', sev: 'normal', rows: [['sztalk', 'Say', '“His body’s alarm is stuck on. It looks frightening, but we know what it is and we are treating it.”', 'do'], ['hand', 'Show', 'one visitor, soft voice, still hand. Stop if his heart rate climbs.', 'do'], ['szban', 'Don’t', 'promise it means he is waking up, or that he is suffering. “We treat him as if he can feel.”', 'nv']] }
  ] };
  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'gauge', label: 'BP high with a slow heart', when: 'not a storm', sev: 'critical', signs: ['Pupil bigger, sleepier, odd breathing'], do: ['<b>High brain pressure.</b> Head up, call now'] },
    { icon: 'lungs', label: 'SpO₂ falls or stays low', when: 'any attack', sev: 'critical', signs: ['Tube moved, plug, clot'], do: ['Airway first. Bag, suction, call'] }
  ] };

  var TP = { st: 'Neurological storming', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['h. ' + TP.st] }, { label: 'Nursing actions', icon: 'check', items: [TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First step', plan: [TP.st, TP.emerg], q: 'Mr. A, day 7 after a brain injury, is suddenly soaked and stiff. HR 146, BP 184/96, SpO₂ 97%. Nobody has touched him. What comes first?',
      options: ['Give the next tube feeding a little early', 'Look for a trigger: tube, bladder, skin', 'Wait an hour to see if it passes', 'Ask the family to leave for the day'], answer: 1, why: 'A full bladder, kinked tube or wet sheet can start a storm. A fast head-to-toe look comes first, then the ordered drug if it goes on.' },
    { tag: 'Prevent', plan: [TP.st], q: 'Ms. B storms with every bath. Which plan is best?',
      options: ['Skip baths until she goes to rehab', 'Bathe her fast with four people talking', 'Give the ordered morphine during the storm only', 'Give the ordered pain drug before, then go slowly'], answer: 3, why: 'Preventing a storm is easier than stopping one. Treat first, wait until it works, warm water, few voices.' },
    { tag: 'Drug choice', plan: [TP.st], q: 'Mr. N gets propranolol by tube for storming. Before the next dose his HR is 48 and BP 92/50. What should the nurse do?',
      options: ['Hold it and call', 'Give it: storms may return', 'Give half and chart it', 'Give it with the bromocriptine'], answer: 0, why: 'Propranolol slows the heart and lowers BP. Bromocriptine can lower BP more. The team decides on the dose; the nurse does not halve it alone.' },
    { tag: 'Look-alike', plan: [TP.st, TP.emerg], q: 'Mr. R has had storms for a week: short, after turning, with high BP. Today he has been hot and fast for 5 hours. BP is 88/50. What is the best thought?',
      options: ['A longer storm: give the morphine again now', 'He is waking up: call the family', 'It may be sepsis: call, cultures, lactate', 'The room is too warm: open the door'], answer: 2, why: 'The pattern changed: no calm gap and a low BP. A patient who storms can also have sepsis. Morphine could lower the BP more.' },
    { tag: 'Food', plan: [TP.st], q: 'Ms. U has stormed for two weeks. Her weight is down 6 kg. Which action helps most?',
      options: ['Stop the feeds during all care and turns', 'Ask the dietitian for a new calorie goal', 'Weigh her once a month, on the same bed', 'Give plain water by tube when she sweats'], answer: 1, why: 'Each attack burns up to three times the usual energy, and sweat takes fluid. She needs more food, daily weights and fewer stops.' }
  ];
  D.refs = {
    list: [
      'Zheng RZ, et al. Identification and management of paroxysmal sympathetic hyperactivity after traumatic brain injury. Front Neurol. 2020;11:81. PMC7052349.',
      'Baguley IJ, Perkes IE, Fernandez-Ortega JF, et al. Paroxysmal sympathetic hyperactivity after acquired brain injury: consensus on conceptual definition, nomenclature, and diagnostic criteria. J Neurotrauma. 2014;31(17):1515-1520. doi:10.1089/neu.2013.3301.',
      'Perry PJ, Wilborn CA. Serotonin syndrome vs neuroleptic malignant syndrome: a contrast of causes, diagnoses, and management. Ann Clin Psychiatry. 2012;24(2):155-162. PMID 22563571.',
      'Medsafe (New Zealand). Neuroleptic malignant syndrome and serotonin syndrome. Prescriber Update. December 2012.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): the 2020 review was read in full (signs, score, drugs, energy). The rest is from abstracts, search extracts or common teaching (some triggers, clues, family words). Evidence is weak for every drug. The 2023 book gave the outline only.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
