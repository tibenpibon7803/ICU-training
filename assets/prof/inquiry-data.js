/*
 * Clinical Inquiry — QUICK-format lesson (Professional, test plan II.C). Page data for ShockUI (exam, quiz) + IcpUI icpick, icorder (assets/skills/icp.js)
 * + HaiUI hatabs, hadecide (assets/multi/hai.js) + ThinkUI thpyr, thduel, thpico, thwheel, thnnt (assets/prof/think.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  LEVELS    [F] AACN levels A, B, C, D, E, M: the AACN web page (excerpt of Peterson 2014) was read. Said here in our own words. M is listed apart from A to E; "bottom of the drawing" is our choice.
 *  SYNERGY   [F] AACN Synergy Model web page: patient needs drive the nurse competencies; 8 patient characteristics, 8 nurse competencies.
 *  PICO      [T] four letters. The tube-holder question is an example; no claim about the answer.
 *  RESEARCH  [S] "systematic investigation ... generalizable knowledge" = research, 45 CFR 46.102; quality improvement is usually outside the rules unless it is also research: OHRP FAQ (written before the 2018 rule).
 *  CONSENT   [S] voluntary, may stop at any time without penalty or loss of benefits: 45 CFR 46.116, OHRP guidance 2010. Consent from the person or a legally authorized representative [S]; who that is differs by state [L].
 *  PDSA      [S] three questions, small test, study against the prediction: IHI and AHRQ pages. Numbers 6, 7, 9 of 10 = our example; turn 1: 2 beds x 5 nights = 10.
 *  P VALUE   [S] ASA statement 2016. Meaning in words [T]. p = 0.03, RR 0.70 (0.55-0.90), RR 0.80 (0.50-1.28), RR 0.82 (0.60-1.12) = invented examples.
 *  CI        [S] result not significant when the range includes "no difference" (Altman 1998 for risk difference and 0; for ratios and 1 [T]).
 *  SnNout, SpPin [S] CEBM Oxford; BMJ 2004 note of caution. D-dimer and CT clot examples [T].
 *  NNT       [S] 1 / ARR, or 100 / ARR in percent (Altman 1998). Round NNT up [S] CEBM Oxford. Harm: sources differ; many round it up too, a letter in a Cambridge journal proposes down so harm is not understated [S]. This page rounds harm down. Start values 30 and 20 of 100 = invented. Quiz: 12 - 8 = 4 per 100, 100 / 4 = 25.
 * PATIENTS (fictional): quiz: Mr. A (study). All study results on this page are invented for practice.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#professional', F = window.ThinkUI;
  D.backnav = {
    back: { label: 'Professional', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Professional', href: LIST }, { label: 'C. Clinical Inquiry' }],
    end: 'Done with clinical inquiry?',
    next: { pre: 'Next', label: 'Collaboration', href: 'collaboration.html' }
  };
  D.page = {
    title: 'Clinical Inquiry',
    lead: 'Ask why. Check the proof. Test it small.',
    eyebrow: 'CCRN test plan · Professional C',
    format: { type: 'quick', min: 10 },
    hero: ['#16324f', '#1f5f8b', '#ffd43b'],
    chips: ['“Why do we do this?”', 'No math fear'],
    sections: [
      { id: 'proof', nav: 'Proof', title: 'Key picture: strong proof?', components: ['hatabs@pTabs', 'thpyr', 'thduel@trust'] },
      { id: 'ask', nav: 'Ask', title: 'Turn a hunch into a question', components: ['hatabs@aTabs', 'thpico', 'icorder'] },
      { id: 'kind', nav: 'Research or QI', title: 'Research, EBP or QI?', components: ['hatabs@kTabs', 'hadecide', 'icpick@irb'] },
      { id: 'pdsa', nav: 'PDSA', title: 'Test it small: PDSA', components: ['thwheel'] },
      { id: 'numbers', nav: 'Numbers', title: 'Numbers without fear', components: ['hatabs@nTabs', 'thnnt', 'icpick@stats'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.pTabs = { tabs: [{ label: 'The levels', icon: 'thpyr', show: ['thpyr'] }, { label: 'Which one?', icon: 'search', show: ['thduel@trust'] }] };
  D.thpyr = { up: 'Stronger proof', start: 0, items: [
    { k: 'A', label: 'Reviews', rows: [['star', 'Is', 'many <b>trials</b> (or many interview studies) added together, and <b>they agree.</b>'], ['check', 'Use', 'the best place to start looking.', 'do']] },
    { k: 'B', label: 'Good trials', rows: [['check', 'Is', 'well-built studies with a <b>comparison group.</b> Results point the same way.']] },
    { k: 'C', label: 'Mixed or no trial', rows: [['search', 'Is', 'studies that watch, count or interview. Also <b>trials that disagree.</b>'], ['info', 'Know', 'watching shows a link, not always the cause. A review of <b>these</b> studies is level C too.']] },
    { k: 'D', label: 'Expert groups + studies', rows: [['thpaper', 'Is', 'standards from a professional group, <b>backed by studies.</b>']] },
    { k: 'E', label: 'Opinion, case reports', rows: [['thtalk', 'Is', 'experts say so, or it happened to a few patients. <b>No studies behind it.</b>']] },
    { k: 'M', label: 'The maker says so', rows: [['thbag', 'Is', 'only the company’s advice.'], ['info', 'Still', 'follow the device instructions for safe use.', 'do']] }
  ], note: 'AACN levels of evidence, in our words. A badly done study is weak at any level.' };
  D.trust = { title: 'Which one do you trust more?', items: [
    { cue: 'Does it prevent falls?', a: 'Review of 14 trials that agree', b: 'One trial with 60 patients', ans: 'a', why: 'Level A. One small trial can be luck.' },
    { cue: 'Which mouth care works?', a: 'A famous expert’s talk', b: 'Controlled trials in 3 ICUs, same result', ans: 'b', why: 'Level B beats E. A big name is not proof.' },
    { cue: 'Which dressing is better?', a: 'The company’s handout', b: 'A nursing standard backed by studies', ans: 'b', why: 'Level D beats M. The maker wants to sell it.' },
    { cue: 'Does early walking help?', a: '10 trials that disagree', b: '3 good trials that agree', ans: 'b', why: 'More is not always stronger. <b>Agreement counts.</b> Mixed trials drop to level C.' },
    { cue: 'Is the new drug safe?', a: 'A study of 800 charts', b: 'Reports on 5 patients', ans: 'a', why: 'Level C beats E. Five patients can’t show how often harm happens.' }
  ], done: '<b>Many, well built, and they agree.</b> Then ask: are these patients like mine?' };

  D.aTabs = { tabs: [{ label: 'Build a PICO', icon: 'search', show: ['thpico'] }, { label: '“Always done it”', icon: 'thtalk', show: ['icorder'] }] };
  D.thpico = {
    scene: 'You see lip sores on patients with breathing tubes. The tubes are held with tape.',
    slots: [
      { k: 'P', name: 'Patient', ask: 'P: which patients?', opts: [{ t: 'Adults with a breathing tube', ok: true, why: 'Clear group.' }, { t: 'All hospital patients', why: 'Too wide. You would drown in papers.' }, { t: 'Lip sores', why: 'That is what you want to prevent. It comes last.' }] },
      { k: 'I', name: 'Idea to test', ask: 'I: what do you want to try?', opts: [{ t: 'A tube holder device', ok: true, why: 'The new thing.' }, { t: 'Tape', why: 'That is what you do now.' }, { t: 'Better care', why: 'Too vague. Nobody can search or test that.' }] },
      { k: 'C', name: 'Compared with', ask: 'C: compared with what?', opts: [{ t: 'Tape', ok: true, why: 'What you do today.' }, { t: 'Another hospital', why: 'You compare two ways of care, not two places.' }, { t: 'Fewer sores', why: 'That is the result.' }] },
      { k: 'O', name: 'Outcome', ask: 'O: what do you want to change?', opts: [{ t: 'Lip sores', ok: true, why: 'You can count it.' }, { t: 'Happier nurses', why: 'Nice, but not why you asked.' }, { t: 'The tube', why: 'Name a result that you can count.' }] }
    ],
    ask: '“In <b>adults with a breathing tube</b>, does a <b>tube holder device</b>, compared with <b>tape</b>, lead to fewer <b>lip sores</b>?”',
    done: 'Search with these words. <b>The hospital librarian can help.</b>'
  };
  D.icorder = {
    title: '“We always did it this way”',
    intro: 'All baths are at 3 a.m. You think it hurts sleep.',
    items: [
      { id: 'ask', text: 'Ask why, and name the problem', after: [], early: 'What exactly is the problem?', why: 'Curious, not angry. “What is the reason for 3 a.m.?”' },
      { id: 'find', text: 'Look for studies and the current policy', after: ['ask'], early: 'First turn the hunch into a question.', why: 'Maybe someone has the answer already.' },
      { id: 'judge', text: 'Judge the proof: strong? Like our patients?', after: ['find'], early: 'You have nothing to judge yet.', why: 'Proof + your team’s skill + what patients want.' },
      { id: 'test', text: 'Test it small, with the team’s OK', after: ['judge'], early: 'Don’t change care before you check the proof.', why: 'A few beds, a short time. Count baths and sleep.' },
      { id: 'share', text: 'Share the result and update the policy', after: ['test'], early: 'You don’t have a result yet.', why: 'So it lasts when you are off.' }
    ],
    done: '<b>Ask, find, judge, test, share.</b> Until the policy changes, follow it. Unsafe right now? Speak up today.'
  };

  D.kTabs = { tabs: [{ label: 'Sort them', icon: 'list', show: ['hadecide'] }, { label: 'Patient in a study', icon: 'user', show: ['icpick@irb'] }] };
  D.hadecide = { title: 'What kind of project is it?', opts: [{ id: 'r', label: 'Research', icon: 'search' }, { id: 'e', label: 'EBP', icon: 'book' }, { id: 'q', label: 'QI', icon: 'thwheel' }], items: [
    { cue: 'Patients are put in two groups by chance, to learn if a new drug works.', ans: 'r', why: '<b>New knowledge</b> for everyone. Needs IRB review and consent.' },
    { cue: 'Our line infections went up. We try a checklist on 4 beds and count each week.', ans: 'q', why: '<b>Fix our own process,</b> here, fast.' },
    { cue: 'Studies already show open visits are safe. We bring that into our unit.', ans: 'e', why: '<b>Use what is known,</b> with your skill and what patients want.' },
    { cue: 'We interview nurses in 12 hospitals to learn how moral distress grows.', ans: 'r', why: 'No drug, no lab. Still research: the goal is new knowledge.' },
    { cue: 'Half of our restraint notes are incomplete. We change the form and check again.', ans: 'q', why: 'Local problem, local fix, measured again.' }
  ], done: '<b>Research finds it. EBP uses it. QI makes it work here.</b> Some projects are two at once: ask the IRB office before you start.', note: 'EBP = evidence-based practice. QI = quality improvement.' };
  D.irb = { cols: 3, items: [
    { label: 'IRB', icon: 'thshield', rows: [['thpeople', 'Is', 'a board that <b>protects people in studies.</b> It reviews the plan before anyone joins.'], ['check', 'You', 'not sure if your project needs it? Ask them. Don’t decide alone.', 'do']] },
    { label: 'Consent', icon: 'thpen', rows: [['thtalk', 'Is', 'a talk, not just a signature: the reason, risks, other choices, questions.'], ['user', 'Who', 'a trained study team member. He has doubts? <b>Call them back before anything starts.</b>', 'do']] },
    { label: 'Can’t consent', icon: 'brain', rows: [['thpeople', 'Then', 'a legal representative may decide. <b>Who that is depends on your state</b> and the study’s rules.'], ['eye', 'Watch', 'he wakes up? Tell the study team: ask him too.', 'do']] },
    { label: 'Wants out', icon: 'thexit', sev: 'critical', rows: [['thexit', 'Right', '<b>He can leave at any time.</b> No reason needed. Normal care goes on.'], ['phone', 'Do', 'tell him yes, call the study team now, chart his words.', 'do'], ['thban', 'Never', 'push, bargain or make him feel guilty.', 'nv']] },
    { label: 'Side effect', icon: 'warn', sev: 'severe', rows: [['heart', 'First', 'treat the patient. Call the provider.', 'do'], ['phone', 'Then', 'call the study team right away. Even if you think it is not from the study.']] },
    { label: 'Privacy', icon: 'thlock', rows: [['thban', 'Don’t', 'look up charts for a project without approval.', 'nv'], ['check', 'Do', 'follow the approved plan and hospital policy.']] }
  ] };

  D.thwheel = { aim: '<b>Example goal:</b> night mouth care done for 9 of 10 patients on a ventilator.', bars: [{ label: 'start', v: 6 }, { label: 'turn 1', v: 7 }, { label: 'turn 2', v: 9 }], turns: [
    [['thpen', 'Plan', 'who, where, when. <b>Guess the result:</b> “A kit at the bedside gets us to 9.”'], ['check', 'Do', 'try it on <b>2 beds for 5 nights.</b> Write down what goes wrong.'], ['search', 'Study', '<b>compare with your guess.</b> 7, not 9. Kits ran out at 2 a.m.'], ['thwheel', 'Act', 'keep it, change it or drop it. <b>Change:</b> evening shift restocks.']],
    [['thpen', 'Plan', 'same idea + restock at 7 p.m. Guess: 9.'], ['check', 'Do', '4 beds, one week.'], ['search', 'Study', '9 of 10. As you guessed.'], ['thwheel', 'Act', '<b>keep it.</b> Teach all shifts, update the checklist, count again next month.']]
  ], done: '<b>Small test, quick look, next turn.</b> A miss is not a failure. It told you about the kits.' };

  D.nTabs = { tabs: [{ label: 'NNT calculator', icon: 'thpeople', show: ['thnnt'] }, { label: 'Read a result', icon: 'gauge', show: ['icpick@stats'] }] };
  D.thnnt = { a: 30, b: 20, aLabel: 'Usual care: get delirium', bLabel: 'New care: get delirium', note: 'NNT = how many to treat so that one is spared. Small is good. Round NNT up. Round harm down, to be careful (some sources round it up). Example numbers.' };
  D.stats = { cols: 2, items: [
    { label: 'p value', icon: 'gauge', art: F.figP(), rows: [['check', 'Says', 'if the treatment did nothing, <b>luck alone</b> would give a gap this big about 3 times in 100. Under 0.05 is the usual cut.'], ['thban', 'Not', 'how <b>big</b> the help is, or how sure we are that it works.', 'nv']] },
    { label: 'Confidence interval', icon: 'ruler', art: F.figCI(), rows: [['check', 'Says', 'the range where the true answer likely sits. <b>Narrow = more exact.</b>'], ['warn', 'Look', 'does it touch “no difference”? That is <b>1 for a ratio, 0 for a subtraction.</b> Then the benefit is not proven.', 'do']] },
    { label: 'SnNout', icon: 'thexit', art: F.figOut(), rows: [['check', 'Says', 'highly <b>Sen</b>sitive test, <b>N</b>egative: rules it <b>out.</b> A wide net misses few.'], ['info', 'Example', 'normal D-dimer when the clot risk is low.']] },
    { label: 'SpPin', icon: 'target', art: F.figIn(), rows: [['check', 'Says', 'highly <b>Sp</b>ecific test, <b>P</b>ositive: rules it <b>in.</b> Few false alarms.'], ['info', 'Example', 'a clot you can see on the CT scan.']] }
  ], note: 'SnNout and SpPin are memory aids. How likely the disease was before the test counts too.' };

  var TP = 'Clinical Inquiry';
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Professional Caring & Ethical Practice', icon: 'hand', items: ['C. ' + TP] }],
    source: 'Item name quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025). This part (20%) builds on the AACN Synergy Model: the patient’s needs decide which nurse skills matter most.'
  };
  D.quiz = [
    { tag: 'What first?', plan: [TP], q: 'On your unit, every patient is turned to the left at the start of rounds “because we always did it.” No one knows the reason. What should the nurse do first?',
      options: ['Stop doing it with her own patients today', 'Look up the policy and any studies on it', 'Ask the manager to ban it on the unit', 'Count how often it happens for 3 months'], answer: 1, why: 'Find out what is known before you change care. A ban or a private rule skips the proof. Counting may come later, as part of a small test.' },
    { tag: 'Strongest proof', plan: [TP], q: 'A unit council wants to prevent falls. Which source gives the strongest support for a new bundle?',
      options: ['A well-run trial at one large hospital', 'A review of many trials that all agree', 'A national expert group’s own opinion', 'A before-and-after count on the next unit'], answer: 1, why: 'Many trials with the same answer are the top level. One trial is good but can be luck. Opinion and one unit’s count are weaker.' },
    { tag: 'Study patient', plan: [TP], q: 'Mr. A joined a drug study two days ago. He is alert and says, “I don’t want to be in this anymore.” What is the best response?',
      options: ['“Let’s wait until your family is here to decide.”', '“The study needs you. Can you do one more day?”', '“You signed the form, so ask at the next visit.”', '“You can stop. I will call the study team now.”'], answer: 3, why: 'He may leave at any time without a reason, and his normal care goes on. The study team must know now, so they can stop safely.' },
    { tag: 'PDSA', plan: [TP], q: 'Nurses tried a new catheter checklist on four beds for one week. The week is over. What should they do next?',
      options: ['Compare the results with what they predicted', 'Start the checklist on every unit on Monday', 'Write the final policy and send it for approval', 'Run the same test again without any changes'], answer: 0, why: 'After Do comes Study. The result tells them to keep, change or drop the idea. Spreading it or writing policy comes after that.' },
    { tag: 'Read a result', plan: [TP], q: 'A study of a new mattress reports pressure injuries: relative risk 0.82, 95% confidence interval 0.60 to 1.12. How should the nurse read this?',
      options: ['It cuts pressure injuries by 82 percent', 'It is proven to work, since 0.82 is under 1', 'A clear benefit has not been shown yet', 'It is proven to have no effect at all'], answer: 2, why: 'The range crosses 1, so it includes “no difference.” That is not proof that it is useless. The study may have been too small.' },
    { tag: 'NNT', plan: [TP], q: 'In a trial, 12 of 100 patients with usual care got pneumonia, and 8 of 100 with the new care. How many must get the new care to spare one patient?',
      options: ['4 patients', '12 patients', '25 patients', '50 patients'], answer: 2, why: '12 − 8 = 4 fewer per 100. 100 ÷ 4 = 25. The 4 is the risk difference, not the NNT.' }
  ];
  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN Levels of Evidence. aacn.org.',
      'Peterson MH, Barnason S, Donnelly B, et al. Choosing the best evidence to guide clinical practice: application of AACN levels of evidence. Crit Care Nurse. 2014;34(2):58-68.',
      'American Association of Critical-Care Nurses. AACN Synergy Model for Patient Care. aacn.org.',
      'Office for Human Research Protections. Quality improvement activities FAQs. hhs.gov.',
      'Office for Human Research Protections. Guidance on withdrawal of subjects from research. 2010. hhs.gov.',
      '45 CFR part 46. Protection of human subjects. ecfr.gov.',
      'Institute for Healthcare Improvement. Model for Improvement. ihi.org.',
      'Wasserstein RL, Lazar NA. The ASA’s statement on p-values: context, process, and purpose. Am Stat. 2016;70(2):129-133.',
      'Altman DG. Confidence intervals for the number needed to treat. BMJ. 1998;317(7168):1309-1312. PMC1114210.',
      'Centre for Evidence-Based Medicine, University of Oxford. SpPin and SnNout. cebm.ox.ac.uk.',
      'Centre for Evidence-Based Medicine, University of Oxford. Number needed to treat (NNT). cebm.ox.ac.uk.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the two AACN web pages were read. All other sources: search extracts only. Sources differ on rounding harm; we round down, to be careful. Common teaching without a source opened: PICO, the test examples. All study results here are invented for practice. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow your IRB, your state’s law and your hospital’s policy.'
  };
  window.SHOCK_DATA = D;
})();
