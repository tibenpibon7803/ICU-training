/*
 * Substance use disorder — STANDARD-format lesson (Behavioral 3i, test plan I.D.3i). Page data for ShockUI + CardioUI (meds, spot) +
 * LessonUI (redflags, case) + IcpUI icpick (assets/skills/icp.js) + SafeUI sfclock, sfciwa, sfnalo, tox (assets/behav/safe.js).
 *
 * SOURCES, number by number. [F] = full text (the parts used here), [S] = abstract, summary or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  CLOCK     [S] First signs about 6 h after the last drink; hallucinations 12-48 h; seizures 6-48 h; delirium from 48 h, up to 5 days, some sources 3 to 8 days (StatPearls and reviews). [L] seizures 6-48 h (seizure-data.js). [T] tremor 6-24 h.
 *            Vital signs on the slider are a teaching model, not data. [T]
 *  CIWA-Ar   [S] 10 items, 0-67, patient must be able to answer; 14-23% of patients with an order could not communicate; used in 3 of 37 intubated ICU patients (Steel 2021). Bands under 10, 10-18, 19+ (ASAM 2020 as quoted in its pocket guide and a PSNet case);
 *            other sources use 8/15 or 8/20. Not advised in delirium (StatPearls). Item wording is our own. RASS-based dosing: used by units, not validated [S]. Light goal RASS 0 to -2 and rescoring times [T].
 *  LOW SCORE [S] Patients at risk of severe or complicated withdrawal (past seizure or delirium) get preventive medicine; no drug is an option under 10 only when that risk is minimal (ASAM 2020, guideline and pocket guide).
 *  ALCOHOL   [S] Symptom-triggered dosing: shorter stay, less drug (ASAM summary). Lorazepam 1 to 4 mg by score (WellSpan protocol), 2-4 mg IV or diazepam 10-20 mg IV every 15-30 min in severe cases (UCSF handbook). Phenobarbital 10 mg/kg IV once (Rosenson 2013 trial, slide summary);
 *            hospital protocols 5-15 mg/kg ideal weight. Dexmedetomidine, clonidine: add-on only, not alone for seizures or delirium (ASAM V.36). Magnesium: replace if low, no proof as a withdrawal treatment (V.9, V.40). Thiamine for every ICU patient in withdrawal (V.8).
 *            [L] thiamine 500 mg IV three times a day over 30 min if Wernicke suspected, glucose never waits (enceph-data.js). [L] phosphate under 2.0 mg/dL or down more than 0.5 (nutrition-data.js). [L] dexmedetomidine 0.2-0.7 mcg/kg/h, many units to 1.5 (pad-data.js).
 *  OPIOID    [S] Naloxone 0.04-0.1 mg first in opioid-dependent patients, titrate to breathing (StatPearls NBK441910); 0.04-0.4 mg [L enceph-data.js header]. Acts 20-90 min; drip = two-thirds of the dose that worked, per hour (Calgary sheet, StatPearls). [T] goal of 12 breaths. Slider model [T].
 *            [S] No pulse: CPR first; an opioid antagonist may be reasonable if it does not interrupt high-quality CPR (AHA 2025, Part 10). [T] nose and muscle doses are larger than IV steps (nasal spray 4 mg, see WORDS).
 *            [S] COWS: 11 signs, 5-12 mild, 13-24 moderate, 25-36 moderately severe, over 36 severe. Start score for buprenorphine differs (over 7 on some forms, over 10 preferred on others).
 *            [S] Continue buprenorphine and methadone in hospital (SHM statement); do not routinely stop buprenorphine for surgery (Kohan 2021); divide the daily dose for pain; call the clinic to confirm dose and last day. Methadone QTc: 450-500 weigh and watch, over 500 fix and discuss alternatives.
 *            [S] Medetomidine: 165 patients in Philadelphia, fast heart, high BP, vomiting, dexmedetomidine worked (MMWR May 2025); starts within about 4-6 h, vomiting first, clonidine first line, dexmedetomidine for severe (news summaries of ASAM guidance, November 2026). Long sleep after naloxone: watch breathing, not waking (Philadelphia 2025).
 *            [T] xylazine: slow heart, wounds; naloxone does not reverse it.
 *  STIMULANT [F] ASAM/AAAP 2023 (PMC11105801): benzodiazepines first for agitation and the overdriven state; over 40.5 C ice or cold water bath, less hot: mist and fan; beta-blocker debate, labetalol or carvedilol preferred if one is used; QRS wide = sodium bicarbonate; avoid restraints unless needed.
 *  OTHER     [S] Benzodiazepine withdrawal within 2 days (short-acting), 2-7 days (long-acting). GHB 1-6 h after last use, delirium in over half if untreated, very high doses may be needed. Gabapentin 12 h to 7 days. [T] flumazenil can cause seizures.
 *            [S] Nicotine patch in ICU: no more harm in a pilot trial, mixed proof for agitation. [S] Cannabis hyperemesis: hot showers, capsaicin cream mixed proof, haloperidol or droperidol may help, avoid opioids.
 *  TOXIDROME [S] Merck table and reviews: pupils, skin, bowel, vital signs. Patient numbers are invented to fit.
 *  WORDS     [S] NIDA Words Matter. [S] 10-20% of hospital stays with opioid use disorder end early; untreated pain, withdrawal and stigma are the reasons given. [S] Naloxone 4 mg nasal spray sold without a prescription (FDA 2023, 2026).
 * PATIENTS (fictional), each used once.  Case: Mr. R, 52, he. CIWA 22 = 3+2+4+1+0+1+4+4+3+0.
 *   Quiz: Mr. T, Ms. B, Mr. G, Ms. K, Mr. N, Mrs. L, Mr. D, Ms. V.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', EN = '../neurological/encephalopathy.html', NU = '../gastrointestinal/malnutrition.html', SZ = '../neurological/seizure-disorders.html', PAD = '../skills/sedation-pain-delirium.html', X = window.SafeUI;
  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3i. Substance use disorder' }],
    end: 'Done with substance use disorder?',
    next: { pre: 'Next', label: 'Suicidal ideation', href: 'suicidal-ideation.html' },
    endLinks: [{ label: 'Related: encephalopathy', href: EN, icon: 'brain' }]
  };
  D.page = {
    title: 'Substance use disorder',
    lead: 'A treatable illness. Your job: spot withdrawal early, keep them breathing, keep them here.',
    eyebrow: 'CCRN test plan · Behavioral 3i',
    format: { type: 'standard', min: 22 },
    hero: ['#12343b', '#1f6f78', '#ffc078'],
    chips: ['When was the last drink?', 'Breathing before naloxone', 'Withdrawal is not bad behavior'],
    sections: [
      { id: 'key', nav: 'Alcohol clock', title: 'Key picture: hours since the last drink', components: ['sfclock'] },
      { id: 'ciwa', nav: 'CIWA-Ar', title: 'Score it, then treat it', components: ['sfciwa'] },
      { id: 'alcohol', nav: 'Treat', title: 'Treat alcohol withdrawal', components: ['icpick@alc'] },
      { id: 'opioid', nav: 'Overdose', title: 'Opioid overdose: breathing first', components: ['sfnalo'] },
      { id: 'opi2', nav: 'Opioids', title: 'Opioids: the days after', components: ['icpick@opi'] },
      { id: 'other', nav: 'Others', title: 'Stimulants and the rest', components: ['icpick@oth'] },
      { id: 'tox', nav: 'Match it', title: 'Game: which drug group?', components: ['spot@toxi'] },
      { id: 'words', nav: 'Words', title: 'Words that help', components: ['spot@words'] },
      { id: 'home', nav: 'Before home', title: 'Before they go', components: ['icpick@home'] },
      { id: 'meds', nav: 'Meds', title: 'Drug cards', sub: 'Adult doses, per order and protocol.', components: ['meds'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: “just nervous”', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.sfclock = {
    start: 18,
    sick: [[0, 84, 132, 78, 36.8, 16, 0, 0], [8, 98, 144, 86, 37.0, 18, .3, 1], [24, 112, 158, 94, 37.4, 20, .7, 1], [48, 122, 168, 98, 37.9, 22, .9, 2], [72, 136, 176, 102, 38.7, 26, 1, 3], [96, 120, 160, 94, 38.2, 22, .8, 3]],
    calm: [[0, 84, 132, 78, 36.8, 16, 0, 0], [8, 96, 142, 84, 37.0, 18, .3, 1], [24, 92, 138, 82, 37.0, 17, .15, 0], [48, 86, 132, 80, 36.9, 16, 0, 0], [96, 80, 126, 76, 36.8, 16, 0, 0]],
    bars: [{ label: 'Shaky, sweaty', from: 6, to: 24, sev: 'moderate' }, { label: 'Seizures', from: 6, to: 48, sev: 'critical' }, { label: 'Sees, hears things', from: 12, to: 48, sev: 'severe' }, { label: 'DTs: delirium', from: 48, to: 96, sev: 'critical' }],
    phases: [
      { from: 0, title: 'Quiet. Ask now', sev: 'info', rows: [['sftalk', 'Ask', '“When was your last drink? Ever had shakes, a seizure or DTs?”', 'do']] },
      { from: 6, title: 'Shaky, sweaty, sick', sev: 'moderate', rows: [['list', 'Do', 'start scoring, give the first dose per protocol, thiamine.', 'do'], ['warn', 'Trap', 'looks like pain, anxiety or sepsis. Check those too.']] },
      { from: 12, title: 'Seizure window. May see things', sev: 'severe', rows: [['bolt', 'Do', 'suction and oxygen ready. Seizure = benzodiazepine, check glucose. <a href="' + SZ + '">Seizures</a>', 'do'], ['eye', 'Hallucinosis', 'sees or hears things but <b>knows where he is.</b>']] },
      { from: 48, title: 'DTs: confused, hot, can die', sev: 'critical', rows: [['thermo', 'See', 'confused, picks at the air, fever, fast heart, high BP.'], ['phone', 'Do', '<b>call now.</b> ICU care, drugs by vein, fluids, K⁺, Mg²⁺, phosphate.', 'do']] }
    ],
    calmTitle: 'Treated early: calmer, not done',
    calmRows: [['check', 'Goal', 'calm, easy to wake, breathing well.'], ['clock', 'Keep', 'scoring and watching. Early treatment lowers the risk, it does not erase it.', 'do']],
    note: 'Vital signs are a teaching model. Times overlap and differ: DTs can start as late as day 8 in some reports.'
  };

  D.sfciwa = {
    ask: [['gi', 'Nausea', 7], ['brain', 'Headache', 7], ['pulse', 'Anxiety', 7], ['hand', 'Itch, crawling skin', 7], ['sfear', 'Sounds too loud', 7], ['sfsun', 'Lights, seeing things', 7]],
    see: [['hand', 'Tremor, arms out', 7], ['drop', 'Sweat', 7], ['user', 'Restless', 7], ['clock', 'Date and place wrong', 4]],
    presets: [{ label: 'Early', v: [1, 1, 2, 0, 0, 0, 2, 1, 1, 0] }, { label: 'Middle', v: [2, 2, 3, 0, 0, 1, 3, 2, 2, 0] }, { label: 'Severe', v: [3, 2, 4, 1, 0, 1, 4, 4, 3, 0] }], start: 1,
    zones: [
      { max: 9, sev: 'normal', text: '<b>Mild.</b> Often no drug yet. Quiet room, fluids, score again on time. <b>Past withdrawal seizure or DTs? Call now:</b> may need a dose even at a low score.' },
      { max: 18, sev: 'moderate', text: '<b>Moderate.</b> Give the protocol dose. Score again, often in about an hour.' },
      { max: null, sev: 'critical', text: '<b>Severe.</b> Dose now, call the provider, score again soon. ICU care.' }
    ],
    no: [['lungs', 'When', 'on a ventilator, delirious, or can’t answer. <b>CIWA-Ar is then not valid.</b> Don’t guess the answers.'], ['gauge', 'Use', '<b>RASS</b> plus what you see: heart rate, BP, sweat, tremor, fever. Dose to the ordered goal, often 0 to −2.', 'do'], ['search', 'Also look', 'pain, low oxygen, low sugar, infection, full bladder. <a href="' + PAD + '">RASS, CAM-ICU</a>'], ['list', 'Ask for', 'an order written for this patient, not a CIWA order.', 'do']],
    note: 'Item names are in our own words. Cut-offs differ: many hospital forms treat from 8. Use yours. RASS-based dosing is common but not well tested.'
  };

  D.alc = { cols: 3, start: 0, items: [
    { label: 'First drug', sev: 'info', rows: [['syringe', 'Give', '<b>lorazepam or diazepam</b> when the score says so. Less drug and shorter stays than fixed times.', 'do'], ['kidney', 'Pick', 'older or bad liver: often lorazepam. Diazepam lasts long and tapers itself.'], ['lungs', 'After each dose', 'sedation, breathing, SpO₂, then score again.', 'do']] },
    { label: 'Not enough?', sev: 'severe', rows: [['syringe', 'Phenobarbital', 'added or used instead, per protocol. Lasts for days. <b>Stacks with benzodiazepines:</b> watch breathing.'], ['drop', 'Dexmedetomidine', '<b>only an add-on.</b> Calms the pulse. Does not stop seizures or DTs.', 'nv'], ['lungs', 'Very severe', 'propofol and a ventilator.']] },
    { label: 'Vitamins, salts', sev: 'moderate', rows: [['star', 'Thiamine', 'IV for everyone in ICU withdrawal. Confused, odd eyes or unsteady? High dose, often <b>500 mg three times a day.</b> <a href="' + EN + '">Wernicke</a>', 'do'], ['drop', 'Glucose', 'low sugar: dextrose now, thiamine with it. <b>Never wait.</b>', 'do'], ['flask', 'Mg²⁺, K⁺, phosphate', 'check and replace. They fall more once food starts. <a href="' + NU + '">Refeeding</a>']] }
  ] };

  D.sfnalo = {
    texts: {
      start: '<b>4 breaths a minute, blue lips.</b> Call for help. What comes first?',
      bag: '<b>Right.</b> Air first: open the airway, bag-mask with oxygen. Now small steps of naloxone.',
      bag2: '<b>Right.</b> Air first, again. Now naloxone again, and ask for a drip.',
      nobag: '<b>Still not enough air.</b> Bag-mask while the drug works.',
      more: '<b>A little better.</b> Wait 2 to 3 minutes, then one more small step.',
      goal: '<b>Stop here.</b> He breathes on his own. Still sleepy is fine. Goal: <b>breathing, not wide awake.</b> Now see one hour later.',
      much: '<b>Too much, too fast.</b> Vomiting, pain, panic, pulling lines. No pulse? <b>CPR first,</b> naloxone must not delay it. With no IV, bigger nose or muscle doses are normal: follow the protocol.',
      wait: '<b>6 breaths again.</b> Naloxone lasts 20 to 90 minutes. Many opioids last longer. Support breathing again.',
      dripBig: '<b>2 mg was more than he needed.</b> Give the smallest dose that brings breathing back, then a drip of two-thirds of <b>that</b> dose per hour, per order. ICU watch.',
      drip: '<b>{t} mg worked,</b> so repeat it and start the drip: two-thirds of that per hour = <b>{d} mg/h</b>, per order. ICU watch, SpO₂, CO₂ if you have it.'
    },
    note: 'Teaching model: real people need more or less. Hospital start is often 0.04 to 0.4 mg IV, per order. <b>Breathing but not waking?</b> Other sedatives may be on board: don’t chase it with more naloxone.'
  };

  D.opi = { cols: 3, start: 0, items: [
    { label: 'Withdrawal', sev: 'moderate', rows: [['face', 'See', 'big pupils, yawning, goose bumps, runny nose, cramps, diarrhea.'], ['list', 'COWS', '11 signs. <b>5–12 mild, 13–24 moderate, 25–36 strong, over 36 severe.</b>'], ['sfwarm', 'Treat it', 'it is misery, and the top reason people leave. Ask for buprenorphine or methadone.', 'do']] },
    { label: 'Home medicine', sev: 'info', rows: [['phone', 'Verify', 'call the clinic or pharmacy: <b>dose and last day taken.</b> Days missed? Don’t give the full old dose: call.', 'do'], ['check', 'Continue', '<b>buprenorphine and methadone, also around surgery.</b>', 'do'], ['pulse', 'Methadone', 'EKG. QTc over 500 ms: call, fix K⁺ and Mg²⁺, look at other QT drugs.'], ['sfban', 'Don’t', 'stop it because of pain, NPO or a “new start”.', 'nv']] },
    { label: 'Pain', sev: 'severe', rows: [['info', 'Truth', 'the daily dose treats the illness, <b>not today’s pain.</b>'], ['syringe', 'Add', 'nerve block, acetaminophen, ketamine, and stronger opioid on top, per order. Daily dose may be split every 6–8 h.', 'do'], ['sftalk', 'Say', '“I believe you. Let’s get ahead of it.”', 'do']] },
    { label: 'Mixed-in drugs', sev: 'critical', rows: [['warn', 'Today', 'fentanyl often comes mixed with <b>xylazine or medetomidine</b>: long sleep, slow heart. Naloxone won’t wake those. <b>Watch breathing.</b>'], ['pulse', 'Then', 'medetomidine withdrawal, within hours: <b>vomiting, very fast heart, very high BP.</b> Call: clonidine, or dexmedetomidine drip.', 'do'], ['bandage', 'Skin', 'xylazine: deep wounds, also away from needle sites.']] },
    { label: 'Supply changes', sev: 'info', rows: [['phone', 'Ask', 'poison center <b>1-800-222-1222</b> and your health department: what is in the supply here now?', 'do'], ['flask', 'Urine test', 'the usual screen can miss fentanyl, xylazine and medetomidine.']] }
  ] };

  D.oth = { cols: 3, start: 0, items: [
    { label: 'Stimulants', sev: 'critical', rows: [['bolt', 'See', 'cocaine, meth: wide pupils, sweat, chest pain, <b>hot.</b>'], ['syringe', 'First', '<b>benzodiazepine.</b> It lowers heart rate, BP and heat.', 'do'], ['thermo', 'Hot', 'cool now. Above about 40.5 °C: cold water bath or ice, team there. Avoid restraints.', 'do'], ['heart', 'Beta-blocker', '<b>pause and ask.</b> Debated. If used, often labetalol.', 'nv']] },
    { label: 'Benzo stop', sev: 'severe', rows: [['clock', 'When', 'short-acting: within 2 days. Long-acting: up to a week.'], ['warn', 'Risk', 'seizures, like alcohol. Home dose not ordered? <b>Ask today.</b>', 'do'], ['sfban', 'Flumazenil', 'can start a seizure.', 'nv']] },
    { label: 'GHB', sev: 'severe', rows: [['clock', 'Fast', 'starts 1–6 hours after the last dose.'], ['brain', 'Then', 'severe delirium. May need very high doses and ICU.']] },
    { label: 'Gabapentin', sev: 'moderate', rows: [['clock', 'When', '12 hours to 7 days after a sudden stop.'], ['eye', 'See', 'restless, sweaty, confused, seizures.'], ['check', 'Fix', 'restart per order. Dose by kidneys.', 'do']] },
    { label: 'Nicotine', sev: 'info', rows: [['clock', 'Within hours', 'edgy, restless, hungry. Easy to miss.'], ['check', 'Offer', 'a patch on day 1, per order. Proof for ICU agitation is mixed.', 'do']] },
    { label: 'Cannabis', sev: 'moderate', rows: [['gi', 'Hyperemesis', 'vomiting again and again, <b>better in a hot shower.</b>'], ['check', 'Helps', 'fluids, haloperidol or droperidol (check QTc), maybe capsaicin cream. Only stopping cures it.', 'do'], ['sfban', 'Avoid', 'opioids.', 'nv']] }
  ] };

  function T(o) { return X ? X.tox(o) : ''; }
  D.toxi = {
    title: 'Look at the face', prompt: 'Pupils? Wet or dry? Breathing?', cols: 2,
    labels: { it: 'It’s ', right: 'Right: ', next: 'Next patient', perfect: 'perfect. Your eyes did the work.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'opi', label: 'Opioid' }, { id: 'sti', label: 'Stimulant' }, { id: 'dry', label: 'Anticholinergic' }, { id: 'wet', label: 'Cholinergic' }, { id: 'sed', label: 'Sedative, alcohol' }],
    cases: [
      { fig: T({ pupil: 2, lid: .7, cyan: 1, mouth: 'open', v: [58, '96/58', 5, '36.0'], skin: 'Cool, not sweaty', gut: 'Quiet', alt: 'Tiny pupils, heavy lids, blue lips' }), clues: ['Hard to wake'], answer: 'opi', why: 'Tiny pupils + slow breathing. Bag-mask, then naloxone.' },
      { fig: T({ pupil: 10, brow: 'down', sweat: 1, flush: 1, mouth: 'down', v: [148, '204/118', 26, '39.6'], skin: 'Hot and wet', gut: 'Active', alt: 'Wide pupils, sweating, angry' }), clues: ['Can’t sit still, chest pain'], answer: 'sti', why: 'Everything is up, and the skin is <b>wet.</b> Benzodiazepine, cooling, EKG.' },
      { fig: T({ pupil: 10, brow: 'up', flush: 1, dry: 1, v: [132, '148/88', 20, '38.9'], skin: 'Red, hot, dry', gut: 'Silent, bladder full', alt: 'Wide pupils, red dry skin' }), clues: ['Mumbles, picks at the sheet'], answer: 'dry', why: 'Wide pupils, but <b>dry</b> and no bowel sounds. Think diphenhydramine and similar. Cool, benzodiazepine, bladder scan, poison center.' },
      { fig: T({ pupil: 2, sweat: 1, drool: 1, pale: 1, mouth: 'open', brow: 'up', v: [46, '102/60', 30, '36.7'], skin: 'Soaked', gut: 'Loud, diarrhea', alt: 'Tiny pupils, tears, drooling, sweating' }), clues: ['Wet, bubbling lungs'], answer: 'wet', why: 'Everything leaks. Pesticides, for example. <b>Protect yourself,</b> take off clothes, suction, atropine.' },
      { fig: T({ pupil: 5, lid: .8, pale: 1, v: [64, '98/60', 9, '35.9'], skin: 'Cool', gut: 'Quiet', alt: 'Middle-size pupils, eyes nearly closed' }), clues: ['Slurred, then asleep. Naloxone changed nothing'], answer: 'sed', why: 'Sleepy with <b>normal pupils.</b> Support the airway. Check glucose and look for a head injury.' }
    ]
  };

  D.words = {
    title: 'Say it or change it?', prompt: 'You hear this at handoff.', cols: 2,
    labels: { it: 'Answer: ', right: 'Right: ', next: 'Next phrase', perfect: 'perfect. Words are care.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'y', label: 'Helps', icon: 'check', sev: 'normal' }, { id: 'n', label: 'Change it', icon: 'refresh', sev: 'severe' }],
    cases: [
      { clues: ['“He’s an alcoholic, frequent flyer.”'], answer: 'n', why: 'Say: “He has alcohol use disorder. This is his third stay.”' },
      { clues: ['“She uses fentanyl. Last use was this morning.”'], answer: 'y', why: 'Person first, facts, no judging.' },
      { clues: ['“Her urine was dirty.”'], answer: 'n', why: 'Say: “Her urine test was positive for…”' },
      { clues: ['“He’s drug-seeking.”'], answer: 'n', why: 'Say: “His pain is 8 of 10. The last dose lasted two hours.”' },
      { clues: ['“Thank you for telling me. It helps me keep you safe.”'], answer: 'y', why: 'Honest patients get safer doses.' },
      { clues: ['“He’s in recovery, three years.”'], answer: 'y', why: 'Good news worth passing on. Ask how to protect it when pain drugs are needed.' }
    ]
  };

  D.home = { cols: 2, start: 0, items: [
    { label: 'Ask everyone', sev: 'info', rows: [['list', 'Screen', 'a few short questions, same for all patients.'], ['sftalk', 'Talk 5 minutes', '“What do you like about it? What worries you? What would you like to change?”', 'do'], ['right', 'Refer', 'addiction team, social work, first visit booked. This is <b>SBIRT:</b> screen, brief talk, refer.', 'do']] },
    { label: 'Naloxone kit', sev: 'normal', rows: [['sfkit', 'In the hand', '<b>nasal spray before they leave,</b> not only a prescription. Also sold without one.', 'do'], ['sfduo', 'Teach family', 'can’t wake? <b>Call 911, spray, breathe for them, stay.</b> Not better in 2 to 3 minutes: second spray.', 'do'], ['warn', 'Risk', 'after days without opioids, <b>the old amount can kill.</b> Say it.']] },
    { label: 'Wants to leave now', sev: 'severe', rows: [['search', 'Ask why', 'usually <b>pain, withdrawal, feeling judged,</b> or someone at home. Fix that first.', 'do'], ['phone', 'Call', 'the provider now. Can they understand the risks?', 'do'], ['sfkit', 'If they go', 'naloxone, medicines, wound care, a visit, “come back any time”.', 'do'], ['sfban', 'Don’t', 'punish or send away with nothing.', 'nv']] },
    { label: 'Start treatment here', sev: 'info', rows: [['check', 'Works', 'medicine started in hospital, with the next dose arranged. Bridge the gap: who gives tomorrow’s dose?', 'do'], ['sfwarm', 'Say', '“Going back to use is part of the illness for many. We try again.”']] }
  ] };

  D.meds = {
    labels: { give: 'Do', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'a',
    groups: [{ id: 'a', label: 'Alcohol' }, { id: 'b', label: 'Opioid' }],
    items: [
      { id: 'lor', group: 'a', name: 'Lorazepam', icon: 'syringe', tag: 'first', dose: 'Often 1–4 mg by score', give: ['Dose to the score or RASS goal', 'Score again after every dose'], hold: ['Too sleepy, slow breathing: hold, call', 'Very high IV doses for days: acid blood'] },
      { id: 'dia', group: 'a', name: 'Diazepam', icon: 'syringe', tag: 'first', dose: 'Severe: often 10–20 mg IV', give: ['Works fast, lasts long', 'Few doses may be enough'], hold: ['<b>Builds up</b> in older people and bad liver', 'Breathing, also hours later'] },
      { id: 'phb', group: 'a', name: 'Phenobarbital', icon: 'sfpill', tag: 'ICU', dose: 'Often 10 mg/kg ideal weight IV, once', give: ['Slow infusion, per protocol', 'SpO₂, BP and sedation checks'], hold: ['Already sleepy, or many benzodiazepine doses in', 'Lasts days. No reversal drug'] },
      { id: 'dex', group: 'a', name: 'Dexmedetomidine', icon: 'drop', tag: 'add-on', dose: 'Label 0.2–0.7 mcg/kg/h', give: ['Only <b>with</b> a benzodiazepine or phenobarbital'], hold: ['Slow heart, low BP', '<b>Calm monitor can hide</b> a coming seizure'] },
      { id: 'nal', group: 'b', name: 'Naloxone', icon: 'syringe', tag: 'breathing', dose: '0.04–0.4 mg IV, small steps', give: ['Bag-mask first', 'Stop when breathing is good'], hold: ['<b>Wears off in 20–90 min:</b> watch', 'Fast big dose: vomiting, pain'] },
      { id: 'bup', group: 'b', name: 'Buprenorphine', icon: 'sfpill', tag: 'continue', dose: 'Home dose, verified', give: ['Under the tongue until gone. No swallowing', 'Continue around surgery'], hold: ['First dose <b>too early after fentanyl</b> brings sudden withdrawal. Use the COWS rule in your protocol'] },
      { id: 'met', group: 'b', name: 'Methadone', icon: 'sfpill', tag: 'continue', dose: 'Home dose, verified by the clinic', give: ['Ask: dose, last day taken', 'EKG for QTc'], hold: ['<b>Sleepy: hold and call.</b> It peaks late', 'QTc over 500 ms: call'] },
      { id: 'clo', group: 'b', name: 'Clonidine', icon: 'sfpill', tag: 'comfort', dose: 'Per order', give: ['Sweats, fast heart, cramps', 'Medetomidine withdrawal: a main drug'], hold: ['Low BP, slow heart', 'Never stop it suddenly'] }
    ]
  };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'thermo', label: 'Confused and hot', when: 'day 2 to 4 without alcohol', sev: 'critical', signs: ['Does not know where he is, picks at air', 'HR over 120, fever'], do: ['<b>Say:</b> “Hour 60 since the last drink, new confusion, 38.7. I think DTs. I need you here.”', 'Check glucose. Look for infection too'] },
    { icon: 'lungs', label: 'Sleepy after naloxone worked', when: '20 to 90 minutes later', sev: 'critical', signs: ['Under 10 breaths, SpO₂ falls'], do: ['Bag-mask, repeat the dose that worked, ask for a drip'] },
    { icon: 'pulse', label: 'Vomiting, HR 160, BP 220', when: 'hours after fentanyl', sev: 'critical', signs: ['Opioid drugs do not help'], do: ['Think <b>medetomidine withdrawal.</b> Call now'] },
    { icon: 'flask', label: 'Phosphate falls', when: 'after food starts', sev: 'severe', signs: ['Weak, short of breath, odd rhythm'], do: ['Phosphate under 2.0: call, replace, slow the feeds per order'] }
  ] };

  D.case = {
    title: 'Mr. R, 52, broken hip',
    intro: 'Admitted yesterday evening. Surgery went well. Now he is sweaty, his hands shake, and the note says “anxious”.',
    tiles: [{ key: 'hr', label: 'HR' }, { key: 'bp', label: 'BP' }, { key: 'spo2', label: 'SpO₂' }, { key: 'rr', label: 'RR' }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 130 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 130 }, spo2: { lo: 94, critLo: 89 }, rr: { lo: 12, hi: 22, critLo: 8, critHi: 32 } },
    start: { hr: 116, sbp: 164, dbp: 96, spo2: 96, rr: 22 },
    steps: [
      { label: 'Ask', cue: 'Pain is 3 of 10. Glucose is 118. What do you say?', options: [
        { text: '“You’re not one of those heavy drinkers, are you?”', why: 'It tells him the right answer is no.' },
        { text: '“When was your last drink? I ask everyone, to keep you safe.”', ok: true, why: '“Yesterday noon. About twelve beers a day.” That is 26 hours ago.' },
        { text: '“Try to relax. The surgery is behind you now, and you did very well.”', why: 'Kind, but it misses withdrawal.' },
        { text: '“I’ll come back when you feel more like talking.”', why: 'The seizure window is open now.' }] },
      { label: 'Score', cue: 'He can answer. His CIWA-Ar is 22. The protocol calls that severe. Next?', options: [
        { text: 'Wait for the next round in four hours', why: 'At 22 he needs a drug now.' },
        { text: 'Start dexmedetomidine as the only drug', why: 'It slows the pulse but does not stop seizures.' },
        { text: 'Give 4 mg lorazepam, then leave him alone to sleep', why: 'Never leave after a big dose. Breathing comes first.' },
        { text: 'Give the protocol dose, call, and score again soon', ok: true, why: 'Lorazepam 2 mg IV, per protocol. SpO₂ on, suction ready.' }], after: { hr: 104, sbp: 148, dbp: 88, rr: 18 } },
      { label: 'Labs', cue: 'K⁺ 3.1, Mg²⁺ 1.3, phosphate 2.1. He has not eaten well for weeks. Dinner is coming. What do you ask for?', options: [
        { text: 'IV thiamine first, and replace all three', ok: true, why: 'Food will push phosphate, K⁺ and Mg²⁺ down more. Labs again later tonight.' },
        { text: 'A sugary drink first, thiamine tomorrow', why: 'His sugar is normal. Thiamine goes before the carbs.' },
        { text: 'Only potassium today, the others can wait', why: 'K⁺ will not hold while Mg²⁺ is low.' },
        { text: 'A second dessert to build him up', why: 'Too fast. Refeeding can be deadly.' }] },
      { label: 'Hour 60', cue: 'Hour 60 since the last drink. He shouts, picks at the air, 38.8 °C. He can’t answer your questions. What now?', vitals: { hr: 138, sbp: 178, dbp: 104, spo2: 95, rr: 26 }, options: [
        { text: 'Guess his CIWA-Ar answers and go on', why: 'The scale is not valid when he can’t answer.' },
        { text: 'Tie his wrists first so that he can’t get out of bed', why: 'Restraint first makes heat and struggle worse.' },
        { text: 'Call: this may be DTs. Use RASS, look for infection', ok: true, why: 'The team comes. Phenobarbital per protocol, cultures, someone stays with him.' },
        { text: 'Give haloperidol alone and dim the lights', why: 'Alone it does not treat withdrawal, and it can lower the seizure threshold.' }], after: { hr: 98, sbp: 138, dbp: 82, spo2: 96, rr: 16 } },
      { label: 'Day 6', cue: 'He is clear again. He says: “I’m so ashamed.” What helps most?', options: [
        { text: '“Well, now you know what drinking does.”', why: 'Shame drives people away from care.' },
        { text: '“Your body was sick. Would you like help with drinking?”', ok: true, why: 'He nods. The addiction team comes before he goes home, and a visit is booked.' },
        { text: '“Don’t worry, it will not happen again.”', why: 'It can, and next time may be worse. Offer help.' },
        { text: '“Here is a leaflet. You can read it when you are home.”', why: 'Paper alone is not a warm handoff.' }] }
    ],
    summary: '<b>Take-home:</b> ask for the last drink on day 1, score and treat early, thiamine and salts, switch to RASS when he can’t answer, and talk without blame.'
  };

  var TP = { su: 'Substance use disorder', tool: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)', em: 'respond to behavioral emergencies (e.g., nonviolent crisis intervention, de-escalation techniques)', th: 'conduct behavioral therapeutic interventions' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['i. ' + TP.su] }, { label: 'Nursing actions', icon: 'check', items: [TP.tool, TP.em, TP.th] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Assessment tool', plan: [TP.su, TP.tool], q: 'Mr. T is intubated and in alcohol withdrawal. The order says: “CIWA-Ar every hour, lorazepam by score.” What should the nurse do?',
      options: ['Score only the parts she can see', 'Ask his wife to answer for him', 'Ask for a RASS-based order instead', 'Give lorazepam every hour by the clock'], answer: 2, why: 'CIWA-Ar needs answers from the patient. On a ventilator, use RASS and body signs, with an order that fits.' },
    { tag: 'Alcohol clock', plan: [TP.su], q: 'Ms. B had her last drink 30 hours ago. She has a one-minute seizure and wakes slowly. Glucose is 104. What should the nurse expect to give?',
      options: ['A benzodiazepine', 'Phenytoin for one week', 'Flumazenil', 'Only oral fluids'], answer: 0, why: 'This is the seizure window. A benzodiazepine treats the cause and helps prevent the next one. A first seizure still needs a workup.' },
    { tag: 'Add-on drug', plan: [TP.su], q: 'Mr. G is in severe alcohol withdrawal, on dexmedetomidine only. HR fell from 130 to 72. His hands still shake and he sees bugs. What is the best thought?',
      options: ['The slow pulse shows that withdrawal is over', 'The drip should go up until he sleeps', 'The shaking must come from the drip', 'He still needs a benzodiazepine or phenobarbital'], answer: 3, why: 'Dexmedetomidine calms the pulse but does not prevent seizures or DTs. The monitor looks better than he is.' },
    { tag: 'Naloxone', plan: [TP.su], q: 'Ms. K got too much opioid. After three doses of naloxone 0.04 mg she breathes 14 times a minute, SpO₂ 97%. She is sleepy but opens her eyes to voice. What next?',
      options: ['Give 2 mg so that she wakes fully', 'Stop naloxone and watch her closely', 'Take off the monitor and let her rest', 'Give flumazenil to finish the job'], answer: 1, why: 'The goal is breathing, not wide awake. More brings pain and vomiting. It can wear off, so keep watching.' },
    { tag: 'Wears off', plan: [TP.su], q: 'Mr. N took extra methadone. Naloxone 0.12 mg in total fixed his breathing. Fifty minutes later he takes 7 breaths a minute, SpO₂ 88%. What fits best?',
      options: ['Bag-mask, repeat dose, ask for a drip', 'Shake him awake every ten minutes', 'Oxygen by mask and recheck in an hour', 'Start buprenorphine for withdrawal'], answer: 0, why: 'Methadone outlasts naloxone. Support breathing, repeat what worked, then a drip: two-thirds of 0.12 mg = 0.08 mg per hour, per order.' },
    { tag: 'Pain', plan: [TP.su, TP.th], q: 'Mrs. L takes buprenorphine every day for opioid use disorder. After belly surgery her pain is 9 of 10. Which plan is best?',
      options: ['Stop buprenorphine until the pain is gone', 'Tell her buprenorphine is enough for pain', 'Continue it and add other pain treatment', 'Avoid all opioids because of her history'], answer: 2, why: 'Stopping risks a return to use and overdose. Keep it going, and add a block, non-opioids and extra opioid if ordered.' },
    { tag: 'Stimulant', plan: [TP.su, TP.em], q: 'Mr. D used methamphetamine. He is fighting, soaked in sweat, HR 156, BP 198/112, temp 41.0 °C. What comes first?',
      options: ['Metoprolol for the heart rate', 'A blanket and a calm voice', 'Wrist restraints, then an EKG', 'A benzodiazepine and rapid cooling'], answer: 3, why: 'Heat and struggle kill. A benzodiazepine lowers all the numbers and lets you cool him. Beta-blockers are debated here: ask first.' },
    { type: 'sata', tag: 'Leaving early', plan: [TP.su, TP.th], q: 'Ms. V, who uses fentanyl, says: “I’m leaving now.” The provider is on the way. Which actions help?',
      options: ['Ask what makes her want to go', 'Check pain and a COWS score now', 'Say that she can’t come back if she leaves', 'Get a naloxone kit ready for her', 'Hold her belongings until she agrees'], answer: [0, 1, 3], why: 'Pain, withdrawal and feeling judged are the common reasons, and you can fix them. If she still goes, she goes with naloxone and an open door.' }
  ];
  D.refs = {
    list: [
      'The ASAM clinical practice guideline on alcohol withdrawal management. J Addict Med. 2020;14(3S Suppl 1):1-72. doi:10.1097/ADM.0000000000000668.',
      'The ASAM/AAAP clinical practice guideline on the management of stimulant use disorder. J Addict Med. 2024;18(1S Suppl 1):1-56. doi:10.1097/ADM.0000000000001299. PMC11105801.',
      'Steel TL, et al. Should the CIWA-Ar be the standard monitoring strategy for alcohol withdrawal syndrome in the intensive care unit? Addict Sci Clin Pract. 2021. doi:10.1186/s13722-021-00226-w. PMC7988382.',
      'Wesson DR, Ling W. The Clinical Opiate Withdrawal Scale (COWS). J Psychoactive Drugs. 2003;35(2):253-259. doi:10.1080/02791072.2003.10400007.',
      'Kohan L, et al. Buprenorphine management in the perioperative period: educational review and recommendations from a multisociety expert panel. Reg Anesth Pain Med. 2021;46(10):840-859. doi:10.1136/rapm-2021-103007.',
      'Notes from the field: suspected medetomidine withdrawal syndrome among fentanyl-exposed patients, Philadelphia, Pennsylvania, September 2024-January 2025. MMWR Morb Mortal Wkly Rep. 2025;74(15). PMC12045483.',
      'Philadelphia Department of Public Health. Responding to overdose and withdrawal involving medetomidine. Health alert, June 10, 2025. hip.phila.gov',
      'American Heart Association. 2025 guidelines for CPR and ECC. Part 10: adult and pediatric special circumstances of resuscitation. cpr.heart.org',
      'Naloxone. StatPearls. NBK441910.', 'Alcohol withdrawal. UCSF Hospitalist Handbook. hospitalhandbook.ucsf.edu/node/361',
      'National Institute on Drug Abuse. Words matter: terms to use and avoid when talking about addiction. nida.nih.gov',
      'Merck Manual Professional. Common toxic syndromes (table).', 'US Food and Drug Administration. FDA approves first over-the-counter naloxone nasal spray. March 29, 2023.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): the parts of the ASAM/AAAP stimulant guideline on agitation, heat and heart drugs were read in the full text. Everything else, including the alcohol guideline, the 2025 CPR guideline and all doses, comes from abstracts, summaries, hospital protocols or search extracts. Sources differ on CIWA-Ar cut-offs, phenobarbital dose, when DTs start and when to start buprenorphine. Mixed-in drugs change fast: ask locally. Vital signs in the pictures and the naloxone steps are teaching models. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders, pharmacy and your unit’s protocol.'
  };
  window.SHOCK_DATA = D;
})();
