/*
 * Acute GI hemorrhage: FULL-format lesson (test plan I.C.3c). Page data for ShockUI + CardioUI + LessonUI + GibUI (component formats: notes
 * at the top of assets/shock/shock.js, assets/cardio/cardio.js, assets/lesson/lesson.js and assets/gi/gib.js).
 *
 * CLINICAL VALUES AND WHERE THEY COME FROM   [F] = full text read, [S] = abstract, guideline summary or label summary only
 *   Varices: vasoactive drug as soon as possible, 2-5 days; hemoglobin goal 7-8; antibiotics from admission, ceftriaxone 1 g every 24 h;
 *     scope within 12 h after resuscitation; erythromycin 250 mg IV 30-120 min before the scope unless QT long; airway before the scope if
 *     drowsy or vomiting blood; banding; TIPS within 72 h (ideally 24 h) for selected high-risk patients; balloon only as a bridge; lactulose
 *     to clear blood; no plasma to correct the INR; no TXA ........ Baveno VII 2022 [F]. Baveno VIII 2026 [S] keeps the 12 h, 7-8 and 2-5 day
 *     numbers and allows shorter or no antibiotics in some Child-Pugh A patients.
 *   Octreotide 50 mcg IV bolus (may repeat in the first hour), then 50 mcg/h 2-5 days; antibiotics at most 7 days; banding again about every
 *     2 weeks until gone; beta-blocker after recovery; PPI stopped once varices are confirmed; vasopressin / terlipressin more side effects
 *     .............................................................. Mohanty + Garcia-Tsao 2024 [F]
 *   Glasgow-Blatchford points ..................................... Budimir 2017 [F] (mmol/L table; mg/dL cut-offs from two calculators [S]);
 *     0-1 = very low risk, may go home ............................ ACG 2021 [S], Budimir 2017 [F]
 *   Ulcer: transfuse under 7; scope within 24 h; erythromycin 250 mg; high-dose PPI 3 days (drip or divided doses) after scope treatment, then
 *     twice daily to 2 weeks ...................................... ACG 2021 [S]; ESGE 2026 [S] (scope within 24 h, not routinely under 12 h; restart
 *     blood thinner as soon as controlled, preferably within or soon after 7 days)
 *   PPI 80 mg first either way, then 8 mg/h or 40 mg 2-4 times a day, 3 days ... ACG 2021 as summarized in J Hosp Med [S] (another summary leaves out
 *     the 80 mg for the divided doses)
 *   Transfusion: 7 for most, 8 with heart disease ................. AABB 2023 [S]. Heart attack now: higher goal may help (MINT) [S]
 *   Blood thinner bleeds: no routine reversal; life-threatening: PCC for warfarin over plasma, PCC selectively for apixaban / rivaroxaban taken
 *     within 24 h; guideline suggests against vitamin K for GI bleeding; no platelets just because of aspirin / clopidogrel; aspirin for
 *     known heart disease: keep, or restart the day bleeding stops . ACG-CAG 2022 [F]. (The coagulopathies lesson lists vitamin K + PCC for major
 *     warfarin bleeding: sources differ, said on the page.) Andexanet alfa: withdrawn from the US market December 2025 (coagulopathies lesson).
 *   TXA: 12,009 patients, death from bleeding 3.7 vs 3.8 %, vein clots 0.8 vs 0.4 %, more seizures ............ HALT-IT 2020 [F]
 *   Lower GI: unstable = CT angiography first; upper scope if red stool + instability; stable = colonoscopy during the stay, not urgent; about 15 %
 *     of "lower" bleeds are upper; stop NSAIDs after diverticular bleeding ................. ACG 2023 [S]
 *   Stress ulcer prevention: platelets < 50, INR > 1.5, shock, chronic liver disease; stop when the risk is gone; ventilator alone no longer
 *     counted ..................................................... SCCM/ASHP 2024 as quoted in Amer 2026 [F]. But REVISE 2024 [S]: pantoprazole vs placebo on
 *     a ventilator, important upper GI bleeding 1.0 vs 3.5 %, no clear change in deaths. Both are said on the page.
 *   H. pylori: retest at least 4 weeks after treatment, PPI held 2 weeks before a breath or stool test ... ACG 2024 [S]
 *   Rebleeding: fresh blood, Hgb falling > 2 after it was stable, or fast HR + low BP ................. Orpen-Palmer 2022 [F]
 *   BUN:creatinine over 30 points to an upper source; melena strongly so ............... Srygley 2012 [S]
 *   Balloon tube: bridge up to 24 h; controls bleeding in about 80-90 % ................ Nadler 2017 [F]. Bedside steps (gastric balloon first, X-ray before
 *     full inflation, traction, scissors) and coming off (esophageal balloon down, traction off, then gastric balloon; gastric balloon never let down while the
 *     esophageal one is full; done by the provider) ... WRHA, LHSC and OpenAnesthesia procedure guides, Healthline [S]; volumes, pressures and timing left to the kit.
 *   Intubation in shock: arrest around intubation is more likely with low BP or low SpO2 beforehand; blood and pressor ready first
 *     .............................................................. April 2021 (NEAR registry) [S]; LITFL, upper GI bleed airway page [S]
 *   Blood-loss classes, 1:1:1, two 14-16 G IVs, MAP 65, shock index 0.9 ................ live Hypovolemic shock lesson
 *   Ionized calcium < 1.12 mmol/L, apixaban = 4-factor PCC per protocol ................ live Coagulopathies lesson
 *   Octreotide: slow heart rate, high or low glucose; erythromycin: QT, slow infusion; terlipressin: boxed warning, breathing failure, US label only
 *     for hepatorenal syndrome .................................... US labels [S]
 *   Site clues (Mallory-Weiss, angiodysplasia, diverticular, ischemic colitis, hemorrhoids), perforation signs, diet after banding: standard teaching [S]
 *
 * PATIENTS (every number on the page, in the simulator and in the 3D journey comes from these lines)
 *   Mr. U, 68 (he / him), 80 kg. Atrial fibrillation; apixaban 5 mg (last dose 6 h before arrival), metoprolol, naproxen for 3 weeks. Black stools 2 days, fainted.
 *     arrival  HR 88  BP 96/58 (MAP 71)  RR 22 SpO2 96  Hgb 11.8  lactate 3.1  urine 24   BUN 56, creatinine 1.2 (47:1), INR 1.2, platelets 214
 *     40 min   HR 94  BP 78/44 (MAP 55)  RR 26 SpO2 95  Hgb 6.9   lactate 5.2  urine 8
 *     2 units  HR 90  BP 92/54 (MAP 67)  Hgb 8.2;  + PCC and unit 3: HR 86 BP 104/60 (MAP 75) Hgb 8.4;  after the clip HR 78 BP 112/66;
 *     next day HR 74  BP 118/70 (MAP 86) Hgb 8.6  lactate 1.4  urine 52.   Shock index 88/96 = 0.92, 94/78 = 1.21.  GBS 4+3+2+0+1+2 = 12
 *   Ms. V, 54 (she / her), 62 kg. Cirrhosis from hepatitis C. Vomits bright red blood, drowsy.
 *     arrival  HR 122 BP 84/48 (MAP 60)  RR 26 SpO2 93  Hgb 8.1   lactate 4.2  urine 14   BUN 38, creatinine 0.9 (42:1), INR 1.7, platelets 68
 *     airway   HR 120 BP 86/50 (MAP 62)  RR 16 SpO2 98  Hgb 6.6;  red cells HR 110 BP 92/54 (MAP 67) Hgb 7.6;  octreotide HR 104 BP 96/56 (MAP 69)
 *     banded   HR 92  BP 106/62 (MAP 77) Hgb 7.6  lactate 1.8  urine 40.   Shock index 122/84 = 1.45.  GBS 4+6+3+1+0+0+2 = 16
 *   Ms. L, 34 (calculator only): BUN 14, Hgb 13.1, BP 118/74, HR 82: GBS 0
 */
