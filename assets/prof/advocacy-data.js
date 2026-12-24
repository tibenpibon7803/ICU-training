/*
 * Advocacy/Moral Agency — STANDARD-format lesson (Professional Caring and Ethical Practice, test plan II.A). Page data for ShockUI (exam, quiz) + LessonUI (case)
 * + IcpUI icpick, icorder (assets/skills/icp.js) + HaiUI hatabs, hadecide (assets/multi/hai.js) + VoiceUI voshield, vosyn, volevels, vocompass, votalk, vopost (assets/prof/voice.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search extract only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  SYNERGY   [F] AACN page "AACN Synergy Model for Patient Care" and its PDF: 8 patient characteristics, 8 nurse competencies; levels 1, 3, 5; patient 1 = most compromised, 5 = least; nurse 1 = competent, 5 = expert;
 *            patient needs drive the nurse skills; "you are not expected to memorize all components of the model" for the exam. Page wording is ours. The one-to-one pairs in the game are ours: the model has no fixed pairs (said on the page).
 *  COMPASS   [S] seven principles: Open RN and OpenStax extracts. Scenes are ours. [S] ICU bed goes by need and likely benefit, not to the sickest as such: SCCM 2016 triage guideline (Nates), summary.
 *  ETHICS    [S] gather facts, wishes, quality of life, context: "four topics" method, University of Washington extracts. The five steps are a common summary [T].
 *            [S] most hospitals let nurses call ethics, many nurses wrongly think only the attending may call: Clinician.com extract; practice differs by hospital. Page: "in most hospitals", "check your policy".
 *            [S] ethics help early in conflicts: ATS/AACN/ACCP/ESICM/SCCM 2015.
 *  SPEAK UP  [S][L] CUS, two-challenge rule, chain of command: AHRQ TeamSTEPPS (assets/skills/sbar-data.js). [S] undiluted potassium chloride IV can stop the heart: NCC MERP 2018 alert, AHRQ PSNet extracts. Potassium 2.9 mEq/L and 20 mEq belong to the story, not a dosing rule.
 *  CONSENT   [S] provider explains; witness = identity, freely given, seems to understand; questions: provider informed before signing: British Columbia College of Nurses and Midwives page and nursing-text extracts. CMS no longer asks for a "professional" witness (2007): hospital policy decides.
 *            [S] emergency: presumed consent when care is urgent and no decision-maker can be reached: Merck Manual. [S] capacity = clinical, one decision; competence = court: SAEM module, AMBOSS; four abilities [L] adhere-data.js.
 *            [S] surrogate order differs by state: DeMartino 2017 [L] palliative-data.js. [S] minors: mature minor rules in few states; urgent care may go on and a court order is sought: law-review and case-report extracts.
 *  CASE      [S] no intubation and no CPR are two separate questions; patients with such orders often want one and not the other: Jesus 2013, abstract. Vital signs and times belong to the story.
 *  DISTRESS  [F] AACN "Moral Distress in Nursing" page and AACN position statement (updated April 10, 2025): meaning, tell it apart from burnout and compassion fatigue, rate it 1 to 10, get peer or ethics support. [S] 4 A's: AACN; AACN, ONS and other extracts; Rushton 2006 abstract only.
 *  PRIVACY   [S] HHS: family may be told what they need for care if the patient agrees or does not object; best interest if he can't; quiet voices. [S] photos and details can identify even without a name: NCSBN, Kentucky Board of Nursing.
 *  REPORTING [S] impaired coworker: tell a manager or supervisor, board in some states: NCSBN; protect patients first, help for the nurse: ANA ethics column. [S] abuse: suspicion is enough, no proof needed, state decides who and how fast: ACL National Center on Elder Abuse, StatPearls. [S] every state includes nurses as required reporters of suspected child abuse: Policy Polit Nurs Pract 2022 (PMID 35171056), abstract; older adults: nearly every state, NCEA extract.
 *            [S] whistleblowing: write facts, chain of command, compliance office, advice first, protection differs by state: ANA via Washington State Nurses Association and nursing texts. [S] error: early honest talk, trained people lead it: AHRQ CANDOR.
 *            [S] conscience: say it early, never leave a patient without a nurse: ANA position statement, Code of Ethics as quoted there.
 * PATIENTS (fictional): Mr. Ruiz 58, Mrs. Park 64 (conversations), Mr. Alvarez (post), Mr. Owens (ethics steps), Mrs. Adler 72 (case).
 *   Quiz: Ms. Bell 41, Mr. Cho 66, unknown man, Mr. Dunn 70, Nurse Lee, Mr. Evans 61, Mr. Flores 79, coworker, Nurse Gray, Mrs. Kim 83.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#professional', SBAR = '../skills/sbar-handoff.html', ADH = '../behavioral/medical-non-adherence.html', PAL = '../multisystem/palliative-care.html';
  D.backnav = {
    back: { label: 'Professional', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Professional', href: LIST }, { label: 'A. Advocacy/Moral Agency' }],
    end: 'Done with advocacy?',
    next: { pre: 'Next', label: 'Caring practices', href: 'caring-practices.html' },
    endLinks: [{ label: 'Skill: SBAR, handoff, speaking up', href: SBAR, icon: 'votalk' }]
  };
  D.page = {
    title: 'Advocacy/Moral Agency',
    lead: 'You are the person in the room who can say “wait.”',
    eyebrow: 'CCRN test plan · Professional A',
    format: { type: 'standard', min: 25 },
    hero: ['#14213d', '#24527a', '#ffb703'],
    chips: ['The patient’s voice', 'Stop, then speak', 'Any nurse can ask for help'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: between the patient and harm', components: ['voshield'] },
      { id: 'synergy', nav: 'Synergy', title: 'The Synergy Model in one picture', components: ['hatabs@synTabs', 'vosyn', 'volevels'] },
      { id: 'compass', nav: 'Compass', title: 'Ethics compass', components: ['vocompass'] },
      { id: 'steps', nav: 'Ethics steps', title: 'No clear right answer? Five steps', components: ['icorder'] },
      { id: 'speak', nav: 'Speak up', title: 'Speak up: two practice talks', components: ['votalk'] },
      { id: 'consent', nav: 'Consent', title: 'Consent: who does what?', components: ['hatabs@conTabs', 'hadecide', 'icpick@cons'] },
      { id: 'distress', nav: 'Moral distress', title: 'When it hurts to do your job', components: ['hatabs@disTabs', 'hadecide@name', 'icpick@four'] },
      { id: 'hard', nav: 'Hard calls', title: 'Privacy and other hard calls', components: ['hatabs@hardTabs', 'vopost', 'icpick@hard'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: “Never again”', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.voshield = {
    start: 'Four pressures push on every nurse. <b>Tap each one</b> to see how to hold the line.',
    items: [
      { label: 'Family', icon: 'vofamily', say: '“Don’t tell Dad how sick he is.”', rows: [['heart', 'Behind it', 'love and fear.'], ['votalk', 'You say', '“I won’t lie to him. Let’s ask him how much he wants to know.”', 'do']] },
      { label: 'Provider', icon: 'vocoat', say: '“Just give it. I’m busy.”', rows: [['clock', 'Behind it', 'hurry, stress, missing facts.'], ['vostop', 'You do', 'stop, say the danger, go up the chain. <b>An order does not make it safe.</b>', 'do']] },
      { label: 'Hospital', icon: 'vohosp', say: '“We need that bed by noon.”', rows: [['gauge', 'Behind it', 'full beds, few staff, money.'], ['list', 'You do', 'give facts: “He failed the swallow test. He is not safe to go.” Then use the chain of command.', 'do']] },
      { label: 'My values', icon: 'vomirror', say: '“I would never choose that.”', rows: [['heart', 'Behind it', 'your faith, your past, your fear.'], ['user', 'You do', 'speak for <b>his</b> values, not yours. Can’t take part? Say so early. Never leave him without a nurse.', 'do']] }
    ],
    done: '<b>That is moral agency:</b> you see what is right, and you act on it.'
  };

  D.synTabs = { tabs: [{ label: 'Match game', icon: 'volink', show: ['vosyn'] }, { label: 'Levels 1, 3, 5', icon: 'gauge', show: ['volevels'] }] };
  D.vosyn = {
    needs: [
      { label: 'Stability', lvl: 1, cue: 'His BP swings with every drip change. What do all the numbers mean together?', skill: 0, why: 'You read the whole picture and act.' },
      { label: 'Vulnerability', lvl: 1, cue: 'She is sedated and can’t speak. A procedure is about to start, and no one ordered pain medicine.', skill: 1, why: 'You are her voice.' },
      { label: 'Resiliency', lvl: 1, cue: 'He is worn out and has no reserve left. He needs rest, comfort and someone who stays.', skill: 2, why: 'You protect sleep, ease pain and stay close.' },
      { label: 'Complexity', lvl: 1, cue: 'Heart, lungs and kidneys are failing. Four teams wrote four different plans.', skill: 3, why: 'You get the teams to one plan.' },
      { label: 'Resources', lvl: 1, cue: 'No insurance, lives alone, needs oxygen at home.', skill: 4, why: 'You know who in the system can open that door.' },
      { label: 'Taking part in decisions', lvl: 3, cue: 'She speaks Portuguese and wants her pastor with her before she decides.', skill: 5, why: 'Interpreter first, then make room for her way of deciding.' },
      { label: 'Predictability', lvl: 1, cue: 'A rare disease. No protocol fits. What does the research say?', skill: 6, why: 'You ask the question and look for evidence.' },
      { label: 'Taking part in care', lvl: 3, cue: 'His wife wants to learn trach care, but her hands shake.', skill: 7, why: 'Small steps, practice, teach-back.' }
    ],
    skills: [{ label: 'Clinical judgment', icon: 'brain' }, { label: 'Advocacy', icon: 'voshield' }, { label: 'Caring practices', icon: 'heart' }, { label: 'Collaboration', icon: 'voteam' }, { label: 'Systems thinking', icon: 'vonet' }, { label: 'Response to diversity', icon: 'voglobe' }, { label: 'Clinical inquiry', icon: 'search' }, { label: 'Facilitation of learning', icon: 'vobulb' }],
    done: '<b>The patient’s need decides which nurse skill comes first.</b> When they fit, that is synergy.',
    note: 'AACN Synergy Model, in our words. Real needs call for several skills at once; the pairs here are for practice. AACN says you don’t have to memorize the whole model for the exam.'
  };
  D.volevels = {
    items: [
      { n: 1, pt: { head: 'Little left', text: 'Fragile, swinging, hard to predict.' }, rn: { head: 'Competent', text: 'Safe. Follows rules and protocols.' } },
      { n: 3, pt: { head: 'Some reserve', text: 'Holds steady for a while.' }, rn: { head: 'Growing', text: 'Sees patterns, fits care to the person.' } },
      { n: 5, pt: { head: 'Strong', text: 'Steady, usual course, bounces back.' }, rn: { head: 'Expert', text: 'Sees trouble early, moves the system.' } }
    ],
    text: '<b>Easy to mix up:</b> a level 1 patient is the <b>sickest</b>. A level 1 nurse is <b>not</b> a bad nurse, but one who is starting out.'
  };

  D.vocompass = {
    items: [
      { label: 'Autonomy', icon: 'vochoice', mean: '<b>His body, his choice.</b> Also when we disagree.', cue: 'She understands the feeding tube and says no. You tell the team and stand by her.', why: 'An informed “no” counts as much as a “yes.”' },
      { label: 'Beneficence', icon: 'heart', mean: '<b>Do good.</b> Act for his benefit.', cue: 'He is safe, but lonely. You find his favorite music and sit down for five minutes.', why: 'You added something good.' },
      { label: 'Nonmaleficence', icon: 'voshield', mean: '<b>Do no harm.</b>', cue: 'The dose is ten times too high. You hold it and call.', why: 'You stopped a harm before it reached him.' },
      { label: 'Justice', icon: 'voscale', mean: '<b>Be fair.</b> Same rule for everyone.', cue: 'One ICU bed, two patients. It goes to the one who needs it and can be helped most, not to the donor’s cousin.', why: 'Need and benefit decide, not money or fame.' },
      { label: 'Veracity', icon: 'votalk', mean: '<b>Tell the truth.</b>', cue: 'He asks, “Did I get the wrong medicine?” He did. The team tells him so.', why: 'Honest, even when it is hard.' },
      { label: 'Fidelity', icon: 'clock', mean: '<b>Keep your promise.</b>', cue: 'You said, “I’ll be back at three.” At three you are there.', why: 'Trust is built from small promises kept.' },
      { label: 'Confidentiality', icon: 'volock', mean: '<b>Keep it private.</b>', cue: 'A neighbor texts, “Is Ed in your unit?” You don’t say yes, and you don’t say no.', why: 'Even “he is here” is private.' }
    ],
    done: '<b>Two points pull in different directions?</b> That is an ethical dilemma. Go to the five steps below.'
  };

  D.icorder = {
    title: 'Mr. Owens and the ventilator',
    intro: 'He can’t speak for himself. His living will says no long-term ventilator. His son says, “Do everything.” Put the five steps in order.',
    items: [
      { id: 'a', text: 'Get the facts: illness, chances, papers', after: [], early: '', why: 'No good decision on half the facts. <b>Read the living will itself.</b>' },
      { id: 'b', text: 'Name the conflict and who decides', after: ['a'], early: 'Get the facts first.', why: 'His written wish against his son’s hope. Who is the legal decision-maker in your state?' },
      { id: 'c', text: 'List the choices, weigh each one', after: ['b'], early: 'First name what the conflict is.', why: 'Go on, a time-limited trial, comfort care. What fits <b>his</b> wishes?' },
      { id: 'd', text: 'Meet, choose together, act', after: ['c'], early: 'You need choices on the table first.', why: 'Family meeting. Stuck? <b>Ask for ethics.</b> <a href="' + PAL + '#talk">Practice a meeting</a>' },
      { id: 'e', text: 'Look back: did it help him?', after: ['d'], early: 'This one comes after you act.', why: 'Check again as things change, and talk it over with the team.' }
    ],
    done: '<b>Ethics team:</b> in most hospitals any nurse can call, and the family can too. Check how yours works. They advise; they don’t take over.'
  };

  D.votalk = {
    meter: { label: 'How safe is the patient?', lo: 'danger', hi: 'safe' },
    scns: [
      { label: 'Unsafe order', who: 'Dr. Cole and Mr. Ruiz', intro: '<b>Mr. Ruiz, 58.</b> Potassium 2.9, extra beats on the monitor. Dr. Cole is rushed.',
        turns: [
          { step: 'Check', say: 'Give him 20 of potassium, IV push. Now.', opts: [
            { t: '“Twenty mEq potassium, as an IV push? Did I hear that right?”', ok: 1, re: 'Yes, push it. Hurry.', why: 'Read it back. Many errors end right here.' },
            { t: '“OK. I’ll push it very slowly, over five full minutes.”', re: 'Good. Go.', why: 'Slow does not fix it. Undiluted potassium can stop the heart.' },
            { t: '(You say nothing and look for a pump.)', re: 'Is it in yet?', why: 'He still thinks you will push it. Say it out loud.' }] },
          { step: 'Concerned', say: 'Come on, his rhythm looks bad.', opts: [
            { t: '“Are you really sure about that? Well, you’re the doctor.”', re: 'Exactly.', why: 'A soft hint is easy to miss. Name the danger.' },
            { t: '“I’m concerned. A potassium push can stop his heart.”', ok: 1, re: 'I know what I’m doing.', why: '<b>C.</b> A clear word plus the reason.' },
            { t: '“Nobody orders it like that here.”', re: 'I just did.', why: 'That is about habit. Talk about the patient.' }] },
          { step: 'Uncomfortable', say: 'We don’t have time for this.', opts: [
            { t: '“I’m uncomfortable. I can run it on a pump, per protocol.”', ok: 1, re: 'No. Push it.', why: '<b>U.</b> Second challenge, and you offer a safe way.' },
            { t: '“Then you push it. Here is the syringe.”', re: 'Fine, give it to me.', why: 'Your hands are clean, but he is still in danger.' },
            { t: '“I’ll give him half of it now and see how he does.”', re: 'Whatever. Go.', why: 'Half can kill too, and you can’t change an order alone.' }] },
          { step: 'Safety', say: 'I gave you an order!', opts: [
            { t: '“You’re being very unprofessional, and I will write you up.”', re: 'Excuse me?', why: 'Now it is about him, not about Mr. Ruiz.' },
            { t: '“Let me think about it for a few minutes.”', re: 'He doesn’t have minutes!', why: 'Unclear. Someone else may push it.' },
            { t: '“This is a safety issue. Stop. I won’t give it as a push.”', ok: 1, re: 'Then I’ll find someone who will.', why: '<b>S.</b> Short, calm, no insult.' }] },
          { step: 'Chain', say: '(He walks to the medication room.)', opts: [
            { t: 'You call the charge nurse and pharmacy now, and stay with Mr. Ruiz.', ok: 1, re: 'Charge nurse: “Everyone stop. Let’s run it on the pump.”', why: 'He still won’t stop. After two clear tries you may go up the chain at any point. <b>Do it while there is time.</b>' },
            { t: 'You chart “refused to give, provider told” and go to your other patient.', re: '(Nobody else knows.)', why: 'A note protects nobody at this moment.' },
            { t: 'You send an email to the manager.', re: '(She reads it tomorrow.)', why: 'Later is too late. Call now, write later.' }] }
        ],
        done: 'Potassium runs diluted, on a pump, monitor on, per protocol. <b>After:</b> chart the facts, file an event report, talk with Dr. Cole. No time for steps? Say <b>“Stop”</b> first. <a href="' + SBAR + '#speak">More on speaking up</a>' },
      { label: 'Just get it signed', who: 'Mrs. Park and Dr. Webb', intro: '<b>Mrs. Park, 64.</b> Bowel surgery at 8:00. The form is not signed. Dr. Webb says, “Just get her signature.”',
        turns: [
          { step: 'Ask her', say: 'Mrs. Park: “Where do I sign, dear?”', opts: [
            { t: '“Right here. It’s only a formality.”', re: '“Oh, all right.”', why: 'It is not. Find out what she knows first.' },
            { t: '“First, tell me in your own words what they will do.”', ok: 1, re: '“Something with my stomach? I really don’t know.”', why: 'One question shows if she understands.' },
            { t: '“Do you have any questions?”', re: '“No, no. You all know best.”', why: 'Most people say no. Ask her to explain it.' }] },
          { step: 'Stop', say: '“Will I wake up with a bag?”', opts: [
            { t: '“Maybe. They take out a part of the bowel, and the main risks are…”', re: '“Oh. Is that dangerous?”', why: 'Explaining the surgery and its risks is the surgeon’s job.' },
            { t: '“Don’t worry, he’s an excellent surgeon.”', re: '“If you say so…”', why: 'Kind, but her question stays open.' },
            { t: '“Good question. Don’t sign yet. I’m calling your surgeon.”', ok: 1, re: '“Thank you. I was afraid to ask.”', why: 'No understanding, no signature.' }] },
          { step: 'Speak', say: 'Dr. Webb: “I’m busy. Can’t you explain it?”', opts: [
            { t: '“She can’t say what surgery she’s having. She needs you.”', ok: 1, re: '“…OK. I’m coming up.”', why: 'One fact, one request.' },
            { t: '“OK, I’ll print something for her to read.”', re: '“Perfect.”', why: 'Paper does not answer “Will I have a bag?”' },
            { t: '“Everyone knows you never explain anything.”', re: '“What did you say?”', why: 'Blame starts a fight. Say what she needs.' }] }
        ],
        done: 'He sits down with her for ten minutes. She asks four questions, then signs. <b>You witness that it is really her, that she signs freely, and that she seems to understand.</b>' }
    ]
  };

  D.conTabs = { tabs: [{ label: 'Who does it?', icon: 'user', show: ['hadecide'] }, { label: 'Special cases', icon: 'vopaper', show: ['icpick@cons'] }] };
  D.hadecide = {
    title: 'Provider, nurse or patient?', opts: [{ id: 'p', label: 'Provider', icon: 'vocoat' }, { id: 'n', label: 'Nurse', icon: 'hand' }, { id: 't', label: 'Patient', icon: 'user' }],
    items: [
      { cue: 'Explains the surgery, the risks and the other choices.', ans: 'p', why: 'The person who does the procedure explains it, or someone your policy allows.' },
      { cue: 'Asks, “Tell me in your own words what they will do.”', ans: 'n', why: 'A quick check before the pen comes out.' },
      { cue: 'Answers, “How likely is a stroke?”', ans: 'p', why: 'Questions about risk go back to the provider.' },
      { cue: 'Watches the signature: right person, awake, no pressure.', ans: 'n', why: 'That is what a witness does. Your policy says who may be one.' },
      { cue: 'Changes their mind after signing.', ans: 't', why: 'Allowed at any time. Stop and call the provider.' },
      { cue: 'Says, “He doesn’t understand. We have to stop.”', ans: 'n', why: 'This is advocacy in one sentence.' }
    ],
    done: '<b>The talk is the consent. The form only proves it.</b> Sleepy from a sedative? Don’t get a signature now. Call.'
  };
  D.cons = { cols: 3, start: 0, items: [
    { label: 'Capacity', icon: 'brain', rows: [['brain', 'Capacity', '<b>this decision, today.</b> Judged at the bedside by the provider. Understand, apply it to me, think it through, choose. <a href="' + ADH + '#no">Practice</a>'], ['voscale', 'Competence', 'a word for the <b>court</b>.'], ['check', 'You', 'report changes. Treat delirium, pain, low sugar first: it can come back.', 'do']] },
    { label: 'Emergency', icon: 'bolt', sev: 'critical', rows: [['bolt', 'When', 'life or limb is in danger now, he can’t decide, and no decision-maker can be reached in time.'], ['check', 'Then', 'treatment goes ahead. The law presumes he would say yes.', 'do'], ['voban', 'Not', 'if you know he said no.', 'nv']] },
    { label: 'Surrogate', icon: 'vofamily', rows: [['vopaper', 'First', 'the person he named in writing. No paper? State law sets the order.'], ['votalk', 'Ask', '“What would <b>he</b> say?” Not “What do you want?”', 'do'], ['voban', 'Not yet', 'while he can still decide for himself.', 'nv']] },
    { label: 'He says no', icon: 'voban', sev: 'severe', rows: [['check', 'Do', 'tell the provider, ask why, make sure he knows the risk, offer other ways. Chart his words.', 'do'], ['heart', 'Always', 'go on caring for him. No threats, no cold shoulder.']] },
    { label: 'Blood', icon: 'drop', sev: 'critical', rows: [['user', 'Adult', 'with capacity may refuse, even if he could die. Ask <b>alone</b>, ask which products are OK.'], ['search', 'Can’t speak', 'look for a card or directive. Tell the team at once.', 'do'], ['phone', 'Unsure', 'provider, ethics and legal on call. In a true emergency with no known refusal, care goes ahead per policy.']] },
    { label: 'Under 18', icon: 'user', rows: [['vofamily', 'Usually', 'a parent or guardian consents. The young person is asked too.'], ['bolt', 'Refused', 'life-saving care? Call the provider, legal and ethics at once. Care may go ahead.', 'do'], ['info', 'Exceptions', 'differ by state: married, living on their own, some kinds of care.']] }
  ], note: 'Laws differ. Always per your state and hospital policy.' };

  D.disTabs = { tabs: [{ label: 'Name it', icon: 'search', show: ['hadecide@name'] }, { label: 'The 4 A’s', icon: 'refresh', show: ['icpick@four'] }] };
  D.name = {
    title: 'What is this nurse feeling?', cols: 2, opts: [{ id: 'm', label: 'Moral distress', icon: 'volock' }, { id: 'd', label: 'Ethical dilemma', icon: 'vochoice' }, { id: 'b', label: 'Burnout', icon: 'vobatt' }, { id: 'c', label: 'Compassion fatigue', icon: 'heart' }],
    items: [
      { cue: '“I know what she wanted. I’m told to keep going, and nobody listens.”', ans: 'm', why: 'You believe you know what is right, and <b>something blocks you</b>.' },
      { cue: '“He wants to go home. Home isn’t safe. Both sides have a point.”', ans: 'd', why: '<b>Two good reasons pull apart.</b> Nobody is blocking you: the answer is unclear.' },
      { cue: '“Months of short staffing. I’m empty. I just clock in and out.”', ans: 'b', why: 'It comes slowly, <b>from the work itself</b>.' },
      { cue: '“Three deaths this week. I carry their families’ pain home.”', ans: 'c', why: 'It comes <b>from taking in other people’s suffering</b>. More on the next page.' }
    ],
    done: '<b>Different name, different fix.</b> You can have more than one at a time.'
  };
  var ring = window.VoiceUI.ring;
  D.four = { cols: 4, start: 0, items: [
    { label: 'Ask', art: ring(0), rows: [['voask', '', '“What am I feeling? Is something stopping me from doing what is right?”'], ['eye', 'Signs', 'bad sleep, stomach aches, anger, feeling powerless.']] },
    { label: 'Affirm', art: ring(1), rows: [['heart', '', '“This is real. It means I care.”'], ['votalk', 'Do', 'tell one person you trust. Decide that you will do something.', 'do']] },
    { label: 'Assess', art: ring(2), rows: [['gauge', '', 'How bad, 1 to 10? Where does it come from: one patient, the unit, the hospital?'], ['voscale', 'Weigh', 'what could change, what it could cost you, who is on your side.']] },
    { label: 'Act', art: ring(3), rows: [['check', 'One step', 'ask for a team talk, call ethics, bring facts to your manager.', 'do'], ['refresh', 'Then', 'look after yourself, and go round again if you need to.']] }
  ], note: 'The 4 A’s come from AACN, here in our words. Can’t sleep, or feel unsafe? Employee assistance, your doctor, or call or text <b>988</b>.' };

  D.hardTabs = { tabs: [{ label: 'The post', icon: 'vophone', show: ['vopost'] }, { label: 'Six hard calls', icon: 'vostop', show: ['icpick@hard'] }] };
  D.vopost = {
    intro: 'She never wrote his name in the text. <b>Tap five things</b> that still give him away.',
    items: [
      { x: 122, y: 74, label: 'Name on the board', why: 'His name and room, readable when you zoom in.' },
      { x: 194, y: 66, label: 'Monitor', why: 'His health data are in the picture.' },
      { x: 238, y: 142, label: 'Face and tattoo', why: 'His sister knows that arm.' },
      { x: 270, y: 262, label: '“Bus crash guy”', why: 'The crash was on the news. One detail can be a name.' },
      { x: 206, y: 34, label: 'Hospital, day, time', why: 'Place plus date narrows it down to one man.' }
    ],
    done: '<b>Blur is not a fix.</b> No patient photos on your own phone, no patient stories online, not in a “private” group either.'
  };
  D.hard = { cols: 3, start: 0, items: [
    { label: 'Who may know?', icon: 'volock', rows: [['check', 'Family', 'yes, if he agrees or doesn’t object. He can’t say? Share what helps his care, in his best interest.', 'do'], ['eye', 'Charts', 'open only those you need for your work. Not your cousin’s, not your own unless policy allows.'], ['voban', 'Not', 'elevators, cafeteria, group chats.', 'nv']] },
    { label: 'My error', icon: 'warn', sev: 'critical', rows: [['heart', 'First', '<b>the patient:</b> check, treat, call the provider.', 'do'], ['votalk', 'Then', 'he is told the truth, early. Your policy says who leads that talk.'], ['list', 'Write', 'facts in the chart, event report separately. Never hide it, never change the record.']] },
    { label: 'Impaired coworker', icon: 'vopill', sev: 'critical', rows: [['eye', 'You see', 'slurred speech, smell of alcohol, missing opioids, patients still in pain.'], ['vostop', 'Do', '<b>no patient care now.</b> Charge nurse or supervisor at once. State rules on the board.', 'do'], ['voban', 'Not', 'cover up, or sign for waste you didn’t see.', 'nv']] },
    { label: 'Abuse', icon: 'hand', sev: 'severe', rows: [['eye', 'You see', 'injury and story don’t match, a caregiver answers for the patient, fear.'], ['user', 'Do', 'talk alone. Chart exact words. <b>Report suspicion: you don’t need proof.</b>', 'do'], ['info', 'Law', 'nurses must report suspected child abuse in every state. Most states also require it for older or dependent adults. How fast, and to whom, differs.']] },
    { label: 'Nobody fixes it', icon: 'vohosp', sev: 'severe', rows: [['list', 'Inside first', 'facts, dates, chain of command, compliance office.', 'do'], ['phone', 'Then outside', 'the state agency. Get advice first, from your state nurses’ association or a lawyer: <b>protection differs by state.</b>'], ['voban', 'Not', 'the press or social media with patient facts.', 'nv']] },
    { label: 'Against my beliefs', icon: 'vomirror', rows: [['clock', 'Do', 'tell your manager <b>early</b>, so another nurse can take over.', 'do'], ['heart', 'Until then', 'keep him safe and stay kind. It must be about conscience, not about liking a patient.']] }
  ], note: 'Per your state and hospital policy.' };

  D.case = {
    title: 'Mrs. Adler, 72, in the ICU',
    intro: '<b>Severe COPD and pneumonia,</b> on a BiPAP mask.',
    tiles: [{ key: 'hr', label: 'HR' }, { key: 'bp', label: 'BP' }, { key: 'spo2', label: 'SpO₂' }, { key: 'rr', label: 'RR' }],
    start: { hr: 104, sbp: 138, dbp: 78, spo2: 90, rr: 28 },
    steps: [
      { label: 'Her words', cue: '<b>14:00.</b> Awake, CAM-ICU negative. The chart still says “full code.” She lifts the mask: “No breathing tube. I had one last year. Never again. I know what that means.”', ask: 'What should you do FIRST?', options: [
        { text: 'Write “do not intubate” on her chart', why: 'It takes a provider’s order. Your note alone won’t stop anyone at 02:00.' },
        { text: 'Tell her it would only be for a few days', why: 'You can’t promise that, and she didn’t ask.' },
        { text: 'Wait for her son, who has her papers', why: 'His role starts when she can’t decide. She can.' },
        { text: 'Get the provider to talk with her now', ok: true, why: 'She is clear today. The order must match her words. You stay, and tell what you heard. A do-not-intubate order is signed at 16:00. <b>No tube does not mean no CPR:</b> the provider asks her about that too.' }], after: { hr: 98, spo2: 91, rr: 26 } },
      { label: 'The son', cue: '<b>18:00.</b> Her son holds up a form: “I have her power of attorney. Put the tube in if she needs it!” She shakes her head.', ask: 'What is the BEST answer?', options: [
        { text: '“You’re right, the form gives you the decision.”', why: 'Not while she can speak for herself.' },
        { text: '“She can decide today. Let’s listen to her together.”', ok: true, why: 'Capacity comes first. You name his fear, sit down with both, and ask the provider to join.' },
        { text: '“Please leave now. You are upsetting your mother.”', why: 'He is scared, not dangerous. She will need him.' },
        { text: '“That is between the two of you, not me.”', why: 'You step out just when she needs a voice.' }] },
      { label: '02:00', cue: '<b>02:00.</b> She is hard to wake. A doctor who doesn’t know her says, “Get the tube. We intubate.”', vitals: { hr: 122, sbp: 102, dbp: 60, spo2: 83, rr: 34 }, ask: 'What should you do FIRST?', options: [
        { text: 'Say, “Stop. She has a do-not-intubate order,” and show it', ok: true, why: 'Clear and at once. Then: “What can we do for her comfort and her breathing?” Mask refit, medicine for air hunger per order, son called in.' },
        { text: 'Set up the tube and bring up the order later', why: 'Later means after the harm.' },
        { text: 'Call her son and let him decide again', why: 'She already decided, with a clear mind. Call him to be with her.' },
        { text: 'Step back, because the doctor is in charge', why: 'He is missing one fact. You have it.' }], after: { hr: 106, spo2: 89, rr: 26 } },
      { label: 'The team', cue: '<b>07:00.</b> She is a little better, sleepy but calm. Her son wants the order gone. Two nurses say, “We’re letting her die.”', vitals: { hr: 98, sbp: 118, dbp: 66, spo2: 90, rr: 22 }, ask: 'What is the BEST next step?', options: [
        { text: 'Tell the son that the discussion is closed', why: 'Then he fights alone, and louder.' },
        { text: 'Ask the provider to drop the order for peace', why: 'Peace for whom? It is her order.' },
        { text: 'Ask for ethics and palliative care today', ok: true, why: 'A fair outside view for the family <b>and</b> the staff. In most hospitals you can ask yourself.' },
        { text: 'Give her to nurses who agree with it', why: 'It hides the conflict. The team needs to talk.' }] },
      { label: 'You', cue: '<b>Two days later.</b> She is off the mask, home soon. You still wake at 3 a.m.: “What if nobody had checked the order?”', ask: 'What helps most?', options: [
        { text: 'Keep it to yourself: it ended well', why: 'It is still costing you sleep.' },
        { text: 'Name it, and ask for a team debrief', ok: true, why: '<b>Ask, affirm, assess, act.</b> The team adds code status to every night handoff. Good for you, and for the next patient.' },
        { text: 'Tell the story in a nurses’ group online', why: 'She could be recognized. Use safe places.' },
        { text: 'Take extra shifts to stop thinking', why: 'You need rest and a listener.' }] }
    ],
    summary: '<b>Take-home:</b> her words became an order. The person decides while she can. “Stop” works when it comes with one clear fact. Ask for help early, for her and for you.'
  };

  var TP = { a: 'Advocacy/Moral Agency', fam: 'Provide patient and family-centered care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Professional Caring & Ethical Practice', icon: 'hand', items: ['A. ' + TP.a] }, { label: 'Nursing actions', icon: 'check', items: [TP.fam] }],
    source: 'Professional Caring & Ethical Practice is 20% of the exam. Its topics are nurse competencies of the AACN Synergy Model. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Refusal', plan: [TP.a], q: 'Ms. Bell, 41, is bleeding. She is clear, explains the risk of death, and refuses blood. Her husband begs the nurse to give it once she is asleep. What is the BEST action?',
      options: ['Give the blood once she can no longer object', 'Ask her husband to sign the consent form', 'Tell the provider and ask about other options', 'Tell her that her children need her to say yes'], answer: 2, why: 'An adult with capacity may refuse, and falling asleep doesn’t cancel it. Her husband can’t overrule her. Guilt is pressure, not information. Other treatments can still help.' },
    { tag: 'Consent', plan: [TP.a], q: 'Mr. Cho, 66, holds the pen over his consent form and asks, “So which leg are they working on?” The surgeon has left the unit. What should the nurse do FIRST?',
      options: ['Hold the form and call the surgeon back', 'Explain the surgery and let him sign', 'Let him sign and make a note of it', 'Ask his daughter to explain it to him'], answer: 0, why: 'His question shows that he doesn’t understand. The nurse stops the signature. The surgeon explains.' },
    { tag: 'Emergency', plan: [TP.a], q: 'An unknown man arrives unresponsive, bleeding inside his belly. He needs surgery now. No card, no phone, no family. Which statement is correct?',
      options: ['Two nurses must sign the consent for him', 'Surgery waits until a judge gives an order', 'The police must first find his next of kin', 'Surgery can go ahead without his consent'], answer: 3, why: 'His life is in danger, he can’t decide, nobody can be reached and no refusal is known. The law presumes consent. The team charts the emergency, per policy.' },
    { tag: 'Speak up', plan: [TP.a], q: 'Mr. Dunn, 70, had brain surgery three hours ago. A full-dose blood thinner is ordered. The nurse has named the danger twice. The provider says, “Just give it.” What should the nurse do NEXT?',
      options: ['Give it and check his pupils every 15 minutes', 'Hold it and call the charge nurse right away', 'Hold it and tell the day shift in the morning', 'Give half of it and report what was done'], answer: 1, why: 'Two clear challenges failed, so go up the chain now. Watching doesn’t undo a bleed, half a dose is still harm, and morning is too late.' },
    { tag: 'Distress', plan: [TP.a], q: 'Nurse Lee is sure that a treatment goes against what her patient wanted. She raised it, but nothing changed. She feels sick before each shift. What is this BEST called?',
      options: ['Moral distress', 'An ethical dilemma', 'Compassion fatigue', 'A values conflict'], answer: 0, why: 'She believes she knows what is right and is blocked from doing it. In a dilemma the right answer is unclear. Compassion fatigue comes from taking in others’ suffering.' },
    { tag: 'Synergy', plan: [TP.a], q: 'Mr. Evans, 61, is steady and ready to leave, but he has no insurance and no way to pay for home oxygen. Which nurse competency does this need call for MOST?',
      options: ['Clinical inquiry', 'Clinical judgment', 'Systems thinking', 'Response to diversity'], answer: 2, why: 'His weak spot is resources. Systems thinking means knowing who can help, inside and outside the hospital: case manager, social work, assistance programs.' },
    { tag: 'Surrogate', plan: [TP.a, TP.fam], q: 'Mr. Flores, 79, can’t decide for himself. His daughter is his named decision-maker. She says, “I don’t know what to do.” Which question helps MOST?',
      options: ['“What would you want if it were you?”', '“What would your father say if he could?”', '“What do your brothers think you should do?”', '“What did the doctor tell you to choose?”'], answer: 1, why: 'A surrogate speaks with the patient’s voice. The question turns “I must decide” into “I know him,” and often lifts the guilt.' },
    { tag: 'Impaired', plan: [TP.a], q: 'A coworker smells of alcohol, slurs her words and is walking to a patient with insulin. What should the nurse do FIRST?',
      options: ['Ask her about it after the shift has ended', 'File a complaint with the board of nursing', 'Quietly take over her patients for tonight', 'Stop her from giving it and get the charge nurse'], answer: 3, why: 'Patients first: no medicine, no care from her now, then the supervisor. A board report may follow, per state rules. Covering up helps nobody, and she needs help too.' },
    { tag: 'Privacy', plan: [TP.a], q: 'A coworker was admitted to Nurse Gray’s unit last night. Nurse Gray is not caring for her. A friend asks him to “just look up how she’s doing.” What is the BEST response?',
      options: ['Look at the labs only and share nothing else', 'Leave the chart closed and tell no one a thing', 'Look, but tell the friend that she is stable', 'Ask her nurse for a quick update at the desk'], answer: 1, why: 'No role in her care means no look and no update. Even “stable” is private. The friend can ask her or her family.' },
    { tag: 'Abuse', plan: [TP.a, TP.fam], q: 'Mrs. Kim, 83, has bruises of different ages. Her nephew answers every question for her, and she looks at the floor. What should the nurse do FIRST?',
      options: ['Ask her about it alone, in a quiet place', 'Ask the nephew how she got the bruises', 'Wait for X-rays that prove she was hurt', 'Send her home with a clinic appointment'], answer: 0, why: 'She can’t speak freely in front of him. Next: chart her words, tell the team, and report the suspicion as your state requires. Proof is not needed.' }
  ];
  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN Synergy Model for Patient Care (web page and PDF). aacn.org.',
      'American Association of Critical-Care Nurses. AACN position statement: moral distress in times of crisis. Updated April 10, 2025.',
      'American Association of Critical-Care Nurses. Moral distress in nursing: what you need to know. aacn.org.',
      'Rushton CH. Defining and addressing moral distress: tools for critical care nursing leaders. AACN Adv Crit Care. 2006;17(2):161-168. PMID 16767017.',
      'American Nurses Association. Code of Ethics for Nurses. 2025. codeofethics.ana.org.',
      'American Nurses Association. Position statement: risk and responsibility in providing nursing care. OJIN. 2025;30(2).',
      'Bosslet GT, Pope TM, Rubenfeld GD, et al. An official ATS/AACN/ACCP/ESICM/SCCM policy statement: responding to requests for potentially inappropriate treatments in intensive care units. Am J Respir Crit Care Med. 2015;191(11).',
      'University of Washington, Department of Bioethics and Humanities. Bioethics tools: the four-topics (“4 boxes”) method.',
      'Agency for Healthcare Research and Quality. TeamSTEPPS 3.0: CUS and the two-challenge rule.',
      'National Coordinating Council for Medication Error Reporting and Prevention. National alert: potassium chloride for injection concentrate. May 2018.',
      'Centers for Medicare & Medicaid Services. Hospital interpretive guidelines for informed consent. QSO-24-10-Hospitals. 2024.',
      'British Columbia College of Nurses and Midwives. Consent: witnessing a signature. bccnm.ca.',
      'Merck Manual Professional Version. Consent and surrogate decision making.',
      'DeMartino ES, et al. Who decides when a patient can’t? Statutes on alternate decision makers. N Engl J Med. 2017. PMC5527273.',
      'Jesus JE, et al. Preferences for resuscitation and intubation among patients with do-not-resuscitate/do-not-intubate orders. Mayo Clin Proc. 2013;88(7):658-665. PMID 23809316.',
      'Nates JL, et al. ICU admission, discharge, and triage guidelines. Crit Care Med. 2016;44(8):1553-1602.',
      'US Department of Health and Human Services. HIPAA questions: talking with family and friends; incidental uses and disclosures. hhs.gov.',
      'National Council of State Boards of Nursing. A nurse’s guide to the use of social media; Substance use disorder in nursing. ncsbn.org.',
      'National Center on Elder Abuse, Administration for Community Living. Suspect abuse? ncea.acl.gov.',
      'Mudrick NR, et al. How do states inform nurses of their policies for mandatory reporting of child maltreatment? Policy Polit Nurs Pract. 2022;23(2):109-117. PMID 35171056.',
      'Agency for Healthcare Research and Quality. Communication and Optimal Resolution (CANDOR) toolkit.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the AACN pages on the Synergy Model and moral distress were read in full. All other sources were read as search extracts or summaries only. The five ethics steps are common teaching. The witness advice comes partly from a Canadian nursing college; your hospital decides who may witness. Who may call ethics differs by hospital. The 2023 book was used as the topic outline.',
    disclaimer: 'For education only, not legal advice. Patients, staff and the phone post are fictional. Consent, reporting and privacy rules follow your state and hospital policy.'
  };
  window.SHOCK_DATA = D;
})();
