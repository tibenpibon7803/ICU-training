/*!
 * LinesUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/arterial-line-cvp.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js; styles in lines.css. All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   apsetup  { parts:[{label, icon, text (html), check (html)}] }   exactly 7, in picture order: 1 pressure bag, 2 transducer,
 *              3 zeroing stopcock, 4 flush device, 5 tubing, 6 sampling port, 7 site.
 *   aplevel  { truth:{sbp, dbp, cvp}, target (MAP), hob:[degrees], note? (html) }
 *              Side view of a patient + pole-mounted transducer (drag, slider or buttons). Error = height difference (cm) x K.
 *   apwave   { parts:[{id:'up'|'peak'|'notch'|'low', label, text (html)}], modes:[{id:'ok'|'over'|'under', label, sev, sbp, dbp,
 *              say (html), count (html), causes:[html], fixes:[html]}], cuff:{sbp, dbp}, note? (html) }
 *              Moving strip; "Fast flush" runs the square-wave test, then freezes so the bounces can be counted.
 *   apswing  { ppv:{presets:[{label, max, min}], checks:[text], low, high, texts:{ok, gray, high, no} (html)}, pulsus:{exp, insp, text (html)},
 *              note? (html) }     PPV = (PPmax - PPmin) / mean of the two.
 *   apcvp    { waves:[{id:'a'|'c'|'v', label, ecg, text (html)}], read:{own:{…}, vent:{…}} ({value, right (html), wrong (html)}),
 *              odd:[{id:'bigv'|'cannon'|'noa', label, text (html), think (html)}], note? (html) }
 *   apcheck  { title?, sets:[{label, icon?, art?: 'flat'|'down', artLabel?, steps:[{t, d? (html)}], warn? (html)}] }   tick-off step lists in tabs.
 *
 * PUBLIC: window.LinesUI = { K, flushFig(mode), readFig(kind), oddFig(id) }   (static strips for questions)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('LinesUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  var K = 0.7356; // mmHg per cm of water
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function f1(n) { return n.toFixed(1); }
  function mapOf(s, d) { return Math.round((s + 2 * d) / 3); }
  function minus(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }
  function reduced() { return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('rm'); }
  function chips(list, cls, label) {
    return '<div class="ap-chips" role="group" aria-label="' + esc(label) + '">' + list.map(function (x, i) {
      return '<button type="button" class="chip-b ' + cls + '" data-i="' + i + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + esc(x.label) + '</button>';
    }).join('') + '</div>';
  }

  /* ------------------------------------------------------------ 1) setup picture */
  function setupSVG() {
    var s = '';
    // monitor
    s += '<rect class="ap-mon" x="8" y="12" width="150" height="92" rx="12"/><path class="ap-m-art" d="M18 66l8 0 5-30 5 14 4-3 9 19h7l5-30 5 14 4-3 9 19h7l5-30 5 14 4-3 9 19h7"/><text class="ap-m-t" x="18" y="93">ART</text><text class="ap-m-n" x="146" y="94" text-anchor="end">118/70</text>';
    s += '<path class="ap-cable" d="M306 192C346 214 344 128 240 124S190 60 160 60"/>';
    // pole + bag
    s += '<path class="ap-pole" d="M290 8V322M262 322h56"/><path class="ap-pole" d="M276 12h28"/>';
    s += '<rect class="ap-sleeve" x="256" y="20" width="68" height="88" rx="12"/><rect class="ap-bag" x="266" y="28" width="48" height="72" rx="8"/><rect class="ap-fluid" x="269" y="44" width="42" height="53" rx="6"/><text class="ap-t" x="290" y="76" text-anchor="middle">0.9%</text>';
    s += '<path class="ap-tube-c" d="M256 92C238 92 236 88 232 82"/><circle class="ap-gauge" cx="222" cy="66" r="19"/><path class="ap-needle" d="M222 66l9-9"/><text class="ap-s" x="222" y="80" text-anchor="middle">300</text>';
    s += '<path class="ap-line" d="M290 108V158"/>';
    // flush device (4), transducer (2), stopcock (3)
    s += '<rect class="ap-dev" x="279" y="152" width="22" height="20" rx="5"/><path class="ap-tail" d="M301 162h16"/>';
    s += '<rect class="ap-tr" x="266" y="174" width="48" height="32" rx="8"/><circle class="ap-dome" cx="290" cy="190" r="9"/>';
    s += '<path class="ap-line" d="M266 190h-14"/><circle class="ap-sc" cx="240" cy="190" r="11"/><path class="ap-sc-h" d="M240 190v-19M233 171h14"/>';
    // tubing, sampling port, arm
    s += '<path class="ap-arm" d="M196 262C160 254 120 258 92 262C70 264 56 256 40 258C28 260 14 266 12 276C12 286 24 288 38 288C30 296 34 304 44 302C64 300 84 306 104 306C140 306 170 312 196 314Z"/><path class="ap-sleeve2" d="M182 256h46v62h-46z"/>';
    s += '<path class="ap-line ap-red" d="M229 190C190 192 214 236 176 240S138 262 118 276"/>';
    s += '<g class="ap-port"><circle cx="190" cy="233" r="9"/><path d="M190 224v-12M185 212h10"/></g>';
    s += '<rect class="ap-dress" x="84" y="264" width="36" height="28" rx="7"/><path class="ap-cath" d="M118 276L88 280"/>';
    var P = [[1, 332, 30], [2, 326, 206], [3, 240, 160], [4, 268, 146], [5, 146, 238], [6, 166, 216], [7, 76, 256]];
    // pin order = data order: bag, transducer, stopcock, flush device, tubing, port, site
    s += P.map(function (p) { return '<g class="ap-pin" data-i="' + (p[0] - 1) + '"><circle class="ap-hit" cx="' + p[1] + '" cy="' + p[2] + '" r="19"/><circle class="ap-pc" cx="' + p[1] + '" cy="' + p[2] + '" r="12"/><text x="' + p[1] + '" y="' + (p[2] + 4.5) + '" text-anchor="middle">' + p[0] + '</text></g>'; }).join('');
    return '<svg class="ap-svg" viewBox="0 0 352 330" role="img" aria-label="Arterial line setup: a saline bag in a pressure sleeve at 300 mmHg, a flush device, transducer and stopcock on a pole, stiff tubing with a sampling port, a catheter in the wrist, and a cable to the monitor">' + s + '</svg>';
  }
  function Setup(host, data) {
    var D = data.apsetup, cur = 0;
    host.classList.add('ap');
    host.innerHTML = '<div class="card ap-two"><div>' + setupSVG() + '</div><div class="ap-side"><div class="ap-parts" role="group" aria-label="Parts">' + D.parts.map(function (p, i) {
      return '<button type="button" class="ap-part" data-i="' + i + '"><i>' + (i + 1) + '</i>' + esc(p.label) + '</button>';
    }).join('') + '</div><div class="ap-det" aria-live="polite"></div></div></div>';
    function show(i) {
      cur = i; var p = D.parts[i];
      pressed($$('.ap-part', host), function (b) { return +b.dataset.i === cur; });
      $$('.ap-pin', host).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === cur); });
      $('.ap-det', host).innerHTML = '<h3>' + (i + 1) + '. ' + esc(p.label) + '</h3><p>' + p.text + '</p><p class="ap-chk">' + icon('check') + '<span>' + p.check + '</span></p>';
    }
    $$('.ap-part, .ap-pin', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }

  /* ------------------------------------------------------------ patient, side view (3 px = 1 cm; hip = origin, head to the left) */
  function bodySVG(deg) {
    var legs = '<path class="ap-mat" d="M0 7H92"/><path class="ap-blan" d="M-14 2C-16 -34 0 -46 24 -42C50 -40 70 -34 96 -34V2Z"/>';
    var up = '<path class="ap-mat" d="M4 7H-262"/><rect class="ap-pillow" x="-256" y="-16" width="60" height="18" rx="9"/>' +
      '<path class="ap-skin" d="M-196 -14C-190 -20 -182 -24 -172 -26L-172 -46C-184 -44 -192 -46 -198 -44Z"/>' +
      '<circle class="ap-skin" cx="-222" cy="-38" r="27"/><path class="ap-hair" d="M-240 -18A27 27 0 0 1 -232 -63C-240 -50 -238 -34 -226 -13Z"/><path class="ap-face" d="M-226 -50h7M-206 -55q5 4 2 9"/>' +
      '<path class="ap-gown" d="M-182 0C-188 -30 -178 -54 -160 -58C-130 -66 -100 -62 -72 -54C-46 -48 -18 -50 6 -44V0Z"/>' +
      '<path class="ap-mid" d="M-184 -30H-60"/><path class="ap-ics" d="M-135 -62V0"/>' +
      '<g class="ap-heart"><path d="M-135 -22c-14 -8 -14 -20 -6 -20c4 0 6 3 6 6c0 -3 2 -6 6 -6c8 0 8 12 -6 20z"/></g><circle class="ap-axis" cx="-135" cy="-30" r="5"/>';
    return { legs: legs, up: '<g class="ap-up" transform="rotate(' + deg + ')">' + up + '</g>' };
  }
  function heartH(deg) { var r = deg * Math.PI / 180; return 45 * Math.sin(r) + 10 * Math.cos(r); } // cm above the mattress

  /* ------------------------------------------------------------ 2) leveling lab */
  function Level(host, data) {
    var D = data.aplevel, T = D.truth, tm = mapOf(T.sbp, T.dbp), hob = 1, h = 14, MAX = 62, X0 = 262, Y0 = 232;
    function y(cm) { return Y0 - 3 * cm; }
    var B = bodySVG(0);
    host.classList.add('ap');
    host.innerHTML = '<div class="card ap-two ap-lv"><div class="ap-stage"><svg class="ap-svg" viewBox="0 -18 352 280" role="img" aria-label="Side view of a patient in bed with a transducer on a pole. The dashed line shows heart level.">' +
      '<path class="ap-floor" d="M0 256H352"/><path class="ap-bed" d="M14 250H346"/>' +
      '<path class="ap-pole" d="M324 20V256"/><g transform="translate(' + X0 + ' ' + Y0 + ')">' + B.up + B.legs + '</g>' +
      '<path class="ap-hl"/><text class="ap-hlt">heart level</text><path class="ap-gap"/><text class="ap-gt" text-anchor="middle"></text>' +
      '<g class="ap-drag"><rect x="296" y="-26" width="56" height="52" fill="transparent"/><path class="ap-tl" d="M296 0H308"/><rect class="ap-tr" x="306" y="-14" width="36" height="28" rx="7"/><circle class="ap-dome" cx="324" cy="0" r="7"/><path class="ap-grip" d="M324 -22l-6 6h12zM324 22l-6 -6h12z"/></g></svg></div>' +
      '<div class="ap-side"><div class="ap-screen" aria-live="polite"><div class="ap-n art"><small>ART on screen</small><b class="l-bp"></b><span>MAP <b class="l-map"></b></span></div><div class="ap-n cvp"><small>CVP on screen</small><b class="l-cvp"></b></div></div>' +
      '<p class="ap-real">Real: <b>' + T.sbp + '/' + T.dbp + ', MAP ' + tm + ', CVP ' + T.cvp + '</b></p>' +
      '<label class="ap-lab" for="ap-lr"><span>Transducer height</span><b class="l-h"></b></label><div class="ap-rng"><button type="button" class="ap-pm" data-d="-1" aria-label="Lower 1 cm">−</button><input id="ap-lr" type="range" min="0" max="' + MAX + '" step="1"><button type="button" class="ap-pm" data-d="1" aria-label="Raise 1 cm">+</button></div>' +
      '<div class="ap-hob" role="group" aria-label="Head of bed">' + D.hob.map(function (d, i) { return '<button type="button" class="chip-b" data-i="' + i + '" aria-pressed="false">' + (i ? '' : 'Head ') + d + '°</button>'; }).join('') + '</div>' +
      '<button type="button" class="btn ap-lvl">' + icon('target') + 'Level it to the heart</button></div>' +
      '<div class="ap-verd" aria-live="polite"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var svg = $('svg', host), rg = $('#ap-lr', host), dg = $('.ap-drag', host);
    function paint() {
      var deg = D.hob[hob], hh = heartH(deg), cm = Math.round(hh - h), e = cm * K, r = deg * Math.PI / 180;
      $('.ap-up', host).setAttribute('transform', 'rotate(' + deg + ')');
      var hx = X0 + 3 * (-45 * Math.cos(r) + 10 * Math.sin(r)), hy = y(hh), ty = y(h);
      $('.ap-hl', host).setAttribute('d', 'M' + f1(hx) + ' ' + f1(hy) + 'H346');
      var lt = $('.ap-hlt', host); lt.setAttribute('x', 232); lt.setAttribute('y', f1(cm < 0 ? hy + 15 : hy - 6));
      dg.setAttribute('transform', 'translate(0 ' + f1(ty) + ')');
      var big = Math.abs(cm) >= 2;
      $('.ap-gap', host).setAttribute('d', big ? 'M300 ' + f1(hy) + 'V' + f1(ty) : '');
      var gt = $('.ap-gt', host); gt.textContent = big ? Math.abs(cm) + ' cm' : ''; gt.setAttribute('x', 278); gt.setAttribute('y', f1((hy + ty) / 2 + 5));
      svg.classList.toggle('good', !big);
      var sm = Math.round(tm + e), sv = Math.round(T.cvp + e);
      $('.l-bp', host).textContent = Math.round(T.sbp + e) + '/' + Math.round(T.dbp + e); $('.l-map', host).textContent = sm; $('.l-cvp', host).textContent = minus(sv);
      $('.l-h', host).textContent = !cm ? 'at heart level' : Math.abs(cm) + ' cm too ' + (cm > 0 ? 'low' : 'high');
      rg.value = h; rg.setAttribute('aria-valuetext', $('.l-h', host).textContent);
      pressed($$('.ap-hob button', host), function (b) { return +b.dataset.i === hob; });
      var v = $('.ap-verd', host), sev, x, n = Math.abs(Math.round(e));
      if (!cm) { sev = 'normal'; x = '<b>Level. Now you can trust it.</b> MAP ' + tm + ' is real and under the goal of ' + D.target + ': titrate the pressor per order.'; }
      else if (Math.abs(cm) === 1) { sev = 'normal'; x = '<b>Close: 1 cm changes it by less than 1 mmHg.</b> MAP is really about ' + tm + ', under the goal of ' + D.target + '.'; }
      else if (cm > 0) { sev = sm >= D.target ? 'critical' : 'moderate'; x = '<b>Too low = reads high, by ' + n + ' mmHg.</b> ' + (sm >= D.target ? 'MAP ' + sm + ' looks fine, so you leave the pressor alone or wean it. The real MAP is ' + tm + '.' : 'The MAP looks better than it is.'); }
      else { sev = 'severe'; x = '<b>Too high = reads low, by ' + n + ' mmHg.</b> MAP ' + sm + ' on screen, ' + tm + ' in the artery. You would push the pressor up too far.'; }
      v.setAttribute('style', sevVars(sev)); v.innerHTML = icon(sev === 'normal' ? 'check' : 'warn') + '<span>' + x + '</span>';
    }
    function set(n) { h = clamp(Math.round(n), 0, MAX); paint(); }
    rg.addEventListener('input', function () { set(+rg.value); });
    $$('.ap-pm', host).forEach(function (b) { b.addEventListener('click', function () { set(h + +b.dataset.d); }); });
    $$('.ap-hob button', host).forEach(function (b) { b.addEventListener('click', function () { hob = +b.dataset.i; paint(); }); });
    $('.ap-lvl', host).addEventListener('click', function () { set(heartH(D.hob[hob])); });
    var on = false;
    function at(e) { var r = svg.getBoundingClientRect(); set((Y0 + 18 - (e.clientY - r.top) / r.height * 280) / 3); }
    dg.addEventListener('pointerdown', function (e) { on = true; try { dg.setPointerCapture(e.pointerId); } catch (x) { /* synthetic pointer */ } e.preventDefault(); });
    dg.addEventListener('pointermove', function (e) { if (on) at(e); });
    ['pointerup', 'pointercancel'].forEach(function (n) { dg.addEventListener(n, function () { on = false; }); });
    paint();
  }

  /* ------------------------------------------------------------ arterial wave model (display shapes, not a simulation) */
  var SHAPE = {
    ok: [[0, 0], [.03, .08], [.1, .88], [.14, 1], [.22, .84], [.3, .56], [.335, .46], [.385, .55], [.46, .46], [.62, .27], [.8, .1], [1, 0]],
    over: [[0, 0], [.05, .08], [.2, .82], [.29, 1], [.42, .84], [.6, .5], [.8, .19], [1, 0]],
    under: [[0, 0], [.03, .1], [.085, .95], [.105, 1], [.15, .5], [.185, .68], [.23, .48], [.27, .56], [.33, .26], [.38, .44], [.43, .28], [.48, .35], [.55, .24], [.75, .08], [1, 0]]
  };
  function shape(k, p) {
    var a = SHAPE[k], i = 1; while (i < a.length - 1 && p > a[i][0]) i++;
    var q = a[i - 1], b = a[i], t = clamp((p - q[0]) / (b[0] - q[0]), 0, 1); t = t * t * (3 - 2 * t);
    return q[1] + (b[1] - q[1]) * t;
  }
  var RING = { ok: { p: .22, t: .09 }, under: { p: .14, t: .34 }, over: { p: 0, t: .38 } }, DUR = .9, TOP = 192; // flat top drawn at the edge of the scale
  // pressure at time t (1 beat per second); rel = time the flush valve is released (null = no flush)
  function press(k, sb, db, t, rel) {
    var ph = ((t % 1) + 1) % 1, base = db + (sb - db) * shape(k, ph);
    if (rel == null || t < rel - DUR || t > rel + 3) return base;
    if (t < rel) return TOP;
    var d = t - rel, R = RING[k], quiet = db + (sb - db) * .3 * Math.exp(-d / .45);
    var m = clamp((d - .4) / .2, 0, 1), b2 = quiet + (base - quiet) * m, amp = TOP - (db + (sb - db) * .3);
    return clamp(b2 + amp * Math.exp(-d / R.t) * (R.p ? Math.cos(2 * Math.PI * d / R.p) : 1), 24, TOP);
  }
  var W = 352, H = 150, WIN = 4.4;
  function wy(v) { return H - 8 - v / 200 * (H - 16); }
  function wavePath(k, sb, db, t0, rel) {
    var d = '', i; for (i = 0; i <= 352; i++) d += (i ? 'L' : 'M') + i + ' ' + f1(wy(press(k, sb, db, t0 + i / W * WIN, rel)));
    return d;
  }
  function bounces(k, sb, db, t0, rel) {
    var R = RING[k]; if (!R.p) return '';
    var n = k === 'ok' ? 2 : 5, s = '', i; // under: the first 5 are marked, more follow
    for (i = 1; i <= n; i++) { var t = rel + R.p / 2 * i, x = (t - t0) / WIN * W, yy = wy(press(k, sb, db, t, rel)); s += '<g class="ap-bn"><text x="' + f1(x) + '" y="' + f1(yy + (i % 2 ? 15 : -7)) + '" text-anchor="middle">' + i + '</text></g>'; }
    return s;
  }
  function grid() { return '<path class="ap-gr" d="M0 ' + wy(50) + 'H352M0 ' + wy(100) + 'H352M0 ' + wy(150) + 'H352"/><text class="ap-ax" x="3" y="' + (wy(50) - 3) + '">50</text><text class="ap-ax" x="3" y="' + (wy(100) - 3) + '">100</text><text class="ap-ax" x="3" y="' + (wy(150) - 3) + '">150</text>'; }
  var NUM = { ok: [120, 70], over: [104, 78], under: [142, 59] }, ALT = { ok: 'the flat top drops straight down, with one or two small bounces, then a clear beat with a notch', over: 'the flat top slides down slowly with no bounce, then a rounded beat with no notch', under: 'the flat top drops and the line bounces many times, then a tall narrow spiky beat' };
  function flushFig(k) {
    var n = NUM[k];
    return '<svg class="ap-strip ap-fig" viewBox="0 0 352 150" role="img" aria-label="Arterial strip during a fast flush: ' + ALT[k] + '"><rect class="ap-bgd" width="352" height="150" rx="10"/>' + grid() + '<path class="ap-w-art" d="' + wavePath(k, n[0], n[1], 0, 2.4) + '"/><text class="ap-fl" x="' + f1((2.4 - DUR / 2) / WIN * W) + '" y="30" text-anchor="middle">flush</text></svg>';
  }

  /* ------------------------------------------------------------ 3) waveform lab */
  function Wave(host, data) {
    var D = data.apwave, m = 0, part = -1, t = 0, rel = null, frozen = false, vis = false, raf = 0, last = 0;
    host.classList.add('ap');
    host.innerHTML = '<div class="card ap-wv"><div class="ap-tabs" role="group" aria-label="Line quality">' + D.modes.map(function (x, i) { return '<button type="button" class="ap-tab" data-i="' + i + '" style="' + sevVars(x.sev) + '" aria-pressed="false">' + esc(x.label) + '</button>'; }).join('') + '</div>' +
      '<svg class="ap-strip" viewBox="0 0 352 150" role="img" aria-label="Moving arterial pressure strip"><rect class="ap-bgd" width="352" height="150" rx="10"/>' + grid() + '<path class="ap-w-art"/><g class="ap-mk"></g></svg>' +
      '<div class="ap-btns"><button type="button" class="btn ap-flush">' + icon('zap') + 'Fast flush</button><button type="button" class="btn btn-ghost ap-run">' + icon('play') + 'Run</button></div>' +
      '<div class="ap-cmp"><div class="art"><small>Monitor</small><b class="w-bp"></b></div><div class="map"><small>MAP</small><b class="w-map"></b></div><div class="cuff"><small>Cuff</small><b>' + D.cuff.sbp + '/' + D.cuff.dbp + '</b><em>MAP ' + mapOf(D.cuff.sbp, D.cuff.dbp) + '</em></div></div>' +
      '<div class="ap-wt" aria-live="polite"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var pth = $('.ap-w-art', host), mk = $('.ap-mk', host), run = $('.ap-run', host);
    function draw() { var M = D.modes[m]; pth.setAttribute('d', wavePath(M.id, M.sbp, M.dbp, t - WIN, rel)); }
    function text(tested) {
      var M = D.modes[m];
      $('.ap-wt', host).innerHTML = '<div class="ap-verd" style="' + sevVars(M.sev) + '">' + icon(M.id === 'ok' ? 'check' : 'warn') + '<span>' + (tested ? M.count : M.say) + '</span></div>' +
        (M.id === 'ok' ? '<p class="ap-q">Tap a part of the beat</p>' + chips(D.parts, 'ap-pt', 'Parts of the beat') + '<p class="ap-ptx"></p>' :
          '<div class="ap-cf"><div><h4>' + icon('search') + 'Look for</h4><ul>' + M.causes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div><h4>' + icon('check') + 'Fix</h4><ul>' + M.fixes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>');
      $$('.ap-pt', host).forEach(function (b) { b.addEventListener('click', function () { showPart(+b.dataset.i); }); });
    }
    function freeze(on) { frozen = on; run.disabled = !on; if (on) { cancelAnimationFrame(raf); raf = 0; } else { mk.innerHTML = ''; kick(); } }
    function showPart(i) {
      var P = D.parts[i], M = D.modes[m], at = { up: .06, peak: .14, notch: .335, low: 0 }[P.id], s = '', b;
      part = i; rel = null; t = Math.ceil(t) + .3; draw(); freeze(true);
      for (b = Math.ceil(t - WIN - at); b + at < t; b++) { var x = (b + at - t + WIN) / WIN * W; if (x > 6 && x < 346) s += '<circle cx="' + f1(x) + '" cy="' + f1(wy(press(M.id, M.sbp, M.dbp, b + at, null))) + '" r="6.5"/>'; }
      mk.innerHTML = s;
      pressed($$('.ap-pt', host), function (q) { return +q.dataset.i === part; });
      $('.ap-ptx', host).innerHTML = P.text;
    }
    function flush() {
      rel = Math.ceil(t + .2) + .4 + 1; mk.innerHTML = ''; frozen = false; run.disabled = true; text(false);
      $('.ap-flush', host).disabled = true;
      if (reduced()) finish(); else kick();
    }
    function finish() {
      var M = D.modes[m]; t = rel + 1.7; draw(); freeze(true);
      mk.innerHTML = bounces(M.id, M.sbp, M.dbp, t - WIN, rel) + '<text class="ap-fl" x="' + f1((WIN - 1.7 - DUR / 2) / WIN * W) + '" y="30" text-anchor="middle">flush</text>';
      $('.ap-flush', host).disabled = false; text(true);
    }
    function tick(now) {
      raf = 0; if (!vis || frozen) return;
      var dt = Math.min(.05, (now - last) / 1000 || 0); last = now; t += dt;
      if ($('.ap-flush', host).disabled && t >= rel + 1.7) { finish(); return; }
      draw(); raf = requestAnimationFrame(tick);
    }
    function kick() { if (!raf && vis && !frozen && !reduced()) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    function mode(i) {
      var M = D.modes[i]; m = i; rel = null; $('.ap-flush', host).disabled = false;
      pressed($$('.ap-tab', host), function (b) { return +b.dataset.i === m; });
      $('.w-bp', host).textContent = M.sbp + '/' + M.dbp; $('.w-map', host).textContent = mapOf(M.sbp, M.dbp);
      text(false); draw(); freeze(false);
    }
    $$('.ap-tab', host).forEach(function (b) { b.addEventListener('click', function () { mode(+b.dataset.i); }); });
    $('.ap-flush', host).addEventListener('click', flush);
    run.addEventListener('click', function () { mode(m); });
    t = 10.3; mode(0);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[en.length - 1].isIntersecting; kick(); }).observe($('.ap-strip', host)); else { vis = true; kick(); }
  }

  /* ------------------------------------------------------------ 4) breathing swing: PPV and pulsus */
  function swingSVG(mode, a, b) { // ppv: a/b = max/min pulse pressure; pulsus: a/b = SBP out / SBP in
    var n = 10, bw = 352 / n, d = '', i, j, s = '', hi = null, lo = null;
    for (i = 0; i < n; i++) {
      var ph = (i % 5) / 5, w = (1 + Math.cos(2 * Math.PI * ph)) / 2, sb, db; // i%5 = 0 is the biggest beat, 2 the smallest
      w = [1, .55, 0, .3, .8][i % 5];
      if (mode === 'ppv') { db = 58 + 2 * w; sb = db + b + (a - b) * w; } else { db = 62; sb = b + (a - b) * w; }
      if (i === 5) hi = [i, sb, db]; if (i === 7) lo = [i, sb, db];
      for (j = 0; j < 24; j++) d += (d ? 'L' : 'M') + f1((i + j / 24) * bw) + ' ' + f1(sy(db + (sb - db) * shape('ok', j / 24)));
    }
    function sy(v) { return 142 - (v - 45) / 95 * 126; }
    [[hi, 'hi'], [lo, 'lo']].forEach(function (q) { var x = (q[0][0] + .14) * bw; s += mode === 'ppv' ? '<path class="ap-br" d="M' + f1(x) + ' ' + f1(sy(q[0][1])) + 'V' + f1(sy(q[0][2])) + '"/>' : '<path class="ap-br" d="M' + f1(x - 14) + ' ' + f1(sy(q[0][1])) + 'h28"/>'; s += '<text class="ap-bl" x="' + f1(x) + '" y="' + f1(sy(q[0][1]) - 6) + '" text-anchor="middle">' + (q[1] === 'hi' ? a : b) + '</text>'; });
    var inn = mode === 'ppv' ? [0, 5] : [2, 7];
    s = inn.map(function (k) { return '<rect class="ap-in" x="' + f1((k - .35) * bw) + '" y="0" width="' + f1(bw * 1.7) + '" height="150"/>'; }).join('') + '<path class="ap-w-art" d="' + d + '"/>' + s + inn.map(function (k) { return '<text class="ap-ax" x="' + f1(Math.max(4, (k - .3) * bw)) + '" y="146">breath in</text>'; }).join('');
    return '<svg class="ap-strip" viewBox="0 0 352 150" role="img" aria-label="Arterial strip that swings with breathing: ' + (mode === 'ppv' ? 'largest pulse pressure ' + a + ', smallest ' + b : 'systolic ' + a + ' breathing out, ' + b + ' breathing in') + '"><rect class="ap-bgd" width="352" height="150" rx="10"/>' + s + '</svg>';
  }
  function Swing(host, data) {
    var D = data.apswing, tab = 0, pr = 0, ck = D.ppv.checks.map(function () { return true; });
    host.classList.add('ap');
    host.innerHTML = '<div class="card"><div class="ap-tabs" role="group" aria-label="Breathing swing">' + ['Ventilator: PPV', 'Own breaths: pulsus'].map(function (x, i) { return '<button type="button" class="ap-tab" data-i="' + i + '" style="' + sevVars('info') + '" aria-pressed="false">' + x + '</button>'; }).join('') + '</div><div class="sw-b"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function paint(foc) {
      var b = $('.sw-b', host);
      pressed($$('.ap-tab', host), function (x) { return +x.dataset.i === tab; });
      if (tab) { b.innerHTML = swingSVG('pulsus', D.pulsus.exp, D.pulsus.insp) + '<div class="ap-verd" style="' + sevVars('severe') + '">' + icon('warn') + '<span>' + D.pulsus.text + '</span></div>'; return; }
      var P = D.ppv.presets[pr], v = Math.round((P.max - P.min) / ((P.max + P.min) / 2) * 100), all = ck.every(Boolean), T = D.ppv.texts;
      var z = !all ? ['info', T.no] : v < D.ppv.low ? ['normal', T.ok] : v <= D.ppv.high ? ['mild', T.gray] : ['severe', T.high];
      b.innerHTML = swingSVG('ppv', P.max, P.min) + chips(D.ppv.presets, 'sw-p', 'Swing size') + '<p class="ap-calc">(' + P.max + ' − ' + P.min + ') ÷ ' + ((P.max + P.min) / 2) + ' = <b' + (all ? '' : ' class="off"') + '>PPV ' + v + '%</b></p>' +
        '<p class="ap-q">Only valid when all are true (tap to switch off)</p><div class="ap-cks">' + D.ppv.checks.map(function (c, i) { return '<button type="button" class="ap-ck" data-i="' + i + '" aria-pressed="' + ck[i] + '">' + icon(ck[i] ? 'check' : 'x') + esc(c) + '</button>'; }).join('') + '</div>' +
        '<div class="ap-verd" aria-live="polite" style="' + sevVars(z[0]) + '">' + icon(all ? 'info' : 'x') + '<span>' + z[1] + '</span></div>';
      pressed($$('.sw-p', host), function (x) { return +x.dataset.i === pr; });
      $$('.sw-p', host).forEach(function (x) { x.addEventListener('click', function () { pr = +x.dataset.i; paint('.sw-p[data-i="' + pr + '"]'); }); });
      $$('.ap-ck', host).forEach(function (x) { x.addEventListener('click', function () { var i = +x.dataset.i; ck[i] = !ck[i]; paint('.ap-ck[data-i="' + i + '"]'); }); });
      if (foc) $(foc, host).focus({ preventScroll: true });
    }
    $$('.ap-tab', host).forEach(function (b) { b.addEventListener('click', function () { tab = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) CVP strips */
  function gs(t, c, w) { var z = (t - c) / w; return Math.exp(-z * z); }
  function ecgAt(t, R, Ps, fib) {
    var v = 0;
    R.forEach(function (r) { v += -.12 * gs(t, r - .03, .012) + 1 * gs(t, r, .016) - .22 * gs(t, r + .03, .014) + .24 * gs(t, r + .29, .055); });
    Ps.forEach(function (p) { v += .15 * gs(t, p, .035); });
    if (fib) v += .04 * Math.sin(t * 41) + .035 * Math.sin(t * 57 + 1);
    return v;
  }
  function cvpAt(t, R, Ps, o) {
    var v = o.base == null ? 4 : o.base;
    R.forEach(function (r) {
      if (o.bigv) v += 9 * gs(t, r + .3, .15) - 1.6 * gs(t, r + .54, .06);
      else v += 1.1 * gs(t, r + .07, .03) - 1.8 * gs(t, r + .2, .07) + 2.2 * gs(t, r + .42, .075) - 1.1 * gs(t, r + .56, .05);
    });
    Ps.forEach(function (p) {
      var hit = R.some(function (r) { return p + .09 > r - .02 && p + .09 < r + .34; });
      v += (hit && o.cannon ? 10 : 2.6) * gs(t, p + .09, hit && o.cannon ? .055 : .045);
    });
    return v;
  }
  function reg(n, per, first) { var a = [], i; for (i = -1; i < n; i++) a.push(first + i * per); return a; }
  function strip2(o) { // o: win, R, Ps, fib, max (top of CVP scale), min, opts for cvpAt, resp(t), over (html), alt, h
    var d1 = '', d2 = '', i, n = 528, top = 62, hh = o.h || 178, mn = o.min || 0;
    function yy(v) { return hh - 14 - (v - mn) / (o.max - mn) * (hh - 14 - top - 8); }
    for (i = 0; i <= n; i++) { var t = i / n * o.win, x = f1(i / n * 352); d1 += (i ? 'L' : 'M') + x + ' ' + f1(48 - 36 * ecgAt(t, o.R, o.Ps, o.fib)); d2 += (i ? 'L' : 'M') + x + ' ' + f1(yy(cvpAt(t, o.R, o.Ps, o) + (o.resp ? o.resp(t) : 0))); }
    var ov = o.over ? o.over(function (t) { return t / o.win * 352; }, yy, function (t) { return cvpAt(t, o.R, o.Ps, o) + (o.resp ? o.resp(t) : 0); }, hh) : ['', ''];
    return '<svg class="ap-strip ' + (o.cls || '') + '" viewBox="0 0 352 ' + hh + '" role="img" aria-label="' + esc(o.alt) + '"><rect class="ap-bgd" width="352" height="' + hh + '" rx="10"/>' + ov[0] + '<path class="ap-w-ecg" d="' + d1 + '"/><path class="ap-w-cvp" d="' + d2 + '"/><text class="ap-ax ap-lg" x="6" y="14">ECG</text><text class="ap-ax ap-lb" x="6" y="' + (top + 8) + '">CVP</text>' + ov[1] + '</svg>';
  }
  var AT = { a: -.07, c: .07, v: .42 }, SEE = { a: [-.2, -.02], c: [-.02, .13], v: [.3, .54] };
  function wavesFig(sel) {
    var R = reg(3, .95, .5), Ps = R.map(function (r) { return r - .16; });
    return strip2({ win: 2.1, R: R, Ps: Ps, max: 9, alt: 'ECG above a CVP wave. a follows the P wave, c sits at the QRS, v comes after the T wave.', over: function (X, Y, V, h) {
      var a = '', b = '';
      R.forEach(function (r) {
        if (sel) a += '<rect class="ap-hi" x="' + f1(X(r + SEE[sel][0])) + '" y="4" width="' + f1(X(SEE[sel][1] - SEE[sel][0])) + '" height="' + (h - 8) + '" rx="5"/>';
        ['a', 'c', 'v'].forEach(function (k) { var x = X(r + AT[k]); if (x > 8 && x < 345) b += '<text class="ap-lt' + (sel === k ? ' on' : '') + '" x="' + f1(x + (k === 'c' ? 5 : 0)) + '" y="' + f1(Y(V(r + AT[k])) - 7) + '" text-anchor="middle">' + k + '</text>'; });
      });
      return [a, b];
    } });
  }
  // breathing strips: breath-in runs from 2.6 to 4.0 s and again 4.8 s later
  function resp(kind) { return function (t) { var q = ((t - 2.6) % 4.8 + 4.8) % 4.8; var s = q < 1.5 ? Math.sin(Math.PI * q / 1.5) : 0; return (kind === 'own' ? -6 : 7) * Math.pow(s, .8); }; }
  var SPOT = { '1': 3.35, '2': 2.36, '3': 7.75 };
  function breathFig(kind, opt) { // numbered points 1, 2, 3; opt.sel = chosen point
    var R = reg(10, .85, .4), Ps = R.map(function (r) { return r - .16; });
    return strip2({ win: 8.4, R: R, Ps: Ps, base: kind === 'own' ? 5.2 : 7.2, min: -4, max: 20, resp: resp(kind), h: 196, cls: opt.cls,
      alt: 'CVP over two breaths, ' + (kind === 'own' ? 'patient breathing alone: the line dips with each breath in' : 'patient on a ventilator: the line rises with each breath in') + '. Points 1 and 3 are during breath in, 2 is just before a breath in.',
      over: function (X, Y, V) {
        var a = [2.6, 7.4].map(function (t) { return '<rect class="ap-in" x="' + f1(X(t)) + '" y="58" width="' + f1(X(1.5)) + '" height="138"/>' + (X(t) + 60 < 352 ? '<text class="ap-ax" x="' + f1(X(t) + 3) + '" y="191">breath in</text>' : ''); }).join('');
        var b = ['1', '2', '3'].map(function (L) {
          var t = SPOT[L], x = X(t), yy = kind === 'own' ? 80 : 168;
          return '<g class="ap-pin ap-pinr' + (opt.sel === L ? ' on' : '') + '" data-l="' + L + '"><path class="ap-ld" d="M' + f1(x) + ' ' + (kind === 'own' ? yy + 12 : yy - 12) + 'V' + f1(Y(V(t)) + (kind === 'own' ? -4 : 4)) + '"/><circle class="ap-hit" cx="' + f1(x) + '" cy="' + yy + '" r="20"/><circle class="ap-pc" cx="' + f1(x) + '" cy="' + yy + '" r="12"/><text x="' + f1(x) + '" y="' + (yy + 4.5) + '" text-anchor="middle">' + L + '</text></g>';
        }).join('');
        return [a, b];
      } });
  }
  function oddFig(id) {
    if (id === 'bigv') { var R = reg(4, .85, .5); return strip2({ win: 2.6, R: R, Ps: R.map(function (r) { return r - .16; }), bigv: true, base: 6, max: 19, cls: 'ap-fig', alt: 'CVP with one very tall broad wave in every beat, right after each QRS', over: lab(R, .3, 'v') }); }
    if (id === 'noa') { var q = [-.4, .45, 1.05, 2.05, 2.75]; return strip2({ win: 2.9, R: q, Ps: [], fib: true, max: 9, cls: 'ap-fig', alt: 'Irregular ECG without P waves; the CVP has c and v waves but no a wave', over: function (X, Y, V) { return ['', q.slice(1, 4).map(function (r, i) { return '<text class="ap-lt" x="' + f1(X(r + .43)) + '" y="' + f1(Y(V(r + .43)) - 7) + '" text-anchor="middle">v</text>' + (i === 1 ? '' : '<text class="ap-lt no" x="' + f1(X(r - .1)) + '" y="' + f1(Y(V(r - .1)) - 9) + '" text-anchor="middle">no a</text>'); }).join('')]; } }); }
    var Rb = [-1.1, .5, 2.1, 3.7, 5.3], Pb = [], p; for (p = .1; p < 5.6; p += .72) Pb.push(p);
    return strip2({ win: 5.4, R: Rb, Ps: Pb, cannon: true, max: 18, cls: 'ap-fig', alt: 'P waves and QRS run separately; the CVP has occasional very tall narrow waves when a P wave lands on a QRS or T wave', over: function (X, Y, V) {
      return ['', Pb.filter(function (x) { return Rb.some(function (r) { return x + .09 > r - .02 && x + .09 < r + .34; }); }).map(function (x) { return '<text class="ap-lt on" x="' + f1(clamp(X(x + .09), 12, 340)) + '" y="' + f1(Y(V(x + .09)) - 6) + '" text-anchor="middle">a!</text>'; }).join('')];
    } });
    function lab(R, off, s) { return function (X, Y, V) { return ['', R.map(function (r) { var x = X(r + off); return x > 8 && x < 344 ? '<text class="ap-lt on" x="' + f1(x) + '" y="' + f1(Y(V(r + off)) - 6) + '" text-anchor="middle">' + s + '</text>' : ''; }).join('')]; }; }
  }
  function Cvp(host, data) {
    var D = data.apcvp, tab = 0, w = 0, kind = 'own', sel = '', od = 0, TB = ['The 3 waves', 'When to read', 'Odd waves'];
    host.classList.add('ap');
    host.innerHTML = '<div class="card"><div class="ap-tabs" role="group" aria-label="CVP">' + TB.map(function (x, i) { return '<button type="button" class="ap-tab" data-i="' + i + '" style="' + sevVars('info') + '" aria-pressed="false">' + x + '</button>'; }).join('') + '</div><div class="cv-b"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var b = $('.cv-b', host);
    function paint(foc) {
      pressed($$('.ap-tab', host), function (x) { return +x.dataset.i === tab; });
      if (tab === 0) {
        var x = D.waves[w];
        b.innerHTML = wavesFig(x.id) + '<div class="ap-abc" role="group" aria-label="Waves">' + D.waves.map(function (q, i) { return '<button type="button" class="ap-abcb" data-i="' + i + '" aria-pressed="' + (i === w) + '"><b>' + q.id + '</b><span>' + esc(q.label) + '</span><small>' + esc(q.ecg) + '</small></button>'; }).join('') + '</div><p class="ap-ptx" aria-live="polite">' + x.text + '</p>';
        $$('.ap-abcb', b).forEach(function (q) { q.addEventListener('click', function () { w = +q.dataset.i; paint('.ap-abcb[data-i="' + w + '"]'); }); });
      } else if (tab === 1) {
        var r = D.read[kind];
        b.innerHTML = '<div class="ap-chips" role="group" aria-label="Breathing">' + [['own', 'Own breaths'], ['vent', 'Ventilator breaths']].map(function (q) { return '<button type="button" class="chip-b rd-k" data-k="' + q[0] + '" aria-pressed="' + (q[0] === kind) + '">' + q[1] + '</button>'; }).join('') + '</div>' + breathFig(kind, { sel: sel }) +
          '<p class="ap-q">Where do you read the CVP?</p><div class="ap-chips ap-abc3" role="group" aria-label="Point">' + ['1', '2', '3'].map(function (L) { return '<button type="button" class="chip-b rd-l" data-l="' + L + '" aria-pressed="' + (L === sel) + '">' + L + '</button>'; }).join('') + '</div>' +
          '<div class="rd-f" aria-live="polite">' + (sel ? '<div class="ap-verd" style="' + sevVars(sel === '2' ? 'normal' : 'severe') + '">' + icon(sel === '2' ? 'check' : 'x') + '<span>' + (sel === '2' ? r.right : r.wrong) + '</span></div>' : '') + '</div>';
        $$('.rd-k', b).forEach(function (q) { q.addEventListener('click', function () { kind = q.dataset.k; sel = ''; paint('.rd-k[data-k="' + kind + '"]'); }); });
        $$('.rd-l, .ap-pinr', b).forEach(function (q) { q.addEventListener('click', function () { sel = q.dataset.l; paint('.rd-l[data-l="' + sel + '"]'); }); });
      } else {
        var o = D.odd[od];
        b.innerHTML = chips(D.odd, 'od-b', 'Odd waves') + oddFig(o.id) + '<p class="ap-ptx" aria-live="polite">' + o.text + '</p><p class="ap-chk">' + icon('search') + '<span>' + o.think + '</span></p>';
        pressed($$('.od-b', b), function (q) { return +q.dataset.i === od; });
        $$('.od-b', b).forEach(function (q) { q.addEventListener('click', function () { od = +q.dataset.i; paint('.od-b[data-i="' + od + '"]'); }); });
      }
      if (foc) $(foc, b).focus({ preventScroll: true });
    }
    $$('.ap-tabs .ap-tab', host).forEach(function (q) { q.addEventListener('click', function () { tab = +q.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 6) tick-off step lists */
  function posSVG(k, label) {
    var B = bodySVG(0), rot = k === 'down' ? -9 : 0, dy = k === 'down' ? 84 : 92;
    return '<figure class="ap-pos"><svg viewBox="0 0 368 ' + (k === 'down' ? 150 : 112) + '" aria-hidden="true"><g transform="translate(266 ' + dy + ') rotate(' + rot + ')">' + B.up + B.legs + '</g></svg><figcaption>' + esc(label || '') + '</figcaption></figure>';
  }
  function Check(host, data) {
    var D = data.apcheck, cur = 0, done = D.sets.map(function (s) { return s.steps.map(function () { return false; }); });
    host.classList.add('ap');
    host.innerHTML = '<div class="card">' + (D.title ? '<h3 class="ck-h">' + esc(D.title) + '</h3>' : '') + (D.sets.length > 1 ? '<div class="ap-tabs" role="group" aria-label="Choose">' + D.sets.map(function (x, i) { return '<button type="button" class="ap-tab" data-i="' + i + '" style="' + sevVars('info') + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + esc(x.label) + '</button>'; }).join('') + '</div>' : '') + '<div class="ck-b"></div></div>';
    function count() { var n = done[cur].filter(Boolean).length, t = done[cur].length; $('.ck-n', host).innerHTML = n === t ? icon('check') + ' All ' + t + ' done' : n + ' of ' + t + ' done · tap to tick off'; }
    function paint() {
      var s = D.sets[cur];
      pressed($$('.ap-tab', host), function (b) { return +b.dataset.i === cur; });
      $('.ck-b', host).innerHTML = (s.art ? posSVG(s.art, s.artLabel) : '') + '<ol class="ck-l">' + s.steps.map(function (x, i) {
        return '<li><button type="button" class="ck" data-i="' + i + '" aria-pressed="' + done[cur][i] + '"><i>' + (i + 1) + '</i><span><b>' + esc(x.t) + '</b>' + (x.d ? '<small>' + x.d + '</small>' : '') + '</span>' + icon('check') + '</button></li>';
      }).join('') + '</ol><p class="ck-n" aria-live="polite"></p>' + (s.warn ? '<p class="warnline">' + icon('warn') + '<span>' + s.warn + '</span></p>' : '');
      count();
      $$('.ck', host).forEach(function (b) { b.addEventListener('click', function () { var i = +b.dataset.i; done[cur][i] = !done[cur][i]; b.setAttribute('aria-pressed', done[cur][i]); count(); }); });
    }
    $$('.ap-tab', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  S.register('apsetup', Setup, 'apsetup');
  S.register('aplevel', Level, 'aplevel');
  S.register('apwave', Wave, 'apwave');
  S.register('apswing', Swing, 'apswing');
  S.register('apcvp', Cvp, 'apcvp');
  S.register('apcheck', Check, 'apcheck');
  window.LinesUI = { K: K, flushFig: flushFig, readFig: function (kind) { return breathFig(kind, { cls: 'ap-fig' }); }, oddFig: oddFig };
})();
