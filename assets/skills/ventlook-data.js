/*
 * The ventilator: what a nurse looks at. A nursing SKILL page (not a numbered test-plan item), listed at stop 4 of the room, Airway and tubes.
 * Page data for ShockUI (page shell, exam, refs) + VentLook (assets/skills/ventlook.js: vnwalk, vnscreen, vnalarm, vnroles) + DefibUI dfquiz.
 * Audience: bedside ICU nurses. Scope: look, first moves, who to call. It does not teach how to set or change a ventilator.
 *
 * SOURCES (opened December 25, 2026, unless marked)
 *   Plateau 30 or less, tidal volume by predicted weight, check PEEP and auto-PEEP, cuff by manometer, skin around the tube, humidification
 *     ........ AARC guideline Patient-Ventilator Assessment 2024 (aarc.org page with the recommendations)
 *   Peak usually kept below 40, plateau below 30; the RT manages and adjusts the ventilator; whoever changes an alarm limit needs the same
 *     competency; never silence an alarm before the cause is checked ........ StatPearls "point of care" ventilator page (41726)
 *   Off the vent, bag, easy = machine, hard = tube or lungs; let the patient breathe out fully ........ LITFL High airway pressures; StatPearls
 *     Mechanical Ventilation (DOPES); EMResident ventilator alarms
 *   Nurses' usual first steps (patient, connections, kinks, water, suction, humidifier) and when they call; settings and limits are not
 *     changed by nurses alone ........ BMJ Open 2026;16(7):e117928 (15 nurses, one hospital)
 *   Water, leaks and a leaking cuff can trigger extra breaths ........ LITFL Auto-triggering
 *   Pain, fear, sedation and the cause before more sedation ........ Mellott, Crit Care Nurse 2009;29(6):41-55
 *   High-pressure limit about 10 to 15 above the usual peak ........ one hospital policy (UTMB); said on the page as "often", set by the RT
 *   Head up 30 to 45, toothbrushing without chlorhexidine, circuit changed only when dirty or broken, light sedation, breathing trials
 *     ........ SHEA/IDSA/APIC 2022, table 2
 *   Scope: Washington's board lets a trained RN adjust settings with an order; Kentucky lists ventilator weaning for RNs with an order;
 *     New York's respiratory therapy law does not bar other licensed people from acting within their own scope. So: policy and order decide.
 *   Cuff 20 to 30 cmH2O, CO2 wave gone = tube out or apart until proven otherwise, needle or chest tube for tension pneumothorax, unplanned
 *     extubation ........ same as the live lessons on this site (ventilator complications; suctioning and trach care)
 *   Not opened: the AACN settings PDF and the Lippincott pocket card (the pages did not load).
 * NUMBERS of the teaching patient: 18 breaths x 0.44 L = 7.9 L/min. Curves: PulmVent.model, a teaching model, not a ventilator. All patients are fictional.
 */
