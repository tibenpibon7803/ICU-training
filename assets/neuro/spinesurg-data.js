/*
 * Spinal surgeries — QUICK-format lesson (Neurological 2n, test plan I.D.2n). Page data for ShockUI + NgtUI ngtabs, ngdecide (assets/skills/ngt.js)
 * + RenalUI rnpick (assets/renal/renal.js) + MskUI mkorder (assets/msk/compart.js) + SpineUI (assets/neuro/spine.js: spsite, spclot, sproots).
 *
 * SOURCES, number by number. No full text could be opened for this page: [S] = abstract or search summary only, [T] = common teaching, no source opened.
 *  NECK FRONT  [S] Airway-blocking clot after neck-front surgery 0.2-1.9%; one series of 390: all in the first 6 h; another (9 patients): median 72 h; stridor, neck and face swelling; a collar can hide it (PMC3299954, PMC5270356 and reviews).
 *              [S] Airway signs from a neck clot: open the wound at the bedside, stepwise; written for thyroid surgery, authors say it may apply to other neck surgery (DAS / BAETS / ENT-UK 2021, PMC9291554). Page: "trained person, per protocol".
 *              [S] Swallowing trouble pooled 5.3%, up to about 19% in prospective studies; nerve palsy to the vocal cord 1.3%; food pipe hole 0.2% (systematic review; Korean J / reviews). Page gives no percent.
 *  EPIDURAL CLOT  [S] 0.1-3% need evacuation; Barrow 17 of about 12,000 (0.14%), some at once, some delayed; 9 patients: 3 full, 5 partial, 1 no recovery; time to evacuation 29.3 h with full recovery against 66.3 h with partial (Yi 2006, PMC2688151). Page gives no hours, so nobody reads 29 h as a safe wait; starts with pain, then numbness and weakness; one study: signs about 5.3 h after lumbar surgery.
 *              [T] hours in the slider, "every hour counts"; tell the surgeon about pain out of proportion even with normal strength.
 *  CSF LEAK    [S] Headache worse upright, nausea; longer bed rest did not lower the leak rate in a 135-patient review; a trial compares 48 h flat with early walking. Page: "flat only if ordered".   [T] clear fluid, halo, stop suction on the drain, no straining.
 *  VISION      [S] Eye nerve damage after prone spine surgery about 0.017-0.1%; long surgery, blood loss, male sex, obesity; check vision when awake, urgent eye doctor (ASA advisory 2019, Anesthesiology 130:13-30; 2012 version).
 *  GUT         [S] Ileus about 2.6% after back-side low fusion, 7.5% from the front (over 200,000 patients).
 *  CLOTS       [S] No agreement on drug timing; often 24-48 h after surgery or later; boots first (reviews; NASS 2009).
 *  CAUDA EQUINA  [S] Saddle numbness, bladder or bowel change; MRI fast: UK pathway 4 h (Eur Spine J 2025 review).
 *  ROOTS       [T] Usual key muscles and skin points, as in assets/neuro/sci-data.js.   [T] log roll, brace fitted before standing, bone-fusion patients often told to avoid NSAIDs: surgeon decides.   [T] bladder scan by 4-6 h after the catheter is out; drain "bright, fast, or over about 100 mL in an hour".
 * PATIENTS (fictional): five in the game, one each in the questions.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', SCI = 'spinal-cord-injury.html', NC = '../skills/neuro-check.html', WD = '../skills/wound-drain-care.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2n. Spinal surgeries' }],
    end: 'Done with spinal surgeries?',
    next: { pre: 'Next', label: 'Neurological list', href: LIST },
    endLinks: [{ label: 'Related: spinal cord injury', href: SCI, icon: 'spine' }]
  };
  D.page = {
    title: 'Spinal surgeries',
    lead: 'Two things can’t wait: a neck that swells, and a new weakness.',
    eyebrow: 'CCRN test plan · Neurological 2n',
    format: { type: 'quick', min: 9 },
    hero: ['#1a1a4b', '#3b3a8f', '#ffd43b'],
    chips: ['Neck swells = airway', 'New weakness = clot', 'Numb saddle = call'],
    sections: [
      { id: 'site', nav: 'The cut', title: 'Key picture: where is the cut?', components: ['spsite'] },
      { id: 'two', nav: 'Emergencies', title: 'Two emergencies', components: ['ngtabs@twoTabs', 'mkorder', 'spclot'] },
      { id: 'roots', nav: 'Checks', title: 'Test the nerves', sub: 'Compare left, right, and before surgery.', components: ['sproots'] },
      { id: 'care', nav: 'Care', title: 'What else to watch', components: ['rnpick@care'] },
      { id: 'game', nav: 'Game', title: 'Who do you call about now?', components: ['ngdecide'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.spsite = {
    start: 0,
    items: [
      { id: 'front', label: 'Neck, front', sev: 'critical', rows: [['warn', 'ACDF', 'bad disc out, bone and plate in. <b>Bleeding here can close the airway.</b>'], ['hand', 'Check', 'neck size, voice, swallowing, arms.', 'do']] },
      { id: 'neck', label: 'Neck, back', sev: 'severe', rows: [['warn', 'Risk', 'clot on the cord: <b>arms and legs.</b> More pain, more wound trouble.'], ['hand', 'Check', 'all four limbs. Can he lift the arm at the shoulder?', 'do']] },
      { id: 'low', label: 'Low back', sev: 'moderate', rows: [['warn', 'Risk', 'clot or leak: <b>legs, saddle, bladder.</b>'], ['hand', 'Check', 'foot up, foot down, saddle feeling, first pee.', 'do']] },
      { id: 'big', label: 'Big fusion', sev: 'severe', rows: [['warn', 'Risk', '<b>blood loss, slow gut, eyes, clots.</b>'], ['hand', 'Check', 'BP, Hgb, drain, belly. <b>“Can you read this?”</b>', 'do']] }
    ]
  };

  D.twoTabs = { tabs: [{ label: 'Neck swells', icon: 'lungs', show: ['mkorder'] }, { label: 'New weakness', icon: 'bolt', show: ['spclot'] }] };
  D.mkorder = {
    prompt: 'ACDF 5 hours ago. Tight neck, new hoarse voice, spits saliva, leans forward. SpO₂ 97%. <b>Tap in a safe order. One tile is a trap.</b>',
    items: [
      { id: 'open', icon: 'scalpel', text: 'Trained person opens the wound', sub: 'at the bedside, per protocol', tier: 2, why: 'Letting the clot out frees the airway. The kit belongs at the bedside.', early: 'First sit him up and get that person here.' },
      { id: 'ct', icon: 'spscan', text: 'Send to CT to be sure', trap: 'He can lose the airway in the scanner, lying flat.' },
      { id: 'sit', icon: 'spsit', text: 'Sit up, oxygen', sub: 'look under the collar', tier: 1, why: 'A collar can hide the swelling. SpO₂ falls last.' },
      { id: 'tube', icon: 'lungs', text: 'Hard airway: small tube, then OR', tier: 3, why: 'The windpipe is pushed over. Most skilled person, surgical airway ready.', early: 'With the clot still in, the tube may not pass.' },
      { id: 'call', icon: 'phone', text: 'Rapid response, surgeon, airway', sub: '“Neck clot after ACDF.”', tier: 1, why: 'Stay with him. Send someone else to call.' }
    ],
    done: '<b>Sit, call, open, tube, OR.</b> Most come in the first hours, some after days. A sore throat is common; <b>getting worse is not.</b>'
  };
  D.spclot = {
    start: 0, max: 10,
    zones: [
      { to: 1, sev: 'normal', label: 'Room for the nerves.', text: 'Do your first full check now. It is the one you compare with.' },
      { to: 3, sev: 'moderate', label: 'More pain.', text: 'Stronger than expected, and the drug doesn’t help. <b>Check strength now and tell the surgeon,</b> even if the legs are strong.' },
      { to: 5, sev: 'severe', label: 'Numb, tingling.', text: '<b>Call the surgeon now.</b> Don’t wait for weakness.' },
      { to: 8, sev: 'critical', label: 'Weak.', text: '<b>Epidural clot until shown otherwise.</b> Urgent MRI or straight to the OR.' },
      { to: 10, sev: 'critical', label: 'Can’t move, can’t pee.', text: '<b>Still go.</b> Some recover even now. The sooner, the better.' }
    ],
    rows: [['phone', 'Do', 'call, NPO, stop the blood thinner per order, look at the drain: <b>a drain that stopped can mean a clot.</b>', 'do']],
    note: 'Hours are a sketch: it can take minutes or days. <b>No wait is safe: every hour counts.</b> In one small series (9 patients), those who went to surgery sooner recovered better.'
  };

  D.sproots = {
    start: 0,
    items: [
      { id: 'C5', move: 'Bend your elbow', feel: 'outer elbow' }, { id: 'C6', move: 'Lift your wrist', feel: 'thumb' }, { id: 'C7', move: 'Straighten your elbow', feel: 'middle finger' }, { id: 'C8', move: 'Squeeze my fingers', feel: 'little finger' },
      { id: 'T1', move: 'Spread your fingers', feel: 'inner elbow' }, { id: 'L2', move: 'Lift your thigh', feel: 'front of the thigh' }, { id: 'L3', move: 'Straighten your knee', feel: 'inner knee' }, { id: 'L4', move: 'Pull your foot up', feel: 'inner ankle' },
      { id: 'L5', move: 'Pull your big toe up', feel: 'top of the foot' }, { id: 'S1', move: 'Push down, like a gas pedal', feel: 'outer heel' }, { id: 'S24', move: 'Can you pee? Does wiping feel normal?', feel: 'saddle: groin and buttocks' }
    ],
    rows: [['clock', 'How often', 'per order: often hourly at first. Push against your hand, not only “wiggle”.'], ['phone', 'Call', '<b>any new weakness, new numb area, or a numb saddle.</b> See <a href="' + NC + '">Neuro check</a>.', 'nv']]
  };

  D.care = {
    name: 'Care', cols: 3, start: 'csf',
    items: [
      { id: 'csf', label: 'CSF leak', icon: 'droplets', sev: 'severe', rows: [['search', 'Clue', '<b>headache sitting, gone lying.</b> Clear, watery fluid on the dressing or in the drain.'], ['phone', 'Do', 'call. Flat if ordered. Ask: drain off suction? No straining.', 'do']] },
      { id: 'cauda', label: 'Bladder', icon: 'spbag', sev: 'critical', rows: [['warn', 'Cauda equina', 'can’t pee, leaks, numb saddle, both legs weak: <b>call now, MRI fast.</b>', 'nv'], ['clock', 'Do', 'bladder scan if no pee in 4–6 hours.', 'do']] },
      { id: 'roll', label: 'Turn, brace', icon: 'sproll', sev: 'info', rows: [['sproll', 'Turn', 'log roll: shoulders and hips together.'], ['spcollar', 'Brace', 'on before standing, <b>if ordered</b>. Look at the skin under it.', 'do']] },
      { id: 'pain', label: 'Pain', icon: 'syringe', sev: 'moderate', rows: [['warn', 'Think', 'pain that <b>jumps up</b>: clot first, opioid second.'], ['spban', 'Ask', 'NSAID after fusion? Surgeon decides: bleeding, bone healing.']] },
      { id: 'gut', label: 'Slow gut', icon: 'belly', sev: 'moderate', rows: [['search', 'Clue', 'big belly, nausea, no gas. More often after surgery through the belly.'], ['bolt', 'Do', 'walk early, less opioid, NPO and NG tube per order.', 'do']] },
      { id: 'eye', label: 'Vision', icon: 'eye', sev: 'critical', rows: [['warn', 'Rare', 'hours face down + blood loss: the eye nerve can starve.'], ['phone', 'Do', 'test when he wakes up. <b>Blurry or dark: eye doctor now</b>, check BP and Hgb.', 'do']] },
      { id: 'dvt', label: 'Clots', icon: 'clot', sev: 'moderate', rows: [['legs', 'First', 'boots and walking.'], ['syringe', 'Drug', 'often after 24–48 hours. <b>Never without the surgeon’s OK.</b>', 'do']] },
      { id: 'drain', label: 'Drain', icon: 'spdrain', sev: 'severe', rows: [['phone', 'Call', 'bright and fast, clear and watery, or <b>suddenly nothing</b>.', 'nv'], ['book', 'See', '<a href="' + WD + '">Wound and drain care</a>.']] },
      { id: 'eat', label: 'Swallow', icon: 'spswallow', sev: 'moderate', rows: [['search', 'After ACDF', 'sore, hoarse, food sticks: common, gets better.'], ['bolt', 'Do', 'sit up, swallow screen first. Fever or air under the skin: call.', 'do']] }
    ]
  };

  D.ngdecide = {
    title: 'Five patients, one phone', a: { label: 'Call now', icon: 'phone' }, b: { label: 'Can wait', icon: 'clock' },
    items: [
      { cue: '<b>Mr. H,</b> ACDF 3 h ago. Collar feels tighter. He can’t swallow his spit. SpO₂ 98%.', ans: 'a', why: 'Neck clot. Sit up, call, wound kit. SpO₂ falls last.' },
      { cue: '<b>Ms. O,</b> low back fusion yesterday. Pain 5 of 10, 3 after the pill. Legs strong. She peed 300 mL.', ans: 'b', why: 'Expected pain that answers to the drug, normal strength, normal bladder.' },
      { cue: '<b>Mr. V,</b> laminectomy 6 h ago. Could lift his right foot at noon. Now he can’t.', ans: 'a', why: 'New weakness = epidural clot until shown otherwise. MRI or OR.' },
      { cue: '<b>Ms. J,</b> ACDF yesterday. Slightly hoarse, same as this morning. Drinks well, neck soft.', ans: 'b', why: 'Mild, stable, neck soft. Tell the team on rounds; call if it gets worse.' },
      { cue: '<b>Mr. B,</b> disc surgery 2 days ago. Hasn’t peed for 9 h. “It feels numb when I sit.”', ans: 'a', why: 'Numb saddle and full bladder: cauda equina. Call now and scan the bladder.' }
    ],
    done: 'Swelling neck, new weakness, numb saddle: <b>these three never wait.</b>'
  };

  var TP = { sx: 'Spinal surgeries', prec: 'spinal precautions', act: 'Recognize indications for and manage patients with/requiring: spinal precautions', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'spine', items: ['n. ' + TP.sx] }, { label: 'Nursing actions', icon: 'check', items: [TP.prec] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Neck', plan: [TP.sx, TP.emerg], q: 'Ms. D had an ACDF 4 hours ago. Her neck looks fuller, her voice is new and hoarse, and she drools. SpO₂ is 98%. What is the best action?',
      options: ['Lay her flat and get a neck CT', 'Sit her up and call the emergency team', 'Loosen the collar and check again in 1 hour', 'Give a throat spray for the soreness'], answer: 1, why: 'A clot is pressing on the airway. She needs people who can open the wound and place a tube. SpO₂ stays normal until late, and flat is dangerous.' },
    { tag: 'Weak leg', plan: [TP.sx, TP.emerg], q: 'Mr. S had a lumbar laminectomy 5 hours ago. Pain is now 9 of 10 despite opioids, and his left foot is weaker than at the last check. The drain stopped an hour ago. What does the nurse suspect?',
      options: ['Normal pain on the day of surgery', 'A clot in the calf vein', 'A CSF leak at the wound', 'An epidural clot at the spine'], answer: 3, why: 'More pain, new weakness and a silent drain point to blood pressing on the nerves. Call now: MRI or OR. Early surgery gives the best chance.' },
    { tag: 'Headache', plan: [TP.sx], q: 'Day 1 after a low back fusion. Ms. F has a bad headache each time she sits up. It goes away when she lies down. The dressing is wet with clear fluid. What is the best action?',
      options: ['Lay her down and tell the surgeon', 'Add a second layer of clean gauze', 'Walk her in the hall to ease it', 'Raise the suction on the drain'], answer: 0, why: 'This fits a CSF leak. Lying down brings relief, and the surgeon decides about bed rest, the drain and repair. More suction can pull out more fluid.' },
    { tag: 'Eyes', plan: [TP.sx, TP.emerg], q: 'After a 9-hour fusion lying face down, Mr. W wakes up and says, “Everything is dark on both sides.” What should the nurse do?',
      options: ['Rinse his eyes and dim the lights', 'Tell him that it is the anesthesia', 'Call now for an urgent eye exam', 'Recheck his vision in the morning'], answer: 2, why: 'Long face-down surgery with blood loss can starve the eye nerve. He needs an urgent eye exam, and the team checks BP, Hgb and oxygen.' },
    { tag: 'Roots', plan: [TP.sx], q: 'After surgery at L5, which request best tests that nerve root?',
      options: ['“Squeeze my fingers”', '“Pull your big toe up”', '“Straighten your knee”', '“Lift your wrist”'], answer: 1, why: 'L5 lifts the big toe. L3 straightens the knee. Grip is C8 and wrist up is C6.' }
  ];
  D.refs = {
    list: [
      'Acute airway obstruction due to postoperative retropharyngeal hematoma after anterior cervical fusion: a retrospective analysis. J Orthop Surg Res. 2017;12:19. PMCID PMC5270356.',
      'Management of haematoma after thyroid surgery: systematic review and multidisciplinary consensus guidelines from the Difficult Airway Society, BAETS and ENT-UK. Anaesthesia. PMCID PMC9291554.',
      'Postoperative spinal epidural hematomas: longitudinal review of 12,000 spinal operations. Barrow Neurological Institute. barrowneuro.org',
      'Yi S, et al. Postoperative spinal epidural hematoma: risk factor and clinical outcome. Yonsei Med J. 2006;47(3):326-332. PMCID PMC2688151.',
      'Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130:13-30.',
      'Dysphagia as a postoperative complication of anterior cervical discectomy and fusion. PMID 35978748.',
      'Venous thromboembolism prophylaxis in elective spine surgery. PMID 33034229.',
      'Systematic review of cauda equina syndrome pathways, Eur Spine J. 2025. doi:10.1007/s00586-025-08732-0.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts and search extracts only, no full text. Opening the neck wound at the bedside comes from a thyroid surgery guideline: follow your protocol. Sources differ on flat bed rest after a leak and on when to start a clot drug. The clock in the clot slider, the bladder times and the root tests are common teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
