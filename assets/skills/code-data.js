/*
 * Code blue: roles and first minutes — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags, case) + CodeUI
 * (assets/skills/code.js). Audience: bedside nurses. Rhythms and drug detail belong to modules/cardiovascular/ekg.html and dysrhythmias.html.
 *
 * SOURCES, number by number.  [F] = full text opened, relevant passages read, [S] = search extract or summary only.
 * The 2025 AHA guideline chapters and algorithms could NOT be opened (site not reachable from the workspace): every AHA value below was read in
 * search extracts [S]. Where the Singapore ACLS guideline 2026 (PMC13515999, based on AHA and ERC 2025) says the same, it is marked [F, SG].
 *  - Rate 100-120/min: AHA [S], [F, SG]. Depth at least 5 cm (2 in), not over 6 cm (2.4 in): AHA [S] (2020 text carried forward); SG says 4-6 cm [F].
 *    Full recoil: [F, SG], ERC [S]. Pauses under 10 s: [F, SG]; AHA course summary [S].
 *  - Compression fraction at least 60%: AHA 2025 "may be reasonable" [S], [F, SG]. "Above 80%" as a better goal: common teaching target, NOT
 *    confirmed in 2025 AHA text; the lab only colors 80% and up green and the page says "more is better".
 *    The lab slider is the TOTAL hands-off time in 2 min: 24 s = 80%, so its band and warning start there. The 10 s limit is for ONE pause.
 *  - ETCO2 at least 10, ideally 20 mmHg or more: AHA 2025 Part 9 supporting text [S]; ERC 2025 at least 25 [S].
 *  - Arterial diastolic during CPR: AHA gives no adult number [S]; ERC 2025 at least 30 mmHg [S]. Lab line at 30 is therefore the European goal.
 *  - 30:2 without an advanced airway, 1 breath every 6 s (10/min) with one, avoid too many breaths: AHA algorithm [S], [F, SG].
 *  - Change compressor every 2 min or sooner if tired: AHA algorithm [S]. Rhythm check every 2 min: AHA algorithm [S], [F, SG].
 *  - Epinephrine 1 mg IV/IO every 3-5 min; non-shockable: as soon as possible; VF/pVT: after the 2nd shock: AHA [S], [F, SG]. ERC: after the 3rd [S].
 *  - Amiodarone 300 mg then 150 mg, or lidocaine 1-1.5 then 0.5-0.75 mg/kg, after the 3rd shock: AHA [S], [F, SG]. Same as dysrhythmias-data.js.
 *  - Biphasic energy per manufacturer, e.g. 120-200 J, maximum if unknown: AHA algorithm [S]. SG: at least 150 J [F]. Simulator uses 200 J.
 *  - Compressions go on while charging; pause only for the shock; resume at once; peri-shock pause over 10 s = worse outcome: [F, SG].
 *    Witnessed arrest with a defibrillator at hand: shock may come before compressions: [F, SG].
 *  - First shock later than 2 min = lower survival (VF/pVT in hospital): Chan 2008 abstract and summaries [S].
 *  - Firm surface when possible, weak evidence; board or no board both acceptable; don't move to the floor: ILCOR 2024 [S].
 *  - Oxygen mask or open circuit at least 1 m (about 3 ft) from the chest; a closed circuit on a tube may stay connected: UK guidance as quoted, APSF [S].
 *  - Pad over a medicine patch: remove, wipe, dry skin; next to, not over, a pacemaker: device makers and skills texts [S].
 *  - After ROSC: SpO2 90-98%, FiO2 100% until SpO2 reads reliably, PaCO2 35-45, MAP at least 65, glucose not under 70 or over 180, 12-lead,
 *    temperature 32-37.5 C for at least 36 h if not following commands: AHA 2025 post-arrest algorithm and Part 11 [S]. SG: SpO2 94-98 [F], ERC 94-98 [S].
 *    37.5 C = 99.5 F. The older 92-98% is the 2020 AHA value.
 *  - ETCO2 jump with ROSC (41 in the simulator): example value; the 2025 wording of a cut-off was not found.
 *  - LVAD: no palpable pulse is normal; perfusion looks poor (skin, cap refill, MAP not above 50, ETCO2 not above 20 with a tube) = compress;
 *    second rescuer checks the pump: AHA 2025 LVAD algorithm [S]. Same as hf-data.js.
 *  - Pregnancy: manual left uterine displacement when the fundus is at or above the umbilicus, delivery by 5 min: AHA 2025 [S]; about 20 weeks, IV
 *    above the diaphragm: [F, SG].
 *  - After heart surgery: up to 3 stacked shocks before compressions, chest open within 5 min, no routine full-dose epinephrine: STS 2017 [S], as in
 *    cardiac-surgery-data.js.
 *  - Rapid response examples (HR under 40 or over 130, SBP under 90, RR under 8 or over 28, SpO2 under 90, worried staff): tables and one national
 *    guideline [S]; upper HR varies 130-140. 1-4 h before the arrest 59.4% had an abnormal vital sign with
 *    mild limits (HR 60 or less / 100 or more, RR 10 or less / over 20, SBP 90 or less), 13.4% a severely abnormal one: Andersen 2016, PMC4715919 abstract [S].
 *    Breathing under 8 = open the airway, bag, think opioid: clinical reasoning, in line with BLS.
 *  - Family presence, debriefing right after and later, teams with defined roles: AHA 2025 Parts 3 and 4 [S]. Closed-loop: PMC7901606 abstract [S].
 *  - DNR limits CPR, not other care: Merck Manual, NCI dictionary [S]. Cart failures (dead battery, empty oxygen): Pennsylvania advisory 2010 [S].
 *  - No single source (clinical reasoning): where each role stands, exact words, seconds per action in the first game, arrival order.
 *  - The CPR lab and the simulator are invented teaching models. ETCO2, pressures and times there are examples.
 *  - Arithmetic checked by script: MAP = (SBP + 2 x DBP) / 3; 48 s hands off in 2 min = 60%, 24 s = 80%.
 * Test-plan wording in D.exam is quoted verbatim from assets/site/curriculum.js. Fictional patients.
 */
