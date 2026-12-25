/*
 * Musculoskeletal trauma — QUICK-format lesson (Musculoskeletal 1d). Page data for ShockUI + MskUI (assets/msk/compart.js: mkorder, mkcrush, mkboard).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. One article was opened in full text (PMC10662576, tourniquet part and its Table 2).
 *  PRIORITY   [T] Order: big bleeding, breathing, heart, limb, finger ("life before limb").
 *  CRUSH      [S] IV or IO fluid at once, before the limb is freed: 2 L first, then 1 L/h, urine goal over 100-200 mL/h (Joint Trauma System 2016, CPG 58). Isotonic saline 1,000 mL/h, no fluid with potassium (ERA field recommendations). Most important after about 4 h trapped (CDC / ACEP sheet).
 *             [S] SOURCES DIFFER: Faculty of Pre-Hospital Care, RCSEd (UK, December 2025, replaces 2003): early safe release first, individual fluid instead of aggressive fluid, no routine preventive K+ treatment. ERA: fluid before release if possible. The page: start fluid while the crew works, never delay a safe release for it.
 *             [S] Dose for calcium: live page aki-atn.html (10%, 10-30 mL per protocol, 3 g over at least 10 min).
 *             [T] K+, BP and EKG numbers in the slab picture are a made-up teaching curve: K+ = 4.2 + 0.45 per hour, a bit under half of that with fluid.
 *  TOURNIQUET [S] About 2-3 inches above the wound, not over a joint, time written down (UK military guideline; TCCC 2026 second-hand); high and tight when the wound cannot be seen (JSOM 2015).
 *             [F] Goal: change it to a dressing within 2 h, attempt still possible under 6 h, over 6 h leave it in place. Not for conversion: shock, a wound you cannot watch for rebleeding, amputation (PMC10662576).   [S] After 2 h medical personnel only (TCCC change 25-2). Over 6 h: only with close monitoring and a lab (TCCC 2026, second-hand).   [T] pain is expected, no loosening "to let it breathe".
 *  AMPUTATION [S] Rinse with saline, damp (not soaked) gauze, sealed bag, bag on ice, never directly on ice, no dry ice, no antiseptic (hospital and state protocols; ILCOR scoping review).
 *             [S] Classic limits: finger 12 h warm / 24 h cold; arm or leg 6 h warm / 12 h cold (PMC3213257). A 2024 meta-analysis (PMID 38725110) questions the finger limits: cold matters most.
 *  OPEN BONE  [S] First antibiotic within 1 h, tetanus (hospital guidelines: UAB, UTHealth, others).
 *  KNEE       [S] Up to 40% with a vessel injury; ABI 0.9 or lower very sensitive; CT angiography; pulses or ABI can be normal at first, so repeat (Merck, StatPearls).
 *  HIP        [S] Back in as soon as possible, best within 6 h: bone death of the ball. The 6 h rule is debated (StatPearls, Merck). Sciatic nerve about 10%: can't lift ankle or toes (review PMID 29331493).   [T] leg short and turned in.
 *  PINS       [S] After the first 48-72 h daily or weekly; chlorhexidine 2 mg/mL (Holmes 2005, NAON), weekly (RCN). Weak evidence, no agreed standard. Saline if chlorhexidine is not tolerated.   [T] traction: weights hang free, rope in line; signs of pin infection; never lift by the frame.
 *  NERVES     [S] OK sign = median, spread fingers = ulnar, wrist and fingers back = radial, foot up and first web space = deep peroneal, foot down = tibial (nerve exam pages).   [T] numb areas as drawn.
 * Drawings: original.  PATIENTS (fictional): game: Mr. A 29, Ms. B 61, Mr. C 45, Mr. D 23, Ms. E 38. Quiz patients have no names.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', CS = 'compartment-syndrome.html', AKI = '../renal/aki-atn.html', ABI = '../cardiovascular/vascular-disorders.html#abi';

  D.backnav = {
    back: { label: 'Musculoskeletal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Musculoskeletal', href: LIST }, { label: '1d. Musculoskeletal trauma' }],
    end: 'Done with limb trauma?',
    next: { pre: 'Next', label: 'Musculoskeletal list', href: LIST },
    endLinks: [{ label: 'Related: Compartment syndrome', href: CS, icon: 'gauge' }]
  };
  D.page = {
    title: 'Musculoskeletal trauma',
    lead: 'The ugly leg catches your eye. Look at the patient first.',
    eyebrow: 'CCRN test plan · Musculoskeletal 1d',
    format: { type: 'quick', min: 9 },
    hero: ['#0d1f35', '#274c77', '#ffb27a'],
    chips: ['Life before limb', 'Fluid never delays the lift', 'Bag on ice, not the finger'],
    sections: [
      { id: 'first', nav: 'Who first?', title: 'Life before limb', components: ['mkorder'] },
      { id: 'crush', nav: 'Crush', title: 'Crush: under the slab', components: ['mkcrush'] },
      { id: 'amp', nav: 'Amputation', title: 'Tourniquet and amputation', components: ['mkboard@amp'] },
      { id: 'joint', nav: 'Joint, pins', title: 'Out of joint, on a frame', components: ['mkboard@joint'] },
      { id: 'nerve', nav: 'Nerves', title: 'Which nerve moves what?', components: ['mkboard@nerve'] },
      { id: 'quiz', nav: 'Test', title: 'Test: 5 exam-style questions', components: ['exam', 'quiz'] }
    ]
  };
  var TP = { mt: 'Musculoskeletal trauma', cs: 'Compartment syndrome', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Musculoskeletal', icon: 'mkbone', items: ['d. ' + TP.mt] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025).'
  };

  D.mkorder = {
    cols: 1,
    prompt: '<b>Tap who you help first, then who is next.</b>',
    items: [
      { id: 'e', icon: 'hand', text: 'Ms. E, 38: finger cut off', sub: 'Bleeding stopped, finger in a cold bag.', tier: 5, why: 'It looks awful, but it is safe for now. The surgeon is called.', early: 'It catches your eye. But she is stable, and the finger is packed right.' },
      { id: 'c', icon: 'mkslab', text: 'Mr. C, 45: leg freed after 6 h', sub: 'Tall T waves, QRS getting wide.', tier: 3, why: 'K⁺ is stopping his heart. Calcium per order, now.', early: 'Close. But someone else dies even sooner.' },
      { id: 'a', icon: 'blood', text: 'Mr. A, 29: open thigh', sub: 'Blood spurts through the dressing.', tier: 1, why: 'He can bleed out in minutes. Press hard, tourniquet.', early: '' },
      { id: 'd', icon: 'legs', text: 'Mr. D, 23: knee out of joint', sub: 'Pale, cold foot, no pulse. Vitals normal.', tier: 4, why: 'The leg has hours, not days. Surgeon and scan now.', early: 'The leg is in danger. Others are in danger of dying.' },
      { id: 'b', icon: 'lungs', text: 'Ms. B, 61: broken ankle', sub: 'SpO₂ 82%, one side of the chest is silent.', tier: 2, why: 'The ankle distracts. The chest kills. Oxygen, call for decompression.', early: 'Right after the spurting blood.' }
    ],
    done: '<b>Big bleeding, breathing, heart, limb, finger.</b> The worst-looking injury is often not the worst one.'
  };

  D.mkcrush = {
    start: 6, max: 8,
    text: {
      trapDry: '<b>Looks calm. It is a trap.</b> Crushed muscle leaks K⁺ and acid, and the slab holds it back. <b>Start fluid while the crew works. Never delay a safe release for it.</b>',
      trapWet: '<b>Good. Ready for the lift.</b> Isotonic saline, often 1 L/h, per order. No K⁺ in the bag (no lactated Ringer’s). Monitor on, calcium at hand.',
      freeDry: '<b>All at once: K⁺ to the heart, blood into the leg.</b> BP can crash, the EKG can change. Call early. <b>EKG changes: IV calcium first</b>, then insulin + dextrose, per order.',
      freeWet: '<b>Softer landing, still dangerous.</b> K⁺, EKG and CK often. High urine goal per order. Feel the leg every hour: <a href="' + CS + '">compartment syndrome</a> and <a href="' + AKI + '">kidney failure</a> come next.'
    },
    note: 'Made-up numbers. In the ICU the “slab” can be a tourniquet or a long lie.'
  };

  D.amp = {
    name: 'Tourniquet and amputation', cols: 4, start: 'tq', art: 'amp',
    items: [
      { id: 'tq', label: 'Put it on', icon: 'mktq', sev: 'critical', rows: [['bolt', 'You do', '<b>2–3 inches above the wound, not on a joint.</b> Can’t see it? High and tight. Turn until bleeding stops. <b>Write the time.</b>', 'do'], ['warn', 'If it still bleeds', 'tighten, or add a second one.', 'nv']] },
      { id: 'icu', label: 'In the ICU', icon: 'clock', sev: 'severe', rows: [['clock', 'Ask', '<b>“On since when?”</b> The provider decides if a dressing can replace it, best within 2 h. <b>It stays on in shock, on an amputation, or if you can’t watch the wound.</b> It hurts: treat the pain. No blanket over it.'], ['warn', 'Never', 'loosen it “to let it breathe”. <b>Over 6 h: only the surgeon, with monitor and lab.</b> Then expect K⁺, as in crush.', 'nv']] },
      { id: 'stump', label: 'Stump', icon: 'bandage', sev: 'severe', rows: [['bolt', 'You do', 'press, rinse with saline, damp dressing, splint, raise a little. <b>Antibiotic within 1 h</b>, tetanus, X-ray, NPO.', 'do'], ['face', 'Say', '“We have your finger. It is cold and safe.” Never promise it will be put back.']] },
      { id: 'part', label: 'The part', icon: 'mkbag', sev: 'critical', rows: [['bolt', 'You do', 'rinse, <b>damp</b> gauze, sealed bag, bag on ice. Name and time on it. It travels <b>with</b> the patient.', 'do'], ['warn', 'Never', '<b>touching ice, in water, dry ice, scrubbed.</b> Warm limits, roughly: finger 12 h, arm or leg 6 h. Cold buys time.', 'nv']] }
    ]
  };

  D.joint = {
    name: 'Joint and frame', cols: 4, start: 'knee', art: 'joint',
    items: [
      { id: 'knee', label: 'Knee', icon: 'mkbone', sev: 'critical', rows: [['warn', 'Danger', '<b>the artery behind the knee.</b> Hurt in up to 4 in 10, even if the knee slipped back.'], ['bolt', 'You do', '<b>ABI now and again. 0.9 or less: call, CT angiography.</b> A pulse can fool you. See <a href="' + ABI + '">ABI</a>.', 'do']] },
      { id: 'hip', label: 'Hip', icon: 'clock', sev: 'severe', rows: [['clock', 'Danger', '<b>time.</b> The ball loses its blood. Back in fast, best within 6 h.'], ['bolt', 'You do', 'leg short, turned in? Don’t pull. Before <b>and</b> after: can the patient lift foot and toes? (sciatic nerve)', 'do']] },
      { id: 'trac', label: 'Traction', icon: 'mkweight', sev: 'mild', rows: [['bolt', 'You do', '<b>weight hangs free</b>, rope in line, knots off the pulley. Heel off the bed. Check nerves and pulse.', 'do'], ['warn', 'Never', 'lift the weight to turn or move the patient, unless ordered.', 'nv']] },
      { id: 'fix', label: 'Pins', icon: 'mkpin', sev: 'mild', rows: [['bolt', 'You do', 'clean after 48–72 h, then daily or weekly, <b>one swab per pin.</b> Often chlorhexidine 2 mg/mL: follow the order.', 'do'], ['phone', 'Call', 'pus, spreading redness, more pain, <b>loose pin.</b> Never lift the leg by the frame.', 'nv']] }
    ]
  };

  D.nerve = {
    name: 'Nerve', cols: 1, start: 'med', art: 'nerve', side: true,
    items: [
      { id: 'med', label: 'Median', icon: 'hand', sev: 'mild', rows: [['bolt', 'Ask', '<b>“Make an OK sign.”</b> Feel: tip of the index finger.', 'do']] },
      { id: 'uln', label: 'Ulnar', icon: 'hand', sev: 'mild', rows: [['bolt', 'Ask', '<b>“Spread your fingers.”</b> Feel: tip of the little finger.', 'do']] },
      { id: 'rad', label: 'Radial', icon: 'hand', sev: 'mild', rows: [['bolt', 'Ask', '<b>“Lift your wrist, thumb up.”</b> Feel: back of the hand, near the thumb.', 'do']] },
      { id: 'per', label: 'Deep peroneal', icon: 'mkfoot', sev: 'mild', rows: [['bolt', 'Ask', '<b>“Pull your foot up.”</b> Feel: between toes 1 and 2.', 'do']] },
      { id: 'tib', label: 'Tibial', icon: 'mkfoot', sev: 'mild', rows: [['bolt', 'Ask', '<b>“Push down, curl your toes.”</b> Feel: the sole.', 'do']] }
    ],
    note: 'Check before and after every splint, move and surgery.'
  };

  D.quiz = [
    { tag: 'Look away', plan: [TP.mt, TP.emerg],
      q: 'Open ankle fracture, slow bleeding. RR 34, SpO₂ 84%, no breath sounds on the left. What comes FIRST?',
      options: ['Splint and foot pulse check', 'Antibiotic and tetanus shot', 'Damp dressing on the bone', 'Oxygen, call for the chest'], answer: 3,
      why: 'The ankle distracts, the chest kills. With slow bleeding, breathing comes first. Splint, dressing and antibiotic follow within the hour.' },
    { tag: 'Crush', plan: [TP.mt, TP.emerg],
      q: 'A leg has been under a beam for 5 hours. The patient is awake, BP 122/74. The crew needs 20 more minutes to lift the beam. What should the nurse do in the meantime?',
      options: ['Wait: care starts once the leg is free', 'Start isotonic IV fluid and the monitor', 'Start lactated Ringer’s with extra potassium', 'Give furosemide to protect the kidney'], answer: 1,
      why: 'After the lift, K⁺ and acid reach the heart and the BP can fall. Fluid during the wait softens this, but it never delays a safe release. No potassium in the bag, and no water pill in a patient who is about to lose volume.' },
    { tag: 'The part', plan: [TP.mt],
      q: 'A helper brings a cut-off thumb in a cup of ice water. What should the nurse do?',
      options: ['Take it out, damp gauze, sealed bag, bag on ice', 'Leave it: colder is always better for the thumb', 'Scrub it with an antiseptic, then dry it well', 'Put it on dry ice until the surgeon comes'], answer: 0,
      why: 'Water and direct ice damage the tissue. Damp gauze, a sealed bag, and the bag on ice keep it cold and dry. Dry ice freezes it, and scrubbing destroys small vessels.' },
    { tag: 'Tourniquet', plan: [TP.mt, TP.emerg],
      q: 'A patient comes to the ICU with a thigh tourniquet. The tag says it has been on for 7 hours. BP 98/60. What is the BEST action?',
      options: ['Loosen it for 5 minutes each hour', 'Take it off slowly and watch the wound', 'Leave it on and call the surgeon now', 'Cover it with a blanket to keep the leg warm'], answer: 2,
      why: 'After more than 6 hours, release can send K⁺ and acid to the heart. It comes off only with the surgeon, a monitor and a lab ready. Loosening now and then causes bleeding, and a covered tourniquet gets forgotten.' },
    { tag: 'Knee', plan: [TP.mt, TP.cs],
      q: 'A dislocated knee was put back in place an hour ago. The foot is warm with a weak pulse. The ABI is 0.8. What should the nurse do?',
      options: ['Call now and expect CT angiography', 'Repeat the ABI at the next shift change', 'Raise the leg and put ice on the knee', 'Chart that the pulse is present'], answer: 0,
      why: 'An ABI of 0.9 or less after a knee dislocation points to an injured artery behind the knee. A warm foot and a pulse do not rule it out. Over 0.9 you still repeat the checks.' }
  ];

  D.refs = {
    list: [
      'Joint Trauma System. Crush syndrome under prolonged field care. Clinical practice guideline CPG ID 58. December 28, 2016. jts.health.mil',
      'European Renal Association. Recommendations for the management of crush victims in mass disasters: short field version. era-online.org',
      'Faculty of Pre-Hospital Care, Royal College of Surgeons of Edinburgh. Consensus statement on the pre-hospital management of suspected crush injury. December 2025. fphc.rcsed.ac.uk',
      'Centers for Disease Control and Prevention; American College of Emergency Physicians. Crush injury and crush syndrome: blast injury fact sheet. acep.org',
      'UK Ministry of Defence. Clinical guidelines for operations: Tourniquet use. cgo.mod.uk',
      'Holcomb JB, Dorlac WC, Drew BG, et al. Rethinking limb tourniquet conversion in the prehospital environment. J Trauma Acute Care Surg. 2023;95(6):e54. PMCID PMC10662576.',
      'Standardizing tourniquet reassessment and conversion across TCCC tiers: TCCC guidelines proposed change 25-2. PubMed 41818038.',
      'International Liaison Committee on Resuscitation. Preservation of traumatic complete amputated or avulsed body parts in the prehospital setting (FA 7391): scoping review. costr.ilcor.org',
      'Upper extremity and digital replantation. PMCID PMC3213257.',
      'Amputated digit replantations: critical digit ischemia timing, temperature, and other predictors of survival. Ann Plast Surg. 2024. PMID 38725110.',
      'Knee (tibiofemoral) dislocations; Hip dislocations. Merck Manual Professional Version. merckmanuals.com',
      'Hip dislocations in the emergency department: a review of reduction techniques. PMID 29331493.',
      'Holmes SB, Brown SJ. Skeletal pin site care: National Association of Orthopaedic Nurses guidelines for orthopaedic nursing. Orthop Nurs. 2005.',
      'Royal College of Nursing. Guidance on pin site care. rcn.org.uk',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: excerpts and search summaries (December 2026). Only the tourniquet article PMC10662576 was opened in full text. The 2026 tourniquet rules were seen only in second-hand summaries. Sources differ on fluid before release: older guidance gives about 1 L/h early, the 2025 UK consensus puts early release first and uses less fluid. They also differ on: the urine goal after a crush (over 100–200 or 200–300 mL/h), pin care (daily or weekly, no agreed standard), the 6-hour rule for a hip, and how long a finger survives (cold matters more than the clock). Usual teaching without a source opened: the order of the five patients, traction rules, stump care, signs of pin infection, and the numb areas as drawn. The crush numbers are a teaching sketch. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders and your hospital’s protocols.'
  };
  window.SHOCK_DATA = D;
})();
