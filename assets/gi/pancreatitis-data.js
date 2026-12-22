/*
 * Pancreatitis — STANDARD-format lesson (Gastrointestinal 3i). Page data for ShockUI + CardioUI (meds) + LessonUI (points, redflags, case)
 * + PancUI (pctrig, pcdx, pcbad, pcfluid, pcclock, pcca, pcstep; formats at the top of assets/gi/panc.js).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. NO full text could be opened for this page: every number is [S] or [T].
 *  CAUSES  [S] US: gallstones 35-40%, alcohol 17-25% (StatPearls NBK482468); triglycerides > 1,000 mg/dL support that cause; 2-4% in one review, 9% in a cohort. Drugs: azathioprine, mercaptopurine, valproic acid, didanosine, mesalamine,
 *          ACE inhibitors (StatPearls). High calcium, ERCP (Merck table). [S] ACG 2024: rectal indomethacin before or after ERCP in high-risk patients.   [T] the enzyme story is simplified.
 *  DIAGNOSIS  [S] 2 of 3: typical pain, lipase or amylase 3 x the upper limit or more, imaging (reviews). Enzyme height does not show severity (College of American Pathologists sheet; review). Amylase can be normal with high triglycerides (2002 review: up to 50%).
 *             [S] Pain in the upper belly, through to the back: also live page abdominal-assessment.html.   [T] better when leaning forward.
 *  SEVERITY   [S] Revised Atlanta 2012 (Banks, Gut 2013): mild = no organ failure, no complications; moderate = organ failure up to 48 h, or local complications; severe = organ failure over 48 h.
 *             [S] BISAP (Wu 2008, Gut): BUN > 25, impaired mind, SIRS, age > 60, pleural effusion, first 24 h, 1 point each. Deaths in hospital by score, from a table in a 2014 review (PMC4133515): 0.1-0.2, 0.5-0.7, 1.9-2.1, 5.3-8.3, 12.7-19.3, 22.5-26.7%.
 *                 Merck groups them more coarsely (0-2 under 2%, 3-5 over 15%): SOURCES DIFFER. Score 3 or more finds only 56% of those who die (meta-analysis, sensitivity 56%, specificity 91%).
 *             [S] SIRS: 2 of 4: temp < 36 or > 38 C (96.8 / 100.4 F), HR > 90, RR > 20 or PaCO2 < 32, WBC < 4,000 or > 12,000 (Merck).
 *             [S] Hct 44% or more on arrival + BUN rising at 24 h: lasting organ failure 53.6%, dead tissue 60.3% (Koutroumpakis 2015, 1,612 patients). A smaller study did not find the Hct useful.
 *             [S] BUN 20 mg/dL or more on arrival, or any rise in 24 h: each about 4 times the risk of death (Wu 2011, 1,043 patients). So the Hct + BUN tab warns from 20 up even when BUN is flat or falling; BISAP uses over 25.
 *             [S] Ranson: 11 items, complete only after 48 h.
 *  FLUID      [S] WATERFALL (de-Madaria, NEJM 2022;387:989-1000), 249 patients, lactated Ringer's, stopped early: aggressive 20 mL/kg then 3 mL/kg/h; moderate 10 mL/kg only if hypovolemic, then 1.5 mL/kg/h. Overload 20.5% vs 6.3%.
 *                 Moderately severe or severe disease 22.1% vs 17.3% (no significant difference). Checks at 3, 12, 24, 48, 72 h. Heart failure, cirrhosis, kidney failure were excluded.
 *                 Patients had mild disease on arrival in the emergency department; commentaries: not to be applied to the critically ill.
 *             [S] ACG 2024 (Tenner, Am J Gastroenterol 119:419-437): moderately aggressive fluid, extra boluses if hypovolemic; 1.5 mL/kg/h and 10 mL/kg boluses come from a lecture summary; look at BUN and Hct, especially at 6 h. Recheck fluid often within 6 h of arrival and over the next 24-48 h (guideline summary). Hourly vitals and urine: [T].
 *             [S] IAP/APA 2013 goals (via reviews): urine > 0.5-1 mL/kg/h, HR < 120, MAP 65-85, Hct 35-44%. Lactated Ringer's preferred over saline.   [T] ask about lactated Ringer's when the cause is HIGH calcium; ideal or adjusted weight in obesity.
 *             [S] Belly pressure: 12 or more = hypertension, over 20 + new organ failure = syndrome: live page abdominal-compartment-syndrome.html.
 *  TIME LINE  [S] Lungs: complications in up to 75%, usually early; effusion usually left (reviews). Infection of dead tissue in about 20-40% of severe cases; deaths 35% with infection + organ failure, 1.4% with infection alone (WSES 2019).
 *             [S] Pseudoaneurysm usually more than 4 weeks after onset, mostly splenic artery; splenic vein clot 9% in an MRI series, leads to stomach varices. Walls form in about 4 weeks (WSES, AGA 2020).   [T] pseudocyst symptoms.
 *             [S] Flank or navel bruise about 1% each, after 24-48 h: live page abdominal-assessment.html.
 *  CALCIUM    [S] Treat symptoms or EKG changes, measure the ionized value (UCSF handbook, StatPearls). ICU cohort 2023: no clear benefit from routine calcium. Trousseau 94% of low-calcium patients vs 1% of normal; Chvostek in 10-25% of healthy people, missing in about 30%.
 *             Dose for symptoms 1-2 g over 10 min: hospital protocol, same as live page thyroid-disorders.html [S]. Without symptoms UCSF runs it over 60-120 min. Ionized normal about 1.1-1.3 mmol/L: live page ekg.html.
 *  TREAT      [S] Opioids: Cochrane 2013 (5 trials, 227 patients) and a 2022 meta-analysis: no more complications; no evidence that morphine is worse. One cohort linked 6 days or more of opioids with worse disease (cause unclear).
 *             [S] Food: ACG 2024 mild: by mouth within 24-48 h; AGA 2018: within 24 h as tolerated, tube before vein, nose-stomach or nose-bowel both fine. PYTHON (2014): tube within 24 h was not better than food on demand with a tube at 72 h if needed.
 *             [S] ACG 2024, AGA 2020: no preventive antibiotics. AGA 2020: antibiotics for proven or strongly suspected infection (gas, bacteremia, sepsis, getting worse), carbapenem, quinolone or metronidazole; no opening surgery early, wait about 4 weeks; step up.
 *             [S] POINTER (NEJM 2021): waiting for a wall = 2.6 instead of 4.4 procedures, same complications; 39% of the waiting group needed antibiotics only (first report: Boxhoorn, N Engl J Med 385:1372-1381).
 *             [S] ACG 2024: ERCP within 24 h with cholangitis, otherwise no early ERCP; gallbladder out before discharge in mild gallstone disease.
 *             [S] Triglycerides: insulin 0.1 units/kg/h (case report) to about 0.25 (review), with dextrose; trials use 500 mg/dL as the target. 2022 trial: plasma exchange did not beat insulin in patients without organ failure. No clear guideline preference.
 *                 A 2025 review (Lancet Diabetes Endocrinol 13:528-536, PMID 40147461; title and cut-off abstract only) calls insulin futile when glucose is normal.
 *  Hydromorphone 0.2-0.5 mg IV: live page sedation-pain-delirium.html.
 * PATIENTS (fictional). MAP = (SBP + 2 x DBP) / 3.
 *   Bedside: Ms. A, 44, she, 98/56 (70). Mr. B, 39, he, 126/74 (91). Mr. C, 57, he, 88/48 (61).
 *   Mini case: Ms. R, 52, she, 70 kg: 94/56 (69) -> 108/62 (77) -> 102/64 (77) -> 112/66 (81). 10 x 70 = 700 mL, 1.5 x 70 = 105 mL/h. Error: 250 mL/h for 16 h = 4,000 mL + 700 = 4.7 L.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', ACS = 'abdominal-compartment-syndrome.html', INS = '../skills/insulin-drip.html', EX = '../skills/abdominal-assessment.html', ARDS = '../pulmonary/ards.html', NGT = '../skills/ng-tube-feeding.html';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: LIST }, { label: '3i. Pancreatitis' }],
    end: 'Done with pancreatitis?',
    next: { pre: 'Next', label: 'Peritonitis', href: 'peritonitis.html' },
    endLinks: [{ label: 'Related: Abdominal compartment syndrome', href: ACS, icon: 'gauge' }]
  };

  D.page = {
    title: 'Pancreatitis',
    lead: 'The pancreas digests itself. Then the whole body leaks.',
    eyebrow: 'CCRN test plan · Gastrointestinal 3i',
    format: { type: 'standard', min: 22 },
    hero: ['#2a1a06', '#7d4a06', '#f0b429'],
    chips: ['Lipase: yes or no, not how bad', 'Fluid: enough, not more', 'Feed early'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: it digests itself', sub: 'Tap a trigger, then follow the enzymes.', components: ['pctrig'] },
      { id: 'dx', nav: 'Diagnose', title: 'Diagnose: 2 of 3', components: ['pcdx'] },
      { id: 'bad', nav: 'How bad?', title: 'How bad is it?', components: ['pcbad'] },
      { id: 'fluid', nav: 'Fluid lab', title: 'Fluid lab', components: ['pcfluid'] },
      { id: 'clock', nav: 'Watch', title: 'What to watch, and when', components: ['pcclock', 'pcca', 'pcstep'] },
      { id: 'treat', nav: 'Treat', title: 'Treat: do and don’t', components: ['points'] },
      { id: 'meds', nav: 'Meds', title: 'Medication cards', sub: 'Adult doses, per order and protocol.', components: ['meds'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', components: ['bedside'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: pain after dinner', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = { pan: 'Pancreatitis', lytes: 'Manage patient fluid and electrolyte balance', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Gastrointestinal', icon: 'gi', items: ['i. ' + TP.pan] }, { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.pctrig = {
    start: 'stone',
    items: [
      { id: 'stone', label: 'Gallstone', icon: 'pcstone', how: 'a stone blocks the shared exit. <b>About 4 in 10 US cases.</b>', do: 'watch for yellow eyes, fever, chills.' },
      { id: 'alcohol', label: 'Alcohol', icon: 'glass', how: 'it poisons the gland cells. About 2 in 10.', do: 'ask about the last drink. Watch for withdrawal.' },
      { id: 'fat', label: 'Triglycerides', icon: 'droplets', how: '<b>over 1,000 mg/dL</b>, fat in the blood breaks down into acids that burn.', do: 'milky blood in the tube? Tell the team and the lab.' },
      { id: 'ercp', label: 'After ERCP', icon: 'pcscope', how: 'the scope irritates the exit.', do: 'new strong belly pain after ERCP: call, ask for a lipase.' },
      { id: 'drug', label: 'Drugs', icon: 'pill', how: 'azathioprine, valproic acid, mesalamine, ACE inhibitors.', do: 'go through the med list. Ask what to stop.' },
      { id: 'calcium', label: 'High calcium', icon: 'pcca', how: 'calcium switches the enzymes on. Often an overactive parathyroid.', do: '<b>a normal calcium now can be a falling high one.</b> Ask which fluid: lactated Ringer’s holds some calcium.' }
    ],
    stages: [
      { label: 'Wake up', text: 'enzymes should wake up in the bowel. Now they <b>wake up inside the gland</b> and digest it.' },
      { label: 'Leak here', text: 'swelling, fluid, <b>dead tissue, bleeding</b>.' },
      { label: 'Body', text: 'vessels leak everywhere. <b>This is what brings the patient to the ICU.</b>' }
    ]
  };

  /* ---------- 2) diagnose ---------- */
  D.pcdx = {
    start: { pain: true, x: 8, scan: false },
    yes: 'This is pancreatitis.', no: 'Not proven yet. Keep looking.',
    level: 'Lipase 900 or 9,000: <b>the height doesn’t show how sick he is.</b> No need for a daily lipase.',
    note: 'Upper belly pain also means: heart attack? Get an EKG. Amylase can be normal when triglycerides are high: trust lipase.'
  };

  /* ---------- 3) how bad ---------- */
  D.pcbad = {
    tabs: ['Grade', 'BISAP score', 'Hct + BUN'],
    grade: { h: 30, local: true, tiers: [
      { tag: 'Mild', sev: 'normal', text: 'No organ failure, no damage around it. Most go home within a week.' },
      { tag: 'Moderate', sev: 'moderate', text: 'An organ failed but <b>recovered within 48 h</b>, or there is damage near the pancreas.' },
      { tag: 'Severe', sev: 'critical', text: '<b>Lungs, kidneys or BP fail for more than 48 h.</b> ICU. This group dies most often.' }
    ] },
    bisap: {
      on: [true, false, true, false, true],
      items: [
        { label: 'BUN over 25', sub: 'mg/dL' }, { label: 'Impaired mind', sub: 'confused, sleepy' }, { label: 'SIRS', sub: '2 of 4: temp, HR, RR, WBC' }, { label: 'Age over 60', sub: '' }, { label: 'Pleural effusion', sub: 'on X-ray or CT' }
      ],
      risk: ['0.1–0.2%', '0.5–0.7%', '2%', '5–8%', '13–19%', '23–27%'],
      low: 'Low, not zero. Look again every shift.', high: '<b>3 or more: high risk.</b> Ask about the ICU.'
    },
    trend: { hct: 46, b0: 19, b24: 27, cut: 44, high: 20, texts: {
      none: '<b class="bw-sevt">No warning here.</b> The blood is not thick, BUN is not high and not rising. Keep watching.',
      high: '<b class="bw-sevt">Not rising, but still high.</b> BUN of 20 or more is a warning by itself. Check urine and creatinine, tell the team.',
      one: '<b class="bw-sevt">A warning.</b> Look at the patient and the urine. Is the fluid still right?',
      both: '<b class="bw-sevt">Both: call.</b> In a study of 1,612 patients, <b>over half</b> of this group got lasting organ failure.'
    } },
    notes: [
      'Revised Atlanta grades, in our own words. You only know the grade after 48 h, so watch closely until then.',
      'SIRS: under 96.8 or over 100.4 °F, HR over 90, RR over 20 (or PaCO₂ under 32), WBC under 4,000 or over 12,000. Score the first 24 h. It misses some patients. <b>Ranson</b> is the old score: 11 items, not finished until 48 h.',
      'Thick blood (high Hct) = fluid has leaked out. A high or rising BUN = dry, or kidneys in trouble. BISAP counts BUN only when it is over 25.'
    ]
  };

  /* ---------- 4) fluid ---------- */
  D.pcfluid = {
    kg: 80, dry: true,
    note: 'Lactated Ringer’s, rates from the 2022 WATERFALL trial (249 patients, <b>not very sick yet at the start</b>): <b>more fluid gave more overload and no benefit.</b> A patient in shock needs a different plan: call. ACG 2024 also suggests a moderate rate, with extra boluses if the patient is dry. The order rules. Very heavy patient, heart or kidney failure: ask first.',
    levels: [
      { tag: 'Far too little', sev: 'critical', hr: '128', uo: '10 mL/h', bun: 'rises', hct: '48', see: 'dry mouth, cool hands, low BP. The pancreas gets no blood either.', do: 'call. Bolus per order, look again after it.' },
      { tag: 'Too little', sev: 'moderate', hr: '112', uo: '25 mL/h', bun: 'rises', hct: '45', see: 'dark urine, still a fast heart.', do: 'tell the team. Ask: “Bolus, or a higher rate?”' },
      { tag: 'Enough', sev: 'normal', hr: '92', uo: '50 mL/h', bun: 'falls', hct: '39', see: 'clear lungs, soft belly, warm hands.', do: 'ask to <b>lower the rate</b>. Urine goal: over 0.5 mL/kg/h.' },
      { tag: 'Too much', sev: 'severe', hr: '104', uo: '45 mL/h', bun: 'falls', hct: '33', see: 'crackles, more oxygen, swelling, belly grows.', do: 'don’t just keep running it. Sit up, call, ask to slow or stop.' },
      { tag: 'Drowning', sev: 'critical', hr: '126', uo: '8 mL/h', bun: 'rises', hct: '32', see: '<b>tight belly + no urine + stiff lungs.</b> It looks dry, but it is pressure.', do: '<b>no reflex bolus.</b> Measure bladder pressure, call. See <a href="' + ACS + '">Compartment syndrome</a> and <a href="' + ARDS + '">ARDS</a>.' }
    ]
  };

  /* ---------- 5) clock ---------- */
  D.pcclock = {
    start: 0,
    phases: [
      { label: 'Day 0–2', sub: 'leak', sev: 'severe', lead: '<b>Fluid leaves the vessels.</b> Vitals and urine every hour.', items: [
        { pin: [218, 92], label: 'Left lung base', text: 'fluid, quiet breath sounds, SpO₂ falls' },
        { pin: [150, 108], label: 'Low Ca²⁺', text: 'dead fat grabs the calcium: tingling, cramps, long QT' },
        { pin: [200, 122], label: 'High glucose', text: 'the insulin maker is hurt. Check per protocol' },
        { pin: [110, 162], label: 'Kidneys', text: 'under 0.5 mL/kg/h? Call' }] },
      { label: 'Wk 1', sub: 'organs', sev: 'critical', lead: '<b>Organs fail from the inflammation,</b> often without any infection. Fever alone is no proof.', items: [
        { pin: [128, 54], label: 'ARDS', text: 'both lungs wet and stiff, FiO₂ climbs' },
        { pin: [174, 166], label: 'Belly pressure', text: 'tight, urine down, vent pressures up' },
        { pin: [240, 160], label: 'Bruise at flank or navel', text: 'rare (about 1 in 100), late. <b>No bruise proves nothing</b>' }] },
      { label: 'Wk 2–4', sub: 'infection', sev: 'critical', lead: '<b>Better, then worse again?</b> Think infected dead tissue.', items: [
        { pin: [208, 98], label: 'Infected dead tissue', text: 'new fever, WBC up, organs fail again. <b>Gas bubbles on CT</b>' },
        { pin: [258, 122], label: 'Splenic vein clot', text: 'blood detours through stomach veins: <b>varices can bleed</b>' }] },
      { label: 'Wk 5+', sub: 'wall', sev: 'severe', lead: '<b>A wall has formed.</b> Safer to drain now, new dangers too.', items: [
        { pin: [226, 158], label: 'Pseudocyst', text: 'bag of juice: full after two bites, vomiting. Many heal alone' },
        { pin: [172, 100], label: 'Pseudoaneurysm', text: 'juice eats into an artery. <b>A small bleed warns of a big one: call, CT angiography</b>' }] }
    ]
  };
  D.pcca = {
    title: 'Low calcium: tap to test',
    a: { name: 'Chvostek', how: 'Tap the cheek in front of the ear', yes: 'Mouth and eye twitch. Some healthy people do this too.' },
    b: { name: 'Trousseau', how: 'Tap: cuff above systolic, 3 min', yes: 'Hand cramps shut. The better test of the two.' },
    text: '<b>Ask for an ionized Ca²⁺ and an EKG.</b> Calcium is given for symptoms, a long QT or a low ionized value, per order. Not for a low total alone: low albumin fools it.'
  };
  D.pcstep = {
    title: 'Infected? Step up, don’t rush',
    steps: [{ label: 'Antibiotics', text: 'and wait, if stable' }, { label: 'Drain', text: 'best at about 4 weeks' }, { label: 'Clean out', text: 'only if still sick' }],
    note: 'With a wall there is less bleeding. In one trial, <b>about 4 in 10 who waited never needed a drain.</b> Crashing? Then the team drains earlier.'
  };

  /* ---------- 6) treat ---------- */
  D.points = { items: [
    { icon: 'syringe', label: 'Pain: opioids OK', sev: 'normal', text: '<b>Myth: “morphine makes it worse.”</b> Studies don’t show it. Treat the pain, rescore, watch breathing. Use the lowest dose that works.' },
    { icon: 'gi', label: 'Feed early', sev: 'normal', text: '<b>Hungry and not vomiting? Low-fat food within 24–48 h.</b> Don’t wait for a normal lipase. Can’t eat by day 3? <a href="' + NGT + '">Feeding tube</a>, stomach or bowel.' },
    { icon: 'block', label: 'No routine TPN', sev: 'severe', text: 'An empty gut lets germs through, and the line brings more. TPN only if the gut can’t be used.' },
    { icon: 'virus', label: 'No “just in case” antibiotics', sev: 'severe', text: 'They don’t prevent infection of dead tissue. <b>Give them for an infection:</b> gas on CT, positive culture, sepsis, infected ducts.' },
    { icon: 'pcstone', label: 'Gallstones', sev: 'critical', text: '<b>Fever + yellow + pain = infected ducts: ERCP within 24 h.</b> Without that, no rushed ERCP. Mild attack: gallbladder out <b>before going home</b>, or it comes back.' },
    { icon: 'droplets', label: 'Triglycerides over 1,000', sev: 'severe', text: '<b>Many teams use an insulin drip, often with dextrose.</b> It clears fat, not only sugar. No agreed standard: follow the order. Common goal: under 500. Glucose hourly, K⁺ often. See <a href="' + INS + '">Insulin drip</a>. Plasma exchange: only selected patients.' },
    { icon: 'pcca', label: 'Calcium', sev: 'moderate', text: 'Low total Ca²⁺, no symptoms, ionized fine: <b>leave it.</b> Tingling, cramps, long QT: replace per order. Check Mg²⁺ too.' }
  ] };

  /* ---------- 7) meds ---------- */
  D.meds = {
    labels: { give: 'Do', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'f',
    groups: [{ id: 'f', label: 'Fluid' }, { id: 'p', label: 'Pain' }, { id: 'c', label: 'Calcium' }, { id: 'i', label: 'Insulin' }],
    items: [
      { id: 'lr', group: 'f', name: 'Lactated Ringer’s', icon: 'droplets', tag: 'first choice', dose: 'Often 1.5 mL/kg/h. Dry: 10 mL/kg bolus first',
        give: ['<b>Every hour: vitals, lungs, urine.</b> BUN and Hct within 6 h, then at 12 and 24 h, per order', 'Ask for an end or a new rate each time'], hold: ['<b>Crackles, SpO₂ falls, tight belly: call before the next bag</b>', 'Heart failure, dialysis: lower goal, ask'] },
      { id: 'hyd', group: 'p', name: 'Hydromorphone', icon: 'syringe', tag: 'high alert', dose: 'Often 0.2–0.5 mg IV, per order',
        give: ['Pain and sedation score before and after', 'PCA works well in awake patients'], hold: ['Hard to wake, RR under 10: stop, call', 'No stool, more bloating: it slows the gut'] },
      { id: 'cag', group: 'c', name: 'Calcium gluconate', icon: 'pcca', tag: 'symptoms', dose: 'With cramps or long QT: often 1–2 g IV over 10 min. No symptoms: slower, or none',
        give: ['On the monitor, in a good vein', 'Recheck ionized Ca²⁺'], hold: ['Slow heart: stop, call', '<b>Never in one line with ceftriaxone or bicarbonate</b>', 'On digoxin? Tell the team first'] },
      { id: 'ins', group: 'i', name: 'Regular insulin drip', icon: 'pump', tag: 'high alert', dose: 'For triglycerides: often 0.1–0.25 units/kg/h, protocols differ',
        give: ['<b>K⁺ first.</b> Two-person check', 'Dextrose with it, unless glucose is high'], hold: ['Glucose under 70: stop, treat, call', 'Triglycerides at goal: ask to stop'] }
    ]
  };

  /* ---------- 8) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Ms. A and Mr. C both have a low BP. <b>Day 1: she leaks. Day 19: he is septic.</b> The day tells you where to look first.',
    extras: [{ key: 'glu', label: 'Glucose', unit: 'mg/dL', dec: 0 }, { key: 'uo', label: 'Urine', unit: 'mL/h', dec: 0 }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 125 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 120 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 29 }, glu: { lo: 70, hi: 180, critLo: 60, critHi: 300 }, uo: { lo: 30, hi: 300, critLo: 15 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients.',
    stages: [
      { id: 'a', label: 'Ms. A: day 1', short: 'Ms. A', sub: 'Leaking', sev: 'severe', tag: 'Dry',
        vitals: { hr: 122, sbp: 98, dbp: 56, spo2: 93, rr: 26, pleth: 0.55, rhythm: 'sinus', glu: 188, uo: 22 },
        patient: { pallor: 0.4, mental: 1, rr: 26, neck: -0.6, urine: 0.15, conc: 0.9, sweat: 0.6, dry: 0.7, airway: 'nc' },
        info: { story: '44, gallstones. Lipase 2,600. Hct 47%, BUN 22 → 29.', plan: 'Fluid, pain, oxygen' } },
      { id: 'b', label: 'Mr. B: milky blood', short: 'Mr. B', sub: 'Milky blood', sev: 'moderate', tag: 'Triglycerides',
        vitals: { hr: 106, sbp: 126, dbp: 74, spo2: 95, rr: 21, pleth: 0.8, rhythm: 'sinus', glu: 268, uo: 55 },
        patient: { pallor: 0.1, mental: 0, rr: 21, neck: 0, urine: 0.5, conc: 0.5, sweat: 0.3 },
        info: { story: '39, diabetes. Triglycerides 3,900, amylase normal, lipase 1,150. K⁺ 3.6.', plan: 'Insulin drip, K⁺, glucose hourly' } },
      { id: 'c', label: 'Mr. C: day 19', short: 'Mr. C', sub: 'Infected', sev: 'critical', tag: 'Sepsis',
        vitals: { hr: 124, sbp: 88, dbp: 48, spo2: 91, rr: 29, pleth: 0.5, rhythm: 'sinus', glu: 204, uo: 14 },
        patient: { pallor: 0.2, mental: 2, rr: 29, neck: -0.3, urine: 0.1, conc: 0.8, flush: 0.7, sweat: 0.7, airway: 'nc' },
        info: { story: '57, alcohol. He was better last week. Now 102.6 °F, and gas bubbles on CT.', plan: 'Cultures, antibiotics, call surgery and GI' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'brain', title: 'Mind and mouth', short: 'Mind', look: ['Confused? Tingling lips?'], now: ['Awake, dry lips, restless from pain', 'Clear. Thirsty', 'New confusion: he pulls at the oxygen'] },
      { id: 'lungs', x: 330, y: 60, ax: 262, ay: 172, icon: 'lungs', title: 'Lungs', short: 'Lungs', look: ['Listen low on the left'], now: ['Quiet left base, shallow breaths', 'Clear. It hurts to breathe deep', 'Crackles, 4 L oxygen'] },
      { id: 'belly', x: 500, y: 200, ax: 310, ay: 206, icon: 'gi', title: 'Belly', short: 'Belly', look: ['Tight? Growing?'], now: ['Sore on top, through to the back', 'Sore on top. Small yellow fat bumps on the arms', 'Full on the left, tender'] },
      { id: 'blood', x: 470, y: 110, ax: 384, ay: 212, icon: 'blood', title: 'IV and blood tube', short: 'Blood', look: ['Look at the tube'], now: ['Dark, thick: Hct 47%', 'Looks like strawberry milk. Warn the lab', 'Lactate 4.4'] },
      { id: 'urine', x: 470, y: 300, ax: 380, ay: 262, icon: 'droplets', title: 'Urine', short: 'Urine', look: ['Goal over 0.5 mL/kg/h'], now: ['22 mL, dark', '55 mL', '14 mL in the last hour'] }
    ]
  };

  /* ---------- 9) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'gauge', label: 'Tight belly, urine stops', when: 'after liters of fluid', sev: 'critical', signs: ['Vent pressures up, BP down'], do: ['No reflex bolus. Bladder pressure, call', '<b>Say:</b> “Her belly is tight, 10 mL urine in 2 hours. I am worried about compartment syndrome.”'] },
      { icon: 'lungs', label: 'Needs more oxygen each hour', when: 'days 1–7', sev: 'critical', signs: ['RR over 30, both lungs wet'], do: ['Sit up, oxygen, call. Ask about the fluid rate'] },
      { icon: 'thermo', label: 'Fever and worse again', when: 'week 2 or later', sev: 'critical', signs: ['Infected dead tissue until proven otherwise'], do: ['Cultures, lactate, antibiotics per order, CT'] },
      { icon: 'blood', label: 'Blood in drain, vomit or stool', when: 'later weeks', sev: 'critical', signs: ['Even a little, even if it stops'], do: ['Call now, two IVs, type and screen. Ask for CT angiography'] },
      { icon: 'thermo', label: 'Yellow + fever + pain', when: 'gallstones', sev: 'critical', signs: ['Infected bile ducts, BP can crash'], do: ['Cultures, antibiotics, ERCP within 24 h'] }
    ]
  };

  /* ---------- 10) mini case ---------- */
  D.case = {
    title: 'Ms. R, 52, 70 kg',
    intro: 'Belly pain since dinner, straight through to the back. Lipase 3,100, gallstones on ultrasound. Dry mouth, dark urine.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'uo', label: 'Urine', unit: 'mL/h' }, { key: 'bun', label: 'BUN', unit: 'mg/dL' }, { key: 'map', label: 'MAP', unit: 'mmHg' }],
    ranges: { uo: { lo: 35, hi: 300, critLo: 15 }, bun: { lo: 7, hi: 20, critHi: 40 }, hr: { lo: 60, hi: 100, critHi: 130 } },
    start: { hr: 124, sbp: 94, dbp: 56, spo2: 95, uo: 18, bun: 24 },
    steps: [
      { label: 'Fluid', cue: 'The order: lactated Ringer’s 10 mL/kg now, then 1.5 mL/kg/h. What do you set?', options: [
        { text: '700 mL bolus, then 105 mL/h', ok: true, why: '10 × 70 = 700 mL. 1.5 × 70 = 105 mL/h. She is dry, so the bolus is right.' },
        { text: '1,400 mL bolus, then 210 mL/h', why: 'That is 20 mL/kg and 3 mL/kg/h: the aggressive plan that caused more overload.' },
        { text: '700 mL bolus, then 210 mL/h', why: 'The bolus is right. 1.5 × 70 is not 210.' },
        { text: 'No bolus, just 105 mL/h', why: 'She is dry: fast heart, low BP, dark urine. The bolus is ordered.' }], after: { hr: 104, sbp: 108, dbp: 62, uo: 45 } },
      { label: 'Pain', cue: 'Pain 9 of 10. IV hydromorphone is ordered. A coworker says: “Opioids make the pancreas worse.” What do you do?', options: [
        { text: 'Wait until the lipase starts to fall', why: 'The lipase does not decide about pain relief.' },
        { text: 'Give it, then rescore pain and breathing', ok: true, why: 'Studies found no more complications with opioids. Pain keeps her heart fast and her breaths shallow.' },
        { text: 'Give only half of the dose, to be safe', why: 'You can’t change an ordered dose by yourself. And she hurts.' },
        { text: 'Offer an ice pack and hold the opioid', why: 'Not enough for 9 of 10.' }], after: { hr: 96 } },
      { label: 'Overfilled', cue: '16 hours later. The pump ran at 250 mL/h, not 105: she got 4.7 L in all. Crackles, tight belly. <b>You sit her up, give oxygen and stop the wrong rate.</b> The resident says: “Low urine, give 1 L more.” Your answer?', vitals: { hr: 118, sbp: 102, dbp: 64, spo2: 87, uo: 12, bun: 31 }, options: [
        { text: 'Give it slowly, over about four hours', why: 'Still more fluid into full lungs and a tight belly.' },
        { text: 'Give it with a dose of furosemide', why: 'Two opposite orders at once. First find out why the urine stopped.' },
        { text: '“She is full. Can we check bladder pressure first?”', ok: true, why: 'Pressure is 17: high, not yet the syndrome. New fluid order, high-flow oxygen, NG suction. The rate error is reported.' },
        { text: 'Flush the catheter and check again in 2 h', why: 'Checking the catheter is right. Waiting with SpO₂ 87% is not.' }], after: { hr: 98, sbp: 112, dbp: 66, spo2: 94, uo: 40, bun: 26 } },
      { label: 'Tingling', cue: 'Day 2. Her lips tingle. Her hand cramps shut when the cuff squeezes. Total Ca²⁺ 6.8. What next?', options: [
        { text: 'Take the BP on the other arm from now on', why: 'The cramp is a warning, not a cuff problem.' },
        { text: 'EKG, ionized Ca²⁺, and call for IV calcium', ok: true, why: 'Ionized 0.86, QT long. She gets calcium gluconate per order. Mg²⁺ is low too and is replaced.' },
        { text: 'Calcium tablets with the next meal', why: 'Too slow for cramps and a long QT.' },
        { text: 'Nothing: low calcium is normal here', why: 'Common, yes. With symptoms it must be treated.' }] },
      { label: 'Food', cue: 'Day 3. Less pain, no vomiting. “I am hungry.” Lipase is still 1,400. The old order says NPO until lipase is normal. What do you say?', vitals: { hr: 86, sbp: 118, dbp: 70, uo: 60, bun: 16, spo2: 96 }, options: [
        { text: '“You must wait until the lipase is normal.”', why: 'That can take many days, and waiting does not help.' },
        { text: '“Can we start TPN today?”', why: 'Her gut works. TPN brings line infections.' },
        { text: '“Only ice chips until your surgery.”', why: 'Starving her before surgery for days helps nobody.' },
        { text: '“She is hungry. Can she start low-fat food?”', ok: true, why: 'She eats and stays well. Her gallbladder comes out before she goes home.' }] }
    ],
    summary: '<b>Take-home:</b> check the rate on the pump, treat the pain, <b>stop when she is full</b>, treat calcium when it shows, and feed early.'
  };

  /* ---------- 11) quiz ---------- */
  D.quiz = [
    { tag: 'Fluid', plan: [TP.pan, TP.lytes],
      q: 'An 80 kg patient with pancreatitis is not dry. The order: lactated Ringer’s 1.5 mL/kg/h. Which pump rate is correct?',
      options: ['80 mL/h', '120 mL/h', '160 mL/h', '240 mL/h'], answer: 1,
      why: '1.5 × 80 = 120 mL/h. 240 mL/h would be 3 mL/kg/h, the aggressive rate that caused more fluid overload.' },
    { tag: 'Lipase', plan: [TP.pan, TP.emerg],
      q: 'Day 2. Lipase fell from 4,200 to 900. Urine is 12 mL/h, creatinine 1.0 → 2.4, SpO₂ 89% on 6 L. How should the nurse read this?',
      options: ['Getting better: the enzyme is falling', 'No change: wait for tomorrow’s lipase', 'Getting worse: two organs are failing', 'A lab error: repeat the lipase now'], answer: 2,
      why: 'Lipase helps with the diagnosis only. Organs show how bad it is. If they fail for more than 48 hours, it is severe pancreatitis.' },
    { tag: 'BISAP', plan: [TP.pan],
      q: 'First day, age 67, alert, BUN 32 mg/dL. HR 112, RR 26. X-ray: left pleural effusion. What is the BISAP score?',
      options: ['2', '3', '4', '5'], answer: 2,
      why: 'BUN over 25, SIRS (HR and RR), age over 60 and effusion: 4 points. The mind is clear, so no fifth point. 3 or more is high risk.' },
    { tag: 'Trend', plan: [TP.pan, TP.lytes],
      q: 'Which pair of results should worry the nurse MOST on the second day?',
      options: ['Hct 47% on arrival, BUN 18 → 29', 'Hct 38% on arrival, BUN 24 → 15', 'Lipase 6,000 on arrival, now 5,100', 'Glucose 190 on arrival, now 170'], answer: 0,
      why: 'Thick blood on arrival plus a rising BUN: over half of these patients had lasting organ failure in a large study. The lipase height means little.' },
    { tag: 'Question it', plan: [TP.pan],
      q: 'Day 4 of severe pancreatitis. CT shows dead tissue without gas. Cultures are negative, no sepsis. Which order should the nurse question?',
      options: ['Tube feeding into the stomach', 'IV hydromorphone for pain', 'Meropenem to prevent infection', 'Turning the lactated Ringer’s down'], answer: 2,
      why: 'Antibiotics just to prevent infection of dead tissue are not recommended. They are for a proven or strongly suspected infection.' },
    { tag: 'Week 3', plan: [TP.pan, TP.emerg],
      q: 'Day 18. The patient was improving. Now 102.4 °F, HR 118, BP 90/50. CT shows gas bubbles in the dead tissue. What does the nurse expect FIRST?',
      options: ['Cultures and IV antibiotics', 'Open surgery within the hour', 'TPN and bowel rest for a week', 'Repeat lipase every six hours'], answer: 0,
      why: 'Gas means infected dead tissue. Cultures and antibiotics start now. A drain comes next if needed, best when a wall has formed, at about 4 weeks. Open surgery is the last step.' },
    { tag: 'Gallstones', plan: [TP.pan, TP.emerg],
      q: 'A patient with gallstone pancreatitis has new chills, 103 °F, yellow eyes and BP 92/50. Besides antibiotics and fluid, what should be planned?',
      options: ['Gallbladder surgery in six weeks', 'ERCP within 24 hours', 'Plasma exchange today', 'A CT scan in one week'], answer: 1,
      why: 'Fever, yellow skin and pain with low BP = infected bile ducts. The duct must be opened: ERCP within 24 hours. Without this infection, early ERCP is not needed.' },
    { tag: 'Warning bleed', plan: [TP.pan, TP.emerg],
      q: 'Week 6. The drain shows 40 mL of fresh blood, then clears. HR 94, BP 122/70. What is the BEST action?',
      options: ['Chart it and check the drain in 4 hours', 'Flush the drain to keep it open', 'Clamp the drain to stop the bleeding', 'Call now and expect CT angiography'], answer: 3,
      why: 'Pancreas juice can eat into an artery. A small bleed may warn of a massive one, even with normal vital signs. A clamp only hides the blood.' }
  ];

  D.refs = {
    list: [
      'Tenner S, et al. American College of Gastroenterology guidelines: management of acute pancreatitis. Am J Gastroenterol. 2024;119(3):419-437. doi:10.14309/ajg.0000000000002645',
      'de-Madaria E, et al. Aggressive or moderate fluid resuscitation in acute pancreatitis (WATERFALL). N Engl J Med. 2022;387(11):989-1000. PMID 36103415.',
      'International Association of Pancreatology revised guidelines on acute pancreatitis 2025. Pancreatology. 2025;25(6):770-814. doi:10.1016/j.pan.2025.04.020',
      'Banks PA, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification. Gut. 2013. doi:10.1136/gutjnl-2012-302779',
      'Wu BU, et al. The early prediction of mortality in acute pancreatitis: a large population-based study. Gut. 2008;57(12):1698. PMID 18519429.',
      'Wu BU, et al. Blood urea nitrogen in the early assessment of acute pancreatitis: an international validation study. Arch Intern Med. 2011;171(7):669-676. PMID 21482842.',
      'Koutroumpakis E, et al. Admission hematocrit and rise in blood urea nitrogen at 24 h outperform other laboratory markers. Am J Gastroenterol. 2015. PMID 26553208.',
      '2019 WSES guidelines for the management of severe acute pancreatitis. World J Emerg Surg. 2019. doi:10.1186/s13017-019-0247-0',
      'Baron TH, et al. AGA clinical practice update: management of pancreatic necrosis. Gastroenterology. 2020. doi:10.1053/j.gastro.2019.07.064',
      'Boxhoorn L, et al. Immediate versus postponed intervention for infected necrotizing pancreatitis (POINTER). N Engl J Med. 2021;385(15):1372-1381. doi:10.1056/NEJMoa2100826',
      'Long-term outcome of immediate versus postponed intervention in patients with infected necrotizing pancreatitis (POINTER). PMCID PMC10922655.',
      'Opioids for acute pancreatitis pain. Cochrane Database Syst Rev. 2013. doi:10.1002/14651858.CD009179.pub2',
      'Treating hypertriglyceridemia-induced pancreatitis with intravenous insulin and plasmapheresis. PMCID PMC9652119.',
      'StatPearls. Acute pancreatitis (NBK482468).',
      'Merck Manual. Bedside index of severity in acute pancreatitis (BISAP) score; Some causes of acute pancreatitis.',
      'UCSF Hospital Handbook. Hypocalcemia.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search summaries, excerpts and abstracts only, not the full texts. For the 2025 international guideline only the title and topics were seen, no recommendation. Sources differ on: the death rate per BISAP score, the insulin dose for triglycerides (no agreed standard, and one 2025 review questions insulin when glucose is normal) and the urine goal (over 0.5 or over 1 mL/kg/h). Common teaching without a source opened: relief when leaning forward, lactated Ringer’s with high calcium, calcium line rules. The numbers in the “Is it enough?” slider are a teaching example. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, pharmacy and your institution\'s protocols.'
  };

  window.SHOCK_DATA = D;
})();
