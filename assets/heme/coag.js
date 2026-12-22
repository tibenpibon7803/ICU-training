/*!
 * CoagUI — add-on components for ShockUI (assets/shock/shock.js), made for modules/hematology/coagulopathies.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js (cardio.js, lesson.js), before the page data file; css: coag.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   clotbal   { intro? (html), start?, items:[{id, label, sev, title, text (html), bleed 0-3, clot 0-3,
 *                 g:{plt, fac, fib, cut}: each [level 'low'|'nl'|'high'|'var', word], pic:{plt, fac, mesh, cut, micro, big, leak: 0..1, frag?, ab?}}], note? }
 *   labpat    { items:[{id, label, sev, line (html), v:{plt, pt, ptt, fib, dd}: each [dir 'dn'|'up'|'nl'|'var', word], smear:{plt 0-9, frag?, target?, big?}, sm (text)}], note? }
 *               One disorder at a time (tiles + drawn smear), or all of them in one table.
 *   score     { title, icon?, intro? (html), tall? (number above long texts), items:[{id, label, icon, opts:[{v, t}]}], bands:[{min, label, sev, text (html)}],
 *                 presets?:[{label, vals:{id: option index}, say (html)}], note? (html) }       several per page: score@key
 *   hunt      { intro (html), items:[{id, x, y (0-360, 0-330), art, tag, name, ty? (tag offset), hit: bool, why (html)}], done (html), note? }   "find the heparin" room
 *   reverse   { intro?, items:[{id, label, sub?, icon, anti (html), how (html), watch (html)}], note?, then? (heading for the block that follows) }
 *   pair      { cols:[{label, sub, color}] (2), rows:[{label, icon?, cells:[html x2], why (html)}], note? }
 *
 * PUBLIC: window.CoagUI = { total(vals, items), band(total, bands) }
 */
