/*
 * Necrotizing fasciitis — QUICK-format lesson (Integumentary 5c). Page data for ShockUI + InfectUI (assets/integ/infect.js: ifunder) +
 * RenalUI (assets/renal/renal.js: rnpick) + EndoUI (assets/endo/endo.js: sequence).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. Only one conference abstract was read whole (PMC12792903 [F, abstract only]).
 *  [S] Order of signs: like cellulitis, pain bigger than the skin shows, then violet skin, blisters, gas, black skin, numb when nerves die, very ill (Merck/MSD Manual).   [T] swelling past the color, hard like wood; the hours are a TEACHING SKETCH.
 *  [S] Fever in 46%, blood blisters 25%, low BP 21%: one missing sign rules out nothing. LRINEC 6 or more: finds 68% (misses about 1 in 3). CT finds 88.5% (misses about 1 in 9), X-ray 48.9%: Fernando 2019 (PubMed 29672405, abstract).
 *  [S] Strong suspicion = early call to the surgeon (Fernando 2019, abstract). So the slider says "call now" at hour 0, when only the pain is too big.
 *  [S] Crepitus often missing: same as the live wound page (18% in one series, AAFP).
 *  [S] Surgery within 6 h: lower death rate than later (19% vs 32%, OR 0.43); about 1 in 5 died overall (21%): Nawijn 2020 (abstract).
 *  [S] Types: mixed = most common, 70-90% (PMC10798703 extract); type II = group A strep; Vibrio: warm sea water, liver disease, about 1 in 5 die, sometimes in 1-2 days, doxycycline + third-generation cephalosporin (CDC HAN 2023); counted as type II or III by source.
 *  [S] Clostridium: sudden severe pain after trauma or surgery, gas (StatPearls NBK500002, NBK560552).   [S] Fournier and SGLT2 drugs: FDA 2018.
 *  [S] Antibiotics: linezolid + piperacillin-tazobactam (VUMC 2023, UCSF) OR vancomycin + piperacillin-tazobactam + clindamycin. Linezolid also slows toxin; AKI 5.3% vs 23.5% [F, abstract PMC12792903]; death rate similar in Dorazio 2023,
 *      higher with linezolid in one large database abstract (PMC12793360). Group A strep proven: penicillin + clindamycin (IDSA 2014, summary). Linezolid and serotonin drugs: VUMC.
 *  [S] Fluids 30 mL/kg in 3 h, norepinephrine, MAP 65 or more (60-65 at age 65 or older), antibiotics within 1 h: matches live page distributive.html. 2026 sepsis guideline: summaries only.
 *  [S] Back to the OR within 24 h, then every 12-24 h until clean: VUMC, AAST, JAMA Surgery abstract, CDC, EAST.
 *  [S] IVIG: INSTINCT trial, no clear benefit for function at 6 months; CDC: may be considered early in strep toxic shock, not proven.   [S] Strep toxic shock: flu-like start, low BP within 24-48 h, organs fail (CDC).
 *  [S] Isolation for group A strep wound: contact + droplet until 24 h of working antibiotics AND drainage controlled (CDC long-term care toolkit, Pennsylvania health department; CDC 2007 table adds droplet for the first 24 h). Hospital policy decides.
 *  [T] Fluid loss from big open wounds, ketamine and regional pain plans, wound vac later. Glucose 140-180 and early feeding: live pages hyperglycemia.html, wound-drain-care.html.
 * PATIENT (fictional): Ms. L, 47, 70 kg. Slider: 96, 124/74 → 108, 116/66 → 118, 104/58 → 126, 94/50 → 132, 86/44 (MAP 58). First hour uses the last set, lactate 5.1; 30 mL/kg x 70 = 2,100 mL.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', CEL = 'cellulitis.html', WD = '../skills/wound-drain-care.html', SEP = '../shock/distributive.html#septic', ISO = '../skills/isolation-ppe.html', GLU = '../endocrine/hyperglycemia.html';

  D.backnav = {
    back: { label: 'Integumentary', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Integumentary', href: LIST }, { label: '5c. Necrotizing fasciitis' }],
    end: 'Done with necrotizing fasciitis?',
    next: { pre: 'Next', label: 'Pressure injury', href: 'pressure-injury.html' },
    endLinks: [{ label: 'Related: Septic shock', href: SEP, icon: 'pulse' }]
  };
  D.page = {
    title: 'Necrotizing fasciitis',
    lead: 'The skin looks almost fine. Underneath, tissue dies by the hour. Surgery is the cure.',
    eyebrow: 'CCRN test plan · Integumentary 5c',
    format: { type: 'quick', min: 9 },
    hero: ['#1d0b1f', '#5b2150', '#f2a65a'],
    chips: ['Pain too big for the skin', 'Surgeon first', 'No test may delay the OR'],
    sections: [
      { id: 'under', nav: 'Under the skin', title: 'Key picture: under the skin', components: ['ifunder'] },
      { id: 'types', nav: 'Types', title: 'Where did it come from?', components: ['rnpick@types'] },
      { id: 'traps', nav: 'Traps', title: 'Three traps', components: ['rnpick@traps'] },
      { id: 'hour', nav: 'First hour', title: 'The first hour', components: ['sequence', 'rnpick@drugs'] },
      { id: 'after', nav: 'After surgery', title: 'Back from the OR', components: ['rnpick@after'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };
  var TP = { nf: 'Necrotizing fasciitis', dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Integumentary', icon: 'hand', items: ['c. ' + TP.nf] }, { label: 'Nursing actions', icon: 'check', items: [TP.dev] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  D.ifunder = {
    start: 8, max: 36, step: 1,
    stages: [
      { h: 0, sev: 'moderate', label: 'Looks mild', pain: '8 / 10', hr: '96', bp: '124/74', text: 'A small cut, a little color. <b>But the pain is 8 of 10.</b> That does not fit. <b>Call now: this is the best time.</b>' },
      { h: 8, sev: 'severe', label: 'Swelling wins', pain: '10 / 10', hr: '108', bp: '116/66', text: 'It is firm and sore <b>past the color</b> (blue dots). The fascia is already dying. <b>Not called yet? Surgeon now.</b>' },
      { h: 16, sev: 'severe', label: 'Dusky', pain: '10 / 10', hr: '118', bp: '104/58', text: 'Purple-gray patch, hard like wood. The vessels to the skin are clotting.' },
      { h: 24, sev: 'critical', label: 'Blisters, then numb', pain: '3 / 10', hr: '126', bp: '94/50', text: '<b>Less pain is not better: the nerves are dead.</b> She is sicker, not healing.' },
      { h: 32, sev: 'critical', label: 'Black, crackle, shock', pain: 'numb', hr: '132', bp: '86/44', text: 'Late signs. Gas may crackle, or not. MAP 58. <b>She should be in the OR.</b>' }
    ],
    signs: [{ h: 0, label: 'Pain too big' }, { h: 8, label: 'Swelling past color' }, { h: 16, label: 'Dusky, hard' }, { h: 24, label: 'Blisters' }, { h: 24, label: 'Numb' }, { h: 32, label: 'Crackle' }, { h: 32, label: 'Shock' }],
    note: 'Ms. L, 47. Black band = dead fascia. A teaching sketch: some patients go through all of this in a few hours. Numb diabetic feet may never hurt.'
  };

  D.types = {
    name: 'Types', cols: 3, start: 'one',
    items: [
      { id: 'one', label: 'Mixed', sub: 'type I', icon: 'virus', sev: 'severe', rows: [['user', 'Who', '<b>the most common.</b> Diabetes, obesity, after belly surgery, pressure wounds.'], ['eye', 'Clue', 'many germs together. May smell. May have gas.']] },
      { id: 'two', label: 'Strep', sub: 'type II', icon: 'bolt', sev: 'critical', rows: [['user', 'Who', '<b>anyone, even young and healthy.</b> Small cut, bruise, or no wound at all.'], ['eye', 'Clue', 'very fast. Its toxin causes toxic shock. MRSA can do it too.']] },
      { id: 'gas', label: 'Gas gangrene', sub: 'muscle', icon: 'flame', sev: 'critical', rows: [['user', 'Who', 'dirty crush wound, bowel surgery, colon cancer.'], ['eye', 'Clue', 'sudden severe pain, bronze skin, gas. Clostridium kills <b>muscle</b> in hours.']] },
      { id: 'sea', label: 'Vibrio', sub: 'sea water', icon: 'iffish', sev: 'critical', rows: [['user', 'Who', 'cut in warm sea water, or raw oysters. <b>Liver disease = highest risk.</b>'], ['bolt', 'You do', '<b>say “sea water” to the team.</b> It adds doxycycline + ceftazidime or ceftriaxone.', 'do']] },
      { id: 'four', label: 'Fournier', sub: 'genitals, groin', icon: 'warn', sev: 'critical', rows: [['user', 'Who', 'men and women. Diabetes, <b>SGLT2 drugs</b> (names end in \u2011gliflozin).'], ['bolt', 'You do', '<b>lift the folds and look</b> when groin pain is bad. Ask to stop the \u2011gliflozin.', 'do']] }
    ]
  };
  D.traps = {
    name: 'Traps', cols: 3, start: 'score',
    items: [
      { id: 'score', label: '“Low score”', icon: 'list', sev: 'severe', rows: [['rnban', 'Trap', 'the <b>LRINEC</b> lab score is low, so it is safe. <b>No:</b> it misses about 1 in 3.', 'nv'], ['check', 'Truth', 'a high score helps. A low score rules out nothing.', 'do']] },
      { id: 'ct', label: '“CT first”', icon: 'rnscan', sev: 'severe', rows: [['rnban', 'Trap', 'waiting for the scan. CT misses about 1 in 9, an X-ray about half.', 'nv'], ['check', 'Truth', '<b>the surgeon looks inside.</b> CT only if unsure, stable, and it costs no time.', 'do']] },
      { id: 'sign', label: '“No crackle”', icon: 'hand', sev: 'severe', rows: [['rnban', 'Trap', 'no crackle, no blisters, no fever, so no worry.', 'nv'], ['check', 'Truth', '<b>over half have no fever.</b> Blisters and low BP are late, in about 1 in 4 or 5.', 'do']] }
    ]
  };

  D.sequence = {
    title: 'Tap a safe order', prompt: '<b>Ms. L, 70 kg.</b> HR 132, BP 86/44 (MAP 58), lactate 5.1. Dusky thigh.',
    sets: [{
      label: 'Ms. L', show: ['or', 'ne', 'abx', 'call', 'fluid', 'cult'],
      done: '<b>Surgery within 6 hours: fewer deaths. Sooner is better.</b> Fluids and drips run on the way. They buy time; they don’t replace the OR.',
      items: [
        { id: 'call', text: 'Surgeon + rapid response', after: [], early: '', why: 'The surgeon is the treatment. Say: “I am worried about necrotizing fasciitis.”' },
        { id: 'cult', text: 'Blood cultures, lactate', after: ['call'], early: 'One call comes first. Who cures this?', why: 'Before antibiotics, but only if it takes minutes. Add type and screen.' },
        { id: 'abx', text: 'Broad antibiotics + toxin blocker', after: ['cult'], early: 'Close. Draw something first: it takes 2 minutes.', why: 'All germs until proven otherwise, within the hour, per order.' },
        { id: 'fluid', text: 'LR 30 mL/kg', after: ['call'], early: 'Get help on the way first.', why: '2,100 mL in the first 3 hours, in boluses. Check lungs and MAP after each.' },
        { id: 'ne', text: 'Norepinephrine, MAP ≥ 65', after: ['fluid'], early: 'Start filling first. But don’t wait for the last mL.', why: 'Still low during fluids? Start it in a good IV, per order.' },
        { id: 'or', text: 'Go to the OR', after: ['abx', 'ne'], early: 'Almost. Start the drugs and the pressure support now. They run on the way.', why: 'Dead tissue out. Antibiotics can’t reach it: no blood flow.' }
      ]
    }]
  };
  D.drugs = {
    name: 'Which antibiotics?', cols: 2, start: 'clin',
    items: [
      { id: 'clin', label: 'Plan A', sub: 'with clindamycin', sev: 'info', rows: [['syringe', 'Often', '<b>vancomycin + piperacillin-tazobactam + clindamycin.</b> Clindamycin <b>turns off the toxin</b>. Watch the kidneys.']] },
      { id: 'lin', label: 'Plan B', sub: 'with linezolid', sev: 'info', rows: [['syringe', 'Often', '<b>linezolid + piperacillin-tazobactam.</b> Linezolid covers MRSA and slows the toxin. Check for SSRIs and other serotonin drugs.']] }
    ],
    note: 'Both are used. Small studies disagree on which is better: follow your protocol. Strep proven? Usually penicillin + clindamycin.'
  };

  D.after = {
    name: 'After surgery', cols: 3, start: 'again',
    items: [
      { id: 'again', label: 'OR again', icon: 'scalpel', sev: 'severe', rows: [['clock', 'Plan', '<b>back within 24 hours</b>, then about every 12 to 24 until all is clean. Not a failure.'], ['bolt', 'You do', 'look at the edge every hour or as ordered. New dusky, pain or pressor need: call, don’t wait for the plan.', 'do']] },
      { id: 'loss', label: 'Fluid loss', icon: 'droplets', sev: 'severe', rows: [['eye', 'Know', 'a huge open wound <b>leaks and cools</b>, like a burn. It also bleeds.'], ['bolt', 'You do', 'count soaked dressings. Hb, K⁺, urine, temperature. Warm the room.', 'do']] },
      { id: 'pain', label: 'Pain', icon: 'pill', sev: 'moderate', rows: [['bolt', 'You do', '<b>treat before every dressing change.</b> Ask about ketamine or a nerve block. The wound looks frightening: prepare patient and family.', 'do']] },
      { id: 'food', label: 'Sugar + food', icon: 'drop', sev: 'moderate', rows: [['bolt', 'You do', '<a href="' + GLU + '">glucose 140 to 180</a>. Dietitian on day 1: a lot of protein. Restart feeds soon after each OR trip.', 'do'], ['bandage', 'Wound vac', 'later, when all dead tissue is gone. See <a href="' + WD + '">Wound care</a>.']] },
      { id: 'tox', label: 'Toxic shock', icon: 'pulse', sev: 'critical', rows: [['eye', 'See', 'flu-like, then <b>BP crashes</b>. Kidneys, liver, lungs, clotting fail.'], ['bolt', 'You do', 'shock care + toxin blocker + surgery. <b>IVIG:</b> some teams add it. Benefit is not proven.', 'do']] },
      { id: 'iso', label: 'Isolation', icon: 'ifshield', sev: 'moderate', rows: [['ifglove', 'Strep possible', '<b>contact + droplet</b> until 24 hours of the right antibiotic <b>and</b> the drainage is contained. Your policy decides. See <a href="' + ISO + '">Isolation</a>.', 'do'], ['user', 'Family', 'fever or sore throat? They need a doctor. Tell infection control.']] }
    ]
  };

  D.quiz = [
    { tag: 'Early sign', plan: [TP.nf, TP.emerg],
      q: 'Which finding in a patient with a swollen, slightly red arm is MOST worrying for early necrotizing fasciitis?',
      options: ['A raised border you can feel with a finger', 'Itching and a rash under an old tape dressing', 'Strong pain in skin that looks almost normal', 'Warm skin with a temperature of 100.6 °F'], answer: 2,
      why: 'Pain far bigger than the skin shows is the early clue: the deep layer is dying. Dusky skin, blisters and crackle come later. A raised border fits erysipelas.' },
    { tag: 'Less pain', plan: [TP.nf, TP.emerg],
      q: 'A leg that hurt 10 of 10 this morning is now “fine”. The skin is dusky with blisters and feels numb. HR is 128. What does this mean?',
      options: ['Nerves are dying: call the surgeon now', 'The antibiotic works: go on as planned', 'The opioid is too strong: lower the dose', 'The swelling is going down: keep the leg up'], answer: 0,
      why: 'Numb skin that hurt before means dead nerves. With dusky skin, blisters and a fast heart rate, this patient is getting worse. This is a surgical emergency.' },
    { tag: 'Low score', plan: [TP.nf],
      q: 'The surgeon is on the way for a suspected necrotizing infection. The LRINEC score comes back low. What is the BEST next step?',
      options: ['Cancel the surgeon and watch the leg', 'Repeat the score in six hours, then decide', 'Wait for an MRI before calling anyone', 'Carry on: a low score rules out nothing'], answer: 3,
      why: 'The score misses about 1 in 3 cases. The bedside picture counts, and only looking inside settles it. A scan is an option only if it does not delay surgery.' },
    { tag: 'Clindamycin', plan: [TP.nf],
      q: 'A patient gets vancomycin and piperacillin-tazobactam. Why is clindamycin added in a suspected strep necrotizing infection?',
      options: ['To kill fungus in the wound', 'To stop the germ from making toxin', 'To protect the kidneys from vancomycin', 'To make surgery unnecessary'], answer: 1,
      why: 'Clindamycin blocks protein production, so the germ makes less toxin. Linezolid can do this too, and some protocols use it instead. No antibiotic replaces surgery.' },
    { tag: 'After the OR', plan: [TP.nf, TP.emerg],
      q: 'Eight hours after the first debridement, the wound edge turns dusky. Norepinephrine has gone from 4 to 12 mcg/min. Next surgery is planned for tomorrow. What should the nurse do?',
      options: ['Call the surgeon now for an earlier look', 'Turn up the drip and wait for tomorrow', 'Mark the edge and tell the next shift', 'Ask for a wound vac to pull fluid out'], answer: 0,
      why: 'A dusky edge and a rising pressor need mean dead tissue is still there. The planned return is the latest time, not the earliest. A wound vac waits until all dead tissue is gone.' }
  ];

  D.refs = {
    list: [
      'Fernando SM, et al. Necrotizing soft tissue infection: diagnostic accuracy of physical examination, imaging, and LRINEC score: a systematic review and meta-analysis. Ann Surg. 2019. PMID 29672405.',
      'Nawijn F, et al. Time is of the essence when treating necrotizing soft tissue infections: a systematic review and meta-analysis. World J Emerg Surg. 2020;15:4. doi:10.1186/s13017-019-0286-6',
      'Stevens DL, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52. doi:10.1093/cid/ciu296',
      'WSES/GAIS/WSIS/SIS-E/AAST global clinical pathways for patients with skin and soft tissue infections. World J Emerg Surg. 2022;17:3. doi:10.1186/s13017-022-00406-2',
      'Vanderbilt University Medical Center. Necrotizing soft tissue infection practice management guideline, 2026; Skin and soft tissue infection guideline. vumc.org.',
      'Comparison of clinical and safety outcomes with adjunctive linezolid versus clindamycin in the treatment of necrotizing soft tissue infections. Conference abstract P-755. PMC12792903.',
      'Comparative effectiveness of linezolid and clindamycin for necrotizing fasciitis. Conference abstract P-759. PMC12793360.',
      'Dorazio J, et al. Clindamycin plus vancomycin versus linezolid for treatment of necrotizing soft tissue infection. Open Forum Infect Dis. 2023. PMC10284335.',
      'Immunoglobulin G for patients with necrotising soft tissue infection (INSTINCT): a randomised, blinded, placebo-controlled trial. Intensive Care Med. 2017. doi:10.1007/s00134-017-4786-0',
      'Centers for Disease Control and Prevention. Clinical guidance for type II necrotizing fasciitis; for streptococcal toxic shock syndrome. cdc.gov/group-a-strep.',
      'Centers for Disease Control and Prevention. Severe Vibrio vulnificus infections in the United States associated with warming coastal waters. Health Alert Network 00497. 2023.',
      'Centers for Disease Control and Prevention. Group A strep toolkit for long-term care facilities; Isolation precautions guideline (2007), Appendix A.',
      'Necrotizing soft-tissue infection. Merck Manual Professional Version. merckmanuals.com.',
      'US Food and Drug Administration. Drug safety communication: SGLT2 inhibitors and rare serious infection of the genital area. 2018.',
      'Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. sccm.org.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: sources were read as abstracts, excerpts or search summaries, not in full text. The hour slider is a teaching sketch, not measured data. Sources differ on clindamycin or linezolid, on type numbers for Vibrio (II or III) and on the time between operations (12 to 24 hours). The isolation time for strep wounds comes from CDC guidance for nursing homes; hospital policy decides. Usual teaching without a source opened: swelling past the color and wood-hard skin, fluid and heat loss, pain plan, when to start a wound vac. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders and your hospital’s protocols.'
  };
  window.SHOCK_DATA = D;
})();
