/*
 * Acute kidney injury and acute tubular necrosis: FULL-format lesson (test plan I.C.4a). Page data for ShockUI + CardioUI + LessonUI + GibUI
 * (duo) + AkiUI (component formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js, assets/lesson/lesson.js,
 * assets/gi/gib.js and assets/renal/aki.js).
 *
 * CLINICAL VALUES AND WHERE THEY COME FROM   [F] = full text read, [S] = abstract, guideline summary or search extract only, [T] = usual teaching,
 * not confirmed in a primary source. NOTHING on this page was read in full text: publisher sites were not reachable. The page says so.
 *   AKI stages: creatinine + 0.3 mg/dL in 48 h or x 1.5 in 7 days, or urine < 0.5 mL/kg/h for 6 h. Stage 1 x 1.5-1.9 or + 0.3; stage 2 x 2.0-2.9, urine
 *     < 0.5 for 12 h; stage 3 x 3.0, or >= 4.0 mg/dL, or dialysis started, or urine < 0.3 for 24 h or none for 12 h; the worse of the two counts
 *     .............................................................. KDIGO 2012 [S]. A KDIGO 2026 draft was in public review until May 11, 2026; no
 *     final version found on Dec 22, 2026 [S].
 *   FeNa < 1 % before, > 2 % ATN; FeUrea < 35 % / > 50 %; on diuretics FeNa misleads, FeUrea stays low in 89 % of 'before' patients
 *     .............................................................. Carvounis 2002 [S]; the 50 % cut-off from a 2012 CCJM review [S]
 *   Lab table: BUN:creatinine > 20 vs 10-15, urine Na < 20 vs > 40, osmolality > 500 vs < 350, specific gravity > 1.020 vs about 1.010, muddy brown
 *     casts ........................................................ MSD Manual table and teaching reviews [S]; cut-offs differ between books
 *   Phases of ATN: start, low urine, flood, recovery; most recover over about 1-3 weeks, longer if severe ............ Medscape summary [S]; phase lengths [T]
 *   Aminoglycosides: usually not oliguric; once daily hurts less than twice daily; levels ......................... trial and review extracts [S]; late start (often
 *     after about 5-7 days) [T]
 *   Vancomycin AUC 400-600 .......................................... Rybak 2020 [S]. Pip-tazo vs cefepime: no difference in kidney injury, more delirium / coma with cefepime
 *     .............................................................. ACORN 2023, 2,511 patients [S]
 *   NSAID closes the artery in; ACE inhibitor / ARB opens the artery out; + diuretic = triple hit ................... Medsafe 2013 [S]
 *   Contrast: IV isotonic saline before + after for eGFR < 30 or AKI, no acetylcysteine, no bicarbonate, metformin hold ... live Cardiac cath lesson (Davenport 2020)
 *   Amphotericin: salt loading, liposomal form less toxic, low K and Mg ............. review extracts [S]
 *   Rhabdo: early IV fluid; bicarbonate and mannitol not advised as routine ........ EAST 2022 [S]; urine goal 200-300 mL/h and CK < 5,000 as a stop point: review extracts
 *     [S], no agreed goal (Chavez 2016 [S])
 *   Potassium: calcium gluconate 10 % 10-30 mL (1-3 g) IV per protocol, 3 g over at least 10 min (UKKA July 2026: 30 mL over 10 min; US review PMC8485984: 1 g, repeat; US label: at most 200 mg/min), insulin 10 units + 25 g dextrose, albuterol, glucose checks 6 h, low glucose most likely at 1-3 h
 *     .............................................................. live EKG for nurses lesson (UKKA guideline 2023, updated July 2026; 30 mL dose seen in a search extract [S]). Low urine = under 400 mL a day [T]. Start and duration of each drug ... review extracts [S]
 *     Stop all K going in at once, together with the calcium: usual teaching [T] (the simulator stops the KCl drip in step 1, before the first choice)
 *     Sodium zirconium cyclosilicate 10 g three times a day up to 48 h, not for emergencies, 2 h apart from other drugs, edema ... US label (2020) [S]
 *   Bicarbonate: pH <= 7.20: no lower mortality; less dialysis (35 vs 50 %) ........ BICAR-ICU 2018 [S] (volume and pages confirmed by search), BICARICU-2 2025 (640 patients) [S]. DKA: only pH < 7.0 ... live DKA lesson
 *   Furosemide stress test: 1.0 or 1.5 mg/kg IV once; under 200 mL in 2 h = likely to get worse (AKIN stage 3; not the same as needing dialysis) ... Chawla 2013 [S]
 *     Studied only in patients judged well resuscitated; urine was replaced mL for mL for 6 h unless the team wanted fluid off ................ Chawla 2013 [S]
 *   Starting dialysis early: STARRT-AKI 2020 death 43.9 vs 43.7 %, still on dialysis 10.4 vs 6.0 % [S]; AKIKI 2016: 49 % of the waiting group never needed it [S];
 *     AKIKI 2 2021: waiting even longer may harm (HR 1.65) [S]
 *   CRRT 24 h a day, IHD 3-4 h, SLED 6-12 h; survival about the same ............... review extracts [S]. Dose 20-25 mL/kg/h ... [S]
 *   CRRT cooling (up to 44 % under 35 C) and low phosphate ......................... cohort and review extracts [S]; Gautam 2022 [S]
 *   Net removal > 1.75 mL/kg/h linked with more deaths ............................. JAMA Netw Open 2019 [S]; another single-center study found the opposite [S]
 *   Citrate: after the filter 0.25-0.35, patient about 1.1-1.3 mmol/L; total : ionized over 2.5 = piling up .... Schneider 2017 [S] and protocol extracts [S]
 *     Patient goal differs between protocols (1.0-1.2, about 1.15, 1.1-1.3): the page says so. The checker calls under 1.1 or over 1.3 'outside the usual goal'.
 *   Citrate vs heparin: filter life 47 vs 26 h, bleeding 5.1 vs 16.9 %, more infections with citrate (68.0 vs 55.4 %), same survival ... RICH 2020 [S]
 *   Dialysis disequilibrium: first runs, very high BUN; gentle, short first run ..... Mistry 2019 [S]
 *   After a blockage: >= 200 mL/h for 2 h running or >= 3 L in 24 h = post-obstruction flood; fast emptying as safe as slow ... Wu 2022 [S], review extracts [S];
 *     replace part of the urine (50-75 % in different sources) per order [S]
 *   Low BP on IHD: stop pulling fluid, legs up, saline ............................. review extracts [S]
 *   Blood leak and air alarms: steps are usual teaching [T]; the machine's own screen and the unit policy decide.
 *
 * PATIENTS (every number on the page, in the simulator and in the 3D journey comes from these lines)
 *   Mr. N, 64 (he / him), 80 kg. Pneumonia, septic shock. Took lisinopril and ibuprofen at home. Usual creatinine 1.0.
 *     day 0  HR 118 BP 82/44 (MAP 57) RR 26 SpO2 93 T 38.9  urine 20 mL/h (0.25 mL/kg/h)  creatinine 1.6  BUN 38 (24:1)  K 4.8  lactate 4.6
 *            urine Na 12, Na 138, urine creatinine 120, urine urea 600: FeNa 0.1 %, FeUrea 21 %
 *     day 2  HR 104 BP 104/56 (MAP 72) on norepinephrine RR 28 SpO2 92 T 37.8  urine 8 mL/h (0.1)  creatinine 4.2 (x 4.2 = stage 3)  BUN 62 (15:1)  K 6.8
 *            pH 7.18, PaCO2 36, HCO3 13, glucose 142, fluid balance + 7 L; urine Na 58, Na 136, urine creatinine 40, urine urea 300: FeNa 4.5 %, FeUrea 51 %
 *            running LR + KCl: stopped at once (step 1). Chart, step 4: KCl tablets, ketorolac, lisinopril, vancomycin without a level
 *     K 6.8 -> 6.1 after insulin; glucose 64 at 1 h -> 128; CRRT: HR 92 BP 110/60 (MAP 77) RR 22 SpO2 95 K 5.0 pH 7.30; phosphate 1.4; day 3 K 4.4
 *     CRRT dose 25 x 80 = 2,000 mL/h; fluids in 120 + net loss 100 = pull 220 mL/h (1.25 mL/kg/h)
 *   Ms. P, 58 (she / her), 60 kg. In rehab with a bladder catheter for 3 weeks. Usual creatinine 0.9.
 *     arrival HR 104 BP 168/92 (MAP 117) RR 22 SpO2 97 T 37.0 urine 5 mL in 3 h (2 mL/h)  creatinine 3.4 (x 3.8 = stage 3)  BUN 70 (21:1)  K 5.6  scan 900 mL
 *     new catheter: 1,100 mL out, HR 88 BP 136/76 (MAP 96);  12 h later 400 mL/h (380 the hour before), HR 110 BP 98/56 (MAP 70), K 3.3, Mg 1.5
 *     half replaced = 200 mL/h: HR 94 BP 114/66 (MAP 82), next hour 360 mL;  K 4.0;  day 3 urine 110 mL/h, creatinine 1.4, HR 82 BP 122/70 (MAP 87)
 *   Mrs. D, 77 (calculator only), furosemide: urine Na 90, Na 138, urine creatinine 90, creatinine 2.0, BUN 60, urine urea 500: FeNa 1.4 %, FeUrea 19 %, 30:1
 */
