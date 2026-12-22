/*
 * Agitation — QUICK-format lesson (Behavioral 3a, test plan I.D.3a). Page data for ShockUI (exam, quiz) + CardioUI spot
 * + IcpUI icorder, icpick (assets/skills/icp.js) + CalmUI cbfind and drawings (assets/behav/calm.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  FIND IT   [S] Read the chart and examine before you sedate; pain, fear, delirium, low oxygen, withdrawal, fighting the ventilator: MSD Manual. [L] oxygen, tube, pain, glucose, bladder, then brain: pad-data.js, restr-data.js.
 *            [T] low BP, bleeding and low glucose as causes; the clues in the drawing.
 *  ORDER     [T] first 5 minutes; the glucose goal is per protocol.
 *  RASS      [L] +1 uneasy (restless), +2 thrashing (agitated), +3 pulls at tubes (very agitated), +4 violent (combative); common goal -2 to +1: pad-data.js (Sessler 2002, there [S]). What changes at each level: [T].
 *  DRUGS     [S] Match the drug to the cause: Project BETA overview (PMC3298232) [F]. Benzodiazepines first for alcohol withdrawal: reviews. Withdrawal begins 6-24 h after the last drink; delirium tremens about 48-96 h: AAFP and review extracts.
 *            [S] BETA drug paper as tabulated in a later review: known psychiatric illness, pill first (risperidone or olanzapine); drunk on alcohol, avoid adding a benzodiazepine: that review lists haloperidol alone. Benzodiazepines for stimulants: search summary of the BETA paper.
 *            [F] 2025 PADIS update, AACN article: dexmedetomidine over propofol for light sedation; not enough proof for benzodiazepines for anxiety. [L] opioid withdrawal within 12 h, taper: pad-data.js. No doses on this page.
 *            [S] haloperidol: not in Parkinson disease or Lewy body dementia (label).
 *  WORSE     [S] benzodiazepines and more delirium (PADIS 2018). [L] restraints: agitation often goes up (restr-data.js). [S] paralytics hide pain and fear, they do not treat them: MSD Manual.
 *  VENT      [T] patient, tube, machine; off the ventilator and bag with 100% oxygen if SpO2 falls and the cause is not clear. [S] fixing the mismatch can cut sedation.
 * PATIENTS (fictional), each used once. Game: Mr. N, Ms. O (88/50, MAP 63), Mr. P, Mrs. Q (168/96, MAP 120), Mr. R. Quiz: Ms. S (86/48, MAP 61), Mr. T, Mrs. U, Mr. W, Ms. Y.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', PAD = '../skills/sedation-pain-delirium.html', RES = '../skills/restraints-safety.html', AGG = 'aggression-violence.html', bed = window.CalmUI.bed;
  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3a. Agitation' }],
    end: 'Done with agitation?',
    next: { pre: 'Next', label: 'Aggression and violence', href: AGG },
    endLinks: [{ label: 'Skill: scoring RASS, CPOT, CAM-ICU', href: PAD, icon: 'brain' }]
  };
  D.page = {
    title: 'Agitation',
    lead: 'Agitation is a message. Read it before you quiet it.',
    eyebrow: 'CCRN test plan · Behavioral 3a',
    format: { type: 'quick', min: 9 },
    hero: ['#4a1c10', '#a63c14', '#ffd27a'],
    chips: ['Find it first', 'Air, BP, sugar', 'Then calm it'],
    sections: [
      { id: 'find', nav: 'Find it', title: 'Agitated? Find it first', components: ['cbfind'] },
      { id: 'first', nav: 'First 5 min', title: 'The first 5 minutes', components: ['icorder'] },
      { id: 'rass', nav: 'RASS, ventilator', title: 'RASS +1 to +4, ventilator', components: ['icpick@rass'] },
      { id: 'drugs', nav: 'Drugs', title: 'Which drug fits which cause?', components: ['icpick@drugs'] },
      { id: 'game', nav: 'Game', title: 'Five agitated patients', components: ['spot'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.cbfind = { firstLabel: 'Can kill now: check these first', thenLabel: 'Then look for', items: [
    { label: 'Air', icon: 'lungs', first: true, x: 150, y: 124, sev: 'critical', rows: [['eye', 'Look', 'SpO₂, color, chest rise, noisy breathing.'], ['check', 'Fix', '<b>oxygen, open the airway, suction,</b> call.', 'do']] },
    { label: 'Low BP', icon: 'cbclot', first: true, x: 194, y: 150, sev: 'critical', rows: [['eye', 'Look', 'BP, cold skin. <b>Bleeding?</b> Wound, drain, groin, belly, stool.'], ['check', 'Fix', 'call now. Press on what you can see. <b>Sedation can drop BP more.</b>', 'do']] },
    { label: 'Sugar', icon: 'drop', first: true, x: 44, y: 58, sev: 'critical', rows: [['eye', 'Look', 'sweaty, shaky, swinging. <b>Fingerstick.</b>'], ['check', 'Fix', 'low: dextrose per protocol, recheck in 15 minutes.', 'do']] },
    { label: 'Tube', icon: 'cbtube', first: true, x: 158, y: 88, sev: 'critical', rows: [['eye', 'Look', 'depth at the lip, CO₂ wave, bitten, plugged, kinked.'], ['check', 'Fix', '<b>hold the tube,</b> 100% oxygen, suction, call.', 'do']] },
    { label: 'Pain', icon: 'face', x: 120, y: 134, sev: 'severe', rows: [['eye', 'Look', 'ask, or score CPOT. Lying on a line? Wound?'], ['check', 'Fix', 'pain drug per order, turn, splint.', 'do']] },
    { label: 'Bladder', icon: 'cbblad', x: 150, y: 176, sev: 'severe', rows: [['eye', 'Look', 'kinked catheter? <b>Bladder scan.</b> Last stool?'], ['check', 'Fix', 'free the kink, toilet, bowel plan.', 'do']] },
    { label: 'Drugs', icon: 'cbpill', x: 212, y: 124, sev: 'severe', rows: [['eye', 'Look', 'new drug? <b>Something stopped?</b> Alcohol, opioid, sedative, nicotine.'], ['check', 'Fix', 'call: withdrawal protocol, or stop the new drug.', 'do']] },
    { label: 'Brain', icon: 'brain', x: 150, y: 28, sev: 'severe', rows: [['eye', 'Look', 'pupils, one weak side, CAM-ICU.'], ['check', 'Fix', 'new weak side: stroke alert. <a href="delirium.html">Delirium</a>: find the cause.', 'do']] },
    { label: 'Fear', icon: 'cbfear', x: 164, y: 60, sev: 'moderate', rows: [['eye', 'Look', 'wide eyes, can’t talk, can’t hear you, can’t sleep.'], ['check', 'Fix', 'your name, short words, glasses, letter board, family.', 'do']] }
  ] };

  D.icorder = {
    title: 'He is thrashing. What do you do?', intro: 'Unsafe order gets a warning.',
    done: 'The first three steps come fast, often at the same time. <b>If he can hurt you, step back first and call for help.</b>',
    items: [
      { id: 'go', text: 'Go in, stay, call a second pair of hands', after: [], early: '', why: 'One holds the tube, one looks for the cause.' },
      { id: 'air', text: 'SpO₂, breathing, tube. Oxygen if low', after: ['go'], early: 'Call for help first. You need four hands.', why: 'Low oxygen kills fastest and looks like panic.' },
      { id: 'bp', text: 'BP, pulse, glucose. Look for blood', after: ['go', 'air'], early: 'Airway first.', why: 'Restless and pale can be shock. Low sugar is quick to find.' },
      { id: 'body', text: 'Pain, bladder, lines, pupils', after: ['air', 'bp'], early: 'First air, BP and sugar.', why: 'Top to toe. Fix what you find.' },
      { id: 'drug', text: 'Still in danger: right drug, per order', after: ['air', 'bp', 'body'], early: 'Too soon. It can hide the cause, or stop his breathing.', why: 'Lowest dose that keeps him safe. Monitor on.' },
      { id: 'again', text: 'Recheck RASS, breathing and BP', after: ['drug'], early: 'There is nothing to recheck yet.', why: 'Too calm is a new problem. Tell the team what you found.' }
    ]
  };

  D.rass = { cols: 4, start: 0, items: [
    { label: '+1', sev: 'moderate', art: bed({ eyes: 'open', brow: 'worry', aL: 'fidget', aR: 'rest', tone: 1, hair: '#3a2c22', alt: 'Uneasy patient, one hand restless' }), rows: [['eye', 'Uneasy', 'fidgets, not forceful.'], ['cbtalk', 'You', 'sit down, ask what he needs, look for the cause now. <b>Often no drug.</b>', 'do']] },
    { label: '+2', sev: 'severe', art: bed({ eyes: 'wide', brow: 'worry', aL: 'fidget', aR: 'fidget', tube: 1, tone: 1, hair: '#3a2c22', alt: 'Thrashing patient, both hands moving' }), rows: [['eye', 'Thrashing', 'no aim, or fights the ventilator.'], ['lungs', 'You', 'full cause check. Don’t leave the room.', 'do']] },
    { label: '+3', sev: 'critical', art: bed({ eyes: 'wide', brow: 'angry', aL: 'reach', aR: 'fidget', tube: 1, sweat: 1, tone: 1, hair: '#3a2c22', alt: 'Patient reaching for the breathing tube' }), rows: [['eye', 'Pulls at tubes', '<b>danger to himself.</b>'], ['hand', 'You', 'one person guards the tube, one finds the cause. Provider to the bed. Restraint only if nothing else works. <a href="' + RES + '">How</a>', 'do']] },
    { label: '+4', sev: 'critical', art: bed({ eyes: 'wide', brow: 'angry', mouth: 'open', aL: 'swing', aR: 'swing', sweat: 1, tone: 1, hair: '#3a2c22', alt: 'Violent patient, both fists up' }), rows: [['eye', 'Violent', '<b>danger to you.</b>'], ['cbdoor', 'You', 'step back, exit behind you, security or behavioral team. One voice. <a href="' + AGG + '">De-escalate</a>', 'do']] },
    { label: 'Vent: patient', sev: 'severe', rows: [['eye', 'Look', 'pain, fear, fever, wants more air, biting, full bladder.'], ['check', 'Do', 'treat pain, talk him through a breath, recheck the RASS goal.', 'do']] },
    { label: 'Vent: tube', sev: 'critical', rows: [['eye', 'Look', 'depth, CO₂ wave, both sides moving, kink, plug, cuff leak.'], ['check', 'Do', 'unkink, suction, call respiratory.', 'do'], ['lungs', 'SpO₂ falling, no quick answer', 'off the ventilator, <b>bag with 100% oxygen,</b> call. High PEEP or airborne infection: per policy.', 'do'], ['warn', 'One side silent + low BP', 'tension pneumothorax? <b>Rapid response.</b>', 'nv']] },
    { label: 'Vent: machine', sev: 'severe', rows: [['eye', 'Look', 'which alarm? Water in the hose, loose hose, breaths that don’t match his.'], ['check', 'Do', 'drain, reconnect, ask respiratory to change the settings.', 'do']] }
  ], note: '<a href="' + PAD + '#rass">How to score RASS</a>' };


  D.drugs = { cols: 3, start: 0, items: [
    { label: 'Pain', sev: 'severe', rows: [['syringe', 'Fits', 'a pain drug, per order. Then rescore.', 'do'], ['warn', 'Not', 'a sedative alone. It hides the pain.', 'nv']] },
    { label: 'Alcohol stopped', sev: 'critical', rows: [['clock', 'When', 'starts 6–24 hours after the last drink. Worst around day 2–4.'], ['syringe', 'Fits', '<b>benzodiazepine per withdrawal protocol,</b> thiamine.', 'do'], ['warn', 'Not', 'dexmedetomidine alone: it does not stop seizures.', 'nv']] },
    { label: 'Opioid stopped', sev: 'severe', rows: [['eye', 'Clue', 'days on a drip, now off: yawns, sweats, cramps, runny nose.'], ['syringe', 'Fits', 'ask to restart low and go down slowly.', 'do']] },
    { label: 'On the vent', sev: 'info', rows: [['drop', 'Fits', 'pain drug first, then dexmedetomidine or propofol to the RASS goal, per order.', 'do'], ['warn', 'Watch', 'slow heart, low BP.']] },
    { label: 'Delirium', sev: 'severe', rows: [['search', 'Fits', 'the cause. Haloperidol only for severe fear or danger. <a href="delirium.html#drugs">Why</a>', 'do'], ['warn', 'Not', 'a benzodiazepine. Haloperidol: not in Parkinson or Lewy body disease.', 'nv']] },
    { label: 'Drunk now', sev: 'critical', rows: [['lungs', 'Risk', 'alcohol + a benzodiazepine can stop the breathing.'], ['check', 'Do', 'calm room, glucose, monitor. Drug only per order. <b>Withdrawal may come later.</b>', 'do']] },
    { label: 'Stimulants', sev: 'critical', rows: [['eye', 'Clue', 'cocaine, meth: wide pupils, hot, fast heart, high BP.'], ['syringe', 'Fits', 'usually a benzodiazepine, per order. Cool the patient.', 'do']] },
    { label: 'Mental illness', sev: 'info', rows: [['list', 'Check', 'was the home drug ordered?'], ['cbpill', 'Fits', 'offer it, <b>by mouth first</b>. Call psychiatry.', 'do']] },
    { label: 'Makes it worse', sev: 'critical', rows: [['cbban', 'Don’t', 'five people talking, “calm down!”, no glasses, no sleep.', 'nv'], ['cbstrap', 'Don’t', 'straps before a cause check.', 'nv'], ['cbban', 'Never', 'a paralytic to make him still. He would be awake and unable to move.', 'nv']] }
  ] };

  D.spot = {
    title: 'What is behind it?', cols: 2,
    labels: { next: 'Next patient', perfect: 'perfect. You found all five.', retry: 'right. Play again to lock it in.', done: 'See my score', it: 'Better answer: ', right: 'Right: ' },
    options: [{ id: 'air', label: 'Air or tube' }, { id: 'bleed', label: 'Bleeding' }, { id: 'sugar', label: 'Low sugar' }, { id: 'wd', label: 'Withdrawal' }, { id: 'bl', label: 'Full bladder' }],
    cases: [
      { clues: ['Mr. N, ventilated, calm a minute ago', 'High-pressure alarm', 'SpO₂ 87%'], answer: 'air', why: 'Hold the tube, 100% oxygen, suction. More sedation would hide it.' },
      { clues: ['Ms. O, 2 hours after a heart catheter', '“Something is wrong!” Back pain', 'HR 124, BP 88/50, cold hands'], answer: 'bleed', why: 'It can bleed behind the belly with a clean groin. Press above the site, call now.' },
      { clues: ['Mr. P, insulin drip still on', 'Tube feeding stopped for a scan', 'Soaked in sweat, swings at you'], answer: 'sugar', why: 'His glucose is 41. Stop the insulin, dextrose per protocol.' },
      { clues: ['Mrs. Q, hospital day 2, “a few glasses at night”', 'Hands shake, sweaty, sees ants', 'HR 122, BP 168/96, glucose 110'], answer: 'wd', why: 'Alcohol withdrawal. Call for the protocol. Untreated, it can end in seizures.' },
      { clues: ['Mr. R, catheter out 8 hours ago', 'Climbs over the rail, hand low on his belly', 'SpO₂ 97%, glucose 126'], answer: 'bl', why: 'Scan, then help him to the toilet. No drug needed.' }
    ]
  };

  var TP = { ag: 'Agitation', beh: 'conduct behavioral therapeutic interventions', emer: 'respond to behavioral emergencies (e.g., nonviolent crisis intervention, de-escalation techniques)', tool: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['a. ' + TP.ag] }, { label: 'Nursing actions', icon: 'check', items: [TP.emer] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Hidden shock', plan: [TP.ag, TP.emerg], q: '4 hours after belly surgery, Ms. S is restless. HR 128, BP 86/48 (MAP 61), SpO₂ 96%. A colleague offers midazolam. What is best?',
      options: ['Give it, then recheck the BP', 'Hold it and call: she may be bleeding', 'Give half and lower the lights', 'Tie her wrists to protect the wound'], answer: 1, why: 'Restless, fast heart and low BP after surgery is bleeding until proven otherwise. Midazolam can drop the BP further and hides the warning.' },
    { tag: 'Ventilator', plan: [TP.ag, TP.emerg], q: 'Mr. T fights the ventilator. The high-pressure alarm rings, SpO₂ falls from 97% to 84%, and you see no kink. What is the best next step?',
      options: ['Raise the propofol to the top of its range', 'Silence the alarm and call respiratory', 'Bag him with 100% oxygen and call', 'Wait for the blood gas before you act'], answer: 2, why: 'Oxygen is falling fast. Bagging takes the machine out of the problem: easy to bag points to the ventilator, hard to bag to the tube or chest.' },
    { tag: 'Withdrawal', plan: [TP.ag, TP.tool], q: 'Mrs. U is on hospital day 2. She shakes, sweats and picks at the sheets. HR 126, temp 38.0 °C, glucose 108. Her husband says she drinks every day. Which order fits best?',
      options: ['Haloperidol alone every 6 hours', 'Dexmedetomidine alone overnight', 'Diphenhydramine for sleep', 'A benzodiazepine per protocol'], answer: 3, why: 'Alcohol withdrawal needs a drug that also prevents seizures. Haloperidol and dexmedetomidine alone do not. Look for infection too: fever has more than one cause.' },
    { tag: 'RASS +3', plan: [TP.ag, TP.emer], q: 'Mr. W is at RASS +3 and reaches for his breathing tube. SpO₂ is 98%. What should the nurse do first?',
      options: ['Guard the tube and look for the cause', 'Step out and page the provider', 'Apply wrist restraints and go get help', 'Ask for a paralytic to protect the tube'], answer: 0, why: 'At +3 he is a danger to himself, so stay and protect the airway while a second person checks pain, bladder and tube. Restraint is a last step. A paralytic is not a calming drug.' },
    { tag: 'Fear', plan: [TP.ag, TP.beh], q: 'Ms. Y is awake on the ventilator at RASS +1, wringing her hands. Oxygen, BP, glucose and pain are fine. What helps most right now?',
      options: ['Lorazepam now and again at night', 'A quiet voice, facts, a letter board', 'Fewer visits from her family', 'More propofol until she sleeps'], answer: 1, why: 'She is scared and can’t speak. Give her a way to talk. There is not enough proof for benzodiazepines for ICU anxiety, and they are linked with delirium.' }
  ];
  D.refs = {
    list: [
      'Agitation, confusion, and neuromuscular blockade in critically ill patients. MSD Manual Professional Version.',
      'Holloman GH Jr, Zeller SL. Overview of Project BETA: best practices in evaluation and treatment of agitation. West J Emerg Med. 2012;13(1):1-2. doi:10.5811/westjem.2011.9.6865.',
      'Krupp A. Key takeaways from the 2025 focused update to the PADIS guidelines: updates, evidence gaps and implementation. American Association of Critical-Care Nurses. Published September 29, 2025.',
      'Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.',
      'Sessler CN, Gosnell MS, Grap MJ, et al. The Richmond Agitation-Sedation Scale: validity and reliability in adult intensive care unit patients. Am J Respir Crit Care Med. 2002;166(10):1338-1344.',
      'Alcohol withdrawal syndrome in medical patients. Cleve Clin J Med. 2016;83(1):67.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the AACN article and Project BETA overview in full, the rest as abstracts or extracts. The first 5 minutes, bedside clues, ventilator steps and RASS actions are common teaching. The 2023 book was the topic outline.',
    disclaimer: 'For education only. Fictional patients, simple drawings. Follow orders and your unit’s policies.'
  };
  window.SHOCK_DATA = D;
})();
