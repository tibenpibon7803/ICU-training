/*
 * Peritonitis — QUICK-format lesson (Gastrointestinal 3j). Page data for ShockUI + LessonUI (redflags)
 * + PancUI (assets/gi/panc.js: ptdoor, ptlab, ptquiet, pthour, ptspace).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened.
 *  [F] Differentiation of SBP from secondary peritonitis in cirrhosis, retrospective multicentre study (PMC10000989, 532 + 37 episodes): infected fluid = PMN 250/mm3 or more. Runyon's rule: 2 of 3 = think secondary: protein > 1 g/dL,
 *      glucose < 50 mg/dL, LDH above the upper limit of normal SERUM; finds only about 67%, specificity about 90%. Several germs, Enterococcus, Candida, anaerobes point to a hole. About 4.5% of infected fluid in cirrhosis is secondary. CT + prompt surgery if needed.
 *      In-hospital deaths 45.7% (secondary) vs 39.7% (SBP).
 *  [S] SBP usually one germ, secondary several (reviews). PMN over 10,000 suggests a hole, but overlaps (Akriviadis 1990). PMN should fall by at least 25% on treatment; rising = look for a hole (UW Hepatitis C Online). Repeat tap about 48 h (live page hepatic-failure.html).
 *  [S] SBP treatment: ceftriaxone + albumin 1.5 g/kg day 1, 1 g/kg day 3: same as live page hepatic-failure.html.   [T] E. coli, Klebsiella, streptococci as usual SBP germs; protein under 1 g/dL = higher SBP risk [S].
 *  [S] Tertiary: infection that persists or returns 48 h or more after adequate source control; Enterococcus, Candida, Staphylococcus epidermidis, Enterobacter (surgical ICU cohort 1999, consensus definition).
 *  [S] PD (ISPD 2022; Stanford pathway 2024): 2 of 3: cloudy fluid or pain; WBC > 100/microL with > 50% neutrophils; positive culture. Antibiotics into the belly unless systemic sepsis. Not clear after 5 days of the right antibiotic = refractory, catheter usually out;
 *      ISPD 2022 allows waiting longer if the white count is falling toward normal. Yeast: catheter out right away (Stanford pathway).   [T] skin germs most common; dwell of at least 2 h before the count.
 *  [S] Quiet belly: older inpatients with peritonitis: pain in 55%, guarding or rigidity in 34% (Wroblewski 1991, 212 cases; each icon = 5 in 100).   [T] steroids, sedation.
 *  [S] SSC 2026: antibiotics ideally within 1 h (shock, or probable sepsis); source control ideally within 6 h. SSC 2012/2015: within 12 h.   Fluid 30 mL/kg in 3 h for low BP or lactate 4 or more, MAP 65: live page distributive.html.
 *  [S] STOP-IT (NEJM 2015): about 4 days of antibiotics after good source control was as good as about 8.
 *  [S] Belly pressure 12 / 20 mmHg: live page abdominal-compartment-syndrome.html.
 *  The fluid-shift slider has no liters: no source with a number was found.
 * PATIENTS (fictional). PMN check: Mr. C 1,900 x 84% = 1,596. Quiz: 64 kg x 1.5 = 96 g. MAP 88/46 = 60.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', HF = 'hepatic-failure.html', BOW = 'bowel-emergencies.html', ACS = 'abdominal-compartment-syndrome.html', SEP = '../shock/distributive.html';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: LIST }, { label: '3j. Peritonitis' }],
    end: 'Done with peritonitis?',
    next: { pre: 'Next', label: 'Gastrointestinal list', href: LIST },
    endLinks: [{ label: 'Related: Bowel emergencies', href: BOW, icon: 'gi' }]
  };

  D.page = {
    title: 'Peritonitis',
    lead: 'The belly lining is infected. Which door did the germs use?',
    eyebrow: 'CCRN test plan · Gastrointestinal 3j',
    format: { type: 'quick', min: 8 },
    hero: ['#2a1a06', '#7d4a06', '#f0b429'],
    chips: ['Hole? Surgeon now', 'Cloudy bag = infection', 'Quiet belly can lie'],
    sections: [
      { id: 'doors', nav: 'Doors', title: 'Key picture: how germs get in', components: ['ptdoor'] },
      { id: 'fluid', nav: 'Read the fluid', title: 'Read the fluid: five patients', components: ['ptlab'] },
      { id: 'quiet', nav: 'Quiet belly', title: 'The quiet belly', components: ['ptquiet'] },
      { id: 'hour', nav: 'First hour', title: 'The first hour', components: ['pthour', 'ptspace'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { per: 'Peritonitis', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Gastrointestinal', icon: 'gi', items: ['j. ' + TP.per] }, { label: 'Nursing actions', icon: 'check', items: [TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) doors ---------- */
  D.ptdoor = {
    start: 'primary',
    items: [
      { id: 'primary', label: 'Primary', sub: 'SBP, no hole', who: 'cirrhosis with belly fluid.', germs: '<b>one kind</b>, from the bowel, like E. coli.', fluid: '<b>PMN 250 or more</b>, protein usually low.', fix: 'ceftriaxone + albumin, <b>no surgery</b>. Doses: <a href="' + HF + '#portal">Hepatic failure</a>.' },
      { id: 'secondary', label: 'Secondary', sub: 'a hole or leak', who: 'burst ulcer or appendix, dead bowel, a leaking join.', germs: '<b>many kinds at once.</b>', fluid: 'protein high, <b>glucose low</b>, LDH high.', fix: '<b>close the hole.</b> Surgeon, CT, antibiotics. See <a href="' + BOW + '">Bowel emergencies</a>.' },
      { id: 'tertiary', label: 'Tertiary', sub: 'it won’t go away', who: 'the ICU patient, still infected <b>48 h or more</b> after good surgery.', germs: 'tough ones: <b>Enterococcus, Candida</b>, resistant rods.', fluid: 'culture again. Old results mislead.', fix: 'look for a new leak or abscess, change the drugs. Food and time.' },
      { id: 'pd', label: 'PD catheter', sub: 'cloudy bag', who: 'peritoneal dialysis at home or in the ICU.', germs: 'often <b>skin germs</b> from a touch.', fluid: '<b>WBC over 100, more than half neutrophils.</b>', fix: 'antibiotics <b>into the belly</b>, per order. IV if septic. Still cloudy after 5 days and the count is not falling: the catheter usually comes out. <b>Yeast: it comes out right away.</b>' }
    ]
  };

  /* ---------- 2) fluid game ---------- */
  D.ptlab = {
    kinds: [{ id: 'sbp', label: 'SBP', icon: 'pcliver' }, { id: 'hole', label: 'Hole', icon: 'pchole' }, { id: 'pd', label: 'PD infection', icon: 'pcbag' }, { id: 'no', label: 'Not infected', icon: 'check' }],
    cases: [
      { who: 'Mr. A, 58, cirrhosis', clue: 'Big belly, a bit more confused. No fever.', a: 'sbp', rows: [['PMN /mm³', '620', 1], ['Protein g/dL', '0.8'], ['Glucose mg/dL', '104'], ['LDH U/L', '88'], ['Gram stain', 'nothing seen']],
        why: 'PMN over 250. Protein, glucose and LDH don’t point to a hole.', act: 'antibiotic now, albumin per order. An empty Gram stain is common.', no: { hole: 'Glucose is normal, protein is low, LDH is low.', pd: 'He is not on dialysis.', no: 'Look at the PMN. The line is 250.' } },
      { who: 'Mrs. B, 66, cirrhosis', clue: 'Sudden strong pain this morning.', a: 'hole', rows: [['PMN /mm³', '11,400', 1], ['Protein g/dL', '2.9', 1], ['Glucose mg/dL', '24', 1], ['LDH U/L', '640', 1], ['Gram stain', 'many kinds', 1]],
        why: 'Everything points to stool: germs eat the sugar, cells burst.', act: '<b>surgeon now</b>, CT, antibiotics that cover bowel germs.', no: { sbp: 'She has cirrhosis, but SBP is one germ, with normal glucose.', pd: 'She is not on dialysis.', no: '11,400 cells!' } },
      { who: 'Mr. C, 49, PD at home', clue: '“My bag looks like thin milk.” Mild pain.', a: 'pd', rows: [['WBC /µL', '1,900', 1], ['Neutrophils', '84%', 1], ['Gram stain', 'round, in clumps', 1]],
        why: 'Cloudy, WBC over 100, more than half neutrophils.', act: 'save the bag, send count and culture, antibiotics into the belly per order.', no: { sbp: 'SBP needs belly fluid from a sick liver. Look at his bag.', hole: 'One kind of germ. Several kinds would make you think of the bowel.', no: 'The line for PD is 100, and most must be neutrophils.' } },
      { who: 'Ms. D, 61, cirrhosis', clue: 'Routine tap. She feels fine.', a: 'no', rows: [['PMN /mm³', '60', 1], ['Protein g/dL', '1.6'], ['Glucose mg/dL', '112'], ['LDH U/L', '95'], ['Gram stain', 'nothing seen']],
        why: 'PMN is far under 250. Protein alone means nothing here.', act: 'BP after the tap. Follow the culture.', no: { sbp: 'PMN is only 60.', hole: 'Protein over 1 alone is not enough: 2 of 3, and infected fluid.', pd: 'She is not on dialysis.' } },
      { who: 'Mr. E, 63, “SBP”, day 2', clue: 'On ceftriaxone, but worse. PMN was 700.', a: 'hole', rows: [['PMN /mm³', '3,900', 1], ['Protein g/dL', '1.7', 1], ['Glucose mg/dL', '38', 1], ['LDH U/L', '480', 1], ['Gram stain', 'two kinds', 1]],
        why: 'PMN should fall on treatment. It rose, and glucose is low.', act: 'call: “This may not be SBP. Can we get a CT and surgery?”', no: { sbp: 'That was the first idea. Does it still fit?', pd: 'He is not on dialysis.', no: 'PMN went up five times.' } }
    ],
    end: '<b>Infected: PMN 250 or more. Then look for a hole: 2 of 3 — protein over 1, glucose under 50, LDH above the normal blood limit.</b> The rule misses about 1 in 3 holes. Worried? Call anyway.'
  };

  /* ---------- 3) quiet belly ---------- */
  D.ptquiet = {
    tabs: [
      { label: 'Older', sev: 'severe', belly: '<b>soft does not mean safe.</b>', see: 'confusion, fast breathing, not eating, low temperature.', do: 'compare with yesterday. Ask for lactate and CT.', dots: [{ label: 'Has belly pain: 55 in 100', n: 55 }, { label: 'Hard or guarded belly: 34 in 100', n: 34 }] },
      { label: 'On steroids', sev: 'severe', belly: 'little pain, no fever. WBC is high from the drug anyway.', see: 'heart rate, glucose and lactate that creep up.', do: 'call for a <b>small</b> change. Say: “She is on steroids.”', dots: [] },
      { label: 'Sedated', sev: 'severe', belly: 'he can’t tell you, and relaxed muscles can’t go hard.', see: 'more norepinephrine, feeds not going down, belly bigger, face when you press.', do: 'press and watch the face every shift. Measure the belly.', dots: [] }
    ],
    note: 'Classic picture: lies still, knees up, hard belly, coughing hurts. The people icons come from a study of older inpatients with peritonitis.'
  };

  /* ---------- 4) first hour ---------- */
  D.pthour = {
    steps: [
      { at: '0 min', sev: 'critical', label: 'Call', text: 'Nothing by mouth, stop feeds, oxygen, two IVs.' },
      { at: '15 min', sev: 'severe', label: 'Blood', text: 'Cultures, lactate, type and screen. Fluid sample if there is one.' },
      { at: 'within 1 h', sev: 'critical', label: 'Antibiotics', text: 'Broad, with bowel germs covered. <b>Don’t wait for the CT.</b>' },
      { at: 'start now', sev: 'moderate', label: 'Fluid', text: 'Low BP or lactate 4 or more: 30 mL/kg within 3 h, look again after each bolus. MAP goal 65: norepinephrine. See <a href="' + SEP + '">Septic shock</a>.' },
      { at: 'by 6 h', sev: 'critical', label: 'Close the hole', text: 'Surgery or drain, <b>ideally within 6 h</b> (older advice: 12 h). Not for SBP.' }
    ],
    note: 'After a good repair, about 4 days of antibiotics were enough in a large trial. The team decides.'
  };
  D.ptspace = {
    start: 1,
    levels: [
      { tag: 'None', sev: 'normal', text: '<b class="bw-sevt">Fluid stays in the vessels.</b> Good BP, good urine.' },
      { tag: 'Some', sev: 'moderate', text: '<b class="bw-sevt">Heart speeds up, urine darkens.</b> BP can still look fine. Weight does not fall: the water is still in the body.' },
      { tag: 'A lot', sev: 'severe', text: '<b class="bw-sevt">BP falls, skin cool, belly bigger.</b> Bolus per order, then listen to the lungs.' },
      { tag: 'Very much', sev: 'critical', text: '<b class="bw-sevt">Vessels empty, belly tight.</b> Call now. Tight belly + no urine: <b>check bladder pressure right away</b>, and ask how much more fluid to give. See <a href="' + ACS + '">Compartment syndrome</a>.' }
    ]
  };

  /* ---------- 5) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'belly', label: 'Suddenly hard, lies still', when: 'any patient', sev: 'critical', signs: ['Coughing or bumping the bed hurts'], do: ['Nothing by mouth. Surgeon now', '<b>Say:</b> “New rigid belly, HR 122. I am worried about a hole.”'] },
      { icon: 'warn', label: 'Pain is suddenly gone', when: 'but HR climbs', sev: 'critical', signs: ['It may have burst. <b>Not better</b>'], do: ['Vitals, lactate, call'] },
      { icon: 'pcbag', label: 'Cloudy dialysis bag', when: 'peritoneal dialysis', sev: 'severe', signs: ['Even without pain or fever'], do: ['Save the bag. Send cells, Gram stain, culture. Call'] },
      { icon: 'clock', label: 'Day 3 after surgery, still sick', when: 'after a repair', sev: 'severe', signs: ['Fever, more norepinephrine, gut asleep'], do: ['Ask: new leak? Abscess? Yeast? CT again'] }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Read the fluid', plan: [TP.per, TP.emerg],
      q: 'A patient with cirrhosis has belly pain. Fluid: PMN 8,200, protein 2.4 g/dL, glucose 30 mg/dL, several germs on the Gram stain. What should the nurse expect NEXT?',
      options: ['Ceftriaxone and a repeat tap in one week', 'CT now and an urgent call to surgery', 'Albumin alone until the culture is back', 'A diuretic to clear the infected fluid'], answer: 1,
      why: 'High protein, low glucose and several germs point to a hole, not SBP. Antibiotics alone don’t close a hole.' },
    { tag: 'Albumin', plan: [TP.per],
      q: 'A 64 kg patient with SBP gets albumin 1.5 g/kg on day 1. Which dose is correct?',
      options: ['43 g', '64 g', '96 g', '128 g'], answer: 2,
      why: '1.5 × 64 = 96 g on day 1, then 1 g/kg (64 g) on day 3. Albumin protects the kidneys.' },
    { tag: 'Cloudy bag', plan: [TP.per, TP.emerg],
      q: 'A patient on peritoneal dialysis shows you a cloudy drain bag. He has no fever. What is the BEST action?',
      options: ['Throw the bag away and start a new exchange', 'Wait and see: without fever it is no infection', 'Add heparin to the next bag to clear it', 'Save the bag, send cells and culture, and call'], answer: 3,
      why: 'Cloudy fluid is infection until proven otherwise, even without fever. The sample comes first, then antibiotics without delay. Heparin is for strings of fibrin and needs an order.' },
    { tag: 'Quiet belly', plan: [TP.per, TP.emerg],
      q: 'An 81-year-old on prednisone has a soft, slightly sore belly. In 3 hours HR went from 84 to 116, lactate from 1.4 to 3.8, and she is newly confused. What is the BEST reading?',
      options: ['Possible peritonitis: age and steroids hide it', 'Anxiety: a soft belly rules out peritonitis', 'A steroid effect: these numbers are to be expected', 'Constipation: give a laxative and recheck'], answer: 0,
      why: 'Age and steroids blunt pain and muscle tightness. Heart rate, lactate and the mind tell the truth. Call, and ask for a CT.' },
    { tag: 'First hour', plan: [TP.per, TP.emerg],
      q: 'Burst appendix, BP 88/46 (MAP 60), lactate 5. Cultures are drawn. CT is ready in 90 minutes. When should the antibiotics start?',
      options: ['After the CT confirms the leak', 'Right now, within the first hour', 'In the operating room, at the cut', 'After the first culture result'], answer: 1,
      why: 'In septic shock antibiotics are due within 1 hour. Fluid starts at the same time, and the hole should be closed soon, ideally within 6 hours.' }
  ];

  D.refs = {
    list: [
      'Differentiation of spontaneous bacterial peritonitis from secondary peritonitis in patients with liver cirrhosis: retrospective multicentre study. Diagnostics. 2023;13(5):994. PMCID PMC10000989.',
      'Akriviadis EA, Runyon BA. Utility of an algorithm in differentiating spontaneous from secondary bacterial peritonitis. Gastroenterology. 1990;98:127-133. doi:10.1016/0016-5085(90)91300-U',
      'Li PK, et al. ISPD peritonitis guideline recommendations: 2022 update on prevention and treatment. Perit Dial Int. 2022;42(2):110-153. doi:10.1177/08968608221080586',
      'Stanford Health Care. Diagnosis and management of peritonitis in peritoneal dialysis guidelines. 2024.',
      'Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. 2026. doi:10.1097/CCM.0000000000007075',
      'Sawyer RG, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015. PMID 25992746.',
      'Wroblewski M, Mikulowski P. Peritonitis in geriatric inpatients. Age Ageing. 1991;20(2):90-94. doi:10.1093/ageing/20.2.90 (abstract).',
      'University of Washington, Hepatitis C Online. Recognition and management of spontaneous bacterial peritonitis.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the first study was read in full; everything else as abstract, excerpt or search summary. Sources differ on the time limit for closing a hole (6 or 12 hours). Common teaching without a source opened: usual germs in SBP and dialysis infections, how steroids and sedation hide the signs. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders and your hospital’s protocols.'
  };

  window.SHOCK_DATA = D;
})();
