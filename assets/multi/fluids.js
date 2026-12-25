/*
 * Fluid and electrolyte lesson components. Load after shock.js, cardio.js, lesson.js, endo.js, ngt.js, icp.js, tbi.js and sepsis.js, before the data file.
 * All drawings are original. Numbers come from the data file; the sums are here, in one place:
 *   total osmolality = 2 x Na + glucose / 18 + BUN / 2.8     effective (pulls water) = 2 x Na + glucose / 18     corrected Na = Na + 1.6 x (glucose - 100) / 100
 *   potassium per hour = mEq per liter x mL per hour / 1000, all bags added
 *
 *   flrooms  { items:[{id, label, sub, icon, col, ml (poured), mag? (drawn bigger), room:[cell, between, vessel] (mL), sev, head, text (html), rows:[[icon, key, html, 'do'|'nv'?]]}], note? }   three water rooms
 *   flwet    { bands:[{to (kg), label, sev, head, rows}], base (kg), note? }                         dry <-> wet slider: body, weight, signs
 *   flton    { presets:[{label, icon, v:{na, glu, bun}, say (html)}], note? }                         cell in a bath: swells or shrinks
 *   flboard  { ions:[{id, sym, name, unit, normal, col, lo:{...}, hi:{...}}], note? }                  side = {word, sev, ecg:{t, u, st, pr, qrs, p}|null, ecgt, rows, speed:{big, unit, text (html)}, trap (html)}
 *   flk      { presets:[{label, icon, bags:[{c (mEq/L), r (mL/h)}, ...]}], names:[text], note? }        add all the potassium going in per hour
 *   flrefeed { plans:[{label, icon, lev:[[P, K, Mg] per day 0-7] (0..1), say:[{to, sev, head, text (html)}]}], note? }   sketch, no lab values
 *   flmatch  { ask, items:[{icon, loss, o:[text], a, why (html)}] }                                     which salt goes with which loss
 */
