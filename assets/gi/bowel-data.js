/*
 * Bowel infarction, obstruction, perforation — STANDARD-format lesson (Gastrointestinal 3d). Page data for ShockUI + CardioUI (meds) + LessonUI (points, redflags, case)
 * + BowelUI (bwgut, bwfilm, bwcecum, bwtypes, bwclock, bwair, bwwhich; formats at the top of assets/gi/bowel.js).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. NO guideline was read in full for this page: every number is [S] or [T].
 *  OBSTRUCTION
 *  [S] ten Broek 2018 (Bologna guidelines, WSES): nothing by mouth, NG or long tube, IV fluid and electrolytes; no waiting with peritonitis, strangulation, ischemia; CT when unsure.
 *  [S] Bologna 2010 / 2013: waiting without surgery up to 72 h if no strangulation or peritonitis; contrast by mouth or NG at once or after 48 h; contrast in the colon within 24 h predicts it will open.
 *  [S] Cochrane CD004651: contrast in the colon within 24 h: sensitivity 0.97, specificity 0.96. Institutional protocols: films at 8 and 24 h; NG clamped at least 2 h after contrast.
 *  [S] Empty the stomach by NG first: 2 h (Vanderbilt protocol), 4 h then clamp (PMC10480247). Iodine sensitivity was an exclusion in a trial (search summary). Head up during the test: [T].
 *  [S] Paulson 2015 (Radiology) and radiology reviews: small bowel > 2.5-3 cm, colon 6 cm, cecum 9 cm; folds cross the whole small bowel, not the colon; uneven fluid levels favor obstruction; ileus = small + large bowel;
 *      plain film right in only 50-80%. Closed loop = blocked at two points: predicts ischemia (RSNA 2020).
 *  [S] Adhesions 65-75% of small bowel blocks, hernia second (reviews, StatPearls NBK448079). Large bowel: cancer about 60%, volvulus 10-20%, diverticular about 10% (reviews, StatPearls NBK441888).
 *  [S] Vomiting costs H, Cl, K: low K, low Cl, alkalosis; fluid is trapped in the gut; acid + lactate suggests ischemia (AMBOSS, OpenStax nursing).
 *  [S] WSES hernia guideline 2017: strangulation suspected = immediate repair; SIRS, lactate, CT, CPK, D-dimer predict it.
 *  [S] Cecum: perforation rare under 12 cm; over 14 cm up to 23% (review); 9 cm = wide; more than 6 days = higher risk. Sources differ (10-12 or 14 cm).
 *  [S] Neostigmine 2 mg IV over 3-5 min (randomized trial; EMCrit), monitor, atropine ready; a trial protocol excluded HR < 60 and SBP < 90. Not with blocked or perforated bowel, bradycardia, low BP (Medscape: SBP < 90), active asthma (EMCrit, Medscape). Same dose range as the live page abdominal-compartment-syndrome.html (some start with 1 mg).
 *  [S] ASGE 2020 / ASCRS 2021: sigmoid volvulus without dead bowel: scope first, surgery in the same stay; cecal: surgery, no scope. Pseudo-obstruction: supportive, then neostigmine, then scope.
 *  [S] BiPAP: vomiting, ileus and obstruction are absolute (Merck Manual) or relative (BMJ table) contraindications.
 *  ISCHEMIA
 *  [S] Bala 2022 (WSES): CT angiography without delay (1A); unfractionated heparin; planned second look; shock and vasoconstrictors can trigger the non-occlusive type. No newer full guideline found (one search, December 2026).
 *  [S] Shares: embolus 50%, thrombus 15-25%, vein 5-15%, non-occlusive about 15-20% (reviews; a Swedish study differs).
 *  [S] Olson 2019 (PMC6732105): high creatinine should not stop contrast CTA.   [S] Lactate, WBC and pH cannot rule it out (Langenbecks Arch Surg, 2022).
 *  [S] Vasopressors: McMaster Textbook summary of WSES: dobutamine, low-dose dopamine, milrinone preferred if one is needed; norepinephrine and vasopressin listed as possible causes; one review found vasopressin less
 *      harmful than expected; one surgical textbook prefers norepinephrine with or without dobutamine: SOURCES DIFFER. SSC 2021 / 2026: norepinephrine first, MAP 65.
 *  [S] Broad-spectrum antibiotics at diagnosis (McMaster summary). Papaverine or prostaglandin into the artery (case series, cohorts).
 *  [S] Time: 41 patients: best within 12 h; all who died had waited over 24 h (PMC7150694). The hour marks on the slider and its three bars are a teaching sketch. "6 hours" was NOT found in a source opened. Pain easing before perforation: [T].
 *  [S] Second look 24-48 h (UK military guideline, written for trauma), 24-72 h (Arizona emergency surgery module, 2024).
 *  PERFORATION
 *  [S] Merck Manual: free air on a plain-film series (upright films included) in about 50-75%: NOT a figure for a flat film; lateral chest film more sensitive; CT if the films are unclear; immediate surgery; NG sometimes. AMBOSS: upright at least 10 min first; CT most sensitive; NPO, fluids, broad antibiotics.
 *  [S] SSC 2026: antibiotics ideally within 1 h in septic shock AND in probable or definite sepsis without shock (sccm.org summary; only POSSIBLE sepsis without shock gets up to 3 h); 30 mL/kg in 3 h; source control ideally within 6 h.
 *  AFTER
 *  [S] Stoma output over 1,500 mL a day = high (others 1,000-2,000); under 200 cm small bowel left = short gut risk.  Stoma colors: live page abdominal-assessment.html.
 *  From live pages, same numbers: KCl 10 mEq/h, up to 20 by central line with monitor (dka-data.js); norepinephrine 0.05-0.5 mcg/kg/min (ards-data.js).
 * PATIENTS (fictional). MAP = (SBP + 2 x DBP) / 3.
 *   Bedside: Mr. K, 58, he, blocked, 104/62 (76). Mrs. R, 74, she, starved, 138/80 (99). Mr. T, 66, he, hole, 86/48 (61).
 *   Mini case: Mr. N, 63, he: 112/66 (81) -> 116/68 (84) -> 96/54 (68) -> after surgery 92/50 (64) -> 110/62 (78).
 */
