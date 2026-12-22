/*
 * Sepsis lesson components. Load after shock.js, cardio.js, lesson.js, endo.js, ngt.js, icp.js and tbi.js, before the data file.
 * All drawings are original. Numbers come from the data file.
 *   spslide { points:[{at, hr, sbp, dbp, rr, lac, uo}], bands:[{to, label, sev, head, see (html), do (html), mind}], note? }   infection -> sepsis -> septic shock slider with a body and a vessel
 *   spsofa  { organs:[{id, label, icon, opts:[text for 0..4]}], examples:[{label, base, pts:{id:n}, say (html)}], note? }        SOFA-2 point tool with a baseline
 *   spmap   { left:[ids], right:[ids], items:[{id, label, icon, hot (part of the drawing), title, rows:[[icon, key, html, 'do'|'nv'?]]}], note? }   body with buttons on both sides
 *   spclock { items:[{label, end (hours, 0 = no clock), sev, head, text, rows}], note? }                                          antibiotic clock
 *   spbolus { pts:[{label, intro, start, steps:[{ml, crt, plr, map, lung, sat}], stop (first step index where fluid should stop), full, end (html)}] }   fluid in steps
 *   spdiff  { a, b, rows:[[icon, topic, a (html), b (html)]], note? }                                                            two rule books side by side
 */
