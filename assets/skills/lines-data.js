/*
 * Arterial line and CVP — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, tiles, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags, case)
 * + LinesUI (assets/skills/lines.js: apsetup, aplevel, apwave, apswing, apcvp, apcheck). Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search summary or secondary copy only.
 *  - 1 cm of water = 0.7356 mmHg, so 10 cm = 7.4 mmHg: physics, computed in lines.js (K); published range 7.3-7.7 per 10 cm [S].
 *  - Phlebostatic axis = 4th intercostal space, mid front-to-back chest; head of bed 0-60 degrees supine is comparable if leveled:
 *    AACN practice alert PA/CVP monitoring 2016, reviewed 2026 [S]. Below = false high, above = false low [S].
 *  - CVP and PAOP do not identify who responds to a fluid bolus: same alert, public overview section [F]; De Backer & Vincent 2018 [S]
 *    (extreme values can still help). Leg raise: cardiac output up about 10% or more = responder: Monnet 2016 [S].
 *    Dynamic over static measures: Surviving Sepsis Campaign 2026 [S].
 *  - Pressure bag 300 mmHg, about 3 mL/h (1-3 by device): Duke hospital policy and device sources [S].
 *  - Fast flush: 1-2 bounces good, 0 overdamped, 3 or more underdamped; causes; MAP least affected: University of Maryland teaching
 *    pearl, Saugel 2020 and other reviews [S]. Sources differ by about one bounce.
 *  - Transducer, tubing, flush device and flush bag together every 96 h: CDC 2011 [S], INS 2024 [S]. Do not replace the arterial
 *    catheter routinely: CDC 2011 [S].
 *  - Transparent dressing 7 days, gauze 2 days, sooner if soiled / loose / damp; chlorhexidine dressing and daily chlorhexidine bath;
 *    ordinary IV sets up to every 7 days: SHEA/IDSA/APIC 2022 [S]. CDC 2011: ordinary sets not more often than every 96 h, at least every 7 days [S].
 *  - Hub scrub at least 5 s (CDC training) to 15 s (hospital bundles) [S].
 *  - Saline flush only, glucose in the flush gives a false high glucose; clear 3 x dead space: Association of Anaesthetists 2014 [S].
 *    With glucose in the flush, clearing several dead volumes does not reliably fix the sample: MHRA May 2023 [S]. The error is only upward, so a
 *    low glucose is never explained by it: reasoning from the same sources.
 *  - Small-volume tubes: STRATUS, JAMA 2023 [S]: main analysis not significant, secondary about 10 fewer red-cell units per 100 patients.
 *  - PPV: about 13% cut-off, gray zone 9-13%; needs VT 8 mL/kg or more, regular rhythm, no own breaths, closed chest: Myatra 2017 and
 *    other reviews [S]. PPV = (max - min) / mean. Pulsus paradoxus over 10 mmHg: same value as cardiac-tamponade-data.js.
 *  - Normal CVP 2-6 mmHg (site-wide value), 2-8 in other references [S]. Read at end-expiration; mean of the a wave (nursing texts) or
 *    base of the c wave (Lloyd-Donald 2025) [S]. a = PR interval, v = after the T wave [S].
 *  - Radial artery cannulation: temporary blockage about 20%, serious ischemia about 0.09%: Scheer 2002 [S].
 *  - Removal of arterial line: radial about 5 min, femoral at least 10 min, leg still up to 2 h: Wang 2024 [S]; another review uses 10 min for both [S].
 *  - Central line removal: supine or head down, site at or below heart level, breath hold, air-occlusive dressing at least 24 h, flat 30 min:
 *    INS guidance (2021 text and later summaries) and McCarthy 2016 [S]. Suspected air embolism: close the hole, left side + head down,
 *    100% oxygen: nursing references [S]. Platelets, INR and blood thinners first: London Health Sciences Centre and other
 *    hospital procedures [S]; cut-offs differ, so none is given.
 *  - Drug injected into an arterial line: leave the catheter in, call: Sen 2005 (Mayo Clin Proc 80(6):783-795) [S]. That is why the cold-hand card (remove) makes an exception.
 *  - Hand checks every 1-4 h: hospital standards differ [S].
 * Test-plan wording in D.exam is quoted verbatim from assets/site/curriculum.js. Fictional patients. Teaching values only.
 */