(function () {
  'use strict';
  var D = {};
  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: The ventilator' }],
    end: 'Done with the ventilator?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next: Suctioning and trach care', href: 'suctioning-trach-care.html', icon: 'lungs' },
      { label: 'Go deeper: Mechanical ventilation complications (exam lesson)', href: '../pulmonary/mechanical-ventilation-complications.html', icon: 'gauge' }
    ]
  };
  D.page = {
    title: 'The Ventilator: What a Nurse Looks At',
    lead: 'You don’t run the machine. You watch the patient on it, and you know the first move when it rings.',
    eyebrow: 'Respiratory · Skill',
    format: { type: 'skill', label: 'Skill', min: 15 },
    hero: ['#0b2545', '#7a2e12', '#d9692b'],
    chips: ['Patient first, then the machine', 'In trouble: off the vent and bag', 'Settings: RT and provider'],
    sections: [
      { id: 'walk', nav: 'Walk the line', title: 'Walk the line: patient to machine', sub: 'Ten stops. Same order every shift, after every move and after every alarm.', components: ['vnwalk'] },
      { id: 'screen', nav: 'The screen', title: 'Read the screen', sub: 'Tap any number or wave. This is a calm patient, so learn his normal.', components: ['vnscreen'] },
      { id: 'alarm', nav: 'Alarms', title: 'It rings. What now?', sub: 'First the patient. Then find the cause in the picture.', components: ['vnalarm'] },
      { id: 'role', nav: 'Your job', title: 'Your job, the RT’s job', sub: 'Three people, one patient. Know your part.', components: ['vnroles'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: 'Five hard ICU moments. The obvious answer is often the wrong one.', components: ['dfquiz', 'exam'] }
    ]
  };

  /* ---------- 1) walk ---------- */
  D.vnwalk = {
    startTitle: 'Follow the air',
    intro: 'Blue hose: air goes in. White hose: air comes back. Start at the patient, not at the screen.',
    doneTitle: 'You walked the whole line',
    end: 'Patient, tube, tubing, machine, rescue gear. <b>Now do it at a real bed, with your hand on the tubing.</b>',
    stops: [
      { id: 'chest', label: 'the chest', view: [640, 460, 225, 190], pin: [765, 590], far: [775, 610], icon: 'lungs', title: 'The patient, first',
        look: ['Both sides of the chest rise together.', 'He looks calm, in step with the machine.', 'SpO₂, heart rate and blood pressure. Then listen to both sides.'], act: '<b>One side still, or the pressure falls?</b> Call for help now.' },
      { id: 'tube', label: 'the tube', view: [655, 458, 105, 88], pin: [704, 502], far: [660, 446], icon: 'ruler', title: 'The tube at the lips',
        look: ['Read the cm mark. Here it is 23. Same as charted?', 'Holder snug, clean and dry.', 'Lips, tongue and cheeks: any sore?'], act: '<b>The mark changed?</b> Hold the tube still and call. Never push it in or pull it back yourself.' },
      { id: 'cuff', label: 'the cuff', view: [668, 490, 105, 88], pin: [709, 553], far: [652, 598], icon: 'vncuff', title: 'The cuff',
        look: ['A soft balloon in the windpipe. It seals the air in.', 'Pressure <b>20 to 30 cmH₂O</b>, with a gauge. You or the RT, per policy.', 'The small outside balloon only shows that there is air. It does not show the pressure.'], act: '<b>You hear gurgling, or his voice?</b> Air is leaking past. Check the cuff and the cm mark.' },
      { id: 'co2', label: 'the CO₂ sensor', view: [680, 440, 95, 79], pin: [728, 485], far: [714, 420], icon: 'vnwave', title: 'The CO₂ sensor',
        look: ['One wave on the monitor for every breath.', 'It proves that air comes back from the lungs.'], act: '<b>The wave is gone?</b> Tube out, blocked or apart until you prove it is not. Look at the patient now.' },
      { id: 'hose', label: 'the tubing', view: [490, 350, 300, 250], pin: [600, 395], far: [590, 392], icon: 'vnhose', title: 'The tubing',
        look: ['Follow both hoses with your hand.', 'No kink. Nothing under his arm or the rail.', 'Every joint is tight. The holder arm carries the weight, not his lips.'], act: '<b>Before every turn:</b> one person has the tube and the tubing, and nothing else.' },
      { id: 'water', label: 'the water', view: [420, 610, 150, 125], pin: [496, 684], icon: 'vntrap', title: 'Water in the line',
        look: ['Warm wet air turns to water in the hose.', 'The trap hangs at the lowest point, below his mouth.', 'Tip water <b>away from him</b>, into the trap. Gloves on. It is dirty water.'], act: '<b>Never let it run toward the patient.</b> It carries germs. It can also set off false breaths.' },
      { id: 'heat', label: 'the humidifier', view: [325, 640, 160, 133], pin: [403, 690], icon: 'vnheat', title: 'The humidifier',
        look: ['It warms and wets the air, as the nose would.', 'On, warm, with water inside.', 'Some patients have a small filter at the tube instead. Is it clean, not soaked?'], act: '<b>Mucus getting thick, or the water is low?</b> Tell the RT. Dry air makes plugs.' },
      { id: 'machine', label: 'the machine', view: [262, 350, 240, 400], pin: [384, 455], icon: 'vnplug', title: 'The machine',
        look: ['Plugged into a red outlet (emergency power).', 'Light green, sound on. No alarm muted and forgotten.', 'The settings match the order.'], act: '<b>Settings and order do not match?</b> Don’t fix it on the screen. Call the RT.' },
      { id: 'bag', label: 'the bag', view: [728, 382, 130, 108], pin: [797, 424], far: [788, 432], icon: 'vnbag', title: 'The bag and mask',
        look: ['Within reach, joined to oxygen. Turn it on and squeeze it.', 'The mask fits his face, in case the tube comes out.', 'A PEEP valve on it, if he is on PEEP.'], act: '<b>Check it before you need it.</b> If the machine fails, this is his breathing.' },
      { id: 'suck', label: 'suction', view: [765, 345, 125, 104], pin: [848, 414], far: [842, 412], icon: 'vnsuck', title: 'Suction',
        look: ['On, and it pulls when you block the end.', 'The closed catheter is joined at the tube.', 'A mouth suction tip is at the bed.'], act: '<b>Suction on signs, not by the clock.</b> See the suctioning skill at this same stop.' }
    ]
  };

  /* ---------- 2) screen ---------- */
  D.vnscreen = {
    screen: { mode: 'Volume control', peak: 23, rate: 18, vte: 440, mv: '7.9', peep: 5, o2: 40, set: [['Rate', '16'], ['Breath', '450'], ['PEEP', '5'], ['O₂', '40%']] },
    order: ['peak', 'rate', 'vte', 'mv', 'peep', 'o2', 'pwave', 'fwave', 'set'],
    items: {
      peak: { title: 'Peak pressure', say: 'How hard the machine pushes to get the breath in.',
        gauge: { min: 0, max: 50, lo: 15, hi: 35, v: 23, left: 'Low: air leaks', mid: 'His usual: 23', right: 'High: blocked or stiff', aria: 'Peak pressure 23, in the usual zone' },
        look: ['Learn his usual number at the start of the shift.', '<b>A jump matters more than the number.</b> Most texts want it under 35 to 40.'], act: 'Clearly up from his usual, or still high after you suction: call the RT.' },
      rate: { title: 'Breaths per minute', say: 'The machine is set to 16. The screen says 18. The 2 extra are his own.',
        look: ['Count his chest. Does it match the screen?', 'Much faster? Think pain, fear, fever, low oxygen, or water in the line.'], act: 'A new fast rate that stays: find out why before anyone reaches for more sedation.' },
      vte: { title: 'Breath out', say: 'The air that comes back. The machine sends 450. He gives back 440. Good.',
        gauge: { min: 0, max: 600, lo: 400, hi: 500, v: 440, left: 'Low: a leak', mid: 'Close to what goes in', right: 'High: extra breaths', aria: 'Breath out 440 millilitres, close to the 450 that goes in' },
        look: ['Sent and returned should be close.', 'A big gap means that air escapes: cuff, joint, tube or chest tube.'], act: 'Falling breath out: go to him first, then check each joint. Not fixed at once? RT.' },
      mv: { title: 'Air per minute', say: '18 breaths × 0.44 liter = 7.9 liters each minute.',
        look: ['<b>Falling:</b> he gets too little air. CO₂ climbs and he gets sleepy.', '<b>Climbing:</b> he works hard. Ask why.'], act: 'A clear change from his usual: check him, then call the RT.' },
      peep: { title: 'PEEP', say: 'A little pressure that stays in after each breath. It keeps the small air sacs open.',
        look: ['It should match the order.', 'High PEEP? Each disconnection lets the lungs fall shut. Use closed suction.', 'PEEP can lower the blood pressure. Watch it after every change.'], act: 'COPD or asthma and the blood pressure falls: air may be trapped. Call the RT and the provider now.' },
      o2: { title: 'Oxygen (FiO₂)', say: 'Room air is 21%. He gets 40%.',
        look: ['<b>Read it together with the SpO₂.</b>', 'SpO₂ 95% on 40% is one patient. SpO₂ 95% on 80% is a much sicker one.'], act: 'The oxygen keeps going up to hold the same SpO₂: he is getting worse. Tell the provider, even with no alarm.' },
      pwave: { title: 'The pressure wave', say: 'One hill for each breath. Up when air goes in, back down to 5 when it comes out.',
        look: ['Every hill looks the same: calm.', 'Two hills stuck together, or a dent in the hill: he and the machine are out of step.'], act: 'Out of step: check pain, fear, mucus and the tube. Then ask the RT to look at the machine with you.' },
      fwave: { title: 'The flow wave', say: 'Above the line, air goes in. Below the line, air comes out.',
        look: ['<b>Jagged like a saw:</b> mucus in the airway, or water in the hose. Empty the water first.', '<b>Does not come back to the line before the next breath:</b> air is trapped.'], act: 'Still jagged after the water is out: listen, and suction if you hear mucus.' },
      set: { title: 'The settings strip', say: 'What the order says the machine must do. The big numbers above show what the patient really gets.',
        look: ['Compare it with the order: start of shift, after every change, after every trip.', 'Say it in handoff: mode, rate, breath, PEEP, oxygen.'], act: 'Look, compare, report. <b>Changing it belongs to the RT, with an order or a protocol.</b>' }
    },
    pipes: {
      title: 'High peak: narrow pipe or stiff lung?',
      text: 'The RT can hold one breath for a moment. That shows a second number, the <b>plateau</b>: the pressure in the lung itself. Goal: <b>30 or less</b>. You don’t have to do the hold. You need to know what the answer means.',
      items: [
        { id: 'ok', label: 'His normal', peak: 23, plat: 15, text: 'Pipe open, lung soft.' },
        { id: 'pipe', label: 'Narrow pipe', peak: 41, plat: 15, text: 'Only the peak is up. Mucus, biting, a kink or wheeze. <b>You can often fix this.</b>' },
        { id: 'lung', label: 'Stiff lung', peak: 45, plat: 37, text: 'Both are up. Lung trouble, air around the lung, a tube too deep, or a tight belly. <b>Call now.</b>' }
      ]
    }
  };

  /* ---------- 3) alarms ---------- */
  D.vnalarm = {
    fork: {
      q: 'Look at the patient before you touch the screen.',
      bad: { icon: 'warn', title: 'He is in trouble', see: 'SpO₂ or blood pressure falling fast, chest not moving, CO₂ wave gone, or lips, gums and nail beds turning gray or blue.',
        steps: ['<b>Call for help.</b> Stay with him.', '<b>Take him off the vent and bag with 100% oxygen.</b> Slow squeezes. Let all the air out.', '<b>Feel the bag.</b> Easy, and he gets better: the problem is the machine or the tubing.', '<b>Hard to squeeze, or no better:</b> the problem is the tube or the lungs.'],
        foot: 'Tube out? Mask on the face and bag. No pulse? CPR.' },
      ok: { icon: 'check', title: 'He looks fine', see: 'Pink gums, chest rising on both sides, SpO₂ and blood pressure steady.',
        steps: ['<b>Read the alarm.</b> High, low, slow or fast?', '<b>Walk the line:</b> patient, tube, tubing, machine.', '<b>Fix what you find,</b> then look at him again.', '<b>Rings again, or no cause found?</b> Call the RT.'],
        foot: 'Mute it only while you look. A muted alarm is not a fixed one.' }
    },
    pick: 'Pick an alarm. Then tap a cause and see where it hides.',
    alarms: [
      { id: 'high', label: 'High pressure', sub: 'air can’t get in', icon: 'gauge', screen: { alarm: 'HIGH PRESSURE', hot: 'peak', hot2: 'vte', vte: 290, mv: '5.2' },
        mean: '<b>Something is in the way.</b> The machine stops the breath early to protect the lungs, so he gets less air. The limit is often 10 to 15 above his usual peak. The RT sets it.',
        causes: [
          { id: 'bite', draw: 'bite', label: 'Biting or coughing', view: [640, 455, 170, 142], screen: { peak: 43 }, model: { R: 28, tau: 0.4 }, see: 'Teeth on the tube, coughing, fighting the breaths.', act: 'Talk to him. Check pain first, then fear, then the need for suction. Bite block per policy.', call: 'RT if he stays out of step. Provider if pain and sedation orders are not enough.' },
          { id: 'mucus', draw: 'mucus', label: 'Mucus', view: [655, 485, 115, 96], screen: { peak: 41, saw: true }, model: { R: 26, tau: 0.4 }, see: 'Rattling chest, jagged flow wave, mucus in the tube.', act: 'Oxygen up first, then suction: 15 seconds or less. Then read the peak again.', call: '<b>The catheter will not pass?</b> The tube may be blocked. Emergency: call, and get ready to bag.' },
          { id: 'kink', draw: 'kink', label: 'A kink', view: [470, 385, 190, 158], screen: { peak: 45 }, model: { R: 30, tau: 0.4 }, see: 'A hose bent, or caught under him or in the rail. Often right after a turn.', act: 'Straighten it. Free it. Put it back in the holder arm.', call: 'RT if the hose is damaged.' },
          { id: 'water', draw: 'water', label: 'Water', view: [420, 555, 160, 133], screen: { peak: 38, saw: true, vte: 330, mv: '5.9' }, model: { R: 23, tau: 0.4 }, see: 'Water moves back and forth in the low loop. The flow wave is jagged.', act: 'Gloves on. Tip it away from him, into the trap. Empty the trap per policy.', call: 'RT if it fills again and again.' },
          { id: 'wheeze', draw: 'wheeze', label: 'Wheezing', view: [670, 505, 180, 150], screen: { peak: 41 }, model: { R: 26, tau: 1.5 }, see: 'A whistle when you listen. Breathing out takes long.', act: 'Head up. Look for a new drug or a reaction: rash, swelling, falling pressure.', call: 'RT and provider for a bronchodilator, as ordered.' },
          { id: 'ptx', draw: 'ptx', label: 'Air around the lung', view: [655, 485, 205, 171], screen: { peak: 47, vte: 240, mv: '4.3' }, model: { C: 13 }, see: '<b>One side still and silent. Blood pressure falls.</b> Neck veins may stand out.', act: '<b>Call the emergency team.</b> Off the vent, bag with 100% oxygen. Get the chest tube set. Don’t wait for an X-ray.', call: 'Provider at the bedside now, to let the air out. A tube that slid too deep looks similar: read the cm mark.' }
        ] },
      { id: 'low', label: 'Low pressure', sub: 'air escapes', icon: 'vnbreath', screen: { alarm: 'LOW PRESSURE · LOW VOLUME', hot: 'vte', hot2: 'peak' },
        mean: '<b>Air gets out before it reaches him.</b> Start at his mouth and follow the hose to the machine.',
        causes: [
          { id: 'apart', draw: 'apart', label: 'Came apart', view: [660, 430, 140, 117], screen: { peak: 2, vte: 0, mv: '0.0', rate: 16, peep: 0 }, model: { disc: true }, see: 'A gap at a joint. You can hear air. Chest still. No CO₂ wave.', act: '<b>Join it again.</b> Push and twist. Watch the chest rise. Can’t find the gap in seconds? Bag him.', call: 'RT to check the whole line, even if you fixed it.' },
          { id: 'cuff', draw: 'cuff', label: 'Cuff leak', view: [655, 475, 115, 96], screen: { peak: 17, vte: 300, mv: '5.4' }, model: { leak: 0.32 }, see: 'Gurgling at the mouth, or you hear his voice. Breath out 300, sent 450.', act: 'Read the cm mark. Check the cuff with the gauge: 20 to 30.', call: '<b>It keeps going soft, or the mark moved?</b> Don’t just add air again. RT and provider now.' },
          { id: 'out', draw: 'out', label: 'Tube came out', view: [650, 450, 125, 104], screen: { peak: 3, vte: 0, mv: '0.0', rate: 16, peep: 0 }, model: { disc: true }, see: 'He talks or moans. The mark is far from 23. No CO₂ wave.', act: '<b>Never push it back in.</b> Call for help. Oxygen by mask. Bag with the mask if he does not breathe well.', call: 'Airway team, now. RT at the bedside.' }
        ] },
      { id: 'apnea', label: 'Apnea', sub: 'no breath started', icon: 'moon', screen: { alarm: 'APNEA · BACKUP ON', hot: 'rate', mode: 'Pressure support', flat: true, rate: 0, vte: 0, mv: '1.1', peak: 5, set: [['Support', '8'], ['PEEP', '5'], ['O₂', '40%']] },
        mean: '<b>He did not start a breath in time.</b> You meet this alarm when he does the breathing himself, as in a breathing trial. Most machines then start backup breaths.',
        causes: [
          { id: 'sleepy', draw: 'sleep', label: 'Too sleepy', view: [590, 420, 250, 208], screen: {}, see: 'Hard to wake. Look back: when was the last opioid or sedative?', act: 'Call his name, touch him, tell him to breathe. Hold the next sedative dose and ask. <b>No breaths and no backup? Bag him.</b>', call: 'RT to end the trial and go back to full support. Provider about the drugs.' },
          { id: 'brain', draw: 'brain', label: 'New brain problem', view: [555, 435, 190, 158], screen: {}, see: 'Pupils not equal, one side weak, or no drug that explains it.', act: 'Neuro check now. Blood pressure and glucose. Stay with him.', call: '<b>Provider now, or the stroke or rapid response team.</b> RT for full support.' }
        ] },
      { id: 'fast', label: 'Fast breathing', sub: 'too many breaths', icon: 'bolt', screen: { alarm: 'HIGH RATE', hot: 'rate', hot2: 'mv', rate: 34, vte: 420, mv: '14.3', peak: 24 }, model: { rr: 34 },
        mean: '<b>A fast rate is a message.</b> Find out what it says. More sedation can hide it.',
        causes: [
          { id: 'pain', draw: 'hurt', label: 'Pain or fear', view: [585, 430, 270, 225], screen: {}, see: 'Tense face, tears, pulling at things, heart rate up. Score the pain and the sedation.', act: 'Talk to him, give him a way to answer. Treat pain first, as ordered. Full bladder? Bad position?', call: 'Provider if the ordered drugs don’t help.' },
          { id: 'sick', draw: 'fast', label: 'He is getting sicker', view: [640, 455, 225, 188], screen: {}, see: 'Fever, falling SpO₂, falling pressure, or acid blood that he tries to breathe off.', act: 'Full set of vitals, temperature, lung sounds. Think sepsis, bleeding and a clot in the lung.', call: '<b>Provider now.</b> Expect a blood gas.' },
          { id: 'false', draw: 'water', label: 'False breaths', view: [420, 545, 170, 142], screen: { saw: true, vte: 400, mv: '13.6' }, see: '<b>He lies calm, but the screen counts 34.</b> His chest does not match. Water shakes in the hose, or air leaks.', act: 'Count his own breaths. Drain the water away from him. Check cuff and joints. Read the rate again.', call: 'RT if it goes on: the machine may be set too sensitive.' }
        ] }
    ]
  };

  /* ---------- 4) roles ---------- */
  D.vnroles = {
    lanes: [
      { id: 'you', who: 'You', sub: 'the nurse', icon: 'eye', items: ['Watch the patient and know his usual numbers.', 'Go to every alarm. Make the first move.', 'Bag him if he is in trouble.', 'Suction on signs. Keep the water away from him.', 'Score pain and sedation. Turn, clean, comfort.', 'Report what changed, and chart it.'] },
      { id: 'rt', who: 'The RT', sub: 'respiratory therapist', icon: 'vent', items: ['Sets up and checks the machine.', 'Changes the settings, by order or protocol.', 'Sets the alarm limits.', 'Measures plateau and trapped air.', 'Moves and secures the tube, with you.', 'Runs the breathing trial, with you.'] },
      { id: 'md', who: 'The provider', sub: 'doctor, NP or PA', icon: 'steth', items: ['Orders the mode and the goals.', 'Reads the blood gas and the X-ray.', 'Treats the cause.', 'Decides when the tube comes out.', 'Does the emergency procedures.'] }
    ],
    stop: { title: 'Not yours to change alone', items: ['Mode', 'Breath size', 'Rate', 'PEEP', 'Alarm limits'],
      text: '<b>The 100% oxygen button</b> is different: many units let the nurse press it for suction or in an emergency. States and hospitals differ. Some let trained nurses change settings with an order. <b>Your policy decides. Ask before you need it.</b>' },
    call: { title: 'The call to the RT, in one breath', lines: [['Who, where', 'Bed 6, Mr. D. I need you here now.'], ['What changed', 'His peak went from 23 to 41. Breath out fell from 440 to 290.'], ['The patient', 'SpO₂ 91, pressure 118 over 70. Both sides move. Rattling on the right.'], ['What I did', 'I suctioned thick mucus twice. The peak is still 38.'], ['What I need', 'Please check the tube and the machine with me.']] },
    jobsTitle: 'While the machine breathes, every shift',
    jobs: [
      { icon: 'bed', title: 'Head up', text: '30 to 45 degrees, unless the order says no.' },
      { icon: 'vntooth', title: 'Brush the teeth', text: 'Toothbrush and moisture. Chlorhexidine is no longer routine. Follow your policy.' },
      { icon: 'moon', title: 'Light sedation', text: 'Pain first. Awake enough to follow you, unless ordered deeper.' },
      { icon: 'clock', title: 'Ask each day', text: 'Can we stop sedation? Can he try to breathe alone?' },
      { icon: 'bandage', title: 'Skin under the holder', text: 'Look at lips, cheeks and ears. Move the tube with the RT, per policy.' },
      { icon: 'vntalk', title: 'Give him a voice', text: 'He can’t talk. Board, pen, or yes and no with his hand.' }
    ]
  };

  /* ---------- 5) test ---------- */
  D.dfquiz = {
    title: 'The ventilator: what a nurse looks at (ICU Training)',
    items: [
      { tag: 'Trend', q: '06:00. Mr. D, 64, pneumonia, day 3 on the ventilator. All night: SpO₂ 95%, HR 92, BP 118/66, peak 24, no alarms. The oxygen was 40% at midnight, 50% at 02:00 and 65% at 05:00, changed by the RT under protocol. What does the nurse do?',
        options: [
          { text: 'Report a stable night: vital signs steady, SpO₂ at goal, no alarms', why: 'The SpO₂ is steady only because the oxygen went up. The number that moved is the one to report.' },
          { text: 'Call the provider now: the oxygen he needs rose from 40% to 65%', ok: true, why: 'The same SpO₂ on much more oxygen means that the lungs are getting worse. Mucus, a collapsed lobe, fluid or ARDS must be looked for before he runs out of reserve.' },
          { text: 'Ask the RT to go back to 40%, since the SpO₂ is at goal', why: 'He holds 95% because of the 65%. Taking it away would drop him and still not find the cause.' },
          { text: 'Move the SpO₂ probe, recheck, and report if it falls under 92%', why: 'Nothing suggests a bad reading. Waiting for a low SpO₂ means waiting until the extra oxygen no longer works.' }],
        point: 'Read SpO₂ and oxygen together. No alarm rings for a slow climb.' },
      { tag: 'High pressure', q: 'Ms. R, 58, ARDS. After a turn the high-pressure alarm rings. Peak 26 → 48. SpO₂ 82%, BP 122/70 → 84/50. The suction catheter passes easily and brings back almost nothing. The left chest does not rise. The tube is at 22 cm, as charted. What is next?',
        options: [
          { text: 'Suction again, deeper, to reach a plug lower in the left lung', why: 'High pressure makes you think of mucus. But the catheter passed, little came back and the blood pressure crashed. More suction takes oxygen and time from her.' },
          { text: 'Ask the RT to raise the pressure limit so that she gets the full breath', why: 'The limit protects her. Pushing more air in behind trapped air makes it worse.' },
          { text: 'Get a chest X-ray at the bedside to be sure before anyone acts', why: 'She can arrest while you wait. In this picture the bedside signs are enough to act.' },
          { text: 'Emergency call, off the vent, bag with 100% oxygen, provider to let the air out', ok: true, why: 'High pressure, one still side and a falling blood pressure: tension pneumothorax until proven otherwise. The tube depth has not changed, so a tube that slid too deep is less likely.' }],
        point: 'High pressure plus falling blood pressure is not a mucus problem. Call.' },
      { tag: 'Low volume', q: 'Mr. T, 71. The low-volume alarm rings for the third time today. Breath out 290, set 450. He gurgles at the mouth. SpO₂ 94%. Air was added to the cuff twice this shift. The mark at the lips reads 19 cm. Charted this morning: 23 cm. What does the nurse do first?',
        options: [
          { text: 'Hold the tube where it is, call the RT and provider to the bedside, bag and mask ready', ok: true, why: 'The tube slid up 4 cm. The cuff now sits at or near the vocal cords, so it can’t seal. He is close to losing the tube, even with SpO₂ 94%.' },
          { text: 'Add air to the cuff until the gurgling stops, then check it with the gauge', why: 'It was done twice already and hid the real problem. A big cuff at the vocal cords can hurt them and push the tube out.' },
          { text: 'Slide the tube back to 23 cm and tighten the holder', why: 'Moved blindly, it can go into the food pipe. The airway team repositions it and proves the place.' },
          { text: 'Ask the RT to set a bigger breath to make up for the lost air', why: 'More air would leave through the same leak. The cause stays, and the alarm goes quiet.' }],
        point: 'A cuff that keeps leaking may be a tube that moved. Read the mark.' },
      { tag: 'Fast rate', q: 'Ms. L, 49, drug overdose, deeply sedated (RASS −4). The high-rate alarm rings: 38 breaths, set 14. HR 76, BP 124/72, SpO₂ 98%, no fever. The blood gas shows pH 7.54, CO₂ 27. Her chest does not match the count. Water swings in the low loop of the hose. What comes first?',
        options: [
          { text: 'Give the ordered as-needed sedation bolus to slow her breathing', why: 'She does not start these breaths. She is deeply sedated already, and more drug adds only harm.' },
          { text: 'Start a sepsis screen: a fast rate is its first sign', why: 'A good thought with a fast rate, but heart rate, temperature and blood pressure are quiet, and the count is not hers.' },
          { text: 'Drain the water away from her, check for a leak, and count again', ok: true, why: 'Moving water can feel like a breath to the machine, so it gives one, again and again. That blows off CO₂ and explains the pH. If it goes on, the RT checks how sensitive the machine is.' },
          { text: 'Ask the RT to lower the set rate from 14 to 8', why: 'The set rate gives only 14 of the 38. The false breaths would go on.' }],
        point: 'Count the chest, not only the screen.' },
      { tag: 'Breathing trial', q: 'Mr. K, 66, is 40 minutes into a breathing trial. He got fentanyl for a painful turn 10 minutes ago. Now: apnea alarm, backup breaths running. He opens his eyes only to a loud voice (RASS −3, was 0). SpO₂ 97%, CO₂ on the monitor 38 → 58, pupils small and equal. What is the best move?',
        options: [
          { text: 'Mute the alarm and finish the trial: the backup works and SpO₂ is 97%', why: 'With extra oxygen the SpO₂ stays good long after breathing fails. The CO₂ tells the truth: 58 and climbing.' },
          { text: 'Give naloxone from the emergency drawer right away', why: 'He is being ventilated and he can be woken. Naloxone needs an order here, and it can bring sudden pain, high blood pressure and a pulled tube.' },
          { text: 'Raise the backup rate yourself until the CO₂ is back to 38', why: 'That treats the number and changes a setting. He needs full support, set by the RT, and a look at the drug.' },
          { text: 'Wake him, stay, have the RT end the trial and restore full support, tell the provider', ok: true, why: 'He failed the trial because of the opioid, not because of his lungs. Support him until it wears off, then plan pain relief and try again.' }],
        point: 'SpO₂ is late. CO₂ and the way he wakes up are early.' }
    ]
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['7. Mechanical ventilation complications'] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: ['mechanical ventilation', 'prevention of complications related to mechanical ventilation and NIPPV', 'airway management', 'respiratory monitoring devices (e.g., SPO2, SVO2, ETCO2)'] },
      { label: 'Nursing actions', icon: 'check', items: ['Manage device alarms based on change in patient condition', 'Evaluate patient’s response to interventions', 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition. This page is a nursing skill, not a numbered exam topic.'
  };
  D.refs = {
    list: [
      'American Association for Respiratory Care. AARC clinical practice guideline: patient-ventilator assessment. Respir Care. 2024;69(8). https://www.aarc.org/patient-ventilator-assessment-aarc-cpg',
      'Klompas M, Branson R, Cawcutt K, et al. Strategies to prevent ventilator-associated pneumonia, ventilator-associated events, and nonventilator hospital-acquired pneumonia in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2022;43(6):687-713. doi:10.1017/ice.2022.88',
      'Huang X, Xie L, Zhu X, Cai J, Zhang W, Xia Y. ICU nurses’ experiences, practices and support needs in ventilator alarm management: a qualitative study. BMJ Open. 2026;16(7):e117928. doi:10.1136/bmjopen-2026-117928',
      'Mellott KG, Grap MJ, Munro CL, Sessler CN, Wetzel PA. Patient-ventilator dyssynchrony: clinical significance and implications for practice. Crit Care Nurse. 2009;29(6):41-55.',
      'Hickey SM, Sankari A, Giwa AO. Mechanical ventilation. In: StatPearls. StatPearls Publishing; updated March 30, 2024. https://www.ncbi.nlm.nih.gov/books/NBK539742/',
      'LITFL Critical Care Compendium: High airway and alveolar pressures; Auto-triggering of the ventilator. https://litfl.com',
      'Blakeman TC, Scott JB, Yoder MA, Capellari E, Strickland SL. AARC clinical practice guidelines: artificial airway suctioning. Respir Care. 2022;67(2):258-271. doi:10.4187/respcare.09548',
      'Washington State Board of Nursing: scope of practice FAQ. Kentucky Board of Nursing: advisory opinion 29, cardiopulmonary/respiratory nursing practice. New York Education Law, article 164.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition.'
    ],
    note: 'The ventilator is our own drawing of a generic machine. Buttons, names and colors differ on yours. The waves come from a simple teaching model. The body picture is made from BodyParts3D, CC BY-SA 2.1 Japan (see Legal & credits). The alarm-limit example comes from one hospital’s policy; your unit’s may differ.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your unit’s ventilator, alarm and suctioning policies, your scope of practice and the maker’s manual.'
  };
  window.SHOCK_DATA = D;
})();
