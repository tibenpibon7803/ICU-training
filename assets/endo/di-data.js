/*
 * Diabetes insipidus (DI) — STANDARD-format lesson (Endocrine 1b). Page data for ShockUI + CardioUI + LessonUI + EndoUI
 * (component formats: notes at the top of shock.js, cardio.js, lesson.js and assets/endo/endo.js: faucet, versus, triphasic, wdef).
 * The full DI vs SIADH vs cerebral salt wasting table lives in siadh.html#compare; it is linked, not repeated.
 *
 * SOURCES. [F] = full text opened, relevant sections read (figures not viewed). [S] = abstract or search summary ONLY.
 *  [F] Newell-Price 2025 (PMC11747752): new names AVP-D / AVP-R; hypotonic polyuria > 50 mL/kg/24 h with urine osm < 300; after
 *      desmopressin a rise > 50% = complete central, no real rise = nephrogenic, partial forms in between (not taught in detail here);
 *      copeptin ≥ 21.4 pmol/L unstimulated = nephrogenic, ≤ 4.9 after stimulation = central; causes incl. lithium, high Ca, low K;
 *      osmotic diuresis (glucose, mannitol, urea) and large isotonic volumes as mimics.
 *  [F] Martin-Grace 2022 (PMC9282351): SIAD treatment and 3% saline for the day-6 low Na+.
 *  [S] Tomkins 2022 (doi 10.1210/clinem/dgac381): central DI in adults, perioperative DI. Full text blocked during preparation.
 *  [F] ESE/ES joint guideline, 2026 public draft: parenteral desmopressin start 0.25-1 mcg, effect 8-12 h (Table 5); phases start 12-48 h, day 4-14,
 *      day 7-28 (Fig 4); post-op dosing as needed (R 3.2); no withholding before procedures in proven DI (4.a); low Na+ on desmopressin (Table 7).
 *  [S] All three phases in about 1-3% of pituitary operations.
 *  [S] Desmopressin label: 2-4 mcg a day IV/SC in 1-2 doses; hyponatremia warning; CrCl < 50 contraindicated (older label); not for
 *      nephrogenic DI. Label itself could not be opened.
 *  [S] Canadian donor guideline (Ball 2020) and Canadian standing orders 2020: donor DI = urine > 4 mL/kg/h; desmopressin 1-4 mcg IV, then
 *      1-2 mcg every 6 h; vasopressin up to 2.4 units/h (= 0.04 units/min); Na+ target 135-155.
 *      ANZICS: vasopressin 0.5-2 units/h (0.008-0.033 units/min).
 *  [S] Call triggers: urine > 250-300 mL/h for 2-3 h with SG < 1.005 (institutions differ).
 *  [S] Water deficit = TBW x (Na/140 - 1); TBW 0.6 / 0.5 / 0.45 x weight; pace ≤ 0.5 mEq/L/h, about 10 mEq/L in 24 h. Usual teaching;
 *      recent cohorts and meta-analyses in adults do not agree on whether faster is harmful.
 *  [S] Amiloride 10 mg a day for 6 weeks in lithium users (Bedford 2008). No hydrochlorothiazide dose verified: none is given on the card.
 *  Teaching assumptions (no source): the numbers of the faucet model, unseen losses 0.5-1 L/day, SG = 1 + urine osm / 35,000.
 *
 * PATIENT (fictional; bedside, calculator, case): Ms. K, 34, she / her, 60 kg, TBW 0.5 x 60 = 30 L, pituitary surgery.
 *   18 h   Na 156, glu 117, BUN 21 → osm 2x156 + 6.5 + 7.5 = 326; urine 450 mL/h, osm 110, SG 1.002; MAP (88 + 2x52)/3 = 64
 *          deficit 30 x (156/140 - 1) = 3.43 L; to 146 in 24 h: 30 x (156/146 - 1) = 2.05 L ≈ 85 mL/h + ongoing losses
 *   +6 h   Na 152 (-4 in 6 h = 0.67/h = 16/day); urine 50 mL/h, SG 1.018
 *   day 6  Na 127 → osm 265; urine 25 mL/h, SG 1.020
 * Calculator preset 2: 80 kg x 0.6 = 48 L, Na 160 → 6.86 L. Quiz: 35 x (154/140 - 1) = 3.5 L; 164 → 157 in 8 h = 0.88/h = 21/day.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '1b. Diabetes insipidus' }],
    end: 'Done with DI?',
    next: { pre: 'Next', label: 'SIADH: the faucet wide open', href: 'siadh.html' },
    endLinks: [
      { label: 'Compare: DI vs SIADH vs salt wasting', href: 'siadh.html#compare', icon: 'scale' },
      { label: 'Related: HHS (osmotic diuresis)', href: 'hhs.html', icon: 'drop' },
      { label: 'Related: Hypovolemic shock (the empty tank)', href: '../shock/hypovolemic.html', icon: 'tank' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Diabetes Insipidus (DI)',
    lead: 'No working ADH, so the kidney can’t hold water. Liters of pale urine out, sodium up. Give back water, bring back the hormone, then watch for the swing the other way.',
    eyebrow: 'CCRN test plan · Endocrine 1b',
    format: { type: 'standard', min: 20 },
    hero: ['#0b2545', '#0e5a70', '#e0a100'],
    chips: ['Urine pale, > 250–300 mL/h', 'SG < 1.005', 'Na⁺ high', 'Serum osm high', 'Desmopressin + water', 'Na⁺ down ≤ 10 a day'],
    sections: [
      { id: 'faucet', nav: 'ADH faucet', title: 'The key picture: the ADH faucet', sub: 'ADH opens water doors in the kidney. Move the slider and watch the bag and the blood.', components: ['faucet', 'spot'],
        links: [{ label: 'DI vs SIADH vs salt wasting', href: 'siadh.html#compare', ghost: true }] },
      { id: 'types', nav: 'Two types', title: 'Where is the break: brain or kidney?', sub: 'Same flood, different fix. Tap a row to see why.', components: ['versus', 'triphasic'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: Ms. K', sub: 'Pick a moment, then tap the numbered chips.', components: ['bedside'] },
      { id: 'water', nav: 'Water', title: 'How much water, how fast?', sub: 'Work out what is missing, then give it back slowly.', components: ['wdef'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it in order', sub: 'Pressure, hormone, water, then hourly numbers.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: Ms. K, six days', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    di: 'Diabetes insipidus (DI)', siadh: 'Syndrome of inappropriate [sic] of antidiuretic hormone secretion (SIADH)', fe: 'Fluid and electrolyte imbalances', bd: 'Brain death',
    lytes: 'Manage patient fluid and electrolyte balance', resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', ns: 'neurosurgical procedures (e.g., craniotomy, craniectomy, clipping)', donor: 'organ donation'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine', icon: 'drop', items: ['b. ' + TP.di, { text: 'g. ' + TP.siadh, href: 'siadh.html' }] },
      { label: 'Multisystem', icon: 'grid', items: ['8. ' + TP.fe] },
      { label: 'Neurological', icon: 'brain', items: ['b. ' + TP.bd] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.meds, TP.ns, TP.donor] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.resp, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Medications and the nursing actions are General; neurosurgical procedures is Neurological; organ donation is Multisystem.'
  };

  /* ---------- 1) key picture ---------- */
  D.faucet = {
    start: 0, resist: true,
    note: '<b>ADH</b> = antidiuretic hormone = vasopressin (AVP). Teaching model: the DI end assumes the patient can’t drink enough. New names: <b>AVP deficiency</b> (central) and <b>AVP resistance</b> (nephrogenic). The exam still says DI.'
  };
  D.spot = {
    title: 'Is it really DI?', prompt: 'All three have a full urine bag. Check osmolality, not just volume.', cols: 3,
    labels: { next: 'Next patient', again: 'Play again', perfect: 'perfect: you checked the urine, not just the volume.', retry: 'right. Try them again.' },
    options: [{ id: 'di', label: 'DI', icon: 'drop', sev: 'severe' }, { id: 'osm', label: 'Osmotic diuresis', icon: 'cube', sev: 'moderate' }, { id: 'mob', label: 'Fluid coming off', icon: 'tank', sev: 'normal' }],
    cases: [
      { clues: ['420 mL/h · SG 1.002', 'Urine osm 110', 'Na⁺ 151, head injury'], answer: 'di', why: 'Dilute urine while Na⁺ is high. A healthy kidney would be saving water.' },
      { clues: ['380 mL/h · urine osm 390', 'Got mannitol 2 h ago', 'Na⁺ 146'], answer: 'osm', why: 'Something in the urine is pulling water with it: mannitol, glucose or urea. Urine osmolality is not low. Always check a glucose.' },
      { clues: ['300 mL/h · urine osm 340', '+9 L after sepsis, now better', 'Na⁺ 140, BP stable'], answer: 'mob', why: 'Resuscitation fluid is leaving. Na⁺ stays normal and urine is not very dilute. Do not chase it with more fluid.' }
    ]
  };

  /* ---------- 2) central vs nephrogenic + triphasic ---------- */
  D.versus = {
    a: { label: 'Central', sub: 'AVP deficiency: the brain sends none', art: 'pit' }, b: { label: 'Nephrogenic', sub: 'AVP resistance: the kidney can’t hear it', art: 'kid' },
    rows: [
      { label: 'Usual causes', icon: 'search', a: '<b>Pituitary surgery</b>, head injury, tumor, brain death', b: '<b>Lithium</b>, high Ca²⁺, low K⁺', why: 'Central: the gland or its stalk is hurt. Nephrogenic: a drug or an electrolyte blocks the kidney’s reply. Amphotericin B and aminoglycosides can do it too.' },
      { label: 'Urine osm after desmopressin', icon: 'flask', a: 'Jumps <b>&gt; 50%</b>', b: '<b>Hardly moves</b>', why: 'Give the missing hormone and a healthy kidney obeys. Partial forms and habitual water drinkers fall in between, so results are read with the sodium.', bar: { min: 0, max: 800, a: [300, 700], b: [80, 160], norm: [80, 130] } },
      { label: 'Copeptin (blood)', icon: 'flask', a: 'Stays <b>low</b> when stimulated', b: 'High: <b>≥ 21.4</b> pmol/L', why: 'Copeptin is released together with ADH and is easier to measure. High level + dilute urine = plenty of hormone, deaf kidney.' },
      { label: 'Main treatment', icon: 'syringe', a: '<b>Desmopressin</b> + water', b: '<b>Remove the cause</b>, low salt, thiazide ± amiloride', why: 'Desmopressin is not a treatment for nephrogenic DI. A thiazide makes the kidney reabsorb more salt and water early on, so less reaches the broken duct.' }
    ]
  };
  D.triphasic = {
    title: 'After pituitary surgery: three phases', days: 14, ticks: [0, 5, 10],
    phases: [
      { label: 'DI', when: 'first 1–2 days on', from: 0.6, to: 5, sev: 'moderate', text: '<b>The gland is stunned: no ADH.</b> Pale urine floods out, Na⁺ climbs. Desmopressin dose by dose, not on autopilot.' },
      { label: 'SIADH', when: 'starts about day 4–14', from: 5, to: 10, sev: 'critical', text: '<b>Dying cells leak stored ADH.</b> Urine drops, Na⁺ falls. <b>Stop desmopressin</b>, limit water, check Na⁺. This is the dangerous one: it looks like recovery.' },
      { label: 'DI again', when: 'from about day 7–28', from: 10, to: 14, sev: 'severe', text: '<b>Stores are empty.</b> DI returns and is often permanent. Not everyone goes through all three; most post-op DI is brief.' }
    ],
    urine: [[0, 0.22], [0.8, 0.3], [1.8, 0.92], [4, 0.85], [5.8, 0.12], [9.3, 0.1], [10.8, 0.75], [14, 0.86]]
  };

  /* ---------- 3) bedside ---------- */
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'Neuro ICU · Bed 4', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Every hour: <b>urine volume + color + SG</b>. Pale urine and a rising Na⁺ in someone who can’t drink is DI until proven otherwise.',
    extras: [{ key: 'uoh', label: 'Urine', unit: 'mL/h' }, { key: 'na', label: 'Na⁺', unit: 'mEq/L' }, { key: 'sg', label: 'Urine SG', unit: '', dec: 3 }],
    ranges: { hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 70, hi: 105, critLo: 65 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 30 }, temp: { lo: 36, hi: 38, critHi: 39 }, uoh: { lo: 30, hi: 200, critLo: 15, critHi: 300 }, na: { lo: 135, hi: 145, critLo: 125, critHi: 155 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patient. <b>Ms. K:</b> 34, 60 kg, pituitary tumor removed through the nose.',
    stages: [
      { id: 'h18', label: '18 hours after surgery', short: '18 h', sub: 'Na⁺ 156', sev: 'critical', tag: 'DI',
        vitals: { hr: 118, sbp: 88, dbp: 52, spo2: 97, rr: 18, temp: 37.0, pleth: 0.45, rhythm: 'stach', uoh: 450, na: 156, sg: 1.002 },
        patient: { pallor: 0.25, dry: 1, mental: 2, rr: 18, neck: -1, urine: 1, conc: -1 },
        info: { story: 'Sleepy from sedation and nausea, not drinking. Begs for ice water when awake.', labs: 'Serum osm 326 · urine osm 110 · glucose 117', plan: 'Call neurosurgery. Isotonic bolus for the BP, then desmopressin + water' } },
      { id: 'd6', label: 'Day 6', short: 'Day 6', sub: 'Na⁺ 127', sev: 'severe', tag: 'SIADH phase',
        vitals: { hr: 78, sbp: 124, dbp: 72, spo2: 98, rr: 16, temp: 36.9, pleth: 0.9, rhythm: 'sinus', uoh: 25, na: 127, sg: 1.020 },
        patient: { pallor: 0.05, dry: 0, mental: 1, rr: 16, neck: 0, urine: 0.12, conc: 0.95 },
        info: { story: 'New headache and nausea. Still on twice-daily desmopressin and sipping water all day.', labs: 'Serum osm 265 · urine osm 700 · glucose 108', plan: 'Hold desmopressin, limit water, recheck Na⁺, call' } }
    ],
    hotspots: [
      { id: 'urine', x: 500, y: 340, ax: 415, ay: 320, icon: 'kidney', title: 'Urine', short: 'Urine', look: ['Like water: SG under 1.005', '> 250–300 mL/h for 2–3 hours: call'], now: ['450 mL/h, clear as water', '25 mL/h, dark'] },
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation', look: ['High Na⁺: restless, then drowsy', 'Low Na⁺: headache, confusion, seizure'], now: ['Restless, then drowsy', 'Headache, slow answers'] },
      { id: 'thirst', x: 96, y: 150, ax: 200, ay: 156, icon: 'drop', title: 'Thirst + mouth', short: 'Thirst', look: ['Craves cold water', 'Thirst is the safety net. No access to water = danger'], now: ['Dry, cracked lips', 'Moist'] },
      { id: 'vol', x: 420, y: 120, ax: 256, ay: 172, icon: 'heart', title: 'Volume', short: 'Volume', look: ['Flat neck veins, fast pulse, low BP', 'Weigh daily'], now: ['HR 118, refill 4 s, −3 kg', 'HR 78, refill 2 s'] },
      { id: 'nose', x: 300, y: 64, ax: 224, ay: 150, icon: 'eye', title: 'Nose + eyes', short: 'Nose', look: ['Clear drip from the nose: CSF leak', 'New vision loss: call now', 'Nasal packing: no nasal spray'], now: ['Packing dry, vision full', 'No drip'] }
    ]
  };

  /* ---------- 4) water deficit ---------- */
  D.wdef = {
    start: { kg: 60, f: 0.5, na: 156 }, drop: 10,
    bodies: [{ f: 0.6, label: 'man' }, { f: 0.5, label: 'woman, older man' }, { f: 0.45, label: 'older woman' }],
    presets: [
      { label: 'Ms. K, 60 kg', vals: { kg: 60, f: 0.5, na: 156 }, say: '<b>Ms. K:</b> 3.4 L short. About 2.1 L in the first 24 h, <b>plus</b> what she is still losing.' },
      { label: 'On lithium, 80 kg', vals: { kg: 80, f: 0.6, na: 160 }, say: '<b>Found down on day 3, Na⁺ 160:</b> 6.9 L short, two days at least. Desmopressin won’t help him.' }
    ],
    note: 'An estimate, not an order: recheck Na⁺ and adjust. <b>Pace:</b> usual teaching is no more than 0.5 per hour, about 10 mEq/L in 24 h. If the rise is only hours old, the team may go faster. Adult evidence for the exact limit is weak.'
  };

  /* ---------- 5) fix it + cards ---------- */
  D.fix = { steps: [
    { icon: 'search', title: 'Prove it, call it', bullets: ['Same moment: serum Na⁺ + osmolality, urine osmolality or SG, glucose', 'Dilute urine (osm &lt; 300) with a high Na⁺ = DI'], more: 'Full polyuria definition: over 50 mL/kg in 24 h (3 L for 60 kg).' },
    { icon: 'heart', title: 'Low BP? Volume first', bullets: ['<b>Isotonic fluid</b> until the pressure is safe', 'Then switch: 0.9% saline will not fix the water loss'], warn: 'D5W does not fill the vessels. It is water, not volume.' },
    { icon: 'syringe', title: 'Bring back the hormone', bullets: ['<b>Desmopressin</b> IV or SC per order', 'Works within an hour or two; check urine SG', 'Next dose only when the flood returns'] },
    { icon: 'drop', title: 'Give water back slowly', bullets: ['Best: drinking or <b>water by tube</b>. If not: D5W', 'Na⁺ down <b>no more than 10 in 24 h</b>', 'Urine slows? <b>Cut the fluids too</b>'], warn: 'Watch the glucose with fast D5W: sugar in the urine starts a new flood.' },
    { icon: 'clock', title: 'Hourly eyes', bullets: ['Urine + I&amp;O every hour, SG with each big void', 'Na⁺ every 2–4 h at first, daily weight', 'Neuro check each time'] },
    { icon: 'kidney', title: 'If it is nephrogenic', bullets: ['Stop lithium with psychiatry; fix Ca²⁺ and K⁺', 'Low salt, always water in reach', 'Thiazide ± amiloride; sometimes an NSAID'], more: 'Do not run 0.9% saline as the main fluid here: the kidney dumps its water and keeps its salt, and Na⁺ climbs.' }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'c',
    groups: [{ id: 'c', label: 'Central DI' }, { id: 'f', label: 'Fluids' }, { id: 'n', label: 'Nephrogenic' }],
    items: [
      { id: 'dda', group: 'c', name: 'Desmopressin (DDAVP)', icon: 'syringe', tag: 'main treatment', dose: 'IV or SC per order. Label: 2–4 mcg a day in 1–2 doses. The 2026 draft guideline starts lower: 0.25–1 mcg. Works for 8–12 h',
        give: ['After surgery: one dose, then wait until urine is pale and high again', 'Known DI: keep the usual dose, even when NPO', 'Saves water only: it does not raise BP'], hold: ['<b>Na⁺ low or falling fast</b>, urine already small', 'Fluids still running at the flood rate', 'CrCl &lt; 50: contraindicated on some labels. Ask first'] },
      { id: 'avp', group: 'c', name: 'Vasopressin drip', icon: 'pump', tag: 'high alert', dose: 'Organ donor protocols: about 0.5–2.4 units/h (0.01–0.04 units/min), titrated to urine output',
        give: ['DI <b>and</b> low BP, e.g. brain-dead organ donor', 'Short-acting: easy to turn down', 'For DI it is titrated to urine. For septic shock it is a fixed dose'], hold: ['Chest pain, cold blue fingers, gut pain', 'Not a central line? Ask, watch the IV site', 'Urine &lt; 0.5 mL/kg/h, or Na⁺ low or falling too fast: call to turn it down'] },
      { id: 'wat', group: 'f', name: 'Water: by mouth, tube or D5W', icon: 'drop', tag: 'free water', dose: 'By the deficit + ongoing losses, per order',
        give: ['Gut first if it works', 'D5W by pump, glucose checks'], hold: ['Na⁺ falling over 0.5 per hour', 'Urine slows after desmopressin', 'Glucose climbing'] },
      { id: 'iso', group: 'f', name: 'Isotonic crystalloid', icon: 'tank', tag: 'for pressure', dose: 'Bolus per order while hypotensive',
        give: ['MAP &lt; 65, fast pulse, slow refill', 'Reassess after each bolus'], hold: ['BP restored: change to water', 'Nephrogenic DI: saline can push Na⁺ up'] },
      { id: 'hctz', group: 'n', name: 'Hydrochlorothiazide', icon: 'pill', tag: 'oral', dose: 'By mouth, dose per order',
        give: ['Sounds odd, works: less water reaches the duct', 'With a low-salt diet'], hold: ['Low K⁺ (makes DI worse), dehydration', 'On lithium: it raises the level'] },
      { id: 'ami', group: 'n', name: 'Amiloride', icon: 'pill', tag: 'lithium DI', dose: '10 mg a day in a small trial with lithium users; per order',
        give: ['Keeps lithium out of the duct cells', 'Saves K⁺, pairs with a thiazide'], hold: ['<b>K⁺ &gt; 5.5</b>', 'Kidney failure, potassium supplements'] }
    ]
  };

  /* ---------- 6) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'drop', label: 'Can’t drink', when: 'intubated, NPO, confused, no thirst', sev: 'critical', signs: ['Urine > 250–300 mL/h, SG &lt; 1.005', 'Na⁺ climbing hour by hour'], do: ['Call: don’t wait for the morning lab', 'Known DI patient: NPO is <b>no reason to skip desmopressin</b>. Ask for IV or SC. Na⁺ low? Call before the dose'] },
      { icon: 'brain', label: 'Overshoot: low Na⁺', when: 'desmopressin + fluids still running', sev: 'critical', signs: ['Urine suddenly small and dark', 'Headache, vomiting, confusion, seizure'], do: ['Stop the water and D5W. Na⁺ now, <b>call before the next dose</b>', 'Mild signs: it may be held for a short time. Seizure or coma: 3% saline per order, and <b>don’t stop desmopressin completely</b>', 'Then urine every hour: if the flood returns, Na⁺ can jump'] },
      { icon: 'heart', label: 'Hypovolemic shock', when: 'losses not matched', sev: 'severe', signs: ['HR up, BP down, slow refill', 'Lactate rising while urine still pours'], do: ['Isotonic bolus: high urine is <b>not</b> good perfusion here', 'Then treat the DI'] },
      { icon: 'user', label: 'Organ donor', when: 'after brain death', sev: 'severe', signs: ['Pale flood + BP collapse', 'Na⁺ up: worse for the organs'], do: ['Call the organ procurement team’s protocol', 'Vasopressin if unstable; desmopressin if stable. Na⁺ goal <b>135–155</b>'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  D.case = {
    title: 'Ms. K, 34, 60 kg',
    intro: '18 hours after pituitary surgery. Urine <b>450 mL/h</b> for the last 2 hours, clear as water. She is drowsy and not drinking.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'uoh', label: 'Urine', unit: 'mL/h' }, { key: 'na', label: 'Na⁺', unit: 'mEq/L' }],
    ranges: { uoh: { lo: 30, hi: 200, critLo: 15, critHi: 300 }, na: { lo: 135, hi: 145, critLo: 125, critHi: 155 } },
    start: { hr: 104, sbp: 100, dbp: 60, uoh: 450, na: 140 },
    steps: [
      { label: 'Notice', cue: 'The Na⁺ of 140 is from yesterday. What’s next?', options: [
        { text: 'Send Na⁺, osmolalities, SG, glucose now', ok: true, why: 'Paired blood and urine prove it. Glucose rules out sugar as the cause. Call neurosurgery at the same time.' },
        { text: 'Chart it: the surgical fluid is coming off', why: 'She got 1 L in surgery, and this urine is like water. Test it.' },
        { text: 'Hold all fluids until the urine slows down', why: 'Urine in DI does not slow when intake stops. She just dries out.' },
        { text: 'Ask for furosemide to clear the extra water', why: 'She is losing water already.' }], after: { hr: 118, sbp: 88, dbp: 52, na: 156 } },
      { label: 'Pressure', cue: 'Na⁺ 156, serum osm 326, urine osm 110, SG 1.002, glucose 117. MAP 64, refill 4 s. First fluid?', options: [
        { text: 'D5W at 450 mL/h to match the urine', why: 'D5W leaves the vessels, and at that speed Na⁺ would crash. Fix the pressure first.' },
        { text: 'LR bolus, then reassess the pressure', ok: true, why: 'Isotonic fluid stays in the vessels. Water comes right after.' },
        { text: '3% saline 100 mL for the high osmolality', why: 'That adds salt to a Na⁺ of 156.' },
        { text: 'Water by tube, 2 L over the next hour', why: 'Too fast, and it will not hold her pressure.' }], after: { hr: 92, sbp: 112, dbp: 66 } },
      { label: 'Hormone', cue: 'MAP 81. Urine still 450 mL/h. Which plan?', options: [
        { text: 'Desmopressin now; saline to match urine', why: 'She needs water, not salt.' },
        { text: 'Water only; save desmopressin for tomorrow', why: 'You would chase 10 L a day. She is missing the hormone.' },
        { text: 'Desmopressin and D5W; Na⁺ every 2–4 h', ok: true, why: 'Close the leak and refill. The team’s goal for her: no lower than 146 in 24 h.' },
        { text: 'Hydrochlorothiazide and a low-salt diet', why: 'That is for nephrogenic DI.' }], after: { hr: 84, sbp: 118, dbp: 70, uoh: 50, na: 152 } },
      { label: '6 h later', cue: 'Urine 50 mL/h, SG 1.018. Na⁺ 156 → 152 in 6 h. D5W is still at 200 mL/h.', options: [
        { text: 'Keep going: the sodium is coming down', why: '4 in 6 h is on course for 16 a day, past her goal of 10. And the leak is now shut, so at this rate Na⁺ will keep falling, faster.' },
        { text: 'Call, and cut the D5W rate right down', ok: true, why: 'The leak is shut, so every mL now stays in. This is how DI patients become hyponatremic.' },
        { text: 'Repeat desmopressin to hold the urine', why: 'Wait for the flood to return. A dose now traps more water.' },
        { text: 'Swap D5W for 3% saline to slow the fall', why: 'Less water is enough.' }] },
      { label: 'Day 6', cue: 'Headache and nausea. Urine 25 mL/h, SG 1.020, Na⁺ 127. The next desmopressin dose is due.', vitals: { hr: 78, sbp: 124, dbp: 72, uoh: 25, na: 127 }, options: [
        { text: 'Give the dose: missing it brings DI back', why: 'She has too much ADH today, not too little.' },
        { text: 'Give the dose, and push oral fluids', why: 'Both would drop Na⁺ further. Seizure is next.' },
        { text: 'Bolus 0.9% saline for the low urine output', why: 'She is not dry. Urine is small because ADH is high.' },
        { text: 'Hold the dose, limit water, call now', ok: true, why: 'Phase 2: stored ADH is leaking out. Na⁺ every few hours, seizure precautions, 3% saline per order if it gets severe. DI may return.' }] }
    ],
    summary: '<b>Take-home:</b> pale flood + rising Na⁺ = DI. Pressure first, then desmopressin and slow water. When the urine slows, slow the fluids. From about day 4, watch for the swing to low Na⁺.'
  };

  /* ---------- 8) quiz ---------- */
  D.quiz = [
    { tag: 'Recognize', plan: [TP.di, TP.lytes],
      q: 'A patient with a severe head injury has urine output of 380 mL/h for 3 hours. Which set of results BEST fits diabetes insipidus?',
      options: ['Na⁺ 128, urine osm 620, serum osm 262', 'Na⁺ 152, urine osm 105, serum osm 318', 'Na⁺ 141, urine osm 410, serum osm 292', 'Na⁺ 150, urine osm 780, serum osm 314'], answer: 1,
      why: 'Dilute urine while the blood is concentrated. With Na⁺ 150 and urine osm 780, the kidney is saving water properly: that is simple dehydration.' },
    { tag: 'First move', plan: [TP.di, TP.emerg],
      q: 'A patient with new central DI has BP 80/46, HR 128 and Na⁺ 158. Which order should the nurse carry out FIRST?',
      options: ['Isotonic crystalloid bolus', 'D5W at 300 mL/h', 'Free water 400 mL by tube', 'Oral hydrochlorothiazide 25 mg'], answer: 0,
      why: 'Perfusion first. Isotonic fluid fills the vessels; water and desmopressin follow as soon as the pressure is safe.' },
    { tag: 'Calculate', plan: [TP.fe, TP.lytes],
      q: 'A 70 kg woman has Na⁺ 154. Body water is 0.5 × weight. About how large is her water deficit?',
      options: ['1.5 L', '2.5 L', '3.5 L', '7 L'], answer: 2,
      why: '35 × (154 ÷ 140 − 1) = 35 × 0.1 = 3.5 L. Ongoing urine losses are extra.' },
    { tag: 'Too fast?', plan: [TP.fe, TP.resp],
      q: 'Na⁺ in a patient treated for long-standing hypernatremia went from 164 to 157 in 8 hours. What should the nurse do?',
      options: ['Continue: the goal is 140 by tonight', 'Report it and expect a slower water rate', 'Give an extra desmopressin dose', 'Change the fluid to 3% saline'], answer: 1,
      why: '7 in 8 h is about 0.9 per hour, on course for 21 a day. Usual teaching is no more than 0.5 per hour, about 10 a day: water rushes into brain cells.' },
    { tag: 'Which type?', plan: [TP.di, TP.resp],
      q: 'One hour after desmopressin, urine osmolality goes from 120 to 128 mOsm/kg. Which history BEST explains this?',
      options: ['Pituitary surgery yesterday', 'Skull fracture last night', 'Brain death declared today', 'Lithium for fifteen years'], answer: 3,
      why: 'No real response = the kidney can’t hear ADH (nephrogenic). The other three stop the hormone at its source, so desmopressin would work.' },
    { tag: 'Safety', plan: [TP.di, TP.meds],
      q: 'Two hours after desmopressin, urine falls from 500 to 40 mL/h. D5W is still running at 400 mL/h. What is the MAIN risk?',
      options: ['Hyponatremia with brain swelling', 'Rebound high sodium by tonight', 'Kidney injury from the dose', 'High blood pressure from the dose'], answer: 0,
      why: 'Water goes in and can’t get out. Fluids must be cut as soon as the urine slows.' },
    { tag: 'Post-op', plan: [TP.siadh, TP.ns],
      q: 'Seven days after pituitary surgery, a patient treated for DI has a headache, urine 20 mL/h and Na⁺ 126. What should the nurse expect?',
      options: ['Higher dose of desmopressin', 'Extra water through the feeding tube', 'Desmopressin held, water restricted', 'Isotonic boluses until urine rises'], answer: 2,
      why: 'Second phase: stored ADH leaks out and acts like SIADH. More hormone or more water would drop Na⁺ further.' },
    { tag: 'Organ donor', plan: [TP.donor, TP.bd],
      q: 'After brain death, a potential organ donor has urine of 600 mL/h, Na⁺ 157 and MAP 54 on norepinephrine. Which drug treats BOTH problems?',
      options: ['Desmopressin', 'Vasopressin', 'Furosemide', 'Phenylephrine'], answer: 1,
      why: 'Vasopressin replaces ADH and tightens the vessels. Desmopressin only saves water; it is the choice when the donor is stable.' }
  ];

  /* ---------- 9) references ---------- */
  D.refs = {
    list: [
      'Newell-Price J, Drummond JB, Gurnell M, et al. Approach to the patient with suspected hypotonic polyuria. J Clin Endocrinol Metab. 2025;110(2):e506. doi:10.1210/clinem/dgae565',
      'Christ-Crain M, Verbalis J, Atila C, et al. European Society of Endocrinology and Endocrine Society joint clinical guideline: diagnosis and treatment of AVP-deficiency. Draft with line numbers, 2026. www.endocrine.org',
      'Tomkins M, Lawless S, Martin-Grace J, Sherlock M, Thompson CJ. Diagnosis and management of central diabetes insipidus in adults. J Clin Endocrinol Metab. 2022;107(10):2701-2715. doi:10.1210/clinem/dgac381',
      'Ball IM, Hornby L, Rochwerg B, et al. Management of the neurologically deceased organ donor: a Canadian clinical practice guideline. CMAJ. 2020;192(14):E361-E369. doi:10.1503/cmaj.190631',
      'Bedford JJ, Weggery S, Ellis G, et al. Lithium-induced nephrogenic diabetes insipidus: renal effects of amiloride. Clin J Am Soc Nephrol. 2008;3(5):1324-1331. doi:10.2215/CJN.01640408',
      'Martin-Grace J, Tomkins M, O’Reilly MW, Thompson CJ, Sherlock M. Approach to the patient: hyponatremia and the syndrome of inappropriate antidiuresis (SIAD). J Clin Endocrinol Metab. 2022;107(8):2362. doi:10.1210/clinem/dgac245',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: Newell-Price 2025 and Martin-Grace 2022 were read online (figures not viewed). The other articles, the desmopressin label, donor protocol doses and the correction pace were checked in abstracts or summaries only. The 2023 book was used as the topic outline, not for doses. The joint European and US guideline on AVP deficiency was read as the 2026 public draft (its dose table, low-sodium table and three-phase figure included); check for the final version. It gives no donor doses and no correction pace for high sodium.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