(function () {
  'use strict';
  var S = window.ShockUI; if (!S) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon, reg = S.register;
  function find(a, id) { for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return a[0]; }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function press(list, f) { list.forEach(function (b) { b.setAttribute('aria-pressed', f(b) ? 'true' : 'false'); }); }
  var ARW = { dn: '↓', up: '↑', nl: '=', 'var': '↕' }, WORD = { dn: 'low', up: 'high', nl: 'normal', 'var': 'varies' };

  /* ------------------------------------------------------------ 1) clotbal: one torn vessel, four parts */
  function vessel(p) {
    var s = '', i, n, x, y, a;
    s += '<rect class="cv-wall" x="-4" y="14" width="368" height="132" rx="8"/><rect class="cv-lum" x="-4" y="26" width="368" height="108"/>';
    for (i = 0; i < 26; i++) { x = 8 + rnd(i) * 344; y = 38 + rnd(i + 40) * 84; s += '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') rotate(' + (rnd(i + 9) * 90 - 45).toFixed(0) + ')"><ellipse class="cv-rc" rx="11" ry="8.5"/><ellipse class="cv-ri" rx="5" ry="3.4"/></g>'; }
    // small clots stuck to the wall where nothing is torn
    [[52, 34], [292, 40], [322, 122], [96, 126], [236, 32]].slice(0, Math.round(5 * (p.micro || 0))).forEach(function (q, k) { s += clump(q[0], q[1], 13, k); });
    n = Math.round(18 * p.plt); for (i = 0; i < n; i++) { x = 12 + rnd(i + 200) * 336; y = 36 + rnd(i + 260) * 78; s += '<ellipse class="cv-pl" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="6.4" ry="4.4"/>'; }
    n = Math.round(9 * p.fac); for (i = 0; i < n; i++) { x = 20 + ((i * 41 + 13) % 330); y = 42 + rnd(i + 330) * 62; s += '<g transform="translate(' + x + ' ' + y.toFixed(0) + ')"><circle class="cv-f" r="8.5"/><text class="cv-ft" y="4">F</text></g>'; }
    if (p.ab) for (i = 0; i < 5; i++) { x = 40 + i * 66; y = 44 + rnd(i + 390) * 56; s += '<path class="cv-ab" d="M' + x + ' ' + (y + 11).toFixed(0) + 'v-9l-7-8m7 8l7-8"/>'; }
    if (p.frag) for (i = 0; i < 7; i++) { x = 24 + i * 50; y = 46 + rnd(i + 420) * 66; s += '<path class="cv-fr" transform="translate(' + x + ' ' + y.toFixed(0) + ') rotate(' + (rnd(i) * 360).toFixed(0) + ') scale(1.3)" d="M-9 5Q0-12 9 5L3 2Z"/>'; }
    // the tear, the plug, the net
    s += '<path class="cv-gap" d="M150 132h60l-6 16h-48z"/>';
    if (p.leak) for (i = 0; i < 9; i++) { a = rnd(i + 70); if (i / 9 < p.leak) s += '<circle class="cv-dr" style="animation-delay:-' + (a * 1.6).toFixed(2) + 's" cx="' + (158 + a * 44).toFixed(0) + '" cy="140" r="' + (4 + rnd(i) * 2.4).toFixed(1) + '"/>'; }
    n = Math.round(15 * (p.plug == null ? p.plt : p.plug)); for (i = 0; i < n; i++) s += '<ellipse class="cv-pp" cx="' + (154 + (i % 8) * 7.4).toFixed(0) + '" cy="' + (i < 8 ? 139 : 130) + '" rx="6" ry="5"/>';
    n = Math.round(12 * p.mesh); for (i = 0; i < n; i++) s += '<path class="cv-m" d="M' + (147 + rnd(i + 500) * 26).toFixed(0) + ' ' + (122 + rnd(i + 510) * 26).toFixed(0) + 'L' + (187 + rnd(i + 520) * 26).toFixed(0) + ' ' + (122 + rnd(i + 530) * 26).toFixed(0) + '"/>';
    if (p.big) s += clump(258, 80, 48, 9);
    n = Math.round(5 * p.cut); for (i = 0; i < n; i++) { x = [212, 146, 74, 312, 262][i]; y = [120, 118, 52, 60, 112][i]; s += '<g class="cv-c" transform="translate(' + x + ' ' + y + ')"><circle r="10"/><path d="M-4-6L4 4M4-6L-4 4"/></g>'; }
    return '<svg class="cv" viewBox="0 0 360 172" aria-hidden="true">' + s + '</svg>';
  }
  function clump(x, y, r, k) {
    var s = '<circle class="cv-k" r="' + r + '"/>', i, a, b, n = r > 30 ? 14 : 5;
    for (i = 0; i < n; i++) { a = rnd(i + k * 7) * 6.28; b = a + 1.7 + rnd(i) * 2; s += '<path class="cv-m" d="M' + (Math.cos(a) * r * 1.1).toFixed(0) + ' ' + (Math.sin(a) * r * 1.1).toFixed(0) + 'L' + (Math.cos(b) * r * 1.1).toFixed(0) + ' ' + (Math.sin(b) * r * 1.1).toFixed(0) + '"/>'; }
    for (i = 0; i < n; i++) { a = i / n * 6.28 + k; s += '<ellipse class="cv-pp" cx="' + (Math.cos(a) * r * 0.75).toFixed(0) + '" cy="' + (Math.sin(a) * r * 0.75).toFixed(0) + '" rx="6" ry="4.6"/>'; }
    return '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  }
  var PART = [['plt', 'Platelets', 'cv-pl', '<ellipse cx="9" cy="9" rx="8" ry="5.6" class="cv-pl"/>'], ['fac', 'Clotting factors', '', '<circle cx="9" cy="9" r="8" class="cv-f"/><text x="9" y="13" class="cv-ft">F</text>'],
    ['fib', 'Fibrinogen (net)', '', '<path class="cv-mk" d="M2 4L16 13M3 14L15 3M1 9H17"/>'], ['cut', 'Breakdown', '', '<g class="cv-c" transform="translate(9 9) scale(.85)"><circle r="10"/><path d="M-4-6L4 4M4-6L-4 4"/></g>']];
  function risk(lb, n, cls) { var d = ''; for (var i = 1; i <= 3; i++) d += '<i class="' + (i <= n ? 'on' : '') + '"></i>'; return '<div class="cb-r ' + cls + '"><b>' + lb + '</b><span aria-label="' + n + ' of 3">' + d + '</span></div>'; }
  function ClotBal(host, data) {
    var D = data.clotbal; host.classList.add('cg');
    host.innerHTML = (D.intro ? '<p class="cg-in">' + D.intro + '</p>' : '') + '<div class="cg-chips" role="group" aria-label="Choose a condition">' + D.items.map(function (o) { return '<button type="button" class="chip-b" data-id="' + o.id + '">' + esc(o.label) + '</button>'; }).join('') + '</div><div class="card cb-card" aria-live="polite"></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function show(id) {
      var o = find(D.items, id); press($$('.chip-b', host), function (b) { return b.dataset.id === o.id; });
      var c = $('.cb-card', host); c.style.cssText = sevVars(o.sev);
      c.innerHTML = '<div class="cg-2"><div class="cb-pic">' + vessel(o.pic) + '<div class="cb-rs">' + risk('Bleeding', o.bleed, 'bl') + risk('Clotting', o.clot, 'cl') + '</div></div><div><h3 class="cb-t">' + esc(o.title) + '</h3><p>' + o.text + '</p><div class="cb-g">' +
        PART.map(function (p) { var v = o.g[p[0]], bad = v[0] !== 'nl'; return '<div class="cb-p ' + v[0] + '"><svg viewBox="0 0 18 18" aria-hidden="true">' + p[3] + '</svg><span><small>' + p[1] + '</small><b>' + (bad ? (v[0] === 'low' ? '↓ ' : v[0] === 'high' ? '↑ ' : '↕ ') : '') + esc(v[1]) + '</b></span></div>'; }).join('') + '</div></div></div>';
    }
    $$('.chip-b', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(D.start || D.items[0].id);
  }

  /* ------------------------------------------------------------ 2) labpat: six results, one pattern */
  function smear(m) {
    var s = '', i, n = 0, pts = [[60, 26], [36, 38], [84, 36], [58, 50], [24, 62], [84, 62], [44, 74], [68, 80], [100, 54], [54, 98], [82, 98], [30, 88]];
    pts.forEach(function (q, k) {
      if (m.frag && k % 2) { s += '<path class="sm-r fr" transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + (k * 67) + ')" d="' + (k % 4 === 1 ? 'M-9 4Q-8-9 1-8Q10-6 9 4L4-1L-4 0Z' : 'M-8 6L1-8L8 6Q0 2-8 6Z') + '"/>'; return; }
      s += '<circle class="sm-r" cx="' + q[0] + '" cy="' + q[1] + '" r="10"/><circle class="sm-i" cx="' + q[0] + '" cy="' + q[1] + '" r="4.4"/>' + (m.target && k % 3 === 0 ? '<circle class="sm-r" cx="' + q[0] + '" cy="' + q[1] + '" r="2"/>' : '');
    });
    [[46, 58], [72, 48], [48, 24], [70, 66], [36, 50], [94, 78], [58, 64], [42, 88], [92, 46]].slice(0, m.plt).forEach(function (q) { s += '<circle class="sm-p" cx="' + q[0] + '" cy="' + q[1] + '" r="' + (m.big ? 5 : 3) + '"/>'; });
    return '<svg class="sm" viewBox="0 0 120 120" aria-hidden="true"><defs><clipPath id="smc"><circle cx="60" cy="60" r="56"/></clipPath></defs><circle cx="60" cy="60" r="56" class="sm-bg"/><g clip-path="url(#smc)">' + s + '</g><circle cx="60" cy="60" r="56" class="sm-rim"/></svg>';
  }
  var LAB = [['plt', 'Platelets', 'Plt'], ['pt', 'PT / INR', 'INR'], ['ptt', 'aPTT', 'aPTT'], ['fib', 'Fibrinogen', 'Fib'], ['dd', 'D-dimer', 'D-d']];
  function LabPat(host, data) {
    var D = data.labpat, all = false, cur = D.items[0].id; host.classList.add('cg');
    host.innerHTML = '<div class="card"><div class="seg lp-seg" role="group" aria-label="View"><button type="button" class="seg-b" data-a="0"><b>One at a time</b></button><button type="button" class="seg-b" data-a="1"><b>All in one table</b></button></div><div class="lp-b"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function show() {
      press($$('.lp-seg .seg-b', host), function (b) { return (b.dataset.a === '1') === all; });
      var B = $('.lp-b', host);
      if (all) {
        B.innerHTML = '<table class="lp-t"><thead><tr><th scope="col"><span class="sr-only">Condition</span></th>' + LAB.map(function (l) { return '<th scope="col"><abbr title="' + l[1] + '">' + l[2] + '</abbr></th>'; }).join('') + '<th scope="col">Smear</th></tr></thead><tbody>' +
          D.items.map(function (o) { return '<tr><th scope="row">' + esc(o.label) + '</th>' + LAB.map(function (l) { var v = o.v[l[0]]; return '<td class="' + v[0] + '"><b aria-hidden="true">' + ARW[v[0]] + '</b><span class="sr-only">' + WORD[v[0]] + '</span></td>'; }).join('') + '<td class="' + (o.smear.frag ? 'dn' : 'nl') + '"><small>' + esc(o.st) + '</small></td></tr>'; }).join('') + '</tbody></table><p class="lp-k">↓ low · ↑ high · = normal · ↕ varies</p>';
        return;
      }
      var o = find(D.items, cur);
      B.innerHTML = '<div class="cg-chips" role="group" aria-label="Choose a condition">' + D.items.map(function (x) { return '<button type="button" class="chip-b" data-id="' + x.id + '" aria-pressed="' + (x.id === cur) + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="lp-1" aria-live="polite"><div class="lp-s">' + smear(o.smear) + '<small>' + esc(o.sm) + '</small></div><div class="lp-g">' +
        LAB.map(function (l) { var v = o.v[l[0]]; return '<div class="lp-v ' + v[0] + '"><small>' + l[1] + '</small><b><span aria-hidden="true">' + ARW[v[0]] + '</span> ' + esc(v[1]) + '</b></div>'; }).join('') + '</div></div><p class="lp-l" style="' + sevVars(o.sev) + '">' + o.line + '</p>';
      $$('.cg-chips .chip-b', B).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; show(); $('.cg-chips [data-id="' + cur + '"]', host).focus({ preventScroll: true }); }); });
    }
    $$('.lp-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { all = b.dataset.a === '1'; show(); }); });
    show();
  }

  /* ------------------------------------------------------------ 3) score: tap one answer per row */
  function total(vals, items) { return items.reduce(function (t, it) { return t + (vals[it.id] == null ? 0 : it.opts[vals[it.id]].v); }, 0); }
  function band(t, bands) { var r = bands[0]; bands.forEach(function (b) { if (t >= b.min) r = b; }); return r; }
  function Score(host, data) {
    var D = data.score, vals = {}, say = '', max = D.items.reduce(function (m, it) { return m + Math.max.apply(null, it.opts.map(function (o) { return o.v; })); }, 0);
    host.classList.add('cg');
    host.innerHTML = '<div class="card sc' + (D.tall ? ' tall' : '') + '"><h3 class="eyebrow">' + icon(D.icon || 'gauge') + ' ' + esc(D.title) + '</h3>' + (D.intro ? '<p class="cg-in">' + D.intro + '</p>' : '') +
      (D.presets ? '<div class="cg-chips" role="group" aria-label="Load a patient">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b sc-pre" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') +
      D.items.map(function (it) { return '<div class="sc-r" role="group" aria-label="' + esc(it.label) + '"><b>' + icon(it.icon) + ' ' + esc(it.label) + '</b><div class="sc-o" style="--n:' + it.opts.length + '">' + it.opts.map(function (o, i) { return '<button type="button" data-k="' + it.id + '" data-i="' + i + '"><em>' + o.v + '</em><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div></div>'; }).join('') +
      '<div class="sc-out" aria-live="polite"></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</div>';
    function show() {
      var t = total(vals, D.items), left = D.items.filter(function (it) { return vals[it.id] == null; }).length, b = band(t, D.bands), o = $('.sc-out', host);
      press($$('.sc-o button', host), function (x) { return vals[x.dataset.k] === +x.dataset.i; });
      o.style.cssText = sevVars(left ? 'info' : b.sev);
      o.innerHTML = '<div class="sc-n"><b>' + t + '</b><small>of ' + max + '</small></div><div><strong>' + (left ? (left === D.items.length ? 'Tap one box in each row' : left + ' row' + (left > 1 ? 's' : '') + ' to go') : esc(b.label)) + '</strong>' + (left ? '' : '<p>' + b.text + '</p>') + (say ? '<p class="sc-say">' + say + '</p>' : '') + '</div>';
      press($$('.sc-pre', host), function (x) { return D.presets[+x.dataset.i].say === say; });
    }
    $$('.sc-o button', host).forEach(function (b) { b.addEventListener('click', function () { vals[b.dataset.k] = +b.dataset.i; say = ''; show(); }); });
    $$('.sc-pre', host).forEach(function (b) { b.addEventListener('click', function () { var p = D.presets[+b.dataset.i]; vals = Object.assign({}, p.vals); say = p.say; show(); }); });
    show();
  }

  /* ------------------------------------------------------------ 4) hunt: heparin hides in this room */
  var ART = {
    bag: '<path d="M-13-20h26q4 0 4 4v26q0 9-9 9h-16q-9 0-9-9v-26q0-4 4-4z" class="h-bag"/><path d="M-17 0h34v10q0 9-9 9h-16q-9 0-9-9z" class="h-fl"/><path d="M0 19v13" class="h-ln"/>',
    pbag: '<path d="M-16-21h32q5 0 5 5v27q0 9-9 9h-24q-9 0-9-9v-27q0-5 5-5z" class="h-pb"/><path d="M-9-14h18v26h-18z" class="h-bag"/><circle cx="13" cy="15" r="6" class="h-ga"/><path d="M0 20v12" class="h-rl"/>',
    mar: '<rect x="-27" y="-20" width="54" height="36" rx="4" class="h-sc"/><path d="M-20-11h28M-20-3h36M-20 5h22" class="h-tx"/><path d="M-8 16v7h16v-7" class="h-tx"/>',
    cvc: '<path d="M-14 12C-6 2 2 2 8-2" class="h-bl"/><path d="M8-2l12-8M8-2l14 0M8-2l12 8" class="h-lum"/><circle cx="21" cy="-11" r="3.4" fill="#1971c2"/><circle cx="23" cy="-2" r="3.4" fill="#fff" stroke="#52637a"/><circle cx="21" cy="7" r="3.4" fill="#7048e8"/>',
    hd: '<path d="M-14 12C-6 4-2 0 4-2" class="h-wh"/><path d="M4-2l14-9M4-2l15 6" class="h-wh2"/><circle cx="20" cy="-12" r="4.6" fill="#e03131"/><circle cx="21" cy="5" r="4.6" fill="#1971c2"/>',
    scd: '<rect x="-24" y="-13" width="48" height="12" rx="5" class="h-scd"/><rect x="-24" y="3" width="48" height="12" rx="5" class="h-scd"/><path d="M-12-13v12M0-13v12M12-13v12M-12 3v12M0 3v12M12 3v12" class="h-scl"/>',
    fluA: '<rect x="-7" y="-15" width="14" height="28" rx="2" class="h-sy"/><rect x="-7" y="-2" width="14" height="15" class="h-b1"/><path d="M0-15v-7M-7 18h14M0 13v5" class="h-tx"/>',
    fluB: '<rect x="-7" y="-15" width="14" height="28" rx="2" class="h-sy"/><rect x="-7" y="-2" width="14" height="15" class="h-b2"/><path d="M0-15v-7M-7 18h14M0 13v5" class="h-tx"/>',
    vial: '<rect x="-11" y="-10" width="22" height="28" rx="4" class="h-vi"/><rect x="-7" y="-18" width="14" height="8" rx="2" fill="#7048e8"/><path d="M-11 0h22v10h-22z" fill="#fff"/><path d="M-7 5h14" class="h-tx"/>',
    pen: '<rect x="-6" y="-14" width="12" height="26" rx="2" class="h-sy"/><path d="M0-14v-10" class="h-tx"/><rect x="-6" y="-6" width="12" height="18" fill="#ffd8a8"/><path d="M-8 18h16M0 12v6" class="h-tx"/>'
  };
  function room() {
    return '<rect width="360" height="330" class="h-w"/><rect y="222" width="360" height="108" class="h-fr"/>' +
      '<path d="M88 18v206M22 24h134M66 224h44" class="h-po"/><rect x="180" y="16" width="70" height="46" rx="6" class="h-mo"/><path d="M186 42h14l5-14 7 22 5-8h27" class="h-ec"/>' +
      '<rect x="30" y="176" width="312" height="22" rx="7" class="h-be"/><path d="M42 198v22M330 198v22" class="h-po"/><rect x="34" y="108" width="12" height="82" rx="5" class="h-po2"/><path d="M46 146q28-10 48 6v26h-48z" fill="#fff" stroke="#c5d0dc"/>' +
      '<circle cx="82" cy="140" r="20" class="h-sk"/><path d="M63 134q5-19 23-16q14 3 15 14q-18-8-38 2z" fill="#7a5a44"/><path d="M76 144h5M88 144h5M80 152q5 3 9 0" class="h-fa"/>' +
      '<path d="M104 146q38-14 82-8l134 18q14 3 14 14v8h-234q-6-22 4-32z" class="h-bk"/><path d="M104 146q24-9 48-10l4 42h-56q-6-22 4-32z" class="h-gw"/>' +
      '<rect x="14" y="246" width="332" height="66" rx="8" class="h-tr"/>';
  }
  function Hunt(host, data) {
    var D = data.hunt, seen = {}, need = D.items.filter(function (i) { return i.hit; }).length; host.classList.add('cg');
    host.innerHTML = '<div class="card hu"><h3 class="eyebrow">' + icon('search') + ' ' + esc(D.title || 'Find the hidden heparin') + '<span class="hu-n" aria-live="polite"></span></h3><p class="cg-in">' + D.intro + '</p><div class="hu-r"><svg viewBox="0 0 360 330" aria-hidden="true">' + room() +
      D.items.map(function (i) { return '<g transform="translate(' + i.x + ' ' + i.y + ')">' + (ART[i.art] || '') + '</g>'; }).join('') + '</svg>' +
      D.items.map(function (i) { return '<button type="button" data-id="' + i.id + '" style="left:' + (i.x / 3.6).toFixed(2) + '%;top:' + (i.y / 3.3).toFixed(2) + '%" aria-label="Check: ' + esc(i.tag) + '"></button><span class="hu-t" aria-hidden="true" style="left:' + (i.x / 3.6).toFixed(2) + '%;top:' + ((i.y + (i.ty || 34)) / 3.3).toFixed(2) + '%">' + esc(i.tag) + '</span>'; }).join('') +
      '</div><div class="hu-o" aria-live="polite"><p>' + icon('hand') + ' Tap an item to read its label.</p></div><div class="hu-b"><button type="button" class="btn btn-ghost hu-all">Show me</button><button type="button" class="btn btn-ghost hu-re">' + icon('refresh') + ' Start over</button></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var out = $('.hu-o', host);
    function got() { return D.items.filter(function (i) { return i.hit && seen[i.id]; }).length; }
    function paint() {
      $('.hu-n', host).textContent = got() + ' / ' + need;
      $$('.hu-r button', host).forEach(function (b) { var i = find(D.items, b.dataset.id), s = seen[i.id]; b.className = s ? (i.hit ? 'hit' : 'ok') : ''; b.innerHTML = s ? icon(i.hit ? 'x' : 'check') : ''; });
    }
    function line(i) { return '<p class="' + (i.hit ? 'bad' : 'good') + '"><b>' + (i.hit ? 'Heparin. ' : 'Safe. ') + esc(i.name) + '.</b> ' + i.why + '</p>'; }
    $$('.hu-r button', host).forEach(function (b) { b.addEventListener('click', function () { var i = find(D.items, b.dataset.id); seen[i.id] = 1; paint(); out.innerHTML = line(i) + (got() === need ? '<p class="fin">' + D.done + '</p>' : ''); }); });
    $('.hu-all', host).addEventListener('click', function () { D.items.forEach(function (i) { if (i.hit) seen[i.id] = 1; }); paint(); out.innerHTML = '<ul>' + D.items.filter(function (i) { return i.hit; }).map(function (i) { return '<li><b>' + esc(i.name) + '</b></li>'; }).join('') + '</ul><p class="fin">' + D.done + '</p>'; });
    $('.hu-re', host).addEventListener('click', function () { seen = {}; paint(); out.innerHTML = '<p>' + icon('hand') + ' Tap an item to read its label.</p>'; });
    paint();
  }

  /* ------------------------------------------------------------ 5) reverse: drug on the left, antidote on the right */
  function Reverse(host, data) {
    var D = data.reverse; host.classList.add('cg');
    host.innerHTML = '<div class="card">' + (D.intro ? '<p class="cg-in">' + D.intro + '</p>' : '') + '<div class="rv"><div class="rv-l" role="group" aria-label="Choose the blood thinner">' + D.items.map(function (o) { return '<button type="button" data-id="' + o.id + '">' + icon(o.icon) + '<span><b>' + esc(o.label) + '</b>' + (o.sub ? '<small>' + esc(o.sub) + '</small>' : '') + '</span></button>'; }).join('') + '</div><div class="rv-r" aria-live="polite"></div></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + (D.then ? '<h3 class="eyebrow rv-n">' + icon('blood') + ' ' + esc(D.then) + '</h3>' : '');
    function show(id) {
      var o = find(D.items, id); press($$('.rv-l button', host), function (b) { return b.dataset.id === o.id; });
      $('.rv-r', host).innerHTML = '<small>' + esc(o.label) + ' + major bleeding</small><h4>' + o.anti + '</h4><p>' + o.how + '</p><p class="w">' + icon('eye') + '<span>' + o.watch + '</span></p>';
    }
    $$('.rv-l button', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(D.items[0].id);
  }

  /* ------------------------------------------------------------ 6) pair: two look-alikes, tap a row for the reason */
  function Pair(host, data) {
    var D = data.pair, open = -1; host.classList.add('cg');
    host.innerHTML = '<div class="card pr"><div class="pr-h">' + D.cols.map(function (c) { return '<div style="--pc:' + c.color + '"><b>' + esc(c.label) + '</b><small>' + esc(c.sub) + '</small></div>'; }).join('') + '</div>' + D.rows.map(function (r, i) {
      return '<div class="pr-r"><button type="button" aria-expanded="false" data-i="' + i + '"><span class="pr-l">' + (r.icon ? icon(r.icon) + ' ' : '') + esc(r.label) + '<i aria-hidden="true">why?</i></span>' + r.cells.map(function (c, k) { return '<span class="pr-x" style="--pc:' + D.cols[k].color + '">' + c + '</span>'; }).join('') + '</button><p hidden>' + r.why + '</p></div>';
    }).join('') + '</div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    $$('.pr-r button', host).forEach(function (b) { b.addEventListener('click', function () {
      open = open === +b.dataset.i ? -1 : +b.dataset.i;
      $$('.pr-r', host).forEach(function (r, k) { $('button', r).setAttribute('aria-expanded', k === open ? 'true' : 'false'); $('p', r).hidden = k !== open; });
    }); });
  }

  reg('clotbal', ClotBal, 'clotbal'); reg('labpat', LabPat, 'labpat'); reg('score', Score, 'score');
  reg('hunt', Hunt, 'hunt'); reg('reverse', Reverse, 'reverse'); reg('pair', Pair, 'pair');
  window.CoagUI = { total: total, band: band };
})();
