/*
 * Pressure injury — QUICK-format lesson (Integumentary 5d, test plan I.C.5d). Page data for ShockUI + IntegUI (assets/integ/pressure.js: igpress,
 * igpick, igstrip, iggame). Staging practice, Braden and turning steps live in modules/skills/skin-pressure-injury.html; numbers here match that page.
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. No source was read in full:
 * the free full-text site asked for a robot check, so reading stopped there; the guideline and government sites were not reachable.
 *  [S] Same as the skill page (skin-data.js): stages 2016, kept in the 2026 guideline; turn every 2 or 3 h; 30 degree side tilt; HOB 30 or lower for skin, 30-45 on the vent with
 *      tube feeding per order; deep tissue injury shows after about 48 h (24-72 h); foam on sacrum and heels; Braden 18 or less = at risk; pressors not in the score [T].
 *  [S] Deep injuries start near the bone (bottom-up), shallow ones at the skin surface (top-down): AAPM&R Knowledge NOW (review extract); skin-data.js.
 *  [T] The HOB picture and its two bars are our own sketch, not measurements.
 *  [S] Pressors and MAP under 60 linked with injuries in 306 ICU patients: Cox and Roche 2015.
 *  [S] Prone: large rise in device-related injury in ICU patients: meta-analysis 2023 (PubMed 37352180). Device injuries 4.0% and other injuries 2.7% of 7,343 ICU stays: Fulbrook 2025 (not shown as numbers).
 *  [S] Low albumin and prealbumin follow inflammation; not nutrition markers: ASPEN paper (PubMed 33125793).
 *  [S] Osteomyelitis: bone biopsy is the reference test; exam and scans alone miss or overcall it: systematic review (PMC7517666).
 *  [S] US hospital harm measure (CMS826): counts new stage 2, 3, 4 and unstageable injuries found more than 24 h after arrival, and deep tissue injury found more than 72 h after.
 *  [S] CMS list of hospital-acquired conditions: stage 3 and 4, no extra payment if not present on admission. Stage 3, 4, unstageable after admission = serious reportable event (NQF 2011;
 *      state guide). Rules change and differ by state: the page says "ask your quality team".
 *  [S] NDNQI: unit surveys, about every 3 months, same definitions (AHRQ toolkit). NDNQI's own manual was not seen.
 * PATIENTS (fictional): quiz: HOB 45, albumin 1.9.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', SK = '../skills/skin-pressure-injury.html', PR = '../skills/proning.html';

  D.backnav = {
    back: { label: 'Integumentary', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Integumentary', href: LIST }, { label: '5d. Pressure injury' }],
    end: 'Done with pressure injury?',
    next: { pre: 'Next', label: 'Skin failure', href: 'skin-failure.html' },
    endLinks: [{ label: 'Skill: Skin check and staging', href: SK, icon: 'search' }]
  };

  D.page = {
    title: 'Pressure injury',
    lead: 'The worst ones start deep, at the bone. You see them late. What is squeezing this patient?',
    eyebrow: 'CCRN test plan · Integumentary 5d',
    format: { type: 'quick', min: 8 },
    hero: ['#2a1020', '#7a3350', '#f0a0b8'],
    chips: ['Deep ones start at the bone', 'Look under devices', 'Chart it by 24 h'],
    sections: [
      { id: 'squeeze', nav: 'The squeeze', title: 'Key picture: the squeeze', components: ['igpress'] },
      { id: 'risk', nav: 'ICU risk', title: 'Why ICU skin breaks', components: ['igpick@risk'] },
      { id: 'bundle', nav: 'Prevent', title: 'The bundle', components: ['igpick@bundle'] },
      { id: 'stage', nav: 'Stages', title: 'Stages, and what can follow', components: ['igstrip', 'igpick@after'] },
      { id: 'game', nav: 'What is it?', title: 'Pressure, or something else?', components: ['iggame'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { pi: 'Pressure injury', prev: 'pressure injury prevention', dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Integumentary', icon: 'hand', items: ['d. ' + TP.pi] }, { label: 'Nursing actions', icon: 'check', items: [TP.prev, TP.dev] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) squeeze ---------- */
  D.igpress = {
    start: 45,
    zones: [
      { max: 25, sev: 'mild', text: '<b>Little sliding.</b> Best for skin, but on a vent with tube feeding this is too low: aspiration.' },
      { max: 30, sev: 'normal', text: '<b>30°: the usual meeting point</b> for lungs and skin.' },
      { max: 45, sev: 'severe', text: '<b>Fine if ordered, but the bone slides and the skin stays stuck.</b> Vessels stretch shut. Knees up first, foam on, lift, don’t drag.' },
      { max: 90, sev: 'critical', text: '<b>Heavy sliding on the tailbone.</b> Short times only: a meal, or hard breathing. Breathing comes before skin.' }
    ],
    wet: '<b>Wet skin</b> sticks and tears: clean, dry, barrier cream.',
    flow: '<b>Low flow:</b> even normal pressure can now kill tissue. Move this patient more often, in small steps.',
    both: '<b>Wet and low flow:</b> the worst mix. Small, frequent moves, dry skin, treat the shock.',
    note: 'The dark area starts deep. You may see it only <b>about 2 days later</b>. A teaching sketch, not measurements.'
  };

  /* ---------- 2) risk ---------- */
  D.risk = {
    name: 'What does this patient have?', cols: 3, start: 'pres',
    items: [
      { id: 'pres', label: 'Pressors', icon: 'syringe', sev: 'critical', rows: [['warn', 'Why', 'skin gives up its blood. <b>MAP under 60 on pressors</b> was linked with injuries.'], ['bolt', 'You do', '“too unstable to turn”? Try 5–10°, slowly, wait 5–10 minutes. <b>The Braden score does not count pressors.</b>', 'do']] },
      { id: 'vent', label: 'Ventilator', icon: 'lungs', sev: 'severe', rows: [['warn', 'Why', 'head up, sedated, can’t say “it hurts”, tube on the lip.'], ['bolt', 'You do', 'you are his nerves: move him, move the tube, lighten sedation per protocol.', 'do']] },
      { id: 'prone', label: 'Prone', icon: 'igprone', sev: 'severe', rows: [['warn', 'Why', 'face, chest, knees and toes carry the weight. Every tube is a hard spot.'], ['bolt', 'You do', 'pad before the turn, small head moves on schedule. See <a href="' + PR + '">Proning</a>.', 'do']] },
      { id: 'dev', label: 'Devices', icon: 'igcollar', sev: 'severe', rows: [['eye', 'Where', 'oxygen tube on the ear, BiPAP on the nose, collar, probe, catheter, boots.'], ['bolt', 'You do', '<b>lift it and look under it</b> each shift, or as policy says. Pad, move, or remove.', 'do']] },
      { id: 'edema', label: 'Edema', icon: 'droplets', sev: 'moderate', rows: [['warn', 'Why', 'swollen tissue: oxygen travels farther, skin is thin and tight. Devices get tighter too.'], ['bolt', 'You do', 'loosen straps, float the heels, no tape if you can.', 'do']] },
      { id: 'alb', label: 'Low albumin', icon: 'flask', sev: 'moderate', rows: [['eye', 'Know', 'it says <b>“very sick and inflamed”</b>. It is a marker, not the cause, and not a food test.'], ['bolt', 'You do', 'count what he really gets. Feeds held again? Call the dietitian.', 'do']] }
    ]
  };

  /* ---------- 3) bundle ---------- */
  D.bundle = {
    name: 'Six habits', cols: 3, start: 'turn',
    items: [
      { id: 'look', label: 'Look', icon: 'eye', sev: 'info', rows: [['search', 'Head to toe', 'on arrival and each shift. Dark skin: <b>feel</b> for heat, firmness and pain. Redness may not show.', 'do']] },
      { id: 'turn', label: 'Turn', icon: 'refresh', sev: 'info', rows: [['clock', 'Every 2 or 3 hours', 'for most patients on the right mattress; more often in shock. Tilt <b>30°</b>, hand check under the tailbone.', 'do'], ['igban', 'Never', 'drag up the bed, donut rings, rubbing red spots.', 'nv']] },
      { id: 'heel', label: 'Heels off', icon: 'igtoe', sev: 'info', rows: [['bed', 'Float them', 'pillow along the calf, heel in the air. A paper slides under.', 'do']] },
      { id: 'surf', label: 'Surface', icon: 'bandage', sev: 'info', rows: [['bed', 'Mattress', 'the right one for the risk. It does <b>not</b> replace turning. Few layers of linen.', 'do'], ['bandage', 'Foam', 'soft silicone foam on tailbone and heels. Peel, look, press back.', 'do']] },
      { id: 'dry', label: 'Dry', icon: 'droplets', sev: 'info', rows: [['droplets', 'Clean soon', 'barrier cream, pads that pull water away. Liquid stool all day? Ask about a stool device.', 'do']] },
      { id: 'move', label: 'Move, feed', icon: 'walk', sev: 'info', rows: [['walk', 'Mobility', 'chair with a cushion, short sits.', 'do'], ['igegg', 'Protein', 'goal from the dietitian. Fewer hours without feeding.', 'do']] }
    ],
    note: 'Braden and turning: <a href="' + SK + '">practice here</a>.'
  };

  /* ---------- 4) stages ---------- */
  D.igstrip = {
    start: 'dt',
    items: [
      { k: 's1', label: 'Stage 1', text: '<b>Closed, red, does not fade</b> when you press. Dark skin: warm, firm, painful.' },
      { k: 's2', label: 'Stage 2', text: '<b>Shallow, pink, moist,</b> or a clear blister. No fat.' },
      { k: 's3', label: 'Stage 3', text: '<b>You see fat.</b> No muscle, no bone.' },
      { k: 's4', label: 'Stage 4', text: '<b>Muscle, tendon, cartilage or bone.</b>' },
      { k: 'un', label: 'Unstageable', text: '<b>The bottom is hidden</b> by yellow or black tissue.' },
      { k: 'dt', label: 'Deep tissue', text: '<b>Purple or maroon, skin may be closed.</b> The harm began 1 to 3 days ago. It can open fast.' },
      { k: 'mu', label: 'Mucosal', text: '<b>Lip, nose, mouth. No number.</b> Name the device.' }
    ],
    foot: 'Never stage backward. <a href="' + SK + '#stage">Staging lab</a>.'
  };
  D.after = {
    name: 'What can follow', cols: 3, start: 'bone',
    items: [
      { id: 'bone', label: 'Bone infection', icon: 'igbone', sev: 'severe', rows: [['eye', 'Think of it', 'bone seen or felt, or a deep wound that will not heal.'], ['bolt', 'You do', 'tell the team. A scan may be ordered; <b>a bone sample is the best proof</b>. A surface swab is not.', 'do']] },
      { id: 'sep', label: 'Sepsis', icon: 'thermo', sev: 'critical', rows: [['eye', 'Turn and look', 'fever or low temperature, fast heart, low BP, no source? <b>Check the wound.</b>'], ['bolt', 'You do', 'start your sepsis protocol. Pus or dead tissue may need surgery.', 'do']] },
      { id: 'rep', label: 'Charting', icon: 'list', sev: 'info', rows: [['clock', 'First 24 hours', '<b>full skin check, two people, place, size, stage, photo per policy.</b> Not charted = it counts as yours.', 'do'], ['list', 'Who counts', 'NDNQI unit surveys and a CMS safety measure. <b>New stage 2 or worse, or deep tissue injury: report it.</b> Stage 3, 4 and unstageable are often serious events. Payment and state rules differ: ask your quality team.']] }
    ]
  };

  /* ---------- 5) game ---------- */
  D.iggame = {
    kinds: [{ id: 'p', label: 'Bed pressure', icon: 'bed' }, { id: 'm', label: 'Moisture', icon: 'droplets' }, { id: 'd', label: 'Device', icon: 'igcollar' }, { id: 'f', label: 'Low flow', icon: 'gauge' }],
    cases: [
      { who: 'Mr. A, day 2 after surgery', clue: 'Heel is <b>purple and mushy</b>. Skin closed. It lay on the mattress.', art: 'spot', k: 'heel', tone: 'medium', a: 'p', why: 'Deep tissue pressure injury.', act: 'heel in the air now, outline it, tell the wound nurse.', no: 'One spot, on a bone, on the bed.' },
      { who: 'Ms. B, loose stool for 3 days', clue: 'Red, wet, <b>burning in the fold and on both sides</b>. Tiny shallow spots.', art: 'spot', k: 'fold', tone: 'light', a: 'm', why: 'Incontinence-associated dermatitis. No stage.', act: 'gentle cleaning, barrier cream, find the cause. Keep turning her.', no: 'Not on one bony spot. What is she lying in?' },
      { who: 'Mr. C, nasal oxygen', clue: 'A <b>groove on top of the ear</b>. It is open and sore.', art: 'spot', k: 'ear', tone: 'dark', a: 'd', why: 'Pressure from the tube. Stage it by depth.', act: 'pad the ear, move the tube, check both sides.', no: 'The shape matches something. What touches the ear?' },
      { who: 'Ms. D, shock, two pressors', clue: '<b>Purple toes on both feet and purple shins.</b> Nothing pressed there.', art: 'spot', k: 'many', tone: 'light', a: 'f', why: 'Low flow or clotting, not pressure.', act: 'call. Pulses, cap refill, MAP, platelets. No heat. Next lesson: skin failure.', no: 'No bone, no bed, no device at these places.' },
      { who: 'Mr. E, breathing tube day 5', clue: 'Yellow sore <b>inside the lip</b>.', art: 'spot', k: 'lip', tone: 'medium', a: 'd', why: 'Mucosal pressure injury. It gets no number.', act: 'move the tube to the other side per protocol, chart the device.', no: 'Look at what lies on the lip.' },
      { who: 'Ms. F, from a nursing home', clue: 'One round hole <b>over the tailbone</b>. Yellow fat, no bone.', art: 'spot', k: 'sac', tone: 'dark', a: 'p', why: 'Stage 3 pressure injury.', act: 'chart it in the first 24 hours: present on admission. Pressure off.', no: 'One spot, right over bone.' }
    ],
    end: '<b>Ask: what touched it, is it wet, is there blood flow?</b> More than one answer can be true.'
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'Sliding', plan: [TP.pi, TP.prev],
      q: 'A ventilated patient on tube feeding slides down the bed all day. The head is at 45°. The order says 30 to 45°. What is the BEST change?',
      options: ['Lay the bed flat between feedings', 'Lower to 30° and bend the knees a little', 'Keep 45° and pull him up every hour', 'Put a donut cushion under the tailbone'], answer: 1,
      why: 'At 30° there is less shear and the lungs are still protected. Knees up stops the slide. Flat raises aspiration risk. Donuts cut off blood flow.' },
    { tag: 'Albumin', plan: [TP.pi, TP.prev],
      q: 'On day 3 of septic shock, albumin is 1.9 g/dL. How should the nurse read this for skin risk?',
      options: ['It proves the feeding plan has failed', 'It is the direct cause of skin breakdown', 'It mostly reflects severe inflammation', 'It means albumin must be given now'], answer: 2,
      why: 'Albumin falls with inflammation. It marks a very sick patient, who is at high risk. To judge nutrition, look at what the patient really receives and ask the dietitian.' },
    { tag: 'On arrival', plan: [TP.pi],
      q: 'Two hours after admission, the nurse finds a purple area on the heel. What should the nurse do about charting?',
      options: ['Chart it now with place, size and color', 'Wait to see if the skin will open', 'Ask the wound nurse to chart it next week', 'Chart redness and add a stage later'], answer: 0,
      why: 'A full skin record in the first 24 hours shows it was present on admission. Purple means the harm began before arrival. Then float the heel and call the wound nurse.' },
    { tag: 'After prone', plan: [TP.pi, TP.prev],
      q: 'After 16 hours prone, a patient has an open area on the chin, exactly where the tube holder sat. How should this be named?',
      options: ['Moisture-associated damage', 'Skin tear from tape removal', 'Skin failure from sepsis', 'Device-related pressure injury'], answer: 3,
      why: 'The wound matches the shape and place of the device. It is a pressure injury and is staged by depth. Pad, move or change the holder before the next turn.' },
    { tag: 'Bone', plan: [TP.pi],
      q: 'A sacral wound has not healed for weeks. The nurse feels bone with the swab. The patient has a fever. What should the nurse expect?',
      options: ['A hydrocolloid cover for 7 days', 'Tests for bone infection', 'A surface swab as the final proof', 'Staging it down once it fills in'], answer: 1,
      why: 'Bone in reach means stage 4 and a risk of osteomyelitis. A scan and a bone sample may follow. Fever: screen for sepsis too. A surface swab only shows what lives on top.' }
  ];

  D.refs = {
    list: [
      'National Pressure Injury Advisory Panel, European Pressure Ulcer Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Quick Reference Guide. The International Guideline. 4th ed. 2026. https://www.internationalguideline.com',
      'Edsberg LE, Black JM, Goldberg M, McNichol L, Moore L, Sieggreen M. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs. 2016;43(6):585-597. doi:10.1097/WON.0000000000000281',
      'Cox J, Roche S. Vasopressors and development of pressure ulcers in adult critical care patients. Am J Crit Care. 2015;24(6):501-510. doi:10.4037/ajcc2015123',
      'Gou L, et al. Risk factors for medical device-related pressure injury in ICU patients: a systematic review and meta-analysis. PLoS One. 2023;18(6):e0287326. PubMed 37352180.',
      'The use of visceral proteins as nutrition markers: an ASPEN position paper. Nutr Clin Pract. 2021. PubMed 33125793.',
      'Chicco M, et al. Diagnosing pelvic osteomyelitis in patients with pressure ulcers: a systematic review comparing bone histology with alternative diagnostic modalities. J Bone Jt Infect. 2020;6:21-32. doi:10.5194/jbji-6-21-2020. PMC7517666.',
      'Centers for Medicare & Medicaid Services. Hospital Harm: Pressure Injury (CMS826). ecqi.healthit.gov.',
      'Agency for Healthcare Research and Quality. Preventing pressure ulcers in hospitals: how do we measure our pressure ulcer rates and practices? ahrq.gov.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts and search extracts only; no source was read in full, and the NDNQI manual was not seen. The squeeze picture and its bars are a teaching sketch. The CMS measure gives deep tissue injury 72 hours, other stages 24 hours: chart everything in the first 24. Sources differ on turning times (2 or 3 hours, older teaching 2 to 4). The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the wounds are drawings. Always follow provider orders, your skin policy and your wound nurse’s plan.'
  };

  window.SHOCK_DATA = D;
})();
