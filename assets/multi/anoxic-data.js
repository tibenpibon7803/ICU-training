/*
 * Anoxic injury — QUICK-format lesson (Multisystem, test plan I.E.2). Page data for ShockUI (exam, quiz) + IcpUI icpick (assets/skills/icp.js)
 * + HaiUI hatabs (assets/multi/hai.js) + HostsUI hobrain, howall (assets/multi/hosts.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 * No source was read in full for this page.
 *  BRAIN MAP  [S] hippocampus, cortex, basal ganglia and Purkinje cells of the cerebellum are hurt first; brainstem lasts longer (reviews, animal and slice work, one human autopsy series); hippocampus cells die over days. [S] MRI after arrest: hippocampus and basal ganglia (2017 review).
 *             [T] blackout within about 10-20 seconds, real damage from about 4-6 minutes at normal temperature. The start and end minute of each color is a sketch, not a measurement.
 *  ORGANS     [S] kidney injury in more than half after arrest; liver ("hypoxic hepatitis") 11% in one out-of-hospital study; weak heart often recovers within about 72 h. [T] gut.
 *  AFTER ROSC [S] AHA 2025 Part 11 and algorithm: MAP at least 65; SpO2 90-98% (PaO2 60-105); temperature control at least 36 h if not responding to verbal commands. 32-37.5 C: one summary of the AHA text; [L] same as code-data.js, enceph-data.js, thermo-data.js.
 *             [L] PaCO2 35-45, glucose avoid under 70 and over 180: code-data.js. [S] Europe: SpO2 94-98%.
 *  CATH       [S] AHA 2025: emergent with lasting ST elevation (class 1), with cardiogenic shock, repeated ventricular arrhythmia or ongoing ischemia (2a), coma included; suspected heart cause without these: before discharge.
 *  SEIZURES   [S] AHA 2025: do not treat myoclonus that has no EEG match only to stop the movement; a trial of a nonsedating drug may be reasonable for borderline EEG patterns; EEG is on the algorithm.
 *  OUTCOME    [S] AHA 2025: many tests together, at least 72 h after normal temperature. Diagram: pupils and corneal reflexes 72 h or later, N20 48 h or later, NSE within 72 h, MRI day 2-7, EEG burst suppression or status 72 h or later without sedation; good signs: withdraws or better, continuous EEG, normal NSE, clean MRI.
 *             [T] what can fool each test (hemolysis raises NSE is well known; opioids and small pupils; eye injury).
 *             [S] no movement to pain: Europe and UK 2025 use a low motor score only as the door to testing, the AHA diagram lists movement as a good sign; so the wall does not count it as proof.
 *  MYOCLONUS  [S] no single definition of status myoclonus; often used: more than 30 minutes, starting within 72 h; not proof alone (reviews, one retrospective study).
 *  BRAIN DEATH [L] bdeath-data.js.
 * PATIENTS (fictional), quiz only: Mr. B, Mrs. K, Mr. T, Ms. R, Mr. W.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', CODE = '../skills/code-blue.html#rosc', BD = '../neurological/brain-death.html', SZ = '../neurological/seizure-disorders.html#silent', TH = 'thermoregulation.html#control';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '2. Anoxic injury' }],
    end: 'Done with anoxic injury?',
    next: { pre: 'Next', label: 'Transplant', href: 'transplant-comorbidity.html' },
    endLinks: [{ label: 'Brain death', href: BD, icon: 'brain' }]
  };
  D.page = {
    title: 'Anoxic injury',
    lead: 'No oxygen, minutes count. Then protect the brain, and don’t judge too early.',
    eyebrow: 'CCRN test plan · Multisystem 2',
    format: { type: 'quick', min: 8 },
    hero: ['#1b1f4b', '#7a2338', '#f08c3c'],
    chips: ['Memory goes first', 'No fever', 'Wait 72 hours'],
    sections: [
      { id: 'minutes', nav: 'Minutes', title: 'Key picture: minutes without oxygen', components: ['hatabs@oTabs', 'hobrain', 'icpick@organs'] },
      { id: 'rosc', nav: 'Pulse is back', title: 'The pulse is back: protect the brain', components: ['icpick@care'] },
      { id: 'outcome', nav: 'Outcome', title: 'Will he wake up? Build the wall', components: ['howall'] },
      { id: 'family', nav: 'Family', title: 'Words for the family', components: ['icpick@words'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.oTabs = { tabs: [{ label: 'Brain', icon: 'brain', show: ['hobrain'] }, { label: 'Other organs', icon: 'kidney', show: ['icpick@organs'] }] };
  D.hobrain = { start: 5, max: 20,
    parts: { hip: [2, 10], cer: [3, 12], cor: [3, 12], bas: [4, 14], stem: [9, 22] },
    zones: [
      { to: 1, sev: 'normal', name: 'Blood is flowing', rows: [['heart', 'Now', 'the brain has almost no oxygen in store.'], ['clock', 'Then', 'move the minutes.']] },
      { to: 4, sev: 'severe', name: 'Out in seconds', rows: [['eye', 'You see', 'blackout in about 10–20 seconds, maybe a short jerk. <b>Gasping is not breathing.</b>'], ['hand', 'Do', '<b>CPR and shock now.</b> Most of the brain can still be saved.', 'do']] },
      { to: 7, sev: 'severe', name: 'Damage starts', rows: [['brain', 'First hit', '<b>memory</b> (hippocampus). Then thinking and balance.'], ['hand', 'Do', '<b>good CPR buys time.</b> Every pause costs brain.', 'do']] },
      { to: 12, sev: 'critical', name: 'Big damage', rows: [['brain', 'Next', '<b>movement</b> centers too. If he wakes: memory loss, jerks, stiffness, poor balance.'], ['clock', 'Slow death', 'hurt cells keep dying for <b>days.</b> That is why your care after counts.']] },
      { to: 99, sev: 'critical', name: 'Even the brainstem', rows: [['lungs', 'Last to go', '<b>breathing, cough, pupils.</b> It is the toughest part.'], ['eye', 'So', 'he can breathe and open his eyes, <b>but not be aware.</b> All gone? Think <a href="' + BD + '">brain death</a>.']] }
    ], note: 'Sketch: the order is real, the minutes differ from person to person. CPR, cold and drugs change the clock.' };
  D.organs = { cols: 4, items: [
    { label: 'Heart', icon: 'heart', sev: 'severe', rows: [['heart', 'Stunned', 'weak pump, low BP, bad rhythms in the first hours.'], ['clock', 'Good news', 'often better <b>within about 3 days.</b> Support it: pressor or inotrope per order.', 'do']] },
    { label: 'Kidneys', icon: 'kidney', sev: 'severe', rows: [['kidney', 'Common', 'kidney injury in <b>more than half</b> after an arrest.'], ['drop', 'Watch', 'urine every hour, K⁺, creatinine. It also slows drug removal: <b>sedation lasts longer.</b>', 'do']] },
    { label: 'Liver', icon: 'holiver', sev: 'moderate', rows: [['flask', 'You see', 'liver enzymes shoot up, INR rises, glucose may fall.'], ['eye', 'Watch', 'bleeding, sugar, slow drug removal.', 'do']] },
    { label: 'Gut', icon: 'gi', sev: 'moderate', rows: [['gi', 'You see', 'no bowel sounds, big belly, bloody stool, lactate that won’t fall.'], ['phone', 'Do', 'call: dying bowel needs a surgeon.', 'do']] }
  ] };
  D.care = { cols: 3, items: [
    { label: 'BP', icon: 'gauge', sev: 'critical', rows: [['gauge', 'Goal', '<b>MAP at least 65.</b> The hurt brain can’t protect its own flow.'], ['syringe', 'Do', 'fluid or norepinephrine per order. Ask if the team wants a higher number.', 'do']] },
    { label: 'Oxygen', icon: 'lungs', sev: 'severe', rows: [['lungs', 'Goal', '<b>SpO₂ 90–98%.</b> 100% oxygen only until the reading is reliable. Europe says 94–98%.'], ['hoban', 'Don’t', 'leave him at 100% “to be safe”. Too much oxygen can hurt.', 'nv']] },
    { label: 'CO₂', icon: 'waves', sev: 'severe', rows: [['waves', 'Goal', '<b>PaCO₂ 35–45.</b> ETCO₂ on.'], ['hoban', 'Don’t', 'bag fast. Low CO₂ squeezes brain vessels shut.', 'nv']] },
    { label: 'Temp', icon: 'thermo', sev: 'critical', rows: [['thermo', 'Goal', '<b>32–37.5 °C (89.6–99.5 °F) for at least 36 hours</b> if he can’t follow commands. The team picks the number.'], ['hand', 'Do', '<b>no fever,</b> core probe, treat shivering. <a href="' + TH + '">How</a>', 'do']] },
    { label: 'Heart cath', icon: 'pulse', sev: 'severe', rows: [['pulse', 'Now', '<b>ST elevation that stays: cath lab, even in a coma.</b> Also possible early: shock, VT or VF that keeps coming back.'], ['clock', 'Later', 'no ST elevation and stable: before he goes home, if the heart is the likely cause.']] },
    { label: 'Seizures', icon: 'bolt', sev: 'severe', rows: [['bolt', 'EEG', 'not waking up? <b>Ask for an EEG.</b> Seizures can be silent. <a href="' + SZ + '">Silent seizures</a>'], ['info', 'Jerks', 'seizure on the EEG: treat. No match on the EEG: AHA 2025 says don’t treat <b>only to stop the jerks.</b>']] }
  ], note: 'Also: 12-lead at once, glucose not under 70 or over 180. First 10 minutes: <a href="' + CODE + '">Code blue</a>.' };
  D.howall = {
    gates: [{ label: '72 hours or more at normal temp' }, { label: 'Sedation and paralytic gone' }],
    tests: [
      { label: 'Pupils', kind: 'exam', icon: 'eye', when: '72 h or later', bad: '<b>both</b> don’t react to light, and no blink when the cornea is touched.', fool: 'opioids (tiny pupils), atropine, old eye surgery.' },
      { label: 'EEG', kind: 'elec', icon: 'waves', when: '72 h or later', bad: 'long flat gaps with bursts, or a seizure that won’t stop.', fool: '<b>propofol and midazolam</b> make the same flat gaps.' },
      { label: 'N20', kind: 'elec', icon: 'bolt', when: '48 h or later', bad: 'a small shock at the wrist, and <b>no answer in the brain on both sides.</b>', fool: 'muscle noise, neck cord injury. Ask for a clean study.' },
      { label: 'MRI', kind: 'scan', icon: 'search', when: 'day 2–7', bad: 'wide damage over many areas.', fool: 'done too early or too late. Pacemaker? Ask first.' },
      { label: 'NSE', kind: 'blood', icon: 'flask', when: 'within 72 h', bad: 'high, and <b>rising</b> from day to day.', fool: '<b>broken red cells</b> (bad draw, ECMO, pump) raise it too.' },
      { label: 'Myoclonus', kind: 'exam', icon: 'pulse', when: 'first 72 h', bad: '<b>status:</b> face and body jerk for more than 30 minutes.', fool: 'a few jerks prove nothing. <b>Some people wake up.</b> EEG first.' },
      { label: 'No movement to pain', kind: 'exam', weak: true, icon: 'hand', when: 'weak sign alone', bad: 'no pulling away from pain.', fool: 'sedation, paralytic, spine injury, weak muscles. <b>It does not count as a second proof.</b> Pulling away is a <b>good</b> sign.' }
    ],
    early: '<b>Too early to judge.</b> Collect tests, keep caring, say “we don’t know yet”.',
    none: '<b>Time is right.</b> Now the team looks at all the tests.',
    one: '<b>Not enough.</b> Never one kind of test alone. Look for a different kind.',
    many: '<b>Different tests agree:</b> the team can talk about a likely poor outcome. If tests disagree: wait and repeat.',
    note: 'The doctors decide with the whole picture. Good signs: pulls away or better, steady EEG, normal NSE, clean MRI.'
  };
  D.words = { cols: 2, items: [
    { label: '“Will he wake up?”', icon: 'hotalk', sev: 'info', rows: [['check', 'Say', '“We don’t know yet. His brain went without oxygen. <b>We need days, not hours,</b> and several tests.”', 'do'], ['hoban', 'Not', '“He’ll be fine”, and not “there is no hope”.', 'nv']] },
    { label: '“He squeezed my hand!”', icon: 'hand', sev: 'info', rows: [['check', 'Say', '“Show me.” Then test: “<b>Open your hand. Two fingers up.</b>” A squeeze can be a reflex.', 'do'], ['list', 'Then', 'chart what you saw, tell the team.']] },
    { label: '“Is he brain dead?”', icon: 'brain', sev: 'severe', rows: [['info', 'Coma', 'is <b>not</b> brain death. In a coma some brain still works.'], ['brain', 'Brain death', 'is death, found by a strict exam. <a href="' + BD + '">See the exam</a>. Never use the word loosely.', 'nv']] },
    { label: '“What can I do?”', icon: 'heart', sev: 'normal', rows: [['heart', 'Say', '“Talk to him, hold his hand, bring music. <b>Tell us who he is.</b>”', 'do'], ['clock', 'You', 'one time each day for news, same people, plain words.']] }
  ] };

  var TP = { an: 'Anoxic injury', ttm: 'targeted temperature management', ev: 'Evaluate patient’s response to interventions', fam: 'Provide patient and family-centered care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['2. ' + TP.an] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.ttm] }, { label: 'Nursing actions', icon: 'check', items: [TP.ev, TP.fam] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First hour', plan: [TP.an, TP.ttm], q: 'Mr. B got his pulse back 40 minutes ago. He does not follow commands. MAP 71, SpO₂ 95%, PaCO₂ 39, core temperature 38.4 °C (101.1 °F). What should the nurse ask for now?',
      options: ['A higher ventilator rate', 'Temperature control', 'More oxygen', 'A brain death exam'], answer: 1, why: 'He can’t follow commands and he has a fever. Fever harms the hurt brain: control the temperature for at least 36 hours. The other numbers are at goal, and it is far too early for a brain death exam.' },
    { tag: 'The numbers', plan: [TP.an, TP.ev], q: 'Mrs. K is 2 hours after cardiac arrest. FiO₂ is 1.0. SpO₂ is 100% with a good trace, MAP 68, PaCO₂ 41. Which change helps her brain most?',
      options: ['Lower the FiO₂ to reach SpO₂ 90–98%', 'Raise the rate until PaCO₂ is 28', 'Let the MAP fall to 55 to rest the heart', 'Keep FiO₂ 1.0 until tomorrow'], answer: 0, why: 'Once the reading is reliable, too much oxygen brings risk and no gain. Low CO₂ and low MAP both cut blood flow to the brain.' },
    { tag: 'Cath lab', plan: [TP.an], q: 'Mr. T is in a coma after a VF arrest. The 12-lead shows ST elevation in V2–V4, and it is still there 15 minutes later. What is the best plan?',
      options: ['Wait to see if he wakes up first', 'Do the cath before he goes home', 'Finish 36 hours of temperature control first', 'Call the cath lab now'], answer: 3, why: 'Lasting ST elevation means a closed artery. A coma is not a reason to wait. Temperature control goes on at the same time.' },
    { tag: 'The jerks', plan: [TP.an, TP.ev], q: 'Ms. R, 20 hours after arrest, has jerks of her face and arms. She is on propofol. Her sister asks, “Does this mean she is gone?” What is the best action?',
      options: ['Say yes, since jerks prove a poor outcome', 'Give a paralytic so that the family no longer sees jerks', 'Ask for an EEG, and say that it is too early to know', 'Start the brain death exam today'], answer: 2, why: 'Jerks can be a seizure or not: only the EEG tells. They never settle the outcome alone. A paralytic hides seizures and the exam.' },
    { tag: 'Too early?', plan: [TP.an, TP.fam], q: 'Mr. W has been at normal temperature for 40 hours. Propofol stopped 2 hours ago. His pupils don’t react. A doctor wants to tell the family today that he will not recover. What should the nurse say?',
      options: ['“I agree, the pupils are enough.”', '“Could we wait for 72 hours, clear sedation and more tests?”', '“Let’s ask the family to decide right now, before more tests.”', '“Let’s give more propofol and check again.”'], answer: 1, why: 'Both locks are closed: under 72 hours, and sedation is not gone. One exam sign is never enough. Speaking up protects him and his family.' }
  ];
  D.refs = {
    list: [
      'Part 11: post-cardiac arrest care: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(suppl 2). cpr.heart.org.',
      'American Heart Association. 2025 algorithms: adult post-cardiac arrest care; neuroprognostication diagram. cpr.heart.org.',
      'European Resuscitation Council and European Society of Intensive Care Medicine guidelines 2025: post-resuscitation care. PMID 41123621.',
      'Post-cardiac arrest: 2025 guideline update. PulmCCM. pulmccm.org.',
      'Brain injury after cardiac arrest: pathophysiology, treatment, and prognosis. Intensive Care Med. 2021. PMID 34705079.',
      'Hypoxic-ischemic brain injury after cardiac arrest (“two-hit” review). Crit Care. 2017. PMID 28403909.',
      'Acute liver dysfunction after cardiac arrest. PMC6218055.',
      'Post-hypoxic myoclonus status following out-of-hospital cardiac arrest: does it still predict a poor outcome? A retrospective study. PMC8775545.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries only, no source in full. The temperature range 32–37.5 °C was seen in a summary of the 2025 AHA text and matches our Code blue, Encephalopathy and Thermoregulation pages. Sources differ on SpO₂ (AHA 90–98%, Europe 94–98%) and on what “status myoclonus” means. Common teaching without a source opened: the minutes of the brain clock, what can fool each test, gut signs. The brain colors are a sketch. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders and your hospital’s post-arrest and brain death protocols.'
  };
  window.SHOCK_DATA = D;
})();
