/*
 * Rapid Response: hands-on defibrillator practice — a supporting SKILL page in Nursing skills (not a numbered test-plan item).
 * Page data for ShockUI (assets/shock/shock.js) + DefibUI (assets/skills/defib.js) + CardioUI.rhythm (assets/cardio/cardio.js).
 * Grew out of the author's own MERT Quick Study page; rewritten and redrawn. Running the code itself (roles, CPR, drugs, H's and T's, ROSC, oxygen,
 * patches, pacemaker lumps) stays on code-blue.html; stable rhythms and drugs stay on dysrhythmias.html. Link there, do not repeat.
 *
 * SOURCES, number by number.  [R] = the source's own page or PDF was read through a text reader (Dec 24, 2026), [T] = usual bedside teaching, no single source
 *  - Mode by patient: VF / pulseless VT and every sustained polymorphic VT = unsynchronized; unstable tachycardia with a pulse = synchronized; pacing if atropine fails: AHA 2025 Part 9 and algorithms [R]
 *  - Polymorphic VT: maximum setting of the device, unsynchronized: AHA 2025 Part 9 [R]
 *  - First sync shock: AF 200 J (Part 9: at least 200 J), flutter 200, narrow-complex 100, monomorphic VT 100: AHA 2025 Electrical Cardioversion algorithm [R]. Raise after a failed shock: Part 9 [R].
 *    If sync is slow and the patient is critical, go unsynchronized: same algorithm [R]
 *  - VF: maker's dose, for example 120-200 J; not known = maximum: AHA 2025 Cardiac Arrest algorithm and Part 9 [R]
 *  - Immediate cardioversion is seldom needed at 150 a minute or less: AHA 2025 Electrical Cardioversion algorithm [R]
 *  - Atropine 1 mg every 3-5 min, 3 mg in all; then pacing and / or dopamine or epinephrine drip: AHA 2025 Bradycardia algorithm [R]
 *  - Pacing is not for cardiac arrest: AHA 2025 Part 9, no benefit [R]
 *  - Pads: front-side or front-back both reasonable; side pad in the mid-axilla, not too far forward; bra may be moved instead of removed: AHA 2025 Part 7 [R].
 *    Exact spots (front of chest between midline and nipple; back pad left of the spine just below the scapula), breast tissue avoided: ILCOR BLS 2601, draft for public comment [R]
 *    Dry, clip hair, roll from one edge, no air (arcing, burns): ZOLL guide 8-2, 8-3 [R]
 *  - After the shock go straight back to compressions: AHA 2025 Part 7 [R]
 *  - Pacing rate 60-80 to start, front-back pads preferred: [T], same as dysrhythmias-data.js. Capture = wide QRS after each spike AND a pulse: ZOLL guide 8-5 [R]
 *  - ZOLL R Series facts: R Series ALS Operator's Guide REF 9650-0912-01 Rev. U, January 2018 [R, chapters 1 to 4]; chapters 5 (sync) and 8 (pacing) from the R Series Operator's Guide
 *    9650-0912-06 Rev. G [R], because the reader cut the first file off before chapter 5. Facts only, in our words; short on-screen messages are named so a nurse can recognise them.
 *      120 / 150 / 200 J, later shocks same as the third; 200 J is the top; settings can be changed by the hospital. Disarms after 60 s (chapter 1: 60 or 120 s, set by the hospital); changing the energy disarms.
 *      ANALYZE 6-12 s, does not warn of asystole. CHECK PADS / POOR PAD CONTACT = no energy delivered. Leaves sync after each shock unless configured to stay.
 *      REMOVE SYNC blocks analysis. Pacer: output starts at 0, 2 mA and 2 ppm steps, about 10% above threshold, usual threshold 40-80 mA, pulse at the femoral or RIGHT brachial / radial only, 4:1 button.
 *  - The training unit, its energies (50-360 J), its 200 J first dose, its 70 mA threshold and its messages are invented. The patients are fictional.
 *  - Synergy Model question: vulnerability, stability and the nurse's competencies in general terms (AACN) [T]
 */
