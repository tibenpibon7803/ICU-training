/*!
 * restr-data.js — content for the nursing skill page modules/skills/restraints-safety.html.
 * Original wording and drawings for ICU Training. Components: assets/skills/restr.js (format notes at its top).
 *
 * NUMBERS AND WHERE THEY COME FROM   [F] full text read   [S] search summary or extract only   [T] usual bedside teaching, no single source
 *  - 42 CFR 482.13(e), eCFR and earlier printed editions, quoted in search extracts [S]: definition (anything that immobilizes or reduces the ability to move arms, legs, body or head freely); order of a
 *    physician or other licensed practitioner; never a standing or PRN order; stop at the earliest possible time whatever the order says; violent or self-destructive: seen face to face within 1 h;
 *    renewals of up to 4 h for adults, up to 24 h in total; after 24 h, before a new order, the responsible practitioner acts first ("see and assess": last words cut off in the extract);
 *    a trained RN may do the 1 h visit and must then consult the responsible practitioner; nonviolent: renewed as hospital policy allows; monitored at an interval set by hospital policy.
 *    The full regulation page could not be opened. States and hospitals may be stricter
 *  - Restraint or not: mitts tied to the bed, used with wrist restraints, or not removable by the patient = restraint; loose mitts usually not; four rails = restraint only when they keep the patient from
 *    leaving the bed: Joint Commission FAQ [S]. Chair with a locked tray the patient cannot open; a drug outside standard treatment used to control behavior; short holding for a procedure is not: nursing
 *    pocket card, June 2025 [S]. Sheets tucked too tight: CMS nursing-home checklist [S]
 *  - Checks: skin, circulation, range of motion, toilet about every 2 h; violent: watch all the time or at least every 15 min: UCLA nursing guide, Open RN and others [S]. Intervals are set by policy
 *  - Two fingers, quick-release knot, tie to a part of the bed frame that moves with the patient: nursing skill texts [S]. Flat on the back = aspiration risk, face down = suffocation risk: NDSU skill module,
 *    American Nurse article [S]. Cold, pale, numb or tingling hand = take it off: NDSU [S]
 *  - Harm: agitation, delirium, pressure ulcers, deconditioning, strangulation, death: falls review 2019 (PMC6446937) [F]. Skin injury, nerve and muscle problems, PTSD: ICU review 2024 abstract [S]; PTSD evidence is
 *    weaker [S]. Muscle breakdown: a case report of a restrained patient with very high CK [S]. About 40% of 20 restraint deaths were asphyxia: Joint Commission alert 1998, quoted by a training group [S]
 *  - R2D2-ICU trial (JAMA 2026), 405 ventilated adults, 10 French ICUs, straps only for severe agitation (RASS +3 or more) vs routine: self-extubation 18/196 = 9.2% vs 17/200 = 8.5% (35 in all),
 *    adjusted RR 1.11, 95% CI 0.59 to 2.07 = too wide to call the two equal, so the page says "no clear difference"; days alive without coma or delirium
 *    in 14 days 6.67 vs 6.30, no significant difference [S]. Its protocol (PMC11029382) [F]. Older observational studies linked restraints with more delirium [S]. The page says both
 *  - ICU falls: 1.78 per 1,000 patient-days; delirium rate ratio 3.85; also after ventilation and sedative drips, men, moving patients: Wu 2022, 17 ICUs [S]
 *  - Bed alarms did not cut falls in trials; restraints not shown to prevent falls; low-low beds no proven effect; own footwear safer than non-slip socks: falls review 2019 [F]
 *  - After a fall: do not move until assessed, check the neck; unwitnessed = treat as possible head injury; blood thinner = strong reason for CT; neuro checks: sources range from every 30 min to every hour at first:
 *    NSW guide, Royal College of Physicians, Norfolk and Norwich guideline [S]. Huddle at the spot, right away: VA [S]. CT is the provider's decision
 *  - Mobility: experts agree a breathing tube is not a reason to stay in bed; FiO2 under 0.6 and SpO2 over 90% acceptable: Hodgson 2014 [S]; order of the first-walk steps [T]
 *  - RASS, CAM-ICU, cause search (oxygen, pain, bladder, glucose, withdrawal): same as the live sedation, pain and delirium skill. Withdrawal signs: same page
 *
 * PATIENTS (all fictional): game: Mr. A, Ms. B, Mr. C, Ms. D, Mr. E. Case: Mr. J, 71, he. Violent-order times in the quiz checked: start 14:00, seen by 15:00, renew by 18:00.
 */
