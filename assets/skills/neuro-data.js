/*
 * Neuro check — a supporting nursing SKILL page (not a numbered test-plan item). Page data for ShockUI (assets/shock/shock.js:
 * page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags, case) + NeuroUI (assets/skills/neuro.js:
 * nkcheck, nkgcs, nkpupil, nkmotor, nklkw, nknihss, nkfreq, nksed, nkcord).
 * Audience: bedside ICU nurses. Goal: a fast, complete, repeatable neuro check, and knowing which change to call about.
 *
 * NUMBERS AND THEIR SOURCE   [F] = full text read   [S] = search summary / abstract only   [T] = common teaching, no source opened
 *   GCS eyes 1-4, verbal 1-5, motor 1-6 (total 3-15) ............... Zakaria 2020 table [F]; StatPearls NBK513298 [S]
 *     localizes = hand comes above the clavicle to a head / neck stimulus; withdraws = does not reach it ... StatPearls [S]; Zakaria [F]
 *     (Zakaria's table prints "decorticate" on the motor 2 line; extension = decerebrate = 2 per StatPearls [S], used here)
 *     intubated: V charted as T (or NT), maximum 10T; some guidance: with an untestable part give the parts, no total ... several sites [S]
 *   Stimulus: side of the finger with a pen 10-15 s; trapezius twist or brow pressure, build up over 10-20 s; brow not with orbital /
 *     facial fracture or frontal craniotomy; trapezius unreliable with high cord injury; peripheral can be a spinal reflex ... Zakaria [F]
 *     repeated sternal rub bruises ................................. Lucke-Wold 2019 [F]
 *   GCS 8 or less: airway at risk (intubate if airway not kept or GCS <= 8) ............ Viarasilpa 2024 [F]
 *   Neuro worsening: motor score drop >= 1, new less-reactive pupil, asymmetry > 2 mm, both dilated, new weakness / posturing, Cushing triad ... Viarasilpa [F]
 *     motor GCS drop >= 2 or new pupil change needs work-up ........ Musick 2021 [F]
 *     GCS drop >= 2 as the warning line ............................ ICH trials ATACH / ATACH-2 definitions, stroke studies [S]
 *   HOB 30-45 degrees, head midline ................................ Viarasilpa [F]. Page says 30.
 *   Cushing triad: high BP, slow HR, slow / irregular breathing .... Viarasilpa [F]; StatPearls NBK542246 [S]
 *   Pupils: 2-4 mm bright, 4-8 mm dark; 2-5 mm in usual testing .... StatPearls NBK603732, NBK537180 [S]
 *     physiologic anisocoria about 1 mm or less (about 10-20 %) .... StatPearls NBK470384 [S]; MSD Manual anisocoria (up to 20 %, about 1 mm) [S];
 *       other reports 8-43 % depending on the method [S]
 *     small + no reaction seen (both under 4 mm) = pons / opioids, not midbrain ... MSD Manual coma tables, LITFL, UCSF handbook [S].
 *       The 4 mm line between "small" and "midposition" is this page's own simplification; no source gives a cut-off.
 *     new Horner: rule out carotid dissection urgently, CTA / MRA ... Univ. of Michigan and Utah (Trobe), PMC10506494 [S]. Upper limit of 2 mm for
 *       the "Horner pattern" reading = this page's own simplification; bigger gaps get the "unequal, call now" reading
 *     blown = 3rd nerve; sluggish first, then fixed; midposition fixed = midbrain; pinpoint = pons ... StatPearls NBK537108, NBK560536, NBK542246 [S]; pons also Zakaria [F]
 *     oval pupil and raised ICP .................................... PMC reviews [S]. Irregular after eye surgery [T]
 *     light reflex not changed by neuromuscular blockers ........... Zakaria [F]; Pupillometry in perioperative medicine (PMC7935761) [S]
 *     opioids: small, still react .................................. PMC7935761 [S]; atropine: large ... StatPearls NBK470551 [S]
 *     ipratropium mask leak: one large pupil ....................... Pennington 2016 [F]; back to normal about 24 h (PMC6686583) [S]
 *   Strength 0-5 (MRC) ............................................. StatPearls NBK436008 [S]
 *     even weakness in all four limbs, arms worse than legs = central cord pattern ... StatPearls Central Cord Syndrome, NINDS [S]
 *   Drift: palms up, eyes closed; 10 s ............................. StatPearls NBK541082 [S]; 10 s from the NIHSS arm item [S]
 *   NIHSS: item ranges, arm 10 s (90 / 45 degrees), leg 5 s (30 degrees), total 0-42 ... NINDS form [S]; gaze / visual / face / language ranges PMC9696547 [S]
 *     item 11: severe visual loss with normal touch scores normal, so sight does not count for Mr. D; touch alone = 1 ... BMC Neurology 2021, table 1
 *       (doi 10.1186/s12883-021-02499-9) [S]
 *   HOB with low BP (ask first) / spine precautions (tilt the whole bed); speaking valve = score the words ... [T]
 *   After thrombolysis: BP + neuro every 15 min for 2 h, every 30 min for 6 h, hourly to 24 h; keep BP <= 180/105; severe headache, acute
 *     hypertension, nausea, vomiting, worse exam = stop alteplase, emergency CT ... 2026 AHA/ASA guideline, Table 7 (Prabhakaran) [S: search extracts of the guideline]
 *     8 + 12 + 16 = 36 checks (arithmetic checked)
 *     Low-intensity monitoring for mild stroke (OPTIMIST) .......... PMC6900650 [S]
 *   IV thrombolysis window 4.5 h from last known well; glucose before it; treat glucose < 60 mg/dL ... 2026 AHA/ASA guideline [S]
 *   Sedation stop: not with raised ICP, status epilepticus, barbiturates, marked hyperthermia ........ Musick 2021 [F]
 *     never stop sedation while a paralytic is working; glucose / airway / suction first actions; seizure first aid; transport kit; SBAR wording ... [T]
 *   Cord: C3-C5 phrenic / diaphragm (StatPearls NBK448146 [S]); C6 thumb, T4 nipple, T10 navel (StatPearls NBK535401 [S]);
 *     C5 elbow bend, C6 wrist up, C7 elbow straight, C8 grip, L2 hip, L3 knee (ISNCSCI, PMC3232636 [S])
 * NIHSS is a US government instrument; its items are described here in brief original words. GCS wording is our own.
 * Test-plan wording in D.exam is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026. Fictional patients only.
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Neuro check' }],
    end: 'Done with the neuro check?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Neurogenic shock', href: '../shock/distributive.html#neurogenic', icon: 'bolt' }
    ]
  };

  D.page = {
    title: 'Neuro Check in 5 Steps',
    lead: 'Do it fast, do it the same way, spot the change, make the call.',
    eyebrow: 'Neurological · Skill',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#2b3f82', '#7048e8'],
    chips: [{ label: 'GCS', nl: '15' }, { label: 'Pupils', nl: '2–5 mm, brisk' }],
    sections: [
      { id: 'check', nav: '5 steps', title: 'The 5-step neuro check', sub: 'Same order, every time. Tap a number.', components: ['nkcheck'] },
      { id: 'gcs', nav: 'GCS', title: 'Glasgow Coma Scale', sub: 'Tap a response. The patient shows it.', components: ['nkgcs'] },
      { id: 'pupils', nav: 'Pupils', title: 'Pupil lab', sub: 'Pick a pattern, or set each eye yourself.', components: ['nkpupil'] },
      { id: 'motor', nav: 'Strength', title: 'Arms and legs', sub: 'Always compare right with left.', components: ['nkmotor'] },
      { id: 'stroke', nav: 'Stroke', title: 'Could it be a stroke?', sub: 'Spot it, time it, score it.', components: ['points@befast', 'nklkw', 'nknihss', 'nkfreq'] },
      { id: 'sedated', nav: 'Sedated', title: 'Sedated or paralyzed', sub: 'You can still check something.', components: ['nksed'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: call now', sub: 'What you see and what to say. Tap to open.', components: ['redflags', 'points@first'] },
      { id: 'cord', nav: 'Spine', title: 'Spinal cord check', sub: 'Level, strength, breathing.', components: ['nkcord'] },
      { id: 'case', nav: 'Case', title: 'Mini case: the night shift', sub: 'Read each check against the last one.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions.', components: ['quiz', 'exam'] }
    ]
  };

  /* ---------- 1) five steps ---------- */
  var OK = { eyes: 4, verbal: 1, mR: 1, mL: 1, stim: '' };
  function fig(o) { return Object.assign({}, OK, o); }
  D.nkcheck = {
    steps: [
      { label: 'Awake?', title: 'How awake?', pin: [100, 40], fig: fig({ verbal: 5, say: 'I’m in the|hospital.' }), ask: 'Walk in quietly and watch. Then speak. Ask name, place, month and why they are here.', look: 'Alert, sleepy, or hard to wake? Is it <b>harder than last time</b>?', chart: 'Alert. Oriented to person, place, time, situation.' },
      { label: 'GCS', title: 'GCS: eyes, words, movement', pin: [84, 104], fig: fig({ mR: 6 }), ask: 'Say “show me two fingers”. Use pressure only if there is no response to voice.', look: 'The <b>best</b> response for eyes, verbal and motor.', chart: 'GCS 15 (E4 V5 M6).' },
      { label: 'Pupils', title: 'Pupils', pin: [218, 112], fig: fig({ torch: true }), ask: 'Dim the room. Bring the light in from the side, one eye at a time.', look: '<b>Size</b> in mm, <b>equal</b>, <b>round</b>, how <b>fast</b> they shrink.', chart: 'R 3 mm, L 3 mm, round, brisk.' },
      { label: 'Face, arms, legs', title: 'Face, arms and legs', pin: [30, 200], fig: fig({ arms: 'out', eyes: 1 }), ask: '“Smile. Close your eyes and hold your arms out, palms up.” Then lift each leg.', look: 'Uneven smile, a drifting arm, one side weaker.', chart: 'Face even. Arms and legs 5/5, no drift.' },
      { label: 'Speech, reflexes', title: 'Speech and brainstem', pin: [160, 128], fig: fig({ verbal: 5, say: 'Today is a|sunny day.' }), ask: 'Awake: repeat a sentence. Not awake: watch for a <b>cough</b> with suction, a <b>blink</b> when the eye is touched (per policy), and the breathing pattern.', look: 'Slurred or wrong words. A cough or blink that is <b>gone</b>.', chart: 'Speech clear. (Not awake: cough present, blinks to lash touch.)' }
    ]
  };

  /* ---------- 2) GCS ---------- */
  D.nkgcs = {
    eyes: [
      { v: 4, label: 'Open', tip: 'Open before you speak or touch.' },
      { v: 3, label: 'To voice', tip: 'Open when you speak. Speak up: is a hearing aid out?' },
      { v: 2, label: 'To pressure', tip: 'Open only when you press a fingertip.' },
      { v: 1, label: 'None', tip: 'Never open. Swollen shut? Chart “not testable”, not 1.' }
    ],
    verbal: [
      { v: 5, label: 'Oriented', say: 'I’m in the|hospital.', tip: 'Right name, place and month.' },
      { v: 4, label: 'Confused', say: 'It’s 1987.|Is this work?', tip: 'Sentences, but wrong answers.' },
      { v: 3, label: 'Words', say: 'Table! No...|Tuesday.', tip: 'Single words that do not fit. No real sentence.' },
      { v: 2, label: 'Sounds', say: 'Mmmnnh...', tip: 'Moans or groans, no words.' },
      { v: 1, label: 'None', say: '', tip: 'No sound at all, and no tube in the way.' },
      { v: 'T', label: 'Tube', say: '', tip: 'Intubated, or a trach that blocks speech: write T, not 1. Total = eyes + motor, then T. Talks with a speaking valve? Score the words.' }
    ],
    motor: [
      { v: 6, label: 'Obeys', tip: 'Does what you ask: “show two fingers”. A squeeze can be only a reflex: also ask to <b>let go</b>.' },
      { v: 5, label: 'Localizes', tip: 'The hand <b>comes up above the collarbone</b> to find and push away your hand.' },
      { v: 4, label: 'Withdraws', tip: 'The elbow bends fast and the arm <b>pulls away</b>. It never reaches your hand.' },
      { v: 3, label: 'Abnormal flexion', tip: '<b>Curls in</b>: slow bend, arm to the chest, wrist bent, fist. Also called decorticate. Call.' },
      { v: 2, label: 'Extension', tip: '<b>Pushes out</b>: straight stiff arm, palm turned out. Also called decerebrate. Worse than curling in. Call.' },
      { v: 1, label: 'None', tip: 'No movement. First rule out paralytics, deep sedation and cord injury.' }
    ],
    stims: [
      { id: 'look', label: 'Look', tip: 'Watch first. No talking, no touching.' },
      { id: 'talk', label: 'Speak', tip: 'Normal voice, then loud. Give one simple command.' },
      { id: 'finger', label: 'Fingertip', tip: '<b>Peripheral.</b> Pen on the <b>side</b> of the finger, 10–15 s, build up slowly. Best for <b>eyes</b>. A pull-back here can be only a spinal reflex.' },
      { id: 'trap', label: 'Trapezius', tip: '<b>Central.</b> Pinch and twist the muscle at the neck and shoulder, build up over 10–20 s. Best for <b>motor</b>. Not reliable with a high cord injury.' },
      { id: 'brow', label: 'Brow', tip: '<b>Central.</b> Thumb on the notch above the eye. <b>Never</b> with face or eye socket fractures or a frontal craniotomy. Avoid sternal rubs: they bruise.' }
    ],
    cases: [
      { who: 'Mr. B', clue: 'Eyes closed until you call his name. Says it is 1987. Shows two fingers when asked.', eyes: 3, verbal: 4, mR: 6, mL: 1, stim: '', why: 'Opens to voice (3), wrong answers in sentences (4), obeys (6).' },
      { who: 'Ms. C', long: true, clue: 'Eyes open only to fingertip pressure. Moans. With brow pressure her right hand comes up and pushes yours away.', eyes: 2, verbal: 2, mR: 5, mL: 1, stim: 'brow', why: 'To pressure (2), sounds (2), the hand finds yours (5 = localizes).' },
      { who: 'Mr. E', clue: 'Intubated, sedation off. Eyes open, tracks you, shows two fingers.', eyes: 4, verbal: 'T', mR: 6, mL: 1, stim: '', why: 'Eyes 4 + motor 6 = <b>10T</b>, the top score with a tube.' },
      { who: 'Ms. F', long: true, clue: 'No eye opening. No sound. With a trapezius pinch her right arm pulls away, her left arm curls to her chest.', eyes: 1, verbal: 1, mR: 4, mL: 3, stim: 'trap', why: 'Arms differ: score the <b>better</b> one (4). Chart both. A side that is worse is a red flag.' },
      { who: 'Mr. G', clue: 'Intubated. No eye opening. With a trapezius pinch both arms go straight and stiff, palms out.', eyes: 1, verbal: 'T', mR: 2, mL: 2, stim: 'trap', why: 'Stiff and straight = extension (2). 1 + 2 = <b>3T</b>. New? Call now.' }
    ]
  };

  /* ---------- 3) pupils ---------- */
  D.nkpupil = {
    presets: [
      { label: 'Normal', r: [3, 'brisk'], l: [3, 'brisk'] },
      { label: 'One blown', r: [7, 'fixed'], l: [3, 'brisk'] },
      { label: 'Pinpoint', r: [1, 'slow'], l: [1, 'slow'] },
      { label: 'Mid, fixed', r: [5, 'fixed'], l: [5, 'fixed'] },
      { label: 'Slightly off', r: [3.5, 'brisk'], l: [3, 'brisk'] },
      { label: 'Horner', r: [4, 'brisk'], l: [2.5, 'brisk', 'round', 1] },
      { label: 'Neb leak', r: [3, 'brisk'], l: [7, 'fixed'], note: '<b>Awake and talking on an ipratropium neb?</b> Mist leaking from the mask can blow one pupil. Still call: it is a drug effect only after the team has ruled out the brain.' },
      { label: 'Both blown', r: [8, 'fixed'], l: [8, 'fixed'] }
    ],
    drugs: [
      { icon: 'syringe', label: 'Opioids:', text: 'both small, still react.' },
      { icon: 'syringe', label: 'Atropine IV:', text: 'both large.' },
      { icon: 'lungs', label: 'Ipratropium neb:', text: 'one large pupil from a mask leak.' },
      { icon: 'eye', label: 'Eye drops:', text: 'large or small. Ask and chart it.' },
      { icon: 'bed', label: 'Paralytics:', text: 'do <b>not</b> stop the light reflex.' }
    ]
  };

  /* ---------- 4) motor ---------- */
  D.nkmotor = { grades: ['No movement', 'Flicker only', 'Slides on the bed', 'Lifts, no push', 'Pushes, but weak', 'Full strength'] };

  /* ---------- 5) stroke ---------- */
  D.befast = {
    items: [
      { icon: 'user', label: 'Balance', sev: 'severe', text: 'Sudden dizziness, falling to one side, clumsy hand.' },
      { icon: 'eye', label: 'Eyes', sev: 'severe', text: 'Sudden loss of vision, double vision, eyes stuck to one side.' },
      { icon: 'face', label: 'Face', sev: 'critical', text: 'Smile is uneven.' },
      { icon: 'hand', label: 'Arm', sev: 'critical', text: 'One arm drifts or will not lift. Check the legs too.' },
      { icon: 'speech', label: 'Speech', sev: 'critical', text: 'Slurred, wrong words, or no words.' },
      { icon: 'clock', label: 'Time', sev: 'critical', text: '<b>Any one new sign = stroke alert.</b> Get the last known well and a glucose. Below 60 mg/dL: treat it, then recheck.' }
    ]
  };
  D.nklkw = {
    title: 'When was he last known well?',
    intro: 'Mr. D, 68, inpatient. It is 06:10 and his left arm is weak. Tap the right time.',
    events: [
      { time: '22:00', text: 'Laughing with his daughter', why: 'He was well then, but someone saw him well <b>later</b>.' },
      { time: '00:30', text: 'Nurse check: awake, clear speech, strong hands', ok: true, why: '<b>Last known well = 00:30.</b> That is 5 h 40 min ago, past the usual 4.5 h window for a clot-buster. Call anyway: other treatments may still fit.' },
      { time: '04:00', text: 'Charted “sleeping”. Not woken', why: 'Asleep is not “well”: nobody checked him. A real check here could have saved 3 h 30 min on the clock.' },
      { time: '06:10', text: 'Found with slurred speech, weak left arm', why: 'That is the time he was <b>found</b>, not the time he was last well.' }
    ]
  };
  D.nknihss = {
    intro: '<b>NIHSS: 15 scores, 0 to 42.</b> Higher = worse. Score Mr. D. <b>Certification is required to score it officially.</b>',
    items: [
      { n: '1a', label: 'Alertness', max: 3, test: 'Is he awake?', find: 'is wide awake.', score: 0, why: 'Alert = 0.' },
      { n: '1b', label: 'Questions', max: 2, test: 'What month is it? How old are you?', find: 'gets both right.', score: 0, why: 'One point for each wrong answer.' },
      { n: '1c', label: 'Commands', max: 2, test: 'Open and close your eyes. Make a fist with the good hand.', find: 'does both.', score: 0, why: 'One point for each command not done.' },
      { n: '2', label: 'Gaze', max: 2, test: 'Follow my finger side to side.', find: 'looks right. Going left, his eyes stop just past the middle.', score: 1, why: 'Partly limited = 1. Forced to one side = 2.' },
      { n: '3', label: 'Vision', max: 3, test: 'Count fingers in each corner, one eye at a time.', find: 'misses every finger on his left side.', score: 2, why: 'Half the view is gone = 2. Partly gone = 1. Both sides blind = 3.' },
      { n: '4', label: 'Face', max: 3, test: 'Show your teeth, raise your brows, shut your eyes.', find: 'has a slightly flat left cheek and a mildly uneven smile.', score: 1, why: 'Mild = 1. Lower face clearly weak = 2. Whole side = 3.' },
      { n: '5a', label: 'Left arm', max: 4, test: 'Arm out, palm down, 10 seconds.', find: 'lifts it, but it falls to the bed in 4 seconds.', score: 2, why: 'Drifts but stays off the bed = 1. Some effort, falls to the bed = 2. Cannot lift = 3. No movement = 4.' },
      { n: '5b', label: 'Right arm', max: 4, test: 'Same test, other side.', find: 'holds it for 10 seconds.', score: 0, why: 'No drift = 0.' },
      { n: '6a', label: 'Left leg', max: 4, test: 'Lying flat, leg up 30°, 5 seconds.', find: 'lifts it, it sinks a little but stays off the bed.', score: 1, why: 'Drift that stays off the bed = 1.' },
      { n: '6b', label: 'Right leg', max: 4, test: 'Same test, other side.', find: 'holds it for 5 seconds.', score: 0, why: 'No drift = 0.' },
      { n: '7', label: 'Coordination', max: 2, test: 'Finger to nose. Heel to shin.', find: 'is slow on the left, but only as much as the weakness explains.', score: 0, why: 'Score only clumsiness that is <b>more</b> than the weakness.' },
      { n: '8', label: 'Feeling', max: 2, test: 'Light pinprick on face, arms, legs.', find: 'says the left side feels duller.', score: 1, why: 'Less feeling = 1. No feeling at all = 2.' },
      { n: '9', label: 'Language', max: 3, test: 'Describe a picture, name things, read a line.', find: 'uses the right words and names everything.', score: 0, why: 'This is about <b>finding words</b>, not slurring.' },
      { n: '10', label: 'Slurring', max: 2, test: 'Read or repeat a few words.', find: 'slurs, but you understand him.', score: 1, why: 'Understandable = 1. Not understandable = 2.' },
      { n: '11', label: 'Neglect', max: 2, test: 'Touch both hands at once, eyes closed.', find: 'feels only the right. Touched alone, he feels the left. Sight cannot be tested here: he already lost his left view.', score: 1, why: 'One sense ignored = 1. More than one = 2.' }
    ],
    end: 'His total is <b>10</b>. Left side weak, looks right, ignores the left: think <b>right</b> brain. Report the change, not only the total.'
  };
  D.nkfreq = {
    title: 'How often?',
    intro: '<b>As ordered</b>, and any time something looks off. After a clot-buster (thrombolysis), check neuro and BP:',
    segs: [
      { every: 'every 15 min', label: 'first 2 hours', n: 8, span: 2 },
      { every: 'every 30 min', label: 'next 6 hours', n: 12, span: 6 },
      { every: 'every hour', label: 'until 24 hours', n: 16, span: 16 }
    ],
    note: 'Keep BP at or below 180/105. <b>Bad headache, vomiting, BP jump or a worse exam:</b> stop alteplase if still running, call, emergency CT.'
  };

  /* ---------- 6) sedated ---------- */
  D.nksed = {
    cols: ['Sedated', 'Tube, awake', 'Paralyzed'],
    rows: [
      { label: 'Pupils', icon: 'eye', cells: ['y', 'y', 'y'], why: 'The light reflex works through sedation and paralytics. Opioids make the pupils small. <b>In a paralyzed patient this is your main check.</b>' },
      { label: 'Eyes, waking', icon: 'user', cells: ['p', 'y', 'n'], why: 'Chart the sedation score next to the GCS, so the next nurse knows what was on board.' },
      { label: 'Arms and legs', icon: 'hand', cells: ['p', 'y', 'n'], why: 'Sedated: a central stimulus may still show movement. Paralyzed: “no movement” means nothing about the brain.' },
      { label: 'Words', icon: 'speech', cells: ['n', 'n', 'n'], why: 'With a tube, chart T. Awake: yes / no nods, writing or a board.' },
      { label: 'Cough, blink', icon: 'lungs', cells: ['p', 'y', 'n'], why: 'Deep sedation can dull them. Paralytics take them away.' },
      { label: 'HR, BP, ICP', icon: 'pulse', cells: ['y', 'y', 'y'], why: 'A jump in BP with a slow heart rate counts in every patient. Paralyzed patients can seize with no movement: ask about EEG.' }
    ],
    hold: { title: 'Stopping sedation for a check needs an order.', text: 'Usually <b>not</b> with high ICP, nonstop seizures, a barbiturate coma or high fever. <b>Never stop sedation while a paralytic is working.</b>' }
  };

  /* ---------- 7) red flags ---------- */
  function say(t) { return '<b>Say:</b> “' + t + '”'; }
  D.redflags = {
    labels: { signs: 'You see', do: 'You say and do' },
    items: [
      { icon: 'gauge', label: 'GCS down by 2 or more', when: 'Or down 1 in motor', sev: 'critical', signs: ['Harder to wake than last check', 'Stops obeying, or one arm changes'], do: [say('GCS was 14 at 20:00, now 12. She no longer opens her eyes on her own. I need you here now.'), 'Repeat the whole check yourself. Glucose and SpO₂.'] },
      { icon: 'eye', label: 'New unequal pupil', when: 'Or one that stops reacting', sev: 'critical', signs: ['One pupil bigger, slow or fixed', 'Often sleepier, weak on the other side'], do: [say('His right pupil went from 3 to 6 mm and is fixed. I am worried about herniation.'), 'Rapid response or neuro alert. Prepare for CT.'] },
      { icon: 'pulse', label: 'Cushing triad', when: 'Late sign: minutes matter', sev: 'critical', signs: ['<b>BP up</b>, wide pulse pressure', '<b>Heart rate down</b>', '<b>Breathing slow or irregular</b>'], do: [say('BP is 210/90, heart rate 48, breathing irregular. This looks like Cushing triad.'), 'Do not just treat the BP number: it may be feeding the brain.', 'Mannitol or hypertonic saline, airway: per order.'] },
      { icon: 'hand', label: 'New posturing', when: 'Arms curl in or push out', sev: 'critical', signs: ['Curls in (M3) or stiffens out (M2)', 'May look like a seizure'], do: [say('He localized an hour ago. Now both arms extend.'), 'Airway first. Rapid response. Prepare for CT.'] },
      { icon: 'zap', label: 'New seizure', when: 'Or not waking up after one', sev: 'severe', signs: ['Jerking, staring, eyes forced to one side', 'Lip smacking or twitching that will not stop'], do: [say('New seizure, started at 02:14, still going. Airway is open. Glucose is 104.'), 'Time it. Turn to the side. Oxygen, suction. Nothing in the mouth.', 'Benzodiazepine per order or protocol.'] },
      { icon: 'bolt', label: 'Sudden, severe headache', when: '“Worst of my life”', sev: 'severe', signs: ['Peaks in seconds to minutes', 'Vomiting, stiff neck, sleepy'], do: [say('Sudden worst headache of her life at 13:05, now vomiting and sleepy.'), 'Think bleeding. Call before you treat the pain. Quiet room, BP, prepare for CT.'] }
    ]
  };
  D.first = {
    items: [
      { icon: 'lungs', label: 'Airway', sev: 'critical', text: 'Open it, suction, oxygen if SpO₂ is low. <b>GCS 8 or less:</b> expect intubation.' },
      { icon: 'phone', label: 'Call', sev: 'critical', text: 'Rapid response, stroke or neuro alert. Stay with the patient. Say what it <b>was</b> and what it is <b>now</b>.' },
      { icon: 'pillow', label: 'HOB 30°', sev: 'severe', text: 'Helps blood drain from the brain. <b>Spine precautions:</b> keep the spine straight and tilt the whole bed. <b>Low BP:</b> ask before you raise the head.' },
      { icon: 'user', label: 'Neck straight', sev: 'severe', text: 'Head in the middle. Loosen a tight collar or tube tie.' },
      { icon: 'drop', label: 'Glucose', sev: 'severe', text: 'Low sugar can look just like a stroke. It takes one minute.' },
      { icon: 'scan', label: 'CT ready', sev: 'severe', text: 'Monitor, oxygen, airway bag, a working IV. Bring the anticoagulant list. The nurse goes too.' }
    ]
  };

  /* ---------- 8) cord ---------- */
  D.nkcord = {
    start: 0,
    intro: 'Touch down both sides. Find the last level that feels normal. <b>Level moving up = call now.</b>',
    levels: [
      { id: 'C4', label: 'C4: neck', y: 58, arms: true, sev: 'critical', feel: 'top of the shoulders and up.', move: 'can shrug. Arms and legs do not move.', breathe: '<b>danger.</b> C3 to C5 run the diaphragm. Watch rate, depth, cough and CO₂.' },
      { id: 'T4', label: 'T4: nipple line', y: 84, sev: 'severe', feel: 'down to the nipples.', move: 'arms strong, legs do not move.', breathe: 'weak chest and belly muscles, weak cough. Low BP with a slow heart rate: think neurogenic shock.' },
      { id: 'T10', label: 'T10: navel', y: 128, sev: 'moderate', feel: 'down to the navel.', move: 'arms strong, legs do not move.', breathe: 'mostly fine, cough a bit weak.' },
      { id: 'L2', label: 'L2: upper thigh', y: 176, sev: 'moderate', feel: 'down to the upper thigh.', move: 'lifts the hip. Knee and ankle weak.', breathe: 'normal. Check the bladder.' }
    ]
  };

  /* ---------- 9) case: Ms. R ---------- */
  var ROWS = [['20:00', '15', '4·5·6', '3 / 3', 'equal'], ['21:00', '15', '4·5·6', '3 / 3', 'equal'], ['22:00', '14', '3·5·6', '3 / 3', 'equal'], ['23:00', '13', '3·4·6', '4 slow / 3', 'L drifts'], ['23:15', '8', '2·2·4', '6 fixed / 3', 'L weaker']];
  function flow(n) {
    return '<span class="nk-flow" role="table" aria-label="Neuro flow sheet"><span role="row" class="h"><i role="columnheader">Time</i><i role="columnheader">GCS</i><i role="columnheader">E·V·M</i><i role="columnheader">Pupils R / L</i><i role="columnheader">Arms</i></span>' + ROWS.slice(0, n).map(function (r, k) {
      return '<span role="row"' + (k === n - 1 ? ' class="new"' : '') + '>' + r.map(function (c) { return '<i role="cell">' + c + '</i>'; }).join('') + '</span>';
    }).join('') + '</span>';
  }
  D.case = {
    title: 'Ms. R, 66: small subdural bleed after a fall',
    intro: 'She takes apixaban. First CT: small right-sided bleed, no surgery. Neuro checks every hour.',
    tiles: [{ key: 'gcs', label: 'GCS' }, { key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'rr', label: 'RR', unit: '/min' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    ranges: { gcs: { lo: 15, critLo: 13 } },
    start: { gcs: 15, hr: 82, sbp: 142, dbp: 76, rr: 16, spo2: 97 },
    steps: [
      { label: 'Wake her', vitals: { gcs: 14, hr: 76, sbp: 150, dbp: 76, rr: 16, spo2: 97 },
        cue: '<b>22:00.</b> She opens her eyes only when you speak, then answers correctly. Mild headache. “It’s late, let me sleep.”' + flow(3),
        options: [
          { text: 'Let her sleep and chart “sleeping”', why: 'Sleep and a growing bleed look the same from the door. Nobody can compare “sleeping” with a score.' },
          { text: 'Wake her, do all 5 steps, report the change', ok: true, why: 'A drop of 1 can be sleep or the first sign. Fully awake, she still scores E3. Tell the provider and ask for closer checks.' },
          { text: 'Give her ordered oxycodone for the headache first', why: 'An opioid now hides the exam: sleepier, smaller pupils.' }
        ] },
      { label: 'See the trend', vitals: { gcs: 13, hr: 66, sbp: 168, dbp: 78, rr: 14, spo2: 96 }, ask: 'What does the flow sheet tell you?',
        cue: '<b>23:00.</b> She thinks she is at home. The right pupil is a little bigger and slow. The left arm drifts.' + flow(4),
        options: [
          { text: 'Pupils 1 mm apart are common, so recheck in 1 hour', why: 'Only when it is <b>old</b> and brisk. This one is new and slow.' },
          { text: 'BP is the main problem, so ask for an antihypertensive', why: 'BP is climbing while the heart rate falls: that is a brain sign. Treating the number alone misses the cause.' },
          { text: 'Every line is getting worse: call for help now', ok: true, why: 'GCS down 2 since 21:00, a new slow pupil, a new drift on the other side, BP up, HR down. The bleed is growing.' }
        ] },
      { label: 'Say it', ask: 'The provider answers. What do you say?',
        cue: '<b>23:02.</b> You have 15 seconds.',
        options: [
          { text: '“GCS 15 to 13 in 2 hours. Right pupil 4 and slow, was 3. New left drift. On apixaban. I need you here and a CT.”', ok: true, why: 'Was, now, how fast, the key risk, and what you need. No guessing for the listener.' },
          { text: '“Ms. R seems more sleepy tonight and her headache is worse. Her BP is up a bit too. Could you come and see her when you have time?”', why: 'No numbers, no trend, no urgency. The pupil and the arm are missing.' },
          { text: '“Neuro checks were done every hour as ordered. She is 66 with a subdural after a fall. Do you want to change anything tonight?”', why: 'This tells the history, not the change.' }
        ] },
      { label: 'Act', vitals: { gcs: 8, hr: 50, sbp: 198, dbp: 84, rr: 9, spo2: 91 },
        cue: '<b>23:15.</b> The team is on its way. She opens her eyes only to pressure and moans. Her right arm withdraws. The right pupil is 6 mm and fixed. Breathing is slow and uneven.' + flow(5),
        options: [
          { text: 'Lay her flat and give labetalol to bring the BP down fast', why: 'High BP + slow HR + irregular breathing = Cushing triad. Flat raises brain pressure, and a fast BP drop can starve the brain.' },
          { text: 'Support the airway, HOB 30°, neck straight, glucose', ok: true, why: 'Airway and oxygen first (SpO₂ 91%, GCS 8), then help the brain drain. Mannitol or hypertonic saline and intubation come per order.' },
          { text: 'Take her straight down to CT with the transport aide', why: 'Never without a secured airway, a monitor and the team. She could stop breathing in the elevator.' }
        ], after: { spo2: 97, rr: 14 } },
      { label: 'Hand off', vitals: { gcs: 'T', hr: 78, sbp: 138, dbp: 72, rr: 16, spo2: 98 },
        cue: '<b>07:00.</b> CT showed a bigger bleed. The apixaban was reversed and surgeons drained it. She is intubated and sedated. Pupils 3 / 3, brisk.', ask: 'Best way to hand off the neuro check?',
        options: [
          { text: 'Read last night’s flow sheet to the next nurse at the desk', why: 'Words like “sluggish” mean different things to different nurses.' },
          { text: 'Ask the next nurse to do a fresh check after rounds', why: 'If it differs then, nobody knows whether she changed or the nurse did.' },
          { text: 'Do one neuro check together at the bedside', ok: true, why: 'Both of you see the same pupils and the same movement. That is the new baseline.' }
        ] }
    ],
    summary: '<b>No single line looked scary at 22:00. The trend did.</b> Eyes, then words, then the pupil and the arm, then Cushing triad. Wake them, do all 5 steps, compare with the last check, and call early.'
  };

  /* ---------- 10) exam + quiz ---------- */
  var TP = {
    stroke: 'Stroke (e.g., hemorrhagic, ischemic)',
    tbi: 'Traumatic brain injury (e.g., epidural, subdural, concussion, non-accidental trauma)',
    sci: 'Acute spinal cord injury',
    seiz: 'Seizure disorders',
    enc: 'Encephalopathy',
    nsx: 'Neurosurgery',
    assess: 'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these Neurological topics', icon: 'brain', items: ['a. ' + TP.sci, 'c. ' + TP.enc, 'd. ' + TP.stroke, 'j. ' + TP.nsx, 'l. ' + TP.seiz, 'o. ' + TP.tbi] },
      { label: 'Nursing actions', icon: 'check', items: [TP.assess, TP.emerg, 'seizure precautions', 'spinal precautions'] }
    ],
    source: 'The neuro check is a supporting skill, not a numbered test-plan item: it shows up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'GCS', plan: [TP.tbi, TP.assess],
      q: 'A patient opens his eyes to fingertip pressure and moans. With a trapezius pinch, his hand rises above the collarbone and grabs yours. What is the GCS?',
      options: ['8 (E2 V2 M4)', '9 (E2 V2 M5)', '10 (E3 V2 M5)', '10 (E2 V3 M5)'], answer: 1,
      why: 'Eyes to pressure = 2. Moaning = 2. A hand that comes up and finds yours = localizes = 5. Total 9.' },
    { tag: 'GCS', plan: [TP.assess],
      q: 'An intubated patient opens her eyes when you speak and shows two fingers when asked. How should the nurse chart the GCS?',
      options: ['10 (E3 V1 M6)', '10T (E4 VT M6)', '9 (E3 V0 M6)', '9T (E3 VT M6)'], answer: 3,
      why: 'Eyes to voice = 3, obeys = 6, tube = T. 3 + 6 = 9T. Verbal is never 0, and 1 would say she was tested and made no sound.' },
    { tag: 'Motor', plan: [TP.tbi, TP.emerg],
      q: 'One hour ago a patient localized. Now a central stimulus makes both arms straighten stiffly with the palms turned out. What does this mean?',
      options: ['Better: both sides now move the same', 'No change: any movement scores the same', 'Worse: extension, motor score 2', 'Worse: abnormal flexion, motor score 3'], answer: 2,
      why: 'Straight, stiff arms with palms out = extension, M2. From M5 to M2 is an emergency: airway, call, prepare for CT. Abnormal flexion curls in toward the chest.' },
    { tag: 'Pupils', plan: [TP.tbi, TP.emerg],
      q: 'A patient with a subdural bleed becomes hard to wake. The right pupil is 6 mm and fixed, the left is 3 mm and brisk. What should the nurse do first?',
      options: ['Support the airway and call the rapid response team', 'Recheck both pupils and the GCS again in 15 minutes', 'Give the ordered mannitol after the CT is read', 'Ask the family whether the pupils were always unequal'], answer: 0,
      why: 'One blown pupil plus falling alertness = herniation until proven otherwise. Airway and help first. Waiting, or taking a history first, costs brain.' },
    { tag: 'Pupils', plan: [TP.enc, TP.assess],
      q: 'A patient on a fentanyl infusion is very drowsy. Pupils are 1 mm on both sides, respirations are 7/min. What should the nurse assess and treat first?',
      options: ['The level of the ICP', 'Breathing and airway', 'The visual fields', 'The need for a head CT'], answer: 1,
      why: 'Pinpoint pupils and slow breathing on an opioid fit opioid effect. Breathing comes first: support it, stop or reduce the opioid and give naloxone per order. No improvement? Think pons and get imaging.' },
    { tag: 'Stroke', plan: [TP.stroke, TP.assess],
      q: 'At 05:00 a patient is found with new right arm weakness. He spoke normally with the nurse at 23:30 and was charted as asleep at 03:00. What is the last known well time?',
      options: ['23:30', '03:00', '05:00', 'It cannot be known'], answer: 0,
      why: 'Last known well = the last time someone saw him without symptoms: 23:30. Asleep at 03:00 is not proof of being well, and 05:00 is when he was found.' },
    { tag: 'Stroke', plan: [TP.stroke, TP.emerg],
      q: 'Three hours after alteplase finished, a patient has a severe headache, vomits, and his arm is weaker. What should the nurse do first?',
      options: ['Give an antiemetic and recheck in 30 minutes', 'Lower the head of the bed flat to improve blood flow to the brain', 'Give aspirin for a new clot', 'Call the stroke team and prepare for an emergency CT'], answer: 3,
      why: 'Headache, vomiting and a worse exam after a clot-buster = bleeding in the brain until CT says otherwise. Aspirin could make it worse.' },
    { tag: 'Red flags', type: 'sata', plan: [TP.tbi, TP.emerg],
      q: 'Which findings make up Cushing triad?',
      options: ['Rising systolic BP', 'Slow heart rate', 'Irregular or slow breathing', 'Fever', 'Fast heart rate'], answer: [0, 1, 2],
      why: 'BP up (wide pulse pressure), heart rate down, breathing slow or irregular: a late sign of very high brain pressure. A fast heart rate with LOW blood pressure points to shock.' },
    { tag: 'Paralyzed', plan: [TP.assess, TP.nsx],
      q: 'A head-injured patient is on propofol and a continuous paralytic. Which check still gives the nurse useful brain information?',
      options: ['Hand grips', 'Pupil light reaction', 'Cough with suctioning', 'Response to trapezius pinch'], answer: 1,
      why: 'Paralytics block skeletal muscle, not the pupil muscle. Grips, cough and movement to a pinch all need skeletal muscle.' },
    { tag: 'Spine', plan: [TP.sci, TP.emerg],
      q: 'A patient with a C6 injury felt touch down to the thumbs this morning. Now feeling stops at the shoulders. Which finding should the nurse watch for most closely?',
      options: ['Loss of bladder control', 'Weak shallow breaths', 'Stiff legs', 'Red skin over the heels'], answer: 1,
      why: 'The level has moved up toward C4. C3 to C5 run the diaphragm, so breathing can fail. Call now and check rate, depth, cough and CO₂.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 guideline for the early management of patients with acute ischemic stroke: a guideline from the American Heart Association/American Stroke Association. Stroke. Published online January 26, 2026. doi:10.1161/STR.0000000000000513',
      'Viarasilpa T. Managing intracranial pressure crisis. Curr Neurol Neurosci Rep. 2024;25(1):12. doi:10.1007/s11910-024-01392-5',
      'Musick S, Alberico A. Neurologic assessment of the neurocritical care patient. Front Neurol. 2021;12:588989. doi:10.3389/fneur.2021.588989',
      'Zakaria Z, Abdullah MM, Abdul Halim S, et al. The neurological exam of a comatose patient: an essential practical guide. Malays J Med Sci. 2020;27(5):108. doi:10.21315/mjms2020.27.5.11',
      'Pennington KM, St Louis EK. “Don’t believe your eyes” ipratropium induced mydriasis: a case report and review of the literature. Gen Med (Los Angel). 2016;4(3):255. doi:10.4172/2327-5146.1000255',
      'Lucke-Wold B, Robinson C. The “coma sign”: an iatrogenic complication of neurological assessment. Iran J Neurol. 2019;18(1):41.',
      'National Institute of Neurological Disorders and Stroke. NIH Stroke Scale. Bethesda, MD: National Institutes of Health. https://www.ninds.nih.gov/health-information/stroke/assess-and-treat/nih-stroke-scale',
      'StatPearls. Treasure Island, FL: StatPearls Publishing. NCBI Bookshelf chapters NBK513298 (GCS), NBK470384 (anisocoria), NBK537108 and NBK542246 (herniation), NBK436008 (strength), NBK535401 (dermatomes), NBK448146 (cervical injury).',
      'MSD Manual Professional Version. Findings by location (coma table); Anisocoria. Rahway, NJ: Merck & Co., Inc. https://www.msdmanuals.com/professional/multimedia/table/findings-by-location',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'Checked for this page: the Viarasilpa, Musick, Zakaria, Pennington and Lucke-Wold papers in full; the stroke guideline, NINDS scale, StatPearls and MSD Manual through search extracts only; the Core Curriculum was not reopened. Sources differ on three points: a tube is charted T or NT; the call line is a GCS drop of 2 or a motor drop of 1; about 10 to 20% of healthy people have slightly unequal pupils (some studies say more). The size cut-offs in the pupil lab and the body map are simplified.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders, your unit’s neuro check and stroke protocols, and NIHSS certification rules.'
  };

  window.SHOCK_DATA = D;
})();
