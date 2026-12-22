/*
 * Acute spinal cord injury — STANDARD-format lesson (Neurological 2a, test plan I.D.2a). Page data for ShockUI + CardioUI (meds) + LessonUI (redflags, case)
 * + NgtUI ngtabs (assets/skills/ngt.js) + RenalUI rnpick (assets/renal/renal.js) + SpineUI (assets/neuro/spine.js; formats at its top).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract, excerpt or search summary only, [T] = common teaching, no source opened, [L] = matches our live Distributive shock lesson.
 *  LEVELS    [S] C3-C5 diaphragm (StatPearls, via live neuro-check page). [T] C5 elbow bend, C6 wrist up, C7 elbow straight, C8 grip, T1 finger spread, L2 hip, L3 knee, L4 foot up, L5 big toe, S1 foot down; skin: C6 thumb, T4 nipple, T10 navel (usual key-muscle and skin points).
 *            [F] No diaphragm in complete injury above C3; complete injury above C5 needs a tube in nearly every patient; elective better than urgent (PMC3781830).   [T] which parts turn gray or amber in the slider: a simplified drawing.
 *  BREATHING [F] Intubation markers: vital capacity under 15 mL/kg, maximum inspiratory pressure weaker than -20 cmH2O, rising pCO2; pulse oximetry alone is not enough; vital capacity is better lying flat than upright in tetraplegia (PMC3781830).
 *            [S] 15-20 mL/kg = high risk (Queensland Spinal Cord Injuries Service).   [T] tires over the first days; recheck every 4-6 h or as ordered.   [L] Guillain-Barre and myasthenia: under 20 mL/kg, NIF weaker than -30 (live autoimmune lesson).
 *            [F] Manually assisted cough and the cough machine are used; not with an unstable spine in traction, belly complications, rib fractures or a new vena cava filter (PMC3781830).
 *  BP        [F] 2024 AO Spine-Praxis: MAP at least 75-80 and no higher than 90-95, for 3-7 days, weak recommendation, very low evidence; 2013 AANS/CNS: 85-90 for 7 days; no specific drug (PMC10964887). [S] norepinephrine usual first choice (J Clin Med 2025;14:902). [L] same.
 *  SURGERY   [F] Decompression within 24 h when medically feasible: strong recommendation (PMC10964887).
 *  STEROID   [S] 2017 AO Spine: 24-h high-dose methylprednisolone is an option within 8 h, not after 8 h, not for 48 h; weak (Global Spine J 2017). Page: "not routine".
 *  LOG ROLL  [S] Five people for most adults: four roll, one checks; the head holder leads and gives the count (hospital log-roll guidelines). [S] Off the hard board: within 20 min in one trauma policy (WakeMed). [S] Collar skin ulcers 7-38% (systematic review, second-hand). [S] A log roll moves the spine more than a lift (Conrad, Surg Neurol Int).
 *  PARTIAL   [S] Central: most common, arms worse than legs, hyperextension, older adults with a narrow canal, bladder (StatPearls, reviews). Brown-Sequard: rare, best outlook. Anterior: front artery, movement and pain lost, touch and position kept (StatPearls NBK538135 and search extracts). [S] Cauda equina: saddle numbness, bladder or bowel; UK pathway: MRI within 4 h (review of pathways, Eur Spine J 2025). [T] cord ends about L1-L2.
 *  GRADE     [S] A-E: sacral sparing splits A from B; half of the key muscles at grade 3 or more splits C from D. In our own words.
 *  SPINAL SHOCK  [S] Reflexes return in steps, from the first days to weeks (Ditunno 2004, second-hand; Ko 1999).   [L] neurogenic shock: T6 or above, low BP, slow HR, warm dry skin; bleeding first.
 *  DYSREFLEXIA   [F] all from PMC8152175 (Consortium 2020): T6 or above; systolic more than 20 over the usual; slow OR fast HR; usual systolic often 90-110; sit up and lower the legs; loosen; BP and pulse every 1-2 min; bladder first (blocked or kinked tube), then bowel; at 150 or more: short-acting drug, before laying down to check for stool; lidocaine jelly 2%, wait 3-5 min; ask about PDE5 inhibitors before a nitrate; then every 2-5 min for low BP; watch at least 2 h. Early episodes in the first days and weeks are reported.
 *            [S] Nitroglycerin 2% paste 1-2 inches above the injury (UAMS guideline 2026), wipe off if BP falls (AAPM&R). No nitrate within 24 h of a PDE5 inhibitor (University of Washington 2018); tadalafil at least 48 h (US label, via the maker's medical information page; an old NSW Health notice said 4 days).   [T] new or unstable spine: ask before sitting up, tilt the whole bed if ordered (searched, no source found; same rule as our live Foley lesson).   [T] how many mmHg each step takes off in the simulator.
 *  LATER     [S] Suction + low oxygen = bradycardia, oxygen first, atropine; mostly days 1-14 (case series and reviews). [S] LMWH within 72 h, 8 weeks or more (PMC3143707, Queensland). [S] Turn every 2 h (Denver Health and others). [S] Intermittent catheter about every 4 h (CHOP pathway); [T] "4-6 h, under about 500 mL".
 *            [S] Suicide at least 3 times more common (Consortium 2021, PMC8152173). [S] Succinylcholine: little risk in the first 2 days, then K+ can jump; peak 7-10 days; upregulation up to 2 years (OpenAnesthesia).   [F] hypothermia under 35.0 C, T6 or above (PMC8152175).
 *  DRUGS     [L] Norepinephrine 0.05-0.5 mcg/kg/min; atropine 1 mg IV every 3-5 min, max 3 mg.  Heparin 5,000 units SC every 8-12 h: live page hhs.html.
 * PATIENTS (fictional). MAP = (SBP + 2 x DBP) / 3.
 *   Bedside: Mr. K, 24, he, 75 kg: 84/46 (59), VC 975 mL = 13 mL/kg. Ms. L, 67, she, 60 kg: 128/72 (91), VC 1,560 = 26. Mr. P, 38, he: 206/114 (145), usual 102/60, VC 30.
 *   Mini case: Mr. R, 29, he, 80 kg: 88/50 (63), VC 1,520 = 19 -> 118/72 (87) -> VC 1,120 = 14 -> 84/48 (60) -> 116/72 (87) -> 210/112 (145) -> 108/64 (79).
 *   Simulator: usual 104/62, HR 72; attack 208/112, HR 48.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', NS = '../shock/distributive.html#neurogenic', SUC = '../skills/suctioning-trach-care.html', FOL = '../skills/foley-care.html', SKN = '../skills/skin-pressure-injury.html', NC = '../skills/neuro-check.html';

  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2a. Acute spinal cord injury' }],
    end: 'Done with spinal cord injury?',
    next: { pre: 'Next', label: 'Spinal surgeries', href: 'spinal-surgeries.html' },
    endLinks: [{ label: 'Related: neurogenic shock', href: NS, icon: 'spine' }]
  };

  D.page = {
    title: 'Acute spinal cord injury',
    lead: 'The level tells you what stops: breathing, BP, arms, legs, bladder.',
    eyebrow: 'CCRN test plan · Neurological 2a',
    format: { type: 'standard', min: 24 },
    hero: ['#1a1a4b', '#3b3a8f', '#ffd43b'],
    chips: ['C3–C5 = diaphragm', 'Low BP + slow heart', 'T6 or above: sit up, find the cause'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: the level', components: ['splevel'] },
      { id: 'partial', nav: 'Partial', title: 'Partly injured', components: ['ngtabs@partTabs', 'spcord', 'spasia'] },
      { id: 'first', nav: 'First hours', title: 'The first hours', components: ['rnpick@first'] },
      { id: 'roll', nav: 'Log roll', title: 'Log roll: tap the nurse', components: ['sproll'] },
      { id: 'breath', nav: 'Breathing', title: 'Is he getting tired?', components: ['spbreath'] },
      { id: 'shock', nav: 'Two shocks', title: 'Two shocks, two names', components: ['spduo'] },
      { id: 'ad', nav: 'Dysreflexia', title: 'Autonomic dysreflexia', sub: 'T6 or above. Tap in a safe order.', components: ['spad'] },
      { id: 'later', nav: 'Every day', title: 'Every day after', components: ['rnpick@later'] },
      { id: 'meds', nav: 'Meds', title: 'Medication cards', sub: 'Adult doses, per order and protocol.', components: ['meds'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', components: ['bedside'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: the shallow pool', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  var TP = { sci: 'Acute spinal cord injury', prec: 'spinal precautions', act: 'Recognize indications for and manage patients with/requiring: spinal precautions', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', ns: 'Neurogenic shock' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'spine', items: ['a. ' + TP.sci] }, { label: 'Nursing actions', icon: 'check', items: [TP.act, TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.splevel = {
    start: 2, lamps: ['Breathe', 'BP, HR', 'Arms', 'Hands', 'Legs', 'Bladder'],
    levels: [
      { label: 'C2', sev: 'critical', lamp: 'nnnnnn', text: '<b class="bw-sevt">No diaphragm.</b> Bag him now, then the ventilator.', rows: [['hand', 'Moves', 'the face, a little of the neck. He may be fully awake.'], ['bolt', 'You do', 'talk to him. Set up yes/no with the eyes.', 'do']] },
      { label: 'C4', sev: 'critical', lamp: 'mnnnnn', text: '<b class="bw-sevt">Weak diaphragm.</b> Most need a tube early.', rows: [['hand', 'Moves', 'shrugs the shoulders.'], ['bolt', 'You do', 'airway team told now. Don’t wait for a low SpO₂.', 'do']] },
      { label: 'C5', sev: 'critical', lamp: 'mnmnnn', text: '<b class="bw-sevt">Breathes, but with the diaphragm only.</b> Can tire out over hours or days.', rows: [['hand', 'Moves', 'bends the elbows.'], ['bolt', 'You do', 'measure vital capacity, again and again.', 'do']] },
      { label: 'C6', sev: 'severe', lamp: 'mnmnnn', text: '<b class="bw-sevt">Belly breathing, weak cough.</b>', rows: [['hand', 'Moves', 'lifts the wrist. Feels the thumb.'], ['bolt', 'You do', 'help him cough. Low BP and slow heart: expect both.', 'do']] },
      { label: 'C7', sev: 'severe', lamp: 'mnomnn', text: '<b class="bw-sevt">Weak cough, low BP, slow heart.</b>', rows: [['hand', 'Moves', 'straightens the elbow. Later: moves himself bed to chair.'], ['bolt', 'You do', 'keep the hands in a good position from day 1.', 'do']] },
      { label: 'T1', sev: 'severe', lamp: 'mnoonn', text: '<b class="bw-sevt">Arms and hands work. Ribs and belly don’t.</b>', rows: [['hand', 'Moves', 'spreads the fingers.'], ['bolt', 'You do', 'cough still weak: suction ready, oxygen first.', 'do']] },
      { label: 'T4', sev: 'severe', lamp: 'mnoonn', text: '<b class="bw-sevt">BP nerves are cut.</b> Early: low BP, slow heart. Later: <b>dysreflexia.</b>', rows: [['hand', 'Feels', 'down to the nipples.'], ['bolt', 'You do', 'write “T6 or above: dysreflexia risk” in the handoff.', 'do']] },
      { label: 'T6', sev: 'severe', lamp: 'mmoonn', text: '<b class="bw-sevt">The border line.</b> At T6 or above: neurogenic shock early, dysreflexia later.', rows: [['hand', 'Feels', 'down to the bottom of the breastbone.'], ['bolt', 'You do', 'know his usual BP.', 'do']] },
      { label: 'T10', sev: 'moderate', lamp: 'oooonn', text: '<b class="bw-sevt">Breathing and BP usually fine.</b> Low BP here? <b>Look for bleeding.</b>', rows: [['hand', 'Feels', 'down to the navel.'], ['bolt', 'You do', 'skin, clots, bladder, bowel.', 'do']] },
      { label: 'L1', sev: 'moderate', lamp: 'oooonn', text: '<b class="bw-sevt">Legs don’t move.</b> The cord ends about here.', rows: [['hand', 'Feels', 'down to the groin.'], ['bolt', 'You do', 'scan the bladder.', 'do']] },
      { label: 'L3', sev: 'moderate', lamp: 'oooomn', text: '<b class="bw-sevt">Below the cord: only nerve roots.</b> They can heal better.', rows: [['hand', 'Moves', 'lifts the hip, straightens the knee. Foot hangs.'], ['bolt', 'You do', 'foot splint, heels free.', 'do']] },
      { label: 'S1', sev: 'moderate', lamp: 'ooooon', text: '<b class="bw-sevt">He walks. But bladder, bowel and saddle are lost.</b> Easy to miss.', rows: [['hand', 'Ask', '“Does it feel normal when you wipe?”'], ['bolt', 'You do', 'numb saddle or can’t pee: call now.', 'do']] }
    ],
    note: 'Complete injury, simplified. Gray = off, amber = partly. Swelling can move the level up in the first days: <b>call.</b>'
  };

  /* ---------- 2) partial ---------- */
  D.partTabs = { tabs: [{ label: 'Four patterns', icon: 'target', show: ['spcord'] }, { label: 'Grades A to E', icon: 'list', show: ['spasia'] }] };
  D.spcord = {
    start: 0,
    items: [
      { id: 'central', label: 'Central', sev: 'severe', rows: [['search', 'Clue', '<b>arms weaker than legs.</b> He walks, but can’t hold a cup.'], ['user', 'Who', 'older adult, fell on the chin, narrow neck canal. Often no fracture.'], ['bolt', 'You do', 'collar on. Check the hands, scan the bladder.', 'do']] },
      { id: 'brown', label: 'Brown-Séquard', sev: 'moderate', rows: [['search', 'Clue', '<b>one side is weak, the other side feels no pain.</b>'], ['user', 'Who', 'a stab or gunshot: half of the cord.'], ['bolt', 'You do', 'test pain and strength on both sides. Best outlook of the group.', 'do']] },
      { id: 'front', label: 'Anterior', sev: 'critical', rows: [['search', 'Clue', '<b>no movement, no pain. But he feels touch and knows where his toes are.</b>'], ['user', 'Who', 'front artery blocked: aorta surgery, low BP, broken bone.'], ['bolt', 'You do', '“He feels my hand” does not clear him. Ask for the MAP goal.', 'do']] },
      { id: 'cauda', label: 'Cauda equina', sev: 'critical', rows: [['search', 'Clue', '<b>numb saddle, can’t pee or leaks,</b> back pain, weak floppy legs.'], ['user', 'Who', 'big low-back disc, clot, tumor.'], ['bolt', 'You do', '<b>call now: urgent MRI, surgery.</b> Scan the bladder.', 'do']] }
    ]
  };
  D.spasia = {
    start: 0,
    items: [
      { id: 'A', cap: 'nothing', sev: 'critical', rows: [['x', 'Complete', 'no feeling and no movement at the very bottom (skin around the anus).'], ['info', 'Wait', 'early grades can change after spinal shock.']] },
      { id: 'B', cap: 'feels', sev: 'severe', rows: [['hand', 'Feels, can’t move', 'some feeling is left at the very bottom. That is a good sign.']] },
      { id: 'C', cap: 'moves, weak', sev: 'moderate', rows: [['pulse', 'Moves, too weak to use', 'most key muscles below can’t lift against gravity.']] },
      { id: 'D', cap: 'moves, useful', sev: 'mild', rows: [['check', 'Moves, strong enough', 'half or more of the key muscles can lift against gravity. Many walk.']] },
      { id: 'E', cap: 'normal', sev: 'normal', rows: [['check', 'Normal again', 'after an injury that was there before.']] }
    ],
    note: 'The full ASIA exam is done by trained staff. You repeat the short check: move, feel, both sides. See <a href="' + NC + '">Neuro check</a>.'
  };

  /* ---------- 3) first hours ---------- */
  D.first = {
    name: 'First hours', cols: 4, start: 'still',
    items: [
      { id: 'still', label: 'Hold still', icon: 'spcollar', sev: 'critical', rows: [['spcollar', 'Do', 'collar, flat, head in line, log roll. <b>Until the team clears the spine.</b>', 'do'], ['warn', 'Vomits', 'roll the whole body as one piece, suction.']] },
      { id: 'board', label: 'Board off', icon: 'bed', sev: 'moderate', rows: [['clock', 'Fast', 'a hard board hurts skin. Off as soon as he is checked; one trauma center allows 20 minutes.'], ['eye', 'Look', 'back, tailbone, heels while he is rolled.', 'do']] },
      { id: 'bleed', label: 'Bleeding?', icon: 'blood', sev: 'critical', rows: [['warn', 'First', '<b>low BP after trauma is bleeding until shown otherwise.</b>'], ['belly', 'Trap', 'he can’t feel a belly injury. Ask for the scan.', 'do']] },
      { id: 'map', label: 'MAP goal', icon: 'gauge', sev: 'severe', rows: [['gauge', 'Goal', 'classic: <b>85–90 for 7 days</b>. Newer (2024): at least 75–80, not over 90–95, for 3–7 days.'], ['bolt', 'You do', 'ask for the number. Arterial line, pressor per order.', 'do']] },
      { id: 'or', label: 'Surgery', icon: 'scalpel', sev: 'severe', rows: [['clock', 'When', '<b>within 24 hours</b> if he is stable enough.'], ['bolt', 'You do', 'write down the last strength check before he goes.', 'do']] },
      { id: 'ster', label: 'Steroid?', icon: 'syringe', sev: 'moderate', rows: [['spban', 'Not routine', 'some guidelines keep a 24-hour drip as an <b>option within 8 hours</b>. Never after 8. The surgeon decides.'], ['warn', 'Risk', 'infection, high glucose, stomach bleed.']] },
      { id: 'collar', label: 'Collar skin', icon: 'bandage', sev: 'moderate', rows: [['eye', 'Look', 'chin, back of the head, ears, collarbones. Every shift, per policy.'], ['user', 'Two people', 'one holds the head, one opens and cleans. <b>Dry pads back on.</b>', 'do']] },
      { id: 'pee', label: 'Bladder', icon: 'spbag', sev: 'moderate', rows: [['droplets', 'Why', 'the bladder is asleep and fills up silently.'], ['bolt', 'You do', 'catheter per order. Also NG tube: the gut is asleep too.', 'do']] }
    ]
  };

  /* ---------- 4) log roll ---------- */
  D.sproll = {
    steps: [
      { ask: 'Who leads and counts “1, 2, 3, roll”?', who: 'head', tag: 'leads', why: 'Hands on both sides of the head and shoulders. Nobody moves before the count.', no: 'The leader holds the part that must not twist.' },
      { ask: 'Who holds the shoulder and chest?', who: 'chest', tag: 'chest', why: 'The strongest pull is here. Tallest helper.', no: 'Look for the nurse next to the chest.' },
      { ask: 'Who keeps the hips turning with the chest?', who: 'hip', tag: 'hips', why: 'Hips and shoulders turn together, or the low back twists.', no: 'Look for the nurse in the middle.' },
      { ask: 'Who keeps the legs level, so they don’t drop?', who: 'legs', tag: 'legs', why: 'The top leg stays level with the hip. Tubes and catheter come along.', no: 'Look near the feet.' },
      { ask: 'Who looks at the back and changes the pad?', who: 'back', tag: 'checks', why: 'The fifth person is free: skin, wounds, pain on the spine, then the clean pad.', no: 'The rollers have no free hand. Who stands alone?' }
    ],
    last: { ask: 'Halfway he says: “My hands are tingling.” Now?', options: [
      { text: 'Finish fast, you are almost done', why: 'More turning can do more harm.' },
      { text: 'Loosen the collar to ease the pressure', why: 'The collar stays on.' },
      { text: 'Stop, bring him back flat in line, check, call', ok: true, why: 'New tingling = stop. Leader counts him back, then strength and feeling in both arms.' }
    ] },
    done: '<b>One piece, one voice, five people.</b>',
    note: 'Big patients need more people. Some centers prefer a lift: a roll still moves the spine a little.'
  };

  /* ---------- 5) breathing ---------- */
  D.spbreath = {
    kg: [60, 80, 100], start: { kg: 80, vc: 1520, nif: -35 },
    zones: {
      ok: '<b class="bw-sevt">Over 20 mL/kg: enough for now.</b> Measure again in 4–6 hours, or as ordered.',
      mid: '<b class="bw-sevt">15–20: high risk.</b> Measure more often. Tell the team the trend.',
      bad: '<b class="bw-sevt">Under 15: call now.</b> A calm, planned tube is safer than a rushed one.',
      nif: '<b class="bw-sevt">Weaker than −20: call now.</b> The pull is too weak, even if the volume still looks fine.'
    },
    rows: [['eye', 'You see', 'short sentences, belly out while the chest sinks in.'], ['warn', 'SpO₂ is late', 'CO₂ rises first. Ask for a blood gas.', 'nv'], ['bed', 'Surprise', 'he often breathes <b>better flat</b> than sitting.']],
    note: 'Common markers for cord injury, not a law. The trend counts most. In Guillain-Barré and myasthenia we call earlier: under 20 mL/kg, NIF weaker than −30.'
  };

  /* ---------- 6) two shocks ---------- */
  D.spduo = {
    a: { label: 'Spinal shock', sub: 'reflexes' }, b: { label: 'Neurogenic shock', sub: 'blood pressure' },
    rows: [
      { label: 'You see', a: 'Floppy, <b>no reflexes</b>, bladder won’t empty', b: '<b>Low BP + slow heart</b>, warm dry skin' },
      { label: 'Which level', a: 'Any', b: '<b>T6 or above</b>' },
      { label: 'Over when', a: 'Reflexes return: days to weeks', b: 'Days to weeks' },
      { label: 'You do', a: 'Catheter, skin. <b>Too early to name the final level</b>', b: '<b>Bleeding ruled out?</b> Then fluid, norepinephrine, atropine' }
    ],
    note: 'Both can happen together. Practice the drugs: <a href="' + NS + '">Neurogenic shock</a>.'
  };

  /* ---------- 7) dysreflexia ---------- */
  D.spad = {
    base: { sbp: 104, dbp: 62, hr: 72 }, start: { sbp: 208, dbp: 112, hr: 48 }, cut: 150,
    cases: [
      { id: 'tube', label: 'Patient 1', cue: 'T4 injury, 3 months ago. Catheter bag empty since noon.', find: { tube: 'He was lying on the tube. You free it: <b>700 mL.</b>' } },
      { id: 'stool', label: 'Patient 2', cue: 'C6 injury, 5 months ago. No stool for 4 days.', find: { tube: 'Urine flows well. Not the bladder.', stool: 'Numbing jelly, wait 3–5 minutes, then gently: <b>hard stool, removed.</b>' } },
      { id: 'skin', label: 'Patient 3', cue: 'T2 injury, 1 year ago. New shoes today.', find: { tube: 'Urine flows well. Not the bladder.', stool: 'The rectum is empty.', skin: 'A <b>shoe strap cuts into the foot.</b> Off.' } }
    ],
    acts: [{ id: 'flat', icon: 'bed', text: 'Lay flat, legs up' }, { id: 'tube', icon: 'spbag', text: 'Check catheter, bladder' }, { id: 'sit', icon: 'spsit', text: 'Sit up, legs down' }, { id: 'drug', icon: 'syringe', text: 'Fast BP drug, per order' }, { id: 'pill', icon: 'sppill', text: 'Headache pill, back in 1 h' }, { id: 'loose', icon: 'spshirt', text: 'Loosen clothes, straps' }, { id: 'skin', icon: 'eye', text: 'Skin, toes, wrinkles' }, { id: 'stool', icon: 'sptoilet', text: 'Check for stool' }],
    say: {
      sit: 'Blood drops into the legs. Call for help. BP every 1–2 minutes.', loose: 'Belt, binder, stockings, shoes, leg bag strap.', tube: 'Urine flows.', drug: 'Short-acting. Took sildenafil or a similar pill? <b>No nitrate.</b>', stool: 'Empty.', skin: 'Skin is fine.',
      flat: 'Flat pushes the BP even higher. A brain bleed is the danger.', pill: 'The headache is the BP. He can have a stroke in that hour.',
      sitFirst: 'Sit him up first. It takes seconds and lowers BP.', looseFirst: 'Loosen everything tight first. Seconds.', tubeFirst: 'Bladder first: the most common trigger.', drugFirst: 'BP is still 150 or more. <b>Drug first.</b> Lying down and touching can push it higher.', stoolFirst: 'Bowel comes before skin: more common.',
      done: '<b>Trigger gone, BP falls.</b> Now watch for low BP every 2–5 minutes, then at least 2 hours.'
    },
    note: 'No catheter? Put one in, with numbing jelly. Usual systolic may be 90–110: <b>130 can already be an attack.</b> The heart can be slow or fast. Mostly after spinal shock ends, sometimes in the first weeks. <b>New or unstable spine? Ask before you sit him up</b>; tilt the whole bed, head up, if ordered. BP steps are a sketch.'
  };

  /* ---------- 8) every day ---------- */
  D.later = {
    name: 'Every day', cols: 3, start: 'cough',
    items: [
      { id: 'cough', label: 'Cough', icon: 'spcough', sev: 'severe', rows: [['lungs', 'Do', '<b>assisted cough:</b> trained hands push up under the ribs as he coughs. Or a cough machine.', 'do'], ['spban', 'Not with', 'broken ribs, a belly injury, an unstable spine in traction, a new vena cava filter.', 'nv']] },
      { id: 'suck', label: 'Suction', icon: 'pulse', sev: 'critical', rows: [['warn', 'Risk', '<b>the heart can stop.</b> Highest in the first 2 weeks.'], ['bolt', 'You do', 'oxygen first, short pass, <b>atropine ready</b>. See <a href="' + SUC + '">Suctioning</a>.', 'do']] },
      { id: 'clot', label: 'Leg clots', icon: 'clot', sev: 'severe', rows: [['syringe', 'Start', 'boots now, heparin type drug <b>within 72 hours</b> if bleeding risk allows. Often 8 weeks or more.'], ['eye', 'He feels no pain', 'measure calves, look for swelling. Don’t rub.', 'do']] },
      { id: 'skin', label: 'Skin', icon: 'bandage', sev: 'severe', rows: [['clock', 'Do', '<b>turn every 2 hours</b>, heels up. A special bed doesn’t replace you.', 'do'], ['book', 'See', '<a href="' + SKN + '">Skin and pressure injury</a>.']] },
      { id: 'pee', label: 'Bladder', icon: 'spbag', sev: 'moderate', rows: [['clock', 'Later', 'in-and-out catheter about every 4–6 hours. Goal: under about 500 mL each time.'], ['bolt', 'You do', 'teach him or the family. See <a href="' + FOL + '">Foley care</a>.', 'do']] },
      { id: 'gut', label: 'Bowel', icon: 'sptoilet', sev: 'moderate', rows: [['warn', 'First days', '<b>gut asleep:</b> big belly pushes up the diaphragm. NG tube per order.'], ['clock', 'Then', 'same time every day, after a meal, suppository per plan.', 'do']] },
      { id: 'temp', label: 'Temp', icon: 'thermo', sev: 'moderate', rows: [['thermo', 'Why', 'below the injury he can’t shiver or sweat. He takes the <b>room’s temperature</b>.'], ['bolt', 'You do', 'warm or cool the room. Under 35 °C: call.', 'do']] },
      { id: 'sux', label: 'No sux', icon: 'spban', sev: 'critical', rows: [['spban', 'Danger', '<b>no succinylcholine from day 2–3 on.</b> K⁺ can jump and stop the heart. Worst in weeks 1–2, can last many months.', 'nv'], ['bolt', 'You do', 'say it out loud before every intubation.', 'do']] },
      { id: 'mood', label: 'Mood', icon: 'sptalk', sev: 'moderate', rows: [['sptalk', 'Ask', 'sleep, fear, “do you think about ending your life?” Suicide is at least 3 times more common.'], ['bolt', 'You do', 'honest words, small choices, early team: psych, peer, rehab.', 'do']] }
    ]
  };

  /* ---------- 9) meds ---------- */
  D.meds = {
    labels: { give: 'Do', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'e',
    groups: [{ id: 'e', label: 'Early' }, { id: 'd', label: 'BP attack' }, { id: 'c', label: 'Clots' }],
    items: [
      { id: 'ne', group: 'e', name: 'Norepinephrine', icon: 'syringe', tag: 'high alert', dose: '0.05–0.5 mcg/kg/min IV, to the ordered MAP',
        give: ['<b>Lifts BP and heart rate</b>', 'Bleeding ruled out, some fluid in'], hold: ['Leaks burn: good line', 'Phenylephrine alone can slow the heart more'] },
      { id: 'atr', group: 'e', name: 'Atropine', icon: 'heart', tag: 'slow heart', dose: '1 mg IV every 3–5 min, max 3 mg',
        give: ['<b>Slow heart with low BP</b>', 'At the bedside before suction'], hold: ['No answer? Pacing pads, call', 'Fix low oxygen first'] },
      { id: 'ntg', group: 'd', name: 'Nitroglycerin 2% paste', icon: 'bandage', tag: 'wipes off', dose: 'Often 1–2 inches on skin above the injury, per order',
        give: ['<b>Systolic 150 or more, cause not found yet</b>', 'Gloves on. BP every 1–2 min'], hold: ['<b>Not with sildenafil type pills</b> (within 24 h; tadalafil at least 48 h). Not sure? Ask the pharmacist', 'BP drops? Wipe it off'] },
      { id: 'hyd', group: 'd', name: 'Hydralazine or nifedipine', icon: 'sppill', tag: 'other choices', dose: 'Dose per order',
        give: ['When a nitrate is not safe', 'Short-acting only'], hold: ['<b>BP can crash when the trigger is gone</b>'] },
      { id: 'hep', group: 'c', name: 'Enoxaparin or heparin SC', icon: 'clot', tag: 'prevents clots', dose: 'Enoxaparin per order, or heparin 5,000 units every 8–12 h',
        give: ['Start within 72 h, when the surgeon agrees', 'Boots on until then'], hold: ['Ask before and after surgery', 'New weakness = clot at the spine?'] }
    ]
  };

  /* ---------- 10) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'NS', mapTarget: 85,
    teaching: '<b>13 mL/kg: Mr. K is failing,</b> even with SpO₂ 93%. Mr. P: <b>something below his injury hurts.</b> The bed drawing is shared by all: Mr. K really lies <b>flat, collar on.</b>',
    extras: [{ key: 'vc', label: 'Vital cap', unit: 'mL/kg', dec: 0 }, 'temp'],
    ranges: { hr: { lo: 60, hi: 100, critLo: 45 }, map: { lo: 75, hi: 105, critLo: 65, critHi: 130 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 29 }, vc: { lo: 21, hi: 80, critLo: 15 }, temp: { lo: 36, hi: 38 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients.',
    stages: [
      { id: 'a', label: 'Mr. K: C5', short: 'Mr. K', sub: 'C5, day 1', sev: 'critical', tag: 'Tiring out',
        vitals: { hr: 48, sbp: 84, dbp: 46, spo2: 93, rr: 30, temp: 35.4, pleth: 0.7, rhythm: 'sinus', vc: 13 },
        patient: { pallor: 0, mental: 1, rr: 30, neck: -0.5, urine: 0.3, conc: 0.4, flush: 0.35, airway: 'nc' },
        info: { story: '24, 75 kg, car crash 14 h ago. Scan: no bleeding.', plan: 'Planned tube, pressor, warm him' } },
      { id: 'b', label: 'Ms. L: central cord', short: 'Ms. L', sub: 'Central cord', sev: 'moderate', tag: 'Partial',
        vitals: { hr: 84, sbp: 128, dbp: 72, spo2: 97, rr: 18, temp: 36.8, pleth: 0.9, rhythm: 'sinus', vc: 26 },
        patient: { pallor: 0, mental: 0, rr: 18, neck: 0, urine: 0.1, conc: 0.3 },
        info: { story: '67, 60 kg, fell on her chin. No fracture on CT.', plan: 'Collar, MRI, bladder scan, help with eating' } },
      { id: 'c', label: 'Mr. P: T4', short: 'Mr. P', sub: 'T4, month 4', sev: 'critical', tag: 'BP attack',
        vitals: { hr: 50, sbp: 206, dbp: 114, spo2: 97, rr: 20, temp: 36.9, pleth: 0.9, rhythm: 'sinus', vc: 30 },
        patient: { pallor: 0, mental: 1, rr: 20, neck: 0, urine: 0.02, conc: 0.6, sweat: 0.8, flush: 0.7 },
        info: { story: '38, back in the ICU for pneumonia. Usual BP 102/60.', plan: 'Sit up, loosen, catheter' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'face', title: 'Face', short: 'Face', look: ['Can he finish a sentence?'], now: ['Two words, then a breath. “I’m… tired.”', '“My hands burn. I dropped my cup.”', 'Red, sweating, pounding headache, stuffy nose'] },
      { id: 'chest', x: 330, y: 70, ax: 290, ay: 178, icon: 'lungs', title: 'Chest and belly', short: 'Chest', look: ['Do they rise together?'], now: ['Belly goes out, chest sinks in. No real cough', 'Even, strong cough', 'Clear, cough weak. Goosebumps below the nipples'] },
      { id: 'arms', x: 520, y: 130, ax: 330, ay: 224, icon: 'hand', title: 'Arms and legs', short: 'Limbs', look: ['Move and feel, both sides'], now: ['Bends elbows only. Legs warm, dry, floppy, no reflexes', 'Hands weak, legs strong', 'Legs stiff, pale, cold'] },
      { id: 'urine', x: 470, y: 320, ax: 380, ay: 262, icon: 'spbag', title: 'Urine bag', short: 'Urine', look: ['Look at the tube, not only the bag'], now: ['40 mL/h', 'No catheter. Scan shows 520 mL: she can’t feel it', 'Empty for 3 hours. The tube is kinked'] }
    ]
  };

  /* ---------- 11) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'spup', label: 'The level climbs', when: 'first days', sev: 'critical', signs: ['Yesterday C6, today he can’t lift the wrist'], do: ['<b>Say:</b> “His level went up from C6 to C5. Vital capacity 14. Come now.”'] },
      { icon: 'lungs', label: 'Quiet, short sentences', when: 'neck injury', sev: 'critical', signs: ['Vital capacity under 15 mL/kg, NIF weaker than −20, CO₂ up'], do: ['Airway team. Head held in line. No succinylcholine after day 2–3'] },
      { icon: 'pulse', label: 'Heart rate drops with suction', when: 'mostly first 2 weeks', sev: 'critical', signs: ['HR under 40, a pause'], do: ['Stop, 100% oxygen, atropine per order, pads on'] },
      { icon: 'warn', label: 'Pounding headache, red face', when: 'T6 or above', sev: 'critical', signs: ['Systolic more than 20 over his usual'], do: ['<b>Sit up. Loosen. Bladder, bowel, skin.</b> New or unstable spine? Ask before sitting him up. 150 or more: drug per order'] },
      { icon: 'blood', label: 'Low BP with a fast heart', when: 'after trauma', sev: 'severe', signs: ['Cool, pale: does not fit neurogenic shock'], do: ['Think bleeding. Ultrasound or CT, blood'] }
    ]
  };

  /* ---------- 12) mini case ---------- */
  D.case = {
    title: 'Mr. R, 29, 80 kg',
    intro: 'Dived into a shallow pool. C5 fracture. Bends his elbows, nothing below. Collar on. Vital capacity 1,520 mL.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }, { key: 'vc', label: 'Vital cap', unit: 'mL/kg' }],
    ranges: { hr: { lo: 60, hi: 100, critLo: 40 }, map: { lo: 75, hi: 105, critLo: 65, critHi: 130 }, spo2: { lo: 94, critLo: 90 }, rr: { lo: 12, hi: 22, critHi: 30 }, vc: { lo: 21, hi: 80, critLo: 15 } },
    start: { hr: 52, sbp: 88, dbp: 50, spo2: 96, rr: 22, vc: 19 },
    steps: [
      { label: 'Low BP', cue: 'Warm, dry skin. A coworker says: “Neurogenic shock, start the pressor.” What do you make sure of first?', options: [
        { text: 'That bleeding has been ruled out', ok: true, why: 'He can’t feel a belly injury. Ultrasound and CT: no bleeding. Now the slow heart fits.' },
        { text: 'That he gets a high-dose steroid drip', why: 'Not routine, and it does not fix the BP.' },
        { text: 'That he sits up to 60 degrees', why: 'His spine is not stable, and BP would fall more.' },
        { text: 'That his legs have normal reflexes', why: 'They will be silent now: spinal shock. That doesn’t tell you about bleeding.' }] },
      { label: 'Raise MAP', cue: '1 L of fluid is in. MAP is still 63. The order says MAP 85–90. What fits best?', options: [
        { text: 'Two more liters of fluid', why: 'Too much fluid ends up in lungs that can’t cough.' },
        { text: 'Phenylephrine, because the heart is slow', why: 'It can slow the heart even more.' },
        { text: 'Norepinephrine, to the MAP goal', ok: true, why: 'It tightens the vessels and helps the heart rate. MAP 87.' },
        { text: 'Nothing yet: a young man can live with 63', why: 'The bruised cord needs blood flow now.' }], after: { hr: 64, sbp: 118, dbp: 72 } },
      { label: 'Breathing', cue: 'Six hours later. SpO₂ 95%. He speaks two words per breath. Vital capacity is now 1,120 mL. What do you do?', vitals: { rr: 32, spo2: 95, vc: 14 }, options: [
        { text: 'Give 4 L of oxygen and recheck in the morning', why: 'Oxygen hides the problem. The muscle is failing.' },
        { text: 'Call now for a planned intubation', ok: true, why: '1,120 ÷ 80 = 14 mL/kg, down from 19. Calm and planned, head held in line.' },
        { text: 'Give lorazepam, because he looks anxious', why: 'A sedative can stop the breathing he has left.' },
        { text: 'Sit him up high to open the lungs', why: 'His spine is unstable, and tetraplegic patients often breathe better flat.' }], after: { rr: 16, spo2: 99, vc: 14 } },
      { label: 'Suction', cue: 'Day 3, on the ventilator. You suction. The heart rate falls from 62 to 34. What first?', vitals: { hr: 34, sbp: 84, dbp: 48, spo2: 88 }, options: [
        { text: 'One more quick pass, then let him rest', why: 'The catheter and the low oxygen are the cause.' },
        { text: 'Start chest compressions at once', why: 'He has a pulse and a BP. Take away the cause first.' },
        { text: 'Silence the alarm: this is normal for him', why: 'It can end in asystole.' },
        { text: 'Stop, 100% oxygen, atropine per order', ok: true, why: 'Heart rate 74. Next time: oxygen before every pass, atropine at the bedside.' }], after: { hr: 74, sbp: 116, dbp: 72, spo2: 98 } },
      { label: 'Month 5', cue: 'He is back for a kidney stone. Sudden pounding headache, red face. His usual BP is 106/64. What is your first move?', vitals: { hr: 50, sbp: 210, dbp: 112, spo2: 97, rr: 20, vc: 28 }, options: [
        { text: 'Lay him flat and get a head CT', why: 'Flat makes the BP worse.' },
        { text: 'Give a pain pill and dim the light', why: 'This is not a migraine. He can bleed into the brain.' },
        { text: 'Sit him up, loosen, then check the catheter', ok: true, why: 'A stone had blocked the catheter. New catheter, 650 mL, and the BP falls.' },
        { text: 'Start a slow, long-acting BP pill', why: 'Too slow now, and too strong once the trigger is gone.' }], after: { hr: 70, sbp: 108, dbp: 64 } }
    ],
    summary: '<b>Take-home:</b> rule out bleeding, hold the MAP, <b>trust the vital capacity, not the SpO₂</b>, oxygen before suction. And months later: sit up, loosen, find the trigger.'
  };

  /* ---------- 13) quiz ---------- */
  D.quiz = [
    { tag: 'Breathing', plan: [TP.sci, TP.emerg],
      q: 'A patient with a C5 injury weighs 70 kg. Vital capacity was 1,600 mL at noon and is 980 mL at 18:00. SpO₂ is 95%. What should the nurse do?',
      options: ['Recheck at midnight, because the SpO₂ is fine', 'Call now: he may need a planned intubation', 'Raise the head of the bed to 60 degrees', 'Ask for a mild sedative so he can rest'], answer: 1,
      why: '980 ÷ 70 = 14 mL/kg, down from 23. Under 15 is a warning for respiratory failure, and SpO₂ falls late. His spine is not cleared for sitting up.' },
    { tag: 'Which shock?', plan: [TP.sci, TP.ns],
      q: 'Three hours after a C6 injury: BP 82/44, HR 50, skin warm and dry. CT shows no bleeding. What explains the BP?',
      options: ['Blood loss into the belly, not seen yet', 'Spinal shock: the reflexes are gone', 'A heart attack from the trauma', 'Neurogenic shock: BP nerves are cut'], answer: 3,
      why: 'Low BP with a slow heart and warm, dry skin fits lost BP nerves. Spinal shock means lost reflexes, not low BP. Bleeding usually gives a fast heart and cool skin.' },
    { tag: 'First move', plan: [TP.sci, TP.emerg],
      q: 'A patient with a T3 injury from last year has a pounding headache. BP is 198/108 (usual 100/60), HR 52. What comes FIRST?',
      options: ['Sit the patient up and lower the legs', 'Check the rectum for hard stool', 'Put nitroglycerin paste on the chest', 'Send urine for a culture'], answer: 0,
      why: 'Autonomic dysreflexia. Sitting up lowers BP within seconds. Then loosen clothes and check the bladder. Drug and bowel check come after that.' },
    { tag: 'Pattern', plan: [TP.sci],
      q: 'A 72-year-old falls forward onto his chin. He walks to the bathroom but can’t button his shirt. Which pattern fits?',
      options: ['Anterior cord', 'Brown-Séquard', 'Central cord', 'Cauda equina'], answer: 2,
      why: 'Arms weaker than legs after the neck bends back: central cord. Anterior cord takes the legs too. Brown-Séquard is one-sided. Cauda equina hits legs, saddle and bladder.' },
    { tag: 'Suction', plan: [TP.sci, TP.emerg],
      q: 'Day 4 after a C4 injury, on a ventilator. The heart rate fell to 38 with the last suction. What should the nurse do before the next pass?',
      options: ['Give oxygen first and have atropine ready', 'Suction longer, so fewer passes are needed', 'Give a dose of phenylephrine', 'Stop suctioning until next week'], answer: 0,
      why: 'Low oxygen plus the catheter triggers the vagus nerve, and nothing answers it. Oxygen first and a short pass prevent it. Phenylephrine can slow the heart more. Mucus still has to come out.' },
    { tag: 'Drug danger', plan: [TP.sci],
      q: 'Day 9 after a T2 injury. The patient needs an emergency tube. Which drug should the nurse speak up about?',
      options: ['Rocuronium', 'Etomidate', 'Fentanyl', 'Succinylcholine'], answer: 3,
      why: 'From about day 2–3 on, muscles without nerve signals can release a lot of K⁺ after succinylcholine. The heart can stop. Rocuronium does not do this.' },
    { tag: 'Log roll', plan: [TP.act],
      q: 'Four nurses roll a patient with an uncleared neck injury. A fifth checks the skin. Who gives the count?',
      options: ['The one at the hips', 'The one who holds the head', 'The one who checks the skin', 'The one with the most years'], answer: 1,
      why: 'The head holder feels and controls the neck, so nobody moves before that voice. The fifth person looks at the back.' },
    { tag: 'Still too high', plan: [TP.sci, TP.emerg],
      q: 'Dysreflexia, C7 injury. The patient sits up, clothes are loose, the catheter drains well. BP is still 172/96. You suspect hard stool. What is next?',
      options: ['Lay the patient flat and remove the stool', 'Wait 30 minutes and measure BP again', 'Give the ordered fast-acting BP drug', 'Change the catheter to a larger size'], answer: 2,
      why: 'At 150 or more, lower the BP before you lay the patient down and touch the rectum, because both can push it higher. Then numbing jelly, wait, and check gently.' }
  ];

  D.refs = {
    list: [
      'Consortium for Spinal Cord Medicine. Evaluation and management of autonomic dysreflexia and other autonomic dysfunctions: preventing the highs and lows. Clinical practice guideline, 2020. PMCID PMC8152175.',
      'The 2023 AO Spine-Praxis guidelines in acute spinal cord injury: what have we learned? What are the critical knowledge gaps and barriers to implementation? Global Spine J. 2024. PMCID PMC10964887.',
      'Kwon BK, Tetreault LA, Martin AR, et al. A clinical practice guideline for the management of patients with acute spinal cord injury: recommendations on hemodynamic management. Global Spine J. 2024;14(3 suppl):187S-211S.',
      'Respiratory management in the patient with spinal cord injury. Biomed Res Int. 2013;2013:168757. PMCID PMC3781830.',
      'Fehlings MG, et al. A clinical practice guideline for the management of patients with acute spinal cord injury: recommendations on the use of methylprednisolone sodium succinate. Global Spine J. 2017.',
      'Consortium for Spinal Cord Medicine. Mental health disorders, substance use disorders, and suicide in adults with spinal cord injury. Clinical practice guideline. PMCID PMC8152173.',
      'Queensland Spinal Cord Injuries Service. Ventilation support; Venous thromboembolism prophylaxis. qscis.health.qld.gov.au',
      'University of Arkansas for Medical Sciences. SCI: autonomic dysreflexia (guideline). 2026. idhi.uams.edu',
      'Lilly Medical. Can Cialis (tadalafil) be administered concomitantly with nitrates? medical.lilly.com',
      'Ditunno JF, et al. Spinal shock revisited: a four-phase model. Spinal Cord. 2004;42:383-395.',
      'Central cord syndrome. StatPearls. PMID 28722961.', 'Succinylcholine. OpenAnesthesia. openanesthesia.org',
      'Denver Health. Spinal cord injury clinical care guideline. 2019. denverhealth.org',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): three papers were read in full: the dysreflexia guideline, the 2024 AO Spine-Praxis summary (MAP, surgery time) and the breathing review. Everything else comes from abstracts or search extracts. Sources differ on: the MAP goal (85–90, or a wider 75–80 to 90–95), steroids, how long clot prevention lasts, when succinylcholine becomes unsafe (about 48–72 hours), and how long to wait with a nitrate after tadalafil (at least 48 hours on the US label, longer in one older notice). No source was found for tilting the whole bed with an unstable spine: ask the team. The level picture, the catheter interval and volume, and the BP steps in the simulator are common teaching or our own sketch. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, pharmacy and your institution\'s protocols.'
  };

  window.SHOCK_DATA = D;
})();
