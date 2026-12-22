/*
 * Liver disease — QUICK-format lesson (Gastrointestinal 3g). Page data for ShockUI + LessonUI (points, redflags)
 * + LiverUI (assets/gi/liver.js: lvstage, lvlab, lvabc) + BowelUI (assets/gi/bowel.js: bwwhich).
 *
 * SOURCES. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. NOTHING was read in full text for this page.
 *  STAGES  [S] 2023 multisociety Delphi consensus: NAFLD is now MASLD, NASH is MASH, umbrella term steatotic liver disease; at least 1 of 5 cardiometabolic risk factors.
 *          [S] Early cirrhosis can partly regress when the cause is removed (PMC5368613, PMC5339475 and others); little once badly scarred. Weight loss numbers were NOT found: none given.
 *  LABS    [S] ACG 2017 (Kwo): ALT and AST vs ALP multiple = hepatocellular or cholestatic; GGT helps confirm that a high ALP comes from the liver.
 *          [S] Mayo Clinic ranges: ALT 7-55, AST 8-48, ALP 40-129 U/L, albumin 3.5-5.0 g/dL.   [T] GGT up to about 60, bilirubin up to 1.2 mg/dL, INR about 1, platelets 150-450.
 *          [S] Ischemic hepatitis: AST over 1,000, peak day 1-3, normal in 7-10 days; LDH very high (AMBOSS, AAFP 1999). Alcohol: AST rarely over 500, mostly under 300; ratio over 2 in only 58% of one group (AAFP).
 *          [S] Falling enzymes in liver failure can mean that few cells are left (Merck).
 *  HEPATITIS  [S] CDC pages: A stool-mouth, vaccine; B blood and body fluids, vaccine, no cure; C blood, no vaccine, curable; D only with B; E dirty water, no US vaccine.   [T] how often each becomes chronic; E dangerous in pregnancy, undercooked pork.
 *  NEEDLE STICK  [S] CDC: soap and water; test the source; not immune to B: HBIG + vaccine, best within 24 h; hepatitis C: no preventive drug, baseline tests within 48 h, RNA at 3-6 weeks, antibody at 4-6 months, the later two only if the source is RNA positive, antibody positive with unknown RNA, or can't be tested (CDC page; MMWR 2020;69(6)).
 *          [T] HIV pills: start within hours, not after 72 h.
 *  ALCOHOL HEPATITIS  [S] ACG 2024 (PMID 38174913): severe = 1-month deaths 20-50%. Maddrey 32 or more, prednisolone 40 mg a day, Lille on day 7 (0.45 or less: go on to 28 days) (AAFP 2022, Emory summary). Infection first: steroids can harm.   [T] thiamine, withdrawal watch.
 *  SCORES  [S] Child-Pugh: bilirubin, albumin, INR, ascites, encephalopathy; 5-15 points; A 5-6, B 7-9, C 10-15 (Merck table and others).
 *          [S] MELD 3.0: bilirubin, INR, creatinine (cap 3.0), sodium, albumin, female sex; 6 to 40 (OPTN, University of Washington). The formula was seen in a summary only, so NO calculator is offered: link to the OPTN calculator by name.
 *  DRUGS   [S] Acetaminophen: dose dependent, commonest cause of acute liver failure in the US; anti-infectives the largest group (amoxicillin-clavulanate, isoniazid), amiodarone, statins; supplements about 16% of cases; over 90% settle after stopping (AASLD fellow network, reviews).
 * All patients are fictional. Ratio check: 212 / 84 = 2.5; tab: 190 / 70 = 2.7.
 */
