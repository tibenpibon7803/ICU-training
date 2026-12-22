/*
 * Infectious diseases — QUICK-format lesson (Multisystem, test plan I.E.10). Page data for ShockUI (exam, quiz) + IcpUI icpick, icorder
 * (assets/skills/icp.js) + HaiUI (assets/multi/hai.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 * No source was read in full for this page.
 *  CHAIN     [T] six links, standard infection-control teaching, our own words.
 *  COVERAGE  [S] ESBL outside the bladder: carbapenem; Pseudomonas: cefepime, piperacillin-tazobactam, meropenem: IDSA 2024. [S] Candida in blood: echinocandin first, line out early if it is the source, eye exam: IDSA 2016.
 *            [S] C. diff: fidaxomicin or oral vancomycin (hai-data.js). [S] daptomycin and linezolid also work on MSSA, daptomycin not for pneumonia: US drug labels. [T] the rest of the board: MRSA, MSSA first choice, VRE and anaerobe drugs, ertapenem without Pseudomonas, fluconazole only for some Candida, tobramycin as a partner drug.
 *  VANCOMYCIN [L][S] AUC 400-600, troughs alone no longer advised: 2020 consensus, pneumonia page. [S] no faster than 10 mg/min or at least 60 minutes, whichever is longer: US drug label (newer premixed bags say 60 minutes or more). Page arithmetic: 1,000 mg / 10 = 100 minutes. [S] infusion reaction: histamine, stop, antihistamine, restart at half the rate per order: UCSF guideline 2024.
 *  AMINOGLYCOSIDE [S] peak 30 minutes after the infusion ends, trough within 30 minutes before the next dose; once-daily dosing: one level 6-14 h after the dose, sites differ: university protocols. [T] harms kidneys and ears.
 *  MALARIA   [S] smears repeat every 12-24 h up to 3, results within hours, IV artesunate for severe, travel in the past year: CDC pages. VHF [S] isolate, call public health before the VHF test, up to 21 days; routine labs and care not delayed, malaria smear with a same-day answer: CDC.
 *  FLU       [S] oseltamivir as soon as possible for hospital patients with suspected or confirmed flu, no wait for the test: CDC summary for clinicians. After 48 hours too: [L] pneumonia page.
 *  FLU signs, COVID, TB [L] ppe-data.js and the pneumonia page. HIV [S] Pneumocystis risk CD4 under 200, TMP-SMX, steroid if PaO2 under 70 on room air: US opportunistic infection guidelines. [T] do not stop HIV drugs without the team, ask before crushing.
 *  TICK      [S] doxycycline at once, do not wait for the rash or test, can kill within days: CDC Rocky Mountain spotted fever. WEST NILE [T] supportive care, weakness like polio. MENINGITIS, MEASLES, SIGNS [L] ppe-data.js.
 *  NEUTROPENIC FEVER [L] myelo page: one temperature of 101 F (38.3 C) or 100.4 F (38.0 C) for an hour; ANC under 500; cultures then antibiotic within 60 min.
 *  NEEDLESTICK [L] ppe-data.js: wash, tell, go; HIV pills as soon as possible, within 72 h, 28 days; hepatitis B treatment best within 24 h.
 * PATIENTS (fictional), quiz only: Mr. T, Ms. V, Mr. N, Mrs. O, Mr. W.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', PPE = '../skills/isolation-ppe.html', PNA = '../pulmonary/acute-respiratory-infection.html', HAI = 'healthcare-associated-infections.html', FEV = '../hematology/myelosuppression.html#fever', VALVE = '../cardiovascular/cardiac-infection-inflammation.html', CNS = '../neurological/neurologic-infectious-disease.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '10. Infectious diseases' }],
    end: 'Done with infectious diseases?',
    next: { pre: 'Next', label: 'Sleep disruption', href: 'sleep-disruption.html' },
    endLinks: [{ label: 'Lesson: Healthcare-associated infections', href: HAI, icon: 'habug' }, { label: 'Skill: Isolation and PPE', href: PPE, icon: 'hand' }]
  };
  D.page = {
    title: 'Infectious diseases',
    lead: 'Break the chain. Match the drug to the germ. Isolate first, then ask.',
    eyebrow: 'CCRN test plan · Multisystem 10',
    format: { type: 'quick', min: 10 },
    hero: ['#2b1540', '#6b2f7a', '#ffc857'],
    chips: ['One link is enough', 'Travel + fever = mask first'],
    sections: [
      { id: 'chain', nav: 'Chain', title: 'Key picture: break one link', components: ['hachain'] },
      { id: 'germs', nav: 'Germs + drugs', title: 'Which germ, which drug?', components: ['hatabs@gTabs', 'icpick@fam', 'haboard', 'icpick@lev'] },
      { id: 'cards', nav: 'Travel + more', title: 'Tiny cards: think of it, act on it', components: ['icpick@cards'] },
      { id: 'protect', nav: 'Protect', title: 'Protect the patient and you', components: ['hatabs@pTabs', 'hadecide', 'icorder', 'icpick@neu'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.hachain = { start: '<b>Six links in a ring.</b> Tap any link to cut it. One is enough.', links: [
    { label: 'Germ', icon: 'habug', text: 'something that can make you sick.', cut: '<b>right antibiotic, right dose</b>, and the right room cleaner.' },
    { label: 'Home', icon: 'home', text: 'where it lives: patient, sink, bed rail, stethoscope.', cut: '<b>wipe shared gear every time.</b> Take out tubes nobody needs.' },
    { label: 'Way out', icon: 'droplets', text: 'cough, stool, blood, pus.', cut: '<b>cover it:</b> mask on the patient, closed suction, dry dressing.' },
    { label: 'Ride', icon: 'hand', text: 'hands, droplets, air, needles.', cut: '<b>clean hands.</b> Then the right sign on the door.' },
    { label: 'Way in', icon: 'haneedle', text: 'a line, a tube, a wound, eyes, mouth.', cut: '<b>scrub the hub, seal the dressing,</b> wear eye cover.' },
    { label: 'Weak host', icon: 'bed', text: 'old, on chemo, on steroids, or very ill.', cut: '<b>vaccines, food, sleep,</b> glucose control, moving.' }
  ] };

  D.gTabs = { tabs: [{ label: 'Families', icon: 'habug', show: ['icpick@fam'] }, { label: 'Coverage', icon: 'grid', show: ['haboard'] }, { label: 'Levels', icon: 'clock', show: ['icpick@lev'] }] };
  D.fam = { cols: 4, items: [
    { label: 'Bacteria', icon: 'habug', sev: 'info', rows: [['habug', 'In the ICU', '<i>Staph</i> (MRSA), <i>E. coli</i>, <i>Klebsiella</i>, <i>Pseudomonas</i>, <i>C. diff</i>.'], ['hapill', 'Drug', '<b>antibiotic.</b> Culture first, if that takes only minutes.'], ['clock', 'Speed', 'can kill in hours. In septic shock: first dose within 1 hour.', 'do']] },
    { label: 'Virus', icon: 'virus', sev: 'severe', rows: [['virus', 'In the ICU', 'flu, COVID, herpes in the brain, CMV after transplant.'], ['hapill', 'Drug', '<b>antiviral</b>, for some. Works best early: oseltamivir, remdesivir, acyclovir.'], ['haban', 'No', 'antibiotics do not kill a virus.', 'nv']] },
    { label: 'Fungus', icon: 'drop', sev: 'moderate', rows: [['drop', 'In the ICU', '<i>Candida</i> in the blood: long antibiotics, central line, IV nutrition, gut surgery.'], ['hapill', 'Drug', '<b>antifungal:</b> micafungin or a sister drug first.'], ['eye', 'Then', 'line out if it is the source, repeat cultures, eye exam.', 'do']] },
    { label: 'Parasite', icon: 'hatick', sev: 'critical', rows: [['hatick', 'In the ICU', 'malaria. <i>Toxoplasma</i> in the brain with HIV.'], ['hapill', 'Drug', '<b>antiparasitic:</b> IV artesunate for severe malaria.'], ['haplane', 'Ask', '“Where have you been in the last year?”', 'do']] }
  ] };
  D.haboard = {
    drugs: [{ id: 'van', label: 'Vancomycin', sub: 'IV' }, { id: 'lin', label: 'Linezolid' }, { id: 'dap', label: 'Daptomycin' }, { id: 'cfz', label: 'Cefazolin' }, { id: 'cro', label: 'Ceftriaxone' }, { id: 'fep', label: 'Cefepime' }, { id: 'tzp', label: 'Pip-tazo' }, { id: 'mem', label: 'Meropenem' }, { id: 'etp', label: 'Ertapenem' }, { id: 'tob', label: 'Tobramycin' }, { id: 'mtz', label: 'Metronidazole' }, { id: 'mic', label: 'Micafungin' }, { id: 'flu', label: 'Fluconazole' }, { id: 'vpo', label: 'Vancomycin', sub: 'by mouth' }, { id: 'fdx', label: 'Fidaxomicin' }],
    germs: [
      { label: 'MRSA', hits: ['van', 'lin', 'dap'], text: '<b>Usual beta-lactams fail.</b> Not daptomycin for pneumonia: lung fluid switches it off.' },
      { label: 'Plain staph', hits: ['cfz'], maybe: ['van', 'lin', 'dap', 'cro', 'fep', 'tzp', 'mem', 'etp'], text: '<b>MSSA: change to cefazolin.</b> It kills better than vancomycin and spares good germs.' },
      { label: 'Pseudo\u00admonas', hits: ['fep', 'tzp', 'mem'], maybe: ['tob'], text: '<b>Loves water, vents, burns.</b> Ceftriaxone and ertapenem miss it. Tobramycin is a helper drug.' },
      { label: 'ESBL', hits: ['mem', 'etp'], text: '<b>Breaks most penicillins and cephalosporins.</b> Pip-tazo can look fine on the lab sheet and still fail.' },
      { label: 'No-air germs', hits: ['mtz', 'tzp', 'mem', 'etp'], text: '<b>Anaerobes:</b> gut leak, abscess, bad smell. Cefepime or ceftriaxone needs metronidazole beside it.' },
      { label: 'VRE', hits: ['lin', 'dap'], text: '<b>Vancomycin fails, it’s in the name.</b> Contact sign per policy.' },
      { label: 'Candida', hits: ['mic'], maybe: ['flu'], text: '<b>A fungus: no antibiotic helps.</b> Fluconazole later, if the lab says it works. <i>C. auris</i> often resists it.' },
      { label: 'C. diff', hits: ['vpo', 'fdx'], maybe: ['mtz'], text: '<b>By mouth, not IV vancomycin.</b> Metronidazole IV only as an add-on when very sick. <a href="' + HAI + '#cdiff">More</a>' }
    ],
    note: 'Green = usual choice. Yellow = works sometimes, or is not first. Your lab’s culture and your hospital’s resistance chart decide.'
  };
  D.lev = { cols: 3, items: [
    { label: 'Vancomycin', sev: 'info', rows: [['gauge', 'Goal', '<b>AUC 400–600:</b> the whole day’s exposure. Pharmacy works it out from 1 or 2 levels. Trough alone is the old way.'], ['clock', 'You', '<b>write the exact draw time</b> and the infusion start and stop. Not from the lumen it ran in.', 'do'], ['kidney', 'Watch', 'creatinine and urine, more so with pip-tazo.']] },
    { label: 'Red, itchy?', sev: 'severe', rows: [['info', 'What', '<b>vancomycin infusion reaction</b> (old name: red man syndrome). Too fast, not a true allergy.'], ['hand', 'Do', 'stop, call, antihistamine per order, then restart at <b>half the speed</b>.', 'do'], ['clock', 'Speed limit', '<b>10 mg a minute, never under 60 minutes.</b> So 1 g takes about 100 minutes. Follow your pharmacy.', 'do'], ['warn', 'But', '<b>wheeze, swelling, low BP = treat as anaphylaxis.</b> Epinephrine per protocol.', 'nv']] },
    { label: 'Gentamicin, tobramycin', sev: 'moderate', rows: [['clock', 'Split doses', 'trough: within 30 min <b>before</b> a dose. Peak: 30 min <b>after</b> the infusion ends.'], ['clock', 'Once a day', 'one level, <b>6–14 hours</b> after the dose. Hospitals differ: follow yours.'], ['haear', 'Watch', '<b>kidneys and ears:</b> less urine, ringing, dizzy. Call.', 'do']] }
  ] };

  D.cards = { cols: 4, items: [
    { label: 'Travel + fever', icon: 'haplane', sev: 'critical', rows: [['hamask', 'First', '<b>mask on the patient, private room, door closed.</b> Then ask.', 'do'], ['hatalk', 'Ask', '“Which countries, which dates, who was sick, any animals?”'], ['phone', 'Tell', 'provider and infection prevention, now.']] },
    { label: 'Malaria', icon: 'hatick', sev: 'critical', rows: [['eye', 'Clue', 'fever after the tropics, up to a year later. Confused, yellow, dark urine, low platelets.'], ['blood', 'Test', 'blood smear, <b>answer within hours</b>. Negative? Repeat every 12–24 h, up to 3 smears.'], ['hapill', 'Severe', 'IV <b>artesunate</b> at once. <b>Check glucose:</b> it drops.', 'do']] },
    { label: 'Ebola type', icon: 'warn', sev: 'critical', rows: [['eye', 'Clue', 'fever within <b>21 days</b> of an outbreak area or a sick contact. Bleeding comes late.'], ['hamask', 'First', '<b>isolate, few people in, special PPE with a watcher.</b>', 'do'], ['phone', 'Then', 'call public health <b>before the Ebola test</b>. Warn the lab before any tube goes. <b>Don’t delay the malaria smear.</b>']] },
    { label: 'Flu', icon: 'virus', sev: 'moderate', rows: [['hapill', 'Do', '<b>oseltamivir now</b> for every hospital patient with flu or suspected flu, even after 48 hours. Don’t wait for the test.', 'do'], ['hamask', 'Sign', 'droplet. N95 for intubation.'], ['lungs', 'Watch', 'better, then worse again: bacteria on top.']] },
    { label: 'COVID', icon: 'virus', sev: 'moderate', rows: [['hapill', 'Drug', 'dexamethasone <b>only if on oxygen</b>.'], ['hamask', 'Sign', 'N95, eyes, gown, gloves.', 'do'], ['legs', 'Watch', 'clots. <a href="' + PNA + '">More</a>']] },
    { label: 'TB', icon: 'lungs', sev: 'severe', rows: [['eye', 'Clue', 'weeks of cough, night sweats, weight loss, blood.'], ['hamask', 'Do', '<b>airborne room + N95 on suspicion.</b> Surgical mask on him in the hall.', 'do'], ['kidney', 'Drugs', 'four at once: watch the liver.']] },
    { label: 'HIV', icon: 'cell', sev: 'severe', rows: [['gauge', 'CD4 under 200', '<b>Pneumocystis pneumonia:</b> dry cough, falls apart on walking. TMP-SMX, plus a steroid if PaO₂ is under 70.'], ['brain', 'Lower still', 'headache + fever: think <i>Cryptococcus</i>, <i>Toxoplasma</i>.'], ['hapill', 'You', '<b>keep HIV pills going.</b> Ask pharmacy before you crush. Standard precautions. Talk in private.', 'do']] },
    { label: 'Tick', icon: 'hatick', sev: 'severe', rows: [['eye', 'Clue', 'fever, bad headache, outdoors. Spots on wrists and ankles <b>may come late</b>.'], ['hapill', 'Do', '<b>doxycycline now.</b> Don’t wait for rash or test: it can kill in about a week.', 'do']] },
    { label: 'West Nile', icon: 'brain', sev: 'moderate', rows: [['eye', 'Clue', 'late summer, mosquito, fever, confusion, or <b>one limp limb</b>.'], ['lungs', 'Do', 'no drug kills it. Watch breathing, swallowing, seizures.', 'do']] },
    { label: 'Meningitis', icon: 'brain', sev: 'critical', rows: [['hamask', 'Do', '<b>droplet sign</b> for the first 24 h of antibiotics.', 'do'], ['clock', 'Drug', 'don’t wait for the CT or spinal tap. <a href="' + CNS + '">More</a>']] },
    { label: 'Measles', icon: 'face', sev: 'severe', rows: [['eye', 'Clue', 'fever, cough, red eyes, then rash from the face down.'], ['hamask', 'Do', '<b>airborne room.</b> The air stays risky up to 2 hours. Immune staff only.', 'do']] },
    { label: 'Heart valve', icon: 'heart', sev: 'severe', rows: [['eye', 'Clue', 'fever + new murmur, IV drug use, new stroke signs.'], ['blood', 'Do', 'blood cultures before antibiotics, if stable. <a href="' + VALVE + '">Lesson</a>', 'do']] }
  ] };

  D.pTabs = { tabs: [{ label: 'Which sign?', icon: 'hamask', show: ['hadecide'] }, { label: 'Needle-stick', icon: 'haneedle', show: ['icorder'] }, { label: 'No white cells', icon: 'cell', show: ['icpick@neu'] }] };
  D.hadecide = { title: 'Which sign goes on the door?', cols: 2, opts: [{ id: 'c', label: 'Contact', icon: 'hand' }, { id: 'd', label: 'Droplet', icon: 'droplets' }, { id: 'a', label: 'Airborne', icon: 'waves' }, { id: 's', label: 'Standard only', icon: 'check' }], items: [
    { cue: 'Weeks of cough, night sweats, a hole on the lung X-ray.', ans: 'a', why: 'Think <b>TB</b>: negative-pressure room and N95 before any test.' },
    { cue: '<b><i>Candida auris</i></b> on a skin swab. No symptoms.', ans: 'c', why: 'It lives on skin and rails for weeks. <b>Own gear, special wipe,</b> tell the next unit.' },
    { cue: '<b>Influenza A</b>, on 3 L of oxygen.', ans: 'd', why: 'Mask and eye cover. <b>N95 when you intubate.</b>' },
    { cue: '<b>HIV</b>, here for a GI bleed. No cough, no diarrhea.', ans: 's', why: 'Gloves for blood, eye cover for splashes, as for everyone. <b>No HIV sign on the door.</b>' }
  ], done: '<b>Not sure? Go higher.</b> Never take a sign down alone. <a href="' + PPE + '#sign">Full sign game</a>' };
  D.icorder = { title: 'You got stuck. What now?', intro: 'A used needle went through your glove. Tap in order.', items: [
    { id: 'safe', text: 'Make the patient and the sharp safe', after: [], early: '', why: 'Seconds only. Hand over the patient.' },
    { id: 'wash', text: 'Wash with soap and water', after: ['safe'], early: 'Lock the needle first, so nobody else gets hurt.', why: 'Eye splash: flush with water or saline. <b>No squeezing, no bleach.</b>' },
    { id: 'tell', text: 'Tell the charge nurse, leave the unit', after: ['wash'], early: 'Wash first.', why: 'You are the patient now. Not after the shift.' },
    { id: 'test', text: 'Employee health or ED: blood tests', after: ['tell'], early: 'Someone must take your patients first.', why: 'Yours, and the source patient’s by policy.' },
    { id: 'pill', text: 'First HIV pills, if advised', after: ['test'], early: 'They need to see you first.', why: '<b>Within hours is best,</b> at most 72. Then 28 days. Hepatitis B: treat within 24 hours if not immune.' }
  ], done: '<b>Wash, tell, go.</b> <a href="' + PPE + '#stick">More on your risk</a>' };
  D.neu = { cols: 3, items: [
    { label: 'It counts if', icon: 'thermo', sev: 'critical', rows: [['cell', 'Low cells', 'ANC under 500, or falling to it.'], ['thermo', 'Fever', 'one reading of <b>101 °F (38.3 °C)</b>, or 100.4 °F (38.0 °C) for an hour.'], ['warn', 'Trap', 'no pus, no redness, clear X-ray. <b>Fever may be all you see.</b>', 'nv']] },
    { label: 'First hour', icon: 'clock', sev: 'critical', rows: [['blood', '1', 'cultures: line and vein.'], ['drop', '2', '<b>antibiotic in, within 60 minutes.</b> Must hit <i>Pseudomonas</i>.', 'do'], ['haban', 'Never', 'wait for the ANC, or take a rectal temperature.', 'nv']] },
    { label: 'Protect', icon: 'hand', sev: 'info', rows: [['hand', 'Best', '<b>clean hands.</b> Nobody sick visits.', 'do'], ['info', 'More', '<a href="' + FEV + '">Myelosuppression lesson</a>']] }
  ] };

  var TP = { inf: 'Infectious diseases', sep: 'Early sepsis identification', prev: 'Monitor and implement strategies to prevent hospital acquired infections' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['10. ' + TP.inf] }, { label: 'Nursing actions', icon: 'check', items: [TP.sep, TP.prev] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Travel', plan: [TP.inf, TP.prev], q: 'Mr. T arrives with a fever of 103.1 °F and vomiting. He says he came back 6 days ago from an area with an Ebola outbreak. What should the nurse do first?',
      options: ['Send blood for a malaria smear', 'Move him to a private room and close the door', 'Ask him for a list of all his contacts', 'Start two IV lines and send routine labs'], answer: 1, why: 'Isolate first, with as few people as possible, then call. Public health must know before the Ebola test. Malaria is more likely and can kill fast: its smear and routine labs still go the same day, drawn in full PPE, with the lab warned.' },
    { tag: 'Reaction', plan: [TP.inf], q: 'Fifteen minutes into her first vancomycin dose, Ms. V has a red, itchy face and neck. BP 122/70, lungs clear, no swelling. What should the nurse do first?',
      options: ['Give epinephrine IM', 'Finish the dose quickly', 'Chart a vancomycin allergy', 'Stop the infusion and call'], answer: 3, why: 'This looks like an infusion reaction from running too fast. Stop, give an antihistamine per order, restart slower. Wheeze, swelling or low BP would mean anaphylaxis.' },
    { tag: 'Coverage', plan: [TP.inf], q: 'The culture of Mr. N, on the ventilator, grows Pseudomonas. He is on ceftriaxone. What should the nurse expect?',
      options: ['A change to cefepime', 'A change to ertapenem', 'A higher ceftriaxone dose', 'Added oral vancomycin'], answer: 0, why: 'Cefepime usually covers Pseudomonas, if the lab report agrees. Ceftriaxone and ertapenem do not. Oral vancomycin stays in the gut.' },
    { tag: 'Neutropenia', plan: [TP.inf, TP.sep], q: 'Mrs. O had chemotherapy 9 days ago. Temperature 101.3 °F, ANC 200. She feels fine and her X-ray is clear. Which order is the most urgent?',
      options: ['A chest CT scan', 'Acetaminophen by mouth', 'A broad IV antibiotic', 'A repeat blood count'], answer: 2, why: 'Without white cells, fever can be the only sign. Cultures, then the antibiotic, within 60 minutes. Scans and repeat counts come later.' },
    { tag: 'Tick', plan: [TP.inf], q: 'Mr. W, a hiker, has 3 days of fever and severe headache. Platelets are 88,000. There is no rash. Rocky Mountain spotted fever is suspected. When should doxycycline start?',
      options: ['When the antibody test is back', 'Now, before any results', 'When a rash appears', 'After 48 hours of watching'], answer: 1, why: 'The rash can be late or absent, and early tests are often negative. Waiting costs lives. Doxycycline starts on suspicion.' }
  ];
  D.refs = {
    list: [
      'Tamma PD, et al. Infectious Diseases Society of America 2024 guidance on the treatment of antimicrobial-resistant gram-negative infections. Clin Infect Dis. 2024. doi:10.1093/cid/ciae403.',
      'Pappas PG, Kauffman CA, Andes DR, et al. Clinical practice guideline for the management of candidiasis: 2016 update by the Infectious Diseases Society of America. Clin Infect Dis. 2016;62(4):e1-e50.',
      'Rybak MJ, et al. Therapeutic monitoring of vancomycin for serious methicillin-resistant Staphylococcus aureus infections: a revised consensus guideline. 2020. PMID 32658968.',
      'Vancomycin hydrochloride for injection. US prescribing information. accessdata.fda.gov.',
      'UCSF Infectious Diseases Management Program. Management of vancomycin infusion reaction guideline. 2024. idmp.ucsf.edu.',
      'Cubicin (daptomycin for injection) and linezolid injection. US prescribing information.',
      'Centers for Disease Control and Prevention. Clinical guidance: malaria diagnosis and treatment in the U.S. cdc.gov/malaria/hcp.',
      'Centers for Disease Control and Prevention. Viral hemorrhagic fevers: information for clinicians. cdc.gov/viral-hemorrhagic-fevers.',
      'Centers for Disease Control and Prevention. Guidance on performing routine diagnostic testing for patients with suspected VHFs or other high-consequence disease. cdc.gov/viral-hemorrhagic-fevers/php/laboratories.',
      'Centers for Disease Control and Prevention. Influenza antiviral medications: summary for clinicians. cdc.gov/flu/hcp/antivirals.',
      'Panel on Opportunistic Infections in Adults and Adolescents with HIV. Guidelines for the prevention and treatment of opportunistic infections. clinicalinfo.hiv.gov.',
      'Centers for Disease Control and Prevention. Clinical care of Rocky Mountain spotted fever. cdc.gov/rocky-mountain-spotted-fever/hcp.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries of these sources; none was read in full for this page. Isolation, needlestick, flu, COVID and neutropenic fever facts match our other pages, which list their sources. Common teaching without a source text: the chain, parts of the coverage board, West Nile care. Level timing differs by hospital. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional. Drug choice belongs to the provider, the culture and pharmacy. Follow your hospital’s isolation policy.'
  };
  window.SHOCK_DATA = D;
})();