(function () {
  'use strict';
  var D = {}, NGT = '../skills/ng-tube-feeding.html', SEP = '../shock/distributive.html', EX = '../skills/abdominal-assessment.html', ACS = 'abdominal-compartment-syndrome.html';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '3d. Bowel infarction, obstruction, perforation' }],
    end: 'Done with bowel emergencies?',
    next: { pre: 'Next', label: 'GI surgeries', href: 'gi-surgeries.html' },
    endLinks: [
      { label: 'Skill: NG tube and feeding', href: NGT, icon: 'tube' },
      { label: 'Skill: Abdominal assessment', href: EX, icon: 'hand' },
      { label: 'Related: Distributive shock', href: SEP, icon: 'virus' }
    ]
  };

  D.page = {
    title: 'Bowel Infarction, Obstruction, Perforation',
    lead: 'Blocked, starved, or a hole. Three problems, one question: who needs the surgeon now?',
    eyebrow: 'CCRN test plan · Gastrointestinal 3d',
    format: { type: 'standard', min: 22 },
    hero: ['#33110c', '#8a3324', '#e8772e'],
    chips: ['Pain worse than the belly looks', 'Cramps turn constant', 'Board-hard belly', 'Lactate can be normal'],
    sections: [
      { id: 'gut', nav: 'Three problems', title: 'The key picture: one gut, three switches', sub: 'Flip a switch. Tap it again for a healthy gut.', components: ['bwgut'] },
      { id: 'block', nav: 'Blocked', title: 'Blocked: small bowel or large?', components: ['bwfilm', 'bwcecum', 'points'] },
      { id: 'starve', nav: 'Starved', title: 'Starved: four ways to lose blood flow', components: ['bwtypes', 'bwclock'] },
      { id: 'hole', nav: 'Hole', title: 'A hole: find the air', components: ['bwair'] },
      { id: 'game', nav: 'Which one?', title: 'Which one? Six patients', components: ['bwwhich'] },
      { id: 'meds', nav: 'Meds', title: 'Medication cards', sub: 'Adult doses, per order and protocol.', components: ['meds'] },
      { id: 'after', nav: 'After surgery', title: 'After surgery: your job', components: ['points@after'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Switch patients, then tap the numbered chips.', components: ['bedside'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: the cramps have stopped', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    bow: 'Bowel infarction, obstruction, perforation (e.g., mesenteric ischemia, adhesions)', per: 'Peritonitis', tubes: 'enteral tubes', drains: 'gastrointestinal drains', post: 'pre- and post-operative care',
    lytes: 'Manage patient fluid and electrolyte balance', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Gastrointestinal', icon: 'gi', items: ['d. ' + TP.bow] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.tubes, TP.drains, TP.post] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.bwgut = {
    start: 'block',
    off: '<b>Healthy gut.</b> The tube is open, blood comes in, the wall is closed. Lose one of the three and you have an emergency.',
    items: [
      { id: 'block', label: 'BLOCKED', sub: 'obstruction', icon: 'block', sev: 'moderate',
        happens: 'gas and fluid pile up above the block. Liters are trapped in the gut.',
        see: '<b>cramps in waves</b>, vomiting, swollen belly, no gas passed.',
        first: 'NPO, NG to suction, IV fluid, K⁺, per order.',
        fix: 'many small-bowel blocks open by themselves. <b>Twisted or strangled: surgery now.</b>' },
      { id: 'starve', label: 'STARVED', sub: 'ischemia, infarction', icon: 'clot', sev: 'critical',
        happens: 'no blood flow. The inner lining dies first, then the whole wall.',
        see: '<b>terrible pain, soft belly.</b> A hard belly and shock come late.',
        first: 'say “mesenteric ischemia”. CT angiography now. Heparin and antibiotics per order.',
        fix: 'open the vessel, cut out dead bowel, look again in 1 to 2 days.' },
      { id: 'hole', label: 'HOLE', sub: 'perforation', icon: 'bwhole', sev: 'critical',
        happens: 'stool, acid and air spill into the belly. Sepsis follows.',
        see: '<b>sudden pain, board-hard belly</b>, lies very still, fast heart, fever.',
        first: 'call the surgeon. NPO, two IVs, cultures, antibiotics, fluid.',
        fix: 'close or remove the hole and wash out the belly.' }
    ]
  };

  /* ---------- 2) blocked ---------- */
  D.bwfilm = { pairs: [
    { label: 'Blocked', a: { film: 'small', name: 'Small bowel', sub: 'stacked in the middle' }, b: { film: 'large', name: 'Large bowel', sub: 'a frame around the edge' },
      rows: [
        { label: 'VOMITING', a: '<b>Early</b>, a lot, green', b: '<b>Late</b>, may smell like stool' },
        { label: 'BELLY', a: 'Swells more the lower the block', b: '<b>Very big</b>, no gas, no stool' },
        { label: 'USUAL CAUSE', a: '<b>Scar bands</b> from old surgery, then hernia', b: '<b>Cancer</b>, then volvulus, diverticular disease' },
        { label: 'X-RAY FOLDS', a: 'Go all the way across', b: 'Go only part way' }
      ], foot: 'Yellow line: flat fluid level. A plain film can miss it, CT is better.' },
    { label: 'Asleep', a: { film: 'ileus', name: 'Ileus', sub: 'whole gut asleep' }, b: { film: 'ogilvie', name: 'Ogilvie', sub: 'only the colon asleep' },
      rows: [
        { label: 'WHO', a: 'After surgery, opioids, low K⁺, sepsis', b: 'Very ill, hip or spine surgery, opioids' },
        { label: 'BELLY', a: 'Swollen, quiet, dull ache, <b>no waves</b>', b: 'Huge, but nothing blocks it' },
        { label: 'HELP', a: 'Fix K⁺ and Mg²⁺, fewer opioids, walk, NG if vomiting', b: 'Same, rectal tube. Then neostigmine, then a scope' }
      ], foot: 'First make sure that nothing is blocked: usually a CT.' },
    { label: 'Twisted', a: { film: 'sigmoid', name: 'Sigmoid volvulus', sub: '“coffee bean”' }, b: { film: 'cecal', name: 'Cecal volvulus', sub: 'cecum flips over' },
      rows: [
        { label: 'WHO', a: 'Older, constipated, nursing home', b: 'Often a bit younger' },
        { label: 'HELP', a: '<b>Scope untwists it</b>, tube stays. Surgery in the same stay', b: '<b>Surgery.</b> No scope' },
        { label: 'DANGER', a: 'Fever, hard belly: no scope, surgery', b: 'Dead bowel, burst cecum' }
      ], foot: 'A twist is a closed loop: blocked at both ends. It can die fast.' }
  ] };
  D.bwcecum = {
    start: 10, min: 6, max: 16,
    zones: [
      { min: 6, sev: 'normal', tag: 'Up to 9 cm.', text: 'Usual limit on an X-ray.' },
      { min: 10, sev: 'moderate', tag: 'Too wide.', text: 'Tell the team. Repeat belly checks and X-rays, per order.' },
      { min: 12, sev: 'severe', tag: '12 cm or more: burst risk.', text: 'The wall is thin. <b>Decompress now: whose job, how, when?</b>' },
      { min: 15, sev: 'critical', tag: 'Over 14 cm.', text: 'In one review <b>up to 1 in 4 burst</b>. Surgeon at the bedside.' }
    ],
    note: 'Over 6 days is worse, too. Sources: danger from 10 to 14 cm.'
  };
  D.points = { items: [
    { icon: 'bolt', label: 'Strangled?', sev: 'critical', text: '<b>Cramps turn into constant pain.</b> Fast heart, fever, lactate up, tender belly. Don’t wait for all of them: call the surgeon. Closed loop on CT = surgery.' },
    { icon: 'droplets', label: 'What is lost', sev: 'severe', text: 'Vomit and NG take acid, Cl⁻ and <b>K⁺</b>. The blood turns alkaline: <b>K⁺ ▼ Cl⁻ ▼ HCO₃⁻ ▲</b>. Watch the EKG and urine. Turns acid with high lactate? Think dying bowel.' },
    { icon: 'tube', label: 'NG suction', sev: 'moderate', text: 'Empties the stomach, so less vomit in the lungs. Chart the amount each shift, ask about replacing it. See <a href="' + NGT + '">NG tube skill</a>. <b>BiPAP? Ask first:</b> it blows air into the gut.' },
    { icon: 'belly', label: 'Hernia', sev: 'critical', text: 'Look at groin, navel and old scars. <b>A hard, sore, red lump that won’t go back in: don’t push.</b> Call. Strangled hernia = surgery now.' },
    { icon: 'eye', label: 'Contrast test', sev: 'info', text: 'For scar bands, no danger signs. <b>Empty the stomach first</b>, ask about contrast allergy. Then contrast goes down the NG, tube clamped as ordered, head up. X-ray at about 8 and 24 h. <b>Contrast in the colon by 24 h: it will likely open.</b> Nausea or vomiting: unclamp per order, call.' },
    { icon: 'clock', label: 'How long?', sev: 'moderate', text: 'With no danger signs, the team may wait <b>up to about 72 h</b>. Your repeat belly checks make waiting safe.' }
  ] };

  /* ---------- 3) starved ---------- */
  D.bwtypes = { items: [
    { id: 'embolus', label: 'Embolus', share: 'about 50%', sev: 'critical', who: 'AFib, recent MI, valve disease, <b>missed blood thinner</b>.', clue: '<b>sudden</b> severe pain, soft belly, then vomiting or stool.', fix: 'heparin, then clot out by surgery or catheter.' },
    { id: 'thrombus', label: 'Thrombus', share: '15–25%', sev: 'critical', who: 'smoker, PAD, coronary disease.', clue: 'months of <b>pain after meals</b> and weight loss. Now much worse.', fix: 'heparin, then a stent or bypass.' },
    { id: 'vein', label: 'Vein clot', share: '5–15%', sev: 'severe', who: 'clotting disorder, cancer, cirrhosis, pancreatitis.', clue: 'slower: <b>days</b> of vague pain and swelling.', fix: 'heparin is the main treatment. Surgery if bowel dies.' },
    { id: 'spasm', label: 'Low flow', share: '15–20%', sev: 'critical', who: '<b>your ICU patient</b>: shock, high-dose pressors, dialysis, heart surgery.', clue: 'often sedated: <b>swollen belly, tube feeds not tolerated</b>, blood in stool, lactate up.', fix: 'treat the shock, lower the pressor if you can. Sometimes a vessel-opening drug by catheter.' }
  ], foot: 'Shares are rough: studies differ.' };
  D.bwclock = {
    stops: [
      { h: 0, tag: 'First hours: save it.', sev: 'severe', pain: 0.95, hard: 0.05, lact: 0.15, text: '<b>Terrible pain, soft belly. Lactate may be normal.</b> CT angiography now. Don’t wait for creatinine: missing this is worse than the contrast.' },
      { h: 6, tag: 'Swelling.', sev: 'severe', pain: 0.9, hard: 0.25, lact: 0.4, text: 'Vomiting, loose or bloody stool, fast heart. Some bowel can still be saved.' },
      { h: 12, tag: 'The wall dies.', sev: 'critical', pain: 0.5, hard: 0.55, lact: 0.7, text: '<b>Trap: the pain may ease.</b> The nerves die too. The belly swells and goes quiet.' },
      { h: 20, tag: 'Dead and leaking.', sev: 'critical', pain: 0.95, hard: 1, lact: 1, text: 'Hard belly, high lactate, shock. Now it is about life, not bowel.' },
      { h: 24, tag: 'Dead and leaking.', sev: 'critical', pain: 1, hard: 1, lact: 1, text: 'Hard belly, high lactate, shock. In one small study, <b>everyone who died was treated after 24 h</b>.' }
    ],
    note: 'A sketch: some bowel dies much sooner. The goal is simply: now.'
  };

  /* ---------- 4) hole ---------- */
  D.bwair = {
    upright: '<b>Air rises.</b> After about 10 minutes upright it shows as a black line under the diaphragm. Even so, X-rays find it in only about <b>50–75%</b>.',
    flat: '<b>Easy to miss.</b> Too unstable to sit up? <b>A clean flat X-ray does not rule out a hole.</b> CT sees more.',
    do: ['<b>Surgeon now.</b> CT if stable enough', 'NPO, two IVs, fluid, cultures, lactate', '<b>Antibiotics now, within 1 hour.</b> Don’t wait for shock', 'Pain relief, type and screen, OR ready'],
    dont: ['No feeds, oral meds, enema or laxative', '<b>No BiPAP</b> unless the team agrees', 'Don’t wait for a lab result to call']
  };

  /* ---------- 5) game ---------- */
  D.bwwhich = {
    kinds: [{ id: 'block', label: 'Blocked', icon: 'block' }, { id: 'starve', label: 'Starved', icon: 'clot' }, { id: 'hole', label: 'Hole', icon: 'bwhole' }, { id: 'sleep', label: 'Asleep', icon: 'bwsleep' }],
    cases: [
      { who: 'Ms. A, 49, hysterectomy years ago', clue: 'Cramps come in waves. Green vomit since morning. Swollen belly, no gas passed.', vit: 'HR 104 · BP 118/72 · lactate 1.4', a: 'block',
        why: 'Waves of cramps + vomiting + an old scar = small bowel block.', act: 'NPO, NG to suction, IV fluid, check K⁺. Watch for constant pain.',
        no: { starve: 'The pain fits the belly here, and comes in waves.', hole: 'A hole gives constant pain and a hard belly.', sleep: 'A sleepy gut aches. It does not cramp in waves.' } },
      { who: 'Mr. B, 77, AFib, stopped apixaban', clue: 'Screaming in pain for 2 hours. His belly is soft and flat.', vit: 'HR 132, irregular · BP 146/84 · lactate 1.7', a: 'starve',
        why: 'Pain far worse than the belly looks + a clot risk. Normal lactate changes nothing.', act: 'call now, ask for CT angiography, heparin per order.',
        no: { block: 'No waves, no swelling. Think of his AFib.', hole: 'A soft belly speaks against it, for now.', sleep: 'A sleepy gut is never this painful.' } },
      { who: 'Mrs. C, 60, takes ibuprofen daily', clue: '“Like a knife”, 40 minutes ago. Now she won’t move. Belly like wood.', vit: 'HR 126 · BP 96/58 · RR 28', a: 'hole',
        why: 'Sudden pain, lying still, hard belly: an ulcer has burst.', act: 'surgeon, NPO, two IVs, antibiotics and fluid per order.',
        no: { block: 'Blocked patients twist and turn. She lies still.', starve: 'Early starved bowel has a soft belly.', sleep: 'A hard belly is never just sleepy bowel.' } },
      { who: 'Mr. D, 70, day 3 after hip surgery', clue: 'Big, tight, not very tender belly. On oxycodone. CT: wide colon, cecum 11 cm, <b>nothing in the way</b>.', vit: 'HR 88 · BP 128/76 · K⁺ 3.0', a: 'sleep',
        why: 'Wide colon with no block = Ogilvie.', act: 'K⁺ and Mg²⁺ up, fewer opioids, walk, rectal tube per order. Next step: neostigmine.',
        no: { block: 'CT found no block.', starve: 'Little pain, calm vitals. Keep checking, though.', hole: 'Not yet. A cecum of 11 cm is why you watch him.' } },
      { who: 'Mrs. E, 64, septic shock, sedated', clue: 'Norepinephrine doubled since noon. Belly bigger, feeds come back up, dark blood in the stool.', vit: 'HR 118 · MAP 62 · lactate 3.1 → 5.6', a: 'starve',
        why: 'Low flow. The clamped-down gut arteries starve the bowel. She can’t tell you about pain.', act: 'call now. Stop feeds per order, CT angiography, treat the shock, review the pressor.',
        no: { block: 'Blood in the stool and rising lactate say more.', hole: 'It may come next. What started it?', sleep: 'A sleepy gut does not bleed or double the lactate.' } },
      { who: 'Mr. F, 55, colonoscopy 5 hours ago', clue: 'More and more pain, left shoulder hurts too. Hard belly. Black crescent under the diaphragm.', vit: 'HR 120 · BP 104/60 · 101.3 °F', a: 'hole',
        why: 'Free air + hard belly after a scope = the colon has a hole.', act: 'surgeon now, NPO, antibiotics per order.',
        no: { block: 'Look at the black crescent again.', starve: 'Free air means the wall is open.', sleep: 'Fever and a hard belly rule that out.' } }
    ],
    end: '<b>Waves = blocked. Pain beyond the belly = starved. Still and hard = hole.</b> All three can end as <a href="' + SEP + '">septic shock</a>.'
  };

  /* ---------- 6) meds ---------- */
  D.meds = {
    labels: { give: 'Do', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 's',
    groups: [{ id: 's', label: 'Starved' }, { id: 'h', label: 'Hole' }, { id: 'b', label: 'Blocked' }],
    items: [
      { id: 'hep', group: 's', name: 'Heparin IV', icon: 'clot', tag: 'high alert', dose: 'Your hospital’s heparin protocol. Bolus or no bolus: by order',
        give: ['For clots in artery or vein', 'Baseline aPTT, platelets. Second nurse check'], hold: ['Bleeding, fresh surgery: ask first', 'Ask when to stop it for the OR'] },
      { id: 'abx', group: 'h', name: 'Broad antibiotics', icon: 'virus', tag: 'early', dose: 'Example: piperacillin-tazobactam IV, dose per order',
        give: ['Sick gut leaks germs, even before a hole', 'Cultures first if that causes no delay'], hold: ['Allergy check', 'Kidney dosing for later doses'] },
      { id: 'ne', group: 's', name: 'Norepinephrine', icon: 'syringe', tag: 'lowest dose', dose: '0.05–0.5 mcg/kg/min to the MAP goal, often 65',
        give: ['Fluid first or together: an empty tank clamps the gut', 'Ask: would <b>dobutamine</b> help a weak heart?'], hold: ['<b>Avoid high-dose squeezers</b>, vasopressin too, if possible', 'Dose climbing + belly swelling: call. Don’t just stop it'] },
      { id: 'kcl', group: 'b', name: 'Potassium chloride', icon: 'bolt', tag: 'high alert', dose: 'Usual 10 mEq/h by pump. Up to 20 by central line with a monitor, per protocol',
        give: ['Check Mg²⁺ too: low Mg²⁺ keeps K⁺ low', 'Low K⁺ keeps the gut asleep'], hold: ['<b>Never IV push</b>', 'Urine nearly stopped: ask first'] },
      { id: 'neo', group: 'b', name: 'Neostigmine', icon: 'gi', tag: 'Ogilvie only', dose: 'Often 2 mg IV over 3–5 minutes (some start with 1 mg), per order, on a monitor',
        give: ['Colon wide, simple steps failed', 'Bedpan and atropine ready'], hold: ['<b>Slow heart.</b> Stay in the room', 'Not with a blocked or torn bowel, slow heart, low BP, active asthma'] }
    ]
  };

  /* ---------- 7) after surgery ---------- */
  D.after = { items: [
    { icon: 'refresh', label: 'Second look', sev: 'severe', text: 'The surgeon looks again, often after <b>24 to 48 h</b>. The belly may stay open. Lactate or pressor climbing before that? <b>Call: the look may move up.</b>' },
    { icon: 'gi', label: 'Stoma', sev: 'critical', text: '<b>Red and wet = good.</b> Purple, brown or black, dry, cool: surgeon now. Compare it with the <a href="' + EX + '#colors">color guide</a>.' },
    { icon: 'droplets', label: 'Short gut', sev: 'moderate', text: 'Under about 200 cm left: food runs through. Output over <b>1.5 L a day</b> dries the patient out: Na⁺, K⁺, Mg²⁺, urine, weight. Plain water makes it worse: ask for oral rehydration drinks.' },
    { icon: 'gauge', label: 'Tight belly', sev: 'severe', text: 'Swollen gut + fluids: urine falls, peak pressure climbs. Measure the bladder pressure: <a href="' + ACS + '">compartment syndrome</a>.' }
  ] };

  /* ---------- 8) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Mrs. R has the best numbers and may lose the most. <b>Pain worse than the belly looks = call before the lactate comes back.</b>',
    extras: [{ key: 'lact', label: 'Lactate', unit: 'mmol/L', dec: 1 }, { key: 'uo', label: 'Urine', unit: 'mL/h', dec: 0 }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 125 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 120 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 29 }, lact: { lo: 0, hi: 2, critHi: 4 }, uo: { lo: 30, hi: 300, critLo: 15 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients.',
    stages: [
      { id: 'k', label: 'Mr. K: vomits green', short: 'Mr. K', sub: 'Blocked', sev: 'moderate', tag: 'Obstruction',
        vitals: { hr: 112, sbp: 104, dbp: 62, spo2: 95, rr: 20, pleth: 0.65, rhythm: 'sinus', lact: 1.6, uo: 22 },
        patient: { pallor: 0.2, mental: 1, rr: 20, neck: -0.6, urine: 0.25, conc: 0.7, dry: 0.7, airway: 'nc' },
        info: { story: '58, bowel surgery 6 years ago. Two days of cramps and vomiting. NG gave 1,200 mL. K⁺ 3.1.', plan: 'Fluid, K⁺, NG losses, belly check every few hours' } },
      { id: 'r', label: 'Mrs. R: terrible pain', short: 'Mrs. R', sub: 'Starved', sev: 'critical', tag: 'Ischemia',
        vitals: { hr: 118, sbp: 138, dbp: 80, spo2: 96, rr: 24, pleth: 0.75, rhythm: 'afib', lact: 1.8, uo: 45 },
        patient: { pallor: 0.35, mental: 1, rr: 24, neck: 0, urine: 0.6, sweat: 0.6 },
        info: { story: '74, AFib, off her blood thinner for a dental visit. Pain 10/10 for 3 hours. Creatinine 1.7.', plan: 'CT angiography now, heparin per order, surgeon' } },
      { id: 't', label: 'Mr. T: lies still', short: 'Mr. T', sub: 'Hole', sev: 'critical', tag: 'Perforation',
        vitals: { hr: 128, sbp: 86, dbp: 48, spo2: 91, rr: 30, pleth: 0.4, rhythm: 'sinus', lact: 4.6, uo: 12 },
        patient: { pallor: 0.5, mental: 2, rr: 30, neck: -0.6, urine: 0.1, conc: 0.8, mottle: 0.4, flush: 0.2, airway: 'nrb' },
        info: { story: '66, diverticulitis. Sudden worse pain an hour ago. 102.4 °F. Free air on CT.', plan: 'Antibiotics, fluid, pressor, OR' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'face', title: 'Face and body', short: 'Face', look: ['Twisting, or lying still?'], now: ['Restless in waves, dry lips', 'Gray, sweating, can’t find a position', 'Knees up. Even a bump of the bed hurts'] },
      { id: 'air', x: 330, y: 60, ax: 226, ay: 140, icon: 'lungs', title: 'Breathing', short: 'Lungs', look: ['Vomiting + sleepy = aspiration risk'], now: ['Head up 30 to 45 degrees, suction ready', 'Fast, from pain', 'Short, shallow breaths: deep ones hurt'] },
      { id: 'belly', x: 500, y: 200, ax: 310, ay: 206, icon: 'belly', title: 'Belly', short: 'Belly', look: ['Look, then touch gently'], now: ['Round, drum-like. Old scar down the middle', '<b>Soft and flat.</b> It does not match her pain', '<b>Hard as a board</b>'] },
      { id: 'tube', x: 470, y: 110, ax: 232, ay: 158, icon: 'tube', title: 'Tubes and stool', short: 'Tubes', look: ['How much, what color?'], now: ['NG: green, 300 mL in the last 4 h', 'One loose stool with a little blood', 'NG in only if ordered. Nothing goes down it'] },
      { id: 'urine', x: 470, y: 300, ax: 380, ay: 262, icon: 'droplets', title: 'Urine', short: 'Urine', look: ['The gut hides liters of fluid'], now: ['22 mL, dark: he is dry', '45 mL: still fine', '12 mL: shock'] }
    ]
  };

  /* ---------- 9) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'clot', label: 'Pain 10, belly soft', when: 'AFib, vascular disease, shock', sev: 'critical', signs: ['Normal lactate does not clear it'], do: ['<b>Say:</b> “Pain out of proportion. I worry about mesenteric ischemia. CT angio now?”'] },
      { icon: 'bolt', label: 'Cramps become constant', when: 'known blockage', sev: 'critical', signs: ['HR up, fever, tender, or suddenly “better”'], do: ['Surgeon now. Hold the contrast test', 'Lactate, NPO, get ready for OR'] },
      { icon: 'syringe', label: 'Pressor up, belly up', when: 'ventilated, sedated', sev: 'critical', signs: ['Feeds come back, blood in stool, lactate climbs'], do: ['Call. Hold feeds per order', 'Ask: low-flow gut?'] },
      { icon: 'tube', label: 'NG drains 0, still vomiting', when: 'any time', sev: 'severe', signs: ['Tube blocked, kinked or out of place'], do: ['Head up, check mark, suction, tubing', 'New stomach or esophagus surgery: <b>don’t touch it</b>, call'] }
    ]
  };

  /* ---------- 10) mini case ---------- */
  D.case = {
    title: 'Mr. N, 63',
    intro: 'Old colon surgery. Two days of cramps and vomiting. CT: small bowel blocked by scar bands, good blood flow. NPO, fluids. The team waits.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'lact', label: 'Lactate', unit: 'mmol/L' }, { key: 'k', label: 'K⁺', unit: 'mEq/L' }],
    ranges: { lact: { lo: 0, hi: 2, critHi: 4 }, k: { lo: 3.5, hi: 5, critLo: 3, critHi: 6 }, hr: { lo: 60, hi: 100, critHi: 130 } },
    start: { hr: 108, sbp: 112, dbp: 66, lact: 1.6, k: 3.4 },
    steps: [
      { label: 'Vomiting', cue: 'He vomits 400 mL of green fluid. He is awake. An NG tube is ordered. What is your best next step?', options: [
        { text: 'Lay him flat so that he can rest his belly', why: 'Flat + vomiting = stomach fluid in the lungs.' },
        { text: 'Head up, suction ready, then pass the NG', ok: true, why: 'Protect the lungs, then empty the stomach. Position checked, suction on: 900 mL come out.' },
        { text: 'Start BiPAP, as he may tire from vomiting', why: 'It blows air into a blocked gut and traps vomit in the mask.' },
        { text: 'Give a laxative to push the bowel open', why: 'Pushing against a block can tear the bowel.' }], after: { hr: 98, sbp: 116, dbp: 68 } },
      { label: 'K⁺ 2.9', cue: 'Twelve hours later: NG total 1,800 mL. Labs: K⁺ 2.9, Cl⁻ 88, HCO₃⁻ 34. What do you ask for?', vitals: { k: 2.9 }, options: [
        { text: 'Bicarbonate, because the kidneys are failing', why: 'His bicarbonate is already high.' },
        { text: 'Potassium by IV push, as 2.9 is dangerous', why: 'IV push potassium can stop the heart.' },
        { text: 'Remove the NG, so that he loses no more acid', why: 'He will vomit again. Replace what is lost instead.' },
        { text: 'KCl by pump, magnesium check, NG loss replaced', ok: true, why: 'He lost acid, chloride and potassium. Monitor on, fluid per order.' }], after: { k: 3.6 } },
      { label: '“Better”', cue: 'Day 2. “The cramps are gone. Now it hurts all the time.” 101.1 °F, tender belly, urine 18 mL/h. The contrast test is due now. What next?', vitals: { hr: 126, sbp: 96, dbp: 54, lact: 3.4 }, options: [
        { text: 'Call the surgeon now, and hold the contrast', ok: true, why: 'Constant pain, fever, fast heart, lactate up: <b>strangled bowel</b>. Waiting is over.' },
        { text: 'Give the contrast: the X-ray will show more', why: 'The test is for patients without danger signs.' },
        { text: 'Chart that the cramps are better, and recheck', why: 'Cramps that turn constant are worse, not better.' },
        { text: 'Give a double dose of opioid, then let him sleep', why: 'Treat pain, but don’t sleep on the cause.' }] },
      { label: 'After OR', cue: 'Dead bowel is out. The ends are stapled off, belly open, second look planned for tomorrow. Tonight norepinephrine goes from 0.06 to 0.22 mcg/kg/min, lactate from 2.8 to 5.1. Your move?', vitals: { hr: 128, sbp: 92, dbp: 50, lact: 5.1, k: 4.1 }, options: [
        { text: 'Add vasopressin and wait for tomorrow’s surgery', why: 'More squeeze can starve the gut further. Find out why first.' },
        { text: 'Start tube feeds, so the gut gets nutrition', why: 'Not into bowel that is stapled shut.' },
        { text: 'Tell the surgeon now: is more bowel dying?', ok: true, why: 'The plan was for a stable patient. He goes back tonight: 25 cm more is dead. A stoma is made.' },
        { text: 'Push on the dressing to see if it is tender', why: 'Never press on an open belly.' }], after: { hr: 102, sbp: 110, dbp: 62, lact: 2.2 } },
      { label: 'Stoma', cue: 'Next morning the stoma was red at 08:00. At 12:00 it is purple, cool and dry. What do you do?', options: [
        { text: 'Note it: a new stoma is often a little dark', why: 'Red and wet is normal. Purple and dry is not.' },
        { text: 'Loosen a tight pouch ring and call the surgeon', ok: true, why: 'Low blood flow. The surgeon checks how deep it goes. Loosening must not delay the call.' },
        { text: 'Warm it with a heating pad for twenty minutes', why: 'It has no feeling: you would burn it.' },
        { text: 'Put a new pouch on and look at it at 20:00', why: 'Eight hours can cost more bowel.' }] }
    ],
    summary: '<b>Take-home:</b> with a blocked bowel, <b>you are the alarm</b>. Constant pain, fever, fast heart or rising lactate end the waiting. After surgery, the same signs mean more dead bowel or a leak.'
  };

  /* ---------- 11) quiz ---------- */
  D.quiz = [
    { tag: 'First suspicion', plan: [TP.bow],
      q: 'A patient with AFib has sudden belly pain, 10 out of 10. The belly is soft and flat. Lactate is 1.6 mmol/L. What should the nurse suspect FIRST?',
      options: ['Paralytic ileus', 'Large bowel obstruction', 'Mesenteric ischemia', 'Perforated ulcer'], answer: 2,
      why: 'Severe pain with little to find, plus a clot risk. Lactate can be normal early. A perforated ulcer usually gives a hard belly.' },
    { tag: 'The scan', plan: [TP.bow, TP.emerg],
      q: 'Mesenteric ischemia is suspected. CT angiography is ordered, but creatinine is 1.9 mg/dL. What is the BEST action?',
      options: ['Hydrate overnight, then scan in the morning', 'Go now and tell the team about the creatinine', 'Ask for a scan without contrast instead', 'Wait until nephrology has seen the patient'], answer: 1,
      why: 'Hours decide how much bowel survives. A missed diagnosis is worse than the kidney risk. A scan without contrast doesn’t show the arteries well.' },
    { tag: 'Where is it?', plan: [TP.bow],
      q: 'Which picture fits a SMALL bowel obstruction BEST?',
      options: ['Early vomiting, loops stacked in the middle', 'Late vomiting, wide gas around the edge', 'No vomiting, free air under the diaphragm', 'Mild ache, gas in the whole gut and rectum'], answer: 0,
      why: 'Small bowel: early vomiting, central loops, folds all the way across. Late vomiting with a wide frame is large bowel, and gas everywhere suggests ileus.' },
    { tag: 'Lab pattern', plan: [TP.lytes, TP.tubes],
      q: 'After two days of NG suction for a blocked bowel, which lab pattern should the nurse expect?',
      options: ['K⁺ 5.6, Cl⁻ 112, HCO₃⁻ 16', 'K⁺ 3.0, Cl⁻ 114, HCO₃⁻ 15', 'K⁺ 5.4, Cl⁻ 90, HCO₃⁻ 35', 'K⁺ 3.0, Cl⁻ 89, HCO₃⁻ 35'], answer: 3,
      why: 'Stomach fluid takes acid and chloride, and potassium falls too: low K⁺, low Cl⁻, high bicarbonate. Low bicarbonate would suggest diarrhea or, with high lactate, dying bowel.' },
    { tag: 'Waiting ends', plan: [TP.bow, TP.emerg],
      q: 'A patient with a small bowel obstruction is being treated without surgery. Which change needs a call to the surgeon FIRST?',
      options: ['Cramps change to constant pain, and HR is 124', 'The NG tube drained 700 mL of green fluid', 'The patient has not passed gas since yesterday', 'The belly makes loud, high-pitched sounds'], answer: 0,
      why: 'Constant pain and a fast heart suggest strangled bowel. The other three are expected with a block, and bowel sounds are a weak sign.' },
    { tag: 'Neostigmine', plan: [TP.bow],
      q: 'Neostigmine is ordered for a wide colon. CT shows no block. Which finding should make the nurse stop and call before giving it?',
      options: ['Cecum 12 cm on the X-ray', 'Heart rate 48 per minute', 'No stool for four days', 'Potassium 3.6 mEq/L'], answer: 1,
      why: 'Neostigmine slows the heart. Bradycardia is a reason not to give it. A wide cecum and no stool are why it was ordered.' },
    { tag: 'Free air', plan: [TP.bow, TP.per],
      q: 'A patient has a sudden, board-hard belly, BP 90/52 and free air on X-ray. Which order should the nurse question?',
      options: ['Broad-spectrum antibiotics IV', 'Lactated Ringer’s bolus', 'Oral contrast and a laxative', 'Transfer to the operating room'], answer: 2,
      why: 'Anything given by mouth can run out through the hole, and a laxative adds pressure. Antibiotics, fluid and surgery are the treatment.' },
    { tag: 'Low flow', plan: [TP.bow, TP.lytes],
      q: 'A sedated patient in septic shock needs more norepinephrine every hour. The belly swells, tube feeds come back and lactate climbs. What is the BEST action?',
      options: ['Slow the feeds and recheck the belly tomorrow', 'Add a stool softener, as the bowel is slow', 'Turn the norepinephrine off to help the gut', 'Report possible gut ischemia, ask to hold feeds'], answer: 3,
      why: 'Low flow plus strong squeezers can starve the gut without any clot. The team treats the shock and reviews the drugs. Stopping the pressor suddenly drops the pressure and the gut gets even less blood.' }
  ];

  D.refs = {
    list: [
      'Bala M, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2022;17:54. doi:10.1186/s13017-022-00443-x',
      'ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update. World J Emerg Surg. 2018;13:24. doi:10.1186/s13017-018-0185-2',
      'Cochrane review CD004651. Oral water soluble contrast for the management of adhesive small bowel obstruction. doi:10.1002/14651858.CD004651.pub3',
      'World Society of Emergency Surgery. 2017 update of the guidelines for emergency repair of complicated abdominal wall hernias. World J Emerg Surg. 2017;12. doi:10.1186/s13017-017-0149-y',
      'American Society of Colon and Rectal Surgeons. Guideline on colonic volvulus and acute colonic pseudo-obstruction. Dis Colon Rectum. 2021. doi:10.1097/DCR.0000000000002159',
      'American Society for Gastrointestinal Endoscopy. The role of endoscopy in the management of acute colonic pseudo-obstruction and colonic volvulus. 2020. PMID 31791596.',
      'Paulson EK, Thompson WM. Review of small-bowel obstruction: the diagnosis and when to worry. Radiology. 2015;275(2):332-342. doi:10.1148/radiol.15131519',
      'Olson MC, Fletcher JG, Nagpal P, Froemming AT, Khandelwal A. Mesenteric ischemia: what the radiologist needs to know. Cardiovasc Diagn Ther. 2019;9(Suppl 1):S74-S87. doi:10.21037/cdt.2018.09.06',
      'Brennan CA, Osei-Bonsu P, McClenaghan RE, et al. Vasoactive agents in acute mesenteric ischaemia in critical care. A systematic review. F1000Res. 2021;10:453. doi:10.12688/f1000research.52782.2',
      'McMaster Textbook of Internal Medicine. Acute mesenteric (small bowel) ischemia.',
      'Jagielski M, Piątkowski J, Jackowski M. Challenges encountered during the treatment of acute mesenteric ischemia. Gastroenterol Res Pract. 2020;2020:5316849. doi:10.1155/2020/5316849',
      'Merck Manual Professional. Acute perforation of the gastrointestinal tract; How to do noninvasive positive pressure ventilation.',
      'Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. 2026. doi:10.1097/CCM.0000000000007075',
      'StatPearls. Large bowel obstruction (NBK441888); Small bowel obstruction (NBK448079); Acute mesenteric ischemia (NBK431068).',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: only abstracts, excerpts and summaries of these sources, not the full texts. Sources differ on: the best pressor when the gut is starved (some prefer dobutamine or milrinone, others norepinephrine), the danger line for the cecum (10 to 14 cm), and the time of the second look (24 to 48 or 72 hours). The hours and bars on the time slider are a teaching sketch. That pain can ease before the bowel bursts, and the oral rehydration advice, are common teaching. So is keeping the head up for the contrast test. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, pharmacy and your institution\'s protocols.'
  };

  window.SHOCK_DATA = D;
})();
