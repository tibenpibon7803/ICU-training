/*!
 * crrt-data.js — content for the nursing skill page modules/skills/crrt.html (kidney stop of the room).
 * Original wording and drawings for ICU Training. Components: assets/skills/crrt.js (format notes at its top).
 * Shorter, brand-free version of the author's own CRRT lesson. The machine is invented; no maker's cabinet or screen is copied.
 *
 * NUMBERS AND WHERE THEY COME FROM (read December 2026: long extracts of each page, not every word)   [T] = usual bedside teaching, no single source
 *  - Four types, diffusion and convection; no type shown to save more lives: Neyra 2021 (Kidney360), Verma and Palevsky 2021 (Kidney Medicine), Tandukar and Palevsky 2019 (Chest)
 *  - Regular hemodialysis about 3 to 5 h: Tandukar 2019; the AKI lesson says 3 to 4 h. The clock shows 4 h
 *  - Reasons to start: overload that diuretics don't clear, K over about 6.5 despite treatment, pH under about 7.1 to 7.2, uremic signs; waiting is fine when none is there: Tandukar 2019; AKI lesson (STARRT-AKI)
 *  - Blood flow 150 to 250 mL/min: Verma 2021, American Nurse. 200 to 300: Tandukar 2019. Page says 150 to 250. Start at 100 and go up: WACHS Bunbury 2024, NHS Highland 2019
 *  - Cleaning dose 20 to 25 mL/kg/h: KDIGO 2012, kept in the 2026 public draft (lecture summary). 80 kg x 25 = 2,000 mL/h
 *  - Catheter: right neck vein first, then groin: Neyra 2021
 *  - Often seen pressures: access -30 to -150, return 50 to 150, filter 100 to 250, TMP = (filter + return) / 2 - effluent with an alarm at 300: Hamad Medical guideline CG 21006.
 *    Highland 2019: access -30 to -150, return 50 to 250, 'filter is clotted' at a drop of 250. Other machines use other ranges, so the page says: your machine's numbers rule
 *  - TMP up with a normal drop = clogged wall; TMP and drop both up = clotted: Neyra 2021
 *  - Fluid: machine = in - out + ordered net loss: Hamad appendix 3. How often to recalculate differs (each hour, every 1 to 4 h, at least every 6 h). Boluses for low BP left out of the count at one hospital: WACHS
 *  - Blood in the set: about 150 to 250 mL (American Nurse), 152 mL (WACHS), about 200 mL (Highland)
 *  - Not giving the blood back when the filter is clotted or torn: WACHS 2024. A Canadian alarm sheet does return it after a leak: the page says hospitals differ
 *  - Under 35 C in up to 44% in one study, cold hides fever: Gautam 2022 (Kidney360)
 *  - Labs: every 8 h (Hamad); at least every 6 h with citrate (Tandukar 2019). AKI lesson: every 6 to 12 h
 *  - 30 to 60% run with no blood thinner; total to ionized calcium over 2.5 = citrate piling up: Tandukar 2019. Citrate lasts longer and bleeds less than heparin: RICH 2020, as on the AKI lesson
 *  - Two-chamber bag: open the seal, mix, clear, no leaks; K 0, 2 or 4 mEq/L; bicarbonate 22 or 32: US label 2023 of one bicarbonate CRRT solution
 *  - Moving: 33 patients, 20-minute sessions, no harm, groin filters lasted longer: Wang 2014 (Crit Care)
 *  - Air: pump stops and the return clamp closes (Highland 2019). Left side, head down, oxygen: same as the AKI lesson [T]. Return pressure can stay high enough that no alarm sounds when a line comes off [T]
 *
 * PRESSURES IN THE ALARM PICTURE are made-up examples. Checked by script: TMP and drop follow from filter, return and effluent.
 * PATIENTS are fictional. Quiz 1: 2,180 - 2,000 = 180; 140 - 10 - 180 = -50.
 */
