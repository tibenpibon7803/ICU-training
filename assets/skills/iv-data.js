/*
 * IV insertion, site care and infiltration — a supporting SKILL page in Nursing skills (not a numbered test-plan item; it supports
 * I.C.5b "IV infiltration"). Page data for ShockUI (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI
 * (assets/lesson/lesson.js: points, redflags, case) + LinesUI apcheck (assets/skills/lines.js) + NgtUI ngtabs, ngdecide
 * (assets/skills/ngt.js) + FoleyUI foorder (assets/skills/foley.js) + IvUI (assets/skills/iv.js). Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or secondary copy only, [T] = usual teaching, no source text found.
 * NO source below was read in full: the INS and AVA standards are not open to us and PMC was not usable. Everything is [S] or [T]. The page says so.
 *  - Gauge, outer width and gravity flow: 14 G 2.1 mm 240 mL/min, 16 G 1.7/180, 18 G 1.3/90, 20 G 1.1/60, 22 G 0.9/35, 24 G 0.7/20: Lippincott pocket card
 *    2025 [S]. BD white paper is close (24 G 20, 22 G 37, 20 G 63) [S]; another chart gives 270 for 14 G [S]. Minutes per liter = 1000 / flow (page arithmetic).
 *    Colors orange, gray, green, pink, blue, yellow: vendor chart [S].
 *  - CT power injection: 20 G or larger for 3 mL/s or more; hand or wrist no more than about 1.5 mL/s: quotes of the ACR manual and UCSF, UNC protocols [S].
 *  - Blood through 18-20 G, bleeding two large IVs: same as assets/skills/blood-data.js.
 *  - Days: peripheral up to about 5, midline or ultrasound IV 6-14, PICC 15 or more in the ICU, plain central line rather than PICC for 14 or fewer: MAGIC 2015 [S].
 *    No continuous vesicants, parenteral nutrition or extreme pH/osmolarity in a midline; parenteral nutrition above 900 mOsm/L = central: INS 2021 via UIC [S].
 *    Kidney disease: no PICC, save forearm and upper-arm veins (stage 4-5; Choosing Wisely 3-5): KDOQI quotes [S]; hand first for them: summary of INS and KDOQI [S].
 *  - IO: IV first in cardiac arrest, IO if IV fails or is delayed: AHA 2025 Part 9 [S]. Humerus or tibia, flush, lidocaine slowly if awake, up to 24 h, not in a broken
 *    or infected bone: EMS protocols [S]. No lidocaine dose on the page (40 mg and 0.5 mg/kg are both in use).
 *  - Site choice: forearm first, avoid flexion, legs last: ICU Medical summary of INS, nursing manual [S]. Not the wrist: inner side (median nerve) and thumb side
 *    (radial nerve): expert opinion, case series [S]. Fistula, lymph node surgery, lymphedema, stroke arm: teaching pages; older INS text = ask the provider first [S].
 *    Evidence that an IV after node surgery causes lymphedema is weak: 2019 review, SAMBA 2021 [S]. The current INS wording was not seen.
 *  - Tourniquet 4-6 inches above, pulse still there: nursing manuals [S]. 1 minute: blood-draw sources only [S]; "under 1-2 minutes" for IVs [T]. Warmth, arm down: Open RN [S].
 *  - Skin: alcohol, iodine or chlorhexidine in alcohol, let it dry, do not touch again, clean gloves are enough: CDC 2011 [S]. 30-second scrub [T], package decides.
 *  - Angle 10-30 degrees, flash, lower, 1-2 mm more, then slide the catheter; never pull it back over the needle or put the needle back: Merck/MSD Manual [S].
 *    The angle lab uses one simple drawing: vein roof 22 units deep, needle 140 units long. Vein reached at 139 units for 10 degrees, never for 5-9.
 *  - Stuck catheter: needle out first, then flush gently and float it in: Merck/MSD Manual, AMBOSS [S]. NYSORA pulls the needle back only a little and flushes
 *    [S]; the page teaches needle out.
 *  - Two tries per nurse: INS 2016 summary (no more than 4 in all), Australian standard, NDSU [S].
 *  - Ultrasound: vein closes under the probe, artery stays round and pulses: ACEP Now, StatPearls [S]. Vein wider than 0.4 cm, 0.3-1.4 cm deep; under one third of
 *    the catheter in the vein = failed: Blanco 2019, other study [S]. Steeper, about 45 degrees: Merck [S].
 *  - Dressing: change when damp, loose or dirty (CDC 2011), at least every 7 days (vendor summary of INS) [S]. Flush 5-10 mL, push-pause, before and after each drug:
 *    INS via a 2025 scoping review, which found no best method [S].
 *  - Clamp order: negative-displacement cap flush, clamp, disconnect; positive flush, disconnect, clamp; neutral or anti-reflux any order: INS table via a
 *    clinical skills text; CNSA (neutral, anti-reflux) [S].
 *  - No BP cuff on an arm with a running pressor IV or a fresh leak [T].
 *  - Checks: every 4 h; every 1-2 h if critically ill, sedated or confused: Gorski 2012 via nursing texts [S]. Peripheral pressor: every 15 min for the first hour, then hourly
 *    (UK protocols), every 2 h (Vanderbilt), hourly (PSNet review) [S]. No single US number.
 *  - Change when clinically needed: INS summaries [S]; the CDC 2011 text says no more often than every 72-96 h [S]. Emergency line out within 24-48 h: vendor summary of INS 2016 / CDC 2011 [S].
 *  - Phlebitis: take it out, warm pack, raise, new site: nursing texts [S]. Two signs = out: one study protocol with the VIP scale [S].
 *  - Infiltration grades 0-4 (< 1 inch, 1-6, > 6, pitting or poor circulation; blood, irritant or vesicant = 4): older INS scale via Texas Tech slides [S].
 *  - Leak steps: stop, leave the catheter, disconnect, draw back, no flush, mark, raise, no pressure on it: Texas Tech, Dartmouth, LHSC, South Eastern Sydney [S].
 *    Photo, and pumps often give no alarm during a leak [T]. Same order as drips-data.js.
 *  - Phentolamine 5-10 mg in 10 mL saline into the area, within 12 h: US label [S]. Low BP possible [S]. Vasopressin: nitroglycerin paste often preferred: pharmacy review [S].
 *  - Warm: vasopressors, vinca drugs: UIC, ONS/ASCO 2025 [S]. Calcium, potassium, vancomycin: warm + hyaluronidase in review tables and the Canterbury chart [S]; no trial compares
 *    warm and cold (Calgary) [S]. Hyaluronidase has no proven best time [S]. Dry packs only [S].
 *    UIC posted a new version in September 2026: extract only [S]: warm for vasopressors and vinca drugs (same as here), packs 20-60 min, 3-4 times a day, 24-72 h;
 *    its calcium, potassium and vancomycin rows were not seen, so the 2021 page stays the reference.
 *  - Anthracycline: cold; dexrazoxane within 6 h, cold pack off 15 min before, another large vein, 3 days: Totect label [S]; ONS/ASCO 2025 [S]. Packs 15-20 min, 3-4 times a day, 48-72 h [S].
 *  - Contrast: no proven treatment; warm or cold; surgeon for more swelling or pain, poor blood flow, skin breakdown: ACR text, Wisconsin [S].
 *  - 85% of reported pressor injuries from peripheral IVs were below the elbow or knee crease: Loubani 2015 [S] (as in drips-data.js).
 *  - Compartment syndrome: pain out of proportion and with stretch come first, pulse loss late: case reports, 2015 review of 51 cases [S]. Loosen, heart level: BOA, AMBOSS [S].
 *  - Artery: pulsing bright blood; stop, keep the catheter in if a drug went in, call: WFSA [S]. Nothing given: out and press [T].
 *  - Blood draw: other arm or below the IV; infusion off at least 2 min; discard; more hemolysis from an IV: INS 2016 quote, CLSI GP41 quote, CDC summary [S].
 *  - Air: clamp, left side, head down, 100% oxygen: nursing references [S]; same as cvc-data.js and lines-data.js.
 *  Mini case MAP check: (76+2x43)/3=54, (102+2x50)/3=67, (90+2x44)/3=59, (106+2x52)/3=70.
 */
