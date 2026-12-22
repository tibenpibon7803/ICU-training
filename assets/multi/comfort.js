/*!
 * ComfortUI — drawings and small games for modules/multisystem/: palliative-care, end-of-life, pain, failure-to-thrive.
 * Vanilla JS, offline, no sound, nothing moves by itself. Load after shock.js, assets/skills/icp.js and assets/multi/hai.js
 * (chips, rows, message boxes, tabs, two-button games come from icp.css + hai.css). Styles in comfort.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <i>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   cfroads   { stops:[{label, sev?, rows:[row]}] (5), start?, note? }       two kinds of care side by side; band shape in CUT
 *   cfcheck   { items:[{t, icon}], say:[0, 1, 2 or more (html)], sev?:[3], note? }     tap what fits
 *   cftalk    { who, turns:[{step, says, opts:[{t, ok?, re, why (html)}]}], done (html) }     family meeting, one reply at a time
 *   cfdying   { stops:[{label, sev, look:{...bust}, breath:'even'|'uneven'|'waves'|'jaw'|'none', cap, rows:[row]}], start?, note? }
 *   cfrdos    { items:[{id, label}] (8), zones:[{max, sev, text (html)}], note? }      each sign turned on = 2 points; bust drawing follows
 *   cfroom    { items:[{id, label, icon, text (html)}] (6: mon, rail, chair, light, music, home), start, mid, done (html) }
 *   cfpath    { drugs:[{label, icon, at:[0 skin | 1 nerve | 2 spine | 3 brain], text (html)}], start, note? }
 *   cfequi    { min, max, start (mg IV morphine), rows:[{name, per:[low, high] (per 1 mg morphine), unit, dec, on, last, kid:[sev, text]}], cut:[.25, .5], text (html), cutText (html), note? }
 *   cfposs    { items:[{k, label, sev, eyes, vals:[rr, co2, spo2], rows:[row]}], start, note? }
 *   cfpillars { roof, items:[{id, label, icon, rows:[row], fix (html)}] (4), start, done (html), note? }
 *   cffrail   { start, items:[{sev, name, text (html)}] (9), say:[{max, sev, text (html)}], note? }
 * PUBLIC: window.ComfortUI = { equal(row, mg, cut?), bust(o), CUT }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('ComfortUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    cftalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    cfban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    cfpill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    cfpaper: '<path d="M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 15h7"/>',
    cfpeople: '<circle cx="8" cy="8" r="3"/><circle cx="16.500" cy="8" r="3"/><path d="M2.500 20c0-4 2.500-6 5.500-6s4 1.500 4.300 3c.4-1.700 1.700-3 4.200-3 3 0 5 2 5 6"/>',
    cffan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c-2-5 1-8 4-6 2 2 0 5-4 6zM14 12c5-2 8 1 6 4-2 2-5 0-6-4zM12 14c2 5-1 8-4 6-2-2 0-5 4-6zM10 12c-5 2-8-1-6-4 2-2 5 0 6 4z"/>',
    cfchair: '<path d="M7 3v10h10M7 13v8M17 13v8M7 17h10"/>',
    cfbulb: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/>',
    cfnote: '<path d="M9 18V5l10-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
    cfphoto: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-4 4 3 3-3 4 4"/>',
    cfbell: '<path d="M6 17V11a6 6 0 0 1 9-5M18 10v7l2 1H4zM10 21h4M4 3l17 17"/>',
    cfbed: '<path d="M3 6v13M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6"/><circle cx="6.500" cy="11.500" r="1.500"/>',
    cffood: '<path d="M6 3v6a2 2 0 0 0 4 0V3M8 11v10M17 3c-3 2-3 8 0 10v8"/>',
    cfwalk: '<circle cx="13" cy="4" r="2"/><path d="M13 7l-2 7 4 3 1 5M11 14l-3 7M13 8l4 4M12 8l-4 3"/>',
    cftooth: '<path d="M7 3c2 0 3 1 5 1s3-1 5-1c3 0 4 4 3 7-1 4-1 11-4 11-2 0-1-7-4-7s-2 7-4 7c-3 0-3-7-4-11-1-3 0-7 3-7z"/>',
    cfshield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8 12l3 3 5-6"/>',
    cfstick: '<path d="M4 7l12 12M13 5l6 6M8 20l12-12M3 14l7 7"/>',
    cfnerve: '<path d="M3 12h5l2-6 4 12 2-6h5"/>',
    cfpump: '<rect x="5" y="3" width="14" height="12" rx="2"/><path d="M8 7h8M12 15v3c0 2 2 3 4 3M9 11h2"/>',
    cfmagnet: '<path d="M6 3v9a6 6 0 0 0 12 0V3h-4v9a2 2 0 0 1-4 0V3zM6 7h4M14 7h4"/>',
    cfchild: '<circle cx="12" cy="7" r="3.500"/><path d="M6 21c0-5 2.500-8 6-8s6 3 6 8M9 4l-2-2M15 4l2-2"/>',
    cfstar: '<path d="M12 3l2.700 6 6.300.600-4.800 4.300 1.500 6.300L12 17l-5.700 3.200 1.500-6.300L3 9.600 9.300 9z"/>',
    cfscale: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9a6 6 0 0 1 8 0M12 12l2-3"/>',
    cfbowel: '<path d="M5 4h12a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h11v5"/>',
    cfsick: '<circle cx="12" cy="12" r="9"/><path d="M8 9h1M15 9h1M8 16c1-2 2 0 3-1s2 1 3 0 1 1 2 1"/>'
  });

  /* ---------- helpers ---------- */
  function box(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function chips(items, cols) { return '<div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + items.map(function (x) { return '<button type="button" class="chip-b p-b" style="' + sevVars(x.sev || 'info') + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
  function grid(items) { return '<div class="ha-grid cf-tg">' + items.map(function (x) { return '<button type="button" aria-pressed="false">' + icon(x.icon) + '<span>' + esc(x.t || x.label) + '</span></button>'; }).join('') + '</div>'; }
  function svg(w, h, label, s, cls) { return '<svg class="ic-svg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function P(d, a) { return '<path d="' + d + '" ' + (a || '') + '/>'; }
  function R(x, y, w, h, r, a) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" ' + a + '/>'; }
  function C(x, y, r, a) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + a + '/>'; }
  function E(x, y, rx, ry, a) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" ' + a + '/>'; }
  function T(x, y, t, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" ' + (a || '') + '>' + esc(t) + '</text>'; }
  var LN = 'fill="none" stroke-linecap="round" stroke-linejoin="round" ';

  /* ---------- a person in bed, seen from the foot end ---------- */
  // o: skin, hand (colors), eyes: open|half|shut|wide, mouth: calm|open|grunt|smile, fear, flare, acc, belly, rest, blot, fast
  function bust(o) {
    var up = o.acc ? 9 : 0, sk = o.skin || '#dba57c', hd = o.hand || sk, ln = '#5b3c28', s = '';
    s += R(8, 6, 144, 92, 22, 'fill="#fff" stroke="#c3cfdc" stroke-width="2"');
    s += P('M14 172C14 132 34 ' + (118 - up) + ' 62 ' + (108 - up) + 'H98C126 ' + (118 - up) + ' 146 132 146 172Z', 'fill="#bcd9f2" stroke="#6f9cc4" stroke-width="1.500"');
    s += R(66, 82, 28, 34, 8, 'fill="' + sk + '"');
    if (o.acc) s += P('M71 90L76 112M89 90L84 112', LN + 'stroke="' + ln + '" stroke-width="3"') + P('M30 108l-5-8M130 108l5-8', LN + 'stroke="#c92a2a" stroke-width="3.500"');
    s += P('M50 52C46 20 66 14 80 14s34 6 30 38z', 'fill="#adb5bd"');
    s += E(80, 58, 28, 35, 'fill="' + sk + '" stroke="' + ln + '" stroke-width="1.500"') + P('M53 48C54 26 68 22 80 22s26 4 27 26C98 36 90 34 80 34S62 36 53 48Z', 'fill="#adb5bd"');
    [68, 92].forEach(function (x, i) {
      if (o.eyes === 'shut') s += P('M' + (x - 6) + ' 56q6 5 12 0', LN + 'stroke="' + ln + '" stroke-width="2.500"');
      else if (o.eyes === 'half') s += P('M' + (x - 6) + ' 55h12a6 5 0 0 1-12 0z', 'fill="#fff" stroke="' + ln + '" stroke-width="1.800"') + C(x, 57, 2, 'fill="#22303f"');
      else s += E(x, 55, o.eyes === 'wide' ? 7 : 6, o.eyes === 'wide' ? 6.5 : 4, 'fill="#fff" stroke="' + ln + '" stroke-width="1.800"') + C(x, 55, 2.6, 'fill="#22303f"');
      var d = i ? 1 : -1;
      s += o.fear ? P('M' + (x + 7 * d) + ' 47L' + (x - 5 * d) + ' 41', LN + 'stroke="' + ln + '" stroke-width="3"') : P('M' + (x - 6) + ' 47q6-3 12 0', LN + 'stroke="' + ln + '" stroke-width="2.200"');
    });
    s += P('M80 56v11', LN + 'stroke="' + ln + '" stroke-width="1.800"') + (o.flare ? E(74, 70, 4, 3, 'fill="#4e2a1a"') + E(86, 70, 4, 3, 'fill="#4e2a1a"') + P('M66 66q-4 4 0 8M94 66q4 4 0 8', LN + 'stroke="#c92a2a" stroke-width="2.500"') : P('M75 69q5 4 10 0', LN + 'stroke="' + ln + '" stroke-width="2"'));
    s += o.mouth === 'open' ? E(80, 82, 7, 6, 'fill="#5c1f1f" stroke="' + ln + '" stroke-width="1.500"') : o.mouth === 'grunt' ? E(80, 81, 4, 3.5, 'fill="#5c1f1f"') + P('M106 78q5 4 0 8M113 75q8 7 0 14', LN + 'stroke="#c92a2a" stroke-width="2.500"') : o.mouth === 'smile' ? P('M71 79q9 7 18 0', LN + 'stroke="' + ln + '" stroke-width="2.500"') : P('M73 81h14', LN + 'stroke="' + ln + '" stroke-width="2.500"');
    if (o.belly) s += P('M80 118v14M74 127l6 6 6-6', LN + 'stroke="#c92a2a" stroke-width="3.500"');
    s += P('M10 150Q80 ' + (o.belly ? 128 : 140) + ' 150 150V178H10Z', 'fill="#e7dff5" stroke="#a394c4" stroke-width="1.500"');
    [44, 116].forEach(function (x) { s += E(x, 152, 15, 9, 'fill="' + hd + '" stroke="' + ln + '" stroke-width="1.500"') + P('M' + (x - 5) + ' 146v6M' + x + ' 145v7M' + (x + 5) + ' 146v6', LN + 'stroke="' + ln + '" stroke-width="1.200"'); if (o.blot) s += C(x - 7, 155, 3, 'fill="#7b5ea7" opacity=".7"') + C(x + 3, 156, 3.5, 'fill="#7b5ea7" opacity=".7"') + C(x + 9, 151, 2.5, 'fill="#7b5ea7" opacity=".7"'); });
    if (o.rest) s += P('M24 140q-7 8-2 17M136 140q7 8 2 17M18 137q-9 12-3 23M142 137q9 12 3 23', LN + 'stroke="#c92a2a" stroke-width="2.500"');
    if (o.fast) s += P('M48 122q6-5 12 0t12 0M88 122q6-5 12 0t12 0', LN + 'stroke="#c92a2a" stroke-width="3"');
    if (o.heart) s += '<g transform="translate(110 112) scale(1)">' + P('M12 20C4 14 2 9 5 6s6-1 7 2c1-3 4-5 7-2s1 8-7 14z', 'fill="#e03131" stroke="#fff" stroke-width="1.500"') + '</g>';
    return s;
  }

  /* ---------- two roads ---------- */
  var CUT = [.8, .66, .46, .12, 0]; // share of the band that is "treat the illness" at each stop (sketch)
  function Roads(host, data) {
    var D = data.cfroads, X = [34, 102, 170, 238, 306], top = 26, h = 104; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card"><div class="r-a"></div>' + chips(D.stops, 5).replace('ic-chips', 'ic-chips cf-5') + '<div class="r-t" aria-live="polite"></div></div>' + fine(D.note);
    function y(i) { return top + h * CUT[i]; }
    var edge = 'M0 ' + (top + h * .84) + ' L' + X.map(function (x, i) { return x + ' ' + y(i); }).slice(0, 4).join(' L') + ' L272 ' + top;
    function show(i) {
      var s = R(0, top, 340, h, 12, 'fill="#ffd8a8"') + '<clipPath id="cfrc">' + R(0, top, 340, h, 12, '') + '</clipPath>';
      s += P(edge + ' L0 ' + top + ' Z', 'fill="#74c0fc" clip-path="url(#cfrc)"') + P(edge, LN + 'stroke="#fff" stroke-width="3"');
      s += P('M206 ' + (top + h - 4) + 'V' + (top + 46) + 'L270 ' + (top + 12) + 'V' + (top + h - 4) + 'Z', LN + 'stroke="#c2410c" stroke-width="2.500" stroke-dasharray="6 5"');
      s += P('M' + X[i] + ' ' + (top - 4) + 'V' + (top + h + 6), LN + 'stroke="#0b2545" stroke-width="5" opacity=".28"');
      s += P('M272 ' + (top - 8) + 'V' + (top + h + 6), LN + 'stroke="#0b2545" stroke-width="2" stroke-dasharray="3 4"') + T(272, 13, 'death', 'class="s"');
      s += T(104, top + 32, 'Treat the illness') + T(112, top + h - 8, 'Comfort + support') + T(238, top + h - 14, 'Hospice') + T(307, top + 50, 'Family', 'class="s"') + T(307, top + 66, 'grief', 'class="s"') + T(307, top + 82, 'care', 'class="s"');
      s += P('M' + (X[i] - 9) + ' ' + (top + h + 18) + 'L' + X[i] + ' ' + (top + h + 6) + 'l9 12z', 'fill="#0b2545"');
      $('.r-a', host).innerHTML = svg(340, 150, 'Two kinds of care run side by side. ' + D.stops[i].label, s);
      press($$('.p-b', host), i); $('.r-t', host).innerHTML = D.stops[i].rows.map(row).join('');
    }
    each(host, '.p-b', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ---------- tap what fits ---------- */
  function Check(host, data) {
    var D = data.cfcheck, on = {}, V = D.sev || ['info', 'moderate', 'severe']; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card">' + grid(D.items) + '<div class="c-t" aria-live="polite"></div></div>' + fine(D.note);
    function paint() { var n = Object.keys(on).filter(function (k) { return on[k]; }).length, z = Math.min(n, 2); $('.c-t', host).innerHTML = box(V[z], (n ? '<b>' + n + (n === 1 ? ' sign. ' : ' signs. ') + '</b>' : '') + D.say[z], n ? 'phone' : 'info'); }
    each(host, '.cf-tg button', function (b, i) { on[i] = !on[i]; b.setAttribute('aria-pressed', on[i] ? 'true' : 'false'); paint(); }); paint();
  }

  /* ---------- family meeting ---------- */
  function Talk(host, data) {
    var D = data.cftalk, N = D.turns.length, i, first, tries; host.classList.add('ic', 'cf');
    function rail(k) { return '<ol class="cf-rail" style="--n:' + N + '">' + D.turns.map(function (t, n) { return '<li class="' + (n < k ? 'ok' : n === k ? 'on' : '') + '">' + (n < k ? esc(t.step) : n + 1) + '</li>'; }).join('') + '</ol>'; }
    function start() { i = 0; first = 0; turn(); }
    function turn(foc) {
      var t = D.turns[i]; tries = 0;
      host.innerHTML = '<div class="card">' + rail(i) + '<h3 tabindex="-1" class="k-h">' + icon('cfpeople') + esc(D.who) + '</h3><p class="cf-b her">' + esc(t.says) + '</p><div class="k-re" aria-live="polite"></div><div class="cf-op">' + shuffle(t.opts).map(function (o) { return '<button type="button" class="cf-b me" data-n="' + t.opts.indexOf(o) + '">' + esc(o.t) + '</button>'; }).join('') + '</div></div>';
      each(host, '.cf-op button', function (b) {
        var o = t.opts[+b.dataset.n];
        $('.k-re', host).innerHTML = (o.ok ? '<p class="cf-b me on">' + esc(o.t) + '</p>' : '') + '<p class="cf-b her">' + esc(o.re) + '</p>' + box(o.ok ? 'normal' : 'severe', (o.ok ? '<b>' + esc(t.step) + '.</b> ' : '') + o.why) + (o.ok ? '<button type="button" class="btn k-n">' + (i + 1 < N ? 'Next' : 'Finish') + icon('right') + '</button>' : '');
        if (!o.ok) { tries++; b.disabled = true; return; }
        if (!tries) first++;
        $('.cf-op', host).innerHTML = ''; $('.cf-rail', host).outerHTML = rail(i + 1);
        $('.k-n', host).addEventListener('click', function () { i++; if (i < N) turn(true); else end(); }); $('.k-n', host).focus({ preventScroll: true });
      });
      if (foc) $('.k-h', host).focus({ preventScroll: true });
    }
    function end() {
      host.innerHTML = '<div class="card">' + rail(N) + '<h3 tabindex="-1" class="k-h">' + icon('star') + first + ' of ' + N + ' right first time</h3>' + box('normal', D.done) + '<button type="button" class="btn btn-ghost k-a">' + icon('refresh') + 'Again</button></div>';
      $('.k-h', host).focus({ preventScroll: true }); $('.k-a', host).addEventListener('click', function () { start(); $('.k-h', host).focus({ preventScroll: true }); });
    }
    start();
  }

  /* ---------- timeline of dying ---------- */
  function breath(kind) {
    var d = 'M4 40', x;
    function b(w, a) { d += 'c' + w * .25 + ' ' + (-a * 1.33) + ' ' + w * .75 + ' ' + (-a * 1.33) + ' ' + w + ' 0'; }
    function f(w) { d += 'h' + w; }
    if (kind === 'even') for (x = 0; x < 9; x++) b(18, 20);
    else if (kind === 'uneven') [[16, 14], [22, 26], [14, 10], [12, 0], [20, 22], [14, 12], [24, 28], [14, 0], [16, 12], [10, 16]].forEach(function (q) { if (q[1]) b(q[0], q[1]); else f(q[0]); });
    else if (kind === 'waves') { [8, 16, 26, 16, 8].forEach(function (a) { b(12, a); }); f(40); [8, 16, 26, 16, 8].forEach(function (a) { b(12, a); }); }
    else if (kind === 'jaw') { f(10); b(10, 16); f(46); b(10, 14); f(62); b(10, 10); f(14); }
    else f(162);
    return d;
  }
  function Dying(host, data) {
    var D = data.cfdying, n = D.stops.length; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card">' + chips(D.stops, n).replace('ic-chips', 'ic-chips cf-5') + '<div class="cf-pt"><div class="d-a"></div><div class="d-b"></div></div><div class="d-t" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) {
      var x = D.stops[i]; press($$('.p-b', host), i);
      $('.d-a', host).innerHTML = svg(160, 180, 'Person in bed: ' + x.label, bust(x.look));
      $('.d-b', host).innerHTML = '<b>Breathing</b>' + svg(170, 52, 'Breathing pattern: ' + x.cap, P('M4 40H166', LN + 'stroke="#d0dae5" stroke-width="2"') + P(breath(x.breath), LN + 'stroke="#1565c0" stroke-width="3.500"')) + '<span>' + esc(x.cap) + '</span>';
      $('.d-t', host).innerHTML = x.rows.map(row).join('');
    }
    each(host, '.p-b', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ---------- breathing distress, eight signs ---------- */
  function Rdos(host, data) {
    var D = data.cfrdos, on = {}; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card"><div class="cf-rd"><div class="d-a"></div><div class="d-g" role="group" aria-label="Signs">' + D.items.map(function (x) { return '<button type="button" aria-pressed="false" data-id="' + x.id + '">' + esc(x.label) + '</button>'; }).join('') + '</div></div><div class="cf-m"><i></i><u></u></div><div class="d-t" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var n = 2 * D.items.filter(function (x) { return on[x.id]; }).length, z = D.zones.filter(function (q) { return n <= q.max; })[0];
      $('.d-a', host).innerHTML = svg(160, 180, 'Person in bed, ' + n + ' of 16 points', bust({ skin: '#dba57c', eyes: on.fear ? 'wide' : n ? 'half' : 'shut', fear: on.fear, mouth: on.grunt ? 'grunt' : 'calm', flare: on.flare, acc: on.acc, belly: on.belly, rest: on.rest, fast: on.rr, heart: on.hr }));
      $('.cf-m', host).setAttribute('style', sevVars(z.sev)); $('.cf-m i', host).style.width = n / 16 * 100 + '%';
      $('.d-t', host).innerHTML = box(z.sev, '<b>' + n + ' of 16.</b> ' + z.text);
    }
    each(host, '.d-g button', function (b) { var k = b.dataset.id; on[k] = !on[k]; b.setAttribute('aria-pressed', on[k] ? 'true' : 'false'); paint(); }); paint();
  }

  /* ---------- the room ---------- */
  function Room(host, data) {
    var D = data.cfroom, on = {}, last = null; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card"><div class="m-a"></div>' + grid(D.items) + '<div class="m-t" aria-live="polite"></div></div>';
    function art() {
      var L = on.light, s = R(0, 0, 340, 176, 12, 'fill="' + (L ? '#fbe9cf' : '#e9f0f7') + '"') + R(0, 146, 340, 30, 0, 'fill="' + (L ? '#e2c49a' : '#cbd6e2') + '"');
      s += R(14, 18, 56, 52, 4, 'fill="' + (L ? '#ffc078' : '#d0ebff') + '" stroke="#7d8fa3" stroke-width="3"') + P('M42 18v52M14 44h56', 'stroke="#7d8fa3" stroke-width="2"');
      s += L ? P('M306 66h26l-6-22h-14z', 'fill="#ffd43b" stroke="#b08900" stroke-width="1.500"') + P('M319 66v80', 'stroke="#7d6a45" stroke-width="4"') : R(120, 0, 100, 8, 3, 'fill="#fff" stroke="#adb5bd"') + P('M124 10L96 60M216 10l28 50M170 10v44', LN + 'stroke="#fff" stroke-width="5"');
      s += R(236, 26, 56, 40, 5, 'fill="' + (on.mon ? '#5c6b7a' : '#0b1626') + '" stroke="#40536a" stroke-width="2"') + P('M264 66v14', 'stroke="#7d8fa3" stroke-width="4"') + (on.mon ? T(264, 51, 'dark', 'class="s" style="fill:#fff"') : P('M242 48h10l4-12 5 20 4-8h21', LN + 'stroke="#69db7c" stroke-width="2.500"') + P('M298 30q7 8 0 16M305 25q11 13 0 26', LN + 'stroke="#c92a2a" stroke-width="3"'));
      if (on.home) s += R(90, 28, 26, 20, 2, 'fill="#fff" stroke="#8a5a37" stroke-width="3"') + C(99, 37, 3.500, 'fill="#dba57c"') + C(108, 37, 3.500, 'fill="#8a5a37"');
      // bed
      s += P('M112 144V98M282 144v-22', LN + 'stroke="#868e96" stroke-width="6"') + R(110, 116, 174, 14, 5, 'fill="#fff" stroke="#adb5bd" stroke-width="1.500"') + R(116, 98, 42, 20, 9, 'fill="#fff" stroke="#c3cfdc" stroke-width="1.500"');
      s += C(140, 92, 14, 'fill="#dba57c" stroke="#5b3c28" stroke-width="1.500"') + P('M128 86a14 14 0 0 1 22-5c-6-1-14 0-22 5z', 'fill="#adb5bd"') + P('M139 93q3 2 6 0', LN + 'stroke="#5b3c28" stroke-width="1.800"') + P('M154 116C154 98 178 98 200 100s76 4 82 16z', 'fill="' + (on.home ? '#f7a8b8' : '#dbe4ee') + '" stroke="#8b9bb0" stroke-width="1.500"') + (on.home ? P('M176 101v15M200 101v15M224 102v14M248 105v11', 'stroke="#fff" stroke-width="3"') : '');
      if (!on.rail) s += P('M168 88h98M174 88v28M196 88v28M218 88v28M240 88v28M262 88v28', LN + 'stroke="#495057" stroke-width="4"');
      if (on.chair) { s += P('M60 100v44M60 124h30v20', LN + 'stroke="#7d6a45" stroke-width="5"') + C(80, 74, 13, 'fill="#8a5a37"') + P('M67 72c0-16 26-16 26 0-6-5-18-6-26 0z', 'fill="#2f241d"') + P('M66 124c-2-24 6-34 16-34s14 14 14 34z', 'fill="#2b8a9e"') + P(on.rail ? 'M88 98Q108 108 160 108' : 'M88 98q8 12 14 14', LN + 'stroke="#8a5a37" stroke-width="6"'); }
      if (on.music) s += '<g transform="translate(180 50)">' + P('M6 22V4l16-3v17', LN + 'stroke="#6741d9" stroke-width="3"') + C(3, 22, 4, 'fill="#6741d9"') + C(19, 18, 4, 'fill="#6741d9"') + '</g>';
      return svg(340, 176, 'Hospital room, ' + n() + ' of 6 changes made', s);
    }
    function n() { return D.items.filter(function (x) { return on[x.id]; }).length; }
    function paint() { var k = n(); $('.m-a', host).innerHTML = art(); $('.m-t', host).innerHTML = box(k === 6 ? 'normal' : 'info', k === 6 ? D.done : last == null ? D.start : D.items[last].text); }
    each(host, '.cf-tg button', function (b, i) { var k = D.items[i].id; on[k] = !on[k]; last = on[k] ? i : null; b.setAttribute('aria-pressed', on[k] ? 'true' : 'false'); paint(); }); paint();
  }

  /* ---------- pain path ---------- */
  function Path(host, data) {
    var D = data.cfpath, on = {}, last = null, NM = ['Skin, tissue', 'Nerve', 'Spinal cord', 'Brain']; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card"><div class="p-f"></div><div class="ic-chips" style="--n:3" role="group" aria-label="Drugs">' + D.drugs.map(function (x) { return '<button type="button" class="chip-b g-b' + (x.label.length > 12 ? ' cf-l' : '') + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="p-t" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var hit = [0, 0, 0, 0]; D.drugs.forEach(function (d, i) { if (on[i]) d.at.forEach(function (a) { hit[a] = 1; }); });
      var w = 11, W = [], k; for (k = 0; k < 4; k++) { if (hit[k]) w = Math.max(1.5, w - 3.2); W.push(w); }
      var s = '', red = LN + 'stroke="#e03131" stroke-width="';
      // hand
      s += '<g transform="translate(4 98)">' + P('M10 62V34c0-6 8-6 8 0V12c0-6 9-6 9 0v-4c0-6 9-6 9 0v4c0-6 9-6 9 0v10c0-6 8-6 8 0v24c0 12-8 20-20 20H26C16 66 10 66 10 62Z', 'fill="#dba57c" stroke="#5b3c28" stroke-width="1.800"') + P('M22 26l10 10M32 26L22 36', LN + 'stroke="#c92a2a" stroke-width="4"') + '</g>';
      // cord and brain
      s += R(196, 74, 26, 112, 10, 'fill="#fff3bf" stroke="#b08900" stroke-width="1.800"') + P('M196 94h26M196 114h26M196 134h26M196 154h26', 'stroke="#d9bf66" stroke-width="2"');
      s += P('M244 58c-10-26 16-44 36-38 20-10 48 4 48 28 6 20-14 34-30 28-10 8-30 6-36-4-8 0-16-4-18-14z', 'fill="#f3b9b4" stroke="#b56a65" stroke-width="2"') + P('M262 34c8 0 12 6 10 14M290 26c-4 8 0 14 8 16M306 60c-4-8-14-8-18-2', LN + 'stroke="#c67d78" stroke-width="2.500"');
      // signal: thinner after every block
      s += P('M34 128H100', red + W[0] + '"') + P('M100 128H209', red + W[1] + '"') + P('M209 128V70Q209 52 236 50', red + W[2] + '"') + P('M236 50H284', red + W[3] + '"') + C(284, 50, 3 + W[3], 'fill="#e03131"');
      [[46, 112], [116, 128], [209, 104], [262, 50]].forEach(function (q, i) { if (hit[i]) s += C(q[0], q[1], 13, 'fill="#2b8a3e" stroke="#fff" stroke-width="2.500"') + P('M' + (q[0] - 6) + ' ' + q[1] + 'l4 5 8-9', LN + 'stroke="#fff" stroke-width="3"'); });
      s += T(40, 190, NM[0]) + T(130, 154, NM[1]) + T(272, 172, NM[2]) + T(288, 98, NM[3]) + P('M226 168l8 0', LN + 'stroke="#b08900" stroke-width="2"');
      $('.p-f', host).innerHTML = svg(340, 196, 'Pain signal from hand to brain. Blocked at: ' + (NM.filter(function (x, i) { return hit[i]; }).join(', ') || 'nowhere'), s);
      var n = hit[0] + hit[1] + hit[2] + hit[3];
      $('.p-t', host).innerHTML = box(n > 2 ? 'normal' : n ? 'moderate' : 'severe', (last == null ? D.start : D.drugs[last].text) + (n > 2 ? ' <b>' + n + ' places blocked: that is multimodal.</b>' : ''), 'info');
    }
    each(host, '.g-b', function (b, i) { on[i] = !on[i]; last = on[i] ? i : null; b.setAttribute('aria-pressed', on[i] ? 'true' : 'false'); paint(); }); paint();
  }

  /* ---------- equal doses ---------- */
  function equal(r, mg, cut) { return [r.per[0] * mg * (cut ? 1 - cut[1] : 1), r.per[1] * mg * (cut ? 1 - cut[0] : 1)]; }
  function Equi(host, data) {
    var D = data.cfequi, mg = D.start, cut = false; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card"><label class="ic-lab"><span>Morphine IV</span><b class="e-o"></b></label><div class="ic-rng"><button type="button" class="ic-pm" aria-label="Less">−</button><input type="range" class="rng-neu" min="' + D.min + '" max="' + D.max + '" step="1" aria-label="Morphine IV, mg"><button type="button" class="ic-pm" aria-label="More">+</button></div><div class="e-r"></div><button type="button" class="chip-b e-c" aria-pressed="false">' + icon('refresh') + '<span>Switching drugs? Cut for safety</span></button><div class="e-t" aria-live="polite"></div></div>' + fine(D.note);
    var r = $('input', host);
    function f(v, d) { return String(+v.toFixed(d)); }
    function paint() {
      r.value = mg; $('.e-o', host).textContent = mg + ' mg'; $$('.ic-pm', host)[0].disabled = mg <= D.min; $$('.ic-pm', host)[1].disabled = mg >= D.max;
      $('.e-r', host).innerHTML = '<table class="cf-eq"><tr><th></th><th>' + (cut ? 'After cut' : 'Equal') + '</th><th>Starts</th><th>Lasts</th><th>Kidneys</th></tr>' + D.rows.map(function (x, i) {
        var q = equal(x, mg, cut && i ? D.cut : null), a = f(q[0], x.dec), b = f(q[1], x.dec);
        return '<tr><th>' + esc(x.name).replace('|', '-<br>') + '</th><td><b>' + (a === b ? a : a + '–' + b) + '</b> ' + x.unit + (cut && !i ? ' now' : '') + '</td><td>' + x.on + '</td><td>' + x.last + '</td><td><i style="' + sevVars(x.kid[0]) + '">' + esc(x.kid[1]) + '</i></td></tr>';
      }).join('') + '</table>';
      $('.e-c', host).setAttribute('aria-pressed', cut ? 'true' : 'false'); $('.e-t', host).innerHTML = box(cut ? 'normal' : 'severe', cut ? D.cutText : D.text);
    }
    r.addEventListener('input', function () { mg = +r.value; paint(); });
    each(host, '.ic-pm', function (b, i) { mg = Math.max(D.min, Math.min(D.max, mg + (i ? 1 : -1))); paint(); });
    each(host, '.e-c', function () { cut = !cut; paint(); }); paint();
  }

  /* ---------- sleepiness steps ---------- */
  function Poss(host, data) {
    var D = data.cfposs; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card"><div class="cf-st" role="group" aria-label="How sleepy">' + D.items.map(function (x, i) { return '<button type="button" style="' + sevVars(x.sev) + ';--d:' + i * 7 + 'px" aria-pressed="false">' + svg(50, 50, x.label, face(x.eyes)) + '<b>' + esc(x.k) + '</b><span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="p-v"></div><div class="p-t" aria-live="polite"></div></div>' + fine(D.note);
    function face(e) {
      var s = C(25, 25, 21, 'fill="#dba57c" stroke="#5b3c28" stroke-width="2"');
      [17, 33].forEach(function (x) { s += e === 'open' ? E(x, 22, 4.5, 4, 'fill="#fff" stroke="#5b3c28" stroke-width="1.500"') + C(x, 22, 2, 'fill="#22303f"') : e === 'half' ? P('M' + (x - 5) + ' 21h10a5 4 0 0 1-10 0z', 'fill="#fff" stroke="#5b3c28" stroke-width="1.800"') + C(x, 23, 1.500, 'fill="#22303f"') : e === 'slit' ? P('M' + (x - 5) + ' 22h10M' + (x - 4) + ' 25h8', LN + 'stroke="#5b3c28" stroke-width="2"') : P('M' + (x - 5) + ' 22q5 4 10 0', LN + 'stroke="#5b3c28" stroke-width="2.200"'); });
      return s + (e === 'out' ? E(25, 35, 4, 5, 'fill="#5c1f1f"') : e === 'slit' ? E(25, 34, 3, 2.5, 'fill="#5c1f1f"') : P('M18 33q7 5 14 0', LN + 'stroke="#5b3c28" stroke-width="2.200"'));
    }
    function show(i) {
      var x = D.items[i]; press($$('.cf-st button', host), i);
      $('.p-v', host).innerHTML = '<div class="cf-vs"><div><small>Breaths/min</small><b>' + x.vals[0] + '</b></div><div><small>ETCO₂</small><b>' + x.vals[1] + '</b></div><div><small>SpO₂ on O₂</small><b>' + x.vals[2] + '%</b></div></div>';
      $('.p-t', host).innerHTML = x.rows.map(row).join('');
    }
    each(host, '.cf-st button', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ---------- four pillars ---------- */
  function Pillars(host, data) {
    var D = data.cfpillars, ok = {}, cur = 0; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card"><div class="l-a"></div>' + chips(D.items.map(function (x) { return { label: x.label, icon: x.icon, sev: 'severe' }; }), 4) + '<div class="l-t" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var X = [52, 130, 210, 288], h = D.items.map(function (x) { return ok[x.id] ? 0 : 1; }), n = h[0] + h[1] + h[2] + h[3];
      var yl = 58 + 9 * (h[0] + h[1]) + 3 * (h[2] + h[3]), yr = 58 + 9 * (h[2] + h[3]) + 3 * (h[0] + h[1]);
      function ry(x) { return yl + (yr - yl) * (x - 20) / 300; }
      var s = R(6, 158, 328, 10, 4, 'fill="#adb5bd"');
      D.items.forEach(function (x, i) {
        var t = ry(X[i]) + 2, H = 158 - t, c = ok[x.id] ? '#8ce99a' : '#ffc9c9', l = ok[x.id] ? '#2b8a3e' : '#c92a2a', lean = h[i] ? (i < 2 ? -7 : 7) : 0;
        s += P('M' + (X[i] - 19) + ' 158L' + (X[i] - 19 + lean) + ' ' + t + 'H' + (X[i] + 19 + lean) + 'L' + (X[i] + 19) + ' 158Z', 'fill="' + c + '" stroke="' + l + '" stroke-width="' + (i === cur ? 4 : 2) + '"');
        if (h[i]) s += P('M' + (X[i] - 14) + ' ' + (t + H * .3) + 'l12 8-6 10 14 10-8 12', LN + 'stroke="#c92a2a" stroke-width="3"'); else s += P('M' + (X[i] - 9) + ' ' + (t + H / 2) + 'l7 8 12-16', LN + 'stroke="#2b8a3e" stroke-width="5"');
      });
      s += P('M12 ' + ry(12) + 'L170 ' + (ry(170) - 46) + 'L328 ' + ry(328) + 'Z', 'fill="#10244f" stroke="#fff" stroke-width="2"') + T(170, ry(170) - 11, D.roof, 'style="fill:#fff"');
      $('.l-a', host).innerHTML = svg(340, 170, 'Four pillars under a roof. ' + n + ' are cracked', s);
      press($$('.p-b', host), cur); $$('.p-b', host).forEach(function (b, i) { b.setAttribute('style', sevVars(h[i] ? 'severe' : 'normal')); });
      var x = D.items[cur];
      $('.l-t', host).innerHTML = (n === 0 ? box('normal', D.done) : '') + x.rows.map(row).join('') + (ok[x.id] ? '<div class="ic-row do">' + icon('check') + '<p>' + x.fix + '</p></div>' : '<button type="button" class="btn l-f">' + icon('hand') + 'Prop it up</button>');
      each(host, '.l-f', function () { ok[x.id] = 1; paint(); $$('.p-b', host)[cur].focus({ preventScroll: true }); });
    }
    each(host, '.p-b', function (b, i) { cur = i; paint(); }); paint();
  }

  /* ---------- frailty picture ---------- */
  function person(n, on) {
    var c = on ? '#1565c0' : '#9fb1c4', a = LN + 'stroke="' + c + '" stroke-width="4.500"', h = function (x, y) { return C(x, y, 6, 'fill="' + c + '"'); };
    return [
      h(24, 9) + P('M21 18L16 33M16 33l9 6-3 12M16 33l-6 9H2M20 21l9 6 5-5M20 21l-9 3-2 7', a),
      h(21, 9) + P('M20 18v16M20 34l7 17M20 34l-7 17M20 21l8 7M20 21l-8 8', a),
      h(20, 9) + P('M20 18v16M20 34l5 17M20 34l-5 17M20 21l6 9M20 21l-6 9', a),
      h(22, 11) + P('M20 20l-2 15M18 35l4 16M18 35l-4 16M20 23l6 9M20 23l-6 8', a),
      h(24, 13) + P('M20 21l-3 15M17 36l4 15M17 36l-5 15M20 24l9 8', a) + P('M30 31v20', a),
      h(23, 15) + P('M18 22l-3 14M15 36l3 15M15 36l-5 15M18 25l11 6', a) + P('M29 30l-3 21M29 30h4l2 21M27 41h7', a),
      h(17, 12) + P('M15 21v15h12v12M15 25l10 6', a) + C(15, 43, 9, LN + 'stroke="' + c + '" stroke-width="3"'),
      h(8, 31) + P('M16 34h24', a) + P('M2 42h36M4 42v9M36 42v9', LN + 'stroke="' + c + '" stroke-width="3"'),
      h(16, 12) + P('M15 21l-1 15h13v14M15 25l9 6M8 18v32M8 38h18', a)
    ][n - 1];
  }
  function Frail(host, data) {
    var D = data.cffrail, v = D.start; host.classList.add('ic', 'cf');
    host.innerHTML = '<div class="card"><div class="f-a"></div><div class="ic-rng"><button type="button" class="ic-pm" aria-label="Fitter">−</button><input type="range" class="rng-neu" min="1" max="9" step="1" aria-label="Frailty level"><button type="button" class="ic-pm" aria-label="Frailer">+</button></div><div class="f-t" aria-live="polite"></div></div>' + fine(D.note);
    var r = $('input', host);
    function paint() {
      var x = D.items[v - 1], z = D.say.filter(function (q) { return v <= q.max; })[0], s = '';
      for (var i = 1; i <= 9; i++) s += '<g transform="translate(' + ((i - 1) * 38 + 1) + ' 4)">' + (i === v ? R(-2, -2, 40, 76, 8, 'fill="#e3f0fd" stroke="#1565c0" stroke-width="2"') : '') + person(i, i === v) + T(18, 69, i) + '</g>';
      $('.f-a', host).innerHTML = svg(344, 82, 'Nine people from very fit to the end of life. Level ' + v + ' is marked', s);
      r.value = v; $$('.ic-pm', host)[0].disabled = v <= 1; $$('.ic-pm', host)[1].disabled = v >= 9;
      $('.f-t', host).innerHTML = box(x.sev, '<b>' + v + '. ' + esc(x.name) + '.</b> ' + x.text + '<br>' + z.text, 'cfwalk');
    }
    r.addEventListener('input', function () { v = +r.value; paint(); });
    each(host, '.ic-pm', function (b, i) { v = Math.max(1, Math.min(9, v + (i ? 1 : -1))); paint(); }); paint();
  }

  [['cfroads', Roads], ['cfcheck', Check], ['cftalk', Talk], ['cfdying', Dying], ['cfrdos', Rdos], ['cfroom', Room], ['cfpath', Path], ['cfequi', Equi], ['cfposs', Poss], ['cfpillars', Pillars], ['cffrail', Frail]].forEach(function (c) { S.register(c[0], c[1], c[0]); });
  window.ComfortUI = { equal: equal, bust: bust, CUT: CUT };
})();