(function () {
  'use strict';
  var D = {}, REN = '../../index.html#endo-heme-gi-renal-integ', EKG = '../cardiovascular/ekg.html#lytes', FOLEY = '../skills/foley-care.html', CATH = '../cardiovascular/cardiac-catheterization.html';

  D.backnav = {
    back: { label: 'Renal', href: REN },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Renal', href: REN }, { label: '4a. AKI and ATN' }],
    end: 'Done with AKI and ATN?',
    next: { pre: 'Next', label: 'Chronic kidney disease', href: 'ckd.html' },
    endLinks: [{ label: 'Watch: The filter that stopped (3D)', href: 'journey-aki.html', icon: 'play' },
      { label: 'Related: Foley catheter and urine output', href: FOLEY, icon: 'drop' },
      { label: 'Related: EKG for nurses (potassium lab)', href: EKG, icon: 'pulse' }]
  };

  D.page = {
    title: 'Acute kidney injury and ATN',
    lead: 'Urine drops, creatinine climbs. Is it the flow in, the kidney, or the way out? Find it early, stop the poisons, and beat the potassium.',
    eyebrow: 'CCRN test plan · Renal 4a',
    format: { type: 'full', min: 55 },
    hero: ['#0b2545', '#1c5fa8', '#b07a00'],
    chips: ['Check the tube first', 'Before, in, after', 'Muddy brown casts = ATN', 'K⁺ + EKG change: calcium', 'CRRT: know your alarms'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: the filter that stopped', sub: 'A short narrated 3D journey with Mr. N.', components: ['journey'] },
      { id: 'where', nav: 'Key picture', title: 'Where is the problem?', sub: 'Before, in, or after the kidney. Tap a number.', components: ['kid'] },
      { id: 'lab', nav: 'Dry or dead cells?', title: 'Thirsty kidney or ATN?', sub: 'A thirsty kidney saves salt. A hurt one leaks it.', components: ['fena', 'duo@pre', 'spot'] },
      { id: 'bad', nav: 'How bad?', title: 'How bad, and what comes next?', sub: 'Stage it. Then slide through the four phases of ATN.', components: ['kdigo', 'atnphase'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Pick a moment. Tap the numbers.', components: ['bedside'] },
      { id: 'tox', nav: 'Kidney poisons', title: 'What is hurting the kidney?', sub: 'Tap a drug: where it hits, what you do.', components: ['tox'] },
      { id: 'k', nav: 'Potassium', title: 'Potassium emergency', sub: 'Protect, shift, remove. Tap a bar.', components: ['kfix', 'points'] },
      { id: 'dial', nav: 'Dialysis', title: 'Dialysis: when and which', sub: 'Five letters, three machines.', components: ['aeiou', 'modes'] },
      { id: 'crrt', nav: 'CRRT alarms', title: 'CRRT: the circuit and its alarms', sub: 'Tap a part: what the alarm means, what you do.', components: ['crrt', 'crmath'] },
      { id: 'meds', nav: 'Flags + drugs', title: 'Red flags and drug cards', sub: 'Tap to open.', components: ['redflags', 'meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Two patients', sub: 'Potassium 6.8. Then a blocked bladder.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  D.journey = {
    src: 'journey-aki.html?embed=1', href: 'journey-aki.html', title: '3D animation: the filter that stopped',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' }, maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    aki: 'Acute kidney injury (AKI), acute tubular necrosis (ATN)', lytes: 'Fluid and electrolyte imbalances', rhabdo: 'Rhabdomyolysis',
    tox: 'Identify nephrotoxic agents', rrt: 'Recognize indications for and manage patients requiring renal therapeutic intervention (e.g., hemodialysis, CRRT, peritoneal dialysis)',
    fluid: 'Manage patient fluid and electrolyte balance', alarm: 'Manage device alarms based on change in patient condition', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    resp: 'Evaluate patient’s response to interventions', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Renal and Genitourinary', icon: 'kidney', items: ['a. ' + TP.aki] },
      { label: 'Renal/GU nursing actions', icon: 'list', items: [TP.tox, TP.rrt] },
      { label: 'General nursing actions', icon: 'check', items: [TP.fluid, TP.alarm, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Renal and Genitourinary sits in the area with Endocrine, Hematology/Immunology, Gastrointestinal and Integumentary: together 21% of the exam.'
  };

  /* ---------- key picture ---------- */
  D.kid = {
    start: 'tube',
    items: [
      { id: 'low', x: 212, y: 36, zone: 'before', label: 'Shock, dry, weak heart', sev: 'severe', urine: 'little, dark, concentrated',
        clues: ['Bleeding, vomiting, sepsis, heart failure, liver failure', 'The kidney is still healthy. For now'], first: 'Fix the flow: MAP and volume. <b>Weak heart? Fluid can make it worse: ask.</b>' },
      { id: 'drug', x: 222, y: 92, zone: 'before', label: 'NSAID, ACE, ARB', sev: 'moderate', urine: 'falls over days',
        clues: ['They change the small arteries of the filter', 'Worst when the patient is also dry or in shock'], first: 'Ask to hold them. No ibuprofen, no ketorolac.' },
      { id: 'atn', x: 80, y: 214, zone: 'in', label: 'ATN: dead tubule cells', sev: 'critical', urine: 'muddy brown bits, weak urine',
        clues: ['Long shock, sepsis, or a poison', 'The top cause of kidney injury in the ICU'], first: 'Stop the poisons, keep MAP. <b>More fluid will not wake dead cells.</b>' },
      { id: 'inf', x: 282, y: 214, zone: 'in', label: 'Inflamed kidney', sev: 'severe', urine: 'cola or foamy, or normal looking',
        clues: ['<b>Filter:</b> blood, protein, high BP, swelling', '<b>Drug allergy</b> (new antibiotic, PPI): rash, fever'], first: 'Send the urine. Stop the new drug if told to.' },
      { id: 'ure', x: 222, y: 258, zone: 'after', label: 'Stone, tumor, clot', sev: 'severe', urine: 'may be bloody, may be normal',
        clues: ['One blocked side can hide: the other one works', 'Fever with a blocked kidney is an emergency'], first: 'Kidney ultrasound. Fever? Call now: it needs a drain.' },
      { id: 'out', x: 146, y: 338, zone: 'after', label: 'Big prostate, full bladder', sev: 'moderate', urine: 'dribbles or stops',
        clues: ['Prostate, opioids, epidural, nerve damage', 'Belly pain, restless, confused, high BP'], first: 'Bladder scan. Then a catheter, per order.' },
      { id: 'tube', x: 180, y: 392, zone: 'after', label: 'Kinked or clogged tube', sev: 'critical', urine: '<b>sudden zero</b>',
        clues: ['<b>Kidneys rarely stop in one hour. Tubes do.</b>', 'Kink, clamp, leg on it, loop, full bag, clot'], first: '<b>Trace the tube, scan the bladder.</b> Full = blocked: flush or change it, per order or policy.' }
    ],
    note: 'Always check the catheter first. How to flush or change it safely: <a href="' + FOLEY + '">Foley catheter and urine output</a>.'
  };

  /* ---------- thirsty kidney vs ATN ---------- */
  D.fena = {
    presets: [
      { id: 'n0', label: 'Mr. N, day 0', vals: { una: 12, pna: 138, ucr: 120, pcr: 1.6, bun: 38, uun: 600 }, say: 'Septic shock, day 0. All three agree: the kidney is thirsty and holds on to salt.' },
      { id: 'n2', label: 'Mr. N, day 2', vals: { una: 58, pna: 136, ucr: 40, pcr: 4.2, bun: 62, uun: 300 }, say: 'Two days later. The tubule cells are dead: salt pours through.' },
      { id: 'd', label: 'Mrs. D, furosemide', vals: { una: 90, pna: 138, ucr: 90, pcr: 2.0, bun: 60, uun: 500 }, diur: true, say: 'She is dry, on furosemide. The drug pushes salt out, so FeNa lies. Use FeUrea.' }
    ],
    note: 'Clues, not proof. In sepsis, liver disease, CKD, contrast or pigment injury they can mislead. A BUN can also rise from GI bleeding or steroids.'
  };
  D.pre = {
    title: 'Side by side', icon: 'flask',
    cols: [{ label: 'Thirsty kidney', sub: 'before (prerenal)', color: '#b3202c' }, { label: 'ATN', sub: 'in (tubule cells dead)', color: '#a05a00' }],
    rows: [
      { label: 'Urine sodium', icon: 'drop', cells: ['Low: <b>under 20</b>', 'High: <b>over 40</b>'], why: 'Healthy cells pull salt back to save water. Dead cells can\'t. mEq/L; a diuretic spoils this test.' },
      { label: 'How strong is the urine?', icon: 'flask', cells: ['Strong: osm <b>over 500</b>, SG over 1.020', 'Weak: osm <b>under 350</b>, SG about 1.010'], why: 'SG = specific gravity. 1.010 is the same as plasma: the kidney no longer changes the urine at all.' },
      { label: 'Under the microscope', icon: 'search', cells: ['Clean, a few clear casts', '<b>Muddy brown casts</b>'], why: 'Casts are plugs of dead cells shaped like the tube they blocked. Send fresh urine: old samples fall apart.' },
      { label: 'You give fluid', icon: 'glass', cells: ['Urine <b>comes back</b>, creatinine falls in 1–3 days', '<b>No change.</b> The lungs fill'], why: 'Recheck after each bolus: urine, lungs, SpO₂. No response? Ask before the next liter.' }
    ],
    note: 'Cut-offs differ a little between books. mOsm/kg for osm.'
  };
  D.spot = {
    title: 'Sort the patient', prompt: 'Where is the problem?', cols: 3,
    options: [{ id: 'b', label: 'Before' }, { id: 'i', label: 'In' }, { id: 'a', label: 'After' }],
    labels: { it: '', next: 'Next patient', perfect: 'perfect: right place, right first move.' },
    cases: [
      { clues: ['Vomiting 3 days, dry mouth, HR 118', 'BUN 48, creatinine 1.8, urine Na⁺ 9'], answer: 'b', why: '48 ÷ 1.8 = 27, and the kidney saves salt. It needs volume.' },
      { clues: ['Day 7 of gentamicin, still makes urine', 'Creatinine 0.9 → 2.6, muddy brown casts'], answer: 'i', why: 'Drug ATN. Urine can look normal: watch the creatinine.' },
      { clues: ['Was making 60 mL/h, now zero', 'Restless. Bladder scan: 720 mL'], answer: 'a', why: 'The urine is there. It can\'t get out: fix the tube.' },
      { clues: ['EF 15%, cold legs, crackles', 'Urine 12 mL/h, urine Na⁺ 14'], answer: 'b', why: 'Weak pump. <b>Before</b> does not always mean "give fluid".' },
      { clues: ['On the floor for 20 h, dark cola urine', 'Strip: blood positive. Microscope: no red cells'], answer: 'i', why: 'Myoglobin from broken muscle clogs and poisons the tubules.' }
    ]
  };

  /* ---------- how bad ---------- */
  D.kdigo = {
    presets: [
      { label: 'Mr. N, day 0', base: 1.0, now: 1.6, wt: 80, uo: 1, say: 'Creatinine 1.0 → 1.6. Urine 20 mL/h for 7 hours.' },
      { label: 'Mr. N, day 2', base: 1.0, now: 4.2, wt: 80, uo: 3, say: 'Creatinine 4.2, urine 8 mL/h. The worst stage.' },
      { label: 'Ms. P', base: 0.9, now: 3.4, wt: 60, uo: 0, say: 'Blocked tube: urine can\'t be judged yet. The creatinine is enough.' }
    ],
    note: 'KDIGO 2012: a rise of 0.3 in 48 hours or × 1.5 in 7 days; the worse of creatinine or urine counts. A 2026 draft update was not final in December 2026. <b>Creatinine is late.</b>'
  };
  D.atnphase = {
    phases: [
      { id: 'on', label: 'Onset', sub: 'hours–days', sev: 'moderate', x: 7, ur: 'falling', cr: 'starts to rise', k: 'normal', kills: '<b>the cause</b>: shock, sepsis, bleeding.', 'do': ['MAP ≥ 65, or your ordered goal', 'Stop the poisons. <b>This is the phase you can still turn around</b>'] },
      { id: 'low', label: 'Low urine', sub: 'often 1–3 wk', sev: 'critical', x: 34, ur: 'under 400 mL a day', cr: 'climbs daily', k: '<b>high</b>', kills: '<b>potassium</b>, wet lungs, acid, infection.', 'do': ['Monitor, K⁺ checks, daily weight, strict in and out', 'No K⁺ in fluids or food. Drug doses for a stopped kidney', 'Some patients never drop their urine: the labs still climb'] },
      { id: 'flood', label: 'Flood', sub: 'days', sev: 'severe', x: 66, ur: 'liters a day', cr: 'high, then falls', k: '<b>low</b>', kills: '<b>drying out</b>, low K⁺, low Mg²⁺.', 'do': ['Lots of urine, but still poor filtering', 'Replace fluid and K⁺ per order. BP lying and standing'] },
      { id: 'rec', label: 'Recovery', sub: 'weeks–months', sev: 'normal', x: 93, ur: 'normal', cr: 'back down, or not all the way', k: 'normal', kills: '<b>the next hit</b>: an NSAID, contrast, another shock.', 'do': ['No NSAIDs. Repeat creatinine after discharge', 'Some never fully recover: that is CKD'] }
    ],
    note: 'Drawn curves, no scale. Lengths vary a lot from patient to patient.'
  };

  /* ---------- bedside ---------- */
  var X_UO = { key: 'uo', label: 'Urine', unit: 'mL/h' }, X_CR = { key: 'crea', label: 'Creatinine', unit: 'mg/dL', dec: 1 }, X_K = { key: 'k', label: 'K⁺', unit: 'mEq/L', dec: 1 };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 70, hi: 105, critLo: 65 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critLo: 8, critHi: 32 },
    uo: { lo: 30, hi: 200, critLo: 15, critHi: 400 }, crea: { hi: 1.2, critHi: 4 }, k: { lo: 3.5, hi: 5, critLo: 3, critHi: 6.5 }
  };
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU · Bed 9', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Three questions every hour: <b>How much urine (goal 0.5 mL/kg/h)? How much fluid in? What is the potassium doing?</b>',
    pearls: [
      { icon: 'pulse', text: '<b>Tall T waves? Treat the patient, then the lab slip.</b> But a normal EKG does not make K⁺ 6.8 safe.' }
    ],
    extras: [X_UO, X_CR, X_K], ranges: RANGES,
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients. <b>Mr. N:</b> 64, 80 kg, septic shock. <b>Ms. P:</b> 58, 60 kg, catheter for 3 weeks.',
    stages: [
      { id: 'n0', label: 'Mr. N, day 0', short: 'Mr. N', sub: 'day 0', sev: 'severe', tag: 'Thirsty kidney',
        vitals: { hr: 118, sbp: 82, dbp: 44, spo2: 93, rr: 26, temp: 38.9, pleth: 0.4, rhythm: 'stach', uo: 20, crea: 1.6, k: 4.8 },
        patient: { pallor: 0.3, sweat: 0.4, mental: 1, rr: 26, neck: -0.7, urine: 0.25, conc: 0.9, mottle: 0.4, crackles: 0.3 },
        info: { story: 'Pneumonia, septic shock. Took lisinopril and ibuprofen at home.', labs: 'BUN 38 · lactate 4.6 · FeNa 0.1%', plan: 'MAP, fluids and antibiotics per order. Hold both pills' } },
      { id: 'n1', label: 'Mr. N, day 2', short: 'Mr. N', sub: 'day 2', sev: 'critical', tag: 'ATN',
        vitals: { hr: 104, sbp: 104, dbp: 56, spo2: 92, rr: 28, temp: 37.8, pleth: 0.6, rhythm: 'highk', uo: 8, crea: 4.2, k: 6.8 },
        patient: { pallor: 0.3, sweat: 0.2, mental: 2, rr: 28, neck: 0.8, urine: 0.05, conc: 0.7, mottle: 0, crackles: 1 },
        info: { story: 'BP is back, on norepinephrine. The urine is not. 7 L positive.', labs: 'BUN 62 · pH 7.18 · HCO₃⁻ 13 · muddy brown casts', plan: 'Calcium now. Call. Get ready for dialysis' } },
      { id: 'p0', label: 'Ms. P, arrival', short: 'Ms. P', sub: 'arrival', sev: 'critical', tag: 'Blocked',
        vitals: { hr: 104, sbp: 168, dbp: 92, spo2: 97, rr: 22, temp: 37.0, pleth: 0.9, rhythm: 'stach', uo: 2, crea: 3.4, k: 5.6 },
        patient: { pallor: 0, sweat: 0.5, mental: 1, rr: 22, neck: 0, urine: 0.03, conc: 0.6, mottle: 0, crackles: 0 },
        info: { story: '5 mL in 3 hours. Restless, holds her lower belly.', labs: 'BUN 70 · bladder scan 900 mL', plan: 'The tube, not the kidney. Unblock it' } }
    ],
    hotspots: [
      { id: 'mind', x: 130, y: 70, ax: 186, ay: 128, icon: 'brain', title: 'Mental status', short: 'Mind',
        look: ['Drowsy, jerky hands, hiccups: uremia', 'Old drugs pile up too: opioids, gabapentin, sedatives'], now: ['Slow, oriented', 'Sleepy, hands jerk', 'Restless, in pain'] },
      { id: 'lung', x: 270, y: 70, ax: 262, ay: 176, icon: 'lungs', title: 'Lungs', short: 'Lungs',
        look: ['Every liter in stays in when urine stops', 'Fast deep breathing can be acid, not anxiety'], now: ['Crackles on the right', 'Crackles both sides, SpO₂ 92 on oxygen', 'Clear'] },
      { id: 'skin', x: 470, y: 130, ax: 308, ay: 213, icon: 'hand', title: 'Skin and lines', short: 'Skin',
        look: ['Edema: check back and hips, not just feet', '<b>Save the arm veins:</b> a fistula may be needed one day'], now: ['Warm, flushed, dry mouth', 'Swollen hands and hips', 'Sweaty, no edema'] },
      { id: 'belly', x: 380, y: 90, ax: 268, ay: 222, icon: 'gi', title: 'Lower belly', short: 'Belly',
        look: ['Full, tender above the pubic bone: scan the bladder', 'Tight belly after big fluids: ask about bladder pressure'], now: ['Soft', 'Soft. Scan: 15 mL. <b>Empty</b>', 'Firm, very tender. Scan: 900 mL. <b>Full</b>'] },
      { id: 'urine', x: 540, y: 330, icon: 'kidney', title: 'Urine bag', short: 'Urine',
        look: ['Color, amount, and is the tube straight?', 'Cola color: ask about CK'], now: ['20 mL/h, dark yellow', '8 mL/h, muddy brown', '5 mL in 3 h, thick sediment in the tube'] }
    ]
  };

  /* ---------- kidney poisons ---------- */
  D.tox = {
    start: 'nsaid',
    items: [
      { id: 'nsaid', name: 'NSAIDs', icon: 'pill', hit: ['in'], see: '<b>Closes the artery in.</b> Less blood reaches the filter.', rows: [['Watch', 'Ibuprofen, naproxen, <b>ketorolac</b>. Also hidden in cold medicine'], ['You do', '<b>Hold in AKI and shock.</b> Ask for another pain plan']] },
      { id: 'ace', name: 'ACE, ARB', icon: 'gauge', hit: ['out'], see: '<b>Opens the artery out.</b> The pressure inside the filter falls. Raises K⁺ too.', rows: [['Triple hit', 'ACE or ARB + water pill + NSAID'], ['You do', 'Hold in shock or AKI, per order. <b>It protects long term:</b> ask at rounds when it restarts']] },
      { id: 'van', name: 'Vanco + pip-tazo', icon: 'virus', hit: ['cell'], see: '<b>High vancomycin levels hurt tubule cells.</b>', rows: [['Evidence', 'More creatinine rise together in older studies. A 2023 trial of pip-tazo vs cefepime, most patients also on vancomycin: no more kidney injury'], ['You do', '<b>Draw levels on time</b> (goal AUC 400–600 for serious MRSA). Falling urine? Call before the next dose. <b>Do not skip antibiotics in sepsis</b>']] },
      { id: 'gent', name: 'Gentamicin, tobramycin', icon: 'virus', hit: ['cell'], see: '<b>Builds up inside tubule cells over days.</b> Urine often keeps flowing, so it is easy to miss.', rows: [['Watch', 'Creatinine from about day 5 on. Hearing and balance too: that can be permanent'], ['You do', 'Levels at the exact time. Once-daily dosing hurts less. Ask daily: still needed?']] },
      { id: 'con', name: 'IV contrast', icon: 'eye', hit: ['cell'], see: '<b>Risk is highest with eGFR under 30 or AKI.</b> Creatinine rises at 24–72 h.', rows: [['You do', '<b>IV isotonic saline before and after</b>, per order. Hold metformin if eGFR is under 30 or in AKI. Same plan: <a href="' + CATH + '">Cardiac cath</a>'], ['Not used', 'N-acetylcysteine and bicarbonate do not help'], ['Never', 'Delay a life-saving scan only for the creatinine']] },
      { id: 'amb', name: 'Amphotericin B', icon: 'virus', hit: ['in', 'cell'], see: '<b>Squeezes the artery and punches holes in tubule cells.</b> K⁺ and Mg²⁺ leak out.', rows: [['You do', 'Saline before, per order. K⁺, Mg²⁺ and creatinine every day'], ['Safer', 'The liposomal form. <b>The two forms are not dosed the same:</b> double check']] },
      { id: 'rhab', name: 'Broken muscle (rhabdo)', icon: 'bolt', hit: ['cell', 'pipe'], see: '<b>Myoglobin clogs and burns the tubules.</b> Crush, long time on the floor, seizures, heat, statins.', rows: [['Clues', 'Cola urine. Strip positive for blood, no red cells. CK in the thousands. <b>K⁺ jumps</b>'], ['You do', 'Early, fast IV fluid. Urine goal often <b>200–300 mL/h</b>, until CK is under about 5,000: per order, no agreed number. No urine or wet lungs? Stop and call'], ['Not routine', 'Bicarbonate and mannitol. Low Ca²⁺: treat only symptoms or the K⁺ emergency']] }
    ],
    note: '<b>Before any drug in AKI, ask three things:</b> hold it, lower the dose, or check a level? Pharmacy helps every day. More on urine color: <a href="' + FOLEY + '">Foley and urine output</a>.'
  };

  /* ---------- potassium ---------- */
  D.kfix = {
    max: 360, ticks: [[0, '0'], [60, '1 h'], [120, '2 h'], [180, '3 h'], [240, '4 h'], [300, '5 h']],
    rows: [
      { id: 'ca', step: '1 Protect', name: 'IV calcium', color: '#c01d2c', from: 3, to: 60, dose: '<b>EKG changes?</b> Calcium gluconate 10%, 10–30 mL (1–3 g) IV per your protocol. 3 g: over at least 10 min', why: 'It guards the heart. <b>It does not lower K⁺.</b> Wears off in 30–60 min: repeat if the EKG does not improve. Calcium chloride burns: central line. Never in one line with bicarbonate or ceftriaxone.' },
      { id: 'ins', step: '2 Shift', name: 'Insulin + dextrose', color: '#d9780a', from: 20, to: 360, dose: 'Regular insulin 10 units IV + dextrose 25 g (D50, 50 mL), per order', why: 'Pushes K⁺ into cells. <b>In kidney failure insulin stays longer:</b> check glucose before, then often for at least 6 h. Lowest at about 1–3 h.' },
      { id: 'alb', step: '2 Shift', name: 'Albuterol, high dose', color: '#1c7ed6', from: 20, to: 200, dose: '10–20 mg nebulized, per order', why: 'Much more than an asthma dose. Adds to insulin. Fast heart, shaking: careful with heart disease.' },
      { id: 'dia', step: '3 Remove', name: 'Dialysis', color: '#6741d9', from: 60, to: 361, dose: 'The sure way out when the kidney has stopped', why: 'IHD clears K⁺ fastest. CRRT is slower and steady. The line and the machine take time: <b>call early.</b>' },
      { id: 'szc', step: '3 Remove', name: 'Binder (SZC)', color: '#2b8a3e', from: 60, to: 361, dose: 'Sodium zirconium cyclosilicate, often 10 g by mouth 3 times a day, up to 48 h', why: 'Slow helper, <b>never the emergency drug.</b> Awake and swallowing only. Other pills 2 h apart. Contains sodium: watch edema. Makes urine? A loop diuretic can also help.' }
    ],
    note: 'Usual start and length; patients vary. First, stop all K⁺ going in. Odd result? Recheck for a broken-cell sample, but do not wait if the EKG has changed. See each EKG change: <a href="' + EKG + '">potassium lab</a>. Bicarbonate: only if the blood is very acid, per order.'
  };
  D.points = { items: [
    { icon: 'ph', label: 'Acid', sev: 'severe', text: 'Deep fast breathing, low HCO₃⁻. <b>pH 7.20 or lower with AKI:</b> bicarbonate may be ordered. In trials it did not save more lives, but fewer patients needed dialysis. Watch low Ca²⁺, high Na⁺, extra fluid. <b>On the ventilator? Do not slow the rate:</b> it is blowing off acid.' },
    { icon: 'lungs', label: 'Fluid', sev: 'severe', text: 'Weigh daily. Count every drip and flush. Furosemide treats <b>wet lungs</b>, it does not heal the kidney. <b>Stress test:</b> only when the patient is not dry. One ordered dose, then count: under 200 mL in 2 hours means the kidney is likely to get worse. Watch BP.' },
    { icon: 'flask', label: 'Phosphate', sev: 'moderate', text: 'High in AKI, and Ca²⁺ falls with it. Binders work only <b>with food</b>. <b>On CRRT it flips:</b> phosphate drops, and weak breathing muscles follow.' },
    { icon: 'brain', label: 'Uremia', sev: 'critical', text: 'Itching, nausea, hiccups, jerks, confusion, bleeding. <b>A scratchy heart sound or chest pain = pericarditis:</b> call. Ask about heparin before dialysis.' }
  ] };

  /* ---------- dialysis ---------- */
  D.aeiou = {
    items: [
      { l: 'A', word: 'Acid', icon: 'ph', sev: 'severe', text: '<b>Severe acid that treatment does not fix.</b> Often pH under about 7.1–7.2.' },
      { l: 'E', word: 'Electro.', icon: 'pulse', sev: 'critical', text: '<b>K⁺ that stays high or keeps changing the EKG</b> after the drugs.' },
      { l: 'I', word: 'Ingested', icon: 'pill', sev: 'severe', text: '<b>Poisons a machine can remove:</b> lithium, aspirin, methanol, antifreeze. Poison Control: 1-800-222-1222.' },
      { l: 'O', word: 'Overload', icon: 'lungs', sev: 'critical', text: '<b>Wet lungs that diuretics do not clear.</b>' },
      { l: 'U', word: 'Uremia', icon: 'brain', sev: 'critical', text: '<b>Confusion, seizures, bleeding, or pericarditis</b> from waste. Not a BUN number alone.' }
    ],
    note: '<b>None of these? Waiting is fine.</b> STARRT-AKI: starting early saved no lives (43.9 vs 43.7% died), and more people stayed on dialysis. AKIKI: about half of the waiting group never needed it. But waiting too long may harm too.'
  };
  D.modes = {
    cols: [{ label: 'IHD', sub: 'regular', color: '#b3202c' }, { label: 'SLED', sub: 'in between', color: '#a05a00' }, { label: 'CRRT', sub: 'slow, nonstop', color: '#1c5fa8' }],
    rows: [
      { label: 'Time', icon: 'clock', cells: ['<b>3–4 h</b>', '<b>6–12 h</b>', '<b>24 h a day</b>'] },
      { label: 'Best for', icon: 'user', cells: ['Stable BP. K⁺ or poison <b>fast</b>', 'Weak BP, no CRRT', '<b>Shock, brain swelling</b>'] },
      { label: 'Watch', icon: 'warn', cells: ['<b>BP crash</b>, cramps', 'BP, timing of drugs', '<b>Cold, low PO₄</b>, clotting'] },
      { label: 'Drugs', icon: 'syringe', cells: ['Many given <b>after</b> the run', 'Ask pharmacy', '<b>Cleared all day:</b> doses often go up'] }
    ],
    note: '<b>Survival is about the same.</b> <b>BP falls on IHD:</b> stop pulling fluid, legs up, saline per order. <b>First run, very high BUN, then headache, nausea or confusion?</b> Brain swelling (disequilibrium): stop, call. A short, gentle first run helps prevent it.'
  };
  D.crrt = {
    start: 'acc',
    parts: [
      { id: 'acc', x: 98, y: 286, label: 'Access: very negative', sev: 'severe', alarm: '<b>The machine can\'t pull blood out.</b>', why: 'Like sucking on a bent straw.', 'do': ['Kink, clamp, bent leg, coughing? Straighten, reposition', 'Dry patient? Look at BP and CVP', 'Then flush or swap lines <b>per policy</b>'] },
      { id: 'cit', x: 32, y: 262, label: 'Citrate or heparin', sev: 'moderate', alarm: '<b>Keeps the filter open.</b> Citrate grabs calcium; you give it back to the patient.', why: 'Ionized Ca²⁺, two samples: <b>after the filter 0.25–0.35</b>, <b>patient about 1.1–1.3 mmol/L</b> (protocols differ).', 'do': ['<b>Label the two samples.</b> A mix-up is dangerous', 'Heparin: bleeding, platelets (HIT). Citrate: bleeds less, filter lasts longer', 'Citrate stops? <b>The calcium drip stops too</b>, per protocol'] },
      { id: 'fil', x: 227, y: 150, label: 'Filter: clotting', sev: 'severe', alarm: '<b>Filter pressure climbs over hours.</b> Dark streaks.', why: 'Pressure drop and TMP rise. The trend matters more than one number.', 'do': ['Note clots and trends every hour', '<b>Ask early:</b> return the blood before it clots off', 'Lost filter = lost blood and lost dose'] },
      { id: 'eff', x: 336, y: 244, label: 'Effluent: blood leak', sev: 'critical', alarm: '<b>Waste should be clear yellow.</b> Pink or red: the filter may be torn.', why: 'Muscle pigment or some drugs can also color it.', 'do': ['Stop and call. Test for blood per policy', 'Real leak: <b>new filter.</b> Follow the machine and policy about returning blood'] },
      { id: 'air', x: 158, y: 262, label: 'Air alarm', sev: 'critical', alarm: '<b>The return clamp closes. Air must not reach the patient.</b>', why: 'Loose cap, empty bag, or foam in the trap.', 'do': ['<b>Never reset it without looking</b>', 'Check every connection, clear air per the screen', 'Short of breath, sudden low BP: clamp, <b>left side, head down</b>, oxygen, call'] },
      { id: 'ret', x: 160, y: 328, label: 'Return: high', sev: 'severe', alarm: '<b>Blood can\'t get back in.</b>', why: '<b>Suddenly very low instead? The line may have come off:</b> the patient can bleed out fast. Look at the line.', 'do': ['Kink, clamp, turned patient, clot in the trap or line', '<b>Keep line and connections in sight</b>, never under the blanket'] },
      { id: 'cold', x: 306, y: 118, label: 'Fluid bags and warmer', sev: 'moderate', alarm: '<b>The circuit cools the patient, and hides a fever.</b>', why: 'Up to 4 in 10 drop under 35 °C.', 'do': ['Warmer on, blankets, temperature often', '<b>Infection? Look at other signs</b>, not the temperature', 'Two-person check of every bag: K⁺ and bicarbonate differ', 'PO₄, K⁺ and Mg²⁺ fall: labs per protocol, often every 6–12 h'] }
    ],
    note: 'Simple drawing. Limits, colors and steps differ by machine and hospital: follow the screen and your policy.'
  };
  D.crmath = { note: 'Examples: Mr. N, 80 kg. Usual CRRT dose is 20–25 mL/kg/h: 25 × 80 = 2,000 mL/h of waste fluid. That is cleaning, not fluid loss.' };

  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now', all: 'All' },
    items: [
      { icon: 'pulse', label: 'Tall T, wide QRS, slow HR', when: 'any AKI, any missed dialysis', sev: 'critical', signs: ['K⁺ often over 6.5, but not always'], do: ['<b>IV calcium per order, now.</b> Pads near, rapid response'] },
      { icon: 'drop', label: 'Urine suddenly zero', when: 'catheter in place', sev: 'critical', signs: ['Restless, belly pain, high BP'], do: ['Trace the tube, bladder scan', 'Bladder empty? Shock or kidney: call'] },
      { icon: 'waves', label: 'Flood after a blockage', when: 'first 24 hours', sev: 'severe', signs: ['200 mL/h or more, 2 hours running', 'BP down, HR up'], do: ['Call. Labs. Replace <b>part</b> of the urine, per order'] },
      { icon: 'lungs', label: 'Wet lungs, no urine', when: 'after big fluids', sev: 'critical', signs: ['Pink froth, SpO₂ falling'], do: ['Sit up, oxygen or BiPAP, stop fluids', 'Call for dialysis: a diuretic may do nothing'] },
      { icon: 'blood', label: 'Dialysis line out or loose', when: 'CRRT or IHD', sev: 'critical', signs: ['Blood in the bed, low return pressure'], do: ['<b>Clamp both sides, press, call</b>'] }
    ]
  };

  /* ---------- drug cards ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'k',
    groups: [{ id: 'k', label: 'Potassium' }, { id: 'fl', label: 'Fluid + acid' }, { id: 'cr', label: 'CRRT' }],
    items: [
      { id: 'cag', group: 'k', name: 'Calcium gluconate', icon: 'heart', tag: 'guards the heart', dose: '10%, 10–30 mL (1–3 g) IV per your protocol; 3 g over at least 10 min', give: ['On the monitor. Repeat if the EKG stays bad'], hold: ['Leaks burn skin: good vein', 'Digoxin: ask first', 'Not with bicarbonate or ceftriaxone'] },
      { id: 'insd', group: 'k', name: 'Insulin + D50', icon: 'syringe', tag: 'high alert', dose: '10 units regular IV + 25 g dextrose, per order', give: ['Two-person check. <b>IV, regular insulin only</b>', 'Already over 250? Ask about skipping the dextrose'], hold: ['<b>Low glucose at 1–3 h</b>, later in AKI', 'Glucose often for at least 6 h'] },
      { id: 'fur', group: 'fl', name: 'Furosemide', icon: 'drop', tag: 'for wet lungs', dose: 'IV per order; AKI often needs more', give: ['Slow push: high doses as a drip', 'Count urine for 2 h'], hold: ['<b>Dry or in shock: question it</b>', 'Low K⁺ and Mg²⁺, hearing loss'] },
      { id: 'bic', group: 'fl', name: 'Sodium bicarbonate', icon: 'ph', tag: 'selected patients', dose: 'Per order, often if pH is 7.20 or lower', give: ['Own line. Good vein or central line'], hold: ['<b>Must be able to breathe off CO₂</b>', 'Low Ca²⁺, high Na⁺, overload', 'DKA: only under pH 7.0'] },
      { id: 'ne', group: 'fl', name: 'Norepinephrine', icon: 'gauge', tag: 'feeds the kidney', dose: 'Titrate to MAP 65 or the ordered goal', give: ['Central line best. Fluids and cause at the same time'], hold: ['<b>"Kidney-dose" dopamine does not protect kidneys</b>'] },
      { id: 'cit', group: 'cr', name: 'Citrate', icon: 'pipes', tag: 'filter only', dose: 'Per protocol, with a calcium drip', give: ['Ionized Ca²⁺ from filter <b>and</b> patient'], hold: ['<b>Liver failure, deep shock:</b> can pile up', 'Total ÷ ionized Ca²⁺ of 2.5 or more: call'] },
      { id: 'po4', group: 'cr', name: 'Phosphate', icon: 'flask', tag: 'falls on CRRT', dose: 'IV slowly, per protocol', give: ['Check before weaning: weak muscles'], hold: ['<b>Ordinary AKI: usually high.</b> Do not replace by habit', 'Not in one line with calcium'] }
    ]
  };

  /* ---------- guided simulator: every number is from the table in the header ---------- */
  function n(x) { return Math.round(x); }
  function set(s, o) { for (var k in o) s[k] = o[k]; }
  function now(s) { return 'HR ' + n(s.hr) + ', BP ' + n(s.sbp) + '/' + n(s.dbp); }
  function kit() { return window.ShockUI.simKit; }
  var STEPS_A = [
    { id: 'ca', label: 'Protect', accept: ['ca'], ok: ['assess'], cue: function (s) { return 'Mr. N, day 2. ' + now(s) + ' on norepinephrine. K⁺ 6.8, not hemolyzed. Tall T waves, QRS getting wider. You stop the LR with KCl right away.'; }, ask: 'What comes next?',
      why: '<b>Calcium gluconate per order.</b> The QRS narrows. K⁺ is still 6.8.',
      wrong: { ins: 'In 5 minutes, yes. What guards the heart right now?', stop: 'The KCl drip is already off. The rest of the list can wait a few minutes. What guards the heart?', gluc: 'With the insulin. First the heart.', crrt: 'Call for it. But it needs an hour to start.', line: 'There is no circuit yet.', phos: 'His phosphate is high right now.' } },
    { id: 'ins', label: 'Shift', accept: ['ins'], ok: ['assess', 'ca'], okWhy: { ca: 'The QRS is already better. What moves the K⁺?' }, cue: function () { return 'QRS is narrow again. The calcium lasts 30–60 min. Glucose 142.'; }, ask: 'What moves potassium into the cells?',
      why: '<b>Insulin 10 units IV + D50, albuterol neb.</b> K⁺ 6.1 at 1 hour.',
      wrong: { stop: 'Soon. The KCl drip is already off. First push the K⁺ down.', gluc: 'Checked: 142. Now the drug.', crrt: 'It is on the way. Buy time now.', line: 'No circuit yet.', phos: 'It is high.' } },
    { id: 'gluc', label: 'Check sugar', accept: ['gluc'], ok: ['assess'], cue: function (s) { return '1 hour later. K⁺ ' + s.k.toFixed(1) + '. He is sweaty and harder to wake.'; }, ask: 'What do you check now?',
      why: '<b>Glucose 64: D50 per protocol, now 128.</b> Insulin stays longer when kidneys fail. Keep checking.',
      wrong: { ca: 'The EKG is fine. What did the insulin do?', ins: 'More insulin? Think about the sweat.', stop: 'Soon. Why is he sweaty?', crrt: 'Soon. Why is he sweaty?', line: 'No circuit yet.', phos: 'Not this.' } },
    { id: 'stop', label: 'Stop poisons', accept: ['stop'], ok: ['assess', 'gluc'], okWhy: { gluc: 'Glucose is steady. What on the chart could push the K⁺ up again?' }, cue: function () { return 'On the chart: KCl tablets due at 09:00, ketorolac as needed, lisinopril still active, vancomycin due, no level.'; }, ask: 'What do you do with this list?',
      why: '<b>KCl, ketorolac and lisinopril off, per order. Vancomycin level before the dose.</b> Pharmacy adjusts the rest. Antibiotics go on.',
      wrong: { ca: 'EKG is fine.', ins: 'Not again yet.', crrt: 'Yes, soon. First clear the chart of what feeds the problem.', line: 'No circuit yet.', phos: 'It is high.' } },
    { id: 'crrt', label: 'Start CRRT', accept: ['crrt'], ok: ['assess', 'gluc'], okWhy: { gluc: 'Good habit. And the kidney?' }, cue: function (s) { return 'Urine 8 mL/h, pH 7.18, 7 L positive, crackles, SpO₂ 92. K⁺ ' + s.k.toFixed(1) + ' will climb back.'; }, ask: 'Which letters of AEIOU does he have, and what now?',
      why: '<b>A, E and O. On a pressor: CRRT.</b> 25 × 80 = 2,000 mL/h. Pull 120 in + 100 net = 220 mL/h.',
      wrong: { ca: 'Only if the EKG changes again.', ins: 'It buys hours. It removes nothing.', stop: 'Done.', line: 'First you need a circuit.', phos: 'It is high.' } },
    { id: 'line', label: 'Fix alarm', accept: ['line'], ok: ['assess'], cue: function () { return 'Hour 3. You turned him. Now: access pressure extremely negative, blood pump stops.'; }, ask: 'What do you do first?',
      why: '<b>A kinked line under his hip.</b> Straightened, pump on again. A stopped pump clots the filter in minutes.',
      wrong: { ca: 'EKG is fine.', ins: 'K⁺ 5.0 now.', gluc: 'Fine. The machine is stopped.', stop: 'Done.', crrt: 'It is connected, but it can\'t pull.', phos: 'Later. The pump is stopped.' } },
    { id: 'phos', label: 'Refill', accept: ['phos'], ok: ['assess', 'gluc'], okWhy: { gluc: 'Fine. Look at the other labs.' }, cue: function (s) { return 'Day 3. ' + now(s) + '. K⁺ 4.4, phosphate 1.4, temperature 35.6 °C. Weak cough, weaning starts tomorrow.'; }, ask: 'What did the machine take away?',
      why: '<b>Phosphate per protocol, and the warmer on.</b> Breathing muscles need phosphate.',
      wrong: { ca: 'His ionized calcium is normal.', ins: 'K⁺ is normal.', stop: 'Done.', crrt: 'Running well.', line: 'Pressures are fine.' } }
  ];
  var WRONG_A = { bolus: 'He is 7 L positive with crackles. Dead tubules do not answer to fluid.', gent: 'A tubule poison in fresh ATN. Ask for another drug.' };
  var STEPS_B = [
    { id: 'tube', label: 'Tube first', accept: ['tube'], ok: ['assess'], cue: function (s) { return 'Ms. P, 58. 5 mL of urine in 3 h, creatinine 3.4. ' + now(s) + '. Restless, holds her belly.'; }, ask: 'What do you check first?',
      why: '<b>No kink. Bladder scan: 900 mL.</b> The urine is there. It can\'t get out.',
      wrong: { cath: 'Likely. What proves it in one minute?', labs: 'Soon. First: is it the tube?', call: 'With what facts? Check the tube first.', repl: 'She has no losses yet.', kcl: 'K⁺ is 5.6!', taper: 'Nothing is running.' } },
    { id: 'cath', label: 'Unblock', accept: ['cath'], ok: ['assess', 'tube'], cue: function () { return 'The tube is thick with sediment. A gentle flush per order: nothing moves.'; }, ask: 'What now?',
      why: '<b>New catheter per order: 1,100 mL.</b> Emptied in one go. That is as safe as slowly. She sighs and sleeps.',
      wrong: { labs: 'After the relief.', call: 'You have the order for a new catheter.', repl: 'No losses yet.', kcl: 'K⁺ is 5.6!', taper: 'Nothing is running.' } },
    { id: 'labs', label: 'Watch', accept: ['labs'], ok: ['assess'], cue: function (s) { return now(s) + ', pain gone. The danger is not over.'; }, ask: 'What do you set up for the next 24 hours?',
      why: '<b>Urine every hour. BP, Na⁺, K⁺, Mg²⁺ on schedule.</b> Overnight the flood comes.',
      wrong: { cath: 'It drains well.', tube: 'Open and straight.', call: 'Nothing new to report yet. What will you watch?', repl: 'Not yet. Watch first.', kcl: 'K⁺ was 5.6.', taper: 'Nothing is running.' } },
    { id: 'call', label: 'Call', accept: ['call'], ok: ['assess', 'labs'], cue: function (s) { return '12 h later: urine 400 mL this hour, 380 the hour before. ' + now(s) + '. Dry mouth, dizzy.'; }, ask: 'What is this, and what do you do?',
      why: '<b>Post-obstruction flood: 200 mL/h or more for 2 hours. Called, labs sent.</b>',
      wrong: { cath: 'It drains very well.', tube: 'Open. That is not the problem now.', repl: 'Yes, but you need an order. Get it.', kcl: 'You need the new lab value first.', taper: 'Nothing is running yet.' } },
    { id: 'repl', label: 'Replace part', accept: ['repl'], ok: ['assess', 'labs'], cue: function (s) { return 'Order: replace 50% of the last hour\'s urine, 0.45% saline. Last hour: 400 mL. ' + now(s) + '.'; }, ask: 'What do you run?',
      why: '<b>400 × 0.5 = 200 mL for this hour.</b> New math every hour. BP 114/66.',
      wrong: { call: 'Done, you have the order.', kcl: 'Good thought, the result comes in 10 minutes. Volume first.', taper: 'Too early: MAP is 70.', cath: 'Works.', tube: 'Works.' } },
    { id: 'kcl', label: 'Potassium', accept: ['kcl'], ok: ['assess', 'labs', 'repl'], okWhy: { repl: 'Running. And the labs?' }, cue: function () { return 'Labs: K⁺ 3.3, Mg²⁺ 1.5. A few PVCs.'; }, ask: 'And now?',
      why: '<b>K⁺ and Mg²⁺ per order, then recheck.</b> K⁺ 4.0. Kidneys are still weak: small steps, no standing order.',
      wrong: { call: 'Done.', taper: 'Not yet. Look at the K⁺.', cath: 'Works.', tube: 'Works.' } },
    { id: 'taper', label: 'Slow down', accept: ['taper'], ok: ['assess', 'labs'], cue: function (s) { return 'Day 3. ' + now(s) + '. Drinks well, creatinine 1.4. Still on the IV. Urine 110 mL/h.'; }, ask: 'What now?',
      why: '<b>IV down and off, per order. She drinks to thirst.</b> Chasing every mL keeps the flood going. Ask why it clogged, and if she still needs the catheter.',
      wrong: { repl: 'That feeds the urine now.', kcl: 'K⁺ 4.0.', call: 'No emergency.', cath: 'Works.', tube: 'Works.' } }
  ];
  var WRONG_B = { lasix: 'Pushing harder against a closed door, or drying out a flooding patient. Never here.', clamp: 'Slow draining is not safer, and she stays in pain.', match: 'Every mL back in: the kidney just makes more. Replace <b>part</b> of it.' };
  D.sim = {
    ranges: RANGES, monitor: { extras: [X_UO, X_K], title: 'Kidney simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Kidney simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Mr. N', sub: 'ATN, K⁺ 6.8', bag: 'LR', start: 'Mr. N, 64, 80 kg. Septic shock, now ATN.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (s) { return '<b>' + now(s) + ', K⁺ ' + s.k.toFixed(1) + '.</b> <b>Take-home:</b> calcium guards, insulin shifts, dialysis removes. Check glucose for hours. Stop the K⁺ and the poisons. Know the access alarm. CRRT takes phosphate and heat.'; } },
      { id: 'b', label: 'Ms. P', sub: 'blocked, then a flood', bag: '½NS', start: 'Ms. P, 58, 60 kg. Catheter for 3 weeks, no urine.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (s) { return '<b>' + now(s) + ', creatinine 1.4.</b> <b>Take-home:</b> no urine? Tube and scan first. Then expect the flood: count hourly, call at 200 mL/h for 2 hours, replace part, watch K⁺ and Mg²⁺, slow down in time.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Reassess patient + monitor', short: 'reassess', icon: 'steth', kind: 'test' },
      { id: 'bolus', label: 'LR bolus, 1 liter', short: 'LR bolus', icon: 'drop', kind: 'blood', only: ['a'] },
      { id: 'stop', label: 'Clean up the drug list', short: 'drug list', icon: 'list', kind: 'test', only: ['a'] },
      { id: 'ins', label: 'Insulin + D50, albuterol', short: 'insulin', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'gent', label: 'Gentamicin dose', short: 'gentamicin', icon: 'virus', kind: 'blood', only: ['a'] },
      { id: 'crrt', label: 'Dialysis line, start CRRT', short: 'CRRT', icon: 'pipes', kind: 'test', only: ['a'] },
      { id: 'ca', label: 'Calcium gluconate IV', short: 'calcium', icon: 'heart', kind: 'blood', only: ['a'] },
      { id: 'gluc', label: 'Glucose check, treat if low', short: 'glucose', icon: 'flask', kind: 'test', only: ['a'] },
      { id: 'line', label: 'Check line, kinks, position', short: 'line check', icon: 'search', kind: 'test', only: ['a'] },
      { id: 'phos', label: 'IV phosphate + warmer', short: 'phosphate', icon: 'thermo', kind: 'blood', only: ['a'] },
      { id: 'lasix', label: 'Furosemide 80 mg IV', short: 'furosemide', icon: 'drop', kind: 'blood', only: ['b'] },
      { id: 'cath', label: 'New catheter, per order', short: 'new catheter', icon: 'pipes', kind: 'test', only: ['b'] },
      { id: 'match', label: 'Replace all urine, mL for mL', short: 'replace all', icon: 'droplets', kind: 'blood', only: ['b'] },
      { id: 'tube', label: 'Trace the tube, bladder scan', short: 'tube + scan', icon: 'search', kind: 'test', only: ['b'] },
      { id: 'labs', label: 'Hourly urine + lab schedule', short: 'watch plan', icon: 'clock', kind: 'test', only: ['b'] },
      { id: 'kcl', label: 'K⁺ and Mg²⁺ IV, per order', short: 'K + Mg', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'clamp', label: 'Clamp every 200 mL', short: 'clamp', icon: 'block', kind: 'test', only: ['b'] },
      { id: 'call', label: 'Call the provider', short: 'call', icon: 'phone', kind: 'test', only: ['b'] },
      { id: 'repl', label: 'Replace half of the urine', short: 'replace half', icon: 'glass', kind: 'blood', only: ['b'] },
      { id: 'taper', label: 'Turn the IV down', short: 'taper IV', icon: 'gauge', kind: 'blood', only: ['b'] }
    ],
    init: function (sc) {
      var s = sc.id === 'a' ? { scn: 'a', hr: 104, sbp: 104, dbp: 56, spo2: 92, rr: 28, uo: 8, k: 6.8, mental: 2, ekg: true, glu: 142 } : { scn: 'b', hr: 104, sbp: 168, dbp: 92, spo2: 97, rr: 22, uo: 2, k: 5.6, mental: 1, ekg: false, glu: 118 };
      set(s, { t: 0, harm: false, stage: 0, ins: 0, stop: false, crrt: false, alarm: false, phos: 5.8, open: false, called: false, cr: sc.id === 'a' ? 4.2 : 3.4 }); return s;
    },
    act: function (s, id) {
      var m = '', v = 'normal';
      if (id === 'assess') { s.t += 2; v = 'info'; m = 'Reassessed: ' + now(s) + ', K⁺ ' + s.k.toFixed(1) + ', urine ' + s.uo + ' mL/h. ' + (s.ekg ? 'T waves are tall.' : 'No new EKG change.'); }
      else if (id === 'ca') { s.t += 10; if (s.ekg) { s.ekg = false; m = 'QRS narrow, T waves lower. <b>K⁺ is still ' + s.k.toFixed(1) + '.</b>'; } else { m = 'The EKG is already fine. Calcium does not lower K⁺.'; v = 'info'; } }
      else if (id === 'ins') { s.t += 60; if (s.crrt) { s.harm = true; s.k = 3.2; s.glu = 52; m = 'K⁺ falls to 3.2 and glucose to 52. The machine was already doing the job.'; v = 'critical'; } else if (!s.ins) { s.ins = 1; s.k = 6.1; s.glu = 64; m = 'K⁺ 6.1 after 1 hour. He is getting sweaty.'; v = 'moderate'; } else { s.harm = true; s.glu = 38; s.mental = 3; m = 'Second dose too soon: <b>glucose 38, he does not wake.</b>'; v = 'critical'; } }
      else if (id === 'gluc') { s.t += 5; if (s.glu < 70) { m = 'Glucose ' + s.glu + ': D50 per protocol. <b>15 min later 128</b>, awake.'; s.glu = 128; if (s.mental > 2) s.mental = 2; } else { m = 'Glucose ' + s.glu + '. Next check on schedule.'; v = 'info'; } }
      else if (id === 'stop') { s.t += 10; if (!s.stop) { s.stop = true; m = 'KCl tablets, ketorolac and lisinopril off. Vancomycin waits for its level.'; } else { m = 'The list is clean. Pharmacy looks again tomorrow.'; v = 'info'; } }
      else if (id === 'crrt') { if (!s.crrt) { s.crrt = true; s.alarm = true; s.t += 240; s.ekg = false; s.mental = 1; set(s, { hr: 92, sbp: 110, dbp: 60, rr: 22, spo2: 95, k: 5.0 }); m = 'CRRT runs. Hour 3: ' + now(s) + ', K⁺ 5.0, pH 7.30. <b>Then an alarm.</b>'; } else { s.t += 5; m = s.alarm ? 'It is connected, but it can\'t pull blood.' : 'CRRT runs well: 220 mL/h pulled, 120 in.'; v = 'info'; } }
      else if (id === 'line') { s.t += 5; if (s.alarm) { s.alarm = false; s.t += 1200; s.k = 4.4; s.phos = 1.4; m = 'Kink under his hip: straightened, pump runs. <b>Next day:</b> K⁺ 4.4, phosphate 1.4.'; } else { m = s.crrt ? 'Line straight, clamps open, connections in sight.' : 'There is no dialysis line yet.'; v = 'info'; } }
      else if (id === 'phos') { s.t += 240; if (s.crrt && !s.alarm && s.phos < 2) { s.phos = 3.0; m = 'Phosphate 3.0, temperature 36.6 °C, stronger cough.'; } else if (s.crrt) { m = 'Phosphate ' + s.phos.toFixed(1) + ': no need right now.'; v = 'info'; } else { s.harm = true; m = 'His phosphate was already 5.8. Now calcium falls, and he twitches.'; v = 'critical'; } }
      else if (id === 'bolus') { s.t += 30; s.harm = true; s.spo2 = Math.max(80, s.spo2 - 6); s.rr = Math.min(38, s.rr + 4); m = 'Urine still ' + s.uo + ' mL/h. SpO₂ ' + s.spo2 + ', more crackles.'; v = 'critical'; }
      else if (id === 'gent') { s.t += 30; s.harm = true; m = 'One more poison for the same cells. Recovery takes longer.'; v = 'critical'; }
      else if (id === 'tube') { s.t += 5; if (!s.open) { m = 'No kink, no clamp. <b>Bladder scan: 900 mL.</b> Blocked.'; if (!s.stage) s.stage = 1; } else { m = 'Tube open and straight. Scan: 10 mL.'; v = 'info'; } }
      else if (id === 'cath') { s.t += 15; if (!s.open) { s.open = true; s.stage = 2; set(s, { hr: 88, sbp: 136, dbp: 76, rr: 16, uo: 90, mental: 0 }); m = '1,100 mL out at once. ' + now(s) + '. Pain gone.'; } else { m = 'The new catheter works. Changing it again only adds infection risk.'; v = 'moderate'; } }
      else if (id === 'labs') { s.t += 10; if (s.stage === 2) { s.stage = 3; s.t += 720; set(s, { hr: 110, sbp: 98, dbp: 56, uo: 400, k: 3.3 }); m = 'Plan is set. <b>12 h later the flood is here:</b> 400 mL/h, ' + now(s) + '.'; v = 'severe'; } else { m = s.open ? 'K⁺ ' + s.k.toFixed(1) + ', urine ' + s.uo + ' mL/h. The schedule goes on.' : 'K⁺ 5.6, creatinine 3.4. But she still can\'t empty her bladder.'; v = 'info'; } }
      else if (id === 'call') { s.t += 5; if (s.stage === 3) { s.called = true; m = 'Order: replace 50% of the urine each hour, labs now.'; } else { m = s.open ? 'The provider agrees: keep counting, call at 200 mL/h or more for 2 hours.' : 'The provider asks: "Is the tube open? What does the scan show?"'; v = 'info'; } }
      else if (id === 'repl') { s.t += 60; if (s.stage === 3) { s.stage = 4; set(s, { hr: 94, sbp: 114, dbp: 66, uo: 360 }); m = '200 mL in this hour. ' + now(s) + '.'; } else if (s.stage === 4 || s.stage === 5) { m = 'Next hour, new math: half of ' + s.uo + ' = ' + s.uo / 2 + ' mL.'; v = 'info'; } else { m = 'There is no flood to replace.'; v = 'info'; } }
      else if (id === 'kcl') { s.t += 120; if (s.stage === 4) { s.stage = 5; s.k = 4.0; s.t += 1500; set(s, { hr: 82, sbp: 122, dbp: 70, uo: 110, cr: 1.4 }); m = 'K⁺ 4.0, no more PVCs. <b>Day 3:</b> ' + now(s) + ', urine 110 mL/h, creatinine 1.4.'; } else if (s.k > 5) { s.harm = true; s.k = 6.4; s.ekg = true; m = 'K⁺ jumps to 6.4, tall T waves. <b>She could not get rid of it.</b>'; v = 'critical'; } else if (s.k < 3.5) { s.k = 4.0; m = 'K⁺ 4.0. But the flood goes on and BP is low.'; v = 'moderate'; } else { m = 'K⁺ ' + s.k.toFixed(1) + ': not needed.'; v = 'info'; } }
      else if (id === 'taper') { s.t += 60; if (s.stage === 5) { s.stage = 6; m = 'IV off. She drinks. Urine settles at 90 mL/h.'; s.uo = 90; } else if (s.stage === 6) { m = 'The IV is off.'; v = 'info'; } else if (s.stage >= 3) { s.harm = true; set(s, { hr: 118, sbp: 84, dbp: 46 }); m = now(s) + '. <b>Too early:</b> she still loses far more than she drinks.'; v = 'critical'; } else { m = 'No IV fluid is running.'; v = 'info'; } }
      else if (id === 'lasix') { s.t += 60; s.harm = true; if (s.open) { set(s, { hr: 118, sbp: 88, dbp: 48 }); m = now(s) + '. Even more water lost.'; } else m = 'More pressure behind the block, more pain. No urine.'; v = 'critical'; }
      else if (id === 'clamp') { s.t += 60; s.harm = true; m = s.open ? 'Clamped, she is in pain again. Slow is not safer.' : 'Nothing drains, so there is nothing to clamp.'; v = 'moderate'; }
      else if (id === 'match') { s.t += 120; if (s.stage >= 3 && s.stage < 6) { s.harm = true; s.uo = Math.min(400, s.uo + 100); m = 'All of it back in. Urine is at ' + s.uo + ' mL/h, and the flood goes on.'; v = 'severe'; } else { m = 'There is no flood to replace.'; v = 'info'; } }
      return { text: m, sev: v };
    },
    derive: function (s) {
      var mp = kit().map(s), al = [], a = s.scn === 'a';
      if (mp < 65) al.push({ sev: 'critical', text: 'MAP ' + mp + ' &lt; 65.' });
      if (s.k >= 6.5) al.push({ sev: 'critical', text: 'K⁺ ' + s.k.toFixed(1) + '.' }); else if (s.k < 3.5) al.push({ sev: 'severe', text: 'K⁺ ' + s.k.toFixed(1) + ': low.' });
      if (a && s.alarm) al.push({ sev: 'critical', text: 'CRRT: access pressure very negative.' });
      if (a && !s.stop) al.push({ sev: 'severe', text: 'Drug list not checked yet.' });
      if (!a && !s.open) al.push({ sev: 'critical', text: 'No urine is getting out.' });
      if (!a && s.uo >= 200) al.push({ sev: 'severe', text: 'Urine ' + s.uo + ' mL/h.' });
      return {
        vitals: { hr: s.hr, sbp: s.sbp, dbp: s.dbp, spo2: s.spo2, rr: s.rr, pleth: mp < 65 ? 0.35 : 0.8, rhythm: s.ekg ? 'highk' : s.hr > 100 ? 'stach' : 'sinus', uo: s.uo, k: s.k },
        patient: { pallor: mp < 70 ? 0.5 : 0.1, sweat: s.glu < 70 ? 0.8 : !a && !s.open ? 0.5 : 0, mental: s.mental, rr: s.rr, neck: a ? (s.crrt ? 0.3 : 0.8) : mp < 72 ? -0.8 : 0, urine: Math.min(1, s.uo / 300), conc: s.uo < 30 ? 0.7 : 0.1, mottle: 0, crackles: a ? (s.crrt && s.spo2 >= 94 ? 0.3 : 1) : 0 },
        alerts: al,
        labs: a ? [{ label: 'Glucose', value: '' + s.glu, sev: s.glu < 70 ? 'critical' : 'normal' }, { label: 'CRRT', value: s.alarm ? 'alarm' : s.crrt ? 'running' : 'off', sev: s.alarm ? 'critical' : s.crrt ? 'normal' : 'info' }] : [{ label: 'Catheter', value: s.open ? 'open' : 'blocked', sev: s.open ? 'normal' : 'critical' }, { label: 'Creatinine', value: s.cr.toFixed(1), sev: s.cr > 2 ? 'severe' : 'normal' }],
        totals: [{ label: 'elapsed', value: s.t < 90 ? s.t + ' min' : s.t < 2880 ? (s.t / 60).toFixed(1) + ' h' : (s.t / 1440).toFixed(1) + ' days' }]
      };
    },
    checks: [
      { label: 'MAP ≥ 65', hint: 'Feeds the kidney', test: function (v) { return kit().map(v) >= 65; } },
      { label: 'K⁺ 3.5–5.0', hint: 'Too high, too low', test: function (v, s) { return s.k >= 3.5 && s.k <= 5.05; } },
      { label: 'Cause handled', hint: 'Machine or tube', test: function (v, s) { return s.scn === 'a' ? s.stop && s.crrt && !s.alarm : s.open; } },
      { label: 'Safe choices', hint: 'No harm so far', test: function (v, s) { return s.harm ? false : null; } }
    ]
  };

  /* ---------- quiz (15) ---------- */
  D.quiz = [
    { tag: 'First move', plan: [TP.aki, TP.emerg],
      q: 'A patient with a bladder catheter made 55 mL/h all night. In the last hour: 0 mL. He is restless, BP 162/90. What should the nurse do FIRST?',
      options: ['Give a 500 mL bolus for low volume', 'Check the tubing and scan the bladder', 'Ask for a dose of IV furosemide, 40 mg', 'Send a creatinine and wait for it'], answer: 1,
      why: 'A sudden zero in a catheter is a blocked tube until proven otherwise. Kidneys rarely stop within one hour. Fluid or furosemide would only push more urine against the block.' },
    { tag: 'Lab clues', plan: [TP.aki],
      q: 'Two days after septic shock: BUN 58, creatinine 4.0, urine sodium 62, urine specific gravity 1.010, brown granular casts. Which problem fits best?',
      options: ['Acute tubular necrosis', 'Dehydration', 'A blocked ureter', 'Heart failure with low flow'], answer: 0,
      why: 'BUN ÷ creatinine is about 15, salt leaks out, the urine is weak, and dead cells form muddy brown casts. A thirsty kidney would save salt and make strong urine.' },
    { tag: 'Diuretic trap', plan: [TP.aki, TP.meds],
      q: 'A dry, dizzy patient takes furosemide every day. FeNa is 1.6% and FeUrea is 22%. How should this be read?',
      options: ['Dead tubules, because FeNa is above 1%', 'A lab error, because the two results do not agree', 'Low flow to the kidney, because FeUrea is low', 'A blockage, because both are abnormal'], answer: 2,
      why: 'Furosemide pushes sodium into the urine, so FeNa reads falsely high. FeUrea is less affected. Under 35% points to a problem before the kidney.' },
    { tag: 'Stage', plan: [TP.aki],
      q: 'Usual creatinine 0.8, today 1.9 mg/dL. Weight 70 kg, urine 40 mL/h. Which KDIGO stage?',
      options: ['No kidney injury', 'Stage 1', 'Stage 2', 'Stage 3'], answer: 2,
      why: '1.9 ÷ 0.8 = 2.4: between 2.0 and 2.9 is stage 2. Urine is fine (40 ÷ 70 = 0.57 mL/kg/h), but the worse of the two counts.' },
    { tag: 'Potassium', plan: [TP.lytes, TP.emerg],
      q: 'K⁺ is 7.1 with tall T waves and a widening QRS. Which ordered drug should the nurse give first?',
      options: ['Regular insulin with dextrose', 'Albuterol by nebulizer', 'Sodium zirconium cyclosilicate', 'Calcium gluconate IV'], answer: 3,
      why: 'Calcium steadies the heart within minutes. The others lower potassium but take longer, and the binder is not an emergency drug.' },
    { tag: 'After insulin', plan: [TP.meds, TP.resp],
      q: 'A patient with AKI got 10 units of IV insulin and 25 g of dextrose for K⁺ 6.7. Which plan for glucose checks is safest?',
      options: ['Once, at 30 minutes', 'Often, for at least 6 hours', 'Only if the patient sweats', 'With the next set of morning labs'], answer: 1,
      why: 'A failing kidney clears insulin slowly, and the dextrose is used up first. Low glucose is most likely at 1 to 3 hours, but can come later. Sedated patients show no warning.' },
    { tag: 'Kidney poison', plan: [TP.tox, TP.meds],
      q: 'A patient in septic shock has creatinine 2.4 (usual 1.0). Which active order should the nurse question?',
      options: ['Ketorolac 15 mg IV for pain', 'Acetaminophen 650 mg for fever', 'Norepinephrine to keep MAP 65', 'Vancomycin level before the dose'], answer: 0,
      why: 'Ketorolac is an NSAID: it closes the artery into the filter when flow is already poor. The other orders are safe or help the kidney.' },
    { tag: 'Contrast', plan: [TP.tox],
      q: 'A patient with eGFR 24 needs a contrast study tomorrow. Which order best lowers the risk to the kidney?',
      options: ['N-acetylcysteine by mouth', 'Sodium bicarbonate before and after', 'Furosemide before the scan', 'IV isotonic saline before and after'], answer: 3,
      why: 'Volume with isotonic saline is the measure that helps when eGFR is under 30. Acetylcysteine and bicarbonate showed no benefit, and drying the patient out adds risk.' },
    { tag: 'Rhabdo', plan: [TP.rhabdo, TP.fluid],
      q: 'After 18 hours on the floor: CK 48,000, cola-colored urine, K⁺ 5.9. The strip shows blood, the microscope no red cells. What is the main early treatment?',
      options: ['Mannitol every 6 hours', 'Red cells for the hidden bleeding', 'Early, large-volume IV fluid', 'Calcium to fix a low level'], answer: 2,
      why: 'Fluid washes myoglobin out before it plugs the tubules. Mannitol and bicarbonate are not routine. Low calcium is treated only with symptoms or a potassium emergency.' },
    { tag: 'When to start', plan: [TP.rrt],
      q: 'Four patients have stage 3 AKI. Who most clearly needs dialysis now?',
      options: ['BUN 84, awake, urine 35 mL/h', 'Wet lungs on BiPAP, no urine after high-dose furosemide', 'Creatinine 5.1, K⁺ 4.9, pH 7.33', 'Urine back to 60 mL/h, creatinine at 4.6 for 2 days now'], answer: 1,
      why: 'Fluid overload that does not answer to diuretics is an urgent reason (the O in AEIOU). A number alone is not: large trials found no survival benefit from starting early.' },
    { tag: 'Which machine', plan: [TP.rrt],
      q: 'A patient with a severe head injury and rising brain pressure, on two pressors, needs dialysis. Why is CRRT usually chosen?',
      options: ['Slow removal avoids BP drops and brain swelling', 'It clears potassium faster than the other methods', 'It needs no blood thinner and no large line', 'It has been proven to save more lives'], answer: 0,
      why: 'Fast changes in fluid and urea can drop BP and swell the brain. IHD clears potassium faster, CRRT needs a large line, and survival is about the same overall.' },
    { tag: 'CRRT alarm', plan: [TP.alarm, TP.rrt],
      q: 'Right after a turn, the CRRT machine alarms: access pressure extremely negative. What should the nurse do first?',
      options: ['Raise the speed of the blood pump', 'Change the filter', 'Lower the citrate rate', 'Look for a kink or a bent line'], answer: 3,
      why: 'Very negative access pressure means blood can\'t be pulled out. After a turn, a kink or catheter position is the likely cause. A faster pump would pull even harder.' },
    { tag: 'Citrate', plan: [TP.rrt, TP.fluid],
      q: 'A patient on CRRT with citrate has liver failure. Total calcium 11.2 mg/dL (2.8 mmol/L), ionized calcium 0.98 mmol/L, pH falling. What does this suggest?',
      options: ['A calcium drip set too high', 'A clotted filter', 'Citrate is building up', 'Normal values on CRRT'], answer: 2,
      why: '2.8 ÷ 0.98 = 2.9, above 2.5. The liver can\'t clear citrate, so calcium stays tied to it: total high, ionized low. Call: citrate is lowered or stopped per protocol. More calcium drip alone does not fix it.' },
    { tag: 'Fluid math', plan: [TP.rrt, TP.fluid],
      q: 'Order: net fluid loss 75 mL/h on CRRT. The patient gets 150 mL/h in drips and tube feeding. How much must the machine pull each hour?',
      options: ['75 mL', '225 mL', '150 mL', '300 mL'], answer: 1,
      why: '150 in + 75 net = 225 mL/h. When a drip changes, do the math again.' },
    { type: 'sata', tag: 'After the block', plan: [TP.fluid, TP.resp],
      q: 'A blocked bladder was drained of 1,200 mL. Urine is now 400 mL/h for 2 hours. Which actions fit? Select all that apply.',
      options: ['Report it: this is a post-obstruction flood', 'Clamp the catheter for an hour', 'Check BP, K⁺ and Mg²⁺ on schedule', 'Give back every mL of urine for 2 days', 'Replace part of the urine, as ordered'], answer: [0, 2, 4],
      why: '200 mL/h or more for 2 hours is the usual alarm line. Clamping brings back the pressure. Replacing everything keeps the flood going.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO clinical practice guideline for acute kidney injury. Kidney Int Suppl. 2012;2:1-138.',
      'Carvounis CP, et al. Significance of the fractional excretion of urea in the differential diagnosis of acute renal failure. Kidney Int. 2002;62(6):2223-2229.',
      'STARRT-AKI Investigators. Timing of initiation of renal-replacement therapy in acute kidney injury. N Engl J Med. 2020;383:240-251. doi:10.1056/NEJMoa2000741',
      'Gaudry S, et al. Initiation strategies for renal-replacement therapy in the intensive care unit (AKIKI). N Engl J Med. 2016;375(2):122-133.',
      'Gaudry S, et al. Comparison of two delayed strategies for renal replacement therapy initiation for severe acute kidney injury (AKIKI 2). Lancet. 2021;397(10281):1293-1300. doi:10.1016/S0140-6736(21)00350-0',
      'Jaber S, et al. Sodium bicarbonate therapy for patients with severe metabolic acidaemia in the intensive care unit (BICAR-ICU). Lancet. 2018;392(10141):31-40. doi:10.1016/S0140-6736(18)31080-8',
      'Sodium bicarbonate for severe metabolic acidemia and acute kidney injury: the BICARICU-2 randomized clinical trial. JAMA. 2025;334(22):2000-2010. doi:10.1001/jama.2025.20231',
      'Chawla LS, et al. Development and standardization of a furosemide stress test to predict the severity of acute kidney injury. Crit Care. 2013;17:R207. doi:10.1186/cc13015',
      'Rybak MJ, et al. Therapeutic monitoring of vancomycin for serious methicillin-resistant Staphylococcus aureus infections: a revised consensus guideline. Am J Health Syst Pharm. 2020;77(11):835-864. doi:10.1093/ajhp/zxaa036',
      'Qian ET, et al. Cefepime vs piperacillin-tazobactam in adults hospitalized with acute infection: the ACORN randomized clinical trial. JAMA. 2023;330(16):1557-1567. doi:10.1001/jama.2023.20583',
      'Sawhney JS, et al. Management of rhabdomyolysis: a practice management guideline from the Eastern Association for the Surgery of Trauma. Am J Surg. 2022;224(1 Pt A):196-204. PMID 34836603',
      'Chavez LO, et al. Beyond muscle destruction: a systematic review of rhabdomyolysis for clinical practice. Crit Care. 2016;20:135. doi:10.1186/s13054-016-1314-5',
      'Wu MY, Chang JR, Lee YK, Lin PC, Tsai TY. The effect and safety of rapid and gradual urinary decompression in urine retention: a systematic review and meta-analysis. Medicina (Kaunas). 2022;58(10):1441.',
      'Schneider AG, Journois D, Rimmelé T. Complications of regional citrate anticoagulation: accumulation or overload? Crit Care. 2017;21:281. doi:10.1186/s13054-017-1880-1',
      'Zarbock A, et al. Effect of regional citrate anticoagulation vs systemic heparin anticoagulation during continuous kidney replacement therapy on dialysis filter life span and mortality among critically ill patients with acute kidney injury (RICH). JAMA. 2020;324(16):1629-1639. doi:10.1001/jama.2020.18618',
      'Gautam SC, Lim J, Jaar BG. Complications associated with continuous RRT. Kidney360. 2022;3(11):1980-1990.',
      'Neyra JA, Yessayan L, Thompson Bastin ML, Wille KM, Tolwani AJ. How to prescribe and troubleshoot continuous renal replacement therapy: a case-based review. Kidney360. 2021;2(2):371-384. doi:10.34067/KID.0004912020',
      'Net ultrafiltration intensity and mortality in critically ill patients on continuous therapy: secondary analysis of the RENAL trial. JAMA Netw Open. 2019;2(6):e195418.',
      'Mistry K. Dialysis disequilibrium syndrome prevention and management. Int J Nephrol Renovasc Dis. 2019;12:69-77. doi:10.2147/IJNRD.S165925',
      'US prescribing information: sodium zirconium cyclosilicate.',
      'UK Kidney Association. Clinical practice guideline: management of hyperkalaemia in adults. Final version October 2023; updated July 2026.',
      'Davenport MS, Perazella MA, Yee J, et al. Use of intravenous iodinated contrast media in patients with kidney disease: consensus statements from the American College of Radiology and the National Kidney Foundation. Radiology. 2020;294(3):660-668.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: these sources were checked as abstracts, guideline tables and search summaries only, in December 2026. None was read in full. Potassium doses, contrast and catheter advice match the EKG, Cardiac cath and Foley lessons on this site. Usual teaching, not confirmed in a primary source: the length of each ATN phase, the late start of aminoglycoside injury, and the steps for blood leak and air alarms. Where sources differ: the calcium gluconate dose for high potassium (UK: 3 g over 10 min; US sources: often 1 g, repeated; the US label, written for low calcium, allows no more than 200 mg a minute); urine cut-offs vary between books; one study links fast fluid removal with more deaths, another with fewer; one calls for replacing half, others up to three quarters, of the urine after a blockage; bicarbonate lowered the need for dialysis but not deaths. The Hartjes and AACN books are listed as general references.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols, the machine\'s own instructions and product labels.'
  };

  window.SHOCK_DATA = D;
})();
