/*!
 * AirwayUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/suctioning-trach-care.html.
 * Pure vanilla JS, no dependencies, offline, no sound. All drawings are original.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css + airway.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js, lesson/lesson.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT
 *   awwhen  { signs:[{id:'saw'|'coarse'|'peak'|'see'|'spo2'|'clock', label, verdict:'yes'|'check'|'no', head, text (html)}], foot (html) }
 *   awlab   { patients:[{id, label, sub, spo2, hr, icp?, peep (bool: loses more oxygen when opened)}], stop (html), foot (html) }   model: see run()
 *   awcath  { note (html) }                              catheter size: largest French = inner diameter x 3 / 2, rounded down to an even size
 *   awtube  { pins:[{id, label, icon, text (html)}], cuff:{lo, hi, low, ok, high (html)} }     ids: cuff depth tie mouth sub hob
 *   awparts { parts:[{id:'flange'|'cuff'|'inner'|'pilot'|'obt'|'fen'|'valve', label, text (html), tip (html)}] }
 *   awkit   { title, items:[{icon, label, why (html)}], foot (html) }
 *   awcare  { steps:[{title, scene, text (html), warn? (html)}] }        scene: see front()
 *   awvalve { res:{'<cuff 0|1><valve 0|1>': {sev:'ok'|'info'|'bad', head, text (html)}}, rules:[html] }
 *   awemerg { scenarios:[{id, label, sub, start:{neck() options}, spo2, intro (html),
 *             steps:[{q (html), opts:[{t, ok?, why (html)}], fig? (neck() options after the right answer), spo2?}], end (html)}] }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('AirwayUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, icon = S.icon;
  U.addIcons({
    awcath: '<path d="M3 4h6v5H3zM9 6.5h4c5 0 6 3 6 7v7"/><path d="M17 20.5h4"/>',
    awbrush: '<path d="M3 17L16 4l3 3L6 20z"/><path d="M14 6l-3-3M12 8L9 5M10 10L7 7"/>',
    awtrach: '<path d="M6 3v14M2 8h4M2 12h4M6 8c8 0 13 3 13 13M6 12c5 0 8 2 8 9M14 21h5"/>',
    awmask: '<path d="M5 9c0-3 3-5 7-5s7 2 7 5v3c0 4-3 7-7 7s-7-3-7-7zM12 19v3M5 10L1 8M19 10l4-2"/>',
    awbag: '<ellipse cx="10" cy="11" rx="8" ry="5.5"/><path d="M18 11h4M20 7v8M6 16l-2 5"/>',
    awsyr: '<path d="M9 7h6v11H9zM12 18v4M12 7V2M9 2h6M9 11h3M9 14h3"/>',
    awsign: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 8h10M7 12h6M12 17v5"/>',
    awobt: '<path d="M4 5v8M4 9c8 0 14 3 14 9"/><circle cx="18" cy="20" r="2" fill="currentColor"/>',
    awtie: '<path d="M2 12h6M16 12h6"/><rect x="8" y="7" width="8" height="10" rx="2"/><circle cx="12" cy="12" r="2"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pinSvg(id, x, y, n, on) { return '<g class="aw-pin' + (on ? ' on' : '') + '" data-id="' + id + '"><circle class="hit" cx="' + x + '" cy="' + y + '" r="23"/><circle cx="' + x + '" cy="' + y + '" r="12.5"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle">' + n + '</text></g>'; }
  function onPins(host, fn) { $$('.aw-pin', host).forEach(function (p) { p.addEventListener('click', function () { fn(p.dataset.id); }); }); }
  function txt(x, y, t, c, a) { return '<text class="' + (c || 'aw-t') + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }

  /* ------------------------------------------------------------ side view of head and neck, cut open (viewBox 34 40 244 250; faces left)
   * o = { tube (default true), cuff: 0 down | 1 up | 2 overfilled, valve, inner: true|false (drawn beside when false), plug, cath: 'pass'|'stuck',
   *       o2f, o2n (oxygen on face / on neck), cover (hand on the stoma), bag:'face'|'neck', fresh (channel closing), lary (no upper airway),
   *       bleed: 1 a little | 2 a lot, air: 'normal'|'up'|'trap'|'tube'|'face'|'neck'|'none', vent } */
  var TUBE = 'M118 220C148 217 167 226 168 276';
  function neck(o, lbl) {
    var tube = o.tube !== false, s = '', tr = o.lary ? 'M168 300C168 252 158 226 126 220' : 'M171 164L168 300';
    s += '<path class="aw-skin" d="M118 0C98 14 93 36 91 54L71 86Q70 93 83 95L79 102Q75 108 85 112Q77 118 85 124Q81 141 97 147Q121 153 139 160C143 182 139 206 128 226C116 250 92 262 40 270V310H300V0Z"/>';
    s += '<path class="aw-spine" d="M232 60V300"/>';
    s += '<path class="aw-wall" style="stroke-width:20" d="M88 92C112 78 142 74 163 88"/><path class="aw-wall" style="stroke-width:18" d="M85 113C112 110 142 112 168 126"/>';
    s += '<path class="aw-wall" style="stroke-width:24" d="M163 88C176 104 175 132 172 ' + (o.lary ? '158' : '168') + '"/><path class="aw-wall" style="stroke-width:14" d="M176 158C196 172 198 200 197 300"/>';
    s += '<path class="aw-wall" style="stroke-width:36" d="' + tr + '"/>';
    s += '<path class="aw-air" style="stroke-width:14" d="M85 92C112 78 142 74 163 88"/><path class="aw-air" style="stroke-width:12" d="M83 113C112 110 142 112 168 126"/><path class="aw-air" style="stroke-width:18" d="M163 88C176 104 175 132 172 ' + (o.lary ? '158' : '168') + '"/>';
    s += '<circle class="aw-lum" cx="163" cy="93" r="9"/><circle class="aw-lum" cx="169" cy="128" r="9"/>';
    s += '<path class="aw-eso" d="M180 162C196 174 197 200 197 300"/><path class="aw-air" style="stroke-width:30" d="' + tr + '"/>';
    if (!o.lary) s += '<path class="aw-cord" d="M157 172l10 4M187 172l-10 4"/>';
    else s += '<path class="aw-seal" d="M160 166H186"/>' + txt(212, 150, 'closed', 'aw-t aw-red', 'start');
    if (!o.lary && !o.ett) s += o.fresh ? '<path class="aw-air aw-fresh" d="M122 222L156 224"/>' : '<path class="aw-air" style="stroke-width:' + (tube ? 16 : 14) + '" d="M122 221L158 222"/>';
    if (o.bleed) s += '<circle class="aw-art" cx="139" cy="272" r="11"/><path class="aw-leak" d="M149 270l8 -5"/>';
    if (o.ett) return s;
    if (tube) {
      if (o.cuff) s += '<ellipse class="aw-cuff' + (o.cuff === 2 ? ' ov' : '') + '" cx="168" cy="254" rx="' + (o.cuff === 2 ? 19 : 15.5) + '" ry="' + (o.cuff === 2 ? 20 : 14) + '"/>';
      else s += '<ellipse class="aw-cuff dn" cx="168" cy="254" rx="8.5" ry="13"/>';
      s += '<path class="aw-tb" d="' + TUBE + '"/><path class="aw-tl" d="' + TUBE + '"/>';
      if (o.inner !== false) s += '<path class="aw-in" d="' + TUBE + '"/>';
      s += '<rect class="aw-fl" x="122" y="196" width="7" height="48" rx="3"/><rect class="aw-con" x="103" y="211" width="19" height="18" rx="2"/>';
      s += '<path class="aw-pl" d="M130 232C112 254 96 254 82 254"/><ellipse class="aw-pb' + (o.cuff ? '' : ' dn') + '" cx="72" cy="254" rx="12" ry="' + (o.cuff === 2 ? 9 : o.cuff ? 7 : 2.5) + '"/>';
    }
    if (o.inner === false && tube) s += '<g transform="translate(-56 -66) rotate(-8 118 220)"><path class="aw-in2" d="M118 220C142 218 158 226 160 262"/><rect class="aw-con b" x="108" y="211" width="11" height="18" rx="2"/>' + (o.plug ? '<ellipse class="aw-mu" cx="155" cy="244" rx="6" ry="9"/>' : '') + '</g>';
    if (o.plug) s += '<ellipse class="aw-mu" cx="' + (tube ? 167 : 168) + '" cy="' + (tube ? 268 : 262) + '" rx="' + (tube ? 7 : 10) + '" ry="12"/>';
    if (o.valve && tube) s += '<path class="aw-val" d="M103 209H92Q84 220 92 231H103Z"/>';
    if (o.vent && tube) s += '<path class="aw-circ" d="M103 220H36"/>';
    if (o.cath === 'stuck') s += '<path class="aw-cat" d="M60 214C96 219 140 214 160 238"/><path class="aw-x" d="M154 236l12 12M166 236l-12 12"/>';
    if (o.cath === 'pass') s += '<path class="aw-cat" d="M60 214C96 219 150 212 166 236L168 292"/>';
    if (o.o2f) s += '<path class="aw-mask" d="M96 72L58 92Q52 110 66 128L92 132Q84 110 96 72Z"/>' + (o.bag === 'face' ? '<ellipse class="aw-bag" cx="50" cy="150" rx="15" ry="22"/><path class="aw-bl" d="M56 129l4 -10"/>' : '') + txt(o.bag === 'face' ? 60 : 56, 66, 'O₂', 'aw-t aw-grn');
    if (o.o2n && !o.cover) s += '<path class="aw-mask" d="M' + (tube ? 101 : 124) + ' 198L' + (tube ? 82 : 98) + ' 206V232L' + (tube ? 101 : 122) + ' 242Z"/>' + (o.bag === 'neck' ? '<ellipse class="aw-bag" cx="66" cy="219" rx="24" ry="14"/>' : '') + txt(tube ? 78 : 88, 192, 'O₂', 'aw-t aw-grn');
    if (o.cover) s += '<rect class="aw-gz" x="118" y="202" width="15" height="38" rx="4"/><path class="aw-hd" d="M40 246L104 228L122 216M104 228L124 224M104 231L124 233"/>';
    if (o.bleed) s += '<path class="aw-bld" d="M118 236q-5 9 0 12q5 -3 0 -12zM108 250q-5 9 0 12q5 -3 0 -12z' + (o.bleed === 2 ? 'M96 236q-6 11 0 15q6 -4 0 -15zM88 256q-6 11 0 15q6 -4 0 -15zM74 246q-5 9 0 12q5 -3 0 -12zM104 268q-5 9 0 12q5 -3 0 -12z' : '') + '"/>';
    s += air(o.air);
    return '<svg class="aw-neck" viewBox="34 40 244 250" role="img" aria-label="' + esc(lbl || 'Side view of the airway') + '">' + s + '</svg>';
  }
  function air(a) {
    var IN = 'aw-fl-in', OUT = 'aw-fl-out', s = '';
    function p(c, d) { s += '<path class="aw-flow ' + c + '" d="' + d + '"/>'; }
    if (a === 'normal') { p(IN, 'M60 216C110 216 164 216 168 288'); }
    if (a === 'tube') { p(IN, 'M60 218C110 218 162 214 168 286'); }
    if (a === 'up' || a === 'upv') { p(IN, 'M62 220C110 220 164 216 168 288'); p(OUT, 'M181 288L182 200C182 160 176 120 162 94C142 80 112 84 70 96'); }
    if (a === 'trap') { p(IN + ' tr', 'M62 220C110 220 164 216 168 288'); s += '<path class="aw-x big" d="M150 184l36 24M186 184l-36 24"/><path class="aw-x big" d="M60 206l22 28M82 206l-22 28"/>'; }
    if (a === 'face') { p(IN, 'M64 104C112 78 142 76 163 90C174 110 172 150 170 200L168 288'); }
    if (a === 'neck') { p(IN, 'M88 220C130 220 160 224 168 288'); }
    return s;
  }

  /* ------------------------------------------------------------ 1) awwhen: does this patient need suction? */
  var VER = { yes: ['ok', 'check', 'Suction'], check: ['wa', 'search', 'Find the cause first'], no: ['no', 'x', 'Do not suction'] };
  function flow(x, y, saw) {   // two breaths of flow on the vent screen
    var d = '', i, k;
    for (k = 0; k < 2; k++) {
      var X = x + k * 80;
      d += (k ? 'L' : 'M') + X + ' ' + y + 'V' + (y - 30) + 'C' + (X + 12) + ' ' + (y - 28) + ' ' + (X + 24) + ' ' + (y - 14) + ' ' + (X + 28) + ' ' + y;
      for (i = 0; i <= 16; i++) { var t = i / 16; d += 'L' + (X + 29 + t * 46).toFixed(1) + ' ' + (y + 32 * Math.exp(-3 * t) + (saw ? (i % 2 ? 6 : -6) * (1 - t * 0.35) : 0)).toFixed(1); }
      d += 'L' + (X + 80) + ' ' + y;
    }
    return d;
  }
  function When(host, data) {
    var D = data.awwhen, cur = 0;
    host.classList.add('aw');
    host.innerHTML = '<div class="card aw-two"><figure class="aw-fig"></figure><div><div class="aw-g2" role="group" aria-label="Signs">' + D.signs.map(function (s, i) { return '<button type="button" class="aw-b" data-i="' + i + '">' + esc(s.label) + '</button>'; }).join('') + '</div><div class="aw-out" aria-live="polite"></div></div></div><p class="aw-note">' + icon('clock') + '<span>' + D.foot + '</span></p>';
    function paint() {
      var s = D.signs[cur], k = s.id, v = VER[s.verdict], see = k === 'see', co = k === 'coarse';
      var f = '<path class="aw-skin" d="M0 200V170C20 150 26 138 28 118C18 108 14 84 20 62C28 34 74 34 82 62C88 84 84 108 74 118C76 138 84 150 104 170V200Z"/><path class="aw-hair" d="M16 70C10 26 92 26 86 70C80 52 70 48 51 48C32 48 22 52 16 70Z"/><path class="aw-ln" d="M32 78q6 4 12 0M58 78q6 4 12 0M51 82l-3 10h6"/>' +
        '<path class="aw-wall" style="stroke-width:20" d="M51 132V200"/><path class="aw-air" style="stroke-width:14" d="M51 132V200"/>' +
        '<path class="aw-ett" d="M51 102C52 122 82 112 118 96"/><path class="aw-ettl" d="M51 102C52 122 82 112 118 96"/><rect class="aw-tape" x="32" y="97" width="38" height="8" rx="3"/>';
      if (see) f += '<path class="aw-mub" d="M64 113q8 -5 14 -2q7 -6 14 -4"/>';
      if (co || see) f += '<ellipse class="aw-mu" cx="47" cy="166" rx="6" ry="9"/><ellipse class="aw-mu" cx="55" cy="182" rx="5" ry="7"/>';
      if (co) f += '<circle class="aw-st" cx="51" cy="152" r="11"/><path class="aw-stl" d="M62 156C84 170 88 182 86 200"/><path class="aw-rum" d="M20 146q6 6 0 12M10 142q9 10 0 20M82 146q-6 6 0 12"/>';
      f += '<rect class="aw-scr" x="118" y="8" width="196" height="184" rx="12"/>' + txt(132, 30, 'FLOW', 'aw-s', 'start') + '<path class="aw-z" d="M132 74H302"/><path class="aw-w' + (k === 'saw' ? ' hot' : '') + '" d="' + flow(134, 74, k === 'saw') + '"/>' +
        txt(132, 134, 'PEAK', 'aw-s', 'start') + txt(132, 164, k === 'peak' ? '38' : '24', 'aw-n' + (k === 'peak' ? ' hot' : ''), 'start') + txt(132, 181, 'cmH₂O', 'aw-s', 'start') +
        txt(226, 134, 'SpO₂', 'aw-s', 'start') + txt(226, 164, k === 'spo2' ? '89' : '96', 'aw-n c' + (k === 'spo2' ? ' hot' : ''), 'start') + txt(226, 181, '%', 'aw-s', 'start');
      if (k === 'clock') f += '<circle class="aw-ck" cx="216" cy="74" r="35"/><path class="aw-ckh" d="M216 74V50M216 74L233 84"/>';
      $('.aw-fig', host).innerHTML = '<svg viewBox="0 0 320 200" role="img" aria-label="Ventilated patient and ventilator screen: ' + esc(s.label) + '">' + f + '</svg>';
      pressed($$('.aw-b', host), function (b) { return +b.dataset.i === cur; });
      var o = $('.aw-out', host); o.className = 'aw-out ' + v[0];
      o.innerHTML = '<span class="aw-ver">' + icon(v[1]) + v[2] + '</span><h3>' + esc(s.head) + '</h3><p>' + s.text + '</p>';
    }
    $$('.aw-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 2) awlab: the suction lab. A teaching model, not a prediction. */
  function model(p, s) {
    var drop = 2 + (s.pre ? 0 : 5) + Math.max(0, s.time - 10) * 0.35 + (s.open ? (p.peep ? 5 : 2) : 0) + (s.deep ? 1 : 0) + (s.saline ? 2 : 0) + (s.vac >= 200 ? 1 : 0);
    var top = s.pre ? 99 : p.spo2, low = Math.round(clamp(top - drop, 70, 99));
    var vagal = (s.deep && s.time > 10) || s.time > 20;
    var hurt = (s.vac >= 200 ? 2 : 0) + (s.deep ? 1 : 0) + (s.time > 15 ? 1 : 0);
    var clear = s.vac < 80 ? 35 : s.time < 8 ? 65 : 90;
    var icp = p.icp ? p.icp + 4 + (s.pre ? 0 : 3) + (s.deep ? 4 : 0) + (s.time > 15 ? 4 : 0) + (s.open ? 1 : 0) : null;
    return { top: top, low: low, hr: vagal ? 42 : p.hr + 8, vagal: vagal, hurt: hurt, clear: clear, icp: icp, alarm: vagal || low < 90 };
  }
  function Lab(host, data) {
    var D = data.awlab, pi = 0, s = { pre: false, vac: 220, deep: true, time: 20, open: true, saline: true }, timer = null, r = null, phase = 'set', now;
    host.classList.add('aw');
    function sw(k, l, a, b) { return '<div class="aw-row" data-k="' + k + '"><span>' + l + '</span><div class="aw-sw" role="group" aria-label="' + l + '"><button type="button" data-v="0">' + a + '</button><button type="button" data-v="1">' + b + '</button></div></div>'; }
    host.innerHTML = '<div class="card"><div class="aw-g2 aw-pt" role="group" aria-label="Patient">' + D.patients.map(function (p, i) { return '<button type="button" class="aw-b" data-i="' + i + '"><b>' + esc(p.label) + '</b><small>' + esc(p.sub) + '</small></button>'; }).join('') + '</div>' +
      '<div class="aw-two"><div><figure class="aw-fig"></figure><div class="aw-al" aria-live="assertive"></div></div><div class="aw-ctl">' +
      sw('pre', '100% oxygen first', 'No', '30–60 s') + sw('open', 'System', 'Closed', 'Open') + sw('deep', 'Depth', 'Shallow', 'To carina') + sw('saline', 'Saline', 'None', 'Squirt in') +
      '<label class="aw-sl aw-rv"><span>Vacuum <b class="aw-vv"></b></span><input type="range" min="40" max="300" step="20" data-k="vac" aria-label="Vacuum in mmHg"></label>' +
      '<label class="aw-sl aw-rt"><span>Time <b class="aw-tv"></b></span><input type="range" min="5" max="30" step="1" data-k="time" aria-label="Seconds per pass"></label>' +
      '<div class="aw-btns"><button type="button" class="btn aw-go">' + icon('awcath') + 'Suction</button><button type="button" class="btn btn-ghost aw-best">' + icon('check') + 'Set it safely</button></div></div></div><div class="aw-res" aria-live="polite"></div></div>' +
      '<p class="aw-note bad">' + icon('warn') + '<span>' + D.stop + '</span></p>';
    function draw() {
      var p = D.patients[pi], n = now, run = phase === 'run', tip = s.deep ? 214 : 176, y = phase === 'set' ? 40 : n.y == null ? 40 : n.y, mu = r && phase === 'done' ? 1 - r.clear / 100 : 1, h = r && phase !== 'set' && (phase === 'done' || phase === 'stop') ? r.hurt : 0, k = '';
      k += '<path class="aw-lung" d="M56 128C26 150 12 210 20 262C40 276 74 262 84 240C88 200 82 150 56 128Z"/><path class="aw-lung" d="M150 128C180 150 194 210 186 262C166 276 132 262 122 240C118 200 124 150 150 128Z"/>';
      k += '<path class="aw-wall" style="stroke-width:44" d="M103 0V212"/><path class="aw-wall" style="stroke-width:30" d="M103 214L62 254M103 214L146 254"/><path class="aw-air" style="stroke-width:34" d="M103 0V212"/><path class="aw-air" style="stroke-width:20" d="M103 210L58 254M103 210L150 254"/>';
      for (var i = 0; i < 6; i++) k += '<path class="aw-ring" d="M83.5 ' + (12 + i * 32) + 'v15M122.5 ' + (12 + i * 32) + 'v15"/>';
      k += '<ellipse class="aw-cuff" cx="103" cy="132" rx="17.5" ry="16"/><path class="aw-ett w" d="M103 -4V166"/><path class="aw-ettl w" d="M103 -4V166"/>';
      if (mu > 0.05) k += '<g style="opacity:' + clamp(mu + 0.15, 0, 1) + '"><ellipse class="aw-mu" cx="98" cy="150" rx="' + 5 * Math.sqrt(mu) + '" ry="' + 9 * Math.sqrt(mu) + '"/><ellipse class="aw-mu" cx="110" cy="180" rx="' + 8 * Math.sqrt(mu) + '" ry="' + 10 * Math.sqrt(mu) + '"/><ellipse class="aw-mu" cx="94" cy="196" rx="' + 7 * Math.sqrt(mu) + '" ry="' + 8 * Math.sqrt(mu) + '"/></g>';
      if (h) k += '<g class="aw-sore">' + ['<circle cx="' + (s.deep ? 103 : 90) + '" cy="' + (s.deep ? 222 : 178) + '" r="7"/>', '<circle cx="118" cy="190" r="6"/>', '<circle cx="88" cy="186" r="6"/>', '<circle cx="117" cy="206" r="5"/>'].slice(0, h).join('') + '</g>';
      if (phase === 'run' || phase === 'stop') k += '<path class="aw-cat" d="M103 -4V' + y + '"/>';
      if (phase === 'set') k += '<path class="aw-dl" d="M128 ' + tip + 'H162"/>' + txt(166, tip + 4, s.deep ? 'carina' : 'tube end', 'aw-t', 'start');
      if (s.saline && run) k += '<path class="aw-sal" d="M94 30v8M112 44v8M96 70v8M110 92v8"/>';
      var bad = n.spo2 < 90, slow = n.hr < 50;
      k += '<rect class="aw-scr" x="212" y="10" width="102" height="' + (p.icp ? 214 : 152) + '" rx="12"/>' + txt(224, 32, 'SpO₂ %', 'aw-s', 'start') + txt(224, 68, n.spo2, 'aw-n big c' + (bad ? ' hot' : ''), 'start') + txt(224, 96, 'HEART RATE', 'aw-s', 'start') + txt(224, 134, n.hr, 'aw-n big' + (slow ? ' hot' : ''), 'start') + (p.icp ? txt(224, 164, 'ICP mmHg', 'aw-s', 'start') + txt(224, 200, n.icp, 'aw-n big y' + (n.icp > 22 ? ' hot' : ''), 'start') : '');
      if (n.t != null) k += txt(263, p.icp ? 252 : 200, n.t + ' s', 'aw-tm' + (n.t > 15 ? ' hot' : ''));
      $('.aw-fig', host).innerHTML = '<svg viewBox="0 0 320 272" role="img" aria-label="Airway cut open with the breathing tube. SpO2 ' + n.spo2 + ', heart rate ' + n.hr + (p.icp ? ', ICP ' + n.icp : '') + '">' + k + '</svg>';
    }
    function base() { var p = D.patients[pi]; now = { spo2: p.spo2, hr: p.hr, icp: p.icp, y: null, t: null }; }
    function sync() {
      var busy = phase === 'run' || phase === 'stop';
      $$('.aw-row', host).forEach(function (w) { pressed($$('button', w), function (b) { return +b.dataset.v === (s[w.dataset.k] ? 1 : 0); }); });
      $$('.aw-ctl button, .aw-ctl input, .aw-pt button', host).forEach(function (b) { b.disabled = busy; });
      $$('input', host).forEach(function (q) { q.value = s[q.dataset.k]; });
      $('.aw-vv', host).textContent = s.vac + ' mmHg'; $('.aw-vv', host).className = 'aw-vv ' + (s.vac >= 200 || s.vac < 80 ? 'bad' : s.vac > 150 ? 'wa' : 'ok');
      $('.aw-tv', host).textContent = s.time + ' s'; $('.aw-tv', host).className = 'aw-tv ' + (s.time > 15 ? 'bad' : 'ok');
      pressed($$('.aw-pt button', host), function (b) { return +b.dataset.i === pi; });
      $('.aw-go', host).innerHTML = icon(phase === 'done' ? 'refresh' : 'awcath') + (phase === 'done' ? 'Suction again' : 'Suction');
    }
    function edit() { clearInterval(timer); phase = 'set'; r = null; base(); $('.aw-res', host).innerHTML = ''; $('.aw-al', host).innerHTML = ''; sync(); draw(); }
    function finish(stopped) {
      phase = 'done'; $('.aw-al', host).innerHTML = '';
      now = { spo2: Math.max(D.patients[pi].spo2, r.top - 1), hr: D.patients[pi].hr, icp: D.patients[pi].icp, y: null, t: null };
      if (stopped) r.clear = Math.min(r.clear, 60);
      var p = D.patients[pi], L = [];
      function li(ok, t) { L.push('<li class="' + ok + '">' + icon(ok === 'ok' ? 'check' : ok === 'wa' ? 'info' : 'x') + '<span>' + t + '</span></li>'); }
      if (!s.pre) li('bad', '<b>No oxygen first.</b> Give 100% for 30 to 60 seconds.');
      if (s.open) li(p.peep ? 'bad' : 'wa', p.peep ? '<b>Open.</b> Off the vent he lost his PEEP. Use closed.' : '<b>Open</b> is allowed, but she is off the vent. Sterile technique.');
      if (s.deep) li('bad', '<b>To the carina.</b> Hits the wall, triggers the vagus. Go deep only if shallow fails.');
      if (s.saline) li('bad', '<b>Saline.</b> Not routine: no clear benefit, may lower oxygen.');
      if (s.vac >= 200) li('bad', '<b>Too strong.</b> Stay below 200. Use the lowest that works.');
      else if (s.vac > 150) li('wa', '<b>' + s.vac + ' mmHg</b> is allowed, but many units stop at 150. Try lower first.');
      else if (s.vac < 80) li('wa', '<b>Too weak.</b> Secretions stay. Go up a little.');
      if (s.time > 15) li('bad', '<b>' + s.time + ' seconds.</b> Stay at 15 or less.');
      else if (s.time < 8) li('wa', '<b>Very short.</b> Gentle, but some is left.');
      if (p.icp) li(r.icp > 22 ? 'bad' : 'wa', 'ICP peaked at <b>' + r.icp + '</b>. It rises even with good technique. Few passes, rest between.');
      var bad = L.filter(function (q) { return q.indexOf('"bad"') > 0; }).length;
      if (!bad) L.unshift('<li class="ok">' + icon('check') + '<span>' + (r.clear < 80 ? '<b>No harm done</b>, but mucus is left.' : '<b>Safe pass.</b> Recheck breath sounds and the waveform. Go again only if needed.') + '</span></li>');
      $('.aw-res', host).innerHTML = '<div class="aw-sum"><span><small>Lowest SpO₂</small><b class="' + (r.low < 90 ? 'bad' : 'ok') + '">' + r.low + '%</b></span><span><small>Heart rate</small><b class="' + (r.vagal ? 'bad' : 'ok') + '">' + r.hr + '</b></span><span><small>Airway wall</small><b class="' + (r.hurt ? 'bad' : 'ok') + '">' + ['fine', 'sore', 'sore', 'bleeding', 'bleeding'][r.hurt] + '</b></span><span><small>Cleared</small><b class="' + (r.clear < 80 ? 'wa' : 'ok') + '">' + (r.clear < 50 ? 'little' : r.clear < 80 ? 'some' : 'most') + '</b></span></div><ul class="aw-li">' + L.join('') + '</ul>';
      sync(); draw();
    }
    function halt() {
      clearInterval(timer); phase = 'stop'; draw(); sync();
      $('.aw-al', host).innerHTML = '<div class="aw-alarm"><b>' + icon('warn') + (r.vagal ? 'Heart rate ' + now.hr + '. Vagus nerve!' : 'SpO₂ ' + now.spo2 + '%. Too low!') + '</b><button type="button" class="btn aw-out1">Catheter out + 100% oxygen</button></div>';
      $('.aw-out1', host).addEventListener('click', function () { finish(true); });
    }
    function go() {
      var p = D.patients[pi], tip = s.deep ? 214 : 176, k = 0, N = 24, end;
      clearInterval(timer); r = model(p, s); phase = 'run'; $('.aw-res', host).innerHTML = ''; $('.aw-al', host).innerHTML = ''; sync();
      function at(f) {
        end = f;
        var q = f < 0.25 ? f / 0.25 : 1 - (f - 0.25) / 0.75 * 0.6;
        now = { spo2: Math.round(r.top + (r.low - r.top) * f), hr: Math.round(p.hr + (r.hr - p.hr) * (r.vagal ? Math.pow(f, 1.6) : Math.min(1, f * 1.5))), icp: p.icp ? Math.round(p.icp + (r.icp - p.icp) * Math.min(1, f * 1.4)) : null, y: 30 + (tip - 30) * q, t: Math.round(s.time * f) };
      }
      if (U.reduced()) { at(1); if (r.alarm) halt(); else finish(false); return; }
      timer = setInterval(function () { k++; at(k / N); draw(); if (k >= N) { clearInterval(timer); if (r.alarm) halt(); else finish(false); } }, 110);
    }
    $$('.aw-row button', host).forEach(function (b) { b.addEventListener('click', function () { s[b.parentNode.parentNode.dataset.k] = b.dataset.v === '1'; edit(); }); });
    $$('input', host).forEach(function (q) { q.addEventListener('input', function () { s[q.dataset.k] = +q.value; edit(); }); });
    $$('.aw-pt button', host).forEach(function (b) { b.addEventListener('click', function () { pi = +b.dataset.i; edit(); }); });
    $('.aw-go', host).addEventListener('click', go);
    $('.aw-best', host).addEventListener('click', function () { s = { pre: true, vac: 120, deep: false, time: 10, open: false, saline: false }; edit(); });
    edit();
  }

  /* ------------------------------------------------------------ catheter calculator */
  function cathFr(id) { var f = id * 3 / 2; return { max: f, fr: Math.max(6, Math.floor(f / 2 + 1e-9) * 2) }; }
  function Cath(host, data) {
    var id = 8;
    host.classList.add('aw');
    host.innerHTML = '<div class="card aw-cc"><h3>' + icon('ruler') + 'Which catheter fits?</h3><div class="aw-ccg"><figure></figure><div><div class="aw-stp"><button type="button" data-d="-0.5" aria-label="Smaller tube">−</button><span>Tube inner size<b></b></span><button type="button" data-d="0.5" aria-label="Larger tube">+</button></div><p class="aw-frm" aria-live="polite"></p></div></div><p class="aw-fine">' + data.awcath.note + '</p></div>';
    function paint() {
      var c = cathFr(id), od = c.fr / 3, R = 62, r2 = R * od / id;
      $('figure', host).innerHTML = '<svg viewBox="0 0 150 150" role="img" aria-label="Tube of ' + id.toFixed(1) + ' mm with a ' + c.fr + ' French catheter inside"><circle cx="75" cy="75" r="70" fill="#4dabf7"/><circle cx="75" cy="75" r="' + R + '" fill="#eef7ff"/><circle cx="75" cy="' + (75 + R - r2 - 2) + '" r="' + r2 + '" fill="#e8590c"/><text class="aw-frn" x="75" y="' + (75 + R - r2 + 3) + '" text-anchor="middle">' + c.fr + ' Fr</text>' + txt(75, 48, 'room for air', 'aw-t') + '</svg>';
      $('.aw-stp b', host).textContent = id.toFixed(1) + ' mm';
      $('.aw-frm', host).innerHTML = id.toFixed(1) + ' × 3 ÷ 2 = <b>' + (Math.round(c.max * 100) / 100) + '</b><br>Use <b class="big">' + c.fr + ' Fr</b> or smaller';
      $$('.aw-stp button', host).forEach(function (b) { b.disabled = +b.dataset.d < 0 ? id <= 6 : id >= 9; });
    }
    $$('.aw-stp button', host).forEach(function (b) { b.addEventListener('click', function () { id = clamp(id + (+b.dataset.d), 6, 9); paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) awtube: six checks around the tube + cuff dial */
  var TP = { hob: [60, 186], tie: [214, 64], depth: [54, 142], mouth: [128, 142], sub: [224, 200], cuff: [224, 236] };
  function TubeCare(host, data) {
    var D = data.awtube, cur = 'cuff', p = 14;
    host.classList.add('aw');
    host.innerHTML = '<div class="card aw-two"><figure class="aw-fig"></figure><div><div class="aw-g3" role="group" aria-label="Checks">' + D.pins.map(function (q, i) { return '<button type="button" class="aw-b" data-id="' + q.id + '"><i>' + (i + 1) + '</i>' + esc(q.label) + '</button>'; }).join('') + '</div><div class="aw-out info" aria-live="polite"></div>' +
      '<label class="aw-sl aw-cuffs aw-rc"><span>Cuff pressure <b></b></span><input type="range" min="0" max="60" step="1" value="' + p + '" aria-label="Cuff pressure in cmH2O"></label></div></div>';
    function state() { return p < D.cuff.lo ? 'low' : p > D.cuff.hi ? 'high' : 'ok'; }
    function paint() {
      var st = state(), rx = 6 + 15 * clamp(p / 25, 0, 1) + (p > 30 ? (p - 30) * 0.2 : 0), k = '';
      var ET = 'M34 100C60 108 84 112 112 112C150 112 172 128 171 168L169 272';
      k += neck({ ett: true });
      k += '<path class="aw-tooth" d="M88 100h7v7h-7zM97 99h7v7h-7zM89 119h7v7h-7zM98 118h7v7h-7z"/><path class="aw-tie" d="M86 108C124 92 180 78 244 74"/>';
      k += '<ellipse class="aw-cuff' + (st === 'high' ? ' ov' : '') + '" cx="169" cy="236" rx="' + Math.min(rx * 0.76, 19).toFixed(1) + '" ry="17"/><path class="aw-pool" d="M154 ' + (st === 'low' ? 211 : 200) + 'h30v' + (st === 'low' ? 6 : 17) + 'h-30z"/>';
      if (st === 'low') k += '<path class="aw-drip" d="M156 220v40M182 220v44"/>';
      if (st === 'high') k += '<path class="aw-sq" d="M150 224v24M188 224v24"/>';
      k += '<path class="aw-ett" d="' + ET + '"/><path class="aw-ettl" d="' + ET + '"/><path class="aw-mk" d="M62 103v12M70 104v12"/><path class="aw-subl" d="M38 116C84 126 150 118 160 150L160 206"/>';
      k += '<path class="aw-ld" d="M58 130L64 116M122 131L102 118M212 200L186 208M212 236H186M214 76V80"/>';
      k += '<path class="aw-ang" d="M42 240H112M42 240L98 204"/><path class="aw-anga" d="M84 240A42 42 0 0 0 77 218"/>' + txt(80, 260, '30–45°', 'aw-t');
      D.pins.forEach(function (q, i) { k += pinSvg(q.id, TP[q.id][0], TP[q.id][1], i + 1, q.id === cur); });
      $('.aw-fig', host).innerHTML = '<svg class="aw-neck" viewBox="34 40 244 250" role="img" aria-label="Breathing tube in the airway, cuff at ' + p + ' cmH2O">' + k + '</svg>';
      onPins(host, function (id) { cur = id; paint(); });
      pressed($$('.aw-b', host), function (b) { return b.dataset.id === cur; });
      var q = D.pins.filter(function (x) { return x.id === cur; })[0], out = $('.aw-out', host), cf = cur === 'cuff';
      out.className = 'aw-out ' + (cf ? { low: 'no', ok: 'ok', high: 'no' }[st] : 'info');
      out.innerHTML = '<h3>' + icon(q.icon) + esc(q.label) + (cf ? ': ' + p + ' cmH₂O' : '') + '</h3><p>' + (cf ? D.cuff[st] + ' ' : '') + q.text + '</p>';
      $('.aw-cuffs b', host).textContent = p + ' cmH₂O'; $('.aw-cuffs b', host).className = st === 'ok' ? 'ok' : 'bad';
    }
    $$('.aw-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; paint(); }); });
    $('input', host).addEventListener('input', function () { p = +this.value; cur = 'cuff'; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) awparts: the tube taken apart */
  var PP = { flange: [172, 34], cuff: [304, 176], inner: [96, 236], pilot: [98, 184], obt: [252, 236], fen: [232, 60], valve: [46, 48] };
  function Parts(host, data) {
    var D = data.awparts, cur = D.parts[0].id;
    host.classList.add('aw');
    host.innerHTML = '<div class="card aw-two"><figure class="aw-fig"></figure><div><div class="aw-chips" role="group" aria-label="Parts">' + D.parts.map(function (q, i) { return '<button type="button" class="aw-b" data-id="' + q.id + '"><i>' + (i + 1) + '</i>' + esc(q.label) + '</button>'; }).join('') + '</div><div class="aw-out info" aria-live="polite"></div></div></div>';
    function paint() {
      function c(id, base) { return base + (cur === id ? ' hl' : ''); }
      var k = '<path class="aw-dash" d="M66 88H138"/><path class="' + c('valve', 'aw-val') + '" d="M66 72H48Q34 88 48 104H66Z"/>';
      k += '<ellipse class="' + c('cuff', 'aw-cuff') + '" cx="264" cy="178" rx="33" ry="27"/><path class="aw-tb x" d="M160 88C224 86 262 112 264 222"/><path class="aw-tl x" d="M160 88C224 86 262 112 264 222"/>';
      k += '<g class="' + c('fen', 'aw-fen') + '"><circle cx="222" cy="101" r="4"/><circle cx="233" cy="107" r="4"/><circle cx="224" cy="112" r="4"/></g>';
      k += '<rect class="' + c('flange', 'aw-fl') + '" x="162" y="50" width="12" height="76" rx="5"/><rect class="aw-con" x="138" y="74" width="24" height="28" rx="3"/>';
      k += '<path class="aw-pl w" d="M176 112C188 160 168 184 138 184"/><ellipse class="' + c('pilot', 'aw-pb') + '" cx="122" cy="184" rx="17" ry="10"/>';
      k += '<rect class="aw-con b" x="14" y="246" width="13" height="26" rx="3"/><path class="' + c('inner', 'aw-in2 x') + '" d="M27 259C82 256 122 268 126 314"/>';
      k += '<path class="' + c('obt', 'aw-obh') + '" d="M170 248v24"/><path class="' + c('obt', 'aw-ob') + '" d="M170 260C232 256 278 268 282 306"/><ellipse class="' + c('obt', 'aw-obt') + '" cx="282" cy="310" rx="9" ry="12"/>';
      D.parts.forEach(function (q, i) { k += pinSvg(q.id, PP[q.id][0], PP[q.id][1], i + 1, q.id === cur); });
      $('.aw-fig', host).innerHTML = '<svg viewBox="0 0 330 328" role="img" aria-label="Tracheostomy tube taken apart">' + k + '</svg>';
      onPins(host, function (id) { cur = id; paint(); });
      pressed($$('.aw-b', host), function (b) { return b.dataset.id === cur; });
      var q = D.parts.filter(function (x) { return x.id === cur; })[0];
      $('.aw-out', host).innerHTML = '<h3>' + esc(q.label) + '</h3><p>' + q.text + '</p><p class="aw-tip">' + icon('warn') + '<span>' + q.tip + '</span></p>';
    }
    $$('.aw-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; paint(); }); });
    paint();
  }
  function Kit(host, data) {
    var D = data.awkit, cur = -1, seen = {};
    host.classList.add('aw');
    host.innerHTML = '<div class="card"><h3>' + icon('list') + esc(D.title) + ' <span class="aw-ct"></span></h3><div class="aw-kit" role="group" aria-label="Bedside kit">' + D.items.map(function (q, i) { return '<button type="button" class="aw-b" data-i="' + i + '">' + icon(q.icon) + '<span>' + esc(q.label) + '</span></button>'; }).join('') + '</div><p class="aw-kw" aria-live="polite"></p></div>';
    function paint() {
      $$('.aw-b', host).forEach(function (b, i) { b.setAttribute('aria-pressed', i === cur ? 'true' : 'false'); b.classList.toggle('seen', !!seen[i]); });
      var n = Object.keys(seen).length;
      $('.aw-ct', host).textContent = n + ' of ' + D.items.length + ' checked';
      $('.aw-kw', host).innerHTML = cur < 0 ? D.foot : '<b>' + esc(D.items[cur].label) + ':</b> ' + D.items[cur].why + (n === D.items.length ? ' <b class="ok">Kit complete.</b>' : '');
    }
    $$('.aw-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; seen[cur] = 1; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) awcare: front view, step by step. scenes: ready suction inner site dry ties check */
  function front(k) {
    var s = '<path class="aw-skin" d="M88 0C90 40 130 56 160 56C190 56 230 40 232 0H250C240 60 236 96 252 118C274 136 300 140 330 148V210H-10V148C20 140 46 136 68 118C84 96 80 60 70 0Z"/><path class="aw-chin" d="M84 -10C88 36 126 64 160 64C194 64 232 36 236 -10Z"/><path class="aw-lipf" d="M138 12Q160 22 182 12"/>';
    var tie = '<path class="aw-tie2" d="M128 110C104 106 88 100 77 88M192 110C216 106 232 100 243 88"/>', neu = '<path class="aw-tie2 new" d="M128 118C102 116 84 112 72 102M192 118C218 116 236 112 248 102"/>';
    if (k !== 'site') s += '<path class="aw-gz' + (k === 'ready' || k === 'suction' || k === 'inner' ? ' dirty' : '') + '" d="M116 92H204V152H166V122H154V152H116Z"/>';
    s += (k === 'check' ? '' : tie) + (k === 'ties' || k === 'check' ? neu : '');
    s += '<rect class="aw-fl" x="116" y="98" width="88" height="30" rx="7"/><rect class="aw-slot" x="121" y="105" width="5" height="16" rx="2"/><rect class="aw-slot" x="194" y="105" width="5" height="16" rx="2"/><circle class="aw-con" cx="160" cy="113" r="15"/>';
    s += k === 'inner' ? '<circle class="aw-hole" cx="160" cy="113" r="10"/><g transform="translate(232 28) scale(.9)"><circle class="aw-con b" cx="0" cy="0" r="13"/><path class="aw-in2 x" d="M4 8C24 24 30 46 26 66"/></g><path class="aw-arr" d="M176 100L212 52M212 52l-13 5M212 52l-1 14"/>' : '<circle class="aw-hub" cx="160" cy="113" r="10"/><circle class="aw-hole" cx="160" cy="113" r="6"/>';
    if (k === 'suction') s += '<path class="aw-cat" d="M160 113C160 60 120 40 60 24"/><path class="aw-gl" d="M20 6L56 22M56 22L72 28"/>';
    if (k === 'site') s += '<ellipse class="aw-red2" cx="160" cy="140" rx="22" ry="7"/><path class="aw-gl" d="M300 200L236 164M236 164L212 154"/><rect class="aw-gz" x="188" y="138" width="26" height="18" rx="5"/><path class="aw-arr" d="M178 146C186 156 200 164 214 168M214 168l-11 1M214 168l-6 -9"/>';
    if (k === 'dry') s += '<path class="aw-arr" d="M116 172H204"/>' + txt(160, 190, 'clean, dry, split dressing', 'aw-t');
    if (k === 'ties') s += '<path class="aw-gl" d="M160 214V170M150 170L136 128M170 170L184 128"/>' + txt(62, 82, 'old', 'aw-t aw-red', 'end') + txt(58, 116, 'new', 'aw-t aw-grn', 'end');
    if (k === 'check') s += '<path class="aw-gl" d="M320 60L270 88"/><path class="aw-gl f" d="M270 88L246 100"/>' + txt(262, 150, '1 finger', 'aw-t aw-grn') + '<circle class="aw-okc" cx="46" cy="44" r="22"/><path class="aw-okk" d="M35 45l8 8l14 -17"/>';
    if (k === 'ready') s += '<g transform="translate(4 6)"><rect class="aw-cardb" width="74" height="44" rx="7"/>' + txt(37, 18, 'SpO₂ 97', 'aw-t') + txt(37, 35, 'kit here', 'aw-t') + '</g>';
    return '<svg viewBox="0 0 320 204" role="img" aria-label="Front of the neck with a tracheostomy tube">' + s + '</svg>';
  }
  function Care(host, data) {
    var D = data.awcare, i = 0, n = D.steps.length;
    host.classList.add('aw');
    host.innerHTML = '<div class="card aw-two"><figure class="aw-fig"></figure><div><div class="aw-dots" role="group" aria-label="Steps">' + D.steps.map(function (s, k) { return '<button type="button" data-i="' + k + '" aria-label="Step ' + (k + 1) + ': ' + esc(s.title) + '">' + (k + 1) + '</button>'; }).join('') + '</div><div class="aw-cd" aria-live="polite"></div><div class="aw-btns"><button type="button" class="btn btn-ghost aw-p">' + icon('left') + 'Back</button><button type="button" class="btn aw-x1"></button></div></div></div>';
    function paint() {
      var s = D.steps[i];
      $('.aw-fig', host).innerHTML = front(s.scene);
      $$('.aw-dots button', host).forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); b.classList.toggle('dn', k < i); });
      $('.aw-cd', host).innerHTML = '<h3>' + (i + 1) + '. ' + esc(s.title) + '</h3><p>' + s.text + '</p>' + (s.warn ? '<p class="aw-tip">' + icon('warn') + '<span>' + s.warn + '</span></p>' : '');
      $('.aw-p', host).disabled = !i;
      $('.aw-x1', host).innerHTML = i === n - 1 ? icon('refresh') + 'Start over' : 'Next' + icon('right');
    }
    $$('.aw-dots button', host).forEach(function (b) { b.addEventListener('click', function () { i = +b.dataset.i; paint(); }); });
    $('.aw-p', host).addEventListener('click', function () { i = Math.max(0, i - 1); paint(); });
    $('.aw-x1', host).addEventListener('click', function () { i = (i + 1) % n; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 6) awvalve: cuff up or down, valve on or off */
  function Valve(host, data) {
    var D = data.awvalve, c = 1, v = 0;
    host.classList.add('aw');
    host.innerHTML = '<div class="card aw-two"><figure class="aw-fig"></figure><div><div class="aw-row" data-k="c"><span>Cuff</span><div class="aw-sw" role="group" aria-label="Cuff"><button type="button" data-v="1">Up</button><button type="button" data-v="0">Down</button></div></div><div class="aw-row" data-k="v"><span>Speaking valve</span><div class="aw-sw" role="group" aria-label="Speaking valve"><button type="button" data-v="0">Off</button><button type="button" data-v="1">On</button></div></div><p class="aw-key"><i></i>air in<i class="o"></i>air out</p><div class="aw-out" aria-live="polite"></div></div></div><ul class="aw-rules">' + D.rules.map(function (r) { return '<li>' + icon('check') + '<span>' + r + '</span></li>'; }).join('') + '</ul>';
    function paint() {
      var r = D.res['' + c + v];
      $('.aw-fig', host).innerHTML = neck({ cuff: c, valve: v, air: v ? (c ? 'trap' : 'upv') : (c ? 'tube' : 'up') }, 'Cuff ' + (c ? 'up' : 'down') + ', speaking valve ' + (v ? 'on' : 'off'));
      if (!v) { // without the valve, air also leaves through the tube
        $('.aw-fig svg', host).insertAdjacentHTML('beforeend', '<path class="aw-flow aw-fl-out" d="M160 286C158 236 146 226 60 226"/>');
      }
      pressed($$('.aw-row[data-k="c"] button', host), function (b) { return +b.dataset.v === c; });
      pressed($$('.aw-row[data-k="v"] button', host), function (b) { return +b.dataset.v === v; });
      var o = $('.aw-out', host); o.className = 'aw-out ' + { ok: 'ok', info: 'info', bad: 'no' }[r.sev];
      o.innerHTML = '<h3>' + icon(r.sev === 'bad' ? 'warn' : r.sev === 'ok' ? 'check' : 'info') + esc(r.head) + '</h3><p>' + r.text + '</p>';
    }
    $$('.aw-row button', host).forEach(function (b) { b.addEventListener('click', function () { if (b.parentNode.parentNode.dataset.k === 'c') c = +b.dataset.v; else v = +b.dataset.v; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 7) awemerg: trach emergencies, one decision at a time */
  function Emerg(host, data) {
    var D = data.awemerg, si = 0, k, fig, spo2, opts, miss, said;
    host.classList.add('aw');
    host.innerHTML = '<div class="aw-em" role="group" aria-label="Emergency">' + D.scenarios.map(function (s, i) { return '<button type="button" class="aw-b" data-i="' + i + '"><b>' + esc(s.label) + '</b><small>' + esc(s.sub) + '</small></button>'; }).join('') + '</div><div class="card aw-two"><div><figure class="aw-fig"></figure><p class="aw-mon"></p></div><div class="aw-play" aria-live="polite"></div></div>';
    function start() { var s = D.scenarios[si]; k = 0; fig = Object.assign({}, s.start); spo2 = s.spo2; miss = 0; said = ''; opts = shuffle(s.steps[0].opts); paint(); }
    function paint() {
      var s = D.scenarios[si], n = s.steps.length, end = k >= n, st = s.steps[k], h = '';
      pressed($$('.aw-em button', host), function (b) { return +b.dataset.i === si; });
      $('.aw-fig', host).innerHTML = neck(fig, s.label + ', step ' + Math.min(k + 1, n));
      $('.aw-mon', host).innerHTML = 'SpO₂ <b class="' + (spo2 === '?' || spo2 < 90 ? 'bad' : 'ok') + '">' + spo2 + '%</b>';
      h += '<div class="aw-tr" aria-label="Step ' + Math.min(k + 1, n) + ' of ' + n + '">' + s.steps.map(function (q, i) { return '<i class="' + (i < k ? 'dn' : i === k ? 'on' : '') + '"></i>'; }).join('') + '</div>';
      if (!k && !said) h += '<p class="aw-intro">' + s.intro + '</p>';
      if (said) h += '<p class="aw-said ok">' + icon('check') + '<span>' + said + '</span></p>';
      if (end) h += '<div class="aw-out ok"><h3>' + icon('check') + 'Remember</h3><p>' + s.end + '</p></div><p class="aw-fine">' + (miss ? miss + (miss === 1 ? ' retry.' : ' retries.') : 'No retries.') + '</p><div class="aw-btns"><button type="button" class="btn btn-ghost aw-again">' + icon('refresh') + 'Again</button><button type="button" class="btn aw-nxt">Next one' + icon('right') + '</button></div>';
      else h += '<h3 class="aw-q">' + st.q + '</h3><div class="aw-opts">' + opts.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + esc(o.t) + '</button>'; }).join('') + '</div><p class="aw-said bad" hidden></p>';
      var P = $('.aw-play', host); P.innerHTML = h;
      $$('.aw-opts button', P).forEach(function (b) {
        b.addEventListener('click', function () {
          var o = opts[+b.dataset.i];
          if (o.ok) { Object.assign(fig, st.fig || {}); if (st.spo2) spo2 = st.spo2; said = o.why; k++; if (k < n) opts = shuffle(s.steps[k].opts); paint(); }
          else { miss++; b.disabled = true; var w = $('.aw-said.bad', P); w.hidden = false; w.innerHTML = icon('x') + '<span>' + o.why + '</span>'; }
        });
      });
      if (end) { $('.aw-again', P).addEventListener('click', start); $('.aw-nxt', P).addEventListener('click', function () { si = (si + 1) % D.scenarios.length; start(); }); }
    }
    $$('.aw-em button', host).forEach(function (b) { b.addEventListener('click', function () { si = +b.dataset.i; start(); }); });
    start();
  }

  S.register('awwhen', When, 'awwhen');
  S.register('awlab', Lab, 'awlab');
  S.register('awcath', Cath, 'awcath');
  S.register('awtube', TubeCare, 'awtube');
  S.register('awparts', Parts, 'awparts');
  S.register('awkit', Kit, 'awkit');
  S.register('awcare', Care, 'awcare');
  S.register('awvalve', Valve, 'awvalve');
  S.register('awemerg', Emerg, 'awemerg');
  window.AirwayUI = { model: model, cathFr: cathFr };
})();
