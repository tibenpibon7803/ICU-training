/*
 * Anti-social behaviors, aggression, violence — QUICK-format lesson (Behavioral 3b, test plan I.D.3b). Page data for ShockUI (exam, quiz)
 * + IcpUI icpick (assets/skills/icp.js) + CalmUI cbladder, cbtalk, cbroom (assets/behav/calm.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  LADDER    [S] four levels (anxiety, defensive, risk behavior, tension reduction) with a matching staff response: Crisis Prevention Institute, Crisis Development Model. Told here in our own words. [S] theories of de-escalation lack strong proof (concept analysis of 79 studies).
 *  WORDS     [S] about two arm's lengths, one person talks, short sentences, find the want and the feeling, offer choices, clear limits, debrief: Project BETA consensus, Richmond 2012, through extracts. The sentences and the tension numbers are ours: a sketch.
 *            [F] overview PMC3298232: rule out medical causes, avoid force, treat in the least restrictive way; "perhaps as many as two thirds" of staff injuries with psychiatric patients happen while restraining; drug should match the cause.
 *  ROOM      [T] exit, distance, objects, stethoscope, lanyard, cart (common safety training; no numbered source opened).
 *  CALL      [S] behavioral response team on a medical-surgical floor: assaults 10 to 1, restraint 8 to 1, one small before-and-after pilot (Zicko 2017). Page: "small studies look good".
 *  RESTRAINT [L] order, never PRN, violent: seen in person within 1 h, adults renewed every 4 h at most, watched all the time: restr-data.js.
 *  REPORT    [F] AACN position statement, updated February 26, 2025: report every incident, support coworkers, pressing charges is an option, visiting can be adapted; many events go unreported.
 *            [S] only about 30% of nurses report violence: Joint Commission Sentinel Event Alert 59 (2018), as quoted by the Oncology Nursing Society. [S] ANA: violence should not be part of the job.
 *  FAIR      [S] pooled 4,480 adults with mental illness: 23.9% had been violent in 6 months, 30.9% had been victims (Desmarais 2014). [S] chart flags in three emergency departments: 4.0 per 1,000 Black patients, 2.4 per 1,000 White patients (Agarwal, JAMA Netw Open 2023, PMC9857105).
 * PEOPLE (fictional), each used once. Talk: Mr. G, 52; Dan, brother of Ms. T. Quiz: Mr. A, Mr. B, the daughter of Mrs. C, Ms. E, Mr. F.
 *   Tension: Mr. G starts 66, best path -18 -16 -16 -14 = 2 (shown as 3). Dan starts 64, best path -18 -14 -16 -14 = 2 (shown as 3). 40 or less at the end = good ending, but only after a best last sentence: any other last answer lifts the tension to 78 or more ("danger") = "leave, get help" ending. Checked by script.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', RES = '../skills/restraints-safety.html#order';
  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3b. Aggression, violence' }],
    end: 'Done with aggression and violence?',
    next: { pre: 'Next', label: 'Delirium', href: 'delirium.html' },
    endLinks: [{ label: 'Skill: restraints and fall safety', href: '../skills/restraints-safety.html', icon: 'cbstrap' }]
  };
  D.page = {
    title: 'Anti-social behaviors, aggression, violence',
    lead: 'Your safety first. Then the reason behind the anger. Words work best early.',
    eyebrow: 'CCRN test plan · Behavioral 3b',
    format: { type: 'quick', min: 10 },
    hero: ['#10312f', '#0e6d76', '#ff9d7a'],
    chips: ['Exit behind you', 'One voice', 'Report it'],
    sections: [
      { id: 'ladder', nav: 'Ladder', title: 'Key picture: up the steps, and down', components: ['cbladder'] },
      { id: 'talk', nav: 'Practice', title: 'Pick the sentence', components: ['cbtalk'] },
      { id: 'room', nav: 'Safe room', title: 'Make the room safe', components: ['cbroom'] },
      { id: 'act', nav: 'Act, report', title: 'Act, protect, report', components: ['icpick@act'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.cbladder = { items: [
    { label: 'Anxious', sev: 'moderate', h: 56, fig: { p: 'sit', nx: 210, chair: 1, alt: 'Worried patient on the bed, nurse sits at a distance' }, rows: [['eye', 'You see', 'pacing, tapping, same question again.'], ['cbtalk', 'You do', '<b>support.</b> Sit, listen, ask what is wrong.', 'do']] },
    { label: 'Defensive', sev: 'severe', h: 78, fig: { p: 'stand', nx: 232, alt: 'Angry patient points and shouts, nurse steps back with open hands' }, rows: [['eye', 'You see', 'loud, swears, refuses, stares.'], ['cbtalk', 'You do', '<b>clear and short.</b> One limit, two choices, time to choose.', 'do']] },
    { label: 'Danger', sev: 'critical', h: 102, fig: { p: 'swing', nx: 220, helper: 1, alt: 'Patient swings a fist, nurse and a helper stand near the exit' }, rows: [['eye', 'You see', 'fists, throws, blocks the door, a threat.'], ['cbdoor', 'You do', '<b>get out of reach, get help.</b> Move others away.', 'do']] },
    { label: 'Calming', sev: 'normal', h: 62, fig: { p: 'slump', nx: 214, chair: 1, alt: 'Tired patient sits with head down, nurse sits at a distance' }, rows: [['eye', 'You see', 'tired, cries, says sorry.'], ['heart', 'You do', '<b>reconnect.</b> Water, quiet, “What would help next time?” It can flare again.', 'do']] }
  ] };

  D.cbtalk = { calm: 'calm', hot: 'danger', scns: [
    { label: 'A patient', who: 'Mr. G, 52', start: 66, intro: 'Pneumonia, ICU day 2. SpO₂ 95%, glucose 118, no fever, thinking is clear. He is out of bed and shouting. You stand two arm’s lengths away.',
      turns: [
        { say: 'Nobody tells me anything! I’m getting out of here!', opts: [
          { t: 'I’m Sara, your nurse. What’s going on?', d: -18, re: 'I’ve been lying here for nine hours!', why: 'Your name and one open question.' },
          { t: 'Sir, you need to calm down right now.', d: 10, re: 'Don’t tell me to calm down!', why: '“Calm down” has rarely calmed anyone. It sounds like an order.' },
          { t: 'You agreed to our rules when you came in, remember?', d: 16, re: 'I don’t care about your rules!', why: 'Rules first makes a fight. Listen first.' }] },
        { say: 'My boy is waiting at school. And nobody gives me a phone!', opts: [
          { t: 'Your son will be fine. Now let’s have a look at your oxygen.', d: 6, re: 'You’re not listening to me!', why: 'You can’t promise that, and you skipped his worry.' },
          { t: 'That would worry me too. Let’s get you a phone first.', d: -16, re: '…Okay. Thanks. My sister can get him.', why: 'You found the real problem. A small yes builds trust.' },
          { t: 'Phones aren’t my job. Ask the day shift.', d: 14, re: 'Of course. Nobody’s job!', why: 'He hears “no one cares.” Say what you can do.' }] },
        { say: 'I still want this IV out. Now.', opts: [
          { t: 'If you touch that line, I’m calling security and they’ll hold you.', d: 20, re: 'Go ahead! Call them!', why: 'A threat dares him. State a limit, not a punishment.' },
          { t: 'Fine. It’s your arm, do what you want.', d: 6, re: 'So nobody cares what happens to me.', why: 'He may decide, but he needs the facts and a safe way.' },
          { t: 'I can tape it better, or we call the doctor. Which?', d: -16, re: 'It does pull. Tape it. And call the doctor.', why: 'Two real choices give control back. If he refuses treatment, the provider talks with him.' }] },
        { say: '(Hall alarm. He jumps up, grabs the water pitcher.) Get away from me!', opts: [
          { t: 'I’m backing up. Please put that down.', d: -14, re: '(Puts it down.) That noise… I can’t take it.', why: 'More space, one clear request, no blame. Your hand is on the call button.' },
          { t: 'Easy, my friend. (You touch his shoulder.)', d: 16, re: 'Don’t touch me!', why: 'Never touch without asking. Now you are in reach.' },
          { t: 'You don’t scare me. Go on, throw it and see.', d: 22, re: '(Raises the pitcher.)', why: 'A dare. Leave the room instead.' }] }
      ],
      good: 'He needed a phone, quiet and a choice. Tell the next shift what worked.', bad: 'Still close to a swing. <b>Leave, call for help, keep others away.</b> That is a safe ending, not a failure.' },
    { label: 'A visitor', who: 'Dan, brother of Ms. T', start: 64, intro: 'Ms. T was put on a ventilator last night. Dan shouts at the desk. Other families are watching.',
      turns: [
        { say: 'What did you people do to her?!', opts: [
          { t: 'Lower your voice right now, or security will walk you out.', d: 16, re: 'Try to throw me out!', why: 'A limit may come, but not as the first sentence.' },
          { t: 'You’re scared for her. Let’s talk over here.', d: -18, re: 'She’s my little sister…', why: 'Fear is often under the anger. A quieter spot in open view, without an audience, helps.' },
          { t: 'I can’t discuss patients. Privacy law.', d: 10, re: 'I’m her family!', why: 'Check who may get information, but say what you can do meanwhile.' }] },
        { say: 'Yesterday she was talking to me!', opts: [
          { t: 'She’ll be okay. I promise.', d: 6, re: 'You don’t know that!', why: 'Never promise what you can’t control.' },
          { t: 'This happens here all the time. It’s normal for us.', d: 12, re: 'Not to my sister it doesn’t!', why: 'True for you, cold for him.' },
          { t: 'That’s a big change. What have you been told so far?', d: -14, re: 'Only that she couldn’t breathe.', why: 'Now you know the gap. Get the doctor to fill it.' }] },
        { say: 'I’m going in there, and nobody stops me.', opts: [
          { t: 'Yes, with a quiet voice. Can you do that?', d: -16, re: '…Yeah. I can do that.', why: 'A yes, one limit, and he chooses.' },
          { t: 'Just go. I’m tired of this.', d: 8, re: 'What kind of nurse are you?', why: 'No limit set, and he walks in still boiling.' },
          { t: 'Look at you. No wonder people are staring.', d: 20, re: 'Say that again!', why: 'Shame is fuel.' }] },
        { say: '(In the family room he steps into the doorway.) You’re not leaving until I get answers!', opts: [
          { t: 'Move, or I’ll move you.', d: 22, re: '(Steps closer.)', why: 'Never start a push.' },
          { t: 'You’ll get them. I’m calling the doctor now.', d: -14, re: '(Steps aside.) Okay. Good.', why: 'You stay back and use the phone or alarm. <b>A blocked door is danger:</b> next time you sit nearest to it.' },
          { t: 'I hear you, but let me just squeeze past you first.', d: 12, re: 'I said no!', why: 'That puts you within reach.' }] }
      ],
      good: 'He needed facts and a place next to her. Visitors get the same kindness, and the same limits.', bad: 'Still boiling. <b>Get help now.</b> Visits can pause. Tell him when and how he will get news.' }
  ] };

  D.cbroom = { intro: 'Seven things are wrong. Tap each red dot.', items: [
    { id: 'exit', label: 'Trapped nurse', x: 212, y: 50, to: [240, 172], why: '<b>Stand on the door side.</b> You both need a way out, so don’t block his either.' },
    { id: 'close', label: 'Too close', x: 180, y: 104, to: [186, 158], why: '<b>About two arm’s lengths,</b> a bit to the side, hands open and visible.' },
    { id: 'cart', label: 'Blocked door', x: 298, y: 218, to: [58, 224], why: '<b>Keep the way out free.</b> Door open, someone knows you are in there.' },
    { id: 'tray', label: 'Scissors, hot cup', x: 180, y: 184, why: '<b>Take away</b> what can be thrown, cut or burn.' },
    { id: 'pole', label: 'Loose IV pole', x: 128, y: 46, to: [128, 46], why: '<b>A pole is a bat.</b> Use the bed or wall mount if you can.' },
    { id: 'steth', label: 'Stethoscope', x: 142, y: 352, to: [168, 374], why: '<b>Off your neck.</b> It can be used to pull or choke you. Long hair up too.' },
    { id: 'lany', label: 'Lanyard', x: 50, y: 372, why: '<b>Clip badge or a break-away lanyard,</b> per your hospital.' }
  ], done: '<b>Ten seconds of looking before you walk in.</b> Alarm button within reach.' };

  D.act = { cols: 3, start: 0, items: [
    { label: 'Body first', sev: 'critical', rows: [['search', 'Think', 'low oxygen, low sugar, sepsis, head injury, seizure, withdrawal, <a href="delirium.html">delirium</a>, pain.'], ['check', 'Do', 'check from a safe distance, or as soon as it is safe. <a href="agitation.html">Find it first</a>', 'do']] },
    { label: 'Call for help', sev: 'critical', rows: [['phone', 'When', 'threat, weapon, thrown object, fist, blocked door, <b>or your gut says so.</b> Early is fine.'], ['user', 'Who', 'behavioral team or security, per policy. Small studies of behavioral teams look good.'], ['cbshield', 'Weapon', '<b>Leave. Don’t grab it.</b> Weapon code, security.', 'nv']] },
    { label: 'Offer first', sev: 'info', rows: [['cbtalk', 'Say', '“Would a medicine help you feel calmer? A pill, or something else?”', 'do'], ['cbpill', 'Then', 'per order, matched to the cause. By mouth before a shot, if he accepts.'], ['cbban', 'Never', 'as a punishment, or to make the shift easier.', 'nv']] },
    { label: 'Least force', sev: 'severe', rows: [['user', 'Try', 'space, fewer people, <b>one-to-one</b> staff member, then medicine.'], ['cbstrap', 'Restraint', 'only for danger <b>now</b>, by a trained team. Order at once, seen in person within 1 hour, watched all the time, off early. <a href="' + RES + '">The rules</a>', 'do'], ['warn', 'Risk', 'many staff injuries happen while holding a patient down. Never face down, never weight on chest or neck.', 'nv']] },
    { label: 'After', sev: 'severe', rows: [['heart', 'Check', 'injuries: his and <b>yours</b>. Get seen the same day.', 'do'], ['cbflag', 'Report', '<b>every time, words too.</b> Only about 3 in 10 nurses do. Violence is not part of the job. Police: your right to ask.', 'do'], ['cbtalk', 'Debrief', 'what set it off, what helped. Ask the patient too. Update the plan, use staff support.']] },
    { label: 'Be fair', sev: 'info', rows: [['heart', 'Past harm', 'ask before you touch, explain, give choices. Force can wake old trauma.'], ['info', 'Mental illness', 'most people with it are not violent. They are hurt by others <b>more often</b> than they hurt.'], ['cbflag', 'Flags', 'write what he <b>did</b>, not what he is. One study: Black patients were flagged more often (4.0 vs 2.4 per 1,000). Same rule for all.', 'do']] }
  ] };

  var TP = { v: 'Anti-social behaviors, aggression, violence', emer: 'respond to behavioral emergencies (e.g., nonviolent crisis intervention, de-escalation techniques)', beh: 'conduct behavioral therapeutic interventions', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['b. ' + TP.v] }, { label: 'Nursing actions', icon: 'check', items: [TP.emer] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First words', plan: [TP.v, TP.emer], q: 'Mr. A paces and shouts that he has waited two hours for pain medicine. He has not threatened anyone. What should the nurse say?',
      options: ['“If you shout again, I will leave this room.”', '“Everyone here is waiting. Please be patient.”', '“Two hours in pain is too long. Let me fix that.”', '“Calm down first, then I will get your pill.”'], answer: 2, why: 'He is loud but not dangerous. Agree with the part that is true and act on it. Bargaining with pain relief is a threat.' },
    { tag: 'Safety', plan: [TP.v, TP.emerg], q: 'Mr. B raises a metal IV pole and says, “Come closer and I’ll hit you.” What should the nurse do first?',
      options: ['Leave his reach and call for help', 'Take the pole when he looks away', 'Explain the rules about violence', 'Offer him a pill by mouth'], answer: 0, why: 'This is danger, not a discussion. Distance and help come first. Talking goes on from a safe place. Grabbing a weapon gets people hurt.' },
    { tag: 'Visitor', plan: [TP.v, TP.beh], q: 'The daughter of Mrs. C yells at the bedside, “You’re all useless!” Mrs. C’s monitor shows her heart rate climbing. Which response fits best?',
      options: ['Tell her that visiting is over for today', 'Ask her to talk outside, and listen', 'Ignore it until she runs out of words', 'Ask two colleagues to argue with you'], answer: 1, why: 'Move the anger away from the patient and find the worry under it. If she threatens or won’t stop, visits can pause and security can help.' },
    { tag: 'Body first', plan: [TP.v, TP.emerg], q: 'Ms. E has schizophrenia and is calm on her home medicine. Tonight she suddenly hits at staff and sweats. Help has arrived and the room is safe. What comes next?',
      options: ['A higher dose of her home medicine', 'A transfer to the psychiatry unit', 'Wrist restraints until the morning', 'Glucose, SpO₂ and a full set of vitals'], answer: 3, why: 'Sudden change plus sweating is a body problem until proven otherwise. A psychiatric diagnosis must not end the search.' },
    { tag: 'After', plan: [TP.v], q: 'Mr. F, who is delirious, punched a nurse in the arm. She says, “He didn’t mean it. It’s nothing.” What should the charge nurse advise?',
      options: ['No report, since he was confused', 'A report only if a bruise appears', 'Get checked today and file a report', 'A note that calls him a violent man'], answer: 2, why: 'Cause does not cancel harm. A report protects the nurse and leads to a safer plan. In the chart, write what he did and what helped, not a label.' }
  ];
  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN position statement: preventing violence against healthcare workers. Updated February 26, 2025.',
      'Richmond JS, et al. Verbal de-escalation of the agitated patient: consensus statement of the American Association for Emergency Psychiatry Project BETA De-escalation Workgroup. West J Emerg Med. 2012;13(1):17-25.',
      'Holloman GH Jr, Zeller SL. Overview of Project BETA: best practices in evaluation and treatment of agitation. West J Emerg Med. 2012;13(1):1-2. doi:10.5811/westjem.2011.9.6865.',
      'Crisis Prevention Institute. CPI’s Crisis Development Model. crisisprevention.com.',
      'The Joint Commission. Sentinel Event Alert 59: physical and verbal violence against health care workers. April 2018.',
      'The Joint Commission. Quick Safety 47: de-escalation in health care. 2019.',
      'Zicko JM, Schroeder RA, et al. Behavioral emergency response team: implementation improves patient safety, staff safety, and staff collaboration. Worldviews Evid Based Nurs. 2017;14(5):377-384. doi:10.1111/wvn.12225.',
      'Agarwal AK, et al. Prevalence of behavioral flags in the electronic health record among Black and White patients visiting the emergency department. JAMA Netw Open. 2023;6(1):e2251734. doi:10.1001/jamanetworkopen.2022.51734.',
      'Desmarais SL, et al. Community violence perpetration and victimization among adults with mental illnesses. Am J Public Health. 2014;104(12):2342-2349. doi:10.2105/AJPH.2013.301680.',
      'American Nurses Association. Position statement on workplace violence.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the AACN statement and the Project BETA overview were read in full, the other sources as extracts. The four steps follow a known training model, in our own words. De-escalation is recommended by experts, but strong proof is thin. The room tips are common safety training. The sentences are examples and the tension meter is a sketch. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only, and no replacement for hands-on training. People are fictional and the drawings are simplified. Follow your hospital’s violence, weapon and restraint policies.'
  };
  window.SHOCK_DATA = D;
})();
