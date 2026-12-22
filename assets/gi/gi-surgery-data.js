/*
 * GI surgeries — QUICK-format lesson (Gastrointestinal 3e). Page data for ShockUI + LessonUI (points, redflags) + AbdUI (assets/skills/abdomen.js: abcolor)
 * + BowelUI (assets/gi/bowel.js: bwop, bwleak; formats at the top of that file).
 *
 * SOURCES. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. NOTHING was read in full text for this page.
 *  PANCREAS
 *  [S] Bassi 2017 (ISGPS 2016 update): any drain volume on or after day 3 with amylase > 3 x the upper limit of normal SERUM amylase; a fistula only if it also matters clinically (else "biochemical leak").
 *  [S] Wente 2007 (delayed emptying): NG needed 4-7 days, or put back after day 3, or no solid food by day 7 (grade A and up); 10-45% after a Whipple (review).
 *  [S] Wente 2007 (bleeding): early = within 24 h, late = after 24 h. Bleeding after day 6 more often fatal, above all with a fistula (PMC1933568, excerpt). Sentinel bleed = small bleed in drain or gut before a large one;
 *      in 14 of 20 artery-stump aneurysms (PMC6887902); one case: collapse about 2 h later. Usually treated by catheter; CT angiography at once.
 *  [S] Glucose after pancreas surgery: 140-180 mg/dL is the ICU range quoted (PMC10587023); same as the live page hyperglycemia.html.
 *  LEAK TIMING
 *  [S] Colorectal: danger windows about day 3-5 and day 7-12 (Vanderbilt surgical atlas); 36 patients: HR > 100 in 61%, first on median day 4, fever day 5; rectal study: found on day 7 +/- 3.
 *  [S] Esophagus: usually within 10 days, sometimes weeks; fever or high WBC often first; neck leak shows at the neck wound.
 *  [S] Sleeve: mean day 18 +/- 14 in one group, day 3.9 +/- 2.6 in another; lasting HR > 120, short breath, fever, pain (often left shoulder): look for a leak AND for bleeding, low volume, pneumonia.
 *  ESOPHAGUS
 *  [S] Vanderbilt CVICU one-pager 2023: sign at the bed, team called for any NG movement or replacement; saline flush on their schedule (here: only if ordered). Nursing texts: tube not handled by the nurse. Head up 30-45 degrees.
 *  [S] BiPAP: "some debate" (LITFL); pressure limits quoted differ (one table 15 cmH2O; a letter in CHEST warns above 20; pig and cadaver joins held more); high-flow oxygen: 69 patients, no more leaks. NO trial found that settles BiPAP.   [T] No strong neck extension with a neck join.
 *  [S] Milky chest-tube fluid after feeds start = lymph leak (chyle); more than 500 mL a day in one study.
 *  LIVER  [S] Balzan 50-50: INR > 1.7 + bilirubin > 2.9 mg/dL on day 5; ISGLS: both rising on day 5 or later.   [T] low glucose, low phosphate, confusion; ask for the acetaminophen limit.
 *  BARIATRIC NG  [S] case reports of perforation after sleeve and bypass; a pig study found no harm; no guideline found. NSAIDs: ulcer risk after bypass (AMBOSS; one study, odds 11.5).
 *  PRESSORS, FLUID  [S] observational only: leak odds 2.1 (LekCheck, 1,548 patients), about 3 x (2007, 259 joins); pancreas study: no clear rise. Too much and too little fluid both suspected.
 *  ERAS  [S] society guidelines exist for esophagectomy (Low 2019) and Whipple (Melloul 2020); their single recommendations were NOT read. Early walking, food, less opioid = [T].
 *  Drain and stoma colors: live page abdominal-assessment.html. Bowel: no enema or rectal tube with a low join unless the surgeon orders it: [T], same as abdominal-compartment-syndrome.html.
 *  "Tap the operation" drawings: original schematic sketches, not surgical guides.
 */
