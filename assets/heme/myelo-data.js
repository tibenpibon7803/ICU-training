/*
 * Myelosuppression — QUICK-format lesson (Hematology and Immunology 2d). Page data for ShockUI + LessonUI + OncUI
 * (component formats: notes at the top of shock.js, lesson.js and assets/heme/onc.js: marrow, nadir, anc, fever, pltline).
 *
 * SOURCES. [F] = full text opened, relevant sections read. [S] = abstract, label excerpt, guideline summary or search summary ONLY.
 *  [F] Braga 2019 (PMC6333383, ASCO/IDSA commentary): triage to antibiotic not over 1 hour; no test separates bacteremia from uninfected fever, so treat all;
 *      cover gram-negative bacteria first (antipseudomonal beta-lactam); hand hygiene listed as a supportive measure.
 *  [S] Taplitz 2018 (ASCO/IDSA): fever = one oral temperature above 38.3 C (101 F) or above 38.0 C (100.4 F) for more than 1 hour; first dose within 1 hour of triage. A UCSF handbook writes
 *      "38.3 or more" and "38.0 or more": the page uses "or more" (safer side). An overview (AJMC) says IDSA 2011 allows 2 hours and NCCN names no time.
 *  [S] Freifeld 2011 (IDSA): profound = ANC 100 or less; high risk = profound and expected for more than 7 days; fever may be the only sign, inflammation is muted;
 *      hand hygiene first; single room not needed for every neutropenic patient (private room for stem cell transplant).
 *      Page choice (safer side): one reading of 38.0-38.2 = tell the provider now; with chills or feeling cold, treat as neutropenic fever.
 *  [S] ANC = WBC x (segs % + bands %); mild 1,000-1,499, moderate 500-999, severe under 500.
 *  [S] Nadir of white cells and platelets day 7-14, lowest often day 10-14, recovery by week 3-4 (patient pages of cancer societies); some drugs later (nitrosoureas, platelets
 *      4-6 weeks). Circulating life: white cells hours, platelets 7-10 days, red cells about 120 days.
 *  [S] Metcalf 2025 (AABB / ICTMG): chemo, not bleeding: under 10; lumbar puncture under 20; major surgery (not brain or spine) under 50; line at a compressible site
 *      under 10. Bleeding under 50: same line as the live Coagulopathies page. HIT / TTP: avoid platelets (Coagulopathies page).
 *  [S] NICE NG24 (2015): consider raising platelets above 100 for surgery in critical sites (brain, spine, back of the eye); threshold up to 100 for bleeding in critical sites.
 *      AABB / ICTMG 2025: brain bleed without surgery, count above 100: no platelets. Hence "often 100,000" for both.
 *  [S] Rectal route: expert advice, thin evidence (AHRQ case report page; a 2023 study with 40 rectal measurements found no link with bacteremia).
 *  [S] Neutropenic diet: no fewer infections (meta-analyses 2022; 2026: 15 studies, 4,320 patients, RR 1.02).
 *  [S] CDC 2007 isolation guideline, protective environment: for allogeneic transplant; filtered air, no flowers or plants; no routine gown and mask.
 *  [S] G-CSF: ASCO 2026: prevention when fever risk is about 20% or more; not routine for low ANC without fever, nor added to antibiotics. Pegfilgrastim label: not from
 *      14 days before to 24 hours after chemo; bone pain; spleen rupture (left upper belly or shoulder pain), ARDS, capillary leak.
 *  [S] Hgb: stable patient, transfuse under 7 (AABB 2023; live Anemia page).
 *  Teaching assumptions (no source): the curves and numbers of the example patient; bleeding signs per platelet zone (textbook knowledge); 2 blood culture sets, one from the
 *      line (usual practice); sepsis signs without fever; clean technique, mouth care, soft toothbrush, no IM.
 *  Patients (fictional): Mr. T, 61, he, day 10 after chemo: WBC 0.8, segs 30, bands 5 -> 800 x 0.35 = 280. Same numbers in the calculator and fever picture.
 *  Arithmetic: 1.2 -> 1,200 x (28 + 4)% = 384 (quiz 1). Presets: 6.0 x 60% = 3,600; 1.0 x 70% = 700; 5.0 x 9% = 450 (normal WBC, severe neutropenia).
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '2d. Myelosuppression' }],
    end: 'Done with myelosuppression?',
    next: { pre: 'Next', label: 'Oncologic complications', href: 'oncologic-complications.html' },
    endLinks: [
      { label: 'Related: Anemia (when to transfuse)', href: 'anemia.html', icon: 'blood' },
      { label: 'Related: Coagulopathies: DIC, HIT, ITP', href: 'coagulopathies.html', icon: 'drop' }
    ]
  };

  D.page = {
    title: 'Myelosuppression: Low Neutrophils, Low Platelets',
    lead: 'The bone marrow is a factory. Chemo slows it down, and the patient loses defenders, plugs and oxygen trucks.',
    eyebrow: 'CCRN test plan · Hematology and Immunology 2d',
    format: { type: 'quick', min: 6 },
    hero: ['#3b0a12', '#8f1d2c', '#e03131'],
    chips: ['ANC under 500 + fever = emergency', 'Antibiotic within 60 min', 'No pus, still infected', 'Nothing rectal'],
    sections: [
      { id: 'factory', nav: 'Factory', title: 'The key picture: the marrow factory', sub: 'Slide a line down. Watch the risk change.', components: ['marrow', 'nadir'] },
      { id: 'anc', nav: 'ANC', title: 'Count the defenders: ANC', sub: 'A “normal” WBC can hide a low ANC. Do the math.', components: ['anc'] },
      { id: 'fever', nav: 'Fever', title: 'Fever: the 60-minute clock', sub: 'Slide the temperature, then tap through the hour.', components: ['fever'] },
      { id: 'protect', nav: 'Protect', title: 'Platelets and protection', sub: 'One count, different lines for different patients.', components: ['pltline', 'points'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    my: 'Myelosuppression (e.g., thrombocytopenia, neutropenia)', co: 'Coagulopathies (e.g., ITP, DIC, HIT)', dys: 'blood dyscrasias (e.g., anemia)', hai: 'Healthcare-associated infections',
    tx: 'transfusion of blood products, exchange transfusions, massive transfusions', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Hematology and Immunology', icon: 'drop', items: ['d. ' + TP.my, { text: 'c. ' + TP.co, href: 'coagulopathies.html' }] },
      { label: 'Multisystem', icon: 'grid', items: ['9. ' + TP.hai] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.dys, TP.tx, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) factory ---------- */
  D.marrow = {
    lines: {
      wbc: { label: 'Neutrophils', unit: '/µL', stops: [5000, 3000, 1500, 1000, 700, 400, 200, 50], zones: [
        { min: 1500, sev: 'normal', tag: 'defended', text: 'plenty of defenders. They live only hours in the blood, so they run out first.' },
        { min: 1000, sev: 'mild', tag: 'mild', text: 'a little low. Watch the trend.' },
        { min: 500, sev: 'moderate', tag: 'moderate', text: 'infection risk climbs. Hands, lines, mouth.' },
        { min: 101, sev: 'critical', tag: 'severe', text: '<b>any fever is an emergency.</b> No pus, no redness, because no cells are left to make it.' },
        { min: 0, sev: 'critical', tag: 'profound', text: '<b>almost nobody on guard.</b> Fever may be the only sign, and sepsis moves fast.' }] },
      plt: { label: 'Platelets', unit: '/µL', stops: [250000, 150000, 100000, 60000, 40000, 20000, 12000, 6000], zones: [
        { min: 150000, sev: 'normal', tag: 'plugged', text: 'enough plugs. They live about a week to 10 days.' },
        { min: 50000, sev: 'mild', tag: 'low', text: 'usually no bleeding by itself. Ask before procedures and anticoagulants.' },
        { min: 20000, sev: 'moderate', tag: 'easy bruising', text: 'bruises, gum and nose bleeds. Bleeding now, or major surgery? Platelets are usual under 50,000.' },
        { min: 10000, sev: 'severe', tag: 'tiny red dots', text: 'look for petechiae on legs and in the mouth. Bleeding can start without injury.' },
        { min: 0, sev: 'critical', tag: 'can bleed alone', text: '<b>brain or gut can bleed without injury.</b> After chemo, platelets are usual under 10,000 even without bleeding.' }] },
      rbc: { label: 'Hemoglobin', unit: 'g/dL', stops: [14, 12, 10, 9, 8, 7, 6, 5], zones: [
        { min: 12, sev: 'normal', tag: 'full fleet', text: 'enough oxygen trucks. They live about 120 days, so they fall last.' },
        { min: 8, sev: 'mild', tag: 'tired', text: 'pale, tired, faster pulse.' },
        { min: 7, sev: 'moderate', tag: 'little reserve', text: 'fever or bleeding now costs more. Heart disease? Many teams transfuse under 8.' },
        { min: 0, sev: 'critical', tag: 'too few trucks', text: 'under 7: transfusion is usual in a stable patient. SpO₂ can still read 98%. See <a href="anemia.html">Anemia</a>.' }] }
    },
    presets: [{ label: 'Healthy', v: [0, 0, 0] }, { label: 'Day 10 after chemo', v: [6, 4, 3] }, { label: 'All lines down', v: [7, 7, 6] }]
  };
  D.nadir = {
    start: 10, low: [7, 14],
    days: [{ d: 0, anc: 4500, plt: 240, hgb: 11.5 }, { d: 3, anc: 3600, plt: 210, hgb: 11.2 }, { d: 5, anc: 2200, plt: 170, hgb: 10.9 }, { d: 7, anc: 900, plt: 110, hgb: 10.5 }, { d: 10, anc: 250, plt: 45, hgb: 9.8 }, { d: 12, anc: 150, plt: 35, hgb: 9.5 },
      { d: 14, anc: 350, plt: 45, hgb: 9.2 }, { d: 17, anc: 1100, plt: 110, hgb: 9 }, { d: 21, anc: 2600, plt: 200, hgb: 9.1 }, { d: 28, anc: 4300, plt: 240, hgb: 9.8 }],
    phases: [
      { to: 4, sev: 'mild', title: 'Looks fine.', text: 'Cells made before chemo are still working.' },
      { to: 6, sev: 'moderate', title: 'Falling.', text: 'No new cells come out. Neutrophils drop first.' },
      { to: 14, sev: 'critical', title: 'The nadir: lowest point.', text: 'Fever now? <b>Think infection until proven otherwise.</b>' },
      { to: 20, sev: 'moderate', title: 'Waking up.', text: 'Counts climb. Keep the precautions until the team lifts them.' },
      { to: 28, sev: 'normal', title: 'Recovered, usually.', text: 'Most regimens are back by week 3 to 4, in time for the next round.' }
    ],
    note: 'Example patient. The nadir depends on the drug: some come weeks later. <b>Always ask: “When was the last chemo, and which one?”</b>'
  };

  /* ---------- 2) ANC ---------- */
  D.anc = {
    start: { wbc: 0.8, seg: 30, band: 5 },
    presets: [{ label: 'Mr. T, day 10', v: { wbc: 0.8, seg: 30, band: 5 } }, { label: 'WBC low, ANC better', v: { wbc: 1, seg: 60, band: 10 } }, { label: 'Hidden: WBC 5.0', v: { wbc: 5, seg: 8, band: 1 } }, { label: 'Healthy', v: { wbc: 6, seg: 56, band: 4 } }],
    zones: [
      { min: 1500, sev: 'normal', label: 'Normal.', text: '1,500 or more.' },
      { min: 1000, sev: 'mild', label: 'Mild neutropenia.', text: 'Under 1,500.' },
      { min: 500, sev: 'moderate', label: 'Moderate.', text: 'Under 1,000. Falling toward 500 in the next 2 days? Treat a fever as if it were already there.' },
      { min: 101, sev: 'critical', label: 'Severe.', text: 'Under 500. Fever = emergency.' },
      { min: 0, sev: 'critical', label: 'Profound.', text: '100 or less. Highest risk, more so if it lasts over 7 days.' }
    ]
  };

  /* ---------- 3) fever ---------- */
  D.fever = {
    who: '<b>Mr. T</b>, 61, day 10 after chemo, ANC 280. “I just feel cold.” No cough, no redness.',
    start: 38.1,
    text: {
      yes: '<b>Fever. One reading is enough.</b> The clock starts now.',
      held: '<b>Fever.</b> 38.0 or more for an hour counts too. The clock starts now.',
      wait: '<b>One reading of 38.0 to 38.2: tell the provider now</b>, and recheck within the hour. Chills, “I feel cold,” low BP or confusion? Treat it as neutropenic fever: the clock starts now.',
      no: '<b>No fever.</b> Steroids and acetaminophen can hide one. Does he look sick? Call.',
      cold: '<b>Cold can be sepsis too.</b> Check BP, skin, mind. Call.'
    },
    steps: [
      { when: 'first', title: 'Call', icon: 'phone', text: 'Say it plainly: <b>“Neutropenic fever, ANC 280.”</b> Full vitals. Look at mouth, skin, lines and around the anus (look only).' },
      { when: 'next', title: 'Cultures', icon: 'flask', text: '<b>Before the antibiotic</b>, if this does not delay it. Usually 2 sets: with a central line, one from the line and one from a vein. Add lactate and labs.' },
      { when: 'by 60 min', title: 'Antibiotic', icon: 'syringe', text: '<b>First dose in within 60 minutes</b> of arrival or fever. Broad, covering <i>Pseudomonas</i>, per order. Don’t wait for X-ray or results.' },
      { when: 'then', title: 'Recheck', icon: 'refresh', text: 'BP, mind, urine, lactate again. BP low? Fluids and pressors per order: see <a href="../shock/distributive.html">Septic shock</a>.' }
    ],
    note: '101 °F = 38.3 °C, 100.4 °F = 38.0 °C. Guidelines word the cutoff as “above” or “at least”: follow your policy. Most now say 60 minutes; one older guideline allowed 2 hours.'
  };

  /* ---------- 4) platelets + protection ---------- */
  D.pltline = {
    start: 14, max: 80,
    rows: [
      { label: 'After chemo, not bleeding', icon: 'bed', cut: 10, yes: 'Platelets are usual.', no: 'No transfusion for the number alone.' },
      { label: 'Lumbar puncture', icon: 'spine', cut: 20, yes: 'Platelets first.', no: 'Usually fine to go on.' },
      { label: 'Major surgery', icon: 'scalpel', cut: 50, soft: true, yes: 'Platelets first. Brain or spine: the line is often 100,000.', no: 'Usually fine to go on. <b>Brain or spine surgery: ask, often 100,000.</b>' },
      { label: 'Bleeding now', icon: 'drop', cut: 50, soft: true, yes: 'Platelets are usual. Call.', no: 'Call. Look for another cause too. <b>Bleeding in the brain: the line is often 100,000.</b>' }
    ],
    note: 'Low platelets on <b>heparin</b>, or TTP? Different rules: platelets can harm. See <a href="coagulopathies.html">Coagulopathies</a>.'
  };
  D.points = { items: [
    { icon: 'soap', label: 'Hands first', sev: 'critical', text: '<b>Hand hygiene is the top protection:</b> staff, family, patient. Then clean line care, daily mouth care, no sick visitors.' },
    { icon: 'x', label: 'Nothing rectal', sev: 'critical', text: '<b>No rectal temps, suppositories or enemas.</b> A tiny tear lets gut bacteria or bleeding through. The proof is thin, but experts agree and there is an easy alternative.' },
    { icon: 'shield', label: 'What doesn’t help', sev: 'info', text: '<b>Special “neutropenic diets”</b> did not lower infections in studies: safe food handling is enough. Routine gowns and masks: no proof. Filtered-air rooms without flowers are for donor stem cell transplants. Follow your unit’s policy.' },
    { icon: 'drop', label: 'Bleeding precautions', sev: 'severe', text: 'Soft toothbrush, electric razor, no IM shots, no NSAIDs or aspirin without asking, longer pressure after sticks, fall prevention.' },
    { icon: 'syringe', label: 'G-CSF', sev: 'mild', text: '<b>Filgrastim, pegfilgrastim</b> push the marrow to make neutrophils. Given to <b>prevent</b> fever, at least 24 h after chemo. Not a routine rescue once fever starts. Bone pain is common. <b>Left belly or shoulder pain: think spleen, call.</b>' }
  ] };

  /* ---------- 5) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'thermo', label: 'Neutropenic sepsis', when: 'ANC under 500', sev: 'critical', signs: ['Fever or chills, often <b>nothing else</b>', 'Later: fast pulse, low BP, confusion, or a <b>low</b> temperature'], do: ['Call, cultures, antibiotic within 60 min', 'Lactate, fluids and pressors per order'] },
      { icon: 'brain', label: 'Headache, low platelets', when: 'worst under 10,000', sev: 'critical', signs: ['New headache, vomiting, sleepy, one pupil bigger'], do: ['Call now: urgent head CT', 'Head up, stop anticoagulants per order, platelets ready'] },
      { icon: 'gi', label: 'Belly pain, no neutrophils', when: 'at the nadir', sev: 'severe', signs: ['Right-sided pain, fever, diarrhea: the bowel wall may be infected'], do: ['Call, NPO, <b>no enema, no rectal tube</b>', 'Cultures and antibiotics per order'] }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'ANC', plan: [TP.my],
      q: 'WBC 1.2 × 10³/µL, segs 28%, bands 4%, lymphocytes 60%. What is the ANC, and what does it mean?',
      options: ['1,200: mild neutropenia', '336: moderate neutropenia', '384: severe neutropenia', '720: moderate neutropenia'], answer: 2,
      why: '1,200 × (28 + 4)% = 384. Bands count: they are young neutrophils. Under 500 is severe.' },
    { tag: 'First hour', plan: [TP.my, TP.emerg],
      q: 'Day 11 after chemo, ANC 240. Oral temperature is 38.1 °C at 14:00 and 38.2 °C at 15:10. No cough, clean line site, clear chest X-ray. What is the BEST plan?',
      options: ['Blood cultures, then antibiotic within the hour', 'Acetaminophen, then recheck in four hours', 'Wait for a positive culture, then antibiotics', 'Antibiotics only when it reaches 38.3 °C'], answer: 0,
      why: '38.0 or more for over an hour is a fever. Without neutrophils there is no pus and the X-ray can look clean. Every hour of delay raises the risk.' },
    { tag: 'Question the order', plan: [TP.my, TP.meds],
      q: 'A patient with ANC 150 and platelets 18,000 has had no stool for 3 days. The order reads “bisacodyl suppository now.” What is the BEST action?',
      options: ['Give it with plenty of gel and a gentle hand', 'Give a small enema, since that is softer', 'Skip it and chart that the patient refused', 'Hold it, call, and ask for an oral laxative'], answer: 3,
      why: 'Rectal tissue tears easily: bacteria in, blood out. Constipation still needs treatment, by mouth or tube. Also ask about belly pain first.' },
    { tag: 'Platelets', plan: [TP.tx, TP.my],
      q: 'Leukemia, day 12 of chemo. Platelets 14,000, no bleeding, no fever, no procedure planned. No heparin. What should the nurse expect?',
      options: ['Platelets now, to reach at least 50,000', 'Close watching, with no platelets for now', 'Plasma now, to prevent a brain bleed', 'Platelets every day until the ANC is up'], answer: 1,
      why: 'After chemo, without bleeding, the usual line is 10,000. Bleeding, major surgery or a lumbar puncture changes the line. Check skin, gums, urine, stool and mind.' },
    { tag: 'When?', plan: [TP.my, TP.hai],
      q: 'A patient got chemo 2 days ago. Counts are normal today. The family asks when infection is MOST likely. Which answer is BEST?',
      options: ['“Today: the drug is strongest right now.”', '“In two months, when red cells run out.”', '“Around days 7 to 14, at the lowest point.”', '“Only if a central line is put in place.”'], answer: 2,
      why: 'Cells made before chemo hide the damage for days. The nadir is about day 7 to 14 for many regimens. Teach now: thermometer at home, call for 38.0 °C (100.4 °F) or more.' }
  ];

  D.refs = {
    list: [
      'Taplitz RA, Kennedy EB, Bow EJ, et al. Outpatient management of fever and neutropenia in adults treated for malignancy: American Society of Clinical Oncology and Infectious Diseases Society of America clinical practice guideline update. J Clin Oncol. 2018;36(14):1443-1453. doi:10.1200/JCO.2017.77.6211',
      'Braga CC, Taplitz RA, Flowers CR. Clinical implications of febrile neutropenia guidelines in the cancer patient population. J Oncol Pract. 2019;15(1):25-26. doi:10.1200/JOP.18.00718',
      'Freifeld AG, Bow EJ, Sepkowitz KA, et al. Clinical practice guideline for the use of antimicrobial agents in neutropenic patients with cancer: 2010 update by the Infectious Diseases Society of America. Clin Infect Dis. 2011;52(4):e56-e93.',
      'Metcalf RA, Nahirniak S, Guyatt G, et al. Platelet transfusion: 2025 AABB and ICTMG international clinical practice guidelines. JAMA. 2025;334(7):606-617. doi:10.1001/jama.2025.7529',
      'National Institute for Health and Care Excellence. Blood transfusion. NICE guideline NG24. 2015. Platelet transfusion section.',
      'Gyawali B, Bohlke K, Dickter JK, et al. WBC growth factors: ASCO guideline update. J Clin Oncol. 2026;44(9):812-824. doi:10.1200/JCO-25-02938',
      'Centers for Disease Control and Prevention. 2007 guideline for isolation precautions, Appendix A, Table 5: components of a protective environment.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: one full article on the fever guidelines was read (Braga 2019). The other guidelines and drug labels were checked in abstracts and summaries, not in full text. The nadir days come from cancer society pages. Mouth care and bleeding precautions are general practice. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; thresholds are typical adult teaching values. Always follow provider orders and your institution\'s neutropenia and transfusion policies.'
  };

  window.SHOCK_DATA = D;
})();
