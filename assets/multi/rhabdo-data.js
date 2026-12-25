/*
 * Rhabdomyolysis — STANDARD-format lesson (Multisystem 15, test plan I.E.15). Page data for ShockUI + LessonUI (redflags, case)
 * + IcpUI icpick (assets/skills/icp.js) + MultiUI mubed (assets/multi/mods.js) + BurnUI rhcell, rhck, buurine (assets/multi/burns.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract, summary or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  No full text could be opened: PMC asked for a CAPTCHA (stopped there). So nothing below is [F].
 *  CELL       [S] CK, K, phosphate, uric acid, myoglobin out; Ca into damaged cells and laid down as calcium phosphate in dead muscle (AAST 2022, Merck).
 *  CK         [S] Over 5 x the upper limit or over 1,000 U/L. Rises within 12 h, peaks at 1-3 days, half-life about 36 h (AAST 2022, reviews). Myoglobin half-life 2-3 h, normal again in 6-8 h: a clear urine does not rule it out.
 *             [S] CK over 5,000 = higher kidney risk in trauma patients (Brown 2004, OR 2.4, from a meta-analysis table). CK alone predicts poorly; newer reviews doubt 5,000. The curve on the page is a teaching model [T].
 *  SIGNS      [S] Full triad (pain, weakness, dark urine) in 10% or fewer; pain about 50%, dark urine about 30-40%; over half report no pain or weakness (UpToDate, PMC4365849, StatPearls). [S/L] strip positive for blood without red cells: case report + aki-data.js.
 *  CAUSES     [S] Trauma, long immobility, exertion, heat, drugs such as statins, infections, inherited disease (StatPearls, Osmosis). [T] seizure, cocaine, NMS, malignant hyperthermia (dantrolene), propofol, long surgery position.
 *  FLUID      [S] Early IV fluid lowers kidney failure and dialysis (EAST 2022). Start often about 400 mL/h; urine 1-3 mL/kg/h, up to 300 mL/h; LR or saline are both acceptable; no diuretics, no bicarbonate (AAST 2022). [S] 200-300 mL/h (StatPearls). [L] 200-300 mL/h until CK is under about 5,000 (aki-data.js).
 *             [S] One retrospective cohort: worse with 3 mL/kg/h of fluid or more (PMC13324666, review). [S] Small trial of 28 patients: LR better than saline for acid-base (Cho 2007).
 *             [S] Bicarbonate and mannitol: conditional recommendation against (EAST 2022).
 *  POTASSIUM  [L] Calcium gluconate 10% 10-30 mL (1-3 g) IV per protocol, 3 g over at least 10 min, repeat if the EKG stays bad; regular insulin 10 units IV + dextrose 25 g; albuterol 10-20 mg; glucose checks at least 6 h, low most likely at 1-3 h; dialysis (aki-data.js, ekg-data.js).
 *  CALCIUM    [S] Avoid early treatment unless symptoms or severe high K (AAST 2022). Late high calcium in about 1 in 3 or more (case reviews).
 *  CRUSH      [S] IV fluid before and during release; no K-containing fluid in crush victims (UpToDate, ERA). [L] isotonic saline, often 1 L/h; never delay a safe release (msktrauma-data.js).
 *  DIALYSIS   [S] For the usual reasons: high K, acidosis, fluid overload that do not respond; not for the CK number (AAST 2022). [S] Normal filters hardly remove myoglobin (NEJM letter 2009).
 * PATIENTS (fictional), each used once. MAP = (SBP + 2 x DBP) / 3.
 *   Bedside: Mr. J 58, he, 90 kg, 16 h on the floor. K 6.4 -> 5.1 -> 6.6; CK 48,000 -> 61,000 -> 54,000; creatinine 2.6 -> 2.9 -> 5.1; urine 15 -> 240 -> 20 mL/h.
 *   Case: Ms. K 29, she, status epilepticus. CK 22,000; K 6.7 -> 5.4; Ca 6.8.  Quiz: Mr. L, Mrs. P, Mr. S, Ms. V, Mr. Y, Mr. T, Mrs. D, Mr. N.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', CS = '../musculoskeletal/compartment-syndrome.html', MT = '../musculoskeletal/musculoskeletal-trauma.html', AKI = '../renal/aki-atn.html', EKG = '../cardiovascular/ekg.html', B = window.BurnUI || {};
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '15. Rhabdomyolysis' }],
    end: 'Done with rhabdomyolysis?',
    next: { pre: 'Next', label: 'Multisystem list', href: LIST },
    endLinks: [{ label: 'Before this: burns', href: 'burns.html', icon: 'flame' }, { label: 'Related: acute kidney injury', href: AKI, icon: 'kidney' }, { label: 'Related: compartment syndrome', href: CS, icon: 'legs' }]
  };
  D.page = {
    title: 'Rhabdomyolysis',
    lead: 'Muscle cells burst. Potassium hits the heart in minutes, myoglobin hits the kidney in hours.',
    eyebrow: 'CCRN test plan · Multisystem 15',
    format: { type: 'standard', min: 20 },
    hero: ['#2d1014', '#8a2b36', '#ffc27a'],
    chips: ['Potassium first', 'Fluid early', 'Low calcium: hands off'],
    sections: [
      { id: 'key', nav: 'Cell bursts', title: 'A muscle cell bursts', components: ['rhcell'] },
      { id: 'why', nav: 'Causes', title: 'Who gets it?', components: ['icpick@why'] },
      { id: 'signs', nav: 'Signs', title: 'Easy to miss', components: ['icpick@signs'] },
      { id: 'ck', nav: 'CK', title: 'Slide the CK curve', components: ['rhck'] },
      { id: 'fluid', nav: 'Fluid', title: 'Fluid: steer by urine', components: ['buurine', 'icpick@bag'] },
      { id: 'k', nav: 'K⁺ and Ca²⁺', title: 'Potassium kills first', components: ['icpick@lytes'] },
      { id: 'bed', nav: 'Bedside', title: 'Bedside: Mr. J, long lie', components: ['mubed'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: after the seizure', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.rhcell = { items: [
    { id: 'K⁺', label: 'Potassium', sub: 'leaks out', dir: 'out', sev: 'critical', rows: [['heart', 'Does', '<b>stops the heart.</b> Fastest killer.'], ['ecg', 'You', 'monitor on, EKG, K⁺ now and every few hours per order.', 'do']] },
    { id: 'CK', label: 'CK', sub: 'leaks out', dir: 'out', sev: 'info', rows: [['flask', 'Does', 'no harm. It is the <b>smoke that shows the fire.</b>'], ['muup', 'You', 'follow the trend, not one number.', 'do']] },
    { id: 'Myo', label: 'Myoglobin', sub: 'leaks out', dir: 'out', sev: 'severe', rows: [['kidney', 'Does', '<b>clogs and burns the kidney.</b> Turns urine brown. Gone from the blood in hours.'], ['droplets', 'You', 'flush it through: early fluid, urine every hour.', 'do']] },
    { id: 'PO₄', label: 'Phosphate', sub: 'leaks out', dir: 'out', sev: 'moderate', rows: [['ph', 'Does', 'grabs calcium and pulls it down.'], ['check', 'You', 'check it with every K⁺.', 'do']] },
    { id: 'Uric', label: 'Uric acid', sub: 'leaks out', dir: 'out', sev: 'moderate', rows: [['kidney', 'Does', 'makes the urine sour and helps to clog the kidney.'], ['droplets', 'You', 'same answer: flow.', 'do']] },
    { id: 'Ca²⁺', label: 'Calcium', sub: 'goes in', dir: 'in', sev: 'info', rows: [['flask', 'Does', '<b>blood calcium falls:</b> it hides in the dead muscle. Days later it comes back out.'], ['hand', 'You', '<b>leave it alone</b> unless there are symptoms or a K⁺ emergency.', 'nv']] }
  ], ok: '<b>Closed wall, everything in its place.</b> Potassium inside, calcium outside. Tap “Burst cell”.' };

  D.why = { cols: 4, start: 0, items: [
    { label: 'Long lie', icon: 'bed', sev: 'critical', rows: [['search', 'Who', 'overdose, stroke, fall. Hours on one side.'], ['hand', 'You', '<b>look under the patient.</b> Feel buttock, thigh, arm.', 'do']] },
    { label: 'Crush', icon: 'car', sev: 'critical', rows: [['warn', 'The release', 'pressure off = K⁺ to the heart in minutes.'], ['droplets', 'You', '<b>fluid before and during release,</b> isotonic saline, no K⁺ in the bag. Monitor on. Never delay a safe release. <a href="' + MT + '#crush">Try the slab</a>', 'do']] },
    { label: 'Seizure', icon: 'bolt', sev: 'severe', rows: [['search', 'Who', 'long seizure, hard shaking, fighting restraints.'], ['syringe', 'You', 'stop the muscle work, then send CK.', 'do']] },
    { label: 'Heat', icon: 'flame', sev: 'severe', rows: [['search', 'Who', 'heat stroke, first hard workout, sickle trait.'], ['thermo', 'You', 'cool fast.', 'do']] },
    { label: 'Pills', icon: 'pill', sev: 'moderate', rows: [['search', 'Who', '<b>statin,</b> more with a new drug that raises its level: clarithromycin, some antifungals.'], ['muban', 'You', 'ask to stop it. Show pharmacy the list.', 'do']] },
    { label: 'Cocaine', icon: 'zap', sev: 'severe', rows: [['search', 'Who', 'cocaine, meth, alcohol.'], ['thermo', 'You', 'calm, cool, CK, EKG.', 'do']] },
    { label: 'Stiff, hot', icon: 'thermo', sev: 'critical', rows: [['pill', 'NMS', 'days on haloperidol or similar: rigid, hot, confused. Stop the drug.'], ['syringe', 'MH', 'anesthesia gas or succinylcholine: CO₂ shoots up. <b>Dantrolene now.</b>'], ['drop', 'Propofol', 'high dose for days + acidosis, slow heart: <b>stop, call.</b>', 'nv']] },
    { label: 'Tight box', icon: 'legs', sev: 'critical', rows: [['search', 'Who', 'fracture, cast, <b>long surgery</b> in one position.'], ['phone', 'You', 'hard muscle, pain on stretch: surgeon now. <a href="' + CS + '">Compartment syndrome</a>', 'do']] }
  ] };

  D.signs = { cols: 3, start: 0, items: [
    { label: 'Urine strip', sev: 'severe', art: B.strip ? B.strip() : '', rows: [['search', 'Means', '<b>blood on the strip, no red cells:</b> it is myoglobin (or burst red cells). Send CK.', 'do']] },
    { label: 'Textbook three', sev: 'moderate', rows: [['info', 'Three signs', 'muscle pain, weakness, dark urine. <b>All three in only about 1 in 10.</b> Half have no pain at all.'], ['bed', 'Sedated', 'can’t complain. Think of it when creatinine or K⁺ jumps.', 'do']] },
    { label: 'Labs', sev: 'severe', rows: [['muup', 'Up', '<b>CK over 5 times normal</b> (about 1,000), K⁺, phosphate, uric acid, creatinine, lactate. AST too: it is muscle, not liver.'], ['flask', 'Down', 'calcium, pH.']] }
  ] };

  D.rhck = { paths: [
    { label: 'Hurt once', pts: [[0, 200], [.25, 900], [.5, 6000], [1, 25000], [1.5, 40000], [2, 38000], [2.5, 31750], [4, 15874], [5.5, 7937], [7, 3969], [8.5, 1984], [10, 992]] },
    { label: 'Still being hurt', pts: [[0, 200], [.25, 900], [.5, 6000], [1, 25000], [1.5, 40000], [2, 38000], [2.5, 34000], [3.5, 48000], [5, 78000], [7, 62000], [10, 30000]] }
  ], texts: {
    rise: '<b>Too early.</b> CK needs hours to climb. A low first CK rules out nothing: repeat it.',
    peak: '<b>Top is on day 1 to 3.</b> Over about 5,000 the kidneys are in more danger. Urine can be clear already: myoglobin leaves first.',
    fall: '<b>Good: about half every day and a half.</b> Keep the urine flowing.',
    safe: '<b>Under 5,000 and falling.</b> Ask about slowing the fluid. Watch calcium: it can now go high.',
    again: '<b>It should be falling. It isn’t.</b> What still hurts the muscle? Feel every limb for a tight box, check drugs, heat, seizures.'
  }, note: 'A teaching curve. Check creatinine and urine too.' };

  D.buurine = { min: 0, max: 400, step: 10, start: 60, modes: [
    { label: 'Adult', color: '#6b3a16', ask: '<b>CK 30,000, clear lungs. Goal, per order:</b> often 200 to 300 mL/h.', zones: [
      { max: 30, sev: 'critical', dir: 'up', text: '<b>Almost nothing.</b> Catheter open? Fluid is urgent. <b>Still nothing after good filling? Stop and call:</b> the kidney has shut.' },
      { max: 200, sev: 'severe', dir: 'up', text: '<b>Too slow to wash the kidney.</b> Ask for a faster rate. Many start near 400 mL/h.' },
      { max: 301, sev: 'normal', dir: 'ok', text: '<b>Goal.</b> Stay here until CK is under about 5,000 and falling.' },
      { max: null, sev: 'moderate', dir: 'down', text: 'More is not better. Slow down, check K⁺ and Mg²⁺: they wash out too.' }] }
  ], toggle: { label: 'Crackles, needs more oxygen', sev: 'critical', word: 'Stop, call', text: '<b>The lungs are filling.</b> Stop the big fluid, sit up, oxygen, call. Little urine too? Dialysis may be next.' } };

  D.bag = { cols: 3, start: 0, items: [
    { label: 'Which fluid?', sev: 'info', rows: [['droplets', 'Either', '<b>lactated Ringer’s or saline.</b> Liters of saline add acid. <b>Crush victim: saline first,</b> no K⁺ in the bag.'], ['info', 'No agreed number', 'some use 1 to 3 mL/kg/h of urine.']] },
    { label: 'Bicarb, mannitol?', sev: 'moderate', rows: [['muban', 'Not routine', '<b>no proof that they save kidneys.</b> The US trauma guideline advises against both. Bicarb lowers calcium even more.', 'nv']] },
    { label: 'Dialysis?', sev: 'severe', rows: [['check', 'For', '<b>K⁺, acid or water</b> that drugs can’t fix.'], ['muban', 'Not for', 'a high CK alone. Normal filters hardly catch myoglobin.', 'nv']] }
  ] };

  D.lytes = { cols: 3, start: 0, items: [
    { label: 'High K⁺', icon: 'heart', sev: 'critical', art: B.ekg ? B.ekg() : '', rows: [
      ['heart', '1 Protect', '<b>calcium gluconate 10%, 10 to 30 mL (1 to 3 g) IV per your protocol.</b> Give 3 g over at least 10 min. EKG still bad? Repeat.', 'do'],
      ['syringe', '2 Shift', 'regular insulin 10 units IV + dextrose 25 g. Albuterol 10 to 20 mg neb. <b>Glucose checks for at least 6 h.</b>', 'do'],
      ['kidney', '3 Remove', 'dialysis: call early. All per order. More: <a href="' + EKG + '">EKG</a>, <a href="' + AKI + '">AKI</a>', 'do']] },
    { label: 'Low Ca²⁺, early', icon: 'flask', sev: 'moderate', rows: [['muban', 'No symptoms?', '<b>don’t treat the number.</b> The calcium goes into dead muscle, and comes back later.', 'nv'], ['check', 'Treat if', 'high K⁺ with EKG changes, cramps or tetany, seizure, long QT, per order.', 'do']] },
    { label: 'High Ca²⁺, later', icon: 'clock', sev: 'severe', rows: [['clock', 'When', 'days to weeks later, as muscle heals and the kidney wakes up. About <b>1 in 3.</b>'], ['eye', 'See', 'sleepy, constipated, lots of urine. <b>Worse if calcium was given early.</b>']] }
  ] };

  D.mubed = { stages: [
    { label: 'Arrival', sev: 'critical', title: 'Heart first, then kidney', v: { hr: 118, sbp: 98, dbp: 56, rr: 26, spo2: 94, t: 35.2 }, more: ['Urine', '15/h', 2], pt: { airway: 'nc', pallor: .5, mental: 2, dry: .8, urine: .1, conc: 1 }, rows: [['eye', 'See', '<b>Mr. J, 58, 90 kg.</b> 16 hours on the bathroom floor. CK 48,000, creatinine 2.6, Ca²⁺ 6.9. <b>K⁺ 6.4, tall T waves.</b> Left thigh hard.'], ['phone', 'Do', 'calcium for the EKG, insulin + dextrose, fast fluid, catheter. Surgeon for the thigh.', 'do']] },
    { label: 'Hour 8', sev: 'moderate', title: 'It flows', v: { hr: 96, sbp: 122, dbp: 70, rr: 20, spo2: 95, t: 36.8 }, more: ['Urine', '240/h', 0], pt: { airway: 'nc', mental: 1, urine: .8, conc: .7 }, rows: [['eye', 'See', 'K⁺ 5.1, creatinine 2.9. CK 61,000: still climbing, that is normal on day 1.'], ['check', 'Do', 'urine and lungs every hour. K⁺ and CK per order. Feel the thigh again.', 'do']] },
    { label: 'Hour 36', sev: 'critical', title: 'The kidney shuts, the lungs fill', v: { hr: 112, sbp: 158, dbp: 88, rr: 30, spo2: 89, t: 37.4 }, more: ['Urine', '20/h', 2], pt: { airway: 'mask', edema: .8, crackles: 1, mental: 1, urine: .1, conc: .9 }, rows: [['eye', 'See', 'crackles, 14 liters in. K⁺ 6.6, creatinine 5.1. CK 54,000.'], ['phone', 'Do', '<b>stop the big fluid, call.</b> “Urine 20, SpO₂ 89%, K⁺ 6.6. I think he needs dialysis.”', 'do']] }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'heart', label: 'Tall T or wide QRS', when: 'first hours, or after release', sev: 'critical', signs: ['K⁺ over 6, slow heart'], do: ['<b>IV calcium first,</b> per order. Don’t wait for a repeat lab'] },
    { icon: 'legs', label: 'Hard, painful muscle', when: 'any day', sev: 'critical', signs: ['Pain on stretch, CK up again'], do: ['Surgeon now. Loosen what is tight'] },
    { icon: 'lungs', label: 'Crackles, no urine', when: 'after liters of fluid', sev: 'critical', signs: ['SpO₂ falls, weight up'], do: ['<b>Stop the big fluid.</b> Call: dialysis?'] },
    { icon: 'droplets', label: 'Oozing everywhere', when: 'day 1 to 3', sev: 'severe', signs: ['Platelets falling, INR up'], do: ['Think <b>DIC.</b> Clotting labs, call'] }
  ] };

  D.case = {
    title: 'Ms. K, 29, seizure for 50 minutes',
    intro: 'The seizure has stopped. She is on a ventilator and sedated.',
    tiles: [{ key: 'hr', label: 'HR' }, { key: 'bp', label: 'BP' }, { key: 'map', label: 'MAP' }, { key: 'spo2', label: 'SpO₂' }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 130 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 130 }, spo2: { lo: 92, critLo: 88 } },
    start: { hr: 108, sbp: 112, dbp: 64, spo2: 97, rr: 18 },
    steps: [
      { label: 'The clue', cue: 'Brown urine. Strip: blood +++. Microscope: 1 red cell. What do you ask for?', options: [
        { text: 'A urology visit for bleeding', why: 'No red cells means no bleeding.' },
        { text: 'CK and potassium now', ok: true, why: 'CK 22,000. Fifty minutes of shaking broke the muscle. She can’t tell you that it hurts.' },
        { text: 'A new catheter, this one is dirty', why: 'The color comes from her muscles.' },
        { text: 'A urine culture, and wait for the result', why: 'It takes days. Her K⁺ may kill her today.' }] },
      { label: 'The monitor', cue: 'P waves are gone, QRS wide. K⁺ 6.7. What comes first?', vitals: { hr: 52, sbp: 94, dbp: 54, spo2: 97, rr: 18 }, options: [
        { text: 'Calcium gluconate IV per order', ok: true, why: 'It guards the heart in minutes. The QRS narrows. K⁺ is still 6.7, so insulin with dextrose comes next.' },
        { text: 'Insulin with dextrose', why: 'Second. It needs 15 to 30 minutes.' },
        { text: 'A K⁺ binder down the tube', why: 'Takes hours.' },
        { text: 'Repeat the K⁺, it may be a bad sample', why: 'The EKG says it is real.' }], after: { hr: 92, sbp: 110, dbp: 62, spo2: 97, rr: 18 } },
      { label: 'Kidneys', cue: 'K⁺ 5.4. Urine 40 mL/h, still brown. Lungs clear. What do you expect?', options: [
        { text: 'Furosemide 80 mg to flush the kidney', why: 'She is dry. It takes away water that she needs.' },
        { text: 'Mannitol with a bicarbonate drip', why: 'No proof that they protect the kidney.' },
        { text: 'More crystalloid, urine to 200 to 300', ok: true, why: 'Per order, with urine and lungs checked every hour. By evening she makes 230 mL/h.' },
        { text: 'Less fluid until creatinine comes down', why: 'The kidney clogs while you wait.' }], after: { hr: 86, sbp: 118, dbp: 66, spo2: 97, rr: 18 } },
      { label: 'Calcium', cue: 'Total calcium 6.8. EKG normal now, no cramps, no twitching. You…', options: [
        { text: 'Hang calcium until the lab is normal', why: 'It goes into dead muscle and comes back later as a high calcium.' },
        { text: 'Stop the fluids', why: 'They don’t cause this, and she needs them.' },
        { text: 'Give vitamin D by tube', why: 'It would push calcium up just when it comes back by itself.' },
        { text: 'Tell the team, keep watching, don’t treat', ok: true, why: 'No symptoms, no EKG change. Treat if either one shows up.' }] },
      { label: 'Day 3', cue: 'CK was falling. Today: 19,000 → 34,000. No new seizure. What now?', vitals: { hr: 112, sbp: 124, dbp: 70, spo2: 96, rr: 20 }, options: [
        { text: 'Repeat the CK tomorrow', why: 'Something is killing muscle right now.' },
        { text: 'Feel every limb for a tight muscle', ok: true, why: 'Her right calf is like wood under the blanket. The surgeon comes. Pressure is high: fasciotomy within the hour.' },
        { text: 'Double the fluid', why: 'Fluid doesn’t stop the cause.' },
        { text: 'Tell the family that CK often goes up and down', why: 'It should fall by half every day and a half.' }], after: { hr: 94, sbp: 120, dbp: 68, spo2: 97, rr: 18 } }
    ],
    summary: '<b>Take-home:</b> blood on the strip without red cells, heart before kidney, fluid by urine, leave a quiet low calcium alone, and a CK that climbs again means a limb to feel.'
  };

  var TP = { r: 'Rhabdomyolysis', c: 'compartment syndrome', mh: 'Risk factor recognition and management of malignant hyperthermia' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: [TP.r] }, { label: 'Nursing actions', icon: 'check', items: [TP.mh, 'Recognize indications for and manage patients with/requiring: ' + TP.c] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'What leaks', plan: [TP.r], q: 'Mr. L was trapped under a car for 5 hours. Which blood results fit rhabdomyolysis best?',
      options: ['Low K⁺, low phosphate, high calcium', 'High K⁺, high phosphate, low calcium', 'High K⁺, low phosphate, high calcium', 'Low K⁺, high phosphate, low calcium'], answer: 1, why: 'Burst cells spill potassium and phosphate. Calcium moves into the dead muscle.' },
    { tag: 'Cause', plan: [TP.r], q: 'Mrs. P takes simvastatin. Five days after starting clarithromycin she has sore thighs and CK 14,000. What should the nurse do first?',
      options: ['Give the statin with food', 'Ask for a warm bath and stretching', 'Hold the statin and call', 'Give ibuprofen for the pain'], answer: 2, why: 'Clarithromycin raises the statin level. Ibuprofen would hurt the kidneys as well.' },
    { tag: 'Timing', plan: [TP.r], q: 'Mr. S was found after 12 hours on the floor. His first CK is 900 and his urine is brown. What is the BEST plan?',
      options: ['Repeat CK in some hours and start fluid', 'Rule out muscle injury, because CK is low', 'Wait for a kidney ultrasound first', 'Give furosemide to clear the urine'], answer: 0, why: 'CK climbs for 1 to 3 days. The brown urine already shows myoglobin, so the fluid starts now, per order.' },
    { tag: 'Heart', plan: [TP.r], q: 'Rescuers lift a beam off Ms. V’s legs. Two minutes later her QRS is wide and her pulse is 44. What should be given first, per protocol?',
      options: ['Oral potassium binder', 'Furosemide', 'Lactated Ringer’s bolus', 'IV calcium'], answer: 3, why: 'Potassium reached the heart. Calcium protects it in minutes. In a crush victim avoid bags that contain potassium.' },
    { tag: 'Calcium', plan: [TP.r], q: 'Mr. Y has rhabdomyolysis. Ionized calcium is low. K⁺ 4.6, EKG normal, no cramps. What does the nurse expect?',
      options: ['Calcium chloride by central line now', 'Watching it without calcium', 'A calcium drip until it is normal', 'Calcium with every liter of fluid'], answer: 1, why: 'Without symptoms or a potassium emergency it is left alone. Extra calcium can come back as a high level later.' },
    { tag: 'Too wet', plan: [TP.r], q: 'Mr. T got 12 liters for CK 60,000. Urine is now 10 mL/h, SpO₂ 88%, crackles to the top. What is the BEST action?',
      options: ['Another 2 liters to open the kidney', 'Mannitol to force urine', 'Stop the big fluid and call', 'Turn him and recheck in two hours'], answer: 2, why: 'The kidney is not making urine, so every liter goes to the lungs. He needs help breathing and probably dialysis.' },
    { tag: 'Hot and stiff', plan: [TP.r, TP.mh], q: 'Mrs. D got anesthesia gas and succinylcholine. Her jaw is stiff, CO₂ climbs fast, temp 39.8 °C, urine brown. Which drug matters most?',
      options: ['Dantrolene', 'Haloperidol', 'Acetaminophen', 'Propofol'], answer: 0, why: 'This is malignant hyperthermia. Dantrolene stops the muscle from burning. Stop the gas, cool her, treat the K⁺.' },
    { type: 'sata', tag: 'Dialysis', plan: [TP.r], q: 'Mr. N has rhabdomyolysis and kidney injury. Which findings are good reasons to ask about dialysis? Select all that apply.',
      options: ['CK 45,000 with good urine flow', 'K⁺ 6.8 again after insulin and albuterol', 'Wet lungs and almost no urine', 'Brown urine on day 1', 'pH 7.08 that does not improve'], answer: [1, 2, 4], why: 'Dialysis is for potassium, water and acid that drugs can’t fix. A high CK or brown urine alone is treated with fluid.' }
  ];
  D.refs = {
    list: [
      'Kodadek L, et al. Rhabdomyolysis: an American Association for the Surgery of Trauma Critical Care Committee clinical consensus document. Trauma Surg Acute Care Open. 2022;7:e000836. PMC8804685.',
      'Sawhney JS, et al. Management of rhabdomyolysis: a practice management guideline from the Eastern Association for the Surgery of Trauma. Am J Surg. 2022;224(1 Pt A):196-204. PMID 34836603.',
      'Chavez LO, Leon M, Einav S, Varon J. Beyond muscle destruction: a systematic review of rhabdomyolysis for clinical practice. Crit Care. 2016;20:135. doi:10.1186/s13054-016-1314-5.',
      'Bosch X, Poch E, Grau JM. Rhabdomyolysis and acute kidney injury. N Engl J Med. 2009;361:62-72. doi:10.1056/NEJMra0801327.',
      'Rhabdomyolysis: pathogenesis, diagnosis, and treatment. PMC4365849.',
      'Rhabdomyolysis. StatPearls. NBK448168.',
      'Rhabdomyolysis. Merck Manual Professional Version. merckmanuals.com',
      'Cho YS, et al. Comparison of lactated Ringer’s solution and 0.9% saline in the treatment of rhabdomyolysis induced by doxylamine intoxication. Emerg Med J. 2007;24(4):276-280. PMC2658235.',
      'Role of bicarbonates and mannitol in rhabdomyolysis: a comprehensive review. PMC7490772.',
      'Critical care considerations in rhabdomyolysis-associated acute kidney injury and kidney replacement therapy. PMC13324666.',
      'The value of serum CK in predicting traumatic rhabdomyolysis induced acute kidney injury: a systematic review and meta-analysis. PMC13637432.',
      'European Renal Association. AKI and crush syndrome: recommendations for first responders. era-online.org',
      'UK Kidney Association. Clinical practice guideline: management of hyperkalaemia in adults. Final version October 2023; updated July 2026.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): abstracts, summaries and search extracts only. No full text could be opened. Potassium drugs and doses match our EKG and AKI lessons. Sources differ on: the urine goal (200 to 300 mL/h, or 1 to 3 mL/kg/h), how much fluid is too much, which CK number is dangerous, and lactated Ringer’s (fine for most, avoided in crush victims). Usual teaching without a source opened: several causes (cocaine, propofol, NMS, malignant hyperthermia, surgery position) and the statin and antibiotic example. The CK curve is a teaching model. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders, pharmacy and your unit’s protocol.'
  };
  window.SHOCK_DATA = D;
})();
