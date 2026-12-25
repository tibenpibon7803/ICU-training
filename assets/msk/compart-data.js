/*
 * Compartment syndrome — STANDARD-format lesson (Musculoskeletal 1a). Page data for ShockUI + CardioUI (meds) + LessonUI (redflags, case)
 * + RenalUI (assets/renal/renal.js: rnpick, rnstrip) + MskUI (mkpress, mksix, mkdelta, mkorder, mkboard; formats at the top of assets/msk/compart.js).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. One full text was opened (PMC10923313: normal pressure, diagnosis cut-off, damage times); every other number is [S] or [T].
 *  PRESSURE   [F] Normal under 10 mmHg; 30 or more, or within 30 of the diastolic, is what most studies call diagnostic (PMC10923313).   [S] Same normal value (StatPearls NBK448124; another StatPearls page 0-8). Venous outflow falls first, then capillaries collapse when the tissue pressure passes their pressure (reviews).
 *             [S] Delta = diastolic - compartment. 30 or less = fasciotomy (StatPearls; reviews: "most common threshold"). AAOS 2018/2025: under 30, moderate evidence. BOAST (July 2025): under 30 = higher risk; absolute over 40 = consider urgent surgery. StatPearls also: absolute 30 or more.
 *             [S] The number alone over-diagnoses: 35% of monitored patients without a missed syndrome crossed a cut-off (review). Clear signs in an awake patient: go to surgery, no measuring needed (review).
 *             [T] Slider: BP 120/70, veins close above 20, capillaries at 40 (= 70 - 30), muscle at 50. A teaching sketch.
 *             Calculator colors: green = delta over 30 and pressure 30 or less; amber = pressure 31-40; orange = over 40, or delta 30 or less.   [T] pressure under 20 with a low delta = a BP problem (our own cut, not from a source).
 *  SIX Ps     [S] Pain out of proportion and on passive stretch = most important and first; tingling can be early; paralysis and no pulse are late; pain can fade when it is advanced (Merck, JTS 2026, reviews). Damage happens with a pulse you can feel (JTS 2026).
 *             [S] Single signs find only 13-19% (Ulmer table in PMC3535085), specificity 97-98%.   [T] the hours in the slider; "Pressure" (tight) and "Pale, cold" as list items: lists differ.
 *             [S] Sedation and ventilation hide the pain (JTS 2026). Cannot report: repeated or continuous pressure until ruled in or out (AAOS 2025). Blood tests alone do not decide on surgery (AAOS 2025, commentary).
 *  LEG        [S] Four boxes, deep peroneal = first web space, foot and toes up; tibial = sole, toes down; sural nerve in the calf box; front box most often (PMC2835588, StatPearls, reviews).   [T] stretch test per box, numb top of foot (superficial peroneal).
 *  CAUSES     [S] About 69% had a fracture, half of those tibial shaft (164 patients, McQueen 2000, PMID 10755426). Blunt soft-tissue injury 23.2% (PMC2947124). Tibial fracture 2.7-11%. Young men. Reperfusion, fluid infusion, arterial puncture, crush (same review).
 *             [S] Reperfusion after more than 3 h without blood = preventive fasciotomy considered (JTS 2026).   [S] live page iv-insertion.html: IV leak.   About 1 in 10 of the 164 patients had a bleeding disorder or took an anticoagulant.   [T] burn, long lie.
 *  CAST       [S] One side of a plaster cast split = about 30% less pressure, second side about 35% more, padding cut = more (Medscape; bench studies differ on the amounts).
 *  POSITION   [S] Heart level (StatPearls, Medscape, Harwood-Nuss). SOURCES DIFFER: the BOAST text says elevate and re-check within 30 min.
 *             [S] Prevent low BP (StatPearls).   [T] no ice, NPO, oxygen.
 *  SURGERY    [S] BOAST: within 1 h of the decision; two cuts, four boxes; look again in the OR within 72 h or earlier. [F] Untreated for 4 h: muscle damage that may not heal; nearly all of the muscle dead within 8 h (PMC10923313).
 *             [S] After about 8-12 h surgery may harm more than help (infection): AAOS 2025 late cases, reviews; JTS leans to surgery when the time is unclear. 12 h: 22 patients treated early got normal function, 8% of the late ones.
 *             [S] Bright blood in the vac: pump off, leave the dressing, press, get help: live page wound-drain-care.html.
 *  RHABDO     [S] CK over 5 x the upper limit, about 1,000 U/L (reviews, Merck). K+ 8.0 with EKG changes after a fasciotomy (case report). Urine goal 200-300 mL/h, stop near CK 5,000, no routine bicarbonate or mannitol: live page aki-atn.html (EAST 2022).
 *  DRUGS      Calcium gluconate 10% 10-30 mL (1-3 g) IV per protocol, 3 g over at least 10 min; regular insulin 10 units IV + dextrose 25 g: live page aki-atn.html. Fentanyl 25-50 mcg IV: live page sedation-pain-delirium.html. Isotonic saline: EAST 2022 / AKI page.
 * PATIENTS (fictional). MAP = (SBP + 2 x DBP) / 3. Delta = DBP - compartment.
 *   Bedside: Mr. D, 26, he, 138/78 (98), 52 -> 26. Ms. E, 48, she, 104/52 (69), 34 -> 18. Mr. F, 71, he, 118/66 (83), 48 -> 18.
 *   Mini case: Mr. T, 34, he, 80 kg: 134/76 (95) -> 92/48 (63), pressure 30 -> 18 -> 118/68 (85) -> 104/60 (75) -> 122/70 (87).
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', AKI = '../renal/aki-atn.html', ACS = '../gastrointestinal/abdominal-compartment-syndrome.html', IV = '../integumentary/iv-infiltration.html', PAD = '../skills/sedation-pain-delirium.html', WD = '../skills/wound-drain-care.html';

  D.backnav = {
    back: { label: 'Musculoskeletal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Musculoskeletal', href: LIST }, { label: '1a. Compartment syndrome' }],
    end: 'Done with compartment syndrome?',
    next: { pre: 'Next', label: 'Fractures', href: 'fractures.html' },
    endLinks: [{ label: 'Related: AKI and broken muscle', href: AKI, icon: 'kidney' }]
  };

  D.page = {
    title: 'Compartment syndrome',
    lead: 'A muscle swells inside a box that can’t stretch. The pulse is still there. The muscle is dying.',
    eyebrow: 'CCRN test plan · Musculoskeletal 1a',
    format: { type: 'standard', min: 22 },
    hero: ['#0d1f35', '#274c77', '#ffb27a'],
    chips: ['Pain on stretch comes first', 'A pulse proves nothing', 'Heart level, no ice'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: four tight boxes', sub: 'Tap a box, then raise the pressure.', components: ['mkpress'] },
      { id: 'six', nav: '6 Ps', title: 'The 6 Ps, in the order they come', components: ['mksix'] },
      { id: 'why', nav: 'Causes', title: 'Who gets it?', components: ['rnpick@causes'] },
      { id: 'delta', nav: 'Delta', title: 'Delta pressure', sub: 'Diastolic BP minus compartment pressure.', components: ['mkdelta'] },
      { id: 'ten', nav: 'First 10 min', title: 'The first 10 minutes', components: ['mkorder'] },
      { id: 'after', nav: 'Fasciotomy', title: 'After the fasciotomy', components: ['rnstrip', 'mkboard@fasc'] },
      { id: 'where', nav: 'Other places', title: 'Not only the leg', components: ['mkboard@places'] },
      { id: 'meds', nav: 'Meds', title: 'Medication cards', sub: 'Adult doses, per order and protocol.', components: ['meds'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', components: ['bedside'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: “It’s just the fracture”', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = { cs: 'Compartment syndrome', act: 'Recognize indications for and manage patients with/requiring: compartment syndrome', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', rh: 'Rhabdomyolysis' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Musculoskeletal', icon: 'mkbone', items: ['a. ' + TP.cs] }, { label: 'Nursing actions', icon: 'check', items: [TP.act, TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.mkpress = {
    sbp: 120, dbp: 70, start: 8, box: 'ant',
    boxes: [
      { id: 'ant', label: 'Front', nerve: 'Deep peroneal nerve. The box hit most often.', numb: 'between toes 1 and 2', move: 'lift the foot', stretch: 'bend the toes down' },
      { id: 'lat', label: 'Side', nerve: 'Superficial peroneal nerve', numb: 'on top of the foot', move: 'turn the foot out', stretch: 'turn the foot in' },
      { id: 'deep', label: 'Deep', nerve: 'Tibial nerve', numb: 'on the sole', move: 'curl the toes', stretch: 'lift the toes up' },
      { id: 'sup', label: 'Calf', nerve: 'Sural nerve', numb: 'on the outer foot', move: 'push the foot down', stretch: 'lift the foot, knee straight' }
    ],
    zones: [
      { max: 10, sev: 'normal', text: '<b class="bw-sevt">Normal: under 10.</b> Blood goes in and out.' },
      { max: 20, sev: 'mild', text: '<b class="bw-sevt">Getting full.</b> Still flowing. Look again soon.' },
      { max: 38, sev: 'moderate', text: '<b class="bw-sevt">The veins are squeezed.</b> Blood gets in but not out, so it swells more.' },
      { max: 48, sev: 'severe', text: '<b class="bw-sevt">The capillaries close.</b> The nerve starves first: burning, tingling. <b>The pulse is still normal.</b>' },
      { max: 80, sev: 'critical', text: '<b class="bw-sevt">Muscle is dying. And you can still feel a pulse.</b> The big artery is far stronger than this pressure.' }
    ],
    note: 'Teaching sketch for a BP of 120/70. The box walls are fascia: tough, no stretch.'
  };

  /* ---------- 2) six Ps ---------- */
  D.mksix = {
    start: 1, max: 12,
    signs: [
      { at: 0.5, label: 'Pain', sub: 'too big, on stretch', needs: true }, { at: 1, label: 'Pressure', sub: 'tight like wood' }, { at: 3, label: 'Paresthesia', sub: 'tingling, numb', needs: true },
      { at: 5, label: 'Paralysis', sub: 'can’t move toes', needs: true }, { at: 6, label: 'Pale, cold', sub: 'late' }, { at: 10, label: 'Pulseless', sub: 'very late' }
    ],
    awake: [
      { to: 0, sev: 'normal', text: 'Injured leg, soft calf. Check it <b>every hour</b> or as ordered.' },
      { to: 2.5, sev: 'severe', text: '<b>Call now.</b> Pain bigger than the injury, worse when <b>you</b> move the toes, and the opioid barely helps.' },
      { to: 4.5, sev: 'critical', text: '<b>The nerve is starving.</b> This patient should be on the way to the OR.' },
      { to: 9.5, sev: 'critical', text: '<b>Late.</b> Muscle and nerve are being lost. <b>Pain may fade now: that is not better.</b>' },
      { to: 12, sev: 'critical', text: '<b>No pulse = too late for much of the muscle.</b> Or an artery is cut or blocked. Never wait for this sign.' }
    ],
    asleep: [
      { to: 0, sev: 'normal', text: 'No one will tell you. <b>Your hands and eyes have to.</b>' },
      { to: 0.5, sev: 'moderate', text: '<b>It hurts already. No one knows.</b> Feel the leg now, and again within the hour.' },
      { to: 4.5, sev: 'severe', text: '<b>Three of the six are silent.</b> A tight leg with a high-risk injury is enough: call and ask for a <b>pressure measurement</b>.' },
      { to: 12, sev: 'critical', text: '<b>You would see it only now.</b> That is why high-risk sedated patients get repeated or continuous pressure checks.' }
    ],
    watch: [['hand', 'Feel both legs, every hour'], ['ruler', 'Measure around the calf'], ['pulse', 'HR, BP, CPOT up when you move the foot'], ['syringe', 'Needs more and more opioid'], ['flask', 'CK, K⁺ rising'], ['droplets', 'Dark, cola urine']],
    note: 'Hours are a teaching sketch: it can be faster or slower. A nerve block or epidural hides pain too: ask the team before one is placed. Some lists count “cold” and not “pressure”.'
  };

  /* ---------- 3) causes ---------- */
  D.causes = {
    name: 'Cause', cols: 4, start: 'tib',
    items: [
      { id: 'tib', label: 'Shin fracture', icon: 'mkbone', sev: 'critical', rows: [['warn', 'Number one', '<b>Tibia.</b> About 7 in 10 patients have a fracture. Often young men: big muscle, tight boxes.'], ['bolt', 'You do', 'hourly checks for the first days. An <b>open</b> fracture can have it too.', 'do']] },
      { id: 'crush', label: 'Crush', icon: 'mkslab', sev: 'critical', rows: [['warn', 'Why', 'broken muscle swells, <b>even with no fracture</b>.'], ['bolt', 'You do', 'check CK, K⁺ and urine color. See <a href="musculoskeletal-trauma.html">Musculoskeletal trauma</a>.', 'do']] },
      { id: 'cast', label: 'Tight cast', icon: 'mkcast', sev: 'severe', rows: [['warn', 'Why', 'the leg swells, the cast doesn’t.'], ['bolt', 'You do', '<b>call to split it, padding too, down to skin.</b> One side open drops the pressure by about a third.', 'do']] },
      { id: 'burn', label: 'Burn', icon: 'flame', sev: 'severe', rows: [['warn', 'Why', 'burned skin all around the limb is a tight sleeve, and fluids add swelling.'], ['bolt', 'You do', 'hourly pulse or Doppler, feel the limb. Ask about <b>escharotomy</b> (cutting the burned skin).', 'do']] },
      { id: 'rep', label: 'Blood is back', icon: 'vessel', sev: 'critical', rows: [['warn', 'Why', 'clot removed, artery fixed: <b>starved muscle swells when blood returns.</b> Over 3 h without blood is high risk.'], ['bolt', 'You do', 'warm foot, good pulse, tight calf? <b>Call.</b>', 'do']] },
      { id: 'iv', label: 'IV leak', icon: 'syringe', sev: 'severe', rows: [['warn', 'Why', 'a pump keeps pushing fluid into the arm.'], ['bolt', 'You do', '<b>stop the pump.</b> Look at the arm, not only at the alarm. See <a href="' + IV + '">IV infiltration</a>.', 'do']] },
      { id: 'lie', label: 'Long lie', icon: 'bed', sev: 'severe', rows: [['warn', 'Why', 'hours on one arm or hip: overdose, stroke, fall.'], ['bolt', 'You do', '<b>look under the patient.</b> Feel buttock, thigh, forearm. Send CK.', 'do']] },
      { id: 'bleed', label: 'Blood thinner', icon: 'blood', sev: 'severe', rows: [['warn', 'Why', 'a small bump or an artery stick can fill the box with blood. About 1 in 10 patients bleed easily.'], ['bolt', 'You do', 'press, call, ask about <b>hold and reversal</b>.', 'do']] }
    ]
  };

  /* ---------- 4) delta ---------- */
  D.mkdelta = {
    start: { dbp: 75, cp: 35 }, low: 30,
    presets: [{ label: 'Resting leg', dbp: 75, cp: 8 }, { label: 'Swollen', dbp: 75, cp: 35 }, { label: 'Same leg, BP falls', dbp: 55, cp: 35 }],
    zones: {
      ok: 'Over 30: blood still gets in. <b>Watch the trend and the leg.</b>',
      mid: 'Delta over 30, <b>but the box is tight.</b> Some teams act at this pressure. Tell the surgeon, measure again.',
      high: '<b>Delta over 30, but over 40 in the box is too high.</b> Surgeon now.',
      soft: '<b>The box is not tight. The BP is the problem.</b> Treat the low BP, then measure again. Hard, painful leg? Still call.',
      act: '<b>30 or less: act.</b> Surgeon now, plan for fasciotomy.',
      none: '<b>Almost no flow.</b> Surgeon now. Every minute costs muscle.'
    },
    note: '<b>Low BP makes it worse:</b> less push, same squeeze. Some teams use “under 30”, some also act on a compartment pressure over 30 or 40. <b>Clear signs in an awake patient? No number needed.</b> The surgeon decides on the whole picture.'
  };

  /* ---------- 5) first 10 minutes ---------- */
  D.mkorder = {
    cols: 1,
    prompt: 'Tibia fracture in a cast. Pain 10 of 10, wood-hard calf, screams when you move the toes. <b>Tap what you do, in a safe order. Two tiles are traps.</b>',
    items: [
      { id: 'ice', icon: 'snow', text: 'Ice packs around the calf', trap: 'Cold narrows the vessels. This muscle already gets too little blood.' },
      { id: 'lab', icon: 'flask', text: 'Send CK, K⁺, creatinine, type and screen', tier: 3, why: 'Dying muscle leaks K⁺. The OR needs these too. But never wait for a result.', early: 'Labs don’t open a box. Call and loosen first.' },
      { id: 'call', icon: 'phone', text: 'Call the surgeon, now', sub: '“I think this is compartment syndrome.”', tier: 1, why: 'Say the words. No answer in 5 minutes? Go up the chain.' },
      { id: 'up', icon: 'mkup', text: 'Raise the leg high on pillows', trap: 'Higher leg = less blood gets in. Good for a sprain, bad here.' },
      { id: 'npo', icon: 'block', text: 'NPO, consent ready, OR told', tier: 3, why: 'Surgery should start within about an hour of the decision.', early: 'First free the leg and get help coming.' },
      { id: 'off', icon: 'mkcast', text: 'Cut wraps, have the cast split', sub: 'down to the skin, per policy', tier: 1, why: 'The fastest pressure drop you can get. Trained staff split the cast; keep the bone supported.' },
      { id: 'lev', icon: 'mklevel', text: 'Leg flat, at heart level', tier: 2, why: 'Not raised, not hanging. Best balance of blood in and blood out.', early: 'Right, but the tight cast is still on, or no one is called yet.' },
      { id: 'bp', icon: 'gauge', text: 'IV access, fix low BP, O₂ if needed', tier: 2, why: 'Diastolic up = delta up. Per order: fluid, blood, pressor.', early: 'Soon. First call and loosen.' }
    ],
    done: '<b>Call + loosen. Level + BP. Then OR and labs.</b> Recheck every few minutes. Loose now, but still in pain? Still an emergency.'
  };

  /* ---------- 6) fasciotomy ---------- */
  D.rnstrip = {
    title: 'The clock',
    steps: [{ icon: 'check', label: 'As early as you can', text: 'best chance for the leg' }, { icon: 'clock', label: 'From about 4 h', text: 'lasting damage can start. By 8 h most of the muscle may be dead' }, { icon: 'warn', label: 'Very late', text: 'surgery can bring infection: surgeon decides' }],
    note: 'No exact cut-off exists, and often no one knows the start time. <b>So: call, don’t count.</b>'
  };
  D.fasc = {
    name: 'After fasciotomy', cols: 3, start: 'wound', art: 'fasc',
    items: [
      { id: 'wound', label: 'Open wound', icon: 'scalpel', sev: 'moderate', rows: [['eye', 'Normal', 'two long cuts, left <b>open</b> for days. Muscle: red, shiny, bleeds, twitches.'], ['phone', 'Call', 'gray, brown, smelly muscle. Back to the OR in 2–3 days, or sooner.', 'nv']] },
      { id: 'vac', label: 'Vac', icon: 'mkvac', sev: 'mild', rows: [['bolt', 'You do', 'seal tight, tube not under the leg, <b>chart the output</b>. See <a href="' + WD + '">Wound and drain care</a>.', 'do'], ['phone', 'Call', 'bright blood in the canister: <b>pump off, leave the dressing on, press, call rapid response.</b>', 'nv']] },
      { id: 'bleed', label: 'Bleeding', icon: 'blood', sev: 'severe', rows: [['warn', 'Risk', 'big raw surface, often on heparin after artery repair.'], ['bolt', 'You do', 'look <b>under</b> the leg. Hgb and clotting labs per order.', 'do']] },
      { id: 'foot', label: 'Foot', icon: 'mkfoot', sev: 'moderate', rows: [['hand', 'Hourly', 'pain on stretch, feeling, movement, color, warmth, pulse. <b>It can come back:</b> one box missed, or new swelling.'], ['bolt', 'You do', 'foot splint at 90°, heel free, early therapy.', 'do']] },
      { id: 'k', label: 'K⁺ and acid', icon: 'pulse', sev: 'critical', rows: [['warn', 'Why', '<b>blood flows again and washes K⁺ and acid out of dead muscle.</b> The first hours are the most dangerous.'], ['bolt', 'You do', 'on the monitor. K⁺ and gas now and often. <b>Tall T or wide QRS: calcium first</b>, per order.', 'do']] },
      { id: 'myo', label: 'Myoglobin', icon: 'kidney', sev: 'severe', rows: [['warn', 'Rhabdo', '<b>CK over 5 times normal</b> (about 1,000). Cola urine clogs the kidney.'], ['bolt', 'You do', 'early IV fluid. Urine goal often <b>200–300 mL/h</b>, until CK is under about 5,000, per order. No urine or wet lungs: stop, call. See <a href="' + AKI + '">AKI</a>.', 'do']] }
    ]
  };

  /* ---------- 7) other places ---------- */
  D.places = {
    name: 'Where', cols: 1, start: 'arm', art: 'body', side: true,
    items: [
      { id: 'arm', label: 'Forearm', icon: 'hand', sev: 'severe', rows: [['warn', 'From', 'IV leak, artery stick, fracture, lying on it.'], ['bolt', 'Test', '<b>straighten the fingers for the patient.</b> Pain in the forearm? Call.', 'do']] },
      { id: 'butt', label: 'Buttock', icon: 'bed', sev: 'severe', rows: [['warn', 'From', 'long lie, long surgery on the side, epidural.'], ['bolt', 'Test', 'roll and feel. <b>Foot drop</b> can be the first clue: the sciatic nerve runs here.', 'do']] },
      { id: 'thigh', label: 'Thigh', icon: 'legs', sev: 'severe', rows: [['warn', 'From', 'femur fracture, bleeding. <b>It can hide liters of blood.</b>'], ['bolt', 'Test', 'bend the knee. Watch Hgb and BP.', 'do']] },
      { id: 'foot', label: 'Foot', icon: 'mkfoot', sev: 'moderate', rows: [['warn', 'From', 'crush, heel fracture.'], ['bolt', 'Test', 'lift the toes. Pain that rest and drugs don’t touch.', 'do']] },
      { id: 'belly', label: 'Belly', icon: 'belly', sev: 'critical', rows: [['warn', 'Same idea', 'tight belly, no urine, hard to ventilate. Often after liters of fluid.'], ['bolt', 'Do', '<b>bladder pressure.</b> See <a href="' + ACS + '">Abdominal compartment syndrome</a>.', 'do']] }
    ]
  };

  /* ---------- 8) meds ---------- */
  D.meds = {
    labels: { give: 'Do', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'p',
    groups: [{ id: 'p', label: 'Pain' }, { id: 'f', label: 'Fluid' }, { id: 'k', label: 'K⁺' }],
    items: [
      { id: 'fent', group: 'p', name: 'Fentanyl', icon: 'syringe', tag: 'high alert', dose: 'Often 25–50 mcg IV, per order',
        give: ['<b>Treat the pain and call. Both.</b>', 'Test the stretch before and after'], hold: ['<b>Third dose, no relief? That is the sign</b>', 'RR under 10, hard to wake: stop, call'] },
      { id: 'ns', group: 'f', name: 'Isotonic saline', icon: 'droplets', tag: 'kidney', dose: 'Rate per order. CK high: often to urine 200–300 mL/h',
        give: ['Early, before the kidney clogs', 'Catheter, urine every hour'], hold: ['<b>No urine + crackles: stop, call</b>', 'No K⁺ in the bag'] },
      { id: 'cag', group: 'k', name: 'Calcium gluconate', icon: 'heart', tag: 'guards the heart', dose: '10%, 10–30 mL (1–3 g) IV per your protocol; 3 g over at least 10 min',
        give: ['<b>EKG changes: this one first</b>', 'On the monitor. Repeat if the EKG stays bad'], hold: ['It doesn’t lower K⁺', 'Good vein: leaks burn', 'Digoxin: ask first'] },
      { id: 'ins', group: 'k', name: 'Insulin + D50', icon: 'syringe', tag: 'high alert', dose: '10 units regular IV + 25 g dextrose, per order',
        give: ['Two-person check', 'Moves K⁺ into cells for some hours'], hold: ['<b>Low glucose at 1–3 h</b>, later in AKI', 'Glucose often for at least 6 h'] }
    ]
  };

  /* ---------- 9) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'NS', mapTarget: 65,
    teaching: 'All three have a <b>pulse in the foot</b>. All three need a surgeon now. Only Mr. D can tell you clearly. <b>Mr. F’s “my hip is numb” is a clue, not a comfort.</b>',
    extras: [{ key: 'cp', label: 'Compartment', unit: 'mmHg', dec: 0 }, { key: 'dl', label: 'Delta', unit: 'mmHg', dec: 0 }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 125 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 120 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 29 }, cp: { lo: 0, hi: 10, critHi: 29 }, dl: { lo: 31, hi: 110, critLo: 30 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients.',
    stages: [
      { id: 'a', label: 'Mr. D: awake', short: 'Mr. D', sub: 'Awake', sev: 'severe', tag: 'Shin fracture',
        vitals: { hr: 116, sbp: 138, dbp: 78, spo2: 98, rr: 24, pleth: 0.85, rhythm: 'sinus', cp: 52, dl: 26 },
        patient: { pallor: 0.1, mental: 0, rr: 24, neck: 0, urine: 0.5, conc: 0.4, sweat: 0.7 },
        info: { story: '26, tibia fracture, cast since last night. Third fentanyl dose, still 10 of 10.', plan: 'Call, split the cast, heart level' } },
      { id: 'b', label: 'Ms. E: sedated', short: 'Ms. E', sub: 'Sedated', sev: 'critical', tag: 'Artery repaired',
        vitals: { hr: 118, sbp: 104, dbp: 52, spo2: 97, rr: 18, pleth: 0.6, rhythm: 'sinus', cp: 34, dl: 18 },
        patient: { pallor: 0.3, mental: 3, rr: 18, neck: 0, urine: 0.35, conc: 0.6, airway: 'ett' },
        info: { story: '48, ventilated. Leg artery repaired 5 h ago, after 4 h without blood.', plan: 'Call, raise the BP, OR' } },
      { id: 'c', label: 'Mr. F: long lie', short: 'Mr. F', sub: 'Long lie', sev: 'critical', tag: 'Rhabdo',
        vitals: { hr: 108, sbp: 118, dbp: 66, spo2: 94, rr: 22, pleth: 0.7, rhythm: 'sinus', cp: 48, dl: 18 },
        patient: { pallor: 0.3, mental: 2, rr: 22, neck: -0.5, urine: 0.1, conc: 1, dry: 0.7, airway: 'nc' },
        info: { story: '71, on apixaban. On the floor for 14 h. CK 38,000, K⁺ 5.9.', plan: 'Surgeon, monitor, fluid, ask about reversal' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'face', title: 'Face', short: 'Face', look: ['Can this patient tell you?'], now: ['Sweating. “It’s bursting. The drug does nothing.”', 'Frowns only when you move her foot', 'Sleepy. “My hip is numb.”'] },
      { id: 'leg', x: 500, y: 200, ax: 330, ay: 262, icon: 'legs', title: 'The limb', short: 'Limb', look: ['Feel both sides'], now: ['Toes swollen over the cast edge. You bend them: he screams', 'Calf like wood, 4 cm bigger than the other side', 'Left buttock and thigh hard, skin marked by the floor'] },
      { id: 'foot', x: 540, y: 110, ax: 420, ay: 268, icon: 'mkfoot', title: 'Foot', short: 'Foot', look: ['Pulse, feeling, movement'], now: ['Pulse strong. Tingles between toes 1 and 2', 'Warm, strong pulse. <b>That fooled the last shift</b>', 'Pulse there. Can’t lift the foot'] },
      { id: 'urine', x: 470, y: 320, ax: 380, ay: 262, icon: 'droplets', title: 'Urine', short: 'Urine', look: ['Color and amount'], now: ['Yellow, 60 mL/h', 'Tea color, 35 mL/h. Ask for CK', 'Cola color, 15 mL/h'] }
    ]
  };

  /* ---------- 10) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'syringe', label: 'Opioid doesn’t touch the pain', when: 'any limb injury', sev: 'critical', signs: ['Worse when you move the toes or fingers'], do: ['<b>Say:</b> “Pain 10 on passive stretch, calf hard, third dose. I think it’s compartment syndrome. Come now.”'] },
      { icon: 'pulse', label: '“But the pulse is fine”', when: 'false comfort', sev: 'severe', signs: ['Warm foot, SpO₂ probe reads well'], do: ['Never cancel the call for a pulse. Ask for a pressure'] },
      { icon: 'warn', label: 'Pain suddenly gone', when: 'leg still hard', sev: 'critical', signs: ['Numb, weak: the nerve has stopped'], do: ['This is worse, not better. Call again'] },
      { icon: 'heart', label: 'Tall T or wide QRS', when: 'after release or surgery', sev: 'critical', signs: ['K⁺ from dead muscle'], do: ['Rapid response. Calcium first, then insulin + dextrose, per order'] },
      { icon: 'droplets', label: 'Cola urine, or none', when: 'any time', sev: 'severe', signs: ['Myoglobin in the kidney'], do: ['CK, K⁺, creatinine. Ask for more fluid, unless the lungs are wet'] }
    ]
  };

  /* ---------- 11) mini case ---------- */
  D.case = {
    title: 'Mr. T, 34, 80 kg',
    intro: 'Motorcycle crash. Tibia fracture in a splint, surgery planned for tomorrow. Awake. BP stable.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'k', label: 'K⁺', unit: 'mEq/L' }, { key: 'uo', label: 'Urine', unit: 'mL/h' }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 130 }, k: { lo: 3.5, hi: 5, critHi: 6 }, uo: { lo: 40, hi: 400, critLo: 20 } },
    start: { hr: 108, sbp: 134, dbp: 76, spo2: 98, k: 4.4, uo: 70 },
    steps: [
      { label: 'Pain', cue: '2 a.m. Pain 9 of 10, 20 minutes after hydromorphone. A coworker: “It’s just the fracture.” The foot pulse is strong. What do you do first?', options: [
        { text: 'Give the next dose and look again in an hour', why: 'An hour is muscle. Pain that a dose does not touch is the warning.' },
        { text: 'Feel the calf and gently move his toes', ok: true, why: 'Hard calf. He yells when you bend the toes down. That is the front box.' },
        { text: 'Chart the strong pulse and let him sleep', why: 'The pulse stays normal until very late.' },
        { text: 'Put the leg on three pillows with an ice pack', why: 'High and cold both mean less blood for a starving muscle.' }] },
      { label: 'Act', cue: 'You suspect compartment syndrome. What now?', options: [
        { text: 'Wait for the morning team, because surgery is planned anyway', why: 'By morning the muscle may be dead.' },
        { text: 'Ask for an ultrasound of the leg veins', why: 'A clot does not make this pain on stretch. A scan costs time.' },
        { text: 'Rewrap the splint a little tighter for support', why: 'That raises the pressure.' },
        { text: 'Call the surgeon, open the splint, leg at heart level', ok: true, why: 'Wraps cut down to the skin, bone still supported. The surgeon is on the way.' }] },
      { label: 'Number', cue: 'His BP falls: bleeding at the thigh. Compartment pressure is 30. The intern: “30 is borderline. We can wait.” Your answer?', vitals: { hr: 124, sbp: 92, dbp: 48 }, options: [
        { text: '“48 minus 30 is 18. He needs surgery and a better BP.”', ok: true, why: 'Delta 18: far under 30. Blood is started and the OR is called.' },
        { text: '“92 minus 30 is 62. That is a safe number.”', why: 'Use the diastolic, not the systolic.' },
        { text: '“30 is normal after a fracture. I’ll recheck the leg at six.”', why: 'Normal is under 10. And his BP is low.' },
        { text: '“Let’s give furosemide to bring down the swelling.”', why: 'It lowers the BP and the delta. It does not empty the box.' }], after: { hr: 98, sbp: 118, dbp: 68 } },
      { label: 'After', cue: 'Back from fasciotomy. 40 minutes later the T waves are tall and the QRS gets wide. What comes first?', vitals: { hr: 58, sbp: 104, dbp: 60, k: 6.9, uo: 25 }, options: [
        { text: 'Insulin and dextrose, then repeat the K⁺', why: 'Next, yes. But it takes 15 minutes or more to work.' },
        { text: 'A 12-lead EKG first, and then a call to cardiology', why: 'You already see it on the monitor. Treat now.' },
        { text: 'IV calcium per order, and call rapid response', ok: true, why: 'Calcium guards the heart within minutes. The QRS narrows. Insulin + dextrose follow.' },
        { text: 'A 1 L bolus with 20 mEq of potassium', why: 'K⁺ is already killing him.' }], after: { hr: 92, sbp: 118, dbp: 66, k: 5.4 } },
      { label: 'Kidney', cue: 'Urine is cola-colored, 25 mL/h. CK 42,000. Lungs are clear. What do you expect?', options: [
        { text: 'Isotonic IV fluid, urine goal about 200–300 mL/h', ok: true, why: 'It washes the myoglobin out. You watch lungs, urine and K⁺ every hour.' },
        { text: 'Fluid restriction until creatinine is back', why: 'The kidney clogs while you wait.' },
        { text: 'Mannitol and bicarbonate for everyone', why: 'Not routine: the guideline does not advise them.' },
        { text: 'Ketorolac, so he needs less opioid', why: 'An NSAID hurts a kidney that is already in trouble.' }], after: { hr: 86, sbp: 122, dbp: 70, k: 4.8, uo: 230 } }
    ],
    summary: '<b>Take-home:</b> move the toes, don’t trust the pulse, <b>use the diastolic</b>, open what is tight, and watch K⁺ when the blood comes back. Mr. T keeps his leg.'
  };

  /* ---------- 12) quiz ---------- */
  D.quiz = [
    { tag: 'First sign', plan: [TP.cs, TP.act],
      q: 'Six hours after a tibia fracture. Which finding should worry the nurse MOST?',
      options: ['Bruise that spreads down to the ankle', 'Pain 4 of 10 that eases with one opioid dose', 'Severe pain when the nurse bends the toes', 'Mild swelling that leaves a dent when pressed'], answer: 2,
      why: 'Pain on passive stretch is the earliest strong clue. Bruising, soft swelling and pain that eases with treatment are expected after a fracture.' },
    { tag: 'Delta', plan: [TP.cs, TP.act],
      q: 'BP is 96/54. The compartment pressure is 32 mmHg. What is the delta pressure, and what does it mean?',
      options: ['22: call the surgeon now', '64: safe, keep watching', '36: safe, repeat in 4 hours', '42: safe while the pulse is strong'], answer: 0,
      why: '54 − 32 = 22. A delta of 30 or less means too little blood gets in. Use the diastolic pressure, not the systolic (64) or the MAP of 68 (36).' },
    { tag: 'Position', plan: [TP.act, TP.emerg],
      q: 'Suspected compartment syndrome of the calf. The surgeon is on the way and the wraps are off. How should the leg lie?',
      options: ['High on pillows, above the heart', 'Hanging down over the bed edge', 'Bent at the knee, with a cold pack', 'Flat on the bed, at heart level'], answer: 3,
      why: 'Heart level is the usual advice: raised means less blood in, hanging means more swelling. Cold narrows the vessels.' },
    { tag: 'Sedated', plan: [TP.cs, TP.act],
      q: 'A sedated, ventilated patient has a crushed lower leg. The foot is warm with a strong pulse. The calf feels harder than at the last check. What is the BEST action?',
      options: ['Chart the good pulse and check in 4 hours', 'Call and ask for a pressure measurement', 'Lower the sedation and ask about pain tomorrow', 'Wrap the calf to limit the swelling'], answer: 1,
      why: 'She can’t report pain or tingling. A harder calf after a crush is enough to call. A strong pulse does not rule it out, and repeated or continuous pressures are advised when a patient can’t report.' },
    { tag: 'Reperfusion', plan: [TP.cs, TP.emerg],
      q: 'One hour after a fasciotomy, the monitor shows tall T waves and a QRS that widens. Which order should be given FIRST?',
      options: ['Regular insulin with dextrose IV', 'Sodium zirconium cyclosilicate', 'Calcium gluconate IV', 'Furosemide IV'], answer: 2,
      why: 'Blood returning to dead muscle washes out K⁺. Calcium protects the heart within minutes. Insulin with dextrose comes next, because it needs longer to work.' },
    { tag: 'False hope', plan: [TP.cs, TP.emerg],
      q: 'A patient waits for a fasciotomy. He says: “The pain is almost gone.” The calf is still hard, and he can’t lift his foot. How should the nurse read this?',
      options: ['The nerve is failing: tell the surgeon right away', 'The opioid works: the surgery can wait', 'The swelling is going down: start walking', 'The cast was the cause: put on a new splint'], answer: 0,
      why: 'Less pain with a hard calf and new weakness means the nerve has stopped sending. It is a late sign, not healing.' },
    { tag: 'Whose leg?', plan: [TP.cs, TP.act],
      q: 'Which patient has the HIGHEST risk of compartment syndrome in the next hours?',
      options: ['Day 5 after a hip replacement, walking with help', 'Ankle sprain with an elastic wrap, pain 3 of 10', 'Heart failure with soft swelling in both legs', 'Leg clot removed after 7 hours without blood flow'], answer: 3,
      why: 'Muscle that was starved for hours swells when blood returns. More than 3 hours without blood is high risk. Soft swelling on both sides comes from fluid, not from a tight box.' },
    { tag: 'Kidney', plan: [TP.act, TP.rh],
      q: 'After a long lie: CK 40,000, cola-colored urine 20 mL/h, clear lungs. Which plan does the nurse expect?',
      options: ['Mannitol and bicarbonate as routine', 'Early isotonic fluid with hourly urine', 'Fluid restriction until CK is normal', 'Ketorolac for the muscle pain'], answer: 1,
      why: 'Fluid flushes myoglobin before it clogs the kidney. The goal is often 200–300 mL of urine per hour, per order. Mannitol and bicarbonate are not routine, and NSAIDs add harm.' }
  ];

  D.refs = {
    list: [
      'American Academy of Orthopaedic Surgeons. Management of acute compartment syndrome: evidence-based clinical practice guideline. 2018; rapid update November 18, 2025. aaos.org/acscpg2025',
      'Joint Trauma System. Extremity compartment syndrome and fasciotomy. Clinical practice guideline CPG ID 17. May 21, 2026. jts.health.mil',
      'British Orthopaedic Association. BOAST: Diagnosis and management of compartment syndrome of the extremities. Revised July 2025. boa.ac.uk',
      'Acute compartment syndrome. StatPearls. NBK448124.',
      'McQueen MM, Gaston P, Court-Brown CM. Acute compartment syndrome. Who is at risk? J Bone Joint Surg Br. 2000;82-B:200-203. PMID 10755426.',
      'Practical review on the contemporary diagnosis and management of compartment syndrome. PMCID PMC10923313.',
      'Extremity compartment syndrome: a review with a focus on non-invasive methods of diagnosis. PMCID PMC9340208.',
      'Timing of surgical intervention for compartment syndrome in different body region: systematic review of the literature. World J Emerg Surg. 2020. doi:10.1186/s13017-020-00339-8',
      'Acute compartment syndrome treatment and management. Medscape. emedicine.medscape.com/article/307668-treatment',
      'Compartment syndrome; Rhabdomyolysis. Merck Manual Professional Version. merckmanuals.com',
      'Sawhney JS, et al. Management of rhabdomyolysis: a practice management guideline from the Eastern Association for the Surgery of Trauma. Am J Surg. 2022;224(1 Pt A):196-204. PMID 34836603',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: excerpts, abstracts and search summaries (December 2026). One review was read in full text (PMC10923313): normal pressure, the 30 mmHg cut-off and the damage times. Sources differ on: the cut-off (delta “30 or less” or “under 30”, or a compartment pressure over 30 or 40), the position (US sources: heart level; the British standard says elevate and check again within 30 minutes), and how many hours muscle survives. The delta was tested mostly in fractures. Drug doses and the urine goal match our AKI and sedation lessons. Usual teaching without a source opened: the stretch test for each box, no ice, how burns and a long lie cause it. “Under 20 = not tight” in the delta tool is our own teaching cut. The hours in the 6 Ps slider and the pressures in the first picture are a teaching sketch. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, pharmacy and your institution\'s protocols.'
  };

  window.SHOCK_DATA = D;
})();
