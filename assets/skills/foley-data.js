/*
 * Foley catheter and urine output — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags, case)
 * + LinesUI apcheck (assets/skills/lines.js) + CvcUI cltrouble (assets/skills/cvc.js) + NgtUI ngtabs, ngdecide (assets/skills/ngt.js)
 * + FoleyUI (assets/skills/foley.js). Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or secondary copy only, [T] = usual teaching, no source text found.
 * Only Chrouser 2024 (PMC11252892) was read, main text and tables, without its supplement. cdc.gov was not reachable, so every other source below is [S]. The page says so.
 *  - Reasons for a catheter: retention or outlet obstruction, exact urine output in the critically ill, only when needed around surgery and out preferably within 24 h,
 *    never for incontinence or instead of nursing care: CDC/HICPAC 2009 and a state summary of its Table 2 [S]. Needed only if urine cannot be measured another way,
 *    hourly urine when it guides treatment, ICU bed alone is not a reason: Ann Arbor criteria 2015 news and AHRQ guide [S]. Fall risk is not a reason: hospital policies [S].
 *    Open sacral wound with incontinence and end-of-life comfort: usual list items, the original table text was not seen [T].
 *  - Reminders and stop orders: 53% fewer CAUTIs (rate ratio 0.47, 11 studies): Meddings 2014 [S].
 *  - Asepsis, closed system, no kinks, bag below the bladder and off the floor, spigot not touching the jug, separate clean jug per patient, no antiseptic meatal
 *    cleaning while it is in, routine hygiene, no changes at fixed intervals (change for infection, blockage, broken system), after a break, disconnection or leak replace catheter and system with
 *    aseptic technique and sterile equipment (III.A.1, category IB): CDC 2009 [S].
 *    Fresh sample from the needleless port, port disinfected first: hospital copy of CDC text and SHEA 2022 extract [S].
 *  - No routine antibiotics, no screening for bacteria without symptoms, no routine changes: SHEA/IDSA/APIC 2022 [S]. Antiseptic vs saline before insertion: unresolved there [S].
 *  - Cloudy or smelly urine alone: no culture, no antibiotics: IDSA 2010 (A-III) [S].
 *  - CAUTI = in for more than 2 calendar days, fever > 38 C (100.4 F) or low belly / flank pain, positive culture: NHSN 2025-2026 [S]. No colony count on the page (not confirmed).
 *  - Insertion: men to the hub before inflating, stop at real resistance, no catheter with suspected urethral injury, gel can block the holes, a flush may help,
 *    foreskin back or paraphimosis, coude tip for a large prostate: Merck/MSD Manual [S]. Women: 2-3 inches more after urine; pain on inflation = water out, advance; no pre-inflation: OpenRN [S].
 *    Wrong opening: leave it as a marker, new sterile catheter: NDSU, UCSF, OpenRN chapter [S] (Merck: discard and use a new one [S]). Urine can appear even when it is in the vagina: case report 2025 [S].
 *    5 mL balloon takes 9-10 mL sterile water, not saline: Bard and Medline teaching sheets; 30 mL balloon about 35 mL: Queen's University [S]. Usual adult size 14-16 Fr: several guides [S].
 *    Urethra about 20 cm (men) and 4 cm (women), 1-inch border of a sterile field: general anatomy and teaching [T]. Spinal cord injury: balloon in the urethra goes unnoticed: Vaidyanathan 2016 [S].
 *  - Urine colors: MSD table, CMAJ purple bag reports, AJGP [S]. Dipstick blood without red cells = myoglobin or hemoglobin: AMBOSS, AAFP 2002 [S].
 *  - KDIGO 2012 urine criteria: 1 = < 0.5 mL/kg/h for 6-12 h; 2 = < 0.5 for 12 h or more; 3 = < 0.3 for 24 h or more, or none for 12 h or more: tables in several articles, Merck [S].
 *    Urine > 250-300 mL/h for 2-3 h = call: same as assets/endo/di-data.js.
 *    Irrigation tab: "low" note under 40 mL/h true urine = 0.5 mL/kg/h at 80 kg (page arithmetic, no weight slider there).
 *  - Irrigation: true urine = drained - irrigation in: NSW ACI [S]. Clots block outflow and the bladder swells: secondary sources [S]. Stop the flow first when nothing drains: [T].
 *  - Will not deflate: tip in the bladder, reseat the syringe, gentle pull only (hard pull collapses the channel), no overfilling: Bard, AAFP 2000 [S]. Never cut: NDSU quiz item [S], usual teaching.
 *  - Pulled out with the balloon up: check the balloon is whole, watch for bleeding (a case went into shock): StatPearls and a 2025 case report [S]. No blind new catheter: [T].
 *  - Leaking: block, spasm, constipation; a bigger tube irritates more: UroToday, MedlinePlus, secondary summary [S].
 *  - Bladder scan: act at 300 mL or more with symptoms, 500 mL or more without; scan at any time with symptoms, from 3 h without. With symptoms: straight cath fits
 *    from 300, Foley uncertain at 300-399 and fits from 400. Without: both fit from 500, none under 400. Lower volumes: straight cath preferred. Ratings made in 2015: Chrouser 2024, Table 1-2 [F].
 *    Local rules differ (scan at 4-6 h; 300 mL for all at one hospital) [S]. Emptying fast is as safe as slowly: meta-analysis 2022 [S].
 *  - Autonomic dysreflexia: T6 or above, sit up, loosen, check the whole catheter line, 10-15 mL body-warm saline, stop if it does not come back, replace; SBP 150: PVA guideline
 *    2020 as copied by KITE, UAMS [S]; same as assets/shock/distributive-data.js. About 85% bladder: search extract [S].
 *  - Case and quiz arithmetic: 126 / 70 / 6 = 0.30; 70 x 0.5 = 35; 180 / 90 / 6 = 0.33; 3,250 - 2,800 = 450. Checked by script.
 * Test-plan wording in D.exam is quoted verbatim from assets/site/curriculum.js. Fictional patients. Teaching values only.
 */
