/*
 * SIADH — STANDARD-format lesson (Endocrine 1g). Page data for ShockUI + CardioUI + LessonUI + EndoUI (component formats: notes at
 * the top of shock.js, cardio.js, lesson.js and assets/endo/endo.js: faucet, tri, symspeed, narate).
 *
 * SOURCES. [F] = full text opened, relevant sections read (figures not viewed). [S] = abstract or search summary ONLY.
 *  [F] Martin-Grace 2022 (PMC9282351): criteria (serum osm < 275, urine osm > 100, euvolemic, urine Na > 30, no recent diuretic, normal
 *      kidneys, thyroid, adrenals); causes; SIAD vs CSW; US 100 mL 3% over 10 min up to 3 times, goal +4 to 6; European 150 mL over
 *      20 min, then recheck; European limit 10 in the first 24 h, then 8 a day; fluid restriction ~1 L/day and why it fails (urine osm
 *      > 500); EFFUSE-FLUID: furosemide +/- salt no better than restriction alone, more low K+ and kidney injury; tolvaptan 15 mg (often
 *      7.5), Na+ every 6-8 h, drink to thirst, not right after hypertonic saline; US second line, European guideline advises against;
 *      urine > 100 mL/h = warning of overcorrection; rescue: European D5W 10 mL/kg over 1 h; the article's own case used desmopressin
 *      1 mcg SC + D5W 3 mL/kg/h with hourly Na+.
 *  [F] Sumi 2025 (PMC11893709): US goals 4-8 (4-6 if high risk), limits 10-12 (8 if high risk); no limit for truly acute; acute < 48 h;
 *      Na+ and urine every 2-4 h; no vaptan within 24 h of hypertonic saline; isotonic saline can lower Na+ when urine is concentrated.
 *  [F] Sterns 2024 (PMC10843202): 10-12 / 24 h and 18 / 48 h; high risk (Na+ <= 105, alcohol, low K+, malnutrition, advanced liver
 *      disease) 8 / 24 h; demyelination shows up days later.
 *  [S] Spasovski 2014 and Verbalis 2013 (originals; their numbers above come from the three reviews).
 *  [S] Ayus 2025: 16 cohorts, 11,811 patients: slow correction linked to higher mortality (observational). No newer guideline found.
 *  [S] Huang 2025: peripheral hypertonic saline, phlebitis about 2%, infiltration about 2%.
 *  [S] AHA/ASA 2023: keep euvolemia after aneurysmal SAH; mineralocorticoids reasonable (the Neurocritical Care Society 2023 found the
 *      evidence insufficient). "Fluid restriction raises vasospasm / stroke risk in SAH": reviews, summary only.
 *  [S] Urea 15-60 g a day; caution in liver failure.
 *  Teaching assumptions (no source): the faucet model, the exact symptom bands by speed, rise per bolus used in the case.
 *
 * PATIENT (fictional; bedside, speed tool, case): Mr. T, 68, he / him, 70 kg, TBW 0.5 x 70 = 35 L. High risk: K+ 3.0 + malnutrition.
 *   arrival Na 112, glu 108, BUN 8.4 → osm 224 + 6 + 3 = 233; urine osm 616; ceiling 112 + 8 = 120
 *   2 boluses → 115 (200 mL x 513 mEq/L = 103 mEq: about +1 per 100 mL by formula, +3 in the case with some water loss)
 *   6 h 117; 12 h 121 (+9) → osm 251; 24 h 119 (+7, back under the ceiling); day 4: 128 (+9 in 3 days)
 * Saline trade: 1 L of 0.9% = 308 mOsm; at urine osm 616 it leaves in 0.5 L, 0.5 L of water stays. Quiz: 616 / 640 = 0.96 L.
 * D5W 3 mL/kg/h x 70 = 210 mL/h; 121 → 119 needs about 35 x (121/119 - 1) = 0.59 L net.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '1g. SIADH' }],
    end: 'Done with SIADH?',
    next: { pre: 'Next', label: 'Endocrine list', href: '../../index.html#endo-heme-gi-renal-integ' },
    endLinks: [
      { label: 'Related: Diabetes insipidus (the faucet shut)', href: 'diabetes-insipidus.html', icon: 'drop' },
      { label: 'Related: DKA (sodium looks low when sugar is high)', href: 'dka.html', icon: 'flask' },
      { label: 'Related: Pneumonia (a common trigger)', href: '../pulmonary/acute-respiratory-infection.html', icon: 'lungs' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'SIADH',
    lead: 'Too much ADH. The kidney holds on to water, so the sodium is diluted and the brain can swell. Treat the brain fast, treat the number slowly.',
    eyebrow: 'CCRN test plan · Endocrine 1g',
    format: { type: 'standard', min: 20 },
    hero: ['#0b2545', '#1d4f91', '#7048e8'],
    chips: ['Na⁺ < 135, volume normal', 'Serum osm < 275', 'Urine osm > 100', 'Urine Na⁺ > 30', 'Restrict fluid', 'Seizure: 3% saline', 'Never too fast'],
    sections: [
      { id: 'faucet', nav: 'ADH faucet', title: 'The key picture: the ADH faucet', sub: 'Wide open, every water door in the kidney opens. Move the slider.', components: ['faucet', 'points'] },
      { id: 'compare', nav: 'Compare', title: 'DI vs SIADH vs salt wasting', sub: 'SIADH and salt wasting share the same labs. Volume tells them apart.', components: ['tri', 'spot'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: Mr. T', sub: 'Pick a moment, then tap the numbered chips.', components: ['bedside'] },
      { id: 'speed', nav: 'Brain + speed', title: 'The brain: how sick, how fast?', sub: 'A fast fall swells the brain. A fast rise strips its nerves.', components: ['symspeed', 'narate'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it in order', sub: 'Symptoms decide the speed, not the number alone.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: Mr. T, four days', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    siadh: 'Syndrome of inappropriate [sic] of antidiuretic hormone secretion (SIADH)', di: 'Diabetes insipidus (DI)', fe: 'Fluid and electrolyte imbalances',
    lytes: 'Manage patient fluid and electrolyte balance', resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', seiz: 'seizure precautions'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine', icon: 'drop', items: ['g. ' + TP.siadh, { text: 'b. ' + TP.di, href: 'diabetes-insipidus.html' }] },
      { label: 'Multisystem', icon: 'grid', items: ['8. ' + TP.fe] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.meds, TP.seiz] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.resp, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Medications and the nursing actions are General; seizure precautions is Neurological.'
  };

  /* ---------- 1) key picture + causes / criteria ---------- */
  D.faucet = { start: 100, note: '<b>ADH</b> = antidiuretic hormone = vasopressin (AVP). Teaching model: the SIADH end assumes the patient keeps drinking. New name in journals: <b>SIAD</b>.' };
  D.points = { items: [
    { icon: 'search', label: 'Is it SIADH? 5 checks', sev: 'info', text: '<b>1.</b> Serum osm <b>&lt; 275</b>. <b>2.</b> Urine osm <b>&gt; 100</b>: the kidney still saves water when it should be dumping it. <b>3.</b> Urine Na⁺ <b>&gt; 30</b>. <b>4.</b> Volume normal, no recent diuretic. <b>5.</b> Thyroid, adrenals and kidneys normal.' },
    { icon: 'lungs', label: 'Chest', sev: 'severe', text: '<b>Small-cell lung cancer</b> makes its own ADH. Also pneumonia, TB, COPD, positive-pressure ventilation.' },
    { icon: 'brain', label: 'Brain', sev: 'critical', text: 'Bleed, stroke, trauma, meningitis, tumor, Guillain-Barré.' },
    { icon: 'pill', label: 'Drugs', sev: 'moderate', text: '<b>SSRIs, carbamazepine</b>, antipsychotics, vincristine, cyclophosphamide, omeprazole. Oxytocin acts like ADH.' },
    { icon: 'bolt', label: 'Surgery, pain, nausea', sev: 'mild', text: 'All three release ADH. Add hypotonic IV fluid and Na⁺ falls. Treating pain and nausea is treatment.' }
  ] };

  /* ---------- 2) three side by side ---------- */
  D.tri = {
    cols: [{ label: 'DI', sub: 'no ADH effect', color: '#a65300' }, { label: 'SIADH', sub: 'too much ADH', color: '#5f3dc4' }, { label: 'CSW', sub: 'cerebral salt wasting', color: '#0e6f8a' }],
    rows: [
      { label: 'Volume (tank)', icon: 'tank', hot: true, tank: [0.42, 0.68, 0.22], cells: ['<b>Dry</b> if they can’t drink', '<b>Normal</b>', '<b>Dry</b>'], why: '<b>The key row.</b> In SIADH the extra water spreads everywhere, so no edema and a normal BP. In salt wasting, salt leaves and water follows: fast pulse, low BP, weight down, urea up.' },
      { label: 'Serum Na⁺', icon: 'cube', cells: ['<b>High</b>', '<b>Low</b>', '<b>Low</b>'], why: 'DI loses water. SIADH keeps water. Salt wasting loses salt, then ADH rises to save volume and keeps water.' },
      { label: 'Serum osmolality', icon: 'gauge', cells: ['<b>High</b><br>often &gt; 295', '<b>Low</b><br>&lt; 275', '<b>Low</b><br>&lt; 275'], why: 'It follows the sodium: about 2 × Na⁺ + glucose ÷ 18 + BUN ÷ 2.8.' },
      { label: 'Urine amount', icon: 'kidney', cells: ['<b>Flood</b>', '<b>Small</b>', '<b>Large</b>'], why: 'Low Na⁺ with a lot of urine: think salt wasting.' },
      { label: 'Urine osmolality', icon: 'flask', cells: ['<b>&lt; 300</b><br>SG &lt; 1.005', '<b>&gt; 100</b><br>usually high', '<b>&gt; 100</b><br>usually high'], why: 'With a low serum osmolality, urine should be under 100. Anything above means ADH is acting.' },
      { label: 'Urine Na⁺', icon: 'flask', cells: ['Not helpful', '<b>&gt; 30</b>', '<b>&gt; 30</b><br>often far higher'], why: 'High in both, so it can’t separate them.' },
      { label: 'Treat', icon: 'syringe', hot: true, cells: ['<b>Desmopressin</b> + water', '<b>Restrict</b> fluid', '<b>Give</b> salt + volume'], why: 'Opposite treatments for the same sodium. Fluid restriction in salt wasting, or after a subarachnoid bleed, risks vasospasm and stroke. Unsure? 3% saline helps both; ask about fludrocortisone for salt wasting.' }
    ],
    note: 'Salt wasting is rare and some experts doubt it is separate. The bedside question is still the right one: <b>is this patient dry?</b>'
  };
  D.spot = {
    title: 'Which one is it?', prompt: 'Look for the volume first.', cols: 3,
    labels: { next: 'Next patient', again: 'Play again', perfect: 'perfect: you looked at the volume first.', retry: 'right. Try them again.' },
    options: [{ id: 'di', label: 'DI', icon: 'drop', sev: 'moderate' }, { id: 'si', label: 'SIADH', icon: 'lock', sev: 'severe' }, { id: 'csw', label: 'Salt wasting', icon: 'cube', sev: 'info' }],
    cases: [
      { clues: ['Na⁺ 124 · urine osm 540', 'BP 128/76, HR 78, weight same', 'Small-cell lung cancer'], answer: 'si', why: 'Low Na⁺, concentrated urine, normal volume.' },
      { clues: ['Na⁺ 125 · urine osm 560', 'BP 92/50, HR 116, −3 kg', 'Day 6 after a subarachnoid bleed'], answer: 'csw', why: 'Same labs, but <b>dry</b>. Give salt and volume. Restricting fluid could cause a stroke.' },
      { clues: ['Na⁺ 153 · urine osm 95', '500 mL/h, clear as water', 'Head injury'], answer: 'di', why: 'High Na⁺ and dilute urine: ADH is missing.' }
    ]
  };

  /* ---------- 3) bedside ---------- */
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU · Bed 11', bagLabel: '3%', mapTarget: 65,
    teaching: 'Normal vitals, no edema, very low Na⁺. The danger is in the <b>head</b>. After treatment starts, a <b>sudden pale flood of urine</b> means Na⁺ is about to shoot up.',
    extras: [{ key: 'na', label: 'Na⁺', unit: 'mEq/L' }, { key: 'uoh', label: 'Urine', unit: 'mL/h' }, { key: 'osm', label: 'Serum osm', unit: '' }],
    ranges: { hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 70, hi: 105, critLo: 65 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 30 }, temp: { lo: 36, hi: 38, critHi: 39 }, uoh: { lo: 30, hi: 200, critLo: 15, critHi: 300 }, na: { lo: 135, hi: 145, critLo: 125, critHi: 155 }, osm: { lo: 275, hi: 295, critLo: 255, critHi: 320 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patient. <b>Mr. T:</b> 68, 70 kg, pneumonia, started sertraline 3 weeks ago, barely eating.',
    stages: [
      { id: 'arr', label: 'Arrival', short: 'Arrival', sub: 'Na⁺ 112', sev: 'critical', tag: 'Seizure',
        vitals: { hr: 96, sbp: 138, dbp: 78, spo2: 93, rr: 20, temp: 38.2, pleth: 0.85, rhythm: 'sinus', na: 112, uoh: 25, osm: 233 },
        patient: { pallor: 0.1, dry: 0, mental: 4, rr: 20, neck: 0, urine: 0.12, conc: 0.95, crackles: 0.35, airway: 'nc' },
        info: { story: 'A week of nausea and tea, 3 days of confusion, then a 1-minute seizure.', labs: 'Serum osm 233 · urine osm 616 · urine Na⁺ 62 · K⁺ 3.0 · TSH + cortisol normal', plan: 'Airway, 3% saline bolus per order, Na⁺ after each bolus' } },
      { id: 'h12', label: '12 hours in', short: '12 h', sub: 'Na⁺ 121', sev: 'severe', tag: 'Too fast',
        vitals: { hr: 84, sbp: 126, dbp: 72, spo2: 96, rr: 17, temp: 37.6, pleth: 0.9, rhythm: 'sinus', na: 121, uoh: 300, osm: 251 },
        patient: { pallor: 0, dry: 0, mental: 1, rr: 17, neck: 0, urine: 1, conc: -1, crackles: 0.2, airway: 'nc' },
        info: { story: 'Awake, nausea gone, sertraline stopped. The urine bag fills with pale urine.', labs: 'Na⁺ 112 → 121 (+9) · urine osm 95', plan: 'Call: his limit is 8 in 24 h. D5W + desmopressin per order' } }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation', look: ['Headache and nausea come first', 'Vomiting, seizure, coma = <b>severe</b>'], now: ['GCS 9 after the seizure', 'GCS 15, knows the year'] },
      { id: 'safety', x: 300, y: 64, ax: 250, ay: 190, icon: 'bolt', title: 'Seizure precautions', short: 'Safety', look: ['Suction, O₂, side rails padded', 'Fall risk even with mild low Na⁺'], now: ['Side-lying, suction on', 'Bed low, alarm on'] },
      { id: 'vol', x: 96, y: 150, ax: 200, ay: 156, icon: 'tank', title: 'Volume', short: 'Volume', look: ['SIADH: <b>not</b> wet, <b>not</b> dry', 'Dry? Think salt wasting or diuretics'], now: ['Moist mouth, no edema, flat JVP', 'No edema, weight −1 kg'] },
      { id: 'breath', x: 420, y: 120, ax: 286, ay: 200, icon: 'lungs', title: 'Chest', short: 'Chest', look: ['Look for the cause: pneumonia, mass', 'Low O₂ makes brain swelling worse'], now: ['Crackles right base, SpO₂ 93%', 'Clearer, SpO₂ 96%'] },
      { id: 'urine', x: 500, y: 340, ax: 415, ay: 320, icon: 'kidney', title: 'Urine', short: 'Urine', look: ['Every hour while Na⁺ is being corrected', '> 100 mL/h and pale: recheck Na⁺ now'], now: ['25 mL/h, dark', '300 mL/h, pale'] },
      { id: 'iv', x: 450, y: 190, ax: 318, ay: 216, icon: 'syringe', title: 'IV site', short: 'IV', look: ['3% bolus can go through a good peripheral IV', 'Watch for pain, swelling, leak'], now: ['18 G forearm, flushes well', 'Site soft, no redness'] }
    ]
  };

  /* ---------- 4) brain + speed ---------- */
  D.symspeed = {
    title: 'Same number, different patient', start: 120, fast: true,
    acute: [
      { min: 130, label: 'Queasy', sev: 'mild', text: 'Nausea, dull headache.' },
      { min: 125, label: 'Unwell', sev: 'severe', text: 'Headache, nausea, confusion. Already worrying after a fast fall.' },
      { min: 0, label: 'Emergency', sev: 'critical', text: 'Vomiting, drowsy, <b>seizure, coma, herniation</b>. The brain had no time to adapt: 3% saline now.' }
    ],
    chronic: [
      { min: 130, label: 'Looks fine', sev: 'normal', text: 'Slower thinking and unsteady gait. More falls.' },
      { min: 125, label: 'Subtle', sev: 'mild', text: 'Tired, foggy, unsteady.' },
      { min: 115, label: 'Often still talking', sev: 'moderate', text: 'Confused, nauseated. The brain has pushed out salts to shrink back. <b>Now a fast rise is the danger.</b>' },
      { min: 0, label: 'Fragile', sev: 'critical', text: 'Seizure or coma can still come. 105 or less = high risk of nerve damage from fast correction.' }
    ],
    note: 'Bands are approximate. Treat the patient’s symptoms, not only the number.'
  };
  D.narate = {
    title: 'How fast may sodium rise?', start: 112, rise: 6, high: true,
    who: '<b>High risk:</b> Na⁺ ≤ 105, low K⁺, alcohol use disorder, malnutrition, advanced liver disease. Mr. T has two.',
    usual: '<b>Usual risk:</b> low for 48 h or more (or unknown), none of the high-risk features.',
    zones: {
      slow: '<b>Slower than the goal.</b> Fine if he has no severe symptoms. Seizing? The first 4–6 should come within hours.',
      goal: '<b>On target.</b> A rise of 4–6 is enough to stop a seizure. No prize for more today.',
      edge: '<b>Close to the line.</b> Stop active correction, check urine output, recheck Na⁺.',
      gray: '<b>At the US limit (10–12), over the European one (10).</b> Stop and call.',
      over: '<b>Too fast.</b> He may look better today. Days later: slurred speech, trouble swallowing, weak limbs, locked-in.'
    },
    rescue: { title: 'Overshot? Bring it back down', steps: ['Stop 3% saline and anything raising Na⁺. <b>Call.</b>', '<b>D5W</b> per order: gives water', '<b>Desmopressin</b> per order: stops the pale flood', 'Na⁺ <b>every hour</b> until back under the limit'] },
    note: 'US panel: goal 4–8, limit 10–12 in 24 h and 18 in 48 h; high risk: goal 4–6, limit 8. European guideline: 10 in the first 24 h, then 8 a day. Newer observational studies link slow correction to more deaths, but experts still advise these limits. True acute cases (under 48 h): the US panel sets no upper limit. Not sure how long? Treat as chronic.'
  };

  /* ---------- 5) fix it + cards ---------- */
  D.fix = { steps: [
    { icon: 'brain', title: 'Severe signs? 3% saline', bullets: ['Seizure, coma, vomiting: <b>100 mL over 10 min</b> (Europe: 150 mL over 20 min), up to 3 times', 'Good peripheral IV is fine: don’t wait for a central line', 'Na⁺ + neuro check after <b>each</b> bolus. Goal: up 4–6'], warn: 'High-alert drug: pump, independent double check.' },
    { icon: 'gauge', title: 'Set the ceiling', bullets: ['Write it on the board: start Na⁺ <b>+ 8 if high risk</b>, + 10 if not. Not sure? Use 8', 'Na⁺ every 2–4 h, urine every hour'] },
    { icon: 'search', title: 'Remove the cause', bullets: ['Stop the drug, treat pneumonia, pain, nausea', 'No answer? Look for lung cancer'], warn: 'When the cause goes, ADH switches off and Na⁺ can jump.' },
    { icon: 'lock', title: 'Restrict fluid', bullets: ['Usually <b>under 1 L a day</b>, all sources: IV, meds, ice, tube flushes', 'Mouth care, small cups, plan it with the patient', 'Concentrate drips, no hypotonic fluid'], warn: '<b>Not</b> in salt wasting or subarachnoid bleed.' },
    { icon: 'cube', title: 'Not rising? Add solute', bullets: ['Urine osm over 500: restriction alone often fails', 'Urea, or salt tablets + loop diuretic', 'Tolvaptan: hospital start only'] },
    { icon: 'warn', title: 'Skip the 0.9% saline', bullets: ['It can make SIADH <b>worse</b>', 'His urine: 616 mOsm/L. One liter of saline: 308. He passes that salt in <b>half a liter</b> and keeps the other half as water'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'e',
    groups: [{ id: 'e', label: 'Emergency' }, { id: 's', label: 'Slow fix' }],
    items: [
      { id: 'hts', group: 'e', name: '3% saline', icon: 'syringe', tag: 'high alert', dose: '100 mL IV over 10 min, up to 3 times (European: 150 mL over 20 min)',
        give: ['Seizure, coma, vomiting, herniation signs', 'Peripheral IV acceptable for a bolus'], hold: ['<b>Signs gone or Na⁺ up 4–6</b>', 'Pain or swelling at the IV', 'Crackles, rising O₂ need'] },
      { id: 'res', group: 'e', name: 'Rescue: D5W + desmopressin', icon: 'drop', tag: 'overcorrection', dose: 'D5W 3 mL/kg/h (210 mL/h for Mr. T) or 10 mL/kg over 1 h (European); desmopressin 2 mcg IV or SC, every 6–8 h if needed (some start with 1). Per order',
        give: ['Na⁺ past the 24 h limit', 'Pale flood of urine during correction', 'Low Na⁺ is normally a reason to hold desmopressin. Here it is given on purpose, <b>with D5W</b>'], hold: ['Na⁺ back under the limit: stop', 'Glucose climbing', 'Drinking freely: with desmopressin on board, Na⁺ can crash'] },
      { id: 'ure', group: 's', name: 'Urea', icon: 'cube', tag: 'oral solute', dose: '15–60 g a day, by mouth or tube',
        give: ['Pulls water out through the kidney', 'Mix with juice: bitter'], hold: ['BUN will rise: expected', 'Liver failure: ask first', 'Nausea; Na⁺ rising too fast'] },
      { id: 'sal', group: 's', name: 'Salt tablets + furosemide', icon: 'pill', tag: 'oral solute', dose: 'Low-dose loop diuretic + oral NaCl per order',
        give: ['Loop diuretic stops the kidney concentrating urine', 'Salt replaces what is lost'], hold: ['Heart failure, edema', '<b>K⁺ low</b>, creatinine up, BP low', 'One trial: no better than fluid restriction alone, with more low K⁺ and kidney injury'] },
      { id: 'tol', group: 's', name: 'Tolvaptan', icon: 'lock', tag: 'boxed warning', dose: '15 mg by mouth once a day (many experts start with 7.5 mg); start in hospital',
        give: ['Blocks ADH at the kidney', 'Let the patient <b>drink to thirst</b>', 'Na⁺ every 6–8 h at first'], hold: ['Seizing or needs a fast rise', 'Dry, no thirst, can’t drink, liver disease', 'Within a day of 3% saline', '<b>Clarithromycin, azole antifungals, ritonavir</b>: they push the level up. Call pharmacy'] }
    ]
  };

  /* ---------- 6) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'bolt', label: 'Seizure or herniation', when: 'Na⁺ falling fast', sev: 'critical', signs: ['Vomiting, drowsier, seizure', 'One big pupil, slow pulse + high BP'], do: ['Side, airway, O₂, <b>call</b>', '3% saline per order. Benzodiazepine helps, but <b>sodium stops it</b>'] },
      { icon: 'drop', label: 'Pale flood of urine', when: 'cause fixed or 3% running', sev: 'critical', signs: ['Over 100 mL/h and watery', 'Na⁺ jumps between labs'], do: ['Na⁺ now, call', 'D5W ± desmopressin per order'] },
      { icon: 'brain', label: 'Osmotic demyelination', when: 'days after a fast rise', sev: 'severe', signs: ['Better, then worse: slurred speech, can’t swallow', 'Weak arms and legs, locked-in'], do: ['Airway + swallow check, neuro consult', 'Call at once: the team may lower Na⁺ again. Prevention is still best'] },
      { icon: 'warn', label: 'Restricting the wrong patient', when: 'after a subarachnoid bleed', sev: 'severe', signs: ['HR up, BP down, weight down, lots of urine', 'New weakness: vasospasm'], do: ['Question the fluid restriction', 'Isotonic or 3% saline per order'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  D.case = {
    title: 'Mr. T, 68, 70 kg',
    intro: 'Pneumonia, sertraline for 3 weeks, barely eating. Confused for 3 days, now <b>seizing</b>. Na⁺ 112, K⁺ 3.0, urine osm 616, no edema.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'na', label: 'Na⁺', unit: 'mEq/L' }, { key: 'uoh', label: 'Urine', unit: 'mL/h' }],
    ranges: { uoh: { lo: 30, hi: 200, critLo: 15, critHi: 300 }, na: { lo: 135, hi: 145, critLo: 125, critHi: 155 } },
    start: { hr: 122, sbp: 158, dbp: 88, na: 112, uoh: 25 },
    steps: [
      { label: 'Seizing', cue: 'On his side, O₂ on, lorazepam given. One good forearm IV. What treats the cause?', options: [
        { text: '0.9% saline 1 L as a rapid bolus', why: 'His urine is more concentrated than saline: he would keep the water.' },
        { text: '3% saline 100 mL over 10 min', ok: true, why: 'Severe symptoms = bolus now, per order. A good peripheral IV is acceptable. Waiting for a central line costs brain.' },
        { text: 'Fluid restriction to 800 mL a day', why: 'Right for later. Too slow for a seizure.' },
        { text: 'Tolvaptan 15 mg down a feeding tube', why: 'Hours to work and unpredictable. Not for emergencies.' }], after: { hr: 98, sbp: 138, dbp: 78, na: 115 } },
      { label: 'After 2', cue: 'Two boluses in. Seizure stopped, he opens his eyes and answers. Na⁺ 115. Now?', options: [
        { text: 'Third bolus: Na⁺ is still only 115', why: 'Boluses are for symptoms, and those have stopped.' },
        { text: '3% saline drip until Na⁺ reaches 135', why: 'That is +23. His limit is 8 in 24 h: low K⁺ and poor nutrition make him high risk.' },
        { text: 'No more 3%; Na⁺ again in 2 hours', ok: true, why: 'Brain safe, now go slow. Ceiling for the first 24 h: 112 + 8 = 120. Write it down.' },
        { text: 'Recheck the sodium tomorrow morning', why: 'Na⁺ can jump within hours once the cause is treated.' }] },
      { label: 'Order', cue: 'New order: "KCl 40 mEq by mouth, 0.9% saline at 125 mL/h." What do you do?', vitals: { na: 117, hr: 88 }, options: [
        { text: 'Run both: low sodium needs sodium', why: 'He has a water problem, not a salt problem.' },
        { text: 'Hold both until the sodium is normal', why: 'Low K⁺ raises his risk of nerve damage. It needs treating.' },
        { text: 'Give the saline, but question the KCl', why: 'The other way round.' },
        { text: 'Give the KCl, but question the saline', ok: true, why: 'With urine osm 616, a liter of saline leaves about 500 mL of water behind. KCl is right, but <b>K⁺ also raises Na⁺</b>: count it in.' }] },
      { label: '12 h', cue: 'Urine 300 mL/h and pale. Na⁺ 121. He feels great.', vitals: { hr: 84, sbp: 126, dbp: 72, na: 121, uoh: 300 }, options: [
        { text: 'Call: D5W and desmopressin, hourly Na⁺', ok: true, why: '+9 in 12 h, over his limit of 8. ADH has switched off and water is pouring out. Give water back, close the doors, aim for 120 or less.' },
        { text: 'Good news: keep going, check in 6 hours', why: 'Nerve damage shows up days later, when it is too late.' },
        { text: 'Tighten fluid restriction to 500 mL a day', why: 'That pushes Na⁺ up even faster.' },
        { text: 'Furosemide to help the kidneys along', why: 'He is already losing too much water.' }], after: { na: 119, uoh: 60 } },
      { label: 'Day 4', cue: 'Na⁺ 119 at 24 h, 128 today. Alert, eating. A visitor asks why the water jug is gone.', vitals: { hr: 76, sbp: 124, dbp: 72, na: 128, uoh: 55 }, options: [
        { text: '"He can drink freely, he is cured now."', why: 'Na⁺ is still low and the cause is only partly treated.' },
        { text: '"All drinks count: under a liter a day."', ok: true, why: 'Soup, ice, tea and IV count too. Offer mouth care and small cups. Sertraline stays off; plan a repeat chest image to rule out a tumor.' },
        { text: '"No water, but juice and tea are fine."', why: 'They are water too.' },
        { text: '"He is dehydrated, so bring him soup."', why: 'He has too much water, not too little.' }] }
    ],
    summary: '<b>Take-home:</b> seizure = 3% saline bolus. Then stop, set the ceiling, watch the urine. Pale flood = Na⁺ about to overshoot. Restrict fluid only when the patient is not dry.'
  };

  /* ---------- 8) quiz ---------- */
  D.quiz = [
    { tag: 'Recognize', plan: [TP.siadh, TP.fe],
      q: 'A patient with small-cell lung cancer is confused. Which findings BEST fit SIADH?',
      options: ['Na⁺ 124, urine osm 60, edema', 'Na⁺ 152, urine osm 90, dry mouth', 'Na⁺ 122, urine osm 480, no edema', 'Na⁺ 126, urine osm 510, BP 84/50'], answer: 2,
      why: 'Low Na⁺, urine that is too concentrated, and a normal volume. With a low BP think salt wasting or another cause of volume loss.' },
    { tag: 'First move', plan: [TP.siadh, TP.emerg],
      q: 'A patient with SIADH and Na⁺ 110 has a generalized seizure. The airway is protected. Which order is the PRIORITY?',
      options: ['Fluid restriction, 800 mL/day', '3% saline 100 mL IV bolus', '0.9% saline 1 L IV bolus', 'Furosemide 40 mg IV push'], answer: 1,
      why: 'Severe symptoms mean brain swelling. A small hypertonic bolus raises Na⁺ a few points and pulls water out of the brain.' },
    { tag: 'Goal', plan: [TP.siadh, TP.resp],
      q: 'After two boluses of 3% saline, Na⁺ is up from 108 to 113 and the seizures have stopped. What comes next?',
      options: ['A third bolus to reach 120', 'A 3% infusion to reach 130', 'Free water to bring it back', 'No more boluses; recheck soon'], answer: 3,
      why: 'A rise of 4–6 is enough to control severe symptoms. From here the danger is going too fast.' },
    { tag: 'Too fast?', plan: [TP.fe, TP.resp],
      q: 'A malnourished patient with chronic hyponatremia had Na⁺ 106. Fourteen hours later it is 117 and urine is 350 mL/h. What should the nurse expect?',
      options: ['D5W and desmopressin', 'Tolvaptan by mouth', 'More 3% saline', 'Tighter fluid limits'], answer: 0,
      why: '+11 in 14 h; the limit is 8 in 24 h for a high-risk patient. Give water, stop the water loss, check Na⁺ hourly.' },
    { tag: 'SIADH or not?', plan: [TP.fe, TP.emerg],
      q: 'Seven days after a subarachnoid hemorrhage: Na⁺ 126, urine 280 mL/h, HR 118, BP 94/52, 3 kg weight loss. Which order should the nurse question?',
      options: ['Isotonic saline infusion', 'Fludrocortisone', '3% saline infusion', 'Fluid limit of 1 L/day'], answer: 3,
      why: 'This patient is dry: salt wasting until proven otherwise. Restricting fluid raises the risk of vasospasm and stroke.' },
    { tag: 'Why worse?', plan: [TP.siadh, TP.meds],
      q: 'A patient with SIADH has urine osmolality of 640 mOsm/kg. After 2 L of 0.9% saline, Na⁺ falls from 125 to 121. What explains this?',
      options: ['The saline was given through a small IV', 'Salt was excreted, water was kept', 'The laboratory sample was hemolyzed', 'Saline is a hypotonic fluid'], answer: 1,
      why: '2 L of saline carries 616 mOsm. At 640 mOsm/L the kidney clears that in about 1 L of urine, so the other liter stays as water.' },
    { tag: 'Drug safety', plan: [TP.siadh, TP.meds],
      q: 'A patient with SIADH takes the first dose of tolvaptan. Which plan is SAFEST?',
      options: ['Sodium checks every few hours, drink to thirst', 'Sodium check tomorrow, 500 mL fluid limit', 'Discharge today, sodium check in a week', 'Sodium checks hourly, nothing by mouth'], answer: 0,
      why: 'It blocks ADH and can cause a rapid rise. Start in hospital, check Na⁺ often, and do not combine the first day with a fluid restriction.' },
    { tag: 'Cause', plan: [TP.siadh, TP.meds],
      q: 'Na⁺ has fallen from 138 to 127 in two weeks. Volume status is normal. Which new drug is the MOST likely cause?',
      options: ['Metoprolol', 'Atorvastatin', 'Sertraline', 'Levothyroxine'], answer: 2,
      why: 'SSRIs are a classic cause of SIADH, mostly in the first weeks and in older adults. Carbamazepine is another.' }
  ];

  /* ---------- 9) references ---------- */
  D.refs = {
    list: [
      'Martin-Grace J, Tomkins M, O’Reilly MW, Thompson CJ, Sherlock M. Approach to the patient: hyponatremia and the syndrome of inappropriate antidiuresis (SIAD). J Clin Endocrinol Metab. 2022;107(8):2362. doi:10.1210/clinem/dgac245',
      'Sumi H, Tominaga N, Fujita Y, Verbalis JG, et al. Treatment of hyponatremia: comprehension and best clinical practice. Clin Exp Nephrol. 2025;29(3):249. doi:10.1007/s10157-024-02606-3',
      'Sterns RH, Rondon-Berrios H, Adrogué HJ, et al. Treatment guidelines for hyponatremia: stay the course. Clin J Am Soc Nephrol. 2024;19(1):129. doi:10.2215/CJN.0000000000000244',
      'Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol. 2014;170(3):G1-G47.',
      'Verbalis JG, Goldsmith SR, Greenberg A, et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. Am J Med. 2013;126(10 Suppl 1):S1-S42.',
      'Ayus JC, Moritz ML, Fuentes NA, et al. Correction rates and clinical outcomes in hospitalized adults with severe hyponatremia: a systematic review and meta-analysis. JAMA Intern Med. 2025;185(1):38-51. doi:10.1001/jamainternmed.2024.5981',
      'Huang SS, Sung CW, Huang CT, et al. Safety of peripheral intravenous administration of hypertonic saline: a systematic review and meta-analysis. Front Med. 2025;12. doi:10.3389/fmed.2025.1704530',
      'Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 guideline for the management of patients with aneurysmal subarachnoid hemorrhage: a guideline from the American Heart Association/American Stroke Association. Stroke. 2023;54:e314-e370. doi:10.1161/STR.0000000000000436',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: Martin-Grace 2022, Sumi 2025 and Sterns 2024 were read online (figures not viewed); the 2013 US and 2014 European limits come from these reviews. The other articles and the urea dose were checked in abstracts or summaries only. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
