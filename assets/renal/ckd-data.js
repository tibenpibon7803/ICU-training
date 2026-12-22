/*
 * Chronic kidney disease — QUICK-format lesson (Renal and Genitourinary 4b). Page data for ShockUI + RenalUI (assets/renal/renal.js:
 * rngfr, rnpick) + EndoUI (assets/endo/endo.js: sequence).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. No source was read in full: the full-text site asked for a robot check, so reading stopped there.
 *  [S] GFR stages 90 / 60-89 / 45-59 / 30-44 / 15-29 / under 15; stages 1 and 2 count as CKD only with other kidney damage: National Kidney Foundation, "How to classify CKD", from KDIGO.   3 months or more: KDIGO 2024.
 *  [S] Problems grow as GFR falls, anemia usually from stage 3, parathyroid hormone rises before phosphate: NIDDK, review summaries. The bars (0-3) are a TEACHING SKETCH, not measured values.
 *  [S] Hb: KDIGO 2026: ESA drugs not used to keep Hb at 11.5 g/dL or higher.   [T] transfusion can make antibodies that make a transplant match harder.
 *  [S] Enoxaparin: dose lowered when CrCl is under 30 mL/min (current US label); once-daily doses: older label chart.   [T] heparin often chosen on dialysis.
 *  [S] Morphine and meperidine leftovers build up; meperidine: seizures; hydromorphone and fentanyl: lower doses, close watch; sources disagree about fentanyl on dialysis (reviews).   Gabapentin leaves only through the kidney; jerks, sleepiness (case reports).
 *  [S] Cefepime: confusion, jerks, silent seizures; kidney disease in 80% of reported cases (Payne 2017).   [T] full first dose, later doses smaller or further apart.
 *  [S] Phosphate enema: very high phosphate, very low calcium, cramps, low BP (enema toxicity series and reviews; VA safety sheet).   [T] seizures from low calcium.
 *  [S] Sodium phosphate products: FDA 2014.  Magnesium laxatives: case report and reviews.   [T] polyethylene glycol, lactulose, senna as usual choices.
 *  [S] Contrast: eGFR under 30 and NOT on dialysis: IV saline (ACR and NKF consensus 2020).   [T] NSAIDs, aminoglycosides, vancomycin as kidney poisons; potassium list.
 *  [S] Troponin above the usual limit in 149 of 150 dialysis patients without a heart attack; serial values advised (SONG-HD).
 *  [S] Fistula: no cuff, IV or blood draw; buzz and whoosh; cold, numb hand (hospital leaflets, MedlinePlus). Bleeding: finger pressure on the point, not a bulky dressing; tourniquet: sources disagree (emergency teaching pages, NHS leaflet).
 *  [S] Dialysis catheter lock 5,000 vs 1,000 units/mL: more major bleeding. Page matches modules/skills/central-line-care.html.
 *  [S] High K: EKG normal in stable dialysis patients with K up to 6.7 (NDT 2002). Insulin 10 units + dextrose 25 g, calcium works in minutes and wears off in 20-60 min (reviews, Merck Manual).
 *  [S] Glucose after insulin: at least 3 h in dialysis patients, lows also seen at 4 and 6 h; protocols check up to 6 h. Page says hourly for at least 6 h, per protocol; matches live page ekg.html.
 *  [S] Uremic pericarditis: worse lying flat, rub, EKG may lack the usual changes (sources disagree), heparin-free dialysis, tamponade possible with a normal heart rate (CCJM 2023; Southern Medical Journal case).
 *      Tamponade with low BP: drain the sac; dialysis treats the cause (case reports PMC10643030, PMC10103325, PMC4376232). Care with fluid removal: one case report.   [T] pulling fluid lowers filling; matches live page cardiac-tamponade.html.
 *  [S] BP pills before dialysis: advice differs (TAKE-HOLD trial 2021; Washington State nursing FAQ: no holding without an order). Many antibiotics are given at the end or after.
 *  [S] Low BP on dialysis: stop pulling fluid, legs up, isotonic saline (guideline list in a review). Disequilibrium: headache, nausea, confusion, seizure, mostly first treatments (StatPearls).
 *  [S] Uremic bleeding: desmopressin 0.3 mcg/kg IV (one study used 0.4), works within about 1 h, fades with repeats; US label (DailyMed): contraindicated at CrCl under 50, uremic bleeding not a labeled use; low sodium warning: live page diabetes-insipidus.html.
 *  [S] PD: cloudy bag = infection: live page peritonitis.html.   [T] belly full and breathless, glucose in the fluid.
 * PATIENTS (fictional): Mr. R 58: K 7.3, SpO2 86%, BP 188/102 everywhere. Quiz: BUN 148 to 61.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', CVC = '../skills/central-line-care.html', TAMP = '../cardiovascular/cardiac-tamponade.html', PERI = '../gastrointestinal/peritonitis.html', IV = '../skills/iv-insertion.html', EKG = '../cardiovascular/ekg.html#lytes';

  D.backnav = {
    back: { label: 'Renal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Renal', href: LIST }, { label: '4b. Chronic kidney disease' }],
    end: 'Done with chronic kidney disease?',
    next: { pre: 'Next', label: 'Renal and GU infections', href: 'renal-gu-infections.html' },
    endLinks: [{ label: 'Related: Central line care', href: CVC, icon: 'syringe' }]
  };

  D.page = {
    title: 'Chronic kidney disease (CKD)',
    lead: 'The filter is worn out. What fails, and what can hurt this patient in your ICU?',
    eyebrow: 'CCRN test plan · Renal 4b',
    format: { type: 'quick', min: 9 },
    hero: ['#06262a', '#0f5a60', '#4cc3c9'],
    chips: ['Save the fistula arm', 'Ask about every dose', 'Missed dialysis = K⁺ + lungs'],
    sections: [
      { id: 'filter', nav: 'The filter', title: 'Key picture: the filter fails', components: ['rngfr'] },
      { id: 'icu', nav: 'In your ICU', title: 'The CKD patient in your ICU', components: ['rnpick@board'] },
      { id: 'access', nav: 'Fistula', title: 'Save the lifeline', components: ['rnpick@access'] },
      { id: 'missed', nav: 'Missed dialysis', title: 'Missed dialysis: three killers', components: ['rnpick@killers', 'sequence'] },
      { id: 'day', nav: 'Dialysis day', title: 'Dialysis day', components: ['rnpick@day'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { ckd: 'Chronic kidney disease (CKD)', tox: 'Identify nephrotoxic agents', rrt: 'Recognize indications for and manage patients requiring renal therapeutic intervention (e.g., hemodialysis, CRRT, peritoneal dialysis)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Renal and Genitourinary', icon: 'kidney', items: ['b. ' + TP.ckd] }, { label: 'Nursing actions', icon: 'check', items: [TP.tox, TP.rrt] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) filter ---------- */
  D.rngfr = {
    start: 22,
    stages: [
      { min: 90, tag: 'G1', name: 'normal flow', sev: 'normal', text: 'Only CKD if something else shows damage for 3 months, like protein in the urine.' },
      { min: 60, tag: 'G2', name: 'a little low', sev: 'normal', text: 'No symptoms. BP may already be high. Protein in the urine is the clue.' },
      { min: 45, tag: 'G3a', name: 'half the filter', sev: 'mild', text: 'Still feels fine. Labs start to drift. Drug doses start to matter.' },
      { min: 30, tag: 'G3b', name: 'a third left', sev: 'moderate', text: 'Tired, a bit pale. Phosphate, acid and potassium begin to climb.' },
      { min: 15, tag: 'G4', name: 'severe', sev: 'severe', text: 'Little reserve. One bad drug or one low BP can finish the kidney. <b>Save the arm veins now.</b>' },
      { min: 0, tag: 'G5', name: 'kidney failure', sev: 'critical', text: 'Water, potassium and toxins stay in. Dialysis, transplant or comfort care.' }
    ],
    rows: [
      { id: 'bp', icon: 'gauge', label: 'High BP', lv: [0, 1, 1, 2, 2, 3], text: 'Salt and water stay, and the kidney calls for more pressure. High BP then scars the kidney more.' },
      { id: 'hb', icon: 'blood', label: 'Anemia', lv: [0, 0, 1, 1, 2, 3], text: 'The kidney makes EPO, the “make red cells” signal. Less EPO, fewer red cells.' },
      { id: 'bone', icon: 'rnbone', label: 'Weak bones', lv: [0, 0, 1, 1, 2, 3], text: 'Phosphate up, calcium down. The body pulls calcium out of the bones.' },
      { id: 'acid', icon: 'ph', label: 'Acid', lv: [0, 0, 0, 1, 2, 3], text: 'Acid stays in, HCO₃⁻ falls. Breathing gets deeper to blow it off.' },
      { id: 'k', icon: 'pulse', label: 'Potassium', lv: [0, 0, 0, 1, 2, 3], text: 'It can’t leave in the urine. It climbs quietly, then stops the heart.' },
      { id: 'water', icon: 'droplets', label: 'Water', lv: [0, 0, 0, 1, 2, 3], text: 'Swollen ankles, crackles, weight up. The scale tells you first.' },
      { id: 'tox', icon: 'brain', label: 'Toxins', lv: [0, 0, 0, 0, 1, 3], text: 'Platelets don’t stick, so they bleed. Foggy mind, nausea, itching, sore heart sac.' }
    ],
    note: '<b>A low GFR is CKD only if it lasts 3 months or more. A sudden drop is AKI.</b> GFR 60 or more counts only with other kidney damage. Typical picture, patients differ. Unit: mL/min/1.73 m².'
  };

  /* ---------- 2) board ---------- */
  D.board = {
    name: 'What are you about to give or read?', cols: 3, start: 'pain',
    items: [
      { id: 'clot', label: 'Blood thinner', icon: 'syringe', sev: 'severe', rows: [['warn', 'Risk', '<b>enoxaparin</b> builds up. Bleeding.'], ['bolt', 'You do', 'CrCl under 30: check that the dose was lowered. On dialysis: ask pharmacy. Heparin is often used instead.', 'do']] },
      { id: 'pain', label: 'Pain drugs', icon: 'rnpill', sev: 'critical', rows: [['warn', 'Risk', '<b>morphine and meperidine</b> leave toxic leftovers: slow breathing, jerks, seizures. <b>Gabapentin</b> builds up too.'], ['bolt', 'You do', 'question meperidine. Ask about small doses of hydromorphone or fentanyl. New jerks or hard to wake: hold it and call.', 'do']] },
      { id: 'abx', label: 'Antibiotics', icon: 'virus', sev: 'severe', rows: [['warn', 'Risk', '<b>cefepime</b> can cause confusion, jerks, silent seizures.'], ['bolt', 'You do', 'never delay the first dose in sepsis. Then ask pharmacy: smaller, further apart, or after dialysis?', 'do']] },
      { id: 'lax', label: 'Laxatives', icon: 'rnban', sev: 'critical', rows: [['rnban', 'Question it', '<b>milk of magnesia, magnesium citrate, phosphate enema.</b> Magnesium builds up: weak muscles, low BP, slow breathing. Phosphate builds up: calcium drops, cramps, low BP, seizures.', 'nv'], ['bolt', 'You do', 'ask for polyethylene glycol, lactulose or senna.', 'do']] },
      { id: 'ct', label: 'CT contrast', icon: 'rnscan', sev: 'moderate', rows: [['warn', 'Risk', 'contrast, <b>ketorolac and other NSAIDs</b>, gentamicin, high vancomycin levels: all can hurt what is left.'], ['bolt', 'You do', 'GFR under 30, not on dialysis: ask about IV saline. Life-saving scan? Don’t delay it.', 'do']] },
      { id: 'k', label: 'Potassium', icon: 'pulse', sev: 'critical', rows: [['eye', 'It hides in', 'salt substitute, orange juice, bananas, tomatoes, <b>KCl in IV bags</b>, spironolactone, ACE inhibitors, trimethoprim.'], ['bolt', 'You do', 'question every bag with KCl. Ask for a renal diet or tube feed.', 'do']] },
      { id: 'trop', label: 'Troponin', icon: 'heart', sev: 'moderate', rows: [['eye', 'Know', 'it is often high <b>all the time</b>. One number says little.'], ['bolt', 'You do', 'repeat it. <b>Changing</b> + chest pain or a new EKG = heart attack until proven otherwise.', 'do']] },
      { id: 'water', label: 'Fluids', icon: 'droplets', sev: 'severe', rows: [['warn', 'Risk', 'no urine = every mL stays, flushes too.'], ['bolt', 'You do', 'daily weight, no “routine” fluids, ask for concentrated drips. <b>Septic shock still needs fluid:</b> bolus per order, lungs after each one.', 'do']] },
      { id: 'hb', label: 'Low Hb', icon: 'blood', sev: 'moderate', rows: [['eye', 'Goal', '<b>not normal.</b> EPO-type drugs are not used to hold Hb at 11.5 or more: stroke and clots.'], ['bolt', 'You do', 'few, small blood draws. Transplant hope? Say so before a transfusion. Never wait if they bleed.', 'do']] }
    ]
  };

  /* ---------- 3) access ---------- */
  D.access = {
    name: 'What do you see?', cols: 3, art: 'arm', start: 'ok',
    items: [
      { id: 'ok', label: 'Healthy', sev: 'normal', rows: [['hand', 'Every shift', 'feel the <b>buzz</b> (thrill), hear the <b>whoosh</b> (bruit). Check again after any low BP.', 'do'], ['rnban', 'Never this arm', 'BP cuff, IV, blood draw, tight sleeve. Put up a sign. No fistula yet? <a href="' + IV + '">Save the veins</a>.', 'nv']] },
      { id: 'bleed', label: 'Bleeding', sev: 'critical', rows: [['bolt', 'Now', '<b>one or two gloved fingers, firm, right on the hole.</b> Call for help. Lie flat. Don’t let go to look.', 'do'], ['rnban', 'Not', 'a pile of gauze: it hides the bleeding. Tourniquet only as a last resort, per policy: sources disagree.', 'nv'], ['eye', 'It warns first', 'shiny thin skin, a scab, a growing bulge: call today.']] },
      { id: 'steal', label: 'Cold hand', sev: 'severe', rows: [['eye', 'Steal', 'the fistula takes the hand’s blood. Cold, pale, numb, painful, worse on dialysis.'], ['bolt', 'You do', 'compare both hands: color, pulse, strength. Call. Weak fingers or dark tips: urgent.', 'do']] },
      { id: 'clot', label: 'Clotted', sev: 'severe', rows: [['bolt', 'You do', '<b>call right away.</b> Early, it can often be opened. Ask: is dialysis due? What is the K⁺?', 'do'], ['rnban', 'Never', 'rub it or squeeze it.', 'nv']] },
      { id: 'cath', label: 'Catheter', sev: 'moderate', rows: [['rnban', 'Not yours', 'dialysis staff only. No labs, drips or flushes without an order: the lock may be strong heparin. See <a href="' + CVC + '">Central line care</a>.', 'nv'], ['bolt', 'You do', 'keep it clamped, capped, dry. Fever or chills: think line infection.', 'do']] }
    ]
  };

  /* ---------- 4) missed dialysis ---------- */
  D.killers = {
    name: 'Three killers', cols: 3, start: 'k',
    items: [
      { id: 'k', label: 'Potassium', icon: 'pulse', sev: 'critical', rows: [['eye', 'See', 'weak legs, slow pulse, tall T, wide QRS. <b>The EKG can look normal with a high K⁺.</b> See <a href="' + EKG + '">EKG</a>.'], ['bolt', 'You do', 'monitor, 12-lead, stat K⁺, call.', 'do']] },
      { id: 'lung', label: 'Wet lungs', icon: 'lungs', sev: 'critical', rows: [['eye', 'See', 'can’t lie flat, crackles, high BP, SpO₂ falling.'], ['bolt', 'You do', 'sit up, oxygen, ask about BiPAP. No urine? A diuretic won’t help. Dialysis will.', 'do']] },
      { id: 'sac', label: 'Heart sac', icon: 'rnsac', sev: 'critical', rows: [['eye', 'See', 'pain worse lying flat, a scratchy rub. <b>BP falls, neck veins full: tamponade.</b> The pulse may stay normal.'], ['bolt', 'You do', 'call, echo now. <b>Tamponade: the sac must be drained.</b> Don’t pull fluid: BP can crash. Stable, only pain and a rub? Dialysis <b>without heparin</b>. See <a href="' + TAMP + '">Tamponade</a>.', 'do']] }
    ]
  };
  D.sequence = {
    title: 'Your turn: tap a safe order', prompt: '<b>Mr. R, 58, missed two sessions.</b> K⁺ 7.3, wide QRS, SpO₂ 86%, BP 188/102.',
    sets: [{
      label: 'Mr. R', show: ['hd', 'ca', 're', 'sit', 'ins', 'call'],
      done: 'Calcium protects, insulin hides, <b>dialysis removes</b>.',
      items: [
        { id: 'sit', text: 'Sit up, oxygen, monitor', after: [], early: '', why: 'He can’t breathe flat, and the heart may stop.' },
        { id: 'call', text: 'Call rapid response and dialysis team', after: [], early: '', why: 'Dialysis takes time to set up. Call early.' },
        { id: 'ca', text: 'Calcium IV, per order', after: ['sit', 'call'], early: 'Air, monitor and the call come first.', why: 'It protects the heart in minutes, but wears off within the hour. K⁺ does not change.' },
        { id: 'ins', text: 'Insulin + dextrose IV, per order', after: ['ca'], early: 'The QRS is wide. Protect the heart first.', why: 'Pushes K⁺ into cells. Often 10 units regular + 25 g dextrose. Check glucose every hour for at least 6 hours, per protocol. Repeat K⁺ while you wait for dialysis.' },
        { id: 'hd', text: 'Dialysis', after: ['ins'], early: 'It takes time to start. What keeps him alive until then?', why: 'The only step here that takes K⁺ and water out.' },
        { id: 're', text: 'K⁺ again, after dialysis', after: ['hd'], early: 'This one is the check after dialysis. Glucose checks and a repeat K⁺ start soon after the insulin.', why: 'K⁺ can climb back out of the cells.' }
      ]
    }]
  };

  /* ---------- 5) dialysis day ---------- */
  D.day = {
    name: 'Dialysis day', cols: 4, start: 'before',
    items: [
      { id: 'before', label: 'Before', icon: 'list', sev: 'info', rows: [['check', 'Check', 'weight, BP, K⁺, fistula buzz.'], ['phone', 'Ask, don’t guess', '<b>BP pills</b> (hold if BP drops on dialysis? advice differs), <b>antibiotics</b> (often after), <b>blood thinners</b>. Holding needs an order.', 'do']] },
      { id: 'after', label: 'After', icon: 'clock', sev: 'severe', rows: [['gauge', 'Low BP', 'lie flat, legs up. Still on the machine? <b>Stop pulling fluid.</b> Small saline bolus per order. No better: think heart sac, bleeding, sepsis.'], ['brain', 'Headache, vomiting, confused', 'brain swelling after a fast first dialysis (disequilibrium). <b>Call. Can become a seizure.</b>'], ['blood', 'Bleeding', 'heparin was used. Watch needle holes. Ask before any new line or IM shot.']] },
      { id: 'bleed', label: 'Oozing', icon: 'droplets', sev: 'severe', rows: [['eye', 'Why', 'the platelet <b>count</b> is often fine. The platelets don’t <b>stick</b>.'], ['bolt', 'Per order', '<b>desmopressin</b>, usual dose 0.3 mcg/kg IV. Off-label: the US label says not if CrCl is under 50, so check with pharmacy. Works in about 1 hour, fades if repeated. It holds water: limit fluids, watch Na⁺. Dialysis helps too.', 'do']] },
      { id: 'pd', label: 'Belly (PD)', icon: 'rnbag', sev: 'moderate', rows: [['eye', 'Know', 'fluid sits in the belly and pulls toxins out. Mask, clean hands, warm bag. Write down in and out.'], ['bolt', 'You do', '<b>cloudy bag = infection:</b> save it, call. See <a href="' + PERI + '">Peritonitis</a>. Breathless: sit up, ask to drain. Watch glucose: the fluid has sugar.', 'do']] }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Missed dialysis', plan: [TP.ckd, TP.emerg],
      q: 'A patient missed two dialysis sessions. K⁺ is 7.2 and the QRS is wide. All of these are ordered. Which one goes in FIRST?',
      options: ['Regular insulin with dextrose IV', 'Calcium gluconate IV', 'Albuterol by nebulizer', 'A potassium binder by mouth'], answer: 1,
      why: 'A wide QRS means the heart is in danger now. Calcium protects it within minutes. Insulin and albuterol then move K⁺ into cells, and dialysis removes it.' },
    { tag: 'Bleeding fistula', plan: [TP.ckd, TP.emerg],
      q: 'Two hours after dialysis, blood spurts from a fistula needle site. What should the nurse do FIRST?',
      options: ['Wrap the arm in a thick pressure dressing', 'Inflate a BP cuff above the fistula', 'Put a gloved finger firmly on the hole', 'Leave the room to page the surgeon'], answer: 2,
      why: 'Firm finger pressure on the exact point stops most of these bleeds. Call for help while you press. A thick dressing hides the bleeding.' },
    { tag: 'Pain drugs', plan: [TP.ckd],
      q: 'A patient on hemodialysis has strong pain after surgery. Which order should the nurse question?',
      options: ['Meperidine 50 mg IV every 4 hours', 'Low-dose hydromorphone IV as needed', 'Acetaminophen 650 mg every 6 hours', 'Low-dose fentanyl IV as needed'], answer: 0,
      why: 'Meperidine turns into a product that the kidneys must clear. It builds up and can cause seizures. The other drugs can be used with care and close watching.' },
    { tag: 'Heart sac', plan: [TP.ckd, TP.rrt, TP.emerg],
      q: 'A patient who missed a week of dialysis is on the machine. BP falls from 142/80 to 82/60. Neck veins are full and heart sounds are quiet. What is the MOST likely cause?',
      options: ['Too much fluid was removed', 'Sleep after a long session', 'A reaction to the filter', 'Fluid around the heart'], answer: 3,
      why: 'Low BP, full neck veins and quiet heart sounds point to tamponade from uremic pericarditis. With too much fluid removed, the neck veins would be flat. Have dialysis staff stop pulling fluid and stop the heparin. Call and get an echo now.' },
    { tag: 'After dialysis', plan: [TP.rrt, TP.emerg],
      q: 'After a first dialysis, BUN fell from 148 to 61. Now the patient has a headache, vomits and is confused. Glucose is 112, BP 138/78. What is the BEST action?',
      options: ['Give an antiemetic and let the patient sleep', 'Call now: possible brain swelling', 'Give a fast bolus of normal saline', 'Expect it: this is normal after dialysis'], answer: 1,
      why: 'A fast drop in urea can pull water into the brain (disequilibrium). It can lead to seizures or coma. Do neuro checks, keep the patient safe and call the dialysis and ICU teams.' }
  ];

  D.refs = {
    list: [
      'Kidney Disease: Improving Global Outcomes (KDIGO). 2024 clinical practice guideline for the evaluation and management of chronic kidney disease. Kidney Int. 2024;105(4S):S117-S314.',
      'National Kidney Foundation. How to classify CKD. kidney.org.',
      'Kidney Disease: Improving Global Outcomes (KDIGO). 2026 clinical practice guideline for anemia in chronic kidney disease. Kidney Int. 2026. doi:10.1016/j.kint.2025.06.006',
      'Lok CE, et al. KDOQI clinical practice guideline for vascular access: 2019 update. Am J Kidney Dis. 2020;75(4 suppl 2).',
      'Davenport MS, et al. Use of intravenous iodinated contrast media in patients with kidney disease: consensus statements from the American College of Radiology and the National Kidney Foundation. Radiology. 2020;294(3):660-668. doi:10.1148/radiol.2019192094',
      'Payne LE, et al. Cefepime-induced neurotoxicity: a systematic review. Crit Care. 2017;21:276. doi:10.1186/s13054-017-1856-1',
      'Hedges SJ, et al. Evidence-based treatment recommendations for uremic bleeding. Nat Clin Pract Nephrol. 2007. PMID 17322926.',
      'Badwan O, et al. When should pharmacologic therapies be used for uremic pericarditis? Cleve Clin J Med. 2023;90(9):549-554. doi:10.3949/ccjm.90a.23003',
      'Dialysis disequilibrium syndrome. StatPearls. NBK559018.',
      'US Food and Drug Administration. Drug safety communication: over-the-counter sodium phosphate products. 2014.',
      'Desmopressin acetate injection. US prescribing information. DailyMed.',
      'Lovenox (enoxaparin sodium) injection. US prescribing information. DailyMed.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: sources were read as abstracts, excerpts or search summaries, not in full text. The bars in the first picture are a teaching sketch, not measurements. Sources differ on tourniquets, holding BP pills, fentanyl on dialysis, how long to check glucose after insulin (3 to 6 hours) and the desmopressin dose (0.3 or 0.4 mcg/kg). Usual teaching without a source opened: the potassium list, laxative choices, clotted fistula advice, seizures from very low calcium, no fluid removal in tamponade and belly dialysis care. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders and your hospital’s protocols.'
  };

  window.SHOCK_DATA = D;
})();
