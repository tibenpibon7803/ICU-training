/*!
 * nutrition-data.js — content for the QUICK lesson modules/gastrointestinal/malnutrition.html (test plan I.C.3h).
 * Original wording and drawings for ICU Training. Components: assets/gi/nutrition.js (format notes at its top).
 *
 * NUMBERS AND WHERE THEY COME FROM   [F] full text read   [S] search summary or abstract only   [T] usual teaching, no single source; confirm with the owner
 *  - Muscle loss about 2% a day in the first ICU week; weakness in about half of patients studied (48%): Fazzini 2023, Crit Care [S]. After day 7 the curve is a sketch.
 *  - Fuel tank level: a sketch, not a measurement. Days when the four signs light up: teaching sketch [T]
 *  - GLIM (Cederholm 2019; update 2025), own words [S]: one body sign (weight loss over 5% in 6 months; BMI under 20, or under 22 from age 70; low muscle)
 *    + one cause (eating half or less for more than a week, poor absorption, or inflammation/disease)
 *  - NRS-2002: 3 or more = at risk, 5 or more = high. mNUTRIC: 5 or more of 9 = high [S]. ESPEN 2023: more than 48 h in ICU = at risk [S]
 *  - Albumin and prealbumin show inflammation, not nutrition: ASPEN position, Evans 2021 [S]
 *  - Absorption sites: duodenum iron, calcium, folate; terminal ileum B12 and bile salts: StatPearls [S]. Stomach acid and intrinsic factor for B12; pancreas enzymes and bile for fat and A, D, E, K [T]
 *  - B12 stores in the liver last years [S]. Short bowel: under 200 cm left; under about 100 cm with no colon often long-term PN: Merck Manual [S]
 *  - Celiac: gluten damages the first part of the small bowel; iron deficiency is a common sign [T]. Enzyme capsules with meals [T]
 *  - Goals: 12-25 kcal/kg/day in the first 7-10 days, protein 1.2-2.0 g/kg/day: ASPEN 2022 (Compher) [S]. ESPEN 2023: build up over days, protein about 1.3 g/kg/day [S]
 *  - More protein (2.2 g/kg or more) did not help and may harm in kidney injury (subgroup): EFFORT Protein, Lancet 2023 [S]
 *  - Tube first; PN considered when tube feeding fails or falls short after about 3 days (guidelines differ, sooner if malnourished) [S]
 *  - Propofol 1.1 kcal/mL (same as other pages). 20 mL/h x 24 x 1.1 = 528 kcal
 *  - TPN filter: one 1.2-micron filter for all PN; the older 0.22 only for bags with no fat: ASPEN, Worthington 2021 [S]
 *  - TPN tubing + filter new every 24 h, bag hangs 24 h at most [S]; dedicated lumen, no draws from it: same as the central line page
 *  - Bag gone: D10W at the same rate per order [S], check glucose in about 30 min (same as the hyperglycemia page). Trials in stable adults: a sudden stop is often tolerated [S]; insulin raises the risk.
 *  - Glucose under 70 on an insulin drip: stop it, dextrose per protocol, recheck in 15 min: same as the insulin drip, diabetes and hyperglycemia pages
 *  - Triglycerides: ASPEN hold or cut lipids above 400 mg/dL; ESPEN ICU limit about 500 [S]
 *  - Refeeding: phosphate under 2.0 mg/dL or down more than 0.5, thiamine often 100 mg first, labs daily or every 12 h: same as the feeding tube page
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', NGT = '../skills/ng-tube-feeding.html', CVC = '../skills/central-line-care.html';
  var TP = { mal: 'Malnutrition and malabsorption', pn: 'enteral and parenteral nutrition', fs: 'feeding and supplementation', el: 'Manage patient fluid and electrolyte balance', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };

  D.backnav = {
    back: { label: 'Gastrointestinal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: LIST }, { label: '3h. Malnutrition' }],
    end: 'Done with malnutrition?',
    next: { pre: 'Next', label: 'Pancreatitis', href: 'pancreatitis.html' },
    endLinks: [{ label: 'Related: Feeding tubes', href: NGT, icon: 'nufork' }]
  };
  D.page = {
    title: 'Malnutrition and Malabsorption',
    lead: 'The tank empties fast in the ICU. Fill it, safely.',
    eyebrow: 'CCRN test plan · Gastrointestinal 3h',
    format: { type: 'quick', min: 8 },
    hero: ['#2b160b', '#8a4b14', '#6a9f3b'],
    chips: ['Muscle goes first', 'Gut works? Use it'],
    sections: [
      { id: 'tank', nav: 'Tank', title: 'A tank that empties', components: ['nutank'] },
      { id: 'risk', nav: 'At risk?', title: 'Who is at risk?', components: ['nurisk'] },
      { id: 'map', nav: 'Gut map', title: 'Sick part, missing vitamin', components: ['numap'] },
      { id: 'route', nav: 'Feed', title: 'Feed: how and how much', components: ['ngtabs', 'ngdecide', 'nugoal', 'ngrefeed'] },
      { id: 'bag', nav: 'TPN bag', title: 'TPN bag: eight checks', components: ['nubag'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'quiz', nav: 'Quiz', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };
  D.ngtabs = { tabs: [{ label: 'Tube or TPN?', icon: 'nugut', show: ['ngdecide'] }, { label: 'How much?', icon: 'nuscale', show: ['nugoal'] }, { label: 'Refeeding', icon: 'bolt', show: ['ngrefeed'] }] };

  /* ---------- 1) tank ---------- */
  D.nutank = { max: 14, start: 3, signs: [
    { icon: 'numuscle', label: 'Muscle shrinks', from: 1 }, { icon: 'virus', label: 'More infections', from: 5 }, { icon: 'lungs', label: 'Slow to leave the vent', from: 7 }, { icon: 'bandage', label: 'Wounds stay open', from: 8 }],
  stages: [
    { to: 0, sev: 'normal', name: 'Day 0', text: 'Weigh, ask about eating, call the dietitian.' },
    { to: 2, sev: 'moderate', name: 'Muscle is already going', text: 'Stress burns muscle for fuel. Start a tube feed <b>within 24 to 48 hours</b> if the gut works and blood pressure is steady.' },
    { to: 7, sev: 'severe', name: 'About 2% of muscle gone each day', text: 'Breathing muscles too. Count what was <b>really given</b>, not what was ordered.' },
    { to: 14, sev: 'critical', name: 'Running on empty', text: 'Weak cough, slow weaning, skin that breaks. <b>No plan yet? Say so on rounds.</b>' }
  ], note: 'A sketch. Food slows the loss but can’t stop it. <b>Moving the patient</b> helps too.' };

  /* ---------- 2) risk ---------- */
  D.nurisk = { ask: 'Tap what your patient has.', a: { label: 'A body sign' }, b: { label: 'A cause' }, items: [
    { label: 'Lost 12 lb of 150 lb in 3 months', kind: 'a', why: '<b>8% gone.</b> Over 5% in 6 months counts.' },
    { label: 'Ate half his meals for 2 weeks', kind: 'b', why: '<b>Half or less for over a week</b> counts.' },
    { label: 'Thin temples, bony shoulders', kind: 'a', why: '<b>Low muscle.</b> Look at temples, collarbones, thighs.' },
    { label: 'Sepsis or major trauma', kind: 'b', why: '<b>Inflammation burns muscle.</b>' },
    { label: 'BMI 18', kind: 'a', why: '<b>Under 20</b> counts, or under 22 from age 70.' },
    { label: 'Short gut or chronic diarrhea', kind: 'b', why: '<b>Food goes in but not through the wall.</b>' },
    { label: 'Albumin 2.1, prealbumin 9', kind: 'x', why: '<b>Not a food test.</b> Both drop when the body is inflamed or full of fluid. They don’t show who is starving.' },
    { label: 'BMI 34, no food for 8 days', kind: 'b', why: '<b>A big body can starve too.</b> Fat hides lost muscle.' }
  ], say: { none: '<b>One body sign + one cause</b> = malnutrition is likely.', a: 'A body sign. Now look for a cause.', b: 'A cause. Now look at the body.', both: '<b>Both boxes: likely malnourished.</b> Dietitian today, and watch for refeeding.' },
  note: '<b>In the ICU over 48 hours = at risk.</b> Charts you may see: NRS-2002 (3 or more = at risk), mNUTRIC (5 or more = high risk). The dietitian or provider makes the diagnosis.' };

  /* ---------- 3) gut map ---------- */
  D.numap = { start: 4, parts: [
    { id: 'stomach', label: 'Stomach', x: 200, y: 92, lose: 'B12, iron', sign: 'Tired, pale, numb feet.', think: 'Stomach removed, gastric bypass.', act: 'B12 for life, often as a shot, per order.' },
    { id: 'bile', label: 'Bile', x: 92, y: 60, lose: 'Fat, vitamins A, D, E, K', sign: '<b>Greasy, pale stool that floats.</b> Easy bleeding (K).', think: 'Blocked duct, liver disease.', act: 'Watch INR. Vitamin K per order.' },
    { id: 'pancreas', label: 'Pancreas', x: 196, y: 158, lose: 'Fat, A, D, E, K, protein', sign: '<b>Greasy stool</b>, weight loss, high glucose.', think: 'Chronic pancreatitis, cystic fibrosis.', act: 'Enzymes <b>with</b> food, not after.' },
    { id: 'duod', label: 'Duodenum', x: 108, y: 158, lose: 'Iron, calcium, folate', sign: 'Pale, spoon nails, cramps.', think: '<b>Celiac disease</b> hits here first. Bypass surgery.', act: 'Celiac: no gluten. Check pills and formula too.' },
    { id: 'ileum', label: 'End of ileum', x: 94, y: 281, lose: 'B12, bile salts', sign: '<b>Numb feet, sore smooth tongue</b>, big red cells. Watery stool.', think: 'Crohn’s, ileum cut out. Stores can last years.', act: 'Ask about old bowel surgery. B12 per order.' },
    { id: 'short', label: 'Short gut', x: 180, y: 226, lose: 'Water, salt, Mg, almost everything', sign: '<b>Liters of stool</b>, thirst, cramps, low Mg.', think: 'Under 200 cm of small bowel left.', act: 'Strict I&O, replace losses. Often TPN, at least at first.' }
  ], note: '<b>Vitamin K is the quick one:</b> no fat uptake + antibiotics + no food = INR climbs. Zinc is lost with diarrhea: slow wounds, rash, no taste.' };

  /* ---------- 4) feed ---------- */
  D.ngdecide = { title: 'Gut works? Use it.', a: { label: 'Tube feed', icon: 'nufork' }, b: { label: 'TPN', icon: 'nubag' }, items: [
    { cue: 'Day 2 on the vent. Soft belly, <b>no bowel sounds</b>.', ans: 'a', why: 'You don’t need bowel sounds to start. Soft belly, steady BP: go.' },
    { cue: 'Bowel leak after surgery. Tube feeding makes the leak pour. <b>Already thin.</b>', ans: 'b', why: 'The gut can’t be used, and he has no reserve. TPN early.' },
    { cue: 'Acute pancreatitis, day 2. Can’t eat. Belly sore, no vomiting.', ans: 'a', why: 'Tube feeding is safer for the gut than TPN here, stomach or beyond.' },
    { cue: 'Norepinephrine is low and <b>stable</b>. Lactate normal.', ans: 'a', why: 'Start low and slow per order. Climbing pressors or lactate: wait.' },
    { cue: '<b>50 cm</b> of small bowel left. 4 L of stool a day.', ans: 'b', why: 'Too little gut to live on. A small tube feed may join later to train it.' }
  ], done: '<b>TPN is for a gut that can’t be used,</b> or when tube feeding still falls short after about 3 days or more. Sooner if already malnourished. Guidelines differ: the team decides.' };
  D.nugoal = { min: 40, max: 130, start: 70, kcal: [12, 25], prot: [1.2, 2], prop: { max: 40, start: 20 },
    text: '<b>Start low, build up over days.</b> Too many calories early: high glucose, more CO₂ to breathe off, a fatty liver.',
    note: 'US range for the first 7 to 10 days (ASPEN 2022). Europe (ESPEN 2023): protein about 1.3 g/kg. <b>2.2 g/kg or more</b> did not help, and may harm sick kidneys. Obesity, kidneys or burns change the math. <b>The dietitian sets the goal.</b>' };
  D.ngrefeed = { title: 'Starved, then fed too fast', states: [
    { id: 'starve', label: 'Not eating', sev: 'moderate', levels: [.75, .75, .75], text: '<b>The labs can look normal.</b> But the stores are empty.' },
    { id: 'feed', label: 'Fed too fast', sev: 'critical', levels: [.25, .25, .5], text: '<b>Sugar brings insulin. Phosphate, K⁺ and Mg rush into the cells.</b> Weak breathing, bad rhythms, heart failure. Tube feed, TPN or just D5: all can do it.' },
    { id: 'plan', label: 'The safe way', sev: 'normal', levels: [.75, .75, .75], text: '<b>Labs first. Thiamine before sugar. Start low. Labs often.</b> Phosphate drops? Call.' }
  ], note: '<b>Call for phosphate under 2.0 mg/dL, or down more than 0.5.</b> Thiamine often 100 mg first, per order. Labs at least daily in week one; every 12 hours for 3 days if high risk. More: <a href="' + NGT + '#refeed">feeding tube skill</a>.' };

  /* ---------- 5) TPN bag ---------- */
  D.nubag = { spots: [
    { icon: 'nubag', label: 'The bag', x: 93, y: 40, text: '<b>Two nurses check it against today’s order.</b> Out of the fridge early. Cracked oil layer, bits or leaks? Don’t hang it. <b>Gone after 24 hours.</b>' },
    { icon: 'pump', label: 'Rate', x: 44, y: 168, sev: 'severe', text: '<b>Behind? Never speed up.</b> Don’t stop it suddenly either.' },
    { icon: 'clock', label: 'Tubing', x: 70, y: 226, text: '<b>New tubing and filter every 24 hours,</b> with each new bag. Label it.' },
    { icon: 'nufilter', label: 'Filter', x: 137, y: 198, text: '<b>1.2 micron, for any TPN.</b> The old 0.22 clogs with fat: only for bags with no fat. Alarm? Change the filter. <b>Never run without one.</b>' },
    { icon: 'pipes', label: 'Own lumen', x: 304, y: 180, sev: 'severe', text: '<b>Only TPN in that lumen.</b> No drugs, no blood, no lab draws. Glucose drawn there reads falsely high.' },
    { icon: 'thermo', label: 'Site', x: 304, y: 108, sev: 'severe', text: '<b>TPN feeds germs too.</b> Scrub the hub, dry clean dressing. Fever or chills: think line first. <a href="' + CVC + '">Central line care</a>' },
    { icon: 'flask', label: 'Labs', x: 272, y: 52, text: '<b>Glucose</b> on schedule, at least every 4 h for the first 2 days. K⁺, Mg, phosphate daily at first. <b>Triglycerides over 400: call,</b> the fat is often cut or held (limits vary).' },
    { icon: 'drop', label: 'Liver', x: 250, y: 166, text: '<b>Bilirubin and liver tests creep up</b> after weeks. Even a trickle of tube feed helps. Overfeeding makes it worse.' }
  ], note: '<b>Bag empty, no new one?</b> Call. Usual bridge: <b>D10W at the same rate, per order</b>, glucose in about 30 minutes. Many stable patients cope with a sudden stop, but <b>insulin on board</b> makes it dangerous.' };

  /* ---------- 6) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'drop', label: 'TPN stopped, insulin didn’t', when: 'line pulled, bag empty', sev: 'critical', signs: ['Sweaty, confused, or just sleepy. <b>On sedation: no sign at all</b>'], do: ['<b>Glucose now.</b> Under 70? <b>Stop the insulin drip</b>, give dextrose per protocol, recheck in 15 minutes. Then D10W per order', '<b>Say:</b> “TPN has been off for 40 minutes with insulin running. Glucose is 58. I stopped the drip and I am giving dextrose. I need D10 and new insulin orders.”'] },
    { icon: 'bolt', label: 'Weak and twitchy after feeding starts', when: 'day 1 to 5', sev: 'critical', signs: ['Phosphate falls, short runs of VT, weak breaths, new swelling'], do: ['<b>Check phosphate, K⁺, Mg.</b> Expect replacement and a slower feed', '<b>Say:</b> “Phosphate went from 3.1 to 1.4 since we started feeds. I think it is refeeding.”'] },
    { icon: 'thermo', label: 'Chills on TPN', when: 'any central line', sev: 'severe', signs: ['Fever, chills, glucose suddenly high', 'BP drifting down'], do: ['<b>Think line infection.</b> Cultures per order, ask what to do with the TPN and the line', '<b>Say:</b> “TPN day 6, 102.4 with chills, glucose jumped to 280. I am worried about the line.”'] }
  ] };

  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Gastrointestinal', icon: 'gi', items: ['h. ' + TP.mal] }, { label: 'Nursing actions', icon: 'check', items: [TP.pn, TP.fs, TP.el] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Lab trap', plan: [TP.mal],
      q: 'A patient with septic shock has albumin 1.9 g/dL on day 3. He ate well at home and his weight is stable. What does the albumin show?',
      options: ['He was malnourished before he came in', 'He needs an albumin drip to feed him', 'Inflammation and fluid, not poor eating', 'His protein goal should be tripled'], answer: 2,
      why: 'Albumin falls quickly with inflammation, leaky vessels and fluid. Use weight, muscle and intake to judge nutrition.' },
    { tag: 'Missing part', plan: [TP.mal],
      q: 'A patient had the end of her ileum removed 6 years ago. She has numb feet, a smooth sore tongue and large red cells. Which one is MOST likely low?',
      options: ['Vitamin B12', 'Iron', 'Vitamin K', 'Calcium'], answer: 0,
      why: 'B12 is taken up only at the end of the ileum. The liver stores it, so the problem can show years later. Low iron gives small red cells.' },
    { tag: 'Bag is empty', plan: [TP.pn, TP.emerg],
      q: 'The TPN bag runs dry at 03:00. The next one comes in 3 hours. The patient has insulin in his treatment plan. What do you do FIRST?',
      options: ['Lock the lumen and wait for the new bag', 'Hang normal saline at the same rate', 'Double the rate when the new bag comes', 'Call, and hang D10W at that rate per order'], answer: 3,
      why: 'Insulin is still working while the sugar has stopped. D10W is the usual bridge, with glucose checks. Saline has no sugar. Never catch up by running TPN faster.' },
    { tag: 'Refeeding', plan: [TP.el, TP.mal],
      q: 'A patient who barely ate for 2 weeks starts tube feeding. Next day phosphate is 1.5 mg/dL, down from 3.2, and he breathes in shallow, weak breaths. Best action?',
      options: ['Go on, since a drop is normal with feeding', 'Call now: replace phosphate and slow the feed', 'Change from tube feeding to TPN today', 'Give a bolus of dextrose for more energy'], answer: 1,
      why: 'This is refeeding syndrome. Low phosphate weakens the breathing muscles. TPN or dextrose brings more sugar and more insulin, and makes it worse.' },
    { tag: 'Which route?', plan: [TP.pn, TP.fs],
      q: 'Which patient is the BEST candidate for TPN?',
      options: ['On the vent, soft belly, no bowel sounds', 'Bowel leak with high output, losing weight', 'Pancreatitis, hungry, mild nausea', 'Stroke, cannot swallow, stomach is fine'], answer: 1,
      why: 'His gut can’t be used and he has no reserve. In the other three the gut works, so food goes through the gut.' }
  ];

  D.refs = {
    list: [
      'Compher C, et al. Guidelines for the provision of nutrition support therapy in the adult critically ill patient: the American Society for Parenteral and Enteral Nutrition. JPEN J Parenter Enteral Nutr. 2022;46(1):12-41. doi:10.1002/jpen.2267',
      'Singer P, et al. ESPEN practical and partially revised guideline: clinical nutrition in the intensive care unit. Clin Nutr. 2023;42(9):1671-1689. doi:10.1016/j.clnu.2023.07.011',
      'Heyland DK, et al. The effect of higher protein dosing in critically ill patients with high nutritional risk (EFFORT Protein). Lancet. 2023;401(10376):568-576. doi:10.1016/S0140-6736(22)02469-2',
      'Cederholm T, et al. GLIM criteria for the diagnosis of malnutrition: a consensus report from the global clinical nutrition community. 2019. Five-year update 2025: PMCID PMC12053077.',
      'Evans DC, et al. The use of visceral proteins as nutrition markers: an ASPEN position paper. Nutr Clin Pract. 2021;36(1):22-28.',
      'Fazzini B, et al. The rate and assessment of muscle wasting during critical illness: a systematic review and meta-analysis. Crit Care. 2023. doi:10.1186/s13054-022-04253-0',
      'Worthington P, et al. Update on the use of filters for parenteral nutrition: an ASPEN position paper. Nutr Clin Pract. 2021;36(1):29-39. doi:10.1002/ncp.10587',
      'Mirtallo JM, et al. Lipid injectable emulsions: ASPEN recommendations. Nutr Clin Pract. 2020. doi:10.1002/ncp.10496',
      'Merck Manual Professional Version. Short bowel syndrome; Total parenteral nutrition. merckmanuals.com.',
      'Physiology, nutrient absorption. StatPearls. NCBI Bookshelf NBK597379.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts and published summaries of these guidelines, not their full text. The tank, the arm and the days when problems start are sketches. Celiac disease and enzyme advice is usual teaching. D10W for an empty bag is common hospital practice, not a trial result.',
    disclaimer: 'For education and exam review. Follow your hospital’s policy and your provider’s orders. All patients are fictional.'
  };
  window.SHOCK_DATA = D;
})();
