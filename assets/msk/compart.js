/*!
 * MskUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/musculoskeletal/compartment-syndrome.html and
 * modules/musculoskeletal/musculoskeletal-trauma.html. Pure vanilla JS, no dependencies, offline, no sound. All drawings are original sketches.
 * Load after shock.js, lesson.js and assets/gi/bowel.js (shared bw- classes), before the page data file; css: bowel.css, then compart.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, <a>, &lt; ... Everything else is escaped.
 * Any component can be used twice with 'name@key' (see shock.js).
 *
 * DATA FORMAT  (? = optional)
 *   mkpress  { sbp, dbp, start (mmHg), box (id), boxes:[4: {id:'ant'|'lat'|'deep'|'sup', label, nerve, numb, move, stretch}],
 *              zones:[{max (mmHg, inclusive), sev, text (html)}] (ascending), note? (html) }
 *              cross-section of the lower leg: tap a box, raise its pressure. Vein closes from 21, capillaries when diastolic − pressure is 30 or less
 *   mksix    { start (h), max (h), signs:[6: {at (h), label, sub, needs (true = the patient has to tell or show you)}],
 *              awake:[{to (h), sev, text (html)}], asleep:[...same...], watch:[[icon, text]], note? (html) }
 *   mkdelta  { start:{dbp, cp}, presets:[{label, dbp, cp}], low (delta cut-off), zones:{ok, mid, high, soft, act, none} (html), note? (html) }   delta = dbp − cp
 *              delta over low: ok, mid (pressure over 30), high (over 40). Delta low or less: soft (pressure under 20: a BP problem), act, none (delta 10 or less)
 *   mkorder  { prompt (html), cols?, items:[{id, icon, text, sub?, tier (1..n), why (html), early? (html)} | {id, icon, text, sub?, trap (html)}] (shown in this order),
 *              done (html), again? }   tiers must be finished in order; inside one tier any order is right; a trap never counts
 *   mkboard  { name, cols, start (id), art:'fasc'|'body'|'amp'|'joint'|'nerve', side? (picture beside one column of buttons),
 *              items:[{id, label, sub?, icon?, sev, rows:[[icon, key, text (html), 'do'|'nv'?]]}], note? (html) }
 *   mkcrush  { start (h), max (h), text:{trapDry, trapWet, freeDry, freeWet} (html), note? (html) }   slab, fluid switch, release switch, K⁺, BP, EKG
 *
 * PUBLIC: window.MskUI = { delta(dbp, cp), flow(dbp, cp), crush(hours, fluid, free) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('MskUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    mkcast: '<path d="M8 2v11c0 2-1 4-3 5v3h13c2 0 3-1 3-3 0-3-5-3-5-6V2z"/><path d="M8 6h8M8 10h8M9 14l7-1"/>',
    mkfoot: '<path d="M9 2v11c0 3-4 3-4 6 0 2 1 3 3 3h9c3 0 4-1 4-3 0-3-6-3-6-7V2"/>',
    mklevel: '<path d="M2 12h20M6 8l-4 4 4 4M18 8l4 4-4 4"/><path d="M12 5v14" stroke-dasharray="2 3"/>',
    mktq: '<path d="M6 2v20M18 2v20"/><rect x="4" y="9" width="16" height="6" rx="1.5" fill="currentColor"/><path d="M8 5l8 2"/>',
    mkpin: '<path d="M3 5h18M7 5v16M17 5v16M10 9v12M14 9v12"/>',
    mkweight: '<path d="M12 2v7"/><path d="M8 9h8l3 12H5z"/>',
    mkslab: '<rect x="2" y="4" width="20" height="7" rx="1"/><path d="M4 18h16M7 11v4M17 11v4"/>',
    mkbone: '<path d="M7 4a2.5 2.5 0 0 0-3 3 2.5 2.5 0 0 0 3 3l7 7a2.5 2.5 0 0 0 3 3 2.5 2.5 0 0 0 3-3 2.5 2.5 0 0 0-3-3l-7-7a2.5 2.5 0 0 0-3-3z"/>',
    mkup: '<path d="M12 20V5M5 12l7-7 7 7"/>',
    mkvac: '<rect x="3" y="9" width="10" height="12" rx="2"/><path d="M8 9V6a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v6M5 16h6"/>',
    mkbag: '<path d="M6 7h12l1 14H5zM9 7V4h6v3"/><path d="M9 13h6"/>'
  });

  /* ------------------------------------------------------------ helpers */
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function P(d, fill, stroke, w, x) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + ' ' + (x || '') + '/>'; }
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="bw-t ' + (c || '') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function E(x, y, rx, ry, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function R(x, y, w, h, r, f, x2) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function tube(d, w, col, edge) { return P(d, null, edge, w + 4) + P(d, null, col, w); }
  function svg(w, h, lbl, s) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function fine(t) { return t ? '<p class="bw-fine">' + t + '</p>' : ''; }
  function row(r) { return '<div class="bw-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="bw-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function slider(id, label, min, max, step, v) { return '<div class="bw-sl"><label for="' + id + '">' + esc(label) + '</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"></div>'; }
  function tabs(labels, name) { return '<div class="bw-tabs" style="--n:' + labels.length + '" role="group" aria-label="' + esc(name) + '">' + labels.map(function (l, i) { return '<button type="button" data-i="' + i + '">' + esc(l) + '</button>'; }).join('') + '</div>'; }
  function out(host, id, h, t) { $('output[for="' + id + '"]', host).innerHTML = h; $('#' + id, host).setAttribute('aria-valuetext', t); }
  function say(sev, h) { return '<p class="bw-say" style="' + sevVars(sev) + '">' + h + '</p>'; }
  function on(host, id, fn) { $('#' + id, host).addEventListener('input', function () { fn(+this.value); }); }
  function upTo(list, v, k) { for (var i = 0; i < list.length; i++) if (v <= list[i][k]) return list[i]; return list[list.length - 1]; }
  function mix(a, b, t) { function h(s, i) { return parseInt(s.substr(1 + i * 2, 2), 16); } t = Math.max(0, Math.min(1, t)); return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(h(a, i) + (h(b, i) - h(a, i)) * t); }).join(',') + ')'; }
  var SK = '#f0c9a4', ED = '#a8764f', BONE = '#fdf6e0', BE = '#a99a6c', MU = '#d8645c';

  /* ------------------------------------------------------------ 1) mkpress: four boxes and one pressure */
  function delta(dbp, cp) { return dbp - cp; }
  function flow(dbp, cp) { return { vein: cp <= 20, cap: delta(dbp, cp) > 30, nerve: delta(dbp, cp) > 30, muscle: delta(dbp, cp) > 20 }; }
  var BOX = {
    ant: { d: 'M190 30C150 25 112 44 95 76L112 103L186 90Q181 60 190 30Z', a: [142, 80], v: [160, 77], n: [126, 84], t: [146, 56] },
    lat: { d: 'M89 82C71 96 64 118 69 139L93 133Q89 116 103 103Z', n: [80, 120], v: [83, 106], t: [36, 74], line: 'M50 78L78 98' },
    deep: { d: 'M124 113L190 97Q200 112 233 110Q246 118 237 133Q190 153 130 141L122 126Z', a: [166, 124], v: [184, 121], n: [150, 126], t: [212, 128] },
    sup: { d: 'M73 146C84 187 130 206 176 206C232 206 279 178 284 128Q281 110 263 108Q259 133 247 143Q190 166 112 152L96 139Z', n: [144, 184], v: [160, 182], t: [204, 184] }
  };
  function cross(D, id, p) {
    var f = flow(D.dbp, p), s = '<rect width="350" height="226" rx="12" fill="#eef3f8"/>' + E(175, 116, 128, 108, SK, 'stroke="' + ED + '" stroke-width="2.5"') + E(175, 116, 118, 98, '#f7dd9a') + E(175, 116, 112, 92, '#fff');
    D.boxes.forEach(function (b) {
      var q = BOX[b.id], me = b.id === id, c = me ? (f.muscle ? mix(MU, '#e6b2a8', (p - 15) / 28) : mix('#c39a9c', '#5b3a4c', (p - 50) / 25)) : '#dd857d';
      s += P(q.d, c, me ? '#0b2545' : '#f3efe6', me ? 4.5 : 4, 'data-pick="' + b.id + '"');
      if (q.v) { var fl = me ? Math.max(0.12, 1 - Math.max(0, p - 6) / 17) : 1; s += E(q.v[0], q.v[1], 6.5, 6.5 * fl, me && !f.vein ? '#14385f' : '#3b7dd8', 'stroke="#14385f" stroke-width="1.4"'); }
      if (q.a) s += C(q.a[0], q.a[1], 6.5, '#e03131', 'stroke="#7a0d16" stroke-width="1.6"' + (me ? ' class="mk-beat"' : ''));
      s += C(q.n[0], q.n[1], 5.5, me && !f.nerve ? '#7d7d7d' : '#ffd43b', 'stroke="#7a5a00" stroke-width="1.6"');
      if (me && f.cap) s += [[-14, 10], [12, 12], [-2, -14]].map(function (o) { return C(q.n[0] + 16 + o[0], q.n[1] + o[1] * 0.7, 2, '#a3121c'); }).join('');
      if (q.line) s += P(q.line, null, '#0b2545', 1.8);
      s += T(q.t[0], q.t[1], b.label, q.line ? '' : 'mk-in');
    });
    s += P('M197 33L247 70Q253 96 227 104Q196 107 188 82Z', BONE, BE, 2.5) + T(219, 84, 'tibia', 'sm') + C(108, 119, 13, BONE, 'stroke="' + BE + '" stroke-width="2.5"');
    s += T(175, 20, 'front', 'sm') + T(334, 222, 'back', 'sm', 'end');
    return svg(350, 226, 'Slice through the lower leg with four muscle boxes. Pressure in the ' + D.boxes.filter(function (b) { return b.id === id; })[0].label + ' box is ' + p + ' millimeters of mercury.', s);
  }
  function Press(host, data) {
    var D = data.mkpress, box = D.box, p = D.start, a = uid('mp');
    host.classList.add('bw', 'mk');
    host.innerHTML = '<div class="card bw-sv bw-two mk-c"><div><div class="mk-b" style="--n:4" role="group" aria-label="Which box?">' + D.boxes.map(function (b) { return '<button type="button" data-id="' + b.id + '"><b>' + esc(b.label) + '</b></button>'; }).join('') + '</div><figure class="mk-fig"></figure></div><div>' + slider(a, 'Pressure in this box', 0, 80, 2, p) + '<div class="mk-lamps"></div><div class="mk-o" aria-live="polite"></div><div class="bw-rows mk-w"></div></div></div>' + fine(D.note);
    function set(id) { box = id; paint(); }
    function paint() {
      var b = D.boxes.filter(function (q) { return q.id === box; })[0], z = upTo(D.zones, p, 'max'), f = flow(D.dbp, p);
      $('.mk-c', host).setAttribute('style', sevVars(z.sev)); pressed($$('.mk-b button', host), function (q) { return q.dataset.id === box; });
      $('.mk-fig', host).innerHTML = cross(D, box, p); $$('[data-pick]', host).forEach(function (n) { n.addEventListener('click', function () { set(n.getAttribute('data-pick')); }); });
      out(host, a, p + ' <small>mmHg</small>', p + ' mmHg');
      $('.mk-lamps', host).innerHTML = [['Veins', f.vein], ['Capillaries', f.cap], ['Nerve', f.nerve], ['Muscle', f.muscle], ['Pulse', true]].map(function (q) { return '<i class="' + (q[1] ? 'ok' : 'no') + '">' + icon(q[1] ? 'check' : 'x') + q[0] + '</i>'; }).join('');
      $('.mk-o', host).innerHTML = say(z.sev, z.text);
      $('.mk-w', host).innerHTML = row(['bolt', 'Hurts when you', '<b>' + esc(b.stretch) + '</b>', 'do']) + row(['hand', 'Later', 'numb ' + esc(b.numb) + '; can’t ' + esc(b.move) + '. <small>' + esc(b.nerve) + '</small>']);
    }
    $$('.mk-b button', host).forEach(function (q) { q.addEventListener('click', function () { set(q.dataset.id); }); });
    on(host, a, function (v) { p = v; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 2) mksix: six Ps on a clock, awake or not */
  function legSide(h, max, asleep) {
    var t = h / max, sk = mix('#f0c9a4', '#c9c3cf', (h - 5) / 5), sw = Math.min(15, h * 4), s = '<rect width="350" height="124" rx="12" fill="#eef3f8"/>' + R(0, 96, 350, 28, 0, '#d5dfe9');
    var leg = 'M-4 44C40 ' + (40 - sw * 0.4) + ' 80 ' + (36 - sw) + ' 130 ' + (40 - sw) + 'C176 ' + (42 - sw * 0.7) + ' 206 54 246 52C262 46 268 24 280 18C292 14 300 24 294 40C292 62 292 80 284 92C268 100 250 92 236 88C190 92 160 ' + (96 + sw * 0.2) + ' 120 ' + (97 + sw * 0.2) + 'C80 98 40 94 -4 92Z';
    s += P(leg, sk, ED, 2.5);
    if (h >= 1) s += E(126, 66, 52 + sw, 17 + sw * 0.5, mix('#ff8787', '#7b4a68', (h - 4) / 6), 'opacity=".55"') + (asleep || h > 8 ? '' : '<g class="bw-bub">' + P('M118 26l8 14M140 22l-2 16M160 30l-10 12', null, '#c92a2a', 4) + '</g>');
    if (h >= 3) s += E(270, 72, 17, 13, '#4263eb', 'opacity=".28"') + [[262, 70], [272, 64], [278, 76], [268, 80]].map(function (q) { return C(q[0], q[1], 1.8, '#1c3faa'); }).join('');
    s += P('M246 78h1', null, h >= 10 ? '#868e96' : '#e03131', 9, h >= 10 ? '' : 'class="mk-beat"') + T(236, 114, h >= 10 ? 'no pulse' : 'pulse is there', h >= 10 ? 'r' : '');
    s += T(84, 20, h < 1 ? 'soft' : h < 2.5 ? 'hard' : 'wood-hard', h < 1 ? '' : 'r') + T(326, 56, h >= 6 ? 'cold' : h >= 3 ? 'tingles' : 'warm', h >= 6 ? 'r' : 'sm');
    return svg(350, 124, 'Lower leg after ' + h + ' hours', s);
  }
  function Six(host, data) {
    var D = data.mksix, h = D.start, m = 0, a = uid('sx');
    host.classList.add('bw', 'mk');
    host.innerHTML = '<div class="card bw-sv bw-two mk-c"><div>' + tabs(['Awake', 'Sedated or blocked'], 'Patient') + slider(a, 'Hours', 0, D.max, 0.5, h) + '<figure class="mk-fig"></figure></div><div><div class="mk-six"></div><div class="mk-o" aria-live="polite"></div><div class="mk-watch"></div></div></div>' + fine(D.note);
    function paint() {
      var z = upTo(m ? D.asleep : D.awake, h, 'to');
      $('.mk-c', host).setAttribute('style', sevVars(z.sev)); pressed($$('.bw-tabs button', host), function (b) { return +b.dataset.i === m; });
      out(host, a, h + ' <small>h</small>', h + ' hours'); $('.mk-fig', host).innerHTML = legSide(h, D.max, m);
      $('.mk-six', host).innerHTML = D.signs.map(function (q, i) { var k = h >= q.at, lost = m && q.needs; return '<span class="' + (lost ? 'q' : k ? (i < 3 ? 'e' : 'l') : '') + '"><b>' + (i + 1) + ' ' + esc(q.label) + '</b><small>' + (lost ? 'can’t tell you' : esc(q.sub)) + '</small></span>'; }).join('');
      $('.mk-o', host).innerHTML = say(z.sev, z.text);
      $('.mk-watch', host).innerHTML = m ? D.watch.map(function (q) { return '<span>' + icon(q[0]) + esc(q[1]) + '</span>'; }).join('') : '';
    }
    $$('.bw-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { m = +b.dataset.i; paint(); }); });
    on(host, a, function (v) { h = v; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 3) mkdelta */
  function Delta(host, data) {
    var D = data.mkdelta, d = D.start.dbp, c = D.start.cp, a = uid('dl'), b = uid('dl');
    host.classList.add('bw', 'mk');
    host.innerHTML = '<div class="card bw-sv bw-two mk-c"><div>' + tabs(D.presets.map(function (q) { return q.label; }), 'Example') + slider(a, 'Diastolic BP', 30, 110, 1, d) + slider(b, 'Compartment pressure', 0, 80, 1, c) + '</div><div><figure class="mk-fig"></figure><div class="mk-o" aria-live="polite"></div></div></div>' + fine(D.note);
    function paint() {
      var v = delta(d, c), z = v <= D.low ? (c < 20 ? 'soft' : v > 10 ? 'act' : 'none') : c > 40 ? 'high' : c > 30 ? 'mid' : 'ok',
        sev = { ok: 'normal', mid: 'moderate', high: 'severe', soft: 'moderate', act: 'severe', none: 'critical' }[z], col = { ok: '#2f9e44', mid: '#b86e00', high: '#d9480f', soft: '#b86e00', act: '#d9480f', none: '#c92a2a' }[z];
      $('.mk-c', host).setAttribute('style', sevVars(sev)); pressed($$('.bw-tabs button', host), function (q) { var o = D.presets[+q.dataset.i]; return o.dbp === d && o.cp === c; });
      out(host, a, d + ' <small>mmHg</small>', d + ' mmHg'); out(host, b, c + ' <small>mmHg</small>', c + ' mmHg'); $('#' + a, host).value = d; $('#' + b, host).value = c;
      function X(q) { return 18 + q * 2.85; }
      var x0 = X(Math.min(d, c)), w = Math.max(2, Math.abs(v) * 2.85), mid = Math.max(94, Math.min(256, x0 + w / 2));
      var s = R(18, 38, 313, 26, 8, '#e6ebf1') + R(18, 38, Math.max(1, c * 2.85), 26, 8, '#8d5a86') + R(x0, 38, w, 26, 4, col) + P('M' + X(d) + ' 30V72', null, '#0b2545', 4) + T(mid, 24, v > 0 ? 'room for blood: ' + v : 'no room: ' + v, 'mk-big') + T(18, 88, 'compartment', 'mk-pu', 'start') + T(Math.max(140, Math.min(X(d), 300)), 88, 'diastolic', '');
      $('.mk-fig', host).innerHTML = svg(350, 94, 'Diastolic ' + d + ' minus compartment ' + c + ' is ' + v, s);
      $('.mk-o', host).innerHTML = say(sev, '<b class="bw-sevt">' + d + ' − ' + c + ' = ' + v + '.</b> ' + D.zones[z]);
    }
    $$('.bw-tabs button', host).forEach(function (q) { q.addEventListener('click', function () { var o = D.presets[+q.dataset.i]; d = o.dbp; c = o.cp; paint(); }); });
    on(host, a, function (v) { d = v; paint(); }); on(host, b, function (v) { c = v; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) mkorder: tap in order, with traps */
  function Order(host, data) {
    var D = data.mkorder, good = D.items.filter(function (q) { return !q.trap; }), done, miss, bad, msg;
    host.classList.add('bw', 'mk');
    host.innerHTML = '<div class="card"><p class="mk-pr">' + D.prompt + '</p><div class="mk-or" style="--n:' + (D.cols || 1) + '"></div><div class="mk-o" aria-live="polite"></div><button type="button" class="btn btn-ghost mk-rs">' + icon('refresh') + 'Start over</button></div>';
    function start() { done = []; bad = []; miss = 0; msg = ''; paint(); }
    function paint() {
      var full = done.length === good.length;
      $('.mk-or', host).innerHTML = D.items.map(function (q) {
        var n = done.indexOf(q.id), x = bad.indexOf(q.id) >= 0;
        return '<button type="button" data-id="' + q.id + '" class="' + (n >= 0 ? 'ok' : x ? 'no' : '') + '"' + (n >= 0 || x || full ? ' disabled' : '') + '><i>' + (n >= 0 ? n + 1 : x ? icon('x') : icon(q.icon)) + '</i><span><b>' + esc(q.text) + '</b>' + (q.sub ? '<small>' + esc(q.sub) + '</small>' : '') + '</span></button>';
      }).join('');
      $('.mk-o', host).innerHTML = full ? '<div class="bw-out ok"><p>' + icon('check') + '<b>' + (miss ? 'Done, with ' + miss + (miss > 1 ? ' retries.' : ' retry.') : 'All right, first try.') + '</b> ' + D.done + '</p></div>' : msg;
      $('.mk-rs', host).hidden = !done.length && !bad.length && !msg;
      $$('.mk-or button', host).forEach(function (b) { b.addEventListener('click', function () { tap(b.dataset.id); }); });
    }
    function tap(id) {
      var q = D.items.filter(function (o) { return o.id === id; })[0], open = Math.min.apply(null, good.filter(function (o) { return done.indexOf(o.id) < 0; }).map(function (o) { return o.tier; }));
      if (q.trap) { miss++; bad.push(id); msg = '<div class="bw-out no"><p><b>No.</b> ' + q.trap + '</p></div>'; }
      else if (q.tier > open) { miss++; msg = '<div class="bw-out no"><p><b>Not yet.</b> ' + (q.early || 'Something else comes first.') + '</p></div>'; }
      else { done.push(id); msg = '<div class="bw-out ok"><p>' + icon('check') + '<b>Yes.</b> ' + q.why + '</p></div>'; }
      paint(); var n = $('.mk-or button[data-id="' + id + '"]:not(:disabled)', host) || $('.mk-or button:not(:disabled)', host) || $('.mk-rs', host); n.focus({ preventScroll: true });
    }
    $('.mk-rs', host).addEventListener('click', start);
    start();
  }

  /* ------------------------------------------------------------ 5) mkboard: buttons with a picture */
  function ring(x, y, r) { return C(x, y, r, 'none', 'stroke="#0b2545" stroke-width="4" stroke-dasharray="7 5"'); }
  var ART = {};
  ART.fasc = function (cur) {
    var s = '<rect width="350" height="176" rx="12" fill="#eef3f8"/>' + R(0, 118, 226, 58, 0, '#d5dfe9');
    s += P('M-4 52C40 44 90 34 136 42C166 48 178 60 196 58C206 48 208 30 218 26C230 24 234 34 230 50C228 74 228 92 220 104C206 110 194 102 184 100C140 112 60 114 -4 108Z', SK, ED, 2.5);
    s += P('M10 74C40 54 120 50 158 72C124 94 44 98 10 74Z', '#c8453f', '#7a1d1d', 3) + [28, 48, 68, 88, 108, 128].map(function (x) { return P('M' + x + ' 66q10 8 22 5M' + (x + 2) + ' 80q10 4 20 2', null, '#e88b83', 2.4); }).join('') + P('M10 74C40 54 120 50 158 72C124 94 44 98 10 74Z', '#a5d8ff', '#4dabf7', 1.5, 'opacity=".35"');
    s += P('M84 74C84 20 150 8 250 14V32', null, '#5f7183', 5) + R(234, 32, 34, 44, 6, '#fff', 'stroke="#5f7183" stroke-width="2.5"') + R(237, 54, 28, 19, 4, '#c8453f') + T(251, 104, 'vac', 'sm');
    s += R(276, 8, 68, 46, 7, '#0b2130') + P('M280 38h8l3-6 3 6h4l3 6 3-28 4 28 3-6c4 0 6-16 9-16s5 16 9 16h10', null, '#69db7c', 2.2) + T(310, 74, 'monitor', 'sm');
    s += P('M206 126C250 118 262 108 284 108', null, '#c9a227', 3.5) + R(284, 96, 44, 50, 8, '#fff', 'stroke="#8d9aa9" stroke-width="2.5"') + R(287, 118, 38, 25, 5, '#6b3412') + T(302, 170, 'cola urine', 'sm');
    s += P('M196 114l12 10M208 24l-2 -10', null, '#5f7183', 0.1) + (cur === 'bleed' ? P('M60 92C58 108 62 118 56 132M112 90C112 104 116 112 112 126', null, '#c92a2a', 5) + E(80, 138, 54, 8, '#c92a2a') : '');
    var p = { wound: [84, 73, 50], vac: [251, 54, 32], foot: [208, 62, 30], k: [310, 31, 0], myo: [306, 120, 32], bleed: [84, 134, 36] }[cur];
    return svg(350, 176, 'Leg after fasciotomy with open wound, vacuum dressing, monitor and urine bag', s + (p[2] ? ring(p[0], p[1], p[2]) : R(272, 4, 76, 54, 10, 'none', 'stroke="#ff922b" stroke-width="4"')));
  };
  ART.body = function (cur) {
    var hot = '#e8590c', s = '<g>', L = function (a, b, w, id) { return tube('M' + a + 'L' + b, w, cur === id ? hot : SK, ED); };
    s += L('72 124', '66 176', 24, 'thigh') + L('100 124', '106 176', 24, 'x') + L('66 178', '64 226', 18, 'leg') + L('106 178', '108 226', 18, 'leg') + L('64 230', '52 234', 11, 'foot') + L('108 230', '120 234', 11, 'foot');
    s += L('54 58', '40 92', 17, 'x') + L('118 58', '132 92', 17, 'x') + L('39 95', '30 132', 14, 'arm') + L('133 95', '142 132', 14, 'arm') + C(28, 141, 8, SK, 'stroke="' + ED + '" stroke-width="2"') + C(144, 141, 8, SK, 'stroke="' + ED + '" stroke-width="2"');
    s += P('M60 46H112C124 48 122 66 118 84L114 130H58L54 84C50 66 48 48 60 46Z', SK, ED, 2.5) + C(86, 24, 18, SK, 'stroke="' + ED + '" stroke-width="2.5"') + P('M68 20C72 2 100 2 104 20C94 12 78 12 68 20Z', '#5b4636') + P('M80 32q6 3 12 0', null, '#8a4b3a', 2) + C(80, 24, 1.8, '#26323f') + C(92, 24, 1.8, '#26323f');
    if (cur === 'belly') s += E(86, 104, 25, 21, hot, 'opacity=".9"');
    if (cur === 'butt') s += E(108, 124, 15, 13, hot) + P('M130 122h14M136 117l-6 5 6 5', null, '#0b2545', 2.5);
    return svg(172, 244, 'Body with the ' + cur + ' marked', s + '</g>');
  };
  function gauze(x, y) { return P('M' + x + ' ' + y + 'q12 -10 24 0t24 0v26q-12 10 -24 0t-24 0Z', '#fff', '#8fb0c9', 2.4) + P('M' + (x + 6) + ' ' + (y + 9) + 'h34M' + (x + 6) + ' ' + (y + 17) + 'h34', null, '#cfe0ec', 2); }
  function finger(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + R(0, 0, 40, 15, 7.5, SK, 'stroke="' + ED + '" stroke-width="2"') + R(28, 3, 10, 9, 4, '#ffe3d3') + P('M1 3v9', null, '#c92a2a', 4) + '</g>'; }
  ART.amp = function (cur) {
    var s = '<rect width="350" height="140" rx="12" fill="#eef3f8"/>';
    if (cur === 'part') {
      s += R(14, 32, 66, 68, 9, '#fff', 'stroke="#c3d0dc" stroke-width="2"') + gauze(22, 50) + finger(30, 54, 0.85) + T(48, 122, '1 damp gauze', 'sm') + P('M86 66h16M97 60l7 6-7 6', null, '#0b2545', 3);
      s += P('M114 34h62v64h-62z', '#e7f5ff', '#1971c2', 2.5) + R(114, 32, 62, 7, 3, '#1971c2') + gauze(121, 52) + finger(129, 56, 0.8) + T(145, 122, '2 sealed bag', 'sm') + P('M184 66h16M195 60l7 6-7 6', null, '#0b2545', 3);
      s += P('M212 30H336L328 102H220Z', '#d0ebff', '#1864ab', 2.5) + [[224, 80], [246, 84], [268, 80], [290, 84], [310, 80], [234, 64], [310, 62]].map(function (q) { return R(q[0] - 9, q[1] - 7, 17, 14, 3, '#fff', 'stroke="#74c0fc" stroke-width="2"'); }).join('') + P('M246 34h54v38h-54z', '#e7f5ff', '#1971c2', 2.5) + gauze(249, 42) + T(274, 122, '3 bag on ice', 'sm');
    } else if (cur === 'stump') {
      s += P('M-4 38C60 30 120 36 176 46C196 54 196 90 176 98C120 106 60 108 -4 104Z', SK, ED, 2.5) + P('M120 34C150 38 186 40 202 56C210 74 202 96 180 104C160 108 140 106 120 108Z', '#fff', '#8fb0c9', 2.5) + P('M126 48l60 40M132 94l58-42M152 38l-10 66', null, '#cfe0ec', 4) + E(188, 72, 11, 15, '#c92a2a', 'opacity=".55"');
      s += T(270, 58, 'press, wrap,') + T(270, 76, 'rinse gently') + T(270, 100, 'don’t clamp blindly', 'r');
    } else {
      s += P('M-4 34C80 26 150 40 210 48L330 52V92L210 98C150 108 80 112 -4 106Z', SK, ED, 2.5) + (cur === 'tq' ? P('M236 58q14 14 34 8 6 12-6 20-20 4-30-8z', '#a3121c', '#5f0a10', 2) : R(222, 44, 66, 56, 6, '#fff', 'stroke="#8fb0c9" stroke-width="2.5"') + P('M230 56l50 30M230 86l50-30', null, '#cfe0ec', 4));
      s += R(126, 28, 26, 86, 5, '#22303c') + R(114, 64, 50, 9, 4, '#adb5bd', 'stroke="#22303c" stroke-width="2" transform="rotate(-14 139 68)"') + R(74, 6, 76, 24, 5, '#fff3bf', 'stroke="#a87d22" stroke-width="2"') + T(112, 23, 'ON 14:05', '') + (cur === 'tq' ? P('M156 124H232M162 118l-6 6 6 6M226 118l6 6-6 6', null, '#0b2545', 2.4) + T(194, 20, '', '') + T(292, 129, '2–3 inches', '') : C(318, 26, 18, '#fff', 'stroke="#0b2545" stroke-width="3"') + P('M318 14v12l8 5', null, '#0b2545', 3) + T(246, 30, 'how long?', 'r'));
    }
    return svg(350, 140, { tq: 'Tourniquet above the wound with the time written on it', stump: 'Bandaged stump', part: 'Finger in damp gauze, then in a sealed bag, then the bag on ice', icu: 'Tourniquet with a clock' }[cur], s);
  };
  ART.joint = function (cur) {
    var s = '<rect width="350" height="140" rx="12" fill="#eef3f8"/>';
    if (cur === 'knee') {
      s += P('M-4 30C60 22 120 22 168 30C200 20 290 26 354 34V104C290 108 230 106 190 112C120 116 60 112 -4 108Z', SK, ED, 2.5) + tube('M4 60L150 58', 22, BONE, BE) + E(156, 58, 15, 20, BONE, 'stroke="' + BE + '" stroke-width="2.5"') + tube('M176 44L348 54', 20, BONE, BE) + E(178, 44, 12, 18, BONE, 'stroke="' + BE + '" stroke-width="2.5"');
      s += P('M4 88C70 90 130 92 158 90C178 90 178 74 200 76C250 82 300 82 348 80', null, '#7a0d16', 9) + P('M4 88C70 90 130 92 158 90C178 90 178 74 200 76C250 82 300 82 348 80', null, '#e03131', 5) + ring(178, 82, 19) + T(250, 128, 'popliteal artery, stretched', 'r') + T(76, 20, 'thigh', 'sm') + T(280, 22, 'shin', 'sm');
    } else if (cur === 'hip') {
      s += P('M40 8C90 0 130 14 136 40C140 62 120 84 92 84C60 84 34 60 40 8Z', BONE, BE, 2.5) + C(128, 62, 23, '#eef3f8', 'stroke="' + BE + '" stroke-width="2.5"') + tube('M182 48L212 70L206 136', 19, BONE, BE) + C(172, 36, 20, BONE, 'stroke="' + BE + '" stroke-width="2.5"') + P('M118 -2C140 16 176 60 180 138', null, '#7a5a00', 8) + P('M118 -2C140 16 176 60 180 138', null, '#ffd43b', 5);
      s += T(74, 108, 'empty socket', '') + P('M92 96L120 72', null, '#0b2545', 2) + T(262, 34, 'ball is out', 'r') + T(276, 92, 'leg short,', '') + T(276, 109, 'turned in', '') + T(172, 135, 'sciatic nerve', 'ha', 'end');
    } else if (cur === 'trac') {
      s += R(6, 100, 232, 16, 4, '#b7c4d1') + P('M20 116v20M196 116v20', null, '#8d9aa9', 6) + P('M20 98C50 84 90 66 130 62L196 70L200 58q8-6 10 4v20q-4 8-14 6L132 84C96 92 70 98 60 100Z', SK, ED, 2.5) + P('M136 88L200 92L194 100H128Z', '#dbe4ec', '#8d9aa9', 2) + P('M150 54v32', null, '#495057', 4) + P('M150 56L298 32', null, '#22303c', 3) + C(302, 34, 12, '#fff', 'stroke="#22303c" stroke-width="3"') + P('M314 36V84', null, '#22303c', 3) + P('M302 84h24l8 28h-40z', '#495057') + P('M290 134h52', null, '#c3d0dc', 4) + T(284, 128, 'hangs free', '', 'end') + T(80, 34, 'rope in line with leg', 'sm') + P('M340 116v14', null, '#2f9e44', 3);
    } else {
      s += P('M-4 56C60 46 130 50 200 60L352 66V108L200 116C130 124 60 124 -4 120Z', SK, ED, 2.5) + [50, 92, 226, 268].map(function (x) { return P('M' + x + ' 20V74', null, '#6c7a88', 5) + E(x, x < 200 ? 53 : 65, 8, 4, '#e8590c', 'opacity=".75"'); }).join('') + tube('M26 24H296', 9, '#adb5bd', '#495057') + P('M150 62l14 20-10 6 12 24', null, '#c92a2a', 3) + T(328, 28, 'frame', 'sm') + T(160, 134, 'pin sites', 'r') + P('M124 130L96 62', null, '#b02525', 1.8);
    }
    return svg(350, 140, { knee: 'Dislocated knee with the artery behind it stretched', hip: 'Ball of the hip out of its socket next to the sciatic nerve', trac: 'Leg in traction with rope, pulley and free hanging weight', fix: 'Shin with four pins and an outside frame' }[cur], s);
  };
  function hand(cur) {
    var back = cur === 'rad', n = '#4263eb', f = [[52, 26, 62], [78, 12, 78], [104, 18, 72], [130, 40, 52]], zone = { med: [1, 1, 0.5, 0], uln: [0, 0, 0.5, 1], rad: [0, 0, 0, 0] }[cur], s = '', i = uid('hc');
    s += R(66, 150, 70, 40, 10, SK, 'stroke="' + ED + '" stroke-width="2.5"');
    s += tube('M62 124L24 88', 22, cur === 'med' ? '#8a86c6' : SK, ED);
    f.forEach(function (q, k) { s += R(q[0], q[1], 23, q[2] + 30, 11.5, SK, 'stroke="' + ED + '" stroke-width="2.5"') + (zone[k] ? R(q[0] + (zone[k] < 1 && cur === 'uln' ? 11.5 : 0), q[1], 23 * zone[k], q[2] + 26, zone[k] < 1 ? 5 : 11.5, n, 'opacity=".6"') : ''); });
    s += '<clipPath id="' + i + '"><rect x="51" y="84" width="103" height="82" rx="22"/></clipPath>' + R(51, 84, 103, 82, 22, SK, 'stroke="' + ED + '" stroke-width="2.5"') + '<g clip-path="url(#' + i + ')">' + (cur === 'med' ? P('M51 84H115V120L92 150H51Z', n, null, 0, 'opacity=".6"') : cur === 'uln' ? P('M115 84H156V168H118Z', n, null, 0, 'opacity=".6"') : P('M51 84H88L76 134L51 140Z', n, null, 0, 'opacity=".6"')) + '</g>';
    if (back) s += [[60, 30], [86, 16], [112, 22], [138, 44]].map(function (q) { return R(q[0] - 4, q[1], 15, 12, 5, '#ffe9dc', 'stroke="' + ED + '" stroke-width="1.2"'); }).join('') + P('M70 92V118M92 90V122M114 90V122M134 94V118', null, '#d3a27c', 2.4);
    s += T(102, 182, back ? 'back' : 'palm', 'sm');
    return s;
  }
  function foot(cur) {
    var n = '#4263eb', sole = cur === 'tib', s = P('M62 186C52 150 44 110 40 74C38 50 52 38 72 40C100 42 134 54 140 78C144 104 122 130 120 160C120 178 114 190 92 192C76 192 66 194 62 186Z', SK, ED, 2.5), i = uid('ft');
    s += [[52, 28, 14], [76, 26, 10.5], [95, 32, 9.5], [112, 42, 9], [127, 54, 8]].map(function (q) { return E(q[0], q[1], q[2], q[2] * 1.3, SK, 'stroke="' + ED + '" stroke-width="2.5"') + (sole ? '' : R(q[0] - q[2] * 0.5, q[1] - q[2] * 1.05, q[2], q[2] * 0.8, 3, '#ffe9dc', 'stroke="' + ED + '" stroke-width="1.2"')); }).join('');
    s += sole ? '<clipPath id="' + i + '"><path d="M62 186C52 150 44 110 40 74C38 50 52 38 72 40C100 42 134 54 140 78C144 104 122 130 120 160C120 178 114 190 92 192C76 192 66 194 62 186Z"/></clipPath><rect clip-path="url(#' + i + ')" x="30" y="30" width="120" height="166" fill="' + n + '" opacity=".5"/>' : E(66, 46, 9, 15, n, 'opacity=".75"');
    return '<g transform="translate(-26 -8)">' + s + T(92, 211, sole ? 'sole' : 'top of foot', 'sm') + '</g>';
  }
  ART.nerve = function (cur) { var h = cur === 'med' || cur === 'uln' || cur === 'rad'; return svg(h ? 176 : 132, h ? 198 : 208, 'Blue area goes numb: ' + cur, h ? hand(cur) : foot(cur)); };
  function Board(host, data) {
    var D = data.mkboard, cur = D.start, art = ART[D.art];
    host.classList.add('bw', 'mk');
    host.innerHTML = '<div class="card bw-sv mk-c mk-bd' + (D.side ? ' side' : '') + '"><div class="mk-top"><figure class="mk-fig"></figure><div class="mk-b" style="--n:' + D.cols + '" role="group" aria-label="' + esc(D.name) + '">' + D.items.map(function (o) { return '<button type="button" data-id="' + o.id + '">' + (o.icon ? icon(o.icon) : '') + '<span><b>' + esc(o.label) + '</b>' + (o.sub ? '<small>' + esc(o.sub) + '</small>' : '') + '</span></button>'; }).join('') + '</div></div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var o = D.items.filter(function (q) { return q.id === cur; })[0];
      $('.mk-c', host).setAttribute('style', sevVars(o.sev)); pressed($$('.mk-b button', host), function (b) { return b.dataset.id === cur; });
      $('.mk-fig', host).innerHTML = art(cur); $('.bw-rows', host).innerHTML = o.rows.map(row).join('');
    }
    $$('.mk-b button', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 6) mkcrush */
  function crush(h, fluid, free) { var k = free ? 4.2 + h * 0.45 * (fluid ? 0.45 : 1) : 4.2, sb = free ? 124 - h * 8 * (fluid ? 0.25 : 1) : 124; return { k: Math.round(k * 10) / 10, sbp: Math.round(sb), ekg: k < 5.5 ? 0 : k < 6.5 ? 1 : 2 }; }
  function ekg(l) {
    var b = ['c4 0 4-5 8-5s4 5 8 5h4l2 4 4-32 4 34 3-6h8c5 0 6-9 11-9s6 9 11 9h', 'c4 0 4-3 8-3s4 3 8 3h4l2 4 4-30 4 32 3-6h6c6 0 7-30 10-30s4 30 10 30h', 'h14c4 0 6 6 9 6 5 0 7-30 14-30s7 38 14 38 6-36 13-36 7 22 12 22h'][l], s = 'M210 110h4', n;
    for (n = 0; n < 2; n++) s += b + (l === 2 ? 2 : 4);
    return P(s, null, ['#69db7c', '#ffd43b', '#ff8787'][l], 2.6);
  }
  function crushArt(h, fluid, free, r) {
    var s = '<rect width="350" height="150" rx="12" fill="#eef3f8"/>' + R(0, 112, 200, 38, 0, '#c9b79c'), y = free ? 6 : 42;
    s += P('M-4 78C40 74 80 78 120 82C142 84 152 78 154 62C162 54 172 60 170 74C170 96 166 108 154 110C100 114 50 114 -4 112Z', free ? mix('#f0c9a4', '#b9808f', 0.5) : SK, ED, 2.5);
    s += '<g' + (free ? '' : ' class="mk-slab"') + '>' + P('M18 ' + y + 'H138L132 ' + (y + 34) + 'H24Z', '#8d99a6', '#4b5763', 3) + P('M40 ' + (y + 8) + 'l12 10-6 12M92 ' + (y + 6) + 'l8 12', null, '#4b5763', 2) + '</g>';
    if (free) s += [[20, 92], [48, 96], [76, 92]].map(function (q) { return C(q[0], q[1], 11, '#6741d9') + T(q[0], q[1] + 5, 'K⁺', 'w'); }).join('') + P('M8 124H94M16 118l-8 6 8 6', null, '#6741d9', 4) + T(142, 140, 'to the heart', '');
    else s += T(100, 138, 'K⁺ is locked in', '');
    if (fluid) s += R(164, 6, 26, 40, 7, '#d0ebff', 'stroke="#1971c2" stroke-width="2.5"') + P('M177 46V56', null, '#1971c2', 3);
    s += R(202, 8, 142, 62, 10, '#fff', 'stroke="#c3d0dc" stroke-width="2"') + T(238, 28, 'K⁺', 'sm') + T(308, 28, 'systolic', 'sm') + T(238, 56, r.k.toFixed(1), 'mk-big ' + (r.k >= 5.5 ? 'r' : '')) + T(308, 56, String(r.sbp), 'mk-big ' + (r.sbp < 90 ? 'r' : ''));
    s += R(202, 76, 142, 48, 8, '#0b2130')  + '<svg x="204" y="76" width="138" height="48" viewBox="204 76 138 48">' + ekg(r.ekg) + '</svg>' + T(273, 142, ['normal EKG', 'tall, pointed T', 'wide QRS'][r.ekg], r.ekg ? 'r' : 'sm');
    return svg(350, 150, (free ? 'Slab lifted' : 'Slab on the leg') + ' after ' + h + ' hours. Potassium ' + r.k + ', systolic pressure ' + r.sbp, s);
  }
  function Crush(host, data) {
    var D = data.mkcrush, h = D.start, fl = false, fr = false, a = uid('cr');
    host.classList.add('bw', 'mk');
    host.innerHTML = '<div class="card bw-sv bw-two mk-c"><div>' + slider(a, 'Hours under the slab', 1, D.max, 1, h) + '<figure class="mk-fig"></figure></div><div><div class="mk-b" style="--n:2"><button type="button" data-t="f">' + icon('droplets') + '<b>Start IV fluid</b></button><button type="button" data-t="r">' + icon('mkup') + '<b>Lift the slab</b></button></div><div class="mk-o" aria-live="polite"></div></div></div>' + fine(D.note);
    function paint() {
      var r = crush(h, fl, fr), sev = fr ? (r.ekg === 2 ? 'critical' : r.ekg === 1 || r.sbp < 100 ? 'severe' : 'mild') : fl ? 'normal' : 'moderate';
      $('.mk-c', host).setAttribute('style', sevVars(sev)); out(host, a, h + ' <small>h</small>', h + ' hours'); $('.mk-fig', host).innerHTML = crushArt(h, fl, fr, r);
      pressed($$('.mk-b button', host), function (b) { return b.dataset.t === 'f' ? fl : fr; });
      $('.mk-o', host).innerHTML = say(sev, D.text[(fr ? 'free' : 'trap') + (fl ? 'Wet' : 'Dry')]);
    }
    $$('.mk-b button', host).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.t === 'f') { fl = !fl; } else fr = !fr; paint(); }); });
    on(host, a, function (v) { h = v; paint(); });
    paint();
  }

  S.register('mkpress', Press, 'mkpress'); S.register('mksix', Six, 'mksix'); S.register('mkdelta', Delta, 'mkdelta'); S.register('mkorder', Order, 'mkorder'); S.register('mkboard', Board, 'mkboard'); S.register('mkcrush', Crush, 'mkcrush');
  window.MskUI = { delta: delta, flow: flow, crush: crush };
})();
