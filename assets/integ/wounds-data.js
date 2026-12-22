/*
 * Wounds — QUICK-format lesson (Integumentary 5f). Page data for ShockUI + InfectUI (assets/integ/infect.js: ifheal, ifdoors, iftriage).
 * An exam-level overview. Dressings, drains, wound vac and swabs live in modules/skills/wound-drain-care.html; pressure injuries in skin-pressure-injury.html.
 * The test plan (assets/site/curriculum.js) prints this item only as "Wounds", without a list of kinds; surgical / trauma / infected is our own split.
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. No source was read in full.
 *  [S] Four overlapping phases; remodeling from about week 3 up to a year (StatPearls NBK470443, NBK535406). Day limits in between are a TEACHING SKETCH.
 *  [S] What slows healing: poor blood flow and oxygen in the critically ill (AACN Clin Issues 1990, PubMed 2223320), infection, edema, long pressure (PMC4495737 extract), steroids and immune drugs (MSD Manual table), poor protein intake (PMC2903966 extract), smoking.
 *      [T] pressors, high glucose, clotting problems, vitamin C, shear.   Final strength about 80%: same as the live wound page [S].
 *  [S] SSI: counted within 30 days of surgery; longer with an implant (1 year in the extract; 90 days in current CDC counting [T]). Within 24 h: think group A strep or Clostridium; fever in the first 48 h is rarely the wound (StatPearls NBK560533, bugsanddrugs.org). Open and drain (IDSA 2014, summary).
 *      Growing redness, heat, pus or more pain = call on any day: same as the live wound page (wound-data.js, day 2-4 band).
 *  [S] Split typically day 5-8 (StatPearls; other sources 3-10): same as the live wound page.
 *  [S] Open fracture: antibiotic within 1 h (ACS TQIP 2015 through state and hospital guidelines); cefazolin, more gram-negative cover in severe (type III) breaks (EAST 2011, Texas GETAC).   [T] cover, splint, pulses.
 *  [S] Tetanus table: CDC (page and Minnesota Department of Health summary, September 2025): under 3 or unknown: vaccine, plus TIG if dirty; 3 or more: clean at 10 years, dirty at 5 years. HIV or severe immune problem + dirty wound: TIG anyway.   [T] two sites, two syringes.
 *  [S] Bites: as in cellulitis-data.js (AAFP 2014, 2023).   [S] Closed degloving: skin over it can die, fluid pocket (StatPearls Morel-Lavallee).   [T] lay the flap back, moist cover.
 *  [S] Object stuck in: leave it, it may plug a vessel; out in the OR (StatPearls NBK459123, AMBOSS).
 *  [S] Local up to about 2 cm, spreading beyond 2 cm, systemic: IWII 2022, same as the live wound page.   [S] Sepsis: antibiotics within 1 h: distributive.html.
 *  Wound vac bleeding: same as the live wound page (3M instructions [S]).  Dry heel eschar: same as skin-pressure-injury.html.
 * PATIENTS (fictional): Ms. B 58, Mr. K 49, Ms. D 35, Mr. F 67, Mrs. G 72, Mr. H 80. Vital signs appear only in the priority game.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', WD = '../skills/wound-drain-care.html', SK = '../skills/skin-pressure-injury.html', NF = 'necrotizing-fasciitis.html', CEL = 'cellulitis.html', SEP = '../shock/distributive.html#septic';

  D.backnav = {
    back: { label: 'Integumentary', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Integumentary', href: LIST }, { label: '5f. Wounds' }],
    end: 'Done with wounds?',
    next: { pre: 'Next', label: 'Integumentary list', href: LIST },
    endLinks: [{ label: 'Skill: Wound and drain care', href: WD, icon: 'bandage' }, { label: 'Skill: Skin and pressure injury', href: SK, icon: 'hand' }]
  };
  D.page = {
    title: 'Wounds',
    lead: 'What does a wound need to heal, what stops it in the ICU, and who do you see first?',
    eyebrow: 'CCRN test plan · Integumentary 5f',
    format: { type: 'quick', min: 9 },
    hero: ['#0b2545', '#8a2c4a', '#f2a65a'],
    chips: ['Blood flow + food', 'Leave the object in', 'Red vac = press, call'],
    sections: [
      { id: 'heal', nav: 'Healing', title: 'Key picture: how it heals', components: ['ifheal'] },
      { id: 'doors', nav: 'Three doors', title: 'Three doors', sub: 'What kind of wound is it?', components: ['ifdoors'] },
      { id: 'first', nav: 'Who first?', title: 'Who do you see first?', components: ['iftriage'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };
  var TP = { wo: 'Wounds', dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Integumentary', icon: 'hand', items: ['f. ' + TP.wo] }, { label: 'Nursing actions', icon: 'check', items: [TP.dev] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. The split into surgical, trauma and infected is ours.'
  };

  D.ifheal = {
    start: 3, steps: ['minutes', 'hours', 'day 1', 'day 3', 'day 5', 'day 10', 'week 3', 'month 3', 'year 1'],
    phases: [
      { from: 0, label: 'Stop the leak', job: 'Clot', sev: 'critical', text: 'Vessels squeeze, platelets plug the hole.', stops: [['blood', 'Can’t clot', 'low platelets, blood thinners, cold, acid blood. <b>Press, warm, ask about labs and blood.</b>', 'nv'], ['hand', 'Pulling', 'dressing ripped off dry. <b>Wet it first.</b>', 'nv']] },
      { from: 2, label: 'Clean up', job: 'Clean', sev: 'moderate', text: 'White cells eat germs and dead tissue. A bit warm, swollen and sore is <b>normal</b>, and should fade.', stops: [['pill', 'Steroids', 'they silence the cleaners, and the warning signs too. <b>Look harder.</b>', 'nv'], ['virus', 'Germs, dead tissue', 'the wound gets stuck here. <b>Clean it, ask about debridement.</b>', 'nv']] },
      { from: 4, label: 'Fill the hole', job: 'Build', sev: 'severe', text: 'New vessels, <b>red bumpy tissue</b>, skin creeps in from the edge.', stops: [['pulse', 'No blood flow', 'shock, high-dose pressors, low oxygen. <b>Wean when you can. Keep pressure off.</b>', 'nv'], ['drop', 'No bricks', 'little protein, high glucose. <b>Dietitian early, don’t leave feeds on hold.</b>', 'nv']] },
      { from: 6, label: 'Make it strong', job: 'Strengthen', sev: 'normal', text: 'The scar tightens for up to a year. It ends at about <b>80%</b> of the old strength.', stops: [['bolt', 'Too much load', 'cough, lifting, sliding in bed. <b>Splint, lift, don’t drag.</b>', 'nv'], ['user', 'Going home', 'smoking, poor food, thin new skin. <b>Teach before discharge.</b>', 'nv']] }
    ],
    note: 'Phases overlap. Times are typical for a clean wound; in the ICU it is slower.'
  };

  var TET = '<table class="if-tet"><thead><tr><th scope="col">Tetanus shots</th><th scope="col">Clean, small</th><th scope="col">Dirty, deep, burn, crush</th></tr></thead><tbody>' +
    '<tr><th scope="row">Under 3, or not known</th><td class="y">vaccine</td><td class="yy">vaccine + TIG</td></tr>' +
    '<tr><th scope="row">3+, last under 5 years</th><td>none</td><td>none</td></tr>' +
    '<tr><th scope="row">3+, last 5 to 9 years</th><td>none</td><td class="y">vaccine</td></tr>' +
    '<tr><th scope="row">3+, last 10+ years</th><td class="y">vaccine</td><td class="y">vaccine</td></tr></tbody></table>';

  D.ifdoors = {
    start: 'cut',
    doors: [
      { id: 'cut', label: 'Surgical', icon: 'scalpel', art: 'ssi', items: [
        { id: 'early', label: 'First 48 h', sev: 'critical', rows: [['eye', 'Know', 'a fever now is <b>rarely</b> the wound.'], ['warn', 'But', '<b>awful pain, fast spread, thin gray fluid</b> on day 1 or 2: strep or gas gangrene. Surgeon now. See <a href="' + NF + '">Necrotizing fasciitis</a>.', 'nv']] },
        { id: 'later', label: 'Infection', sev: 'severe', rows: [['clock', 'When', 'mostly later. Counts for <b>30 days</b>, longer with an implant.'], ['bolt', 'You do', 'redness, heat or pain that <b>grows</b> instead of fading, or any pus: call, on any day. Expect the surgeon to <b>open and drain</b>. Antibiotics alone rarely fix it.', 'do']] },
        { id: 'split', label: 'It opens', sev: 'critical', rows: [['eye', 'Warning', 'often day 5 to 8: a pop, or a <b>pink watery gush</b>.'], ['bolt', 'You do', 'lie down, knees bent, call. <b>Bowel out? Wet sterile cover, never push back.</b> See <a href="' + WD + '#cut">Wound care</a>.', 'do']] }] },
      { id: 'hit', label: 'Trauma', icon: 'ifbone', items: [
        { id: 'fx', label: 'Open break', sev: 'critical', rows: [['clock', 'Clock', '<b>IV antibiotic within 1 hour.</b> Often cefazolin; more cover for big, dirty breaks.', 'do'], ['bolt', 'You do', 'moist sterile cover, splint, check pulse, feeling and movement below it. Then the OR.', 'do']] },
        { id: 'tet', label: 'Tetanus', sev: 'moderate', html: TET, rows: [['syringe', 'TIG', 'ready-made antibodies: other arm, other syringe. HIV or very weak immune system + dirty wound: TIG anyway.']] },
        { id: 'obj', label: 'Object in', sev: 'critical', rows: [['rnban', 'Never', '<b>pull it out.</b> It may be the plug in a vessel.', 'nv'], ['bolt', 'You do', 'pad around it, tape it still, call the surgeon. It comes out in the OR.', 'do']] },
        { id: 'deg', label: 'Skin torn off', sev: 'severe', rows: [['eye', 'Degloving', 'skin peeled off its blood supply. It can also happen <b>under closed skin</b>: a soft, loose, numb bruise.'], ['bolt', 'You do', 'keep the flap, lay it back gently, moist cover, surgeon. Pale or dusky: tell them now.', 'do']] },
        { id: 'bite', label: 'Bite', sev: 'severe', rows: [['warn', 'High risk', '<b>cat, human, hand, deep hole.</b>'], ['bolt', 'You do', 'rinse well, expect amoxicillin-clavulanate, often left open. Ask: tetanus? rabies? See <a href="' + CEL + '#miss">Cellulitis</a>.', 'do']] }] },
      { id: 'inf', label: 'Infected', icon: 'virus', art: 'spread', items: [
        { id: 'local', label: 'Local', sev: 'moderate', rows: [['eye', 'See', 'more pain, smell, pus. Color stays <b>within about 2 cm</b>.'], ['bolt', 'You do', 'clean it, tell the provider, ask about a germ-killing dressing. Swab only if ordered.', 'do']] },
        { id: 'spread', label: 'Spreading', sev: 'severe', rows: [['eye', 'See', '<b>past 2 cm</b>, streaks, hard, hot. On dark skin: feel for it.'], ['bolt', 'You do', '<b>call now.</b> Mark the edge. Culture, then antibiotics.', 'do']] },
        { id: 'sys', label: 'Whole body', sev: 'critical', rows: [['eye', 'See', 'fast HR, low BP, confused, fever or cold.'], ['bolt', 'You do', '<b>sepsis: antibiotics within 1 hour</b>, and the source must be opened or removed. See <a href="' + SEP + '">Septic shock</a>.', 'do']] }] }
    ]
  };

  D.iftriage = {
    who: [
      { id: 'heel', name: 'Mrs. G, 72', clue: 'Wound vac foam change due at 11.', hr: 78, bp: '134/76', after: ['vac', 'nec', 'fx', 'ssi'], early: 'A planned change can move. Someone else can’t wait.', why: 'planned care. Pain medicine first, count the foam.' },
      { id: 'ssi', name: 'Mr. F, 67', clue: 'Day 6 after bowel surgery. Red edge, a little pus, 100.9 °F.', hr: 96, bp: '128/74', after: ['vac', 'nec', 'fx'], early: 'He needs a call soon, but he is stable. Who has a clock running?', why: 'a surgical infection. Stable: call the surgeon this hour. Watch for a pink gush.' },
      { id: 'nec', name: 'Mr. K, 49', clue: 'Thigh scrape looks mild. Pain 10 of 10. One dusky spot.', hr: 122, bp: '98/56', after: ['vac'], early: 'Very sick, and he is next. But one patient can bleed to death in minutes.', why: 'necrotizing infection until proven otherwise. Surgeon now.' },
      { id: 'dry', name: 'Mr. H, 80', clue: 'Dry black cap on the heel, no redness, no smell.', hr: 72, bp: '140/78', after: ['vac', 'nec', 'fx', 'ssi'], early: 'Dry, hard and quiet is the safest wound here.', why: 'leave the dry cap on, keep it dry, float the heel.' },
      { id: 'vac', name: 'Ms. B, 58', clue: 'Groin wound vac. The tubing just turned bright red, 250 mL.', hr: 128, bp: '84/50', after: [], early: '', why: 'she is bleeding out. Pump off, leave the dressing on, press hard, rapid response.' },
      { id: 'fx', name: 'Ms. D, 35', clue: 'Open forearm break, here for 40 min. No antibiotic yet.', hr: 98, bp: '132/78', after: ['vac', 'nec'], early: 'Her 1-hour clock runs. But two people are in danger right now.', why: 'antibiotic before the hour is up. Check pulse and feeling. Tetanus?' }
    ],
    done: '<b>Bleeding, then dying tissue, then the clock, then the stable infection, then planned care.</b> In real life, call for help and send a colleague: two rooms at once.'
  };

  D.quiz = [
    { tag: 'Stuck object', plan: [TP.wo, TP.emerg],
      q: 'A patient arrives from another hospital with a metal rod in the thigh. There is almost no bleeding. What should the nurse do?',
      options: ['Pull it out and press on the hole', 'Pad around it and keep it still', 'Turn it slightly to test if it is loose', 'Cut it flush with the skin and cover'], answer: 1,
      why: 'The rod may be plugging a vessel. Keep it still and call the surgeon. It comes out in the OR, where bleeding can be controlled.' },
    { tag: 'Open break', plan: [TP.wo],
      q: 'An open lower leg fracture arrives. BP is stable, the foot is warm with a pulse. Which order is MOST urgent now?',
      options: ['Wound culture before any drug', 'Nutrition consult for healing', 'X-ray of the other leg to compare', 'The first dose of IV antibiotic'], answer: 3,
      why: 'Antibiotics within 1 hour lower the infection risk in open fractures. A swab at arrival does not guide care and must not delay the dose.' },
    { tag: 'Tetanus', plan: [TP.wo],
      q: 'A farm worker has a deep, dirty hand wound. He had all his childhood tetanus shots. The last booster was 7 years ago. What does he need?',
      options: ['Tetanus vaccine only', 'Vaccine and immune globulin', 'Immune globulin only', 'Nothing until year 10'], answer: 0,
      why: 'Dirty wound, 3 or more shots, last one 5 years ago or more: vaccine. Immune globulin (TIG) is for dirty wounds when shots are under 3 or unknown. For a clean, small wound the limit is 10 years.' },
    { tag: 'Not healing', plan: [TP.wo],
      q: 'Day 12 in the ICU. A clean abdominal wound is pale and has not filled in for a week. The patient had tube feeding on hold for most of 5 days. Which step helps healing MOST?',
      options: ['Broad antibiotics by IV for one week', 'A swab each day until the wound is red', 'Restart feeding and call the dietitian', 'Dry gauze so that a firm scab forms'], answer: 2,
      why: 'New tissue is built from protein and energy. A clean wound without infection signs needs no swab or antibiotic. Drying it out slows new skin.' },
    { tag: 'Early trouble', plan: [TP.wo, TP.emerg],
      q: 'Twenty hours after a hernia repair, pain is suddenly 10 of 10. The incision leaks thin gray fluid, and dusky skin is spreading. What is the BEST action?',
      options: ['Call the surgeon now', 'Give acetaminophen for fever', 'Change the dressing, look in 4 hours', 'Expect it: normal on day 1'], answer: 0,
      why: 'Common wound infections show up days later. Severe pain, gray fluid and fast dusky spread on day 1 point to strep or Clostridium. That needs surgery at once.' }
  ];

  D.refs = {
    list: [
      'Wound healing phases. StatPearls. NBK470443. Wound healing. StatPearls. NBK535406.',
      'Physiology of wound healing and risk factors that impede the healing process. AACN Clin Issues Crit Care Nurs. 1990. PMID 2223320.',
      'Factors that interfere with wound healing. MSD Manual Professional Version. msdmanuals.com.',
      'Surgical site infections. StatPearls. NBK560533.',
      'Stevens DL, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52. doi:10.1093/cid/ciu296',
      'Eastern Association for the Surgery of Trauma. Open fractures, prophylactic antibiotic use in: update. J Trauma. 2011;70:751-754.',
      'Texas Governor’s EMS and Trauma Advisory Council. Best practice guideline: open fractures. 2019. dshs.texas.gov.',
      'Centers for Disease Control and Prevention. Clinical guidance for wound management to prevent tetanus. cdc.gov/tetanus.',
      'Minnesota Department of Health. Tetanus prophylaxis in wound management. September 2025. health.state.mn.us.',
      'Dog and cat bites: rapid evidence review. Am Fam Physician. 2023;108(5). PMID 37983702.',
      'Morel Lavallee lesion. StatPearls. PMID 34662046.',
      'Penetrating trauma. AMBOSS. amboss.com.',
      'International Wound Infection Institute. Wound Infection in Clinical Practice: consensus document, 2022 update. Wounds International. 2022.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: sources were read as abstracts, excerpts or search summaries, not in full text. The healing picture is a teaching sketch; days differ between patients. Sources differ on when an incision splits (day 3 to 10) and on how long an infection counts after an implant (90 days or 1 year). The 1-hour antibiotic goal comes from trauma guidelines that quote the American College of Surgeons. Usual teaching without a source opened: pressors, glucose and clotting as brakes on healing, flap care, padding a stuck object, two sites for vaccine and TIG. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders and your hospital’s protocols.'
  };
  window.SHOCK_DATA = D;
})();
