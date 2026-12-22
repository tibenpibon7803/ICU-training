/*
 * Drip calculations — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, case)
 * + LinesUI apcheck (assets/skills/lines.js) + DripsUI (assets/skills/drips.js: drflow, drlab, drtrap, drorder, drtitr, drdead, drdrops, drgen).
 * Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search summary or secondary copy only.
 *  Every drug range and bag below is [S]: labels could not be opened in full, only their search summaries.
 *  - Norepinephrine: bags 4 mg/250 mL (label, Baxter premix) and 8 mg/250 mL (StatPearls) [S]. Label: start 8-12 mcg/min, average
 *    maintenance 2-4 mcg/min [S]. Range shown 2-30 mcg/min or 0.05-0.5 mcg/kg/min = the values already used in distributive-data.js;
 *    AHRQ PSNet lists 0.5-30 mcg/min and 0.03-0.5 mcg/kg/min [S]. No guideline prefers one unit over the other: PSNet [S]. Both units
 *    reached the MAP goal about equally often: Selby 2023 [S, partly read].
 *  - Dopamine: 400 mg/250 mL (1,600 mcg/mL) and 800 mg/250 mL (3,200 mcg/mL): label [S]. Start 2-5, most patients stay below 20,
 *    up to 20-50 mcg/kg/min in severe illness: label text in Drugs.com monograph [S].
 *  - Dobutamine: 500 mg/250 mL (2,000 mcg/mL): label [S]. 2.5-15 mcg/kg/min usual, rarely up to 40: label [S]; 2-20: UW Health protocol [S].
 *  - Vasopressin: 20 units/100 mL and 40 units/100 mL; septic shock 0.01-0.07 units/min: label [S]. 0.03 units/min fixed: distributive-data.js.
 *  - Propofol 10 mg/mL; ICU 5-50 mcg/kg/min; steps of 5-10 at intervals of at least 5 min; tubing discarded at 12 h: label summaries [S].
 *  - Fentanyl: 10 mcg/mL (1,000 mcg/100 mL premix listing) [S]; 25-200 mcg/h: teaching resource and Vanderbilt (50-200) [S]; the
 *    guideline range 0.7-10 mcg/kg/h is wider: PADIS via PMC8554596 summary [S].
 *  - Nitroglycerin: 50 mg/250 mL and 25 mg/250 mL; start 5 mcg/min; PVC tubing takes up 20-60% (40-80% is delivered): label [S].
 *    Ceiling 200 mcg/min in general references, up to 400 in some [S].
 *  - Diltiazem 125 mg/125 mL; 5-15 mg/h, over 15 mg/h or 24 h not recommended: labels [S].
 *  - Amiodarone 360 mg/200 mL; 1 mg/min for 6 h (33.3 mL/h), then 0.5 mg/min (16.7 mL/h); over 2 mg/mL needs a central line when
 *    longer than 1 h: Nexterone label [S].
 *  - Heparin 25,000 units in 250 mL and in 500 mL: label [S]. Start 18 units/kg/h (VTE), 12 units/kg/h, max 1,000 units/h (ACS):
 *    tables in PMC3654192 and PMC6714688, hospital protocols (UW Health, NSW) [S]. The lab warns above 1,000 units/h.
 *  - Insulin 100 units/100 mL: Myxredlin label [S]. DKA 0.1, HHS 0.05 units/kg/h: 2024 consensus report [S]; hold if K under 3.5: dka-data.js.
 *  - Titration order, 7 required elements; stay inside the order; pausing is not discontinuing: Joint Commission Perspectives June 2020,
 *    copy on aacn.org [F]. "How high before you call": interview transcript on aacn.org [F].
 *  - Order in mcg/min, pump set in mcg/kg/min: real case, PSNet 2021 (Duby) [S]. Bolus through the pressor line: PSNet 2021 [S].
 *  - Pump limits (soft = can be overridden, hard = must be reprogrammed): Joint Commission alert text [S]. Trace the tubing by hand,
 *    two-person check for selected high-alert drugs: ISMP 2020 via a guideline summary [S].
 *  - No trailing zero, always a leading zero: ISMP list [S]. Weigh in kg: ENA 2025 statement [S].
 *  - Extravasation: stop, leave the catheter, draw back, no flush: LHSC and South Eastern Sydney protocols [S]. Phentolamine 5-10 mg in 10 mL
 *    saline within 12 h: phentolamine label [S]; the norepinephrine label says 10-15 mL [S].
 *  - 85% of reported injuries from peripheral pressors were below the elbow or knee crease: Loubani 2015 [S]. Case reports, so not a risk rate.
 *  - Changeover: smart-pump methods had the fewest drops, overlapping may cause spikes, no standard method: 2025 scoping review [S];
 *    method made no difference in one 2025 study [S].
 *  - Dead space: lag is proportional to dead volume and inverse to total flow: Lovich 2005 abstract [S]. It applies to drug joined to a carrier: with no
 *    carrier the shared tubing already holds full-strength drug, so a rate change reaches the vein at once (mass balance). The minutes on the page = volume / flow
 *    (plug flow), computed in drips.js. The volumes on the slider are examples.
 *  - Drop factors 10, 15, 20 and 60 gtt/mL: OpenRN Nursing Skills [S]. "Too fast to count" above 250 gtt/min is a display choice, not a sourced limit. 1 kg = 2.2 lb (exact 2.2046).
 *  - MAP goal 65; age 65 or older: 60-65 to start (low certainty); start a pressor peripherally rather than wait for a central line (very low
 *    certainty, no advice on site or duration): Surviving Sepsis Campaign 2026, SCCM summary [S]. Case patient is 58, trainer patient 64. "Check patient, transducer, line first" for a sudden change: arterial-line page of this
 *    site; no separate study found. The 65-75 band, 2 mcg/min steps and max 15 or 20 are EXAMPLE ORDERS, not recommendations.
 * Test-plan wording in D.exam is quoted verbatim from assets/site/curriculum.js. Fictional patients. Teaching values only.
 */
