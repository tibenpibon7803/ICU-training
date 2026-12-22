/*
 * Muscular deconditioning — QUICK-format lesson (Musculoskeletal, test plan I.D.1c). Page data for ShockUI + MskUI (assets/msk/bones.js: mdays, mmrc, msafe,
 * mladder, mteam) + IntegUI (assets/integ/pressure.js: igpick).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. NO source was read in full:
 * the free full-text site asked for a robot check, so reading stopped there; publisher sites were not reachable.
 *  [S] Muscle: about 2% a day in the first ICU week (thickness 1.75%, area 2.10%): Fazzini 2023, 52 studies, 3,251 patients; same as nutrition-data.js. Page: 100 - 2 x day, so 86% at day 7.
 *      After day 7, and all three ability bars: TEACHING SKETCH.
 *  [S] MRC sum score: 6 movements on both sides, 0-5 each, total 0-60; under 48 = ICU-acquired weakness, under 36 = severe; needs an awake patient who follows commands; cannot tell nerve from muscle:
 *      Hermans 2012 (PubMed 22190301), Hermans and Van den Berghe 2015. Grade wording is our own.
 *  [S] CIP: more distal, feeling reduced, CK near normal. CIM: more proximal, feeling normal, CK normal or a little high. They often come together: review tables (PMC8083206; Crit Care 2023), StatPearls.
 *  [S] Face usually spared, even both sides; GBS: reflexes lost, face and BP/HR swings; myasthenia: droopy lids, double vision: PMC4592111.   [T] GBS starts before the ICU and climbs; myasthenia worse with use; high CSF protein (not shown).
 *  [S] Risks: illness severity, organ failure, immobility, sedation, high glucose (Vanhorebeek 2020); steroids and paralytics unclear (Hermans 2015) or raising risk (Wang 2020).
 *  [S] Safe-to-move limits: FiO2 under 0.6, SpO2 over 90%, RR under 30, breathing tube is no barrier; NO agreement on pressor dose; red = high risk, ask a senior: Hodgson 2014 (abstract and extracts, table NOT seen).
 *      PEEP under 10: safety table in PMC7714600. MAP under 65 = hold: ICU series, VUMC protocol (another table uses 60). Uncontrolled ICP, unstable fracture = no: review.
 *      [T] ICP limit 22 (common treatment threshold), active bleeding, pressor going up. The page's simple rule (any red = red, any yellow = yellow) is OURS.
 *  [S] Norepinephrine: one German hospital, 842 patients moved on it; suggested up to 0.20 mcg/kg/min out of bed, 0.33 in bed: Lindholz 2022.
 *  [S] Stop: SpO2 under 88%, RR over 40, HR over 130 or under 40, fighting the vent: J-ReCIP 2023 table and Japanese expert consensus. Other units use HR 150.
 *      BP: that table stops at SBP under 90 or over 180, and an extract of it reads MAP under 60. Page uses MAP under 65, the same line as the safe-to-move screen: OUR choice. [T] dizzy = stop.
 *  [S] Femoral lines: small studies had no catheter problems when patients sat or walked with one (search extracts: a 30-patient case series, scholars.houstonmethodist.org; Wang 2014, PMC4262200), but rules on hip bending differ. Page: ask first, no angle given.
 *  Strength tool: the alert for right and left not matching (2 points in one movement, or 3 in total) is a TEACHING CHOICE. ICU weakness is even on both sides: PMC4592111.
 *  [S] TEAM (N Engl J Med 2022), 750 patients: 20.8 vs 8.8 min a day; days alive and out of hospital at 180 days no different; adverse events 34/371 = 9.2% vs 15/370 = 4.1%.
 *  [S] 2025 guideline update suggests more mobilization than usual care: Lewis 2025, same as pad-data.js.
 *  [S] Bed rest: fainting, faster heart, clots, bone loss, stiff joints: Dittmer and Teasell 1993, NASA review.   [T] lungs, bowel, skin (skin also on the pressure injury page).
 *  [S] PICS: body, thinking, mood; family too (PICS-F).   [T] family tasks, team and line lists on the ladder.
 * PATIENTS (fictional): Ms. K 61, Mr. D 70, Ms. L 55, Mr. P 28, Mr. O 49. Values are checked by script against the rule in bones.js.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', PAD = '../skills/sedation-pain-delirium.html', NUT = '../gastrointestinal/malnutrition.html', SK = '../skills/skin-pressure-injury.html', PE = '../pulmonary/pulmonary-embolus.html#prevent', FALL = '../skills/restraints-safety.html#falls';

  D.backnav = {
    back: { label: 'Musculoskeletal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Musculoskeletal', href: LIST }, { label: '1c. Muscular deconditioning' }],
    end: 'Done with muscular deconditioning?',
    next: { pre: 'Next', label: 'Musculoskeletal trauma', href: 'musculoskeletal-trauma.html' },
    endLinks: [{ label: 'Skill: Sedation, pain, delirium', href: PAD, icon: 'brain' }]
  };

  D.page = {
    title: 'Muscular deconditioning',
    lead: 'Every day in bed costs muscle. How weak is this patient, and is it safe to move today?',
    eyebrow: 'CCRN test plan · Musculoskeletal 1c',
    format: { type: 'quick', min: 9 },
    hero: ['#141a3a', '#3b4a8c', '#8fe0c0'],
    chips: ['About 2% of muscle a day', 'Under 48 of 60 = weak', 'A tube is no reason to stay in bed'],
    sections: [
      { id: 'days', nav: 'Days in bed', title: 'Key picture: days in bed', components: ['mdays'] },
      { id: 'weak', nav: 'How weak?', title: 'How weak? Score it', components: ['mmrc', 'igpick@tell'] },
      { id: 'safe', nav: 'Safe to move?', title: 'Safe to get out of bed?', components: ['msafe'] },
      { id: 'steps', nav: 'Steps up', title: 'Seven steps up', components: ['mladder', 'mteam'] },
      { id: 'harm', nav: 'Bed rest harms', title: 'What else bed rest does', components: ['igpick@harm'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { md: 'Muscular deconditioning', mob: 'early mobility' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Musculoskeletal', icon: 'mkmuscle', items: ['c. ' + TP.md] }, { label: 'Nursing actions', icon: 'check', items: [TP.mob] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) days ---------- */
  D.mdays = {
    start: 7,
    stops: [
      { to: 0, sev: 'normal', tag: 'He walked in', stand: 95, cough: 95, breathe: 60, text: 'Ask the family today: how did he walk, climb stairs, wash? That is the goal.' },
      { to: 2, sev: 'mild', tag: 'It starts now', stand: 75, cough: 80, breathe: 58, text: 'Loss begins in the first days. Lighten sedation, move his joints, plan protein.' },
      { to: 7, sev: 'severe', tag: 'The fast week', stand: 45, cough: 55, breathe: 45, text: '<b>About 2% of thigh muscle gone each day.</b> More with several failing organs.' },
      { to: 14, sev: 'critical', tag: 'Risk of ICU-acquired weakness', stand: 15, cough: 30, breathe: 25, text: 'The breathing muscles shrink too. <b>Harder to get off the ventilator</b>, longer rehab.' }
    ],
    note: 'Muscle numbers are for week 1. The bars and week 2 are a sketch. Feeding matters too: see <a href="' + NUT + '">Malnutrition</a>.'
  };

  /* ---------- 2) weakness ---------- */
  D.mmrc = {
    moves: [{ label: 'Shoulder', how: 'arm out to the side' }, { label: 'Elbow', how: 'bend it' }, { label: 'Wrist', how: 'lift the hand back' }, { label: 'Hip', how: 'lift the thigh' }, { label: 'Knee', how: 'straighten it' }, { label: 'Ankle', how: 'pull the foot up' }],
    grades: ['nothing moves', 'a flicker, no movement', 'moves only when the limb is supported', 'lifts against gravity, no more', 'lifts and pushes back a little', 'full strength'],
    bands: [
      { under: 36, sev: 'critical', text: '<b>Severe weakness.</b> Check cough, swallow and breathing. Tell the team today.' },
      { under: 48, sev: 'severe', text: '<b>Under 48 = ICU-acquired weakness</b>, if nothing else explains it.' },
      { under: 61, sev: 'normal', text: '<b>48 or more.</b> Keep it that way: move every day.' }
    ],
    side: { sev: 'critical', text: '<b>Right and left do not match.</b> This does not fit ICU weakness. New, or not sure? Think stroke, call now.' },
    presets: [{ label: 'Patient, day 12', v: [3, 4, 4, 3, 3, 3] }, { label: 'Nurse, day 0', v: [5, 5, 5, 5, 5, 5] }],
    note: 'Only works if he is <b>awake and follows commands</b>. One side weaker, or sudden? Think stroke, call now.'
  };
  D.tell = {
    name: 'Why is he weak?', cols: 3, start: 'risk',
    items: [
      { id: 'risk', label: 'Who gets it', icon: 'warn', sev: 'severe', rows: [['virus', 'Risks', '<b>sepsis, failing organs, long deep sedation, no movement, high glucose.</b> Paralytics and steroids: studies disagree.'], ['bolt', 'You do', 'light sedation, glucose per protocol, daily “do we still need the paralytic?”', 'do']] },
      { id: 'cip', label: 'Nerve (CIP)', icon: 'mkwave', sev: 'moderate', rows: [['eye', 'See', 'feet and hands worse. <b>Feeling is dull.</b> Reflexes often weak. CK near normal.'], ['info', 'Know', 'critical illness polyneuropathy. Slower to recover.']] },
      { id: 'cim', label: 'Muscle (CIM)', icon: 'mkmuscle', sev: 'moderate', rows: [['eye', 'See', 'hips and shoulders worse. <b>Feeling is normal.</b> CK normal or a bit high.'], ['info', 'Know', 'critical illness myopathy. Many patients have both.']] },
      { id: 'gbs', label: 'Guillain-Barré', icon: 'spine', sev: 'critical', rows: [['eye', 'Differs', 'weak <b>before</b> the ICU, climbs from the legs, reflexes gone, face may droop, BP and HR swing.'], ['bolt', 'You do', 'watch breathing and rhythm. Tell the team.', 'do']] },
      { id: 'mg', label: 'Myasthenia', icon: 'eye', sev: 'critical', rows: [['eye', 'Differs', '<b>droopy lids, double vision,</b> weaker with use, better with rest. Feeling normal.'], ['bolt', 'You do', 'check swallow and breathing. Ask pharmacy about unsafe drugs.', 'do']] },
      { id: 'icu', label: 'Quick rule', icon: 'check', sev: 'info', rows: [['face', 'ICU weakness', 'both sides the same, started <b>in</b> the ICU, and <b>the face usually still moves</b>.'], ['mkban', 'If not', 'it is not “just weak”. Call.', 'nv']] }
    ]
  };

  /* ---------- 3) safe to move ---------- */
  D.msafe = {
    cases: [
      { who: 'Ms. K, 61, pneumonia', clue: 'Day 3, breathing tube in. Awake, squeezes your hand.', v: { fio2: 0.4, peep: 5, spo2: 95, rr: 22, map: 78, press: 'none' }, a: 'g', why: 'The tube is no reason to stay in bed.', act: 'edge of the bed today, with the team. One person holds the tube.', no: 'Check each box. Is any number outside its limit?' },
      { who: 'Mr. D, 70, septic shock', clue: 'Day 2. Norepinephrine 0.08 mcg/kg/min, same dose for 12 hours. Awake.', v: { fio2: 0.5, peep: 8, spo2: 94, rr: 24, map: 68, press: 'low' }, a: 'y', why: 'Experts could not agree on a pressor limit. One hospital’s data suggest up to 0.2 out of bed.', act: 'ask the provider. Go slowly, watch MAP at every step.', no: 'The numbers look good. But what keeps his MAP up?' },
      { who: 'Ms. L, 55, stomach bleed', clue: 'Black stool, second unit of red cells is running.', v: { fio2: 0.3, peep: 5, spo2: 97, rr: 20, map: 60, press: 'up', bleed: true }, a: 'r', why: 'She bleeds, MAP is low, the pressor goes up.', act: 'treat the bleeding. Turn her gently, look again tomorrow.', no: 'Is she stable? Look at MAP and bleeding.' },
      { who: 'Mr. P, 28, head injury', clue: 'ICP jumps when he is turned.', v: { fio2: 0.35, peep: 5, spo2: 98, rr: 16, map: 88, press: 'none', icp: 27 }, a: 'r', why: 'Lungs and BP are fine, but ICP is not under control.', act: 'head up and straight, quiet care, ask the neuro team when to start.', no: 'One box can stop everything. Which one is too high?' },
      { who: 'Mr. O, 49, ARDS', clue: 'Day 6, getting better. Awake and calm.', v: { fio2: 0.5, peep: 12, spo2: 93, rr: 26, map: 80, press: 'none' }, a: 'y', why: 'PEEP is still high. If the circuit comes apart, the lungs collapse fast.', act: 'exercise in bed now. Ask the provider and RT before the edge of the bed.', no: 'Nothing is dangerous, but one box is over its limit.' }
    ],
    end: '<b>Green: go. Yellow: ask, start small. Red: fix that first.</b> Bed exercises are often still possible. Check again every day.',
    note: 'A teaching screen built from published summaries, not the full table. <b>Your unit’s own screen decides.</b> Unstable spine or pelvis, or a leg break not fixed yet: also not now, ask first.'
  };

  /* ---------- 4) ladder + trial ---------- */
  var STOP = '<b>SpO₂ under 88%, HR over 130, RR over 40, MAP under 65</b>, dizzy, new rhythm, gray, or he says stop.';
  D.mladder = {
    start: 2,
    items: [
      { label: 'You move his joints', team: '1 nurse. Family can learn it.', lines: 'free the line on that side first.', stop: 'pain, a rise in ICP, or a broken or swollen limb: ask first.' },
      { label: 'Sitting up in bed', team: '1 to 2 people.', lines: 'check tube depth after moving. Level the transducer again.', stop: 'MAP falls and stays low. Lay him back.' },
      { label: 'Edge of the bed', team: '2 to 3: one in front, one on the tube.', lines: '<b>femoral line or sheath? Ask before you bend the hip.</b> All lines to the ventilator side, with slack.', stop: STOP },
      { label: 'Standing', team: '2 to 3, gait belt or lift.', lines: 'femoral line or sheath? Ask again before standing.', stop: 'knees buckle or he goes dizzy: sit him down now.' },
      { label: 'Chair', team: '2 to 3, or a lift.', lines: 'Foley and drains below the site, not on the floor. Call light in hand.', stop: 'tired. Plan the way back: often within 1 to 2 hours.' },
      { label: 'Marching in place', team: '2, chair right behind.', lines: 'cap what can be capped, per policy.', stop: STOP },
      { label: 'Walking on a ventilator', team: '3 to 4: RT on the vent, PT, nurse, one with a chair.', lines: 'portable vent, <b>full oxygen tank, bag-mask with you</b>.', stop: STOP }
    ],
    note: 'Stop limits differ between units. First walk and falls: see <a href="' + FALL + '">Falls</a>.'
  };
  D.mteam = {
    title: 'Is more always better? No.',
    names: ['Usual', 'Extra'],
    bars: [{ label: 'Active minutes a day', unit: '', max: 24, a: 8.8, b: 20.8 }, { label: 'Bad events: rhythm, BP, oxygen', unit: '%', max: 12, a: 4.1, b: 9.2 }],
    same: '<b>TEAM trial, 2022, 750 ventilated patients:</b> days alive and out of the hospital were <b>no different</b>.',
    text: '<b>Still move him every day.</b> Usual care here already had movement, and the 2025 guideline still suggests moving more. Fit the dose to the patient.'
  };

  /* ---------- 5) other harms ---------- */
  D.harm = {
    name: 'Bed rest harms', cols: 4, start: 'bp',
    items: [
      { id: 'bp', label: 'Faints', icon: 'gauge', sev: 'severe', rows: [['warn', 'Why', 'less blood volume, slow reflexes.'], ['bolt', 'You do', 'sit first, wait, check BP, then stand.', 'do']] },
      { id: 'clot', label: 'Clots', icon: 'clot', sev: 'critical', rows: [['warn', 'Why', 'the calf pump is off.'], ['bolt', 'You do', 'blood thinner on time, sleeves really on. See <a href="' + PE + '">PE prevention</a>.', 'do']] },
      { id: 'lung', label: 'Lungs', icon: 'lungs', sev: 'severe', rows: [['warn', 'Why', 'the bases collapse, mucus stays.'], ['bolt', 'You do', 'head up, deep breaths, cough, chair.', 'do']] },
      { id: 'skin', label: 'Skin', icon: 'bandage', sev: 'severe', rows: [['warn', 'Why', 'pressure on tailbone and heels.'], ['bolt', 'You do', 'turn, float heels, cushion in the chair. See <a href="' + SK + '">Skin</a>.', 'do']] },
      { id: 'bone', label: 'Bone, joints', icon: 'mkbone', sev: 'moderate', rows: [['warn', 'Why', 'bone thins, joints stiffen, feet drop.'], ['bolt', 'You do', 'move every joint daily, feet at a right angle.', 'do']] },
      { id: 'gut', label: 'Bowel', icon: 'belly', sev: 'moderate', rows: [['warn', 'Why', 'slow gut, more with opioids.'], ['bolt', 'You do', 'track stools, bowel plan per order, commode.', 'do']] },
      { id: 'pics', label: 'After ICU', icon: 'brain', sev: 'info', rows: [['info', 'PICS', 'weak body, foggy thinking, low mood, for months. Families can get it too.'], ['bolt', 'You do', 'an ICU diary, a rehab plan, tell them it is common.', 'do']] },
      { id: 'fam', label: 'Family', icon: 'user', sev: 'info', rows: [['user', 'They can', 'cheer, count steps, hold a hand, do taught joint exercises, bring <b>shoes, glasses, hearing aids</b>.'], ['mkban', 'Not alone', 'no standing him up without staff.', 'nv']] }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Score', plan: [TP.md],
      q: 'On day 11 a patient follows commands. All six arm movements score 4. All six leg movements score 3. What does this total mean?',
      options: ['30: severe weakness of the legs only', '42: ICU-acquired weakness is likely', '48: normal for a long stay', '54: he can walk without help'], answer: 1,
      why: '6 × 4 = 24 and 6 × 3 = 18. Together 42 of 60. Under 48 fits ICU-acquired weakness, if nothing else explains it.' },
    { tag: 'Safe to move', plan: [TP.md, TP.mob],
      q: 'A patient has a breathing tube. FiO₂ 0.4, PEEP 5, SpO₂ 96%, RR 20, MAP 76, no pressor, awake and calm. What is the BEST plan?',
      options: ['Bed rest until the tube is out', 'Joint exercises by the nurse only', 'Deep sedation so the tube stays safe', 'Edge of the bed with the team today'], answer: 3,
      why: 'All numbers are inside the usual safe limits. A breathing tube by itself is not a reason to stay in bed. One person guards the tube.' },
    { tag: 'Stop sign', plan: [TP.md, TP.mob],
      q: 'A ventilated patient stands for the first time. SpO₂ falls to 85%, HR is 138, and he looks frightened. What should the nurse do FIRST?',
      options: ['Sit him down and check the tube and oxygen', 'Urge him on for one more minute', 'Walk him quickly to the chair by the door', 'Give a sedative while he stands'], answer: 0,
      why: 'SpO₂ under 88% and HR over 130 are stop signs. Sit him down, then look at the tube, circuit and oxygen. Try again later with a smaller step.' },
    { tag: 'Not just weak', plan: [TP.md],
      q: 'Which finding does NOT fit ICU-acquired weakness and needs a call right away?',
      options: ['Both legs are equally weak', 'He cannot lift his arms off the bed', 'His right arm and face droop since noon', 'He is weak after 9 days of sepsis'], answer: 2,
      why: 'ICU-acquired weakness is the same on both sides and usually spares the face. Sudden weakness on one side means stroke until proven otherwise.' },
    { tag: 'TEAM trial', plan: [TP.md, TP.mob],
      q: 'A new nurse says: “The big trial showed that early movement does not work, so we can skip it.” What is the BEST answer?',
      options: ['Right, bed rest is the safer choice for now', 'It tested extra activity, not bed rest', 'More minutes always mean faster recovery', 'It left out patients on a ventilator'], answer: 1,
      why: 'The trial compared more movement with usual movement, not with bed rest. Extra minutes did not add days out of the hospital and brought more events. Move daily, at a dose the patient can handle.' }
  ];

  D.refs = {
    list: [
      'Hodgson CL, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18:658. PMCID PMC4301888.',
      'TEAM Study Investigators. Early active mobilization during mechanical ventilation in the ICU. N Engl J Med. 2022;387:1747-1758. doi:10.1056/NEJMoa2209083',
      'Fazzini B, et al. The rate and assessment of muscle wasting during critical illness: a systematic review and meta-analysis. Crit Care. 2023. doi:10.1186/s13054-022-04253-0',
      'Vanhorebeek I, Latronico N, Van den Berghe G. ICU-acquired weakness. Intensive Care Med. 2020. doi:10.1007/s00134-020-05944-4',
      'Hermans G, Van den Berghe G. Clinical review: intensive care unit acquired weakness. Crit Care. 2015. doi:10.1186/s13054-015-0993-7',
      'Interobserver agreement of Medical Research Council sum-score and handgrip strength in the intensive care unit. Muscle Nerve. 2012. PubMed 22190301.',
      'Critical illness weakness, polyneuropathy and myopathy: diagnosis, treatment, and long-term outcomes. Crit Care. 2023. doi:10.1186/s13054-023-04676-3',
      'A guided approach to diagnose severe muscle weakness in the intensive care unit. PMCID PMC4592111.',
      'Lindholz M, et al. Mobilisation of critically ill patients receiving norepinephrine: a retrospective cohort study. Crit Care. 2022;26:362. doi:10.1186/s13054-022-04245-0',
      'Wang, et al. Early mobilization on continuous renal replacement therapy is safe and may improve filter life. Crit Care. 2014;18:R161. doi:10.1186/cc14001',
      'Unoki T, et al. Japanese clinical practice guidelines for rehabilitation in critically ill patients 2023 (J-ReCIP 2023). J Intensive Care. 2023;11:47. doi:10.1186/s40560-023-00697-w',
      'Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727. doi:10.1097/CCM.0000000000006574',
      'Dittmer DK, Teasell R. Complications of immobilization and bed rest. Part 1: musculoskeletal and cardiovascular complications. Can Fam Physician. 1993. PubMed 8324411.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts and search extracts only; no source was read in full, and the color table of the 2014 consensus was not seen. FiO₂, SpO₂ and breathing rate come from its summary; PEEP and MAP limits from other protocols; ICP, bleeding and the “any red = red” rule are ours. The MAP stop limit and the right-left alert on the strength score are ours too. Units differ (MAP 60 or 65, SpO₂ 88 or 90, femoral lines). The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are sketches. Always follow provider orders and your unit’s mobility protocol.'
  };

  window.SHOCK_DATA = D;
})();