(function () {
  'use strict';
  var D = {}, C = '../cardiovascular/', EKG = C + 'ekg.html', DYS = C + 'dysrhythmias.html', CS = C + 'cardiac-surgery.html', HF = C + 'heart-failure.html';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Code blue' }],
    end: 'Code over?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next step: Dysrhythmias, rhythms and drugs', href: DYS, icon: 'bolt' },
      { label: 'Related: EKG for nurses', href: EKG, icon: 'pulse' }
    ]
  };
  D.page = {
    title: 'Code Blue',
    lead: 'Hands on the chest, pads on, one clock, clear words. Know your job before the alarm.',
    eyebrow: 'Nursing skills · Emergencies',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#1b3a6b', '#c92a2a'],
    chips: ['100–120 a minute', 'Switch every 2 min', 'Pauses under 10 s', 'Say it back'],
    sections: [
      { id: 'first', nav: 'First 60 s', title: 'The first 60 seconds', components: ['cbfirst'] },
      { id: 'room', nav: 'Room map', title: 'Who stands where?', components: ['cbroom', 'cbloop'] },
      { id: 'cpr', nav: 'CPR lab', title: 'CPR quality lab', sub: 'Move the sliders. Watch the flow.', components: ['cblab'] },
      { id: 'shock', nav: 'Safe shock', title: 'Shock safely', components: ['cbsafe'] },
      { id: 'run', nav: 'Run the code', title: 'Run the code', sub: 'You keep the clock and give the drugs.', components: ['cbrun'], links: [{ label: 'Rhythms in detail', href: EKG, ghost: true }, { label: 'Drugs and algorithms', href: DYS, ghost: true }] },
      { id: 'causes', nav: 'H’s and T’s', title: 'Why did it stop? H’s and T’s', components: ['cbht'] },
      { id: 'rosc', nav: 'Pulse back', title: 'Pulse is back: the next 10 minutes', components: ['cbrosc'] },
      { id: 'special', nav: 'Special', title: 'Four patients, different rules', components: ['points'] },
      { id: 'before', nav: 'Before', title: 'Catch it before it happens', sub: 'About 6 in 10 patients had an abnormal vital sign 1 to 4 hours before the arrest. Most were only mildly off, so small changes count.', components: ['redflags', 'points@around'] },
      { id: 'case', nav: 'Mini case', title: 'Slowing down', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) first 60 seconds ---------- */
  D.cbfirst = {
    intro: 'You walk in. Mr. B, 66, is on CPAP, gray and still. VF on the monitor. Tap what you do, in order.',
    slow: 10,
    show: ['pads', 'mask', 'ecg', 'check', 'board', 'resume', 'call', 'shock', 'fam', 'cpr'],
    items: [
      { id: 'check', label: 'Shake, shout, feel for a pulse', icon: 'pulseh', sec: 8, after: [], early: '', why: '<b>No answer, no normal breathing, no pulse.</b> 10 seconds at most. Gasping is not breathing.' },
      { id: 'call', label: 'Press the code button', icon: 'phone', sec: 3, after: ['check'], early: 'Check him first. A loose lead can look like VF.', why: '<b>“Code blue, room 12. Bring the cart!”</b> Stay with him.' },
      { id: 'cpr', label: 'Bed flat, start compressions', icon: 'press', sec: 7, after: ['check', 'call'], early: 'First: is there a pulse, and is help coming?', why: '<b>Pull the CPR lever, hands on the chest.</b> This is where you stay until someone takes over.' },
      { id: 'mask', label: 'CPAP off, bag-mask on', icon: 'bagm', sec: 9, after: ['cpr'], early: 'Compressions come before the airway here.', why: '<b>Nurse 2 at the head.</b> CPAP can’t breathe for him. Bag with 100% oxygen, 30 to 2.' },
      { id: 'pads', label: 'Pads on the bare chest', icon: 'pads', sec: 11, after: ['cpr'], early: 'Get blood moving while someone brings the cart.', why: '<b>Nurse 3 sticks the pads on around your hands.</b> You don’t stop.' },
      { id: 'shock', label: 'Clear, first shock', icon: 'bolt', sec: 8, after: ['pads', 'mask'], early: 'Two things first: pads on, and the CPAP oxygen off his face and 3 feet away. Don’t wait for a breath or a tube.', why: '<b>“Clear!” Shock.</b> Compressions went on while it charged.' },
      { id: 'resume', label: 'Back on the chest at once', icon: 'refresh', sec: 2, after: ['shock'], early: 'That comes right after the shock.', why: '<b>No pulse check now.</b> Two full minutes, then look.' },
      { id: 'board', label: 'Slide the board under', icon: 'bed', sec: 5, after: ['cpr'], early: 'Don’t wait for a board to start.', why: '<b>In a pause you have anyway.</b> Some beds go firm with the CPR lever. Follow your policy.' },
      { id: 'ecg', label: 'Get a 12-lead EKG', icon: 'pulse', sec: 0, trap: true, early: 'A 12-lead needs a beating heart. After the pulse is back.' },
      { id: 'fam', label: 'Phone the family', icon: 'fam', sec: 0, trap: true, early: 'Important, but someone else calls once hands are on the chest.' }
    ],
    done: '<b>In VF, survival drops when the first shock comes after 2 minutes.</b> Someone saw it start and pads are already on? Many protocols shock first. Pads and bag can happen side by side.'
  };

  /* ---------- 2) room ---------- */
  D.cbroom = {
    arrive: [
      { label: '1st', role: 'comp', text: '<b>Check, call, compress.</b> You don’t leave the chest to fetch anything.' },
      { label: '2nd', role: 'defib', text: '<b>Bring the cart and the defib.</b> Pads on, then help with the airway.' },
      { label: '3rd', role: 'meds', text: '<b>Bag, or IV and drugs.</b> And you are next on the chest at 2 minutes.' },
      { label: 'My patient', role: 'lead', text: '<b>Hand off the chest, then talk to the leader:</b> what happened, last drugs, last labs, code status.' }
    ],
    roles: [
      { id: 'air', label: 'Airway', icon: 'bagm', x: 50, y: 11, color: '#5f3dc4', stand: 'Head of the bed, headboard off', job: '100% oxygen, suction ready. No tube: 30 to 2. Tube in: <b>1 breath every 6 seconds</b>.', say: '“Chest is rising.” “End-tidal is 18.”' },
      { id: 'comp', label: 'Compressor', icon: 'press', x: 20, y: 38, color: '#c92a2a', stand: 'At the chest, on a step stool. The next one waits behind you.', job: '<b>Hard and fast.</b> Full recoil. Switch every 2 minutes, or sooner if you tire.', say: '“I’m getting tired, switch at the next check.”' },
      { id: 'defib', label: 'Defib', icon: 'bolt', x: 82, y: 32, color: '#8a5a00', stand: 'Across from the compressor, screen facing the leader', job: 'Pads, rhythm, charge, clear. <b>Look at everyone</b> before you press.', say: '“Charging, stay on the chest.” “Clear!” “Shock given.”' },
      { id: 'meds', label: 'IV + meds', icon: 'syringe', x: 80, y: 56, color: '#1565c0', stand: 'At the arm with the best IV, next to the cart', job: 'IV first; IO if you can’t get one fast. Flush after every push. <b>Label or announce every syringe.</b>', say: '“Epinephrine 1 milligram IV is in.”' },
      { id: 'lead', label: 'Leader', icon: 'lead', x: 50, y: 87, color: '#0b2545', stand: 'Foot of the bed, hands free, sees everything', job: 'Gives out jobs by name. Decides. Asks for ideas. Often a provider, until then <b>you</b>, per policy.', say: '“Ana, compressions. Ben, next. What are we missing?”' },
      { id: 'rec', label: 'Recorder', icon: 'clip', x: 82, y: 78, color: '#2b8a3e', stand: 'Next to the leader, one clock for all', job: 'Writes times, shocks, drugs. <b>Calls out what is due.</b>', say: '“Two minutes in 15 seconds.” “4 minutes since epi.”' },
      { id: 'run', label: 'Runner', icon: 'run', x: 20, y: 66, color: '#0e7c86', stand: 'At the door', job: 'Fetches: blood, ultrasound, warmer. Sends extra people out.', say: '“I’m going for the ultrasound, back in 2 minutes.”' },
      { id: 'fam', label: 'Family', icon: 'fam', x: 21, y: 86, color: '#a61e4d', stand: 'With the family, inside or just outside', job: 'One person only for them. Explains, stays, brings a chair.', say: '“His heart stopped. They are pumping it for him. I’m staying with you.”' }
    ]
  };
  D.cbloop = { rounds: [
    { lead: 'Give one of epi.', options: [
      { text: '“Epinephrine 1 milligram IV, now?”', ok: true, why: 'Drug, dose, route. You get a “yes”, you give it, you say <b>“it’s in”</b>. That closes the loop.' },
      { text: '“OK, I’m on it!”', why: 'Nobody knows what you heard.' },
      { text: 'Nod, give it, write it down', why: 'The leader can’t see your nod, and orders it twice.' }] },
    { lead: 'Somebody get another IV!', options: [
      { text: '“Someone is surely doing it”', why: '“Somebody” is nobody.' },
      { text: '“I’ll do it: left arm, 18 gauge”', ok: true, why: 'Take the job by name. Then: <b>“Left 18 is in.”</b>' },
      { text: '“We need more people in here”', why: 'More people without a job make it louder.' }] },
    { lead: 'Flat line. Amiodarone 300, please.', options: [
      { text: '“Amiodarone 300 IV, giving now”', why: 'A perfect read-back of the wrong drug is still the wrong drug.' },
      { text: 'Wait, and hope that someone else speaks', why: 'You may be the only one who heard it.' },
      { text: '“This is asystole. Do you want epi?”', ok: true, why: '<b>Say the fact, then ask.</b> Amiodarone is for VF or pulseless VT.' }] }
  ], done: 'Hear it, repeat it, do it, report it.' };

  /* ---------- 3) CPR lab ---------- */
  D.cblab = {
    presets: [
      { label: 'Tired rescuer', v: { rate: 96, depth: 4.2, lean: 45, off: 9, vent: 10 } },
      { label: 'Too fast', v: { rate: 142, depth: 4.4, lean: 5, off: 8, vent: 10 } },
      { label: 'Long pauses', v: { rate: 110, depth: 5.4, lean: 0, off: 48, vent: 10 } },
      { label: 'Bagging fast', v: { rate: 112, depth: 5.4, lean: 0, off: 8, vent: 28 } },
      { label: 'Good CPR', v: { rate: 110, depth: 5.5, lean: 0, off: 6, vent: 10 } }
    ],
    tips: {
      slow: '<b>Too slow.</b> 100 to 120 a minute.', fast: '<b>Too fast.</b> The heart has no time to fill. 100 to 120.',
      shallow: '<b>Too shallow.</b> At least 2 inches (5 cm). Tired? Switch now.', deep: '<b>Too deep.</b> Over 2.4 inches (6 cm) breaks more than it helps.',
      lean: '<b>Leaning.</b> Let the chest come all the way up, or no blood comes back.', off: '<b>Hands off too much.</b> Keep pauses few, and each one under 10 seconds.',
      bag: '<b>Too many breaths.</b> High chest pressure blocks blood coming back. One every 6 seconds.', few: '<b>Too few breaths.</b> One every 6 seconds with a tube in.',
      good: '<b>Good CPR.</b> Keep it, and switch every 2 minutes before it fades.'
    },
    note: '<b>Goals:</b> ETCO₂ at least 10, better 20 or more. Time on the chest at least 60%, more is better. Diastolic 30 or more is a European goal; US guidelines give no number. Teaching model, not a real patient.'
  };

  /* ---------- 4) safe shock ---------- */
  D.cbsafe = {
    spots: [
      { id: 'oxy', x: 43, y: 73, label: 'Oxygen away', bad: 'Oxygen is blowing over the chest. One spark can start a fire.', fix: 'Mask or open bag at least <b>3 feet (1 m)</b> away. On a closed ventilator circuit it may stay connected, per policy.' },
      { id: 'patch', x: 29, y: 32, label: 'Patch off', bad: 'There is a medicine patch under the pad.', fix: 'Gloves, peel it off, wipe, dry skin, fresh pad. Pacemaker lump? Pad <b>beside</b> it, not on it.' },
      { id: 'pads', x: 62, y: 57, label: 'Pads apart', bad: 'The pads are too close. The current would miss the heart.', fix: 'One below the <b>right collarbone</b>, one on the <b>left side</b> below the armpit. Press them flat.' },
      { id: 'sync', x: 88, y: 53, label: 'SYNC off', bad: 'SYNC is on. In VF the machine waits for a beat that never comes.', fix: 'No pulse = <b>SYNC off</b>. SYNC is for a fast rhythm <b>with</b> a pulse.' },
      { id: 'hand', x: 86, y: 85, label: 'Nobody touching', bad: 'Someone is holding the bed rail.', fix: 'Nobody touches patient, bed or IV pole. Only the compressor stays on, until “Clear”.' }
    ],
    steps: [
      { id: 'charge', label: 'Charge', icon: 'bolt', no: '', text: '<b>“Charging. Stay on the chest.”</b> Often 120–200 J, per device.' },
      { id: 'clear', label: 'Clear', icon: 'hand', no: 'Charge first, while compressions go on.', text: '<b>“Clear!”</b> Hands off. Look from head to toe. You too.' },
      { id: 'shock', label: 'Shock', icon: 'pads', no: 'Not before it is charged and everyone is clear.', text: '<b>“Shock given.”</b>' },
      { id: 'cpr', label: 'CPR on', icon: 'press', no: 'That is the last step here.', text: '<b>Hands back at once.</b> No pulse check, no staring at the screen. Next look in 2 minutes.' }
    ],
    note: 'Shock not needed after all? Say “disarming” and dump the charge.'
  };

  /* ---------- 5) simulator ---------- */
  D.cbrun = {
    note: 'The clock runs fast. An orange box means a time window is open. <b>Your job: call out what is due.</b>',
    scenarios: [
      { id: 'vf', label: 'Code 1', sub: 'Mr. K, 59', who: '<b>Mr. K, 59, admitted with chest pain.</b> Found without a pulse. IV works, tube is in.', epi: 'shock2', checks: [
        { r: 'vf', co2: 21, say: 'Shock 1. Hands back on. Now watch the cycle clock.' },
        { r: 'vf', co2: 20, say: 'Shock 2. New compressor. <b>Which drug opens now?</b>' },
        { r: 'vf', co2: 20, say: 'Shock 3. VF won’t go. <b>What is next?</b>' },
        { r: 'vf', co2: 21, say: 'Shock 4. Keep both clocks in view.' },
        { r: 'org', pulse: true, co2: 21, say: 'ETCO₂ jumped to 41 and there is a carotid pulse.' }],
        sum: '<b>VF:</b> shock, 2 minutes, shock, <b>epinephrine</b>, 2 minutes, shock, <b>amiodarone</b> (or lidocaine). European teams wait with epinephrine until shock 3. Follow your protocol.' },
      { id: 'pea', label: 'Code 2', sub: 'Ms. D, 47', who: '<b>Ms. D, 47, on a ventilator.</b> New subclavian line 20 minutes ago. BP vanished, then no pulse.', epi: 'now', checks: [
        { r: 'org', co2: 17, say: 'Beats on the screen, nothing under your fingers. <b>Which drug can’t wait?</b>' },
        { r: 'flat', co2: 16, say: 'New compressor. No shock for a flat line.' },
        { r: 'vf', co2: 20, say: 'The rhythm changed, so the plan changed. Shock 1.' },
        { r: 'org', pulse: true, co2: 22, say: 'ETCO₂ jumped to 41 and there is a femoral pulse.' }],
        ask: { at: 175, q: '<b>Leader: “What are we missing?”</b> New line on the left, no breath sounds on the left, she is hard to bag.', log: 'Chest decompressed on the left', options: [
          { text: '“Could it be a tension pneumothorax?”', ok: true, why: 'The team decompresses the chest. Air hisses out.' },
          { text: '“Could it be low potassium?”', why: 'That doesn’t silence one lung.' },
          { text: '“Could it be an opioid?”', why: 'That slows breathing. It doesn’t make her hard to bag.' }] },
        sum: '<b>Not shockable:</b> epinephrine as soon as possible, then every 3 to 5 minutes, and <b>hunt the cause</b>. Amiodarone had no place here.' }
    ]
  };

  /* ---------- 6) H's and T's ---------- */
  D.cbht = {
    items: [
      { id: 'vol', g: 'H', label: 'Hypovolemia', icon: 'blood', clue: 'bleeding, flat neck veins, fast narrow beats', nurse: 'fluid wide open per order, pressure on the bleed, call for blood', team: 'blood, surgery' },
      { id: 'hox', g: 'H', label: 'Hypoxia', icon: 'lungs', clue: 'SpO₂ fell first, then the heart slowed', nurse: '<b>open the airway, bag with 100%</b>, suction, check the tube', team: 'intubate' },
      { id: 'hyd', g: 'H', label: 'Hydrogen ions', icon: 'ph', clue: 'DKA, kidney failure, long shock: pH very low', nurse: 'good breaths, gas to the lab, bring the last ABG', team: 'treat the cause; bicarbonate only for some' },
      { id: 'kal', g: 'H', label: 'K⁺ high or low', icon: 'flask', clue: 'missed dialysis, wide QRS, tall T; or low K⁺ with torsades', nurse: 'bring the last K⁺, get calcium ready', team: 'high: calcium, insulin with dextrose. Low: K⁺ and magnesium' },
      { id: 'cold', g: 'H', label: 'Hypothermia', icon: 'snow', clue: 'found outside, core temperature under 86 °F (30 °C)', nurse: 'core temperature, wet clothes off, warm blankets and fluids', team: 'active warming, ECMO' },
      { id: 'pneu', g: 'T', label: 'Tension pneumo', icon: 'gauge', clue: 'new line or trauma, one quiet side, hard to bag', nurse: 'listen to both sides, <b>say it out loud</b>, bring the kit', team: 'needle, then chest tube' },
      { id: 'tamp', g: 'T', label: 'Tamponade', icon: 'heart', clue: 'heart surgery or chest trauma, full neck veins', nurse: 'say when drains stopped, get ultrasound', team: 'drain it, or open the chest' },
      { id: 'tox', g: 'T', label: 'Toxins', icon: 'warn', clue: 'wrong rate on a pump, empty pill bottle, opioid', nurse: '<b>check every running drip</b>, bring the bottles', team: 'antidote' },
      { id: 'pe', g: 'T', label: 'Clot: lungs', icon: 'clot', clue: 'swollen leg, long bed rest, sudden collapse', nurse: 'tell the story, last anticoagulant dose, bleeding risk', team: 'clot buster, ECMO, thrombectomy' },
      { id: 'mi', g: 'T', label: 'Clot: heart', icon: 'pulse', clue: 'chest pain before, then VF', nurse: 'keep the old EKG at hand, 12-lead after ROSC', team: 'cath lab' }
    ],
    cases: [
      { text: 'He missed two dialysis runs. QRS got wide, then no pulse.', a: 'kal', why: 'Tell the leader now: “Missed dialysis, potassium may be high. Calcium?”' },
      { text: 'She came back from surgery. The dressing and the sheet under her are soaked red.', a: 'vol', why: 'Press on it, open the fluids per order, ask for blood.' },
      { text: 'Day 1 after bypass. Chest tubes went from busy to nothing. Neck veins are full.', a: 'tamp', why: 'Blood is trapped around the heart. After heart surgery the chest gets reopened.' },
      { text: 'SpO₂ slid to 60% behind a mucus plug. The heart rate slid with it.', a: 'hox', why: 'You can fix this one: suction, bag, 100% oxygen.' },
      { text: 'First walk after a week in bed. He gasps, holds his chest, drops. One calf is swollen.', a: 'pe', why: 'Sudden collapse with a swollen leg: think lung clot.' }
    ]
  };

  /* ---------- 7) after ROSC ---------- */
  D.cbrosc = {
    intro: '<b>Mr. K has a pulse.</b> Tube in, 100% oxygen. Which four can’t wait?',
    tiles: [
      { label: 'SpO₂ on 100% oxygen', value: '100%, good trace', icon: 'lungs', act: true, text: 'Turn the oxygen down, per order, to hold <b>SpO₂ 90–98%</b>. Too much oxygen can hurt the brain. Until the trace is reliable, stay on 100%.' },
      { label: 'Heart rhythm', value: 'Sinus, 104', icon: 'pulse', text: 'Fast is expected now. Pads stay on: he can arrest again.' },
      { label: 'BP (MAP)', value: '84/46 (59)', icon: 'gauge', act: true, text: '<b>MAP at least 65.</b> Fluid or norepinephrine per order. A low BP now can cost him the brain you just saved.' },
      { label: 'ETCO₂', value: '38', icon: 'waves', text: 'Don’t bag fast. The blood gas goal is PaCO₂ 35–45.' },
      { label: 'Awake? Temp?', value: 'No response, 100.6 °F', icon: 'thermo', act: true, text: 'Not following commands: <b>temperature control</b> per order, 89.6–99.5 °F (32–37.5 °C) for at least 36 hours. Prevent fever. Watch for seizures.' },
      { label: 'Glucose', value: '148 mg/dL', icon: 'drop', text: 'Fine. Avoid under 70 and over 180.' },
      { label: '12-lead EKG', value: 'Not done yet', icon: 'list', act: true, text: 'Do it now, show it at once. ST elevation? <b>Cath lab.</b>' },
      { label: 'Tube', value: '23 cm, both sides rise', icon: 'bagm', text: 'Same mark as before the code. Secure it and get the chest X-ray.' }
    ],
    done: '<b>All four caught.</b> Next: find the cause, second IV, labs, family update, hand off with the code record. If he is moved, the defib and someone who can use it go with him.'
  };

  /* ---------- 8) special patients ---------- */
  D.points = { items: [
    { icon: 'heart', label: 'Just had heart surgery', sev: 'critical', text: 'Different order in many units: <b>up to 3 shocks in a row first</b> in VF, no routine full-dose epinephrine, chest reopened within 5 minutes. Call the surgeon. <a href="' + CS + '">Cardiac surgery page</a>' },
    { icon: 'baby', label: 'Pregnant', sev: 'severe', text: 'Belly at the navel or higher (about 20 weeks): one person <b>pushes the uterus to her left with both hands</b>, all the time. She stays flat. IV above the diaphragm. Call obstetrics at once: delivery by 5 minutes.' },
    { icon: 'pump', label: 'Has an LVAD', sev: 'severe', text: 'No pulse can be normal. <b>Look at the person:</b> color, skin, cap refill, MAP above 50, ETCO₂ above 20 with a tube. Poor? <b>Compress.</b> Someone else checks alarms, hum, driveline, power. <a href="' + HF + '">Heart failure page</a>' },
    { icon: 'clip', label: 'Has a DNR order', sev: 'info', text: 'Valid order: <b>no CPR</b>. All other care goes on: comfort, oxygen, treatment that fits the goals. Know the status at shift start. Not sure and no order in sight? <b>Start CPR</b> while someone checks. A slow, half-hearted code is never the answer.' }
  ] };

  /* ---------- 9) before / around ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'lungs', label: 'Breathing changes', when: 'often the first sign', sev: 'critical', signs: ['Rate under 8 or over 28', 'SpO₂ under 90% on more oxygen than before', 'Can’t finish a sentence'], do: ['<b>Call now.</b> Fast: sit up, oxygen. Slow or hard to wake: open the airway, bag, think opioid', '<b>Say:</b> “Rate is 34, it was 20 at noon. SpO₂ 87% on 6 liters. I need you here now.”'] },
    { icon: 'pulse', label: 'Pulse or BP out of range', when: 'or moving fast in one direction', sev: 'critical', signs: ['Heart rate under 40 or over 130', 'Systolic under 90'], do: ['Feel the pulse, repeat the BP by hand, pads nearby', '<b>Say:</b> “BP is 82 over 44, twice. He is gray and sweaty. Rapid response, please.”'] },
    { icon: 'brain', label: 'Suddenly not himself', when: 'new sleepiness or confusion', sev: 'severe', signs: ['Hard to wake, or newly restless', 'Family says “this isn’t him”'], do: ['Airway, glucose, SpO₂, last sedative dose', '<b>Say:</b> “He answered me at 2. Now he only opens his eyes to pain.”'] },
    { icon: 'eye', label: '“I don’t like how he looks”', when: 'worry counts', sev: 'severe', signs: ['Numbers still pass, but something is off'], do: ['<b>Call anyway.</b> Most teams list staff worry as a reason. Family may be able to call too', '<b>Say:</b> “I’m worried. I can’t name it yet. Please come and look.”'] }
  ] };
  D.around = { items: [
    { icon: 'cart', label: 'Check the cart', sev: 'info', text: 'Every day or shift, per policy: seal intact and number logged, <b>defib test passed and plugged in</b>, pads in date, oxygen tank full, suction works, board there. Real carts have failed with a dead battery and an empty tank.' },
    { icon: 'fam', label: 'Family in the room', sev: 'info', text: 'Offer it when you can. It helps many families later. <b>One staff member stays with them</b> and explains. They may leave at any time. Follow your policy.' },
    { icon: 'talk', label: 'Debrief', sev: 'normal', text: 'Five minutes, same shift: <b>What went well? What slowed us? What do we change?</b> A longer look at the data later. And ask each other: “Are you OK?”' },
    { icon: 'clip', label: 'Close the record', sev: 'normal', text: 'Times from <b>one clock</b>. Print the defib strips. Chart who was told and when. Replace the cart now, not tomorrow.' }
  ] };

  /* ---------- 10) case ---------- */
  D.case = {
    title: 'Mrs. R, 68, pneumonia',
    intro: 'Day 2 in the ICU, on high-flow oxygen. Full code. You are her nurse.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }],
    start: { hr: 128, sbp: 104, dbp: 62, spo2: 86, rr: 36 },
    steps: [
      { label: 'Early', cue: 'An hour ago: RR 24, SpO₂ 93%. Now she is sweaty and mumbles.', options: [
        { text: 'Raise the oxygen and recheck in 30 minutes', why: 'She is failing on a lot of oxygen already. She may not have 30 minutes.' },
        { text: 'Call for help now, stay, bag-mask ready', ok: true, why: 'Rate 36, new confusion: that is a call. Suction and airway cart in the room.' },
        { text: 'Give a little lorazepam so she can rest', why: 'This is not anxiety. A sedative can stop her breathing.' },
        { text: 'Finish charting so the team has a full picture', why: 'The team needs you at the bed, not the chart.' }] },
      { label: 'No pulse', cue: 'The heart rate falls: 60, 44, 38. She goes limp. Narrow beats on the screen, no carotid pulse.', vitals: { hr: 38, sbp: null, dbp: null, spo2: null, rr: null }, options: [
        { text: 'Atropine for the slow rate', why: 'No pulse means arrest, not bradycardia.' },
        { text: 'Shock her at 200 J', why: 'Organized beats without a pulse are PEA. Not shockable.' },
        { text: 'New EKG leads, then a second look', why: 'Your fingers gave the answer.' },
        { text: 'Code button, bed flat, compressions', ok: true, why: 'PEA. Treat the patient, not the screen.' }] },
      { label: 'Airway', cue: 'Two colleagues arrive. One takes the bag. The high-flow cannula still hisses in her nose.', options: [
        { text: 'Bag with 100% oxygen, 30 to 2', ok: true, why: 'Lack of oxygen stopped this heart. For her, good breaths are part of the cure.' },
        { text: 'Leave the high-flow on, it gives 100%', why: 'It blows oxygen but moves no breath.' },
        { text: 'Stop compressions until she is intubated', why: 'A bag works. The tube can wait, flow can’t.' },
        { text: 'Bag as fast as you can to catch up', why: 'Too many breaths block blood coming back to the heart.' }] },
      { label: 'Drug', cue: 'You take the IV. The leader says: “First drug, please.”', options: [
        { text: '“Amiodarone 300 milligrams IV, giving now”', why: 'For VF or pulseless VT only.' },
        { text: '“I’ll wait until the second shock for epi”', why: 'That is the VF path. PEA has no shock.' },
        { text: '“Epinephrine 1 milligram IV, giving now”', ok: true, why: 'As soon as possible in PEA. The recorder starts the 3-to-5-minute clock.' },
        { text: '“Epi is in, I gave it a while ago”', why: 'Nobody ordered or timed it. A wrong record is dangerous.' }] },
      { label: 'Back', cue: 'Third check: a strong pulse. She is intubated, FiO₂ 60%.', vitals: { hr: 112, sbp: 80, dbp: 44, spo2: 95, rr: 12 }, ask: 'What needs you first?', options: [
        { text: 'FiO₂ back up to 100% to be safe', why: 'SpO₂ 95% is inside 90–98%.' },
        { text: 'Pads off, so she can be washed', why: 'She can arrest again. Pads stay on.' },
        { text: 'Raise the MAP to 65 or more, per order', ok: true, why: 'MAP is 56. Norepinephrine or fluid per order, then a 12-lead.' },
        { text: 'Warm blankets, she feels cool', why: 'Not without a temperature and a plan. Fever would hurt her brain.' }], after: { hr: 104, sbp: 112, dbp: 64, spo2: 95, rr: 12 } }
    ],
    summary: '<b>Falling oxygen, then a slowing heart: a breathing arrest.</b> Call early, compress, bag well, epinephrine at once. Then: oxygen 90–98%, MAP 65 or more, 12-lead, temperature, family.'
  };

  /* ---------- 11) exam + quiz ---------- */
  var TP = {
    dys: 'Dysrhythmias', anox: 'Anoxic injury',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    fam: 'Provide patient and family-centered care',
    co2: 'capnography (ETCO2)', ttm: 'targeted temperature management', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', collab: 'Collaboration'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'heart', items: [{ text: TP.dys + ' (Cardiovascular)', href: DYS }, TP.anox + ' (Multisystem)', TP.collab + ' (Professional Caring)'] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.rhythm, TP.fam] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.co2, TP.meds, TP.ttm] }
    ],
    source: 'A supporting skill, not a numbered test-plan item: it covers teamwork and the first minutes of an arrest. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First action', plan: [TP.emerg], q: 'A nurse finds Mr. S unresponsive and gasping. There is no carotid pulse after 8 seconds. She has pressed the code button. What should she do next?',
      options: ['Apply oxygen by non-rebreather mask', 'Leave to bring the crash cart', 'Begin chest compressions', 'Feel for a femoral pulse'], answer: 2,
      why: 'Gasping is not breathing. Help is on its way, so hands go on the chest. Others bring the cart.' },
    { tag: 'CPR quality', plan: [TP.co2, TP.emerg], q: 'During CPR with a tube in place, ETCO₂ falls from 21 to 9 mmHg within one cycle. Depth looks less than before. What is the best first step?',
      options: ['Switch the compressor', 'Give sodium bicarbonate', 'Increase the breaths to 24 a minute', 'Stop to check for a pulse'], answer: 0,
      why: 'Falling ETCO₂ with shallow compressions points to a tired compressor. Fix the CPR first. More breaths would lower flow further.' },
    { tag: 'Drug timing', plan: [TP.meds, TP.rhythm], q: 'Ms. P is in asystole. CPR is running and the IV works. When should the first epinephrine be given?',
      options: ['After the second shock', 'After 3 to 5 minutes of CPR', 'Once she is intubated', 'As soon as possible'], answer: 3,
      why: 'Asystole and PEA have no shock to wait for, so epinephrine goes in as soon as possible, then every 3 to 5 minutes. “After the second shock” is the VF path.' },
    { tag: 'Refractory VF', plan: [TP.meds, TP.dys], q: 'VF continues after three shocks. Epinephrine 1 mg was given 2 minutes ago. Which drug should the medication nurse have ready now?',
      options: ['Epinephrine 1 mg IV', 'Amiodarone 300 mg IV', 'Adenosine 6 mg IV', 'Amiodarone 150 mg over 10 minutes'], answer: 1,
      why: 'After the 3rd shock: amiodarone 300 mg IV push, or lidocaine. Epinephrine is not due for at least another minute. 150 mg over 10 minutes is for VT with a pulse.' },
    { tag: 'Shock pause', plan: [TP.rhythm, TP.emerg], q: 'The rhythm is VF and the defibrillator is charging. What should the compressor do?',
      options: ['Step back until the shock has been given', 'Check the carotid pulse while it charges', 'Keep compressing until “Clear” is called', 'Give two breaths with the bag-mask'], answer: 2,
      why: 'Charging takes seconds that the heart needs flow. Hands come off only for “Clear” and the shock, then go straight back on.' },
    { tag: 'After the shock', plan: [TP.rhythm], q: 'A shock has just been delivered. The monitor shows organized beats. What comes next?',
      options: ['Compressions for 2 minutes, then a check', 'A pulse check for up to 10 seconds', 'A 12-lead EKG', 'A second shock to make it hold'], answer: 0,
      why: 'Right after a shock the heart rarely pumps well, even with a good-looking rhythm. Two minutes of CPR first, unless the patient clearly wakes up.' },
    { tag: 'Teamwork', plan: [TP.collab, TP.meds], q: 'The leader calls: “Push some epi.” Which answer closes the loop best?',
      options: ['“Epi, got it, I’m giving it now.”', '“Who is giving that? I’m on the IV.”', '“I’ll chart that it was given.”', '“Epinephrine 1 mg IV?” Then: “It’s in.”'], answer: 3,
      why: 'Name the drug, dose and route, wait for the yes, and report when it is done.' },
    { tag: 'After ROSC', plan: [TP.anox, TP.emerg], q: 'Ten minutes after ROSC, Mr. J is intubated and does not follow commands. SpO₂ 96%, BP 82/45 (MAP 57), temperature 98.2 °F, ETCO₂ 37. Which finding needs action first?',
      options: ['The oxygen saturation', 'The mean arterial pressure', 'The temperature', 'The ETCO₂'], answer: 1,
      why: 'MAP should be at least 65. The others are inside their goals for now; the temperature still needs a control plan because he is not following commands.' },
    { tag: 'Pregnancy', plan: [TP.emerg], q: 'Mrs. V, 30 weeks pregnant, is in arrest. Compressions are running. What should a free pair of hands do?',
      options: ['Tilt her whole body onto the left side', 'Place a fetal monitor on the abdomen', 'Raise the head of the bed to 30 degrees', 'Push the uterus to her left by hand'], answer: 3,
      why: 'Pushing the uterus aside frees the big vessels while she stays flat for good compressions. Tilting her weakens them, and fetal monitoring distracts from saving her.' },
    { type: 'sata', tag: 'Recorder', plan: [TP.collab, TP.emerg], q: 'You are the recorder. Which call-outs are correct? Select all that apply.',
      options: ['“Two minutes: rhythm check, switch compressors.”', '“90 seconds since epi, next dose is due.”', '“4 minutes since epi. Do you want another?”', '“Hands off for 9 seconds. Back on the chest!”', '“Asystole. Get ready to shock.”'], answer: [0, 2, 3],
      why: 'Epinephrine is due every 3 to 5 minutes, so 90 seconds is too soon. Asystole is not shocked. The recorder is the team’s clock, also for long pauses.' }
  ];

  D.refs = {
    list: [
      'Wigginton JG, et al. Part 9: adult advanced life support: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(16_suppl_2):S538-S577. doi:10.1161/CIR.0000000000001376',
      'Kleinman ME, Buick JE, Huber N, et al. Part 7: adult basic life support: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(16_suppl_2):S448-S478. doi:10.1161/CIR.0000000000001369',
      'Dezfulian C, Cabañas JG, Buckley JR, et al. Part 4: systems of care: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(16_suppl_2):S353-S384. PMC13003348.',
      'American Heart Association. 2025 guidelines for CPR and ECC: Part 3, ethics; Part 10, special circumstances; Part 11, post-cardiac arrest care; adult cardiac arrest, post-arrest care, pregnancy and LVAD algorithms.',
      'Ong JWS, Leong BS, Chia YW, et al. Singapore advanced cardiac life support guidelines 2026. Singapore Med J. 2026;67(7):414-426. PMC13515999.',
      'Soar J, Böttiger BW, Carli P, et al. European Resuscitation Council guidelines 2025: adult advanced life support. Resuscitation. 2025;215(suppl 1):110769. doi:10.1016/j.resuscitation.2025.110769',
      'Chan PS, Krumholz HM, Nichol G, et al. Delayed time to defibrillation after in-hospital cardiac arrest. N Engl J Med. 2008;358(1):9-17. doi:10.1056/NEJMoa0706467',
      'Andersen LW, Kim WY, Chase M, et al. The prevalence and significance of abnormal vital signs prior to in-hospital cardiac arrest. Resuscitation. 2016;98:112-117. PMC4715919.',
      'International Liaison Committee on Resuscitation. Firm surface for CPR: an updated systematic review (BLS 2510). 2024.',
      'Society of Thoracic Surgeons Task Force on Resuscitation After Cardiac Surgery. The Society of Thoracic Surgeons expert consensus for the resuscitation of patients who arrest after cardiac surgery. Ann Thorac Surg. 2017;103(3):1005-1020.',
      'Anesthesia Patient Safety Foundation. Reducing the risk of defibrillation fires. APSF Newsletter. 2009;24(3).',
      'Pennsylvania Patient Safety Authority. Clinical emergency: are you ready in any setting? Pa Patient Saf Advis. 2010;7(2):52-60.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the Singapore 2026 guideline, which builds on the 2025 American and European ones, was read in full text. The 2025 AHA chapters and algorithms and all other items were checked in search extracts only, not in full. The Hartjes book is listed as further reading and was not opened for this page. Sources differ: epinephrine in VF after shock 2 (AHA) or 3 (Europe); SpO₂ after ROSC 90–98% (AHA) or 94–98% (Europe, Singapore); older US pages say 92–98% (AHA 2020); depth from 5 cm (AHA) or 4 cm (Singapore). Rapid response limits differ between hospitals. Your resuscitation training and hospital policy come first.',
    disclaimer: 'For education only. It does not replace BLS or ACLS certification. Patients are fictional, the CPR lab and the code simulator are simplified models. Follow provider orders, your code policy and your device instructions.'
  };

  window.SHOCK_DATA = D;
})();
