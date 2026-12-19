/*
 * Vascular interventions (stents, fem-pop bypass, carotid endarterectomy) — QUICK-format lesson. Page data for ShockUI +
 * LessonUI (formats: notes at the top of assets/shock/shock.js and assets/lesson/lesson.js).
 * Clinical source of truth: 2024 ACC/AHA multisociety guideline for lower extremity peripheral artery disease (Gornik HL,
 * et al.), 2021 AHA/ASA secondary stroke prevention guideline (carotid revascularization; Kleindorfer DO, et al.), 2021 SVS
 * extracranial cerebrovascular disease guideline (AbuRahma AF, et al.), 2022 ACC/AHA aortic disease guideline (EVAR), and the
 * CCRN Exam Handbook bibliography (Hartjes 2023; Perpetua & Keegan 2021; Johnson 2023 AACN Procedure Manual).
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 * Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '16. Vascular interventions' }],
    end: 'Done with vascular interventions?',
    endLinks: [{ label: 'Related: Cardiac catheterization (sheath, access site)', href: 'cardiac-catheterization.html', icon: 'vessel' }, { label: 'Related: Vascular disorders (PAD, ABI, acute limb ischemia, DVT)', href: 'vascular-disorders.html', icon: 'vessel' }]
  };

  /* ---------- page shell (QUICK format: at a glance → must-know → red flags → test) ---------- */
  D.page = {
    title: 'Vascular Interventions',
    lead: 'Stents, bypass grafts and carotid surgery: after any of them, check the pulse, the puncture, the brain and the BP.',
    eyebrow: 'CCRN test plan · Cardiovascular 16',
    format: { type: 'quick', min: 5 },
    hero: ['#08303a', '#0e5f6e', '#15aabf'],
    chips: ['Pulses: compare to baseline', '6 Ps', 'CEA: airway + nerves + neuro', 'BP in the window'],
    sections: [
      { id: 'glance', nav: 'At a glance', title: 'At a glance: 5 procedures', sub: 'Front: what it is. Flip: nursing care after it.', components: ['flashcards'] },
      { id: 'points', nav: 'Must-know', title: '5 must-know nursing points', sub: 'Tap a chip.', components: ['points'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Call now. Tap for signs and the first action.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    vi: 'Vascular interventions (e.g., stents, fem-pop bypass, carotid endarterectomy)',
    vd: 'Vascular disorders (e.g., arterial/venous stenosis)',
    aortic: 'Aortic aneurysm, dissection, rupture (i.e. thoracic, abdominal)',
    comp: 'Compartment syndrome',
    stroke: 'Stroke (e.g., hemorrhagic, ischemic)',
    endo: 'endovascular procedures',
    periop: 'pre- and post-operative care',
    access: 'vascular access',
    airway: 'airway management',
    compN: 'compartment syndrome',
    bleed: 'bleeding and clotting disorders',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['16. ' + TP.vi, '15. ' + TP.vd, '2. ' + TP.aortic] },
      { label: 'Musculoskeletal · Neurological', icon: 'brain', items: ['1a. ' + TP.comp, '2d. ' + TP.stroke] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.hemo] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.endo, TP.periop, TP.access, TP.airway, TP.compN, TP.bleed] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Cardiovascular is 13% of the exam.'
  };

  /* ---------- small pictures for the cards (viewBox 200x110) ---------- */
  var LEG = '<path d="M6 30 C60 24 104 30 134 38 L172 44 L194 38 L196 62 L170 70 L130 72 C96 78 56 86 6 88Z" fill="#f1d0bd" stroke="#b88a74" stroke-width="1.5"/>';
  var ART = '<path d="M10 56 C60 55 104 57 166 58" fill="none" stroke="#e03131" stroke-width="6" stroke-linecap="round"/>';
  function txt(x, y, t, a) { return '<text x="' + x + '" y="' + y + '" font-size="10" font-weight="700" fill="#52637a"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; }
  function svg(inner, label) { return '<svg viewBox="0 0 200 110" role="img" aria-label="' + label + '">' + inner + '</svg>'; }
  var ART_STENT = svg(LEG + ART + '<g stroke="#1c7ed6" stroke-width="1.6" fill="none"><rect x="70" y="51" width="34" height="11" rx="2" fill="#a5d8ff"/><path d="M74 51l6 11M80 51l6 11M86 51l6 11M92 51l6 11M98 51l6 11M80 51l-6 11M86 51l-6 11M92 51l-6 11M98 51l-6 11M104 51l-6 11"/></g>' +
    '<path d="M22 66 l-8 22" stroke="#495057" stroke-width="2" stroke-dasharray="3 2"/>' + txt(4, 104, 'groin access') + txt(87, 46, 'stent', 'middle') + txt(150, 100, 'SFA / iliac', 'middle'), 'Leg artery with a stent');
  var ART_BYPASS = svg(LEG + ART + '<path d="M70 57 H124" stroke="#343a40" stroke-width="7"/><path d="M44 54 C62 14 114 14 138 54" fill="none" stroke="#2f9e44" stroke-width="5" stroke-linecap="round"/>' +
    txt(97, 76, 'blocked', 'middle') + txt(91, 18, 'graft (vein or prosthetic)', 'middle') + txt(30, 102, 'femoral') + txt(150, 102, 'popliteal', 'middle'), 'Femoral to popliteal bypass graft around a blocked artery');
  var NECK = '<circle cx="62" cy="26" r="22" fill="#f1d0bd" stroke="#b88a74" stroke-width="1.5"/><path d="M48 44 L44 110 H112 L98 44Z" fill="#f1d0bd" stroke="#b88a74" stroke-width="1.5"/>' +
    '<g fill="none" stroke="#e03131" stroke-width="6" stroke-linecap="round"><path d="M82 108 V66"/><path d="M82 66 C76 52 72 40 70 30"/><path d="M82 66 C90 54 96 44 100 36"/></g>';
  var ART_CEA = svg(NECK + '<path d="M104 52 L96 100" stroke="#495057" stroke-width="2" stroke-dasharray="4 3"/><ellipse cx="80" cy="60" rx="5" ry="8" fill="#ffe066" stroke="#e67700" stroke-dasharray="2 2"/>' +
    txt(106, 70, 'incision') + txt(114, 30, 'internal +') + txt(114, 42, 'external carotid') + txt(114, 92, 'plaque out'), 'Carotid endarterectomy through a neck incision');
  var ART_CAS = svg(NECK + '<g stroke="#1c7ed6" stroke-width="1.5" fill="#a5d8ff"><path d="M78 76 L74 46 L82 46 L86 76Z"/></g><path d="M75 52h8M75 58h9M76 64h9M77 70h9" stroke="#1c7ed6" stroke-width="1.2"/>' +
    '<path d="M140 104 C120 104 100 106 86 100" stroke="#495057" stroke-width="2" stroke-dasharray="3 2" fill="none"/>' + txt(112, 40, 'stent across') + txt(112, 52, 'the bifurcation') + txt(112, 92, 'femoral or neck'), 'Carotid artery stent');
  var ART_EVAR = svg('<path d="M100 4 V36" stroke="#9c4a40" stroke-width="18" stroke-linecap="round"/><ellipse cx="100" cy="58" rx="26" ry="24" fill="#ffc9c9" stroke="#c92a2a" stroke-width="2"/>' +
    '<path d="M100 8 V60 L84 104 M100 60 L116 104" fill="none" stroke="#1c7ed6" stroke-width="9" stroke-linejoin="round"/><path d="M100 8 V60 L84 104 M100 60 L116 104" fill="none" stroke="#a5d8ff" stroke-width="5" stroke-linejoin="round"/>' +
    txt(130, 30, 'renal arteries') + txt(132, 62, 'aneurysm sac') + txt(132, 74, '(excluded)') + txt(4, 104, 'both groins'), 'Endovascular stent-graft inside an abdominal aortic aneurysm');

  /* ---------- 1) at a glance: flip deck ---------- */
  D.flashcards = {
    labels: { tap: 'Tap a card to flip it', flipAll: 'Flip all', flipBack: 'Flip back' },
    items: [
      { id: 'pta', title: 'Angioplasty + stent', sub: 'PTA · iliac / SFA', icon: 'vessel', tag: 'endo', art: ART_STENT,
        front: 'A balloon opens the narrowed artery; a <b>stent</b> holds it open. Access through the femoral (or radial) artery.',
        back: { groups: [
          { label: 'Check', icon: 'pulse', sev: 'info', items: ['Site + distal pulses (Doppler) q15 min ×4, q30 min ×2, then hourly (per protocol)', 'Compare to the <b>pre-procedure baseline</b> and the other leg'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['Leg straight, HOB ≤ 30° for 2–6 h (less with a closure device)', 'Antiplatelets (often <b>DAPT</b>) + statin; hydrate (contrast)'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['Expanding hematoma, lost pulse, <b>back / flank pain + ↓ BP</b> (retroperitoneal bleed)'] }
        ] } },
      { id: 'fempop', title: 'Fem-pop bypass', sub: 'open surgery', icon: 'scalpel', tag: 'open', art: ART_BYPASS,
        front: 'A <b>vein</b> (great saphenous) or prosthetic graft routes blood from the femoral to the popliteal artery around a blockage.',
        back: { groups: [
          { label: 'Check', icon: 'pulse', sev: 'info', items: ['<b>Pulses / Doppler hourly</b>; color, warmth, movement, sensation', 'Calf pain + tense swelling = <b>compartment syndrome</b> (reperfusion)'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['No knee flexion &gt; 90°, no pillow under the knee, no crossed legs', 'Elevate for edema only if perfusion is good; wound care; antiplatelet + statin'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['<b>Lost pulse / Doppler signal</b>, cool pale leg, new pain (graft occlusion)'] }
        ] } },
      { id: 'cea', title: 'Carotid endarterectomy', sub: 'CEA · open', icon: 'neck', tag: 'open', art: ART_CEA,
        front: 'Plaque is cut out of the carotid bifurcation through a neck incision. Prevents stroke in symptomatic / severe stenosis.',
        back: { groups: [
          { label: 'Check', icon: 'brain', sev: 'info', items: ['<b>Neuro checks</b>: LOC, pupils, grip, speech, facial symmetry', '<b>Neck + airway</b>: swelling, tracheal deviation, stridor', '<b>Cranial nerves</b>: tongue deviation (hypoglossal), hoarseness (recurrent laryngeal), lip droop (facial), swallow'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['BP in the ordered window (avoid HTN: <b>hyperperfusion</b>, bleeding; avoid ↓ BP: stroke)', 'HOB up; swallow screen before PO; continue aspirin'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['<b>Neck hematoma / stridor</b> (airway emergency)', 'New deficit, severe one-sided headache, seizure'] }
        ] } },
      { id: 'cas', title: 'Carotid stenting', sub: 'CAS · TCAR', icon: 'vessel', tag: 'endo', art: ART_CAS,
        front: 'A stent across the carotid bifurcation (femoral access, or a small neck incision = TCAR) with embolic protection.',
        back: { groups: [
          { label: 'Check', icon: 'heart', sev: 'info', items: ['Neuro checks; access site + pulses', '<b>HR and BP</b>: the stent stretches the carotid sinus'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['<b>Bradycardia / hypotension</b>: atropine, fluids, vasopressor per order', '<b>DAPT</b> (aspirin + clopidogrel): bleeding precautions'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['New deficit; HR &lt; 50 or SBP &lt; 90 with symptoms; hyperperfusion signs'] }
        ] } },
      { id: 'evar', title: 'EVAR', sub: 'AAA stent-graft', icon: 'vessel', tag: 'endo', art: ART_EVAR,
        front: 'A bifurcated stent-graft through both femoral arteries seals the aneurysm off from the circulation.',
        back: { groups: [
          { label: 'Check', icon: 'pulse', sev: 'info', items: ['Both groins + leg pulses', 'UO, creatinine (contrast); temperature'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['Fever / ↑ WBC first days: often <b>post-implant syndrome</b>', 'Teach: <b>lifelong imaging</b> for endoleak'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['Back / flank pain + ↓ BP + ↓ Hgb (retroperitoneal bleed)', 'Cold pulseless leg (limb occlusion)'] }
        ] } }
    ]
  };

  /* ---------- 2) five must-know points ---------- */
  D.points = {
    items: [
      { icon: 'pulse', label: 'Pulses vs baseline', sev: 'info', text: 'Mark the pulse, use a <b>Doppler</b>, compare to the pre-procedure check and the other limb. A <b>new loss</b> of a pulse or Doppler signal = call now.' },
      { icon: 'drop', label: 'Puncture site', sev: 'severe', text: 'Bleeding → <b>firm pressure just above the skin puncture</b> (over the arterial entry). Hidden bleeding = <b>retroperitoneal</b>: back / flank pain, ↓ BP, ↑ HR, ↓ Hgb.' },
      { icon: 'legs', label: '6 Ps + compartment', sev: 'critical', text: 'Pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia. After revascularization, <b>pain on passive stretch</b> is the early sign of compartment syndrome; pulses are lost late.' },
      { icon: 'brain', label: 'CEA: brain, airway, nerves', sev: 'critical', text: 'Neuro checks, <b>neck hematoma → airway</b>, and cranial nerves: tongue deviates <b>toward</b> the injured hypoglossal side; hoarseness = recurrent laryngeal.' },
      { icon: 'gauge', label: 'BP window + antiplatelets', sev: 'moderate', text: 'Too high → bleeding and <b>hyperperfusion syndrome</b> (headache, seizure, ICH). Too low → graft thrombosis, stroke. Antiplatelets + statin continue: watch for bleeding.' }
    ]
  };

  /* ---------- 3) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'pulse', label: 'Graft / stent occlusion', when: 'Acute limb ischemia', sev: 'critical',
        signs: ['Lost pulse or Doppler signal', 'Cold, pale, painful, numb leg'],
        do: ['Notify surgeon STAT (thrombectomy / return to OR)', 'Leg level or slightly dependent; heparin per order'] },
      { icon: 'legs', label: 'Compartment syndrome', when: 'Hours after revascularization (reperfusion)', sev: 'critical',
        signs: ['Pain out of proportion, <b>pain on passive stretch</b>', 'Tense, swollen calf; paresthesia; pulses may still be present'],
        do: ['Loosen dressings; limb at heart level (not elevated)', 'Notify: compartment pressure, <b>fasciotomy</b>; watch K⁺, CK, urine (rhabdo)'] },
      { icon: 'blood', label: 'Retroperitoneal bleed', when: 'Femoral access', sev: 'critical',
        signs: ['Back / flank / groin pain', '↓ BP, ↑ HR, ↓ Hgb; site may look fine'],
        do: ['Notify; fluids / blood; CT', 'Hold anticoagulant per order; flat'] },
      { icon: 'drop', label: 'Hematoma · pseudoaneurysm', when: 'Groin site', sev: 'severe',
        signs: ['Expanding firm swelling', 'Pulsatile mass with a <b>bruit</b> (pseudoaneurysm)'],
        do: ['Firm pressure above the puncture; mark the edges', 'Notify (ultrasound; thrombin injection or repair)'] },
      { icon: 'airway', label: 'Neck hematoma', when: 'After CEA', sev: 'critical',
        signs: ['Neck swelling, tracheal deviation', 'Stridor, dysphagia, anxiety, ↓ SpO₂'],
        do: ['<b>Call surgeon + rapid response now</b>; HOB up', 'Airway equipment at bedside; incision may need opening'] },
      { icon: 'brain', label: 'Stroke · hyperperfusion', when: 'After CEA / CAS', sev: 'critical',
        signs: ['New weakness, aphasia, facial droop', 'Severe one-sided headache, seizure, ↑ BP'],
        do: ['Stroke alert; neuro checks', 'BP control to the ordered target'] },
      { icon: 'heart', label: 'Bradycardia · hypotension', when: 'After carotid stenting', sev: 'severe',
        signs: ['HR &lt; 50, SBP &lt; 90, dizziness'],
        do: ['Atropine, fluids, vasopressor per order', 'Continuous ECG'] }
    ]
  };

  /* ---------- 4) test ---------- */
  D.quiz = [
    { tag: 'After CEA', plan: [TP.vi, TP.airway],
      q: 'Two hours after a left carotid endarterectomy, the patient has new neck swelling, is anxious and has inspiratory stridor. What is the PRIORITY?',
      options: ['Call the surgeon and rapid response now; prepare for emergent airway and hematoma evacuation', 'Apply an ice pack and recheck in 30 minutes', 'Give a nebulized bronchodilator', 'Lower the head of bed to flat'], answer: 0,
      why: 'An expanding neck hematoma compresses the airway. It is a surgical airway emergency: get help, keep the HOB up, have airway equipment ready; the incision may need to be opened.' },
    { tag: 'Cranial nerves', plan: [TP.vi, TP.periop],
      q: 'After a right carotid endarterectomy, the patient\'s tongue deviates to the right when protruded. The nurse recognizes injury to which nerve?',
      options: ['Right hypoglossal nerve (CN XII)', 'Right facial nerve (CN VII)', 'Right recurrent laryngeal nerve', 'Left glossopharyngeal nerve (CN IX)'], answer: 0,
      why: 'A hypoglossal injury makes the tongue deviate TOWARD the injured side. Hoarseness = recurrent laryngeal (vagus); a drooping lip corner = marginal mandibular branch of the facial nerve. Check swallowing before giving anything by mouth.' },
    { tag: 'Reperfusion', plan: [TP.vi, TP.compN],
      q: 'Eight hours after a femoral-popliteal bypass, the patient has severe calf pain despite opioids and pain when the toes are passively flexed. The pedal pulse is present by Doppler. The nurse should FIRST:',
      options: ['Notify the surgeon about suspected compartment syndrome', 'Elevate the leg on two pillows', 'Reassure: a present pulse rules out ischemia', 'Apply a compression wrap to reduce swelling'], answer: 0,
      why: 'Reperfusion edema can cause compartment syndrome; pain on passive stretch is the early sign and pulses are often still present. It needs compartment pressures and fasciotomy. Do not elevate above heart level or wrap tightly.' },
    { tag: 'Carotid stent', plan: [TP.vi, TP.endo, TP.hemo],
      q: 'One hour after carotid artery stenting, HR is 42/min and BP 84/46 mmHg. The patient is dizzy but alert. Which order should the nurse anticipate?',
      options: ['Atropine IV and an IV fluid bolus', 'Nicardipine infusion', 'Metoprolol IV', 'Hold all fluids and recheck in 1 hour'], answer: 0,
      why: 'Stent stretch on the carotid sinus (baroreceptor) causes bradycardia and hypotension. Treat with atropine, fluids and, if needed, a vasopressor.' },
    { type: 'sata', tag: 'After a femoral stent', plan: [TP.vi, TP.access, TP.bleed],
      q: 'After an iliac stent via the right femoral artery, which findings need IMMEDIATE notification? Select all that apply.',
      options: ['Loss of the right dorsalis pedis Doppler signal', 'New right flank pain with BP 88/52', 'Groin hematoma growing past the marked edges', 'Mild groin tenderness, pulses unchanged', 'A pulsatile groin mass with a bruit'], answer: [0, 1, 2, 4],
      why: 'Lost Doppler signal = acute occlusion; flank pain + hypotension = retroperitoneal bleed; an expanding hematoma or a pulsatile mass with a bruit (pseudoaneurysm) needs intervention. Mild tenderness with stable pulses is expected.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS guideline for the management of lower extremity peripheral artery disease: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(24):e1313-e1410.',
      'Kleindorfer DO, Towfighi A, Chaturvedi S, et al. 2021 guideline for the prevention of stroke in patients with stroke and transient ischemic attack: a guideline from the American Heart Association/American Stroke Association. Stroke. 2021;52(7):e364-e467.',
      'AbuRahma AF, Avgerinos ED, Chang RW, et al. Society for Vascular Surgery clinical practice guidelines for management of extracranial cerebrovascular disease. J Vasc Surg. 2022;75(1S):4S-22S.',
      'Isselbacher EM, Preventza O, Hamilton Black J III, et al. 2022 ACC/AHA guideline for the diagnosis and management of aortic disease: a report of the American Heart Association/American College of Cardiology Joint Committee on Clinical Practice Guidelines. Circulation. 2022;146(24):e334-e482.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Perpetua EM, Keegan P. Cardiac Nursing. 7th ed. Philadelphia, PA: Lippincott Williams & Wilkins; 2021.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Revascularization and antiplatelet therapy follow the 2024 ACC/AHA PAD guideline; carotid revascularization follows the 2021 AHA/ASA and SVS guidelines. Site-check frequency, bed-rest time and BP windows vary by device, procedure and protocol. Verify against current editions and local protocols.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
