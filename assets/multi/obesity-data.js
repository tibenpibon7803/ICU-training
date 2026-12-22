/*
 * Obesity related complications — QUICK-format lesson (Multisystem, test plan I.E.13). Page data for ShockUI (exam, quiz) + IcpUI icpick
 * (assets/skills/icp.js) + HostsUI homap, howt (assets/multi/hosts.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 * No source was read in full for this page.
 *  WORDS      [S] "person with obesity", ask which words the patient likes (VA style guide, UConn Rudd Center, ONS).
 *  LUNGS      [S] less lung volume, more collapse; head-up or reverse Trendelenburg and positive pressure before intubation help; moderate to high PEEP advised (De Jong 2020; 2026 review). One ICU trial: ramp gave a worse view at laryngoscopy. [T] ear level with the breastbone notch.
 *             [S] obesity hypoventilation: BMI 30 or more, awake PaCO2 over 45, sleep breathing problem, other causes excluded (Eur Respir Rev 2025).
 *  HEART      [L] BNP reads lower in obesity: hf-data.js.
 *  CLOTS      [S] BMI 40 or more: enoxaparin 40 mg twice daily is common in protocols and reviews; no large trial (Vanderbilt, reviews).
 *  SKIN       [S] tubes caught in folds cause pressure injury; no bulky towels in folds; keep dry (PMC2892378, American Nurse).
 *  CUFF       [S] bladder around 80% of the arm; large adult 35-44 cm; extra large above (makers differ); too small reads high: about 5 mmHg if a large cuff was needed, about 20 if extra large (AHA via AAFP).
 *  WEIGHTS    ideal (predicted) weight: men 50 + 0.91 x (cm - 152.4), women 45.5 + 0.91 x (cm - 152.4); 6 mL/kg, range 4-8 [L] ards-data.js. Adjusted = ideal + 0.4 x (actual - ideal) [S].
 *             Start values: woman 165 cm, 130 kg: ideal 57.0, adjusted 86.2, breath 342 mL. Quiz: man 178 cm: 73.3 kg x 6 = 440 mL; 150 kg x 6 = 900 mL.
 *  DRUGS      [S] rocuronium, cisatracurium: ideal; succinylcholine: actual; fentanyl, propofol start: lean weight; vancomycin start: actual, then levels; heparin drip: adjusted preferred or actual with a cap; aminoglycoside: adjusted, but actual when below ideal (SUNY Downstate) (table and reviews: PMC6977225, ClinCalc, Velissaris). Sources differ for propofol drips. Pressors: non-weight or ideal/adjusted for the start (2021 review).
 *             [T] rocuronium by actual weight when below ideal: searched, no source found.
 *             [T] treatment-dose enoxaparin by actual weight.
 *  SURGERY    [S] HR staying over 120 (AAST: over 110) = leak alarm, normal scan does not rule it out; HR is often up without a leak too. Vomiting is the main risk for thiamine lack (90% of 84 cases), glucose without thiamine 18% (review). NG tube holes after sleeve and bypass: case reports; pig studies saw no staple damage. Marginal ulcer and NSAID: [T] avoid. Internal hernia: normal CT does not rule it out (AAST).
 * PATIENTS (fictional), quiz only: Mr. D, Ms. F, Mrs. C, Mr. L, Ms. N.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', ARDS = '../pulmonary/ards.html#vent', PI = '../skills/skin-pressure-injury.html', SLEEP = 'sleep-disruption.html#care', NG = '../skills/ng-tube-feeding.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '13. Obesity' }],
    end: 'Done with this lesson?',
    next: { pre: 'Next', label: 'Multisystem list', href: LIST },
    endLinks: [{ label: 'ARDS', href: '../pulmonary/ards.html', icon: 'lungs' }]
  };
  D.page = {
    title: 'Obesity related complications',
    lead: 'A person first. Then the right position, the right size, the right weight.',
    eyebrow: 'CCRN test plan · Multisystem 13',
    format: { type: 'quick', min: 8 },
    hero: ['#12344d', '#0b7285', '#66d9c0'],
    chips: ['Head up', 'Breath by height', 'Right cuff'],
    sections: [
      { id: 'body', nav: 'Body', title: 'Key picture: head to toe', components: ['hatabs', 'homap', 'icpick@after', 'icpick@words'] },
      { id: 'weight', nav: 'Weight', title: 'Which weight do I use?', components: ['howt'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.hatabs = { tabs: [{ label: 'In bed', icon: 'bed', show: ['homap'] }, { label: 'After surgery', icon: 'scalpel', show: ['icpick@after'] }, { label: 'Respect', icon: 'heart', show: ['icpick@words'] }] };
  D.homap = { art: 'ramp', alt: 'Person resting in bed with head and chest raised', cols: 4, items: [
    { label: 'Lungs', x: 146, y: 84, sev: 'critical', head: 'Lungs: the belly pushes up', rows: [['lungs', 'Flat', 'the lung bases close. <b>SpO₂ falls in a minute or two.</b>'], ['bed', 'Do', '<b>sit him up, or tilt the whole bed head-up.</b> On the vent he often needs more PEEP, per order.', 'do']] },
    { label: 'Airway', x: 100, y: 88, sev: 'critical', head: 'Airway and sleep', rows: [['bed', 'Before a tube', '<b>ramp: ear level with the breastbone notch.</b> CPAP or BiPAP first, video scope, best person.', 'do'], ['waves', 'CO₂ high awake', 'over 45 with obesity: his drive to breathe may be weak. <b>Opioids and sedatives: small doses, watch CO₂.</b>'], ['hotube', 'CPAP at home?', 'use it here, for naps too. <a href="' + SLEEP + '">Sleep apnea</a>', 'do']] },
    { label: 'Heart', x: 172, y: 104, sev: 'severe', head: 'Heart: signs hide', rows: [['heart', 'Risk', 'high BP, AF, heart failure.'], ['flask', 'Trap', '<b>BNP can read low</b> even in heart failure. Heart sounds are faint: go by weight, breath, echo.', 'nv']] },
    { label: 'Clots', x: 268, y: 138, sev: 'severe', head: 'Clots: higher risk', rows: [['syringe', 'Ask', '“Is the dose enough?” BMI 40 or more: often <b>enoxaparin 40 mg twice a day,</b> per order and kidneys.', 'do'], ['legs', 'Do', 'leg sleeves that fit. Out of bed early.', 'do']] },
    { label: 'Skin', x: 204, y: 124, sev: 'severe', head: 'Skin: lift every fold', rows: [['hofold', 'Look', '<b>under breasts, belly, groin, neck, back.</b> Red, wet, smell? Dry it, call. No thick towels in folds.', 'do'], ['hotube', 'Tubes', '<b>pull lines out of the folds.</b> They press a wound. <a href="' + PI + '">Skin check</a>', 'nv'], ['bandage', 'Wounds', 'heal slowly, can open. New fluid from a cut: call.']] },
    { label: 'Cuff', x: 136, y: 118, sev: 'severe', head: 'BP cuff: measure the arm', rows: [['hocuff', 'Rule', '<b>too small reads too high,</b> by 5 to 20. Arm 35–44 cm: large. Bigger: extra large. Follow the marks on the cuff.', 'do'], ['info', 'Cone-shaped arm', 'forearm with a cuff that fits. Same place each time. On drips: ask about an arterial line.']] },
    { label: 'Lines', x: 64, y: 86, sev: 'moderate', head: 'Lines: hard to find, easy to lose', rows: [['search', 'Do', '<b>ultrasound, longer catheter.</b> Short ones slip out and leak into the tissue.', 'do'], ['hoban', 'Groin line', 'warm, wet fold: more infection. Ask for another place.', 'nv']] },
    { label: 'Moving', x: 316, y: 176, sev: 'severe', head: 'Moving: machines, not muscles', rows: [['holift', 'Check first', '<b>the weight limit</b> of bed, lift, chair, toilet, CT table.', 'do'], ['hand', 'Do', 'lift or air mattress, enough people, tell him each step. <b>Early walking is still the goal.</b>', 'do']] }
  ] };
  D.howt = { start: { sex: 'f', cm: 165, kg: 130 }, drugs: [
    { label: 'Vent breath', use: 'i', always: true, text: '<b>height decides, not the scale.</b> Range 4–8 mL/kg. <a href="' + ARDS + '">ARDS lab</a>' },
    { label: 'Rocuronium', use: 'i', text: 'and cisatracurium. By actual weight it lasts <b>far too long.</b>' },
    { label: 'Heparin drip', use: 'a', text: 'many protocols, or actual weight with a <b>top limit.</b> Then aPTT or anti-Xa steers it.' },
    { label: 'Gentamicin', use: 'a', text: 'the first dose. Then levels and kidneys.' },
    { label: 'Succinyl­choline', use: 't', text: 'one of the few by the scale. The order sets the dose.' },
    { label: 'Vancomycin', use: 't', text: 'the first dose, often with a <b>top limit.</b> Then levels.' }
  ], light: '<b>This person weighs less than ideal: use the actual weight.</b> Only the vent breath stays with ideal.', note: 'Adjusted = ideal + 40% of the extra weight. Fentanyl, propofol: start low. Pressors: by MAP. <b>Which weight is in your pump?</b> Ask pharmacy.' };
  D.after = { cols: 3, items: [
    { label: 'Fast HR', icon: 'pulse', sev: 'critical', rows: [['pulse', 'Rule', '<b>HR stays over 120 after weight-loss surgery: think leak until the surgeon says no.</b> Fever and belly pain may come late.'], ['warn', 'Trap', 'a normal CT does not rule it out. Bleeding and lung clot do the same.', 'nv'], ['phone', 'Do', 'call the surgeon now. NPO.', 'do']] },
    { label: 'Vomiting', icon: 'gi', sev: 'critical', rows: [['brain', 'Danger', 'weeks of vomiting use up <b>vitamin B1.</b> Then confusion, jerky eyes, unsteady walk.'], ['syringe', 'Do', '<b>thiamine IV before or with any sugar drip.</b> Don’t wait for the lab.', 'do']] },
    { label: 'NG tube', icon: 'hotube', sev: 'critical', rows: [['hoban', 'Rule', '<b>never blind.</b> The pouch is small and stitched: the tube can go through.', 'nv'], ['phone', 'Do', 'ask the surgeon: under X-ray or scope. Old surgery counts too. <a href="' + NG + '">NG tubes</a>', 'do']] },
    { label: 'Late belly pain', icon: 'warn', sev: 'severe', rows: [['warn', 'Think', 'after a bypass, even years later: <b>bowel trapped inside.</b> Pain comes and goes, then dead bowel.'], ['phone', 'Do', 'surgeon early. A normal CT does not rule it out.', 'do']] },
    { label: 'Pills', icon: 'hopill', sev: 'moderate', rows: [['hoban', 'Avoid', '<b>ibuprofen, ketorolac:</b> ulcer at the new join.', 'nv'], ['hopill', 'Ask', 'pharmacy about slow-release and large pills. Vitamins for life.', 'do']] }
  ] };
  D.words = { cols: 3, items: [
    { label: 'Words', icon: 'hotalk', sev: 'normal', rows: [['check', 'Say', '“<b>a person with obesity</b>”, “higher weight”. Ask: “Which words do you like?”', 'do'], ['hoban', 'Not', 'jokes, sighs, “we need four people for <i>this one</i>”.', 'nv']] },
    { label: 'Fair care', icon: 'search', sev: 'info', rows: [['search', 'Trap', '<b>don’t blame weight for every symptom.</b> Same work-up as for anyone.', 'nv'], ['hotalk', 'Pain', 'ask, believe, treat. Then watch the breathing.', 'do']] },
    { label: 'Comfort', icon: 'heart', sev: 'normal', rows: [['heart', 'Do', '<b>gown, bed, chair and toilet that fit,</b> ready before he comes. Close the curtain.', 'do'], ['hand', 'Skin care', 'ask first. Talk to him, not over him.', 'do']] }
  ] };

  var TP = { ob: 'Obesity related complications', ev: 'Evaluate patient’s response to interventions', med: 'medications (e.g., safe administration, monitoring, polypharmacy)', em: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['13. ' + TP.ob] }, { label: 'Nursing actions', icon: 'check', items: [TP.em] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.med] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Breath size', plan: [TP.ob], q: 'Mr. D has ARDS. He is 178 cm (5 ft 10 in) tall and weighs 150 kg. His ideal (predicted) weight is 73 kg. Which tidal volume fits 6 mL/kg?',
      options: ['300 mL', '660 mL', '900 mL', '440 mL'], answer: 3, why: '6 × 73.3 = 440 mL. His lungs fit his height, not his weight. 900 mL (6 × 150) would tear them.' },
    { tag: 'Day two', plan: [TP.ob, TP.em], q: 'Ms. F had a gastric bypass 2 days ago. HR has been 126–132 for 3 hours. Temperature 37.4 °C (99.3 °F), mild belly pain, SpO₂ 95%. What should the nurse do?',
      options: ['Call the surgeon and say that a leak is possible', 'Give ketorolac for the pain and check again in 4 hours', 'Slide in an NG tube to rest the pouch', 'Give metoprolol to slow the heart'], answer: 0, why: 'A fast HR that stays can be the first sign of a leak, before fever or strong pain. Ketorolac and a blind NG tube can harm her. Slowing the HR hides the sign.' },
    { tag: 'SpO₂ falls', plan: [TP.ob, TP.ev], q: 'Mrs. C, BMI 52, lies flat for a line dressing. SpO₂ falls from 95% to 84% in 2 minutes. She breathes fast. What is the best first step?',
      options: ['Finish quickly, since it takes only 3 more minutes', 'Give a small dose of midazolam', 'Raise her head and chest', 'Send a BNP'], answer: 2, why: 'Flat, her belly pushes the lungs shut. Sit her up first, then add oxygen or CPAP per order and look for other causes. A sedative takes away more breath.' },
    { tag: 'Six weeks of vomiting', plan: [TP.ob, TP.med], q: 'Mr. L had a sleeve gastrectomy 6 weeks ago and has vomited for 3 weeks. He is confused, his eyes jerk, and his walk is unsteady. The order says dextrose 5% IV. What should the nurse ask for?',
      options: ['Potassium after the dextrose', 'Thiamine IV before the dextrose', 'Lorazepam for alcohol withdrawal', 'An NG tube at the bedside'], answer: 1, why: 'Confusion, eye jerks and unsteady walk after weeks of vomiting point to lack of vitamin B1. Sugar without thiamine can make the brain damage worse.' },
    { tag: 'High BP?', plan: [TP.ob, TP.ev], q: 'Ms. N’s arm measures 42 cm around. A regular adult cuff shows 172/98. She has no symptoms, and her BP was 138/82 this morning with a large cuff. What comes first?',
      options: ['Give hydralazine IV', 'Start a nicardipine drip per protocol', 'Lower the alarm limit', 'Measure again with a large cuff'], answer: 3, why: 'A cuff that is too small reads too high. Check the number with the right size before you treat it.' }
  ];
  D.refs = {
    list: [
      'De Jong A, et al. How to ventilate obese patients in the ICU. Intensive Care Med. 2020. doi:10.1007/s00134-020-06286-x. PMID 33095284.',
      'Rabec C, Janssens JP, Murphy PB. Ventilation in the obese: physiological insights and management. Eur Respir Rev. 2025;34(176):240190. doi:10.1183/16000617.0190-2024.',
      'Erstad BL, Barletta JF. Drug dosing in the critically ill obese patient: a focus on sedation, analgesia, and delirium. Crit Care. 2020. doi:10.1186/s13054-020-03040-z. PMC7282067.',
      'Drug dosing in the critically ill obese patient: a focus on medications for hemodynamic support and prophylaxis. Crit Care. 2021. doi:10.1186/s13054-021-03495-8. PMC7901103.',
      'ClinCalc. Drug dosing in obesity reference table. clincalc.com.',
      'SUNY Downstate. Aminoglycoside dosing guidelines. downstate.edu.',
      'New AHA recommendations for blood pressure measurement. Am Fam Physician. 2005 Oct 1. aafp.org.',
      'Vanderbilt University Medical Center. Surgical ICU VTE prophylaxis guideline. vumc.org.',
      'American Nurse. Obesity, skin issues, and skinfold management. myamericannurse.com.',
      'American Association for the Surgery of Trauma. Complications following bariatric surgery. aast.org.',
      'Wernicke encephalopathy after bariatric surgery: a systematic review. PMID 18948797.',
      'Less is more: nasogastric tube perforation in a patient with prior Roux-en-Y gastric bypass. PMC12714115.',
      'US Department of Veterans Affairs. Destigmatizing language for weight. design.va.gov.',
      'UConn Rudd Center. Patient-centered language handout.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries only, no source in full. The breath formula matches our ARDS page. Sources differ on heparin and propofol weights, on the HR limit for a leak (110 or 120) and on the ramp: it helps oxygen, but one ICU trial had a worse view of the cords. HR is often high without a leak too. A blind NG tube: case reports of harm, little other proof. Common teaching without a source opened: rocuronium by actual weight in a very light person, ear to breastbone notch, forearm BP, line tips, NSAIDs, trapped bowel. The 2023 book was not opened.',
    disclaimer: 'For education only. Patients are fictional. Follow orders, pharmacy and hospital protocols.'
  };
  window.SHOCK_DATA = D;
})();
