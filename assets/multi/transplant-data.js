/*
 * Comorbidity in patients with transplant history — QUICK-format lesson (Multisystem, test plan I.E.4). Page data for ShockUI (exam, quiz) + IcpUI icpick
 * (assets/skills/icp.js) + HostsUI hotime, homap (assets/multi/hosts.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  TIME       [F] van Delden 2020 (Swiss cohort): three phases: to 1 month hospital and donor germs, 1-6 months opportunists, then community germs; prevention drugs moved opportunists later; bacteria led through the whole first year; 989 infections (28%) in month 1. [F] Allen and Green 2010 (children): same three periods.
 *             [S] treating rejection can reset the clock; CMV now often comes after the prevention drug stops. [S] hyperacute = minutes to hours, rare since crossmatch; acute = days to 3 months, can come later; chronic = months to years (StatPearls extracts, they differ). Bar heights are a sketch. [T] cancer risk later.
 *  FEVER      [S] up to 40% of infections without fever; over 38.0 C = work-up; signs are subtle (emergency review, UCSF handbook).
 *  PREVENTION [F] Allen and Green 2010: PJP drug (trimethoprim-sulfamethoxazole) typically 6-12 months, lung longer; CMV drug typically 3 months, some 6. Pediatric review; adult plans are similar, center decides.
 *  VACCINES   [S] live vaccines avoided; inactivated ones safe; household mostly may have routine vaccines (IDSA summary, CHOP).
 *  HEART      [S] resting HR about 90-110 (OpenAnesthesia), average 95; atropine: 5 of 25 stable patients got AV block or sinus arrest at any dose, authors say do not use it (Bernheim 2004, abstract); a later series of 45 saw block in 1; no typical angina; isoproterenol (WikEM); [L] adenosine 3 mg: dysrhythmias-data.js.
 *  LUNG       [S] FEV1 down 10% or more = rejection or infection; chronic = 20% or more for 3 weeks.   LIVER [S] artery clot, bile leak: review extract. [T] signs of rejection.   KIDNEY [T] signs.
 *  GVHD       [S] skin, liver (bilirubin 2 mg/dL or more), gut (adult: 500 mL a day or more counts, over 1,500 is severe): Harris 2016 criteria. [T] first weeks to months, palms and soles. [L] irradiated blood: blood-data.js.
 *  DRUGS      [S] tacrolimus: azoles, erythromycin, clarithromycin, grapefruit raise it; trough just before the next dose: about 12 h (twice-daily kind), about 24 h (once-daily: Envarsus UK SmPC, NHS leaflet for Envarsus and Advagraf); kinds not interchangeable (Envarsus XR and Astagraf XL US labels); diarrhea raises tacrolimus (small studies); IV linked to more kidney injury; IV, oral and under-the-tongue doses are not equal. [S] tremor, high K, low Mg (tacrolimus label). [T] high glucose, high BP, headache, seizure; diltiazem raises it; rifampin, phenytoin, St John's wort lower it.
 *             [S] mycophenolate: IV over at least 2 h, never a push; low white cells; pregnancy loss (label). [S] sirolimus: not in new liver (artery clot) or lung (airway stitches open). [T] slow healing, lung inflammation, high fats. [S] belatacept: kidney only, only if EBV-positive (label).
 *             [L] stress dose hydrocortisone 100 mg IV, then 200 mg per 24 h, for major surgery, ICU illness or pills vomited: adrenal-data.js. [L] NPO is not a reason to skip: adhere-data.js.
 * PATIENTS (fictional), quiz only: Mr. H, Ms. L, Mr. P, Mrs. G, Mr. N.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', ADR = '../endocrine/adrenal-insufficiency.html#stress', BLD = '../skills/blood-transfusion.html', RHY = '../cardiovascular/dysrhythmias.html', SEP = 'sepsis.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '4. Transplant history' }],
    end: 'Done with transplant?',
    next: { pre: 'Next', label: 'Maternal-fetal', href: 'maternal-fetal-complications.html' },
    endLinks: [{ label: 'Adrenal', href: '../endocrine/adrenal-insufficiency.html', icon: 'drop' }]
  };
  D.page = {
    title: 'Comorbidity in patients with transplant history',
    lead: 'Too little drug: rejection. Too much drug: infection. You guard the middle.',
    eyebrow: 'CCRN test plan · Multisystem 4',
    format: { type: 'quick', min: 9 },
    hero: ['#0b3b4a', '#1864ab', '#63c5a8'],
    chips: ['Small fever = emergency', 'Never skip a dose'],
    sections: [
      { id: 'time', nav: 'Time', title: 'Key picture: the clock', components: ['hotime'] },
      { id: 'organ', nav: 'Organ', title: 'Which organ?', components: ['homap'] },
      { id: 'drugs', nav: 'Drugs', title: 'The drugs that keep it alive', components: ['icpick@drugs'] },
      { id: 'rules', nav: 'Rules', title: 'Four rules at the bedside', components: ['icpick@rules'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.hotime = { start: 3,
    groups: [
      { label: 'Rejection', tracks: [{ label: 'Hyperacute', cls: 't-r', v: [1, 0, 0, 0, 0, 0, 0] }, { label: 'Acute', cls: 't-r', v: [0, .45, 1, 1, .5, .3, .2] }, { label: 'Chronic', cls: 't-r', v: [0, 0, 0, 0, .3, .6, 1] }] },
      { label: 'Infection', tracks: [{ label: 'Hospital germs', cls: 't-i', v: [.4, 1, 1, .5, .35, .3, .3] }, { label: 'Rare germs', cls: 't-i', v: [0, 0, .4, 1, 1, .5, .3] }, { label: 'Everyday germs', cls: 't-i', v: [0, 0, .15, .3, .5, .9, 1] }] }
    ],
    stops: [
      { label: 'Day 0', long: 'First hours', sev: 'critical', name: 'Hyperacute rejection', rows: [['bolt', 'Rejection', 'ready-made antibodies attack: the organ turns dark and dies in <b>minutes to hours.</b> Rare now, thanks to crossmatching.'], ['eye', 'You', 'an organ that stops working right away: call.', 'do']] },
      { label: '1 wk', long: 'Week 1', sev: 'severe', name: 'Hospital germs', rows: [['virus', 'Infection', '<b>wound, lungs, lines, urine, C. diff.</b> Sometimes a germ from the donor.'], ['hand', 'You', 'pull lines early, get him up, clean hands.', 'do']] },
      { label: '1 mo', long: 'Month 1', sev: 'severe', name: 'Acute rejection starts', rows: [['bolt', 'Rejection', 'white cells attack. <b>Organ labs get worse, often without pain.</b>'], ['virus', 'Infection', 'hospital germs still lead.']] },
      { label: '3 mo', long: 'Month 3', sev: 'critical', name: 'The most dangerous time', rows: [['virus', 'Rare germs', '<b>CMV, PJP pneumonia, molds, TB.</b> Defenses are at their lowest.'], ['bolt', 'Rejection', 'acute still possible. It can look the same as infection: <b>biopsy or tests decide.</b>']] },
      { label: '6 mo', long: 'Month 6', sev: 'severe', name: 'Prevention drugs stop', rows: [['virus', 'Watch', 'CMV may come <b>after</b> its drug stops. Ask: “Which preventive drugs, and until when?”'], ['refresh', 'Clock', 'treated for rejection? <b>The clock starts over.</b>']] },
      { label: '1 yr', long: 'Year 1', sev: 'moderate', name: 'Everyday germs hit harder', rows: [['virus', 'Infection', '<b>flu, pneumonia, urine,</b> bad food. Faster and worse than in others.'], ['bolt', 'Rejection', 'missed doses can start acute rejection at any time.']] },
      { label: 'Yrs', long: 'Years later', sev: 'moderate', name: 'Chronic rejection', rows: [['clock', 'Rejection', 'slow scarring over months to years. Strong drugs help little.'], ['search', 'Also', 'kidney damage from the drugs, diabetes, high BP, <b>skin cancer, lymphoma.</b>']] }
    ], note: 'Sketch: bar height is not a measured risk. In a big Swiss study, common bacteria led all through year one.' };
  D.homap = { art: 'torso', alt: 'Upper body with heart, lungs, liver, kidneys and bone marrow', cols: 3, items: [
    { label: 'Heart', x: 192, y: 106, sev: 'critical', head: 'New heart: the nerves are cut', rows: [['pulse', 'Normal', 'resting HR about <b>90–110.</b> Rises late with stress.'], ['hoban', 'Slow HR', '<b>no atropine: it does not help and can make the block worse.</b> Get the pacer; isoproterenol or epinephrine per order.', 'nv'], ['bolt', 'Fast SVT', 'adenosine hits much harder here: <b>small first dose (often 3 mg),</b> pacer ready, per order. <a href="' + RHY + '">Rhythms</a>'], ['warn', 'No chest pain', 'a heart attack may show only as <b>short breath, sweat, weakness.</b> Rejection: new bad rhythm, edema, low BP.']] },
    { label: 'Lung', x: 152, y: 106, sev: 'severe', head: 'New lung: breathes in germs all day', rows: [['lungs', 'Rejection', 'short of breath, cough, low fever, SpO₂ down. <b>FEV₁ down 10% = call.</b> Looks like pneumonia.'], ['hand', 'You', 'head up, swallow check, cough and walk. He can’t feel mucus deep down.', 'do']] },
    { label: 'Liver', x: 150, y: 152, sev: 'severe', head: 'New liver: watch bile and clotting', rows: [['flask', 'Rejection', 'enzymes and bilirubin up, yellow skin, dark urine, tired.'], ['warn', 'Early danger', '<b>clot in the liver artery:</b> enzymes jump, lactate up, glucose down. Call at once.', 'nv']] },
    { label: 'Kidney', x: 212, y: 192, sev: 'severe', head: 'New kidney: sits low in the belly', rows: [['drop', 'Rejection', '<b>creatinine up, urine down,</b> weight and BP up. Maybe sore over the graft.'], ['hoban', 'Avoid', 'NSAIDs, dry spells, low BP. Contrast: ask first. No pressure on the graft side.', 'nv']] },
    { label: 'Marrow', x: 269, y: 152, sev: 'critical', head: 'Donor marrow: the graft attacks him', rows: [['hand', 'GVHD', '<b>rash</b> (palms, soles), <b>watery diarrhea, yellow eyes.</b> 500 mL of stool a day already counts.'], ['list', 'You', 'measure stool, gentle skin care, fluids, steroids per order. <a href="' + BLD + '">Irradiated blood only</a>.', 'do']] },
    { label: 'Any organ', x: 180, y: 34, sev: 'info', head: 'Same for all', rows: [['search', 'Ask', '“Which organ, when, which center, which drugs, <b>last dose?</b>”', 'do'], ['info', 'Remember', 'rejection often does <b>not</b> hurt. The lab trend tells first.']] }
  ] };
  D.drugs = { cols: 3, items: [
    { label: 'Tacrolimus', sev: 'critical', rows: [['clock', 'Trough', '(same for <b>cyclosporine</b>) draw <b>just before the next dose:</b> about 12 hours after the last, or <b>24 hours for the once-a-day kind.</b> Then give the dose. Write both times. <b>Never swap the two kinds.</b>', 'do'], ['kidney', 'Too much', '<b>shaky hands, creatinine up, K⁺ up, Mg²⁺ down,</b> high BP and sugar, headache, seizure.'], ['info', 'Diarrhea', 'can push the <b>tacrolimus</b> level up. Ask for a level.']] },
    { label: 'Bad mixes', sev: 'critical', rows: [['hoban', 'Level goes up', '<b>fluconazole and other azoles, clarithromycin, erythromycin, diltiazem, grapefruit.</b>', 'nv'], ['hoban', 'Level goes down', 'rifampin, phenytoin, St. John’s wort: <b>rejection.</b>', 'nv'], ['phone', 'Do', 'new drug, or one stopped? Pharmacist and a level <b>before</b> trouble starts.', 'do']] },
    { label: 'Mycopheno­late', sev: 'severe', rows: [['blood', 'Watch', '<b>low white cells,</b> diarrhea, belly pain.'], ['syringe', 'IV', 'over <b>2 hours or more, never a push.</b>', 'do'], ['hobaby', 'Pregnancy', 'can harm an unborn baby. Don’t open or crush; gloves per policy.', 'nv']] },
    { label: 'Steroids', sev: 'severe', rows: [['hoban', 'Never', '<b>stop suddenly.</b> His own glands may be asleep.', 'nv'], ['syringe', 'Stress dose', '<b>low BP, sepsis, big surgery, or vomiting his pills?</b> Ask early: often hydrocortisone 100 mg IV, then 200 mg in 24 hours, per order. Don’t wait for pressors to fail. <a href="' + ADR + '">Why</a>', 'do'], ['eye', 'Watch', 'sugar, mood, thin skin. It can hide a belly emergency.']] },
    { label: 'Sirolimus', sev: 'moderate', rows: [['bandage', 'Watch', '<b>wounds heal slowly,</b> mouth sores, high blood fats, cough from lung inflammation.'], ['hoban', 'Not for', 'a fresh <b>liver</b> (artery clots) or <b>lung</b> (airway stitches open).', 'nv']] },
    { label: 'Belatacept', sev: 'moderate', rows: [['syringe', 'What', 'an <b>infusion</b> at the clinic, kidney only. Not on the pill list: <b>ask for the last date.</b>', 'do'], ['virus', 'Danger', 'lymphoma if he never had the EBV virus. The blood test must be positive first.']] }
  ] };
  D.rules = { cols: 2, items: [
    { label: 'Any fever', icon: 'thermo', sev: 'critical', rows: [['thermo', 'Rule', '<b>38.0 °C (100.4 °F) is an emergency.</b> Lower counts too if he looks unwell: up to 4 in 10 infections come <b>without</b> fever.'], ['bolt', 'Do', 'cultures, antibiotics fast, call the transplant team. <a href="' + SEP + '">Sepsis</a>', 'do'], ['hoban', 'Not you', 'the team may lower the anti-rejection drugs. Never hold them on your own.', 'nv']] },
    { label: 'NPO? Give it', icon: 'hotube', sev: 'critical', rows: [['hoban', 'Rule', '<b>NPO is not a reason to skip.</b>', 'nv'], ['phone', 'Ask', '“By tube, IV, or under the tongue?” <b>Doses are not the same number:</b> pharmacy converts, then check levels.', 'do'], ['clock', 'Missed one', 'call. Never double the next dose.']] },
    { label: 'Prevention', icon: 'hoshield', sev: 'info', rows: [['lungs', 'PJP', '<b>trimethoprim-sulfamethoxazole,</b> often 6–12 months, longer for lungs. Watch K⁺ and creatinine.'], ['virus', 'CMV', '<b>valganciclovir,</b> often 3–6 months. Watch white cells. The center sets the plan.']] },
    { label: 'Vaccines', icon: 'hoshot', sev: 'moderate', rows: [['hoban', 'No live ones', 'MMR, chickenpox, <b>nasal flu spray.</b>', 'nv'], ['check', 'Yes', 'flu <b>shot</b>, COVID, pneumonia, when the team says so. Family too.', 'do'], ['hand', 'Visitors', 'no sick visitors, clean hands.']] }
  ] };

  var TP = { tx: 'Comorbidity in patients with transplant history', sep: 'Early sepsis identification', med: 'medications (e.g., safe administration, monitoring, polypharmacy)', ev: 'Evaluate patient’s response to interventions' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['4. ' + TP.tx] }, { label: 'Nursing actions', icon: 'check', items: [TP.sep] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.med] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Slow heart', plan: [TP.tx], q: 'Mr. H had a heart transplant 2 years ago. He is pale and dizzy, HR 36, BP 76/40. What should the nurse get ready first?',
      options: ['Atropine 1 mg IV', 'The transcutaneous pacer', 'Adenosine 6 mg IV', 'A cart for carotid massage'], answer: 1, why: 'The nerves to his new heart are cut, so atropine has nothing to work on, and it can cause a worse block. Pace, and give isoproterenol or epinephrine per order. Adenosine would slow him even more.' },
    { tag: 'A small fever', plan: [TP.tx, TP.sep], q: 'Ms. L had a kidney transplant 3 months ago. Temperature 38.1 °C (100.6 °F). She says she feels fine. HR 98, BP 118/70. What is the best response?',
      options: ['Give acetaminophen and check again in 4 hours', 'Hold her tacrolimus until the fever is gone', 'Call now and prepare for cultures', 'Tell her that a light fever is normal this early'], answer: 2, why: 'Month 3 is the most dangerous time, and her drugs hide the signs. A small fever is an emergency. Only the transplant team changes the anti-rejection drugs.' },
    { tag: 'New antibiotic', plan: [TP.tx, TP.med], q: 'Mr. P takes tacrolimus. Three days ago he started clarithromycin. Now his hands shake, K⁺ is 5.8, and creatinine rose from 1.2 to 2.1. What is the most likely cause?',
      options: ['The tacrolimus level is too high', 'The tacrolimus level is too low', 'Acute rejection from a missed dose', 'An allergy to clarithromycin'], answer: 0, why: 'Clarithromycin slows the breakdown of tacrolimus. Tremor, high K⁺ and rising creatinine fit a high level. Call before the next dose and get a level.' },
    { tag: 'NPO', plan: [TP.tx, TP.med], q: 'Mrs. G, liver transplant, is NPO for surgery at noon. Her 09:00 tacrolimus is due. What should the nurse do?',
      options: ['Skip it, and give a double dose tonight', 'Give the same number of milligrams by fast IV push', 'Skip it, since one dose does not matter', 'Call to ask how to give it, and note the time'], answer: 3, why: 'NPO does not cancel an anti-rejection drug. It may go with a sip, by tube, under the tongue or IV, but the doses are not equal. Never double up.' },
    { tag: 'Rash and diarrhea', plan: [TP.tx, TP.ev], q: 'Mr. N got donor bone marrow 5 weeks ago. He has a red rash on his palms and soles, 1,200 mL of watery stool today, and a bilirubin of 3.4. What does this suggest?',
      options: ['Hyperacute rejection', 'Graft-versus-host disease', 'A normal phase of marrow growth', 'Too much mycophenolate'], answer: 1, why: 'Skin, gut and liver together: donor cells attack his body. Measure the stool, protect the skin, call. The team rules out infection too.' }
  ];
  D.refs = {
    list: [
      'van Delden C, Stampf S, Hirsch HH, et al. Burden and timeline of infectious diseases in the first year after solid organ transplantation in the Swiss Transplant Cohort Study. Clin Infect Dis. 2020. doi:10.1093/cid/ciz1113. PMC7583409.',
      'Allen U, Green M. Prevention and treatment of infectious complications after solid organ transplantation in children. Pediatr Clin North Am. 2010. doi:10.1016/j.pcl.2010.01.005. PMC7111630.',
      'UCSF Hospitalist Handbook. Approach to the potentially infected solid-organ transplant recipient. hospitalhandbook.ucsf.edu.',
      'StatPearls. Transplantation rejection topics (acute, kidney, lung). ncbi.nlm.nih.gov/books.',
      'OpenAnesthesia. Denervated heart: exercise physiology. openanesthesia.org.',
      'Bernheim, et al. Paradoxic response to atropine after heart transplantation (25 patients). Transplantation. 2004;77:1181-1185. PMID 15114081.',
      'Envarsus (tacrolimus prolonged-release tablets). Summary of product characteristics, UK. medicines.org.uk.',
      'American Thoracic Society. Lung transplantation rejection: patient information. thoracic.org.',
      'Lemahieu, et al. Cytochrome P450 3A4 and P-glycoprotein activity and assimilation of tacrolimus in transplant patients with persistent diarrhea. Am J Transplant. 2005;5(6):1383-1391.',
      'US prescribing information: tacrolimus, with the once-daily kinds (Envarsus XR, Astagraf XL); mycophenolate mofetil; sirolimus (Rapamune); belatacept (Nulojix). accessdata.fda.gov, labeling.pfizer.com, drugs.com.',
      'Armstrong C. IDSA releases recommendations on vaccinations in immunocompromised patients. Am Fam Physician. 2014;90(9):664-666.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the first two sources were opened in full text, and the parts on timing and prevention were read. The second is about children. All others: search extracts only. Sources differ on when acute rejection starts and how long prevention lasts. Common teaching, no source opened: signs of liver and kidney rejection, diltiazem, drugs that lower the level, sirolimus effects, late cancer. The 24-hour level for once-a-day tacrolimus comes from UK documents. How often atropine causes block differs: 5 of 25 in one study, 1 of 45 in another. Stress dose matches our Adrenal page, adenosine our Dysrhythmias page. The 2023 book was not opened.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders, your pharmacy and the patient’s own transplant center.'
  };
  window.SHOCK_DATA = D;
})();
