/*!
 * TeamUI — drawings and small games for modules/professional/collaboration.html and response-to-diversity.html.
 * Vanilla JS, offline, no sound, nothing moves by itself. Load after shock.js and assets/skills/icp.js (chips, rows and message boxes use icp.css).
 * Styles in team.css. All drawings are original and simplified. Skin tones, hair and head covers in the drawings are mixed on purpose and mean nothing.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <i>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   tmbed    { items:[{id, label, icon, look:{bust options}, rows:[row]}] (12, clockwise from top left), start?, note? }     team around the bed
 *   tmcall   { title, items:[{cue (html), opts:[4 tmbed item ids], ans, why (html)}], done (html) }     who do I call; faces come from data.tmbed
 *   tmboard  { who (html), items:[{icon, label, goal, gap? (true = too vague), say? (your words), fixed? (new goal), why (html)}], done (html) }     whiteboard: find the vague goals
 *   tmloop   { items:[{lines:[{who:'a'|'b', t}], brk: 0 (closed) | 1 | 2 | 3, why (html)}], names:[4 labels, closed first], done (html) }     where did the loop break?
 *   tmmap    { items:[{id, label, x, y (0-100), sev, rows:[row]}] (5), start?, note? }     conflict styles: own needs (up) against the other person's needs (right)
 *   tmsyn    { on (competency label), text (html), list:[8 labels], note? }     patient needs meet nurse skills
 *   tmice    { see:[4 labels], items:[{label, icon, rows:[row]}] (6), start?, note? }     iceberg
 *   tmskin   { signs:[{id:'blue'|'yellow'|'press'|'spo2', label, sev, light:[row], dark:[row]}], tones:[2 labels], vals:{light:[finger, blood], dark:[finger, blood]}, start?, note? }
 *   tmfair   { items:[{look (bust), need, same, fair}], same, fair (html), labels:[2] }     same for all, or what each one needs
 * PUBLIC: window.TeamUI = { bust(o), trio() }     svg text, usable as `art` in icpick
 *   bust { tone:0-4, hair:'short'|'bun'|'long'|'curly'|'bald'|'wrap'|'cap', hc (hair or cloth color), c (clothes color), gl? (glasses) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('TeamUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    tmtalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    tmban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    tmpeople: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.300"/><path d="M2 21c0-5 2-8 6-8s6 3 6 8M14.500 14c4-1 6.500 2 6.500 7"/>',
    tmpill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    tmfood: '<path d="M12 7c-3-3-8-1-8 5 0 5 3 9 5.500 9 1 0 1.500-.6 2.500-.6s1.500.6 2.500.6C17 21 20 17 20 12c0-6-5-8-8-5zM12 7c0-2 1-4 3-5"/>',
    tmwalk: '<circle cx="13" cy="4" r="2"/><path d="M13 7l-2 6 4 3 1 5M11 13l-3 8M12 8l-4 2-1 3M13 9l3 3h3"/>',
    tmcup: '<path d="M5 6h12l-1.500 14h-9zM11 6l3-4h4"/><path d="M6 11h10"/>',
    tmhome: '<path d="M3 11l9-8 9 8M5.500 9.500V21h13V9.500M10 21v-6h4v6"/>',
    tmcandle: '<path d="M12 2c2 2.500 2.500 3.500 2.500 5a2.500 2.500 0 0 1-5 0c0-1.500.5-2.500 2.500-5zM8 12h8v9H8zM5 21h14M12 9.500V12"/>',
    tmscale: '<path d="M12 3v18M7 21h10M4 7h16M4 7l-3 7a3.200 3.200 0 0 0 6 0zM20 7l-3 7a3.200 3.200 0 0 0 6 0z"/>',
    tmpaper: '<path d="M6 2h9l4 4v16H6zM14 2v5h5M9 12h7M9 16h7"/>',
    tmamb: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="6.500" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/><path d="M8 8.500v5M5.500 11h5"/>',
    tmear: '<path d="M6 9a6 6 0 0 1 12 0c0 4-4 5-4 9a3 3 0 0 1-6 0M9.500 9a2.500 2.500 0 0 1 5 0c0 1.500-1.500 2-1.500 3.500"/>',
    tmchair: '<circle cx="9" cy="4" r="2"/><path d="M9 7v7h6l3 6M9 10h5"/><path d="M7 12a5 5 0 1 0 6.500 6.500"/>',
    tmcuff: '<circle cx="7" cy="14" r="5"/><circle cx="17" cy="14" r="5"/><path d="M11 10l2-2"/>',
    tmflag: '<path d="M5 22V3M5 4h13l-3 4 3 4H5"/>',
    tmbag: '<path d="M6 8h12l1.500 13h-15zM9 8V6a3 3 0 0 1 6 0v2"/>',
    tmcane: '<path d="M8 22V7a4 4 0 0 1 8 0v2"/>',
    tmsun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    tmgown: '<path d="M8 3l4 3 4-3 5 4-3 4-1-1v11H7V10l-1 1-3-4z"/>',
    tmpause: '<circle cx="12" cy="12" r="9"/><path d="M9.500 8v8M14.500 8v8"/>',
    tmteach: '<path d="M2 9l10-5 10 5-10 5zM6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6"/>',
    tmstar: '<path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L12 17l-5.600 3.200 1.200-6.300L3 9.600l6.300-.8z"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function box(sev, ic, html) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic) + '<div>' + html + '</div></div>'; }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function bar(i, n, done) { return '<div class="tm-bar"><span>' + (i + 1) + ' of ' + n + '</span><i><em style="width:' + ((i + (done ? 1 : 0)) / n * 100) + '%"></em></i></div>'; }
  function finish(el, score, n, html, again) {
    el.innerHTML = '<p class="tm-score" tabindex="-1">' + icon('star') + ' ' + score + ' of ' + n + ' right first time</p>' + box('normal', 'check', html) + '<button type="button" class="btn btn-ghost tm-ag">' + icon('refresh') + 'Again</button>';
    $('.tm-score', el).focus({ preventScroll: true }); $('.tm-ag', el).addEventListener('click', again);
  }

  /* ------------------------------------------------------------ people */
  var SK = [['#f0c6a4', '#b98a66'], ['#dba77c', '#a06f48'], ['#b97b4f', '#7d4d2b'], ['#8a5637', '#573320'], ['#5f3a26', '#372015']];
  function bustG(o) {   /* 60 x 60 */
    var k = SK[o.tone || 0], h = o.hc || '#3a2c22', c = o.c || '#1971c2', s = '', t = o.hair || 'short';
    if (t === 'long') s += '<path d="M15 24C15 8 45 8 45 24V44H15Z" fill="' + h + '"/>';
    if (t === 'bun') s += '<circle cx="30" cy="7" r="6" fill="' + h + '"/>';
    if (t === 'wrap') s += '<path d="M14 26C13 6 47 6 46 26C47 38 46 46 50 52H10C14 46 13 38 14 26Z" fill="' + h + '"/>';
    s += '<path d="M6 60C6 48 17 44 30 44S54 48 54 60Z" fill="' + c + '"/>';
    if (t !== 'wrap') s += '<path d="M24 36h12v9q-6 5-12 0z" fill="' + k[0] + '" stroke="' + k[1] + '" stroke-width="1"/>';
    else s += '<path d="M17 40Q30 54 43 40L46 50Q30 60 14 50Z" fill="' + h + '"/>';
    s += '<ellipse cx="30" cy="25" rx="' + (t === 'wrap' ? 11 : 13) + '" ry="' + (t === 'wrap' ? 13.5 : 15) + '" fill="' + k[0] + '" stroke="' + k[1] + '" stroke-width="1.3"/>';
    if (t === 'short' || t === 'bun' || t === 'long') s += '<path d="M16.500 23C15 8 45 8 43.500 23C40 16 34 15 27 15.500C22 16 18 18 16.500 23Z" fill="' + h + '"/>';
    if (t === 'curly') s += '<g fill="' + h + '"><circle cx="18" cy="17" r="6"/><circle cx="25" cy="11" r="6.500"/><circle cx="34" cy="11" r="6.500"/><circle cx="42" cy="17" r="6"/></g>';
    if (t === 'cap') s += '<path d="M16 19C16 6 44 6 44 19Z" fill="' + h + '"/><path d="M14.500 19h31" stroke="' + h + '" stroke-width="3" stroke-linecap="round"/>';
    if (t === 'bald') s += '<path d="M16.500 25q-2-4 1-9M43.500 25q2-4-1-9" stroke="' + h + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += '<g fill="none" stroke="#21130b" stroke-width="1.900" stroke-linecap="round"><path d="M24.500 24.500v1.500M35.500 24.500v1.500"/><path d="M25 32q5 4 10 0"/></g>';
    if (o.gl) s += '<g fill="rgba(255,255,255,.35)" stroke="#0b2545" stroke-width="1.500"><circle cx="24.500" cy="25" r="4.500"/><circle cx="35.500" cy="25" r="4.500"/><path d="M29 25h2"/></g>';
    return s;
  }
  function bust(o) { return '<svg class="tm-bust" viewBox="0 0 60 60" aria-hidden="true" focusable="false">' + bustG(o || {}) + '</svg>'; }
  function trio() {   /* nurse and patient look at each other, interpreter beside the patient, a little behind */
    function at(x, y, k, o) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + bustG(o) + '</g>'; }
    return '<svg class="ic-svg tm-trio" viewBox="0 0 320 132" role="img" aria-label="Nurse on the left talks straight to the patient on the right. The interpreter sits beside the patient, a little behind.">' +
      '<rect width="320" height="132" rx="14" fill="#e8f2fb"/>' + at(240, 12, 1.15, { tone: 1, hair: 'short', hc: '#5a3a22', c: '#6741d9' }) + at(156, 26, 1.45, { tone: 2, hair: 'wrap', hc: '#2b8a8a', c: '#9cc3e6' }) + at(12, 26, 1.45, { tone: 3, hair: 'bun', hc: '#1d1d1d', c: '#0e7c86' }) +
      '<path d="M100 60H160M107 54l-8 6 8 6M153 54l8 6-8 6" fill="none" stroke="#2b8a3e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="55" y="126" text-anchor="middle">You</text><text x="200" y="126" text-anchor="middle">Patient</text><text x="276" y="102" text-anchor="middle">Interpreter</text><text x="130" y="44" text-anchor="middle" style="fill:#2b8a3e">eyes</text></svg>';
  }

  /* ------------------------------------------------------------ team around the bed */
  function Bed(host, data) {
    var D = data.tmbed; host.classList.add('ic', 'tm');
    var P = [[1, 1], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [3, 1], [2, 1]];
    var bed = '<svg viewBox="0 0 170 160" role="img" aria-label="Patient in bed in the middle, nurse at the bedside">' +
      '<rect x="44" y="6" width="82" height="148" rx="12" fill="#9fb1c4"/><rect x="50" y="12" width="70" height="136" rx="9" fill="#fff"/><rect x="58" y="16" width="54" height="34" rx="10" fill="#e3ebf4"/>' +
      '<g transform="translate(55 10)">' + bustG({ tone: 2, hair: 'bald', hc: '#cfd4da', c: '#bcd9f2' }) + '</g><path d="M50 70h70v69a9 9 0 0 1-9 9H59a9 9 0 0 1-9-9z" fill="#8fc0e8"/><path d="M50 70h70v11H50z" fill="#cfe5f7"/>' +
      '<g transform="translate(-4 72) scale(.95)">' + bustG({ tone: 3, hair: 'bun', hc: '#1d1d1d', c: '#0e7c86' }) + '</g><text x="26" y="146" text-anchor="middle">You</text><text x="85" y="118" text-anchor="middle">Mr. D</text></svg>';
    host.innerHTML = '<div class="card"><div class="tm-ring"><div class="tm-mid">' + bed + '</div>' + D.items.map(function (x, i) { return '<button type="button" class="r-b" style="grid-area:' + P[i][0] + '/' + P[i][1] + '">' + bust(x.look) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="r-r" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { var x = D.items[i]; press($$('.r-b', host), i); $('.r-r', host).innerHTML = '<h3>' + icon(x.icon) + esc(x.name || x.label) + '</h3>' + x.rows.map(row).join(''); }
    each(host, '.r-b', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ------------------------------------------------------------ who do I call? */
  function Call(host, data) {
    var D = data.tmcall, by = {}, i, score, tries; host.classList.add('ic', 'tm');
    data.tmbed.items.forEach(function (x) { by[x.id] = x; });
    host.innerHTML = '<div class="card"><h3>' + icon('phone') + esc(D.title) + '</h3><div class="q-c"></div></div>';
    function paint(foc) {
      var x = D.items[i]; tries = 0;
      $('.q-c', host).innerHTML = bar(i, D.items.length) + '<p class="tm-cue" tabindex="-1">' + x.cue + '</p><div class="tm-4">' + shuffle(x.opts).map(function (o) { return '<button type="button" data-k="' + o + '">' + bust(by[o].look) + '<span>' + esc(by[o].label) + '</span></button>'; }).join('') + '</div><div class="q-a" aria-live="polite"></div>';
      each(host, '.tm-4 button', function (b) {
        if (b.dataset.k !== x.ans) { tries++; b.disabled = true; b.className = 'no'; $('.q-a', host).innerHTML = box('severe', 'refresh', '<b>Good colleague, not the best first call here.</b> Try again.'); return; }
        if (!tries) score++;
        $$('.tm-4 button', host).forEach(function (c) { c.disabled = true; c.className = c === b ? 'yes' : 'dim'; });
        $('.tm-bar', host).outerHTML = bar(i, D.items.length, true);
        $('.q-a', host).innerHTML = box('normal', 'check', '<b>' + esc(by[x.ans].name || by[x.ans].label) + '.</b> ' + x.why) + '<button type="button" class="btn q-n">' + (i < D.items.length - 1 ? 'Next' : 'See score') + icon('right') + '</button>';
        $('.q-n', host).addEventListener('click', function () { i++; if (i < D.items.length) paint(true); else finish($('.q-c', host), score, D.items.length, D.done, function () { start(true); }); });
        $('.q-n', host).focus({ preventScroll: true });
      });
      if (foc) $('.tm-cue', host).focus({ preventScroll: true });
    }
    function start(f) { i = 0; score = 0; paint(f); }
    start();
  }

  /* ------------------------------------------------------------ daily goals whiteboard */
  function Board(host, data) {
    var D = data.tmboard, N = D.items.filter(function (x) { return x.gap; }).length, fixed; host.classList.add('ic', 'tm');
    function start() {
      fixed = {};
      host.innerHTML = '<div class="card"><p class="b-w">' + D.who + '</p><div class="tm-wb"><p class="b-h"><b>TODAY</b><span></span></p>' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + icon(x.icon) + '<b>' + esc(x.label) + '</b><span>' + esc(x.goal) + '</span></button>'; }).join('') + '</div><div class="b-a" aria-live="polite">' + box('info', 'hand', 'Tap a line. <b>Clear enough to act on?</b>') + '</div></div>';
      each(host, '.tm-wb button', tap); count();
    }
    function count() { $('.b-h span', host).textContent = Object.keys(fixed).length + ' of ' + N + ' unclear goals fixed'; }
    function tap(b, i) {
      var x = D.items[i], n;
      press($$('.tm-wb button', host), i);
      if (x.gap && !fixed[i]) { fixed[i] = 1; $('span', b).textContent = x.fixed; b.className = 'fx'; count(); } else if (!x.gap) b.className = 'ok';
      n = Object.keys(fixed).length;
      $('.b-a', host).innerHTML = (x.gap ? '<p class="tm-me">' + esc(x.say) + '</p>' : '') + box(x.gap ? 'moderate' : 'normal', x.gap ? 'tmtalk' : 'check', (x.gap ? '<b>Too vague: “' + esc(x.goal) + '”</b> ' : '<b>Clear.</b> ') + x.why) + (n === N ? box('normal', 'star', D.done) + '<button type="button" class="btn btn-ghost b-g">' + icon('refresh') + 'Again</button>' : '');
      if (n === N) $('.b-g', host).addEventListener('click', start);
    }
    start();
  }

  /* ------------------------------------------------------------ closed loop */
  function Loop(host, data) {
    var D = data.tmloop, i, score, tries; host.classList.add('ic', 'tm');
    host.innerHTML = '<div class="card"><h3>' + icon('refresh') + 'Where did the loop break?</h3><div class="q-c"></div></div>';
    function ring(state) {   /* three arrows between two people */
      function col(n) { return state == null ? '#5d7489' : state === 0 || n < state ? '#2b8a3e' : n === state ? '#c92a2a' : '#b8c6d6'; }
      function arr(n, y, dir) { var a = dir > 0 ? 92 : 228, b = dir > 0 ? 224 : 96, c = col(n), hit = state === n; return '<path d="M' + a + ' ' + y + 'H' + b + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round" fill="none"' + (hit ? ' stroke-dasharray="10 12"' : '') + '/><path d="M' + (b - dir * 9) + ' ' + (y - 7) + 'L' + b + ' ' + y + 'L' + (b - dir * 9) + ' ' + (y + 7) + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="160" y="' + (y - 8) + '" text-anchor="middle" style="fill:' + (state == null || c === '#b8c6d6' ? '#0b2545' : c) + '">' + n + ' ' + ['', 'Say it', 'Say it back', '“Yes, right”'][n] + '</text>'; }
      return '<svg class="ic-svg tm-lp" viewBox="0 0 320 122" role="img" aria-label="Sender says it, receiver says it back, sender confirms">' + '<g transform="translate(10 12) scale(1.300)">' + bustG({ tone: 1, hair: 'short', c: '#495057' }) + '</g><g transform="translate(232 12) scale(1.300)">' + bustG({ tone: 3, hair: 'bun', hc: '#1d1d1d', c: '#0e7c86' }) + '</g>' + arr(1, 28, 1) + arr(2, 68, -1) + arr(3, 108, 1) + '<text x="49" y="108" text-anchor="middle">Sender</text><text x="271" y="108" text-anchor="middle">You</text></svg>';
    }
    function paint(foc) {
      var x = D.items[i]; tries = 0;
      $('.q-c', host).innerHTML = bar(i, D.items.length) + '<div class="l-r">' + ring(null) + '</div><div class="l-t" tabindex="-1">' + x.lines.map(function (l) { return '<p class="' + (l.who === 'a' ? 'tm-him' : 'tm-me') + '">' + esc(l.t) + '</p>'; }).join('') + '</div><div class="tm-2">' + [1, 2, 3, 0].map(function (n) { return '<button type="button" data-k="' + n + '">' + (n ? '<b>' + n + '</b>' : icon('check')) + '<span>' + esc(D.names[n]) + '</span></button>'; }).join('') + '</div><div class="q-a" aria-live="polite"></div>';
      each(host, '.tm-2 button', function (b) {
        if (+b.dataset.k !== x.brk) { tries++; b.disabled = true; b.className = 'no'; $('.q-a', host).innerHTML = box('severe', 'refresh', 'Read it once more. Who said what back?'); return; }
        if (!tries) score++;
        $$('.tm-2 button', host).forEach(function (c) { c.disabled = true; c.className = c === b ? 'yes' : 'dim'; });
        $('.l-r', host).innerHTML = ring(x.brk); $('.tm-bar', host).outerHTML = bar(i, D.items.length, true);
        $('.q-a', host).innerHTML = box(x.brk ? 'moderate' : 'normal', x.brk ? 'warn' : 'check', x.why) + '<button type="button" class="btn q-n">' + (i < D.items.length - 1 ? 'Next' : 'See score') + icon('right') + '</button>';
        $('.q-n', host).addEventListener('click', function () { i++; if (i < D.items.length) paint(true); else finish($('.q-c', host), score, D.items.length, D.done, function () { start(true); }); });
        $('.q-n', host).focus({ preventScroll: true });
      });
      if (foc) $('.l-t', host).focus({ preventScroll: true });
    }
    function start(f) { i = 0; score = 0; paint(f); }
    start();
  }

  /* ------------------------------------------------------------ five conflict styles on a map */
  function Styles(host, data) {
    var D = data.tmmap; host.classList.add('ic', 'tm');
    host.innerHTML = '<div class="card"><div class="tm-map"><p class="m-y">My goal matters</p><div class="m-p">' + D.items.map(function (x) { return '<button type="button" class="m-b" style="left:' + x.x + '%;top:' + (100 - x.y) + '%;' + sevVars(x.sev) + '">' + esc(x.label) + '</button>'; }).join('') + '</div><p class="m-x">The relationship matters ' + icon('right') + '</p></div><div class="m-r" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { press($$('.m-b', host), i); $('.m-r', host).innerHTML = D.items[i].rows.map(row).join(''); }
    each(host, '.m-b', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ------------------------------------------------------------ Synergy Model in one picture */
  function Syn(host, data) {
    var D = data.tmsyn; host.classList.add('ic', 'tm');
    host.innerHTML = '<div class="card tm-syn"><svg class="ic-svg" viewBox="0 0 320 92" role="img" aria-label="Two puzzle pieces fit: what the patient needs and what the nurse can do">' +
      '<path d="M12 10H142V32a13 13 0 1 1 0 28V82H12a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8Z" fill="#1971c2"/><path d="M178 10H308a8 8 0 0 1 8 8V74a8 8 0 0 1-8 8H178V60a13 13 0 1 0 0-28Z" fill="#0e7c86" transform="translate(-26 0)"/>' +
      '<text x="68" y="42" text-anchor="middle" style="fill:#fff">What the</text><text x="68" y="60" text-anchor="middle" style="fill:#fff">patient needs</text><text x="232" y="42" text-anchor="middle" style="fill:#fff">What the</text><text x="232" y="60" text-anchor="middle" style="fill:#fff">nurse can do</text></svg>' +
      '<p>' + D.text + '</p><div class="tm-tags">' + D.list.map(function (l) { return '<span class="' + (l === D.on ? 'on' : '') + '">' + esc(l) + '</span>'; }).join('') + '</div></div>' + fine(D.note);
  }

  /* ------------------------------------------------------------ iceberg */
  function Ice(host, data) {
    var D = data.tmice; host.classList.add('ic', 'tm');
    host.innerHTML = '<div class="card"><div class="tm-ice"><svg viewBox="0 0 330 330" preserveAspectRatio="none" aria-hidden="true"><rect width="330" height="330" fill="#dff0fb"/><rect y="104" width="330" height="226" fill="#1864ab"/><path d="M44 104L62 58L112 26L160 9L212 28L268 56L288 104Z" fill="#fff" stroke="#9cc3e6" stroke-width="2"/><path d="M14 104H316L324 190L286 282L170 326L52 286L6 196Z" fill="#74b9e8"/><path d="M14 104H316L286 150L170 128L60 156Z" fill="#a5d3f2"/><path d="M0 104q20-9 41 0t41 0 41 0 41 0 41 0 41 0 41 0 43 0" fill="none" stroke="#fff" stroke-width="4"/></svg>' +
      '<div class="i-s"><b>You see</b>' + D.see.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div><p class="i-h">You must ask</p><div class="i-g">' + D.items.map(function (x) { return '<button type="button" class="i-b">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div></div><div class="i-r" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { press($$('.i-b', host), i); $('.i-r', host).innerHTML = D.items[i].rows.map(row).join(''); }
    each(host, '.i-b', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ------------------------------------------------------------ where to look, on lighter and darker skin */
  function Skin(host, data) {
    var D = data.tmskin, tone = 1, sign = D.start || 0; host.classList.add('ic', 'tm');
    host.innerHTML = '<div class="card"><div class="tm-tone" role="group" aria-label="Skin tone">' + D.tones.map(function (t, i) { return '<button type="button" class="s-t"><i style="background:' + (i ? '#6b4129' : '#f0c6a4') + '"></i>' + esc(t) + '</button>'; }).join('') + '</div><div class="ic-chips" style="--n:4" role="group" aria-label="Sign">' + D.signs.map(function (x) { return '<button type="button" class="chip-b p-b" style="' + sevVars(x.sev) + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="s-two"><div class="s-f"></div><div class="s-r" aria-live="polite"></div></div></div>' + fine(D.note);
    function draw() {
      var g = D.signs[sign], id = g.id, d = tone, sk = d ? '#6b4129' : '#f0c6a4', ed = d ? '#3f2415' : '#b98a66', lip = d ? '#8d4a45' : '#d97b78', palm = d ? '#c99a7c' : '#f6d5bb', eye = '#fff', sk2 = sk, tongue = '#e58b8b', s = '', v;
      if (id === 'spo2') {
        v = D.vals[d ? 'dark' : 'light'];
        return '<svg class="ic-svg tm-sk" viewBox="0 0 200 176" role="img" aria-label="Finger sensor ' + v[0] + ' percent, blood gas ' + v[1] + ' percent"><rect width="200" height="176" rx="14" fill="#eef4fa"/>' + [[v[0], 'Finger', '#1971c2', 34], [v[1], 'Blood', v[1] < 88 ? '#c92a2a' : '#2b8a3e', 116]].map(function (b) { var h = (b[0] - 70) / 30 * 104; return '<rect x="' + b[3] + '" y="22" width="50" height="104" rx="8" fill="#dbe4ee"/><rect x="' + b[3] + '" y="' + (126 - h) + '" width="50" height="' + h + '" rx="8" fill="' + b[2] + '"/><text x="' + (b[3] + 25) + '" y="' + (120) + '" text-anchor="middle" style="fill:#fff;font-size:17px">' + b[0] + '%</text><text x="' + (b[3] + 25) + '" y="145" text-anchor="middle">' + b[1] + '</text><text class="s" x="' + (b[3] + 25) + '" y="161" text-anchor="middle">' + (b[1] === 'Finger' ? 'SpO₂' : 'SaO₂') + '</text>'; }).join('') + '</svg>';
      }
      if (id === 'blue') { lip = d ? '#6f6a78' : '#7f86b8'; tongue = d ? '#8d8a9c' : '#8f93bd'; if (!d) sk2 = '#dcc3bd'; }
      if (id === 'yellow') { eye = '#ffe066'; tongue = '#e5b04f'; if (!d) sk2 = '#ecc55f'; palm = d ? '#d1a85c' : '#efcd72'; }
      function ringAt(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#c92a2a" stroke-width="3" stroke-dasharray="6 4"/>'; }
      s = '<rect width="200" height="176" rx="14" fill="#eef4fa"/>';
      if (id === 'press') {
        s += '<path d="M8 66C40 48 90 46 118 58C146 70 160 60 178 74C196 92 188 128 166 134C140 140 120 124 92 122C60 120 34 126 8 118Z" fill="' + sk + '" stroke="' + ed + '" stroke-width="2.500"/><ellipse cx="164" cy="112" rx="19" ry="15" fill="' + (d ? '#48283a' : '#d1495b') + '" opacity="' + (d ? .75 : .85) + '"/>' + ringAt(164, 112, 27, 23) + '<path d="M12 142H190" stroke="#9fb1c4" stroke-width="8" stroke-linecap="round"/><text x="70" y="96" text-anchor="middle" style="fill:' + (d ? '#fff' : '#0b2545') + '">Heel</text>' + (d ? '<text x="100" y="166" text-anchor="middle">warm? firm? sore?</text>' : '<text x="100" y="166" text-anchor="middle">red, stays red</text>');
      } else {
        s += '<path d="M58 118h32v24q-16 12-32 0z" fill="' + sk2 + '" stroke="' + ed + '" stroke-width="2"/><path d="M30 64C30 30 48 18 74 18S118 30 118 64C118 100 98 126 74 126S30 100 30 64Z" fill="' + sk2 + '" stroke="' + ed + '" stroke-width="2.500"/><path d="M29 58C24 24 46 8 74 8S124 24 119 58C112 38 98 32 74 32S36 38 29 58Z" fill="#241a15"/>';
        [55, 93].forEach(function (x) { s += '<ellipse cx="' + x + '" cy="62" rx="12" ry="8" fill="' + eye + '" stroke="#241a15" stroke-width="1.800"/><circle cx="' + x + '" cy="62" r="5" fill="#3a2417"/>'; });
        s += '<path d="M74 66v14h-6" fill="none" stroke="' + ed + '" stroke-width="2.500" stroke-linecap="round"/><ellipse cx="74" cy="100" rx="20" ry="12" fill="' + lip + '"/><ellipse cx="74" cy="100" rx="13" ry="7" fill="#4a1c1c"/><ellipse cx="74" cy="103" rx="10" ry="4.500" fill="' + tongue + '"/>';
        s += '<g transform="translate(160 92)"><path d="M-17 40V2C-17-8-9-8-9 2V-26C-9-34-2-34-2-26V-32C-2-40 6-40 6-32V-26C6-33 13-33 13-25V-12C13-19 20-19 20-11V20C20 34 12 40 12 46H-10Z" fill="' + palm + '" stroke="' + ed + '" stroke-width="2.200" stroke-linejoin="round"/><path d="M-10 12q14-8 26 0M-8 24q10-2 14-12" fill="none" stroke="' + ed + '" stroke-width="1.500"/></g><text class="s" x="160" y="156" text-anchor="middle">palm</text>';
        s += id === 'yellow' ? ringAt(74, 62, 40, 15) + ringAt(74, 101, 27, 17) : ringAt(74, 101, 28, 18) + ringAt(161, 92, 27, 47);
      }
      return '<svg class="ic-svg tm-sk" viewBox="0 0 200 176" role="img" aria-label="' + esc(D.tones[d] + ': where to look for ' + g.label) + '">' + s + '</svg>';
    }
    function paint() { var g = D.signs[sign]; press($$('.s-t', host), tone); press($$('.p-b', host), sign); $('.s-f', host).innerHTML = draw(); $('.s-r', host).innerHTML = (tone ? g.dark : g.light).map(row).join(''); }
    each(host, '.s-t', function (b, i) { tone = i; paint(); }); each(host, '.p-b', function (b, i) { sign = i; paint(); }); paint();
  }

  /* ------------------------------------------------------------ same or fair */
  function Fair(host, data) {
    var D = data.tmfair; host.classList.add('ic', 'tm');
    host.innerHTML = '<div class="card"><div class="tm-tone" role="group" aria-label="Choose">' + D.labels.map(function (t) { return '<button type="button" class="s-t">' + esc(t) + '</button>'; }).join('') + '</div><div class="f-l"></div><div class="f-a" aria-live="polite"></div></div>';
    function show(i) {
      press($$('.s-t', host), i);
      $('.f-l', host).innerHTML = D.items.map(function (x) { var ok = i || x.sameOk; return '<div class="' + (ok ? 'ok' : 'no') + '">' + bust(x.look) + '<p><b>' + esc(x.need) + '</b><span>' + esc(i ? x.fair : x.same) + '</span></p>' + icon(ok ? 'check' : 'x') + '</div>'; }).join('');
      $('.f-a', host).innerHTML = box(i ? 'normal' : 'moderate', i ? 'tmscale' : 'warn', i ? D.fair : D.same);
    }
    each(host, '.s-t', function (b, i) { show(i); }); show(0);
  }

  [['tmbed', Bed], ['tmcall', Call], ['tmboard', Board], ['tmloop', Loop], ['tmmap', Styles], ['tmsyn', Syn], ['tmice', Ice], ['tmskin', Skin], ['tmfair', Fair]].forEach(function (c) { S.register(c[0], c[1], c[0]); });
  window.TeamUI = { bust: bust, trio: trio };
})();
