/*!
 * OncUI — add-on components for ShockUI (assets/shock/shock.js), made for modules/hematology/myelosuppression.html and
 * oncologic-complications.html. Pure vanilla JS, no dependencies, offline. Load after shock.js (cardio.js, lesson.js, heme.js),
 * before the page data file; css: onc.css (uses a few .hm- classes from heme.css).
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   marrow    { lines:{wbc, plt, rbc}: each {label, unit, risk (short), stops:[numbers, high → low], zones:[{min, sev, tag, text (html)}] (descending min)},
 *               presets:[{label, v:[i, i, i] (stop index per line)}], note? }      Bone marrow factory with three valves.
 *   nadir     { start (day), days:[{d, anc, plt, hgb}] (interpolated), phases:[{to (day), sev, title, text (html)}], low:[from, to], note? }
 *   anc       { start:{wbc, seg, band}, presets:[{label, v:{wbc, seg, band}}], zones:[{min, sev, label, text (html)}] (descending min), note? }
 *               ANC = WBC (x1,000) × (segs % + bands %) ÷ 100.
 *   fever     { who (html), start (°C), text:{yes, held, wait, no, cold} (html), steps:[{when, title, icon, text (html)}], note? }
 *   pltline   { start, max, rows:[{label, icon, cut, yes (html), no (html), soft? (true: amber, not green, above the line)}], note? }   one platelet count, several cut-offs (v < cut)
 *   onco      { items:[{id, icon, sev, label, spot (body part id), title, signs:[html], first:[html], avoid? (html), link?:{label, href}}] (even number), note? }
 *               spots: brain, svc, heart, spine, kidney, bone, blood, all
 *   burst     { items:[{id:'k'|'p'|'u'|'ca', label, dir:'up'|'down', sev, title, text (html), do (html)}], note? }
 *   tlslab    { start:{before:{k, p, u, ca}, now:{...}}, presets:[{label, before, now, sick? (bool)}], text:{no, one, danger, lab, clin, soft} (html), note? }
 *   crs       { fever (label), bp:[4 labels], o2:[4 labels], grades:[5: none, 1-4] ({label, sev, text (html)}), noFever:{label, sev, text (html, {g} = grade by BP and oxygen alone)}, ice:{items:[{label, max, hint}], wake (label),
 *               seiz (label), grades:[5] ({label, sev, text (html)})}, note? }
 *
 * PUBLIC: window.OncUI = { anc, tls, crsGrade, iceGrade }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('OncUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, lerp = U.lerp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    soap: '<path d="M5 12h14v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M12 12V7M9 7h6M12 7V4h4"/>',
    burst: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    bone: '<path d="M8 16l8-8M6 14a2.5 2.5 0 1 0-1.5 4.5A2.5 2.5 0 1 0 10 18M14 6a2.5 2.5 0 1 1 5.5-.5A2.5 2.5 0 1 1 18 10"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function tile(l, v, u, sev) { return '<div class="hm-o" style="' + sevVars(sev) + '"><small>' + l + '</small><b>' + v + '</b>' + (u ? '<i>' + u + '</i>' : '') + '</div>'; }
  function num(v) { return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function zoneOf(z, v) { for (var i = 0; i < z.length; i++) if (v >= z[i].min - 1e-9) return z[i]; return z[z.length - 1]; }
  function fine(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }
  function say(node, sev, html) { node.setAttribute('style', sevVars(sev)); node.innerHTML = html; }
  function chips(list, label) { return '<div class="on-chips" role="group" aria-label="' + label + '">' + list.map(function (p, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>'; }
  function slider(id, label, min, max, step, v) {
    return '<div class="hm-row on-row"><label for="' + id + '">' + label + '</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"></div>';
  }

  /* ------------------------------------------------------------ 1) marrow: the factory with three valves */
  function cellSVG(k, x, y, s) {
    if (k === 'wbc') return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle class="mw-w" r="10"/><path class="mw-n" d="M-5 -2a3.5 3.5 0 1 1 5 -2a3.5 3.5 0 1 1 5 4a3.5 3.5 0 1 1 -6 3a3.5 3.5 0 1 1 -4 -5z"/></g>';
    if (k === 'plt') return '<ellipse class="mw-p" cx="' + x + '" cy="' + y + '" rx="' + 5 * s + '" ry="' + 3.6 * s + '"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle class="mw-r" r="9"/><circle class="mw-rc" r="4"/></g>';
  }
  var SPOT = [[-34, 0], [0, 14], [34, 2], [-18, 24], [18, 26], [-40, 22], [40, 24], [0, -8]];
  function marrowSVG(D, st, zn) {
    var s = '<path class="mw-b" d="M26 20C10 20 8 46 24 50C12 58 24 78 40 70H320C336 78 348 58 336 50C352 46 350 20 334 20C324 6 306 12 306 24H54C54 12 36 6 26 20Z"/>', i;
    for (i = 0; i < 15; i++) s += '<circle class="mw-h" cx="' + (52 + i * 18.5) + '" cy="' + (i % 2 ? 40 : 56) + '" r="4"/>';
    s += '<text class="on-t" x="180" y="52" text-anchor="middle">Bone marrow</text><rect class="mw-v" x="8" y="148" width="344" height="66" rx="18"/>';
    ['wbc', 'plt', 'rbc'].forEach(function (k, c) {
      var x = 66 + c * 114, n = D.lines[k].stops.length - 1, f = 1 - st[c] / n, cnt = Math.max(f > 0 ? 1 : 0, Math.round(f * 8)), j, z = zn[c];
      s += '<path class="mw-c" d="M' + (x - 13) + ' 72V148M' + (x + 13) + ' 72V148"/>';
      s += '<g transform="translate(' + x + ' 94) rotate(' + Math.round((1 - f) * 90) + ')"><path class="mw-g' + (f < 0.4 ? ' off' : '') + '" d="M0 -14V14M-14 0H14"/><circle class="mw-gc" r="6"/></g>';
      if (f > 0.1) for (j = 0; j < Math.ceil(f * 3); j++) s += '<g class="mw-fall" style="--dl:' + (-j * 0.5).toFixed(1) + 's">' + cellSVG(k, x, 116, 0.75) + '</g>';
      for (j = 0; j < cnt; j++) s += cellSVG(k, x + SPOT[j][0], 170 + SPOT[j][1], k === 'plt' ? 1.2 : 0.9);
      if (z.sev === 'critical') s += '<circle class="mw-al" cx="' + (x + 42) + '" cy="136" r="13"/><text class="mw-ax" x="' + (x + 42) + '" y="142" text-anchor="middle">!</text>';
    });
    return '<svg class="mw-svg" viewBox="0 0 360 220" role="img" aria-label="Bone marrow makes neutrophils, platelets and red cells. ' + zn.map(function (z) { return z.tag; }).join(', ') + '.">' + s + '</svg>';
  }
  function Marrow(host, data) {
    var D = data.marrow, K = ['wbc', 'plt', 'rbc'], st = [0, 0, 0], P = uid('mw'), last = 0;
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card hm-2"><div><div class="mw-fig"></div>' + chips(D.presets, 'Examples') + '</div><div>' + K.map(function (k, i) {
      var L = D.lines[k], n = L.stops.length - 1;
      return '<div class="mw-l" data-l="' + i + '">' + slider(P + i, '<b>' + esc(L.label) + '</b> <em class="mw-tag"></em>', 0, n, 1, n) + '</div>';
    }).join('') + '<div class="hm-tx" aria-live="polite"></div></div></div>' + fine(D);
    function paint() {
      var zn = K.map(function (k, i) { return zoneOf(D.lines[k].zones, D.lines[k].stops[st[i]]); });
      $('.mw-fig', host).innerHTML = marrowSVG(D, st, zn);
      $$('.mw-l', host).forEach(function (l, i) {
        var L = D.lines[K[i]], n = L.stops.length - 1;
        l.setAttribute('style', sevVars(zn[i].sev)); $('input', l).value = n - st[i];
        $('output', l).innerHTML = num(L.stops[st[i]]) + ' <small>' + esc(L.unit) + '</small>'; $('.mw-tag', l).textContent = zn[i].tag;
        $('input', l).setAttribute('aria-valuetext', num(L.stops[st[i]]) + ' ' + L.unit + ', ' + zn[i].tag);
      });
      say($('.hm-tx', host), zn[last].sev, '<b>' + esc(D.lines[K[last]].label) + ':</b> ' + zn[last].text);
      pressed($$('.on-chips .chip-b', host), function (b) { return D.presets[+b.dataset.i].v.join() === st.join(); });
    }
    $$('.mw-l input', host).forEach(function (r, i) { r.addEventListener('input', function () { last = i; st[i] = D.lines[K[i]].stops.length - 1 - r.value; paint(); }); });
    $$('.on-chips .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { var p = D.presets[+b.dataset.i]; st = p.v.slice(); last = p.show || 0; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 2) nadir: the 4 weeks after chemo */
  function Nadir(host, data) {
    var D = data.nadir, d = D.start, P = uid('nd'), Q = D.days, X = function (v) { return 14 + v / 28 * 332; };
    function at(day, k) { for (var i = 1; i < Q.length; i++) if (day <= Q[i].d) return lerp(Q[i - 1][k], Q[i][k], (day - Q[i - 1].d) / (Q[i].d - Q[i - 1].d)); return Q[Q.length - 1][k]; }
    function line(k) { var m = Q[0][k], s = ''; for (var i = 0; i <= 56; i++) s += (i ? 'L' : 'M') + X(i / 2).toFixed(1) + ' ' + (112 - clamp(at(i / 2, k) / m, 0, 1) * 86).toFixed(1); return s; }
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card hm-2"><div class="ond-fig"></div><div>' + slider(P, '<b>Day after chemo</b>', 0, 28, 1, d) + '<div class="hm-out ond-o"></div><div class="hm-tx" aria-live="polite"></div></div></div>' + fine(D);
    function paint() {
      var s = '<rect class="ond-low" x="' + X(D.low[0]) + '" y="12" width="' + (X(D.low[1]) - X(D.low[0])) + '" height="102"/><text class="ond-lt" x="' + X((D.low[0] + D.low[1]) / 2) + '" y="26" text-anchor="middle">lowest point</text><path class="ond-ax" d="M14 114H346"/>', ph, i;
      ['hgb', 'plt', 'anc'].forEach(function (k) { s += '<path class="ond-l ' + k + '" d="' + line(k) + '"/><circle class="ond-d ' + k + '" cx="' + X(d) + '" cy="' + (112 - clamp(at(d, k) / Q[0][k], 0, 1) * 86).toFixed(1) + '" r="6"/>'; });
      s += '<path class="ond-now" d="M' + X(d) + ' 30V114"/>';
      [0, 7, 14, 21, 28].forEach(function (v) { s += '<text class="on-s" x="' + X(v) + '" y="130" text-anchor="' + (v === 28 ? 'end' : v ? 'middle' : 'start') + '">' + (v ? v : 'day 0') + '</text>'; });
      $('.ond-fig', host).innerHTML = '<svg class="ond-svg" viewBox="0 0 360 136" role="img" aria-label="Blood counts fall after chemo, are lowest around day ' + D.low[0] + ' to ' + D.low[1] + ' and recover by week 3 to 4.">' + s + '</svg><p class="ond-key"><span class="anc">Neutrophils</span><span class="plt">Platelets</span><span class="hgb">Hemoglobin</span></p>';
      var a = Math.round(at(d, 'anc') / 50) * 50, p = Math.round(at(d, 'plt') / 5) * 5, h = at(d, 'hgb');
      $('output', host).textContent = 'Day ' + d;
      $('.ond-o', host).innerHTML = tile('ANC', num(a), 'cells/µL', a < 500 ? 'critical' : a < 1000 ? 'severe' : a < 1500 ? 'moderate' : 'normal') + tile('Platelets', p + ',000', 'per µL', p < 10 ? 'critical' : p < 50 ? 'severe' : p < 150 ? 'moderate' : 'normal') + tile('Hgb', h.toFixed(1), 'g/dL', h < 7 ? 'critical' : h < 10 ? 'moderate' : 'mild');
      for (i = 0; i < D.phases.length; i++) if (d <= D.phases[i].to) { ph = D.phases[i]; break; }
      say($('.hm-tx', host), ph.sev, '<b>' + esc(ph.title) + '</b> ' + ph.text);
    }
    $('input', host).addEventListener('input', function () { d = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 3) anc calculator */
  function anc(wbc, seg, band) { return Math.round(wbc * 1000 * (seg + band) / 100); }
  function Anc(host, data) {
    var D = data.anc, v = { wbc: D.start.wbc, seg: D.start.seg, band: D.start.band }, P = uid('an'), K = [['wbc', 'WBC', 0.1, 12, 0.1, ' × 10³/µL'], ['seg', 'Segs (neutrophils)', 0, 90, 1, '%'], ['band', 'Bands (young ones)', 0, 30, 1, '%']];
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card hm-2"><div>' + chips(D.presets, 'Examples') + K.map(function (k) { return slider(P + k[0], '<b>' + k[1] + '</b>', k[2], k[3], k[4], v[k[0]]); }).join('') + '</div><div><p class="oan-f"></p><div class="oan-b" aria-hidden="true"></div><div class="hm-tx" aria-live="polite"></div></div></div>' + fine(D);
    var B = [0, 100, 500, 1000, 1500];
    function pos(x) { for (var i = 1; i < B.length; i++) if (x < B[i]) return (i - 1 + (x - B[i - 1]) / (B[i] - B[i - 1])) * 20; return Math.min(99, 80 + (x - 1500) / 6500 * 20); }
    function paint() {
      var a = anc(v.wbc, v.seg, v.band), z = zoneOf(D.zones, a);
      K.forEach(function (k) { var r = $('#' + P + k[0], host); r.value = v[k[0]]; r.previousSibling.textContent = (k[0] === 'wbc' ? v.wbc.toFixed(1) : v[k[0]]) + k[5]; });
      $('.oan-f', host).innerHTML = '<span>' + num(v.wbc * 1000) + '</span> × <span>(' + v.seg + ' + ' + v.band + ')%</span> <strong>ANC ' + num(a) + '</strong>';
      $('.oan-b', host).innerHTML = D.zones.slice().reverse().map(function (q) { return '<i class="' + (q === z ? 'hit' : '') + '" style="' + sevVars(q.sev) + '"></i>'; }).join('') + [100, 500, 1000, 1500].map(function (t, i) { return '<u style="left:' + (i + 1) * 20 + '%">' + num(t) + '</u>'; }).join('') + '<em style="left:' + pos(a) + '%"></em>';
      say($('.hm-tx', host), z.sev, '<b>' + esc(z.label) + '</b> ' + z.text);
      pressed($$('.on-chips .chip-b', host), function (b) { var p = D.presets[+b.dataset.i].v; return p.wbc === v.wbc && p.seg === v.seg && p.band === v.band; });
    }
    K.forEach(function (k) { $('#' + P + k[0], host).addEventListener('input', function () { v[k[0]] = +this.value; if (v.seg + v.band > 100) v[k[0] === 'seg' ? 'band' : 'seg'] = 100 - v[k[0]]; paint(); }); });
    $$('.on-chips .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { var p = D.presets[+b.dataset.i].v; v = { wbc: p.wbc, seg: p.seg, band: p.band }; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 4) fever: is it a fever, then the first hour */
  function Fever(host, data) {
    var D = data.fever, t = D.start, held = false, cur = 0, P = uid('fv');
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card hm-2"><div><p class="ofe-w">' + D.who + '</p>' + slider(P, '<b>Oral temperature</b>', 35.5, 40, 0.1, t) + '<div class="on-chips"><button type="button" class="chip-b chip-sm ofe-h">' + icon('clock') + 'Still 38.0 or more after 1 h</button></div><div class="hm-tx ofe-v" aria-live="polite"></div></div>' +
      '<div><div class="ofe-bar" role="group" aria-label="The first hour">' + D.steps.map(function (s, i) { return '<button type="button" data-i="' + i + '"><small>' + esc(s.when) + '</small>' + icon(s.icon) + '<b>' + esc(s.title) + '</b></button>'; }).join('') + '</div><div class="hm-tx ofe-s" aria-live="polite"></div></div></div>' + fine(D);
    function paint() {
      var k = t >= 38.25 ? 'yes' : t >= 37.95 ? (held ? 'held' : 'wait') : t < 35.95 ? 'cold' : 'no';
      $('output', host).textContent = t.toFixed(1) + ' °C (' + (t * 1.8 + 32).toFixed(1) + ' °F)';
      pressed([$('.ofe-h', host)], function () { return held; });
      say($('.ofe-v', host), k === 'yes' || k === 'held' || k === 'cold' ? 'critical' : k === 'wait' ? 'moderate' : 'normal', D.text[k]);
      pressed($$('.ofe-bar button', host), function (b) { return +b.dataset.i === cur; });
      say($('.ofe-s', host), 'critical', D.steps[cur].text);
    }
    $('input', host).addEventListener('input', function () { t = +this.value; paint(); });
    $('.ofe-h', host).addEventListener('click', function () { held = !held; paint(); });
    $$('.ofe-bar button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) pltline: one count, several lines */
  function PltLine(host, data) {
    var D = data.pltline, v = D.start, P = uid('pl');
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card">' + slider(P, '<b>Platelets now</b>', 1, D.max, 1, v) + '<div class="opl-r" aria-live="polite"></div></div>' + fine(D);
    function paint() {
      $('output', host).textContent = num(v * 1000) + ' /µL';
      $('.opl-r', host).innerHTML = D.rows.map(function (r) {
        var hit = v < r.cut;
        return '<div class="opl-i" style="' + sevVars(hit ? 'critical' : r.soft ? 'moderate' : 'normal') + '">' + icon(r.icon) + '<b>' + esc(r.label) + '</b><span class="opl-t"><i style="width:' + r.cut / D.max * 100 + '%"></i><em style="left:' + v / D.max * 100 + '%"></em></span><small><b>' + (hit ? 'Below ' : 'Line: ') + num(r.cut * 1000) + '.</b> ' + (hit ? r.yes : r.no) + '</small></div>';
      }).join('');
    }
    $('input', host).addEventListener('input', function () { v = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 6) onco: tap the emergency */
  function oncoSVG(sp) {
    function o(k) { return sp === k || (sp === 'all' && k !== 'spine') ? ' on' : ''; }
    return '<svg class="ooc-svg" viewBox="0 0 130 300" aria-hidden="true"><path class="ooc-l" d="M52 176L48 288M78 176L82 288"/><path class="ooc-a" d="M36 82L18 172M94 82L112 172"/><rect class="ooc-b" x="34" y="66" width="62" height="118" rx="22"/><rect class="ooc-b" x="55" y="50" width="20" height="24"/><circle class="ooc-b" cx="65" cy="32" r="25"/>' +
      '<path class="ooc-o brain' + o('brain') + '" d="M46 30c0-20 38-20 38 0 0 8-6 9-19 9s-19-1-19-9z"/>' +
      '<path class="ooc-o spine' + o('spine') + '" d="M61 60h8v6h-8zM61 69h8v6h-8zM61 132h8v6h-8zM61 141h8v6h-8zM61 150h8v6h-8zM61 159h8v6h-8z"/>' +
      '<path class="ooc-o lung' + o('all') + '" d="M55 82C42 84 40 104 41 124C50 128 55 122 55 112ZM75 82C88 84 90 104 89 124C80 128 75 122 75 112Z"/>' +
      '<path class="ooc-o svc' + o('svc') + '" d="M53 68L60 78V100h7V78L77 68l-4-4-9 8-7-8z"/>' +
      '<path class="ooc-o heart' + o('heart') + '" d="M66 128C50 116 52 98 61 98C65 98 66 102 66 103C66 102 68 98 72 98C82 98 82 116 66 128Z"/>' +
      '<path class="ooc-o kid' + o('kidney') + '" d="M49 138c-8 1-8 24 1 25 6 0 5-6 4-12s2-13-5-13zM81 138c8 1 8 24-1 25-6 0-5-6-4-12s-2-13 5-13z"/>' +
      '<path class="ooc-o bone' + o('bone') + '" d="M51 196L49 250M79 196L81 250"/>' +
      '<g class="ooc-o blood' + o('blood') + '"><circle cx="24" cy="140" r="6"/><circle cx="21" cy="158" r="6"/><circle cx="106" cy="140" r="6"/><circle cx="109" cy="158" r="6"/></g></svg>';
  }
  function Onco(host, data) {
    var D = data.onco, cur = 0, n = D.items.length / 2;
    function btn(t, i) { return '<button type="button" class="ooc-p" data-i="' + i + '" style="' + sevVars(t.sev) + '">' + icon(t.icon) + '<span>' + esc(t.label) + '</span></button>'; }
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card hm-2"><div class="ooc-m" role="group" aria-label="Pick an emergency"><div>' + D.items.slice(0, n).map(btn).join('') + '</div><div class="ooc-f"></div><div>' + D.items.slice(n).map(function (t, i) { return btn(t, i + n); }).join('') + '</div></div><div class="ooc-c" aria-live="polite"></div></div>' + fine(D);
    function paint() {
      var t = D.items[cur], li = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
      pressed($$('.ooc-p', host), function (b) { return +b.dataset.i === cur; });
      $('.ooc-f', host).innerHTML = oncoSVG(t.spot);
      $('.ooc-c', host).setAttribute('style', sevVars(t.sev));
      $('.ooc-c', host).innerHTML = '<h3>' + esc(t.title) + '</h3><div class="ooc-2"><div><h4>' + icon('eye') + 'You see</h4>' + li(t.signs) + '</div><div><h4>' + icon('check') + 'Do first</h4>' + li(t.first) + '</div></div>' + (t.avoid ? '<p class="ooc-x">' + icon('x') + '<span>' + t.avoid + '</span></p>' : '') + (t.link ? '<p class="ooc-k"><a href="' + esc(t.link.href) + '">' + esc(t.link.label) + icon('right') + '</a></p>' : '');
    }
    $$('.ooc-p', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 7) burst: what spills out, and whom it hurts */
  function strip(o, label) {
    var d = '', i, t, y, g = function (m, w) { return Math.exp(-(t - m) * (t - m) / (2 * w * w)); };
    for (i = 0; i <= 160; i++) { t = (i / 160 * 2) % 1; y = o.p * g(0.12, 0.022) - 0.1 * g(0.25 - o.w, 0.008 + o.w / 3) + g(0.27, 0.011 + o.w) - 0.22 * g(0.3 + o.w * 1.6, 0.01 + o.w / 2) + o.t * g(o.at, o.tw); d += (i ? 'L' : 'M') + i + ' ' + (46 - y * 34).toFixed(1); }
    return '<figure><svg viewBox="0 0 160 60" aria-hidden="true"><path class="obs-e" d="' + d + '"/></svg><figcaption>' + label + '</figcaption></figure>';
  }
  var ST = {
    nl: { p: 0.12, w: 0, t: 0.26, at: 0.52, tw: 0.045 }, tall: { p: 0.07, w: 0, t: 0.85, at: 0.5, tw: 0.026 }, wide: { p: 0, w: 0.035, t: 0.75, at: 0.56, tw: 0.05 }, long: { p: 0.12, w: 0, t: 0.28, at: 0.71, tw: 0.042 }
  };
  function burstSVG(id) {
    var s = '', i, a, C = { k: '#7048e8', p: '#e8590c', u: '#c79200', ca: '#1971c2' }, L = { k: 'K⁺', p: 'PO₄', u: 'UA', ca: 'Ca' }, heart = id === 'k' || id === 'ca';
    for (i = 0; i < 12; i++) { a = i * 30 * Math.PI / 180; s += '<path class="obs-w" d="M' + (84 + Math.cos(a - 0.17) * 52).toFixed(1) + ' ' + (84 + Math.sin(a - 0.17) * 52).toFixed(1) + 'L' + (84 + Math.cos(a) * (i % 2 ? 60 : 68)).toFixed(1) + ' ' + (84 + Math.sin(a) * (i % 2 ? 60 : 68)).toFixed(1) + 'L' + (84 + Math.cos(a + 0.17) * 52).toFixed(1) + ' ' + (84 + Math.sin(a + 0.17) * 52).toFixed(1) + '"/>'; }
    s += '<circle class="obs-c" cx="84" cy="84" r="46"/><circle class="obs-n" cx="76" cy="90" r="20"/><text class="on-t" x="84" y="164" text-anchor="middle">Cancer cell bursts</text>';
    function dot(x, y, k, dim) { return '<g class="' + (dim ? 'obs-dim' : '') + '"><circle cx="' + x + '" cy="' + y + '" r="14" fill="' + C[k] + '"/><text class="obs-l" x="' + x + '" y="' + (y + 4) + '" text-anchor="middle">' + L[k] + '</text></g>'; }
    ['k', 'p', 'u'].forEach(function (k, n) { if (id === 'ca' && k === 'u') return; var on = k === id || (id === 'ca' && k === 'p'); for (var j = 0; j < (on ? 3 : 1); j++) s += dot(166 + j * 31, 34 + n * 46, k, !on); });
    if (id === 'ca') s += dot(182, 112, 'ca') + dot(213, 112, 'ca') + '<text class="on-s" x="202" y="146" text-anchor="middle">phosphate grabs Ca</text>';
    if (heart) s += '<path class="obs-heart" d="M298 124C258 98 258 62 280 56C292 53 297 62 298 68C299 62 304 53 316 56C338 62 338 98 298 124Z"/><text class="on-t" x="298" y="164" text-anchor="middle">Heart' + (id === 'ca' ? ', nerves' : '') + '</text>';
    else { s += '<path class="obs-kid" d="M288 40C254 44 254 126 292 130C318 132 310 106 306 88C302 68 322 38 288 40Z"/>'; for (i = 0; i < 6; i++) s += '<path fill="' + C[id] + '" stroke="#fff" d="M' + (276 + (i % 2) * 16) + ' ' + (62 + i * 10) + 'l6 -8 6 8 -6 6z"/>'; s += '<text class="on-t" x="292" y="164" text-anchor="middle">Kidney clogs</text>'; }
    return '<svg class="obs-svg" viewBox="0 0 360 172" aria-hidden="true">' + s + '</svg>';
  }
  function Burst(host, data) {
    var D = data.burst, cur = 0;
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card hm-2"><div><div class="seg seg-sm obs-seg" role="group" aria-label="What changes">' + D.items.map(function (t, i) { return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(t.sev) + '"><b>' + esc(t.label) + ' <span aria-hidden="true">' + (t.dir === 'up' ? '▲' : '▼') + '</span></b><small>' + (t.dir === 'up' ? 'up' : 'down') + '</small></button>'; }).join('') + '</div><div class="obs-f"></div></div><div class="obs-x" aria-live="polite"></div></div>' + fine(D);
    function paint() {
      var t = D.items[cur], sv = sevVars(t.sev);
      pressed($$('.seg-b', host), function (b) { return +b.dataset.i === cur; });
      $('.obs-f', host).innerHTML = burstSVG(t.id);
      $('.obs-x', host).innerHTML = (t.id === 'k' ? '<div class="obs-s">' + strip(ST.nl, 'normal') + strip(ST.tall, 'tall, narrow T') + strip(ST.wide, 'wide QRS, no P: <b>danger</b>') + '</div>' : t.id === 'ca' ? '<div class="obs-s two">' + strip(ST.nl, 'normal') + strip(ST.long, '<b>long QT</b>: late T wave') + '</div>' : '') +
        '<div class="hm-tx" style="' + sv + '"><b>' + esc(t.title) + '</b> ' + t.text + '</div><p class="obs-do">' + icon('check') + '<span>' + t.do + '</span></p>';
    }
    $$('.seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 8) tlslab: laboratory criteria checker */
  var TL = [['k', 'Potassium', 'mEq/L', 2.5, 9, 6, 1], ['p', 'Phosphorus', 'mg/dL', 1.5, 14, 4.5, 1], ['u', 'Uric acid', 'mg/dL', 1, 20, 8, 1], ['ca', 'Calcium', 'mg/dL', 5, 11, 7, -1]];
  function tls(before, now) {
    var n = 0, abs = 0, r = {};
    TL.forEach(function (q) {
      var k = q[0], ch = (now[k] - before[k]) / before[k] * 100, a = q[6] > 0 ? now[k] >= q[5] - 1e-9 : now[k] <= q[5] + 1e-9, c = q[6] > 0 ? ch >= 25 - 1e-6 : ch <= -25 + 1e-6;
      r[k] = { change: ch, abs: a, pct: c, hit: a || c }; if (a || c) n++; if (a) abs++;
    });
    return { rows: r, n: n, abs: abs, lab: n >= 2 };
  }
  function TlsLab(host, data) {
    var D = data.tlslab, b4 = Object.assign({}, D.start.before), now = Object.assign({}, D.start.now), mode = 'now', sick = !!D.start.sick, P = uid('tl');
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card">' + chips(D.presets, 'Examples') + '<div class="seg seg-sm otl-m" role="group" aria-label="Which value the sliders change"><button type="button" class="seg-b" data-m="before"><b>Before</b></button><button type="button" class="seg-b" data-m="now"><b>Now</b></button></div><div class="otl-g">' + TL.map(function (q) {
      return '<div class="otl-r" data-k="' + q[0] + '">' + slider(P + q[0], '<b>' + q[1] + '</b> <small>' + (q[6] > 0 ? '≥ ' : '≤ ') + q[5] + '</small>', q[3], q[4], 0.1, now[q[0]]) + '<p class="otl-x"></p></div>';
    }).join('') + '</div><div class="on-chips"><button type="button" class="chip-b chip-sm otl-s">' + icon('warn') + 'Creatinine ≥ 1.5 × upper normal, arrhythmia or seizure</button></div><div class="hm-tx" aria-live="polite"></div></div>' + fine(D);
    function paint() {
      var R = tls(b4, now), v = mode === 'now' ? now : b4, bad = R.rows.k.abs || R.rows.ca.abs, key = R.n < 2 ? (sick || bad ? 'danger' : R.n ? 'one' : 'no') : sick ? 'clin' : R.abs < 2 && !bad ? 'soft' : 'lab';
      pressed($$('.otl-m .seg-b', host), function (b) { return b.dataset.m === mode; }); pressed([$('.otl-s', host)], function () { return sick; });
      TL.forEach(function (q) {
        var k = q[0], w = $('.otl-r[data-k="' + k + '"]', host), r = R.rows[k], c = Math.round(r.change);
        w.setAttribute('style', sevVars(r.hit ? 'critical' : 'normal')); $('input', w).value = v[k];
        $('output', w).innerHTML = '<span class="' + (mode === 'before' ? 'ed' : '') + '">' + b4[k].toFixed(1) + '</span> → <span class="' + (mode === 'now' ? 'ed' : '') + '">' + now[k].toFixed(1) + '</span>';
        $('.otl-x', w).innerHTML = (r.hit ? '<b>✓ counts</b> ' + (r.abs ? 'past the line' : 'by change only') : 'does not count') + ' · ' + (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c) + '%';
      });
      var low = v.k < 3; // a low K is not tumor lysis, but it must never read as all clear
      say($('.hm-tx', host), key === 'no' ? (low ? 'critical' : 'normal') : key === 'one' || key === 'soft' ? (low ? 'critical' : 'moderate') : 'critical', '<b>' + R.n + ' of 4.</b> ' + D.text[key] + (low && D.text.lowk ? ' ' + D.text.lowk : ''));
      pressed($$('.on-chips .chip-b[data-i]', host), function (b) { var p = D.presets[+b.dataset.i]; return JSON.stringify([p.before, p.now, !!p.sick]) === JSON.stringify([b4, now, sick]); });
    }
    TL.forEach(function (q) { $('#' + P + q[0], host).addEventListener('input', function () { (mode === 'now' ? now : b4)[q[0]] = Math.round(this.value * 10) / 10; paint(); }); });
    $$('.otl-m .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; paint(); }); });
    $('.otl-s', host).addEventListener('click', function () { sick = !sick; paint(); });
    $$('.on-chips .chip-b[data-i]', host).forEach(function (b) { b.addEventListener('click', function () { var p = D.presets[+b.dataset.i]; b4 = Object.assign({}, p.before); now = Object.assign({}, p.now); sick = !!p.sick; mode = 'now'; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 9) crs: cytokine storm grade and the 10-point brain check */
  function crsGrade(fever, bp, o2) { return fever ? 1 + Math.max(bp, o2) : 0; }
  function iceGrade(s, asleep, seiz) { return asleep ? 4 : Math.max(seiz ? 3 : 0, s >= 10 ? 0 : s >= 7 ? 1 : s >= 3 ? 2 : 3); }
  function Crs(host, data) {
    var D = data.crs, tab = 0, fever = true, bp = 0, o2 = 0, I = D.ice, sc = I.items.map(function (q) { return q.max; }), asleep = false, seiz = false;
    host.classList.add('hm', 'on');
    host.innerHTML = '<div class="card"><div class="seg seg-sm" role="group" aria-label="Which check">' + ['CRS: the body', 'ICANS: the brain'].map(function (t, i) { return '<button type="button" class="seg-b ocr-t" data-i="' + i + '" style="' + sevVars('critical') + '"><b>' + t + '</b></button>'; }).join('') + '</div><div class="hm-2 ocr-g"><div class="ocr-i"></div><div class="ocr-o"><div class="ocr-n"></div><div class="hm-tx" aria-live="polite"></div></div></div></div>' + fine(D);
    function opts(name, list, v, lab) { return '<p class="ocr-h">' + lab + '</p><div class="ocr-op" role="group" aria-label="' + lab + '">' + list.map(function (t, i) { return '<button type="button" data-n="' + name + '" data-v="' + i + '" aria-pressed="' + (i === v) + '">' + esc(t) + '</button>'; }).join('') + '</div>'; }
    function paint() {
      pressed($$('.ocr-t', host), function (b) { return +b.dataset.i === tab; });
      var g, G, sum = sc.reduce(function (a, b) { return a + b; }, 0), box = $('.ocr-i', host), act = document.activeElement, key = box.contains(act) && act.dataset.n ? '[data-n="' + act.dataset.n + '"][data-v="' + act.dataset.v + '"]' : '';
      if (!tab) {
        box.innerHTML = '<div class="on-chips"><button type="button" class="chip-b chip-sm" data-n="fever" data-v="1" aria-pressed="' + fever + '">' + icon('thermo') + esc(D.fever) + '</button></div>' + opts('bp', D.bp, bp, 'Blood pressure') + opts('o2', D.o2, o2, 'Oxygen');
        g = crsGrade(fever, bp, o2); G = D.grades[g];
        if (!fever && (bp || o2)) { G = { label: D.noFever.label, sev: D.noFever.sev, text: D.noFever.text.replace('{g}', crsGrade(true, bp, o2)) }; g = '?'; }
      } else {
        box.innerHTML = I.items.map(function (q, i) { var b = ''; for (var k = 0; k <= q.max; k++) b += '<button type="button" data-n="i' + i + '" data-v="' + k + '" aria-pressed="' + (sc[i] === k) + '" aria-label="' + esc(q.label) + ': ' + k + ' of ' + q.max + '"' + (asleep ? ' disabled' : '') + '>' + k + '</button>'; return '<div class="oic-r"><span><b>' + esc(q.label) + '</b><small>' + esc(q.hint) + '</small></span><span class="oic-b">' + b + '</span></div>'; }).join('') +
          '<div class="on-chips"><button type="button" class="chip-b chip-sm" data-n="wake" data-v="1" aria-pressed="' + asleep + '">' + esc(I.wake) + '</button><button type="button" class="chip-b chip-sm" data-n="seiz" data-v="1" aria-pressed="' + seiz + '">' + esc(I.seiz) + '</button></div>';
        g = iceGrade(sum, asleep, seiz); G = I.grades[g];
      }
      $('.ocr-n', host).setAttribute('style', sevVars(G.sev));
      $('.ocr-n', host).innerHTML = (tab ? '<span><small>Score</small><b>' + (asleep ? '–' : sum) + '</b><small>of 10</small></span>' : '') + '<span><small>' + (tab ? 'ICANS' : 'CRS') + ' grade</small><b>' + g + '</b></span>';
      say($('.hm-tx', host), G.sev, '<b>' + esc(G.label) + '</b> ' + G.text);
      if (key) { var f = $(key, box); if (f) f.focus(); }
    }
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('ocr-t')) tab = +b.dataset.i;
      else if (b.dataset.n === 'fever') fever = !fever; else if (b.dataset.n === 'bp') bp = +b.dataset.v; else if (b.dataset.n === 'o2') o2 = +b.dataset.v;
      else if (b.dataset.n === 'wake') asleep = !asleep; else if (b.dataset.n === 'seiz') seiz = !seiz; else if (b.dataset.n) sc[+b.dataset.n.slice(1)] = +b.dataset.v; else return;
      paint();
    });
    paint();
  }

  var reg = S.register;
  reg('marrow', Marrow, 'marrow'); reg('nadir', Nadir, 'nadir'); reg('anc', Anc, 'anc'); reg('fever', Fever, 'fever'); reg('pltline', PltLine, 'pltline');
  reg('onco', Onco, 'onco'); reg('burst', Burst, 'burst'); reg('tlslab', TlsLab, 'tlslab'); reg('crs', Crs, 'crs');
  window.OncUI = { anc: anc, tls: tls, crsGrade: crsGrade, iceGrade: iceGrade };
})();
