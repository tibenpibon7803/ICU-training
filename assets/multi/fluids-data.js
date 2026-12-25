/*
 * Fluid and electrolyte imbalances: FULL lesson data (modules/multisystem/fluid-electrolytes.html). Components: assets/multi/fluids.js (flrooms, flwet, flton, flboard, flk, flrefeed, flmatch) + shared ones.
 * [F] = full text read (the parts used). [S] = abstract, summary or search extract only. [L] = same number as a live page of this site. [T] = usual teaching, not confirmed in a primary source.
 *
 *  ROOMS        1 L of NS 0/750/250, LR 40/720/240, D5W 670/250/80, half-normal 330/500/170, albumin 5% 0/200/800 (cells/between/vessel, mL) [L hypovolemic-data.js]. NS 750/250 and D5W by share of body water: physiology teaching text [S].
 *               3% saline, 100 mL, own sum: body water 40 L (2/3 in cells), 285 mOsm/L, 3% = 1,026 mOsm/L: cells -170, between +200, vessel +70 (rounded to 10). No urine loss counted.
 *               Real kidneys start to pass the fluid at once, and a sick vessel leaks: the picture is a teaching model.
 *  DRY / WET    1 kg = about 1 L [T]. Weight and fluid charts agree poorly in ICU (Mensink 2024) [S]. CVP does not show who needs fluid; leg raise, cardiac output up about 10% or more [L lines-data.js, Monnet 2016 S]. Pads: wet minus dry, 1 g = 1 mL [L foley-data.js]. Percent signs per kg: teaching sketch [T].
 *  OSMOLALITY   2 x Na + glucose/18 + BUN/2.8; effective without BUN; corrected Na + 1.6 per 100 mg/dL over 100 [L dka-data.js, endo.js]. Normal 275-295 [T].
 *  NORMALS      Na 135-145, K 3.5-5.0, Ca total 8.5-10.5, Mg 1.7-2.2 [L ekg, di]; phosphate 2.5-4.5 [L lab ranges]; chloride 96-106 (Life 2026 review; labs differ) [S]
 *  LOW Na       3% saline 100 mL over 10 min, up to 3 times; +4 to 6 stops the danger; limit 8 in 24 h at high risk (alcohol, low K, malnutrition, liver disease, Na 105 or lower), 10-12 others; D5W 3 mL/kg/h + desmopressin when too fast [L siadh-data.js, full texts read there]
 *               Thiazide: stop it, replace potassium and volume, effect can last up to 2 weeks (Merck) [S]; common over age 70 (Mann 2008) [S]. Potassium given raises sodium too: [T], same rule as the sodium formulas.
 *               0.9% saline after a thiazide: raises sodium slowly, then too fast once the kidneys pass water (guideline and registry extracts) [S]; can lower it in SIADH [L siadh-data.js].
 *  HIGH Na      about 0.5 per hour, about 10 in 24 h; weak adult evidence [L di-data.js]
 *  POTASSIUM    10 mEq/h small vein, up to 20 central with monitor, never push [L dka, bowel, cardiac-surgery pages]; StatPearls and hospital protocols agree on 10 [S]; some protocols allow 40 in emergencies [S]: not on the page as a target.
 *               10 mEq IV lifts K by about 0.1 on average (0.25 per 20 mmol in one ICU study; other ICU studies found more) [S]: 60 mEq = +0.6, 20 mEq = +0.2 in the simulator.
 *               High K: calcium gluconate 10% 10-30 mL (1-3 g) IV per protocol, 3 g over at least 10 min, regular insulin 10 units + dextrose 25 g, albuterol, glucose checks at least 6 h [L ekg, aki]. K 4 or more and Mg 2 or more in long QT / heart patients [L ekg, dysrhythmias].
 *  CALCIUM      Symptoms: 100-200 mg elemental over 10 min = calcium gluconate 1-2 g (93 mg per g) [S]. Gluconate 9.3 mg/mL, chloride 27.2 mg/mL of 10% solution: about 3 times [S]. Chloride burns: central line if you can [L iv-data.js]. Ionized under 1.12 mmol/L = low [L hypovolemic].
 *               High calcium: saline first, calcitonin works in hours, zoledronic acid in 2-3 days (another table: 24-48 h) [S]
 *  MAGNESIUM    Torsades that stops / with pulse: 2 g IV over 5-15 min; pulseless: defibrillate [L dysrhythmias, ekg]. Sustained polymorphic VT = shock at once (AHA 2025 Part 9) [S].
 *               Otherwise slow, 1 g/h (Merck); about half is lost in urine; suspect low Mg in stubborn low K or low Ca even with a normal level (Merck) [S]
 *               High Mg: PR long, QRS wide at 6-12 mg/dL, reflexes go near 12, breathing after; calcium gluconate 10% 10-20 mL IV (Merck) [S]
 *  PHOSPHATE    IV when under 1 mg/dL or with symptoms (Merck) [S]; the page teaches speed per hour, not hours alone (Merck: over 6 h; a review: 2-6 h) [S]; doses differ widely (0.08-0.5 mmol/kg): no dose on the page. Fast = low calcium, crystals [S].
 *               Potassium phosphates label (DailyMed, rev. Feb 2025): small vein at most 6.8 mmol/h (10 mEq/h K), central line 15 mmol/h (22 mEq/h K); EKG monitor + central line above 10 mEq/h K.
 *               Calculator: 15 mmol in 250 mL turns red above 113 mL/h in a small vein (15 mmol = 2 1/4 h) and above 250 mL/h by central line (the page's 20 mEq/h potassium limit comes first).
 *               Potassium phosphates: 3 mmol phosphate bring 4.4 mEq potassium, so 15 mmol = 22 mEq; small vein about 6.8 mmol/h = 10 mEq/h of potassium (US label) [S]; another product 4.7 mEq [S].
 *  REFEEDING    Signs mostly at days 2-5; drop within hours to 5 days; mild 10-20%, moderate 20-30%, severe over 30% (ASPEN 2020) [F Ponzo 2021, PMC7843537]. Call under 2.0 mg/dL or down more than 0.5; thiamine often 100 mg first; low glucose: dextrose now, thiamine with it, never wait [L sud-data.js, enceph-data.js]; labs every 12 h for 3 days if high risk [L nutrition, feeding tube pages].
 *               Ponzo 2021 uses thiamine 200-300 mg a day: the page says per order.
 *  LOSSES       Stomach juice: chloride 100-150, potassium 5-20; bile and pancreas: sodium 120-140 mEq/L (Merck table) [S]. Bicarbonate in diarrhea, pancreas, bile: [T][L acid-base]. CRRT takes phosphate; citrate binds calcium [L aki-data.js].
 *  CHLORIDE     Vomiting, suction, diuretics low; saline high (reviews) [S]
 *
 *  PATIENTS (all fictional; checked by script). MAP = (SBP + 2 x DBP) / 3
 *   Mr. W 66 he, 80 kg usual, diarrhea 5 days: 76 kg (-4). BP 92/54, MAP 67. Na 136, K 2.8, Cl 112, HCO3 15, Mg 1.4, BUN 48, creatinine 1.6. Gap 136 - 112 - 15 = 9.
 *   Mrs. L 78 she, 52 kg, hydrochlorothiazide for 3 weeks. Na 114, K 2.9, glucose 104. Body water 0.45 x 52 = 23.4 L. 100 mL of 3% = 51 mEq = +2.2: 114 -> 116 -> 118. KCl 20 mEq = about +1: 119; K 2.9 -> 3.1, 4.0 on day 4.
 *       Hour 9: 123 (+9, over her limit of 8 = 122). D5W 3 mL/kg/h = 156 mL/h; back to 120 needs 23.4 x (123/120 - 1) = 0.6 L of water. 24 h: 120 (+6). Day 4: 128.
 *   Mr. B 49 he, alcohol every day, ate almost nothing for 2 weeks. K 3.0, Mg 1.1, phosphate 2.4, QTc 510. Treated: 3.6 / 1.9 / 2.4. Day 2 of feeding: 3.1 / 1.5 / 1.2. Torsades run at 2.9 / 1.5. End: 4.2 / 2.1 / 2.9, QTc 450.
 */
