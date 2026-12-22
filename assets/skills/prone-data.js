/*!
 * prone-data.js — content for the nursing skill page modules/skills/proning.html.
 * Original wording and drawings for ICU Training. Components: assets/skills/prone.js (format notes at its top).
 *
 * NUMBERS AND WHERE THEY COME FROM   [F] full text read   [S] search summary or extract only   [T] usual bedside teaching, no single source
 *  - Who and how long: P/F under 150 on FiO2 0.6 or more and PEEP 5 or more; at least 16 h in a row; stop when P/F is 150 or more for 4 h or more on the back with
 *    PEEP 10 or less and FiO2 0.6 or less: PROSEVA 2013, same values as the live ARDS lesson (assets/pulm/ards-data.js), not reopened here [S]
 *  - Over 12 h a day in severe ARDS: ATS/ESICM/SCCM 2017, as on the ARDS lesson [S]. AACN practice alert 2023: at least 12 to 16 h a day, written protocol, yearly hands-on training [S]
 *  - Why: less collapse at the back, heart off the lung, blood still goes mostly to the back: same teaching as the ARDS lesson [T]
 *  - Do not turn / think first: unstable spine = absolute; high or unmonitored brain pressure = absolute in one review, "contraindicated or delayed" in another list; open chest or
 *    belly = contraindicated in some, relative in others; pregnancy = absolute in one, relative (2nd and 3rd trimester, awake) in another; sternotomy or tracheal surgery in the last 15 days
 *    and massive hemoptysis = relative: hospital guidelines (UAB, Island Health) and reviews (PMC4848155, PMC7575418, PMC7385796) [S]. Lists differ: the page says so
 *  - Severe worsening shock = stabilize first: ARDS lesson; large body size is not on the lists found, extra hands needed [T]
 *  - Team: at least 5 = airway manager at the head + 2 on each side, airway manager gives the count: London Health Sciences Centre (LHSC) [S]. ARDS lesson says 4 to 5. A sixth person: usual practice [T]
 *  - Turn: slide away from the ventilator, onto the side facing the ventilator, then prone; pause and talk it through; new sheets on the front: LHSC [S]
 *  - Arms flat along the body during the turn, one leader at the head and two people on each side: Bruni 2021 [F]. Naming the vent-side arm as the one that ends up underneath follows from the
 *    roll direction; no source spelling out that arm was opened [T]
 *  - Tube ties snug, not digging in (the face swells): usual device-injury teaching [T]; facial swelling in 23%: Bruni 2021 [F]
 *  - Deep sedation and paralysis before the turn, tube fixed and depth known, cuff 20-30 cmH2O, airway kit and suction ready: Bruni 2021 (PMC8163206) [F]; LHSC [S]. RASS -4 to -5: ARDS lesson
 *  - Feeding: hold 1 h before the turn (two protocols; one also 1 h after) or empty the stomach just before (UK guide) [S]. Prone with the head of the bed tilted up: 15, 25 and 30 degrees in three
 *    sources [S]. The page says "per policy" and gives no angle
 *  - Swimmer: raised arm on the side the face looks to; shoulder about 80, elbow 90, switch every 2 to 4 h: UK guide (ICS/FICM) [S]. Nerve guide (ICS/BOA) lists over 70 as a position to avoid [S].
 *    A review: under 90 [S]. ARDS lesson: 90 or less, every 2 h. The page checks "not over 90" and names the differences. Lower limit 60 and elbow band 70-110 in the builder are teaching limits [T]
 *  - Tube out while prone: turn on the back at once: Bruni 2021 [F]. Kit and plan reviewed at the start of each shift: LHSC [S]. A supraglottic airway as a bridge: case report only [S]
 *  - Arrest while prone: hands over T7 to T10, 0 to 2 segments below the lower tip of the shoulder blade; same rate and depth as on the back; ETCO2 to judge quality; pads on both sides under the
 *    armpits, or left shoulder and right armpit; hard surface; no advanced airway = turn supine first; a turn can take up to 5 minutes: Salem Hospital protocol and review 2022 (PMC9600933) [F]
 *    American Red Cross 2025 (reaffirmed): airway in place and turning not possible at once or risky = start prone; no airway = turn as fast as possible; shock may be tried prone; ETCO2 and arterial
 *    pressure if available [S]. AHA: prone CPR "may be reasonable" with an advanced airway if the patient cannot be placed supine (2010 wording, quoted in reviews) [S].
 *    The AHA 2025 text on prone CPR could not be opened: the page says this. ILCOR 2025 lists prone CPR as an evidence update [S]. Rate 100-120/min: code blue page
 *  - Stop early for sustained low SpO2, low BP or arrhythmia: Island Health guideline [S]. "SpO2 78% for 10 minutes on FiO2 1.0" is a fictional case that clearly passes any such rule [T]
 *  - Awake proning: COVID-19 on high flow; intubation or death at 28 days 40% (223/564) vs 46% (257/557); median 5 h a day: Ehrmann 2021 abstract [S]. 2023 expert guidance: recommended for COVID-19
 *    on high flow, CPAP or NIV; no recommendation for other causes [S]
 *  - Order of steps for falling SpO2 and for tube out; pads, eye and tongue care: usual bedside practice [T], in line with the ARDS and skin lessons
 *
 * PATIENTS (all fictional). P/F = PaO2 / FiO2, checked by script: sort game 65/0.7 = 93, 72/0.6 = 120. Belly or back: 78/0.6 = 130, 84/0.5 = 168, 84/0.7 = 120.
 *  Case: Mr. T, 54, he: 70/0.7 = 100; after 16 h prone, then 4 h supine 96/0.6 = 160. SpO2 fits the gas: PaO2 70 = about 92%, PaO2 96 = about 97%. Quiz: 63/0.7 = 90; 88/0.5 = 176.
 */