(function () {
  'use strict';
  var D = {}, GI = '../../index.html#endo-heme-gi-renal-integ', COAG = '../hematology/coagulopathies.html#reverse', HYPO = '../shock/hypovolemic.html';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: GI },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: GI }, { label: '3c. Acute GI hemorrhage' }],
    end: 'Done with GI hemorrhage?',
    next: { pre: 'Next', label: 'Bowel emergencies', href: 'bowel-emergencies.html' },
    endLinks: [{ label: 'Watch: The hidden bleed (3D)', href: 'journey-gib.html', icon: 'play' },
      { label: 'Related: Hypovolemic shock (massive transfusion)', href: HYPO, icon: 'blood' },
      { label: 'Related: Coagulopathies (reversal)', href: '../hematology/coagulopathies.html', icon: 'clot' }]
  };

  D.page = {
    title: 'Acute GI hemorrhage',
    lead: 'A gut can hide liters of blood. Spot the loss early, protect the airway, give blood with a goal, and get the patient to the scope.',
    eyebrow: 'CCRN test plan · Gastrointestinal 3c',
    format: { type: 'full', min: 55 },
    hero: ['#2a0a10', '#8a1626', '#c9631a'],
    chips: ['Black stool = upper until proven', 'Airway before the scope', 'Hgb goal 7–8', 'Varices: octreotide + ceftriaxone', 'No TXA'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: the hidden bleed', sub: 'A short narrated 3D journey with the same two patients.', components: ['journey'] },
      { id: 'where', nav: 'Key picture', title: 'Where is it bleeding?', sub: 'Tap a number: blood color, clues, first move, fix.', components: ['tract', 'duo@updown'] },
      { id: 'loss', nav: 'How much?', title: 'How much is gone?', sub: 'Slide it. Then switch on the beta-blocker.', components: ['loss'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Pick a moment. Tap the numbers.', components: ['bedside'] },
      { id: 'risk', nav: 'Risk score', title: 'How risky is this bleed?', sub: 'Glasgow-Blatchford score, upper bleeds only.', components: ['gbs'] },
      { id: 'hour', nav: 'First hour', title: 'The first hour', sub: 'In this order. Many hands do it at once.', components: ['steps@hour'] },
      { id: 'fix', nav: 'Varices vs ulcer', title: 'Varices or ulcer? Two plans', sub: 'Tap a row to see why.', components: ['duo@fix', 'balloon'] },
      { id: 'lower', nav: 'Lower + prevention', title: 'Lower bleed + stress ulcers', sub: 'Stable or not? Then: who needs acid medicine?', components: ['duo@lower', 'spot'] },
      { id: 'after', nav: 'After the scope', title: 'After the scope', sub: 'What you watch, then the red flags.', components: ['points', 'redflags'] },
      { id: 'meds', nav: 'Drug cards', title: 'Drug and product cards', sub: 'Tap a card to flip it.', components: ['meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Two patients', sub: 'An ulcer on a blood thinner. Then varices.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  D.journey = {
    src: 'journey-gib.html?embed=1', href: 'journey-gib.html', title: '3D animation: the hidden bleed',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' }, maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    gib: 'Acute GI hemorrhage', liver: 'Hepatic failure/coma (e.g., portal hypertension, cirrhosis, esophageal varices, fulminant hepatitis, biliary atresia)',
    coag: 'Coagulopathies (e.g., ITP, DIC, HIT)', shock: 'Shock states', egd: 'EGD', tubes: 'gastrointestinal drains',
    blood: 'transfusion of blood products, exchange transfusions, massive transfusions', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    resp: 'Evaluate patient’s response to interventions', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability', family: 'Provide patient and family-centered care'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Gastrointestinal', icon: 'gi', items: ['c. ' + TP.gib, 'f. ' + TP.liver] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.egd, TP.tubes, TP.blood, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.emerg, TP.family] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Gastrointestinal sits in the area with Endocrine, Hematology/Immunology, Renal/GU and Integumentary: together 21% of the exam.'
  };

  /* ---------- key picture ---------- */
  D.tract = {
    start: 'ulcer',
    items: [
      { id: 'varix', x: 186, y: 56, label: 'Varices', sev: 'critical', up: ['red', 'bright red, a lot'], down: ['black', 'black, or red if fast'],
        clues: ['Cirrhosis: yellow skin, big belly, low platelets', 'Can empty liters in minutes'], first: 'Airway. Then octreotide and ceftriaxone, per order.', fix: 'Rubber bands within 12 h. TIPS if it fails.' },
      { id: 'mw', x: 196, y: 102, label: 'Mallory-Weiss tear', sev: 'moderate', up: ['red', 'red, after retching'], down: ['brown', 'usually normal'],
        clues: ['Hard vomiting <b>first</b>, blood <b>after</b>', 'Alcohol, pregnancy, any long vomiting'], first: 'Stop the vomiting. Check the QTc before ondansetron.', fix: 'Most stop on their own. Clip if not.' },
      { id: 'gast', x: 262, y: 108, label: 'Gastritis, stress', sev: 'moderate', up: ['coffee', 'coffee grounds'], down: ['black', 'dark, slow'],
        clues: ['Shock, low platelets, NSAIDs, alcohol', 'Slow ooze: Hgb drifts down'], first: 'Acid medicine. Treat the shock behind it.', fix: 'Fix the cause. The scope often has nothing to clip.' },
      { id: 'ulcer', x: 172, y: 180, label: 'Ulcer', sev: 'severe', up: ['coffee', 'coffee grounds or red'], down: ['black', 'black, sticky, foul'],
        clues: ['NSAID, aspirin, or the germ <i>H. pylori</i>', 'Belly pain may be absent, above all in older adults'], first: 'Hold the NSAID. Call about the blood thinner. PPI per order.', fix: 'Clip or heat. If it fails: embolization or surgery.' },
      { id: 'sb', x: 174, y: 272, label: 'Small bowel', sev: 'moderate', down: ['maroon', 'dark red or black'],
        clues: ['Upper scope and colonoscopy both clean', 'Older, kidney failure, aortic stenosis: fragile vessels'], first: 'Bleeding now? Expect CT angiography.', fix: 'Capsule camera, deep scope, or embolization.' },
      { id: 'isch', x: 292, y: 246, label: 'Ischemic colitis', sev: 'severe', down: ['maroon', 'bloody diarrhea'],
        clues: ['<b>Cramps first</b>, often on the left, then blood', 'After low BP, pressors, or aortic surgery'], first: 'Raise the flow: fluids, MAP. Rigid belly or rising lactate = surgeon now.', fix: 'Bowel rest and flow. Surgery for dead bowel.' },
      { id: 'div', x: 296, y: 334, label: 'Diverticular', sev: 'severe', down: ['maroon', 'sudden, large, red'],
        clues: ['<b>Painless</b>, sudden, a full toilet bowl', 'Older adult, often on an NSAID'], first: 'Two IVs, type and cross. Count the stools.', fix: 'Often stops alone. Clip or embolize if not. No more NSAIDs.' },
      { id: 'hem', x: 194, y: 392, label: 'Hemorrhoids', sev: 'normal', down: ['red', 'red on brown stool'],
        clues: ['On the paper, or drips after stool', 'In cirrhosis, rectal varices look the same and are dangerous'], first: 'Still check HR, BP and Hgb.', fix: 'Fiber, no straining, banding.' }
    ],
    note: 'Usual patterns. Any site can look different when it bleeds fast. Iron and bismuth also darken stool.'
  };
  D.updown = {
    title: 'Upper or lower, at a glance', icon: 'gi',
    cols: [{ label: 'Upper', sub: 'esophagus, stomach, duodenum', color: '#b3202c' }, { label: 'Lower', sub: 'colon and rectum', color: '#1c5fa8' }],
    rows: [
      { label: 'You see', icon: 'eye', cells: ['<b>Black, sticky stool.</b> Red or coffee-ground vomit', '<b>Red or maroon stool.</b> Clots in it'], why: 'Blood turns black when acid and gut bacteria work on it. Slow bleeding from the right colon can look dark too.' },
      { label: 'BUN ÷ creatinine', icon: 'flask', cells: ['<b>Over 30</b> points here', 'Usually not raised'], why: 'Blood in the gut is digested like a protein meal, so BUN climbs. Dehydration and low kidney flow raise it too.' },
      { label: 'Red stool AND shock', icon: 'bolt', cells: ['<b>Think fast upper bleed</b>', 'Possible, but rule out upper first'], why: 'Fast blood rushes through before it can turn black. About 15% of "lower" bleeds come from above. A clear stomach tube does not rule it out.' }
    ]
  };

  /* ---------- how much is gone (classes and vitals as in the Hypovolemic shock lesson) ---------- */
  D.loss = {
    start: 10, hgb: 13.8, beta: { label: 'On a beta-blocker' },
    pts: [
      { p: 0, hr: 78, sbp: 122, dbp: 78, rr: 16, uo: 60, skin: 'warm', mind: 'calm' }, { p: 10, hr: 96, sbp: 128, dbp: 84, rr: 18, uo: 42, skin: 'warm', mind: 'a bit uneasy' },
      { p: 14, hr: 99, sbp: 126, dbp: 88, rr: 20, uo: 32, skin: 'cooler', mind: 'uneasy' }, { p: 16, hr: 101, sbp: 122, dbp: 90, rr: 21, uo: 29, skin: 'cool, pale', mind: 'anxious' },
      { p: 22, hr: 114, sbp: 118, dbp: 92, rr: 24, uo: 25, skin: 'cool, pale', mind: 'anxious' }, { p: 30, hr: 120, sbp: 108, dbp: 84, rr: 29, uo: 20, skin: 'cool, pale', mind: 'anxious' },
      { p: 35, hr: 132, sbp: 82, dbp: 62, rr: 32, uo: 10, skin: 'cold, wet', mind: 'confused' }, { p: 40, hr: 140, sbp: 74, dbp: 56, rr: 35, uo: 5, skin: 'cold, wet', mind: 'confused' },
      { p: 45, hr: 148, sbp: 64, dbp: 50, rr: 38, uo: 2, skin: 'gray, cold', mind: 'drowsy' }
    ],
    levels: [
      { max: 14, label: 'Class I', sev: 'normal', tip: 'Looks fine. Dizzy on standing may be the only clue.' },
      { max: 30, label: 'II', sev: 'moderate', tip: '<b>BP still looks normal.</b> Fast heart, narrow pulse pressure, less urine.' },
      { max: 40, label: 'III', sev: 'severe', tip: '<b>Now the BP drops: late.</b> Blood, not more salt water.' },
      { max: 45, label: 'IV', sev: 'critical', tip: '<b>Life-threatening.</b> Massive transfusion now.' }
    ],
    note: 'Drawn example, about 70 kg. Classic shock classes, as in <a href="' + HYPO + '">Hypovolemic shock</a>. Real patients vary: age, drugs and speed of the bleed change the picture.'
  };

  /* ---------- bedside ---------- */
  var X_HGB = { key: 'hgb', label: 'Hgb', unit: 'g/dL', dec: 1 }, X_LAC = { key: 'lact', label: 'Lactate', unit: 'mmol/L', dec: 1 }, X_UO = { key: 'uo', label: 'Urine', unit: 'mL/h' };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 120 }, map: { lo: 70, hi: 105, critLo: 65 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critLo: 8, critHi: 30 },
    hgb: { lo: 12, critLo: 7 }, lact: { hi: 2, critHi: 4 }, uo: { lo: 40, critLo: 15 }
  };
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU · Bed 5', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Do not wait for a low hemoglobin. <b>Skin, urine, mind and the trend</b> tell you first.',
    pearls: [
      { icon: 'gauge', text: '<b>HR ÷ systolic BP over 0.9?</b> Look for hidden bleeding. Mr. U: 88 ÷ 96 = 0.92. <b>On a beta-blocker, under 0.9 does not clear the patient.</b>' },
      { icon: 'drop', text: '<b>The first Hgb lies.</b> 11.8, then 6.9 forty minutes later.' }
    ],
    extras: [X_HGB, X_LAC, X_UO], ranges: RANGES,
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients. <b>Mr. U:</b> 68, 80 kg, apixaban, metoprolol, naproxen. <b>Ms. V:</b> 54, 62 kg, cirrhosis.',
    stages: [
      { id: 'u0', label: 'Mr. U, arrival', short: 'Mr. U', sub: 'arrival', sev: 'severe', tag: 'Looks calm',
        vitals: { hr: 88, sbp: 96, dbp: 58, spo2: 96, rr: 22, temp: 36.6, pleth: 0.6, rhythm: 'afib', hgb: 11.8, lact: 3.1, uo: 24 },
        patient: { pallor: 0.5, sweat: 0.3, mental: 1, rr: 22, neck: -0.6, urine: 0.3, conc: 0.7, mottle: 0, crackles: 0 },
        info: { story: 'Black stools for 2 days. Fainted this morning.', labs: 'BUN 56 · creatinine 1.2 · INR 1.2 · platelets 214', plan: 'Two big IVs, type and cross, hold the drugs' } },
      { id: 'u1', label: 'Mr. U, 40 min later', short: 'Mr. U', sub: '40 min', sev: 'critical', tag: 'Shock',
        vitals: { hr: 94, sbp: 78, dbp: 44, spo2: 95, rr: 26, temp: 36.1, pleth: 0.3, rhythm: 'afib', hgb: 6.9, lact: 5.2, uo: 8 },
        patient: { pallor: 0.9, sweat: 0.8, mental: 2, rr: 26, neck: -0.9, urine: 0.08, conc: 0.9, mottle: 0.6, crackles: 0 },
        info: { story: 'A large black stool with red clots. Metoprolol keeps the HR at 94.', labs: 'BUN ÷ creatinine = 47', plan: 'Red cells now. Call for the scope' } },
      { id: 'v0', label: 'Ms. V, arrival', short: 'Ms. V', sub: 'arrival', sev: 'critical', tag: 'Varices',
        vitals: { hr: 122, sbp: 84, dbp: 48, spo2: 93, rr: 26, temp: 37.2, pleth: 0.35, rhythm: 'stach', hgb: 8.1, lact: 4.2, uo: 14 },
        patient: { pallor: 0.7, sweat: 0.6, mental: 2, rr: 26, neck: -0.7, urine: 0.12, conc: 0.9, mottle: 0.4, crackles: 0 },
        info: { story: 'Vomits bright red blood. Falls asleep between questions.', labs: 'BUN 38 · creatinine 0.9 · INR 1.7 · platelets 68', plan: 'Airway first. Octreotide + ceftriaxone' } }
    ],
    hotspots: [
      { id: 'mind', x: 130, y: 70, ax: 186, ay: 128, icon: 'brain', title: 'Mental status', short: 'Mind',
        look: ['Drowsy + vomiting blood = blood in the lungs next', 'In cirrhosis: also swallowed blood turning into ammonia'], now: ['Anxious, oriented', 'Slow answers, eyes closing', 'Drowsy, hands flap when held up'] },
      { id: 'mouth', x: 270, y: 70, ax: 204, ay: 156, icon: 'face', title: 'Vomit', short: 'Vomit',
        look: ['Red, coffee grounds, or clots? How much?', 'Suction on and working before you need it'], now: ['Dark specks, once', 'Nausea, no vomit', '500 mL bright red, more coming'] },
      { id: 'skin', x: 470, y: 130, ax: 308, ay: 213, icon: 'hand', title: 'Skin and IVs', short: 'Skin',
        look: ['Cool, pale, slow refill: the body is hiding blood loss', 'Two IVs, 14–16 G, and check they run'], now: ['Cool hands, refill 3 s', 'Cold, wet, refill 5 s', 'Yellow, cool, refill 4 s'] },
      { id: 'belly', x: 380, y: 90, ax: 268, ay: 222, icon: 'gi', title: 'Belly and stool', short: 'Belly',
        look: ['Rigid, or sudden severe pain: think hole in the gut', 'Look at the stool yourself. Record color and amount'], now: ['Soft, mildly sore. Black, sticky stool', 'Soft. 600 mL black with red clots', 'Large, fluid-filled, not tender'] },
      { id: 'urine', x: 540, y: 330, icon: 'kidney', title: 'Urine', short: 'Urine',
        look: ['Under 0.5 mL/kg/h: not enough flow to the kidneys'], now: ['24 mL/h, dark', '8 mL/h', '14 mL/h, tea colored'] }
    ]
  };

  /* ---------- Glasgow-Blatchford ---------- */
  D.gbs = {
    presets: [
      { label: 'Mr. U', sex: 'm', vals: { bun: 3, hgb: 2, sbp: 2, flags: ['mel', 'syn'] }, say: 'BUN 56, Hgb 11.8, BP 96/58, black stool, fainted. HR 88 scores nothing: thank the metoprolol.' },
      { label: 'Ms. V', sex: 'w', vals: { bun: 3, hgb: 2, sbp: 3, flags: ['hr', 'liv'] }, say: 'BUN 38, Hgb 8.1, BP 84/48, HR 122, liver disease.' },
      { label: 'Ms. L, 34', sex: 'w', vals: { bun: 0, hgb: 0, sbp: 0, flags: [] }, say: 'One streak of red after vomiting. BUN 14, Hgb 13.1, BP 118/74, HR 82.' }
    ],
    bands: [
      { min: 0, label: 'Very low risk', sev: 'normal', text: 'May be treated as an outpatient, if the provider agrees and nothing else worries you.' },
      { min: 2, label: 'Needs a hospital work-up', sev: 'moderate', text: 'Admit, trend, scope.' },
      { min: 7, label: 'Often needs blood or a procedure', sev: 'severe', text: 'Type and cross now. The higher the score, the more likely.' },
      { min: 12, label: 'High risk', sev: 'critical', text: 'ICU-level eyes. Fix the blood pressure, call the scope team early.' }
    ],
    note: '<b>Only 0–1 is a firm guideline cut-off.</b> The other steps are a teaching guide. The score never overrules the patient in front of you.'
  };

  /* ---------- first hour ---------- */
  D.hour = { steps: [
    { icon: 'lungs', title: 'Airway', bullets: ['Head up, suction on, oxygen', '<b>Vomiting blood + drowsy?</b> Call for a breathing tube <b>before</b> the scope'],
      warn: 'In shock, intubation drugs can drop the BP. Have blood running and a pressor ready first.' },
    { icon: 'syringe', title: 'Two big IVs + tubes', bullets: ['14–16 G × 2. No vein? IO or a large central line', '<b>Type and crossmatch</b>, CBC, INR, fibrinogen, BMP, lactate'] },
    { icon: 'blood', title: 'Blood with a goal', bullets: ['Transfuse <b>under 7</b>. With heart disease, often <b>under 8</b>', '<b>In shock: do not wait for the Hgb.</b> Massive transfusion: 1:1:1, warm, calcium'],
      warn: 'Varices: aim for 7–8 and stop. Overfilling restarts the bleed.', more: 'Goals: ACG 2021, AABB 2023, Baveno 2022 and 2026. A heart attack happening now may need a higher goal: ask. Ionized calcium: replace per protocol when under 1.12 mmol/L. <a href="' + HYPO + '">Massive transfusion steps</a>.' },
    { icon: 'block', title: 'Stop what makes it bleed', bullets: ['Hold NSAIDs and blood thinners. <b>Note the time of the last dose</b>', 'Hold BP pills. Heart aspirin: <b>ask</b>, do not just stop it'],
      more: '<b>Reversal is for life-threatening bleeds</b>, per protocol. Apixaban or rivaroxaban: 4-factor PCC (off-label). Andexanet alfa is off the US market. Warfarin: PCC over plasma. Vitamin K: the 2022 GI guideline suggests against it, other protocols still give it. Follow the order. Dabigatran: idarucizumab. <a href="' + COAG + '">Reversal table</a>.' },
    { icon: 'flask', title: 'Start the right drug', bullets: ['<b>PPI IV</b> for a likely ulcer', '<b>Cirrhosis?</b> Octreotide + ceftriaxone now. Do not wait for the scope'] },
    { icon: 'clock', title: 'Clear the view', bullets: ['<b>Erythromycin 250 mg IV</b>, 30–120 min before the scope', 'First: QTc, potassium, magnesium'] },
    { icon: 'search', title: 'Scope', bullets: ['Upper bleed: <b>within 24 h</b>. Varices: <b>within 12 h</b>', 'Resuscitate first. NPO, consent, blood in the room'], warn: 'Still unstable? The scope moves up, as soon as it is safe.' },
    { icon: 'x', title: 'Not routine', bullets: ['<b>Tranexamic acid:</b> no benefit, more clots and seizures', '<b>Stomach washing by NG tube:</b> does not improve outcome'], more: 'HALT-IT, 12,009 patients: death from bleeding 3.7% with TXA, 3.8% without. Vein clots 0.8% vs 0.4%. TXA has a place in early trauma, not here.' }
  ] };

  /* ---------- varices vs ulcer ---------- */
  D.fix = {
    cols: [{ label: 'Varices', sub: 'high pressure in veins', color: '#6b2fa0' }, { label: 'Ulcer', sub: 'hole into an artery', color: '#b3202c' }],
    rows: [
      { label: 'Drug now', icon: 'syringe', cells: ['<b>Octreotide</b> 50 mcg, then 50 mcg/h, 2–5 days', '<b>PPI:</b> drip or divided IV doses'], why: 'Octreotide tightens gut vessels, so less blood reaches the varices. Acid medicine protects the clot on an ulcer. A PPI before the scope is common, but has not been shown to save lives.' },
      { label: 'Antibiotic', icon: 'virus', cells: ['<b>Ceftriaxone 1 g daily</b>, up to 7 days', 'Only if <i>H. pylori</i> is found'], why: 'Infection is a main killer after a variceal bleed. Newer guidance allows a shorter course in some patients: follow the order.' },
      { label: 'Blood', icon: 'blood', cells: ['<b>Hgb 7–8, not higher</b>', 'Under 7. Heart disease: under 8'], why: 'More volume = more pressure in the varices = more bleeding. Plasma for a high INR in cirrhosis does the same and does not help.' },
      { label: 'Scope', icon: 'search', cells: ['Within 12 h: <b>rubber bands</b>', 'Within 24 h: <b>clip or heat</b>'], why: 'Stomach varices may be glued instead of banded.' },
      { label: 'It bleeds again', icon: 'bolt', cells: ['<b>TIPS.</b> Balloon tube as a bridge', '2nd scope, then <b>embolization</b> or surgery'], why: 'TIPS is a tunnel through the liver that drops the pressure. Some high-risk patients get it early, within 72 h. Watch for confusion after it.' },
      { label: 'Watch for', icon: 'brain', cells: ['<b>Confusion:</b> lactulose', 'Rebleed, above all <b>days 1–3</b>'], why: 'Blood in the gut becomes ammonia. Lactulose clears it out: aim for the ordered number of soft stools, often 2–3 a day.' },
      { label: 'Going home', icon: 'home', cells: ['<b>Beta-blocker</b>, more banding, no alcohol', '<b>No NSAIDs</b>, treat <i>H. pylori</i>, PPI'], why: 'The beta-blocker starts after the bleeding is controlled and BP allows, not in shock. Banding is repeated until the varices are gone.' }
    ]
  };
  D.balloon = {
    title: 'Balloon tube at the bedside', sub: 'Rare, last-resort bridge. Tap to open.',
    parts: [
      { id: 'air', x: 252, y: 44, label: 'Breathing tube first', sev: 'critical', text: 'Intubated and sedated before the balloon tube goes in.' },
      { id: 'gas', x: 178, y: 234, label: 'Stomach balloon', sev: 'info', text: '<b>Inflated first.</b> A little air, X-ray to prove it is in the stomach, then full, per the kit.' },
      { id: 'eso', x: 176, y: 144, label: 'Esophagus balloon', sev: 'severe', text: 'Only if it still bleeds. Pressure checked with a gauge: too much kills the tissue.' },
      { id: 'trac', x: 22, y: 126, label: 'Traction', sev: 'moderate', text: 'Gentle steady pull. Record the cm mark at the mouth. Check lips and nose for pressure injury.' },
      { id: 'sci', x: 316, y: 152, label: 'Scissors on the bed', sev: 'critical', text: 'They stay with the patient, on every trip.' }
    ],
    order: ['Suction above the balloons all the time', 'Head of bed up, mouth care, no pulling', 'Coming off (the provider does it): <b>esophagus balloon first</b>, then traction off, then the stomach balloon', '<b>Never empty the stomach balloon while the esophagus balloon is full:</b> it can slide up and block the airway', '<b>24 hours at most.</b> TIPS or the scope is already being arranged'],
    warn: '<b>Sudden choking or falling SpO₂:</b> the balloon has moved up and blocks the airway. <b>Cut across all the tubing and pull it out.</b> Call.',
    note: 'Volumes, pressures and traction weight differ by kit and hospital: follow yours. A stent in the esophagus is an option in some centers.'
  };

  /* ---------- lower bleed + stress ulcer ---------- */
  D.lower = {
    title: 'Red or maroon stool', icon: 'drop',
    cols: [{ label: 'Unstable', sub: 'fast HR, low BP, still pouring', color: '#b3202c' }, { label: 'Stable', sub: 'normal vitals, slowing', color: '#24733a' }],
    rows: [
      { label: 'First test', icon: 'search', cells: ['<b>CT angiography</b>, now', '<b>Colonoscopy</b>, this stay, not a rush'], why: 'CT finds the leak only while it is bleeding, so speed matters. Colonoscopy needs a cleaned-out bowel.' },
      { label: 'Next', icon: 'bolt', cells: ['Leak seen: <b>embolization</b>', 'Clip what bleeds'], why: 'Interventional radiology plugs the artery from inside. Afterwards watch the groin site, and the belly for dead bowel.' },
      { label: 'Do not forget', icon: 'warn', cells: ['<b>Upper scope</b> if the source is not clear', 'Trend the Hgb; transfuse under 7'], why: 'Red stool with shock can be a fast upper bleed.' },
      { label: 'You do', icon: 'hand', cells: ['Two IVs, blood, contrast allergy and kidney check', 'Bowel prep: watch falls, fluids, aspiration'], why: 'Bowel prep is liters of fluid. A weak or drowsy patient can fall or choke: ask about a feeding tube for the prep.' }
    ]
  };
  D.spot = {
    title: 'Stress ulcer protection?', prompt: 'A PPI or H2 blocker for this ICU patient?', cols: 2,
    options: [{ id: 'yes', label: 'Yes, ask' }, { id: 'no', label: 'No, or stop it' }],
    labels: { it: '', next: 'Next patient', perfect: 'perfect: right patient, right time.' },
    cases: [
      { clues: ['Septic <b>shock</b>, on norepinephrine'], answer: 'yes', why: 'Shock starves the stomach wall.' },
      { clues: ['Pneumonia, platelets <b>38</b>, INR 1.8'], answer: 'yes', why: 'Platelets under 50 or INR over 1.5 = coagulopathy.' },
      { clues: ['Knee surgery yesterday, eating dinner, no risk factors'], answer: 'no', why: 'Low risk and eating. The drug adds risk, not benefit.' },
      { clues: ['Shock ended 3 days ago, tube feeds at goal', 'Normal platelets and INR. Pantoprazole still active'], answer: 'no', why: 'The reason is gone. Ask to stop it before it goes home with the patient.' }
    ]
  };

  /* ---------- after the scope ---------- */
  D.points = { items: [
    { icon: 'drop', label: 'Rebleed', sev: 'critical', text: '<b>Days 1–3 are the danger days.</b> New red blood, HR up, BP down, or Hgb down more than 2 after it was steady. Black stool alone can last days: old blood.' },
    { icon: 'warn', label: 'A hole', sev: 'critical', text: 'Severe chest, neck or belly pain, a rigid belly, fever, or <b>crackling skin on the neck</b>. NPO, call now, expect X-ray or CT.' },
    { icon: 'lungs', label: 'Wake up', sev: 'severe', text: 'SpO₂, CO₂ if you have it, and a nurse who stays. NPO until awake <b>and the gag and swallow are back</b>.' },
    { icon: 'gi', label: 'Food', sev: 'moderate', text: 'Per order. After banding: often liquids, then soft food for a day or two. Hot, hard and crunchy food waits.' },
    { icon: 'syringe', label: 'Drugs', sev: 'info', text: '<b>Ulcer treated:</b> high-dose PPI about 3 days, then pills. <b>Banded:</b> octreotide goes on. Ask daily: when does the blood thinner restart? Often within about 7 days.' },
    { icon: 'book', label: 'Teach', sev: 'normal', text: 'No NSAIDs: read cold and flu labels. Black or red stool, fainting, or vomiting blood = 911. Finish all the <i>H. pylori</i> pills, then retest.' }
  ] };
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now', all: 'All' },
    items: [
      { icon: 'lungs', label: 'Drowsy and vomiting blood', when: 'any upper bleed', sev: 'critical', signs: ['Gurgling, falling SpO₂'], do: ['Turn on the side or sit up, suction', 'Call for intubation. BP low? Blood and a pressor ready first'] },
      { icon: 'pulse', label: 'Fast heart that settles', when: 'BP falling at the same time', sev: 'critical', signs: ['HR slows, patient gray and quiet'], do: ['<b>Not better: running out.</b> Massive transfusion, call'] },
      { icon: 'bolt', label: 'Bleeding again', when: 'first 3 days', sev: 'critical', signs: ['Fresh blood, HR up, Hgb down more than 2'], do: ['Call the scope team, crossmatch again', 'NPO, check both IVs'] },
      { icon: 'gi', label: 'Rigid belly', when: 'after a scope, or an ulcer', sev: 'critical', signs: ['Sudden severe pain, fever'], do: ['NPO, surgeon, imaging. Nothing down the tube'] },
      { icon: 'brain', label: 'New confusion', when: 'cirrhosis, or after TIPS', sev: 'severe', signs: ['Sleepy by day, flapping hands'], do: ['Airway, glucose, ask about lactulose', '<b>Question any sedative</b>'] }
    ]
  };

  /* ---------- drug cards ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'ulc',
    groups: [{ id: 'var', label: 'Varices' }, { id: 'ulc', label: 'Ulcer' }, { id: 'blood', label: 'Blood' }, { id: 'no', label: 'Caution' }],
    items: [
      { id: 'oct', group: 'var', name: 'Octreotide', icon: 'syringe', tag: 'start early', dose: '50 mcg IV, then 50 mcg/h, 2–5 days', give: ['Before the scope, on its own pump line', 'Bolus may be repeated in the first hour, per order'], hold: ['<b>Slow heart rate</b>, long QT', 'Glucose can go high or low: check it'] },
      { id: 'cef', group: 'var', name: 'Ceftriaxone', icon: 'virus', tag: 'saves lives', dose: '1 g IV every 24 h, up to 7 days', give: ['From admission, not after the scope', 'Even with no fever'], hold: ['Severe penicillin or cephalosporin allergy: ask', 'Never mix with calcium: use a separate line or flush between'] },
      { id: 'lac', group: 'var', name: 'Lactulose', icon: 'gi', tag: 'clears the blood', dose: 'By mouth, tube or enema, per order', give: ['Goal is soft stools, often 2–3 a day'], hold: ['Drowsy = no oral dose: tube or enema', 'Too much: dehydration, low K⁺, high Na⁺'] },
      { id: 'bb', group: 'var', name: 'Propranolol, carvedilol', icon: 'heart', tag: 'later', dose: 'By mouth, slow increase, per order', give: ['<b>After</b> the bleed, before going home'], hold: ['<b>Never during shock</b>', 'Hold and call: systolic under 90, HR under 50–55, or as ordered'] },
      { id: 'ppi', group: 'ulc', name: 'Pantoprazole IV', icon: 'syringe', tag: 'both ways work', dose: '80 mg first. Then 8 mg/h, or 40 mg 2–4 × a day', give: ['High dose about 3 days after scope treatment', 'Then by mouth twice a day to 2 weeks'], hold: ['Drip needs its own line: check compatibility', 'Varices only, no ulcer: ask to stop it'] },
      { id: 'ery', group: 'ulc', name: 'Erythromycin IV', icon: 'clock', tag: 'empties the stomach', dose: '250 mg once, 30–120 min before the scope', give: ['Slow infusion, <b>never IV push</b>', 'Used for varices too'], hold: ['<b>Long QT</b>, low K⁺ or Mg²⁺', 'Many interactions: ask pharmacy'] },
      { id: 'hp', group: 'ulc', name: 'H. pylori pills', icon: 'virus', tag: '14 days', dose: 'Often 4 drugs together', give: ['All doses, all 14 days', 'Bismuth turns stool black: warn the patient'], hold: ['Metronidazole: no alcohol', 'Retest at least 4 weeks later. <b>A PPI can hide the germ:</b> ask about holding it for 2 weeks first'] },
      { id: 'rbc', group: 'blood', name: 'Red cells', icon: 'blood', tag: 'one goal', dose: '1 unit raises Hgb about 1 g/dL', give: ['Two-person check, blood warmer if fast', 'Recheck Hgb after each unit if stable'], hold: ['Varices: stop at 7–8', 'Low ionized Ca²⁺, overload, reaction'] },
      { id: 'pcc', group: 'blood', name: '4-factor PCC', icon: 'target', tag: 'life-threatening only', dose: 'Per reversal protocol', give: ['Warfarin, or apixaban within about 24 h', 'Works in minutes'], hold: ['<b>Can cause clots</b>', 'Not in HIT: some brands contain heparin'] },
      { id: 'plt', group: 'blood', name: 'Platelets, plasma', icon: 'drop', tag: 'not for a number', dose: 'Bleeding with platelets &lt; 50, or 1:1:1', give: ['Massive transfusion: balance them'], hold: ['Aspirin alone is not a reason for platelets', 'Cirrhosis: plasma for the INR only adds volume'] },
      { id: 'txa', group: 'no', name: 'Tranexamic acid', icon: 'block', tag: 'question it', dose: 'Not for GI bleeding', give: ['Early trauma bleeding: yes', 'GI bleeding: large trial, no benefit'], hold: ['More vein clots and seizures', 'Ordered? Ask why'] },
      { id: 'vas', group: 'no', name: 'Vasopressin, terlipressin', icon: 'warn', tag: 'high alert', dose: 'Only per order, monitored', give: ['Octreotide is safer and usual in the US'], hold: ['<b>Vasopressin:</b> can starve heart, gut, fingers', '<b>Terlipressin:</b> US boxed warning, breathing failure. Not labeled for bleeding'] }
    ]
  };

  /* ---------- guided simulator: every number is from the table in the header ---------- */
  function n(x) { return Math.round(x); }
  function set(s, o) { for (var k in o) s[k] = o[k]; }
  function now(s) { return 'HR ' + n(s.hr) + ', BP ' + n(s.sbp) + '/' + n(s.dbp); }
  function kit() { return window.ShockUI.simKit; }
  var STEPS_A = [
    { id: 'lines', label: 'Access', accept: ['lines'], ok: ['assess'], cue: function (s) { return 'Mr. U, 68. Black stools, fainted. ' + now(s) + ', Hgb 11.8. A colleague says: "HR 88, he is fine."'; }, ask: 'What do you do first?',
      why: '<b>Two 16 G IVs, type and cross for 4 units.</b> Metoprolol hides the fast heart. Shock index 0.92.',
      wrong: { hold: 'Next. He may crash any minute: what do you need in his arms?', blood: 'Through which IV? And no crossmatch yet.', pcc: 'You have no access and no order.', ery: 'He is not ready for the scope.', scope: 'Resuscitate first.', ppi: 'Good drug, but access and blood come first.' } },
    { id: 'hold', label: 'Hold drugs', accept: ['hold'], ok: ['assess', 'ppi'], okWhy: { ppi: 'Pantoprazole 80 mg in. What is still feeding this bleed?' }, cue: function () { return 'Pill box: apixaban (last dose 6 h ago), naproxen, metoprolol due now.'; }, ask: 'What now?',
      why: '<b>All three held, provider called, time of the last apixaban on the chart.</b>',
      wrong: { lines: 'Done.', blood: 'Soon. First stop what feeds the bleed.', pcc: 'Not routine. It needs a life-threatening bleed and an order.', ery: 'Not yet.', scope: 'The team is on the way.' } },
    { id: 'blood', label: 'Blood', accept: ['blood'], ok: ['assess'], cue: function (s) { return '40 min: 600 mL black stool with red clots. ' + now(s) + ', Hgb ' + s.hgb.toFixed(1) + ', eyes closing.'; }, ask: 'What does he need now?',
      why: '<b>Red cells, fast and warm. Massive transfusion on standby.</b> Hgb 8.2.',
      wrong: { ppi: 'It does not refill him.', pcc: 'Right after. He is empty: what first?', ery: 'BP 78. Not now.', scope: 'He would die on the table. Refill first.', hold: 'Done.', lines: 'Both run well.' } },
    { id: 'pcc', label: 'Reversal', accept: ['pcc'], ok: ['assess', 'ppi', 'blood'], okWhy: { ppi: 'Pantoprazole is in.', blood: 'Unit 3 is hanging. What else keeps him bleeding?' }, cue: function (s) { return 'After 2 units: ' + now(s) + '. Still passing red clots. Apixaban was 7 h ago.'; }, ask: 'What do you ask the provider about?',
      why: '<b>4-factor PCC, per protocol.</b> Shock and a recent dose: this is the exception. Watch for clots. ' + 'Now HR 86, BP 104/60.',
      wrong: { ery: 'Soon. He still bleeds hard.', scope: 'Almost. Something in his blood still blocks clotting.', hold: 'Held. But the last dose is still working.', lines: 'Done.' } },
    { id: 'ery', label: 'Clear view', accept: ['ery'], ok: ['assess', 'ppi'], okWhy: { ppi: 'Pantoprazole is in. And the stomach full of clots?' }, cue: function (s) { return now(s) + '. Awake, protects his airway. Scope in 1 h. QTc 430 ms, K⁺ 4.2, Mg²⁺ 2.1.'; }, ask: 'What helps the team see?',
      why: '<b>Erythromycin 250 mg IV, slowly.</b> The stomach empties. QTc and K⁺ were checked first.',
      wrong: { scope: 'It is full of clots. What clears it?', blood: 'Hgb 8.4, BP better. Not now.', pcc: 'One dose was enough. More = clots.', hold: 'Done.', lines: 'Done.' } },
    { id: 'scope', label: 'Scope', accept: ['scope'], ok: ['assess'], cue: function () { return '60 min later. Team, suction and blood are in the room.'; }, ask: 'Next?',
      why: '<b>Ulcer with a spurting artery: clipped.</b> Biopsy for H. pylori.',
      wrong: { ppi: 'It helps after the clip. The artery is open.', ery: 'One dose is enough.', blood: 'Hgb 8.4.', pcc: 'Given.', hold: 'Done.', lines: 'Done.' } },
    { id: 'ppi', label: 'Protect it', accept: ['ppi'], ok: ['assess'], cue: function (s) { return 'Back from the scope. ' + now(s) + ', awake, gag back.'; }, ask: 'What protects the clip site?',
      why: '<b>High-dose pantoprazole for 3 days</b>, then pills. By morning: HR 74, BP 118/70, Hgb 8.6.',
      wrong: { blood: 'Hgb 8.4, no active bleeding.', scope: 'No routine second look.', ery: 'Its job is done.', pcc: 'He is not bleeding.', hold: 'Done. The restart date is for rounds.', lines: 'Keep both.' } }
  ];
  var WRONG_A = { fluid: '3 liters of salt water: colder, thinner blood that clots less.', txa: 'No benefit in GI bleeding, more clots. He has AF off his blood thinner.', ng: 'Washing the stomach does not improve outcome, and a clear return proves nothing.', meto: 'It takes away his last defense.' };
  var STEPS_B = [
    { id: 'air', label: 'Airway', accept: ['air'], ok: ['assess'], cue: function (s) { return 'Ms. V, 54, cirrhosis. 500 mL bright red vomit, very drowsy. ' + now(s) + ', SpO₂ 93.'; }, ask: 'What comes first?',
      why: '<b>Head up, suction, blood and a pressor ready, then intubated before the scope.</b> The sedation can crash her BP. SpO₂ 98.',
      wrong: { oct: 'Within minutes, yes. But she is about to choke.', abx: 'Soon. What could kill her in the next 2 minutes?', blood: 'Get it to the bedside now, yes. But who protects her airway?', band: 'Scoping an unprotected, drowsy patient?', lact: 'Nothing by mouth in this patient.', bb: 'In shock? Never.' } },
    { id: 'blood', label: 'Blood', accept: ['blood'], ok: ['assess', 'oct', 'abx'], okWhy: { oct: 'Running. And her volume?', abx: 'In. And her volume?' }, cue: function (s) { return 'Two IVs run. ' + now(s) + ', repeat Hgb ' + s.hgb.toFixed(1) + '. INR 1.7.'; }, ask: 'What goes in?',
      why: '<b>Red cells, and stop at Hgb 7–8.</b> Now 7.6, BP 92/54.',
      wrong: { band: 'MAP 62. Refill her first.', lact: 'Later.', bb: 'It would drop her BP.', air: 'Tube is in, SpO₂ 98.' } },
    { id: 'oct', label: 'Pressure', accept: ['oct'], ok: ['assess', 'abx'], okWhy: { abx: 'In. What lowers the pressure in the varices?' }, cue: function (s) { return now(s) + ', Hgb 7.6. Red blood still comes up the stomach tube.'; }, ask: 'What lowers the pressure in the varices?',
      why: '<b>Octreotide 50 mcg, then 50 mcg/h.</b> 500 mcg in 250 mL = 25 mL/h. Less red in the tube.',
      wrong: { blood: 'Hgb 7.6: at goal. More raises the pressure.', bb: 'Right idea, wrong day. Not in shock.', band: 'Yes, soon. Start the drug now.', lact: 'Later.', air: 'Safe.' } },
    { id: 'abx', label: 'Antibiotic', accept: ['abx'], ok: ['assess'], cue: function () { return 'Temp 37.2 °C, no sign of infection. The scope is in 1 h.'; }, ask: 'What else must start now, even without a fever?',
      why: '<b>Ceftriaxone 1 g IV.</b> In cirrhosis with bleeding, it lowers infection, rebleeding and death.',
      wrong: { band: 'In an hour. What can start now?', blood: 'At goal.', oct: 'Running.', lact: 'Good, soon. One drug saves more lives here.', bb: 'Not yet.', air: 'Safe.' } },
    { id: 'band', label: 'Banding', accept: ['band'], ok: ['assess'], cue: function (s) { return 'Hour 2. ' + now(s) + '. The scope team is here, erythromycin was given.'; }, ask: 'Next?',
      why: '<b>Four bands on the varices.</b> Bleeding stops, well inside 12 hours.',
      wrong: { blood: 'At goal.', oct: 'Running.', abx: 'Given.', lact: 'After the scope.', bb: 'Not yet.', air: 'Safe.' } },
    { id: 'lact', label: 'Clear gut', accept: ['lact'], ok: ['assess'], cue: function (s) { return 'Next day: ' + now(s) + ', extubated, swallows safely. Black stools, mixes up the date, hands flap.'; }, ask: 'What is this, and what helps?',
      why: '<b>Swallowed blood became ammonia: lactulose.</b> She is clear by evening.',
      wrong: { blood: 'Hgb 7.6, stable. Black stool is old blood.', band: 'No new bleeding.', oct: 'It goes on, but does not clear her mind.', abx: 'It goes on.', bb: 'Soon. Clear her mind first.', air: 'She is awake enough and swallows.' } },
    { id: 'bb', label: 'Prevent', accept: ['bb'], ok: ['assess'], cue: function (s) { return 'Day 5. ' + now(s) + ', no bleeding, clear mind, octreotide off.'; }, ask: 'What prevents the next bleed?',
      why: '<b>Beta-blocker per order, plus banding again in about 2 weeks</b> until the varices are gone.',
      wrong: { oct: 'Its 2–5 days are over.', blood: 'Stable.', abx: 'Course is finishing.', band: 'In about 2 weeks. What can start today?', lact: 'It goes on. And the pressure in the veins?', air: 'Not needed.' } }
  ];
  var WRONG_B = { lots: 'To Hgb 10: BP jumps, <b>and the varix bursts open again.</b>', ffp: 'Plasma for the INR: more volume, more pressure, same bleeding.', txab: 'No benefit here, more clots. Not recommended in variceal bleeding.', ativan: 'A sedative in liver failure: deeper coma.' };
  D.sim = {
    ranges: RANGES, monitor: { extras: [X_HGB, X_UO], title: 'GI bleed simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'GI bleed simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Mr. U', sub: 'ulcer + apixaban', bag: 'LR', start: 'Mr. U, 68, 80 kg. Black stools, fainted.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (s) { return '<b>' + now(s) + ', Hgb ' + s.hgb.toFixed(1) + '.</b> <b>Take-home:</b> a beta-blocker hides the bleed. IVs and blood before the scope. Hold the drugs and write the last dose. PCC only because it was life-threatening. Naproxen is over for good; the team sets the apixaban restart date.'; } },
      { id: 'b', label: 'Ms. V', sub: 'cirrhosis, varices', bag: 'LR', start: 'Ms. V, 54, 62 kg, cirrhosis. Vomiting red blood.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (s) { return '<b>' + now(s) + ', Hgb ' + s.hgb.toFixed(1) + '.</b> <b>Take-home:</b> airway first. Blood to 7–8, then stop. Octreotide and ceftriaxone before the scope. Bands within 12 hours. Lactulose for the mind, beta-blocker for the future.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Reassess patient + monitor', short: 'reassess', icon: 'steth', kind: 'test' },
      { id: 'fluid', label: 'Saline, 3 liters wide open', short: 'saline', icon: 'drop', kind: 'blood', only: ['a'] },
      { id: 'hold', label: 'Hold drugs + call', short: 'hold drugs', icon: 'phone', kind: 'test', only: ['a'] },
      { id: 'ppi', label: 'Pantoprazole IV, high dose', short: 'PPI', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'lines', label: 'Two big IVs + crossmatch', short: 'IVs', icon: 'syringe', kind: 'test', only: ['a'] },
      { id: 'txa', label: 'Tranexamic acid', short: 'TXA', icon: 'block', kind: 'blood', only: ['a'] },
      { id: 'pcc', label: 'Ask about 4-factor PCC', short: 'PCC', icon: 'target', kind: 'blood', only: ['a'] },
      { id: 'scope', label: 'Upper scope', short: 'scope', icon: 'search', kind: 'test', only: ['a'] },
      { id: 'blood', label: 'Red cells, goal Hgb 7–8', short: 'red cells', icon: 'blood', kind: 'blood' },
      { id: 'ng', label: 'NG tube washout', short: 'NG wash', icon: 'pipes', kind: 'test', only: ['a'] },
      { id: 'ery', label: 'Erythromycin 250 mg IV', short: 'erythromycin', icon: 'clock', kind: 'blood', only: ['a'] },
      { id: 'meto', label: 'Give the metoprolol', short: 'metoprolol', icon: 'heart', kind: 'blood', only: ['a'] },
      { id: 'lots', label: 'Red cells, goal Hgb 10', short: 'more red cells', icon: 'blood', kind: 'blood', only: ['b'] },
      { id: 'oct', label: 'Octreotide bolus + drip', short: 'octreotide', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'air', label: 'Suction, blood ready, intubate', short: 'airway', icon: 'lungs', kind: 'test', only: ['b'] },
      { id: 'ffp', label: 'Plasma for INR 1.7', short: 'plasma', icon: 'drop', kind: 'blood', only: ['b'] },
      { id: 'band', label: 'Upper scope + banding', short: 'banding', icon: 'search', kind: 'test', only: ['b'] },
      { id: 'abx', label: 'Ceftriaxone 1 g IV', short: 'ceftriaxone', icon: 'virus', kind: 'blood', only: ['b'] },
      { id: 'txab', label: 'Tranexamic acid', short: 'TXA', icon: 'block', kind: 'blood', only: ['b'] },
      { id: 'lact', label: 'Lactulose', short: 'lactulose', icon: 'gi', kind: 'blood', only: ['b'] },
      { id: 'ativan', label: 'Lorazepam for restlessness', short: 'lorazepam', icon: 'brain', kind: 'blood', only: ['b'] },
      { id: 'bb', label: 'Start a beta-blocker', short: 'beta-blocker', icon: 'heart', kind: 'blood', only: ['b'] }
    ],
    init: function (sc) {
      var s = sc.id === 'a' ? { scn: 'a', hr: 88, sbp: 96, dbp: 58, spo2: 96, rr: 22, hgb: 11.8, uo: 24, mental: 1 } : { scn: 'b', hr: 122, sbp: 84, dbp: 48, spo2: 93, rr: 26, hgb: 8.1, uo: 14, mental: 2 };
      set(s, { t: 0, harm: false, bleed: 2, stage: 0, lines: false, held: false, ppi: false, air: false, oct: false, octOff: false, abx: false, fl: 0, over: false }); return s;
    },
    act: function (s, id) {
      var m = '', v = 'normal', a = s.scn === 'a';
      if (id === 'assess') { s.t += 2; v = 'info'; m = 'Reassessed: ' + now(s) + ', Hgb ' + s.hgb.toFixed(1) + ', urine ' + s.uo + ' mL/h. ' + (s.bleed > 1 ? 'Still bleeding.' : s.bleed ? 'Bleeding slows.' : 'No new blood.'); }
      else if (id === 'lines') { s.t += 5; s.lines = true; m = 'Two 16 G IVs in. Crossmatch sent for 4 units.'; }
      else if (id === 'hold') { s.t += 5; s.held = true; m = 'Apixaban, naproxen and metoprolol held.'; if (s.stage === 0) { s.stage = 1; s.t += 30; set(s, { hr: 94, sbp: 78, dbp: 44, rr: 26, spo2: 95, hgb: 6.9, uo: 8, mental: 2 }); m += ' <b>Then a large bloody stool:</b> ' + now(s) + '.'; v = 'critical'; } }
      else if (id === 'ppi') { s.t += 5; s.ppi = true; m = 'Pantoprazole IV given.'; if (a && s.stage === 5) { s.stage = 6; s.t += 900; set(s, { hr: 74, sbp: 118, dbp: 70, hgb: 8.6, uo: 52, rr: 16, spo2: 97 }); m += ' <b>By morning:</b> ' + now(s) + ', Hgb 8.6.'; } }
      else if (id === 'blood') {
        s.t += 25;
        if (a) { if (s.lines && s.stage !== 1 && s.hgb < 7) { set(s, { hgb: 8.2, sbp: Math.max(s.sbp, 92), dbp: Math.max(s.dbp, 54), fl: 0 }); m = 'Red cells replace what the saline thinned out. ' + now(s) + ', Hgb 8.2.'; } else if (!s.lines) { m = 'No large IV and no crossmatched blood. It drips in slowly.'; v = 'moderate'; } else if (s.stage === 1) { s.stage = 2; set(s, { hr: 90, sbp: 92, dbp: 54, hgb: 8.2, rr: 22, uo: 16, mental: 1 }); m = '2 units in, warm. ' + now(s) + ', Hgb 8.2.'; } else if (s.stage === 0) { m = 'Hgb 11.8 for now. The units are at the bedside.'; v = 'info'; } else { m = 'Hgb ' + s.hgb.toFixed(1) + ': at goal, unit held ready.'; v = 'info'; } }
        else if (s.stage < 2) { s.stage = 2; set(s, { hr: 110, sbp: 92, dbp: 54, hgb: 7.6, uo: 20 }); m = 'Red cells in. ' + now(s) + ', Hgb 7.6. <b>Stop here.</b>'; } else { m = 'Hgb ' + s.hgb.toFixed(1) + ': at goal. No more for now.'; v = 'info'; }
      }
      else if (id === 'pcc') { s.t += 20; if (s.stage === 2) { s.stage = 3; s.bleed = 1; set(s, { hr: 86, sbp: 104, dbp: 60, hgb: 8.4, uo: 30, mental: 0 }); m = 'PCC given per protocol, unit 3 in. ' + now(s) + ', Hgb 8.4.'; } else if (s.stage > 2) { s.harm = true; m = 'A second dose: calf pain and swelling. <b>A clot.</b>'; v = 'critical'; } else { m = 'The provider asks: is this life-threatening right now?'; v = 'info'; } }
      else if (id === 'ery') { s.t += 60; if (s.stage === 3) { s.stage = 4; m = 'Erythromycin in over 30 min. Stomach empties, QTc unchanged.'; } else { m = 'Given at the wrong moment: it will have worn off, or he is too unstable.'; v = 'moderate'; } }
      else if (id === 'scope') { s.t += 45; if (s.stage === 4) { s.stage = 5; s.bleed = 0; set(s, { hr: 78, sbp: 112, dbp: 66, uo: 44, rr: 16, spo2: 97 }); m = 'Artery clipped. ' + now(s) + '.'; } else if (s.stage === 3) { m = 'Too many clots to see. Try again after erythromycin.'; v = 'moderate'; } else if (s.stage > 4) { m = 'Clip in place, no new blood.'; v = 'info'; } else { s.harm = true; set(s, { hr: 58, sbp: 62, dbp: 34, spo2: 88, mental: 2 }); m = 'Sedated while empty: ' + now(s) + '. <b>He nearly arrests.</b>'; v = 'critical'; } }
      else if (id === 'fluid') { s.t += 30; s.harm = true; s.hgb = Math.max(5.2, s.hgb - 1.6); s.fl += 1; var worse = s.fl > 2 && s.bleed > 0;
        if (worse) set(s, { sbp: Math.min(s.sbp, 74), dbp: Math.min(s.dbp, 40) }); else if (s.sbp < 102) s.sbp = Math.min(s.sbp + 6, 102);
        m = (worse ? 'BP up for minutes, then down again: ' + now(s) + '. Hgb ' : s.bleed ? 'BP up for minutes. Hgb ' : 'He did not need it. Hgb ') + s.hgb.toFixed(1) + ', temperature 35.1 °C' + (s.bleed ? ', more red clots.' : ', thinner blood.'); v = 'critical'; }
      else if (id === 'txa') { s.t += 20; s.harm = true; m = 'The bleeding does not change. His clot risk does.'; v = 'critical'; }
      else if (id === 'ng') { s.t += 25; s.harm = true; m = 'Pink water, a sore nose, 25 minutes lost.'; v = 'moderate'; }
      else if (id === 'meto') { s.t += 20; s.harm = true; set(s, { hr: 56, sbp: Math.min(s.sbp, 70), dbp: 40 }); m = now(s) + '. <b>His heart can no longer help him.</b>'; v = 'critical'; }
      else if (id === 'air') { s.t += 10; if (!s.air) { s.air = true; set(s, { spo2: 98, rr: 16 }); if (s.stage < 1) { s.stage = 1; set(s, { hr: 120, sbp: 86, dbp: 50, hgb: 6.6 }); } m = 'Blood and a pressor at hand. Tube in, blood suctioned. ' + now(s) + ', SpO₂ 98. Repeat Hgb ' + s.hgb.toFixed(1) + '.'; } else { m = 'Airway is safe.'; v = 'info'; } }
      else if (id === 'oct') { s.t += 10; if (s.octOff) { m = 'The 2–5 day course is over.'; v = 'info'; } else if (s.oct) { m = 'Octreotide runs at 50 mcg/h (25 mL/h).'; v = 'info'; } else { s.oct = true; m = 'Octreotide 50 mcg in, drip at 25 mL/h.'; s.bleed = 1; } mix(); }
      else if (id === 'abx') { s.t += 10; s.abx = true; m = 'Ceftriaxone 1 g in.'; mix(); }
      else if (id === 'band') { s.t += 60; if (s.stage === 5) { m = 'No new bleeding. Next banding in about 2 weeks.'; v = 'info'; } else if (!s.air) { s.harm = true; s.spo2 = 78; m = 'She inhales blood during the scope: <b>SpO₂ 78.</b>'; v = 'critical'; } else if (s.oct && s.stage >= 2) { s.stage = 5; s.bleed = 0; s.t += 1200; set(s, { hr: 92, sbp: 106, dbp: 62, hgb: 7.6, uo: 40, rr: 18, spo2: 96, mental: 1 }); m = '4 bands placed. <b>Next day:</b> ' + now(s) + ', extubated.'; } else { m = 'The field is full of blood: no view. Lower the pressure and refill her first.'; v = 'moderate'; } }
      else if (id === 'lact') { s.t += 480; if (s.stage === 5) { s.mental = 0; s.octOff = true; m = 'Three soft stools. Knows the date again.'; s.t += 4320; } else { m = 'Not yet: she can\'t swallow safely and still bleeds.'; v = 'moderate'; } }
      else if (id === 'bb') { s.t += 60; if (s.stage === 5) { m = 'Low dose started, BP and HR limits written.'; } else { s.harm = true; set(s, { hr: 84, sbp: 66, dbp: 38 }); m = now(s) + '. <b>Beta-blocker in shock.</b>'; v = 'critical'; } }
      else if (id === 'lots') { s.t += 60; s.harm = true; s.bleed = 2; set(s, { hr: 126, sbp: 80, dbp: 46, hgb: 7.2 }); if (s.stage < 2) s.stage = 2; if (s.stage === 5) s.stage = 2; m = 'Hgb touches 10, then red blood pours again: ' + now(s) + ', Hgb 7.2.'; v = 'critical'; }
      else if (id === 'ffp') { s.t += 40; s.harm = true; s.spo2 = Math.max(86, s.spo2 - 6); m = 'INR 1.6, more bleeding, SpO₂ ' + s.spo2 + '.'; v = 'critical'; }
      else if (id === 'txab') { s.t += 20; s.harm = true; m = 'The bleeding does not change. Her clot risk does.'; v = 'critical'; }
      else if (id === 'ativan') { s.t += 20; s.harm = true; s.mental = 3; s.spo2 = Math.max(84, s.spo2 - 8); m = 'She stops answering. SpO₂ ' + s.spo2 + '.'; v = 'critical'; }
      function mix() { if (s.oct && s.abx && s.stage === 2) { s.stage = 4; s.t += 60; set(s, { hr: 104, sbp: 96, dbp: 56, uo: 26 }); m += ' <b>1 h later:</b> ' + now(s) + '.'; } }
      return { text: m, sev: v };
    },
    derive: function (s) {
      var mp = kit().map(s), al = [], a = s.scn === 'a';
      if (mp < 65) al.push({ sev: 'critical', text: 'MAP ' + mp + ' &lt; 65.' });
      if (s.hgb < 7) al.push({ sev: 'critical', text: 'Hgb ' + s.hgb.toFixed(1) + ' &lt; 7.' });
      if (a && !s.held) al.push({ sev: 'severe', text: 'Blood thinner and NSAID still active.' });
      if (!a && !s.air) al.push({ sev: 'critical', text: 'Airway at risk.' });
      return {
        vitals: { hr: s.hr, sbp: s.sbp, dbp: s.dbp, spo2: s.spo2, rr: s.rr, pleth: mp < 65 ? 0.35 : 0.8, rhythm: a ? 'afib' : s.hr > 100 ? 'stach' : 'sinus', hgb: s.hgb, uo: s.uo },
        patient: { pallor: s.hgb < 7 ? 0.9 : s.bleed > 1 ? 0.6 : 0.3, sweat: mp < 65 ? 0.7 : 0, mental: s.mental, rr: s.rr, neck: mp < 65 ? -0.8 : -0.1, urine: s.uo / 80, conc: s.uo < 30 ? 0.8 : 0.4, mottle: mp < 60 ? 0.5 : 0, crackles: s.spo2 < 90 ? 1 : 0 },
        alerts: al,
        labs: [{ label: 'Bleeding', value: ['stopped', 'slowing', 'active'][s.bleed], sev: ['normal', 'moderate', 'critical'][s.bleed] }].concat(a ? [{ label: 'Apixaban', value: s.held ? 'held' : 'active', sev: s.held ? 'normal' : 'severe' }] : [{ label: 'Octreotide', value: s.octOff ? 'off, course done' : s.oct ? '50 mcg/h' : 'off', sev: s.oct && !s.octOff ? 'normal' : 'info' }]),
        totals: [{ label: 'elapsed', value: s.t < 90 ? s.t + ' min' : s.t < 2880 ? (s.t / 60).toFixed(1) + ' h' : (s.t / 1440).toFixed(1) + ' days' }]
      };
    },
    checks: [
      { label: 'MAP ≥ 65', hint: 'Blood, not salt water', test: function (v) { return kit().map(v) >= 65; } },
      { label: 'Hgb ≥ 7', hint: 'Goal 7–8', test: function (v, s) { return s.hgb >= 7; } },
      { label: 'Bleeding stopped', hint: 'Clip or bands', test: function (v, s) { return s.bleed === 0; } },
      { label: 'Safe choices', hint: 'No harm so far', test: function (v, s) { return s.harm ? false : null; } }
    ]
  };

  /* ---------- quiz (15) ---------- */
  D.quiz = [
    { tag: 'First move', plan: [TP.gib, TP.emerg],
      q: 'A patient with cirrhosis is vomiting large amounts of bright red blood and falls asleep between questions. SpO₂ is 91%. What is the priority?',
      options: ['Start the octreotide infusion', 'Give ceftriaxone 1 g IV', 'Prepare for intubation with suction ready', 'Draw a type and crossmatch'], answer: 2,
      why: 'She cannot protect her airway. All four are needed, but blood in the lungs can kill within minutes. The airway is secured before the scope, with blood and a pressor ready, because sedation can drop the BP.' },
    { tag: 'Hidden shock', plan: [TP.gib, TP.hemo],
      q: 'A patient on metoprolol has had melena for 2 days. HR 86, BP 92/60, cool skin, urine 15 mL/h, hemoglobin 12.1. How should the nurse read these findings?',
      options: ['Serious blood loss with a masked HR', 'Stable, because the hemoglobin is above 12', 'Mild dehydration, because the HR is normal', 'Medication side effect, because the BP is low'], answer: 0,
      why: 'Cool skin, low urine and low BP show poor flow. The beta-blocker hides the fast heart, and hemoglobin has not had time to fall. 86 ÷ 92 = 0.93.' },
    { tag: 'Source', plan: [TP.gib],
      q: 'A patient passes large red stools. HR 128, BP 80/46, BUN 52, creatinine 1.1. Which source must be ruled out first?',
      options: ['Bleeding hemorrhoids', 'Diverticular bleeding', 'Inflamed colon lining', 'A brisk upper GI bleed'], answer: 3,
      why: 'Red stool with shock can be a fast upper bleed, and BUN ÷ creatinine is 47. Diverticular bleeding is possible, but the upper source is found first or excluded.' },
    { tag: 'Transfusion', plan: [TP.blood, TP.liver],
      q: 'After 2 units of red cells, a patient with banded varices has Hgb 7.8, HR 88 and BP 108/64, with no new bleeding. An order reads "2 more units, goal Hgb 10." What is the best action?',
      options: ['Give both units quickly through a warmer', 'Clarify the order, because the goal here is 7 to 8', 'Give one unit now and one in the morning', 'Hold the units and give plasma in their place'], answer: 1,
      why: 'Overfilling raises portal pressure and can restart the bleed. Plasma adds volume too. There is no heart disease or active bleeding that calls for more.' },
    { tag: 'Drug therapy', plan: [TP.meds, TP.liver],
      q: 'Suspected variceal bleeding: which pair of drugs should the nurse expect to start before the scope?',
      options: ['Propranolol and lactulose', 'Vasopressin and vitamin K', 'Tranexamic acid and pantoprazole', 'Octreotide and ceftriaxone'], answer: 3,
      why: 'Octreotide lowers flow to the varices; an antibiotic lowers infection and death. Beta-blockers wait until the patient has recovered.' },
    { tag: 'Calculate', plan: [TP.meds],
      q: 'Octreotide is ordered at 50 mcg/h. The bag holds 500 mcg in 100 mL. What is the pump rate?',
      options: ['5 mL/h', '10 mL/h', '25 mL/h', '50 mL/h'], answer: 1,
      why: '500 mcg ÷ 100 mL = 5 mcg/mL. 50 ÷ 5 = 10 mL/h. Always check the concentration on your own bag.' },
    { tag: 'Question the order', plan: [TP.meds, TP.gib],
      q: 'A patient with a bleeding ulcer is waiting for the scope. Which new order should the nurse question?',
      options: ['Tranexamic acid 1 g IV over 10 minutes', 'Pantoprazole 80 mg IV as a bolus', 'Erythromycin 250 mg IV over 30 minutes', 'Type and crossmatch for 4 units'], answer: 0,
      why: 'In a trial of 12,009 patients, TXA did not lower deaths from GI bleeding and caused more vein clots and seizures. The other orders are standard.' },
    { tag: 'Before the scope', plan: [TP.meds, TP.egd],
      q: 'Erythromycin 250 mg IV is ordered 60 minutes before an upper scope. Which finding should make the nurse call before giving it?',
      options: ['Potassium of 4.1 mEq/L', 'Bowel sounds that are very active', 'QTc of 540 ms on the monitor', 'Coffee-ground material in the tube'], answer: 2,
      why: 'Erythromycin can lengthen the QT further and cause torsades. Blood in the stomach is the reason to give it.' },
    { tag: 'Reversal', plan: [TP.meds, TP.coag],
      q: 'A patient on apixaban (last dose 5 hours ago) has a massive ulcer bleed, BP 74/40, despite red cells. Which reversal should the nurse expect in the US?',
      options: ['Protamine sulfate, slow IV push', '4-factor PCC, per protocol', 'Idarucizumab 5 g', 'Vitamin K 10 mg IV'], answer: 1,
      why: 'PCC is used off-label for a life-threatening bleed on apixaban. Protamine is for heparin, idarucizumab for dabigatran, vitamin K for warfarin.' },
    { tag: 'Balloon tube', plan: [TP.tubes, TP.emerg],
      q: 'A patient with a balloon tube for bleeding varices suddenly struggles to breathe, and SpO₂ drops to 74%. The tube has slid out 8 cm. What should the nurse do FIRST?',
      options: ['Add traction to pull the balloon back', 'Suction the port above the balloon', 'Get an urgent chest X-ray', 'Cut the tube and remove it'], answer: 3,
      why: 'The balloon has moved up and blocks the airway. Cutting lets all balloons empty at once. That is why scissors stay at the bed.' },
    { tag: 'Complication', plan: [TP.egd, TP.resp],
      q: 'Two hours after an upper scope with ulcer treatment, a patient has severe belly pain and a rigid abdomen. HR 118, temperature 38.4 °C. What should the nurse suspect?',
      options: ['A perforation', 'Normal gas pain', 'A reaction to sedation', 'Early rebleeding'], answer: 0,
      why: 'A rigid belly with sudden severe pain and fever fits a hole in the gut. Keep the patient NPO, call now, and expect imaging and a surgeon.' },
    { tag: 'Lower bleed', plan: [TP.gib],
      q: 'A patient with sudden painless red stools remains at HR 122 and BP 86/50 during transfusion. An upper scope was clean. Which test should the nurse prepare for?',
      options: ['Colonoscopy after a 2-day bowel prep', 'Capsule camera study', 'CT angiography', 'Stool test for hidden blood'], answer: 2,
      why: 'Ongoing bleeding with instability: CT angiography finds the leak fast and guides embolization. A prep takes too long, and hidden-blood tests add nothing.' },
    { tag: 'Encephalopathy', plan: [TP.liver, TP.meds],
      q: 'The day after variceal banding, a patient is awake but confused, with flapping hands and black stools. Hemoglobin is stable. Which order fits best?',
      options: ['Lorazepam 1 mg IV as needed', 'Lactulose to 2 to 3 soft stools a day', 'A further 2 units of red cells', 'Loperamide after each black stool'], answer: 1,
      why: 'Digested blood raises ammonia. Lactulose clears it. Sedatives deepen the confusion, loperamide keeps the blood in, and old black stool is not a new bleed.' },
    { tag: 'Rebleeding', plan: [TP.resp, TP.gib],
      q: 'A patient had an ulcer clipped yesterday. Which change most strongly suggests rebleeding?',
      options: ['One dark, formed stool this morning', 'BUN down from 44 to 30 mg/dL', 'Mild sore throat when swallowing', 'Hemoglobin from 9.1 to 6.6, HR 116'], answer: 3,
      why: 'A fall of more than 2 g/dL after it was stable, with a fast heart, is rebleeding until proven otherwise. A dark stool can be old blood, and a falling BUN is a good sign.' },
    { type: 'sata', tag: 'Going home', plan: [TP.family, TP.meds],
      q: 'A patient goes home after an ulcer bleed caused by ibuprofen and H. pylori. Which statements show good understanding? Select all that apply.',
      options: ['"I will check cold medicines for ibuprofen or naproxen."', '"I can stop the antibiotics when my stomach feels fine."', '"I need a test later to prove the germ is gone."', '"Black, sticky stool or fainting means I call 911."', '"Ibuprofen is safe again if I take it with food."'], answer: [0, 2, 3],
      why: 'NSAIDs hide in cold medicines. All antibiotic doses are finished, then a retest proves the cure. Food does not make an NSAID safe after a bleed.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'de Franchis R, Bosch J, Garcia-Tsao G, Reiberger T, Ripoll C; Baveno VII Faculty. Baveno VII: renewing consensus in portal hypertension. J Hepatol. 2022;76(4):959-974. doi:10.1016/j.jhep.2021.12.022',
      'Baveno VIII – Advancing consensus in portal hypertension. J Hepatol. 2026. doi:10.1016/j.jhep.2026.07.030',
      'Mohanty A, Garcia-Tsao G. Management of acute variceal bleeding. Clin Liver Dis (Hoboken). 2024;23(1):e0176. doi:10.1097/CLD.0000000000000176',
      'Kaplan DE, et al. AASLD practice guidance on portal hypertension and varices in cirrhosis. Hepatology. 2024;79(5):1180-1211. doi:10.1097/HEP.0000000000000647',
      'Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG clinical guideline: upper gastrointestinal and ulcer bleeding. Am J Gastroenterol. 2021;116(5):899-917. doi:10.14309/ajg.0000000000001245',
      'Endoscopic diagnosis and management of peptic ulcer bleeding: European Society of Gastrointestinal Endoscopy (ESGE) Guideline – Update 2026. Endoscopy. 2026. doi:10.1055/a-2863-8314',
      'Abraham NS, Barkun AN, Sauer BG, et al. ACG-CAG clinical practice guideline: management of anticoagulants and antiplatelets during acute gastrointestinal bleeding and the periendoscopic period. Am J Gastroenterol. 2022;117(4):542-558. doi:10.14309/ajg.0000000000001627',
      'Sengupta N, Feuerstein JD, Jairath V, et al. Management of patients with acute lower gastrointestinal bleeding: an updated ACG guideline. Am J Gastroenterol. 2023;118(2):208-231. doi:10.14309/ajg.0000000000002130',
      'HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT). Lancet. 2020;395(10241):1927-1936. doi:10.1016/S0140-6736(20)30848-5',
      'Budimir I, Stojsavljević S, Baršić N, et al. Scoring systems for peptic ulcer bleeding: which one to use? World J Gastroenterol. 2017;23(41):7450-7458. doi:10.3748/wjg.v23.i41.7450',
      'Orpen-Palmer J, Stanley AJ. Update on the management of upper gastrointestinal bleeding. BMJ Med. 2022;1(1):e000202. doi:10.1136/bmjmed-2022-000202',
      'Carson JL, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330(19):1892-1902. PMID 37824153',
      'MacLaren R, Dionne JC, Granholm A, et al. Society of Critical Care Medicine and American Society of Health-System Pharmacists guideline for the prevention of stress-related gastrointestinal bleeding in critically ill adults. Crit Care Med. 2024;52(8):e421-e430. doi:10.1097/CCM.0000000000006330',
      'Cook D, et al. Stress ulcer prophylaxis during invasive mechanical ventilation. N Engl J Med. 2024;391(1):9-20. doi:10.1056/NEJMoa2404245',
      'Chey WD, et al. ACG clinical guideline: treatment of Helicobacter pylori infection. Am J Gastroenterol. 2024;119(9):1730-1753. doi:10.14309/ajg.0000000000002968',
      'April MD, et al. Peri-intubation cardiac arrest in the emergency department: a National Emergency Airway Registry (NEAR) study. Resuscitation. 2021;162:403-411. doi:10.1016/j.resuscitation.2021.02.039',
      'Amer M, Alhazzani W, Alshamsi F, et al. Recommendations for stress ulcer prophylaxis in critically ill adults. Acta Anaesthesiol Scand. 2026;70:e70201. doi:10.1111/aas.70201',
      'Nadler J, Stankovic N, Uber A, et al. Outcomes in variceal hemorrhage following the use of a balloon tamponade device. Am J Emerg Med. 2017;35:1500-1502. doi:10.1016/j.ajem.2017.04.035',
      'Srygley FD, Gerardo CJ, Tran T, Fisher DA. Does this patient have a severe upper gastrointestinal bleed? JAMA. 2012;307(10):1072-1079.',
      'US prescribing information: octreotide, erythromycin lactobionate, terlipressin.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: Baveno VII, the 2024 variceal bleeding review, the 2022 blood thinner guideline, HALT-IT, the score table, the 2022 review, the balloon study and the 2026 stress ulcer guideline were read in full. The others, including Baveno VIII and the ACG, AASLD, ESGE, AABB and SCCM/ASHP guidelines and the REVISE and airway studies, were checked as abstracts or summaries only, as were the drug labels, the PPI doses, the mg/dL cut-offs of the score and the balloon tube steps. Where sources differ: older lists count a ventilator alone as a reason for stress ulcer protection, the 2024 guideline does not, but in the REVISE trial (2024) pantoprazole cut bleeding in ventilated patients from 3.5% to 1.0%, so many units still give it: follow the order; vitamin K for warfarin GI bleeding is advised against in 2022, but still in many protocols. The Hartjes and AACN books are listed as general references.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
