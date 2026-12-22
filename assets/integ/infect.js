/*!
 * InfectUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/integumentary/cellulitis.html,
 * necrotizing-fasciitis.html and wounds.html. Pure vanilla JS, no dependencies, offline, no sound. All drawings are original, simple, non-graphic.
 * Load after shock.js, lesson.js, assets/gi/bowel.js (shared bw- classes) and assets/renal/renal.js (rnpick), before the page data file;
 * css: bowel.css, renal.css, then infect.css. A component whose data key is missing is skipped. Any component can be used twice with 'name@key'.
 * TEXT: fields marked (html) may use <b>, <a>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   ifdepth  { start (id), items:[{id:'imp'|'ery'|'cel'|'abs'|'fas', label, sub, sev, rows:[[icon, key, text (html), 'do'|'nv'?]]}] (top to bottom), note? (html) }
 *            cut-away of the skin: tap a layer; skin tone switch
 *   ifedge   { start (mode id), modes:[{id, label, sev, max (h), step (h), startH, r:[[h, size]] (1 = the pen line), temp:[[h, F]], pain:[[h, 0-10]], dusky? (h),
 *              say:[{to (h), sev, text (html)}]}], note? (html) }   leg + pen line + hours slider
 *   ifgame   { kinds:[{id, label, icon}], cases:[{pic:'cel'|'both'|'dvt'|'tape'|'toe'|'vein'|'nec', tone, who, clue (html), a, name, why (html), act (html), no (html)}], end (html) }
 *   ifunder  { start (h), max, step, stages:[{h, sev, label, text (html), hr, bp, pain}], signs:[{h, label, late?}], note? (html) }   surface looks mild, fascia dies below
 *   ifheal   { start (index), steps:[label], phases:[{from (step index), label, job, sev, text (html), stops:[[icon, what, text (html)]]}], note? (html) }
 *   ifdoors  { start (id), doors:[{id, label, icon, art?:'ssi'|'spread', items:[{id, label, sev, rows? (as above), html? (html)}]}], note? (html) }
 *   iftriage { who:[{id, name, clue (html), hr, bp, icon, after:[ids first], early (html), why (html)}] (shown in this order), done (html) }
 *
 * PUBLIC: window.InfectUI = { interp }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('InfectUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    iftoe: '<path d="M5 3v9c-2 3-2 7 1 8h12c3 0 3-4 0-5-4-1-6-4-6-8V3"/><path d="M15 20v-3M18 20v-2"/>',
    ifup: '<path d="M3 20h18M4 16l12-6 4 2M12 7V2M9 5l3-3 3 3"/>',
    ifpus: '<path d="M3 17c4 0 4-9 9-9s5 9 9 9"/><circle cx="12" cy="13" r="2"/><path d="M12 5V2"/>',
    ifbite: '<path d="M3 5c3 6 15 6 18 0M3 19c3-6 15-6 18 0M8 8.5l1 3 1.5-2.5M14 9l1.5 2.5 1-3M8 15.5l1-3 1.5 2.5M14 15l1.5-2.5 1 3"/>',
    ifbone: '<path d="M3 8c1-2 3-2 4 0l4 3M3 8c-1 2 1 3 2 3l4 3M21 16c-1 2-3 2-4 0l-4-3M21 16c1-2-1-3-2-3l-4-3M12 5l-1 3M13 19l1-3"/>',
    ifknife: '<path d="M12 2v9M9 11h6M12 11v4M3 15c5 0 6 5 9 5s4-5 9-5"/>',
    iffish: '<path d="M3 12c4-6 11-6 15 0-4 6-11 6-15 0zM18 12l3-4v8zM8 11h.01"/>',
    ifshield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
    ifglove: '<path d="M7 21v-7L4 10a1.5 1.5 0 0 1 2.5-1.5L8 10V4.5a1.5 1.5 0 0 1 3 0V3.5a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0V14l-1 7z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function P(d, f, st, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + ' ' + (x || '') + '/>'; }
  function E(x, y, rx, ry, f, q) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + (q || '') + '/>'; }
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="bw-t ' + (c || '') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function svg(w, h, lbl, s) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function row(r) { return '<div class="bw-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="bw-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function fine(t) { return t ? '<p class="bw-fine">' + t + '</p>' : ''; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function interp(p, x) { if (x <= p[0][0]) return p[0][1]; for (var i = 1; i < p.length; i++) if (x <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return p[p.length - 1][1]; }
  function seeded(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }
  // smooth irregular closed shape, always the same for one seed
  function blob(cx, cy, rx, ry, seed, rough) {
    var n = 12, p = [], i, d, e;
    for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2, r = 1 + (rough == null ? 0.1 : rough) * Math.sin(seed * 7.3 + i * 2.7 + Math.sin(i * seed)); p.push([cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)]); }
    function m(q, w) { return [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2]; }
    e = m(p[n - 1], p[0]); d = 'M' + e[0].toFixed(1) + ' ' + e[1].toFixed(1);
    for (i = 0; i < n; i++) { e = m(p[i], p[(i + 1) % n]); d += 'Q' + p[i][0].toFixed(1) + ' ' + p[i][1].toFixed(1) + ' ' + e[0].toFixed(1) + ' ' + e[1].toFixed(1); }
    return d + 'Z';
  }

  /* ------------------------------------------------------------ skin tones */
  var TONE = {
    light: { b: '#f3d2b6', s: '#a9764f', red: '#dc4b48', dusk: '#7b4a78', pen: '#1c2f8a' },
    medium: { b: '#bd8a60', s: '#74492a', red: '#93302f', dusk: '#4b2148', pen: '#14205e' },
    dark: { b: '#704a35', s: '#3a2115', red: '#3f1420', dusk: '#1f0d1f', pen: '#ffffff' }
  }, TN = [['light', 'Light'], ['medium', 'Medium'], ['dark', 'Dark']];
  function toneBar(cur) { return '<div class="if-tone" role="group" aria-label="Skin tone"><span>Skin tone</span>' + TN.map(function (t) { return '<button type="button" data-tone="' + t[0] + '" aria-label="' + t[1] + ' skin" aria-pressed="' + (t[0] === cur) + '"><i style="background:' + TONE[t[0]].b + '"></i></button>'; }).join('') + '</div>'; }
  function onTone(host, cb) { $$('.if-tone button', host).forEach(function (b) { b.addEventListener('click', function () { pressed($$('.if-tone button', host), function (x) { return x === b; }); cb(b.dataset.tone); }); }); }
  function glow(id, c, a) { return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + a + '"/><stop offset=".62" stop-color="' + c + '" stop-opacity="' + a * 0.85 + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }

  /* ------------------------------------------------------------ the skin block (cut-away) */
  var LAY = [['Top skin', 67, 'imp'], ['Upper deep skin', 87, 'ery'], ['Fat', 140, 'cel'], ['Fascia', 180, 'fas'], ['Muscle', 211, '']];
  function block(tone, under, over, labels) {
    var t = TONE[tone], s = '', i;
    s += P('M0 60L34 10H306L340 60Z', t.b, t.s, 1.5);
    s += '<rect x="0" y="60" width="340" height="14" fill="' + t.b + '"/><rect x="0" y="74" width="340" height="44" fill="#f6c0b2"/><rect x="0" y="118" width="340" height="56" fill="#fbe39b"/><rect x="0" y="174" width="340" height="12" fill="#f7f7f2"/><rect x="0" y="186" width="340" height="44" fill="#b8453f"/>';
    for (i = 0; i < 30; i++) s += '<circle cx="' + (8 + (i % 15) * 23.5 + (i > 14 ? 11 : 0)) + '" cy="' + (i > 14 ? 159 : 133) + '" r="12.5" fill="#ffeeb8" stroke="#e8c765" stroke-width="1.3"/>';
    for (i = 0; i < 6; i++) s += P('M0 ' + (192 + i * 7) + 'Q85 ' + (189 + i * 7) + ' 170 ' + (192 + i * 7) + 'T340 ' + (192 + i * 7), null, '#96302c', 1.4, 'opacity=".6"');
    s += P('M0 74q11 7 22 0' + 't22 0'.repeat(15), null, '#d38f7e', 2);
    // a hair and a small vessel
    s += P('M286 108C290 90 286 70 292 34', null, '#5a4030', 2.4) + E(286, 108, 5, 7, '#d98f7e') + P('M236 230V150C236 120 262 124 262 92', null, '#c0353a', 3, 'opacity=".55"');
    s += under;
    s += '<path d="M0 60H340M0 174H340M0 186H340" stroke="#8a6a50" stroke-width="1.2" opacity=".7"/>' + over;
    if (labels) s += [['Top skin', 71], ['Deep skin', 98], ['Fat', 150], ['Fascia', 184.5], ['Muscle', 212]].map(function (q) { return T(5, q[1], q[0], 'ha', 'start'); }).join('');
    return s;
  }
  function depthSVG(k, tone) {
    var t = TONE[tone], u = '', o = '', g = uid('g'), c = uid('c'), h = uid('h');
    var defs = '<defs>' + glow(g, t.red, 0.95) + glow(h, '#c92a2a', 0.85) + '<clipPath id="' + c + '"><path d="M0 60L34 10H306L340 60Z"/></clipPath></defs>';
    if (k === 'imp') {
      u += '<rect x="150" y="60" width="78" height="14" fill="#e0a030"/>';
      o += [[168, 40, 15, 7], [196, 30, 11, 5], [206, 47, 14, 6], [150, 28, 8, 4]].map(function (q, i) { return P(blob(q[0], q[1], q[2] + 3, q[3] + 2, i + 1), t.red, null, 0, 'opacity=".6"') + P(blob(q[0], q[1], q[2], q[3], i + 2, 0.2), '#e9b13c', '#a8741a', 1.4); }).join('');
    }
    if (k === 'ery') {
      u += '<rect x="112" y="60" width="150" height="38" fill="#d6332f" opacity=".85"/><path d="M112 60q6 -7 18 -7H244q12 0 18 7Z" fill="' + t.red + '"/>';
      o += P(blob(188, 34, 72, 17, 3, 0.06), t.red, t.s, 2.5) + P(blob(188, 31, 62, 12, 3, 0.06), t.red, 'rgba(255,255,255,.35)', 1.5);
    }
    if (k === 'cel') { u += E(186, 124, 118, 54, 'url(#' + h + ')'); o += E(186, 36, 112, 27, 'url(#' + g + ')', 'clip-path="url(#' + c + ')"'); }
    if (k === 'abs') {
      u += E(186, 118, 72, 52, 'url(#' + h + ')') + P(blob(186, 118, 44, 32, 4, 0.06), '#e9e08a', '#a5312d', 4) + P('M186 88V66', null, '#e9e08a', 7);
      o += E(186, 37, 52, 19, 'url(#' + g + ')', 'clip-path="url(#' + c + ')"') + P('M156 44C160 22 212 22 216 44Z', t.red) + E(186, 31, 9, 5, '#f2ea9d', 'stroke="#a5853a" stroke-width="1.2"');
    }
    if (k === 'fas') {
      u += '<rect x="58" y="160" width="272" height="30" fill="#4b2148" opacity=".45"/><rect x="66" y="174" width="256" height="12" fill="#2b1029"/>' + P('M186 170V78', null, '#4b2148', 5, 'opacity=".55" stroke-dasharray="3 9"');
      o += E(186, 38, 60, 18, 'url(#' + g + ')', 'clip-path="url(#' + c + ')" opacity=".8"') + P(blob(190, 38, 17, 7, 6), t.dusk, null, 0, 'opacity=".85"');
      o += P('M84 202l-14 -9l14 -9M308 202l14 -9l-14 -9', null, '#fff', 3.5);
    }
    return defs + block(tone, u, o, true);
  }
  function Depth(host, data) {
    var D = data.ifdepth, cur = D.start, tone = 'medium';
    host.classList.add('bw', 'ifu');
    host.innerHTML = '<div class="card bw-sv if-two"><div>' + toneBar(tone) + '<figure class="if-fig"></figure><div class="if-dep" role="group" aria-label="How deep?">' + D.items.map(function (q) { return '<button type="button" data-id="' + q.id + '" style="' + sevVars(q.sev) + '"><b>' + esc(q.label) + '</b><small>' + esc(q.sub) + '</small></button>'; }).join('') + '</div></div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function set(id) { cur = id; paint(); }
    function paint() {
      var q = D.items.filter(function (x) { return x.id === cur; })[0], hit = [['imp', 58, 16], ['ery', 74, 24], ['cel', 98, 48], ['abs', 146, 24], ['fas', 170, 60]];
      $('.if-two', host).setAttribute('style', sevVars(q.sev)); pressed($$('.if-dep button', host), function (b) { return b.dataset.id === cur; });
      $('.if-fig', host).innerHTML = svg(340, 230, 'Skin cut open to show its layers: ' + q.label + ', ' + q.sub, depthSVG(cur, tone) + hit.map(function (h) { return '<rect data-pick="' + h[0] + '" x="0" y="' + h[1] + '" width="340" height="' + h[2] + '" fill="transparent"/>'; }).join(''));
      $$('[data-pick]', host).forEach(function (n) { n.addEventListener('click', function () { set(n.getAttribute('data-pick')); }); });
      $('.bw-rows', host).innerHTML = q.rows.map(row).join('');
    }
    $$('.if-dep button', host).forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.id); }); });
    onTone(host, function (t) { tone = t; paint(); }); paint();
  }

  /* ------------------------------------------------------------ the leg (lying, seen from the side) */
  var LEG = 'M-6 34C60 28 130 42 206 60C224 64 236 52 246 26C250 12 268 8 274 20C282 38 288 82 284 104C278 122 254 124 236 110C206 104 170 116 126 128C80 138 40 132 -6 128Z';
  function leg(t, inner, clip, over) {
    return '<defs><clipPath id="' + clip + '"><path d="' + LEG + '"/></clipPath></defs>' + P(LEG, t.b, t.s, 3) + '<g clip-path="url(#' + clip + ')">' + inner + '</g>' + P('M250 32q10 -3 20 0M252 25q9 -3 18 0', null, t.s, 1.5, 'opacity=".6"') + P(LEG, null, t.s, 3) + (over || '');
  }
  function pillow(y) { return P('M-10 ' + y + 'Q120 ' + (y - 12) + ' 262 ' + y + 'Q276 ' + (y + 16) + ' 258 ' + (y + 30) + 'H-10Z', '#e4ecf5', '#b9c8d8', 2); }
  function edgeSVG(tone, r, dusky, seed) {
    var t = TONE[tone], g = uid('g'), c = uid('c'), rx = 46 * r, ry = 27 * r, line = blob(112, 84, 46, 27, 3, 0.09), s;
    s = '<rect x="-6" y="0" width="300" height="150" fill="' + t.red + '" opacity="' + Math.max(0, (r - 1) * 0.12).toFixed(2) + '"/>' + P(blob(112, 84, rx + 5, ry + 4, 3, 0.09), t.red, null, 0, 'opacity=".4"') + P(blob(112, 84, rx, ry, 3, 0.09), 'url(#' + g + ')') + P(blob(112, 84, rx * 0.93, ry * 0.93, 3, 0.09), t.red, null, 0, 'opacity=".5"');
    if (dusky) s += P(blob(118, 84, 26, 14, 6, 0.15), t.dusk, null, 0, 'opacity=".9"') + E(98, 76, 8, 6, '#c9a6c4', 'opacity=".85" stroke="' + t.dusk + '"') + E(136, 92, 6, 5, '#c9a6c4', 'opacity=".85" stroke="' + t.dusk + '"');
    return '<defs>' + glow(g, t.red, 0.8) + '</defs>' + pillow(122) + leg(t, s, c, P(line, null, tone === 'dark' ? '#000' : '#fff', 5, 'opacity=".45"') + P(line, null, t.pen, 2.6, 'stroke-dasharray="7 4"')) + P('M112 57V34', null, '#0b2545', 1.6) + T(112, 24, 'your pen line', 'ha');
  }
  function Edge(host, data) {
    var D = data.ifedge, tone = 'medium', m = D.modes.filter(function (x) { return x.id === D.start; })[0], h = m.startH, id = uid('e');
    host.classList.add('bw', 'ifu');
    host.innerHTML = '<div class="card bw-sv if-two"><div><div class="if-md" role="group" aria-label="Which leg?">' + D.modes.map(function (x) { return '<button type="button" data-id="' + x.id + '">' + esc(x.label) + '</button>'; }).join('') + '</div>' + toneBar(tone) + '<figure class="if-fig"></figure></div><div><div class="bw-sl"><label for="' + id + '">Hours since you drew the line</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0"></div><div class="if-vt"></div><p class="bw-say" aria-live="polite"></p></div></div>' + fine(D.note);
    var inp = $('#' + id, host);
    function mode(x) { m = x; h = m.startH; inp.max = m.max; inp.step = m.step; inp.value = h; pressed($$('.if-md button', host), function (b) { return b.dataset.id === m.id; }); paint(); }
    function paint() {
      var r = interp(m.r, h), f = interp(m.temp, h), p = Math.round(interp(m.pain, h)), q = m.say.filter(function (x) { return h <= x.to; })[0], cm = Math.round((r - 1) * 8 * 2) / 2;
      $('.if-two', host).setAttribute('style', sevVars(q.sev)); $('output', host).innerHTML = h + ' <small>h</small>'; inp.setAttribute('aria-valuetext', h + ' hours');
      $('.if-fig', host).innerHTML = svg(292, 154, 'Lower leg with a pen line. The hot area is ' + (cm > 0 ? cm + ' cm past the line' : cm < 0 ? 'inside the line' : 'at the line'), edgeSVG(tone, r, m.dusky != null && h >= m.dusky));
      $('.if-vt', host).innerHTML = [['Edge', cm > 0 ? '+' + cm + ' cm' : cm < 0 ? '−' + -cm + ' cm' : 'at the line', cm > 1 ? 'bad' : cm < 0 ? 'good' : ''], ['Pain', p + ' / 10', p > 7 ? 'bad' : p < 4 ? 'good' : ''], ['Temp', f.toFixed(1) + ' °F', f >= 101 ? 'bad' : f < 99.5 ? 'good' : '']].map(function (x) { return '<span class="' + x[2] + '"><small>' + x[0] + '</small><b>' + x[1] + '</b></span>'; }).join('');
      $('.bw-say', host).innerHTML = q.text;
    }
    inp.addEventListener('input', function () { h = +this.value; paint(); });
    $$('.if-md button', host).forEach(function (b, i) { b.addEventListener('click', function () { mode(D.modes[i]); }); });
    onTone(host, function (t) { tone = t; paint(); }); mode(m);
  }

  /* ------------------------------------------------------------ game with drawn look-alikes */
  function arm(t, inner, over) {
    var c = uid('c'), A = 'M-6 40C70 36 150 52 214 58C236 52 262 46 286 50C300 54 300 64 284 66L270 68C290 70 306 74 304 82C302 90 270 92 240 98C226 104 214 102 204 98C140 108 60 122 -6 120Z';
    return '<defs><clipPath id="' + c + '"><path d="' + A + '"/></clipPath></defs>' + P(A, t.b, t.s, 3) + '<g clip-path="url(#' + c + ')">' + inner + '</g>' + P(A, null, t.s, 3) + over;
  }
  var PIC = {
    cel: function (t) { var g = uid('g'); return '<defs>' + glow(g, t.red, 0.95) + '</defs>' + pillow(122) + leg(t, E(128, 86, 88, 50, 'url(#' + g + ')'), uid('c'), T(120, 24, 'one leg, hot', 'ha')); },
    both: function (t) { function one() { return leg(t, '<rect x="70" y="0" width="150" height="150" fill="#6b3f22" opacity=".55"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return E(84 + seeded(i + 3) * 118, 62 + seeded(i + 30) * 46, 7, 4, '#4a2814', 'opacity=".55"'); }).join(''), uid('c')); } return '<g transform="translate(24 -4) scale(.62)">' + one() + '</g><g transform="translate(66 62) scale(.68)">' + one() + '</g>' + T(28, 118, 'both legs', 'ha', 'start'); },
    dvt: function (t) { var g = uid('g'); return '<defs>' + glow(g, t.dusk, 0.35) + '</defs>' + '<g transform="translate(0 -9) scale(1 1.12)">' + leg(t, E(110, 90, 120, 60, 'url(#' + g + ')') + P('M-6 84C60 84 120 98 212 84', null, '#2c4f8f', 7, 'opacity=".5"') + P('M60 85C80 86 100 90 124 91', null, '#23172e', 8), uid('c')) + '</g>' + T(110, 18, 'whole calf swollen', 'ha'); },
    tape: function (t) { return arm(t, '<rect x="74" y="38" width="92" height="76" fill="' + t.red + '" opacity=".85"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return E(82 + seeded(i + 5) * 76, 56 + seeded(i + 60) * 42, 3.2, 2.6, '#ffe2d5', 'opacity=".8"'); }).join(''), T(120, 24, 'square, itchy, tiny blisters', 'ha')); },
    toe: function (t) { var g = uid('g'); return '<defs>' + glow(g, t.red, 1) + '</defs>' + leg(t, E(264, 42, 34, 34, 'url(#' + g + ')'), uid('c'), P('M236 20L250 32M288 14L280 26M292 44H284', null, '#c92a2a', 3)) + T(170, 24, 'big toe joint', 'ha'); },
    vein: function (t) { return arm(t, P('M196 80C150 82 100 76 44 82', null, t.red, 22, 'opacity=".55"') + P('M196 80C150 82 100 76 44 82', null, t.dusk, 7), '<rect x="188" y="68" width="30" height="24" rx="4" fill="#fff" opacity=".85" stroke="#7b8794" stroke-width="1.5"/>' + P('M202 80H222', null, '#1971c2', 6) + T(120, 24, 'a sore line, a firm cord', 'ha')); },
    nec: function (t) { var g = uid('g'); return '<defs>' + glow(g, t.red, 0.55) + '</defs>' + pillow(122) + leg(t, E(120, 84, 58, 32, 'url(#' + g + ')') + P(blob(126, 84, 16, 9, 6), t.dusk, null, 0, 'opacity=".8"'), uid('c'), P(blob(122, 84, 98, 42, 3, 0.04), null, '#c92a2a', 2.6, 'stroke-dasharray="2 6"')) + T(120, 24, 'swelling past the color', 'ha'); }
  };
  function Game(host, data) {
    var D = data.ifgame, i, ok, first, order;
    host.classList.add('bw', 'ifu'); host.innerHTML = '<div class="card if-gm"></div>'; var box = $('.if-gm', host);
    function focus() { $('h3', box).focus({ preventScroll: true }); }
    function start() { i = 0; ok = 0; order = shuffle(D.cases); q(); }
    function q() {
      var c = order[i]; first = true;
      box.innerHTML = '<div class="bw-tr" aria-hidden="true">' + order.map(function (x, n) { return '<i class="' + (n < i ? 'dn' : n === i ? 'on' : '') + '"></i>'; }).join('') + '</div><div class="if-gg"><figure class="if-fig">' + svg(312, 154, 'Drawing for this patient', PIC[c.pic](TONE[c.tone])) + '</figure><div><h3 tabindex="-1">' + (i + 1) + '. ' + esc(c.who) + '</h3><p>' + c.clue + '</p><div class="if-ks" role="group" aria-label="Your answer">' + D.kinds.map(function (k) { return '<button type="button" data-k="' + k.id + '">' + icon(k.icon) + '<b>' + esc(k.label) + '</b></button>'; }).join('') + '</div><div class="bw-fb" aria-live="polite"></div></div></div>';
      $$('.if-ks button', box).forEach(function (b) { b.addEventListener('click', function () { pick(b, c); }); });
    }
    function pick(b, c) {
      var fb = $('.bw-fb', box), last = i === order.length - 1;
      if (b.dataset.k !== c.a) { first = false; b.disabled = true; b.classList.add('no'); fb.innerHTML = '<div class="bw-out no"><p><b>Look again.</b> ' + c.no + '</p></div>'; return; }
      if (first) ok++;
      $$('.if-ks button', box).forEach(function (x) { x.disabled = true; }); b.classList.add('yes');
      fb.innerHTML = '<div class="bw-out ok"><p>' + icon('check') + '<b>' + esc(c.name) + '.</b> ' + c.why + '</p><p><b>You do:</b> ' + c.act + '</p></div><button type="button" class="btn bw-nx">' + (last ? 'See the result' : 'Next patient') + icon('right') + '</button>';
      $('.bw-nx', box).addEventListener('click', function () { i++; if (last) fin(); else q(); focus(); });
    }
    function fin() { box.innerHTML = '<h3 tabindex="-1">' + ok + ' of ' + order.length + ' right on the first try</h3><p>' + D.end + '</p><button type="button" class="btn btn-ghost bw-ag">' + icon('refresh') + 'Play again</button>'; $('.bw-ag', box).addEventListener('click', function () { start(); focus(); }); }
    start();
  }

  /* ------------------------------------------------------------ under the skin: hours slider */
  function underSVG(h, max, tone) {
    var t = TONE[tone], f = h / max, g = uid('g'), g2 = uid('g'), c = uid('c'), u = '', o = '', i, w = 18 + 142 * Math.min(1, f * 1.15), rx = 34 + 46 * f, sw = 44 + 100 * f;
    u += E(170, 132, sw * 1.02, 46, '#8ec1e8', 'opacity="' + (0.15 + 0.35 * f).toFixed(2) + '"');
    u += '<rect x="' + (170 - w) + '" y="' + (164 - 14 * f) + '" width="' + 2 * w + '" height="' + (24 + 18 * f) + '" rx="9" fill="#4b2148" opacity=".5"/><rect x="' + (170 - w) + '" y="174" width="' + 2 * w + '" height="12" fill="#24091f"/>';
    if (f > 0.35) u += E(170, 104, 30 + 40 * f, 26, '#4b2148', 'opacity="' + (0.5 * f).toFixed(2) + '"');
    if (h >= 32) for (i = 0; i < 9; i++) u += '<circle cx="' + (70 + seeded(i + 2) * 200).toFixed(0) + '" cy="' + (128 + seeded(i + 44) * 38).toFixed(0) + '" r="' + (3 + seeded(i + 9) * 3).toFixed(1) + '" fill="#fff" stroke="#5f6f80" stroke-width="1.4"/>';
    o += '<g clip-path="url(#' + c + ')">' + E(170, 36, rx * 1.35, 25, 'url(#' + g + ')') + (h >= 16 ? E(174, 36, 20 + 34 * (f - 0.4), 11 + 5 * f, 'url(#' + g2 + ')') : '') + '</g>';
    if (h >= 8) o += P(blob(170, 36, Math.min(sw, 128), 21, 3, 0.03), null, '#1971c2', 2.4, 'stroke-dasharray="2 6"');
    if (h >= 24) o += [[140, 38, 13, 7], [204, 30, 10, 5], [178, 46, 9, 5]].map(function (q) { return E(q[0], q[1], q[2], q[3], '#8d5a86', 'stroke="#f0dcec" stroke-width="1.6"'); }).join('');
    if (h >= 32) o += P(blob(172, 32, 17, 7, 5, 0.2), '#0d0709');
    o += P('M160 31l12 5', null, '#fff', 2.6) + P('M' + Math.max(170 - w + 2, 80) + ' 208l-11 -8l11 -8M' + Math.min(170 + w - 2, 324) + ' 208l11 -8l-11 -8', null, '#fff', 3.2);
    return '<defs>' + glow(g, t.red, 0.85) + glow(g2, t.dusk, 1) + '<clipPath id="' + c + '"><path d="M0 60L34 10H306L340 60Z"/></clipPath></defs>' + block(tone, u, o, true);
  }
  function Under(host, data) {
    var D = data.ifunder, tone = 'medium', h = D.start, id = uid('u');
    host.classList.add('bw', 'ifu');
    host.innerHTML = '<div class="card bw-sv if-two"><div><div class="bw-sl"><label for="' + id + '">Hours</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="' + D.max + '" step="' + D.step + '" value="' + h + '"></div>' + toneBar(tone) + '<figure class="if-fig"></figure></div><div><div class="if-vt"></div><p class="bw-say" aria-live="polite"></p><div class="if-sg">' + D.signs.map(function (s) { return '<span data-h="' + s.h + '" class="' + (s.late ? 'late' : '') + '">' + icon('check') + esc(s.label) + '</span>'; }).join('') + '</div></div></div>' + fine(D.note);
    function paint() {
      var q = D.stages.filter(function (x) { return h >= x.h; }).pop();
      $('.if-two', host).setAttribute('style', sevVars(q.sev)); $('output', host).innerHTML = h + ' <small>h</small>'; $('#' + id, host).setAttribute('aria-valuetext', h + ' hours: ' + q.label);
      $('.if-fig', host).innerHTML = svg(340, 230, 'Skin block at ' + h + ' hours: ' + q.label + '. The black band is dead fascia, wider than the marks on the skin.', underSVG(h, D.max, tone));
      $('.if-vt', host).innerHTML = [['Pain', q.pain], ['HR', q.hr], ['BP', q.bp]].map(function (x) { return '<span><small>' + x[0] + '</small><b>' + esc(x[1]) + '</b></span>'; }).join('');
      $('.bw-say', host).innerHTML = '<b class="bw-sevt">' + esc(q.label) + '.</b> ' + q.text;
      $$('.if-sg span', host).forEach(function (s) { s.classList.toggle('on', h >= +s.dataset.h); });
    }
    $('#' + id, host).addEventListener('input', function () { h = +this.value; paint(); });
    onTone(host, function (t) { tone = t; paint(); }); paint();
  }

  /* ------------------------------------------------------------ healing slider */
  function healSVG(i, n) {
    var f = i / (n - 1), s = '', k, gap = [62, 62, 60, 58, 50, 32, 14, 7, 5][i], dep = [100, 100, 98, 94, 74, 34, 0, 0, 0][i], L = 170 - gap, R = 170 + gap, bot = 40 + dep;
    var V = 'M' + L + ' 36C' + (L + 12) + ' ' + (36 + dep * 0.6) + ' ' + (170 - gap * 0.4) + ' ' + bot + ' 170 ' + bot + 'S' + (R - 12) + ' ' + (36 + dep * 0.6) + ' ' + R + ' 36Z', W = 'M108 36C120 96 146 140 170 140S220 96 232 36Z';
    s += '<rect x="0" y="36" width="340" height="14" fill="#bd8a60"/><rect x="0" y="50" width="340" height="44" fill="#f6c0b2"/><rect x="0" y="94" width="340" height="56" fill="#fbe39b"/>';
    for (k = 0; k < 15; k++) s += '<circle cx="' + (8 + k * 23.5) + '" cy="' + (112 + (k % 2) * 18) + '" r="12" fill="#ffeeb8" stroke="#e8c765" stroke-width="1.2"/>';
    s += P(W, i < 6 ? '#e2574f' : '#e3a795');
    if (i > 3 && i < 6) { for (k = 0; k < 16; k++) s += '<circle cx="' + (132 + seeded(k + 1) * 76).toFixed(0) + '" cy="' + (Math.max(bot, 60) + 4 + seeded(k + 20) * (126 - Math.max(bot, 60))).toFixed(0) + '" r="6" fill="#ee7a70"/>'; s += P('M140 126C150 100 156 116 164 92M200 124C190 104 186 112 178 90', null, '#a3161f', 2.4); }
    if (i > 5) for (k = 0; k < 7; k++) s += P('M' + (122 + k * 4) + ' ' + (62 + k * 11) + 'H' + (218 - k * 4), null, '#b06a58', 2);
    if (dep > 3) s += P(V, i < 2 ? '#8d1219' : '#fff', null, 0, i < 2 ? '' : 'opacity=".96"');
    if (i < 2) { s += P(V, null, '#5a070d', 2); for (k = 0; k < 9; k++) s += P('M' + (124 + seeded(k + 3) * 70) + ' ' + (46 + seeded(k + 13) * 60) + 'l16 6', null, '#f3b7a8', 2); }
    if (i === 2 || i === 3) { s += P('M' + (L + 16) + ' 78C' + (L + 34) + ' ' + (bot - 8) + ' ' + (R - 34) + ' ' + (bot - 8) + ' ' + (R - 16) + ' 78L' + (R - 34) + ' 120H' + (L + 34) + 'Z', '#efe2a6', null, 0, 'opacity=".85"'); for (k = 0; k < 9; k++) s += '<circle cx="' + (134 + seeded(k + 5) * 72).toFixed(0) + '" cy="' + (74 + seeded(k + 25) * 50).toFixed(0) + '" r="6.5" fill="#cfe0ff" stroke="#3b5bdb" stroke-width="2"/>'; }
    if (i > 3) s += P('M108 40H' + Math.min(L + 2, 168), null, '#bd8a60', 11) + P('M232 40H' + Math.max(R - 2, 172), null, '#bd8a60', 11);
    if (i > 5) s += P('M' + L + ' 38H' + R, null, i > 7 ? '#d9b79b' : '#e0897a', 9);
    s += T(6, 24, 'cut skin, side view', 'sm', 'start');
    return s;
  }
  function Heal(host, data) {
    var D = data.ifheal, i = D.start, id = uid('h'), last = -1, n = D.steps.length;
    host.classList.add('bw', 'ifu');
    host.innerHTML = '<div class="card bw-sv if-two"><div><div class="if-ph" role="group" aria-label="Four phases">' + D.phases.map(function (p, k) { return '<button type="button" data-k="' + k + '"><i>' + (k + 1) + '</i>' + esc(p.label) + '</button>'; }).join('') + '</div><div class="bw-sl"><label for="' + id + '">Time</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="' + (n - 1) + '" step="1" value="' + i + '"></div><figure class="if-fig"></figure></div><div class="if-ht" aria-live="polite"></div></div>' + fine(D.note);
    function phase() { var k = 0; D.phases.forEach(function (p, j) { if (i >= p.from) k = j; }); return k; }
    function paint() {
      var k = phase(), p = D.phases[k];
      $('.if-two', host).setAttribute('style', sevVars(p.sev)); $('output', host).textContent = D.steps[i]; $('#' + id, host).setAttribute('aria-valuetext', D.steps[i] + ', ' + p.label);
      $('.if-fig', host).innerHTML = svg(340, 150, 'Wound at ' + D.steps[i] + ': ' + p.job, healSVG(i, n)); pressed($$('.if-ph button', host), function (b) { return +b.dataset.k === k; });
      if (k !== last) { last = k; $('.if-ht', host).innerHTML = '<p class="bw-say"><b class="bw-sevt">' + esc(p.job) + '.</b> ' + p.text + '</p><p class="if-hd">What stops it in the ICU?</p><div class="bw-rows">' + p.stops.map(row).join('') + '</div>'; }
    }
    $('#' + id, host).addEventListener('input', function () { i = +this.value; paint(); });
    $$('.if-ph button', host).forEach(function (b) { b.addEventListener('click', function () { i = D.phases[+b.dataset.k].from; $('#' + id, host).value = i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ three doors */
  var DA = {
    ssi: function (k) {
      function x(d) { return 16 + d * 10; }
      var s = '<rect x="16" y="34" width="308" height="16" rx="8" fill="#dfe6ee"/>', z = { early: [0, 2, '#c92a2a'], later: [2, 30.8, '#e8590c'], split: [5, 8, '#c92a2a'], drain: [2, 30.8, '#e8590c'] }[k];
      s += '<rect x="' + x(z[0]) + '" y="30" width="' + (z[1] - z[0]) * 10 + '" height="24" rx="8" fill="' + z[2] + '"/>';
      return svg(340, 84, 'Days after surgery', s + [0, 2, 5, 8, 14, 21, 30].map(function (d) { return P('M' + x(d) + ' 56V62', null, '#44566c', 1.8) + T(x(d), 78, String(d), 'sm'); }).join('') + T(16, 20, 'Day after surgery', 'sm', 'start'));
    },
    spread: function (k) {
      var g = uid('g'), t = TONE.medium, r = { local: 1, spread: 2.3, sys: 3 }[k], s = '<defs>' + glow(g, t.red, 0.95) + '</defs><rect x="4" y="4" width="332" height="112" rx="16" fill="' + t.b + '" stroke="' + t.s + '" stroke-width="2"/>';
      s += E(150, 60, 34 * r + 14, Math.min(20 * r + 12, 55), 'url(#' + g + ')');
      if (k !== 'local') s += P('M196 52C234 40 262 38 300 24M194 68C236 72 268 78 304 82', null, t.red, 5, 'opacity=".8"');
      s += P(blob(150, 60, 27, 14, 2, 0.12), '#e2574f', '#f6d3c0', 3) + E(143, 58, 9, 4, '#ece29a');
      if (k === 'sys') s += '<rect x="244" y="82" width="84" height="26" rx="8" fill="#0b2545"/><path d="M250 96h14l4 -9 7 16 6 -12 4 5h36" stroke="#69db7c" stroke-width="2.4" fill="none"/>';
      return svg(340, 120, { local: 'Wound with a small red rim', spread: 'Redness spreading far from the wound with streaks', sys: 'Redness far from the wound and a fast monitor trace' }[k], s);
    }
  };
  function Doors(host, data) {
    var D = data.ifdoors, door = D.start, sel = {};
    D.doors.forEach(function (d) { sel[d.id] = d.items[0].id; });
    host.classList.add('bw', 'ifu');
    host.innerHTML = '<div class="if-dr" role="group" aria-label="Pick a door">' + D.doors.map(function (d) { return '<button type="button" data-id="' + d.id + '">' + icon(d.icon) + '<b>' + esc(d.label) + '</b></button>'; }).join('') + '</div><div class="card bw-sv if-rm"></div>' + fine(D.note);
    function paint() {
      var d = D.doors.filter(function (x) { return x.id === door; })[0], q = d.items.filter(function (x) { return x.id === sel[door]; })[0], box = $('.if-rm', host), had = box.contains(document.activeElement);
      pressed($$('.if-dr button', host), function (b) { return b.dataset.id === door; }); box.setAttribute('style', sevVars(q.sev));
      box.innerHTML = '<div class="rn-bt' + (d.items.length === 5 ? ' five' : '') + '" style="--n:' + (d.items.length > 4 ? 3 : d.items.length) + '" role="group" aria-label="' + esc(d.label) + '">' + d.items.map(function (x) { return '<button type="button" data-id="' + x.id + '" aria-pressed="' + (x === q) + '"><b>' + esc(x.label) + '</b></button>'; }).join('') + '</div>' + (d.art ? '<figure class="if-fig">' + DA[d.art](q.id) + '</figure>' : '') + '<div class="bw-rows" aria-live="polite">' + (q.html || '') + (q.rows || []).map(row).join('') + '</div>';
      $$('.rn-bt button', box).forEach(function (b) { b.addEventListener('click', function () { sel[door] = b.dataset.id; paint(); }); });
      if (had) $('.rn-bt [aria-pressed="true"]', box).focus({ preventScroll: true });
    }
    $$('.if-dr button', host).forEach(function (b) { b.addEventListener('click', function () { door = b.dataset.id; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ who first? */
  function Triage(host, data) {
    var D = data.iftriage, done, miss, msg;
    host.classList.add('bw', 'ifu'); host.innerHTML = '<div class="card"><p class="if-ask" aria-live="polite"></p><div class="if-tg"></div><div class="bw-fb" aria-live="polite"></div><button type="button" class="btn btn-ghost bw-ag">' + icon('refresh') + 'Start over</button></div>';
    function paint() {
      var full = done.length === D.who.length;
      $('.if-ask', host).innerHTML = full ? '<b>All six seen.</b>' : done.length ? '<b>Who is next?</b> (' + (done.length + 1) + ' of ' + D.who.length + ')' : '<b>Six rooms, one you. Who do you see first?</b>';
      $('.if-tg', host).innerHTML = D.who.map(function (w) { var n = done.indexOf(w.id); return '<button type="button" data-id="' + w.id + '"' + (n >= 0 ? ' disabled class="ok"' : '') + '><i>' + (n >= 0 ? n + 1 : '') + '</i><span><b>' + esc(w.name) + '</b><span>' + w.clue + '</span><small>HR ' + w.hr + ' · BP ' + esc(w.bp) + '</small></span></button>'; }).join('');
      $('.bw-fb', host).innerHTML = (msg ? '<div class="bw-out ' + msg[0] + '"><p>' + msg[1] + '</p></div>' : '') + (full ? '<div class="bw-out if-end"><p><b>' + (miss ? miss + (miss > 1 ? ' retries.' : ' retry.') : 'No retries.') + '</b> ' + D.done + '</p></div>' : '');
      $$('.if-tg button', host).forEach(function (b) { b.addEventListener('click', function () { tap(b.dataset.id); }); });
    }
    function tap(id) {
      var w = D.who.filter(function (x) { return x.id === id; })[0];
      if (w.after.some(function (a) { return done.indexOf(a) < 0; })) { miss++; msg = ['no', '<b>Not yet.</b> ' + w.early]; } else { done.push(id); msg = ['ok', icon('check') + '<b>' + esc(w.name) + ':</b> ' + w.why]; }
      paint(); var n = $('.if-tg button[data-id="' + id + '"]:not(:disabled)', host) || $('.if-tg button:not(:disabled)', host) || $('.bw-ag', host); n.focus({ preventScroll: true });
    }
    function start() { done = []; miss = 0; msg = null; paint(); }
    $('.bw-ag', host).addEventListener('click', start); start();
  }

  S.register('ifdepth', Depth, 'ifdepth'); S.register('ifedge', Edge, 'ifedge'); S.register('ifgame', Game, 'ifgame'); S.register('ifunder', Under, 'ifunder');
  S.register('ifheal', Heal, 'ifheal'); S.register('ifdoors', Doors, 'ifdoors'); S.register('iftriage', Triage, 'iftriage');
  window.InfectUI = { interp: interp };
})();
