/*
 * Transfusion reactions — STANDARD-format lesson (Hematology and Immunology 2f). Page data for ShockUI + CardioUI (meds, spot) + LessonUI (points, redflags, case)
 * + CoagUI (pair) + TxrUI (rxclock, wetlung, hemo, txbag; formats at the top of assets/heme/txr.js).
 * Checking, starting and the first actions are taught in modules/skills/blood-transfusion.html. This page: tell the reactions apart and treat them.
 *
 * SOURCES. [F] = full text opened, relevant sections read (figures not viewed). [S] = abstract, guideline page or search summary ONLY.
 *  [F] Ackfeld 2022 (PMC9144124, review; quotes the CDC NHSN definitions): any new symptom within 24 h of blood = a reaction until proven otherwise. Acute hemolytic within 24 h; febrile within 4 h
 *      (38 C and a rise of 1 C, NHSN); allergic and anaphylaxis within 4 h; septic within 4 h; TRALI during or within 6 h of the END of the transfusion, new lung injury, low oxygen, both lungs white on X-ray, not
 *      explained by a high left atrial pressure; TACO within 12 h (was 6 h in 2016), 3 or more of: breathing trouble, high BNP, high CVP, left heart failure, positive balance, wet lungs on X-ray.
 *      New fever in one third of TACO. TACO risk: heart failure, kidney failure, over 70. TACO care = diuretic, oxygen, ventilation; slower rate and planned diuretic may prevent it. TRALI care = oxygen,
 *      lung-protective ventilation, ECMO for some; diuretics may harm by lowering BP; steroids: no clear benefit.
 *      Acute hemolysis: fever + kidney pain + red urine is the classic triad, often incomplete; urine goal 0.5-1 mL/kg/h; platelets 20,000 or more, fibrinogen 100 mg/dL or more; labs: haptoglobin and
 *      fibrinogen down, LDH and bilirubin up, hemoglobin in plasma and urine; repeat crossmatch, DAT. Worse with over 200 mL; deaths reported with 25 mL, especially in children.
 *      Febrile = what is left after hemolysis is ruled out; routine acetaminophen + antihistamine did not prevent it; meperidine 25 mg slow IV for hard shaking, may repeat once after 10-15 min.
 *      Platelets at room temperature carry most germs; culture patient AND bag; vancomycin + broad beta-lactam or aminoglycoside, by local resistance.
 *      Massive: ionized calcium and magnesium bound by citrate; K+ up with fast rates (over 100-150 mL/min), later sometimes down; cold, acid, diluted factors; K+ cardiac arrest described.
 *  [S] CDC NHSN protocol v3.0 (January 2026): exists; could not be opened. It now collects acute hemolytic, TACO, TRALI and "other". Its definitions are for counting, not for bedside care.
 *  [S] CDC form 57.318, Massachusetts health department TACO report, Wiersum-Osselton 2019 abstract: TACO = 2018 international definition, up to 12 h, at least one lung criterion + 3 or more in total; BNP after / before
 *      over 1.5; fluid overload includes getting better with a diuretic. One paper says 6 h; the CDC form and the 2022 review say 12 h, which the page uses.
 *  [S] Vlaar 2019: TRALI type I / II; "TRALI/TACO cannot distinguish" is an accepted category. Earlier NHSN text: PaO2/FiO2 300 or less.
 *  [S] TACO / TRALI tables: high BP, full neck veins, high BNP for TACO; low BP, fever, brief low white count for TRALI; BNP can be high in any very sick patient.
 *  [S] NHSN text via reviews: delayed hemolytic 24 h to 28 days; TA-GVHD 2 days to 6 weeks; post-transfusion purpura 5-12 days (other texts 5-10). Delayed: Hgb does not rise or falls, milder; a negative DAT
 *      does not rule hemolysis out. TA-GVHD: rash 80%, fever 68%, diarrhea 43% in a systematic review; over 90% die. PTP: mostly women with past pregnancies; IVIG first (1 g/kg, may repeat; others 2 g/kg over 2-5
 *      days); ordinary platelets often do not hold.
 *  [S] AABB Circular of Information: irradiated for risk of TA-GVHD (transplant, purine drugs such as fludarabine, blood from a relative); leukoreduced = fewer febrile reactions, less CMV, does NOT prevent TA-GVHD; washed for
 *      severe allergy not held by drugs; washed cells last 24 h refrigerated. Washed also for anti-IgA anaphylaxis or to lower potassium: Canadian Blood Services guide.
 *  [S] FDA fiscal 2021 via AABB News: TACO 36% and TRALI 16% of reported transfusion deaths.
 *  From live pages, same numbers: IM epinephrine 0.5 mg of 1 mg/mL (distributive-data.js); ionized Ca under 1.12 mmol/L (hypovolemic-data.js); 6 mL/kg and plateau 30 or less (ards-data.js).
 *  Teaching choices (no source): the needle weights in "TACO or TRALI" (txr.js, lean()), 1 L as the balance cut-off, systolic 100 as the line for the diuretic warning, order of first actions,
 *      past 6 h the lab says "outside the TRALI definition" for the same clues that lean to TRALI at 6 h or less; low BP with a full tank: pressor before fluid.
 * PATIENTS (fictional). MAP = (SBP + 2 x DBP) / 3.
 *   Bedside: Mrs. W, 80, she, TACO, 176/94 (MAP 121). Mr. G, 49, he, sedated, wrong unit, 84/46 (MAP 59), 80 kg, urine goal 40-80 mL/h. Ms. P, 44, she, day 8, delayed hemolysis, Hgb 9.0 -> 6.8, 108/62 (MAP 77).
 *   Mini case: Mr. D, 57, he, predicted weight 70 kg: start 124/72 (MAP 89), then 86/50 (MAP 62), BNP 90 -> 95 (x 1.1), 6 x 70 = 420 mL; after 104/62 (MAP 76).
 */
