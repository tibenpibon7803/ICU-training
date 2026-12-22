/*
 * Palliative care — QUICK-format lesson (Multisystem, test plan I.E.5). Page data for ShockUI (exam, quiz) + IcpUI icpick (assets/skills/icp.js)
 * + HaiUI hatabs, hadecide (assets/multi/hai.js) + ComfortUI cfroads, cfcheck, cftalk (assets/multi/comfort.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  No clinical source was read in full. The page of Nelson 2010 (PMC3267548) was opened and its table of example programs was read.
 *  ROADS     [T] both kinds of care from day 1, more comfort care as illness grows, grief care after. The band shape is a sketch, no data.
 *  HOSPICE   [S] Medicare: life expectancy 6 months or less if the illness runs its usual course, two doctors certify, comfort care instead of care to cure that illness, can be renewed after 6 months, the patient can stop at any time (medicare.gov extracts).
 *  MYTHS     [S] ICU palliative programs: less ICU use, mortality not changed (Nelson 2013 abstract); meta-analyses: same or lower deaths, weak studies; Metaxa 2021 abstract.
 *  TRIGGERS  10 or more days in the hospital before the ICU, over 80 with 2 or more other illnesses, stage IV cancer, after cardiac arrest, brain bleed on a ventilator: one program (Norton), table in Nelson 2010 read. The other three signs [T].
 *  MEETING   [S] NURSE and "I wish": VitalTalk extracts. [S] SPIKES six steps: Baile 2000 as quoted in reviews. [S] regular structured family meetings, communication training: SCCM 2024 (published 2025). [T] ask-tell-ask, pre-meeting.
 *  INTERPRETER [S] 45 CFR 92.201: no accompanying adult (except a real emergency, or the patient's own private request) and no child as interpreter. Vacated parts of the 2024 rule concern gender identity; the other provisions remain in force (HHS notice, Federal Register June 2, 2026, 2026-11015). The extracts do not name 92.201 in the notice itself.
 *  PAPERS    [S] advance directive = legal, all adults, names a person; POLST = medical order, serious illness or frailty; names differ by state (polst.org, state pages). [L] DNR limits CPR only: code-data.js.
 *            [S] surrogate ladders in 35 states, order differs: DeMartino 2017 summaries. [S] time-limited trial: Chang 2021 abstract, 2020 review. Days are the team's choice; the 3 days in the game are our example.
 *  SYMPTOMS  [S] fan, opioid if that is not enough, oxygen only if SpO2 is 90% or less, benzodiazepine later: ASCO 2021 extracts. [S] nausea by cause, Parkinson: avoid metoclopramide and haloperidol; ondansetron constipates. [T] metoclopramide not in bowel obstruction.
 *            [S] senna first, docusate alone adds little; methylnaltrexone not in obstruction; bulk fiber avoided. [S] secretions: no drug proven better than placebo once the noise has started (Cochrane 2008), turn and explain.
 *            [L] QTc over 500 ms, benzodiazepines and delirium: pad-data.js.
 * PATIENTS (fictional): Mr. K (meeting). Quiz: Mrs. A, Mr. B, Ms. C, Mr. D, Mrs. E.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', PAIN = 'pain.html', EOL = 'end-of-life.html', DEL = '../behavioral/delirium.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '5. Palliative care' }],
    end: 'Done with palliative care?',
    next: { pre: 'Next', label: 'End of life', href: EOL },
    endLinks: [{ label: 'Skill: SBAR and handoff', href: '../skills/sbar-handoff.html', icon: 'cftalk' }]
  };
  D.page = {
    title: 'Palliative care',
    lead: 'Comfort next to treatment, from day 1.',
    eyebrow: 'CCRN test plan · Multisystem 5',
    format: { type: 'quick', min: 10 },
    hero: ['#16324f', '#2b6f77', '#ffc078'],
    chips: ['Not “giving up”', 'Ask what matters'],
    sections: [
      { id: 'roads', nav: 'Two roads', title: 'Key picture: two roads', components: ['hatabs@rTabs', 'cfroads', 'hadecide'] },
      { id: 'when', nav: 'When to call', title: 'When to call palliative care', components: ['cfcheck'] },
      { id: 'talk', nav: 'Family meeting', title: 'Practice a family meeting', components: ['hatabs@tTabs', 'cftalk', 'icpick@words'] },
      { id: 'papers', nav: 'Papers', title: 'Papers, plans, who decides', components: ['icpick@papers'] },
      { id: 'symptoms', nav: 'Symptoms', title: 'Symptom board', components: ['icpick@symp'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.rTabs = { tabs: [{ label: 'Two roads', icon: 'cfpeople', show: ['cfroads'] }, { label: 'Myth or fact?', icon: 'search', show: ['hadecide'] }] };
  D.cfroads = { start: 0, stops: [
    { label: 'Day 1', rows: [['heart', 'Now', 'full treatment <b>and</b> comfort: pain, breath, fear, sleep.'], ['cftalk', 'Ask', '“What should we know about you?” Any nurse can start.', 'do']] },
    { label: 'Long stay', rows: [['cfpeople', 'Now', 'family is worn out, questions grow. <b>Ask for a family meeting.</b>', 'do']] },
    { label: 'Getting worse', sev: 'moderate', rows: [['cfpaper', 'Now', 'the balance shifts. <b>Which treatments still help him reach his goals?</b>'], ['phone', 'Do', 'ask the palliative team to join.', 'do']] },
    { label: 'Last months', sev: 'severe', rows: [['home', 'Hospice', 'one part of palliative care. Likely <b>6 months or less</b>, and care to cure that illness stops. He can change his mind.']] },
    { label: 'After', rows: [['heart', 'Family', 'care goes on: a call, a card, grief support. <a href="' + EOL + '">End of life</a>']] }
  ], note: 'Sketch. Many people get well.' };
  D.hadecide = { title: 'Myth or fact?', opts: [{ id: 'm', label: 'Myth', icon: 'x' }, { id: 'f', label: 'Fact', icon: 'check' }], items: [
    { cue: '“Palliative care means treatment stops.”', ans: 'm', why: 'It works <b>next to</b> the ventilator, dialysis or chemo.' },
    { cue: '“Hospice is one part of palliative care.”', ans: 'f', why: 'All hospice is palliative. <b>Not all palliative care is hospice.</b>' },
    { cue: '“DNR means we do less for him.”', ans: 'm', why: 'Only one thing changes: <b>no CPR if the heart stops.</b> All other care fits his goals.' },
    { cue: '“Calling palliative care makes ICU patients die sooner.”', ans: 'm', why: 'Studies found <b>no rise in deaths.</b> The studies are small.' },
    { cue: '“The bedside nurse can be the first to bring it up.”', ans: 'f', why: 'You hear what the family says at 3 a.m. <b>Tell the team.</b> Who places the consult depends on your hospital.' }
  ], done: '<b>Support, not surrender.</b>' };

  D.cfcheck = { items: [
    { t: '10+ days in hospital before ICU', icon: 'clock' }, { t: 'Over 80 with 2+ other illnesses', icon: 'user' }, { t: 'Stage IV cancer', icon: 'warn' }, { t: 'After cardiac arrest', icon: 'heart' },
    { t: 'Brain bleed, on a ventilator', icon: 'brain' }, { t: 'Pain or breath not under control', icon: 'lungs' }, { t: 'Family and team disagree', icon: 'cfpeople' }, { t: '“He never wanted this”', icon: 'cftalk' }
  ], say: ['Tap what fits your patient tonight.', 'One is enough to ask: “Could palliative care help here?”', '<b>Bring it up on rounds today.</b> “I see several triggers. Can we ask palliative care?”'], note: 'First five: one hospital’s list. Yours may differ.' };

  D.tTabs = { tabs: [{ label: 'Practice', icon: 'cfpeople', show: ['cftalk'] }, { label: 'Words to use', icon: 'cftalk', show: ['icpick@words'] }] };
  D.cftalk = { who: 'Mr. K is on day 12 on the ventilator. You meet his daughter.', turns: [
    { step: 'Set up', says: '“My mother speaks Spanish. I can translate for her.”', opts: [
      { t: '“We have a trained interpreter. Then you can just be his daughter.”', ok: true, re: '“Oh. Thank you. That is a relief.”', why: 'Family may soften or skip bad news. A trained interpreter, in person, by phone or video.' },
      { t: '“Great, you know her best. That will save us time.”', re: '“…I don’t know how to say these things to her.”', why: 'Too heavy for a daughter, and not safe. Never a child.' },
      { t: '“We’ll use short, easy English so she can follow.”', re: 'Her mother nods, but looks lost.', why: 'Nodding is not understanding.' }] },
    { step: 'Ask', says: '“We’re all here. What is going on?”', opts: [
      { t: '“Let me start with his labs and the scan.”', re: '“I don’t understand any of these numbers.”', why: 'Too much, too soon. Find out what they know first.' },
      { t: '“What have you heard so far?”', ok: true, re: '“His lungs are weak. But he’ll be home soon, right?”', why: 'Ask first. Now you know where they stand.' },
      { t: '“Do you want us to do everything?”', re: '“Of course! What kind of question is that?”', why: 'Nobody can say no to that. It is not a real choice.' }] },
    { step: 'Tell', says: '“He’ll be home soon, right?”', opts: [
      { t: '“Let’s stay positive and take it day by day.”', re: '“So he is getting better!”', why: 'It feels kind, but it hides the truth.' },
      { t: '“You’ll have to wait for the doctor to say more.”', re: '“Everyone keeps telling us that.”', why: 'The provider is in the room. Plan before the meeting who says what.' },
      { t: '“I wish I could say yes. We are worried he may die.”', ok: true, re: 'She starts to cry. “I can’t believe this.”', why: '“I wish” is kind and honest. One clear line, then <b>silence.</b> Usually the provider says it. The team agrees first.' }] },
    { step: 'Feel', says: '“I can’t believe this.”', opts: [
      { t: '“This is so hard to hear. We’re here with you.”', ok: true, re: 'She breathes. “He was gardening last month.”', why: 'Name the feeling, stay, wait. Facts don’t land on tears.' },
      { t: '“His kidneys also stopped working on Tuesday.”', re: 'She looks at the floor. She hears nothing.', why: 'Emotion first. Facts later.' },
      { t: '“You need to be strong for your mother now.”', re: 'She wipes her face and stops talking.', why: 'It closes the door on her feelings.' }] },
    { step: 'Values', says: '“What do we do now?”', opts: [
      { t: '“It’s your decision. Should we stop the machines?”', re: '“You want me to kill my father?”', why: 'Never put that weight on one person.' },
      { t: '“If he could sit here with us, what would he say?”', ok: true, re: '“No long life on machines. But he’d want a fair chance.”', why: 'Not what <i>they</i> want. What <b>he</b> would want.' },
      { t: '“Most families in your place choose comfort care.”', re: '“We are not most families.”', why: 'First his values, then advice that fits them.' }] },
    { step: 'Plan', says: '“He’d want a fair chance.”', opts: [
      { t: '“Then we should go on for as long as it takes.”', re: '“Even if it never ends?”', why: 'It skips the other half: no long life on machines.' },
      { t: '“Then the best thing is to sign the DNR form.”', re: '“So you are giving up?”', why: 'A form is not a plan.' },
      { t: '“Let’s try 3 more days, watch his breathing, and meet Friday.”', ok: true, re: '“Okay. That sounds like him.”', why: 'A <b>time-limited trial:</b> the goal, the signs, the date. The team sets the days.' }] }
  ], done: '<b>Interpreter. Ask. Tell. Feel. Values. Plan.</b> Afterwards: chart his values and the plan, and tell the next shift.' };
  D.words = { cols: 2, items: [
    { label: 'Ask, tell, ask', icon: 'cftalk', rows: [['search', 'Ask', '“What have you heard?”'], ['cftalk', 'Tell', 'one short message. No jargon.'], ['check', 'Ask', '“What will you tell your brother?”', 'do']] },
    { label: 'NURSE', icon: 'heart', rows: [['heart', 'Name', '“This sounds frightening.” <b>Understand:</b> “I can see why.”'], ['star', 'Respect', '“You have been here every day.”'], ['hand', 'Support', '“We won’t leave you alone with this.” <b>Explore:</b> “Tell me more.”']] },
    { label: 'SPIKES', icon: 'list', rows: [['list', '6 steps', '<b>S</b>etting. <b>P</b>erception: what they know. <b>I</b>nvitation: how much they want to know. <b>K</b>nowledge. <b>E</b>motions. <b>S</b>ummary and plan.']] },
    { label: 'Your part', icon: 'user', rows: [['cfpeople', 'Before', '<b>5 minutes with the team:</b> one message, who speaks. Phone off, tissues, chairs for all.', 'do'], ['eye', 'During', 'watch faces. “Can we pause here?”'], ['clock', 'After', 'stay. The real questions come now.']] }
  ] };

  D.papers = { cols: 3, items: [
    { label: 'Advance directive', icon: 'cfpaper', rows: [['cfpaper', 'Is', 'a <b>legal paper</b> for any adult. Names who speaks for me, and what I want.'], ['warn', 'Not', 'an order. You still need orders that match it.']] },
    { label: 'POLST', icon: 'list', sev: 'severe', rows: [['list', 'Is', 'a <b>medical order</b> that travels home to hospital. For serious illness or frailty.'], ['info', 'Know', 'does not name a decision maker. Other names: MOLST, POST, MOST.'], ['check', 'Do', 'show it to the provider on arrival. Orders here must match.', 'do']] },
    { label: 'DNR', icon: 'heart', sev: 'critical', rows: [['heart', 'Is', 'an order: <b>no CPR if the heart stops.</b>'], ['cfban', 'Is not', '<b>“do not treat”.</b> ICU, pressors, antibiotics can all go on. “No intubation” is a separate question.', 'nv']] },
    { label: 'Who speaks?', icon: 'user', rows: [['user', 'First', '<b>the patient,</b> if he can. Then the person he named.'], ['cfpeople', 'No one named?', 'a list in state law. <b>The order differs by state,</b> so ask social work.'], ['cftalk', 'Their job', 'to say what <b>he</b> would want.', 'do']] },
    { label: 'Goals of care', icon: 'target', rows: [['cftalk', 'Ask', '“What matters most?” “What worries you?” “What would be too much?”', 'do'], ['cfban', 'Avoid', '“Do you want everything?” “There is nothing more we can do.”', 'nv']] },
    { label: 'Time trial', icon: 'clock', rows: [['clock', 'Is', 'full treatment for a <b>set time,</b> with signs you agreed on.'], ['check', 'Then', 'better: go on. Worse: move to comfort.'], ['cfpaper', 'You', 'know the date and the signs. Hand them off.', 'do']] }
  ] };

  D.symp = { cols: 3, items: [
    { label: 'Breathless', icon: 'lungs', sev: 'severe', rows: [['cffan', 'First', '<b>fan on the cheek,</b> sit up, cool room, stay calm with him.', 'do'], ['syringe', 'Then', 'low-dose opioid per order. Oxygen helps if SpO₂ is 90% or less.']] },
    { label: 'Nausea', icon: 'cfsick', sev: 'moderate', rows: [['search', 'Find why', 'opioid, constipation, high calcium, blocked bowel?'], ['cfpill', 'Drug', 'fits the cause, per order. Ondansetron constipates. Check the QTc.'], ['cfban', 'No', 'metoclopramide in a <b>blocked bowel</b> or Parkinson disease. No haloperidol in Parkinson either.', 'nv']] },
    { label: 'Anxiety', icon: 'face', sev: 'moderate', rows: [['search', 'First', 'pain? Low oxygen? <a href="' + DEL + '">Delirium?</a>'], ['hand', 'Do', 'one calm voice, music, family, chaplain if he wants.', 'do'], ['cfpill', 'Then', 'small benzodiazepine dose per order. Can worsen delirium.']] },
    { label: 'Constipation', sev: 'info', rows: [['cfpill', 'Rule', '<b>opioid started = laxative started.</b> Senna, per order. A softener alone is weak.', 'do'], ['warn', 'Check', 'blocked? No fiber powder and no methylnaltrexone in a blocked bowel.']] },
    { label: 'Secretions', icon: 'droplets', sev: 'info', rows: [['refresh', 'Do', '<b>turn on his side,</b> mouth care, gentle suction in front only.', 'do'], ['info', 'Drugs', 'glycopyrrolate per order. Weak proof once the noise is there. Dry mouth.']] },
    { label: 'Pain', icon: 'cfnerve', sev: 'critical', rows: [['face', 'Ask', 'then treat, then ask again.'], ['info', 'Learn', '<a href="' + PAIN + '">Pain lesson</a>']] }
  ], note: 'Every drug: per order. If he can’t speak, look at the face, breath and hands.' };

  var TP = { pc: 'Palliative care', act: 'end-of-life and palliative care', fam: 'Provide patient and family-centered care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['5. ' + TP.pc] }, { label: 'Nursing actions', icon: 'check', items: [TP.fam] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.act] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'The first question', plan: [TP.pc, TP.fam], q: 'Mrs. A, 83, with heart failure and kidney disease, is on pressors and may need dialysis. Her son asks, “Palliative care? Are you giving up on her?” What is the best reply?',
      options: ['“They come in when treatment no longer works for her.”', '“They help with comfort while we keep treating her.”', '“It is only a formality at her age, so don’t worry.”', '“That is a question for her doctor, not for me.”'], answer: 1, why: 'Palliative care runs beside treatment. The other replies confirm his fear or leave him alone with it.' },
    { tag: 'DNR', plan: [TP.act], q: 'Mr. B has a valid DNR order and pneumonia. His SpO₂ falls to 84% and he is working hard to breathe. He has no other limits on care. What should the nurse do?',
      options: ['Call his family and wait for them before you act', 'Give comfort drugs only, since he has a DNR order', 'Ask the provider to cancel the DNR order', 'Give oxygen, assess him and call for help'], answer: 3, why: 'DNR means no CPR if his heart stops. It does not limit oxygen, suction or a call for help.' },
    { tag: 'Papers', plan: [TP.act, TP.fam], q: 'Ms. C can’t speak for herself. Her sister brings an advance directive that names a close friend as decision maker. The husband says he should decide. What should the nurse do first?',
      options: ['Give it to the team: the friend was named', 'Follow the husband, since he is the next of kin', 'Ask the family to vote and chart the result', 'Wait until she can decide for herself again'], answer: 0, why: 'The person she chose comes first. State lists are for patients who named no one. Include the husband with kindness, and ask ethics if they can’t agree.' },
    { tag: 'After “I wish”', plan: [TP.fam], q: 'The physician tells Mr. D’s wife that he may die. She covers her face and cries. What should the nurse do next?',
      options: ['Explain the ventilator settings in simple words', 'Ask which funeral home she would like to use', 'Stay close and quiet, then name the feeling', 'Leave so that she can have some privacy'], answer: 2, why: 'Feelings come before facts. Silence and naming the emotion help her hear the next part.' },
    { tag: 'Breathless', plan: [TP.act], q: 'Mrs. E has end-stage lung cancer and comfort is her goal. She feels short of breath. SpO₂ is 95% on room air. What helps her most now?',
      options: ['A fan on her face and a low-dose opioid', 'A non-rebreather mask at 15 L/min', 'Lorazepam alone, given every hour', 'Lying flat so that she can get some rest'], answer: 0, why: 'Air on the face and a low opioid dose ease air hunger. Oxygen adds little when SpO₂ is over 90%, and a mask can frighten her.' }
  ];
  D.refs = {
    list: [
      'Nelson JE, Bassett R, Boss RD, et al. Models for structuring a clinical initiative to enhance palliative care in the intensive care unit: a report from the IPAL-ICU Project. Crit Care Med. 2010;38(9):1765-1772. PMC3267548.',
      'Nelson JE, et al. Choosing and using screening criteria for palliative care consultation in the ICU. Crit Care Med. 2013.',
      'Metaxa V, et al. Palliative care interventions in intensive care unit patients. Intensive Care Med. 2021;47(12):1415-1425. PMID 34652465.',
      'Hwang DY, Oczkowski SJW, Lewis K, et al. Society of Critical Care Medicine guidelines on family-centered care for adult ICUs: 2024. Crit Care Med. 2025.',
      'Chang DW, et al. Evaluation of time-limited trials among critically ill patients with advanced medical illnesses and reduction of nonbeneficial ICU treatments. JAMA Intern Med. 2021;181(6). PMID 33843946.',
      'DeMartino ES, et al. Who decides when a patient can’t? Statutes on alternate decision makers. N Engl J Med. 2017. PMC5527273.',
      'Baile WF, Buckman R, Lenzi R, et al. SPIKES: a six-step protocol for delivering bad news. Oncologist. 2000;5(4):302-311.',
      'VitalTalk. Responding to emotion: NURSE statements. vitaltalk.org.',
      'National POLST. Advance care planning: advance directives and POLST forms. polst.org.',
      'Medicare.gov. Hospice care; How hospice works.',
      '45 CFR 92.201. Meaningful access for individuals with limited English proficiency. ecfr.gov.',
      'US Department of Health and Human Services. Notice of vacatur regarding certain provisions of the 2024 Nondiscrimination in Health Programs and Activities final rule. Federal Register. June 2, 2026. 2026-11015.',
      'American Society of Clinical Oncology. Management of dyspnea in advanced cancer: guideline. J Clin Oncol. 2021. doi:10.1200/JCO.20.03465.',
      'Interventions for noisy breathing in patients near to death. Cochrane Database Syst Rev. 2008. PMID 18254072.',
      'Scottish Palliative Care Guidelines. Constipation; Nausea and vomiting. rightdecisions.scot.nhs.uk.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and abstracts, no clinical source in full. In the first reference we read the table of hospital programs: the five triggers come from one of them. A court struck down other parts of the 2024 federal rule. HHS says the rest stays in force; as we read it, that includes the interpreter section. Follow your policy. Common teaching without a source opened: ask-tell-ask, the last three triggers, the wording examples, metoclopramide in a blocked bowel. The two roads are a sketch. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders, your state’s law and your hospital’s policy.'
  };
  window.SHOCK_DATA = D;
})();
