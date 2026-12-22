/*
 * End-of-life — QUICK-format lesson (Multisystem, test plan I.E.6). Page data for ShockUI (exam, quiz) + IcpUI icpick, icorder (assets/skills/icp.js)
 * + HaiUI hatabs, hadecide (assets/multi/hai.js) + SafeUI sfroad (assets/behav/safe.js) + ComfortUI cfdying, cfrdos, cfroom (assets/multi/comfort.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  No clinical source was read in full.
 *  TIMELINE  [S] Hui 2014 (357 cancer patients): sleepy, hardly swallowing = often more than 3 days before; Cheyne-Stokes breathing, jaw breaths, wet breathing, no radial pulse, little urine = death likely within 3 days; a missing sign proves nothing. Wording for families [T]. Not a clock.
 *  ORDER     [S] Downar 2016 (Canada): prepare, assess distress, drugs, then stop and watch; opioids and sedatives to symptoms, no set dose limit. [S] No paralytic: start only after it wore off (2003 consensus); 2016 SCCM guide: stop it when life support is withdrawn;
 *            some allow going on when waiting would take very long (children's hospital protocol). [T] pressors before ventilator: common, units differ. [L] train-of-four, deep before a paralytic: pad-data.js.
 *  DRUGS     [S] morphine 2 mg every 10 min (Vanderbilt), 2-10 mg every 15 min (South Alabama), boluses as often as every 10 min (Penn). [L] morphine 2-4 mg IV: acs-data.js, aortic-data.js; fentanyl 25-50 mcg, midazolam 1-2 mg IV: pad-data.js.
 *            [S] drip when two or more boluses are needed over 2 hours in a row (Vanderbilt). [L] morphine builds up with weak kidneys: ckd-data.js.
 *  OPO       [S] 42 CFR 482.45(a)(1): tell the OPO in a timely manner about patients whose death is imminent or who have died; the hospital's agreement with the OPO defines both terms. [L] before support stops: bdeath-data.js.
 *  RDOS      [S] eight signs, 0-16; heart 90-109 = 1, 110 or more = 2; breaths 19-30 = 1, over 30 = 2; 0-2 little or no distress, 3 or more needs comfort drugs (Campbell 2010, 2015 abstracts, calculator notes); a newer study: 4 or more. On the page each sign counts 2: a simplified drawing, in our own words. It can only read too low (heart 100 + breaths 25 + some restlessness = 3 on the real scale, 0 here), and the page says so.
 *  ICD       [S] shocks off is accepted care and does not itself cause death (HRS/EHRA 2010, UK guidance); magnet stops shocks but not pacing in most ICDs. Some devices ignore a magnet [T]. [S] The magnet is a stopgap: shocks come back when it moves or is taken off, and some makers' devices turn shocks back on after 8 hours of magnet use; only the programmer is reliable (NHS Highland device guideline, CMAJ 2021).
 *  WET BREATH [S] no drug better than placebo once it started: Cochrane 2008; given before it starts: 13% against 27% (JAMA 2021, scopolamine butylbromide, not sold in the US [T]).
 *  3 WISHES  [S] Cook 2015, Vanstone 2020; bedside nurses carried out most wishes in a Los Angeles study.
 *  CHILDREN  [S] simple, concrete words; describe first what they will see; let them choose, cards and voice messages count: hospital guides.
 *  AFTER     [S] RN pronouncement: differs by state (Washington yes under policy, South Carolina no). [L] OPO called for every death and every imminent death: bdeath-data.js, 42 CFR 482.45. [S] coroner: lines stay in; which deaths count differs by county; "24-hour rule" is not universal.
 * PATIENTS (fictional), quiz only: Mr. F, Mrs. G, Mr. H, Ms. J, Mr. L.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', PAL = 'palliative-care.html', BD = '../neurological/brain-death.html#after', PAD = '../skills/sedation-pain-delirium.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '6. End-of-life' }],
    end: 'Done with end of life?',
    next: { pre: 'Next', label: 'Pain', href: 'pain.html' },
    endLinks: [{ label: 'Lesson: Brain death and donation', href: '../neurological/brain-death.html', icon: 'brain' }]
  };
  D.page = {
    title: 'End-of-life',
    lead: 'We stop machines. We never stop caring.',
    eyebrow: 'CCRN test plan · Multisystem 6',
    format: { type: 'quick', min: 10 },
    hero: ['#1f2a4d', '#5b4a7d', '#ffc9a3'],
    chips: ['Comfort first', 'Nobody alone'],
    sections: [
      { id: 'signs', nav: 'The signs', title: 'Key picture: signs and words', components: ['cfdying'] },
      { id: 'stop', nav: 'Taking off support', title: 'Taking off life support', components: ['hatabs@oTabs', 'icorder', 'icpick@rules', 'cfrdos', 'hadecide'] },
      { id: 'room', nav: 'The room', title: 'The room and the people', components: ['hatabs@mTabs', 'cfroom', 'icpick@people'] },
      { id: 'after', nav: 'After', title: 'After the death', components: ['sfroad'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.cfdying = { start: 1, stops: [
    { label: 'Weeks', sev: 'info', breath: 'even', cap: 'Even. Tired after a few words.', look: { skin: '#dba57c', eyes: 'half', mouth: 'smile' }, rows: [['eye', 'They see', 'sleeps more, eats less.'], ['cftalk', 'Say', '“His body needs less food now. He is not dying because he does not eat.”', 'do']] },
    { label: 'Days', sev: 'moderate', breath: 'waves', cap: 'Bigger, smaller, then a pause.', look: { skin: '#d6a583', eyes: 'shut', mouth: 'open' }, rows: [['eye', 'They see', 'hard to wake, can’t swallow, little urine. Breathing stops, then starts.'], ['cftalk', 'Say', '“These pauses are expected. They don’t seem to hurt him.” “Talk to him. He may hear you.”', 'do'], ['hand', 'Do', 'wet the lips often. Stop drugs that no longer help, per order.']] },
    { label: 'Hours', sev: 'severe', breath: 'uneven', cap: 'Uneven. May sound wet.', look: { skin: '#cfa68c', hand: '#b99aa8', blot: 1, eyes: 'shut', mouth: 'open' }, rows: [['eye', 'They see', '<b>cool, purple hands and knees.</b> Rattling sound. Hard to feel a pulse at the wrist.'], ['cftalk', 'Say', '“The sound is like snoring. It is harder on us than on him.” “If you want to call someone, <b>call now.</b>”', 'do']] },
    { label: 'Last breaths', sev: 'critical', breath: 'jaw', cap: 'Only the jaw moves. Long gaps.', look: { skin: '#c9a793', hand: '#a98ba0', blot: 1, eyes: 'shut', mouth: 'open' }, rows: [['eye', 'They see', 'a breath, a long gap, one more breath.'], ['cftalk', 'Say', '“This is a reflex. We are close now.” Then be quiet and stay.', 'do']] },
    { label: 'After', sev: 'info', breath: 'none', cap: 'No breath.', look: { skin: '#c8ab98', hand: '#bda99c', eyes: 'shut', mouth: 'calm' }, rows: [['cftalk', 'Say', '<b>“He has died. I am so sorry.”</b> Not “he is gone” or “we lost him”.', 'do'], ['clock', 'Give', 'time. No one needs to leave now.']] }
  ], note: 'A map, not a clock. Some signs never come. Never promise a time.' };

  D.oTabs = { tabs: [{ label: 'Put it in order', icon: 'list', show: ['icorder'] }, { label: 'The rules', icon: 'check', show: ['icpick@rules'] }, { label: 'Is he calm?', icon: 'lungs', show: ['cfrdos'] }, { label: 'Dose or wait?', icon: 'syringe', show: ['hadecide'] }] };
  D.icorder = { title: 'The orders are signed', items: [
    { id: 'talk', text: 'Talk: the plan, who comes, what they will see', after: [], early: 'The family needs to know what will happen first.', why: '<b>OPO called already?</b> That call comes before support stops. Family ready? Someone still on the way? Faith leader, if they want one.' },
    { id: 'par', text: 'Paralytic off, twitches back', after: ['talk'], early: 'Talk first.', why: 'A paralyzed patient <b>can’t show you</b> pain or air hunger. Never start one for this.' },
    { id: 'sym', text: 'Comfort drugs in, patient looks calm', after: ['talk', 'par'], early: 'Talk first, and the paralytic must be gone: you can’t judge calm in a paralyzed patient.', why: 'Treat <b>before</b> you take anything away. Drip and extra doses at the bedside.' },
    { id: 'alarm', text: 'Monitor dark, alarms off, ICD shocks off', after: ['talk'], early: 'Talk first, so nobody is surprised by a dark screen.', why: 'Eyes on him, not on the screen. Watch from the desk if your unit does that.' },
    { id: 'drips', text: 'Pressors and other drips off', after: ['sym', 'alarm'], early: 'Comfort drugs and silent alarms come before this.', why: '<b>The comfort drip stays on.</b> Keep one good IV.' },
    { id: 'vent', text: 'Ventilator down or off, tube out if planned', after: ['drips'], early: 'Most units stop the drips first. Is he calm?', why: 'With respiratory therapy. Suction, towel, side position ready.' },
    { id: 'stay', text: 'Stay, score, give more if he needs it', after: ['vent'], early: 'This is the last step, and it does not end.', why: 'The first minutes after are the hardest. Be in the room.' }
  ], done: 'Units differ on drips or ventilator first. <b>The fixed part: talk, no paralytic, comfort before anything stops.</b>' };
  D.rules = { cols: 3, items: [
    { label: 'Opioid', icon: 'syringe', sev: 'severe', rows: [['syringe', 'Dose', 'per order. New to opioids: morphine often <b>2–4 mg IV</b>, or fentanyl 25–50 mcg, again every 10–15 minutes until calm. Already on opioids? Needs more.'], ['drop', 'Drip', 'needed doses again and again? Bolus first, then raise the drip, per order.'], ['info', 'Kidneys weak', 'ask for fentanyl or hydromorphone.']] },
    { label: 'No dose cap', icon: 'heart', sev: 'info', rows: [['heart', 'Rule', '<b>no upper limit, but a reason for every dose:</b> pain, hard breathing, fear.'], ['book', 'Double effect', 'the goal is comfort, even if breathing may slow. That is not killing.'], ['cfpaper', 'Chart', 'what you saw, what you gave, what changed.', 'do']] },
    { label: 'Benzo', icon: 'cfpill', sev: 'moderate', rows: [['cfpill', 'For', 'fear, restlessness, seizures. Midazolam often 1–2 mg IV, per order.'], ['warn', 'With', 'an opioid, not instead. It does not treat pain or air hunger well.']] },
    { label: 'Paralytic', icon: 'cfban', sev: 'critical', rows: [['cfban', 'Never', '<b>start one for this.</b> It hides suffering.', 'nv'], ['bolt', 'Running?', 'stop it, wait for twitches. Won’t wear off for a long time? The team decides, with deep sedation.'], ['info', 'Skill', '<a href="' + PAD + '#wake">Train-of-four</a>']] },
    { label: 'ICD', icon: 'cfmagnet', sev: 'severe', rows: [['bolt', 'Why', 'it can shock a dying person again and again.'], ['phone', 'Do', 'ask for an order, call device staff. <b>No time? A magnet</b> taped over the ICD stops shocks in most devices, only while it stays there. In some, shocks come back after hours. Device staff still need to turn shocks off.', 'do'], ['heart', 'Know', 'pacing goes on. Shocks off does not cause death.']] },
    { label: 'Ventilator', icon: 'lungs', sev: 'info', rows: [['lungs', 'Two ways', 'step the settings down, or take the tube out. Ask what the family wants to see.'], ['warn', 'Tell them', '<b>“He may live minutes, hours or days.”</b>', 'do'], ['droplets', 'Oxygen', 'room air is fine if he is calm.']] }
  ] };

  D.cfrdos = { items: [{ id: 'hr', label: 'Heart 110 or more' }, { id: 'rr', label: 'Breaths over 30' }, { id: 'rest', label: 'Can’t lie still' }, { id: 'belly', label: 'Belly sinks on breath in' }, { id: 'acc', label: 'Neck and shoulders lift' }, { id: 'grunt', label: 'Grunts' }, { id: 'flare', label: 'Nostrils flare' }, { id: 'fear', label: 'Looks afraid' }],
    zones: [{ max: 2, sev: 'info', text: '<b>Tap the signs you see.</b> Low here does not rule out distress: milder signs count too. Worried? Use the full scale, find the cause, treat per order.' }, { max: 16, sev: 'critical', text: '<b>3 or more: treat now,</b> per order. Fan, sit up, dose. Score again in 10–15 minutes.' }],
    note: 'Based on the Respiratory Distress Observation Scale (RDOS), for patients who can’t speak. Simplified: here each sign counts 2. The real scale also gives 1 point for milder signs, such as heart rate 90–109 or 19–30 breaths. <b>So this drawing can read too low: score real patients on the full scale.</b> A newer study used 4 as the line. Useless under a paralytic.' };
  D.hadecide = { title: 'Dose or wait?', opts: [{ id: 'd', label: 'Dose now', icon: 'syringe' }, { id: 'w', label: 'No dose', icon: 'hand' }], items: [
    { cue: '5 minutes after the tube came out. Breaths 34, shoulders lifting, brow tight.', ans: 'd', why: 'Air hunger. <b>Repeat the dose now,</b> stay, look again in minutes.' },
    { cue: 'Breaths 6, BP 62/30. Face smooth, hands loose.', ans: 'w', why: 'He is dying and comfortable. <b>Treat signs, not numbers.</b> No naloxone.' },
    { cue: 'Loud wet rattle. Face calm, body still.', ans: 'w', why: '<b>Turn him on his side, explain the sound.</b> Drying drugs per order: weak proof once it started.' },
    { cue: 'Three doses so far. He grunts and his eyes are wide.', ans: 'd', why: 'There is no cap. <b>Dose, and call for a stronger order.</b>' },
    { cue: 'He is calm. His son asks: “Can you give more, so it goes faster?”', ans: 'w', why: 'Say: <b>“I give it when he shows distress. He looks peaceful. This waiting is so hard.”</b>' }
  ], done: '<b>A reason for every dose. No reason to hold back when he suffers.</b>' };

  D.mTabs = { tabs: [{ label: 'Change the room', icon: 'cfbed', show: ['cfroom'] }, { label: 'The people', icon: 'cfpeople', show: ['icpick@people'] }] };
  D.cfroom = { start: 'Tap to turn an ICU room into his room.', items: [
    { id: 'mon', label: 'Screen dark', icon: 'cfbell', text: '<b>They look at him now,</b> not at the numbers.' },
    { id: 'rail', label: 'Rail down', icon: 'cfbed', text: '<b>Bed low, rail down</b> while family sits there. They can hold him.' },
    { id: 'chair', label: 'Chairs close', icon: 'cfchair', text: '<b>Say it out loud: “You can touch him.”</b> Many are afraid to.' },
    { id: 'light', label: 'Soft light', icon: 'cfbulb', text: 'Ceiling light off, blinds as they like.' },
    { id: 'music', label: 'His music', icon: 'cfnote', text: 'His songs, prayers, a voice message from far away.' },
    { id: 'home', label: 'Things from home', icon: 'cfphoto', text: 'Photo, own blanket, his cap. <b>“Tell me about this picture.”</b>' }
  ], done: '<b>Six small changes, no order needed for most.</b> Water, tissues, a quiet place to cry.' };
  D.people = { cols: 3, items: [
    { label: 'Children', icon: 'cfchild', rows: [['cftalk', 'Words', '<b>“dying”, “died”.</b> Not “sleeping” or “going away”.', 'do'], ['eye', 'First', 'tell them what they will see, hear and smell.'], ['check', 'Choice', 'come in, wait outside, or send a drawing. All are fine.']] },
    { label: 'Faith, rituals', icon: 'book', rows: [['cftalk', 'Ask', '<b>“Is there anything we should do, or never do?”</b> Before and after death.', 'do'], ['cfban', 'Don’t', 'guess from a name or a religion on the chart.', 'nv'], ['phone', 'Offer', 'chaplain, or their own leader.']] },
    { label: '3 wishes', icon: 'cfstar', rows: [['cfstar', 'Ask', '<b>“What are three small things that would matter?”</b> A last coffee, a dog visit, a wedding song.', 'do'], ['info', 'Know', 'a studied ICU project. Often done by bedside nurses.']] },
    { label: 'No family', icon: 'hand', rows: [['hand', 'Do', '<b>nobody dies alone.</b> Sit, hold his hand, say his name. Ask for a volunteer or chaplain.', 'do']] },
    { label: 'Far away', icon: 'phone', rows: [['phone', 'Do', 'video, or the phone at his ear. “You can tell him now.”', 'do']] },
    { label: 'Keepsakes', icon: 'heart', rows: [['heart', 'Offer', 'handprint, lock of hair, a heartbeat strip. <b>Ask first, never assume.</b>', 'do']] }
  ] };

  D.sfroad = { items: [
    { icon: 'clock', label: 'Pronounce', sev: 'info', rows: [['clock', 'Who', 'the provider. In some states an RN can, under policy. <b>Know your state.</b>'], ['cfpaper', 'Do', 'chart the time, who was there, who was called.', 'do']] },
    { icon: 'phone', label: 'Call OPO', sev: 'severe', rows: [['phone', 'When', '<b>every death,</b> and earlier when death is near: before support stops. Old or sick? Still call. Tissue and eyes may be possible.'], ['cfban', 'Don’t', 'bring up donation yourself. <a href="' + BD + '">Who asks?</a>', 'nv']] },
    { icon: 'search', label: 'Coroner case?', sev: 'critical', rows: [['search', 'Think of', 'injury, fall, overdose, suicide, violence, in custody, no clear cause. Rules differ by county.'], ['cfban', 'If yes', '<b>all lines and tubes stay in.</b> Don’t wash. Ask before family touches or takes things.', 'nv']] },
    { icon: 'hand', label: 'His body', sev: 'info', rows: [['hand', 'Do', 'head up a little, eyes closed, dentures in, clean, fresh sheet. ID tags. List his belongings.', 'do'], ['cftalk', 'Ask', '“Would you like to help wash him?” Talk to him as before.']] },
    { icon: 'cfpeople', label: 'His family', sev: 'moderate', rows: [['clock', 'Give', 'time and a name to call. Written steps for the funeral home.', 'do'], ['heart', 'Later', 'a card or call, grief support. Ask about risk: alone, sudden death, talk of not going on.']] },
    { icon: 'user', label: 'You', sev: 'info', rows: [['cfpeople', 'Pause', '<b>one quiet minute together.</b> Then 5 minutes: what went well, what was hard?', 'do'], ['heart', 'You too', 'grief is normal here. Peer support, employee assistance.']] }
  ] };

  var TP = { eol: 'End-of-life', act: 'end-of-life and palliative care', don: 'organ donation', fam: 'Provide patient and family-centered care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['6. ' + TP.eol] }, { label: 'Nursing actions', icon: 'check', items: [TP.fam] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.act, TP.don] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Before the tube comes out', plan: [TP.eol, TP.act], q: 'Mr. F’s family and team agreed to stop life support today. He is on norepinephrine, fentanyl, and a cisatracurium drip that is still running. What must happen first?',
      options: ['Turn the norepinephrine off and dim the screen', 'Take the breathing tube out with the family there', 'Raise the fentanyl, then go on as planned', 'Stop the cisatracurium and wait for twitches'], answer: 3, why: 'Paralyzed, he could be in pain or short of breath and nobody would see it. Twitches back first, then comfort, then the rest.' },
    { tag: 'After the tube', plan: [TP.act], q: 'Ten minutes after the tube is out, Mrs. G breathes 36 times a minute. Her nostrils flare and she looks afraid. She got morphine 2 mg IV 12 minutes ago. The order says to repeat every 10 minutes as needed. What should the nurse do?',
      options: ['Repeat the morphine and stay with her', 'Wait until a full 30 minutes have passed', 'Ask to have the breathing tube put back in', 'Hold it, because more could stop her breathing'], answer: 0, why: 'Clear signs of distress and a valid order. Fear of the dose is not a reason to let her suffer.' },
    { tag: 'The shocks', plan: [TP.act], q: 'Mr. H is on comfort care in the ICU and close to death. His ICD has just shocked him twice. His daughter is in tears. The device team is an hour away. What helps fastest?',
      options: ['Amiodarone 150 mg IV, per protocol', 'Moving him to a bed with a better monitor', 'A magnet over the ICD, per protocol', 'Explaining that the ICD will stop by itself'], answer: 2, why: 'A magnet stops shocks in most ICDs while it stays on the chest. Pacing goes on. Device staff can then turn shocks off for good.' },
    { tag: 'The sound', plan: [TP.fam], q: 'Ms. J is in her last hours. Her breathing rattles, but her face is relaxed. Her brother says, “She’s drowning!” What is the best response?',
      options: ['Suction deep in the throat until the sound stops', 'Turn her on her side and explain the sound', 'Start oxygen with a face mask at 10 L/min', 'Ask him to wait outside until it is quiet'], answer: 1, why: 'She is too deeply asleep to clear her throat, and shows no distress. Deep suction can hurt. Position and plain words help them both.' },
    { tag: 'After a fall', plan: [TP.eol, TP.don], q: 'Mr. L died four hours after a fall from a ladder. His wife asks you to take the tubes out before their children come in. What should the nurse do?',
      options: ['Take all of them out, then call the coroner', 'Leave them in, explain why, and cover them', 'Take out the breathing tube, leave the rest in', 'Tell her that the children should not visit'], answer: 1, why: 'An injury death is usually a coroner or medical examiner case, so lines stay until they release him. Prepare the children, cover what you can, and call the OPO too.' }
  ];
  D.refs = {
    list: [
      'Downar J, Delaney JW, Hawryluck L, Kenny L. Guidelines for the withdrawal of life-sustaining measures. Intensive Care Med. 2016;42(6). doi:10.1007/s00134-016-4330-7.',
      'Hawryluck LA, Harvey WRC, Lemieux-Charles L, Singer PA. Consensus guidelines on analgesia and sedation in dying intensive care unit patients. BMC Med Ethics. 2002;3:3.',
      'Clinical practice guidelines for sustained neuromuscular blockade in the adult critically ill patient. Crit Care Med. 2016. PMID 27755068.',
      'Hui D, et al. Clinical signs of impending death in cancer patients. Oncologist. 2014. PMID 24760709.',
      'Campbell ML, et al. A Respiratory Distress Observation Scale for patients unable to self-report dyspnea. J Palliat Med. 2010;13(3):285-290.',
      'Campbell ML, Templin TN. Intensity cut-points for the Respiratory Distress Observation Scale. Palliat Med. 2015.',
      'Campbell ML, Yarandi HN, Mendez M. A two-group trial of a terminal ventilator withdrawal algorithm. J Palliat Med. 2015.',
      'Vanderbilt University Medical Center. Caring for imminently dying patients. Penn Medicine. Comfort care guideline. University of South Alabama. Comfort care orders. (Search extracts.)',
      'Heart Rhythm Society expert consensus statement on the management of cardiovascular implantable electronic devices in patients nearing end of life. 2010.',
      'Interventions for noisy breathing in patients near to death. Cochrane Database Syst Rev. 2008. PMID 18254072.',
      'van Esch HJ, et al. Effect of prophylactic subcutaneous scopolamine butylbromide on death rattle in patients at the end of life: the SILENCE randomized clinical trial. JAMA. 2021;326(13):1268-1276.',
      'Cook D, et al. Personalizing death in the intensive care unit: the 3 Wishes Project: a mixed-methods study. Ann Intern Med. 2015;163(4):271-279.',
      'NHS Highland. Cardiac devices guidelines: magnet use and turning off ICD shocks. rightdecisions.scot.nhs.uk. (Search extract.)',
      '42 CFR 482.45. Condition of participation: organ, tissue, and eye procurement.',
      'Washington State Nursing Commission; South Carolina Board of Nursing. Pronouncement of death by registered nurses. NYC and San Diego County medical examiners: reporting a death.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and abstracts, no clinical source in full. Morphine doses differ by hospital: 2 mg every 10 minutes to 2–10 mg every 15 minutes; 2–4 mg matches our other pages. The OPO rule says “timely” when death is near; your hospital’s OPO agreement sets the exact moment. Sources differ on the RDOS line (3 or 4) and on a paralytic that won’t wear off. Common teaching without a source opened: pressors before ventilator, midazolam in this setting, family words, care of the body. Dying signs: studied in cancer patients. Donation rules match our Brain death page. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders, your state’s law and your hospital’s comfort care policy.'
  };
  window.SHOCK_DATA = D;
})();