(function () {
  'use strict';
  var S = window.ShockUI; if (!S) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    plus: '<path d="M12 5v14M5 12h14"/>',
    moon: '<path d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z"/>',
    spline: '<path d="M7 3v7a5 5 0 0 0 10 0V8M17 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 15v6"/>',
    spdev: '<rect x="4" y="7" width="16" height="11" rx="3"/><path d="M8 7V4M16 7V4M8 12h3M13 12h3"/>',
    spbaby: '<circle cx="12" cy="5" r="2.6"/><path d="M9 21v-6l-1-5h5c4 0 5 7 0 7M13 17v4"/>',
    spcane: '<circle cx="9" cy="5" r="2.6"/><path d="M9 8v7l-2 6M9 14l4 7M9 10l5 3M17 21v-8a2 2 0 0 0-4 0"/>',
    spshield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    spscale: '<path d="M12 4v16M7 20h10M4 8h16M4 8l-2 6h5zM20 8l-3 6h5z"/>',
    splegs: '<path d="M3 18h9l8-9M3 14h7M17 9h4v4"/>',
    spmush: '<path d="M4 12a8 7 0 0 1 16 0zM10 12v6a2 2 0 0 0 4 0v-6"/>'
  });
  function on(h, s, f) { $$(s, h).forEach(function (b) { b.addEventListener('click', function () { f(b); }); }); }
  function press(l, f) { l.forEach(function (b) { b.setAttribute('aria-pressed', f(b) ? 'true' : 'false'); }); }
  function note(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }
  function row(r) { return '<div class="tb-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p><b>' + esc(r[1]) + ':</b> ' + r[2] + '</p></div>'; }
  function verdict(sev, head, text) { return '<div class="tb-v" style="' + sevVars(sev) + '">' + icon({ normal: 'check', info: 'info' }[sev] || 'warn') + '<div><b>' + esc(head) + '</b> ' + (text || '') + '</div></div>'; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mix(a, b, t) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), o = 0; [16, 8, 0].forEach(function (s) { o |= Math.round(lerp((A >> s) & 255, (B >> s) & 255, t)) << s; }); return '#' + ('000000' + o.toString(16)).slice(-6); }

  /* ---------------------------------------------------------------- the body. o: {sick:{organ:0..1}, hot: organ, alarm 0..1, germ:[x,y], tubes} */
  var OK = { brain: '#f3a6b4', lung: '#f2b8c0', heart: '#d6364a', liver: '#a8503a', gut: '#f0c08a', kid: '#b5485a' }, BAD = '#574a55';
  function body(o) {
    var s = o.sick || {}, H = o.hot;
    function f(k) { return mix(OK[k], BAD, s[k] || 0); }
    function g(k, inner) { return '<g class="o' + (H === k ? ' hot' : '') + (H && H !== k ? ' dim' : '') + '">' + inner + '</g>'; }
    var dots = '', al = o.alarm || 0, P = [[33, 150], [36, 128], [42, 104], [56, 84], [78, 80], [100, 90], [100, 66], [98, 44], [106, 28], [80, 100], [122, 100], [100, 118], [88, 140], [114, 140], [100, 160], [86, 186], [114, 186], [84, 214], [116, 214], [144, 84], [158, 104], [164, 128]];
    P.forEach(function (p, i) { if (al * P.length > i) dots += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4"/>'; });
    return '<svg class="spb" viewBox="20 0 160 240" aria-hidden="true">' +
      '<path class="sk" d="M100 6c14 0 22 10 22 24 0 9-4 16-9 20v7c18 4 34 6 42 18 8 14 14 48 17 74 1 9-10 11-12 2-4-18-8-36-14-50 0 22-2 38-2 54l2 80h-34l-9-62h-6l-9 62H54l2-80c0-16-2-32-2-54-6 14-10 32-14 50-2 9-13 7-12-2 3-26 9-60 17-74 8-12 24-14 42-18v-7c-5-4-9-11-9-20C78 16 86 6 100 6z"/>' +
      g('brain', '<path d="M83 27c0-11 8-16 17-16s17 5 17 16c0 6-5 9-9 9H91c-4 0-8-3-8-9z" fill="' + f('brain') + '"/><path class="ln" d="M100 12v22M90 18c4 2 4 6 1 9M110 18c-4 2-4 6-1 9"/>') +
      g('lung', '<path d="M94 74c-14 0-25 18-25 38 0 6 6 7 12 4 8-4 13-8 13-16zM106 74c14 0 25 18 25 38 0 6-6 7-12 4-8-4-13-8-13-16z" fill="' + f('lung') + '"/>' + (s.lung ? '<path d="M70 108q11-5 23-2v2c-2 6-8 8-12 10-6 2-11 0-11-6zM130 108q-11-5-23-2v2c2 6 8 8 12 10 6 2 11 0 11-6z" fill="#3b82d6" opacity="' + (0.85 * s.lung).toFixed(2) + '"/>' : '')) +
      g('heart', '<path d="M100 92c6-7 18-2 15 8-2 7-9 12-13 16-6-3-13-9-13-16 0-8 7-13 11-8z" fill="' + f('heart') + '"/>') +
      g('liver', '<path d="M68 124c12-6 34-5 44 0-4 10-18 13-26 16-10 3-18-5-18-16z" fill="' + f('liver') + '"/>') +
      g('gut', '<path d="M80 152c0-5 40-5 40 0s-36 3-36 9 34 2 34 8-32 2-32 8 24 4 24 4" fill="none" stroke="' + f('gut') + '" stroke-width="6.5" stroke-linecap="round"/>') +
      g('kid', '<path d="M75 146c-8 1-9 17 0 18 5 0 4-5 2-9 2-4 3-9-2-9zM125 146c8 1 9 17 0 18-5 0-4-5-2-9-2-4-3-9 2-9z" fill="' + f('kid') + '"/><path d="M92 194c0-8 16-8 16 0 0 7-3 9-8 9s-8-2-8-9z" fill="' + (s.kid > 0.5 ? '#c08a1e' : '#f6d55c') + '"/>') +
      (H === 'line' ? '<g class="o hot"><path d="M118 58l8 18-2 24" fill="none" stroke="#1971c2" stroke-width="4" stroke-linecap="round"/><path d="M118 58l12-10M118 58l16-3" stroke="#1971c2" stroke-width="4" stroke-linecap="round"/></g>' : '') +
      (H === 'skin' ? '<g class="o hot"><path d="M60 206c8-8 22-4 24 6 2 12-6 22-14 20s-18-16-10-26z" fill="#e03131"/><path d="M66 212l10 10M76 211l-9 10" stroke="#fff" stroke-width="2.5"/></g>' : '') +
      (H === 'dev' ? '<g class="o hot"><rect x="120" y="70" width="17" height="14" rx="5" fill="#495057"/><path d="M122 82q-4 12-14 18" fill="none" stroke="#495057" stroke-width="3"/><circle cx="116" cy="222" r="9" fill="#adb5bd" stroke="#495057" stroke-width="3"/></g>' : '') +
      (H === 'blood' ? '<g class="o hot"><circle cx="34" cy="146" r="5" fill="#7a1020"/><circle cx="70" cy="196" r="5" fill="#7a1020"/><circle cx="80" cy="210" r="4" fill="#7a1020"/><circle cx="128" cy="204" r="5" fill="#7a1020"/><circle cx="162" cy="140" r="4" fill="#7a1020"/><circle cx="116" cy="222" r="4" fill="#7a1020"/></g>' : '') +
      (o.germ ? '<g class="gm"><circle cx="34" cy="150" r="7"/><circle cx="29" cy="156" r="4"/><circle cx="39" cy="157" r="4"/></g>' : '') + '<g class="al">' + dots + '</g></svg>';
  }
  function vessel(t) {   // t 0..1: leak and clots
    var h = 25 + 6 * t, n = 5, o = '<svg class="spv" viewBox="0 0 220 110" aria-hidden="true"><rect width="220" height="110" rx="12" fill="#fbe9e4"/>', i, gap = 2 + 11 * t, w = (220 - gap * n) / n;
    o += '<rect x="0" y="' + (55 - h) + '" width="220" height="' + 2 * h + '" fill="#f7c9c9"/>';
    for (i = 0; i < n; i++) { [55 - h - 6, 55 + h - 4].forEach(function (y) { o += '<rect x="' + (i * (w + gap) + gap / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="10" rx="5" fill="#d9606a"/>'; }); }
    for (i = 0; i < 7; i++) o += '<ellipse cx="' + (18 + i * 30) + '" cy="' + (55 + (i % 3 - 1) * h * 0.5).toFixed(1) + '" rx="9" ry="6" fill="#c92a2a"/>';
    if (t > 0.2) for (i = 1; i < n; i++) { var x = i * (w + gap), k = Math.min(1, (t - 0.2) * 1.6); o += '<g fill="#339af0" opacity="' + k.toFixed(2) + '"><path d="M' + x + ' ' + (55 - h - 12) + 'l-4 -7a5 5 0 1 0 8 0z"/><path d="M' + x + ' ' + (55 + h + 8) + 'l-4 7a5 5 0 1 0 8 0z"/></g>'; }
    if (t > 0.5) { var c = Math.min(1, (t - 0.5) * 2); o += '<g opacity="' + c.toFixed(2) + '"><circle cx="150" cy="55" r="' + (h * 0.85).toFixed(1) + '" fill="#8a1c24"/><path d="M128 35l44 40M128 72l42 -36M150 28v54M124 54h52" stroke="#ffe3a8" stroke-width="3" stroke-linecap="round"/></g>'; }
    return o + '</svg>';
  }

  /* ---------------------------------------------------------------- spslide */
  function Slide(host, data) {
    var D = data.spslide, r, last;
    host.classList.add('tb', 'sp');
    host.innerHTML = '<div class="card"><div class="sp-seg" role="group" aria-label="Jump to a stage">' + D.bands.map(function (b, i) { return '<button type="button" data-i="' + i + '">' + esc(b.label) + '</button>'; }).join('') + '</div>' +
      '<div class="sp-pic"><div class="sp-b"></div><div class="sp-side"><div class="sp-v"></div><p class="sp-cap">A tiny vessel</p><div class="sp-num"></div></div></div>' +
      '<div class="tb-rng"><button type="button" class="tb-pm" data-d="-5" aria-label="Earlier">−</button><input type="range" class="rng-neu" min="0" max="100" value="0" aria-label="From infection to septic shock"><button type="button" class="tb-pm" data-d="5" aria-label="Later">+</button></div><div class="sp-o" aria-live="polite"></div></div>' + note(D);
    r = $('input', host);
    function val(k, v) { var P = D.points, i = 0; while (i < P.length - 2 && v > P[i + 1].at) i++; var a = P[i], b = P[i + 1]; return lerp(a[k], b[k], (v - a.at) / (b.at - a.at)); }
    function draw() {
      var v = +r.value, t = v / 100, i = 0; while (v > D.bands[i].to) i++; var b = D.bands[i], k = {}; ['hr', 'sbp', 'dbp', 'rr', 'uo', 'lac'].forEach(function (q) { k[q] = q === 'lac' ? Math.round(val(q, v) * 10) / 10 : Math.round(val(q, v)); });
      var m = Math.round((k.sbp + 2 * k.dbp) / 3);
      function s(a, c) { return Math.max(0, Math.min(1, (t - a) / (c - a))); }
      $('.sp-b', host).innerHTML = body({ germ: 1, alarm: s(0.12, 0.6), sick: { brain: s(0.25, 0.8), lung: s(0.35, 0.9), kid: s(0.3, 0.75), liver: s(0.6, 1), gut: s(0.6, 1), heart: s(0.7, 1) * 0.7 } });
      $('.sp-v', host).innerHTML = vessel(t);
      function n(l, x, u, bad) { return '<div' + (bad ? ' class="bad"' : '') + '><small>' + l + '</small><b>' + x + '</b><i>' + u + '</i></div>'; }
      $('.sp-num', host).innerHTML = n('Breaths', k.rr, '/min', k.rr >= 22) + n('Pulse', k.hr, '/min', k.hr > 100) + n('BP', k.sbp + '/' + k.dbp, 'MAP ' + m, m < 65) + n('Lactate', k.lac.toFixed(1), 'mmol/L', k.lac > 2) + n('Urine', k.uo, 'mL/h', k.uo < 38) + n('Mind', b.mind, '', i > 0);
      r.setAttribute('aria-valuetext', b.label + ', MAP ' + m + ', lactate ' + k.lac);
      if (last !== i) { last = i; press($$('.sp-seg button', host), function (q) { return +q.dataset.i === i; }); $('.sp-o', host).innerHTML = verdict(b.sev, b.head, b.see) + row(['check', 'You', b.do, 'do']); }
    }
    r.addEventListener('input', draw);
    on(host, '.tb-pm', function (b) { r.value = +r.value + +b.dataset.d; draw(); });
    on(host, '.sp-seg button', function (b) { var i = +b.dataset.i, lo = i ? D.bands[i - 1].to : 0; r.value = i === 0 ? 0 : i === D.bands.length - 1 ? 100 : Math.round((lo + D.bands[i].to) / 2) + 6; draw(); });
    draw();
  }

  /* ---------------------------------------------------------------- spsofa */
  function Sofa(host, data) {
    var D = data.spsofa, p = {}, base = 0, cur = 0, say = '';
    host.classList.add('tb', 'sp');
    host.innerHTML = '<div class="card"><div class="sp-ex" role="group" aria-label="Load a patient">' + D.examples.map(function (e, i) { return '<button type="button" data-e="' + i + '">' + icon('user') + esc(e.label) + '</button>'; }).join('') + '</div><div class="sp-say" aria-live="polite"></div>' +
      '<div class="sp-org" role="group" aria-label="Organ">' + D.organs.map(function (o, i) { return '<button type="button" data-o="' + i + '">' + icon(o.icon) + '<span>' + esc(o.label) + '</span><em></em></button>'; }).join('') + '</div><div class="sp-opt" role="group" aria-label="Points"></div>' +
      '<div class="sp-tot"><div class="sp-base"><small>Points before he or she got sick</small><span><button type="button" data-b="-1" aria-label="Baseline down">−</button><b></b><button type="button" data-b="1" aria-label="Baseline up">+</button></span></div><div class="sp-sum"></div></div><div class="sp-o" aria-live="polite"></div></div>' + note(D);
    D.organs.forEach(function (o) { p[o.id] = 0; });
    function draw() {
      var o = D.organs[cur], t = 0; D.organs.forEach(function (q) { t += p[q.id]; });
      $$('.sp-org button', host).forEach(function (b, i) { var v = p[D.organs[i].id]; b.setAttribute('aria-pressed', i === cur); $('em', b).textContent = v; $('em', b).className = 'p' + v; });
      $('.sp-opt', host).innerHTML = o.opts.map(function (x, i) { return '<button type="button" data-p="' + i + '" aria-pressed="' + (p[o.id] === i) + '"><em class="p' + i + '">' + i + '</em><span>' + x + '</span></button>'; }).join('');
      on(host, '.sp-opt button', function (b) { p[o.id] = +b.dataset.p; say = ''; draw(); var q = $('.sp-opt [data-p="' + b.dataset.p + '"]', host); if (q) q.focus({ preventScroll: true }); });
      $('.sp-base b', host).textContent = base; $('.sp-sum', host).innerHTML = '<small>Now</small><b>' + t + '</b><small>of 24</small>'; $('.sp-say', host).innerHTML = say ? '<p>' + say + '</p>' : '';
      var d = t - base; $('.sp-o', host).innerHTML = d >= 2 ? verdict('critical', 'Up by ' + d + '.', 'With an infection (or a strong suspicion), <b>this is sepsis.</b>') : verdict(d > 0 ? 'moderate' : 'normal', d > 0 ? 'Up by ' + d + '.' : 'No rise.', 'Not sepsis by the score. <b>Look again soon.</b> A bad feeling still counts: call.');
    }
    on(host, '.sp-org button', function (b) { cur = +b.dataset.o; draw(); });
    on(host, '[data-b]', function (b) { base = Math.max(0, Math.min(24, base + +b.dataset.b)); draw(); });
    on(host, '[data-e]', function (b) { var e = D.examples[+b.dataset.e]; D.organs.forEach(function (o) { p[o.id] = e.pts[o.id] || 0; }); base = e.base; say = e.say; press($$('[data-e]', host), function (q) { return q === b; }); draw(); });
    $('[data-e="0"]', host).click();
  }

  /* ---------------------------------------------------------------- spmap */
  function Map(host, data) {
    var D = data.spmap;
    host.classList.add('tb', 'sp');
    function it(id) { return D.items.filter(function (x) { return x.id === id; })[0]; }
    function col(l) { return '<div class="sp-col">' + l.map(function (id) { var x = it(id); return '<button type="button" data-id="' + id + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
    host.innerHTML = '<div class="card sp-mp"><div class="sp-map" role="group" aria-label="Choose">' + col(D.left) + '<div class="sp-b"></div>' + col(D.right) + '</div><div class="sp-o" aria-live="polite"></div></div>' + note(D);
    function show(id) { var x = it(id); press($$('[data-id]', host), function (b) { return b.dataset.id === id; }); $('.sp-b', host).innerHTML = body({ hot: x.hot, sick: x.sick }); $('.sp-o', host).innerHTML = '<h3>' + esc(x.title) + '</h3>' + x.rows.map(row).join(''); }
    on(host, '[data-id]', function (b) { show(b.dataset.id); }); show(D.start || D.left[0]);
  }

  /* ---------------------------------------------------------------- spclock */
  function Clock(host, data) {
    var D = data.spclock;
    host.classList.add('tb', 'sp');
    host.innerHTML = '<div class="card"><div class="sp-seg" role="group" aria-label="How sure are you?">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="sp-ck"></div><div class="sp-o" aria-live="polite"></div></div>' + note(D);
    function arc(h, c) { var a = h / 12 * Math.PI * 2 - Math.PI / 2, x = 70 + 54 * Math.cos(a), y = 70 + 54 * Math.sin(a); return '<path d="M70 70V16A54 54 0 0 1 ' + x.toFixed(1) + ' ' + y.toFixed(1) + 'Z" fill="' + c + '"/>'; }
    function show(i) {
      var x = D.items[i], tk = '', k; press($$('.sp-seg button', host), function (b) { return +b.dataset.i === i; });
      for (k = 0; k < 12; k++) { var a = k / 12 * Math.PI * 2; tk += '<path d="M' + (70 + 58 * Math.sin(a)).toFixed(1) + ' ' + (70 - 58 * Math.cos(a)).toFixed(1) + 'L' + (70 + 63 * Math.sin(a)).toFixed(1) + ' ' + (70 - 63 * Math.cos(a)).toFixed(1) + '" stroke="#52637a" stroke-width="2.5"/>'; }
      $('.sp-ck', host).innerHTML = '<svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="66" fill="#fff" stroke="#0b2545" stroke-width="4"/>' + (x.end ? arc(x.end, x.end === 1 ? '#e03131' : '#f59f00') : '') + tk + '<path d="M70 70V22" stroke="#0b2545" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="70" r="5" fill="#0b2545"/></svg><div><b>' + x.big + '</b><span>' + x.sub + '</span></div>';
      $('.sp-o', host).innerHTML = verdict(x.sev, x.head, x.text) + x.rows.map(row).join('');
    }
    on(host, '.sp-seg button', function (b) { show(+b.dataset.i); }); show(0);
  }

  /* ---------------------------------------------------------------- spbolus */
  function Bolus(host, data) {
    var D = data.spbolus, c, i, seen, over;
    host.classList.add('tb', 'sp');
    host.innerHTML = '<div class="card"><div class="sp-seg" role="group" aria-label="Patient">' + D.pts.map(function (x, n) { return '<button type="button" data-n="' + n + '">' + esc(x.label) + '</button>'; }).join('') + '</div><p class="sp-in"></p><div class="sp-tank"></div><div class="sp-num"></div><div class="sp-act"><button type="button" data-a="leg">' + icon('splegs') + 'Leg raise</button><button type="button" data-a="give">' + icon('droplets') + '<span></span></button><button type="button" data-a="stop">' + icon('x') + 'Stop fluid</button></div><div class="sp-o" aria-live="polite"></div></div>' + note(D);
    function draw(m) {
      var s = c.steps[i], big = c.steps[c.steps.length - 1].ml, w = Math.min(100, s.ml / c.full * 100), nx = c.steps[i + 1];
      $('.sp-tank', host).innerHTML = '<div class="sp-bar"><i style="width:' + w.toFixed(1) + '%"></i></div><p><b>' + s.ml.toLocaleString('en-US') + ' mL in</b><span>30 mL/kg = ' + c.full.toLocaleString('en-US') + ' mL</span></p>';
      function n(l, x, u, bad) { return '<div' + (bad ? ' class="bad"' : '') + '><small>' + l + '</small><b>' + x + '</b><i>' + u + '</i></div>'; }
      $('.sp-num', host).innerHTML = n('Cap refill', s.crt, 'seconds', s.crt > 3) + n('Leg raise', seen ? '+' + s.plr + '%' : '?', 'stroke volume', seen && s.plr < 10) + n('MAP', s.map, 'mmHg', s.map < 65) + n('Lungs', s.lung, 'SpO₂ ' + s.sat, s.lung !== 'clear');
      $('[data-a="give"] span', host).textContent = nx ? 'Give ' + (nx.ml - s.ml) + ' mL' : 'Give more'; $$('.sp-act button', host).forEach(function (b) { b.disabled = over; });
      $('.sp-o', host).innerHTML = (m || verdict('info', 'Look first.', 'Raise the legs. Does the heart pump more?')) + (over ? '<button type="button" class="btn btn-ghost sp-ag">' + icon('refresh') + 'Again</button>' : ''); on(host, '.sp-ag', function () { pick(D.pts.indexOf(c)); });
    }
    function pick(n) { c = D.pts[n]; i = 0; seen = false; over = false; press($$('.sp-seg button', host), function (b) { return +b.dataset.n === n; }); $('.sp-in', host).innerHTML = c.intro; draw(); }
    on(host, '.sp-seg button', function (b) { pick(+b.dataset.n); });
    on(host, '.sp-act button', function (b) {
      var a = b.dataset.a, s = c.steps[i], wet = i >= c.stop;
      if (a === 'leg') { seen = true; draw(s.plr >= 10 ? verdict('normal', '+' + s.plr + '%: more fluid can help.', 'About 300 mL ran back from the legs, on loan. Put the bed back.') : verdict('severe', 'Only +' + s.plr + '%.', 'More fluid will mostly leak into the lungs and tissues.')); }
      else if (a === 'give') {
        if (i >= c.steps.length - 1) return;
        var was = seen && s.plr < 10; i++; seen = false; s = c.steps[i];
        if (i > c.stop) { over = true; seen = true; draw(verdict('critical', 'Too much.', (was ? 'The leg raise had said no. ' : 'No leg raise first? It would have said no. ') + 'Lungs: ' + s.lung + ', SpO₂ ' + s.sat + '. Stop, sit up, call.')); }
        else draw(verdict(s.map < 60 ? 'severe' : 'moderate', 'Cap refill ' + s.crt + ' s, MAP ' + s.map + '.', s.map < 60 ? 'Still low: <b>the pressor can start now</b>, next to the fluid.' : 'Better. Raise the legs again before you give more.'));
      } else { over = true; seen = true; draw(wet ? verdict('normal', 'Right moment.', c.end) : verdict('severe', 'Too early.', 'The leg raise shows +' + s.plr + '%: the heart still answers to fluid.')); }
    });
    pick(0);
  }

  /* ---------------------------------------------------------------- spdiff */
  function Diff(host, data) {
    var D = data.spdiff;
    host.classList.add('tb', 'sp');
    host.innerHTML = '<div class="card"><div class="sp-df sp-dh"><b>' + esc(D.a) + '</b><b>' + esc(D.b) + '</b></div>' + D.rows.map(function (r) { return '<div class="sp-dt">' + icon(r[0]) + esc(r[1]) + '</div><div class="sp-df"><p>' + r[2] + '</p><p>' + r[3] + '</p></div>'; }).join('') + '</div>' + note(D);
  }

  S.register('spslide', Slide, 'spslide'); S.register('spsofa', Sofa, 'spsofa'); S.register('spmap', Map, 'spmap'); S.register('spclock', Clock, 'spclock'); S.register('spbolus', Bolus, 'spbolus'); S.register('spdiff', Diff, 'spdiff');
  window.SepsisUI = { body: body, vessel: vessel };
})();
