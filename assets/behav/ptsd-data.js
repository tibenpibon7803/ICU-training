/*
 * Post-traumatic stress disorder (PTSD) — QUICK-format lesson (Behavioral and Psychosocial, test plan I.D.3g). Page data for ShockUI + RecoverUI (assets/behav/recover.js).
 * No graphic stories on purpose.
 *
 * SOURCES. [S] = abstract, web page excerpt or search summary ONLY. [T] = common bedside teaching, no source opened. NO source was read in full.
 *  [S] Four groups of signs, longer than 1 month; first two groups start after the event: National Center for PTSD, DSM-5 page. Words on the page are ours.
 *  [S] Acute stress disorder 3 days to 1 month: StatPearls. Delayed form, full picture first at 6 months or later: AMBOSS, Merck Manual.
 *  [S] ICU survivors: PTSD signs about 1 in 5, 48 studies (19.83%), 4-44% by study: Righy 2019. Risk: earlier mental illness, benzodiazepines, frightening early memories: Parker 2015.
 *  [S] Delusional memories linked with PTSD signs at 3 and 12 months, 426 patients; linked with delirium and longer stay (Intensive Care Med 2025). Whether real memories protect is not settled (Jones 2001, 45 patients: yes; others no).
 *  [S] Trauma-informed approach, six ideas: safety, trust, peers, working together, choice, culture: SAMHSA 2014. In the ICU: 2021 paper (PMC8530852).
 *      "Ask, tell, choose" is OUR short form. [T] permission before touch, come from the front, stop signal.
 *  [L] Mitts tied, used with wrist straps or not removable by the patient = restraint: restr-data.js. Masks on both; no mask on the patient = face turned away and site shielded per policy: cvc-data.js.
 *      [S] Mask first, head turn if not tolerated: nursing school dressing checklists (search summary).
 *  [S] Grounding with the five senses, name, place, date: patient-group pages. No firm clinical guideline. [T] do not grab, step back, lights up.
 *  [S] Medicines: VA/DoD 2023: paroxetine, sertraline or venlafaxine recommended; benzodiazepines recommended against; prazosin suggested for nightmares only (weak, low-quality evidence). Talk therapy first [T].
 *  [S] Prazosin trial, 304 veterans, 26 weeks: no better than placebo for dreams or sleep: Raskind 2018. [T] first-dose BP drop.
 *  [S] Benzodiazepines do not prevent PTSD and may raise the risk: 18 studies, 5,236 people: Guina 2015.
 *  [S] Diary: no fewer PTSD signs, 657 patients (2019).
 *  [S] ICU nurses with PTSD signs 24% (54/230) vs 14% (17/121) of general nurses: 2007 study, one city. Severe burnout in up to a third of ICU nurses in one study; call to action 2016.
 *      "Second victim": Wu 2000, Scott 2009; first support comes from colleagues on the unit.   [T] 988, press 1 for veterans.
 * PATIENTS (fictional): Mr. V 67 (he), Ms. N 34 (she); quiz: Mr. R, Ms. Q, Mr. L, Ms. T; nurse Dana.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', PICS = 'pics.html', REST = '../skills/restraints-safety.html', MOOD = 'mood-disorders.html';

  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3g. PTSD' }],
    end: 'Done with PTSD?',
    next: { pre: 'Next', label: 'Self-harm', href: 'self-harm.html' },
    endLinks: [{ label: 'PICS', href: PICS, icon: 'brain' }]
  };
  D.page = {
    title: 'Post-traumatic stress disorder (PTSD)',
    lead: 'The danger is over. The body does not believe it. Your room can help or hurt.',
    eyebrow: 'CCRN test plan · Behavioral 3g',
    format: { type: 'quick', min: 8 },
    hero: ['#1b2440', '#47508f', '#ffd43b'],
    chips: ['Signs over 1 month? Think PTSD', 'Ask before you touch', 'Flashback: don’t grab'],
    sections: [
      { id: 'what', nav: 'What it is', title: 'Key picture: four groups of signs', components: ['rcpick@four', 'rctime'] },
      { id: 'room', nav: 'The room', title: 'What sets it off in this room?', components: ['rcfix'] },
      { id: 'talk', nav: 'Words', title: 'Ask, tell, choose', components: ['rctalk'] },
      { id: 'care', nav: 'Medicines, memories', title: 'Medicines and memories', components: ['rcpick@meds'] },
      { id: 'staff', nav: 'You', title: 'And you?', components: ['rcpick@you'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };
  var TP = { t: 'Post-traumatic stress disorder (PTSD)', b: 'conduct behavioral therapeutic interventions', e: 'respond to behavioral emergencies (e.g., nonviolent crisis intervention, de-escalation techniques)' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['g. ' + TP.t] }, { label: 'Nursing actions', icon: 'check', items: [TP.b, TP.e] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  D.four = {
    art: 'clusters', start: 'back',
    items: [
      { id: 'back', label: 'It comes back', sev: 'severe', rows: [['eye', 'In your bed', 'nightmares, flashbacks, sweating at a smell or sound.']] },
      { id: 'away', label: 'Stays away', sev: 'severe', rows: [['eye', 'In your bed', 'refuses the mask or a scan, changes the subject, wants to leave.']] },
      { id: 'dark', label: 'Mood is dark', sev: 'severe', rows: [['eye', 'In your bed', 'guilt, shame, no joy, no trust, feels far from everyone.']] },
      { id: 'guard', label: 'On guard', sev: 'severe', rows: [['eye', 'In your bed', 'jumps, no sleep, angry fast, watches the door.']] }
    ],
    note: 'Anyone can have it: crash, assault, combat, disaster, <b>or a stay in the ICU (about 1 in 5 survivors have signs)</b>. Most people after trauma recover. Don’t guess the story.'
  };
  D.rctime = {
    start: 1,
    stops: [
      { label: 'Days 0–2', sev: 'mild', head: 'Early stress', rows: [['info', 'Means', 'shock, poor sleep. Often normal. Safety, rest, family.']] },
      { label: 'Day 3–1 month', sev: 'severe', head: 'Acute stress disorder', rows: [['info', 'Means', 'the same kind of signs, but <b>under 1 month</b>. Tell the team.']] },
      { label: 'Over 1 month', sev: 'critical', head: 'PTSD', rows: [['info', 'Means', 'signs last <b>over 1 month</b> and harm daily life. The full picture can also come after 6 months or more.']] }
    ]
  };

  D.rcfix = {
    art: 'room', count: 'triggers softened',
    items: [
      { id: 'alarm', label: 'Alarms', rows: [['bolt', 'May feel like', 'danger, again and again.']], btn: 'Quiet the noise', done: 'Fix the cause fast, set limits per policy, say what the sound means.' },
      { id: 'dark', label: 'Dark room', rows: [['rcmoon', 'May feel like', 'not knowing where he is.']], btn: 'Leave a light', done: 'Small light, clock in view. Ask: door open or closed?' },
      { id: 'mask', label: 'Mask on face', rows: [['lungs', 'May feel like', 'being smothered.']], btn: 'Give him control', done: 'Show it first, let him hold it, agree on breaks if oxygen allows.' },
      { id: 'tie', label: 'Tied hands', rows: [['rclock', 'May feel like', 'being trapped. Linked with later PTSD.']], btn: 'Look for another way', done: 'A sitter, hide the lines, lines out early. Loose mitts only if he can pull them off himself. See <a href="' + REST + '">Restraints</a>.' },
      { id: 'touch', label: 'Sudden touch', rows: [['hand', 'May feel like', 'an attack, above all in sleep.']], btn: 'Ask, then touch', done: 'Voice first, name, reason, wait for yes. Wake from the foot of the bed.' },
      { id: 'behind', label: 'From behind', rows: [['user', 'May feel like', 'someone creeping up.']], btn: 'Come from the front', done: 'Knock, stand where he sees you, fewer people, door not blocked.' }
    ],
    end: '<b>Same care, calmer room.</b> Best question: “Is there anything about your care that is hard for you?”'
  };

  D.rctalk = {
    meter: 'Feels safe',
    scenes: [
      { tab: 'Before care', who: 'Mr. V, 67.', look: 'Has PTSD, needs a new dressing on his neck line. You don’t need the details.', trust: 30, skin: '#b77f56', hair: '#8a8f96',
        turns: [
          { say: 'Don’t come up behind me.', opts: [
            { t: '“It’s only me. Relax, you are safe here.”', why: 'You feel safe. He does not, yet.' },
            { t: '“Why is that? What happened to you back then?”', why: 'He owes nobody the story.' },
            { t: '“Thank you. I’ll stay in front and say my name.”', ok: 1, tag: 'Ask', why: 'You believe him and act on it.' }] },
          { say: 'So what are you going to do?', opts: [
            { t: '“New dressing on your neck. Ten minutes, cold wipe.”', ok: 1, tag: 'Tell', why: 'What, how long, how it feels. No surprises.' },
            { t: '“Just a small thing. Please hold still until it is done.”', why: 'Vague words raise fear.' },
            { t: '“Nothing bad. Close your eyes and it’s over.”', why: 'Closed eyes take away his control.' }] },
          { say: 'I can’t have things on my face.', opts: [
            { t: '“It is policy. Everyone wears the mask for this.”', why: 'True or not, it is a fight now.' },
            { t: '“Mask, or head turned away? Lift a finger to pause.”', ok: 1, tag: 'Choose', why: 'Two choices and a stop signal. You still wear your mask. If he has none, he turns away and you shield the site, per policy.' },
            { t: '“Then we skip the dressing for today.”', why: 'Now he is at risk of infection.' }] },
          { say: 'That was OK. Will the next one know?', opts: [
            { t: '“You can tell them at seven.”', why: 'He should not have to start again each shift.' },
            { t: '“I’ll tell everyone what you went through.”', why: 'Share what helps, not his history.' },
            { t: '“May I write down what helps you?”', ok: 1, tag: 'Pass it on', why: 'Triggers and what helps go in the care plan, with his OK.' }] }
        ],
        end: 'Care plan: “From the front. Say each step. No mask on him: turns head, shield the site. Nurse wears a mask. Light on.” <b>Three words: ask, tell, choose.</b>' },
      { tab: 'Flashback', who: 'Ms. N, 34.', look: '03:00. She shouts and pulls back. Eyes open, but she does not see you.', trust: 10, skin: '#e3b68f', hair: '#5a3a22',
        turns: [
          { cue: 'Shouting, arms up.', say: 'Get away!', opts: [
            { t: 'Hold her arms so that no line comes out', why: 'Grabbing can feel like the attack. She will fight harder.' },
            { t: 'Step back, lights up, say your name', ok: 1, tag: 'Space and light', why: 'Stay in view, hands open, one voice. Watch the lines.' },
            { t: 'Give the PRN sedative straight away', why: 'Talk first. A drug may be needed later, per order.' }] },
          { cue: 'Fast breathing, looking around.', opts: [
            { t: '“You’re in the hospital. It’s Tuesday. I’m Sam.”', ok: 1, tag: 'Here and now', why: 'Place, day, name. Short, slow, again.' },
            { t: '“Calm down. It’s not real. It’s all in your head.”', why: 'To her it is real.' },
            { t: '“Tell me what you see. Go through all of it.”', why: 'That pulls her deeper in.' }] },
          { say: 'Where... where am I?', opts: [
            { t: 'Pat her shoulder and tell her that all is fine now', why: 'Not yet. Ask before you touch.' },
            { t: 'Lights off so that she can sleep again', why: 'Dark and alone can bring it back.' },
            { t: '“Feel the bed under you. Name three things you see.”', ok: 1, tag: 'Ground', why: 'The senses bring her back to the room.' }] },
          { say: 'I’m so ashamed.', opts: [
            { t: '“This can happen. What would help right now?”', ok: 1, tag: 'Choice', why: 'No shame. She picks: water, light, a call, company.' },
            { t: '“It’s fine, but please don’t wake the others.”', why: 'More shame.' },
            { t: '“We’ll talk to a doctor about you tomorrow.”', why: 'Tell her what you will report and why, with her.' }] }
        ],
        end: 'She keeps the light on. <b>Now check the body:</b> SpO₂, glucose, pain, delirium, withdrawal. Then chart the trigger and what helped.' }
    ],
    note: 'Airway or a vital line about to go? Call for help and protect it with the least force, per policy.'
  };

  D.meds = {
    cols: 3, start: 'home',
    items: [
      { id: 'home', label: 'Home drugs', icon: 'pill', sev: 'info', rows: [['check', 'Do', 'restart sertraline, paroxetine or venlafaxine early, per order. A sudden stop makes people sick. <a href="' + MOOD + '#drugs">More</a>', 'do']] },
      { id: 'benzo', label: 'Benzo', icon: 'rcban', sev: 'critical', head: 'Not to prevent or treat PTSD', rows: [['x', 'Know', 'the 2023 VA/DoD guideline says no. Given early, it may even raise the risk.', 'nv'], ['warn', 'But', 'takes one daily at home, or alcohol withdrawal? Do not stop suddenly. Call.']] },
      { id: 'praz', label: 'Prazosin', icon: 'rcmoon', sev: 'moderate', head: 'For nightmares: mixed proof', rows: [['info', 'Know', 'a trial of 304 veterans: no better than placebo. The guideline still suggests it for nightmares.'], ['gauge', 'Watch', 'BP drops, most with the first dose or after a gap. Check BP, help the patient stand.', 'do']] },
      { id: 'mem', label: 'ICU memories', icon: 'rccloud', sev: 'severe', head: '“They tried to kill me here”', rows: [['info', 'Know', 'delirium memories feel real and can stay for months.'], ['rcsay', 'Say', '“That sounds terrifying. Many patients have that. May I tell you what happened?”', 'do']] },
      { id: 'diary', label: 'Diary', icon: 'book', sev: 'info', rows: [['book', 'Use', 'fills the gaps when the patient is ready. It did not prevent PTSD in a large trial. <a href="' + PICS + '#home">PICS</a>']] },
      { id: 'refer', label: 'Refer', icon: 'phone', sev: 'info', rows: [['phone', 'Do', 'tell the team, ask for psychiatry or psychology. Talk therapy works best. VA for veterans.', 'do'], ['hand', 'Ask', 'about suicide, plainly. In the US: 988, veterans press 1.', 'do']] }
    ]
  };

  D.you = {
    cols: 4, start: 'second',
    items: [
      { id: 'second', label: 'After an error', icon: 'warn', sev: 'severe', head: 'The “second victim”', rows: [['eye', 'Feels like', 'replaying it, guilt, no sleep, “I should quit.”'], ['rcsay', 'Say', '“Are you OK? I’m here.” The first help is a colleague.', 'do']] },
      { id: 'burn', label: 'Burnout', icon: 'flame', sev: 'severe', rows: [['eye', 'Feels like', 'empty, cold to patients, “nothing I do matters.”'], ['info', 'Know', 'it is a work problem too: staffing, breaks, say in decisions.']] },
      { id: 'ptsd', label: 'PTSD', icon: 'bolt', sev: 'severe', rows: [['info', 'Know', 'one study: about 1 in 4 ICU nurses had signs. Not weakness.'], ['eye', 'Over a month?', 'bad dreams, dread of one room, jumpy. Get help.', 'do']] },
      { id: 'help', label: 'Get help', icon: 'hand', sev: 'normal', rows: [['check', 'Do', 'tell one person today. Peer support, debrief, employee assistance, own doctor.', 'do'], ['phone', 'Now', '988, call or text, day and night.', 'do']] }
    ]
  };

  D.quiz = [
    { tag: 'Name it', plan: [TP.t], q: 'Mr. R survived a crash 12 days ago. He has nightmares, avoids talk of it, feels numb and jumps at noise. Which term fits now?',
      options: ['Post-traumatic stress disorder', 'Generalized anxiety disorder', 'Acute stress disorder', 'Hypoactive delirium'], answer: 2,
      why: 'The signs are similar, but time decides: 3 days to 1 month is acute stress disorder. Over 1 month it can be PTSD.' },
    { tag: 'Flashback', plan: [TP.t, TP.e], q: 'Ms. Q wakes up screaming, does not know the nurse and pushes the air. Her lines are safe. What should the nurse do FIRST?',
      options: ['Give space, turn up the light, say name and place', 'Hold her hands firmly until the shouting stops', 'Ask her to describe what she sees in detail', 'Call security to the bedside before speaking'], answer: 0,
      why: 'Space, light and a calm voice bring her back to now. Holding can feel like an attack. Details can pull her deeper.' },
    { tag: 'Trauma-informed', plan: [TP.t, TP.b], q: 'Mr. L has PTSD and needs a Foley. Which approach is best?',
      options: ['Do it quickly while he is distracted by the TV', 'Ask what happened to him before you start', 'Have four people there in case he resists', 'Explain each step, offer choices and a stop signal'], answer: 3,
      why: 'Ask, tell, choose. Control lowers fear. He does not need to tell his story, and a crowd or a surprise can be a trigger.' },
    { tag: 'Medicines', plan: [TP.t], q: 'A family asks for “something like Ativan every night” so that Ms. T does not get PTSD from the ICU. What is the BEST answer?',
      options: ['“Good idea. I will ask for a nightly dose.”', '“It does not prevent PTSD and can add delirium.”', '“She can have it once the breathing tube is out.”', '“Only if she already had PTSD before the ICU.”'], answer: 1,
      why: 'Benzodiazepines do not prevent PTSD, may raise the risk and are linked with delirium. Light sedation, sleep, family and honest talk are better.' },
    { tag: 'Colleague', plan: [TP.t], q: 'Nurse Dana made a drug error last week. She cannot sleep and says, “I should not be a nurse.” What helps most right now?',
      options: ['Tell her that everyone makes mistakes', 'Avoid the subject so she can forget it', 'Ask how she is, listen, connect her to peer support', 'Suggest that she takes extra shifts to rebuild trust'], answer: 2,
      why: 'Support starts with a colleague who asks and listens, then a peer program. Worry about her safety? Ask directly and get help now.' }
  ];

  D.refs = {
    list: [
      'National Center for PTSD. PTSD and DSM-5. US Department of Veterans Affairs. ptsd.va.gov.',
      'Department of Veterans Affairs, Department of Defense. VA/DoD Clinical Practice Guideline for Management of Posttraumatic Stress Disorder and Acute Stress Disorder. 2023.',
      'Raskind MA, et al. Trial of prazosin for post-traumatic stress disorder in military veterans. N Engl J Med. 2018;378(6):507-517.',
      'Guina J, et al. Benzodiazepines for PTSD: a systematic review and meta-analysis. J Psychiatr Pract. 2015. PMID 26164054.',
      'Righy C, et al. Prevalence of post-traumatic stress disorder symptoms in adult critical care survivors: a systematic review and meta-analysis. Crit Care. 2019. doi:10.1186/s13054-019-2489-3',
      'Parker AM, et al. Posttraumatic stress disorder in critical illness survivors: a metaanalysis. Crit Care Med. 2015. PMID 25654178.',
      'Jones C, et al. Memory, delusions, and the development of acute posttraumatic stress disorder-related symptoms after intensive care. Crit Care Med. 2001. PMID 11373423.',
      'Garrouste-Orgeas M, et al. Effect of an ICU diary on posttraumatic stress disorder symptoms among patients receiving mechanical ventilation. JAMA. 2019. doi:10.1001/jama.2019.9058',
      'Substance Abuse and Mental Health Services Administration. SAMHSA’s Concept of Trauma and Guidance for a Trauma-Informed Approach. 2014.',
      'Increased prevalence of post-traumatic stress disorder symptoms in critical care nurses. 2007. PMID 17185650.',
      'Moss M, et al. An official Critical Care Societies Collaborative statement: burnout syndrome in critical care health care professionals. Crit Care Med. 2016;44(7):1414-1421.',
      'Scott SD, et al. The natural history of recovery for the healthcare provider “second victim” after adverse patient events. Qual Saf Health Care. 2009;18:325-330.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts, web page excerpts and search summaries only; nothing was read in full. PTSD in ICU survivors ranges from about 4% to 44% by study. Grounding and “do not grab” are common teaching without a firm clinical guideline. “Ask, tell, choose” is our own short form. The nurse numbers come from one 2007 study.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders and your behavioral emergency policy. In danger now, in the US: call or text 988.'
  };
  window.SHOCK_DATA = D;
})();