(function () {
  'use strict';
  var D = {}, L = window.LinesUI || {};
  function fig(n, a) { return L[n] ? L[n](a) : ''; }

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Arterial line and CVP' }],
    end: 'Done with the lines?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next step: PA catheter numbers', href: '../shock/cardiogenic.html#hemo', icon: 'pulse' },
      { label: 'Related: Cardiac tamponade (measure the pulsus)', href: '../cardiovascular/cardiac-tamponade.html#diagnosis', icon: 'heart' }
    ]
  };

  D.page = {
    title: 'Arterial Line and CVP',
    lead: 'Set it up, level it, read it. Then decide: is it the patient or the transducer?',
    eyebrow: 'Nursing skills · Hemodynamic monitoring',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#173f73', '#d32f2f'],
    chips: [{ label: 'CVP', nl: '2–6 mmHg' }, 'Bag at 300 mmHg', '10 cm off = 7.4 mmHg', 'Level first, then read'],
    sections: [
      { id: 'setup', nav: 'Setup', title: 'The setup', sub: 'Tap a number or a name, from bag to wrist.', components: ['apsetup'] },
      { id: 'level', nav: 'Level + zero', title: 'Leveling lab', sub: 'Drag the transducer. Watch the BP lie.', components: ['aplevel', 'apcheck@zero'] },
      { id: 'wave', nav: 'Waveform', title: 'Can you trust the wave?', sub: 'Pick a line, press Fast flush.', components: ['apwave', 'spot@waveGame'] },
      { id: 'swing', nav: 'Breathing swing', title: 'The breathing swing', components: ['apswing'] },
      { id: 'cvp', nav: 'CVP', title: 'CVP: easy to misread', components: ['apcvp', 'tiles@cvpTiles'] },
      { id: 'care', nav: 'Daily care', title: 'Keep both lines safe', sub: 'Tap a card.', components: ['points@care'] },
      { id: 'hands', nav: 'Draw + remove', title: 'Draw blood, take it out', components: ['apcheck@hands'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Patient or transducer?', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) setup ---------- */
  D.apsetup = { parts: [
    { label: 'Pressure bag', text: 'Plain <b>0.9% saline</b>, squeezed to <b>300 mmHg</b> so blood cannot back up.', check: 'Gauge at 300 and bag not empty, every shift. <b>Never dextrose</b>: it makes the glucose sample falsely high.' },
    { label: 'Transducer', text: 'Turns pressure into a number. It lives at <b>heart level</b>.', check: 'Level after <b>every</b> move of the patient, the bed or the pole.' },
    { label: 'Zeroing stopcock', text: 'Opens the system to room air. This stopcock is what you line up with the heart.', check: 'Sterile dead-end cap back on. No vented caps left behind.' },
    { label: 'Flush device', text: 'Drips about <b>3 mL an hour</b> to stop clots. Pull or squeeze it for a <b>fast flush</b>.', check: 'Short flushes only. Never push a syringe hard into an artery.' },
    { label: 'Stiff tubing', text: 'Stiff, short pressure tubing. Soft IV tubing swallows the wave.', check: 'No bubbles, no kinks, tight Luer locks, no extra stopcocks.' },
    { label: 'Sampling port', text: 'For blood draws <b>only</b>.', check: 'Label it <b>ARTERIAL</b>. Nothing but saline flush goes in, ever.' },
    { label: 'Site', text: 'Often the radial artery. Clear dressing on, <b>never under a blanket</b>, so you see a leak at once.', check: 'Warm, pink, moving fingers. Clean, dry dressing. Wrist not bent.' }
  ] };

  /* ---------- 2) level + zero ---------- */
  D.aplevel = { truth: { sbp: 88, dbp: 46, cvp: 4 }, target: 65, hob: [0, 30, 45, 60],
    note: '<b>Heart level</b> (phlebostatic axis) = 4th intercostal space, halfway front to back. Mark it on the skin. Supine with the head at 0–60° is fine <b>if you re-level</b>. Every 10 cm off = 7.4 mmHg.' };
  D.zero = { title: 'Zero it, step by step', sets: [{ label: 'Zero', steps: [
    { t: 'Level the stopcock', d: 'to the mark on the chest' },
    { t: 'Turn it off to the patient' },
    { t: 'Open it to air', d: 'keep the opening sterile' },
    { t: 'Press Zero, wait for 0', d: 'the line sits flat on 0' },
    { t: 'Close to air, new sterile cap' },
    { t: 'Open to the patient, fast flush', d: 'good wave back, alarms on' }],
    warn: 'Zero at setup, after a disconnect, or when a number looks wrong. <b>Zeroing does not fix a wrong height.</b>' }] };

  /* ---------- 3) waveform ---------- */
  D.apwave = {
    cuff: { sbp: 118, dbp: 70 },
    parts: [
      { id: 'up', label: 'Upstroke', text: '<b>Upstroke:</b> the heart ejects. Steep is good.' },
      { id: 'peak', label: 'Systolic peak', text: '<b>Systolic peak:</b> the top number. The first one to go wrong when the line is bad.' },
      { id: 'notch', label: 'Dicrotic notch', text: '<b>Dicrotic notch:</b> the aortic valve closes. Notch gone? Suspect the line first.' },
      { id: 'low', label: 'Diastolic', text: '<b>Diastolic:</b> the lowest point, just before the next beat.' }
    ],
    modes: [
      { id: 'ok', label: 'Good', sev: 'normal', sbp: 120, dbp: 70, say: 'Sharp upstroke, clear notch. Matches the cuff.', count: '<b>1–2 bounces, then a clean beat.</b> Trust it.' },
      { id: 'over', label: 'Overdamped', sev: 'moderate', sbp: 104, dbp: 78, say: '<b>Flat and lazy.</b> Systolic reads too low, diastolic too high.', count: '<b>No bounce, slow slide.</b> Something soft or blocked is swallowing the wave.',
        causes: ['Bag under 300 or empty', 'Bent wrist, kink', 'Air bubble, clot', 'Loose connection'],
        fixes: ['Pump the bag to 300', 'Straighten the wrist, tighten, clear air', 'Clot? <b>Draw back gently. Don’t force it in</b>', 'Still flat: call, use the cuff'] },
      { id: 'under', label: 'Underdamped', sev: 'severe', sbp: 142, dbp: 59, say: '<b>Tall and spiky.</b> Systolic reads too high, diastolic too low.', count: '<b>3 or more bounces.</b> The line is ringing like a bell.',
        causes: ['Long tubing', 'Extra stopcocks', 'Catheter whipping in the artery', 'Fast heart rate'],
        fixes: ['Shorten the tubing', 'Remove extra stopcocks', 'Secure the catheter', 'Don’t treat that systolic: use <b>MAP and cuff</b>'] }
    ],
    note: 'All three have a MAP of 87: <b>MAP is the number that suffers least</b>. Bounces drawn slowed down; cut-offs vary by about one bounce between sources.'
  };
  D.waveGame = {
    title: 'Quick check: read the flush', prompt: 'Good, overdamped or underdamped?', cols: 3,
    options: [{ id: 'ok', label: 'Good', sev: 'normal' }, { id: 'over', label: 'Over', sev: 'moderate' }, { id: 'under', label: 'Under', sev: 'severe' }],
    labels: { next: 'Next strip', perfect: 'perfect: you can read a flush.', retry: 'right. Play again to lock it in.' },
    cases: [
      { fig: fig('flushFig', 'over'), clues: ['Line 104/78', 'Cuff 118/70'], answer: 'over', why: 'Slow slide, no bounce, no notch. Start with the bag and the wrist.' },
      { fig: fig('flushFig', 'under'), clues: ['Line 142/59', 'Cuff 118/70'], answer: 'under', why: 'It keeps bouncing. The 142 is false: go by MAP and cuff.' },
      { fig: fig('flushFig', 'ok'), clues: ['Line 120/70', 'Cuff 118/70'], answer: 'ok', why: 'One or two bounces, then a clean notch.' }
    ]
  };

  /* ---------- 4) breathing swing ---------- */
  D.apswing = {
    ppv: { low: 9, high: 13, presets: [{ label: 'Small', max: 47, min: 44 }, { label: 'Medium', max: 50, min: 45 }, { label: 'Big', max: 54, min: 45 }],
      checks: ['No own breaths', 'Regular rhythm', 'Tidal volume ≥ 8 mL/kg', 'Chest closed'],
      texts: { ok: '<b>Under 9%:</b> fluid is unlikely to raise the output.', gray: '<b>9–13%, gray zone:</b> do a leg raise test.', high: '<b>Over 13%:</b> fluid will probably raise the output. Responding is not the same as needing it.', no: '<b>Don’t use the number.</b> One false box makes PPV unreliable. Use a leg raise test.' } },
    pulsus: { exp: 112, insp: 92, text: '<b>Falls 20 on a breath in.</b> Over 10 = pulsus paradoxus. Think <b>tamponade</b>, severe asthma or COPD, big PE. Call now. <a href="../cardiovascular/cardiac-tamponade.html#diagnosis">Measure it with a cuff</a>' },
    note: 'PPV = pulse pressure variation. Many ICU patients get 6 mL/kg breaths, so it often does not apply.'
  };

  /* ---------- 5) CVP ---------- */
  D.apcvp = {
    waves: [
      { id: 'a', label: 'atria squeeze', ecg: 'after the P', text: '<b>a:</b> the atria contract. Look just after the P wave.' },
      { id: 'c', label: 'valve closes', ecg: 'at the QRS', text: '<b>c:</b> the tricuspid valve closes. Small, often hidden.' },
      { id: 'v', label: 'atria fill', ecg: 'after the T', text: '<b>v:</b> the atrium fills against a closed valve. Look just after the T wave.' }
    ],
    read: {
      own: { right: '<b>2: end of the breath out.</b> Breathing in <b>pulls</b> the line down. Read the high part, just before the dip.', wrong: '<b>That is during a breath in.</b> The chest is pulling the number down. Look just before the dip.' },
      vent: { right: '<b>2: end of the breath out.</b> The ventilator <b>pushes</b> the line up. Read the low part, just before the rise.', wrong: '<b>That is during a breath in.</b> The ventilator is pushing the number up. Look just before the rise.' }
    },
    odd: [
      { id: 'bigv', label: 'Giant v', text: '<b>One huge wave with every beat.</b> The right ventricle squirts blood back through a leaky valve.', think: '<b>Tricuspid regurgitation.</b> The displayed mean reads too high.' },
      { id: 'cannon', label: 'Cannon a', text: '<b>Now and then, a sudden tall spike.</b> The atrium squeezes against a closed valve.', think: '<b>Atria and ventricles out of step:</b> complete heart block, VT, ventricular pacing. Check the rhythm and the patient.' },
      { id: 'noa', label: 'No a', text: '<b>No P, so no a wave.</b>', think: '<b>Atrial fibrillation.</b> Read just before the c wave, at the QRS.' }
    ],
    note: 'Memory hook: <b>P</b>atient breathing = <b>P</b>eak, <b>V</b>entilator = <b>V</b>alley. Read the strip, not the averaged number, at mid a wave or the base of c (sources differ).'
  };
  D.cvpTiles = [
    { icon: 'left', sev: 'info', title: 'Low', big: 'under 2', text: 'Tank low or pipes wide: bleeding, dehydration, sepsis. <b>Or the transducer is too high.</b>' },
    { icon: 'right', sev: 'severe', title: 'High', big: 'over 6–8', text: 'Right heart failing, tamponade, big PE, tension pneumothorax, overload, high PEEP. <b>Or the transducer is too low.</b>' },
    { icon: 'block', sev: 'critical', title: 'The trap', big: 'CVP ≠ “needs fluid”', text: 'Two patients with a CVP of 5: one responds to fluid, one doesn’t. Do a <b>leg raise</b>: output up about 10% or more = responds. Watch the trend.' }
  ];

  /* ---------- 6) daily care ---------- */
  D.care = { items: [
    { icon: 'hand', label: 'Check the hand', sev: 'critical', text: 'Color, warmth, cap refill, feeling, movement: every <b>1–4 h</b> per policy. Compare both sides. Temporary blockage is common (about 1 in 5 radial lines). Lasting damage is rare (about 1 in 1,000).' },
    { icon: 'block', label: 'No drugs in the art line', sev: 'critical', text: 'Drugs in an artery can cost fingers. Label the line and port <b>ARTERIAL</b>. Trace every line from bag to body before you inject.' },
    { icon: 'warn', label: 'Alarms on', sev: 'severe', text: 'An open arterial line can bleed out fast. Alarms <b>always on</b>, limits set for this patient, site in view.' },
    { icon: 'clock', label: 'Change dates', sev: 'info', text: '<b>Transducer, tubing, flush bag: together every 96 h.</b> Clear dressing: 7 days. Gauze: 2 days. Wet, loose or dirty: now. The arterial catheter itself: no routine change.' },
    { icon: 'heart', label: 'CLABSI bundle', sev: 'moderate', text: 'Ask <b>daily</b>: still needed? Scrub the hub <b>at least 5 seconds</b> (many units: 15) and let it dry. Chlorhexidine dressing and daily bath. Ordinary IV tubing: at least every 7 days; blood, lipids and propofol sooner, per policy.' },
    { icon: 'drop', label: 'Save blood', sev: 'moderate', text: 'Small tubes, closed sampling, group the labs, ask “do we need this one?”. In a large ICU trial, small tubes gave enough blood for the lab and may cut transfusions a little.' }
  ] };

  /* ---------- 7) draw + remove ---------- */
  D.hands = { sets: [
    { label: 'Draw blood', icon: 'flask', steps: [
      { t: 'Say it, glove up, scrub the port', d: 'the pressure alarm will sound: pause it, don’t turn it off' },
      { t: 'Pull back slowly to clear the flush', d: 'at least <b>3 × the dead space</b>, into the closed reservoir' },
      { t: 'Shut the reservoir valve' },
      { t: 'Fill small tubes from the port', d: 'your lab’s order of draw; gas sample without bubbles' },
      { t: 'Give the reservoir blood back', d: 'closed system only. Never from an open syringe' },
      { t: 'Flush until clear, check the wave', d: 'alarms back on, fingers still pink' }],
      warn: 'Surprise high glucose or strange Na⁺? Check the <b>flush bag</b>, repeat from another site before you treat. Dextrose in the bag? Clearing more blood won’t fix it. <b>Low glucose: treat it now, per protocol.</b>' },
    { label: 'Remove art line', icon: 'bandage', steps: [
      { t: 'Check platelets, INR, blood thinners' },
      { t: 'Off to the patient, alarm paused, gloves + eye cover' },
      { t: 'Pull out smoothly, check the tip is whole' },
      { t: 'Press just above the skin hole', d: 'radial <b>at least 5 min</b>, femoral <b>at least 10</b>. Some guides: 10 for both' },
      { t: 'No peeking. Still oozing? Start again', d: 'longer with blood thinners or low platelets' },
      { t: 'Dress it, check the hand or foot', d: 'femoral: leg still, up to 2 h, watch groin and back pain' }] },
    { label: 'Remove central line', icon: 'heart', art: 'down', artLabel: 'Flat or head down. Never sitting up.', steps: [
      { t: 'Lay flat or head down', d: 'hole at or below the heart. High ICP or can’t breathe flat? Ask first' },
      { t: 'Infusions moved, line clamped, sutures out', d: 'platelets, INR and blood thinners checked first' },
      { t: 'Hold the breath and bear down', d: 'on a ventilator: follow unit protocol for timing' },
      { t: 'Pull smoothly, press at once', d: 'resistance? <b>Stop and call.</b> Hold until the bleeding stops' },
      { t: 'Seal with an airtight dressing', d: 'petroleum-based ointment or gauze, on for <b>at least 24 h</b>' },
      { t: 'Tip whole? Stay flat 30 minutes' }],
      warn: 'Sitting up or a deep breath in can <b>suck air into the vein</b>.' }
  ] };

  /* ---------- 8) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do now' }, items: [
    { icon: 'drop', label: 'Arterial line disconnected', when: 'blood in the bed, pressure drops', sev: 'critical', signs: ['Low-pressure alarm, flat wave', 'Bright red blood, often under the sheets'], do: ['<b>Press on the artery, close the stopcock</b>, call', 'Reconnect only sterile parts, or remove the line. Check BP and Hgb'] },
    { icon: 'lungs', label: 'Air in a central line', when: 'suddenly breathless after removal or a loose cap', sev: 'critical', signs: ['Gasp, cough, SpO₂ and BP fall', 'Chest pain, confusion'], do: ['<b>Close it:</b> clamp the line or cover the hole', '<b>Left side, head down, 100% O₂</b>, call a rapid response'] },
    { icon: 'hand', label: 'Cold, white or painful hand', when: 'below an arterial line', sev: 'critical', signs: ['Pale, blue or mottled fingers, cap refill over 3 s', 'Numb, weak, painful'], do: ['Call now, get ready to <b>remove the line</b>. Drug just went in? <b>Leave it in</b>', 'No tight tape or restraint. Recheck pulses with Doppler'] },
    { icon: 'syringe', label: 'Drug went into the art line', when: 'burning pain, white hand', sev: 'critical', signs: ['Pain at once, then color change'], do: ['<b>Stop. Leave the catheter in</b>: it may be used for treatment', 'Call the provider and pharmacy'] },
    { icon: 'pulse', label: 'Flat line on the pressure', when: 'patient or line?', sev: 'severe', signs: ['No wave, or MAP suddenly very low'], do: ['<b>Look, feel a pulse.</b> No pulse = start CPR', 'Pulse there: cuff, then level, stopcock, bag, wrist'] },
    { icon: 'thermo', label: 'Fever, red or draining site', when: 'either line', sev: 'severe', signs: ['Fever or chills, new low BP', 'Pus, redness (often the skin looks normal)'], do: ['Call. Cultures per order, before antibiotics if no delay', 'Ask: can the line come out?'] }
  ] };

  /* ---------- 9) mini case ---------- */
  D.case = {
    title: 'Ms. W, 59, septic shock',
    intro: 'Radial arterial line, norepinephrine running, MAP goal 65. You just <b>lowered the bed</b>. The transducer is on a pole.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'Art line', unit: 'mmHg' }, { key: 'map', label: 'Line MAP', unit: 'mmHg' }, { key: 'cuff', label: 'Cuff', unit: 'mmHg' }],
    start: { hr: 92, sbp: 80, dbp: 34, cuff: '--' },
    steps: [
      { label: 'Look', cue: 'Alarm: 80/34, MAP 49. The wave is sharp. She is telling you about her dog.', options: [
        { text: 'Turn the norepinephrine up two steps', why: 'You would be treating a number. Look at her first.' },
        { text: 'Give the 500 mL bolus from the orders', why: 'Not yet. Nothing about her looks like shock right now.' },
        { text: 'Silence it: she is talking, so she is fine', why: 'Talking is good news, but you still need a real BP.' },
        { text: 'Feel her pulse and hand, run a cuff BP', ok: true, why: 'Warm hand, strong pulse, cuff 104/58 (MAP 73). The patient is fine. The line is lying.' }], after: { cuff: '104/58' } },
      { label: 'Level', cue: 'Sharp wave, cuff MAP 73, line MAP 49. The bed went down 30 cm. What fixes it?', options: [
        { text: 'Put the transducer back at heart level', ok: true, why: 'The bed went down, the pole did not. 30 cm too high reads 22 mmHg too low. Now: 102/56, MAP 71.' },
        { text: 'Zero the transducer where it hangs', why: 'Zeroing sets “0 = room air”. The height error stays.' },
        { text: 'Swap in a new transducer and tubing', why: 'Nothing is broken. It is in the wrong place.' },
        { text: 'Chart cuff pressures and ignore the line', why: 'She is on a pressor and needs beat-to-beat BP. Fix it.' }], after: { sbp: 102, dbp: 56 } },
      { label: 'Flush', cue: 'Two hours later: 88/66. The wave is rounded, no notch. Cuff 106/58. Fast flush: a slow slide, no bounce.', vitals: { hr: 90, sbp: 88, dbp: 66, cuff: '106/58' }, options: [
        { text: 'Push 10 mL of saline in by syringe', why: 'Force can send a clot or air up the artery.' },
        { text: 'Raise the pressor: systolic is under 90', why: 'The cuff says 106. This 88 comes from a bad line.' },
        { text: 'Check the bag, the wrist and for air', ok: true, why: 'Overdamped. The bag was at 150. Pumped to 300, wrist straight: sharp wave, 104/57, MAP 73.' },
        { text: 'Shorten the tubing, remove a stopcock', why: 'That fixes a line that bounces too much.' }], after: { sbp: 104, dbp: 57 } },
      { label: 'Real', cue: 'At 0400: 78/40. Sharp wave, transducer level. Cuff 80/42. She is drowsy, her hands are cool.', vitals: { hr: 122, sbp: 78, dbp: 40, cuff: '80/42' }, options: [
        { text: 'Zero the line and recheck in 15 minutes', why: 'Line and cuff agree, and she looks sick. Waiting costs organs.' },
        { text: 'Titrate the pressor per order and call', ok: true, why: 'This one is real. Check that the pump is running, titrate, call, look for the cause.' },
        { text: 'Lower the transducer until MAP is 65', why: 'That fixes the screen, not the patient.' },
        { text: 'Draw labs first, then decide on the drip', why: 'Labs matter, after the pressure is being treated.' }], after: { hr: 104, sbp: 104, dbp: 56, cuff: '106/58' } }
    ],
    summary: '<b>Same alarm, three answers:</b> wrong height, bad line, sick patient. Every time: <b>look → pulse → cuff → level → flush</b>. Then treat.'
  };

  /* ---------- 10) exam panel + questions ---------- */
  var TP = {
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    inv: 'non-invasive and invasive hemodynamic monitoring',
    alarm: 'Manage device alarms based on change in patient condition',
    hai: 'Monitor and implement strategies to prevent hospital acquired infections',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'heart', items: [TP.inv] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.alarm, TP.hai, TP.emerg] }
    ],
    source: 'A supporting skill, not a numbered test-plan item: the numbers show up inside questions on shock and heart failure. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Level', plan: [TP.inv], q: 'The transducer has slipped 10 cm below heart level. The screen shows a MAP of 68. What is the real MAP, about?',
      options: ['53 mmHg', '61 mmHg', '68 mmHg', '75 mmHg'], answer: 1,
      why: 'Too low reads high. 10 cm = 7.4 mmHg, so 68 − 7.4 = about 61: under a goal of 65, while the screen looks fine.' },
    { tag: 'Waveform', plan: [TP.inv, TP.alarm], fig: fig('flushFig', 'over'), figCap: 'Mr. G: warm, awake. Line 104/78, cuff 118/70.',
      q: 'What should the nurse do first?',
      options: ['Remove the extra stopcocks and shorten the tubing', 'Ask for an order to give a 500 mL fluid bolus', 'Push saline into the line with a 10 mL syringe', 'Check the pressure bag, the wrist and for air'], answer: 3,
      why: 'No bounce = overdamped. Low bag, bent wrist, air and clot are the usual causes. Shorter tubing is for a line that bounces too much. Never force a flush.' },
    { tag: 'Priority', plan: [TP.hemo, TP.inv], q: 'Ms. F’s arterial line reads 178/58 (MAP 98) with tall, spiky waves and 5 bounces on a fast flush. The cuff reads 142/76 (MAP 98). Labetalol is ordered PRN for SBP over 160. What should the nurse do?',
      options: ['Hold the labetalol and fix the line', 'Give the labetalol, since 178 is over 160', 'Give half the dose and recheck the line', 'Raise the transducer until the systolics match'], answer: 0,
      why: 'Underdamped lines overshoot the systolic. The cuff is 142 and both MAPs are 98, so there is nothing to treat. Fix the line and tell the provider what you found.' },
    { tag: 'CVP', plan: [TP.inv], fig: fig('readFig', 'vent'), figCap: 'Mr. L is on a ventilator and not triggering breaths.',
      q: 'At which point should the nurse read the CVP?',
      options: ['Point 1, at the top of the breath', 'Any point, because the mean is the same', 'Point 2, just before the line rises', 'Point 3, as the next breath goes in'], answer: 2,
      why: 'Read at end-expiration. A ventilator breath pushes the CVP up, so read the valley just before the rise. In a patient breathing alone, read the peak just before the dip.' },
    { tag: 'Fluids', plan: [TP.hemo], q: 'Mr. H has a MAP of 58 after 2 L of fluid. Which finding best shows that more fluid would raise his cardiac output?',
      options: ['A CVP of 3 mmHg on two readings in a row', 'Cardiac output up 14% with a leg raise', 'A heart rate that has risen from 96 to 112', 'A PPV of 15% while he breathes on his own'], answer: 1,
      why: 'A leg raise is a test bolus from his own legs: up about 10% or more means he responds. CVP alone does not tell you, heart rate has many causes, and PPV is not valid with own breaths.' },
    { tag: 'Safety', plan: [TP.inv, TP.emerg], q: 'A lab sample from Ms. D’s arterial line shows glucose 412 mg/dL. Her last three values were 130 to 150. The nurse sees that the flush bag is D5W. What comes first?',
      options: ['Start the insulin protocol and recheck in one hour', 'Send a second sample from the same arterial port', 'Flush the line well, then give half the insulin dose', 'Hold insulin and test glucose from another site'], answer: 3,
      why: 'Dextrose flush contaminates the sample. Insulin for a false 412 can cause deadly hypoglycemia. Check another site, then change the bag to 0.9% saline and report it.' },
    { tag: 'Emergency', plan: [TP.emerg], q: 'Mr. P’s jugular central line was just removed while he sat in a chair. He gasps, SpO₂ falls to 82%, BP is 84/50. What should the nurse do first?',
      options: ['Seal the site and lay him left side, head down', 'Send for a portable chest X-ray and wait there', 'Sit him upright and give an albuterol nebulizer', 'Start a fluid bolus through his peripheral IV'], answer: 0,
      why: 'Think air embolism. Stop more air going in, use position to hold the air in the right heart, give 100% O₂ and call. X-ray and fluids do not come first.' },
    { tag: 'Assessment', plan: [TP.inv, TP.emerg], q: 'Below Ms. B’s radial arterial line, the fingers are white, cold and numb. The waveform is normal. What is the best action?',
      options: ['Warm the hand and look again in one hour', 'Fast flush the line to open up the artery', 'Call now and prepare to remove the line', 'Re-tape the wrist and lower the arm a little'], answer: 2,
      why: 'A good wave does not prove a good hand. White, cold and numb means the fingers are not getting blood. The catheter usually has to come out now.' },
    { type: 'sata', tag: 'Select all', plan: [TP.hemo, TP.inv], q: 'Pulse pressure variation is 16%. Which findings support using this number? Select all that apply.',
      options: ['The rhythm is sinus at 88', 'He triggers extra breaths', 'Tidal volume is 8 mL/kg', 'He is in atrial fibrillation', 'He makes no breaths of his own'], answer: [0, 2, 4],
      why: 'PPV needs a regular rhythm, big enough ventilator breaths and no own effort. Extra breaths and atrial fibrillation change the pulse pressure by themselves.' }
  ];

  D.refs = {
    list: [
      'American Association of Critical-Care Nurses. AACN Practice Alert: pulmonary artery/central venous pressure monitoring in adults. Crit Care Nurse. 2016;36(4):e12-e18. doi:10.4037/ccn2016268. Last reviewed on aacn.org September 2026.',
      'O’Grady NP, Alexander M, Burns LA, et al. Guidelines for the prevention of intravascular catheter-related infections. Clin Infect Dis. 2011;52(9):e162-e193.',
      'Nickel B, Gorski L, Kleidon T, et al. Infusion therapy standards of practice, 9th edition. J Infus Nurs. 2024;47(1S suppl 1):S1-S285.',
      'Buetti N, Marschall J, Drees M, et al. Strategies to prevent central line-associated bloodstream infections in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2022;43(5):553-569.',
      'Saugel B, Kouz K, Meidert AS, Schulte-Uentrop L, Romagnoli S. How to measure blood pressure using an arterial catheter: a systematic 5-step approach. Crit Care. 2020;24:172.',
      'De Backer D, Vincent JL. Should we measure the central venous pressure to guide fluid management? Ten answers to 10 questions. Crit Care. 2018;22:43.',
      'Monnet X, Marik P, Teboul JL. Passive leg raising for predicting fluid responsiveness: a systematic review and meta-analysis. Intensive Care Med. 2016;42(12):1935-1947.',
      'Myatra SN, Monnet X, Teboul JL. Use of “tidal volume challenge” to improve the reliability of pulse pressure variation. Crit Care. 2017;21:60.',
      'Siegal DM, Belley-Côté EP, Lee SF, et al. Small-volume blood collection tubes to reduce transfusions in intensive care: the STRATUS randomized clinical trial. JAMA. 2023;330(19):1872-1881.',
      'Association of Anaesthetists of Great Britain and Ireland. Arterial line blood sampling: preventing hypoglycaemic brain injury 2014. Anaesthesia. 2014;69(4):380-385.',
      'Wang H, He L, Han C, Wan J. Evidence-based systematic review of removal of peripheral arterial catheter in critically ill adult patients. BMC Anesthesiol. 2024;24:79.',
      'Medicines and Healthcare products Regulatory Agency (UK). Glucose solutions: recommendations to minimise the risks associated with the accidental use of glucose solutions instead of saline solutions in arterial lines. Drug Safety Update. May 2023.',
      'Scheer B, Perel A, Pfeiffer UJ. Clinical review: complications and risk factors of peripheral arterial catheters used for haemodynamic monitoring in anaesthesia and intensive care medicine. Crit Care. 2002;6(3):199-204.',
      'Sen S, Chini EN, Brown MJ. Complications after unintentional intra-arterial injection of drugs: risks, outcomes, and management strategies. Mayo Clin Proc. 2005;80(6):783-795.',
      'McCarthy CJ, Behravesh S, Naidu SG, Oklu R. Air embolism: practical tips for prevention and treatment. J Clin Med. 2016;5(11):93.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: '',
    disclaimer: 'For education only. Patients are fictional; strips are drawn teaching shapes, not recordings. Follow provider orders, your unit’s policy and the device instructions, and get checked off before you do these skills on a patient.'
  };
  D.refs.note = 'What was checked: numbers were compared with summaries, abstracts and search extracts of these sources, not the full texts (only the public overview of the AACN alert was open). Normal CVP is 2–6 mmHg here; other references use 2–8. Follow your unit’s policy for exact steps.';

  window.SHOCK_DATA = D;
})();