(function () {
  'use strict';
  var D = {}, C = '../cardiovascular/', EKG = C + 'ekg.html', DYS = C + 'dysrhythmias.html', CODE = 'code-blue.html', RRT = 'rapid-response-sepsis.html';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Rapid Response' }],
    end: 'Ready for the next call?',
    endLinks: [
      { label: 'Next step: Code blue, run the code', href: CODE, icon: 'heart' },
      { label: 'Related: Rapid response and sepsis screening', href: RRT, icon: 'eye' },
      { label: 'Related: Dysrhythmias, rhythms and drugs', href: DYS, icon: 'bolt' }
    ]
  };
  D.page = {
    title: 'Rapid Response',
    lead: 'Hands-on defibrillator practice: shock, sync and pace. Also called MERT or RRT.',
    eyebrow: 'Nursing skills · Emergencies',
    format: { type: 'skill', label: 'Skill', min: 35 },
    hero: ['#0b2545', '#5a1f3d', '#c92a2a'],
    chips: ['Pulse or no pulse?', 'Read the screen', 'Say “Clear”', 'Any brand'],
    sections: [
      { id: 'mode', nav: 'Pick the mode', title: 'Shock, sync, pace or none?', sub: 'Start with one question: is there a pulse?', components: ['dfmode'], links: [{ label: 'Rusty on rhythms? EKG for nurses', href: EKG, ghost: true }] },
      { id: 'pads', nav: 'Pads', title: 'Put the heart between the pads', components: ['dfpads', 'points'] },
      { id: 'unit', nav: 'Training unit', title: 'Your turn: work the unit', sub: 'An invented unit, not a real model. Your own puts the same controls in other places.', components: ['dfunit'], links: [{ label: 'Run the whole code', href: CODE, ghost: true }] },
      { id: 'traps', nav: 'Traps', title: 'What went wrong?', sub: 'Four screens. Each one fools good nurses.', components: ['dftraps'] },
      { id: 'yours', nav: 'Find it on yours', title: 'Find these on your own unit', components: ['dffind'] },
      { id: 'zoll', nav: 'ZOLL R Series', title: 'If your unit is a ZOLL R Series', sub: 'Work the panel yourself, then take six patients.', components: ['rsunit', 'dfzoll'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '8 hard ICU questions. Every answer gets a reason.', components: ['exam', 'dfquiz'] }
    ]
  };

  /* ---------- 1) mode ---------- */
  D.dfmode = {
    choices: [
      { id: 'defib', label: 'Defibrillate', sub: 'SYNC off', icon: 'dfbolt', color: '#b42318', rows: ['<b>No pulse</b> with VF or fast VT', '<b>VT that keeps changing shape</b>, even with a pulse', 'Energy: your unit’s own dose. Not known? <b>The maximum.</b>'] },
      { id: 'sync', label: 'Sync shock', sub: 'SYNC on', icon: 'dfsync', color: '#1565c0', rows: ['<b>Pulse, too fast, crashing</b>', 'AF or flutter: start at <b>200 J</b>', 'Regular narrow, or steady wide VT: <b>100 J</b>'] },
      { id: 'pace', label: 'Pace', sub: 'rate and current', icon: 'dfpace', color: '#2b7a3d', rows: ['<b>Pulse, too slow, crashing</b>, and atropine did not help', 'Rate often 60 to 80', 'Turn the current up until every spike makes a beat'] },
      { id: 'none', label: 'No shock', sub: 'treat the cause', icon: 'dfnone', color: '#4a5b70', rows: ['<b>Flat line or PEA:</b> CPR and epinephrine', '<b>Fast because sick:</b> fever, bleeding, pain', 'Keep the pads on and watch'] }
    ],
    cases: [
      { who: '<b>Mr. K, 61.</b> Two days after a heart attack. He stops talking and slumps. No pulse.', rhythm: 'vfib', vit: [['Pulse', 'none', 1], ['Breathing', 'gasping', 1], ['BP', 'none', 1]], ok: 'defib', why: {
        defib: '<b>VF, no pulse.</b> SYNC off, your unit’s dose, and back on the chest right after.', sync: 'SYNC waits for an R wave. <b>VF has none</b>, so the shock never comes.', pace: 'VF is not too slow. It is chaos. Pacing does nothing here.', none: 'This is the rhythm that needs a shock most. Every minute counts.' } },
      { who: '<b>Ms. A, 72.</b> New AF after bowel surgery. She was fine an hour ago. Now she is gray and confused.', rhythm: 'afib', rate: 160, vit: [['Heart rate', '162', 1], ['BP', '76/48', 1], ['Mind', 'confused', 1]], ok: 'sync', why: {
        sync: '<b>Pulse, too fast, crashing.</b> Sedate if you can, SYNC on, 200 J.', defib: 'She has a pulse and real R waves. An untimed shock can land on a T wave and <b>cause VF</b>.', pace: 'She is too fast, not too slow.', none: 'Confusion with a pressure of 76 is unstable. Drugs alone are too slow now.' } },
      { who: '<b>Mr. O, 47.</b> Two days after bowel surgery. Hot, flushed, breathing fast.', rhythm: 'stach', rate: 140, vit: [['Heart rate', '138', 1], ['BP', '84/50', 1], ['Temp', '102.9 °F', 1], ['Lactate', '4.6', 1]], ok: 'none', why: {
        none: '<b>Fast because he is sick.</b> There is a P wave before every beat. This is sepsis: cultures, antibiotics, fluid. The rate settles when he does.', sync: 'It looks like the last patient, but this is <b>sinus rhythm</b>. Shock it and it comes right back at 138.', defib: 'He has a pulse and a normal rhythm that is running fast. A shock can only harm.', pace: 'He is already fast. His heart is doing its job.' } },
      { who: '<b>Mrs. B, 81.</b> Nearly fainted on the commode. Atropine 1 mg twice, no change.', rhythm: 'chb3', rate: 34, vit: [['Heart rate', '34', 1], ['BP', '72/40', 1], ['Skin', 'cool', 1]], ok: 'pace', why: {
        pace: '<b>Pulse, too slow, crashing, atropine failed.</b> Pace now, or start a dopamine or epinephrine drip while you set up.', sync: 'A sync shock is for a heart that runs too fast.', defib: 'She has a pulse. A shock could stop the slow beat that keeps her alive.', none: 'She is cold with a pressure of 72. Waiting for a third atropine costs time.' } },
      { who: '<b>Mr. J, 66.</b> Day 3 after a hip repair. Suddenly blue, then silent. You feel no pulse.', rhythm: 'pea', rate: 70, vit: [['Pulse', 'none', 1], ['ETCO₂', '9', 1], ['BP', 'none', 1]], ok: 'none', why: {
        none: '<b>Nice rhythm, no pulse: PEA.</b> CPR, epinephrine, and hunt the cause. After a hip repair, think of a clot in the lung.', defib: 'The electricity is fine. The pump is not. A shock fixes only bad electricity.', sync: 'There is no pulse. Sync is for a patient who has one.', pace: 'He already has beats on the screen. They just move no blood. Pacing does not help in an arrest.' } },
      { who: '<b>Ms. N, 63.</b> On two drugs that stretch the QT. Weak pulse, eyes rolling back.', rhythm: 'tdp', vit: [['Pulse', 'weak', 1], ['BP', '60 by feel', 1], ['K⁺', '2.9', 1]], ok: 'defib', why: {
        defib: '<b>The beats keep changing shape.</b> Even with a weak pulse: SYNC off, highest setting. Then magnesium and potassium.', sync: 'It feels right because she has a pulse. But the unit <b>can’t find a steady R wave</b>, so it may never fire.', pace: 'Not at this moment. She needs the rhythm stopped first.', none: 'Magnesium matters, but she is dying now. Shock first.' } }
    ],
    done: 'The two that fool people: <b>a fast normal rhythm</b> in a sick patient (no shock), and <b>VT that changes shape</b> with a pulse (no sync).'
  };

  /* ---------- 2) pads ---------- */
  D.dfpads = {
    intro: 'Current goes from pad to pad. <b>The heart has to be in the way.</b> Two positions work equally well.',
    sets: [
      { id: 'side', label: 'Front and side', sub: 'fast, patient on the back', spots: ['rc', 'la'], ok: '<b>Good.</b> One below the right collarbone, one on the side below the left armpit. This is the quick one in a code.' },
      { id: 'back', label: 'Front and back', sub: 'usual choice for pacing', spots: ['ls', 'bl'], ok: '<b>Good.</b> The heart sits like the filling in a sandwich. Turn the patient once, as a team.' }
    ],
    spots: [
      { id: 'rc', x: 16.5, y: 42, label: 'Below the right collarbone', no: { back: 'That spot belongs to front-and-side. Here the front pad goes on the <b>left</b> chest, over the heart.' } },
      { id: 'st', x: 25, y: 45, label: 'On the breastbone', no: 'That is where the hands go for compressions. Bone also carries current poorly.' },
      { id: 'ls', x: 30.5, y: 60, label: 'Left chest, between breastbone and nipple', no: { side: '<b>Too far forward.</b> This is the common mistake. The current skims the front of the chest. Go to the side, below the armpit.' } },
      { id: 'la', x: 39.5, y: 71, label: 'Left side, below the armpit', no: { back: 'Good spot, wrong partner. With a pad on the back, the front pad goes nearer the breastbone.' } },
      { id: 'bl', x: 67, y: 64, label: 'Back, left of the spine, below the shoulder blade', no: { side: 'That is the back pad of the other position.' } },
      { id: 'br', x: 83, y: 64, label: 'Back, right of the spine', no: 'The heart is on the left. From here the current passes beside it.' }
    ],
    note: 'Left and right are the patient’s own. Always follow the picture on your own pads. Women: place the pad under or beside the breast, not on it. Two shocks failed? <b>Look at the pads first.</b>'
  };
  D.points = { items: [
    { icon: 'dfcut', label: 'Wet or hairy', sev: 'severe', text: '<b>Dry it.</b> Water lets the current run across the skin, not through the heart. Thick hair: clip it, so the gel touches skin.' },
    { icon: 'dfpad', label: 'Air under the pad', sev: 'severe', text: 'Stick down one edge, then <b>roll it flat</b>. Air can spark and burn the skin.' },
    { icon: 'dfperson', label: 'Bra', sev: 'info', text: 'You can <b>move it out of the way</b> instead of cutting it off. What counts is a pad flat on bare skin in the right place.' },
    { icon: 'dfplug', label: 'Cable', sev: 'severe', text: 'Push until it clicks. A loose plug looks like a flat line, and no shock comes out.' },
    { icon: 'warn', label: 'Patch, lump, oxygen', sev: 'info', text: 'Medicine patch, pacemaker lump, oxygen on the chest: practice those in <a href="' + CODE + '#shock">Shock safely</a> on the Code blue page.' }
  ] };

  /* ---------- 3) training unit ---------- */
  D.dfunit = {
    info: {
      off: ['Off', 'Switches the unit off.', 'after the event, once the pads are off.'],
      mon: ['Monitor', 'Shows the rhythm. It cannot shock or pace.', 'you want to watch, for example during a trip to CT.'],
      defib: ['Defib', 'Wakes up energy, SYNC, charge and shock.', 'any shock, timed or not.'],
      pace: ['Pace', 'Wakes up rate and current. Current starts at zero.', 'too slow, crashing, atropine failed.'],
      sync: ['SYNC', 'Times the shock to the R wave. A small marker shows above each beat.', 'there is a pulse and the beats look alike. <b>Off for VF.</b>'],
      e: ['Energy', 'How big the shock is, in joules. Change it after charging and the charge drops.', 'before you charge. Your unit suggests its own first dose.'],
      charge: ['Charge', 'Loads the shock. The Shock button lights up.', 'while someone is still compressing.'],
      shock: ['Shock', 'Gives the shock. In SYNC, press and <b>hold</b> until it fires.', 'charged, called “Clear”, looked from head to toe.'],
      r: ['Pacing rate', 'How many beats a minute you ask for.', 'first. Often 60 to 80.'],
      m: ['Pacing current', 'How hard each spike pushes, in mA.', 'second. Go up until every spike makes a wide beat, then a little more.'],
      lead: ['Lead', 'Changes the angle you see the heart from.', 'SYNC misses beats, or the picture is too small.'],
      size: ['Size', 'Makes the picture bigger or smaller. The heart does not change.', 'a flat line that may be fine VF.'],
      print: ['Print', 'Prints a strip with the time.', 'before and after each shock, and when pacing catches.'],
      clear: ['“Clear!”', 'Your voice and your eyes.', 'every shock. You count too.'],
      cpr: ['Back on the chest', 'Compressions for 2 minutes.', 'right after a shock in an arrest, whatever the screen shows.'],
      femoral: ['Groin pulse', 'Shows if the heart really pumps.', 'pacing. The groin is far from the twitching muscles.'],
      neck: ['Neck pulse', 'Fine in an arrest. Not while pacing.', 'never to check pacing: the neck muscles jump with each spike.']
    },
    drills: [
      { id: 'vf', label: 'Shock', sub: 'VF', start: { r: 'vfib', hr: null, plan: [['nsr', 92]] },
        who: '<b>Mr. K, no pulse.</b> A colleague is compressing. Pads are on. You have the unit.', steps: [
          { ask: 'Wake up the right mode.', accept: ['defib'], test: 'defib', hint: 'You need the mode that can shock.', yes: '<b>Defib mode.</b> This unit suggests 200 J, its own first dose.' },
          { ask: 'VF on the screen. What now?', accept: ['charge'], test: 'charged', hint: 'Load the shock while the hands stay on the chest.', no: { sync: '<b>Leave SYNC off.</b> VF has no R waves. In SYNC this unit would wait forever.', shock: 'It is not charged, so nothing would happen.', clear: 'Too early. Hands stay on the chest while it charges.', eup: 'The unit’s own dose is right for the first shock.' }, yes: '<b>“Charging. Stay on the chest.”</b>' },
          { ask: 'Charged. Before you press?', accept: ['clear'], hint: 'Use your voice and your eyes.', no: { shock: '<b>Stop.</b> A colleague still has both hands on him.', eup: 'Change the energy now and <b>the charge drops</b>.', edn: 'Change the energy now and <b>the charge drops</b>.' }, yes: '<b>“Clear!”</b> Everyone off, you too. Oxygen away.' },
          { ask: 'All clear.', accept: ['shock'], test: 'fired', hint: 'The lit red button.', yes: '<b>Shock given.</b> Look, normal beats on the screen.' },
          { ask: 'The screen looks good. What do you do?', accept: ['cpr'], hint: 'A heart that was just shocked pumps badly.', no: { femoral: 'Not yet. Check the pulse after <b>2 more minutes</b> of compressions.', neck: 'Not yet. Check the pulse after <b>2 more minutes</b> of compressions.', charge: 'No shock for this rhythm.' }, yes: '<b>Hands back at once.</b>' }],
        done: 'Mode, charge, clear, shock, chest. The hands came off for the shock and for nothing else.' },
      { id: 'sync', label: 'Sync', sub: 'fast AF', start: { r: 'afib', hr: 160, plan: [['afib', 160], ['nsr', 84]] },
        who: '<b>Ms. A, 162 a minute, BP 76/48.</b> Pads on, lightly sedated. The order: “Cardiovert, 200.”', steps: [
          { ask: 'Which mode has the sync shock?', accept: ['defib'], test: 'defib', hint: 'The same mode as any shock.', yes: '<b>Same mode as for VF.</b> The next tap makes the difference.' },
          { ask: 'She has a pulse. Protect the T wave.', accept: ['sync'], test: 'sync', hint: 'Time the shock to the R wave.', no: { charge: 'Read the top line: it says <b>DEFIB</b>, not SYNC.', shock: 'Not charged, and SYNC is not on.' }, yes: '<b>SYNC is on.</b> Look for a marker on <b>every</b> beat. One missing? Change lead or size.' },
          { ask: 'Markers on every beat, 200 J.', accept: ['charge'], test: 'charged', hint: 'Load it.', yes: '<b>Charged.</b> Top line still says SYNC.' },
          { ask: 'Before you press?', accept: ['clear'], hint: 'Voice and eyes.', yes: '<b>“Clear!”</b>' },
          { ask: 'Now shock. Mind how you press.', accept: ['shock'], test: 'fired', hint: 'Press and hold for a moment. It waits for the next R wave.', yes: '<b>Fired on the R wave.</b> But she is still in AF. The team lead says: “Again, higher.”' },
          { ask: '“Again, higher.” Get ready. Two things.', accept: ['eup', 'sync'], test: 'again', hint: 'Read the top line. What changed after the shock?', no: { charge: '<b>This is the trap.</b> The top line says DEFIB again. This unit left SYNC by itself after the shock.', shock: 'Not charged. And look: SYNC is off again.', edn: 'Up, not down.' }, yes: '<b>Higher energy, SYNC back on, markers checked.</b>' },
          { ask: 'Ready again.', accept: ['charge'], test: 'charged', hint: 'Load it.', no: { eup: 'High enough. Go on.', sync: 'That would switch SYNC off.' }, yes: '<b>Charged, SYNC still on.</b>' },
          { ask: 'And?', accept: ['clear'], hint: 'Every shock gets its own “Clear”.', yes: '<b>“Clear!”</b> Every shock gets its own.' },
          { ask: 'Go.', accept: ['shock'], test: 'fired', hint: 'Press and hold.', yes: '<b>Normal rhythm, 84.</b> Check BP, airway, and how awake she is.' }],
        done: 'You looked for <b>SYNC before each shock</b>. That is the habit this drill is for.' },
      { id: 'pace', label: 'Pace', sub: 'too slow', start: { r: 'chb3', hr: 34 },
        who: '<b>Mrs. B, 34 a minute, BP 72/40.</b> Atropine failed. Pads front and back. The order: “Pace at 70.”', steps: [
          { ask: 'Which mode?', accept: ['pace'], test: 'pace', hint: 'The one with rate and current.', yes: '<b>Pace mode.</b> Nothing happens yet: the current is zero.' },
          { ask: 'Set the rate to 70.', accept: ['rup', 'rdn'], test: 'rate70', hint: 'Rate, plus button, twice.', no: { mup: 'Rate first, then current.' }, yes: '<b>70 a minute.</b>' },
          { ask: 'Raise the current until every spike makes a wide beat.', accept: ['mup', 'mdn'], test: 'capture', hint: 'Keep going up. Watch what follows each spike.', no: { femoral: 'You would feel her own slow 34. No wide beats yet.' }, yes: '<b>Caught it at 70 mA:</b> a wide beat after every spike. On the screen, at least.' },
          { ask: 'Leave a small safety margin.', accept: ['mup'], test: 'margin', hint: 'About 10% more. This unit moves in steps of 10.', no: { femoral: 'Good idea, one step early. Add the margin first.' }, yes: '<b>80 mA.</b> About 10% above, so she does not lose it when she moves.' },
          { ask: 'Is her heart really pumping? Prove it.', accept: ['femoral'], hint: 'Pick a pulse far from the twitching muscles.', no: { neck: '<b>The neck fools you.</b> The muscles jump with every spike, pulse or not.', print: 'The strip shows electricity, not blood flow.' }, yes: '<b>Groin pulse 70, BP 104/62.</b>' }],
        done: 'Two proofs: <b>a wide beat after every spike, and a pulse that matches</b>. Pacing hurts, so ask for pain relief. It is a bridge until the heart team comes.' }
    ],
    note: 'Invented unit: energies, messages and the 70 mA are made up for practice. Yours may stay in SYNC, may drop the charge at another time, and starts with its maker’s dose.'
  };

  /* ---------- 4) traps ---------- */
  D.dftraps = { items: [
    { tab: 'Second shock', who: '<b>Steady VT with a pulse, BP 80/50.</b> One sync shock at 100 J did nothing. The doctor says “150, go.” Your colleague has charged.', screen: { top: 'DEFIB 150 J charged', rhythm: 'vtm', rate: 170, hr: 'Heart rate 170' }, ask: 'What do you say?', options: [
      { text: '“Clear!” The energy is right.', why: 'The energy is right. <b>The mode is not.</b> Look for SYNC and the markers: neither is there.' },
      { text: '“Stop. SYNC is off.”', ok: 1, why: '<b>Yes.</b> Many units leave SYNC after each shock. Press SYNC, see a marker on every beat, then go.' },
      { text: '“Wait, back to 100 J.”', why: 'After a failed shock you go up, not down.' }] },
    { tab: 'No click', who: '<b>VF, third shock.</b> The unit was charged. Someone nudged the energy from 200 to 250. You press Shock. Nothing.', screen: { top: 'DEFIB 250 J chosen', rhythm: 'vfib', msg: 'Energy changed' }, ask: 'Why did it not fire?', options: [
      { text: 'The pads came off', why: 'Then you would see a pads message and no clean VF. Read the top line again.' },
      { text: 'SYNC is on', why: 'That is a real cause of silence in VF. But here the top line says DEFIB.' },
      { text: 'It is not charged any more', ok: 1, why: '<b>Yes.</b> “Chosen” is not “charged”. On many units a new energy drops the charge. Press Charge, hands on the chest meanwhile.' }] },
    { tab: '“It’s pacing”', who: '<b>Pacing at 70, current 50 mA.</b> The screen counts 70. The patient’s chest twitches. BP 70/38.', screen: { top: 'Pacing 70 a minute, 50 mA', rhythm: 'tcpnc', hr: 'Heart rate 70' }, ask: 'What is the screen counting?', options: [
      { text: 'The spikes', ok: 1, why: '<b>Yes.</b> Look after each spike: no wide beat. Her own slow beats march on by themselves. Turn the current up, then feel the groin.' },
      { text: 'Paced heartbeats', why: 'A paced beat is wide and comes <b>right after every spike</b>. Not here.' },
      { text: 'Her own heartbeats', why: 'Count them: she makes about 35 a minute, not 70.' }] },
    { tab: 'Flat line', who: '<b>VF one second ago, now flat.</b> Compressions are running. The bed was just moved.', screen: { top: 'DEFIB 200 J chosen', rhythm: 'asystole', msg: 'No signal' }, ask: 'What do you do first?', options: [
      { text: 'Call asystole, get epinephrine', why: 'Maybe later. A line that goes flat <b>the moment the bed moves</b> is a loose cable until you prove otherwise.' },
      { text: 'Shock in case it is fine VF', why: 'If the cable is off, no shock comes out. If it is asystole, a shock does not help.' },
      { text: 'Check cable, pads, lead and size', ok: 1, why: '<b>Yes.</b> Follow the cable with your hand while compressions go on. It takes seconds.' }] }
  ] };

  /* ---------- 5) find it ---------- */
  D.dffind = {
    intro: 'Next quiet shift, stand at your own unit for two minutes. <b>Tick what you found with your finger.</b>',
    items: [
      { id: 'on', label: 'On, and the shock mode', icon: 'dfbolt', text: 'One turn, or two buttons?' },
      { id: 'dose', label: 'The first adult dose', icon: 'target', text: 'What number does it show by itself?' },
      { id: 'max', label: 'The highest dose', icon: 'gauge', text: '200 or 360? You need it if nobody knows the dose.' },
      { id: 'sync', label: 'SYNC', icon: 'dfsync', text: 'And: does it stay on after a shock?' },
      { id: 'drop', label: 'Drop the charge', icon: 'refresh', text: 'How do you disarm it when no shock is needed?' },
      { id: 'pace', label: 'Rate and current', icon: 'dfpace', text: 'Behind a door? On the screen?' },
      { id: 'print', label: 'Print', icon: 'dfscreen', text: 'Is there paper in it?' },
      { id: 'ready', label: 'The “I am ready” sign', icon: 'check', text: 'What does it look like when it is not?' }
    ],
    done: 'All eight. Now show a colleague.'
  };

  /* ---------- 6) ZOLL R Series ---------- */
  D.dfzoll = {
    intro: 'Facts from the maker’s guide, in our own words. <b>Your hospital can change many of these settings.</b> Check yours.',
    tabs: [
      { id: 'shock', label: 'Shock', icon: 'dfbolt', rows: [
        { big: '120, 150, 200 J', label: 'Adult shocks 1, 2 and 3', text: 'It moves up by itself. After the third it stays at the same dose.' },
        { big: '200 J', label: 'The top of the scale', text: 'So for fast AF you start at the maximum. Did not work? You can’t go higher: check pads and position, and call for help.' },
        { big: '60 seconds', label: 'Then the charge drops', text: 'It beeps on and off for the last 10. Some hospitals set 120. A new energy also drops the charge.' },
        { big: '6 to 12 s', label: 'ANALYZE reads the rhythm', text: 'Hands off meanwhile. It does <b>not</b> warn you of a flat line.' }] },
      { id: 'sync', label: 'Sync', icon: 'dfsync', rows: [
        { big: 'Off again', label: 'After every shock', text: 'It leaves sync by itself, unless your hospital set it to stay. Press Sync On/Off again before the next one.' },
        { big: 'Every beat', label: 'Marker above each R wave', text: 'Missing one? Try LEAD or SIZE. Separate ECG leads give a cleaner picture than pads.' },
        { big: 'Hold', label: 'The Shock button', text: 'It fires on the next R wave it finds.' },
        { big: 'Blocked', label: 'ANALYZE while in sync', text: 'The screen tells you to remove sync first.' }] },
      { id: 'pace', label: 'Pace', icon: 'dfpace', rows: [
        { big: '0 mA', label: 'Where the current starts', text: 'Each click adds 2 mA. The rate also moves by 2.' },
        { big: '40 to 80 mA', label: 'Where most hearts catch', text: 'Then add about 10%.' },
        { big: 'Groin or right arm', label: 'Where to feel the pulse', text: 'The guide allows only the femoral, or the <b>right</b> brachial or radial.' },
        { big: '4:1', label: 'Peek under the pacing', text: 'Hold it and only one in four spikes comes through, so you see the patient’s own rhythm.' }] },
      { id: 'words', label: 'Screen words', icon: 'dfscreen', rows: [
        { big: 'SEL.', label: 'Chosen, not charged', text: 'Press CHARGE.' },
        { big: 'READY', label: 'Charged', text: 'Clear, then shock.' },
        { big: 'CHECK PADS', label: 'Poor contact or loose cable', text: '<b>It will not shock.</b> Press the pads flat, push the plug in, or change the pads.' },
        { big: 'Green check, red X', label: 'The readiness sign', text: 'Red X: do not put it in service.' }] }
    ],
    note: 'ZOLL and R Series are trademarks of ZOLL Medical Corporation. ICU Training is not connected with ZOLL, and ZOLL has not reviewed or approved this page. The guides are listed under References.'
  };

  /* ---------- 7) test ---------- */
  var TP = {
    dys: 'Dysrhythmias',
    rhythm: 'Identify, interpret and respond to cardiac rhythms', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'heart', items: [{ text: TP.dys + ' (Cardiovascular)', href: DYS }, { text: 'Conduction system defects (Cardiovascular)', href: C + 'conduction-defects.html' }] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.rhythm] }
    ],
    source: 'A supporting skill, not a numbered test-plan item. The nursing actions are quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition.'
  };
  D.dfquiz = { title: 'ICU Training · Rapid Response quiz', items: [
    { tag: 'Second cardioversion', q: 'Mr. R, 58, is in atrial fibrillation at 168 a minute with BP 74/40 and new confusion. A synchronized shock at 200 J changed nothing. The unit goes up to 360 J, and its top line now reads “DEFIB 200 J”. The provider orders a repeat shock at 300 J. What should the nurse do before charging?', point: 'Read the word on the screen before every shock, not only the first.', options: [
      { text: 'Set 300 J and charge, since the R-wave markers were checked for the first shock', why: 'The markers belonged to the first shock. The unit has left sync, so this one would be untimed and could hit a T wave.' },
      { text: 'Set 300 J, press SYNC again and confirm a marker on every R wave', ok: 1, why: 'The top line says DEFIB: sync is off. Many units leave sync after each shock. He still has a pulse, so this shock must be timed as well.' },
      { text: 'Question the order and stay at 200 J, since higher doses injure the heart muscle', why: 'Raising the energy after a failed shock is what the guideline advises. The order is right. The mode is the problem.' },
      { text: 'Press ANALYZE so that the unit confirms a shockable rhythm first', why: 'Automatic analysis looks for arrest rhythms. It is no help in atrial fibrillation with a pulse, and it takes time he does not have.' }] },
    { tag: 'Pacing that isn’t', q: 'Ms. L, 77, has complete heart block and is being paced through the skin at 70 a minute, 60 mA. The monitor shows a heart rate of 70. Her neck and shoulder jump with every spike. BP is 68/40 and the femoral pulse is 36. What is the priority?', point: 'The monitor counts electricity. Your fingers count heartbeats.', options: [
      { text: 'Give fentanyl for the muscle jerking and recheck the BP in 5 minutes', why: 'Pain relief matters and is coming. But she is not being paced at all, and an opioid can lower a pressure of 68 further.' },
      { text: 'Raise the pacing rate to 90 to bring the blood pressure up', why: 'More spikes that do not catch make no more beats. The rate is not what is missing.' },
      { text: 'Feel the carotid pulse to settle the difference between 70 and 36', why: 'The neck is the one place that jumps with each spike. It would seem to confirm 70 and hide the problem.' },
      { text: 'Raise the current until each spike has a wide QRS and the femoral pulse matches', ok: 1, why: 'A femoral pulse of 36 is her own rhythm. The spikes do not capture. More current is the fix, and the matching groin pulse is the proof.' }] },
    { tag: 'Unknown dose', q: 'VF arrest in the CT suite. The only defibrillator is a biphasic model nobody has used. It shows 100 J, left over from an earlier cardioversion. No one knows the maker’s dose. Compressions are running. What does the nurse at the unit do?', point: 'Dose unknown: use the maximum.', options: [
      { text: 'Turn the energy to the highest setting and charge', ok: 1, why: 'When the dose for a unit is unknown, the guideline points to the maximum. It takes seconds and gives the first shock its best chance.' },
      { text: 'Charge at 100 J, because the unit chose that number', why: 'The unit chose nothing. A person set it for another patient, for a timed shock in a rhythm that needs less.' },
      { text: 'Pick 150 J as the middle, then go up if the first shock fails', why: 'A guess in the middle has no support. If it is too low, he spends two more minutes in VF.' },
      { text: 'Hold the shock and send someone to the unit’s quick card', why: 'Look it up while you charge if you like, but do not hold the shock. In VF, delay costs survival.' }] },
    { tag: 'Silent shock button', q: 'Mr. T, 49, takes methadone and has had ondansetron. K⁺ is 2.9. He goes into a fast wide rhythm whose beats twist and change height. He has a weak pulse and a systolic of 60. A colleague set SYNC, charged, and has held the Shock button for 6 seconds. Nothing has happened. What now?', point: 'Beats that change shape: no sync, pulse or not.', options: [
      { text: 'Keep holding, because the unit is still looking for the right R wave', why: 'The beats keep changing, so there may never be an R wave it trusts. He gets worse while you wait.' },
      { text: 'Change the lead to get taller R waves, then try the sync shock again', why: 'That helps when steady beats are too small to see. Here no lead gives steady beats.' },
      { text: 'Turn SYNC off, charge again if needed, and shock at the highest setting', ok: 1, why: 'Polymorphic VT is treated as unstable and gets an untimed, high-energy shock, even with a pulse. Magnesium and potassium come right after.' },
      { text: 'Stop the shock and give magnesium 2 g, since the long QT is the cause', why: 'Magnesium helps to stop the next run. It is too slow for a systolic of 60 now.' }] },
    { tag: '“No shock advised”', q: 'Mrs. D, 71, two days after a hysterectomy, turns gray and stops answering. The monitor shows a narrow, regular rhythm at 112. The unit’s automatic analysis says no shock is advised. A colleague says, “Good, she has a rhythm. Let’s get a blood pressure.” What is the best response?', point: '“No shock” is about the rhythm. It says nothing about a pulse.', options: [
      { text: 'Agree, and set the cuff to repeat every 2 minutes', why: 'A cuff can hunt for a minute on a patient without a pulse. The question comes before the cuff.' },
      { text: 'Shock at the maximum, because the analysis may be wrong', why: 'The rhythm is narrow and regular. The analysis is right that a shock will not help.' },
      { text: 'Feel for a pulse now and start compressions if there is none', ok: 1, why: 'A normal-looking rhythm with no pulse is PEA, and it needs CPR. The unit reads electricity only. After surgery, a clot in the lung is high on the list.' },
      { text: 'Switch to pace mode and set the rate above 112', why: 'She does not lack beats on the screen. Pacing is of no use in an arrest and delays compressions.' }] },
    { tag: 'Third shock', q: 'Mr. G, 66, 290 lb, is still in VF after two shocks at the unit’s full dose. One pad is below his right collarbone. The other is on the front of the left chest, over the nipple. The team is compressing and epinephrine is in. What gives the next shock its best chance?', point: 'Shock failed? Look at the pads before you blame the heart.', options: [
      { text: 'Move the left pad to the side below the armpit and press both flat, during compressions', ok: 1, why: 'A side pad too far forward is a known mistake: much of the current misses the heart. A fresh pad can go on without stopping compressions.' },
      { text: 'Leave the pads alone and shock twice in a row to break the VF', why: 'One shock, then compressions, is the standard. Two poor shocks through the same bad path do not add up.' },
      { text: 'Swap the two pads, so that the current runs in the other direction', why: 'The path between the same two spots stays the same. The spot is wrong, not the direction.' },
      { text: 'Turn SYNC on, so that the shock lands at the best moment', why: 'VF has no R wave. In sync the unit would not fire at all.' }] },
    { tag: 'Charged, not needed', q: 'During a VF arrest the unit is charged to 200 J. At the 2-minute check the screen shows an organized rhythm, and the nurse at the groin says, “Strong pulse.” What should the nurse at the defibrillator do with the charge?', point: 'Charging early is right. So is dropping the charge.', options: [
      { text: 'Give the shock anyway, so the VF does not come back', why: 'A shock into a beating heart can bring VF back. It does not protect against it.' },
      { text: 'Keep it charged and ready until the 12-lead is done', why: 'A live charge beside a patient who is being moved, touched and wired is a danger to everyone. Recharging takes seconds.' },
      { text: 'Press SYNC, so the charge is safe if someone bumps the button', why: 'In sync it can still fire, on the next R wave. That is not safe, only better timed.' },
      { text: 'Say “disarming”, drop the charge, and leave the pads on', ok: 1, why: 'No shock is needed, so the charge goes, out loud. The pads stay on because the next hour is when VF likes to return.' }] },
    { tag: 'Who holds the unit?', q: 'Ms. H, 60, has VT with a pulse, BP 72/44, and is getting sleepier. You are the most experienced ICU nurse at this rapid response. A new graduate stands at the defibrillator and whispers, “I’ve only done this in class.” Which response best fits the AACN Synergy Model?', point: 'Match the nurse to the patient’s needs, and keep the learner in the loop.', options: [
      { text: 'Let the graduate run it alone, because real events are the best teacher', why: 'Learning matters, but the patient’s needs come first. She is unstable and has no reserve for a slow first try.' },
      { text: 'Take the unit yourself and have the graduate read the screen aloud and call the time', ok: 1, why: 'An unstable, vulnerable patient needs the most skilled hands. The graduate still has a real job, sees every step, and adds a second pair of eyes on the word SYNC.' },
      { text: 'Send the graduate out to look after the other patients until it is over', why: 'It solves the skill gap and throws away the teaching. It also costs you a second reader at the screen.' },
      { text: 'Wait for the code team, so that one trained person does everything', why: 'She is getting sleepier at 72/44. You are trained and present. Waiting is the riskiest choice here.' }] }
  ] };

  D.refs = {
    list: [
      'Wigginton JG, et al. Part 9: adult advanced life support: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(16_suppl_2):S538-S577. doi:10.1161/CIR.0000000000001376',
      'Kleinman ME, Buick JE, Huber N, et al. Part 7: adult basic life support: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(16_suppl_2):S448-S478. doi:10.1161/CIR.0000000000001369',
      'American Heart Association. 2025 algorithms for adults: cardiac arrest, electrical cardioversion, tachyarrhythmia with a pulse, bradyarrhythmia with a pulse. cpr.heart.org.',
      'International Liaison Committee on Resuscitation. Pad/paddle size and placement in adults (BLS 2601): draft consensus on science with treatment recommendations. costr.ilcor.org.',
      'ZOLL Medical Corporation. R Series ALS operator’s guide. REF 9650-0912-01 Rev. U. January 2018.',
      'ZOLL Medical Corporation. R Series ALS operator’s guide. REF 9650-0912-01 Rev. YA. May 2023; and REF 9650-0912-05 Rev. R. September 2023. zoll.com.',
      'ZOLL Medical Corporation. R Series ALS operator’s guide. REF 9650-0912-01 Rev. N. Chapters 5 (synchronized cardioversion) and 8 (noninvasive temporary pacing).',
      'ZOLL Medical Corporation. R Series quick reference guide. REF 9650-1001-01 Rev. G. 2016.',
      'ZOLL Medical Corporation. R Series operator’s guide. REF 9650-0912-06 Rev. G. Chapters 5 (synchronized cardioversion) and 8 (noninvasive temporary pacing).',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition.'
    ],
    note: 'Built from Thierry J. Bien-Aime’s own MERT Quick Study page, rewritten and redrawn for this site. All drawings, the training unit and the R Series practice model are original. No maker’s artwork, screen picture, photo or logo was used. ZOLL and R Series are trademarks of ZOLL Medical Corporation, named here only to say which device the facts are about. ICU Training is not affiliated with, endorsed by or reviewed by ZOLL, the American Heart Association or AACN.',
    disclaimer: 'For education only. It does not replace BLS or ACLS, your hospital’s check-off or your unit’s own manual. Settings differ between hospitals. Patients are fictional. Follow provider orders, policy and your device’s instructions.'
  };

  window.SHOCK_DATA = D;
})();
