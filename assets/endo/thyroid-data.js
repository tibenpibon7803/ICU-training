/*
 * Thyroid disorders (thyroid storm, myxedema coma) — QUICK-format lesson (Endocrine 1h). Page data for ShockUI + LessonUI + EndoUI
 * (component formats: notes at the top of shock.js, lesson.js and assets/endo/endo.js: dial, crisis, sequence).
 *
 * SOURCES. [F] = full text opened, relevant sections read (figures not viewed). [S] = abstract or search summary ONLY.
 *  [F] De Almeida 2022 (PMC9462913; quotes the 2016 US and Japanese guidelines): Burch-Wartofsky >= 45; triggers incl. iodine load and
 *      amiodarone; PTU 500-1000 mg, then 250 mg every 4 h; methimazole 60-80 mg/day; US prefers PTU, Japan methimazole; iodine at least
 *      1 h after the thionamide (US), together with it (Japan); hydrocortisone 300 mg IV, then 100 mg every 8 h; esmolol 50-100
 *      mcg/kg/min; plasma exchange; agranulocytosis, liver injury.
 *  [F] Vadini 2024 (PMC10792856, storm in pregnancy, review): full Burch-Wartofsky table (>= 45 / 25-44 / < 25); acetaminophen preferred over aspirin;
 *      propranolol 60-80 mg every 4-6 h; collapse reported after beta-blockers, esmolol half-life 9 min; SSKI 5 drops every 6-8 h;
 *      cholestyramine 4 g every 6 h.
 *  [F] Dolkar 2022 (PMC9249995) and Elkattawy 2021 (PMC8235691) (myxedema coma, case + review; quote the 2014 US guideline): levothyroxine 200-400 mcg IV, lower if older,
 *      small, coronary disease or arrhythmia; then about 1.6 mcg/kg/day, 75% of that while IV; hydrocortisone first; blankets only
 *      (active warming: vasodilation, shock); treat before labs; hypercapnia, low Na+; T3 5-20 mcg as an add-on.
 *  [F] Bornstein 2016 (PMC4880116): starting T4 can set off an adrenal crisis.
 *  [S] Taylor 2026 (European / British consensus, storm: ETJ260043; myxedema: ETJ260044): iodine at least 1 h after; levothyroxine 200-400 mcg, 100-200 if
 *      small, older or cardiac; hydrocortisone 100 mg, then 50 mg every 6 h. Full texts were not reachable.
 *  [S] Lee 2023 (JAMA Netw Open): PTU vs methimazole, no difference in death or adverse events. [S] Satoh 2016 (Japan): propranolol not
 *      advised in severe heart failure; short-acting beta-1 blockers preferred.
 *  [S] Neck hematoma after thyroid surgery (UK guideline, Iliff 2022): highest risk in the first 6 h; SCOOP; open at the bedside. Low
 *      calcium 1-3 days after surgery; calcium gluconate 1-2 g IV over 10 min (hospital protocol).
 *  [S] Amiodarone: about 6 mg free iodine per 200 mg; both high and low thyroid. Agrees with assets/cardio/dysrhythmias-data.js, where it is an
 *      option for AF with decompensated HF and "thyroid" is listed as long-term toxicity; here: ask before using it in storm.
 *  Teaching assumptions (no source): the vital-sign anchors of the dial (EndoUI TX / TQ), wording of TSH and free T4 bands.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '1h. Thyroid disorders' }],
    end: 'Done with thyroid disorders?',
    next: { pre: 'Next', label: 'Endocrine list', href: '../../index.html#endo-heme-gi-renal-integ' },
    endLinks: [
      { label: 'Related: Adrenal insufficiency (why the steroid goes first)', href: 'adrenal-insufficiency.html', icon: 'gland' },
      { label: 'Related: Dysrhythmias (fast AF, amiodarone)', href: '../cardiovascular/dysrhythmias.html', icon: 'pulse' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Thyroid Disorders',
    lead: 'Thyroid hormone sets the body’s speed. Too much burns the patient up. Too little shuts everything down.',
    eyebrow: 'CCRN test plan · Endocrine 1h',
    format: { type: 'quick', min: 6 },
    hero: ['#12355b', '#5f3dc4', '#d6336c'],
    chips: ['Storm: hot, fast, confused', 'Iodine ≥ 1 h after PTU', 'Myxedema: cold, slow, sleepy', 'Steroid before levothyroxine'],
    sections: [
      { id: 'dial', nav: 'The dial', title: 'The key picture: the thyroid dial', sub: 'Move it and watch the patient.', components: ['dial'] },
      { id: 'treat', nav: 'Two emergencies', title: 'Two emergencies, two orders', sub: 'Treat on suspicion. The order matters.', components: ['crisis', 'sequence'] },
      { id: 'know', nav: 'Must-know', title: 'Must-know and red flags', sub: 'Tap a chip or a card.', components: ['points', 'redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    th: 'Thyroid disorders', ai: 'Adrenal insufficiency', dys: 'Dysrhythmias', temp: 'Thermoregulation', air: 'airway management',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine', icon: 'gland', items: ['h. ' + TP.th, { text: 'a. ' + TP.ai, href: 'adrenal-insufficiency.html' }] },
      { label: 'Cardiovascular · Multisystem', icon: 'heart', items: [{ text: '10. ' + TP.dys, href: '../cardiovascular/dysrhythmias.html' }, '21. ' + TP.temp] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.meds, TP.air] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) dial ---------- */
  D.dial = {
    start: 100,
    zones: [
      { label: 'myxedema coma', mind: 'Coma', tsh: 'Very high', t4: 'Very low', text: '<b>Everything shuts down.</b> Cold, slow, barely breathing, puffy. CO₂ climbs, Na⁺ and glucose fall. An infection may cause <b>no fever</b> at all.' },
      { label: 'low', mind: 'Slow, foggy', tsh: 'High', t4: 'Low', text: '<b>Hypothyroid.</b> Tired, cold, constipated, puffy eyes. Diastolic BP is often up.' },
      { label: 'normal', mind: 'Clear', tsh: 'Normal', t4: 'Normal', text: '<b>Just right.</b> TSH is the pituitary’s voice: it shouts when hormone is low and goes quiet when hormone is high.' },
      { label: 'high', mind: 'Restless', tsh: 'Very low', t4: 'High', text: '<b>Hyperthyroid.</b> Fast pulse, tremor, weight loss, heat. New atrial fibrillation? Check a TSH.' },
      { label: 'thyroid storm', mind: 'Delirious', tsh: 'Very low', t4: 'High', text: '<b>Everything overheats.</b> High fever, HR over 130, AF, vomiting, delirium, then heart failure. The labs look the same as plain hyperthyroid: <b>the patient makes the diagnosis</b>.' }
    ],
    note: 'Teaching model: real patients vary. In pituitary disease TSH does not rise.'
  };

  /* ---------- 2) two emergencies ---------- */
  D.crisis = { tabs: [
    { label: 'Thyroid storm', icon: 'flame', sev: 'critical',
      triggers: [['pill', 'Stopped methimazole or PTU'], ['virus', 'Infection'], ['scalpel', 'Surgery, birth, trauma'], ['flask', 'Iodine: CT contrast, amiodarone']],
      signs: [['thermo', '38 °C or more'], ['pulse', 'HR 130 or more, AF'], ['brain', 'Agitated, delirious'], ['gi', 'Vomiting, diarrhea'], ['lungs', 'Heart failure']],
      steps: [
        { title: 'Support and cool', dose: 'ICU, O₂, fluids, cooling blanket, acetaminophen', why: '<b>No aspirin:</b> it knocks hormone off its carrier protein, so more is free to act. Careful with fluid if the heart is failing.' },
        { title: 'Slow the heart: beta-blocker', dose: 'Propranolol 60–80 mg PO every 4–6 h, or esmolol drip 50–100 mcg/kg/min (after a loading dose if ordered)', why: 'Propranolol also slows T4 → T3. <b>Wet lungs, low BP? Ask first.</b> Collapse is reported. Esmolol is safer to try: it is gone in minutes. Asthma: avoid propranolol.' },
        { title: 'Stop new hormone: PTU or methimazole', dose: 'PTU 500–1,000 mg PO or by tube, then 250 mg every 4 h', why: 'PTU also blocks T4 → T3, so US guidance prefers it. Methimazole (60–80 mg a day) is the other choice; a large US study found similar survival.' },
        { title: 'Steroid', dose: 'Hydrocortisone 300 mg IV, then 100 mg every 8 h', why: 'Slows T4 → T3 and covers a tired adrenal. A 2026 European consensus uses less: 100 mg, then 50 mg every 6 h.' },
        { title: 'Wait at least 1 hour, then iodine', dose: 'Potassium iodide (SSKI) 5 drops PO every 6 h, diluted. Lugol’s is a different strength', why: 'Iodine shuts the gate on stored hormone. But it is also <b>raw material</b>: given first, the gland builds more. (Japan gives both together.)' }
      ],
      note: 'Not responding: cholestyramine, plasma exchange, surgery. <b>Burch-Wartofsky score</b> 45 or more: storm likely. 25–44: on the way. Under 25: unlikely.' },
    { label: 'Myxedema coma', icon: 'snow', sev: 'info',
      triggers: [['pill', 'Stopped levothyroxine'], ['virus', 'Infection'], ['snow', 'Cold weather'], ['heart', 'MI, stroke, surgery'], ['syringe', 'Opioids, sedatives']],
      signs: [['thermo', 'Under 35 °C'], ['heart', 'Slow pulse, low BP'], ['lungs', 'Slow breaths, CO₂ up'], ['brain', 'Sleepy → coma'], ['cube', 'Na⁺ + glucose low']],
      steps: [
        { title: 'Airway and breathing', dose: 'ABG, early ventilation. Avoid sedatives', why: 'Slow breathing and high CO₂ kill first. Big tongue, swollen airway: call for a difficult intubation.' },
        { title: 'Draw labs, don’t wait', dose: 'TSH, free T4, cortisol, glucose, Na⁺, cultures', why: 'Draw cortisol <b>before</b> the steroid if you can do it at once. Treat on suspicion: results come too late.' },
        { title: 'Steroid first', dose: 'Hydrocortisone 100 mg IV, then per order (often 50 mg every 6 h)', why: 'Levothyroxine burns cortisol faster. If the adrenals are weak too, thyroid hormone alone can set off an <b>adrenal crisis</b>. Continue until that is ruled out.' },
        { title: 'Then levothyroxine IV', dose: '200–400 mcg once. Less if older, small or heart disease', why: 'IV because the gut barely absorbs. Next days: about 1.6 mcg/kg, 75% of that while IV. <b>Watch for chest pain and arrhythmia.</b>' },
        { title: 'Warm slowly, find the trigger', dose: 'Ordinary blankets, warm room. Antibiotics if infection is possible', why: '<b>No forced hot air.</b> Fast skin warming opens the vessels and BP collapses.' }
      ],
      note: 'Glucose low: dextrose. BP low: careful fluid, then a pressor. Na⁺ low: <a href="siadh.html#speed">fix it slowly</a> (often 8 in 24 h at most). It can jump once steroid and thyroid hormone are on board. T3 is sometimes added in small doses.' }
  ] };
  D.sequence = {
    title: 'Your turn: safe order', prompt: 'Tap the steps. More than one order works, but some steps <b>must</b> wait.',
    sets: [
      { label: 'Storm', show: ['iod', 'ptu', 'sup', 'wait', 'bb'],
        done: 'The rule to keep: <b>thionamide, 1 hour, iodine</b>.',
        items: [
          { id: 'sup', text: 'O₂, monitor, cooling', after: [], early: '', why: 'Support first, on every emergency.' },
          { id: 'bb', text: 'Beta-blocker', after: ['sup'], early: 'O₂ and monitor on before you slow this heart.', why: 'Lungs clear, BP holding: slow the heart.' },
          { id: 'ptu', text: 'PTU', after: ['sup'], early: 'O₂ and monitor first.', why: 'The factory stops making new hormone.' },
          { id: 'wait', text: 'Wait 1 hour or more', after: ['ptu'], early: 'Wait for what? Block the factory with PTU first.', why: 'The block needs time to work.' },
          { id: 'iod', text: 'Iodine drops', after: ['wait'], early: 'Iodine now would feed the gland. PTU first, then at least 1 hour.', why: 'Now it locks the stored hormone in.' }
        ] },
      { label: 'Myxedema coma', show: ['t4', 'war', 'hc', 'air', 'lab'],
        done: 'The rule to keep: <b>steroid before levothyroxine</b>.',
        items: [
          { id: 'air', text: 'Airway, ventilation', after: [], early: '', why: 'CO₂ is the first killer.' },
          { id: 'lab', text: 'TSH, T4, cortisol', after: ['air'], early: 'Airway first.', why: 'Drawn, sent, and we don’t wait for them.' },
          { id: 'hc', text: 'Hydrocortisone IV', after: ['air', 'lab'], early: 'Airway first, then one quick cortisol tube. Can’t get blood? In real life, give the steroid anyway.', why: 'The adrenals are covered.' },
          { id: 't4', text: 'Levothyroxine IV', after: ['hc'], early: 'Without the steroid this can set off an adrenal crisis.', why: 'Now it is safe to turn the speed up.' },
          { id: 'war', text: 'Plain blankets', after: ['air'], early: 'Airway first.', why: 'Slow, passive warming. Fine at any point after the airway.' }
        ] }
    ]
  };

  /* ---------- 3) must-know + red flags ---------- */
  D.points = { items: [
    { icon: 'pill', label: 'Amiodarone', sev: 'moderate', text: 'It is <b>full of iodine</b> and can push the thyroid either way, even months later. Check TSH before and during. In storm with fast AF: <b>ask before giving it</b>. It is an iodine load: PTU or methimazole first, ideally at least 1 hour before.' },
    { icon: 'clock', label: 'Drugs last longer', sev: 'info', text: 'In myxedema everything clears slowly: opioids, sedatives, digoxin. Small doses, long gaps, watch breathing.' },
    { icon: 'scalpel', label: 'After thyroidectomy', sev: 'severe', text: 'First hours: <b>bleeding into the neck</b>. Days 1–3: <b>low calcium</b>. Voice: weak or hoarse can mean nerve injury. Head up 30°, suction, opening kit at the bedside.' }
  ] };
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'airway', label: 'Neck swelling after surgery', when: 'most often in the first 6 h', sev: 'critical', signs: ['Tight dressing, choking feeling, voice change', 'Stridor and low SpO₂ come <b>late</b>'], do: ['Sit up, O₂, call surgeon + airway team <b>together</b>', 'Airway failing? Trained staff open the wound at the bedside'] },
      { icon: 'bolt', label: 'Tingling lips, then stridor', when: 'days 1–3 after surgery', sev: 'critical', signs: ['Tingling mouth and fingers, cramps, cuff makes the hand spasm', 'Long QT, seizure, laryngospasm'], do: ['Ionized calcium, ECG monitor, call', 'Calcium gluconate 1–2 g IV over 10 min per order'] },
      { icon: 'lungs', label: 'Crash after a beta-blocker', when: 'storm with a weak heart', sev: 'critical', signs: ['BP and pulse drop, crackles, cold skin'], do: ['Stop the drip, call, prepare a pressor', 'Echo before trying again'] },
      { icon: 'virus', label: 'Sore throat on PTU or methimazole', when: 'first weeks', sev: 'severe', signs: ['Fever, mouth sores: <b>no white cells</b>', 'Yellow skin, dark urine: liver injury'], do: ['Hold the drug, call', 'CBC with differential, liver tests'] }
    ]
  };

  /* ---------- 4) quiz ---------- */
  D.quiz = [
    { tag: 'Order', plan: [TP.th, TP.meds],
      q: 'A patient in thyroid storm has just received PTU. When should the nurse expect to give the potassium iodide?',
      options: ['Together with this first PTU dose', 'Only if the TSH is still low tomorrow', 'At least one hour after the PTU dose', 'Before the next beta-blocker dose'], answer: 2,
      why: 'Iodine is raw material. Once PTU has blocked the gland, iodine can only do its good job: lock stored hormone in.' },
    { tag: 'Why first?', plan: [TP.th, TP.ai],
      q: 'A patient with myxedema coma has orders for IV hydrocortisone and IV levothyroxine. Why is hydrocortisone given FIRST?',
      options: ['Levothyroxine can unmask adrenal crisis', 'It warms the patient more quickly', 'It helps the gut absorb levothyroxine', 'Levothyroxine lowers the blood glucose'], answer: 0,
      why: 'Thyroid hormone speeds up cortisol breakdown. With weak adrenals that means shock.' },
    { tag: 'Rewarming', plan: [TP.th, TP.temp],
      q: 'Myxedema coma: temperature 31.4 °C (88.5 °F), HR 42, BP 88/50. Which action by a colleague should the nurse STOP?',
      options: ['Covering the patient with cotton blankets', 'Setting up for an arterial blood gas', 'Warming the room and removing wet linen', 'Turning a forced-air warmer to high'], answer: 3,
      why: 'Fast skin warming opens the vessels and BP collapses. Warm passively and slowly.' },
    { tag: 'Fast heart, wet lungs', plan: [TP.th, TP.dys],
      q: 'Thyroid storm: AF at 156/min, BP 92/58, crackles to mid-lung, SpO₂ 89%. The order reads “propranolol 80 mg by mouth now.” What is the BEST action?',
      options: ['Give it: rate control always comes first', 'Hold it and call about the heart failure', 'Give half and recheck in thirty minutes', 'Hold it and give aspirin for the fever'], answer: 1,
      why: 'Low BP and wet lungs: a long-acting beta-blocker can cause collapse. Raise the O₂ now. The team may choose a short-acting drug with an echo, or synchronized cardioversion if BP is failing. Aspirin frees more hormone.' },
    { tag: 'After surgery', plan: [TP.th, TP.emerg],
      q: 'Four hours after a total thyroidectomy the patient says, “My collar feels tight, I can’t swallow.” The voice is hoarse. SpO₂ is 97%. What should the nurse do FIRST?',
      options: ['Loosen the dressing and recheck in an hour', 'Give calcium gluconate and check a calcium', 'Sit the patient up and call for airway help', 'Give IV morphine for the pain and anxiety'], answer: 2,
      why: 'Bleeding into the neck. Stridor and low SpO₂ come late. Low calcium usually shows on days 1–3, with tingling.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Ross DS, Burch HB, Cooper DS, et al. 2016 American Thyroid Association guidelines for diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis. Thyroid. 2016;26(10):1343-1421. doi:10.1089/thy.2016.0229',
      'De Almeida R, McCalmon S, Cabandugama PK. Clinical review and update on the management of thyroid storm. Mo Med. 2022;119(4):366-371.',
      'Vadini V, Vasistha P, Shalit A, Maraka S. Thyroid storm in pregnancy: a review. Thyroid Res. 2024;17:2.',
      'Dolkar T, Zouetr M, Shankar M, et al. Subclinical hypothyroidism presenting as myxedema coma: case report and literature review. Cureus. 2022;14(6):e25588. doi:10.7759/cureus.25588',
      'Elkattawy S, Dhanoa P, Kotys J, et al. Myxedema coma: case report and literature review. Cureus. 2021;13(5):e15277. doi:10.7759/cureus.15277',
      'Lee SY, Modzelewski KL, Law AC, et al. Comparison of propylthiouracil vs methimazole for thyroid storm in critically ill patients. JAMA Netw Open. 2023;6(4):e238655. doi:10.1001/jamanetworkopen.2023.8655',
      'Iliff HA, El-Boghdadly K, Ahmad I, et al. Management of haematoma after thyroid surgery: systematic review and multidisciplinary consensus guidelines. Anaesthesia. 2022;77(1):82-95. doi:10.1111/anae.15585',
      'Satoh T, Isozaki O, Suzuki A, et al. 2016 guidelines for the management of thyroid storm from the Japan Thyroid Association and Japan Endocrine Society (first edition). Endocr J. 2016;63(12):1025-1064. doi:10.1507/endocrj.EJ16-0336',
      'Taylor P, Okosieme O, Effraimidis G, et al. Management of thyroid emergencies: joint consensus statement on management of thyroid storm. Eur Thyroid J. 2026;15(4):ETJ260043. doi:10.1530/ETJ-26-0043',
      'Taylor P, Gibb F, Medici M, et al. Management of endocrine emergencies: joint consensus statement for management of myxoedema coma. Eur Thyroid J. 2026;15(4):ETJ260044. doi:10.1530/ETJ-26-0044',
      'Jonklaas J, Bianco AC, Bauer AJ, et al. Guidelines for the treatment of hypothyroidism: prepared by the American Thyroid Association task force on thyroid hormone replacement. Thyroid. 2014;24(12):1670-1751. doi:10.1089/thy.2014.0028',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: De Almeida 2022, Vadini 2024, Dolkar 2022 and Elkattawy 2021 were read online. The US, Japanese and 2026 European documents were checked through these reviews or in summaries only, as were the points on neck bleeding, low calcium and amiodarone. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