(function () {
  'use strict';
  var D = {};
  var TXR = '../hematology/transfusion-reactions.html', DI = '../endocrine/diabetes-insipidus.html', TRAUMA = '../gastrointestinal/acute-abdominal-trauma.html', PAD = 'sedation-pain-delirium.html', SCI = '../shock/distributive.html#neurogenic';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Foley' }],
    end: 'Done with the Foley?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Central line care', href: 'central-line-care.html', icon: 'syringe' },
      { label: 'Related: Diabetes insipidus', href: DI, icon: 'droplets' }
    ]
  };

  D.page = {
    title: 'Foley Catheter and Urine Output',
    lead: 'Only if needed. In clean. Out early. And read what the urine tells you.',
    eyebrow: 'Nursing skills · Kidney and bladder',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#6b4e00', '#e0a800'],
    chips: ['Ask every day: still needed?', 'Hub first, then balloon', 'Goal ≥ 0.5 mL/kg/h', 'Sudden zero? Check the tube'],
    sections: [
      { id: 'need', nav: 'Needed?', title: 'Does this patient need it?', components: ['ngtabs@needTabs', 'ngdecide@needGame', 'points@alts'] },
      { id: 'put', nav: 'Put it in', title: 'Put it in', components: ['ngtabs@putTabs', 'foorder', 'fofind@field', 'foanat', 'points@stops'] },
      { id: 'bed', nav: 'CAUTI risks', title: 'Find the CAUTI risks', sub: 'Seven faults in two beds. Tap to find and fix.', components: ['fofind@beds'] },
      { id: 'color', nav: 'Urine color', title: 'Read the urine', sub: 'Tap a bag.', components: ['fourine'] },
      { id: 'output', nav: 'Output lab', title: 'Output lab', components: ['ngtabs@outTabs', 'focalc', 'fopat', 'focbi'] },
      { id: 'trouble', nav: 'Fix it', title: 'Seven problems', components: ['cltrouble'] },
      { id: 'out', nav: 'Take it out', title: 'Care for it, take it out', components: ['ngtabs@remTabs', 'apcheck', 'fovoid', 'points@cauti'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: '“Urine is zero. Give a bolus?”', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) needed? ---------- */
  D.needTabs = { tabs: [{ label: 'You decide', icon: 'hand', show: ['ngdecide@needGame'] }, { label: 'What else works?', icon: 'fourinal', show: ['points@alts'] }] };
  D.needGame = { title: 'Foley, or something else?', a: { label: 'Foley fits', icon: 'check' }, b: { label: 'Something else', icon: 'refresh' }, items: [
    { cue: 'Septic shock. Norepinephrine is going up. The team changes treatment on his <b>hourly urine</b>.', ans: 'a', why: 'Very sick, and every hour counts. Ask again tomorrow.' },
    { cue: 'ICU bed, but stable. Off pressors. Wets the bed at times. Skin is fine.', ans: 'b', why: '<b>An ICU bed is not a reason.</b> External catheter, or weigh the pads.' },
    { cue: 'He can’t pee and he is in pain. Big prostate. Bladder scan: <b>900 mL</b>.', ans: 'a', why: 'The way out is blocked. He needs it drained now. The order may be a Foley or one straight cath.' },
    { cue: 'Awake, on furosemide, pees every hour. Asks for the bedpan all the time.', ans: 'b', why: 'A diuretic is not a reason. Urinal, commode or external catheter, and measure it.' },
    { cue: 'Deep open wound on the tailbone. Urine soaks it. An external catheter keeps falling off.', ans: 'a', why: 'The wound can’t heal wet, and the gentler option failed.' },
    { cue: 'High fall risk. Gets up at night to pee.', ans: 'b', why: 'A Foley ties him to the bed and he can trip on it. Offer the toilet on a schedule.' },
    { cue: 'She is dying. Every wet sheet change hurts. She <b>asks</b> for a catheter.', ans: 'a', why: 'Comfort at the end of life is a good reason.' },
    { cue: 'Morning after a hip repair. Stands with help. The Foley from surgery is still in.', ans: 'b', why: '<b>Out, best within 24 hours</b> of surgery, unless there is a reason to keep it.' }
  ], done: '<b>Say the reason out loud every day.</b> No reason? It comes out.' };
  D.alts = { items: [
    { icon: 'fosheath', label: 'External', sev: 'normal', text: '<b>Sheath for men, soft wick for women.</b> For urine that leaks. Look at the skin under it every shift. It does <b>not</b> empty a full bladder.' },
    { icon: 'foscan', label: 'Bladder scan', sev: 'info', text: '<b>Look before you put anything in.</b> No urine is not always a full bladder. An empty bladder needs no tube.' },
    { icon: 'fostraight', label: 'Straight cath', sev: 'info', text: '<b>In, drain, out.</b> Often better than a Foley for retention. It may need repeating.' },
    { icon: 'fourinal', label: 'Urinal, commode', sev: 'normal', text: 'Offer it <b>on a schedule</b>, every 2 hours for example. Measure in the urinal or a toilet hat.' },
    { icon: 'foscale', label: 'Weigh the pads', sev: 'normal', text: '<b>1 gram = about 1 mL.</b> Wet pad minus dry pad.' },
    { icon: 'clock', label: 'Ask daily', sev: 'moderate', text: '<b>Many hospitals let nurses remove it by protocol.</b> Reminders and stop orders cut infections by about half. <b>Ask first</b> after urology or pelvic surgery, a hard insertion, clots or retention.' }
  ] };

  /* ---------- 2) put it in ---------- */
  D.putTabs = { tabs: [
    { label: 'In order', icon: 'list', show: ['foorder'] }, { label: 'Sterile?', icon: 'search', show: ['fofind@field'] },
    { label: 'Inside view', icon: 'fobladder', show: ['foanat'] }, { label: 'Stop signs', icon: 'block', show: ['points@stops'] }] };
  D.foorder = { title: 'Eight steps', prompt: 'Tap what comes <b>next</b>.', items: [
    { t: 'Order, reason, allergies, consent', d: 'latex? iodine? Bring a helper and a light', no: 'You have not checked that this patient should get one.' },
    { t: 'Wash with soap and water, find the opening', d: 'then gloves off, clean your hands', no: 'Wash and look first, with clean gloves. Hunting for the opening later costs you the sterile hand.' },
    { t: 'Open the kit, sterile gloves on', d: 'drapes down, hands stay above the waist', no: 'The skin is not washed yet.' },
    { t: 'Gel on the tip, water syringe on the port', d: 'no test inflation unless the maker says so', no: 'You need sterile gloves before you touch these.' },
    { t: 'One hand holds the skin, the other cleans', d: 'the holding hand is now dirty: it stays there', no: 'Get everything ready first. After this you have only one sterile hand.' },
    { t: 'Slide it in slowly until urine flows', d: 'then further: see “Inside view”', no: 'Clean the opening first.' },
    { t: 'Fill the balloon with all of the water', d: 'then pull back gently until it stops', no: 'The balloon only opens safely inside the bladder.' },
    { t: 'Fix it to the thigh, hang the bag low', d: 'chart date, size, balloon mL, urine, reason', no: 'It is not held in place yet.' }
  ], done: '<b>Done.</b> Sterile touch lost at any point? <b>New kit.</b> Usual adult size: 14–16 Fr, the smallest that drains well.' };
  D.field = { title: 'Is this field still sterile?', word: 'breaks found', scenes: [
    { id: 'field', label: 'Sterile field', cue: 'Four things are wrong. Tap them.', faults: [
      { id: 'edge', spot: 'yellow pack', label: 'Pack on the edge', why: 'The outer <b>1 inch</b> counts as not sterile. Get a new one.' },
      { id: 'wet', spot: 'dark patch on the drape', label: 'Wet drape', why: 'Germs travel through wet paper. New field.' },
      { id: 'tip', spot: 'catheter tip', label: 'Tip off the table', why: 'It hung below the field and may have touched the bed or skin. New catheter.' },
      { id: 'arm', spot: 'arm over the field', label: 'Bare arm over the field', why: 'Skin flakes fall. Walk around, don’t reach over.' }],
      ok: [{ id: 'gel', spot: 'gel packet', label: 'Gel: fine', why: 'Inside the tray, dry.' }, { id: 'syr', spot: 'water syringe', label: 'Syringe: fine', why: 'Inside the tray, with sterile water.' }] }
  ], done: '<b>Not sure? Treat it as not sterile.</b> A new kit costs less than an infection.' };
  D.foanat = { title: 'See where the balloon is', slider: 'Slide the catheter', btn: { on: 'Fill the balloon now', off: 'Take the water out', wait: 'Balloon: slide it in first' }, views: [
    { id: 'm', label: 'Man', say: {
      start: 'Hold the penis up: it straightens the first curve. Slide it in.',
      mid: 'The whole way is about 20 cm. A tight spot at the sphincter? Pause, slow breath, steady light pressure. <b>Never force.</b>',
      urine: '<b>Urine! Not done yet.</b> The balloon still sits in the prostate. Keep going.',
      deep: '<b>At the hub, urine flowing.</b> Now fill the balloon. No urine? Don’t fill it. Gel may block the holes: flush per policy.',
      bad: '<b>Balloon in the urethra.</b> Pain, bleeding, a tear. Take all the water out, then go deeper.',
      good: '<b>Right.</b> It rests on the bladder neck. Put the foreskin back.' },
      facts: [['Go in', '<b>All the way to the hub (Y)</b>'], ['After', '<b>Foreskin back over the tip.</b> Left behind, it swells and cuts off blood (paraphimosis).'], ['Big prostate', 'Curved (coudé) tip, by trained staff, per policy']] },
    { id: 'f', label: 'Woman', say: {
      start: 'Good light, a helper for the legs. Slide it in.',
      mid: 'Short way: about 4 cm.',
      urine: '<b>Urine! Go a bit further.</b> The balloon is still in the urethra.',
      deep: '<b>2–3 inches past the first urine.</b> Now fill the balloon.',
      bad: '<b>Balloon in the urethra.</b> Pain and damage. Take the water out, go deeper.',
      good: '<b>Right.</b> Pulled back gently, it rests on the bladder neck.' },
      facts: [['Go in', '<b>Until urine, then 2–3 inches more</b>'], ['Where', 'A small slit in front of the vagina. In older women it may sit further back.'], ['Can’t see it?', 'Knees bent and out, or on her side']] },
    { id: 'w', label: 'Wrong opening', say: {
      start: 'It looks right from outside. Slide it in.',
      mid: 'It slides easily. No urine.',
      urine: '', bad: '', good: '',
      deep: '<b>It is in the vagina.</b> Leave it there as a marker. New kit, new catheter, aim <b>in front</b> of it. Then take the first one out.' },
      facts: [['Clue', 'No urine, no resistance'], ['Never', 'Reuse the same catheter']] }
  ], note: 'Simple teaching drawings, not to scale. <b>Water, not saline</b> (saline can crystallize). A 5 mL balloon usually takes <b>10 mL</b>, a 30 mL balloon about 35. Read the label.' };
  D.stops = { items: [
    { icon: 'drop', label: 'Blood at the opening', sev: 'critical', text: '<b>After a fall, crash or pelvic fracture: no catheter.</b> The urethra may be torn. Call. A contrast X-ray usually comes first. See <a href="' + TRAUMA + '">Abdominal trauma</a>.' },
    { icon: 'block', label: 'It won’t pass', sev: 'severe', text: '<b>Stop. Don’t push.</b> Force makes a false path. One calm retry at most, then call for a trained person or urology.' },
    { icon: 'foballoon', label: 'Pain with balloon', sev: 'critical', text: '<b>Stop, take the water out, go deeper.</b> Still pain? Take it out and call. <b>Spinal cord injury: they may not feel it.</b>' },
    { icon: 'search', label: 'No urine', sev: 'severe', text: '<b>Don’t fill the balloon.</b> Gel plug? Empty bladder? Wrong opening? Wait, scan, flush per policy.' },
    { icon: 'virus', label: 'Touched something', sev: 'moderate', text: 'Tip touched skin, sheet or the wrong opening? <b>New catheter.</b>' },
    { icon: 'scalpel', label: 'Recent surgery', sev: 'severe', text: 'New prostate, bladder or urethra surgery? <b>Ask the surgeon.</b> Never replace it on your own.' }
  ] };

  /* ---------- 3) CAUTI risks ---------- */
  D.beds = { word: 'fixed', scenes: [
    { id: 'bedA', label: 'Bed 4', cue: '<b>Mr. A, just back from CT.</b> What is wrong?', faults: [
      { id: 'onbed', spot: 'urine bag', label: 'Bag on the bed', why: 'Old urine runs back into the bladder. <b>Always below the bladder</b>, on the bed frame. Empty it before a trip.' },
      { id: 'open', spot: 'where the tubes join', label: 'Open junction', why: 'Germs walk in. Don’t just push it back: <b>replace the catheter and system</b> with sterile technique, per policy.' },
      { id: 'free', spot: 'thigh', label: 'Not secured', why: 'Every pull rubs and tears. <b>Fix it to the thigh with some slack.</b>' }],
      ok: [{ id: 'head', spot: 'head of the bed', label: 'Head up: fine', why: 'Nothing to fix here.' }, { id: 'rail', spot: 'bed frame', label: 'Frame: fine', why: 'The bag belongs here.' }] },
    { id: 'bedB', label: 'Bed 5', cue: '<b>Mr. B, end of night shift.</b> What is wrong?', faults: [
      { id: 'floor', spot: 'bottom of the urine bag', label: 'Bag on the floor', why: 'The floor is dirty. Hang it higher, still below the bladder. <b>Look again when the bed goes down.</b>' },
      { id: 'loop', spot: 'hanging tube', label: 'Hanging loop', why: 'Urine stands in the loop and backs up. <b>Straight downhill to the bag.</b>' },
      { id: 'full', spot: 'level in the bag', label: 'Bag is full', why: 'Heavy, pulls, and urine backs up. <b>Empty at about two-thirds</b>, and before moving him.' },
      { id: 'spig', spot: 'drain spout and jug', label: 'Spout in the jug', why: 'The spout must <b>not touch</b> the jug. One clean jug per patient. Clean the spout and clip it back.' }],
      ok: [{ id: 'strap', spot: 'thigh', label: 'Secured: fine', why: 'Good, with some slack.' }, { id: 'head', spot: 'head of the bed', label: 'Head up: fine', why: 'Nothing to fix here.' }] }
  ], done: '<b>Trace it every time you enter: thigh, tube, bag, spout.</b> Closed, downhill, off the floor.' };

  /* ---------- 4) urine colors ---------- */
  D.fourine = { start: 2, cards: [
    { name: 'Clear as water', color: '#eef7fd', sev: 'moderate', tag: 'count it', think: 'Lots of fluid, a diuretic, high glucose, or diabetes insipidus.', act: 'Look at the mL. <b>Over 250–300 mL/h for 2–3 hours: call.</b> Check Na⁺ and glucose. See <a href="' + DI + '">Diabetes insipidus</a>.' },
    { name: 'Dark amber', color: '#d98a00', sev: 'moderate', tag: 'too little water?', think: 'Dry. The kidney is saving water. Yellow eyes too? Think liver.', act: 'BP, HR, intake, mL/kg/h. Low for hours? Call.' },
    { name: 'Tea or cola', color: '#5a2d0c', sev: 'critical', tag: 'call now', think: '<b>Broken muscle</b> (rhabdo: crush, long time on the floor, seizures), <b>broken red cells</b>, old blood, or liver.', act: '<b>Blood running? Stop it.</b> See <a href="' + TXR + '">Transfusion reactions</a>. High-dose propofol? See <a href="' + PAD + '">propofol syndrome</a>. Expect CK, K⁺, creatinine, urine test. <b>Clue: the strip says blood, the lab sees no red cells.</b>' },
    { name: 'Red, clots', color: '#c9252d', kind: 'clot', sev: 'severe', tag: 'call', think: 'Injury, a pull on the tube, surgery, stones, blood thinners. A little pink right after placement can happen.', act: 'Does it still drain? <b>Clots block it.</b> BP, HR, Hgb, blood thinners. Bright or thick: call now.' },
    { name: 'Milky, cloudy', color: '#e3d6a4', kind: 'cloud', sev: 'info', tag: 'look at the patient', think: 'Sediment, crystals, pus or mucus.', act: '<b>Cloudy or smelly alone is not an infection.</b> No fever, no pain: no culture, no antibiotics. Keep it flowing.' },
    { name: 'Orange', color: '#f0660a', sev: 'info', tag: 'read the meds', think: 'Phenazopyridine or rifampin. Or very strong urine.', act: 'Check the med list. Tell the patient it is expected. Phenazopyridine can fool a urine strip.' },
    { name: 'Green, blue', color: '#2c9c86', sev: 'info', tag: 'read the meds', think: 'Propofol or methylene blue. Sometimes an infection with <i>Pseudomonas</i>.', act: 'On the drug and looks well? Chart it, tell the team. <b>Fever too? Call.</b>' },
    { name: 'Purple bag', color: '#e8b93a', kind: 'bag', sev: 'info', tag: 'usually harmless', think: 'Bacteria stain the <b>plastic</b>. The urine itself is often yellow. Long-term catheter, constipation.', act: 'Look for fever or pain. Treat constipation. Ask if the catheter can come out or be changed.' }
  ] };

  /* ---------- 5) output lab ---------- */
  D.outTabs = { tabs: [{ label: 'mL/kg/h', icon: 'gauge', show: ['focalc'] }, { label: 'Zero, low, flood', icon: 'drop', show: ['fopat'] }, { label: 'Irrigation math', icon: 'droplets', show: ['focbi'] }] };
  D.focalc = { title: 'Is it enough?', wt: [40, 160, 80], ml: [0, 2400, 240], hrs: [1, 24, 6], high: 250, texts: {
    zero: '<b>Nothing at all.</b> First rule out a kink, a clot or a full bladder. Then call.',
    soon: '<b>Low: under 0.5.</b> Under 6 hours is not a kidney injury stage yet. Check the tube, look at BP, and call early.',
    s1: '<b>AKI stage 1 by urine:</b> under 0.5 for 6 hours or more. Tube open, bladder empty? Call: BP, fluids, drugs that hurt the kidney.',
    s2: '<b>AKI stage 2 by urine:</b> under 0.5 for 12 hours or more. Check the tube, scan, and call now.',
    s3: '<b>AKI stage 3 by urine:</b> under 0.3 for 24 hours, or nothing for 12. Check the tube, scan, and call now. Check K⁺.',
    ok: '<b>0.5 or more: enough for most adults.</b> Keep watching the trend.',
    high: '<b>A lot: over 250 mL/h.</b> Diuretic? High glucose? <b>2–3 hours or more like this: call.</b> See <a href="' + DI + '">Diabetes insipidus</a>.' },
    note: 'mL ÷ kg ÷ hours. KDIGO stages also use creatinine: the worse one counts. Very large body? Ask which weight your unit uses. A diuretic can hide a sick kidney.' };
  D.fopat = { goal: 40, who: '0.5 mL/kg/h for an 80 kg patient = 40 mL/h', items: [
    { id: 'zero', label: 'Sudden zero', sev: 'severe', bars: [55, 60, 50, 0, 0], lead: '<b>Kidneys rarely stop in one hour. Tubes do.</b>', steps: ['<b>Trace the tube:</b> kink, clamp, leg on it, loop, full bag', '<b>Bladder scan.</b> Full = blocked. Empty = go to step 4', '<b>Blocked?</b> Gentle sterile flush, per order or policy. No return? Don’t push more in: change it or call', '<b>Empty bladder?</b> Now think shock or kidney. Call'] },
    { id: 'low', label: 'Slow fall', sev: 'critical', bars: [60, 45, 32, 22, 14], lead: '<b>This looks like the patient, not the tube.</b> Check the tube fast anyway.', steps: ['<b>BP, MAP, HR, skin, lactate:</b> is he in shock?', '<b>Bleeding? Dry? Weak heart? Tight belly?</b>', '<b>Call before hour 6.</b> Give mL/h, mL/kg/h and the trend', 'Ask about fluids or a pressor, and kidney-toxic drugs (NSAIDs, contrast, some antibiotics)'] },
    { id: 'flood', label: 'Too much', sev: 'moderate', bars: [90, 180, 300, 340, 360], lead: '<b>The danger is losing water and salt too fast.</b>', steps: ['<b>Why?</b> Diuretic, mannitol, high glucose, extra fluid, a blockage just relieved', '<b>Head injury or pituitary surgery?</b> Think <a href="' + DI + '">diabetes insipidus</a>', '<b>Check</b> Na⁺, K⁺, glucose, BP, thirst', 'Call when over 250–300 mL/h for 2–3 hours'] }
  ] };
  D.focbi = { title: '3-way catheter: what is real urine?', start: { in: 3000, out: 3400, h: 4 }, texts: {
    neg: '<b>{n} mL did not come back.</b> It may be stuck in the bladder behind a clot. <b>Stop the irrigation.</b> Check for a kink, feel the belly, scan. Flush by hand only if ordered. Call now.',
    zero: '<b>No urine of his own.</b> Check the flow, scan, then look at BP and kidneys.',
    low: '<b>Low for most adults.</b> Check for clots, then work out mL/kg/h.',
    ok: '<b>Draining.</b> Chart irrigation in, total out and true urine.' },
    note: 'Speed: as ordered, usually fast enough to keep it light pink. Empty the bag often: it fills fast. <b>Belly pain + less coming out = clot retention</b> until proven otherwise.' };

  /* ---------- 6) seven problems ---------- */
  D.cltrouble = { items: [
    { label: 'No urine', icon: 'x', sev: 'severe', cue: 'It was 60 mL/h. Now <b>0 mL for 2 hours</b>. Mr. C is restless. BP 128/74.', options: [
      { text: 'Ask for a fluid bolus right now', why: 'BP is fine and it stopped at once. Check the tube first.' },
      { text: 'Trace the tube, then scan the bladder', ok: true, why: 'Kink, clamp, leg, loop, full bag. The scan tells you: blocked or empty.' },
      { text: 'Chart zero and recheck next shift', why: 'A full bladder hurts and can be injured.' }],
      then: ['Full bladder: sterile flush per order or policy, or change it', 'Empty bladder: BP, shock, kidneys. Call'] },
    { label: 'Leaking', icon: 'foleak', sev: 'moderate', cue: 'Urine runs <b>around</b> the catheter. The sheet is wet.', options: [
      { text: 'Change to a much bigger catheter', why: 'Bigger irritates more and can leak more.' },
      { text: 'Add water to the balloon until it stops', why: 'A bigger balloon means more spasm. Overfilling can burst it.' },
      { text: 'Look for a block, then for spasm', ok: true, why: 'Urine takes the easy way out when the tube is blocked or the bladder squeezes.' }],
      then: ['Constipated? Treat it: stool presses on the bladder', 'Clean and protect the skin', 'Still leaking? Is it still needed? Ask about a change'] },
    { label: 'Spasm', icon: 'bolt', sev: 'moderate', cue: 'Cramps low in the belly. “I have to pee!” The catheter <b>is</b> in.', options: [
      { text: 'Check that it drains and does not pull', ok: true, why: 'A block or a tight tube is the first cause to fix.' },
      { text: 'Tell her it is normal and will pass', why: 'It may be a full bladder.' },
      { text: 'Push the catheter further in to stop it', why: 'It can bring germs in and irritate more.' }],
      then: ['Constipation? Infection signs?', 'Ask about a spasm drug. <b>Careful:</b> many dry the mouth and can confuse older patients'] },
    { label: 'Pain on filling', icon: 'foballoon', sev: 'critical', cue: 'You fill the balloon. After 3 mL he yells and it feels stiff.', options: [
      { text: 'Finish quickly, then give pain medicine', why: 'The balloon would tear the urethra.' },
      { text: 'Leave 3 mL in and tape it well', why: 'It is in the wrong place, and it will fall out.' },
      { text: 'Stop, take the water out, go deeper', ok: true, why: 'The balloon is likely in the urethra or prostate.' }],
      then: ['To the hub, see urine, try again slowly', 'Still pain or blood? Out, and call'] },
    { label: 'Blood clots', icon: 'clot', sev: 'critical', cue: 'After prostate surgery, irrigation running. Clots, belly tight, <b>almost nothing drains</b>.', options: [
      { text: 'Turn the irrigation up to wash them out', why: 'Nothing gets out, so the bladder stretches more.' },
      { text: 'Stop the irrigation and call the team', ok: true, why: 'Fluid goes in but not out. That is clot retention.' },
      { text: 'Take the catheter out and put in a new one', why: 'After this surgery only the surgical team changes it.' }],
      then: ['Kink? Then flush by hand with sterile saline, only as ordered', 'BP, HR, Hgb, blood thinners', 'Restart when it drains, as ordered'] },
    { label: 'Won’t deflate', icon: 'fobag', sev: 'severe', cue: 'Time to remove it. The syringe stays empty. <b>No water comes back.</b>', options: [
      { text: 'Reseat the syringe and let it fill by itself', ok: true, why: 'Pulling hard makes the thin channel collapse. Turn him, straighten the tube, wait.' },
      { text: 'Cut the balloon port to let it out', why: 'It may not drain, and the tube can slip inside.' },
      { text: 'Pull it out slowly with the balloon up', why: 'That tears the urethra.' }],
      then: ['Only a <b>gentle</b> pull on the syringe if needed', 'Try a new syringe', 'Still stuck? Leave it in place. Call urology'] },
    { label: 'Pulled it out', icon: 'hand', sev: 'critical', cue: 'Mr. T is confused. The catheter is on the floor, <b>balloon still full</b>. Blood drips.', options: [
      { text: 'Put a new one in before it swells shut', why: 'The urethra may be torn. A blind new one can make it worse.' },
      { text: 'Tie his hands and clean up the blood', why: 'Look at the injury first. Find out why he pulled.' },
      { text: 'Check the bleeding and call now', ok: true, why: 'Gentle pressure at the tip, vital signs. This can bleed a lot.' }],
      then: ['<b>Is the balloon whole?</b> A piece may be left inside', 'Can he pee? Scan the bladder', 'Why did he pull? Pain, full bladder, <a href="' + PAD + '">delirium</a>. Does he still need one?'] }
  ] };

  /* ---------- 7) care + removal ---------- */
  D.remTabs = { tabs: [{ label: 'Hands-on', icon: 'hand', show: ['apcheck'] }, { label: 'After: can he pee?', icon: 'foscan', show: ['fovoid'] }, { label: 'CAUTI facts', icon: 'virus', show: ['points@cauti'] }] };
  D.apcheck = { sets: [
    { label: 'Take it out', icon: 'x', steps: [
      { t: 'Order or protocol, tell the patient', d: 'burning the first time is common' },
      { t: 'Read the balloon size on the port' },
      { t: 'Syringe on, let it fill by itself', d: 'don’t pull. Same amount back as went in?' },
      { t: 'Slide it out slowly', d: 'it sticks? <b>Stop</b>, check for more water' },
      { t: 'Check the tip and balloon are whole' },
      { t: 'Chart the time, start the clock', d: 'offer the toilet, measure the first pee' }],
      warn: '<b>Never cut it. Never pull against a full balloon.</b> No need to clamp it for practice first.' },
    { label: 'Take a sample', icon: 'flask', steps: [
      { t: 'Clamp the tube below the port', d: 'a few minutes, until fresh urine collects' },
      { t: 'Scrub the port, let it dry' },
      { t: 'Sterile syringe on the port', d: 'no needle needed' },
      { t: 'Open the clamp', d: '<b>the step people forget</b>' },
      { t: 'Label at the bedside, send at once' }],
      warn: '<b>Never from the bag:</b> old urine grows germs. Catheter in for weeks? Ask about a new one first, then sample.' },
    { label: 'Every shift', icon: 'clock', steps: [
      { t: 'Still needed? Say why' },
      { t: 'Clean hands and gloves before you touch it' },
      { t: 'Wash with soap and water', d: 'daily, and after stool. Front to back' },
      { t: 'Trace it: thigh, tube, bag, spout' },
      { t: 'Look at the urine, the mL and the skin' }] }
  ] };
  D.fovoid = { title: 'Catheter out. What does the scan say?', no: 'Feels fine', yes: 'Pain or pressure', start: 340, texts: {
    aLow: '<b>Wait.</b> Stand or sit up, privacy, running water, drinks if allowed. Scan again per policy.',
    aMid: '<b>Not yet, if he feels fine.</b> Help him try now, scan again soon. Some hospitals already act at 300.',
    aHigh: '<b>500 or more: empty it</b>, even if he feels nothing. Straight cath or Foley, per protocol.',
    sLow: '<b>The bladder is not very full.</b> Look for another cause of the pain. Scan again soon.',
    sHigh: '<b>300 or more with symptoms: empty it now.</b> Straight cath first, per protocol.',
    sTop: '<b>500 or more with symptoms: empty it now.</b> Straight cath or Foley, per protocol.' },
    note: 'Numbers from a US expert panel (JAMA Network Open, 2024). <b>Your protocol wins.</b> No pee yet? Many units scan at 4–6 hours, earlier with pain. Small dribbles can be overflow: scan. No need to drain a very full bladder in steps, but watch BP and for blood.' };
  D.cauti = { items: [
    { icon: 'info', label: 'What is it?', sev: 'info', text: '<b>Catheter in for more than 2 days + fever or pain (low belly, flank) + a positive culture.</b> Bacteria without symptoms is not a CAUTI.' },
    { icon: 'refresh', label: 'Routine change', sev: 'moderate', text: '<b>No fixed schedule.</b> Change for infection, a block or a broken system.' },
    { icon: 'flask', label: 'Routine culture', sev: 'moderate', text: '<b>No.</b> Not for smell, not for cloudy urine. Test when the patient has signs.' },
    { icon: 'syringe', label: 'Just-in-case antibiotics', sev: 'moderate', text: '<b>No.</b> They don’t prevent it for long, and they breed resistant germs.' },
    { icon: 'droplets', label: 'Antiseptic wash', sev: 'moderate', text: '<b>Not while it is in.</b> Soap and water with the daily bath. <i>Before insertion</i> is different: use what your kit and policy say.' },
    { icon: 'star', label: 'Best prevention', sev: 'normal', text: '<b>No catheter.</b> Second best: one day less.' }
  ] };

  /* ---------- 8) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'spine', label: 'Pounding headache, very high BP', when: 'spinal cord injury at T6 or above', sev: 'critical', signs: ['BP jumps, pulse often slow. Red, sweaty face, stuffy nose', 'Often a <b>blocked catheter or full bladder</b>'], do: ['<b>Autonomic dysreflexia: emergency.</b> Sit up, legs down, loosen everything (new or unstable spine? ask first). BP every few minutes', '<b>Check the catheter first:</b> kink, full bag. Then a small flush (10–15 mL, body-warm) per protocol. Not coming back? Stop and change it', 'Next: stool, skin. BP drug per order if systolic stays 150 or more. See <a href="' + SCI + '">spinal injury</a>', '<b>Say:</b> “T4 injury, BP 210 over 110, headache. I think it is dysreflexia. He is sitting up, I am checking the catheter. I need you now.”'] },
    { icon: 'gauge', label: 'Urine falls, BP falls', when: 'any hour', sev: 'critical', signs: ['Under 0.5 mL/kg/h, tube open, scan empty', 'Cool skin, confused, lactate up'], do: ['<b>Think shock.</b> Full vital signs, look for bleeding or infection', '<b>Say:</b> “Urine is 15 mL an hour for 3 hours at 80 kilos. Catheter is open, scan 30. MAP is 58. I need you to come.”'] },
    { icon: 'clot', label: 'Clots, tight belly, no flow', when: 'surgery, blood thinners', sev: 'critical', signs: ['More irrigation in than out', 'Restless, sweaty, pain'], do: ['<b>Stop the irrigation.</b> Check for a kink. Flush only as ordered', '<b>Say:</b> “He is 600 behind on irrigation, belly is hard, only clots. I stopped the flow. Urology now, please.”'] },
    { icon: 'thermo', label: 'Fever, low BP, catheter in', when: 'after day 2', sev: 'severe', signs: ['Shaking chills, new confusion', 'Flank or low belly pain'], do: ['<b>Think sepsis from the urine.</b> Cultures before antibiotics if there is no delay', '<b>Say:</b> “Catheter day 6, 102.4, BP 88 over 50. I am worried about urosepsis. Can we culture, treat, and take it out or change it?”'] }
  ] };

  /* ---------- 9) mini case ---------- */
  D.case = {
    title: 'Mr. R, 66, pneumonia and septic shock',
    intro: 'Ventilated, on norepinephrine. <b>70 kg</b>, so his goal is at least 35 mL/h. Foley day 1.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'uo', label: 'Urine', unit: 'mL/h' }],
    ranges: { uo: { lo: 35, critLo: 25 } },
    start: { hr: 98, sbp: 112, dbp: 60, uo: 0 },
    steps: [
      { label: 'Zero', cue: '<b>10:00.</b> Urine was 45 mL/h all morning. This hour: 0. BP has not changed. He was just turned. A coworker says: “Give him a bolus.”', options: [
        { text: 'Hang the bolus, then look again at 11:00', why: 'BP is the same. Something changed at the turn.' },
        { text: 'Trace the tube from his thigh to the bag', ok: true, why: 'The tube is folded under his leg. You free it and 45 mL runs out.' },
        { text: 'Flush the catheter with 60 mL quickly', why: 'Opens the system and pushes hard before you even looked.' },
        { text: 'Take it out and place a new one', why: 'A new infection risk for a folded tube.' }], after: { uo: 45 } },
      { label: 'Low', cue: '<b>18:00.</b> Only 126 mL in the last 6 hours. No kink. Scan: 20 mL.', vitals: { hr: 116, sbp: 86, dbp: 48, uo: 21 }, options: [
        { text: 'Change the catheter, it must be blocked', why: 'Scan 20 mL: the bladder is empty. The tube works.' },
        { text: 'Ask for furosemide to raise the number', why: 'MAP is 61. A diuretic does not fix low blood flow.' },
        { text: 'Wait: AKI needs 24 hours of low urine', why: 'Stage 1 starts at 6 hours.' },
        { text: 'Call: 0.3 mL/kg/h for 6 hours, MAP 61', ok: true, why: '126 ÷ 70 ÷ 6 = 0.3. Under 0.5 for 6 hours = AKI stage 1 by urine. Expect a look at fluid, pressor dose and kidney-toxic drugs.' }] },
      { label: 'Day 4', cue: 'Off norepinephrine since yesterday. Extubated, sits in the chair, asks for water. Foley still in.', vitals: { hr: 84, sbp: 124, dbp: 70, uo: 70 }, options: [
        { text: 'Remove it today, per the nurse protocol', ok: true, why: 'The reason was hourly urine in shock. That is over. A urinal can measure the rest.' },
        { text: 'Keep it until he leaves the ICU', why: 'An ICU bed is not a reason.' },
        { text: 'Keep it, but wash with antiseptic daily', why: 'That does not prevent infection. Taking it out does.' },
        { text: 'Change it, because it is day 4', why: 'No routine changes. And he does not need one.' }] },
      { label: 'Can’t pee', cue: 'Out at 09:00. At <b>14:00</b> he has not peed. Low belly pressure. Scan: <b>420 mL</b>. He tried standing with the water running.', vitals: { uo: '--', hr: 92, sbp: 138, dbp: 76 }, options: [
        { text: 'Put a new Foley in and leave it', why: 'One more device with its risks. Usually not the first choice at this volume.' },
        { text: 'Wait until the scan shows 900 mL', why: 'He has symptoms now. Overstretching hurts the bladder.' },
        { text: 'Straight cath once, per protocol', ok: true, why: '300 or more with symptoms. In, drain, out. Then let him try again. Check for drugs that hold urine back, and constipation.' },
        { text: 'Give fluids so that he makes more', why: 'He makes urine. It can’t get out.' }] },
      { label: 'Cloudy', cue: 'Next day. He pees 280 mL, scan after: 40 mL. It looks cloudy and smells. No fever, no pain, clear head. “Send a culture?”', vitals: { hr: 82, sbp: 126, dbp: 72 }, options: [
        { text: 'Yes, and ask for an antibiotic too', why: 'He would get a drug for a color.' },
        { text: 'No signs, no culture. Keep watching', ok: true, why: 'Cloudy or smelly alone is not an infection. Fever, pain or low BP would change that. New confusion alone? Look for other causes too.' },
        { text: 'Yes, everyone gets one after a Foley', why: 'Routine cultures lead to needless antibiotics.' },
        { text: 'Put the Foley back to watch the color', why: 'That adds risk and gives nothing.' }] }
    ],
    summary: '<b>Zero = tube first. Low = patient first.</b> Out when the reason is gone, scan before you act, and treat the patient, not the color.'
  };

  /* ---------- 10) exam panel + questions ---------- */
  var TP = {
    aki: 'Acute kidney injury (AKI), acute tubular necrosis (ATN)', gu: 'Infections (e.g., kidney, urosepsis)', hai: 'Healthcare-associated infections', sci: 'Acute spinal cord injury', rh: 'Rhabdomyolysis',
    prev: 'Monitor and implement strategies to prevent hospital acquired infections', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Renal and Genitourinary', icon: 'kidney', items: [TP.aki, TP.gu] },
      { label: 'Multisystem, Neurological', icon: 'virus', items: [TP.hai, TP.rh, TP.sci] },
      { label: 'Nursing actions', icon: 'check', items: [TP.prev, TP.emerg] }
    ],
    source: 'A supporting skill, not a numbered test-plan item: catheters and urine output show up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Sudden zero', plan: [TP.aki], q: 'Ms. L made 50 to 60 mL of urine each hour. After she is moved up in bed, the next hour shows 0 mL. BP is 122/70. What should the nurse do first?',
      options: ['Ask for a 500 mL fluid bolus', 'Send a creatinine and potassium', 'Check the tubing for a kink or clamp', 'Replace the catheter with a larger one'], answer: 2,
      why: 'A sudden stop with a stable BP is a drainage problem until proven otherwise. Trace the tube, then scan the bladder. Labs and fluids come later if the bladder is empty.' },
    { tag: 'Trauma', plan: [TP.emerg], q: 'Mr. V has a pelvic fracture after a crash. The nurse opens a catheter kit and sees blood at the tip of the penis. What is the best action?',
      options: ['Do not insert it, and call the provider', 'Use extra gel and a smaller catheter', 'Insert it to measure the blood loss', 'Clean the blood away and try once'], answer: 0,
      why: 'Blood at the opening after trauma suggests a torn urethra. A catheter can turn a partial tear into a full one. Imaging of the urethra usually comes first.' },
    { tag: 'Insertion', plan: [TP.prev], q: 'While placing a catheter in a male patient, the nurse sees urine after about 7 inches. What is the next step?',
      options: ['Fill the balloon, then pull back', 'Pull back 1 inch, then fill the balloon', 'Attach the bag and tape it to the thigh', 'Advance to the hub, then fill the balloon'], answer: 3,
      why: 'The tip reaches urine while the balloon is still in the prostate. Go in to the Y first. A balloon filled too early tears the urethra.' },
    { tag: 'Output math', plan: [TP.aki], q: 'Mr. D weighs 90 kg. He made 180 mL of urine in the last 6 hours. The catheter is open and the bladder scan shows 15 mL. How should the nurse read this?',
      options: ['0.33 mL/kg/h: normal for a sleeping adult', '0.33 mL/kg/h: AKI stage 1 by urine, call', '0.5 mL/kg/h: at goal, keep watching', '2 mL/kg/h: too much, check the sodium'], answer: 1,
      why: '180 ÷ 90 ÷ 6 = 0.33 mL/kg/h. Below 0.5 for 6 hours meets the KDIGO urine rule for stage 1. The bladder is empty, so the problem is blood flow or the kidney.' },
    { tag: 'Irrigation', plan: [TP.emerg], q: 'Mr. H has bladder irrigation after prostate surgery. In 8 hours, 2,800 mL of irrigation went in and 3,250 mL drained. What is his true urine output?',
      options: ['450 mL', '2,800 mL', '3,250 mL', '6,050 mL'], answer: 0,
      why: 'True urine = total drained minus irrigation in: 3,250 − 2,800 = 450 mL. If less drains than went in, stop the flow and look for a clot.' },
    { tag: 'Spinal injury', plan: [TP.sci, TP.emerg], q: 'Mr. O had a T3 spinal cord injury last year. He suddenly has a pounding headache and a flushed face. BP is 204/112, HR 50. What should the nurse do first?',
      options: ['Lay him flat and raise his legs', 'Give an IV drug for the headache', 'Sit him up and check his catheter', 'Get a CT scan of his head'], answer: 2,
      why: 'This is autonomic dysreflexia. Sitting up lowers BP. The usual trigger is the bladder, so look for a kink or block at once. Lying flat raises BP more.' },
    { tag: 'Culture or not', plan: [TP.hai, TP.gu], q: 'Ms. E has had a catheter for 5 days. Her urine is cloudy and smells strong. She has no fever or pain and is thinking clearly. What is the best response?',
      options: ['Send a culture from the drainage bag', 'Ask if the catheter can come out today', 'Ask for an antibiotic for 3 days', 'Clean the opening with an antiseptic'], answer: 1,
      why: 'Cloudy or smelly urine alone is not a CAUTI, so no culture or antibiotic. The one thing that lowers her risk is removing a catheter she no longer needs.' },
    { tag: 'Dark urine', plan: [TP.rh, TP.aki], q: 'Mr. N lay on the floor for a day after a fall. His urine is the color of cola. The strip is positive for blood, but the lab sees no red cells. What does the nurse expect?',
      options: ['A bladder scan and a straight cath', 'Phenazopyridine for the discomfort', 'A bigger catheter and hand irrigation', 'A CK level, potassium and IV fluids'], answer: 3,
      why: 'Muscle breakdown (rhabdomyolysis) releases myoglobin. The strip reads it as blood. It harms the kidney, and potassium can rise to a dangerous level.' },
    { type: 'sata', tag: 'Prevention', plan: [TP.hai, TP.prev], q: 'Which actions lower the risk of a catheter infection? Select all that apply.',
      options: ['Keep the bag below the bladder and off the floor', 'Change the catheter every 7 days', 'Review every day if it is still needed', 'Open the junction to take a urine sample', 'Keep the spout from touching the jug'], answer: [0, 2, 4],
      why: 'Downhill flow, a closed system, a clean spout and early removal all help. Routine changes do not. Samples come from the port, so the system stays closed.' }
  ];

  D.refs = {
    list: [
      'Gould CV, Umscheid CA, Agarwal RK, Kuntz G, Pegues DA; Healthcare Infection Control Practices Advisory Committee. Guideline for prevention of catheter-associated urinary tract infections 2009. Infect Control Hosp Epidemiol. 2010;31(4):319-326. cdc.gov/infection-control/hcp/cauti.',
      'Patel PK, Advani SD, Kofman AD, et al. Strategies to prevent catheter-associated urinary tract infections in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2023;44(8):1209-1231. doi:10.1017/ice.2023.137',
      'Meddings J, Saint S, Fowler KE, et al. The Ann Arbor criteria for appropriate urinary catheter use in hospitalized medical patients. Ann Intern Med. 2015;162(9 suppl):S1-S34.',
      'Meddings J, et al. Reducing unnecessary urinary catheter use and other strategies to prevent catheter-associated urinary tract infection: an integrative review. BMJ Qual Saf. 2014;23(4):277-289.',
      'Chrouser K, et al. Urinary retention evaluation and catheterization algorithm for adult inpatients. JAMA Netw Open. 2024;7(7):e2422281. doi:10.1001/jamanetworkopen.2024.22281',
      'Hooton TM, Bradley SF, Cardenas DD, et al. Diagnosis, prevention, and treatment of catheter-associated urinary tract infection in adults (IDSA). Clin Infect Dis. 2010;50(5):625-663. doi:10.1086/650482',
      'Centers for Disease Control and Prevention, National Healthcare Safety Network. Urinary tract infection (UTI) events. cdc.gov/nhsn/psc/uti.',
      'Kidney Disease: Improving Global Outcomes (KDIGO). Clinical practice guideline for acute kidney injury. Kidney Int Suppl. 2012;2(1):1-138.',
      'Merck Manual Professional Version. How to do urethral catheterization in a male; in a female. merckmanuals.com.',
      'Open RN. Nursing Skills: Facilitation of elimination (urinary catheter chapters). wtcs.pressbooks.pub/nursingskills.',
      'Vaidyanathan S, Soni BM, Hughes PL, Singh G, Oo T. The risk of intra-urethral Foley catheter balloon inflation in spinal cord-injured patients. Patient Saf Surg. 2016;10:14. doi:10.1186/s13037-016-0101-1',
      'Consortium for Spinal Cord Medicine. Evaluation and Management of Autonomic Dysreflexia and Other Autonomic Dysfunctions: Preventing the Highest Immediate Threats to Life Following Spinal Cord Injury. Washington, DC: Paralyzed Veterans of America; 2020.',
      'NSW Agency for Clinical Innovation. Performing bladder irrigation. aci.health.nsw.gov.au.',
      'American Association of Critical-Care Nurses. Practice alert: Prevention of CAUTI in adults. aacn.org.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2024 bladder scan paper was read. The other sources were checked through summaries and search extracts, not in full text. The AACN alert is behind a login. The two books are listed as further reading. Some steps are usual nursing teaching without a source text: the 1-inch edge, emptying at two-thirds, stopping irrigation first, no blind new catheter after it was pulled out. Sources differ on bladder scan limits (300 or 500 mL), when to scan, cleaning before insertion and water in the balloon. Your order, policy and the maker’s label come first.',
    disclaimer: 'For education only. Patients are fictional and pictures are simplified. Follow provider orders, your unit’s policy and the device instructions, and get checked off before you do these skills on a patient.'
  };

  window.SHOCK_DATA = D;
})();
