/*!
 * rrt-data.js — content for the nursing skill page modules/skills/rapid-response-sepsis.html.
 * Original wording and drawings for ICU Training. Components: assets/skills/rrt.js (format notes at its top).
 *
 * NUMBERS AND WHERE THEY COME FROM   [F] full text read   [S] search summary or extract only   [T] usual bedside teaching, no single source
 *  No full text could be opened: PMC asked for a CAPTCHA (stopped there); rcp.ac.uk, sccm.org and psnet.ahrq.gov are not reachable from here. So nothing below is [F].
 *  - Call list: breaths under 8 or over 28, heart rate under 40 or over 140, top BP number under 90 or over 180, SpO2 under 90% despite oxygen, sudden mental change, urine under 50 mL in 4 h,
 *    staff worry; any staff member may call; at some hospitals families can too: AHRQ PSNet primer [S]. Other hospitals use 130 or 30 as limits [S]
 *  - Late calls go with more deaths and ICU transfers (Barwise 2016, Boniatti 2014, Chen 2015 abstracts); one review thesis found no clear link with death [S]
 *  - Breathing rate: Churpek 2012: best single sign before ward arrest after the full early warning score (AUC 0.72 against 0.77) [S]. "Neglected vital sign": Cretikos 2008 title [S]
 *  - NEWS2 (Royal College of Physicians 2017): thresholds 0, 1-4, single 3, 5-6, 7 or more and their responses [S]; oxygen +2, new confusion or V/P/U = 3, long-standing confusion does not score,
 *    scale 2 (target 88-92%) only for confirmed CO2 retention and only when a qualified clinician orders it [S]. Checks: 0 = every 12 h, 1-4 = every 4-6 h, single 3 or 5+ = hourly, 7+ = continuous [S].
 *    Point bands for each vital sign: chart ranges seen in extracts, points per range from standard knowledge of the chart, not confirmed line by line [S/T]. Scoring described in our own way; the chart is not copied
 *      RR 8 or less 3, 9-11 1, 12-20 0, 21-24 2, 25+ 3. SpO2 scale 1: 91 or less 3, 92-93 2, 94-95 1, 96+ 0. Scale 2: 83 or less 3, 84-85 2, 86-87 1, 88-92 or 93+ on air 0, on oxygen 93-94 1, 95-96 2, 97+ 3.
 *      Systolic 90 or less 3, 91-100 2, 101-110 1, 111-219 0, 220+ 3. Pulse 40 or less 3, 41-50 1, 51-90 0, 91-110 1, 111-130 2, 131+ 3. Temp C 35.0 or less 3, 35.1-36.0 1, 36.1-38.0 0, 38.1-39.0 1, 39.1+ 2.
 *  - qSOFA: RR 22 or more, systolic 100 or less, altered mind; 2 of 3 = positive: distributive shock page. SIRS: temp over 38 or under 36 C, HR over 90, RR over 20, WBC over 12 or under 4; 2 of 4 [T, standard definitions].
 *    MEWS: 5 or more = critical score, Subbe 2001; hospitals change it [S]
 *  - Surviving Sepsis Campaign 2026 [S]: use NEWS, NEWS2, MEWS or SIRS rather than qSOFA as the single screening tool in hospital; lactate; cultures before antibiotics when feasible; antibiotics right away, ideally within
 *    1 h, for shock or probable / definite sepsis; possible sepsis without shock: quick work-up, antibiotics within 3 h if still likely; at least 30 mL/kg crystalloid in the first 3 h (adjusted or ideal weight if
 *    BMI over 30: University of Maryland summary); MAP 65, or 60-65 at age 65 or older; pressors may start in a peripheral vein; ICU within 6 h; source control within about 6 h
 *  - Same as the live Distributive shock page (assets/shock/distributive-data.js, SSC 2021): antibiotics 1 h / 3 h, 30 mL/kg in 3 h for low BP or lactate 4 or more, MAP 65, norepinephrine first, peripheral start ok,
 *    repeat lactate in 2-4 h if over 2, at least 2 sets of cultures, reassess after each bolus, capillary refill over 3 s = slow
 *  - Low urine: under 0.5 mL/kg/h: Foley lesson and distributive page
 *  - Chest pain: 12-lead within 10 minutes, oxygen if SpO2 is under 90%: live ACS lesson. Nitroglycerin cautions: same lesson [T]
 *  - Hidden sepsis: older adults have fewer fevers and fast heart rates, up to 1 in 3 older patients with bacteria in the blood has no fever [S]. Beta-blocker, steroids, neutropenia: usual teaching [T]
 *  - First five minutes, minutes per task in the first-hour builder, after the call: usual bedside practice [T]. Task times are made up for the game
 *
 *  - Inferior MI: record V4R before nitroglycerin; a right-sided MI needs its preload: live ACS lesson (assets/cardio/acs-data.js) [S]
 *  - Count breaths for a full minute: Irish early-warning teaching (HSE INEWS) and a British Journal of Nursing piece [S]; the RCP's own NEWS2 wording was not found
 *  - MAP 60-65 at age 65 or older is SSC 2026 only; the live distributive page still gives 65 for everyone. The page says so
 *
 * PATIENTS (all fictional). MAP = (SBP + 2 x DBP) / 3 and NEWS2 checked by script.
 *  Trend Mr. P: NEWS2 0, 4, 7, 15. Trend Ms. L: 0, 1, 4, 8.   Tools: Mr. W: RR 24 (2) + HR 112 (2) + BP 108 (1) + 101.1 F = 38.4 C (1) = 6; qSOFA 1; SIRS 4.
 *  First hour: Mr. G 64, 80 kg, 78/40 = MAP 53, 30 mL/kg = 2,400 mL. Core tasks 2+5+5+8+10+5+10 = 45 min.
 *  Case: Mrs. N, 71, 68 kg, she: 104/58 = MAP 73; 82/44 = 57; 104/60 = 75. 30 x 68 = 2,040 mL. 97.0 F = 36.1 C.
 */
