/*
 * Sleep disruption (including sensory overload) — QUICK-format lesson (Multisystem, test plan I.E.18). Page data for ShockUI (exam, quiz) + IcpUI icpick
 * (assets/skills/icp.js) + HaiUI (assets/multi/hai.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  [F] Boyko 2017 review: noise explained 11.5% of arousals and 17% of awakenings; alarms the biggest noise source; about 43 care contacts a night (mean 42.6, 50 patients, 4 ICUs); too little daylight; ear plugs and eye masks improved how sleep felt;
 *      propofol and benzodiazepines cut dream sleep; dexmedetomidine more light sleep, not deep sleep; nurses overestimate sleep; links with immune, heart, memory problems, delirium, longer stay.
 *  [S] about half of ICU sleep happens by day: review. [S] median 5 hours in 24 h, mostly light: Elliott 2013. The ring is a sketch: 10 pieces, 2.5 h by night + 2.5 h by day = 5 h, longest 45 minutes.
 *  NOISE     [S] WHO about 30-35 dB average, up to 40 at night, sources differ; ICU nights about 50-60 dB, peaks 85 and more: Darbyshire 2013 and unit studies. The WHO level is hardly ever reached in an ICU.
 *  ROOM      sketch with our own arithmetic: 480 minutes / (wake-ups + 1), compared with a sleep cycle of about 90 minutes [T]. Noise and light only change the color. Not a measured model.
 *  NIGHT     sketch: 22:00-06:00, 11 interruptions; with the full plan one is left at 02:00: two stretches of 4 h.
 *  PLAN      [L] dark and quiet 22:00-05:00, ear plugs and eye mask if wanted, never skip needed checks: delirium page. [S] ear plugs: less delirium (risk ratio 0.59), weak trials: Litton 2016. [S] X-ray on demand, no more deaths than daily routine: Oba 2010, Ganapathy 2012 (harm not well studied).
 *  DRUGS     [S] melatonin: 2025 guide suggests it (low certainty, no set dose), 2018 guide gave no advice; for delirium experts disagree [L]. [L] dexmedetomidine slow heart, low BP; benzodiazepines, diphenhydramine: delirium page. [S] 2018 guide: no propofol for sleep, no advice for or against dexmedetomidine. [S] Beers 2023: avoid both groups in older adults.
 *  NEURO CHECK [L] after a clot-busting drug: every 15 min for 2 h, every 30 min for 6 h, then hourly to 24 h: stroke lesson, neuro check skill. So hourly fits at 12 h.
 *  APNEA     [S] AASM 2025: continue PAP in the hospital if used at home; opioids add risk.
 *  OVERLOAD, DEPRIVATION [S] signs: nursing textbook extract and a 2024 meta-analysis abstract. YOU [S] short nap in a break, 15-30 minutes (we say 20-30), drowsy driving: NIOSH.
 * PATIENTS (fictional), quiz only: Mr. S, Mrs. L, Mr. D, Ms. P, Mr. J.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', DEL = '../behavioral/delirium.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '18. Sleep disruption' }],
    end: 'Done with sleep?',
    next: { pre: 'Next', label: 'Multisystem list', href: LIST },
    endLinks: [{ label: 'Lesson: Delirium', href: DEL, icon: 'brain' }]
  };
  D.page = {
    title: 'Sleep disruption (including sensory overload)',
    lead: 'Eyes closed is not sleep. Protect the night.',
    eyebrow: 'CCRN test plan · Multisystem 18',
    format: { type: 'quick', min: 8 },
    hero: ['#10183a', '#33408f', '#ffd43b'],
    chips: ['Group your care', 'Dark nights, bright days'],
    sections: [
      { id: 'ring', nav: 'Sleep picture', title: 'Key picture: sleep in pieces', components: ['hatabs@rTabs', 'haring', 'haroom'] },
      { id: 'night', nav: 'Night plan', title: 'Build a better night', components: ['hatabs@nTabs', 'hanight', 'hadecide'] },
      { id: 'care', nav: 'Signs + drugs', title: 'Signs, drugs, sleep apnea', components: ['icpick'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.rTabs = { tabs: [{ label: '24 hours', icon: 'clock', show: ['haring'] }, { label: 'Turn the room down', icon: 'habell', show: ['haroom'] }] };
  D.haring = { views: [
    { label: 'At home', sev: 'normal', sleep: [[-1, 7]], total: '8 h', long: '8 h', text: 'In the dark. Deep sleep repairs the body. Dream sleep sorts the mind.' },
    { label: 'In the ICU', sev: 'severe', sleep: [[22.5, 23], [0.5, 1], [2, 2.75], [3.5, 3.75], [5, 5.5], [8, 8.5], [10, 10.5], [12.5, 13.25], [14.5, 15], [17, 17.25]], total: '5 h', long: '45 min', text: 'Half of it by day. Mostly light sleep. Patients sleep less than we think when we look in.' }
  ], note: 'Sketch. The 5 hours and the day half come from studies, the pieces are drawn by us.' };
  D.haroom = { start: { db: 55, lux: 2, wakes: 7 }, lux: ['Dark', 'Small lamp', 'Hall light', 'Ceiling light'], note: 'Sketch, not a measurement. WHO: about 30–35 dB (sources vary). ICU nights: about 50–60, alarms over 80. Noise explains only some wake-ups. <b>Our visits count too: about 43 contacts a night</b> in one study.' };
  D.nTabs = { tabs: [{ label: 'Night plan', icon: 'hamoon', show: ['hanight'] }, { label: 'Can it wait?', icon: 'clock', show: ['hadecide'] }] };
  D.hanight = { from: 22, to: 30, stops: [22.5, 23, 24, 24.5, 25, 25.5, 26, 27, 28, 28.5, 29], items: [
    { id: 'group', label: 'Group care', icon: 'hand', cuts: [23, 27], text: '<b>One visit, many jobs:</b> turn, mouth care, drugs, vitals.' },
    { id: 'ask', label: 'Ask: less often?', icon: 'hatalk', cuts: [25], text: '<b>“He is stable. Can night checks be every 4 hours?”</b> Ask on evening rounds.' },
    { id: 'dark', label: 'Lights low, door shut', icon: 'hamoon', cuts: [24.5], text: '<b>Use a small light.</b> Door shut only if you can still see and hear him.' },
    { id: 'ears', label: 'Ear plugs, eye mask', icon: 'haear', cuts: [25.5], text: '<b>If he wants them</b> and can take them off himself. Offer, never force.' },
    { id: 'alarm', label: 'Set alarm limits', icon: 'habell', cuts: [24], text: '<b>Fit the limits to him, per policy.</b> Fresh electrodes. Never switch alarms off.' },
    { id: 'bath', label: 'No 04:00 bath', icon: 'habath', cuts: [28], text: '<b>Bathe in the evening or the morning.</b>' },
    { id: 'xray', label: 'Labs, X-ray at 06:00', icon: 'flask', cuts: [28.5, 29], text: '<b>Ask if the daily X-ray is needed at all.</b> Many are not.' },
    { id: 'day', label: 'Daylight, chair, walk', icon: 'hasun', cuts: [22.5], text: '<b>Good nights start in the morning.</b> Blinds up, glasses on, out of bed, short nap only.' }
  ], start: '<b>Eleven interruptions.</b> Tap to take them away.', mid: 'Keep going.', end: '<b>One visit at 02:00, two stretches of 4 hours.</b> Turns and checks he needs still come first.', note: 'Sketch for a stable patient. Pain treated? Bladder empty? Do that before lights out.' };
  D.hadecide = { title: '02:30, he is asleep. Wake him?', opts: [{ id: 'n', label: 'Now', icon: 'warn' }, { id: 'w', label: 'Can wait', icon: 'hamoon' }], items: [
    { cue: 'Hourly neuro check, 12 hours after clot-busting drug for a stroke.', ans: 'n', why: 'A brain bleed shows in the exam first. <b>Say why, be quick, lights low.</b>' },
    { cue: 'Stool softener, due at 02:00.', ans: 'w', why: 'Ask pharmacy to <b>move it to a waking hour</b> for good.' },
    { cue: 'Snores, then goes silent. SpO₂ 84%.', ans: 'n', why: '<b>Open the airway, wake him.</b> Opioid on board? Think sleep apnea.' },
    { cue: 'Glucose check, due now, on an insulin drip.', ans: 'n', why: 'Low glucose looks like sleep. <b>Use the line if policy allows,</b> so he may sleep on.' },
    { cue: 'Weight and bath, “we always do it at this hour”.', ans: 'w', why: '<b>Habit is not a reason.</b> Give it to the morning.' },
    { cue: 'He opened his eyes to your voice at midnight. Now only to pain.', ans: 'n', why: '<b>That is not sleep.</b> Airway, glucose, CO₂, neuro check. Call.' }
  ], done: '<b>Wake for danger, not for habit.</b>' };
  D.icpick = { cols: 3, items: [
    { label: 'Too much', icon: 'habell', sev: 'severe', rows: [['habell', 'Overload', 'alarms, lights, tubes, many voices.'], ['eye', 'You see', '<b>restless, jumpy, angry,</b> covers his ears, can’t follow you.'], ['hand', 'Do', '<b>one voice, one task.</b> TV off, light down, explain each touch.', 'do']] },
    { label: 'Too little', icon: 'hamoon', sev: 'moderate', rows: [['hamoon', 'Deprivation', 'no window, no glasses, no talk, isolation room.'], ['eye', 'You see', '<b>bored, withdrawn, sad,</b> sees or hears things.'], ['hand', 'Do', '<b>glasses, hearing aids, clock,</b> window, family, music he likes.', 'do'], ['brain', 'Both', 'can look like delirium. <a href="' + DEL + '">Screen for it</a>.']] },
    { label: 'It harms', icon: 'warn', sev: 'critical', rows: [['brain', 'Mind', 'poor memory and mood. Linked with delirium.'], ['lungs', 'Body', 'weaker defenses, heart strain, tired breathing muscles.'], ['info', 'Honest', 'linked in studies, not always proven as the cause.']] },
    { label: 'Drugs', icon: 'hapill', sev: 'info', rows: [['hapill', 'Melatonin', '<b>the 2025 ICU guide suggests it</b>, on weak proof. Small gain, best dose unknown. For delirium, experts disagree. <a href="' + DEL + '#drugs">More</a>'], ['drop', 'Dexmedetomidine', 'light sleep, not deep. <b>Slow heart, low BP.</b> Not a routine sleep drug.'], ['haban', 'Avoid', '<b>diphenhydramine, lorazepam</b> for sleep: confusion, falls. Keep a home drug or withdrawal plan as ordered.', 'nv'], ['haban', 'Propofol', '<b>is not sleep.</b> It takes away dream sleep.', 'nv']] },
    { label: 'Sleep apnea', icon: 'hamask', sev: 'severe', rows: [['hatalk', 'Ask', '“CPAP at home? <b>Have family bring it</b>, mask too.” Per hospital policy.', 'do'], ['hamask', 'Use it', 'for naps too. Head up or on the side.', 'do'], ['warn', 'Danger', '<b>opioid or sedative without CPAP.</b> Watch rate, snoring, SpO₂, CO₂ if you have it.', 'nv']] },
    { label: 'And you?', icon: 'face', sev: 'info', rows: [['hamoon', 'Night shift', '<b>a 20–30 minute nap on break if allowed. Too sleepy to drive? Don’t.</b> Nap first or get a ride.']] }
  ] };

  var TP = { sl: 'Sleep disruption (including sensory overload)', al: 'Manage device alarms based on change in patient condition', ev: 'Evaluate patient’s response to interventions' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['18. ' + TP.sl] }, { label: 'Nursing actions', icon: 'check', items: [TP.al, TP.ev] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First step', plan: [TP.sl], q: 'Mr. S is stable on day 6 and “never sleeps”. The nurse sees that someone enters his room about every 30 minutes. Which step should come first?',
      options: ['Ask for a small dose of lorazepam at bedtime', 'Turn off the monitor alarms', 'Group the care into fewer visits', 'Keep him awake all day long'], answer: 2, why: 'Fewer visits give longer sleep without a drug. Lorazepam adds confusion. Alarms are adjusted, never switched off.' },
    { tag: 'Overload', plan: [TP.sl], q: 'Mrs. L is restless and covers her ears. Three people talk to her, the TV is on and two alarms sound. She is oriented, SpO₂ 97%, no pain. What helps most right now?',
      options: ['One calm voice, TV off, lights down', 'More visitors and a puzzle to keep her busy', 'Wrist restraints for her safety', 'A dose of haloperidol by IV'], answer: 0, why: 'These are signs of sensory overload. Take input away first. Restraints and drugs add stress and risk.' },
    { tag: 'Sleep apnea', plan: [TP.sl, TP.ev], q: 'Mr. D uses CPAP at home. After surgery he gets IV hydromorphone. At 01:00 he snores loudly, then pauses, and SpO₂ falls to 85%. What should the nurse do first?',
      options: ['Let him sleep and lower the alarm limit', 'Wake him and open his airway', 'Wait for the morning team to order CPAP', 'Turn up the oxygen and leave the room'], answer: 1, why: 'Opioid plus sleep apnea can stop breathing. Airway first, then call, get CPAP on and review the opioid. Oxygen alone hides the problem.' },
    { tag: 'Drug choice', plan: [TP.sl], q: 'Ms. P, 81, asks for “something to sleep”. The order set offers diphenhydramine. What is the best reply to the provider?',
      options: ['“Can we double it, since she is very tired?”', '“Can we add lorazepam to make it work?”', '“Can we give it at 04:00 when she wakes up?”', '“Can we skip it and fix noise and light first?”'], answer: 3, why: 'Diphenhydramine can cause confusion, falls and urinary retention in older people. A better night comes first.' },
    { tag: 'Not sleep', plan: [TP.sl, TP.ev], q: 'Mr. J woke easily to his name at midnight. At 04:00 he only moans to a firm squeeze. SpO₂ 95%. What does this mean?',
      options: ['He is in deep sleep at last', 'He needs a darker room', 'He has a change in mental status', 'He is reacting to too much noise'], answer: 2, why: 'A sleeping person wakes to voice or touch. Harder to wake than before is a warning: check airway, glucose, CO₂, pupils and drugs, and call.' }
  ];
  D.refs = {
    list: [
      'Boyko Y, Jennum P, Toft P. Sleep quality and circadian rhythm disruption in the intensive care unit: a review. Nat Sci Sleep. 2017;9. doi:10.2147/NSS.S151525.',
      'Elliott R, et al. Characterisation of sleep in intensive care using 24-hour polysomnography: an observational study. Crit Care. 2013;17:R46. doi:10.1186/cc12565.',
      'Darbyshire JL, Young JD. An investigation of sound levels on intensive care units with reference to the WHO guidelines. Crit Care. 2013;17:R187. PMID 24005004.',
      'Litton E, Carnegie V, Elliott R, Webb SA. The efficacy of earplugs as a sleep hygiene strategy for reducing delirium in the ICU: a systematic review and meta-analysis. Crit Care Med. 2016. PMID 26741578.',
      'Oba Y, Zaza T. Abandoning daily routine chest radiography in the intensive care unit: meta-analysis. Radiology. 2010;255(2):386-395.',
      'Ganapathy A, et al. Routine chest x-rays in intensive care units: a systematic review and meta-analysis. Crit Care. 2012;16:R68. doi:10.1186/cc11321.',
      'Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727.',
      'Devlin JW, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.',
      'National Institute for Occupational Safety and Health. NIOSH training for nurses on shift work and long work hours. cdc.gov/niosh/work-hour-training-for-nurses.',
      'Mehra R, et al. Evaluation and management of obstructive sleep apnea in adults hospitalized for medical care: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med. 2025;21(12):2193-2203. PMID 40838698.',
      'American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the first source was read in full. The others: search extracts and summaries only. Drug facts match our Delirium page. The room and night drawings use our own simple math, not patient data. Most ICU sleep studies are small. The 2023 book gave the outline, not numbers.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders and your hospital’s monitoring, alarm and home-device policies.'
  };
  window.SHOCK_DATA = D;
})();
