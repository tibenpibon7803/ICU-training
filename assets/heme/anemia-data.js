/*
 * Anemia — QUICK-format lesson (Hematology and Immunology 2a). Page data for ShockUI + LessonUI + HemeUI
 * (component formats: notes at the top of shock.js, lesson.js and assets/heme/heme.js: o2run, hbcause, hbgoal).
 *
 * SOURCES. [F] = full text opened, relevant sections read. [S] = abstract, news page or search summary ONLY.
 *  [S] Carson 2023 (AABB international guideline): stable hospitalized adults, transfuse under 7; may choose 7.5 (cardiac surgery), 8
 *      (orthopedic surgery, existing cardiovascular disease); 45 trials, 20,599 adults.
 *      Scope: stable, not bleeding. So the Hgb-under-7 line on the delivery picture is "usual, call", and the bleeding patient gets no 1-unit-then-recheck.
 *  [S] Pagano 2025 (AABB, acute MI): conditional, low certainty: under 10 suggested; 7-8 may raise mortality.
 *  [S] MINT (Carson 2023, NEJM): death or MI at 30 days 14.5% (transfuse under 10) vs 16.9% (under 7 or 8), p = 0.07 (not significant). Group order rechecked (ACC trial page).
 *  [S] HEMOTION (Turgeon 2024): brain trauma, under 10 vs under 7, unfavorable 68.4% vs 73.5%, not significant.
 *  [S] SAHaRA (English 2025): subarachnoid bleed, 10 vs 8, 33.5% vs 37.7%, not significant.
 *  [S] TRAIN (Taccone 2024): 850 patients, under 9 vs under 7, fewer unfavorable outcomes with 9.
 *  [F] TRAIN hemorrhage subgroup (PMC12372721): thresholds 7 vs 9; non-significant for outcome; confirms what HEMOTION and SAHaRA found and that
 *      the stroke (ICH) guideline gives no Hgb threshold. No society guideline for acute brain injury was found in searches (Dec 2026).
 *  [S] 1 unit = about 1 g/dL in an adult who is not bleeding; one unit, then clinical review + Hgb (NICE NG24, Australian PBM).
 *  [S] Weiskopf 1998: healthy resting adults, acute drop to 5 g/dL with volume kept: HR, stroke volume, cardiac index up, no lactate rise.
 *  [S] Normal extraction about 25%, SvO2 about 70%, DO2 about 1,000 mL/min, critical extraction near 60-70% (LITFL + reviews).
 *  [S] STRATUS (Siegal 2023): small tubes, primary analysis NOT significant (RR 0.91, 0.79-1.05); prespecified secondary analysis RR 0.88,
 *      9.84 fewer units per 100 patients; pilot: 6 vs 11 mL a day.
 *  [S] Shander 2014 (patients who could not be transfused after surgery): adjusted odds of death 1.82 per 1 g/dL lower nadir.
 *  [S] Phillips 2018 (AAFP, hemolysis): retic up, LDH up, indirect bilirubin up, haptoglobin down; DAT separates immune causes; haptoglobin
 *      also low in liver disease, high in inflammation. MCV cutoffs 80 / 100 fL (StatPearls).
 *  Formula: DO2 = CO x Hgb x 1.34 x SaO2 x 10 (same constant as assets/shock/overview-data.js). Dissolved oxygen (0.003 x PaO2) left out.
 *  Teaching assumptions (no source): the model of cardiac output, HR and demand (HemeUI o2State); retic rise "after a few days"; lowering
 *      demand and high oxygen in patients who decline blood; the 2 g/dL drop in the red flags (textbook knowledge).
 *  Arithmetic: Hgb 14: 5.0 x 14 x 1.34 x 0.98 x 10 = 919; Hgb 7 (healthy, CO 7.4): 680; quiz 2 CaO2: 7 x 1.34 x 0.92 = 8.63.
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Hematology', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '2a. Anemia' }],
    end: 'Done with anemia?',
    next: { pre: 'Next', label: 'Autoimmune disorders', href: 'autoimmune-disorders.html' },
    endLinks: [
      { label: 'Related: Hypovolemic shock (active bleeding)', href: '../shock/hypovolemic.html', icon: 'drop' },
      { label: 'Related: Acute coronary syndrome', href: '../cardiovascular/acs.html', icon: 'heart' }
    ]
  };

  D.page = {
    title: 'Anemia',
    lead: 'Red cells are the trucks that carry oxygen. Fewer trucks, less delivery, even when every truck is full.',
    eyebrow: 'CCRN test plan · Hematology and Immunology 2a',
    format: { type: 'quick', min: 6 },
    hero: ['#3b0a12', '#8f1d2c', '#e03131'],
    chips: ['SpO₂ can be 98%', 'Fast pulse = compensating', 'Stable: transfuse under 7', 'One unit, then recheck'],
    sections: [
      { id: 'delivery', nav: 'Delivery', title: 'The key picture: oxygen delivery', sub: 'Slide the hemoglobin down. Watch what the body does.', components: ['o2run'] },
      { id: 'why', nav: 'Why low?', title: 'Why is it low?', sub: 'Losing, not making, destroying. Or just diluted.', components: ['hbcause'] },
      { id: 'transfuse', nav: 'Transfuse?', title: 'When to transfuse', sub: 'Pick a patient. The number changes with the patient.', components: ['hbgoal', 'points'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    an: 'Anemia', dys: 'blood dyscrasias (e.g., anemia)', tx: 'transfusion of blood products, exchange transfusions, massive transfusions',
    acs: 'Acute coronary syndrome', co: 'Recognize early signs of decreased cardiac output'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Hematology and Immunology', icon: 'drop', items: ['a. ' + TP.an] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.dys, TP.tx] },
      { label: 'Cardiovascular', icon: 'heart', items: [{ text: '1. ' + TP.acs, href: '../cardiovascular/acs.html' }, TP.co] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) oxygen delivery ---------- */
  D.o2run = {
    start: 14,
    zones: {
      ok: '<b>Plenty in reserve.</b> Cells take about a quarter of the oxygen. The rest rides back.',
      comp: '<b>Compensating.</b> Cells take more from each red cell. As Hgb falls, a healthy heart also pumps more. <b>Little left for more fever, pain or bleeding.</b>',
      thin: '<b>Reserve almost gone.</b> SvO₂ falls. The next fever, turn or breathing trial can tip it over.',
      limit: '<b>At the limit.</b> Cells can’t pull much more. Watch lactate, chest pain, confusion.',
      debt: '<b>Delivery no longer covers the need.</b> Cells switch to making lactate. SpO₂ still reads 98%.'
    },
    low7: '<b>Hgb under 7: call. Transfusion is usual, even if the patient looks calm.</b>',
    weak: '<b>This heart can’t speed up</b> to make up for it (failure, beta-blocker).',
    note: 'Teaching model of a resting adult; real patients vary. Oxygen dissolved in plasma is left out (very small).'
  };

  /* ---------- 2) causes ---------- */
  D.hbcause = { items: [
    { id: 'lose', label: 'Losing', title: 'The tank leaks.', text: 'In a fresh bleed <b>Hgb can look normal</b>: cells and plasma leave together. It falls once fluid moves in. Trust the pulse and BP first.',
      labs: [['Retic (new cells)', 'up in days', 'up'], ['MCV (cell size)', 'normal', 'nl'], ['Haptoglobin', 'normal', 'nl'], ['LDH + bilirubin', 'normal', 'nl']], think: ['GI bleed', 'surgical site', 'retroperitoneal', 'daily blood draws'] },
    { id: 'make', label: 'Not making', title: 'The factory is slow.', text: 'Very common in long ICU stays: inflammation locks iron away and sick kidneys make less erythropoietin.',
      labs: [['Retic (new cells)', 'low', 'down'], ['MCV (cell size)', 'tells which', 'var'], ['Haptoglobin', 'not low', 'nl'], ['LDH + bilirubin', 'normal*', 'nl']], think: ['small cells (< 80): iron', 'normal: kidney, inflammation', 'large (> 100): B12, folate, alcohol'] },
    { id: 'kill', label: 'Destroying', title: 'Cells burst early.', text: 'The insides spill out: LDH and bilirubin rise, haptoglobin is used up mopping. Yellow eyes, dark urine. A <b>DAT (Coombs)</b> shows if antibodies do it.',
      labs: [['Retic (new cells)', 'high', 'up'], ['MCV (cell size)', 'normal or up', 'var'], ['Haptoglobin', 'LOW', 'down'], ['LDH + bilirubin', 'HIGH', 'up']], think: ['autoimmune, lupus', 'mechanical valve, ECMO', 'sickle cell', 'wrong blood'] },
    { id: 'water', label: 'Diluted', title: 'Same cells, more water.', text: 'After liters of fluid every count drops together. Nothing was lost. Also: a sample drawn above a running IV. <b>Redraw from the other arm.</b>',
      labs: [['Retic (new cells)', 'normal', 'nl'], ['MCV (cell size)', 'normal', 'nl'], ['Platelets', 'down too', 'down'], ['LDH + bilirubin', 'normal', 'nl']], think: ['big resuscitation', 'heart failure', 'draw above an IV'] }
  ], note: '*B12 and folate lack can raise LDH and bilirubin. Haptoglobin is also low in liver failure and can look normal in inflammation.' };

  /* ---------- 3) when to transfuse ---------- */
  D.hbgoal = {
    start: 6.4,
    items: [
      { id: 'icu', label: 'Stable ICU', icon: 'bed', goal: 'under 7 g/dL', zones: [
        { max: 7, sev: 'critical', label: 'Below 7: transfusion is usual.', text: 'One unit per order, then look again.' },
        { sev: 'normal', label: '7 or above: usually wait.', text: 'More blood did not help stable patients in trials. Symptoms? Call anyway.' }],
        src: 'AABB 2023 guideline: strong recommendation, stable adults.' },
      { id: 'cs', label: 'Heart surgery', icon: 'scalpel', goal: 'under 7.5 g/dL', zones: [
        { max: 7.5, sev: 'critical', label: 'Below 7.5: transfusion is usual.', text: 'Check chest tube output too: is this a bleed?' },
        { sev: 'normal', label: '7.5 or above: usually wait.', text: 'Bleeding or a low SvO₂ changes the plan.' }],
        src: 'AABB 2023: 7.5 may be chosen for cardiac surgery.' },
      { id: 'cv', label: 'Heart disease, hip surgery', icon: 'heart', start: 7.4, goal: 'under 8 g/dL', zones: [
        { max: 8, sev: 'critical', label: 'Below 8: transfusion is usual.', text: 'Weak heart: <b>slow rate per order</b>, watch for overload.' },
        { sev: 'normal', label: '8 or above: usually wait.', text: 'Chest pain or ECG change? Call: this is now a different patient.' }],
        src: 'AABB 2023: 8 may be chosen for orthopedic surgery or existing cardiovascular disease.' },
      { id: 'mi', label: 'Acute MI', icon: 'pulse', start: 8.6, goal: 'often under 10 g/dL', zones: [
        { max: 8, sev: 'critical', label: 'Below 8: call now.', text: 'Under the cutoff of both plans tested in MI.' },
        { max: 10, sev: 'moderate', label: '8 to 10: ask the team.', text: 'Newer advice leans toward giving blood here. Watch for <b>fluid overload</b>.' },
        { sev: 'normal', label: '10 or above: no transfusion for the number.', text: 'Keep watching pain, ECG, bleeding (antiplatelets, heparin).' }],
        src: 'AABB 2025 suggests under 10 in acute MI (conditional, low certainty). MINT trial: death or MI 14.5% with the under-10 plan vs 16.9% with the 7 to 8 plan: a trend, not proof.' },
      { id: 'bi', label: 'Brain injury', icon: 'brain', start: 7.8, goal: 'no agreed number: ask', zones: [
        { max: 7, sev: 'critical', label: 'Below 7: transfusion is usual.', text: 'No large trial tested waiting lower than this.' },
        { max: 10, sev: 'moderate', label: '7 to 10: gray zone.', text: 'Ask for a written Hgb goal. Many teams now aim for 9 or more.' },
        { sev: 'normal', label: '10 or above: no transfusion.', text: 'Protect the brain in other ways: BP, oxygen, sodium, temperature.' }],
        src: 'TRAIN favored 9 over 7. HEMOTION (trauma) and SAHaRA (subarachnoid bleed) leaned the same way without proof. We found no guideline that sets a number.' },
      { id: 'bl', label: 'Bleeding now', icon: 'drop', bleed: true, start: 9.2, goal: 'don’t wait for a number', zones: [
        { sev: 'critical', label: 'Treat the bleeding, not the Hgb.', text: 'The number lags behind. Pressure, big IVs, call, massive transfusion protocol per order. <b>Do not wait for a recheck between units.</b>' }],
        src: 'Thresholds are for <b>stable</b> patients. See <a href="../shock/hypovolemic.html">Hypovolemic shock</a>.' }
    ]
  };
  D.points = { items: [
    { icon: 'gauge', label: 'SpO₂ looks fine', sev: 'critical', text: 'SpO₂ tells how <b>full</b> the red cells are, not how <b>many</b> there are. Hgb 5 can starve tissue while SpO₂ reads 98%. Look at pulse, mind, skin, lactate, SvO₂.' },
    { icon: 'flask', label: 'Save the blood', sev: 'info', text: '<b>Small tubes</b>, closed sampling (give the waste back), bundle labs, question daily “routine” draws. In one ICU study they cut the loss from about 11 to 6 mL a day. A big trial hints at fewer transfusions, not proven.' },
    { icon: 'hand', label: 'Patient declines blood', sev: 'moderate', text: 'Talk <b>alone</b> with the patient. Go product by product (red cells, plasma, albumin, clotting factors, cell saver): each is a personal choice. Document, find the card or proxy. Then per order: stop bleeding early, IV iron, erythropoietin, B12, folate, tiny tubes, oxygen, and less demand (treat fever, pain, shivering).' },
    { icon: 'blood', label: 'One unit, then look', sev: 'severe', text: 'One unit lifts Hgb about <b>1 g/dL</b>. No rise? Bleeding, hemolysis or dilution. Order for 2 units in a stable patient: ask if one, then a recheck, will do.' }
  ] };

  /* ---------- 4) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'heart', label: 'The heart is starving', when: 'any Hgb', sev: 'critical', signs: ['Chest pain, ST change, new arrhythmia', 'Restless or confused, lactate up, <b>SpO₂ 98%</b>'], do: ['12-lead ECG, oxygen, rest, call', 'Type and screen current? Ask about transfusion now'] },
      { icon: 'drop', label: 'Hgb drops 2 or more', when: 'since the last check', sev: 'critical', signs: ['Pulse up, BP soft, cool skin', 'Back, flank or belly pain; black stool; swollen thigh'], do: ['Think <b>bleeding</b> first. Look, call, repeat Hgb', 'Hold anticoagulants? Ask. Two big IVs, crossmatch'] },
      { icon: 'flame', label: 'Yellow and dark', when: 'hours to days', sev: 'severe', signs: ['Yellow eyes, tea-colored urine', 'LDH and bilirubin up, haptoglobin down'], do: ['Blood running? <b>Stop it</b>, keep the IV open, call', 'Not running: call, hemolysis labs + DAT, watch K⁺ and creatinine'] },
      { icon: 'lungs', label: 'Breathless during a unit', when: 'during or within hours', sev: 'critical', signs: ['New crackles, SpO₂ falling', 'BP up or down, or fever'], do: ['<b>Stop the blood</b>, sit up, oxygen', 'Call, and follow your transfusion reaction policy'] }
    ]
  };

  /* ---------- 5) quiz ---------- */
  D.quiz = [
    { tag: 'Normal SpO₂', plan: [TP.an, TP.dys],
      q: 'Hgb 5.4 g/dL, HR 126, restless, lactate 4.8. SpO₂ is 98% on room air. What explains the normal SpO₂?',
      options: ['The probe can’t read when the pulse is fast', 'Each red cell is full, but there are too few', 'Tissues have stopped taking up any oxygen', 'Lactate falsely raises the oximeter reading'], answer: 1,
      why: 'SpO₂ is a percentage: how full, not how many. Delivery depends on cardiac output × Hgb × saturation.' },
    { tag: 'Delivery', plan: [TP.an, TP.co],
      q: 'Hgb 7.0, SaO₂ 92%, cardiac output 5.0 L/min. Which single change raises oxygen delivery the MOST?',
      options: ['SaO₂ rises from 92% to 98%', 'Cardiac output rises to 5.3 L/min', 'PaO₂ rises from 65 to 95 mmHg', 'Hgb rises from 7.0 to 8.0 g/dL'], answer: 3,
      why: 'Hgb 7 → 8 adds 14%. SaO₂ 92 → 98 adds about 7%, cardiac output 5.0 → 5.3 adds 6%. Oxygen dissolved in plasma adds almost nothing.' },
    { tag: 'How much?', plan: [TP.tx, TP.an],
      q: 'A stable ICU patient has Hgb 6.7, no bleeding and no heart disease. The order reads “transfuse 2 units.” What is the BEST action?',
      options: ['Call: suggest 1 unit, then recheck first', 'Give both units quickly, one after another', 'Hold the blood until the Hgb falls below 6', 'Give both units, then check Hgb tomorrow'], answer: 0,
      why: 'One unit should bring Hgb to about 7.7, above the usual trigger of 7. A second unit adds risk, mainly overload, without clear benefit.' },
    { tag: 'Heart attack', plan: [TP.tx, TP.acs],
      q: 'Day 1 after an NSTEMI, Hgb 8.6, no bleeding. The provider orders one unit. A colleague says, “We never transfuse above 7.” Which reply is BEST?',
      options: ['“You’re right. I’ll refuse to hang the unit.”', '“We always aim for 12 after any heart attack.”', '“In acute MI, up to 10 may be a fair trigger.”', '“The number doesn’t matter if SpO₂ is good.”'], answer: 2,
      why: 'The 7 is for stable patients without an active MI. For acute MI, a 2025 guideline suggests transfusing under 10 (low certainty). Watch closely for overload.' },
    { tag: 'Which cause?', plan: [TP.dys, TP.an],
      q: 'Hgb fell from 10.2 to 7.6 in two days. Retic high, LDH high, haptoglobin very low, urine dark. No bleeding found. What does this pattern show?',
      options: ['Dilution from IV fluid', 'Red cells being destroyed', 'Iron stores running out', 'A bone marrow shutdown'], answer: 1,
      why: 'Burst cells release LDH and use up haptoglobin, while the marrow answers with new cells (high retic). Next: DAT, smear, and look for the trigger.' }
  ];

  D.refs = {
    list: [
      'Carson JL, Stanworth SJ, Guyatt G, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330(19):1892-1902. doi:10.1001/jama.2023.12914',
      'Pagano MB, Stanworth SJ, et al. Red cell transfusion in acute myocardial infarction: AABB international clinical practice guidelines. Ann Intern Med. 2025;178(10):1469-1477. doi:10.7326/ANNALS-25-00706',
      'Carson JL, Brooks MM, Hébert PC, et al. Restrictive or liberal transfusion strategy in myocardial infarction and anemia. N Engl J Med. 2023;389(26):2446-2456. doi:10.1056/NEJMoa2307983',
      'Turgeon AF, Fergusson DA, Clayton L, et al. Liberal or restrictive transfusion strategy in patients with traumatic brain injury. N Engl J Med. 2024;391(8):722-735. doi:10.1056/NEJMoa2404360',
      'Taccone FS, Rynkowski CB, Møller K, et al. Restrictive vs liberal transfusion strategy in patients with acute brain injury: the TRAIN randomized clinical trial. JAMA. 2024;332(19):1623-1633. doi:10.1001/jama.2024.20424',
      'English SW, Delaney A, Fergusson DA, et al. Liberal or restrictive transfusion strategy in aneurysmal subarachnoid hemorrhage. N Engl J Med. 2025;392(11):1079-1088. doi:10.1056/NEJMoa2410962',
      'Siegal DM, Belley-Côté EP, Lee SF, et al. Small-volume blood collection tubes to reduce transfusions in intensive care: the STRATUS randomized clinical trial. JAMA. 2023;330(19):1872-1881. doi:10.1001/jama.2023.20820',
      'Weiskopf RB, Viele MK, Feiner J, et al. Human cardiovascular and metabolic response to acute, severe isovolemic anemia. JAMA. 1998;279(3):217-221.',
      'Shander A, Javidroozi M, Naqvi S, et al. An update on mortality and morbidity in patients with very low postoperative hemoglobin levels who decline blood transfusion. Transfusion. 2014;54(10 pt 2):2688-2695. doi:10.1111/trf.12565',
      'Phillips J, Henderson AC. Hemolytic anemia: evaluation and differential diagnosis. Am Fam Physician. 2018;98(6):354-361.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the guidelines and trials above were checked in abstracts and summaries, not in full text. One full article on the brain-bleed patients of TRAIN was read. The advice for patients who decline blood is general practice, not a protocol. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; thresholds are typical adult teaching values. Always follow provider orders and your institution\'s transfusion policy.'
  };

  window.SHOCK_DATA = D;
})();
