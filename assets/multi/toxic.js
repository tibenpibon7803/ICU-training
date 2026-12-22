/*!
 * ToxicUI — drawings and small tools for modules/multisystem/: toxic-exposure, thermoregulation, submersion-injuries.
 * Vanilla JS, offline, no sound, nothing flashes. Load after shock.js, assets/skills/icp.js and assets/multi/hai.js (chips, rows, tabs, score boxes come from icp.css + hai.css).
 * Styles in toxic.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <i>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   txface    { items:[{id, label, sev, p:{pupil (mm), skin:'pale'|'cool'|'red'|'ok', sweat?, drool?, lid (0-1), mouth, dry?, shake?, clonus?}, hr, temp (C), rr, pup, skin, gut (texts), cause (html), first (html)}],
 *               why:{id: html} (guess game), done (html), note? }      learn mode + guess game on one drawn patient
 *   txhelp    { text (html) }      Poison Help and 988 call buttons
 *   txboard   { groups:[{id, label}], items:[{g, label, short? (chip), icon, anti, rows:[row]}], note? }      poison -> antidote
 *   txapap    { start, stages:[{to (h), sev, name, text (html)}], note? }      acetaminophen: hours slider; line in lineAt()
 *   txgas     { items:[{label, sev, co2, bic, text (html)}], note? }    pH is computed in phOf()
 *   txecg     { items:[{label, sev, wave:{...}, rows:[row]}], note? }   drawn strips; options in strip()
 *   txthermo  { start, zones:[{to (C, not included), sev, name, shake?, hr (text), ekg (text), risk (0-1), riskText, wave:{...}, rows:[row]}], note? }
 *   txtrio    { heads:[3], rows:[{icon, label, c:[3 html]}], more?:[row], note? }    three look-alikes side by side
 *   txshiv    { title, start?, items:[{label, sev, zone (0-3), text (html)}], rungs:[{t, s}], up:[rungs lit per score], note? }
 *   txlung    { cols?, items:[{label, sev, spo2, sacs:[3 of ok | wet | bare | shut | peep], text (html)}], note? }  three air sacs, one blood vessel
 *
 * PUBLIC: window.ToxicUI = { wrapTitle(), lineAt(h), phOf(co2, bic), f(c), strip(opts), zoneAt(D, c) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('ToxicUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    txban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    txpill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    txgas: '<path d="M4 15a4 4 0 0 1 2-7 6 6 0 0 1 11-1 4 4 0 0 1 2 8M8 14v6M12 16v5M16 14v6"/>',
    txskull: '<path d="M5 11a7 7 0 0 1 14 0c0 3-2 4-2 5H7c0-1-2-2-2-5zM8 16v4h8v-4M12 16v4"/><circle cx="9.500" cy="11" r="1.200"/><circle cx="14.500" cy="11" r="1.200"/>',
    txwash: '<path d="M4 9h9a4 4 0 0 1 4 4v1M4 6v6M9 9V5M6 5h6M17 17c-1.300 1.700-1.300 4 0 4s1.300-2.300 0-4z"/>',
    txtalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    txrad: '<circle cx="12" cy="12" r="2"/><path d="M12 7a5 5 0 0 1 4.300 2.500L21 7a10 10 0 0 0-9-5zM7.700 9.500A5 5 0 0 1 12 7V2a10 10 0 0 0-9 5zM12 17a5 5 0 0 1-3-1l-2.500 4.500a10 10 0 0 0 11 0L15 16a5 5 0 0 1-3 1z"/>',
    txfilter: '<rect x="7" y="4" width="10" height="16" rx="3"/><path d="M10 4v16M14 4v16M7 8H3M17 16h4"/>',
    txblanket: '<path d="M3 8c3-3 6 3 9 0s6 3 9 0v10c-3 3-6-3-9 0s-6-3-9 0z"/>',
    txfan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c-3-7 5-8 4-3-.300 2-2 3-4 3zM14 12c7-3 8 5 3 4-2-.300-3-2-3-4zM12 14c3 7-5 8-4 3 .300-2 2-3 4-3zM10 12c-7 3-8-5-3-4 2 .300 3 2 3 4z"/>',
    txmask: '<path d="M4 9c5-3 11-3 16 0v4c0 4-4 6-8 6s-8-2-8-6zM4 10H1M20 10h3M8 12h8M8 15h8"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function box(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function chips(items, cols, cls) { return '<div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + items.map(function (x) { return '<button type="button" class="chip-b p-b ' + (cls || '') + '" style="' + sevVars(x.sev || 'info') + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
  function svg(w, h, label, s, cls) { return '<svg class="ic-svg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function T(x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" class="' + (c || '') + '">' + esc(t) + '</text>'; }
  function P(d, o) { return '<path d="' + d + '" ' + (o || '') + '/>'; }
  function f(c) { return c * 9 / 5 + 32; }
  function deg(c) { return f(c).toFixed(1) + ' °F'; }
  function slider(label, min, max, step, val) { return '<div class="ic-rng"><button type="button" class="ic-pm" aria-label="Less">−</button><input type="range" class="rng-neu" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" aria-label="' + esc(label) + '"><button type="button" class="ic-pm" aria-label="More">+</button></div>'; }
  function wire(host, paint) {
    var r = $('input[type=range]', host), pm = $$('.ic-pm', host), st = +r.step;
    function go() { paint(+r.value); pm[0].disabled = +r.value <= +r.min; pm[1].disabled = +r.value >= +r.max; }
    r.addEventListener('input', go); pm[0].addEventListener('click', function () { r.value = +r.value - st; go(); }); pm[1].addEventListener('click', function () { r.value = +r.value + st; go(); }); go();
  }

  /* ------------------------------------------------------------ one drawn patient, six poison patterns */
  var SKIN = { ok: '#dba57d', pale: '#d9c3b2', cool: '#b9b7c4', red: '#e8755f' };
  var EN = 0;
  function eye(x, y, p) {
    var r = clamp(p.pupil, 1, 9) * 1.55, y2 = -16 + 26 * (p.lid || 0), id = 'txe' + (EN += 1);
    return '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><ellipse rx="21" ry="15"/></clipPath><g clip-path="url(#' + id + ')"><rect x="-22" y="-16" width="44" height="32" fill="#fff"/><circle r="13.500" fill="#6f9a6a"/><circle r="' + r.toFixed(1) + '" fill="#0b0f14"/><circle cx="4" cy="-4" r="2" fill="#fff"/>' + (p.lid ? P('M-24 -18h48V' + (y2 - 5) + 'Q0 ' + (y2 + 7) + ' -24 ' + (y2 - 5) + 'z', 'fill="' + SKIN[p.skin] + '" stroke="#6b3f26" stroke-width="2.500"') : '') + '</g><ellipse rx="21" ry="15" fill="none" stroke="#6b3f26" stroke-width="2"/></g>';
  }
  function drops(a) { return a.map(function (q) { return P('M' + q[0] + ' ' + q[1] + 'c-4 6 -4 11 0 11s4 -5 0 -11z', 'fill="#3b9ae0" stroke="#fff" stroke-width="1"'); }).join(''); }
  function faceArt(x) {
    var p = x.p, k = SKIN[p.skin], s = '<rect width="360" height="236" rx="14" fill="#eaf3fb"/><rect x="28" y="22" width="224" height="170" rx="30" fill="#fff" stroke="#c6d2df" stroke-width="2"/>';
    s += P('M22 236q4 -48 62 -56l112 0q58 8 62 56z', 'fill="#9cc3e6" stroke="#6f9ac0" stroke-width="2"') + P('M118 150h44v34q-22 16 -44 0z', 'fill="' + k + '"');
    s += '<circle cx="71" cy="102" r="12" fill="' + k + '" stroke="#6b3f26" stroke-width="2"/><circle cx="209" cy="102" r="12" fill="' + k + '" stroke="#6b3f26" stroke-width="2"/>';
    s += P('M74 92q0 -62 66 -62t66 62q0 70 -66 80q-66 -10 -66 -80z', 'fill="' + k + '" stroke="#6b3f26" stroke-width="2"') + P('M72 88q-4 -66 68 -66t68 66q-14 -32 -44 -36q-54 0 -92 36z', 'fill="#3a2c22"');
    if (p.skin === 'red') s += '<ellipse cx="92" cy="124" rx="13" ry="8" fill="#c92a2a" opacity=".45"/><ellipse cx="188" cy="124" rx="13" ry="8" fill="#c92a2a" opacity=".45"/>';
    s += eye(112, 98, p) + eye(168, 98, p);
    var b = p.lid ? 78 : 72, a = p.angry ? 7 : 0; s += P('M92 ' + (b - a) + 'q18 -7 38 ' + a + 'M150 ' + b + 'q20 -7 38 -' + a, 'fill="none" stroke="#3a2c22" stroke-width="5" stroke-linecap="round"') + P('M140 104q-7 14 1 17', 'fill="none" stroke="#6b3f26" stroke-width="2.500" stroke-linecap="round"');
    s += p.mouth === 'open' ? '<ellipse cx="140" cy="144" rx="14" ry="10" fill="#7a2323"/>' : p.mouth === 'grit' ? '<rect x="121" y="137" width="38" height="13" rx="5" fill="#fff" stroke="#7a2323" stroke-width="2.500"/>' + P('M121 143.500h38M131 137v13M140 137v13M149 137v13', 'stroke="#7a2323" stroke-width="1.200"') : p.mouth === 'dry' ? P('M124 142l8 4 8 -4 8 4 8 -4', 'fill="none" stroke="#7a2323" stroke-width="3.500" stroke-linejoin="round"') : P('M124 145q16 5 32 0', 'fill="none" stroke="#7a2323" stroke-width="3.500" stroke-linecap="round"');
    if (p.cyan) s += '<ellipse cx="140" cy="144" rx="17" ry="12.500" fill="none" stroke="#4c5fb8" stroke-width="5"/>';
    if (p.sweat) s += drops([[88, 56], [116, 46], [164, 46], [193, 58], [82, 118], [199, 118]]);
    if (p.tears) s += drops([[104, 116], [176, 116]]);
    if (p.drool) s += P('M150 150q7 12 2 26', 'fill="none" stroke="#3b9ae0" stroke-width="5" stroke-linecap="round"');
    if (p.shake) s += P('M58 60q-9 8 0 16q-9 8 0 16M222 60q9 8 0 16q9 8 0 16', 'fill="none" stroke="#e8590c" stroke-width="3.500" stroke-linecap="round"');
    // thermometer
    var y = clamp(152 - (x.temp - 34) * 17, 42, 156), tc = x.temp >= 38 ? '#e03131' : x.temp < 36 ? '#1c7ed6' : '#2b8a3e';
    s += '<rect x="276" y="30" width="20" height="134" rx="10" fill="#fff" stroke="#51677f" stroke-width="2.500"/><circle cx="286" cy="172" r="17" fill="' + tc + '" stroke="#51677f" stroke-width="2.500"/><rect x="281" y="' + y + '" width="10" height="' + (166 - y) + '" rx="5" fill="' + tc + '"/>' + P('M300 ' + (152 - 51).toFixed(0) + 'h8', 'stroke="#51677f" stroke-width="2.500"') + T(312, 106, '98.6', 's', 'start');
    // foot with rhythmic beats
    if (p.clonus) s += P('M300 226v-24q0 -8 10 -8t10 8v12q18 2 22 12z', 'fill="' + k + '" stroke="#6b3f26" stroke-width="2"') + P('M334 196q8 5 8 13M342 189q10 7 10 18', 'fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round"');
    return s;
  }
  function Face(host, data) {
    var D = data.txface, mode = 0, i = 0, q, n, score; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="ha-tabs" style="--n:2" role="group" aria-label="Mode"><button type="button">' + icon('eye') + '<span>Learn</span></button><button type="button">' + icon('star') + '<span>Guess it</span></button></div><div class="card f-c"></div>' + fine(D.note);
    function tiles(x) {
      function t(ic, l, v, sev) { return '<div style="' + sevVars(sev) + '">' + icon(ic) + '<small>' + l + '</small><b>' + esc(v) + '</b></div>'; }
      return '<div class="tx-t">' + t('eye', 'Pupils', x.pup, x.p.pupil < 3 || x.p.pupil > 6 ? 'severe' : 'normal') + t('hand', 'Skin', x.skin, 'info') + t('heart', 'Heart rate', x.hr + '/min', x.hr < 60 || x.hr > 100 ? 'severe' : 'normal') + t('thermo', 'Temp', deg(x.temp), x.temp > 38 || x.temp < 36 ? 'severe' : 'normal') + t('lungs', 'Breaths', x.rr + '/min', x.rr < 12 || x.rr > 20 ? 'severe' : 'normal') + t('gi', 'Belly', x.gut, 'info') + '</div>';
    }
    function art(x, hide) { return svg(360, 236, (hide ? 'Patient to guess' : x.label) + ': pupils ' + x.pup + ', skin ' + x.skin, faceArt(x), 'tx-face'); }
    function learn(j) {
      i = j; var x = D.items[i];
      $('.f-c', host).innerHTML = chips(D.items, 3) + '<div class="ha-2"><div>' + art(x) + tiles(x) + '</div><div aria-live="polite">' + row(['txpill', 'Think of', x.cause]) + row(['check', 'First', x.first, 'do']) + '</div></div>';
      press($$('.p-b', host), i); each(host, '.p-b', function (b, k) { learn(k); $$('.p-b', host)[k].focus({ preventScroll: true }); });
    }
    function guess(a) {
      var x = q[n], ok = a === x.id;
      $('.f-c', host).innerHTML = '<div class="ha-bar"><span>' + (n + 1) + ' of ' + q.length + '</span><i><em style="width:' + ((n + (a ? 1 : 0)) / q.length * 100) + '%"></em></i></div><div class="ha-2"><div>' + art(x, 1) + tiles(x) + '</div><div><div class="ha-ab tx-g" style="--n:2">' + D.items.map(function (o) { return '<button type="button" data-k="' + o.id + '" class="' + (a ? (o.id === x.id ? 'yes' : o.id === a ? 'no' : 'dim') : '') + '"' + (a ? ' disabled' : '') + '>' + esc(o.label) + '</button>'; }).join('') + '</div><div aria-live="polite">' + (a ? box(ok ? 'normal' : 'severe', '<b>' + (ok ? 'Yes, ' : 'Look again: ') + esc(x.label.toLowerCase()) + '.</b> ' + D.why[x.id]) : '') + '</div>' + (a ? '<button type="button" class="btn g-n">' + (n < q.length - 1 ? 'Next patient' : 'See score') + icon('right') + '</button>' : '') + '</div></div>';
      each(host, '[data-k]', function (b) { if (b.dataset.k === x.id) score += 1; guess(b.dataset.k); $('.g-n', host).focus({ preventScroll: true }); });
      each(host, '.g-n', function () { n += 1; if (n < q.length) { guess(); $('[data-k]', host).focus({ preventScroll: true }); } else end(); });
    }
    function end() { $('.f-c', host).innerHTML = '<p class="ha-score" tabindex="-1">' + icon('star') + ' ' + score + ' of ' + q.length + '</p>' + box('normal', D.done) + '<button type="button" class="btn btn-ghost ha-ag">' + icon('refresh') + 'Again</button>'; $('.ha-score', host).focus({ preventScroll: true }); each(host, '.ha-ag', play); }
    function play() { q = shuffle(D.items); n = 0; score = 0; guess(); }
    function set(m) { mode = m; press($$('.ha-tabs button', host), m); if (m) play(); else learn(i); }
    each(host, '.ha-tabs button', function (b, k) { set(k); }); set(0);
  }

  function Help(host, data) {
    var D = data.txhelp; host.classList.add('ic', 'tx');
    host.innerHTML = '<div class="tx-h"><p>' + D.text + '</p><div><a href="tel:18002221222">' + icon('phone') + '<span><small>Poison Help, 24/7</small><b>1-800-222-1222</b></span></a><a href="tel:988">' + icon('phone') + '<span><small>Crisis line, call or text</small><b>988</b></span></a></div></div>';
  }

  /* ------------------------------------------------------------ antidote board */
  function Board(host, data) {
    var D = data.txboard, g = 0; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="card"><div class="ha-tabs tx-gr" style="--n:' + D.groups.length + '" role="group" aria-label="Poison group">' + D.groups.map(function (x) { return '<button type="button"><span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="b-i"></div><div class="b-o" aria-live="polite"></div></div>' + fine(D.note);
    function group(i) {
      g = i; press($$('.tx-gr button', host), i); var L = D.items.filter(function (x) { return x.g === D.groups[i].id; });
      $('.b-i', host).innerHTML = '<p class="ic-q">Tap the poison</p>' + chips(L.map(function (x) { return { label: x.short || x.label, icon: x.icon }; }), L.length === 3 ? 3 : 2);
      function show(j) { var x = L[j]; press($$('.b-i .p-b', host), j); $('.b-o', host).innerHTML = '<div class="tx-k"><span>' + icon(x.icon) + '<b>' + esc(x.label) + '</b></span><i aria-hidden="true">' + icon('right') + '</i><span class="a">' + icon('check') + '<b>' + esc(x.anti) + '</b></span></div>' + x.rows.map(row).join(''); }
      each(host, '.b-i .p-b', function (b, j) { show(j); }); show(0);
    }
    each(host, '.tx-gr button', function (b, i) { group(i); }); group(0);
  }

  /* ------------------------------------------------------------ acetaminophen: hours */
  function lineAt(h) { return 150 * Math.pow(2, -(h - 4) / 4); }   // US treatment line: 150 mcg/mL at 4 h, half every 4 h, to 24 h
  function curve(fn) { var s = ''; for (var h = 0; h <= 120; h += 2) s += (h ? 'L' : 'M') + (14 + h * 2.7).toFixed(1) + ' ' + (128 - fn(h) * 92).toFixed(1); return s; }
  function sick(h) { return .5 * Math.exp(-Math.pow((h - 10) / 9, 2)) + .85 * Math.exp(-Math.pow((h - 84) / 20, 2)); }
  function liver(h) { return h < 16 ? 0 : 1.0 * Math.exp(-Math.pow((h - 82) / 27, 2)); }
  function Apap(host, data) {
    var D = data.txapap; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="card"><div class="ha-2"><div><div class="a-g"></div><div class="tx-leg"><span class="l">Liver damage</span><span class="s">Feels sick</span><span class="w">Blood level can be plotted</span></div><label class="ic-lab"><span>Hours after one overdose</span><b class="a-h"></b></label>' + slider('Hours after one overdose', 0, 120, 2, D.start) + '</div><div class="a-t" aria-live="polite"></div></div></div>' + fine(D.note);
    wire(host, function (h) {
      var z = D.stages.filter(function (x) { return h <= x.to; })[0], X = 14 + h * 2.7, s = '<rect width="352" height="156" rx="12" fill="#f4f7fb"/>', nom = h >= 4 && h <= 24;
      s += '<rect x="' + (14 + 4 * 2.7) + '" y="14" width="54" height="114" fill="#b2f2bb"/>' + P('M14 128H338', 'stroke="#51677f" stroke-width="2"') + P(curve(sick), 'fill="none" stroke="#1c7ed6" stroke-width="4" stroke-dasharray="7 5"') + P(curve(liver), 'fill="none" stroke="#c92a2a" stroke-width="5" stroke-linecap="round"');
      [0, 24, 48, 72, 96, 120].forEach(function (t) { s += T(clamp(14 + t * 2.7, 18, 330), 147, t, 's'); });
      s += P('M' + X + ' 10V128', 'stroke="#0b2545" stroke-width="3"') + '<circle cx="' + X + '" cy="' + (128 - liver(h) * 92) + '" r="8" fill="#c92a2a" stroke="#fff" stroke-width="3"/>';
      $('.a-g', host).innerHTML = svg(352, 156, 'Hour ' + h + ': liver damage ' + (liver(h) < .15 ? 'not seen yet' : liver(h) < .6 ? 'rising or healing' : 'at its worst'), s);
      $('.a-h', host).textContent = 'Hour ' + h;
      $('.a-t', host).innerHTML = box(z.sev, '<b>' + esc(z.name) + '</b><br>' + z.text) + '<div class="tx-n ' + (nom ? 'on' : '') + '">' + icon('flask') + '<span>' + (h < 4 ? '<b>Too early for the chart.</b> Draw the level at 4 hours.' : nom ? '<b>Treat at or above ' + (lineAt(h) >= 10 ? Math.round(lineAt(h)) : lineAt(h).toFixed(1)) + ' mcg/mL</b> at this hour.' : '<b>The chart ends at 24 hours.</b> Any level, or a high AST: treat and call.') + '</span></div>';
    });
  }

  /* ------------------------------------------------------------ salicylate: pH from the breathing */
  function phOf(co2, bic) { return 6.1 + Math.log(bic / (.03 * co2)) / Math.LN10; }
  function Gas(host, data) {
    var D = data.txgas; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="card">' + chips(D.items, 3) + '<div class="ha-2"><div class="g-a"></div><div class="g-t" aria-live="polite"></div></div></div>' + fine(D.note);
    function show(i) {
      var x = D.items[i], p = phOf(x.co2, x.bic), X = 20 + clamp((p - 7) / .6, 0, 1) * 312, inB = p < 7.35 ? 7 : p < 7.48 ? 3 : 1, s = '<rect width="352" height="150" rx="12" fill="#f4f7fb"/>';
      s += '<rect x="20" y="104" width="182" height="16" rx="4" fill="#ffc9c9"/><rect x="202" y="104" width="52" height="16" fill="#b2f2bb"/><rect x="254" y="104" width="78" height="16" rx="4" fill="#bac8ff"/>' + T(24, 137, '7.0', 's', 'start') + T(202, 137, '7.35', 's') + T(254, 137, '7.45', 's') + T(330, 137, '7.6', 's', 'end') + P('M' + X + ' 100l-9 -13h18z', 'fill="#0b2545"') + T(clamp(X, 124, 306), 82, 'pH ' + p.toFixed(2));
      s += P('M34 44q-4 -26 24 -28q24 -8 36 8q18 4 12 22q2 18 -20 16q-10 10 -24 2q-26 2 -28 -20z', 'fill="#f3b9b4" stroke="#c67d78" stroke-width="2"');
      for (var k = 0; k < 8; k++) { var inn = k < inB; s += '<circle cx="' + (inn ? 50 + (k % 4) * 14 : 150 + (k % 4) * 22) + '" cy="' + (inn ? 32 + Math.floor(k / 4) * 18 : 28 + Math.floor(k / 4) * 20) + '" r="6" fill="#e8590c" stroke="#fff" stroke-width="1.500"/>'; }
      s += T(70, 78, 'brain', 's') + T(290, 34, 'aspirin', 's') + T(290, 49, 'in blood', 's');
      $('.g-a', host).innerHTML = svg(352, 150, 'pH ' + p.toFixed(2) + ', ' + inB + ' of 8 drug dots in the brain', s) + '<div class="tx-t two"><div style="' + sevVars('info') + '">' + icon('lungs') + '<small>PaCO₂</small><b>' + x.co2 + '</b></div><div style="' + sevVars('info') + '">' + icon('flask') + '<small>HCO₃⁻</small><b>' + x.bic + '</b></div></div>';
      $('.g-t', host).innerHTML = box(x.sev, x.text); press($$('.p-b', host), i);
    }
    each(host, '.p-b', function (b, i) { show(i); }); show(0);
  }

  /* ------------------------------------------------------------ drawn EKG strips. opts: rate, qrs (s), qt (s), pr, p (0|1), osb (0-1), t (height), irr, pvc, drop (no conduction), shiver, hot */
  function strip(o) {
    o = Object.assign({ rate: 75, qrs: .08, qt: .38, pr: .16, p: 1, osb: 0, t: .28 }, o); var beats = [], ps = [], t = .35, rr = 60 / o.rate, k = 0, W = 3.4, mul = [1, .72, 1.3, .86, 1.18, .78], s = '', x;
    function g(z, c, w) { return Math.exp(-Math.pow((z - c) / w, 2)); }
    while (t < W + .6) { var v = o.pvc && k % 2 === 1; beats.push([v ? t - rr * .28 : t, v]); t += rr * (o.irr ? mul[k % 6] : 1); k += 1; }
    if (o.drop) for (x = .12; x < W + .3; x += 60 / 84) ps.push(x); else if (o.p) beats.forEach(function (b) { if (!b[1]) ps.push(b[0] - o.pr); });
    for (var px = 0; px <= 340; px += 1) {
      var tt = px / 100, y = 0; ps.forEach(function (c) { y += .13 * g(tt, c, .03); });
      beats.forEach(function (b) { var c = b[0], w = b[1] ? 2.1 : o.qrs / .08, z = tt - c; y += -.1 * g(z, -.03 * w, .009 * w) + (b[1] ? .85 : 1) * g(z, 0, .015 * w) - .25 * g(z, .034 * w, .012 * w) + o.osb * .55 * g(z, .062 * w, .02) + (b[1] ? -.35 : o.t) * g(z, o.qt - .1, .055); });
      if (o.irr && !o.p) y += .035 * Math.sin(tt * 41) + .025 * Math.sin(tt * 57); if (o.shiver) y += .05 * Math.sin(tt * 190) + .04 * Math.sin(tt * 143);
      s += (px ? 'L' : 'M') + px + ' ' + (70 - y * 50).toFixed(1);
    }
    var grid = ''; for (x = 0; x <= 340; x += 20) grid += 'M' + x + ' 0V100'; for (x = 0; x <= 100; x += 20) grid += 'M0 ' + x + 'H340';
    return '<rect width="340" height="100" rx="8" fill="#fff5f5"/>' + P(grid, 'stroke="#ffc9c9" stroke-width="1"') + P(s, 'fill="none" stroke="#0b1626" stroke-width="2.200" stroke-linejoin="round"');
  }
  function Ecg(host, data) {
    var D = data.txecg; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="card">' + chips(D.items, 2) + '<div class="ha-2"><div class="e-a"></div><div class="e-t" aria-live="polite"></div></div></div>' + fine(D.note);
    function show(i) { var x = D.items[i]; press($$('.p-b', host), i); $('.e-a', host).innerHTML = svg(340, 100, 'Drawn strip: ' + x.label, strip(x.wave)); $('.e-t', host).innerHTML = x.rows.map(row).join(''); }
    each(host, '.p-b', function (b, i) { show(i); }); show(0);
  }

  /* ------------------------------------------------------------ thermometer 24-43 C */
  function zoneAt(D, c) { return D.zones.filter(function (z) { return c < z.to; })[0] || D.zones[D.zones.length - 1]; }
  function mixc(c) { var st = [[24, 40, 70, 160], [32, 80, 140, 215], [36.8, 219, 165, 125], [40, 235, 120, 80], [43, 190, 30, 30]], i; for (i = 1; i < st.length - 1 && c > st[i][0]; i++); var a = st[i - 1], b = st[i], t = clamp((c - a[0]) / (b[0] - a[0]), 0, 1); return 'rgb(' + [1, 2, 3].map(function (k) { return Math.round(a[k] + (b[k] - a[k]) * t); }).join(',') + ')'; }
  function Thermo(host, data) {
    var D = data.txthermo; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="card"><div class="ha-2"><div><div class="tm-n"><b class="tm-c"></b><b class="tm-f"></b><span class="tm-z"></span></div><div class="tm-a"></div>' + slider('Core temperature in Celsius', 24, 43, .5, D.start) + '<div class="tm-bar" aria-hidden="true"></div><div class="ic-ends"><span>24 °C</span><span>43 °C</span></div></div><div class="tm-t" aria-live="polite"></div></div></div>' + fine(D.note);
    wire(host, function (c) {
      var z = zoneAt(D, c), k = mixc(c), cold = c < 35, hot = c >= 40, s = '<rect width="340" height="112" rx="12" fill="' + (cold ? '#e3eefb' : hot ? '#fff0e0' : '#eef6f0') + '"/>';
      s += '<rect x="20" y="80" width="250" height="14" rx="6" fill="#8fa3b8"/>' + P('M34 94v14M256 94v14', 'stroke="#7c93ab" stroke-width="5"') + '<rect x="24" y="62" width="58" height="20" rx="9" fill="#fff" stroke="#c6d2df" stroke-width="2"/>';
      s += P('M84 80q2 -26 26 -26l66 2q50 4 80 14q6 4 4 10z', 'fill="' + k + '" stroke="#0b2545" stroke-width="2"') + '<circle cx="64" cy="54" r="19" fill="' + k + '" stroke="#0b2545" stroke-width="2"/>';
      s += c < 28 || c >= 41.5 ? P('M54 52h8M69 52h8M60 64h9', 'stroke="#fff" stroke-width="2.800" stroke-linecap="round"') : c < 32 ? P('M54 53q4 3 8 0M69 53q4 3 8 0M60 64h9', 'fill="none" stroke="#0b2545" stroke-width="2.500" stroke-linecap="round"') : '<circle cx="58" cy="52" r="2.600" fill="#0b2545"/><circle cx="73" cy="52" r="2.600" fill="#0b2545"/>' + P(c > 38 || cold ? 'M59 65q6 -5 12 0' : 'M59 62q6 5 12 0', 'fill="none" stroke="#0b2545" stroke-width="2.500" stroke-linecap="round"');
      if (z.shake) s += P('M100 44q5 -7 10 0t10 0t10 0M160 46q5 -7 10 0t10 0t10 0M214 54q5 -7 10 0t10 0', 'fill="none" stroke="#1c7ed6" stroke-width="3.500" stroke-linecap="round"');
      if (c >= 37.5) s += P('M120 46q-6 -8 0 -15t0 -15M160 46q-6 -8 0 -15t0 -15M200 50q-6 -8 0 -15t0 -15', 'fill="none" stroke="#e8590c" stroke-width="' + (hot ? 5 : 3) + '" stroke-linecap="round"');
      if (cold) s += P('M300 18v28M288 25l24 14M312 25l-24 14', 'stroke="#1c7ed6" stroke-width="3.500" stroke-linecap="round"');
      s += P('M300 92c-22 -15 -16 -30 -5 -28q4 1 5 6q1 -5 5 -6c11 -2 17 13 -5 28z', 'fill="#c92a2a"') + T(300, 106, z.hr, '');
      $('.tm-a', host).innerHTML = svg(340, 112, 'Patient at ' + c + ' degrees: ' + z.name, s) + svg(340, 100, 'EKG: ' + z.ekg, strip(z.wave), 'tm-e') + '<p class="tm-l"><b>EKG:</b> ' + esc(z.ekg) + '</p>';
      $('.tm-c', host).textContent = c.toFixed(1) + ' °C'; $('.tm-f', host).textContent = deg(c); var q = $('.tm-z', host); q.textContent = z.name; q.setAttribute('style', sevVars(z.sev));
      $('.tm-t', host).innerHTML = '<div class="tm-r" style="' + sevVars(z.risk > .7 ? 'critical' : z.risk > .35 ? 'severe' : z.risk > .12 ? 'moderate' : 'normal') + '"><span><b>Deadly rhythm risk</b> ' + esc(z.riskText) + '</span><i><em style="width:' + z.risk * 100 + '%"></em></i></div>' + z.rows.map(row).join('');
      $('input', host).setAttribute('aria-valuetext', c.toFixed(1) + ' °C, ' + deg(c) + ', ' + z.name);
    });
  }

  function Trio(host, data) {
    var D = data.txtrio; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="card tx-3" role="table" aria-label="' + esc(D.heads.join(', ')) + ' compared"><div class="h" role="row">' + D.heads.map(function (h) { return '<b role="columnheader">' + esc(h) + '</b>'; }).join('') + '</div>' + D.rows.map(function (r) { return '<p class="k">' + icon(r.icon) + esc(r.label) + '</p><div class="r" role="row">' + r.c.map(function (c) { return '<span role="cell">' + c + '</span>'; }).join('') + '</div>'; }).join('') + (D.more ? '<div class="m">' + D.more.map(row).join('') + '</div>' : '') + '</div>' + fine(D.note);
  }

  /* ------------------------------------------------------------ shivering score and ladder */
  function Shiv(host, data) {
    var D = data.txshiv; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3>' + chips(D.items, 4) + '<div class="tx-sv"><div class="s-a"></div><ol class="s-l"></ol></div><div class="s-t" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) {
      var x = D.items[i], z = x.zone, a = '#e8590c', o = '#dbe4ee', w = function (d) { return P(d, 'fill="none" stroke="#c92a2a" stroke-width="3" stroke-linecap="round"'); };
      var s = '<circle cx="60" cy="24" r="17" fill="' + (z ? a : o) + '" stroke="#0b2545" stroke-width="2"/>' + P('M42 46h36l4 54h-44z', 'fill="' + (z ? a : o) + '" stroke="#0b2545" stroke-width="2"') + P('M38 48q-14 10 -14 48M82 48q14 10 14 48', 'fill="none" stroke="#0b2545" stroke-width="15" stroke-linecap="round"') + P('M38 48q-14 10 -14 48M82 48q14 10 14 48', 'fill="none" stroke="' + (z > 1 ? a : o) + '" stroke-width="11" stroke-linecap="round"') + P('M49 106v56M71 106v56', 'fill="none" stroke="#0b2545" stroke-width="18" stroke-linecap="round"') + P('M49 106v56M71 106v56', 'fill="none" stroke="' + (z > 2 ? a : o) + '" stroke-width="14" stroke-linecap="round"');
      if (z) s += w('M50 62q5 -6 10 0t10 0M50 74q5 -6 10 0t10 0'); if (z > 1) s += w('M5 66q4 5 0 10t0 10M115 66q-4 5 0 10t0 10'); if (z > 2) s += w('M30 120q4 5 0 10t0 10M90 120q-4 5 0 10t0 10');
      press($$('.p-b', host), i); $('.s-a', host).innerHTML = svg(120, 178, 'Shivering score ' + x.label, s);
      $('.s-l', host).innerHTML = D.rungs.map(function (r, n) { return '<li class="' + (n < D.up[i] ? 'on' : '') + '"><b>' + esc(r.t) + '</b><small>' + esc(r.s) + '</small></li>'; }).join('');
      $('.s-t', host).innerHTML = box(x.sev, x.text);
    }
    each(host, '.p-b', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ------------------------------------------------------------ air sacs after drowning */
  function Lung(host, data) {
    var D = data.txlung; host.classList.add('ic', 'ha', 'tx');
    host.innerHTML = '<div class="card">' + chips(D.items, D.cols || 3) + '<div class="ha-2"><div class="l-a"></div><div class="l-t" aria-live="polite"></div></div></div>' + fine(D.note);
    function sac(cx, m, n) {   // m: ok | wet | bare | shut | peep
      var r = m === 'shut' ? 24 : m === 'peep' ? 42 : m === 'bare' ? 36 : 40, cy = 92 + (40 - r), s = P('M' + (cx - 8) + ' ' + (cy - r + 4) + 'V44M' + (cx + 8) + ' ' + (cy - r + 4) + 'V44', 'stroke="#c67d78" stroke-width="3"'), cid = 'txl' + n;
      s += '<clipPath id="' + cid + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="#c67d78" stroke-width="' + (m === 'shut' ? 8 : 4) + '"/>';
      var lv = { ok: 0, wet: .55, bare: .3, shut: .9, peep: .15 }[m]; if (lv) s += '<rect clip-path="url(#' + cid + ')" x="' + (cx - r) + '" y="' + (cy + r - 2 * r * lv) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + (m === 'shut' ? '#e8b0a5' : '#74c0fc') + '"/>';
      if (m === 'ok') s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 7) + '" fill="none" stroke="#f2b705" stroke-width="5"/>'; else if (m === 'peep' || m === 'wet') s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 7) + '" fill="none" stroke="#f2b705" stroke-width="5" stroke-dasharray="' + (m === 'wet' ? '14 10' : '6 16') + '"/>';
      if (m === 'bare') [[-14, 4], [2, -6], [15, 6], [-3, 14]].forEach(function (q) { s += '<circle cx="' + (cx + q[0]) + '" cy="' + (cy + q[1]) + '" r="6.500" fill="#fff" stroke="#74a9cf" stroke-width="2"/>'; });
      if (m === 'peep') s += P('M' + cx + ' 50v20m-7 -8l7 9 7 -9', 'fill="none" stroke="#2b8a3e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"');
      return s;
    }
    function show(i) {
      var x = D.items[i], bad = x.sacs.filter(function (m) { return m === 'shut' || m === 'bare'; }).length, end = x.spo2 >= 94 ? '#e03131' : x.spo2 >= 88 ? '#b23a5e' : '#5f3dc4', s = '<rect width="352" height="190" rx="12" fill="#fdf3f0"/>' + P('M20 40H332', 'stroke="#c67d78" stroke-width="18" stroke-linecap="round"') + P('M20 40H332', 'stroke="#fff" stroke-width="12" stroke-linecap="round"') + T(28, 44, 'air', 's', 'start');
      [72, 176, 280].forEach(function (c, n) { s += sac(c, x.sacs[n], n); });
      s += '<defs><linearGradient id="txlv"><stop offset="0" stop-color="#4263eb"/><stop offset=".25" stop-color="#4263eb"/><stop offset="1" stop-color="' + end + '"/></linearGradient></defs><rect x="8" y="142" width="336" height="22" rx="11" fill="url(#txlv)"/>' + P('M318 146l9 7 -9 7', 'fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"') + T(12, 181, 'blood in: blue', 's', 'start') + T(340, 181, 'out: SpO₂ ' + x.spo2 + '%', '', 'end');
      press($$('.p-b', host), i); $('.l-a', host).innerHTML = svg(352, 190, x.label + ': ' + bad + ' of 3 air sacs not working, SpO2 ' + x.spo2, s); $('.l-t', host).innerHTML = box(x.sev, x.text);
    }
    each(host, '.p-b', function (b, i) { show(i); }); show(0);
  }

  [['txface', Face], ['txhelp', Help], ['txboard', Board], ['txapap', Apap], ['txgas', Gas], ['txecg', Ecg], ['txthermo', Thermo], ['txtrio', Trio], ['txshiv', Shiv], ['txlung', Lung]].forEach(function (c) { S.register(c[0], c[1], c[0]); });
  // long titles with slashes: let the phone break the line after a slash; the text stays the same
  function wrapTitle() { var h = $('h1'); if (h) h.innerHTML = esc(h.textContent).replace(/\/(?=[a-z])/g, '/<wbr>'); }
  window.ToxicUI = { wrapTitle: wrapTitle, lineAt: lineAt, phOf: phOf, f: f, strip: strip, zoneAt: zoneAt };
})();