(function () {
  'use strict';
  var D = {};
  var CVC = 'central-line-care.html', DRIPS = 'drip-calculations.html';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: IV' }],
    end: 'Done with the IV?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Central line care', href: CVC, icon: 'syringe' },
      { label: 'Related: Drip calculations', href: DRIPS, icon: 'pump' }
    ]
  };
  D.page = {
    title: 'IV Insertion, Site Care and Infiltration',
    lead: 'Right vein. In smoothly. Look often. And know what to do when it leaks.',
    eyebrow: 'Nursing skills · Lines and skin',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#0b5a6b', '#e8598b'],
    chips: ['Forearm first', 'Flash, lower, slide', 'Look, touch, ask', 'Leak? Stop, don’t flush'],
    sections: [
      { id: 'line', nav: 'Which line?', title: 'Which line?', components: ['ngtabs@lineTabs', 'ivgauge', 'ivmatch', 'points@nothand'] },
      { id: 'vein', nav: 'Find a vein', title: 'Find the vein', components: ['ngtabs@veinTabs', 'ivarm', 'points@tricks', 'ivus'] },
      { id: 'put', nav: 'Put it in', title: 'Put it in', components: ['ngtabs@putTabs', 'ivangle', 'foorder', 'points@hard'] },
      { id: 'care', nav: 'Secure + check', title: 'Secure it, check it', components: ['ngtabs@careTabs', 'apcheck@hands', 'ivoften', 'ngdecide@keep'] },
      { id: 'read', nav: 'Read the site', title: 'Read the site', components: ['ngtabs@readTabs', 'ivsite', 'ivgrade'] },
      { id: 'leak', nav: 'It leaked', title: 'It leaked', components: ['ngtabs@leakTabs', 'ivleak', 'ivtemp'] },
      { id: 'draw', nav: 'Blood + air', title: 'Blood draws and air', components: ['apcheck@draw'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Pressor, no central line', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) which line? ---------- */
  D.lineTabs = { tabs: [{ label: 'Gauge', icon: 'gauge', show: ['ivgauge'] }, { label: 'Match the line', icon: 'target', show: ['ivmatch'] }, { label: 'Not in the hand', icon: 'hand', show: ['points@nothand'] }] };
  D.ivgauge = { title: 'Small number = big tube', start: 3, items: [
    { g: '14', name: 'orange, widest', color: '#f0801a', mm: 2.1, ml: 240, use: '<b>Massive bleeding</b>, trauma, OR.', not: 'Hurts and needs a big, straight vein.' },
    { g: '16', name: 'gray', color: '#9aa3ad', mm: 1.7, ml: 180, use: '<b>Bleeding, shock, big surgery.</b> Best as a pair, one in each arm.', not: 'Short and wide beats long and thin.' },
    { g: '18', name: 'green', color: '#2f9e44', mm: 1.3, ml: 90, use: '<b>Blood fast, surgery, CT with contrast.</b>', not: 'Too big for a small vein: it rubs and clots.' },
    { g: '20', name: 'pink', color: '#f06595', mm: 1.1, ml: 60, use: '<b>The everyday ICU size.</b> Drips, antibiotics, blood. Often enough for CT contrast.', not: 'CT with a fast injection usually needs <b>20 or bigger, forearm or elbow</b>.' },
    { g: '22', name: 'blue', color: '#339af0', mm: 0.9, ml: 35, use: '<b>Small or fragile veins</b>, slow drips, most drugs.', not: 'Blood can run, but slowly. Not for fast fluids.' },
    { g: '24', name: 'yellow, thinnest', color: '#ffd43b', mm: 0.7, ml: 20, use: '<b>Tiny, fragile veins</b> when nothing else works.', not: 'Slow, bends easily. Plan something better.' }
  ], note: 'Circles are to scale, enlarged. Flow = water by gravity; blood is slower, and brands differ. <b>Pick the smallest that does the job.</b>' };
  D.ivmatch = { title: 'Match the patient to the line', lines: [
    { id: 'piv', label: 'Peripheral IV', tip: 'Peripheral: short tube in an arm vein. Days, not weeks.' },
    { id: 'mid', label: 'Midline', tip: 'Midline: enters above the elbow, the tip stops near the armpit. <b>Not central.</b> No continuous vesicants, no full IV nutrition.' },
    { id: 'picc', label: 'PICC', tip: 'PICC: enters the upper arm, the tip sits near the heart. Weeks. <b>Kidney disease? Ask the kidney team first.</b>' },
    { id: 'cvc', label: 'Central line', tip: 'Central line: neck, chest or groin. Several lumens. See <a href="' + CVC + '">Central line care</a>.' },
    { id: 'io', label: 'IO (bone)', tip: 'IO: a needle in the upper arm bone or shin. Fast bridge, out within about 24 hours.' }
  ], items: [
    { cue: 'Pneumonia. Antibiotic for <b>3 days</b>. Good forearm veins.', ans: 'piv', why: 'Short and simple. No need for more.' },
    { cue: '<b>Cardiac arrest.</b> Two failed IV tries. Epinephrine is due.', ans: 'io', why: 'IV is tried first. When it fails or takes too long, go into the bone.' },
    { cue: 'Vomits blood. BP 82/40. Large veins at both elbows.', ans: 'piv', why: '<b>Two short, wide IVs</b> run faster than a long, thin central line.' },
    { cue: 'Vein-friendly antibiotic for <b>10 days</b>. Hard to stick, kidneys fine.', ans: 'mid', why: 'About 6 to 14 days, and the drug is safe in an arm vein.' },
    { cue: 'Septic shock day 2. <b>Three pressors</b> rising, plus potassium and sedation.', ans: 'cvc', why: 'Strong drugs and many lumens, now.' },
    { cue: 'Going home on IV nutrition for <b>6 weeks</b>. Kidneys fine.', ans: 'picc', why: 'Strong fluid and many weeks: it must end near the heart.' }
  ], done: '<b>Ask four things:</b> What runs in it? How fast? How many days? Which veins must be saved?' };
  D.nothand = { items: [
    { icon: 'heart', label: 'Pressors', sev: 'critical', text: '<b>Not in the hand or wrist.</b> A big forearm vein can work for a short time, per policy. Most reported injuries were below the elbow or knee crease.' },
    { icon: 'bolt', label: 'Calcium', sev: 'critical', text: '<b>Calcium chloride burns: central line if you can.</b> Gluconate is gentler, but it can still kill skin. In an emergency: big vein, watch it.' },
    { icon: 'warn', label: 'Potassium', sev: 'severe', text: 'Stings and hurts tissue. <b>Peripheral strength and speed have limits:</b> follow the order and policy. Never IV push.' },
    { icon: 'droplets', label: 'Strong sugar, salt, nutrition', sev: 'severe', text: 'D50, 3% saline: big vein, per order and policy. <b>IV nutrition over 900 mOsm/L: central line.</b>' },
    { icon: 'flask', label: 'Vancomycin, chemo', sev: 'severe', text: 'Vancomycin: well diluted, slow, big vein. <b>Vesicant chemo: trained staff only.</b>' },
    { icon: 'eye', label: 'CT contrast', sev: 'moderate', text: 'The pump injects very fast. <b>20 G or bigger, forearm or elbow.</b> The hand takes only a slow injection.' }
  ] };

  /* ---------- 2) find the vein ---------- */
  D.veinTabs = { tabs: [{ label: 'Arm map', icon: 'ivarm', show: ['ivarm'] }, { label: 'Tricks', icon: 'star', show: ['points@tricks'] }, { label: 'Ultrasound', icon: 'ivprobe', show: ['ivus'] }] };
  var OTHER = { sev: 'moderate', t: '<b>Other arm first.</b> No other choice? Ask the provider. The proof of harm is weak, but most policies still say avoid.' };
  D.ivarm = { title: 'Good spot or bad spot?', people: [
    { id: 'ok', label: 'Healthy arm', lead: '<b>Tap a spot.</b> Then change the patient.' },
    { id: 'fist', label: 'Fistula', lead: '<b>This arm has a dialysis fistula.</b> Tap any spot.', all: { sev: 'critical', t: '<b>Never this arm:</b> no IV, no blood draw, no BP cuff. It is his lifeline. Use the other arm.' } },
    { id: 'ckd', label: 'Kidney disease', lead: '<b>Bad kidneys, no fistula yet.</b> He may need these veins for dialysis.', all: { sev: 'critical', t: '<b>Save this vein.</b> A future fistula needs it. Use the back of the hand.' }, spots: {
      ha: { sev: 'normal', t: '<b>First choice for him.</b> It saves the forearm and upper arm for dialysis. No pressors here.' }, in: { sev: 'critical', t: 'Nerves close to the skin.' }, ra: { sev: 'critical', t: 'A nerve runs here, and this vein is used for fistulas.' } } },
    { id: 'node', label: 'Lymph nodes out', lead: '<b>Breast surgery with lymph nodes removed on this side.</b>', all: OTHER, spots: { in: { sev: 'critical', t: 'Nerves close to the skin, and the other arm comes first.' }, ra: { sev: 'critical', t: 'A nerve runs here, and the other arm comes first.' } } },
    { id: 'weak', label: 'Weak after stroke', lead: '<b>He can’t feel this arm.</b>', all: { sev: 'critical', t: '<b>He can’t tell you it hurts.</b> A leak is found late. Use the strong arm.' } },
    { id: 'leak', label: 'Fresh leak', lead: '<b>An IV leaked in the middle of this forearm.</b> Where next?', all: { sev: 'critical', t: '<b>At or below the leak:</b> fluid runs up and out through the same hole.' }, spots: {
      up: { sev: 'moderate', t: 'Above the leak, so it can work. <b>The other arm is better.</b>' }, ac: { sev: 'moderate', t: 'Above the leak, but it bends. <b>The other arm is better.</b>' } } }
  ], spots: {
    up: { label: 'Upper arm', sev: 'moderate', t: 'Deep. <b>Ultrasound and training needed</b>, and a longer catheter.' },
    ac: { label: 'Elbow (median cubital)', sev: 'moderate', t: 'Big and easy: <b>emergencies and CT.</b> It bends, so it kinks and leaks. Swap it soon.' },
    fc: { label: 'Forearm, thumb side (cephalic)', sev: 'normal', t: '<b>Best place.</b> Straight, big, no joint. The arm bones hold it still.' },
    fb: { label: 'Forearm, little finger side (basilic)', sev: 'normal', t: 'Good and often untouched. <b>It rolls:</b> pull the skin tight.' },
    in: { label: 'Inside of the wrist', sev: 'critical', t: 'Nerves and tendons are just under the skin. It hurts and can do lasting harm.' },
    ra: { label: 'Wrist, thumb side', sev: 'critical', t: 'A skin nerve crosses this vein. Stay a hand’s width above the thumb.' },
    ha: { label: 'Back of the hand', sev: 'moderate', t: 'Short, gentle drugs only. <b>No pressors, no fast CT contrast.</b>' }
  }, note: 'Work from low to high, on the arm used less. Legs: last choice in adults. Pick a vein that is soft, bouncy, straight and has no pulse.' };
  D.tricks = { items: [
    { icon: 'ivdown', label: 'Arm down', sev: 'info', text: '<b>Below the heart for a minute.</b> Let it hang. Ask for a few slow fists.' },
    { icon: 'ivsun', label: 'Warm it', sev: 'info', text: '<b>Warm dry towel or pack, a few minutes.</b> Test it on your own skin first.' },
    { icon: 'ivtourn', label: 'Tourniquet', sev: 'moderate', text: '<b>4–6 inches above. Under 1–2 minutes.</b> You should still feel a pulse. Fragile skin: put it over the sleeve, or use none.' },
    { icon: 'hand', label: 'Feel, don’t just look', sev: 'normal', text: '<b>A good vein bounces back.</b> Hard cord = old clot. Pulse = artery.' },
    { icon: 'user', label: 'Old, thin veins', sev: 'moderate', text: 'Small gauge, <b>low angle</b>, light or no tourniquet. Hold the skin well below the vein.' },
    { icon: 'ivprobe', label: 'Can’t find one?', sev: 'normal', text: '<b>Ultrasound before the third stick</b>, not after the sixth.' }
  ] };
  D.ivus = { title: 'Vein or artery? Press.', slider: 'Press with the probe', texts: {
    start: '<b>Two black circles, A and B.</b> Which one is the vein? Press.',
    mid: 'One is closing. The other stays round.',
    flat: '<b>It closed flat: that is the vein.</b> The artery stays round and beats.',
    hard: '<b>Too hard.</b> Even an artery can bend now. Ease off, or you will lose the vein.' },
    note: 'A vein that will not close may hold a clot: pick another. Best: wider than 0.4 cm, not deeper than about 1.5 cm. The angle is steeper (about 45°), so use a longer catheter. Trained staff, sterile gel and cover per policy.' };

  /* ---------- 3) put it in ---------- */
  D.putTabs = { tabs: [{ label: 'Angle lab', icon: 'ivangle', show: ['ivangle'] }, { label: 'In order', icon: 'list', show: ['foorder'] }, { label: 'No luck?', icon: 'warn', show: ['points@hard'] }] };
  D.ivangle = { title: 'Hit the vein, not the back wall', angle: 'Angle', push: 'Push in', texts: {
    start: '<b>Set the angle, then push slowly.</b> Watch the clear chamber for blood.',
    skin: 'Good angle. Slowly now, eyes on the chamber.',
    flat: '<b>Too flat.</b> You slide along above the vein.',
    flatEnd: '<b>All the way in, no blood: too flat.</b> Pull back a little, raise the angle.',
    steep: '<b>Steep.</b> The vein is a short stop on the way through. Best is 10–30°.',
    flash: '<b>Flash! Stop pushing.</b> Only the needle tip is in. The pink catheter is still outside. What now?',
    steepFlash: '<b>Flash, but steep.</b> One small push goes through the back wall. What now?',
    noLow: '<b>It bunches up.</b> The catheter is shorter than the needle and not in the vein yet. Lower and go 1–2 mm more first.',
    low: '<b>Low, and a tiny bit further.</b> Now the catheter is inside too. What moves next?',
    stuck: '<b>It stops halfway.</b> Maybe a valve. What do you do?',
    shear: '<b>Never.</b> The needle can cut the catheter. A piece can travel to the heart.',
    done: '<b>In.</b> Tourniquet off, needle out and locked, then a gentle flush floated it in. No swelling, no pain? Secure it.',
    ram: '<b>You pushed the needle, not the catheter.</b>',
    thru: '<b>Through the back wall.</b> Blood collects under the skin. Tourniquet off, take it out, press. New spot, new catheter.' },
    btn: { ram: 'Push on at the same angle', lower: 'Lower it, 1–2 mm more', thread: 'Slide the catheter off now', needle: 'Push needle and catheter in together', slide: 'Hold the needle, slide the catheter', rethread: 'Put the needle back in to stiffen it', stop: 'Don’t force it. Tourniquet off, press, needle out, then float it in with a gentle flush', again: 'Start over' },
    note: 'One simple drawing: real veins lie deeper or closer. Floating with a flush: only if policy allows and no swelling. Still stuck? Take it out.' };
  D.foorder = { title: 'Eight steps', prompt: 'Tap what comes <b>next</b>.', items: [
    { t: 'Order, name, allergies, explain it', d: 'latex, tape, chlorhexidine? Blood thinner?', no: 'Check that this patient needs it, and tell him what is coming.' },
    { t: 'Clean hands, tourniquet on, find a vein', d: 'found it? Tourniquet off again, gear ready', no: 'You have not found a vein yet.' },
    { t: 'Clean gloves, scrub the skin, let it dry', d: 'chlorhexidine in alcohol, about 30 s, per package', no: 'The skin is not clean yet.' },
    { t: 'Tourniquet on, skin tight, needle in', d: 'bevel up, 10–30°. Don’t touch the clean spot', no: 'Nothing is in the vein yet.' },
    { t: 'Flash, lower, slide the catheter in', d: 'the needle stays still', no: 'The catheter is not in the vein yet.' },
    { t: 'Tourniquet off', d: 'before the needle comes out, or it bleeds', no: 'The tourniquet is still on: blood would pour out.' },
    { t: 'Press above the tip, needle out, connect', d: 'needle locked and straight into the sharps box', no: 'The needle is still inside.' },
    { t: 'Flush, watch the skin, dress and date it', d: 'no swelling, no pain', no: '' }
  ], done: '<b>Done.</b> Touched the clean spot? Scrub again. New try = new catheter.' };
  D.hard = { items: [
    { icon: 'hand', label: 'Two tries', sev: 'severe', text: '<b>Then hand over.</b> Many policies: 2 per nurse, 4 in all. Sicker patient? Call sooner.' },
    { icon: 'phone', label: 'Call early', sev: 'normal', text: '<b>IV team, or a nurse trained in ultrasound.</b> Say: “Hard stick, two tries, needs a pressor. Can you bring the ultrasound?”' },
    { icon: 'search', label: 'Do we need it?', sev: 'info', text: 'Can the drug go by mouth or tube? Can labs be grouped? <b>The best stick is the one you skip.</b>' },
    { icon: 'bolt', label: 'Emergency: IO', sev: 'critical', text: '<b>IV first, bone if it fails or is slow.</b> Upper arm bone or shin. Trained staff, per protocol.' },
    { icon: 'droplets', label: 'IO: make it run', sev: 'severe', text: '<b>No flush, no flow.</b> Flush it firmly first. Then a pressure bag or pump. Watch the back of the limb for swelling.' },
    { icon: 'face', label: 'IO hurts', sev: 'severe', text: 'The needle hurts less than the flush. <b>Awake? Lidocaine into the bone, slowly, per order, before the flush.</b> Not in a broken or infected bone. Out within about 24 h.' }
  ] };

  /* ---------- 4) secure + check ---------- */
  D.careTabs = { tabs: [{ label: 'Hands-on', icon: 'hand', show: ['apcheck@hands'] }, { label: 'How often?', icon: 'clock', show: ['ivoften'] }, { label: 'Keep or out?', icon: 'refresh', show: ['ngdecide@keep'] }] };
  D.hands = { sets: [
    { label: 'Dress it', icon: 'bandage', steps: [
      { t: 'Skin clean and dry' },
      { t: 'Clear film over the hole', d: 'you must <b>see</b> the site. No tape on top of it' },
      { t: 'Fix the hub and a loop of tubing', d: 'a pull hits the loop, not the vein' },
      { t: 'Date, time, gauge, initials', d: 'and chart the site and number of tries' }],
      warn: 'Change the film when it is <b>damp, loose or dirty</b>, and at least every 7 days, per policy.' },
    { label: 'Flush it', icon: 'droplets', steps: [
      { t: 'Scrub the hub, let it dry', d: 'at least 5 s, many units 15' },
      { t: 'Saline, 10 mL syringe', d: '5–10 mL, per policy' },
      { t: 'Push, pause, push, pause' },
      { t: 'Look and feel above the site', d: 'swelling, cold, pain?' },
      { t: 'Clamp in the right order for your cap', d: '<b>Negative-pressure cap:</b> clamp while you still push. <b>Positive-pressure:</b> syringe off first, then clamp. <b>Neutral:</b> either way' }],
      warn: '<b>It won’t flush? Don’t force it.</b> Kink or clamp? If not, take it out.' },
    { label: 'Before a vesicant', icon: 'warn', steps: [
      { t: 'Right vein?', d: 'forearm, not hand, wrist or elbow' },
      { t: 'Blood return, brisk' },
      { t: 'Flushes easily, no swelling, no pain', d: 'both tests must pass' },
      { t: 'Site in view, arm out of the blanket', d: 'BP cuff on the other arm' },
      { t: 'Second good IV, antidote known', d: 'where is it kept? Who orders it?' },
      { t: 'Tell him: “Burning? Call me right away”' }],
      warn: '<b>One test fails = do not start.</b> Vesicant = a drug that can kill tissue if it leaks. Test again before every dose and per policy during a drip.' }
  ] };
  D.ivoften = { title: 'Each dot = one look', rows: [
    { label: 'Awake, can tell you', sub: 'every 4 h', every: 240, sev: 'normal', text: '<b>At least every 4 hours</b>, and with every drug and every flush. Ask: “Does it hurt?”' },
    { label: 'ICU, sedated, confused', sub: 'every 1–2 h', every: 120, sev: 'moderate', text: '<b>Every 1–2 hours.</b> This patient will not tell you. The dots show every 2 hours; hourly is safer with a drip.' },
    { label: 'Pressor or vesicant drip', sub: 'hourly or more', every: 60, first: [15, 60], sev: 'critical', text: '<b>At least hourly; many protocols say every 15 minutes in the first hour.</b> Units differ (some use 2 hours): know yours.' }
  ], note: '<b>Look, touch, ask, compare with the other arm.</b> A pump does not notice a leak: it keeps pushing, often with no alarm.' };
  D.keep = { title: 'Keep it or take it out?', a: { label: 'Keep it', icon: 'check' }, b: { label: 'Take it out', icon: 'x' }, items: [
    { cue: '<b>Day 5.</b> Forearm. Clean, no pain, flushes well. Antibiotics for 2 more days.', ans: 'a', why: 'Most guidance today: change it <b>when there is a reason</b>, not by the calendar. Some hospitals still set a day limit.' },
    { cue: 'Placed in a hurry during a code last night. Nobody scrubbed. Looks fine now.', ans: 'b', why: '<b>Not placed cleanly = out within 24–48 hours</b>, sooner if you can. Get the new one first.' },
    { cue: 'Sore, pink, and you feel a hard cord above it.', ans: 'b', why: 'That is phlebitis. A flush will not fix it.' },
    { cue: 'Site is perfect. One edge of the film has lifted.', ans: 'a', why: 'Change the <b>dressing</b>, not the IV.' },
    { cue: 'He has 3 IVs. Two were not used since yesterday. He is stable and moves to the floor.', ans: 'b', why: 'Each extra IV is one more door for germs. Take out the idle ones. Keep what the plan needs.' }
  ], done: '<b>Every day: still needed? Still healthy?</b> One “no” and it comes out.' };

  /* ---------- 5) read the site ---------- */
  D.readTabs = { tabs: [{ label: 'Eight sites', icon: 'eye', show: ['ivsite'] }, { label: 'How big is the leak?', icon: 'gauge', show: ['ivgrade'] }] };
  D.ivsite = { title: 'Tap a site', light: 'Lighter skin', dark: 'Darker skin', items: [
    { id: 'good', label: 'Healthy', sev: 'normal', see: 'Flat, dry, same color and warmth as the other arm. No pain.', act: ['Keep it. Chart what you saw', 'Still needed today?'] },
    { id: 'phleb', label: 'Phlebitis', sev: 'moderate', see: '<b>The vein is angry.</b> Sore, warm, red line, later a hard cord.', dark: '<b>Red may look purple or darker.</b> Feel for heat and a cord.', act: ['<b>Stop and take it out</b> at two signs, for example pain + redness', 'Warm pack, raise the arm', 'New IV, other arm. Ask why: drug, size, joint?'] },
    { id: 'infil', label: 'Infiltration', sev: 'severe', see: '<b>Harmless fluid beside the vein.</b> Puffy, cool, tight, pale. Drip slows.', dark: '<b>Pale is hard to see.</b> Feel for cool and tight, compare arms.', act: ['<b>Stop.</b> Sure it is not a vesicant? Take it out', 'Raise the arm. Warm or cool pack, per policy', 'New IV, other arm. Measure it, check again'] },
    { id: 'extra', label: 'Extra\u00advasation', sev: 'critical', see: '<b>A tissue-killing drug leaked.</b> Burning, blanched or dusky. Blisters may come hours or days later.', dark: '<b>Look for gray or darker skin.</b> Believe the pain.', act: ['<b>Stop. Leave the catheter in. No flush</b>', 'Draw back, call, antidote', 'Practice it in “It leaked”'] },
    { id: 'infect', label: 'Infection', sev: 'critical', see: '<b>Pus, spreading redness, heat.</b> Maybe fever.', dark: '<b>Redness may look purple.</b> Feel for heat and firmness.', act: ['<b>Take it out</b>, new IV in the other arm', 'Call. Culture the pus or blood, per order', 'Fever, fast heart, low BP? Think sepsis'] },
    { id: 'hema', label: 'Hematoma', sev: 'moderate', see: '<b>Blood under the skin.</b> Blue lump, often right after a stick.', dark: '<b>Bruise looks almost black.</b> Feel for the lump.', act: ['Tourniquet off, take it out', '<b>Press until it stops</b>, longer on blood thinners', 'Growing, tight or numb? Call'] },
    { id: 'nerve', label: 'Nerve hit', sev: 'severe', see: '<b>Electric shock</b> into the fingers, tingling, numb.', act: ['<b>Stop and take it out at once.</b> Don’t search around', 'New spot, away from the wrist', 'Still numb or weak? Call and chart it'] },
    { id: 'artery', label: 'In an artery', sev: 'critical', see: '<b>Bright blood that pulses</b>, runs up the tubing. Hand may turn pale and hurt.', dark: '<b>Look at palm and nail beds</b> for pale color.', act: ['<b>Give nothing through it</b>', 'Nothing given yet? Take it out, press firmly, check pulse and fingers', '<b>Drug already in? Stop, leave the catheter in, call now</b>'] }
  ] };
  D.ivgrade = { title: 'Say how bad it is', slider: 'Slide', grades: [
    { label: 'Grade 0', sev: 'normal', text: 'Nothing to see or feel.' },
    { label: 'Grade 1', sev: 'moderate', text: '<b>Under 1 inch.</b> Pale, cool, maybe sore.' },
    { label: 'Grade 2', sev: 'severe', text: '<b>1 to 6 inches.</b> Pale, cool, maybe sore.' },
    { label: 'Grade 3', sev: 'severe', text: '<b>Over 6 inches.</b> Shiny, cool, hurts, maybe numb.' },
    { label: 'Grade 4', sev: 'critical', text: '<b>Tight, pits when pressed, bruised, poor blood flow.</b> Also: <b>any</b> leak of blood, an irritant or a vesicant, however small it looks.' }
  ], note: 'An older, widely used scale, in our own words. Newer tools compare the swelling with the arm length. Chart the one your hospital uses, plus <b>size in inches, color, warmth, pain, pulse, finger movement</b>.' };

  /* ---------- 6) it leaked ---------- */
  D.leakTabs = { tabs: [{ label: 'Pressor leak', icon: 'warn', show: ['ivleak'] }, { label: 'Warm or cold?', icon: 'thermo', show: ['ivtemp'] }] };
  D.ivleak = { title: 'You are there. Act.', who: '<b>Ms. G.</b> Norepinephrine in her right forearm. The skin is white, cold, hard. She moans. A second good IV is in her left arm.', acts: [
    { id: 'stop', label: 'Stop that pump', icon: 'block' }, { id: 'line', label: 'Restart, left arm', icon: 'pump' }, { id: 'call', label: 'Call, get an order', icon: 'phone' },
    { id: 'draw', label: 'Disconnect, draw back', icon: 'syringe' }, { id: 'mark', label: 'Mark it, photo', icon: 'ivcam' }, { id: 'anti', label: 'Phentolamine', icon: 'flask' },
    { id: 'warm', label: 'Dry warm pack', icon: 'ivsun' }, { id: 'lift', label: 'Raise the arm', icon: 'ivup' }, { id: 'out', label: 'Take the catheter out', icon: 'x' },
    { id: 'flush', label: 'Flush it clear', icon: 'droplets' }, { id: 'cold', label: 'Cold pack', icon: 'snow' }, { id: 'rub', label: 'Rub it softly', icon: 'hand' }, { id: 'slow', label: 'Slow the drip', icon: 'clock' }],
    ok: {
      stop: '<b>Leak stopped. Leave the catheter in.</b> Her BP will fall now: be quick.',
      line: '<b>Pressor is back on</b> in a tested vein. No BP cuff on this arm. Watch BP closely: titrate per order.',
      call: '<b>“Norepinephrine leaked, right forearm, 3 inches, white and cold. I need phentolamine.”</b>',
      draw: '<b>Tubing off, small syringe on, pull gently.</b> Every drop out helps. Nothing comes? Go on.',
      mark: '<b>Now everyone can see if it grows.</b> Chart time, drug, size, pulse, feeling.',
      anti: '<b>The provider or trained nurse injects it into the area.</b> Skin should turn pink. It can drop BP. Best early, label says within 12 hours.',
      warm: '<b>Warm opens the vessels.</b> Dry pack, skin checked often. Follow your chart for how long.',
      lift: '<b>Swelling drains.</b> But if you suspect compartment syndrome: heart level only.',
      out: '<b>Now it can come out.</b> Light dressing, no pressure on the area.' },
    no: {
      flush: '<b>No.</b> A flush pushes more drug into the tissue.',
      cold: '<b>No.</b> Cold tightens vessels, just like the drug does.',
      rub: '<b>No.</b> Rubbing spreads the drug and hurts the skin.',
      slow: '<b>No.</b> Slower still leaks.' },
    early: { first: '<b>First stop that pump.</b> It is still pushing drug into her arm.', order: '<b>You need an order</b> or a protocol. Call first.', last: '<b>Not yet.</b> Draw back first, and get the antidote in. The catheter may still be needed.' },
    low: '<b>BP is falling: the pressor is off.</b> Restart it in the good IV. With a helper, do both jobs at once.',
    done: '<b>Skin and BP are both safe for now.</b> Lowest MAP: {min}. Check the arm often: size, color, pulse, fingers. Damage can show days later.' };
  D.ivtemp = { title: 'Warm or cold? Ask: which drug?', cols: [
    { id: 'warm', label: 'WARM: spread it out', items: [
      { name: 'Pressors', anti: '<b>Phentolamine</b> per order: label 5–10 mg in 10 mL saline, into the area, within 12 h. None? Ask about nitroglycerin paste.', text: 'Cold makes it worse. <b>Vasopressin:</b> phentolamine may help less; nitroglycerin paste is often preferred.' },
      { name: 'Calcium', anti: 'Hyaluronidase may be used, per order', text: 'Most charts say warm; no trial proves it. Hard lumps can show up later.' },
      { name: 'Potassium', anti: 'Hyaluronidase may be used, per order', text: 'Stings early: listen to the patient. Warm in most charts, weak proof.' },
      { name: 'Vancomycin', anti: 'Hyaluronidase may be used, per order', text: 'Very acidic. Charts differ on the pack: check yours.' },
      { name: 'Vincristine', anti: 'Hyaluronidase, per order', text: '<b>Never cold:</b> it makes ulcers worse. Same for other vinca drugs.' }] },
    { id: 'cold', label: 'COLD: hold it', items: [
      { name: 'Doxorubicin', anti: '<b>Dexrazoxane</b> by IV in another large vein, first dose <b>within 6 h</b>, 3 days in all, per oncology', text: '<b>Cold pack off 15 minutes before</b> dexrazoxane, so blood can carry it in. Same for other anthracyclines.' }] },
    { id: 'ask', label: 'EITHER: policy', items: [
      { name: 'CT contrast', anti: 'None proven', text: 'Raise the arm, warm or cold per policy. <b>Surgeon if</b> more swelling or pain, blisters, numb or pale fingers.' }] }
  ], note: '<b>Dry packs, never wet.</b> For chemo: 15–20 minutes, 3–4 times a day, for 2–3 days. Proof is thin and charts differ: <b>your hospital’s chart and pharmacist win.</b>' };

  /* ---------- 7) blood draws + air ---------- */
  D.draw = { sets: [
    { label: 'Blood draw', icon: 'flask', steps: [
      { t: 'Best: the other arm', d: 'or <b>below</b> the running IV. Never a fistula arm' },
      { t: 'From an IV? Best when it is brand new', d: 'later draws break more cells' },
      { t: 'Stop the drips at least 2 minutes', d: 'never stop a pressor for a lab' },
      { t: 'Draw and discard first', d: 'amount per policy. Pull gently' },
      { t: 'Label at the bedside, flush, restart' }],
      warn: '<b>Glucose 900 or K⁺ 7.8 out of nowhere?</b> Drip in the sample, or broken cells. Look at the patient, tell the team, redraw from a clean site.' },
    { label: 'Keep air out', icon: 'droplets', steps: [
      { t: 'Prime all tubing, tap out bubbles' },
      { t: 'Screw-lock every connection' },
      { t: 'Don’t let a bag run dry' },
      { t: 'Clamp before you open' }],
      warn: '<b>Sudden gasp, BP and SpO₂ drop?</b> Clamp, left side, head down, <b>100% O₂</b>, call. Rare with arm IVs, more common with a <a href="' + CVC + '">central line</a>.' }
  ] };

  /* ---------- 8) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'bolt', label: 'Tight arm, terrible pain', when: 'after a leak or IO', sev: 'critical', signs: ['<b>Pain far worse than it looks</b>, worse when you stretch the fingers', 'Rock-hard, tingling, weak. <b>A pulse does not rule it out:</b> it goes last'], do: ['<b>Compartment syndrome: minutes count.</b> Stop the infusion, loosen everything, arm at heart level', '<b>Say:</b> “IV leak, right forearm rock-hard, screams when I stretch her fingers. I need a surgeon now.”'] },
    { icon: 'heart', label: 'Pressor leaked', when: 'white, cold, hard skin', sev: 'critical', signs: ['Pain, or a sedated patient who grimaces', 'BP dropping with no reason: the drug is not reaching the blood'], do: ['<b>Stop, restart elsewhere, draw back, antidote</b>', '<b>Say:</b> “Norepinephrine leaked at 02:10, left forearm. It runs in the right arm now. I need phentolamine.”'] },
    { icon: 'hand', label: 'Hand pale, burning, after a push', when: 'drug in an artery', sev: 'critical', signs: ['Pain shoots <b>down</b> to the fingers', 'Blood pulses in the tubing'], do: ['<b>Stop. Leave the catheter in.</b> Check pulse, color, feeling', '<b>Say:</b> “I think the drug went into an artery. Fingers are white. Catheter is still in. Come now.”'] },
    { icon: 'thermo', label: 'Fever and a bad site', when: 'any day', sev: 'severe', signs: ['Pus, red streak, chills', 'HR up, BP down, new confusion'], do: ['<b>Out with it.</b> New IV, cultures, no delay for antibiotics', '<b>Say:</b> “Pus at the IV, 102.6, BP 94 over 50. I am worried about sepsis.”'] }
  ] };

  /* ---------- 9) mini case ---------- */
  D.case = {
    title: 'Mr. J, 58, septic shock',
    intro: 'Two liters in, still low. One IV: a <b>22 G in his left hand</b>. No central line yet.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    start: { hr: 122, sbp: 76, dbp: 43, spo2: 94 },
    steps: [
      { label: 'Site', cue: 'Order: norepinephrine 5 mcg/min, peripheral is allowed by policy. Central line in about an hour. Where does it go?', options: [
        { text: 'The 22 G in his left hand', why: 'Small vein, hand: the worst place for a pressor.' },
        { text: 'Wait for the central line', why: 'MAP is 54 now. An hour is too long.' },
        { text: 'A new 20 G in his right forearm', ok: true, why: 'Straight, bigger vein, away from joints. You also place a 20 G in the left forearm as plan B.' },
        { text: 'A new 20 G inside his right wrist', why: 'Nerves, tendons and a joint.' }] },
      { label: 'Test', cue: 'The 20 G is in his right forearm. What must be true before you press start?', options: [
        { text: 'It flushes, so blood return is not needed', why: 'It can flush into the tissue.' },
        { text: 'Blood returns, and a flush makes no swelling', ok: true, why: 'Both. Then: site uncovered, BP cuff on the other arm, look every 15 minutes at first.' },
        { text: 'The pump runs for 5 minutes with no alarm', why: 'Pumps often stay quiet during a leak.' },
        { text: 'He says that it does not hurt right now', why: 'Helpful, but he is drowsy. Test the line.' }], after: { hr: 108, sbp: 102, dbp: 50 } },
      { label: 'Leak', cue: '<b>Two hours later.</b> The central line is delayed. Skin around the IV: white, cold, tight, 3 inches. First move?', options: [
        { text: 'Flush it to see if it still works', why: 'That pushes more drug into the skin.' },
        { text: 'Pull it out and hold pressure', why: 'You lose the way to draw drug back. Pressure spreads it.' },
        { text: 'Turn it down and look in 15 minutes', why: 'It keeps leaking.' },
        { text: 'Stop it there, restart in the left forearm', ok: true, why: 'Skin and BP both saved. Take the BP cuff off the left arm, test the IV, then start at the ordered dose. No cuff on the leaking arm either: use a leg.' }], after: { hr: 118, sbp: 90, dbp: 44 } },
      { label: 'Treat', cue: 'The pressor runs on the left. The old catheter is still in his right arm. Next?', options: [
        { text: 'Draw back, call, ask for phentolamine', ok: true, why: 'Then mark the edge, raise the arm, dry warm pack. The catheter comes out afterward.' },
        { text: 'Ice pack for 20 minutes, then call', why: 'Cold tightens vessels that are already too tight.' },
        { text: 'Take a photo and tell the next shift', why: 'The antidote works best early.' },
        { text: 'Wrap it firmly to stop the swelling', why: 'Pressure on starving skin makes it worse.' }], after: { hr: 104, sbp: 106, dbp: 52 } },
      { label: 'Later', cue: '<b>One hour later.</b> The skin is pink again, but the forearm is rock-hard. He cries out when you straighten his fingers. Pulse is there.', options: [
        { text: 'The pulse is there, so check again in an hour', why: 'The pulse goes last. By then muscle is dead.' },
        { text: 'Give pain medicine and raise the arm higher', why: 'High up means less blood gets in. And the cause stays.' },
        { text: 'Heart level, loosen all, surgeon now', ok: true, why: 'Pain with stretch + a hard arm = compartment syndrome until proven otherwise.' },
        { text: 'A new warm pack, and massage the arm', why: 'It loses time and adds harm.' }] }
    ],
    summary: '<b>Good vein, two tests, eyes on it.</b> Leak: stop, restart elsewhere, draw back, antidote. Then keep watching the arm: hard + painful = surgeon.'
  };

  /* ---------- 10) exam panel + questions ---------- */
  var TP = {
    inf: 'IV infiltration', cel: 'Cellulitis', hai: 'Healthcare-associated infections',
    dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)',
    prev: 'Monitor and implement strategies to prevent hospital acquired infections', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Integumentary (IV infiltration = I.C.5b)', icon: 'hand', items: [TP.inf, TP.cel] },
      { label: 'Multisystem', icon: 'virus', items: [TP.hai] },
      { label: 'Nursing actions', icon: 'check', items: [TP.dev, TP.prev, TP.emerg] }
    ],
    source: 'A supporting skill, not a numbered test-plan item of its own. It supports item I.C.5b, IV infiltration. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First move', plan: [TP.inf, TP.emerg], q: 'Ms. K gets norepinephrine through a forearm IV. The nurse finds the skin around it pale, cool and firm. The pump shows no alarm. What should the nurse do first?',
      options: ['Flush the line to check that it is open', 'Stop the infusion at that site', 'Remove the catheter and apply pressure', 'Lower the rate and call the provider'], answer: 1,
      why: 'Every second pushes more drug into the tissue. Stop it there, leave the catheter in, restart it in another good IV, draw back and call for the antidote. A quiet pump proves nothing.' },
    { tag: 'Warm or cold', plan: [TP.inf, TP.dev], q: 'Vasopressor has leaked into a patient’s arm. The provider asks for a compress. Which one fits, and why?',
      options: ['Cold, because it keeps the drug in one place', 'Cold, because it numbs the pain and swelling', 'Warm and wet, because moisture softens the skin', 'Warm and dry, because it opens narrowed vessels'], answer: 3,
      why: 'The drug clamps the vessels shut. Cold adds to that. Warmth opens them. Wet packs damage fragile skin.' },
    { tag: 'Antidote', plan: [TP.inf, TP.dev], q: 'Dopamine leaked around a peripheral IV 40 minutes ago. Which order should the nurse expect?',
      options: ['Phentolamine injected into the area', 'Dexrazoxane by IV in the other arm', 'Protamine by slow IV push', 'Naloxone injected into the area'], answer: 0,
      why: 'Phentolamine blocks the vessel squeeze. It works best early; the label gives a 12-hour limit. Dexrazoxane is for anthracycline chemo.' },
    { tag: 'Site choice', plan: [TP.inf], q: 'Mr. B has stage 4 kidney disease and no fistula yet. He needs an IV for 2 days of a mild antibiotic. Which site is best?',
      options: ['Cephalic vein in the forearm', 'Median cubital vein at the elbow', 'Back of the hand', 'Basilic vein in the upper arm'], answer: 2,
      why: 'The forearm and upper-arm veins may be needed for a fistula. The back of the hand saves them. The drug is mild and the course is short.' },
    { tag: 'Insertion', plan: [TP.inf], q: 'While placing an IV, the nurse sees blood in the chamber. What is the next step?',
      options: ['Lower the angle and advance 1 to 2 mm', 'Push the needle in to the hub', 'Slide the catheter off right away', 'Remove the needle and connect tubing'], answer: 0,
      why: 'At first flash only the needle tip is inside. The catheter starts a little behind it. Lower, go a tiny bit further, then slide the catheter while the needle stays still.' },
    { tag: 'It got stuck', plan: [TP.inf, TP.emerg], q: 'A catheter stops halfway into the vein after the needle has been pulled back. A coworker says: “Push the needle back in, it will stiffen it.” Why is this unsafe?',
      options: ['The needle is no longer sterile', 'The needle can cut off a piece of the catheter', 'The needle will be too short to help', 'The vein will clot around the needle'], answer: 1,
      why: 'The needle can go through the soft wall and shear it. The piece can travel to the heart or lungs. If policy allows, try one gentle float with a flush. Still stuck? Take it out and start with a new catheter.' },
    { tag: 'Phlebitis', plan: [TP.inf, TP.hai], q: 'Mr. S has an IV in his left forearm. It hurts, a red line runs up the vein, and the nurse feels a cord. It still flushes. What is the best action?',
      options: ['Keep it, since it flushes, and check in 4 hours', 'Slow the drip and put a cool pack on it', 'Change the dressing and flush it with saline', 'Remove it, warm pack, and use the other arm'], answer: 3,
      why: 'Pain, redness and a cord mean the vein is inflamed. A working IV can still do harm. Remove it, comfort with warmth, and place a new one elsewhere.' },
    { tag: 'Compartment syndrome', plan: [TP.emerg, TP.inf], q: 'Ninety minutes after a large IV leak, Ms. T says her forearm pain is unbearable. It is tense, and stretching her fingers makes her scream. Her radial pulse is present. What should the nurse do?',
      options: ['Raise the arm on three pillows and recheck', 'Wait, because the pulse shows good blood flow', 'Call for an urgent surgical evaluation', 'Wrap the forearm to control the swelling'], answer: 2,
      why: 'Pain out of proportion and pain with stretch come early. Pulse loss comes late. Keep the arm at heart level, remove anything tight, and get a surgeon.' },
    { tag: 'When to change', plan: [TP.hai, TP.prev], q: 'Four patients have peripheral IVs. Which IV should the nurse replace first?',
      options: ['Placed 3 days ago in the forearm, clean and painless', 'Placed 20 hours ago during a code, skin not cleaned', 'Placed yesterday, dressing damp after a bath', 'Placed 4 days ago, used every 6 hours, flushes well'], answer: 1,
      why: 'A line placed without clean technique should be out within 24 to 48 hours. Healthy IVs are changed for a reason, not a date (follow local policy). A damp film needs a new film.' },
    { type: 'sata', tag: 'Before a vesicant', plan: [TP.inf, TP.prev], q: 'A vesicant will run through a peripheral IV. Which checks should the nurse make before starting? Select all that apply.',
      options: ['Blood returns when the syringe is pulled back', 'The arm is covered with a blanket to keep it warm', 'A saline flush causes no swelling or pain', 'The site is over the wrist so it is easy to see', 'The antidote and who can order it are known'], answer: [0, 2, 4],
      why: 'Both tests must pass, and the plan for a leak must be ready. A blanket hides the site. The wrist is a joint with nerves near the skin.' }
  ];

  D.refs = {
    list: [
      'Infusion Nurses Society. Infusion Therapy Standards of Practice. 9th ed. J Infus Nurs. 2024;47(1S Suppl 1):S1-S285.',
      'Association for Vascular Access. Standards of care for peripheral intravenous catheters: evidence-based expert consensus. J Assoc Vasc Access. 2024;29(3):15-26. doi:10.2309/java-d-24-00011',
      'Gorski LA, Hallock D, Kuehn SC, Morris P, Russell JM, Skala LC. Recommendations for frequency of assessment of the short peripheral catheter site. J Infus Nurs. 2012;35(5):290-292.',
      'Chopra V, et al. The Michigan Appropriateness Guide for Intravenous Catheters (MAGIC). Ann Intern Med. 2015.',
      'Centers for Disease Control and Prevention. Guidelines for the prevention of intravascular catheter-related infections: summary of recommendations. cdc.gov/infection-control.',
      'National Kidney Foundation. KDOQI clinical practice guideline for vascular access: 2019 update. kidney.org.',
      'American Heart Association. 2025 Guidelines for CPR and ECC, Part 9: Adult advanced life support. cpr.heart.org.',
      'Merck Manual Professional Version. How to insert a peripheral intravenous catheter; How to do ultrasound-guided peripheral intravenous catheter insertion. merckmanuals.com.',
      'Lippincott NursingCenter. Pocket card: IV catheter sizes and flow rates. February 2025. nursingcenter.com.',
      'Thomas T, et al. ONS and ASCO guideline on the management of antineoplastic extravasation. JCO Oncol Pract. 2026;22(6):924-938. doi:10.1200/OP-25-00579',
      'University of Illinois Chicago, Drug Information Group. What are current recommendations for treatment of drug extravasation? February 2021. dig.pharmacy.uic.edu.',
      'Tarpey A, Narechania S, Malesker M. What is the optimal approach to infiltration and extravasation of nonchemotherapy medications? Cleve Clin J Med. 2023;90(5):292-296. doi:10.3949/ccjm.90a.22029',
      'Loubani OM, Green RS. A systematic review of extravasation and local tissue injury from administration of vasopressors through peripheral intravenous catheters and central venous catheters. J Crit Care. 2015;30(3):653.e9-653.e17. doi:10.1016/j.jcrc.2015.01.014',
      'US prescribing information: phentolamine mesylate for injection; dexrazoxane (Totect).',
      'American College of Radiology. ACR Manual on Contrast Media: extravasation of contrast media. acr.org.',
      'Intravenous infiltration resulting in compartment syndrome: a systematic review. 2015. PubMed 26241617.',
      'World Federation of Societies of Anaesthesiologists. Anaesthesia Tutorial of the Week 498 (accidental injection into an artery). resources.wfsahq.org.',
      'Flushing peripheral intravenous catheters: a scoping review. 2025. PMC12364367.',
      'Open RN. Nursing Advanced Skills, chapter 1.3: Peripheral IV access. wtcs.pressbooks.pub/nursingadvancedskills.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries only. No source here was read in full, and the current INS wording was not seen. The Chicago drug group posted a newer extravasation page in September 2026; only a short extract was seen, so the 2021 page is listed. Usual teaching without a source text: tourniquet under 1–2 minutes for an IV, a 30-second scrub, the photo, pressing after a missed artery. Sources differ on: how often to look at a pressor site (15 minutes to 2 hours), routine changes, IVs after lymph node surgery, warm or cold for calcium, potassium, vancomycin and contrast. Your order, policy, pharmacist and the drug label come first.',
    disclaimer: 'For education only. Patients are fictional and pictures are simplified. Follow provider orders, your unit’s policy and the device instructions, and get checked off before you do these skills on a patient.'
  };

  window.SHOCK_DATA = D;
})();
