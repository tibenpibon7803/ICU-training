/*
 * ICP monitoring and EVD care — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: redflags, case) + NgtUI ngtabs
 * (assets/skills/ngt.js) + IcpUI (assets/skills/icp.js). Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract or search summary only, [T] = common teaching or usual practice, no source opened.
 *  - Skull holds about 80% brain, 10% blood, 10% CSF: [T]. Fixed box, CSF and blood move out first, then steep rise: StatPearls NBK482119 [S].
 *    The curve and its ICP values (8 to about 60) are a teaching drawing made in icp.js (boxAt), not patient data.
 *  - Normal adult ICP 7-15 mmHg lying down: StatPearls [S].
 *  - Treat ICP over 22; CPP goal 60-70; do not push CPP above 70 with fluids and pressors (lung injury risk): Brain Trauma Foundation 4th edition
 *    (Carney 2017) [S]; the 22 and the minimum of 60 are repeated in SIBICC (Hawryluk 2019) [F]. No newer adult edition found, search December 2026 [S].
 *    ICP over 22 and CPP are separate targets, so the calculator warns on ICP over 22 even when CPP is 60 or more. "5 minutes" before treating: same wording as the red flag below [T]; the order decides.
 *    Drain clamping studies and nursing guidance use ICP under 20: Vieira 2022 [F].
 *  - CPP and the arterial line: level at the ear (tragus) for CPP; heart level reads about 10-13 mmHg higher at HOB 30; heart level still common
 *    in practice (62% of centers in a European survey, tragus 10%): reviews and commentaries, PMC6428362, PMC10959835 [S].
 *  - Parenchymal probe: cannot drain, cannot be re-zeroed in place, can drift, lower infection risk: reviews, PMC7241587, PMC7201553 [S].
 *  - PbtO2 under 20 mmHg = low: SIBICC oxygen paper (Chesnut 2020) [S]. BOOST-3 trial: no results found, December 2026 [S].
 *  - EVD (all Vieira 2022, a nursing guideline built from a review and an expert panel) [F]: zero at the external ear canal = foramen of Monro; chamber usually ordered
 *    10-20 cmH2O above it; opens only when ICP is above that height; check level with every change of bed height and at least once a shift; an open
 *    drain may not show a true ICP, so close it briefly every hour until P1 P2 P3 appear; keep closed as short as possible; keep watching ICP when closed; closing planned for procedures, transport,
 *    repositioning, bath; wrong level = high ICP, collapsed ventricles, subdural; overdrainage = aneurysm rebleed, subdural, herniation; no or little drainage: kinks,
 *    blockage, briefly lower the system to look for dripping; sample from the port closest to the patient, sterile, not routine, not from the bag; clear film dressing
 *    weekly or sooner; look at the dressing every 6 h; drug into the drain (tPA, antibiotic): closed 1 h if ICP allows; no clear winner between slow and
 *    fast weaning; early mobility is feasible in stable patients.
 *    Close before moving, zero again, then open: also NHSGGC children's EVD guideline [S]. Re-level before opening after a head move is applied in the level lab, move, five and case.
 *    Closing time before a true reading differs: 5 minutes suggested in one study of 107 patients [S].
 *  - 1 mmHg = 1.36 cmH2O: physics. 10 cmH2O = 7.4 mmHg; 22 mmHg = 30 cmH2O (computed).
 *  - CSF made: 450-700 mL/day (Vieira) [F], about 500 mL/day = 20.8 mL/h (StatPearls NBK519007) [S].
 *  - Hourly limits: patient specific, in the order. Numbers in use: usual 10-15 mL/h, call at 30 mL/h or +10 mL over the last hour (Scottish guide);
 *    over 15-20 mL/h suggests overdrainage (IBCC) [S]. The page uses 20 as an example order.
 *  - Wave slider limits 24 and 40: computed from beat() in icp.js, where P2 passes P1 at 31 of 100 (ICP on the slider 15); teaching drawing, not patient data.
 *  - P1 over P2 over P3 normal, P2 over P1 = less room; plateau (Lundberg A) waves to 50 mmHg or more for 5-20 min: Hawthorne & Piper 2014; Kirkman & Smith-type reviews [S].
 *  - Yellow CSF: from about 2-12 h after a bleed, also high protein, jaundice: StatPearls NBK526048 and others [S]. Pink or red = blood, cloudy = maybe infection: hospital leaflets [S].
 *  - High ICP: drain CSF, mannitol 0.25-1 g/kg bolus, hypertonic saline bolus, PaCO2 35-38, limits Na 155 and osmolality 320: SIBICC tier 1 poster [S], structure and "same limits for both" [F].
 *    Fever = over 38 C; PaCO2 32-35 only as tier 2; never routinely under 30: SIBICC [F]. Page target 35-40 = usual normal range [T].
 *    Osmolar gap preferred over the osmolality number for kidney risk with mannitol, no agreed cut-off; hypertonic saline suggested over mannitol in brain trauma: Neurocritical Care Society 2020 (Cook) [S].
 *    Mannitol: filter set, look for crystals, not in the same line as blood: product label [S]. Foley, replace volume [T].
 *    3% saline bolus through a good peripheral IV: 8 of 216 boluses (3.7%) had a problem, usual bolus 250 mL (2024) [S]; same wording as the SIADH lesson. 23.4%: central line only [S].
 *    Hyperventilation in herniation: short, under 2 h, PaCO2 30-35 (ENLS 5) or 32-35 (ENLS 6) [S].
 *    HOB 30, head midline, loose collar and tube ties: same as the Neuro check page (HOB 30-45 and midline: Viarasilpa 2024, read for that page).
 *  - Infection signs: new or worse mental status, new fever; cell count can be normal; culture is the key test; no long antibiotic cover for the drain: IDSA 2017 (Tunkel) [S]. CSF leak
 *    strongly linked with infection: cohort studies [S].
 *  - Clamp trial: ICP under 20, stable exam, no bigger ventricles on CT, about 24 h; other studies stop at over 25 for over 5 minutes [S]. Ask about heparin timing before removal: IBCC [S].
 *  - Lumbar drain: 5-10 mL/h (2026 review), up to 10-20 in nursing articles [S]; level point per order [T]; no lumbar drain with a mass or a block [S] (LP contraindication lists).
 *  - tPA in the drain: 1 mg every 8 h, up to 12 doses in the CLEAR III trial; no clear gain in function; cleared blood faster (Hanley 2017) [S].
 *  - Not flushing toward the brain, order of first checks, wording of calls: usual practice [T]; the page says "per policy".
 *
 * PATIENTS (fictional). Level lab: he, true ICP 12. Case: Mr. V, 38, he. MAP = DBP + (SBP - DBP) / 3, rounded; CPP = MAP - ICP (checked by script):
 *   112/62 = 79, ICP 12, CPP 67 | 114/62 = 79, ICP 21, CPP 58 | 114/62, ICP 13, CPP 66 | 116/64 = 81, ICP 29, CPP 52 | 116/64, ICP 19, CPP 62 | 178/70 = 106, ICP 34, CPP 72 | 124/66 = 85, ICP 18, CPP 67.
 */