(function () {
  'use strict';
  var D = {}, EKG = '../cardiovascular/ekg.html#lytes', AKI = '../renal/aki-atn.html', SIA = '../endocrine/siadh.html', DI = '../endocrine/diabetes-insipidus.html', DKA = '../endocrine/dka.html', AB = 'acid-base.html', HYP = '../shock/hypovolemic.html#fluids',
    NUT = '../gastrointestinal/malnutrition.html#route', ONC = '../hematology/oncologic-complications.html#lysis', CVP = '../skills/arterial-line-cvp.html#cvp', IVC = '../skills/iv-compatibility.html', INF = '../integumentary/iv-infiltration.html', RHA = 'rhabdomyolysis.html', BUR = 'burns.html';
  D.backnav = {
    back: { label: 'Multisystem', href: '../../index.html#multisystem' }, links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: '../../index.html#multisystem' }, { label: 'Fluid and electrolyte imbalances' }],
    end: 'The right salt, at the right speed. Then check again.', next: { pre: 'Next', label: 'Multisystem list', href: '../../index.html#multisystem' },
    endLinks: [{ label: 'Related: Acid-base imbalance', href: AB, icon: 'scale' }, { label: 'Related: EKG electrolyte lab', href: EKG, icon: 'pulse' }, { label: 'Related: AKI and ATN', href: AKI, icon: 'kidney' }, { label: 'Related: SIADH', href: SIA, icon: 'drop' }]
  };
  D.page = {
    title: 'Fluid and electrolyte imbalances', lead: 'Water lives in three rooms. Salt decides where it goes. You decide how fast it is fixed.',
    eyebrow: 'CCRN test plan · Multisystem 8', format: { type: 'full', min: 55 }, hero: ['#0b2545', '#0b7285', '#e8590c'],
    chips: ['Water follows salt', '1 kg = 1 liter', 'Magnesium with potassium', 'Never push potassium', 'Sodium: slowly'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: the water and the salts', components: ['journey'] },
      { id: 'rooms', nav: 'Key picture', title: 'Three water rooms', sub: 'Pour in a fluid. Where does it go?', components: ['flrooms'] },
      { id: 'wet', nav: 'Dry or wet?', title: 'Is he dry or wet?', components: ['ngtabs@wetTabs', 'flwet', 'icpick@clues', 'icpick@third', 'icpick@io'] },
      { id: 'pull', nav: 'Swell or shrink', title: 'Who pulls the water?', sub: 'Load a patient, then slide.', components: ['flton'] },
      { id: 'board', nav: 'Salt board', title: 'The salt board', sub: 'Pick a salt, then LOW or HIGH. The red ring is the speed.', components: ['flboard'] },
      { id: 'safe', nav: 'Give it safely', title: 'Give it safely', components: ['ngtabs@safeTabs', 'flk', 'icpick@safe', 'icpick@naspeed'] },
      { id: 'refeed', nav: 'Refeeding', title: 'Starved, then fed', sub: 'Pick a plan and slide the days.', components: ['flrefeed'] },
      { id: 'loss', nav: 'What is lost?', title: 'What leaves with the fluid?', components: ['ngtabs@lossTabs', 'flmatch', 'icpick@machine'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', components: ['bedside'] },
      { id: 'meds', nav: 'Flags + drugs', title: 'Red flags and drug cards', components: ['redflags', 'meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Two patients', sub: 'He is fed too fast. She is seizing.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };
  D.journey = {
    src: 'journey-fluid-electrolytes.html?embed=1', href: 'journey-fluid-electrolytes.html', title: '3D animation: the water and the salts',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.', aspect: { narrow: '9:16', wide: '16:9' }, maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    fe: 'Fluid and electrolyte imbalances', lytes: 'Manage patient fluid and electrolyte balance', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    resp: 'Evaluate patient’s response to interventions', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'droplets', items: ['8. ' + TP.fe] }, { label: 'General nursing actions', icon: 'check', items: [TP.lytes, TP.emerg, TP.resp, TP.meds] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Multisystem is 16% of the exam.'
  };

  /* ---------- key picture ---------- */
  D.flrooms = {
    items: [
      { label: '0.9% saline', sub: 'as salty as blood', col: '#1864ab', ml: 1000, room: [0, 750, 250], sev: 'normal', head: 'Stays outside the cells.', text: 'Only <b>1 quarter</b> stays in the vessel.', rows: [['check', 'For', 'dry from vomiting, low BP, high calcium.', 'do'], ['warn', 'Careful', 'liters of it make acid (chloride) and swelling.']] },
      { label: 'Ringer’s (LR)', sub: 'close to blood', col: '#0b7285', ml: 1000, room: [40, 720, 240], sev: 'normal', head: 'Almost the same as saline.', text: 'With less chloride and a little potassium.', rows: [['check', 'For', 'big losses, burns, sepsis, diarrhea.', 'do'], ['warn', 'Careful', 'has calcium: not in the blood line. Not for brain swelling.']] },
      { label: 'D5W', sub: 'sugar is used up, plain water is left', col: '#5f3dc4', ml: 1000, room: [670, 250, 80], sev: 'severe', head: 'Goes into the cells.', text: 'Only 80 mL stays in the vessel: <b>it can’t lift a BP.</b>', rows: [['check', 'For', 'high sodium: it gives water.', 'do'], ['warn', 'Never', 'as a bolus in shock or with a swollen brain.', 'nv']] },
      { label: 'Half-normal', sub: '0.45% saline: half salt, half water', col: '#4263eb', ml: 1000, room: [330, 500, 170], sev: 'moderate', head: 'A bit in every room.', text: 'Half behaves like saline, half like water.', rows: [['check', 'For', 'dry <b>and</b> sodium too high, after the BP is safe.', 'do'], ['warn', 'Careful', 'sodium falls: check it.']] },
      { label: '3% saline', sub: 'much saltier than blood', col: '#d9480f', ml: 100, mag: 4, room: [-170, 200, 70], sev: 'critical', head: 'Pulls water out of the cells.', text: '100 mL goes in, 270 mL ends up outside: <b>170 mL came from the cells.</b>', rows: [['brain', 'For', 'low sodium with a seizure, brain swelling.', 'do'], ['warn', 'Careful', 'small doses, sodium checks, good vein. Drawn bigger here.']] },
      { label: 'Albumin 5%', sub: 'protein holds water', col: '#e67700', ml: 1000, room: [0, 200, 800], sev: 'info', head: 'Stays in the vessel, at first.', text: 'In a leaky, very sick patient it slips out too.', rows: [['check', 'For', 'cirrhosis, or an add-on after a lot of fluid, per order.', 'do'], ['warn', 'Careful', 'it is a blood product: overload, reactions.']] }
    ],
    note: 'Water in the body: 2/3 in the cells, 1/4 between them, 1/12 in the vessels. A teaching model of the first moments: no urine, no leak. <a href="' + HYP + '">Which IV fluid for whom?</a>'
  };

  /* ---------- dry or wet ---------- */
  D.wetTabs = { tabs: [{ label: 'Look + weigh', icon: 'flkg', show: ['flwet'] }, { label: 'Proof', icon: 'search', show: ['icpick@clues'] }, { label: 'Third space', icon: 'flswell', show: ['icpick@third'] }, { label: 'In and out', icon: 'list', show: ['icpick@io'] }] };
  D.flwet = {
    base: 80, bands: [
      { to: -4, label: 'Very dry', sev: 'critical', head: 'The vessel is running empty.', rows: [['eye', 'See', 'confused, cold, mottled, no neck veins, very little dark urine.'], ['heart', 'Numbers', 'fast pulse, low BP, high lactate.'], ['check', 'You', 'call, isotonic fluid in small steps, look after each one.', 'do']] },
      { to: -1.5, label: 'Dry', sev: 'severe', head: 'Something is leaving.', rows: [['eye', 'See', 'thirsty, <b>dry tongue</b>, flat neck veins, dizzy when he sits up.'], ['flask', 'Labs', 'BUN up more than creatinine, blood looks "thicker", dark urine.'], ['check', 'You', 'find the loss: gut, urine, fever, drain.', 'do']] },
      { to: 1.5, label: 'Level', sev: 'normal', head: 'His normal.', rows: [['eye', 'See', 'moist mouth, warm hands, clear urine.'], ['flkg', 'You', 'same scale, same time, same bedding. Every day.', 'do']] },
      { to: 5, label: 'Wet', sev: 'moderate', head: 'Water waits in the soft tissue.', rows: [['eye', 'See', 'full neck veins, ankles pit. In bed: <b>check the back</b>, not the feet.'], ['lungs', 'Numbers', 'needs more oxygen, crackles.'], ['check', 'You', 'ask: do we still need all this fluid? Diuretic?', 'do']] },
      { to: 9, label: 'Very wet', sev: 'critical', head: 'Water in the lungs.', rows: [['eye', 'See', 'sits up to breathe, pink froth, tight belly.'], ['warn', 'Harm', 'wounds heal badly, kidneys swell, longer on the ventilator.'], ['check', 'You', 'sit up, oxygen, stop the fluid, call.', 'do']] }
    ], note: '1 kg = about 1 liter, in days, not months. The kilos where signs start differ in every patient: a sketch.'
  };
  D.clues = { cols: 3, items: [
    { label: 'Leg raise', icon: 'legs', sev: 'normal', rows: [['legs', 'Do', 'lift the legs: his own blood is the test. <b>Cardiac output</b> (not urine) up <b>10% or more</b> in about a minute = the heart can use fluid.', 'do'], ['warn', 'But', '"can use" is not "needs". Is he cold, dry, low?']] },
    { label: 'CVP', icon: 'gauge', sev: 'severe', rows: [['x', 'Can’t', '<b>say who needs fluid.</b> Same CVP, two different patients.', 'nv'], ['eye', 'Can', 'show a trend, or a right heart in trouble. <a href="' + CVP + '">CVP page</a>']] },
    { label: 'BUN, creatinine', icon: 'flask', sev: 'moderate', rows: [['kidney', 'Dry', 'BUN climbs first: often over 20 to 1.'], ['warn', 'Trap', 'GI bleeding and steroids lift BUN too.']] },
    { label: 'Urine', icon: 'drop', sev: 'moderate', rows: [['drop', 'Dry', 'dark, little, almost no sodium in it.'], ['warn', 'Trap', 'after furosemide, urine tells you nothing about dry or wet.']] },
    { label: 'Hematocrit', icon: 'blood', sev: 'info', rows: [['flask', 'Up', 'water left. <b>Down:</b> water came in, or he bleeds.'], ['warn', 'Trap', 'in the first hour of bleeding it can look normal.']] },
    { label: 'Skin pinch', icon: 'hand', sev: 'info', rows: [['warn', 'Trap', 'old skin always tents. Look at the <b>tongue</b> and the weight.'], ['check', 'Best', 'three clues together, not one.', 'do']] }
  ] };
  D.third = { cols: 3, items: [
    { label: 'Leaks out', icon: 'flswell', sev: 'severe', rows: [['clock', 'First', 'sepsis, burns, pancreatitis, big surgery: the vessel wall gets holes.'], ['eye', 'See', '<b>swollen, heavier, but BP and urine are low.</b> Wet outside, dry inside.'], ['check', 'You', 'fluid in small steps. Watch belly and lungs.', 'do']] },
    { label: 'Trapped', icon: 'gi', sev: 'severe', rows: [['search', 'Where', 'belly (ascites), around the lung, a blocked bowel.'], ['warn', 'Trap', 'the scale sees it. The vessel doesn’t have it.'], ['check', 'You', 'belly size, bladder pressure if tight, per order.', 'do']] },
    { label: 'Comes back', icon: 'refresh', sev: 'moderate', rows: [['clock', 'Later', 'days after: the holes close, water returns.'], ['eye', 'See', 'urine picks up. Weak heart or kidneys? <b>Then the lungs fill.</b>'], ['check', 'You', 'slow the IV fluid. Ask about it before you need oxygen.', 'do']] }
  ], note: 'Burns have their own fluid rule: <a href="' + BUR + '#fluid">Burns</a>. Muscle breakdown too: <a href="' + RHA + '">Rhabdomyolysis</a>.' };
  D.io = { cols: 3, items: [
    { label: 'Hidden IN', icon: 'fldrip', sev: 'severe', rows: [['list', 'Count', '<b>drips, piggybacks, flushes, blood, propofol, tube water.</b>'], ['calc', 'Sum', '10 antibiotic bags of 100 mL = 1 liter a day.'], ['check', 'You', 'ask pharmacy to concentrate drips.', 'do']] },
    { label: 'Hidden OUT', icon: 'drop', sev: 'severe', rows: [['eye', 'Miss', '<b>sweat, fever, fast breaths, wet dressings, loose stool.</b>'], ['check', 'You', 'weigh pads: wet minus dry. 1 gram = 1 mL.', 'do']] },
    { label: 'Ice chips', icon: 'snow', sev: 'info', rows: [['calc', 'Count', 'about <b>half</b> the volume as water.'], ['warn', 'Trap', 'cup after cup: plain water. Sodium can fall.']] },
    { label: 'Irrigation', icon: 'refresh', sev: 'moderate', rows: [['calc', 'Sum', 'output <b>minus</b> what you ran in. Bladder, NG, wound.'], ['warn', 'Trap', '2,000 out, 1,800 in: real urine 200.', 'nv']] },
    { label: 'Chart vs scale', icon: 'flkg', sev: 'moderate', rows: [['warn', 'Truth', 'in ICU studies they often <b>don’t match.</b>'], ['check', 'You', 'use both. A sudden jump? Weigh again, same bed, same pillows.', 'do']] },
    { label: 'Little urine', icon: 'kidney', sev: 'severe', rows: [['check', 'First', 'flush or scan: is the tube blocked?', 'do'], ['warn', 'Trap', 'more fluid for a full, wet patient.', 'nv']] }
  ] };

  /* ---------- tonicity ---------- */
  D.flton = {
    presets: [
      { label: 'Healthy', icon: 'check', v: { na: 140, glu: 100, bun: 14 }, say: 'Same pull on both sides of the wall.' },
      { label: 'Low sodium', icon: 'brain', v: { na: 114, glu: 104, bun: 12 }, say: 'Mrs. L, on a water pill. <b>Fix it slowly</b> after the first few points.' },
      { label: 'High sugar', icon: 'glass', v: { na: 128, glu: 600, bun: 30 }, say: 'Treat the sugar: sodium comes back by itself. <a href="' + DKA + '#numbers">DKA</a>' },
      { label: 'High sodium', icon: 'flsalt', v: { na: 162, glu: 120, bun: 45 }, say: 'He could not reach his water. <b>Fix it slowly too.</b>' },
      { label: 'Failing kidneys', icon: 'kidney', v: { na: 138, glu: 110, bun: 100 }, say: 'Fast dialysis can swell the brain: urea leaves the blood first.' }
    ], note: '<b>Osmolality</b> = everything dissolved. <b>Tonicity</b> = only what pulls water: sodium, sugar, mannitol. Cell size is drawn bigger than life. In DKA, sodium should <b>rise</b> while sugar falls.'
  };

  /* ---------- the salt board ---------- */
  D.flboard = {
    ions: [
      { sym: 'Na⁺', name: 'Sodium', unit: 'mEq/L', normal: '135–145', col: '#c2410c',
        lo: { word: 'Low sodium: the brain swells', sev: 'critical', ecgt: 'no typical change. Look at the mind.', rows: [['search', 'Why', 'thiazide pills, <a href="' + SIA + '">SIADH</a>, heart or liver failure, plain water in.'], ['eye', 'See', 'headache, nausea, confusion, falls, <b>seizure</b>.'], ['check', 'Fix', 'seizure: 3% saline 100 mL over 10 min, up to 3 times, per order. No seizure: treat the cause, slowly.', 'do']], speed: { big: '8', unit: 'in 24 h', text: 'at high risk. Others 10–12.' }, trap: '<b>sudden pale urine:</b> sodium flies up. Check it now.' },
        hi: { word: 'High sodium: the brain shrinks', sev: 'severe', ecgt: 'no typical change.', rows: [['search', 'Why', 'water is missing: fever, diarrhea, <a href="' + DI + '">diabetes insipidus</a>, can’t drink.'], ['eye', 'See', 'thirst, restless, weak, sleepy, seizure.'], ['check', 'Fix', 'low BP first: isotonic fluid. Then water by tube or D5W, per order.', 'do']], speed: { big: '0.5', unit: 'per hour', text: 'about 10 in 24 h.' }, trap: 'the tube-fed patient never says "I’m thirsty".' } },
      { sym: 'K⁺', name: 'Potassium', unit: 'mEq/L', normal: '3.5–5.0', col: '#862e9c',
        lo: { word: 'Low potassium: weak and jumpy', sev: 'critical', ecg: { t: 0.7, tw: 1.2, u: 2, st: 0.09 }, ecgt: 'flat T, then a <b>U wave</b>. Extra beats.', rows: [['search', 'Why', 'diuretics, vomiting, diarrhea, insulin, albuterol, low magnesium.'], ['eye', 'See', 'weak legs, cramps, still bowel, weak breaths.'], ['check', 'Fix', 'by mouth or tube if the gut works. IV by pump. Magnesium too.', 'do']], speed: { big: '10', unit: 'mEq/hour', text: 'small vein. Central + monitor: up to 20.' }, trap: 'it won’t stay up without magnesium. <b>Never IV push.</b>' },
        hi: { word: 'High potassium: the heart can stop', sev: 'critical', ecg: { t: 8.5, tw: 0.62, st: 0.08, p: 0.35, pr: 0.19, qrs: 1.35 }, ecgt: '<b>tall, pointed T</b>, P fades, QRS widens.', rows: [['search', 'Why', '<a href="' + AKI + '#k">kidneys</a>, crushed cells, ACE inhibitor, spironolactone.'], ['eye', 'See', 'weak, slow pulse. Or nothing at all.'], ['check', 'Fix', 'EKG change: <b>calcium</b> first. Then regular insulin 10 units IV + dextrose 25 g, albuterol, dialysis, per order. <b>Glucose checks for at least 6 hours.</b>', 'do']], speed: { big: '10+', unit: 'minutes for 3 g', text: 'calcium gluconate 10%: 1–3 g (10–30 mL) IV per your protocol.' }, trap: 'burst cells in the tube read high. Repeat, but don’t wait if the EKG changed.' } },
      { sym: 'Ca²⁺', name: 'Calcium', unit: 'mg/dL', normal: '8.5–10.5', col: '#1864ab',
        lo: { word: 'Low calcium: nerves fire', sev: 'severe', ecg: { st: 0.24 }, ecgt: '<b>long QT</b>: a long flat line before the T.', rows: [['search', 'Why', 'a lot of blood (citrate), thyroid surgery, pancreatitis, low magnesium.'], ['eye', 'See', '<b>tingling lips</b>, hand cramps under the cuff, tight throat, seizure.'], ['check', 'Fix', 'symptoms: calcium gluconate IV. Check magnesium.', 'do']], speed: { big: '1–2 g', unit: '10 min', text: 'IV over 10 minutes: gluconate, if there are symptoms.' }, trap: 'low albumin makes the total look low. <b>Ask for ionized.</b>' },
        hi: { word: 'High calcium: slow and dry', sev: 'severe', ecg: { st: 0.015, tw: 0.9 }, ecgt: '<b>short QT.</b>', rows: [['search', 'Why', 'cancer, parathyroid gland, thiazides.'], ['eye', 'See', 'confused, constipated, thirsty, a lot of urine, stones.'], ['check', 'Fix', '0.9% saline first. Then calcitonin and a bone drug, per order.', 'do']], speed: { big: 'hours', unit: 'then days', text: 'calcitonin: hours. Zoledronic acid: 2–3 days.' }, trap: 'on digoxin? High calcium makes it more toxic.' } },
      { sym: 'Mg²⁺', name: 'Magnesium', unit: 'mg/dL', normal: '1.7–2.2', col: '#2b8a3e',
        lo: { word: 'Low magnesium: the hidden one', sev: 'critical', ecg: { st: 0.17, t: 1.6, tw: 1.3, u: 1 }, ecgt: 'long QT, flat T. <b>Risk of torsades.</b>', rows: [['search', 'Why', 'alcohol, diuretics, stomach acid pills, diarrhea.'], ['eye', 'See', 'shaky, twitching, brisk reflexes, extra beats.'], ['check', 'Fix', 'torsades: 2 g IV over 5–15 min, pads on. It doesn’t stop, or no pulse: <b>shock.</b>', 'do']], speed: { big: '1 g', unit: 'per hour', text: 'when it is not an emergency.' }, trap: 'given fast, about half leaves in the urine. The blood level can look normal.' },
        hi: { word: 'High magnesium: everything slows', sev: 'severe', ecg: { pr: 0.26, qrs: 1.5, p: 0.9 }, ecgt: '<b>long PR</b>, wide QRS, slow.', rows: [['search', 'Why', 'failing kidneys + laxatives or antacids. A magnesium drip.'], ['eye', 'See', 'warm, sleepy, low BP. <b>Knee reflex gone</b>, then breathing.'], ['check', 'Fix', 'stop it, help him breathe, calcium gluconate, dialysis, per order.', 'do']], speed: { big: 'STOP', unit: 'the drip', text: 'no reflex = stop and call.' }, trap: 'bowel prep in kidney failure.' } },
      { sym: 'PO₄', name: 'Phosphate', unit: 'mg/dL', normal: '2.5–4.5', col: '#0b7285',
        lo: { word: 'Low phosphate: no energy', sev: 'severe', ecgt: 'no typical change.', rows: [['search', 'Why', '<b>refeeding</b>, alcohol, insulin drip, CRRT.'], ['eye', 'See', 'weak cough, shallow breaths, <b>can’t leave the ventilator.</b>'], ['check', 'Fix', 'by mouth or tube if mild. IV under 1.0 or with symptoms, per order.', 'do']], speed: { big: '6.8', unit: 'mmol/h at most', text: 'potassium phosphate in a small vein. Central line + monitor: up to 15. Per your protocol. Fast = calcium crashes.' }, trap: 'potassium phosphate 15 mmol also brings about <b>22 mEq of potassium.</b> Count it.' },
        hi: { word: 'High phosphate: calcium falls', sev: 'moderate', ecg: { st: 0.2 }, ecgt: 'long QT, from the low calcium.', rows: [['search', 'Why', 'failing kidneys, <a href="' + ONC + '">tumor lysis</a>, <a href="' + RHA + '">rhabdo</a>, phosphate enemas.'], ['eye', 'See', 'itching, cramps, tingling.'], ['check', 'Fix', 'binders <b>with food</b>, less phosphate, dialysis.', 'do']], speed: { big: 'slow', unit: 'days', text: 'dialysis if it is dangerous.' }, trap: 'calcium "for the number" makes crystals. Treat symptoms, per order.' } },
      { sym: 'Cl⁻', name: 'Chloride', unit: 'mEq/L', normal: '96–106', col: '#4f5d2f',
        lo: { word: 'Low chloride: too much base', sev: 'moderate', ecgt: 'often the low potassium shows.', rows: [['search', 'Why', 'vomiting, stomach suction, diuretics.'], ['eye', 'See', 'dry, cramps, slow shallow breaths.'], ['check', 'Fix', '0.9% saline and potassium chloride, per order.', 'do']], speed: { big: '10', unit: 'mEq/h', text: 'of potassium in a small vein. That limit counts.' }, trap: 'the kidneys keep the base until chloride is back. <a href="' + AB + '">Acid-base</a>' },
        hi: { word: 'High chloride: acid', sev: 'moderate', ecgt: 'no typical change.', rows: [['search', 'Why', 'liters of 0.9% saline, diarrhea.'], ['eye', 'See', 'faster, deeper breaths. Lactate is fine.'], ['check', 'Fix', 'change to a balanced fluid if he needs more.', 'do']], speed: { big: 'ask', unit: 'every bag', text: '"Still saline? Still fluid?"' }, trap: 'low bicarbonate is not always lactate. Do the gap.' } }
    ], note: 'Adult teaching values; labs and protocols differ. The strips are drawings: a normal EKG does not make a bad level safe. <a href="' + EKG + '">See the strips move</a>'
  };

  /* ---------- give it safely ---------- */
  D.safeTabs = { tabs: [{ label: 'K⁺ per hour', icon: 'calc', show: ['flk'] }, { label: 'Rules', icon: 'list', show: ['icpick@safe'] }, { label: 'Sodium speed', icon: 'clock', show: ['icpick@naspeed'] }] };
  D.flk = {
    names: ['Piggyback', 'Main fluid', 'Potassium phosphate'],
    presets: [
      { label: 'One rider', icon: 'fldrip', bags: [{ c: 100, r: 100 }, { c: 20, r: 0 }, { c: 88, r: 0 }] },
      { label: 'Rider + fluid', icon: 'droplets', bags: [{ c: 100, r: 100 }, { c: 20, r: 150 }, { c: 88, r: 0 }] },
      { label: 'All three', icon: 'warn', cen: true, bags: [{ c: 100, r: 100 }, { c: 20, r: 150 }, { c: 88, r: 100 }] }
    ], note: 'mEq per liter × mL per hour ÷ 1,000. Rider = 10 mEq in 100 mL. Phosphate bag = 15 mmol with 22 mEq potassium in 250 mL: at least 2¼ hours in a small vein. Your protocol sets the limits.'
  };
  D.safe = { cols: 3, items: [
    { label: 'Potassium', icon: 'bolt', sev: 'critical', rows: [['x', 'Never', '<b>push. Never from a vial.</b> Always on a pump.', 'nv'], ['drop', 'Ask', 'does he make urine? No urine: call first.'], ['check', 'After', 'recheck per protocol. Burning? Slow down, look at the vein.', 'do']] },
    { label: 'Magnesium', icon: 'star', sev: 'normal', rows: [['kidney', 'Why first', 'without it the kidney <b>throws potassium away.</b> Give it before or with the potassium.', 'do'], ['eye', 'Watch', 'warm face, BP falls: too fast.'], ['kidney', 'Careful', 'kidney failure: it piles up.']] },
    { label: 'Calcium', icon: 'heart', sev: 'severe', rows: [['scale', 'Two kinds', '<b>chloride = 3 times stronger than gluconate</b>, same mL. Read the label.'], ['needle', 'Vein', 'chloride: central line if you can. Leaks can <a href="' + INF + '">kill skin</a>, sometimes days later.'], ['pulse', 'Watch', 'monitor on. Slow pulse? Slow down.', 'do']] },
    { label: 'Phosphate', icon: 'flask', sev: 'severe', rows: [['clock', 'Speed', 'by pump, per protocol. Potassium phosphate in a small vein: <b>6.8 mmol/h at most</b>. Central line + monitor: up to 15.', 'do'], ['calc', 'Count', 'its potassium (or sodium).'], ['warn', 'Check', 'calcium before. Low? Ask first.']] },
    { label: 'Don’t mix', icon: 'x', sev: 'critical', rows: [['x', 'Calcium +', '<b>phosphate</b> = crystals. <b>Bicarbonate</b> = chalk. Two lines, or flush well.', 'nv'], ['book', 'More', '<a href="' + IVC + '">IV compatibility</a>.']] },
    { label: 'Then?', icon: 'refresh', sev: 'info', rows: [['check', 'Recheck', 'the number, the EKG, the patient.', 'do'], ['search', 'Ask', '<b>why was it low?</b> The loss goes on until someone stops it.']] }
  ] };
  D.naspeed = { cols: 2, items: [
    { label: 'Low, too fast up', icon: 'brain', sev: 'critical', rows: [['warn', 'Harm', 'days later: can’t speak, swallow or move (the brain’s wires lose their cover).'], ['user', 'High risk', '<b>alcohol, low potassium, malnutrition, liver disease, Na⁺ 105 or less.</b> Limit 8 in 24 h.'], ['drop', 'You', 'urine every hour. Over 100 mL/h and watery: sodium now, call.', 'do']] },
    { label: 'High, too fast down', icon: 'flswell', sev: 'severe', rows: [['warn', 'Harm', 'the brain has adapted. Fast water makes it swell.'], ['clock', 'Speed', 'about 0.5 an hour, 10 a day. Only hours old? The team may go faster.'], ['check', 'You', 'sodium every few hours, count the tube water.', 'do']] },
    { label: 'Went too fast?', icon: 'refresh', sev: 'severe', rows: [['phone', 'Say', '"Up 9 in 9 hours, limit is 8, urine 280 an hour."', 'do'], ['fldrip', 'Then', 'D5W and desmopressin per order, sodium every hour.']] },
    { label: 'Try the tools', icon: 'calc', sev: 'info', rows: [['clock', 'Low', '<a href="' + SIA + '#speed">Narrow-window tool: SIADH</a>'], ['droplets', 'High', '<a href="' + DI + '#water">Water needed, and how fast: DI</a>']] }
  ], note: 'Experts disagree on exact limits: some studies link very slow correction to more deaths. The order sets the goal.' };

  /* ---------- refeeding ---------- */
  D.flrefeed = {
    plans: [
      { label: 'Full speed', icon: 'flfood', lev: [[.76, .74, .74], [.62, .6, .62], [.36, .42, .46], [.17, .27, .33], [.14, .24, .3], [.22, .3, .34], [.36, .42, .44], [.5, .52, .52]],
        say: [{ to: 0, sev: 'moderate', head: 'The labs look fine. The stores are empty.', text: 'Days without food, alcohol, big weight loss? <b>High risk.</b>' }, { to: 1, sev: 'moderate', head: 'Sugar wakes up insulin.', text: 'Insulin pushes phosphate, potassium and magnesium into the cells.' }, { to: 2, sev: 'severe', head: 'Down, all three.', text: '<b>Phosphate under 2.0, or down more than 0.5: call.</b> D5 fluid counts as food too.' }, { to: 5, sev: 'critical', head: 'The dangerous days.', text: 'Weak breaths, swelling, long QT, torsades, confusion (no thiamine).' }, { to: 7, sev: 'severe', head: 'Slowly back, with a lot of replacement.', text: 'Most of this could be prevented.' }] },
      { label: 'Start low', icon: 'check', lev: [[.76, .74, .74], [.72, .72, .74], [.66, .68, .72], [.68, .7, .72], [.72, .74, .74], [.74, .76, .76], [.76, .78, .78], [.78, .8, .8]],
        say: [{ to: 0, sev: 'info', head: 'Before the first drop.', text: 'Phosphate, potassium, magnesium, EKG, glucose. <b>Thiamine before sugar</b>, often 100 mg, per order. Glucose low? <b>Dextrose now, thiamine with it.</b>' }, { to: 3, sev: 'normal', head: 'Low feed, labs every 12 hours.', text: 'Replace early. The feed goes up only when the labs hold.' }, { to: 7, sev: 'normal', head: 'Up in steps.', text: 'Dietitian, daily weight, labs at least daily in week one.' }] }
    ], note: 'A sketch: height is not a lab value. Signs mostly start on days 2 to 5. A drop over 30% is called severe. <a href="' + NUT + '">Refeeding and feeding goals</a>'
  };

  /* ---------- losses ---------- */
  D.lossTabs = { tabs: [{ label: 'Match it', icon: 'target', show: ['flmatch'] }, { label: 'Machines + cells', icon: 'pump', show: ['icpick@machine'] }] };
  D.flmatch = {
    ask: 'What does the patient lose most?', items: [
      { icon: 'gi', loss: 'Stomach tube on suction, day 3', o: ['Bicarbonate', 'Chloride and acid', 'Calcium', 'Phosphate'], a: 1, why: 'Stomach juice is acid and chloride. Potassium falls too: he becomes <b>alkaline</b>.' },
      { icon: 'drop', loss: 'Diarrhea for 5 days', o: ['Potassium and bicarbonate', 'Acid and calcium', 'Only plain water', 'Phosphate'], a: 0, why: 'He becomes <b>acid</b> with a normal gap, and weak from low potassium.' },
      { icon: 'syringe', loss: 'Furosemide 40 mg, twice a day', o: ['Phosphate', 'Bicarbonate', 'Potassium and magnesium', 'Nothing but water'], a: 2, why: 'Both go out with the urine, and chloride too. Check magnesium with every potassium.' },
      { icon: 'user', loss: 'A thiazide pill, age 78', o: ['Magnesium only', 'Bicarbonate', 'Phosphate', 'Sodium and potassium'], a: 3, why: 'She keeps water and loses salt. Falls and confusion can be the first sign.' },
      { icon: 'refresh', loss: 'CRRT for two days', o: ['Phosphate', 'Chloride', 'Albumin', 'Hemoglobin'], a: 0, why: 'The machine doesn’t stop at normal. Weak breathing muscles, failed weaning.' },
      { icon: 'blood', loss: 'Ten units of blood', ask: 'Which level falls?', o: ['Total protein', 'Sodium', 'Ionized calcium', 'Chloride'], a: 2, why: 'Citrate in the bags grabs calcium. The liver clears it slowly in shock.' },
      { icon: 'glass', loss: 'Insulin drip for DKA', ask: 'Which levels fall?', o: ['Sodium and chloride', 'Potassium and phosphate', 'Calcium and albumin', 'Only glucose'], a: 1, why: 'They move <b>into</b> the cells. The body was short of both already.' },
      { icon: 'droplets', loss: 'New ileostomy, 2 liters a day', o: ['Acid', 'Phosphate', 'Only potassium', 'Sodium and water'], a: 3, why: 'Small bowel fluid is salty. Drinking plain water makes it worse: ask for salt drinks.' }
    ]
  };
  D.machine = { cols: 3, items: [
    { label: 'CRRT', icon: 'refresh', sev: 'moderate', rows: [['flask', 'Takes', 'potassium, <b>phosphate</b>, magnesium, heat.'], ['check', 'You', 'labs every 6 to 12 h per protocol. Phosphate before weaning.', 'do'], ['book', 'More', '<a href="' + AKI + '#crrt">CRRT alarms</a>']] },
    { label: 'Citrate', icon: 'pipes', sev: 'severe', rows: [['heart', 'Does', 'binds calcium so the filter doesn’t clot.'], ['warn', 'Trap', 'citrate stops: <b>the calcium drip stops too</b>, per protocol.', 'nv'], ['eye', 'See', 'tingling, low BP, long QT: ionized calcium now.']] },
    { label: 'Tumor lysis', icon: 'flcell', sev: 'critical', rows: [['flup', 'Up', 'potassium, phosphate, uric acid. <b>Down:</b> calcium.'], ['x', 'No', 'potassium in any bag.', 'nv'], ['book', 'More', '<a href="' + ONC + '">Tumor lysis</a>']] }
  ] };

  /* ---------- bedside ---------- */
  var X_N = { key: 'na', label: 'Na⁺', unit: 'mEq/L', dec: 0 }, X_K = { key: 'k', label: 'K⁺', unit: 'mEq/L', dec: 1 };
  var RANGES = { hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 130 }, spo2: { lo: 92, critLo: 88 }, rr: { lo: 12, hi: 21, critLo: 9, critHi: 30 }, na: { lo: 135, hi: 145, critLo: 120, critHi: 158 }, k: { lo: 3.5, hi: 5, critLo: 3, critHi: 6 } };
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'IV', mapTarget: 65,
    teaching: 'Three questions: <b>How much water? Where is it? Which salt went with it?</b>', pearls: [],
    extras: [X_N, X_K], ranges: RANGES, infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }], infoNote: 'Fictional patients. You meet Mrs. L and Mr. B again in the simulator.',
    stages: [
      { id: 'w', label: 'Mr. W, dry', short: 'Mr. W', sub: '4 kg lost', sev: 'severe', tag: 'Diarrhea', vitals: { hr: 118, sbp: 92, dbp: 54, spo2: 96, rr: 24, pleth: 0.5, rhythm: 'stach', na: 136, k: 2.8 }, patient: { pallor: 0.4, sweat: 0, mental: 1, rr: 24, neck: -0.8, urine: 0.15, conc: 1, dry: 1, mottle: 0.2, crackles: 0 },
        info: { story: '66. Diarrhea for 5 days. 76 kg, usually 80.', labs: 'Mg²⁺ 1.4, Cl⁻ 112, HCO₃⁻ 15, BUN 48', plan: 'Balanced fluid in steps, magnesium and potassium' } },
      { id: 'l', label: 'Mrs. L, swollen brain', short: 'Mrs. L', sub: 'low sodium', sev: 'critical', tag: 'Water pill', vitals: { hr: 88, sbp: 148, dbp: 80, spo2: 95, rr: 16, pleth: 0.9, rhythm: 'nsr', na: 114, k: 2.9 }, patient: { pallor: 0.1, sweat: 0, mental: 2, rr: 16, neck: -0.1, urine: 0.4, conc: 0.4, mottle: 0, crackles: 0 },
        info: { story: '78. New blood pressure pill 3 weeks ago. Fell twice.', labs: 'Glucose 104, BUN 12', plan: 'Seizure ready. Sodium up a little, then slowly' } },
      { id: 'b', label: 'Mr. B, empty stores', short: 'Mr. B', sub: 'refeeding risk', sev: 'severe', tag: 'Starved', vitals: { hr: 104, sbp: 118, dbp: 70, spo2: 95, rr: 18, pleth: 0.8, rhythm: 'stach', na: 134, k: 3.0 }, patient: { pallor: 0.3, sweat: 0.2, mental: 1, rr: 18, neck: -0.3, urine: 0.4, conc: 0.5, mottle: 0, crackles: 0 },
        info: { story: '49. Drinks every day, hardly ate for 2 weeks.', labs: 'Mg²⁺ 1.1, phosphate 2.4, QTc 510', plan: 'Thiamine, magnesium, potassium. Then food, slowly' } }
    ],
    hotspots: [
      { id: 'mind', x: 130, y: 70, ax: 186, ay: 128, icon: 'brain', title: 'Mind', short: 'Mind', look: ['New confusion = sodium, glucose'], now: ['Dizzy when he sits up', 'Sleepy, mixes up the day', 'Restless, shaky hands'] },
      { id: 'mouth', x: 270, y: 60, ax: 210, ay: 150, icon: 'face', title: 'Mouth and neck', short: 'Mouth', look: ['Tongue and neck veins, not the skin'], now: ['Dry, cracked tongue. Flat neck veins', 'Moist. Neck veins normal', 'Sore tongue, bad teeth'] },
      { id: 'hand', x: 470, y: 130, ax: 308, ay: 213, icon: 'hand', title: 'Strength', short: 'Strength', look: ['Squeeze, lift, cough'], now: ['Legs too weak to stand', 'Equal grip, slow', 'Weak cough, twitching fingers'] },
      { id: 'urine', x: 500, y: 330, ax: 400, ay: 322, icon: 'drop', title: 'Urine', short: 'Urine', look: ['Color and mL, every hour'], now: ['15 mL/h, dark', '45 mL/h, yellow. <b>Watch for a pale flood</b>', '40 mL/h'] }
    ]
  };
  D.redflags = { labels: { signs: 'Signs', do: 'Do now', all: 'All' }, items: [
    { icon: 'brain', label: 'Seizure + low sodium', when: 'often under 120', sev: 'critical', signs: ['Headache, vomiting, then a seizure'], do: ['Airway, side, oxygen, glucose. <b>3% saline 100 mL over 10 min</b> per order'] },
    { icon: 'drop', label: 'Sudden pale urine', when: 'while you fix low sodium', sev: 'critical', signs: ['Over 100 mL/h, like water'], do: ['<b>Sodium now, call.</b> D5W, desmopressin per order'] },
    { icon: 'bolt', label: 'Twisting wide beats', when: 'long QT, low Mg²⁺ or K⁺', sev: 'critical', signs: ['Faint, gray, or no pulse'], do: ['Doesn’t stop or no pulse: <b>shock.</b> Stops by itself: magnesium 2 g, pads stay on'] },
    { icon: 'heart', label: 'Pointed T, wide QRS', when: 'high potassium', sev: 'critical', signs: ['Slow pulse, weak legs'], do: ['<b>IV calcium per order, now.</b> Stop all potassium'] },
    { icon: 'lungs', label: 'Weak cough, day 2–5', when: 'after food starts', sev: 'severe', signs: ['Shallow breaths, phosphate falls'], do: ['Call. Phosphate, slower feed'] },
    { icon: 'hand', label: 'Tingling lips, cramps', when: 'after blood, neck surgery', sev: 'severe', signs: ['Noisy breath in, long QT'], do: ['<b>Ionized calcium now,</b> airway near, calcium gluconate per order'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'km', groups: [{ id: 'km', label: 'K⁺, Mg²⁺' }, { id: 'up', label: 'Ca²⁺, PO₄' }, { id: 'na', label: 'Na⁺, water' }],
    items: [
      { id: 'kcl', group: 'km', name: 'Potassium chloride', icon: 'bolt', tag: 'high alert', dose: '10 mEq/h small vein, up to 20 central with a monitor, per protocol', give: ['By mouth or tube when the gut works', 'Check Mg²⁺ with it'], hold: ['<b>Never IV push</b>', 'No urine, K⁺ over 5.0: ask first', 'Burning vein'] },
      { id: 'mg', group: 'km', name: 'Magnesium sulfate', icon: 'star', tag: 'high alert', dose: 'Torsades: 2 g IV over 5–15 min. Else slowly, about 1 g/h, per order', give: ['Before or with potassium', 'Long QT, alcohol, diuretics'], hold: ['Kidney failure: smaller dose', '<b>Reflex gone: stop</b>', 'Low BP, flushing'] },
      { id: 'cag', group: 'up', name: 'Calcium gluconate', icon: 'heart', tag: 'gentler', dose: 'Low Ca²⁺ with symptoms: 1–2 g over 10 min. High K⁺: 1–3 g (10–30 mL of 10%) per your protocol; 3 g over at least 10 min', give: ['Good vein, monitor on'], hold: ['Digoxin: ask, go slower', '<b>Not with phosphate or bicarbonate</b>', 'Leaks hurt skin'] },
      { id: 'cacl', group: 'up', name: 'Calcium chloride', icon: 'warn', tag: '3× stronger', dose: 'Per order/protocol, mostly in a code', give: ['Central line if you can', 'Read the label twice'], hold: ['<b>Leak = dead skin</b>', 'Not the same mL as gluconate'] },
      { id: 'phos', group: 'up', name: 'Phosphate IV', icon: 'flask', tag: 'slow', dose: 'Potassium phosphate: small vein up to 6.8 mmol/h (10 mEq/h K⁺); central line + monitor up to 15 mmol/h (22 mEq/h K⁺), slower if your potassium limit is 20. By pump, per your protocol', give: ['Under 1.0 or weak breathing', 'Count its potassium'], hold: ['Low calcium, high potassium', 'Kidney failure', '<b>Own line, no calcium</b>'] },
      { id: 'hts', group: 'na', name: '3% saline', icon: 'brain', tag: 'high alert', dose: '100 mL over 10 min, up to 3 times, per order', give: ['Seizure or very sleepy with low Na⁺', 'Good vein is OK in an emergency'], hold: ['<b>Seizure stops: stop and check Na⁺</b>', 'Limit in 24 h', 'Vein pain, fluid in lungs'] },
      { id: 'd5', group: 'na', name: 'D5W', icon: 'fldrip', tag: 'water', dose: 'Rate per order', give: ['High sodium', 'Sodium went up too fast'], hold: ['<b>Never a bolus for low BP</b>', 'Swollen brain', 'Starved: thiamine first (low glucose never waits)'] },
      { id: 'ddavp', group: 'na', name: 'Desmopressin', icon: 'drop', tag: 'closes the tap', dose: 'Often 2 mcg IV or SC, every 6–8 h if needed, per order', give: ['Pale flood while sodium climbs'], hold: ['Always with D5W and hourly Na⁺', 'Drinking freely: sodium can crash'] }
    ]
  };

  /* ---------- guided simulator: every number is from the table in the header ---------- */
  function set(s, o) { for (var k in o) s[k] = o[k]; }
  function mp(s) { return Math.round((s.sbp + 2 * s.dbp) / 3); }
  function lab(s) { return s.scn === 'a' ? 'K⁺ ' + s.k.toFixed(1) + ', Mg²⁺ ' + s.mg.toFixed(1) + ', phosphate ' + s.phos.toFixed(1) + ', QTc ' + s.qtc : 'Na⁺ ' + s.na + ', K⁺ ' + s.k.toFixed(1); }
  var STEPS_A = [
    { id: 'lab', label: 'First look', accept: ['lab'], ok: ['assess'], cue: function () { return 'Mr. B, 49. Drinks every day, ate almost nothing for 2 weeks. New order: tube feeding at the full goal rate, now.'; }, ask: 'First?',
      why: '<b>Hold the feed, send K⁺, Mg²⁺, phosphate, 12-lead, call.</b> K⁺ 3.0, Mg²⁺ 1.1, phosphate 2.4, QTc 510.', wrong: { thi: 'Yes, very soon. What else must you know before food?', mg: 'What is his level?', kcl: 'What is his level?', slow: 'Slow is right. But his labs come first.', phos: 'What is his level?', mg2: 'He has no torsades.', qt: 'Good to check. First: does his blood allow food?' } },
    { id: 'pre', label: 'Before food', all: ['thi', 'mg'], ok: ['assess'], okWhy: {}, cue: function (s) { return lab(s) + '. Thiamine, magnesium and potassium are ordered. One line is free.'; }, ask: 'Which two go in first?',
      why: { thi: '<b>Thiamine before sugar.</b> Without it, food can hurt the brain.', mg: '<b>Magnesium first, slowly.</b> Now the kidney can hold on to potassium.' }, wrong: { kcl: 'Soon. Without magnesium he loses it again.', slow: 'Not yet. Two things go in before food.', lab: 'You have them.', phos: '2.4 is low for a starved man. Ask for it too. But these two go in first.', mg2: 'That speed is for torsades. Fast magnesium leaves in the urine.', qt: 'Good thought. First, what is missing in his body?' } },
    { id: 'k', label: 'Potassium', accept: ['kcl'], ok: ['assess'], cue: function (s) { return 'K⁺ ' + s.k.toFixed(1) + ', a few extra beats. He has one good forearm vein and a monitor.'; }, ask: 'How do you give it?',
      why: '<b>10 mEq/h by pump, small vein.</b> By evening K⁺ is 3.6 and Mg²⁺ 1.9.', wrong: { lab: 'You have them. Treat.', thi: 'It is in.', mg: 'It runs.', slow: 'After the potassium.', phos: '2.4: ask for it too. But potassium gives him the extra beats now.', mg2: 'He has no torsades.', qt: 'Soon. Potassium first.' } },
    { id: 'feed', label: 'Food', accept: ['slow'], ok: ['assess'], cue: function (s) { return lab(s) + '. The dietitian is on the phone.'; }, ask: 'How do we start?',
      why: '<b>Low rate, up in steps, labs every 12 hours.</b> Overnight the pump is set wrong: full rate until morning.', wrong: { lab: 'You just had them.', thi: 'It is in.', mg: '1.9. Good.', kcl: '3.6. Good for now.', phos: 'Ask to replace it early. What does the dietitian need to hear?', mg2: 'He has no torsades.', qt: 'Worth doing. The dietitian needs an answer first.' } },
    { id: 'phos', label: 'Weak cough', accept: ['phos'], ok: ['assess'], cue: function (s) { return 'Day 2. Breaths ' + s.rr + ', shallow, weak cough, SpO₂ ' + s.spo2 + '%. ' + lab(s) + '.'; }, ask: 'What happened, what now?',
      why: '<b>Refeeding. Feed down, call, phosphate over hours in its own line.</b> Potassium and magnesium are ordered too.', wrong: { lab: 'You have them. What is the worst number?', thi: 'He gets it daily. What is missing in his muscles?', mg: 'Needed too. But why can’t he cough?', kcl: 'Needed too. But why can’t he cough?', slow: 'Yes, slower. That alone doesn’t refill him.', mg2: 'He has no torsades.', qt: 'Good idea. But breathing comes first.' } },
    { id: 'tdp', label: 'Alarm', accept: ['mg2'], ok: ['assess'], cue: function (s) { return 'Alarm: 8 seconds of wide beats that twist. <b>It stopped by itself.</b> He is awake, BP ' + s.sbp + '/' + s.dbp + '. K⁺ ' + s.k.toFixed(1) + ', Mg²⁺ ' + s.mg.toFixed(1) + ', QTc ' + s.qtc + '.'; }, ask: 'What now?',
      why: '<b>Pads on, help called, magnesium 2 g over 5–15 minutes per order.</b> If it comes back and stays, or he loses his pulse: shock.', wrong: { shock: 'It stopped and he is awake. Pads on, ready.', lab: 'You have them. Act.', thi: 'It doesn’t stop torsades.', mg: 'Right drug, too slow now.', kcl: 'Yes, right after. What calms the heart in minutes?', phos: 'It runs.', slow: 'Already slow.', qt: 'Right after this.', amio: 'It makes the QT longer.' } },
    { id: 'qt', label: 'Why?', accept: ['qt'], ok: ['assess', 'kcl'], okWhy: { kcl: 'It runs: goal 4.0 or more. What else feeds the long QT?' }, cue: function () { return 'Quiet rhythm. His list: ondansetron as needed, haloperidol at night. Both given yesterday.'; }, ask: 'What do you say to the team?',
      why: '<b>"Both make the QT longer. Can we stop them? K⁺ goal 4, Mg²⁺ goal 2."</b>', wrong: { lab: 'Every few hours now. But look at his list.', thi: 'He has it.', mg: 'It is in.', mg2: 'It worked. What could bring it back?', slow: 'It is slow.', phos: 'It runs.', shock: 'His rhythm is normal.' } }
  ];
  var WRONG_A = { fast: 'A full feed in an empty body pulls the last phosphate and potassium into the cells.', shock: 'He has a pulse and a normal rhythm.', amio: 'It makes the QT longer. That is his danger.' };
  var STEPS_B = [
    { id: 'safe', label: 'Seizure', accept: ['safe'], ok: ['assess'], cue: function (s) { return 'Mrs. L, 78, 52 kg. Two falls, vomiting. Now her whole body jerks. SpO₂ ' + s.spo2 + '%.'; }, ask: 'First?',
      why: '<b>Side, oxygen, suction near, call. Glucose 104. Sodium 114.</b>', wrong: { hts: 'You don’t know the sodium yet.', loraz: 'Get it ready. First her airway and a glucose.', lab: 'Yes, right after her airway.', kcl: 'Airway first.', stop: 'Nothing runs yet.' } },
    { id: 'hts', label: 'Save the brain', accept: ['hts'], until: function (s) { return s.bol >= 2; }, ok: ['assess', 'loraz'], okWhy: { loraz: 'Given per order. The cause is still there.' }, cue: function (s) { return s.bol ? 'Na⁺ ' + s.na + '. Fewer jerks, but still seizing. 10 minutes are over.' : 'Na⁺ 114. Still seizing. Her brain is full of water.'; }, ask: 'What pulls the water out?',
      why: function (s) { return s.bol >= 2 ? '<b>Second 100 mL: Na⁺ 118. The seizure stops.</b>' : '<b>3% saline 100 mL over 10 minutes, per order.</b> Na⁺ 116.'; }, wrong: { safe: 'Done. Now the cause.', lab: 'You have it: ' + 'low. Act.', kcl: 'Later. She is seizing.', stop: 'She still seizes.', d5: 'That is water.' } },
    { id: 'stop', label: 'Enough?', accept: ['stop'], ok: ['assess'], cue: function (s) { return 'Na⁺ ' + s.na + '. She opens her eyes. A colleague hangs a third 100 mL: "The goal is 135, right?"'; }, ask: 'What do you answer?',
      why: '<b>"No. She is awake: we stop. Her limit is 122 by tomorrow."</b> Low potassium puts her at high risk: 8 in 24 hours.', wrong: { hts: 'The seizure has stopped. More is a risk now.', safe: 'Done.', lab: 'You just did.', kcl: 'Next. First: the bag in his hand.', loraz: 'The seizure is over.', d5: 'She is not too fast yet.' } },
    { id: 'kcl', label: 'The cause', accept: ['kcl'], ok: ['assess'], cue: function (s) { return 'K⁺ ' + s.k.toFixed(1) + '. Home pill: hydrochlorothiazide, new 3 weeks ago.'; }, ask: 'What fits?',
      why: '<b>Pill stopped, KCl 10 mEq/h by pump, magnesium checked.</b> Potassium lifts the sodium too: count it. Na⁺ 119.', wrong: { hts: 'She is awake. No more.', safe: 'Done.', stop: 'It is off.', lab: 'Soon. What caused all this?', loraz: 'The seizure is over.', d5: 'She is not too fast.' } },
    { id: 'flood', label: 'Pale urine', accept: ['lab'], ok: ['assess'], cue: function () { return 'Hour 9. She chats with her daughter. Urine: 280 mL in the last hour, clear as water.'; }, ask: 'Good sign. Or?',
      why: '<b>Sodium now: 123. That is 9 up, over her limit.</b> The pill is wearing off, the kidneys let the water go.', wrong: { hts: 'She is awake. No more.', safe: 'She is fine.', stop: 'It is off. Yet something is raising the sodium.', kcl: 'Potassium is on its way. Look at the urine.', d5: 'Maybe. What is the number?', loraz: 'She is calm.' } },
    { id: 'd5', label: 'Too fast', accept: ['d5'], ok: ['assess'], cue: function (s) { return 'Na⁺ ' + s.na + ' after 9 hours. Limit 122. Urine still 280 mL/h.'; }, ask: 'What do you ask for?',
      why: '<b>D5W and desmopressin, sodium every hour, per order.</b> At 24 hours: Na⁺ 120, up 6. Then slowly: 128 on day 4.', wrong: { hts: 'That pushes it higher.', safe: 'She is fine.', stop: 'It is off.', lab: 'You just did. Now act.', kcl: 'Potassium also lifts sodium. Not now.', loraz: 'She is calm.' } },
    { id: 'teach', label: 'Going home', accept: ['teach'], ok: ['assess'], cue: function (s) { return 'Day 4. Na⁺ ' + s.na + ', walking. Her daughter packs the old pill box.'; }, ask: 'What must not happen?',
      why: '<b>No thiazide again. On her list, told to both, sodium check in a few days, per provider.</b>', wrong: { hts: 'She is well.', lab: 'Done this morning.', kcl: 'Potassium is fine.', d5: 'She is well.', safe: 'She is well.', stop: 'It is off.', loraz: 'She is calm.' } }
  ];
  var WRONG_B = { ns: 'Too slow for a seizure, and hard to steer: once she is filled, her kidneys can dump water and sodium jumps. In SIADH it can even lower sodium.' };
  D.sim = {
    ranges: RANGES, monitor: { extras: [X_N, X_K], title: 'Salt simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Salt simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Mr. B', sub: 'empty stores', bag: 'IV', start: 'Mr. B, 49. Weak, shaky, thin. Awake.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (s) { return '<b>Day 5: ' + lab(s) + '.</b> <b>Take-home:</b> starved = labs first, thiamine before sugar, magnesium before or with potassium, food slowly. Days 2 to 5 are the dangerous ones. Read the drug list when the QT is long.'; } },
      { id: 'b', label: 'Mrs. L', sub: 'seizure, sodium 114', bag: 'IV', start: 'Mrs. L, 78. Seizing.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (s) { return '<b>Na⁺ 114 → 120 in 24 hours → ' + s.na + ' on day 4.</b> <b>Take-home:</b> a few points stop the seizure. Then slow down. <b>Pale urine = sodium now.</b> Too fast: D5W and desmopressin. The cause was one small pill.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Look at the patient + monitor', short: 'look', icon: 'eye', kind: 'test' },
      { id: 'fast', label: 'Tube feeding at full rate', short: 'full feed', icon: 'flfood', kind: 'blood', only: ['a'] },
      { id: 'mg', label: 'Magnesium, slowly, per order', short: 'magnesium', icon: 'star', kind: 'blood', only: ['a'] },
      { id: 'safe', label: 'Side, oxygen, call, glucose', short: 'airway', icon: 'lungs', kind: 'test', only: ['b'] },
      { id: 'lab', label: 'Labs now (EKG too)', short: 'labs', icon: 'flask', kind: 'test' },
      { id: 'kcl', label: 'KCl 10 mEq/h by pump', short: 'KCl', icon: 'bolt', kind: 'blood' },
      { id: 'mg2', label: 'Pads, magnesium 2 g in minutes', short: 'magnesium 2 g', icon: 'pulse', kind: 'blood', only: ['a'] },
      { id: 'ns', label: '0.9% saline, 1 liter, fast', short: 'saline', icon: 'droplets', kind: 'blood', only: ['b'] },
      { id: 'thi', label: 'Thiamine IV, per order', short: 'thiamine', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'hts', label: '3% saline 100 mL, 10 min', short: '3% saline', icon: 'brain', kind: 'blood', only: ['b'] },
      { id: 'shock', label: 'Shock him', short: 'shock', icon: 'bolt', kind: 'test', only: ['a'] },
      { id: 'stop', label: 'Stop 3%, name the 24 h limit', short: 'stop', icon: 'block', kind: 'test', only: ['b'] },
      { id: 'phos', label: 'Feed down, phosphate over hours', short: 'phosphate', icon: 'flask', kind: 'blood', only: ['a'] },
      { id: 'loraz', label: 'Lorazepam, per order', short: 'lorazepam', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'slow', label: 'Tube feeding low, up in steps', short: 'slow feed', icon: 'flfood', kind: 'blood', only: ['a'] },
      { id: 'd5', label: 'D5W + desmopressin', short: 'D5W', icon: 'fldrip', kind: 'blood', only: ['b'] },
      { id: 'amio', label: 'Amiodarone, per order', short: 'amiodarone', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'qt', label: 'Stop the QT drugs, set goals', short: 'QT drugs off', icon: 'x', kind: 'test', only: ['a'] },
      { id: 'teach', label: 'Teach: never this pill again', short: 'teach', icon: 'user', kind: 'test', only: ['b'] }
    ],
    init: function (sc) {
      var s = sc.id === 'a' ? { scn: 'a', hr: 104, sbp: 118, dbp: 70, spo2: 95, rr: 18, na: 134, k: 3.0, mg: 1.1, phos: 2.4, qtc: 510, mental: 1 } : { scn: 'b', hr: 122, sbp: 168, dbp: 90, spo2: 84, rr: 10, na: 114, k: 2.9, mental: 3 };
      set(s, { t: 0, thi: false, mgd: false, kd: false, fed: 0, phd: false, tdp: false, calm: false, seiz: sc.id === 'b', bol: 0, safe: false, stopped: false, kcl: false, flood: false, seen: false, back: false, end: false, harm: false }); return s;
    },
    act: function (s, id) {
      var m = '', v = 'normal';
      function no(x) { v = 'info'; m = x; s.t += 2; }
      if (id === 'assess') { s.t += 2; v = 'info'; m = 'HR ' + s.hr + ', BP ' + s.sbp + '/' + s.dbp + ' (MAP ' + mp(s) + '), breaths ' + s.rr + ', SpO₂ ' + s.spo2 + '%. ' + (s.seiz ? 'Seizing.' : ['Awake, clear.', 'Awake, shaky.', 'Sleepy, answers to voice.', 'Does not answer.'][s.mental]) + (s.flood && !s.back ? ' Urine 280 mL/h, clear as water.' : ''); }
      else if (id === 'lab') { s.t += 15; m = lab(s) + '.'; if (s.flood && !s.back) { s.seen = true; m = 'Na⁺ ' + s.na + ': up ' + (s.na - 114) + ' in 9 hours. Limit 122.'; v = 'severe'; } }
      else if (id === 'thi') { if (s.thi) no('He has it today.'); else { s.t += 30; s.thi = true; m = 'Thiamine is in.'; if (s.fed) m += ' Late: food was first.'; } }
      else if (id === 'mg') { if (s.tdp && !s.calm) no('Too slow for torsades.'); else if (s.mg >= 1.8) no('Mg²⁺ ' + s.mg.toFixed(1) + '. Fine for now.'); else { s.t += 240; s.mgd = true; s.mg = 1.9; s.qtc = Math.min(s.qtc, 480); m = 'Over hours: Mg²⁺ 1.9.'; } }
      else if (id === 'kcl') {
        if (s.scn === 'a') { if (s.k >= 3.6 && !s.calm) no('K⁺ ' + s.k.toFixed(1) + '. Recheck later.'); else if (s.k >= 4) no('K⁺ ' + s.k.toFixed(1) + '. At goal.'); else if (s.mg < 1.6 && !s.calm) { s.t += 240; s.k = Math.min(3.2, s.k + 0.1); v = 'moderate'; m = 'K⁺ only ' + s.k.toFixed(1) + '. Without magnesium it runs out again.'; } else { s.t += 360; s.kd = true; s.k = s.calm ? Math.min(4.2, s.k + 0.6) : 3.6; m = '10 mEq/h over hours: K⁺ ' + s.k.toFixed(1) + '.'; } }
        else if (s.seiz) no('First the seizure.'); else if (s.back) no('K⁺ ' + s.k.toFixed(1) + '. At goal.'); else if (s.kcl) no('It ran. Potassium lifts sodium too.'); else { s.kcl = true; s.flood = true; s.t = Math.max(s.t, 540); set(s, { k: 3.1, na: s.na + 1 }); m = 'Thiazide off. After 20 mEq: Na⁺ ' + s.na + '. Hours later her urine turns pale: 280 mL/h.'; s.old = s.na; s.na = Math.max(123, s.na + 4); }
      }
      else if (id === 'fast') { s.t += 1440; s.harm = true; s.fed = 2; if (s.calm) { set(s, { phos: 1.6 }); m = 'Phosphate falls again: 1.6.'; } else { set(s, { k: 2.8, mg: Math.min(s.mg, 1.4), phos: 1.0, rr: 28, spo2: 90, qtc: 530 }); m = 'Next day: ' + lab(s) + '. Weak, shallow breaths.'; } v = 'critical'; }
      else if (id === 'slow') { if (s.fed) { if (s.fed === 2 && s.phos < 2) no('Slower now. But phosphate is ' + s.phos.toFixed(1) + '.'); else no('It runs low.'); } else { if (!s.thi) { s.harm = true; } s.t += 1440; s.fed = 1; if (s.k < 3.5 || s.mg < 1.6) s.harm = true; set(s, { k: 3.1, mg: 1.5, phos: 1.2, rr: 28, spo2: 91, hr: 112, qtc: 500, mental: 1 }); m = 'Started low. Overnight the pump was turned up to the full rate. ' + (s.thi ? '' : 'And sugar came before thiamine. ') + 'Morning: phosphate 1.2.'; v = 'severe'; } }
      else if (id === 'phos') { if (s.phos >= 2.5) no('Phosphate ' + s.phos.toFixed(1) + '. No need now.'); else if (s.phos >= 2.2) no('Phosphate ' + s.phos.toFixed(1) + ': a little low. More by tube, per order. Recheck.'); else if (s.tdp && !s.calm) no('It runs, over hours. First stop the torsades.'); else if (s.phd) { s.t += 360; s.fed = 1; s.phos = 2.3; v = 'moderate'; m = 'Feed down, more phosphate over hours: 2.3. Recheck.'; } else { s.t += 60; s.phd = true; s.fed = 1; s.phos = 1.4; set(s, { k: 2.9, qtc: 540, hr: 96, sbp: 104, dbp: 62, spo2: 93, rr: 24 }); s.tdp = true; s.mg = 1.5; m = 'Feed down, phosphate runs. <b>One hour later: a short burst of torsades, 8 seconds.</b>'; v = 'severe'; } }
      else if (id === 'mg2') { if (!s.tdp) { s.t += 15; s.mg = Math.max(s.mg, 1.6); v = 'moderate'; m = 'Warm face, BP dips. About half of it leaves in the urine.'; s.harm = true; } else if (s.calm) no('It worked. Mg²⁺ ' + s.mg.toFixed(1) + '.'); else { s.t += 15; s.calm = true; set(s, { mg: 2.2, qtc: 490, hr: 90, sbp: 112, dbp: 66 }); m = 'Pads on. Magnesium 2 g in. No more bursts. KCl runs.'; } }
      else if (id === 'shock') { s.harm = true; s.t += 1; v = 'critical'; m = 'He is awake with a pulse. A shock hurts, and can start a bad rhythm.'; }
      else if (id === 'amio') { s.t += 10; s.harm = true; s.qtc = Math.min(600, s.qtc + 30); v = 'critical'; m = 'QTc ' + s.qtc + ': even longer.'; }
      else if (id === 'qt') { if (s.end) no('Both are off.'); else { s.t += s.calm ? 4320 : 10; if (s.calm) { s.end = true; set(s, { k: 4.2, mg: 2.1, phos: 2.9, qtc: 450, hr: 82, sbp: 122, dbp: 72, rr: 16, spo2: 97, mental: 0 }); m = 'Ondansetron and haloperidol off. Three days later: ' + lab(s) + '. Strong cough.'; } else { s.qtc = Math.max(470, s.qtc - 10); m = 'Noted: no QT drugs for him.'; } } }
      else if (id === 'safe') { if (!s.seiz) no('She is awake.'); else { s.t += 3; s.safe = true; s.spo2 = 95; m = 'SpO₂ 95%. Glucose 104. Na⁺ 114.'; } }
      else if (id === 'hts') {
        if (s.end) no('She is well.'); else if (s.seiz && s.bol < 2) { s.t += 10; s.bol += 1; s.na += 2; if (!s.safe) s.harm = true; if (s.bol >= 2) { s.seiz = false; set(s, { mental: 2, hr: 96, sbp: 144, dbp: 78, rr: 16, spo2: 97 }); m = 'Na⁺ ' + s.na + '. The seizure stops.'; } else { set(s, { hr: 114, sbp: 160, dbp: 86 }); m = 'Na⁺ ' + s.na + '. Fewer jerks.'; } }
        else { s.t += 10; s.bol += 1; s.harm = true; s.na += 2; if (s.flood) s.seen = true; v = 'critical'; m = 'Na⁺ ' + s.na + '. She was awake: no reason for more.'; } }
      else if (id === 'ns') { s.t += 60; s.harm = true; v = 'severe'; m = 'Na⁺ hardly moves. ' + (s.seiz ? 'She still seizes.' : 'It could jump later, when her kidneys let the water go.'); }
      else if (id === 'loraz') { s.t += 5; if (s.seiz) { m = 'A short pause, then jerks again. Sodium is still low.'; v = 'moderate'; } else { s.harm = true; s.rr = 9; m = 'Breaths 9, sleepy. Now you can’t check her mind.'; v = 'severe'; s.mental = 2; } }
      else if (id === 'stop') { if (s.seiz) no('She still seizes.'); else if (s.stopped) no('It is off. Limit 122.'); else { s.t += 5; s.stopped = true; s.mental = 1; m = '3% is off. On the board: "Limit 122 until tomorrow. Urine every hour."'; } }
      else if (id === 'd5') { if (s.seiz || s.na < 121) { s.harm = true; s.t += 30; s.na -= 2; v = 'critical'; m = 'Na⁺ ' + s.na + ': water into a swollen brain.'; } else if (s.back) no('Sodium is on track.'); else { s.back = true; s.t = 5760; set(s, { na: 128, k: 4.0, hr: 80, sbp: 134, dbp: 74, mental: 0, rr: 15, spo2: 97 }); m = 'Urine slows. <b>Na⁺ 120 at 24 hours: up 6.</b> Then slowly: 128 on day 4.'; } }
      else if (id === 'teach') { if (s.seiz) no('Not now.'); else if (!s.back) no('Good for later. Is her sodium safe?'); else { s.t += 20; s.end = true; m = 'Pill out of the box. "Intolerance: thiazide, low sodium" is on her list.'; } }
      return { text: m, sev: v };
    },
    derive: function (s) {
      var al = [], a = s.scn === 'a';
      if (s.seiz) al.push({ sev: 'critical', text: 'Seizing.' }); if (s.spo2 < 90) al.push({ sev: 'critical', text: 'SpO₂ ' + s.spo2 + '%.' });
      if (s.tdp && !s.calm) al.push({ sev: 'critical', text: 'Torsades burst, QTc ' + s.qtc + '.' }); else if (a && s.qtc >= 500) al.push({ sev: 'severe', text: 'QTc ' + s.qtc + '.' });
      if (a && s.phos < 2) al.push({ sev: 'critical', text: 'Phosphate ' + s.phos.toFixed(1) + '.' }); if (s.k < 3.1) al.push({ sev: 'severe', text: 'K⁺ ' + s.k.toFixed(1) + '.' });
      if (!a && s.flood && !s.back) al.push({ sev: 'critical', text: s.seen ? 'Na⁺ over her limit.' : 'Urine 280 mL/h, pale.' });
      var hid = !a && s.flood && !s.seen && !s.back ? s.old : s.na;
      return {
        vitals: { hr: s.hr, sbp: s.sbp, dbp: s.dbp, spo2: s.spo2, rr: s.rr, pleth: 0.8, rhythm: s.tdp && !s.calm ? 'tdprun' : s.hr > 100 ? 'stach' : 'nsr', na: hid, k: s.k },
        patient: { pallor: s.tdp && !s.calm ? 0.5 : 0.2, sweat: s.seiz ? 0.5 : 0.1, mental: s.mental, rr: s.rr, neck: -0.1, urine: s.flood && !s.back ? 0.95 : 0.4, conc: s.flood && !s.back ? 0 : 0.5, mottle: 0, crackles: 0, airway: s.seiz && s.safe ? 'nrb' : undefined },
        alerts: al,
        labs: (a ? [] : [{ label: 'Na⁺', value: hid + (s.flood && !s.seen && !s.back ? ' (old)' : ''), sev: s.na < 120 ? 'critical' : 'severe' }]).concat([{ label: 'K⁺', value: s.k.toFixed(1), sev: s.k < 3.1 ? 'critical' : s.k < 3.5 ? 'severe' : 'normal' }]).concat(a ? [{ label: 'Mg²⁺', value: s.mg.toFixed(1), sev: s.mg < 1.3 ? 'critical' : s.mg < 1.7 ? 'severe' : 'normal' }, { label: 'Phosphate', value: s.phos.toFixed(1), sev: s.phos < 1.5 ? 'critical' : s.phos < 2.5 ? 'moderate' : 'normal' }, { label: 'QTc', value: s.qtc + ' ms', sev: s.qtc >= 500 ? 'critical' : s.qtc > 460 ? 'moderate' : 'normal' }] : []),
        totals: [{ label: 'elapsed', value: s.t < 90 ? s.t + ' min' : s.t < 1440 ? Math.round(s.t / 60) + ' h' : 'day ' + (Math.floor(s.t / 1440) + (s.scn === 'b' ? 0 : 1)) }]
      };
    },
    checks: [
      { label: 'MAP 65 or more', hint: 'Blood reaches the organs', test: function (v, s) { return mp(s) >= 65; } },
      { label: 'Breathing', hint: 'SpO₂ 92% or more', test: function (v, s) { return s.spo2 >= 92; } },
      { label: 'Heart or brain quiet', hint: 'No torsades, no seizure', test: function (v, s) { return !s.seiz && !(s.tdp && !s.calm); } },
      { label: 'Safe choices', hint: 'No harm so far', test: function (v, s) { return s.harm ? false : null; } }
    ]
  };

  /* ---------- quiz (15) ---------- */
  D.quiz = [
    { tag: 'Wrong room', plan: [TP.fe, TP.lytes], q: 'After heavy vomiting a patient has BP 82/50. The bag on the pole is D5W, and someone says "open it wide". What should the nurse say?',
      options: ['"Good, any liter of fluid will lift the BP"', '"That leaves the vessel. Isotonic fluid?"', '"Half-normal saline would be the safer bag"', '"Let\'s wait for the sodium result first"'], answer: 1, why: 'The sugar is used up and plain water is left. Of 1 liter, only about 80 mL stays in the vessel. Isotonic fluid stays outside the cells.' },
    { tag: 'Add it up', plan: [TP.meds, TP.lytes], q: 'One forearm IV. KCl 10 mEq in 100 mL runs over 1 hour. The main fluid has 20 mEq of KCl per liter and runs at 150 mL/h. How much potassium per hour?',
      options: ['30 mEq: far over the limit', '10 mEq: right at the usual limit', '7 mEq: well under the limit', '13 mEq: over the usual limit'], answer: 3, why: '10 from the rider + 20 × 0.15 = 3 from the main fluid. Every bag counts. The usual limit in a small vein is 10 mEq an hour.' },
    { tag: 'It won’t go up', plan: [TP.fe], q: 'On furosemide, K⁺ stays at 3.0 after 80 mEq over a day. No diarrhea. Which level should the nurse ask for?',
      options: ['Magnesium', 'Phosphate', 'Chloride', 'Calcium'], answer: 0, why: 'Without magnesium the kidney keeps losing potassium. Furosemide wastes both. Replace magnesium, and potassium stays.' },
    { tag: 'False low', plan: [TP.fe], q: 'HHS: glucose 800 mg/dL, Na⁺ 128. What does the sodium tell you?',
      options: ['She drank too much plain water', 'She needs 3% saline tonight', 'Corrected for sugar it is near 139', 'The lab must have made a mistake'], answer: 2, why: '1.6 for each 100 over 100: 7 × 1.6 = 11.2, so 139.2. The sodium should rise while the glucose comes down.' },
    { tag: 'Hour 8', plan: [TP.emerg, TP.resp], q: 'A malnourished man came in with Na⁺ 110. Hour 8: Na⁺ 117, urine 300 mL/h and clear. What is the best next step?',
      options: ['Chart it: he is clearly getting better', 'Call now: he will pass his limit soon', 'Give more 3% saline to finish the job', 'Limit his drinking to 1 liter'], answer: 1, why: 'Up 7 already, and his limit is 8 in 24 hours. Pale urine means pure water is leaving, so sodium keeps climbing. D5W and desmopressin may be needed.' },
    { tag: 'Total or free?', plan: [TP.fe], q: 'Total calcium 7.2 mg/dL, albumin 1.8 g/dL. No tingling, QT normal. What comes first?',
      options: ['Calcium chloride through the hand vein', 'A dose of vitamin D', 'A second total calcium level tomorrow', 'An ionized calcium level'], answer: 3, why: 'Half of the calcium rides on albumin. When albumin is low the total looks low, but the free part, which does the work, can be normal.' },
    { tag: 'One line', plan: [TP.meds], q: 'Phosphate runs over 4 hours in the only IV. Now calcium gluconate is ordered. What is the safest action?',
      options: ['Get a second line for the calcium', 'Run both together: the bag dilutes them', 'Put the calcium into the phosphate bag', 'Push the calcium fast at the closest port'], answer: 0, why: 'Calcium and phosphate make solid crystals that can block lung vessels. No second line? Stop, flush well, then give the calcium, per policy.' },
    { tag: 'Day 3', plan: [TP.fe, TP.emerg], q: 'She hardly ate for 3 weeks. Day 3 of tube feeding: weak cough, new swelling, phosphate 1.1 mg/dL (was 3.0). What should the nurse suggest?',
      options: ['A faster feed, she needs strength', 'A diuretic for the swelling only', 'A slower feed and phosphate', 'A change to dextrose 10% by vein'], answer: 2, why: 'Refeeding syndrome: insulin moved phosphate into the cells and the breathing muscles ran out of energy. More sugar makes it worse.' },
    { tag: 'CVP 4', plan: [TP.resp, TP.lytes], q: 'BP 88/52, CVP 4. A colleague says "CVP is low, give 2 liters". What is the best way to find out whether fluid will help?',
      options: ['Wait until the CVP is 2', 'A leg raise while you watch cardiac output', 'Give 2 liters and look tomorrow', 'Compare today\'s CVP with the textbook normal'], answer: 1, why: 'One CVP number does not show who responds. A leg raise moves his own blood to the heart: cardiac output up about 10% or more means that fluid can help.' },
    { tag: 'The scale', plan: [TP.lytes], q: 'In and out look even for three days, but he weighs 4 kg more and needs more oxygen. What is most likely?',
      options: ['Muscle has grown back', 'The scale can be ignored', 'He is dry and needs a small bolus', 'Fluids were missed on the chart'], answer: 3, why: '4 kg in 3 days is about 4 liters of water. Flushes, piggybacks and drips are often not counted. With new oxygen need, ask about a diuretic.' },
    { tag: 'Drip check', plan: [TP.emerg, TP.meds], q: 'On a magnesium drip a patient is flushed and sleepy. The knee reflex is gone, breaths 10. What comes first?',
      options: ['Stop the drip and call', 'Slow it by half and recheck in an hour', 'Give potassium', 'Send a level and wait for it'], answer: 0, why: 'A lost reflex comes before breathing stops. Stop first, support breathing, and have calcium gluconate ready per order.' },
    { tag: 'Suction', plan: [TP.fe], q: 'Stomach suction, 1.5 liters a day, for 4 days. Which lab picture fits?',
      options: ['K⁺ 5.8, HCO₃⁻ 14, Cl⁻ 112', 'K⁺ 4.4, HCO₃⁻ 24, Cl⁻ 101', 'K⁺ 2.9, HCO₃⁻ 37, Cl⁻ 86', 'K⁺ 3.0, HCO₃⁻ 14, Cl⁻ 114'], answer: 2, why: 'Stomach juice carries acid, chloride and some potassium. Left behind: too much bicarbonate. The last choice is the picture of diarrhea.' },
    { tag: 'After the blood', plan: [TP.emerg, TP.fe], q: 'After 8 units of red cells and plasma: tingling lips, BP falls again, QT long. Bleeding is controlled. Which level explains it best?',
      options: ['Low ionized calcium', 'High sodium from plasma', 'Low phosphate', 'High magnesium'], answer: 0, why: 'Citrate keeps donor blood liquid by binding calcium. A cold liver in shock clears it slowly. The heart squeezes weaker and the QT stretches.' },
    { tag: 'Swollen but dry', plan: [TP.fe, TP.lytes], q: 'Severe pancreatitis, day 1. Up 5 kg, swollen belly and hands. BP 90/54, urine 15 mL/h, cold feet. What does this mean?',
      options: ['He is overloaded: ask for furosemide', 'His vessels are empty: small boluses', 'The scale is wrong: ignore the weight', 'His kidneys fail: call for dialysis now'], answer: 1, why: 'Third spacing: water sits in the tissue, the vessel is empty. Fluid in small steps, and watch lungs and belly pressure.' },
    { type: 'sata', tag: 'Who needs the strict limit?', plan: [TP.fe, TP.resp], q: 'Low sodium is being corrected. Who is at HIGH risk of brain damage if it rises too fast? Select all that apply.',
      options: ['Drinks alcohol every day', 'K⁺ 2.6', 'Treated high blood pressure, eats well', 'Very thin after months of poor food', 'Mild asthma'], answer: [0, 1, 3], why: 'Alcohol, low potassium, malnutrition, advanced liver disease and Na⁺ of 105 or less: 8 mEq/L is the limit in 24 hours.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Ponzo V, et al. The refeeding syndrome: a neglected but potentially serious condition for inpatients. A narrative review. Intern Emerg Med. 2021;16(1):49-60. doi:10.1007/s11739-020-02525-7. PMC7843537',
      'ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020;35(2):178-195. PMID 32115791',
      'Martin-Grace J, Tomkins M, O’Reilly MW, Thompson CJ, Sherlock M. Approach to the patient: hyponatremia and the syndrome of inappropriate antidiuresis (SIAD). J Clin Endocrinol Metab. 2022;107(8):2362. doi:10.1210/clinem/dgac245',
      'Sterns RH, Rondon-Berrios H, Adrogué HJ, et al. Treatment guidelines for hyponatremia: stay the course. Clin J Am Soc Nephrol. 2024;19(1):129. doi:10.2215/CJN.0000000000000244',
      'Mann SJ. The silent epidemic of thiazide-induced hyponatremia. J Clin Hypertens. 2008;10(6):477-484. doi:10.1111/j.1751-7176.2008.08126.x',
      'Merck Manual, Professional Version. Hyponatremia; hypomagnesemia; hypermagnesemia; hypophosphatemia; composition of body fluids (table).',
      'Treatment of hypophosphatemia in the intensive care unit: a review. Crit Care. 2010. PMC2945130',
      'Potassium phosphates injection. Prescribing information (US).',
      'Chloremia disturbances in critical care: a narrative review of pathophysiology, clinical impact and management strategies. Life. 2026;16(1):151. PMC12843067',
      'Fluid balance versus weighing: a comparison in ICU patients. A single center observational study. PLoS One. 2024. PMC11051658',
      'Monnet X, Marik P, Teboul JL. Passive leg raising for predicting fluid responsiveness: a systematic review and meta-analysis. Intensive Care Med. 2016;42(12):1935-1947.',
      'American Heart Association. 2025 Guidelines for CPR and Emergency Cardiovascular Care. Part 9: Adult advanced life support. Circulation. 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2021 refeeding review was read in the parts used here. The two sodium articles were read for our SIADH page; its limits are repeated here. All other sources were checked only as abstracts, summaries and search extracts in December 2026. Sums and patient numbers were checked by script. Usual teaching, not confirmed in a primary source: 1 kg = 1 liter, bedside signs, BUN to creatinine ratio, ice chips, how potassium lifts sodium. How much one dose of potassium lifts the level differs a lot between patients. Where sources differ: phosphate dose and speed (the hourly limits here are from the US potassium phosphates label, revised February 2025; some texts say over 6 hours), calcium gluconate for high potassium (UK: 3 g over 10 minutes; US sources: often 1 g, repeated; the US label, written for low calcium, allows no more than 200 mg a minute), thiamine dose (100 to 300 mg), potassium limits (some protocols allow more in an emergency), the sodium limit, and normal ranges between labs.',
    disclaimer: 'For education only. Patients are fictional; the rooms, the cell, the strips and the refeeding curve are teaching pictures. Always follow provider orders, your unit\'s protocols, pharmacy and product labels.'
  };
  window.SHOCK_DATA = D;
})();
