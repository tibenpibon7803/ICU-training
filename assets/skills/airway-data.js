/*
 * Suctioning and trach care — a supporting nursing SKILL page (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: redflags, case) +
 * AirwayUI (assets/skills/airway.js: awwhen, awlab, awcath, awtube, awparts, awkit, awcare, awvalve, awemerg).
 * Audience: bedside ICU nurses. Goal: suction only when needed and safely; know the first moves in a trach emergency.
 *
 * NUMBERS AND THEIR SOURCE   [F] = full text read   [S] = search summary / abstract only   [T] = common teaching, no source opened
 *   Suction as needed; signs = coarse sounds, visible secretions, sawtooth flow ... AARC 2022 (Blakeman), abstract and extracts [S]
 *     high peak pressure (airway resistance up) ...................... AARC 2022 extract [S]; falling SpO2 as a cue: other lessons on this site [T]
 *   Pressure below 200 mmHg in adults, 15 s at most, preoxygenate, no routine saline, shallow first, open or closed both acceptable
 *     ................................................................ AARC 2022 [S]
 *   "Many units 80-150 mmHg": AARC 2010 said below 150 [S]; nursing texts print 80-120 [S]; 80-150 as a common unit range ... [T]
 *   100% oxygen 30-60 s before ....................................... AARC 2010 [S] (the 2022 text recommends preoxygenation)
 *   Catheter: less than 50% of the tube lumen (AARC 2022 [S]); no more than half the inner diameter (Open RN checklist [S]).
 *     French = mm x 3, so half the diameter = ID x 3 / 2: 8.0 mm gives 12 Fr (respiratory therapy calculator [S]).
 *     Other printed rules give 14 Fr for an 8.0 tube [S]: said on the page. Checked by script.
 *   Vagal bradycardia, hypoxemia, arrhythmia, mucosal injury, ICP rise; stop at once on any bad effect ... hospital guidelines, reviews [S]
 *   ICP back to baseline within about 2 min in most (19 patients); 2 passes (3 at most) in head injury ... abstracts [S]
 *   Suction lab numbers (SpO2, HR, ICP) = our own simple teaching model, NOT patient data.
 *   Cuff 20-30 cmH2O, manometer, every shift or per policy ........... reviews [S]; same range in the live ventilator and pneumonia lessons
 *   HOB 30-45, toothbrushing without chlorhexidine (essential); subglottic drainage if over 48-72 h expected (additional approach)
 *     ................................................................ SHEA/IDSA/APIC 2022 [S]; chlorhexidine: lower VAP rate in some data, no
 *     benefit on ventilator days, stay or death, possible higher mortality [S]
 *   Depth mark each shift (example 23 cm at the lip) ................. live ventilator lesson
 *   First trach change by an experienced physician with help; supplies within reach; cuff down when off the vent and not aspirating
 *     ................................................................ AAO-HNS consensus 2013 (Mitchell) [S]
 *   Spare tube same size + one smaller, obturator, 10 mL syringe, bag-mask, suction ... St George's NHS, Open Textbook BC [S]; capnography ... Duke [S]
 *   Ties: two people, new secured before old removed, one finger; no tie change in the first 7 days without a provider ... hospital guides [S]
 *   Inner cannula at least every 8 h and as needed (range 4 to 24 h in sources) ... [S]: page says "per policy, often every 8 hours"
 *   Speaking valve: cuff fully down, off for sleep, not with foam cuff, not if unable to exhale past the tube ... ANZCA alert, LITFL, hospitals [S]
 *     Special in-line use on the vent: trained team only ............. [T]
 *   Blocked tube: oxygen face + stoma, valve/cap and inner tube off, suction catheter test, cuff down, tube out, cover stoma + bag from above or
 *     bag the stoma .................................................. UK NTSP algorithm (McGrath 2012) through hospital copies, ACI and LITFL [S];
 *     cuff down, then tube removal, then oxygenate by either airway .. McGrath editorial PMC8103083 [F]
 *   Fresh = under 7 days: no blind reinsertion (false passage) ....... NTSP via hospital copies [S]; one source says under 10 days for a
 *     percutaneous trach [S]: said on the page
 *   Laryngectomy: oxygen to the stoma; both if unsure; leave the voice prosthesis in; stoma cover and inner
 *     tube off, then suction ......................................... NTSP red algorithm, Scottish NHS copy [S]
 *   CPR if no pulse or signs of life, at any step .................... NTSP-derived ICU tracheostomy algorithm (hospital copy) and red algorithm [S]
 *   Bleeding from 3 days to 6 weeks = innominate fistula until ruled out; about half have a sentinel bleed; overfill the cuff, finger pressure,
 *     surgery ........................................................ RCEM Learning, reviews 2025 and earlier [S]
 *     It can come later too: median 79.5 days in the 2025 review (148 cases, PMID 40504067; author names not visible in the extract) [S]
 *   Case numbers are fictional. Peak 24 to 38; after suction 25.
 * PMC showed a CAPTCHA during this work, so no more articles were opened there.
 * Test-plan wording in D.exam is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Suctioning and trach care' }],
    end: 'Done with suctioning and trach care?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Mechanical ventilation complications', href: '../pulmonary/mechanical-ventilation-complications.html', icon: 'gauge' },
      { label: 'Related: Acute respiratory failure', href: '../pulmonary/acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: Pneumonia and VAP prevention', href: '../pulmonary/acute-respiratory-infection.html#prevent', icon: 'virus' }
    ]
  };

  D.page = {
    title: 'Suctioning and Trach Care',
    lead: 'Suction only when needed. Do it gently. Know your first move when a trach goes wrong.',
    eyebrow: 'Respiratory · Skill',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#0b5563', '#12a4b8'],
    chips: ['Each pass: 15 s or less', 'Vacuum: always below 200 mmHg', 'Cuff: 20–30 cmH₂O'],
    sections: [
      { id: 'when', nav: 'When', title: 'Does this patient need suction?', sub: 'Tap a sign. Watch the screen.', components: ['awwhen'] },
      { id: 'lab', nav: 'Suction lab', title: 'Suction lab', sub: 'A teaching model, set badly on purpose. Try it, then fix it.', components: ['awlab', 'awcath'] },
      { id: 'tube', nav: 'The tube', title: 'Around the breathing tube', sub: 'Six checks. Start with the cuff: slide it.', components: ['awtube'] },
      { id: 'parts', nav: 'Trach parts', title: 'Know the trach', sub: 'Tap a number. Then check the bedside kit.', components: ['awparts', 'awkit'] },
      { id: 'care', nav: 'Trach care', title: 'Trach care, in order', sub: 'Clean parts first. Ties last, with two people.', components: ['awcare'] },
      { id: 'valve', nav: 'Speaking valve', title: 'Speaking valve: cuff down, always', sub: 'Try all four settings. Follow the air.', components: ['awvalve'] },
      { id: 'emergency', nav: 'Emergencies', title: 'Trach emergency lab', sub: 'Five emergencies. What do you do next?', components: ['awemerg'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Case', title: 'Mini case: new trach, busy week', sub: 'Five decisions.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions.', components: ['quiz', 'exam'] }
    ]
  };

  /* ---------- 1) when ---------- */
  D.awwhen = {
    signs: [
      { id: 'saw', label: 'Sawtooth flow', verdict: 'yes', head: 'Jagged flow line', text: 'Mucus shakes in the airway. <b>First empty water from the circuit:</b> it looks the same.' },
      { id: 'coarse', label: 'Coarse sounds', verdict: 'yes', head: 'Rattling over the trachea', text: 'Listen over the neck. Loose mucus sits in the big airways.' },
      { id: 'see', label: 'Mucus in the tube', verdict: 'yes', head: 'You can see it', text: 'Note color, thickness and amount.' },
      { id: 'peak', label: 'High peak pressure', verdict: 'check', head: 'Peak 24 → 38', text: 'Mucus is one cause. Also look for a kink, biting or wheeze.' },
      { id: 'spo2', label: 'SpO₂ falling', verdict: 'check', head: 'SpO₂ 96 → 89', text: '<b>100% oxygen first.</b> Check the tube, listen, then suction if you find mucus.' },
      { id: 'clock', label: '“It’s been 2 hours”', verdict: 'no', head: 'The clock is not a reason', text: 'Chest clear, smooth flow, good numbers. Every pass can do harm. <b>Assess on a schedule. Suction on signs.</b>' }
    ],
    foot: '<b>Look often, suction only when needed.</b> Then check again: is the sign gone?'
  };

  /* ---------- 2) lab ---------- */
  D.awlab = {
    patients: [
      { id: 'pna', label: 'Mr. A', sub: 'Pneumonia, PEEP 10', spo2: 94, hr: 92, peep: true },
      { id: 'tbi', label: 'Ms. B', sub: 'Head injury, ICP 14', spo2: 97, hr: 80, icp: 14, peep: false }
    ],
    stop: '<b>Stop if</b> SpO₂ drops, the heart slows, a new rhythm starts or ICP stays up. Catheter out, 100% oxygen, watch. Not better fast? Call. Follow your unit’s limits.'
  };
  D.awcath = { note: 'Half the inner width at most, rounded down to a real size. Some charts allow 14 Fr in an 8.0 tube. Follow your policy. For a trach, use the inner size printed on the tube.' };

  /* ---------- 3) tube ---------- */
  D.awtube = {
    pins: [
      { id: 'cuff', label: 'Cuff', icon: 'gauge', text: 'Measure with a manometer each shift, or per policy.' },
      { id: 'depth', label: 'Depth', icon: 'ruler', text: 'Read the cm mark at the lip each shift and after every move. Same as charted (for example, 23)? <b>Deeper</b> = one lung. <b>Shallower</b> = coming out.' },
      { id: 'tie', label: 'Holder', icon: 'awtie', text: 'Snug and dry. Look at lips, cheeks and ears for sores. Move an oral tube side to side per policy. <b>Two people.</b>' },
      { id: 'mouth', label: 'Mouth', icon: 'awbrush', text: '<b>Brush the teeth</b>, moisten, suction the mouth. Chlorhexidine is <b>no longer routine</b>: no clear gain, possible harm. Your unit may differ.' },
      { id: 'sub', label: 'Above cuff', icon: 'droplets', text: 'Spit pools above the cuff. A tube with a <b>subglottic port</b> drains it. Useful when the vent is needed over 48 to 72 hours. Keep the port open.' },
      { id: 'hob', label: 'Head up', icon: 'bed', text: '<b>30 to 45 degrees</b>, unless ordered otherwise. Less stomach fluid reaches the lungs.' }
    ],
    cuff: { lo: 20, hi: 30, low: '<b>Too soft.</b> Spit leaks past into the lungs. Goal 20 to 30.', ok: '<b>In range.</b> Sealed and gentle.', high: '<b>Too hard.</b> It cuts off blood flow to the airway wall. Goal 20 to 30.' }
  };

  /* ---------- 4) parts ---------- */
  D.awparts = {
    parts: [
      { id: 'flange', label: 'Flange', text: 'The neck plate. Holds the ties. Size and type are printed here.', tip: 'New trach: it may be stitched. Do not cut the stitches without an order.' },
      { id: 'inner', label: 'Inner cannula', text: 'A tube inside the tube. Slides out for cleaning.', tip: '<b>Blocked? Take this out first.</b> Often that fixes it.' },
      { id: 'cuff', label: 'Cuff', text: 'Balloon that seals the airway for the ventilator.', tip: 'Keep it 20 to 30 cmH₂O. Some trachs have no cuff.' },
      { id: 'pilot', label: 'Pilot balloon', text: 'Outside sign: full means cuff up, flat means cuff down.', tip: 'It does not tell you the pressure. Use a manometer.' },
      { id: 'fen', label: 'Fenestration', text: 'Holes on top. Air goes up to the voice box. Not on every trach.', tip: '<b>Before suction or the vent:</b> put in the inner cannula without holes.' },
      { id: 'valve', label: 'Speaking valve', text: 'One-way door. Air comes in here and must leave by the mouth and nose.', tip: '<b>Cuff down before it goes on.</b> Every time.' },
      { id: 'obt', label: 'Obturator', text: 'Smooth guide used only to put a tube in.', tip: 'It blocks the airway. <b>Pull it out right after.</b> Keep it at the bedside.' }
    ]
  };
  D.awkit = {
    title: 'Always at the bedside',
    items: [
      { icon: 'awtrach', label: 'Same size trach', why: 'For trained staff to put in if the tube falls out. <b>New trach (under about 7 days): never push it back in blindly.</b>' },
      { icon: 'awtrach', label: 'One size smaller', why: 'The hole shrinks fast. A smaller tube may still fit.' },
      { icon: 'awobt', label: 'Obturator', why: 'Guides the new tube. Tape it in a clear bag above the bed.' },
      { icon: 'awcath', label: 'Suction, working', why: 'Turn it on and check it each shift. Right size catheters.' },
      { icon: 'awbag', label: 'Bag and mask', why: 'It must fit the <b>face</b> and the <b>trach</b>. Add a small mask for the stoma.' },
      { icon: 'awmask', label: 'Oxygen, two sets', why: 'One for the face, one for the neck.' },
      { icon: 'awsyr', label: '10 mL syringe', why: 'To let the cuff down or fill it.' },
      { icon: 'awtie', label: 'Ties, inner cannula', why: 'Clean spares, within reach.' },
      { icon: 'awsign', label: 'Bed sign', why: 'Date, type, size, who to call. And: <b>can this patient be bagged by mouth?</b>' }
    ],
    foot: 'Tap each item. Check them every shift, and take them along when you travel.'
  };

  /* ---------- 5) care ---------- */
  D.awcare = {
    steps: [
      { title: 'Get ready', scene: 'ready', text: 'Explain. Treat pain. Sit the patient up. Check SpO₂ and the bedside kit. Clean hands, gloves, eye cover.', warn: 'Spare trach and obturator not in the room? Get them first.' },
      { title: 'Suction if needed', scene: 'suction', text: 'Look and listen. Clear the airway before you touch the parts.' },
      { title: 'Inner cannula', scene: 'inner', text: 'Hold the flange still. Unlock, slide out. <b>Disposable:</b> put in a new one. <b>Reusable:</b> clean, rinse, dry. Click to lock.', warn: 'Per policy, often every 8 hours and when it looks dirty. On the vent? Have the spare open and ready.' },
      { title: 'Clean the site', scene: 'site', text: 'Saline and gauze. Start at the hole, wipe outward. New gauze for each wipe. Look under the flange.', warn: 'Red, warm, pus, bad smell or a sore? Report it.' },
      { title: 'Dry, then dress', scene: 'dry', text: 'Pat dry. Use a ready-made split dressing. Change it when wet.', warn: 'Never cut gauze yourself: loose threads can be breathed in.' },
      { title: 'Ties: two people', scene: 'ties', text: 'One person <b>holds the tube the whole time</b>. Put the new ties on, then take the old ones off.', warn: 'Alone? <b>Old ties stay on until the new ones are secure.</b> Fresh trach: do not change ties without the surgical team’s OK.' },
      { title: 'Check and chart', scene: 'check', text: 'One finger fits under the ties. Both sides of the chest move. SpO₂ is steady. Chart mucus, skin and how it went.', warn: 'The <b>first tube change</b> belongs to the surgical team, not to routine care.' }
    ]
  };

  /* ---------- 6) valve ---------- */
  D.awvalve = {
    res: {
      '10': { sev: 'info', head: 'On the ventilator, usually', text: 'All air moves through the tube. No air reaches the voice box, so no voice.' },
      '00': { sev: 'info', head: 'Some air goes up', text: 'Air leaves by the tube and by the mouth. A soft voice may be possible.' },
      '01': { sev: 'ok', head: 'Right: this is how they talk', text: 'In through the valve. Out past the tube, over the vocal cords. Stay and watch the first minutes.' },
      '11': { sev: 'bad', head: 'Danger: air gets in, not out', text: '<b>The patient cannot breathe out and can die in minutes.</b> Take the valve off NOW. Then cuff down. Give oxygen, call for help.' }
    },
    rules: [
      '<b>Before:</b> order in place, awake, suctioned, cuff fully down, SpO₂ and breathing steady.',
      '<b>Off right away:</b> hard to breathe, SpO₂ falling, tired, or a strong cough that will not stop.',
      '<b>Off for:</b> sleep, nebulizers, and any time the cuff goes up.',
      '<b>Not for:</b> foam cuff, blocked upper airway, not awake, or laryngectomy. On the vent: trained team only.'
    ]
  };

  /* ---------- 7) emergencies ---------- */
  var CALL = 'Call for help. 100% oxygen to face AND neck';
  D.awemerg = {
    scenarios: [
      { id: 'block', label: 'Blocked', sub: 'day 12, on the vent', start: { cuff: 1, plug: true, vent: true, air: 'none' }, spo2: 84,
        intro: '<b>High-pressure alarm.</b> His chest barely moves. ETCO₂ is almost flat.',
        steps: [
          { q: 'First move?', opts: [{ t: CALL, ok: true, why: 'Help is coming. He is off the vent, with oxygen on both openings.' }, { t: 'Silence the alarm and give a sedative', why: 'He is not agitated. He has no air.' }, { t: 'Page for a chest X-ray and wait for it', why: 'He has minutes. An X-ray can wait.' }], fig: { vent: false, o2f: true, o2n: true } },
          { q: 'What comes out first?', opts: [{ t: 'Speaking valve or cap, then inner cannula', ok: true, why: 'The inner cannula is out, with mucus in it. Still little air. (Some tubes need a clean one back in to connect the bag.)' }, { t: 'The whole trach tube, right now', why: 'Not yet. Try the quick fixes first.' }, { t: 'The stitches and the ties', why: 'Those keep the tube in place.' }], fig: { inner: false }, spo2: 82 },
          { q: 'Is the tube open?', opts: [{ t: 'Squeeze the bag hard and see', why: 'If the tube is in the wrong place, this blows air into the neck.' }, { t: 'Gently pass a suction catheter', ok: true, why: 'It stops short. The tube is blocked or out of place. If it had passed: suction, and look for other causes.' }, { t: 'Pour in 10 mL of saline', why: 'It will not open a solid plug, and he cannot cough it out.' }], fig: { cath: 'stuck' }, spo2: 79 },
          { q: 'It will not pass. Next?', opts: [{ t: 'Let the cuff down', ok: true, why: 'Now air may pass around the tube. Look, listen, check ETCO₂. Still no better.' }, { t: 'Push the catheter harder', why: 'You can tear the airway or push the plug deeper.' }, { t: 'Add more air to the cuff', why: 'That closes the only way around the plug.' }], fig: { cath: null, cuff: 0 }, spo2: 76 },
          { q: 'Still no air. Now?', opts: [{ t: 'Leave the tube in until surgery arrives', why: 'A blocked tube is worse than no tube.' }, { t: 'Put him back on the ventilator', why: 'The ventilator cannot push through a plug.' }, { t: 'The tube comes out, by the trained responder', ok: true, why: 'Out. If no such person is there, follow your policy and code team lead.' }], fig: { tube: false, plug: false }, spo2: 74 },
          { q: 'He is not breathing well. How do you give air?', opts: [{ t: 'Cover the stoma, bag by mouth', ok: true, why: 'Chest rises. ETCO₂ is back. If the mouth does not work: small mask over the stoma.' }, { t: 'Bag by mouth, stoma open', why: 'The air will blow out of the neck.' }, { t: 'Low-flow oxygen by nose only', why: 'He needs breaths, not only oxygen.' }], fig: { cover: true, bag: 'face', air: 'face' }, spo2: 95 }
        ],
        end: 'Oxygen to both. Inner cannula out. Catheter test. Cuff down. Tube out. Check after each step: <b>if air moves, stop there. No pulse at any step: start CPR.</b>' },
      { id: 'fresh', label: 'Tube out, new', sub: 'day 3', start: { tube: false, fresh: true, air: 'none' }, spo2: 86,
        intro: '<b>After a turn, the whole tube is on the pillow.</b> His trach is 3 days old.',
        steps: [
          { q: 'First move?', opts: [{ t: CALL, ok: true, why: 'Ask for the airway team and the surgeon. Stay with him.' }, { t: 'Clean the tube and write a safety report', why: 'Later. He has no safe airway.' }, { t: 'Tape gauze over the hole and watch', why: 'He needs oxygen and help now.' }], fig: { o2f: true, o2n: true }, spo2: 88 },
          { q: 'A colleague picks up the spare tube.', opts: [{ t: 'Push it in with the obturator', why: 'In a new trach the path closes. The tube can go in front of the airway instead.' }, { t: 'Stop: do not push it back in blindly', ok: true, why: 'Under about 7 days (some say 10) the path is not healed. The expert team decides.' }, { t: 'Try one size bigger to hold it open', why: 'Harder to pass, and it can tear the tissue.' }], fig: {} },
          { q: 'He is getting tired. Breaths are weak.', opts: [{ t: 'Bag over the stoma as hard as you can', why: 'The path is closing. Air can go under the skin.' }, { t: 'Wait: the trach team is 10 minutes away', why: 'Weak breaths cannot wait 10 minutes.' }, { t: 'Cover the stoma, bag by mouth', ok: true, why: 'It works. Get ready for a breathing tube through the mouth.' }], fig: { cover: true, bag: 'face', air: 'face' }, spo2: 96 }
        ],
        end: '<b>New trach out = think mouth.</b> Cover the hole, bag from above, team intubates. If his mouth route is known to be blocked, the bed sign should say so.' },
      { id: 'mature', label: 'Tube out, old', sub: 'day 40', start: { tube: false, air: 'neck' }, spo2: 91,
        intro: '<b>She coughed and the tube came out.</b> The trach is 40 days old. She breathes through the hole.',
        steps: [
          { q: 'First move?', opts: [{ t: CALL, ok: true, why: 'Same first move, new or old.' }, { t: 'Lay her flat and call transport', why: 'Flat makes breathing harder.' }, { t: 'Cover the hole and wait for it to heal', why: 'She is using that hole to breathe.' }], fig: { o2f: true, o2n: true }, spo2: 95 },
          { q: 'The path is healed. What goes in?', opts: [{ t: 'The dirty tube from the bed', why: 'Use the clean spare.' }, { t: 'Clean spare: same size, or one smaller', ok: true, why: 'By trained staff, per policy, guided by the obturator. Gentle, never forced.' }, { t: 'A urinary catheter to hold it open', why: 'Not a safe airway for a nurse to make up. Use the kit.' }], fig: { tube: true, cuff: 0, inner: true, o2n: false, air: 'none' }, spo2: 94 },
          { q: 'The tube is in. What is the very next step?', opts: [{ t: 'Tie it and chart the time', why: 'She cannot breathe with the obturator inside.' }, { t: 'Put the speaking valve on', why: 'First prove that the tube is in the airway.' }, { t: 'Pull the obturator, check ETCO₂ and chest', ok: true, why: 'ETCO₂ wave, both sides move, catheter passes. Then secure it.' }], fig: { o2f: false, o2n: true, air: 'neck' }, spo2: 97 }
        ],
        end: 'Old trach: the hole stays open longer, but it still shrinks. <b>Does it not slide in? Stop.</b> Oxygen, bag, wait for the team.' },
      { id: 'lary', label: 'Laryngectomy', sub: 'neck breather', start: { tube: false, lary: true, air: 'none', plug: true }, spo2: 85,
        intro: '<b>Voice box removed years ago.</b> The hole in his neck is his only airway. It is crusted. He is gasping.',
        steps: [
          { q: 'Where does the oxygen go?', opts: [{ t: 'On the nose and mouth', why: 'His mouth does not connect to his lungs.' }, { t: 'On the neck, and call for help', ok: true, why: 'Yes. Only if you are not sure what surgery he had: use both.' }, { t: 'Nowhere until a doctor comes', why: 'Oxygen now.' }], fig: { o2n: true }, spo2: 87 },
          { q: 'Little air moves. Next?', opts: [{ t: 'Clear the stoma and suction', ok: true, why: 'Take off any stoma cover and any inner tube, then suction. The plug comes out. A small voice valve in the back wall stays in.' }, { t: 'Pull out the little voice valve', why: 'Leave it. It keeps food and spit out of the airway.' }, { t: 'Put a breathing tube in the mouth', why: 'It can only reach the food pipe.' }], fig: { plug: false, air: 'neck' }, spo2: 90 },
          { q: 'He stops breathing. How do you bag?', opts: [{ t: 'Adult mask on the face', why: 'No air can reach the lungs that way.' }, { t: 'Cover the stoma, bag by mouth', why: 'You would close his only airway.' }, { t: 'Small mask sealed over the stoma', ok: true, why: 'A child-size mask fits a neck. Chest rises. Start CPR if there is no pulse.' }], fig: { bag: 'neck' }, spo2: 96 }
        ],
        end: '<b>No voice box = the neck is the only airway.</b> Put a sign over the bed. Never block that stoma.' },
      { id: 'bleed', label: 'Bleeding', sub: 'day 10', start: { cuff: 1, bleed: 1, air: 'tube' }, spo2: 96,
        intro: '<b>About 30 mL of bright red blood</b> from the trach. Then it stops by itself. BP is fine.',
        steps: [
          { q: 'It stopped. What now?', opts: [{ t: 'Recheck at the end of the shift', why: 'The next bleed can kill within minutes.' }, { t: 'Call surgery and rapid response now', ok: true, why: 'This can be a warning bleed: the tube has worn into a big artery. Get suction, IV access and blood ready per order.' }, { t: 'Suction deeper to find the clot', why: 'You can restart it.' }], fig: { o2n: true } },
          { q: 'It pours. The team is on the way.', opts: [{ t: 'Overfill the cuff to press on the artery', ok: true, why: 'A rescue move, per emergency protocol. 20 to 30 does not apply in this moment. Keep suctioning and oxygen going.' }, { t: 'Let the cuff down to look', why: 'Blood would run into the lungs.' }, { t: 'Take the trach out', why: 'You lose the airway and the pressure. The expert may do it later.' }], fig: { bleed: 2, cuff: 2 }, spo2: 90 },
          { q: 'It slows. What is the real fix?', opts: [{ t: 'Vitamin K and a new dressing', why: 'This is a hole in an artery.' }, { t: 'Leave the cuff like this for the night', why: 'It only buys minutes.' }, { t: 'Surgery or a stent, right now', ok: true, why: 'Go with him to the OR. If the cuff fails, the expert presses the artery with a finger.' }], fig: { bleed: 1 }, spo2: 94 }
        ],
        end: '<b>Fresh red blood from day 3 to week 6 = artery until proven otherwise</b>, even if it stops. It can also happen later. Call every time.' }
    ]
  };

  /* ---------- 8) red flags ---------- */
  D.redflags = {
    labels: { signs: 'You see', do: 'You do' },
    items: [
      { icon: 'pulse', label: 'Slow heart during suction', when: 'Vagus nerve or low oxygen', sev: 'critical', signs: ['Heart rate falls fast, pauses, new rhythm', 'SpO₂ dropping'], do: ['Catheter out. 100% oxygen.', 'Not back in seconds? Call. No pulse: CPR.', 'Next time: shallow, short, oxygen first.'] },
      { icon: 'brain', label: 'ICP jumps', when: 'Head injury', sev: 'severe', signs: ['ICP stays high after the pass', 'New pupil change'], do: ['Stop. Head midline and up.', 'Call if ICP stays above your ordered limit.', 'Two passes at most, with rest. Sedation per order before.'] },
      { icon: 'lungs', label: 'Puffy, crackling neck', when: 'New trach or tube change', sev: 'critical', signs: ['Skin crackles under your fingers', 'High pressures, no ETCO₂ wave'], do: ['The tube may be outside the airway. <b>Stop bagging through it.</b>', 'Call. Oxygen to face and neck. Follow the blocked-tube steps.'] },
      { icon: 'virus', label: 'Infection', when: 'Any day', sev: 'moderate', signs: ['More mucus, thicker, new color', 'Fever, more oxygen needed', 'Red, hot or smelly stoma'], do: ['Report. Expect cultures and a chest X-ray.', 'Mouth care, head up, cuff in range.'] }
    ]
  };

  /* ---------- 9) case ---------- */
  D.case = {
    title: 'Mr. R, 58: trach day 4, on the ventilator',
    intro: 'Long stay for pneumonia. PEEP 8, FiO₂ 0.4. Trach size 8.0, stitched.',
    tiles: [{ key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'hr', label: 'HR', unit: '/min' }, { key: 'peak', label: 'Peak', unit: 'cmH₂O' }],
    ranges: { peak: { hi: 30, critHi: 35 } },
    start: { spo2: 96, hr: 86, peak: 24 },
    steps: [
      { label: 'Suction?', vitals: { spo2: 92, hr: 98, peak: 38 }, ask: 'What do you do?',
        cue: '<b>Day 4, 09:00.</b> Sawtooth flow. Rattling over the trachea. No water in the circuit.',
        options: [
          { text: '100% oxygen, closed catheter, shallow, 10 seconds', ok: true, why: 'Three clear signs. Oxygen first, vent stays connected, short pass.' },
          { text: 'Saline first, then deep suction down to the carina', why: 'Saline is not routine. Deep is only for when shallow fails.' },
          { text: 'Wait until 10:00, when his next suction is due', why: 'He needs it now. Suction follows signs, not the clock.' }
        ], after: { spo2: 97, hr: 90, peak: 25 } },
      { label: 'Trouble', vitals: { spo2: 86, hr: 44, peak: 27 }, ask: 'What first?',
        cue: '<b>11:30.</b> A new nurse suctions him deep, for 25 seconds. The monitor alarms.',
        options: [
          { text: 'Give atropine while the pass is being finished', why: 'The catheter is the cause. Take the cause away first.' },
          { text: 'Finish the pass quickly, since mucus is coming out', why: 'Each second makes it worse.' },
          { text: 'Take the catheter out and give 100% oxygen', ok: true, why: 'Heart rate is back to 88 in 20 seconds. If not: call, and treat per protocol.' }
        ], after: { spo2: 97, hr: 88, peak: 25 } },
      { label: 'Tube out', vitals: { spo2: 87, hr: 118, peak: '--' }, ask: 'What next?',
        cue: '<b>15:10.</b> During a turn a stitch tears and the trach comes out. You called for help. Oxygen is on his face and neck. His breaths are weak.',
        options: [
          { text: 'Push the spare tube back in with the obturator', why: 'Day 4: the path is not healed. It can end up outside the airway.' },
          { text: 'Cover the stoma and bag him through the mouth', ok: true, why: 'His upper airway is open. Chest rises. The team puts in an oral tube, and later a new trach.' },
          { text: 'Lower the oxygen and let him breathe on his own', why: 'Weak breaths at 87% will not hold.' }
        ], after: { spo2: 96, hr: 96, peak: 26 } },
      { label: 'Valve', vitals: { spo2: 97, hr: 82, peak: '--' }, ask: 'What must you do first?',
        cue: '<b>Three weeks later.</b> Off the vent. The team orders a speaking valve. His pilot balloon is full.',
        options: [
          { text: 'Put the valve on, then watch his SpO₂ closely', why: 'Cuff up + valve on = he cannot breathe out.' },
          { text: 'Take half of the air out so the cuff still seals', why: 'Half is not down. The air must get past the tube.' },
          { text: 'Suction, then let the cuff all the way down', ok: true, why: 'Now he can breathe out through his mouth. His first words: “Thank you.”' }
        ] },
      { label: 'Red blood', vitals: { spo2: 97, hr: 94 }, ask: 'What do you do?',
        cue: '<b>Two days later.</b> You suction 20 mL of bright red blood. It stops. He feels fine.',
        options: [
          { text: 'Call surgery and rapid response right away', ok: true, why: 'A small bleed can be the warning before a big one. CT shows the tube rubbing on the artery. He is repaired that evening.' },
          { text: 'Chart it as suction injury and use less vacuum', why: 'Maybe, but you cannot assume that. This is the dangerous window.' },
          { text: 'Pack gauze around the stoma and check in 1 hour', why: 'The bleeding is deep. Gauze hides it.' }
        ] }
    ],
    summary: '<b>Signs, not the clock. Out and oxygen when the heart slows. New trach out: cover and bag by mouth. Valve on: cuff down. Bright red blood: call.</b>'
  };

  /* ---------- 10) exam + quiz ---------- */
  var TP = {
    arf: 'Acute respiratory failure', ventc: 'Mechanical ventilation complications', inf: 'Acute respiratory infection (e.g., pneumonia)',
    am: 'airway management', tr: 'tracheostomy', prev: 'prevention of complications related to mechanical ventilation and NIPPV',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'lungs', items: [
        { text: TP.ventc, href: '../pulmonary/mechanical-ventilation-complications.html' },
        { text: TP.arf, href: '../pulmonary/acute-respiratory-failure.html' },
        { text: TP.inf, href: '../pulmonary/acute-respiratory-infection.html' }] },
      { label: 'Nursing actions', icon: 'check', items: [TP.am, TP.tr, TP.prev, TP.emerg] }
    ],
    source: 'This is a supporting skill, not a numbered test-plan item: it shows up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'When', plan: [TP.ventc, TP.am],
      q: 'Which finding is the best reason to suction a ventilated patient now?',
      options: ['Two hours since the last suction', 'Sawtooth flow and coarse sounds over the trachea', 'High respiratory rate with clear breath sounds', 'Fine crackles at both lung bases with pink frothy fluid'], answer: 1,
      why: 'Sawtooth flow and coarse sounds over the trachea mean mucus in the large airways. The clock is not a reason. Fine crackles with frothy fluid suggest pulmonary edema, which suction does not fix.' },
    { tag: 'Technique', plan: [TP.am, TP.prev],
      q: 'A patient on PEEP 12 needs suction. Which plan is safest?',
      options: ['Open, 220 mmHg, 10 seconds', 'Closed, 120 mmHg, 25 seconds', 'Closed, 120 mmHg, 10 seconds', 'Open with saline, 120 mmHg, 15 seconds'], answer: 2,
      why: 'Closed suction keeps the PEEP. Pressure stays below 200 mmHg at the lowest level that works, and a pass lasts 15 seconds or less. Give 100% oxygen first.' },
    { tag: 'Complication', plan: [TP.ventc, TP.emerg],
      q: 'During suction the heart rate falls from 90 to 42. What should the nurse do first?',
      options: ['Remove the catheter and give 100% oxygen', 'Give atropine IV', 'Start transcutaneous pacing', 'Turn the suction pressure down and go on'], answer: 0,
      why: 'The catheter and low oxygen are the likely causes. Take it out and oxygenate. If the heart rate does not recover quickly, call and follow the bradycardia protocol.' },
    { tag: 'Catheter size', plan: [TP.am],
      q: 'A trach has an inner diameter of 7.0 mm. Using half the inner diameter as the limit, which is the largest catheter to choose?',
      options: ['14 Fr', '12 Fr', '8 Fr', '10 Fr'], answer: 3,
      why: '7.0 × 3 ÷ 2 = 10.5, so round down to 10 Fr. A 12 Fr catheter is 4 mm wide, more than half of 7 mm.' },
    { tag: 'Prevention', type: 'sata', plan: [TP.prev, TP.inf],
      q: 'Which actions help protect an intubated patient from pneumonia?',
      options: ['Brushing the teeth', 'Cuff pressure kept at 20 to 30 cmH₂O', 'Head of the bed at 30 to 45 degrees', 'Saline into the tube before each suction', 'Suction every 2 hours, needed or not'], answer: [0, 1, 2],
      why: 'Clean teeth, a sealed cuff and a raised head reduce what reaches the lungs. Routine saline and suction by the clock are not recommended.' },
    { tag: 'Speaking valve', plan: [TP.tr, TP.emerg],
      q: 'A patient becomes panicked and gray seconds after a speaking valve is placed. The pilot balloon is full. What comes first?',
      options: ['Coach slow breathing', 'Take the valve off', 'Turn up the oxygen on the collar', 'Suction through the valve'], answer: 1,
      why: 'With the cuff up and a one-way valve on, air goes in but cannot get out. Remove the valve at once. Then let the cuff down, give oxygen and call.' },
    { tag: 'Emergency', plan: [TP.tr, TP.emerg],
      q: 'A trach patient is in distress. Help is called and oxygen is on the face and neck. The inner cannula is out, but a suction catheter will not pass. What is next?',
      options: ['Bag firmly through the trach', 'Instill saline and try again', 'Return the patient to the ventilator', 'Deflate the cuff and reassess'], answer: 3,
      why: 'The tube is blocked or out of place. Cuff down may let air pass around it. If that fails, the tube must come out. Bagging hard into a displaced tube pushes air into the neck.' },
    { tag: 'Laryngectomy', plan: [TP.tr, TP.arf],
      q: 'A patient with a total laryngectomy stops breathing. How should the nurse ventilate?',
      options: ['Small mask and bag over the neck stoma', 'Mask and bag on the face, stoma covered', 'Mask and bag on the face, stoma open', 'Oral airway, then mask and bag on the face'], answer: 0,
      why: 'After a total laryngectomy the mouth and nose no longer connect to the lungs. The stoma is the only airway. Never block it.' },
    { tag: 'Bleeding', plan: [TP.tr, TP.emerg],
      q: 'On day 12 after a tracheostomy, 25 mL of bright red blood comes from the tube and then stops. Vital signs are normal. What is the priority?',
      options: ['Change the inner cannula and dressing', 'Lower the suction pressure for the next pass', 'Notify the surgical team immediately', 'Send a blood count with the morning labs'], answer: 2,
      why: 'This can be the warning bleed of a fistula to the innominate artery. A massive bleed may follow within hours to days. It needs urgent expert review even though it stopped.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Blakeman TC, Scott JB, Yoder MA, Capellari E, Strickland SL. AARC clinical practice guidelines: artificial airway suctioning. Respir Care. 2022;67(2):258-271. doi:10.4187/respcare.09548',
      'American Association for Respiratory Care. AARC clinical practice guidelines: endotracheal suctioning of mechanically ventilated patients with artificial airways 2010. Respir Care. 2010;55(6):758-764.',
      'McGrath BA, Bates L, Atkinson D, Moore JA; National Tracheostomy Safety Project. Multidisciplinary guidelines for the management of tracheostomy and laryngectomy airway emergencies. Anaesthesia. 2012;67(9):1025-1041. doi:10.1111/j.1365-2044.2012.07217.x. Algorithms: https://tracheostomy.org.uk',
      'McGrath BA, Heaton TE. The role of algorithms in guiding emergency airway management. Anaesth Rep. 2021;9(1):85. doi:10.1002/anr3.12117',
      'Mitchell RB, Hussey HM, Setzen G, et al. Clinical consensus statement: tracheostomy care. Otolaryngol Head Neck Surg. 2013;148(1):6-20. doi:10.1177/0194599812460376',
      'Klompas M, Branson R, Cawcutt K, et al. Strategies to prevent ventilator-associated pneumonia, ventilator-associated events, and nonventilator hospital-acquired pneumonia in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2022;43(6):687-713. doi:10.1017/ice.2022.88',
      'Tracheo-innominate artery fistula: a systematic review of diagnostic and management strategies. Otolaryngol Head Neck Surg. 2025;173(4):824-839. doi:10.1002/ohn.1333. PMID 40504067.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'Checked for this page: the short editorial on emergency algorithms in full; the guidelines, the consensus statement, the bleeding review and hospital protocols only through abstracts and search extracts; the Core Curriculum was not reopened. Sources differ: vacuum is below 200 mmHg in the 2022 guideline and below 150 in the 2010 one; catheter rules give 12 or 14 Fr for an 8.0 tube; a trach counts as fresh under 7 days in most, under 10 days in one source on percutaneous trachs. The emergency steps follow the UK project; US hospitals use their own versions. The suction lab is a simple teaching model, not a prediction for a real patient.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your unit’s suctioning and tracheostomy policies, your emergency algorithm, your scope of practice and the product labels.'
  };

  window.SHOCK_DATA = D;
})();
