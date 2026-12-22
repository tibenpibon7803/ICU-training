/*
 * IV infiltration — QUICK-format lesson (Integumentary 5b, test plan I.C.5b). Page data for ShockUI + IntegUI (assets/integ/pressure.js: igpick,
 * igmatch, igslide, igalert, iggame). The hands-on steps live in modules/skills/iv-insertion.html; every number here matches that page.
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened.
 * No source was read in full: the free full-text site asked for a robot check, so reading stopped there; the other sites were not reachable.
 *  [S] Four kinds of tissue harm (vessel squeeze, water pull, acid or base, cell poison): review of extravasation (search extract, PMC8077622); Calgary pharmacy sheet 2023.
 *  [S] Vancomycin and promethazine acidic, phenytoin very alkaline; D50, hypertonic saline, calcium strongly concentrated; calcium harm can show up late: same extracts.   [T] potassium in this group.
 *  [S] Anthracycline binds DNA, dead cells pass the drug to the next cells: oncology nursing review and Totect summaries.
 *  [S] Phentolamine 5-10 mg in 10 mL saline, within 12 h: US label, as on iv-insertion.html and drips-data.js. Sooner works better: hospital sheets. It can drop BP: label.
 *  [S] Vasopressin acts on V1, not alpha, receptors: phentolamine may help less, topical nitroglycerin often preferred; case reports and expert tables only: PMC5977944, clintox.org, Calgary
 *      pharmacy sheet part 2 (search extracts). Same advice as iv-insertion.html.
 *  [S] Dexrazoxane first dose within 6 h, 3 days, another large vein, cold pack off at least 15 min before: Totect label.
 *  [S] Hyaluronidase and dry warmth for vincristine; contrast has no proven antidote; warm or cold for calcium, potassium, vancomycin: weak proof: as on iv-insertion.html.
 *  [S] Phenytoin: purple glove about 2 to 12 h after the dose, can lead to skin death and compartment syndrome: reviews (PMC4567206, PMC9085657), AAFP 2007.
 *  [S] Promethazine: deep IM preferred; if IV: diluted, slow, never a hand or wrist vein: FDA, 27 December 2023.
 *  [S] Compartment syndrome: pain out of proportion and with stretch first, pulse loss late; heart level, loosen: as on iv-insertion.html.
 *  [T] The damage slider (white, tight, blister, black, ulcer): usual order of events. No source gives exact hours. The page says so.
 *  [T] First moves for phlebitis and plain infiltration: match iv-insertion.html ([S] there).
 * PATIENTS (fictional): quiz 1: MAP 68 to 51, norepinephrine raised twice.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', IV = '../skills/iv-insertion.html', CVC = '../skills/central-line-care.html';

  D.backnav = {
    back: { label: 'Integumentary', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Integumentary', href: LIST }, { label: '5b. IV infiltration' }],
    end: 'Done with IV infiltration?',
    next: { pre: 'Next', label: 'Necrotizing fasciitis', href: 'necrotizing-fasciitis.html' },
    endLinks: [{ label: 'Skill: IV insertion and leaks', href: IV, icon: 'syringe' }]
  };

  D.page = {
    title: 'IV infiltration',
    lead: 'The drug is out of the vein. Which one, and how does it hurt?',
    eyebrow: 'CCRN test plan · Integumentary 5b',
    format: { type: 'quick', min: 8 },
    hero: ['#2a1020', '#7a3350', '#f0a0b8'],
    chips: ['Stop first', 'Then draw back', 'Never flush it'],
    sections: [
      { id: 'look', nav: 'Look', title: 'Key picture: which one?', components: ['igpick'] },
      { id: 'harm', nav: 'How it hurts', title: 'Four ways a leak hurts', components: ['igpick@harm'] },
      { id: 'match', nav: 'Antidote', title: 'Match the leak', components: ['igmatch'] },
      { id: 'time', nav: 'Untreated', title: 'If nobody acts', components: ['igslide', 'igalert'] },
      { id: 'game', nav: 'What first?', title: 'Six arms: what first?', components: ['iggame'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { inf: 'IV infiltration', dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Integumentary', icon: 'hand', items: ['b. ' + TP.inf] }, { label: 'Nursing actions', icon: 'check', items: [TP.dev] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) look ---------- */
  D.igpick = {
    name: 'What do you see?', cols: 3, start: 'ex', art: 'arm', tones: true, tone: 'medium',
    items: [
      { id: 'in', k: 'infil', label: 'Infiltration', sev: 'moderate', rows: [['drop', 'What', 'harmless fluid beside the vein.'], ['bolt', 'You do', 'stop. Sure it is harmless? Take it out, raise the arm, new IV in the other arm.', 'do']] },
      { id: 'ex', k: 'white', label: 'Extravasation', sev: 'critical', rows: [['warn', 'What', 'a drug that <b>kills tissue</b> leaked. White may be hard to see: <b>feel for cold and hard, compare arms.</b>'], ['bolt', 'You do', '<b>stop, leave the catheter in, draw back, call for the antidote.</b> Pressor? Restart it in another good vein at once.', 'do']] },
      { id: 'ph', k: 'phleb', label: 'Phlebitis', sev: 'moderate', rows: [['flame', 'What', 'the vein is angry. Nothing leaked. On dark skin the line looks darker, not red.'], ['bolt', 'You do', 'take it out, warm pack, new IV in the other arm.', 'do']] }
    ],
    note: 'Step by step: <a href="' + IV + '">IV insertion and leaks</a>.'
  };

  /* ---------- 2) harm ---------- */
  D.harm = {
    name: 'How does it hurt?', cols: 4, start: 'squeeze', art: 'harm',
    items: [
      { id: 'squeeze', label: 'Squeeze', icon: 'igsqueeze', sev: 'critical', rows: [['syringe', 'Who', '<b>norepinephrine, epinephrine, phenylephrine, dopamine, vasopressin.</b>'], ['eye', 'So', 'white, cold, hard. BP may fall too: the drug is not in the blood.']] },
      { id: 'water', label: 'Pull water', icon: 'droplets', sev: 'severe', rows: [['syringe', 'Who', '<b>D50, 3% saline, calcium, potassium, IV nutrition.</b>'], ['eye', 'So', 'swelling, stinging, blisters. Calcium harm can show up <b>days later</b> as hard lumps: keep looking.']] },
      { id: 'burn', label: 'Burn', icon: 'flame', sev: 'severe', rows: [['syringe', 'Who', 'acid: <b>vancomycin, promethazine</b>. Strong base: <b>phenytoin</b>.'], ['hand', 'Phenytoin', '<b>purple glove:</b> purple, swollen, painful hand, about 2 to 12 hours later. Call.'], ['igban', 'Promethazine', 'FDA: deep IM is preferred. <b>Never a hand or wrist vein.</b>', 'nv']] },
      { id: 'dna', label: 'Bind DNA', icon: 'igdna', sev: 'critical', rows: [['syringe', 'Who', '<b>doxorubicin</b> and its family.'], ['eye', 'So', 'it moves from dying cell to next cell. The wound can grow for weeks. Trained staff only.']] }
    ]
  };

  /* ---------- 3) match ---------- */
  D.igmatch = {
    ask: '<b>Tap the drug that leaked, then its answer.</b> All per order.',
    left: [{ id: 'pre', label: 'Norepinephrine' }, { id: 'dox', label: 'Doxorubicin' }, { id: 'vin', label: 'Vincristine' }, { id: 'con', label: 'CT contrast' }],
    right: [{ id: 'pre', label: 'Phentolamine + dry warm' }, { id: 'dox', label: 'Dexrazoxane + cold' }, { id: 'vin', label: 'Hyaluronidase + dry warm' }, { id: 'con', label: 'No proven antidote' }],
    why: {
      pre: '<b>Opens the clamped vessels.</b> Label: 5–10 mg in 10 mL saline into the area, within 12 hours. Sooner is better. It can drop BP: watch. <b>Vasopressin leaked?</b> Phentolamine may help less: ask about nitroglycerin paste.',
      dox: '<b>First dose within 6 hours</b>, in another large vein, 3 days in all. Cold pack off <b>at least</b> 15 minutes before.',
      vin: '<b>Spreads the drug so it thins out.</b> Never cold for this one.',
      con: '<b>Raise the arm, watch closely.</b> Warm or cold per policy. Surgeon if more swelling, blisters, numb or pale fingers.'
    },
    miss: { pre: 'The vessels are clamped. What opens them?', dox: 'It binds DNA. You want to hold it in one place.', vin: 'You want it to spread and thin out. Cold makes ulcers.', con: 'It usually settles. Is there really a drug for it?' },
    end: '<b>Calcium, potassium, D50, vancomycin:</b> hyaluronidase may be ordered. Warm or cold? Proof is weak and charts differ: use yours, ask pharmacy.'
  };

  /* ---------- 4) time ---------- */
  D.igslide = {
    label: 'A pressor leak, not treated', art: 'arm', tones: true, tone: 'light', start: 0, ends: ['just now', 'weeks'],
    stops: [
      { k: 'white', label: 'Minutes', sev: 'moderate', text: '<b>White, cold, painful.</b> A sedated patient only grimaces. <b>This is the moment to save the skin.</b>' },
      { k: 'tight', label: 'Hours', sev: 'severe', text: '<b>Hard and stinging, a dusky center.</b> The antidote still has a chance: the label says up to 12 hours.' },
      { k: 'blister', label: 'About a day', sev: 'critical', text: '<b>Purple, blisters.</b> Skin is dying. Surgeon or wound team now.' },
      { k: 'black', label: 'Days', sev: 'critical', text: '<b>Black and numb.</b> Less pain is not good news here.' },
      { k: 'ulcer', label: 'Weeks', sev: 'critical', text: '<b>An open wound, maybe down to tendon.</b> Surgery, skin graft, a stiff hand.' }
    ],
    note: 'Usual order, not exact hours.'
  };
  D.igalert = {
    title: 'Compartment syndrome',
    items: [
      { icon: 'bolt', label: 'First sign', text: 'pain far worse than it looks, screaming when you stretch the fingers, arm rock-hard. <b>A pulse does not rule it out: it goes last.</b>', do: 'Stop the drip, loosen everything, arm at heart level, surgeon now.' }
    ]
  };

  /* ---------- 5) game ---------- */
  D.iggame = {
    kinds: [{ id: 'anti', label: 'Stop, draw back, antidote', icon: 'syringe' }, { id: 'out', label: 'Stop, take it out', icon: 'x' }, { id: 'surg', label: 'Surgeon now', icon: 'scalpel' }, { id: 'keep', label: 'Keep it, recheck', icon: 'check' }],
    cases: [
      { who: 'Mr. A, norepinephrine', clue: 'Skin feels <b>cold and hard</b> around the IV. He pulls away. A second IV works.', art: 'arm', k: 'white', tone: 'dark', a: 'anti', why: 'A pressor leaked.', act: 'restart it in the good IV, draw back, call for phentolamine, dry warm pack.', no: 'Cold and hard with a pressor. Is this fluid harmless?' },
      { who: 'Ms. B, potassium drip', clue: 'A <b>hot, sore line</b> up the vein. You feel a cord. No swelling.', art: 'arm', k: 'phleb', tone: 'medium', a: 'out', why: 'Phlebitis: an angry vein, no leak.', act: 'warm pack, new IV in the other arm, ask about a weaker mix or a bigger vein.', no: 'Nothing leaked, but this vein is finished.' },
      { who: 'Mr. C, normal saline', clue: 'Arm is <b>puffy, cool, a bit tight</b>. Fingers move, pulse strong. Mild ache.', art: 'arm', k: 'infil', tone: 'light', a: 'out', why: 'Plain infiltration.', act: 'raise the arm, measure it, new IV in the other arm, check again.', no: 'Saline does not kill tissue. No antidote, no surgeon for this one.' },
      { who: 'Ms. D, large leak 90 min ago', clue: 'Drip is off. Arm <b>rock-hard</b>. She screams when you stretch her fingers. Pulse is there.', art: 'arm', k: 'comp', tone: 'medium', a: 'surg', why: 'Compartment syndrome until proven otherwise.', act: 'loosen everything, arm at heart level, nothing to eat or drink.', no: 'Pain on stretch. The pulse goes last.' },
      { who: 'Mr. E, doxorubicin', clue: 'It <b>burns and swells</b> at the site. The chemo nurse is with you.', art: 'arm', k: 'dox', tone: 'light', a: 'anti', why: 'A DNA binder leaked.', act: 'cold pack, call oncology: dexrazoxane within 6 hours. Chemo spill gear on.', no: 'This drug keeps killing cells. What must come out, and what must go in?' },
      { who: 'Ms. F, antibiotics', clue: 'Skin <b>flat, dry, same warmth</b> as the other arm. No pain, blood returns.', art: 'arm', k: 'ok', tone: 'dark', a: 'keep', why: 'A healthy site.', act: 'chart it, ask if she still needs it.', no: 'Compare the arms: any swelling, cold or pain?' }
    ],
    end: 'Ask two questions every time: <b>what was running, and can she move her fingers without pain?</b> Vesicant for more than a short time? Ask about a <a href="' + CVC + '">central line</a>. Dose math: <a href="../skills/drip-calculations.html">Drip calculations</a>.'
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Falling MAP', plan: [TP.inf, TP.emerg],
      q: 'Norepinephrine runs in a forearm IV. It was raised twice, but MAP fell from 68 to 51. What should the nurse check FIRST?',
      options: ['The potassium level from this morning', 'The skin around the IV site', 'The urine output of the last 4 hours', 'The size of the blood pressure cuff'], answer: 1,
      why: 'If the drug leaks, it does not reach the blood. BP falls and the skin turns cold and white. Restart it in another good vein, then treat the leak.' },
    { tag: 'Old catheter', plan: [TP.inf, TP.dev],
      q: 'A dopamine leak is found and the drip now runs in the other arm. What should the nurse do with the old catheter?',
      options: ['Flush it with 10 mL of saline', 'Pull it out and press for 5 minutes', 'Cap it and keep it as a spare', 'Leave it in and draw back'], answer: 3,
      why: 'The catheter is a path to the drug. Draw back what you can. A flush pushes more drug into the tissue. Take the catheter out after that, per protocol.' },
    { tag: 'Doxorubicin', plan: [TP.inf, TP.dev],
      q: 'Doxorubicin leaked 2 hours ago. A cold pack is on the arm. Dexrazoxane is ready. What should the nurse do before starting it?',
      options: ['Take the cold pack off at least 15 minutes before', 'Swap the cold pack for a warm wet towel on the arm', 'Wait until the redness around the site has faded', 'Start a new IV below the leak in the same arm'], answer: 0,
      why: 'The antidote must reach the tissue through the blood. Cold narrows vessels, so it comes off first. Use a large vein away from the leak, within 6 hours.' },
    { tag: 'Purple hand', plan: [TP.inf],
      q: 'Four hours after IV phenytoin in a hand vein, the hand is swollen, painful and purple. What is the MOST likely cause?',
      options: ['A clot in a deep arm vein', 'A skin infection at the site', 'Purple glove syndrome', 'A bruise from the needle'], answer: 2,
      why: 'Phenytoin is a very strong base. Purple color, swelling and pain spread from the site within hours. Stop using that vein, call, and check pulses and finger movement often.' },
    { tag: 'Tight arm', plan: [TP.emerg, TP.inf],
      q: 'After a large IV leak, the nurse watches for compartment syndrome. Which sign usually comes FIRST?',
      options: ['A pulse that is gone at the wrist', 'Fingers that cannot bend or stretch', 'A hand that is pale and cold', 'Severe pain with finger stretch'], answer: 3,
      why: 'Pain out of proportion, worse with stretch, comes early. Lost pulse and paralysis come late, when muscle is already dying.' }
  ];

  D.refs = {
    list: [
      'Tarpey A, Narechania S, Malesker M. What is the optimal approach to infiltration and extravasation of nonchemotherapy medications? Cleve Clin J Med. 2023;90(5):292-296. doi:10.3949/ccjm.90a.22029',
      'University of Illinois Chicago, Drug Information Group. What are current recommendations for treatment of drug extravasation? February 2021; newer version September 2026. dig.pharmacy.uic.edu.',
      'Thomas T, et al. ONS and ASCO guideline on the management of antineoplastic extravasation. JCO Oncol Pract. 2026;22(6):924-938. doi:10.1200/OP-25-00579',
      'Loubani OM, Green RS. A systematic review of extravasation and local tissue injury from administration of vasopressors through peripheral intravenous catheters and central venous catheters. J Crit Care. 2015;30(3):653.e9-653.e17. doi:10.1016/j.jcrc.2015.01.014',
      'US Food and Drug Administration. FDA requires updates to labeling for promethazine hydrochloride injection products. December 27, 2023.',
      'Purple glove syndrome: recognizing a rare complication of intravenous phenytoin. PMC9085657.',
      'US prescribing information: phentolamine mesylate for injection; dexrazoxane (Totect).',
      'American College of Radiology. ACR Manual on Contrast Media: extravasation of contrast media. acr.org.',
      'Intravenous infiltration resulting in compartment syndrome: a systematic review. 2015. PubMed 26241617.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries only; no source was read in full. The damage slider shows the usual order of events, not measured hours. Sources differ on warm or cold for calcium, potassium, vancomycin and contrast. Nitroglycerin paste for a vasopressin leak rests on case reports and expert advice. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the arms are drawings. Always follow provider orders, your extravasation policy, your pharmacist and the drug label.'
  };

  window.SHOCK_DATA = D;
})();
