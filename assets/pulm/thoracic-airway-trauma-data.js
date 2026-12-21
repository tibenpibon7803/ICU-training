/*
 * Thoracic and airway trauma (rib fractures, flail chest, pulmonary contusion, tracheobronchial injury / tracheal
 * perforation, diaphragm rupture, sternal fracture) — QUICK-format lesson (Respiratory 12).
 * Page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js (steps, quiz, exam),
 * assets/cardio/cardio.js (classify, meds) and assets/lesson/lesson.js (points, redflags)).
 * No new components: the key picture is a 2-set `classify` deck ("What broke?" / "Which ribs?") whose drawing is a picture
 * type ('chestx') registered below through the public hook CardioUI.addVis (only this page uses it): one front view of the
 * chest (ribs, sternum, trachea and bronchi, lungs, heart, diaphragm, liver, spleen) with the selected injury drawn on it.
 * The drawing carries invisible tap zones (.ttx-hit, data-go = item id); one delegated click handler at the bottom of this
 * file presses the matching item button, so the learner can tap the chest itself. The buttons stay the keyboard / screen
 * reader route (the zones are aria-hidden).
 * Clinical source of truth (verified by web search, Dec 2026): EAST pain management guideline for blunt thoracic trauma
 * (Galvagno 2016: epidural and multimodal analgesia conditionally recommended; low-quality evidence); EAST rib fixation
 * guideline (Kasotakis 2017: SSRF conditionally recommended in adult flail chest (less mortality, ventilator days, ICU stay,
 * pneumonia, tracheostomy); no recommendation for non-flail fractures); EAST pulmonary contusion / flail chest guideline
 * (Simon 2012: no steroids; do not over-restrict fluid but avoid unnecessary fluid once resuscitated; trial of mask CPAP in
 * alert patients with marginal respiratory status; avoid ventilating only to splint the chest wall; PEEP / CPAP when
 * ventilated); Bulger 2000 (elderly: each additional rib fracture raised mortality, OR 1.19, and pneumonia); ATLS 11th ed.
 * (needle decompression site: 4th–5th ICS just anterior to the midaxillary line, same as obstructive.html and
 * pleural-space-abnormalities.html; massive hemothorax thresholds as taught in pleural-space-abnormalities.html); AACN Core
 * Curriculum (Hartjes 2023).
 * Flail definition varies (≥ 3 adjacent ribs each broken in ≥ 2 places is the common radiographic definition; some sources
 * use 2 or more ribs; the ATLS wording was not read this session): both are stated. Not confirmed in a primary source this session (taught as general
 * teaching points, not attributed to a guideline): "no prophylactic antibiotics for contusion" (taught as "antibiotics treat a
 * proven pneumonia"), the named regional blocks (paravertebral, serratus anterior, erector spinae), the left-sided
 * predominance of blunt diaphragm rupture and the tracheobronchial injury signs (standard trauma teaching).
 * Overlap is linked, not repeated: pneumothorax, hemothorax, chest tubes → pleural-space-abnormalities.html; blunt cardiac
 * injury, tamponade, aortic tear → ../cardiovascular/cardiac-trauma.html; tension physiology → ../shock/obstructive.html.
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026
 * (assets/site/curriculum.js). Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '12. Thoracic and airway trauma' }],
    end: 'Done with thoracic and airway trauma?',
    endLinks: [
      { label: 'Related: Pleural space abnormalities (pneumothorax, hemothorax, chest tubes)', href: 'pleural-space-abnormalities.html', icon: 'lungs' },
      { label: 'Related: Cardiac trauma (blunt cardiac injury, tamponade, aortic tear)', href: '../cardiovascular/cardiac-trauma.html', icon: 'heart' },
      { label: 'Related: Obstructive shock (tension pneumothorax, needle sites)', href: '../shock/obstructive.html#ptx', icon: 'block' },
      { label: 'Related: Acute respiratory failure (high-flow, BiPAP, intubation)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: Thoracic surgery (lobectomy, pneumonectomy, bronchopleural fistula)', href: 'thoracic-surgery.html', icon: 'lungs' }
    ]
  };

  /* ---------- page shell (QUICK: key picture → the spiral + nursing points → drug + action cards → red flags → test) ---------- */
  D.page = {
    title: 'Thoracic and Airway Trauma',
    lead: 'Broken ribs rarely kill by themselves. The pain that stops a deep breath, and the bruised lung underneath, do.',
    eyebrow: 'CCRN test plan · Respiratory 12',
    format: { type: 'quick', min: 6 },
    hero: ['#10213a', '#1d3f6e', '#e8590c'],
    chips: ['Pain control = breathing', 'Older adult + ribs = high risk', 'Flail: worry about the lung below', 'Contusion worst at 24–72 h', 'Big air leak: torn airway', 'Bowel sounds in the chest'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: tap the chest', sub: 'Tap a spot on the chest (or a button) to see what broke, what you see and what you do. "Which ribs?" shows what sits under each level.', components: ['classify'] },
      { id: 'care', nav: 'Nursing', title: 'Break the spiral: pain → shallow breaths → pneumonia', sub: 'The steps, then 6 nursing points. Tap a chip.', components: ['steps@spiral', 'points@care'] },
      { id: 'cards', nav: 'Cards', title: 'Drug and action cards', sub: 'Give / Hold if. Tap a card.', components: ['meds'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Call now. Tap for signs and the first action.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    tt: 'Thoracic and airway trauma (e.g., fractured rib, lung contusion, tracheal perforation)',
    pleural: 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)',
    arf: 'Acute respiratory failure',
    ctrauma: 'Cardiac trauma',
    pain: 'Pain',
    painA: 'Conduct pain assessments',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    mAir: 'airway management',
    mBronch: 'bronchoscopy',
    mCt: 'chest tubes',
    mNippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    mO2: 'oxygen therapy delivery devices',
    mMeds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['12. ' + TP.tt, '8. ' + TP.pleural, '4. ' + TP.arf] },
      { label: 'Cardiovascular', icon: 'heart', items: ['6. ' + TP.ctrauma] },
      { label: 'Multisystem', icon: 'pump', items: ['14. ' + TP.pain] },
      { label: 'Nursing actions', icon: 'check', items: [TP.painA, TP.emerg] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mAir, TP.mBronch, TP.mCt, TP.mNippv, TP.mO2, TP.mMeds] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. The two nursing actions are General. Last group: the first five are Respiratory actions; medications is General. Respiratory is 12% of the exam.'
  };

  /* ---------- key picture: picture type 'chestx' (classify vis) ----------
   * Front view, patient facing you (patient's RIGHT = viewer's left). viewBox 260 x 250.
   * kind (set "What broke?"): ribs | flail | contusion | airway | diaphragm | sternum
   * kind (set "Which ribs?"): upper | middle | lower
   * Tap zones: .ttx-hit rects with data-go = the item id of the same set (set: 'what' | 'level'). */
  var HL = '#e8590c', RED = '#c92a2a';
  function ribY(i) { return 40 + (i - 1) * 14.2; }               // rib 1..12, front view (schematic)
  function ribPath(i, side) {                                       // side -1 = viewer left (patient right), +1 = viewer right
    var y = ribY(i), c = 130, inner = i >= 11 ? 70 : 8, outer = i >= 11 ? 92 - (i - 10) * 4 : 84 - Math.max(0, i - 8) * 6;   // 11–12: short floating stubs at the flank
    var x0 = c + side * inner, x1 = c + side * (inner + (outer - inner) * 0.55), x2 = c + side * outer;
    return 'M' + x0 + ' ' + y + ' C' + x1 + ' ' + (y + 2) + ' ' + (x2 - side * 6) + ' ' + (y + 10) + ' ' + x2 + ' ' + (y + 24);
  }
  function chestSVG(v) {
    var k = v.kind, lvl = v.set === 'level', s = '', i, lab;
    function t(x, y, txt, col, a, sz) { return '<text x="' + x + '" y="' + y + '" font-size="' + (sz || 11) + '" font-weight="750" fill="' + (col || '#3b4a5e') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + txt + '</text>'; }
    function crack(x, y) { return '<path d="M' + (x - 4) + ' ' + (y - 6) + ' l5 4 -4 3 5 5" fill="none" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'; }
    var hiRib = function (n) {
      if (k === 'upper') return n <= 2; if (k === 'middle') return n >= 3 && n <= 9; if (k === 'lower') return n >= 10;
      return false;
    };
    // body, neck, organs
    s += '<path d="M112 0 V30 H148 V0" fill="#f3d6c6" stroke="#c9a08a" stroke-width="1.4"/>';
    s += '<path d="M40 250 C34 180 30 110 40 60 C48 40 80 32 112 28 H148 C180 32 212 40 220 60 C230 110 226 180 220 250 Z" fill="#f3d6c6" stroke="#c9a08a" stroke-width="1.5"/>';
    var lowerHi = k === 'lower';
    s += '<path d="M54 200 C76 172 110 172 128 190 L122 230 C98 240 66 232 54 216 Z" fill="' + (lowerHi ? '#e8590c' : '#d9a28c') + '" fill-opacity="' + (lowerHi ? '.55' : '.9') + '" stroke="#a5735e" stroke-width="1.2"/>';
    s += '<ellipse cx="196" cy="212" rx="17" ry="11" fill="' + (lowerHi ? '#e8590c' : '#c98bb0') + '" fill-opacity="' + (lowerHi ? '.6' : '.9') + '" stroke="#9c5f86" stroke-width="1.2"/>';
    var lungF = k === 'middle' ? '#ffc9c9' : '#ffe3e8';
    s += '<path d="M122 52 C96 50 62 70 56 120 C52 160 58 186 66 192 C86 184 106 176 122 168 Z" fill="' + lungF + '" stroke="#d6336c" stroke-width="1.4"/>';
    s += '<path d="M138 52 C164 50 198 70 204 120 C208 160 202 186 194 194 C176 186 162 180 152 176 C150 160 146 140 138 128 Z" fill="' + lungF + '" stroke="#d6336c" stroke-width="1.4"/>';
    s += '<path d="M128 120 C140 114 160 118 166 132 C172 150 160 170 140 176 C126 170 118 156 120 140 Z" fill="#ff8787" stroke="#c92a2a" stroke-width="1.2"' + (k === 'sternum' ? '' : ' fill-opacity=".75"') + '/>';
    // diaphragm (patient's right dome higher)
    if (k === 'diaphragm') {
      s += '<path d="M56 198 C78 168 112 170 128 188" fill="none" stroke="#5c3d2e" stroke-width="3"/>';
      s += '<path d="M132 188 C142 182 150 178 158 176" fill="none" stroke="#5c3d2e" stroke-width="3"/><path d="M190 182 C196 186 200 190 204 196" fill="none" stroke="#5c3d2e" stroke-width="3"/>';
      s += '<g fill="#ffd8a8" stroke="#d9480f" stroke-width="1.6"><path d="M158 198 C156 180 164 166 176 162 C190 158 196 170 190 178 C184 186 172 180 168 190 C166 196 170 204 176 206 Z"/><path d="M170 160 C168 148 178 140 188 144 C196 148 194 158 186 162"/></g>';
      s += '<path d="M160 150 l6 -3 m-6 3 l3 6" stroke="' + RED + '" stroke-width="2" fill="none"/>';
    } else s += '<path d="M56 198 C78 168 112 170 128 188 C146 172 178 168 204 196" fill="none" stroke="#5c3d2e" stroke-width="3"/>';
    // ribs (in front of the lungs), clavicles, sternum
    for (i = 1; i <= 12; i++) {
      var on = hiRib(i);
      s += '<path d="' + ribPath(i, -1) + '" fill="none" stroke="' + (on ? HL : '#e2cdb7') + '" stroke-width="' + (on ? 4.2 : 3.4) + '" stroke-linecap="round"/>';
      s += '<path d="' + ribPath(i, 1) + '" fill="none" stroke="' + (on ? HL : '#e2cdb7') + '" stroke-width="' + (on ? 4.2 : 3.4) + '" stroke-linecap="round"/>';
    }
    s += '<path d="M124 34 C100 28 74 30 52 40 M136 34 C160 28 186 30 208 40" fill="none" stroke="#8d6e63" stroke-width="3.6" stroke-linecap="round"/>';
    s += '<rect x="124" y="36" width="12" height="122" rx="5" fill="' + (k === 'sternum' ? '#ffd8a8' : '#efe0cf') + '" stroke="' + (k === 'sternum' ? HL : '#b08968') + '" stroke-width="' + (k === 'sternum' ? 2.2 : 1.2) + '"/>';
    // trachea + mainstem bronchi (drawn over the sternum, schematic)
    s += '<g fill="none" stroke="' + (k === 'airway' ? '#495057' : '#adb5bd') + '" stroke-width="7" stroke-linecap="round"><path d="M130 2 V80"/><path d="M130 80 C124 84 116 88 106 98"/><path d="M130 80 C136 84 144 88 154 96"/></g>';
    // the injuries
    if (k === 'ribs') {
      [5, 6, 7].forEach(function (n) { s += crack(52 + (n - 5) * 1.2, ribY(n) + 20); });
      s += '<path d="M64 160 C76 150 96 152 104 162 C98 176 78 182 66 178 Z" fill="#868e96" fill-opacity=".55"/>';
      s += t(4, 264, 'pain → shallow breaths → collapsed base', '#495057', null, 10.5);
    }
    if (k === 'flail') {
      s += '<path d="M166 ' + (ribY(4) + 3) + ' L200 ' + (ribY(4) + 18) + ' L208 ' + (ribY(7) + 26) + ' L170 ' + (ribY(7) + 6) + ' Z" fill="' + HL + '" fill-opacity=".35"/>';
      [4, 5, 6, 7].forEach(function (n) { s += crack(168, ribY(n) + 4) + crack(204, ribY(n) + 22); });
      s += '<path d="M236 122 H214 M220 116 l-6 6 6 6" fill="none" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<ellipse cx="180" cy="118" rx="14" ry="11" fill="#9c36b5" fill-opacity=".35"/>';
      s += t(256, 264, 'segment sinks IN on breath in', RED, 'end', 10.5);
    }
    if (k === 'contusion') {
      s += '<g fill="#862e9c"><ellipse cx="88" cy="118" rx="22" ry="18" fill-opacity=".35"/><ellipse cx="92" cy="122" rx="13" ry="11" fill-opacity=".45"/><circle cx="76" cy="108" r="3" fill-opacity=".5"/><circle cx="104" cy="132" r="2.6" fill-opacity=".5"/></g>';
      s += t(4, 264, 'bruised lung: blood + fluid, worst at 24–72 h', '#862e9c', null, 10.5);
    }
    if (k === 'airway') {
      s += '<path d="M114 86 l-4 6 5 2 -4 6" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>';
      var b = [[104, 12], [156, 14], [98, 26], [162, 30], [110, 44], [150, 50], [118, 64], [142, 70], [90, 40], [170, 44], [124, 100], [136, 104]];
      b.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#fff" stroke="#1c7ed6" stroke-width="1.4"/>'; });
      s += t(4, 264, 'air escapes: neck, mediastinum, chest tube', '#1c7ed6', null, 10.5);
    }
    if (k === 'diaphragm') s += t(256, 264, 'bowel up in the LEFT chest', '#d9480f', 'end', 10.5);
    if (k === 'sternum') {
      s += '<path d="M124 96 l5 3 -3 3 5 3 3 -1" fill="none" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>';
      s += t(4, 264, 'front impact: screen the heart (ECG)', RED, null, 10.5);
    }
    if (k === 'upper') {
      s += '<path d="M70 50 C90 46 112 50 124 60 M190 50 C170 46 148 50 136 60" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>';
      s += '<path d="M124 108 C118 84 142 78 146 96" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
      s += t(4, 264, 'ribs 1–2: big force; vessels + aorta nearby', RED, null, 10.5);
    }
    if (k === 'middle') s += t(4, 264, 'ribs 3–9: lung below (pneumo-, hemothorax)', '#c2255c', null, 10.5);
    if (k === 'lower') s += t(4, 264, 'ribs 10–12: liver (R), spleen (L), kidneys', HL, null, 10.5);
    s += t(6, 14, 'patient’s R', '#52637a', null, 10) + t(254, 14, 'L', '#52637a', 'end', 10);
    // tap zones (invisible; order = stacking: later wins)
    var Z = lvl ? [['lower', 0, 176, 260, 74], ['middle', 0, 72, 260, 104], ['upper', 0, 0, 260, 72]]
      : [['diaphragm', 30, 176, 200, 74], ['contusion', 70, 50, 52, 124], ['contusion', 140, 50, 28, 124], ['ribs', 30, 56, 40, 136], ['flail', 166, 60, 64, 120], ['airway', 108, 0, 44, 92], ['sternum', 114, 92, 32, 70]];
    s += '<g aria-hidden="true">' + Z.map(function (z) { return '<rect class="ttx-hit" data-go="' + z[0] + '" x="' + z[1] + '" y="' + z[2] + '" width="' + z[3] + '" height="' + z[4] + '" fill="#000" fill-opacity="0" style="cursor:pointer"/>'; }).join('') + '</g>';
    lab = {
      ribs: 'Front of the chest: three right-sided ribs broken on the side; the right lung base below them is collapsed from shallow breathing',
      flail: 'Front of the chest: four adjacent left ribs each broken in two places make a loose segment that sinks in when the patient breathes in, over a bruised lung',
      contusion: 'Front of the chest: a bruise in the right lung, blood and fluid filling the air sacs',
      airway: 'Front of the chest: a tear in the right mainstem bronchus near the carina, with air bubbles in the neck and around the mediastinum',
      diaphragm: 'Front of the chest: the left half of the diaphragm is torn and bowel has moved up into the left chest',
      sternum: 'Front of the chest: a crack across the sternum; the heart lies behind it',
      upper: 'Front of the chest: ribs 1 and 2 highlighted, next to the subclavian vessels and the aortic arch',
      middle: 'Front of the chest: ribs 3 to 9 highlighted over both lungs',
      lower: 'Front of the chest: ribs 10 to 12 highlighted over the liver on the right and the spleen on the left'
    }[k] || 'Front of the chest';
    return '<svg class="cl-svg cl-wide ttx-svg" viewBox="0 0 260 268" role="img" aria-label="' + lab + '" style="max-width:340px">' + s + '</svg>';
  }
  if (window.CardioUI && window.CardioUI.addVis) window.CardioUI.addVis('chestx', chestSVG);

  /* ---------- 1) key picture (classify) ---------- */
  D.classify = {
    label: 'Question',
    sets: [
      { id: 'what', label: 'What broke?', sub: '6 injuries', icon: 'lungs', compareLabel: 'Compare all', cols: 3, colsSm: 3,
        rows: [{ key: 'see', label: 'You see' }, { key: 'do', label: 'You do' }, { key: 'watch', label: 'Watch for' }],
        items: [
          { id: 'ribs', label: 'Rib fractures', short: 'Ribs', sub: 'most common', sev: 'severe', vis: { type: 'chestx', set: 'what', kind: 'ribs' },
            text: 'The danger is the <b>pain</b>: no deep breath, no cough, then atelectasis and pneumonia. <b>Older adults</b> do worst: each extra broken rib raises the risk of death.',
            rows: { see: 'Point tenderness, crepitus, <b>shallow fast breathing</b>, weak cough, falling incentive spirometer volume.',
              do: '<b>Pain control first</b> (multimodal; epidural or nerve block per order), incentive spirometry, cough, sit up, walk.',
              watch: 'Pneumonia (day 3+), <b>late pneumothorax or hemothorax</b>, oversedation from opioids.' } },
          { id: 'flail', label: 'Flail chest', short: 'Flail', sub: 'loose segment', sev: 'critical', vis: { type: 'chestx', set: 'what', kind: 'flail' },
            text: 'Adjacent ribs each broken in <b>2 or more places</b> (usually <b>3 or more</b> ribs; some sources: 2). The segment moves <b>paradoxically</b>: in on inspiration. The real problem is the <b>bruised lung underneath</b>.',
            rows: { see: '<b>Paradoxical</b> chest movement (may be hidden by splinting or the ventilator), pain, hypoxemia.',
              do: 'Pain control, O₂, pulmonary toilet; mask CPAP or high-flow if alert and borderline; intubate for respiratory failure, not to splint the wall.',
              watch: 'Contusion getting worse, tiring, pneumothorax. <b>Rib fixation (SSRF)</b> may be offered.' } },
          { id: 'contusion', label: 'Pulmonary (lung) contusion', short: 'Contusion', sub: 'bruised lung', sev: 'critical', vis: { type: 'chestx', set: 'what', kind: 'contusion' },
            text: 'Blood and edema fill the alveoli under the impact. It <b>worsens over 24–72 hours</b>: the first x-ray can look fine.',
            rows: { see: 'SpO₂ ↓, P/F ratio ↓, crackles, blood-tinged sputum, patchy opacity that grows on day 1–3.',
              do: 'O₂, pulmonary toilet, pain control; <b>enough fluid to perfuse, not more</b>; PEEP or CPAP per order.',
              watch: '<b>No steroids.</b> Pneumonia, ARDS. Antibiotics treat a proven pneumonia, not the bruise.' } },
          { id: 'airway', label: 'Tracheobronchial injury (tracheal perforation)', short: 'Airway', sub: 'torn trachea or bronchus', sev: 'critical', vis: { type: 'chestx', set: 'what', kind: 'airway' },
            text: 'Torn trachea or bronchus (blunt: usually near the carina; also a traumatic intubation). Air leaks into the neck, mediastinum and pleura.',
            rows: { see: '<b>Subcutaneous emphysema</b>, pneumomediastinum (<b>Hamman crunch</b>: a crackle with each heartbeat), hemoptysis, hoarseness; a <b>big air leak that does not stop</b> after a chest tube; the lung stays down.',
              do: 'Airway team; <b>bronchoscopy</b> finds it; the provider may intubate past the tear or into the other mainstem (selective intubation); a 2nd chest tube; surgery.',
              watch: 'Do not clamp a bubbling chest tube. Tension pneumothorax with positive pressure ventilation.' } },
          { id: 'diaphragm', label: 'Diaphragm rupture', short: 'Diaphragm', sub: 'mostly left', sev: 'severe', vis: { type: 'chestx', set: 'what', kind: 'diaphragm' },
            text: 'Usually <b>left</b> (the liver shields the right). Abdominal organs move up into the chest; it can be missed for days.',
            rows: { see: '<b>Bowel sounds in the chest</b>, dyspnea, an NG tube coiled above the diaphragm on x-ray.',
              do: 'Surgery repairs it. NG tube to decompress the stomach per order.',
              watch: 'Strangulated bowel; a chest tube can injure the bowel: report the x-ray before one is placed.' } },
          { id: 'sternum', label: 'Sternal fracture', short: 'Sternum', sub: 'front impact', sev: 'moderate', vis: { type: 'chestx', set: 'what', kind: 'sternum' },
            text: 'Steering wheel or seat belt. Treated with pain control. A sternal fracture alone does not predict blunt cardiac injury, but the same front impact can bruise the heart: screen with a 12-lead ECG (± troponin) per protocol.',
            rows: { see: 'Pain and tenderness over the sternum, a step on palpation.',
              do: 'Pain control; <b>12-lead ECG</b> (± troponin) per protocol to screen for blunt cardiac injury. Details: <a href="../cardiovascular/cardiac-trauma.html">Cardiac trauma</a>.',
              watch: 'Dysrhythmias, tamponade, aortic injury from the same crash.' } }
        ] },
      { id: 'level', label: 'Which ribs?', sub: 'what lies under them', icon: 'search', compareLabel: 'Compare all',
        rows: [{ key: 'means', label: 'Tells you' }, { key: 'check', label: 'Check' }],
        items: [
          { id: 'upper', label: 'Upper ribs (1st–2nd)', short: 'Upper', sub: 'ribs 1–2', sev: 'critical', vis: { type: 'chestx', set: 'level', kind: 'upper' },
            text: 'These ribs are short and well protected: breaking them takes <b>high energy</b>.',
            rows: { means: 'Look for injury to the <b>great vessels</b> (subclavian, aorta) and the brachial plexus.', check: 'Arm pulses and BP in both arms, hand strength and feeling; CT angiography per order.' } },
          { id: 'middle', label: 'Middle ribs (3rd–9th)', short: 'Middle', sub: 'ribs 3–9', sev: 'severe', vis: { type: 'chestx', set: 'level', kind: 'middle' },
            text: 'The most common level. The lung lies right underneath.',
            rows: { means: 'Pneumothorax, hemothorax, contusion; several adjacent ribs broken twice = flail.', check: 'Breath sounds both sides, SpO₂, work of breathing, chest x-ray repeated as ordered.' } },
          { id: 'lower', label: 'Lower ribs (10th–12th)', short: 'Lower', sub: 'ribs 10–12', sev: 'severe', vis: { type: 'chestx', set: 'level', kind: 'lower' },
            text: 'Ribs 10–12 cover the upper abdomen (the diaphragm rises high on expiration): the danger is in the <b>abdomen</b>.',
            rows: { means: '<b>Liver</b> (right), <b>spleen</b> (left), kidneys; diaphragm.', check: 'Abdominal pain or distension, HR ↑, BP ↓, Hgb ↓, hematuria; FAST or CT per order.' } }
        ] }
    ],
    note: 'Teaching drawing, schematic front view (patient’s right on your left). Tap the picture itself or the buttons. Pneumothorax, hemothorax and chest tubes: <a href="pleural-space-abnormalities.html">Pleural space abnormalities</a>. Heart and aorta: <a href="../cardiovascular/cardiac-trauma.html">Cardiac trauma</a>.'
  };

  /* ---------- 2a) the spiral (shock.js steps) ---------- */
  D.spiral = { steps: [
    { icon: 'warn', title: 'Pain', bullets: ['Every breath hurts', 'Measure it by <b>function</b>: can they take a deep breath and cough?'] },
    { icon: 'lungs', title: 'Splinting', bullets: ['Small, fast breaths; no cough', 'Incentive spirometer volume falls'] },
    { icon: 'droplets', title: 'Atelectasis + secretions', bullets: ['Bases collapse, mucus pools', 'SpO₂ drifts down, fever'] },
    { icon: 'virus', title: 'Pneumonia + failure', bullets: ['Often from day 3', 'Intubation, longer ICU stay, death (older adults most)'], warn: 'Break it at step 1: treat the pain early, and well enough to breathe and cough.' }
  ] };

  /* ---------- 2b) nursing points ---------- */
  D.care = {
    items: [
      { icon: 'pill', label: 'Pain control', sev: 'critical', text: 'The key intervention. <b>Multimodal</b>: scheduled acetaminophen ± NSAID, opioid for breakthrough, <b>epidural or nerve block</b> per order. Reassess after every dose.' },
      { icon: 'eye', label: 'Not too sleepy', sev: 'severe', text: 'Opioids + an older patient: check <b>sedation level and RR before each dose</b>; ETCO₂ if available. A sleepy patient does not cough.' },
      { icon: 'gauge', label: 'Spirometer + cough', sev: 'info', text: 'Incentive spirometry about <b>10 times an hour</b> awake; splint with a pillow to cough. Chart the volume: a falling number is an early warning.' },
      { icon: 'bed', label: 'Up and moving', sev: 'info', text: 'HOB up, turn, <b>out of bed early</b> as allowed. Suction if they cannot clear secretions.' },
      { icon: 'lungs', label: 'O₂, high-flow, CPAP', sev: 'moderate', text: 'O₂ to target. Alert but struggling: <b>high-flow or mask CPAP / BiPAP per order</b>. Intubate for respiratory failure, not to splint the ribs.' },
      { icon: 'search', label: 'Late surprises', sev: 'severe', text: 'A <b>pneumothorax or hemothorax</b> can appear days later. New dyspnea, one quiet side, SpO₂ ↓: notify, chest x-ray.' }
    ]
  };

  /* ---------- 3) drug + action cards (cardio.js meds) ---------- */
  D.meds = {
    labels: { give: 'Give / do', hold: 'Hold / call if' },
    items: [
      { id: 'base', name: 'Acetaminophen ± NSAID', icon: 'pill', tag: 'Multimodal base', dose: '<b>Scheduled</b>, not only "as needed", per order. NSAID (e.g., ketorolac) if kidneys and bleeding risk allow.',
        give: ['Around the clock: fewer opioid doses needed', 'Check the daily acetaminophen total from all sources'],
        hold: ['NSAID: kidney injury, active bleeding, older adults per order', 'Liver disease: lower acetaminophen limit'] },
      { id: 'opioid', name: 'Opioids (IV, PCA)', icon: 'syringe', tag: 'Breakthrough', dose: 'Lowest dose that lets them <b>breathe deeply and cough</b>. PCA if they can use it.',
        give: ['Sedation level + RR before each dose; ETCO₂ if available', 'Bowel regimen'],
        hold: ['Drowsy, RR &lt; 10, SpO₂ falling: hold, stimulate, call', 'Naloxone ready per protocol'] },
      { id: 'epi', name: 'Epidural or nerve block', icon: 'needle', tag: 'Regional', dose: 'Thoracic epidural or a regional block (e.g., paravertebral, serratus anterior, erector spinae) with local anesthetic, placed by anesthesia.',
        give: ['Pain relief without heavy sedation', 'Check BP, sensory level, leg strength, the catheter site'],
        hold: ['BP ↓ (sympathetic block); new leg weakness or back pain: stop the infusion, call', 'Anticoagulant timing: per protocol before placement and removal'] },
      { id: 'niv', name: 'High-flow, CPAP / BiPAP', icon: 'lungs', tag: 'Per order', dose: 'High-flow nasal cannula or mask CPAP / BiPAP for an <b>alert</b> patient with borderline gas exchange.',
        give: ['Mask fit, skin, gastric distension', 'Reassess within 1–2 h'],
        hold: ['Drowsy, vomiting, cannot protect the airway', 'Untreated pneumothorax: positive pressure can make it tension'] },
      { id: 'ssrf', name: 'Rib fixation (SSRF)', icon: 'scalpel', tag: 'Surgery', dose: 'Plates on the broken ribs. Conditionally recommended for adult <b>flail chest</b> (EAST 2017): less mortality, ventilator days, ICU stay, pneumonia, tracheostomy.',
        give: ['Post-op: pain, chest tube, incision, deep breathing', 'Early mobility'],
        hold: ['Non-flail fractures: no guideline recommendation (team decision)'] }
    ]
  };

  /* ---------- 4) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'lungs', label: 'Tension pneumothorax', when: 'Any rib fracture, esp. after intubation', sev: 'critical',
        signs: ['SpO₂ ↓, BP ↓, HR ↑, one side silent', 'Ventilated: peak pressure ↑; JVD, tracheal shift (late)'],
        do: ['Call now; provider decompresses: <b>4th–5th ICS just anterior to the midaxillary line</b> (ATLS 11th ed.)', 'Then a chest tube'] },
      { icon: 'tube', label: 'Air leak that will not stop', when: 'Chest tube in place', sev: 'critical',
        signs: ['Continuous bubbling in the water seal, lung still down', 'Subcutaneous emphysema spreading, hemoptysis'],
        do: ['Do not clamp; check the system, then notify', 'Bronchoscopy; may need a 2nd tube or selective intubation'] },
      { icon: 'blood', label: 'Massive hemothorax', when: 'Chest tube output', sev: 'critical',
        signs: ['&gt; 1,500 mL right after insertion, or &gt; 200 mL/h for 2–4 h', 'HR ↑, BP ↓'],
        do: ['Surgeon now; blood, massive transfusion protocol', 'Details: <a href="pleural-space-abnormalities.html">Pleural space</a>'] },
      { icon: 'drop', label: 'Contusion getting worse', when: 'Day 1–3', sev: 'severe',
        signs: ['SpO₂ falling, RR ↑, crackles, pink sputum', 'Bigger opacity on x-ray'],
        do: ['O₂ / high-flow / CPAP per order; notify', 'Review fluid balance: no extra boluses'] },
      { icon: 'eye', label: 'Oversedated', when: 'Opioids, older adult', sev: 'severe',
        signs: ['Drowsy, RR &lt; 10, shallow breaths, ETCO₂ ↑'],
        do: ['Stop the opioid; stimulate; naloxone per protocol', 'Ask for a regional / multimodal plan'] },
      { icon: 'abd', label: 'Abdominal bleeding', when: 'Lower rib fractures', sev: 'critical',
        signs: ['Abdominal pain or distension, HR ↑, BP ↓, Hgb ↓'],
        do: ['Notify now; FAST or CT per order', 'Two large-bore IVs, type and crossmatch'] }
    ]
  };

  /* ---------- 5) test ---------- */
  D.quiz = [
    { tag: 'Rib fractures', plan: [TP.tt, TP.pain, TP.painA],
      q: 'A 79-year-old man fell at home and has fractures of right ribs 5 through 8. On day 2 his breathing is shallow at 28/min, his cough is weak and his incentive spirometer volume has fallen from 1,000 to 500 mL. He rates his pain 8/10 and says coughing is unbearable. Which action is the PRIORITY?',
      options: ['Ask the provider for better pain control, such as a nerve block', 'Apply a tight elastic binder around the chest to splint the ribs', 'Keep him on bed rest until his pain rating falls below 4', 'Hold the incentive spirometer until the pain is under control'], answer: 0,
      why: 'Pain is driving the spiral: shallow breaths and no cough lead to atelectasis and pneumonia, and older adults are at highest risk. Effective multimodal or regional analgesia lets him breathe deeply and cough. Binders and bed rest make breathing shallower; the spirometer should continue.' },
    { tag: 'Pulmonary contusion', plan: [TP.tt, TP.arf],
      q: 'A 44-year-old woman has a left pulmonary contusion after a crash yesterday. Today her SpO₂ is 89% on 4 L/min, she has crackles on the left, and the opacity on her x-ray is larger. BP is 124/76 mmHg and urine output is 50 mL/h. Which order should the nurse question?',
      options: ['A 2-liter crystalloid bolus over 1 hour', 'High-flow nasal cannula to the SpO₂ target', 'Incentive spirometry hourly while awake', 'Scheduled acetaminophen, opioid as needed'], answer: 0,
      why: 'A contusion often worsens over 24–72 hours. She is perfusing well (normal BP, good urine output), so a large fluid bolus would add to the edema in the bruised lung. Oxygen support, pulmonary toilet and pain control are all appropriate. Steroids are not used for pulmonary contusion.' },
    { tag: 'Airway injury', plan: [TP.tt, TP.mCt, TP.mBronch],
      q: 'After a high-speed crash, a patient has a right chest tube for a pneumothorax. There is continuous heavy bubbling in the water seal chamber, the lung has not re-expanded on x-ray, and subcutaneous emphysema is spreading up the neck. The system has no loose connections. Which injury does this suggest?',
      options: ['A tear in a mainstem bronchus near the carina', 'A lung contusion now filling with blood', 'A fractured sternum pressing on the lung', 'A torn left hemidiaphragm with bowel herniation'], answer: 0,
      why: 'A large, persistent air leak with a lung that stays down despite a working chest tube points to a tracheobronchial injury: air pours out of the torn airway faster than the tube removes it. Expect bronchoscopy, possibly a second chest tube or selective intubation, and surgical repair. Do not clamp the tube.' },
    { tag: 'Diaphragm', plan: [TP.tt, TP.emerg],
      q: 'A driver was hit on the left side. In the ICU the nurse hears bowel sounds over the left lower chest, and the x-ray shows the nasogastric tube curled above the left diaphragm. Which injury should the nurse report?',
      options: ['Traumatic rupture of the left hemidiaphragm', 'Aspiration pneumonia, left lower lobe', 'Left hemothorax from an intercostal artery', 'Splenic laceration with blood under the diaphragm'], answer: 0,
      why: 'Bowel sounds in the chest and an NG tube above the diaphragm mean the stomach and bowel have herniated through a torn diaphragm, usually on the left. It needs surgical repair, and a chest tube placed blindly could injure the bowel.' },
    { type: 'sata', tag: 'Flail chest care', plan: [TP.tt, TP.mNippv, TP.painA],
      q: 'A patient has a flail segment over a right pulmonary contusion. Which belong in the nursing plan? Select all that apply.',
      options: ['Incentive spirometry and coughing every hour while awake', 'Getting out of bed to a chair as soon as allowed', 'Avoiding extra IV fluid once perfusion is adequate', 'IV methylprednisolone to reduce the inflammation in the bruised lung', 'Intubation now so the ventilator can splint the loose segment'], answer: [0, 1, 2],
      why: 'Pulmonary toilet, early mobility and avoiding fluid overload protect the bruised lung. Steroids are not used for pulmonary contusion. Intubation is for respiratory failure, not to splint the chest wall; an alert patient with borderline gas exchange may get a trial of CPAP or high-flow, and rib fixation may be offered for flail chest.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago, IL: American College of Surgeons; 2025.',
      'Galvagno SM Jr, Smith CE, Varon AJ, et al. Pain management for blunt thoracic trauma: a joint practice management guideline from the Eastern Association for the Surgery of Trauma and Trauma Anesthesiology Society. J Trauma Acute Care Surg. 2016;81(5):936-951.',
      'Kasotakis G, Hasenboehler EA, Streib EW, et al. Operative fixation of rib fractures after blunt trauma: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2017;82(3):618-626.',
      'Simon B, Ebert J, Bokhari F, et al. Management of pulmonary contusion and flail chest: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2012;73(5 Suppl 4):S351-S361.',
      'Bulger EM, Arneson MA, Mock CN, Jurkovich GJ. Rib fractures in the elderly. J Trauma. 2000;48(6):1040-1046.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Pain management: EAST/TAS 2016 conditionally recommends epidural and multimodal analgesia (low-quality evidence). Rib fixation: EAST 2017 conditionally recommends SSRF for adult flail chest; no recommendation for non-flail fractures. Pulmonary contusion and flail chest: EAST 2012 (no steroids; do not over-restrict fluid but avoid unnecessary fluid once resuscitated; a trial of mask CPAP in alert patients with marginal respiratory status; avoid intubation solely to stabilize the chest wall). Older adults: Bulger 2000 (each additional rib fracture raised the odds of death by about 19%). Flail definitions vary (2 or 3 or more adjacent ribs, each broken in 2 or more places). Massive hemothorax thresholds: as summarised from ATLS by Merck/MSD Manual and AAST (ATLS 11th ed. text not read), as in the Pleural space lesson. Needle decompression site: ATLS 11th ed., as in the Obstructive shock lesson. The named regional blocks, the spirometer frequency and "no prophylactic antibiotics for contusion" are general teaching points; follow local protocols.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  /* ---------- tap the chest: a tap zone presses the matching item button of the same deck ---------- */
  document.addEventListener('click', function (e) {
    var z = e.target && e.target.closest ? e.target.closest('.ttx-hit') : null;
    if (!z) return;
    var host = z.closest('.cls'); if (!host) return;
    var b = host.querySelector('.cls-items .seg-b[data-id="' + z.getAttribute('data-go') + '"]');
    if (b) b.click();
  });

  window.SHOCK_DATA = D;
})();
