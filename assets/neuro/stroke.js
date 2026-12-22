/*!
 * StrokeUI: add-on components for ShockUI (assets/shock/shock.js), made for modules/neurological/stroke.html.
 * Pure vanilla JS, offline. Load after shock.js (cardio.js, lesson.js), before the page data file; css: stroke.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   sxbrain  { tabs:[{id, label, icon, legend:[[color, text]], items:[{id, label, title, sub, pts:[html], c:{brain3d case}, flat:{side, clot?, terr?, an?, bleed?}}]}], note? (html) }
 *            the 3D brain (assets/cardio/brain3d.js, needs the "three" import map); a flat drawing shows until it starts, or stays without WebGL
 *   sxclock  { max, start?, stops:[{at, label, icon, sev, goal (html), do:[html]}], note? }       slide the minutes since the door
 *   sxgive   { times:[{id, label, sub, kind, text (html)}], items:[{id, label, kind:'stop'|'ask'|'fix'|'ok', text (html)}], note? }    can I give it?
 *   sxdose   { start, note? }                              tenecteplase weight band and alteplase split, by weight
 *   sxbp     { start, items:[{id, label, icon, goal, at, bands:[{to, sev, head, text (html)}]}], note? }     top number slider against the rule of each situation
 *   sxwatch  { segs:[{every, n, to (hour)}], limit, rows:[{from, to, icon, text (html)}], note? }    the 24 hours after a clot-busting drug
 *   sxdays   { max, start, lanes:[{label, from, to, color}], stops:[{from, to, sev, head, rows:[[icon, html]]}], note? }    days after an aneurysm bleed
 *   sxscore  { items:[{label, opts:[{label, n}]}], read:[text by total], note? }    ICH score
 *
 * PUBLIC: window.StrokeUI = { tnk(kg), alt(kg), freq(D, h), foldRefs(), brain() }
 */