(function () {
  'use strict';
  var D = {}, PAD = 'sedation-pain-delirium.html', NEURO = 'neuro-check.html', SBAR = 'sbar-handoff.html';
  var TP = {
    agit: 'Agitation', viol: 'Anti-social behaviors, aggression, violence', del: 'Delirium', sud: 'Substance use disorder', ptsd: 'Post-traumatic stress disorder (PTSD)', adv: 'Advocacy/Moral Agency', car: 'Caring Practices',
    beh: 'respond to behavioral emergencies (e.g., nonviolent crisis intervention, de-escalation techniques)', tool: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)', mob: 'early mobility',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Restraints and fall safety' }],
    end: 'Safe, and still himself?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Sedation, pain and delirium', href: PAD, icon: 'brain' },
      { label: 'Related: Neuro check', href: NEURO, icon: 'eye' },
      { label: 'Related: SBAR and speaking up', href: SBAR, icon: 'phone' }
    ]
  };
  D.page = {
    title: 'Restraints and fall safety',
    lead: 'Pulling at a tube is a message. Find out what it says. Tie hands only when nothing else keeps the patient safe.',
    eyebrow: 'Nursing skills · Safety and dignity',
    format: { type: 'skill', label: 'Skill', min: 12 },
    hero: ['#0b2545', '#0b7285', '#e8590c'],
    chips: ['Why first', 'Never PRN', 'Two fingers', 'Off early'],
    sections: [
      { id: 'why', nav: 'Try first', title: 'Why is he pulling?', components: ['ngtabs@whyTabs', 'rswhy', 'rspick'] },
      { id: 'order', nav: 'Rules', title: 'Is it one? Who orders it?', components: ['ngtabs@ruleTabs', 'ngdecide', 'rsorder'] },
      { id: 'on', nav: 'On, check, off', title: 'On, checked, off early', components: ['ngtabs@onTabs', 'rswrist', 'rscheck'] },
      { id: 'harm', nav: 'Harm', title: 'What it costs, what it gives', components: ['ngtabs@harmTabs', 'points', 'rstrial'] },
      { id: 'falls', nav: 'Falls', title: 'Falls', components: ['ngtabs@fallTabs', 'rsroom', 'foorder@walk', 'foorder@fell'] },
      { id: 'words', nav: 'Words', title: 'Words that hold up', components: ['ngtabs@wordTabs', 'rswords', 'rswords@family'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Tied since midnight', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.whyTabs = { tabs: [{ label: 'Eight reasons', icon: 'search', show: ['rswhy'] }, { label: 'Five patients', icon: 'target', show: ['rspick'] }] };
  D.ruleTabs = { tabs: [{ label: 'Is it a restraint?', icon: 'target', show: ['ngdecide'] }, { label: 'Two kinds of order', icon: 'book', show: ['rsorder'] }] };
  D.onTabs = { tabs: [{ label: 'Put it on', icon: 'rscuff', show: ['rswrist'] }, { label: 'Check, then off', icon: 'clock', show: ['rscheck'] }] };
  D.harmTabs = { tabs: [{ label: 'The harm', icon: 'warn', show: ['points'] }, { label: 'Does it work?', icon: 'flask', show: ['rstrial'] }] };
  D.fallTabs = { tabs: [{ label: 'Fix the room', icon: 'bed', show: ['rsroom'] }, { label: 'First walk', icon: 'rswalk', show: ['foorder@walk'] }, { label: 'He fell', icon: 'rsfall', show: ['foorder@fell'] }] };
  D.wordTabs = { tabs: [{ label: 'In the chart', icon: 'book', show: ['rswords'] }, { label: 'To the family', icon: 'rstalk', show: ['rswords@family'] }] };

  D.rswhy = {
    title: 'Tap a reason. Look, then fix.',
    items: [
      { label: 'Low oxygen', icon: 'lungs', x: 160, y: 118, see: 'SpO₂, color, chest rise, vent alarm.', fix: '<b>100% oxygen, check the tube, suction, call.</b> Always rule this out first.' },
      { label: 'Pain', icon: 'rspain', x: 160, y: 140, see: 'Tight face, guarding. Ask, or score CPOT.', fix: 'Pain drug per order. Turn, splint, warm blanket. Recheck.' },
      { label: 'Full bladder', icon: 'rsblad', x: 160, y: 184, see: 'Kinked catheter? No urine for hours? Bladder scan.', fix: 'Fix the kink. Offer the urinal or bedpan on a schedule.' },
      { label: 'Tube itches', icon: 'rstube', x: 166, y: 64, see: 'Dry mouth, tape on skin, a tube no longer needed.', fix: 'Mouth care, new tape. Hide the IV under a sleeve. <b>Ask: can it come out today?</b>' },
      { label: 'Scared', icon: 'rsfear', x: 160, y: 44, see: 'Wide eyes, can’t talk, can’t see or hear well.', fix: 'Say who you are and what the tube does. Glasses, hearing aids, letter board. Family at the bed.' },
      { label: 'Delirium', icon: 'rsfog', x: 160, y: 24, see: 'New confusion, comes and goes. CAM-ICU.', fix: 'Look for the cause. Daylight, sleep, moving. Something to hold: a washcloth, a loose mitt.' },
      { label: 'Withdrawal', icon: 'rsshake', x: 184, y: 74, see: 'Shaking, sweating, fast heart. Drinks at home? Drip just stopped?', fix: '<b>Call now.</b> Use your withdrawal scale. This needs drugs, not straps.' },
      { label: 'Wants to go', icon: 'rsdoor', x: 100, y: 184, see: 'Legs over the rail. Bored, stiff, late for work.', fix: 'Help him up. Chair by the window. Someone stays with him.' }
    ],
    note: '<b>More than one can be true.</b> Order for a crisis: oxygen, tube, pain, glucose, bladder, then brain. How to score: <a href="' + PAD + '">pain, RASS, CAM-ICU</a>.'
  };
  D.rspick = {
    title: 'What do you do first?',
    btn: [{ id: 'fix', label: 'Fix the cause', icon: 'search' }, { id: 'alt', label: 'Kinder way', icon: 'heart' }, { id: 'tie', label: 'Restraint', icon: 'rscuff' }],
    items: [
      { who: 'Mr. A, on the ventilator', cue: 'Grabs the tube. High-pressure alarm. <b>SpO₂ 86%.</b>', ans: 'fix', why: 'He may be fighting for air. Oxygen, tube, suction. Hold his hand while you work.' },
      { who: 'Ms. B, 82, calm', cue: 'Oxygen, pain, bladder all fine. Mild confusion. <b>Picks at her arm IV.</b>', ans: 'alt', why: 'Cover it with a sleeve, give her a towel to fold, sit her where you can see her. Ask if the IV can go.' },
      { who: 'Mr. C, no tubes', cue: 'Punched a nurse, now swings the IV pole. Talking and space did not help. <b>Security is here.</b>', ans: 'tie', why: 'Danger right now. This is <b>violent</b> restraint: order at once, seen in person within 1 hour, watched all the time. Still look for the cause.' },
      { who: 'Ms. D, after surgery', cue: 'Climbs out of bed, hand on her lower belly. Catheter came out 7 hours ago. <b>Scan: 640 mL.</b>', ans: 'fix', why: 'She needs to pee. Help her to the commode, then follow the bladder protocol.' },
      { who: 'Mr. E, new airway after face surgery', cue: 'RASS +3. Causes checked and treated. A sitter holds his hand. <b>He gets to the tube again.</b> It would be very hard to put back.', ans: 'tie', why: 'Last step, and a real one. Nonviolent order, soft wrists, sitter stays, written reason to stop. Ask again each check.' }
    ],
    done: '<b>Cause, then kinder way, then restraint.</b> Three of five needed no straps.'
  };

  D.ngdecide = {
    title: 'Can he move freely, or undo it himself?', a: { label: 'Not a restraint', icon: 'check' }, b: { label: 'Restraint', icon: 'rscuff' },
    items: [
      { cue: '<b>All four rails up</b> so he can’t get out of bed. He can walk.', ans: 'b', why: 'Same rails, but the goal is to keep him in. He may also climb over and fall from higher.' },
      { cue: '<b>Soft mitts, not tied.</b> She can pull them off herself.', ans: 'a', why: 'Usually not. Check your policy: some hospitals count them.' },
      { cue: '<b>Mitts tied</b> to the bed.', ans: 'b', why: 'Tied, or used with wrist straps, or too bulky to use the hands: restraint.' },
      { cue: '<b>Propofol</b> to the ordered RASS, to tolerate the ventilator.', ans: 'a', why: 'Standard treatment for his condition, at the ordered dose.' },
      { cue: '<b>Recliner with a locked tray.</b> She can’t open it.', ans: 'b', why: 'She can’t leave when she wants. If she could open it, it would not be.' },
      { cue: '<b>Extra sedative “so he stays quiet tonight”.</b> Not a treatment for anything he has.', ans: 'b', why: 'A drug used to control behavior, outside normal treatment, is a <b>chemical restraint</b>.' },
      { cue: 'You <b>hold her arm still</b> for a minute while the IV goes in.', ans: 'a', why: 'Short holding for a procedure is normal care. Tell her first.' },
      { cue: '<b>Sheet tucked so tight</b> he can’t turn or sit up.', ans: 'b', why: 'It is not the device. It is what it does.' }
    ],
    done: '<b>Ask: does it stop him from moving, and can he undo it?</b> The purpose counts, not the name.'
  };

  D.rsorder = {
    cols: ['Nonviolent', 'Violent'],
    rows: [
      { icon: 'search', label: 'Why', a: 'Pulls at a <b>tube he needs</b>', b: '<b>Danger now</b> to him or others' },
      { icon: 'steth', label: 'Seen in person', a: 'Per hospital policy', b: '<b>Within 1 hour</b>' },
      { icon: 'refresh', label: 'Order lasts', a: 'Per policy, <b>often one day</b>', b: '<b>4 h at most</b> (adult)' },
      { icon: 'eye', label: 'Your checks', a: '<b>Often every 2 h</b>, per policy', b: '<b>All the time or every 15 min</b>' }
    ],
    both: ['<b>Always a provider’s order.</b> Emergency: safe first, order right away.', '<b>Never “PRN”, never a standing order.</b> Off, then needed again? New order.', '<b>Off as soon as it is safe,</b> even if the order has hours left.'],
    note: 'US rule 42 CFR 482.13(e). In some hospitals a trained RN does the 1-hour visit, then calls the provider. Children: shorter limits. <b>Your state or hospital may be stricter.</b>'
  };

  D.rswrist = {
    title: 'Make it safe. Four things are wrong.', fit: 'Fingers that slide under the cuff',
    ties: [{ id: 'rail', label: 'Side rail' }, { id: 'frame', label: 'Bed frame (part that moves with him)' }],
    knots: [{ id: 'hard', label: 'Tight double knot' }, { id: 'quick', label: 'Quick-release' }],
    pos: [{ id: 'flat', label: 'Flat' }, { id: 'up', label: 'Head up' }, { id: 'prone', label: 'Face down' }],
    text: {
      prone: '<b>Never face down in restraints.</b> He can’t free his own airway.',
      rail: '<b>Not the rail.</b> Lower it and you yank his arm. Tie to the part of the frame that moves with him.',
      hard: '<b>Can you free him in one pull?</b> Fire, vomiting, CPR: you need a quick-release knot or buckle.',
      tight: '<b>Too tight.</b> Nerves and blood flow are squeezed: cold, pale, numb.',
      loose: '<b>Too loose.</b> He slips out, or gets tangled.',
      flat: '<b>Raise his head,</b> or turn him on his side. Flat and tied, he can choke on vomit.',
      ok: '<b>Safe.</b> Two fingers, one pull to open, frame not rail, head up. Padding against the skin, call light in his hand. Can his fingers still reach the tube? Shorten the strap, not the cuff.'
    },
    note: 'Tell him what and why, <b>even if he can’t answer.</b> Many units use buckles: follow the maker’s steps.'
  };
  D.rscheck = {
    title: 'When is the next check?',
    modes: [{ id: 'nv', label: 'Nonviolent: every 2\u00a0h', every: 120 }, { id: 'v', label: 'Violent: every 15\u00a0min', every: 15 }],
    text: { ok: 'Next full check in <b>{n}</b>. Look in much more often.', due: '<b>Due now.</b>', late: '<b>{n} late.</b> A hand can lose blood flow long before this.' },
    items: [
      { icon: 'rscuff', label: 'Skin', text: 'Look <b>under</b> the cuff. Red, blister, wet?' },
      { icon: 'pulse', label: 'Pulse, color', text: 'Warm, pink, pulse there. <b>Cold, pale or blue: take it off now.</b>' },
      { icon: 'hand', label: 'Feel and move', text: 'Wiggle fingers. Numb or tingling: take it off now.' },
      { icon: 'refresh', label: 'Free and stretch', text: 'One hand at a time, someone beside him. Move shoulder, elbow, wrist. Turn him.' },
      { icon: 'rsblad', label: 'Toilet', text: 'Offer it. Don’t wait for him to ask.' },
      { icon: 'rsfood', label: 'Food, water', text: 'If he may eat. If not: mouth care.' },
      { icon: 'rsfear', label: 'How is he?', text: 'Calmer? Scared? Pain? Talk to him. RASS and CAM-ICU.' },
      { icon: 'rsfree', label: 'Still needed?', text: '<b>The most important box.</b> Reason gone: take it off.' }
    ],
    offTitle: 'Take it off when', off: ['the tube is out, or he stops reaching for it', 'a kinder way now works: sitter, family, sleeve', 'you don’t know why it is on: find out, then try one hand free while you stay'],
    note: 'Common intervals. The federal rule leaves them to your hospital’s policy.'
  };

  D.points = { items: [
    { icon: 'airway', label: 'Strangled', sev: 'critical', text: '<b>Slides down, strap or vest at the neck.</b> People have died. Check where his body is, not only his wrists.' },
    { icon: 'lungs', label: 'Chokes', sev: 'critical', text: '<b>Vomits and can’t turn.</b> Head up, suction ready.' },
    { icon: 'flame', label: 'Muscle damage', sev: 'severe', text: '<b>Hours of fighting the straps.</b> Dark urine, high CK: think rhabdo. Call.' },
    { icon: 'rspain', label: 'Nerve, skin', sev: 'severe', text: '<b>Wrist drop, numb hand, sores.</b> Also weak muscles from lying still.' },
    { icon: 'rsfog', label: 'More confused', sev: 'severe', text: '<b>Agitation often goes up.</b> Older studies link straps with delirium. Whether they cause it is not settled.' },
    { icon: 'rsfear', label: 'Fear that stays', sev: 'moderate', text: '<b>Some remember being tied for years.</b> PTSD is reported after ICU restraint; the studies are small.' }
  ] };
  D.rstrial = {
    title: '405 ventilated adults, 10 ICUs (2026)',
    sets: [
      { label: 'Pulled out their own breathing tube', max: 14, unit: '%', a: ['Few straps', 9.2], b: ['Routine', 8.5] },
      { label: 'Days without coma or delirium (of 14)', max: 14, unit: '', a: ['Few straps', 6.67], b: ['Routine', '6.30'] }
    ],
    text: '<b>No clear difference, both times.</b> Tying everyone was not shown to keep tubes in. Few tubes were pulled (35 in all), so a real difference could be missed. “Few” meant straps only for severe agitation, RASS +3 or more.<br><b>So: no routine straps “just in case”.</b>'
  };

  D.rsroom = {
    title: 'He is about to stand up',
    spots: [
      { id: 'bed', label: 'Bed too high', why: 'Down, brakes on. A short fall hurts less. Low beds alone don’t stop falls.' },
      { id: 'alarm', label: 'Alarm off', why: 'On, if your unit uses it. <b>It tells you he is up. It does not hold him.</b> Trials found no fewer falls.' },
      { id: 'call', label: 'Call light on the floor', why: 'In his hand. Can he press it? Test it with him.' },
      { id: 'lines', label: 'Lines on the floor', why: 'Off the floor, all on one side, enough slack to stand. Unplug what can run on battery.' },
      { id: 'shoes', label: 'Bare feet', why: '<b>His own shoes with a back</b> are best. Non-slip socks have little proof.' },
      { id: 'table', label: 'Glasses and urinal too far', why: 'Within reach, every time you leave. Most people get up for the toilet: offer it on your rounds.' }
    ],
    done: '<b>Now tell him: “Call me, I’ll come with you.”</b>',
    note: '<b>Who falls in the ICU?</b> Delirium is the strongest sign (almost 4 times the rate). Also after ventilation and sedation, when he starts to move again.'
  };
  D.walk = { title: 'His first time up', prompt: 'Tap what comes <b>next</b>.', items: [
    { t: 'Screen: awake, SpO₂ and BP steady', d: 'a breathing tube alone is not a reason to stay in bed', no: 'Is he ready today? Check that first.' },
    { t: 'Sort lines, shoes on, chair behind', d: 'one person owns the tube', no: 'He is not ready to move: lines and shoes first.' },
    { t: 'Sit on the edge, feet flat', d: 'wait a minute or two. Dizzy? Check BP', no: 'Lines and shoes before he sits.' },
    { t: 'Stand, one helper on each side', d: 'gait belt per policy', no: 'Let him sit first. BP can drop.' },
    { t: 'March on the spot', d: 'knees hold? Then go', no: 'He is not standing yet.' },
    { t: 'Walk, chair right behind', d: 'stop before he is tired', no: 'Test the knees first.' }
  ], done: '<b>Slow is safe.</b> Moving is part of delirium care. Stop: SpO₂ or BP falls, new rhythm, pale, dizzy.' };
  D.fell = { title: 'You find him on the floor', prompt: 'Nobody saw it. He is awake. Tap what comes <b>next</b>.', items: [
    { t: 'Call for help. Don’t move him', d: 'breathing, pulse, bleeding', no: 'You need hands first. And he stays where he is.' },
    { t: 'Check neck, head, arms, legs', d: 'neck pain or numb? Hold the head still', no: 'Help first.' },
    { t: 'Neuro check, vitals, glucose', d: 'GCS, pupils, strength, both sides', no: 'Is it safe to touch and test him? Check for injury first.' },
    { t: 'Call: fall, blood thinner?', d: 'on one, or hit his head: ask for a head CT now', no: 'Have your findings ready first.' },
    { t: 'Lift him with safe equipment', d: 'only when cleared to move. Then repeat neuro checks', no: 'Not before he is checked and the provider knows.' },
    { t: 'Huddle, tell the family, chart', d: 'at the spot: why did it happen? Fix it now', no: 'Get him safe first.' }
  ], done: '<b>Nobody saw it = treat as a head injury.</b> A brain bleed can show hours later. Neuro checks often every 30 to 60 minutes at first, per policy. How: <a href="' + NEURO + '">neuro check</a>.' };

  D.rswords = { title: 'Tap a weak note', hint: 'Red: a judge, a colleague, a family could not use it.', items: [
    { bad: 'Patient agitated.', good: '“02:10: RASS +3, both hands on the breathing tube 3 times in 10 minutes.”' },
    { bad: 'Alternatives tried.', good: '“Suctioned, CPOT 1, bladder scan 80 mL, wife at bedside, tube hidden. Still reaching.”' },
    { bad: 'Restraints on per order.', good: '“Soft wrist, both, order 02:20. Two fingers fit. Told him why. Told his wife why, 02:30.”' },
    { bad: 'Checked every 2 hours.', good: '“04:20: skin intact, hands warm, pulses 2+, moves fingers. Arms stretched. Mouth care. RASS +1.”' },
    { bad: 'Continue restraints.', good: '“06:20: left hand free 20 minutes, did not reach. Restraints off 06:40.”' }
  ] };
  D.family = { title: 'His wife sees the straps', hint: 'Tap what not to say.', items: [
    { bad: '“It’s for his own good.”', good: '“He was pulling at the tube that breathes for him. We tried other ways first.”' },
    { bad: '“It’s just our policy.”', good: '“We check him often, day and night, and take them off as soon as it is safe.”' },
    { bad: '“You should step out.”', good: '“When you hold his hand, we can often take that side off. Would you like to?”' },
    { bad: '“He won’t remember it.”', good: '“I know this is hard to see. What calms him at home?”' }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'hand', label: 'Cold, blue or numb hand', when: 'any time in a strap', sev: 'critical', signs: ['Pale, swollen, weak pulse, tingling'], do: ['<b>Take it off first.</b> Then check the pulse', '<b>Say:</b> “Right hand is cold and numb, no pulse I can feel. Strap is off. Come now.”'] },
    { icon: 'airway', label: 'Slid down, strap near the neck', when: 'vest, belt or wrists', sev: 'critical', signs: ['Body off the mattress, noisy breathing'], do: ['<b>One pull, all off. Airway.</b> Call a code if he isn’t breathing'] },
    { icon: 'rsshake', label: 'Shaking, sweating, HR 130', when: 'after the last drink, or a drip stopped', sev: 'critical', signs: ['Fighting the straps, sees things', 'Can go on to seizures'], do: ['<b>Say:</b> “I think he is in withdrawal. He needs treatment, not restraints. Please come.”'] },
    { icon: 'brain', label: 'New sleepy after a fall', when: 'minutes to a day later', sev: 'critical', signs: ['Headache, vomiting, one big pupil, weak side'], do: ['<b>Say:</b> “He fell at 3. He takes a blood thinner. GCS was 15, now 13. He needs a CT now.”'] }
  ] };

  D.case = {
    title: 'Mr. J, 71: pneumonia, on the ventilator',
    intro: '07:15. You take over. <b>Both wrists are tied.</b> The night nurse says, “He was wild at midnight.” Order: “wrist restraints PRN”.',
    tiles: [{ key: 'rass', label: 'RASS' }, { key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    start: { rass: '+1', hr: 106, sbp: 152, dbp: 84, spo2: 96 },
    steps: [
      { label: 'The order', cue: 'What about that order?', options: [
        { text: 'It is fine: it covers him until it is stopped', why: 'PRN restraint orders are not allowed.' },
        { text: 'Not valid. Check him now, and call the provider', ok: true, why: 'Never PRN. If he still needs them, that takes a new order with a reason. First: does he?' },
        { text: 'Ask the night nurse to add a reason to the chart', why: 'A late note does not make a PRN order valid.' } ] },
      { label: 'Find the cause', cue: 'He frowns and presses his knees together. Hands are warm. CPOT 3. The catheter was removed at 22:00 and <b>nobody has charted urine since.</b>', options: [
        { text: 'Ask for a small dose of lorazepam to relax him', why: 'It can deepen delirium, and the cause stays.' },
        { text: 'Leave him tied and look again at nine o’clock', why: 'He is telling you something now.' },
        { text: 'Bladder scan, and treat what you find', ok: true, why: 'Scan: 710 mL. He is helped to empty his bladder per protocol. He sinks into the pillow.' } ], after: { rass: '0', hr: 84, sbp: 128, dbp: 72, spo2: 97 } },
      { label: 'Straps off?', cue: 'RASS 0. He nods when you explain the tube. His wife walks in.', options: [
        { text: 'One hand free with you there, then the other', ok: true, why: 'He holds her hand. Ten minutes, no reaching. Both off. Chart it.' },
        { text: 'Keep them on until the tube comes out, in case', why: '“In case” is not a reason. A large trial did not show that routine straps keep tubes in.' },
        { text: 'Untie both and go to your other patient', why: 'The first minutes free are when you stay.' } ] },
      { label: 'On the floor', cue: 'Two days later: tube out, on a heparin drip. 03:00, a thud. He sits on the floor, awake. “I needed the toilet.” Nobody saw it.', vitals: { rass: '0', hr: 98, sbp: 138, dbp: 78, spo2: 95 }, options: [
        { text: 'Help him back to bed, then check him there', why: 'His neck and hips have not been checked.' },
        { text: 'Keep him still, call help, check injury and neuro', ok: true, why: 'Pulse, breathing, neck, limbs, then GCS and pupils. GCS 15, no neck pain, small bump on the forehead.' },
        { text: 'Ask if he hit his head, and chart his answer', why: 'He may not know. Nobody saw it, so treat as a head injury.' } ] },
      { label: 'The call', cue: 'You ring the provider. What must be in the first sentence?', options: [
        { text: '“Fall, bump on the head, on a heparin drip”', ok: true, why: 'Then ask: “Do we stop the heparin? Head CT now?” Repeat neuro checks. A bleed can come late.' },
        { text: '“He is fine, GCS 15, it can wait until rounds”', why: 'GCS 15 does not rule out a bleed on heparin.' },
        { text: '“He got up alone, so I need a restraint order”', why: 'Restraints are not shown to stop falls. He needed the toilet: offer it on a schedule.' } ] }
    ],
    summary: '<b>Same man, same message, twice: a full bladder.</b> Look for the reason. Straps off early. After a fall: still, check, call.'
  };

  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'brain', items: [TP.agit, TP.viol, TP.del, TP.sud] },
      { label: 'Nursing actions', icon: 'check', items: [TP.beh, TP.tool, TP.mob, TP.emerg] },
      { label: 'Professional Caring & Ethical Practice', icon: 'heart', items: [TP.adv, TP.car] }],
    source: 'This is a supporting skill, not a numbered test-plan item of its own. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First step', plan: [TP.agit, TP.tool], q: 'Two days after admission a man pulls at his lines. He shakes, sweats and sees insects. HR 128, SpO₂ 97%. What is the BEST first action?',
      options: ['Ask for a wrist restraint order to save the lines', 'Cover the lines and turn down the lights', 'Score him for alcohol withdrawal and call', 'Give his usual sleeping pill early tonight'], answer: 2,
      why: 'Shaking, sweating, a fast heart and seeing things on day 2 fit withdrawal. It can lead to seizures. He needs treatment. Straps or a dark room do not treat it.' },
    { tag: 'The order', plan: [TP.adv], q: 'A provider writes: “Soft wrist restraints PRN for pulling at tubes.” What should the nurse do?',
      options: ['Use it only at night, when staffing is low', 'Call: a restraint order can’t be PRN', 'Use it, and chart each time they go on', 'Use it for 24 hours, then ask again'], answer: 1,
      why: 'Federal rules do not allow PRN or standing orders for restraint. Each use needs its own order and its own reason.' },
    { tag: 'Violent', plan: [TP.viol, TP.beh], q: 'An adult is restrained at 14:00 for hitting staff. Which times fit the federal rule?',
      options: ['Seen in person by 18:00, order renewed by 22:00', 'Seen in person by 16:00, order renewed next day', 'Phone visit by 15:00, order renewed by 02:00', 'Seen in person by 15:00, order renewed by 18:00'], answer: 3,
      why: 'Violent behavior: face to face within 1 hour, and each order lasts 4 hours at most for an adult. If he is calm earlier, the restraint comes off earlier.' },
    { tag: 'Put it on', plan: [TP.car], q: 'Which wrist restraint is applied safely?',
      options: ['Two fingers fit, quick-release, on the bed frame', 'Two fingers fit, quick-release, on the side rail', 'No finger fits, quick-release, on the bed frame', 'Two fingers fit, double knot, on the bed frame'], answer: 0,
      why: 'The frame part that moves with him keeps his arm safe when the bed moves. A rail pulls his arm. A cuff with no gap cuts blood flow. A double knot costs time in an emergency.' },
    { tag: 'Check', plan: [TP.emerg], q: 'At the 2-hour check the right hand is pale and cool, and the patient says it tingles. What comes FIRST?',
      options: ['Page the provider about the right hand', 'Warm the hand and look again in 15 minutes', 'Take the restraint off the right wrist', 'Loosen it until three fingers fit under it'], answer: 2,
      why: 'Blood flow and nerves are at risk. Off first, then pulse, then call. Loosening leaves the risk in place.' },
    { tag: 'Evidence', plan: [TP.adv, TP.del], q: 'A coworker ties every ventilated patient “so nobody pulls the tube”. Which reply fits the evidence BEST?',
      options: ['“A large trial did not show that routine straps keep tubes in.”', '“Straps are banned for ventilated patients in every hospital.”', '“Deep sedation works better, so let’s do that for everyone.”', '“You are right, but only if both the wrists and ankles are tied.”'], answer: 0,
      why: 'In a trial of 405 ventilated adults, 18 of 196 (9.2%) pulled the tube with few straps and 17 of 200 (8.5%) with routine straps: no clear difference. Restraint is still allowed for one patient, with a reason and an order.' },
    { tag: 'After a fall', plan: [TP.emerg], q: 'A patient on apixaban is found on the floor. Nobody saw the fall. She says she is fine, GCS 15. After the first injury and neuro check, what is the BEST next step?',
      options: ['Neuro checks each shift, since her GCS is normal', 'Hold the next apixaban dose and tell the team at rounds', 'Raise all four rails, then fill in the event report', 'Call now, name the apixaban, ask about a head CT'], answer: 3,
      why: 'Unseen fall plus a blood thinner = possible brain bleed until shown otherwise. It can appear hours later with a normal first check.' },
    { tag: 'All that apply', type: 'sata', plan: [TP.adv, TP.car], q: 'Which of these are restraints? Select ALL that apply.',
      options: ['Mitts tied to the bed frame', 'Propofol at the ordered RASS for the ventilator', 'A tray locked over the chair; she can’t open it', 'Holding an arm still during a blood draw', 'Four rails up to keep a walking patient in bed'], answer: [0, 2, 4],
      why: 'Each of these three stops the patient from moving freely, and the patient can’t undo it. Ordered sedation for the ventilator is treatment. A short hold for a procedure is normal care.' }
  ];

  D.refs = {
    list: [
      'Condition of participation: patient’s rights. 42 CFR § 482.13(e). Electronic Code of Federal Regulations. ecfr.gov.',
      'Sonneville R, Couffignal C, Sigaud F, et al; R2D2-ICU Investigators. Restrictive vs liberal physical restraint strategies in critically ill patients: the R2D2-ICU randomized clinical trial. JAMA. 2026. doi:10.1001/jama.2026.2897.',
      'Sonneville R, Couffignal C, Sigaud F, et al. Restrictive use of restraints and delirium duration in the intensive care unit (R2D2-ICU): protocol for a French multicentre parallel-group open-label randomised controlled trial. BMJ Open. 2024. doi:10.1136/bmjopen-2023-083414. PMCID PMC11029382.',
      'LeLaurin JH, Shorr RI. Preventing falls in hospitalized patients: state of the science. Clin Geriatr Med. 2019. doi:10.1016/j.cger.2019.01.007. PMCID PMC6446937.',
      'Wu G, Soo A, Ronksley P, et al. A multicenter cohort study of falls among patients admitted to the ICU. Crit Care Med. 2022;50(5):810-818. doi:10.1097/CCM.0000000000005423.',
      'Adverse events related to physical restraint use in intensive care units: a review of the literature. J Intensive Med. 2024. PMID 39035621.',
      'The Joint Commission. Restraint and seclusion: enclosure beds, side rails and mitts. Standards FAQ. jointcommission.org.',
      'Hodgson CL, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18:658. PMCID PMC4301888.',
      'Clinical Excellence Commission, NSW Health. CEC post fall assessment and management guide for all adult patients. cec.health.nsw.gov.au.',
      'UCLA Health. Restraint: nursing guideline for care. uclahealth.org.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2019 falls review and the R2D2-ICU protocol were read in full. The federal rule, the 2026 trial results and all other sources were checked through published extracts and summaries only. The Hartjes book was not opened for this page. Check times (2 hours, 15 minutes) are common hospital practice, not federal numbers. Sources differ on neuro check times after a fall and on whether restraint causes delirium.',
    disclaimer: 'For education and exam review. Follow your hospital’s restraint and fall policies, your state’s rules and your provider’s orders. All patients are fictional.'
  };

  window.SHOCK_DATA = D;
})();
