/*
 * Fractures — QUICK-format lesson (Musculoskeletal, test plan I.D.1b). Page data for ShockUI + MskUI (assets/msk/bones.js: mskel, mbinder, mfat, mnv)
 * + IntegUI (assets/integ/pressure.js: igpick, igalert).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. NO source was read in full:
 * the free full-text site asked for a robot check, so reading stopped there; guideline and publisher sites were not reachable.
 *  [S] Blood that can hide, closed adult fractures: tibia 400-700 mL (another source 500-1,000), femur 1,000-1,500, pelvis over 2,000, ribs vary: Maull rules of thumb
 *      (medicalalgorithms.com), Orthobullets. Half-liter bags are our drawing: tibia 1-2, femur 2-3, pelvis 4-5.
 *  [S] Hip: hidden loss 547 to 1,473 mL around surgery, by type of operation (546 patients, J Bone Joint Surg Br 2006); more on warfarin or DOAC (another cohort). Drawn as 1-3 bags.
 *  [S] Binder over the greater trochanters, not the iliac crests; too high does not work and can make it worse; does not stop arterial bleeding: NSW ACI, RCH Melbourne, StatPearls; same as
 *      abd-trauma-data.js. Stays on until the definitive step or the team's decision (NSW). Skin necrosis reported (PubMed 21441271; early, within hours, in a search extract); often off or replaced by about 24 h.
 *  [S] Unstable pelvic bleeding: angioembolization and preperitoneal packing are both used; EAST and ATLS put embolization first, WSES and WTA packing first (review, PMC8892196 extract).
 *  [S] Blood at the meatus: urethrogram before a catheter: Merck/MSD Manual; same as foley-data.js and abd-trauma-data.js. 1:1:1-type massive transfusion: not restated, linked.
 *  [S] Fat embolism 24-72 h, low oxygen + brain + petechiae, supportive care: StatPearls NBK499885; same as pulmonary-embolus-data.js. Steroids: sources differ, so not taught as a treatment.
 *      The patient, her SpO2 values and the hour of each sign are a TEACHING SKETCH. [T] not everyone gets the rash.
 *  [S] Femur: fix within 24 h suggested (conditional): EAST 2014.   [T] resuscitate first; an outside frame when too unstable.
 *  [S] Open fracture: IV antibiotic within 1 h; tetanus: same as wounds-data.js.
 *  [S] VTE: PREVENT CLOT 2023, 12,211 patients, aspirin 81 mg twice daily vs enoxaparin 30 mg twice daily: deaths not worse, more DVT with aspirin. Early start, ideally within 24 h, when bleeding is
 *      controlled (trauma review). Shown without doses.   [T] no compression sleeve on the broken leg unless ordered.
 *  [S] Nerve block and compartment syndrome: missed 4/610 with block, 3/181 without (Kakalecik 2025, 791 patients; the 2024 meeting abstract says 3/176): no increase, but pain is the key sign and a block can quiet it.
 *  [S] Skeletal traction: weights hang free, knots secure, only the provider changes weight, checks hourly at first: Kansas hospital protocol, RCH Melbourne, Children's Health Ireland.   [T] never lift weights to move the patient.
 *  [S] Cast: raise it, keep it dry, nothing inside, toes that cannot move = urgent: AAOS OrthoInfo, Mount Sinai.   Suspected compartment syndrome: loosen all, HEART LEVEL, not higher: same as vascular-interventions-data.js, iv-data.js.
 *  [S] Hip fracture, older adult: surgery within 24-48 h of admission, block before surgery, no routine traction, team care: AAOS 2021. Delirium 13-70% in different studies: reviews (shown as "very common").
 *  [T] Compartment order of signs: pain and pain on stretch first, pulse lost late (also vascular-interventions-data.js). Skull base: nothing through the nose: ngt-data.js [S].
 * PATIENTS (fictional): Ms. R 24 (fat embolism slider), Mr. T 31 (tibia, neurovascular table). Quiz patients have no names.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', PE = '../pulmonary/pulmonary-embolus.html#prevent', TH = '../pulmonary/thoracic-airway-trauma.html', MTP = '../skills/blood-transfusion.html#mtp',
    FOL = '../skills/foley-care.html', WO = '../integumentary/wounds.html#doors', NEU = '../shock/distributive.html#neurogenic', PAD = '../skills/sedation-pain-delirium.html', NEC = '../skills/neuro-check.html', NG = '../skills/ng-tube-feeding.html#before';

  D.backnav = {
    back: { label: 'Musculoskeletal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Musculoskeletal', href: LIST }, { label: '1b. Fractures' }],
    end: 'Done with fractures?',
    next: { pre: 'Next', label: 'Muscular deconditioning', href: 'muscular-deconditioning.html' },
    endLinks: [{ label: 'Related: Pulmonary embolus', href: PE, icon: 'lungs' }]
  };

  D.page = {
    title: 'Fractures',
    lead: 'The bone is what you see. The blood, the nerve and the lungs are what can kill.',
    eyebrow: 'CCRN test plan · Musculoskeletal 1b',
    format: { type: 'quick', min: 9 },
    hero: ['#141a3a', '#3b4a8c', '#ffc27a'],
    chips: ['Pelvis: over 2 liters', 'Fat embolism: 24–72 h', 'Pain on stretch = call'],
    sections: [
      { id: 'bones', nav: 'Which bone?', title: 'Key picture: which bone?', components: ['mskel'] },
      { id: 'pelvis', nav: 'Pelvis', title: 'Broken pelvis', components: ['mbinder', 'igpick@pel'] },
      { id: 'fat', nav: 'Fat embolism', title: 'Fat embolism', components: ['mfat'] },
      { id: 'limb', nav: 'Limb check', title: 'The limb check', components: ['mnv'] },
      { id: 'care', nav: 'Care', title: 'Day-to-day care', components: ['igpick@care', 'igalert'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { fx: 'Fractures', comp: 'compartment syndrome', mob: 'early mobility', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Musculoskeletal', icon: 'mkbone', items: ['b. ' + TP.fx] }, { label: 'Nursing actions', icon: 'check', items: [TP.comp, TP.mob] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) skeleton ---------- */
  D.mskel = {
    start: 'pelvis',
    items: [
      { id: 'skull', label: 'Skull base', sev: 'severe', bags: null, blood: 'little inside. The brain is the worry.', hurt: 'black eyes, bruise behind the ear, clear fluid from nose or ear.', act: '<b>nothing through the nose.</b> <a href="' + NEC + '">Neuro checks</a>. Don’t pack the leak.' },
      { id: 'ribs', label: 'Ribs', sev: 'severe', bags: null, blood: 'can be a lot, into the chest.', hurt: 'lung. Low ribs: liver or spleen.', act: 'pain control so he can breathe deep. See <a href="' + TH + '">Chest trauma</a>.' },
      { id: 'spine', label: 'Spine', sev: 'critical', bags: null, blood: 'BP low? <b>Look for bleeding first.</b>', hurt: 'cord. Low BP with a <b>slow</b> heart: <a href="' + NEU + '">neurogenic shock</a>.', act: 'keep it still, log roll with the team until cleared. Test arms, legs, feeling.' },
      { id: 'pelvis', label: 'Pelvis', sev: 'critical', bags: [4, 5], blood: '<b>over 2 liters.</b>', hurt: 'bladder, urethra, bowel, big vessels.', act: '<b>binder, don’t rock it, type and cross.</b> Next section.' },
      { id: 'hip', label: 'Hip', sev: 'severe', bags: [1, 3], blood: '<b>about 0.5 to 1.5 L</b>, counted around surgery. More on blood thinners.', hurt: 'why did she fall? Heart, stroke, drugs, low glucose.', act: 'recheck Hgb. Plan surgery early. Watch for delirium.' },
      { id: 'femur', label: 'Thigh', sev: 'critical', bags: [2, 3], blood: '<b>1 to 1.5 L each side.</b>', hurt: 'hip and knee, artery, lungs by fat embolism.', act: 'two big IVs, splint or traction per order, thigh size, foot pulse.' },
      { id: 'tibia', label: 'Shin', sev: 'severe', bags: [1, 2], blood: '<b>about 0.5 to 1 L.</b>', hurt: 'often breaks the skin. <b>Compartment syndrome.</b>', act: 'limb checks. Pain that grows: call.' }
    ],
    note: 'Closed breaks in adults, rough numbers. Sources differ. Open breaks bleed more.'
  };

  /* ---------- 2) pelvis ---------- */
  D.mbinder = {
    ask: '<b>Where do you put the binder?</b> Try all three.',
    start: 'crest',
    items: [
      { id: 'waist', label: 'Waist', sev: 'critical', rows: [['x', 'Too high', 'it squeezes the belly. The ring stays open.', 'nv']] },
      { id: 'crest', label: 'Hip crests', sev: 'critical', rows: [['x', 'Too high', 'the most common mistake. It can push the ring <b>more open</b>.', 'nv']] },
      { id: 'troch', label: 'Trochanters', sev: 'normal', rows: [['check', 'Right', 'over the <b>bony bumps on the side of the thighs</b>. Empty his pockets first. Check foot pulses and skin.', 'do']] }
    ]
  };
  D.pel = {
    name: 'Broken pelvis: what next?', cols: 4, start: 'rock',
    items: [
      { id: 'rock', label: 'Move?', icon: 'mkban', sev: 'critical', rows: [['mkban', 'Never', 'rock or squeeze the pelvis to test it. It can break the clot.', 'nv'], ['user', 'You do', 'as few rolls as possible. Lift with the team.', 'do']] },
      { id: 'foley', label: 'Foley?', icon: 'droplets', sev: 'critical', rows: [['mkban', 'Blood at the opening', '<b>no catheter.</b> The urethra may be torn. Call: contrast X-ray first. See <a href="' + FOL + '">Foley care</a>.', 'nv']] },
      { id: 'blood', label: 'Blood', icon: 'blood', sev: 'critical', rows: [['blood', 'You do', 'BP falling? Ask for the <b>massive transfusion protocol</b>. Warm the patient, watch calcium. See <a href="' + MTP + '">Massive transfusion</a>.', 'do']] },
      { id: 'stop', label: 'Stop it', icon: 'target', sev: 'critical', rows: [['target', 'Two ways', '<b>plug the artery</b> (angiography) or <b>pack the pelvis</b> (OR). Hospitals differ in which comes first.'], ['clock', 'Binder stays on', 'until the team removes it. It slows vein bleeding, <b>not arteries</b>. Ask daily: skin can die under it.', 'do']] }
    ]
  };

  /* ---------- 3) fat embolism ---------- */
  D.mfat = {
    who: '<b>Ms. R, 24, broken thigh bone.</b> Fat from the marrow leaks into the veins. Slide the hours.',
    start: 0,
    stops: [
      { from: 0, sev: 'normal', tag: 'Looks fine', spo2: 97, on: [], text: 'Keep the leg still. <b>Early fixing helps prevent it</b>: often within 24 h, once she is stable.' },
      { from: 12, sev: 'mild', tag: 'Quiet time', spo2: 96, on: [], text: 'Get a baseline now: SpO₂, RR, is she thinking clearly?' },
      { from: 24, sev: 'severe', tag: 'Lungs first', spo2: 90, on: ['lungs'], text: 'Fast breathing, low oxygen. <b>Oxygen on, call.</b> Not “just anxiety”.' },
      { from: 32, sev: 'critical', tag: 'Then the brain', spo2: 88, on: ['lungs', 'brain'], text: 'New confusion. <b>Don’t blame the opioid before you check oxygen.</b> She may need a ventilator.' },
      { from: 44, sev: 'critical', tag: 'All three', spo2: 88, on: ['lungs', 'brain', 'skin'], text: '<b>Lungs, brain, tiny red dots.</b> No proven drug: oxygen, ventilator like ARDS, BP support.' },
      { from: 76, sev: 'moderate', tag: 'Past the window', spo2: 94, on: ['lungs'], text: 'New trouble from now on: think <b>blood clot</b> or pneumonia first. Care stays the same: support.' }
    ],
    note: 'Times and SpO₂ are one example. Not everyone gets the red dots. Clot or fat? See <a href="' + PE + '">Pulmonary embolus</a>.'
  };

  /* ---------- 4) limb check ---------- */
  D.mnv = {
    ask: '<b>Mr. T, 31, broken shin, in a splint.</b> At what time do you call? Tap a time.',
    times: ['08:00', '10:00', '12:00'], right: 1,
    rows: [
      { icon: 'warn', label: 'Pain', how: 'bend his toes gently for him. <b>Pain on stretch, or more pain after the drug, is the early alarm.</b>', cells: [['4, at rest', 0], ['9, worse on stretch', 2], ['10', 2]] },
      { icon: 'hand', label: 'Skin', how: 'color and warmth. Compare with the good leg.', cells: [['pink, warm', 0], ['pink, warm', 0], ['pale, cool', 2]] },
      { icon: 'pulse', label: 'Pulse', how: 'top of the foot and inner ankle, refill in 2 seconds or less. <b>A good pulse does not clear him.</b>', cells: [['strong', 0], ['strong', 0], ['weak', 2]] },
      { icon: 'mkwave', label: 'Feeling', how: 'touch between the big toe and the second toe.', cells: [['normal', 0], ['tingling', 1], ['numb', 2]] },
      { icon: 'walk', label: 'Moves', how: 'toes up, toes down.', cells: [['yes', 0], ['yes, hurts', 1], ['no', 2]] }
    ],
    fb: [
      '<b>08:00 is your baseline.</b> All fine. Chart it, repeat often: hourly at first in many units.',
      '<b>Yes, now.</b> Pain on stretch and tingling, with a good pulse. <b>Call the surgeon. Loosen everything. Leg at heart level, not higher.</b> NPO.',
      '<b>Late. Call the surgeon right now.</b> Loosen everything, leg at heart level, NPO. Numb, weak, pulse fading: muscle is dying. The alarm was at 10:00.'
    ]
  };

  /* ---------- 5) care ---------- */
  D.care = {
    name: 'What do you want to know?', cols: 3, start: 'open',
    items: [
      { id: 'open', label: 'Open break', icon: 'mkopen', sev: 'critical', rows: [['clock', 'Clock', '<b>IV antibiotic within 1 hour.</b> Tetanus shot up to date? See <a href="' + WO + '">Wounds</a>.', 'do'], ['bandage', 'Cover', 'moist sterile gauze, splint. Don’t push bone back in.', 'do']] },
      { id: 'clot', label: 'Clots', icon: 'clot', sev: 'severe', rows: [['syringe', 'Blood thinner', 'ask every day: can it start? Often within 24 h once bleeding is under control. Drug per order.', 'do'], ['legs', 'Sleeve', 'on the good leg. Not on the broken one unless ordered.']] },
      { id: 'pain', label: 'Pain, block', icon: 'syringe', sev: 'moderate', rows: [['check', 'Good', 'a nerve block means less opioid and less confusion risk.'], ['warn', 'But', 'it can <b>quiet the compartment alarm</b>. Feel for tightness often. A good pulse does not clear him. Tight leg, or new pain through a block: call.', 'do']] },
      { id: 'trac', label: 'Traction', icon: 'mkweight', sev: 'info', rows: [['check', 'Weights', '<b>hang free</b>, off the floor and bed. Rope in the wheel, knots tight.', 'do'], ['mkban', 'Never', 'lift the weights to move him. Only the provider changes them.', 'nv']] },
      { id: 'cast', label: 'Cast', icon: 'mkcast', sev: 'info', rows: [['check', 'Daily', 'raised on pillows, dry, nothing pushed inside. Toes: pink, warm, moving.', 'do'], ['warn', 'Too tight?', 'call to have it split <b>through the padding</b>. Then heart level.', 'do']] },
      { id: 'old', label: 'Hip, older', icon: 'mkcane', sev: 'severe', rows: [['clock', 'Surgery', '<b>within 24 to 48 h.</b> Ask what is holding it up. No routine traction.', 'do'], ['brain', 'Delirium', 'very common. Glasses, hearing aids, sleep, block, up the next day per order. See <a href="' + PAD + '">Delirium</a>.', 'do']] }
    ]
  };
  D.igalert = {
    title: 'Call now',
    items: [
      { icon: 'gauge', label: 'HR up, BP down', text: 'no blood in sight?', do: 'Think pelvis and thigh.' },
      { icon: 'warn', label: 'Pain on stretch, tight limb', text: 'pulse still there?', do: 'Call anyway. Heart level.' },
      { icon: 'lungs', label: 'Low SpO₂ + confusion', text: 'day 1 to 3?', do: 'Think fat embolism.' },
      { icon: 'hand', label: 'Cold foot, no pulse', text: 'after a turn or splint?', do: 'Surgeon at once.' }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Binder', plan: [TP.fx, TP.emerg],
      q: 'A patient with a broken pelvis arrives with a binder on. BP is 86/50. The nurse feels the binder over the top of the hip crests. What is the BEST action?',
      options: ['Leave it, any pressure helps', 'Take it off and raise both legs', 'Move it down, with the team’s help', 'Add a second binder around the waist'], answer: 2,
      why: 'A binder on the crests is too high. It does not close the ring and can open it more. It belongs over the greater trochanters. Move it with the team and keep blood coming.' },
    { tag: 'Fat embolism', plan: [TP.fx, TP.emerg],
      q: '30 hours after a femur fracture, a patient is restless and does not know where he is. RR is 32 and SpO₂ is 87% on room air. What should the nurse do FIRST?',
      options: ['Give oxygen and call the provider', 'Give lorazepam for the restlessness', 'Hold opioids and recheck in 1 hour', 'Look for red dots before calling'], answer: 0,
      why: 'Low oxygen and new confusion 24 to 72 hours after a long-bone break suggest fat embolism. Oxygen comes first. The red dots may come late or never, so do not wait for them.' },
    { tag: 'Limb check', plan: [TP.fx, TP.comp],
      q: 'A patient with a tibia fracture has severe pain when the nurse bends his toes. The calf is tight. The foot is warm, with a strong pulse. What does this mean?',
      options: ['Normal pain on the first day', 'A clot in a deep calf vein', 'No danger while the pulse is strong', 'Early compartment syndrome'], answer: 3,
      why: 'Pain on stretch and a tight limb come first. The pulse goes late. Call the surgeon, loosen splint and wraps, and keep the leg at heart level.' },
    { tag: 'Catheter', plan: [TP.fx],
      q: 'A man with a pelvic fracture has a few drops of blood at the tip of the penis. The team wants hourly urine output. What is the BEST response?',
      options: ['Use a smaller catheter with more gel', 'Hold the catheter and tell the provider', 'Insert it once the binder is off', 'Insert it and save the first urine'], answer: 1,
      why: 'Blood at the opening can mean a torn urethra. A catheter could finish the tear. An X-ray with contrast comes first. The binder stays on.' },
    { tag: 'Older adult', plan: [TP.fx, TP.mob],
      q: 'An 84-year-old woman with a hip fracture is stable. Her heart rate is 78 and her labs are fine. No surgery time is set. Which question helps her MOST?',
      options: ['Can we add 5 pounds of traction tonight?', 'Can she stay in bed until day 5?', 'Can surgery happen within 24 to 48 hours?', 'Can she have lorazepam for sleep?'], answer: 2,
      why: 'Early surgery is recommended for older adults, within 24 to 48 hours of admission. Routine traction does not help. Long bed rest and lorazepam raise the risk of delirium.' }
  ];

  D.refs = {
    list: [
      'American Academy of Orthopaedic Surgeons. Management of Hip Fractures in Older Adults: Evidence-Based Clinical Practice Guideline. 2021. aaos.org.',
      'Gandhi RR, et al. Optimal timing of femur fracture stabilization in polytrauma patients: a practice management guideline from the Eastern Association for the Surgery of Trauma. 2014. east.org.',
      'Eastern Association for the Surgery of Trauma. Practice management guideline: hemorrhage in pelvic fracture. 2011. east.org.',
      'NSW Agency for Clinical Innovation. Pelvic binder. Emergency care assessment and treatment. aci.health.nsw.gov.au.',
      'Ball S, Patel NK, Lewis A. The pelvic belt: a cautionary tale of pressure necrosis. Emerg Med J. 2011;28(7):603. doi:10.1136/emj.2010.102160',
      'Fat embolism. StatPearls. NCBI Bookshelf NBK499885.',
      'Estimating blood loss in trauma (Maull). medicalalgorithms.com.',
      'Foss NB, Kehlet H. Hidden blood loss after surgery for hip fracture. J Bone Joint Surg Br. 2006;88-B(8):1053-1059. doi:10.1302/0301-620X.88B8.17534',
      'Kakalecik J, et al. Relationship between perioperative regional anesthesia and the risk of missing acute compartment syndrome following tibia fractures. Anesth Analg. 2025;140(6):1290-1296. PubMed 38941266.',
      'Aspirin or low-molecular-weight heparin for thromboprophylaxis after a fracture (PREVENT CLOT). N Engl J Med. 2023. Summary: acc.org.',
      'Royal Children’s Hospital Melbourne. Clinical guidelines (nursing): skin traction. rch.org.au.',
      'American Academy of Orthopaedic Surgeons. Care of casts and splints. orthoinfo.aaos.org.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts and search extracts only; no source was read in full. Blood loss numbers are old rules of thumb, and sources differ. Guidelines disagree on packing or embolization first. Nerve blocks did not lead to more missed compartment syndrome in one study of tibia fractures, but the numbers are small. Compression sleeve, no-rocking and limb-check advice is common teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are sketches. Always follow provider orders and your trauma protocol.'
  };

  window.SHOCK_DATA = D;
})();
