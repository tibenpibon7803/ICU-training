/*!
 * HemeUI — add-on components for ShockUI (assets/shock/shock.js) used by the hematology / immunology lessons.
 * Used by modules/hematology/anemia.html and autoimmune-disorders.html. Pure vanilla JS, no dependencies, offline.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css (+ endo.css if an endo component is used) + heme.css, then
 *   site/curriculum.js, site/site.js, shock/shock.js, cardio/cardio.js, lesson/lesson.js (endo/endo.js), THIS file, the page
 *   data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA). A component whose data key is missing is skipped.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   o2run     { start (Hgb 5-14), zones:{ok, comp, thin, limit, debt} (html each), weak? (html, added when the heart is weak), low7? (html, added under 7 g/dL), note? (html) }
 *               Oxygen delivery picture: red cells on a loop between heart and body. Slider = Hgb; switches = weak heart, high demand.
 *               DO2 = CO × Hgb × 1.34 × SaO2 × 10. Teaching model for CO, HR and demand: o2State() below.
 *   hbcause   { items:[{id:'lose'|'make'|'kill'|'water', label, title, text (html), labs:[[label, value, dir:'up'|'down'|'nl'|'var']], think:[text]}], note? }
 *   hbgoal    { start (Hgb), items:[{id, label, icon, goal (text), zones:[{max?, sev, label, text (html)}] (ascending; v < max), src (html), bleed?}], note? }
 *               Pick a patient, slide the Hgb, give one unit (+1 g/dL) and read the verdict. No unit button when the verdict is
 *               "wait" (sev 'normal') or for bleed:true (active hemorrhage: no one-unit-then-recheck).
 *   attack    { items:[{id:'nerve'|'junction'|'organs', label, sub, color, title, text (html), stages:[3 × {label, text (html)}],
 *                 rows:[[icon, label, value (html)]]}], note? }   Where is the attack? Body + close-up, three steps in time.
 *   fvc       { who, kg, base (mL), trend:[{t, fvc, nif, mep, spo2, co2, text (html)}], labels?, texts:{ok, near, call, tube} (html), note? }
 *               Breathing tracker with the 20 / 30 / 40 lines and the 30% fall; second tab = your own numbers.
 *   duo       { title?, icon?, cols:[{label, sub, color, art:'mg'|'chol'|'flare'|'bug'}] (2), rows:[{label, icon?, cells:[html x2], why (html)}], note? }
 *
 * PUBLIC: window.HemeUI = { o2State, fvcState }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('HemeUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    nerve: '<path d="M12 2v3M12 9v3M12 16v3"/><rect x="8" y="4" width="8" height="5" rx="2"/><rect x="8" y="11" width="8" height="5" rx="2"/><path d="M12 19l-4 3M12 19l4 3"/>',
    knee: '<path d="M5 4h7l3 8-3 9M5 9h5l2 4-2 8"/><path d="M19 7l-3 3M21 12h-4"/>',
    lid: '<path d="M2 11c3-4 6-5 10-5s7 1 10 5"/><path d="M4 12c3 4 5 5 8 5s5-1 8-5z" /><circle cx="12" cy="13" r="2" fill="currentColor"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function tile(l, v, u, sev) { return '<div class="hm-o" style="' + sevVars(sev) + '"><small>' + l + '</small><b>' + v + '</b>' + (u ? '<i>' + u + '</i>' : '') + '</div>'; }

  /* ------------------------------------------------------------ 1) o2run: oxygen delivery */
  function o2State(h, weak, need) {
    var low = Math.max(0, 10 - h), sao2 = 0.98, vo2 = need ? 325 : 250;
    var co = weak ? 4 + 0.1 * low : 5 + 0.8 * low + (need ? 1 : 0);
    var hr = weak ? 84 + 2 * low + (need ? 10 : 0) : 76 + 7 * low + (need ? 12 : 0);
    co = Math.round(co * 10) / 10;
    var do2 = co * h * 1.34 * sao2 * 10, er = vo2 / do2, debt = er > 0.7, used = debt ? 0.7 : er;
    return { hgb: h, co: co, hr: Math.round(hr), sao2: sao2, vo2: vo2, do2: do2, er: used, svo2: sao2 * (1 - used), zone: er < 0.35 ? 'ok' : er < 0.5 ? 'comp' : er < 0.6 ? 'thin' : debt ? 'debt' : 'limit' };
  }
  var ZS = { ok: 'normal', comp: 'moderate', thin: 'severe', limit: 'critical', debt: 'critical' };
  function rbc(x, y, dots, v, k) {
    var p = [[-4, -4], [4, -4], [-4, 4], [4, 4]], s = '<circle class="' + (v ? 'rv' : 'ra') + '" r="11"/>';
    p.forEach(function (q, i) { s += '<circle class="' + (i < dots ? 'od' : 'oe') + '" cx="' + q[0] + '" cy="' + q[1] + '" r="2.7"/>'; });
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y + ') scale(' + k + ')">' + s + '</g>';
  }
  function o2SVG(q, P) {
    var n = Math.max(1, Math.round(q.hgb)), x0 = 66, x1 = 292, gp = (x1 - x0) / n, a = '', v = '', i, dv = Math.max(1, Math.round(q.svo2 * 4)), dur = (gp / (q.co * 5.2)).toFixed(2), k = Math.min(1.25, (gp / 2 - 0.6) / 11).toFixed(2);
    for (i = -1; i <= n; i++) { a += rbc(x0 + gp * (i + 0.5), 46, 4, false, k); v += rbc(x0 + gp * (i + 0.5), 150, dv, true, k); }
    var bad = q.zone === 'debt' || q.zone === 'limit', mid = q.zone === 'thin', cells = '';
    [[322, 60], [342, 78], [320, 92], [342, 108], [320, 124], [340, 140]].forEach(function (c) { cells += '<circle class="hm-cell ' + (bad ? 'bad' : mid ? 'mid' : '') + '" cx="' + c[0] + '" cy="' + c[1] + '" r="13"/>'; });
    return '<svg class="hm-run" viewBox="0 0 360 196" role="img" aria-label="' + n + ' red cells carry oxygen from the heart to the body. They come back ' + Math.round(q.svo2 * 100) + ' percent full."><defs><clipPath id="' + P + 'a"><rect x="' + x0 + '" y="28" width="' + (x1 - x0) + '" height="36"/></clipPath><clipPath id="' + P + 'v"><rect x="' + x0 + '" y="132" width="' + (x1 - x0) + '" height="36"/></clipPath></defs>' +
      '<path class="hm-art" d="M40 88V62a16 16 0 0 1 16-16H304"/><path class="hm-ven" d="M40 112V134a16 16 0 0 0 16 16H304"/>' +
      '<g clip-path="url(#' + P + 'a)"><g class="hm-go" style="--gp:' + gp.toFixed(1) + 'px;--du:' + dur + 's">' + a + '</g></g><g clip-path="url(#' + P + 'v)"><g class="hm-go hm-rev" style="--gp:' + gp.toFixed(1) + 'px;--du:' + dur + 's">' + v + '</g></g>' +
      '<g class="hm-heart" style="--hb:' + (60 / q.hr).toFixed(2) + 's"><path d="M40 124C16 108 12 96 18 86C24 77 35 78 40 88C45 78 56 77 62 86C68 96 64 108 40 124Z"/></g>' + cells +
      '<text class="hm-tt" x="180" y="20" text-anchor="middle">to the body: 98% full</text><text class="hm-tt" x="180" y="188" text-anchor="middle">coming back: ' + Math.round(q.svo2 * 100) + '% full</text>' +
      '<text class="hm-t1" x="180" y="94" text-anchor="middle">' + q.hgb + ' g/dL</text><text class="hm-t2" x="180" y="112" text-anchor="middle">' + (n < 8 ? 'too few carriers' : n < 12 ? 'fewer carriers' : 'plenty of carriers') + '</text></svg>';
  }
  function O2Run(host, data) {
    var D = data.o2run, h = D.start || 14, weak = false, need = false, P = uid('o2');
    host.classList.add('hm', 'hm-o2');
    host.innerHTML = '<div class="card hm-2"><div class="hm-fig"></div><div><div class="hm-row"><label for="' + P + '"><b>Hemoglobin</b></label><output for="' + P + '"></output><input type="range" class="rng-neu" id="' + P + '" min="5" max="14" step="0.5" value="' + h + '"></div>' +
      '<div class="hm-chips" role="group" aria-label="Make it harder"><button type="button" class="chip-b chip-sm" data-k="weak">' + icon('heart') + 'Weak heart</button><button type="button" class="chip-b chip-sm" data-k="need">' + icon('flame') + 'Fever, pain, shivering</button></div>' +
      '<p class="hm-form"></p><div class="hm-bar" aria-hidden="true"><i class="d"></i><i class="u"></i></div><p class="hm-key"></p><div class="hm-out"></div><div class="hm-tx" aria-live="polite"></div></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var r = $('input', host);
    function paint() {
      var q = o2State(h, weak, need), sv = ZS[q.zone];
      $('.hm-fig', host).innerHTML = o2SVG(q, P);
      $('output', host).textContent = h.toFixed(1) + ' g/dL';
      $('.hm-form', host).innerHTML = '<span class="t">Oxygen delivery (DO₂)</span><span><b>' + q.co.toFixed(1) + '</b><small>output (CO)</small></span><em>×</em><span class="hb"><b>' + h.toFixed(1) + '</b><small>Hgb</small></span><em>×</em><span><b>1.34</b><small>constant</small></span><em>×</em><span><b>0.98</b><small>SaO₂</small></span><em>×</em><span><b>10</b><small>units</small></span><strong>= ' + Math.round(q.do2) + ' <small>mL/min</small></strong>';
      $('.hm-bar .d', host).style.width = Math.min(100, q.do2 / 9.4) + '%'; $('.hm-bar .u', host).style.width = Math.min(100, q.vo2 / 9.4) + '%';
      $('.hm-bar', host).setAttribute('style', sevVars(sv));
      $('.hm-key', host).setAttribute('style', sevVars(sv)); $('.hm-key', host).innerHTML = '<span><i class="u"></i>body needs ' + q.vo2 + '</span><span><i class="d"></i>left in reserve</span>';
      $('.hm-out', host).innerHTML = tile('SpO₂', '98%', 'never moves', 'normal') + tile('Heart rate', q.hr, '/min', q.hr > 100 ? 'severe' : q.hr > 90 ? 'moderate' : 'normal') + tile('Cells take', Math.round(q.er * 100) + '%', 'normal ~25', sv) + tile('SvO₂', Math.round(q.svo2 * 100) + '%', 'normal ~70', sv) + tile('Lactate', q.zone === 'debt' ? 'Rising' : q.zone === 'limit' ? 'May rise' : 'Normal', '', q.zone === 'debt' ? 'critical' : q.zone === 'limit' ? 'severe' : 'normal') + tile('Cardiac output', q.co.toFixed(1), 'L/min', 'info');
      var t = $('.hm-tx', host); t.setAttribute('style', sevVars(sv)); t.innerHTML = weak && q.zone !== 'ok' && D.weak ? D.zones[q.zone] + ' ' + D.weak : D.zones[q.zone];
      if (h < 7 && D.low7) { t.innerHTML = '<div class="hm-low">' + D.low7 + '</div>' + t.innerHTML; t.setAttribute('style', sevVars('critical')); }
      pressed($$('.chip-b', host), function (b) { return b.dataset.k === 'weak' ? weak : need; });
    }
    r.addEventListener('input', function () { h = +r.value; paint(); });
    $$('.chip-b', host).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.k === 'weak') weak = !weak; else need = !need; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 2) hbcause: losing, not making, destroying, diluted */
  function causeSVG(id) {
    var lv = { lose: 104, make: 104, kill: 104, water: 62 }[id], s = '';
    function g(k, x) { return '<g class="hc-g' + (k === id ? ' on' : '') + '">' + x + '</g>'; }
    s += g('make', '<path class="hc-bone" d="M22 62c-8-8 2-20 11-14 4-10 19-5 15 6l34 34c11-4 17 11 7 15 6 9-6 19-14 11-8 6-19-4-13-13L34 73c-9 6-19-3-12-11Z"/><text class="hc-t" x="54" y="136" text-anchor="middle">Bone marrow</text><path class="hc-ar" d="M96 84H126"/>' + (id === 'make' ? '<path class="hc-x" d="M102 74l18 20M120 74l-18 20"/>' : ''));
    s += '<rect class="hc-tank" x="134" y="40" width="92" height="112" rx="16"/><clipPath id="hcc"><rect x="137" y="43" width="86" height="106" rx="13"/></clipPath><g clip-path="url(#hcc)"><rect class="' + (id === 'water' ? 'hc-pale' : 'hc-bl') + '" x="134" y="' + lv + '" width="92" height="110"/>';
    var c = id === 'water' ? [[152, 84], [178, 76], [204, 92], [160, 116], [190, 122], [212, 136], [172, 140]] : [[150, 118], [166, 126], [184, 118], [200, 128], [214, 118], [156, 140], [176, 142], [194, 142], [212, 142]];
    c.forEach(function (q) { s += '<circle class="hc-r" cx="' + q[0] + '" cy="' + q[1] + '" r="7"/>'; });
    s += '</g><text class="hc-t" x="180" y="170" text-anchor="middle">Blood</text>';
    s += g('water', '<path class="hc-tap" d="M168 6h24v10h-24zM176 16h8v8h-8z"/><path class="hc-wd" d="M180 28c-4 6-6 8-6 11a6 6 0 0 0 12 0c0-3-2-5-6-11z"/><text class="hc-t" x="200" y="17">IV fluid</text>');
    s += g('lose', '<path class="hc-pipe" d="M226 138H262V150"/><path class="hc-dr" d="M262 154c-5 7-7 9-7 13a7 7 0 0 0 14 0c0-4-2-6-7-13zM284 138c-4 6-6 8-6 11a6 6 0 0 0 12 0c0-3-2-5-6-11z"/><text class="hc-t" x="318" y="168" text-anchor="middle">Bleeding</text>');
    s += g('kill', '<path class="hc-ar" d="M228 70H258"/><circle class="hc-r" cx="286" cy="70" r="15"/><path class="hc-crk" d="M286 53l-5 10 9 6-8 8 6 11"/><path class="hc-bit" d="M308 56l6-5M310 70h9M308 84l6 6"/><text class="hc-t" x="294" y="110" text-anchor="middle">Bursting</text>');
    return '<svg class="hc-svg" viewBox="0 0 360 184" aria-hidden="true">' + s + '</svg>';
  }
  var DIR = { up: ['▲', 'severe'], down: ['▼', 'info'], nl: ['=', 'normal'], 'var': ['±', 'moderate'] };
  function HbCause(host, data) {
    var D = data.hbcause, cur = 0;
    host.classList.add('hm', 'hc');
    host.innerHTML = '<div class="card"><div class="seg seg-sm hc-seg" role="group" aria-label="Cause">' + D.items.map(function (t, i) { return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars('critical') + '"><b>' + esc(t.label) + '</b></button>'; }).join('') + '</div><div class="hc-b" aria-live="polite"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function paint() {
      var t = D.items[cur];
      pressed($$('.seg-b', host), function (b) { return +b.dataset.i === cur; });
      $('.hc-b', host).innerHTML = '<div class="hm-2"><div>' + causeSVG(t.id) + '</div><div><div class="hc-l">' + t.labs.map(function (l) { var d = DIR[l[2]]; return '<div class="hm-o" style="' + sevVars(d[1]) + '"><small>' + esc(l[0]) + '</small><b><span aria-hidden="true">' + d[0] + '</span> ' + esc(l[1]) + '</b></div>'; }).join('') + '</div><div class="hm-tx" style="' + sevVars('critical') + '"><b>' + esc(t.title) + '</b> ' + t.text + '</div><p class="hc-th"><b>Think of:</b> ' + t.think.map(esc).join(' · ') + '</p></div></div>';
    }
    $$('.seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) hbgoal: when to transfuse */
  function HbGoal(host, data) {
    var D = data.hbgoal, cur = 0, h = D.start, P = uid('hg'), LO = 5, HI = 11, given = 0;
    host.classList.add('hm', 'hbg');
    function pc(v) { return (clamp(v, LO, HI) - LO) / (HI - LO) * 100; }
    host.innerHTML = '<div class="card"><div class="hbg-p" role="group" aria-label="Patient">' + D.items.map(function (t, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + icon(t.icon) + esc(t.label) + '</button>'; }).join('') + '</div>' +
      '<div class="hbg-goal"></div><div class="hbg-rul" aria-hidden="true"></div><div class="hm-row"><label for="' + P + '"><b>Hgb now</b></label><output for="' + P + '"></output><input type="range" class="rng-neu" id="' + P + '" min="' + LO + '" max="' + HI + '" step="0.1" value="' + h + '"></div>' +
      '<div class="hm-tx" aria-live="polite"></div><div class="hbg-act"><button type="button" class="btn hbg-u">' + icon('blood') + 'Give 1 unit</button><span class="hbg-n"></span></div><p class="hbg-src"></p></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var r = $('input', host);
    function zone(t) { for (var i = 0; i < t.zones.length; i++) if (t.zones[i].max == null || h < t.zones[i].max - 1e-9) return t.zones[i]; }
    function paint() {
      var t = D.items[cur], z = zone(t), prev = LO, s = '';
      pressed($$('.hbg-p .chip-b', host), function (b) { return +b.dataset.i === cur; });
      t.zones.forEach(function (q) { var to = q.max == null ? HI : q.max; s += '<i class="' + (q === z ? 'on' : '') + '" style="' + sevVars(q.sev) + ';left:' + pc(prev) + '%;width:' + (pc(to) - pc(prev)) + '%"></i>'; prev = to; });
      for (var v = LO; v <= HI; v++) s += '<u style="left:' + pc(v) + '%">' + v + '</u>';
      $('.hbg-rul', host).innerHTML = s + '<em style="left:' + pc(h) + '%"></em>';
      $('.hbg-goal', host).innerHTML = '<small>Usual trigger</small><b>' + esc(t.goal) + '</b>';
      $('output', host).textContent = h.toFixed(1) + ' g/dL'; r.value = h;
      var x = $('.hm-tx', host); x.setAttribute('style', sevVars(z.sev)); x.innerHTML = '<b>' + esc(z.label) + '</b> ' + z.text;
      $('.hbg-src', host).innerHTML = t.src;
      $('.hbg-act', host).style.display = t.bleed ? 'none' : '';
      $('.hbg-u', host).disabled = z.sev === 'normal' || h >= HI - 0.05;
      $('.hbg-n', host).innerHTML = given ? '<b>+1 g/dL</b>: recheck Hgb <b>and</b> the patient before any second unit' : z.sev === 'normal' ? 'Not below the usual trigger: no unit for the number alone.' : 'about +1 g/dL if not bleeding';
    }
    r.addEventListener('input', function () { h = +r.value; given = 0; paint(); });
    $('.hbg-u', host).addEventListener('click', function () { h = Math.min(HI, Math.round((h + 1) * 10) / 10); given = 1; paint(); });
    $$('.hbg-p .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; h = D.items[cur].start || D.start; given = 0; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 4) attack: nerve, junction or many organs */
  function Y(x, y, a) { return '<g class="ak-y" transform="translate(' + x + ' ' + y + ') rotate(' + (a || 0) + ')"><path d="M0 9V0M0 0L-6 -7M0 0L6 -7"/></g>'; }
  function bodySVG(id, k) {
    function c(on) { return on ? ' hit' : ''; }
    var nerve = id === 'nerve', jn = id === 'junction', or = id === 'organs', s = '';
    s += '<path class="ak-l' + c(nerve) + '" d="M66 170L61 262M94 170L99 262"/><path class="ak-ft' + c(nerve) + '" d="M61 266h-10M99 266h10"/>';
    s += '<path class="ak-a' + c((nerve && k > 0) || (jn && k > 1)) + '" d="M50 82L28 158M110 82L132 158"/>';
    s += '<rect class="ak-t' + c((nerve || jn) && k > 1) + '" x="50" y="68" width="60" height="106" rx="20"/>';
    s += '<rect class="ak-n' + c(jn && k > 0) + '" x="71" y="54" width="18" height="18" rx="6"/><circle class="ak-h" cx="80" cy="36" r="24"/>';
    if (nerve && k > 1) s += '<path class="ak-m" d="M72 47c5 -3 11 -3 16 0"/>'; else s += '<path class="ak-m' + (jn && k > 0 ? ' hit' : '') + '" d="M72 48h16"/>';
    if (jn) s += '<g class="ak-e hit"><path d="M64 35h12M84 35h12"/><path d="M66 38a4 3 0 0 0 8 0M86 38a4 3 0 0 0 8 0"/></g>'; else s += '<circle class="ak-p" cx="71" cy="35" r="2.6"/><circle class="ak-p" cx="89" cy="35" r="2.6"/>';
    if ((nerve || jn) && k > 1) s += '<path class="ak-lu" d="M74 92C64 94 58 112 60 134C66 138 74 134 74 124ZM86 92C96 94 102 112 100 134C94 138 86 134 86 124Z"/>';
    if (or) {
      s += '<path class="ak-b" d="M80 40C72 36 62 38 62 44C64 49 74 48 80 43C86 48 96 49 98 44C98 38 88 36 80 40Z"/>';
      s += '<g class="ak-j"><circle cx="28" cy="158" r="6"/><circle cx="132" cy="158" r="6"/><circle cx="64" cy="214" r="6"/><circle cx="96" cy="214" r="6"/></g>';
      if (k > 0) s += '<path class="ak-k" d="M62 140c-6 2-6 18 0 20 5 1 5-5 4-10s1-11-4-10zM98 140c6 2 6 18 0 20-5 1-5-5-4-10s-1-11 4-10z"/>';
      if (k > 1) s += '<path class="ak-lu" d="M72 88C62 90 58 104 60 122C66 126 72 122 72 114ZM88 88C98 90 102 104 100 122C94 126 88 122 88 114Z"/><path class="ak-hr" d="M80 118C70 111 70 100 76 100C79 100 80 103 80 104C80 103 81 100 84 100C90 100 90 111 80 118Z"/><path class="ak-br" d="M66 24c3-9 25-9 28 0 2 6-4 7-14 7s-16-1-14-7z"/>';
    }
    return s;
  }
  function zoomSVG(id, k) {
    var s = '', i;
    if (id === 'nerve') {
      s += '<text class="ak-z" x="258" y="38" text-anchor="middle">Nerve</text><path class="ak-ax" d="M184 120H332"/>';
      for (i = 0; i < 4; i++) { var off = i >= 3 - k; s += '<rect class="ak-my' + (off ? ' off' : '') + '" x="' + (188 + i * 37) + '" y="106" width="30" height="28" rx="10"/>'; if (off) s += Y(203 + i * 37, 91, 180) + Y(203 + i * 37, 150, 0); }
      s += '<path class="ak-sg" d="M186 58h' + (112 - k * 37) + '"/><path class="ak-sx" d="M' + (306 - k * 37) + ' 51l14 14M' + (320 - k * 37) + ' 51l-14 14"/><text class="ak-s" x="258" y="190" text-anchor="middle">Insulation (myelin)</text><text class="ak-s" x="258" y="206" text-anchor="middle">is stripped: signal stops</text>';
    } else if (id === 'junction') {
      s += '<text class="ak-z" x="258" y="38" text-anchor="middle">Nerve → muscle</text><path class="ak-tm" d="M246 48h24v18c24 4 34 14 34 26 0 10-8 14-18 14h-56c-10 0-18-4-18-14 0-12 10-22 34-26z"/>';
      [[236, 114], [250, 122], [264, 113], [278, 121], [244, 130], [270, 131]].forEach(function (q) { s += '<circle class="ak-ac" cx="' + q[0] + '" cy="' + q[1] + '" r="3.4"/>'; });
      s += '<path class="ak-mu" d="M186 152H330V180H186Z"/>';
      for (i = 0; i < 5; i++) { var bl = i < 2 + k; s += '<path class="ak-rc' + (bl ? ' off' : '') + '" d="M' + (198 + i * 28) + ' 152v-9h4v5h6v-5h4v9z"/>'; if (bl) s += Y(205 + i * 28, 130, 180); }
      s += '<text class="ak-s ak-w" x="258" y="171" text-anchor="middle">Muscle</text><text class="ak-s" x="258" y="198" text-anchor="middle">Receptors blocked:</text><text class="ak-s" x="258" y="213" text-anchor="middle">message sent, not received</text>';
    } else {
      s += '<text class="ak-z" x="258" y="38" text-anchor="middle">Small vessel</text><path class="ak-vs" d="M184 62H332M184 166H332"/><rect class="ak-vb" x="184" y="66" width="148" height="96"/>';
      var pts = [[204, 82], [238, 148], [282, 80], [312, 146], [222, 118], [262, 112], [300, 114]];
      for (i = 0; i < 3 + 2 * k; i++) s += Y(pts[i][0], pts[i][1], i * 47) + '<circle class="ak-dn" cx="' + (pts[i][0] + 9) + '" cy="' + (pts[i][1] - 4) + '" r="5"/>';
      s += '<text class="ak-s" x="258" y="190" text-anchor="middle">Antibody clumps stick to</text><text class="ak-s" x="258" y="206" text-anchor="middle">vessel walls and inflame</text>';
    }
    return '<rect class="ak-zb" x="172" y="18" width="172" height="206" rx="18"/>' + s;
  }
  function Attack(host, data) {
    var D = data.attack, cur = 0, k = 0;
    host.classList.add('hm', 'ak');
    host.innerHTML = '<div class="seg ak-seg" role="group" aria-label="Where is the attack?">' + D.items.map(function (t, i) { return '<button type="button" class="seg-b" data-i="' + i + '" style="--sev:' + t.color + '"><b>' + esc(t.label) + '</b><small>' + esc(t.sub) + '</small></button>'; }).join('') + '</div><div class="card ak-c"></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function paint(f) {
      var t = D.items[cur], b = $('.ak-c', host);
      pressed($$('.ak-seg .seg-b', host), function (n) { return +n.dataset.i === cur; });
      b.style.setProperty('--ak', t.color);
      b.innerHTML = '<div class="hm-2"><div><svg class="ak-svg" viewBox="0 0 352 276" role="img" aria-label="' + esc(t.title + '. ' + t.stages[k].label) + '">' + bodySVG(t.id, k) + zoomSVG(t.id, k) + '</svg><div class="ak-st" role="group" aria-label="Over time">' + t.stages.map(function (s, i) { return '<button type="button" data-k="' + i + '"><i>' + (i + 1) + '</i>' + esc(s.label) + '</button>'; }).join('') + '</div><p class="ak-sx1" aria-live="polite">' + t.stages[k].text + '</p></div>' +
        '<div><p class="ak-h1"><b>' + esc(t.title) + '</b> ' + t.text + '</p><ul class="ak-r">' + t.rows.map(function (r) { return '<li>' + icon(r[0]) + '<small>' + esc(r[1]) + '</small><span>' + r[2] + '</span></li>'; }).join('') + '</ul></div></div>';
      $$('.ak-st button', b).forEach(function (n) { n.setAttribute('aria-pressed', +n.dataset.k === k ? 'true' : 'false'); n.addEventListener('click', function () { k = +n.dataset.k; paint(true); }); });
      if (f) $('.ak-st button[data-k="' + k + '"]', b).focus({ preventScroll: true });
    }
    $$('.ak-seg .seg-b', host).forEach(function (n) { n.addEventListener('click', function () { cur = +n.dataset.i; k = 0; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) fvc: breathing tracker, 20 / 30 / 40 */
  function fvcState(v) {
    var ml = v.fvc / v.kg, drop = v.base > 0 ? Math.round((1 - v.fvc / v.base) * 1e6) / 1e4 : 0, hits = [];
    if (ml < 20) hits.push('FVC under 20 mL/kg'); if (v.nif < 30) hits.push('NIF weaker than −30'); if (v.mep < 40) hits.push('MEP under 40'); if (drop > 30) hits.push('fall over 30%');
    return { mlkg: ml, drop: drop, hits: hits, zone: ml < 15 ? 'tube' : hits.length ? 'call' : (ml < 25 || v.nif < 40 || v.mep < 50 || drop > 15) ? 'near' : 'ok' };
  }
  function dn1(x) { return (Math.floor(x * 10 + 1e-6) / 10).toFixed(1); }   // rounds down, so 14.96 never shows as 15.0 next to "under 15"
  function Fvc(host, data) {
    var D = data.fvc, mode = 0, i = 0, P = uid('fv'), own = { kg: D.kg, base: D.base, fvc: 2000, nif: 45, mep: 60 };
    var SL = [['kg', 'Weight', 'kg', 40, 130, 1], ['base', 'First FVC', 'mL', 500, 5000, 50], ['fvc', 'FVC now', 'mL', 200, 5000, 50], ['nif', 'NIF (MIP)', 'cmH₂O', 5, 100, 1], ['mep', 'MEP', 'cmH₂O', 5, 120, 1]];
    var SV = { ok: 'normal', near: 'moderate', call: 'critical', tube: 'critical' };
    host.classList.add('hm', 'fv');
    host.innerHTML = '<div class="card"><div class="seg seg-sm fv-m" role="group" aria-label="Mode"><button type="button" class="seg-b" data-m="0" style="' + sevVars('critical') + '"><b>' + esc(D.who) + '</b></button><button type="button" class="seg-b" data-m="1" style="' + sevVars('critical') + '"><b>Your numbers</b></button></div><div class="hm-2"><div class="fv-in"></div><div><div class="fv-g"></div><div class="fv-late"></div></div></div><div class="hm-tx" aria-live="polite"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function g(l, big, val, max, cut, cutL, neg) {
      var bad = val < cut, near = !bad && val < cut * 1.3;
      return '<div class="fv-r" style="' + sevVars(bad ? 'critical' : near ? 'moderate' : 'normal') + '"><span><b>' + l + '</b><strong>' + big + '</strong></span><div class="fv-t"><i style="width:' + clamp(val / max * 100, 2, 100) + '%"></i><em style="left:' + cut / max * 100 + '%"><u>' + cutL + '</u></em></div></div>';
    }
    function chart() {
      var T = D.trend, X = function (n) { return 34 + n * 70; }, F = function (m) { return 130 - m * 2.1; }, O = function (s) { return 14 + (97 - s) * 5; }, s = '<rect class="fv-bad" x="20" y="' + F(20) + '" width="312" height="' + (130 - F(20)) + '"/><path class="fv-cut" d="M20 ' + F(20) + 'H332"/><text class="fv-c1" x="24" y="' + (F(20) + 13) + '">20 mL/kg</text>';
      s += '<polyline class="fv-o" points="' + T.map(function (q, n) { return X(n) + ',' + O(q.spo2); }).join(' ') + '"/><polyline class="fv-f" points="' + T.map(function (q, n) { return X(n) + ',' + F(q.fvc / D.kg); }).join(' ') + '"/>';
      T.forEach(function (q, n) { s += '<g class="fv-pt' + (n === i ? ' on' : '') + '"><rect class="fv-hit" x="' + (X(n) - 34) + '" y="0" width="68" height="146" data-i="' + n + '"/><circle class="o" cx="' + X(n) + '" cy="' + O(q.spo2) + '" r="' + (n === i ? 6 : 4) + '"/><circle class="f" cx="' + X(n) + '" cy="' + F(q.fvc / D.kg) + '" r="' + (n === i ? 7 : 5) + '"/></g>'; });
      return '<svg class="fv-svg" viewBox="0 0 352 134" role="img" aria-label="FVC falls hour after hour while SpO₂ stays almost flat">' + s + '</svg><div class="fv-leg"><span class="f"><i></i>FVC</span><span class="o"><i></i>SpO₂</span></div><div class="fv-ts" role="group" aria-label="Time">' + T.map(function (q, n) { return '<button type="button" data-i="' + n + '" aria-pressed="' + (n === i) + '">' + esc(q.t) + '</button>'; }).join('') + '</div>';
    }
    function calc() {
      var q = D.trend[i], v = mode ? own : { kg: D.kg, base: D.base, fvc: q.fvc, nif: q.nif, mep: q.mep }, z = fvcState(v);
      $('.fv-g', host).innerHTML = g('FVC', (mode ? dn1(z.mlkg) : z.mlkg.toFixed(0)) + ' <small>mL/kg</small>', z.mlkg, 50, 20, '20') + g('NIF', '−' + v.nif + ' <small>cmH₂O</small>', v.nif, 80, 30, '−30') + g('MEP', v.mep + ' <small>cmH₂O</small>', v.mep, 100, 40, '40') +
        '<p class="fv-d' + (z.drop > 30 ? ' bad' : '') + '">' + (z.drop >= 0.5 ? 'FVC down <b>' + (mode ? z.drop.toFixed(1) : z.drop.toFixed(0)) + '%</b> from the first one' : 'No fall from the first FVC') + (z.drop > 30 ? ': over 30%' : '') + '</p>';
      $('.fv-late', host).innerHTML = mode ? '' : '<small>Meanwhile, the late signs</small>' + tile('SpO₂', q.spo2 + '%', '', q.spo2 < 92 ? 'critical' : 'normal') + tile('PaCO₂', q.co2, 'mmHg', q.co2 > 50 ? 'critical' : q.co2 > 45 ? 'moderate' : 'normal');
      var t = $('.hm-tx', host); t.setAttribute('style', sevVars(SV[z.zone]));
      t.innerHTML = mode ? D.texts[z.zone] + (z.hits.length ? '<br><small>Crossed: ' + z.hits.join(', ') + '</small>' : '') : q.text;
    }
    function paint() {
      pressed($$('.fv-m .seg-b', host), function (b) { return +b.dataset.m === mode; });
      var box = $('.fv-in', host);
      if (!mode) {
        box.innerHTML = chart();
        $$('[data-i]', box).forEach(function (b) { b.addEventListener('click', function () { i = +b.dataset.i; var f = b.tagName === 'BUTTON'; paint(); if (f) $('.fv-ts button[data-i="' + i + '"]', host).focus({ preventScroll: true }); }); });
      } else {
        box.innerHTML = SL.map(function (s) { return '<div class="hm-row"><label for="' + P + s[0] + '"><b>' + s[1] + '</b></label><output for="' + P + s[0] + '"></output><input type="range" class="rng-neu" id="' + P + s[0] + '" data-k="' + s[0] + '" min="' + s[3] + '" max="' + s[4] + '" step="' + s[5] + '" value="' + own[s[0]] + '"></div>'; }).join('');
        SL.forEach(function (s) { var n = $('[data-k="' + s[0] + '"]', box), o = $('output', n.parentNode); function lab() { o.textContent = (s[0] === 'nif' ? '−' : '') + own[s[0]].toLocaleString('en-US') + ' ' + s[2]; } lab(); n.addEventListener('input', function () { own[s[0]] = +n.value; lab(); calc(); }); });
      }
      calc();
    }
    $$('.fv-m .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { mode = +b.dataset.m; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 6) duo: two look-alikes side by side */
  function face(a) {
    var sk = '#f0c8a0', s = '<path d="M8 84C10 66 26 60 48 60S86 66 88 84Z" fill="#dbe7f3"/><circle cx="48" cy="34" r="26" fill="' + sk + '"/><path d="M22 32C18 4 78 4 74 32C70 16 26 16 22 32Z" fill="#5b3a29"/>';
    if (a === 'mg') s += '<g fill="#fff" stroke="#5b3a29" stroke-width="1.6"><ellipse cx="38" cy="36" rx="7" ry="6"/><ellipse cx="58" cy="36" rx="7" ry="6"/></g><circle cx="38" cy="38" r="3.4" fill="#222"/><circle cx="58" cy="38" r="3.4" fill="#222"/><path d="M30 36a8 7.4 0 0 1 16 0zM50 35a8 6 0 0 1 16 0z" fill="#d9a878" stroke="#5b3a29" stroke-width="1.6"/><path d="M41 52c4-1 10-1 14 1" stroke="#7a4b3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    else if (a === 'chol') s += '<g fill="#fff" stroke="#5b3a29" stroke-width="1.6"><ellipse cx="38" cy="35" rx="7" ry="6"/><ellipse cx="58" cy="35" rx="7" ry="6"/></g><circle cx="38" cy="35" r="1.3" fill="#222"/><circle cx="58" cy="35" r="1.3" fill="#222"/><path d="M40 51c4 3 12 3 16 0" stroke="#7a4b3a" stroke-width="2.4" fill="none" stroke-linecap="round"/><g fill="#4dabf7"><path d="M32 42c-3 4-3 6 0 6s3-2 0-6zM64 42c-3 4-3 6 0 6s3-2 0-6zM55 53c-4 6-4 9 0 9s4-3 0-9zM24 18c-3 4-3 6 0 6s3-2 0-6zM73 18c-3 4-3 6 0 6s3-2 0-6z"/></g>';
    else s += '<circle cx="38" cy="33" r="2.6" fill="#222"/><circle cx="58" cy="33" r="2.6" fill="#222"/><path d="M42 53c4-2 8-2 12 0" stroke="#7a4b3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + (a === 'flare' ? '<path d="M48 42C40 36 27 39 28 45C31 50 42 49 48 45C54 49 65 50 68 45C69 39 56 36 48 42Z" fill="#e03131" opacity=".7"/>' : '<path d="M52 53l24 -5" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M52 53l14 -3" stroke="#e03131" stroke-width="2.4" stroke-linecap="round"/><g stroke="#2b8a3e" stroke-width="2.2" fill="#b2f2bb"><circle cx="84" cy="16" r="6"/><path d="M84 6v4M84 22v4M74 16h4M90 16h4"/></g><path d="M28 43h9M59 43h9" stroke="#fa8072" stroke-width="4" stroke-linecap="round" opacity=".6"/>');
    return '<svg class="du-f" viewBox="0 0 96 84" aria-hidden="true">' + s + '</svg>';
  }
  function Duo(host, data) {
    var D = data.duo, open = -1;
    host.classList.add('hm', 'du');
    host.innerHTML = (D.title ? '<h3 class="eyebrow du-t">' + icon(D.icon || 'grid') + ' ' + esc(D.title) + '</h3>' : '') + '<div class="card du-c"><div class="du-h">' + D.cols.map(function (c) { return '<div style="--dc:' + c.color + '">' + face(c.art) + '<span><b>' + esc(c.label) + '</b><small>' + esc(c.sub) + '</small></span></div>'; }).join('') + '</div>' + D.rows.map(function (r, i) {
      return '<div class="du-r"><button type="button" aria-expanded="false" data-i="' + i + '"><span class="du-l">' + (r.icon ? icon(r.icon) : '') + esc(r.label) + '<i aria-hidden="true">why?</i></span>' + r.cells.map(function (c, k) { return '<span class="du-x" style="--dc:' + D.cols[k].color + '">' + c + '</span>'; }).join('') + '</button><p hidden>' + r.why + '</p></div>';
    }).join('') + '</div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    $$('.du-r button', host).forEach(function (b) { b.addEventListener('click', function () {
      var i = +b.dataset.i; open = open === i ? -1 : i;
      $$('.du-r', host).forEach(function (r, k) { r.classList.toggle('on', k === open); $('button', r).setAttribute('aria-expanded', k === open ? 'true' : 'false'); $('p', r).hidden = k !== open; });
    }); });
  }

  S.register('o2run', O2Run, 'o2run');
  S.register('hbcause', HbCause, 'hbcause');
  S.register('hbgoal', HbGoal, 'hbgoal');
  S.register('attack', Attack, 'attack');
  S.register('fvc', Fvc, 'fvc');
  S.register('duo', Duo, 'duo');
  window.HemeUI = { o2State: o2State, fvcState: fvcState };
})();
