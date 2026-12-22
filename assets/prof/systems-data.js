/*
 * Systems Thinking — QUICK-format lesson (Professional, test plan II.G). Page data for ShockUI (exam, quiz) + IcpUI icpick, icorder (assets/skills/icp.js)
 * + HaiUI hatabs, hadecide, habundle (assets/multi/hai.js) + ThinkUI thcheese, thfish, thduel (assets/prof/think.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  CHEESE    [S] layers with holes that move; one hole seldom hurts, harm when they line up: Reason, BMJ 2000 extracts.
 *  5.0 / 50  [L] no trailing zero (ISMP list): drips-data.js. The story of Mr. V is invented; 5 units IV is his order, not advice.
 *  ERROR     [T] patient first, call, treat, chart facts, report. [S] event report is not part of the chart and is not mentioned there: nursing risk-management pages; protection differs by state.
 *            [S] honest early talk with an apology, led by a trained communicator: AHRQ CANDOR. Who tells: hospital policy.
 *            Too much insulin: glucose and potassium fall, repeat checks for hours [T]; dextrose per order or protocol.
 *  JUST CULTURE [S] human error = support, at-risk = coach, reckless = discipline; judge the choice, not the harm: ISMP (ECRI), CMPA, NERC slides.
 *  NEAR MISS [S] no harm by chance or because it was caught; definitions vary: AHRQ PSNet.
 *  SENTINEL  [S] reaches the patient; death, permanent harm or severe harm; needs an immediate look; not every one is an error: Joint Commission pages.
 *  ROOT CAUSE [S] RCA2: what happened, why, and actions; stronger actions rely less on memory; at least one strong or medium action: IHI.
 *  ALARMS    [F, public summary only] 89% to 99% of ECG alarms false or not important: AACN practice alert page (2018). [S] skin prep, new electrodes daily, limits set for the patient per policy, check settings each shift: summaries. Evidence limited, AACN says so.
 *  HIGH-ALERT [S] insulin, IV opioids, potassium chloride concentrate, IV adrenergic drugs, neuromuscular blockers: ISMP lists 2007 and 2018 (the 2024 list, which added tranexamic acid injection, was not opened: ISMP news extract [S]). Heparin [T].
 *  BARCODE   [S] 15 kinds of workaround, 31 causes, mostly design and workflow: Koppel 2008.
 *  TRANSPORT [S] at least 2 people, same monitoring as in the unit, airway tools, oxygen for the trip + 30 min; BP, pulse oximeter and cardiac monitor/defibrillator with every patient: Warren 2004 as quoted by others, original not opened; some hospital policies ask for less. [S] about 1 in 4 transports has some problem, pooled 26.2% (95% CI 15.0-39.2), studies very different: Murata 2022 abstract.
 *  DISCHARGE [S] plan follows the patient's goals and is checked again: 42 CFR 482.43.
 *  ASSIGNMENT [F] Synergy Model web page: patient needs drive the nurse competencies. Three nurses and patients are invented.
 *  DISASTER  [S] START: walking = green; breathing over 30, no wrist pulse or capillary refill over 2 s, or can't follow commands = red; not breathing: open the airway, starts to breathe = red, still nothing = black; the rest yellow: extracts of CHEMM, StatPearls and EMS training outlines (chemm.hhs.gov itself could not be opened; some protocols allow two airway tries or other rate limits). SALT adds quick life-saving steps and gray.
 * PATIENTS (fictional): Mr. V, 61 (insulin story, everywhere on the page). Match game: Mr. A, Mrs. B, Mr. C. Quiz: Mr. D, Ms. E, Mrs. N and four short lines.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#professional', SBAR = '../skills/sbar-handoff.html', INS = '../skills/insulin-drip.html';
  D.backnav = {
    back: { label: 'Professional', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Professional', href: LIST }, { label: 'G. Systems Thinking' }],
    end: 'Done with systems thinking?',
    next: { pre: 'Next', label: 'Full test plan', href: LIST }
  };
  D.page = {
    title: 'Systems Thinking',
    lead: 'Good systems catch human mistakes.',
    eyebrow: 'CCRN test plan · Professional G',
    format: { type: 'quick', min: 10 },
    hero: ['#16324f', '#3b5b7a', '#ffd43b'],
    chips: ['Patient first', 'Fix the hole, not the nurse'],
    sections: [
      { id: 'cheese', nav: 'Swiss cheese', title: 'Key picture: line up the holes', components: ['hatabs@cTabs', 'thcheese', 'icpick@traps'] },
      { id: 'error', nav: 'After an error', title: 'It happened. What now?', components: ['hatabs@eTabs', 'icorder', 'hadecide', 'icpick@terms'] },
      { id: 'cause', nav: 'Root cause', title: 'Find the cause, fix the system', components: ['hatabs@fTabs', 'thfish', 'thduel'] },
      { id: 'move', nav: 'On the move', title: 'Moving a patient safely', components: ['hatabs@mTabs', 'habundle', 'icpick@hand', 'hadecide@dis'] },
      { id: 'match', nav: 'Right nurse', title: 'Right nurse, right help', components: ['hatabs@nTabs', 'hadecide@match', 'icpick@res'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.cTabs = { tabs: [{ label: 'Swiss cheese', icon: 'thcheese', show: ['thcheese'] }, { label: 'Daily holes', icon: 'warn', show: ['icpick@traps'] }] };
  D.thcheese = {
    story: 'Mr. V needs <b>5 units</b> of insulin IV. The order says <b>5.0</b>: it looks like 50. <b>Tap a slice.</b>',
    open: [true, true, false, true],
    layers: [
      { label: 'Order', hole: 'it says 5.0. The dot is easy to miss.', hold: 'it says 5 units. No zero after the dot.' },
      { label: 'Pharmacy', hole: 'four stat orders at once. Nobody looks twice.', hold: 'the pharmacist calls: “Did you mean 5?”' },
      { label: 'Barcode', hole: 'the scanner is dead. The scan is skipped.', hold: 'scan and dose warning. The screen stops you.' },
      { label: '2nd nurse', hole: 'signs without looking.', hold: 'works out the dose alone, then compares.' }
    ],
    stop: function (l) { return l === 'Order' ? '<b>Safe from the start.</b> A clear order can’t be read as 50.' : '<b>Stopped at: ' + l + '.</b> One good layer was enough. <b>Report the near miss.</b>'; },
    hit: '<b>All four holes line up. Mr. V gets 50 units.</b> No single person did this.'
  };
  D.traps = { cols: 3, items: [
    { label: 'Alarms', icon: 'thbell', sev: 'severe', rows: [['thbell', 'Hole', 'in studies, <b>about 9 of 10 ECG alarms</b> were false or not important. So we stop hearing them.'], ['check', 'Do', 'look at the patient. Clean skin, fresh electrodes daily, limits that fit him, per policy.', 'do'], ['thban', 'Never', 'silence without looking.', 'nv']] },
    { label: 'High-alert', icon: 'syringe', sev: 'critical', rows: [['syringe', 'Hole', 'one slip can kill: <b>insulin, heparin, IV opioids, potassium, pressors, paralytics.</b>'], ['check', 'Do', 'per order and protocol. Smart pump limits on. Second check <b>done alone,</b> then compare. <a href="' + INS + '">Insulin drip</a>', 'do']] },
    { label: 'Barcode', icon: 'thscan', sev: 'severe', rows: [['thscan', 'Hole', 'scanning a spare wristband sticker or the empty box later. It defeats the check.'], ['check', 'Do', 'scan the band <b>on the patient,</b> then the drug, at the bedside.', 'do'], ['info', 'Broken', 'use the backup steps in policy, and report it today.']] },
    { label: 'Work-around', icon: 'refresh', sev: 'moderate', rows: [['refresh', 'Is', 'a shortcut because the system is slow or broken.'], ['phone', 'Do', 'don’t just get used to it. <b>Report what makes you do it.</b>', 'do']] },
    { label: 'Interrupted', icon: 'thtalk', sev: 'moderate', rows: [['thtalk', 'Hole', 'a question while you draw up a drug.'], ['check', 'Say', '“Two minutes, I am with a drug.” Lost your place? <b>Start again.</b>', 'do']] },
    { label: 'Handoff', icon: 'thpeople', sev: 'moderate', rows: [['thpeople', 'Hole', 'things get lost when care changes hands.'], ['check', 'Do', 'same order every time, at the bedside, look at the lines together. <a href="' + SBAR + '">Practice</a>', 'do']] }
  ] };

  D.eTabs = { tabs: [{ label: 'What first?', icon: 'list', show: ['icorder'] }, { label: 'Just culture', icon: 'thscale', show: ['hadecide'] }, { label: 'Words', icon: 'book', show: ['icpick@terms'] }] };
  D.icorder = {
    title: 'Mr. V got 50 units, not 5',
    intro: 'You see it one minute later.',
    items: [
      { id: 'see', text: 'Look at Mr. V and check his glucose', after: [], early: 'Who is in danger right now?', why: '<b>Patient first.</b> Always.' },
      { id: 'treat', text: 'Give dextrose per order or protocol', after: ['see'], early: 'Check him first.', why: 'Then glucose again and again, for hours. Watch potassium too: it falls.' },
      { id: 'call', text: 'Call the provider and the charge nurse', after: ['see'], early: 'Look at him first. It takes seconds.', why: 'Now, not after break. “I gave ten times the dose.”' },
      { id: 'chart', text: 'Chart the facts', after: ['see', 'treat', 'call'], early: 'He is not safe yet.', why: 'Dose, time, glucose, who you called, what you did. No blame, no guess.' },
      { id: 'tell', text: 'Tell Mr. V the truth, with the team', after: ['see', 'treat', 'call'], early: 'Make him safe first.', why: 'What happened, “we are sorry,” what we do now. Who leads the talk: hospital policy.' },
      { id: 'report', text: 'File the event report', after: ['see', 'treat', 'call'], early: 'Paper can wait. He can’t.', why: 'Separate from the chart. In most hospitals you <b>don’t mention the report in the chart.</b>' }
    ],
    done: '<b>Check him. Treat and call at the same time. Then facts, truth, report.</b> And you? Ask for support. Mistakes hurt nurses too.'
  };
  D.hadecide = { title: 'What kind of act is it?', opts: [{ id: 'e', label: 'Error', icon: 'info' }, { id: 'a', label: 'At-risk', icon: 'warn' }, { id: 'r', label: 'Reckless', icon: 'bolt' }], items: [
    { cue: 'He takes the wrong vial. The two look the same and stand side by side.', ans: 'e', why: 'A slip. <b>Support him, move the vials.</b>' },
    { cue: 'She scans a sticker, not the wristband. “Everybody does it, it is faster.”', ans: 'a', why: 'A shortcut that feels safe. <b>Coach her, and fix why it is faster.</b>' },
    { cue: 'He was coached twice. He knows the risk. He still signs the second nurse’s name himself.', ans: 'r', why: 'He knows the danger and does it anyway. <b>Discipline, per policy.</b>' },
    { cue: 'She silences a low SpO₂ alarm from the desk. “It’s always the probe.”', ans: 'a', why: 'She has stopped seeing the risk. <b>Coach her, and fix the false alarms.</b>' },
    { cue: 'She types 125 for 12.5. The patient is harmed.', ans: 'e', why: 'Still a slip. <b>Judge the choice, not the harm.</b> Ask why the pump let it through.' }
  ], done: '<b>Error: support. At-risk: coach. Reckless: discipline.</b> Each time, also ask what in the system made it easy.' };
  D.terms = { cols: 2, items: [
    { label: 'Near miss', icon: 'thshield', sev: 'moderate', rows: [['thshield', 'Is', 'a mistake that <b>did no harm,</b> by luck or because someone caught it.'], ['check', 'Do', 'report it. It is a free lesson.', 'do']] },
    { label: 'Adverse event', icon: 'warn', sev: 'severe', rows: [['warn', 'Is', '<b>harm from care,</b> not from the disease. Not always a mistake.']] },
    { label: 'Sentinel event', icon: 'bolt', sev: 'critical', rows: [['bolt', 'Is', 'death, permanent harm or severe harm from a safety event. <b>Look into it at once.</b>'], ['phone', 'You', 'patient first, call the chain of command, keep the equipment as it is, per policy.', 'do']] },
    { label: 'Root cause', icon: 'thfish', rows: [['thfish', 'Is', 'a team asks “why?” until it finds what to <b>fix in the system.</b>'], ['thban', 'Not', '“Who did it?”', 'nv']] }
  ] };

  D.fTabs = { tabs: [{ label: 'Fishbone', icon: 'thfish', show: ['thfish'] }, { label: 'Which fix is stronger?', icon: 'thshield', show: ['thduel'] }] };
  D.thfish = { head: ['50 units', 'not 5'], items: [
    { label: 'People', rows: [['search', 'Why', 'fourth night in a row. A new second nurse, afraid to ask.'], ['check', 'Fix', 'limits on nights in a row. “Stop me” is welcome.', 'do']] },
    { label: 'Order', rows: [['search', 'Why', 'the order screen allowed “5.0”.'], ['check', 'Fix', 'the screen removes the zero. <b>Strong fix.</b>', 'do']] },
    { label: 'Place', rows: [['search', 'Why', 'dim drug room, phone ringing, three questions.'], ['check', 'Fix', 'better light, a no-talk zone.', 'do']] },
    { label: 'Devices', rows: [['search', 'Why', 'the scanner battery was dead. The spare too.'], ['check', 'Fix', 'charging dock on each cart, checked each shift.', 'do']] },
    { label: 'Policy', rows: [['search', 'Why', 'it says “double check,” not how.'], ['check', 'Fix', 'one clear way: alone, then compare.', 'do']] },
    { label: 'Handoff', rows: [['search', 'Why', 'the day nurse knew the scanner was down. It was not in report.'], ['check', 'Fix', 'add “broken equipment” to the handoff sheet.', 'do']] }
  ] };
  D.thduel = { title: 'Which fix is stronger?', items: [
    { cue: 'Orders with “5.0”', a: 'The screen will not accept 5.0', b: 'An e-mail: please be careful', ans: 'a', why: 'The computer never gets tired.' },
    { cue: 'Concentrated potassium vials on the unit', a: 'A bright red warning sticker', b: 'Take the vials off the unit', ans: 'b', why: 'What is not there can’t be picked up.' },
    { cue: 'Pump rates typed ten times too high', a: 'A pump limit you can’t pass', b: 'A yearly class on pumps', ans: 'a', why: 'Classes fade. A hard stop does not.' },
    { cue: 'Scans skipped at night', a: 'A poster: always scan!', b: 'A charged spare scanner on every cart', ans: 'b', why: 'Make the right way the easy way.' }
  ], done: '<b>The best fix does not need a good memory.</b> Classes and posters help, but only next to a stronger fix.' };

  D.mTabs = { tabs: [{ label: 'Trip to CT', icon: 'thbag', show: ['habundle'] }, { label: 'Leaving the ICU', icon: 'thexit', show: ['icpick@hand'] }, { label: 'Disaster', icon: 'thflag', show: ['hadecide@dis'] }] };
  D.habundle = { sets: [
    { label: 'Before you go', icon: 'list', title: 'Before you go', items: [
      { t: 'Do we need this trip today?', ok: true, why: 'In studies, about 1 in 4 trips had some problem. Ask if it can be done at the bedside.' },
      { t: 'CT is ready right now', ok: true, why: 'Call first. No waiting in the hall.' },
      { t: 'Two trained people or more', ok: true, why: 'Usually the nurse and respiratory therapy if he is on a ventilator. Unstable? A provider too, per policy.' },
      { t: 'Tube and lines tight, depth noted', ok: true, why: 'Most lines are pulled during a slide.' },
      { t: 'Hold the pressor for the trip', why: 'His pressure would fall in the elevator. All needed drips go with him.' },
      { t: 'Alarms off, the hall is loud', why: 'You need them most now.' }], done: '<b>Ready to pack.</b>' },
    { label: 'Take along', icon: 'thbag', title: 'Take along', items: [
      { t: 'Monitor: ECG, SpO₂, BP', ok: true, why: 'The same watching as in the ICU. CO₂ too if he has a tube.' },
      { t: 'Bag, mask, suction', ok: true, why: 'If the tube comes out, you can still breathe for him.' },
      { t: 'Oxygen: the trip + 30 minutes', ok: true, why: 'Elevators get stuck. Your policy may ask for more.' },
      { t: 'Emergency drugs, charged pumps', ok: true, why: 'And a spare bag if a pressor runs low. The guideline sends a <b>defibrillator with every ICU patient.</b> Check your policy.' },
      { t: 'Oxygen for exactly 10 minutes', why: 'No reserve. One delay and it is empty.' },
      { t: 'Only the chart, to read on the way', why: 'Papers don’t watch a patient. Your eyes stay on him.' }], done: '<b>Roll.</b> Look at him, the monitor and the tube at each stop. Full check when you are back.' }
  ] };
  D.hand = { cols: 3, items: [
    { label: 'Risk', icon: 'warn', sev: 'severe', rows: [['warn', 'Know', 'fewer checks, new team, old orders. <b>Things get lost.</b>'], ['eye', 'Look', 'is he really stable enough today? Worried? Say so before he goes.', 'do']] },
    { label: 'Clean up', icon: 'list', rows: [['check', 'Do', 'compare all medicines. ICU-only drugs stopped? <b>Lines and Foley out</b> if not needed.', 'do']] },
    { label: 'Handoff', icon: 'thtalk', rows: [['thtalk', 'Say', 'how sick, story, to-do list, <b>“if this happens, do that.”</b> They say it back. <a href="' + SBAR + '">I-PASS</a>', 'do']] },
    { label: 'Pending', icon: 'clock', rows: [['clock', 'Name', 'tests not back yet, and <b>who will look at them.</b>', 'do']] },
    { label: 'Family', icon: 'thpeople', rows: [['thpeople', 'Tell', 'new room, new team, when he moves. Glasses, teeth, hearing aid go along.', 'do']] },
    { label: 'Home', icon: 'home', rows: [['home', 'Early', 'case manager <b>in the first days:</b> equipment, rehab, rides, cost.', 'do'], ['star', 'Goal', 'the plan follows what <b>he</b> wants.']] }
  ] };
  D.dis = { title: 'Many hurt, few hands', cols: 2, opts: [{ id: 'r', label: 'Red: now', icon: 'bolt' }, { id: 'y', label: 'Yellow: can wait', icon: 'clock' }, { id: 'g', label: 'Green: walks', icon: 'user' }, { id: 'b', label: 'Black: no breath', icon: 'x' }], items: [
    { cue: 'He walks up to you with a cut arm.', ans: 'g', why: 'Can walk = green.' },
    { cue: 'She can’t walk. She breathes 36 times a minute.', ans: 'r', why: 'Over 30 breaths a minute = red.' },
    { cue: 'Broken leg. Breathes 22, wrist pulse is there, squeezes your hand when asked.', ans: 'y', why: 'Can’t walk, but breathing, pulse and mind are OK.' },
    { cue: 'He does not breathe. You open his airway. Still nothing.', ans: 'b', why: 'Always open the airway first. If he starts to breathe, he is <b>red.</b> Still nothing = black. Hard, but the goal is now <b>the most lives.</b>' }
  ], done: '<b>Red if any one: breathes over 30, no pulse at the wrist, can’t follow a command.</b> Starts to breathe only after you open the airway? Red too.', note: 'START triage, adults. Many places use SALT: similar colors, plus gray. In the ICU: follow the hospital’s command center.' };

  D.nTabs = { tabs: [{ label: 'Match them', icon: 'thpeople', show: ['hadecide@match'] }, { label: 'Get help', icon: 'phone', show: ['icpick@res'] }] };
  D.match = { title: 'You are in charge. Who takes whom?', opts: [{ id: 'a', label: 'Ana, CRRT expert', icon: 'star' }, { id: 'b', label: 'Ben, 2 years ICU', icon: 'user' }, { id: 'c', label: 'Cam, floor float', icon: 'thexit' }], items: [
    { cue: '<b>Mr. A:</b> CRRT, two pressors, both going up.', ans: 'a', why: 'Unstable and complex. He needs the deepest skill, and likely her full time.' },
    { cue: '<b>Mr. C:</b> on a ventilator, same settings for 3 days, calm, follows commands.', ans: 'b', why: 'Needs ICU skills, but he is predictable.' },
    { cue: '<b>Mrs. B:</b> no drips, eats, walks. Moves to the floor tomorrow.', ans: 'c', why: 'Fits what Cam does every day. Cam also needs a named buddy.' }
  ], done: '<b>The patient’s needs pick the nurse.</b> Not turns, not friendship, not only numbers. Things change? Change the assignment.', note: 'The idea behind the AACN Synergy Model.' };
  D.res = { cols: 3, items: [
    { label: 'Case manager', icon: 'home', rows: [['home', 'For', 'rehab, equipment, insurance, home nurse.'], ['clock', 'When', '<b>early,</b> not on the last day.', 'do']] },
    { label: 'Social work', icon: 'thpeople', rows: [['thpeople', 'For', 'no home, no ride, money, safety, family stress, who decides.']] },
    { label: 'Cost', icon: 'thcoin', rows: [['thcoin', 'You can', 'ask “do we still need this?” Daily labs, lines, extra supplies.', 'do'], ['thban', 'Never', 'cut what keeps him safe.', 'nv']] },
    { label: 'Too many', icon: 'warn', sev: 'severe', rows: [['warn', 'Unsafe', 'say it <b>now, with facts:</b> “Two unstable patients. I can’t watch both.”'], ['phone', 'Then', 'charge nurse, supervisor, chain of command, per policy.', 'do'], ['thban', 'Never', 'walk away from a patient.', 'nv']] },
    { label: 'Pharmacist', icon: 'flask', rows: [['flask', 'For', 'odd dose, mixing, kidneys, cheaper drug.']] },
    { label: 'Your voice', icon: 'thflag', rows: [['thflag', 'Join', 'unit council, safety huddle. <b>You see the holes first.</b>', 'do']] }
  ] };

  var TP = 'Systems Thinking', AL = 'Manage device alarms based on change in patient condition', TR = 'intrahospital transport';
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Professional Caring & Ethical Practice', icon: 'hand', items: ['G. ' + TP] }, { label: 'Nursing actions', icon: 'check', items: [AL] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TR] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. This part (20%) builds on the AACN Synergy Model.'
  };
  D.quiz = [
    { tag: 'What first?', plan: [TP], q: 'The nurse finds that an antibiotic meant for another patient has been running into Mr. D for five minutes. What should the nurse do first?',
      options: ['Call the pharmacy to ask about side effects', 'Stop the infusion and assess Mr. D', 'File the event report while it is fresh', 'Tell the charge nurse about the mix-up'], answer: 1, why: 'Stop the harm and look at the patient: breathing, skin, blood pressure, allergies. Then call the provider and charge nurse. The report comes last.' },
    { tag: 'Just culture', plan: [TP], q: 'A nurse takes the wrong vial. The two look alike and share a bin. The patient is not harmed. What is the best response from the manager?',
      options: ['Give a written warning, so it is taken seriously', 'Let it go, because nobody was harmed', 'Support the nurse and separate the vials', 'Send all staff an e-mail to read labels'], answer: 2, why: 'A slip needs support and a system fix. Blame hides the next error. No harm is luck, not proof of safety. An e-mail is a weak fix.' },
    { tag: 'Near miss', plan: [TP], q: 'Before giving heparin, Ms. E’s nurse sees that the bag has the wrong strength. The nurse sends it back. What should happen next?',
      options: ['Nothing more, since it never reached Ms. E', 'Write in the chart that pharmacy made an error', 'Tell the pharmacist quietly and move on', 'Report it as a near miss in the safety system'], answer: 3, why: 'The next bag may not be caught. A report lets the hospital find the hole. The chart is for Ms. E’s care, not for blame.' },
    { tag: 'Alarms', plan: [TP, AL], q: 'A monitor alarms for “leads off” and false V-tach all shift. The patient is awake and stable. What is the best action?',
      options: ['Clean the skin and put on new electrodes', 'Turn off the arrhythmia alarm until morning', 'Lower the alarm volume so he can sleep', 'Ask the monitor tech to ignore that room'], answer: 0, why: 'Check him, then fix the cause: poor contact. The other three hide a real V-tach.' },
    { tag: 'Going home', plan: [TP], q: 'Mrs. N lives alone on the third floor. She is on ICU day 2 and will likely need home oxygen and rehab. When should the nurse involve the case manager?',
      options: ['On the day that she goes home', 'Today, while she is still in the ICU', 'When the floor nurse asks for it', 'After her family asks about costs'], answer: 1, why: 'Oxygen, rehab and insurance take days. An early start prevents a rushed, unsafe discharge.' },
    { tag: 'Assignment', plan: [TP], q: 'A telemetry nurse floats to the ICU. Which patient is the best match?',
      options: ['On norepinephrine, dose going up since noon', 'Back from open heart surgery two hours ago', 'New trach today, thick secretions, anxious', 'Heart failure, off all drips, moving out today'], answer: 3, why: 'Stable, predictable and close to what this nurse does every day. The others can change in minutes and need ICU skills.' }
  ];
  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN Synergy Model for Patient Care. aacn.org.',
      'American Association of Critical-Care Nurses. Practice alert: managing alarms in acute care across the life span: electrocardiography and pulse oximetry. 2018. aacn.org.',
      'Reason J. Human error: models and management. BMJ. 2000;320(7237):768-770. PMC1117770.',
      'Institute for Safe Medication Practices. The differences between human error, at-risk behavior, and reckless behavior are key to a just culture. home.ecri.org.',
      'Institute for Safe Medication Practices. High-alert medications in acute care settings. home.ecri.org.',
      'Institute for Healthcare Improvement. RCA2: improving root cause analyses and actions to prevent harm. ihi.org.',
      'Agency for Healthcare Research and Quality. Communication and Optimal Resolution (CANDOR) toolkit. ahrq.gov.',
      'Agency for Healthcare Research and Quality. PSNet primer: adverse events, near misses, and errors. psnet.ahrq.gov.',
      'The Joint Commission. Sentinel event. jointcommission.org.',
      'Koppel R, Wetterneck T, Telles JL, Karsh BT. Workarounds to barcode medication administration systems. J Am Med Inform Assoc. 2008;15(4):408-423. PMC2442264.',
      'Warren J, Fromm RE Jr, Orr RA, Rotello LC, Horst HM. Guidelines for the inter- and intrahospital transport of critically ill patients. Crit Care Med. 2004;32(1):256-262.',
      'Murata M, Nakagawa N, Kawasaki T, et al. Adverse events during intrahospital transport of critically ill patients: a systematic review and meta-analysis. Am J Emerg Med. 2022;52:13-19.',
      '42 CFR 482.43. Condition of participation: discharge planning. ecfr.gov.',
      'Chemical Hazards Emergency Medical Management (CHEMM). START adult triage algorithm. chemm.hhs.gov.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the AACN Synergy page and the public summary of the alarm alert were read. All other sources: search extracts and abstracts. The transport number (about 1 in 4) varies widely between studies. The wording on the defibrillator was seen only as quoted by others; hospital policies differ. High-alert examples: older ISMP lists. A 2024 list exists; we did not open it. Heparin: common teaching. Triage steps vary a little between local protocols. Rules on event reports and on telling the patient differ by state and hospital. The 2023 book was not opened for this page.',
    disclaimer: 'For education only. Patients and staff are fictional. Follow provider orders, your state’s law and your hospital’s policy.'
  };
  window.SHOCK_DATA = D;
})();