(function () {
  'use strict';
  var D = {}, ARDS = '../pulmonary/ards.html', SKIN = 'skin-pressure-injury.html', CODE = 'code-blue.html', PAD = 'sedation-pain-delirium.html';
  var TP = {
    ards: 'Acute respiratory distress syndrome (ARDS)', mvc: 'Mechanical ventilation complications', pi: 'Pressure injury', prone: 'prone positioning', air: 'airway management',
    prev: 'prevention of complications related to mechanical ventilation and NIPPV', pip: 'pressure injury prevention', sed: 'sedation', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Proning' }],
    end: 'Turned, padded, still breathing well?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: ARDS (full lesson)', href: ARDS, icon: 'lungs' },
      { label: 'Related: Code blue', href: CODE, icon: 'heart' },
      { label: 'Related: Skin and pressure injury', href: SKIN, icon: 'bandage' }
    ]
  };
  D.page = {
    title: 'Proning: turn, protect, watch',
    lead: 'Face down opens the back of the lung. Your job: a safe turn and nothing crushed.',
    eyebrow: 'Nursing skills · Breathing',
    format: { type: 'skill', label: 'Skill', min: 15 },
    hero: ['#0b2545', '#1864ab', '#e8590c'],
    chips: ['16 h or more', 'Airway person counts', 'Arm up on the face side', 'Tube, eyes, skin'],
    sections: [
      { id: 'why', nav: 'Why it works', title: 'Why face down helps', components: ['pnlung'], links: [{ label: 'Full ARDS lesson', href: ARDS, ghost: true }] },
      { id: 'who', nav: 'Who', title: 'Turn, or stop and ask?', components: ['ngdecide'] },
      { id: 'team', nav: 'Team + prep', title: 'Before you turn', components: ['ngtabs@teamTabs', 'pnteam', 'pnready'] },
      { id: 'turn', nav: 'The turn', title: 'Turn, pad, swim', components: ['ngtabs@turnTabs', 'pnturn', 'pnpads', 'pnswim'] },
      { id: 'watch', nav: 'While prone', title: 'While face down', components: ['ngtabs@watchTabs', 'points', 'foorder@drop'] },
      { id: 'emergency', nav: 'Emergencies', title: 'When it goes wrong', components: ['ngtabs@emTabs', 'pnarrest', 'foorder@out'] },
      { id: 'back', nav: 'Turn back', title: 'Belly or back?', components: ['ngtabs@backTabs', 'ngdecide@back', 'points@awake'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'The turn in bed 4', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.teamTabs = { tabs: [{ label: 'Who stands where', icon: 'user', show: ['pnteam'] }, { label: 'Get ready', icon: 'list', show: ['pnready'] }] };
  D.turnTabs = { tabs: [{ label: 'The turn', icon: 'pnprone', show: ['pnturn'] }, { label: 'Pads', icon: 'pnpad', show: ['pnpads'] }, { label: 'Head and arms', icon: 'pnarm', show: ['pnswim'] }] };
  D.watchTabs = { tabs: [{ label: 'What to watch', icon: 'eye', show: ['points'] }, { label: 'SpO₂ is falling', icon: 'warn', show: ['foorder@drop'] }] };
  D.emTabs = { tabs: [{ label: 'No pulse', icon: 'heart', show: ['pnarrest'] }, { label: 'Tube is out', icon: 'pntube', show: ['foorder@out'] }] };
  D.backTabs = { tabs: [{ label: 'Belly or back?', icon: 'pnswap', show: ['ngdecide@back'] }, { label: 'Awake proning', icon: 'user', show: ['points@awake'] }] };

  /* ---------- 1) why ---------- */
  D.pnlung = {
    views: [
      { id: 'supine', label: 'On the back', sev: 'severe', text: '<b>The back of the lung is crushed.</b> The heart, the wet lung and the belly all press on it. Those air sacs shut.' },
      { id: 'prone', label: 'Face down', sev: 'normal', text: '<b>The back opens.</b> The heart now rests on the breastbone. Some sacs shut at the front, but the back is bigger: more open up than close.' }
    ],
    blood: { label: 'Show the blood flow', text: '<b>Thick red ring = more blood.</b> Most blood goes to the back of the lung, in both positions. Face down, that blood finally meets open air sacs.' },
    crit: [{ big: 'P/F < 150', text: 'FiO₂ 0.6 or more, PEEP 5 or more' }, { big: '16 h or more', text: 'in a row, each session' }, { big: 'Early', text: 'don’t save it for last' }],
    note: 'A simple drawing, not a scan. In the right patients, long early sessions <b>save lives</b>.'
  };
  D.ngdecide = {
    title: 'The doctor asks: “Can we prone?”',
    a: { label: 'Can turn', icon: 'pnprone' }, b: { label: 'Stop and ask', icon: 'hand' },
    items: [
      { cue: 'PaO₂ 65 on FiO₂ 0.7. <b>P/F 93.</b> PEEP 12. On the vent since last night.', ans: 'a', why: 'Severe ARDS, early. This is who it helps most.' },
      { cue: 'Car crash. P/F 105. <b>C-spine is broken and not fixed.</b>', ans: 'b', why: '<b>Unstable spine: on every no-go list.</b> Fix it first.' },
      { cue: 'P/F 120. She weighs <b>330 lb</b>.', ans: 'a', why: 'Size alone is not a reason to say no. More hands, right bed, belly free.' },
      { cue: 'Head injury. P/F 112. <b>ICP 32 and climbing.</b>', ans: 'b', why: '<b>High brain pressure:</b> face down can push it higher. A hard no in many lists.' },
      { cue: '<b>Heart surgery 4 days ago.</b> P/F 98.', ans: 'b', why: '<b>Fresh sternotomy: relative.</b> The surgeon weighs it. The first 15 days are the usual worry.' },
      { cue: 'Belly left <b>open</b> after surgery. P/F 90.', ans: 'b', why: '<b>Open belly or open chest:</b> a no in some lists, “weigh it” in others. Never without the surgeon.' },
      { cue: '<b>Chest tube</b>, no air leak. P/F 110.', ans: 'a', why: 'Plan the tubing, keep the box below the chest, no clamp without an order.' },
      { cue: '<b>32 weeks pregnant.</b> P/F 101.', ans: 'b', why: '<b>Lists differ.</b> It has been done, with the belly free and obstetrics in the room.' },
      { cue: 'P/F 95. <b>MAP 50 and falling</b> on two pressors.', ans: 'b', why: 'Stabilize first. Then ask again: he may still need it.' }
    ],
    done: '<b>Usually a hard no:</b> unstable spine, high brain pressure.<br><b>Weigh it with the team:</b> open chest or belly, fresh sternotomy, late pregnancy, heavy bleeding from the lungs, bad shock.<br>Hospital lists differ. Yours decides.'
  };

  /* ---------- 2) team + prep ---------- */
  D.pnteam = { start: 'air', people: [
    { id: 'air', label: 'Airway: the boss', text: 'Holds tube and head with both hands. Does nothing else. <b>Only this person counts:</b> “On three. One, two, three.”' },
    { id: 'l1', label: 'Shoulder, vent side', text: 'Tucks the <b>vent-side arm</b> flat along his body: it ends up underneath. Receives him on the side turn. Watches the circuit.' },
    { id: 'l2', label: 'Hip, vent side', text: 'Hips and legs. Watches the catheter and drains.' },
    { id: 'r1', label: 'Shoulder, far side', text: 'Keeps the other arm flat along his body, starts the roll. Watches the neck line.' },
    { id: 'r2', label: 'Hip, far side', text: 'Rolls the hips <b>together</b> with the shoulders: one log, no twist.' },
    { id: 'six', label: 'Reader', text: 'Reads the checklist out loud, watches the monitor, moves lines. <b>Can say “stop”. So can anyone.</b>' }
  ], note: '<b>At least 5</b> is common, more for a big patient or many lines. Someone who can re-intubate should be close. Your policy sets the team.' };
  D.pnready = { title: 'Twelve jobs before the count', items: [
    { icon: 'pnsleep', label: 'Deep sedation', why: 'Target is often RASS −4 to −5, per order. <b>Paralytic only after he is deeply asleep.</b> Paralyzed and awake is torture.' },
    { icon: 'pnfeed', label: 'Feeds paused', why: 'Many units: 1 hour before. Others empty the stomach right before. Per policy. Restart when face down.' },
    { icon: 'pntube', label: 'Tube depth', why: 'Read the number at the teeth <b>out loud</b> and write it down. It is your proof later.' },
    { icon: 'bandage', label: 'Tube ties', why: 'New, snug, off the lips, <b>not digging in: his face will swell.</b> Spit loosens tape when he is face down.' },
    { icon: 'waves', label: 'Suction', why: 'Mouth and tube now. Gravity will bring up more.' },
    { icon: 'lungs', label: 'FiO₂ 100%', why: 'A cushion for the turn. Wean it again after.' },
    { icon: 'pnlid', label: 'Eyes', why: 'Lube in, lids closed and taped. <b>A dry or pressed eye can go blind.</b> Contacts out.' },
    { icon: 'pnlip', label: 'Tongue in', why: 'A swollen tongue gets bitten. Bite block not pressing on the lip. Take dentures out.' },
    { icon: 'syringe', label: 'Lines', why: 'Upper lines go up over the head, lower lines go down. Slack for the turn. Pressors: pump bags not near empty.' },
    { icon: 'pnlead', label: 'ECG leads', why: 'Off the chest, ready for the back. Keep SpO₂ and the art line on so you are never blind.' },
    { icon: 'eye', label: 'Skin check', why: 'Look at the whole front now. Foam on face and bony spots.' },
    { icon: 'bolt', label: 'Plan B', why: 'Bag, mask, airway kit, code cart. Say it out loud: “If the tube comes out, we turn him back.”' }
  ], done: '<b>All set. Now pause:</b> names, roles, which way, who counts.', note: 'Deep sedation and paralysis: see <a href="' + PAD + '">sedation, pain and delirium</a>.' };

  /* ---------- 3) the turn ---------- */
  D.pnturn = { title: 'Run the turn', prompt: 'Tap what comes <b>next</b>.', items: [
    { t: 'Pause: names, roles, tube depth', d: 'the airway person will count', no: 'The team has not talked yet. Pause first.' },
    { t: 'Pads and a clean sheet on his front', d: 'chest and hips; belly stays free', no: 'What will he land on? Get the front ready first.' },
    { t: 'Slide him to the edge, away from the vent', d: 'makes room; now tuck the vent-side arm flat, it goes under', no: 'He would roll off the bed. Make room first.' },
    { t: 'Roll him onto his side, facing the vent', d: 'stop here: tube, lines, SpO₂, under arm not twisted', no: 'One move at a time. Is there room for the roll?' },
    { t: 'Lower him onto his belly', d: 'face to one side, tube free', no: 'Stop on the side first and check the tube.' },
    { t: 'Check tube depth, breath sounds, ETCO₂', d: 'then leads on the back, arms, eyes, pads', no: 'You check when he is down. He isn’t yet.' }
  ], done: '<b>Safe turn.</b> The airway check comes before anything else. Lift sheets and beds differ: follow your own method.' };
  D.pnpads = { spots: [
    { id: 'head', x: 100, y: 22, label: 'Forehead', text: 'Foam. No ring or donut.' },
    { id: 'cheek', x: 116, y: 54, label: 'Cheek, ear, eye', text: 'Ear flat, not folded. <b>Nothing touches the eye.</b>' },
    { id: 'chin', x: 88, y: 77, label: 'Chin, lips, tube', text: 'Tube off the lip. Holder not cutting in.' },
    { id: 'chest', x: 100, y: 120, label: 'Chest and breasts', text: 'Pad across the upper chest. Breasts not pinched. No ECG sticker or line cap under him.' },
    { id: 'hipl', x: 78, y: 196, label: 'Right hip bone', text: 'Pads here lift the pelvis, so the <b>belly hangs free</b>.' },
    { id: 'hipr', x: 122, y: 196, label: 'Left hip bone', text: 'Same on this side. Belly free = easier breaths.' },
    { id: 'groin', x: 100, y: 226, label: 'Genitals, catheter', text: 'Scrotum or penis free. Catheter runs down between the legs.' },
    { id: 'knee', x: 80, y: 280, label: 'Knees', text: 'Soft pad under both.' },
    { id: 'toes', x: 120, y: 344, label: 'Shins and toes', text: 'Pillow under the shins. Toes hang free.' }
  ], done: 'All padded. Look again at every head turn, and chart it.' };
  D.pnswim = { text: {
    ok: '<b>Swimmer.</b> Arm up on the face side, shoulder at 90° or less, elbow bent, hand near the face. Other arm down along the body.',
    side: '<b>Wrong side.</b> He looks away from the raised arm. That stretches the nerves in his neck.',
    high: '<b>Shoulder over 90°.</b> The nerve bundle in the armpit is on stretch. He can’t tell you it hurts.',
    low: '<b>Safe for the nerve,</b> but the elbow digs into the mattress. Bring the arm up a little.',
    elbow: '<b>Bend the elbow to about 90°.</b> Too straight or too bent pulls on the arm nerves.',
    swap: '<b>Time to switch.</b> Turn the face to the other side and swap the arms. Airway person holds the tube.' },
    note: '<b>How far, how often?</b> Sources differ: 80° with the elbow at 90°, never over 90°, or not over 70°. Switch every <b>2 to 4 hours</b>, per policy. Shoulder never pushed back.' };

  /* ---------- 4) while prone ---------- */
  D.points = { items: [
    { icon: 'pntube', label: 'Tube', sev: 'critical', text: '<b>Depth at the teeth after every move.</b> ETCO₂ wave on the screen, breath sounds both sides (listen on the back).' },
    { icon: 'lungs', label: 'Oxygen', sev: 'severe', text: '<b>A short dip after the turn is common.</b> Blood gas per order. Some patients improve in an hour, some take much longer.' },
    { icon: 'pnfeed', label: 'Feeding', sev: 'info', text: '<b>Yes, he can be fed.</b> Whole bed tilted, head end up. Pause for every turn. Vomit? Stop, suction, call.' },
    { icon: 'pnarm', label: 'Arms', sev: 'severe', text: '<b>The arm nerves (brachial plexus) stretch easily.</b> Check angle, pulses and hand color. Later, awake: weak or numb arm? Report it.' },
    { icon: 'eye', label: 'Eyes', sev: 'critical', text: '<b>Closed, lubed, free.</b> Check at every head turn. Swelling is common: tilt the head end up. Red, cloudy or bulging eye: call.' },
    { icon: 'bandage', label: 'Skin', sev: 'moderate', text: '<b>Face, chest, hips, knees.</b> The most common harm. Look at each head turn. More: <a href="' + SKIN + '">skin lesson</a>.' },
    { icon: 'pulse', label: 'BP and lines', sev: 'moderate', text: '<b>Re-zero the art line.</b> BP may dip after the turn. Find every line, hub and drain. Nothing under him.' },
    { icon: 'pnsleep', label: 'Sedation', sev: 'info', text: '<b>Deep while paralyzed.</b> Fast heart, high BP, tears? He may be awake. Lighten later, per order.' }
  ] };
  D.drop = { title: 'Ten minutes after the turn: SpO₂ 81%', prompt: 'The SpO₂ wave is good. Tap what comes <b>next</b>.', items: [
    { t: 'Call for help, FiO₂ to 100%', d: 'first, then find out why', no: 'Buy time first: help and oxygen.' },
    { t: 'Look at the tube: depth, kink, ETCO₂', d: 'did it move? bitten? unplugged?', no: 'Start with the tube. It moves most.' },
    { t: 'Pass a suction catheter', d: 'a plug is common after the turn', no: 'Is the tube still in the right place? Look first.' },
    { t: 'Listen to both sides, on the back', d: 'one side silent: tube too deep, or a collapsed lung', no: 'Is the tube open? Check that first.' },
    { t: 'Still low? Turn him back', d: 'provider in the room, full team, same count', no: 'Fix the quick things first. A turn takes minutes.' }
  ], done: '<b>Help, tube, plug, both lungs, turn.</b> If he crashes at any point, skip ahead and turn.' };

  /* ---------- 5) emergencies ---------- */
  D.pnarrest = {
    views: [{ id: 'in', label: 'Tube in and secure' }, { id: 'out', label: 'No tube, or it’s out' }],
    out: '<b>Turn him on his back now.</b> Without a tube you can’t keep the airway open face down. Then normal CPR.',
    ask: 'The team can’t turn him at once. Tap where your hands go.',
    hands: [
      { id: 'up', x: 160, y: 108, label: 'Between the tops of the shoulder blades', text: '<b>Too high.</b> The heart is lower.' },
      { id: 'mid', x: 160, y: 164, ok: true, label: 'Middle of the back, at the lower tips of the shoulder blades', text: '<b>Here: T7 to T10.</b> On the spine, at or just below the lower tips of the shoulder blades. Same speed and depth as on the chest. Something firm under the chest.' },
      { id: 'low', x: 160, y: 226, label: 'Lower back', text: '<b>Too low.</b> The belly is under your hands, not the heart. No blood moves.' },
      { id: 'side', x: 196, y: 192, label: 'Ribs on the side', text: '<b>Off center.</b> Ribs break and the heart is missed.' }
    ],
    pads: [
      { id: 'sides', label: 'Both armpits', text: '<b>One pad on each side,</b> under the armpit. Easy to reach.' },
      { id: 'diag', label: 'Shoulder + armpit', text: '<b>Left shoulder and right armpit.</b> The heart lies between them.' }
    ],
    done: 'Watch <b>ETCO₂ and the art line</b> to see if your push works. Gather the team and turn him when it won’t stop CPR for long.',
    note: 'Based on small studies and one hospital protocol. Red Cross 2025 and earlier AHA guidance: with a tube in, starting face down is reasonable if you can’t turn at once. We could not open the AHA 2025 wording. <b>Know your unit’s plan.</b> More: <a href="' + CODE + '">code blue</a>.'
  };
  D.out = { title: 'The tube is on the pillow', prompt: 'He has a pulse. Tap what comes <b>next</b>.', items: [
    { t: 'Shout: “Tube is out! I need everyone”', d: 'code button or airway call', no: 'You can’t turn him alone. Call first.' },
    { t: 'Turn him on his back, now', d: 'no perfect setup; protect the neck lines', no: 'Hard to do face down. What comes before that?' },
    { t: 'Open the airway, bag with 100% oxygen', d: 'two hands on the mask, suction ready', no: 'He is still face down, or no help yet.' },
    { t: 'Expert puts a new tube in', d: 'you have the drugs and kit ready', no: 'Oxygen first. The tube can wait a minute.' },
    { t: 'ETCO₂ wave, both lungs, depth, X-ray', d: 'then call family, write it down', no: 'There is no new tube to check yet.' }
  ], done: '<b>Call, turn, bag, tube, check.</b> Can’t turn yet? Oxygen on, and the expert may try a mask or a laryngeal airway as a bridge.' };

  /* ---------- 6) back ---------- */
  D.back = {
    title: 'Where should he be now?', a: { label: 'On his belly', icon: 'pnprone' }, b: { label: 'On his back', icon: 'bed' },
    items: [
      { cue: '<b>10 hours</b> face down. PaO₂ 78 on FiO₂ 0.6 (P/F 130). Stable.', ans: 'a', why: 'It’s working. Finish at least 16 hours.' },
      { cue: '<b>17 hours</b> done. Stable. Full team is here.', ans: 'b', why: 'Session done. Same checklist, same count. Then watch: some drop again.' },
      { cue: 'On his back for 4 hours. PaO₂ 84 on FiO₂ 0.7. <b>P/F 120.</b>', ans: 'a', why: 'Still under 150. Back to the belly. Many need several days.' },
      { cue: 'On his back for 4 hours. PaO₂ 84 on FiO₂ 0.5, PEEP 8. <b>P/F 168.</b>', ans: 'b', why: '<b>This is the finish line:</b> P/F 150 or more, 4 hours after the turn, PEEP 10 or less, FiO₂ 0.6 or less.' },
      { cue: 'Face down 3 hours. <b>SpO₂ 78% for 10 minutes</b> on FiO₂ 1.0. Tube is fine.', ans: 'b', why: 'It is not helping, it is harming. Provider in the room, turn, rethink.' }
    ],
    done: '<b>Turning back is just as risky.</b> Feeds paused, tube held, pressors ready. Chart hours, skin, eyes, tube depth.'
  };
  D.awake = { items: [
    { icon: 'user', label: 'Who?', sev: 'info', text: '<b>Awake, on high flow or a mask, can turn himself.</b> Best proof is in COVID-19: 40 in 100 were intubated or died, against 46 in 100. Other causes: not proven. Needs an order.' },
    { icon: 'clock', label: 'How long?', sev: 'normal', text: '<b>As long as he can stand it.</b> Longer seems better. Pillow under chest and hips, call light in hand. Side-lying is a fair break.' },
    { icon: 'eye', label: 'Watch', sev: 'severe', text: '<b>Breathing rate and effort, not only SpO₂.</b> Cannula still in the nose? Tubing free?' },
    { icon: 'warn', label: 'Stop', sev: 'critical', text: '<b>Tiring, confused, vomiting, SpO₂ falling?</b> Sit him up and call. Don’t let a good position delay the tube.' }
  ] };

  /* ---------- 7) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'pntube', label: 'Tube number changed', when: 'after any move', sev: 'critical', signs: ['It was 23 at the teeth, now 20 or 26', 'New alarm, ETCO₂ wave flat or odd'], do: ['<b>Hold the tube. Don’t push it in.</b> FiO₂ 100%', '<b>Say:</b> “Tube was 23, now 20. I need respiratory and the airway doctor now.”'] },
    { icon: 'pulse', label: 'BP falls and stays low', when: 'first 30 minutes', sev: 'severe', signs: ['MAP under 65 after you re-zero', 'Pressor line kinked or under him'], do: ['<b>Trace the pressor line, hand to hub</b>', '<b>Say:</b> “MAP 54 since the turn. Line is open. Do you want fluid or more pressor? Do we turn back?”'] },
    { icon: 'eye', label: 'Red, swollen or open eye', when: 'any head turn', sev: 'severe', signs: ['Lid open, cloudy eye, eye pressed on foam'], do: ['<b>Free the eye, lube, close it</b>', '<b>Say:</b> “His right eye was open against the pillow. It’s red. Please look, and do we call eye care?”'] },
    { icon: 'pnarm', label: 'Cold or weak arm', when: 'prone, or days later', sev: 'moderate', signs: ['Pale hand, weak pulse', 'Awake: can’t lift it, numb, burning'], do: ['<b>Lower the arm, check the pulse</b>', '<b>Say:</b> “New weak right arm since proning. I’m worried about the nerves.”'] }
  ] };

  /* ---------- 8) case ---------- */
  D.case = {
    title: 'Mr. T, 54, bed 4',
    intro: 'Flu, then ARDS. On the vent for 20 hours. PEEP 12, PaO₂ 70 on FiO₂ 0.7: <b>P/F 100</b>. Tube 23 cm at the teeth.',
    start: { hr: 104, sbp: 112, dbp: 64, spo2: 92, rr: 26 },
    steps: [
      { label: 'Decide', cue: 'Spine is fine. No surgery. On rounds the team asks what you think.', options: [
        { text: 'Prone him today, for 16 hours or more', ok: true, why: 'P/F under 150 on high settings, early. This is his window.' },
        { text: 'Wait until FiO₂ reaches 1.0, then prone', why: 'Proning is not a last resort. Early works best.' },
        { text: 'Prone him for 4 hours and see if it helps', why: 'Short sessions did not save lives. Plan for 16 or more.' } ] },
      { label: 'Prepare', cue: 'The team is at the bed. He coughs and pulls at the tube. A paralytic is ordered.', options: [
        { text: 'Give the paralytic now, so he stops coughing', why: 'He would be awake and unable to move.' },
        { text: 'Turn quickly, he will settle on his belly', why: 'Coughing during a turn is how tubes come out.' },
        { text: 'Get him deeply sedated first, then paralyze', ok: true, why: 'Asleep and pain-free first. Always.' } ] },
      { label: 'After the turn', cue: 'He is down. High-pressure alarm. No breath sounds on the left. Tube is at <b>26 cm</b>.', vitals: { hr: 122, sbp: 98, dbp: 56, spo2: 82, rr: 26 }, options: [
        { text: 'Tube is too deep: 100% oxygen, get it pulled back', ok: true, why: 'It slid 3 cm into the right lung. The airway person moves it back to 23, then you listen again.' },
        { text: 'Turn him back, he can’t tolerate it', why: 'The cause is the tube. Fix it in seconds.' },
        { text: 'Raise PEEP to open up the left lung', why: 'No air reaches the left. PEEP only stretches the right.' } ], after: { hr: 106, sbp: 110, dbp: 62, spo2: 94, rr: 26 } },
      { label: 'Arms', cue: 'Hour 3. He faces <b>right</b>. His <b>right</b> arm is up, the shoulder at about 120°.', options: [
        { text: 'Leave it, the arm is on the correct side', why: 'Right side, wrong angle. The nerves are on stretch.' },
        { text: 'Lower the arm, so the shoulder is under 90°', ok: true, why: 'Then bend the elbow and check his pulse and hand color.' },
        { text: 'Turn his face to the left, keep the arm', why: 'Now he looks away from the raised arm. That is worse.' } ] },
      { label: 'Finish', cue: '16 hours done. He is back on his back for 4 hours: PaO₂ 96 on FiO₂ 0.6, PEEP 10. <b>P/F 160.</b>', vitals: { hr: 92, sbp: 118, dbp: 68, spo2: 97, rr: 24 }, options: [
        { text: 'Prone again now, every patient needs three days', why: 'There is no fixed number of days. His numbers decide.' },
        { text: 'Take the tube out, his ARDS is over', why: 'FiO₂ 0.6 and PEEP 10 is still a lot of help.' },
        { text: 'Keep him on his back and watch the P/F', ok: true, why: 'Over 150 after 4 hours at these settings: goal met. If it falls again, back to the belly.' } ] }
    ],
    summary: '<b>Early, long, deeply asleep.</b> After each move: tube first. Arm under 90°, on the face side. The P/F on his back tells you when to stop.'
  };

  /* ---------- 9) exam + quiz ---------- */
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Test plan', icon: 'lungs', items: [{ text: TP.ards, href: ARDS }, TP.mvc, TP.pi] }, { label: 'Nursing actions', icon: 'check', items: [TP.prone, TP.air, TP.prev, TP.pip, TP.sed, TP.emerg] }],
    source: 'This is a supporting skill, not a numbered test-plan item of its own. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Who', plan: [TP.ards, TP.prone], q: 'Four patients have ARDS. Which one should the nurse expect to be turned prone today?',
      options: ['PaO₂ 63 on FiO₂ 0.7, PEEP 12, day 1', 'PaO₂ 88 on FiO₂ 0.5, PEEP 8, day 5', 'PaO₂ 64 on FiO₂ 0.8, ICP 34 mmHg', 'PaO₂ 66 on FiO₂ 0.7, unstable T6 fracture'], answer: 0,
      why: 'P/F 90, early, on high settings: the group that gains most. P/F 176 is above 150. High brain pressure and an unstable spine are reasons not to turn.' },
    { tag: 'Why', plan: [TP.ards, TP.prone], q: 'A family member asks why their father is lying face down. Which answer is BEST?',
      options: ['“It lets fluid run out of his lungs.”', '“It rests his heart, so he needs less medicine.”', '“It opens the back of his lungs, where most of the blood goes.”', '“It keeps the skin on his back from breaking down over the week.”'], answer: 2,
      why: 'Face down takes weight off the back of the lungs. Air reaches the part that gets the most blood. Some mucus may drain, but that is not the main reason.' },
    { tag: 'Before', plan: [TP.sed, TP.prone], q: 'The team is ready to turn a patient prone. Which finding must the nurse fix FIRST?',
      options: ['Tube feeding was stopped 1 hour ago, as ordered', 'He is on a paralytic, with tears and HR 128', 'The ECG stickers are still on his chest', 'FiO₂ was raised to 100% for the turn'], answer: 1,
      why: 'Tears and a fast heart rate under a paralytic mean he may be awake. Deepen sedation and pain relief before anyone moves him.' },
    { tag: 'After', plan: [TP.air, TP.prev], q: 'A patient was just turned prone. What does the nurse check FIRST?',
      options: ['The padding under the hips and knees', 'Eye lubricant and lid closure', 'Raised arm and shoulder angle', 'Tube depth, ETCO₂ and breath sounds'], answer: 3,
      why: 'The turn is when tubes move. Airway first, then leads, arms, eyes and pads.' },
    { tag: 'Position', plan: [TP.prone, TP.prev], q: 'A prone patient faces left. Which arm position protects the nerves?',
      options: ['Left arm up, shoulder 80°, elbow 90°', 'Right arm up, shoulder 80°, elbow 90°', 'Left arm up, shoulder 120°, elbow straight', 'Both arms up over the head on pillows'], answer: 0,
      why: 'The raised arm goes on the side he faces, with the shoulder not over 90° and the elbow bent. Switch sides every 2 to 4 hours, per policy.' },
    { tag: 'Tube out', plan: [TP.air, TP.emerg], q: 'While prone, a patient coughs out the breathing tube. SpO₂ is 80% and he has a pulse. After calling for help, what comes NEXT?',
      options: ['Start compressions on the middle of the back', 'Call for a chest X-ray to confirm it', 'Turn him on his back and bag with 100% oxygen', 'Slide the tube back in along the same path'], answer: 2,
      why: 'A lost airway face down means turn now, then mask and bag. He has a pulse, so no compressions. A tube is never pushed back in blindly.' },
    { tag: 'Arrest', plan: [TP.emerg], q: 'An intubated prone patient loses his pulse. Two nurses are there; the turning team is minutes away. What is the BEST action?',
      options: ['Wait for the full team, turn him, then start to compress', 'Compress over the spine, low between the shoulder blades', 'Compress over the lower back, right above the hip bones', 'Shock first, and compress when he is on his back'], answer: 1,
      why: 'With a secure tube, start where he is: hands over T7 to T10, same rate and depth. Turn him when enough hands arrive. Follow your unit’s plan.' },
    { tag: 'All that apply', type: 'sata', plan: [TP.prone, TP.pip], q: 'A patient is 6 hours into a prone session. Which actions are right? Select ALL that apply.',
      options: ['Restart tube feeding, with the head end of the bed tilted up', 'Look at the face and eyes at each head turn', 'Put a donut ring under the cheek', 'Keep the belly free between chest and hip pads', 'Turn him back when P/F reaches 130'], answer: [0, 1, 3],
      why: 'Feeding, eye and skin checks and a free belly are all part of the care. Rings cut off blood flow. At 6 hours and P/F 130 he should stay prone, to 16 hours or more.' }
  ];

  /* ---------- 10) refs ---------- */
  D.refs = {
    list: [
      'Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome. N Engl J Med. 2013;368(23):2159-2168.',
      'American Association of Critical-Care Nurses. Practice alert: manual prone positioning in adults: reducing the risk of harm through evidence-based practices. Crit Care Nurse. 2023. doi:10.4037/ccn2023174',
      'McCraw C, Baber C, Williamson AH, et al. Prone cardiopulmonary resuscitation (CPR) protocol: a single-center experience at implementation and review of literature. Cureus. 2022;14(9):e29604. doi:10.7759/cureus.29604. PMCID PMC9600933.',
      'Bruni A, Garofalo E, Longhini F. Avoiding complications during prone position ventilation. Intensive Crit Care Nurs. 2021;66:103064. doi:10.1016/j.iccn.2021.103064. PMCID PMC8163206.',
      'American Red Cross. Healthcare guidelines: summary of reaffirmed guidelines (prone CPR), 2025. guidelines.redcross.org.',
      'Intensive Care Society, Faculty of Intensive Care Medicine. Guidance for: prone positioning in adult critical care. ics.ac.uk.',
      'Intensive Care Society, British Orthopaedic Association. Prone position plexopathy: guidance on prevention and management. ics.ac.uk.',
      'London Health Sciences Centre, Critical Care Trauma Centre. Procedure: turning a ventilated patient prone. lhsc.on.ca.',
      'Ehrmann S, Li J, Ibarra-Estrada M, et al. Awake prone positioning for COVID-19 acute hypoxaemic respiratory failure: a randomised, controlled, multinational, open-label meta-trial. Lancet Respir Med. 2021;9(12):1387-1395.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the prone CPR article and the 2021 article on avoiding harm (Bruni) were read in full. All other sources were checked through published summaries only. Who, how long and when to stop match our ARDS lesson. The order of the bedside steps is usual practice, not one guideline.',
    disclaimer: 'For education and exam review. Follow your hospital’s proning protocol and your provider’s orders. All patients are fictional.'
  };

  window.SHOCK_DATA = D;
})();
