/*
 * Thoracic surgery (wedge / segmentectomy, lobectomy, pneumonectomy; VATS / robotic vs open) — QUICK-format lesson
 * (Respiratory 13). Page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js (quiz,
 * exam), assets/cardio/cardio.js (classify, meds) and assets/lesson/lesson.js (points, redflags)).
 * Page-local additions (styles: <style> in modules/pulmonary/thoracic-surgery.html):
 *   lungSVG(o)        one front view of the chest, always a RIGHT-sided operation. o = {op: wedge|lobe|pneumo,
 *                     st: early|later|suction|leak, zones?, mini? (no text)}. Used by picture type 'tslung' and by 'duel'.
 *   picture types     'tslung' (tap zones .tsx-hit → item buttons, same idea as thoracic-airway-trauma), 'tsapp' (incisions).
 *   component 'duel'  D.duel: lobectomy and pneumonectomy side by side; one state button changes both chests; then a table.
 *   component 'sides' D.sides: which side goes down (cross-sections seen from the feet).
 * Clinical sources checked by web search, Dec 2026 (abstracts, publisher snippets and summaries; full texts could not be opened):
 * ERAS/ESTS 2019 (Batchelor: paravertebral / intercostal block preferred to routine epidural (secondary summaries); euvolemia,
 * neither very restrictive nor liberal; mobilize within 24 h; single drain, no routine external suction); STS 2024 pleural
 * drains after lobectomy (Kent: early water seal preferred with analog systems); AATS 2014 POAF (Frendl: peak day 2–4; continue
 * home beta-blocker; telemetry 48–72 h; magnesium if low); Seaton 1979 (after thoracotomy: unoperated side down = best gas
 * exchange); StatPearls + UpToDate (post-pneumonectomy space fills 1–2 intercostal spaces a day, complete in ~4 months, range
 * 3 weeks to 7 months; trachea midline early, later drift TOWARD the operated side is normal); thoracic surgery texts (BPF:
 * pneumonectomy side down, upright, drain, never suction); Self 1999 (cardiac herniation: operated side UPPERMOST, avoid
 * coughing and positive pressure) and Ann Card Anaesth 2010 (triggers: suction, operated side dependent); Clark 2020 (prolonged
 * air leak > 5 days; BPF); post-pneumonectomy pulmonary edema: 12–96 h (LITFL), reported mortality about half or higher.
 * Not confirmed in a primary source: see D.refs.note.
 * Overlap is linked, not repeated: chest tube chambers and leaks → pleural-space-abnormalities.html#tube; torn airway →
 * thoracic-airway-trauma.html; AF → ../cardiovascular/dysrhythmias.html; ventilator → mechanical-ventilation-complications.html.
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from assets/site/curriculum.js. Fictional patients.
 */
