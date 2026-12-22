/*
 * Adrenal insufficiency — STANDARD-format lesson (Endocrine 1a). Page data for ShockUI + CardioUI + LessonUI + EndoUI (component formats:
 * notes at the top of shock.js, cardio.js, lesson.js and assets/endo/endo.js: hpa, grip).
 *
 * SOURCES. [F] = full text opened, relevant sections read (figures not viewed). [S] = abstract, guideline web page or search summary ONLY.
 *  [F] Bornstein 2016 (PMC4880116, primary adrenal insufficiency): crisis = hydrocortisone 100 mg IV at once, then 200 mg per 24 h (drip or
 *      50 mg every 6 h), 100 mg the next day, then taper to oral; 1,000 mL isotonic saline (or 5% glucose in saline) in the first hour;
 *      dextrose max single dose 25 g (its hypoglycemia row is written for children); treat before test results; draw cortisol + ACTH
 *      first; cosyntropin 250 mcg, cortisol at 30 or 60 min, < 18 mcg/dL = abnormal (assay dependent); morning cortisol < 5 + high ACTH;
 *      ACTH > 300 = maximum drive; fludrocortisone 50-100 mcg to start, not needed while hydrocortisone is > 50 mg a day; dexamethasone
 *      least preferred, no mineralocorticoid effect; sick-day rules (fever > 38 °C double, > 39 °C triple, 2-3 days; vomiting = 100 mg
 *      IM / SC / IV; major surgery or ICU illness = 100 mg, then 200 mg / 24 h); card, medical ID, injection kit; triggers (gastro-
 *      intestinal 32.6%, other infection 24.3%); starting T4 can set off a crisis; hypoglycemia rare in adults.
 *  [S] Beuschlein 2024 (endocrine.org guideline page read, article not): risk when BOTH 3-4 weeks or longer AND above about 4-6 mg/day of
 *      prednisone; suspected crisis = parenteral steroid + fluids whatever the type or dose taken. No fludrocortisone in steroid-induced
 *      disease: recommendation 2.12 on the guideline page.
 *  [S] Amrein 2018: 100 mg, then 200 mg / 24 h; low threshold in the ICU; checkpoint inhibitors (hypophysitis, adrenalitis).
 *  [S] Annane 2017 (CIRCI): no single test; random cortisol < 10 or rise < 9 mcg/dL after 250 mcg cosyntropin.
 *  [S] Chaudhuri 2024 (SCCM): steroids suggested in septic shock; not > 400 mg/day hydrocortisone for < 3 days.
 *  [S] Surviving Sepsis Campaign 2026: IV corticosteroids suggested in septic shock. The dose + trigger on this page (200 mg/day; NE >= 0.25
 *      mcg/kg/min for >= 4 h) are the 2021 wording used in assets/shock/distributive-data.js.
 *  [S] Etomidate: blocks 11-beta-hydroxylase; suppression reported 12-72 h (search summaries). No survival difference from ketamine in a
 *      2025 randomized trial of 2,365 patients (search summary; not cited as a reference because the article itself was not seen).
 *  [S] Adrenal hemorrhage after anticoagulants, HIT, surgery, sepsis: search summaries. Meningococcal sepsis: textbook knowledge. Azoles block cortisol synthesis: textbook knowledge.
 *  [S] Cortisol replacement switches ADH off → water diuresis, Na+ overshoot: search summaries. Limits (8 / 24 h if high risk): siadh-data.js [F].
 *  Teaching assumptions (no source): the hpa and grip pictures, MAP values in grip (taken from Ms. V), speed of Ms. V's recovery; calcium
 *      gluconate for K+ with ECG changes and the adult 25 g dextrose dose are standard teaching values.
 *
 * PATIENT (fictional; bedside, case, grip): Ms. V, 44, she / her, 60 kg. Undiagnosed Addison's disease. Levothyroxine started 3 weeks ago, then
 *   2 days of vomiting. Weight 68 → 60 kg in 4 months (malnutrition = high risk for fast sodium correction: limit 8 in 24 h, 120 + 8 = 128).
 *   2 h : 78/42 → MAP 54 on NE 0.3 after 2 L; Na 120, K 6.2, glucose 52; cortisol 2.1, ACTH 480 (drawn before the steroid)
 *   5 h : 104/62 → MAP 76, NE 0.05; Na 123, K 4.9, glucose 132
 *   12 h: 112/68 → MAP 83, NE off; Na 129 (+9), urine 350 mL/h
 *   24 h: Na 126 (+6). Day 4: Na 134 (+8 in 3 days), home pills.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '1a. Adrenal insufficiency' }],
    end: 'Done with adrenal insufficiency?',
    next: { pre: 'Next', label: 'Thyroid disorders', href: 'thyroid-disorders.html' },
    endLinks: [
      { label: 'Related: SIADH (how fast may sodium rise?)', href: 'siadh.html#speed', icon: 'cube' },
      { label: 'Related: Distributive shock (steroids in septic shock)', href: '../shock/distributive.html', icon: 'pipes' },
      { label: 'Related: Hypovolemic shock (the empty tank)', href: '../shock/hypovolemic.html', icon: 'tank' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Adrenal Insufficiency',
    lead: 'No cortisol, no grip. Vessels go slack, sugar falls, and pressors stop working. The drug that saves the patient is hydrocortisone, now.',
    eyebrow: 'CCRN test plan · Endocrine 1a',
    format: { type: 'standard', min: 20 },
    hero: ['#2b1a0e', '#8a4310', '#e8720c'],
    chips: ['Shock that ignores pressors', 'Na⁺ low', 'K⁺ high = primary', 'Glucose low', 'Hydrocortisone 100 mg IV', 'Don’t wait for labs', 'Never stop steroids suddenly'],
    sections: [
      { id: 'axis', nav: 'Cortisol chain', title: 'The key picture: the cortisol chain', sub: 'Brain → pituitary → adrenal. Break it and see what goes missing.', components: ['hpa'] },
      { id: 'why', nav: 'Why it crashes', title: 'Why the pressor doesn’t work', sub: 'Switch the drugs on and off. Then tap who is at risk.', components: ['grip', 'points'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: Ms. V', sub: 'Pick a moment, then tap the numbered chips.', components: ['bedside'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it in order', sub: 'Suspect it? Treat it. The lab result can catch up later.', components: ['steps', 'points@tests', 'meds'] },
      { id: 'stress', nav: 'Stress dose', title: 'Who needs a stress dose?', sub: 'Healthy adrenals make more cortisol when you are sick. These patients can’t.', components: ['spot'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: Ms. V, four days', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    ai: 'Adrenal insufficiency', shock: 'Shock states (e.g., distributive, obstructive)', fe: 'Fluid and electrolyte imbalances',
    lytes: 'Manage patient fluid and electrolyte balance', hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine', icon: 'gland', items: ['a. ' + TP.ai] },
      { label: 'Multisystem', icon: 'grid', items: ['8. ' + TP.fe, { text: '17. ' + TP.shock, href: '../shock/distributive.html' }] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.lytes, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.hpa = {
    ask: 'Tap the gland that breaks', start: 'normal',
    states: [
      { id: 'normal', label: 'Normal', sub: 'chain intact', sev: 'normal',
        out: [['Na⁺', 'Normal', 'normal'], ['K⁺', 'Normal', 'normal'], ['Glucose', 'Normal', 'normal'], ['BP', 'Holds', 'normal'], ['ACTH', 'Normal', 'normal'], ['Skin', 'Usual', 'normal']],
        text: '<b>Two hormones, two bosses.</b> ACTH from the pituitary drives <b>cortisol</b>. Renin from the kidney drives <b>aldosterone</b>. Remember that and you can work out every lab below.' },
      { id: 'primary', label: 'Adrenal', sub: 'primary, Addison', sev: 'critical',
        out: [['Na⁺', 'Low', 'critical'], ['K⁺', 'HIGH', 'critical'], ['Glucose', 'Can fall', 'moderate'], ['BP', 'Low, dry', 'critical'], ['ACTH', 'Very high', 'severe'], ['Skin', 'Darker', 'severe']],
        text: '<b>Both hormones are gone.</b> No aldosterone: salt and water are lost, K⁺ piles up. The pituitary shouts with ACTH, which also darkens skin creases, scars and gums.' },
      { id: 'secondary', label: 'Pituitary', sub: 'secondary', sev: 'severe',
        out: [['Na⁺', 'Low', 'critical'], ['K⁺', 'Normal', 'normal'], ['Glucose', 'Can fall', 'moderate'], ['BP', 'Low, slack', 'severe'], ['ACTH', 'Low', 'severe'], ['Skin', 'Pale', 'mild']],
        text: '<b>Aldosterone is spared</b>, because the kidney still calls for it. So K⁺ stays normal. Na⁺ is low because ADH runs high without cortisol. Think surgery, bleeding or a tumor in the pituitary.' },
      { id: 'tertiary', label: 'Steroids stopped', sub: 'chain asleep', sev: 'severe',
        out: [['Na⁺', 'Can fall', 'moderate'], ['K⁺', 'Normal', 'normal'], ['Glucose', 'Can fall', 'moderate'], ['BP', 'Low, slack', 'severe'], ['ACTH', 'Low', 'severe'], ['Skin', 'Thin', 'mild']],
        text: '<b>The most common one.</b> Weeks of prednisone put the brain and pituitary to sleep. Stop the pills suddenly and nobody asks the adrenal for cortisol. <b>A normal K⁺ does not rule out a crisis.</b>' }
    ]
  };

  /* ---------- 2) why pressors fail + who is at risk ---------- */
  D.grip = {
    title: 'A vessel in cross-section',
    states: [
      { label: 'Slack', map: 50, sev: 'critical', text: 'No signal, no grip.' },
      { label: 'Pressor alone', map: 54, sev: 'critical', text: 'Norepinephrine arrives but can’t hold on. Turning it up does little.' },
      { label: 'Cortisol alone', map: 60, sev: 'severe', text: 'The receptors work again. Now they need a signal.' },
      { label: 'Both: the vessel squeezes', map: 76, sev: 'normal', text: 'Cortisol makes the vessel answer to norepinephrine. The drip can come down.' }
    ],
    note: 'Teaching sketch: the real effect builds over hours. Fluid matters too: in primary disease the tank is also empty.'
  };
  D.points = { items: [
    { icon: 'pill', label: 'Steroids stopped or missed', sev: 'critical', text: 'At risk: prednisone above about <b>4–6 mg a day for 3–4 weeks or longer</b>. Check the home list at every admission. NPO, lost feeding tube, forgotten order: all count. High-dose inhaled steroids and joint injections can do it too.' },
    { icon: 'virus', label: 'Infection or surgery', sev: 'severe', text: 'The body needs far more cortisol than usual. Vomiting and diarrhea are the most common trigger of all: the pills don’t stay down.' },
    { icon: 'blood', label: 'Bleeding into the adrenals', sev: 'severe', text: '<b>Anticoagulants, HIT, severe sepsis</b> (classic: meningococcal, with purple spots), after major surgery. Clue: new back, flank or belly pain, Hgb falls, then shock.' },
    { icon: 'syringe', label: 'Drugs', sev: 'moderate', text: '<b>Etomidate</b> blocks cortisol production for a day or more after one dose. <b>Azole antifungals</b> block it too. <b>Checkpoint inhibitors</b> (cancer) can inflame the pituitary or adrenals. Starting <b>levothyroxine</b> burns cortisol faster.' },
    { icon: 'brain', label: 'Pituitary', sev: 'info', text: 'Pituitary surgery, or sudden bleeding into it (apoplexy): <b>thunderclap headache, vision loss</b>, then low BP.' }
  ] };

  /* ---------- 3) bedside ---------- */
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU · Bed 10', bagLabel: 'NS', mapTarget: 65,
    teaching: 'It looks like septic shock: fever, fast pulse, low BP. The clues that don’t fit: <b>low Na⁺ + high K⁺ + low glucose</b>, a tan in winter, and a pressor that does nothing.',
    extras: ['temp', { key: 'na', label: 'Na⁺', unit: 'mEq/L' }, { key: 'k', label: 'K⁺', unit: 'mEq/L', dec: 1 }, { key: 'glu', label: 'Glucose', unit: 'mg/dL' }],
    ranges: { hr: { lo: 60, hi: 100, critLo: 45, critHi: 120 }, map: { lo: 65, hi: 105, critLo: 60 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 30 }, temp: { lo: 36, hi: 38, critHi: 39 }, na: { lo: 135, hi: 145, critLo: 125, critHi: 155 }, k: { lo: 3.5, hi: 5, critLo: 3, critHi: 6 }, glu: { lo: 70, hi: 180, critLo: 60, critHi: 300 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patient. <b>Ms. V:</b> 44, 60 kg, tired and losing weight for 4 months. Started levothyroxine 3 weeks ago.',
    stages: [
      { id: 'h2', label: 'Hour 2, no steroid yet', short: 'Hour 2', sub: 'refractory', sev: 'critical', tag: 'Crisis',
        vitals: { hr: 124, sbp: 78, dbp: 42, spo2: 95, rr: 24, temp: 38.4, pleth: 0.3, rhythm: 'sinus', na: 120, k: 6.2, glu: 52 },
        patient: { pallor: 0.3, dry: 0.9, mental: 2, rr: 24, neck: -1, urine: 0.08, conc: 0.95, sweat: 0.5, mottle: 0.3, airway: 'nc' },
        info: { story: '2 days of vomiting. 2 L of saline in, norepinephrine up to 0.3 mcg/kg/min, BP has not moved.', labs: 'BUN 42 · creatinine 1.6 · lactate 3.8 · cortisol + ACTH sent', plan: 'Hydrocortisone 100 mg IV now, dextrose, call' } },
      { id: 'h5', label: '3 hours after hydrocortisone', short: 'Hour 5', sub: 'she answers', sev: 'moderate', tag: 'Better',
        vitals: { hr: 96, sbp: 104, dbp: 62, spo2: 97, rr: 18, temp: 37.6, pleth: 0.75, rhythm: 'sinus', na: 123, k: 4.9, glu: 132 },
        patient: { pallor: 0.1, dry: 0.4, mental: 1, rr: 18, neck: 0, urine: 0.35, conc: 0.4, airway: 'nc' },
        info: { story: 'Norepinephrine down to 0.05. She asks for water and where she is.', labs: 'Cortisol 2.1 mcg/dL · ACTH 480 pg/mL: primary', plan: '50 mg IV every 6 h, glucose hourly, Na⁺ every 2–4 h' } },
      { id: 'h12', label: 'Hour 12', short: 'Hour 12', sub: 'Na⁺ 129', sev: 'severe', tag: 'Na⁺ too fast',
        vitals: { hr: 82, sbp: 112, dbp: 68, spo2: 98, rr: 16, temp: 37.1, pleth: 0.9, rhythm: 'sinus', na: 129, k: 4.3, glu: 146 },
        patient: { pallor: 0, dry: 0.1, mental: 0, rr: 16, neck: 0, urine: 1, conc: -1 },
        info: { story: 'Pressor off, awake, hungry. The urine bag fills fast: 350 mL/h, pale.', labs: 'Na⁺ 120 → 129 (+9) · K⁺ 4.3', plan: 'Call: her limit is 8 in 24 h. Keep the steroid' } }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation', look: ['Confused, weak, very tired', 'Check glucose <b>first</b>, then Na⁺'], now: ['Drowsy, answers in one word', 'Awake, a little slow', 'Clear, GCS 15'] },
      { id: 'skin', x: 96, y: 150, ax: 200, ay: 156, icon: 'hand', title: 'Skin', short: 'Skin', look: ['Dark creases, knuckles, scars, gums = primary', 'Harder to see in dark skin: check gums, compare with family'], now: ['Cool, dry, dark palm creases', 'Warmer, creases still dark', 'Warm. The color fades over months'] },
      { id: 'pressor', x: 450, y: 190, ax: 318, ay: 216, icon: 'syringe', title: 'Pressor', short: 'Pressor', look: ['Dose climbs, BP doesn’t', 'Ask: “Is this patient on steroids? Could cortisol be missing?”'], now: ['0.3 mcg/kg/min, MAP 54', '0.05 mcg/kg/min, MAP 76', 'Off, MAP 83'] },
      { id: 'belly', x: 420, y: 120, ax: 262, ay: 250, icon: 'gi', title: 'Belly', short: 'Belly', look: ['Pain, nausea, vomiting: can look like a surgical belly', 'New flank pain on an anticoagulant? Think adrenal bleed'], now: ['Tender all over, vomiting', 'Soft, nausea gone', 'Eating toast'] },
      { id: 'urine', x: 500, y: 340, ax: 415, ay: 320, icon: 'kidney', title: 'Urine', short: 'Urine', look: ['Low at first: the tank is empty', 'After cortisol: a pale flood means Na⁺ is climbing'], now: ['15 mL/h, dark', '60 mL/h', '350 mL/h, pale'] }
    ]
  };

  /* ---------- 4) fix it: steps, tests, cards ---------- */
  D.fix = { steps: [
    { icon: 'flask', title: 'Draw, don’t wait', bullets: ['Cortisol + ACTH with the shock labs, fingerstick glucose', 'Takes a minute. No blood yet? <b>Give the steroid anyway</b>'] },
    { icon: 'syringe', title: 'Hydrocortisone 100 mg IV', bullets: ['Push it now. No IV? <b>IM works</b>', 'Then <b>200 mg per 24 h</b>: 50 mg every 6 h, or a drip'], warn: 'Sepsis possible too? Give both: antibiotics <b>and</b> steroid.' },
    { icon: 'tank', title: 'Fill the tank', bullets: ['0.9% saline <b>1 L in the first hour</b>, then by response', 'Glucose low: add dextrose (D5 in 0.9% saline)'], warn: 'No hypotonic fluid: Na⁺ is already low.' },
    { icon: 'cube', title: 'Glucose and K⁺', bullets: ['Glucose < 70: <b>dextrose 25 g IV</b>, recheck in 15 min', 'High K⁺ + ECG change: calcium. Steroid and saline fix the rest'], warn: 'Insulin for K⁺ can crash the glucose: ask first.' },
    { icon: 'search', title: 'Find the trigger', bullets: ['Infection, bleed, missed pills, new drug', 'Cultures, home medicine list, CT if flank pain'] },
    { icon: 'gauge', title: 'Come down slowly', bullets: ['Often 100 mg on day 2, then pills', 'Primary: add <b>fludrocortisone</b> when hydrocortisone is under 50 mg a day'], warn: 'Watch Na⁺: it can jump once cortisol is back.' }
  ] };
  D.tests = { items: [
    { icon: 'flask', label: 'Cortisol + ACTH', sev: 'info', text: 'In shock, cortisol should be <b>high</b>. A morning cortisol <b>under 5 mcg/dL</b> with a high ACTH points to primary. Low cortisol + low ACTH: pituitary or steroids.' },
    { icon: 'clock', label: 'Cosyntropin test', sev: 'moderate', text: 'For the <b>stable</b> patient. 250 mcg IV, cortisol at 30 or 60 min. A peak <b>under 18 mcg/dL</b> is abnormal (newer lab methods use a lower cutoff). It can be done later, so never hold treatment for it.' },
    { icon: 'virus', label: 'Septic shock', sev: 'severe', text: '<b>“Relative” insufficiency (CIRCI):</b> glands are intact but can’t keep up. No test decides it. Pressor need still there (norepinephrine ≥ 0.25 mcg/kg/min for 4 h or more): <b>hydrocortisone 200 mg a day</b>. The 2026 sepsis guideline words it more broadly: septic shock.' }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'n',
    groups: [{ id: 'n', label: 'Now' }, { id: 'l', label: 'Later / special' }],
    items: [
      { id: 'hc', group: 'n', name: 'Hydrocortisone', icon: 'gland', tag: 'the rescue', dose: '100 mg IV push, then 50 mg IV every 6 h (or 200 mg per 24 h as a drip)',
        give: ['Suspected crisis, before any result', 'Works as cortisol <b>and</b>, at this dose, as aldosterone'], hold: ['<b>Never hold for a test</b>', 'Glucose up, Na⁺ up fast, K⁺ down', 'Don’t stop suddenly'] },
      { id: 'ns', group: 'n', name: '0.9% saline ± D5', icon: 'tank', tag: 'volume', dose: '1 L IV in the first hour, then by BP, lungs, urine',
        give: ['Dry and hypotensive', 'With 5% dextrose if glucose is low'], hold: ['Crackles, rising O₂ need, weak heart', 'Na⁺ close to the 24 h limit'] },
      { id: 'dex', group: 'n', name: 'Dextrose', icon: 'cube', tag: 'glucose < 70', dose: '25 g IV slow push (50 mL of D50 or 250 mL of D10)',
        give: ['Confused or drowsy + low glucose', 'Recheck in 15 min, then hourly'], hold: ['D50: big vein, check for leak (tissue damage)', 'Follow with a dextrose fluid: one push wears off'] },
      { id: 'flu', group: 'l', name: 'Fludrocortisone', icon: 'pill', tag: 'aldosterone pill', dose: '0.05–0.1 mg by mouth once a day to start',
        give: ['<b>Primary</b> disease only', 'Start as hydrocortisone drops under 50 mg a day'], hold: ['Swelling, high BP, heart failure', 'K⁺ low', 'Not needed in secondary or after steroids'] },
      { id: 'dxm', group: 'l', name: 'Dexamethasone', icon: 'syringe', tag: 'backup', dose: 'Dose per order. Least-preferred choice in a crisis',
        give: ['Only if no hydrocortisone or prednisolone', 'Doesn’t disturb the cortisol lab test'], hold: ['<b>No aldosterone effect</b>: K⁺ and volume are not covered', 'Hydrocortisone available? Use that'] },
      { id: 'cos', group: 'l', name: 'Cosyntropin', icon: 'flask', tag: 'a test, not a treatment', dose: '250 mcg IV once; draw cortisol before, then at 30 or 60 min',
        give: ['Stable patient, diagnosis not clear', 'Label every tube with the time'], hold: ['<b>Unstable: treat first</b>', 'Hydrocortisone on board confuses the result'] }
    ]
  };

  /* ---------- 5) stress-dose game ---------- */
  D.spot = {
    title: 'Pick the dose', prompt: 'Ask two things: how sick, and can pills stay down?', cols: 3,
    labels: { it: 'Better: ', next: 'Next patient', again: 'Play again', perfect: 'perfect: nobody goes into crisis on your shift.', retry: 'right. Try them again.' },
    options: [{ id: 'no', label: 'No extra', icon: 'check', sev: 'normal' }, { id: 'po', label: '2–3× the pills', icon: 'pill', sev: 'moderate' }, { id: 'iv', label: '100 mg shot', icon: 'syringe', sev: 'critical' }],
    cases: [
      { clues: ['Addison’s disease', 'Flu, 38.6 °C (101.5 °F)', 'Eating and drinking'], answer: 'po', why: 'Fever over 38 °C: <b>double</b> the pills. Over 39 °C: <b>triple</b>. Usually 2–3 days, then back to normal.' },
      { clues: ['Addison’s disease', 'Stomach bug, 37.2 °C', 'Vomited the last 2 doses'], answer: 'iv', why: 'Pills that come back up are missed doses. <b>Inject 100 mg</b> (IM, SC or IV) and come to the hospital.' },
      { clues: ['Prednisone 40 mg for 5 days', 'Asthma, 8 months ago', 'Now a small skin repair'], answer: 'no', why: 'Under 3–4 weeks and long ago: the chain has not gone to sleep. No extra steroid.' },
      { clues: ['Prednisone 10 mg daily for 2 years', 'Bowel perforation', 'Emergency surgery now'], answer: 'iv', why: 'Long-term steroid + major surgery: <b>100 mg IV</b>, then 200 mg over 24 h. Tell the OR team.' }
    ]
  };

  /* ---------- 6) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'gauge', label: 'Shock that ignores pressors', when: 'any ICU patient', sev: 'critical', signs: ['Norepinephrine climbing, MAP flat', 'Low Na⁺, high K⁺ or low glucose; steroids on the home list'], do: ['Call. Say: “Could this be adrenal crisis?”', 'Cortisol + ACTH, hydrocortisone 100 mg IV per order'] },
      { icon: 'pill', label: 'The steroid nobody ordered', when: 'admission, transfer, NPO', sev: 'critical', signs: ['Prednisone at home, not on the MAR', 'No PO route, or tube pulled'], do: ['Call now, don’t wait for rounds', 'Ask for an IV replacement'] },
      { icon: 'blood', label: 'Flank pain on an anticoagulant', when: 'days after surgery or heparin', sev: 'severe', signs: ['Flank, back or belly pain, fever', 'Hgb and platelets down, then BP down'], do: ['Call: hold the anticoagulant? CT, coagulation labs, platelets (HIT?)', 'Steroid first if BP is falling'] },
      { icon: 'drop', label: 'Pale flood, sodium jumping', when: 'hours after the first dose', sev: 'severe', signs: ['Over 100 mL/h of pale urine', 'Na⁺ close to +8 in 24 h'], do: ['Na⁺ now, call: D5W ± desmopressin', '<b>Keep the steroid running</b>. Limits: <a href="siadh.html#speed">sodium speed tool</a>'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  D.case = {
    title: 'Ms. V, 44, 60 kg',
    intro: 'Vomiting for 2 days, 38.4 °C. Treated as septic shock: cultures, antibiotics, 2 L of saline. Norepinephrine is at <b>0.3 mcg/kg/min</b> and BP has not moved.',
    tiles: [{ key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'na', label: 'Na⁺', unit: 'mEq/L' }, { key: 'k', label: 'K⁺', unit: 'mEq/L' }, { key: 'glu', label: 'Glucose', unit: 'mg/dL' }],
    ranges: { na: { lo: 135, hi: 145, critLo: 125, critHi: 155 }, k: { lo: 3.5, hi: 5, critLo: 3, critHi: 6 }, glu: { lo: 70, hi: 180, critLo: 60, critHi: 300 } },
    start: { sbp: 78, dbp: 42, na: 120, k: 6.2, glu: 52 },
    steps: [
      { label: 'Refractory', cue: 'Labs are just back. Dark palm creases. What does she need most?', options: [
        { text: 'Hydrocortisone 100 mg IV right now', ok: true, why: 'Low Na⁺, high K⁺, low glucose, dark creases, pressor failing: adrenal crisis. Add cortisol + ACTH to the same draw, but don’t wait for them.' },
        { text: 'Cosyntropin test, then the steroid', why: 'She could arrest while you wait for tubes. Test later, when she is stable.' },
        { text: 'Norepinephrine up to 0.6 mcg/kg/min', why: 'More signal, still no grip.' },
        { text: 'Dexamethasone 10 mg IV right now', why: 'It has no aldosterone effect, and hers is missing too. Hydrocortisone covers both.' }], after: { sbp: 86, dbp: 48 } },
      { label: 'Glucose + K⁺', cue: 'Hydrocortisone is in. Glucose is still 52, K⁺ 6.2 with <b>tall, narrow T waves</b>. Next?', options: [
        { text: 'Regular insulin 10 units IV for the K⁺', why: 'With a glucose of 52 and no cortisol, that could kill her.' },
        { text: 'D5W at 200 mL/h to raise the glucose', why: 'Too slow for 52, and pure water pushes Na⁺ lower.' },
        { text: 'Dextrose 25 g IV and calcium gluconate IV', ok: true, why: 'Sugar for the brain, calcium for the heart. Then D5 in 0.9% saline. The steroid and saline bring K⁺ down.' },
        { text: 'Orange juice and sodium zirconium by mouth', why: 'Drowsy and vomiting: nothing by mouth, and both are too slow.' }], after: { glu: 148, k: 5.6 } },
      { label: '3 h later', cue: 'BP 104/62, norepinephrine almost off. The chart shows one single dose of hydrocortisone, nothing after it.', vitals: { sbp: 104, dbp: 62, na: 123, k: 4.9, glu: 132 }, options: [
        { text: 'Fine: one dose was enough, she is better', why: 'One dose lasts hours, not days. She will crash again tonight.' },
        { text: 'Wait for the cortisol result to decide', why: 'Stopping while you wait risks a second crisis.' },
        { text: 'Ask for prednisone 20 mg by mouth every day', why: 'She was vomiting this morning. Too early to trust pills, and the dose is too small.' },
        { text: 'Ask for 50 mg IV every 6 hours or a drip', ok: true, why: '200 mg over 24 h. The first dose opens the door, the next ones keep it open.' }] },
      { label: '12 h', cue: 'Awake and hungry. Urine 350 mL/h, pale. Na⁺ was 120, now 129.', vitals: { sbp: 112, dbp: 68, na: 129, k: 4.3, glu: 146 }, options: [
        { text: 'Stop hydrocortisone until Na⁺ settles', why: 'That trades a sodium problem for a new crisis.' },
        { text: 'Call: D5W, desmopressin, hourly sodium', ok: true, why: '+9 in 10 h. She lost 8 kg and barely ate, so her limit is <b>8 in 24 h</b> (128). Cortisol switched her ADH off and water is pouring out. Steroid stays on. At 24 h: Na⁺ 126.' },
        { text: 'Replace the urine with 0.9% saline', why: 'Salt in, water out: Na⁺ climbs even faster.' },
        { text: 'Good trend: recheck with the morning labs', why: 'Nerve damage from a fast rise shows up days later.' }], after: { na: 126 } },
      { label: 'Day 4', cue: 'Going home on hydrocortisone and fludrocortisone. “What if I get another stomach bug and throw up my pills?”', vitals: { sbp: 118, dbp: 74, na: 134, k: 4.4, glu: 98 }, options: [
        { text: '“Skip them until you can eat again.”', why: 'Skipped doses are how crises start.' },
        { text: '“Take twice the pills with some food.”', why: 'Right for a fever. No use if they come back up.' },
        { text: '“Use your injection kit, then come in.”', ok: true, why: '100 mg IM in the thigh, then the hospital, even if she feels better. Teach her family, and have her wear a <b>medical alert</b>.' },
        { text: '“Drink salty broth and rest for a full day.”', why: 'Salt can’t replace cortisol.' }] }
    ],
    summary: '<b>Take-home:</b> shock that ignores pressors + low Na⁺, high K⁺, low glucose = hydrocortisone 100 mg IV before any result. Keep it going. Then watch the sodium.'
  };

  /* ---------- 8) quiz ---------- */
  D.quiz = [
    { tag: 'Recognize', plan: [TP.ai, TP.shock],
      q: 'A patient on norepinephrine and vasopressin stays at MAP 52 after 3 L of crystalloid. Which set of labs BEST fits primary adrenal crisis?',
      options: ['Na⁺ 150, K⁺ 2.9, glucose 240', 'Na⁺ 141, K⁺ 6.4, glucose 310', 'Na⁺ 122, K⁺ 6.1, glucose 54', 'Na⁺ 124, K⁺ 2.8, glucose 118'], answer: 2,
      why: 'No aldosterone: Na⁺ low, K⁺ high. No cortisol: glucose can fall and pressors lose their grip.' },
    { tag: 'First move', plan: [TP.ai, TP.emerg],
      q: 'A patient with Addison’s disease arrives confused, BP 72/38, after two days of vomiting. Which order should the nurse carry out FIRST?',
      options: ['Hydrocortisone 100 mg IV push', 'Cosyntropin 250 mcg IV test dose', 'Fludrocortisone 0.1 mg by mouth', 'CT of the abdomen with contrast'], answer: 0,
      why: 'Known disease + shock = treat at once, alongside saline. Tests and scans wait. Fludrocortisone is too slow and she can’t keep pills down.' },
    { tag: 'Where is it broken?', plan: [TP.ai, TP.fe],
      q: 'Two days after pituitary surgery: BP 84/50, Na⁺ 126, K⁺ 4.2, no skin changes. Why is the potassium normal?',
      options: ['The pituitary still makes ACTH', 'The kidney has stopped making renin', 'The sample was drawn too early', 'Aldosterone is still being made'], answer: 3,
      why: 'Renin, not ACTH, drives aldosterone, so it is spared in secondary disease. A normal K⁺ does not rule out a crisis.' },
    { tag: 'Risk', plan: [TP.ai, TP.meds],
      q: 'Which patient is at HIGHEST risk of adrenal crisis during emergency surgery?',
      options: ['Methylprednisolone 125 mg IV once, last week', 'Prednisone 15 mg daily for the past 9 months', 'Prednisone 40 mg daily for 5 days, a year ago', 'Fluticasone nasal spray daily for 3 months'], answer: 1,
      why: 'Months of prednisone above about 4–6 mg a day put the chain to sleep. Short courses and nasal sprays rarely do.' },
    { tag: 'Adrenal bleed', plan: [TP.ai, TP.hemo],
      q: 'Day 7 after hip surgery, on heparin: sudden flank pain, platelets 48,000, BP 80/44 that does not respond to fluid, Na⁺ 127, K⁺ 5.9. What should the nurse suspect?',
      options: ['Pulmonary embolus with right heart failure', 'Opioid overdose with slow breathing', 'Urinary infection with early sepsis', 'Bleeding into both adrenal glands'], answer: 3,
      why: 'Heparin + low platelets (HIT?) + flank pain + low Na⁺ and high K⁺. Call, stop heparin per order, hydrocortisone now, then CT.' },
    { tag: 'After the dose', plan: [TP.fe, TP.ai],
      q: 'Ten hours after the first hydrocortisone dose, Na⁺ has gone from 116 to 126 and urine is 400 mL/h. What explains this?',
      options: ['ADH switched off and water is leaving', 'Aldosterone surged and salt is leaving', 'Glucose rose and pulls water in', 'The adrenal glands have recovered'], answer: 0,
      why: 'Low cortisol keeps ADH high. Replace it and the kidney dumps water: +10 in 10 h is too fast. Call. Keep the steroid.' },
    { tag: 'Septic shock', plan: [TP.shock, TP.meds],
      q: 'A patient with septic shock has needed norepinephrine 0.3 mcg/kg/min for 6 hours. No adrenal disease is known. Which steroid plan should the nurse expect?',
      options: ['Dexamethasone 4 mg IV, one dose only', 'None until a cosyntropin test is done', 'Hydrocortisone 50 mg IV every 6 hours', 'Methylprednisolone 1 g IV every day'], answer: 2,
      why: '200 mg a day for an ongoing pressor need. No test is required. High-dose, short courses are not advised. Watch glucose.' },
    { tag: 'Teaching', plan: [TP.ai, TP.meds],
      q: 'A patient with Addison’s disease who takes hydrocortisone pills is going home. Which statement shows the teaching worked?',
      options: ['“I’ll stop the pills if my weight goes up.”', '“I’ll take extra pills when I have a fever.”', '“I’ll skip a dose on days I feel strong.”', '“I’ll drink more water in place of a dose.”'], answer: 1,
      why: 'Fever means a higher dose for 2–3 days. Vomiting means the injection. Stopping suddenly can kill. (Already on prednisone 10–15 mg a day or more? Often no extra for a minor illness: ask.)' }
  ];

  /* ---------- 9) references ---------- */
  D.refs = {
    list: [
      'Bornstein SR, Allolio B, Arlt W, et al. Diagnosis and treatment of primary adrenal insufficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2016;101(2):364-389. doi:10.1210/jc.2015-1710',
      'Beuschlein F, Else T, Bancos I, et al. European Society of Endocrinology and Endocrine Society joint clinical guideline: diagnosis and therapy of glucocorticoid-induced adrenal insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657-1683. doi:10.1210/clinem/dgae250',
      'Amrein K, Martucci G, Hahner S. Understanding adrenal crisis. Intensive Care Med. 2018;44(5):652-655. doi:10.1007/s00134-017-4954-2',
      'Annane D, Pastores SM, Rochwerg B, et al. Guidelines for the diagnosis and management of critical illness-related corticosteroid insufficiency (CIRCI) in critically ill patients (part I). Intensive Care Med. 2017;43(12):1751-1763. doi:10.1007/s00134-017-4919-5',
      'Chaudhuri D, Nei AM, Rochwerg B, et al. 2024 focused update: guidelines on use of corticosteroids in sepsis, acute respiratory distress syndrome, and community-acquired pneumonia. Crit Care Med. 2024;52(5):e219-e233.',
      'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2016 guideline was read online (the crisis, testing, replacement and sick-day sections; figures not viewed). For the 2024 guideline only its summary page was read. The other articles were checked in abstracts or search summaries only, including the etomidate, adrenal bleeding and sodium-overshoot points. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
