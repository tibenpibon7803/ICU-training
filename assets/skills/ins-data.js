/*
 * Insulin drip — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI (assets/shock/shock.js)
 * + LessonUI (points, redflags, case) + LinesUI apcheck (assets/skills/lines.js) + InsUI (assets/skills/ins.js). Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = text read, [S] = summary, abstract or search excerpt only, [SITE] = value already used and sourced on this
 * site's DKA, HHS or Hyperglycemia lesson (kept identical).
 *  - Start at 180 or more on two checks within 24 h; ICU goal 140-180; tighter only for selected patients: ADA 2025 section 16 [F, relevant parts].
 *    Same goals in ADA 2026 and 2027 [SITE, S]. SCCM 2024: start at persistent 180 or more, checks every hour or more often while unstable,
 *    against 80-139 vs 140-200 [S].
 *  - ADA 2025 [F]: IV insulin needs validated protocols; glucose every 30 min to 2 h on a drip; treat under 70 by a nurse-started protocol;
 *    level 1 = 54-69, level 2 = under 54; feeds interrupted = dextrose infusion right away; basal 2 h before the drip stops, 2-4 h before after
 *    DKA / HHS; SC dose from the rate in the prior 6-8 stable hours; type 1: never without basal; meters misread with poor perfusion, edema, anemia.
 *  - After heart surgery: glucose under 180, IV insulin preferred: STS 2009 via a review [S]. No newer STS text found.
 *  - Very high triglycerides with pancreatitis: insulin plus dextrose used by some teams, no clear guideline preference: reviews [S].
 *  - Hyperkalemia: 10 units regular insulin IV with 25 g dextrose; lows still happen, checks up to 6 h in one protocol: reviews [S].
 *  - DKA 0.1 units/kg/h; under 250 add D5-D10 and 0.05 units/kg/h; HHS 0.05; K+ under 3.5 hold; 3.5-5.0 add KCl; over 5.0 recheck in 2 h;
 *    basal 1-2 h before the drip stops; resolution = BOHB under 0.6 plus pH 7.3 or HCO3 18; DKA fall 50-75 mg/dL/h; HHS no more than 90-120 mg/dL/h;
 *    D50W 25 g, recheck in 15 min [SITE: 2024 consensus, full text read for those lessons]. Glucose goal until resolved: DKA 150-200, HHS 200-250:
 *    2024 consensus table via a summary [S]. Pausing a RUNNING drip under 3.5 = common protocol practice [SITE].
 *  - 100 units in 100 mL (1 unit/mL): Myxredlin label [S]. U-500 never IV: Humulin R U-500 label [S]. Beta-blockers can hide signs of a low:
 *    same label [S]. Insulin can cause serious low K+: labels [S].
 *  - Prime 20 mL: after 20 mL the insulin strength was the same as the maximum (100 units/100 mL, polypropylene set): Goldberg 2006 abstract [S].
 *    In another study PVC tubing took up more insulin (57% at 24 h): Surmelioglu 2021 [S]. Local volumes differ.
 *  - Dedicated line, no piggyback, second nurse at start, label near the patient, independent check of rate changes: hospital protocols [S].
 *    "Port closest to the patient": standard practice for small-volume drips (dead space), no study opened.
 *  - Fast fall: protocols differ: halve the rate at more than 100 mg/dL (one MICU protocol), stop at 50 mg/dL/h (another) [S].
 *    The EXAMPLE card here uses 60 = the same invented card as the Hyperglycemia lesson.
 *  - Meters: the first meter cleared by the FDA for fingersticks in critically ill patients was cleared on July 12, 2018; arterial and venous samples
 *    2014: Klonoff 2018 [F, relevant parts]. No second one was found in a search, but this could not be checked in FDA records.
 *    Icodextrin: absorbed, turned into maltose; GDH-PQQ (and some other) strips read it as glucose: UK MHRA and product warnings [S]. How long the
 *    effect lasts after the last bag was not confirmed: not on the page. Vitamin C, hematocrit [SITE]. Glucose flush on an arterial line = false high,
 *    deaths: MHRA [S]. All meter pairs on the page are invented examples.
 *  - IV to SC: 60-80% of the 24 h rate: guideline summary [S]. Other protocols 30-59% (one gives 30% and several give 50% as basal) [S]. ADA gives no percent [F].
 *    No diabetes and a very low steady rate = may need no scheduled basal: same limit as the Hyperglycemia lesson [SITE] and general practice, no study opened.
 *    Tube feeds: NPH every 8-12 h or regular every 6 h: ADA 2025 [F].
 *  - Dialysis: less insulin cleared in kidney failure; dialysis fluid without glucose raises the risk of a low: reviews [S].
 *  - Teaching assumptions: steroid, pressor and sepsis directions (common knowledge, partly [SITE]); K+ climbing if KCl runs on after insulin stops;
 *    simulator model (ins.js), 1 unit/h steps, halves rounded down to 0.5 unit/h, restart at half (lowest 0.5), drip left off at 70-139, "150" and "170" lines on the DKA card.
 *
 * PATIENTS (fictional): Mr. B, 62, he, day 1 after CABG. Ms. L, 30, she, DKA, 70 kg: 0.1 x 70 = 7 units/h; 0.05 x 70 = 3.5.
 *   Case: Mr. V, 57, he, 80 kg, sepsis, tube feeds: 4 units/h at the start; steady 2.5 units/h: 2.5 x 24 = 60; 70% = 42, half = 21.
 * Test-plan wording in D.exam is quoted verbatim from assets/site/curriculum.js. Teaching values only.
 */