(function () {
  'use strict';
  var D = {}, NGT = '../skills/ng-tube-feeding.html', BOW = 'bowel-emergencies.html', EX = '../skills/abdominal-assessment.html';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '3e. GI surgeries' }],
    end: 'Done with GI surgeries?',
    next: { pre: 'Next', label: 'Gastrointestinal list', href: '../../index.html#endo-heme-gi-renal-integ' },
    endLinks: [
      { label: 'Related: Bowel emergencies', href: BOW, icon: 'gi' },
      { label: 'Skill: NG tube and feeding', href: NGT, icon: 'tube' }
    ]
  };

  D.page = {
    title: 'GI Surgeries',
    lead: 'What came out, what was joined, and which leak to fear.',
    eyebrow: 'CCRN test plan · Gastrointestinal 3e',
    format: { type: 'quick', min: 8 },
    hero: ['#2d1210', '#8a3324', '#d9822b'],
    chips: ['Fast heart = leak?', 'Small bleed = big warning', 'Don’t touch that NG'],
    sections: [
      { id: 'op', nav: 'Operation', title: 'The key picture: before and after', components: ['bwop'] },
      { id: 'days', nav: 'Leak days', title: 'Which problem on which day?', sub: 'Slide the day, or tap a problem.', components: ['bwleak'] },
      { id: 'drain', nav: 'Drain', title: 'Read the drain and the stoma', components: ['abcolor'] },
      { id: 'care', nav: 'Care', title: 'Protect the new join', components: ['points'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    sur: 'GI surgeries (e.g., Whipple, esophagectomy, resections)', bow: 'Bowel infarction, obstruction, perforation (e.g., mesenteric ischemia, adhesions)', drains: 'gastrointestinal drains', tubes: 'enteral tubes', post: 'pre- and post-operative care',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Gastrointestinal', icon: 'gi', items: ['e. ' + TP.sur] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.drains, TP.tubes, TP.post] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) operations ---------- */
  D.bwop = { items: [
    { id: 'whipple', label: 'Whipple', out: 'head of the pancreas, duodenum, gallbladder, part of the bile duct, often part of the stomach.', leak: 'the <b>pancreas join</b>. Its juice digests tissue and can eat into an artery.', watch: 'drain color and amylase, glucose, a stomach that won’t empty.', never: 'wave off a <b>small</b> bleed. Don’t strip, pull or flush drains unless ordered.' },
    { id: 'eso', label: 'Esophagectomy', out: 'most of the esophagus. The stomach becomes the new one.', leak: 'the <b>join in chest or neck</b>. Stomach juice in the chest = sepsis.', watch: 'head up 30 to 45°, breathing, neck wound, chest-tube color, new AFib.', never: '<b>move, push or replace the NG.</b> No strong neck extension. No BiPAP unless the surgeon agrees.' },
    { id: 'bowel', label: 'Bowel resection', out: 'the sick piece. Ends are joined, or opened as a stoma.', leak: '<b>stool in the belly</b>. Often starts with only a fast heart.', watch: 'HR, pain, belly, first gas, stoma color.', never: 'give an enema, suppository or rectal tube after a <b>low</b> join, unless the surgeon orders it.' },
    { id: 'bari', label: 'Sleeve, bypass', out: 'most of the stomach (sleeve), or it is bypassed.', leak: 'the <b>staple line or a join</b>. A large belly can hide pain: trust the heart rate.', watch: 'HR over 120 that stays, short breath, left shoulder pain. Clots, sleep apnea.', never: '<b>pass an NG blindly.</b> No NSAIDs unless the surgeon orders them.' },
    { id: 'liver', label: 'Liver resection', out: 'the part with the tumor. The rest must do all the work.', leak: '<b>blood or bile</b> from the raw edge.', watch: 'low glucose, INR and bilirubin on day 5, confusion, urine.', never: 'give acetaminophen or sedatives by habit. Ask for the dose limit.' }
  ] };

  /* ---------- 2) days ---------- */
  D.bwleak = {
    start: 4,
    bands: [
      { id: 'bleed', label: 'Early bleed', from: 0, to: 1, sev: 'critical', text: 'Fast heart, pale, BP down, red drain. <b>A dry drain does not clear it:</b> it can be clotted.' },
      { id: 'leak', label: 'Leak at the join', from: 2, to: 12, peak: [3, 7], sev: 'critical', text: '<b>Fast heart is often first.</b> Then fever, pain, bad drain color. Peak about day 3 to 7. Sleeve leaks can come weeks later.' },
      { id: 'panc', label: 'Pancreas leak', from: 3, to: 14, sev: 'severe', text: 'After a Whipple. <b>Drain amylase over 3 × the normal upper limit for blood, on day 3 or later</b> = juice is leaking. It counts as a fistula if it changes the care. Protect the skin.' },
      { id: 'slow', label: 'Slow stomach', from: 4, to: 14, sev: 'moderate', text: 'After a Whipple, up to about 4 in 10. NG still needed after day 3, or no solid food by day 7. Vomiting: ask for an NG order. <b>Surgeon decides who places it.</b>' },
      { id: 'late', label: 'Late bleed', from: 5, to: 14, sev: 'critical', text: '<b>A little blood in drain, NG or stool can warn of a massive bleed within hours.</b> Call even if it stops: CT angiography, blood ready, often a catheter fix.' }
    ],
    days: [
      { max: 1, text: '<b>Bleeding time.</b> HR, BP, drain, Hgb. Pain relief, deep breaths, first time out of bed.' },
      { max: 2, text: '<b>Swelling and fluid shifts.</b> Urine, weight, oxygen. Heart rate should be coming down.' },
      { max: 7, text: '<b>Leak time.</b> HR going up when it should go down? <b>Think leak first, not only pain or AFib.</b> After a Whipple: drain amylase from day 3, per order.' },
      { max: 14, text: '<b>Not safe yet.</b> Late leaks, abscess, and after a Whipple the late bleed. Watch new fever, new blood, new vomiting.' }
    ],
    note: 'Bars are rough guides. Leaks can come earlier or much later.'
  };

  /* ---------- 3) drain and stoma ---------- */
  D.abcolor = { tabs: [
    { id: 'drain', label: 'Drain', items: [
      { name: 'Pink, clear', color: '#f3a9a0', tag: 'ok', text: '<b>Expected.</b> Paler and less each day.' },
      { name: 'Bright red', color: '#d3202c', tag: 'now', text: '<b>Bleeding.</b> After a Whipple even a little counts.' },
      { name: 'Green, gold', color: '#93a32e', tag: 'now', text: '<b>Bile.</b> Leak at the bile duct, liver edge or upper bowel.' },
      { name: 'Brown', color: '#7b5426', grain: '#4c3110', tag: 'now', text: '<b>Stool.</b> The bowel join leaks.' },
      { name: 'Gray, cloudy', color: '#b9b4a2', tag: 'soon', text: '<b>Pancreas juice or pus.</b> Ask: amylase, culture? With fever or fast heart: now.' },
      { name: 'Milky', color: '#f6f1e2', tag: 'soon', text: '<b>Lymph fluid (chyle)</b>, often after feeds start. Ask about fat-free feeds.' }
    ], foot: '<b>Suddenly zero?</b> Clogged or kinked, until proven otherwise.' },
    { id: 'stoma', label: 'Stoma', items: [
      { name: 'Red, wet', color: '#d9434e', tag: 'ok', text: '<b>Good blood flow.</b> Swelling is normal at first.' },
      { name: 'Dusky', color: '#7d3a63', rim: '#4a1d39', tag: 'now', text: '<b>Too little blood.</b> Loosen a tight ring, surgeon now.' },
      { name: 'Black', color: '#231a1c', rim: '#000', hole: '#5b4a4e', dry: 1, tag: 'now', text: '<b>Dying tissue.</b> Surgeon now.' }
    ], foot: 'Clear pouch, good light. More in <a href="' + EX + '#colors">Abdominal assessment</a>.' }
  ] };

  /* ---------- 4) care ---------- */
  D.points = { items: [
    { icon: 'walk', label: 'Up early', sev: 'normal', text: 'Out of bed as soon as the order allows, often day 1. Hourly deep breaths, clot prevention. This is the heart of a <b>fast-recovery (ERAS) plan</b>.' },
    { icon: 'gi', label: 'Food early', sev: 'normal', text: 'Fast-recovery plans feed sooner and drop tubes sooner. After an esophagectomy, <b>nothing by mouth until the surgeon says so</b>: often a feeding tube in the small bowel.' },
    { icon: 'droplets', label: 'Fluid: not too much', sev: 'moderate', text: '<b>Too much swells the join, too little starves it.</b> Small boluses, then recheck. Weigh daily.' },
    { icon: 'syringe', label: 'Pressor: ask why', sev: 'severe', text: 'Studies link pressors with more leaks, but sick patients need them most. <b>Keep the MAP goal, find the cause:</b> dry, bleeding, or a leak?' },
    { icon: 'drop', label: 'Glucose', sev: 'severe', text: 'After a Whipple it can swing both ways. Usual ICU range <b>140–180 mg/dL</b>, per protocol. Feeds stop? Check the insulin. After liver surgery: watch for low.' },
    { icon: 'tube', label: 'NG slipped?', sev: 'critical', text: 'Esophagus, stomach or bariatric surgery: <b>hands off. Don’t push it back.</b> Tape it where it is, NPO, head up, call the surgeon. Sign over the bed.' }
  ] };

  /* ---------- 5) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'pulse', label: 'HR up on day 3 to 7', when: 'any new join', sev: 'critical', signs: ['Over 100 and climbing, new AFib, fast breathing'], do: ['<b>Say:</b> “Day 5, HR 124, more pain. Could this be a leak?”', 'NPO, lactate, cultures, CT per order'] },
      { icon: 'blood', label: '“Only a little blood”', when: 'Whipple, after day 1', sev: 'critical', signs: ['Red streaks in drain, NG or stool, even if it stops'], do: ['Surgeon now, two large IVs, type and cross', 'Expect CT angiography'] },
      { icon: 'lungs', label: 'Short of breath', when: 'esophagectomy', sev: 'critical', signs: ['Chest pain, crackling skin at the neck, cloudy or green chest-tube fluid'], do: ['Sit up, oxygen, surgeon', 'Not BiPAP first: ask about high-flow or a tube'] },
      { icon: 'brain', label: 'Sleepy, yellow, oozing', when: 'liver resection', sev: 'severe', signs: ['INR over 1.7 and bilirubin over 2.9 on day 5'], do: ['Glucose now, call: the liver may be failing'] }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Tube slipped', plan: [TP.sur, TP.tubes],
      q: 'Day 2 after an esophagectomy. The NG tube has slipped out 8 cm. What should the nurse do?',
      options: ['Push it back to the old mark and tape it', 'Take it out and place a smaller tube', 'Leave it, tape it there, call the surgeon', 'Push in air and listen over the stomach'], answer: 2,
      why: 'The tube runs past the new join. Pushing it blindly can open the stitches. Only the surgical team moves or replaces it.' },
    { tag: 'Leak', plan: [TP.sur, TP.emerg],
      q: 'Day 5 after a colon resection. HR rose from 84 to 122 overnight. Pain is worse, temp 100.8 °F, BP 118/70. What is the BEST action?',
      options: ['Call the surgeon about a possible leak', 'Give the next opioid dose early', 'Ask for a beta blocker for the heart rate', 'Recheck the vital signs in four hours'], answer: 0,
      why: 'A fast heart on days 3 to 7 is often the first sign of a leak. BP can still be normal. Slowing the heart would only hide the warning.' },
    { tag: 'Drain test', plan: [TP.sur, TP.drains],
      q: 'Day 4 after a Whipple. The drain fluid is gray. Which result points MOST to a leak from the pancreas?',
      options: ['Drain fluid glucose of 150 mg/dL', 'Serum lipase at the upper limit', 'Drain volume lower than yesterday', 'Drain amylase 8 × the serum limit'], answer: 3,
      why: 'On day 3 or later, drain amylase more than 3 times the upper limit of normal for serum means pancreas juice is leaking. The volume can be small.' },
    { tag: 'Small bleed', plan: [TP.sur, TP.drains, TP.emerg],
      q: 'Day 9 after a Whipple with a pancreas leak. The drain shows 30 mL of fresh blood, then it clears. HR 92, BP 124/74. What should the nurse do?',
      options: ['Chart it and tell the team at morning rounds', 'Call the surgeon now and get blood ready', 'Flush the drain with saline to keep it open', 'Clamp the drain so that a clot can form'], answer: 1,
      why: 'This can be a sentinel bleed: a small warning before a massive one, from an artery damaged by pancreas juice. Normal vital signs don’t make it safe. A clamp only hides blood.' },
    { tag: 'Bariatric', plan: [TP.sur, TP.emerg],
      q: 'Day 2 after a gastric bypass. HR has stayed at 126 for 3 hours, RR 26. The patient has left shoulder pain, but the belly feels soft. Which thought is BEST?',
      options: ['A soft belly means that a leak is unlikely', 'Shoulder pain comes from lying on one side', 'A leak, a bleed or a lung clot must be ruled out', 'A fast heart is normal after this operation'], answer: 2,
      why: 'In a large body the belly exam can miss a leak. A heart rate over 120 that stays needs an urgent search: leak, bleeding, clot or pneumonia.' }
  ];

  D.refs = {
    list: [
      'Bassi C, et al. The 2016 update of the International Study Group (ISGPS) definition and grading of postoperative pancreatic fistula: 11 years after. Surgery. 2017;161(3):584-591. PMID 28040257.',
      'Wente MN, et al. Delayed gastric emptying (DGE) after pancreatic surgery: a suggested definition by the International Study Group of Pancreatic Surgery (ISGPS). Surgery. 2007. PMID 17981197.',
      'Wente MN, et al. Postpancreatectomy hemorrhage (PPH): an International Study Group of Pancreatic Surgery (ISGPS) definition. Surgery. 2007;142(1):20-25. PMID 17629996.',
      'Systematic review of the incidence, presentation and management of gastroduodenal artery pseudoaneurysm after pancreatic resection. PMCID PMC6887902.',
      'Low DE, et al. Guidelines for perioperative care in esophagectomy: Enhanced Recovery After Surgery (ERAS) Society recommendations. World J Surg. 2019. doi:10.1007/s00268-018-4786-4',
      'Melloul E, et al. Guidelines for perioperative care for pancreatoduodenectomy: Enhanced Recovery After Surgery (ERAS) recommendations 2019. World J Surg. 2020. doi:10.1007/s00268-020-05462-w',
      'Vanderbilt University Medical Center, CVICU. Esophagectomy one-pager. 2023.',
      'Vanderbilt University Medical Center, Global Surgical Atlas. Recognizing postoperative intra-abdominal sepsis.',
      'The role of heart rate, body temperature, and respiratory rate in predicting anastomotic leakage following surgery for rectal cancer. Mediators Inflamm. 2021. doi:10.1155/2021/8698923',
      'Fluid management and vasopressor use during colorectal surgery: the search for the optimal balance. Surg Endosc. 2023. doi:10.1007/s00464-023-09980-1',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts, excerpts and summaries only, no full texts. BiPAP after an esophagectomy is debated and no trial settles it: follow the surgeon. Blind NG tubes after bariatric surgery: case reports of holes, no guideline found. Pressors and leaks: observational studies that disagree. Neck position, enemas, early walking and food: common teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders, the surgeon’s limits and your hospital’s protocols.'
  };

  window.SHOCK_DATA = D;
})();
