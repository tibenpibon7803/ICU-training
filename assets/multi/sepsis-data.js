/*
 * Sepsis: FULL lesson data (modules/multisystem/sepsis.html). Components: assets/multi/sepsis.js (spslide, spsofa, spmap, spclock, spbolus, spdiff) + shared ones.
 * [F] = full text read. [S] = abstract, guideline summary or search extract only. [L] = same number as a live page of this site. [T] = usual teaching, not confirmed in a primary source.
 *
 *  DEFINITION   Sepsis = infection + SOFA up by 2 or more; septic shock = pressor for MAP 65 + lactate over 2 after enough fluid; hospital deaths over 40%: Sepsis-3 (Singer 2016) [S][L]
 *  SOFA-2 (2025) [F PMC12573119]: 6 organs, 0-4 each, worst value in 24 h. GCS 15 / 13-14 / 9-12 / 6-8 / 3-5. P/F over 300 / 300 / 225 / 150 / 75 (3 and 4 points only with breathing support).
 *               MAP under 70 = 1; norepinephrine + epinephrine up to 0.2 = 2, over 0.2 to 0.4 = 3, over 0.4 = 4 (a second drug adds a step). Bilirubin 1.2 / 3 / 6 / 12.
 *               Creatinine 1.2 / 2.0 / 3.5, urine under 0.5 mL/kg/h 6-12 h = 1, 12 h or more = 2, under 0.3 for 24 h = 3, kidney replacement = 4. Platelets 150 / 100 / 80 / 50.
 *               Sepsis-3 has not been formally rewritten for SOFA-2 [S].
 *  qSOFA        RR 22, SBP 100, altered mind; not alone as the screen (NEWS, NEWS2, MEWS, SIRS preferred) SSC 2026 [S][L]
 *  SSC 2026     Guideline itself not read in full [S]. Recommendation tables read in full in two open papers [F PMC13268726, PMC13124120]:
 *               30 mL/kg or more in the first 3 h (weak, low certainty), individualize; MAP 65, or 60-65 at 65 and older; peripheral pressor start; antimicrobials within 1 h for shock or probable/definite sepsis,
 *               up to 3 h for possible sepsis without shock; cultures before if possible; anaerobic and resistant-germ drugs only with risk; steroids in septic shock 200 mg/day (50 mg every 6 h or infusion);
 *               cap refill added; dynamic tests; fluid removal after the acute phase; no routine fever drugs to improve outcome; follow-up after the hospital.
 *               From search extracts only [S]: balanced crystalloid, norepinephrine then vasopressin then epinephrine, source control within about 6 h, shorter courses, procalcitonin + exam to stop, repeat lactate.
 *  VASOPRESSIN  0.03 units/min when norepinephrine reaches 0.25-0.5 mcg/kg/min; steroid when 0.25 or more for 4 h or more: SSC 2021 [S][L distributive.html]
 *  SEP-1        CMS measure, manual not read [S]: 3 h (lactate, blood cultures, antibiotic, 30 mL/kg if low BP or lactate 4 or more), 6 h (repeat lactate if over 2, pressor if BP stays low); SIRS-based definition;
 *               less fluid accepted if the provider orders the volume and writes the reason. Within 10% of 30 mL/kg needs no reason (CMS webinar 2024) [S]. Mr. K: 2,000 of 2,250 = 11% less; Mrs. B: 1,000 of 1,800. Both get a written reason.
 *  WEIGHT       Actual weight; adjusted or ideal weight if BMI over 30: SSC 2026 table remark [F PMC13268726]
 *  CULTURES     Same stick: culture bottles before the lab tubes: NSW Health, Alberta Health Services guidance [S]
 *  PRESSOR LEAK Stop there, restart in another vein, catheter stays for draw-back, no flush, phentolamine per order [L drips lesson]
 *  CAP REFILL   Fingertip pressed 10 s, over 3 s = slow, recheck every 30 min in the trial: ANDROMEDA-SHOCK 2019 and -2 2025 [S]. -2: fewer days of organ support.
 *  LEG RAISE    Start half-sitting, move the bed, measure stroke volume, look again after: Monnet and Teboul 2015 [S]. 10% rise = responsive, about 300 mL [L]
 *  LACTATE      Other causes: epinephrine, albuterol, metformin, liver, seizure [S]. Repeat in 2-4 h [L]
 *  HEART / DIALYSIS  30 mL/kg studies: observational and mixed [S]
 *  OLDER ADULTS No fever in about 1 of 3 [S][L].   PREGNANT: HR over 110, RR over 24, lactate over 2 (labor raises it): CMQCC / SMFM extracts [S]
 *  PROCALCITONIN  Stop advice at 0.5 or lower, or down 80% from the peak (SAPS 2016) [S]; about 1 day less antibiotic (9.8 vs 10.7 days), ADAPT-Sepsis 2024 [S]
 *  ALLERGY      Third-generation cephalosporins cross-react in under 1% of penicillin allergy: CDC [S].   URINE from a new catheter: IDSA 2010 [S].   Full first dose even with weak kidneys: hospital guides [S]
 *  RECOVERY     About 40% back in the hospital within 90 days, new weakness, thinking and mood problems: Prescott and Angus 2018 [S].   Septic cardiomyopathy usually recovers in 7-10 days [S]
 *
 *  PATIENTS (all fictional; sums checked by script). MAP = (SBP + 2 x DBP) / 3.
 *   Ms. D 38 she, kidney infection: 118/70 (MAP 86), HR 102, RR 18, 38.9 C, lactate 1.3.  Infection.
 *   Mr. L 70 he, 80 kg, bile duct infection: 104/58 (MAP 73), HR 112, RR 26, 35.6 C, lactate 2.9, GCS 14, bilirubin 4.1, creatinine 1.7, platelets 92. SOFA-2: brain 1, liver 2, kidney 1, platelets 2 = 6. Sepsis.
 *   Mr. K 47 he, 75 kg, hand infection (3D journey): 82/42 (MAP 55), HR 128, RR 30, 39.2 C, lactate 4.8, urine 15 mL/h; 30 mL/kg = 2,250 mL. On norepinephrine 0.16 mcg/kg/min, GCS 14, P/F 240, urine low 6 h: SOFA-2 1+1+2+1 = 5.
 *       48 h: lactate 4.8 2.6 2.0 1.4 1.1 1.0; creatinine 1.1 1.5 2.0 2.4 2.0 1.6; platelets 210 160 118 88 96 124; procalcitonin 28 36 40 34 24 16. Day 5: 7 (down 82.5% from 40).
 *   Mrs. V 63 she, 72 kg, dialysis: 30 mL/kg = 2,160 mL. SOFA-2 before 4 (kidney), now 5.
 *   Simulator: Mrs. B 84 she, 60 kg: 98/52 (67) -> 88/44 (59) -> 96/50 (65).   Mr. J 66 he, 90 kg, heart failure, EF 30%: 92/50 (64) -> 90/48 (62) -> 98/50 (66); 30 mL/kg = 2,700 mL.
 */
