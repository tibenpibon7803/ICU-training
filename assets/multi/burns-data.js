/*
 * Burns — STANDARD-format lesson (Multisystem 3, test plan I.E.3). Page data for ShockUI + LessonUI (redflags, case)
 * + IcpUI icpick (assets/skills/icp.js) + MultiUI mubed (assets/multi/mods.js) + BurnUI budepth, bunines, busmoke, bufluid, buurine (assets/multi/burns.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract, summary or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  No full text could be opened: PMC asked for a CAPTCHA (stopped there), other hosts were not reachable. So nothing below is [F].
 *  DEPTH      [S] Superficial = outer skin, painful, red, heals in days, not counted in TBSA (UpToDate extract). Superficial partial = blisters, moist pink, blanches, brisk refill, very painful, usually under 14 days to 3 weeks;
 *             deep partial = refill slow (over 2 s), feeling reduced or patchy, over 3 weeks (one source 21-60 days), scars, often grafted; full = leathery, no refill, no feeling except at the edge, does not heal on its own (NSW ACI, Basics of Burn Care, Merck).
 *  NINES      [T] Adult rule of nines: head 9, each arm 9, front trunk 18, back trunk 18, each leg 18, groin 1. [S] Patient's palm WITH fingers = about 1% (range 0.8-1; one source says without fingers).
 *  FLUID      [S] ABA guideline (Cartotto 2024): adults with 20% TBSA or more; start from 2 mL/kg/%TBSA, not 4, to lower volume; consider albumin in the first 24 h, more so in larger burns; no recommendation on high-dose vitamin C.
 *             [S] ABLS 2018: adult thermal 2 mL, high-voltage electrical 4 mL (all ages), LR, half in the first 8 h. One center uses 3 mL for electrical. Parkland = 4 mL. [T] Clock starts at the burn, not at arrival.
 *             [S] Rates before the size is known (ABLS 2018): 5 y and younger 125, 6-13 y 250, 14 y and older 500 mL/h LR. The 2023 manual copy: 6-12 y 250, 13 y and older 500.
 *             [S] Urine: adult about 0.5 mL/kg/h, 30-50 mL/h; electrical with pigment 75-100 mL/h (Kansas and Lubbock burn centers; Alaska guideline 1-2 mL/kg/h).
 *             [S] Electrical: deep damage is not counted in formulas based on skin burn percent; urine sets the rate, one review goal 1 mL/kg/h (Culnan 2018 abstract); a cohort found skin size a poor guide, mainly under 12% (search extract).
 *             [S] 30-50 mL/h for most adults: Vanderbilt 2025 and UAB protocols. Obesity: actual weight overestimates need (review extract), so the page says to ask for the goal.
 *  CREEP      [S] 250 mL/kg in 24 h (Ivy index) = high risk of abdominal compartment syndrome. Average given in 48 studies 5.2 mL/kg/%TBSA. [L] Bladder pressure over 20 mmHg + new organ failure = abdominal compartment syndrome (acs-abd-data.js).
 *  AIRWAY     [S] Soot, singed nose hair, burned face or mouth, hoarse voice, stridor; swelling peaks between about 8 and 48 h (sources differ). Burned face + mild hoarseness alone does not always mean a tube: early look and expert decision (reviews differ).
 *  CO         [S] COHb half-life: room air 3-6 h, 100% oxygen 30-90 min (often quoted 60-90). Model on the page: 5 h and 75 min [T]. Normal pulse oximeter reads falsely normal; blood co-oximetry decides (StatPearls and other extracts).
 *             [S] Symptoms by level differ between sources (headache 10-20%, confusion 15-40%). Start value 40% and true value = 99 - COHb are a teaching model [T].
 *  CYANIDE    [S] Think of it with smoke + severe acidosis or lactate of 8-10 mmol/L or more. Hydroxocobalamin 5 g IV over 15 min, may repeat 5 g (US label). Red skin and urine, many lab tests wrong (urine color tests about 48 h or longer), dialysis machine alarms; draw blood first (label, ASHP). Red skin up to 15 days, urine up to 35 days (EMA summary). [T] BP can rise during the infusion, own IV line.
 *  ESCHAR     [S] Ring-shaped deep burn that cuts off flow or breathing; high vent pressures; pulses alone are unreliable; full-thickness skin does not feel, deep partial does: IV opioid (Merck, ACI, Tintinalli). [T] hourly Doppler, lines of the cuts as drawn.
 *  TIME       [S] Emergent: K up, Na down, Hct up; from about 48-72 h diuresis: K down, Na down, Hct down (nursing education extracts).
 *             [S] Room 28-30 C (ESPEN); tube feeding within 12 h (ESPEN) to 24 h (JBI); protein 1.5-2 g/kg/day. Cautious: one adult propranolol trial showed the same mortality, so the drug is only named.
 *  OTHER      [S] Chemical: flush without delay, longer than for heat, until skin pH is normal; hydrofluoric acid: water, then calcium gluconate gel, low serum calcium. Tar: cool water until hard. Sodium, potassium, lithium metal: no water at first, cover with oil until the metal is out (1988 case reports; 2026 surgicalcriticalcare.net guideline: mineral oil for lithium, wet saline dressing also allowed). [T] brush dry powder off first; leave the tar, soften with ointment.
 *             [S] Electrical: EKG, pigment, high voltage = 1,000 V or more. Frostbite: water 37-39 C, about 30 min, no refreezing; clot drug within 24 h, iloprost up to 72 h (AAFP 2020 summary of WMS, Merck) or 48 h (AAFP blog 2026).
 *  WOUND      [S] No routine preventive IV antibiotics (ISBI, reviews). Infection: dark brown, black or purple spots, partial turns full, spreading redness, green fat, fast eschar separation. Sepsis clues: over 39 or under 36.5 C, HR over 110, platelets under 100,000 after day 3.
 *             [S] Silver sulfadiazine: white cells fall early, often recover; weak through eschar; may slow healing. Mafenide: painful, metabolic acidosis (carbonic anhydrase blocker), one review calls it obsolete. Silver nitrate 0.5%: very dilute, pulls out salts, stains black, rare methemoglobin. [T] low Na and Cl named; sulfa allergy: ask; mafenide goes through eschar.
 *  REFERRAL   [S] ABA guidelines for burn patient referral 2022, read through second-hand copies: full thickness; partial 10% TBSA or more; deep burns of face, hands, feet, genitals, perineum, joints; other illness or trauma; pain not controlled; all suspected inhalation; all chemical; high voltage, lightning; low voltage: consult and follow up.
 * PATIENTS (fictional), each used once. MAP = (SBP + 2 x DBP) / 3. All fluid math checked by script.
 *   Bedside: Mr. D 45, he, 80 kg, 36% (front trunk 18 + left arm 9 + front of right leg 9): 2 x 80 x 36 = 5,760; half 2,880; arrives at 1 h: 411 mL/h, then 180 mL/h. Urine goal about 40 mL/h.
 *   Case: Ms. R 34, she, 70 kg, 45% (front trunk 18 + right arm 9 + right leg 18): 6,300; half 3,150; 1 h old: 450 mL/h. 17 L = 243 mL/kg.
 *   Quiz: Mr. A, Ms. B (60 kg, 30%: 3,600; half 1,800 in 6 h = 300 mL/h), Mr. C, Mrs. G, Mr. E, Ms. H, Mr. K.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', CS = '../musculoskeletal/compartment-syndrome.html', ACS = '../gastrointestinal/abdominal-compartment-syndrome.html', RH = 'rhabdomyolysis.html', WD = '../skills/wound-drain-care.html', B = window.BurnUI || {};
  function face(i) { return B.face ? B.face(i) : ''; } function sh(l) { return B.shifts ? B.shifts(l) : ''; }
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '3. Burns' }],
    end: 'Done with burns?',
    next: { pre: 'Next', label: 'Rhabdomyolysis', href: RH },
    endLinks: [{ label: 'Related: compartment syndrome', href: CS, icon: 'legs' }, { label: 'Related: abdominal compartment syndrome', href: ACS, icon: 'gi' }, { label: 'Related: wound and drain care', href: WD, icon: 'bandage' }]
  };
  D.page = {
    title: 'Burns',
    lead: 'Airway first. Then size, fluid and urine. The skin looks worst, but the swelling kills.',
    eyebrow: 'CCRN test plan · Multisystem 3',
    format: { type: 'standard', min: 25 },
    hero: ['#3b1210', '#a63a1e', '#ffb067'],
    chips: ['Airway before skin', 'Clock starts at the burn', 'Urine drives the fluid'],
    sections: [
      { id: 'key', nav: 'Depth', title: 'How deep is it?', components: ['budepth'] },
      { id: 'nines', nav: 'Size', title: 'How big? Rule of nines', components: ['bunines'] },
      { id: 'air', nav: 'Airway', title: 'Airway: it swells shut', components: ['icpick@air'] },
      { id: 'smoke', nav: 'Smoke', title: 'After smoke, SpO₂ lies', components: ['busmoke', 'icpick@gas'] },
      { id: 'fluid', nav: 'Fluid', title: 'The fluid math', components: ['bufluid'] },
      { id: 'urine', nav: 'Urine', title: 'Then the urine is boss', components: ['buurine'] },
      { id: 'tight', nav: 'Too tight', title: 'Too tight: skin, belly, limb', components: ['icpick@tight'] },
      { id: 'time', nav: 'Time line', title: 'Hours, days, months', components: ['icpick@time'] },
      { id: 'kinds', nav: 'Not a flame', title: 'When it’s not a flame', components: ['icpick@kinds'] },
      { id: 'wound', nav: 'Drugs', title: 'Infection, creams, drugs', components: ['icpick@wound'] },
      { id: 'center', nav: 'Transfer', title: 'Call the burn center for', components: ['icpick@center'] },
      { id: 'bed', nav: 'Bedside', title: 'Bedside: Mr. D, house fire', components: ['mubed'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: garage fire', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.budepth = { items: [
    { label: 'Superficial', old: 'Old name: 1st degree', sev: 'mild', look: '<b>Red and dry.</b> No blisters. Like sunburn.', pain: 'Hurts', refill: 'Fast', heals: 'Days, no scar', count: '<b>No. Never count it</b>' },
    { label: 'Partial', old: 'Old name: 2nd degree, shallow', sev: 'moderate', look: '<b>Wet, pink, blisters.</b>', pain: '<b>The worst pain</b>', refill: 'Fast', heals: 'About 2 to 3 weeks', count: 'Yes' },
    { label: 'Deep partial', old: 'Old name: 2nd degree, deep', sev: 'severe', look: '<b>Patchy red and pale,</b> less wet.', pain: 'Less, more pressure', refill: '<b>Slow</b> or missing', heals: 'Over 3 weeks, scars. Often a graft', count: 'Yes' },
    { label: 'Full', old: 'Old name: 3rd degree', sev: 'critical', look: '<b>Leather: white, brown or black.</b> Dry.', pain: '<b>None in the middle,</b> pain at the edge', refill: 'None', heals: 'Needs a graft', count: 'Yes' }
  ], note: '<b>No pain is bad news.</b> Burns change over 2 to 3 days: look again at every dressing change.' };

  D.bunines = { go: 'fluid', tasks: [
    { label: 'One', ask: '<b>Blisters</b> on the whole front trunk and all around the left arm.', want: { tf: 1, laf: 1, lab: 1 }, ok: '<b>27%.</b> Trunk front 18, arm 4.5 + 4.5.' },
    { label: 'Two', ask: '<b>Deep burns</b> on both legs, all around.', want: { rlf: 1, llf: 1, rlb: 1, llb: 1 }, ok: '<b>36%.</b> Each leg is 18.' },
    { label: 'Three', ask: 'Whole back and the back of the head are <b>leather.</b> The face is <b>only red.</b>', want: { tb: 1, hb: 1, hf: 'r' }, ok: '<b>22.5%.</b> Back 18, head 4.5. The red face adds nothing.' }
  ], note: 'Adults only. A child has a bigger head and smaller legs: use a child chart. <b>Patient’s own palm with fingers = about 1%.</b>' };

  D.air = { cols: 5, start: 2, items: [
    { label: 'Hair', sev: 'moderate', art: face(0), rows: [['eye', 'See', 'burned nose hair and eyebrows. Fire in a <b>closed room.</b>'], ['search', 'Do', 'look in the mouth and throat now, and again every hour.', 'do']] },
    { label: 'Mouth', sev: 'severe', art: face(1), rows: [['eye', 'See', 'black spit, soot on the tongue, blisters in the mouth.'], ['phone', 'Do', 'call the airway expert to look inside. <b>Sit the patient up.</b>', 'do']] },
    { label: 'Voice', sev: 'severe', art: face(2), rows: [['butalk', 'Hear', '<b>hoarse, or changing</b> from one hour to the next.'], ['phone', 'Do', '<b>call now, tube tray at the bed.</b> A tube is easy today, maybe impossible tonight.', 'do']] },
    { label: 'Stridor', sev: 'critical', art: face(3), rows: [['butalk', 'Hear', 'high noise with each breath in. <b>The airway is almost shut.</b>'], ['phone', 'Do', 'emergency: most skilled person, surgical airway ready.', 'do']] },
    { label: 'Swelling', sev: 'critical', art: face(4), rows: [['clock', 'When', 'worst between about <b>8 and 48 hours.</b> Fluid makes it bigger.'], ['tube', 'Tube in', '<b>tie it, don’t tape</b> to burned skin. Loosen the ties as the face swells. A lost tube may not go back in.', 'do']] }
  ], note: 'Not every burned face needs a tube: an airway expert looks early and decides.' };

  D.busmoke = { co: 40, zones: [
    { max: 10, sev: 'normal', text: '<b>Nearly clear.</b> Keep 100% oxygen until the blood test and the patient are normal, per order.' },
    { max: 20, sev: 'moderate', text: 'Headache, nausea. The probe never showed it.' },
    { max: 101, sev: 'critical', text: '<b>Confused, dizzy, can collapse.</b> The heart is starving too: get an EKG.' }
  ], note: 'A teaching model that starts at 40%. Half is gone in 3 to 6 hours on room air, in about 60 to 90 minutes on 100% oxygen.' };

  D.gas = { cols: 2, start: 0, items: [
    { label: 'Carbon monoxide', sev: 'severe', rows: [['flask', 'Test', '<b>co-oximeter blood gas.</b> A normal finger probe and PaO₂ prove nothing.'], ['lungs', 'Do', '<b>100% oxygen</b> by tight mask or tube, right away. Don’t wait for the result. Coma or pregnant? Ask about a pressure chamber.', 'do']] },
    { label: 'Cyanide', sev: 'critical', rows: [['search', 'Think of it', 'smoke + coma, low BP or <b>lactate of 8 to 10 or more.</b> No fast test.'], ['syringe', 'Do', '<b>hydroxocobalamin 5 g IV over 15 min,</b> per order. Draw blood first <b>if it costs no time:</b> the drug turns skin and urine red and makes many lab results wrong.', 'do']] }
  ] };

  D.bufluid = { start: { kg: 80, tbsa: 36, h: 1 }, types: [
    { label: 'Flame, 2 mL', ml: 2, why: 'Burn guideline for adults: <b>start at 2 mL,</b> because 4 often gave too much.', uo: 'most adults <b>30 to 50 mL/h</b> (about 0.5 mL/kg/h). Very heavy or very small? Ask for the goal. Change the rate every hour per protocol.' },
    { label: 'Electric, 4 mL', ml: 4, why: 'High voltage burns muscle you <b>can’t see,</b> so the skin size is too small a guess. Some centers use 3.', uo: 'dark urine: <b>75 to 100 mL/h</b> until it is clear. Some goals are per kg.' },
    { label: 'Parkland, 4 mL', ml: 4, why: 'The older formula. Still in many books: <b>read which number the question gives you.</b>', uo: 'same goal, <b>30 to 50 mL/h</b> for most adults.' }
  ], texts: {
    small: '<b>Under 20%:</b> formula fluid is usually not needed. Drinking or a simple drip, per order.',
    smallE: '<b>Small skin burn, big damage inside.</b> The math is too low here. Call the burn center and let the urine set the rate.',
    late: '<b>Late start: the math squeezes the first half into fewer hours.</b> Don’t just run a very fast rate. The burn center sets the catch-up.',
    creep: '<b>Over 250 mL/kg in a day:</b> high risk of a tight belly. Ask early about albumin.'
  }, note: '<b>Lactated Ringer’s,</b> warmed. The clock starts <b>at the burn,</b> not at your door; the math here assumes nothing was given yet. <b>Size not known yet?</b> LR per hour: 14 years and up 500 mL, 6 to 13 years 250 mL, 5 and under 125 mL (a newer manual says 13 and up). All per order.' };

  D.buurine = { min: 0, max: 160, step: 5, start: 20, modes: [
    { label: 'Flame, 80 kg', color: '#f2c832', zones: [
      { max: 30, sev: 'severe', dir: 'up', text: '<b>Too dry.</b> Is the catheter open? Then raise the <b>rate</b> one step. No big bolus unless BP is falling: it leaks into the tissue.' },
      { max: 51, sev: 'normal', dir: 'ok', text: '<b>Just right.</b> Same rate, check again in an hour.' },
      { max: null, sev: 'moderate', dir: 'down', text: '<b>Too much is harm too.</b> MAP fine? Lower the rate one step. This is “fluid creep”. Sugar in the urine can fool you.' }] },
    { label: 'Electric, cola urine', color: '#6b3a16', zones: [
      { max: 75, sev: 'severe', dir: 'up', text: '<b>Broken muscle clogs the kidney.</b> More LR per order. See <a href="' + RH + '">Rhabdomyolysis</a>.' },
      { max: 101, sev: 'normal', dir: 'ok', text: '<b>75 to 100 mL/h.</b> Hold it here until the urine is clear, then back to the usual goal.' },
      { max: null, sev: 'moderate', dir: 'down', text: 'Enough. Step down, keep it flowing.' }] }
  ], toggle: { label: 'Belly tight, vent pressures up', sev: 'critical', word: 'Call now', text: '<b>If urine is low now, the kidney is squeezed, not dry.</b> Measure bladder pressure. Ask about albumin and a lower rate.' } };

  D.tight = { cols: 3, start: 0, items: [
    { label: 'Leather ring', sev: 'critical', art: B.eschar ? B.eschar() : '', rows: [['eye', 'See', 'deep burn <b>all around</b> an arm, leg or chest. It can’t stretch. Cold, blue, numb fingers, weak Doppler. Chest: pressures up, breaths small.'], ['scalpel', 'Do', '<b>call for escharotomy:</b> a cut through the dead skin. IV opioid: the edges feel it. Then it bleeds: watch.', 'do'], ['hand', 'Every hour', 'Doppler, refill, feeling. Limb up on pillows. Rings off at once.', 'do']] },
    { label: 'Belly', sev: 'critical', rows: [['eye', 'See', 'hard belly, less urine, higher vent pressures, after <b>lots</b> of fluid.'], ['gauge', 'Do', '<b>bladder pressure.</b> Over 20 mmHg with a new organ problem: emergency. <a href="' + ACS + '">Belly pressure</a>', 'do']] },
    { label: 'Muscle', sev: 'severe', rows: [['eye', 'See', 'pain when you stretch the toes or fingers, hard muscle. Common after <b>electric</b> burns. <b>A pulse does not rule it out.</b>'], ['phone', 'Do', 'surgeon now: opening the skin may not be enough. <a href="' + CS + '">Compartment syndrome</a>', 'do']] }
  ] };

  D.time = { cols: 3, start: 0, items: [
    { label: 'First 2 days', sev: 'critical', art: sh([['K⁺', '▲ high', 'hi'], ['Na⁺', '▼ low', 'lo'], ['Hct', '▲ thick', 'hi']]), rows: [['droplets', 'Why', 'pipes leak. Water swells the tissue, blood gets thick, broken cells spill K⁺.'], ['check', 'Do', 'airway, fluid, keep warm, <b>tetanus shot check.</b> IV pain drugs only: IM doses don’t absorb well.', 'do']] },
    { label: 'Day 3 to closed', sev: 'severe', art: sh([['K⁺', '▼ low', 'lo'], ['Na⁺', '▼ low', 'lo'], ['Hct', '▼ thin', 'lo']]), rows: [['droplets', 'Why', 'water comes back and leaves as urine. Watch the lungs.'], ['flame', 'Engine on high', 'HR, heat and sugar stay up for weeks. Muscle melts.'], ['bufood', 'Do', '<b>tube feed in the first 12 to 24 h,</b> protein 1.5 to 2 g/kg a day. Room 28 to 30 °C (82 to 86 °F). Early surgery and grafts.', 'do']] },
    { label: 'After', sev: 'normal', art: sh([['Scars', 'tighten', 'hi'], ['Mood', 'can fall', 'lo'], ['Itch', 'lasts', 'hi']]), rows: [['mubone', 'Do', '<b>start on day 1:</b> splints, stretch, walk. The comfortable position is the one that freezes the joint.', 'do'], ['butalk', 'Ask', 'sleep, nightmares, “How is it to look at your skin?”', 'do']] }
  ], note: 'Always check the real labs. Days are rough.' };

  D.kinds = { cols: 4, start: 0, items: [
    { label: 'Chemical', icon: 'flask', sev: 'severe', rows: [['bubrush', 'First', '<b>gown and gloves for you.</b> Clothes off. Dry powder: <b>brush it off,</b> then water.', 'do'], ['droplets', 'Then', '<b>flush, long,</b> until the skin pH is normal. Eyes too. Don’t mix acid with base. Call poison control.', 'do'], ['buban', 'No water', 'on sodium, potassium or lithium <b>metal.</b> Cover with mineral oil and call.', 'nv'], ['warn', 'Hydrofluoric acid', 'pain worse than it looks. <b>Calcium gel,</b> EKG, watch Ca²⁺.', 'nv']] },
    { label: 'Electric', icon: 'bolt', sev: 'critical', rows: [['warn', 'Trap', '<b>tiny skin wounds, big damage inside.</b> Look for two wounds.'], ['ecg', 'Do', '<b>EKG and monitor.</b> Urine color, CK, K⁺, hard muscles, spine if he fell.', 'do'], ['kidney', 'Dark urine', 'more fluid. <a href="' + RH + '">Rhabdomyolysis</a>', 'do']] },
    { label: 'Tar', icon: 'drop', sev: 'moderate', rows: [['droplets', 'First', '<b>cool it with water</b> until it is hard.', 'do'], ['buban', 'Never', 'peel it off. Ointment softens it later.', 'nv']] },
    { label: 'Frostbite', icon: 'bufrost', sev: 'info', rows: [['thermo', 'Do', '<b>warm water, 37 to 39 °C, about 30 min.</b> No rubbing. Never let it freeze again. Hurts a lot: opioid.', 'do'], ['phone', 'Call early', 'clot drugs only in the first day. Iloprost may still help for 2 to 3 days.', 'do']] }
  ] };

  D.wound = { cols: 4, start: 0, items: [
    { label: 'Infected?', sev: 'critical', rows: [['eye', 'See', '<b>dark brown, black or purple spots,</b> green, smell, redness spreading, a shallow burn that turns deep.'], ['thermo', 'Body', 'over 39 or under 36.5 °C, feeds not moving, sugar up, platelets down, confused.'], ['phone', 'Do', 'call: cultures, wound sample, surgeon. <b>Fever alone is common</b> in big burns.', 'do'], ['buban', 'Not routine', 'IV antibiotics “just in case”.', 'nv']] },
    { label: 'Silver cream', sev: 'moderate', rows: [['bujar', 'Name', 'silver sulfadiazine. Soothing, white.'], ['blood', 'Watch', '<b>white cells fall,</b> often in the first days. Sulfa allergy: ask first. Does not go through leather.']] },
    { label: 'Mafenide', sev: 'severe', rows: [['bujar', 'Name', 'mafenide. Goes <b>through</b> leather. Used on ears.'], ['ph', 'Watch', '<b>metabolic acidosis:</b> fast breathing, low bicarb. It burns: pain drug first.']] },
    { label: 'Silver nitrate', sev: 'moderate', rows: [['bujar', 'Name', 'silver nitrate 0.5% soaks.'], ['flask', 'Watch', '<b>Na⁺, Cl⁻ and K⁺ fall.</b> Stains everything black.']] },
    { label: 'Ringer’s', sev: 'info', rows: [['droplets', 'Give', '<b>warm,</b> by pump, per protocol. Two large IVs, through burned skin if you must.', 'do'], ['lungs', 'Watch', 'tight belly, wet lungs. Count every bag since the burn.']] },
    { label: 'Albumin', sev: 'info', rows: [['drop', 'Ask', 'when the rate keeps climbing and urine stays low, mostly in big burns, in the first 24 h.', 'do'], ['warn', 'Watch', 'it counts as fluid too.']] },
    { label: 'Opioid', sev: 'severe', rows: [['pill', 'Give', '<b>IV, small doses, often,</b> per order. Before every dressing. Ketamine can help.', 'do'], ['buban', 'Not', 'into the muscle. Watch breathing: high-alert drug, and doses climb over weeks.', 'nv']] },
    { label: 'Cyanide kit', sev: 'critical', rows: [['syringe', 'Give', '<b>hydroxocobalamin 5 g over 15 min,</b> own IV line, per order. May repeat once.', 'do'], ['warn', 'Watch', 'BP can jump up. <b>Red skin and urine,</b> up to 2 weeks for skin and about 5 weeks for urine. Wrong labs, dialysis alarms.']] }
  ], note: 'Many units now use silver dressings that stay on for days. Clean, cover, warm room, pain drug before. Clean gloves and gown, every time.' };

  D.center = { cols: 3, start: 0, items: [
    { label: 'Heat', icon: 'flame', sev: 'severe', rows: [['check', 'Call for', '<b>any full thickness.</b> Partial of <b>10% or more.</b>'], ['hand', 'Places', 'deep burns of face, hands, feet, genitals, joints.'], ['user', 'Person', 'other illness or injury, or pain you can’t control.']] },
    { label: 'Smoke', icon: 'busmk', sev: 'critical', rows: [['check', 'Call for', '<b>every suspected inhalation injury.</b>']] },
    { label: 'Other', icon: 'bolt', sev: 'severe', rows: [['flask', 'Chemical', '<b>all of them.</b>'], ['bolt', 'Electric', '<b>1,000 volts or more, and lightning.</b> Lower voltage: call too, and plan follow-up.']] }
  ], note: 'Children: call early. Before the ride: airway safe, dry clean sheet, <b>warm,</b> two IVs, urine catheter, times and fluids written down. No cream: they need to see it.' };

  D.mubed = { stages: [
    { label: 'Hour 1', sev: 'critical', title: 'Talks, but the voice is rough', v: { hr: 124, sbp: 132, dbp: 78, rr: 26, spo2: 99, t: 36.1 }, more: ['COHb', '28%', 2], pt: { airway: 'nrb', flush: .7, mental: 1, urine: .1 }, rows: [['eye', 'See', '<b>Mr. D, 45, 80 kg.</b> Deep blisters: front trunk, left arm, front of right leg. <b>36%.</b> Soot in the mouth.'], ['droplets', 'Math', '2 × 80 × 36 = 5,760 mL. Half is 2,880. 7 hours left: <b>411 mL/h.</b>'], ['phone', 'Do', 'airway expert now. 100% oxygen. SpO₂ 99% is a lie.', 'do']] },
    { label: 'Hour 10', sev: 'severe', title: 'Swollen, urine low', v: { hr: 116, sbp: 104, dbp: 58, rr: 18, spo2: 97, t: 36.4 }, more: ['Urine', '24/h', 2], pt: { airway: 'ett', edema: .9, mental: 4, urine: .15, conc: .7 }, rows: [['eye', 'See', 'tube tied, face twice its size. Rate now 180 mL/h. Hct 52. Belly soft.'], ['droplets', 'Do', 'goal is about 40 mL/h. <b>Raise the rate one step,</b> check in an hour. Left hand: Doppler every hour.', 'do']] },
    { label: 'Day 4', sev: 'moderate', title: 'The water comes back', v: { hr: 112, sbp: 128, dbp: 70, rr: 20, spo2: 96, t: 38.4 }, more: ['Urine', '150/h', 0], pt: { airway: 'ett', edema: .4, mental: 2, urine: .9, flush: .3 }, rows: [['eye', 'See', 'K⁺ 3.1, Hct 31. HR and heat stay high: the engine runs fast.'], ['check', 'Do', 'potassium per order, tube feed at goal, warm room, splints. First graft is today.', 'do']] }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'airway', label: 'The voice changes', when: 'first 24 hours', sev: 'critical', signs: ['Hoarse, drooling, noise breathing in'], do: ['<b>Call for a tube now.</b> Sit up, 100% oxygen'] },
    { icon: 'hand', label: 'Cold fingers past a burn ring', when: 'first 2 days', sev: 'critical', signs: ['Doppler weaker, numb, blue'], do: ['Surgeon for escharotomy. Minutes count'] },
    { icon: 'gauge', label: 'Rate up, urine still down', when: 'hours 8 to 24', sev: 'critical', signs: ['Hard belly, high vent pressures'], do: ['Bladder pressure. <b>Not just another liter</b>'] },
    { icon: 'droplets', label: 'Urine like cola', when: 'electric, crush', sev: 'severe', signs: ['Dark, less than 75 mL/h'], do: ['CK, K⁺, EKG. More fluid per order'] },
    { icon: 'virus', label: 'New dark spots', when: 'after day 3', sev: 'critical', signs: ['Black or purple, BP falling'], do: ['Think <b>wound sepsis.</b> Cultures, surgeon, antibiotics per order'] }
  ] };

  D.case = {
    title: 'Ms. R, 34, burned in her garage',
    intro: 'Gasoline fire, door closed. 70 kg. Deep burns: front trunk, all of the right arm, all of the right leg.',
    tiles: [{ key: 'hr', label: 'HR' }, { key: 'bp', label: 'BP' }, { key: 'map', label: 'MAP' }, { key: 'spo2', label: 'SpO₂' }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 130 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 130 }, spo2: { lo: 92, critLo: 88 } },
    start: { hr: 122, sbp: 138, dbp: 82, spo2: 99, rr: 26 },
    steps: [
      { label: 'Airway', cue: 'Black spit. Ten minutes ago her voice was clear, now it is rough. SpO₂ 99%. First?', options: [
        { text: 'Cover the burns with cream', why: 'Skin can wait. And cream hides the wound from the burn team.' },
        { text: 'Call for early intubation, 100% oxygen', ok: true, why: 'The voice is changing fast. In a few hours the tube may not pass.' },
        { text: 'Watch her: SpO₂ is 99%', why: 'The probe can’t see swelling, and it can’t see carbon monoxide.' },
        { text: 'Give a nebulizer and check her again in one hour', why: 'It doesn’t stop the swelling. An hour is too long.' }], after: { hr: 118, sbp: 112, dbp: 64, spo2: 100, rr: 18 } },
      { label: 'Lactate', cue: 'Tube is in. BP drops. Lactate 12. COHb 14%. She has lost no blood. What fits?', vitals: { hr: 130, sbp: 82, dbp: 44, spo2: 100, rr: 18 }, options: [
        { text: 'Cyanide: hydroxocobalamin per order', ok: true, why: 'Smoke, collapse and a very high lactate. Quick blood samples, then 5 g over 15 minutes. Search for other injuries too.' },
        { text: 'Normal burn shock: wait for the fluid', why: 'Burn shock builds over hours. This came in minutes.' },
        { text: 'Turn the oxygen down: SpO₂ is 100%', why: 'She still has CO on board. 100% oxygen stays.' },
        { text: 'Sodium bicarbonate, then repeat the lactate in four hours', why: 'It treats the number while the cells can’t use oxygen.' }], after: { hr: 112, sbp: 116, dbp: 66, spo2: 100, rr: 18 } },
      { label: 'The rate', cue: 'Burn size 45%. The burn is now 1 hour old, no fluid yet. Protocol: 2 mL LR. Starting rate?', options: [
        { text: '394 mL/h', why: 'That is half over 8 hours. One hour is already gone.' },
        { text: '900 mL/h', why: 'That is the 4 mL formula.' },
        { text: '450 mL/h', ok: true, why: '2 × 70 × 45 = 6,300. Half is 3,150, over the 7 hours left. Then the urine decides.' },
        { text: '263 mL/h', why: 'That spreads everything evenly over 24 hours. The leak is worst early.' }] },
      { label: 'Cold hand', cue: 'Hour 6. The right forearm is hard brown leather all around. Fingers cold, Doppler fading. You…', vitals: { hr: 116, sbp: 110, dbp: 62, spo2: 98, rr: 18 }, options: [
        { text: 'Warm the hand with a heating pad', why: 'Cold from no flow. Heat burns it again.' },
        { text: 'Raise the fluid rate for better flow', why: 'More swelling under a ring that can’t stretch.' },
        { text: 'Wrap it snugly and check in two hours', why: 'Tighter, and too late.' },
        { text: 'Call for an escharotomy now', ok: true, why: 'The skin is cut along both sides. The Doppler is back. Opioid first, watch the bleeding.' }], after: { hr: 110, sbp: 112, dbp: 64, spo2: 98, rr: 18 } },
      { label: 'Tight belly', cue: 'Hour 20. 17 liters in. Belly hard, urine 15 mL/h, vent pressures climb. Next?', vitals: { hr: 128, sbp: 92, dbp: 52, spo2: 91, rr: 20 }, options: [
        { text: 'A 1-liter bolus for the urine', why: '17 liters is already 243 mL/kg. More makes the belly tighter.' },
        { text: 'Bladder pressure, and call', ok: true, why: '25 mmHg: abdominal compartment syndrome. The surgeon opens it up. Albumin, lower rate, urine returns.' },
        { text: 'Furosemide to start the kidneys', why: 'Her vessels are empty and her kidneys are squeezed.' },
        { text: 'Flush the catheter and wait until the morning labs', why: 'A quick flush is fine. Waiting is not.' }], after: { hr: 106, sbp: 114, dbp: 64, spo2: 95, rr: 18 } }
    ],
    summary: '<b>Take-home:</b> tube early, don’t trust SpO₂ after smoke, count from the burn, open what is too tight, and let the urine lead the fluid.'
  };

  var TP = { b: 'Burns', tox: 'Recognize and manage signs and symptoms of toxin/drug exposure', iap: 'intra-abdominal pressure monitoring' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: [TP.b] }, { label: 'Nursing actions', icon: 'check', items: [TP.tox, 'Recognize indications for and manage patients with/requiring: ' + TP.iap] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Size', plan: [TP.b], q: 'Mr. A has blisters all around his left arm and on his whole back. His face is red and dry, without blisters. What burn size does the nurse chart?',
      options: ['18%', '27%', '31.5%', '36%'], answer: 1, why: 'Arm 9 + back of the trunk 18 = 27. Red skin without blisters is not counted.' },
    { tag: 'Fluid math', plan: [TP.b], q: 'Ms. B, 60 kg, was burned by flames at 10:00 and arrives at 12:00. No fluid yet. Burn size 30%. The protocol says 2 mL/kg/%. What starting rate of lactated Ringer’s gives the first half on time?',
      options: ['150 mL/h', '225 mL/h', '300 mL/h', '600 mL/h'], answer: 2, why: '2 × 60 × 30 = 3,600 mL. Half is 1,800 mL by 18:00. Six hours are left: 300 mL/h. 225 forgets the two lost hours.' },
    { tag: 'Smoke', plan: [TP.b, TP.tox], q: 'Mr. C was pulled from a smoky room. He has a headache and is confused. SpO₂ is 99% on room air. What should the nurse do first?',
      options: ['Give 100% oxygen by tight mask', 'Leave him on room air, as SpO₂ is normal', 'Give oxygen only if PaO₂ is low', 'Wait for the carbon monoxide result'], answer: 0, why: 'The probe reads carbon monoxide as oxygen. Oxygen starts at once, and a co-oximeter test confirms it.' },
    { tag: 'Depth', plan: [TP.b], q: 'Mrs. G has a dry, white, leathery burn on her thigh. She feels nothing in the middle, and it does not refill when pressed. What should the nurse expect?',
      options: ['Healing in one week without a scar', 'Healing in two weeks with cream', 'Good healing, because it doesn’t hurt', 'Surgery with a skin graft'], answer: 3, why: 'No pain and no refill mean that all skin layers are dead. It can’t grow back by itself.' },
    { tag: 'Electric', plan: [TP.b], q: 'Mr. E touched a high-voltage line. He has two small wounds. His urine is dark brown, 30 mL/h. Lungs are clear. What does the nurse expect?',
      options: ['Slow fluids, because the wounds are small', 'More lactated Ringer’s, higher urine goal', 'Furosemide as the first treatment', 'Discharge after one normal EKG'], answer: 1, why: 'The damage is in the muscle, not the skin. Dark urine needs flow, often 75 to 100 mL/h, plus the monitor, CK and K⁺.' },
    { tag: 'Creams', plan: [TP.b], q: 'Ms. H has a large burn treated with a topical drug. Today she breathes 32 times a minute. pH 7.28, bicarbonate 14, lactate normal. Which drug is the most likely cause?',
      options: ['Silver sulfadiazine', 'Silver nitrate', 'Mafenide', 'Bacitracin'], answer: 2, why: 'Mafenide is absorbed and makes the body lose bicarbonate. Silver sulfadiazine lowers white cells, silver nitrate lowers salts.' },
    { tag: 'Infection', plan: [TP.b], q: 'On day 7 Mr. K’s burn has new black and purple spots. Temp 39.6 °C, BP 88/46, confused. What is the BEST action?',
      options: ['Call now: likely wound sepsis', 'Put on a thicker layer of cream', 'Chart it as normal healing', 'Give acetaminophen and recheck at the next dressing'], answer: 0, why: 'New dark spots with low BP and confusion are an emergency: cultures, antibiotics per order, and the surgeon removes the infected skin.' },
    { type: 'sata', tag: 'Burn center', plan: [TP.b], q: 'Which patients need a call to the burn center? Select all that apply.',
      options: ['Hoarse voice after a house fire', 'Sunburn on the whole back, no blisters', 'Small full-thickness burn on the shin', 'Acid splash on the hand', 'One small blister on the forearm, almost healed'], answer: [0, 2, 3], why: 'Smoke, full thickness and chemicals are always a reason to call, even when small. Red skin and one healing blister are not.' }
  ];
  D.refs = {
    list: [
      'Cartotto R, et al. American Burn Association clinical practice guidelines on burn shock resuscitation. J Burn Care Res. 2024;45(3):565-589. doi:10.1093/jbcr/irad125.',
      'Resuscitation of patients with burns: guidelines from the American Burn Association. Am Fam Physician. August 2025 (practice guidelines). aafp.org',
      'American Burn Association. Advanced Burn Life Support (ABLS) provider manual. 2018 update.',
      'American Burn Association. Guidelines for burn patient referral. 2022. ameriburn.org',
      'Burn care: before the burn center. Scand J Trauma Resusc Emerg Med. 2020;28. doi:10.1186/s13049-020-00792-z.',
      'NSW Agency for Clinical Innovation, Statewide Burn Injury Service. Burn patient management: clinical practice guide; Escharotomy for burn patients. aci.health.nsw.gov.au',
      'Burns; How to do burn escharotomy. Merck Manual Professional Version. merckmanuals.com',
      'Fluid creep in burn resuscitation: the tide has not yet turned. PMC3363882.',
      'Resuscitation fluid volume and abdominal compartment syndrome in patients with major burns. PMID 16451820.',
      'Culnan DM, et al. Volume resuscitation in patients with high-voltage electrical injuries. Ann Plast Surg. 2018;80:S113. PMC5984367.',
      'Vanderbilt burn center. Acute burn resuscitation protocol. July 2025. vumc.org',
      'Inhalation injury. PMC11090654.',
      'Carbon monoxide toxicity. StatPearls. NBK430740.',
      'Cyanokit (hydroxocobalamin for injection). US prescribing information. dailymed.nlm.nih.gov',
      'European Medicines Agency. Cyanokit (hydroxocobalamin): medicine overview and product information. ema.europa.eu',
      'ESPEN endorsed recommendations: nutritional therapy in major burns. Clin Nutr. 2013.',
      'Burn wound infections. PMC1471990.',
      'Topical antimicrobials in burn wound care: a recent history. Wounds. hmpgloballearningnetwork.com',
      'Chemical burns. StatPearls. NBK499888.',
      'Chemical burns secondary to elemental metal exposure: two case reports. Am J Emerg Med. 1988;6(4):355-357. PMID 3390255.',
      'Wilderness Medical Society clinical practice guidelines for the prevention and treatment of frostbite: 2024 update. Wilderness Environ Med. 2024. PMID 38577729.',
      'Frostbite: recommendations for prevention and treatment from the Wilderness Medical Society. Am Fam Physician. 2020 Apr 1. aafp.org',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): abstracts, summaries and search extracts only. No full text could be opened. The burn center list was read in second-hand copies. Sources differ on: 2, 3 or 4 mL for electric burns, the urine goal for dark urine (75 to 100 mL/h or 1 to 2 mL/kg/h), how long iloprost can still help in frostbite (48 or 72 hours), wet dressings after a metal burn, the age limits for the first rate, when airway swelling peaks, and symptoms per carbon monoxide level. Usual teaching without a source opened: the nines, where the cuts go, IV not IM, tar care and brushing off powder. The smoke tool is a teaching model. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders, the burn center and your unit’s protocol.'
  };
  window.SHOCK_DATA = D;
})();
