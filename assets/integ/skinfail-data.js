/*
 * Skin failure (e.g., perfusion injuries) — QUICK-format lesson (Integumentary 5e, test plan I.C.5e). Page data for ShockUI + IntegUI
 * (assets/integ/pressure.js: igslide, igpick, igvs, igdd, igalert).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. No source was read in full:
 * the free full-text site asked for a robot check, so reading stopped there; the journal sites were not reachable.
 *  [S] Mottling score 0-5: 0 none; 1 coin size at the kneecap; 2 not past the upper edge of the kneecap; 3 not past the middle of the thigh; 4 not past the groin fold; 5 beyond:
 *      Ait-Oufella 2011 (60 patients; score 4-5 strongly linked with death by day 14; falling score: 12% died, others 77%), Dumas 2019 (259 patients; dark skin was left out).
 *  [T] Cap refill about 3 s or less = usual teaching limit. MAP, norepinephrine dose, cap refill and flow bars in the slider: OUR OWN example patient (Mr. K), not data.
 *  [S] Skin failure: definition and diagnosis not settled: Wounds study 2025 (SFCIS); integrative review 2021 (PubMed 33685789). Low flow in severe illness; pear, butterfly or irregular: same.
 *  [S] Links with acute skin failure in the ICU: artery disease, ventilator over 72 h, respiratory failure, liver failure, sepsis: Delmore 2015 (abstract).
 *  [S] Kennedy ulcer, SCALE: sudden, near the tailbone, comfort first; often called unavoidable, some disagree; time to death varies widely: Cleveland Clinic page, PMC3478915, PMC6161640.
 *  [S] Dead fingers and toes on both sides in shock: linked with clotting (DIC, falling platelets) and low flow; the pressors' share is uncertain: ICU Management and Practice 2022; reviews.
 *  [S] A children's hospital pathway warms the digits gently. The page: no heat packs, heat only by order. [T] no heating pad on numb, poorly fed skin; matches vascular-disorders.html.
 *  [T] Heels off the bed without raising the legs when flow is poor: matches vascular-disorders.html ("Legs level or slightly down").
 *  [S] Limb ischemia: heparin per order, leg level or slightly down, no heat, surgeon stat: same as vascular-disorders.html.
 *  [S] Purpura fulminans: DIC with clotting, fast skin death; antibiotics, clotting support, expert help: Colling 2018 abstract (PubMed 29157918); CED 2026 review extract.
 *  [S] Calciphylaxis: dialysis, warfarin, diabetes, obesity; sepsis main cause of death; ask about stopping warfarin; sodium thiosulfate is used, benefit not proven: Nigwekar 2015, Udomkarnjananun 2019 (extracts).
 *  [S] SJS under 10% of the skin, overlap 10-30%, TEN over 30%; days to 8 weeks after a new drug; stop the drug first; burn unit: StatPearls NBK459323, NBK574530; reviews.
 *  [T] Usual drugs: sulfa antibiotics, allopurinol, lamotrigine, phenytoin. Nikolsky: rub, the top layer slides.
 * PATIENTS (fictional): Mr. K, 61, septic shock: MAP 76, 68, 66, 63, 60, 56 with norepinephrine 0, 4, 8, 14, 20, 30 mcg/min. Quiz: MAP 66, score 1 to 3.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', VD = '../cardiovascular/vascular-disorders.html', COAG = '../hematology/coagulopathies.html';

  D.backnav = {
    back: { label: 'Integumentary', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Integumentary', href: LIST }, { label: '5e. Skin failure' }],
    end: 'Done with skin failure?',
    next: { pre: 'Next', label: 'Wounds', href: 'wounds.html' }
  };

  D.page = {
    title: 'Skin failure (e.g., perfusion injuries)',
    lead: 'The skin is an organ. In shock it is the first to give its blood away.',
    eyebrow: 'CCRN test plan · Integumentary 5e',
    format: { type: 'quick', min: 8 },
    hero: ['#2a1020', '#7a3350', '#f0a0b8'],
    chips: ['Look at the knees', 'No heat', 'One cold leg = call'],
    sections: [
      { id: 'flow', nav: 'The flow', title: 'Key picture: skin pays first', components: ['igslide'] },
      { id: 'name', nav: 'Name it', title: 'Color change: which one?', components: ['igpick'] },
      { id: 'versus', nav: 'Or pressure?', title: 'Skin failure or pressure injury?', components: ['igvs'] },
      { id: 'end', nav: 'End of life', title: 'At the end of life', components: ['igpick@eol'] },
      { id: 'do', nav: 'You do', title: 'Protect what is left', components: ['igdd', 'igalert'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { sf: 'Skin failure (e.g., perfusion injuries)', prev: 'pressure injury prevention', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Integumentary', icon: 'hand', items: ['e. ' + TP.sf] }, { label: 'Nursing actions', icon: 'check', items: [TP.prev] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) flow ---------- */
  D.igslide = {
    label: 'Mottling score', art: 'figure', side: true, tones: true, tone: 'light', start: 2, ends: ['0, warm', '5, past the groin'],
    gauges: [{ k: 'map', label: 'MAP' }, { k: 'ne', label: 'Norepinephrine', unit: 'mcg/min' }, { k: 'cr', label: 'Cap refill', unit: 's' }, { k: 'core', label: 'Blood to the core', max: 100 }, { k: 'skin', label: 'Blood to the skin', max: 100 }],
    stops: [
      { label: '0', sev: 'normal', v: { map: 76, ne: 0, cr: 2, core: 100, skin: 100 }, text: '<b>Warm, one color.</b> Mr. K, 61, sepsis. Everyone gets blood.' },
      { label: '1', sev: 'mild', v: { map: 68, ne: 4, cr: 3, core: 98, skin: 66 }, text: '<b>A coin-size lace patch on the kneecap.</b> Small vessels in the skin close to feed heart and brain.' },
      { label: '2', sev: 'moderate', v: { map: 66, ne: 8, cr: 4, core: 95, skin: 44 }, text: '<b>Up to the top edge of the kneecap.</b> MAP looks fine. The skin says it is not.', do: 'Call. Cap refill, lactate, urine: is he getting worse?' },
      { label: '3', sev: 'severe', v: { map: 63, ne: 14, cr: 5, core: 90, skin: 28 }, text: '<b>Up to mid-thigh.</b> Toes and fingertips turn dusky.', do: 'Call again: he is getting worse. Mark the edge and time. Heels off the bed (don’t raise the legs), small turns, no tight devices.' },
      { label: '4', sev: 'critical', v: { map: 60, ne: 20, cr: 6, core: 82, skin: 14 }, text: '<b>Up to the groin fold.</b> At 4 and 5, many more patients died in a small septic shock study.', do: 'Team at the bedside: fluid, source, heart, pressor plan.' },
      { label: '5', sev: 'critical', v: { map: 56, ne: 30, cr: 8, core: 68, skin: 6 }, text: '<b>Past the groin.</b> Skin, fingers and toes can die. If the score falls with treatment, that is a good sign.', do: 'Same calls, now. Talk about goals of care with the family.' }
    ],
    note: '<b>Dark skin: mottling can be invisible.</b> Use cap refill, cool knees, urine, lactate. Mr. K is an example, not data.'
  };

  /* ---------- 2) name it ---------- */
  D.igpick = {
    name: 'Which change?', cols: 3, start: 'mottle', art: 'name', tones: true, tone: 'light',
    items: [
      { id: 'mottle', label: 'Mottling', sev: 'severe', rows: [['eye', 'Clue', 'lace pattern, <b>both knees</b>, comes and goes with flow.'], ['bolt', 'You do', 'score it, treat the shock, recheck each hour.', 'do']] },
      { id: 'toes', label: 'Dusky toes', sev: 'severe', rows: [['eye', 'Clue', '<b>both sides, tips first,</b> pulses may be there. Shock, clotting and pressors together.'], ['bolt', 'You do', 'call: platelets? lowest pressor dose that holds the MAP goal? Probe and tight tape off. Dusky <b>fingers</b> below an artery line: tell the team, it may need to come out.', 'do']] },
      { id: 'limb', label: 'Cold leg', sev: 'critical', rows: [['eye', 'Clue', '<b>one side,</b> sudden, pain, pale, no pulse. An artery is blocked.'], ['bolt', 'You do', 'surgeon stat, Doppler, heparin per order, leg level or slightly down. <a href="' + VD + '">More</a>.', 'do']] },
      { id: 'purp', label: 'Purpura', sev: 'critical', rows: [['eye', 'Clue', '<b>branching purple, black centers, spreads by the hour.</b> Sepsis + DIC: purpura fulminans.'], ['bolt', 'You do', 'rapid response. Antibiotics now, clotting labs, blood products per order. <a href="' + COAG + '">DIC</a>.', 'do']] },
      { id: 'calci', label: 'Calciphylaxis', sev: 'severe', rows: [['eye', 'Clue', '<b>dialysis patient,</b> belly or thigh, hard, terrible pain, then black. Calcium clogs skin vessels.'], ['bolt', 'You do', 'pain relief, gentle wound care, watch for sepsis. Ask: <b>warfarin on the list?</b> Sodium thiosulfate may be ordered; proof is weak.', 'do']] },
      { id: 'sjs', label: 'SJS / TEN', sev: 'critical', rows: [['eye', 'Clue', '<b>new drug days to 8 weeks ago.</b> Fever, sore eyes and mouth, skin slides off when rubbed (Nikolsky).'], ['bolt', 'You do', '<b>stop the drug, call, burn center.</b> Non-stick dressings, no tape, eye care. SJS under 10% of the skin, TEN over 30%.', 'do']] }
    ]
  };

  /* ---------- 3) versus ---------- */
  D.igvs = {
    lead: '<b>Experts do not agree yet:</b> no settled definition, no test. Both can happen together.',
    tones: true, tone: 'medium', a: { label: 'Pressure injury', art: 'spot', k: 'sacdt' }, b: { label: 'Skin failure', art: 'spot', k: 'fly' },
    rows: [
      ['Cause', 'pressure and sliding', 'low flow in severe illness'],
      ['Where', 'one spot, over bone or under a device', 'wide, odd shape, can be off the bone'],
      ['Who', 'cannot move', 'shock, organ failure, bad arteries'],
      ['You do', 'pressure off', 'pressure off <b>and</b> treat the shock']
    ],
    note: '<b>“Skin failure” is not an excuse.</b> Chart what you see, call the wound nurse, follow policy. Unsure? Treat as pressure.'
  };

  /* ---------- 4) end of life ---------- */
  D.eol = {
    name: 'End of life', cols: 3, start: 'say',
    items: [
      { id: 'see', label: 'You see', icon: 'eye', sev: 'moderate', rows: [['eye', 'Kennedy terminal ulcer', 'sudden, on or near the tailbone, pear or butterfly, red to purple to black <b>within hours or days</b>.'], ['list', 'SCALE', '“skin changes at life’s end”: the wider name. Is it always unavoidable? Experts differ.']] },
      { id: 'do', label: 'You do', icon: 'hand', sev: 'info', rows: [['hand', 'Comfort first', 'pain medicine before care, soft turns when they help, foam, control smell and fluid. Fewer dressing changes.', 'do'], ['list', 'Still', 'chart it and tell the team. It may mean death is near, but nobody can give a date.']] },
      { id: 'say', label: 'Family words', icon: 'igspeak', sev: 'info', rows: [['igspeak', 'Say', '“His body is sending blood to his heart and brain. <b>The skin gets less, so it can break even with good care.</b>”'], ['igspeak', 'Then', '“We will keep him comfortable.”'], ['igban', 'Not', '“This always happens”, or a promise you can’t keep.', 'nv']] }
    ]
  };

  /* ---------- 5) do ---------- */
  D.igdd = {
    do: ['<b>Every shift, both sides:</b> knees, toes, fingers, pulses, cap refill', 'Heels off the bed, legs not raised, small turns, loose socks', 'Ask daily: lower pressor dose? Never stop it on your own'],
    dont: ['<b>No heating pad, hot pack or hot water</b> on dusky skin. It burns, and numb skin can’t warn you. Warming only by order', 'No rubbing, no elastic stockings on poor flow', 'Dry black toes: leave them dry. Wet or smelly: call']
  };
  D.igalert = {
    title: 'Call now',
    items: [
      { icon: 'igtoe', label: 'One cold limb', text: 'no pulse.', do: 'Surgeon.' },
      { icon: 'drop', label: 'Purple', text: 'spreading by the hour.', do: 'Think DIC.' },
      { icon: 'flame', label: 'Skin sliding off', text: 'a new drug?', do: 'Stop it.' }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Knees', plan: [TP.sf, TP.emerg],
      q: 'A patient in septic shock has a MAP of 66. Over 2 hours the lace pattern spreads from the kneecaps to mid-thigh. What does this mean?',
      options: ['The MAP goal is met, so flow is fine', 'The room is too cold for this patient', 'An early pressure injury on both legs', 'Blood flow to small vessels is falling'], answer: 3,
      why: 'MAP is pressure, not flow. Spreading mottling means less blood to small vessels. Check cap refill, lactate and urine, and call the team.' },
    { tag: 'Dusky toes', plan: [TP.sf],
      q: 'A patient on norepinephrine and vasopressin has dusky toes on both feet. Doppler pulses are present. Which action is BEST?',
      options: ['Stop vasopressin until the toe color comes back', 'Protect the toes and call about pressors', 'Wrap both feet with warm packs for an hour', 'Rub the toes to bring blood back'], answer: 1,
      why: 'The team should look for clotting and use the lowest dose that keeps the MAP goal. Heat and rubbing harm skin with poor flow. The nurse does not stop a pressor alone.' },
    { tag: 'One leg', plan: [TP.sf, TP.emerg],
      q: 'A patient with atrial fibrillation has sudden pain in the left leg. It is cold and pale, with no Doppler pulse. The right leg is warm. What should the nurse do FIRST?',
      options: ['Call the provider and surgeon now', 'Score the mottling again in one hour', 'Raise the leg on two pillows', 'Put a warm blanket roll on the foot'], answer: 0,
      why: 'One cold leg without a pulse is a blocked artery until proven otherwise. Keep it level or slightly down, no heat, and expect heparin per order.' },
    { tag: 'New drug', plan: [TP.sf, TP.emerg],
      q: 'Ten days after starting trimethoprim-sulfamethoxazole, a patient has fever, a sore mouth and blisters. Skin slides off when touched. Which action comes FIRST?',
      options: ['Cover the skin with tape and gauze', 'Give the next dose with an antihistamine', 'Hold the drug and call the provider now', 'Take a swab and wait for the result'], answer: 2,
      why: 'This looks like SJS or TEN. Every extra dose can make it worse. Then: burn center care, fluids, pain relief, eyes, non-stick dressings. Tape tears this skin.' },
    { tag: 'Family', plan: [TP.sf],
      q: 'A dying patient on comfort care has a new butterfly-shaped purple area over the tailbone. His daughter asks, “Did someone forget to turn him?” What is the BEST reply?',
      options: ['“This happens to every dying patient, so please try not to worry.”', '“The doctor can talk to you about his turning plan tomorrow.”', '“I was not here last night, so I can’t say what the others did.”', '“His skin is getting less blood. It can break even with good care.”'], answer: 3,
      why: 'It is honest, simple and kind, and it does not promise too much. Then tell her how you will keep him comfortable. Chart the wound and tell the team.' }
  ];

  D.refs = {
    list: [
      'Ait-Oufella H, Lemoinne S, Boelle PY, et al. Mottling score predicts survival in septic shock. Intensive Care Med. 2011;37:801-807. doi:10.1007/s00134-011-2163-y. PubMed 21373821.',
      'Dumas G, et al. Mottling score is a strong predictor of 14-day mortality in septic patients whatever vasopressor doses and other tissue perfusion parameters. Crit Care. 2019;23:211. doi:10.1186/s13054-019-2496-4',
      'Delmore B, Cox J, Rolnitzky L, Chu A, Stolfi A. Differentiating a pressure ulcer from acute skin failure in the adult critical care patient. Adv Skin Wound Care. 2015;28(11).',
      'Kennedy terminal ulcer and other skin wounds at the end of life: an integrative review. J Tissue Viability. 2021;30(2):178-182. doi:10.1016/j.jtv.2021.02.006. PubMed 33685789.',
      'Edsberg LE, et al. Unavoidable pressure injury: state of the science and consensus outcomes. J Wound Ostomy Continence Nurs. 2014;41(4). doi:10.1097/WON.0000000000000050',
      'Symmetrical peripheral gangrene. ICU Management & Practice. 2022;22(2). healthmanagement.org.',
      'Purpura fulminans: mechanism and management of dysregulated hemostasis. 2018. PubMed 29157918.',
      'Stevens-Johnson syndrome; Toxic epidermal necrolysis. StatPearls. NBK459323, NBK574530.',
      'Udomkarnjananun S, et al. Treatment of calciphylaxis in CKD: a systematic review and meta-analysis. Kidney Int Rep. 2019. PMC6365410.',
      'Nigwekar SU, et al. Calciphylaxis: risk factors, diagnosis, and treatment. Am J Kidney Dis. 2015;66(1):133-146. PMC4696752.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts and search extracts only; no source was read in full. The larger mottling study left out dark skin. Sources differ on what skin failure is, whether Kennedy ulcers can be avoided, how much pressors cause dead toes, and warming (one children’s pathway warms gently). The “3 seconds” for cap refill is usual teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the skin pictures are drawings. Always follow provider orders and your hospital’s policies.'
  };

  window.SHOCK_DATA = D;
})();
