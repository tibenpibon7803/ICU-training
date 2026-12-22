/*
 * Oncologic complications — STANDARD-format lesson (Hematology and Immunology 2e). Page data for ShockUI + CardioUI + LessonUI + CoagUI (pair) + OncUI
 * (component formats: notes at the top of shock.js, cardio.js, lesson.js, assets/heme/coag.js and assets/heme/onc.js: onco, burst, tlslab, crs).
 *
 * SOURCES. [F] = full text opened, relevant sections read (figures not viewed). [S] = abstract, guideline page, label excerpt or search summary ONLY.
 *  [F] Mirrakhimov 2015 (PMC4411564, TLS review): Cairo-Bishop laboratory TLS = 2 or more of uric acid 8 or more, K 6.0 or more, phosphorus 4.5 or more (adults), calcium 7 or less, or a 25% change
 *      from baseline; clinical TLS = laboratory TLS + creatinine 1.5 x upper normal or more, arrhythmia or seizure; high risk = Burkitt, ALL / AML with WBC 100,000 or more, bulky
 *      disease, high LDH; no K or phosphorus in diet and IV fluids (lactated Ringer's contains K); urine at least 2 mL/kg/h; loop diuretic only if overloaded; labs 4 h after start;
 *      rasburicase 0.2 mg/kg, uric acid normal within 4 h; not in G6PD deficiency (hemolysis, methemoglobinemia), pregnancy, lactation; allopurinol raises xanthine; alkalinizing urine not
 *      better, may harm; ECG: peaked T, long PR, lost P, wide QRS, sine wave; low Ca: tetany, seizure, long QT; calcium only for severe ECG changes, arrhythmia, arrest, seizure (calcium
 *      gluconate 1 g); dialysis: anuria, refractory K or phosphate, symptomatic low Ca, Ca x phosphorus 70 or more.
 *  [F] Joseph 2023 (PMC10723907, CJASN, How I treat TLS): urine above 100 mL/h; alkalinization no longer recommended; loop diuretics never properly tested; label up to 7 days, single 3 mg dose
 *      reported to work; G6PD test for patients from the Mediterranean, Africa or Asia; no calcium for low Ca without symptoms; dialysis: threatening K, prolonged oligoanuria, overload.
 *  [S] Cairo-Bishop window: 3 days before to 7 days after chemo. A 2011 refinement (Howard) does not count a 25% change if the value stays normal. Another urine goal: 80-100 mL/m2/h.
 *  [S] Rasburicase label: boxed warning (allergy, hemolysis, methemoglobinemia, uric acid test error); prechilled heparin tube, ice water bath, assay within 4 h. A 2012 study: ice not needed if tested at once.
 *  [S] Endocrine Society 2023 guideline (recommendation page read in full, article not): IV bisphosphonate or denosumab; denosumab suggested first; calcium over 14 mg/dL: add calcitonin, 48-72 h only.
 *  [S] Reviews of hypercalcemia: calcitonin 4 units/kg SC every 6-12 h (up to 8), works in 4-6 h; zoledronic acid 4 mg IV over at least 15 min, works in 1-3 days, less or none with bad kidneys;
 *      denosumab 120 mg SC, about 7-10 days, option in kidney failure; saline 200-500 mL/h, urine over 75 mL/h.
 *  [S] SVC: StatPearls (head up; endovascular stent often first), nursing texts (no BP or venipuncture on the affected arm; the right arm named), ONS case (fluid overload worsens it).
 *  [S] Cord compression: NICE NG234 (MRI as soon as possible, always within 24 h; dexamethasone 16 mg then 16 mg a day until surgery or radiation; immobilize if instability suspected);
 *      Christie nursing guide + a local plan (flat, neutral spine, log roll until instability is ruled out); Marie Curie (pain worse lying, coughing). AAFP 2018: new back pain in cancer = this until ruled out.
 *  [S] Leukostasis: Rollig 2015, WikEM: WBC over 100,000; lungs and brain; red cell transfusion can thicken blood; false low PaO2 in the sample; fluids, hydroxyurea, leukapheresis (benefit not proven).
 *  [S] ASTCT 2019 (Lee): fever 38.0 or more; grades by pressors and oxygen (low-flow = 6 L/min or less); ICE 4 + 3 + 1 + 1 + 1; ICANS 7-9 / 3-6 / 0-2 / unarousable; seizure = at least grade 3; fever
 *      not needed for grading after tocilizumab or steroids. ICE described here in our own words.
 *  [S] Tocilizumab 8 mg/kg over 1 h, max 800 mg, not for ICANS alone; dexamethasone 10 mg, from once a day to every 6 h (protocols differ). Bispecifics: often 1-3 days after a step-up dose, varies by drug.
 *      ICANS often follows CRS by days.
 *  [S] ASCO 2021 (Schneider): checkpoint inhibitors, hold and steroids by grade; myocarditis mortality about 25-50%, methylprednisolone 500-1,000 mg a day (ESC, via a 2024 editorial).
 *  [S] Same guideline: denosumab or IV bisphosphonate for ALL adults with hypercalcemia of malignancy; calcitonin is the add-on over 14 mg/dL.
 *  [S] NICE NG234 visual summary: dexamethasone is offered with nerve symptoms or signs; without them only considered (severe pain, blood cancer).
 *  [S] ASTCT tables as reproduced in later papers: vasopressin does not count toward "several pressors" (grade 4); ICANS wakes to voice = 2, only to touch = 3; after tocilizumab, steroids
 *      or antipyretics later CRS grades go by BP and oxygen. Fever off + low BP or oxygen need: the page shows "?" and the grade by BP and oxygen alone.
 *  [S] Allopurinol + mercaptopurine or azathioprine: marrow failure; US labels call for a dose cut (mercaptopurine to 1/3-1/4). Page: call pharmacy.
 *  [S] ICANS seizure: trial protocol with lorazepam first; an ACEP table allows low-dose lorazepam for agitation, so the page says "no sedative without asking the team", not "never".
 *  Checker safety rule (ours): K 6.0 or more, or Ca 7 or less, or creatinine / arrhythmia / seizure ticked = "call now", even when fewer than 2 labs count.
 *  Teaching assumptions (no source): the order of first actions on the emergency map; malignant effusion signs (see Cardiac tamponade page); bladder check; tubing and line advice.
 *  Patients (fictional). Mr. B, 58, he, 80 kg, Burkitt lymphoma (mini case): before K 4.4, phos 3.8, uric acid 6.8, Ca 9.0, creat 1.0 -> 12 h: K 5.8 (+32%), phos 6.9 (+82%), Ca 6.8 (-24%), uric acid
 *      0.9 (warm tube) -> 5.2 on ice, creat 1.9, urine 70 -> 20 h: K 6.9, phos 10.8, Ca 6.6, urine 10. Ca x phos = 71.3. Goal 2 x 80 = 160 mL/h. Rasburicase 0.2 x 80 = 16 mg.
 *    Ms. N (checker): K 4.2 -> 6.3 (+50%), phos 3.6 -> 6.9 (+92%), uric acid 6.5 -> 11.2 (+72%), Ca 9.2 -> 6.8 (-26%): 4 of 4.
 *    Bedside: Mr. S, 61, he (SVC). Ms. H, 66, she, Ca 15.2. Mr. C, 54, he, day 2 after CAR-T, 39.6 C, BP 82/44 (MAP 57), no pressor yet, 4 L O2: CRS grade 2 or more.
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '2e. Oncologic complications' }],
    end: 'Done with oncologic complications?',
    next: { pre: 'Next', label: 'Hematology list', href: '../../index.html#endo-heme-gi-renal-integ' },
    endLinks: [
      { label: 'Related: Myelosuppression (neutropenic fever)', href: 'myelosuppression.html', icon: 'thermo' },
      { label: 'Related: EKG for nurses (potassium, calcium)', href: '../cardiovascular/ekg.html#lytes', icon: 'pulse' },
      { label: 'Related: Coagulopathies (DIC in leukemia)', href: 'coagulopathies.html', icon: 'drop' }
    ]
  };

  D.page = {
    title: 'Oncologic Complications: Cancer Emergencies',
    lead: 'The cancer, or its treatment, turns on the patient within hours. The nurse usually sees it first.',
    eyebrow: 'CCRN test plan · Hematology and Immunology 2e',
    format: { type: 'standard', min: 20 },
    hero: ['#3b0a12', '#8f1d2c', '#e03131'],
    chips: ['Tumor lysis: K⁺ ▲ Ca²⁺ ▼', 'No potassium in the fluids', 'Swollen face: head up', 'New back pain: cord?', 'Fever after CAR-T: call'],
    sections: [
      { id: 'map', nav: 'Emergencies', title: 'The key picture: tap the emergency', sub: 'Eight ways cancer turns critical. Where is it, what do you do first?', components: ['onco'] },
      { id: 'lysis', nav: 'Tumor lysis', title: 'Tumor lysis: the cell bursts', sub: 'Three things pour out, one goes down. Tap each.', components: ['burst'] },
      { id: 'check', nav: 'TLS labs', title: 'Is it tumor lysis? Check the labs', sub: '2 of 4, from 3 days before to 7 days after chemo.', components: ['tlslab'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: flush, lower, watch', sub: 'Big urine flow comes first.', components: ['steps', 'pair'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Switch patients, then tap the numbered chips.', components: ['bedside'] },
      { id: 'cells', nav: 'CAR-T', title: 'CAR-T and bispecifics: CRS and ICANS', sub: 'The immune system is switched on too hard.', components: ['crs', 'points'] },
      { id: 'meds', nav: 'Meds', title: 'Medication cards', sub: 'Typical adult doses. Always per order and pharmacy.', components: ['meds'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: Mr. B, 20 hours', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    onc: 'Oncologic complications (e.g., tumor lysis syndrome, neutropenia)', my: 'Myelosuppression (e.g., thrombocytopenia, neutropenia)', fe: 'Fluid and electrolyte imbalances', tam: 'Cardiac tamponade',
    siadh: 'Syndrome of inappropriate [sic] of antidiuretic hormone secretion (SIADH)', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', va: 'vascular access', spine: 'spinal precautions', seiz: 'seizure precautions',
    rrt: 'Recognize indications for and manage patients requiring renal therapeutic intervention (e.g., hemodialysis, CRRT, peritoneal dialysis)',
    lytes: 'Manage patient fluid and electrolyte balance', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Hematology and Immunology', icon: 'drop', items: ['e. ' + TP.onc, { text: 'd. ' + TP.my, href: 'myelosuppression.html' }] },
      { label: 'Cardiovascular · Endocrine · Multisystem', icon: 'grid', items: [{ text: '5. ' + TP.tam, href: '../cardiovascular/cardiac-tamponade.html' }, { text: 'g. ' + TP.siadh, href: '../endocrine/siadh.html' }, '8. ' + TP.fe] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.meds, TP.va, TP.spine, TP.seiz] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.rrt, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.onco = { items: [
    { id: 'tls', icon: 'burst', sev: 'critical', label: 'Tumor lysis', spot: 'kidney', title: 'Tumor lysis syndrome (TLS)', signs: ['Hours to days after chemo, fast-growing blood cancers', 'K⁺, phosphate, uric acid <b>up</b>; Ca²⁺ <b>down</b>; urine falls'], first: ['Monitor, 12-lead, call', 'Fluids, uric acid drug, labs every few hours per order'], avoid: '<b>No potassium</b> in any fluid. Lactated Ringer’s has some.' },
    { id: 'ca', icon: 'bone', sev: 'severe', label: 'High calcium', spot: 'bone', title: 'Hypercalcemia of malignancy', signs: ['Confused, constipated, thirsty, pees a lot, then dry', 'Short QT on the EKG'], first: ['Normal saline per order, strict I&O', 'Denosumab or zoledronic acid per order. Over 14 mg/dL: calcitonin too, for the first 2–3 days'], avoid: 'No thiazides, calcium or vitamin D. Fall and fracture risk: move gently.' },
    { id: 'svc', icon: 'vessel', sev: 'critical', label: 'SVC blocked', spot: 'svc', title: 'Superior vena cava (SVC) syndrome', signs: ['Swollen face, neck, arms; worse lying flat or in the morning', 'Big chest veins, hoarse voice, headache'], first: ['<b>Head up</b>, oxygen, call', 'Stridor or confusion: airway team now. Stent is often first'], avoid: 'No IV, blood draw or BP cuff on the <b>affected arm</b> (often the right). Both arms swollen? Ask about a leg.' },
    { id: 'cord', icon: 'spine', sev: 'critical', label: 'Cord pressed', spot: 'spine', title: 'Spinal cord compression', signs: ['<b>New back pain</b>, worse lying down or coughing', 'Then weak legs, numb, can’t pee: <b>late</b>'], first: ['Call now: <b>MRI</b> as soon as possible (within 24 h)', 'Weak, numb or can’t pee: <b>dexamethasone</b> per order, before the MRI', 'Flat, spine straight, <b>log-roll</b> until the spine is called stable'], avoid: 'Don’t sit or walk the patient until cleared. Legs weaker than an hour ago? Call again.' },
    { id: 'tam', icon: 'heart', sev: 'critical', label: 'Fluid: heart, lungs', spot: 'heart', title: 'Malignant tamponade or effusion', signs: ['Heart: low BP, full neck veins, narrow pulse pressure', 'Lungs: breathless, dull and quiet at one base'], first: ['Sit up, oxygen, bedside echo', 'Get ready for drainage'], link: { label: 'Cardiac tamponade', href: '../cardiovascular/cardiac-tamponade.html' } },
    { id: 'leu', icon: 'blood', sev: 'critical', label: 'WBC sludge', spot: 'blood', title: 'Leukostasis (hyperleukocytosis)', signs: ['WBC over 100,000, most often AML', 'Breathless, confused, blurry vision, headache'], first: ['Call hematology: this is about hours', 'Fluids, hydroxyurea or chemo, sometimes leukapheresis'], avoid: 'Question <b>red cells</b>: they make the blood thicker. A low PaO₂ in the tube can be false: trust SpO₂.' },
    { id: 'sia', icon: 'brain', sev: 'severe', label: 'Low sodium', spot: 'brain', title: 'SIADH', signs: ['Small-cell lung cancer, some chemo', 'Nausea, headache, confusion, seizure'], first: ['Seizure? 3% saline per order', 'Otherwise restrict fluid, slow correction'], link: { label: 'SIADH', href: '../endocrine/siadh.html' } },
    { id: 'crs', icon: 'flame', sev: 'critical', label: 'CAR-T storm', spot: 'all', title: 'Cytokine storm: CRS and ICANS', signs: ['Fever first, then low BP and low oxygen', 'Lost words, shaky writing, seizure'], first: ['Call the cell therapy team, cultures, antibiotics', 'Tocilizumab for CRS, dexamethasone for ICANS, per order'], avoid: 'Fever can also be <b>infection</b>. Treat both until sorted.' }
  ], note: 'Neutropenic fever is the ninth, and very common: see <a href="myelosuppression.html#fever">Myelosuppression</a>.' };

  /* ---------- 2) TLS ---------- */
  D.burst = { items: [
    { id: 'k', label: 'K⁺', dir: 'up', sev: 'critical', title: 'Potassium stops the heart.', text: 'The first killer, within hours. Weak muscles too.', do: 'Monitor, 12-lead, call. Wide QRS or no P waves: <b>IV calcium now</b> per order, then insulin + dextrose, albuterol, dialysis.' },
    { id: 'p', label: 'PO₄', dir: 'up', sev: 'severe', title: 'Phosphate clogs the kidney', text: 'and grabs calcium. The two form crystals in kidney and heart.', do: 'No phosphate in food or fluids. Binders per order (weak evidence). Keep urine flowing.' },
    { id: 'u', label: 'Uric', dir: 'up', sev: 'severe', title: 'Uric acid crystals block the tubules.', text: 'Urine drops, creatinine climbs, and then K⁺ has no way out.', do: 'Fluids, plus allopurinol or rasburicase.' },
    { id: 'ca', label: 'Ca²⁺', dir: 'down', sev: 'critical', title: 'Calcium falls because phosphate binds it.', text: 'Tingling lips, cramps, long QT, seizure.', do: '<b>No symptoms: don’t give calcium.</b> It feeds the crystals. Seizure, tetany, arrhythmia or a dangerous K⁺ EKG: give it, per order.' }
  ], note: 'EKG strips are teaching sketches. Practice them live in <a href="../cardiovascular/ekg.html#lytes">EKG for nurses</a>.' };
  D.tlslab = {
    start: { before: { k: 4.2, p: 3.6, u: 6.5, ca: 9.2 }, now: { k: 6.3, p: 6.9, u: 11.2, ca: 6.8 } },
    presets: [
      { label: 'Ms. N, 12 h after', before: { k: 4.2, p: 3.6, u: 6.5, ca: 9.2 }, now: { k: 6.3, p: 6.9, u: 11.2, ca: 6.8 } },
      { label: 'Only one moved', before: { k: 4, p: 3.5, u: 6, ca: 9.1 }, now: { k: 4.3, p: 3.9, u: 8.4, ca: 8.8 } },
      { label: 'Rise, still normal', before: { k: 3.2, p: 2.8, u: 4.2, ca: 9 }, now: { k: 4.1, p: 3.6, u: 4.5, ca: 8.8 } }
    ],
    text: {
      lowk: '<b>But this K⁺ is dangerously low.</b> Monitor and call now.',
      no: 'Not tumor lysis today. High-risk patient? Keep repeating the labs.',
      one: 'Not enough yet. Tell the team, repeat soon: it moves fast.',
      danger: '<b>Not tumor lysis by the count, but dangerous by itself.</b> Monitor, 12-lead, call now. Then keep repeating the labs.',
      soft: '<b>Laboratory TLS by the formula</b>, but fewer than two values are past the line. Some experts would not count a change alone. Report it and recheck.',
      lab: '<b>Laboratory TLS.</b> The numbers come before the symptoms. Call now.',
      clin: '<b>Clinical TLS:</b> labs plus kidney, heart or brain. ICU care, talk about dialysis early.'
    },
    note: 'Cairo-Bishop criteria, adults: past the line <b>or</b> a 25% change from before. Low albumin? Use corrected or ionized Ca²⁺.'
  };

  /* ---------- 3) fix ---------- */
  D.fix = { steps: [
    { icon: 'droplets', title: 'Flush', bullets: ['Large IV fluids per order, <b>no potassium, no phosphate, no calcium</b>', 'Urine goal: over <b>100 mL/h</b>; some use <b>2 mL/kg/h</b>. At 80 kg that is 160 mL/h', 'Hourly urine, daily weight, listen to the lungs'], warn: 'Crackles or rising oxygen need: call. A loop diuretic is for overload, not routine.' },
    { icon: 'flask', title: 'Lower uric acid', bullets: ['High risk or already high: <b>rasburicase</b>', 'Lower risk: <b>allopurinol</b>, before chemo', 'Don’t alkalinize the urine: it helps calcium phosphate crystals form'], warn: 'Rasburicase: <b>G6PD result first.</b>' },
    { icon: 'pulse', title: 'Watch', bullets: ['Monitor on. K⁺, phosphate, Ca²⁺, uric acid, creatinine <b>every 4–6 h</b> or per order', 'Tingling, cramps, twitching? Say so with the Ca²⁺', 'Ask to stop hidden K⁺: supplements, high-K⁺ feeds, K⁺-sparing drugs. No NSAIDs: they hurt the kidney'] },
    { icon: 'heart', title: 'Protect the heart', bullets: ['Wide QRS, lost P waves: <b>IV calcium</b> per order', 'Then insulin + dextrose, albuterol. Check glucose often'], warn: 'Calcium protects the heart. It does not lower K⁺.' },
    { icon: 'kidney', title: 'Dialysis early', bullets: ['K⁺ or phosphate won’t come down', 'No urine, or fluid overload', 'Low Ca²⁺ <b>with</b> symptoms', 'Ca²⁺ × phosphate at 70 or more (one review)'], warn: 'Cells keep bursting, so K⁺ can rebound after a session. Repeat labs.' }
  ] };
  D.pair = {
    cols: [{ label: 'Allopurinol', sub: 'closes the tap', color: '#1864ab' }, { label: 'Rasburicase', sub: 'empties the bucket', color: '#a61e4d' }],
    rows: [
      { label: 'What it does', icon: 'target', cells: ['Stops <b>new</b> uric acid', 'Breaks down uric acid <b>already there</b>'], why: 'So allopurinol is for prevention. If uric acid is high already, it comes too late.' },
      { label: 'How fast', icon: 'clock', cells: ['Days', '<b>Within about 4 hours</b>'], why: 'In a lymphoma trial, uric acid was normal 4 hours after rasburicase.' },
      { label: 'Never / careful', icon: 'warn', cells: ['Lower dose if kidneys fail; rash. <b>On mercaptopurine or azathioprine? Call pharmacy first</b>', '<b>Never in G6PD deficiency</b>'], why: 'Allopurinol blocks the breakdown of those two drugs: the marrow can fail. Without G6PD, red cells burst and methemoglobin forms: dark urine, blue skin, SpO₂ stuck low. More common with African, Mediterranean or Asian family roots.' },
      { label: 'Lab trap', icon: 'snow', cells: ['None', 'Uric acid tube <b>on ice</b>, straight to the lab'], why: 'The drug keeps working in a warm tube, so the result looks falsely low. The label asks for a prechilled tube, an ice water bath and testing within 4 hours.' },
      { label: 'Usual dose', icon: 'syringe', cells: ['By mouth, per order', '0.2 mg/kg IV; many units give one small fixed dose'], why: 'Studies report single doses of 3 to 6 mg working well. Follow your protocol.' }
    ]
  };

  /* ---------- 4) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'Oncology ICU', bagLabel: 'NS', mapTarget: 65,
    teaching: 'Same unit, three very different emergencies. Look at the <b>face</b>, the <b>mind</b> and the <b>skin</b> before the numbers.',
    extras: [{ key: 'temp', label: 'Temp', unit: '°C', dec: 1 }, { key: 'ca', label: 'Calcium', unit: 'mg/dL', dec: 1 }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 125 }, map: { lo: 65, hi: 110, critLo: 60 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 20, critHi: 30 }, temp: { lo: 36, hi: 38, critHi: 39.5 }, ca: { lo: 8.5, hi: 10.5, critLo: 7, critHi: 14 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients.',
    stages: [
      { id: 's', label: 'Mr. S: swollen face', short: 'Mr. S', sub: 'SVC', sev: 'critical', tag: 'SVC syndrome',
        vitals: { hr: 108, sbp: 138, dbp: 84, spo2: 91, rr: 26, pleth: 0.9, rhythm: 'sinus', temp: 36.9, ca: 9.2 },
        patient: { pallor: 0, mental: 0, rr: 26, neck: 1, urine: 0.4, cyan: 0.35, edema: 0.6, lipEdema: 0.4, airway: 'nc' },
        info: { story: '61, lung cancer. “My collar is too tight.” Can’t lie flat.', plan: 'Head up, BP on the left arm or as ordered, CT and stent or radiation plan' } },
      { id: 'h', label: 'Ms. H: confused, dry', short: 'Ms. H', sub: 'Ca²⁺ 15.2', sev: 'severe', tag: 'Hypercalcemia',
        vitals: { hr: 112, sbp: 94, dbp: 58, spo2: 95, rr: 16, pleth: 0.6, rhythm: 'sinus', temp: 36.7, ca: 15.2 },
        patient: { pallor: 0.3, mental: 2, rr: 16, neck: -1, urine: 0.8, dry: 1 },
        info: { story: '66, breast cancer in the bones. No stool for 6 days, sleeps all day.', plan: 'Saline, calcitonin now, denosumab or zoledronic acid for the days after' } },
      { id: 'c', label: 'Mr. C: hot, low BP', short: 'Mr. C', sub: 'CAR-T day 2', sev: 'critical', tag: 'CRS',
        vitals: { hr: 128, sbp: 82, dbp: 44, spo2: 90, rr: 30, pleth: 0.5, rhythm: 'sinus', temp: 39.6, ca: 8.6 },
        patient: { pallor: 0, mental: 1, rr: 30, neck: 0, urine: 0.2, sweat: 0.7, flush: 0.8, airway: 'nc' },
        info: { story: '54, lymphoma. Fever since last night. Slow to find words.', plan: 'Call the cell therapy team, cultures + antibiotic, 10-point brain score, fluids, tocilizumab; dexamethasone too if ICANS, per order' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'face', title: 'Face and mind', short: 'Face', look: ['Compare with a photo or ask the family', 'Ask name, place, date. Ask for one written sentence'], now: ['Puffy lids, purple face, big neck veins', 'Sleepy, dry tongue, wrong month', 'Flushed, sweaty. Handwriting got shaky'] },
      { id: 'air', x: 330, y: 60, ax: 226, ay: 140, icon: 'lungs', title: 'Airway and breathing', short: 'Airway', look: ['Stridor or hoarse voice = swelling in the throat', 'New oxygen need raises the CRS grade'], now: ['Hoarse. <b>Stridor would mean airway team now</b>', 'Clear, shallow', 'Needs 4 L by cannula'] },
      { id: 'arm', x: 500, y: 200, ax: 330, ay: 232, icon: 'syringe', title: 'Arms and lines', short: 'Arms', look: ['Look before you cuff or stick'], now: ['Right arm twice the size: <b>nothing in it, nothing on it</b>', 'Good IV: saline is running', 'Central line. Culture from it, too'] },
      { id: 'heart', x: 470, y: 110, ax: 262, ay: 190, icon: 'pulse', title: 'Heart and BP', short: 'Heart', look: ['12-lead for every calcium or potassium problem'], now: ['Fast, BP holds', 'Short QT. Dry: low BP', 'MAP 57: fluids, then a pressor per order'] },
      { id: 'legs', x: 470, y: 300, ax: 380, ay: 262, icon: 'legs', title: 'Legs and back', short: 'Legs', look: ['Bone metastases? Ask about back pain, test both legs, check the bladder'], now: ['Strong', 'Thigh pain: possible fracture. Lift with a sheet', 'Strong'] }
    ]
  };

  /* ---------- 5) CAR-T, checkpoint ---------- */
  D.crs = {
    fever: 'Fever 38.0 °C or more',
    bp: ['BP fine', 'Low, fluids fix it', 'One pressor', 'Several pressors'],
    o2: ['Room air', 'Low flow, 6 L or less', 'High flow or mask', 'BiPAP or ventilator'],
    grades: [
      { label: 'No CRS grade yet.', sev: 'normal', text: 'CRS starts with fever. <b>After tocilizumab or steroids, fever can be gone</b>: then go by BP and oxygen.' },
      { label: 'Grade 1: fever only.', sev: 'mild', text: 'Call the team. Cultures and antibiotics as in neutropenic fever. Vitals and brain check more often.' },
      { label: 'Grade 2: needs help.', sev: 'moderate', text: 'Fluids, oxygen, <b>tocilizumab</b> per order (some protocols start at grade 1). ICU bed.' },
      { label: 'Grade 3: one pressor or high oxygen.', sev: 'severe', text: 'ICU. Tocilizumab <b>and</b> dexamethasone per protocol.' },
      { label: 'Grade 4: life support.', sev: 'critical', text: 'High-dose steroids per protocol. Look again for sepsis.' }
    ],
    noFever: { label: 'No fever, but sick: call now.', sev: 'critical', text: '<b>Had CRS, then got tocilizumab, steroids or acetaminophen?</b> Go by BP and oxygen alone: this is grade {g}. Never had a fever? Look for sepsis, bleeding or a clot.' },
    ice: {
      items: [
        { label: 'Knows where and when', max: 4, hint: 'year, month, city, hospital' },
        { label: 'Names 3 things', max: 3, hint: 'point at a clock, pen, button' },
        { label: 'Does what you ask', max: 1, hint: '“show me two fingers”' },
        { label: 'Writes a sentence', max: 1, hint: 'same sentence each shift' },
        { label: 'Counts down by tens', max: 1, hint: 'from 100' }
      ],
      wake: 'Can’t be woken', seiz: 'Seizure, stopped quickly',
      grades: [
        { label: 'No ICANS.', sev: 'normal', text: 'Repeat every shift or per protocol. <b>Writing is often lost first.</b>' },
        { label: 'Grade 1: mild.', sev: 'mild', text: 'Call. Aspiration check, seizure precautions. Restless? No sedative without asking the team.' },
        { label: 'Grade 2: moderate.', sev: 'moderate', text: '<b>Dexamethasone</b> per order. Hold food and pills if swallowing is unsafe.' },
        { label: 'Grade 3: severe.', sev: 'severe', text: '<b>Seizing now? Protect the airway, call, stop it with a benzodiazepine per order.</b> Then ICU, dexamethasone, EEG, head CT per order.' },
        { label: 'Grade 4: critical.', sev: 'critical', text: 'Airway first. High-dose steroids. A long seizure or brain swelling is grade 4 too.' }
      ]
    },
    note: 'Grading idea: ASTCT consensus 2019, in our words. The worst single finding sets the grade. <b>Vasopressin does not count:</b> one pressor + vasopressin is still grade 3. ICANS: wakes only to voice = at least grade 2, only to touch = at least grade 3.'
  };
  D.points = { items: [
    { icon: 'clock', label: 'When to expect it', sev: 'info', text: '<b>CRS:</b> first days after CAR-T; with bispecifics often 1–3 days after a step-up dose. It depends on the product. <b>ICANS:</b> often some days later, even after CRS has gone.' },
    { icon: 'brain', label: 'ICANS alone', sev: 'severe', text: '<b>No tocilizumab for ICANS alone:</b> it hardly reaches the brain. Dexamethasone is the drug. With CRS at the same time: both.' },
    { icon: 'shield', label: 'Checkpoint inhibitors', sev: 'moderate', text: 'Pembrolizumab, nivolumab, ipilimumab take the <b>brakes off</b> the immune system. Weeks to months later any organ can inflame: <b>colon</b> (diarrhea), <b>lung</b> (cough, low SpO₂), <b>glands</b> (low cortisol, thyroid), <b>heart</b>. Ask every cancer patient: “Any immunotherapy?” Hold the drug, steroids per order.' },
    { icon: 'heart', label: 'Checkpoint myocarditis', sev: 'critical', text: 'Rare, but roughly 1 in 4 to 1 in 2 die. New heart block, chest pain, weak eyelids, troponin up: 12-lead, monitor, call. High-dose methylprednisolone per order.' }
  ] };

  /* ---------- 6) meds ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'ca',
    groups: [{ id: 'ca', label: 'High calcium' }, { id: 'im', label: 'CRS, ICANS, cord' }],
    items: [
      { id: 'cal', group: 'ca', name: 'Calcitonin', icon: 'timer', tag: 'fast, short', dose: '4 units/kg SC every 12 h, up to 8 units/kg every 6 h',
        give: ['Works in 4–6 hours', 'The bridge for the first days'], hold: ['<b>Stops working after 48–72 h</b>', 'Nausea, flushing, allergy'] },
      { id: 'zol', group: 'ca', name: 'Zoledronic acid', icon: 'bone', tag: 'slow, strong', dose: '4 mg IV over at least 15 min',
        give: ['Works in 1–3 days', 'Fluids first'], hold: ['<b>Bad kidneys:</b> lower dose or not at all', 'Fever, aches', 'Low Ca²⁺ later; jaw problems'] },
      { id: 'den', group: 'ca', name: 'Denosumab', icon: 'bone', tag: 'kidney failure option', dose: '120 mg SC',
        give: ['Guideline’s first suggestion (low certainty)', 'Works over about a week'], hold: ['<b>Low Ca²⁺</b>, can be deep in kidney failure', 'Check Ca²⁺ and vitamin D'] },
      { id: 'toc', group: 'im', name: 'Tocilizumab', icon: 'lock', tag: 'blocks IL-6', dose: '8 mg/kg IV over 1 h, max 800 mg. May repeat per protocol',
        give: ['CRS, usually grade 2 or more', 'Dose on the unit <b>before</b> the cells go in'], hold: ['ICANS alone: not this drug', 'It hides fever and CRP: look for infection'] },
      { id: 'dex', group: 'im', name: 'Dexamethasone', icon: 'pill', tag: 'steroid', dose: 'ICANS: 10 mg IV, daily to every 6 h. Cord: 16 mg first, then 16 mg a day (NICE); US orders vary',
        give: ['Cord: weak legs? Ask for the dose before the MRI', 'IV push slowly'], hold: ['Glucose, stomach protection, mood', '<b>Possible lymphoma:</b> ask before the first dose, it can spoil the biopsy'] }
    ]
  };

  /* ---------- 7) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'pulse', label: 'Tall T waves after chemo', when: 'first 3 days', sev: 'critical', signs: ['Tall, narrow T, then wide QRS', 'Weak legs, urine falling'], do: ['12-lead, stat K⁺, call', 'IV calcium per order if QRS is wide'] },
      { icon: 'lungs', label: 'Swollen face + stridor', when: 'SVC', sev: 'critical', signs: ['Noisy breathing in, hoarse, confused'], do: ['Bolt upright, oxygen, airway team', 'Stent or radiation today'] },
      { icon: 'spine', label: 'Back pain + weak legs', when: 'any cancer', sev: 'critical', signs: ['Heavy legs, numb saddle area', 'Bladder full, no urge'], do: ['Flat, log-roll, call for MRI now', 'Dexamethasone per order, scan the bladder'] },
      { icon: 'flame', label: 'Fever after CAR-T', when: 'days 1–14', sev: 'critical', signs: ['38.0 °C or more, chills', 'Then BP and SpO₂ slide; words go missing'], do: ['Call the cell therapy team, cultures, antibiotic', 'Check the 10-point brain score'] }
    ]
  };

  /* ---------- 8) mini case ---------- */
  D.case = {
    title: 'Mr. B, 58, 80 kg',
    intro: 'Burkitt lymphoma, large belly mass, LDH very high. First chemo in 2 hours. K⁺ 4.4, phosphate 3.8, uric acid 6.8, Ca²⁺ 9.0, creatinine 1.0.',
    tiles: [{ key: 'k', label: 'K⁺', unit: 'mEq/L' }, { key: 'p', label: 'Phosphate', unit: 'mg/dL' }, { key: 'ca', label: 'Ca²⁺', unit: 'mg/dL' }, { key: 'uo', label: 'Urine', unit: 'mL/h' }],
    ranges: { k: { lo: 3.5, hi: 5, critHi: 6 }, p: { lo: 2.5, hi: 4.5, critHi: 8 }, ca: { lo: 8.5, hi: 10.5, critLo: 7 }, uo: { lo: 100, critLo: 40 } },
    start: { k: 4.4, p: 3.8, ca: 9.0, uo: 110 },
    steps: [
      { label: 'The fluid', cue: 'Order: “0.9% saline + 20 mEq KCl per liter, 250 mL/h.” What do you do?', options: [
        { text: 'Hang it: his K⁺ is normal right now', why: 'Normal now. In hours his cells will pour potassium out.' },
        { text: 'Call: ask for the same fluid without KCl', ok: true, why: 'Lots of fluid is right, potassium is not. New order: plain 0.9% saline, 250 mL/h.' },
        { text: 'Run it at half the rate to be careful', why: 'Less flow, and still potassium. Both go the wrong way.' },
        { text: 'Switch to lactated Ringer’s by yourself', why: 'It contains some potassium, and a change needs an order.' }] },
      { label: 'Rasburicase', cue: 'Rasburicase 16 mg IV is due now (0.2 mg/kg). G6PD is still pending. He says, “My brother got very sick from fava beans.” Next?', options: [
        { text: 'Give it: the kidneys can’t wait for a lab', why: 'If he lacks G6PD, this drug can destroy his red cells within hours.' },
        { text: 'Give half and watch the urine color', why: 'Half still triggers hemolysis.' },
        { text: 'Skip it and tell the next shift about it', why: 'Then nothing protects his kidneys tonight.' },
        { text: 'Hold it, call, and ask to speed up the lab', ok: true, why: 'Fava bean illness = think G6PD deficiency. The result comes back <b>normal</b> in an hour. Now it is given.' }] },
      { label: 'Odd result', cue: '12 h after chemo: K⁺ 5.8, phosphate 6.9, Ca²⁺ 6.8, creatinine 1.9. Uric acid <b>0.9</b>. The tube waited 2 hours at the desk. What about the 0.9?', vitals: { k: 5.8, p: 6.9, ca: 6.8, uo: 70 }, options: [
        { text: 'Redraw it on ice and send it right away', ok: true, why: 'Rasburicase kept eating uric acid in the warm tube. On ice: <b>5.2</b>. The drug works, but not as well as 0.9 looked.' },
        { text: 'Great news: tell the team TLS is over', why: 'K⁺ up 32%, phosphate past the line, creatinine nearly doubled: this is clinical TLS.' },
        { text: 'Ask for a second full rasburicase dose', why: 'Not on a result you can’t trust, and not on your own.' },
        { text: 'Ask to stop fluids: uric acid is low', why: 'Phosphate and potassium still need the flow.' }] },
      { label: 'Low calcium', cue: 'New order: calcium gluconate 2 g IV for Ca²⁺ 6.8. He has no tingling, no cramps. QTc and QRS are normal. Best action?', options: [
        { text: 'Give it: 6.8 is a critical value', why: 'With phosphate at 6.9, extra calcium can turn into crystals in his kidneys.' },
        { text: 'Give it as an oral dose with his dinner', why: 'Same problem, and it needs a new order.' },
        { text: 'Call: no symptoms, so ask to hold it', ok: true, why: 'The team agrees. Recheck Ca²⁺ with every lab, watch the QT, seizure precautions. Symptoms change the answer.' },
        { text: 'Ignore it: low calcium is harmless here', why: 'It can cause seizures and long QT. Hold the drug, not the watching.' }] },
      { label: '20 hours', cue: 'K⁺ <b>6.9</b>, phosphate 10.8, Ca²⁺ 6.6, urine 10 mL/h. The monitor shows <b>wide QRS, no P waves</b>. The team is on the way. What do you prepare FIRST?', vitals: { k: 6.9, p: 10.8, ca: 6.6, uo: 10 }, options: [
        { text: 'Furosemide 80 mg IV, then wait an hour', why: 'His kidneys have stopped. He doesn’t have an hour.' },
        { text: 'IV calcium now, dialysis right after', ok: true, why: 'Eight hours ago calcium could wait. <b>Now the heart is in danger</b>, so it is given per order. Insulin + dextrose buys time. Dialysis takes K⁺ and phosphate out.' },
        { text: 'More saline, as fast as it will go', why: 'No urine: it ends up in his lungs.' },
        { text: 'No calcium: phosphate is much too high', why: 'True without symptoms. A wide QRS from potassium changes the rule.' }], after: { k: 4.9, p: 5.6, ca: 7.8, uo: 25 } }
    ],
    summary: '<b>Take-home:</b> in tumor lysis: big flow without potassium, G6PD before rasburicase, uric acid on ice, treat calcium for <b>symptoms or a dangerous EKG</b>, and talk dialysis early.'
  };

  /* ---------- 9) quiz ---------- */
  D.quiz = [
    { tag: 'Lab pattern', plan: [TP.onc, TP.fe],
      q: 'Acute leukemia, 18 hours after the first chemo. Which set of labs fits tumor lysis syndrome?',
      options: ['K⁺ 3.0, phosphate 1.9, uric acid 3.1, Ca²⁺ 11.8', 'K⁺ 6.4, phosphate 2.1, uric acid 4.0, Ca²⁺ 12.2', 'K⁺ 3.1, phosphate 7.0, uric acid 9.8, Ca²⁺ 9.6', 'K⁺ 6.4, phosphate 7.2, uric acid 10.9, Ca²⁺ 6.7'], answer: 3,
      why: 'The cell spills potassium, phosphate and uric acid. Phosphate then grabs calcium, so calcium falls. Three up, one down.' },
    { tag: 'Low calcium', plan: [TP.lytes, TP.onc],
      q: 'In tumor lysis, Ca²⁺ is 6.9 and phosphate 8.1. Which finding would make IV calcium the right choice?',
      options: ['A uric acid of 12 mg/dL', 'Hand cramps and a seizure', 'A creatinine of 2.0 mg/dL', 'A phosphate of over 8 mg/dL'], answer: 1,
      why: 'Without symptoms, calcium feeds crystals. Seizure, tetany, arrhythmia or a dangerous potassium EKG: benefit wins.' },
    { tag: 'Swollen face', plan: [TP.va, TP.onc],
      q: 'A patient with lung cancer has a swollen face and right arm, and big chest veins. SpO₂ is 91%. Which plan is BEST?',
      options: ['Head up, oxygen, IV and BP away from that arm', 'Flat with legs up, and a large IV in that arm', 'Head up, with a 2-liter bolus into either arm', 'Turn to the right side, BP cuff on that arm'], answer: 0,
      why: 'The SVC is blocked: gravity helps drain the head. Drugs and cuffs in the affected arm drain poorly and add pressure. Too much fluid adds swelling.' },
    { tag: 'Back pain', plan: [TP.spine, TP.onc],
      q: 'Breast cancer. New mid-back pain for 5 days, worse lying down. Today both legs feel heavy. What should the nurse do FIRST?',
      options: ['Give a pain pill, then help to the chair', 'Ask for physical therapy to test walking', 'Keep the spine straight and call right now', 'Plan a back X-ray for the next morning'], answer: 2,
      why: 'Cord compression until proven otherwise. Leg strength at treatment often decides if a patient walks again. Expect dexamethasone and urgent MRI. Log-roll only.' },
    { tag: 'High calcium', plan: [TP.meds, TP.fe],
      q: 'Calcium is 15.4 mg/dL. The patient is drowsy and dry. Saline is running. Why is calcitonin ordered together with zoledronic acid?',
      options: ['Calcitonin protects the kidneys from the other drug', 'Calcitonin works in hours, the other one in days', 'Calcitonin lasts for weeks, the other one for hours', 'Calcitonin prevents a fever from the other drug'], answer: 1,
      why: 'Calcitonin is the bridge: quick, but it fades after 48 to 72 hours. By then zoledronic acid (or denosumab) has taken over.' },
    { tag: 'CAR-T day 3', plan: [TP.emerg, TP.meds],
      q: 'Day 3 after CAR-T: 39.4 °C, BP 84/46, 3 L of oxygen, alert, brain score 10 of 10. Fluids are running. What should the nurse expect next?',
      options: ['Dexamethasone alone, and stop the antibiotics', 'Acetaminophen, then vital signs every 4 hours', 'A sedative for comfort and a head CT scan', 'Tocilizumab, with cultures and antibiotics'], answer: 3,
      why: 'Fever, low BP and new oxygen = CRS, at least grade 2. Tocilizumab blocks IL-6. Sepsis looks the same, so it is treated at the same time.' },
    { tag: 'Brain score', plan: [TP.seiz, TP.onc],
      q: 'Day 6 after CAR-T, no fever. The patient knows the year, city and hospital but not the month, names 2 of 3 objects, follows a command, and can’t write or count down. What does this mean?',
      options: ['Score 6 of 10: grade 2 ICANS, so call', 'Score 8 of 10: grade 1 ICANS, so chart it', 'Score 6 of 10: normal for hospital day 6', 'Score 3 of 10: tocilizumab is the treatment'], answer: 0,
      why: '3 + 2 + 1 + 0 + 0 = 6. 3 to 6 is grade 2. ICANS can come after CRS has gone. Expect dexamethasone, seizure precautions and a swallow check.' },
    { tag: 'WBC 210,000', plan: [TP.onc, TP.emerg],
      q: 'New AML, WBC 210,000/µL, breathless, confused, SpO₂ 95%, Hgb 7.4, no bleeding. Two units of red cells are ordered “before the chemo.” What is the BEST action?',
      options: ['Give both units quickly so the brain gets oxygen', 'Give one unit now and the second one after chemo', 'Call: red cells can thicken the blood even more', 'Hold it and ask for a fluid restriction instead'], answer: 2,
      why: 'White cells already plug small vessels in brain and lungs. Many teams wait with red cells until the WBC is down, unless the patient bleeds or is unstable. Fluids help, restriction harms.' }
  ];

  D.refs = {
    list: [
      'Mirrakhimov AE, Voore P, Khan M, Ali AM. Tumor lysis syndrome: a clinical review. World J Crit Care Med. 2015;4(2):130-138. doi:10.5492/wjccm.v4.i2.130',
      'Joseph A, Zafrani L. How I treat tumor lysis syndrome. Clin J Am Soc Nephrol. 2023;18(12):1634-1636. doi:10.2215/CJN.0000000000000331',
      'Cairo MS, Bishop M. Tumour lysis syndrome: new therapeutic strategies and classification. Br J Haematol. 2004;127(1):3-11. doi:10.1111/j.1365-2141.2004.05094.x',
      'El-Hajj Fuleihan G, et al. Treatment of hypercalcemia of malignancy in adults: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2023;108(3):507-528. doi:10.1210/clinem/dgac621',
      'National Institute for Health and Care Excellence. Spinal metastases and metastatic spinal cord compression. NICE guideline NG234. 2023.',
      'Higdon ML, Atkinson CJ, Lawrence KV. Oncologic emergencies: recognition and initial management. Am Fam Physician. 2018;97(11):741-748.',
      'Röllig C, Ehninger G. How I treat hyperleukocytosis in acute myeloid leukemia. Blood. 2015;125(21):3246-3252. doi:10.1182/blood-2014-10-551507',
      'Lee DW, et al. ASTCT consensus grading for cytokine release syndrome and neurologic toxicity associated with immune effector cells. Biol Blood Marrow Transplant. 2019;25(4):625-638.',
      'Allopurinol tablets and mercaptopurine tablets. US prescribing information (DailyMed): interaction and dose sections.',
      'Schneider BJ, et al. Management of immune-related adverse events in patients treated with immune checkpoint inhibitor therapy: ASCO guideline update. J Clin Oncol. 2021;39(36):4073-4126. doi:10.1200/JCO.21.01440',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the two tumor lysis reviews (Mirrakhimov, Joseph) were read in full text. The other guidelines, drug labels and reviews were checked in abstracts, recommendation pages and summaries, not in full text. Urine goals, steroid doses and tocilizumab timing differ between sources: your protocol decides. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, pharmacy and your institution\'s protocols.'
  };

  window.SHOCK_DATA = D;
})();
