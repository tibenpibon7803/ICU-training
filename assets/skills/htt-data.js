/*
 * Head-to-toe ICU assessment, pulses and edema — a supporting nursing SKILL page (not a numbered test-plan item itself).
 * Page data for ShockUI (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags,
 * case) + HttUI (assets/skills/htt.js: htdoor, htpass, htpulse, ht6p, htedema, htpics, htflow, htmatch, htchange, htchart).
 * Audience: bedside ICU nurses. It is the hub page: details live on the linked skill pages and are not repeated here.
 *
 * NUMBERS AND THEIR SOURCE   [F] = full text read   [S] = search summary / abstract only   [L] = as on a live page of this site   [T] = common teaching
 *   No source was read in full for this page (only one conference abstract on mottling, PMC3642520, opened; it is not cited).
 *   PULSE SCALE 0 to 4+. "2+ = normal, 3+ = strong, 4+ = bounding": nursing texts ............................................................ [S]
 *     StatPearls "Peripheral pulse" and JoVE: 3+ = normal, 2+ = a little weak, 4+ = bounding .................................................. [S]
 *     0 to 3 scale, 2 = normal, 3 = bounding: used in some schools and hospitals .............................................................. [S]
 *   FOOT PULSE missing from birth: dorsalis pedis about 7% (PMC8962088) to 10% (StatPearls) ................................................... [S]
 *   PULSE SITES: femoral just below the groin fold; popliteal deep, knee a little bent; posterior tibial behind and below the inner ankle;
 *     dorsalis pedis beside the big toe tendon (StatPearls, NursingCenter, nursing texts) ..................................................... [S]
 *     Carotid: one side at a time, middle of the neck, light touch, not over a known bruit (nursing texts) .................................... [S]
 *   DOPPLER: gel, probe tilted about 45 degrees toward the head (JoVE; wound guide 45-60), move slowly side to side, mark the spot ............ [S]
 *   CAPILLARY REFILL: press firmly 10 seconds; more than 3 seconds = slow (ANDROMEDA-SHOCK 2019, PMC6439620; same cutoff on the
 *     live shock, dysrhythmia and arterial line pages; ANDROMEDA-SHOCK-2 summaries say 3 or more, or over 3). Older reviews: more than 2 s.
 *     Cold room, light, age and the observer change it (reviews 2020-2024) .................................................................... [S]
 *   ACUTE LIMB ISCHEMIA: 6 Ps, Doppler, emergency; heparin per order, no heat, leg level or slightly down ................................ [S] and [L]
 *     Threatened limb: repair within about 6 hours (Rutherford IIb, AMBOSS table): page says only "hours count" ............................... [S]
 *   PITTING EDEMA. Set A (Cleveland Clinic, Healthline): 2 mm at once; 3-4 mm up to 15 s; 5-6 mm 15 to 60 s; 8 mm 2-3 min .................... [S]
 *     Set B (Physio-pedia citing EBMconsult): 2 / 4 / 6 / 8 mm; at once, under 15 s, up to 30 s, over 30 s ..................................... [S]
 *     Press about 5 seconds; bed patients: sacrum (nursing texts, Patient.info); face, lids and hands in myxedema (StatPearls) ............ [S]
 *   ONE CALF 3 cm or more bigger, measured 10 cm below the bump under the kneecap = 1 point in the Wells DVT score ............................ [S]
 *     New one-sided swelling = call now: likely DVT, leg vein ultrasound within 4 hours if possible (NICE NG158; page says only "soon") ........ [S]
 *   URINE CALL: sudden zero = check tube, scan, call (live urinary catheter page); below 0.5 mL/kg/h for 2 hours = call (our game and case) ... [L]
 *   MOTTLING SCORE 0-5 (Ait-Oufella 2011): coin at the knee / top of kneecap / mid-thigh / groin fold / beyond; kappa 0.87; falling score with
 *     treatment = 14-day mortality 12% vs 77% (not shown on the page). People with dark skin were left out of a cohort ........................ [S]
 *   BEDSIDE SIGNS AND CARDIAC OUTPUT: 1,075 ICU patients (number not shown), exam alone not enough to estimate cardiac index (Hiemstra 2019) ..................... [S]
 *   WARM / COLD SHOCK patterns: as in the live shock pages (distributive warmCold, cardiogenic, hypovolemic, obstructive) .................... [L]
 *   URINE below 0.5 mL/kg/h = low; MAP goal 65: live shock pages ............................................................................. [L]
 *   HOW OFTEN: no national rule found; units differ (one hospital policy: at least every 8 h in critical care; many ICUs every 4 h) ........... [S]
 *   EXTRAVASATION first steps: as in the live drip page (stop, leave the catheter, draw back, no flush) ....................................... [L]
 *   Door look, order of stops, focused recheck, call-now / recheck / chart: our own teaching tools; the page points to unit policy.
 *
 * PATIENTS (fictional; MAP computed by the page or checked by script)
 *   Game: Mr. D, 66, he. Ms. K, 58, she. Mr. R, 49, he, 70 kg (0.5 mL/kg/h = 35 mL/h). Mrs. T, 71, she.
 *   Case: Mrs. W, 68, she, 70 kg (35 mL/h). 112/62 -> 79, 104/58 -> 73, 96/52 -> 67, 90/48 -> 62, 116/64 -> 81.
 *   Quiz 6: 60 kg, 0.5 mL/kg/h = 30 mL/h, urine 15 mL/h.
 * Test-plan wording in D.exam is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, as in assets/site/curriculum.js.
 */
