/*!
 * HttUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/skills/head-to-toe.html.
 * Pure vanilla JS, no dependencies, offline, no sound. All drawings are original, simple and non-graphic.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css + htt.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js, lesson/lesson.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   htdoor   { tabs:[calm, sick], items:[{id:'airway'|'breath'|'color'|'monitor'|'drips'|'alarm', label, look (html), calm (html), call (html)}], foot (html) }
 *   htpass   { tabs:[full, focused], fnote (html), items:[{label, look (html), ok (html), call (html), links:[{label, href}], focus?: true}] (11, head to toe) , done (html) }
 *   htpulse  { items:[{id:'carotid'|'brachial'|'radial'|'femoral'|'popliteal'|'pt'|'dp', label, where (html), tip (html)}],
 *              scale:[{g, name, text (html)}] (0 to 4), note (html) }
 *   ht6p     { title, items:[{p, text}], do (html), links:[{label, href}] }
 *   htedema  { stops:[{g, pit, mm (drawing), back, text (html)}] (4), note (html) }
 *   htpics   { items:[{pic:'both'|'one'|'sacrum'|'face'|'firm', label, sev, text (html), do (html)}] }
 *   htflow   { head:[a, b], rows:[[sign, good (html), poor (html)]], mottle:{title, stops:[html x6], note (html)}, foot (html) }
 *   htmatch  { labels:{warm, cold}, cases:[{clue (html), vit, a:'warm'|'cold', name, why (html), no (html)}], end (html) }
 *   htchange { times:[a, b], labels:{now, soon, watch}, legend (html), cases:[{who, rows:[{k, a, b, art?:[kind, stateA, stateB], hint? (html: said when tapped and wrong)}],
 *              key (row index), found (html), a:'now'|'soon'|'watch', name, why (html), no:{...} (html)}], end (html) }
 *   htchart  { items:[{bad, good (html)}], foot (html) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('HttUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, icon = S.icon, sevVars = U.sevVars;
  U.addIcons({
    htdoor: '<path d="M5 21V3h11v18M3 21h18M16 6h3v15"/><path d="M12.5 12h.01"/>',
    htsides: '<path d="M8 3v13a3 3 0 0 1-3 3H3M16 3v13a3 3 0 0 0 3 3h2M10.5 9h3M12 7.5v3"/>',
    htdop: '<path d="M4 20l7-7M9 11l4 4 5-5-4-4zM16 4a6 6 0 0 1 4 4M13 1.8A10 10 0 0 1 22 11"/>',
    htpen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13 7l4 4"/>'
  });

  /* ------------------------------------------------------------ helpers */
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function P(d, f, st, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x ? ' ' + x : '') + '/>'; }
  function E(cx, cy, rx, ry, f, x) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (x ? ' ' + x : '') + '/>'; }
  function R(x, y, w, h, r, f, x2) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (x2 ? ' ' + x2 : '') + '/>'; }
  function T(x, y, t, c, a) { return '<text class="ht-t ' + (c || '') + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
  function svg(w, h, s, lbl, role) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="' + (role || 'img') + '" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function line(ic, k, html, cls) { return '<p class="ht-l ' + (cls || '') + '">' + icon(ic) + '<span>' + (k ? '<b class="ht-k">' + esc(k) + '</b> ' : '') + html + '</span></p>'; }
  function go(links) { return (links || []).map(function (l) { return '<a class="ht-go" href="' + esc(l.href) + '">' + esc(l.label) + icon('right') + '</a>'; }).join(''); }
  function pin(p, n, st, lbl) {
    return '<g class="ht-pin ' + st + '" data-i="' + n + '" role="button" tabindex="0" aria-pressed="' + /\bon\b/.test(st) + '" aria-label="' + esc(lbl) + '"><circle class="hit" cx="' + p[0] + '" cy="' + p[1] + '" r="25"/><circle class="d" cx="' + p[0] + '" cy="' + p[1] + '" r="14"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle">' + (n + 1) + '</text></g>';
  }
  function lead(p, on) { return '<path class="ht-ld' + (on ? ' on' : '') + '" fill="none" d="M' + p[0] + ' ' + p[1] + 'L' + p[2] + ' ' + p[3] + '"/>'; }
  function taps(host, fn) {
    $$('.ht-pin', host).forEach(function (g) {
      function hit() { fn(+g.getAttribute('data-i')); var a = $('.ht-pin.on', host); if (a) a.focus({ preventScroll: true }); }
      g.addEventListener('click', hit);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } });
    });
  }
  function dots(n, i) { var s = ''; for (var k = 0; k < n; k++) s += '<i class="' + (k < i ? 'dn' : k === i ? 'on' : '') + '"></i>'; return '<div class="ht-tr" aria-hidden="true">' + s + '</div>'; }
  function wave(x, y, w, amp, c, n) { // simple ECG-like trace
    var d = 'M' + x + ' ' + y, st = w / n, i;
    for (i = 0; i < n; i++) d += 'h' + st * 0.34 + 'l' + st * 0.06 + ' ' + -amp + 'l' + st * 0.08 + ' ' + amp * 1.35 + 'l' + st * 0.06 + ' ' + -amp * 0.35 + 'h' + st * 0.12 + 'q' + st * 0.09 + ' ' + -amp * 0.4 + ' ' + st * 0.18 + ' 0h' + st * 0.16;
    return P(d, null, c, 2);
  }
  var SK = '#eebd98', SL = '#a9714a', GN = '#bfe0e6', GL = '#6fa9b5';

  /* ------------------------------------------------------------ the figure (front view, 200 x 440). Patient's right = your left */
  var ARM = ['M68 96L50 150L38 206', 'M132 96L150 150L162 206'], LEG = ['M84 214L82 304', 'M116 214L118 304'], CALF = ['M82 304L80 384', 'M118 304L120 384'];
  function figure(o) {
    o = o || {}; var s = '', f = SK, l = SL;
    function both(d, w) { return P(d, null, l, w + 4); }
    function fil(d, w) { return P(d, null, f, w); }
    var body = 'M64 88C78 78 122 78 136 88C142 112 133 150 133 176C137 194 139 206 136 218H64C61 206 63 194 67 176C67 150 58 112 64 88Z';
    s += ARM.map(function (d) { return both(d, 17); }).join('') + LEG.map(function (d) { return both(d, 29); }).join('') + CALF.map(function (d) { return both(d, 21); }).join('') + both('M100 58V82', 17);
    s += E(36, 218, 9, 13, f, 'stroke="' + l + '" stroke-width="2"') + E(164, 218, 9, 13, f, 'stroke="' + l + '" stroke-width="2"') + E(77, 404, 11, 17, f, 'stroke="' + l + '" stroke-width="2"') + E(123, 404, 11, 17, f, 'stroke="' + l + '" stroke-width="2"');
    s += P(body, f, l, 2) + ARM.map(function (d) { return fil(d, 17); }).join('') + LEG.map(function (d) { return fil(d, 29); }).join('') + CALF.map(function (d) { return fil(d, 21); }).join('') + fil('M100 58V82', 17);
    s += P('M69 415h16M115 415h16', null, l, 1.4) + P('M74 304q8 5 16 0M110 304q8 5 16 0', null, l, 1.4, 'opacity=".6"');
    s += E(100, 36, 23, 27, f, 'stroke="' + l + '" stroke-width="2"') + P('M77 34C72 4 128 4 123 34C118 20 108 17 100 17S82 20 77 34Z', '#4d3a2c');
    s += P('M89 37h6M105 37h6', null, '#4a2e1c', 2.6) + P('M93 51q7 3 14 0', null, '#8d4d3a', 2.2);
    if (o.gown) s += P('M66 92C80 100 120 100 134 92C140 114 131 150 132 176C138 204 142 228 142 254H58C58 228 62 204 68 176C69 150 60 114 66 92Z', GN, GL, 2) + ARM.map(function (d, i) { return P(i ? 'M133 98L143 126' : 'M67 98L57 126', null, GL, 22) + P(i ? 'M133 98L143 126' : 'M67 98L57 126', null, GN, 18); }).join('');
    else s += P('M62 206H138L136 226L108 232L100 244L92 232L64 226Z', '#5c8fa3', '#3d6c80', 2) + P('M82 112q8 5 14 1M118 112q-8 5 -14 1M100 168v3', null, l, 1.6, 'opacity=".6"');
    return s;
  }

  /* ------------------------------------------------------------ htdoor: the room from the door */
  var DP = { airway: [66, 90, 98, 118], breath: [150, 100, 128, 144], color: [30, 164, 86, 126], monitor: [186, 30, 208, 40], drips: [330, 186, 306, 166], alarm: [330, 66, 311, 42] };
  function room(sick) {
    var fc = sick ? '#b9c0cf' : SK, fl = sick ? '#6f7890' : SL, red = '#e03131';
    var s = R(0, 0, 348, 232, 12, '#eaf3f6') + P('M0 210H348V232H0Z', '#c9d9de') + P('M0 210H348', null, '#a9c0c8', 2);
    // window and monitor
    s += R(14, 16, 58, 48, 4, '#cfe6f5', 'stroke="#fff" stroke-width="4"') + P('M43 16V64M14 40H72', null, '#fff', 3);
    s += P('M242 86v12', null, '#5c7080', 5) + R(196, 14, 92, 74, 7, '#0b1f33', 'stroke="' + (sick ? red : '#5c7080') + '" stroke-width="3"');
    s += wave(201, 34, 44, 11, sick ? '#ff8787' : '#69db7c', sick ? 4 : 2) + T(284, 35, sick ? '138' : '82', sick ? 'p' : 'g', 'end') + T(203, 57, 'SpO₂', 'w', 'start') + T(284, 57, sick ? '82' : '97', sick ? 'p' : 'g', 'end') + T(203, 78, 'BP', 'w', 'start') + T(284, 78, sick ? '74/38' : '124/70', sick ? 'p' : 'y', 'end');
    // call light over the door side
    s += '<g' + (sick ? ' class="ht-pulse"' : '') + '>' + (sick ? E(306, 34, 18, 18, '#ff6b6b', 'opacity=".35"') : '') + P('M297 40v-6a9 9 0 0 1 18 0v6z', sick ? red : '#cfd8de', '#5c7080', 2) + '</g>';
    // IV pole and pump
    s += P('M300 66V206M288 208h24M288 70h24', null, '#8798a5', 4) + R(288, 72, 16, 27, 4, '#dff1fb', 'stroke="#6b93ad" stroke-width="2"') + R(284, 126, 34, 44, 5, '#33475e') + R(289, 131, 24, 14, 2, sick ? red : '#2b8a3e') + T(301, 142.5, sick ? '!' : '✓', 'w') + P('M296 99V126', null, '#6b93ad', 2) + P('M288 160C262 176 238 150 214 156', null, '#6b93ad', 2.4);
    // bed, head up
    s += P('M52 118L92 168H252V184H84L40 126Z', '#fff', '#9db3c8', 2.5) + P('M88 184V206M240 184V206M78 208h20M230 208h20', null, '#8798a5', 5) + P('M100 184H232', null, '#9db3c8', 6);
    // patient
    s += '<g>' + P('M100 140L132 166L176 158L244 162', null, fl, 28) + P('M100 140L132 166L176 158L244 162', null, GN, 24) + P('M108 142C130 144 140 152 186 150L252 158V170H128Z', '#a9d3dd', GL, 2);
    var hx = sick ? 102 : 92, hy = sick ? 116 : 108;
    s += P('M' + (hx - 2) + ' ' + (hy + 14) + 'l4 12', null, fc, 13) + '<g transform="rotate(' + (sick ? 28 : -8) + ' ' + hx + ' ' + hy + ')">' + E(hx, hy, 18, 20, fc, 'stroke="' + fl + '" stroke-width="2"') + P('M' + (hx - 19) + ' ' + (hy + 4) + 'C' + (hx - 26) + ' ' + (hy - 26) + ' ' + (hx + 6) + ' ' + (hy - 28) + ' ' + (hx + 15) + ' ' + (hy - 12) + 'C' + (hx - 2) + ' ' + (hy - 14) + ' ' + (hx - 8) + ' ' + (hy - 4) + ' ' + (hx - 19) + ' ' + (hy + 4) + 'Z', '#4d3a2c') +
      (sick ? P('M' + (hx + 4) + ' ' + (hy - 1) + 'h6', null, '#33384a', 2.4) + E(hx + 11, hy + 11, 4, 4.5, '#4a3550') : '<circle cx="' + (hx + 7) + '" cy="' + (hy - 2) + '" r="2.2" fill="#33241a"/>' + P('M' + (hx + 7) + ' ' + (hy + 10) + 'q5 1 8 -3', null, '#8d4d3a', 2.2)) +
      P('M' + (hx + 17) + ' ' + (hy + 4) + 'C' + (hx + 4) + ' ' + (hy + 6) + ' ' + (hx - 8) + ' ' + (hy + 2) + ' ' + (hx - 14) + ' ' + (hy + 10), null, '#4a9bd4', 2.6) + '</g>';
    s += P(sick ? 'M118 140L142 158L162 170' : 'M118 142L150 156L188 148', null, fl, 14) + P(sick ? 'M118 140L142 158L162 170' : 'M118 142L150 156L188 148', null, fc, 10.5) + '</g>';
    if (sick) s += P('M118 92l-3 7M126 104l-4 6M82 88l-2 6', null, '#3f8fd0', 3.4) + P('M136 124q8 4 6 12M145 119q11 6 9 18', null, red, 2.6);
    return s;
  }
  function Door(host, data) {
    var D = data.htdoor, sick = false, cur = 0;
    host.classList.add('ht', 'ht-door');
    host.innerHTML = '<div class="card"><div class="ht-tabs t2" role="group" aria-label="Room">' + D.tabs.map(function (t, i) { return '<button type="button" class="ht-b' + (i ? ' bad' : '') + '" data-s="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div><div class="ht-two"><figure class="ht-fig"></figure><div class="ht-out" aria-live="polite"></div></div>' + line('phone', '', D.foot, 'ht-note red') + '</div>';
    $$('.ht-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { sick = b.dataset.s === '1'; paint(); }); });
    function paint() {
      var it = D.items[cur], s = room(sick);
      pressed($$('.ht-tabs button', host), function (b) { return (b.dataset.s === '1') === sick; });
      D.items.forEach(function (x, n) { s += lead(DP[x.id], n === cur); });
      D.items.forEach(function (x, n) { s += pin(DP[x.id], n, n === cur ? 'on' : '', x.label); });
      $('.ht-fig', host).innerHTML = svg(348, 232, s, 'ICU room seen from the door. Tap a number.', 'group');
      var o = $('.ht-out', host); o.className = 'ht-out ' + (sick ? 'no' : 'ok');
      o.innerHTML = '<h3>' + (cur + 1) + '. ' + esc(it.label) + '</h3>' + line('eye', 'Look:', it.look) + (sick ? line('warn', 'Stop and call:', it.call) : line('check', 'Calm:', it.calm));
      taps(host, function (i) { cur = i; paint(); });
    }
    paint();
  }

  /* ------------------------------------------------------------ htpass: 11 stops, head to toe */
  var PP = [[320, 28, 186, 30], [24, 60, 162, 66], [320, 84, 182, 92], [24, 118, 144, 142], [320, 140, 184, 140], [24, 176, 156, 190], [320, 322, 284, 336], [24, 238, 150, 312], [320, 206, 206, 226], [24, 312, 62, 312], [24, 392, 72, 416]];
  function bedPic() {
    var s = R(0, 0, 344, 452, 12, '#eaf3f6');
    s += R(64, 8, 216, 432, 16, '#fff', 'stroke="#9db3c8" stroke-width="3"') + R(112, 14, 120, 62, 14, '#dbe8f2', 'stroke="#b6cad9" stroke-width="2"');
    s += P('M66 110V210M278 110V210M66 250V330M278 250V330', null, '#8798a5', 6) + E(80, 430, 9, 9, '#33475e') + E(264, 430, 9, 9, '#33475e') + E(80, 430, 3, 3, '#fff') + E(264, 430, 3, 3, '#fff');
    s += '<g transform="translate(72 12)">' + figure({ gown: 1 }) +
      P('M68 316h26v54h-24zM106 316h26l-2 54h-24z', '#8fc3e8', '#4a86b5', 2, 'opacity=".9"') + P('M69 334h25M69 352h25M106 334h25M106 352h25', null, '#4a86b5', 1.6) + '</g>';
    // breathing tube, neck line, EKG dots, wrist line, urine tube and bag, pump
    s += P('M172 63C172 74 150 76 132 66S92 52 66 62', null, '#3b8fd0', 7) + P('M172 63C172 74 150 76 132 66S92 52 66 62', null, '#e7f5ff', 4) + R(160, 58, 24, 7, 3, '#fff', 'stroke="#3b8fd0" stroke-width="1.6"');
    s += R(180, 82, 13, 13, 3, '#fff', 'stroke="#4a86b5" stroke-width="1.8"') + P('M188 88C214 84 236 96 262 90', null, '#8a5fc0', 2.6);
    s += [[152, 116], [192, 116], [198, 156]].map(function (c) { return E(c[0], c[1], 5, 5, '#fff', 'stroke="#33475e" stroke-width="2"'); }).join('');
    s += R(226, 208, 15, 11, 3, '#fff', 'stroke="#c92a2a" stroke-width="2"') + P('M241 214C258 214 262 200 278 200', null, '#c92a2a', 2.4);
    s += P('M172 262C176 300 206 300 240 312S270 318 284 318', null, '#e0a53a', 3.4) + R(272, 318, 26, 42, 5, '#fff', 'stroke="#5c7080" stroke-width="2"') + P('M273.5 340H296.5V354a4 4 0 0 1-4 4H277.5a4 4 0 0 1-4-4Z', '#f1c84b');
    s += R(46, 288, 34, 48, 5, '#33475e') + R(51, 293, 24, 14, 2, '#2b8a3e') + P('M54 316h6M65 316h6M54 326h6M65 326h6', null, '#cfd8de', 3) + P('M80 312C96 306 100 250 108 226', null, '#4a86b5', 2.4) + R(101, 216, 15, 10, 3, '#fff', 'stroke="#4a86b5" stroke-width="2"');
    return s;
  }
  function Pass(host, data) {
    var D = data.htpass, N = D.items.length, cur = 0, foc = false, seen = [{}, {}];
    host.classList.add('ht', 'ht-pass');
    host.innerHTML = '<div class="card"><div class="ht-tabs t2" role="group" aria-label="Which exam">' + D.tabs.map(function (t, i) { return '<button type="button" class="ht-b" data-s="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div><p class="ht-note ht-fn" hidden>' + D.fnote + '</p>' +
      '<div class="ht-two top"><figure class="ht-fig" style="margin-top:8px"></figure><div><ol class="ht-strip" aria-label="Progress">' + D.items.map(function (x, n) { return '<li>' + (n + 1) + '</li>'; }).join('') + '</ol><div class="ht-out" aria-live="polite"></div><div class="ht-nav"><button type="button" class="btn btn-ghost ht-pv" aria-label="Previous stop">' + icon('left') + '</button><button type="button" class="btn ht-nxt"></button></div></div></div></div>';
    $$('.ht-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { foc = b.dataset.s === '1'; cur = 0; paint(); }); });
    $('.ht-pv', host).addEventListener('click', function () { cur = step(-1); paint(); });
    $('.ht-nxt', host).addEventListener('click', function () { var n = step(1); if (n === cur) { seen[+foc] = {}; cur = 0; } else cur = n; paint(); });
    function step(d) { var i = cur + d; while (i >= 0 && i < N && foc && !D.items[i].focus) i += d; return i < 0 || i >= N ? cur : i; }
    function paint() {
      var it = D.items[cur], sn = seen[+foc], s = bedPic(), last = step(1) === cur;
      sn[cur] = 1;
      function cls(n) { return (n === cur ? 'on' : sn[n] ? 'seen' : '') + (foc && !D.items[n].focus && n !== cur ? ' off' : ''); }
      pressed($$('.ht-tabs button', host), function (b) { return (b.dataset.s === '1') === foc; });
      $('.ht-fn', host).hidden = !foc;
      D.items.forEach(function (x, n) { s += lead(PP[n], n === cur); });
      s += E(PP[cur][2], PP[cur][3], 9, 9, '#ffd43b', 'stroke="#0b2545" stroke-width="2.5"');
      D.items.forEach(function (x, n) { s += pin(PP[n], n, cls(n), x.label); });
      $('.ht-fig', host).innerHTML = svg(344, 452, s, 'ICU patient in bed, seen from above. Tap a number.', 'group');
      $$('.ht-strip li', host).forEach(function (b, n) { b.className = cls(n); });
      $('.ht-out', host).innerHTML = '<h3>' + (cur + 1) + '. ' + esc(it.label) + '</h3>' + line('eye', 'Look:', it.look) + line('check', 'Good:', it.ok, 'good') + line('phone', 'Call now:', it.call, 'call') + go(it.links) + (last ? '<p style="margin-top:8px">' + D.done + '</p>' : '');
      $('.ht-pv', host).disabled = step(-1) === cur;
      $('.ht-nxt', host).innerHTML = last ? icon('refresh') + 'Start again' : 'Next: ' + esc(D.items[step(1)].label) + icon('right');
      taps(host, function (i) { cur = i; paint(); });
    }
    paint();
  }

  /* ------------------------------------------------------------ htpulse: tap points, close-ups of the fingers, the scale */
  var LP = { carotid: [74, 34, 110, 66], brachial: [22, 142, 54, 146], radial: [18, 210, 42, 200], femoral: [22, 254, 84, 224], popliteal: [148, 292, 120, 304], pt: [148, 346, 112, 386], dp: [150, 396, 123, 400] };
  function tips(a) { return a.map(function (t) { return '<g transform="translate(' + t[0] + ' ' + t[1] + ') rotate(' + (t[2] || 0) + ')">' + P('M-9 0C-9 -12 9 -12 9 0V34H-9Z', '#d99a72', '#7d4b2d', 2.2) + P('M-5 -1C-4 -6 4 -6 5 -1V4H-5Z', '#f3cdb3', '#7d4b2d', 1.2) + '</g>'; }).join(''); }
  function art(d) { return P(d, null, '#c92a2a', 6, 'opacity=".28"') + P(d, null, '#c92a2a', 3, 'stroke-dasharray="7 5"'); }
  function close(id) { // 174 x 190 panel
    var s = R(0, 0, 174, 190, 12, '#f3f8fb'), f = SK, l = SL;
    if (id === 'carotid') s += P('M44 0C44 30 52 44 66 52C70 80 66 104 50 118C34 128 14 132 0 138V190H174V138C156 134 138 128 126 116C116 100 114 78 118 52C126 40 130 20 130 0Z', f, l, 2.5) + P('M88 60V128M84 76h8M84 90h8M84 104h8', null, '#7fa9bd', 4) + P('M124 40C112 78 104 110 96 134', null, l, 2.4, 'stroke-dasharray="5 4"') + P('M66 52C82 62 104 62 118 52', null, l, 2.2) + art('M104 134C102 110 106 84 110 62') + tips([[108, 98, -52], [105, 114, -52]]) + T(10, 90, 'windpipe', 'sm ha', 'start') + P('M68 86h12', null, '#44566c', 1.6);
    if (id === 'brachial') s += P('M30 0C32 40 36 70 32 98C28 130 40 164 52 190H124C128 160 140 130 138 98C136 66 134 34 136 0Z', f, l, 2.5) + P('M36 96C62 104 108 104 136 94', null, l, 2.2) + P('M82 30V84', null, '#cfd8de', 9) + art('M112 0C110 40 106 80 100 104C96 128 100 160 98 190') + tips([[106, 80, -78], [104, 98, -78]]) + T(72, 134, 'elbow', 'sm ha') + T(72, 149, 'crease', 'sm ha') + T(66, 20, 'tendon', 'sm ha');
    if (id === 'radial') s += P('M46 190C50 140 50 120 46 98C40 76 46 40 52 20C60 8 116 8 122 22C128 34 128 56 124 74L122 100C122 130 124 160 126 190Z', f, l, 2.5) + P('M46 70C30 58 22 36 26 20C34 12 42 22 48 44', f, l, 2.5) + P('M50 100C72 106 100 106 120 100M50 108C72 113 100 113 120 108', null, l, 1.8) + art('M66 190C64 160 62 130 58 104') + tips([[60, 130, 96], [62, 148, 96], [64, 166, 96]]) + T(4, 84, 'thumb', 'sm ha', 'start') + T(88, 60, 'palm', 'sm ha');
    if (id === 'femoral') s += P('M20 0C16 40 14 80 18 190H156C160 80 160 40 154 0Z', f, l, 2.5) + P('M26 44L118 96', null, '#7fa9bd', 6) + E(26, 42, 9, 9, '#f6eed9', 'stroke="#b9a88a" stroke-width="2.5"') + E(124, 100, 9, 9, '#f6eed9', 'stroke="#b9a88a" stroke-width="2.5"') + art('M84 60C82 92 82 130 88 190') + tips([[80, 104, 0], [98, 110, 0]]) + T(40, 34, 'hip bone', 'sm ha', 'start') + T(152, 128, 'pubic', 'sm ha', 'end') + T(152, 142, 'bone', 'sm ha', 'end') + T(150, 76, 'fold', 'sm ha', 'end');
    if (id === 'popliteal') s += P('M0 78C40 66 66 58 92 44C108 38 124 48 126 66L150 190H104L88 104C60 116 30 126 0 132Z', f, l, 2.5) + E(106, 58, 12, 12, '#f6eed9', 'stroke="#b9a88a" stroke-width="2"') + art('M0 112C40 106 74 94 88 88C98 104 108 150 116 190') + tips([[82, 108, -14], [64, 114, -14]]) + T(52, 34, 'knee a little bent', 'sm ha') + T(12, 176, 'deep: press', 'sm ha', 'start');
    if (id === 'pt') s += P('M36 0C38 50 40 80 30 112C24 140 32 162 50 164H150C162 164 168 154 160 146C140 132 116 116 106 92C100 60 104 30 106 0Z', f, l, 2.5) + E(84, 98, 12, 13, '#f6eed9', 'stroke="#b9a88a" stroke-width="2.5"') + art('M66 0C64 50 62 90 66 112C74 132 90 142 116 148') + tips([[62, 92, 78], [62, 110, 78]]) + P('M97 92L116 72', null, '#44566c', 1.6) + T(138, 56, 'inner', 'sm ha') + T(138, 70, 'ankle', 'sm ha') + T(100, 182, 'heel is left', 'sm ha');
    if (id === 'dp') s += P('M52 0C50 40 40 80 40 118C40 140 46 152 56 154H128C136 146 134 124 128 104C122 70 116 40 116 0Z', f, l, 2.5) + E(56, 160, 14, 17, f, 'stroke="' + l + '" stroke-width="2.5"') + [78, 95, 110, 123].map(function (x, i) { return E(x, 158 - i * 2, 7.5, 13 - i, f, 'stroke="' + l + '" stroke-width="2"'); }).join('') + P('M78 0C72 50 62 100 57 146', null, '#cfd8de', 7) + art('M86 0C86 44 82 82 76 126') + tips([[84, 72, -76], [82, 90, -76]]) + T(8, 74, 'big toe', 'sm ha', 'start') + T(8, 88, 'tendon', 'sm ha', 'start') + P('M52 84l12 4', null, '#44566c', 1.6);
    return s;
  }
  function pwave(a) { // three beats, height by grade
    var h = [0, 14, 34, 50, 66][a], y = 80, d = 'M8 ' + y, i;
    for (i = 0; i < 2; i++) d += 'h12c8 0 9 ' + -h + ' 17 ' + -h + 's12 ' + h * 0.55 + ' 18 ' + h * 0.45 + 's10 ' + h * 0.55 + ' 22 ' + h * 0.55 + 'h12';
    return R(0, 0, 174, 124, 12, '#0b2545') + P('M8 ' + y + 'H166', null, '#3d5c86', 1.6) + P(d, null, a ? '#ff8787' : '#8aa4c4', 3.4);
  }
  function Pulse(host, data) {
    var D = data.htpulse, cur = 6, g = 2;
    host.classList.add('ht', 'ht-pulses');
    host.innerHTML = '<div class="card"><div class="ht-two top"><div><figure class="ht-fig"></figure></div><div><div class="ht-names" role="group" aria-label="Pulse">' + D.items.map(function (x, n) { return '<button type="button" class="ht-b" data-i="' + n + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="ht-out ht-o1" aria-live="polite"></div>' +
      '<div class="ht-scale"><h3>' + icon('pulse') + 'How strong? 0 to 4+</h3><div class="ht-sc" role="group" aria-label="Pulse strength">' + D.scale.map(function (x, n) { return '<button type="button" class="ht-b" data-g="' + n + '">' + esc(x.g) + '</button>'; }).join('') + '</div><div class="ht-out ht-o2" aria-live="polite"></div><p class="ht-fine">' + D.note + '</p></div></div></div></div>';
    $$('.ht-names button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    $$('.ht-sc button', host).forEach(function (b) { b.addEventListener('click', function () { g = +b.dataset.g; scale(); }); });
    function paint() {
      var it = D.items[cur], s = R(0, 0, 344, 430, 12, '#eaf3f6') + '<g transform="translate(-6 0)">' + figure() + '</g>';
      pressed($$('.ht-names button', host), function (b) { return +b.dataset.i === cur; });
      D.items.forEach(function (x, n) { var p = LP[x.id]; s += lead([p[0] - (n === 0 ? 40 : 0), p[1], p[2] - 6, p[3]], n === cur) + E(p[2] - 6, p[3], n === cur ? 7 : 4.5, n === cur ? 7 : 4.5, '#e03131', n === cur ? 'class="ht-pulse" stroke="#fff" stroke-width="2"' : 'stroke="#fff" stroke-width="1.5"'); });
      D.items.forEach(function (x, n) { var p = LP[x.id]; s += pin([p[0] - (n === 0 ? 40 : 0), p[1]], n, n === cur ? 'on' : '', x.label); });
      s += '<g transform="translate(168 24)">' + close(it.id) + R(0, 0, 174, 190, 12, 'none', 'stroke="#0e5a6b" stroke-width="3"') + '</g>' + T(253, 236, 'Where the fingers go') + P('M180 252h20', null, '#c92a2a', 3, 'stroke-dasharray="7 5"') + T(208, 257, 'artery', 'sm', 'start') + '<g transform="translate(168 284)">' + pwave(g) + T(87, 112, esc(D.scale[g].g + ' ' + D.scale[g].name), 'w') + '</g>';
      $('.ht-fig', host).innerHTML = svg(344, 430, s, 'Body with seven pulse points, a close-up of ' + it.label + ' and the pulse strength. Tap a number.', 'group');
      $('.ht-o1', host).innerHTML = '<h3>' + esc(it.label) + '</h3>' + line('hand', 'Fingers:', it.where) + line('info', '', it.tip);
      taps(host, function (i) { cur = i; paint(); });
    }
    function scale() {
      var x = D.scale[g];
      pressed($$('.ht-sc button', host), function (b) { return +b.dataset.g === g; });
      paint();
      $('.ht-o2', host).className = 'ht-out ht-o2 ' + (g === 0 ? 'no' : ''); $('.ht-o2', host).innerHTML = '<p><b>' + esc(x.g + ' = ' + x.name) + '.</b> ' + x.text + '</p>';
    }
    scale();
  }

  /* ------------------------------------------------------------ ht6p: the cold leg */
  function SixP(host, data) {
    var D = data.ht6p, s = R(0, 0, 340, 150, 12, '#eaf3f6');
    function leg(y, f, l) { return P('M0 ' + y + 'H262', null, l, 40) + P('M250 ' + (y + 6) + 'C268 ' + (y + 6) + ' 276 ' + (y - 34) + ' 290 ' + (y - 40), null, l, 28) + P('M0 ' + y + 'H262', null, f, 36) + P('M250 ' + (y + 6) + 'C268 ' + (y + 6) + ' 276 ' + (y - 34) + ' 290 ' + (y - 40), null, f, 24); }
    s += leg(48, SK, SL) + P('M0 48H240C262 48 268 28 280 14', null, '#c92a2a', 5) + leg(116, '#e4e8f0', '#8c9bb3') + P('M0 116H92', null, '#c92a2a', 5) + E(100, 116, 11, 8, '#6b1420') + P('M112 116H240C262 116 268 96 280 82', null, '#a9b4c6', 4, 'stroke-dasharray="6 5"');
    [[176, 106], [204, 124], [226, 108], [150, 126]].forEach(function (c) { s += E(c[0], c[1], 9, 4.5, '#8b7fae', 'opacity=".5"'); });
    s += T(10, 24, 'Warm, pink', 'ha', 'start') + T(10, 142, 'White, cold: clot', 'r ha', 'start');
    host.classList.add('ht', 'ht-sixp');
    host.innerHTML = '<div class="card"><h3>' + icon('warn') + esc(D.title) + '</h3><div class="ht-two" style="margin-top:8px"><figure>' + svg(340, 150, s, 'Two legs: one warm and pink, one white and cold below a clot') + '</figure><div class="ht-6" style="margin-top:0">' + D.items.map(function (x) { return '<span><b>' + esc(x.p) + '</b>' + esc(x.text) + '</span>'; }).join('') + '</div></div>' + line('phone', '', D.do, 'ht-note red') + go(D.links) + '</div>';
  }

  /* ------------------------------------------------------------ htedema: press, let go, watch the dent */
  function Edema(host, data) {
    var D = data.htedema, v = 0, raf = 0;
    host.classList.add('ht', 'ht-ede');
    host.innerHTML = '<div class="card"><div class="ht-two"><figure class="ht-fig"></figure><div><input class="ht-rng" type="range" min="0" max="3" step="1" value="0" aria-label="Edema grade"><div class="ht-ends" aria-hidden="true">' + D.stops.map(function (x) { return '<span>' + esc(x.g) + '</span>'; }).join('') + '</div><div class="ht-big" aria-live="polite"></div><div class="ht-out"></div><button type="button" class="btn ht-nx ht-let" style="margin-top:8px">' + icon('hand') + 'Let go and watch</button><p class="ht-fine">' + D.note + '</p></div></div></div>';
    function draw(k, up) { // k = part of the dent that is left (1..0)
      var x = D.stops[v], full = x.mm * 7.5, d = full * k, y = 74, s = R(0, 0, 340, 196, 12, '#eaf3f6'), t = 'M0 ' + y + 'H110C138 ' + y + ' 142 ' + (y + d) + ' 170 ' + (y + d) + 'S202 ' + y + ' 230 ' + y + 'H340';
      s += P(t + 'V196H0Z', '#f6d9c3') + P('M0 158H340V196H0Z', '#f6eed9', '#cbb78c', 2.5);
      [30, 66, 100, 240, 274, 310, 48, 292].forEach(function (c, i) { s += P('M' + c + ' ' + (i > 5 ? 116 : 98 + (i % 2) * 22) + 'c-4 6 -6 9 -6 12a6 6 0 0 0 12 0c0 -3 -2 -6 -6 -12z', '#74b6e0', null, 0, 'opacity="' + (0.35 + v * 0.18) + '"'); });
      s += P(t, null, SL, 5);
      s += '<g transform="translate(170 ' + (up ? 40 : y + d - 2) + ') rotate(180)">' + P('M-13 0C-13 -17 13 -17 13 0V' + (up ? 60 : 90) + 'H-13Z', '#d99a72', '#7d4b2d', 2.5) + P('M-7 0C-6 -9 6 -9 7 0V6H-7Z', '#f3cdb3', '#7d4b2d', 1.4) + '</g>';
      s += P('M206 ' + y + 'H262M206 ' + (y + full) + 'H262', null, '#0b2545', 1.8, 'stroke-dasharray="4 3"') + P('M250 ' + (y + 1) + 'V' + (y + full - 1), null, '#c92a2a', 3) + T(268, y + full / 2 + 5, esc(x.pit), 'r ha', 'start') + T(10, 182, 'shin bone', 'sm', 'start') + T(10, 64, 'skin', 'sm', 'start') + T(330, 182, 'not to scale', 'sm', 'end');
      $('.ht-fig', host).innerHTML = svg(340, 196, s, 'Finger pressing on the shin. Grade ' + x.g + ', pit ' + x.pit);
    }
    function set() {
      var x = D.stops[v]; cancelAnimationFrame(raf); draw(1, false);
      $('.ht-rng', host).setAttribute('aria-valuetext', x.g);
      $('.ht-big', host).innerHTML = '<span class="g">' + esc(x.g) + '</span><span><small>Dent</small><b>' + esc(x.pit) + '</b></span><span><small>Fills back</small><b>' + esc(x.back) + '</b></span>';
      $('.ht-out', host).innerHTML = '<p>' + x.text + '</p>';
    }
    $('.ht-rng', host).addEventListener('input', function () { v = +this.value; set(); });
    $('.ht-let', host).addEventListener('click', function () {
      var T0 = null, dur = [350, 1300, 2600, 5000][v]; cancelAnimationFrame(raf);
      if (U.reduced && U.reduced()) { draw(0.5, true); return; }
      (function tick(t) { if (t == null) { raf = requestAnimationFrame(tick); return; } if (T0 == null) T0 = t; var k = Math.max(0, 1 - (t - T0) / dur); draw(k, true); if (k > 0) raf = requestAnimationFrame(tick); })();
    });
    set();
  }

  /* ------------------------------------------------------------ htpics: which swelling? */
  function lg(x, w, f) { return P('M' + x + ' -6V58', null, SL, w + 4) + P('M' + x + ' 58v10', null, SL, 18) + E(x, 72, 11, 8, f || SK, 'stroke="' + SL + '" stroke-width="2"') + P('M' + x + ' -6V58', null, f || SK, w) + P('M' + x + ' 56v10', null, f || SK, 14); }
  var PIC = {
    both: function () { return lg(34, 25) + lg(76, 25) + E(34, 40, 6, 4, '#c98d64') + E(76, 40, 6, 4, '#c98d64'); },
    one: function () { return lg(34, 15) + lg(76, 29, '#eda08a') + P('M97 30l9 0M97 42l9 0', null, '#c92a2a', 3); },
    sacrum: function () { return R(6, 58, 98, 12, 5, '#cddbe8', 'stroke="#9db3c8" stroke-width="2"') + E(20, 44, 11, 12, SK, 'stroke="' + SL + '" stroke-width="2"') + P('M36 46C52 40 60 42 68 47L100 50', null, SL, 20) + P('M36 46C52 40 60 42 68 47L100 50', null, SK, 16) + E(64, 56, 13, 6, '#e03131', 'opacity=".55"') + P('M64 82v-8', null, '#c92a2a', 4) + P('M59 78l5 -6 5 6', null, '#c92a2a', 3); },
    face: function () { return E(55, 42, 30, 34, SK, 'stroke="' + SL + '" stroke-width="2"') + E(43, 32, 9, 6, '#f6cfb4', 'stroke="' + SL + '" stroke-width="1.6"') + E(67, 32, 9, 6, '#f6cfb4', 'stroke="' + SL + '" stroke-width="1.6"') + P('M37 33h12M61 33h12', null, '#4a2e1c', 2.4) + E(55, 56, 16, 9, '#d9626b', 'stroke="#8d2f3a" stroke-width="2"') + E(55, 60, 9, 7, '#f08c96', 'stroke="#8d2f3a" stroke-width="2"'); },
    firm: function () { return lg(55, 34, '#dfb596') + P('M38 14q17 6 34 0M38 30q17 6 34 0M39 46q16 6 32 0', null, SL, 2) + P('M80 28h20M88 21l-8 7 8 7', null, '#0b2545', 3); }
  };
  function Pics(host, data) {
    var D = data.htpics;
    host.classList.add('ht', 'ht-pc');
    host.innerHTML = '<div class="card"><div class="ht-pics" role="group" aria-label="Swelling">' + D.items.map(function (it, i) { return '<button type="button" class="ht-b ht-pic" data-i="' + i + '"><svg viewBox="0 0 110 84" aria-hidden="true"><rect width="110" height="84" rx="9" fill="#e8f0f7"/>' + PIC[it.pic]() + '</svg><span>' + esc(it.label) + '</span></button>'; }).join('') + '</div><div class="ht-out" aria-live="polite"></div></div>';
    function show(i) {
      var it = D.items[i], o = $('.ht-out', host);
      pressed($$('.ht-pic', host), function (b) { return +b.dataset.i === i; });
      o.setAttribute('style', sevVars(it.sev) + ';border-left:6px solid var(--sev)');
      o.innerHTML = '<h3>' + esc(it.label) + '</h3><p>' + it.text + '</p>' + line('check', 'Do:', it.do, 'good');
    }
    $$('.ht-pic', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }

  /* ------------------------------------------------------------ htflow: good or poor flow + the mottling slider */
  var SPOTS = (function () { var a = [], s = 7, i; function r() { s = (s * 16807) % 2147483647; return s / 2147483647; } for (i = 0; i < 170; i++) a.push([12 + r() * 316, r(), 4 + r() * 6, 2.5 + r() * 3, r() * 90]); return a; })();
  function knee(v) { // leg lying down: groin left, foot right; kneecap at x = 196
    var lim = [[1, 0], [184, 208], [171, 232], [112, 262], [38, 290], [2, 326]][v], s = R(0, 0, 340, 122, 12, '#eaf3f6'), id = 'htk';
    var d = 'M-4 26C60 22 120 36 170 38C190 34 206 36 222 42C260 40 290 46 312 50C324 34 336 30 344 32V104H-4Z';
    s += '<defs><clipPath id="' + id + '"><path d="' + d + '"/></clipPath></defs>' + P(d, SK, SL, 2.5) + '<g clip-path="url(#' + id + ')">';
    SPOTS.forEach(function (c) { if (v && c[0] >= lim[0] && c[0] <= lim[1]) { var y = v === 1 ? 54 + c[1] * 26 : 34 + c[1] * 66; s += E(c[0], y, c[2], c[3], '#6d3f86', 'opacity=".55" transform="rotate(' + c[4] + ' ' + c[0] + ' ' + y + ')"'); } });
    s += '</g>' + E(196, 66, 20, 21, 'none', 'stroke="' + SL + '" stroke-width="2" stroke-dasharray="4 4"');
    s += P('M38 22V106M112 28V106', null, '#44566c', 1.6, 'stroke-dasharray="4 4"') + T(38, 17, 'groin', 'sm') + T(112, 17, 'mid-thigh', 'sm') + T(196, 17, 'kneecap', 'sm') + T(312, 17, 'foot', 'sm');
    return svg(340, 122, s, 'Leg with mottling score ' + v);
  }
  function Flow(host, data) {
    var D = data.htflow, M = D.mottle;
    host.classList.add('ht', 'ht-flow');
    host.innerHTML = '<div class="card ht-two top"><div><div class="ht-vs"><span></span><span class="a h">' + esc(D.head[0]) + '</span><span class="b h">' + esc(D.head[1]) + '</span>' + D.rows.map(function (r) { return '<span class="k">' + esc(r[0]) + '</span><span class="a">' + r[1] + '</span><span class="b">' + r[2] + '</span>'; }).join('') + '</div><p class="ht-fine">' + D.foot + '</p></div>' +
      '<div class="ht-mot"><h3>' + icon('legs') + esc(M.title) + '</h3><figure class="ht-fig" style="margin-top:8px"></figure><input class="ht-rng" type="range" min="0" max="5" step="1" value="2" aria-label="Mottling score"><div class="ht-ends" aria-hidden="true"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div><div class="ht-out" style="margin-top:6px" aria-live="polite"></div><p class="ht-fine">' + M.note + '</p></div></div>';
    function set(v) { $('.ht-fig', host).innerHTML = knee(v); $('.ht-out', host).innerHTML = '<p><b>' + v + '.</b> ' + M.stops[v] + '</p>'; }
    $('.ht-rng', host).addEventListener('input', function () { set(+this.value); });
    set(2);
  }

  /* ------------------------------------------------------------ htmatch: warm or cold shock */
  function finish(box, ok, n, text, again) {
    box.innerHTML = '<h3 tabindex="-1">' + icon('star') + ok + ' of ' + n + ' right on the first try</h3><p class="ht-clue" style="margin:8px 0 10px">' + text + '</p><button type="button" class="btn btn-ghost ht-ag">' + icon('refresh') + 'Play again</button>';
    $('.ht-ag', box).addEventListener('click', function () { again(); $('h3', box).focus({ preventScroll: true }); });
  }
  function next(box, last, fn) {
    var f = $('.ht-fb', box); f.insertAdjacentHTML('beforeend', '<button type="button" class="btn ht-nx">' + (last ? 'See result' : 'Next patient') + icon('right') + '</button>');
    $('.ht-nx', box).addEventListener('click', function () { fn(); $('h3', box).focus({ preventScroll: true }); });
  }
  function Match(host, data) {
    var D = data.htmatch, N = D.cases.length, i, ok, order, first;
    host.classList.add('ht', 'ht-game'); host.innerHTML = '<div class="card"></div>';
    var box = $('.card', host);
    function start() { i = 0; ok = 0; order = shuffle(D.cases.map(function (c, n) { return n; })); q(); }
    function q() {
      var c = D.cases[order[i]]; first = true;
      box.innerHTML = dots(N, i) + '<h3 tabindex="-1">' + icon('thermo') + 'Warm or cold shock? ' + (i + 1) + ' of ' + N + '</h3><p class="ht-clue" style="margin-top:6px">' + c.clue + '</p><p class="ht-vit">' + icon('pulse') + '<span>' + esc(c.vit) + '</span></p><div class="ht-ops o2" role="group" aria-label="Your answer">' + ['warm', 'cold'].map(function (k) { return '<button type="button" class="ht-b ht-op ' + k + '" data-k="' + k + '">' + icon(k === 'warm' ? 'flame' : 'snow') + '<span>' + esc(D.labels[k]) + '</span></button>'; }).join('') + '</div><div class="ht-fb" aria-live="polite"></div>';
      $$('.ht-op', box).forEach(function (b) { b.addEventListener('click', function () {
        var fb = $('.ht-fb', box);
        if (b.dataset.k !== c.a) { first = false; b.disabled = true; fb.innerHTML = '<div class="ht-out no">' + line('x', 'Not this one.', c.no) + '</div>'; return; }
        if (first) ok++;
        $$('.ht-op', box).forEach(function (x) { x.disabled = true; }); b.classList.add('yes');
        fb.innerHTML = '<div class="ht-out ok"><h3>' + icon('check') + esc(c.name) + '</h3><p>' + c.why + '</p></div>';
        next(box, i === N - 1, function () { i++; if (i === N) finish(box, ok, N, D.end, start); else q(); });
      }); });
    }
    start();
  }

  /* ------------------------------------------------------------ htchange: 07:00 against 11:00 */
  var MINI = { // 62 x 34
    foot: function (st) { var f = st === 'pale' ? '#dfe4ee' : SK, l = st === 'pale' ? '#8c9bb3' : SL; return P('M8 2V16C8 26 14 28 24 28H46', null, l, 14) + P('M8 2V16C8 26 14 28 24 28H46', null, f, 10.5) + (st === 'pale' ? P('M50 6l8 8M58 6l-8 8', null, '#c92a2a', 3) : P('M44 12h4l3 -8 4 14 2 -6h3', null, '#c92a2a', 2)); },
    heart: function (st) { return wave(3, 24, 56, 14, '#c92a2a', st); },
    bag: function (st) { return R(20, 1, 22, 31, 4, '#fff', 'stroke="#5c7080" stroke-width="2"') + R(22, 31 - st, 18, st - 1, 2, '#f1c84b'); },
    lung: function (st) { var n = st, d = 'M3 17', i; for (i = 0; i < n; i++) d += 'q' + 14 / n + ' -26 ' + 28 / n + ' 0t' + 28 / n + ' 0'; return P(d, null, '#0e5a6b', 2.4); }
  };
  function Change(host, data) {
    var D = data.htchange, N = D.cases.length, i, ok, first, L = D.labels, IC = { now: 'phone', soon: 'clock', watch: 'htpen' };
    host.classList.add('ht', 'ht-game'); host.innerHTML = '<div class="card"></div>';
    var box = $('.card', host);
    function start() { i = 0; ok = 0; q(); }
    function mini(a, n) { return a ? '<svg class="m" viewBox="0 0 62 34" aria-hidden="true">' + MINI[a[0]](a[n]) + '</svg>' : ''; }
    function q() {
      var c = D.cases[i]; first = true;
      box.innerHTML = dots(N, i) + '<h3 tabindex="-1">' + esc(c.who) + '</h3><p class="ht-clue"><b>Tap the change that matters most.</b></p><div class="ht-tb"><div class="ht-hd"><span></span><span>' + esc(D.times[0]) + '</span><span>' + esc(D.times[1]) + '</span></div>' + c.rows.map(function (r, n) {
        return '<button type="button" class="ht-row" data-n="' + n + '"><span>' + esc(r.k) + '</span><span>' + mini(r.art, 1) + esc(r.a) + '</span><span>' + mini(r.art, 2) + esc(r.b) + '</span></button>';
      }).join('') + '</div><div class="ht-fa"></div><div class="ht-fb" aria-live="polite"></div>' + (i ? '' : '<p class="ht-fine">' + D.legend + '</p>');
      $$('.ht-row', box).forEach(function (b) { b.addEventListener('click', function () { row(b, c); }); });
    }
    function row(b, c) {
      var n = +b.dataset.n, fb = $('.ht-fb', box);
      if (n !== c.key) { first = false; b.classList.add('no'); b.disabled = true; fb.innerHTML = '<div class="ht-out no">' + line('x', 'Look again.', c.rows[n].hint || 'This barely moved.') + '</div>'; return; }
      $$('.ht-row', box).forEach(function (x) { x.disabled = true; x.classList.remove('no'); }); b.classList.add('yes');
      fb.innerHTML = '';
      $('.ht-fa', box).innerHTML = '<div class="ht-out ok" style="margin-top:10px">' + line('check', 'Yes.', c.found) + '</div><div class="ht-ops o3" role="group" aria-label="What do you do?">' + ['now', 'soon', 'watch'].map(function (k) { return '<button type="button" class="ht-b ht-op ' + k + '" data-k="' + k + '">' + icon(IC[k]) + '<span>' + esc(L[k]) + '</span></button>'; }).join('') + '</div>';
      $$('.ht-op', box).forEach(function (o) { o.addEventListener('click', function () { act(o, c); }); });
      $('.ht-op', box).focus({ preventScroll: true });
    }
    function act(o, c) {
      var k = o.dataset.k, fb = $('.ht-fb', box);
      if (k !== c.a) { first = false; o.disabled = true; fb.innerHTML = '<div class="ht-out no">' + line('x', 'Not this one.', c.no[k]) + '</div>'; return; }
      if (first) ok++;
      $$('.ht-op', box).forEach(function (x) { x.disabled = true; }); o.classList.add('yes');
      fb.innerHTML = '<div class="ht-out ok"><h3>' + esc(c.name) + '</h3><p>' + c.why + '</p></div>';
      next(box, i === N - 1, function () { i++; if (i === N) finish(box, ok, N, D.end, start); else q(); });
    }
    start();
  }

  /* ------------------------------------------------------------ htchart: opinion to fact */
  function Chart(host, data) {
    var D = data.htchart;
    host.classList.add('ht', 'ht-cht');
    host.innerHTML = '<div class="card"><div class="ht-ch">' + D.items.map(function (x, n) { return '<div class="ht-ci"><div class="o">' + icon('x') + '<p>“' + esc(x.bad) + '”</p><button type="button" class="ht-b" aria-expanded="false" aria-controls="htc' + n + '">Rewrite</button></div><p class="n" id="htc' + n + '" hidden>' + x.good + '</p></div>'; }).join('') + '</div><p class="ht-fine">' + D.foot + '</p></div>';
    $$('.ht-ci', host).forEach(function (c) { var b = $('button', c); b.addEventListener('click', function () { var on = $('.n', c).hidden; $('.n', c).hidden = !on; c.classList.toggle('on', on); b.setAttribute('aria-expanded', on ? 'true' : 'false'); b.textContent = on ? 'Hide' : 'Rewrite'; }); });
  }

  S.register('htdoor', Door, 'htdoor');
  S.register('htpass', Pass, 'htpass');
  S.register('htpulse', Pulse, 'htpulse');
  S.register('ht6p', SixP, 'ht6p');
  S.register('htedema', Edema, 'htedema');
  S.register('htpics', Pics, 'htpics');
  S.register('htflow', Flow, 'htflow');
  S.register('htmatch', Match, 'htmatch');
  S.register('htchange', Change, 'htchange');
  S.register('htchart', Chart, 'htchart');
})();