(function () {
  'use strict';
  var D = {}, HF = 'hepatic-failure.html', LIST = '../../index.html#endo-heme-gi-renal-integ';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: LIST }, { label: '3g. Liver disease' }],
    end: 'Done with liver disease?',
    next: { pre: 'Next', label: 'Malnutrition and malabsorption', href: 'malnutrition.html' },
    endLinks: [{ label: 'Related: Hepatic failure and coma', href: HF, icon: 'brain' }]
  };

  D.page = {
    title: 'Liver Disease',
    lead: 'Watch it scar, read the labs, spot the pattern.',
    eyebrow: 'CCRN test plan · Gastrointestinal 3g',
    format: { type: 'quick', min: 8 },
    hero: ['#2b160b', '#7a3b1e', '#e0a21b'],
    chips: ['AST and ALT = damage', 'INR and albumin = function', 'Yellow? Check the drugs'],
    sections: [
      { id: 'stage', nav: 'Stages', title: 'The key picture: healthy to cirrhosis', components: ['lvstage'] },
      { id: 'labs', nav: 'Labs', title: 'Read the liver labs', sub: 'Five patterns. Green = normal range.', components: ['lvlab'] },
      { id: 'game', nav: 'Game', title: 'Which pattern? Five patients', components: ['bwwhich'] },
      { id: 'hep', nav: 'Hepatitis', title: 'Hepatitis A to E', components: ['lvabc'] },
      { id: 'know', nav: 'Know', title: 'Good to know', components: ['points'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = { liv: 'Liver disease', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Gastrointestinal', icon: 'gi', items: ['g. ' + TP.liv] }, { label: 'Nursing actions', icon: 'check', items: [TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) stages ---------- */
  D.lvstage = {
    start: 1,
    stages: [
      { label: 'Healthy', tag: 'Healthy', sev: 'normal', inside: 'smooth, soft, red-brown.', feel: 'nothing. Good.', back: 'nothing to fix.' },
      { label: 'Fatty', tag: 'Fatty (MASLD)', sev: 'mild', inside: 'cells fill with fat. <b>MASLD</b> is the new name for NAFLD: fat + weight, sugar, BP or lipid problems.', feel: 'usually nothing at all.', back: '<b>yes.</b> Less weight, less alcohol, better glucose.' },
      { label: 'Inflamed', tag: 'Hepatitis', sev: 'moderate', inside: 'cells swell and die. From fat (<b>MASH</b>), viruses, alcohol, drugs, immune disease.', feel: 'tired, sick, sore right side, maybe yellow.', back: '<b>often,</b> if the cause is treated or stopped.' },
      { label: 'Scar', tag: 'Fibrosis', sev: 'severe', inside: 'scar strings replace dead cells. The liver gets stiff.', feel: 'often still nothing.', back: '<b>partly.</b> Every step you stop here counts.' },
      { label: 'Cirrhosis', tag: 'Cirrhosis', sev: 'critical', inside: 'hard, small, bumpy. <b>Blood backs up.</b>', feel: 'big belly, thin arms, bruises, confusion.', back: '<b>early on, a little.</b> Later only a transplant. See <a href="' + HF + '">Hepatic failure</a>.' }
    ]
  };

  /* ---------- 2) labs ---------- */
  function rows(v, hot, low) {
    var K = ['AST', 'ALT', 'ALP', 'GGT', 'Bilirubin', 'Albumin', 'INR', 'Platelets'];
    return K.map(function (k, i) { var n = parseFloat(v[i][0]), up = k === 'Albumin' ? [3.5, 5] : k === 'Platelets' ? [150, 450] : null; return { k: k, v: v[i][0], b: !up ? v[i][1] : n < up[0] ? 0.3 * n / up[0] : 0.3 + 0.4 * (n - up[0]) / (up[1] - up[0]), z: up ? [0.3, 0.7] : null, hot: hot.indexOf(k) >= 0 || low.indexOf(k) >= 0, low: low.indexOf(k) >= 0 }; });
  }
  D.lvlab = {
    tabs: [
      { id: 'cell', label: 'Cell damage', sev: 'severe', rows: rows([['1,150', 0.8], ['1,480', 0.86], ['140', 0.33], ['88', 0.36], ['5.2', 0.6], ['4.0'], ['1.1', 0.28], ['240']], ['AST', 'ALT', 'Bilirubin'], []),
        say: '<b>AST and ALT leak out of broken cells.</b> Think virus, drug, toxin, immune disease.' },
      { id: 'duct', label: 'Blocked duct', sev: 'moderate', rows: rows([['95', 0.4], ['110', 0.42], ['520', 0.72], ['610', 0.84], ['9.2', 0.78], ['3.8'], ['1.2', 0.31], ['255']], ['ALP', 'GGT', 'Bilirubin'], []),
        say: '<b>ALP + GGT + bilirubin up.</b> Pale stool, dark urine, itching. Stone or tumor. <b>Fever too? Call: infected ducts.</b> High ALP with a normal GGT often comes from bone.' },
      { id: 'fact', label: 'Failing factory', sev: 'critical', rows: rows([['62', 0.34], ['38', 0.25], ['135', 0.32], ['75', 0.34], ['4.1', 0.54], ['2.3'], ['1.9', 0.58], ['68']], ['INR', 'Bilirubin'], ['Albumin', 'Platelets']),
        say: '<b>Low albumin, high INR, low platelets: cirrhosis.</b> AST and ALT can be nearly normal: few cells are left to break.' },
      { id: 'alc', label: 'Alcohol', sev: 'severe', rows: rows([['190', 0.52], ['70', 0.36], ['150', 0.35], ['480', 0.76], ['11', 0.84], ['2.9'], ['1.6', 0.48], ['110']], ['AST', 'GGT', 'Bilirubin', 'INR'], ['Albumin', 'Platelets']),
        say: '<b>AST more than twice the ALT,</b> and AST rarely above 500. A clue, not proof. Far higher? Look for something else, like acetaminophen.' },
      { id: 'shock', label: 'Shock liver', sev: 'critical', rows: rows([['6,400', 1], ['4,900', 0.95], ['125', 0.3], ['58', 0.29], ['2.1', 0.38], ['3.4'], ['1.8', 0.55], ['165']], ['AST', 'ALT', 'INR'], []),
        say: '<b>Thousands, 1 to 3 days after low BP or low oxygen.</b> LDH very high too. Fix the flow: it falls again within about 7 to 10 days.' }
    ],
    note: 'Typical normal: AST, ALT under about 50, ALP under 130, GGT under 60 U/L, bilirubin under 1.2 mg/dL, albumin 3.5–5 g/dL. Use your lab’s ranges. Bars are a sketch.'
  };

  /* ---------- 3) game ---------- */
  D.bwwhich = {
    kinds: [{ id: 'cell', label: 'Cell damage', icon: 'cell' }, { id: 'duct', label: 'Blocked duct', icon: 'pipes' }, { id: 'fact', label: 'Factory', icon: 'lvliver' }, { id: 'alc', label: 'Alcohol', icon: 'glass' }, { id: 'shock', label: 'Shock liver', icon: 'bolt' }],
    cases: [
      { who: 'Mr. A, 71, cardiac arrest yesterday', clue: 'On norepinephrine. Enzymes were normal two days ago.', vit: 'AST 5,800 · ALT 4,100 · bilirubin 1.9 · INR 1.7', a: 'shock',
        why: 'Thousands, one day after no blood flow.', act: 'MAP goal, oxygen, glucose checks. Review drugs that need the liver.',
        no: { cell: 'True, cells break. But what happened yesterday? Be more exact.', duct: 'A blocked duct raises ALP and bilirubin first.', fact: 'It worked well two days ago.', alc: 'Alcohol alone rarely goes above 500.' } },
      { who: 'Mrs. B, 58, itching for a week', clue: 'Pale stool, dark urine, yellow skin. No fever.', vit: 'AST 88 · ALT 102 · ALP 610 · GGT 540 · bilirubin 12', a: 'duct',
        why: 'ALP, GGT and bilirubin lead. Bile can’t get out.', act: 'expect an ultrasound, maybe a scope (ERCP). New fever or chills: call at once.',
        no: { cell: 'AST and ALT are only a little up.', fact: 'We have no INR or albumin to judge that. What leads here?', alc: 'AST is not above ALT.', shock: 'No thousands, no low BP.' } },
      { who: 'Mr. C, 64, big belly, thin arms', clue: 'Spider veins, bruises. He naps all day.', vit: 'AST 55 · ALT 34 · albumin 2.2 · INR 2.0 · platelets 61', a: 'fact',
        why: 'Low albumin, high INR, low platelets. Near-normal AST and ALT don’t help him.', act: 'check for confusion, bleeding and infection. Tell the team about the naps.',
        no: { cell: 'AST and ALT are almost normal.', duct: 'Which numbers show the work of the liver?', alc: 'Maybe the cause once. But what do albumin and INR say now?', shock: 'The enzymes would be in the thousands.' } },
      { who: 'Ms. D, 45, vodka daily, no food for days', clue: 'Yellow, 100.4 °F, sore liver, shaky hands.', vit: 'AST 212 · ALT 84 · GGT 720 · bilirubin 14 · INR 1.8', a: 'alc',
        why: '212 ÷ 84 = 2.5. AST over twice ALT, high GGT, and the story fits.', act: 'withdrawal scale, thiamine, cultures for the fever, food. All per order.',
        no: { cell: 'Look at AST against ALT.', duct: 'Bilirubin is high, but no ALP result and a strong story.', fact: 'INR is up, too. But one pattern names the cause.', shock: 'Far from thousands.' } },
      { who: 'Mr. E, 33, new pills for tuberculosis', clue: 'Six weeks on isoniazid. Nausea, no appetite, yellow eyes since today.', vit: 'AST 1,240 · ALT 1,610 · ALP 128 · bilirubin 4.8', a: 'cell',
        why: 'ALT and AST lead, and a new drug is the suspect.', act: '<b>hold the next dose and call.</b> Most drug injuries heal once the drug stops.',
        no: { duct: 'ALP is normal.', fact: 'We need INR and albumin to judge that. What leads here?', alc: 'ALT is higher than AST.', shock: 'No low BP. Think of the new pills.' } }
    ],
    end: '<b>AST and ALT = broken cells. ALP and GGT = blocked pipe. Albumin and INR = how well the factory works.</b>'
  };

  /* ---------- 4) hepatitis ---------- */
  D.lvabc = {
    items: [
      { id: 'A', gut: true, route: '<b>stool to mouth</b>, dirty food or water.', vaxOk: true, vax: 'yes.', stay: 'no. It heals.', nurse: 'gown and gloves for stool, soap and water. Contact precautions per policy.' },
      { id: 'B', route: '<b>blood, sex, birth.</b>', vaxOk: true, vax: 'yes. <b>Know your antibody result.</b>', stay: 'in adults mostly not, in babies often. No cure, but drugs control it.', nurse: 'standard precautions. New steroids or chemo can wake it up.' },
      { id: 'C', route: '<b>blood</b>, mostly shared needles.', vaxOk: false, vax: 'none.', stay: 'often. <b>But pills cure most people.</b>', nurse: 'standard precautions. Never treated? Ask for a referral.' },
      { id: 'D', route: 'blood. <b>Only together with B</b>, and makes it worse.', vaxOk: true, vax: 'the B vaccine protects from D too.', stay: 'it can.', nurse: 'known hepatitis B and suddenly sicker? Ask about D.' },
      { id: 'E', gut: true, route: '<b>dirty water</b>, undercooked pork.', vaxOk: false, vax: 'none in the US.', stay: 'rarely, mostly with a weak immune system.', nurse: 'ask about travel. <b>Dangerous in pregnancy.</b>' }
    ],
    stick: { title: 'Stuck by a needle?', steps: [
      '<b>Wash</b> with soap and water. Don’t squeeze, no bleach.',
      '<b>Report now</b>, not after the shift. The source patient gets tested.',
      '<b>B:</b> not immune? Antibody shot (HBIG) + vaccine, best <b>within 24 h</b>.',
      '<b>C:</b> no pill prevents it. Blood test now (within 48 h). If the patient has hepatitis C or can’t be tested: again at 3–6 weeks and 4–6 months.',
      '<b>HIV:</b> ask right away. The pills work best within hours.'
    ] }
  };

  /* ---------- 5) good to know ---------- */
  D.points = { items: [
    { icon: 'pill', label: 'Drugs that hurt', sev: 'severe', text: '<b>Acetaminophen</b> (too much), amoxicillin-clavulanate, isoniazid, amiodarone, and <b>supplements</b>: bodybuilding, green tea extract. New yellow skin? <b>Go through the med list first.</b>' },
    { icon: 'glass', label: 'Alcohol hepatitis', sev: 'critical', text: 'Yellow, fever, sore liver. <b>Severe: 2 to 5 in 10 die within a month.</b> Rule out infection, feed, thiamine, watch for withdrawal. Prednisolone in severe cases, then a day-7 check whether it works.' },
    { icon: 'list', label: 'Child-Pugh', sev: 'info', text: '<b>How bad is the cirrhosis?</b> Bilirubin, albumin, INR, belly fluid, confusion. 5–15 points: <b>A</b> 5–6 mild, <b>B</b> 7–9, <b>C</b> 10–15 severe. Used for drug doses and surgery risk.' },
    { icon: 'target', label: 'MELD 3.0', sev: 'info', text: '<b>Who needs a new liver first?</b> Bilirubin, INR, creatinine, Na⁺, albumin, sex. 6 to 40, <b>higher = sicker</b>. So your lab draws decide a place on the list. The team uses the official OPTN calculator.' }
  ] };

  /* ---------- 6) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'clot', label: 'AST falls, INR climbs', when: '“better” enzymes', sev: 'critical', signs: ['Few cells are left. <b>This is worse, not better</b>'], do: ['Glucose, mind check, call. See <a href="' + HF + '">Hepatic failure</a>'] },
      { icon: 'brain', label: 'Yellow + confused', when: 'any new liver disease', sev: 'critical', signs: ['INR 1.5 or more: acute liver failure'], do: ['Call now, ask about a transplant center'] },
      { icon: 'thermo', label: 'Yellow + fever + right-sided pain', when: 'blocked duct', sev: 'critical', signs: ['Infected bile ducts, BP can drop fast'], do: ['Cultures, antibiotics, fluid per order. The duct must be opened'] }
    ]
  };

  /* ---------- 7) quiz ---------- */
  D.quiz = [
    { tag: 'Pattern', plan: [TP.liv],
      q: 'Two days after septic shock with MAP 45, AST is 7,200 and ALT 5,300 U/L. They were normal before. What fits BEST?',
      options: ['A stone in the bile duct', 'Alcohol-associated hepatitis', 'Fatty liver disease', 'Shock liver from low flow'], answer: 3,
      why: 'A jump into the thousands after low blood flow is shock liver (ischemic hepatitis). Alcohol rarely goes above 500. A stone raises ALP and bilirubin more.' },
    { tag: 'Better or worse?', plan: [TP.liv, TP.emerg],
      q: 'In acute hepatitis, AST falls from 4,100 to 900 in two days, while INR rises from 1.6 to 3.4. The patient is sleepier. What does this mean?',
      options: ['The liver is recovering, as AST is falling', 'The liver is failing: call the team now', 'The INR lags behind and will follow soon', 'The INR is high from drawing it at the line'], answer: 1,
      why: 'Enzymes also fall when few cells are left to break. INR and the mind show function, and both are getting worse.' },
    { tag: 'Needle stick', plan: [TP.liv, TP.emerg],
      q: 'A nurse who never had the hepatitis B vaccine is stuck by a needle. The patient has hepatitis B. The wound is washed. What should happen next?',
      options: ['Report now: HBIG and vaccine, best within 24 hours', 'Report now: vaccine alone, starting in 6 weeks', 'Wait for symptoms, then test for hepatitis B', 'Take hepatitis C pills for the next 12 weeks'], answer: 0,
      why: 'Without protection, HBIG gives ready antibodies and the vaccine builds own ones. Sooner is better, within 24 hours if possible.' },
    { tag: 'Blocked duct', plan: [TP.liv],
      q: 'A patient has pale stool, dark urine and strong itching. Which lab pattern should the nurse expect?',
      options: ['AST and ALT in the thousands, normal ALP', 'Low albumin and platelets, normal bilirubin', 'High ALP, GGT and bilirubin, AST a little up', 'AST three times the ALT, normal GGT'], answer: 2,
      why: 'Bile can’t reach the gut, so stool turns pale and bilirubin goes into skin and urine. The duct enzymes ALP and GGT lead.' },
    { tag: 'New yellow skin', plan: [TP.liv, TP.emerg],
      q: 'A patient on day 9 of amoxicillin-clavulanate has new yellow eyes and dark urine. The next dose is due. What is the BEST action?',
      options: ['Give it with food to protect the stomach', 'Give it, then ask for liver labs tomorrow', 'Hold the dose and call the prescriber', 'Give it with acetaminophen for comfort'], answer: 2,
      why: 'This antibiotic is a well-known cause of drug-induced liver injury. Most patients recover when the drug stops, so the call comes before the dose. The team picks another antibiotic if one is still needed.' }
  ];

  D.refs = {
    list: [
      'A multisociety Delphi consensus statement on new fatty liver disease nomenclature. 2023. PMCID PMC10653297.',
      'Kwo PY, Cohen SM, Lim JK. ACG clinical guideline: evaluation of abnormal liver chemistries. Am J Gastroenterol. 2017;112(1):18-35. doi:10.1038/ajg.2016.517',
      'ACG clinical guideline: alcohol-associated liver disease. Am J Gastroenterol. 2024. PMID 38174913.',
      'Moorman AC, et al. Testing and clinical management of health care personnel potentially exposed to hepatitis C virus: CDC guidance, United States, 2020. MMWR Recomm Rep. 2020;69(6):1-8.',
      'Centers for Disease Control and Prevention. Responding to HBV exposures in health care settings.',
      'Special considerations in interpreting liver function tests. Am Fam Physician. 1999;59(8):2223. PMID 10201476.',
      'Merck Manual Professional. Laboratory tests of the liver and gallbladder; Child-Turcotte-Pugh scoring system.',
      'Organ Procurement and Transplantation Network. MELD calculator and MELD 3.0 frequently asked questions.',
      'AASLD Liver Fellow Network. When medicine turns toxic: the hepatotoxic potential of common drugs.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search summaries, excerpts and abstracts only, no full texts. Normal ranges differ between labs. In one group only 58% of patients with alcohol-associated hepatitis had an AST more than twice the ALT. Common teaching without a source opened: how often each hepatitis stays, hepatitis E in pregnancy, timing of HIV pills, thiamine. No MELD calculator is offered here, because the formula was not checked in full text. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders and your hospital’s exposure and medication policies.'
  };

  window.SHOCK_DATA = D;
})();
