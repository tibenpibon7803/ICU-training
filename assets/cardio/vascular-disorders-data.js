/*
 * Vascular disorders (arterial / venous stenosis: PAD, chronic venous disease, acute limb ischemia, DVT, carotid and renal
 * artery stenosis) — QUICK-format lesson. Page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of
 * assets/shock/shock.js, assets/cardio/cardio.js (classify, calc) and assets/lesson/lesson.js (points, redflags)).
 * No new components: the key picture is a `classify` deck whose leg drawing is a picture type ('limb') registered below
 * through the public hook CardioUI.addVis (only this page uses it); the ABI calculator is the `calc` component.
 * Clinical source of truth: 2024 ACC/AHA multisociety lower extremity PAD guideline (Gornik: ABI ≤ 0.90 abnormal,
 * 0.91–0.99 borderline, 1.00–1.40 normal, > 1.40 noncompressible → toe-brachial index; acute limb ischemia = emergency,
 * heparin, urgent revascularization, watch for compartment syndrome), CHEST VTE guideline 2nd update (Stevens 2021) and
 * ASH VTE treatment guideline (Ortel 2020) (anticoagulation, DOAC preferred, early ambulation), 2021 AHA/ASA secondary
 * stroke prevention guideline (Kleindorfer: TIA work-up, CEA for symptomatic 70–99% stenosis, ideally within 2 weeks),
 * 2025 AHA/ACC high blood pressure guideline (Jones: renal artery stenosis as a secondary cause), SVS/AVF venous leg ulcer
 * guideline (O'Donnell 2014: compression after ABI), ESVS 2022 chronic venous disease guideline (De Maeseneer) and the AACN Core Curriculum (Hartjes 2023).
 * Overlap is linked, not repeated: stents, bypass, CEA / carotid stent care → vascular-interventions.html; aneurysm and
 * dissection → aortic.html; massive PE → ../shock/obstructive.html#pe. Test-plan wording in D.exam and quiz `plan` tags is
 * quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026. Teaching values only; fictional patients.
 * ABI = higher ankle pressure (DP or PT) of that leg ÷ higher brachial SBP of the two arms (rounded to 2 decimals).
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '15. Vascular disorders' }],
    end: 'Done with vascular disorders?',
    endLinks: [
      { label: 'Related: Vascular interventions (stents, fem-pop bypass, CEA)', href: 'vascular-interventions.html', icon: 'vessel' },
      { label: 'Related: Aortic aneurysm and dissection', href: 'aortic.html', icon: 'vessel' },
      { label: 'Related: Massive PE in Obstructive shock', href: '../shock/obstructive.html#pe', icon: 'block' }
    ]
  };

  /* ---------- page shell (QUICK format: key picture → ABI → nursing actions → red flags → test) ---------- */
  D.page = {
    title: 'Vascular Disorders',
    lead: 'Artery or vein? Narrowed or clotted? The leg tells you: pain, pulses, skin and swelling.',
    eyebrow: 'CCRN test plan · Cardiovascular 15',
    format: { type: 'quick', min: 5 },
    hero: ['#0b2545', '#5a1d3a', '#e03131'],
    chips: ['Arterial: keep legs down', 'Venous: legs up', 'ABI ≤ 0.90 = PAD', 'Cold, pale, pulseless = emergency'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: artery or vein?', sub: 'Tap a problem and watch the leg change. "Compare both" lines them up.', components: ['classify'] },
      { id: 'abi', nav: 'ABI', title: 'Ankle-brachial index', sub: 'Move the sliders or tap an example patient.', components: ['calc'] },
      { id: 'actions', nav: 'Nursing actions', title: '5 nursing actions', sub: 'Tap a chip.', components: ['points'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Call now. Tap for signs and the first action.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    vd: 'Vascular disorders (e.g., arterial/venous stenosis)',
    vi: 'Vascular interventions (e.g., stents, fem-pop bypass, carotid endarterectomy)',
    pe: 'Acute pulmonary embolus',
    comp: 'Compartment syndrome',
    stroke: 'Stroke (e.g., hemorrhagic, ischemic)',
    aki: 'Acute kidney injury (AKI), acute tubular necrosis (ATN)',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    endo: 'endovascular procedures',
    bleed: 'bleeding and clotting disorders',
    compN: 'compartment syndrome',
    mob: 'early mobility'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['15. ' + TP.vd, '16. ' + TP.vi] },
      { label: 'Other body systems', icon: 'brain', items: ['Respiratory 2. ' + TP.pe, 'Renal 4a. ' + TP.aki, 'Musculoskeletal 1a. ' + TP.comp, 'Neurological 2d. ' + TP.stroke] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.hemo] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.endo, TP.bleed, TP.compN, TP.mob] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: endovascular procedures is listed under Cardiovascular; bleeding and clotting disorders under Hematology and Immunology; compartment syndrome and early mobility under Musculoskeletal. Cardiovascular is 13% of the exam.'
  };

  /* ---------- key picture: one leg, redrawn per problem (picture type 'limb', viewBox 236x230) ---------- */
  // kind: 'pad' (chronic arterial), 'venous' (chronic venous disease), 'ali' (acute limb ischemia), 'dvt'
  function limbSVG(v) {
    var k = v.kind;
    var swollen = k === 'venous' || k === 'dvt';
    // leg outline (front view, right leg; foot points right). Swollen legs get a wider calf and ankle.
    var leg = swollen ?
      'M54 6 C50 52 50 96 60 136 C64 156 66 174 70 190 C70 204 74 216 84 222 L164 224 C178 224 180 210 168 203 C150 194 126 188 112 180 C114 158 124 118 126 62 L126 6 Z' :
      'M58 6 C56 56 60 100 68 140 C71 158 72 176 75 190 C75 204 78 216 86 221 L164 223 C177 223 179 210 167 203 C150 195 126 189 108 181 C108 158 112 116 120 60 L122 6 Z';
    var skin = { pad: '#f4e6df', venous: '#efc9b4', ali: '#eef1f6', dvt: '#f3b3a6' }[k] || '#f1d0bd';
    var edge = { pad: '#b9a39a', venous: '#b07a60', ali: '#8c9bb3', dvt: '#c25b4b' }[k] || '#b88a74';
    var s = '<path d="' + leg + '" fill="' + skin + '" stroke="' + edge + '" stroke-width="1.6"/>';
    // vessels: artery (red) and vein (blue) run down the leg into the foot
    var art = 'M84 8 C82 60 84 110 86 150 C87 170 88 186 96 198 L150 212';
    var vein = 'M100 8 C100 60 98 110 96 150 C95 170 96 182 104 192 L146 204';
    var aCol = '#e03131', vW = k === 'venous' ? 5 : 3.5;
    s += '<path d="' + vein + '" fill="none" stroke="#1c7ed6" stroke-width="' + vW + '" stroke-linecap="round"' + (k === 'venous' ? ' stroke-dasharray="9 3"' : '') + '/>';
    if (k === 'ali') {        // flow stops at the clot: the artery below it is drawn faded
      s += '<path d="M84 8 C82 60 84 100 85 118" fill="none" stroke="' + aCol + '" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M85 124 C86 140 86 150 86 150 C87 170 88 186 96 198 L150 212" fill="none" stroke="#e03131" stroke-opacity=".25" stroke-width="3.5" stroke-dasharray="3 3"/>';
    } else s += '<path d="' + art + '" fill="none" stroke="' + aCol + '" stroke-width="3.5" stroke-linecap="round"/>';
    function t(x, y, txt, col, a) { return '<text x="' + x + '" y="' + y + '" font-size="14" font-weight="750" fill="' + (col || '#3b4a5e') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + txt + '</text>'; }
    function pulse(st) {      // dorsalis pedis mark on the top of the foot: true = present (green check), 'weak' (amber dash), false = absent (red X)
      var col = st === 'weak' ? '#e67700' : st ? '#2f9e44' : '#c92a2a';
      return '<circle cx="128" cy="201" r="7" fill="#fff" stroke="' + col + '" stroke-width="2"/>' +
        (st === 'weak' ? '<path d="M124 201h8" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round"/>' :
          st ? '<path d="M124.5 201l2.5 3 5-6" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round"/>' : '<path d="M125 198l6 6M131 198l-6 6" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round"/>');
    }
    if (k === 'pad') {
      s += '<path d="M80 84 C84 90 88 90 90 84" fill="#ffd43b" stroke="#e67700" stroke-width="1.2"/><path d="M80 98 C84 92 88 92 90 98" fill="#ffd43b" stroke="#e67700" stroke-width="1.2"/>' +
        '<circle cx="166" cy="213" r="5.5" fill="#fff" stroke="#495057" stroke-width="2"/><circle cx="166" cy="213" r="2.6" fill="#868e96"/>' + pulse('weak') +
        t(4, 96, 'plaque', '#e67700') + t(130, 60, 'pale, cool') + t(130, 76, 'hairless') + t(136, 184, 'weak pulse', '#e67700') + t(234, 240, 'toe ulcer', '#495057', 'end');
    } else if (k === 'venous') {
      s += '<path d="M66 160 C78 168 104 168 116 158 L114 188 C100 194 80 194 72 190 Z" fill="#8d4b2b" fill-opacity=".38"/>' +
        '<path d="M76 182 c4 -6 10 -4 12 0 c3 5 -2 9 -7 8 c-4 0 -7 -3 -5 -8z" fill="#e8590c" stroke="#a61e4d" stroke-width="1"/>' +
        '<g fill="none" stroke="#1c7ed6" stroke-width="1.6"><path d="M92 120 c-5 -4 -5 -10 0 -12"/><path d="M104 128 c5 -4 5 -10 0 -12"/></g>' + pulse(true) +
        t(130, 60, 'swollen') + t(130, 76, 'big veins') + t(4, 150, 'brown') + t(4, 166, 'stain') + t(4, 240, 'ankle ulcer', '#a61e4d') + t(136, 184, 'pulse', '#2f9e44');
    } else if (k === 'ali') {
      s += '<g fill="#a5b4cc" fill-opacity=".55"><ellipse cx="88" cy="168" rx="9" ry="5"/><ellipse cx="102" cy="184" rx="7" ry="4"/><ellipse cx="128" cy="210" rx="9" ry="4"/><ellipse cx="152" cy="214" rx="7" ry="3.5"/><ellipse cx="80" cy="200" rx="6" ry="4"/></g>' +
        '<ellipse cx="85" cy="121" rx="5.5" ry="7" fill="#7f1d1d"/>' + pulse(false) +
        t(4, 120, 'clot', '#7f1d1d') + t(130, 60, 'sudden', '#c92a2a') + t(130, 76, 'cold, white') + t(130, 92, 'mottled') + t(136, 184, 'no pulse', '#c92a2a');
    } else if (k === 'dvt') {
      s += '<ellipse cx="97" cy="130" rx="5" ry="11" fill="#1e3a8a"/>' + pulse(true) +
        t(4, 134, 'clot', '#1e3a8a') + t(130, 60, 'one leg:') + t(130, 76, 'swollen, red') + t(130, 92, 'warm, tender') + t(136, 184, 'pulse', '#2f9e44');
    }
    var lab = { pad: 'Leg with chronic arterial disease: plaque narrows the artery; pale, cool, hairless skin; weak foot pulse; small round ulcer on the toe tip',
      venous: 'Leg with chronic venous disease: swollen, dilated veins, brown staining and a shallow ulcer above the inner ankle; foot pulse present',
      ali: 'Leg with acute limb ischemia: a clot blocks the artery; below it the leg is white, cold and mottled with no foot pulse',
      dvt: 'Leg with deep vein thrombosis: a clot in the deep vein; the whole leg is swollen, red and warm; foot pulse present' }[k] || 'Leg';
    return '<svg class="cl-svg" viewBox="0 0 236 244" role="img" aria-label="' + lab + '" style="max-width:220px">' + s + '</svg>';
  }
  if (window.CardioUI && window.CardioUI.addVis) window.CardioUI.addVis('limb', limbSVG);

  /* ---------- 1) key picture: arterial vs venous (classify) ---------- */
  D.classify = {
    label: 'Problem type',
    sets: [
      { id: 'chronic', label: 'Chronic', sub: 'PAD vs venous', icon: 'legs', compareLabel: 'Compare both',
        rows: [{ key: 'pain', label: 'Pain' }, { key: 'pulse', label: 'Pulses' }, { key: 'skin', label: 'Skin' }, { key: 'ulcer', label: 'Ulcer' }, { key: 'pos', label: 'Position' }, { key: 'tx', label: 'Treat' }],
        items: [
          { id: 'pad', label: 'Peripheral artery disease (PAD)', short: 'Arterial', sub: 'PAD', sev: 'severe', vis: { type: 'limb', kind: 'pad' },
            text: 'Plaque <b>narrows the artery</b>: not enough blood gets down to the foot.',
            rows: { pain: '<b>Claudication</b>: calf cramps with walking, gone after a few minutes of rest. Late: <b>rest pain</b> at night, eased by hanging the foot down.',
              pulse: '<b>Weak or absent</b>; slow capillary refill. ABI ≤ 0.90.',
              skin: 'Pale when raised, red when hanging (<b>dependent rubor</b>); cool, shiny, hairless; thick nails.',
              ulcer: 'Toes, heel, pressure points. Round, <b>punched-out</b>, pale or black base, dry, painful.',
              pos: '<b>Legs level or slightly down.</b> Do not elevate. No compression until the ABI is known.',
              tx: 'Stop smoking, walking program, antiplatelet + high-intensity statin, foot care. Revascularize for rest pain or tissue loss.' } },
          { id: 'venous', label: 'Chronic venous disease', short: 'Venous', sub: 'insufficiency', sev: 'moderate', vis: { type: 'limb', kind: 'venous' },
            text: 'Leaky vein valves (often after an old DVT) let blood <b>pool in the leg</b>.',
            rows: { pain: 'Aching, heavy legs, worse after standing, <b>better with elevation</b>.',
              pulse: '<b>Present</b> (may be hard to feel through the edema).',
              skin: '<b>Edema</b>, brown staining (hemosiderin), stasis dermatitis, varicose veins; warm.',
              ulcer: 'Above the <b>inner ankle</b> (gaiter area). Shallow, irregular, red base, <b>lots of drainage</b>, less painful.',
              pos: '<b>Elevate</b> the legs above heart level.',
              tx: '<b>Compression</b> (once arterial disease is ruled out), walking, wound care, elevation.' } }
        ] },
      { id: 'acute', label: 'Acute clot', sub: 'artery vs vein', icon: 'clot', compareLabel: 'Compare both',
        rows: [{ key: 'cause', label: 'Cause' }, { key: 'look', label: 'Look' }, { key: 'pulse', label: 'Pulses' }, { key: 'risk', label: 'Danger' }, { key: 'do', label: 'Do' }],
        items: [
          { id: 'ali', label: 'Acute limb ischemia', short: 'Arterial clot', sub: 'emergency', sev: 'critical', vis: { type: 'limb', kind: 'ali', note: 'Minutes to hours' },
            text: 'A clot <b>suddenly blocks</b> a leg artery. The muscle and nerves start dying within hours.',
            rows: { cause: 'Embolus from the heart (<b>AF</b>, recent MI) or a clot on a plaque or graft.',
              look: 'The <b>6 Ps</b>: pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia (cold).',
              pulse: '<b>Absent</b>; Doppler signal faint or lost (lost = threatened limb).',
              risk: 'Limb loss. Numbness or weakness = threatened limb. After the flow returns: <b>compartment syndrome</b>, ↑ K⁺, myoglobin.',
              do: 'Call vascular surgery <b>STAT</b>, <b>IV heparin</b> per order, leg level or slightly down, no heat, NPO.' } },
          { id: 'dvt', label: 'Deep vein thrombosis (DVT)', short: 'Venous clot', sub: 'DVT', sev: 'severe', vis: { type: 'limb', kind: 'dvt', note: 'Hours to days' },
            text: '<b>Virchow triad</b>: stasis + vessel wall injury + hypercoagulability.',
            rows: { cause: 'Immobility, surgery, trauma, central lines, cancer, pregnancy, estrogen, prior VTE.',
              look: 'One leg <b>swollen</b> (calf larger), red, warm, tender. Often no signs.',
              pulse: '<b>Present.</b>',
              risk: '<b>PE.</b> Rarely, total venous blockage swells the leg until arterial flow stops (phlegmasia).',
              do: 'Wells score → D-dimer or ultrasound. <b>Anticoagulate</b>. No massage. Walk once anticoagulated.' } }
        ] },
      { id: 'other', label: 'Other stenoses', sub: 'carotid · renal', icon: 'vessel', compareLabel: 'Compare both',
        rows: [{ key: 'clue', label: 'Clues' }, { key: 'check', label: 'Check' }, { key: 'tx', label: 'Treat' }],
        items: [
          { id: 'carotid', label: 'Carotid artery stenosis', short: 'Carotid', sub: 'stroke risk', sev: 'severe',
            text: 'Plaque at the carotid bifurcation sends emboli to the brain or eye.',
            rows: { clue: '<b>TIA</b>: sudden one-sided weakness, numbness, aphasia; <b>amaurosis fugax</b> (a "curtain" over one eye, same side as the stenosis). Carotid bruit (may be absent).',
              check: 'A TIA is an emergency: <b>same-day</b> neuro exam and carotid imaging.',
              tx: 'Antiplatelet, statin, BP control. Symptomatic severe stenosis: <b>CEA or stent</b>, ideally within 2 weeks. <a href="vascular-interventions.html">Care after CEA / stent</a>.' } },
          { id: 'renal', label: 'Renal artery stenosis', short: 'Renal', sub: 'resistant HTN', sev: 'moderate',
            text: 'The kidney senses low flow and turns on <b>renin</b>: BP climbs.',
            rows: { clue: '<b>Resistant HTN</b>, abdominal or flank bruit, flash pulmonary edema, low K⁺.',
              check: 'After an <b>ACE inhibitor or ARB</b>: creatinine and K⁺. A rise &gt; 30% is a clue to renal artery stenosis (both kidneys, or a single working kidney): hold and notify.',
              tx: 'BP drugs + statin + antiplatelet; stent only for selected patients.' } }
        ] }
    ],
    note: 'Teaching drawings. Ankle-brachial index (ABI) below. Procedures (stents, bypass, CEA): <a href="vascular-interventions.html">Vascular interventions</a>.'
  };

  /* ---------- 2) ABI calculator ---------- */
  function abi(v) { return Math.round(v.ankle / v.arm * 100) / 100; }
  D.calc = {
    tabs: [
      { id: 'abi', label: 'ABI', icon: 'legs', name: 'Ankle-brachial index', unit: '', dec: 2,
        formula: 'ABI = <b>higher ankle SBP</b> (DP or PT, that leg) ÷ <b>higher arm SBP</b> (both arms)',
        inputs: [
          { key: 'ankle', label: 'Ankle SBP', unit: 'mmHg', min: 40, max: 240, step: 2, value: 132 },
          { key: 'arm', label: 'Arm SBP', unit: 'mmHg', min: 90, max: 200, step: 2, value: 120 }
        ],
        calc: abi,
        show: function (v, r) { return v.ankle + ' ÷ ' + v.arm + ' = <b>' + r.toFixed(2) + '</b>'; },
        bands: [
          { max: 0.41, sev: 'critical', label: 'Severe PAD (≤ 0.40)', text: 'Often <b>rest pain or tissue loss</b> (chronic limb-threatening ischemia): vascular referral, protect the foot.' },
          { max: 0.91, sev: 'severe', label: 'PAD (≤ 0.90)', text: 'Arterial disease. Keep legs level or down; <b>no compression</b> without a provider order.' },
          { max: 1.00, sev: 'moderate', label: 'Borderline (0.91–0.99)', text: 'Borderline. Exercise testing can unmask PAD.' },
          { max: 1.41, sev: 'normal', label: 'Normal (1.00–1.40)', text: 'Normal.' },
          { sev: 'info', label: 'Noncompressible (> 1.40)', text: 'Stiff, <b>calcified arteries</b> (diabetes, CKD): falsely high. Use a <b>toe-brachial index</b>.' }
        ],
        scale: { min: 0.2, max: 1.8 },
        presets: [
          { label: 'Healthy', vals: { ankle: 132, arm: 120 } },
          { label: 'Claudication', vals: { ankle: 84, arm: 140 } },
          { label: 'Rest pain', vals: { ankle: 52, arm: 148 } },
          { label: 'Diabetes + CKD', vals: { ankle: 210, arm: 130 } }
        ] }
    ],
    note: 'Cutoffs from the 2024 ACC/AHA PAD guideline. Some older texts use &gt; 1.30 for noncompressible.'
  };

  /* ---------- 3) five nursing actions ---------- */
  D.points = {
    items: [
      { icon: 'legs', label: 'Position by the problem', sev: 'info', text: '<b>Arterial: legs level or slightly down</b> (gravity helps flow). <b>Venous / DVT: elevate.</b> No compression until the ABI rules out PAD.' },
      { icon: 'pulse', label: 'Cold, pale, pulseless', sev: 'critical', text: 'New <b>6 Ps</b> or a lost Doppler signal = acute limb ischemia: call STAT, IV heparin per order, no heat, no elevation. After reperfusion: watch for <b>pain on passive stretch</b>, K⁺, CK, urine.' },
      { icon: 'clot', label: 'DVT: anticoagulate, then walk', sev: 'severe', text: 'Start anticoagulation as ordered. <b>No massage</b>, no SCD on that leg (other leg OK). <b>Walk once anticoagulated.</b> Teach PE signs; watch for bleeding and falling platelets (HIT).' },
      { icon: 'brain', label: 'Carotid: TIA is a warning', sev: 'severe', text: 'Brief one-sided weakness, aphasia or a "curtain" over one eye = TIA: notify for <b>same-day</b> work-up. Stroke risk is highest in the first days.' },
      { icon: 'kidney', label: 'Renal: ACE inhibitor check', sev: 'moderate', text: 'Resistant HTN + bruit? After an <b>ACE inhibitor or ARB</b> starts, check creatinine and K⁺: a sharp rise points to renal artery stenosis.' }
    ]
  };

  /* ---------- 4) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'pulse', label: 'Acute limb ischemia', when: 'Sudden; often AF', sev: 'critical',
        signs: ['Pain, pallor, <b>no pulse or Doppler signal</b>', 'Cold leg; numbness or weakness'],
        do: ['Notify vascular surgery STAT; IV heparin per order', 'Leg level or slightly down; no heat; NPO'] },
      { icon: 'legs', label: 'Compartment syndrome', when: 'After flow returns', sev: 'critical',
        signs: ['Pain out of proportion; <b>pain on passive stretch</b>', 'Tense calf; pulses may still be present'],
        do: ['Limb at heart level; loosen dressings', 'Notify: pressure check, <b>fasciotomy</b>; K⁺, CK, urine'] },
      { icon: 'lungs', label: 'Pulmonary embolism', when: 'Patient with a DVT', sev: 'critical',
        signs: ['Sudden dyspnea, pleuritic chest pain', '↑ HR, ↓ SpO₂, anxiety; ↓ BP if massive'],
        do: ['Rapid response; O₂; HOB up', 'Anticoagulation; <a href="../shock/obstructive.html#pe">massive PE</a>: lysis or thrombectomy'] },
      { icon: 'clot', label: 'Phlegmasia cerulea dolens', when: 'Massive iliofemoral DVT', sev: 'critical',
        signs: ['Whole leg <b>very swollen, blue</b>, very painful', 'Pulses fading; blisters; shock'],
        do: ['Notify STAT; elevate the leg; heparin', 'Clot removal (catheter lysis / thrombectomy); watch for compartment syndrome'] },
      { icon: 'brain', label: 'TIA or stroke', when: 'Carotid stenosis', sev: 'critical',
        signs: ['Sudden one-sided weakness, facial droop, aphasia', 'Loss of vision in one eye'],
        do: ['Stroke alert; last known well; glucose', 'Neuro checks; NPO until swallow screen'] },
      { icon: 'kidney', label: 'AKI after ACE inhibitor', when: 'Renal artery stenosis', sev: 'severe',
        signs: ['Creatinine up &gt; 30%, ↓ urine output', '↑ K⁺'],
        do: ['Notify; hold the next dose per order', 'Recheck creatinine and K⁺; ECG if K⁺ high'] }
    ]
  };

  /* ---------- 5) test ---------- */
  D.quiz = [
    { tag: 'Arterial vs venous', plan: [TP.vd],
      q: 'A patient has a small round wound on the tip of the great toe with a pale base and little drainage. The foot is cool and hairless, and the patient says the pain at night eases when the foot hangs over the bed. Which nursing action is appropriate?',
      options: ['Keep the legs level or slightly below heart level', 'Elevate both legs above heart level on two pillows', 'Apply knee-high compression stockings today', 'Place a heating pad on the foot to improve flow'], answer: 0,
      why: 'Toe-tip ulcer, cool hairless skin and rest pain relieved by dangling = arterial disease. Gravity helps arterial flow, so do not elevate. Compression can worsen ischemia, and heat on an ischemic, numb foot can burn it.' },
    { tag: 'ABI', plan: [TP.vd],
      q: 'Right ankle pressures: dorsalis pedis 72 mmHg, posterior tibial 64 mmHg. Brachial pressures: right 138 mmHg, left 144 mmHg. What is the right ankle-brachial index?',
      options: ['0.50', '0.44', '0.52', '0.46'], answer: 0,
      why: 'Use the higher ankle pressure of that leg (72) over the higher arm pressure (144): 72 ÷ 144 = 0.50. An ABI ≤ 0.90 means PAD; 0.50 is moderate disease (≤ 0.40 = severe).' },
    { tag: 'Acute limb ischemia', plan: [TP.vd, TP.emerg],
      q: 'A patient with atrial fibrillation who stopped taking apixaban reports sudden severe pain in the left leg. The foot is cold and white, the toes are numb, and there is no Doppler signal at the dorsalis pedis or posterior tibial artery. What is the PRIORITY?',
      options: ['Notify the provider STAT and anticipate IV heparin', 'Elevate the leg on two pillows and recheck in one hour', 'Apply warm packs to the foot to restore blood flow', 'Walk the patient to build collateral circulation'], answer: 0,
      why: 'Sudden 6 Ps with no Doppler signal and sensory loss = acute limb ischemia from an embolus (AF off anticoagulation). It is a limb-threatening emergency: heparin and urgent revascularization. Keep the leg level or slightly dependent; never heat an ischemic limb.' },
    { type: 'sata', tag: 'DVT', plan: [TP.vd, TP.bleed, TP.mob],
      q: 'A patient 3 days after hip surgery has a swollen, warm left calf. Ultrasound confirms a proximal DVT, and therapeutic anticoagulation has started. Which nursing actions are appropriate? Select all that apply.',
      options: ['Help the patient walk as tolerated', 'Massage the calf to ease the pain', 'Teach to report sudden dyspnea or chest pain', 'Keep the patient on strict bed rest for 5 days', 'Watch for bleeding; check platelets'], answer: [0, 2, 4],
      why: 'Once anticoagulated, early walking is safe and preferred over bed rest. Massage is avoided. Teach PE warning signs, and watch for bleeding and for falling platelets on heparin (HIT).' },
    { tag: 'Carotid stenosis', plan: [TP.vd, TP.stroke],
      q: 'A patient says that an hour ago the vision in the right eye "went dark like a curtain" for 3 minutes and then cleared. A right carotid bruit is heard. The neuro exam is now normal. What should the nurse do?',
      options: ['Treat it as a TIA: notify the provider for urgent carotid imaging', 'Reassure the patient: the symptoms resolved, so no workup is needed', 'Arrange an outpatient eye exam for sometime in the next few weeks', 'Give an extra dose of the scheduled antihypertensive medication'], answer: 0,
      why: 'Amaurosis fugax is a TIA of the eye, caused by emboli from the same-side carotid. Stroke risk is highest in the first days: same-day work-up, antiplatelet and statin, and CEA or stenting for severe symptomatic stenosis.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS guideline for the management of lower extremity peripheral artery disease: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(24):e1313-e1410.',
      'Stevens SM, Woller SC, Baumann Kreuziger L, et al. Antithrombotic therapy for VTE disease: second update of the CHEST guideline and expert panel report. Chest. 2021;160(6):e545-e608.',
      'Ortel TL, Neumann I, Ageno W, et al. American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism. Blood Adv. 2020;4(19):4693-4738.',
      'Kleindorfer DO, Towfighi A, Chaturvedi S, et al. 2021 guideline for the prevention of stroke in patients with stroke and transient ischemic attack: a guideline from the American Heart Association/American Stroke Association. Stroke. 2021;52(7):e364-e467.',
      'Jones DW, Ferdinand KC, Taler SJ, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM guideline for the prevention, detection, evaluation and management of high blood pressure in adults: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Hypertension. 2025;82(10):e212-e316.',
      'O\'Donnell TF Jr, Passman MA, Marston WA, et al. Management of venous leg ulcers: clinical practice guidelines of the Society for Vascular Surgery and the American Venous Forum. J Vasc Surg. 2014;60(2 Suppl):3S-59S.',
      'De Maeseneer MG, Kakkos SK, Aherne T, et al. European Society for Vascular Surgery (ESVS) 2022 clinical practice guidelines on the management of chronic venous disease of the lower limbs. Eur J Vasc Endovasc Surg. 2022;63(2):184-267.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'ABI cutoffs, acute limb ischemia care and PAD therapy follow the 2024 ACC/AHA PAD guideline; DVT treatment and early ambulation follow the CHEST and ASH VTE guidelines; carotid revascularization timing follows the 2021 AHA/ASA guideline; renal artery stenosis as a secondary cause of hypertension follows the 2025 AHA/ACC blood pressure guideline; venous ulcer care follows SVS/AVF 2014 and ESVS 2022. Anticoagulant choice and doses follow your protocol. Verify against current editions and local protocols.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
