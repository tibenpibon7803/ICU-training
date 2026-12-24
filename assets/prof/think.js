/*!
 * ThinkUI — drawings and small games for modules/professional/: clinical-inquiry, facilitation-of-learning, systems-thinking.
 * Vanilla JS, offline, no sound, nothing moves by itself. Load after shock.js, assets/skills/icp.js and assets/multi/hai.js (chips, rows, message
 * boxes, tabs, answer buttons come from icp.css + hai.css); `thready` also needs assets/multi/comfort.js (the drawn patient). Styles in think.css.
 * All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <i>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   thpyr    { up, items:[{k (letter), label, rows:[row]}] (top first), start?, note? }                       evidence pyramid
 *   thduel   { title, items:[{cue (html), a, b, ans:'a'|'b', why (html)}], done (html), note? }               two cards, tap one (sides are shuffled)
 *   thpico   { scene (html), slots:[{k, name, ask, opts:[{t, ok?, why (html)}]}], ask (html), done (html) }   build the question, letter by letter
 *   thwheel  { aim (html), bars:[{label, v}] (of 10; first = before), turns:[[row, row, row, row]], done (html), note? }    PDSA wheel
 *   thnnt    { a, b (start values, per 100), aLabel, bLabel, note? }                                          number needed to treat; model in nnt()
 *   thready  { who, items:[{id:'pain'|'sleep'|'fear'|'ear'|'lang'|'tired', label, icon, cue (html), opts:[{t, ok?, why (html)}]}], start (html), done (html), note? }
 *   thcheese { story (html), layers:[{label, hole (html), hold (html)}] (4), open:[bool], stop(label) -> html, first, hit (html), note? }
 *   thfish   { head:[2 lines], items:[{label, rows:[row]}] (6), start?, note? }
 * PUBLIC: window.ThinkUI = { nnt(a, b), figP(), figCI(), figOut(), figIn() }   (fig… = svg text for `art` in icpick)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('ThinkUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    thtalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    thup: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    thshield: '<path d="M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5zM8.500 12l2.500 2.500 4.500-5"/>',
    thlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>',
    thscale: '<path d="M12 3v18M7 21h10M4 7h16M4 7l-2.500 7h5zM20 7l-2.500 7h5z"/>',
    thban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    thpyr: '<path d="M12 3L22 20H2zM8.500 9h7M5.500 14.500h13"/>',
    thpaper: '<path d="M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 15h7"/>',
    thpeople: '<circle cx="8" cy="8" r="3"/><circle cx="16.500" cy="8" r="3"/><path d="M2.500 20c0-4 2.500-6 5.500-6s4 1.500 4.300 3c.4-1.700 1.700-3 4.200-3 3 0 5 2 5 6"/>',
    thear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0M10 9a2 2 0 0 1 4 0"/>',
    thmoon: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>',
    thcheese: '<path d="M3 11L16 4a6 6 0 0 1 5 7zM3 11h18v8H3z"/><circle cx="8" cy="15" r="1.500"/><circle cx="15" cy="15.500" r="2"/>',
    thfish: '<path d="M2 12h15M6 5l4 7-4 7M11 6l4 6-4 6"/><path d="M17 8l5 4-5 4z"/>',
    thbell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4"/>',
    thscan: '<path d="M3 7V4h4M17 4h4v3M21 17v3h-4M7 20H3v-3M7 8v8M10 8v8M13 8v8M17 8v8"/>',
    thcoin: '<circle cx="12" cy="12" r="9"/><path d="M15 9c-1-2-6-2-6 .500s6 2 6 4.500-5 2.500-6 .500M12 5.500v13"/>',
    thbulb: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/>',
    thwheel: '<path d="M20 12a8 8 0 1 1-3-6.200M20 3v4h-4"/>',
    thbag: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M12 11v6M9 14h6"/>',
    thflag: '<path d="M5 22V3M5 4h13l-3 4 3 4H5"/>',
    thcap: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
    thpen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>',
    thexit: '<path d="M4 12h11M11 8l4 4-4 4M20 4v16"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function box(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // click, and Enter / Space for drawn (svg) buttons
  function each(host, sel, fn) {
    $$(sel, host).forEach(function (b, i) {
      b.addEventListener('click', function () { fn(b, i); });
      if (b.tagName !== 'BUTTON') b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(b, i); } });
    });
  }
  function svg(w, h, label, s, cls, role) { return '<svg class="ic-svg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="' + (role || 'img') + '" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function P(d, a) { return '<path d="' + d + '" ' + (a || '') + '/>'; }
  function R(x, y, w, h, r, a) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" ' + (a || '') + '/>'; }
  function C(x, y, r, a) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + (a || '') + '/>'; }
  function T(x, y, t, a) { return '<text x="' + x + '" y="' + y + '" ' + (/text-anchor/.test(a || '') ? '' : 'text-anchor="middle" ') + (a || '') + '>' + esc(t) + '</text>'; }
  function bar(i, n, done) { return '<div class="ha-bar"><span>' + (i + 1) + ' of ' + n + '</span><i><em style="width:' + ((i + (done ? 1 : 0)) / n * 100) + '%"></em></i></div>'; }
  function focus(host, sel) { var e = $(sel, host); if (e) e.focus({ preventScroll: true }); }

  /* ---------- evidence pyramid ---------- */
  function Pyr(host, data) {
    var D = data.thpyr, n = D.items.length; host.classList.add('ic', 'ha', 'th');
    host.innerHTML = '<div class="card ha-2"><div class="th-py" role="group" aria-label="Levels of evidence, strongest on top"><p class="th-up" aria-hidden="true">' + icon('thup') + '<span>' + esc(D.up) + '</span></p>' + D.items.map(function (x, i) {
      var w = 40 + 60 * (i + 1) / n, t = 40 + 60 * i / n, c = (w - t) / 2 / w * 100;
      return '<button type="button" aria-pressed="false" style="width:' + w + '%;--c:' + c.toFixed(2) + '%;--i:' + i + '"><b>' + esc(x.k) + '</b><span>' + esc(x.label) + '</span></button>';
    }).join('') + '</div><div class="th-o" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { press($$('.th-py button', host), i); $('.th-o', host).innerHTML = D.items[i].rows.map(row).join(''); }
    each(host, '.th-py button', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ---------- which one? ---------- */
  function Duel(host, data) {
    var D = data.thduel, i, score, side; host.classList.add('ic', 'ha', 'th');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="q-c"></div></div>' + fine(D.note);
    function paint(a) {
      var x = D.items[i], ok = a === x.ans;
      $('.q-c', host).innerHTML = bar(i, D.items.length, !!a) + '<p class="ha-cue" tabindex="-1">' + x.cue + '</p><div class="ha-ab th-du" style="--n:2">' + side.map(function (k) { return '<button type="button" data-k="' + k + '" class="' + (a ? (k === x.ans ? 'yes' : k === a ? 'no' : 'dim') : '') + '"' + (a ? ' disabled' : '') + '><span>' + esc(x[k]) + '</span></button>'; }).join('') + '</div><div aria-live="polite">' + (a ? box(ok ? 'normal' : 'severe', (ok ? '<b>Yes.</b> ' : '<b>Not this one.</b> ') + x.why) : '') + '</div>' + (a ? '<button type="button" class="btn q-n">' + (i < D.items.length - 1 ? 'Next' : 'See score') + icon('right') + '</button>' : '');
      each(host, '[data-k]', function (b) { if (b.dataset.k === x.ans) score += 1; paint(b.dataset.k); focus(host, '.q-n'); });
      each(host, '.q-n', function () { i += 1; side = shuffle(['a', 'b']); if (i < D.items.length) { paint(); focus(host, '.ha-cue'); } else end(); });
    }
    function end() { $('.q-c', host).innerHTML = '<p class="ha-score" tabindex="-1">' + icon('star') + ' ' + score + ' of ' + D.items.length + '</p>' + box('normal', D.done) + '<button type="button" class="btn btn-ghost ha-ag">' + icon('refresh') + 'Again</button>'; focus(host, '.ha-score'); each(host, '.ha-ag', start); }
    function start() { i = 0; score = 0; side = shuffle(['a', 'b']); paint(); }
    start();
  }

  /* ---------- PICO ---------- */
  function Pico(host, data) {
    var D = data.thpico, n = D.slots.length, i, got, ord; host.classList.add('ic', 'ha', 'th');
    host.innerHTML = '<div class="card"></div>';
    function start() { i = 0; got = []; ord = D.slots.map(function (s) { return shuffle(s.opts); }); paint(); }
    function paint(msg) {
      var s = D.slots[i];
      $('.card', host).innerHTML = '<p class="ha-cue">' + D.scene + '</p><ol class="th-pi">' + D.slots.map(function (x, k) { return '<li class="' + (k < i ? 'ok' : k === i ? 'on' : '') + '"><b>' + x.k + '</b><span>' + esc(got[k] || x.name) + '</span></li>'; }).join('') + '</ol>' +
        (s ? '<p class="ic-q" tabindex="-1">' + esc(s.ask) + '</p><div class="th-op">' + ord[i].map(function (o, k) { return '<button type="button" data-k="' + k + '">' + esc(o.t) + '</button>'; }).join('') + '</div><div class="th-m" aria-live="polite">' + (msg || '') + '</div>'
          : '<div tabindex="-1" class="ic-q th-e">' + box('normal', D.ask, 'search') + '</div>' + box('info', D.done) + '<button type="button" class="btn btn-ghost ha-ag">' + icon('refresh') + 'Again</button>');
      each(host, '.th-op button', function (b) {
        var o = ord[i][+b.dataset.k];
        if (o.ok) { got[i] = o.t; i += 1; paint(box('normal', o.why)); focus(host, '.ic-q'); } else { b.disabled = true; $('.th-m', host).innerHTML = box('severe', '<b>Not here.</b> ' + o.why); }
      });
      each(host, '.ha-ag', function () { start(); focus(host, '.ic-q'); });
    }
    start();
    if (n !== 4 && window.console) console.warn('thpico: expected 4 slots');
  }

  /* ---------- PDSA wheel ---------- */
  function Wheel(host, data) {
    var D = data.thwheel, N = ['Plan', 'Do', 'Study', 'Act'], COL = ['#1565c0', '#2b8a3e', '#b35900', '#8a3b5c'], t = 0, q = 0; host.classList.add('ic', 'ha', 'th');
    host.innerHTML = '<div class="card"><p class="ha-cue">' + D.aim + '</p><div class="ha-2"><div class="w-a"></div><div class="w-t" aria-live="polite"></div></div></div>' + fine(D.note);
    var MID = [[70, 70], [150, 70], [150, 156], [70, 156]], ARC = ['M106 106V8A98 98 0 0 0 8 106Z', 'M114 106V8A98 98 0 0 1 212 106Z', 'M114 114V212A98 98 0 0 0 212 114Z', 'M106 114V212A98 98 0 0 1 8 114Z'];
    function paint(foc) {
      var last = t === D.turns.length - 1 && q === 3, seen = t + (q >= 2 ? 1 : 0), s = '';
      N.forEach(function (nm, k) { s += '<g class="th-q' + (k === q ? ' on' : '') + '" role="button" tabindex="0" aria-pressed="' + (k === q) + '" aria-label="' + nm + '">' + P(ARC[k], 'fill="' + COL[k] + '" opacity="' + (k === q ? 1 : .38) + '"') + T(MID[k][0], MID[k][1], nm, 'class="wt"') + '</g>'; });
      s += C(110, 110, 34, 'fill="#fff"') + T(110, 107, 'Turn', 'class="s"') + T(110, 125, String(t + 1), 'class="wb"');
      D.bars.forEach(function (b, k) { var on = k <= seen, h = on ? b.v * 14 : 6, x = 232 + k * 38; s += R(x, 180 - h, 28, h, 4, 'fill="' + (on ? (k ? '#2b8a3e' : '#8fa3b8') : '#dfe7f0') + '"') + T(x + 14, 174 - h, on ? b.v : '?') + T(x + 14, 198, b.label, 'class="s"'); });
      s += T(284, 216, 'of 10 done', 'class="s"');
      $('.w-a', host).innerHTML = svg(344, 220, 'Plan, Do, Study, Act wheel. Turn ' + (t + 1) + ', ' + N[q], s, '', 'group');
      $('.w-t', host).innerHTML = row(D.turns[t][q]) + (last ? box('normal', D.done) : '') + '<button type="button" class="btn w-n">' + (last ? icon('refresh') + 'Start over' : (q < 3 ? N[q + 1] : 'Turn it again') + icon('right')) + '</button>';
      each(host, '.th-q', function (g, k) { q = k; paint(); $$('.th-q', host)[k].focus({ preventScroll: true }); });
      each(host, '.w-n', function () { if (last) { t = 0; q = 0; } else if (q < 3) q += 1; else { q = 0; t += 1; } paint(1); });
      if (foc) focus(host, '.w-n');
    }
    paint();
  }

  /* ---------- number needed to treat ---------- */
  // a, b = patients out of 100 with the bad event, without and with the treatment. Benefit rounds up, harm rounds down (neither looks better than it is)
  function nnt(a, b) { var d = a - b; return { arr: d, rrr: a ? Math.round(d / a * 100) : 0, n: d > 0 ? Math.ceil(100 / d - 1e-9) : d < 0 ? Math.floor(100 / -d + 1e-9) : null }; }
  function Nnt(host, data) {
    var D = data.thnnt, v = [D.a, D.b]; host.classList.add('ic', 'ha', 'th');
    function ctl(k, label) { return '<label class="ic-lab"><span>' + esc(label) + '</span><b class="n-' + k + '"></b></label><div class="ic-rng"><button type="button" class="ic-pm" data-k="' + k + '" data-d="-1" aria-label="' + esc(label) + ', one less">−</button><input type="range" class="rng-neu" min="0" max="60" step="1" data-k="' + k + '" value="' + v[k] + '" aria-label="' + esc(label) + '"><button type="button" class="ic-pm" data-k="' + k + '" data-d="1" aria-label="' + esc(label) + ', one more">+</button></div>'; }
    host.innerHTML = '<div class="card ha-2"><div>' + ctl(0, D.aLabel) + ctl(1, D.bLabel) + '</div><div><div class="n-g"></div><div class="n-o" aria-live="polite"></div></div></div>' + fine(D.note);
    function paint() {
      var r = nnt(v[0], v[1]), s = '', lo = Math.min(v[0], v[1]), hi = Math.max(v[0], v[1]), i;
      for (i = 0; i < 100; i++) s += C(12 + (i % 20) * 16.6, 10 + Math.floor(i / 20) * 16.6, 6.6, 'fill="' + (i < lo ? '#c92a2a' : i < hi ? (r.arr > 0 ? '#2b8a3e' : '#f08c00') : '#d5dee8') + '"');
      $('.n-g', host).innerHTML = svg(340, 88, '100 patients: ' + lo + ' have the problem either way, ' + (hi - lo) + (r.arr >= 0 ? ' are spared' : ' extra are harmed'), s) + '<p class="th-lg"><span style="--k:#c92a2a">still get it</span><span style="--k:' + (r.arr < 0 ? '#f08c00">extra harm' : '#2b8a3e">spared') + '</span><span style="--k:#c3cfdc">never get it</span></p>';
      $('.n-o', host).innerHTML = !r.arr ? box('info', '<b>No difference.</b> No number needed to treat.') : r.arr > 0 ? box('normal', '<b class="th-big">NNT ' + r.n + '</b> ' + v[0] + ' − ' + v[1] + ' = ' + r.arr + ' fewer per 100. 100 ÷ ' + r.arr + ' → <b>treat ' + r.n + ' to spare one.</b>') : box('critical', '<b class="th-big">Harm: ' + (r.n > 1 ? 'about 1 in ' + r.n : 'more than 1 in 2') + '</b> ' + (-r.arr) + ' <b>more</b> per 100 have the problem with the treatment.');
      [0, 1].forEach(function (k) { $('.n-' + k, host).textContent = v[k] + ' of 100'; $('input[data-k="' + k + '"]', host).value = v[k]; $('input[data-k="' + k + '"]', host).setAttribute('aria-valuetext', v[k] + ' of 100'); });
      $$('.ic-pm', host).forEach(function (b) { var k = +b.dataset.k; b.disabled = +b.dataset.d < 0 ? v[k] <= 0 : v[k] >= 60; });
    }
    $$('input', host).forEach(function (e) { e.addEventListener('input', function () { v[+e.dataset.k] = +e.value; paint(); }); });
    each(host, '.ic-pm', function (b) { v[+b.dataset.k] += +b.dataset.d; paint(); }); paint();
  }

  /* ---------- small figures for the numbers ---------- */
  function figP() { var s = '', i; for (i = 0; i < 100; i++) s += C(12 + (i % 20) * 16.6, 26 + Math.floor(i / 20) * 13, 5, 'fill="' + (i < 3 ? '#c92a2a' : '#d5dee8') + '"'); return svg(340, 90, 'Three dots of one hundred are red', T(170, 12, 'p = 0.03: luck does this 3 times in 100', '') + s); }
  function figCI() {
    var X = function (r) { return 20 + r * 170; }, s = R(X(0), 18, X(1) - X(0), 74, 0, 'fill="#e6f6ea"') + R(X(1), 18, 130, 74, 0, 'fill="#fff0e6"') + P('M190 14V94', 'stroke="#0b2545" stroke-width="2.500" stroke-dasharray="5 4"') + T(190, 110, '1 = no difference', 'class="s"') + T(62, 110, 'helps', 'class="s"') + T(302, 110, 'harms', 'class="s"');
    [[.55, .7, .9, 40, '#2b8a3e', 'clear'], [.5, .8, 1.28, 72, '#c2410c', 'not clear']].forEach(function (c) { s += P('M' + X(c[0]) + ' ' + c[3] + 'H' + X(c[2]) + 'M' + X(c[0]) + ' ' + (c[3] - 7) + 'v14M' + X(c[2]) + ' ' + (c[3] - 7) + 'v14', 'stroke="' + c[4] + '" stroke-width="3.500" fill="none"') + C(X(c[1]), c[3], 7, 'fill="' + c[4] + '"') + T(26, c[3] + 5, c[5], 'text-anchor="start"'); });
    return svg(340, 114, 'Two results. The first stays on the helps side of 1. The second crosses 1.', s);
  }
  function net(out) {
    var s = '', i, sick = [[70, 34], [98, 58], [66, 74], [104, 26]], well = [[214, 30], [264, 52], [212, 72], [276, 28], [282, 72]];
    s += R(20, 8, out ? 220 : 72, 84, 16, 'fill="' + (out ? '#e3f0fd' : '#ffe9e9') + '" stroke="' + (out ? '#1565c0' : '#c92a2a') + '" stroke-width="3"');
    if (!out) { sick = [[46, 32], [70, 56], [46, 76], [120, 36]]; }
    for (i = 0; i < sick.length; i++) s += C(sick[i][0], sick[i][1], 9, 'fill="#c92a2a"');
    for (i = 0; i < well.length; i++) s += C(well[i][0], well[i][1], 9, 'fill="#fff" stroke="#52637a" stroke-width="2.500"');
    return s + T(out ? 130 : 56, 108, 'test positive', 'class="s"') + T(out ? 288 : 216, 108, 'test negative', 'class="s"');
  }
  function figOut() { return svg(340, 114, 'A wide net catches every sick patient and some well ones. Nobody outside the net is sick.', net(true)); }
  function figIn() { return svg(340, 114, 'A tight net holds only sick patients. It misses one.', net(false)); }

  /* ---------- ready to learn? ---------- */
  function Ready(host, data) {
    var D = data.thready, ok = {}, cur = -1, msg = '', ord = D.items.map(function (x) { return shuffle(x.opts); }); host.classList.add('ic', 'ha', 'cf', 'th');
    host.innerHTML = '<div class="card"><p class="ha-cue">' + D.who + '</p><div class="th-rd"><div class="y-f"></div><div class="y-b"></div></div><div class="y-o"></div></div>' + fine(D.note);
    function paint() {
      var n = D.items.filter(function (x) { return ok[x.id]; }).length, all = n === D.items.length;
      var o = { eyes: ok.sleep ? (ok.tired ? 'open' : 'half') : 'shut', mouth: all ? 'smile' : ok.pain ? 'calm' : 'grunt', fear: !ok.fear };
      $('.y-f', host).innerHTML = svg(160, 180, all ? 'Patient awake and smiling' : 'Patient in bed, not ready yet', window.ComfortUI ? window.ComfortUI.bust(o) + (ok.ear ? P('M51 54q-7 2-5 10q2 5 6 1', 'fill="#1565c0" stroke="#0b2545" stroke-width="1.500"') : '') : '') +
        '<div class="th-bar" aria-hidden="true"><i style="width:' + n / D.items.length * 100 + '%"></i></div><p class="th-n">' + (all ? 'Ready' : n + ' of ' + D.items.length + ' fixed') + '</p>';
      $('.y-b', host).innerHTML = D.items.map(function (x, i) { return '<button type="button" class="' + (ok[x.id] ? 'ok' : '') + '" aria-pressed="' + (i === cur) + '">' + icon(ok[x.id] ? 'check' : x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('');
      var x = D.items[cur];
      $('.y-o', host).innerHTML = (x ? '<p class="ic-q" tabindex="-1">' + x.cue + '</p>' + (ok[x.id] ? '' : '<div class="ha-ab th-du" style="--n:2">' + ord[cur].map(function (q, k) { return '<button type="button" data-k="' + k + '"><span>' + esc(q.t) + '</span></button>'; }).join('') + '</div>') : box('info', D.start)) + '<div aria-live="polite">' + msg + (all ? box('normal', D.done, 'star') + '<button type="button" class="btn btn-ghost ha-ag">' + icon('refresh') + 'Again</button>' : '') + '</div>';
      each(host, '.y-b button', function (b, i) { cur = i; msg = ok[D.items[i].id] ? box('normal', D.items[i].opts.filter(function (q) { return q.ok; })[0].why) : ''; paint(); $$('.y-b button', host)[i].focus({ preventScroll: true }); });
      each(host, '[data-k]', function (b) { var q = ord[cur][+b.dataset.k]; if (q.ok) ok[x.id] = 1; msg = box(q.ok ? 'normal' : 'severe', q.why); paint(); focus(host, '.ic-q'); });
      each(host, '.ha-ag', function () { ok = {}; cur = -1; msg = ''; paint(); $$('.y-b button', host)[0].focus({ preventScroll: true }); });
    }
    paint();
  }

  /* ---------- Swiss cheese ---------- */
  function Cheese(host, data) {
    var D = data.thcheese, open = D.open.slice(), last = -1, X = [50, 112, 174, 236]; host.classList.add('ic', 'ha', 'th');
    var s = '', Y = 92;
    s += C(18, Y, 13, 'fill="#c92a2a"') + T(18, Y + 5, '!', 'class="wt"');
    D.layers.forEach(function (l, i) {
      function hole(y, r) { return 'M' + (X[i] + 23 - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0z'; }
      s += '<g class="th-sl" data-i="' + i + '">' + R(X[i] - 7, 0, 60, 186, 0, 'fill="transparent"') + '<g class="mv">' + P('M' + (X[i] + 46) + ' 31l6-6v128l-6 6z', 'fill="#d9a400"') + P('M' + X[i] + ' 27h46v130h-46z' + hole(Y, 14) + hole(45, 8) + hole(136, 9), 'fill="#ffd43b" stroke="#a87900" stroke-width="2" fill-rule="evenodd"') + P('M' + X[i] + ' 27l6-6h46l-6 6z', 'fill="#ffe58a" stroke="#a87900" stroke-width="1.500"') + '</g></g>';
    });
    s += '<g class="c-p"></g><path class="c-l" fill="none" stroke="#c92a2a" stroke-width="6" stroke-linecap="round"/><g class="c-b"></g>';
    host.innerHTML = '<div class="card"><p class="ha-cue">' + D.story + '</p>' + svg(340, 188, 'Four slices of cheese between a danger and a patient', s, 'th-ch') + '<div class="th-cb" role="group" aria-label="Slide a layer">' + D.layers.map(function (l) { return '<button type="button"><b>' + esc(l.label) + '</b><small></small></button>'; }).join('') + '</div><div class="c-t" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var k = open.indexOf(false), hit = k < 0, end = hit ? 300 : X[k] - 10;
      $$('.mv', host).forEach(function (g, i) { g.style.transform = 'translateY(' + (open[i] ? 0 : i % 2 ? -20 : 26) + 'px)'; });
      $('.c-l', host).setAttribute('d', 'M32 ' + Y + 'H' + end);
      $('.c-b', host).innerHTML = hit ? '' : P('M' + (end + 6) + ' ' + (Y - 11) + 'v22', 'stroke="#2b8a3e" stroke-width="7" stroke-linecap="round"');
      $('.c-p', host).innerHTML = C(320, Y - 20, 10, 'fill="' + (hit ? '#c92a2a' : '#2b8a3e') + '"') + P('M305 ' + (Y + 36) + 'v-26q0-16 15-16t15 16v26z', 'fill="' + (hit ? '#c92a2a' : '#2b8a3e') + '"') + T(318, Y + 56, hit ? 'harm' : 'safe', '');
      $$('.th-cb button', host).forEach(function (b, i) { b.className = open[i] ? 'no' : 'ok'; b.setAttribute('aria-label', D.layers[i].label + ': ' + (open[i] ? 'hole lined up' : 'holds') + '. Tap to slide.'); $('small', b).textContent = open[i] ? 'hole' : 'holds'; });
      $('.c-t', host).innerHTML = (last < 0 ? '' : row([open[last] ? 'warn' : 'check', D.layers[last].label, open[last] ? D.layers[last].hole : D.layers[last].hold])) + box(hit ? 'critical' : 'normal', hit ? D.hit : D.stop(D.layers[k].label));
    }
    function flip(i) { open[i] = !open[i]; last = i; paint(); }
    each(host, '.th-cb button', function (b, i) { flip(i); }); $$('.th-sl', host).forEach(function (g, i) { g.addEventListener('click', function () { flip(i); }); }); paint();
  }

  /* ---------- fishbone ---------- */
  function Fish(host, data) {
    var D = data.thfish; host.classList.add('ic', 'ha', 'th');
    var s = P('M8 112H258', 'stroke="#0b2545" stroke-width="7" stroke-linecap="round"') + P('M252 72L334 112L252 152Z', 'fill="#c92a2a" stroke="#c92a2a" stroke-width="8" stroke-linejoin="round"') + T(282, 109, D.head[0], 'class="wt"') + T(282, 126, D.head[1], 'class="wt"');
    D.items.forEach(function (x, i) { var c = i % 3, up = i < 3, bx = 4 + c * 82, by = up ? 2 : 176; s += '<g class="th-fb" role="button" tabindex="0" aria-label="' + esc(x.label) + '">' + P('M' + (bx + 40) + ' ' + (up ? 48 : 176) + 'L' + (bx + 74) + ' 112', 'class="ln"') + R(bx, by, 78, 46, 11, '') + T(bx + 39, by + 28, x.label) + '</g>'; });
    host.innerHTML = '<div class="card ha-2"><div>' + svg(344, 224, 'Fishbone diagram. Six groups of causes lead to the event', s, 'th-fi', 'group') + '</div><div class="f-t" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { $$('.th-fb', host).forEach(function (g, k) { g.classList.toggle('on', k === i); g.setAttribute('aria-pressed', k === i); }); $('.f-t', host).innerHTML = D.items[i].rows.map(row).join(''); }
    each(host, '.th-fb', function (g, i) { show(i); }); show(D.start || 0);
  }

  [['thpyr', Pyr], ['thduel', Duel], ['thpico', Pico], ['thwheel', Wheel], ['thnnt', Nnt], ['thready', Ready], ['thcheese', Cheese], ['thfish', Fish]].forEach(function (c) { S.register(c[0], c[1], c[0]); });
  window.ThinkUI = { nnt: nnt, figP: figP, figCI: figCI, figOut: figOut, figIn: figIn };
})();