(function () {
  'use strict';
  var D = {}, AKI = '../renal/aki-atn.html', CVC = 'central-line-care.html';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: CRRT' }],
    end: 'Can you follow the blood with your finger?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: AKI (full lesson)', href: AKI, icon: 'crkid' },
      { label: 'Related: Central line care', href: CVC, icon: 'shield' }
    ]
  };
  D.page = {
    title: 'CRRT: the slow kidney machine',
    lead: 'The kidneys stopped. The machine cleans the blood all day and all night. You keep it running and the patient safe.',
    eyebrow: 'Nursing skills · Kidneys',
    format: { type: 'skill', label: 'Skill', min: 12 },
    hero: ['#0b2545', '#7a1546', '#ad1457'],
    chips: ['4 types', 'Follow the blood', 'Your hourly round', 'Alarms'],
    sections: [
      { id: 'why', nav: 'Why', title: 'Slow is the point', components: ['crwhy'] },
      { id: 'types', nav: '4 types', title: 'Four types, one filter', sub: 'Tap a type. Watch what crosses.', components: ['crtypes'] },
      { id: 'machine', nav: 'The machine', title: 'Follow the blood', sub: 'One loop, seven stops.', components: ['crflow', 'crthin'] },
      { id: 'job', nav: 'Your job', title: 'What the nurse does', components: ['crshift', 'crround'] },
      { id: 'math', nav: 'Fluid math', title: 'How much to pull this hour', sub: 'Move the sliders. Both bars stay the same length.', components: ['crcalc'] },
      { id: 'alarms', nav: 'Alarms', title: 'It alarms. Where do you look?', sub: 'Tap a problem. See the spot, the pressures and your first moves.', components: ['cralarm', 'crclog'], links: [{ label: 'More on alarms and citrate: AKI lesson', href: AKI + '#crrt', ghost: true }] },
      { id: 'watch', nav: 'Watch', title: 'What it takes from the patient', sub: 'Tap a circle.', components: ['crtake'] },
      { id: 'quiz', nav: 'Quick check', title: 'Quick check', sub: 'Four hard ones. A reason for every answer.', components: ['crquiz'] }
    ]
  };

  /* ---------- 1) why ---------- */
  D.crwhy = {
    clocks: [
      { label: 'Regular dialysis', big: '4 h', hours: 4, color: '#c2410c', dip: true, text: '<b>Fast.</b> A lot of water and waste leaves in a few hours. The blood pressure must be able to take it.' },
      { label: 'CRRT', big: '24 h', hours: 24, color: '#ad1457', dip: false, text: '<b>Slow, all day.</b> Little by little. That is why it suits shock and brain swelling.' }
    ],
    cap: 'CRRT = continuous renal replacement therapy. The pressure lines show the idea. They are not from a real patient.',
    why: [
      { icon: 'crwater', label: 'Too much water', text: 'Wet lungs, and diuretics no longer work.' },
      { icon: 'crkplus', label: 'Potassium', text: 'Stays high, often over 6.5, even after treatment.' },
      { icon: 'cracid', label: 'Acid', text: 'pH very low, about 7.1 to 7.2 or less.' },
      { icon: 'crhead', label: 'Waste', text: 'Confusion, or pericarditis: a scratchy sound over the heart.' }
    ],
    note: 'None of these yet? The team may wait. Starting early did not save more lives.'
  };

  /* ---------- 2) types ---------- */
  D.crtypes = {
    start: 'scuf',
    letters: [
      { l: 'C', word: 'continuous', on: ['cvvh', 'cvvhd', 'cvvhdf'] }, { l: 'VV', word: 'vein to vein', on: ['cvvh', 'cvvhd', 'cvvhdf'] }, { l: 'H', word: 'hemo: blood', on: ['cvvh', 'cvvhd', 'cvvhdf'] },
      { l: 'D', word: 'dialysate: waste drifts', on: ['cvvhd', 'cvvhdf'] }, { l: 'F', word: 'filtration: water pushes', on: ['cvvh', 'cvvhdf'] }
    ],
    items: [
      { id: 'scuf', label: 'SCUF', name: 'Slow continuous ultrafiltration', moves: 'Takes off <b>water only.</b>', good: 'For the patient who is full of fluid but whose blood tests are fine. Think of a failing heart.', bags: ['waste'] },
      { id: 'cvvh', label: 'CVVH', name: 'Hemofiltration', moves: 'Water is <b>pushed</b> through the wall and <b>drags waste with it.</b> (Convection)', good: 'Takes small and middle-size waste. So much water leaves that you give most of it back as clean <b>replacement fluid</b>, straight into the blood.', bags: ['rep', 'waste'] },
      { id: 'cvvhd', label: 'CVVHD', name: 'Hemodialysis, the slow way', moves: 'Waste <b>drifts</b> from the blood into clean fluid. (Diffusion)', good: 'Good for small waste: potassium, urea, acid. The <b>dialysate</b> runs on the other side of the wall. It never mixes with the blood.', bags: ['dia', 'waste'] },
      { id: 'cvvhdf', label: 'CVVHDF', name: 'Hemodiafiltration', moves: '<b>Both:</b> waste drifts, and water drags more along.', good: 'Two clean fluids hang at the same time. More bags for you to check and change.', bags: ['dia', 'rep', 'waste'] }
    ],
    note: 'All four can also take extra water off the patient. <b>No type has been shown to save more lives.</b> The order names the type, and most units use one or two.'
  };

  /* ---------- 3) the machine ---------- */
  D.crflow = {
    steps: [
      { spot: 'cath', label: 'Catheter', text: 'A thick line with two lanes, in the neck or the groin. <b>Red takes blood out. Blue brings it back.</b> It goes to a big vein, so treat it like any central line.' },
      { spot: 'pump', label: 'Pump', text: 'Pulls the blood along, often <b>150 to 250 mL a minute.</b> It pulls, so the pressure before the pump is <b>below zero.</b>' },
      { spot: 'thin', label: 'Blood thinner', text: 'Blood wants to clot in plastic. Heparin or citrate goes in here. Some patients run with <b>none.</b>' },
      { spot: 'filter', label: 'Filter', text: 'Thousands of hollow threads. <b>Blood inside, clean fluid outside.</b> Waste and water go through the wall. Blood cells and protein stay.' },
      { spot: 'waste', label: 'Waste bag', text: 'Also called <b>effluent.</b> Used fluid plus the water you took off. It looks like urine, <b>but it isn’t:</b> clear and yellow is good, pink is not.' },
      { spot: 'trap', label: 'Air trap', text: 'Catches bubbles before the blood goes back. See air here? The machine <b>stops and clamps the line.</b>' },
      { spot: 'warmer', label: 'Warmer and home', text: 'Blood cools down outside the body. The warmer heats it, then it goes back through the <b>blue lane.</b>' }
    ],
    note: 'This is an invented machine. On yours the parts may sit in other places, and replacement fluid may go in before the filter. <b>The path is the same.</b>'
  };
  D.crthin = { items: [
    { icon: 'crnone', label: 'Nothing', text: 'Common, about <b>3 to 6 in 10 patients.</b> For the patient who bleeds or already clots badly.' },
    { icon: 'crhep', label: 'Heparin', text: 'Thins the <b>whole patient.</b> Watch for bleeding and falling platelets.' },
    { icon: 'crcit', label: 'Citrate', text: 'Works <b>only in the machine</b> by grabbing calcium. You give calcium back to the patient. <b>Two calcium samples: label them.</b>' }
  ] };

  /* ---------- 4) your job ---------- */
  D.crshift = { items: [
    { icon: 'crlist', when: 'Before', color: '#1565c0', points: ['Read the whole order: type, fluids, rates, <b>how much to take off.</b>', '<b>Two nurses, every bag:</b> potassium and bicarbonate differ. Open the seal, mix, look: clear, no leak.', 'Start point: weight, BP, temperature, labs. Both lanes flush easily.'] },
    { icon: 'crplay', when: 'First 15 minutes', color: '#ad1457', points: ['<b>BP can drop.</b> Have the plan and the pressor ready. Stay at the bed.', 'Start the pump slow, often at 100 mL a minute. Then go up.', 'Line secured, connections <b>in sight, never under the blanket.</b>'] },
    { icon: 'crclock', when: 'Every hour', color: '#2e7d32', points: ['Do the round below.', 'Do the fluid math. Chart <b>what the machine took off.</b>', 'Write the pressures next to the last hour. <b>The trend talks.</b>'] },
    { icon: 'crbag', when: 'New bag', color: '#6741d9', points: ['Same two-nurse check, against <b>today’s labs.</b> Potassium 0 is wrong once potassium is normal.', 'Hang it free on its hook. Clamps open.'] },
    { icon: 'crstop', when: 'Stopping', color: '#c2410c', points: ['Filter still open? <b>Give the blood back.</b> There is about 150 to 250 mL in the set.', 'Clotted? <b>Don’t push it back.</b> Tell the team the blood is lost.', 'Lock both lanes as ordered and label them.'] }
  ] };
  D.crround = { title: 'Your hourly round: eight looks', spots: [
    { spot: 'patient', label: 'Patient', ok: 'BP at goal, warm, awake as before.', bad: 'BP falling: tell the team, ask to pull less. Cold: warmer up, blanket on.' },
    { spot: 'cath', label: 'Catheter', ok: 'You can see it. Dressing dry, both lanes tight.', bad: 'Blood, a loose cap, or it is under the sheet.' },
    { spot: 'lines', label: 'Lines', ok: 'No kink, no clamp closed, nothing under the patient.', bad: 'Line pulls when he turns. Give it slack.' },
    { spot: 'screen', label: 'Pressures', ok: 'Close to the last hour.', bad: 'Moving one way, hour after hour. Call before it alarms.' },
    { spot: 'filter', label: 'Filter', ok: 'Even red from end to end.', bad: 'Dark streaks or clots at the top.' },
    { spot: 'trap', label: 'Air trap', ok: 'Level where it should be, no foam.', bad: 'Low level, bubbles, a clot floating.' },
    { spot: 'clean', label: 'Clean bags', ok: 'The right fluid, enough for the next hour.', bad: 'Wrong potassium, seal not open, nearly empty.' },
    { spot: 'waste', label: 'Waste bag', ok: 'Clear and yellow. Not full.', bad: 'Pink or red: think of a torn filter.' }
  ], done: '<b>Round done.</b> Now the math, then chart it.' };

  /* ---------- 5) math ---------- */
  D.crcalc = { start: { inn: 150, out: 20, goal: 100 }, clean: 2000, notes: [
    '<b>Two different numbers</b><span>The clean fluid is the <b>cleaning dose</b>, about 20 to 25 mL per kg each hour. What you take off is <b>water balance.</b></span>',
    '<b>Drips change, so does the math</b><span>New antibiotic, feeds off, more urine? Do it again. How often you must: your policy.</span>',
    '<b>Bolus for low BP?</b><span>Ask if it counts. Some units leave it out, so the machine doesn’t pull it right back off.</span>'
  ] };

  /* ---------- 6) alarms ---------- */
  D.cralarm = {
    normal: { a: -80, f: 150, r: 90, e: 40 },
    items: [
      { id: 'pull', label: 'Can’t pull', icon: 'crpull', sev: 'severe', spot: 'lines', p: { a: -250, f: 120, r: 65, e: 30 }, what: '<b>Access very negative.</b> Like sucking on a bent straw.', steps: ['<b>Look at the patient:</b> coughing, turned, leg bent?', 'Trace the <b>red</b> line. Kink? Clamp?', 'Dry patient? Check BP and say so.', 'Still there: slow the pump, flush, reposition or swap lanes, <b>per policy.</b>'] },
      { id: 'back', label: 'Can’t return', icon: 'crback', sev: 'severe', spot: 'ret', p: { a: -80, f: 360, r: 290, e: 100 }, what: '<b>Return very high.</b> The blood can’t get back in.', steps: ['Trace the <b>blue</b> line. Kink, clamp, is the patient lying on it?', 'Look for a clot in the air trap and the catheter.', 'Can’t fix it? <b>Call now.</b> Standing blood clots.'] },
      { id: 'off', label: 'Line came off', icon: 'croff', sev: 'critical', spot: 'cath', p: { a: -80, f: 80, r: 8, e: 5 }, stopped: 1, what: '<b>Return suddenly very low.</b> Blood may be running into the bed.', steps: ['<b>Pull back the sheet.</b> Look at the catheter.', 'Stop the pump. Clamp the catheter and the line.', 'Bleeding site? Press. Shout for help, check BP.'], trap: '<b>There may be no alarm at all.</b> Your eyes are the real alarm. Keep the connections in sight.' },
      { id: 'clot', label: 'Filter clotting', icon: 'crfilt', sev: 'moderate', spot: 'filter', p: { a: -80, f: 330, r: 90, e: -20 }, what: '<b>Filter pressure climbs for hours.</b> Return stays the same.', steps: ['Look for dark streaks and clots.', '<b>Call early:</b> “It’s clotting. Can I give the blood back and change the set?”', 'Never wait for the last alarm. Then the blood is lost.'] },
      { id: 'air', label: 'Air', icon: 'crair', sev: 'critical', spot: 'trap', p: { a: -80, f: 95, r: 40, e: 10 }, stopped: 1, what: '<b>The pump stops and the return clamp shuts.</b> That protects the patient.', steps: ['<b>Don’t just reset it.</b> Find the air: empty bag, loose cap, low level.', 'Clear it the way the screen shows.'], trap: '<b>Suddenly short of breath or low BP?</b> Air may be in the blood. Clamp, left side, head down, oxygen, call.' },
      { id: 'pink', label: 'Pink waste', icon: 'crwater', sev: 'critical', spot: 'waste', p: { a: -80, f: 150, r: 90, e: 40 }, stopped: 1, what: '<b>A thread in the filter may be torn.</b> The pressures can look fine.', steps: ['Stop the treatment and call.', 'Test the waste for blood, per policy.', 'Real blood? <b>New set.</b>'], trap: '<b>Give the blood back or not?</b> Hospitals differ when the filter is torn. Some say never. Know your policy.' }
    ],
    note: 'Pressures are in mmHg and are examples. <b>Normal numbers differ by machine:</b> learn the ones for yours. TMP = push across the wall. Drop = filter minus return.'
  };
  D.crclog = { items: [
    { id: 'clog', label: 'Clogged: the wall is plugged', tmp: '▲ up', drop: '↔ same', text: 'Protein sticks in the holes. <b>Blood still flows,</b> but less waste gets out.', act: '<b>You have some time.</b> Tell the team.' },
    { id: 'clot', label: 'Clotted: the threads are blocked', tmp: '▲ up', drop: '▲ up', text: 'Clots fill the threads. <b>Blood can’t get through.</b>', act: '<b>Act now,</b> while you can still give the blood back.' }
  ] };

  /* ---------- 7) watch ---------- */
  D.crtake = { items: [
    { id: 'heat', label: 'Heat', big: 'Under 35 °C', color: '#1864ab', art: '<path d="M10 4a2 2 0 0 1 4 0v9.500a4 4 0 1 1-4 0z"/><path d="M12 9v7M18 5h3M18 9h2M18 13h3"/>', text: 'In one study, up to 44 in 100 got this cold. <b>So a normal temperature can hide a fever.</b>', act: 'Warmer on, blanket on. Look for other signs of infection.' },
    { id: 'bp', label: 'Blood pressure', big: 'Too much, too fast', color: '#c92a2a', art: '<path d="M4 16a8.500 8.500 0 1 1 16 0"/><path d="M12 14l4.500-5"/><path d="M8 20h8"/>', text: 'Pulling water off too fast is the usual cause of a drop.', act: 'Tell the team early. Ask for a smaller net loss.' },
    { id: 'salt', label: 'Salts', big: 'K⁺, PO₄, Mg²⁺ fall', color: '#b35c00', art: '<path d="M4 5v13M11 5l-7 7M6.500 9.500L11 18"/><path d="M17 5v6M14 8h6M14 18h6"/>', text: 'The machine doesn’t stop at normal. <b>Low phosphate makes the breathing muscles weak.</b>', act: 'Labs often every 6 to 12 hours, per protocol. Replace as ordered.' },
    { id: 'drug', label: 'Drugs', big: 'Washed out', color: '#6741d9', art: '<rect x="2" y="8.500" width="20" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.700 8.700l4.600 6.600"/>', text: 'Many antibiotics leave with the waste. The dose is set for a machine that runs.', act: 'Machine off for hours? <b>Tell pharmacy.</b>' },
    { id: 'blood', label: 'Blood', big: '150 to 250 mL', color: '#a61e4d', art: '<path d="M12 3s6 6.600 6 11a6 6 0 0 1-12 0c0-4.400 6-11 6-11z"/><path d="M9 14.500a3 3 0 0 0 3 3"/>', text: 'That much is always outside the body. <b>A clotted set can take it all.</b>', act: 'Watch the hemoglobin. Give the blood back in time.' },
    { id: 'move', label: 'Movement', big: 'Turn. Sit. Move.', color: '#2b8a3e', art: '<circle cx="13" cy="4.500" r="2"/><path d="M12 8l-3 5 4 2v6M9 13l-3 5M12.500 9.500L16 12h3"/>', text: 'CRRT is no reason to lie still. In a small study moving was safe, with groin lines too.', act: 'One person does nothing but guard the lines.' }
  ] };

  /* ---------- 8) quick check ---------- */
  D.crquiz = { title: 'ICU Training · CRRT quick check', items: [
    { tag: 'Whose water is it?', q: 'Mr. B is on CVVHDF: dialysate 1,000 mL/h and replacement 1,000 mL/h. This hour he got 140 mL of drips and feeds and made 10 mL of urine. The waste bag filled by 2,180 mL. The order is a net loss of 50 mL/h. What is true?', point: 'Waste bag minus clean fluid = what the machine took from the patient.', options: [
      { text: 'He lost 2,180 mL this hour, so stop the fluid removal and call', why: 'Of that, 2,000 mL is clean fluid that ran in from your own bags. It was never his.' },
      { text: 'The machine took 180 mL, so he is 180 mL down and over the goal', why: 'The 180 is right, but 140 mL went in and 10 mL left as urine. You have to count those too.' },
      { text: 'The machine took 180 mL, he is 50 mL down, and the goal is met', ok: 1, why: '2,180 − 2,000 = 180 taken off. Then 140 in − 10 urine − 180 = 50 mL down. That is the order.' },
      { text: 'The machine took 50 mL, and the other 2,130 mL is clean fluid', why: '50 mL is the net result for the patient. The machine had to take more to reach it, because fluid kept going in.' }] },
    { tag: 'Quiet machine', q: 'Mrs. A was cold, so a warm blanket covers her up to the chin. In 10 minutes her BP went from 112/62 to 78/40, HR 128. CRRT is running with no alarm. The return pressure was 95 and is now 24. She is on norepinephrine. What do you do first?', point: 'No alarm does not mean no leak. Look at the catheter.', options: [
      { text: 'Lift the blanket and look at the catheter and both connections', ok: 1, why: 'A falling return pressure with a falling BP means a line may be off and she is bleeding under the blanket. It takes two seconds to see, and nothing else works until it is fixed.' },
      { text: 'Turn up the norepinephrine and repeat the BP in 5 minutes', why: 'A pressor can hide a bleed for a few minutes. At 150 to 250 mL a minute through the pump, she does not have 5 minutes.' },
      { text: 'Set the fluid removal to zero, since CRRT often drops the BP', why: 'It often does, but slowly. That would not make the return pressure fall from 95 to 24.' },
      { text: 'Call the provider and report the low BP and the fast heart rate', why: 'You will call. But the report needs the cause, and the clamp comes before the phone.' }] },
    { tag: 'No fever', q: 'Mr. T is on day 3 of CRRT for septic shock and was getting better. Tonight his norepinephrine went from 4 to 12 mcg/min, HR is 118, and he is newly confused. Temperature 36.2 °C (97.2 °F). A colleague says, “At least he has no fever.” What is the best next step?', point: 'On CRRT, a normal temperature proves nothing.', options: [
      { text: 'Turn the blood warmer up and check the temperature again in an hour', why: 'That treats the number, not the patient. An hour is a long time in new sepsis.' },
      { text: 'Lower the fluid removal, because he is getting dry', why: 'Worth checking, but dryness alone does not explain new confusion with a threefold pressor dose. This guess can hide the infection.' },
      { text: 'Keep watching, since an infection would show a temperature by now', why: 'The circuit cools the blood all the time. The fever can be there and never show.' },
      { text: 'Report a possible new infection, check the catheter site, ask about cultures', ok: 1, why: 'More pressor, fast heart, new confusion: that is sepsis until shown otherwise. His dialysis catheter is one likely source.' }] },
    { tag: 'Before the scan', q: 'Over 4 hours the filter pressure went from 150 to 320. Return pressure is steady at 90, and access is steady at −85. You see dark streaks at the top of the filter. No alarm yet. He leaves for CT in 40 minutes. What is the best plan?', point: 'Filter up, return steady, dark streaks: give the blood back while you can.', options: [
      { text: 'Reposition the catheter and swap the red and blue lanes', why: 'That is for an access problem. Access pressure has not moved. The trouble is in the filter.' },
      { text: 'Call now, and plan to give the blood back and end this set before CT', ok: 1, why: 'The filter is clotting. Now you can still return his blood. Start with a new set after the scan.' },
      { text: 'Keep it running until the machine shows the clotting alarm, then stop', why: 'By then the filter may be blocked, and the blood in the set is lost.' },
      { text: 'Pull more fluid now, to make up for the time he will be off', why: 'More pull thickens the blood in the filter. It will clot sooner.' }] }
  ] };

  D.refs = {
    list: [
      'Neyra JA, Yessayan L, Thompson Bastin ML, Wille KM, Tolwani AJ. How to prescribe and troubleshoot continuous renal replacement therapy: a case-based review. Kidney360. 2021;2(2):371-384. doi:10.34067/KID.0004912020',
      'Verma S, Palevsky PM. Prescribing continuous kidney replacement therapy in acute kidney injury: a narrative review. Kidney Med. 2021;3(5):827-836.',
      'Tandukar S, Palevsky PM. Continuous renal replacement therapy: who, when, why, and how. Chest. 2019;155(3):626-638.',
      'Gautam SC, Lim J, Jaar BG. Complications associated with continuous RRT. Kidney360. 2022;3(11):1980-1990.',
      'Wang YT, Haines TP, Ritchie P, et al. Early mobilization on continuous renal replacement therapy is safe and may improve filter life. Crit Care. 2014;18:R161. doi:10.1186/cc14001',
      'Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO clinical practice guideline for acute kidney injury. Kidney Int Suppl. 2012;2:1-138.',
      'Zarbock A, et al. Effect of regional citrate anticoagulation vs systemic heparin anticoagulation during continuous kidney replacement therapy (RICH). JAMA. 2020;324(16):1629-1639.',
      'Hospital nursing guides: Hamad Medical Corporation, CG 21006 (pressures, fluid removal, labs). WA Country Health Service, Bunbury Hospital, June 2024 (starting, returning blood). NHS Highland ICU learning resource, 2019 (alarms, clotting).',
      'American Nurse. Continuous renal replacement therapy: dialysis for critically ill patients.',
      'US prescribing information for a two-chamber bicarbonate CRRT solution, 2023 (mixing and checks).'
    ],
    note: 'What was checked: long extracts of these sources, in December 2026. KDIGO 2012 and the RICH trial were taken from the reviews and from the AKI lesson on this site, not reopened. Usual teaching, not confirmed in a primary source: the position for an air embolism, and that a line can come off without an alarm. Where sources differ: normal pressures (they depend on the machine), how often to redo the fluid math, and whether to return the blood when the filter is torn.',
    disclaimer: 'For education only. The machine, the pressures in the pictures and the patients are invented. Always follow provider orders, your unit\'s CRRT policy and the instructions of your own machine, and get checked off before you run it.'
  };

  window.SHOCK_DATA = D;
})();
