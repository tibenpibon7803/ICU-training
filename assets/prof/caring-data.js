/*
 * Caring Practices — STANDARD-format lesson (Professional Caring and Ethical Practice, test plan II.B). Page data for ShockUI (exam, quiz) + LessonUI (case)
 * + IcpUI icpick (assets/skills/icp.js) + HaiUI hatabs, hadecide (assets/multi/hai.js) + VoiceUI voroom, voboard, vochange, votalk (assets/prof/voice.js) + CalmUI drawings.
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract, news page or search extract only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  CARING    [F] AACN Synergy Model PDF: caring practices = compassionate, healing surroundings, vigilance, engagement, responding; level 5 = foresees change and hazards, safe through transitions. Page wording is ours.
 *  ROOM      [S] glasses, hearing aids, light, sleep, orientation: ICU delirium guidance [L] delirium-data.js. [S] communication boards: ten Hoorn 2016. [T] name on the board, curtain, seat height; bed rail back up after a visit.
 *  FAMILY    [S] needs in five groups (information, assurance, closeness, support, comfort): Critical Care Family Needs Inventory, review Scott 2019. Page shows three.
 *            [S] open visiting as the default (low certainty), family offered a place on rounds and in care (low and very low certainty): SCCM 2024 guideline abstract. [F] AACN newsroom 2016: no limits except the patient's wish and condition; 103 family members, families more satisfied.
 *            [L] more visiting did not lower delirium (Rosa 2019, delirium-data.js).
 *  CODE      [F, public part] AACN practice alert 2023, reviewed September 16, 2026: family presence is a recognized nursing intervention, helps families, has not interfered with care. The full alert needs a login and was not read.
 *            [S] AHA 2025 ethics section: recommended in most situations. ERC 2025: name one team member to support the family. [S] 570 relatives, France, arrests outside the hospital: fewer stress symptoms at 90 days when offered to watch (adjusted OR 1.7 for the control group), CPR itself not affected: Jabre 2013, from summaries.
 *            [T] what the support person says; when to step out; nobody touches the patient on “clear” (defibrillation safety).
 *  NO VOICE  [F] ten Hoorn 2016 (PMC5070186), abstract and introduction read: boards improve communication and satisfaction but take time; combine methods; evidence limited. [T] row first, then tile (partner-assisted scanning); one clear yes signal; airway check first.
 *  CHANGE    [S] nurses' worry can come before vital signs change (surgical ward, 2018; DENWIS 2017). The table of Mr. Novak is a story; alarm limits HR 120, RR 30 belong to the story.
 *  TALKS     [S] private room, sit, warning, plain words, silence: SPIKES, AAFP 2018. The provider gives new results; the nurse stays [T]. [S] regular family meetings: SCCM 2024.
 *  DIGNITY   [S] "Get to Know Me" boards: 38 patients and 60 family members, nearly all felt the person was seen (Mayo Clinic, 2023).
 *  SELF      [F] AACN moral distress page: tell burnout, compassion fatigue and moral distress apart. [S] compassion fatigue highest in ICU nurses: meta-analysis 2021 (79 studies, 28,509 nurses). [F, in part] scoping review 2025 (PMC12723723): authors define it differently.
 *            [L] 988: call or text (behavioral pages).
 * PATIENTS (fictional): the man in the room; board: Mr. Vance, Mr. Osei, Mr. Lund; Mr. Novak 67 (change); Mr. Reyes and his daughter, Mrs. Boone (talks); Mr. Hale 58 and Nina (case).
 *   Quiz: Mrs. Ames, Mr. Bauer, Ms. Cruz 47, Mr. Doyle 63, Mr. Ellis 52, Mrs. Ford, Mr. Grant 36, Nurse Hart.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#professional', AGG = '../behavioral/aggression-violence.html', PAL = '../multisystem/palliative-care.html', EOL = '../multisystem/end-of-life.html', SLEEP = '../multisystem/sleep-disruption.html', DEL = '../behavioral/delirium.html', PICS = '../behavioral/pics.html', ADV = 'advocacy-moral-agency.html', RRT = '../skills/rapid-response-sepsis.html';
  D.backnav = {
    back: { label: 'Professional', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Professional', href: LIST }, { label: 'B. Caring Practices' }],
    end: 'Done with caring practices?',
    next: { pre: 'Next', label: 'Clinical inquiry', href: 'clinical-inquiry.html' },
    endLinks: [{ label: 'End of life', href: EOL, icon: 'heart' }]
  };
  D.page = {
    title: 'Caring Practices',
    lead: 'See the person. Keep the family close. Catch trouble early.',
    eyebrow: 'CCRN test plan · Professional B',
    format: { type: 'standard', min: 22 },
    hero: ['#3a1f4d', '#7a3b69', '#ffc9a3'],
    chips: ['Presence', 'Comfort', 'Vigilance'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: from scary to healing', components: ['voroom'] },
      { id: 'family', nav: 'Family', title: 'Family is part of the care', components: ['hatabs@famTabs', 'icpick@doors', 'icpick@code', 'hadecide'] },
      { id: 'voice', nav: 'No voice', title: 'Give the silent patient a voice', components: ['voboard'] },
      { id: 'change', nav: 'Catch it early', title: 'Vigilance: catch it before the alarm', components: ['hatabs@chTabs', 'vochange', 'icpick@safe'] },
      { id: 'dignity', nav: 'Dignity', title: 'Dignity and comfort', components: ['hatabs@digTabs', 'hadecide@dig', 'icpick@comf'] },
      { id: 'talk', nav: 'Hard talks', title: 'Two hard talks', components: ['votalk'] },
      { id: 'you', nav: 'And you?', title: 'Who takes care of you?', components: ['icpick@self'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: Mr. Hale and Nina', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.voroom = {
    start: 'He woke up here and can’t speak. <b>Tap all eight dots</b> and watch his face.',
    items: [
      { id: 'alarm', x: 239, y: 84, label: 'Quiet the alarm', why: 'Look at <b>him</b> first, then fix the cause. Set limits that fit him, per policy. Tell him what the noise was.' },
      { id: 'light', x: 190, y: 26, label: 'Soften the light', why: 'Bright by day, dark by night. A lamp instead of the ceiling light. <a href="' + SLEEP + '">Sleep</a>' },
      { id: 'name', x: 125, y: 84, label: 'Your name, the day', why: '“I’m Rosa, your nurse until seven.” Say it <b>every time</b> you come in.' },
      { id: 'window', x: 47, y: 104, label: 'Open the blinds', why: 'Daylight tells his body that it is day.' },
      { id: 'glasses', x: 258, y: 158, label: 'Glasses on', why: 'A blurry room is a scary room. Hearing aids too. <a href="' + DEL + '">Delirium</a>' },
      { id: 'curtain', x: 310, y: 182, label: 'Close the curtain', why: 'Before you uncover him, not after. Knock, even if there is no door.' },
      { id: 'family', x: 34, y: 158, label: 'Bring the chair close', why: 'Ask him first. Then show her where she can touch him safely.' },
      { id: 'board', x: 192, y: 238, label: 'Give him a board', why: 'Now he can “talk.” Call light in his hand, one he can press.' }
    ],
    done: '<b>Same illness, same machines, different room.</b> None of it needed an order.'
  };

  D.famTabs = { tabs: [{ label: 'Open doors', icon: 'home', show: ['icpick@doors'] }, { label: 'At a code', icon: 'bolt', show: ['icpick@code'] }, { label: 'What they need', icon: 'heart', show: ['hadecide'] }] };
  D.doors = { cols: 3, start: 0, items: [
    { label: 'Visits', icon: 'clock', rows: [['check', 'Rule', '<b>the patient decides who comes.</b> Open visits are the starting point; pause them for a reason, not for the clock.', 'do'], ['vofamily', 'Family', 'is whoever the patient says it is.'], ['volock', 'Limits', 'he says no, safety, infection rules, a procedure. Say why and for how long.']] },
    { label: 'Rounds', icon: 'voteam', rows: [['votalk', 'Offer', '“Would you like to be there at ten? You know him best.”', 'do'], ['info', 'After', 'ask what they heard. Translate it into plain words.']] },
    { label: 'Helping', icon: 'hand', rows: [['hand', 'They can', 'lotion on his hands, mouth swab, photos, music, reading aloud.'], ['check', 'Do', 'show it once, stay for the first time. <b>Offer, never expect.</b>', 'do']] }
  ], note: 'Experts recommend open visiting as the default (SCCM 2024), though the evidence is still weak.' };
  D.code = { cols: 3, start: 1, items: [
    { label: 'Before', icon: 'votalk', rows: [['votalk', 'Ask', '“You can stay or wait outside. Both are fine.” Would the patient want it?', 'do'], ['user', 'Name one', 'trained <b>support person</b> with no other job in the code.'], ['info', 'Say', 'what they will see: people, noise, chest compressions.']] },
    { label: 'During', icon: 'bolt', sev: 'critical', rows: [['user', 'Never alone', 'the support person stays next to them, all the time.', 'do'], ['votalk', 'Say', '“They are pressing on his heart to move the blood. You can hold his foot when the team says it’s OK. <b>If you hear “clear,” let go and step back.</b>”'], ['voban', 'Step out', 'if they faint, get in the way or want to go. Walk with them.', 'nv']] },
    { label: 'After', icon: 'heart', rows: [['vochair', 'Sit', 'quiet room, the doctor comes, plain words, time with him.', 'do'], ['vofamily', 'Later', 'chaplain, a phone number, a follow-up call. Team debrief too. <a href="' + EOL + '#after">After a death</a>']] }
  ], note: 'AACN and the 2025 AHA guidelines support it. In a study of 570 relatives (arrests outside the hospital), those offered to stay had fewer stress symptoms 3 months later. CPR was not disturbed. Follow your policy.' };
  D.hadecide = {
    title: 'Hear the need behind the words', opts: [{ id: 'i', label: 'Information', icon: 'info' }, { id: 'h', label: 'Hope', icon: 'star' }, { id: 'c', label: 'Closeness', icon: 'heart' }],
    items: [
      { cue: '“What is that machine doing?”', ans: 'i', why: 'One plain sentence: “It breathes for him while his lungs rest.”' },
      { cue: '“May I touch him, with all those tubes?”', ans: 'c', why: 'Lower the rail, show the safe spot, move the chair. Rail back up after the visit.' },
      { cue: '“Was there anything good today?”', ans: 'h', why: 'Give <b>honest</b> hope: “He opened his eyes to his name.” Never a promise.' },
      { cue: '“Will you call me tonight if something changes?”', ans: 'i', why: 'Agree on when, who and which number. Then do it.' },
      { cue: '“If I go home, he’ll be all alone.”', ans: 'c', why: '“I’m here all night. Leave me a photo, and call at any hour.”' },
      { cue: '“Are they giving up on him?”', ans: 'h', why: 'They need to know that he still matters. Say what is being done for him, and bring the doctor.' }
    ],
    done: '<b>They also need support, food and rest.</b> Ask, “Who is looking after you?” Some struggle for months. <a href="' + PICS + '">PICS, family too</a>'
  };

  D.voboard = {
    rows: [
      { label: 'Body', tiles: [{ label: 'Pain', icon: 'bolt' }, { label: 'Can’t breathe', icon: 'lungs' }, { label: 'Suction me', icon: 'vosuck' }] },
      { label: 'Comfort', tiles: [{ label: 'Thirsty', icon: 'vocup' }, { label: 'Hot or cold', icon: 'thermo' }, { label: 'Toilet', icon: 'votoilet' }] },
      { label: 'Mind', tiles: [{ label: 'I’m afraid', icon: 'vofear' }, { label: 'What happened?', icon: 'voask' }, { label: 'My family', icon: 'vofamily' }] }
    ],
    rounds: [
      { who: '<b>Mr. Vance</b> frowns and points to his tube. Tube and SpO₂ are checked: fine. “Squeeze once for yes, close your eyes for no.”', at: [0, 2], fig: { eyes: 'open', brow: 'worry', mouth: 'flat', aL: 'rest', aR: 'reach', tone: 1, hair: '#3a2c22', alt: 'Man with a breathing tube, looking worried' }, found: '<b>Listen to the lungs, suction if needed.</b> Thank him for telling you.' },
      { who: '<b>Mr. Osei</b> keeps lifting his blanket. Sedation up? Ask him first.', at: [1, 2], fig: { eyes: 'open', brow: 'worry', mouth: 'flat', aL: 'rest', aR: 'fidget', tone: 2, hair: '#1f1712', alt: 'Man with a breathing tube, one hand restless' }, found: '<b>He was not “agitated.” He needed the toilet.</b> No drug fixes that.' },
      { who: '<b>Mr. Lund</b> stares at the ceiling. A tear runs down.', at: [2, 1], fig: { eyes: 'open', brow: 'worry', mouth: 'flat', aL: 'rest', aR: 'rest', tone: 0, hair: '#cfd4da', alt: 'Older man with a breathing tube, sad face' }, found: '“You had pneumonia. A machine is helping you breathe. The tube takes your voice, and <b>your voice should come back</b> when it’s out. Your son was here at noon.”' }
    ],
    done: '<b>Three short talks, no extra sedation.</b> Eye level, glasses on, one question at a time, wait ten seconds. Offer pen and paper, a tablet, an interpreter. Boards help, but they take time. Write his yes signal at the bed for the next shift.'
  };

  D.chTabs = { tabs: [{ label: 'What changed?', icon: 'eye', show: ['vochange'] }, { label: 'Safe passage', icon: 'voshield', show: ['icpick@safe'] }] };
  D.vochange = {
    who: '<b>Mr. Novak, 67,</b> two days after bowel surgery. <b>No alarm has gone off</b> (limits: HR 120, RR 30). Tap what worries you.',
    t: ['14:00', '16:00'],
    figs: [{ eyes: 'open', brow: 'calm', mouth: 'smile', aL: 'rest', aR: 'rest', tone: 0, hair: '#8a6b4a', alt: 'At 14:00: calm, smiling' }, { eyes: 'half', brow: 'worry', mouth: 'flat', aL: 'rest', aR: 'fidget', tone: 0, hair: '#8a6b4a', alt: 'At 16:00: eyes half closed, hand picking at the sheet' }],
    rows: [
      { label: 'Breaths', a: '16', b: '26', bad: 1, why: '<b>Often the first sign.</b> Count it yourself for a full minute.' },
      { label: 'SpO₂', a: '96%', b: '95%', why: 'Almost the same. A normal SpO₂ doesn’t mean he is fine: he is working harder for it.' },
      { label: 'Heart rate', a: '84', b: '112', bad: 1, why: 'Under the alarm limit, but <b>28 beats up in two hours</b>.' },
      { label: 'BP', a: '124/70', b: '118/68', why: 'Still fine. BP falls <b>late</b>. Don’t wait for it.' },
      { label: 'Urine', a: '55 mL/h', b: '20 mL/h', bad: 1, why: 'The kidneys feel it early.' },
      { label: 'His wife says', a: '“Tired”', b: '“Not himself”', bad: 1, why: '<b>She knows his normal.</b> Take it as a finding, not as nerves.' }
    ],
    done: '<b>Four small signs make one big one.</b> Call now: “I’m worried. Here is what changed since 14:00.” Think bleeding, leak, sepsis. <a href="' + RRT + '">Rapid response</a>'
  };
  D.safe = { cols: 3, start: 0, items: [
    { label: 'Before', icon: 'eye', rows: [['voask', 'Ask yourself', '“What could go wrong in the next hour? What will I need?”', 'do'], ['check', 'Set up', 'suction works, airway bag at the bed, lines labeled, alarms on and set for <b>him</b>.']] },
    { label: 'With him', icon: 'heart', rows: [['clock', 'Presence', '<b>two minutes sitting</b> can feel longer than ten standing. Phone away, eyes on him.'], ['votalk', 'Say', 'what you will do, how it will feel, when it ends.', 'do']] },
    { label: 'On the move', icon: 'right', rows: [['bed', 'Trips', 'you go with him to CT. Pain medicine <b>before</b>, blanket on, family told.'], ['votalk', 'Handoff', 'add the person: “Call him Joe. His wife comes at six. He hates the mask.”', 'do']] }
  ] };

  D.digTabs = { tabs: [{ label: 'Kept or lost?', icon: 'user', show: ['hadecide@dig'] }, { label: 'Comfort board', icon: 'heart', show: ['icpick@comf'] }] };
  D.dig = {
    title: 'Dignity: kept or lost?', opts: [{ id: 'k', label: 'Kept', icon: 'heart' }, { id: 'l', label: 'Lost', icon: 'x' }],
    items: [
      { cue: '“The stroke in 4 needs a CT.”', ans: 'l', why: 'Better: <b>“Mr. Ames in 4 needs a CT.”</b>' },
      { cue: 'She is in a coma. You say, “I’m going to turn you to the left now.”', ans: 'k', why: 'Talk to her as if she hears you. She may.' },
      { cue: 'Two nurses talk about their weekend across him during his bath.', ans: 'l', why: 'Talk <b>to him</b>, or about him with him.' },
      { cue: '“What do you like to be called?”', ans: 'k', why: 'Then use it, and write it on the board. “Sweetie” is not his name.' },
      { cue: 'You wash one part at a time and keep the rest covered.', ans: 'k', why: 'Warm, private, unhurried. Ask before you touch.' },
      { cue: '“He’s a feeder, and he’s noncompliant.”', ans: 'l', why: 'Better: <b>“He needs help with meals, and he said no to the pills.”</b>' }
    ],
    done: '<b>Ask the family:</b> “Tell me about him.” In one study with a “get to know me” board, nearly all patients and families felt the person was seen.'
  };
  D.comf = { cols: 3, start: 0, items: [
    { label: 'Pain', icon: 'bolt', rows: [['check', 'First', 'treat it per order, <b>before</b> the turn or the dressing.', 'do'], ['hand', 'Add', 'pillow, position, ice or warmth if allowed. Comfort care adds to medicine; it doesn’t replace it.']] },
    { label: 'Dry mouth', icon: 'vocup', rows: [['drop', 'Do', 'moist swabs, lip balm, mouth care on a schedule.', 'do'], ['warn', 'Ice chips', 'only if swallowing is safe and it is ordered.']] },
    { label: 'Sleep', icon: 'clock', rows: [['check', 'Do', 'one visit, many tasks. Lights and voices down. <a href="' + SLEEP + '">Night plan</a>', 'do']] },
    { label: 'Fear', icon: 'vofear', rows: [['votalk', 'Say', '“You are safe. I’m next to you. This part takes a minute.”', 'do'], ['hand', 'Touch', 'a hand on the arm, if he wants it.']] },
    { label: 'Air', icon: 'lungs', rows: [['warn', 'First', 'check him: SpO₂, lungs, tube.', 'do'], ['vowind', 'Then', 'sit him up, fan to the face, slow breaths with you.']] },
    { label: 'Faith', icon: 'star', rows: [['voask', 'Ask', '“What gives you strength?”', 'do'], ['phone', 'Then', 'chaplain or their own leader, prayer time, music.']] }
  ], note: 'Serious illness or last days: <a href="' + PAL + '">Palliative care</a> and <a href="' + EOL + '">End of life</a>.' };

  D.votalk = {
    meter: { label: 'Trust', lo: 'low', hi: 'high' },
    scns: [
      { label: 'In the hallway', who: 'Ana, daughter of Mr. Reyes', intro: '<b>You have seen the scan report:</b> a large brain bleed. The doctor has not talked with Ana yet. She stops you by the linen cart.',
        turns: [
          { step: 'Move', say: 'You’ve seen it, right? Is it bad?', opts: [
            { t: '“I can’t tell you anything about it. Please ask the doctor.”', re: 'So it’s bad. Oh God.', why: 'True, but she is alone with her fear in a hallway.' },
            { t: '“Come with me. Let’s sit down where it’s quiet.”', ok: 1, re: '…OK.', why: 'A room, a chair, a closed door. Page the doctor on the way.' },
            { t: '“Yes. It’s a big bleed. I’m so sorry.”', re: '(Her knees give way.)', why: 'Big news, no doctor, no chair. She can’t ask what it means.' }] },
          { step: 'Honest', say: 'Just say it. Is he going to be OK?', opts: [
            { t: '“I’m sure he will be. He’s a fighter, and we have a great team.”', re: 'Really? Thank God.', why: 'In ten minutes she will know it was not true.' },
            { t: '“I don’t know anything about it yet.”', re: 'But you looked away.', why: 'That is not true, and she can see it.' },
            { t: '“I’m worried too. Dr. Shah is coming now, and I’ll stay.”', ok: 1, re: '(She takes your hand.)', why: 'Honest, no numbers, no guess, a clear next step.' }] },
          { step: 'Silence', say: '(Dr. Shah explains. Ana cries.) He was going to walk me down the aisle.', opts: [
            { t: '(You sit, wait, then:) “I’m so sorry.”', ok: 1, re: '(She cries, then breathes out.)', why: 'Silence is care. She will not remember your words, but that you stayed.' },
            { t: '“At least he had a long, good life.”', re: 'He’s sixty-one!', why: '“At least” makes the loss smaller. Leave it out.' },
            { t: '“Do you have questions about the treatment?”', re: 'What? No. I don’t know.', why: 'Facts bounce off right now. Feelings first.' }] },
          { step: 'Next step', say: 'What do I do now?', opts: [
            { t: '“Go home and get some rest first.”', re: 'And leave him?', why: 'She needs to be close to him.' },
            { t: '“Would you like to see him? I’ll go in with you.”', ok: 1, re: 'Yes. Please.', why: 'One small step. Tell her first what she will see.' },
            { t: '“Here is a folder about brain bleeds.”', re: '(She holds it upside down.)', why: 'Later, maybe. Not now.' }] }
        ],
        done: 'Four moves: <b>private place, honest words, silence, one next step.</b> New results come from the provider, and you are the one who stays. Chart what she was told, so the night shift says the same.' },
      { label: 'An angry wife', who: 'Mrs. Boone', intro: '<b>Day 9.</b> Her husband is still on the ventilator. She stands in the doorway, loud.',
        turns: [
          { step: 'Hear it', say: 'Every doctor tells me something different! Does anyone here even know him?', opts: [
            { t: '“Please lower your voice. Others are resting.”', re: 'Don’t you shush me!', why: 'A limit may be needed later. Not as your first sentence.' },
            { t: '“The doctors here are excellent, I promise you that.”', re: 'Then why don’t they talk to each other?', why: 'You defend the team. She hears, “You’re wrong.”' },
            { t: '“Nine days, and no clear answer. That must be hard.”', ok: 1, re: 'I haven’t slept. I just want to know.', why: 'Under the anger is fear. Say what you see.' }] },
          { step: 'Find it', say: 'One says better. One says worse!', opts: [
            { t: '“What have you been told so far? I’ll write it down.”', ok: 1, re: 'His lungs are better. But then the kidneys?', why: 'Now you know the gap. Both can be true.' },
            { t: '“That’s how it goes in the ICU, up and down.”', re: 'He is not “how it goes.”', why: 'True for you, cold for her.' },
            { t: '“I only work weekends, so I can’t say.”', re: 'Of course you can’t.', why: 'She hears that nobody owns it.' }] },
          { step: 'Fix it', say: 'So who do I ask?', opts: [
            { t: '“Rounds are at nine. You could come early and try to catch someone.”', re: 'I tried. Three times.', why: 'You gave her the job. Take it back.' },
            { t: '“I’ll ask for a family meeting today, and call you by four.”', ok: 1, re: 'By four. OK. Thank you.', why: 'One plan, one time, one voice. <b>Then keep your word.</b>' },
            { t: '“You can file a complaint at the front desk.”', re: 'Oh, I will.', why: 'It is her right, but she asked for an answer.' }] }
        ],
        done: 'She wanted facts, one voice and a promise kept. <b>Threats, fists, a blocked door?</b> That is danger: step back, get help. <a href="' + AGG + '">Aggression</a>' }
    ]
  };

  D.self = { cols: 2, start: 0, items: [
    { label: 'Compassion fatigue', icon: 'heart', sev: 'severe', rows: [['eye', 'Feels like', 'numb, tearful, bad dreams, you avoid the sick rooms.'], ['info', 'From', 'taking in other people’s pain. Can come <b>fast</b>. ICU nurses score highest in studies.'], ['check', 'Helps', 'talk with a peer today, debrief, a counselor, a lighter assignment.', 'do']] },
    { label: 'Burnout', icon: 'vobatt', sev: 'severe', rows: [['eye', 'Feels like', 'empty, bitter, “nothing I do matters.”'], ['info', 'From', 'the work: load, hours, no say. Comes <b>slowly</b>.'], ['check', 'Helps', 'real breaks, fair staffing, time off. <b>Self-care alone won’t fix a broken schedule.</b>', 'do']] },
    { label: 'During the shift', icon: 'clock', rows: [['check', 'Do', 'eat, drink, toilet. One slow breath at the sink before each room.', 'do'], ['votalk', 'Say', '“I need ten minutes. Can you watch my patients?” Offer the same to others.']] },
    { label: 'After a bad one', icon: 'voteam', rows: [['heart', 'Pause', 'one quiet minute as a team, for the person who died.', 'do'], ['votalk', 'Then', 'debrief: what happened, what went well, how are we?'], ['home', 'Going home', 'name one thing you did well. Then leave the badge at the door.']] }
  ], note: 'Feel stuck, or have thoughts of hurting yourself? Call or text <b>988</b>, any time. Blocked from doing what is right? That is <a href="' + ADV + '#distress">moral distress</a>.' };

  D.case = {
    title: 'Mr. Hale, 58, and his wife Nina',
    intro: '<b>Day 3 after bowel surgery,</b> on a ventilator, light sedation.',
    tiles: [{ key: 'hr', label: 'HR' }, { key: 'bp', label: 'BP' }, { key: 'spo2', label: 'SpO₂' }, { key: 'rr', label: 'RR' }],
    start: { hr: 108, sbp: 142, dbp: 80, spo2: 96, rr: 24 },
    steps: [
      { label: 'He wakes', cue: '<b>07:30.</b> He just woke up, RASS +1. His eyes are wide. He pulls at the sheet and tries to talk around the tube.', ask: 'What should you do FIRST?', options: [
        { text: 'Turn up the sedation so that he can rest', why: 'It hides the question. Find out what he needs.' },
        { text: 'Tie his wrists to keep the tube safe', why: 'He is frightened, not reaching for the tube. This adds fear.' },
        { text: 'Tell him to relax, everything is all right', why: 'He doesn’t know where he is. It is not all right for him.' },
        { text: 'Check tube and breathing, then ask yes-or-no', ok: true, why: 'Safety first, then his voice. “You are in the ICU. The tube helps you breathe.” Board, row “Mind”: <b>my family.</b>' }], after: { hr: 92, sbp: 128, dbp: 74, rr: 18 } },
      { label: 'Nina', cue: '<b>07:45.</b> Nina has waited outside since six. “They told me visits start at ten.” Your unit’s policy lets the nurse decide.', ask: 'What is the BEST action?', options: [
        { text: 'Ask him if he wants her in, then bring her', ok: true, why: 'His choice, asked first. You walk in with her and explain the tubes. His hand finds hers.' },
        { text: 'Keep to ten o’clock, to be fair to everyone', why: 'Fair is not the same for all. He needs her now.' },
        { text: 'Let her look at him through the glass door', why: 'She needs to be close, and so does he.' },
        { text: 'Bring her in at once, without asking him', why: 'Close. But he is awake, so ask him.' }], after: { hr: 84, sbp: 124, dbp: 72, spo2: 96, rr: 16 } },
      { label: 'Nina sees it', cue: '<b>13:00.</b> No alarm. Nina says, “His hands are cold. He won’t look at me. Something is wrong.”', vitals: { hr: 114, sbp: 106, dbp: 68, spo2: 95, rr: 26 }, ask: 'What should you do FIRST?', options: [
        { text: 'Explain that he is worn out from the morning', why: 'HR is up 30 and he is cold. Don’t explain it away.' },
        { text: 'Assess him now and call with the changes', ok: true, why: 'Belly tight, skin cold, less urine. “I’m worried about bleeding.” Rapid response comes. You thank Nina.' },
        { text: 'Chart her comment and recheck in an hour', why: 'In an hour, he could be in cardiac arrest.' },
        { text: 'Warm his hands and give him a blanket', why: 'Kind, and fine to do too. It must not delay the call.' }] },
      { label: 'The code', cue: '<b>13:20.</b> Blood and the surgeon are on the way. He loses his pulse. CPR starts. Nina stands frozen in the corner: “Don’t make me leave him.”', vitals: { hr: 'CPR', sbp: null, dbp: null, spo2: '--', rr: '--' }, ask: 'What is the BEST plan?', options: [
        { text: 'Send her out quickly, so the team has room', why: 'She asked to stay. Alone in the hallway is the worst place.' },
        { text: 'Let her stay there, and get on with the code', why: 'She may stay, but never alone.' },
        { text: 'Have a trained staff member stay beside her', ok: true, why: 'The chaplain, trained for this, stands with her and explains each step. She can leave at any time. The code runs as usual.' },
        { text: 'Ask the code leader to explain it to her', why: 'The leader needs both eyes on the code.' }] },
      { label: 'After', cue: '<b>14:10.</b> His pulse came back. He is in surgery. Nina asks, “Will he live?”', vitals: { hr: 'OR', sbp: null, dbp: null, spo2: '--', rr: '--' }, ask: 'What is the BEST answer?', options: [
        { text: '“He made it this far. He’ll be fine.”', why: 'You can’t know that.' },
        { text: '“Try not to think about that right now.”', why: 'It is all she can think about.' },
        { text: '“Only the surgeon can talk about that.”', why: 'True for details, but it shuts the door.' },
        { text: '“I don’t know. He’s very sick. I’m staying with you.”', ok: true, why: 'Honest and close. “The surgeon will come to this room. Who can I call for you?”' }] }
    ],
    summary: '<b>Take-home:</b> that evening he is back, stable. The team stops for five minutes: what happened, what went well, how are we? <b>A board, a chair, a wife who was heard, and nobody left alone.</b> That is caring practice.'
  };

  var TP = { b: 'Caring Practices', fam: 'Provide patient and family-centered care', em: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', alt: 'complementary alternative medicine and/or non-pharmacologic interventions' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Professional Caring & Ethical Practice', icon: 'hand', items: ['B. ' + TP.b] }, { label: 'Nursing actions', icon: 'check', items: [TP.fam, TP.em, TP.alt] }],
    source: 'Professional Caring & Ethical Practice is 20% of the exam. Its topics are nurse competencies of the AACN Synergy Model. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'At a code', plan: [TP.b, TP.fam], q: 'Mrs. Ames is in cardiac arrest. Her daughter is calm and says, “I want to stay with her.” What is the BEST response?',
      options: ['Ask a trained staff member to stay beside her', 'Ask her to wait outside until there is a pulse', 'Let her stay, once she has signed a waiver', 'Let her stand near the bed while you do CPR'], answer: 0, why: 'Offer the choice and give her a support person who has no other job in the code. She is never alone, and she may leave at any time. Follow your policy.' },
    { tag: 'Family needs', plan: [TP.b, TP.fam], q: 'Mr. Bauer was intubated this morning. His wife asks for the fourth time what the ventilator does. What should the nurse do?',
      options: ['Tell her that this was already explained', 'Give her the maker’s booklet to read at home', 'Say it again in one plain sentence, and write it down', 'Ask her to choose one family member who understands it'], answer: 2, why: 'Stress blocks memory. Short, plain, repeated and in writing works. Asking again is not a failure; it is a need for information.' },
    { tag: 'No voice', plan: [TP.b], q: 'Ms. Cruz, 47, is awake on the ventilator. Tube, lungs and SpO₂ are fine. She mouths words that nobody can read, and hits the mattress. What should the nurse do FIRST?',
      options: ['Ask for a higher dose of her sedation', 'Agree on a yes signal and use a picture board', 'Explain that she can talk when the tube is out', 'Give her time to settle down before you go back'], answer: 1, why: 'She is trying to tell you something. A clear yes signal plus a board finds it. Sedation would silence the message, not the need.' },
    { tag: 'Early change', plan: [TP.b, TP.em], q: 'Mr. Doyle, 63, looks “off.” No alarm. Since noon: RR 15 to 25, HR 82 to 108, BP 126/72 to 120/70, restless. What should the nurse do NEXT?',
      options: ['Recheck all of his vital signs in one hour', 'Lower the alarm limits and watch the monitor', 'Give him something to help him relax', 'Assess him now and report the trend'], answer: 3, why: 'The trend is the finding. Fast breathing and restlessness come early, and low BP comes late. A calming drug could hide it.' },
    { tag: 'Dignity', plan: [TP.b], q: 'Mr. Ellis, 52, is in a coma. Two coworkers bathe him and laugh about a party over the bed. What is the BEST thing to do?',
      options: ['Say nothing, because he can’t hear them', 'Step in and talk to him: “Mr. Ellis, warm water now”', 'File an event report about both coworkers', 'Close the curtain so that visitors can’t see'], answer: 1, why: 'Show it, right now, without shaming. He may hear. The curtain protects him from visitors, not from being talked over.' },
    { tag: 'Bad news', plan: [TP.b, TP.fam], q: 'Mrs. Ford’s son stops the nurse in the hallway: “Did the biopsy come back?” It shows cancer. The doctor has not told anyone. What is the BEST response?',
      options: ['“Let’s find a quiet room. I’ll get the doctor now.”', '“It came back, and I’m afraid that it is cancer.”', '“Nothing is back yet. We’ll let you know.”', '“I’m not allowed to talk about any results.”'], answer: 0, why: 'A private place and the right person, without a lie. New results come from the provider, and she must agree to share them. The nurse stays for the talk.' },
    { tag: 'Visits', plan: [TP.b, TP.fam], q: 'Mr. Grant, 36, is awake and clear. He shakes his head when his brother arrives. The brother says, “I drove six hours. I’m family!” What should the nurse do?',
      options: ['Let him in for five minutes, since he came so far', 'Tell him that Mr. Grant is asleep and can’t see him', 'Respect his no, and sit down with the brother outside', 'Ask their mother to decide who may see him'], answer: 2, why: 'Open visiting starts with the patient’s wish. The brother gets kindness and time, not a lie. Ask before you share any health facts.' },
    { tag: 'You', plan: [TP.b], q: 'Nurse Hart lost three patients this week. She feels numb, dreams about their families and avoids the sickest room. What is the BEST first step?',
      options: ['Take two extra shifts to stay busy', 'Keep it private so the team stays strong', 'Ask never to care for dying patients again', 'Tell her charge nurse and ask for support'], answer: 3, why: 'This fits compassion fatigue. Naming it to someone who can help opens the way to a peer talk, a debrief, a lighter assignment or a counselor.' }
  ];
  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN Synergy Model for Patient Care (web page and PDF). aacn.org.',
      'American Association of Critical-Care Nurses. AACN practice alert: facilitating family presence during resuscitation and invasive procedures throughout the life span. Published December 15, 2023; reviewed September 16, 2026.',
      'American Association of Critical-Care Nurses. Lifting ICU visitation restrictions improves family satisfaction. Newsroom. January 5, 2016.',
      'American Heart Association. CPR and ECC guidelines 2025. Part 3: ethics. cpr.heart.org.',
      'European Resuscitation Council guidelines 2025: ethics in resuscitation. Resuscitation. 2025. PMID 41117566.',
      'Jabre P, et al. Family presence during cardiopulmonary resuscitation. N Engl J Med. 2013. doi:10.1056/NEJMoa1203366.',
      'Hwang DY, Oczkowski SJW, Lewis K, et al. Society of Critical Care Medicine guidelines on family-centered care for adult ICUs: 2024. Crit Care Med. 2025;53(2):e465-e482.',
      'Scott P, et al. Families of patients in ICU: a scoping review of their needs and satisfaction with care. Nurs Open. 2019. PMC6650754.',
      'ten Hoorn S, et al. Communicating with conscious and mechanically ventilated critically ill patients: a systematic review. Crit Care. 2016. doi:10.1186/s13054-016-1483-2.',
      'Douw G, et al. Surgical ward nurses’ responses to worry: an observational descriptive study. Int J Nurs Stud. 2018;85:90-95. PMID 29870923.',
      'Humanizing the intensive care unit: perspectives of patients and families on the Get to Know Me board. J Patient Exp. 2023. PMC10510354.',
      'Delivering bad or life-altering news. Am Fam Physician. July 15, 2018.',
      'The prevalence of compassion satisfaction and compassion fatigue among nurses: a systematic review and meta-analysis. 2021. PMID 34102372.',
      'Compassion fatigue among critical care nurses and physicians: a scoping review. PMC12723723.',
      'American Association of Critical-Care Nurses. Moral distress in nursing: what you need to know. aacn.org.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the AACN Synergy Model pages, the AACN news page on visiting and the AACN page on moral distress were read in full. Only the public part of the family presence alert was read. The communication review was read in part. All other sources were read as abstracts or search extracts. The evidence for open visiting and for boards is limited. The CPR study was done outside the hospital in France. The comfort board, the support person’s words and the practice talks are common teaching. The 2023 book was used as the topic outline.',
    disclaimer: 'For education only. Patients and families are fictional and the drawings are simplified. Visiting, family presence and sharing results follow your state and hospital policy.'
  };
  window.SHOCK_DATA = D;
})();
