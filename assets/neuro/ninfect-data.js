/*
 * Neurologic infectious disease — QUICK-format lesson (Neurological 2g, test plan I.D.2g). Page data for ShockUI + LessonUI redflags
 * + IcpUI icpick, icorder (assets/skills/icp.js) (tab style from assets/skills/ngt.css) + SeizureUI nibrain, nicsf (assets/neuro/seizure.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  CSF       [S] Normal: 0-5 lymphocytes, protein under 40 mg/dL, glucose over 50% of blood glucose (Merck Manual table). Bacterial: neutrophils, usually 1,000 or more, glucose under 50%, protein up, pressure up. Viral: often under 100,
 *            lymphocytes, glucose usually normal, pressure usually normal (AAFP 2003 table, Merck). TB and fungal: lymphocytes, low glucose, high protein, pressure varies (same).  [S] Cryptococcus with HIV: median 4 white cells (a cohort).
 *            [F] pressure: up to 20 cm of CSF called normal in the 2024 cryptococcosis guideline (PMC11526416). Some sources use 25 [S].   [T] cloudy look, web in TB, tube drawing heights.
 *  FIRST HOUR [S] Cultures, dexamethasone 10-20 min before or with the first dose, antibiotics before CT or LP: IDSA 2004 (AAFP 2005 summary). Dose there 0.15 mg/kg every 6 h for 2-4 days; many units use 10 mg every 6 h for 4 days (Michigan protocol).
 *            [S] After the antibiotic: up to 4 h (European) or 12 h (UK); sources differ. [S] LP within 1 h of arrival if possible, antibiotics at once if it can't be done (UK). [S] vancomycin + ceftriaxone 2 g every 12 h, + ampicillin from age 50 or weak immune system.
 *  CT FIRST  [S] weak immune system, seizure in the last week, swollen optic disc, focal sign (IDSA 2004); very low consciousness: GCS under 10 (ESCMID 2016), earlier under 12.
 *  DROPLET   [L] first 24 h of antibiotics (ppe-data.js). [S] Preventive antibiotic for household and for staff who managed the airway or met secretions; as soon as possible, best within 24 h; ceftriaxone, ciprofloxacin or rifampin; resistance in some areas (CDC).
 *  HSV       [S] Acyclovir 10 mg/kg every 8 h, 14-21 days; over at least 1 h with good hydration (labels); start before results; an early PCR can be falsely negative, repeat in 3-7 days.  [T] temporal lobe signs.
 *  CRYPTO    [F] all PMC11526416: liposomal amphotericin 3-4 mg/kg a day + flucytosine 25 mg/kg four times a day for 2 weeks; pre-hydration, K+ and Mg2+ replaced; blood count, kidney and electrolytes at least every other day;
 *            pressure 20 or more with symptoms: daily LP, usually 20-30 mL, to half the opening pressure or 20 or less; routine high-dose dexamethasone not recommended.
 *  ABSCESS   [S] fever + headache + focal sign together in only about 20%; LP avoided; MRI with contrast; aspiration; antibiotics at least 4-8 weeks (Merck and others).
 *  LP CARE   [S] Bed rest does not prevent headache (Cochrane 2016). Platelets: at least 40 (UK) or 50 (US) x 10^9/L.  [T] warning signs after LP, sterile tray, numbered tubes, glucose drawn at the same time.
 *  RASH      [S] Waterhouse-Friderichsen: bleeding into both adrenals, most often meningococcus, shock, rash; antibiotics and steroid (StatPearls, medical encyclopedia). Hydrocortisone "per order", no dose.
 *  DRAIN     [L] icp-data.js: cloudy drain fluid = think ventriculitis, sterile sample, antibiotics.
 * PATIENTS (fictional), each used once: first hour Ms. H; tubes Mr. B (18/126 = 14%), Ms. C (62/98 = 63%), Mr. D (38/102 = 37%), Ms. F (22/104 = 21%); quiz Mr. A, Ms. J, Mr. M, Mr. W, Ms. R.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', PPE = '../skills/isolation-ppe.html', EVD = '../skills/icp-evd-care.html#csf', ADR = '../endocrine/adrenal-insufficiency.html', SZ = 'seizure-disorders.html#clock';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2g. Neurologic infectious disease' }],
    end: 'Done with brain infections?',
    next: { pre: 'Next', label: 'Neurological list', href: LIST },
    endLinks: [{ label: 'Related: isolation and PPE', href: PPE, icon: 'szmask' }]
  };
  D.page = {
    title: 'Neurologic infectious disease',
    lead: 'The scan and the needle can wait. The antibiotic can’t.',
    eyebrow: 'CCRN test plan · Neurological 2g',
    format: { type: 'quick', min: 10 },
    hero: ['#0e2f33', '#136068', '#ffc078'],
    chips: ['Antibiotics first', 'Steroid with it', 'Droplet 24 h'],
    sections: [
      { id: 'where', nav: 'Where', title: 'Key picture: where is it?', components: ['nibrain'] },
      { id: 'hour', nav: 'First hour', title: 'The first hour', components: ['icorder'] },
      { id: 'csf', nav: 'CSF', title: 'Read the tube', components: ['nicsf'] },
      { id: 'lp', nav: 'LP care', title: 'The needle: before and after', components: ['icpick@lp'] },
      { id: 'germ', nav: 'Germ by germ', title: 'What each germ needs', components: ['icpick@germs'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.nibrain = { items: [
    { id: 'men', label: 'Meningitis', sev: 'critical', rows: [['eye', 'See', '<b>fever, headache, stiff neck, light hurts.</b> Not everyone has all of them. Older adults may just be confused.'], ['check', 'Do', 'mask, cultures, dexamethasone, antibiotics.', 'do']] },
    { id: 'enc', label: 'Encephalitis', sev: 'critical', rows: [['eye', 'See', '<b>strange behavior, lost words, seizures</b>, fever. The brain itself is sick; herpes likes the temporal lobe.'], ['check', 'Do', 'acyclovir now, per order. Don’t wait for the test.', 'do']] },
    { id: 'abs', label: 'Abscess', sev: 'severe', rows: [['eye', 'See', '<b>one-sided signs</b>, headache, seizure. Fever may be missing: all three together in about 1 in 5. Ask about teeth, ears, sinuses, heart valve.'], ['szban', 'Don’t', '<b>no LP:</b> the brain can shift down.', 'nv'], ['check', 'Do', 'MRI, surgeon drains it, weeks of antibiotics.', 'do']] },
    { id: 'ven', label: 'Ventriculitis', sev: 'severe', rows: [['eye', 'See', 'has a brain drain or shunt. <b>Fever, sleepier, cloudy fluid.</b>'], ['check', 'Do', 'call, sterile sample by trained staff, antibiotics. <a href="' + EVD + '">EVD: read the CSF</a>', 'do']] }
  ] };

  D.icorder = {
    title: 'Ms. H: fever, stiff neck, seizure', intro: 'She is 34. The seizure was today and is over. Breathing is fine. Tap a safe order.',
    done: 'All of this fits in <b>one hour</b>. No seizure, no weak side, awake? Then LP can come before the CT, or without one. The antibiotic still doesn’t wait.',
    items: [
      { id: 'mask', text: 'Droplet mask on, single room, call for help', after: [], early: '', why: 'It may be meningococcus. Protect the team first: ten seconds.' },
      { id: 'cult', text: 'IV, blood cultures, lactate, glucose', after: ['mask'], early: 'Mask first.', why: 'Cultures before the drug, if it costs only minutes. Blood glucose is needed to read the CSF later.' },
      { id: 'dex', text: 'Dexamethasone per order', after: ['mask'], early: 'Mask first.', why: '<b>Before or with the first antibiotic.</b> It calms the swelling that the dying germs cause. Already had the antibiotic? Ask: guides still allow it for some hours.' },
      { id: 'abx', text: 'First antibiotics', after: ['cult', 'dex'], early: 'Almost. Cultures and dexamethasone take minutes and go first. <b>Can’t get them? Give the antibiotic.</b>', why: 'Often ceftriaxone + vancomycin; ampicillin too from age 50 or with a weak immune system.' },
      { id: 'ct', text: 'Head CT', after: ['abx'], early: '<b>Antibiotic before the scanner.</b> Every hour costs.', why: 'She needs it before the LP because she had a seizure.' },
      { id: 'lp', text: 'Lumbar puncture', after: ['ct'], early: 'She had a seizure: CT first. And the antibiotic never waits for the LP.', why: 'Cells, sugar and protein still tell the story after a few hours of antibiotics.' }
    ]
  };

  D.nicsf = {
    tabs: ['Tap a germ', 'Guess the tube'],
    items: [
      { id: 'ok', label: 'Normal', sev: 'normal', op: 'about 6–20 cm', wbc: '0–5', glu: 'over half of blood', pro: 'under 40', v: { n: 2, kind: 'l', glu: .65, pro: .15, op: 13, cloud: .12, col: '#8ecbf5' }, text: '<b>Clear like water.</b> Green zone, sugar over the line, protein under it.' },
      { id: 'bac', label: 'Bacterial', sev: 'critical', op: 'high', wbc: '1,000 or more, <b>neutrophils</b>', glu: '<b>very low</b>', pro: '<b>high</b>', v: { n: 30, kind: 'n', glu: .14, pro: .85, op: 32, cloud: .8, col: '#e6dca0' }, text: '<b>Cloudy.</b> Many neutrophils. Germs eat the sugar and leave protein.' },
      { id: 'vir', label: 'Viral', sev: 'moderate', op: 'usually normal', wbc: 'often under 100, <b>lymphocytes</b>', glu: '<b>normal</b>', pro: 'a little high', v: { n: 9, kind: 'l', glu: .62, pro: .32, op: 16, cloud: .12, col: '#8ecbf5' }, text: '<b>Clear, sugar normal.</b> That is the big clue. Red cells and odd behavior: think herpes.' },
      { id: 'tb', label: 'TB', sev: 'severe', op: 'varies, often high', wbc: 'often hundreds, <b>lymphocytes</b>', glu: '<b>low</b>', pro: '<b>very high</b>', v: { n: 18, kind: 'l', glu: .21, pro: .95, op: 24, cloud: .35, col: '#dfe3b0' }, text: '<b>Weeks of fever and weight loss.</b> Test can miss it. Cough? Airborne room too.' },
      { id: 'fun', label: 'Fungal', sev: 'severe', op: '<b>often very high</b>', wbc: '<b>can be few</b>, lymphocytes', glu: 'low', pro: 'high', v: { n: 6, kind: 'l', glu: .37, pro: .45, op: 41, cloud: .15, col: '#a9d3ee' }, text: '<b>Weeks of headache, weak immune system.</b> Few cells, huge pressure. Ask for the cryptococcal antigen.' }
    ],
    cases: [
      { who: 'Mr. B, 52, sick since yesterday, blood glucose 126', a: 'bac', op: '32 cm', wbc: '2,400, 90% neutrophils', glu: '18 (14% of blood)', pro: '310', v: { n: 30, kind: 'n', glu: .14, pro: .85, op: 32, cloud: .8, col: '#e6dca0' }, why: 'Cloudy, neutrophils, sugar gone. He should already have his first dose.' },
      { who: 'Ms. C, 23, awake, headache for 2 days, blood glucose 98', a: 'vir', op: '16 cm', wbc: '64, 88% lymphocytes', glu: '62 (63% of blood)', pro: '68', v: { n: 9, kind: 'l', glu: .63, pro: .34, op: 16, cloud: .12, col: '#8ecbf5' }, why: 'Sugar is normal and cells are few. Antibiotics go on until cultures are clear.' },
      { who: 'Mr. D, 38, HIV, headache for 3 weeks, blood glucose 102', a: 'fun', op: '41 cm', wbc: '12, lymphocytes', glu: '38 (37% of blood)', pro: '78', v: { n: 5, kind: 'l', glu: .37, pro: .39, op: 41, cloud: .15, col: '#a9d3ee' }, why: 'Few cells but a very high pressure. Cryptococcus until shown otherwise.' },
      { who: 'Ms. F, 45, one month of low fever and weight loss, blood glucose 104', a: 'tb', op: '24 cm', wbc: '280, 75% lymphocytes', glu: '22 (21% of blood)', pro: '260', v: { n: 18, kind: 'l', glu: .21, pro: .8, op: 24, cloud: .35, col: '#dfe3b0' }, why: 'Slow story, lymphocytes, low sugar, high protein. Ask about cough and isolation.' }
    ],
    done: '<b>Three looks:</b> which cells, how much sugar, how high is the pressure.',
    note: 'Cells per mm³, protein mg/dL, pressure cm H₂O. Black line = normal limit. Real tubes overlap: the team decides.'
  };

  D.lp = { cols: 4, start: 0, items: [
    { label: 'CT first?', sev: 'critical', rows: [['warn', 'Yes, if', '<b>seizure in the last week, one-sided sign, swollen optic disc, weak immune system, hard to wake</b> (GCS under 10 to 12, guides differ).'], ['syringe', 'Always', 'antibiotics before the trip.', 'do'], ['info', 'Know', 'a normal CT does not fully exclude high pressure.']] },
    { label: 'Before', sev: 'severe', rows: [['blood', 'Ask', 'blood thinner? Platelets at least 40 to 50 (×10⁹/L), by policy. INR?', 'do'], ['bed', 'Position', 'on the side, knees up, chin down. Hold and talk. Watch SpO₂.', 'do'], ['drop', 'Now', 'fingerstick or lab glucose at the same time.', 'do']] },
    { label: 'Tubes', sev: 'info', rows: [['list', 'Do', 'number them 1 to 4 in order, label at the bed, <b>walk them to the lab.</b> Write the opening pressure.', 'do']] },
    { label: 'After', sev: 'moderate', rows: [['clock', 'Check', 'neuro check, legs, BP, the site.', 'do'], ['info', 'Bed rest', 'does <b>not</b> prevent the headache. Follow the order.'], ['eye', 'Headache', 'worse sitting, better flat: tell the team.'], ['warn', 'Leg weak, can’t pee', 'may be a clot at the spine. <b>Call now.</b>', 'nv']] }
  ] };

  D.germs = { cols: 2, start: 0, items: [
    { label: 'Meningococcus', sev: 'critical', rows: [['szmask', 'Mask', '<b>droplet until 24 hours of antibiotics.</b> <a href="' + PPE + '">Isolation and PPE</a>', 'do'], ['szpill', 'Contacts', 'household, kissing, or airway work <b>without a mask</b>: preventive antibiotic within 24 hours. Call employee health.', 'do'], ['info', 'Doesn’t count', 'being in the room with a mask on.']] },
    { label: 'Pneumococcus', sev: 'severe', rows: [['syringe', 'Give', 'dexamethasone on time matters most here. It protects hearing and life.', 'do'], ['szear', 'Later', 'hearing test before going home.'], ['szmask', 'Mask', 'standard precautions once it is confirmed.']] },
    { label: 'Herpes (HSV)', sev: 'critical', rows: [['syringe', 'Acyclovir', '<b>10 mg/kg every 8 hours</b>, 14–21 days, per order.', 'do'], ['kidney', 'Kidneys', 'over <b>at least 1 hour</b>, with IV fluid. Crystals can block them. Urine and creatinine.', 'do'], ['info', 'Test', 'an early PCR can be falsely negative. Don’t stop alone: ask.'], ['bolt', 'Seizures', 'common. <a href="' + SZ + '">The clock</a>']] },
    { label: 'Cryptococcus', sev: 'critical', rows: [['gauge', 'Pressure', '20 or more with headache: <b>LP every day</b>, often 20–30 mL out.', 'do'], ['syringe', 'Drugs', 'liposomal amphotericin + flucytosine, about 2 weeks.'], ['flask', 'You', 'fluid before the dose. <b>K⁺ and Mg²⁺ fall.</b> Kidneys and blood count at least every other day.', 'do'], ['szban', 'Steroid', 'not routine here.', 'nv']] },
    { label: 'TB', sev: 'severe', rows: [['szmask', 'Mask', 'cough or lung TB possible? <b>Airborne room, N95.</b>', 'do'], ['szpill', 'Drugs', 'four at first, for months, plus a steroid. Watch the liver.']] },
    { label: 'West Nile', sev: 'moderate', rows: [['eye', 'Clue', 'summer, mosquitoes, older adult, <b>limp arm or leg</b>, tremor.'], ['check', 'Do', 'no special drug. Breathing, swallowing, turning.', 'do']] }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'droplets', label: 'Purple spots that don’t fade', when: 'meningococcus in the blood', sev: 'critical', signs: ['Press with a glass: they stay. They grow within hours', 'BP falls: both adrenals can bleed (<b>Waterhouse-Friderichsen</b>)'], do: ['Rapid response, antibiotics <b>now</b>, fluids, pressor', 'Expect hydrocortisone per order. <a href="' + ADR + '">Adrenal crisis</a>', 'Droplet mask'] },
    { icon: 'eye', label: 'One big pupil, or can’t wake', when: 'before or after the LP', sev: 'critical', signs: ['High BP with slow heart, vomiting, stiff arms and legs'], do: ['<b>Brain is being pushed down.</b> Head up 30°, call, airway', 'Mannitol or 3% saline per order. No LP'] },
    { icon: 'bolt', label: 'Seizure, or new weak side', when: 'any brain infection', sev: 'severe', signs: ['Twitch, stare, arm drops'], do: ['Clock, side, glucose, benzodiazepine at 5 minutes. CT or MRI'] }
  ] };

  var TP = { inf: 'Neurologic infectious disease (e.g., viral, bacterial, fungal)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['g. ' + TP.inf] }, { label: 'Nursing actions', icon: 'check', items: [TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First hour', plan: [TP.inf, TP.emerg], q: 'Mr. A, 58, has a fever, stiff neck and new weakness of the right arm. Blood cultures are drawn. CT can take him in 40 minutes. What should the nurse do?',
      options: ['Take him to CT first, then start the antibiotics', 'Give dexamethasone and antibiotics now', 'Set up for the lumbar puncture first', 'Hold all drugs until the CSF is back'], answer: 1, why: 'The weak arm means CT before the LP. It does not mean waiting with treatment. Dexamethasone goes in before or with the first antibiotic.' },
    { tag: 'Exposure', plan: [TP.inf], q: 'Ms. J has meningococcal meningitis. Which coworker needs a preventive antibiotic?',
      options: ['The clerk who sat at the desk', 'The nurse who wore a mask for the whole shift', 'The aide who took away the food tray', 'The therapist who suctioned her unmasked'], answer: 3, why: 'Direct contact with airway secretions without a mask counts. It works best within 24 hours. Call employee health. Walking by or working with a mask does not count.' },
    { tag: 'Read the CSF', plan: [TP.inf], q: 'Mr. M has HIV and three weeks of headache. LP: pressure 38 cm H₂O, white cells 8, glucose low, cryptococcal antigen positive. The headache is back today. What should the nurse expect?',
      options: ['Another lumbar puncture to take off fluid', 'High-dose dexamethasone every 6 hours for a week', 'Strict bed rest and dim light only', 'Stopping amphotericin until it is better'], answer: 0, why: 'In cryptococcal meningitis the pressure does the harm. Repeated taps bring it down. Routine dexamethasone is not recommended, and the antifungal goes on.' },
    { tag: 'Acyclovir', plan: [TP.inf], q: 'Mr. W gets IV acyclovir for herpes encephalitis. Which action protects him most?',
      options: ['Push each dose over 5 minutes', 'Limit all fluids to protect the brain from swelling', 'Run it over at least 1 hour with IV fluids', 'Skip a dose whenever he feels better'], answer: 2, why: 'Fast doses and dry kidneys let crystals form and block the kidney. Watch urine and creatinine. Missed doses let the virus damage more brain.' },
    { tag: 'Rash', plan: [TP.inf, TP.emerg], q: 'Ms. R, 19, has fever and purple spots that spread while you watch. BP is 74/40 after 2 liters of fluid. Antibiotics and norepinephrine are running. What should the nurse ask about next?',
      options: ['An allergy pill for the rash', 'A dose of IV hydrocortisone', 'A skin biopsy before more treatment', 'A lumbar puncture at the bedside'], answer: 1, why: 'Meningococcus can make both adrenals bleed, so the body has no cortisol and the BP does not respond. An LP is unsafe in shock with bleeding spots.' }
  ];
  D.refs = {
    list: [
      'Management of bacterial meningitis: new guidelines from the IDSA. Am Fam Physician. 2005;71(10):2003-2008.',
      'McGill F, Heyderman RS, Michael BD, et al. The UK joint specialist societies guideline on the diagnosis and management of acute meningitis and meningococcal sepsis in immunocompetent adults. J Infect. 2016;72(4):405-438.',
      'Chang CC, Harrison TS, et al. Global guideline for the diagnosis and management of cryptococcosis (ECMM, ISHAM, ASM). Lancet Infect Dis. 2024;24(8):e495-e512. PMC11526416.',
      'Cerebrospinal fluid findings in meningitis (table). Merck Manual Professional Version.',
      'Cerebrospinal fluid analysis. Am Fam Physician. September 15, 2003:1103.',
      'Brain abscess. Merck Manual Professional Version.',
      'Centers for Disease Control and Prevention. Meningococcal disease: infection control in healthcare personnel; and MMWR 2013;62(RR-2) and 2024;73(5).',
      'Arevalo-Rodriguez I, et al. Posture and fluids for preventing post-dural puncture headache. Cochrane Database Syst Rev. 2016. CD009199.',
      'Waterhouse-Friderichsen syndrome. StatPearls. NBK551510.',
      'Acyclovir sodium injection: prescribing information. drugs.com and medicines.org.uk',
      'University of Michigan Health. Adult guideline: bacterial meningitis. med.umich.edu',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): the main parts of the 2024 cryptococcosis guideline were read in full text. The rest is from summaries, tables or search extracts. Sources differ on CT first (GCS under 10 or 12), the latest dexamethasone start (4 or 12 hours after the antibiotic), normal pressure (up to 20 or 25) and platelets (40 or 50). TB, West Nile and pneumococcus cards are common teaching. The 2023 book gave the outline, not numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders, infection control and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
