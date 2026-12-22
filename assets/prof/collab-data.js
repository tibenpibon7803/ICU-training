/*
 * Collaboration — STANDARD-format lesson (Professional Caring & Ethical Practice, test plan II.D). Page data for ShockUI (exam, quiz) + LessonUI (case)
 * + IcpUI icpick (assets/skills/icp.js) + HaiUI hatabs, hadecide (assets/multi/hai.js) + ComfortUI cftalk (assets/multi/comfort.js)
 * + TeamUI tmbed, tmcall, tmboard, tmloop, tmmap, tmsyn (assets/prof/team.js).
 *
 * SOURCES.  [F] = web page or full text read, [S] = search extract or abstract only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  SYNERGY   [F] AACN Synergy Model web page: patient needs drive nurse skills; eight and eight; the base of AACN exams; AACN does not expect you to memorize every part. Skill names = test-plan item names.
 *  TEAM      [T] who does what. [S] Pharmacist on ICU rounds: preventable harm from ordering errors 10.4 to 3.5 per 1,000 patient-days, -66% (Leape 1999; one ICU against one other unit).
 *            [T] ethics: anyone may ask in many hospitals, policy decides. [L] swallow check after a long intubation, trach emergencies: airway-data.js.
 *  ROUNDS    [S] Daily goals form: under 10% of nurses and residents knew the goals before, over 95% after (Pronovost 2003, before-after study). [S] Checklist trial in 118 ICUs, Brazil: better care steps, no fewer deaths (NCT01785966 abstract). Page: "not proven to save lives".
 *            [L] SpO2 92-96% as a goal: common ICU target, per order (ARF pages). "Call under 92%" is the low end of that example goal.
 *  LOOP      [S] call-out, check-back, brief, huddle, debrief, CUS, two-challenge, DESC: AHRQ TeamSTEPPS and CUSP pages. [L] read-back words: sbar-data.js. AHRQ words the last letter of DESC as consequences; one AHRQ page uses "recommendation".
 *            Potassium chloride 20 mEq IV over 2 hours = 10 mEq/h, a fictional order. [T] usual peripheral rate.
 *  CONFLICT  [S] five modes of the Thomas-Kilmann model, no best one, avoiding is fine when feelings run too high: nursing leadership texts, StatPearls NBK470432. Fit examples [T]. Map position is a sketch.
 *  INCIVILITY [S] incivility = low-intensity disrespect; bullying = repeated, meant to harm, power gap; fair, stepped response instead of zero tolerance, code word: ANA statement in effect Sept 10, 2026 (press coverage). 2015 ANA statement asked for zero tolerance. The 2026 change is about incivility and bullying, not violence.
 *            [S] practiced replies (cognitive rehearsal): Griffin 2004; a 60-minute class alone was not enough in a 2023 pilot.
 *  HWE       [F] AACN Healthy Work Environments web page: six standards, names quoted, meaning in our own words.
 *  DELEGATION [S] five rights; clinical reasoning and judgment cannot be handed off; the nurse stays accountable: ANA/NCSBN 2019 extracts, StatPearls NBK519519. [S] LPN rules differ most for IV drugs and blood: NCSBN 2005 white paper, state pages. [S] Medication aides: about 36 to 38 states in 2023 reports (Skilled Nursing News; Florida briefing), mostly long-term care. Page: "many states".
 *            Feeding a patient at high risk of aspiration: not safe to delegate (StatPearls extract).
 *  TRANSFER  [S] four parts of an appropriate transfer, provider certifies benefit over risk, special-care hospitals with room may not refuse an ER transfer, EMTALA ends with real inpatient admission: StatPearls NBK539798, CMS extracts, 42 CFR 489.24. Regulation text not opened.
 *            [S] No EMTALA duty to accept a patient already admitted as an inpatient elsewhere (since Oct 1, 2008): CMS letter SC 09-26, FY 2009 final rule 73 FR 48434. Not checked: any change after 2008.
 *  RAPID RESPONSE [L] RR over 28, SpO2 under 90%, staff worry: code-data.js.
 *
 * PATIENTS (fictional). MAP = (SBP + 2 x DBP) / 3, checked by script.
 *   Mr. D, 68, he (key picture, rounds, case): pneumonia, extubated on ICU day 8; case day 9. 128/70 = 89. 104/58 = 73. 118/64 = 82. Loop: K 3.1.
 *   DESC talk: MAP 58. Quiz: Mr. A he; Ms. B she 118/70 = 86, 84/50 = 61; Mr. C he; Mrs. E she; Mr. F he; Ms. G she.
 * Test-plan wording is quoted from the CCRN Exam Handbook (Direct Care), Nov 2026, as in assets/site/curriculum.js.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#professional', SK = '../skills/', SBAR = SK + 'sbar-handoff.html', CODE = SK + 'code-blue.html', RRT = SK + 'rapid-response-sepsis.html';
  D.backnav = {
    back: { label: 'Professional', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Professional', href: LIST }, { label: 'D. Collaboration' }],
    end: 'Done with collaboration?',
    next: { pre: 'Next', label: 'Facilitation of learning', href: 'facilitation-of-learning.html' },
    endLinks: [{ label: 'Skill: SBAR and handoff', href: SBAR, icon: 'tmtalk' }, { label: 'Skill: Code blue roles', href: CODE, icon: 'heart' }, { label: 'Skill: Rapid response', href: RRT, icon: 'phone' }]
  };
  D.page = {
    title: 'Collaboration',
    lead: 'Know who to call. Say it clearly. Speak up kindly.',
    eyebrow: 'CCRN test plan · Professional D',
    format: { type: 'standard', min: 20 },
    hero: ['#0b2545', '#125a6b', '#ffc078'],
    chips: ['Right person, early', 'Close the loop', 'You keep the judgment'],
    sections: [
      { id: 'team', nav: 'Key picture', title: 'Key picture: his team', components: ['tmbed'] },
      { id: 'call', nav: 'Who do I call?', title: 'Who do I call?', components: ['tmcall'] },
      { id: 'rounds', nav: 'Rounds', title: 'Rounds: leave with clear goals', components: ['tmboard'] },
      { id: 'loop', nav: 'Closed loop', title: 'Close the loop', components: ['hatabs@lTabs', 'tmloop', 'icpick@tools'] },
      { id: 'conflict', nav: 'Conflict', title: 'Conflict: five ways', components: ['hatabs@cTabs', 'tmmap', 'hadecide@fit'] },
      { id: 'speak', nav: 'Rude provider', title: 'When someone is rude', components: ['hatabs@sTabs', 'cftalk', 'icpick@rude', 'icpick@hwe'] },
      { id: 'delegate', nav: 'Delegation', title: 'Delegation: who does what?', components: ['hatabs@dTabs', 'hadecide@sort', 'icpick@five'] },
      { id: 'family', nav: 'Family, transfer', title: 'Family and transfers', components: ['hatabs@fTabs', 'icpick@fam', 'icpick@move'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: one day with Mr. D', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'tmsyn', 'quiz'] }
    ]
  };

  /* ---------- key picture ---------- */
  D.tmbed = { start: 2, items: [
    { id: 'md', label: 'Provider', icon: 'steth', look: { tone: 0, hair: 'short', hc: '#6b4a2f', c: '#495057', gl: 1 }, rows: [['steth', 'Does', 'orders and leads the medical plan.'], ['phone', 'Call when', 'something changed or an order worries you. <a href="' + SBAR + '">Use SBAR</a>', 'do']] },
    { id: 'rx', label: 'Pharmacist', icon: 'tmpill', look: { tone: 1, hair: 'long', hc: '#1d1d1d', c: '#c2410c' }, rows: [['tmpill', 'Does', 'doses for kidneys and liver, drug clashes, levels.'], ['phone', 'Call when', 'a dose looks odd, or two drips must share a line.', 'do'], ['star', 'Proof', 'on rounds in one ICU, harm from ordering errors fell by about two thirds.']] },
    { id: 'rt', label: 'Resp. therapist', name: 'Respiratory therapist (RT)', icon: 'lungs', look: { tone: 4, hair: 'curly', hc: '#1d1d1d', c: '#1565c0' }, rows: [['lungs', 'Does', 'ventilator, oxygen devices, airway care.'], ['phone', 'Call when', 'the vent alarms and you can’t fix it fast, thick plugs, more work to breathe. <b>Patient first, then the machine.</b>', 'do']] },
    { id: 'rd', label: 'Dietitian', icon: 'tmfood', look: { tone: 2, hair: 'bun', hc: '#4a2c1a', c: '#2b8a3e' }, rows: [['tmfood', 'Does', 'calories, protein, the right formula.'], ['phone', 'Call when', 'no feeding plan, feeds keep stopping, wounds, weight loss.', 'do']] },
    { id: 'pt', label: 'PT and OT', name: 'Physical and occupational therapist', icon: 'tmwalk', look: { tone: 3, hair: 'short', hc: '#1d1d1d', c: '#6741d9' }, rows: [['tmwalk', 'Do', 'PT: strength, standing, walking. OT: hands, dressing, thinking tasks.'], ['phone', 'Call when', 'stable enough to move, or weaker than at home.', 'do']] },
    { id: 'slp', label: 'Speech (SLP)', name: 'Speech-language pathologist (SLP)', icon: 'tmcup', look: { tone: 0, hair: 'long', hc: '#b5651d', c: '#0e7c86' }, rows: [['tmcup', 'Does', 'swallowing, and ways to talk with a trach.'], ['phone', 'Call when', 'cough or wet voice with sips, or a long time with a tube. <b>NPO until checked.</b>', 'do']] },
    { id: 'wn', label: 'Wound nurse', icon: 'bandage', look: { tone: 4, hair: 'wrap', hc: '#8a3b5c', c: '#8a3b5c' }, rows: [['bandage', 'Does', 'hard wounds, ostomies, the right bed.'], ['phone', 'Call when', 'purple, deep or growing wounds, leaking ostomy.', 'do']] },
    { id: 'sw', label: 'Social work', name: 'Social worker, case manager', icon: 'tmhome', look: { tone: 1, hair: 'bald', hc: '#8d99a6', c: '#b35c00', gl: 1 }, rows: [['tmhome', 'Does', 'home, money, safety, who decides, the next place of care.'], ['phone', 'Call when', 'no safe home, no family found, family in distress. <b>Day 1, not the last day.</b>', 'do']] },
    { id: 'ch', label: 'Chaplain', icon: 'tmcandle', look: { tone: 3, hair: 'cap', hc: '#364fc7', c: '#343a40' }, rows: [['tmcandle', 'Does', 'support for the spirit, any faith or none.'], ['phone', 'Call when', 'fear, grief, rituals, “Why me?” Ask first if they want a visit.', 'do']] },
    { id: 'pc', label: 'Palliative', name: 'Palliative care team', icon: 'heart', look: { tone: 2, hair: 'short', hc: '#cfd4da', c: '#1971c2' }, rows: [['heart', 'Does', 'comfort and goals, <b>next to</b> full treatment.'], ['phone', 'Call when', 'hard symptoms, long stay, unclear goals. <a href="../multisystem/palliative-care.html">Palliative care</a>', 'do']] },
    { id: 'et', label: 'Ethics', name: 'Ethics consult', icon: 'tmscale', look: { tone: 0, hair: 'bun', hc: '#cfd4da', c: '#5c3d99', gl: 1 }, rows: [['tmscale', 'Does', 'helps when people disagree about what is right. Gives advice, not orders.'], ['phone', 'Call when', 'talks are stuck. In many hospitals a nurse may ask. Check your policy.', 'do']] },
    { id: 'fa', label: 'Family', icon: 'tmpeople', look: { tone: 2, hair: 'long', hc: '#2b1b12', c: '#e64980' }, rows: [['tmpeople', 'Know', 'his normal, his wishes, what scares him.'], ['phone', 'Ask them', '“What is different about him today?” With his permission.', 'do']] }
  ], note: 'Tap a face. Who does what differs a little by hospital.' };

  D.tmcall = { title: 'Best first call?', items: [
    { cue: 'Tube out yesterday after 8 days. He <b>coughs on every sip.</b>', opts: ['rd', 'slp', 'rt', 'wn'], ans: 'slp', why: 'Cough with sips may mean food is going to the lungs. NPO, then a swallow check.' },
    { cue: 'High-pressure alarm. You suctioned. He is stable, but the alarm <b>keeps coming back.</b>', opts: ['pt', 'rx', 'rt', 'slp'], ans: 'rt', why: 'Two heads on the vent. If he gets worse: bag him and call for help now.' },
    { cue: 'Creatinine went from 1.0 to 2.6. <b>Vancomycin</b> is due in an hour.', opts: ['rx', 'rd', 'pc', 'sw'], ans: 'rx', why: 'Weak kidneys clear drugs slowly. Ask pharmacy and the provider before you give it.' },
    { cue: 'Day 4. <b>No feeding plan</b> on the chart.', opts: ['slp', 'pt', 'ch', 'rd'], ans: 'rd', why: 'Bring it up on rounds too. You need an order to start.' },
    { cue: 'Day 6, off pressors, awake. He <b>has not left the bed.</b>', opts: ['wn', 'pt', 'rt', 'et'], ans: 'pt', why: 'PT and OT plan the first safe steps with you.' },
    { cue: 'Heel: closed skin, <b>purple and mushy.</b>', opts: ['pt', 'rd', 'wn', 'rx'], ans: 'wn', why: 'Possible deep tissue injury. Float the heel now, then call and tell the provider.' },
    { cue: 'She is going home soon. She says: <b>“I sleep in my car.”</b>', opts: ['sw', 'ch', 'et', 'pt'], ans: 'sw', why: 'A safe place to heal takes days to arrange. Call today.' },
    { cue: 'His wife asks: <b>“Could someone pray with us tonight?”</b>', opts: ['pc', 'ch', 'sw', 'et'], ans: 'ch', why: 'Most hospitals have someone on call. Ask which faith or tradition, never guess.' },
    { cue: 'Advanced heart failure, full treatment. <b>Air hunger and nausea</b> are still bad.', opts: ['ch', 'et', 'pc', 'rd'], ans: 'pc', why: 'Hard symptoms next to full treatment: that is their field.' },
    { cue: 'After three family meetings, team and family <b>still disagree</b> about more surgery.', opts: ['et', 'sw', 'rx', 'wn'], ans: 'et', why: 'Ethics helps people hear each other. It advises and does not take over.' }
  ], done: '<b>Right person, early.</b> Life-threat? Don’t pick one: <a href="' + RRT + '">rapid response</a> or <a href="' + CODE + '">code blue</a>.' };

  /* ---------- rounds ---------- */
  D.tmboard = { who: '<b>Mr. D, 68,</b> pneumonia, tube out this morning. The team is about to walk out. <b>Three goals are too vague.</b>', items: [
    { icon: 'lungs', label: 'Oxygen', goal: 'Wean as able', gap: 1, fixed: 'SpO₂ 92–96%. Call: under 92%, or over 28 breaths', say: '“What SpO₂ do you want? When should I call you?”', why: 'A goal needs a <b>number</b> and a <b>“call me if”.</b>' },
    { icon: 'face', label: 'Pain', goal: '3 or less, recheck 1 h after each dose', why: 'A number, and a time to look again.' },
    { icon: 'pipes', label: 'Central line', goal: 'Continue', gap: 1, fixed: 'Pressors off: remove today', say: '“He is off pressors. Does he still need this line?”', why: 'Ask <b>every day.</b> The nurse is often the one who does.' },
    { icon: 'tmwalk', label: 'Moving', goal: 'Chair at 14:00 with PT', why: 'What, when and with whom.' },
    { icon: 'tmcup', label: 'Eating', goal: 'NPO until the swallow check today', why: 'Everyone knows what to do until then.' },
    { icon: 'tmpeople', label: 'Family', goal: 'Update family', gap: 1, fixed: 'Dr. N calls his daughter by 15:00', say: '“Who will call his daughter, and by what time?”', why: 'A task without a <b>name</b> is nobody’s task.' }
  ], done: '<b>What, how much, who, by when.</b> Read the goals out loud before they leave. In one ICU, staff who knew the day’s goals went from under 10% to over 95%. A checklist alone is not proven to save lives.' };

  /* ---------- loop ---------- */
  D.lTabs = { tabs: [{ label: 'Find the break', icon: 'search', show: ['tmloop'] }, { label: 'Team tools', icon: 'tmpeople', show: ['icpick@tools'] }] };
  D.tmloop = { names: ['Closed, all good', 'No clear order', 'Not said back', 'Never confirmed'], items: [
    { lines: [{ who: 'a', t: '“Can somebody get him some potassium?”' }], brk: 1, why: '<b>“Somebody” is nobody.</b> Drug, dose, route, and a name. Ask: “Do you mean me? What dose?”' },
    { lines: [{ who: 'a', t: '“Ana, potassium chloride 20 mEq IV over 2 hours.”' }, { who: 'b', t: '“Okay!”' }], brk: 2, why: '<b>“Okay” shows you heard something,</b> not what. Say it all back.' },
    { lines: [{ who: 'a', t: '“Ana, potassium chloride 20 mEq IV over 2 hours.”' }, { who: 'b', t: '“40 mEq IV over 2 hours.”' }, { who: 'a', t: '(already on the phone)' }], brk: 3, why: '<b>A wrong number, and nobody caught it.</b> Wait for the “yes”. No answer? Ask again before you give it.' },
    { lines: [{ who: 'a', t: '“Ana, potassium chloride 20 mEq IV over 2 hours.”' }, { who: 'b', t: '“Potassium chloride, two-zero mEq, IV, over 2 hours.”' }, { who: 'a', t: '“Yes, that’s right.”' }], brk: 0, why: '<b>Name, order, read-back, yes.</b> When it is done, say “done”.' }
  ], done: '<b>Say it. Say it back. Hear “yes”.</b> More practice: <a href="' + SBAR + '#readback">read-back</a> and <a href="' + CODE + '#room">code blue roles</a>.' };
  D.tools = { cols: 3, items: [
    { label: 'Brief', icon: 'list', rows: [['clock', 'Before', 'a short plan: who does what, what could go wrong.'], ['tmtalk', 'Say', '“Before we turn him: who holds the tube?”', 'do']] },
    { label: 'Huddle', icon: 'tmpeople', rows: [['clock', 'During', 'things changed. Two minutes, new plan.'], ['tmtalk', 'Say', '“Quick huddle. CT wants him now and he is not stable.”', 'do']] },
    { label: 'Debrief', icon: 'search', rows: [['clock', 'After', 'what went well, what to change. No blame.'], ['tmtalk', 'Say', '“What would we do again? What would we change?”', 'do']] },
    { label: 'CUS', icon: 'warn', sev: 'severe', rows: [['warn', 'Words', '“I’m <b>C</b>oncerned.” “I’m <b>U</b>ncomfortable.” “This is a <b>S</b>afety issue.”'], ['tmtalk', 'Use', 'when a hint did not work.', 'do']] },
    { label: 'Say it twice', icon: 'refresh', sev: 'severe', rows: [['refresh', 'Two-challenge', 'ignored? Say it again, clearly. Still ignored? Go up the <a href="' + SBAR + '#speak">chain of command</a>.', 'do']] },
    { label: 'Call-out', icon: 'mic', rows: [['mic', 'Is', 'news for everyone at once: “Pressure 80 over 40!”'], ['info', 'Where', 'codes, trauma, a hard intubation.']] }
  ], note: 'Tools from TeamSTEPPS, a free US team-training program (AHRQ).' };

  /* ---------- conflict ---------- */
  D.cTabs = { tabs: [{ label: 'Five styles', icon: 'grid', show: ['tmmap'] }, { label: 'Which one fits?', icon: 'target', show: ['hadecide@fit'] }] };
  D.tmmap = { start: 4, items: [
    { id: 'c', label: 'Compete', x: 21, y: 84, sev: 'severe', rows: [['bolt', 'Fits', '<b>danger now.</b> “Stop. Wrong patient.”', 'do'], ['warn', 'Used daily', 'people stop telling you things.']] },
    { id: 'v', label: 'Avoid', x: 21, y: 16, sev: 'info', rows: [['tmpause', 'Fits', 'tempers are hot, or it is small. <b>Pause, then come back.</b>', 'do'], ['warn', 'Never', 'for a safety problem. It will not go away.']] },
    { id: 'm', label: 'Compromise', x: 50, y: 50, sev: 'moderate', rows: [['tmscale', 'Fits', 'time is short, both can give a little.', 'do'], ['warn', 'Cost', 'nobody gets the best answer.']] },
    { id: 'a', label: 'Give way', x: 79, y: 16, sev: 'info', rows: [['hand', 'Fits', 'it matters more to them, or they are right.', 'do'], ['warn', 'Too often', 'your good ideas get lost, and you get bitter. Also called accommodating.']] },
    { id: 'l', label: 'Collaborate', x: 79, y: 84, sev: 'normal', rows: [['tmpeople', 'Fits', '<b>both goals matter and there is time.</b> “What are you most worried about?”', 'do'], ['clock', 'Cost', 'takes time. Best for care plans and lasting problems.']] }
  ], note: 'After the Thomas-Kilmann model. No style is always right.' };
  D.fit = { title: 'Which style fits best?', cols: 3, opts: [{ id: 'c', label: 'Compete', icon: 'bolt' }, { id: 'l', label: 'Work it out', icon: 'tmpeople' }, { id: 'm', label: 'Meet halfway', icon: 'tmscale' }, { id: 'v', label: 'Avoid for now', icon: 'tmpause' }, { id: 'a', label: 'Give way', icon: 'hand' }], items: [
    { cue: 'A colleague is about to hang blood <b>for the wrong patient.</b>', ans: 'c', why: 'Danger now. Say stop. Explain later.' },
    { cue: 'PT wants him to walk. You fear for his breathing. <b>It is 08:00, plenty of time.</b>', ans: 'l', why: '<b>Collaborate.</b> Two good goals. Plan it together: more oxygen, shorter walk, RT there.' },
    { cue: 'You and a coworker both want the holiday off. <b>The list closes in 5 minutes.</b>', ans: 'm', why: '<b>Compromise.</b> One takes the morning, one the evening. Good enough, fast.' },
    { cue: 'A coworker <b>shouts about the schedule</b> in the hallway. Families can hear.', ans: 'v', why: 'Not here, not hot. “Let’s talk at 3 in the break room.” Then do it.' },
    { cue: 'She likes the supply cart by the window. <b>You don’t mind either way.</b>', ans: 'a', why: 'Free to give, and it buys goodwill.' }
  ], done: '<b>Safety: speak up now.</b> Everything else: pick the style on purpose.' };

  /* ---------- rude ---------- */
  D.sTabs = { tabs: [{ label: 'Practice', icon: 'tmtalk', show: ['cftalk'] }, { label: 'Rude or bully?', icon: 'warn', show: ['icpick@rude'] }, { label: 'Healthy unit', icon: 'heart', show: ['icpick@hwe'] }] };
  D.cftalk = { who: '03:00, MAP 58. You call. Dr. N snaps: “Stop calling me!” and hangs up.', turns: [
    { step: 'Patient', says: '(Dial tone. MAP is still 58.)', opts: [
      { t: 'Call back: “MAP is 58. This is unsafe. Please come.”', ok: true, re: '“…Fine. I’m coming.”', why: 'The patient comes first, your feelings second. No answer? Charge nurse, rapid response.' },
      { t: 'Wait an hour, so that he can calm down before you try again', re: '(MAP is 54 now.)', why: 'His mood is not a reason to wait. Low MAP hurts organs.' },
      { t: 'Text him: “You are rude, and I will report you in the morning.”', re: '“Whatever.”', why: 'The patient still has a MAP of 58.' }] },
    { step: 'Describe', says: '08:00, MAP 72, quiet office. “You wanted to talk?”', opts: [
      { t: '“You are always so rude to all of the nurses on nights.”', re: '“Always? That’s not fair.”', why: '“Always” starts a fight. One event, only facts.' },
      { t: '“At 3, I called about a MAP of 58. You hung up.”', ok: true, re: '“…I did. It was a bad night.”', why: 'Time, place, facts. Nothing to argue about.' },
      { t: '“Everybody on this unit has a problem with you, not just me.”', re: '“Who is everybody?”', why: 'Speak for yourself.' }] },
    { step: 'Express', says: '“It was a bad night.”', opts: [
      { t: '“You made me look stupid, and you know it. You enjoyed it.”', re: '“I never said you were stupid.”', why: 'You can’t know what he meant. Say what you felt.' },
      { t: '“It’s fine. Forget that I brought it up.”', re: '“Okay, great. Bye.”', why: 'It will happen again.' },
      { t: '“I was worried. Next time I might call too late.”', ok: true, re: '“I don’t want that.”', why: '“I” words, and why it matters for patients.' }] },
    { step: 'Suggest', says: '“So what do you want me to do?”', opts: [
      { t: '“Could we agree on when I call, and you hear me out?”', ok: true, re: '“Give me the MAP first, and I’ll listen.”', why: 'One clear request that both can do.' },
      { t: '“You should take a class about how to talk with people.”', re: '“Excuse me?”', why: 'An insult dressed as advice.' },
      { t: '“Just try to be a nicer person from now on.”', re: '“What does that even mean?”', why: 'Too vague to do.' }] },
    { step: 'Result', says: '“I’ll listen.”', opts: [
      { t: '“Good. If you don’t, I will go straight to your boss about it.”', re: '“Is that a threat?”', why: 'He just agreed. Keep the door open.' },
      { t: '“Then you get short calls, and patients get help sooner.”', ok: true, re: '“Deal. And… sorry about last night.”', why: 'End with what gets better. If it goes on, use the chain of command.' },
      { t: '“We will see. I don’t really believe that.”', re: '“Then why are we talking?”', why: 'It throws away what you won.' }] }
  ], done: '<b>DESC: Describe, Express, Suggest, Consequences.</b> In private, soon, calm. Patient safe first.' };
  D.rude = { cols: 2, items: [
    { label: 'Incivility', icon: 'face', sev: 'moderate', rows: [['eye', 'Looks like', 'eye-rolling, sarcasm, leaving you out. <b>Low level, may not be planned.</b>'], ['tmtalk', 'Say', '“I see you rolled your eyes. Is there something I should know?”', 'do']] },
    { label: 'Bullying', icon: 'warn', sev: 'critical', rows: [['warn', 'Looks like', '<b>again and again, meant to hurt,</b> by someone with more power.'], ['tmpaper', 'Do', 'write down dates, words, witnesses. Tell your manager, or the next level if it is the manager. Get support.', 'do']] },
    { label: 'I saw it', icon: 'eye', sev: 'info', rows: [['hand', 'Do', 'stand next to them. “Let’s take this somewhere quiet.” Check on them later.', 'do'], ['tmtalk', 'Try', 'a unit <b>code word</b> that means “this is not okay”. Practice it.']] },
    { label: 'Threat or violence', icon: 'cfshield', sev: 'critical', rows: [['phone', 'Now', '<b>get away, call security.</b> Then report. <a href="../behavioral/aggression-violence.html">Aggression</a>', 'do']] }
  ], note: 'ANA changed course on rudeness and bullying: it asked for “zero tolerance” in 2015. Since September 2026 it asks for fair, step-by-step answers that still hold people to account. Threats and violence are different: security, now.' };
  D.hwe = { cols: 2, items: [
    { label: 'Skilled communication', rows: [['tmtalk', 'Means', 'talking well is a clinical skill. Train it like an IV start.']] },
    { label: 'True collaboration', rows: [['tmpeople', 'Means', 'every voice counts in the plan, every day, not only on rounds.']] },
    { label: 'Effective decision making', rows: [['target', 'Means', 'nurses help decide about care and unit rules.']] },
    { label: 'Appropriate staffing', rows: [['user', 'Means', 'the nurse’s skills fit what the patient needs. More than a number.']] },
    { label: 'Meaningful recognition', rows: [['tmstar', 'Means', 'say what the person did and why it helped: “You caught that dose.”']] },
    { label: 'Authentic leadership', rows: [['tmflag', 'Means', 'leaders live it first, and bring others along.']] }
  ], note: 'AACN’s six Healthy Work Environment standards. Names: AACN. Meaning: our words.' };

  /* ---------- delegation ---------- */
  D.dTabs = { tabs: [{ label: 'Sort it', icon: 'list', show: ['hadecide@sort'] }, { label: 'Five rights', icon: 'hand', show: ['icpick@five'] }] };
  D.sort = { title: 'Who can do it? Stable patients, unless it says so.', cols: 3, opts: [{ id: 'rn', label: 'RN only', icon: 'steth' }, { id: 'lpn', label: 'LPN can', icon: 'tmpill' }, { id: 'uap', label: 'Aide can', icon: 'hand' }], items: [
    { cue: 'First full assessment of a <b>new admission</b>', ans: 'rn', why: 'The first assessment needs RN judgment.' },
    { cue: 'Empty the urine bag and <b>write down the amount</b>', ans: 'uap', why: 'A routine task. You decide what the number means.' },
    { cue: '<b>First lesson</b> about insulin', ans: 'rn', why: 'Teaching starts with the RN. In many states an LPN may repeat what you taught.' },
    { cue: 'A <b>scheduled oral tablet</b>', ans: 'lpn', why: 'Usually fine for an LPN, not for an aide. Many states have trained medication aides, mostly in nursing homes. Check your state and hospital.' },
    { cue: '<b>Did the pain drug work?</b> Change the plan or not?', ans: 'rn', why: 'An aide can bring you a pain number. Judging the result is yours.' },
    { cue: 'Vital signs every 4 hours, <b>reported to you</b>', ans: 'uap', why: 'Say which numbers you want to hear at once.' },
    { cue: 'Simple dry dressing on a <b>healing wound</b>', ans: 'lpn', why: 'Skilled, routine, expected result. Your policy decides.' },
    { cue: '<b>Titrate norepinephrine.</b> Patient unstable', ans: 'rn', why: 'Every minute needs judgment.' },
    { cue: 'The aide reports: <b>BP 82/40.</b> Who checks now?', ans: 'rn', why: 'Go yourself. A change is no longer a routine task.' }
  ], done: '<b>Keep: assess, teach, evaluate, judge.</b> You stay accountable for the choice.', note: 'Our example. LPN rules differ most for IV drugs and blood: check your state and hospital policy.' };
  D.five = { cols: 3, items: [
    { label: 'Task', icon: 'list', rows: [['check', 'Ask', 'routine, same steps, no judgment? In the job description?', 'do']] },
    { label: 'Situation', icon: 'gauge', rows: [['check', 'Ask', 'is the patient <b>stable?</b> Is there enough help?', 'do'], ['tmban', 'No', 'feeding a patient who may choke: not the aide.', 'nv']] },
    { label: 'Person', icon: 'user', rows: [['check', 'Ask', '“Have you done this before? Show me once.” They may say no.', 'do']] },
    { label: 'Directions', icon: 'tmtalk', rows: [['tmtalk', 'Say', '“BP in bed 4 at 10:00. <b>Tell me at once</b> if the top number is under 100.”', 'do'], ['check', 'Then', 'hear it back.']] },
    { label: 'Follow-up', icon: 'eye', rows: [['eye', 'Do', 'look at the result, thank them, step in if needed.', 'do']] },
    { label: 'Your name', icon: 'tmpaper', sev: 'severe', rows: [['warn', 'Know', '<b>you can hand off the task, not the judgment.</b> The helper answers for doing it right.']] }
  ], note: 'The five rights of delegation, plus one reminder.' };

  /* ---------- family, transfer ---------- */
  D.fTabs = { tabs: [{ label: 'Patient and family', icon: 'tmpeople', show: ['icpick@fam'] }, { label: 'Transfer, EMTALA', icon: 'tmamb', show: ['icpick@move'] }] };
  D.fam = { cols: 2, items: [
    { label: 'Ask him first', icon: 'user', rows: [['user', 'Who', '“Who should hear news about you?” His answer goes in the chart.', 'do']] },
    { label: 'On rounds', icon: 'tmpeople', rows: [['tmtalk', 'Say', '“You know him best. What did we miss?” Plain words, one question time.', 'do']] },
    { label: 'Give a job', icon: 'hand', rows: [['hand', 'Offer', 'lotion, photos, reading, range of motion after you show them. <b>Offer, don’t push.</b>', 'do']] },
    { label: 'They worry', icon: 'warn', sev: 'severe', rows: [['warn', 'Hear', '“He isn’t himself.” <b>Go and look.</b> In many hospitals family can call rapid response too.', 'do']] }
  ] };
  D.move = { cols: 2, items: [
    { label: 'Before he leaves', icon: 'check', rows: [['heart', 'Treat', 'make him as safe as this hospital can.'], ['check', 'Yes from them', 'the other hospital <b>has room and has accepted.</b>', 'do'], ['tmpaper', 'Papers', 'records and images. Not stable? The provider signs that benefit beats risk, or he asks in writing.']] },
    { label: 'On the road', icon: 'tmamb', rows: [['tmamb', 'Crew', 'people and equipment that fit his drips, airway, monitor.'], ['phone', 'You', 'nurse-to-nurse report. <a href="' + SBAR + '#handoff">Handoff</a>. <b>Worse at the door? Stop and call.</b>', 'do']] },
    { label: 'What is EMTALA?', icon: 'cfshield', sev: 'severe', rows: [['cfshield', 'US law', 'anyone who comes to the ER for emergency care gets <b>a screening and stabilizing care,</b> money or not.'], ['tmban', 'Never', 'delay it to ask about insurance.', 'nv']] },
    { label: 'And in the ICU?', icon: 'bed', sev: 'info', rows: [['info', 'Know', 'EMTALA mostly ends once he is truly admitted. Other rules still apply, and <b>the same safe steps</b> are good care.'], ['info', 'Special centers', 'a burn or trauma center with room can’t refuse a fitting transfer <b>from the ER.</b> For a patient already admitted, EMTALA does not make them say yes. Call early, and have a plan B.']] }
  ], note: 'Questions about the law go to your supervisor or compliance office.' };

  /* ---------- case ---------- */
  D.case = {
    title: 'Mr. D, 68, day 9 with pneumonia',
    intro: 'Tube out yesterday. 3 L of oxygen by cannula. You have him, one more patient, and an aide, Sam.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }],
    ranges: { rr: { lo: 12, hi: 22, critLo: 8, critHi: 28 }, spo2: { lo: 92, critLo: 90 } },
    start: { hr: 92, sbp: 128, dbp: 70, spo2: 94, rr: 20 },
    steps: [
      { label: 'Rounds', cue: '<b>09:00.</b> The team says “start a regular diet” and turns to leave. The swallow check never happened yesterday. His voice sounds wet this morning.', options: [
        { text: 'Go along with the diet and watch him closely while he eats lunch', why: 'If food goes to his lungs, you will see it too late.' },
        { text: '“His voice is wet. NPO until speech sees him?”', ok: true, why: 'One fact, one request, before they walk away. They agree. SLP comes at 13:00.' },
        { text: 'Tell the next shift in report that you were not sure', why: 'You have the facts now. Rounds is the place.' }] },
      { label: 'Aide', cue: '<b>12:00.</b> Sam: “His lunch tray came up anyway. I have time, shall I feed him?”', options: [
        { text: '“Yes, but only give him the soft things, and go slowly.”', why: 'NPO means nothing by mouth. Risky feeding is not an aide’s task.' },
        { text: '“Ask his daughter if she would like to feed him instead.”', why: 'Nobody feeds him before the check.' },
        { text: '“No food yet. Could you help with his mouth care?”', ok: true, why: 'Clear no, clear reason, a safe task. The tray goes, a sign goes up.' }] },
      { label: 'Two plans', cue: '<b>14:00.</b> PT wants him in the chair now. RT wants to give a treatment now. Both look at you.', options: [
        { text: '“Two-minute huddle: treatment first, chair after?”', ok: true, why: 'Easier breathing first, then the chair. Everyone gets what they need, and so does he.' },
        { text: '“You two decide who goes first. I have another patient.”', why: 'You know him best today. Lead it.' },
        { text: '“Let’s skip PT today, it’s too busy.”', why: 'Another day in bed costs strength.' }] },
      { label: 'Change', cue: '<b>17:00.</b> SpO₂ is 87% on 6 L. He can’t finish a sentence. Provider on the phone: “He’s fine. Stop worrying.”', vitals: { hr: 118, sbp: 104, dbp: 58, spo2: 87, rr: 32 }, options: [
        { text: 'Chart “provider aware” and check on him again in an hour', why: 'A note does not help him breathe.' },
        { text: '“This is a safety issue.” Call rapid response now', ok: true, why: 'RR 32, SpO₂ 87% on more oxygen: he can’t wait for an argument. You stay, sit him up and <b>raise the oxygen now.</b> RT and the team are on the way.' },
        { text: 'Ask a coworker if she would be worried too', why: 'You already have enough to call.' }], after: { hr: 100, sbp: 118, dbp: 64, spo2: 94, rr: 24 } },
      { label: 'After', cue: '<b>18:30.</b> High-flow oxygen helps. The provider is at the bedside. You feel angry. His daughter stands in the hall, crying.', options: [
        { text: 'Tell the daughter that the doctor did not listen to you', why: 'She needs facts and calm, not blame. A real error is told to her honestly, by the team, per policy.' },
        { text: 'Go home on time and hope that tomorrow is a better day', why: 'The same call could go wrong again.' },
        { text: 'Update her together now, talk to him alone later', ok: true, why: 'She hears one story from one team. Then DESC: “At 5, I told you his SpO₂ was 87…” And an event report, per policy.' }] }
    ],
    summary: '<b>Take-home:</b> speak before they leave, keep the judgment, huddle when plans clash, call when he can’t wait, and clear the air later, in private.'
  };

  /* ---------- exam, quiz ---------- */
  D.tmsyn = { on: 'Collaboration', text: '<b>AACN Synergy Model:</b> the patient’s needs decide which nurse skills he needs. When the two fit, he does better.', list: ['Clinical judgment', 'Advocacy', 'Caring practices', 'Clinical inquiry', 'Collaboration', 'Facilitation of learning', 'Response to diversity', 'Systems thinking'], note: 'Model: AACN. AACN says you don’t need to memorize all of it for the exam.' };
  var TP = { co: 'Collaboration', fam: 'Provide patient and family-centered care', em: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'II. Professional Caring & Ethical Practice (20%)', icon: 'hand', items: ['D. ' + TP.co] }, { label: 'Nursing actions that fit here', icon: 'check', items: [TP.fam, TP.em] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Right person', plan: [TP.co], q: 'Mr. A’s breathing tube came out 4 hours ago after 9 days. He coughs with each sip of water. SpO₂ is 95%. What should the nurse do FIRST?',
      options: ['Thicken his water and watch him drink it', 'Keep him NPO and ask for a swallow check', 'Ask the dietitian to order a much softer diet', 'Have his wife give him small spoonfuls'], answer: 1, why: 'Coughing with sips may mean liquid is going to his lungs. Stop, then ask the speech-language pathologist. Thickening or a new diet before the check is a guess.' },
    { tag: 'Delegation', plan: [TP.co], q: 'The nurse has help from an experienced aide (UAP). Which task is BEST to delegate?',
      options: ['Check that Ms. B understood her insulin lesson', 'Decide whether a new rash could be an allergy', 'Feed a patient who coughs when he swallows', 'Measure urine from a patient who is stable'], answer: 3, why: 'It is routine and needs no judgment. Evaluating teaching and assessing a rash stay with the RN. Feeding someone who may choke is not safe to delegate.' },
    { tag: 'A new number', plan: [TP.co, TP.em], q: 'An aide reports that Ms. B’s BP is 84/50 (MAP 61). It was 118/70 an hour ago. What should the nurse do FIRST?',
      options: ['Go to the bedside and assess her', 'Ask the aide to repeat it in 15 minutes', 'Ask the LPN to go and assess her', 'Finish charting, then call the provider'], answer: 0, why: 'A big drop needs an RN’s eyes now: how is she, is the number real, is she bleeding? Then call with facts. Assessment of a change can’t be handed off.' },
    { tag: 'Speak up', plan: [TP.co, TP.em], q: 'During a central line placement, the resident’s sterile glove touches the bed rail. He reaches for the line. What is the nurse’s BEST action?',
      options: ['Tell the charge nurse when he is finished', 'Give him some time to notice it himself', 'Say, “Stop. Your glove touched the rail.”', 'Write an event report at the end of the shift'], answer: 2, why: 'A risk right now calls for a clear, direct “stop”. The other choices let germs reach the line. A report may follow, but it protects nobody at this moment.' },
    { tag: 'Closed loop', plan: [TP.co, TP.em], q: 'In a code, the leader looks at you: “Epinephrine, 1 mg, IV, now.” What should you do FIRST?',
      options: ['Give it at once and chart it afterwards', 'Ask the pharmacist to check the dose', 'Say drug, dose and route back to him', 'Nod to him and open the drug drawer'], answer: 2, why: 'A one-second repeat-back catches a wrong drug or dose. He says “yes”, you give it and call out “given”. A nod does not show what you heard.' },
    { tag: 'Rude remark', plan: [TP.co], q: 'At the bedside, a surgeon says loudly, “Did you even go to nursing school?” Mr. C is stable. His family looks shocked. What is the nurse’s BEST response?',
      options: ['Ask to talk in private and name the facts', 'Answer in the same tone, so that he stops', 'Say nothing, since he is a senior surgeon', 'Tell the family that he is always this way'], answer: 0, why: 'Move it away from the patient, then use DESC: what happened, how it affects care, what you ask for. Silence lets it go on. If it continues, use the chain of command.' },
    { tag: 'Transfer', plan: [TP.co], type: 'sata', q: 'Mrs. E must go to a hospital with a burn center. What should be in place before she leaves?',
      options: ['The burn center has accepted her', 'Her insurance has approved the move', 'Records and images go with her', 'Her family has found a hotel nearby', 'A crew that can manage her airway'], answer: [0, 2, 4], why: 'Acceptance, records and a skilled crew keep her safe. In an emergency, care does not wait for insurance. Help the family, but do not hold the transfer for a hotel.' },
    { tag: 'Rounds', plan: [TP.co, TP.fam], q: 'Mr. F’s central line is on day 8. All of his drugs are oral now. Rounds are ending and nobody has mentioned the line. What should the nurse do?',
      options: ['Change the dressing and note the date', 'Wait until the provider brings it up', 'Remove the line, since it is not needed', 'Ask now if the line can come out today'], answer: 3, why: 'You see the line every hour, so you ask. Each extra day adds infection risk. Removal needs an order or a protocol, so taking it out alone is not right either.' }
  ];
  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN Synergy Model for Patient Care. aacn.org.',
      'American Association of Critical-Care Nurses. Healthy Work Environments. aacn.org; AACN Standards for Establishing and Sustaining Healthy Work Environments: A Journey to Excellence. 2nd ed. 2016.',
      'National Council of State Boards of Nursing, American Nurses Association. National Guidelines for Nursing Delegation. 2019. nursingworld.org.',
      'Five Rights of Nursing Delegation. StatPearls. NCBI Bookshelf NBK519519.',
      'National Council of State Boards of Nursing. Practical Nurse Scope of Practice White Paper. 2005. ncsbn.org.',
      'Agency for Healthcare Research and Quality. TeamSTEPPS curriculum: Mutual Support; CUSP toolkit: Implement Teamwork and Communication. ahrq.gov.',
      'Conflict Management in Healthcare. StatPearls. NCBI Bookshelf NBK470432.',
      'American Nurses Association. Fostering Civility and Respect in Nursing: Empowering Nurses to Prevent Incivility and Bullying. Position statement, in effect September 10, 2026. nursingworld.org.',
      'American Nurses Association. Incivility, Bullying, and Workplace Violence. Position statement. 2015.',
      'Griffin M. Teaching cognitive rehearsal as a shield for lateral violence: an intervention for newly licensed nurses. J Contin Educ Nurs. 2004.',
      'Pronovost P, et al. Improving communication in the ICU using daily goals. J Crit Care. 2003. PMID 12800116.',
      'Checklist During Multidisciplinary Visits for Reduction of Mortality in Intensive Care Units. ClinicalTrials.gov NCT01785966.',
      'Leape LL, et al. Pharmacist participation on physician rounds and adverse drug events in the intensive care unit. JAMA. 1999;282(3):267-270. PMID 10422996.',
      'EMTALA. StatPearls. NCBI Bookshelf NBK539798; 42 CFR 489.24. Special responsibilities of Medicare hospitals in emergency cases. ecfr.gov.',
      'Centers for Medicare & Medicaid Services. Survey and Certification letter 09-26 (EMTALA changes from the FY 2009 IPPS final rule, 73 FR 48434). 2009. cms.gov.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the two AACN web pages were read. Everything else comes from search extracts and abstracts, including the 2026 ANA statement and the transfer law. The pharmacist study and the daily goals study each looked at one hospital. Who does what on the team, the examples for each conflict style and the sample words are common teaching without a source opened. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only, not legal advice. Patients and staff are fictional. Nurse practice acts differ by state: follow your state’s rules, provider orders and hospital policy.'
  };
  window.SHOCK_DATA = D;
})();
