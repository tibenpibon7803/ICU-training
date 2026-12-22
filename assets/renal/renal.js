/*!
 * RenalUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/renal/ckd.html and modules/renal/renal-gu-infections.html.
 * Pure vanilla JS, no dependencies, offline, no sound. All drawings are original sketches.
 * Load after shock.js, lesson.js and assets/gi/bowel.js (shared icons and bw- classes), before the page data file; css: bowel.css, then renal.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, <a>, &lt; ... Everything else is escaped.
 * Any component can be used twice with 'name@key' (see shock.js).
 *
 * DATA FORMAT  (? = optional)
 *   rngfr   { start (GFR), stages:[6: G1, G2, G3a, G3b, G4, G5: {min, tag, name, sev, text (html)}],
 *             rows:[{id:'bp'|'hb'|'bone'|'acid'|'k'|'water'|'tox', icon, label, lv:[6 levels, 0-3], text (html)}], note? }
 *             GFR slider + drawn patient + 7 problem bars; tap a bar for the reason
 *   rnpick  { name, cols, start (id), widths? (css column widths), art?:'arm'|'climb'|'stone', side? (picture beside a column of buttons),
 *             items:[{id, label, sub?, icon?, sev, lead? (html), rows:[[icon, key, text (html), 'do'|'nv'?]]}], note? (html) }   tap board / tabs with a picture
 *   rngame  { kinds:[{id, label, icon}], cases:[{who, clue (html), tags:[text], a, why (html), act (html), no (html: first-miss hint)}], end (html) }
 *   rnhour  { steps:[{at, sev, label, text (html)}], note? (html) }
 *   rnstrip { title, steps:[{icon, label, text (html)}], note? (html) }
 *
 * PUBLIC: window.RenalUI = { stageOf }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('RenalUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, lerp = U.lerp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    rnbone: '<path d="M7 4a2.5 2.5 0 0 0-3 3 2.5 2.5 0 0 0 3 3l7 7a2.5 2.5 0 0 0 3 3 2.5 2.5 0 0 0 3-3 2.5 2.5 0 0 0-3-3l-7-7a2.5 2.5 0 0 0-3-3z"/>',
    rnpill: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-40 12 12)"/><path d="M9.5 9l5 6"/>',
    rnban: '<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>',
    rnscan: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M2 20h20"/>',
    rnbanana: '<path d="M5 4c0 9 5 14 14 14 1 0 2-1 1-2C13 15 9 11 8 4c0-1-3-1-3 0z"/>',
    rnear: '<path d="M7 10a5 5 0 0 1 10 0c0 4-4 5-4 8a3 3 0 0 1-5 2"/><path d="M10 10a2 2 0 0 1 4 0c0 2-2 2-2 4"/>',
    rnsac: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/><path d="M12 23C6 20 2 15 2 9M12 23c6-3 10-8 10-14"/>',
    rnbag: '<path d="M7 3h10l1 13a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z"/><path d="M12 20v2M6.5 11h11"/>',
    rnstone: '<path d="M7 5l7-1 6 6-2 8-8 2-6-6z"/><path d="M14 4l-3 7 7 7M11 11l-7 3"/>',
    rnup: '<path d="M12 20V5M5 12l7-7 7 7"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function P(d, fill, stroke, w, x) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + ' ' + (x || '') + '/>'; }
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="bw-t ' + (c || '') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function E(x, y, rx, ry, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function tube(d, w, col, edge) { return P(d, null, edge, w + 4) + P(d, null, col, w); }
  function fine(t) { return t ? '<p class="bw-fine">' + t + '</p>' : ''; }
  function svg(w, h, lbl, s) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function row(r) { return '<div class="bw-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="bw-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hexMix(a, b, t) { function h(s, i) { return parseInt(s.substr(1 + i * 2, 2), 16); } return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(lerp(h(a, i), h(b, i), t)); }).join(',') + ')'; }

  /* ------------------------------------------------------------ 1) rngfr */
  function stageOf(st, g) { for (var i = 0; i < st.length; i++) if (g >= st[i].min) return i; return st.length - 1; }
  function kidney(x, y, k, col, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -k : k) + ' ' + k + ')">' + P('M-4 -20C10 -24 17 -10 16 2C15 16 6 24 -4 20C-12 16 -8 8 -4 2C-2 -2 -12 -14 -4 -20Z', col, '#5d2a22', 2.2) + '</g>'; }
  function person(g, L) {
    var sk = hexMix('#efbf9e', '#efe3bd', L.hb / 3), ed = '#a67a5c', s = '', f = Math.max(0, Math.min(1, (100 - g) / 95)), i;
    // legs, arms, torso, head
    s += P('M60 172L56 282', null, ed, 26) + P('M100 172L104 282', null, ed, 26) + P('M60 172L56 282', null, sk, 22) + P('M100 172L104 282', null, sk, 22);
    s += P('M42 72C26 100 24 130 22 158', null, ed, 21) + P('M118 72C134 100 136 130 138 158', null, ed, 21);
    s += P('M56 58H104C124 60 126 74 122 96L114 180H46L38 96C34 74 36 60 56 58Z', sk, ed, 2.5);
    s += P('M42 72C26 100 24 130 22 158', null, sk, 17) + P('M118 72C134 100 136 130 138 158', null, sk, 17);
    s += P('M80 46V60', null, sk, 18) + C(80, 28, 23, sk, 'stroke="' + ed + '" stroke-width="2.5"') + P('M58 22C62 2 98 2 102 22C92 12 68 12 58 22Z', '#5b4636');
    s += C(72, 29, 2.4, '#26323f') + C(88, 29, 2.4, '#26323f') + (L.tox > 1 ? P('M73 41Q80 36 87 41', null, '#8a4b3a', 2.4) : P('M73 38Q80 43 87 38', null, '#8a4b3a', 2.4));
    if (L.tox > 1) s += '<g class="bw-bub">' + P('M108 10q7 -6 11 1t-6 9t-4 9', null, '#6741d9', 3) + C(109, 37, 2.2, '#6741d9') + '</g>';
    // lungs with water
    [['a', 'M72 72C54 72 46 92 48 116C58 120 70 116 73 110Z'], ['b', 'M88 72C106 72 114 92 112 116C102 120 90 116 87 110Z']].forEach(function (q) {
      var id = uid('rl'); s += '<clipPath id="' + id + '"><path d="' + q[1] + '"/></clipPath>' + P(q[1], '#fbd5cd', '#a8645a', 1.8);
      if (L.water) s += '<rect x="40" y="' + (120 - L.water * 12) + '" width="80" height="50" fill="#3d9be0" clip-path="url(#' + id + ')"/>';
    });
    // heart
    s += '<g class="' + (L.k > 1 ? 'bw-bub' : '') + '">' + P('M81 114C66 104 68 90 76 90C80 90 81 94 81 94C81 94 84 90 88 90C96 91 95 105 81 114Z', L.k > 1 ? '#f0a500' : '#d3303a', '#7c1620', 2) + '</g>';
    if (L.tox > 2) s += P('M81 121C58 108 60 84 76 84Q81 84 81 87Q84 83 90 84C104 88 102 108 81 121Z', null, '#6741d9', 2.4, 'stroke-dasharray="4 4"');
    // kidneys shrink
    s += kidney(59, 146, lerp(0.92, 0.5, f), hexMix('#b8433a', '#9a928b', f), true) + kidney(101, 146, lerp(0.92, 0.5, f), hexMix('#b8433a', '#9a928b', f));
    // leg bone
    s += P('M103 196L105 250', null, '#8c8371', 11) + P('M103 196L105 250', null, '#fffdf4', 8);
    for (i = 0; i < L.bone * 3; i++) s += C(102 + (i % 2) * 3, 201 + i * 5.5, 1.8, '#8c5f2e');
    // ankles
    if (L.water) s += E(54, 274, 13 + L.water * 2.4, 13, sk, 'stroke="#3d9be0" stroke-width="3"') + E(106, 274, 13 + L.water * 2.4, 13, sk, 'stroke="#3d9be0" stroke-width="3"');
    s += P('M56 288H40', null, ed, 13) + P('M104 288H120', null, ed, 13) + P('M56 288H40', null, sk, 9) + P('M104 288H120', null, sk, 9);
    // bruises
    if (L.tox) [[27, 118], [134, 128], [24, 142]].slice(0, L.tox).forEach(function (q) { s += E(q[0], q[1], 6, 4.5, '#7a3f8f', 'opacity=".75"'); });
    return svg(160, 298, 'Patient with a filter rate of ' + g + ': kidneys ' + (g >= 60 ? 'normal size' : 'shrunken') + (L.water ? ', water in lungs and ankles' : '') + (L.hb > 1 ? ', pale' : '') + (L.tox ? ', bruises' : ''), s);
  }
  function Gfr(host, data) {
    var D = data.rngfr, id = uid('g'), g = D.start, open = -1, last = -1;
    host.classList.add('bw', 'rn');
    host.innerHTML = '<div class="card bw-sv rn-gf"><div class="bw-sl"><label for="' + id + '">Filter rate (GFR)</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="95" step="1" value="' + (100 - g) + '"></div>' +
      '<div class="rn-ends" aria-hidden="true"><span>100, healthy</span><span>5, failing</span></div><div class="rn-gg"><div class="rn-man"></div><div class="rn-bars" role="group" aria-label="What fails? Tap for the reason">' + D.rows.map(function (r, i) {
        return '<button type="button" data-i="' + i + '">' + icon(r.icon) + '<span>' + esc(r.label) + '</span><em aria-hidden="true"><i></i><i></i><i></i></em></button>';
      }).join('') + '</div></div><div class="rn-say" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var n = stageOf(D.stages, g), q = D.stages[n], L = {};
      D.rows.forEach(function (r) { L[r.id] = r.lv[n]; });
      if (n !== last) { open = -1; last = n; }
      $('.rn-gf', host).setAttribute('style', sevVars(q.sev));
      $('output', host).innerHTML = g + ' <small>' + esc(q.tag) + '</small>'; $('#' + id, host).setAttribute('aria-valuetext', 'GFR ' + g + ', stage ' + q.tag + ', ' + q.name);
      $('.rn-man', host).innerHTML = person(g, L);
      $$('.rn-bars button', host).forEach(function (b, i) { b.className = 'l' + D.rows[i].lv[n]; b.setAttribute('aria-pressed', i === open ? 'true' : 'false'); b.setAttribute('aria-label', D.rows[i].label + ': ' + ['fine', 'starting', 'clear', 'severe'][D.rows[i].lv[n]]); });
      $('.rn-say', host).innerHTML = '<p class="bw-say" style="' + sevVars(q.sev) + '">' + (open < 0 ? '<b class="bw-sevt">' + esc(q.tag + ', ' + q.name) + '.</b> ' + q.text : '<b>' + esc(D.rows[open].label) + '.</b> ' + D.rows[open].text) + '</p>';
    }
    $('#' + id, host).addEventListener('input', function () { g = 100 - this.value; open = -1; paint(); });
    $$('.rn-bars button', host).forEach(function (b) { b.addEventListener('click', function () { var i = +b.dataset.i; open = open === i ? -1 : i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 2) drawings for rnpick */
  var ART = {};
  ART.arm = function (k) {
    if (k === 'cath') return cath();
    var sk = '#f1c3a2', ed = '#a67a5c', hd = k === 'steal' ? '#b9c6dc' : sk, s = '', art = 'M0 104C70 104 150 96 226 90', vein = 'M222 88C206 66 184 82 160 70C132 56 104 78 76 64C50 54 24 62 0 58';
    // hand
    [[262, 62, 322, 52], [266, 76, 334, 72], [266, 90, 330, 92], [262, 103, 316, 111]].forEach(function (f) { s += P('M' + f[0] + ' ' + f[1] + 'L' + f[2] + ' ' + f[3], null, ed, 17); });
    s += P('M236 56C246 40 262 30 280 26', null, ed, 18);
    s += P('M0 34C70 28 150 44 214 52C240 48 262 48 274 58C284 74 284 96 272 112C256 122 236 118 214 114C150 122 70 134 0 132Z', sk, ed, 2.5);
    s += P('M222 53C242 49 262 49 273 59C282 74 282 96 271 111C256 120 238 117 222 114Z', hd);
    [[262, 62, 322, 52], [266, 76, 334, 72], [266, 90, 330, 92], [262, 103, 316, 111]].forEach(function (f) { s += P('M' + f[0] + ' ' + f[1] + 'L' + f[2] + ' ' + f[3], null, hd, 13); });
    s += P('M236 57C246 41 262 31 280 27', null, hd, 14);
    // vessels
    s += P(art, null, '#d3303a', 6) + P(vein, null, '#27508f', 21) + P(vein, null, k === 'clot' ? '#6f84a8' : '#4f86d6', 16);
    s += C(224, 89, 6, '#8d1c26', 'stroke="#fff" stroke-width="2"');
    if (k === 'ok') {
      s += '<g class="bw-bub">' + [[104, 40], [134, 38], [164, 46]].map(function (q) { return P('M' + (q[0] - 10) + ' ' + q[1] + 'q5 -9 10 0t10 0', null, '#1f7a33', 3.5); }).join('') + '</g>' + T(134, 22, 'buzz and whoosh', 'ha');
      s += T(120, 124, 'artery', 'sm ha') + T(196, 60, 'vein', 'ha') + T(250, 138, 'joined here', 'sm ha') + P('M240 127L228 99', null, '#44566c', 1.8);
    }
    if (k === 'bleed') {
      s += '<g class="bw-leak">' + [[96, 44, 5], [84, 32, 4], [150, 40, 5], [162, 26, 4], [76, 48, 4], [168, 44, 4]].map(function (q) { return C(q[0], q[1], q[2], '#c4161c'); }).join('') + '</g>' + P('M100 76C100 98 112 108 106 126', null, '#c4161c', 6) + P('M136 76C140 100 130 112 138 132', null, '#c4161c', 5);
      s += P('M121 -6V54', null, '#2b6cb0', 28) + P('M121 -6V54', null, '#8ec5f5', 23) + P('M113 58Q121 64 129 58', null, '#2b6cb0', 2) + T(176, 18, 'gloved finger, firm', 'ha', 'start');
    }
    if (k === 'steal') s += P('M206 74C188 72 180 80 160 70C140 60 124 66 108 72', null, '#ffd43b', 5) + P('M120 60L104 73L124 80', null, '#ffd43b', 5) + T(300, 138, 'cold, pale, numb', 'ha', 'end') + T(124, 22, 'blood takes the short way back', 'ha');
    if (k === 'clot') s += P('M104 68C116 60 132 58 150 66', null, '#4a0f16', 14) + T(128, 22, 'silent: no buzz, no whoosh', 'ha') + P('M128 28V50', null, '#44566c', 2);
    return svg(340, 144, { ok: 'Arm with a working fistula: vein joined to artery at the wrist', bleed: 'Bleeding fistula with one gloved finger pressing on the hole', steal: 'Fistula arm with a pale blue hand', clot: 'Fistula with a dark clot in the vein' }[k], s);
  };
  function cath() {
    var s = P('M96 0C98 26 92 40 66 48C30 56 8 74 0 104V144H300V96C284 62 244 54 216 48C190 42 184 26 186 0Z', '#f1c3a2', '#a67a5c', 2.5) + P('M116 62Q88 56 60 66M168 62Q196 56 226 66', null, '#c89b7c', 3);
    s += P('M176 8C176 40 170 58 156 74V126', null, '#8fb4e8', 9, 'opacity=".75"') + P('M212 116C206 84 196 56 176 40C168 50 160 66 157 96', null, '#7b8794', 6, 'stroke-dasharray="7 5"');
    s += '<rect x="196" y="94" width="34" height="26" rx="5" fill="#fff" stroke="#7b8794" stroke-width="2"/>' + P('M210 116V126', null, '#7b8794', 7) + P('M210 126C206 132 200 134 196 140', null, '#d3303a', 7) + P('M210 126C216 132 222 134 226 140', null, '#1971c2', 7);
    s += T(252, 90, 'dialysis only', 'ha') + T(74, 100, 'strong heparin', 'ha') + T(74, 117, 'may sit inside', 'ha');
    return svg(340, 144, 'Dialysis catheter in the chest with a red and a blue end', s);
  }
  function rods(a) { return '<g class="bw-bub">' + a.map(function (q, i) { return P('M' + q[0] + ' ' + q[1] + 'l' + (i % 2 ? '7 4' : '8 -3'), null, '#2b8a3e', 4.5); }).join('') + '</g>'; }
  ART.climb = function (k) {
    var n = ['bladder', 'ureter', 'kidney', 'blood'].indexOf(k), s = '', hot = '#ffb199', a;
    // blood vessel in the middle
    s += '<g data-pick="blood"><rect x="0" y="0" width="190" height="40" fill="transparent"/>' + tube('M96 -6V120', 20, n > 2 ? '#e8505a' : '#f0a0a5', '#8d1c26') + '</g>';
    s += P('M96 70H126', null, '#8d1c26', 9) + P('M96 70H126', null, n > 2 ? '#e8505a' : '#f0a0a5', 5) + P('M96 70H66', null, '#8d1c26', 9) + P('M96 70H66', null, '#f0a0a5', 5);
    s += '<g data-pick="ureter">' + tube('M136 92C140 130 122 160 112 196', 9, n > 0 ? hot : '#f7d9cf', '#a4543f') + '</g>' + tube('M54 92C50 130 68 160 78 196', 9, '#f7d9cf', '#a4543f');
    s += kidney(46, 74, 1.7, '#d98a80', true) + '<g data-pick="kidney">' + kidney(144, 74, n > 1 ? 1.95 : 1.7, n > 1 ? '#ef6a4c' : '#d98a80') + '</g>';
    s += '<g data-pick="bladder">' + P('M62 204C62 184 128 184 128 204C130 236 112 250 95 250C78 250 60 236 62 204Z', '#ffe9b0', '#a4543f', 4) + P('M66 216Q95 210 124 216C122 236 110 246 95 246C80 246 68 236 66 216Z', n >= 0 ? '#e9c55c' : '#f6dc85') + '</g>' + tube('M95 250V276', 7, '#f7d9cf', '#a4543f');
    a = [[82, 226], [98, 232], [106, 222], [90, 238], [92, 262]];
    if (n > 0) a = a.concat([[120, 168], [130, 144], [133, 118]]);
    if (n > 1) a = a.concat([[138, 60], [150, 74], [148, 92], [142, 78]]);
    if (n > 2) a = a.concat([[92, 14], [96, 34], [90, 52], [94, 86], [92, 106]]);
    s += rods(a);
    return svg(190, 280, 'Urinary tract with germs up to the ' + k, s);
  };
  ART.stone = function (k) {
    var bl = k === 'block', s = '', neph = k === 'neph' || k === 'care';
    s += P('M150 14C196 4 226 40 220 84C214 128 176 146 150 128C132 116 146 100 154 86C162 70 130 60 126 44C124 28 134 18 150 14Z', bl ? '#e8604c' : '#d98a80', '#7c2f24', 3);
    s += P('M166 40C190 34 204 54 200 82C196 104 178 116 166 108C158 102 164 92 168 80C172 66 158 58 158 50C158 44 162 41 166 40Z', bl ? '#c9d27a' : '#ffe9b0', '#7c2f24', 2);
    s += tube('M164 84C130 88 126 116 126 146C126 162 134 170 146 178', bl ? 11 : 8, bl ? '#c9d27a' : '#ffe9b0', '#7c2f24');
    s += P('M136 172C136 164 214 164 214 172V190H136Z', '#fff3cf', '#7c2f24', 3);
    s += P('M117 118L130 113L139 124L132 137L118 135Z', '#8d7a55', '#4a3d22', 2.5) + T(106, 130, 'stone', 'ha', 'end');
    if (bl) s += rods([[176, 54], [186, 70], [178, 88], [184, 98], [150, 92], [132, 104]]) + T(236, 34, 'infected urine', 'ha', 'start') + T(236, 52, 'can’t get out', 'ha', 'start');
    if (k === 'stent') s += P('M172 64C184 60 188 76 178 80C166 86 140 84 132 104C122 124 124 150 134 166C140 176 158 178 160 184C162 190 150 190 150 184', null, '#1864ab', 5) + T(236, 34, 'stent: a thin tube', 'ha', 'start') + T(236, 52, 'past the stone', 'ha', 'start');
    if (neph) {
      s += P('M182 74C222 66 250 62 268 78C280 92 284 100 284 112', null, '#fff', 10) + P('M182 74C222 66 250 62 268 78C280 92 284 100 284 112', null, '#e0a400', 6) + P('M182 74q-10 -8 -14 2t10 8', null, '#e0a400', 5);
      s += P('M228 6C240 50 240 110 230 160', null, '#a67a5c', 5) + T(246, 20, 'skin of the back', 'sm', 'start') + P('M262 112H306L302 170Q300 178 292 178H276Q268 178 266 170Z', '#fff', '#44566c', 2.5) + P('M264 142H304L302 169Q300 176 292 176H276Q268 176 266 169Z', '#f3cd55') + T(284, 134, 'bag', '');
    }
    return svg(370, 190, { block: 'Swollen kidney blocked by a stone', stent: 'Stent running from kidney past the stone to the bladder', neph: 'Nephrostomy tube from the kidney through the back into a bag', care: 'Nephrostomy tube and its bag' }[k], s);
  };
  function Pick(host, data) {
    var D = data.rnpick, cur = D.start || D.items[0].id, art = D.art && ART[D.art];
    host.classList.add('bw', 'rn');
    host.innerHTML = '<div class="card bw-sv rn-pk' + (D.side ? ' side' : '') + (art ? ' has' : '') + '"><div class="rn-top">' + (D.side && art ? '<figure class="rn-art"></figure>' : '') + '<div class="rn-bt' + (D.items.length === 5 ? ' five' : '') + '" style="--n:' + D.cols + (D.widths ? ';grid-template-columns:' + D.widths : '') + '" role="group" aria-label="' + esc(D.name) + '">' + D.items.map(function (o) {
      return '<button type="button" data-id="' + o.id + '">' + (o.icon ? icon(o.icon) : '') + '<span><b>' + esc(o.label) + '</b>' + (o.sub ? '<small>' + esc(o.sub) + '</small>' : '') + '</span></button>'; }).join('') + '</div>' + (!D.side && art ? '<figure class="rn-art"></figure>' : '') + '</div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function set(id) { cur = id; paint(); }
    function paint() {
      var o = D.items.filter(function (q) { return q.id === cur; })[0];
      $('.rn-pk', host).setAttribute('style', sevVars(o.sev)); pressed($$('.rn-bt button', host), function (b) { return b.dataset.id === cur; });
      if (art) { $('.rn-art', host).innerHTML = art(cur); $$('[data-pick]', host).forEach(function (n) { n.addEventListener('click', function () { set(n.getAttribute('data-pick')); }); }); }
      $('.bw-rows', host).innerHTML = (o.lead ? '<p class="rn-ld">' + o.lead + '</p>' : '') + o.rows.map(row).join('');
    }
    $$('.rn-bt button', host).forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.id); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) rngame */
  function Game(host, data) {
    var D = data.rngame, i, ok, first, order;
    host.classList.add('bw', 'rn'); host.innerHTML = '<div class="card rn-gm"></div>';
    var box = $('.rn-gm', host);
    function start() { i = 0; ok = 0; order = shuffle(D.cases); q(); }
    function q() {
      var c = order[i]; first = true;
      box.innerHTML = '<div class="bw-tr" aria-hidden="true">' + order.map(function (x, n) { return '<i class="' + (n < i ? 'dn' : n === i ? 'on' : '') + '"></i>'; }).join('') + '</div><h3 tabindex="-1">' + (i + 1) + '. ' + esc(c.who) + '</h3><p>' + c.clue + '</p><p class="rn-tg">' + c.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>' +
        '<div class="rn-ks" role="group" aria-label="Your answer">' + D.kinds.map(function (k) { return '<button type="button" data-k="' + k.id + '">' + icon(k.icon) + '<b>' + esc(k.label) + '</b></button>'; }).join('') + '</div><div class="bw-fb" aria-live="polite"></div>';
      $$('.rn-ks button', box).forEach(function (b) { b.addEventListener('click', function () { pick(b, c); }); });
    }
    function pick(b, c) {
      var fb = $('.bw-fb', box), end1 = i === order.length - 1;
      if (b.dataset.k !== c.a) { first = false; b.disabled = true; b.classList.add('no'); fb.innerHTML = '<div class="bw-out no"><p><b>Look again.</b> ' + c.no + '</p></div>'; return; }
      if (first) ok++;
      $$('.rn-ks button', box).forEach(function (x) { x.disabled = true; }); b.classList.add('yes');
      fb.innerHTML = '<div class="bw-out ok"><p>' + icon('check') + '<b>Yes.</b> ' + c.why + '</p><p><b>You do:</b> ' + c.act + '</p></div><button type="button" class="btn bw-nx">' + (end1 ? 'See the result' : 'Next patient') + icon('right') + '</button>';
      $('.bw-nx', box).addEventListener('click', function () { i++; if (end1) fin(); else q(); $('h3', box).focus({ preventScroll: true }); });
    }
    function fin() { box.innerHTML = '<h3 tabindex="-1">' + ok + ' of ' + order.length + ' right on the first try</h3><p>' + D.end + '</p><button type="button" class="btn btn-ghost bw-ag">' + icon('refresh') + 'Play again</button>'; $('.bw-ag', box).addEventListener('click', function () { start(); $('h3', box).focus({ preventScroll: true }); }); }
    start();
  }

  /* ------------------------------------------------------------ 4) rnhour, rnstrip */
  function Hour(host, data) {
    var D = data.rnhour; host.classList.add('bw', 'rn');
    host.innerHTML = '<div class="card"><ol class="rn-hr">' + D.steps.map(function (q) { return '<li style="' + sevVars(q.sev) + '"><b class="rn-at">' + esc(q.at) + '</b><span><b>' + esc(q.label) + '.</b> ' + q.text + '</span></li>'; }).join('') + '</ol></div>' + fine(D.note);
  }
  function Strip(host, data) {
    var D = data.rnstrip; host.classList.add('bw', 'rn');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><ol class="rn-st">' + D.steps.map(function (q) { return '<li>' + icon(q.icon) + '<b>' + esc(q.label) + '</b><span>' + q.text + '</span></li>'; }).join('') + '</ol>' + (D.note ? '<p class="rn-nt">' + D.note + '</p>' : '') + '</div>';
  }
  S.register('rngfr', Gfr, 'rngfr'); S.register('rnpick', Pick, 'rnpick'); S.register('rngame', Game, 'rngame'); S.register('rnhour', Hour, 'rnhour'); S.register('rnstrip', Strip, 'rnstrip');
  window.RenalUI = { stageOf: stageOf };
})();
