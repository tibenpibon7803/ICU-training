/*
 * Facilitation of Learning — QUICK-format lesson (Professional, test plan II.E). Page data for ShockUI (exam, quiz) + IcpUI icpick (assets/skills/icp.js)
 * + HaiUI hatabs, hadecide (assets/multi/hai.js) + ComfortUI cftalk (assets/multi/comfort.js) + ThinkUI thready, thduel (assets/prof/think.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  SYNERGY   [F] AACN Synergy Model web page: patient needs drive the nurse competencies; preceptors use performance outcomes to judge an orientee.
 *  READY     [T] the six barriers and their fixes. Interpreter: trained, not family, 45 CFR 92.201 [L] palliative-data.js.
 *  TEACH-BACK [S] small pieces, check each one, explain again another way, check again ("chunk and check"): AHRQ toolkit, tool 5. [S] helped in most of 20 studies, moderate quality: Talevski 2020 abstract.
 *            [S] "What questions do you have?": AHRQ toolkit, tool 14.
 *  GRADE     [S] AMA 6th grade; NIH reported as 6th or 8th; Joint Commission reported as 5th or 6th: reviews differ. Page: 5th to 6th grade.
 *  WEIGHT    [L] call for a gain of 2-3 lb in a day or 5 lb in a week, morning, after the bathroom, before breakfast: hf-data.js. This page uses 3 and 5 only, to keep it simple. Programs differ.
 *  ADULTS    [S] need to know why, use experience, ready to use it now, real problems: nursing school preceptor pages on Knowles.
 *  LOW LITERACY signs ("I forgot my glasses") [T].
 *  DISCHARGE [S] plan built on the patient's goals, checked again as he changes: 42 CFR 482.43 extracts.
 *  PRECEPTOR [T] step in for safety, otherwise coach; tell, show, do, review; private feedback the same day. Decimal slip in the quiz: 0.5 and 5 = ten times.
 * PATIENTS (fictional): Mr. T, 64, new heart failure (ready game and teach-back). Quiz: Ms. R, Mr. S, Mrs. V, Mr. K, and a new nurse.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#professional', PICS = '../behavioral/pics.html', SBAR = '../skills/sbar-handoff.html';
  D.backnav = {
    back: { label: 'Professional', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Professional', href: LIST }, { label: 'E. Facilitation of Learning' }],
    end: 'Done with teaching?',
    next: { pre: 'Next', label: 'Response to diversity', href: 'response-to-diversity.html' },
    endLinks: [{ label: 'Skill: SBAR and handoff', href: SBAR, icon: 'thtalk' }]
  };
  D.page = {
    title: 'Facilitation of Learning',
    lead: 'One small piece. Then he says it back.',
    eyebrow: 'CCRN test plan · Professional E',
    format: { type: 'quick', min: 10 },
    hero: ['#16324f', '#1f6f64', '#ffc078'],
    chips: ['Patients', 'Families', 'New nurses'],
    sections: [
      { id: 'ready', nav: 'Ready?', title: 'Key picture: is he ready to learn?', components: ['hatabs@rTabs', 'thready', 'icpick@adult'] },
      { id: 'back', nav: 'Teach-back', title: 'Practice teach-back', components: ['cftalk'] },
      { id: 'plain', nav: 'Plain words', title: 'Say it in plain words', components: ['hatabs@pTabs', 'thduel', 'icpick@small'] },
      { id: 'home', nav: 'Family + home', title: 'From day 1 to home', components: ['icpick@home'] },
      { id: 'nurses', nav: 'New nurses', title: 'Teach a nurse or student', components: ['hatabs@nTabs', 'hadecide', 'icpick@prec'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.rTabs = { tabs: [{ label: 'Fix what blocks', icon: 'search', show: ['thready'] }, { label: 'How adults learn', icon: 'thbulb', show: ['icpick@adult'] }] };
  D.thready = {
    who: 'Mr. T, 64, has new heart failure. You want to teach him daily weights. <b>What is in the way?</b>',
    start: 'Tap a problem. Pick the better fix.',
    items: [
      { id: 'pain', label: 'Pain 7 of 10', icon: 'cfnerve', cue: 'He grimaces and holds his hip.', opts: [{ t: 'Assess and treat it, teach later', ok: true, why: 'Pain takes all his attention.' }, { t: 'Teach fast, then treat it', why: 'He will remember the pain, not the words.' }] },
      { id: 'sleep', label: 'Sleepy', icon: 'thmoon', cue: 'He had lorazepam. His eyes keep closing.', opts: [{ t: 'Wait until he is wide awake', ok: true, why: 'Too sleepy to learn. Sleepier than expected? Assess him.' }, { t: 'Leave a booklet on his bed', why: 'Paper alone is not teaching.' }] },
      { id: 'fear', label: 'Afraid', icon: 'face', cue: '“My father died of this.”', opts: [{ t: 'Sit down. “Tell me what scares you.”', ok: true, why: 'Fear first, facts second.' }, { t: '“Don’t worry. Here is the plan.”', why: 'He stops talking, but he is still afraid.' }] },
      { id: 'ear', label: 'Hard of hearing', icon: 'thear', cue: 'He says “yes” to everything. His hearing aid is in the drawer.', opts: [{ t: 'Hearing aid in, TV off, face him', ok: true, why: 'Low voice, clear lips, write key words.' }, { t: 'Shout close to his ear', why: 'Shouting twists the sound, and everybody hears it.' }] },
      { id: 'lang', label: 'Speaks Polish', icon: 'thtalk', cue: 'He speaks some English. His grandson offers to help.', opts: [{ t: 'Trained interpreter, Polish handout', ok: true, why: 'Family may skip or soften things. The grandson can still sit with him.' }, { t: 'Let the grandson translate', why: 'Not safe for medical teaching, and hard on him.' }] },
      { id: 'tired', label: 'No sleep', icon: 'bed', cue: 'Three blood draws last night. He is worn out.', opts: [{ t: 'Let him rest, then 5 minutes', ok: true, why: 'Short, after rest. Ask him which time is good.' }, { t: 'Do it all now, in one hour', why: 'A tired brain keeps very little.' }] }
    ],
    done: '<b>Now he can learn.</b> Start with <i>his</i> question. Safety can’t wait: always show the call light.'
  };
  D.adult = { cols: 3, items: [
    { label: 'Why?', icon: 'thbulb', rows: [['thbulb', 'Rule', 'adults want the <b>reason first.</b>'], ['thtalk', 'Say', '“This keeps you out of the hospital.”', 'do']] },
    { label: 'My life', icon: 'user', rows: [['user', 'Rule', 'start from <b>what he knows and does.</b>'], ['thtalk', 'Say', '“Who cooks at home? Walk me through a normal day.”', 'do']] },
    { label: 'Now', icon: 'clock', rows: [['clock', 'Rule', 'he learns what he <b>needs today.</b>'], ['check', 'Do', 'inhaler now. Travel tips later.', 'do']] },
    { label: 'My choice', icon: 'star', rows: [['star', 'Rule', 'he decides. Offer real choices.'], ['thtalk', 'Say', '“Would morning or evening work better?”', 'do']] },
    { label: 'Hands on', icon: 'hand', rows: [['hand', 'Rule', '<b>doing beats hearing.</b>'], ['check', 'Do', 'he holds the syringe, she empties the drain.', 'do']] },
    { label: 'Respect', icon: 'heart', rows: [['heart', 'Rule', 'no shame, no baby talk.'], ['thban', 'Avoid', '“You should know this by now.”', 'nv']] }
  ] };

  D.cftalk = { who: 'Mr. T is rested. His interpreter is on the screen.', turns: [
    { step: 'Ask', says: '“OK. What do I have to do?”', opts: [
      { t: '“What do you know about your weight and your heart?”', ok: true, re: '“I should eat less?”', why: 'Find out what he thinks first.' },
      { t: '“Let me tell you about sodium, fluids, pills and weight.”', re: 'He looks at the clock.', why: 'Four topics at once. Too much.' },
      { t: '“Read this booklet. I will be back in an hour.”', re: '“…OK.”', why: 'You can’t see if he can read it.' }] },
    { step: 'Chunk', says: '“I should eat less?”', opts: [
      { t: '“Your ejection fraction is low, so you retain volume.”', re: '“My what?”', why: 'True, but not his words.' },
      { t: '“Your heart is weak, so water stays in. The scale sees it first.”', ok: true, re: '“Ah. Water, not fat.”', why: 'One idea. Short words.' },
      { t: '“No. It is not about food. Listen carefully, please.”', re: 'He goes quiet.', why: 'It sounds like a scolding.' }] },
    { step: 'Check', says: '“Water, not fat. Every morning on the scale.”', opts: [
      { t: '“Do you understand? Any questions?”', re: '“Yes, yes. No questions.”', why: 'Almost everybody says yes.' },
      { t: '“Great. Please sign here that I taught you.”', re: 'He signs.', why: 'A signature proves nothing.' },
      { t: '“I want to be sure I was clear. When will you call us?”', ok: true, re: '“When I gain 10 pounds?”', why: 'You test <b>your teaching,</b> not him. And you just found a gap.' }] },
    { step: 'Again', says: '“When I gain 10 pounds?”', opts: [
      { t: '“No, I just told you. 3 in a day or 5 in a week.”', re: '“Sorry.”', why: 'Same words, more shame.' },
      { t: '“Let me show you. Circle it here: 3 pounds in a day, 5 in a week.”', ok: true, re: 'He draws two circles on the calendar.', why: 'Say it <b>another way.</b> A picture, his own hand. (Use your program’s numbers.)' },
      { t: '“Close enough. The clinic will go over it again.”', re: '“Good.”', why: 'Ten pounds is late. He could be back in the ICU.' }] },
    { step: 'Test', says: 'He holds the calendar.', opts: [
      { t: '“You are up 4 pounds since yesterday. What do you do?”', ok: true, re: '“I call the clinic. That day.”', why: 'Check again until he has it right.' },
      { t: '“Perfect, now you know it. Let’s talk about salt.”', re: '“Salt too?”', why: 'You don’t know yet. Check before the next topic.' },
      { t: '“Your wife will remember it for you, right?”', re: '“She works nights.”', why: 'Teach her too, but not in place of him.' }] },
    { step: 'Close', says: '“I call the clinic. That day.”', opts: [
      { t: '“Yes. What questions do you have?”', ok: true, re: '“What if I have no scale?”', why: '“<b>What</b> questions” opens the door. Now ask the case manager about a scale. Then chart his words.' },
      { t: '“Yes. You don’t have any questions, do you?”', re: '“No.”', why: 'It asks for a no.' },
      { t: '“Yes. Then we are done with your teaching.”', re: 'He nods.', why: 'Teaching goes on every shift.' }] }
  ], done: '<b>Ask. One chunk. Check. Say it another way. Test it. What questions?</b>' };

  D.pTabs = { tabs: [{ label: 'Swap the word', icon: 'refresh', show: ['thduel'] }, { label: 'Make it easy', icon: 'thpaper', show: ['icpick@small'] }] };
  D.thduel = { title: 'Which words would he get?', items: [
    { cue: '<b>“You are NPO.”</b>', a: '“Nothing to eat or drink, not even water.”', b: '“Nothing by mouth. You are on bowel rest.”', ans: 'a', why: 'Say what he may do and not do.' },
    { cue: '<b>“Your culture is negative.”</b>', a: '“Your results came back negative. That’s good.”', b: '“The test did not find germs in your blood.”', ans: 'b', why: '“Negative” sounds like bad news.' },
    { cue: '<b>“Take it BID with meals.”</b>', a: '“Two times daily, with food.”', b: '“One pill with breakfast, one with supper.”', ans: 'b', why: 'Tie it to his day. “Two times” could be both at noon.' },
    { cue: '<b>“We will ambulate you.”</b>', a: '“We will help you walk to the door.”', b: '“We will mobilize you soon.”', ans: 'a', why: 'A place he can see beats a hospital word.' },
    { cue: '<b>“You have edema.”</b>', a: '“You have fluid retention in your extremities.”', b: '“Your legs are swollen with water.”', ans: 'b', why: 'Short words. Point to the legs.' }
  ], done: '<b>Short words. Name the action, the place and the time.</b>' };
  D.small = { cols: 3, items: [
    { label: 'Chunk + check', icon: 'list', rows: [['list', 'Do', '<b>1 to 3 points,</b> then teach-back, then the next.', 'do'], ['clock', 'When', 'a few minutes, many times. Not one long talk.']] },
    { label: 'Reading level', icon: 'book', rows: [['book', 'Aim', '<b>5th to 6th grade.</b> Experts differ a little.'], ['info', 'For', 'everyone. Smart people under stress need it too.']] },
    { label: 'Show it', icon: 'eye', rows: [['eye', 'Do', 'picture, model, the real device. Then <b>he shows you.</b>', 'do']] },
    { label: 'Hidden signs', icon: 'search', rows: [['search', 'Listen', '“I forgot my glasses.” “My wife reads that.” He never opens the booklet.'], ['heart', 'Do', 'don’t test or shame. Go over it out loud.', 'do']] },
    { label: 'Good handout', icon: 'thpaper', rows: [['check', 'Has', 'big letters, white space, one topic, <b>what to do</b> and who to call.'], ['thtalk', 'Do', 'mark the key line together.', 'do']] },
    { label: 'Can’t talk', icon: 'lungs', rows: [['thpen', 'Do', 'on a ventilator? Yes/no signs, picture board, write, tablet.', 'do'], ['heart', 'Still', 'explain every step before you touch him.']] }
  ] };

  D.home = { cols: 3, items: [
    { label: 'Day 1', icon: 'thflag', rows: [['thflag', 'Rule', '<b>going home starts at admission.</b>'], ['thtalk', 'Ask', 'who helps at home? Stairs? Who drives? What does he want to get back to?', 'do']] },
    { label: 'Family', icon: 'thpeople', rows: [['thpeople', 'Find', 'who will do the care, and <b>what the patient lets us share.</b>'], ['hand', 'Let them', 'help now: mouth care, exercises, feeding if safe.', 'do'], ['clock', 'Tip', 'stressed people forget. Say it again, write it down.']] },
    { label: 'To the floor', icon: 'thexit', rows: [['thexit', 'Tell', 'less watching means <b>he is better,</b> not forgotten.'], ['thtalk', 'Say', '“Fewer checks, new nurses. Here is what stays the same.”', 'do']] },
    { label: 'Going home', icon: 'home', rows: [['home', 'Teach', 'medicines, warning signs, who to call, next visit. <b>Teach-back for each.</b>', 'do'], ['hand', 'Skills', 'he or family does it here, more than once, while you watch.']] },
    { label: 'After ICU', icon: 'brain', rows: [['brain', 'Warn', 'weak, foggy, bad dreams can last. It has a name and there is help. <a href="' + PICS + '">PICS lesson</a>']] },
    { label: 'Chart it', icon: 'thpen', rows: [['thpen', 'Write', 'what, to whom, how, what was in the way, <b>his own words,</b> what is next.', 'do'], ['thban', 'Not', '“Teaching done.”', 'nv']] }
  ] };

  D.nTabs = { tabs: [{ label: 'Step in or coach?', icon: 'thcap', show: ['hadecide'] }, { label: 'Good preceptor', icon: 'star', show: ['icpick@prec'] }] };
  D.hadecide = { title: 'You are the preceptor', opts: [{ id: 's', label: 'Step in now', icon: 'hand' }, { id: 'c', label: 'Coach', icon: 'thtalk' }], items: [
    { cue: 'The new nurse sets norepinephrine at ten times the ordered rate. A finger is on Start.', ans: 's', why: '“Let’s pause.” Stop it, then look at the pump together.' },
    { cue: 'The new nurse does a sterile dressing correctly, but slowly.', ans: 'c', why: 'Slow and right is fine. Hands off, praise it, speed comes later.' },
    { cue: 'A student is about to touch the sterile field with a bare hand.', ans: 's', why: 'A quiet “Stop there a moment.” The patient comes first.' },
    { cue: 'The patient is stable. The new nurse looks at the blood gas and asks, “What is it?”', ans: 'c', why: '“What do you see first?” Thinking out loud builds judgment.' },
    { cue: 'Shift report was good, but one small item came in the wrong order.', ans: 'c', why: 'Tell it later, in private. Start with what went well.' }
  ], done: '<b>Harm coming? Step in, calmly. No harm? Ask, wait, let them try.</b>' };
  D.prec = { cols: 2, items: [
    { label: 'Start', icon: 'thflag', rows: [['thtalk', 'Ask', '“What have you done before? What worries you?”', 'do'], ['target', 'Set', 'one or two goals for today.']] },
    { label: 'Teach', icon: 'thcap', rows: [['hand', 'Steps', '<b>tell, show, do together, watch.</b> Say your thinking out loud.', 'do']] },
    { label: 'Feedback', icon: 'thtalk', rows: [['clock', 'When', 'same day, in private.'], ['check', 'Say', 'what you saw, why it matters, what to try next.', 'do'], ['thban', 'Never', 'in front of the patient. No eye rolling.', 'nv']] },
    { label: 'Students', icon: 'book', rows: [['thpaper', 'Know', 'what they may do: <b>school and hospital policy.</b>'], ['user', 'You', 'stay responsible for the patient. Tell him who the student is and ask if it is OK.', 'do']] }
  ], note: 'Ready to work alone? Skills seen and signed off, not just days passed.' };

  var TP = 'Facilitation of Learning', FAM = 'Provide patient and family-centered care';
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Professional Caring & Ethical Practice', icon: 'hand', items: ['E. ' + TP] }, { label: 'Nursing actions', icon: 'check', items: [FAM] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. This part of the exam (20%) builds on the AACN Synergy Model: what the patient needs decides which nurse skills matter most. Helping people learn is one of its eight nurse skills.'
  };
  D.quiz = [
    { tag: 'What first?', plan: [TP], q: 'Ms. R had surgery yesterday. The nurse comes to teach her the breathing device. She grimaces and rates her pain 8 of 10. What should the nurse do first?',
      options: ['Show her quickly, since deep breaths matter', 'Teach her husband now and skip her for today', 'Assess and treat the pain, then come back', 'Leave the device and a leaflet at the bedside'], answer: 2, why: 'Pain blocks learning and deep breaths. Treat it, then teach soon after. Her husband can join, but he can’t breathe for her.' },
    { tag: 'Best check', plan: [TP], q: 'The nurse has taught Mr. S how to care for his new drain. What is the best way to know that he learned it?',
      options: ['Ask him to empty the drain while you watch', 'Ask him if everything was clear to him', 'Give him the video link and the booklet', 'Have him sign the teaching record'], answer: 0, why: 'For a skill, he shows you. “Was it clear?” gets a yes from almost everyone. Links and signatures do not show skill.' },
    { tag: 'It went wrong', plan: [TP], q: 'During teach-back, Mrs. V says she will take two warfarin pills if she misses one. What should the nurse do next?',
      options: ['Chart that she can’t learn the medicine plan', 'Repeat the same words, but more slowly', 'Ask the pharmacist to talk to her daughter', 'Explain it another way, then check again'], answer: 3, why: 'A wrong answer means the teaching has to change: a picture, a pill box, new words. Then check again. The daughter can be added, not swapped in.' },
    { tag: 'Smiles and nods', plan: [TP, FAM], q: 'Mr. K speaks little English. He nods at every step while the nurse explains his procedure recovery. What is the best action?',
      options: ['Go on, because his nods show he agrees', 'Bring in a trained interpreter and use teach-back', 'Ask his teenage son to explain it at home', 'Speak louder and use more hand signs'], answer: 1, why: 'Nodding can be politeness. A trained interpreter plus teach-back shows what he understood. A child should not carry medical teaching.' },
    { tag: 'Preceptor', plan: [TP], q: 'A new nurse programs 5 mg/h. The order is 0.5 mg/h. The new nurse reaches for Start. What should the preceptor do?',
      options: ['Say “let’s pause,” then check the pump together', 'Wait and see if the new nurse finds the slip', 'Take over the patient for the rest of the shift', 'Bring it up in the weekly progress meeting'], answer: 0, why: 'Ten times the dose is harm in seconds, so step in now, calmly. Then let the new nurse find and fix it. Waiting is unsafe, and taking over teaches fear.' },
    { tag: 'When to start', plan: [TP, FAM], q: 'A patient with a new trach should go home in about two weeks. His wife will do the suctioning. When should her teaching start?',
      options: ['On the last day, so that she remembers it', 'After the home nurse makes the first visit', 'Now, in small steps that she can practice', 'When she stops being nervous about it'], answer: 2, why: 'A new skill needs many short practices with a nurse beside her. Practice is also what calms the nerves. The last day is too late.' }
  ];
  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN Synergy Model for Patient Care. aacn.org.',
      'Agency for Healthcare Research and Quality. Health Literacy Universal Precautions Toolkit. 3rd ed. Publication No. 23-0075. ahrq.gov.',
      'Talevski J, Wong Shee A, Rasmussen B, Kemp G, Beauchamp A. Teach-back: a systematic review of implementation and impacts. PLoS One. 2020;15(4):e0231350. PMC7156054.',
      '45 CFR 92.201. Meaningful access for individuals with limited English proficiency. ecfr.gov.',
      '42 CFR 482.43. Condition of participation: discharge planning. ecfr.gov.',
      'Virginia Commonwealth University School of Nursing. Adult learning theory. Preceptor resources. nursing.vcu.edu.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the AACN Synergy web page was read. All other sources: search extracts and one abstract. Reviews differ on the reading level (5th, 6th or 8th grade). Common teaching without a source opened: the six barriers, hidden signs, the preceptor steps. Our heart failure lesson says 2 to 3 pounds in a day or 5 in a week. This page uses 3 and 5 to keep it simple. Programs differ. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders, your state’s law and your hospital’s policy.'
  };
  window.SHOCK_DATA = D;
})();
