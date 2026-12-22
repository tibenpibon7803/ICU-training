/*
 * Suicidal ideation and/or behaviors — QUICK-format lesson (Behavioral 3j, test plan I.D.3j). Page data for ShockUI + IcpUI icpick + SafeUI sfline, sftalk, sfladder, sfplan (assets/behav/safe.js).
 * SAFE MESSAGING: no method, dose, wound or place is named, described or drawn anywhere on this page. Crisis line first. Hopeful tone. Keep it that way in later edits.
 *
 * SOURCES. [F] = the parts used here were read in the full text, [S] = summary or search extract only, [T] = common teaching, no source opened.
 *  988 call or text, 24/7; press 1 for Veterans, 2 for Spanish: 988lifeline.org, SAMHSA, FCC [S].
 *  Asking does not plant the idea: 13 studies, none showed more suicidal thoughts (Dazzi 2014) [S].
 *  Depression questions miss people: PHQ-9 item 9 found 71%, ASQ 100% of adult medical inpatients at risk on the longer reference questionnaire; 727 patients (Mournet 2021, PMC8258235) [F].
 *  ASQ (NIMH): yes to any of 1-4, or no answer = positive; yes to 5 "right now" = urgent full evaluation; cannot leave until evaluated [S].
 *  Ladder = Columbia screener (C-SSRS) triage as published for hospitals: thoughts only = low; thought about how = moderate; intent, plan, or behavior in the last 3 months = high; behavior longer ago = moderate (SAFE-T with C-SSRS; the Columbia med-surg
 *  version sends item 4, 5 and recent 6 to psychiatry consult + patient safety precautions) [S]. Questions are in our own words. "Won't say" counted as at least moderate: our choice, from the ASQ rule that no answer = positive.
 *  Joint Commission, general units: one-to-one for high risk, remove risk items if care allows, visitors' items, transport; rooms need not be specially built [S].
 *  Safety plan: six steps; with follow-up calls 3.03% vs 5.29% had suicidal behavior in 6 months, 45% fewer; first call tried within 72 h; not a randomized trial (Stanley 2018, PMC6142908) [F].
 *  Risk is highest in the first week and month after psychiatric discharge (Chung 2019, BMJ Open) [S].
 *  Warning signs, risk and protective factors: CDC, NIMH [S]; sudden calm, saying goodbye [T]. Most people who survive a crisis go on living (page lead) [T].
 *  After waking in ICU, family and staff support [T].
 * PATIENTS (fictional), each used once: Mr. W (conversation, safety plan). Quiz: Mrs. C, Mr. F, Ms. N, Mr. Y, Ms. I.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral';
  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3j. Suicidal ideation' }],
    end: 'Done with suicidal ideation?',
    next: { pre: 'Next', label: 'Behavioral list', href: LIST },
    endLinks: [{ label: 'Self-harm', href: 'self-harm.html', icon: 'heart' }]
  };
  D.page = {
    title: 'Suicidal ideation and/or behaviors',
    lead: 'Ask directly. Stay. Get help. Most people who get through a crisis go on living.',
    eyebrow: 'CCRN test plan · Behavioral 3j',
    format: { type: 'quick', min: 10 },
    hero: ['#1b2f4b', '#2f6f8f', '#ffe08a'],
    chips: ['Asking is safe', 'High risk = never alone'],
    sections: [
      { id: 'talk', nav: 'Talk', title: 'What do you say next?', components: ['sfline', 'sftalk'] },
      { id: 'screen', nav: 'Screen', title: 'Six questions, then act', components: ['sfladder'] },
      { id: 'signs', nav: 'Signs', title: 'Warning, risk, protection', components: ['icpick@signs'] },
      { id: 'plan', nav: 'Safety plan', title: 'The safety plan', components: ['sfplan'] },
      { id: 'icu', nav: 'In the ICU', title: 'In the ICU, and after', components: ['icpick@icu'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };
  D.sfline = { text: '<b>Are you thinking about suicide, or worried about someone?</b> Call or text <b>988</b>, any time, free. Veterans: press 1. Danger right now: 911.' };

  D.sftalk = { who: 'Mr. W, 61, heart failure', turns: [
    { says: 'What’s the point. They’d all be better off without me.', opts: [
      { t: 'Don’t say that! You have so much to live for.', re: 'Yeah. Sure.', why: 'It closes the door. He feels unheard.' },
      { t: 'That sounds heavy. Tell me more.', ok: true, re: 'I can’t work. My wife does everything. I’m just a weight.', why: '<b>Sit down, listen, don’t fix.</b> Feeling like a burden is a warning sign.' },
      { t: 'Your numbers are better today, that’s good news.', re: '(He looks at the wall.)', why: 'Changing the subject tells him you don’t want to hear it.' }] },
    { says: 'Some nights I don’t want to wake up.', opts: [
      { t: 'You’re not thinking of doing something silly, are you?', re: 'No, no. Forget it.', why: 'It asks for a “no”, and “silly” shames him.' },
      { t: 'Everyone feels that way in the hospital.', re: 'I guess.', why: 'It makes his pain small.' },
      { t: 'Are you having thoughts of killing yourself?', ok: true, re: '…Yes. Since last week.', why: '<b>Plain words. Asking does not plant the idea.</b> Many feel relief.' }] },
    { says: 'Please don’t tell anyone.', opts: [
      { t: 'I can’t keep this secret. I’ll stay with you while we get help.', ok: true, re: 'OK. Can you stay a bit?', why: '<b>Honest and warm.</b> Never promise secrecy.' },
      { t: 'All right, this stays between us. I won’t write it down or tell anyone.', re: 'Thanks.', why: 'You can’t keep that promise, and he would stay in danger.' },
      { t: 'I have to report you now. Those are the rules here, sorry.', re: 'I knew it. I shouldn’t have said anything.', why: 'True in part, but it sounds like punishment.' }] },
    { says: 'So what happens now?', opts: [
      { t: 'Rest a little now. I have one more patient and I’ll be back in an hour.', re: '(He is alone.)', why: 'Not alone, not for a minute, until he is assessed.' },
      { t: 'I’ll call from here. Someone will be with you all the time.', ok: true, re: 'I’m glad you asked.', why: '<b>Call the provider and psychiatry from the room.</b> Say what will happen, step by step.' },
      { t: 'Sign here that you won’t hurt yourself.', re: 'Whatever you want.', why: 'No-harm contracts don’t protect. Safety plans can help.' }] }
  ], done: '<b>Listen, ask with plain words, be honest, stay.</b> Then finish the screen and write down his own words.' };

  D.sfladder = {
    qs: [{ q: 'Have you wished you were dead, or could sleep and not wake up?', note: 'Say first: “I ask all my patients this.” You play the patient: pick answers.' }, { q: 'Have you had thoughts of killing yourself?' }, { q: 'Have you thought about how you might do it?' }, { q: 'Did you have some intention of acting on it?' }, { q: 'Have you started to work out a plan, and do you intend to carry it out?' }, { q: 'Have you ever done something, or started to, to end your life?' }],
    levels: {
      none: { label: 'No risk found today', sev: 'normal', rows: [['refresh', 'Do', 'ask again when things change: bad news, new pain, before going home.', 'do'], ['eye', 'Trust your eyes', 'worried anyway? Call.', 'do']] },
      low: { label: 'Low', sev: 'moderate', rows: [['phone', 'Tell', 'the provider today. Behavioral health referral.', 'do'], ['sfpen', 'Start', 'a safety plan, and ask again each shift per policy.', 'do']] },
      mod: { label: 'Moderate', sev: 'severe', rows: [['phone', 'Now', 'provider and a mental health assessment <b>today.</b>', 'do'], ['eye', 'Until then', 'safety precautions per policy. Unsure? <b>Treat it as high.</b>', 'do'], ['list', 'Not answering', 'counts as a positive screen.']] },
      high: { label: 'High', sev: 'critical', rows: [['user', 'Never alone', '<b>constant one-to-one,</b> everywhere, no gaps, per policy.', 'do'], ['phone', 'Call now', 'provider and psychiatry. The nurse calls from the room.', 'do'], ['list', 'Room', 'hospital safety checklist. Belongings and visitors’ items too.', 'do'], ['sfpen', 'Write, hand off', 'his words, time, who you called, who is watching.', 'do']] }
    },
    note: 'Based on the Columbia screener (C-SSRS), in our own words. Use your hospital’s form. A score never replaces an assessment. Depression questions alone miss people: one missed about 3 in 10.'
  };

  D.signs = { cols: 3, start: 0, items: [
    { label: 'Warning: now', sev: 'critical', rows: [['sfear', 'Hear', '“I’m a burden.” “No way out.” Talks about dying.'], ['eye', 'See', 'pulls away, says goodbye, no sleep, more alcohol, <b>sudden calm</b> after despair.'], ['sftalk', 'Do', '<b>ask today.</b>', 'do']] },
    { label: 'Risk: over time', sev: 'moderate', rows: [['list', 'Raises it', 'a past attempt, depression, alcohol or drugs, chronic pain, new serious illness, loss, being alone.'], ['info', 'Know', 'most people with these never attempt suicide.']] },
    { label: 'Protection', sev: 'normal', rows: [['sfwarm', 'Holds', 'people, pets, faith, plans, good care, trust in you.'], ['sftalk', 'Ask', '“What has kept you going?”', 'do'], ['warn', 'But', 'it does not cancel a high risk.']] }
  ] };

  D.sfplan = { title: 'Mr. W’s plan, in his own words', items: [
    { icon: 'warn', label: 'My warning signs', eg: '“I stop answering the phone.”' },
    { icon: 'sfsun', label: 'What I can do alone', eg: '“Old jazz records. Feed the birds.”' },
    { icon: 'sfduo', label: 'People and places that distract me', eg: '“Coffee with Ben on Main Street.”' },
    { icon: 'phone', label: 'People I can ask for help', eg: '“My sister Rose.” Phone number written down' },
    { icon: 'steth', label: 'Professionals', eg: 'His counselor, the clinic, 988' },
    { icon: 'home', label: 'Making home safer', eg: '“Rose will help.” Putting distance between him and danger in a crisis' }
  ], done: '<b>He keeps it, Rose gets a copy if he agrees.</b> Then a warm handoff: he meets the counselor before he leaves, and gets a call within about 3 days. In one study, a plan plus calls went with 45% fewer suicidal behaviors.' };

  D.icu = { cols: 3, start: 0, items: [
    { label: 'Waking up', sev: 'critical', rows: [['eye', 'Before the tube is out', 'one-to-one is <b>already in place.</b> Ask again when awake and clear.', 'do'], ['sftalk', 'Say', '“You’re safe. You’re in the hospital. I’m glad you’re here.”', 'do'], ['warn', 'May feel', 'relief, shame, anger. All can be there. Delirium changes the answers: ask again.']] },
    { label: 'Room, visitors', sev: 'severe', rows: [['list', 'Each shift', 'room checklist, belongings stored and listed.', 'do'], ['sfduo', 'Visitors', 'ask the patient who may come. Bags checked per policy.', 'do'], ['user', 'The sitter', 'trained, eyes on, no phone, no gap at breaks.', 'do']] },
    { label: 'Family, team', sev: 'info', rows: [['sfwarm', 'Family', '“You are not to blame.” Give 988 and social work. Teach the plan.', 'do'], ['heart', 'You', 'it hits nurses hard. Debrief, peer support, 988.', 'do'], ['sftalk', 'Words', '“died by suicide”, “suicide attempt”. Leave out words that judge.']] }
  ] };

  var TP = { si: 'Suicidal ideation and/or behaviors', em: 'respond to behavioral emergencies (e.g., nonviolent crisis intervention, de-escalation techniques)', th: 'conduct behavioral therapeutic interventions', tool: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['j. ' + TP.si] }, { label: 'Nursing actions', icon: 'check', items: [TP.em, TP.tool, TP.th] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Ask', plan: [TP.si, TP.th], q: 'Mrs. C has a new cancer diagnosis. She says: “My children won’t have to deal with me much longer.” What should the nurse say?',
      options: ['“Are you thinking about killing yourself?”', '“Your children love you, don’t forget that.”', '“You wouldn’t do anything, would you?”', '“Let me ask the chaplain to come by.”'], answer: 0, why: 'Her words can mean two things, so ask with plain words. It does not plant the idea. The others can come after.' },
    { tag: 'High risk', plan: [TP.si, TP.em], q: 'Mr. F says he has a plan and means to carry it out. The nurse is alone with him. What comes first?',
      options: ['Leave the room to find the psychiatry phone number', 'Finish the drug round, then call', 'Stay with him and call for help from there', 'Ask him to sign a no-harm agreement'], answer: 2, why: 'Plan plus intent is high risk. He is not alone from this moment. One-to-one, provider, psychiatry, room checklist.' },
    { tag: 'Sitter gap', plan: [TP.si, TP.em], q: 'Ms. N is on one-to-one. She seems cheerful today. The sitter asks to take a 10-minute break, and no one else is free. What should the nurse do?',
      options: ['Allow it, because she has been cheerful all day', 'Stay herself or get a trained replacement', 'Turn the camera on and close the door', 'Ask her brother to watch for ten minutes'], answer: 1, why: 'No gaps. A sudden good mood does not end the order. Only a new assessment does.' },
    { tag: 'After waking', plan: [TP.si], q: 'Mr. Y was intubated after a suicide attempt. He will be extubated this morning and is still a bit confused. Which plan is best?',
      options: ['Start one-to-one only if he says that he feels sad', 'Screen him once now, and trust the answer', 'Send his family home until psychiatry comes', 'Have one-to-one in place and ask again when clear'], answer: 3, why: 'The risk is there from the first awake minute. Confusion makes answers unreliable, so ask again. Known, safe visitors can help.' },
    { tag: 'Safety plan', plan: [TP.si, TP.th], q: 'Ms. I was assessed and is going home. Which part shows a true safety plan?',
      options: ['Her signature under a written promise to stay safe', 'Her own warning signs, people to call, a safer home', 'A list of reasons why life is good', 'A clinic phone number on the discharge sheet'], answer: 1, why: 'A safety plan is made with her, step by step, in her words. Add a warm handoff and a call within days: the first weeks carry the most risk.' }
  ];
  D.refs = {
    list: [
      'Stanley B, Brown GK, Brenner LA, et al. Comparison of the Safety Planning Intervention with follow-up vs usual care of suicidal patients treated in the emergency department. JAMA Psychiatry. 2018;75(9):894-900. doi:10.1001/jamapsychiatry.2018.1776. PMC6142908.',
      'Mournet AM, Smith JT, Bridge JA, et al. Limitations of screening for depression as a proxy for suicide risk in adult medical inpatients. J Acad Consult Liaison Psychiatry. 2021;62(4):413-420. doi:10.1016/j.jaclp.2021.02.002. PMC8258235.',
      'Dazzi T, et al. Does asking about suicide and related behaviours induce suicidal ideation? What is the evidence? Psychol Med. 2014. doi:10.1017/S0033291714001299.',
      'The Columbia Lighthouse Project. C-SSRS screener with triage points for medical/surgical inpatients. 2026. cssrs.columbia.edu',
      'National Institute of Mental Health. Ask Suicide-Screening Questions (ASQ) toolkit: adult inpatient. nimh.nih.gov',
      'The Joint Commission. Suicide prevention resource center: general hospital units. jointcommission.org',
      'Chung D, et al. Meta-analysis of suicide rates in the first week and the first month after psychiatric hospitalisation. BMJ Open. 2019;9(3):e023883. PMC6475206.',
      'Centers for Disease Control and Prevention. Risk and protective factors for suicide. cdc.gov', '988 Suicide & Crisis Lifeline. 988lifeline.org', 'American Foundation for Suicide Prevention. How to talk safely about suicide. afsp.org',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): two papers were opened in full text, the 2018 safety plan study (it compared hospitals, it was not randomized) and the 2021 screening study. The Columbia screener, ASQ, Joint Commission pages and the rest were read as summaries or search extracts. Sources sort the levels a little differently. ICU steps after waking are common teaching. This page leaves out details about methods on purpose. The 2023 book was used as the topic outline.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders, your state’s law and your hospital’s policy.'
  };
  window.SHOCK_DATA = D;
})();
