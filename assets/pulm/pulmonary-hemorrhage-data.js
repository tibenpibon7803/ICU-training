/*
 * Pulmonary hemorrhage (hemoptysis, massive hemoptysis, diffuse alveolar hemorrhage) — QUICK-format lesson (Respiratory 9).
 * Page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js (steps, quiz, exam),
 * assets/cardio/cardio.js (classify, meds) and assets/lesson/lesson.js (points, redflags)).
 * No new components: the key picture is a 2-set `classify` deck ("Which side?" / "Where from?") whose drawing is a picture
 * type ('bleed') registered below through the public hook CardioUI.addVis (only this page uses it): a patient lying with the
 * bleeding lung DOWN (or both lungs speckled for DAH), and a source map (lung vs stomach vs nose / throat).
 * Clinical source of truth (verified by web search, Dec 2026): Davidson K, Shojaee S. Managing massive hemoptysis. Chest
 * 2020 (airway protection first; bleeding lung dependent when the side is known; large ETT (≥ 8.0) for bronchoscopy; lung
 * isolation; CT angiography; bronchial artery embolization (BAE) as first-line definitive therapy; ~90% of massive bleeds
 * come from the bronchial arteries; spinal cord ischemia = the most serious BAE complication (secondary summaries));
 * Wand O 2018 (nebulized TXA 500 mg tid vs saline in NON-massive hemoptysis: more resolution by day 5; massive bleeding
 * excluded); Gopinath B 2023 pilot RCT (nebulized vs IV TXA 500 mg tid, ED); Park MS 2013 and Lara AR & Schwarz MI 2010
 * (DAH: hemoptysis, anemia, diffuse infiltrates, hypoxemia; hemoptysis absent in up to a third; sequential BAL returns
 * progressively bloodier; hemosiderin-laden macrophages after 48–72 h; steroids ± cyclophosphamide / rituximab; plasma
 * exchange for anti-GBM); AACN Core Curriculum (Hartjes 2023).
 * pH rule (hemoptysis alkaline, hematemesis acidic): Bidwell JL, Pachner RW, Am Fam Physician 2005 (table; verified by web
 * search). Andexanet alfa: FDA safety communication Dec 18, 2025; US sales ended Dec 22, 2025 (4-factor PCC taught instead).
 * Not read in the primary full text this session (taught as general teaching values): "airways hold ~150 mL" (anatomic dead
 * space) and the methylprednisolone pulse dose range.
 * Thresholds for "massive" vary in the literature (> 100 mL to > 600 mL / 24 h, or > 1 L / 48 h): taught as "impact over
 * volume". Overlap is linked, not repeated: intubation / RSI → acute-respiratory-failure.html; anticoagulants and PE as a
 * cause → pulmonary-embolus.html; TB isolation → acute-respiratory-infection.html. Test-plan wording in D.exam and quiz
 * `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026 (assets/site/curriculum.js).
 * Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '9. Pulmonary hemorrhage' }],
    end: 'Done with pulmonary hemorrhage?',
    endLinks: [
      { label: 'Related: Acute respiratory failure (intubation, RSI, oxygen devices)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: Acute pulmonary embolism (anticoagulants, a cause of hemoptysis)', href: 'pulmonary-embolus.html', icon: 'clot' },
      { label: 'Related: Pneumonia and TB (airborne isolation)', href: 'acute-respiratory-infection.html', icon: 'lungs' },
      { label: 'Related: Pleural space abnormalities (hemothorax, chest tubes)', href: 'pleural-space-abnormalities.html', icon: 'lungs' }
    ]
  };

  /* ---------- page shell (QUICK: key picture → see / do → drug + action cards → red flags → test) ---------- */
  D.page = {
    title: 'Pulmonary Hemorrhage',
    lead: 'In massive hemoptysis the airway is the killer: blood drowns the good lung long before it drains the body.',
    eyebrow: 'CCRN test plan · Respiratory 9',
    format: { type: 'quick', min: 5 },
    hero: ['#2a0d14', '#6b1325', '#e03131'],
    chips: ['Asphyxia, not blood loss', 'Bleeding side DOWN', 'ETT ≥ 8.0', 'BAE stops most', 'DAH: Hgb ↓ + both lungs white'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: which side is bleeding?', sub: 'Tap a side and watch how to lie the patient. "Where from?" checks it is really the lung.', components: ['classify'] },
      { id: 'seedo', nav: 'See · Do', title: 'What you see, what you do', sub: 'Tap a chip. Then the steps, in order.', components: ['points@see', 'steps@fix'] },
      { id: 'drugs', nav: 'Drugs', title: 'Drug and action cards', sub: 'Give / Hold if. Tap a card.', components: ['meds'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Call now. Tap for signs and the first action.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    ph: 'Pulmonary hemorrhage',
    coag: 'Coagulopathies (e.g., ITP, DIC, HIT)',
    auto: 'Autoimmune disorders (e.g., lupus, myasthenia gravis, Guillain-Barré syndrome)',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    airway: 'airway management',
    bronch: 'bronchoscopy',
    o2: 'oxygen therapy delivery devices',
    endo: 'endovascular procedures',
    bleed: 'bleeding and clotting disorders',
    mtp: 'transfusion of blood products, exchange transfusions, massive transfusions'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['9. ' + TP.ph] },
      { label: 'Hematology and Immunology', icon: 'blood', items: ['2b. ' + TP.auto, '2c. ' + TP.coag] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.hemo] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.airway, TP.bronch, TP.o2, TP.endo, TP.bleed, TP.mtp] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: the first three are Respiratory actions; endovascular procedures is listed under Cardiovascular; the last two under Hematology and Immunology. Respiratory is 12% of the exam.'
  };

  /* ---------- key picture: picture type 'bleed' (classify vis) ----------
   * kind 'right' | 'left': patient lying on the bleeding side (schematic, head on the left; the dependent lung is drawn at
   *   the bottom). opt 'tube' (ETT into the good lung) or 'blocker' (balloon in the bleeding mainstem).
   * kind 'dah': upright chest, both lungs speckled. kind 'lung' | 'gi' | 'nose': source map. */
  function bleedSVG(v) {
    var k = v.kind, s = '', lab = '';
    function t(x, y, txt, col, a, w) { return '<text x="' + x + '" y="' + y + '" font-size="12" font-weight="' + (w || 750) + '" fill="' + (col || '#3b4a5e') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + txt + '</text>'; }
    var RED = '#c92a2a', LUNG = '#ffd8e0', EDGE = '#c2255c';
    if (k === 'right' || k === 'left') {
      var down = k === 'right' ? 'R' : 'L', up = k === 'right' ? 'L' : 'R';
      s += '<defs><linearGradient id="bl-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa8a8"/><stop offset="1" stop-color="#a51111"/></linearGradient></defs>';
      s += '<rect x="4" y="166" width="292" height="12" rx="4" fill="#ced4da"/>' + t(292, 194, 'bed', '#868e96', 'end', 600);
      // head + torso lying on the side (schematic, head on the left)
      s += '<circle cx="30" cy="112" r="21" fill="#f1d0bd" stroke="#b88a74" stroke-width="1.5"/>' +
        '<path d="M50 98 L64 62 H276 C288 62 294 72 294 84 V150 C294 158 288 164 280 164 H64 L50 126 Z" fill="#f1d0bd" stroke="#b88a74" stroke-width="1.5"/>';
      // lungs: top = good, bottom = bleeding (dependent)
      s += '<path d="M112 70 C170 64 252 64 278 74 C286 88 282 100 270 108 H112 Z" fill="' + LUNG + '" stroke="' + EDGE + '" stroke-width="1.6"/>';
      s += '<path d="M112 118 H270 C284 122 288 142 280 156 C252 162 170 162 112 156 Z" fill="' + LUNG + '" stroke="' + EDGE + '" stroke-width="1.6"/>';
      s += '<path d="M112 128 H276 C286 136 286 150 280 156 C252 162 170 162 112 156 Z" fill="url(#bl-g)" opacity=".95"/>';
      // airway: trachea from the mouth, carina, two mainstems
      s += '<g fill="none" stroke="#868e96" stroke-width="6" stroke-linecap="round"><path d="M48 112 H96"/><path d="M96 112 C104 110 104 92 114 90"/><path d="M96 112 C104 114 104 134 114 138"/></g>';
      s += '<g fill="' + RED + '"><circle cx="106" cy="130" r="2.4"/><circle cx="86" cy="114" r="2"/><circle cx="66" cy="113" r="1.8"/></g>';
      if (v.opt === 'tube') s += '<path d="M18 108 H94 C102 106 104 92 118 89" fill="none" stroke="#1c7ed6" stroke-width="3" stroke-linecap="round"/><ellipse cx="118" cy="89" rx="5" ry="4" fill="#a5d8ff" stroke="#1c7ed6"/>' + t(4, 198, 'If needed: tube into the good lung', '#1c7ed6');
      if (v.opt === 'blocker') s += '<path d="M18 116 H94 C102 118 104 132 116 137" fill="none" stroke="#7048e8" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="117" cy="137" rx="6" ry="5" fill="#d0bfff" stroke="#7048e8"/>' + t(4, 198, 'Blocker balloon seals the bleeding side', '#7048e8');
      s += t(264, 94, up, '#2b8a3e', 'end', 800) + t(264, 150, down, '#fff', 'end', 800);
      s += t(186, 94, 'GOOD lung UP: dry', '#2b8a3e', 'middle') + t(186, 150, 'bleeding lung DOWN', '#fff', 'middle');
      s += '<path d="M14 136 V158" stroke="' + RED + '" stroke-width="2.4"/><path d="M9 152 l5 7 5 -7" fill="none" stroke="' + RED + '" stroke-width="2.4"/>' + '<text x="21" y="160" font-size="10" font-weight="700" fill="' + RED + '">gravity</text>';
      s += t(4, 18, (k === 'right' ? 'Right' : 'Left') + ' side down', '#3b4a5e') + t(4, 34, '(' + k + ' lateral decubitus)', '#52637a', null, 600);
      lab = 'Patient lying ' + k + ' side down: blood pools in the dependent ' + k + ' lung while the good ' + (k === 'right' ? 'left' : 'right') + ' lung stays on top and dry' +
        (v.opt === 'tube' ? '; if needed, an endotracheal tube is advanced into the good lung' : v.opt === 'blocker' ? '; a bronchial blocker balloon seals the bleeding mainstem' : '');
      return '<svg class="cl-svg cl-wide" viewBox="0 0 300 206" role="img" aria-label="' + lab + '" style="max-width:380px">' + s + '</svg>';
    }
    if (k === 'dah') {
      var dots = '', i, x, y, r;
      for (i = 0; i < 34; i++) { x = (i % 2 ? 140 : 42) + ((i * 37) % 60); y = 66 + ((i * 53) % 78); r = 2 + (i % 3) * 0.8; dots += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
      s += '<path d="M40 50 C56 40 88 36 112 36 C136 36 168 40 184 50 L192 160 H32 Z" fill="#f1d0bd" stroke="#b88a74" stroke-width="1.5"/>' +
        '<clipPath id="bl-dah"><path d="M106 54 C80 54 44 80 42 130 C42 146 56 152 72 150 C92 148 104 140 104 120 Z M118 54 C144 54 180 80 182 130 C182 146 168 152 152 150 C132 148 120 140 120 120 Z"/></clipPath>' +
        '<path d="M106 54 C80 54 44 80 42 130 C42 146 56 152 72 150 C92 148 104 140 104 120 Z" fill="' + LUNG + '" stroke="' + EDGE + '" stroke-width="1.6"/>' +
        '<path d="M118 54 C144 54 180 80 182 130 C182 146 168 152 152 150 C132 148 120 140 120 120 Z" fill="' + LUNG + '" stroke="' + EDGE + '" stroke-width="1.6"/>' +
        '<g fill="' + RED + '" opacity=".85" clip-path="url(#bl-dah)">' + dots + dots.replace(/cx="(\d+)"/g, function (m, n) { return 'cx="' + (+n + 22) + '"'; }) + '</g>' +
        '<path d="M112 40 V58 M112 58 C106 60 102 66 98 72 M112 58 C118 60 122 66 126 72" fill="none" stroke="#868e96" stroke-width="5" stroke-linecap="round"/>' +
        t(112, 176, 'both lungs, every alveolus', RED, 'middle') + t(4, 20, 'No side to put down', '#3b4a5e') + t(4, 36, 'HOB up, O₂, PEEP', '#52637a', null, 600);
      lab = 'Diffuse alveolar hemorrhage: blood spots throughout both lungs; there is no single bleeding side to put down';
      return '<svg class="cl-svg cl-wide" viewBox="0 0 224 184" role="img" aria-label="' + lab + '" style="max-width:240px">' + s + '</svg>';
    }
    // source map: head, nose, throat; trachea → lungs (front), esophagus → stomach
    var hot = function (on) { return on ? RED : '#adb5bd'; };
    s += '<circle cx="110" cy="30" r="24" fill="#f1d0bd" stroke="#b88a74" stroke-width="1.5"/><path d="M110 26 l-6 12 h12 Z" fill="' + (k === 'nose' ? '#ffa8a8' : '#e9bca5') + '" stroke="' + (k === 'nose' ? RED : '#b88a74') + '"/>' +
      '<path d="M100 44 H120" stroke="#9c4a40" stroke-width="2" stroke-linecap="round"/>';
    s += '<path d="M104 52 C84 56 40 80 40 128 C40 148 54 154 70 152 C92 150 102 140 102 118 Z" fill="' + (k === 'lung' ? '#ffc9c9' : LUNG) + '" stroke="' + EDGE + '" stroke-width="1.4"/>' +
      '<path d="M116 52 C136 56 172 80 172 120 C172 136 160 142 146 140 C128 138 118 130 118 112 Z" fill="' + (k === 'lung' ? '#ffc9c9' : LUNG) + '" stroke="' + EDGE + '" stroke-width="1.4"/>';
    s += '<path d="M106 54 V96 M106 96 C100 98 94 104 90 110 M106 96 C112 98 118 104 122 110" fill="none" stroke="' + hot(k === 'lung') + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<path d="M114 54 V150 C114 158 120 160 128 160" fill="none" stroke="' + (k === 'gi' ? RED : '#c9a27e') + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M126 150 C140 142 168 146 172 160 C176 176 152 184 136 178 C126 174 124 162 126 150 Z" fill="' + (k === 'gi' ? '#ff8787' : '#ffe8cc') + '" stroke="' + (k === 'gi' ? RED : '#c9a27e') + '" stroke-width="1.5"/>';
    if (k === 'lung') s += '<g fill="' + RED + '"><circle cx="70" cy="104" r="4"/><circle cx="60" cy="122" r="3"/><circle cx="82" cy="126" r="3"/></g>' + t(4, 196, 'coughed up: bright red, frothy', RED);
    if (k === 'gi') s += t(4, 196, 'vomited: dark, coffee grounds', RED) + t(180, 170, 'stomach', '#495057');
    if (k === 'nose') s += '<path d="M112 40 C114 48 112 56 108 62" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="4 3"/>' + t(140, 24, 'nose / throat', RED) + t(4, 196, 'drips back, then coughed or spat', RED);
    s += t(4, 82, 'lungs', '#495057', null, 600) + t(180, 128, 'esophagus', '#8a6d50', null, 600);
    lab = { lung: 'Source map: blood comes from the lungs (hemoptysis), coughed up bright red and frothy',
      gi: 'Source map: blood comes from the stomach or esophagus (hematemesis), vomited dark or like coffee grounds',
      nose: 'Source map: blood comes from the nose or throat and drips down the back of the throat (pseudo-hemoptysis)' }[k] || 'Source map';
    return '<svg class="cl-svg cl-wide" viewBox="0 0 250 200" role="img" aria-label="' + lab + '" style="max-width:250px">' + s + '</svg>';
  }
  if (window.CardioUI && window.CardioUI.addVis) window.CardioUI.addVis('bleed', bleedSVG);

  /* ---------- 1) key picture (classify) ---------- */
  D.classify = {
    label: 'Question',
    sets: [
      { id: 'side', label: 'Which side?', sub: 'position + airway', icon: 'lungs', compareLabel: 'Compare all',
        rows: [{ key: 'pos', label: 'Position' }, { key: 'airway', label: 'Airway' }, { key: 'find', label: 'Find it' }, { key: 'stop', label: 'Stop it' }],
        items: [
          { id: 'right', label: 'Right lung bleeding', short: 'Right', sub: 'right side down', sev: 'critical', vis: { type: 'bleed', kind: 'right', opt: 'tube' },
            text: 'Lay them <b>right side down</b>: the blood stays in the right lung and the left (good) lung stays dry, on top.',
            rows: { pos: '<b>Right side down</b> (right lateral decubitus). Suction at the head of the bed.',
              airway: 'Large ETT (<b>8.0 or bigger</b>) so a bronchoscope fits. Still flooding: the provider can advance it into the <b>left mainstem</b> (good lung).',
              find: 'Stable: <b>CT angiography</b>. Unstable or intubated: bedside <b>bronchoscopy</b>.',
              stop: '<b>Bronchial artery embolization</b> (first-line). Bronchoscopic measures as a bridge; surgery if these fail.' } },
          { id: 'left', label: 'Left lung bleeding', short: 'Left', sub: 'left side down', sev: 'critical', vis: { type: 'bleed', kind: 'left', opt: 'blocker' },
            text: 'Lay them <b>left side down</b>. Isolating the left lung is harder: a tube pushed into the right mainstem can block the right upper lobe.',
            rows: { pos: '<b>Left side down</b> (left lateral decubitus).',
              airway: 'Large ETT, then a <b>bronchial blocker</b> in the left mainstem or a <b>double-lumen tube</b> (skilled hands only).',
              find: 'CT angiography or bronchoscopy, as for the right.',
              stop: '<b>Bronchial artery embolization</b>; surgery if it fails.' } },
          { id: 'dah', label: 'Both lungs: diffuse alveolar hemorrhage (DAH)', short: 'Both', sub: 'DAH', sev: 'severe', vis: { type: 'bleed', kind: 'dah' },
            text: 'Tiny alveolar capillaries bleed everywhere. Hemoptysis may be <b>absent</b> (up to a third). Clues: <b>Hgb falling</b>, new <b>diffuse infiltrates</b>, hypoxemia.',
            rows: { pos: 'No good lung to protect: HOB up, O₂; often ventilation with PEEP.',
              airway: 'Intubate for failing oxygenation.',
              find: 'BAL: <b>each aliquot comes back bloodier</b>. ANCA, anti-GBM, ANA, urinalysis (blood in the urine = pulmonary-renal).',
              stop: 'Treat the cause: <b>IV steroids ± cyclophosphamide or rituximab</b>; <b>plasma exchange</b> for anti-GBM (Goodpasture); fix clotting.' } }
        ] },
      { id: 'src', label: 'Where from?', sub: 'lung, gut or nose', icon: 'search', compareLabel: 'Compare all',
        rows: [{ key: 'look', label: 'Looks like' }, { key: 'with', label: 'Comes with' }, { key: 'ph', label: 'Acid or alkaline' }, { key: 'hx', label: 'History' }],
        items: [
          { id: 'lung', label: 'Lungs: hemoptysis', short: 'Lungs', sub: 'hemoptysis', sev: 'critical', vis: { type: 'bleed', kind: 'lung' },
            text: '<b>Coughed</b> up from below the vocal cords.',
            rows: { look: 'Bright red, <b>frothy</b>, mixed with sputum', with: 'Cough, dyspnea, crackles, SpO₂ ↓', ph: 'Alkaline',
              hx: 'Bronchiectasis, TB, lung cancer, aspergilloma, PE, anticoagulants, vasculitis, cocaine' } },
          { id: 'gi', label: 'Stomach or esophagus: hematemesis', short: 'Gut', sub: 'hematemesis', sev: 'severe', vis: { type: 'bleed', kind: 'gi' },
            text: '<b>Vomited</b>. Can be aspirated and then coughed, so check both.',
            rows: { look: 'Dark red or <b>coffee grounds</b>, may contain food', with: 'Nausea, retching, melena', ph: 'Acidic',
              hx: 'Ulcer, varices, alcohol, NSAIDs' } },
          { id: 'nose', label: 'Nose or throat: pseudo-hemoptysis', short: 'Nose', sub: 'pseudo-hemoptysis', sev: 'moderate', vis: { type: 'bleed', kind: 'nose' },
            text: 'Blood <b>drips down the back of the throat</b>, then is coughed or spat out.',
            rows: { look: 'Blood in the back of the throat', with: 'Nosebleed; no lung findings', ph: '—',
              hx: 'Epistaxis, NG tube or suction trauma, mouth or throat lesion. Look in the nose and mouth first.' } }
        ] }
    ],
    note: 'Teaching drawings (schematic: bed at the bottom, the lower lung is the dependent one). Rule: if you know the side, put the <b>bleeding side down</b>.'
  };

  /* ---------- 2a) what you see (points) ---------- */
  D.see = {
    items: [
      { icon: 'lungs', label: 'Airway', sev: 'critical', text: 'Gurgling, can’t clear it, SpO₂ falling. The airways hold only about 150 mL: <b>asphyxia</b> kills, not blood loss.' },
      { icon: 'drop', label: 'How much?', sev: 'severe', text: '“Massive” has no single number (from &gt; 100 to &gt; 600 mL / 24 h). What counts is the <b>effect</b>: airway, gas exchange, BP.' },
      { icon: 'search', label: 'Causes', sev: 'info', text: 'Bronchiectasis, <b>TB</b> (airborne isolation), lung cancer, aspergilloma, PE, anticoagulants or low platelets, cocaine, a PA catheter tear.' },
      { icon: 'blood', label: 'DAH clues', sev: 'severe', text: '<b>Hgb ↓ + diffuse infiltrates + hypoxemia</b>, ± hemoptysis. GPA, anti-GBM, SLE, after a stem cell transplant, cocaine. Check the urine.' },
      { icon: 'heart', label: 'Hemodynamics', sev: 'moderate', text: 'HR ↑, BP ↓, Hgb ↓: two large-bore IVs, type and crossmatch, coagulation labs; massive transfusion if unstable.' }
    ]
  };

  /* ---------- 2b) what you do (shock.js steps) ---------- */
  D.fix = { steps: [
    { icon: 'bed', title: 'Position + suction', bullets: ['<b>Bleeding side down</b> (if the side is known)', 'Two suction setups, O₂ to target, NPO'] },
    { icon: 'phone', title: 'Call + labs', bullets: ['Rapid response / airway team, pulmonology, interventional radiology', 'CBC, coags, type and crossmatch; <b>hold anticoagulants and antiplatelets</b> per order'] },
    { icon: 'lungs', title: 'Secure the airway', bullets: ['Large ETT (<b>≥ 8.0</b>) for bronchoscopy', 'Isolate the good lung: mainstem intubation, bronchial blocker or double-lumen tube'], warn: 'Avoid NIV while it is bleeding: the mask traps blood and they can’t clear it.' },
    { icon: 'search', title: 'Find the source', bullets: ['Stable: <b>CT angiography</b> (maps the bronchial arteries)', 'Unstable or intubated: <b>bronchoscopy</b>'] },
    { icon: 'scalpel', title: 'Stop it', bullets: ['<b>Bronchial artery embolization</b>: first-line definitive', 'Surgery if it fails or for some causes'], warn: 'After embolization: groin site, leg pulses and <b>leg strength / sensation</b> (spinal cord ischemia is rare but serious).' }
  ] };

  /* ---------- 3) drug + action cards (cardio.js meds) ---------- */
  D.meds = {
    labels: { give: 'Give / do', hold: 'Hold / call if' },
    items: [
      { id: 'reverse', name: 'Reverse anticoagulation', icon: 'clot', tag: 'Per order', dose: 'Warfarin: <b>4-factor PCC + IV vitamin K</b>. Dabigatran: <b>idarucizumab</b>. Apixaban / rivaroxaban: <b>4-factor PCC</b> per protocol (andexanet alfa was withdrawn from the US market in Dec 2025). Heparin: <b>protamine</b>.',
        give: ['Stop anticoagulant and antiplatelet drugs', 'Last dose time, INR, aPTT, platelets'],
        hold: ['Clot risk (mechanical valve, recent stent or PE): the team weighs it', 'Protamine: hypotension, anaphylaxis'] },
      { id: 'txa', name: 'Tranexamic acid', icon: 'syringe', tag: 'Evidence emerging', dose: 'Nebulized (studied: 500 mg three times daily) or IV, <b>per order</b>. Trials were small and mostly in non-massive bleeding.',
        give: ['Antifibrinolytic: helps a clot hold', 'Watch for cough or wheeze with the nebulizer'],
        hold: ['Active clot (PE, DVT), seizure history', 'Kidney failure: dose adjusted'] },
      { id: 'blood', name: 'Blood products', icon: 'blood', tag: 'Transfusion', dose: 'Red cells for shock or a falling Hgb; platelets, plasma, cryoprecipitate by labs; <b>massive transfusion protocol</b> if unstable.',
        give: ['Two large-bore IVs; blood warmer for large volumes', 'Recheck Hgb, coags, Ca²⁺'],
        hold: ['Reaction: fever, rash, wheeze, BP ↓ → stop, call', 'Dyspnea, crackles after a unit: TACO or TRALI'] },
      { id: 'o2', name: 'Oxygen', icon: 'lungs', tag: 'Gas exchange', dose: 'O₂ to the ordered SpO₂ target; high-flow or reservoir mask as needed.',
        give: ['Plus suction and bleeding side down', 'Intubation if they can’t clear the blood or SpO₂ keeps falling'],
        hold: ['NIV while actively bleeding', 'CO₂ retainers: lower target per order'] },
      { id: 'cough', name: 'Cough suppressant', icon: 'pill', tag: 'Case by case', dose: 'Mild opioid cough suppressant (e.g., codeine) <b>only if ordered</b>.',
        give: ['Small, controlled bleed: violent coughing can restart it'],
        hold: ['Massive bleed: they must <b>cough the blood out</b>', 'Drowsy, can’t protect the airway; RR ↓'] },
      { id: 'dah', name: 'DAH treatment', icon: 'drop', tag: 'DAH', dose: 'High-dose <b>IV methylprednisolone</b> (pulse, per order) ± <b>cyclophosphamide or rituximab</b>; <b>plasma exchange</b> for anti-GBM.',
        give: ['Vasculitis (GPA), anti-GBM, SLE', 'Glucose checks; infection signs'],
        hold: ['Plasma exchange: tingling, cramps (low Ca²⁺ from citrate), BP ↓', 'Fever, low WBC: call'] }
    ]
  };

  /* ---------- 4) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'lungs', label: 'Drowning in blood', when: 'Massive hemoptysis', sev: 'critical',
        signs: ['Gurgling, can’t clear blood, SpO₂ ↓', 'Agitation, then drowsiness'],
        do: ['Bleeding side down, suction, O₂', 'Rapid response; large ETT + bronchoscope'] },
      { icon: 'warn', label: 'Blood in the ETT', when: 'Intubated patient', sev: 'critical',
        signs: ['Blood up the tube; peak pressure ↑, VT ↓', 'A clot can block the tube'],
        do: ['Suction; call the provider now', 'Bronchoscopy; lung isolation'] },
      { icon: 'blood', label: 'Hemorrhagic shock', when: 'Large or ongoing bleed', sev: 'critical',
        signs: ['HR ↑, BP ↓, Hgb ↓, cool skin'],
        do: ['Two large-bore IVs, blood, massive transfusion', 'Reverse anticoagulants per order'] },
      { icon: 'drop', label: 'DAH', when: 'Vasculitis, SLE, after transplant', sev: 'severe',
        signs: ['Hgb falling, new diffuse infiltrates, hypoxemia', 'Hemoptysis may be absent; blood or protein in the urine'],
        do: ['Notify; prepare for bronchoscopy + BAL', 'Steroids, plasma exchange per order'] },
      { icon: 'pulse', label: 'PA catheter tear', when: 'After a balloon wedge', sev: 'critical',
        signs: ['Sudden hemoptysis right after wedging'],
        do: ['Call STAT; airway team; bleeding side down (usually right)', 'Leave the catheter in place; don’t pull it or re-wedge unless the provider directs (may re-inflate to tamponade)'] },
      { icon: 'legs', label: 'Leg weakness after embolization', when: 'Hours after BAE', sev: 'critical',
        signs: ['New numbness or weakness in the legs'],
        do: ['Notify now (spinal cord ischemia)', 'Neuro checks; also check the groin'] }
    ]
  };

  /* ---------- 5) test ---------- */
  D.quiz = [
    { tag: 'Positioning', plan: [TP.ph, TP.airway],
      q: 'A 58-year-old man with bronchiectasis has coughed up about 200 mL of bright red blood in the last hour. SpO₂ is 90% on 6 L/min. A CT earlier today located the bleeding in the right upper lobe. While help is on the way, how should the nurse position him?',
      options: ['Right side down (right lateral decubitus)', 'Left side down (left lateral decubitus)', 'Flat on his back with the legs raised', 'Prone, so the blood drains out of the mouth'], answer: 0,
      why: 'Bleeding side down keeps the blood in the right lung and protects the left (good) lung for gas exchange. In massive hemoptysis death is usually from asphyxia, not blood loss. Flat or head-down positions let blood run into the good lung.' },
    { tag: 'Lung or gut?', plan: [TP.ph],
      q: 'A patient with cirrhosis is bringing up blood in the emergency department. Which finding points to the LUNGS rather than the stomach as the source?',
      options: ['Bright red, frothy blood mixed with sputum', 'Dark brown coffee-grounds material with food in it', 'Nausea and retching before the bleeding', 'An acidic pH of the material'], answer: 0,
      why: 'Hemoptysis is coughed up: bright red, frothy, mixed with sputum, alkaline, with cough or dyspnea. Hematemesis is vomited: dark or coffee grounds, food, acidic, with nausea. Blood from the nose or throat can mimic both, so look there too.' },
    { tag: 'DAH', plan: [TP.ph, TP.bronch],
      q: 'Two weeks after a stem cell transplant, a patient has new hypoxemia and diffuse infiltrates in both lungs. Hgb fell from 9.8 to 7.6 g/dL with no visible bleeding. Which bronchoalveolar lavage finding supports diffuse alveolar hemorrhage?',
      options: ['Each sequential saline aliquot returns bloodier', 'The first aliquot is bloody, and each one after it comes back clearer', 'Thick purulent secretions from one lobe', 'A clear return with many neutrophils only'], answer: 0,
      why: 'In DAH the blood comes from alveoli everywhere, so each lavage pulls back more blood. A return that clears points to blood from one airway. Hemoptysis is absent in up to a third of DAH; a falling Hgb with diffuse infiltrates is the clue. Treatment targets the cause (steroids, immunosuppressants; plasma exchange for anti-GBM).' },
    { type: 'sata', tag: 'Airway prep', plan: [TP.airway, TP.bronch, TP.emerg],
      q: 'A patient with massive hemoptysis is about to be intubated. Which should the nurse have ready? Select all that apply.',
      options: ['An endotracheal tube of 8.0 mm or larger', 'Two working suction setups', 'A flexible bronchoscope at the bedside', 'A bronchial blocker or double-lumen tube, per the team', 'A 6.0 mm tube so it passes easily'], answer: [0, 1, 2, 3],
      why: 'A large tube lets the bronchoscope pass and suction work; a small tube clots off and blocks the scope. Blood fills a suction canister fast, so have two. A blocker or double-lumen tube isolates the good lung.' },
    { tag: 'After embolization', plan: [TP.ph, TP.endo],
      q: 'Six hours after bronchial artery embolization through the right femoral artery, which finding needs IMMEDIATE notification?',
      options: ['New weakness and numbness in both legs', 'Mild chest pain with deep breaths that eases with acetaminophen', 'Temperature 37.9 °C (100.2 °F)', 'Streaks of dark old blood in the sputum'], answer: 0,
      why: 'New leg weakness or numbness suggests spinal cord ischemia: a rare but serious complication when a spinal artery shares the embolized supply. Mild chest pain, low-grade fever and dark old blood clearing from the airway are common after embolization. Also check the groin site and leg pulses.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Davidson K, Shojaee S. Managing massive hemoptysis. Chest. 2020;157(1):77-88. doi:10.1016/j.chest.2019.07.012',
      'Wand O, Guber E, Guber A, Epstein Shochet G, Israeli-Shani L, Shitrit D. Inhaled tranexamic acid for hemoptysis treatment: a randomized controlled trial. Chest. 2018;154(6):1379-1384.',
      'Gopinath B, Mishra PR, et al. Nebulized vs IV tranexamic acid for hemoptysis: a pilot randomized controlled trial. Chest. 2023;163(5):1176-1184. doi:10.1016/j.chest.2022.11.021',
      'Park MS. Diffuse alveolar hemorrhage. Tuberc Respir Dis (Seoul). 2013;74(4):151-162.',
      'Lara AR, Schwarz MI. Diffuse alveolar hemorrhage. Chest. 2010;137(5):1164-1171.',
      'Bidwell JL, Pachner RW. Hemoptysis: diagnosis and management. Am Fam Physician. 2005;72(7):1253-1260.',
      'US Food and Drug Administration. Update on safety of Andexxa (coagulation factor Xa [recombinant], inactivated-zhzo): FDA safety communication. December 18, 2025.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Airway first, bleeding side down, large ETT, lung isolation, CT angiography and bronchial artery embolization as first-line definitive therapy: Davidson & Shojaee 2020. Nebulized tranexamic acid: Wand 2018 (non-massive hemoptysis; massive bleeding excluded) and Gopinath 2023 (pilot, ED): evidence is still limited. DAH (presentation, progressively bloodier lavage, steroids ± cyclophosphamide or rituximab, plasma exchange for anti-GBM): Park 2013, Lara & Schwarz 2010. Definitions of "massive" vary. pH rule (hemoptysis alkaline, hematemesis acidic): Bidwell & Pachner 2005. The ~150 mL airway volume and drug doses are general teaching values. Reversal agents follow product labels and local protocols; andexanet alfa: FDA safety communication, Dec 18, 2025 (more thrombosis in ANNEXA-I; US sales ended Dec 22, 2025). PA catheter tear: "bleeding side down" is the general hemoptysis rule applied here; leaving the catheter in place (the provider may re-inflate the balloon to tamponade) is the provider’s call.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