(function () {
  'use strict';
  var D = {}, SHOCK = '../shock/distributive.html', SBAR = 'sbar-handoff.html', CODE = 'code-blue.html', NEURO = 'neuro-check.html', FOLEY = 'foley-care.html', ACS = '../cardiovascular/acs.html';
  var TP = {
    sepsis: 'Sepsis', shock: 'Shock states (e.g., distributive, obstructive)', sirs: 'Systemic inflammatory response syndrome (SIRS)', early: 'Early sepsis identification',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability', data: 'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', resp: 'Evaluate patient’s response to interventions', fam: 'Provide patient and family-centered care'
  };

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Rapid response' }],
    end: 'Not right yet? You know what to do.',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Distributive shock (septic shock)', href: SHOCK, icon: 'pipes' },
      { label: 'Related: SBAR and speaking up', href: SBAR, icon: 'phone' },
      { label: 'Related: Code blue', href: CODE, icon: 'heart' }
    ]
  };
  D.page = {
    title: 'Rapid response and sepsis screening',
    lead: 'Catch it hours before the code. Then make the first hour count.',
    eyebrow: 'Nursing skills · Emergencies',
    format: { type: 'skill', label: 'Skill', min: 15 },
    hero: ['#0b2545', '#7a1f3d', '#e8590c'],
    chips: ['Count the breaths', 'Worried? Call', 'Infection + organ trouble', 'Antibiotic fast'],
    sections: [
      { id: 'early', nav: 'Not right yet', title: 'Not right yet', components: ['ngtabs@earlyTabs', 'rrfind', 'rrtrend'] },
      { id: 'scores', nav: 'Scores', title: 'Scores: a second pair of eyes', components: ['ngtabs@scoreTabs', 'rrnews', 'rrscores'] },
      { id: 'call', nav: 'Call', title: 'Make the call', components: ['ngtabs@callTabs', 'tiles', 'points@say', 'points@ready'], links: [{ label: 'Practice SBAR', href: SBAR, ghost: true }] },
      { id: 'five', nav: 'First 5 minutes', title: 'While help is coming', components: ['rrfive'] },
      { id: 'sepsis', nav: 'Sepsis', title: 'Is it sepsis?', components: ['ngtabs@sepTabs', 'rrsep', 'rrhour', 'rrnums', 'points@hidden'], links: [{ label: 'Septic shock in depth', href: SHOCK, ghost: true }] },
      { id: 'after', nav: 'After', title: 'After the call', components: ['points@after'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Quiet in room 12', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.earlyTabs = { tabs: [{ label: 'Look at the patient', icon: 'eye', show: ['rrfind'] }, { label: 'Read the trend', icon: 'rrtrend', show: ['rrtrend'] }] };
  D.scoreTabs = { tabs: [{ label: 'NEWS2 calculator', icon: 'rrcalc', show: ['rrnews'] }, { label: 'Which score?', icon: 'grid', show: ['rrscores'] }] };
  D.callTabs = { tabs: [{ label: 'When', icon: 'phone', show: ['tiles'] }, { label: 'What to say', icon: 'rrtalk', show: ['points@say'] }, { label: 'Have ready', icon: 'list', show: ['points@ready'] }] };
  D.sepTabs = { tabs: [{ label: 'Sepsis or not?', icon: 'rrbug', show: ['rrsep'] }, { label: 'First hour', icon: 'clock', show: ['rrhour'] }, { label: 'Numbers', icon: 'gauge', show: ['rrnums'] }, { label: 'Hidden', icon: 'rrmask', show: ['points@hidden'] }] };

  /* ---------- 1) early signs + trend ---------- */
  D.rrfind = { ask: 'The monitor is quiet. Is he okay? Tap to look.', spots: [
    { id: 'mind', x: 200, y: 68, label: 'He asks where he is. Again.', tag: 'early', sev: 'severe', text: 'At 7 he knew. <b>New confusion is an organ in trouble,</b> not “just old age”.' },
    { id: 'rr', x: 170, y: 176, label: '26 breaths a minute', tag: 'earliest', sev: 'critical', text: 'Count a full minute yourself. <b>This often moves first.</b> He speaks in short bits, shoulders lifting.' },
    { id: 'o2', x: 262, y: 96, label: 'Oxygen went from 2 to 5 L', tag: 'early', sev: 'severe', text: 'SpO₂ still says 95%. <b>The number is fine because you are paying more for it.</b>' },
    { id: 'sweat', x: 136, y: 84, label: 'Damp, pale face', tag: 'early', sev: 'moderate', text: 'Stress hormones hold the BP up. For now.' },
    { id: 'hand', x: 108, y: 218, label: 'Cool hand, slow refill', tag: 'early', sev: 'severe', text: 'Press the fingertip, let go. Over <b>3 seconds</b> = poor flow, even with a normal BP.' },
    { id: 'knee', x: 196, y: 262, label: 'Purple, patchy knees', tag: 'late', sev: 'critical', text: '<b>Mottling.</b> Lift the blanket to see it. On dark skin look for a dusky net, and feel for cold.' },
    { id: 'pee', x: 283, y: 276, label: '60 mL in 4 hours, dark', tag: 'early', sev: 'severe', text: 'Kidneys lose blood flow early. Under 0.5 mL/kg an hour is low.' },
    { id: 'mon', x: 40, y: 124, label: 'BP 112/70. “Stable.”', tag: 'last to fall', sev: 'info', text: '<b>BP drops late.</b> A normal BP does not cancel the other seven.' }
  ], done: '<b>No alarm rang, yet he is getting worse.</b> Seven signs, one normal BP. Call.' };
  D.rrtrend = { pts: [
    { label: 'Mr. P, cough', who: '<b>Mr. P, 66.</b> Pneumonia, day 1, on the ward.', best: 2, rows: [
      { t: '08:00', rr: 18, spo2: 96, o2: false, hr: 88, sbp: 128, dbp: 74, tc: 37.2, alert: true, mind: 'calm' },
      { t: '09:00', rr: 22, spo2: 95, o2: false, hr: 96, sbp: 124, dbp: 72, tc: 37.4, alert: true, mind: 'calm' },
      { t: '10:00', rr: 25, spo2: 94, o2: true, hr: 104, sbp: 118, dbp: 68, tc: 37.6, alert: true, mind: 'tired' },
      { t: '11:00', rr: 30, spo2: 91, o2: true, hr: 118, sbp: 98, dbp: 54, tc: 37.8, alert: false, mind: 'mixed up' }],
      early: '<b>Early is never wrong if you are worried.</b> At this point: recount, tell the charge nurse, check again within the hour.',
      right: '<b>Right on time.</b> Breaths 18, 22, 25, and now he needs oxygen. BP still looks fine. NEWS2 is 7.',
      late: '<b>Too late.</b> At 10:00 the score was already 7: fast breathing plus new oxygen. BP was the last to fall.' },
    { label: 'Ms. L, after surgery', who: '<b>Ms. L, 39.</b> Belly surgery this morning.', best: 2, rows: [
      { t: '13:00', rr: 16, spo2: 97, o2: false, hr: 84, sbp: 126, dbp: 76, tc: 36.8, alert: true, mind: 'calm' },
      { t: '14:00', rr: 20, spo2: 97, o2: false, hr: 98, sbp: 120, dbp: 80, tc: 36.7, alert: true, mind: 'calm' },
      { t: '15:00', rr: 24, spo2: 96, o2: false, hr: 112, sbp: 112, dbp: 84, tc: 36.6, alert: true, mind: 'restless' },
      { t: '16:00', rr: 28, spo2: 96, o2: false, hr: 128, sbp: 88, dbp: 62, tc: 36.4, alert: true, mind: 'restless' }],
      early: '<b>Good instinct.</b> One hour more would show the pattern. If you are worried, call anyway.',
      right: '<b>You beat the score.</b> NEWS2 is only 4. But everything goes one way, and the two BP numbers close in (50, 40, 28). <b>She is bleeding.</b>',
      late: '<b>Too late.</b> At 15:00 NEWS2 was only 4, but heart and breaths climbed every hour and the BP gap shrank. Trend beats score.' }
  ] };

  /* ---------- 2) scores ---------- */
  D.rrnews = {
    start: { rr: 25, spo2: 94, o2: true, s2: false, hr: 104, sbp: 118, tc: 37.6, alert: true },
    presets: [
      { label: 'Mr. P, 10:00', v: { rr: 25, spo2: 94, o2: true, s2: false, hr: 104, sbp: 118, tc: 37.6, alert: true } },
      { label: 'All normal', v: { rr: 16, spo2: 98, o2: false, s2: false, hr: 76, sbp: 124, tc: 36.9, alert: true } },
      { label: 'CO₂ retainer', v: { rr: 20, spo2: 90, o2: true, s2: true, hr: 88, sbp: 132, tc: 36.9, alert: true } }
    ],
    bands: {
      zero: '<b>Zero.</b> Routine checks, at least every 12 hours.', low: '<b>Low.</b> Nurse decides. Checks at least every 4 to 6 hours.',
      single: '<b>One vital sign scores 3.</b> Urgent look by the ward provider. Hourly checks.', mid: '<b>5 or 6: urgent.</b> Provider now. Think sepsis. Hourly checks.', high: '<b>7 or more: emergency.</b> Critical care team. Continuous monitoring.'
    },
    s2: '<b>Scale 2:</b> target SpO₂ 88 to 92%. Only for proven CO₂ retention, only when a provider orders it. Too much oxygen adds points here.',
    note: 'NEWS2 comes from the UK. Your hospital may use MEWS or its own tool, with other limits. A score never overrules worry. Confusion he always has does not count.'
  };
  D.rrscores = {
    who: '<b>Mr. W, 70.</b> Infected leg. RR 24, HR 112, BP 108/62, 101.1 °F, SpO₂ 96% on room air, white cells 14. Awake and clear.',
    tools: [
      { name: 'NEWS2', got: 6, max: 20, need: 5, ok: true, text: 'Adds up small changes. Good for screening and for trends.' },
      { name: 'SIRS', got: 4, max: 4, need: 2, ok: true, text: 'Fever or cold, fast heart, fast breaths, white cells. Catches many, also people without infection.' },
      { name: 'qSOFA', got: 1, max: 3, need: 2, ok: false, text: 'Fast breaths (22+), top BP 100 or less, changed mind. <b>Silent here.</b> Positive means high risk. Negative does not rule out sepsis.' }
    ],
    note: '<b>Surviving Sepsis 2026:</b> screen with NEWS, NEWS2, MEWS or SIRS, not with qSOFA alone. <b>MEWS</b> is a similar add-up score; 5 or more is the classic alarm.'
  };

  /* ---------- 3) call ---------- */
  D.tiles = [
    { icon: 'eye', sev: 'critical', title: 'You are worried', big: 'Enough', text: 'No number needed. No permission needed.' },
    { icon: 'lungs', sev: 'severe', title: 'Breaths', big: '< 8 or > 28', text: 'Or working hard, noisy, blue.' },
    { icon: 'gauge', sev: 'severe', title: 'SpO₂', big: '< 90%', text: 'In spite of oxygen.' },
    { icon: 'heart', sev: 'severe', title: 'Heart rate', big: '< 40 or > 140', text: 'Some hospitals: over 130.' },
    { icon: 'pulse', sev: 'severe', title: 'Top BP', big: '< 90 or > 180', text: 'Or far from his usual.' },
    { icon: 'brain', sev: 'severe', title: 'Mind', big: 'Sudden change', text: 'Seizure, stroke signs, hard to wake.' },
    { icon: 'drop', sev: 'moderate', title: 'Urine', big: '< 50 mL', text: 'In 4 hours.' },
    { icon: 'user', sev: 'moderate', title: 'Family says', big: '“Not himself”', text: 'They know him best. Some hospitals let them call.' }
  ];
  D.say = { items: [
    { icon: 'user', label: 'S: what now', sev: 'critical', text: '“Rapid response, room 12. Mr. P, 66. <b>He is breathing 25 and needs new oxygen.</b>”' },
    { icon: 'book', label: 'B: his story', sev: 'info', text: '“Pneumonia, day 1. Full code. No allergies.”' },
    { icon: 'rrtrend', label: 'A: the trend', sev: 'severe', text: '“Breaths 18, 22, 25 in two hours. SpO₂ 94% on 2 L. NEWS2 is 7. <b>I think he is getting septic.</b>”' },
    { icon: 'hand', label: 'R: your ask', sev: 'normal', text: '“<b>I need you here now.</b> Shall I send a lactate and cultures while you come?”' }
  ] };
  D.ready = { items: [
    { icon: 'user', label: 'You, in the room', sev: 'critical', text: '<b>Don’t leave him.</b> Someone else phones and fetches. Clear the space, light on, bed up.' },
    { icon: 'bolt', label: 'Code cart', sev: 'severe', text: '<b>At the door,</b> with suction working and a bag-mask on the wall.' },
    { icon: 'syringe', label: 'A working IV', sev: 'severe', text: '<b>Flush it now.</b> Try for a second one.' },
    { icon: 'rrwrite', label: 'His chart, open', sev: 'info', text: '<b>Code status, allergies, last meds and times,</b> labs, input and output, his normal BP.' },
    { icon: 'flask', label: 'Glucose', sev: 'moderate', text: '<b>Check it on everyone</b> who looks bad. It takes a minute.' },
    { icon: 'clock', label: 'Fresh vitals', sev: 'info', text: '<b>All of them, by hand if odd.</b> BP repeats every 5 minutes. Note when it began.' }
  ] };

  /* ---------- 4) first five ---------- */
  D.rrfive = { tabs: [
    { id: 'air', icon: 'lungs', label: 'Can’t breathe', steps: [
      { icon: 'rrchair', t: 'Sit him up', d: 'Feet down if you can. Don’t leave.' }, { icon: 'tank', t: 'Oxygen on', d: 'Raise it now. CO₂ retainer: aim for 88 to 92%, but never hold back oxygen in a crisis.' },
      { icon: 'steth', t: 'Look and listen', d: 'Wheeze, wet, silent side? Suction if he gurgles.' }, { icon: 'hand', t: 'Bag-mask in reach', d: 'Slow, sleepy breaths: bag him, call the code.' }],
      ask: 'Ask for: respiratory therapy, blood gas, chest X-ray, nebulizer or diuretic if it fits.' },
    { id: 'bp', icon: 'pulse', label: 'Low BP', steps: [
      { icon: 'refresh', t: 'Check it again', d: 'Right cuff, other arm. How is his mind, skin, pulse?' }, { icon: 'bed', t: 'Lay him flat', d: 'If he can breathe that way.' },
      { icon: 'search', t: 'Find the cause', d: 'Bleeding? Fever? New drug? Rhythm? Pause what lowers BP and call.' }, { icon: 'drop', t: 'IV open', d: 'Second line in. Fluid bag primed, bolus per order. Pressor on its way.' }],
      ask: 'Ask for: fluid or pressor, lactate, blood count, type and screen, ECG.' },
    { id: 'cp', icon: 'heart', label: 'Chest pain', steps: [
      { icon: 'hand', t: 'Stop and rest', d: 'Vitals, monitor on, pain 0 to 10, when it began.' }, { icon: 'rrecg', t: '12-lead in 10 minutes', d: 'Show it to a provider at once. Don’t file it.' },
      { icon: 'tank', t: 'Oxygen only if low', d: 'Under 90%, or he struggles.' }, { icon: 'rrpill', t: 'Meds per order', d: 'Aspirin: allergy? Nitro: BP first, ask about ED pills. <b>Inferior MI? Check the right side (V4R) before nitro.</b>' }],
      ask: 'Ask for: ECG read now, troponin, cath team if ST is up. More: <a style="color:#ffd43b" href="' + ACS + '">ACS lesson</a>.' },
    { id: 'mind', icon: 'brain', label: 'Confused or out', steps: [
      { icon: 'pulse', t: 'Awake? Breathing? Pulse?', d: 'No pulse: code. Open the airway, side-lying if he may vomit.' }, { icon: 'flask', t: 'Glucose now', d: 'Low? Treat per protocol.' },
      { icon: 'face', t: 'Face, arms, speech', d: 'One side weak? Stroke alert. When was he last normal?' }, { icon: 'rrpill', t: 'What did he get?', d: 'Opioid and slow breaths: bag him, naloxone per protocol.' }],
      ask: 'Ask for: blood gas, head CT, a look at the med list. More: <a style="color:#ffd43b" href="' + NEURO + '">neuro check</a>.' },
    { id: 'pee', icon: 'drop', label: 'Low urine', steps: [
      { icon: 'search', t: 'Check the tube', d: 'Kink, clot, bag too high. No catheter? Bladder scan.' }, { icon: 'pulse', t: 'Check the flow', d: 'BP, MAP, refill, skin. Low BP starves the kidney.' },
      { icon: 'glass', t: 'Add it up', d: 'In, out, drains, weight. How many mL/kg an hour?' }, { icon: 'warn', t: 'Kidney harm?', d: 'Contrast, NSAID, some antibiotics. Watch potassium.' }],
      ask: 'Ask for: creatinine, potassium, lactate. Fluid, or no fluid? More: <a style="color:#ffd43b" href="' + FOLEY + '">urine output</a>.' },
    { id: 'bleed', icon: 'blood', label: 'Bleeding', steps: [
      { icon: 'rrpress', t: 'Press on it', d: 'Hard, one spot, don’t peek. Not visible? Look at drains, stool, belly, groin.' }, { icon: 'syringe', t: 'Two big IVs', d: 'Type and crossmatch, blood count, clotting labs.' },
      { icon: 'rrpill', t: 'Stop the thinner', d: 'Per order or protocol: pause heparin. Ask about reversal.' }, { icon: 'thermo', t: 'Keep him warm', d: 'Cold blood does not clot. Blanket, warmed fluids.' }],
      ask: 'Ask for: blood now, massive transfusion protocol, surgeon, scope or IR.' }
  ] };

  /* ---------- 5) sepsis ---------- */
  D.rrsep = { items: [
    { who: 'Mrs. A, 78, burning urine', clue: 'New confusion. BP 92/50, RR 24, T 101.3 °F. Lactate 3.1.', inf: true, org: true, name: 'Sepsis', why: 'Urine is the likely source. Brain and blood flow are failing. <b>Start the clock.</b>' },
    { who: 'Mr. B, 45, red hot leg', clue: 'T 101.6 °F, HR 98, RR 18, BP 126/74. Clear mind, good urine. Lactate 1.2, creatinine normal.', inf: true, org: false, name: 'Infection, not sepsis today', why: 'He needs antibiotics and <b>another screen in a few hours</b>.' },
    { who: 'Ms. C, 52, pancreatitis', clue: 'T 100.9 °F, HR 118, RR 24. Day 1, lipase very high. Creatinine 0.8 to 1.9. No source of infection found.', inf: false, org: true, name: 'Look-alike: inflammation', why: 'SIRS is positive with no germ. She is still very sick: call. Keep looking for infection.' },
    { who: 'Mr. D, 66, black stools', clue: 'HR 124, BP 84/50, cool skin, T 97.6 °F. Hemoglobin 12.1 to 7.4. Lactate 4.2.', inf: false, org: true, name: 'Look-alike: bleeding', why: '<b>High lactate = poor flow, not always sepsis.</b> He needs blood and a scope.' },
    { who: 'Mrs. E, 70, chemo last week', clue: 'Shaking chills after her port was flushed. T 96.6 °F, HR 84 on metoprolol, RR 26, BP 96/54. Platelets 210 to 84.', inf: true, org: true, name: 'Sepsis in disguise', why: 'Cold, not hot. The beta-blocker hides the fast heart. <b>Port plus chemo plus chills: act now.</b>' },
    { who: 'Mr. F, 58, can’t lie flat', clue: 'Pink froth, both lungs wet, legs swollen. SpO₂ 86%, BP 190/104, T 98.2 °F, white cells normal.', inf: false, org: true, name: 'Look-alike: heart failure', why: 'Lungs are failing from backed-up fluid. A 30 mL/kg bolus would hurt him.' }
  ], done: '<b>Two questions, every time:</b> Is there likely infection? Is an organ newly in trouble? Two yeses = sepsis until proven otherwise. Not sure? Call, and treat it as possible sepsis.' };
  D.rrhour = {
    who: '<b>Mr. G, 64, 80 kg.</b> Pneumonia. Confused, RR 30, BP 78/40 (<b>MAP 53</b>). This is septic shock. Build his first hour.',
    acts: [
      { id: 'help', icon: 'phone', label: 'Call rapid response', min: 2, core: true, text: '<b>Help is coming.</b> More hands make the rest faster.' },
      { id: 'iv', icon: 'syringe', label: 'Second IV', min: 5, core: true, text: '<b>One for antibiotics, one for fluid.</b> A good vein, high on the arm.' },
      { id: 'lact', icon: 'rrtube', label: 'Lactate and labs', min: 5, core: true, text: '<b>Lactate 4.4.</b> Repeat in 2 to 4 hours if over 2.' },
      { id: 'cult', icon: 'rrbug', label: 'Two sets of cultures', min: 8, core: true, text: '<b>Two sets, before the antibiotic.</b> Hard stick? Don’t let it hold up the antibiotic.' },
      { id: 'abx', icon: 'rrpill', label: 'Antibiotic running', min: 10, core: true, text: '<b>In.</b> The most time-critical drug here. Allergy checked.' },
      { id: 'fluid', icon: 'drop', label: 'Fluid bolus going', min: 5, core: true, text: '<b>LR, first 500 mL.</b> His 30 mL/kg is 2,400 mL over 3 hours. Listen to the lungs after each bolus.' },
      { id: 'ne', icon: 'pump', label: 'Norepinephrine', min: 10, core: true, text: '<b>Per order, in a good peripheral vein.</b> Goal: MAP 65. Check the site often.' },
      { id: 'wait', icon: 'clock', label: 'Wait for lab results', min: 30, text: '<b>30 minutes gone.</b> You already know enough: low MAP, confused, pneumonia.' },
      { id: 'ct', icon: 'rrmove', label: 'CT scan first', min: 40, text: '<b>40 minutes in a hallway</b> with a MAP of 53. Treat first, then scan.' },
      { id: 'line', icon: 'gauge', label: 'Wait for a central line', min: 30, text: '<b>30 minutes of low BP.</b> Norepinephrine can start in a peripheral vein.' }
    ],
    over: 'Too late for septic shock: the goal is within 60. Which red block ate the time?',
    order: 'On time, but cultures came after it. The lab may now miss the germ. Next time: cultures, then antibiotic, minutes apart.',
    good: 'Cultures first, fluid and pressor going, no waiting. <b>That is a great first hour.</b>',
    trap: 'On time, but the red block bought him nothing. In shock, treat first.',
    note: 'Task times are made up for this game. With a team, many of these run side by side.'
  };
  D.rrnums = { start: 80, rows: [
    { icon: 'rrtube', big: '> 2', label: 'Lactate', text: 'Repeat in 2 to 4 h. 4 or more: fluid now.' },
    { icon: 'rrbug', big: '2 sets', label: 'Blood cultures', text: 'Before antibiotics, if that adds no real delay.' },
    { icon: 'rrpill', big: '1 hour', label: 'Shock or likely sepsis', text: 'Antibiotic at once, within 1 hour.' },
    { icon: 'clock', big: '3 hours', label: 'Possible sepsis, no shock', text: 'Quick work-up first. Still likely? Give it by 3 hours.' },
    { icon: 'gauge', big: 'MAP 65', label: 'BP goal', text: '60 to 65 is suggested at age 65 or older (2026). Follow the order.' },
    { icon: 'pump', big: 'Norepi', label: 'First pressor', text: 'Peripheral start is fine. Don’t wait for a central line.' }
  ], note: '<b>For low BP or lactate 4 or more, in boluses, per order. Look after each one.</b> Heart or kidney failure: not a free pass to skip it, but reassess sooner. High BMI: the order may use another weight.' };
  D.hidden = { items: [
    { icon: 'rrold', label: 'Old', sev: 'moderate', text: '<b>Confused, weak, fell, won’t eat.</b> That may be all you get. About 1 in 3 older people with germs in the blood has no fever.' },
    { icon: 'rrshield', label: 'Weak immune system', sev: 'critical', text: '<b>Chemo, transplant, steroids.</b> No pus, no redness, white cells low. A temperature of 100.4 °F may be the only sign. It’s an emergency.' },
    { icon: 'rrpill', label: 'Beta-blocker', sev: 'severe', text: '<b>Heart rate stays at 80.</b> The drug holds it down. Trust the breaths, skin and mind instead.' },
    { icon: 'rrcold', label: 'Cold, not hot', sev: 'critical', text: '<b>Under 96.8 °F counts too.</b> Cold sepsis often does worse than hot. Dialysis and fever pills can also hide a fever.' }
  ] };

  /* ---------- 6) after ---------- */
  D.after = { items: [
    { icon: 'rrmove', label: 'Stay or go?', sev: 'severe', text: '<b>Say it out loud before the team leaves:</b> where does he go, who watches him, how often. Staying? Get the numbers that mean “call again”.' },
    { icon: 'user', label: 'Family', sev: 'info', text: '<b>Call them now.</b> “He got sicker. This is what we did. Come if you can.” Is the code status still what he wants? Ask the provider to talk about it.' },
    { icon: 'rrwrite', label: 'Write it', sev: 'moderate', text: '<b>Times and facts:</b> first change, call, arrival, meds, response, who was told.' },
    { icon: 'rrtalk', label: 'Debrief', sev: 'normal', text: '<b>Two minutes.</b> What went well? What was slow? Could we have seen it earlier? No blame.' }
  ] };

  /* ---------- 7) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'lungs', label: 'He was fast. Now he is slow', when: 'breaths 34, then 10', sev: 'critical', signs: ['Sleepy, shallow breaths. <b>He is not better, he is worn out</b>'], do: ['<b>Bag-mask, call the code team</b>', '<b>Say:</b> “He is tiring out. Breaths 10, hard to wake. I need an airway now.”'] },
    { icon: 'phone', label: '“Just watch him”', when: 'and he looks worse', sev: 'severe', signs: ['You told them, nothing changed, you still worry'], do: ['<b>Call rapid response yourself.</b> Then the charge nurse', '<b>Say:</b> “I’m concerned. He is worse than an hour ago. I’m calling the team.”'] },
    { icon: 'drop', label: 'Wetter after fluid', when: 'during the bolus', sev: 'severe', signs: ['New crackles, SpO₂ falling, breaths up'], do: ['<b>Pause the bolus, sit him up</b>', '<b>Say:</b> “After 1 L his lungs are wet and MAP is 58. Do we switch to a pressor?”'] },
    { icon: 'clock', label: 'Antibiotic not here', when: '30 minutes after the order', sev: 'critical', signs: ['Pharmacy queue, no IV, waiting for a culture'], do: ['<b>Go and get it, or ask for the stock dose</b>', '<b>Say:</b> “Septic shock in room 12. I need this antibiotic in ten minutes.”'] }
  ] };

  /* ---------- 8) case ---------- */
  D.case = {
    title: 'Mrs. N, 71, room 12',
    intro: 'Hip surgery 2 days ago. Takes metoprolol. 68 kg. The aide says: “She is just sleepy today.”',
    start: { hr: 92, sbp: 104, dbp: 58, spo2: 93, rr: 26 },
    steps: [
      { label: 'Notice', cue: 'Yesterday: breaths 16, BP 138/76. Now she calls you by her sister’s name. T 97.0 °F.', options: [
        { text: 'Let her sleep and check her again at noon', why: 'New confusion and 26 breaths can’t wait.' },
        { text: 'Call rapid response, stay with her', ok: true, why: 'Fast breaths, new confusion, BP far under her usual. The beta-blocker hides a fast heart.' },
        { text: 'Wait for a fever before you call anyone', why: 'Older people often have none.' } ] },
      { label: 'Think', cue: 'Wet cough since last night. Crackles at the right base. Urine 70 mL in 4 hours. Lactate 3.4.', options: [
        { text: 'Pain medicine side effect: hold the opioid', why: 'Opioids slow the breathing. Hers is fast.' },
        { text: 'Normal tiredness on day 2 after surgery', why: 'A lactate of 3.4 is never normal tiredness.' },
        { text: 'Likely lung infection plus organs failing: sepsis', ok: true, why: 'Brain, kidneys and lactate all say trouble.' } ] },
      { label: 'Order', cue: 'Orders: cultures, antibiotic, fluid, chest X-ray. You are alone for five minutes. What first?', options: [
        { text: 'Draw the cultures, then hang the antibiotic', ok: true, why: 'Minutes apart. X-ray comes to the bedside.' },
        { text: 'Take her to X-ray to prove the pneumonia', why: 'The picture can wait. The antibiotic can’t.' },
        { text: 'Hold the antibiotic until a culture grows', why: 'That takes a day or more.' } ] },
      { label: 'BP falls', cue: '1 L of LR is in. MAP is 57. Her lungs are a little wetter.', vitals: { hr: 98, sbp: 82, dbp: 44, spo2: 91, rr: 28 }, options: [
        { text: 'Run the other liter fast before anything else', why: 'Her plan is 2,040 mL over 3 hours. But MAP 57 can’t wait for it, and her lungs are talking.' },
        { text: 'Wait for a central line, then start the pressor', why: 'A good arm vein works for the start.' },
        { text: 'Ask for norepinephrine now, in a good arm vein', ok: true, why: 'Goal is MAP 65 or as ordered. More fluid in small boluses, with a look after each.' } ], after: { hr: 90, sbp: 104, dbp: 60, spo2: 94, rr: 22 } },
      { label: 'Next', cue: 'MAP 75. She knows your name again. The team is packing up. It’s been 2 hours.', options: [
        { text: 'Thank the team and go back to 4-hour checks', why: 'She is on a pressor. She can crash again tonight.' },
        { text: 'Repeat lactate, ICU bed, call her daughter', ok: true, why: 'Is the lactate falling? Pressor = ICU. And the family should hear it from you.' },
        { text: 'Turn off the norepinephrine, MAP is fine now', why: 'It’s fine because of the drug. Wean per order.' } ], after: { hr: 88, sbp: 106, dbp: 60, spo2: 95, rr: 20 } }
    ],
    summary: '<b>“Just sleepy” was sepsis.</b> No fever, no fast heart. Breaths and confusion told you. Cultures, antibiotic, fluid, pressor, repeat lactate, right bed.'
  };

  /* ---------- 9) exam + quiz ---------- */
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Test plan', icon: 'virus', items: [TP.sepsis, { text: TP.shock, href: SHOCK }, TP.sirs] }, { label: 'Nursing actions', icon: 'check', items: [TP.early, TP.hemo, TP.data, TP.resp, TP.emerg] }],
    source: 'This is a supporting skill, not a numbered test-plan item of its own. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Trend', plan: [TP.data, TP.emerg], q: 'Which patient needs the nurse FIRST?',
      options: ['BP 98/60, same as every day this week', 'Pain 7 of 10, breaths 18, asking for his next pill', 'Breaths 16, 21, then 27 over 3 hours, BP 122/70', 'T 100.8 °F on day 1 after surgery, breaths 16'], answer: 2,
      why: 'A steady climb in breathing rate warns early, while BP still looks normal. The others are at their usual or have one mild change.' },
    { tag: 'Call', plan: [TP.emerg], q: 'A patient “just looks wrong”. Vital signs are inside the limits on the call list. What is the BEST action?',
      options: ['Call the rapid response team because you are worried', 'Recheck him in 4 hours, because no limit is crossed yet', 'Ask the day provider to look when rounds begin', 'Write it down and tell the next shift about it'], answer: 0,
      why: 'Staff worry is on the usual call list. No permission and no abnormal number is needed.' },
    { tag: 'Screening', plan: [TP.early, TP.sepsis], q: 'A patient with pneumonia has a qSOFA of 1. NEWS2 is 7. What does this mean?',
      options: ['Sepsis is ruled out, because qSOFA is under 2', 'He needs help now; qSOFA alone can miss sepsis', 'NEWS2 is wrong here, because the two tools must agree', 'Wait for a second qSOFA point before you call'], answer: 1,
      why: 'Guidelines advise against qSOFA as the only screen. A NEWS2 of 7 calls for an emergency response.' },
    { tag: 'Look-alike', plan: [TP.sepsis, TP.sirs], q: 'Lactate is 4.0. Which other finding points AWAY from sepsis as the cause?',
      options: ['T 96.4 °F and shaking chills', 'White cells 2.1 and a red, sore port site', 'New confusion and cloudy urine', 'Red blood filling the drain'], answer: 3,
      why: 'Lactate rises whenever tissue gets too little flow. A filling drain means bleeding. Low temperature and low white cells both fit sepsis.' },
    { tag: 'First hour', plan: [TP.sepsis, TP.early], q: 'Septic shock. Two tries for blood cultures have failed and 45 minutes have passed. The antibiotic is at the bedside. What is BEST?',
      options: ['Keep trying until both sets are drawn', 'Give half the dose now, the rest after cultures', 'Hang the antibiotic now and keep trying for cultures', 'Send a urine culture first and wait for the lab to call back'], answer: 2,
      why: 'Cultures come first only if they add no real delay. In shock the antibiotic is due within 1 hour.' },
    { tag: 'Fluid', plan: [TP.shock, TP.resp], q: 'A 90 kg patient with septic shock has 30 mL/kg ordered. After 1,000 mL: MAP 56, new crackles, SpO₂ down from 95% to 90%. What should the nurse do?',
      options: ['Pause, report it, and expect norepinephrine', 'Give the other 1,700 mL as fast as it will run', 'Stop all treatment and give furosemide on your own', 'Lay him flat and check again in an hour'], answer: 0,
      why: 'The dose is 2,700 mL, but you look after each bolus. Wet lungs and a low MAP: time to talk about a pressor, which can start in a peripheral vein.' },
    { tag: 'First 5 minutes', plan: [TP.emerg, TP.data], q: 'A patient was clear at 14:00. At 14:30 she can’t find words and her right arm drifts. Breathing and pulse are fine. After calling for help, what is NEXT?',
      options: ['Give aspirin by mouth', 'Let her rest and check again at 15:00', 'Raise the head of the bed and offer her water', 'Check glucose, note “normal at 14:00”'], answer: 3,
      why: 'Low sugar can look like a stroke, and the last normal time decides the treatment. Nothing by mouth before a swallow check.' },
    { tag: 'All that apply', type: 'sata', plan: [TP.early, TP.sepsis], q: 'Which findings can hide sepsis in a patient? Select ALL that apply.',
      options: ['Age 84', 'Taking metoprolol', 'Neutrophils of 300', 'Prednisone every day', 'A blood pressure that is checked by hand'], answer: [0, 1, 2, 3],
      why: 'Age, few white cells and steroids mute fever and redness. A beta-blocker holds the heart rate down. A hand-checked BP hides nothing.' }
  ];

  /* ---------- 10) refs ---------- */
  D.refs = {
    list: [
      'Prescott HC, Antonelli M, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. 2026. doi:10.1097/CCM.0000000000007075',
      'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143. doi:10.1097/CCM.0000000000005337',
      'Royal College of Physicians. National Early Warning Score (NEWS) 2: standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.',
      'Agency for Healthcare Research and Quality, PSNet. Rapid response systems (primer). psnet.ahrq.gov.',
      'Churpek MM, et al. Predicting cardiac arrest on the wards: a nested case-control study. Chest. 2012. PMID 22052772.',
      'Cretikos MA, et al. Respiratory rate: the neglected vital sign. Med J Aust. 2008;188(11).',
      'Barwise A, et al. Delayed rapid response team activation is associated with increased hospital mortality, morbidity, and length of stay in a tertiary care institution. Crit Care Med. 2016. PMID 26457753.',
      'Subbe CP, et al. Validation of a modified Early Warning Score in medical admissions. QJM. 2001;94(10):521-526. doi:10.1093/qjmed/94.10.521',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: published summaries and abstracts only, no full text. NEWS2 alarm levels were confirmed that way; the points for each single range were not confirmed line by line, so check them against your chart before real use. Sepsis targets match our distributive shock lesson, except the newer 2026 MAP goal of 60 to 65 at age 65 or older. Call limits differ between hospitals.',
    disclaimer: 'For education and exam review. The calculator is for practice, not for patient care. Follow your hospital’s policy and your provider’s orders. All patients are fictional.'
  };

  window.SHOCK_DATA = D;
})();