(function () {
  'use strict';
  var D = {};
  var NEURO = 'neuro-check.html', LUNG = '../pulmonary/lung-assessment.html', HEART = '../cardiovascular/heart-assessment.html', EKG = '../cardiovascular/ekg.html',
    ABD = 'abdominal-assessment.html', SKIN = 'skin-pressure-injury.html', LINES = 'arterial-line-cvp.html', CVC = 'central-line-care.html', PAD = 'sedation-pain-delirium.html',
    AIR = 'suctioning-trach-care.html', DRIPS = 'drip-calculations.html', SBAR = 'sbar-handoff.html', VASC = '../cardiovascular/vascular-disorders.html', PE = '../pulmonary/pulmonary-embolus.html', SHOCK = '../shock/index.html';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Head-to-toe assessment' }],
    end: 'Done with the head-to-toe?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next: Neuro check', href: NEURO, icon: 'brain' },
      { label: 'Related: Vascular disorders', href: VASC, icon: 'legs' },
      { label: 'Related: SBAR and handoff', href: SBAR, icon: 'phone' }
    ]
  };

  D.page = {
    title: 'Head-to-Toe ICU Assessment',
    lead: 'Look from the door. Go top to bottom. Find what changed.',
    eyebrow: 'Assessment · Skill',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0a2233', '#0e5a6b', '#2ba7a0'],
    chips: ['Door first', 'Same order every time', 'Cold leg, no pulse = call now'],
    sections: [
      { id: 'door', nav: 'From the door', title: 'The 60-second look', sub: 'Tap the numbers, then switch the room.', components: ['htdoor'] },
      { id: 'pass', nav: 'Full pass', title: 'The full pass', sub: '11 stops, always in the same order.', components: ['htpass'] },
      { id: 'pulses', nav: 'Pulses', title: 'Pulses lab', sub: 'Tap a spot. See where the fingers go.', components: ['htpulse', 'points@pulsetips', 'ht6p'] },
      { id: 'edema', nav: 'Edema', title: 'Edema lab', sub: 'Press on bone for 5 seconds. Let go. Look and count.', components: ['htedema', 'htpics'] },
      { id: 'flow', nav: 'Blood flow', title: 'Is blood reaching the skin?', sub: 'The skin can warn you before the BP does.', components: ['htflow', 'htmatch'] },
      { id: 'change', nav: 'What changed?', title: 'What changed since 07:00?', sub: 'Four patients. Find the change, then decide.', components: ['htchange'] },
      { id: 'chart', nav: 'Charting', title: 'Chart facts, not opinions', sub: 'What did you see, hear, feel or measure?', components: ['htchart'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Case', title: 'Mini case: “She’s stable”', sub: 'Five decisions.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) door ---------- */
  D.htdoor = {
    tabs: ['Calm room', 'Stop and call'],
    items: [
      { id: 'airway', label: 'Airway', look: 'Can the patient talk? Is the tube or mask in place?', calm: 'Talks in full sentences, or the tube is secure.', call: 'Snoring, gurgling, high-pitched noise, no voice, or the tube has moved.' },
      { id: 'breath', label: 'Breathing', look: 'Chest rise, speed, effort.', calm: 'Quiet, even, both sides move.', call: 'Fast and shallow, pulling neck muscles, very slow, or only one side moves.' },
      { id: 'color', label: 'Color and face', look: 'Lips, face, sweat. Are the eyes on you?', calm: 'Usual color, dry, looks at you.', call: 'Gray, blue or soaked in sweat. Nobody home. On dark skin, check lips, gums and palms.' },
      { id: 'monitor', label: 'Monitor', look: 'Rhythm, rate, BP, SpO₂. Does the wave fit the number?', calm: 'Numbers fit the patient you see.', call: 'New rhythm, low BP or low SpO₂. <b>No pulse? Start CPR.</b> Flat line but awake? Check the leads.' },
      { id: 'drips', label: 'Drips', look: 'Which drugs, what rate, how much is left?', calm: 'Rates match the orders. Bags are not near empty.', call: 'A pressor is stopped, blocked or almost empty.' },
      { id: 'alarm', label: 'Alarms', look: 'What rings, and why?', calm: 'Alarms on, limits set for this patient.', call: 'A red alarm. <b>Look at the patient first</b>, then the screen. Never just silence it.' }
    ],
    foot: '<b>Something wrong? Stay, call for help, start with airway, breathing, blood flow.</b> The full exam can wait.'
  };

  /* ---------- 2) full pass ---------- */
  D.htpass = {
    tabs: ['Full pass', 'Quick recheck'],
    fnote: '<b>Quick recheck:</b> six stops, plus the body part that is in trouble. Often every 2 to 4 hours, but your unit’s policy and orders decide. Anything new? Do the full pass.',
    done: '<b>Done.</b> Compare with the last shift. New finding? Say it out loud, then chart it.',
    items: [
      { label: 'Brain', focus: true, look: 'Awake? Knows name, place, day? Moves both sides? Pain?', ok: 'Same as last check. Sedated: at the ordered level.', call: 'Harder to wake, new confusion, new weak side.', links: [{ label: 'Neuro check', href: NEURO }, { label: 'Sedation', href: PAD }] },
      { label: 'Eyes and mouth', look: 'Pupils, lids, lips, tongue. Tube: cm mark at the teeth. Sores.', ok: 'Equal, quick pupils. Moist, clean mouth. Same cm mark.', call: 'New unequal pupil. <b>Swollen lips or tongue.</b> The tube has moved.', links: [{ label: 'Airway care', href: AIR }] },
      { label: 'Neck', look: 'Windpipe in the middle? Neck veins, line dressing.', ok: 'Middle. Veins not bulging with the head up. Dressing dry.', call: 'Windpipe pushed to one side. Bulging veins with low BP. Growing lump at a line.', links: [{ label: 'Central line care', href: CVC }] },
      { label: 'Lungs', focus: true, look: 'Rise on both sides, effort. Listen front, sides and back.', ok: 'Air moves on both sides. Easy breathing.', call: 'One side suddenly silent. New noisy breathing. SpO₂ falling.', links: [{ label: 'Lung sounds', href: LUNG }] },
      { label: 'Heart', focus: true, look: 'Rhythm strip, heart sounds. Feel a pulse while you watch the screen.', ok: 'Every beat on the screen has a pulse.', call: 'New rhythm, new chest pain, new murmur with low BP.', links: [{ label: 'Heart sounds', href: HEART }, { label: 'EKG', href: EKG }] },
      { label: 'Belly', look: 'Look, listen, then feel. Last stool, feeding tube.', ok: 'Soft, not tender.', call: 'Hard belly, sudden strong pain, blood from above or below.', links: [{ label: 'Belly exam', href: ABD }] },
      { label: 'Urine', focus: true, look: 'mL per hour, color, tube below the bladder, no kinks.', ok: 'At least 0.5 mL per kg each hour. 70 kg = 35 mL.', call: '<b>Suddenly none:</b> check for a kink, scan the bladder, call. Below the goal for 2 hours. New red urine with clots.', links: [] },
      { label: 'Arms and legs', focus: true, look: 'Warm? Color? Pulses, swelling, strength, both sides.', ok: 'Both sides match.', call: '<b>Cold limb without a pulse.</b> New weak side. One leg suddenly bigger.', links: [{ label: 'Pulses', href: '#pulses' }, { label: 'Edema', href: '#edema' }] },
      { label: 'Skin and back', look: 'Turn. Heels, tailbone, back of the head, under devices.', ok: 'Whole skin. Red spots fade when pressed.', call: 'Fast-spreading red or purple skin with bad pain. New large bruise on the flank.', links: [{ label: 'Skin check', href: SKIN }] },
      { label: 'Lines, tubes, drips', focus: true, look: 'Trace each one from the bag to the body. Label, rate, site, date.', ok: 'Right drug, right line, dry site.', call: '<b>Pressor site pale, cold or swollen.</b> A line is open or pulled out.', links: [{ label: 'Arterial line', href: LINES }, { label: 'Drips', href: DRIPS }] },
      { label: 'Safety and bed', look: 'Bed low and locked. Call light. Suction, oxygen, bag mask. Alarm limits.', ok: 'All within reach and working.', call: 'No working suction or bag mask with a breathing tube: fix it before you leave.', links: [] }
    ]
  };

  /* ---------- 3) pulses ---------- */
  D.htpulse = {
    items: [
      { id: 'carotid', label: 'Neck', where: 'Middle of the neck, in the groove beside the windpipe. Light touch.', tip: '<b>Never both sides together:</b> you can cut blood flow to the brain and slow the heart. Used in a code.' },
      { id: 'brachial', label: 'Elbow', where: 'Inner side of the elbow crease, arm straight.', tip: 'Good check above a problem at the wrist. Compare both arms.' },
      { id: 'radial', label: 'Wrist', where: 'Thumb side of the wrist, in the soft groove.', tip: 'Arterial line here? Check that hand for color, warmth and feeling.' },
      { id: 'femoral', label: 'Groin', where: 'Just below the fold, halfway between hip bone and pubic bone. Press deep.', tip: 'After a groin puncture: look for bleeding and check the foot too.' },
      { id: 'popliteal', label: 'Knee', where: 'Bend the knee a little. Both hands around it, fingertips deep behind it.', tip: 'Hard to find in many people. If the foot pulse is good, that is usually fine.' },
      { id: 'pt', label: 'Ankle', where: 'Behind and just below the bump on the inner ankle.', tip: 'Check it with the top-of-foot pulse. One of the two may be hard to feel.' },
      { id: 'dp', label: 'Top of foot', where: 'Beside the tendon of the big toe. Very light: hard pressure hides it.', tip: 'Up to 1 in 10 people never had this one. Know the starting point.' }
    ],
    scale: [
      { g: '0', name: 'No pulse felt', text: '<b>Do not just chart it.</b> Try again, then Doppler. New and cold? Call now.' },
      { g: '1+', name: 'Weak', text: 'Thin, easy to lose. Compare sides. Think low BP or a narrow artery.' },
      { g: '2+', name: 'Normal', text: 'Easy to feel.' },
      { g: '3+', name: 'Strong', text: 'Fuller than usual.' },
      { g: '4+', name: 'Bounding', text: 'Jumps at your fingers. Fever, early septic shock, too much fluid.' }
    ],
    note: '<b>Scales differ.</b> Some books call 3+ normal. Some hospitals use 0 to 3, with 2 as normal. Use your unit’s scale and <b>write the word too</b>: “2+, normal.”'
  };
  D.pulsetips = {
    items: [
      { icon: 'htsides', label: 'Both sides', sev: 'info', text: 'Feel left and right <b>together</b>, so you notice a difference. The only exception is the neck.' },
      { icon: 'htdop', label: 'Doppler', sev: 'info', text: 'Can’t feel it? Gel, probe tilted about 45° toward the head, move slowly. Heard it? <b>Mark the spot with an X</b>, so the next nurse listens in the same place. Chart “by Doppler,” not “2+.”' },
      { icon: 'clock', label: 'Cap refill', sev: 'mild', text: 'Press a fingertip firmly for <b>10 seconds</b>, let go, count. <b>More than 3 seconds is slow.</b> Cold hands, dim light and age can slow it too. Warm the room, use the same finger, follow the trend.' },
      { icon: 'legs', label: 'Your baseline', sev: 'normal', text: 'After a groin procedure or leg surgery: check pulses <b>with the nurse who hands over</b>. Then nobody has to guess what is new.' }
    ]
  };
  D.ht6p = {
    title: 'The 6 P’s: a leg without blood',
    items: [
      { p: 'Pain', text: 'strong, sudden' }, { p: 'Pale', text: 'white, blue or gray' }, { p: 'Pulse gone', text: 'or no Doppler sound' },
      { p: 'Pins', text: 'tingling, numb' }, { p: 'Paralysis', text: 'can’t move toes' }, { p: 'Polar cold', text: 'colder than the other' }
    ],
    do: '<b>Cold leg, no pulse = call now.</b> Don’t wait for all six. Keep the leg level or slightly down. No heat, no raising it. NPO, and expect heparin per order. Hours count.',
    links: [{ label: 'Artery or vein?', href: VASC }, { label: 'After a procedure', href: '../cardiovascular/vascular-interventions.html' }]
  };

  /* ---------- 4) edema ---------- */
  D.htedema = {
    stops: [
      { g: '1+', pit: '2 mm', mm: 2, back: 'at once', text: '<b>Barely there.</b> Easy to miss.' },
      { g: '2+', pit: '3 to 4 mm', mm: 4, back: 'within 15 s', text: '<b>A small dent.</b> Socks and tubing leave marks.' },
      { g: '3+', pit: '5 to 6 mm', mm: 6, back: '15 to 60 s', text: '<b>A deep dent.</b> The leg looks swollen.' },
      { g: '4+', pit: '8 mm', mm: 8, back: 'over 30 s, up to 3 min', text: '<b>A very deep dent that stays.</b> The limb is out of shape. Skin may leak or break.' }
    ],
    note: '<b>Sources differ</b> on mm and seconds. So also chart <b>how high it goes</b> (“to mid-shin”) and follow the daily weight. “Let go” runs faster than real life.'
  };
  D.htpics = {
    items: [
      { pic: 'both', label: 'Both legs', sev: 'mild', text: 'Heart, kidney or liver trouble, lots of IV fluid, low albumin, some BP drugs.', do: 'Check lungs, weight, urine. <b>Swelling + short of breath: call.</b>' },
      { pic: 'one', label: 'One leg', sev: 'severe', text: '<b>Think clot (DVT).</b> New, warm, sore. A calf 3 cm bigger than the other side is a warning.', do: '<b>Call the provider now:</b> the leg needs an ultrasound soon. No massage, hold the leg pump until you ask. <b>Short of breath or chest pain: rapid response</b>, it may be a <a href="' + PE + '">lung clot</a>.' },
      { pic: 'sacrum', label: 'In bed: the back', sev: 'moderate', text: 'Water sinks. In bed it goes to the <b>tailbone, hips and back of the thighs</b>. The ankles can look fine.', do: 'Press beside the tailbone when you turn the patient, never on a sore spot. Swollen skin breaks fast: <a href="' + SKIN + '">skin check</a>.' },
      { pic: 'face', label: 'Face, tongue', sev: 'critical', text: '<b>Lips, tongue or throat = airway danger.</b> Allergy, or an ACE inhibitor (names end in -pril), even after years. Puffy eyelids alone may be fluid.', do: '<b>Call now.</b> Sit up, oxygen, airway help. Hoarse voice, drooling or noisy breathing can’t wait.' },
      { pic: 'firm', label: 'No dent', sev: 'info', text: 'Swollen but firm: blocked lymph flow or a very low thyroid. <b>Tight and very painful after an injury or a vessel repair:</b> pressure in the muscle.', do: 'Chart “non-pitting.” <b>Tight + pain when toes are moved: call now.</b> Around an IV? Stop the pump.' }
    ]
  };

  /* ---------- 5) blood flow ---------- */
  D.htflow = {
    head: ['Good flow', 'Poor flow'],
    rows: [
      ['Skin', 'Warm, dry', '<b>Cool, clammy</b>'],
      ['Cap refill', '3 s or less', '<b>Over 3 s</b>'],
      ['Knees', 'Even color', '<b>Purple lace</b>'],
      ['Pulses', 'Easy to feel', '<b>Weak, thin</b>'],
      ['Urine', '0.5 mL/kg/h or more', '<b>Less</b>'],
      ['Mind', 'Clear', '<b>Restless, foggy, sleepy</b>']
    ],
    foot: '<b>Several signs together count.</b> The exam alone can’t measure the heart’s output: add lactate and the BP trend.',
    mottle: {
      title: 'Mottled knees: how far up?',
      stops: [
        'No mottling.',
        'A coin-size patch on the knee.',
        'Up to the top of the kneecap.',
        'Up to the middle of the thigh.',
        'Up to the groin fold.',
        '<b>Past the groin.</b> Very poor flow.'
      ],
      note: '<b>New or moving up = call.</b> Tested mostly in septic shock. Hard to see on dark skin: feel for cool skin and count cap refill.'
    }
  };
  D.htmatch = {
    labels: { warm: 'Warm shock', cold: 'Cold shock' },
    cases: [
      { clue: 'Pneumonia, fever. <b>Pink, warm skin.</b> Bounding pulse. Cap refill 1 second. A little confused.', vit: 'HR 118 · BP 88/40 · RR 28', a: 'warm', name: 'Early septic shock', why: 'The vessels are wide open. <b>Warm skin does not mean safe.</b> Look at the low bottom number.', no: 'Pink, warm, quick refill. The vessels are open, not squeezed.' },
      { clue: 'Large heart attack yesterday. <b>Cool, sweaty.</b> Crackles in both lungs. Cap refill 5 seconds.', vit: 'HR 114 · BP 86/68 · RR 30', a: 'cold', name: 'Cardiogenic shock', why: 'Weak pump, so the body squeezes the vessels. <b>Wet lungs</b> are the clue. BP numbers sit close together.', no: 'Cool, sweaty, slow refill: the vessels are squeezed.' },
      { clue: 'Four black stools. <b>Pale, cool, clammy.</b> Thin pulse. Flat neck veins.', vit: 'HR 128 · BP 84/62 · RR 26', a: 'cold', name: 'Hypovolemic shock: bleeding', why: 'The tank is empty. Clear lungs, flat neck veins. Blood and stopping the bleed come first.', no: 'Pale and clammy with a thin pulse is cold.' },
      { clue: 'Broken neck (C5). <b>Warm, dry legs.</b> Can’t move them. The heart does not speed up.', vit: 'HR 48 · BP 82/44 · RR 18', a: 'warm', name: 'Neurogenic shock', why: '<b>Low BP + slow heart + warm, dry skin.</b> The nerve signal that tightens the vessels is gone. Rule out bleeding too.', no: 'The legs are warm and dry. Think open vessels.' },
      { clue: 'Septic for two days. Now <b>cold hands, purple knees</b>. Cap refill 6 seconds. Hard to wake.', vit: 'HR 132 · BP 78/56 · RR 32', a: 'cold', name: 'Late septic shock', why: '<b>Septic shock can turn cold</b>, or start cold. The heart is failing too. A bad sign: call now.', no: 'The cause is sepsis, but read the skin: cold and purple.' }
    ],
    end: '<b>Warm:</b> early sepsis, allergy, spinal cord. <b>Cold:</b> bleeding, weak heart, blocked heart, late sepsis. Patients do not always follow the book. More: <a href="' + SHOCK + '">Shock, the big picture</a>.'
  };

  /* ---------- 6) change ---------- */
  D.htchange = {
    times: ['07:00', '11:00'],
    labels: { now: 'Call now', soon: 'Recheck soon', watch: 'Chart it' },
    legend: '<b>Recheck soon</b> = within the hour. Your unit’s call rules come first.',
    cases: [
      { who: 'Mr. D, 66: left leg bypass yesterday', key: 1,
        rows: [
          { k: 'Pain', a: '3 of 10', b: '5 of 10', hint: 'It counts, but something explains it. Look at the leg.' },
          { k: 'Left foot', a: 'Warm, pulse by Doppler', b: 'Cool, no Doppler sound', art: ['foot', 'pink', 'pale'] },
          { k: 'BP', a: '132/74', b: '138/78', hint: 'Pain can do this. Not the main change.' },
          { k: 'Heart rate', a: '84', b: '94', art: ['heart', 2, 2], hint: 'A small rise. Why? Look at the leg.' },
          { k: 'Urine', a: '45 mL/h', b: '40 mL/h', art: ['bag', 17, 15], hint: 'Almost the same.' }
        ],
        found: 'The foot lost its signal and turned cool.', a: 'now', name: 'The graft may be blocked',
        why: 'Surgeon to the bedside now. Leg level, no heat. <b>Say:</b> “Doppler signal at 07:00, none at 11:00. The foot is cool.”',
        no: { soon: 'Try the Doppler once more while someone calls. But don’t wait an hour: the muscle is dying.', watch: 'A new lost pulse is never “just chart it.”' } },
      { who: 'Ms. K, 58: pneumonia', key: 1,
        rows: [
          { k: 'SpO₂', a: '94%', b: '94%', hint: 'Same number. But how hard does she work for it, and on how much oxygen?' },
          { k: 'Breathing', a: '20 a minute, 2\u00a0L oxygen', b: '32 a minute, 6\u00a0L oxygen', art: ['lung', 2, 5] },
          { k: 'Heart rate', a: '96', b: '102', art: ['heart', 2, 2], hint: 'A little faster. What is she working so hard for?' },
          { k: 'Temp', a: '100.6 °F', b: '100.9 °F', hint: 'Fever as before.' },
          { k: 'Mind', a: 'Clear', b: 'Clear', hint: 'Good, but do not wait for confusion.' }
        ],
        found: 'Same SpO₂, but she needs three times the oxygen and breathes much faster.', a: 'now', name: 'She is getting tired',
        why: 'The steady 94% hides it. Sit her up, stay, call. <b>Say:</b> “From 2 to 6 liters in 4 hours, RR 32. I’m worried about her breathing.”',
        no: { soon: 'In an hour she may need a tube in a hurry.', watch: 'More oxygen for the same number is bad news.' } },
      { who: 'Mr. R, 49: 70 kg, bowel surgery two days ago', key: 3,
        rows: [
          { k: 'Heart rate', a: '82', b: '84', art: ['heart', 2, 2], hint: 'Steady.' },
          { k: 'BP', a: '124/72', b: '122/70', hint: 'Steady.' },
          { k: 'Skin', a: 'Warm, refill 2\u00a0s', b: 'Warm, refill 2\u00a0s', art: ['foot', 'pink', 'pink'], hint: 'Good flow, no change.' },
          { k: 'Urine, last hour', a: '55 mL', b: '30 mL', art: ['bag', 24, 13] },
          { k: 'Belly', a: 'Soft', b: 'Soft', hint: 'No change.' }
        ],
        found: 'His line is 35 mL an hour (0.5 mL × 70 kg). This is the first hour below it.', a: 'soon', name: 'One low hour, all else calm',
        why: 'Untwist the tube, bag below the bladder, bladder scan per protocol. <b>Look again within the hour.</b> Still low, or HR up? Call.',
        no: { now: 'Fair to worry. But one low hour with warm skin and steady BP: check the tube first.', watch: 'Below his line needs a second look, not just a note.' } },
      { who: 'Mrs. T, 71: heart failure, IV furosemide at 08:00', key: 2,
        rows: [
          { k: 'Oxygen', a: '95% on 3 L', b: '96% on 2 L', hint: 'A bit better. What made it better?' },
          { k: 'BP', a: '134/76', b: '126/72', hint: 'A little lower, still fine for her.' },
          { k: 'Urine', a: '40 mL/h', b: '250 mL/h', art: ['bag', 9, 30] },
          { k: 'Legs', a: '3+ to the knee', b: '3+ to the knee', art: ['foot', 'pink', 'pink'], hint: 'Legs take days, not hours.' },
          { k: 'Heart rate', a: '92', b: '86', art: ['heart', 2, 2], hint: 'Slightly better.' }
        ],
        found: 'Six times more urine: the drug works.', a: 'watch', name: 'Expected: chart the response',
        why: 'Write the time, the amount and how she breathes. <b>Keep an eye on potassium, BP and dizziness</b>, labs per order.',
        no: { now: 'This is what the drug should do, and she is better.', soon: 'Nothing to fix. Keep your usual checks after a diuretic.' } }
    ],
    end: '<b>One number means little. The change means a lot.</b> Always ask: what was it before?'
  };

  /* ---------- 7) charting ---------- */
  D.htchart = {
    items: [
      { bad: 'Seems confused.', good: 'Knows name and place. <b>Says it is 1998.</b> At 07:00 knew the date. Dr. Lee told at 11:05.' },
      { bad: 'Pulses OK.', good: 'Radial 2+ both sides. Right foot 2+. <b>Left foot by Doppler only</b>, site marked. Both feet warm.' },
      { bad: 'Legs very swollen.', good: 'Pitting edema <b>3+ both shins, up to the knee</b>. Tailbone 1+. Weight 184 lb, up 4 lb since yesterday.' },
      { bad: 'Rude and difficult.', good: 'Pulled off the mask 3 times. Said: <b>“I can’t breathe in this.”</b> RR 28, SpO₂ 91%.' }
    ],
    foot: 'Quote the patient. Give a number, a place and a time. Chart who you called, when, and what they said. Never chart what you did not check.'
  };

  /* ---------- 8) red flags ---------- */
  D.redflags = {
    labels: { signs: 'You see', do: 'You do and say' },
    items: [
      { icon: 'legs', label: 'Cold limb, no pulse', when: 'New', sev: 'critical', signs: ['White or blue, painful, numb', 'No Doppler sound'], do: ['Leg level, no heat, NPO', '<b>Say:</b> “New cold left leg, no Doppler signal since 11:00. <b>I need vascular surgery now.</b>”'] },
      { icon: 'face', label: 'Swollen tongue or lips', when: 'Allergy or a -pril drug', sev: 'critical', signs: ['Hoarse, drooling, noisy breathing', 'Hives or low BP = allergy'], do: ['Rapid response, stop the suspected drug. Epinephrine per protocol for a severe allergic reaction', '<b>Say:</b> “Her tongue is swelling. <b>I need airway help now.</b>”'] },
      { icon: 'thermo', label: 'Cool, clammy, foggy', when: 'Even with a normal BP', sev: 'critical', signs: ['Slow cap refill, purple knees', 'Urine falling'], do: ['Check lactate per protocol', '<b>Say:</b> “MAP is 73, but he is cold, foggy and makes 20 mL an hour. <b>I think it is shock.</b>”'] },
      { icon: 'lungs', label: 'One leg big, short of breath', when: 'Clot that moved?', sev: 'critical', signs: ['New oxygen need, fast heart', 'Chest pain, fainting'], do: ['Sit up, oxygen, stay. No leg massage', '<b>Say:</b> “Left calf swollen, SpO₂ 86%. <b>I am worried about a PE.</b>”'] }
    ]
  };

  /* ---------- 9) case ---------- */
  D.case = {
    title: 'Mrs. W, 68: pneumonia, day 2',
    intro: 'She weighs 70 kg. Night shift says: “She’s stable.”',
    start: { hr: 100, sbp: 112, dbp: 62, spo2: 95, rr: 22 },
    steps: [
      { label: 'Door', ask: 'What do you do next?',
        cue: '<b>07:30.</b> From the door she looks tired, but she breathes quietly and answers you. Oxygen is on. No alarms.',
        options: [
          { text: 'Start the full pass now, beginning with her brain', ok: true, why: 'No emergency from the door. Now find out what “stable” means, with your own hands.' },
          { text: 'Copy the night findings and see your other patient', why: 'Then nobody knows what is new. You need your own starting point.' },
          { text: 'Let her sleep, and examine her at 10:00', why: 'Sleep matters, but the first check of an ICU patient can’t wait hours.' }
        ] },
      { label: 'Find', vitals: { hr: 112, sbp: 104, dbp: 58, spo2: 94, rr: 24 }, ask: 'What do these findings mean?',
        cue: '<b>07:40.</b> She knows her name, <b>not the day</b> (new). Hands cool. <b>Cap refill 5 seconds. Purple lace on both knees.</b> Urine 20 mL an hour for 2 hours.',
        options: [
          { text: 'Her MAP is above 65, so her blood flow is good enough', why: 'Pressure is not flow. Skin, brain and kidneys all say no.' },
          { text: 'She is cold and old, so warm her and look again at noon', why: 'A cold room can slow cap refill. It does not cut urine and cloud her mind.' },
          { text: 'Poor blood flow in three places: this may be shock', ok: true, why: 'Skin, brain, kidneys. Her urine line is 35 mL an hour. The BP can hold on for a while.' }
        ] },
      { label: 'Call', vitals: { hr: 116, sbp: 96, dbp: 52, spo2: 94, rr: 26 }, ask: 'Which call works best?',
        cue: '<b>07:45.</b> You pick up the phone.',
        options: [
          { text: '“Mrs. W doesn’t look right this morning. Could you come by when you have time?”', why: 'No facts and no hurry. It will wait.' },
          { text: '“New confusion, cap refill 5 s, purple knees, urine 20 mL/h. Septic shock? Please come now.”', ok: true, why: 'Facts, your worry, your request. Ten seconds.' },
          { text: '“Her BP is 96/52, a bit lower than it was at night. Do you want me to keep on watching it?”', why: 'BP is the smallest part. Say what skin, brain and kidneys show.' }
        ] },
      { label: 'Drip', vitals: { hr: 118, sbp: 90, dbp: 48, spo2: 95, rr: 24 }, ask: 'What do you do first?',
        cue: '<b>08:50.</b> Cultures, antibiotics and fluid are in. Norepinephrine runs through a forearm IV per order. You trace the line: <b>the skin there is pale, cold and swollen.</b>',
        options: [
          { text: 'Turn the rate up, because her MAP has dropped to 62', why: 'You would push more drug into the skin. It is not reaching her blood.' },
          { text: 'Flush the IV well and put a warm blanket on the arm', why: 'A flush pushes the drug deeper into the tissue.' },
          { text: 'Stop it there, leave the catheter in, and call for a new line', ok: true, why: 'Draw back what you can, no flush, antidote per protocol. She needs the drug, so move it to another line fast. More: <a href="' + DRIPS + '">Drips</a>.' }
        ] },
      { label: 'Better?', vitals: { hr: 94, sbp: 116, dbp: 64, spo2: 96, rr: 20 }, ask: 'What shows best that her blood flow is back?',
        cue: '<b>12:00.</b> The drip runs through a central line. You repeat the pass.',
        options: [
          { text: 'Cap refill 2 seconds, 45 mL urine, and she knows the day', ok: true, why: 'Skin, kidneys and brain are all back. Chart it and keep checking.' },
          { text: 'MAP is 81, so the rest of the exam is no longer needed', why: 'At 07:40 the MAP was fine too. The drug lifts the number.' },
          { text: 'Her hands feel warm after an hour under a warm blanket', why: 'A blanket warms skin. It doesn’t prove flow to the organs.' }
        ] }
    ],
    summary: '<b>“Stable” was an opinion. Ten minutes with your hands found shock while the MAP was 73.</b> Then tracing one line found the second danger.'
  };

  /* ---------- 10) exam + quiz ---------- */
  var TP = {
    vd: 'Vascular disorders (e.g., arterial/venous stenosis)', shock: 'Shock states (e.g., distributive, obstructive)', sepsis: 'Sepsis', hf: 'Heart failure', pe: 'Acute pulmonary embolus', skin: 'Skin failure (e.g., perfusion injuries)',
    assess: 'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs',
    resp: 'Evaluate patient’s response to interventions', alarm: 'Manage device alarms based on change in patient condition',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    co: 'Recognize early signs of decreased cardiac output'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'heart', items: [{ text: TP.vd, href: VASC }, { text: TP.shock, href: SHOCK }, { text: TP.hf, href: '../cardiovascular/heart-failure.html' }, { text: TP.pe, href: PE }, TP.sepsis, TP.skin] },
      { label: 'Nursing actions', icon: 'check', items: [TP.assess, TP.emerg, TP.co] }
    ],
    source: 'This is a supporting skill, not a numbered test-plan item: it shows up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Door', plan: [TP.assess, TP.emerg],
      q: 'At the start of the shift, the nurse sees a patient who is gray, sweaty and too breathless to speak. What is the BEST next step?',
      options: ['Complete the head-to-toe, then notify the provider', 'Read the last notes to see if this is new', 'Stay, call for help and support breathing', 'Recheck the SpO₂ probe and the alarm limits'], answer: 2,
      why: 'This is an emergency seen from the door. Airway, breathing and help come first. The full exam waits.' },
    { tag: 'Pulses', plan: [TP.vd, TP.emerg],
      q: 'The nurse can’t feel a pulse on top of the left foot. The foot is warm and pink. What should the nurse do next?',
      options: ['Use a Doppler and check the ankle pulse', 'Chart the pulse as absent and go on', 'Raise the leg on two pillows and wait', 'Ask for an urgent vascular consult'], answer: 0,
      why: 'A warm, pink foot has blood flow, and some people never had this pulse. Doppler and the ankle pulse give the answer. Cold with no signal would be an emergency.' },
    { tag: 'Neck', plan: [TP.assess],
      q: 'A new nurse is about to feel the carotid pulses. Which action needs correction?',
      options: ['Using two fingertips with light pressure', 'Pressing on both sides to compare them', 'Feeling in the middle part of the neck', 'Listening for a whoosh before touching'], answer: 1,
      why: 'Never press both carotids together: it can cut blood flow to the brain and slow the heart. Feel one side, then the other.' },
    { tag: 'Cold leg', plan: [TP.vd, TP.emerg],
      q: 'A patient with atrial fibrillation has sudden pain in the right leg. It is white and cold, with no Doppler signal. Which actions are right? Select all that apply.', type: 'sata',
      options: ['Call the provider or rapid response now', 'Warm the leg with a heating pad', 'Keep the leg level or slightly down', 'Keep the patient NPO', 'Massage the calf to bring back flow'], answer: [0, 2, 3],
      why: 'A blocked artery needs help within hours, often in the OR or lab. Heat burns skin without blood flow. Raising or rubbing the leg does harm.' },
    { tag: 'Edema', plan: [TP.hf],
      q: 'A patient with heart failure has been in bed for 5 days. The ankles show no edema, but weight is up 6 lb. Where should the nurse check next?',
      options: ['The backs of both hands', 'The skin around the eyes', 'The front of both shins', 'The skin over the tailbone'], answer: 3,
      why: 'Fluid sinks to the lowest place. In bed that is the tailbone, hips and back of the thighs.' },
    { tag: 'Flow', plan: [TP.shock, TP.co],
      q: 'A 60-kg patient has BP 108/66, cool hands, cap refill 5 seconds, new restlessness and 15 mL of urine an hour. What do these findings MOST likely mean?',
      options: ['Anxiety, because the BP is still normal', 'Poor blood flow, even with this BP', 'A cold room, which slows cap refill', 'Low fluid intake that can wait'], answer: 1,
      why: 'MAP is 80, but skin, brain and kidneys lack flow. The urine line for 60 kg is 30 mL an hour. BP often falls late.' },
    { tag: 'Warm or cold', plan: [TP.shock, TP.sepsis],
      q: 'Which finding fits EARLY septic shock better than bleeding?',
      options: ['Warm, pink skin and a bounding pulse', 'Cool, pale skin and a thin pulse', 'Flat neck veins and a fast heart', 'Falling urine and new confusion'], answer: 0,
      why: 'In early septic shock the vessels are wide open: warm and bounding. Cool and pale fits bleeding. A fast heart, low urine and confusion occur in both.' },
    { tag: 'Change', plan: [TP.assess, TP.emerg],
      q: 'Four hours ago these patients were unchanged. Whose change needs a call FIRST?',
      options: ['Urine from 50 to 160 mL/h after furosemide', 'Pain from 6 to 3 after an opioid dose', 'Oxygen from 2 to 6 L to keep SpO₂ at 94%', 'Temp from 99.1 to 99.7 °F, feels fine'], answer: 2,
      why: 'The SpO₂ is the same only because the oxygen tripled. That patient is getting worse. The first two are wanted effects.' },
    { tag: 'Charting', plan: [TP.assess, TP.resp],
      q: 'Which note is the BEST charting?',
      options: ['Legs swollen, looks worse than before', 'Pitting edema 2+ to mid-shin, both legs', 'Edema probably from too much IV fluid', 'Swelling about average for this patient'], answer: 1,
      why: 'It gives type, grade, height and side, so the next nurse can compare. The others are opinions or guesses.' }
  ];

  D.refs = {
    list: [
      'Ait-Oufella H, Lemoinne S, Boelle PY, et al. Mottling score predicts survival in septic shock. Intensive Care Med. 2011;37(5):801-807. doi:10.1007/s00134-011-2163-y',
      'Dumas G, Lavillegrand JR, Joffre J, et al. Mottling score is a strong predictor of 14-day mortality in septic patients whatever vasopressor doses and other tissue perfusion parameters. Crit Care. 2019;23:211. doi:10.1186/s13054-019-2496-4',
      'Hiemstra B, Koster G, Wiersema R, et al. The diagnostic accuracy of clinical examination for estimating cardiac index in critically ill patients: the Simple Intensive Care Studies-I. Intensive Care Med. 2019;45:190-200. doi:10.1007/s00134-019-05527-y',
      'Falotico JM, Shinozaki K, Saeki K, Becker LB. Advances in the approaches using peripheral perfusion for monitoring hemodynamic status. Front Med. 2020. doi:10.3389/fmed.2020.614326',
      'The Bottom Line. ANDROMEDA-SHOCK (trial summary). https://www.thebottomline.org.uk/summaries/ANDROMEDA-SHOCK/',
      'StatPearls. Peripheral pulse. https://www.statpearls.com/point-of-care/27016',
      'StatPearls. Acute arterial occlusion (acute limb ischemia). NCBI Bookshelf NBK441851.',
      'StatPearls. Peripheral edema. NCBI Bookshelf NBK554452.',
      'NursingCenter. Assessing peripheral pulses. May 2022. https://www.nursingcenter.com/ncblog/may-2022/assessing-peripheral-pulses',
      'JoVE Science Education. Peripheral vascular exam using a continuous wave Doppler. https://www.jove.com/v/10123',
      'Cleveland Clinic. Pitting edema. https://my.clevelandclinic.org/health/diseases/pitting-edema',
      'Physiopedia. Oedema assessment. https://www.physio-pedia.com/Oedema_Assessment',
      'Merck Manual, Professional Version. Wells score: probability of deep venous thrombosis based on clinical factors.',
      'National Institute for Health and Care Excellence. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing. NICE guideline NG158. https://www.nice.org.uk/guidance/ng158',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts and search extracts only, not full texts; the Core Curriculum was not reopened. Sources differ on a normal pulse (2+ or 3+), edema (3+ fills back in up to 30 or 60 seconds; 4+ in over 30 seconds or 2 to 3 minutes) and slow cap refill (over 2, or over 3 seconds). We found no national rule for how often to repeat the exam. The door look, the stops, the quick recheck and the three game choices are our own teaching tools.',
    disclaimer: 'For education only. Patients are fictional and the pictures are drawings. Always follow provider orders, your unit’s call criteria and policies, and your scope of practice.'
  };

  window.SHOCK_DATA = D;
})();
