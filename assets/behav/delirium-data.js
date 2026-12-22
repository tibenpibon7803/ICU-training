/*
 * Delirium — STANDARD-format lesson (Behavioral 3c, test plan I.D.3c). Page data for ShockUI (bedside, exam, quiz) + CardioUI meds + LessonUI (redflags, case)
 * + IcpUI icpick (assets/skills/icp.js) + CalmUI cbface, cbfour, cbrisk, cbboard, cbday, cbbars (assets/behav/calm.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  FACES     [S] hypoactive 50.3%, mixed 27.7%, hyperactive 22.7% of delirious ICU patients, 131 studies (scoping review 2022). Page: "about half", "about a quarter" twice.
 *            [S] without a tool, nurses picked up about 35% of delirious days (Dutch ICU study, Spronk, Intensive Care Med 2009). Page: "about 1 in 3".  [S] quiet delirium was the strongest reason for missing it, adjusted OR 7.4 (Inouye 2001, hospital patients).
 *  LOOK-ALIKES [S] onset, course, attention, alertness: StatPearls NBK570594 and the RNAO guideline table. [T] seeing things more in delirium, hearing voices more in psychosis; psychosis column.
 *  RISK      [S] age, dementia, hypertension, how sick, ventilation, metabolic acidosis, emergency surgery or trauma, coma = strong evidence: Zaal 2015. Lorazepam: OR 1.2 for delirium the next day (Pandharipande 2006). [T] glasses, hearing aids, lines, alcohol.
 *            [L] restraints: older studies link them with delirium, newer trial found no clear difference (assets/skills/restr-data.js). Block sizes in the tool are a sketch.
 *  CAUSES    [T] the list of eight; [S] infection, drugs, several causes at once: reviews. Diphenhydramine: strong anticholinergic, Beers list [S].
 *  BUNDLE    [F] 15,226 adults in 68 ICUs: complete bundle and less delirium next day, adjusted OR 0.60 (0.49-0.72); observational; more pain episodes reported (Pun 2019, PMC6298815). Page: "linked with", no number for risk in the planner. Planner marker: 68, right -9, wrong +5: all seven right = 5, one wrong = 19. Praise text only for all seven.
 *            [S] earplugs: relative risk 0.59 in small, weak trials (2016). [S] early therapy: delirium 2 vs 4 days, 104 patients (Schweickert 2009). [S] more visiting alone: 18.9% vs 20.1%, no difference; family less anxious (Rosa 2019).
 *  DRUGS     [S] MIND-USA 2018: median days (14-day period) alive without delirium or coma 8.5 placebo, 7.9 haloperidol, 8.7 ziprasidone, P = .26, 566 patients.
 *            [S] AID-ICU 2022: 1,000 patients, haloperidol 2.5 mg IV three times a day vs placebo: days alive out of hospital 35.8 vs 32.9, P = .22; deaths at 90 days 36.3% vs 43.3% (secondary result). Page says the second part in words.
 *            [F] AACN article by panel member A. Krupp 2025 and [S] SCCM page: 2025 PADIS update gives no recommendation for or against antipsychotics; suggests dexmedetomidine over propofol for light sedation, more mobility, melatonin; all conditional.
 *            [S] PADIS 2018: no routine antipsychotic; dexmedetomidine when agitation blocks weaning. DahLIA 2016: 74 patients, tube out sooner (21.9 vs 44.3 h).
 *            [S] APA 2025: no benzodiazepine without a specific reason; antipsychotic only for severe distress or danger after other steps; suggests NOT using melatonin for delirium. Pro-MEDIC 2022: melatonin 4 mg, delirium-free checks 79.2% vs 80%.
 *            [S] haloperidol label: QT and torsades, more with IV or high dose, EKG monitoring if IV, not approved for IV use, not in Parkinson disease or Lewy body dementia. [L] QTc over 500 ms, K+ and Mg2+: pad-data.js. Dexmedetomidine 0.2-0.7, many units up to 1.5 mcg/kg/h: pad-data.js.
 *  HARM      [S] death in hospital: risk ratio 2.19 (Salluh 2015). [S] thinking tests after respiratory failure or shock: 40% at 3 months and 34% at 12 months scored low; longer delirium, worse scores (Pandharipande 2013).
 * SCORING (CAM-ICU, RASS) is taught on the live skill page and only used here: RASS 0 alert, -1 sleepy, +2 thrashing; letter test positive = more than 2 errors [L].
 * PATIENTS (fictional), each used once. Key picture: Mrs. H, 78. Board: Mr. V, 69. Bedside: Mr. B, 72: 132/74 (MAP 93), 158/88 (111), 104/58 (73). Case: Ms. K, 66.
 *   Quiz: Mr. A, Mrs. C, Mr. D, Ms. E, Mr. F, Mrs. G, Mr. J, Ms. L.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', PAD = '../skills/sedation-pain-delirium.html', CAM = PAD + '#cam', RES = '../skills/restraints-safety.html', SEP = '../skills/rapid-response-sepsis.html#sepsis';
  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3c. Delirium' }],
    end: 'Done with delirium?',
    next: { pre: 'Next', label: 'Medical non-adherence', href: 'medical-non-adherence.html' },
    endLinks: [{ label: 'Skill: scoring RASS, CPOT, CAM-ICU', href: PAD, icon: 'brain' }]
  };
  D.page = {
    title: 'Delirium',
    lead: 'The brain is failing, like a kidney can fail. Spot it, find the cause, protect the day and the night.',
    eyebrow: 'CCRN test plan · Behavioral 3c',
    format: { type: 'standard', min: 20 },
    hero: ['#1b1f4b', '#40459c', '#ffb454'],
    chips: ['Quiet can be delirium', 'Find the cause', 'No drug cures it'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: one patient, three faces', components: ['cbface'] },
      { id: 'bed', nav: 'Bedside', title: 'Bedside: one night with Mr. B', components: ['bedside'] },
      { id: 'which', nav: 'Look-alikes', title: 'Delirium, or something else?', components: ['cbfour'] },
      { id: 'risk', nav: 'Risk', title: 'Who gets it?', sub: 'Tap the orange blocks to take them away.', components: ['cbrisk'] },
      { id: 'cause', nav: 'Causes', title: 'Find the cause', sub: 'Tap all eight.', components: ['cbboard'] },
      { id: 'day', nav: 'A–F day', title: 'Build the day: A to F', components: ['cbday'] },
      { id: 'drugs', nav: 'Drugs', title: 'What can drugs do?', components: ['cbbars', 'meds'] },
      { id: 'plan', nav: 'Night, family', title: 'The night, the family, and after', components: ['icpick@after'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: the easy patient', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.cbface = { start: 1, items: [
    { label: 'Loud', sev: 'severe', share: 23, word: 'quarter', cap: 'Mrs. H, 78, at 02:00', fig: { eyes: 'wide', brow: 'angry', mouth: 'open', aL: 'swing', aR: 'fidget', night: 1, bugs: 1, sweat: 1, alt: 'Loud delirium at night: wide eyes, arms moving, sees insects' },
      rows: [['eye', 'Hyperactive', 'restless, pulls lines, sees bugs. <b>Everyone notices.</b>'], ['check', 'Do', 'stay, speak low, look for the cause.', 'do']] },
    { label: 'Quiet', sev: 'critical', share: 50, word: 'half', cap: 'Mrs. H at 10:00. “She’s no trouble”', fig: { eyes: 'half', brow: 'calm', mouth: 'flat', aL: 'rest', aR: 'rest', zz: 1, alt: 'Quiet delirium by day: half-closed eyes, still' },
      rows: [['eye', 'Hypoactive', 'sleepy, slow, stares, won’t eat. <b>The one we miss.</b>'], ['warn', 'Without a test', 'nurses in one study caught only about <b>1 in 3</b> delirious days.'], ['check', 'Do', 'test every shift. <a href="' + CAM + '">How to do the CAM-ICU</a>', 'do']] },
    { label: 'Both', sev: 'moderate', share: 28, word: 'quarter', cap: 'Mrs. H at 18:00: calm, then not', fig: { eyes: 'open', look: 2, brow: 'worry', mouth: 'open', aL: 'fidget', aR: 'rest', alt: 'Mixed delirium: worried face, one hand restless' },
      rows: [['refresh', 'Mixed', 'wild at night, flat by day. <b>Calm now does not mean clear.</b>'], ['check', 'Do', 'say both faces in handoff.', 'do']] }
  ], note: 'Bar: share of delirious ICU patients, rounded (131 studies).' };

  D.bedside = {
    stageTitle: 'Time', infoTitle: 'what is going on', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'LR', mapTarget: 65,
    teaching: 'At 10:00 the room was calm, and he was <b>sicker</b>. New confusion is a vital sign: look for the cause.',
    extras: [{ key: 'temp', label: 'Temp', unit: '°C', dec: 1 }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 130 }, map: { lo: 65, hi: 105, critLo: 60, critHi: 130 }, spo2: { lo: 93, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 30 }, temp: { lo: 36, hi: 38, critLo: 35, critHi: 40 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'test', label: 'Test' }, { key: 'plan', label: 'Do' }],
    infoNote: 'Fictional patient.',
    stages: [
      { id: 'a', label: '14:00, himself', short: '14:00', sub: 'Clear', sev: 'normal', tag: 'RASS 0',
        vitals: { hr: 84, sbp: 132, dbp: 74, spo2: 95, rr: 18, pleth: 0.9, rhythm: 'sinus', temp: 37.2 },
        patient: { mental: 0, rr: 18, urine: 0.5, conc: 0.2, airway: 'nc' },
        info: { story: '72, tube out yesterday after pneumonia. Jokes with his wife.', test: 'CAM-ICU negative', plan: 'Keep glasses on, walk him' } },
      { id: 'b', label: '02:00, loud', short: '02:00', sub: 'Loud', sev: 'severe', tag: 'RASS +2',
        vitals: { hr: 118, sbp: 158, dbp: 88, spo2: 92, rr: 26, pleth: 0.8, rhythm: 'sinus', temp: 38.1 },
        patient: { mental: 2, rr: 26, urine: 0.3, conc: 0.6, sweat: 0.7, airway: 'nc' },
        info: { story: 'Pulls off his oxygen. Says there are men in the corner.', test: 'CAM-ICU positive', plan: 'Oxygen back on, stay, call' } },
      { id: 'c', label: '10:00, quiet', short: '10:00', sub: 'Quiet', sev: 'critical', tag: 'RASS −1',
        vitals: { hr: 112, sbp: 104, dbp: 58, spo2: 90, rr: 28, pleth: 0.55, rhythm: 'sinus', temp: 38.7 },
        patient: { mental: 3, rr: 28, urine: 0.12, conc: 0.8, pallor: 0.3, airway: 'nc' },
        info: { story: 'Handoff: “finally resting.” Breakfast untouched.', test: 'CAM-ICU still positive', plan: 'Sepsis alert. Cultures, lactate, antibiotics per protocol' } }
    ],
    hotspots: [
      { id: 'mind', x: 150, y: 60, ax: 196, ay: 122, icon: 'brain', title: 'Attention', short: 'Attention', look: ['Can he follow you?'], now: ['Follows, answers, laughs', 'Eyes jump. Squeezes on the wrong letters', 'Drifts off in the middle of a word'] },
      { id: 'ears', x: 330, y: 60, ax: 228, ay: 110, icon: 'cbglasses', title: 'Glasses and hearing aids', short: 'Glasses', look: ['On him, or in a drawer?'], now: ['On, batteries fresh', 'In the drawer since bedtime', 'Still in the drawer'] },
      { id: 'chest', x: 500, y: 150, ax: 290, ay: 200, icon: 'lungs', title: 'Lungs', short: 'Lungs', look: ['SpO₂, effort, sputum'], now: ['A few crackles, strong cough', 'Oxygen off, coughing more', 'Weak cough, thick green sputum: pneumonia is back'] },
      { id: 'urine', x: 470, y: 300, ax: 380, ay: 262, icon: 'droplets', title: 'Bladder and bowel', short: 'Bladder', look: ['Draining? Last stool?'], now: ['Good urine flow', 'Less urine, darker', '15 mL last hour. Scan: empty bladder. Not blocked, dry'] }
    ]
  };

  D.cbfour = {
    qs: [
      { label: 'Start?', a: ['<b>Hours to days</b>', 'Months to years', 'Weeks, sometimes faster', 'Days to weeks, often young'], hit: 0 },
      { label: 'Attention?', a: ['<b>Lost.</b> Can’t follow you', 'Mostly fine until late', 'Slow, but can do it', 'Mostly fine, may be pulled away'], hit: 0 },
      { label: 'Awake?', a: ['<b>Too sleepy or too wired</b>', 'Normal', 'Normal, looks tired', 'Normal or wired'], hit: 0 },
      { label: 'In a day?', a: ['<b>Up and down,</b> worse at night', 'Much the same', 'Much the same, mornings can be worst', 'Fairly steady'], hit: 0 },
      { label: 'Sees, hears?', a: ['Often <b>sees</b> things', 'Late, or Lewy body type', 'Rare', 'Often <b>hears</b> voices'] },
      { label: 'Do?', a: ['<b>Find the cause today</b>', 'Keep routine, ask family what is normal', 'Ask about mood <b>and suicide</b>. Tell the team', 'Rule out delirium first, then psychiatry'], hit: 0 }
    ],
    items: [{ label: 'Delirium', sev: 'severe', curve: 'delirium' }, { label: 'Dementia', sev: 'info', curve: 'dementia' }, { label: 'Depression', sev: 'info', curve: 'depression' }, { label: 'Psychosis', sev: 'info', curve: 'psychosis' }],
    rule: '<b>Sudden + can’t pay attention = delirium until proven otherwise,</b> even in a patient who has dementia. One side weak or words gone? Stroke alert.'
  };

  D.cbrisk = {
    brings: [{ icon: 'user', label: 'Older age', w: 3, on: 1 }, { icon: 'brain', label: 'Dementia', w: 4 }, { icon: 'warn', label: 'Very sick', w: 4, on: 1 }, { icon: 'glass', label: 'Alcohol use', w: 2 }, { icon: 'gauge', label: 'High BP history', w: 2, on: 1 }, { icon: 'scalpel', label: 'Trauma, urgent surgery', w: 3 }],
    ours: [
      { icon: 'cbpill', label: 'Benzodiazepine', w: 4, fix: '<b>Ask: can we stop it?</b> Keep it for withdrawal and seizures. After days of use, taper.' },
      { icon: 'cbmoon', label: 'No sleep', w: 3, fix: '<b>Group your care.</b> Lights and TV off, move the bath to daytime.' },
      { icon: 'cbglasses', label: 'No glasses or hearing aids', w: 2, fix: '<b>Glasses on, hearing aids in,</b> before you ask a question.' },
      { icon: 'bed', label: 'In bed all day', w: 3, fix: '<b>Edge of bed, chair, walk.</b> Safety screen first.' },
      { icon: 'cbstrap', label: 'Tied wrists', w: 3, fix: '<b>Other ways first,</b> then off as early as you can. <a href="' + RES + '">Restraints</a>' },
      { icon: 'cbtube', label: 'Extra lines', w: 2, fix: '<b>Ask on rounds:</b> which tube can come out today?' }
    ],
    texts: { high: '<b>Same patient, two piles.</b> You can’t change the gray one. Take away an orange one.', mid: '<b>Shorter already.</b> What else is ours?', low: '<b>All the orange is gone.</b> He can still get delirium, so keep testing.' },
    note: 'Block sizes are a sketch, not a score.'
  };

  D.cbboard = {
    intro: '<b>Mr. V, 69,</b> day 3 after hip surgery. Newly confused since last night. What is behind it?',
    items: [
      { icon: 'lungs', label: 'Oxygen', find: 'SpO₂ 96%, easy breathing. Not this.', fix: 'check it first. Sleepy with COPD or opioids: blood gas for CO₂.' },
      { icon: 'virus', label: 'Infection', find: 'temp 37.1 °C, clean wound, clear lungs. Not now.', fix: 'older patients may have no fever. <a href="' + SEP + '">Sepsis</a>' },
      { icon: 'cbpill', label: 'Drugs', bad: 1, find: '<b>diphenhydramine</b> at 22:00 “to help him sleep”.', fix: 'call: stop it. Read the MAR for new drugs, benzodiazepines, opioids.' },
      { icon: 'cbshake', label: 'Withdrawal', find: 'no alcohol, no sedatives at home. No shaking or sweat.', fix: 'ask the family about alcohol, pills, opioids and nicotine.' },
      { icon: 'face', label: 'Pain', bad: 1, find: '<b>8 of 10</b> when he moves. He had told no one.', fix: 'treat per order, on a schedule. Too little pain care can cause it, and so can too much opioid.' },
      { icon: 'cbblad', label: 'Bladder', find: 'scan 90 mL. Not this.', fix: 'scan early. A full bladder can be the whole story.' },
      { icon: 'cbgut', label: 'Bowel', bad: 1, find: '<b>no stool for 5 days</b>, on an opioid. Belly round, soft.', fix: 'bowel plan per order. Hard, very painful belly or vomiting: call now.' },
      { icon: 'flask', label: 'Sugar, salts', find: 'glucose 112, Na⁺ 138, Ca²⁺ and kidneys normal.', fix: 'fingerstick now, labs next.' }
    ],
    done: '<b>Three causes, not one.</b> That is common. Keep looking after the first hit.'
  };

  D.cbday = {
    start: 68, down: 9, up: 5,
    steps: [
      { k: 'A', time: '07:00', title: 'Pain', opts: [{ text: 'Score pain and treat it first', ok: 1, why: '<b>A = assess and treat pain.</b> Less pain often means less sedation.' }, { text: 'Raise the sedation so he lies still', why: 'Still is not pain-free. Score it first.' }] },
      { k: 'B', time: '09:00', title: 'Wake and breathe', opts: [{ text: 'Leave the drip: he looks peaceful', why: 'Each extra hour asleep costs strength and clear thinking.' }, { text: 'Screen for both trials: wake, then breathe', ok: 1, why: '<b>B = both trials.</b> Awake first, then breathing alone, if the screens pass.' }] },
      { k: 'C', time: '10:00', title: 'Choose the drug', opts: [{ text: 'Ask for lighter sedation, no benzodiazepine', ok: 1, why: '<b>C = choice of drugs.</b> Lightest dose that is safe, per order.' }, { text: 'Keep midazolam: it is already running', why: 'Midazolam and lorazepam are linked with more delirium.' }] },
      { k: 'D', time: '11:00', title: 'Delirium', opts: [{ text: 'Chart “confused” and carry on', why: 'Confused is where the work starts: test it and look for the cause.' }, { text: 'CAM-ICU, find the cause, glasses on', ok: 1, why: '<b>D = delirium: test, treat the cause.</b> Say the day, the place and who you are.' }] },
      { k: 'E', time: '14:00', title: 'Early mobility', opts: [{ text: 'Rest today, chair tomorrow', why: 'Tomorrow he is weaker. Ask what stops you today.' }, { text: 'Sit on the edge, then the chair', ok: 1, why: '<b>E = early mobility.</b> Safety screen, enough hands, then go.' }] },
      { k: 'F', time: '17:00', title: 'Family', opts: [{ text: 'Invite his wife to talk and bring photos', ok: 1, why: '<b>F = family.</b> She knows his normal. Visiting alone is not a cure, but it lowers family fear.' }, { text: 'Send visitors home so he can settle', why: 'A known voice often settles him better than an empty room.' }] },
      { k: 'Zz', time: '22:00', title: 'Night', opts: [{ text: 'Bath at 03:00, TV on for company', why: 'Broken sleep. Move the bath, turn off the TV.' }, { text: 'Dark, quiet, care in one visit', ok: 1, why: '<b>Real night.</b> Earplugs and eye mask if he wants them.' }] }
    ],
    good: '<b>A brain-friendly day.</b> In 15,226 ICU adults, getting the whole bundle was linked with less delirium the next day.',
    mid: '<b>Not the whole bundle yet.</b> Change an orange letter and watch the marker.',
    bad: '<b>A hard day for the brain.</b> None of it was cruel, just routine. Go back and change one.',
    note: 'The marker is a sketch, not a prediction.'
  };

  D.cbbars = {
    title: 'Haloperidol against a dummy drug', max: 14, unit: 'Median days alive without delirium or coma, out of 14 (566 patients, 2018)',
    bars: [{ label: 'Dummy drug', v: 8.5, sev: 'info' }, { label: 'Haloperidol', v: 7.9, sev: 'severe' }, { label: 'Ziprasidone', v: 8.7, sev: 'severe' }],
    text: '<b>No real difference.</b> A trial in 2022 (1,000 patients) again found no real gain in days alive and out of the hospital. Fewer patients died on haloperidol there, but that was not the main result, so it is not proof.'
  };
  D.meds = {
    labels: { give: 'Use', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' },
    items: [
      { id: 'halo', name: 'Haloperidol', icon: 'heart', tag: 'not a cure', dose: 'Lowest dose, short time, per order', give: ['Severe fear or danger, <b>after</b> cause and calm care', 'EKG first. Ask daily: stop?'], hold: ['<b>QTc over 500 ms, low K⁺ or Mg²⁺:</b> hold, call', '<b>Parkinson or Lewy body: no</b>', 'Stiff, fever: call', 'The label does not cover IV use: follow policy, monitor on'] },
      { id: 'dex', name: 'Dexmedetomidine', icon: 'drop', tag: 'on the vent', dose: 'Often 0.2–0.7, some units to 1.5 mcg/kg/h, per order', give: ['When agitation <b>blocks weaning</b>', 'Light sedation: suggested over propofol (2025)'], hold: ['<b>Slow heart, low BP</b>', 'Not for deep sedation or with a paralytic'] },
      { id: 'benzo', name: 'Benzodiazepines', icon: 'cbban', tag: 'mostly no', dose: 'Per withdrawal or seizure protocol', give: ['<b>Alcohol or benzodiazepine withdrawal</b>, seizures'], hold: ['For ordinary delirium: makes it worse', 'Slow breathing', 'Don’t stop suddenly after long use'] },
      { id: 'mel', name: 'Melatonin', icon: 'cbmoon', tag: 'experts disagree', dose: 'At night, per order. Best dose unknown', give: ['Critical care guide 2025: suggests it', 'Psychiatry guide 2025: suggests <b>not</b> for delirium'], hold: ['A trial of 841 patients: no difference', 'Never instead of dark and quiet'] }
    ]
  };

  D.after = { cols: 3, start: 0, items: [
    { label: 'Tonight', sev: 'info', icon: 'cbmoon', art: window.CalmUI.bed({ eyes: 'shut', brow: 'calm', mouth: 'smile', night: 1, zz: 1, tone: 1, hair: '#3a2c22', alt: 'Patient asleep at night' }), rows: [['clock', '21:00', 'toilet, pain, mouth care, warm blanket. Hearing aids out <b>last</b>.'], ['cbmoon', '22:00–05:00', 'dark, quiet, alarms set sensibly. Meds, turns, labs in one visit.', 'do'], ['warn', 'He wakes scared', 'low light, your name, “You are in the hospital. You are safe.” Glasses on.'], ['cbban', 'Don’t', 'skip needed checks to save sleep. Hard to wake is not sleep.', 'nv']] },
    { label: 'Family', sev: 'info', icon: 'cbfamily', art: window.CalmUI.bed({ eyes: 'open', brow: 'worry', mouth: 'flat', aR: 'fidget', glasses: 1, tone: 1, hair: '#3a2c22', alt: 'Patient with glasses on, looking worried' }), rows: [['cbtalk', 'Say', '“This is delirium. His brain is struggling because he is sick. He is not being difficult, and <b>it often gets better</b>.”', 'do'], ['hand', 'They can', 'hold his hand, short sentences, photos, music he likes, his glasses.'], ['cbban', 'Don’t', 'argue about what he sees. “I don’t see it, but I see you’re scared. I’m here.”', 'nv']] },
    { label: 'Later', sev: 'severe', icon: 'clock', art: '<div class="cb-share"><i class="on" style="flex:34;--sev-t:#c2410c"><b>1 in 3</b></i><i style="flex:66"><b>after 1 year</b></i></div>', rows: [['brain', 'Memory', 'about <b>1 in 3</b> people in one study still scored low a year after a severe ICU stay. <b>Longer delirium, worse scores.</b>'], ['warn', 'Survival', 'patients with delirium die in the hospital about twice as often. Part of that is how sick they are.'], ['list', 'Do', 'write “had delirium” in every handoff. Tell the family about follow-up. Bad memories are common.', 'do']] }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'cbmoon', label: 'Sleepier and sleepier', when: 'only wakes to touch', sev: 'critical', signs: ['Snoring, slow breaths, new weak side'], do: ['Airway, SpO₂, glucose, pupils. <b>Rapid response.</b> Not “good sleep”'] },
    { icon: 'virus', label: 'Confused + fast breathing', when: 'with or without fever', sev: 'critical', signs: ['BP drifting down, less urine'], do: ['<b>Think sepsis.</b> Call, lactate, cultures. <a href="' + SEP + '">Sepsis</a>'] },
    { icon: 'cbshake', label: 'Shaking, sweating, seeing things', when: 'day 1–4 in the hospital', sev: 'critical', signs: ['Fast heart, high BP, fever'], do: ['<b>Alcohol or drug withdrawal?</b> Call: withdrawal protocol, thiamine'] },
    { icon: 'heart', label: 'QTc over 500 ms', when: 'on haloperidol or quetiapine', sev: 'critical', signs: ['Pauses, runs of wide beats, faint'], do: ['Hold the dose, call. K⁺ and Mg²⁺, defibrillator near'] }
  ] };

  D.case = {
    title: 'Ms. K, 66, day 2 after bowel surgery',
    intro: 'Off the ventilator. Lives alone, does her own taxes. Hears poorly. Day shift says: “Easy patient. Slept all day.”',
    tiles: [{ key: 'rass', label: 'RASS' }, { key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }],
    ranges: { rr: { lo: 12, hi: 22, critLo: 8, critHi: 32 } },
    start: { rass: '−1', hr: 98, sbp: 138, dbp: 76, spo2: 93, rr: 20 },
    steps: [
      { label: 'Test', cue: '<b>19:30.</b> She opens her eyes to your voice, says “fine” and drifts off. Dinner is untouched.', options: [
        { text: 'Let her sleep and check at midnight', why: 'You would lose hours. She may be sleepy because she is sick.' },
        { text: 'Hearing aids in, then do the CAM-ICU', ok: true, why: 'She must hear the letters. She makes 5 errors, and this is new since yesterday: <b>positive</b>.' },
        { text: 'Chart that she is oriented and calm', why: '“Fine” is not orientation. Test attention.' }] },
      { label: 'Look', cue: 'You call it quiet delirium. The provider asks: “What did you find?” Where do you look?', options: [
        { text: 'Oxygen, glucose, pain, bladder, belly, MAR', ok: true, why: 'Glucose 124. Pain 7 of 10. Bladder scan 610 mL. MAR: lorazepam last night “for sleep”. She gets pain care, bladder care, and the lorazepam order is stopped.' },
        { text: 'The dementia history in her old records', why: 'She did her taxes last week. This is new.' },
        { text: 'A head CT before anything else', why: 'No weak side, no fall, no blood thinner. Bedside checks come first.' }], after: { rass: '−1', hr: 86, spo2: 95, rr: 18 } },
      { label: '02:00', cue: '<b>02:00.</b> She sits up, pulls at her stomach tube and shouts about a fire. A colleague offers lorazepam and wrist straps.', vitals: { rass: '+2', hr: 116, sbp: 162, dbp: 90, spo2: 94, rr: 24 }, options: [
        { text: 'Lorazepam now, straps if it fails', why: 'Lorazepam helped cause this. Straps can frighten her more.' },
        { text: 'Tell her firmly that there is no fire', why: 'Arguing raises fear. She can’t reason right now.' },
        { text: 'Low light, stay with her, recheck causes', ok: true, why: '“I’m your nurse. You are safe. I checked, and I’m staying.” Hearing aids in. Pain is back at 6: treated per order. Tube taped and covered.' }], after: { rass: '+1', hr: 100, sbp: 146, dbp: 80, rr: 20 } },
      { label: 'The order', cue: '<b>03:00.</b> Terror again. She hits out, although causes are treated and someone sits with her. Haloperidol IV is ordered. The EKG shows a QTc of 520 ms.', vitals: { rass: '+3', hr: 120, sbp: 164, dbp: 92, rr: 26 }, options: [
        { text: 'Hold it and call with the QTc', ok: true, why: 'Over 500 ms there is a real danger of a deadly rhythm. K⁺ is 3.2 and gets replaced. A sitter stays, and the team picks another plan.' },
        { text: 'Give half of the dose to be safe', why: 'You can’t change an order alone, and half can still hurt her.' },
        { text: 'Give it slowly with the monitor on', why: 'A monitor shows the bad rhythm. It does not prevent it.' }], after: { rass: '0', hr: 92, sbp: 138, dbp: 78, rr: 18 } },
      { label: 'Daughter', cue: '<b>09:00.</b> Clearer today. Her daughter cries: “Is this dementia?”', options: [
        { text: '“Don’t worry, she will be fine tomorrow.”', why: 'You can’t promise that.' },
        { text: '“At her age, that is quite possible, yes.”', why: 'It came in two days. That is not how dementia starts.' },
        { text: '“It’s delirium, from being sick. It often clears.”', ok: true, why: 'True and kind. Add: “It can take days or weeks. If her memory is still off at home, tell her doctor.”' }] }
    ],
    summary: '<b>Take-home:</b> the easy patient was the sick one. Test, look for more than one cause, calm before drugs, QTc before haloperidol, and tell the family what it is.'
  };

  var TP = { del: 'Delirium', tool: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)', beh: 'conduct behavioral therapeutic interventions', mob: 'early mobility', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['c. ' + TP.del] }, { label: 'Nursing actions', icon: 'check', items: [TP.tool, TP.beh, TP.mob] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Quiet', plan: [TP.del, TP.tool], q: 'Mr. A, 74, was sharp yesterday. Today he lies still, answers slowly and loses the thread. RASS is −1. What should the nurse do first?',
      options: ['Let him rest and lower the lights', 'Test him with the CAM-ICU now', 'Ask for a drug for his low mood', 'Ask his family about dementia'], answer: 1, why: 'A sudden change with poor attention fits quiet delirium, the kind most often missed. Test it, then look for the cause. Depression and dementia do not start overnight.' },
    { tag: 'Look-alike', plan: [TP.del, TP.tool], q: 'Mrs. C has mild dementia. Her son says, “She knows me every day. Since last night she doesn’t.” She can’t follow a simple sentence. Which thought is best?',
      options: ['Her dementia has reached a new stage', 'She is upset about being in the hospital', 'This can wait for the clinic visit', 'This is delirium on top of dementia'], answer: 3, why: 'Hours to days plus lost attention points to delirium, and dementia is a strong risk for it. Trust the family’s “this is new” and look for the cause.' },
    { tag: 'Cause', plan: [TP.del, TP.emerg], q: 'Mr. D is newly confused. Temp 38.6 °C, HR 118, RR 28, BP 92/50 (MAP 64). Which action matters most?',
      options: ['Call and start the sepsis steps', 'Give haloperidol for the confusion', 'Move him to a quieter room', 'Repeat the CAM-ICU in 4 hours'], answer: 0, why: 'The confusion is a sign of a failing body: fever, fast breathing and a MAP under 65. Treating the infection treats the delirium.' },
    { tag: 'Drugs', plan: [TP.del], q: 'The family of Ms. E asks for “the medicine that cures delirium.” Which answer is most accurate?',
      options: ['“Haloperidol clears it within a few days.”', '“Melatonin every night will stop it.”', '“No drug cures it. We treat the causes.”', '“Lorazepam lets the brain rest and heal.”'], answer: 2, why: 'Trials of haloperidol did not shorten delirium. Lorazepam can add to it. Experts disagree about melatonin. Causes, sleep, movement, glasses and family are the base.' },
    { tag: 'Weaning', plan: [TP.del], q: 'Mr. F is ready to breathe alone, but each time the propofol goes down he thrashes. Pain, oxygen and tube are fine. HR 92, BP 134/76. Which order would the nurse expect?',
      options: ['Dexmedetomidine during weaning', 'A lorazepam drip until the morning', 'A paralytic so that he lies still', 'Deep propofol for two more days'], answer: 0, why: 'When agitation blocks weaning, dexmedetomidine is the suggested choice. He stays wakeable. Watch for a slow heart and low BP.' },
    { tag: 'QTc', plan: [TP.del, TP.emerg], q: 'Mrs. G has severe, dangerous agitation. IV haloperidol is ordered. Which finding means: hold it and call?',
      options: ['Glucose of 148 mg/dL', 'A hearing aid in one ear', 'Heart rate of 104', 'Parkinson disease'], answer: 3, why: 'Haloperidol blocks dopamine and can make Parkinson disease much worse. Also hold and call for a QTc over 500 ms or low K⁺ or Mg²⁺.' },
    { tag: 'Bundle', plan: [TP.del, TP.mob], type: 'sata', q: 'Mr. J has a CAM-ICU that is positive. Which parts of the plan belong tonight and tomorrow?',
      options: ['Glasses on and hearing aids in by day', 'A bath at 03:00 when it is quiet', 'Out of bed after a safety screen', 'Lights down and care grouped at night', 'Diphenhydramine at bedtime for sleep'], answer: [0, 2, 3], why: 'Senses, movement and sleep protect the brain. A night bath breaks sleep. Diphenhydramine can cause delirium.' },
    { tag: 'Night', plan: [TP.del, TP.beh], q: 'At 03:00 Ms. L points at the ceiling and cries, “Spiders!” Her oxygen, glucose and pain are fine. What should the nurse say?',
      options: ['“There are no spiders. Go back to sleep.”', '“I don’t see them, but you look scared. I’m here.”', '“Yes, I see them too. I will get rid of them.”', '“If you keep shouting, I must tie your hands.”'], answer: 1, why: 'Answer the fear, not the spiders. Don’t argue, and don’t pretend. A threat raises fear, and restraint is never a punishment.' }
  ];
  D.refs = {
    list: [
      'Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727. doi:10.1097/CCM.0000000000006574.',
      'Krupp A. Key takeaways from the 2025 focused update to the PADIS guidelines: updates, evidence gaps and implementation. American Association of Critical-Care Nurses. Published September 29, 2025.',
      'Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.',
      'The American Psychiatric Association practice guideline for the prevention and treatment of delirium. Am J Psychiatry. 2025;182(9):880-884.',
      'Haloperidol and ziprasidone for treatment of delirium in critical illness (MIND-USA). N Engl J Med. 2018. PMID 30346242.',
      'Haloperidol for the treatment of delirium in ICU patients (AID-ICU). N Engl J Med. 2022. doi:10.1056/NEJMoa2211868.',
      'Effect of dexmedetomidine added to standard care on ventilator-free time in patients with agitated delirium (DahLIA). JAMA. 2016;315(14):1460-1468.',
      'Prophylactic melatonin for delirium in intensive care (Pro-MEDIC): a randomized controlled trial. Intensive Care Med. 2022. doi:10.1007/s00134-022-06638-9.',
      'Caring for critically ill patients with the ABCDEF bundle: results of the ICU Liberation Collaborative in over 15,000 adults. Crit Care Med. 2019;47(1):3-14.',
      'Distribution of delirium motor subtypes in the intensive care unit: a systematic scoping review. Crit Care. 2022. doi:10.1186/s13054-022-03931-3.',
      'Spronk PE, Riekerk B, Hofhuis J, Rommes JH. Occurrence of delirium is severely underestimated in the ICU during daily care. Intensive Care Med. 2009;35(7):1276-1280. doi:10.1007/s00134-009-1466-8.',
      'A systematic review of risk factors for delirium in the ICU. Crit Care Med. 2015.',
      'Pandharipande P, et al. Lorazepam is an independent risk factor for transitioning to delirium in intensive care unit patients. Anesthesiology. 2006;104(1):21-26.',
      'Effect of flexible family visitation on delirium among patients in the intensive care unit: the ICU Visits randomized clinical trial. JAMA. 2019. PMC6635909.',
      'Outcome of delirium in critically ill patients: systematic review and meta-analysis. BMJ. 2015;350:h2538.',
      'Long-term cognitive impairment after critical illness. N Engl J Med. 2013. PMID 24088092.',
      'Differentiating delirium versus dementia in older adults. StatPearls. NBK570594.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the AACN article and the ABCDEF study were read in full. The guidelines, trials and drug labels were read as abstracts or search extracts only. Experts disagree on melatonin, and the 2025 critical care guideline makes no recommendation for or against antipsychotics. The bundle study shows a link, not proof. The psychosis column, the cause list and the night plan are common teaching. The risk blocks and the day marker are sketches. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s delirium and sedation protocols.'
  };
  window.SHOCK_DATA = D;
})();
