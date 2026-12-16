/*
 * Shock overview ("The Big Picture") — page data for ShockUI.
 * Hemodynamic normals are standard adult reference ranges (see D.refs). Arrows are classic teaching patterns.
 */
(function () {
  'use strict';
  var D = {};

  /* navigation: back bar, breadcrumb, sticky back link, end-of-page bar (ShockUI "backnav") */
  D.backnav = {
    back: { label: 'Multisystem', href: '../../index.html#multisystem' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: '../../index.html#multisystem' }, { label: '17. Shock states' }],
    end: 'Done with shock states?'
  };

  D.scale = {
    normal: '<b>Balanced:</b> O₂ delivery meets demand → cells stay aerobic.',
    shock: '<b>Shock:</b> DO₂ &lt; VO₂ → cells go anaerobic → lactate → organ failure.',
    formula: 'DO₂ = CO × CaO₂ × 10, where CaO₂ = (1.34 × Hgb × SaO₂) + (0.003 × PaO₂). Cut CO, Hgb or SaO₂ and delivery falls. Every shock type cuts delivery somewhere.'
  };

  D.types = [
    { group: 'Hypovolemic', cat: 'hypo', color: '#c92a2a', icon: 'tank', what: 'Empty tank', items: [
      { name: 'Hemorrhagic', icon: 'blood', line: 'Blood loss: trauma, GI bleed, post-op', href: 'hypovolemic.html' },
      { name: 'Non-hemorrhagic', icon: 'droplets', line: 'Fluid loss: vomiting, burns, DKA, DI', href: 'hypovolemic.html#causes' },
      { name: 'Follow the blood (3D)', icon: 'play', line: 'About 2½-minute narrated 3D journey through hypovolemic shock', href: 'journey-hypovolemic.html', badge: 'Watch' }
    ] },
    { group: 'Cardiogenic', cat: 'cardio', color: '#e8590c', icon: 'pump', what: 'Weak pump', items: [
      { name: 'Cardiogenic', icon: 'heart', line: 'MI, heart failure, arrhythmia, valve failure', href: 'cardiogenic.html' },
      { name: 'Devices (MCS)', icon: 'pump', line: 'IABP, Impella, VA-ECMO; SCAI stages, CPO', href: 'cardiogenic.html#mcs' },
      { name: 'When the pump fails (3D)', icon: 'play', line: 'About 2½-minute narrated 3D journey through cardiogenic shock', href: 'journey-cardiogenic.html', badge: 'Watch' }
    ] },
    { group: 'Obstructive', cat: 'obst', color: '#7048e8', icon: 'block', what: 'Blocked flow', items: [
      { name: 'Pulmonary embolism', icon: 'lungs', line: 'Clot blocks the pulmonary artery', href: 'obstructive.html#pe' },
      { name: 'Cardiac tamponade', icon: 'heart', line: 'Fluid in the pericardium squeezes the heart', href: 'obstructive.html#tamponade' },
      { name: 'Tension pneumothorax', icon: 'lungs', line: 'Trapped air compresses heart and great veins', href: 'obstructive.html#ptx' },
      { name: 'Blocked pipes (3D)', icon: 'play', line: 'About 2½-minute narrated 3D journey through obstructive shock', href: 'journey-obstructive.html', badge: 'Watch' }
    ] },
    { group: 'Distributive', cat: 'dist', color: '#1971c2', icon: 'pipes', what: 'Pipes too wide, leaky', items: [
      { name: 'Septic', icon: 'virus', line: 'Infection → vasodilation + capillary leak', href: 'distributive.html#septic' },
      { name: 'Anaphylactic', icon: 'bee', line: 'Allergen → histamine → massive vasodilation', href: 'distributive.html#anaphylaxis' },
      { name: 'Neurogenic', icon: 'spine', line: 'Spinal cord injury (T6 or above) → lost sympathetic tone', href: 'distributive.html#neurogenic' },
      { name: 'When the pipes open wide (3D)', icon: 'play', line: 'About 2½-minute narrated 3D journey through distributive shock', href: 'journey-distributive.html', badge: 'Watch' }
    ] }
  ];
  D.related = '<b>Related — endocrine:</b> adrenal crisis (no cortisol) causes hypotension that does not respond to fluids and pressors → IV hydrocortisone.';

  D.circuit = { states: [
    { id: 'normal', label: 'Normal', part: 'all working', icon: 'check', color: '#2f9e44', density: 1, speed: 1,
      text: 'Full tank, strong pump, normal pipes → tissues get O₂.' },
    { id: 'hypo', label: 'Hypovolemic', part: 'Tank', icon: 'tank', color: '#c92a2a', density: 0.4, speed: 0.95, tank: 0.3,
      text: 'Tank is low → not enough volume to fill the pump (↓ preload).' },
    { id: 'cardio', label: 'Cardiogenic', part: 'Pump', icon: 'pump', color: '#e8590c', density: 0.95, speed: 0.4,
      text: 'Pump is weak → blood backs up (↑ CVP / PAWP), forward flow drops.' },
    { id: 'obst', label: 'Obstructive', part: 'Blockage', icon: 'block', color: '#7048e8', density: 0.95, speed: 0.3,
      text: 'Something blocks flow (PE, tamponade, tension PTX) → backs up before, empty after.' },
    { id: 'dist', label: 'Distributive', part: 'Pipes', icon: 'pipes', color: '#1971c2', density: 0.65, speed: 0.75,
      text: 'Pipes dilate and leak → normal volume, but the space is too big (↓ SVR).' }
  ] };

  D.profiles = {
    cols: [
      { key: 'hr', label: 'HR', normal: '60–100' },
      { key: 'cvp', label: 'CVP', normal: '2–6' },
      { key: 'pawp', label: 'PAWP', normal: '8–12' },
      { key: 'co', label: 'CO / CI', normal: '4–8 / 2.5–4' },
      { key: 'svr', label: 'SVR', normal: '800–1200' },
      { key: 'svo2', label: 'SvO₂ / ScvO₂', normal: '60–75% / 70–80%' }
    ],
    rows: [
      { name: 'Hypovolemic', color: '#c92a2a', v: { hr: 'up', cvp: 'down', pawp: 'down', co: 'down', svr: 'up', svo2: 'down' },
        clue: 'Everything low except HR and SVR. Flat neck veins.' },
      { name: 'Cardiogenic', color: '#e8590c', v: { hr: 'up', cvp: 'up', pawp: 'up', co: 'down', svr: 'up', svo2: 'down' },
        hint: 'PAWP much higher than CVP; crackles, S3', clue: '<b>High PAWP</b> + low CO = pump failure. Crackles, JVD, S3.' },
      { name: 'Obstructive: massive PE', gameName: 'Massive PE', color: '#7048e8', v: { hr: 'up', cvp: 'up', pawp: 'down/nl', co: 'down', svr: 'up', svo2: 'down' },
        clue: '<b>High CVP</b> (RV strain) with normal or low PAWP. Sudden dyspnea, hypoxia.' },
      { name: 'Obstructive: tamponade', gameName: 'Cardiac tamponade', color: '#9c36b5', v: { hr: 'up', cvp: 'up', pawp: 'up', co: 'down', svr: 'up', svo2: 'down' },
        hint: 'CVP ≈ PAD ≈ PAWP (equalized)', clue: '<b>Equalized</b> elevated pressures. Beck\'s triad, pulsus paradoxus.' },
      { name: 'Obstructive: tension PTX', color: '#862e9c', game: false, v: { hr: 'up', cvp: 'up', pawp: 'var', co: 'down', svr: 'up', svo2: 'down' },
        clue: 'Clinical diagnosis: absent breath sounds, tracheal deviation, JVD → needle decompression. Don\'t wait for numbers.' },
      { name: 'Septic (early, warm)', gameName: 'Septic (warm)', color: '#1971c2', v: { hr: 'up', cvp: 'down/nl', pawp: 'down/nl', co: 'up', svr: 'down', svo2: 'up/nl' },
        clue: 'Warm shock: <b>high CO, low SVR</b>, high SvO₂ (cells can\'t use O₂). Lactate ↑.' },
      { name: 'Septic (late, cold)', color: '#1864ab', game: false, v: { hr: 'up', cvp: 'down', pawp: 'down', co: 'down', svr: 'var', svo2: 'down' },
        clue: 'Cold shock: CO falls (myocardial depression), SvO₂ drops. Ominous.' },
      { name: 'Anaphylactic', color: '#0c8599', v: { hr: 'up', cvp: 'down', pawp: 'down', co: 'down', svr: 'down', svo2: 'down/nl' },
        clue: 'Low SVR + leak. Hives, wheeze, angioedema. <b>IM epinephrine</b> first.' },
      { name: 'Neurogenic', color: '#2b8a3e', v: { hr: 'down', cvp: 'down', pawp: 'down', co: 'down', svr: 'down', svo2: 'down/nl' },
        clue: '<b>Bradycardia</b> + hypotension + warm, dry skin (lost sympathetic tone).' }
    ]
  };

  D.refs = {
    list: [
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Delgado SA. AACN Essentials of Critical Care Nursing. 5th ed. New York, NY: McGraw-Hill; 2023.',
      'Johnson KL. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago, IL: American College of Surgeons; 2018.',
      'Evans L, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143.'
    ],
    note: 'Clinical values reflect these references; verify against your current editions and local protocols. Hemodynamic normals shown are standard adult reference ranges (MAP 70–105, CVP 2–6, PAWP 8–12, CO 4–8, CI 2.5–4.0, SVR 800–1200, SvO₂ 60–75%, ScvO₂ 70–80%).',
    disclaimer: 'For education only. Hemodynamic patterns are classic teaching patterns; real patients vary. Follow provider orders and local protocols.'
  };

  window.SHOCK_DATA = D;
})();