(function () {
  'use strict';
  var D = {};
  function bag(amt, u, vol) { return { amt: amt, u: u, vol: vol }; }
  var NE4 = bag(4, 'mg', 250), NE8 = bag(8, 'mg', 250), PROP = bag(1000, 'mg', 100);

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Drip calculations' }],
    end: 'Done with the drips?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next step: Arterial line and CVP (trust the MAP you titrate to)', href: 'arterial-line-cvp.html', icon: 'pulse' },
      { label: 'Related: Distributive shock (which pressor, when)', href: '../shock/distributive.html', icon: 'syringe' }
    ]
  };

  D.page = {
    title: 'Drip Calculations',
    lead: 'One method for every drip. Then titrate it safely.',
    eyebrow: 'Nursing skills · Medication safety',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#14506b', '#1971c2'],
    chips: ['Order → bag → pump', 'kg? × weight', 'min? × 60', 'lb ÷ 2.2 = kg'],
    sections: [
      { id: 'method', nav: 'Method', title: 'One picture, every drip', sub: 'Tap a unit. Same 3 steps each time.', components: ['drflow'] },
      { id: 'lab', nav: 'Drip lab', title: 'Drip lab', sub: 'Green bar = the range shown for that drug.', components: ['drlab'] },
      { id: 'traps', nav: 'Traps', title: 'Five traps that hurt people', components: ['drtrap'] },
      { id: 'titrate', nav: 'Titrate', title: 'Titrate a pressor', sub: 'First the order, then the patient.', components: ['drorder', 'drtitr'] },
      { id: 'tubing', nav: 'Pressor safety', title: 'Pressor safety', components: ['apcheck@pressor', 'drdead'] },
      { id: 'pump', nav: 'Smart pump', title: 'The pump helps. You decide.', sub: 'Tap a card.', components: ['points@pumpSafe'] },
      { id: 'drops', nav: 'Drops + time', title: 'Drops and bag time', components: ['drdrops'] },
      { id: 'practice', nav: 'Practice', title: 'Practice: never the same twice', components: ['drgen'] },
      { id: 'case', nav: 'Mini case', title: 'One pressor, one night', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) one picture ---------- */
  D.drflow = { types: [
    { label: 'mcg/kg/min', drug: 'Dopamine', unit: 'mcg/kg/min', dose: 5, kg: 80, bag: bag(400, 'mg', 250) },
    { label: 'mcg/min', drug: 'Norepinephrine', unit: 'mcg/min', dose: 8, bag: NE4 },
    { label: 'mg/h', drug: 'Diltiazem', unit: 'mg/h', dose: 10, bag: bag(125, 'mg', 125) },
    { label: 'units/h', drug: 'Regular insulin', unit: 'units/h', dose: 6, bag: bag(100, 'units', 100) },
    { label: 'units/kg/h', drug: 'Heparin', unit: 'units/kg/h', dose: 18, kg: 70, bag: bag(25000, 'units', 250) },
    { label: 'mL/h', drug: 'Plain IV fluid', fluid: { vol: 500, h: 4 } }
  ] };

  /* ---------- 2) drip lab (also feeds the practice generator: gen = doses it may ask) ---------- */
  D.drlab = { drugs: [
    { id: 'ne', name: 'Norepinephrine', unit: 'mcg/min', bags: [NE4, NE8], lo: 2, hi: 30, min: 1, max: 60, step: 1, start: 8, dec: 1, range: '2–30 mcg/min', note: '<b>Central line best, but don’t delay the start.</b> Never flush or bolus it.', gen: [2, 4, 5, 6, 8, 10, 12, 15, 18, 20] },
    { id: 'nekg', name: 'Norepinephrine', unit: 'mcg/kg/min', bags: [NE4, NE8], lo: 0.05, hi: 0.5, min: 0.01, max: 1, step: 0.01, start: 0.1, dec: 2, range: '0.05–0.5 mcg/kg/min', note: 'Same drug, other unit. <b>Match the order and the pump.</b>', gen: [0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25, 0.3] },
    { id: 'dopa', name: 'Dopamine', unit: 'mcg/kg/min', bags: [bag(400, 'mg', 250), bag(800, 'mg', 250)], lo: 2, hi: 20, min: 1, max: 50, step: 1, start: 5, dec: 1, range: '2–20 mcg/kg/min', note: 'Watch for fast rhythms. Label allows more in severe illness.', gen: [3, 5, 6, 8, 10, 12, 15] },
    { id: 'dobu', name: 'Dobutamine', unit: 'mcg/kg/min', bags: [bag(500, 'mg', 250)], lo: 2, hi: 20, min: 0.5, max: 40, step: 0.5, start: 5, dec: 1, range: '2–20 mcg/kg/min', note: 'Can drop the BP and speed up the heart.', gen: [2.5, 4, 5, 6, 7.5, 10, 12] },
    { id: 'vaso', name: 'Vasopressin', unit: 'units/min', bags: [bag(20, 'units', 100), bag(40, 'units', 100)], lo: 0.01, hi: 0.07, min: 0.005, max: 0.1, step: 0.005, start: 0.03, dec: 2, range: '0.01–0.07 units/min, septic shock', note: 'Often a <b>fixed</b> 0.03 units/min. Titrate only if ordered.', gen: [0.02, 0.03, 0.04] },
    { id: 'prop', name: 'Propofol', unit: 'mcg/kg/min', bags: [PROP], lo: 5, hi: 50, min: 5, max: 100, step: 5, start: 20, dec: 0, range: '5–50 mcg/kg/min', note: 'Goal = the ordered RASS. New tubing and vial <b>every 12 h</b>.', gen: [10, 15, 20, 25, 30, 35, 40, 50] },
    { id: 'fent', name: 'Fentanyl', unit: 'mcg/h', bags: [bag(1000, 'mcg', 100)], lo: 25, hi: 200, min: 5, max: 400, step: 5, start: 50, dec: 0, range: '25–200 mcg/h', note: 'Per <b>hour</b>, not per minute. Ranges vary widely between units.', gen: [25, 50, 75, 100, 125, 150, 175] },
    { id: 'ntg', name: 'Nitroglycerin', unit: 'mcg/min', bags: [bag(50, 'mg', 250), bag(25, 'mg', 250)], lo: 5, hi: 200, min: 5, max: 400, step: 5, start: 10, dec: 0, range: '5–200 mcg/min', note: 'Use <b>non-PVC tubing</b>: ordinary PVC soaks up the drug.', gen: [10, 15, 20, 30, 40, 50, 60, 80, 100] },
    { id: 'dilt', name: 'Diltiazem', unit: 'mg/h', bags: [bag(125, 'mg', 125)], lo: 5, hi: 15, min: 1, max: 25, step: 1, start: 10, dec: 1, range: '5–15 mg/h', note: 'Label: not over 15 mg/h, not over 24 h.', gen: [5, 7.5, 10, 12.5, 15] },
    { id: 'amio', name: 'Amiodarone', unit: 'mg/min', bags: [bag(360, 'mg', 200)], lo: 0.5, hi: 1, min: 0.25, max: 2, step: 0.25, start: 1, dec: 2, range: '1 mg/min for 6 h, then 0.5', note: 'Someone must <b>change the rate at 6 h</b>. Over 2 mg/mL: central line.', gen: [0.5, 1] },
    { id: 'hep', name: 'Heparin', unit: 'units/kg/h', bags: [bag(25000, 'units', 250), bag(25000, 'units', 500)], lo: 12, hi: 18, min: 4, max: 30, step: 1, start: 18, dec: 0, range: 'usual STARTING rates, 12–18 units/kg/h', note: '18 for DVT or PE. 12 for ACS, max 1,000 units/h. Later rates follow the lab protocol.', gen: [12, 14, 15, 16, 18] },
    { id: 'ins', name: 'Regular insulin', unit: 'units/kg/h', bags: [bag(100, 'units', 100)], lo: 0.05, hi: 0.1, min: 0.01, max: 0.3, step: 0.01, start: 0.1, dec: 2, range: 'DKA 0.1, HHS 0.05 units/kg/h', note: 'Know the K⁺ first: <b>under 3.5, hold</b> and call. Glucose every hour.', gen: [0.05, 0.1] }
  ] };

  /* ---------- 3) traps ---------- */
  D.drtrap = { items: [
    { label: 'lb or kg', title: 'Pounds typed in as kilograms', order: 'Dopamine 5 mcg/kg/min. Weight 176 lb = 80 kg.',
      right: { label: '80 kg', unit: 'mcg/kg/min', dose: 5, kg: 80, bag: bag(400, 'mg', 250) }, wrong: { label: '176 entered as kg', unit: 'mcg/kg/min', dose: 5, kg: 176, bag: bag(400, 'mg', 250) },
      fix: '<b>Weigh and chart in kg only.</b> Look at the patient: does the number fit?' },
    { label: 'Per kg or not', title: 'mcg/min set as mcg/kg/min', order: 'Norepinephrine 8 mcg/min, 8 mg/250 mL. Weight 80 kg. This mix-up has really happened.',
      right: { label: '8 mcg/min', unit: 'mcg/min', dose: 8, bag: NE8 }, wrong: { label: '8 mcg/kg/min', unit: 'mcg/kg/min', dose: 8, kg: 80, bag: NE8 },
      fix: '<b>Read the unit out loud</b>, order against pump. 0.1 and 8 can both be right: 0.1 mcg/kg/min × 80 kg = 8 mcg/min.' },
    { label: 'Decimal', title: 'One dot, ten times the drug', order: 'Norepinephrine 0.05 mcg/kg/min, 8 mg/250 mL. Weight 80 kg.',
      right: { label: '0.05', unit: 'mcg/kg/min', dose: 0.05, kg: 80, bag: NE8 }, wrong: { label: '0.5', unit: 'mcg/kg/min', dose: 0.5, kg: 80, bag: NE8 },
      fix: 'Write <b>0.05</b>, never .05. Write <b>5</b>, never 5.0.' },
    { label: 'New bag', title: 'Stronger bag, old pump setting', order: 'Norepinephrine 8 mcg/min. The new bag is 8 mg/250 mL. The pump still says 4 mg/250 mL.',
      right: { label: 'Pump set to 8 mg', unit: 'mcg/min', dose: 8, bag: NE8 }, wrong: { label: 'Pump still on 4 mg', unit: 'mcg/min', dose: 8, bag: NE4 },
      fix: '<b>Read the label at every bag change</b>, not just at the start.' },
    { label: 'Which weight', title: 'Today’s weight after 12 L of fluid', order: 'Propofol 20 mcg/kg/min. Admission 80 kg, today 92 kg.',
      right: { label: '80 kg, dosing weight', unit: 'mcg/kg/min', dose: 20, kg: 80, bag: PROP }, wrong: { label: '92 kg, today', unit: 'mcg/kg/min', dose: 20, kg: 92, bag: PROP },
      fix: 'Use <b>one dosing weight</b> for the stay. Actual, ideal or adjusted? It depends on the drug: follow policy, ask pharmacy.' }
  ] };

  /* ---------- 4) order + trainer ---------- */
  D.drorder = { parts: [
    { label: 'Drug', text: 'Norepinephrine' }, { label: 'Route', text: 'IV, central line' }, { label: 'Start', text: '5 mcg/min', vague: true }, { label: 'Step', text: '2 mcg/min', vague: true },
    { label: 'How often', text: 'every 5 min', vague: true }, { label: 'Maximum', text: '15 mcg/min', vague: true }, { label: 'Goal you can measure', text: 'MAP 65–75' }
  ] };
  D.drtitr = { name: 'Mr. K, 64, septic shock', bag: NE8, start: 5, step: 2, every: 5, max: 15, goal: [65, 75],
    order: '<b>Example order:</b> start 5, change by 2 mcg/min every 5 min, max 15, MAP 65–75. Started at 08:00.',
    rounds: [
      { time: '08:05', map: 58, since: 5, cue: 'Good arterial wave. Central line clean. He is sleepy.', answer: 'up', why: {
        up: 'Below goal and 5 minutes are up. Now 7 mcg/min.', hold: 'MAP 58 is below goal and the 5 minutes are up.', down: 'That would drop him further.', check: 'You did: wave, line and site are fine.', call: 'The order covers this. Use it first.' } },
      { time: '08:07', map: 61, since: 2, cue: 'Slowly rising. The charge nurse says “just go up again”.', answer: 'hold', why: {
        up: 'Only 2 minutes. The last step is still working. Stacking steps overshoots.', hold: 'The order says every 5 minutes. Stay, watch, recheck at 08:10.', down: 'He is still below goal.', check: 'Nothing sudden. The trend fits the drug.', call: 'He is improving inside the order. Too slow for him? Then call for a new order.' } },
      { time: '08:10', map: 62, since: 5, cue: 'Skin warmer. MAP has stopped rising.', answer: 'up', why: {
        up: 'Time is up, still below 65. Now 9 mcg/min.', hold: 'The step has done its work and he is still under 65.', down: 'He is still below goal.', check: 'Wave and site are unchanged and fine.', call: 'You still have room: 7 of 15.' } },
      { time: '08:15', map: 69, since: 5, cue: 'Awake, passing urine.', answer: 'hold', why: {
        up: 'He is in the goal. More drug adds risk, not benefit.', hold: 'In the goal. Same dose, keep watching.', down: 'Just arrived. Let it settle first.', check: 'Always good, but nothing here is odd.', call: 'Nothing to report: goal met.' } },
      { time: '08:40', map: 48, since: 30, cue: '<b>Was 70 a minute ago.</b> You just lowered the bed. He is talking to you.', answer: 'check', why: {
        up: 'A sudden drop that doesn’t fit the patient. Look before you dose.', hold: 'Doing nothing is not safe either.', down: 'No.', check: 'Pulse strong, cuff MAP 70, pump running, site fine. The transducer hung too high after the bed went down. Re-level it.', call: 'Ten seconds of looking comes first. If he looked sick: call, and treat per order.' } },
      { time: '09:30', map: 84, since: 80, cue: 'Above goal for 15 minutes. Transducer level, wave good.', answer: 'down', why: {
        up: 'He is already above goal.', hold: 'Above goal for 15 minutes: he is getting more than he needs.', down: 'Same step, same wait. Now 7 mcg/min. Never just switch it off.', check: 'Done: the number is real.', call: 'The order covers going down too.' } },
      { time: '11:30', map: 59, since: 5, dose: 15, cue: 'New fever. You went up step by step, per order. Line, site and transducer are fine.', answer: 'call', why: {
        up: '15 is the maximum on this order. You need a new order.', hold: 'He is under goal with no room left.', down: 'He is under goal.', check: 'Done: this one is real.', call: 'At the maximum and still under goal. Say: dose, MAP trend, urine, new fever. Ask: cause, next drug, new limit?' } }
    ],
    summary: 'Every reading: <b>Is it real? Is it time? Is there room?</b> Then move one step. No room = call.' };

  /* ---------- 5) pressor safety ---------- */
  D.pressor = { sets: [
    { label: 'It leaked', icon: 'warn', steps: [
      { t: 'Stop that pump. No flush', d: 'skin pale, cold, hard or painful around the IV' },
      { t: 'Leave the catheter in', d: 'take off the tubing' },
      { t: 'Draw back gently', d: 'pull out what you can' },
      { t: 'Restart in another good line, call', d: 'have help: the BP will fall while it is off' },
      { t: 'Phentolamine per order', d: 'label: 5–10 mg in 10 mL saline into the area, early, <b>within 12 h</b>' },
      { t: 'Raise the arm, mark the edge', d: 'take the catheter out per policy, recheck often' }],
      warn: 'Work fast: the skin and the blood pressure are both at risk.' },
    { label: 'Line set-up', icon: 'heart', steps: [
      { t: 'Central line best for ongoing use', d: 'BP low and no central line? Don’t wait: start in a big vein, per policy' },
      { t: 'Peripheral? Big vein, blood return', d: 'not hand or wrist. Look and feel often, per policy' },
      { t: 'Its own lumen, with a label', d: 'at the pump and at the patient' },
      { t: 'Carrier fluid on a pump, steady', d: 'if ordered. A rate change also moves the drug' },
      { t: 'Never flush, bolus or push here', d: 'also no antibiotics and no CVP readings on this lumen' }] },
    { label: 'Bag change', icon: 'refresh', steps: [
      { t: 'New bag in hand 30 min early', d: 'don’t wait for the alarm' },
      { t: 'Same drug? Same strength?', d: 'second nurse checks, per policy' },
      { t: 'Second pump, line primed, ready' },
      { t: 'Swap your unit’s way', d: 'quick swap or short overlap. No method is proven best' },
      { t: 'Stay and watch the BP', d: 'low = gap, high = overlap' }] }
  ] };
  D.drdead = { conc: 32, note: 'Bag 8 mg/250 mL. An estimate: volume ÷ flow. Keep shared tubing <b>short</b> and connect pressors <b>close to the patient</b>.' };

  /* ---------- 6) smart pump ---------- */
  D.pumpSafe = { items: [
    { icon: 'list', label: 'Use the library', sev: 'info', text: 'Pick the drug, the <b>bag strength</b> and the <b>unit</b> from the library. Running it as plain mL/h turns the dose limits off.' },
    { icon: 'warn', label: 'Read the alert', sev: 'critical', text: '<b>Soft limit:</b> you can override. Stop and ask why first. <b>Hard limit:</b> it will not run until you reprogram. A wrong dose can still sit inside the limits.' },
    { icon: 'right', label: 'Trace the line', sev: 'severe', text: 'With your hand: <b>bag → pump channel → patient</b>. At every start, new bag, reconnect and handoff.' },
    { icon: 'user', label: 'Two nurses, apart', sev: 'severe', text: 'High-alert drips (pressors, insulin, heparin, opioids, propofol) per policy: each works it out <b>alone</b>, then compare. “Looks right?” is not a check.' },
    { icon: 'search', label: 'Does it make sense?', sev: 'moderate', text: 'Look at the mL/h. <b>1,200 mL/h of a pressor?</b> A bag gone in 12 minutes? Stop.' },
    { icon: 'phone', label: 'Handoff at the pump', sev: 'info', text: 'Together, read out: drug, strength, dose <b>with unit</b>, weight, mL/h, site, mL left.' }
  ] };

  D.drdrops = { note: 'Pressor, sedation or insulin? Have the next bag ready at least 30 minutes early, more if pharmacy mixes it.' };
  D.drgen = { note: 'Accepted within 1% or 0.1 mL/h, doses within 3%, drops within 1. Pounds: ÷ 2.2. Practice only, not for a real patient.' };

  /* ---------- 9) mini case ---------- */
  D.case = {
    title: 'Ms. R, 58, septic shock',
    intro: 'After fluids she is still low. <b>Example order:</b> norepinephrine, start 6 mcg/min, change by 2 every 5 min, max 20, MAP at least 65. Good forearm IV for now, per policy.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'dose', label: 'Dose', unit: 'mcg/min' }, { key: 'rate', label: 'Pump', unit: 'mL/h' }],
    start: { hr: 118, sbp: 76, dbp: 44, dose: 0, rate: 0 },
    steps: [
      { label: 'Set', cue: 'The bag says 4 mg in 250 mL. Order: 6 mcg/min.', ask: 'What is the pump rate?', options: [
        { text: '11.3 mL/h', why: 'That fits an 8 mg bag. This one is 4 mg.' },
        { text: '22.5 mL/h', ok: true, why: '4,000 ÷ 250 = 16 mcg/mL. 6 × 60 = 360 mcg/h. 360 ÷ 16 = 22.5.' },
        { text: '37.5 mL/h', why: 'That gives 10 mcg/min. Check 6 × 60 again.' },
        { text: '0.4 mL/h', why: 'That is per minute. The pump wants per hour: × 60.' }], after: { hr: 114, sbp: 82, dbp: 48, dose: 6, rate: 22.5 } },
      { label: 'Step', cue: 'Five minutes later. MAP 59, good cuff reading, IV site soft.', options: [
        { text: 'Go to 10 mcg/min to catch up faster', why: 'Two steps at once is outside the order.' },
        { text: 'Flush the line so the drug gets in', why: 'A flush pushes a hidden bolus. Never on a pressor line.' },
        { text: 'Go to 8 mcg/min, set 30 mL/h', ok: true, why: 'One step, on time. 8 × 60 ÷ 16 = 30.' },
        { text: 'Leave it and recheck in half an hour', why: 'She is below goal and the 5 minutes are up.' }], after: { hr: 108, sbp: 94, dbp: 54, dose: 8, rate: 30 } },
      { label: 'Site', cue: 'She says her arm burns. Skin around the IV is white, cold and hard. MAP is falling.', vitals: { hr: 120, sbp: 74, dbp: 41 }, options: [
        { text: 'Stop here, restart in another vein, call', ok: true, why: 'Leave the old catheter in, draw back, no flush. Phentolamine per order. The second IV has good blood return: 8 mcg/min again.' },
        { text: 'Go up one step, since the MAP is falling', why: 'More drug into the skin, none into the blood.' },
        { text: 'Pull the catheter out and put ice on it', why: 'You may need that catheter to draw back. Cold tightens vessels even more.' },
        { text: 'Slow the pump and look again in 10 min', why: 'Every minute adds damage, and she loses her pressor.' }], after: { hr: 104, sbp: 96, dbp: 54 } },
      { label: 'New bag', cue: 'A central line is in. The next bag is <b>8 mg</b> in 250 mL. She needs 8 mcg/min.', ask: 'What do you set?', options: [
        { text: 'Same drug, so keep it at 30 mL/h', why: 'Twice the strength at the same rate = 16 mcg/min.' },
        { text: 'Old strength in the pump, 15 mL/h', why: 'The rate fits, but the pump will show and chart 4 mcg/min. The next change goes wrong.' },
        { text: 'New strength in the pump, 60 mL/h', why: 'Wrong way. A stronger bag runs slower.' },
        { text: 'New strength in the pump, 15 mL/h', ok: true, why: '32 mcg/mL. 480 ÷ 32 = 15. Second nurse checks, you stay and watch the BP.' }], after: { hr: 98, sbp: 98, dbp: 56, rate: 15 } },
      { label: 'Limit', cue: '03:00. You are at 20 mcg/min (37.5 mL/h), step by step. MAP 60 for 5 minutes. Line and transducer are fine.', vitals: { hr: 122, sbp: 84, dbp: 48, dose: 20, rate: 37.5 }, options: [
        { text: 'Go to 22 and call when it is less busy', why: 'Over the maximum without an order.' },
        { text: 'Call now: at max dose, still below goal', ok: true, why: 'Give the dose, trend, urine and mental state. Ask for the cause, a second drug and new limits. Vasopressin 0.03 units/min is ordered.' },
        { text: 'Hold at 20 and recheck at 04:00', why: 'An hour below goal can harm her kidneys.' },
        { text: 'Lower the MAP goal to 60 for tonight', why: 'The goal is part of the order. Only the provider can change it.' }], after: { hr: 104, sbp: 100, dbp: 56 } }
    ],
    summary: '<b>Right number, right line, right limit.</b> Work out the rate, look at the site, reread every new bag, and call when the order runs out.<br><b>Age 65 or older?</b> The 2026 sepsis guideline suggests MAP 60–65 to start. Ask for the goal.'
  };

  /* ---------- 10) exam panel + questions ---------- */
  var TP = {
    med: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    vasc: 'vascular access',
    resp: 'Evaluate patient’s response to interventions',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    alarm: 'Manage device alarms based on change in patient condition',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'syringe', items: [TP.med, TP.vasc] },
      { label: 'Nursing actions', icon: 'check', items: [TP.resp, TP.hemo, TP.alarm, TP.emerg] }
    ],
    source: 'A supporting skill, not a numbered test-plan item: drips show up inside questions on shock, heart and endocrine topics. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Calculate', plan: [TP.med], q: 'Dobutamine 5 mcg/kg/min is ordered for Mr. A, 70 kg. The bag is 500 mg in 250 mL. What is the pump rate?',
      options: ['5.3 mL/h', '10.5 mL/h', '17.5 mL/h', '23.1 mL/h'], answer: 1,
      why: '500 mg = 500,000 mcg, ÷ 250 = 2,000 mcg/mL. 5 × 70 × 60 = 21,000 mcg/h. 21,000 ÷ 2,000 = 10.5. (23.1 comes from using pounds.)' },
    { tag: 'Reverse', plan: [TP.med], q: 'Ms. C, 80 kg, arrives with norepinephrine 8 mg in 250 mL at 30 mL/h. Your unit charts in mcg/kg/min. What is her dose?',
      options: ['0.02 mcg/kg/min', '0.1 mcg/kg/min', '0.16 mcg/kg/min', '0.2 mcg/kg/min'], answer: 3,
      why: '32 mcg/mL × 30 = 960 mcg/h. ÷ 60 = 16 mcg/min. ÷ 80 kg = 0.2. (0.1 would fit a 4 mg bag.)' },
    { tag: 'Pounds', plan: [TP.med], q: 'Heparin 18 units/kg/h is ordered. The patient weighs 198 lb. The bag is 25,000 units in 250 mL. What is the pump rate?',
      options: ['16.2 mL/h', '27 mL/h', '32.4 mL/h', '35.6 mL/h'], answer: 0,
      why: '198 ÷ 2.2 = 90 kg. 18 × 90 = 1,620 units/h. ÷ 100 units/mL = 16.2. (35.6 uses pounds. 32.4 fits a 500 mL bag.)' },
    { tag: 'Sudden change', plan: [TP.hemo, TP.alarm], q: 'Mr. D is on norepinephrine. Right after a turn, his arterial line MAP goes from 72 to 48. He is awake and asks for water. What should the nurse do first?',
      options: ['Raise the norepinephrine by one ordered step', 'Give a 500 mL bolus through a second line', 'Check his pulse, a cuff BP and the transducer', 'Call the provider for a second pressor order'], answer: 2,
      why: 'A sudden change right after a move, in a patient who looks the same, may be the line. Look at him, take a cuff BP, check level and tubing. If it is real, titrate per order and call.' },
    { tag: 'Order', plan: [TP.med], q: 'The order reads: “Norepinephrine IV, start 5 mcg/min, max 30 mcg/min, titrate to MAP 65 or higher.” What should the nurse do about titration?',
      options: ['Use 2 mcg/min steps, as on most units', 'Ask for the step size and how often', 'Go up as fast as the MAP allows', 'Ask for a systolic goal in place of MAP'], answer: 1,
      why: 'Two parts are missing: how much to change, and how often. The nurse should not have to guess either. MAP is a fine goal.' },
    { tag: 'Pump alert', plan: [TP.med, TP.alarm], q: 'The order is norepinephrine 8 mcg/min for Ms. E, 75 kg. The pump shows a dose limit alert and 1,125 mL/h with the 8 mg/250 mL bag. What is the most likely cause?',
      options: ['The bag is twice as strong as ordered', 'Her weight was entered in pounds', 'The decimal point is one place off', 'The pump is set to mcg/kg/min'], answer: 3,
      why: 'The right rate is 15 mL/h. 1,125 is 75 times that, and 75 is her weight. The pump multiplied by kg. Reprogram it with the right unit and have a second nurse check.' },
    { tag: 'Extravasation', plan: [TP.vasc, TP.emerg], q: 'Norepinephrine runs in Mr. F’s forearm IV. The skin around it is pale, cold and hard. What should the nurse do first?',
      options: ['Stop the infusion and leave the catheter in', 'Flush the IV to see if it is still working', 'Remove the catheter and apply pressure', 'Halve the rate until a central line is in'], answer: 0,
      why: 'Stop the leak first. The catheter is needed to draw drug back out. A flush pushes more into the tissue. Then restart the pressor elsewhere, call, and expect phentolamine.' },
    { tag: 'Lines', plan: [TP.med, TP.vasc], q: 'Ms. G has a triple-lumen central line. Norepinephrine runs in one lumen, propofol in another, the third is free. Her IV antibiotic is due. Where does it go?',
      options: ['Into the norepinephrine lumen, at a slow rate', 'Into the propofol lumen, after a saline flush', 'Into the free lumen, away from both drips', 'Into the pressor lumen, with the drip paused'], answer: 2,
      why: 'Anything added to a pressor line pushes in the drug sitting in the tubing. Pausing it drops the BP. Propofol gets its own line too: flushing it gives a sedation bolus.' },
    { tag: 'At the limit', plan: [TP.resp, TP.emerg], q: 'Mr. H is on the maximum ordered norepinephrine. His MAP has been 58 for 10 minutes, with a good waveform. Urine is falling. What is the best next step?',
      options: ['Call now with his dose, trend and urine', 'Go up one more step, then call for an order', 'Give it 30 more minutes to take full effect', 'Pause sedation and see if the MAP recovers'], answer: 0,
      why: 'The reading is real and the order has no room left. He needs a provider now: cause, second drug, new limits.' },
    { type: 'sata', tag: 'Select all', plan: [TP.med], q: 'A nurse takes over a patient on three high-alert drips. Which actions make this handoff safer? Select all that apply.',
      options: ['Trace each line from bag to patient', 'Silence dose alerts seen on the last shift', 'Compare each dose unit with the order', 'Check each bag label against the pump', 'Flush each line to prove that it is open'], answer: [0, 2, 3],
      why: 'Trace, compare units, read the labels. An alert that keeps coming back needs a reason, not silence. Flushing a drip line gives a bolus.' }
  ];

  D.refs = {
    list: [
      'The Joint Commission. The Joint Commission clarifies expectations for implementing medication titration orders. Jt Comm Perspect. 2020;40(6):7-9. Copy with permission on aacn.org.',
      'Selby AR, Khan NS, Dadashian T, Hall RG 2nd. Evaluation of dose requirements using weight-based versus non-weight-based dosing of norepinephrine to achieve a goal mean arterial pressure in patients with septic shock. J Clin Med. 2023;12(4):1344. doi:10.3390/jcm12041344',
      'Duby JJ, Schomer K, Oyewole V, et al. Norepinephrine dosing error associated with multiple health system vulnerabilities. AHRQ PSNet WebM&M. 2021.',
      'An inadvertent bolus of norepinephrine. AHRQ PSNet WebM&M Spotlight. 2021.',
      'Loubani OM, Green RS. A systematic review of extravasation and local tissue injury from administration of vasopressors through peripheral intravenous catheters and central venous catheters. J Crit Care. 2015;30(3):653.e9-653.e17. doi:10.1016/j.jcrc.2015.01.014',
      'Lovich MA, Doles J, Peterfreund RA. The impact of carrier flow rate and infusion set dead-volume on the dynamics of intravenous drug delivery. Anesth Analg. 2005;100:1048-1055.',
      'Institute for Safe Medication Practices. Guidelines for Optimizing Safe Implementation and Use of Smart Infusion Pumps. 2020.',
      'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1',
      'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-1275. doi:10.2337/dci24-0032',
      'US prescribing information: norepinephrine, dopamine, dobutamine, vasopressin, propofol, nitroglycerin, diltiazem, amiodarone (Nexterone), heparin, insulin (Myxredlin), phentolamine.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the titration order rules were read in full. The Selby study was read in part. The 2026 sepsis guideline and the tubing study were read as summaries. Drug ranges and bag strengths come from summaries of labels, hospital protocols and reviews, not the full labels. Sources differ, most of all for fentanyl, nitroglycerin and norepinephrine. All arithmetic was tested by script.',
    disclaimer: 'Education only. Not a calculator for real patients. Doses, limits and steps come from your order, your pharmacy and your pump library. Follow local protocols. Fictional patients.'
  };

  window.SHOCK_DATA = D;
})();
