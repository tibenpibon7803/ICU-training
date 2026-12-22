/*
 * Mood disorders, depression, anxiety — QUICK-format lesson (Behavioral and Psychosocial, test plan I.D.3e). Page data for ShockUI + RecoverUI (assets/behav/recover.js).
 *
 * SOURCES. [S] = abstract, label excerpt or search summary ONLY. [T] = common bedside teaching, no source opened. [L] = same as a live lesson on this site. NO source was read in full.
 *  [S] PHQ-2: 0-3 each, total 0-6, cut-off 3; sensitivity 83%, specificity 92% in the first study (Kroenke 2003); pooled 72-76% and 85-87%; 2 or more misses fewer (2016 and 2020 analyses). Wording on the page is ours.
 *  [S] Of patients sent to psychiatry for depression, 16% had delirium in one 2026 chart review; older studies higher. Quiet delirium: low alertness, few words, slow, staring; inattention separates it. [L] pad-data.js: CAM-ICU, RASS.
 *      The clue tool simply counts answers: OUR teaching rule, not a scale.
 *  [S] Slow breathing: three 5-minute breathing methods and meditation all lowered anxiety, 111 healthy volunteers (Balban 2023); background cites about 6 breaths a minute. 4 s in + 6 s out = 10 s = 6 a minute: OUR choice.
 *  [S] Antidepressant stopped: flu-like, dizzy, zaps, sleep loss, start after about 2 days; paroxetine high, fluoxetine low (AAFP 2006; CCJM 2022).
 *  [S] Do not crush: venlafaxine ER capsule label (not divided, crushed, chewed or put in water), Paxil CR label (swallow whole). [L] same rule in ngt-data.js.
 *  [S] Clozapine: after a gap of MORE than 2 days restart at 12.5 mg once or twice daily (Carlat; Oregon guide 2025; UK SPS). At exactly 2 days sources differ. Label 2026 has a restart section (text not seen) and says think of a lower dose when smoking stops.
 *      [T] fever, chest pain, no stool as alarms; ANC check.
 *  [S] Lithium: level 12 h after the dose; toxicity can occur near the usual level; raised by dehydration, low sodium, kidney disease, ACE inhibitors, ARBs, thiazides, loop diuretics, NSAIDs (US label 2018). Usual about 0.6-1.2 (StatPearls-type summary), over 1.5 = risk (reviews).
 *      Signs: vomiting, diarrhea, coarse shake, slurred speech, ataxia. Signs and level may not match.
 *  [L] Serotonin and NMS: same clues as storm-data.js (within a day, clonus, wide pupils; days after haloperidol or metoclopramide, stiff like a pipe, high fever, CK very high).
 *      [S] slow reflexes in NMS; cyproheptadine: weak evidence; dantrolene and bromocriptine for NMS debated (reviews 2012, MSD Manual). [T] diarrhea; benzodiazepine; antidopaminergic withdrawal.
 *  [L] QTc over 500 ms = danger; K 4 or more, Mg 2 or more: conduction-defects-data.js.  [T] citalopram, methadone in the QT list.
 *  [S] Mania look-alikes: steroids, levodopa, antidepressants, thyroid, infection, brain injury (secondary mania reviews). [T] low-stimulation care.
 *  [S] Music: patient-chosen music, anxiety down 36.5% by day 5 vs usual care, less sedation (Chlan 2013). Open visiting: family anxiety and depression lower, delirium NOT lower (Rosa 2019).
 *  [L] Low glucose: treat, recheck in 15 minutes: diabetes-data.js, dka-data.js.   [T] SpO₂ 88% with fast breathing: start oxygen at once, per protocol.
 *  [T] 12-lead within 10 minutes; panic peaks in minutes; benzodiazepine stopped suddenly = seizures; communication board; 988 line.
 *  [T] Not checked separately: slow reflexes in NMS, what happens with a full clozapine dose after a gap, day-by-day start of withdrawal.
 * PATIENTS (fictional): Mr. A 74, Ms. C 52, Mr. E 66; quiz: Ms. F, Mr. G, Ms. H, Mr. I, Ms. O.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', PAD = '../skills/sedation-pain-delirium.html', PE = '../pulmonary/pulmonary-embolus.html', ACS = '../cardiovascular/acs.html', STORM = '../neurological/neurological-storming.html', QT = '../cardiovascular/conduction-defects.html', SI = 'suicidal-ideation.html';

  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3e. Mood disorders' }],
    end: 'Done with mood disorders?',
    next: { pre: 'Next', label: 'Post-intensive care syndrome', href: 'pics.html' },
    endLinks: [{ label: 'Suicidal ideation', href: SI, icon: 'hand' }]
  };
  D.page = {
    title: 'Mood disorders, depression, anxiety',
    lead: '“Just anxious” or “just sad” is the last answer, not the first.',
    eyebrow: 'CCRN test plan · Behavioral 3e',
    format: { type: 'quick', min: 10 },
    hero: ['#241a4a', '#5a3f9e', '#ffc078'],
    chips: ['Anxious? Vitals first', 'Quiet? Test attention', 'Home drugs: ask today'],
    sections: [
      { id: 'body', nav: 'Body first', title: 'Key picture: is it really anxiety?', components: ['rcpick@worry'] },
      { id: 'panic', nav: 'Panic', title: 'Panic: breathe with the patient', components: ['rcbreath'] },
      { id: 'low', nav: 'Low mood', title: 'Sad, delirious or sedated?', components: ['rctabs@lowTabs'] },
      { id: 'drugs', nav: 'Home drugs', title: 'Home drugs that bite', components: ['rctabs@drugTabs'] },
      { id: 'be', nav: 'Be there', title: 'What helps, without a pill', components: ['rcpick@calm'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };
  var TP = { t: 'Mood disorders, depression, anxiety', b: 'conduct behavioral therapeutic interventions', tool: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['e. ' + TP.t] }, { label: 'Nursing actions', icon: 'check', items: [TP.b, TP.tool] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  D.worry = {
    art: 'worry', cols: 3, start: 'lung',
    items: [
      { id: 'lung', label: 'Low oxygen', sev: 'critical', rows: [['eye', 'See', 'restless, fast breathing, pulls at the mask.'], ['bolt', 'Do', 'SpO₂, sit up, start oxygen per protocol, call.', 'do']] },
      { id: 'clot', label: 'Lung clot', sev: 'critical', rows: [['eye', 'See', 'sudden air hunger, fast heart, one big leg. <a href="' + PE + '">PE</a>'], ['bolt', 'Do', 'call now. “I feel I will die” is a real sign.', 'do']] },
      { id: 'heart', label: 'Heart attack', sev: 'critical', rows: [['eye', 'See', 'chest, jaw or back pain, sweat, nausea. <a href="' + ACS + '">ACS</a>'], ['bolt', 'Do', '12-lead within 10 minutes, new rhythm?', 'do']] },
      { id: 'sugar', label: 'Low sugar', sev: 'critical', rows: [['eye', 'See', 'shaky, sweaty, odd behavior.'], ['bolt', 'Do', 'fingerstick now. Low? Treat per protocol, recheck in 15 minutes.', 'do']] },
      { id: 'brain', label: 'Withdrawal', sev: 'severe', rows: [['eye', 'See', 'shaking, sweat, sees things, day 1 to 4.'], ['rcsay', 'Ask', '“When was your last drink? Sleeping pill? Opioid?”', 'do']] },
      { id: 'drug', label: 'A drug', sev: 'severe', rows: [['eye', 'See', 'after albuterol, steroids, or metoclopramide or haloperidol (cannot sit still).'], ['bolt', 'Do', 'check the MAR times, tell the provider.', 'do']] }
    ],
    note: 'Also ask about pain and test for delirium. All clear? Then it can be anxiety.'
  };

  D.rcbreath = {
    gate: ['SpO₂ OK', 'Heart rhythm OK', 'No chest pain', 'Glucose OK'], inS: 4, outS: 6, rounds: 6,
    say: '<b>“I am staying with you. It will pass. Breathe with me.”</b> Eye level, slow voice.',
    end: 'One minute done. <b>Check: rate, SpO₂, “better, same, worse?”</b>',
    note: '4 seconds in, 6 out. A long, slow out-breath calms. Not for a patient who is tiring or short of oxygen. Worse or no better? Look for a cause again.'
  };

  D.lowTabs = [{ label: 'Which one?', icon: 'brain', comp: 'rcclue' }, { label: 'Two questions', icon: 'list', comp: 'rcphq' }];
  D.drugTabs = [{ label: 'Home drugs', icon: 'pill', comp: 'rcpick', key: 'home' }, { label: 'Serotonin or NMS?', icon: 'thermo', comp: 'rcvs' }];
  D.rcclue = {
    names: ['Depression', 'Delirium', 'Sedation'],
    cases: [{ label: 'Mr. A, 74', v: [1, 1, 1, 1] }, { label: 'Ms. C, 52', v: [0, 0, 0, 0] }, { label: 'Mr. E, 66', v: [2, 2, 2, 2] }],
    qs: [
      { label: 'How did it start?', opts: ['Slowly, over weeks', 'In hours, up and down', 'After a dose'] },
      { label: '“Squeeze when I say A”', opts: ['Slow, but correct', 'Misses, drifts off', 'Asleep between'] },
      { label: 'What do you hear?', opts: ['Clear, “no hope”', 'Mixed up, sees things', 'One word, slurred'] },
      { label: 'Awake?', opts: ['Awake, looks down', 'Changes all day', 'Needs voice or touch'] }
    ],
    text: [
      '<b>Fits depression.</b> Ask the two questions (next tab). Ask about suicide.',
      '<b>Fits quiet delirium.</b> CAM-ICU, then look for the cause: infection, drugs, oxygen. <a href="' + PAD + '#cam">How to test</a>',
      '<b>Fits sedation.</b> Breathing first: rate, SpO₂, CO₂. Then lighten per order and test again when awake.'
    ],
    mix: '<b>Not clear, sleepy, or any delirium sign?</b> Check breathing first, then work it up as delirium. A patient can have both.',
    note: 'Tap a patient or change the answers. It only counts clues; it is not a scale. New sleepiness always gets a call.'
  };
  D.rcphq = {
    title: 'Two-question screen (PHQ-2): the last 2 weeks',
    qs: ['Little joy or interest in things?', 'Feeling down or without hope?'],
    opts: ['not at all', 'some days', 'over half', 'almost daily'], cut: 3,
    low: '<b>Under 3.</b> Less likely. Still worried? Ask more.',
    high: '<b>3 or more: tell the team.</b> A screen, not a diagnosis. Ask about suicide today: <a href="' + SI + '">how to ask</a>.',
    note: 'Only when awake and CAM-ICU negative. Some units use 2 as the line, to miss fewer.'
  };

  D.home = {
    cols: 3, start: 'ssri',
    items: [
      { id: 'ssri', label: 'SSRI, SNRI', icon: 'pill', sev: 'severe', head: 'Missed? Sick within days', rows: [['eye', 'See', 'dizzy, nausea, “electric zaps”, no sleep. Paroxetine and venlafaxine are the worst.'], ['check', 'Do', 'ask to restart. By tube? <b>Never crush ER, XR or CR:</b> ask pharmacy for another form. New linezolid? Call pharmacy.', 'do']] },
      { id: 'cloz', label: 'Clozapine', icon: 'warn', sev: 'critical', head: 'Gap of 2 days? Do not just restart', rows: [['rcban', 'Never', 'give the old full dose after a gap. It is restarted low, often 12.5 mg. Call pharmacy.', 'nv'], ['eye', 'Watch', 'white cells, fever, chest pain, no stool. <b>Stopped smoking? The level climbs.</b>', 'do']] },
      { id: 'li', label: 'Lithium', icon: 'flask', sev: 'critical', head: 'Dry patient, toxic lithium', rows: [['eye', 'See', 'vomiting, big shakes, slurred, unsteady, confused. <b>Hold and call.</b>'], ['flask', 'Level', '12 hours after a dose. Usual about 0.6–1.2; over 1.5 mEq/L is danger, but signs can come sooner.'], ['warn', 'Raises it', 'dehydration, weak kidneys, NSAID, ACE inhibitor, ARB, diuretic.', 'nv']] },
      { id: 'benzo', label: 'Benzo', icon: 'bolt', sev: 'critical', head: 'Daily benzo stopped → seizure', rows: [['eye', 'See', 'shaking, sweat, fear, seizure.'], ['check', 'Do', 'tell the team on day 1. Taper per order, never a sudden stop.', 'do']] },
      { id: 'qt', label: 'Long QT', icon: 'pulse', sev: 'severe', head: 'They add up', rows: [['warn', 'Watch', 'citalopram, haloperidol, quetiapine, ondansetron, methadone.'], ['pulse', 'Do', 'EKG, K⁺, Mg²⁺. <b>QTc over 500 ms: hold and call.</b> <a href="' + QT + '">Long QT</a>', 'do']] },
      { id: 'mania', label: 'Mania', icon: 'flame', sev: 'severe', head: 'No sleep, fast talk, big plans', rows: [['flask', 'First', 'steroids? thyroid? delirium? an antidepressant?'], ['check', 'Do', 'dim, quiet, one voice, short clear limits, food, fluids, sleep. Home mood drug per order.', 'do']] }
    ]
  };
  D.rcvs = {
    heads: ['Serotonin', 'NMS'],
    rows: [
      ['pill', 'After', 'linezolid, fentanyl, SSRI, tramadol', 'haloperidol, metoclopramide'],
      ['clock', 'Speed', '<b>within a day</b>', '<b>days</b>'],
      ['legs', 'Muscles', '<b>foot beats (clonus)</b>, jumpy', '<b>stiff like a pipe</b>, slow reflexes'],
      ['eye', 'More', 'wide pupils, diarrhea', 'high fever, CK very high'],
      ['phone', 'Do', 'stop the drug, call pharmacy, cool, benzo per order', 'stop the drug, cool, call; dantrolene or bromocriptine only per order']
    ],
    note: 'Both can kill and both can overlap. See also <a href="' + STORM + '">Storming</a>. NMS = neuroleptic malignant syndrome.'
  };

  D.calm = {
    cols: 3, start: 'you',
    items: [
      { id: 'you', label: 'You', icon: 'user', sev: 'normal', rows: [['check', 'Do', 'sit down for two minutes, name, eye level. Say what comes next.', 'do'], ['rcban', 'Skip', '“Calm down.” “Don’t worry.”', 'nv']] },
      { id: 'board', label: 'A voice', icon: 'rcsay', sev: 'normal', rows: [['check', 'Do', 'board, pen, tablet, yes and no signs. Glasses and hearing aids on.', 'do']] },
      { id: 'music', label: 'Music', icon: 'rcmusic', sev: 'normal', rows: [['check', 'Do', 'the patient’s own songs, headphones, when he or she wants.', 'do'], ['info', 'Know', 'one trial on ventilators: about a third less anxiety, less sedation.']] },
      { id: 'fam', label: 'Family', icon: 'rcteam', sev: 'normal', rows: [['check', 'Do', 'longer visits, photos, a hand to hold.', 'do'], ['info', 'Know', 'one trial: family felt less anxious. Delirium did not change.']] },
      { id: 'night', label: 'Sleep', icon: 'rcmoon', sev: 'normal', rows: [['check', 'Do', 'dark and quiet at night, group care, daylight and moving by day.', 'do']] },
      { id: 'safe', label: 'Suicide?', icon: 'hand', sev: 'critical', rows: [['rcsay', 'Ask', '“Are you thinking about killing yourself?” Asking does not plant the idea.', 'do'], ['phone', 'Yes', 'stay, call, make the room safe. <a href="' + SI + '">Suicidal ideation</a>', 'do']] }
    ]
  };

  D.quiz = [
    { tag: 'First step', plan: [TP.t], q: 'Ms. F, day 2 after hip surgery, says “I am so anxious, I cannot breathe.” HR 128, RR 32, SpO₂ 88%. What comes first?',
      options: ['Coach slow breathing with her for five minutes', 'Give the PRN lorazepam and dim the lights', 'Start oxygen now and call for a lung clot', 'Ask her daughter to come and sit with her'], answer: 2,
      why: 'SpO₂ 88% is not anxiety. A sudden start after hip surgery fits a lung clot. Calming comes with the workup, not instead of it.' },
    { tag: 'Quiet patient', plan: [TP.t, TP.tool], q: 'Mr. G was cheerful yesterday. Today he stares, says little and misses half of the “squeeze on A” letters. What fits best?',
      options: ['New depression after bad news', 'Quiet (hypoactive) delirium', 'A normal need for rest', 'Refusal to work with staff'], answer: 1,
      why: 'Fast start and poor attention point to delirium. Depression comes slowly and attention usually holds. Look for the cause today.' },
    { tag: 'Lithium', plan: [TP.t], q: 'Ms. H takes lithium. After three days of vomiting she has coarse shaking and slurred speech. Which order should the nurse question?',
      options: ['Ibuprofen 600 mg for her back pain', 'Lithium level and basic chemistry', 'IV normal saline at 125 mL/h', 'Neuro checks every hour'], answer: 0,
      why: 'NSAIDs raise lithium and strain the kidneys. She is dry and looks toxic: hold lithium, get the level, give fluids and watch her closely.' },
    { tag: 'Which one?', plan: [TP.t], q: 'Mr. I takes sertraline. Linezolid was started yesterday. Now he is sweaty with wide pupils, and his foot beats when it is pushed up. What is most likely?',
      options: ['Neuroleptic malignant syndrome', 'Serotonin syndrome', 'Alcohol withdrawal', 'A panic attack'], answer: 1,
      why: 'Two serotonin drugs, start within a day, clonus and wide pupils. In NMS the start takes days and the muscles are stiff like a pipe.' },
    { tag: 'Clozapine', plan: [TP.t], q: 'Ms. O is admitted with pneumonia. Her clozapine 300 mg nightly was last taken four days ago. What is the safest action?',
      options: ['Give 300 mg tonight to catch up', 'Give half the dose, then watch', 'Leave it off until she goes home', 'Call for a low-dose restart plan'], answer: 3,
      why: 'After a gap this long, the full dose can drop BP, slow breathing and cause seizures. It is restarted low, per order. Leaving it off risks a severe relapse.' }
  ];

  D.refs = {
    list: [
      'Kroenke K, Spitzer RL, Williams JB. The Patient Health Questionnaire-2: validity of a two-item depression screener. Med Care. 2003;41(11):1284-1292. PMID 14583691.',
      'Identifying depression with the PHQ-2: a diagnostic meta-analysis. 2016. PMID 27371907.',
      'Delirium masquerading as depression. Palliative and Supportive Care. PMID 22329938.',
      'Balban MY, et al. Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Rep Med. 2023. PMCID PMC9873947.',
      'Antidepressant discontinuation syndrome. Am Fam Physician. 2006;74(3):449-456. PMID 16913164.',
      'Venlafaxine hydrochloride extended-release capsules: prescribing information. DailyMed.',
      'Paxil CR (paroxetine extended-release tablets): prescribing information. DailyMed.',
      'Clozaril (clozapine): prescribing information. US Food and Drug Administration; revised 2026.',
      'Lithium: prescribing information. US Food and Drug Administration; 2018.',
      'Perry PJ, Wilborn CA. Serotonin syndrome vs neuroleptic malignant syndrome: a contrast of causes, diagnoses, and management. Ann Clin Psychiatry. 2012;24(2):155-162. PMID 22563571.',
      'Chlan LL, et al. Effects of patient-directed music intervention on anxiety and sedative exposure in critically ill patients receiving mechanical ventilatory support. JAMA. 2013;309:2335-2344. PMCID PMC3683448.',
      'Rosa RG, et al. Effect of flexible family visitation on delirium among patients in the intensive care unit: the ICU Visits randomized clinical trial. JAMA. 2019;322(3):216-228. doi:10.1001/jama.2019.8766',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts, label excerpts and search summaries only; nothing was read in full. The breathing study was done in healthy volunteers, not ICU patients. Sources differ on lithium ranges and on clozapine after exactly 2 missed days: pharmacy decides. Drug treatment of serotonin syndrome and NMS is debated. The clue counter is our own teaching tool.',
    disclaimer: 'For education only. Patients are fictional. Toxic signs or QTc over 500 ms: hold the dose and call right away. Never stop for good, restart or change a psychiatric drug without an order. In danger now, in the US: call or text 988.'
  };
  window.SHOCK_DATA = D;
})();
