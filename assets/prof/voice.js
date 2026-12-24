/*!
 * VoiceUI — drawings and small games for modules/professional/: advocacy-moral-agency, caring-practices.
 * Vanilla JS, offline, no sound, nothing moves by itself. Load after shock.js, assets/skills/icp.js, assets/multi/hai.js and assets/behav/calm.js
 * (chips, rows, message boxes, tabs, two-button games and the patient in bed come from there). Styles in voice.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <i>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   voshield  { items:[{label, icon, say, rows:[row]}] (4: top left, top right, bottom left, bottom right), start, done (html) }     tap a pressure: the ring closes there
 *   vosyn     { needs:[{label, lvl:1|3|5, cue (html), skill (index), why (html)}] (8), skills:[{label, icon}] (8), done (html), note? }     match the need to the skill
 *   volevels  { items:[{n:1|3|5, pt:{head, text}, rn:{head, text}}] (3), start?, text (html) }     same three numbers, two meanings
 *   vocompass { items:[{label, icon, mean (html), cue (html), why (html)}] (7, clockwise from the top), done (html) }     learn, then play
 *   votalk    { meter:{label, lo, hi}, scns:[{label, who, intro (html), step names in turns, turns:[{step, say, opts:[{t, ok?, re, why (html)}]}], done (html)}] }     one right answer per turn; wrong ones can be tried and lower the meter
 *   vopost    { intro (html), items:[{x, y, label, why (html)}] (pins in the 300 x 300 drawing), done (html) }     find what gives the patient away
 *   voroom    { items:[{id:'alarm'|'light'|'name'|'window'|'glasses'|'curtain'|'family'|'board', x, y, label, why (html)}], start, done (html) }
 *   voboard   { rows:[{label, tiles:[{label, icon}] (3)}] (3), rounds:[{who (html), at:[row, tile], fig, found (html)}], done (html) }     row first, then tile
 *   vochange  { who (html), t:[2 times], figs:[2 bed options], rows:[{label, a, b, bad?, why (html)}], done (html) }     tap every line that worries you
 * PUBLIC: window.VoiceUI = { ring(i) } -> svg text of the four A's, for icpick `art`
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('VoiceUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    votalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    voban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    voshield: '<path d="M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5z"/>',
    vofamily: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.300"/><path d="M2 21c0-5 2-8 6-8s6 3 6 8M14.500 14c4-1 6.500 2 6.500 7"/>',
    vocoat: '<path d="M8 3L4 6v15h16V6l-4-3M8 3l4 6 4-6M12 9v12M15 14h2"/>',
    vohosp: '<path d="M4 21V6h16v15M2 21h20M12 8.500v5M9.500 11h5M10 21v-4h4v4"/>',
    vomirror: '<ellipse cx="12" cy="9" rx="6" ry="7"/><path d="M12 16v6M9 22h6M9.500 8l3-3"/>',
    voscale: '<path d="M12 3v18M7 21h10M4 7h16M4 7l-2.500 6h5zM20 7l-2.500 6h5z"/>',
    vopaper: '<path d="M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 15h7"/>',
    volock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    vochoice: '<path d="M12 21v-8M12 13L6 7M12 13l6-6M6 11V7h4M18 11V7h-4"/>',
    vostop: '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8zM9 12h6"/>',
    volink: '<path d="M9 15l6-6M8 11l-2 2a3.500 3.500 0 0 0 5 5l2-2M16 13l2-2a3.500 3.500 0 0 0-5-5l-2 2"/>',
    voteam: '<circle cx="12" cy="6" r="2.500"/><circle cx="5" cy="10" r="2.200"/><circle cx="19" cy="10" r="2.200"/><path d="M8 20c0-6 1-9 4-9s4 3 4 9M2 20c0-4 1-6 3-6M22 20c0-4-1-6-3-6"/>',
    vobulb: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/>',
    voglobe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18"/>',
    vonet: '<circle cx="12" cy="12" r="2.500"/><circle cx="4.500" cy="5" r="2"/><circle cx="19.500" cy="5" r="2"/><circle cx="4.500" cy="19" r="2"/><circle cx="19.500" cy="19" r="2"/><path d="M6 6.500l4 4M18 6.500l-4 4M6 17.500l4-4M18 17.500l-4-4"/>',
    vopill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    vophone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18.500h2"/>',
    vobatt: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M6 10v4"/>',
    vochair: '<path d="M7 3v10h10M7 13v8M17 13v8M7 17h10"/>',
    vowind: '<path d="M3 9h11a2.500 2.500 0 1 0-2.500-2.500M3 13h15a2.500 2.500 0 1 1-2.500 2.500M3 17h7"/>',
    vosuck: '<path d="M5 3v8a4 4 0 0 0 4 4h6a4 4 0 0 1 4 4v2M3 3h4"/><path d="M17 21h4"/>',
    vocup: '<path d="M6 4h12l-1.500 17h-9zM6.600 10h10.800"/>',
    votoilet: '<path d="M6 3v8M6 11h12c0 5-3 7-6 7s-6-2-6-7zM9 18l-1 3h8l-1-3"/>',
    vofear: '<circle cx="12" cy="12" r="9"/><path d="M8 9.500h.01M16 9.500h.01M9 17q3-4 6 0M7 6.500l3-1M17 6.500l-3-1"/>',
    voask: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-1 .5-1 1-1 2M12 17h.01"/>'
  });

  /* ---------- helpers ---------- */
  var LN = 'fill="none" stroke-linecap="round" stroke-linejoin="round" ';
  function P(d, a) { return '<path d="' + d + '" ' + a + '/>'; }
  function R(x, y, w, h, r, a) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" ' + a + '/>'; }
  function C(x, y, r, a) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + a + '/>'; }
  function T(x, y, t, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" ' + (a || '') + '>' + esc(t) + '</text>'; }
  function svg(w, h, label, s, cls) { return '<svg class="ic-svg ' + (cls || '') + '" viewBox="' + (cls === 'vo-co' ? '-8 0 356' : '0 0 ' + w) + ' ' + h + '" role="group" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function box(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function each(host, sel, fn) {
    $$(sel, host).forEach(function (b, i) {
      b.addEventListener('click', function () { fn(b, i); });
      if (b.tagName.toLowerCase() === 'g') b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(b, i); } });
    });
  }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function again() { return '<button type="button" class="btn btn-ghost v-a">' + icon('refresh') + 'Again</button>'; }
  function gi(name, x, y, s, col) { return '<g transform="translate(' + (x - 12 * s) + ' ' + (y - 12 * s) + ') scale(' + s + ')" style="color:' + col + '">' + icon(name).replace(/^<svg[^>]*>/, '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">').replace('</svg>', '</g>') + '</g>'; }
  function pin(i, x, y, on, label) { return '<g class="vo-pin' + (on ? ' on' : '') + '" role="button" tabindex="0" data-i="' + i + '" aria-pressed="' + !!on + '" aria-label="' + esc(label) + '">' + C(x, y, 24, 'class="hit"') + C(x, y, 13, 'class="d"') + (on ? P('M' + (x - 5) + ' ' + y + 'l4 4 7-8', LN + 'stroke="#fff" stroke-width="3"') : T(x, y + 5, i + 1)) + '</g>'; }
  /* head and shoulders from the front, about 60 wide; x, y = chin */
  function man(x, y, o) {
    var sk = o.skin || '#c68a5f', s = '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.s || 1) + ')">';
    s += P('M-32 44C-32 18 -20 8 0 8S32 18 32 44Z', 'fill="' + o.c + '" stroke="rgba(11,37,69,.35)" stroke-width="1.500"') + R(-6, -4, 12, 16, 5, 'fill="' + sk + '"');
    if (o.long) s += P('M-19 -20C-22 -44 22 -44 19 -20L21 6H-21Z', 'fill="' + (o.hair || '#2f241d') + '"');
    s += '<ellipse cx="0" cy="-18" rx="15.500" ry="18.500" fill="' + sk + '" stroke="rgba(60,36,23,.5)" stroke-width="1.200"/>' + P('M-16 -20C-18 -44 18 -44 16 -20C10 -30 -6 -31 -16 -20Z', 'fill="' + (o.hair || '#2f241d') + '"');
    s += C(-6, -17, 1.8, 'fill="#21130b"') + C(6, -17, 1.8, 'fill="#21130b"') + P(o.sad ? 'M-6 -6q6 -5 12 0' : o.flat ? 'M-5 -7h10' : 'M-6 -9q6 6 12 0', LN + 'stroke="#3a2417" stroke-width="2"');
    return s + '</g>';
  }

  /* ---------- four pressures, one ring ---------- */
  function Shield(host, data) {
    var D = data.voshield, on = {}, cur = -1; host.classList.add('ic', 'vo');
    var XY = [[46, 40], [294, 40], [46, 226], [294, 226]], ARC = ['M88 133A82 82 0 0 1 170 51', 'M170 51A82 82 0 0 1 252 133', 'M170 215A82 82 0 0 1 88 133', 'M252 133A82 82 0 0 1 170 215'];
    var AR = [['M78 66L104 86', 'M94 87l11 0 -3 -11'], ['M262 66L236 86', 'M246 87l-11 0 3 -11'], ['M78 200L104 180', 'M94 179l11 0 -3 11'], ['M262 200L236 180', 'M246 179l-11 0 3 11']];
    host.innerHTML = '<div class="card vo-2"><div class="s-a"></div><div class="s-t" aria-live="polite"></div></div>';
    function paint(foc) {
      var n = Object.keys(on).length, s = C(170, 133, 74, 'fill="' + (n === 4 ? '#e6f7ea' : '#eef4fa') + '"');
      ARC.forEach(function (d, i) { s += P(d, LN + 'stroke="' + (on[i] ? '#2b8a3e' : '#d5dfea') + '" stroke-width="11"' + (on[i] ? '' : ' stroke-dasharray="3 14"')); });
      AR.forEach(function (d, i) { s += P(d[0] + d[1], LN + 'stroke="' + (on[i] ? '#8fd19e' : '#e8590c') + '" stroke-width="5"'); });
      /* patient in bed, nurse beside the bed */
      s += R(108, 152, 124, 12, 5, 'fill="#fff" stroke="#9fb1c4" stroke-width="2"') + P('M116 164v16M224 164v16', LN + 'stroke="#7c93ab" stroke-width="4"') + R(112, 136, 36, 18, 8, 'fill="#fff" stroke="#c3cfdc" stroke-width="1.500"');
      s += C(134, 130, 12, 'fill="#e8b996" stroke="#8a5a37" stroke-width="1.200"') + P('M123 126a12 12 0 0 1 20 -4c-6 -2 -14 -1 -20 4z', 'fill="#cfd4da"') + P('M145 153C145 138 160 138 178 139s44 3 50 14z', 'fill="#9cc3e6" stroke="#6f9cc4" stroke-width="1.500"') + P(n > 1 ? 'M131 134q3 2 6 0' : 'M131 135q3 -2 6 0', LN + 'stroke="#3a2417" stroke-width="1.600"');
      s += man(182, 108, { c: '#0e7c86', skin: '#8d5b3c', s: .82, flat: n < 2 }) + '<g transform="translate(200 104) scale(1.250)">' + P('M0 -3l15 5v9c0 9 -6 15 -15 19c-9 -4 -15 -10 -15 -19v-9z', 'fill="' + (n === 4 ? '#2b8a3e' : '#1565c0') + '" stroke="#fff" stroke-width="2"') + P('M-5 11l4 5 8 -9', LN + 'stroke="#fff" stroke-width="3"') + '</g>';
      D.items.forEach(function (x, i) {
        var p = XY[i]; s += '<g class="vo-c' + (cur === i ? ' cur' : '') + (on[i] ? ' on' : '') + '" role="button" tabindex="0" data-i="' + i + '" aria-pressed="' + (cur === i) + '" aria-label="' + esc(x.label) + '">' + R(p[0] - 44, p[1] - 34, 88, 68, 14, 'class="b"') + gi(x.icon, p[0], p[1] - 10, 1.15, cur === i ? '#fff' : '#0b2545') + T(p[0], p[1] + 23, x.label) + '</g>';
      });
      $('.s-a', host).innerHTML = svg(340, 266, 'A nurse with a shield stands beside a patient. Four pressures push from the corners.', s, 'vo-sh');
      $('.s-t', host).innerHTML = cur < 0 ? box('info', D.start) : '<p class="vo-say">' + esc(D.items[cur].say) + '</p>' + D.items[cur].rows.map(row).join('') + (n === 4 ? box('normal', D.done) : '');
      each(host, '.vo-c', function (b, i) { cur = i; on[i] = 1; paint(1); });
      if (foc) $$('.vo-c', host)[cur].focus({ preventScroll: true });
    }
    paint();
  }

  /* ---------- Synergy: need meets skill ---------- */
  var MIX = [4, 0, 6, 2, 7, 5, 1, 3];
  function Syn(host, data) {
    var D = data.vosyn, i, first, tries, got, msg; host.classList.add('ic', 'vo');
    function start() { i = 0; first = 0; tries = 0; got = {}; msg = ''; paint(); }
    function lvl(n) { return '<i class="y-l" role="img" aria-label="level ' + n + '">' + [1, 2, 3, 4, 5].map(function (k) { return '<u class="' + (k <= n ? 'f' : '') + '"></u>'; }).join('') + '</i>'; }
    function paint(foc) {
      var end = i >= 8, q = D.needs[i];
      host.innerHTML = '<div class="card">' + (end ? '<h3 class="y-q" tabindex="-1">' + icon('star') + first + ' of 8 right first time</h3>' + box('normal', D.done) + again() :
        '<div class="y-c" tabindex="-1"><b>' + (i + 1) + ' of 8</b> ' + q.cue + '</div>') + '<div class="y-m" aria-live="polite">' + (end ? '' : msg) + '</div>' +
        '<div class="y-h"><b>' + icon('user') + 'Patient need</b><b>Nurse skill' + icon('hand') + '</b></div><div class="y-g"><div>' + D.needs.map(function (x, n) { return '<div class="y-n' + (n === i ? ' cur' : '') + (n < i ? ' ok' : '') + '">' + (n < i ? '<em>' + (n + 1) + '</em>' : '') + '<span>' + esc(x.label) + '</span>' + lvl(x.lvl) + '</div>'; }).join('') + '</div><div>' +
        MIX.map(function (k) { var x = D.skills[k], g = got[k]; return '<button type="button" class="y-s' + (g != null ? ' ok' : '') + '" data-k="' + k + '"' + (g != null || end ? ' disabled' : '') + '>' + icon(x.icon) + '<span>' + esc(x.label) + '</span>' + (g != null ? '<em>' + (g + 1) + '</em>' : '') + '</button>'; }).join('') + '</div></div></div>' + fine(D.note);
      each(host, '.y-s', function (b) {
        var k = +b.dataset.k;
        if (k === q.skill) { got[k] = i; if (!tries) first += 1; msg = box('normal', '<b>' + esc(D.skills[k].label) + '.</b> ' + q.why); i += 1; tries = 0; if (i >= 8) msg = ''; paint(1); }
        else { tries += 1; b.classList.add('no'); $('.y-m', host).innerHTML = box('severe', '<b>Look again.</b> Which skill does this need call for most?'); }
      });
      if ($('.v-a', host)) $('.v-a', host).addEventListener('click', function () { start(); $('.y-c', host).focus({ preventScroll: true }); });
      if (foc) ($('.y-c', host) || $('.y-q', host)).focus({ preventScroll: true });
    }
    start();
  }
  function Levels(host, data) {
    var D = data.volevels; host.classList.add('ic', 'vo');
    host.innerHTML = '<div class="card"><div class="ic-chips" style="--n:3" role="group" aria-label="Choose a level">' + D.items.map(function (x) { return '<button type="button" class="chip-b p-b" style="' + sevVars('info') + '">Level ' + x.n + '</button>'; }).join('') + '</div><div class="l-g" aria-live="polite"></div>' + box('info', D.text) + '</div>';
    function show(i) {
      var x = D.items[i], h = x.n * 20, a = x.n === 1 ? '#c92a2a' : x.n === 3 ? '#e67700' : '#2b8a3e', st = '';
      press($$('.p-b', host), i);
      [0, 1, 2, 3, 4].forEach(function (k) { st += R(8 + k * 26, 92 - k * 17, 26, 12 + k * 17, 0, 'fill="' + (k < x.n ? '#1565c0' : '#dbe4ee') + '"'); });
      $('.l-g', host).innerHTML = '<div><b>Patient</b>' + svg(146, 108, 'Reserve tank filled to ' + h + ' percent', R(50, 8, 46, 96, 10, 'fill="#fff" stroke="#52637a" stroke-width="3"') + R(62, 2, 22, 8, 3, 'fill="#52637a"') + R(55, 13 + 86 * (1 - h / 100), 36, 86 * h / 100, 6, 'fill="' + a + '"')) + '<h4 style="color:' + a + '">' + esc(x.pt.head) + '</h4><p>' + esc(x.pt.text) + '</p></div>' +
        '<div><b>Nurse</b>' + svg(146, 108, 'Step ' + x.n + ' of 5', st + C(8 + x.n * 26 - 13, 92 - x.n * 17 - 7 + 17 - 6, 8, 'fill="#0e7c86" stroke="#fff" stroke-width="2"')) + '<h4 style="color:#1565c0">' + esc(x.rn.head) + '</h4><p>' + esc(x.rn.text) + '</p></div>';
    }
    each(host, '.p-b', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ---------- ethics compass ---------- */
  var PET = [[170, 28], [272, 80], [290, 176], [230, 262], [110, 262], [50, 176], [68, 80]];
  function Compass(host, data) {
    var D = data.vocompass, play = false, cur = 0, order, i, first, tries, msg, sel; host.classList.add('ic', 'vo');
    function begin() { order = shuffle(D.items.map(function (x, n) { return n; })); i = 0; first = 0; tries = 0; msg = ''; sel = -1; paint(); }
    function paint(foc) {
      var end = play && i >= order.length, q = play && !end ? D.items[order[i]] : null, at = play ? sel : cur, s = C(170, 150, 60, 'fill="#fff" stroke="#0b2545" stroke-width="4"') + C(170, 150, 48, 'fill="#eef4fa"'), ang = 0;
      if (at >= 0) ang = Math.atan2(PET[at][0] - 170, 150 - PET[at][1]) * 180 / Math.PI;
      for (var k = 0; k < 28; k++) s += '<path d="M170 95v' + (k % 4 ? 4 : 8) + '" stroke="#0b2545" stroke-width="' + (k % 4 ? 1.2 : 2.5) + '" transform="rotate(' + k * 360 / 28 + ' 170 150)"/>';
      s += '<g transform="rotate(' + ang.toFixed(1) + ' 170 150)" opacity="' + (at < 0 ? .3 : 1) + '">' + P('M170 104L180 150H160Z', 'fill="#c92a2a"') + P('M170 192L180 150H160Z', 'fill="#adb5bd"') + '</g>' + C(170, 150, 7, 'fill="#0b2545"');
      D.items.forEach(function (x, n) { var p = PET[n]; s += '<g class="vo-p' + (n === at ? ' cur' : '') + '" role="button" tabindex="0" data-i="' + n + '" aria-pressed="' + (n === at) + '" aria-label="' + esc(x.label) + '">' + R(p[0] - 56, p[1] - 24, 112, 48, 14, 'class="b"') + gi(x.icon, p[0], p[1] - 9, .8, n === at ? '#fff' : '#1565c0') + T(p[0], p[1] + 16, x.label) + '</g>'; });
      host.innerHTML = '<div class="card vo-2"><div><div class="ha-tabs" style="--n:2" role="group" aria-label="Mode"><button type="button">' + icon('book') + '<span>Learn</span></button><button type="button">' + icon('target') + '<span>Play</span></button></div>' + svg(340, 290, 'Compass with seven ethical principles', s, 'vo-co') + '</div><div class="o-t" aria-live="polite">' +
        (!play ? '<h3>' + esc(D.items[cur].label) + '</h3><p>' + D.items[cur].mean + '</p>' : end ? '<h3 class="o-q" tabindex="-1">' + icon('star') + first + ' of ' + order.length + ' right first time</h3>' + box('normal', D.done) + again() :
          '<p class="ic-q">Scene ' + (i + 1) + ' of ' + order.length + '. Where does the needle point?</p><p class="vo-say o-q" tabindex="-1">' + q.cue + '</p>' + msg) + '</div></div>';
      var tb = $$('.ha-tabs button', host); press(tb, play ? 1 : 0);
      each(host, '.ha-tabs button', function (b, n) { play = n === 1; if (play) begin(); else paint(); $$('.ha-tabs button', host)[n].focus({ preventScroll: true }); });
      each(host, '.vo-p', function (b, n) {
        if (!play) { cur = n; paint(); $$('.vo-p', host)[n].focus({ preventScroll: true }); return; }
        if (end || (sel >= 0 && sel === order[i])) return;
        sel = n;
        if (n === order[i]) { if (!tries) first += 1; msg = box('normal', '<b>' + esc(q0().label) + '.</b> ' + q0().why) + '<button type="button" class="btn o-n">' + (i + 1 < order.length ? 'Next' : 'See score') + icon('right') + '</button>'; paint(); $('.o-n', host).focus({ preventScroll: true }); }
        else { tries += 1; msg = box('severe', '<b>' + esc(D.items[n].label) + '</b> means: ' + D.items[n].mean + ' Try again.'); paint(); $$('.vo-p', host)[n].focus({ preventScroll: true }); }
      });
      function q0() { return D.items[order[i]]; }
      if ($('.o-n', host)) $('.o-n', host).addEventListener('click', function () { i += 1; tries = 0; msg = ''; sel = -1; paint(1); });
      if ($('.v-a', host)) $('.v-a', host).addEventListener('click', function () { begin(); $('.o-q', host).focus({ preventScroll: true }); });
      if (foc && $('.o-q', host)) $('.o-q', host).focus({ preventScroll: true });
    }
    paint();
  }

  /* ---------- conversation, one reply at a time ---------- */
  function Talk(host, data) {
    var D = data.votalk, si = 0, i, first, tries, v; host.classList.add('ic', 'vo');
    function start() { i = 0; first = 0; v = 20; turn(); }
    function turns() { return D.scns[si].turns; }
    function rail(k) { return '<ol class="k-r">' + turns().map(function (t, n) { return '<li class="' + (n < k ? 'ok' : n === k ? 'on' : '') + '">' + (n < k ? esc(t.step) : n + 1) + '</li>'; }).join('') + '</ol>'; }
    function shell(inner) { return '<div class="card">' + (D.scns.length > 1 ? '<div class="ic-chips" style="--n:' + D.scns.length + '" role="group" aria-label="Choose a conversation">' + D.scns.map(function (x) { return '<button type="button" class="chip-b p-b" style="' + sevVars('info') + '">' + esc(x.label) + '</button>'; }).join('') + '</div>' : '') + '<div class="k-m"><b>' + esc(D.meter.label) + '</b><span>' + esc(D.meter.lo) + '</span><i role="img" aria-label="' + esc(D.meter.label) + '"><u></u></i><span>' + esc(D.meter.hi) + '</span></div>' + inner + '</div>'; }
    function after() { press($$('.p-b', host), si); setV(); each(host, '.p-b', function (b, n) { si = n; start(); $$('.p-b', host)[n].focus({ preventScroll: true }); }); }
    function setV() { var u = $('.k-m u', host); u.style.width = clamp(v, 4, 100) + '%'; u.style.background = v < 40 ? '#e8590c' : v < 75 ? '#e6a700' : '#2b8a3e'; }
    function turn(foc) {
      var s = D.scns[si], t = turns()[i]; tries = 0;
      host.innerHTML = shell(rail(i) + '<h3 tabindex="-1" class="k-h">' + icon('votalk') + esc(s.who) + '</h3>' + (i ? '' : '<p class="k-i">' + s.intro + '</p>') + '<p class="k-b her">' + esc(t.say) + '</p><div class="k-re" aria-live="polite"></div><p class="ic-q k-y">You say or do:</p><div class="k-op">' + shuffle(t.opts).map(function (o) { return '<button type="button" class="k-b me" data-n="' + t.opts.indexOf(o) + '">' + esc(o.t) + '</button>'; }).join('') + '</div>');
      after();
      each(host, '.k-op button', function (b) {
        var o = t.opts[+b.dataset.n];
        $('.k-re', host).innerHTML = (o.ok ? '<p class="k-b me on">' + esc(o.t) + '</p>' : '') + '<p class="k-b her">' + esc(o.re) + '</p>' + box(o.ok ? 'normal' : 'severe', (o.ok ? '<b>' + esc(t.step) + '.</b> ' : '') + o.why) + (o.ok ? '<button type="button" class="btn k-n">' + (i + 1 < turns().length ? 'Go on' : 'How did it go?') + icon('right') + '</button>' : '');
        if (!o.ok) { tries += 1; v = clamp(v - 8, 4, 100); setV(); b.disabled = true; return; }
        if (!tries) first += 1;
        v = clamp(20 + 80 * (i + 1) / turns().length, 4, 100); setV();
        $('.k-op', host).innerHTML = ''; $('.k-y', host).hidden = true; $('.k-r', host).outerHTML = rail(i + 1);
        $('.k-n', host).addEventListener('click', function () { i += 1; if (i < turns().length) turn(1); else end(); }); $('.k-n', host).focus({ preventScroll: true });
      });
      if (foc) $('.k-h', host).focus({ preventScroll: true });
    }
    function end() {
      host.innerHTML = shell(rail(turns().length) + '<h3 tabindex="-1" class="k-h">' + icon('star') + first + ' of ' + turns().length + ' right first time</h3>' + box('normal', D.scns[si].done) + again());
      after(); $('.k-h', host).focus({ preventScroll: true }); $('.v-a', host).addEventListener('click', function () { start(); $('.k-h', host).focus({ preventScroll: true }); });
    }
    start();
  }

  /* ---------- the post that says too much ---------- */
  function Post(host, data) {
    var D = data.vopost, on = {}, cur = -1; host.classList.add('ic', 'vo');
    host.innerHTML = '<div class="card vo-2"><div class="w-a"></div><div class="w-t" aria-live="polite"></div></div>';
    function art() {
      var s = R(2, 2, 296, 296, 16, 'fill="#fff" stroke="#0b2545" stroke-width="4"') + C(26, 26, 12, 'fill="#0e7c86"') + '<text x="46" y="24">nurse_on_nights</text><text x="46" y="40" class="s">Mercy Hospital, ICU</text>';
      s += R(10, 50, 280, 176, 6, 'fill="#dfeaf5"') + R(20, 60, 92, 56, 5, 'fill="#fff" stroke="#7c93ab" stroke-width="2"') + T(66, 80, 'ROOM 12') + T(66, 100, 'Mr. Alvarez', 'class="s"');
      s += R(196, 60, 82, 50, 5, 'fill="#0b1626"') + P('M202 88h14l5 -14 7 24 5 -10h36', LN + 'stroke="#69db7c" stroke-width="2.500"');
      s += R(150, 186, 134, 12, 4, 'fill="#fff" stroke="#9fb1c4" stroke-width="1.500"') + C(266, 164, 17, 'fill="#c68a5f" stroke="#8a5a37" stroke-width="1.500"') + P('M251 158a17 17 0 0 1 30 -2c-8 -4 -20 -4 -30 2z', 'fill="#2f241d"') + P('M250 186C250 166 226 166 204 168s-48 4 -54 18z', 'fill="#9cc3e6" stroke="#6f9cc4" stroke-width="1.500"') + P('M172 176l34 -6', LN + 'stroke="#c68a5f" stroke-width="11"') + P('M184 171l5 5 5 -7', LN + 'stroke="#1864ab" stroke-width="2.500"');
      s += man(82, 176, { c: '#0e7c86', skin: '#e8b996', long: 1, s: 1.12 }) + P('M116 214l26 -30', LN + 'stroke="#e8b996" stroke-width="11"') + P('M136 186l5 -12M143 186l9 -9', LN + 'stroke="#e8b996" stroke-width="5"');
      s += P('M22 240c-5 -6 -12 1 0 11c12 -10 5 -17 0 -11z', 'fill="#e03131"') + '<text x="42" y="251" class="s">128 likes</text><text x="14" y="272">What a shift! Bus crash guy made it</text><text x="14" y="289" class="s">Tuesday 07:40</text>';
      return s;
    }
    function paint(foc) {
      var n = Object.keys(on).length, all = n === D.items.length;
      $('.w-a', host).innerHTML = svg(300, 300, 'A made-up phone post: a nurse selfie in a patient room', art() + D.items.map(function (x, i) { return pin(i, x.x, x.y, on[i], x.label); }).join(''), 'vo-po');
      $('.w-t', host).innerHTML = (cur < 0 ? box('info', D.intro) : '<h3>' + esc(D.items[cur].label) + '</h3><p>' + D.items[cur].why + '</p><p class="w-c"><b>' + n + ' of ' + D.items.length + '</b> found</p>') + (all ? box('critical', D.done, 'voban') : '');
      each(host, '.vo-pin', function (b, i) { cur = i; on[i] = 1; paint(1); });
      if (foc) $$('.vo-pin', host)[cur].focus({ preventScroll: true });
    }
    paint();
  }

  /* ---------- the room, from frightening to healing ---------- */
  function Room(host, data) {
    var D = data.voroom, on = {}, cur = -1; host.classList.add('ic', 'vo');
    host.innerHTML = '<div class="card vo-2"><div class="vr-a"></div><div class="vr-t" aria-live="polite"></div></div>';
    function art() {
      var n = Object.keys(on).length, L = on.light, s = R(0, 0, 340, 270, 14, 'fill="' + (L ? '#fdf1dc' : '#dfe6ee') + '"') + P('M0 226H340V256A14 14 0 0 1 326 270H14A14 14 0 0 1 0 256Z', 'fill="' + (L ? '#e9cfa8' : '#c2cdd9') + '"');
      s += L ? P('M118 0h104l-10 12h-84z', 'fill="#ffd8a8"') : R(112, 0, 116, 11, 3, 'fill="#fff" stroke="#adb5bd"') + P('M118 14L74 78M222 14l44 64M170 14v28', LN + 'stroke="#fff" stroke-width="7" opacity=".85"');
      /* window */
      s += R(14, 26, 66, 66, 5, 'fill="' + (on.window ? '#bfe3ff' : '#8b98a7') + '" stroke="#5d7489" stroke-width="4"') + (on.window ? C(58, 46, 9, 'fill="#ffd43b"') + P('M16 82q16 -16 32 -4t30 -6v18h-62z', 'fill="#8fd19e"') : P('M18 38h58M18 50h58M18 62h58M18 74h58M18 84h58', 'stroke="#6b7988" stroke-width="3"'));
      /* white board */
      s += R(92, 24, 66, 46, 4, 'fill="#fff" stroke="#7c93ab" stroke-width="2.500"') + (on.name ? T(125, 42, 'Rosa, RN', 'class="t"') + T(125, 58, 'Tuesday', 'class="t"') : T(125, 54, '?', 'style="font-size:22px;fill:#adb5bd"'));
      /* monitor */
      s += R(208, 24, 62, 44, 5, 'fill="#0b1626" stroke="' + (on.alarm ? '#40536a' : '#c92a2a') + '" stroke-width="4"') + P('M214 48h12l4 -12 6 22 4 -10h24', LN + 'stroke="' + (on.alarm ? '#69db7c' : '#ff8787') + '" stroke-width="2.500"') + (on.alarm ? '' : P('M202 34q-7 12 0 24M194 28q-11 18 0 36', LN + 'stroke="#c92a2a" stroke-width="3.500"'));
      /* door, curtain */
      s += R(284, 38, 50, 188, 3, 'fill="#eef2f7" stroke="#7c93ab" stroke-width="3"');
      s += on.curtain ? P('M282 34H338M286 36c5 60 -4 130 0 186h48V36z', 'fill="#74b8bf" stroke="#4f949b" stroke-width="2"') + P('M298 38v182M311 38v182M323 38v182', 'stroke="#4f949b" stroke-width="2"') : man(300, 128, { c: '#8b9bb0', s: .62, flat: 1 }) + man(322, 134, { c: '#a08fb8', skin: '#e8b996', s: .62, flat: 1 });
      /* bed and patient */
      s += R(112, 92, 116, 118, 14, 'fill="#9fb1c4"') + R(124, 100, 92, 56, 18, 'fill="#fff" stroke="#c6d2df" stroke-width="2"') + R(100, 206, 140, 14, 5, 'fill="#5d7489"') + P('M110 220v18M230 220v18', LN + 'stroke="#5d7489" stroke-width="6"');
      s += P('M128 212C128 170 146 162 170 162S212 170 212 212Z', 'fill="#bcd9f2" stroke="#6f9cc4" stroke-width="2"') + R(163, 148, 14, 18, 6, 'fill="#a9714b"') + '<ellipse cx="170" cy="130" rx="20" ry="24" fill="#a9714b" stroke="#5c3822" stroke-width="1.500"/>' + P('M149 126C147 98 193 98 191 126C184 112 158 112 149 126Z', 'fill="#5c5f66"');
      [162, 178].forEach(function (x, k) { s += '<ellipse cx="' + x + '" cy="128" rx="' + (n > 3 ? 4 : 5) + '" ry="' + (n > 3 ? 3 : 5) + '" fill="#fff" stroke="#3a2417" stroke-width="1.200"/>' + C(x, 128, 2.2, 'fill="#21130b"') + P(n > 3 ? 'M' + (x - 5) + ' 120q5 -3 10 0' : k ? 'M184 121l-9 -5' : 'M156 121l9 -5', LN + 'stroke="#3a2417" stroke-width="2"'); });
      s += P(n > 5 ? 'M162 142q8 7 16 0' : n > 2 ? 'M163 144h14' : 'M162 146q8 -7 16 0', LN + 'stroke="#3a2417" stroke-width="2.200"');
      if (on.glasses) s += '<g fill="rgba(255,255,255,.3)" stroke="#0b2545" stroke-width="2.200">' + C(161, 128, 7.5, '') + C(179, 128, 7.5, '') + '<path d="M168.500 128h3"/></g>'; else s += R(238, 186, 40, 5, 2, 'fill="#7d6a45"') + P('M258 190v36', 'stroke="#7d6a45" stroke-width="5"') + '<g fill="none" stroke="#0b2545" stroke-width="2.200">' + C(251, 180, 5.5, '') + C(265, 180, 5.5, '') + '<path d="M256.500 180h3"/></g>';
      s += R(118, 186, 104, 26, 9, 'fill="' + (n > 5 ? '#f3b7a6' : '#e3e9f0') + '" stroke="#9fb1c4" stroke-width="1.500"');
      if (on.board) s += '<g transform="rotate(-6 190 184)">' + R(172, 170, 42, 28, 3, 'fill="#fff" stroke="#1565c0" stroke-width="2.500"') + P('M186 171v26M200 171v26M173 184h40', 'stroke="#1565c0" stroke-width="1.500"') + '</g>';
      /* family */
      s += P(on.family ? 'M50 186v40M50 206h34v20' : 'M18 186v40M18 206h30v20', LN + 'stroke="#7d6a45" stroke-width="6"');
      if (on.family) s += man(72, 164, { c: '#d9730d', skin: '#8d5b3c', long: 1, s: .95 }) + P('M92 190Q112 204 132 190', LN + 'stroke="#d9730d" stroke-width="11"') + C(136, 188, 7, 'fill="#8d5b3c"');
      return s;
    }
    function paint(foc) {
      var n = Object.keys(on).length;
      $('.vr-a', host).innerHTML = svg(340, 270, 'ICU room, ' + n + ' of ' + D.items.length + ' things made better', art() + D.items.map(function (x, i) { return pin(i, x.x, x.y, on[x.id], x.label); }).join(''), 'vo-ro') + '<div class="vr-b" role="img" aria-label="' + n + ' of ' + D.items.length + '"><span>scary</span><i><u style="width:' + n / D.items.length * 100 + '%"></u></i><span>healing</span></div>';
      $('.vr-t', host).innerHTML = (cur < 0 ? box('info', D.start) : '<h3>' + icon('check') + esc(D.items[cur].label) + '</h3><p>' + D.items[cur].why + '</p>') + (n === D.items.length ? box('normal', D.done, 'heart') : '');
      each(host, '.vo-pin', function (b, i) { cur = i; on[D.items[i].id] = 1; paint(1); });
      if (foc) $$('.vo-pin', host)[cur].focus({ preventScroll: true });
    }
    paint();
  }

  /* ---------- talk without a voice ---------- */
  function Board(host, data) {
    var D = data.voboard, r = 0, act = -1, asks, no, said, found; host.classList.add('ic', 'vo');
    function start() { act = -1; asks = 0; no = {}; said = null; found = false; paint(); }
    function paint(foc) {
      var end = r >= D.rounds.length, q = D.rounds[Math.min(r, D.rounds.length - 1)];
      if (end) { host.innerHTML = '<div class="card"><h3 class="b-h" tabindex="-1">' + icon('star') + 'All heard</h3>' + box('normal', D.done) + again() + '</div>'; $('.v-a', host).addEventListener('click', function () { r = 0; start(); $('.b-h', host).focus({ preventScroll: true }); }); $('.b-h', host).focus({ preventScroll: true }); return; }
      var f = Object.assign({}, q.fig, { tube: 1, glasses: 1 }); if (found) { f.brow = 'calm'; f.eyes = 'open'; } if (said === true) f.aL = 'guard'; if (said === false) f.eyes = 'shut';
      host.innerHTML = '<div class="card vo-2"><div><p class="b-w"><b>' + (r + 1) + ' of ' + D.rounds.length + '</b> ' + q.who + '</p><div class="b-p">' + window.CalmUI.bed(f) + '<span class="b-s ' + (said === true ? 'y' : said === false ? 'n' : '') + '" aria-live="polite">' + (said === true ? 'Squeezes: YES' : said === false ? 'Eyes shut: NO' : 'Waiting') + '</span></div></div><div><p class="ic-q b-h" tabindex="-1">' + (found ? 'Found in ' + asks + ' questions' : act < 0 ? 'Point to a row: “Is it in this row?”' : 'Now one by one: “Is it this?”') + '</p><div class="b-g">' +
        D.rows.map(function (w, a) { return '<div class="b-r' + (act === a ? ' on' : '') + (no['r' + a] ? ' off' : '') + '"><button type="button" class="b-l" data-a="' + a + '"' + (act >= 0 || no['r' + a] ? ' disabled' : '') + '>' + esc(w.label) + icon('right') + '</button>' + w.tiles.map(function (t, b) { var hit = found && a === q.at[0] && b === q.at[1]; return '<button type="button" class="b-t' + (hit ? ' hit' : '') + '" data-a="' + a + '" data-b="' + b + '"' + (act !== a || found || no[a + '-' + b] ? ' disabled' : '') + '>' + icon(t.icon) + '<span>' + esc(t.label) + '</span></button>'; }).join('') + '</div>'; }).join('') + '</div>' + (found ? box('normal', q.found) + '<button type="button" class="btn b-n">' + (r + 1 < D.rounds.length ? 'Next patient' : 'Finish') + icon('right') + '</button>' : '') + '</div></div>';
      each(host, '.b-l', function (b) { var a = +b.dataset.a; asks += 1; said = a === q.at[0]; if (said) act = a; else no['r' + a] = 1; paint(1); });
      each(host, '.b-t', function (b) { var k = +b.dataset.b; asks += 1; said = k === q.at[1]; if (said) found = true; else no[act + '-' + k] = 1; paint(1); });
      if ($('.b-n', host)) $('.b-n', host).addEventListener('click', function () { r += 1; start(); if (r < D.rounds.length) $('.b-h', host).focus({ preventScroll: true }); });
      if (foc) $('.b-h', host).focus({ preventScroll: true });
    }
    start();
  }

  /* ---------- what changed? ---------- */
  function Change(host, data) {
    var D = data.vochange, on, last; host.classList.add('ic', 'vo');
    function start() { on = {}; last = -1; paint(); }
    function paint(foc) {
      var bad = D.rows.filter(function (x) { return x.bad; }).length, n = D.rows.filter(function (x, i) { return x.bad && on[i]; }).length, end = n === bad;
      host.innerHTML = '<div class="card"><p class="g-w">' + D.who + '</p><div class="g-2">' + D.figs.map(function (f, i) { return '<figure>' + window.CalmUI.bed(f) + '<figcaption>' + esc(D.t[i]) + '</figcaption></figure>'; }).join('') + '</div><div class="g-r"><div class="g-hd"><span></span><b>' + esc(D.t[0]) + '</b><b>' + esc(D.t[1]) + '</b></div>' +
        D.rows.map(function (x, i) { return '<button type="button" class="' + (on[i] ? x.bad ? 'bad' : 'ok' : '') + '" aria-pressed="' + !!on[i] + '"><span>' + esc(x.label) + '</span><i>' + esc(x.a) + '</i><b>' + esc(x.b) + '</b></button>'; }).join('') + '</div><div aria-live="polite">' + (last >= 0 ? box(D.rows[last].bad ? 'severe' : 'info', D.rows[last].why) : '') + '<p class="w-c"><b>' + n + ' of ' + bad + '</b> warning signs found</p>' + (end ? box('critical', D.done, 'phone') + again() : '') + '</div></div>';
      each(host, '.g-r button', function (b, i) { on[i] = 1; last = i; paint(i); });
      if ($('.v-a', host)) $('.v-a', host).addEventListener('click', start);
      if (foc != null) $$('.g-r button', host)[foc].focus({ preventScroll: true });
    }
    start();
  }

  /* ---------- the four A's as a ring ---------- */
  function ring(i) {
    var W = ['Ask', 'Affirm', 'Assess', 'Act'], XY = [[108, 42], [108, 108], [42, 108], [42, 42]], s = '';
    ['M79 11A64 64 0 0 1 139 71H79Z', 'M139 79A64 64 0 0 1 79 139V79Z', 'M71 139A64 64 0 0 1 11 79H71Z', 'M11 71A64 64 0 0 1 71 11V71Z'].forEach(function (d, k) { s += P(d, 'fill="' + (k === i ? '#1565c0' : '#dbe7f3') + '"') + T(XY[k][0] - (k < 2 ? 3 : -3), XY[k][1] + 5, W[k], k === i ? 'style="fill:#fff"' : ''); });
    return '<svg class="ic-svg vo-ri" viewBox="0 0 150 150" role="img" aria-label="Step ' + (i + 1) + ' of 4: ' + W[i] + '">' + s + '</svg>';
  }

  [['voshield', Shield], ['vosyn', Syn], ['volevels', Levels], ['vocompass', Compass], ['votalk', Talk], ['vopost', Post], ['voroom', Room], ['voboard', Board], ['vochange', Change]].forEach(function (c) { S.register(c[0], c[1], c[0]); });
  window.VoiceUI = { ring: ring };
})();
