/*
 * Response to diversity — QUICK-format lesson (Professional Caring & Ethical Practice, test plan II.F). Page data for ShockUI (exam, quiz)
 * + IcpUI icpick (assets/skills/icp.js) + HaiUI hatabs, hadecide (assets/multi/hai.js) + ComfortUI cftalk (assets/multi/comfort.js)
 * + TeamUI tmice, tmskin, tmfair, tmsyn, trio (assets/prof/team.js).
 * LANGUAGE RULE: every belief or group card says "some patients may" and ends in a question to ask. No group is described as thinking or acting one way.
 *
 * SOURCES.  [F] = web page or full text read, [S] = search extract or abstract only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  SYNERGY   [F] AACN Synergy Model web page. Skill names = test-plan item names.
 *  ASK       [S] LEARN = Listen, Explain, Acknowledge, Recommend, Negotiate: Berlin and Fowkes 1983. [S] Kleinman questions: Kleinman 1978, HHS handout. Questions are rewritten in our own words.
 *  TALK PILL [S] beta-blocker: cold hands or feet are a common side effect; do not stop suddenly (Mayo Clinic, NHS). [T] hold and call when HR or BP is low or cold skin is new; no cut-off given, the order decides.
 *  INTERPRETER [S][L] 45 CFR 92.201: no accompanying adult except a real emergency or the patient's own private request; no child except a real emergency while an interpreter is found; machine translation of important text is checked by a qualified translator (palliative-data.js, extracts).
 *            [S] short pre-talk, speak to the patient, short parts, no slang, teach-back, chart name or ID number: Mass General, UC Davis, AAFP extracts.
 *  HEARING   [S] ADA: hospital provides and pays for a qualified sign language interpreter, notes only for short simple talks, ask the person what works; companions too (ada.gov extracts). [T] free hands, light on your face, clock method, say when you leave.
 *  BELIEFS   [S] blood: albumin and other fractions are a personal decision; choices differ from person to person (reviews, ACS statement). In an emergency with an unconscious patient and no clear refusal, the law usually allows transfusion (ACS statement). [T] small tubes, fewer draws.
 *            [S] heparin comes from pig gut; many capsules hold pig or cow gelatin; ask pharmacy for another form (NHS leaflets, Frontiers review). [S] fasting: often an exemption for illness, faith leader can advise; what breaks a fast is judged differently (NHS, Duke). [T] modesty, rituals, family decisions.
 *            [L] long-acting insulin goes on when not eating, stopping it in type 1 can cause DKA: diabetes-data.js, ins-data.js.
 *  PEOPLE    [S] visitors: patient chooses, no denial by race, color, national origin, religion, sex, gender identity, sexual orientation or disability: 42 CFR 482.13(h), HHS letter 2024. [S] ask name and pronouns in private.
 *            [S] "Have you ever served in the military?" (American Academy of Nursing, state programs). [L] Veterans crisis line: 988, press 1.
 *            [S] in custody: keeps consent and refusal; shackles are common, no national rule; staff often unsure about surrogates (2022-2025 papers, abstracts). [T] skin and pulse checks under cuffs, no travel dates.
 *            [S] homeless: early housing question, stigma, medical respite (reviews). [T] older adults.
 *  SKIN      [S] cyanosis gray or whitish, look at lips, tongue, gums; jaundice in the white of the eye (nursing texts). [T] palms, roof of the mouth, brown pigment spots in the eye. [L] pressure injury: skin-data.js. [L] "can read too high, in doubt: blood gas": sepsis-data.js.
 *            [S] COVID patients, 1,216 with paired readings: hidden low oxygen (SaO2 under 88% with SpO2 92-96%) in 28.5% of Black, 17.2% of White patients: Fawzy 2022. Page: "about 29 in 100" and "17 in 100". FDA draft guidance January 2025 on skin tone.
 *            The bar pairs 94/93 and 94/87 are invented examples, not averages.
 *  BIAS      [S] most staff groups tested show some unconscious bias: FitzGerald and Hurst 2017. [S] see the person, take their view: Chapman 2013. Proof that these habits change outcomes is thin.
 *
 * PATIENTS (fictional): Mrs. T she (talk). Quiz: Mrs. A she, Mr. B he, Ms. C she, Mr. D he, Mr. E he, Ms. F she.
 * Test-plan wording is quoted from the CCRN Exam Handbook (Direct Care), Nov 2026, as in assets/site/curriculum.js.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#professional', PAL = '../multisystem/palliative-care.html', EOL = '../multisystem/end-of-life.html';
  D.backnav = {
    back: { label: 'Professional', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Professional', href: LIST }, { label: 'F. Response to diversity' }],
    end: 'Done with response to diversity?',
    next: { pre: 'Next', label: 'Systems thinking', href: 'systems-thinking.html' },
    endLinks: []
  };
  D.page = {
    title: 'Response to diversity',
    lead: 'Ask, don’t guess. Then fit the care.',
    eyebrow: 'CCRN test plan · Professional F',
    format: { type: 'quick', min: 12 },
    hero: ['#1b2a52', '#3b4b9b', '#ffc078'],
    chips: ['One person', 'Real interpreter'],
    sections: [
      { id: 'ice', nav: 'Iceberg', title: 'Key picture: the iceberg', components: ['tmice'] },
      { id: 'ask', nav: 'Ask, interpret', title: 'Ask, and be understood', components: ['hatabs@aTabs', 'cftalk', 'icpick@klein', 'icpick@terp'] },
      { id: 'cards', nav: 'Care cards', title: 'Some may. Always ask.', components: ['hatabs@bTabs', 'icpick@belief', 'icpick@people'] },
      { id: 'skin', nav: 'Darker skin', title: 'What darker skin can hide', components: ['tmskin'] },
      { id: 'pause', nav: 'Bias pause', title: 'Pause, then be fair', components: ['hatabs@pTabs', 'hadecide', 'tmfair', 'tmsyn'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.tmice = { see: ['Clothes, accent', 'Skin, age', 'Who visits', 'A wheelchair'], start: 1, items: [
    { label: 'Language', icon: 'tmtalk', rows: [['tmban', 'Guess', '“He speaks some English. That will do.”', 'nv'], ['tmtalk', 'Ask', '“What language do you want for talks about your health?”', 'do']] },
    { label: 'Beliefs', icon: 'tmcandle', rows: [['tmban', 'Guess', '“I know what people from there believe.”', 'nv'], ['tmtalk', 'Ask', '“Is there anything in your faith or customs we should know to care for you well?”', 'do']] },
    { label: 'Who decides', icon: 'tmpeople', rows: [['tmban', 'Guess', '“The oldest son speaks for them.”', 'nv'], ['tmtalk', 'Ask', '“Who do you want with you when we talk about big decisions?”', 'do']] },
    { label: 'Pain', icon: 'face', rows: [['tmban', 'Guess', '“She is quiet, so it can’t be bad.”', 'nv'], ['tmtalk', 'Ask', '“How do you show it when you hurt? What helps at home?”', 'do']] },
    { label: 'Past care', icon: 'warn', rows: [['tmban', 'Guess', '“He is just difficult.”', 'nv'], ['tmtalk', 'Ask', '“Has something gone wrong in a hospital before?”', 'do']] },
    { label: 'Home, money', icon: 'tmhome', rows: [['tmban', 'Guess', '“She will pick up her pills.”', 'nv'], ['tmtalk', 'Ask', '“What could make this hard at home? Cost, a ride, a safe place?”', 'do']] }
  ] };

  D.aTabs = { tabs: [{ label: 'Practice', icon: 'tmtalk', show: ['cftalk'] }, { label: 'Questions', icon: 'list', show: ['icpick@klein'] }, { label: 'Interpreter', icon: 'tmpeople', show: ['icpick@terp'] }] };
  D.cftalk = { who: 'Mrs. T refuses her heart pill. The interpreter is here.', turns: [
    { step: 'Listen', says: '(She turns her head away from the pill.)', opts: [
      { t: '“You need this pill. Your heart is very weak today.”', re: '“No.”', why: 'You explained before you listened.' },
      { t: '“What worries you about this pill?”', ok: true, re: '“It makes me cold. My illness is a cold illness.”', why: 'Ask first, then stay quiet. It is her belief, <b>and it may also be a side effect:</b> beta-blockers can make hands and feet cold. Check HR, BP and skin, and tell the provider.' },
      { t: '(To the interpreter) “Tell her that she has to take it.”', re: 'She looks at the floor.', why: 'Talk to her, not about her.' }] },
    { step: 'Explain', says: '“My illness is a cold illness.”', opts: [
      { t: '“That is not really how the heart works, I’m afraid.”', re: '“You don’t understand.”', why: 'You may be right about the heart, and still lose her.' },
      { t: '“It’s a beta-blocker. It lowers your heart rate.”', re: '“A what?”', why: 'No jargon. The interpreter may not know the word either.' },
      { t: '“To me, your heart runs too fast. This slows it.”', ok: true, re: '“It does run. At night I feel it.”', why: 'Your view, in plain words, next to hers.' }] },
    { step: 'Accept', says: '“At night I feel it.”', opts: [
      { t: '“You feel cold and your heart races. Both matter.”', ok: true, re: 'She nods. “Yes. Both.”', why: 'Acknowledge: say what you share and where you differ. No winner needed.' },
      { t: '“So you agree with me now. Good, here is your pill then.”', re: 'She closes her mouth.', why: 'Too fast.' },
      { t: '“My other patients never complain about it.”', re: '“I am not them.”', why: 'She is one person, not a group.' }] },
    { step: 'Suggest', says: '“Yes. Both.”', opts: [
      { t: '“You could just stop it, if you like your tea better.”', re: '“Is that safe?”', why: 'Not safe to offer. Stopping this kind of pill suddenly can harm her.' },
      { t: '“Could you take it with a warm drink and a blanket?”', ok: true, re: '“With my ginger tea?”', why: 'HR, BP and skin are fine? Then recommend a plan that fits her view.' },
      { t: '“I will just write in the chart that you refused it.”', re: '“…Okay.”', why: 'She has the right to refuse. But you have not tried a plan yet.' }] },
    { step: 'Agree', says: '“With my ginger tea?”', opts: [
      { t: '“No outside drinks. Those are the rules here.”', re: '“Then no pill.”', why: 'Check first. A small yes can save the plan.' },
      { t: '“Sure, that sounds nice. Drink as much as you like.”', re: '“Good!”', why: 'She may have a fluid limit, and herbs can clash with drugs.' },
      { t: '“Let me check it with the pharmacist first.”', ok: true, re: '“Good. Then I will try.”', why: 'Negotiate: she gives a little, you give a little, and it stays safe.' }] }
  ], done: '<b>LEARN: Listen, Explain, Acknowledge, Recommend, Negotiate.</b> Then chart what works, so the next nurse knows. <b>HR or BP low, or cold skin that is new? Hold the pill and call first.</b> Still no? Her choice. Tell the provider.' };
  D.klein = { cols: 3, items: [
    { label: 'Name', icon: 'tmpaper', rows: [['tmtalk', 'Ask', '“What do <b>you</b> call this illness?”', 'do'], ['info', 'Use', 'the same word when you teach.']] },
    { label: 'Cause', icon: 'search', rows: [['tmtalk', 'Ask', '“What do you think started it? Why now?”', 'do']] },
    { label: 'Fear', icon: 'warn', rows: [['tmtalk', 'Ask', '“What scares you most about it?”', 'do']] },
    { label: 'Life', icon: 'tmhome', rows: [['tmtalk', 'Ask', '“What can’t you do now that you did before?”', 'do']] },
    { label: 'Help', icon: 'hand', rows: [['tmtalk', 'Ask', '“What have you tried? Teas, herbs, prayer, a healer?”', 'do'], ['tmpill', 'Then', 'tell pharmacy about herbs.']] },
    { label: 'Hope', icon: 'tmstar', rows: [['tmtalk', 'Ask', '“What do you hope this treatment does for you?”', 'do']] }
  ], note: 'After Arthur Kleinman’s questions, in our words. Two are enough on a busy shift.' };
  D.terp = { cols: 4, items: [
    { label: 'Who', art: window.TeamUI.trio(), rows: [['check', 'Yes', 'a <b>qualified</b> interpreter: in person, video or phone.', 'do'], ['tmban', 'No', '<b>not family, never a child.</b> A true emergency is the exception, until one is found. If he asks for a relative himself, in private, follow your policy.', 'nv']] },
    { label: 'Before', art: window.TeamUI.trio(), rows: [['clock', '1 minute', 'tell the interpreter the goal and any bad news.'], ['tmpaper', 'Consent', 'forms in his language, too.']] },
    { label: 'During', art: window.TeamUI.trio(), rows: [['eye', 'Look at', '<b>the patient,</b> and say “you”, not “ask him”.', 'do'], ['tmtalk', 'Speak', 'one or two short sentences, then stop. No slang, no jokes.'], ['check', 'End', '“Tell me in your words what we will do.”', 'do']] },
    { label: 'After', art: window.TeamUI.trio(), rows: [['tmpaper', 'Chart', 'language, <b>interpreter’s name or ID number,</b> what he said back.', 'do'], ['warn', 'Phone app', 'fine for “Are you cold?” Not for consent, drugs or bad news.']] }
  ], note: 'More practice: <a href="' + PAL + '#talk">a family meeting with an interpreter</a>.' };

  D.bTabs = { tabs: [{ label: 'Beliefs and care', icon: 'tmcandle', show: ['icpick@belief'] }, { label: 'People', icon: 'user', show: ['icpick@people'] }] };
  D.belief = { cols: 3, items: [
    { label: 'No blood', icon: 'drop', sev: 'critical', rows: [['info', 'Some may', 'refuse red cells but accept albumin or clotting factors. <b>It differs from person to person.</b>'], ['tmtalk', 'Ask alone', '“Which of these would you accept?” Chart each one. Tell the provider and blood bank.', 'do'], ['drop', 'Save blood', 'small tubes, fewer draws. He can’t speak? Look for a card or directive, call the provider now.']] },
    { label: 'Modesty', icon: 'tmgown', rows: [['info', 'Some may', 'want to stay covered or prefer a nurse of the same sex.'], ['tmtalk', 'Ask', '“How can I keep you comfortable while I wash you?” Uncover one part at a time.', 'do'], ['warn', 'Emergency', 'don’t delay care. Explain and cover him again.']] },
    { label: 'Fasting', icon: 'tmsun', sev: 'moderate', rows: [['info', 'Some may', 'fast even when ill. Many traditions excuse the sick.'], ['tmtalk', 'Ask', '“Are you fasting? Do pills or IV fluids matter to you?” Views differ.', 'do'], ['syringe', 'Insulin', '<b>not eating: call before the mealtime dose.</b> Don’t skip long-acting insulin on your own. Plan times with pharmacy. His faith leader can help.']] },
    { label: 'Pig, cow', icon: 'tmpill', sev: 'moderate', rows: [['info', 'Know', '<b>heparin</b> is made from pig gut. Many <b>capsules</b> are pig or cow gelatin.'], ['tmtalk', 'Ask', '“Any foods or animal products you avoid?” Some accept them as medicine, some don’t.', 'do'], ['tmpill', 'Then', 'pharmacy looks for another form. Don’t just skip the dose.']] },
    { label: 'Dying', icon: 'tmcandle', rows: [['info', 'Some may', 'want prayer, a certain person, quiet, or washing done by family.'], ['tmtalk', 'Ask early', '“What should happen before and after he dies?” <a href="' + EOL + '">End of life</a>', 'do']] },
    { label: 'Family first', icon: 'tmpeople', rows: [['info', 'Some may', 'want the family to hear news first, or to decide together.'], ['tmtalk', 'Ask him', '“How much do you want to know? Who should we talk to?” <b>That is his choice.</b> Chart it.', 'do']] }
  ] };
  D.people = { cols: 4, items: [
    { label: 'Hearing', icon: 'tmear', rows: [['tmear', 'Do', 'hearing aids in, light on your face, no shouting.', 'do'], ['hand', 'If he signs', 'a qualified <b>sign language interpreter,</b> free for him. Notes only for small things. Keep his hands free.']] },
    { label: 'Vision', icon: 'eye', rows: [['eye', 'Do', 'say your name, say what you will touch, say when you leave. Glasses on.', 'do'], ['clock', 'Meals', '“Chicken at 6 o’clock.” Read forms aloud, in private.']] },
    { label: 'Disability', icon: 'tmchair', rows: [['tmtalk', 'Ask', '“How do you do this at home?” Talk to him, not to his helper.', 'do'], ['tmban', 'Don’t', 'guess that his life is poor. Know his normal before you call it a change.', 'nv']] },
    { label: 'LGBTQ+', icon: 'heart', rows: [['tmtalk', 'Ask', 'in private: “What name and pronouns do you use?” Match the ID band for drugs and blood.', 'do'], ['tmpeople', 'Visitors', '<b>he decides who is family.</b> Hospitals can’t refuse a visitor for being a same-sex partner.'], ['refresh', 'If you slip', '“Sorry, she.” Then move on.']] },
    { label: 'Veterans', icon: 'tmflag', rows: [['tmtalk', 'Ask', '“Have you ever served in the military?” Then: when, where, near blasts or chemicals?', 'do'], ['hand', 'Care', 'voice before touch. <a href="../behavioral/ptsd.html">PTSD</a> Crisis line: 988, press 1.']] },
    { label: 'In custody', icon: 'tmcuff', rows: [['user', 'His rights', '<b>he consents or refuses, like anyone.</b> Officers guard. They don’t decide care.'], ['tmtalk', 'Do', 'ask for privacy. Check skin and pulses under cuffs. Cuffs block care? Ask to move them.', 'do'], ['warn', 'If he can’t decide', 'call social work, ethics or legal: who speaks for him depends on the state. Don’t tell him transfer dates.']] },
    { label: 'No home', icon: 'tmbag', rows: [['tmtalk', 'Ask', '“Where will you sleep when you leave?” Social work on <b>day 1.</b>', 'do'], ['tmbag', 'His bag', 'may hold all he owns. List it, keep it safe. Ask about medical respite beds.']] },
    { label: 'Older', icon: 'tmcane', rows: [['tmtalk', 'Do', 'ask him, not his daughter. Use his name, not “sweetie”.', 'do'], ['tmban', 'Don’t', 'blame age for confusion. New confusion is <a href="../behavioral/delirium.html">delirium</a> until shown otherwise.', 'nv']] }
  ] };

  D.tmskin = { tones: ['Lighter skin', 'Darker skin'], vals: { light: [94, 93], dark: [94, 87] }, start: 0, signs: [
    { id: 'blue', label: 'Low O₂', sev: 'critical',
      light: [['eye', 'See', 'blue lips, tongue, nail beds.'], ['warn', 'Late sign', 'check breathing and mind first.', 'do']],
      dark: [['eye', 'See', '<b>gray or ashen,</b> not blue. Look at lips, tongue, gums, palms.'], ['warn', 'Late sign', 'check breathing and mind first. Ask the family: “Is this his usual color?”', 'do']] },
    { id: 'yellow', label: 'Jaundice', sev: 'moderate',
      light: [['eye', 'See', 'yellow skin, yellow whites of the eyes.']],
      dark: [['eye', 'See', '<b>the whites of the eyes</b> and the roof of the mouth, in daylight.'], ['info', 'Careful', 'small brown spots in the white of the eye can be normal. Dark urine? Report it.']] },
    { id: 'press', label: 'Pressure', sev: 'severe',
      light: [['eye', 'See', 'red, and stays red when you press.'], ['hand', 'Do', 'take the pressure off now.', 'do']],
      dark: [['hand', 'Feel', '<b>warmer or cooler, firmer or softer, sore.</b> Color may only look darker, with no fading to see.', 'do'], ['info', 'Learn', '<a href="../skills/skin-pressure-injury.html">Skin on every skin tone</a>']] },
    { id: 'spo2', label: 'SpO₂', sev: 'critical',
      light: [['lungs', 'Finger', 'usually close to the blood. It can still be wrong: cold hands, poor flow, nail polish.']],
      dark: [['lungs', 'Finger', '<b>can read too high.</b> In one COVID-19 study, when the finger said 92–96%, the blood was under 88% in about 29 of 100 Black and 17 of 100 White patients.'], ['flask', 'Do', '<b>number and patient don’t fit? Ask for a blood gas.</b> Looks bad? <a href="../skills/rapid-response-sepsis.html">Rapid response</a>', 'do']] }
  ], note: 'Drawings are simplified. The two bars are an example.' };

  D.pTabs = { tabs: [{ label: 'Fair words', icon: 'tmpause', show: ['hadecide'] }, { label: 'Fair care', icon: 'tmscale', show: ['tmfair'] }, { label: 'Synergy', icon: 'tmstar', show: ['tmsyn'] }] };
  D.hadecide = { title: 'You hear this in handoff', opts: [{ id: 'j', label: 'Judges', icon: 'warn' }, { id: 'f', label: 'Just facts', icon: 'check' }], items: [
    { cue: '“She’s a frequent flyer.”', ans: 'j', why: 'Say: “This is her fourth visit since May.” Then ask what keeps going wrong.' },
    { cue: '“Pain 8 of 10. Last dose at 14:00.”', ans: 'f', why: 'The next nurse can act on it.' },
    { cue: '“He’s non-compliant with his pills.”', ans: 'j', why: 'Say: “He missed his pills for two weeks. They cost too much.”' },
    { cue: '“She claims that she has pain.”', ans: 'j', why: '“Claims” means “I don’t believe her”. Say: “She says it hurts, 9 of 10.”' },
    { cue: '“He uses a wheelchair and moves himself.”', ans: 'f', why: 'Clear and useful. Not “wheelchair-bound”.' }
  ], done: '<b>Bias pause, 10 seconds.</b> 1. What am I assuming? 2. Would I do the same for someone else with these numbers? 3. What have I not asked? All of us have bias. Hand off facts: <a href="../skills/sbar-handoff.html">SBAR</a>' };
  D.tmfair = { labels: ['Same for all', 'Fair for each'], items: [
    { look: { tone: 0, hair: 'short', hc: '#8d99a6', c: '#1971c2' }, need: 'Reads English well', same: 'English leaflet', fair: 'English leaflet', sameOk: 1 },
    { look: { tone: 2, hair: 'long', hc: '#1d1d1d', c: '#c2410c' }, need: 'Speaks Spanish', same: 'English leaflet', fair: 'Spanish leaflet, interpreter' },
    { look: { tone: 4, hair: 'curly', hc: '#cfd4da', c: '#2b8a3e', gl: 1 }, need: 'Sees poorly', same: 'English leaflet', fair: 'Large print, read aloud' },
    { look: { tone: 1, hair: 'cap', hc: '#495057', c: '#6741d9' }, need: 'Never learned to read', same: 'English leaflet', fair: 'Pictures, teach-back' }
  ], same: '<b>Everyone got the same. One of four can use it.</b>', fair: '<b>Equity: each one gets what he or she needs to reach the same goal.</b> See a pattern on your unit? Bring it to your manager or council.' };

  D.tmsyn = { on: 'Response to diversity', text: '<b>AACN Synergy Model:</b> the patient’s needs come first. This skill means you see how people differ and change your care to fit.', list: ['Clinical judgment', 'Advocacy', 'Caring practices', 'Clinical inquiry', 'Collaboration', 'Facilitation of learning', 'Response to diversity', 'Systems thinking'], note: 'Model: AACN. Meaning in our own words.' };
  var TP = { di: 'Response to Diversity', fam: 'Provide patient and family-centered care', em: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'II. Professional Caring & Ethical Practice (20%)', icon: 'hand', items: ['F. ' + TP.di] }, { label: 'Nursing action that fits here', icon: 'check', items: [TP.fam] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Interpreter', plan: [TP.di, TP.fam], q: 'Mrs. A speaks Vietnamese. The surgeon is here for consent. Her son, who speaks good English, offers to translate. What is the nurse’s BEST action?',
      options: ['Let him translate, since he knows her best', 'Use a phone app and let him check the words', 'Get a qualified interpreter, invite him too', 'Ask him to read the form and sign it for her'], answer: 2, why: 'Family may leave out or soften things, and consent must be understood. A phone app is not enough for this. The son can stay as her son. She signs for herself if she can decide.' },
    { tag: 'SpO₂', plan: [TP.di, TP.em], q: 'Mr. B has dark skin and pneumonia. He is restless and breathes 32 times a minute. The SpO₂ reads 94% with a good trace. What should the nurse do FIRST?',
      options: ['Chart the SpO₂ as normal and check in an hour', 'Call now, and ask for an arterial blood gas', 'Give something small to calm him, per order', 'Move the probe to his ear and wait for a change'], answer: 1, why: 'The patient and the number do not fit. A finger probe can read too high in darker skin. RR 32 and restlessness are reason enough to call. A sedative could stop his breathing.' },
    { tag: 'Blood', plan: [TP.di], q: 'Ms. C is alert. Her hemoglobin is 6.8 g/dL. She says that her faith does not allow blood. Her husband disagrees with her. What should the nurse do FIRST?',
      options: ['Ask her alone what she would accept', 'Ask her husband to sign the consent', 'Wait until she is too sleepy to refuse', 'Tell her that she will die without blood'], answer: 0, why: 'She can decide, so it is her choice. Alone, she can speak freely. Some people accept albumin or clotting factors. Chart it, tell the provider and the blood bank. Ethics can help the family.' },
    { tag: 'Fasting', plan: [TP.di, TP.fam], q: 'Mr. D has diabetes. He tells you that he is fasting until sunset and will not eat lunch. His mealtime insulin is due. Glucose is 92 mg/dL. What is BEST?',
      options: ['Give the insulin, since it is ordered', 'Tell him that he may not fast in here', 'Skip the dose and do not mention it', 'Hold it, call, and plan it with him'], answer: 3, why: 'Mealtime insulin without a meal can drop his glucose. Long-acting insulin is different: don’t stop it on your own. In type 1, that can cause DKA. The provider and pharmacy can change the times. Many traditions excuse the sick. It stays his choice.' },
    { tag: 'In custody', plan: [TP.di], q: 'Mr. E is in custody. He is awake and clear. He needs a procedure. The officer says, “Just do it. He doesn’t get a say.” What is the nurse’s BEST action?',
      options: ['Ask the officer to sign the consent form', 'Make sure that Mr. E is asked himself', 'Call the prison for its permission first', 'Go ahead, since custody has decided'], answer: 1, why: 'A patient in custody who can decide gives or refuses consent himself. Officers handle security, not care. Special court orders are rare: ask your supervisor or legal.' },
    { tag: 'Bias pause', plan: [TP.di, TP.fam], q: 'In handoff you hear: “Ms. F is here again with sickle cell pain. She just wants opioids.” She tells you that her pain is 9 of 10. What should you do FIRST?',
      options: ['Assess her pain and treat it per order', 'Ask for a drug screen before you treat', 'Wait and see whether she falls asleep', 'Tell her that she must wait her turn'], answer: 0, why: 'The label is not an assessment. Sickle cell pain can be severe and needs quick relief. Assess, treat, look again, and pass on facts in your own handoff.' }
  ];
  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN Synergy Model for Patient Care. aacn.org.',
      'Berlin EA, Fowkes WC Jr. A teaching framework for cross-cultural health care: application in family practice. West J Med. 1983. PMC1011028.',
      'Kleinman A, Eisenberg L, Good B. Culture, illness, and care: clinical lessons from anthropologic and cross-cultural research. Ann Intern Med. 1978.',
      '45 CFR 92.201. Meaningful access for individuals with limited English proficiency. ecfr.gov.',
      'Massachusetts General Hospital. Working with an Interpreter: A Guide for Health Care Professionals. massgeneral.org.',
      'US Department of Justice. ADA Business Brief: Communicating with People Who Are Deaf or Hard of Hearing in Hospital Settings; ADA Requirements: Effective Communication. ada.gov.',
      '42 CFR 482.13. Condition of participation: patient’s rights. ecfr.gov.',
      'Fawzy A, et al. Racial and ethnic discrepancy in pulse oximetry and delayed identification of treatment eligibility among patients with COVID-19. JAMA Intern Med. 2022;182(7):730-738.',
      'US Food and Drug Administration. Pulse Oximeters for Medical Purposes: Non-Clinical and Clinical Performance Testing, Labeling, and Premarket Submission Recommendations. Draft guidance. January 2025.',
      'Black J, Cox J, Capasso V, et al. Current perspectives on pressure injuries in persons with dark skin tones from the National Pressure Injury Advisory Panel. WCET J. 2023;43(3):18-29.',
      'American College of Surgeons. Statement on recommendations for surgeons caring for patients who are Jehovah’s Witnesses. facs.org.',
      'Animal-derived ingredients in medicines: a framework for ethical prescribing practices. Front Pharmacol. 2025. doi:10.3389/fphar.2025.1693059.',
      'Comprehensive reform urgently needed in hospital shackling policy for incarcerated patients in the United States. 2022. PMID 36383104.',
      'American Nurses Association. Caring for Veterans in Every Healthcare Setting. nursingworld.org.',
      'The Joint Commission. Advancing Effective Communication, Cultural Competence, and Patient- and Family-Centered Care for the LGBT Community: A Field Guide. 2011.',
      'FitzGerald C, Hurst S. Implicit bias in healthcare professionals: a systematic review. BMC Med Ethics. 2017;18:19. doi:10.1186/s12910-017-0179-8.',
      'Chapman EN, Kaatz A, Carnes M. Physicians and implicit bias: how doctors may unwittingly perpetuate health care disparities. J Gen Intern Med. 2013. PMC3797360.',
      'Mayo Clinic. Beta blockers. mayoclinic.org; NHS. Beta blockers. nhs.uk.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'Checked: AACN page read; the rest from search extracts and abstracts. Oxygen study: COVID-19 patients, recorded race, not measured skin color. No source opened (common teaching): modesty, dying, family, older adult cards, palms, roof of the mouth, the pause. 2023 book not opened.',
    disclaimer: 'For education only, not legal advice. Fictional patients. Follow orders, and act per your state and hospital policy.'
  };
  window.SHOCK_DATA = D;
})();
