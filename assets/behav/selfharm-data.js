/*
 * Self-harm — QUICK-format lesson (Behavioral 3h, test plan I.D.3h). Page data for ShockUI + CardioUI spot + IcpUI icpick + SafeUI sfline, sfvenn, sfroad (assets/behav/safe.js).
 * SAFE MESSAGING: no method, dose, wound or place is named, described or drawn anywhere on this page. Crisis line first. Keep it that way in later edits.
 *
 * SOURCES. [F] = full text read, [S] = summary or search extract only, [T] = common teaching, no source opened.
 *  988 call or text, 24/7; press 1 for Veterans, 2 for Spanish: 988lifeline.org, SAMHSA, FCC [S].
 *  Nonsuicidal self-injury = no wish to die; a suicide attempt = at least some wish to die (reviews of Ribeiro 2016, Fox 2015) [S]. Past self-injury raises later suicide risk; odds about 4 times (Ribeiro 2016 as quoted) [S].
 *  NICE NG225 (2022, UK), as described by its committee and commentaries [S]: a mental health professional does a psychosocial assessment with everyone; kind, no blame; do not use risk scales or low / medium / high groups to decide who gets care; follow-up within 48 h when safety worries remain; safety plan.
 *  Pain control during treatment of the injury: NICE CG16 (2004, now replaced by NG225) [S]. "Same as any patient": [T].
 *  General units: one-to-one watching, remove risk items that care does not need, screen visitors' items, safe transport: Joint Commission resources [S]. Reassessment and paperwork times: policy [T].
 *  Poison center 1-800-222-1222: US national number [T].
 * PATIENTS (fictional), each used once: Ms. A, Mr. K, Ms. J, Mr. P, Ms. O.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', SI = 'suicidal-ideation.html';
  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3h. Self-harm' }],
    end: 'Done with self-harm?',
    next: { pre: 'Next', label: 'Substance use disorder', href: 'substance-use-disorder.html' },
    endLinks: [{ label: 'Suicidal ideation', href: SI, icon: 'heart' }]
  };
  D.page = {
    title: 'Self-harm',
    lead: 'The injury has a reason. Treat it like any other injury, and be the kind face they remember.',
    eyebrow: 'CCRN test plan · Behavioral 3h',
    format: { type: 'quick', min: 7 },
    hero: ['#1f3a4d', '#3b7a78', '#ffd8a8'],
    chips: ['Body first', 'Don’t assume: ask'],
    sections: [
      { id: 'why', nav: 'Ask', title: 'You can’t tell from outside', components: ['sfline', 'sfvenn'] },
      { id: 'care', nav: 'Six steps', title: 'Six steps of good care', components: ['sfroad'] },
      { id: 'words', nav: 'Words', title: 'Words that help or hurt', components: ['spot'] },
      { id: 'people', nav: 'People', title: 'You are not alone in this', components: ['icpick@people'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };
  D.sfline = { text: '<b>Is this about you, or someone you love?</b> Call or text <b>988</b>, any time, free. Veterans: press 1. Danger right now: 911.' };

  D.sfvenn = { a: ['To cope', 'with pain', 'inside'], b: ['Wanted', 'to die'], both: ['Both,', 'or not', 'sure'], items: {
    a: '<b>Self-harm without a wish to die.</b> Often a way to quiet strong feelings, not “just for attention”. Suicide risk later is still higher.',
    both: '<b>Many people are somewhere in the middle,</b> and it can change within hours. <b>So ask:</b> “Were you thinking about ending your life?”',
    b: '<b>A suicide attempt:</b> at least part of the person wanted to die. A small injury can come with a strong wish to die. <a href="' + SI + '">How to ask, and what to do</a>'
  } };

  D.sfroad = { items: [
    { icon: 'heart', label: 'Body first', sev: 'critical', rows: [['check', 'Do', 'airway, breathing, circulation.', 'do'], ['phone', 'Hidden harm', 'looks well is not proof. Not sure what happened? Provider and poison center, <b>1-800-222-1222.</b>', 'do'], ['sfban', 'Don’t', 'call it “only psychiatric” until the body is checked.', 'nv']] },
    { icon: 'sfwarm', label: 'Pain relief', sev: 'severe', rows: [['syringe', 'Give', '<b>the same pain relief and numbing</b> as anyone else.', 'do'], ['sfban', 'Never', 'less, later or rougher care “to teach a lesson”.', 'nv']] },
    { icon: 'sftalk', label: 'Ask', sev: 'info', rows: [['sfdoor', 'Private', 'curtain closed, sit down, visitors out for a moment.'], ['sftalk', 'Say', '“I’m glad you’re here. What was going on for you? Were you thinking about ending your life?”', 'do']] },
    { icon: 'eye', label: 'Stay safe', sev: 'severe', rows: [['user', 'Until you know', '<b>someone stays with them.</b> One-to-one per policy. Handoff eye to eye, no gaps.', 'do'], ['list', 'Room', 'walk through your hospital’s <b>environmental checklist.</b> Out goes what care doesn’t need. Visitors’ bags too.', 'do'], ['sftalk', 'Explain', '“We do this for everyone who has been hurting this much. It is to keep you safe, not to punish you.”']] },
    { icon: 'sfduo', label: 'Bring help', sev: 'info', rows: [['phone', 'Call', '<b>psychiatry</b> for a full assessment, <b>social work,</b> and addiction help if needed.', 'do'], ['list', 'Ask', 'home medicines, last use of alcohol or drugs, who is safe to call.']] },
    { icon: 'home', label: 'Going home', sev: 'normal', rows: [['check', 'Leaves with', 'a <b>safety plan,</b> care for the injury, a visit within days, 988.', 'do'], ['phone', 'Follow up', 'worries remain? Contact within about 48 hours.', 'do']] }
  ] };

  D.spot = {
    title: 'Does it help or hurt?', prompt: 'Said at the bedside or at handoff', cols: 2,
    labels: { it: 'Answer: ', right: 'Right: ', next: 'Next phrase', perfect: 'perfect. Clear and kind.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'y', label: 'Helps', icon: 'check', sev: 'normal' }, { id: 'n', label: 'Hurts', icon: 'x', sev: 'critical' }],
    cases: [
      { clues: ['“Why would you do that to yourself?”'], answer: 'n', why: 'It sounds like blame. Try: “What was happening before?”' },
      { clues: ['“This must have been a hard day. I’ll take care of you.”'], answer: 'y', why: 'Warm, short, true.' },
      { clues: ['“Promise me you won’t do it again.”'], answer: 'n', why: 'A promise does not protect. A safety plan does.' },
      { clues: ['“Is the numbing working? Tell me if it hurts.”'], answer: 'y', why: 'Same care as for anyone.' },
      { clues: ['“She’s only looking for attention.”'], answer: 'n', why: 'She is looking for relief. Say: “She came in after self-harm.”' },
      { clues: ['“You can tell me as much or as little as you like.”'], answer: 'y', why: 'Gives back some control.' }
    ]
  };

  D.people = { cols: 3, start: 0, items: [
    { label: 'Family', sev: 'info', rows: [['sftalk', 'Say', '“You didn’t cause this. Listening without blame helps.”', 'do'], ['check', 'Ask first', 'what may be shared?']] },
    { label: 'Your feelings', sev: 'moderate', rows: [['heart', 'Normal', 'sad, angry, helpless, tired. All of it.'], ['sfduo', 'Do', 'swap for a while, talk after the shift, use peer support. <b>988 is for nurses too.</b>', 'do']] },
    { label: 'Hope', sev: 'normal', rows: [['sfsun', 'True', '<b>many people stop, and get better.</b> Talking treatments help. A kind visit makes the next call for help easier.']] }
  ] };

  var TP = { sh: 'Self-harm', em: 'respond to behavioral emergencies (e.g., nonviolent crisis intervention, de-escalation techniques)', th: 'conduct behavioral therapeutic interventions' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['h. ' + TP.sh] }, { label: 'Nursing actions', icon: 'check', items: [TP.em, TP.th] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Ask', plan: [TP.sh, TP.th], q: 'Ms. A comes to the unit after self-harm. The injury is small. A colleague says: “It’s not serious, she didn’t mean it.” What should the nurse do?',
      options: ['Agree, because the injury is small', 'Ask her in private if she wanted to die', 'Wait for her to bring it up herself', 'Ask her mother in the hallway what she was thinking'], answer: 1, why: 'The size of the injury does not show the wish behind it. Only she can tell you. Asking does not plant the idea.' },
    { tag: 'Pain', plan: [TP.sh], q: 'Mr. K needs painful treatment for a self-harm injury. Someone says he “can handle it without numbing”. What is right?',
      options: ['Skip the numbing so he remembers this', 'Offer it only if he starts to cry', 'Wait until psychiatry has seen him', 'Use the same numbing as for anyone'], answer: 3, why: 'Pain relief is never a punishment or a reward. Kind care now makes it easier to seek help next time.' },
    { tag: 'Medical first', plan: [TP.sh, TP.em], q: 'Ms. J says she harmed herself two hours ago but will not say more. She feels fine, her vital signs are normal, and she wants to sleep. What comes first?',
      options: ['Call the provider and start a medical workup', 'Let her sleep and ask her again in the morning', 'Send her to psychiatry as medically clear', 'Give food and see if she feels unwell'], answer: 0, why: 'Feeling fine is not proof. Some harm shows late, when treatment works less well. The poison center can advise. Someone stays with her.' },
    { tag: 'Safe room', plan: [TP.sh, TP.em], q: 'Mr. P harmed himself today and has not been assessed yet. The unit is short of staff. Which plan is safest?',
      options: ['Door open, and a check every hour', 'Ask his roommate to call if needed', 'One-to-one per policy, room checklist done', 'His written promise that he will be safe tonight'], answer: 2, why: 'Until he is assessed, someone stays. Promises and hourly checks do not protect. Call the supervisor for staff.' },
    { tag: 'Before home', plan: [TP.sh, TP.th], q: 'Ms. O is ready to go home after self-harm. Which discharge plan helps her most?',
      options: ['A leaflet and “good luck”', 'Advice to stay strong and keep busy', 'A visit with her own doctor in about three months', 'Her safety plan, a visit this week, and 988'], answer: 3, why: 'The first days matter most. A plan she wrote, a named person and a near date work better than advice.' }
  ];
  D.refs = {
    list: [
      'National Institute for Health and Care Excellence. Self-harm: assessment, management and preventing recurrence. NICE guideline NG225. September 2022. nice.org.uk/guidance/ng225',
      'New guidance for self-harm: an opportunity not to be missed. Br J Psychiatry. (Editorial by members of the NG225 committee.) cambridge.org',
      'Fox KR, et al. Meta-analysis of risk factors for nonsuicidal self-injury. Clin Psychol Rev. 2015. PMC4772426.',
      'The Joint Commission. Suicide prevention resource center: general hospital units. jointcommission.org', '988 Suicide & Crisis Lifeline. 988lifeline.org',
      'American Foundation for Suicide Prevention. How to talk safely about suicide. afsp.org',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): all sources were read as summaries or search extracts, not in full. NG225 is a UK guideline; your hospital’s policy comes first. The line about equal pain relief comes from the older NICE guideline and common teaching. This page leaves out details of how people harm themselves on purpose. The 2023 book was used as the topic outline.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders, your state’s law and your hospital’s policy.'
  };
  window.SHOCK_DATA = D;
})();