(function () {
  'use strict';
  var D = {}, S = window.ShockUI, U = S.util, esc = U.esc;

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '13. Thoracic surgery' }],
    end: 'Done with thoracic surgery?',
    endLinks: [
      { label: 'Related: Pleural space abnormalities (chest tube center: seal, suction, leaks)', href: 'pleural-space-abnormalities.html#tube', icon: 'tube' },
      { label: 'Related: Thoracic and airway trauma (torn bronchus, rib fractures)', href: 'thoracic-airway-trauma.html', icon: 'lungs' },
      { label: 'Related: Dysrhythmias (atrial fibrillation)', href: '../cardiovascular/dysrhythmias.html', icon: 'ecg' },
      { label: 'Related: Mechanical ventilation complications (lung protection)', href: 'mechanical-ventilation-complications.html', icon: 'lungs' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Thoracic Surgery',
    lead: 'Ask two questions: how much lung is gone, and what will fill the space? The answers set the chest tube, the position and the fluids.',
    eyebrow: 'CCRN test plan · Respiratory 13',
    format: { type: 'quick', min: 6 },
    hero: ['#0b2545', '#12506b', '#0b7285'],
    chips: ['Lobectomy: lung refills the space', 'Pneumonectomy: fluid fills it', 'Pneumonectomy: NEVER suction', 'AF peaks day 2–4', 'Falling fluid level = fistula'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: what was taken out?', sub: 'Tap the lung (outer edge, upper lobe or root), or a button.', components: ['classify'] },
      { id: 'compare', nav: 'Lobe vs lung', title: 'Lobectomy vs pneumonectomy', sub: 'Press a button: both chests change.', components: ['duel', 'sides'] },
      { id: 'care', nav: 'Nursing', title: 'Post-op nursing', sub: 'Tap a chip.', components: ['points@care'] },
      { id: 'cards', nav: 'Cards', title: 'Drug and action cards', sub: 'Do / Hold or call if. Tap a card.', components: ['meds'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Call now. Tap for signs and the first action.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    ts: 'Thoracic surgery',
    pleural: 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)',
    mvc: 'Mechanical ventilation complications',
    dys: 'Dysrhythmias',
    pain: 'Pain',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    mAir: 'airway management', mBronch: 'bronchoscopy', mCt: 'chest tubes', mMv: 'mechanical ventilation', mMob: 'early mobility'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['13. ' + TP.ts, '8. ' + TP.pleural, '7. ' + TP.mvc] },
      { label: 'Cardiovascular', icon: 'heart', items: ['10. ' + TP.dys] },
      { label: 'Multisystem', icon: 'pump', items: ['14. ' + TP.pain] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mAir, TP.mBronch, TP.mCt, TP.mMv, TP.mMob] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: the first four are Respiratory actions; early mobility is Musculoskeletal. Respiratory is 12% of the exam.'
  };

  /* ---------- the chest drawing (patient's RIGHT = viewer's left; the operation is always on the right) ---------- */
  var RED = '#c92a2a', LUNG = '#ffd6de', LINE = '#d6336c', FLUID = '#f2b84b', AIR = '#dfe7f0';
  var uidN = 0;
  function lungSVG(o) {
    var op = o.op, st = o.st || 'early', mini = o.mini, id = 'tsx' + (++uidN), s = '', pn = op === 'pneumo';
    var dx = pn ? (st === 'suction' ? -34 : st === 'later' ? -9 : st === 'leak' ? 5 : 0) : 0;      // mediastinum: − = toward the operated side
    function t(x, y, txt, col, a, sz) { return mini ? '' : '<text x="' + x + '" y="' + y + '" font-size="' + (sz || 11) + '" font-weight="750" fill="' + (col || '#3b4a5e') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + txt + '</text>'; }
    function bub(list, c) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] || 3.4) + '" fill="#fff" stroke="' + (c || '#1c7ed6') + '" stroke-width="1.5"/>'; }).join(''); }
    function arrow(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + (c || RED) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
    var floor = pn && st === 'later' ? 172 : op === 'lobe' && st === 'later' ? 182 : 192;
    var cav = 'M120 52 C96 50 62 70 56 120 C52 160 56 184 62 ' + (floor + 2) + ' C84 ' + (floor - 18) + ' 106 ' + (floor - 18) + ' 122 ' + (floor - 6) + ' Z';
    s += '<defs><clipPath id="' + id + '"><path d="' + cav + '"/></clipPath></defs>';
    // body
    s += '<path d="M110 0 V28 C80 32 48 40 40 60 C30 110 34 180 40 236 H220 C226 180 230 110 220 60 C212 40 180 32 150 28 V0" fill="#f7e3d8" stroke="#c9a08a" stroke-width="1.5"/>';
    // operated (right) side: cavity, then what is left of the lung
    s += '<path d="' + cav + '" fill="' + AIR + '" stroke="#8fa3b8" stroke-width="1.6"/>';
    var up = 'M119 54 C97 52 68 70 60 106 L119 119 Z', mid = 'M119 123 L74 113 L98 172 L119 172 Z', low = 'M59 110 L70 112 L95 174 C82 177 70 184 63 191 C57 170 55 140 59 110 Z';
    function lobe(d, extra) { return '<path d="' + d + '" fill="' + LUNG + '" stroke="' + LINE + '" stroke-width="1.5" stroke-linejoin="round"' + (extra || '') + '/>'; }
    if (op === 'wedge') {
      s += lobe(up) + lobe(mid) + lobe(low);
      s += '<path d="M69 80 L92 86 L63 97 Z" fill="' + AIR + '" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="4 2.5" stroke-linejoin="round"/>';
      s += arrow('M58 86 H46 M50 81 l-5 5 5 5', RED, 2.4);
    }
    if (op === 'lobe') {
      var k = st === 'later' ? 1.86 : 1.14, base = 190;                    // the lobes that stay stretch up into the space
      s += '<g clip-path="url(#' + id + ')"><g transform="translate(0 ' + (base * (1 - k)) + ') scale(1 ' + k + ')">' + lobe(mid) + lobe(low) + '</g></g>';
      if (st !== 'later') s += arrow('M80 104 V84 M73 92 l7 -9 7 9', '#0b7285', 3);
      
    }
    if (pn) {
      var fy = { early: 168, later: 40, suction: 168, leak: 178 }[st];
      s += '<rect x="40" y="' + fy + '" width="100" height="170" fill="' + FLUID + '" clip-path="url(#' + id + ')"/>';
      if (st !== 'later') s += '<path d="M' + (st === 'leak' ? 60 : 58) + ' ' + fy + ' H122" stroke="#b7791f" stroke-width="2" clip-path="url(#' + id + ')"/>';
      if (st === 'leak') s += '<path d="M57 128 H121" stroke="#b7791f" stroke-width="2" stroke-dasharray="5 4"/>' + arrow('M76 134 V166 M69 158 l7 9 7 -9', RED, 3);
      if (st === 'early' && !mini) s += arrow('M102 160 V134 M95 142 l7 -9 7 9', '#b7791f', 2.6);
    }
    // unoperated (left) lung: follows the mediastinum
    s += '<path d="M' + (140 + dx) + ' 52 C164 50 198 70 204 120 C208 160 202 186 196 194 C176 184 ' + (164 + dx / 2) + ' 180 ' + (150 + dx) + ' 178 C' + (150 + dx) + ' 160 ' + (146 + dx) + ' 140 ' + (140 + dx) + ' 128 Z" fill="' + LUNG + '" stroke="' + LINE + '" stroke-width="1.5"/>';
    s += '<path d="M' + (170 + dx / 3) + ' 128 L203 146" stroke="' + LINE + '" stroke-width="1.2" opacity=".6"/>';
    // heart, diaphragm
    s += '<path d="M' + (126 + dx) + ' 122 C' + (138 + dx) + ' 114 ' + (160 + dx) + ' 118 ' + (166 + dx) + ' 134 C' + (172 + dx) + ' 152 ' + (160 + dx) + ' 172 ' + (140 + dx) + ' 178 C' + (126 + dx) + ' 172 ' + (117 + dx) + ' 158 ' + (119 + dx) + ' 140 Z" fill="#ff8787" stroke="' + RED + '" stroke-width="1.4"/>';
    s += '<path d="M54 ' + (floor + 6) + ' C78 ' + (floor - 20) + ' 108 ' + (floor - 18) + ' 126 ' + (floor - 3) + ' C146 176 178 176 206 200" fill="none" stroke="#7a4a35" stroke-width="3.4"/>';
    // trachea and bronchi
    var tx = 130 + dx;
    s += '<g fill="none" stroke="#74879b" stroke-width="7" stroke-linecap="round"><path d="M130 0 C130 34 ' + tx + ' 40 ' + tx + ' 82"/><path d="M' + tx + ' 82 C' + (tx + 8) + ' 88 ' + (tx + 16) + ' 92 ' + (tx + 26) + ' 100"/><path d="M' + tx + ' 82 C' + (tx - 6) + ' 86 ' + (tx - 10) + ' 89 ' + (tx - (pn ? 12 : 22)) + ' ' + (pn ? 92 : 100) + '"/></g>';
    if (op === 'lobe') s += '<path d="M118 92 L109 85" stroke="#74879b" stroke-width="6"/><path d="M104 90 L112 79" stroke="#343a40" stroke-width="3.2" stroke-linecap="round"/>';   // closed upper-lobe bronchus
    if (pn) {
      if (st !== 'leak') s += '<path d="M' + (tx - 18) + ' 86 l7 13" stroke="#343a40" stroke-width="3.4" stroke-linecap="round"/>';
      else {
        s += '<path d="M' + (tx - 22) + ' 90 l6 3 -4 5 6 3" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>';
        s += '<g fill="' + FLUID + '" stroke="#b7791f" stroke-width="1">' + [[tx - 8, 87], [tx, 78], [tx, 60], [tx + 9, 89], [tx + 22, 99], [tx + 34, 112], [tx + 44, 126]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4"/>'; }).join('') + '</g>';
      }
      if (st === 'suction') s += arrow('M196 104 H150 M160 95 l-11 9 11 9', RED, 5);
    }
    // chest tube + water seal bottle
    function bottle(b) {
      return '<g><rect x="4" y="196" width="30" height="40" rx="4" fill="#fff" stroke="#495057" stroke-width="1.8"/><rect x="6" y="216" width="26" height="18" rx="2" fill="#a5d8ff"/>' +
        (b ? bub(b === 2 ? [[11, 229], [18, 222], [26, 228], [14, 213, 3], [24, 214, 3], [19, 206, 3], [28, 221, 3]] : [[15, 226, 2.8], [22, 221, 2.8]]) : '') + '</g>';
    }
    if (op === 'lobe' && st === 'later') { /* tube is out */ }
    else if (op !== 'pneumo') {
      s += '<path d="M19 218 V172 C19 154 40 156 60 152 C80 144 90 104 96 68" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M19 218 V172 C19 154 40 156 60 152 C80 144 90 104 96 68" fill="none" stroke="#1971c2" stroke-width="3.6" stroke-linecap="round"/>';
      s += bottle(st === 'leak' ? 2 : 1);
      if (st === 'suction') s += arrow('M64 204 H38 M46 198 l-8 6 8 6', '#1971c2', 3);
    } else if (st !== 'later' && st !== 'leak') {
      var bad = st === 'suction';
      s += '<path d="M19 218 V172 C19 154 40 156 60 152 C70 148 74 134 76 122" fill="none" stroke="' + (bad ? RED : '#1971c2') + '" stroke-width="3.6" stroke-linecap="round"' + (bad ? '' : ' stroke-dasharray="6 5"') + '/>' + bottle(0);
      if (bad) s += arrow('M64 204 H38 M46 198 l-8 6 8 6', RED, 3) + '<path d="M8 200 L30 232 M30 200 L8 232" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>';
      else s += '<g><rect x="10" y="176" width="18" height="9" rx="2" fill="#343a40"/><path d="M14 173 v15 M24 173 v15" stroke="#343a40" stroke-width="3"/></g>';
    }
    // labels (big picture only)
    if (!mini) {
      s += t(6, 14, 'patient’s R', '#52637a', null, 10.5) + t(254, 14, 'L', '#52637a', 'end', 10.5);
      s += t(130, 256, { wedge: 'a small piece is stapled off; the lung stays', lobe: 'the lobes that stay stretch up to fill the space', pneumo: 'no lung left: air first, then fluid rises' }[op], pn ? '#96600f' : '#0b5f70', 'middle', 11);
      if (pn) s += t(1, 148, 'clamped', '#343a40', null, 10.5);
      if (o.zones) s += '<g aria-hidden="true">' + [['pneumo', 54, 50, 82, 146], ['lobe', 78, 50, 42, 62], ['wedge', 40, 62, 38, 48]].map(function (z) {
        return '<rect class="tsx-hit" data-go="' + z[0] + '" x="' + z[1] + '" y="' + z[2] + '" width="' + z[3] + '" height="' + z[4] + '" fill="#000" fill-opacity="0" style="cursor:pointer"/>'; }).join('') + '</g>';
    }
    return '<svg class="cl-svg cl-wide tsx-svg" viewBox="0 0 260 ' + (mini ? 240 : 264) + '" role="img" aria-label="' + esc(o.alt || '') + '" style="max-width:340px">' + s + '</svg>';
  }

  /* ---------- incisions: right side of the chest, patient lying on the left side ---------- */
  function appSVG(v) {
    var open = v.kind === 'open', s = '', i;
    s += '<path d="M18 40 C60 22 190 20 244 44 V150 C190 172 70 172 18 154 Z" fill="#f7e3d8" stroke="#c9a08a" stroke-width="1.6"/>';
    for (i = 0; i < 7; i++) s += '<path d="M' + (56 + i * 25) + ' 38 C' + (44 + i * 25) + ' 70 ' + (48 + i * 25) + ' 120 ' + (66 + i * 25) + ' 158" fill="none" stroke="#e2c4b2" stroke-width="8" stroke-linecap="round"/>';
    s += '<text x="24" y="100" font-size="11" font-weight="750" fill="#52637a">head</text><text x="236" y="100" font-size="11" font-weight="750" fill="#52637a" text-anchor="end">feet</text>';
    if (open) {
      s += '<path d="M112 52 C96 84 118 128 150 146 C140 116 130 84 112 52 Z" fill="#ffb3bf" stroke="' + RED + '" stroke-width="3" stroke-linejoin="round"/>';
      s += '<path d="M104 88 H86 M136 104 H158" stroke="#495057" stroke-width="5" stroke-linecap="round"/><path d="M88 80 V96 M156 96 V112" stroke="#495057" stroke-width="5" stroke-linecap="round"/>';
      s += '<text x="130" y="190" font-size="12" font-weight="750" fill="' + RED + '" text-anchor="middle">one long cut, ribs spread apart</text>';
    } else {
      [[110, 66], [132, 128], [172, 92]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="4.5" fill="#ffb3bf" stroke="' + RED + '" stroke-width="2.4"/>'; });
      s += '<path d="M112 64 L132 8 M174 90 L214 30" stroke="#495057" stroke-width="6" stroke-linecap="round"/><circle cx="133" cy="7" r="5" fill="#1971c2"/>';
      s += '<text x="130" y="190" font-size="12" font-weight="750" fill="#0b5f70" text-anchor="middle">1–4 small cuts, camera, ribs not spread</text>';
    }
    return '<svg class="cl-svg cl-wide" viewBox="0 0 260 198" role="img" aria-label="' + (open ? 'Side of the chest with one long incision held open between the ribs by a spreader' : 'Side of the chest with three small incisions, a camera and an instrument') + '" style="max-width:320px">' + s + '</svg>';
  }
  if (window.CardioUI && window.CardioUI.addVis) {
    window.CardioUI.addVis('tslung', lungSVG);
    window.CardioUI.addVis('tsapp', appSVG);
  }

  /* ---------- 1) key picture ---------- */
  D.classify = {
    label: 'Question',
    sets: [
      { id: 'what', label: 'What was removed?', icon: 'lungs', compareLabel: 'Compare all', cols: 3, colsSm: 3,
        rows: [{ key: 'gone', label: 'Removed' }, { key: 'fill', label: 'Fills the space' }, { key: 'tube', label: 'Chest tube' }, { key: 'pos', label: 'Position' }],
        items: [
          { id: 'wedge', label: 'Wedge resection / segmentectomy', short: 'Wedge', sub: 'or segment', sev: 'moderate', vis: { type: 'tslung', op: 'wedge', zones: 1, alt: 'Right lung with a small wedge at the outer edge of the upper lobe stapled off; chest tube to water seal' },
            rows: { gone: 'A small piece (wedge) or one <b>segment</b> of a lobe.', fill: 'The rest of the <b>same lung</b>.', tube: 'Water seal; often out early.', pos: 'HOB up 30–45°, turn freely.' } },
          { id: 'lobe', label: 'Lobectomy', short: 'Lobectomy', sub: 'one lobe', sev: 'severe', vis: { type: 'tslung', op: 'lobe', zones: 1, alt: 'Right upper lobe removed; the middle and lower lobes stretch up into the space; chest tube to water seal with a few bubbles' },
            rows: { gone: 'One of 5 lobes (3 right, 2 left).', fill: 'The <b>remaining lobes expand</b>; the diaphragm rises.', tube: '<b>Water seal</b>, or suction if ordered. An early air leak is expected.', pos: 'HOB up; turn both ways. <b>Good lung down</b> usually gives the best SpO₂.' } },
          { id: 'pneumo', label: 'Pneumonectomy', short: 'Pneumon\u00adectomy', sub: 'whole lung', sev: 'critical', vis: { type: 'tslung', op: 'pneumo', zones: 1, alt: 'Whole right lung removed; the empty space holds air with fluid starting to rise from the bottom; the bronchus is stapled; the chest tube, if there is one, is clamped' },
            rows: { gone: 'The <b>entire lung</b>; the bronchus is closed as a <b>stump</b>.', fill: 'Air, then <b>fluid</b>, over weeks to months.', tube: 'Often none; or clamped / balanced. <b>NEVER suction.</b>', pos: 'Back or <b>operated side down</b>, per surgeon. Not with the only lung down.' } }
        ] },
      { id: 'how', label: 'How did they get in?', icon: 'scalpel', compareLabel: 'Compare both', cols: 2, colsSm: 2,
        rows: [{ key: 'cut', label: 'Incision' }, { key: 'pain', label: 'Pain' }, { key: 'you', label: 'You do' }],
        items: [
          { id: 'vats', label: 'VATS or robotic', short: 'VATS / robotic', sub: 'small cuts', sev: 'moderate', vis: { type: 'tsapp', kind: 'vats' },
            rows: { cut: '1–4 small cuts and a camera. The <b>same lung</b> can be removed.', pain: 'Usually less; shorter stay.', you: 'Small cuts, <b>same risks inside</b>: bleeding, leak, AF. Be ready for conversion to open.' } },
          { id: 'open', label: 'Open thoracotomy', short: 'Open', sub: 'ribs spread', sev: 'severe', vis: { type: 'tsapp', kind: 'open' },
            rows: { cut: 'One long cut between the ribs.', pain: '<b>Severe</b>: shallow breaths, weak cough, atelectasis.', you: 'Regional block, splint the cough, move the shoulder on that side.' } }
        ] }
    ],
    note: 'Schematic; every operation is drawn on the patient’s right. Chambers and leak finding: <a href="pleural-space-abnormalities.html#tube">Chest tube center</a>.'
  };

  /* ---------- 2a) duel: lobectomy vs pneumonectomy ---------- */
  D.duel = {
    states: [
      { id: 'early', label: 'Day 0–1', l: ['ok', 'A small leak is expected: bubbles with a cough or breathing out.'], p: ['ok', 'Air, a little fluid. <b>Trachea midline.</b> Tube clamped, or none.'] },
      { id: 'later', label: 'Weeks later', l: ['ok', 'The lobes that stayed fill the space. Tube long gone.'], p: ['ok', 'Fluid fills it (about 4 months). A slow, slight shift <b>toward</b> this side is normal.'] },
      { id: 'suction', label: 'On suction', l: ['warn', 'Only if ordered: it can help a big leak or a lung that stays down.'], p: ['bad', '<b>NEVER.</b> Heart and trachea are pulled over: BP collapses.'] },
      { id: 'leak', label: 'Stump leak', l: ['bad', '<b>New, large, nonstop</b> bubbling: suspect a fistula. Call.'], p: ['bad', '<b>Fluid level falls</b>; fluid spills into the only lung. Operated side DOWN.'] }
    ],
    rows: [
      ['Tube', 'Water seal early; suction if ordered', 'None, clamped or balanced; <b>never suction</b>'],
      ['Best side', '<b>Good lung down</b>; turn both ways', 'Back or <b>operated side down</b>'],
      ['IV fluid', 'Euvolemia', '<b>Euvolemia, tighter:</b> no routine boluses'],
      ['X-ray', 'Lung expanded', 'Fluid level <b>rises</b>, never falls']
    ]
  };
  S.register('duel', function (host, data) {
    var C = data.duel, cur = C.states[0].id;
    host.classList.add('tsd');
    host.innerHTML = '<div class="seg seg-sm tsd-b" role="group" aria-label="Show both chests">' + C.states.map(function (x) { return '<button type="button" class="seg-b" data-id="' + x.id + '"><b>' + esc(x.label) + '</b></button>'; }).join('') + '</div>' +
      '<div class="card tsd-card"><div class="tsd-g" aria-live="polite"></div><div class="tsd-t">' +
      C.rows.map(function (r) { return '<p class="tsd-k">' + esc(r[0]) + '</p><div class="tsd-r"><p><span class="sr-only">Lobectomy: </span>' + r[1] + '</p><p><span class="sr-only">Pneumonectomy: </span>' + r[2] + '</p></div>'; }).join('') + '</div></div>';
    function side(name, op, c) {
      var plain = c[1].replace(/<[^>]+>/g, '');
      return '<figure class="tsd-f tsd-' + c[0] + '"><b class="tsd-n">' + name + '</b>' + lungSVG({ op: op, st: cur, mini: 1, alt: name + ': ' + plain }) + '<figcaption>' + c[1] + '</figcaption></figure>';
    }
    function draw() {
      var x = C.states.filter(function (q) { return q.id === cur; })[0];
      U.$('.tsd-g', host).innerHTML = side('Lobectomy', 'lobe', x.l) + side('Pneumonectomy', 'pneumo', x.p);
      U.$$('.tsd-b .seg-b', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === cur ? 'true' : 'false'); });
    }
    U.$$('.tsd-b .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; draw(); }); });
    draw();
  }, 'duel');

  /* ---------- 2b) which side down? (cross-sections seen from the feet) ---------- */
  D.sides = {
    title: 'Which side goes down?',
    items: [
      { op: 'lobe', down: 'good', sev: 'ok', label: 'Lobectomy, low SpO₂', text: '<b>Good lung down:</b> blood flows to the lung that works.' },
      { op: 'pneumo', down: 'op', sev: 'ok', label: 'Pneumonectomy', text: '<b>Operated side down</b> or on the back. The only lung stays free.' },
      { op: 'pneumo', down: 'op', wet: 1, sev: 'bad', label: 'Bronchopleural fistula', text: '<b>Operated side down</b>, head up: fluid cannot spill into the good lung.' },
      { op: 'pneumo', down: 'good', heart: 1, sev: 'bad', label: 'Cardiac herniation', text: 'The exception: <b>operated side UP</b> so the heart falls back. To the OR.' }
    ],
    note: 'Pericardium opened during the pneumonectomy? Ask the surgeon before turning: lying on the operated side can trigger herniation.'
  };
  S.register('sides', function (host, data) {
    var C = data.sides;
    function pic(it) {   // body lying on its side: the lower half is the side that is down
      var opY = it.down === 'op' ? 68 : 32, gY = it.down === 'op' ? 32 : 68, s = '';
      s += '<rect x="8" y="93" width="124" height="6" rx="3" fill="#8fa3b8"/><ellipse cx="70" cy="50" rx="33" ry="43" fill="#f7e3d8" stroke="#c9a08a" stroke-width="1.6"/>';
      s += '<ellipse cx="68" cy="' + gY + '" rx="21" ry="15" fill="' + LUNG + '" stroke="' + LINE + '" stroke-width="1.6"/>';
      s += '<ellipse cx="68" cy="' + opY + '" rx="21" ry="15" fill="' + (it.op === 'lobe' ? '#fff0f3' : AIR) + '" stroke="' + (it.op === 'lobe' ? LINE : '#8fa3b8') + '" stroke-width="1.6" stroke-dasharray="4 3"/>';
      if (it.op === 'pneumo' && it.down === 'op') s += '<path d="M48 72 C52 86 84 86 88 72 Z" fill="' + FLUID + '"/>';
      if (it.op === 'pneumo' && it.down === 'good') s += '<path d="M48 36 C52 50 84 50 88 36 Z" fill="' + FLUID + '"/>';
      s += '<ellipse cx="' + (it.heart ? 86 : 88) + '" cy="50" rx="9" ry="8" fill="#ff8787" stroke="' + RED + '" stroke-width="1.4"/>';
      if (it.heart) s += '<path d="M86 28 V38 M81 33 l5 6 5 -6" fill="none" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<text x="112" y="' + (gY + 4) + '" font-size="12" font-weight="800" fill="#a61e4d">good</text><text x="112" y="' + (opY + 4) + '" font-size="12" font-weight="800" fill="#3b4a5e">op</text>';
      return '<svg viewBox="0 0 146 102" role="img" aria-label="' + esc(it.label) + ': ' + (it.down === 'op' ? 'operated side down' : 'good lung down, operated side up') + '">' + s + '</svg>';
    }
    host.classList.add('tss');
    host.innerHTML = '<h3 class="cls-title">' + S.icon('bed') + esc(C.title) + '</h3><div class="tss-g">' + C.items.map(function (it) {
      return '<div class="card tss-c tss-' + it.sev + '">' + pic(it) + '<b>' + esc(it.label) + '</b><p>' + it.text + '</p></div>'; }).join('') + '</div><p class="fine">' + C.note + '</p>';
  }, 'sides');

  /* ---------- 3) nursing points ---------- */
  D.care = {
    items: [
      { icon: 'needle', label: 'Pain control', sev: 'critical', text: 'First, so they can breathe and cough: <b>regional block</b> (paravertebral, intercostal or epidural) + scheduled acetaminophen ± NSAID, opioid for breakthrough.' },
      { icon: 'lungs', label: 'Clear the lungs', sev: 'info', text: 'HOB up, spirometer, <b>splinted cough</b>, humidified O₂. Atelectasis comes first (day 1–2), then pneumonia.' },
      { icon: 'tube', label: 'Suction gently', sev: 'severe', text: '<b>No deep blind suctioning</b> past the end of the tube: the catheter can hit the fresh bronchial stump. Still plugged: bronchoscopy.' },
      { icon: 'bed', label: 'Up early', sev: 'info', text: 'Out of bed <b>within 24 hours</b>. Walk with the drain upright, below the chest, <b>not clamped</b> (after lobectomy).' },
      { icon: 'gauge', label: 'Off the vent', sev: 'moderate', text: '<b>Early extubation:</b> positive pressure stresses the staple line. Still ventilated: small breaths, low pressures.' },
      { icon: 'mic', label: 'Voice + diaphragm', sev: 'moderate', text: '<b>Hoarse, weak cough:</b> recurrent laryngeal nerve; NPO until a swallow check. <b>Raised diaphragm, hard to wean:</b> phrenic nerve.' }
    ]
  };

  /* ---------- 4) drug + action cards ---------- */
  D.meds = {
    labels: { give: 'Do', hold: 'Hold / call if' },
    items: [
      { id: 'block', name: 'Regional block', icon: 'needle', tag: 'Pain', dose: '<b>Paravertebral</b> or intercostal block is preferred in lung ERAS pathways; thoracic <b>epidural</b> is the alternative.',
        give: ['Check pain with a deep breath and cough', 'Epidural: BP, sensory level, leg strength, urine output'],
        hold: ['BP ↓: call; do not answer with bolus after bolus', 'New leg weakness or back pain: stop the infusion, call now'] },
      { id: 'tube', name: 'Chest tube', icon: 'tube', tag: 'Know the operation first', dose: '<b>Lobectomy:</b> water seal, or suction if ordered. <b>Pneumonectomy:</b> none, clamped or balanced; only the surgeon’s team opens it.',
        give: ['Chart leak, drainage, color, tidaling every shift', 'More: <a href="pleural-space-abnormalities.html#tube">Chest tube center</a>'],
        hold: ['Pneumonectomy + a suction order: question it', 'Leak suddenly larger; fast bright red drainage'] },
      { id: 'fluid', name: 'IV fluids', icon: 'drop', tag: 'Euvolemia', dose: 'Neither flooded nor dry. After <b>pneumonectomy</b> one lung takes the whole cardiac output: keep the balance tight, per order.',
        give: ['Strict I&amp;O, daily weight', 'Low BP: look for bleeding, epidural, AF, herniation first'],
        hold: ['Repeated boluses without a cause', 'New crackles or rising O₂ need: call'] },
      { id: 'vent', name: 'Ventilator', icon: 'gauge', tag: 'Protect what is left', dose: 'Low tidal volume (about <b>6 mL/kg predicted weight</b>; often less with one lung) and the lowest pressures that work.',
        give: ['Daily breathing trial; extubate early', 'More: <a href="mechanical-ventilation-complications.html">Ventilator complications</a>'],
        hold: ['Peak or plateau pressure ↑, sudden leak, low return volume'] },
      { id: 'af', name: 'AF: beta-blocker or diltiazem', icon: 'ecg', tag: 'Rate control', dose: 'Stable: rate control per order. <b>Unstable: synchronized cardioversion.</b> Continue the home beta-blocker after surgery.',
        give: ['Telemetry 48–72 h; replace low K⁺ and Mg²⁺', 'More: <a href="../cardiovascular/dysrhythmias.html">Dysrhythmias</a>'],
        hold: ['SBP &lt; 90, HR &lt; 60, heart block', 'AF &gt; 48 h: ask about anticoagulation vs bleeding risk'] }
    ]
  };

  /* ---------- 5) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'lungs', label: 'Bronchopleural fistula', when: 'Often in the first 2 weeks', sev: 'critical',
        signs: ['Lobectomy: new or suddenly large air leak', 'Pneumonectomy: <b>fluid level falls</b>, coughing up thin blood-tinged (often frothy) fluid', 'Fever, SpO₂ ↓, subcutaneous emphysema'],
        do: ['<b>Operated side DOWN, head up</b>; O₂; call the surgeon', 'Avoid BiPAP and high pressures; prepare for a drain, antibiotics, bronchoscopy'] },
      { icon: 'warn', label: 'Mediastinal shift', when: 'Pneumonectomy', sev: 'critical',
        signs: ['<b>Trachea off midline early</b>, BP ↓, HR ↑, JVD, dyspnea', '<b>Toward</b> the empty side: suction, too much air removed. <b>Away:</b> blood, fluid or air under pressure'],
        do: ['Suction on? Take it off now. Call the surgeon', 'They add or remove air or fluid from the space'] },
      { icon: 'blood', label: 'Hemorrhage', when: 'First 24 h', sev: 'critical',
        signs: ['Bright red drainage &gt; 200 mL/h, or your surgeon’s limit', 'HR ↑, BP ↓. <b>No tube or a clot = hidden bleeding:</b> the side goes white on x-ray'],
        do: ['Call; blood, type and crossmatch; ready for the OR'] },
      { icon: 'heart', label: 'Cardiac herniation', when: 'Rare; pneumonectomy, first 24 h', sev: 'critical',
        signs: ['<b>Sudden collapse</b> after a turn, cough or suction', 'Right side: JVD, swollen blue face (SVC twisted)'],
        do: ['Call the emergency team; suction off', '<b>Operated side UP</b>; straight to the OR'] },
      { icon: 'droplets', label: 'Post-pneumonectomy pulmonary edema', when: 'About 12–96 h', sev: 'critical',
        signs: ['Fast rising O₂ need, crackles, white-out of the <b>only</b> lung', 'ARDS-like; about half or more die'],
        do: ['Call; O₂ / ventilation with small breaths', 'Stop extra fluid; diuretic per order'] },
      { icon: 'ecg', label: 'Atrial fibrillation', when: 'Peaks day 2–4', sev: 'severe',
        signs: ['New irregular fast rhythm, palpitations, BP ↓', 'Look for a cause: hypoxemia, K⁺ / Mg²⁺, pain, leak, PE'],
        do: ['12-lead; unstable: synchronized cardioversion', 'Stable: rate control per order'] },
      { icon: 'flip', label: 'Lobar torsion', when: 'Rare; lobectomy, first days', sev: 'critical',
        signs: ['Often the <b>right middle lobe</b> after a right upper lobectomy', 'Fever, HR ↑, sudden dense lobe on x-ray'],
        do: ['Call; CT or bronchoscopy, then urgent surgery'] },
      { icon: 'virus', label: 'Long leak or infection', when: 'Day 5 and later', sev: 'severe',
        signs: ['<b>Prolonged air leak: &gt; 5 days</b>', 'Empyema: fever, WBC ↑, cloudy or foul drainage'],
        do: ['Leak: keep the tube open; surgeon plans (valve, pleurodesis, repair)', 'Empyema: culture, antibiotics, drainage'] }
    ]
  };

  /* ---------- 6) test ---------- */
  D.quiz = [
    { tag: 'Pneumonectomy', plan: [TP.ts, TP.mCt],
      q: 'A 62-year-old man is 4 hours past a right pneumonectomy. He has one right chest tube, clamped. His trachea is midline and BP is 118/70 mmHg. Which new order should the nurse question?',
      options: ['Connect the chest tube to −20 cmH₂O of suction', 'Position him on his back or on his right side', 'Avoid routine IV fluid boluses; notify for low urine output', 'Take a portable chest x-ray every morning'], answer: 0,
      why: 'Suction on an empty hemithorax pulls the heart and trachea toward it, kinks the great vessels and can cause sudden collapse. After pneumonectomy there is no tube, or a clamped or balanced one. Back or operated side down, careful fluids and serial x-rays (to watch the fluid level rise) are all appropriate.' },
    { tag: 'Lobectomy', plan: [TP.ts, TP.mCt],
      q: 'A 58-year-old woman is 1 day past a left lower lobectomy by VATS. A few bubbles appear in the water seal when she coughs. SpO₂ is 96% on 2 L/min, and the x-ray shows the left lung expanded. What is the best nursing action?',
      options: ['Clamp the tube until the bubbling stops', 'Record the leak and keep watching the trend', 'Prepare her for an emergency bronchoscopy', 'Turn her onto her left side and call the surgeon'], answer: 1,
      why: 'A small leak that shows only with a cough is expected early after lobectomy; the raw lung surface seals over days. Chart its size and trend. Clamping a leaking tube can cause a tension pneumothorax. A new, large or continuous leak would be the reason to call.' },
    { tag: 'Bronchopleural fistula', plan: [TP.ts, TP.emerg],
      q: 'Nine days after a left pneumonectomy, a 66-year-old woman suddenly coughs up a large amount of thin, blood-tinged frothy fluid. SpO₂ is 86%. The fluid level on today’s x-ray is lower than yesterday’s. After calling for help and giving oxygen, what should the nurse do FIRST?',
      options: ['Turn her onto her right side, bed flat', 'Start BiPAP to push the fluid back out of the lung', 'Turn her onto her left side with the head raised', 'Pass a suction catheter deep into the left bronchus'], answer: 2,
      why: 'A falling fluid level plus thin frothy sputum means the bronchial stump has opened and pleural fluid is draining into the airway. Operated (left) side down and head up keeps it out of her only lung. Right side down would flood that lung, BiPAP forces air through the hole, and a deep catheter can make the tear worse.' },
    { tag: 'Post-op AF', plan: [TP.ts, TP.dys],
      q: 'On day 3 after a lobectomy, a 71-year-old man goes into atrial fibrillation at 138/min. BP is 122/74 mmHg; he is alert with no chest pain. K⁺ is 3.2 mEq/L. His home metoprolol was not restarted after surgery. Which plan should the nurse expect?',
      options: ['Immediate synchronized cardioversion', 'Adenosine by rapid IV push, repeated once', 'A 1-liter fluid bolus and a repeat ECG in 4 hours', 'Rate control with a beta-blocker, plus potassium'], answer: 3,
      why: 'He is stable, so rate control comes first, along with fixing triggers: low potassium and a stopped beta-blocker. AF peaks on days 2–4 after lung surgery. Cardioversion is for unstable patients, adenosine does not end AF, and a large bolus adds lung water without treating a cause.' },
    { type: 'sata', tag: 'Post-op nursing', plan: [TP.ts, TP.pain, TP.mMob],
      q: 'A patient had a right upper lobectomy through an open thoracotomy this morning. Which belong in the nursing plan? Select all that apply.',
      options: ['Getting up to a chair within 24 hours', 'Clamping the chest tube before each walk', 'Placing the left side down if SpO₂ is low', 'Giving opioids only when pain reaches 8 out of 10', 'Coughing with a pillow held over the incision'], answer: [0, 2, 4],
      why: 'Early mobility, a splinted cough and good lung (left) down all help the remaining lung expand and match air with blood flow. The tube stays open to water seal and below the chest while walking. Waiting for severe pain leads to shallow breaths and atelectasis: treat it early with a multimodal plan.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.',
      'Kent MS, Mitzman B, Diaz-Gutierrez I, et al. The Society of Thoracic Surgeons expert consensus document on the management of pleural drains after pulmonary lobectomy. Ann Thorac Surg. 2024;118(4):764-777.',
      'Frendl G, Sodickson AC, Chung MK, et al. 2014 AATS guidelines for the prevention and management of perioperative atrial fibrillation and flutter for thoracic surgical procedures. J Thorac Cardiovasc Surg. 2014;148(3):e153-e193.',
      'Clark JM, Cooke DT, Brown LM. Management of complications after lung resection: prolonged air leak and bronchopleural fistula. Thorac Surg Clin. 2020;30(3):347-358.',
      'Hackett S, Jones R, Kapila R. Anaesthesia for pneumonectomy. BJA Educ. 2019;19(9):297-304.',
      'Seaton D, Lapp NL, Morgan WK. Effect of body position on gas exchange after thoracotomy. Thorax. 1979;34(4):518-522.',
      'Self RJ, Vaughan RS. Acute cardiac herniation after radical pleuropneumonectomy. Anaesthesia. 1999;54(6):564-566.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Positioning after pneumonectomy rests on physiology and surgical teaching, not trials, and practice varies: follow the surgeon’s order. Good lung down after thoracotomy: Seaton 1979 (12 patients). Fluids: ERAS/ESTS advises euvolemia; evidence that fluid alone causes post-pneumonectomy edema is mixed. The space fills in about 4 months on average (range 3 weeks to 7 months). General teaching points, not tied to a guideline here: avoiding deep blind suctioning near the stump, 6 mL/kg tidal volume, the 200 mL/h bleeding limit, frothy blood-tinged sputum as a fistula sign, and the AF treatment steps. Follow local protocols.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  /* ---------- tap the lung: a tap zone presses the matching item button ---------- */
  document.addEventListener('click', function (e) {
    var z = e.target && e.target.closest ? e.target.closest('.tsx-hit') : null;
    if (!z) return;
    var host = z.closest('.cls'); if (!host) return;
    var b = host.querySelector('.cls-items .seg-b[data-id="' + z.getAttribute('data-go') + '"]');
    if (b) b.click();
  });

  window.SHOCK_DATA = D;
})();