(function () {
  'use strict';
  var D = {}, DIS = '../shock/distributive.html', RRT = '../skills/rapid-response-sepsis.html', DIC = '../hematology/coagulopathies.html', PICS = '../behavioral/pics.html', MODS = 'mods.html';
  D.backnav = {
    back: { label: 'Multisystem', href: '../../index.html#multisystem' }, links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: '../../index.html#multisystem' }, { label: 'Sepsis' }],
    end: 'Infection + one organ in trouble. Say the word "sepsis" out loud.', next: { pre: 'Next', label: 'SIRS', href: 'sirs.html' },
    endLinks: [{ label: 'Related: Distributive shock (pressors)', href: DIS, icon: 'pipes' }, { label: 'Related: Rapid response and sepsis screening', href: RRT, icon: 'phone' }, { label: 'Related: MODS', href: MODS, icon: 'grid' }, { label: 'Related: PICS', href: PICS, icon: 'brain' }]
  };
  D.page = {
    title: 'Sepsis',
    lead: 'It is not the germ that kills. It is the body\'s own answer, hitting its own organs. You often see it first.',
    eyebrow: 'CCRN test plan · Multisystem 16', format: { type: 'full', min: 55 }, hero: ['#0b2545', '#6a1b2d', '#d9480f'],
    chips: ['Infection + organ trouble', 'Count the breaths', 'Shock: antibiotic in 1 hour', 'Fluid in steps', 'Find the source'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: one small germ, the whole body', sub: 'A short narrated 3D journey.', components: ['journey'] },
      { id: 'line', nav: 'Key picture', title: 'From infection to shock', sub: 'Slide it. The orange dots are the alarm in the blood.', components: ['spslide'] },
      { id: 'score', nav: 'Is it sepsis?', title: 'Is it sepsis?', components: ['ngtabs@scoreTabs', 'spsofa', 'icpick@screen', 'spdiff'] },
      { id: 'source', nav: 'Where from?', title: 'Where is it from?', sub: 'Tap a place: the clue, the culture, how to get it out.', components: ['spmap@source'] },
      { id: 'hour', nav: 'First hour', title: 'The first hour', components: ['ngtabs@hourTabs', 'icorder@first', 'spclock', 'tbslide@lac', 'icpick@other'], links: [{ label: 'Screening and first-hour timer: Rapid response', href: RRT + '#sepsis', ghost: true }] },
      { id: 'fluid', nav: 'Fluid + pressor', title: 'Fluid, then pressor', components: ['ngtabs@flTabs', 'spbolus', 'icpick@press'], links: [{ label: 'Compare the pressors: Distributive shock', href: DIS + '#pressors', ghost: true }] },
      { id: 'organs', nav: 'Organs', title: 'Which organ is next?', components: ['ngtabs@orgTabs', 'spmap@board', 'trend'] },
      { id: 'faces', nav: 'Special faces', title: 'Sepsis that hides', components: ['icpick@faces'] },
      { id: 'after', nav: 'Getting better', title: 'Step down, and recover', components: ['icpick@after'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Infection, sepsis, shock. Tap the numbers.', components: ['bedside'] },
      { id: 'meds', nav: 'Flags + drugs', title: 'Red flags and drug cards', sub: 'Tap to open.', components: ['redflags', 'meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Two patients', sub: 'She is "just sleepy". He has a weak heart.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };
  D.journey = {
    src: 'journey-sepsis.html?embed=1', href: 'journey-sepsis.html', title: '3D animation: one small germ, the whole body',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.', aspect: { narrow: '9:16', wide: '16:9' }, maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    sepsis: 'Sepsis', shock: 'Shock states (e.g., distributive, obstructive)', mods: 'Multi-organ dysfunction syndrome (MODS)', early: 'Early sepsis identification', hai: 'Monitor and implement strategies to prevent hospital acquired infections',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', resp: 'Evaluate patient’s response to interventions',
    fluid: 'Manage patient fluid and electrolyte balance', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'virus', items: ['16. ' + TP.sepsis] }, { label: 'Multisystem nursing actions', icon: 'list', items: [TP.early, TP.hai] }, { label: 'General nursing actions', icon: 'check', items: [TP.hemo, TP.emerg, TP.resp, TP.fluid] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Multisystem is 16% of the exam.'
  };

  /* ---------- key picture ---------- */
  D.spslide = {
    points: [{ at: 0, hr: 92, sbp: 124, dbp: 74, rr: 17, lac: 1.1, uo: 65 }, { at: 24, hr: 104, sbp: 116, dbp: 68, rr: 20, lac: 1.8, uo: 46 }, { at: 30, hr: 110, sbp: 110, dbp: 63, rr: 23, lac: 2.3, uo: 34 }, { at: 60, hr: 122, sbp: 94, dbp: 52, rr: 27, lac: 3.6, uo: 22 }, { at: 62, hr: 124, sbp: 88, dbp: 46, rr: 28, lac: 3.8, uo: 20 }, { at: 100, hr: 138, sbp: 76, dbp: 38, rr: 34, lac: 6.8, uo: 5 }],
    bands: [
      { to: 24, label: 'Infection', sev: 'moderate', mind: 'clear', head: 'The fight stays in one place.', see: 'Fever, fast pulse, a red wound or a cough. <b>Organs work.</b>', do: 'treat it, and recheck. It can turn in hours.' },
      { to: 60, label: 'Sepsis', sev: 'severe', mind: 'confused', head: 'Infection + an organ in trouble.', see: '<b>Fast breaths, new confusion, little urine.</b> BP can still look fine.', do: 'call, lactate, cultures, antibiotic, fluid per order.' },
      { to: 100, label: 'Septic shock', sev: 'critical', mind: 'hard to wake', head: 'Fluid alone does not fix it.', see: 'Needs a <b>pressor for MAP 65</b>, and <b>lactate stays over 2</b> after enough fluid. More than 4 in 10 die in the hospital.', do: 'antibiotic within 1 hour, pressor early, ICU, source out.' }
    ], note: 'One example patient, 75 kg. Real patients can skip a stage. Definition: Sepsis-3.'
  };

  /* ---------- score ---------- */
  D.scoreTabs = { tabs: [{ label: 'SOFA-2', icon: 'grid', show: ['spsofa'] }, { label: 'Screening', icon: 'search', show: ['icpick@screen'] }, { label: 'Two rule books', icon: 'spscale', show: ['spdiff'] }] };
  D.spsofa = {
    organs: [
      { id: 'b', label: 'Brain', icon: 'brain', opts: ['Awake, clear (GCS 15)', 'GCS 13–14, or needs a drug for delirium', 'GCS 9–12', 'GCS 6–8', 'GCS 3–5'] },
      { id: 'l', label: 'Lungs', icon: 'lungs', opts: ['P/F over 300', 'P/F 300 or less', 'P/F 225 or less', 'P/F 150 or less, with breathing support', 'P/F 75 or less with support, or ECMO'] },
      { id: 'h', label: 'Heart, BP', icon: 'heart', opts: ['MAP 70 or more', 'MAP under 70, no pressor', 'Norepinephrine up to 0.2 mcg/kg/min, or one other drug', 'Over 0.2 to 0.4, or a low dose + a second drug', 'Over 0.4, or over 0.2 + a second drug, or a heart pump'] },
      { id: 'v', label: 'Liver', icon: 'spmush', opts: ['Bilirubin 1.2 or less', 'Up to 3', 'Up to 6', 'Up to 12', 'Over 12'] },
      { id: 'k', label: 'Kidney', icon: 'kidney', opts: ['Creatinine 1.2 or less, urine fine', 'Up to 2.0, or urine under 0.5 mL/kg/h for 6 h', 'Up to 3.5, or that little urine for 12 h', 'Over 3.5, or almost no urine', 'On dialysis or CRRT, or needs it'] },
      { id: 'p', label: 'Platelets', icon: 'clot', opts: ['Over 150', '150 or less', '100 or less', '80 or less', '50 or less'] }
    ],
    examples: [
      { label: 'Mr. L', base: 0, pts: { b: 1, l: 0, h: 0, v: 2, k: 1, p: 2 }, say: '<b>70, yellow eyes, shivering.</b> GCS 14, MAP 73, bilirubin 4.1, creatinine 1.7, platelets 92.' },
      { label: 'Mr. K', base: 0, pts: { b: 1, l: 1, h: 2, v: 0, k: 1, p: 0 }, say: '<b>47, red swollen hand.</b> GCS 14, P/F 240, norepinephrine 0.16, urine low for 6 hours.' },
      { label: 'Mrs. V', base: 4, pts: { b: 0, l: 1, h: 0, v: 0, k: 4, p: 0 }, say: '<b>63, on dialysis for years, a cough.</b> P/F 290. Her kidney points are old.' }
    ],
    note: 'Worst value of the last 24 hours. Before unknown? Count 0. Sedated? Use the last GCS before sedation. <b>SOFA-2 is from 2025.</b> The sepsis definition was built with the older SOFA, and many units still use it: <a href="' + MODS + '#sofa">older limits</a>.'
  };
  D.screen = { cols: 3, items: [
    { label: 'Your eyes', icon: 'eye', sev: 'critical', rows: [['lungs', 'Count', '<b>breaths, a full minute.</b> The monitor often gets it wrong.'], ['brain', 'Ask', '"What day is it? Where are we?" Ask the family: "Is this normal?"'], ['hand', 'Press', 'a fingertip. Pink again after more than <b>3 seconds</b> = slow.'], ['phone', 'Then', 'infection + a new problem = <b>say "sepsis" and call.</b>', 'do']] },
    { label: 'Ward scores', icon: 'list', sev: 'info', rows: [['check', 'NEWS2, MEWS, SIRS', 'for screening the whole ward. The 2026 guideline prefers these.'], ['warn', 'Know', 'SIRS rings for many things that are not infection.'], ['book', 'Try it', '<a href="' + RRT + '#scores">NEWS2 tool</a>, <a href="sirs.html">SIRS</a>']] },
    { label: 'qSOFA', icon: 'warn', sev: 'severe', rows: [['list', 'Counts', 'breaths 22 or more, top BP 100 or less, changed mind.'], ['warn', 'Two of three', 'high risk of dying.'], ['x', 'Trap', '<b>0 or 1 does not rule out sepsis.</b> Never the only screen.', 'nv']] }
  ] };
  D.spdiff = {
    a: 'Guideline (2026)', b: 'SEP-1 (Medicare)',
    rows: [
      ['target', 'What is it?', 'Advice for care', 'A hospital quality score: all steps or no credit'],
      ['search', 'Sepsis is', 'Infection + organs failing (SOFA)', '"Severe sepsis": infection + 2 SIRS signs + an organ sign'],
      ['clock', 'Antibiotic', 'Shock or likely: <b>1 hour</b>. Only possible, no shock: up to 3 hours', '<b>Within 3 hours</b> for all'],
      ['droplets', 'Fluid', 'About 30 mL/kg, fitted to the patient, recheck', '30 mL/kg if BP is low or <b>lactate 4 or more</b>. Less is accepted: <b>ordered volume + written reason</b>'],
      ['flask', 'Lactate', 'Repeat if high, watch cap refill too', 'Repeat within 6 hours if over 2']
    ], note: 'Write down the time you first saw it: both count from there or close to it. SEP-1 changes: use your hospital\'s current sheet.'
  };

  /* ---------- source ---------- */
  D.source = {
    left: ['lung', 'urine', 'belly'], right: ['line', 'skin', 'dev'], start: 'lung',
    items: [
      { id: 'lung', label: 'Lung', icon: 'lungs', hot: 'lung', title: 'Lung: the most common', rows: [['eye', 'Clue', 'cough, thick sputum, more oxygen, one-sided crackles.'], ['flask', 'Culture', 'blood + sputum or tracheal aspirate. X-ray.'], ['scalpel', 'Get it out', 'cough, suction, sit up. Pus around the lung: <b>chest tube.</b>', 'do']] },
      { id: 'urine', label: 'Urine', icon: 'kidney', hot: 'kid', title: 'Urine', rows: [['eye', 'Clue', 'flank pain, or only confusion. Cloudy urine alone is not proof.'], ['flask', 'Culture', 'blood + urine. <b>Old catheter? Change it, then take urine from the new one.</b>'], ['scalpel', 'Get it out', 'a stone that blocks: <b>stent or drain, now.</b> Catheter out if not needed.', 'do']] },
      { id: 'belly', label: 'Belly', icon: 'gi', hot: 'gut', title: 'Belly', rows: [['eye', 'Clue', 'hard belly, pain, no bowel sounds, yellow skin, new drain color.'], ['flask', 'Culture', 'blood + fluid from the belly or bile. CT.'], ['scalpel', 'Get it out', 'surgery or a drain. Antibiotics alone fail. <a href="../gastrointestinal/peritonitis.html">Peritonitis</a>', 'do']] },
      { id: 'line', label: 'Line', icon: 'spline', hot: 'line', title: 'Central line', rows: [['eye', 'Clue', '<b>no other source.</b> Shivering after a flush. The site can look normal.'], ['flask', 'Culture', 'one set from the line, one from a vein, <b>same time, same volume.</b>'], ['scalpel', 'Get it out', '<b>shock + suspected line: out,</b> once there is other access. <a href="../skills/central-line-care.html">Line care</a>', 'do']] },
      { id: 'skin', label: 'Skin', icon: 'hand', hot: 'skin', title: 'Skin and wounds', rows: [['eye', 'Clue', 'turn, unwrap, look: back, feet, between toes, groin.'], ['flask', 'Culture', 'blood + pus. Not a swab of the surface.'], ['scalpel', 'Get it out', '<b>pain worse than it looks, fast spread: surgeon now.</b> <a href="../integumentary/necrotizing-fasciitis.html">Necrotizing fasciitis</a>', 'do']] },
      { id: 'dev', label: 'Device', icon: 'spdev', hot: 'dev', title: 'Pacemaker, valve, joint, graft', rows: [['eye', 'Clue', 'red pocket, new murmur, a hot painful joint, fever that comes back.'], ['flask', 'Culture', '2 to 3 blood sets before the antibiotic. Echo, joint fluid.'], ['scalpel', 'Get it out', 'germs stick to plastic and metal: the device often must come out.', 'do']] }
    ], note: '<b>Goal: source under control within about 6 hours</b>, as soon as the patient can go. Antibiotics hardly reach pus.'
  };

  /* ---------- first hour ---------- */
  D.hourTabs = { tabs: [{ label: 'In order', icon: 'list', show: ['icorder@first'] }, { label: 'Antibiotic clock', icon: 'clock', show: ['spclock'] }, { label: 'Lactate', icon: 'flask', show: ['tbslide@lac', 'icpick@other'] }] };
  D.first = {
    title: 'You think: sepsis. Now?', intro: 'Mr. L, 70. Shivering, confused, yellow eyes. BP 104/58, breaths 26.',
    items: [
      { id: 'c', text: 'Say "sepsis", call, note the time', after: [], early: 'You will need help and orders. One call first.', why: 'Rapid response and the provider. The clock runs.' },
      { id: 'l', text: 'Two good IVs, lactate and labs', after: ['c'], early: 'Call first.', why: 'Lactate 2.9. One stick can give the first culture and the labs: <b>fill the culture bottles first</b>, then the tubes.' },
      { id: 'b', text: 'Blood cultures: 2 sets, 2 sites', after: ['c', 'l'], early: 'You need access first.', why: 'Before the antibiotic, if quick. The second set comes from a new site.' },
      { id: 'a', text: 'Antibiotic: check allergy, then give', after: ['c', 'l', 'b'], early: 'Cultures are ready to draw. Do them first, they take minutes.', why: 'Per order, first dose full. In at 38 minutes.' },
      { id: 's', text: 'Send for the source: bile duct', after: ['c', 'l', 'b', 'a'], early: 'Travel after the antibiotic is in.', why: 'Ultrasound, then a scope to drain the duct.' }
    ],
    done: 'With helpers, many steps run together. <b>BP low? Fluid starts at once,</b> it never waits for its turn.'
  };
  D.spclock = {
    items: [
      { label: 'Shock, or sepsis is likely', end: 1, sev: 'critical', big: '1 hour', sub: 'or sooner', head: 'Go now.', text: 'Every hour counts most here.', rows: [['flask', 'Cultures', 'first, <b>if they take minutes.</b> Hard stick? Antibiotic goes first.'], ['syringe', 'Order', 'hang the broad one first. It runs in faster than vancomycin.']] },
      { label: 'Maybe sepsis, no shock', end: 3, sev: 'moderate', big: '3 hours', sub: 'at most', head: 'Look fast, then decide.', text: 'Exam, labs, X-ray. Still worried? Give it within 3 hours.', rows: [['eye', 'You', 'recheck often. <b>BP falls = the 1-hour clock.</b>', 'do']] },
      { label: 'Infection is unlikely', end: 0, sev: 'info', big: 'No clock', sub: 'keep watching', head: 'Hold it, keep looking.', text: 'Bleeding? PE? Heart? Drug reaction?', rows: [['clock', 'You', 'new clue = tell the team. The answer can change in an hour.', 'do']] }
    ],
    note: '<b>Allergy: ask "What happened?"</b> A mild rash years ago rarely blocks a cephalosporin: cross-reaction with ceftriaxone is under 1% (CDC). Airway swelling, anaphylaxis or blistering skin: call provider and pharmacy. Never skip, never guess.'
  };
  D.lac = { items: [{ id: 'lac', label: 'Lactate', icon: 'flask', unit: 'mmol/L', min: 0.5, max: 12, step: 0.1, pm: 0.5, dec: 1, start: 3.2, bands: [
    { to: 2, sev: 'normal', head: 'Normal.', text: 'It does not rule out sepsis. Look at the patient.' },
    { to: 3.9, sev: 'severe', head: 'High.', text: 'Cells in stress, <b>even if the BP is fine.</b> Repeat in 2 to 4 hours.' },
    { to: 12, sev: 'critical', head: '4 or more: danger.', text: 'Treat like shock: fluid per order, antibiotic now, ICU.' }] }] };
  D.other = { cols: 3, items: [
    { label: 'The trend', icon: 'clock', sev: 'info', rows: [['refresh', 'Repeat', 'every 2 to 4 hours until normal. Falling = good sign.'], ['hand', 'Add', '<b>cap refill</b>: free, quick, turns better sooner than lactate.'], ['warn', 'Not falling', 'more to find: source, bleeding, dead bowel, a weak heart.', 'do']] },
    { label: 'Not only sepsis', icon: 'search', sev: 'moderate', rows: [['syringe', 'Drugs', '<b>epinephrine</b>, albuterol, metformin.'], ['spmush', 'Liver', 'a sick liver clears it slowly.'], ['bolt', 'Muscles', 'a seizure or hard shivering. It falls again within hours.']] },
    { label: 'A good sample', icon: 'drop', sev: 'info', rows: [['drop', 'Draw', 'fast. No long tourniquet, no fist pumping if you can.'], ['snow', 'Send', 'right away. Your lab says if it needs ice.']] }
  ] };

  /* ---------- fluid + pressor ---------- */
  D.flTabs = { tabs: [{ label: 'Fluid in steps', icon: 'droplets', show: ['spbolus'] }, { label: 'Pressor, steroid', icon: 'pump', show: ['icpick@press'] }] };
  D.spbolus = {
    pts: [
      { label: 'Mr. K, 75 kg', full: 2250, stop: 4, intro: '<b>47, healthy before.</b> Infected hand, BP 82/42. Balanced fluid (like lactated Ringer\'s).', end: '2,000 mL in. The heart no longer answers to fluid. Norepinephrine holds the rest. The provider writes down why he got less than 2,250 mL.',
        steps: [{ ml: 0, crt: 6, plr: 19, map: 55, lung: 'clear', sat: 94 }, { ml: 500, crt: 5, plr: 17, map: 57, lung: 'clear', sat: 94 }, { ml: 1000, crt: 5, plr: 15, map: 59, lung: 'clear', sat: 94 }, { ml: 1500, crt: 4, plr: 12, map: 61, lung: 'clear', sat: 94 }, { ml: 2000, crt: 4, plr: 5, map: 62, lung: 'clear', sat: 93 }, { ml: 2500, crt: 4, plr: 3, map: 62, lung: 'crackles', sat: 89 }] },
      { label: 'Mrs. V, 72 kg, dialysis', full: 2160, stop: 3, intro: '<b>63, her kidneys make no urine.</b> Pneumonia, BP 78/46. <b>She still needs fluid:</b> smaller steps, more looks.', end: '750 mL in. Norepinephrine now. The provider writes down why she got less than 30 mL/kg.',
        steps: [{ ml: 0, crt: 5, plr: 16, map: 57, lung: 'clear', sat: 93 }, { ml: 250, crt: 5, plr: 14, map: 58, lung: 'clear', sat: 93 }, { ml: 500, crt: 4, plr: 11, map: 60, lung: 'clear', sat: 93 }, { ml: 750, crt: 4, plr: 4, map: 61, lung: 'clear', sat: 92 }, { ml: 1000, crt: 4, plr: 2, map: 61, lung: 'crackles', sat: 87 }] }
    ],
    note: '<b>Leg raise:</b> start half-sitting, tilt the bed (not the legs by hand), read stroke volume within a minute. +10% or more = fluid helps. BP alone is not enough. Not with high ICP. <b>30 mL/kg in 3 hours</b> is a starting guide with weak proof. BMI over 30? Ask about adjusted or ideal weight (2026 guideline). Studies in heart failure and dialysis are mixed: no fluid is wrong, and so is all at once.'
  };
  D.press = { cols: 2, items: [
    { label: 'MAP goal', icon: 'target', sev: 'info', rows: [['target', 'Most', '<b>MAP 65.</b> Higher is not better.'], ['spcane', '65 and older', '<b>60–65</b> (2026 guideline), per order.'], ['eye', 'And look at', 'skin, urine, mind, cap refill.']] },
    { label: '1 Norepinephrine', icon: 'pump', sev: 'critical', rows: [['clock', 'When', 'BP still low after fluid. Very low? <b>Together with the fluid.</b>'], ['syringe', 'No central line?', '<b>start in a good peripheral IV</b>, per policy. Check the site often.', 'do']] },
    { label: '2 Vasopressin', icon: 'pipes', sev: 'severe', rows: [['plus', 'Add', 'when norepinephrine climbs, often at 0.25–0.5 mcg/kg/min.'], ['pump', 'Dose', '<b>0.03 units/min, fixed.</b> You don\'t titrate it.'], ['hand', 'Watch', 'cold blue fingers, belly pain.']] },
    { label: '3 Steroid', icon: 'flask', sev: 'moderate', rows: [['clock', 'When', 'norepinephrine 0.25 or more for 4 hours or more.'], ['syringe', 'Dose', '<b>hydrocortisone 50 mg IV every 6 hours</b> (200 mg a day).'], ['glass', 'Watch', 'glucose, sodium. Insulin if 180 or more.']] },
    { label: 'Weak heart', icon: 'heart', sev: 'severe', rows: [['search', 'Clue', 'cold skin and high lactate, though MAP is fine. Echo.'], ['heart', 'Then', 'dobutamine added, or epinephrine instead, per order.']] },
    { label: 'Arterial line', icon: 'waves', sev: 'info', rows: [['check', 'Yes', 'more than one pressor, many blood draws, cuff numbers that jump.'], ['info', 'Low dose, stable', 'a cuff can be enough.']] }
  ] };

  /* ---------- organs ---------- */
  D.orgTabs = { tabs: [{ label: 'Organ board', icon: 'user', show: ['spmap@board'] }, { label: 'Labs, 48 hours', icon: 'flask', show: ['trend'] }] };
  D.board = {
    left: ['brain', 'heart', 'liver', 'gut'], right: ['lung', 'kid', 'blood'], start: 'kid',
    items: [
      { id: 'brain', label: 'Brain', icon: 'brain', hot: 'brain', title: 'Brain: often the first', rows: [['eye', 'See', 'sleepy, picking at the sheets, wrong day.'], ['check', 'Do', 'glucose, oxygen, CAM-ICU. Glasses, hearing aids, daylight.', 'do'], ['book', 'More', '<a href="../neurological/encephalopathy.html">Encephalopathy</a>']] },
      { id: 'heart', label: 'Heart', icon: 'heart', hot: 'heart', title: 'Heart: stunned (septic cardiomyopathy)', rows: [['eye', 'See', 'BP and skin don\'t improve as expected. New AF. Troponin can rise.'], ['check', 'Do', 'ask for an echo. Smaller fluid steps.', 'do'], ['heart', 'Good news', 'usually recovers in 7 to 10 days.']] },
      { id: 'liver', label: 'Liver', icon: 'spmush', hot: 'liver', title: 'Liver', rows: [['eye', 'See', 'yellow eyes, bilirubin up, low glucose.'], ['check', 'Do', 'glucose checks. Is the bile duct the source?', 'do'], ['info', 'Lactate', 'falls more slowly.']] },
      { id: 'gut', label: 'Gut', icon: 'gi', hot: 'gut', title: 'Gut', rows: [['eye', 'See', 'swollen, silent, no stool. <b>Severe pain + rising lactate = dead bowel?</b>'], ['check', 'Do', 'feed early by tube, small. Pressor climbing? Ask first.', 'do'], ['drop', 'Protect', 'ulcer prevention if at risk.']] },
      { id: 'lung', label: 'Lungs', icon: 'lungs', hot: 'lung', title: 'Lungs: leaky (ARDS)', rows: [['eye', 'See', 'faster breaths, more oxygen, white lungs on X-ray.'], ['check', 'Do', 'sit up, high-flow oxygen, small breaths on the ventilator.', 'do'], ['book', 'More', '<a href="../pulmonary/ards.html">ARDS</a>']] },
      { id: 'kid', label: 'Kidneys', icon: 'kidney', hot: 'kid', title: 'Kidneys', rows: [['eye', 'See', '<b>urine under 0.5 mL/kg/h.</b> Creatinine follows a day later.'], ['check', 'Do', 'hourly urine, MAP at goal, ask about each kidney-toxic drug.', 'do'], ['book', 'More', '<a href="../renal/aki-atn.html">AKI and ATN</a>']] },
      { id: 'blood', label: 'Clotting', icon: 'clot', hot: 'blood', title: 'Clotting: DIC', rows: [['eye', 'See', '<b>oozing IV sites, purple spots, dark toes.</b> Platelets and fibrinogen fall, INR rises.'], ['check', 'Do', 'call. Small needles, hold pressure, no extra sticks. Treat the sepsis.', 'do'], ['book', 'More', '<a href="' + DIC + '">DIC</a>']] }
    ], note: 'Two organs down? That is <a href="' + MODS + '">MODS</a>.'
  };
  D.trend = {
    title: 'Mr. K, first 48 hours', intro: 'Hand opened and washed at hour 5. Tap a time.', labels: ['0 h', '6 h', '12 h', '24 h', '36 h', '48 h'], start: 0,
    series: [
      { key: 'lac', label: 'Lactate', unit: 'mmol/L', color: '#5c940d', type: 'bar', max: 6, vals: [4.8, 2.6, 2.0, 1.4, 1.1, 1.0] }, { key: 'cr', label: 'Creatinine', unit: 'mg/dL', color: '#c2410c', type: 'line', max: 3, vals: [1.1, 1.5, 2.0, 2.4, 2.0, 1.6] },
      { key: 'plt', label: 'Platelets', unit: 'K', color: '#7048e8', type: 'line', max: 250, vals: [210, 160, 118, 88, 96, 124] }, { key: 'pct', label: 'Procalcitonin', unit: 'ng/mL', color: '#1971c2', type: 'line', max: 50, vals: [28, 36, 40, 34, 24, 16] }
    ],
    marks: [
      { i: 0, sev: 'critical', title: 'Lactate leads.', text: 'Creatinine and platelets still look good. <b>Don\'t be fooled.</b>' }, { i: 1, sev: 'moderate', title: 'Lactate falls: it works.', text: 'Keep going. Urine is 40 mL/h now.' },
      { i: 3, sev: 'severe', title: 'He looks better, his labs look worse.', text: '<b>Creatinine and platelets lag a day.</b> Falling lactate + new urine = right way. Watch for bleeding.' }, { i: 5, sev: 'normal', title: 'All turn.', text: 'Procalcitonin 40 → 16. Not a stop sign yet: that comes at about 80% down.' }
    ], note: 'Fictional labs. The scales differ for each line.'
  };

  /* ---------- special faces ---------- */
  D.faces = { cols: 3, items: [
    { label: 'Older adult', icon: 'spcane', sev: 'severe', rows: [['eye', 'Looks like', '<b>confused, fell, won\'t eat, "not herself".</b>'], ['thermo', 'Fever', 'missing in about 1 of 3.'], ['heart', 'Trap', 'a beta-blocker holds the pulse down. 110/60 is low if she lives at 160.'], ['phone', 'Do', 'ask the family what is normal. Call for the change.', 'do']] },
    { label: 'Weak defenses', icon: 'spshield', sev: 'critical', rows: [['user', 'Who', 'chemo, transplant, steroids, no spleen, HIV.'], ['eye', 'Looks like', 'little pus, little redness, a clean X-ray. <b>Fever may be the only sign.</b>'], ['clock', 'Do', 'low neutrophils + fever: <b>antibiotic within 60 minutes.</b> <a href="../hematology/myelosuppression.html">Neutropenic fever</a>', 'do']] },
    { label: 'Pregnant, new mother', icon: 'spbaby', sev: 'critical', rows: [['heart', 'Trap', 'a fast pulse and low BP can be normal. She looks well, then crashes.'], ['warn', 'Not normal', '<b>HR over 110, breaths over 24.</b> Lactate over 2 (labor itself raises it).'], ['search', 'Source', 'womb, urine, breast, wound, lung. Up to 6 weeks after birth: ask.'], ['phone', 'Do', 'call obstetrics at once. Same speed, same antibiotics-first care.', 'do']] },
    { label: 'No fever', icon: 'snow', sev: 'severe', rows: [['thermo', 'Cold is worse', '<b>under 36 °C</b> with infection: more patients die.'], ['info', 'Hidden by', 'age, dialysis, CRRT or ECMO cooling, acetaminophen, steroids.'], ['check', 'Do', 'don\'t wait for a fever.', 'do']] },
    { label: 'Dark skin', icon: 'hand', sev: 'moderate', rows: [['eye', 'Look at', 'gums, tongue, palms, soles, inner eyelids: gray or ashen?'], ['hand', 'Feel', 'warm or cold. Redness can look purple or just shiny.'], ['lungs', 'SpO₂', 'can read too high. In doubt: blood gas.', 'do']] },
    { label: 'Can\'t tell you', icon: 'user', sev: 'moderate', rows: [['user', 'Who', 'dementia, breathing tube, spinal injury, no shared language.'], ['eye', 'Look', 'undress, turn, unwrap every dressing, smell, touch the belly.', 'do'], ['phone', 'Use', 'a hospital interpreter, and the family\'s "something is wrong".']] }
  ] };

  /* ---------- recovery ---------- */
  D.after = { cols: 3, items: [
    { label: 'Narrow', icon: 'target', sev: 'normal', rows: [['clock', 'Every day', '<b>"What grew? Do we still need all of these?"</b>', 'do'], ['target', 'Then', 'one drug that fits, instead of three broad ones.'], ['info', 'Why', 'fewer kidney injuries, less C. diff, fewer resistant germs.']] },
    { label: 'Stop', icon: 'x', sev: 'normal', rows: [['clock', 'How long', 'often <b>about 7 days</b> if the source is out and the patient is better. Some germs and places need weeks: per team.'], ['flask', 'Procalcitonin', 'helps to <b>stop, not to start.</b> Down 80% from the peak, or 0.5 or less. Mr. K, day 5: 40 → 7.'], ['warn', 'Trap', 'high after surgery, trauma, with weak kidneys.']] },
    { label: 'Dry out', icon: 'drop', sev: 'moderate', rows: [['scale', 'When', 'shock is over, body is full of water: crackles, swelling, weight up.'], ['kidney', 'How', 'diuretic or dialysis, per order. Fewer drips.'], ['eye', 'Watch', 'BP, potassium, creatinine.', 'do']] },
    { label: 'Move', icon: 'legs', sev: 'info', rows: [['bed', 'Early', 'light sedation, sit, stand. Out with lines and the catheter.'], ['moon', 'Nights', 'dark, quiet. Days bright.'], ['gi', 'Food', 'protein, a swallow check.']] },
    { label: 'After sepsis', icon: 'home', sev: 'severe', rows: [['brain', 'Common', '<b>weak, tired, poor sleep, bad dreams, slow memory.</b> Weeks to months.'], ['warn', 'Know', 'about <b>4 in 10 are back in the hospital within 90 days</b>, often a new infection.'], ['book', 'More', '<a href="' + PICS + '">PICS</a>']] },
    { label: 'Going home', icon: 'phone', sev: 'info', rows: [['tbtalk', 'Teach', '"You had <b>sepsis</b>." Many never hear the word.', 'do'], ['pill', 'Pills', 'full check: what was stopped here and never restarted?'], ['phone', 'Come back if', 'fast breaths, confused, shivering, little urine, feels like last time.'], ['syringe', 'Plan', 'early visit, rehab, vaccines.']] }
  ] };

  /* ---------- bedside ---------- */
  var X_L = { key: 'lac', label: 'Lactate', unit: 'mmol/L', dec: 1 }, RANGES = { hr: { lo: 60, hi: 100, critLo: 45, critHi: 125 }, map: { lo: 65, hi: 105, critLo: 60, critHi: 130 }, spo2: { lo: 92, critLo: 89 }, rr: { lo: 12, hi: 21, critLo: 8, critHi: 28 }, temp: { lo: 36, hi: 38, critLo: 35, critHi: 40 }, lac: { hi: 2, critHi: 4 } };
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Same question for all three: <b>infection? which organ is in trouble? where does it come from?</b>',
    pearls: [{ icon: 'lungs', text: '<b>Breaths and mind change first. BP falls late.</b>' }],
    extras: [X_L, 'temp'], ranges: RANGES, infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }], infoNote: 'Fictional patients. <b>Ms. D:</b> 38. <b>Mr. L:</b> 70, 80 kg. <b>Mr. K:</b> 47, 75 kg, the man in the 3D journey.',
    stages: [
      { id: 'd', label: 'Ms. D, infection', short: 'Ms. D', sub: 'infection', sev: 'moderate', tag: 'Infection', vitals: { hr: 102, sbp: 118, dbp: 70, spo2: 98, rr: 18, temp: 38.9, pleth: 1, rhythm: 'sinus', lac: 1.3 }, patient: { pallor: 0, sweat: 0.4, mental: 0, rr: 18, neck: 0, urine: 0.7, conc: 0.3, mottle: 0, crackles: 0, flush: 0.5 },
        info: { story: 'Kidney infection. Flank pain, fever since yesterday.', labs: 'WBC 15, creatinine 0.8, platelets 240', plan: 'Cultures, antibiotic, recheck often' } },
      { id: 'l', label: 'Mr. L, sepsis', short: 'Mr. L', sub: 'sepsis', sev: 'severe', tag: 'Sepsis', vitals: { hr: 112, sbp: 104, dbp: 58, spo2: 95, rr: 26, temp: 35.6, pleth: 0.7, rhythm: 'sinus', lac: 2.9 }, patient: { pallor: 0.2, sweat: 0.4, mental: 2, rr: 26, neck: 0, urine: 0.3, conc: 0.8, mottle: 0.1, crackles: 0 },
        info: { story: 'Bile duct blocked. Shivering, yellow eyes, belly pain on the right.', labs: 'Bilirubin 4.1, creatinine 1.7, platelets 92', plan: 'Antibiotic now, fluid, drain the duct' } },
      { id: 'k', label: 'Mr. K, shock', short: 'Mr. K', sub: 'septic shock', sev: 'critical', tag: 'Septic shock', vitals: { hr: 128, sbp: 82, dbp: 42, spo2: 94, rr: 30, temp: 39.2, pleth: 0.4, rhythm: 'sinus', lac: 4.8 }, patient: { pallor: 0.3, sweat: 0.7, mental: 2, rr: 30, neck: -0.6, urine: 0.1, conc: 1, mottle: 0.6, crackles: 0, flush: 0.3 },
        info: { story: 'Cut his hand 4 days ago. Red streaks up to the elbow.', labs: 'Creatinine 1.1, platelets 210: still good', plan: 'Antibiotic, fluid, norepinephrine early, hand surgeon' } }
    ],
    hotspots: [
      { id: 'mind', x: 130, y: 70, ax: 186, ay: 128, icon: 'brain', title: 'Mind', short: 'Mind', look: ['Day, place, squeeze my hand. New confusion = call'], now: ['Clear, uncomfortable', 'Thinks it is 1998', 'Mumbles, looks through you'] },
      { id: 'chest', x: 270, y: 60, ax: 236, ay: 200, icon: 'lungs', title: 'Breathing', short: 'Breaths', look: ['Count a full minute'], now: ['18, easy', '26, shallow', '30, short sentences'] },
      { id: 'hand', x: 470, y: 130, ax: 308, ay: 213, icon: 'hand', title: 'Skin and cap refill', short: 'Skin', look: ['Press the fingertip 10 seconds. Over 3 seconds = slow'], now: ['Hot, pink, 2 seconds', 'Yellow, cool hands, 3 seconds', 'Right hand red and tight. 6 seconds, spotty knees'] },
      { id: 'urine', x: 500, y: 330, ax: 400, ay: 322, icon: 'drop', title: 'Urine', short: 'Urine', look: ['Goal: 0.5 mL/kg/h or more'], now: ['70 mL/h, cloudy', '25 mL/h: he needs 40', '15 mL/h: he needs 38'] }
    ]
  };

  D.redflags = { labels: { signs: 'Signs', do: 'Do now', all: 'All' }, items: [
    { icon: 'brain', label: 'Infection + new confusion', when: 'any hour', sev: 'critical', signs: ['Fast breaths, "not himself"'], do: ['<b>Call. Lactate, cultures, antibiotic</b>'] },
    { icon: 'gauge', label: 'MAP under 65 after fluid', when: 'don\'t wait for liter three', sev: 'critical', signs: ['Slow cap refill, no urine'], do: ['Norepinephrine per order, <b>a good peripheral IV is enough to start</b>'] },
    { icon: 'lungs', label: 'More fluid, more oxygen', when: 'during or after a bolus', sev: 'severe', signs: ['New crackles, SpO₂ falls'], do: ['<b>Stop the bolus.</b> Sit up, call'] },
    { icon: 'clot', label: 'Bleeds and clots at once', when: 'day 1–3', sev: 'critical', signs: ['Oozing sites, purple spots, dark toes'], do: ['Call: DIC labs. No extra sticks'] },
    { icon: 'search', label: 'No better after 6–12 hours', when: 'pressor still going up', sev: 'severe', signs: ['Lactate stuck, fever goes on'], do: ['<b>Ask: "Where is the source? Is it out? Right drug?"</b>'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'inf',
    groups: [{ id: 'inf', label: 'Infection' }, { id: 'bp', label: 'Blood pressure' }],
    items: [
      { id: 'abx', group: 'inf', name: 'Broad antibiotic', icon: 'virus', tag: 'first', dose: 'Per order. <b>First dose full</b>, usually even with weak kidneys', give: ['Cultures first if quick, allergy checked', 'Next doses on time: a late one is a gap'], hold: ['Rash, wheeze, BP drop', 'Later doses: kidney function, pharmacy'] },
      { id: 'van', group: 'inf', name: 'Vancomycin', icon: 'syringe', tag: 'MRSA', dose: 'First dose by weight, per pharmacy', give: ['Only with MRSA risk', 'Slowly, by pump, good IV'], hold: ['<b>Flushing, itching: slow it down</b>, call', 'Creatinine, drug levels'] },
      { id: 'crys', group: 'bp', name: 'Balanced fluid', icon: 'droplets', tag: 'LR and others', dose: 'Often 500 mL steps, 250 mL if heart or kidneys are weak, per order', give: ['Fast, then look: cap refill, lungs, leg raise'], hold: ['Crackles, SpO₂ falls', 'No starches'] },
      { id: 'ne', group: 'bp', name: 'Norepinephrine', icon: 'pump', tag: 'first pressor', dose: 'Titrate to the MAP goal, per order/protocol', give: ['High alert: two-person check', 'Peripheral start OK per policy'], hold: ['<b>IV site pale, cold, hurts: stop there, restart in another good vein at once, call.</b> Old catheter stays in, no flush. Phentolamine per order', 'Never let the bag run dry'] },
      { id: 'vaso', group: 'bp', name: 'Vasopressin', icon: 'pipes', tag: 'second', dose: '0.03 units/min, fixed, per order', give: ['Added, not instead'], hold: ['Cold fingers, belly pain, low sodium'] },
      { id: 'hc', group: 'bp', name: 'Hydrocortisone', icon: 'flask', tag: 'pressor goes up', dose: '50 mg IV every 6 h, or 200 mg/day drip', give: ['Pressor need often falls within a day'], hold: ['Glucose up, sodium up', 'Confusion, stomach bleeding'] }
    ]
  };

  /* ---------- guided simulator: every number is from the table in the header ---------- */
  function set(s, o) { for (var k in o) s[k] = o[k]; }
  function mp(s) { return Math.round((s.sbp + 2 * s.dbp) / 3); }
  function now(s) { return 'BP ' + s.sbp + '/' + s.dbp + ' (MAP ' + mp(s) + ')'; }
  var STEPS_A = [
    { id: 'call', label: 'Notice', accept: ['call'], ok: ['assess'], cue: function (s) { return 'Mrs. B, from a nursing home, urine catheter for a month. "Sleepy today, she is 84." No fever. HR ' + s.hr + ' on metoprolol, breaths ' + s.rr + ', ' + now(s) + '. Usual BP 148/80.'; }, ask: 'What do you do?',
      why: '<b>"I think she has sepsis."</b> New confusion, fast breaths, BP low <b>for her</b>. Time noted. Lactate 3.4.', wrong: { cult: 'Right after the call. You need orders and hands.', abx: 'You need an order. Call.', fluid: 'Soon. First the call: who orders it?', press: 'Too early: no fluid yet.', src: 'First call, first drugs.', narrow: 'No germ yet, no drug yet.' } },
    { id: 'cult', label: 'Cultures', accept: ['cult'], ok: ['assess'], cue: function () { return 'Orders are in. Two IVs work. The antibiotic is on its way from pharmacy.'; }, ask: 'What now, in these minutes?',
      why: '<b>2 blood sets from 2 sites. New catheter, urine from the new one.</b> The old bag only shows old germs.', wrong: { call: 'Done.', abx: 'It is not here yet. Use the minutes.', fluid: 'Good, and it can run at the same time. But what can\'t wait until the antibiotic is in?', press: 'No fluid yet.', src: 'After the antibiotic.', narrow: 'Nothing grew yet.' } },
    { id: 'abx', label: 'Antibiotic', accept: ['abx'], ok: ['assess'], cue: function () { return 'Ceftriaxone is here. The chart says: "Penicillin allergy". Her daughter: "A rash, when she was a child."'; }, ask: 'And now?',
      why: '<b>Mild old rash, different drug: checked with the provider, given, watched.</b> In at 41 minutes.', wrong: { call: 'They know. The drug is in your hand.', cult: 'Done.', fluid: 'Can run next to it. But what about the drug in your hand?', press: 'No fluid yet.', src: 'After the antibiotic.', narrow: 'Later.' } },
    { id: 'fluid', label: 'Fluid', accept: ['fluid'], ok: ['assess'], cue: function (s) { return now(s) + ', cap refill 5 s, urine 15 mL in the last hour. Lungs clear. 60 kg.'; }, ask: 'What helps her now?',
      why: '<b>500 mL, look, 500 mL, look.</b> Leg raise +15%, then +6%. Lungs clear. But the BP drops to 88/44.', wrong: { call: 'They are here.', cult: 'Done.', abx: 'In. The next dose has its time.', press: 'Close. MAP is 67, the tank is empty: fill first.', src: 'She must be stable enough to travel.', narrow: 'Later.', hold: 'It is already in.' } },
    { id: 'press', label: 'Pressor', accept: ['press'], ok: ['assess'], cue: function (s) { return '1,000 mL in. ' + now(s) + '. Leg raise only +6% now. No central line.'; }, ask: 'What is next?',
      why: '<b>Norepinephrine, in a good forearm vein, per order. Goal MAP 60–65: she is over 65.</b> The provider orders 1,000 mL, not 1,800, and writes why: the leg raise. Now 96/50, MAP 65.', wrong: { call: 'They are here.', cult: 'Done.', abx: 'In.', fluid: 'The leg raise says: it will not help much.', src: 'With MAP 59 on the CT table?', narrow: 'Later.', hold: 'It is already in.' } },
    { id: 'src', label: 'Source', accept: ['src'], ok: ['assess'], cue: function (s) { return now(s) + ' on norepinephrine. More awake. She winces when you touch her left side.'; }, ask: 'What is still missing?',
      why: '<b>CT: a stone blocks the left kidney, pus behind it.</b> Drain placed 3 hours after your call. Two days go by.', wrong: { call: 'They are here.', cult: 'Done.', abx: 'In. It hardly reaches pus behind a stone.', fluid: 'The leg raise said no.', press: 'It runs. MAP is at goal.', narrow: 'Later.', hold: 'It is already in.' } },
    { id: 'narrow', label: 'Day 3', accept: ['narrow'], ok: ['assess'], cue: function () { return 'Day 3. Norepinephrine off, lactate 1.2, she jokes. Blood grows E. coli, sensitive to cefazolin. Catheter still in.'; }, ask: 'What do you bring up on rounds?',
      why: '<b>Narrower drug, a stop date, catheter out today.</b>', wrong: { call: 'She is fine.', cult: 'She is better. No new reason.', abx: 'It works. But is it still the right size?', fluid: 'She drinks.', press: 'Off since yesterday.', src: 'The drain works.', wait: 'She is wide awake. What is left to fix?', hal: 'She is clear and jokes.', hold: 'The result is here. Use it.' } }
  ];
  var WRONG_A = { wait: 'Sleepy is not an age. No fever, and sepsis still.', hal: 'It hides the sign. Confusion is her alarm. Find the cause.', hold: 'Results take days. She has hours.' };
  var STEPS_B = [
    { id: 'oxy', label: 'Air + call', accept: ['oxy'], ok: ['assess'], cue: function (s) { return 'Mr. J, heart failure, EF 30%. Cough for 3 days, 38.8 °C. SpO₂ ' + s.spo2 + ', breaths ' + s.rr + ', HR ' + s.hr + ', ' + now(s) + '.'; }, ask: 'First?',
      why: '<b>Sit up, high-flow oxygen, call.</b> SpO₂ 93. Lactate 4.6, cap refill 5 s. X-ray: right lower lobe is white.', wrong: { cult: 'SpO₂ is 88. Air first.', abx: 'Very soon. Air first.', fluid: 'Air first.', press: 'Air first.', lac: 'It goes with the first blood. Air first.', dry: 'This is not his heart failure. He is septic and low.' } },
    { id: 'cult', label: 'Cultures', accept: ['cult'], ok: ['assess'], cue: function (s) { return 'SpO₂ ' + s.spo2 + '. IVs in, antibiotics ordered. He coughs up green sputum.'; }, ask: 'Before the antibiotic?',
      why: '<b>2 blood sets, sputum in the cup.</b> 6 minutes.', wrong: { oxy: 'It works.', abx: 'Give it in a minute. What is lost if you give it first?', fluid: 'Yes, soon. The culture takes minutes.', press: 'Not before a little fluid.', lac: 'Just drawn.', dry: 'With this BP?' } },
    { id: 'abx', label: 'Antibiotic', accept: ['abx'], ok: ['assess'], cue: function () { return 'No allergies. About 15 minutes since you saw him.'; }, ask: 'Now?',
      why: '<b>Antibiotics in at 30 minutes, per order.</b>', wrong: { oxy: 'It works.', cult: 'Done.', fluid: 'Next. The antibiotic is ready in your hand.', press: 'Not yet.', lac: 'Too soon to repeat.', dry: 'With this BP?' } },
    { id: 'fluid', label: 'Fluid?', accept: ['fluid'], ok: ['assess'], cue: function (s) { return now(s) + ', cap refill 5 s. Leg raise: +14%. 90 kg: the 30 mL/kg order set says 2,700 mL. EF 30%.'; }, ask: 'What do you suggest?',
      why: '<b>250 mL, look, 250 mL, look.</b> Then leg raise +5%: enough. The provider orders 500 mL and writes why: heart failure.', wrong: { oxy: 'It works.', cult: 'Done.', abx: 'In.', press: 'Soon. The leg raise says his heart can still use a little fluid.', lac: 'Too soon to repeat.', dry: 'He is septic and dry inside the vessels.' } },
    { id: 'press', label: 'BP', accept: ['press'], ok: ['assess'], cue: function (s) { return '500 mL in. ' + now(s) + ', leg raise +5%, crackles the same.'; }, ask: 'What now?',
      why: '<b>Norepinephrine per order.</b> 98/50, MAP 66. Echo: weak, but no worse than before.', wrong: { oxy: 'It works.', cult: 'Done.', abx: 'In.', fluid: 'The leg raise says no. More goes to his lungs.', lac: 'Soon. MAP is 62 now.', dry: 'With this BP?', nofl: 'Right, no more fluid. But what about the BP?' } },
    { id: 'lac', label: 'Is it working?', accept: ['lac'], ok: ['assess'], cue: function (s) { return 'Norepinephrine runs. ' + now(s) + '. The first lactate was 4.6. The repeat is due about 3 hours after it.'; }, ask: 'How do you know that his cells get better?',
      why: '<b>About 3 hours after the first: lactate 2.7, cap refill 3 s, urine 50 mL/h.</b> The MAP alone does not tell you. Three days go by, the pressor comes off.', wrong: { oxy: 'It works.', cult: 'Done.', abx: 'In. Next dose on time.', fluid: 'What would tell you that he needs it?', press: 'MAP is at goal.', dry: 'Not on a pressor.', nofl: 'Fine. But how do you know that he gets better?', met: 'Not on a pressor.' } },
    { id: 'dry', label: 'Day 4', accept: ['dry'], ok: ['assess'], cue: function (s) { return 'Day 4. No pressor since yesterday, ' + now(s) + '. Lactate 1.1. Up 5 kg, swollen legs, crackles on both sides.'; }, ask: 'What do you ask for?',
      why: '<b>Now the water comes off: furosemide per order.</b> Shock is over. Heart failure pills back step by step.', wrong: { oxy: 'It helps, but the lungs stay wet. Why?', cult: 'No fever, lactate normal.', abx: 'They work.', fluid: 'He has 5 kg too much.', press: 'BP is good.', lac: '1.1. Look at his legs.', nofl: 'Right, nothing more in. But how does the extra come out?', met: 'His pulse is 88. Look at his legs.', big: 'He has 5 kg too much.' } }
  ];
  var WRONG_B = { big: '2,700 mL at once into an EF of 30%. Steps, with a look after each one.', nofl: 'Heart failure does not mean zero fluid in septic shock.', met: 'His fast pulse keeps him alive. Slow it, and the BP falls.' };
  D.sim = {
    ranges: RANGES, monitor: { extras: [X_L], title: 'Sepsis simulator', mapTarget: 60 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Sepsis simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Mrs. B', sub: '84, "just sleepy"', bag: 'LR', start: 'Mrs. B, 84, 60 kg. Nursing home, catheter, metoprolol.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (s) { return '<b>' + now(s) + ', lactate ' + s.lac.toFixed(1) + '.</b> She goes back home on day 8. <b>Take-home:</b> no fever, no fast pulse, still sepsis. Compare with her normal. Mild old rash: check, don\'t skip. A pressor can start in a forearm vein. <b>The drain saved her.</b>'; } },
      { id: 'b', label: 'Mr. J', sub: 'weak heart', bag: 'LR', start: 'Mr. J, 66, 90 kg. Heart failure, EF 30%. Pneumonia.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (s) { return '<b>' + now(s) + ', lactate ' + s.lac.toFixed(1) + '.</b> <b>Take-home:</b> a weak heart still gets fluid: small steps, leg raise, pressor early, the reason in the chart. Later the water must come off.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Look at the patient + monitor', short: 'look', icon: 'eye', kind: 'test' },
      { id: 'wait', label: 'Let her sleep, recheck at 4', short: 'wait', icon: 'bed', kind: 'test', only: ['a'] },
      { id: 'press', label: 'Norepinephrine, per order', short: 'norepinephrine', icon: 'pump', kind: 'blood' },
      { id: 'call', label: 'Say "sepsis", rapid response', short: 'call', icon: 'phone', kind: 'test', only: ['a'] },
      { id: 'big', label: '2,700 mL, wide open', short: '30 mL/kg at once', icon: 'glass', kind: 'blood', only: ['b'] },
      { id: 'cult', label: 'Cultures', short: 'cultures', icon: 'flask', kind: 'test' },
      { id: 'hal', label: 'Haloperidol for confusion', short: 'haloperidol', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'fluid', label: 'Fluid in small steps, leg raise', short: 'fluid steps', icon: 'droplets', kind: 'blood' },
      { id: 'oxy', label: 'Sit up, oxygen, call', short: 'oxygen, call', icon: 'lungs', kind: 'test', only: ['b'] },
      { id: 'met', label: 'Metoprolol for HR 118', short: 'metoprolol', icon: 'heart', kind: 'blood', only: ['b'] },
      { id: 'src', label: 'CT, find and drain the source', short: 'source', icon: 'scalpel', kind: 'test', only: ['a'] },
      { id: 'lac', label: 'Repeat lactate, cap refill', short: 'lactate', icon: 'hand', kind: 'test', only: ['b'] },
      { id: 'hold', label: 'Hold antibiotic for results', short: 'hold', icon: 'clock', kind: 'test', only: ['a'] },
      { id: 'abx', label: 'Antibiotic: allergy check, give', short: 'antibiotic', icon: 'virus', kind: 'blood' },
      { id: 'narrow', label: 'Narrow drug, catheter out', short: 'narrow', icon: 'target', kind: 'test', only: ['a'] },
      { id: 'dry', label: 'Take fluid off, per order', short: 'diuretic', icon: 'drop', kind: 'blood', only: ['b'] },
      { id: 'nofl', label: 'No fluid: heart failure', short: 'no fluid', icon: 'x', kind: 'test', only: ['b'] }
    ],
    init: function (sc) {
      var s = sc.id === 'a' ? { scn: 'a', hr: 94, sbp: 98, dbp: 52, spo2: 94, rr: 24, temp: 36.2, lac: 3.4, mental: 2, crt: 5 } : { scn: 'b', hr: 118, sbp: 92, dbp: 50, spo2: 88, rr: 30, temp: 38.8, lac: 4.6, mental: 1, crt: 5 };
      set(s, { t: 0, called: false, cult: false, abx: 0, ml: 0, press: false, src: false, end: false, late: false, harm: false, wet: 0, off: false }); return s;
    },
    act: function (s, id) {
      var m = '', v = 'normal', a = s.scn === 'a';
      if (id === 'assess') { s.t += 2; v = 'info'; m = 'HR ' + s.hr + ', ' + now(s) + ', breaths ' + s.rr + ', SpO₂ ' + s.spo2 + ', cap refill ' + s.crt + ' s, lungs ' + (s.wet ? 'wet' : a ? 'clear' : 'crackles on the right') + '.'; }
      else if (id === 'call' || id === 'oxy') { if (s.called && (a || s.spo2 >= 90)) { s.t += 2; v = 'info'; m = 'The team is here.'; } else { s.called = true; s.t += 5; if (a) m = 'Lactate ' + s.lac.toFixed(1) + '. Orders come in.'; else { s.spo2 = 93; s.rr = 26; m = 'SpO₂ 93. Lactate ' + s.lac.toFixed(1) + '.'; } } }
      else if (id === 'cult') { s.t += 8; if (s.cult) { v = 'info'; m = 'Already sent.'; } else { s.cult = true; if (s.abx) { v = 'severe'; m = 'Sent, but after the antibiotic: the germ may not grow.'; } else m = a ? 'Blood from both arms, urine from the new catheter.' : 'Blood from both arms, green sputum.'; } }
      else if (id === 'abx') { s.t += a ? 28 : 17; if (s.abx) { v = 'info'; m = 'The next dose has its own time.'; } else { s.abx = s.t; m = (a ? 'Ceftriaxone is in. No rash, no wheeze.' : 'Antibiotics are in.') + (s.cult ? '' : ' No cultures: later nobody knows which drug fits.'); if (!s.cult) v = 'severe'; } }
      else if (id === 'fluid') {
        s.t += 30; if (s.end) { s.harm = true; s.wet = 1; s.spo2 = Math.min(s.spo2, 90); v = 'severe'; m = 'She does not need it.'.replace('She', a ? 'She' : 'He') + ' SpO₂ ' + s.spo2 + '.'; }
        else if (!s.ml) { s.ml = a ? 1000 : 500; s.crt = 4; if (!s.press) set(s, a ? { sbp: 88, dbp: 44, hr: 98 } : { sbp: 90, dbp: 48, hr: 114 }); m = s.ml.toLocaleString('en-US') + ' mL in steps. Leg raise now +' + (a ? 6 : 5) + '%. ' + now(s) + '.'; v = 'moderate'; }
        else { s.ml += 250; s.harm = true; s.wet = 1; s.spo2 = Math.max(82, s.spo2 - 4); m = 'The leg raise said no. Crackles, SpO₂ ' + s.spo2 + '.'; v = 'critical'; }
      }
      else if (id === 'big') { s.t += 60; s.harm = true; s.wet = 1; s.ml += 2700; s.spo2 = Math.max(80, s.spo2 - 9); s.rr = 36; m = 'SpO₂ ' + s.spo2 + ', pink foam. He may need a breathing tube.'; v = 'critical'; }
      else if (id === 'nofl') { s.t += 30; if (s.ml) { m = 'He had ' + s.ml.toLocaleString('en-US') + ' mL. No more is right.'; v = 'info'; } else { s.harm = true; s.crt = 6; s.lac = 5.4; m = 'Cap refill 6 s, lactate 5.4.'; v = 'critical'; } }
      else if (id === 'press') { s.t += 15; if (s.press && mp(s) >= 60) { m = 'It runs. ' + now(s) + '.'; v = 'info'; } else if (s.press) { set(s, a ? { sbp: 96, dbp: 50 } : { sbp: 98, dbp: 50 }); m = 'Dose up, per order: ' + now(s) + '.'; v = 'moderate'; } else if (s.off) { m = now(s) + '. No need.'; v = 'info'; } else { s.press = true; if (a) set(s, { sbp: 96, dbp: 50, hr: 92, mental: 1 }); else set(s, { sbp: 98, dbp: 50, hr: 110 }); m = now(s) + '. IV site checked.' + (s.ml ? '' : ' But the tank is still empty.'); if (!s.ml) v = 'moderate'; } }
      else if (id === 'src') { if (s.src) { s.t += 5; m = 'The drain works.'; v = 'info'; } else if (mp(s) < 60) { s.harm = true; s.t += 20; set(s, { sbp: 74, dbp: 38 }); m = 'On the CT table: ' + now(s) + '. Back to the ICU.'; v = 'critical'; } else { s.t += 90; s.src = true; if (s.press && s.abx) { s.end = true; } m = '<b>Stone, pus behind it. Drain in.</b> 60 mL of pus.'; if (s.abx) { s.lac = 1.8; s.crt = 3; } if (s.end) dayA(s); else { v = 'moderate'; m += ' But the rest of the plan has gaps.'; } } }
      else if (id === 'narrow') { s.t += 10; if (!s.end) { m = 'Nothing has grown yet, and she is still sick.'; v = 'info'; } else if (!s.cult) { m = 'No cultures, no germ name: the team has to guess the drug. Catheter out.'; v = 'moderate'; } else { m = 'Cefazolin, stop date in the chart. Catheter out.'; } }
      else if (id === 'lac') { if (!s.end && (!s.press || !s.abx || s.spo2 < 90 || mp(s) < 60)) { s.t += 5; m = 'Lactate ' + s.lac.toFixed(1) + ', cap refill ' + s.crt + ' s. ' + (s.end ? 'Good.' : 'Not better yet.'); v = 'info'; } else if (s.end) { s.t += 5; m = 'Lactate 1.1.'; v = 'info'; } else { m = 'Lactate ' + s.lac.toFixed(1) + ' → 2.7. Three days go by, the pressor comes off.'; s.end = true; s.off = true; s.press = false; s.t += 4320 - s.t; set(s, { lac: 1.1, crt: 2, hr: 88, sbp: 118, dbp: 66, rr: 22, temp: 37.1, wet: 1, mental: 0 }); } }
      else if (id === 'dry') { s.t += 60; if (s.end) { s.wet = 0; s.spo2 = 95; s.rr = 18; m = 'Liters of urine. Lungs clearer, SpO₂ 95.'; } else { s.harm = true; set(s, { sbp: 78, dbp: 40 }); m = now(s) + '. He was empty inside the vessels.'; v = 'critical'; } }
      else if (id === 'wait') { s.t += 120; s.harm = true; if (s.end) { m = 'She sleeps well. Vitals stay good.'; v = 'info'; s.harm = false; } else { set(s, { sbp: 80, dbp: 40, lac: 5.2, mental: 3 }); m = 'Two hours later: ' + now(s) + ', lactate 5.2.'; v = 'critical'; } }
      else if (id === 'hal') { s.t += 20; s.harm = true; s.mental = 3; m = 'Quiet now. And nobody sees her get worse.'; v = 'critical'; }
      else if (id === 'hold') { s.t += 120; if (s.abx) { m = 'It is already in.'; v = 'info'; } else { s.harm = true; s.lac = 5.0; m = 'Two hours lost. Lactate 5.0.'; v = 'critical'; } }
      else if (id === 'met') { s.t += 5; s.harm = true; set(s, { hr: 84, sbp: 72, dbp: 38 }); m = 'HR 84, ' + now(s) + '.'; v = 'critical'; }
      if (a && s.src && s.press && s.abx && !s.end && mp(s) >= 60) { s.end = true; dayA(s); m += ' Now the plan is complete. Two days go by.'; }
      return { text: m, sev: v };
      function dayA(q) { q.press = false; q.off = true; q.t = 2880; set(q, { sbp: 126, dbp: 68, hr: 76, rr: 16, spo2: 96, lac: 1.2, crt: 2, temp: 36.7, mental: 0 }); }
    },
    derive: function (s) {
      var al = [], a = s.scn === 'a';
      if (mp(s) < 60) al.push({ sev: 'critical', text: 'MAP ' + mp(s) + ': under 60.' }); else if (mp(s) < 65) al.push({ sev: 'moderate', text: 'MAP ' + mp(s) + ', cap refill ' + s.crt + ' s.' });
      if (s.spo2 < 92) al.push({ sev: s.spo2 < 89 ? 'critical' : 'severe', text: 'SpO₂ ' + s.spo2 + '.' });
      if (!s.abx) al.push({ sev: s.t > 60 ? 'critical' : 'severe', text: s.t > 60 ? 'Over 1 hour, no antibiotic.' : 'No antibiotic yet.' });
      if (a && !s.src) al.push({ sev: 'info', text: 'Source still in place.' });
      return {
        vitals: { hr: s.hr, sbp: s.sbp, dbp: s.dbp, spo2: s.spo2, rr: s.rr, pleth: s.crt > 4 ? 0.45 : 0.8, rhythm: 'sinus', lac: s.lac },
        patient: { pallor: 0.2, sweat: a ? 0 : 0.4, mental: s.mental, rr: s.rr, neck: s.wet ? 0.7 : -0.2, urine: s.end ? 0.7 : 0.2, conc: s.end ? 0.2 : 0.8, mottle: s.crt > 5 ? 0.5 : s.crt > 4 ? 0.25 : 0, crackles: s.wet ? 0.8 : a ? 0 : 0.4, airway: !a && s.called ? 'nc' : undefined, edema: !a && s.end && s.wet ? 0.6 : 0 },
        alerts: al,
        labs: [{ label: 'Lactate', value: s.lac.toFixed(1), sev: s.lac > 4 ? 'critical' : s.lac > 2 ? 'severe' : 'normal' }, { label: 'Cap refill', value: s.crt + ' s', sev: s.crt > 3 ? 'severe' : 'normal' }],
        totals: [{ label: 'elapsed', value: s.t < 90 ? s.t + ' min' : s.t < 1440 ? (s.t / 60).toFixed(1) + ' h' : 'day ' + (Math.floor(s.t / 1440) + 1) }, { label: 'fluid', value: s.ml.toLocaleString('en-US') + ' mL' }]
      };
    },
    checks: [
      { label: 'Antibiotic within 1 hour', hint: 'Both are likely sepsis', test: function (v, s) { return s.abx ? s.abx <= 60 : null; } },
      { label: 'MAP 60 or more', hint: 'Both are over 65: goal 60–65', test: function (v, s) { return mp(s) >= 60; } },
      { label: 'SpO₂ 92 or more', hint: 'And lungs not wetter', test: function (v, s) { return s.spo2 >= 92; } },
      { label: 'Safe choices', hint: 'No harm so far', test: function (v, s) { return s.harm ? false : null; } }
    ]
  };

  /* ---------- quiz (15) ---------- */
  D.quiz = [
    { tag: 'Definition', plan: [TP.sepsis, TP.early], q: 'Four patients have pneumonia. Which finding shows that the infection has become sepsis?',
      options: ['Temperature 39.4 °C and a WBC of 17', 'Creatinine 2.4, was 0.9 last week', 'Heart rate 112 after a walk', 'Thick green sputum since day 3'], answer: 1, why: 'Sepsis = infection plus a new organ problem. A kidney that fails counts. Fever, a high white count and sputum only show infection.' },
    { tag: 'She is just sleepy', plan: [TP.early, TP.emerg], q: 'An 88-year-old on metoprolol is newly confused. Temperature 36.1 °C, HR 82, breaths 26, BP 104/58 (usually 156/84), burning urine. What is the best next step?',
      options: ['Recheck in 4 hours: no fever', 'Give a sedative at bedtime', 'Encourage fluids by mouth', 'Call now: suspected sepsis'], answer: 3, why: 'Older adults often have no fever, and a beta-blocker hides the fast pulse. New confusion, fast breaths and a BP far below her normal are enough to call.' },
    { tag: 'Hard stick', plan: [TP.sepsis, TP.meds], q: 'Septic shock was recognized 45 minutes ago. Two people have failed to get blood cultures. The antibiotic is at the bedside, one IV works. What should the nurse do?',
      options: ['Give the antibiotic now, keep trying cultures', 'Wait until both culture sets are drawn', 'Ask for a central line first, then cultures', 'Give half the dose until the cultures are drawn'], answer: 0, why: 'Cultures come first only if they don\'t cause a big delay. In shock the antibiotic belongs in the first hour.' },
    { tag: 'How fast?', plan: [TP.sepsis], q: 'A patient may have sepsis or a drug reaction. MAP 78, lactate 1.4, awake. By the 2026 guideline, what fits best?',
      options: ['Antibiotic within 10 minutes, before any other test', 'Fast work-up, treat by 3 hours if still suspected', 'No antibiotic until a blood culture is positive', 'Antibiotic only if BP falls'], answer: 1, why: 'Possible sepsis without shock: look quickly, and treat within 3 hours if the worry stays. Shock or likely sepsis: within 1 hour.' },
    { tag: 'The line', plan: [TP.sepsis, TP.hai], q: 'Day 9 of a jugular central line. The patient shivers minutes after a flush: 39.6 °C. Lungs, urine and belly look clean; the site looks normal. How should cultures be drawn?',
      options: ['Two sets from the central line, one hour apart', 'A swab of the skin around the insertion site', 'One from the line, one from a vein, together', 'One set from a vein, after the line has been removed'], answer: 2, why: 'Two samples at the same time show if the line is the source: its bottle grows first. A normal site does not clear the line.' },
    { tag: 'Lactate', plan: [TP.resp, TP.sepsis], q: 'Epinephrine was started 3 hours ago for septic shock. MAP rose to 68, cap refill is 2 seconds, urine 60 mL/h. Lactate went from 2.6 to 4.1. What is the best reading?',
      options: ['The antibiotic does not cover the germ; change it now', 'The drug may raise it; report it with the good signs', 'He is dry again and needs another 30 mL/kg of fluid', 'The sample was handled badly; ignore the result'], answer: 1, why: 'Epinephrine makes the body produce lactate, even with good blood flow. Skin, urine and MAP all improve. Report it, trend it, keep looking for other causes.' },
    { tag: 'Dialysis', plan: [TP.fluid, TP.sepsis], q: 'A dialysis patient has septic shock: BP 76/44, cold hands, clear lungs, SpO₂ 95. Which plan is safest?',
      options: ['No IV fluid at all: the kidneys can\'t remove any of it', '30 mL/kg as fast as possible, then a chest X-ray', 'Dialysis first, then fluid if BP allows', 'Small boluses, recheck after each, pressor early'], answer: 3, why: 'Shock needs flow, with or without kidneys. Small steps with a check after each one show when to stop. Zero fluid and everything at once are both risky.' },
    { tag: 'Leg raise', plan: [TP.hemo, TP.fluid], q: 'Which way of doing a passive leg raise gives a useful answer?',
      options: ['From half-sitting, tilt the bed; watch stroke volume for a minute', 'Lift both legs by hand; read the cuff BP after 10 minutes', 'Start flat, put pillows under the legs; watch the heart rate', 'Let the patient lift both legs from half-sitting; watch the CVP'], answer: 0, why: 'Tilting the bed from half-sitting moves the most blood without effort or pain. The effect is quick and short, and BP alone can miss it.' },
    { tag: 'No central line', plan: [TP.hemo, TP.meds], q: 'After 2 liters, MAP is 55 and the leg raise adds 3%. The central line will take an hour. What should the nurse expect?',
      options: ['A third and fourth liter while waiting', 'Head-down position until the line is in', 'Norepinephrine now, by peripheral IV', 'Vasopressin alone, given as a push'], answer: 2, why: 'An hour with a MAP of 55 harms organs. The guideline supports a peripheral start, with close checks of the site. More fluid will not help: +3%.' },
    { tag: 'Third step', plan: [TP.meds, TP.sepsis], q: 'Norepinephrine has been 0.3 mcg/kg/min for 5 hours and vasopressin runs at 0.03 units/min. MAP is 61 at age 50. Which order should the nurse expect next?',
      options: ['Vasopressin titrated up to 0.1 units/min', 'Hydrocortisone 50 mg IV every 6 hours', 'Metoprolol to slow the heart', 'A starch fluid, 500 mL'], answer: 1, why: 'Norepinephrine at 0.25 or more for at least 4 hours: a steroid is suggested. Vasopressin stays fixed. Starches harm the kidneys.' },
    { tag: 'Oozing', plan: [TP.mods, TP.emerg], q: 'Day 2 of sepsis. Blood oozes from three IV sites, toes are dark, platelets 46 (190 yesterday), INR 2.3, fibrinogen low. What is happening?',
      options: ['Too much heparin in the line flushes', 'Lack of vitamin K from poor eating', 'Normal dilution after a lot of fluid', 'Clotting and bleeding together (DIC)'], answer: 3, why: 'Tiny clots use up platelets and clotting factors, so the patient clots and bleeds at once. Call, avoid extra sticks, treat the sepsis.' },
    { tag: 'No better', plan: [TP.sepsis, TP.resp], q: 'Fourteen hours after the right antibiotic and fluid for a bile duct infection, the pressor dose still climbs and lactate stays 4. Which question matters most?',
      options: ['Has the duct been drained?', 'Is it time to stop the antibiotic?', 'Can he have acetaminophen?', 'Is the MAP goal too low?'], answer: 0, why: 'Antibiotics hardly reach pus behind a blockage. Source control should happen early, within about 6 hours if possible.' },
    { tag: 'Culture is back', plan: [TP.meds, TP.sepsis], q: 'Day 3: off pressors, awake. Blood grows E. coli that cefazolin can treat. The patient still gets meropenem and vancomycin. What should the nurse bring up?',
      options: ['Keep both drugs until day 14 to be on the safe side', 'Add a drug against fungus until he goes home', 'Change to a narrower drug, set a stop date', 'Stop all antibiotics, because he is awake'], answer: 2, why: 'Known germ, known sensitivity: narrow it. That spares kidneys, gut and future antibiotics. Stopping at day 3 of a blood infection is too early.' },
    { tag: 'Quality rule', plan: [TP.fluid, TP.sepsis], q: 'An 85 kg patient with heart failure and septic shock gets 1,000 mL instead of 2,550 mL. What should the chart show to meet the SEP-1 rule?',
      options: ['A nurse\'s note that the lungs sounded wet', 'Nothing more: heart failure is always exempt', 'The rest of the fluid, given by hour 6', 'The ordered volume and the provider\'s reason'], answer: 3, why: '30 x 85 = 2,550 mL. SEP-1 accepts less if the provider orders the volume and writes why. The order must come from the provider.' },
    { type: 'sata', tag: 'Going home', plan: [TP.sepsis, TP.resp], q: 'A patient goes home after sepsis. What should the nurse teach? Select all that apply.',
      options: ['Weakness and poor memory can last for months', 'Another infection soon is very unlikely', 'Fast breathing or new confusion: get help at once', 'Go over the pill list: which stopped drugs should restart?', 'Stay in bed for the first month'], answer: [0, 2, 3], why: 'Recovery is slow, and about 4 in 10 are back in the hospital within 90 days, often with a new infection. Moving helps; bed rest makes weakness worse.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-810.',
      'Ranzani OT, et al. Development and validation of the Sequential Organ Failure Assessment (SOFA)-2 score. JAMA. 2025;334(23):2090-2103. doi:10.1001/jama.2025.20516. PMC12573119',
      'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. 2026;54(4):725-812. doi:10.1097/CCM.0000000000007075',
      'Kim G, Kim WY. Prioritizing the patient through a continuum of personalized care: insights from the 2026 Surviving Sepsis Campaign guidelines. Acute Crit Care. 2026;41(2):419-427. doi:10.4266/acc.004550. PMC13268726',
      'Azevedo LCP, Myatra SN, Hammond N. Using the 2026 Surviving Sepsis Campaign guidelines in practice. Crit Care Sci. 2026;38:e20260036. PMC13124120',
      'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143.',
      'Hernández G, et al. Effect of a resuscitation strategy targeting peripheral perfusion status vs serum lactate levels (ANDROMEDA-SHOCK). JAMA. 2019;321(7):654-664.',
      'ANDROMEDA-SHOCK-2 Investigators. Personalized hemodynamic resuscitation targeting capillary refill time in early septic shock. JAMA. 2025;334(22):1988-1999. doi:10.1001/jama.2025.20402',
      'Monnet X, Teboul JL. Passive leg raising: five rules, not a drop of fluid! Crit Care. 2015;19:18. doi:10.1186/s13054-014-0708-5. PMC4293822',
      'Rhee C, et al. Infectious Diseases Society of America position paper on the SEP-1 sepsis quality measure. Clin Infect Dis. 2021;72(4):541.',
      'ADAPT-Sepsis trial: biomarker-guided antibiotic duration for hospitalized patients with suspected sepsis. JAMA. 2025;333(8):682-693. doi:10.1001/jama.2024.26458',
      'de Jong E, et al. Efficacy and safety of procalcitonin guidance in reducing the duration of antibiotic treatment in critically ill patients (SAPS). Lancet Infect Dis. 2016. PMID 26947523',
      'Hooton TM, et al. Diagnosis, prevention, and treatment of catheter-associated urinary tract infection in adults: IDSA guidelines. Clin Infect Dis. 2010. doi:10.1086/650482',
      'Centers for Disease Control and Prevention. Managing persons who have a history of penicillin allergy. STI treatment guidelines.',
      'Society for Maternal-Fetal Medicine. Consult Series #67: maternal sepsis. Am J Obstet Gynecol. 2023. doi:10.1016/j.ajog.2023.05.019',
      'Prescott HC, Angus DC. Enhancing recovery from sepsis: a review. JAMA. 2018;319(1):62-75. PMC5839473',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the SOFA-2 paper and two open papers with the 2026 recommendation tables were read in full. The 2026 guideline itself and all other sources were checked as abstracts, summaries and search extracts in December 2026. The SEP-1 manual was not read: use your hospital\'s current version. Usual teaching, not confirmed in a primary source: how each source looks, line cultures at the same time, sample tips, skin checks, course lengths. Where sources differ: older and newer SOFA limits, SEP-1 and the guideline, how much fluid, and HR limits in pregnancy (over 100 or over 110).',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your sepsis protocol, pharmacy advice and product labels.'
  };
  window.SHOCK_DATA = D;
})();