(function () {
  'use strict';
  var D = {}, I = window.IcpUI || {}, NC = 'neuro-check.html', HY = '../neurological/hydrocephalus.html';
  function wave(s) { return I.waveFig ? I.waveFig(s) : ''; }
  function say(t) { return '<b>Say:</b> “' + t + '”'; }

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: ICP and EVD care' }],
    end: 'Done with the drain?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Neuro check in 5 steps', href: NC, icon: 'eye' },
      { label: 'Related: Hydrocephalus', href: HY, icon: 'brain' }
    ]
  };
  D.page = {
    title: 'ICP monitoring and EVD care',
    lead: 'A brain in a closed box, and a drain you must keep level. Read it, protect it, act fast.',
    eyebrow: 'Nursing skills · Neurological',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#2b3f82', '#4aa3e0'],
    chips: ['ICP over 22: treat', 'CPP 60–70', 'Zero at the ear', 'Close it before you move'],
    sections: [
      { id: 'box', nav: 'The box', title: 'The closed box', components: ['ngtabs@boxTabs', 'icbox', 'iccpp'] },
      { id: 'monitors', nav: 'Monitors', title: 'Three ways to look inside', components: ['icmon'] },
      { id: 'level', nav: 'Level it', title: 'Level lab', sub: 'Drag the rack. Move the bed. Watch the drain.', components: ['iclevel', 'icunit'] },
      { id: 'stop', nav: 'Open or closed', title: 'Open or closed?', components: ['ngtabs@stopTabs', 'icstop', 'icorder@move'] },
      { id: 'wave', nav: 'Waveform', title: 'Read the wave', components: ['icwave'] },
      { id: 'csf', nav: 'The CSF', title: 'Read the CSF', components: ['ngtabs@csfTabs', 'iccsf', 'icout', 'icorder@dry'] },
      { id: 'high', nav: 'High ICP', title: 'High ICP: first 5 minutes', components: ['ngtabs@highTabs', 'icorder@five', 'icpick@tiers', 'icpick@osmo'] },
      { id: 'care', nav: 'Daily care', title: 'Keep it clean, get it out', components: ['icpick@care'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'], links: [{ label: 'Pupils, GCS and Cushing triad: Neuro check', href: NC, ghost: true }] },
      { id: 'case', nav: 'Mini case', title: 'One shift, one drain', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.boxTabs = { tabs: [{ label: 'The box', icon: 'brain', show: ['icbox'] }, { label: 'CPP calculator', icon: 'gauge', show: ['iccpp'] }] };
  D.stopTabs = { tabs: [{ label: 'The stopcock', icon: 'icclamp', show: ['icstop'] }, { label: 'Moving him', icon: 'bed', show: ['icorder@move'] }] };
  D.csfTabs = { tabs: [{ label: 'Color', icon: 'eye', show: ['iccsf'] }, { label: 'Amount', icon: 'icdrain', show: ['icout'] }, { label: 'It stopped', icon: 'icban', show: ['icorder@dry'] }] };
  D.highTabs = { tabs: [{ label: 'In order', icon: 'list', show: ['icorder@five'] }, { label: 'Step up', icon: 'gauge', show: ['icpick@tiers'] }, { label: 'Salt or mannitol', icon: 'syringe', show: ['icpick@osmo'] }] };

  /* ---------- 1) box + CPP ---------- */
  D.icbox = {
    map: 80,
    zones: [
      { max: 15, sev: 'normal', text: '<b>Still coping.</b> CSF and blood move out to make room. The number looks normal, but the space is being used up.' },
      { max: 22, sev: 'moderate', text: '<b>Out of room.</b> From here a little more swelling, a cough or a flat bed can send ICP up fast.' },
      { max: 40, sev: 'severe', text: '<b>Over 22 and staying there: treat.</b> CPP is falling. The brain gets less blood.' },
      { sev: 'critical', text: '<b>The brain is being pushed down.</b> Herniation risk: pupil, breathing, slow pulse. This is an emergency.' }
    ],
    note: 'Normal ICP lying down is about 7–15 mmHg. The curve is a teaching drawing.'
  };
  D.iccpp = {
    map: 80, icp: 15,
    zones: [
      { max: 49, sev: 'critical', text: '<b>Under 50: the brain is starving.</b> Call now. Lower the ICP, raise the MAP, or both, per order.' },
      { max: 59, sev: 'severe', text: '<b>Under 60: too low.</b> Check ICP, MAP and both levels, then call.' },
      { max: 70, sev: 'normal', text: '<b>In the usual goal, 60–70.</b> Your patient’s order may differ.' },
      { sev: 'info', text: '<b>Over 70.</b> Fine if he does it himself. Pushing it there with fluids and pressors can harm the lungs, so ask for the goal.' }
    ],
    high: { over: 22, sev: 'severe', text: '<b>CPP looks fine, but ICP is over 22.</b> A good CPP does not cancel a high ICP. Check the wave and the patient now. Still high after 5 minutes, or he looks worse: start the high-ICP steps and call.' },
    ear: {
      off: '<b>The heart level flatters the CPP.</b> With the head at 30°, MAP at the brain is about 10–13 lower, so real CPP may be near {lo} to {hi}.',
      on: '<b>Same level for both numbers.</b> Now MAP and ICP are measured at the brain.'
    },
    note: 'Sources and hospitals differ: many experts say ear level for CPP, many units still use the heart. Follow your policy, write down which one, and never switch in silence.'
  };

  /* ---------- 2) monitors ---------- */
  D.icmon = {
    items: [
      { id: 'evd', label: 'EVD', rows: [['check', 'Can', 'read ICP <b>and drain CSF</b>. You can zero it again any time.'], ['icban', 'Can’t', 'give a true ICP while it is open and draining.'], ['warn', 'Watch', 'infection, bleeding, blockage, wrong level.']] },
      { id: 'bolt', label: 'Bolt', rows: [['check', 'Can', 'read ICP all the time from a thin probe in the brain. No leveling.'], ['icban', 'Can’t', '<b>drain CSF</b>, or be zeroed again once it is in. It can drift.'], ['warn', 'Watch', 'a number that doesn’t fit the patient. Fragile cable. Less infection than an EVD.']] },
      { id: 'o2', label: 'Brain O₂', rows: [['check', 'Can', 'show oxygen in one small spot (PbtO₂). <b>Under 20 mmHg = low.</b>'], ['icban', 'Can’t', 'speak for the whole brain, or drain.'], ['warn', 'Low?', 'check SpO₂, CO₂, Hgb, MAP/CPP, ICP and the probe. Then call.']] }
    ],
    note: 'Tap a device in the picture or a button.'
  };

  /* ---------- 3) level ---------- */
  D.iclevel = {
    icp: 12, orders: [5, 10, 15], order: 1, hob: [0, 15, 30, 45], start: 2,
    note: '<b>Zero = the ear canal (tragus)</b>, the outside mark for the foramen of Monro. Use a laser or a carpenter’s level, not your eye. Check after <b>every</b> move and at least once a shift. On his side? Ask your policy which point to use.'
  };
  D.icunit = { start: 10, text: '<b>Read the unit in the order.</b> “10 cmH₂O” is only about 7 mmHg. The chamber has two scales: use the right side.' };

  /* ---------- 4) stopcock ---------- */
  D.icstop = {
    modes: [
      { id: 'drain', label: 'Drain', icp: 'Don’t trust it', sev: 'moderate', text: '<b>Open to the chamber.</b> CSF runs off, so the number on the screen is not a true ICP.' },
      { id: 'read', label: 'Read', icp: 'ICP 14', sev: 'normal', text: '<b>Off to the chamber, for a moment.</b> Wait for a clear P1, P2, P3, write the number, <b>open it again</b>.' },
      { id: 'clamp', label: 'Closed', icp: 'No ICP', sev: 'severe', text: '<b>Off to the patient.</b> No drain and no reading. Keep it short. If you can, choose a position that still shows ICP.' },
      { id: 'zero', label: 'Zero', icp: '0', sev: 'info', text: '<b>Off to the patient, open to air.</b> Sterile cap ready. Press Zero, wait for 0, close, open to him again.' }
    ],
    chipsTitle: 'Close it, briefly, for:',
    chips: ['Turning', 'Bed up or down', 'Sitting up', 'Suctioning*', 'Transport*', 'Bath'],
    note: 'In this drawing the handle points to the <b>closed</b> side. Brands differ: learn yours. *Policies differ, and a closed drain can let ICP climb. If ICP rises while it is closed, open it and call.'
  };
  D.move = {
    title: 'Pull him up in bed', intro: 'The drain is open. ICP was 12 at the last check.',
    items: [
      { id: 'look', text: 'Check ICP and how he looks', after: [], early: '', why: 'If ICP is already high, ask before you close the drain.' },
      { id: 'close', text: 'Close the drain', after: ['look'], early: 'First know the ICP. Closing a drain on a tight brain is risky.', why: 'Now nothing can pour out or run back.' },
      { id: 'move', text: 'Move him, tubing in one hand', after: ['close'], early: 'The drain is still open. A 10 cm drop can empty the ventricles.', why: 'Watch the tubing. A pulled drain is an emergency.' },
      { id: 'level', text: 'Put the zero back at the ear', after: ['move'], early: 'Level last: his ear is about to move.', why: 'New head height, new zero.' },
      { id: 'open', text: 'Open the drain', after: ['level'], early: 'Not before he is moved and level.', why: 'This is the step people forget.' },
      { id: 'see', text: 'See it drip or swing, chart it', after: ['open'], early: 'Nothing to see yet: the drain is still closed.', why: 'Done. Tell the next nurse it is open.' }
    ],
    done: '<b>Look, close, move, level, open, look again.</b> Same order for X-ray, turning and transport.'
  };

  /* ---------- 5) waveform ---------- */
  D.icwave = {
    modes: [{ id: 'live', label: 'Slide it' }, { id: 'damp', label: 'Damped' }, { id: 'flat', label: 'Flat' }, { id: 'plateau', label: 'Plateau' }],
    live: [
      { max: 24, sev: 'normal', text: '<b>Stairs going down: P1, P2, P3.</b> The brain still has room.', do: 'compare it with last hour. The shape can warn you before the number.' },
      { max: 40, sev: 'moderate', text: '<b>P2 has caught up with P1.</b> The room is running out, even if ICP looks fair.', do: 'group less care together, fix the position, look at the patient, tell the team.' },
      { sev: 'severe', text: '<b>P2 is taller than P1.</b> A stiff brain. Small things push ICP up a lot.', do: 'neuro check now, head midline, call. Rest between turning, suction and bath.' }
    ],
    damp: { sev: 'moderate', text: '<b>Low, round, no peaks.</b> Air, clot, a kink, a loose joint, or a slack ventricle around the tip.', do: 'patient first, then level, stopcocks, kinks, air. The number may be false. Call if it stays.' },
    flat: { sev: 'severe', text: '<b>No wave = no ICP reading.</b> A “good” number with a flat line means nothing.', do: 'neuro check, stopcock, cable, then call. After skull bone is removed, a small wave is expected.' },
    plateau: { sev: 'critical', text: '<b>Lundberg A waves:</b> ICP jumps to 50 or more and stays 5–20 minutes. The brain has no reserve left.', do: 'emergency. Call, open the drain per order, start the high-ICP steps. Don’t wait for it to pass.' }
  };

  /* ---------- 6) CSF ---------- */
  D.iccsf = {
    start: 0,
    items: [
      { id: 'clear', label: 'Clear', name: 'Clear like water', sev: 'normal', rows: [['check', 'Means', 'normal.'], ['hand', 'You do', 'chart color, amount and chamber height every hour.', 'do']] },
      { id: 'pink', label: 'Pink', name: 'Pink, light blood', sev: 'mild', rows: [['eye', 'Means', 'common after a brain bleed or fresh surgery. It should get <b>lighter</b> day by day.'], ['hand', 'You do', 'compare with the last nurse, at the bedside, together.', 'do']] },
      { id: 'red', label: 'Bright red', name: 'Bright red and new', sev: 'critical', rows: [['warn', 'Means', '<b>new bleeding</b> until proven otherwise: aneurysm, tract or clot.'], ['phone', 'You do', 'neuro check, BP, <b>call now</b>, get ready for CT. Don’t change the drain without an order.', 'do']] },
      { id: 'cloud', label: 'Cloudy', name: 'Cloudy or with flakes', sev: 'severe', rows: [['icgerm', 'Means', 'think <b>infection</b>: ventriculitis.'], ['phone', 'You do', 'temperature, neuro check, call. Expect a sterile sample, then antibiotics.', 'do']] },
      { id: 'yellow', label: 'Yellow', name: 'Yellow: xanthochromia', sev: 'moderate', rows: [['clock', 'Means', '<b>old blood</b> breaking down, hours or more after a bleed. Also high protein or jaundice.'], ['hand', 'You do', 'expected after a brain bleed. New and unexplained? Tell the team.', 'do']] },
      { id: 'none', label: 'Nothing', name: 'Nothing is dripping', sev: 'severe', rows: [['icban', 'Means', 'closed, too high, kinked, blocked. Or ICP is simply below the ordered height.'], ['hand', 'You do', 'go to “It stopped”. <b>Look at him first.</b>', 'do']] }
    ]
  };
  D.icout = {
    start: 10,
    zones: [
      { max: 0, sev: 'severe', text: '<b>Zero.</b> Look at the patient, then trace the line. Was it 10 last hour? Then something changed.' },
      { max: 4, sev: 'moderate', text: '<b>A trickle.</b> May be fine if ICP is low. Check the level and compare with the last hours.' },
      { max: 20, sev: 'normal', text: '<b>A common range.</b> The body makes about 20 mL an hour. The limit in <b>your order</b> is the one that counts.' },
      { sev: 'critical', text: '<b>Over the limit in this example order.</b> Check the level at once: is it too low? Close it if policy allows, neuro check, call.' }
    ],
    note: 'No single limit exists. Units use limits from about 10 to 30 mL/h. No number in the order? Ask for one. <b>Never change the chamber height on your own</b> to hit a number.'
  };
  D.dry = {
    title: 'It was dripping. Now it isn’t.', intro: 'Patient first, then from his head to the bag.',
    items: [
      { id: 'pt', text: 'Wake him, check pupils', after: [], early: '', why: 'Sleepier or a new pupil: call now, troubleshoot with help.' },
      { id: 'cl', text: 'Trace every clamp and stopcock', after: ['pt'], early: 'Check the patient before the plastic.', why: 'A forgotten clamp is the easy fix.' },
      { id: 'lv', text: 'Check the zero and the chamber', after: ['pt', 'cl'], early: 'First the patient, then the clamps.', why: 'Too high = no drainage.' },
      { id: 'ki', text: 'Look for kinks, clots, air, wet vent filter', after: ['pt', 'cl', 'lv'], early: 'Clamps and level are quicker to rule out.', why: 'Start at the dressing, end at the bag. Also look for a leak.' },
      { id: 'dr', text: 'Lower the chamber for a few seconds', after: ['pt', 'cl', 'lv', 'ki'], early: 'Only after the simple causes. This test drains CSF.', why: 'Drips? The tube is open: put it straight back. Only if your policy allows it.' },
      { id: 'ca', text: 'Still dry: call neurosurgery', after: ['pt', 'cl', 'lv', 'ki', 'dr'], early: 'If he looks worse, call at once. If he is stable, run the quick checks first.', why: 'Flushing or changing it is their job.' }
    ],
    done: '<b>Never flush toward the brain</b> unless you are trained and it is ordered. It can push a clot, germs or pressure in.'
  };

  /* ---------- 7) high ICP ---------- */
  D.five = {
    title: 'ICP 28 for 5 minutes', intro: 'You closed the drain to read: good wave, level is right. The order says: drain for ICP over 22.',
    items: [
      { id: 'see', text: 'Look: airway, SpO₂, pupils', after: [], early: '', why: 'Low oxygen and high CO₂ swell brain vessels.' },
      { id: 'pos', text: 'Head midline, HOB 30°, neck free', after: ['see'], early: 'Look at him first. It takes seconds.', why: 'Loose collar and tube ties let the veins empty. Spine injury: tilt the whole bed.' },
      { id: 'dra', text: 'Drain CSF as ordered', after: ['see', 'pos'], early: 'Position first: free, fast, no order needed.', why: 'His head moved, so level the zero first, then open. Works in minutes.' },
      { id: 'cal', text: 'Treat pain, agitation, fever', after: ['see', 'pos', 'dra'], early: 'Good idea, but the drain works faster.', why: 'Coughing, fighting the ventilator, shivering and fever over 38 °C all push ICP up.' },
      { id: 'osm', text: 'Still high: call, osmotic drug per order', after: ['see', 'pos', 'dra', 'cal'], early: 'First the quick things. If he is herniating, call and do it all at once.', why: 'Mannitol or hypertonic saline. Ask about CT.' }
    ],
    done: '<b>See, straighten, drain, calm, call.</b> A new blown pupil changes the rules: call first, everything together.'
  };
  D.tiers = {
    cols: 2, start: 0,
    items: [
      { label: 'Always', icon: 'bed', sev: 'normal', rows: [['bed', 'Position', 'HOB 30°, head midline, collar and ties loose.'], ['lungs', 'Air', 'SpO₂ at goal. CO₂ 35–40 (one expert plan uses 35–38).'], ['thermo', 'Quiet', 'no fever, pain treated, stools soft, no seizure missed. Suction short.']] },
      { label: 'First', icon: 'icdrain', sev: 'moderate', rows: [['icdrain', 'Drain', 'CSF off, per order.'], ['pill', 'Deeper', 'more sedation and pain relief, per order.'], ['syringe', 'Osmotic', 'mannitol or hypertonic saline bolus.']] },
      { label: 'Next', icon: 'gauge', sev: 'severe', rows: [['icscan', 'Ask', '<b>why?</b> New bleed? CT again.'], ['lungs', 'Team choice', 'paralytic trial, CO₂ 32–35 if ordered.'], ['scalpel', 'Last', 'surgery to open the skull, deep coma drugs, cooling.']] },
      { label: 'Herniating', icon: 'warn', sev: 'critical', rows: [['eye', 'See', 'one big pupil, posturing, <b>Cushing: BP up, pulse down, odd breathing.</b> <a href="' + NC + '">Check it</a>'], ['phone', 'Do', 'rapid response, airway, osmotic drug, CT or surgery.'], ['lungs', 'Fast breaths', '<b>a short bridge only:</b> CO₂ about 30–35 per order until the next step works. Too low cuts blood flow.']] }
    ],
    note: 'Steps are in the order most plans use. Your team may skip one.'
  };
  D.osmo = {
    cols: 2, start: 0,
    items: [
      { label: 'Mannitol', icon: 'syringe', sev: 'info', rows: [['syringe', 'Usual', '<b>0.25–1 g/kg IV</b> bolus, per order.'], ['eye', 'Before', '<b>filter</b> on the line, bag clear of crystals. Not with blood. Foley in.'], ['drop', 'After', 'big urine: BP and volume fall. Watch Na⁺, K⁺, kidneys.'], ['icban', 'Ask first', 'low BP, kidney failure, <b>osmolality over 320</b> or a rising osmolar gap.', 'nv']] },
      { label: 'Hypertonic saline', icon: 'flask', sev: 'info', rows: [['syringe', 'Usual', '3% bolus, often 250 mL, per order. <b>High alert:</b> pump, double check.'], ['check', 'Line', '3% bolus: a good peripheral IV is fine. <b>23.4%: central line only.</b>'], ['drop', 'After', 'holds the BP up better. Na⁺ often, IV site, lungs.'], ['icban', 'Ask first', '<b>Na⁺ over 155</b>, heart failure, long-standing low Na⁺.', 'nv']] }
    ],
    note: 'Both limits come from one expert plan. For mannitol, another guideline trusts the osmolar gap more than the 320, but gives no cut-off. In brain trauma it leans to hypertonic saline.'
  };

  /* ---------- 8) daily care ---------- */
  D.care = {
    cols: 3, start: 0,
    items: [
      { label: 'Infection', icon: 'icgerm', sev: 'severe', rows: [['hand', 'Hands off', 'open the system as little as you can. Sterile every time.'], ['bandage', 'Dressing', 'look at least every shift. Wet = leak = <b>call</b>. Clear film: weekly or sooner, per policy.'], ['thermo', 'Suspect it', 'fever, <b>sleepier</b>, new headache, stiff neck, cloudy CSF. Early on the cell count can look normal.', 'nv']] },
      { label: 'Sampling', icon: 'flask', sev: 'info', rows: [['list', 'When', 'only when ordered. No routine samples.'], ['flask', 'How', 'trained staff, sterile, port <b>closest to the patient</b>, slowly. Never from the bag.'], ['check', 'After', 'drain open again, level right, volume charted.', 'do']] },
      { label: 'Weaning', icon: 'clock', sev: 'info', rows: [['icclamp', 'Test', 'chamber raised over days, or closed at once. Neither is proven better.'], ['eye', 'About 24 h', 'ICP, neuro checks, then often a CT.'], ['phone', 'Call', 'ICP over the limit in the order, headache, vomiting, <b>sleepier</b>, leak. Ask first: “May I open it?”', 'nv']] },
      { label: 'Removal', icon: 'icout', sev: 'info', rows: [['list', 'Before', 'ask about heparin, platelets, INR. A trained provider pulls it.'], ['drop', 'After', 'clear fluid from the hole = <b>CSF leak: call</b>. Don’t just add gauze.'], ['eye', 'Watch', 'neuro checks as ordered. Bleeding or hydrocephalus can still come.', 'do']] },
      { label: 'Lumbar drain', icon: 'icspine', sev: 'moderate', rows: [['ruler', 'Different', 'sits in the low back. Zero point per order: ear, shoulder or site. <b>Ask.</b>'], ['icdrain', 'Drain', 'often 5–10 mL/h, then closed. Sitting up with it open = far too much.'], ['icban', 'Danger', 'a mass or a blocked CSF path: it can pull the brain down. Check legs too: strength, feeling.', 'nv']] },
      { label: 'tPA in the drain', icon: 'syringe', sev: 'moderate', rows: [['user', 'Who', 'neurosurgery or trained staff. Clears clot; it did not clearly improve recovery in a big trial.'], ['clock', 'Then', 'closed about <b>1 hour</b> so it can work. Stay close.'], ['phone', 'Stop waiting', 'ICP up, sleepier, new pupil: open per order and call. Bright red: call.', 'nv']] }
    ]
  };

  /* ---------- 9) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'You say and do' }, items: [
    { icon: 'warn', label: 'ICP over 22 for 5 minutes', when: 'or the limit in your order', sev: 'critical', signs: ['Good wave, right level', 'Often P2 over P1, CPP under 60'], do: [say('ICP is 28 for 5 minutes, read with the drain closed. CPP 52. Head is up, drain is open again. I need the next step.'), 'High-ICP steps while you wait'] },
    { icon: 'eye', label: 'One big pupil, slow pulse', when: 'herniation', sev: 'critical', signs: ['New unequal pupil or posturing', 'BP up, heart rate down, odd breathing'], do: [say('His right pupil is 6 and fixed. I think he is herniating.'), 'Rapid response, airway, osmotic drug per order. <b>Don’t treat the BP alone</b>'] },
    { icon: 'icdrain', label: 'Too much, too fast', when: 'chamber fell or bed went up', sev: 'critical', signs: ['Chamber fills in minutes', 'Headache, sleepy, vomiting'], do: ['<b>Close it. Level it.</b> Neuro check', say('He lost 40 mL in minutes. The drain was too low. It is closed now.')] },
    { icon: 'icout', label: 'Drain pulled out', when: 'or the tubing came apart', sev: 'critical', signs: ['Clear fluid on pillow or floor'], do: ['<b>Out:</b> sterile gauze on the hole, call', '<b>Apart:</b> clamp close to the patient, cover the end sterile, call. Don’t reconnect it'] },
    { icon: 'drop', label: 'Bright red CSF', when: 'was clear or pink before', sev: 'critical', signs: ['Color change within an hour', 'New headache, BP jump'], do: [say('The CSF turned bright red at 02:10. GCS went from 14 to 11.'), 'Neuro check, BP goal, CT ready'] },
    { icon: 'thermo', label: 'Fever and cloudy CSF', when: 'any drain day', sev: 'severe', signs: ['Over 38 °C, sleepier, stiff neck', 'Wet or red site'], do: ['Call. Sterile CSF sample per order', 'Antibiotics on time'] }
  ] };

  /* ---------- 10) case ---------- */
  D.case = {
    title: 'Mr. V, 38, severe head injury',
    intro: 'Ventilator, EVD. <b>Order: open at 10 cmH₂O above the ear. Close each hour to read ICP. Call for ICP over 22 or CPP under 60.</b> Arterial line is leveled at the ear. He usually drains 10 to 12 mL/h.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'icp', label: 'ICP', unit: 'mmHg' }, { key: 'cpp', label: 'CPP', unit: 'mmHg' }],
    ranges: { icp: { hi: 20, critHi: 22 }, cpp: { lo: 60, critLo: 55 }, hr: { lo: 60, hi: 100, critLo: 50, critHi: 130 } },
    start: { hr: 84, sbp: 112, dbp: 62, icp: 12, cpp: 67 },
    steps: [
      { label: 'Move', cue: 'X-ray needs the bed raised. The tech has a hand on the button. The drain is open.', options: [
        { text: 'Let the bed go up, then level the drain', why: 'For that minute his ear is higher than the zero. CSF pours out.' },
        { text: 'Close the drain, move, level, open again', ok: true, why: 'ICP is 12, so a short closure is safe. Level before you open.' },
        { text: 'Raise the drain rack by the same amount', why: 'Guessing the height with an open drain is how overdrainage happens.' },
        { text: 'Leave the drain closed until the film is read', why: 'Too long. CSF keeps coming and ICP climbs.' }] },
      { label: 'Dry', cue: 'Back from CT an hour ago. The chamber got 1 mL. ICP 21. He is slower to squeeze your hand; pupils 3 mm and brisk.', vitals: { hr: 82, sbp: 114, dbp: 62, icp: 21, cpp: 58 }, options: [
        { text: 'Flush the drain with 2 mL of saline', why: 'Never toward the brain without training and an order.' },
        { text: 'Lower the chamber to the ear and leave it', why: 'That changes the order and can drain too much.' },
        { text: 'Trace the line from his head for a clamp', ok: true, why: 'Slower, and CPP under 60: call for help while you trace. A clamp from transport was still closed. Level checked, opened: 6 mL, then a normal drip. ICP 13, squeezes well. Report the event.' },
        { text: 'Chart 1 mL: low output is good news', why: 'He drains 10 to 12 mL/h. A sudden stop with a sleepier patient is a warning.' }], after: { icp: 13, cpp: 66 } },
      { label: 'High', cue: '03:00. Drain closed to read: ICP 29, P2 over P1. Same number 5 minutes ago. He slid down, his head is turned left, the collar is tight.', vitals: { hr: 96, sbp: 116, dbp: 64, icp: 29, cpp: 52 }, options: [
        { text: 'Head midline, collar loose, HOB 30°, level, open', ok: true, why: 'Neck veins can empty again, and the drain opens only after it is level. ICP 19, CPP 62. Still call: he passed both limits.' },
        { text: 'Lay him flat so more blood reaches his brain', why: 'Flat raises ICP. CPP gets worse.' },
        { text: 'Speed up the ventilator to a CO₂ of 25', why: 'That starves the brain. Fast breathing is a short, ordered bridge, and not this low.' },
        { text: 'Suction him twice to clear his airway well', why: 'Coughing pushes ICP up. Suction only when he needs it.' }], after: { hr: 86, icp: 19, cpp: 62 } },
      { label: 'Pupil', cue: '04:20. Right pupil 6 mm and fixed. HR 48, BP 178/70, breathing irregular over the ventilator. CPP reads 72.', vitals: { hr: 48, sbp: 178, dbp: 70, icp: 34, cpp: 72 }, options: [
        { text: 'Give labetalol to bring the pressure down', why: 'The high BP may be what keeps his brain alive. Treat the cause.' },
        { text: 'Recheck in 15 minutes, since CPP is over 70', why: 'A good CPP number does not cancel a blown pupil.' },
        { text: 'Send blood for osmolality and wait for it', why: 'Send it, but don’t wait. Minutes matter.' },
        { text: 'Rapid response; osmotic drug per order', ok: true, why: 'Cushing triad and a fixed pupil: herniation. 3% saline given, drain checked, CT, then surgery for a new clot.' }], after: { hr: 88, sbp: 124, dbp: 66, icp: 18, cpp: 67 } }
    ],
    summary: '<b>Four habits saved him:</b> close before you move. Trace the line when it stops. Straighten the neck first. Trust the pupil over the number.'
  };

  /* ---------- 11) exam + questions ---------- */
  var TP = {
    dev: 'neurologic surgical monitoring devices and drains (e.g., ICP, ventricular drain)', hyd: 'Hydrocephalus',
    tbi: 'Traumatic brain injury (e.g., epidural, subdural, concussion, non-accidental trauma)', nsx: 'Neurosurgery', nv: 'Neurovascular abnormalities',
    med: 'medications (e.g., safe administration, monitoring, polypharmacy)', hai: 'Monitor and implement strategies to prevent hospital acquired infections',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'brain', items: [TP.dev] },
      { label: 'Supports these Neurological topics', icon: 'list', items: [{ text: 'e. ' + TP.hyd, href: HY }, 'j. ' + TP.nsx, 'k. ' + TP.nv, 'o. ' + TP.tbi] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hai, TP.emerg] }
    ],
    source: 'A supporting skill, not a numbered test-plan item: ICP and drains show up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'CPP', plan: [TP.dev, TP.tbi], q: 'Mr. B has a BP of 106/58 and an ICP of 24. Both lines are leveled at the ear. What is his CPP, and what does it mean?',
      options: ['82 mmHg: more than he needs', '66 mmHg: inside the usual goal', '50 mmHg: too low, act now', '34 mmHg: low, but expected'], answer: 2,
      why: 'MAP = 58 + (106 − 58) ÷ 3 = 74. CPP = 74 − 24 = 50. The usual goal is 60–70. ICP is over 22 too.' },
    { tag: 'Leveling', plan: [TP.dev], q: 'An EVD is open at 10 cmH₂O above the ear. The bed is raised 12 cm, but the rack on the pole stays where it was. What happens first?',
      options: ['CSF drains too fast', 'CSF stops draining', 'Nothing until it is zeroed', 'Air enters the chamber'], answer: 0,
      why: 'His ear is now higher than the zero, and even higher than the chamber. CSF pours out: subdural, collapsed ventricles, or a new bleed from an aneurysm. Close it before you move the bed.' },
    { tag: 'True ICP', plan: [TP.dev], q: 'An EVD is open and dripping. The monitor shows ICP 6 with a low, blurry wave. How does the nurse get a true ICP?',
      options: ['Zero the transducer while it drips', 'Average the last three open readings', 'Lower the chamber to the ear and read', 'Close it to the chamber for a moment'], answer: 3,
      why: 'An open drain lets the pressure escape. Close it to the chamber for a moment, wait for P1, P2 and P3, chart it, and open it again.' },
    { tag: 'Waveform', plan: [TP.dev, TP.emerg], fig: wave(.95), figCap: 'Ms. H, day 2 after a brain bleed. ICP 19, was 14 two hours ago.',
      q: 'What does this wave tell the nurse?',
      options: ['The tubing holds an air bubble', 'Her brain is running out of room', 'The drain is set too low', 'This is the normal healthy shape'], answer: 1,
      why: 'P2 is taller than P1: a stiff brain. An ICP of 19 can jump soon. Air makes the wave low and round.' },
    { tag: 'No drainage', plan: [TP.dev, TP.emerg], q: 'A drain gave 12 mL/h all night. This hour: nothing. Mr. K is awake, with equal pupils. What should the nurse do next?',
      options: ['Trace the clamps and check the level', 'Flush gently toward his head with saline', 'Lower the rack and leave it 10 cm down', 'Chart zero and look again next hour'], answer: 0,
      why: 'You have looked at him. Next: clamps, level, kinks. Then a brief lowering if policy allows, then neurosurgery. Flushing toward the brain is not a routine nursing step.' },
    { tag: 'First action', plan: [TP.tbi, TP.emerg], q: 'After a turn, Mr. D’s ICP goes from 15 to 27. His head is rotated and his chin is down. The wave is clear. What comes first?',
      options: ['Give the PRN mannitol dose', 'Call for a stat head CT', 'Bring his head to the midline', 'Raise the ventilator rate'], answer: 2,
      why: 'A bent neck blocks the veins. Straighten it, HOB 30°, re-level, and look again within minutes. If it stays high: drain, call, osmotic drug per order.' },
    { tag: 'Medication', plan: [TP.med], q: 'Mannitol 60 g IV is ordered for a 75 kg patient with ICP 29. BP is 128/70. Which finding should make the nurse stop and call before giving it?',
      options: ['A dose that works out to 0.8 g/kg', 'Serum osmolality of 334 mOsm/kg', 'Urine output of 60 mL last hour', 'A tubing set that has a filter'], answer: 1,
      why: '60 ÷ 75 = 0.8 g/kg, inside 0.25–1. A filter is right. An osmolality over 320 is a common stop sign: ask about the osmolar gap, the kidneys and hypertonic saline.' },
    { tag: 'Infection', plan: [TP.hai, TP.dev], q: 'On drain day 6 Ms. P is sleepier, has a temperature of 38.6 °C, and her CSF looks cloudy. Which order should the nurse question?',
      options: ['Blood cultures from two sites', 'Broad antibiotics after the cultures', 'A sterile CSF sample from the port', 'A CSF sample from the drainage bag'], answer: 3,
      why: 'CSF in the bag is old and breaks down. The sample comes from the port closest to the patient, sterile, by trained staff.' },
    { tag: 'Clamp trial', plan: [TP.dev, TP.hyd], q: 'Mr. S’s EVD was closed 9 hours ago for a trial. ICP is 18 and the order says call over 20. He now has a headache, vomits, and needs shaking to wake up. What is the best action?',
      options: ['Give ondansetron and let him sleep', 'Wait, since ICP is still under 20', 'Call now: he is failing the trial', 'Pull the drain, since the trial is done'], answer: 2,
      why: 'The patient counts more than the number. Sleepier with vomiting means CSF is backing up. Expect an order to open the drain and a CT.' },
    { type: 'sata', tag: 'Select all', plan: [TP.dev], q: 'Which actions are safe care for an open EVD? Select all that apply.',
      options: ['Re-level after each change of head height', 'Keep it closed all night so he can sleep', 'Chart color, amount and height each hour', 'Raise the chamber yourself if output is high', 'Tell the next nurse if it is open or closed'], answer: [0, 2, 4],
      why: 'Closed all night lets CSF build up. The chamber height is an order: call for a change. Leveling, hourly charting and a clear handoff prevent most drain errors.' }
  ];

  D.refs = {
    list: [
      'Vieira TW, Sakamoto VTM, Araujo BR, Dal Pai D, Blatt CR, Caregnato RCA. External ventricular drains: development and evaluation of a nursing clinical practice guideline. Nurs Rep. 2022;12(4):933-944. doi:10.3390/nursrep12040090. PMC9782641.',
      'Hawryluk GWJ, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med. 2019;45(12):1783-1794. doi:10.1007/s00134-019-05805-9. PMC6863785.',
      'Carney N, Totten AM, O’Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6-15. doi:10.1227/NEU.0000000000001432',
      'Chesnut R, et al. A management algorithm for adult patients with both brain oxygen and intracranial pressure monitoring (SIBICC). Intensive Care Med. 2020;46(5):919-929. doi:10.1007/s00134-019-05900-x',
      'Fried HI, Nathan BR, Rowe AS, et al. The insertion and management of external ventricular drains: an evidence-based consensus statement. Neurocrit Care. 2016;24:61-81. doi:10.1007/s12028-015-0224-8',
      'Guidelines for the acute treatment of cerebral edema in neurocritical care patients. Neurocrit Care. 2020. doi:10.1007/s12028-020-00959-7. PMC7272487.',
      'Muralidharan R. External ventricular drains: management and complications. Surg Neurol Int. 2015;6:271-274. doi:10.4103/2152-7806.157620. PMC4450504.',
      '2017 Infectious Diseases Society of America’s clinical practice guidelines for healthcare-associated ventriculitis and meningitis. Clin Infect Dis. 2017;64(6):e34-e65. PMC5848239.',
      'Neurocritical Care Society. Emergency Neurological Life Support: Intracranial hypertension and herniation protocol, versions 5.0 and 6.0.',
      'Increased intracranial pressure. StatPearls. NBK482119.',
      'Intracranial pressure monitoring. StatPearls.',
      'Physiology, cerebral spinal fluid. StatPearls. NBK519007.',
      'NHS Greater Glasgow and Clyde. Extra ventricular device (EVD) guideline, Royal Hospital for Children (children’s guideline, used for the close, move, zero, open order).',
      'Mannitol injection. US prescribing information. DailyMed.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the first two sources were read in full; the others only as abstracts or search extracts. Much EVD nursing care rests on expert opinion. Sources differ on the ICP number that needs treatment (20 or 22), hourly drain limits, where to level the arterial line, how long to close before reading, and closing for suction and transport. The 80/10/10 split, the order of the first checks and “never flush toward the brain” are usual teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; heads, waves and curves are drawings, not recordings. Follow provider orders, your unit’s policy and the device instructions, and get checked off before you touch a drain.'
  };

  window.SHOCK_DATA = D;
})();