(function () {
  'use strict';
  var D = {}, SK = '../skills/blood-transfusion.html', COA = 'coagulopathies.html', HYP = '../shock/hypovolemic.html', ARDS = '../pulmonary/ards.html', ANA = '../shock/distributive.html#anaphylaxis';

  D.backnav = {
    back: { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '2f. Transfusion reactions' }],
    end: 'Done with transfusion reactions?',
    next: { pre: 'Next', label: 'Abdominal compartment syndrome', href: '../gastrointestinal/abdominal-compartment-syndrome.html' },
    endLinks: [
      { label: 'Skill: Blood transfusion', href: SK, icon: 'blood' },
      { label: 'Related: Coagulopathies', href: COA, icon: 'drop' },
      { label: 'Related: ARDS', href: ARDS, icon: 'lungs' }
    ]
  };

  D.page = {
    title: 'Transfusion Reactions: TRALI, TACO and More',
    lead: 'The blood is stopped. Now: which reaction is it, and what does it need?',
    eyebrow: 'CCRN test plan · Hematology and Immunology 2f',
    format: { type: 'standard', min: 20 },
    hero: ['#3b0a12', '#8f1d2c', '#e03131'],
    chips: ['TACO: BP ▲', 'TRALI: BP ▼', 'Red urine: wrong blood', 'New sign within 24 h? Think blood'],
    sections: [
      { id: 'clock', nav: 'The clock', title: 'The key picture: when did it start?', sub: 'Slide the time, then tap a row.', components: ['rxclock'] },
      { id: 'lungs', nav: 'TACO or TRALI', title: 'Wet lungs: TACO or TRALI?', sub: 'Move the clues. Watch the needle.', components: ['wetlung', 'pair'] },
      { id: 'game', nav: 'Which one?', title: 'Six patients: which one is it?', components: ['spot'] },
      { id: 'hemolysis', nav: 'Wrong blood', title: 'Wrong blood: the chain reaction', sub: 'Tap 1 to 5.', components: ['hemo'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Switch patients, then tap the numbered chips.', components: ['bedside'] },
      { id: 'massive', nav: 'Massive', title: 'Many units fast: four extra dangers', components: ['points'] },
      { id: 'prevent', nav: 'Prevent', title: 'Prevent it: the right bag', sub: 'Tap a bag.', components: ['txbag'] },
      { id: 'meds', nav: 'Meds', title: 'Medication cards', sub: 'Typical adult doses. Always per order and pharmacy.', components: ['meds'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: 40 minutes after plasma', sub: 'Five decisions. A wrong choice is not applied.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    txr: 'Transfusion reactions (e.g., TRALI, TACO)', coag: 'Coagulopathies (e.g., ITP, DIC, HIT)', ards: 'Acute respiratory distress syndrome (ARDS)',
    tx: 'transfusion of blood products, exchange transfusions, massive transfusions', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    lytes: 'Manage patient fluid and electrolyte balance'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Hematology and Immunology', icon: 'drop', items: ['f. ' + TP.txr, { text: 'c. ' + TP.coag, href: COA }] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.tx] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.rxclock = {
    ask: 'It started…', start: 2,
    stops: [{ h: 0, label: 'at the start', tick: '0' }, { h: 0.25, label: 'in the first 15 min' }, { h: 1, label: 'after 1 hour', tick: '1 h' }, { h: 4, label: 'after 4 hours' }, { h: 6, label: 'after 6 hours', tick: '6 h' }, { h: 12, label: 'after 12 hours' },
      { h: 24, label: 'after 1 day', tick: '1 day' }, { h: 72, label: 'on day 3' }, { h: 168, label: 'on day 7' }, { h: 336, label: 'on day 14', tick: '14 d' }],
    items: [
      { id: 'ahtr', icon: 'drop', sev: 'critical', label: 'Acute hemolytic', from: 0, to: 24, when: 'often first minutes, up to 24 h', clue: 'Fever, back or flank pain, BP falls, <b>red-brown urine</b>, oozing.', why: 'Wrong blood. The patient’s antibodies burst the donor cells.', do: 'Fluids for urine flow, watch K⁺ and clotting. Find the mix-up: <b>who has the other bag?</b>' },
      { id: 'ana', icon: 'airway', sev: 'critical', label: 'Anaphylaxis', from: 0, to: 4, when: 'often minutes, up to 4 h', clue: 'Tight throat, wheeze, swelling, low BP. <b>Usually no fever.</b>', why: 'Severe allergy to something in the plasma.', do: '<b>IM epinephrine now</b>, per protocol. Airway, fluids. Next time: ask about washed cells.' },
      { id: 'all', icon: 'hives', sev: 'mild', label: 'Allergic: hives', from: 0, to: 4, when: 'up to 4 h', clue: 'Itch and hives. Breathing and BP are fine.', why: 'Mild allergy to plasma proteins.', do: 'Antihistamine per order. The only one where the bag <b>may</b> restart, if ordered.' },
      { id: 'sep', icon: 'virus', sev: 'critical', label: 'Septic: germs in bag', from: 0, to: 4, when: 'up to 4 h', clue: 'High fever, hard shaking, BP falls. <b>Mostly platelets.</b>', why: 'Platelets are kept at room temperature, so germs can grow.', do: 'Culture the patient <b>and</b> the bag. Broad antibiotics fast, sepsis care.' },
      { id: 'feb', icon: 'thermo', sev: 'moderate', label: 'Febrile', from: 0, to: 4, when: 'up to 4 h', clue: 'Fever, chills. BP steady, urine clear, lungs clear.', why: 'White cells, or what they leave in the bag.', do: 'Say “febrile” only <b>after</b> the lab rules out hemolysis and germs. Then acetaminophen.' },
      { id: 'trali', icon: 'lungs', sev: 'critical', label: 'TRALI', from: 0, to: 6, when: 'during or within 6 h', clue: 'Sudden low oxygen, both lungs wet, often fever and <b>low BP</b>.', why: 'White cells attack the lung vessels. The vessels leak.', do: 'Oxygen or ventilator, support BP. <b>No routine diuretic.</b>' },
      { id: 'taco', icon: 'waves', sev: 'severe', label: 'TACO', from: 0, to: 12, when: 'during or within 12 h', clue: 'Breathless, <b>high BP</b>, full neck veins, crackles.', why: 'Too much volume for the heart or kidneys.', do: 'Sit up, oxygen, BiPAP if needed, <b>diuretic</b> per order.' },
      { id: 'dhtr', icon: 'clock', sev: 'moderate', label: 'Delayed hemolytic', from: 24, to: 672, when: '1 to 28 days', clue: 'Hgb falls again without bleeding. Yellow eyes, maybe fever.', why: 'An old antibody wakes up and removes the new cells.', do: 'Tell the team: new type and screen, DAT. Usually milder. Watch urine.' },
      { id: 'gvh', icon: 'flame', sev: 'critical', label: 'TA-GVHD', from: 48, to: 1008, when: '2 days to 6 weeks', clue: 'Fever, <b>rash</b>, diarrhea, then all blood counts crash.', why: 'Donor white cells settle in and attack the patient (graft-versus-host).', do: 'Rare, over 90% die. The answer is prevention: <b>irradiated</b> blood.' },
      { id: 'ptp', icon: 'spots', sev: 'severe', label: 'Purpura (PTP)', from: 120, to: 288, when: 'about 5 to 12 days', clue: '<b>Platelets crash</b>, purple spots, bleeding.', why: 'An antibody destroys platelets. Mostly women who were pregnant before.', do: '<b>IVIG</b> per order. Ordinary platelets often don’t last.' }
    ],
    note: 'Usual windows; reactions can break the rules. Count the hours <b>from the end of the blood</b>; most early ones can also start while it runs. <b>First actions</b> (stop, saline in new tubing, recheck, call) are in the <a href="' + SK + '#first">Blood transfusion skill</a>.'
  };

  /* ---------- 2) TACO or TRALI ---------- */
  D.wetlung = {
    presets: [
      { label: 'Mrs. W', v: { sbp: 176, bnp: 2.6, temp: 0.2, bal: 1.8, hrs: 1, neck: 2, diu: 0 } },
      { label: 'Mr. D', v: { sbp: 86, bnp: 1.1, temp: 2.7, bal: 0, hrs: 1, neck: 0, diu: 0 } },
      { label: 'Not clear', v: { sbp: 128, bnp: 1.8, temp: 2, bal: 0.6, hrs: 3, neck: 1, diu: 0 } }
    ],
    text: {
      taco: '<b>Leans to TACO.</b> Sit up, oxygen, BiPAP if needed. <b>Diuretic</b> per order if BP allows. Better after it? That fits too.',
      trali: '<b>Leans to TRALI.</b> Oxygen, often a ventilator with small breaths. Support the BP. <b>A diuretic can drop it further.</b>',
      mixed: '<b>Not clear, or both at once.</b> That happens. Oxygen first. Ask for a heart echo, BNP and X-ray before a big fluid or diuretic dose.',
      after6: '<b>Looks like a leak, but it is past 6 hours: outside the TRALI definition.</b> Think sepsis, pneumonia, ARDS. Oxygen, support the BP, no routine diuretic. Still tell the blood bank.',
      late: '<b>More than 12 hours: outside both definitions.</b> Look for pneumonia, sepsis, a clot. Still tell the blood bank.'
    },
    low: 'BP is too low for a diuretic. Call now: a pressor per order. Fluid only if the tank is not full.',
    note: 'A teaching needle, not a score. Fever does not rule out TACO: about 1 in 3 have it. BNP can be high in any very sick patient. Time limits: CDC definitions (made for counting cases, not for bedside decisions).'
  };
  D.pair = {
    cols: [{ label: 'TACO', sub: 'overload', color: '#1864ab' }, { label: 'TRALI', sub: 'leak', color: '#c2410c' }],
    rows: [
      { label: 'Diuretic', icon: 'droplets', cells: ['<b>Yes</b>, per order', '<b>No</b>, not routine'], why: 'TACO has too much volume. In TRALI the vessels leak but are not overfull: a diuretic can cause low BP.' },
      { label: 'BP', icon: 'gauge', cells: ['High: sit up, legs down', 'Low: careful fluid or pressor'], why: 'An overfull tank pushes BP up. A leak plus inflammation pulls it down.' },
      { label: 'Breathing', icon: 'lungs', cells: ['Oxygen, BiPAP often helps', 'Oxygen, often a ventilator: 6 mL/kg, plateau 30 or less'], why: 'TRALI lungs are ARDS lungs. Big breaths hurt them more. See the <a href="' + ARDS + '">ARDS lesson</a>. Steroids: no clear benefit.' },
      { label: 'Next time', icon: 'refresh', cells: ['Slower, one unit, diuretic plan', '<b>Report</b>: the donor may be the cause'], why: 'The blood bank can hold other products from the same TRALI donor. That protects the next patient.' }
    ]
  };

  /* ---------- 3) game ---------- */
  D.spot = {
    title: 'Which one is it?', cols: 2,
    options: [
      { id: 'taco', label: 'TACO', icon: 'waves', sev: 'severe' }, { id: 'trali', label: 'TRALI', icon: 'lungs', sev: 'critical' }, { id: 'ana', label: 'Anaphylaxis', icon: 'airway', sev: 'critical' },
      { id: 'sep', label: 'Septic', icon: 'virus', sev: 'critical' }, { id: 'feb', label: 'Febrile', icon: 'thermo', sev: 'moderate' }, { id: 'del', label: 'Delayed hemolytic', icon: 'clock', sev: 'moderate' }
    ],
    cases: [
      { answer: 'taco', clues: ['Mr. Y, 77, on dialysis', '9 h after two red cell units', 'BP 184/96, was 142/78', 'Crackles, sleeps sitting up', 'Temp unchanged'], why: 'High BP, wet lungs, kidneys that can’t get rid of volume. <b>9 hours still counts</b>: TACO goes up to 12.' },
      { answer: 'trali', clues: ['Ms. J, 39, plasma before surgery', '2 h after the last unit', 'BP 84/50, was 122/74', 'SpO₂ 79%, both lungs white', 'Temp up 2.4 °F, BNP normal'], why: 'Sudden wet lungs with <b>low BP, fever and a normal BNP</b>, inside 6 hours.' },
      { answer: 'ana', clues: ['Mr. O, 30, first unit of plasma', '4 min after the start', 'Hoarse, wheeze, swollen lips', 'BP 74/40', 'Temp unchanged'], why: 'Minutes, throat and wheeze, <b>no fever</b>. IM epinephrine first. More in <a href="' + ANA + '">Anaphylaxis</a>.' },
      { answer: 'sep', clues: ['Mrs. L, 62, low platelets after chemo', '30 min into platelets', 'Temp 98.4 → 103.6 °F, hard shaking', 'BP 80/42', 'Lungs and urine clear'], why: 'Platelets + high fever + falling BP: <b>germs in the bag</b>. Cultures and antibiotics now.' },
      { answer: 'feb', clues: ['Ms. R, 51, red cells', '2 h after the start', 'Temp 98.6 → 101.1 °F, chills', 'BP 126/74, SpO₂ 97%, yellow urine', 'Lab: no hemolysis, cultures negative'], why: 'Only fever and chills, <b>and the lab has ruled out the rest</b>. Without those results you could not say this.' },
      { answer: 'del', clues: ['Mr. B, 58, two units 9 days ago', 'Hgb 9.2 → 7.1, no bleeding', 'Eyes look yellow, dark urine', 'Temp 100.6 °F, BP 124/70', 'DAT now positive'], why: 'Day 9, falling Hgb, yellow eyes, new antibody. <b>Think back: “Any blood in the last month?”</b>' }
    ],
    labels: { perfect: 'perfect: you can tell them apart.', retry: 'right. Play again to lock it in.' }
  };

  /* ---------- 4) acute hemolysis ---------- */
  D.hemo = {
    pins: [
      { label: 'Attack', icon: 'warn', sev: 'critical', text: '<b>Antibodies grab the donor cells.</b> Most often A, B or O given to the wrong person.', see: 'Fever or chills can be the only early sign. A little blood is enough: deaths are reported after 25 mL, mostly in children.' },
      { label: 'Burst', icon: 'cell', sev: 'critical', text: '<b>Red cells pop inside the vessels.</b> Free hemoglobin spills out.', see: 'Pink plasma in the tube, <b>red-brown urine</b>, back or flank pain.' },
      { label: 'Kidney', icon: 'kidney', sev: 'severe', text: '<b>Free hemoglobin and low BP injure the kidney.</b> Keep it flushed.', see: 'Urine every hour. Falling? Call early.' },
      { label: 'DIC', icon: 'clot', sev: 'critical', text: '<b>Clotting switches on everywhere</b>, then factors and platelets run out.', see: 'Oozing from IV sites, gums, wounds. Low fibrinogen. More in <a href="' + COA + '">Coagulopathies</a>.' },
      { label: 'Potassium', icon: 'pulse', sev: 'critical', text: '<b>Broken cells pour out K⁺.</b> A failing kidney can’t clear it.', see: 'Monitor on. Tall T waves or wide QRS: 12-lead and call.' }
    ],
    labs: [{ label: 'DAT (Coombs)', dir: 'pos', word: 'positive' }, { label: 'Haptoglobin', dir: 'dn', word: 'used up' }, { label: 'LDH', dir: 'up', word: 'from cells' }, { label: 'Bilirubin', dir: 'up', word: 'later' }, { label: 'Fibrinogen', dir: 'dn', word: 'if DIC' }, { label: 'K⁺', dir: 'up', word: 'watch EKG' }],
    urine: { lo: 0.5, hi: 1, start: 80, text: '(0.5–1 mL/kg/h). Fluids per order; some protocols aim higher.' },
    note: 'A negative DAT does not rule it out: the marked cells may already be gone.'
  };

  /* ---------- 5) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'NS', mapTarget: 65,
    teaching: 'Three reactions, three speeds. Two of these patients <b>can’t tell you</b> what is wrong: look at the urine, the skin and the dates.',
    extras: [{ key: 'temp', label: 'Temp', unit: '°F', dec: 1 }, { key: 'hgb', label: 'Hgb', unit: 'g/dL', dec: 1 }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 125 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 120 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 20, critHi: 30 }, temp: { lo: 97, hi: 100.3, critHi: 103 }, hgb: { lo: 8, hi: 17, critLo: 7 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients.',
    stages: [
      { id: 'w', label: 'Mrs. W: can’t lie down', short: 'Mrs. W', sub: 'TACO', sev: 'severe', tag: 'TACO',
        vitals: { hr: 112, sbp: 176, dbp: 94, spo2: 86, rr: 32, pleth: 0.9, rhythm: 'sinus', temp: 98.4, hgb: 8.1 },
        patient: { pallor: 0.2, mental: 1, rr: 32, neck: 1, urine: 0.2, cyan: 0.45, sweat: 0.5, crackles: 1, edema: 0.5, airway: 'nrb' },
        info: { story: '80, heart failure. Second unit ended 1 hour ago. Balance today +1.8 L. Dementia: she only pulls at the mask.', plan: 'Bolt upright, oxygen, BiPAP, diuretic per order, urine hourly' } },
      { id: 'g', label: 'Mr. G: sedated, red urine', short: 'Mr. G', sub: 'Wrong unit', sev: 'critical', tag: 'Acute hemolytic',
        vitals: { hr: 128, sbp: 84, dbp: 46, spo2: 94, rr: 18, pleth: 0.45, rhythm: 'sinus', temp: 101.8, hgb: 7.4 },
        patient: { pallor: 0.6, mental: 4, rr: 18, neck: -0.6, urine: 0.2, conc: 1, sweat: 0.5, airway: 'ett' },
        info: { story: '49, 80 kg, on a ventilator after surgery. 60 mL of red cells in. The band and the tag don’t match.', plan: 'Saline per order, urine 40–80 mL/h, pressor if needed, K⁺, clotting labs, blood bank' } },
      { id: 'p', label: 'Ms. P: day 8, yellow', short: 'Ms. P', sub: 'Delayed', sev: 'moderate', tag: 'Delayed hemolytic',
        vitals: { hr: 104, sbp: 108, dbp: 62, spo2: 97, rr: 20, pleth: 0.7, rhythm: 'sinus', temp: 100.6, hgb: 6.8 },
        patient: { pallor: 0.8, mental: 0, rr: 20, neck: 0, urine: 0.6, conc: 0.7 },
        info: { story: '44, three units 8 days ago. Hgb 9.0 → 6.8, no bleeding found. Three past pregnancies.', plan: 'New type and screen, DAT, LDH. Next unit must match the new antibody' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'face', title: 'Face and mind', short: 'Face', look: ['Lips: blue? swollen?', 'Eyes: yellow? Lift the lid'], now: ['Scared, sweaty, blue lips', 'Sedated: no “my back hurts”', 'Awake, tired. Whites of the eyes are yellow'] },
      { id: 'air', x: 330, y: 60, ax: 226, ay: 140, icon: 'lungs', title: 'Breathing', short: 'Lungs', look: ['Crackles = water. Wheeze = allergy, or water too'], now: ['Crackles to the top', 'Clear', 'Clear, a bit fast'] },
      { id: 'neck', x: 470, y: 110, ax: 232, ay: 158, icon: 'neck', title: 'Neck veins', short: 'Neck', look: ['Full + high BP: overload', 'Flat + low BP: leak, allergy, sepsis, hemolysis'], now: ['Full up to the jaw', 'Flat', 'Normal'] },
      { id: 'iv', x: 500, y: 200, ax: 330, ay: 232, icon: 'syringe', title: 'IV sites and skin', short: 'IV sites', look: ['Oozing? Spots? Hives? Rash?'], now: ['Dry. No rash', 'Oozing around both IVs: send clotting labs', 'Old bruises only'] },
      { id: 'urine', x: 470, y: 300, ax: 380, ay: 262, icon: 'droplets', title: 'Urine', short: 'Urine', look: ['Color first, then mL per hour'], now: ['Pale, little. Expect more after the diuretic', 'Red-brown, 15 mL last hour. Save a sample', 'Dark tea color'] }
    ]
  };

  /* ---------- 6) massive transfusion ---------- */
  D.points = { items: [
    { icon: 'bolt', label: 'Calcium low', sev: 'critical', text: 'Citrate in every bag grabs calcium. Tingling, twitching, long QT, low BP. Follow <b>ionized</b> Ca²⁺: replace per protocol under <b>1.12 mmol/L</b>.' },
    { icon: 'pulse', label: 'Potassium high', sev: 'critical', text: 'Old cells leak K⁺, and speed makes it worse. Tall T waves or wide QRS: call. Later K⁺ can fall too, so keep checking.' },
    { icon: 'snow', label: 'Cold', sev: 'severe', text: 'Blood comes from the refrigerator. A cold body does not clot. Use a <b>blood warmer</b>, warm air, a warm room.' },
    { icon: 'glass', label: 'Diluted', sev: 'moderate', text: 'Red cells alone have no platelets and almost no factors. Balanced products per protocol, check fibrinogen.<span class="txl"><a class="btn btn-ghost" href="' + HYP + '">Hypovolemic shock</a><a class="btn btn-ghost" href="' + COA + '">Coagulopathies</a></span>' }
  ] };

  /* ---------- 7) prevention ---------- */
  D.txbag = { items: [
    { id: 'irr', label: 'Irradiated', sev: 'moderate', title: 'Irradiated: donor white cells can’t multiply', who: ['Stem cell transplant', 'Drugs like fludarabine, some immune defects', 'Blood from a relative'], why: 'Prevents <b>TA-GVHD</b>. Red cells and platelets need it.', not: 'It lets more K⁺ leak out during storage. It does not stop TRALI, TACO or hives.' },
    { id: 'leu', label: 'White cells out', sev: 'info', title: 'Leukoreduced: white cells filtered out', who: ['Fever with earlier units', 'Patients who must avoid CMV', 'In many hospitals: every unit'], why: 'Fewer febrile reactions, less CMV.', not: '<b>It does not prevent TA-GVHD.</b> For that the bag must be irradiated.' },
    { id: 'was', label: 'Washed', sev: 'normal', title: 'Washed: plasma rinsed away', who: ['Anaphylaxis or severe allergy to blood before', 'IgA deficiency with anti-IgA antibodies', 'Sometimes to lower K⁺'], why: 'Little plasma left, so little to be allergic to.', not: 'It takes time and lasts only 24 hours refrigerated: order early.' },
    { id: 'slo', label: 'Slow', sev: 'critical', title: 'Slow and small: for weak hearts and kidneys', who: ['Heart failure', 'Kidney failure', 'Over 70, or already in positive balance'], why: 'Prevents <b>TACO</b>, the number one cause of reported transfusion deaths. One unit, then look again. Ask about a diuretic.', not: 'Still done within 4 hours. Need slower? The blood bank can split the unit.' }
  ], note: 'Special blood needs an order <b>and</b> a flag in the blood bank. Routine acetaminophen or antihistamine before every unit has not been shown to prevent reactions.' };

  /* ---------- 8) meds ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'a',
    groups: [{ id: 'a', label: 'Lungs, allergy' }, { id: 'b', label: 'Fever, platelets' }],
    items: [
      { id: 'fur', group: 'a', name: 'Furosemide', icon: 'droplets', tag: 'TACO', dose: 'IV push slowly. Dose per order: home dose and kidneys matter',
        give: ['BP is fine or high, neck veins full', 'Not through the blood line'], hold: ['<b>Low BP or TRALI: hold and call</b>', 'K⁺ and urine after the dose'] },
      { id: 'epi', group: 'a', name: 'Epinephrine', icon: 'syringe', tag: 'anaphylaxis', dose: '0.5 mg <b>IM</b>, outer thigh (1 mg/mL). Repeat per protocol',
        give: ['First drug, before antihistamine or steroid', 'Throat, wheeze or low BP'], hold: ['Fast heart, tremor: expected', '<b>IM and IV doses are not the same.</b> Read the order aloud'] },
      { id: 'dip', group: 'a', name: 'Diphenhydramine', icon: 'pill', tag: 'hives', dose: 'IV or by mouth, dose per order',
        give: ['Itch and hives only'], hold: ['Sleepy, confused: care in older patients', '<b>It does not open a swollen throat</b>'] },
      { id: 'mep', group: 'b', name: 'Meperidine', icon: 'syringe', tag: 'hard shaking', dose: '25 mg slow IV; may repeat once after 10–15 min',
        give: ['Severe shaking chills, when ordered'], hold: ['Kidney failure or an MAO inhibitor: call first', 'Breathing and sedation'] },
      { id: 'abx', group: 'b', name: 'Broad antibiotics', icon: 'flask', tag: 'septic', dose: 'Often vancomycin + a broad beta-lactam, per order',
        give: ['Cultures first, but don’t wait for them'], hold: ['Allergies', 'Tell the lab: “transfusion reaction”'] },
      { id: 'ivg', group: 'b', name: 'IVIG', icon: 'drop', tag: 'PTP', dose: '1 g/kg, may repeat (some use 2 g/kg over 2–5 days)',
        give: ['Platelets crash 5–12 days after blood', 'Start slowly'], hold: ['Headache, chills, clots, kidney injury', 'It is volume: weak heart?'] }
    ]
  };

  /* ---------- 9) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'lungs', label: 'Order: diuretic. BP: 84/50', when: 'wet lungs, low BP', sev: 'critical', signs: ['Flat neck veins, fever, BNP not up'], do: ['Hold it, call: “This may be TRALI”', 'Oxygen, get ready for a ventilator'] },
      { icon: 'drop', label: 'Red urine + oozing', when: 'any time in 24 h', sev: 'critical', signs: ['BP down, back pain, or nothing said if sedated'], do: ['Check band, tag and bag', 'Hemolysis and clotting labs, K⁺, EKG'] },
      { icon: 'virus', label: 'Platelets, then rigors', when: 'up to 4 h', sev: 'critical', signs: ['Temp jumps, BP falls'], do: ['Cultures from patient and bag', 'Antibiotics fast. Don’t call it “just febrile”'] },
      { icon: 'clock', label: 'Hgb falls a week later', when: 'day 1 to 28', sev: 'moderate', signs: ['Yellow eyes, dark urine, no bleeding'], do: ['Say: “She had blood 8 days ago”', 'Type and screen, DAT before the next unit'] }
    ]
  };

  /* ---------- 10) mini case ---------- */
  D.case = {
    title: 'Mr. D, 57',
    intro: 'INR 2.9 before a procedure. No heart disease. Two units of plasma, all calm. The second one ended 40 minutes ago.',
    tiles: [{ key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'hr', label: 'HR', unit: '/min' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'temp', label: 'Temp', unit: '°F' }],
    ranges: { temp: { lo: 97, hi: 100.3, critHi: 103 } },
    start: { hr: 84, sbp: 124, dbp: 72, temp: 98.4, spo2: 97 },
    steps: [
      { label: 'Gasping', cue: 'He is gasping. Crackles on both sides. The plasma bag is already in the trash. What do you think?', vitals: { hr: 126, sbp: 86, dbp: 50, temp: 101.1, spo2: 82 }, options: [
        { text: 'The unit is finished, so it can’t be the blood', why: 'Lung reactions can start hours after the last drop.' },
        { text: 'It may be the plasma: oxygen, call, save the bag', ok: true, why: 'Within 6 hours of blood, a lung reaction is on the list. Take the bag out of the trash.' },
        { text: 'A panic attack: calm him and check again soon', why: 'SpO₂ 82% and BP 86/50 are not panic.' },
        { text: 'Late allergy: give an antihistamine and wait', why: 'No hives, no wheeze, no swelling. And he can’t wait.' }] },
      { label: 'Wet lungs', cue: 'X-ray: both lungs white. Neck veins flat. BNP 90 before, 95 now. A new order pops up: furosemide 40 mg IV. What do you do?', options: [
        { text: 'Give it: wet lungs need a diuretic every time', why: 'Only when the tank is too full. His is not.' },
        { text: 'Give half the dose and watch the BP closely', why: 'MAP is 62. Half a dose can still drop it.' },
        { text: 'Hold it, call: BP 86/50, flat veins, BNP flat', ok: true, why: 'BNP is only 1.1 times the first one. This leans to <b>TRALI</b>. The order is cancelled.' },
        { text: 'Hold it and tell the team at morning rounds', why: 'He needs a plan now, not in the morning.' }] },
      { label: 'BP', cue: 'MAP is still 62. What do you expect for his BP?', options: [
        { text: 'Two liters of saline as fast as it will go', why: 'His lung vessels leak. Much of it would end in his lungs.' },
        { text: 'A small bolus, then norepinephrine, as ordered', ok: true, why: 'Enough to feed the organs, not more. Look at him after every step.' },
        { text: 'Nothing: BP comes back once oxygen is better', why: 'MAP under 65 is hurting organs now.' },
        { text: 'Two more units of plasma, to fill the vessels', why: 'Plasma is the likely cause.' }] },
      { label: 'Ventilator', cue: 'He is intubated. His predicted body weight is 70 kg. Which setting fits TRALI?', options: [
        { text: '420 mL breaths, plateau 30 or less', ok: true, why: '6 mL × 70 kg = 420 mL. Same protection as in ARDS.' },
        { text: '700 mL breaths, to open up both lungs', why: '10 mL/kg stretches injured lungs.' },
        { text: '420 mL breaths, with no PEEP at all', why: 'Wet lungs collapse without PEEP.' },
        { text: '560 mL breaths, based on his real weight', why: 'Lungs match height, not body weight.' }], after: { hr: 98, sbp: 104, dbp: 62, temp: 100.2, spo2: 94 } },
      { label: 'Report', cue: 'He is steadier. Why call the blood bank again, now that he is treated?', options: [
        { text: 'To get the rest of his plasma order sent up', why: 'Not before the team has a new plan.' },
        { text: 'It is only needed if a patient has died', why: 'Every reaction is reported.' },
        { text: 'To ask them to pick a steroid dose for him', why: 'Steroids have no clear benefit in TRALI, and dosing is for his team.' },
        { text: 'So other products from this donor are held', ok: true, why: 'Antibodies in the donor’s plasma are a common cause. Your call can protect the next patient.' }] }
    ],
    summary: '<b>Take-home:</b> wet lungs after blood? Look at <b>BP, neck veins and BNP</b> before any diuretic. TACO: take volume off. TRALI: protect the lungs, support the BP, report the donor.'
  };

  /* ---------- 11) quiz ---------- */
  D.quiz = [
    { tag: 'Two wet lungs', plan: [TP.txr],
      q: 'Three hours after two units of red cells, a patient is breathless with crackles. Which finding points MOST to TACO rather than TRALI?',
      options: ['A temperature that rose by 2 °F', 'BP 178/98 with full neck veins', 'White patches in both lungs', 'SpO₂ of 84% on room air'], answer: 1,
      why: 'Low oxygen and white lungs are seen in both. Fever is more typical for TRALI but occurs in TACO too. High BP and full veins mean too much volume.' },
    { tag: 'Diuretic order', plan: [TP.txr, TP.emerg],
      q: 'One hour after plasma: SpO₂ 80%, BP 82/46, temperature 101.4 °F, flat neck veins, both lungs wet. Furosemide 40 mg IV is ordered. What should the nurse do?',
      options: ['Give it slowly over 10 minutes', 'Give it after a 1-liter fluid bolus', 'Give it once the BNP is back', 'Hold it and call the provider now'], answer: 3,
      why: 'This fits TRALI: the vessels leak, they are not overfull. A diuretic at BP 82/46 can cause collapse. Speak up at once, with the numbers.' },
    { tag: 'Red urine', plan: [TP.txr, TP.coag],
      q: 'A wrong unit was started and stopped. Which set of labs fits acute hemolysis?',
      options: ['Haptoglobin low, LDH high, DAT positive', 'Haptoglobin high, LDH low, DAT positive', 'Haptoglobin low, LDH low, DAT negative', 'Haptoglobin high, LDH high, DAT negative'], answer: 0,
      why: 'Free hemoglobin uses up haptoglobin. Broken cells release LDH. The DAT finds antibody on the red cells.' },
    { tag: 'Urine goal', plan: [TP.lytes, TP.txr],
      q: 'A 90-kg patient has an acute hemolytic reaction. The order: keep urine at 0.5 to 1 mL/kg/h. Which hourly amount meets the goal?',
      options: ['20 mL', '35 mL', '60 mL', '120 mL'], answer: 2,
      why: '0.5 × 90 = 45 and 1 × 90 = 90, so 45 to 90 mL/h. Good flow helps to wash free hemoglobin out of the kidney.' },
    { tag: 'One week later', plan: [TP.txr],
      q: 'Seven days after three units, Hgb falls from 9.4 to 7.0. No bleeding is found. The eyes are yellow, temperature 100.6 °F. What should the nurse suggest?',
      options: ['A type and screen with a DAT', 'A second unit from the same donor', 'A stool test, then recheck in a week', 'An iron level and iron tablets'], answer: 0,
      why: 'Falling Hgb plus jaundice 1 to 28 days after blood: delayed hemolytic reaction. The next unit must lack the antigen the patient now attacks.' },
    { tag: 'Right bag', plan: [TP.tx],
      q: 'A patient had a stem cell transplant 2 months ago. The red cells on the counter are labeled “leukoreduced” only. The order says irradiated. What is the BEST action?',
      options: ['Give it: the white cells are already removed', 'Give it slowly, with an antihistamine first', 'Return it and ask for an irradiated unit', 'Give it through a second white cell filter'], answer: 2,
      why: 'A filter leaves a few living white cells. In this patient they can cause deadly graft-versus-host disease. Only irradiation (or a similar treatment) stops them from multiplying.' },
    { tag: 'Unit number 9', plan: [TP.tx, TP.lytes],
      q: 'During a massive transfusion the patient’s lips tingle, the hands twitch and the QT is long. BP is falling although bleeding is controlled. Which lab matters MOST right now?',
      options: ['Hemoglobin', 'Ionized calcium', 'White cell count', 'Haptoglobin'], answer: 1,
      why: 'Citrate from the bags binds calcium. Low ionized calcium weakens the heart and clotting. Replace per protocol.' },
    { tag: 'Platelets', plan: [TP.txr, TP.emerg],
      q: 'Twenty minutes into platelets: 98.2 to 102.9 °F, violent shaking, BP 126/72 to 86/48. The platelets are stopped. What comes next?',
      options: ['Acetaminophen, then restart at half the speed', 'IV furosemide and an upright position', 'A warm blanket and vital signs in 1 hour', 'Cultures of patient and bag, then antibiotics'], answer: 3,
      why: 'Platelets are stored at room temperature. High fever with a falling BP is a septic reaction until proven otherwise. Treat it like sepsis.' }
  ];

  D.refs = {
    list: [
      'Ackfeld T, Schmutz T, Guechi Y, Le Terrier C. Blood transfusion reactions: a comprehensive review of the literature including a Swiss perspective. J Clin Med. 2022;11(10):2859. doi:10.3390/jcm11102859',
      'National Healthcare Safety Network. Biovigilance Component Hemovigilance Module Surveillance Protocol. Centers for Disease Control and Prevention; version 3.0, January 2026.',
      'Vlaar APJ, Toy P, Fung M, et al. A consensus redefinition of transfusion-related acute lung injury. Transfusion. 2019;59(7):2465-2476. doi:10.1111/trf.15311',
      'Wiersum-Osselton JC, et al. Revised international surveillance case definition of transfusion-associated circulatory overload: a classification agreement validation study. Lancet Haematol. 2019. doi:10.1016/S2352-3026(19)30080-8',
      'AABB. Circular of Information for the Use of Human Blood and Blood Components.',
      'Kopolovic I, et al. A systematic review of transfusion-associated graft-versus-host disease. Blood. 2015;126(3):406-414.',
      'AABB News. FDA releases 2021 report on fatalities following blood collection and transfusion. September 29, 2023.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2022 review (Ackfeld) was read in full text, including the CDC time limits it quotes (TRALI 6 hours, TACO 12 hours). The CDC protocol itself (version 3.0, 2026) could not be opened. It and the other sources were checked in abstracts and summaries only. Time windows for late reactions differ a little between sources. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, pharmacy, your blood bank and your institution\'s protocols.'
  };

  window.SHOCK_DATA = D;
})();
