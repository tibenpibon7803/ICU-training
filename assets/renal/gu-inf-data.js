/*
 * Renal and GU infections — QUICK-format lesson (Renal and Genitourinary 4c). Page data for ShockUI + LessonUI (redflags)
 * + RenalUI (assets/renal/renal.js: rnpick, rngame, rnstrip, rnhour).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. No source was read in full: the full-text site asked for a robot check, so reading stopped there.
 *  [S] IDSA 2019 (Nicolle, asymptomatic bacteriuria): older patient, bacteria, NEW confusion, no urinary signs, no fever or low BP: look for other causes and observe, no antibiotic (strong recommendation, very low-quality evidence).
 *      Do not screen or treat: diabetes, catheter under 30 days, long-term catheter (secondary summary), surgery outside the urinary tract. DO screen and treat: pregnancy; before urologic procedures that injure the lining.
 *  [S] IDSA 2025 (complicated UTI): complicated = beyond the bladder (kidney, fever, blood, catheter infection), men and women. About 7 days if improving, rather than 14; longer if the source is not fixed. Does not cover prostatitis.
 *  [S] Catheter in more than 2 weeks and still needed: change it, culture from the NEW one, before antibiotics (IDSA catheter guideline, Hooton 2010).   [T] 2 weeks or less: scrubbed sample port.
 *  [S] Bacteria in the urine: 3-10% more per catheter day, near 100% after 30 days (CDC 2009); about 5% per day (Merck Manual). Day 9 = common, not certain. Never from the bag: live page foley-care.html.
 *  [S] SSC 2026: antibiotics ideally within 1 h, 30 mL/kg in 3 h for poor perfusion, MAP 65 (60-65 if 65 or older), source control ideally within 6 h. Matches live pages distributive.html and peritonitis.html.
 *  [S] Blocked + infected kidney: urgent stent or nephrostomy, stone removed later (EAU, AUA, CUA). Either works about equally well. Drainage 2 days or more after admission: odds of death 29% higher (Haas 2020, OR 1.29).
 *  [S] Nephrostomy: 5-10 mL sterile saline, gentle, only when needed (UK and Australian hospital guides); check kinks; do not push a fallen tube back.   [T] pink urine for a day or two, record each side.
 *  [S] Urine 200 mL/h or more for 2 h, or 3 L in 24 h, after a blockage opens = post-obstructive diuresis.
 *  [S] No better after 48-72 h of the right antibiotic: image for an abscess (reviews). Size limit for draining differs (3 to 5 cm): not on the page.
 *  [S] Gas in the kidney: diabetes in most (60-70% to over 90%, sources differ); antibiotics + drain first, kidney removal if that fails (StatPearls, Huang 2000).
 *  [S] Fournier: SGLT2 warning, FDA 2018; early surgery matters most (StatPearls).   [T] pain worse than the skin looks, crackling.
 *  [S] Prostatitis: no massage (bacteria into the blood), AAFP 2016; retention: ask urology, suprapubic may be better than urethral (StatPearls); fever past 36 h: image for abscess (AAFP 2016).
 * PATIENTS (fictional): MAP 84/46 = 59 (quiz).
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', FOL = '../skills/foley-care.html', SEP = '../shock/distributive.html';

  D.backnav = {
    back: { label: 'Renal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Renal', href: LIST }, { label: '4c. Infections' }],
    end: 'Done with kidney and urine infections?',
    next: { pre: 'Next', label: 'Renal list', href: LIST },
    endLinks: [{ label: 'Related: Foley catheter care', href: FOL, icon: 'droplets' }]
  };

  D.page = {
    title: 'Infections (e.g., kidney, urosepsis)',
    lead: 'Germs climb. How high are they, and does this patient need an antibiotic at all?',
    eyebrow: 'CCRN test plan · Renal 4c',
    format: { type: 'quick', min: 8 },
    hero: ['#10240c', '#2f5d16', '#a5d64c'],
    chips: ['Germs alone ≠ infection', 'Blocked + fever = drain now', 'Old catheter? Change, then culture'],
    sections: [
      { id: 'climb', nav: 'Germs climb', title: 'Key picture: germs climb', components: ['rnpick@climb'] },
      { id: 'treat', nav: 'Treat or not?', title: 'Bacteria in the urine: treat or not?', components: ['rngame', 'rnstrip'] },
      { id: 'hour', nav: 'First hour', title: 'Urosepsis: the first hour', components: ['rnhour'] },
      { id: 'stone', nav: 'Infected stone', title: 'Infected stone: drain it now', components: ['rnpick@stone'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { inf: 'Infections (e.g., kidney, urosepsis)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', prev: 'Monitor and implement strategies to prevent hospital acquired infections' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Renal and Genitourinary', icon: 'kidney', items: ['c. ' + TP.inf] }, { label: 'Nursing actions', icon: 'check', items: [TP.prev, TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) climb ---------- */
  D.climb = {
    name: 'How high are the germs?', cols: 1, art: 'climb', side: true, start: 'kidney',
    items: [
      { id: 'blood', label: 'Blood', sub: 'urosepsis', icon: 'warn', sev: 'critical', rows: [['eye', 'Signs', 'low BP, fast breathing, <b>new confusion</b>, less urine.'], ['flask', 'Labs', 'lactate up, creatinine up, blood cultures.'], ['bolt', 'You do', '<b>call, start the first hour.</b> Ask: is something blocked?', 'do']] },
      { id: 'kidney', label: 'Kidney', sub: 'pyelonephritis', icon: 'kidney', sev: 'severe', rows: [['eye', 'Signs', '<b>fever, shaking chills, flank pain</b>, vomiting.'], ['flask', 'Labs', 'WBC up, germs and white cells in the urine.'], ['bolt', 'You do', 'cultures, then antibiotic. No better in 2 to 3 days: ask for a scan.', 'do']] },
      { id: 'ureter', label: 'Ureter', sub: 'often a stone', icon: 'rnstone', sev: 'severe', rows: [['eye', 'Signs', 'waves of pain, flank to groin. Can’t lie still.'], ['flask', 'Labs', 'blood in the urine. CT or ultrasound finds the block.'], ['bolt', 'You do', '<b>stone + fever = emergency.</b> Call now.', 'do']] },
      { id: 'bladder', label: 'Bladder', sub: 'cystitis', icon: 'droplets', sev: 'moderate', rows: [['eye', 'Signs', 'burning, must go now, low belly pain. <b>No fever.</b>'], ['flask', 'Labs', 'white cells in the urine. Blood tests are normal.'], ['bolt', 'You do', 'tell the provider: symptoms + germs = treat. Catheter in? Ask if it can come out today.', 'do']] }
    ],
    note: 'Past the bladder, or with fever or a catheter infection, it is called “complicated”. If the patient improves, about 7 days of antibiotic is often enough.'
  };

  /* ---------- 2) treat or not ---------- */
  D.rngame = {
    kinds: [{ id: 'yes', label: 'Needs treatment', icon: 'syringe' }, { id: 'no', label: 'No antibiotic', icon: 'rnban' }],
    cases: [
      { who: 'Mr. K, 84, catheter for 9 days', clue: 'Confused since last night. That is all.', tags: ['Urine: bacteria', '98.4 °F', 'BP 132/70', 'No pain'], a: 'no',
        why: 'Confusion alone does not prove a urine infection. Each catheter day adds germs, so a positive culture is common by day 9.', act: 'look for the real cause: drugs, oxygen, glucose, pain, sleep, constipation, stroke. <b>Fever or low BP? Then it is sepsis until proven otherwise.</b>', no: 'Any fever? Any low BP? Any pain when you press?' },
      { who: 'Ms. L, 29, 14 weeks pregnant', clue: 'Feels well. Routine urine culture.', tags: ['Urine: bacteria', '98.2 °F', 'No burning'], a: 'yes',
        why: 'Pregnancy is an exception. Untreated, germs can reach the kidney.', act: 'tell the provider. The antibiotic must be safe in pregnancy.', no: 'She feels fine, but two groups are treated without symptoms.' },
      { who: 'Mr. N, 66, stone removal by scope tomorrow', clue: 'No symptoms. Pre-op culture is back.', tags: ['Urine: bacteria', '98.6 °F', 'BP 128/76'], a: 'yes',
        why: 'The scope injures the lining, and germs can enter the blood. The second exception.', act: 'make sure urology sees the result before the procedure.', no: 'Where will the surgeon work tomorrow?' },
      { who: 'Mrs. P, 71, diabetes, hip surgery tomorrow', clue: '“My urine is cloudy and smells.”', tags: ['Urine: bacteria', '98.5 °F', 'No burning'], a: 'no',
        why: 'Cloudy or smelly alone is not infection. Diabetes and hip surgery are not exceptions.', act: 'explain it to her. Call if fever, pain or burning starts.', no: 'The hip is not the urinary tract.' },
      { who: 'Mr. S, 58, catheter for 6 days', clue: 'Shaking chills. His right flank hurts.', tags: ['Urine: bacteria', '102.4 °F', 'HR 118'], a: 'yes',
        why: 'Fever and flank pain: the germs are in the kidney.', act: 'call, cultures, antibiotic per order. Take the catheter out or change it.', no: 'Look at the temperature and the flank.' }
    ],
    end: '<b>Treat the patient, not the urine.</b> Without symptoms, only pregnancy and surgery inside the urinary tract need treatment. Very low white cells or a new kidney transplant: ask the team.'
  };
  D.rnstrip = {
    title: 'How to get a clean culture',
    steps: [{ icon: 'x', label: '1. Out?', text: 'Not needed: remove it, clean catch' }, { icon: 'refresh', label: '2. New one', text: 'Needed, in over 2 weeks: change it' }, { icon: 'flask', label: '3. Sample', text: 'From the port, before antibiotics' }],
    note: '<b>Never from the bag.</b> In for 2 weeks or less and still needed? Scrub the sample port and draw from it. In shock, don’t let this delay the antibiotic. How to: <a href="' + FOL + '">Foley care</a>.'
  };

  /* ---------- 3) first hour ---------- */
  D.rnhour = {
    steps: [
      { at: '0 min', sev: 'critical', label: 'Call', text: 'Oxygen, two IVs, monitor.' },
      { at: 'right away', sev: 'severe', label: 'Samples', text: 'Lactate, blood cultures, urine culture.' },
      { at: 'within 1 h', sev: 'critical', label: 'Antibiotic', text: 'Broad, per order. <b>Don’t wait for the scan.</b>' },
      { at: 'start now', sev: 'moderate', label: 'Fluid', text: 'Low BP or lactate 4 or more: 30 mL/kg within 3 h, check after each bolus. MAP goal 65: norepinephrine. See <a href="' + SEP + '">Septic shock</a>.' },
      { at: 'by 6 h', sev: 'critical', label: 'Find the block', text: 'Ultrasound or CT. <b>Blocked? Drain it</b>, ideally within 6 h, sooner if unstable.' }
    ]
  };

  /* ---------- 4) stone ---------- */
  D.stone = {
    name: 'Infected stone', cols: 4, widths: '1fr .8fr 1.4fr 1fr', art: 'stone', start: 'block',
    items: [
      { id: 'block', label: 'Blocked', sev: 'critical', lead: '<b>An abscess with no exit.</b> The antibiotic can hardly get in.', rows: [['bolt', 'You do', 'call urology <b>now</b>. NPO, consent, clotting labs. Waiting 2 days or more raised the odds of death.', 'do']] },
      { id: 'stent', label: 'Stent', sev: 'info', lead: '<b>Placed from below, in the OR.</b> The stone stays for now.', rows: [['eye', 'Expect', 'some burning, pink urine. BP can drop right after: watch closely.'], ['warn', 'Later', 'the stent must come out. Write it in the handoff.']] },
      { id: 'neph', label: 'Nephrostomy', sev: 'info', lead: '<b>Placed through the back.</b> Good when too sick for the OR.', rows: [['eye', 'Expect', 'pink urine at first. <b>Bright red or clots: call.</b>'], ['bolt', 'You do', 'BP, temp, urine every hour. Over 200 mL/h for 2 h: call, they can dry out.', 'do']] },
      { id: 'care', label: 'Tube care', sev: 'moderate', rows: [['bolt', 'You do', 'bag below the kidney, tube taped, no pulling. Chart <b>each side alone</b>.', 'do'], ['warn', 'Stops draining', 'kink? Lying on it? Then call. Flush only per order: 5 to 10 mL sterile saline, gently.'], ['rnban', 'Never', 'clamp it on your own, or push a fallen tube back in. Cover the hole and call.', 'nv']] }
    ]
  };

  /* ---------- 5) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'flame', label: 'Fournier’s gangrene', when: 'dying skin around the genitals', sev: 'critical', signs: ['Pain much worse than the skin looks', 'Swelling, dark spots, crackling, bad smell', 'Diabetes. SGLT2 drugs (“-gliflozin”) are a rare trigger'], do: ['<b>Surgery now.</b> Every hour counts. Antibiotics, fluids', 'Look under the scrotum, labia and buttocks on every skin check'] },
      { icon: 'virus', label: 'Gas in the kidney', when: 'emphysematous pyelonephritis', sev: 'critical', signs: ['Diabetes, high glucose, looks very sick', 'CT shows gas'], do: ['Antibiotics, glucose control, <b>a drain</b>. Kidney removal if that fails'] },
      { icon: 'clock', label: 'Fever after 2 to 3 days', when: 'on the right antibiotic', sev: 'severe', signs: ['Think <b>abscess</b> or a missed block'], do: ['Say: “Day 3, still 102. Can we scan the kidney?”'] },
      { icon: 'user', label: 'Prostatitis, can’t pee', when: 'fever, pain between the legs', sev: 'severe', signs: ['Very tender prostate, weak stream, full bladder'], do: ['<b>No prostate massage:</b> it pushes germs into the blood', 'Bladder scan. Ask urology before a catheter: it may need to go through the belly'] }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Treat or not', plan: [TP.inf],
      q: 'An 86-year-old with a urinary catheter is newly confused. Temp 98.6 °F, BP 134/72, no pain. The urine grows E. coli. What is the BEST next step?',
      options: ['Ask for IV antibiotics right now', 'Repeat the culture from the bag', 'Look for other causes and watch closely', 'Irrigate the bladder with antibiotics'], answer: 2,
      why: 'Germs in the urine are expected with a catheter. Without fever, low BP or urinary signs, look for other causes: drugs, oxygen, glucose, pain, stroke. New fever or low BP would change the plan.' },
    { tag: 'Infected stone', plan: [TP.inf, TP.emerg],
      q: 'A patient has a stone blocking the left ureter. Temp 103 °F, BP 84/46 (MAP 59). Cultures, antibiotics and fluids are in. What does the patient need MOST now?',
      options: ['Urgent drainage by stent or nephrostomy', 'Surgery tomorrow to break up the stone', 'Strong pain relief and time to pass it', 'A second antibiotic and a scan in 2 days'], answer: 0,
      why: 'Infected urine is trapped under pressure. It must come out now. The stone itself is removed later, when the infection is gone.' },
    { tag: 'Culture', plan: [TP.inf, TP.prev],
      q: 'A patient has fever and flank pain. BP is stable. The catheter has been in for 18 days and is still needed. How should the nurse get the urine culture?',
      options: ['From the drainage bag', 'From the old catheter’s port', 'After the first antibiotic dose', 'From a newly placed catheter'], answer: 3,
      why: 'An old catheter is coated with germs that may not be the cause. Change it, take the sample from the new one, then start the antibiotic without delay.' },
    { tag: 'Nephrostomy', plan: [TP.inf],
      q: 'A nephrostomy tube drained 60 mL/h all morning. Now it has drained nothing for an hour and the flank hurts. What should the nurse do FIRST?',
      options: ['Clamp the tube for 30 minutes', 'Check the tube for a kink or pressure', 'Flush hard with 50 mL of saline', 'Pull the tube back a little'], answer: 1,
      why: 'A kink or a patient lying on the tube is quick to fix. If it still does not drain, call. A gentle 5 to 10 mL sterile flush needs an order. Force can cause bleeding or sepsis.' },
    { tag: 'Prostatitis', plan: [TP.inf, TP.emerg],
      q: 'A 52-year-old has acute bacterial prostatitis with fever and chills. Which order should the nurse question?',
      options: ['Blood cultures before antibiotics', 'A bladder scan for retention', 'Prostate massage to get a sample', 'Acetaminophen for the fever'], answer: 2,
      why: 'Massage of an infected prostate can push germs into the blood and cause sepsis. The other orders are safe and useful.' }
  ];

  D.refs = {
    list: [
      'Nicolle LE, et al. Clinical practice guideline for the management of asymptomatic bacteriuria: 2019 update by the Infectious Diseases Society of America. Clin Infect Dis. 2019;68(10):e83-e110. doi:10.1093/cid/ciy1121',
      'Infectious Diseases Society of America. Complicated urinary tract infections: clinical guidelines for treatment and management. 2025. idsociety.org.',
      'Hooton TM, et al. Diagnosis, prevention, and treatment of catheter-associated urinary tract infection in adults: 2009 international clinical practice guidelines from the Infectious Diseases Society of America. Clin Infect Dis. 2010;50(5):625-663. doi:10.1086/650482',
      'Centers for Disease Control and Prevention. Guideline for prevention of catheter-associated urinary tract infections 2009. V. Background. cdc.gov.',
      'Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. 2026. doi:10.1097/CCM.0000000000007075',
      'Haas CR, et al. Delayed decompression of obstructing stones with urinary tract infection is associated with increased odds of death. J Urol. 2020;204(6):1256-1262. doi:10.1097/JU.0000000000001182',
      'Agency for Clinical Innovation, New South Wales. Troubleshooting nephrostomy tube.',
      'Huang JJ, Tseng CC. Emphysematous pyelonephritis: clinicoradiological classification, management, prognosis, and pathogenesis. Arch Intern Med. 2000. PMID 10737279.',
      'US Food and Drug Administration. FDA warns about rare occurrences of a serious infection of the genital area with SGLT2 inhibitors for diabetes. 2018.',
      'Acute bacterial prostatitis: diagnosis and management. Am Fam Physician. 2016;93(2):114.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: sources were read as abstracts, excerpts or search summaries, not in full text. The advice about confusion alone is a strong recommendation built on weak evidence. Sources differ on how common diabetes is in gas infections and on when to drain an abscess. Usual teaching without a source opened: pink urine after a tube, and the skin signs of Fournier’s gangrene. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders and your hospital’s protocols.'
  };

  window.SHOCK_DATA = D;
})();