(function () {
  'use strict';
  var S = window.ShockUI; if (!S) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon, reg = S.register;
  U.addIcons({
    sxsyr: '<path d="m18 2 4 4M17 7l3-3M19 9l-8.7 8.7a2 2 0 0 1-2.8 0l-.2-.2a2 2 0 0 1 0-2.8L16 4M5 19l-3 3"/>',
    sxan: '<path d="M2 17h7c2 0 2-2 1-4a4.5 4.5 0 1 1 5 0c-1 2-1 4 1 4h6"/>',
    sxstent: '<path d="M2 8h20M2 16h20M5 8l4 8 4-8 4 8 3-8"/>',
    sxtalk: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.6-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/>',
    sxleg: '<path d="M9 2v9l-2 9h11v-3l-6-1 1-5V2"/>',
    sxban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>'
  });
  function press(l, f) { l.forEach(function (b) { b.setAttribute('aria-pressed', f(b) ? 'true' : 'false'); }); }
  function on(host, sel, f, ev) { $$(sel, host).forEach(function (b) { b.addEventListener(ev || 'click', function () { f(b); }); }); }
  function note(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function range(o) { return '<div class="sx-rng"><button type="button" class="sx-pm" data-d="-' + o.step + '" aria-label="' + esc(o.less) + '">−</button><input type="range" class="rng-neu" min="' + o.min + '" max="' + o.max + '" step="' + (o.fine || o.step) + '" value="' + o.value + '" aria-label="' + esc(o.label) + '"><button type="button" class="sx-pm" data-d="' + o.step + '" aria-label="' + esc(o.more) + '">+</button></div>'; }
  function bindRange(host, f) { var r = $('.sx-rng input', host); r.addEventListener('input', function () { f(+r.value); }); on(host, '.sx-pm', function (b) { r.value = +r.value + +b.dataset.d; f(+r.value); }); return r; }
  function verdict(sev, head, text) { return '<div class="sx-v" style="' + sevVars(sev) + '">' + icon({ normal: 'check', info: 'info', critical: 'warn' }[sev] || 'warn') + '<div><b>' + head + '</b>' + (text ? ' <span>' + text + '</span>' : '') + '</div></div>'; }

  /* ------------------------------------------------------------ 1) sxbrain */
  // flat drawing seen from below, like the 3D base view: the patient's right side is on the left of the picture
  function flat(f, blood) {
    var s = f.side === 'l' ? 360 : 0, X = function (x) { return s ? 360 - x : x; };
    function half(m) {
      var g = '<g' + (m ? ' transform="translate(360 0) scale(-1 1)"' : '') + '>', hit = (f.side === 'l') === !!m, T = hit && f.terr;
      g += '<path class="fb-h" d="M178 20C122 8 66 48 50 108c-12 46-8 96 14 130 22 30 70 52 114 54z"/>';
      if (T === 'mca') g += '<path class="fb-t" d="M140 40C92 46 62 78 50 110c-12 44-8 92 12 124 12 8 30-2 40-20 14-26 34-60 38-94 2-26 8-52 0-80z"/>';
      if (T === 'aca') g += '<path class="fb-t" d="M178 20c-16-3-32 0-42 8 4 30 14 56 24 84l18-4z"/>';
      if (T === 'pca') g += '<path class="fb-t" d="M66 240c22 30 66 50 112 52v-40c-30-6-44-26-50-52-20 6-44 24-62 40z"/>';
      return g + '</g>';
    }
    function cb(m) { return '<ellipse class="fb-c' + (f.terr === 'basilar' ? ' fb-t' : '') + '" cx="' + (m ? 226 : 134) + '" cy="240" rx="46" ry="34"/>'; }
    function art(m) { return '<g class="fb-a"' + (m ? ' transform="translate(360 0) scale(-1 1)"' : '') + '><path d="M158 120C140 108 118 110 100 114M100 114C82 104 66 96 58 84M100 114C84 122 68 134 58 150"/><path d="M158 120C160 108 168 104 172 96 174 78 174 56 172 36"/><path d="M158 120C158 134 164 144 168 156"/><path d="M180 158C160 154 146 166 132 188 126 206 132 232 146 262"/><path d="M180 170C162 174 146 186 132 208"/><path d="M168 262C170 240 174 226 180 212"/><circle cx="158" cy="120" r="6"/></g>'; }
    var CL = { mca: [128, 111], aca: [173, 70], pca: [142, 172], basilar: [180, 172] }, AN = { acomm: [180, 88], pcomm: [150, 132], mca: [97, 104], basilar: [180, 147] }, BL = { putamen: [122, 134, 19], thalamus: [160, 150, 15], pons: [180, 190, 14], cerebellar: [134, 240, 19], lobar: [96, 206, 22] }, o = '', q;
    if (f.clot) { q = CL[f.clot]; o += '<circle class="fb-k" cx="' + X(q[0]) + '" cy="' + q[1] + '" r="9"/>'; }
    if (f.an) { q = AN[f.an]; if (blood) o += '<path class="fb-s" d="M180 78c34 0 60 20 60 46s-24 52-60 52-60-26-60-52 26-46 60-46z"/>'; o += '<circle class="fb-n" cx="' + X(q[0]) + '" cy="' + q[1] + '" r="10"/>'; }
    if (f.bleed) { q = BL[f.bleed]; o += '<circle class="fb-e" cx="' + X(q[0]) + '" cy="' + q[1] + '" r="' + (q[2] + 7) + '"/><circle class="fb-b" cx="' + X(q[0]) + '" cy="' + q[1] + '" r="' + q[2] + '"/>'; }
    return '<svg viewBox="0 0 360 312" role="img" aria-label="Flat drawing of the brain from below with its arteries">' + half(0) + half(1) + cb(0) + cb(1) +
      '<rect class="fb-p' + (f.terr === 'basilar' ? ' fb-t' : '') + '" x="158" y="166" width="44" height="44" rx="14"/><rect class="fb-p" x="166" y="206" width="28" height="46" rx="11"/>' + art(0) + art(1) + '<path class="fb-a1" d="M180 212V158M172 96H188"/>' + o +
      '<text x="14" y="160">R</text><text x="334" y="160">L</text><text x="180" y="308" text-anchor="middle" class="s">seen from below</text></svg>';
  }
  var BURL = (function () { var s = document.currentScript; return s ? new URL('../cardio/brain3d.js', s.src).href : null; })(), B3 = null;
  var LB = { an: { acomm: 'aneurysm', pcomm: 'aneurysm', mca: 'aneurysm', basilar: 'aneurysm', ica: 'aneurysm' }, sah: 'blood', sahSylv: 'blood', bleed: { putamen: 'bleed', thalamus: 'bleed', lobar: 'bleed', cerebellar: 'bleed', pons: 'bleed' } };
  function Brain(host, data) {
    var D = data.sxbrain, t = 0, i = 0, lobes = false, strip = false, blood = true, B = null, view = null, V = [['front', 'Front'], ['left', 'Left'], ['right', 'Right'], ['top', 'Top'], ['bottom', 'Base'], ['back', 'Back']];
    host.classList.add('sx');
    host.innerHTML = '<div class="card sxb"><div class="sxb-tabs" role="group" aria-label="Kind of stroke">' + D.tabs.map(function (x, n) { return '<button type="button" data-t="' + n + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="sxb-picks" role="group" aria-label="Place"></div>' +
      '<div class="sxb-g"><div class="sxb-v"><div class="sxb-3d"></div><figure class="sxb-flat"></figure><div class="sxb-leg"></div><div class="sxb-views" role="group" aria-label="View">' + V.map(function (v) { return '<button type="button" data-v="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</div>' +
      '<div class="sxb-show" role="group" aria-label="Show"><button type="button" data-s="lobes" aria-pressed="false">Lobes</button><button type="button" data-s="strip" aria-pressed="false">Move + feel strip</button><button type="button" data-s="blood" aria-pressed="true">Blood around the brain</button></div></div>' +
      '<div class="sxb-c" aria-live="polite"></div></div></div>' + note(D);
    var box = $('.sxb-3d', host), fl = $('.sxb-flat', host);
    function cur() { return D.tabs[t].items[i]; }
    function caseFor() { var c = JSON.parse(JSON.stringify(cur().c)); if (c.aneurysm) c.aneurysm.sah = blood; if (lobes) c.lobes = true; if (strip) { c.strip = true; delete c.stripSide; } return c; }
    function drawFlat() { fl.innerHTML = flat(cur().flat, blood); }
    function views(v) { view = v; press($$('[data-v]', host), function (b) { return b.dataset.v === v; }); }
    function show(see) {
      var x = cur(), T = D.tabs[t];
      press($$('[data-t]', host), function (b) { return +b.dataset.t === t; });
      $('.sxb-picks', host).innerHTML = T.items.map(function (q, n) { return '<button type="button" data-i="' + n + '" aria-pressed="' + (n === i) + '">' + esc(q.label) + '</button>'; }).join('');
      on(host, '.sxb-picks button', function (b) { i = +b.dataset.i; show(true); var n = $('.sxb-picks [data-i="' + i + '"]', host); if (n) n.focus({ preventScroll: true }); });
      $('.sxb-c', host).innerHTML = '<h3>' + esc(x.title) + '</h3><p class="sxb-sub">' + esc(x.sub) + '</p>' + ul(x.pts);
      $('.sxb-leg', host).innerHTML = T.legend.map(function (l) { return '<span' + (/flow|feeding/.test(l[1]) ? ' class="x3"' : '') + '><i style="background:' + l[0] + '"></i>' + esc(l[1]) + '</span>'; }).join('');
      $('[data-s="blood"]', host).hidden = !x.c.aneurysm;
      drawFlat(); if (B) B.setCase(caseFor()); views(x.c.focus === 'willis' ? 'bottom' : x.c.focus);
      if (see && window.innerWidth < 900) { var r = $('.sxb-v', host).getBoundingClientRect(), st = box.firstChild ? box.getBoundingClientRect() : r; if (st.top < 0 || st.bottom > window.innerHeight + 60) $('.sxb-picks', host).scrollIntoView({ block: 'start', behavior: U.reduced() ? 'auto' : 'smooth' }); }
    }
    on(host, '[data-t]', function (b) { t = +b.dataset.t; i = 0; show(); });
    on(host, '[data-v]', function (b) { views(b.dataset.v); if (B) B.focus(view); });
    on(host, '[data-s]', function (b) {
      var k = b.dataset.s, v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v);
      if (k === 'lobes') { lobes = v; if (B) B.showLobes(v); } else if (k === 'strip') { strip = v; if (B) B.showStrip(v || cur().c.strip || false, v ? null : cur().c.stripSide); } else { blood = v; drawFlat(); if (B) B.setCase(caseFor()); }
    });
    function off() { try { if (B && B.destroy) B.destroy(); } catch (e) { /* already gone */ } B = B3 = null; box.innerHTML = ''; host.classList.remove('is3d'); host.classList.add('isflat'); drawFlat(); }
    function start() {
      var imp; try { imp = new Function('u', 'return import(u)'); } catch (e) { return off(); }
      if (!BURL) return off();
      imp(BURL).then(function (m) {
        if (!m.supported()) return off();
        host.classList.add('is3d');
        B = B3 = m.mount(box, { creditHref: '../../legal.html#credits-3d', label: 'Rotatable 3D brain and its arteries', labels: LB, names: { bleed: 'Bleed in the brain', sah: 'Blood around the brain' }, onError: off });
        B.setCase(caseFor()); if (lobes) B.showLobes(true);
      }).catch(off);
    }
    show();
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); start(); } }, { rootMargin: '500px 0px' }); io.observe(host); } else start();
  }

  /* ------------------------------------------------------------ 2) sxclock */
  function Clock(host, data) {
    var D = data.sxclock, last = null; host.classList.add('sx');
    host.innerHTML = '<div class="card"><div class="sxc-top"><div class="sxc-n"><small>minutes since the door</small><b></b></div><p class="sxc-g" aria-live="polite"></p></div><div class="sxc-line"><s><u></u></s>' + D.stops.map(function (s, n) { return '<button type="button" data-n="' + n + '" style="' + sevVars(s.sev) + '" aria-label="' + esc(s.label) + ', minute ' + s.at + '">' + icon(s.icon) + '<i>' + s.at + '</i></button>'; }).join('') + '</div>' +
      range({ min: 0, max: D.max, step: 5, fine: 1, value: D.start || 0, label: 'Minutes since the door', less: '5 minutes earlier', more: '5 minutes later' }) + '<div class="sxc-o" aria-live="polite"></div></div>' + note(D);
    var r = bindRange(host, show);
    function show(v) {
      var k = 0; D.stops.forEach(function (s, n) { if (v >= s.at) k = n; }); var s = D.stops[k];
      $('.sxc-n b', host).textContent = v; r.setAttribute('aria-valuetext', v + ' minutes: ' + s.label); var nx = D.stops[k + 1], f = nx ? (v - s.at) / (nx.at - s.at) : 1; $('.sxc-line u', host).style.width = Math.min(1, (k + f) / (D.stops.length - 1)) * 100 + '%';
      $$('.sxc-line button', host).forEach(function (b, n) { b.classList.toggle('done', v >= D.stops[n].at); b.setAttribute('aria-pressed', n === k); });
      if (s === last) return; last = s;
      $('.sxc-g', host).innerHTML = s.goal; $('.sxc-o', host).innerHTML = '<div class="sx-box" style="' + sevVars(s.sev) + '"><h3>' + icon(s.icon) + esc(s.label) + '</h3>' + ul(s['do']) + '</div>';
    }
    on(host, '.sxc-line button', function (b) { r.value = D.stops[+b.dataset.n].at; show(+r.value); });
    show(D.start || 0);
  }

  /* ------------------------------------------------------------ 3) sxgive */
  var RANK = { stop: 4, ask: 3, mild: 2.5, fix: 2, ok: 1 }, KS = { stop: 'critical', ask: 'moderate', fix: 'info', ok: 'normal', mild: 'moderate' }, KT = { stop: 'Stop sign', ask: 'Ask the stroke team', fix: 'Fix it first', ok: 'Usually still OK', mild: 'Usually no' };
  function Give(host, data) {
    var D = data.sxgive, tm = D.times[0], sel = {}; host.classList.add('sx');
    host.innerHTML = '<div class="card"><p class="sx-q">1. Time since last known well</p><div class="sx-seg" role="group" aria-label="Time">' + D.times.map(function (x) { return '<button type="button" data-t="' + x.id + '"><b>' + esc(x.label) + '</b><small>' + esc(x.sub) + '</small></button>'; }).join('') + '</div><p class="sx-q">2. Tap everything this patient has</p><div class="sxg-l" role="group" aria-label="Findings">' + D.items.map(function (x) { return '<button type="button" data-g="' + x.id + '" aria-pressed="false"><i></i>' + esc(x.label) + '</button>'; }).join('') + '</div><div class="sxg-o" aria-live="polite"></div><button type="button" class="sx-clear" hidden>' + icon('refresh') + 'New patient</button></div>' + note(D);
    function show() {
      var l = D.items.filter(function (x) { return sel[x.id]; }), all = [tm].concat(l), k = all.reduce(function (a, x) { return RANK[x.kind] > RANK[a] ? x.kind : a; }, 'ok');
      press($$('[data-t]', host), function (b) { return b.dataset.t === tm.id; });
      $$('[data-g]', host).forEach(function (b) { var x = D.items.filter(function (q) { return q.id === b.dataset.g; })[0]; b.setAttribute('aria-pressed', !!sel[x.id]); b.setAttribute('style', sevVars(KS[x.kind])); });
      $('.sx-clear', host).hidden = !l.length;
      $('.sxg-o', host).innerHTML = verdict(KS[k], { stop: 'Do not give it.', ask: 'Not your call alone: stroke team decides.', fix: 'Fix this first, fast. Then the drug.', mild: 'Mild and not disabling: usually no clot-buster.', ok: 'No stop sign so far. The drug is still an order.' }[k], '') + ul(all.map(function (x) { return '<b style="color:var(--k)" class="k-' + x.kind + '">' + KT[x.kind] + ':</b> ' + x.text; }));
    }
    on(host, '[data-t]', function (b) { tm = D.times.filter(function (x) { return x.id === b.dataset.t; })[0]; show(); });
    on(host, '[data-g]', function (b) { sel[b.dataset.g] = !sel[b.dataset.g]; show(); });
    on(host, '.sx-clear', function () { sel = {}; tm = D.times[0]; show(); $('[data-t]', host).focus({ preventScroll: true }); });
    show();
  }

  /* ------------------------------------------------------------ 4) sxdose */
  function tnk(kg) { return kg < 60 ? 15 : kg < 70 ? 17.5 : kg < 80 ? 20 : kg < 90 ? 22.5 : 25; }
  function r1(x) { return Math.round(x * 10 + 1e-7) / 10; }
  function alt(kg) { var t = r1(Math.min(90, kg * 0.9)), b = r1(t * 0.1); return { total: t, bolus: b, rest: r1(t - b) }; }
  function Dose(host, data) {
    var D = data.sxdose; host.classList.add('sx');
    host.innerHTML = '<div class="card"><div class="sxd-w"><span>Weight</span><b></b></div>' + range({ min: 40, max: 140, step: 1, value: D.start, label: 'Weight in kilograms', less: '1 kg less', more: '1 kg more' }) + '<div class="sxd-g" aria-live="polite"></div></div>' + note(D);
    function show(v) {
      var a = alt(v); $('.sxd-w b', host).textContent = v + ' kg';
      $('.sxd-g', host).innerHTML = '<div class="sxd-c t"><small>Tenecteplase, stroke dose</small><b>' + tnk(v) + ' mg</b><div class="sxd-bar"><i style="width:100%">one push</i></div><p>0.25 mg/kg, by weight band. ' + (v >= 90 ? '<b>Maximum: 25 mg.</b>' : 'Max 25 mg.') + ' One IV push, about 5 seconds.</p></div>' +
        '<div class="sxd-c a"><small>Alteplase, stroke dose</small><b>' + a.total + ' mg</b><div class="sxd-bar"><i style="width:18%">' + a.bolus + '</i><i class="r" style="width:82%">' + a.rest + ' mg over 60 min</i></div><p>0.9 mg/kg. ' + (v >= 100 ? '<b>Maximum: 90 mg.</b>' : 'Max 90 mg.') + ' 10% first as a push over 1 minute, the rest on the pump.</p></div>';
    }
    bindRange(host, show); show(D.start);
  }

  /* ------------------------------------------------------------ 5) sxbp */
  function Bp(host, data) {
    var D = data.sxbp, k = D.items[0], v = D.start, LO = 90, HI = 240; host.classList.add('sx');
    host.innerHTML = '<div class="card"><div class="sxp-l" role="group" aria-label="Which patient?">' + D.items.map(function (x, n) { return '<button type="button" data-n="' + n + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="sxp-goal"><small>Goal</small><b></b></div><div class="sxp-g"><div class="sxp-b"></div><u></u></div>' + range({ min: LO, max: HI, step: 5, fine: 1, value: v, label: 'Systolic blood pressure', less: '5 lower', more: '5 higher' }) + '<div class="sxp-n"><small>top number (systolic)</small><b></b></div><div class="sxp-o" aria-live="polite"></div></div>' + note(D);
    var r = bindRange(host, function (x) { v = x; show(); });
    function show() {
      var b = k.bands.filter(function (q) { return v <= q.to; })[0] || k.bands[k.bands.length - 1], p = LO;
      press($$('[data-n]', host), function (x) { return D.items[+x.dataset.n] === k; });
      $('.sxp-goal b', host).textContent = k.goal; $('.sxp-n b', host).textContent = v; r.value = v; r.setAttribute('aria-valuetext', v + ': ' + b.head);
      $('.sxp-b', host).innerHTML = k.bands.map(function (q) { var w = Math.min(HI, q.to) - p, s = '<i class="z-' + q.sev + '" style="width:' + (w / (HI - LO) * 100) + '%"></i>'; p = q.to; return s; }).join('') + k.bands.slice(0, -1).map(function (q) { return '<em style="left:' + ((q.to % 5 ? q.to + 1 : q.to) - LO) / (HI - LO) * 100 + '%">' + (q.to % 5 ? q.to + 1 : q.to) + '</em>'; }).join('');
      $('.sxp-g u', host).style.left = (v - LO) / (HI - LO) * 100 + '%'; $('.sxp-o', host).innerHTML = verdict(b.sev, b.head, b.text);
    }
    on(host, '[data-n]', function (b) { k = D.items[+b.dataset.n]; if (k.at) v = k.at; show(); });
    show();
  }

  /* ------------------------------------------------------------ 6) sxwatch */
  function freq(D, h) { var p = 0, done = 0, s = null; D.segs.forEach(function (q) { var span = q.to - p; if (!s && h < q.to) { s = q; done += Math.floor((h - p) / (span / q.n) + 1e-9); } else if (!s) done += q.n; p = q.to; }); return { seg: s, done: done }; }
  function Watch(host, data) {
    var D = data.sxwatch, tot = D.segs.reduce(function (a, s) { return a + s.n; }, 0); host.classList.add('sx');
    host.innerHTML = '<div class="card"><div class="sxw-t"><div><small>hours since the drug</small><b class="sxw-h"></b></div><div><small>neuro + BP check</small><b class="sxw-e"></b></div></div><div class="sxw-k" aria-hidden="true">' + D.segs.map(function (s) { var t = ''; for (var i = 0; i < s.n; i++) t += '<i></i>'; return '<span>' + t + '</span>'; }).join('') + '</div>' + range({ min: 0, max: 24, step: 0.5, value: 0, label: 'Hours since the drug', less: 'half an hour earlier', more: 'half an hour later' }) + '<p class="sxw-c"></p><div class="sxw-r" aria-live="polite"></div></div>' + note(D);
    var last = '';
    bindRange(host, show);
    function show(h) {
      var f = freq(D, h); $('.sxw-h', host).textContent = h === Math.floor(h) ? h : h.toFixed(1); $('.sxw-e', host).textContent = f.seg ? f.seg.every : 'as ordered';
      $$('.sxw-k i', host).forEach(function (e, n) { e.className = n < f.done ? 'd' : ''; }); $('.sxw-c', host).innerHTML = '<b>' + f.done + '</b> of ' + tot + ' checks behind you. BP limit: <b>' + D.limit + '</b>.';
      var m = D.rows.filter(function (r) { return h >= r.from && h < r.to; }).map(function (r) { return '<p>' + icon(r.icon) + '<span>' + r.text + '</span></p>'; }).join(''); if (m !== last) { last = m; $('.sxw-r', host).innerHTML = m; }
    }
    show(0);
  }

  /* ------------------------------------------------------------ 7) sxdays */
  function Days(host, data) {
    var D = data.sxdays, last = null; host.classList.add('sx');
    host.innerHTML = '<div class="card"><div class="sxy-g">' + D.lanes.map(function (l) { return '<div class="sxy-l"><small>' + esc(l.label) + '</small><span><i style="left:' + l.from / D.max * 100 + '%;width:' + (l.to - l.from) / D.max * 100 + '%;background:' + l.color + '"></i></span></div>'; }).join('') + '<u><span></span></u></div>' + range({ min: 0, max: D.max, step: 1, value: D.start, label: 'Days since the bleed', less: '1 day earlier', more: '1 day later' }) + '<div class="sxy-o" aria-live="polite"></div></div>' + note(D);
    bindRange(host, show);
    function show(d) {
      var s = D.stops.filter(function (q) { return d >= q.from && d <= q.to; })[0]; $('.sxy-g u span', host).textContent = 'day ' + d; $('.sxy-g u', host).style.setProperty('--p', d / D.max); $('.sxy-g u', host).className = d > D.max * 0.6 ? 'e' : '';
      if (s === last) return; last = s; $('.sxy-o', host).innerHTML = '<div class="sx-box" style="' + sevVars(s.sev) + '"><h3>' + s.head + '</h3>' + s.rows.map(function (r) { return '<p>' + icon(r[0]) + '<span>' + r[1] + '</span></p>'; }).join('') + '</div>';
    }
    show(D.start);
  }

  /* ------------------------------------------------------------ 8) sxscore */
  function Score(host, data) {
    var D = data.sxscore, v = D.items.map(function () { return 0; }); host.classList.add('sx');
    host.innerHTML = '<div class="card">' + D.items.map(function (x, n) { return '<div class="sxs-r"><span>' + esc(x.label) + '</span><div role="group" aria-label="' + esc(x.label) + '">' + x.opts.map(function (o, k) { return '<button type="button" data-n="' + n + '" data-k="' + k + '">' + esc(o.label) + '<em>' + o.n + '</em></button>'; }).join('') + '</div></div>'; }).join('') + '<div class="sxs-o" aria-live="polite"></div></div>' + note(D);
    function show() {
      var t = v.reduce(function (a, k, n) { return a + D.items[n].opts[k].n; }, 0); press($$('[data-n]', host), function (b) { return v[+b.dataset.n] === +b.dataset.k; });
      $('.sxs-o', host).innerHTML = '<div class="sxs-d">' + [1, 2, 3, 4, 5, 6].map(function (i) { return '<i class="' + (i <= t ? 'on' : '') + '"></i>'; }).join('') + '</div><b>' + t + '<small> of 6</small></b><p>' + D.read[Math.min(t, D.read.length - 1)] + '</p>';
    }
    on(host, '[data-n]', function (b) { v[+b.dataset.n] = +b.dataset.k; show(); }); show();
  }

  function foldRefs() {
    var l = $('.refs ul') || $('.refs ol'); if (!l) return; var d = document.createElement('details'), s = document.createElement('summary'); d.className = 'sx-refs';
    s.textContent = 'Show all ' + l.children.length + ' sources'; l.parentNode.insertBefore(d, l); d.appendChild(s); d.appendChild(l);
  }
  reg('sxbrain', Brain, 'sxbrain'); reg('sxclock', Clock, 'sxclock'); reg('sxgive', Give, 'sxgive'); reg('sxdose', Dose, 'sxdose'); reg('sxbp', Bp, 'sxbp'); reg('sxwatch', Watch, 'sxwatch'); reg('sxdays', Days, 'sxdays'); reg('sxscore', Score, 'sxscore');
  window.StrokeUI = { tnk: tnk, alt: alt, freq: freq, foldRefs: foldRefs, brain: function () { return B3; } };
})();
