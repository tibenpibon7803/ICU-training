/*!
 * WoundUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/wound-drain-care.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in wound.css (it also uses the shared .ngt and
 * .fo classes of ngt.css and foley.css: cards, chips, verdict box). All drawings are original, simplified and clinical.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   wdread    { layers:[{id:'bed'|'edge'|'fluid'|'skin'|'feel', label, icon, items:[{id, label, sev, text (html)}]}], amounts:[label x4], amount (html x4), note (html) }
 *               item ids: bed gran, slough, eschar, epi, bone · edge flat, rolled, under, tunnel · fluid serous, pink, red, pus ·
 *               skin ok, hot, soggy, dusky, hard · feel smell, pain
 *   wdmeasure { title, steps:[{id:'len'|'wid'|'dep'|'poc', label, ask (html), slider, no (html), yes (html), chart (text)}], done (html), note (html) }
 *               the reading is computed from the drawing (WoundUI.L, W, D, POCKET); the learner looks for the largest value
 *   wdinf     { title, stages:[{id:'col'|'loc'|'spr'|'sys'|'nec', label, sev, see (html), act (html)}], dark (html), note (html) }
 *   wdcab     { title, items:[{id, label, wet:[lo, hi] (0..4), use (html), not (html), know? (html)}] }   dressing cabinet
 *   wdmatch   { title, items:[{pic (wound id: dry, wet, deep, slough, bleed, inf, tear, joint, heel), name, cue (html), opts:[{t, ok?, why (html)}]}], done (html) }
 *   wdpack    { title, amounts:[{label, sev, text (html)}] x3, count:{title, chart (html), n, pull, look, done, early (html), found (html), good (html)} }
 *   wddays    { title, bands:[{to (day, inclusive), label, ok (html), bad (html)}], modes:[label x2], note (html) }
 *   wdevis    { title, who (html), acts:[{id, label, icon}], ok:{id: html}, no:{id: html}, first (html), done (html) }
 *   wdvac     { title, how:[html x4], leaks:[{id:'fold'|'tube'|'hair'|'smooth', label, leak: bool, text (html)}], seal, done (html), off:{title, texts:{zero, ok, late} (html)}, note (html) }
 *   wddrain   { items:[{id:'jp'|'hemo'|'pen'|'chest'|'ttube', label, pull (html), empty (html), watch (html)}] }
 *   wdtrend   { title, unit, items:[{label, bars:[mL], names:[text], color:[css], sev, text (html), line?: number}] }
 *   wdblock   { title, items:[{id, label, icon, why (html), act (html)}], start (html), done (html) }
 *   wdcard    { icon, title, rows:[[label, html]], foot (html) }
 *
 * PUBLIC: window.WoundUI = { L, W, D, POCKET, chordV, chordH, depthAt, EVIS }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('WoundUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    wdbed: '<path d="M4 12c0-5 4-7 8-7s8 2 8 7-4 7-8 7-8-2-8-7z"/><path d="M8 12c1-2 3-2 4 0s3 2 4 0"/>',
    wdedge: '<path d="M2 7h6c0 6 2 10 4 10s4-4 4-10h6"/><path d="M8 7c-2 3-2 5 0 7"/>',
    wdhalo: '<circle cx="12" cy="12" r="4" fill="currentColor"/><circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/>',
    wdruler: '<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>',
    wdswab: '<path d="M4 20 15 9"/><ellipse cx="17.500" cy="6.500" rx="4" ry="2.600" transform="rotate(-45 17.5 6.500)" fill="currentColor"/>',
    wdpad: '<rect x="3" y="5" width="18" height="14" rx="3"/><rect x="8" y="9" width="8" height="6" rx="1" fill="currentColor"/>',
    wdglove: '<path d="M8 21v-6L5 11a1.500 1.500 0 0 1 2-2l2 2V4a1.500 1.500 0 0 1 3 0v5-6a1.500 1.500 0 0 1 3 0v7-5a1.500 1.500 0 0 1 3 0v9c0 3-2 4-2 7z"/>',
    wdgauze: '<path d="M4 6h16v12H4zM4 10h16M4 14h16M9 6v12M15 6v12"/>',
    wdstitch: '<path d="M12 2v20M7 6h10M7 12h10M7 18h10"/>',
    wdvac: '<rect x="13" y="8" width="8" height="12" rx="2"/><path d="M13 12C8 12 9 5 3 5M15 16h4"/><circle cx="17" cy="11.500" r="1"/>',
    wdbulb: '<path d="M12 2v7"/><path d="M12 9c5 0 6 4 6 7s-3 6-6 6-6-3-6-6 1-7 6-7z"/>',
    wdchart: '<path d="M4 20V10M10 20V6M16 20v-6M21 20H3"/>',
    wdsmoke: '<path d="M2 16h14v3H2zM19 16v3M22 16v3M18 12c0-3-4-2-4-5M22 12c0-5-4-4-4-8"/>',
    wdfood: '<path d="M4 11h16c0 5-3 8-8 8s-8-3-8-8zM9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>',
    wdrun: '<circle cx="14" cy="4" r="2"/><path d="M5 10l5-3 4 2 2 4h4M12 9l-2 6 4 3v4M10 15l-3 5H3"/>',
    wdpress: '<path d="M12 2v10M8 8l4 4 4-4M3 16h18M6 20h12"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function card(host, title, inner) { host.classList.add('ngt', 'wd'); host.innerHTML = '<div class="card">' + (title ? '<h3>' + esc(title) + '</h3>' : '') + inner + '</div>'; }
  function chips(list, attr, cls) { return '<div class="wd-ch ' + (cls || '') + '" role="group" aria-label="Choose">' + list.map(function (x, i) { return '<button type="button" class="chip-b" data-' + attr + '="' + i + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
  function dl(rows) { return '<dl class="ngt-dl">' + rows.filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>'; }
  function bar(i, n, done) { return '<div class="ngt-bar"><span>' + (i + 1) + ' of ' + n + '</span><i><em style="width:' + ((i + (done ? 1 : 0)) / n * 100) + '%"></em></i></div>'; }

  /* ---- small drawing helpers */
  function P(d, f, st, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x ? ' ' + x : '') + '/>'; }
  function E(cx, cy, rx, ry, f, x) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (x ? ' ' + x : '') + '/>'; }
  function R(x, y, w, h, r, f, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function T(x, y, t, a, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '"' + (c ? ' class="' + c + '"' : '') + '>' + t + '</text>'; }
  function svg(w, h, s, lbl, cls) { return '<svg class="ngt-svg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function blob(cx, cy, rx, ry, seed, rough) {
    var n = 12, p = [], i, d;
    for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2, r = 1 + (rough == null ? 0.12 : rough) * Math.sin(seed * 7.3 + i * 2.7 + Math.sin(i * seed)); p.push([cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)]); }
    function m(q, w) { return [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2]; }
    var s = m(p[n - 1], p[0]); d = 'M' + s[0].toFixed(1) + ' ' + s[1].toFixed(1);
    for (i = 0; i < n; i++) { var e = m(p[i], p[(i + 1) % n]); d += 'Q' + p[i][0].toFixed(1) + ' ' + p[i][1].toFixed(1) + ' ' + e[0].toFixed(1) + ' ' + e[1].toFixed(1); }
    return d + 'Z';
  }
  function hexmix(a, b, t) { function c(h, i) { return parseInt(h.substr(1 + i * 2, 2), 16); } return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(c(a, i) + (c(b, i) - c(a, i)) * t); }).join(',') + ')'; }

  /* ---- skin colors: b base, s edge line, red inflamed, pur dusky, wet soggy */
  var TONE = {
    light:  { b: '#f3d2b6', s: '#c98f69', red: '#e0605a', pur: '#76406f', wet: '#fff8ef', epi: '#f7a8a8', ink: '#0b2545' },
    medium: { b: '#bd8a60', s: '#82562f', red: '#9c3f39', pur: '#54284e', wet: '#e6cdb2', epi: '#e79a94', ink: '#fff' },
    dark:   { b: '#66432f', s: '#38200f', red: '#4a1f29', pur: '#24101f', wet: '#a98a75', epi: '#d58d88', ink: '#fff' }
  };
  var TN = [['light', 'Light'], ['medium', 'Medium'], ['dark', 'Dark']];
  function tones(t) { return '<div class="wd-tn" role="group" aria-label="Skin color">' + TN.map(function (x) { return '<button type="button" data-tone="' + x[0] + '" aria-pressed="' + (x[0] === t) + '"><i style="background:' + TONE[x[0]].b + '"></i>' + x[1] + '</button>'; }).join('') + '</div>'; }
  function bumps(cx, cy, rx, ry, c) { var s = ''; for (var i = 0; i < 46; i++) { var a = i * 2.4, r = Math.sqrt((i + 1) / 47) * .86; s += '<circle cx="' + (cx + rx * r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + ry * r * Math.sin(a)).toFixed(1) + '" r="4.500" fill="' + (c || '#e4575a') + '" opacity=".75"/>'; } return s; }

  /* wound from above. o: tone, halo color + size, wet ring, bed parts */
  function top(o) {
    var t = TONE[o.tone], cx = 170, cy = 105, s = R(1, 1, 338, 208, 14, t.b, t.s);
    if (o.halo) s += P(blob(cx, cy, 82 + o.halo, 56 + o.halo * .8, 3, .08), t[o.hue || 'red'], '', 0, 'opacity="' + (o.op || .75) + '"');
    if (o.soggy) s += P(blob(cx, cy, 104, 76, 5, .1), t.wet, t.s, 1.5, 'opacity=".92"') + P('M84 74q-8 10 -10 22M88 146q10 14 22 20M252 66q12 10 16 24M246 152q14 -8 18 -22', 'none', t.s, 2.2);
    if (o.hard) s += P('M66 60q104 -56 208 0M66 150q104 56 208 0', 'none', t.ink, 3, 'stroke-dasharray="7 6"');
    s += P(blob(cx, cy, 86, 60, 2), t.epi, t.s, 2) + P(blob(cx, cy, 74, 49, 2), o.bed || '#c93a43', '#8e2430', 1.5);
    if (o.gran !== false) s += bumps(cx, cy, 66, 43);
    if (o.parts) s += P(blob(140, 82, 30, 17, 4, .2), '#ead27a', '#b99a35', 1.5) + P('M120 80q12 6 22 -2M128 90q12 4 26 -4', 'none', '#fff3bd', 2.5) + P(blob(208, 122, 26, 16, 6, .2), '#2c1d1b', '#120a09', 1.5) + P('M192 120l12 6l14 -8', 'none', '#5a4441', 2) + E(146, 124, 17, 10, '#fff6df', 'stroke="#b8a574" stroke-width="2"') + P('M136 122q10 -5 20 0', 'none', '#d9c89a', 2);
    return s + (o.over || '');
  }
  /* wound cut open. kind: flat, rolled, under, tunnel, cavity; over = extra drawing inside */
  var CAV = {
    flat: 'M96 44C102 88 128 104 170 104C212 104 238 88 244 44Z',
    rolled: 'M108 44C96 48 98 60 110 64C118 92 136 104 170 104C204 104 222 92 230 64C242 60 244 48 232 44Z',
    under: 'M96 44C102 88 128 104 170 104C214 104 272 104 298 88C300 72 262 72 244 70L236 44Z',
    tunnel: 'M96 44C102 88 128 104 170 104C190 104 204 102 216 98C246 112 272 126 300 132C306 124 300 118 290 114C262 104 242 92 234 82L244 44Z'
  };
  function cut(kind, over, tone) {
    var t = TONE[tone || 'light'];
    return R(1, 32, 338, 122, 10, '#f6d56f', '#b9983a') + P('M2 134H338V146Q338 153 331 153H9Q2 153 2 146Z', '#b9545a') + R(2, 44, 336, 18, 0, '#ee9f97') + R(1, 30, 338, 16, 6, t.b, t.s) + P(CAV[kind], '#8e2430', '#5e1620', 2) +
      P(CAV[kind].replace(/44/g, '47'), '#c93a43') + R(kind === 'rolled' ? 114 : 95, 20, kind === 'rolled' ? 112 : kind === 'under' ? 142 : 150, 25, 0, '#fff') +
      (kind === 'rolled' ? P('M108 31C124 31 124 58 108 58M232 31C216 31 216 58 232 58', t.b, t.s, 2.5) : '') + (over || '');
  }

  /* ------------------------------------------------------------ 1) read the wound */
  var PINS = { gran: [198, 80], slough: [132, 84], eschar: [212, 122], epi: [250, 92], bone: [146, 126] };
  var FL = { serous: ['#f3e6a8', '#d9c463'], pink: ['#f6b7ae', '#d97f77'], red: ['#c81e2b', '#8d1019'], pus: ['#c9c36a', '#8f8a36'] };
  function Read(host, data) {
    var D = data.wdread, li = 0, ii = 0, tone = 'light', am = 1;
    card(host, '', '<div class="wd-top">' + tones(tone) + '</div><div class="wd-ly">' + D.layers.map(function (l, i) { return '<button type="button" data-l="' + i + '">' + icon(l.icon) + '<span>' + esc(l.label) + '</span></button>'; }).join('') + '</div><div class="wd-f"></div><div class="wd-it"></div><div class="wd-x" aria-live="polite"></div><p class="fine">' + D.note + '</p>');
    function fig(l, x) {
      var t = TONE[tone];
      if (l.id === 'bed') return svg(340, 210, top({ tone: tone, parts: true, over: l.items.map(function (y, i) { var q = PINS[y.id], on = y.id === x.id; return '<g class="wd-pin' + (on ? ' on' : '') + '" data-i="' + i + '"><circle class="wd-hit" cx="' + q[0] + '" cy="' + q[1] + '" r="24"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="12"/>' + T(q[0], q[1] + 5, i + 1) + '</g>'; }).join('') }), 'Wound from above with five kinds of tissue');
      if (l.id === 'edge') return svg(340, 156, cut(x.id, x.id === 'under' ? P('M250 80H292', 'none', '#fff', 3) + P('M284 74l8 6l-8 6', 'none', '#fff', 3) : x.id === 'tunnel' ? P('M236 98L284 120', 'none', '#fff', 3) + P('M280 110l6 11l-12 2', 'none', '#fff', 3) : '', tone), 'Wound cut open: ' + x.label);
      if (l.id === 'fluid') { var c = FL[x.id], r = [10, 26, 50, 78][am];
        return svg(340, 170, R(60, 4, 220, 162, 10, '#fff', '#9fb0c3') + P('M60 44H280M60 84H280M60 124H280M104 4V166M148 4V166M192 4V166M236 4V166', 'none', '#e6ecf3', 1.5) + P(blob(170, 85, r * 1.3, r, 4, .13), c[0], c[1], 3) + (x.id === 'pus' ? P(blob(158, 80, r * .5, r * .35, 2), '#a9b04a') : ''), 'Used gauze with ' + x.label + ' fluid'); }
      if (l.id === 'skin') return svg(340, 210, top({ tone: tone, halo: x.id === 'hot' ? 42 : x.id === 'dusky' ? 34 : x.id === 'hard' ? 26 : 0, hue: x.id === 'dusky' ? 'pur' : 'red', op: x.id === 'hard' ? .35 : .8, soggy: x.id === 'soggy', hard: x.id === 'hard' }), 'Skin around the wound: ' + x.label);
      return svg(340, 130, x.id === 'smell' ? P('M40 118q130 -34 260 0Z', t.b, t.s, 2) + P(blob(170, 106, 60, 9, 2), '#c93a43', '#8e2430', 1.5) + P('M130 84c-14 -16 12 -22 0 -42M170 80c-14 -16 12 -22 0 -46M210 84c-14 -16 12 -22 0 -42', 'none', '#8f8a36', 5) : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { var h = 12 + i * 7; return R(12 + i * 29, 98 - h, 25, h, 4, hexmix('#8ce99a', '#e03131', i / 10), '#0b2545') + T(24.5 + i * 29, 118, i); }).join(''), x.label);
    }
    function paint() {
      var l = D.layers[li], x = l.items[ii];
      pressed($$('[data-l]', host), function (b) { return +b.dataset.l === li; });
      pressed($$('[data-tone]', host), function (b) { return b.dataset.tone === tone; });
      $('.wd-f', host).innerHTML = fig(l, x);
      $('.wd-it', host).innerHTML = chips(l.items.map(function (y, i) { return { label: (l.id === 'bed' ? (i + 1) + ' ' : '') + y.label }; }), 'i', 'n' + l.items.length) + (l.id === 'fluid' ? '<label class="ngt-sl"><span>How much? <b>' + esc(D.amounts[am]) + '</b></span><input type="range" class="rng-neu" min="0" max="3" step="1" value="' + am + '" aria-label="Amount of fluid"></label>' : '');
      pressed($$('.wd-it [data-i]', host), function (b) { return +b.dataset.i === ii; });
      $('.wd-x', host).innerHTML = verdict(x.sev, x.text + (l.id === 'fluid' ? ' ' + D.amount[am] : ''));
      each(host, '[data-i]', function (b) { ii = +b.dataset.i; paint(); });
      var r = $('input', host); if (r) r.addEventListener('input', function () {
        am = +r.value; $('.ngt-sl b', host).textContent = D.amounts[am]; $('.wd-f', host).innerHTML = fig(l, x); $('.wd-x', host).innerHTML = verdict(x.sev, x.text + ' ' + D.amount[am]);
      });
    }
    each(host, '[data-l]', function (b) { li = +b.dataset.l; ii = 0; paint(); });
    each(host, '[data-tone]', function (b) { tone = b.dataset.tone; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 2) measure it: look for the largest value */
  var L = 6, W = 4, DP = 2, PX = 30, CX = 170, CY = 150;
  // outline: egg, wider toward the feet. scaled so the longest vertical = L and the widest horizontal = W
  function half(y) { var k = y / (L / 2); return Math.abs(k) >= 1 ? 0 : Math.sqrt(1 - k * k) * (1 + .32 * k); }   // y in cm, + = toward the feet
  var HM = (function () { var m = 0; for (var y = -3; y <= 3; y += .01) m = Math.max(m, half(y)); return m; })();
  function chordH(y) { return W * half(y) / HM; }
  function chordV(x) { var n = 0; for (var y = -3; y < 3; y += .005) if (chordH(y + .0025) / 2 >= Math.abs(x)) n += .005; return n; }
  function depthAt(x) { var u = x / (W / 2); if (Math.abs(u) >= 1) return 0; var c = .35; return DP * Math.max(0, u < c ? 1 - Math.pow((c - u) / (1 + c), 2.2) : 1 - Math.pow((u - c) / (1 - c), 2.6)); } // deepest at x = +0.7 cm
  var POCKET = [0, 0, .5, 2, 1.5, .5, 0, 0, 0, 0, 0, 0]; // index = clock hour (0 = 12)
  function egg() { var a = [], b = [], y; for (y = -3; y <= 3.001; y += .15) { var h = chordH(clamp(y, -3, 3)) / 2; a.push((CX + h * PX).toFixed(1) + ' ' + (CY + y * PX).toFixed(1)); b.unshift((CX - h * PX).toFixed(1) + ' ' + (CY + y * PX).toFixed(1)); } return 'M' + a.concat(b).join('L') + 'Z'; }
  function rim(h) { var a = h * Math.PI / 6, r = 0, x, y; for (r = 0; r < 4; r += .02) { x = r * Math.sin(a); y = -r * Math.cos(a); if (Math.abs(y) >= 3 || Math.abs(x) > chordH(y) / 2) break; } return [r, a]; }
  function pt(h, extra) { var q = rim(h), r = (q[0] + extra) * PX; return [CX + r * Math.sin(q[1]), CY - r * Math.cos(q[1])]; }
  function Measure(host, data) {
    var D = data.wdmeasure, i, v, got, seen, msg;
    var RG = { len: [-15, 15, -12], wid: [-26, 26, -20], dep: [-18, 18, -14], poc: [0, 11, 0] };
    card(host, D.title, '<div class="wd-m"></div>');
    function val() { var id = D.steps[i].id; return id === 'len' ? chordV(v / 10) : id === 'wid' ? chordH(v / 10) : id === 'dep' ? depthAt(v / 10) : POCKET[v]; }
    function cm(n) { return (Math.round(n * 10) / 10).toFixed(1).replace('.0', ''); }
    function ruler(x, y, len, vert) {
      var s = '', n; for (n = 0; n <= len * 2; n++) s += vert ? P('M' + x + ' ' + (y + n * PX / 2) + 'h' + (n % 2 ? 6 : 11), 'none', '#0b2545', 1.6) : P('M' + (x + n * PX / 2) + ' ' + y + 'v' + (n % 2 ? 6 : 11), 'none', '#0b2545', 1.6);
      return (vert ? '<rect class="wd-rul" x="' + x + '" y="' + (y - 4) + '" width="28" height="' + (len * PX + 8) + '" rx="4"/>' : '<rect class="wd-rul" x="' + (x - 4) + '" y="' + y + '" width="' + (len * PX + 8) + '" height="28" rx="4"/>') + s;
    }
    function fig() {
      var id = D.steps[i].id, s = '', h, a, b, c = val();
      if (id === 'dep') {
        for (h = -20; h <= 20; h++) s += (h > -20 ? 'L' : 'M') + (170 + h / 10 * 45).toFixed(1) + ' ' + (62 + depthAt(h / 10) * 45).toFixed(1);
        a = 170 + v / 10 * 45; b = 62 + c * 45;
        return svg(340, 190, R(1, 46, 338, 142, 10, '#f6d56f', '#b9983a') + R(2, 62, 336, 20, 0, '#ee9f97') + R(1, 46, 338, 18, 6, '#f3d2b6', '#c98f69') + R(80, 44, 180, 19, 0, '#fff') + P(s + 'Z', '#c93a43', '#8e2430', 2) + P('M20 62H320', 'none', '#0b2545', 1.6, 'stroke-dasharray="5 4"') +
          '<g class="wd-drag"><rect class="wd-hit" x="' + (a - 24) + '" y="0" width="48" height="180"/>' + P('M' + a + ' 6V' + (b - 6), 'none', '#fff', 7) + P('M' + a + ' 6V' + (b - 6), 'none', '#74818f', 4.5) + E(a, b - 8, 6, 9, '#fff', 'stroke="#0b2545" stroke-width="2"') + P('M' + (a - 9) + ' 62h18', 'none', '#e8590c', 4) + '</g>' + T(332, 40, 'skin level', 'end'), 'Wound cut open with a swab at ' + cm(c) + ' cm depth', 'wd-dg');
      }
      s = R(1, 1, 338, 298, 14, TONE.light.b, TONE.light.s) + (id === 'poc' ? (function () { var o = [], n; for (n = 1; n <= 6; n += .25) { var k = Math.floor(n), f = n - k, e = POCKET[k] * (1 - f) + POCKET[(k + 1) % 12] * f; o.push(pt(n, e).map(function (z) { return z.toFixed(1); }).join(' ')); } return i === 3 && (got || seen[2] && seen[3] && seen[4] && seen[5]) ? P('M' + o.join('L') + 'L' + CX + ' ' + CY + 'Z', '#a4525a', '#5e1620', 2, 'stroke-dasharray="6 5" opacity=".55"') : ''; })() : '') +
        P(egg(), '#c93a43', '#8e2430', 2.5) + bumps(CX, CY + 10, 44, 70);
      if (id === 'poc') { for (h = 0; h < 12; h++) { a = h * Math.PI / 6; s += T((CX + 146 * Math.sin(a)).toFixed(0), (CY + 5 - 134 * Math.cos(a)).toFixed(0), h || 12, '', h === v ? 'wd-hr on' : 'wd-hr'); if (seen[h] && POCKET[h]) { b = pt(h, POCKET[h]); s += '<circle cx="' + b[0].toFixed(1) + '" cy="' + b[1].toFixed(1) + '" r="5" fill="#ffd43b" stroke="#0b2545" stroke-width="1.500"/>'; } }
        a = pt(v, -1); b = pt(v, c); s += P('M' + a.join(' ') + 'L' + b.join(' '), 'none', '#fff', 8) + P('M' + a.join(' ') + 'L' + b.join(' '), 'none', '#0b2545', 4.5) + '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="7" fill="#fff" stroke="#0b2545" stroke-width="2.500"/>';
      } else { s += T(30, 26, 'HEAD', 'start') + T(30, 288, 'FEET', 'start');
        if (id === 'len') { a = CX + v / 10 * PX; h = 0; for (b = -3; b < 3; b += .01) if (chordH(b) / 2 >= Math.abs(v / 10)) { h = b; break; } s += '<g class="wd-drag"><rect class="wd-hit" x="' + (a - 26) + '" y="20" width="60" height="260"/>' + ruler(a, CY + h * PX, Math.max(.2, c), true) + '</g>'; }
        else { b = CY + v / 10 * PX; s += '<g class="wd-drag"><rect class="wd-hit" x="60" y="' + (b - 14) + '" width="220" height="54"/>' + ruler(CX - c / 2 * PX, b, c, false) + '</g>'; } }
      return svg(340, 300, s, 'Wound from above, reading ' + cm(c) + ' cm', 'wd-dg');
    }
    function draw() { if (D.steps[i].id === 'poc') seen[v] = 1; $('.wd-f', host).innerHTML = fig(); $('.wd-rd b', host).textContent = cm(val()) + ' cm'; }
    function max() { return { len: L, wid: W, dep: DP, poc: 2 }[D.steps[i].id]; }
    function chart(n) { return '<p class="wd-say">' + icon('list') + '<span>' + (n ? D.steps.slice(0, n).map(function (x) { return esc(x.chart); }).join(' ') : 'Your chart line builds here.') + '</span></p>'; }
    function paint() {
      if (i >= D.steps.length) {
        $('.wd-m', host).innerHTML = chart(i) + verdict('normal', D.done) + '<p class="fine">' + D.note + '</p><button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Again</button>'; each(host, '.ngt-ag', start); return;
      }
      var x = D.steps[i], g = RG[x.id];
      $('.wd-m', host).innerHTML = '<div class="wd-st">' + D.steps.map(function (y, n) { return '<span class="' + (n < i || (n === i && got) ? 'yes' : n === i ? 'on' : '') + '">' + esc(y.label) + '</span>'; }).join('') + '</div><p class="ngt-q">' + x.ask + '</p><div class="wd-f"></div>' +
        '<label class="ngt-sl wd-rd"><span>' + esc(x.slider) + ' <b></b></span><input type="range" class="rng-neu" min="' + g[0] + '" max="' + g[1] + '" step="1" value="' + v + '"' + (got ? ' disabled' : '') + '></label><div class="wd-x" aria-live="polite">' + (msg || '') + '</div>' + (got ? '<button type="button" class="btn ngt-go">Next' + icon('right') + '</button>' : '<button type="button" class="btn wd-ok">' + icon('check') + 'Chart this number</button>') + chart(i + (got ? 1 : 0));
      draw();
      var r = $('input', host); r.addEventListener('input', function () { v = +r.value; draw(); });
      var sv = $('.wd-f', host), dr = false;
      function mv(e) { if (!dr || got) return; var q = $('svg', sv), b = q.getBoundingClientRect(), px = (e.clientX - b.left) / b.width * 340, py = (e.clientY - b.top) / b.width * 340;
        if (x.id === 'poc') { var a = Math.atan2(px - CX, CY - py); v = (Math.round(a / (Math.PI / 6)) + 12) % 12; } else v = clamp(Math.round(x.id === 'len' ? (px - CX - 10) / PX * 10 : x.id === 'wid' ? (py - CY - 12) / PX * 10 : (px - 170) / 45 * 10), g[0], g[1]);
        r.value = v; draw(); e.preventDefault(); }
      sv.addEventListener('pointerdown', function (e) { dr = true; try { sv.setPointerCapture(e.pointerId); } catch (z) { /* not needed */ } mv(e); });
      sv.addEventListener('pointermove', mv); ['pointerup', 'pointercancel'].forEach(function (k) { sv.addEventListener(k, function () { dr = false; }); });
      each(host, '.wd-ok', function () { if (Math.abs(val() - max()) < .06) { got = true; msg = verdict('normal', x.yes); } else msg = verdict('moderate', x.no); paint(); var f = $('.ngt-go', host) || $('.wd-ok', host); f.focus({ preventScroll: true }); });
      each(host, '.ngt-go', function () { i += 1; begin(); paint(); });
    }
    function begin() { got = false; msg = ''; seen = {}; if (D.steps[i]) v = RG[D.steps[i].id][2]; }
    function start() { i = 0; begin(); paint(); }
    start();
  }

  /* ------------------------------------------------------------ 3) infection: how far has it gone */
  function Inf(host, data) {
    var D = data.wdinf, i = 0, tone = 'light';
    card(host, D.title, '<div class="wd-top">' + tones(tone) + '</div><div class="wd-f"></div>' + chips(D.stages, 'i', 'n5') + '<div class="wd-x" aria-live="polite"></div><p class="wd-dk"></p><p class="fine">' + D.note + '</p>');
    function dots(c, n, rx, ry) { var s = ''; for (var k = 0; k < n; k++) { var a = k * 2.4, r = Math.sqrt((k + 1) / n); s += '<circle cx="' + (150 + rx * r * Math.cos(a)).toFixed(1) + '" cy="' + (76 + ry * r * Math.sin(a)).toFixed(1) + '" r="2.200" fill="' + c + '"/>'; } return s; }
    function fig() {
      var t = TONE[tone], id = D.stages[i].id, n = ['col', 'loc', 'spr', 'sys', 'nec'].indexOf(id), arm = 'M2 30C60 22 130 18 200 30C250 38 290 46 338 50V108C290 112 250 122 200 128C130 138 60 134 2 124Z', s;
      s = '<clipPath id="wdarm"><path d="' + arm + '"/></clipPath>' + P(arm, t.b, t.s, 2) + '<g clip-path="url(#wdarm)">';
      if (n === 1) s += P(blob(150, 76, 52, 36, 3, .08), t.red, '', 0, 'opacity=".75"');
      if (n === 2 || n === 3) s += P(blob(150, 76, 102, 62, 3, .1), t.red, '', 0, 'opacity=".78"') + P('M70 62C50 56 28 60 2 54M72 86C48 92 28 86 2 92', 'none', t.red, 6, 'opacity=".9"');
      if (n === 4) s += P(blob(146, 76, 120, 66, 3, .1), t.red, '', 0, 'opacity=".7"') + P(blob(150, 78, 74, 44, 7, .2), t.pur, '', 0, 'opacity=".92"') + E(98, 54, 13, 9, '#8a5a8a', 'stroke="#e9d5ec" stroke-width="1.500"') + E(206, 98, 15, 10, '#8a5a8a', 'stroke="#e9d5ec" stroke-width="1.500"') + dots('#fff', 26, 112, 54);
      s += '</g>' + P(blob(150, 76, 30, 20, 2), t.epi, t.s, 1.5) + P(blob(150, 76, 25, 16, 2), n === 4 ? '#5d5148' : n ? '#b9343c' : '#c93a43', '#8e2430', 1.2);
      if (n === 0) s += dots('#2f9e44', 9, 18, 10);
      if (n >= 1 && n < 4) s += P(blob(146, 74, 13, 8, 5), '#c9c36a');
      if (n === 2) s += P(blob(150, 76, 96, 58, 3, .1), 'none', t.ink, 2.5, 'stroke-dasharray="6 5" clip-path="url(#wdarm)"');
      if (n >= 3) s += '<g class="wd-vt">' + R(212, 2, 126, 26, 8, '#0b1626') + T(275, 20, n === 3 ? '102.6°F · HR 118' : 'HR 134 · BP 84/46') + '</g>';
      return svg(340, 142, s, 'Forearm wound: ' + D.stages[i].label);
    }
    function paint() {
      var x = D.stages[i];
      pressed($$('[data-i]', host), function (b) { return +b.dataset.i === i; }); pressed($$('[data-tone]', host), function (b) { return b.dataset.tone === tone; });
      $('.wd-f', host).innerHTML = fig();
      $('.wd-x', host).innerHTML = '<div class="wd-bx" style="' + sevVars(x.sev) + '">' + dl([['See', x.see], ['Do', x.act]]) + '</div>';
      $('.wd-dk', host).innerHTML = tone === 'light' ? '' : D.dark;
    }
    each(host, '[data-i]', function (b) { i = +b.dataset.i; paint(); }); each(host, '[data-tone]', function (b) { tone = b.dataset.tone; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) dressings */
  var DR = {
    film: '<rect x="6" y="10" width="48" height="32" rx="5" fill="#dff1fb" stroke="#1971c2" stroke-width="2"/><path d="M14 34 34 16M26 36 46 18" stroke="#fff" stroke-width="4"/>',
    colloid: '<rect x="6" y="10" width="48" height="32" rx="10" fill="#e3b577" stroke="#8a5a1c" stroke-width="2"/><rect x="15" y="17" width="30" height="18" rx="6" fill="#d19a50"/>',
    foam: '<rect x="4" y="8" width="52" height="36" rx="7" fill="#f8dcc6" stroke="#a9704a" stroke-width="2"/><rect x="15" y="16" width="30" height="20" rx="4" fill="#fff" stroke="#a9704a" stroke-width="1.500"/><path d="M20 22h.1M27 22h.1M34 22h.1M40 22h.1M20 30h.1M27 30h.1M34 30h.1M40 30h.1" stroke="#a9704a" stroke-width="3" stroke-linecap="round"/>',
    alginate: '<path d="M6 32c4-14 10-4 14-14s10 6 16-2 10 8 18 4c-2 12-6 18-16 18s-24 6-32-6z" fill="#fffdf2" stroke="#8b7d4b" stroke-width="2"/><path d="M14 32c8-8 14 4 20-6s10 2 14-2M18 37c8-4 14 0 22-6" fill="none" stroke="#c9ba83" stroke-width="2"/>',
    gel: '<path d="M22 8h16l4 28H18z" fill="#bfe3f7" stroke="#1971c2" stroke-width="2"/><rect x="25" y="3" width="10" height="6" fill="#1971c2"/><path d="M30 38c-6 8 6 8 0 0z" fill="#4dabf7" stroke="#1971c2" stroke-width="1.500"/><path d="M24 18h12M24 24h13" stroke="#fff" stroke-width="3"/>',
    silver: '<rect x="8" y="8" width="44" height="36" rx="4" fill="#c4ccd4" stroke="#495057" stroke-width="2"/><path d="M8 20h44M8 32h44M22 8v36M37 8v36" stroke="#868e96" stroke-width="1.500"/><text x="30" y="31" text-anchor="middle">Ag</text>',
    non: '<rect x="8" y="8" width="44" height="36" rx="4" fill="#fff" stroke="#0b7285" stroke-width="2"/><path d="M15 16h.1M25 16h.1M35 16h.1M45 16h.1M20 26h.1M30 26h.1M40 26h.1M15 36h.1M25 36h.1M35 36h.1M45 36h.1" stroke="#0b7285" stroke-width="5" stroke-linecap="round"/>',
    gauze: '<path d="M8 14 44 8l8 28-36 8z" fill="#fff" stroke="#6b7c8f" stroke-width="2"/><path d="M11 22l36-6M13 30l37-6M18 13l8 29M30 11l8 28" stroke="#b4c0cd" stroke-width="1.500"/>'
  };
  function dress(id) { return '<svg class="wd-dr" viewBox="0 0 60 52" aria-hidden="true">' + DR[id] + '</svg>'; }
  function drops(lo, hi) { var s = ''; for (var i = 0; i < 5; i++) s += '<i class="' + (i >= lo && i <= hi ? 'on' : '') + '">' + ['Dry', 'Moist', 'Damp', 'Wet', 'Very wet'][i] + '</i>'; return '<div class="wd-wet" aria-label="Fits this much fluid">' + s + '</div>'; }
  function Cab(host, data) {
    var D = data.wdcab, i = 0;
    card(host, D.title, '<div class="wd-cb">' + D.items.map(function (x, n) { return '<button type="button" data-i="' + n + '">' + dress(x.id) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="wd-x" aria-live="polite"></div>');
    function paint() { var x = D.items[i]; pressed($$('[data-i]', host), function (b) { return +b.dataset.i === i; }); $('.wd-x', host).innerHTML = '<p class="ngt-nm">' + esc(x.label) + '</p>' + drops(x.wet[0], x.wet[1]) + dl([['Use', x.use], ['Not', x.not], ['Know', x.know]]); }
    each(host, '[data-i]', function (b) { i = +b.dataset.i; paint(); }); paint();
  }
  function wpic(id) {
    var t = TONE[{ wet: 'medium', slough: 'dark', heel: 'medium', inf: 'light', joint: 'dark', deep: 'medium' }[id] || 'light'], b = R(1, 1, 158, 98, 12, t.b, t.s), c = [80, 50];
    function w(f, g) { return P(blob(80, 50, 42, 28, 2), t.epi, t.s, 1.5) + P(blob(80, 50, 36, 23, 2), f, g || '#8e2430', 1.5); }
    if (id === 'dry') return b + w('#a8494a') + P('M60 46l14 6l8 -8l14 10M66 60l12 -4l12 6', 'none', '#6e2529', 2);
    if (id === 'wet') return b + P(blob(80, 50, 58, 38, 5), t.wet, '', 0, 'opacity=".85"') + w('#c93a43') + [52, 80, 108].map(function (x, n) { return P('M' + x + ' ' + (64 + n % 2 * 8) + 'c-7 11 7 11 0 0z', '#f3e6a8', '#a58f2d', 1.5); }).join('');
    if (id === 'deep') return b + w('#c93a43') + P(blob(82, 52, 26, 15, 4), '#7d1c27') + P(blob(84, 54, 15, 8, 4), '#3d0a12');
    if (id === 'slough') return b + w('#ead27a', '#b99a35') + P('M58 44q12 8 24 0t20 2M60 56q14 6 40 0', 'none', '#fff3bd', 3) + P(blob(104, 58, 8, 6, 3), '#c93a43');
    if (id === 'bleed') return b + w('#c93a43') + P('M66 60v18M80 66v24M94 60v14', 'none', '#c1121f', 6) + P(blob(80, 48, 22, 12, 4), '#c1121f');
    if (id === 'inf') return b + P(blob(80, 50, 66, 44, 3), t.red, '', 0, 'opacity=".8"') + w('#b9343c') + P(blob(78, 48, 20, 11, 6), '#c9c36a', '#8f8a36', 1.5);
    if (id === 'tear') return b + P('M40 30L104 22L122 66L62 78Z', '#d9575a', '#8e2430', 1.5) + P('M40 30L104 22L96 44Q70 52 48 50Z', '#e8bd9b', '#a9704a', 2);
    if (id === 'joint') return R(1, 1, 158, 98, 12, '#eef3f8') + P('M4 26C50 18 84 20 98 34C108 48 112 70 110 99H66C66 78 60 66 44 62C30 58 14 60 4 60Z', t.b, t.s, 2) + P(blob(92, 42, 13, 10, 2), '#c93a43', '#5e1620', 1.5) + P('M118 22q18 12 14 34M126 60l6 -4l4 7', 'none', '#0b2545', 2.5);
    return R(1, 1, 158, 98, 12, '#eef3f8') + P('M36 2V46C24 62 26 86 46 88H128C148 88 150 72 136 68C110 62 92 48 88 2Z', t.b, t.s, 2) + P(blob(44, 68, 15, 15, 4), '#1d1312', '#000', 1.5) + P('M36 66l8 6l9 -7', 'none', '#5a4441', 2);
  }
  function Match(host, data) {
    var D = data.wdmatch, i, score, ord;
    card(host, D.title, '<div class="wd-mt"></div>');
    function paint(a) {
      var x = D.items[i], done = a != null, ok = done && x.opts[a].ok;
      $('.wd-mt', host).innerHTML = bar(i, D.items.length, done) + '<div class="wd-mc">' + svg(160, 100, wpic(x.pic), x.name) + '<p class="ngt-cue" tabindex="-1">' + x.cue + '</p></div><div class="wd-op">' + ord.map(function (n) { var o = x.opts[n]; return '<button type="button" class="ngt-o' + (done && o.ok ? ' yes' : n === a ? ' no' : '') + '" data-n="' + n + '"' + (done ? ' disabled' : '') + '>' + esc(o.t) + '</button>'; }).join('') + '</div><div aria-live="polite">' + (done ? verdict(ok ? 'normal' : 'critical', (ok ? '<b>Yes.</b> ' + x.opts[a].why : '<b>Not here.</b> ' + x.opts[a].why + '<br><b>Better:</b> ' + x.opts.filter(function (o) { return o.ok; })[0].why)) : '') + '</div>' + (done ? '<button type="button" class="btn ngt-go">' + (i < D.items.length - 1 ? 'Next' + icon('right') : 'See score' + icon('star')) + '</button>' : '');
      each(host, '[data-n]', function (b) { if (x.opts[+b.dataset.n].ok) score += 1; paint(+b.dataset.n); $('.ngt-go', host).focus({ preventScroll: true }); });
      each(host, '.ngt-go', function () { i += 1; if (i < D.items.length) { mix(); paint(); $('.ngt-cue', host).focus({ preventScroll: true }); } else end(); });
    }
    function mix() { ord = shuffle(D.items[i].opts.map(function (o, n) { return n; })); }
    function end() { $('.wd-mt', host).innerHTML = '<p class="ngt-nm" tabindex="-1">' + icon('star') + ' ' + score + ' of ' + D.items.length + '</p>' + verdict('normal', D.done) + '<button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Again</button>'; $('.ngt-nm', host).focus({ preventScroll: true }); each(host, '.ngt-ag', start); }
    function start() { i = 0; score = 0; mix(); paint(); }
    start();
  }

  /* ------------------------------------------------------------ 5) packing */
  function gz(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><rect x="-20" y="-11" width="40" height="22" rx="6" fill="#fff" stroke="#6b7c8f" stroke-width="2"/><path d="M-20 -3h40M-20 4h40M-8 -11v22M6 -11v22" stroke="#c3ced9" stroke-width="1.500"/></g>'; }
  function Pack(host, data) {
    var D = data.wdpack, C = D.count, a = 1, out = 0, msg = '';
    card(host, D.title, '<div class="wd-f a"></div>' + chips(D.amounts, 'a', 'n3') + '<div class="wd-x" aria-live="polite"></div>');
    var box = U.el('<div class="card wd-c2"><h3>' + esc(C.title) + '</h3><p class="ngt-cue">' + C.chart + '</p><div class="wd-f b"></div><div class="ngt-row wd-pb"></div><div class="wd-y" aria-live="polite"></div></div>');
    host.appendChild(box);
    var IN = [[[170, 92, 0]], [[136, 76, 12], [176, 84, -14], [208, 74, 10], [158, 58, -6], [192, 57, 9], [168, 92, 4], [222, 86, -8], [262, 86, 4]], [[128, 70, 70], [146, 78, 84], [166, 82, 90], [186, 82, 96], [206, 76, 104], [222, 66, 110], [140, 56, 80], [160, 60, 90], [182, 60, 94], [202, 56, 100], [258, 86, 0], [276, 87, 0], [170, 38, 0], [200, 36, 0]]];
    function fa() {
      pressed($$('[data-a]', host), function (b) { return +b.dataset.a === a; });
      $('.wd-f.a', host).innerHTML = svg(340, 156, cut('under', IN[a].map(function (g) { return gz(g[0], g[1], g[2]); }).join('') + (a === 2 ? P('M84 100l-22 8M170 116v22M262 112l18 14', 'none', '#0b2545', 3) + P('M70 99l-8 9l12 4M163 130l7 9l7 -9M276 116l5 11l-12 1', 'none', '#0b2545', 3) : '')), 'Packing: ' + D.amounts[a].label);
      $('.wd-x', host).innerHTML = verdict(D.amounts[a].sev, D.amounts[a].text);
    }
    function fb() {
      var all = out >= C.n;
      $('.wd-f.b', host).innerHTML = svg(340, 156, cut('under', (out < 1 ? gz(148, 66, 8) : '') + (out < 2 ? gz(192, 78, -10) : '') + (out < 3 ? '<g opacity="' + (out < 2 ? .55 : .8) + '">' + gz(268, 87, 0) + '</g>' : '')), (C.n - out) + ' pieces still inside');
      $('.wd-pb', host).innerHTML = '<span class="wd-n">Out: <b>' + out + '</b> of ' + C.n + '</span>' + (all ? '<button type="button" class="btn btn-ghost wd-ag">' + icon('refresh') + 'Again</button>' : '<button type="button" class="btn wd-pl">' + esc(out < 2 ? C.pull : C.look) + '</button><button type="button" class="btn btn-ghost wd-rp">' + esc(C.done) + '</button>');
      $('.wd-y', host).innerHTML = msg;
      each(host, '.wd-pl', function () { out += 1; msg = out >= C.n ? verdict('normal', C.good) : out === 2 ? verdict('moderate', C.found) : ''; fb(); });
      each(host, '.wd-rp', function () { msg = verdict('critical', C.early.replace('{n}', C.n - out)); fb(); });
      each(host, '.wd-ag', function () { out = 0; msg = ''; fb(); });
    }
    each(host, '[data-a]', function (b) { a = +b.dataset.a; fa(); }); fa(); fb();
  }

  /* ------------------------------------------------------------ 6) incision, day by day */
  function Days(host, data) {
    var D = data.wddays, day = 0, mode = 0, tone = 'light';
    card(host, D.title, '<div class="wd-top">' + tones(tone) + '</div><div class="wd-f"></div><label class="ngt-sl"><span>Day after surgery <b></b></span><input type="range" class="rng-neu" min="0" max="21" step="1" value="0"></label>' + chips(D.modes.map(function (m) { return { label: m }; }), 'm', 'n2') + '<div class="wd-x" aria-live="polite"></div><p class="fine">' + D.note + '</p>');
    function band() { return D.bands.filter(function (b) { return day <= b.to; })[0]; }
    function fig() {
      var t = TONE[tone], b = D.bands.indexOf(band()), bad = mode === 1, s = R(1, 1, 338, 148, 14, t.b, t.s), y = 72, k, op;
      op = bad ? [.15, .7, .2, .15][b] : day <= 1 ? .3 : day <= 4 ? .42 : Math.max(0, .42 - (day - 4) * .06);
      s += '<rect x="' + (bad && b === 1 ? 20 : 34) + '" y="' + (bad && b === 1 ? 28 : 56) + '" width="' + (bad && b === 1 ? 300 : 272) + '" height="' + (bad && b === 1 ? 88 : 32) + '" rx="30" fill="' + t.red + '" opacity="' + op.toFixed(2) + '"/>';
      if (!bad && day >= 5 && day <= 9) s += '<rect x="36" y="62" width="268" height="20" rx="10" fill="#fff" opacity=".22"/>' + P('M40 60H300M40 84H300', 'none', t.s, 1.5, 'stroke-dasharray="4 4"');
      s += P('M40 ' + y + 'H300', 'none', day > 12 && !bad ? t.epi : '#8e2430', day > 12 && !bad ? 5 : 3.5);
      if (bad && b === 2) s += P('M130 72Q170 44 214 72Q170 104 130 72Z', '#c93a43', '#8e2430', 2) + P('M150 90q-6 24 4 40M178 92q8 18 0 44M196 86q10 18 6 34', 'none', '#e58a80', 7);
      if (bad && b === 1) s += P(blob(232, 74, 14, 8, 3), '#c9c36a', '#8f8a36', 1.5) + P('M232 82v16', 'none', '#c9c36a', 5);
      if (bad && b === 3) s += P('M190 72Q214 58 240 72Q214 88 190 72Z', '#c93a43', '#8e2430', 2);
      for (k = 0; k < 9; k++) { var x = 54 + k * 29, gone = day >= 14 || (day >= 10 && k % 2); if (bad && b === 2 && k > 2 && k < 6) continue; if (!gone) s += P('M' + x + ' 82V62H' + (x + 11) + 'V82', 'none', '#495057', 3.2); else if (day < 18) s += R(x + 1, 54, 9, 36, 2, 'rgba(255,255,255,.88)', '#adb5bd'); }
      if (bad && b === 0) s += R(28, 34, 284, 78, 10, 'rgba(255,255,255,.93)', '#9fb0c3') + P(blob(170, 73, 96, 30, 4), '#c81e2b', '#8d1019', 2) + P(blob(170, 73, 110, 36, 4), 'none', '#0b2545', 2, 'stroke-dasharray="6 5"');
      else if (day <= 1) s += R(28, 34, 284, 78, 10, 'rgba(255,255,255,.72)', '#9fb0c3') + P(blob(170, 73, 34, 8, 4), '#d9726f', '', 0, 'opacity=".8"');
      return svg(340, 150, s, 'Incision on day ' + day);
    }
    function paint() {
      var b = band(); $('.ngt-sl b', host).textContent = day; pressed($$('[data-m]', host), function (x) { return +x.dataset.m === mode; }); pressed($$('[data-tone]', host), function (x) { return x.dataset.tone === tone; });
      $('.wd-f', host).innerHTML = fig(); $('.wd-x', host).innerHTML = verdict(mode ? 'critical' : 'normal', '<b>' + esc(b.label) + '.</b> ' + (mode ? b.bad : b.ok));
    }
    $('input', host).addEventListener('input', function () { day = +this.value; paint(); });
    each(host, '[data-m]', function (b) { mode = +b.dataset.m; paint(); }); each(host, '[data-tone]', function (b) { tone = b.dataset.tone; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 7) evisceration simulator */
  var EVIS = { right: ['call', 'pos', 'cover', 'npo', 'vit', 'or'], wrong: ['push', 'dry', 'sit', 'leave', 'sip'] };
  function Evis(host, data) {
    var D = data.wdevis, did, bad, msg, ord;
    card(host, D.title, '<p class="ngt-cue">' + D.who + '</p><div class="wd-f"></div><div class="wd-x" aria-live="polite"></div><div class="wd-ac"></div>');
    function has(k) { return did.indexOf(k) >= 0; }
    function fig() {
      var pos = has('pos'), a = pos ? -12 : -40, s = P('M20 150H320', 'none', '#6c7a89', 6) + P('M36 150v18M304 150v18', 'none', '#6c7a89', 5) + R(24, 130, 292, 18, 6, '#c5d5e6', '#90a4b8');
      s += pos ? P('M196 122L238 82L270 124', 'none', '#e3b690', 20) + P('M270 124h14', 'none', '#e3b690', 11) + P('M212 130Q238 96 262 130Z', '#fff', '#adb5bd', 2) : P('M196 122H296', 'none', '#e3b690', 20) + P('M296 122v-14', 'none', '#e3b690', 11);
      s += '<g transform="rotate(' + (-a) + ' 192 122)">' + R(64, 128, 128, 10, 5, '#a9bdd2') + '<rect x="96" y="100" width="100" height="30" rx="14" fill="#8fb9dd" stroke="#5d8db8" stroke-width="2"/><rect x="140" y="98" width="52" height="16" rx="8" fill="#e3b690"/><circle cx="78" cy="112" r="17" fill="#e3b690" stroke="#a9764e" stroke-width="1.500"/><path d="M62 110c0-14 12-18 22-14" fill="none" stroke="#4a3728" stroke-width="7" stroke-linecap="round"/>' +
        P('M150 98c-4-12 10-14 12-6c2-12 16-10 14 0c8-6 14 4 6 8z', '#f29b93', '#b4544f', 2) + P('M156 96c4-6 8 2 12-3s6 2 10-1', 'none', '#b4544f', 1.6) +
        (has('cover') ? P('M138 101c0-26 52-28 56 0z', 'rgba(219,238,252,.94)', '#1971c2', 2.5) + P('M154 90c-3 5 3 5 0 0zM166 84c-3 5 3 5 0 0zM178 90c-3 5 3 5 0 0z', '#4dabf7', '#1971c2', 1) : '') + '</g>';
      if (has('call')) s += '<g transform="translate(292 34)"><circle r="19" fill="#2b8a3e"/><path d="M-7 -7c0 8 6 14 14 14l2-5-5-3-2 2c-3-1-4-3-5-5l2-2-3-5z" fill="#fff"/></g>';
      if (has('npo')) s += '<g transform="translate(244 34)"><circle r="18" fill="#fff" stroke="#c92a2a" stroke-width="3.500"/><path d="M-6 -8h12l-2 16h-8z" fill="#a5d8ff" stroke="#0b2545" stroke-width="1.500"/><path d="M-12 -12L12 12" stroke="#c92a2a" stroke-width="3.500"/></g>';
      if (has('or')) s += '<g transform="translate(196 34)"><rect x="-19" y="-17" width="38" height="34" rx="8" fill="#0b2545"/><text class="wd-w" y="6" text-anchor="middle">OR</text></g>';
      return svg(340, 172, s, 'Patient in bed, bowel outside the belly' + (has('cover') ? ', covered with a wet sterile dressing' : ''));
    }
    function paint(focus) {
      var end = did.length === EVIS.right.length;
      $('.wd-f', host).innerHTML = fig() + '<div class="wd-vs">' + (has('vit') ? '<span>HR <b>112</b></span><span>BP <b>104/62</b></span><span>SpO₂ <b>95%</b></span>' : '<span>HR <b>?</b></span><span>BP <b>?</b></span><span>SpO₂ <b>?</b></span>') + '<span class="wd-ct"><b>' + did.length + '</b> of ' + EVIS.right.length + '</span></div>';
      $('.wd-x', host).innerHTML = msg + (end ? verdict('normal', D.done) + '<p class="fine">' + (bad ? bad + ' unsafe or early tap' + (bad > 1 ? 's' : '') + '.' : 'No wrong taps.') + '</p><button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Again</button>' : '');
      $('.wd-ac', host).innerHTML = end ? '' : ord.map(function (x) { var d = has(x.id); return '<button type="button" class="ngt-o' + (d ? ' yes' : '') + '" data-k="' + x.id + '"' + (d ? ' disabled' : '') + '>' + icon(d ? 'check' : x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('');
      each(host, '[data-k]', function (b) {
        var k = b.dataset.k, w = D.no[k] || (!has('call') && k !== 'call' ? D.first : '');
        if (w) { bad += 1; msg = verdict('critical', w); } else { did.push(k); msg = verdict('normal', D.ok[k]); }
        paint(k);
      });
      each(host, '.ngt-ag', start);
      if (focus) { var f = $('[data-k="' + focus + '"]:not(:disabled)', host) || $('[data-k]:not(:disabled)', host) || $('.ngt-ag', host); if (f) f.focus({ preventScroll: true }); }
    }
    function start() { did = []; bad = 0; msg = ''; ord = shuffle(D.acts); paint(); }
    start();
  }

  /* ------------------------------------------------------------ 8) wound vac */
  var LK = { fold: [66, 66], smooth: [120, 44], tube: [186, 40], hair: [262, 66] };
  function Vac(host, data) {
    var D = data.wdvac, tried, msg, n = D.leaks.filter(function (x) { return x.leak; }).length;
    card(host, D.title, '<ol class="wd-how">' + D.how.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ol><p class="ngt-q">' + esc(D.seal) + '</p><div class="wd-f"></div><div class="wd-x" aria-live="polite"></div><button type="button" class="btn btn-ghost btn-sm wd-ag">' + icon('refresh') + 'Reset</button><p class="fine">' + D.note + '</p>');
    var off = U.el('<div class="card wd-c2"><h3>' + esc(D.off.title) + '</h3><label class="ngt-sl"><span>Hours off today <b></b></span><input type="range" class="rng-neu" min="0" max="6" step="0.5" value="0"></label><div class="wd-ob" aria-hidden="true"><i></i><i></i><em></em></div><div class="wd-ol" aria-hidden="true"><span>0</span><span>2 h</span><span>6 h</span></div><div class="wd-z" aria-live="polite"></div></div>');
    host.appendChild(off);
    function fig() {
      var fixed = D.leaks.filter(function (x) { return x.leak && tried[x.id]; }).length, ok = fixed === n, mm = [50, 75, 100, 125][fixed + 3 - n], f = ok ? 58 : 58 - (n - fixed) * 5, s;
      s = R(1, 58, 288, 110, 10, '#f6d56f', '#b9983a') + R(2, 74, 286, 16, 0, '#ee9f97') + R(1, 58, 288, 18, 6, TONE.light.b, TONE.light.s) + P('M88 58C94 112 112 136 146 136C180 136 198 112 204 58Z', '#c93a43', '#8e2430', 2) +
        P('M92 ' + f + 'C98 108 116 130 146 130C176 130 194 108 200 ' + f + 'Z', '#3b4148', '#15191d', 2);
      for (var i = 0; i < 26; i++) { var a = i * 2.4, r = Math.sqrt((i + 1) / 27); s += '<circle cx="' + (146 + 40 * r * Math.cos(a)).toFixed(1) + '" cy="' + (92 + 28 * r * Math.sin(a)).toFixed(1) + '" r="3" fill="#7b868f"/>'; }
      s += P('M40 58Q66 57 92 ' + (f - 2) + 'H200Q226 57 252 58', 'none', '#4dabf7', 5) + P('M166 ' + (f - 4) + 'h34v-10h-34z', '#d0ebff', '#1971c2', 2) + P('M184 ' + (f - 14) + 'C184 14 240 14 272 22C300 28 306 40 306 58', 'none', '#7fa9c9', 8) + (ok ? P('M184 ' + (f - 14) + 'C184 14 240 14 272 22C300 28 306 40 306 58', 'none', '#e58f86', 3.5, 'class="wd-flow"') : '');
      s += R(292, 58, 46, 100, 8, '#e9eef4', '#495057') + R(298, 64, 34, 24, 4, ok ? '#0b3b1c' : '#5c0f14') + '<text class="wd-w sm" x="315" y="81" text-anchor="middle">−' + mm + '</text>' + R(299, 96, 32, 54, 4, '#fff', '#868e96') + R(300, ok ? 124 : 136, 30, ok ? 25 : 13, 2, '#e8a79b');
      s += T(146, 158, 'foam fills the wound');
      D.leaks.forEach(function (x, i) { var q = LK[x.id], d = tried[x.id]; s += '<g class="wd-pin leak' + (d ? ' done' : '') + '" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(x.label) + '"><circle class="wd-hit" cx="' + q[0] + '" cy="' + (q[1] - 12) + '" r="24"/>' + (d && x.leak ? '<rect x="' + (q[0] - 20) + '" y="' + (q[1] - 18) + '" width="40" height="14" rx="4" fill="#d0ebff" stroke="#1971c2" stroke-width="2"/>' : x.id === 'hair' ? P('M240 58c-3 -10 2 -14 -2 -22M248 58c2 -10 -3 -14 1 -24M276 58c-3 -8 3 -12 0 -20', 'none', '#3b2a1e', 2.2) : x.id === 'fold' ? P('M34 58q8 14 16 0q-2 -8 -8 -8', 'none', '#7a4a2a', 3) : x.id === 'tube' ? P('M206 48l12 -12M206 40l10 -10', 'none', '#c92a2a', 2.5) : '') + '<circle cx="' + q[0] + '" cy="' + (q[1] - 12) + '" r="12"/>' + (d ? P('M' + (q[0] - 5) + ' ' + (q[1] - 12) + 'l4 4l7 -8', 'none', '#fff', 3) : T(q[0], q[1] - 7, i + 1)) + '</g>'; });
      return svg(340, 170, s, 'Wound vac, reading minus ' + mm + ' mmHg');
    }
    function paint() {
      var fixed = D.leaks.filter(function (x) { return x.leak && tried[x.id]; }).length;
      $('.wd-f', host).innerHTML = fig(); $('.wd-x', host).innerHTML = msg + (fixed === n ? verdict('normal', D.done) : '');
      $$('.wd-pin', host).forEach(function (g) { function go() { var x = D.leaks[+g.dataset.i]; tried[x.id] = 1; msg = verdict(x.leak ? 'moderate' : 'info', x.text); paint(); } g.addEventListener('click', go); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
    }
    function start() { tried = {}; msg = ''; paint(); }
    each(host, '.wd-ag', start);
    var r = $('input', off); function po() { var h = +r.value; $('.ngt-sl b', off).textContent = h + ' h'; $('.wd-ob em', off).style.left = (h / 6 * 100) + '%'; $('.wd-z', off).innerHTML = verdict(h > 2 ? 'critical' : h ? 'moderate' : 'normal', h > 2 ? D.off.texts.late : h ? D.off.texts.ok : D.off.texts.zero); }
    r.addEventListener('input', po); po(); start();
  }

  /* ------------------------------------------------------------ 9) drains */
  function dfig(id) {
    var skin = P('M0 0H92C78 50 84 110 96 170H0Z', TONE.light.b, TONE.light.s, 2) + P('M14 46q34 -8 62 4', 'none', '#8e2430', 3) + P('M22 40v12M36 37v12M50 37v12M64 40v12', 'none', '#495057', 2.5), hole = E(82, 92, 6, 8, '#8e2430'), tube = function (d, c, w) { return P(d, 'none', '#6b7c8f', (w || 7) + 3) + P(d, 'none', c || '#f3c9c2', w || 7); };
    if (id === 'jp') return skin + hole + tube('M82 92C140 84 150 40 196 40C224 40 226 62 226 74') + P('M210 74h32v10h-32z', '#ced4da', '#495057', 2) + P('M206 86C216 84 236 84 246 86C258 92 256 100 246 108C238 116 238 124 246 132C256 140 252 154 226 154C200 154 196 140 206 132C214 124 214 116 206 108C196 100 194 92 206 86Z', '#f4f8fb', '#495057', 2.5) + P('M203 137C200 148 210 152 226 152C242 152 252 148 249 137Z', '#e6857c') + P('M184 120h18M194 113l9 7l-9 7M268 120h-18M258 113l-9 7l9 7', 'none', '#1864ab', 3) + P('M242 78l20 -10', 'none', '#495057', 5) + T(304, 108, 'flat =') + T(304, 124, 'suction');
    if (id === 'hemo') return skin + hole + tube('M82 92C130 92 140 70 176 70') + '<rect x="176" y="50" width="120" height="16" rx="6" fill="#ced4da" stroke="#495057" stroke-width="2"/><rect x="176" y="126" width="120" height="16" rx="6" fill="#ced4da" stroke="#495057" stroke-width="2"/>' + P('M184 66H288V126H184Z', '#f4f8fb', '#868e96', 2) + P('M185 104H287V125H185Z', '#e6857c') + [198, 217, 236, 255, 274].map(function (x) { return P('M' + x + ' 67c9 7 -9 13 0 20s-9 13 0 20s-9 11 0 18', 'none', '#495057', 2.5); }).join('') + P('M284 50v-12', 'none', '#495057', 6) + T(236, 162, 'springs pull when pressed');
    if (id === 'pen') return skin + hole + P('M80 86C110 82 132 96 158 90L162 106C134 112 108 100 82 100Z', '#f6dfa4', '#a98a35', 2) + P('M116 80v30', 'none', '#495057', 3) + '<circle cx="116" cy="78" r="4" fill="none" stroke="#495057" stroke-width="2.500"/>' + R(150, 62, 96, 74, 8, '#fff', '#9fb0c3') + P(blob(186, 102, 26, 20, 4), '#eaa59c') + P('M150 86h96M150 112h96M182 62v74M214 62v74', 'none', '#dbe3ec', 1.5) + T(290, 94, 'no') + T(290, 110, 'suction');
    if (id === 'chest') return skin + hole + tube('M82 92C130 92 130 130 178 130C214 130 206 40 226 40', '#e6857c', 9) + '<rect x="214" y="44" width="104" height="116" rx="8" fill="#f4f8fb" stroke="#495057" stroke-width="2.500"/>' + P('M246 48V156M282 48V156', 'none', '#868e96', 2) + R(216, 112, 29, 44, 3, '#e6857c') + R(248, 126, 33, 30, 2, '#a5d8ff') + R(284, 96, 32, 60, 2, '#a5d8ff') + '<circle cx="258" cy="134" r="3" fill="#fff"/><circle cx="268" cy="142" r="3" fill="#fff"/>';
    return P('M20 8C80 -4 170 6 176 40C172 64 100 74 40 58C16 50 6 20 20 8Z', '#b0604f', '#7a3528', 2) + P('M108 52V162', 'none', '#6d8f3a', 16) + P('M108 52V162', 'none', '#c4d67a', 10) + P('M104 84V126', 'none', '#fff', 6) + P('M106 104H210C232 104 236 112 236 122', 'none', '#6b7c8f', 9) + P('M106 104H210C232 104 236 112 236 122', 'none', '#ffd43b', 5.5) + P('M170 60V168', 'none', TONE.light.s, 9) + P('M170 60V168', 'none', TONE.light.b, 6) + P('M214 122h44v26q0 18 -22 18t-22 -18z', '#f4f8fb', '#495057', 2.5) + P('M216 142h40v8q0 14 -20 14t-20 -14z', '#93a32e') + T(98, 34, 'liver', '', 'wd-w') + T(298, 84, 'bag below', 'middle') + T(298, 100, 'the hole', 'middle') + T(152, 158, 'skin', 'end');
  }
  function Drain(host, data) {
    var D = data.wddrain, i = 0;
    card(host, '', chips(D.items, 'i', 'n5') + '<div class="wd-f"></div><div class="wd-x" aria-live="polite"></div>');
    function paint() { var x = D.items[i]; pressed($$('[data-i]', host), function (b) { return +b.dataset.i === i; }); $('.wd-f', host).innerHTML = svg(340, 170, dfig(x.id), x.label, 'wd-dn'); $('.wd-x', host).innerHTML = dl([['Pull', x.pull], ['Empty', x.empty], ['Watch', x.watch]]); }
    each(host, '[data-i]', function (b) { i = +b.dataset.i; paint(); }); paint();
  }
  function Trend(host, data) {
    var D = data.wdtrend, i = 0;
    card(host, D.title, chips(D.items, 'i', 'n4') + '<div class="wd-f"></div><div class="wd-x" aria-live="polite"></div>');
    function paint() {
      var x = D.items[i], mx = Math.max.apply(null, x.bars) * 1.12, n = x.bars.length, w = 300 / n, s = P('M20 140H330', 'none', '#868e96', 2);
      x.bars.forEach(function (v, k) { var h = v / mx * 108, cx = 20 + w * (k + .5); s += (v ? R(cx - w * .32, 140 - h, w * .64, h, 5, x.color[k], '#0b2545') : P('M' + (cx - w * .3) + ' 137h' + (w * .6), 'none', '#c92a2a', 5)) + T(cx, 132 - h, v) + T(cx, 158, x.names[k], '', 'wd-sm'); });
      if (x.line) { var y = 140 - x.line / mx * 108; s += P('M20 ' + y + 'H330', 'none', '#c92a2a', 2, 'stroke-dasharray="7 5"') + P('M232 18h28', 'none', '#c92a2a', 2, 'stroke-dasharray="7 5"') + T(330, 22, x.line + ' ' + D.unit + ' a day', 'end', 'wd-sm rd'); }
      pressed($$('[data-i]', host), function (b) { return +b.dataset.i === i; });
      $('.wd-f', host).innerHTML = svg(340, 164, s, x.label + ': ' + x.bars.join(', ') + ' ' + D.unit, 'wd-tr'); $('.wd-x', host).innerHTML = verdict(x.sev, x.text);
    }
    each(host, '[data-i]', function (b) { i = +b.dataset.i; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 10) healing blockers */
  function Block(host, data) {
    var D = data.wdblock, on = {}, cur = -1, N = D.items.length;
    card(host, D.title, '<div class="wd-bk"><div class="wd-f"></div><div class="wd-x" aria-live="polite"></div></div><div class="wd-bb">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>');
    function paint() {
      var n = Object.keys(on).length, k = 1 - n / N * .72;
      $('.wd-f', host).innerHTML = svg(160, 100, R(1, 1, 158, 98, 12, TONE.medium.b, TONE.medium.s) + P(blob(80, 50, 60, 38, 2), TONE.medium.epi, '', 0, 'opacity="' + (n / N * .8).toFixed(2) + '"') + P(blob(80, 50, 58 * k, 36 * k, 2), hexmix('#7a3a3a', '#d8434c', n / N), '#6e1d26', 2) + (n < 3 ? P(blob(76, 48, 22 * k, 11 * k, 5), '#d8c268') : ''), 'Wound, ' + n + ' of ' + N + ' blockers handled') + '<p class="wd-n"><b>' + n + '</b> of ' + N + '</p>';
      $$('[data-i]', host).forEach(function (b) { b.className = on[b.dataset.i] ? 'yes' : ''; b.setAttribute('aria-pressed', String(+b.dataset.i === cur)); });
      var x = D.items[cur]; $('.wd-x', host).innerHTML = x ? '<p class="ngt-nm">' + esc(x.label) + '</p>' + dl([['Why', x.why], ['You', x.act]]) + (n === N ? '<p class="wd-dn2">' + D.done + '</p>' : '') : '<p>' + D.start + '</p>';
    }
    each(host, '[data-i]', function (b) { cur = +b.dataset.i; on[cur] = 1; paint(); }); paint();
  }
  function Card(host, data) { var D = data.wdcard; card(host, '', '<h3>' + icon(D.icon) + ' ' + esc(D.title) + '</h3>' + dl(D.rows) + '<p class="fine">' + D.foot + '</p>'); }

  [['wdread', Read], ['wdmeasure', Measure], ['wdinf', Inf], ['wdcab', Cab], ['wdmatch', Match], ['wdpack', Pack], ['wddays', Days], ['wdevis', Evis], ['wdvac', Vac], ['wddrain', Drain], ['wdtrend', Trend], ['wdblock', Block], ['wdcard', Card]].forEach(function (x) { S.register(x[0], x[1], x[0]); });
  window.WoundUI = { L: L, W: W, D: DP, POCKET: POCKET, chordV: chordV, chordH: chordH, depthAt: depthAt, EVIS: EVIS };
})();