(function () {
  'use strict';
  var S = window.ShockUI; if (!S) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon, clamp = U.clamp;
  U.addIcons({
    flup: '<path d="M12 21V4M5 11l7-7 7 7"/>',
    fldrip: '<path d="M8 2h8v8a4 4 0 0 1-8 0zM12 14v3"/><path d="M12 18.500c-1.300 1.500-1.300 3.500 0 3.500s1.300-2 0-3.500z"/>',
    flrooms: '<rect x="2" y="5" width="9" height="15" rx="2"/><rect x="13" y="5" width="5" height="15" rx="1.500"/><path d="M21 5v15M2 12h9M13 10h5"/>',
    flkg: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9a5 5 0 0 1 8 0zM12 9l1.500-2"/>',
    flsalt: '<path d="M8 8h8l2 13H6zM8 8a4 4 0 0 1 8 0M10.500 5.500h.01M13.500 5.500h.01"/>',
    flsign: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
    flfood: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-3 2-3 8 0 9v9"/>',
    flcell: '<circle cx="12" cy="12" r="6"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>',
    flswell: '<ellipse cx="12" cy="14" rx="8" ry="6"/><path d="M6 6l2 2M12 3v3M18 6l-2 2"/>'
  });
  function on(h, s, f) { $$(s, h).forEach(function (b) { b.addEventListener('click', function () { f(b); }); }); }
  function press(l, f) { l.forEach(function (b) { b.setAttribute('aria-pressed', f(b) ? 'true' : 'false'); }); }
  function note(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }
  function row(r) { return '<div class="tb-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p><b>' + esc(r[1]) + ':</b> ' + r[2] + '</p></div>'; }
  function verdict(sev, head, text) { return '<div class="tb-v" style="' + sevVars(sev) + '">' + icon({ normal: 'check', info: 'info' }[sev] || 'warn') + '<div><b>' + esc(head) + '</b> ' + (text || '') + '</div></div>'; }
  function btns(l) { return l.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join(''); }
  function sg(n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); }
  function effOsm(v) { return 2 * v.na + v.glu / 18; }
  function totOsm(v) { return effOsm(v) + v.bun / 2.8; }
  function corrNa(v) { return v.na + 1.6 * Math.max(0, v.glu - 100) / 100; }
  function kRate(bags) { return bags.reduce(function (a, b) { return a + b.c * b.r / 1000; }, 0); }

  /* ---------------------------------------------------------------- three rooms */
  var R = [{ x: 8, w: 150, t: 'In the cells' }, { x: 170, w: 92, t: 'Between' }, { x: 274, w: 48, t: 'Vessel' }], FL = 196, LV = 116;
  function tanks(q) {
    var o = '<svg class="fl-t" viewBox="0 0 330 208" aria-hidden="true">';
    R.forEach(function (r, i) {
      var ml = q.room[i] * (q.mag || 1), h = ml * 5 / r.w, top = LV - Math.max(0, h), base = i === 2 ? '#e8707a' : '#74b9ea';
      o += '<rect x="' + r.x + '" y="' + (h < 0 ? LV - h : LV) + '" width="' + r.w + '" height="' + (FL - LV + Math.min(0, h)) + '" fill="' + base + '"/>';
      if (h > 0.5) o += '<rect class="ad" x="' + r.x + '" y="' + top.toFixed(1) + '" width="' + r.w + '" height="' + h.toFixed(1) + '" fill="' + q.col + '"/>';
      if (h < -0.5) o += '<rect x="' + (r.x + 1.5) + '" y="' + LV + '" width="' + (r.w - 3) + '" height="' + (-h).toFixed(1) + '" fill="#fff" stroke="#c92a2a" stroke-width="2" stroke-dasharray="5 4"/>';
      o += '<path d="M' + r.x + ' 26v' + (FL - 26) + 'h' + r.w + 'v-' + (FL - 26) + '" fill="none" stroke="' + (i === 2 ? '#a61e2b' : '#33475f') + '" stroke-width="4" stroke-linejoin="round"/><text x="' + (r.x + r.w / 2) + '" y="' + (h < 0 ? LV - h + 26 : 166) + '">' + ['2/3', '1/4', '1/12'][i] + '</text>';
    });
    if (q.room[0] < 0) o += '<path class="ar" d="M132 ' + (LV + 12) + 'h34"/><path class="ah" d="M164 ' + (LV + 5) + 'l12 7-12 7z"/>';
    return o + '<path d="M298 2v22" stroke="' + q.col + '" stroke-width="7" stroke-linecap="round" class="po"/></svg>';
  }
  function Rooms(host, data) {
    var D = data.flrooms; host.classList.add('tb', 'flx');
    host.innerHTML = '<div class="card"><div class="fl-b3" role="group" aria-label="Pick a fluid">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '"><i style="background:' + x.col + '"></i><span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="fl-ti"></div><div class="fl-lb"></div><div class="fl-o" aria-live="polite"></div></div>' + note(D);
    function show(i) {
      var q = D.items[i]; press($$('.fl-b3 button', host), function (b) { return +b.dataset.i === i; });
      $('.fl-ti', host).innerHTML = '<p class="fl-po"><b>Pour in ' + (q.ml === 1000 ? '1 liter' : q.ml + ' mL') + '</b> <span>' + esc(q.sub) + '</span></p>' + tanks(q);
      $('.fl-lb', host).innerHTML = R.map(function (r, k) { return '<div class="' + (q.room[k] < 0 ? 'neg' : q.room[k] === Math.max.apply(0, q.room) ? 'top' : '') + '"><small>' + r.t + '</small><b>' + sg(q.room[k]) + ' mL</b></div>'; }).join('');
      $('.fl-o', host).innerHTML = verdict(q.sev, q.head, q.text) + q.rows.map(row).join('');
    }
    on(host, '.fl-b3 button', function (b) { show(+b.dataset.i); }); show(D.start || 0);
  }

  /* ---------------------------------------------------------------- dry or wet */
  function person(kg) {
    var d = clamp(-kg / 5, 0, 1), w = clamp(kg / 7, 0, 1), sk = d > 0.3 ? '#e9cdb6' : '#f3cfae', an = 11 + 9 * w, nv = 1.5 + 6 * w, uh = clamp(20 - 17 * d + 6 * w, 3, 26), uc = d > 0.5 ? '#b8690a' : d > 0.15 ? '#dd9a12' : '#f2d357';
    return '<svg class="fl-p" viewBox="0 0 320 226" aria-hidden="true">' +
      '<path d="M106 222l4-86c-20 4-28 24-34 56l-12-4c6-44 20-70 44-74l20-6v-14h24v14l20 6c24 4 38 30 44 74l-12 4c-6-32-14-52-34-56l4 86z" fill="' + sk + '"/>' +
      '<ellipse cx="140" cy="56" rx="30" ry="37" fill="' + sk + '"/><path d="M111 46c2-30 56-30 58 0-10-14-46-14-58 0z" fill="#5b4636"/>' +
      '<ellipse cx="128" cy="' + (57 + 2 * d) + '" rx="' + (7 + 2 * d) + '" ry="' + (4.5 + 3 * d) + '" fill="#c79c7d" opacity="' + (0.8 * d) + '"/><ellipse cx="152" cy="' + (57 + 2 * d) + '" rx="' + (7 + 2 * d) + '" ry="' + (4.5 + 3 * d) + '" fill="#c79c7d" opacity="' + (0.8 * d) + '"/><circle cx="128" cy="56" r="3" fill="#25323f"/><circle cx="152" cy="56" r="3" fill="#25323f"/>' +
      '<path d="M130 76q10 ' + (3 - 4 * d) + ' 20 0" fill="none" stroke="' + (d > 0.3 ? '#a97b60' : '#b8574f') + '" stroke-width="3.5" stroke-linecap="round"/>' + (d > 0.3 ? '<path d="M134 74v4M140 74v5M146 74v4" stroke="#8a5a40" stroke-width="1.2"/>' : '') +
      '<path d="M151 112c3-10 2-16 0-22" fill="none" stroke="#3b5bdb" stroke-width="' + nv.toFixed(1) + '" stroke-linecap="round" opacity="' + (0.35 + 0.65 * w).toFixed(2) + '"/>' +
      '<path d="M136 126c-14 2-22 20-22 44 0 10 22 6 22-8zM144 126c14 2 22 20 22 44 0 10-22 6-22-8z" fill="#f2b8c0" stroke="#b9707c" stroke-width="1.5"/>' + (w > 0.15 ? '<path d="M115 ' + (174 - 34 * w) + 'h21v24c-3 12-22 14-22 2zM165 ' + (174 - 34 * w) + 'h-21v24c3 12 22 14 22 2z" fill="#3b82d6" opacity=".7"/>' : '') +
      '<g transform="translate(212 0)"><text x="44" y="16">vessel</text><rect x="26" y="22" width="36" height="60" rx="10" fill="#fdecec" stroke="#a61e2b" stroke-width="3"/><rect x="28" y="' + (80 - clamp(38 + 3.2 * kg, 14, 56)).toFixed(1) + '" width="32" height="' + clamp(38 + 3.2 * kg, 14, 56).toFixed(1) + '" rx="8" fill="#e03131"/>' +
      '<text x="20" y="110">ankle</text><path d="M' + (22 - an) + ' 116v52c0 8-2 12-2 18h' + (2 * an + 16) + 'c4-8-6-14-14-18v-52z" fill="' + sk + '" stroke="#b98d6c" stroke-width="1.5"/>' + (w > 0.3 ? '<ellipse cx="22" cy="150" rx="6" ry="5" fill="#c79c7d" opacity=".75"/>' : '') +
      '<text x="80" y="110">urine</text><path d="M66 118h28v40a6 6 0 0 1-6 6H72a6 6 0 0 1-6-6z" fill="#fff" stroke="#33475f" stroke-width="2.5"/><rect x="68" y="' + (161 - uh * 1.3).toFixed(1) + '" width="24" height="' + (uh * 1.3).toFixed(1) + '" rx="3" fill="' + uc + '"/></g></svg>';
  }
  function Wet(host, data) {
    var D = data.flwet, r, last; host.classList.add('tb', 'flx');
    host.innerHTML = '<div class="card"><div class="fl-dw"><div class="fl-pp"></div><div class="fl-kg"><small>Today’s weight</small><b></b><span></span></div></div><div class="tb-rng"><button type="button" class="tb-pm" data-d="-1" aria-label="Drier">−</button><input type="range" class="rng-neu" min="-6" max="8" step="0.5" value="0" aria-label="Weight change in kg"><button type="button" class="tb-pm" data-d="1" aria-label="Wetter">+</button></div><div class="fl-ends"><span>Dry</span><span>Wet</span></div><div class="fl-o" aria-live="polite"></div></div>' + note(D);
    r = $('input', host);
    function draw() {
      var k = +r.value, b = D.bands.filter(function (q) { return k <= q.to; })[0]; $('.fl-pp', host).innerHTML = person(k); $('.fl-kg b', host).textContent = (D.base + k).toFixed(1) + ' kg'; $('.fl-kg span', host).textContent = k ? sg(k) + ' kg = about ' + Math.abs(k) + ' L ' + (k > 0 ? 'more' : 'less') + ' water' : 'his normal'; r.setAttribute('aria-valuetext', sg(k) + ' kg, ' + b.label);
      if (b !== last) { last = b; $('.fl-o', host).innerHTML = verdict(b.sev, b.label + '.', b.head) + b.rows.map(row).join(''); }
    }
    r.addEventListener('input', draw); on(host, '.tb-pm', function (b) { r.value = +r.value + +b.dataset.d; draw(); }); draw();
  }

  /* ---------------------------------------------------------------- tonicity */
  function Ton(host, data) {
    var D = data.flton, v = {}, F = [['na', 'Na⁺', 105, 170, 1], ['glu', 'Glucose', 60, 1000, 20], ['bun', 'BUN', 5, 120, 5]], say = ''; host.classList.add('tb', 'flx');
    host.innerHTML = '<div class="card"><div class="fl-b3" role="group" aria-label="Load a patient">' + btns(D.presets) + '</div><div class="fl-two"><div class="fl-ce"></div><div class="fl-gr"></div></div>' + F.map(function (f) { return '<label class="fl-rl"><span>' + f[1] + '</span><b data-v="' + f[0] + '"></b></label><div class="tb-rng"><button type="button" class="tb-pm" data-f="' + f[0] + '" data-d="-1" aria-label="' + f[1] + ' down">−</button><input type="range" class="rng-neu" data-f="' + f[0] + '" min="' + f[2] + '" max="' + f[3] + '" step="1" aria-label="' + f[1] + '"><button type="button" class="tb-pm" data-f="' + f[0] + '" data-d="1" aria-label="' + f[1] + ' up">+</button></div>'; }).join('') + '<div class="fl-o" aria-live="polite"></div></div>' + note(D);
    function draw() {
      var e = Math.round(effOsm(v)), t = Math.round(totOsm(v)), c = corrNa(v), r = clamp(44 - (e - 285) * 0.42, 24, 58), i, o = '', sw = e < 275, sh = e > 295;
      var nd = Math.round(clamp((v.na - 100) / 3.2, 2, 22)), ng = Math.round(clamp((v.glu - 60) / 55, 0, 17)), P = []; for (i = 0; i < 60; i++) { var a = i * 2.39996, q = 73 + (i * 37 % 13), x = 80 + q * Math.cos(a) * 0.98, y = 80 + q * Math.sin(a) * 0.98; if (x > 8 && x < 152 && y > 8 && y < 152) P.push([x, y]); }
      for (i = 0; i < nd && i < P.length; i++) o += '<circle cx="' + P[i][0].toFixed(1) + '" cy="' + P[i][1].toFixed(1) + '" r="4" fill="#e8590c"/>'; for (i = 0; i < ng && nd + i < P.length; i++) { var g = P[nd + i]; o += '<rect x="' + (g[0] - 3.5).toFixed(1) + '" y="' + (g[1] - 3.5).toFixed(1) + '" width="7" height="7" fill="#7048e8"/>'; }
      var ars = ''; if (sw || sh) [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(function (d) { var A = sw ? r + 18 : r + 1, B = sw ? r - 1 : r + 14; ars += '<g transform="rotate(' + (Math.atan2(d[1], d[0]) * 180 / Math.PI) + ' 80 80)"><path d="M' + (80 + A) + ' 80H' + (80 + B) + '" stroke="#0b4a8a" stroke-width="4"/><path d="M' + (80 + B + (sw ? 0 : 1)) + ' 74l' + (sw ? -9 : 9) + ' 6 ' + (sw ? 9 : -9) + ' 6z" fill="#0b4a8a"/></g>'; });
      $('.fl-ce', host).innerHTML = '<svg viewBox="0 0 160 160" aria-hidden="true"><rect x="2" y="2" width="156" height="156" rx="18" fill="#ffe9e9" stroke="#e8a0a6" stroke-width="2"/>' + o + '<circle cx="80" cy="80" r="' + r.toFixed(1) + '" fill="#bfe0f7" stroke="' + (sw ? '#c92a2a' : sh ? '#b35c00' : '#2f7fb8') + '" stroke-width="4"/><circle cx="80" cy="80" r="' + (r * 0.3).toFixed(1) + '" fill="#6f8fd8"/>' + ars + '</svg><p class="fl-lg"><i class="n"></i>sodium <i class="g"></i>sugar</p>';
      function rw(l, x, u, k) { return '<div class="' + (k || '') + '"><small>' + l + '</small><b>' + x + '</b> <em>' + u + '</em></div>'; }
      $('.fl-gr', host).innerHTML = rw('Pull on water', e, 'normal 275–295', sw ? 'bad' : sh ? 'war' : 'ok') + rw('Total osmolality', t, 'lab number') + rw('Sodium, corrected for sugar', c.toFixed(1), 'mEq/L');
      F.forEach(function (f) { $('[data-v="' + f[0] + '"]', host).textContent = v[f[0]]; $('input[data-f="' + f[0] + '"]', host).value = v[f[0]]; });
      var T = sw ? ['critical', 'Water goes in. Cells swell.', 'In the brain: headache, confusion, seizure.'] : sh ? ['severe', 'Water comes out. Cells shrink.', 'In the brain: thirst, confusion, small vessels can tear.'] : v.na < 135 && v.glu > 200 ? ['moderate', 'Low sodium, but the cell does not swell.', 'The sugar pulled water into the blood and thinned the sodium.'] : v.bun > 40 && t > 295 ? ['moderate', 'High osmolality, but no pull.', 'Urea walks through the cell wall.'] : ['normal', 'Water stays where it is.', ''];
      $('.fl-o', host).innerHTML = verdict(T[0], T[1], T[2] + (say ? ' ' + say : ''));
    }
    function load(i) { var q = D.presets[i], k; for (k in q.v) v[k] = q.v[k]; say = q.say; press($$('.fl-b3 button', host), function (b) { return +b.dataset.i === i; }); draw(); }
    function own() { say = ''; press($$('.fl-b3 button', host), function () { return false; }); draw(); }
    on(host, '.fl-b3 button', function (b) { load(+b.dataset.i); });
    $$('input', host).forEach(function (q) { q.addEventListener('input', function () { v[q.dataset.f] = +q.value; own(); }); });
    on(host, '.tb-pm', function (b) { var f = F.filter(function (q) { return q[0] === b.dataset.f; })[0]; v[f[0]] = clamp(v[f[0]] + f[4] * b.dataset.d, f[2], f[3]); own(); }); load(D.start || 0);
  }

  /* ---------------------------------------------------------------- the salt board */
  function ecg(e) {   // one beat, repeated: sums of bumps. e = {p, pr, qrs, st (flat part, s), t, tw, u}
    var q = Object.assign({ p: 1, pr: 0.16, qrs: 1, st: 0.1, t: 3, tw: 1, u: 0 }, e), W = 200, B = 100, d = '', x;
    function bump(z, m, s, a) { return a * Math.exp(-(z - m) * (z - m) / (2 * s * s)); }
    for (x = 0; x <= W; x += 1) { var z = (x % B) / B, r0 = 0.12 + q.pr, te = r0 + 0.07 * q.qrs + q.st + 0.1; d += (x ? 'L' : 'M') + x + ' ' + (44 - 3.4 * (bump(z, 0.12, 0.022, q.p * 1.3) + bump(z, r0 - 0.028 * q.qrs, 0.009 * q.qrs, -1) + bump(z, r0, 0.011 * q.qrs, 9) + bump(z, r0 + 0.032 * q.qrs, 0.012 * q.qrs, -2.4) + bump(z, te, 0.034 * q.tw, q.t) + bump(z, te + 0.13, 0.028, q.u))).toFixed(1); }
    return '<svg class="fl-e" viewBox="0 0 200 58" aria-hidden="true"><path d="M0 14.500h200M0 29h200M0 43.500h200M30 0v58M60 0v58M90 0v58M120 0v58M150 0v58M180 0v58" stroke="#f3c6cb" stroke-width="1"/><path d="' + d + '" fill="none" stroke="#1b2733" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  }
  function Board(host, data) {
    var D = data.flboard, i = D.start || 0, h = 'lo'; host.classList.add('tb', 'flx');
    host.innerHTML = '<div class="card"><div class="fl-io" role="group" aria-label="Pick a salt">' + D.ions.map(function (x, k) { return '<button type="button" data-i="' + k + '" aria-label="' + esc(x.name) + '" style="--c:' + x.col + '"><b>' + x.sym + '</b><small>' + esc(x.name) + '</small></button>'; }).join('') + '</div><div class="fl-lh" role="group" aria-label="Low or high"><button type="button" data-h="lo">▼ LOW</button><div class="fl-nm"></div><button type="button" data-h="hi">▲ HIGH</button></div><div class="fl-bd" aria-live="polite"></div></div>' + note(D);
    function draw() {
      var x = D.ions[i], s = x[h]; press($$('.fl-io button', host), function (b) { return +b.dataset.i === i; }); press($$('.fl-lh button', host), function (b) { return b.dataset.h === h; });
      $('.fl-nm', host).innerHTML = '<small>normal</small><b>' + x.normal + '</b><small>' + x.unit + '</small>';
      $('.fl-bd', host).innerHTML = '<div class="fl-hd" style="' + sevVars(s.sev) + '"><b>' + esc(s.word) + '</b></div><div class="fl-tp"><div class="fl-ek">' + ecg(s.ecg || {}) + '<p><b>EKG:</b> ' + s.ecgt + '</p></div><div class="fl-sp"><div class="fl-sg"><b>' + s.speed.big + '</b><small>' + s.speed.unit + '</small></div><p>' + s.speed.text + '</p></div></div>' + s.rows.map(row).join('') + '<div class="tb-row nv">' + icon('warn') + '<p><b>Trap:</b> ' + s.trap + '</p></div>';
    }
    on(host, '.fl-io button', function (b) { i = +b.dataset.i; draw(); }); on(host, '.fl-lh button', function (b) { h = b.dataset.h; draw(); }); draw();
  }

  /* ---------------------------------------------------------------- potassium per hour */
  function KSum(host, data) {
    var D = data.flk, bags = [], cen = false; host.classList.add('tb', 'flx');
    host.innerHTML = '<div class="card"><div class="fl-b3" role="group" aria-label="Load an example">' + btns(D.presets) + '</div><div class="fl-bg"></div><div class="fl-li" role="group" aria-label="Which line?"><button type="button" data-c="0">Small vein</button><button type="button" data-c="1">Central line + monitor</button></div><div class="fl-ga"></div><div class="fl-o" aria-live="polite"></div></div>' + note(D);
    function draw() {
      var t = kRate(bags), lim = cen ? 20 : 10, bad = t > lim + 0.001, pf = t <= 20 && bags[2] && bags[2].r > (cen ? 250 : 113);   // phosphate bag, 15 mmol in 250 mL: at most 6.8 mmol/h in a small vein, 15 mmol/h by central line
      $('.fl-bg', host).innerHTML = bags.map(function (b, i) { return '<div><p><b>' + esc(D.names[i]) + '</b><span>' + b.c + ' mEq per liter</span></p><div class="fl-st"><button type="button" data-b="' + i + '" data-d="-25" aria-label="Slower">−</button><b>' + b.r + '<small> mL/h</small></b><button type="button" data-b="' + i + '" data-d="25" aria-label="Faster">+</button></div><strong>' + (b.c * b.r / 1000).toFixed(1) + '<small> mEq/h</small></strong></div>'; }).join('');
      $('.fl-ga', host).innerHTML = '<div class="fl-br"><i style="width:' + clamp(t / 40 * 100, 0, 100) + '%;background:' + (bad || pf ? '#c92a2a' : '#2f9e44') + '"></i><u style="left:' + lim / 40 * 100 + '%"></u></div><div class="fl-tt"><span>All bags: <b>' + t.toFixed(1) + ' mEq/h</b></span><span>usual limit ' + lim + '</span></div>';
      press($$('.fl-li button', host), function (b) { return (b.dataset.c === '1') === cen; });
      $('.fl-o', host).innerHTML = pf ? verdict('critical', 'Too fast for phosphate.', 'In a small vein: 6.8 mmol an hour at most. This bag needs at least 2¼ hours, about 110 mL/h. Slow the pump.') : bad ? verdict('critical', 'Too fast for this line.', t > 20 ? 'Over 20 an hour: stop and call the provider and pharmacy.' : 'Slow the pump or ask for a central line and a monitor.') : t === 0 ? verdict('info', 'No potassium is going in.', '') : verdict('normal', 'Within the usual limit.', cen ? 'Eyes on the monitor. Recheck K⁺ per protocol.' : 'Ask about burning. Check the vein often.');
      on(host, '.fl-st button', function (b) { var q = bags[+b.dataset.b]; q.r = clamp(q.r + +b.dataset.d, 0, q.c > 90 ? 300 : 1000); press($$('.fl-b3 button', host), function () { return false; }); draw(); var n = $$('.fl-st button', host).filter(function (z) { return z.dataset.b === b.dataset.b && z.dataset.d === b.dataset.d; })[0]; if (n) n.focus({ preventScroll: true }); });
    }
    function load(i) { bags = D.presets[i].bags.map(function (b) { return { c: b.c, r: b.r }; }); cen = !!D.presets[i].cen; press($$('.fl-b3 button', host), function (b) { return +b.dataset.i === i; }); draw(); }
    on(host, '.fl-b3 button', function (b) { load(+b.dataset.i); }); on(host, '.fl-li button', function (b) { cen = b.dataset.c === '1'; draw(); }); load(0);
  }

  /* ---------------------------------------------------------------- refeeding */
  function Refeed(host, data) {
    var D = data.flrefeed, p = 0, r, C = ['#0b7285', '#862e9c', '#2b8a3e'], N = ['Phosphate', 'Potassium', 'Magnesium']; host.classList.add('tb', 'flx');
    host.innerHTML = '<div class="card"><div class="fl-li" role="group" aria-label="How do we feed?">' + btns(D.plans) + '</div><div class="fl-ln"></div><p class="fl-lg">' + N.map(function (n, i) { return '<i style="background:' + C[i] + '"></i>' + n + ' '; }).join('') + '</p><label class="fl-rl"><span>Day of feeding</span><b></b></label><div class="tb-rng"><button type="button" class="tb-pm" data-d="-1" aria-label="Day before">−</button><input type="range" class="rng-neu" min="0" max="7" step="1" value="0" aria-label="Day of feeding"><button type="button" class="tb-pm" data-d="1" aria-label="Next day">+</button></div><div class="fl-o" aria-live="polite"></div></div>' + note(D);
    r = $('input', host);
    function draw() {
      var d = +r.value, P = D.plans[p], o = '<svg viewBox="0 0 320 150" aria-hidden="true"><rect x="34" y="8" width="280" height="42" fill="#e6f7ea"/><rect x="34" y="92" width="280" height="38" fill="#ffe3e3"/><text x="38" y="22" class="g">fine</text><text x="38" y="124" class="r">danger</text>';
      function X(k) { return 48 + k * 37; } function Y(v) { return 126 - v * 116; }
      for (var k = 0; k < 8; k++) o += '<text x="' + X(k) + '" y="146" class="d' + (k === d ? ' on' : '') + '">' + k + '</text>'; o += '<rect x="' + (X(d) - 9) + '" y="8" width="18" height="122" fill="#0b2545" opacity=".1"/>';
      C.forEach(function (c, j) { var L = P.lev.map(function (q, k) { return (k ? 'L' : 'M') + X(k) + ' ' + Y(q[j]).toFixed(1); }); o += '<path d="' + L.join('') + '" fill="none" stroke="' + c + '" stroke-width="2" opacity=".25"/><path d="' + L.slice(0, d + 1).join('') + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + X(d) + '" cy="' + Y(P.lev[d][j]).toFixed(1) + '" r="6" fill="' + c + '" stroke="#fff" stroke-width="2"/>'; });
      $('.fl-ln', host).innerHTML = o + '</svg>'; $('.fl-rl b', host).textContent = d ? 'day ' + d : 'before food'; press($$('.fl-li button', host), function (b) { return +b.dataset.i === p; }); var s = P.say.filter(function (q) { return d <= q.to; })[0]; $('.fl-o', host).innerHTML = verdict(s.sev, s.head, s.text); r.setAttribute('aria-valuetext', 'day ' + d + ', ' + s.head);
    }
    r.addEventListener('input', draw); on(host, '.tb-pm', function (b) { r.value = +r.value + +b.dataset.d; draw(); }); on(host, '.fl-li button', function (b) { p = +b.dataset.i; if (r.value === '0') r.value = 2; draw(); }); draw();
  }

  /* ---------------------------------------------------------------- which salt is lost? */
  function Match(host, data) {
    var D = data.flmatch, n = 0, ok = 0, N = D.items.length; host.classList.add('tb', 'flx');
    function paint(f) {
      var q = D.items[n]; host.innerHTML = '<div class="card"><p class="fl-top"><b>' + (n + 1) + ' of ' + N + '</b><span>' + ok + ' first try</span></p><div class="fl-ls" tabindex="-1">' + icon(q.icon) + '<b>' + esc(q.loss) + '</b></div><p class="fl-q">' + esc(q.ask || D.ask) + '</p><div class="fl-op">' + q.o.map(function (t, i) { return '<button type="button" data-n="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div><div class="fl-m" aria-live="polite"></div></div>';
      var miss = 0; on(host, '.fl-op button', function (b) {
        if (+b.dataset.n === q.a) { if (!miss) ok += 1; b.classList.add('yes'); $$('.fl-op button', host).forEach(function (z) { z.disabled = true; }); $('.fl-m', host).innerHTML = verdict('normal', 'Yes.', q.why) + '<button type="button" class="btn btn-primary fl-nx">' + (n < N - 1 ? 'Next' : 'See my result') + '</button>'; $('.fl-nx', host).addEventListener('click', function () { n += 1; if (n < N) paint(1); else end(); }); $('.fl-nx', host).focus({ preventScroll: true }); }
        else { miss = 1; b.disabled = true; $('.fl-m', host).innerHTML = verdict('severe', 'Not that one.', 'What is in the fluid that leaves?'); }
      }); if (f) $('.fl-ls', host).focus({ preventScroll: true });
    }
    function end() { host.innerHTML = '<div class="card fl-end"><h3>' + ok + ' of ' + N + ' on the first try</h3><p>See the loss, know the lab.</p><button type="button" class="btn btn-primary fl-ag">' + icon('refresh') + 'Again</button></div>'; $('.fl-ag', host).addEventListener('click', function () { n = ok = 0; paint(1); }); }
    paint();
  }
  S.register('flrooms', Rooms, 'flrooms'); S.register('flwet', Wet, 'flwet'); S.register('flton', Ton, 'flton'); S.register('flboard', Board, 'flboard'); S.register('flk', KSum, 'flk'); S.register('flrefeed', Refeed, 'flrefeed'); S.register('flmatch', Match, 'flmatch');
  window.FluidUI = { effOsm: effOsm, totOsm: totOsm, corrNa: corrNa, kRate: kRate };
})();