(function () {
  'use strict';
  var D = {};
  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Insulin drip' }],
    end: 'Done with the insulin drip?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next: DKA', href: '../endocrine/dka.html', icon: 'flask' },
      { label: 'Related: HHS', href: '../endocrine/hhs.html', icon: 'drop' },
      { label: 'Related: Hyperglycemia in critical illness', href: '../endocrine/hyperglycemia.html', icon: 'gauge' }
    ]
  };
  D.page = {
    title: 'Insulin Drip',
    lead: 'Set it up right, run it by the hour, come off without a rebound.',
    eyebrow: 'Nursing skills · Medication safety',
    format: { type: 'skill', label: 'Skill', min: 18 },
    hero: ['#0b2545', '#3b2a78', '#1971c2'],
    chips: ['1 unit = 1 mL', 'K⁺ < 3.5: hold', 'Glucose every hour', 'Basal before the drip stops'],
    sections: [
      { id: 'why', nav: 'Why', title: 'Why a drip?', sub: 'Tap the ruler (mg/dL), then a patient.', components: ['insband', 'points@who'] },
      { id: 'setup', nav: 'Set up', title: 'Set it up', components: ['insset', 'inscheck'] },
      { id: 'before', nav: 'Before', title: 'Before you start', components: ['insgate'] },
      { id: 'run', nav: 'Run it', title: 'Run the drip: 10 hours', sub: 'Use the first line on the card that fits.', components: ['inssim'] },
      { id: 'meter', nav: 'Meter traps', title: 'When the meter lies', components: ['insmeter'] },
      { id: 'need', nav: 'Changes', title: 'What changes the need?', components: ['insneed'] },
      { id: 'low', nav: 'Low glucose', title: 'Glucose under 70', components: ['apcheck@low'] },
      { id: 'off', nav: 'Coming off', title: 'Coming off the drip', components: ['insoff'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'One patient, one drip', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) why ---------- */
  D.insband = { start: 2, marks: [
    { v: 'under 70', label: 'too low', sev: 'critical', text: '<b>Low.</b> Stop the drip and treat. Harm comes in minutes.' },
    { v: '70–139', label: 'too close', sev: 'moderate', text: '<b>Fine without insulin, risky on a drip.</b> One missed check from a low. Some teams go lower for chosen patients.' },
    { v: '140–180', label: 'the goal', sev: 'normal', text: '<b>Goal for most ICU patients on insulin.</b> Tighter = more severe lows.' },
    { v: '180 +', label: 'start here', sev: 'severe', icon: 'syringe', text: '<b>180 or more on two checks?</b> Time to treat, per protocol. In the ICU that is usually a drip: it works in minutes and stops in minutes.' }
  ] };
  D.who = { items: [
    { icon: 'flask', label: 'DKA', sev: 'critical', text: '<b>0.1 units/kg/h</b> to stop the ketones, not just the glucose. <a href="../endocrine/dka.html">DKA lesson</a>.' },
    { icon: 'drop', label: 'HHS', sev: 'critical', text: 'Fluids first, then <b>0.05 units/kg/h</b>. <a href="../endocrine/hhs.html">HHS lesson</a>.' },
    { icon: 'thermo', label: 'Stress, sepsis', sev: 'severe', text: 'High glucose <b>with or without diabetes</b>: stress hormones, steroids, feeds. Protocol drip, goal 140–180.' },
    { icon: 'heart', label: 'Heart surgery', sev: 'severe', text: 'Keep glucose <b>under 180</b>. High sugar and a fresh sternal wound don’t mix.' },
    { icon: 'droplets', label: 'Very high fats', sev: 'moderate', text: 'Pancreatitis from very high triglycerides: some teams run insulin <b>with dextrose</b> to clear the fat. Glucose may be normal, so lows come fast.' },
    { icon: 'bolt', label: 'High K⁺: different', sev: 'info', text: '<b>Not a drip.</b> One IV dose, often 10 units with dextrose 25 g, per order. Check glucose for hours after: the insulin can outlast the sugar.' }
  ] };

  /* ---------- 2) set-up ---------- */
  D.insset = { parts: [
    { id: 'bag', label: 'Bag', text: '<b>100 units in 100 mL = 1 unit per mL.</b> So 4 units/h = 4 mL/h. Another strength? Then units and mL no longer match. <b>Regular insulin only</b>, best ready-made from pharmacy.' },
    { id: 'pump', label: 'Pump', text: 'Pick <b>insulin from the drug library</b>, in <b>units/h</b>. Plain mL/h turns the dose limits off.' },
    { id: 'prime', label: 'Prime', text: 'Insulin <b>sticks to the tubing</b>. Run 20 mL through and throw it away, or your policy’s volume. Do it again with new tubing. Skip it and the first hours are weak: you raise the rate, then the full dose arrives.' },
    { id: 'line', label: 'Line', text: '<b>Its own line</b>, joined at the port <b>closest to the patient</b>. No piggybacks, no pushes here: they shove insulin in. <b>Never give an IV push from the bag.</b>' },
    { id: 'two', label: 'Check', text: 'Each checks <b>alone</b>, then compare: order, bag, rate, tubing traced to the patient. At the start, new bag, rate change and handoff, per policy.' }
  ] };
  D.inscheck = {
    end: 'Order → bag → pump → tubing → vein. <b>Your own eyes, not “looks right?”</b>',
    rounds: [
      { order: '6 units/h. Bag 100 units/100 mL.', bag: 'Regular U-100. 100 units/100 mL', pump: 'Insulin 60 units/h', tube: 'Primed, 20 mL wasted', line: 'Own line, closest port', wrong: 'pump', why: '<b>60, not 6: ten times the dose.</b> A bag that should last 16 hours would be empty in under 2.' },
      { order: '4 units/h. Bag 100 units/100 mL.', bag: 'Vial: regular <b>U-500</b>. 1 mL added to 100 mL', pump: 'Insulin 4 units/h', tube: 'Primed, 20 mL wasted', line: 'Own line, closest port', wrong: 'bag', why: '1 mL of U-500 = <b>500 units: five times too strong</b>. U-500 is never given IV. Send it back to pharmacy.' },
      { order: '3 units/h. Bag 100 units/100 mL.', bag: 'Regular U-100. 100 units/100 mL', pump: 'Insulin 3 units/h', tube: 'Primed, 20 mL wasted', line: 'Joined to the vancomycin line', wrong: 'line', why: 'Each antibiotic dose or flush <b>pushes insulin in</b>. Stop the antibiotic and the insulin stalls. Give it its own line.' },
      { order: '5 units/h. Bag 100 units/100 mL.', bag: 'Regular U-100. 100 units/100 mL', pump: 'Insulin 5 units/h', tube: 'Primed, 20 mL wasted', line: 'Own line, closest port', wrong: null, why: 'Strength, rate, prime and line all match the order.' },
      { order: '4 units/h. Pharmacy bag today: 50 units/100 mL.', bag: 'Regular U-100. 50 units/100 mL', pump: 'Plain mode, 4 mL/h', tube: 'Primed, 20 mL wasted', line: 'Own line, closest port', wrong: 'pump', why: 'The bag matches the order, but it holds half a unit per mL. <b>4 mL/h gives only 2 units/h.</b> It needs 8 mL/h, set in units/h with the right strength.' },
      { order: '2 units/h. Bag 100 units/100 mL.', bag: 'Regular U-100. 100 units/100 mL', pump: 'Insulin 2 units/h', tube: 'New tubing, filled, nothing wasted', line: 'Own line, closest port', wrong: 'tube', why: '<b>Filled is not primed.</b> The plastic soaks up the first insulin. Waste 20 mL, or your policy’s volume, first.' }
    ]
  };

  /* ---------- 3) gate ---------- */
  D.insgate = { start: 3.2,
    bands: [
      { max: 3.45, sev: 'critical', label: 'Under 3.5: hold the insulin', text: 'Insulin drops K⁺ further: deadly rhythms. Replace per order, recheck.' },
      { max: 5.05, sev: 'normal', label: '3.5–5.0: go, with K⁺', text: 'It will fall. In DKA and HHS, KCl goes in the fluids if there is urine.' },
      { max: 99, sev: 'severe', label: 'Over 5.0: go, no KCl yet', text: 'Recheck in 2 hours. ECG changes? Call: treat as high K⁺.' }
    ],
    checks: [
      { id: 'g', label: 'Glucose is real: good sample', no: 'Confirm the glucose.' },
      { id: 'd', label: 'I know the sugar source', no: 'Feeds, food or dextrose running?' },
      { id: 'k', label: 'Low-glucose kit + order ready', no: 'Have D50 and the order ready.' }
    ],
    note: '3.5 is the DKA and HHS rule. Other drips: your protocol’s limit. HHS or a low BP? <b>Fluids first.</b>'
  };

  /* ---------- 4) simulator ---------- */
  D.inssim = {
    note: '<b>How fast may it fall?</b> DKA: about 50–75 an hour. HHS: no more than 90–120. Your protocol sets the limit.',
    pts: [
      { id: 'stress', tab: 'After surgery', who: '<b>Mr. B, 62.</b> Bypass surgery yesterday, no diabetes. On low-dose epinephrine. Goal 140–180.',
        card: [['Number doesn’t fit', 'Repeat, clean sample'], ['Under 70', 'Stop + dextrose IV'], ['Drip off', '140 or more: restart at half*. 70–139: leave it off'], ['Under 100', 'Stop'], ['Fell over 60 in 1 h', 'Halve the rate*'], ['100–139', 'Halve the rate*'], ['140–180', 'No change'], ['Over 180, falling', 'No change'], ['Over 180, not falling', 'Raise 1 unit/h']],
        foot: '*Halves round down to the nearest 0.5 unit/h. Half of 0.5 = off. Lowest restart: 0.5.',
        end: '<b>Look at three things: the number, how fast it moved, and what just changed</b> (pressor off, lunch, a bad sample).' },
      { id: 'dka', tab: 'DKA', who: '<b>Ms. L, 30, 70 kg.</b> DKA. Insulin 0.1 × 70 = 7 units/h. K⁺ checked every 2 h.',
        card: [['Under 70', 'Stop + D50 IV, call'], ['K⁺ under 3.5', 'Pause insulin, KCl, call'], ['250 or more', '7 units/h, no dextrose'], ['Under 250, not on dextrose + 3.5 yet', 'Add D5, 3.5 units/h'], ['Under 170 on D5', 'More dextrose'], ['Anything else', 'No change']],
        end: '<b>Ketones are still high, so the drip goes on.</b> Glucose got better hours before the acid did. Dextrose keeps her safe while insulin works. She comes off when ketones are under 0.6 and pH or HCO₃⁻ is back.' }
    ]
  };

  /* ---------- 5) meters ---------- */
  D.insmeter = {
    items: [
      { label: 'Shock, edema', meter: 160, range: [105, 215], tag: 'Too high or too low', text: 'Shock, pressors or swelling: little blood reaches the finger. <b>Use arterial or venous blood</b>, on a meter approved for it, a gas analyzer or the lab.' },
      { label: 'Low Hct', meter: 94, real: 62, tag: 'Reads too high', text: '<b>Can hide a low.</b> A very high hematocrit does the opposite. Some meters correct for it: know yours.' },
      { label: 'Vitamin C', meter: 326, real: 142, tag: 'Reads too high', text: 'High IV doses: some strips read it as sugar, worse in kidney failure. <b>Lab glucose only.</b> A second fingerstick repeats the same mistake.' },
      { label: 'Icodextrin', meter: 212, real: 58, tag: 'Reads too high', text: 'This peritoneal dialysis fluid (Extraneal) turns into maltose. Some strips read maltose as glucose. <b>Glucose-specific strips or the lab.</b> Flag the chart.' },
      { label: 'Dextrose', meter: 420, real: 165, tag: 'Reads too high', text: 'Drawn from a line near D5 or TPN, or a glucose flush on the art line. <b>Pause it if safe, waste, clean site, repeat.</b> Flush bag = saline: read the label.' }
    ],
    fix: '<b>Number doesn’t fit the patient?</b> Don’t dose on it. New sample, better source, send a lab glucose. <b>Looks low? Treat first.</b>',
    note: 'Example numbers. The first US meter cleared for <b>fingersticks in critically ill patients</b> came in 2018, and many meters are not. Ask your lab about yours.'
  };

  /* ---------- 6) what changes the need ---------- */
  D.insneed = { items: [
    { label: 'Feeds or TPN stop', icon: 'gi', dir: 'down', head: 'The sugar stopped. The insulin didn’t.', text: 'Call now. Start <b>dextrose (often D10) per order</b>, lower or hold the drip per protocol, recheck in about 30 min.' },
    { label: 'Steroids', icon: 'pill', dir: 'up', head: 'Up when they start, down when they stop.', text: 'Expect a climb within hours. <b>Dose cut or stopped? Insulin must come down too.</b>' },
    { label: 'Pressors', icon: 'syringe', dir: 'up', head: 'Epinephrine raises glucose most.', text: '<b>Weaning it?</b> The need drops in an hour or two. Watch closely. And don’t trust the finger.' },
    { label: 'Sepsis', icon: 'virus', dir: 'up', head: 'Rate climbing for no reason? Think new infection.', text: 'Tell the provider. Getting better, or the liver failing? The need can fall fast.' },
    { label: 'Dialysis', icon: 'kidney', dir: 'both', head: 'Sick kidneys keep insulin around longer.', text: 'Dialysis fluid can add or remove sugar. <b>Hourly checks</b>, and ask about the rate before it starts and when it stops.' },
    { label: 'Trip to CT', icon: 'bed', dir: 'trip', head: 'Insulin, dextrose, meter and D50 travel together.', text: 'Check before you leave and <b>on time during the trip</b>. Feeds off? Dextrose on first. Can’t check it hourly? Ask to hold it. <b>Not in DKA or type 1</b> without a plan.' }
  ] };

  /* ---------- 7) low ---------- */
  D.low = { title: 'Tap each step', sets: [
    { label: 'Most drips', icon: 'drop', steps: [
      { t: 'Stop the insulin', d: 'under 70, even if the patient looks fine' },
      { t: 'Dextrose IV now, per order', d: 'often D50, 12.5–25 g (25–50 mL). <b>Under 54: serious, call now</b>' },
      { t: 'Recheck in 15 min', d: 'still low? Repeat. D50 fades: keep checking' },
      { t: 'Find out why', d: 'feeds off? pressor or steroid cut? pump?' },
      { t: 'Restart lower, per protocol', d: 'not at the same rate. Tell the provider' }],
      warn: '<b>Signs can hide.</b> Sedated: no confusion to see. Beta-blocker: no fast heart, no shaking. New sweating, seizure or a sleepier patient = check glucose.' },
    { label: 'DKA is different', icon: 'flask', steps: [
      { t: 'Stop and treat, the same way', d: 'D50 25 g per protocol, recheck in 15 min' },
      { t: 'More dextrose in the fluids', d: 'D5 to D10, per order' },
      { t: 'Restart insulin soon, lower', d: 'call right away for the order' },
      { t: 'Recheck ketones, K⁺ and gas', d: 'per protocol' }],
      warn: '<b>Don’t leave the drip off.</b> Without insulin, ketones are back within hours. The same goes for every patient with type 1 diabetes.' }
  ] };

  /* ---------- 8) coming off ---------- */
  D.insoff = { rate: 2,
    times: [
      { label: '2 h before', lead: 2, sev: 'normal', text: '<b>Covered.</b> The basal dose has time to start. Get the drip-off time in the order.' },
      { label: 'Same time', lead: 0, sev: 'severe', text: '<b>Hours with little insulin.</b> IV insulin is gone in minutes. Glucose rebounds. In type 1, ketones return.' },
      { label: 'After', lead: -1, sev: 'critical', text: '<b>Even longer without cover.</b> Drip already off? Call: restart it or cover now.' }
    ],
    eat: [
      { label: 'Eating', text: 'Often <b>half as basal</b> (about {half} units), the rest split over meals. Hold the meal dose if the tray isn’t eaten.' },
      { label: 'Not eating', text: '<b>Basal still goes in</b> (about {half} units here), plus correction doses. No meal insulin.' },
      { label: 'Tube feeds', text: 'Often NPH every 8–12 h or regular every 6 h. <b>Feeds stop = dextrose, right away.</b>' }
    ],
    note: '<b>The order sets the dose and the time.</b> Type 1: basal even when NPO. No diabetes and a very low rate? May need no basal: ask. <b>K⁺:</b> recheck after the drip stops. KCl still running? K⁺ can now climb: ask.',
    more: '<b>How long before?</b> 2024 crisis consensus: 1–2 h. ADA: 2 h, and 2–4 h after DKA or HHS. <b>How much?</b> Protocols run from about 30% to 80% of the 24-hour need, and some give more of it as basal.'
  };

  /* ---------- 9) red flags ---------- */
  D.redflags = { items: [
    { icon: 'bolt', label: 'K⁺ under 3.5', sev: 'critical', signs: ['PVCs, flat T waves', 'Weak legs, shallow breaths'], do: ['Pause insulin per protocol, call', 'Replace K⁺ by pump, check Mg²⁺'] },
    { icon: 'gauge', label: 'Falling too fast', sev: 'severe', signs: ['Down more than your protocol allows in 1 h', 'Even if the number looks perfect'], do: ['Lower the rate per protocol', 'Recheck early: 15–30 min'] },
    { icon: 'infpump', label: 'Not falling at all', sev: 'severe', signs: ['Same or higher after 2 rate changes', 'Wet dressing, kink, old bag, D5 on by mistake'], do: ['Check bag, pump, line and site <b>before</b> raising again', 'All fine? Call: infection, steroids?'] },
    { icon: 'brain', label: 'Sleepier or seizure', sev: 'critical', signs: ['New confusion, sweating, seizure', 'Sedated patient: any sudden change'], do: ['Glucose now', 'Can’t check it in a minute? Stop the insulin and call; treat as a low per protocol'] }
  ] };

  /* ---------- 10) case ---------- */
  D.case = {
    title: 'Mr. V, 57, sepsis',
    intro: '80 kg, ventilated, on norepinephrine, tube feeds running. Hands cold and swollen. No diabetes, no ketones.',
    tiles: [{ key: 'glu', label: 'Glucose', unit: 'mg/dL' }, { key: 'k', label: 'K⁺', unit: 'mEq/L' }, { key: 'rate', label: 'Insulin', unit: 'units/h' }, { key: 'map', label: 'MAP', unit: 'mmHg' }],
    ranges: { glu: { lo: 100, hi: 180, critLo: 70, critHi: 300 }, k: { lo: 3.5, hi: 5.0, critLo: 3.0, critHi: 6.0 } },
    start: { glu: 312, k: 3.8, rate: 0, sbp: 92, dbp: 54 },
    steps: [
      { label: 'Sample', cue: 'A fingerstick reads 312. It was 236 two hours ago. An insulin drip is ordered.', options: [
        { text: 'Start the drip now: both are over 180', why: 'Both came from a cold, swollen finger. You could be treating a wrong number.' },
        { text: 'Repeat it from another finger, same hand', why: 'Same cold hand, same problem.' },
        { text: 'Wait for the next check in four hours', why: 'If it is real, he needs treatment today.' },
        { text: 'Send blood from his arterial line', ok: true, why: 'Good source, saline flush, waste first. The lab says 246: the high is real, but not 312. K⁺ is 3.8.' }], after: { glu: 246 } },
      { label: 'Set', cue: 'Order: 4 units/h. Bag: 100 units in 100 mL. New tubing is filled.', ask: 'What is left to do?', options: [
        { text: 'Waste 20 mL, set 4 mL/h, second check', ok: true, why: '1 unit/mL, so 4 units/h = 4 mL/h. Policy volume wasted, second nurse checks alone.' },
        { text: 'Start at 4 mL/h now, waste nothing', why: 'The tubing soaks up the first insulin. He gets a weak dose.' },
        { text: 'Waste 20 mL, set 40 mL/h, second check', why: 'Ten times the dose.' },
        { text: 'Push 4 units from the bag, then 4 mL/h', why: 'Never push from the bag. No bolus was ordered.' }], after: { glu: 172, k: 3.7, rate: 2.5, sbp: 104, dbp: 60 } },
      { label: 'CT', cue: 'Steady at 2.5 units/h for hours. CT calls. The feeding pump was just turned off for the trip.', options: [
        { text: 'Go now, and check him when he is back', why: 'No sugar in, insulin still running, nobody checking.' },
        { text: 'Raise the drip: CT is a stress', why: 'He just lost his sugar source. That is a fast road to a low.' },
        { text: 'Call for dextrose, take the meter along', ok: true, why: 'D10 per order, recheck in 30 minutes, D50 syringe packed for the trip.' },
        { text: 'Restart the feeds for the ride, lying flat', why: 'Flat with feeds running risks aspiration.' }], after: { glu: 158 } },
      { label: 'Low', cue: 'In CT the D10 was unplugged. <b>Glucose 58.</b> He is sedated and looks the same.', vitals: { glu: 58, rate: 2.5 }, options: [
        { text: 'Halve the drip and recheck in one hour', why: 'Under 70: any insulin is too much, and an hour is too long.' },
        { text: 'Stop insulin, D50 per order, recheck in 15', ok: true, why: 'Now 124. D10 plugged back in, provider told. Restarted lower later, per protocol.' },
        { text: 'He looks fine: repeat it back in the ICU', why: 'Sedation hides the signs. His brain has no sugar.' },
        { text: 'Restart the D10 and leave the drip on', why: 'Too slow for 58, with insulin still running.' }], after: { glu: 124, rate: 0 } },
      { label: 'Off', cue: 'Two days later. Pressor off, feeds steady. Glucose 150–170 on 2.5 units/h for 8 hours. 2.5 × 24 = 60 units a day. SC insulin is ordered.', vitals: { glu: 162, k: 4.1, rate: 2.5, sbp: 118, dbp: 68 }, options: [
        { text: 'Stop the drip, then give the first dose', why: 'IV insulin is gone in minutes. He is uncovered for hours.' },
        { text: 'Give all 60 units at once, then stop it', why: 'Too much, too fast. Orders usually cut the total and split it.' },
        { text: 'Stop it and use sliding scale alone', why: 'He needs 60 units a day. Sliding scale only chases highs.' },
        { text: 'Give the basal dose, stop in about 2 h', ok: true, why: 'Overlap covers the gap. The order was for about 70%, 42 units a day, half as basal: 21 units. Glucose stays 150s.' }], after: { glu: 154, rate: 0 } }
    ],
    summary: '<b>Good sample. Primed line. Sugar source. Fast rescue. Overlap.</b> Five habits that make a high-alert drip a safe one.'
  };

  /* ---------- 11) exam + quiz ---------- */
  var TP = {
    med: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    lytes: 'Manage patient fluid and electrolyte balance',
    resp: 'Evaluate patient’s response to interventions',
    trans: 'intrahospital transport',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    dm: 'Diabetes mellitus, types 1 and 2', dka: 'Diabetic ketoacidosis (DKA)', hg: 'Hyperglycemia', hhs: 'Hyperosmolar hyperglycemic state (HHS)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine: topics that use this drip', icon: 'drop', items: [{ text: 'd. ' + TP.dka, href: '../endocrine/dka.html' }, { text: 'e. ' + TP.hg, href: '../endocrine/hyperglycemia.html' }, { text: 'f. ' + TP.hhs, href: '../endocrine/hhs.html' }] },
      { label: 'Nursing actions', icon: 'check', items: [TP.med, TP.lytes, TP.emerg] }
    ],
    source: 'A supporting skill, not a numbered test-plan item. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Calculate', plan: [TP.med], q: 'Ms. P, 85 kg, has DKA. Regular insulin 0.1 units/kg/h is ordered. The bag is 100 units in 100 mL. What is the pump rate?',
      options: ['0.85 mL/h', '4.3 mL/h', '8.5 mL/h', '18.7 mL/h'], answer: 2,
      why: '0.1 × 85 = 8.5 units/h. At 1 unit/mL that is 8.5 mL/h. (18.7 uses her weight in pounds. 0.85 is ten times too low.)' },
    { tag: 'K⁺ first', plan: [TP.dka, TP.lytes], q: 'Mr. S has DKA. Fluids are running. Glucose is 468 mg/dL and K⁺ is 3.2 mEq/L. An insulin drip is ordered. What should the nurse do?',
      options: ['Hold the insulin, call, and replace the K⁺', 'Start the insulin at half rate with KCl in the fluids', 'Start the insulin now and recheck the K⁺ in 2 h', 'Give the insulin as one IV dose instead of a drip'], answer: 0,
      why: 'Under 3.5, insulin can drop K⁺ low enough to cause a deadly rhythm. Even half rate moves K⁺. Fluids keep running while it is replaced.' },
    { type: 'sata', tag: 'Select all', plan: [TP.med], q: 'A nurse is setting up a new insulin drip. Which steps are part of a safe set-up? Select all that apply.',
      options: ['Pick regular insulin from the pump’s drug library', 'Draw the first bolus out of the infusion bag', 'Waste the policy volume through the new tubing', 'Join it to the antibiotic line to save a lumen', 'Have a second nurse check it on their own'], answer: [0, 2, 4],
      why: 'Library, prime and waste, independent check. A bolus comes from its own syringe, if ordered. A shared line pushes or stalls the insulin.' },
    { tag: 'DKA', plan: [TP.dka, TP.resp], q: 'Mr. T is on an insulin drip for DKA. Glucose fell from 304 to 236 mg/dL this hour. Ketones are 3.4 mmol/L and K⁺ is 4.2. Which order should the nurse expect?',
      options: ['Stop the insulin, as glucose is under 250', 'Keep the same rate until glucose is 180', 'Raise the insulin to clear the ketones faster', 'Add dextrose and lower the insulin rate'], answer: 3,
      why: 'Glucose is better, the ketones are not. Dextrose lets the insulin keep working: usually 0.05 units/kg/h with D5–D10. Stopping brings the acid back.' },
    { tag: 'Meter', plan: [TP.hg, TP.med], q: 'Ms. W uses icodextrin fluid for peritoneal dialysis. The bedside meter reads 214 mg/dL, but she is sweaty and hard to wake. What is the best next step?',
      options: ['Give the correction insulin for 214', 'Treat for a low and send a lab glucose', 'Repeat it with the same meter in 15 minutes', 'Hold her dialysis and watch her closely'], answer: 1,
      why: 'Some strips read icodextrin’s breakdown sugar as glucose, so 214 may hide a true low. She looks low: treat per protocol, and send a lab sample without delaying care.' },
    { tag: 'Feeds stop', plan: [TP.hg, TP.trans], q: 'Mr. N’s insulin drip has been steady at 3 units/h with tube feeds. His tube clogs and the feeds stop. Glucose is 152 mg/dL. What should the nurse do first?',
      options: ['Leave the drip alone, since 152 is in the goal', 'Raise the drip before the feeds start again', 'Call for dextrose and a plan for the drip', 'Give D50 now, before the glucose can fall'], answer: 2,
      why: '152 is fine now, but the sugar has stopped and the insulin has not. Dextrose infusion per order, lower or hold the drip, recheck in about 30 minutes. D50 is for a low.' },
    { tag: 'Low', plan: [TP.hg, TP.emerg], q: 'Ms. K is ventilated, sedated and takes metoprolol. Her drip is at 4 units/h. A good arterial sample reads 49 mg/dL. HR is 72 and she looks unchanged. What comes first?',
      options: ['Stop the insulin and give IV dextrose per order', 'Lighten the sedation to check her mental status', 'Lower the drip to 2 units/h and recheck in 30 min', 'Repeat the sample, because her heart rate is normal'], answer: 0,
      why: 'Sedation hides confusion and a beta-blocker hides a fast heart. 49 is serious. Treat, recheck in 15 minutes, find the cause.' },
    { tag: 'Coming off', plan: [TP.dm, TP.med], q: 'Mr. J has type 1 diabetes. His DKA has resolved and he is eating. The order: glargine SC, then stop the insulin drip. When should the drip stop?',
      options: ['Right after the glargine is injected', 'Just before the glargine is injected', 'When his next glucose is under 140 mg/dL', 'One to two hours or more after the glargine'], answer: 3,
      why: 'IV insulin fades in minutes, glargine takes hours to build. The 2024 consensus says 1–2 hours, ADA 2–4 hours after DKA. Follow the time in your order.' }
  ];

  D.refs = {
    list: [
      'American Diabetes Association Professional Practice Committee. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2025. Diabetes Care. 2025;48(suppl 1):S321-S334. PMC11635037.',
      'American Diabetes Association Professional Practice Committee. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2027. Diabetes Care. 2027;50(suppl 1):S383.',
      'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-1275. doi:10.2337/dci24-0032',
      'Honarmand K, Sirimaturos M, Hirshberg EL, et al. Society of Critical Care Medicine guidelines on glycemic control for critically ill children and adults 2024. Crit Care Med. 2024;52(4):e161-e181. doi:10.1097/CCM.0000000000006174',
      'Goldberg PA, Kedves A, Walter K, Groszmann A, Belous A, Inzucchi SE. “Waste not, want not”: determining the optimal priming volume for intravenous insulin infusions. Diabetes Technol Ther. 2006;8(5):598-601. doi:10.1089/dia.2006.8.598',
      'Klonoff DC, et al. A milestone in point of care capillary blood glucose monitoring of critically ill hospitalized patients. J Diabetes Sci Technol. 2018;12(6):1095-1100. doi:10.1177/1932296818801607. PMC6232725.',
      'UK Medicines and Healthcare products Regulatory Agency. Drug Safety Update: Extraneal and false blood glucose readings; glucose solutions used to flush arterial lines. gov.uk.',
      'US prescribing information: Myxredlin (insulin human in sodium chloride); Humulin R U-500.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: parts of the ADA 2025 hospital section and the 2018 meter article were read. DKA and HHS numbers match this site’s lessons (2024 consensus). ADA 2027, SCCM, the priming study, labels, meter warnings and the 60–80% figure: summaries only. Sources differ on fall limits, dextrose dose, overlap and percent. Practice cards, simulator and meter examples are made up.',
    disclaimer: 'Education only, not a protocol. Insulin is a high-alert drug: follow your orders, protocol and pharmacy. Fictional patients.'
  };
  window.SHOCK_DATA = D;
})();
