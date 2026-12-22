/*!
 * RrtUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/rapid-response-sepsis.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in rrt.css (after ngt.css, foley.css). All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   rrfind   { ask, spots:[{id, x, y, label, tag, sev, text (html)}], done (html) }     patient in bed, 340 x 330
 *   rrtrend  { pts:[{who, label, rows:[{t, rr, spo2, o2 (bool), hr, sbp, dbp, tc, alert (bool), note}] x4, best (row index), early, right, late (html)}] }
 *            the early warning score under each column is computed by news()
 *   rrnews   { start:{...}, presets:[{label, v:{rr, spo2, o2, s2, hr, sbp, tc, alert}}], bands:{zero, low, single, mid, high} (html), s2 (html), note (html) }
 *   rrscores { who (html), tools:[{name, got, max, need, ok, text (html)}], note (html) }
 *   rrfive   { tabs:[{id, icon, label, steps:[{icon, t, d (html)}] x4, ask (html)}] }
 *   rrsep    { items:[{who, clue (html), inf (bool), org (bool), name, why (html)}], done (html) }   two yes / no questions, then the verdict
 *   rrhour   { who (html), acts:[{id, icon, label, min, core?: true, text (html)}], over (html), order (html), good (html), trap (html), note (html) }
 *   rrnums   { rows:[{icon, big, label, text (html)}], start (kg), note (html) }       30 mL/kg slider
 *
 * PUBLIC: window.RrtUI = { news({rr, spo2, o2, s2, hr, sbp, tc, alert}) -> {parts:{}, total, three} }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('RrtUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    rrtrend: '<path d="M3 20h18M3 20V4"/><path d="M6 15l4-3 3 2 6-8M15 6h4v4"/>',
    rrcalc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>',
    rrbug: '<circle cx="12" cy="13" r="5"/><path d="M12 8V4M7 13H3M21 13h-4M8 9L5 6M16 9l3-3M8 17l-3 3M16 17l3 3"/>',
    rrmask: '<path d="M12 3c5 0 8 2 8 6 0 7-4 12-8 12S4 16 4 9c0-4 3-6 8-6z"/><path d="M8 10h2M14 10h2M9 16h6"/>',
    rrtube: '<path d="M9 2h6M10 2v15a2 2 0 0 0 4 0V2M10 10h4"/>',
    rrpill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    rrecg: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M5 12h3l2-4 3 8 2-4h4"/>',
    rrchair: '<path d="M6 3v11h11M6 14v7M17 14v7M6 9h6"/>',
    rrpress: '<path d="M7 3v7l-3 4 4 6h9l2-8V8M10 9V3M13 9V3M16 9V4"/>',
    rrwrite: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4M12 21h9"/>',
    rrmove: '<path d="M2 17h13V8H2zM15 11h4l3 3v3h-7"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
    rrtalk: '<path d="M3 4h18v12H10l-5 4v-4H3z"/><path d="M7 9h10M7 12h6"/>',
    rrold: '<circle cx="10" cy="5" r="3"/><path d="M10 8c-3 2-3 6-2 9l-1 4M9 14l4 3v4M10 10l5 3M17 12v9"/>',
    rrcold: '<path d="M12 2v20M3 7l18 10M21 7L3 17M9 4l3 3 3-3M9 20l3-3 3 3"/>',
    rrshield: '<path d="M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5z"/><path d="M8 8l8 8"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function keyTap(host, sel, fn) { $$(sel, host).forEach(function (g) { g.addEventListener('click', function () { fn(g); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(g); } }); }); }
  function map(s, d) { return Math.round(d + (s - d) / 3); }
  function degF(c) { return (c * 9 / 5 + 32).toFixed(1); }

  /* NEWS2 points (Royal College of Physicians, 2017) */
  function news(v) {
    var p = {}, o = v.spo2, t = Math.round(v.tc * 10) / 10;
    p.rr = v.rr <= 8 ? 3 : v.rr <= 11 ? 1 : v.rr <= 20 ? 0 : v.rr <= 24 ? 2 : 3;
    p.spo2 = v.s2 ? (o <= 83 ? 3 : o <= 85 ? 2 : o <= 87 ? 1 : (o <= 92 || !v.o2) ? 0 : o <= 94 ? 1 : o <= 96 ? 2 : 3) : (o <= 91 ? 3 : o <= 93 ? 2 : o <= 95 ? 1 : 0);
    p.o2 = v.o2 ? 2 : 0;
    p.sbp = v.sbp <= 90 ? 3 : v.sbp <= 100 ? 2 : v.sbp <= 110 ? 1 : v.sbp <= 219 ? 0 : 3;
    p.hr = v.hr <= 40 ? 3 : v.hr <= 50 ? 1 : v.hr <= 90 ? 0 : v.hr <= 110 ? 1 : v.hr <= 130 ? 2 : 3;
    p.alert = v.alert ? 0 : 3;
    p.tc = t <= 35 ? 3 : t <= 36 ? 1 : t <= 38 ? 0 : t <= 39 ? 1 : 2;
    var sum = 0, three = false; Object.keys(p).forEach(function (k) { sum += p[k]; if (p[k] === 3) three = true; });
    return { parts: p, total: sum, three: three };
  }
  function band(r) { return r.total >= 7 ? 'high' : r.total >= 5 ? 'mid' : r.three ? 'single' : r.total ? 'low' : 'zero'; }
  var BSEV = { zero: 'normal', low: 'info', single: 'moderate', mid: 'severe', high: 'critical' };

  /* ------------------------------------------------------------ 1) not right yet: tap the patient */
  function room() {
    return '<rect class="rr-bg" width="340" height="330" rx="14"/><rect class="rr-bed" x="78" y="48" width="184" height="270" rx="14"/><rect class="rr-pil" x="112" y="56" width="116" height="62" rx="14"/>' +
      '<path class="rr-limb" d="M126 150L108 222M214 150L232 222M150 226L146 306M190 226L194 306"/><path class="rr-gn" d="M128 142C142 130 198 130 212 142L208 234H132Z"/><path class="rr-gl" d="M150 150v70M190 150v70"/>' +
      '<path class="rr-skin" d="M160 112h20v22h-20z"/><ellipse class="rr-skin" cx="170" cy="92" rx="24" ry="28"/><path class="rr-hr" d="M146 90C144 50 196 50 194 90C188 74 178 70 170 71S152 74 146 90Z"/><path class="rr-face" d="M155 84l8 3M185 84l-8 3M157 92h5M178 92h5M170 92v9M164 110q6-5 12 0"/>' +
      '<path class="rr-sw" d="M150 78q-3 5 0 7q3-2 0-7zM191 76q-3 5 0 7q3-2 0-7z"/><path class="rr-can" d="M146 96C156 104 184 104 194 96M170 104v4M194 96C214 104 236 84 262 74L292 66"/><rect class="rr-o2" x="288" y="42" width="24" height="44" rx="6"/><text x="300" y="36" text-anchor="middle">O₂</text>' +
      '<path class="rr-sh" d="M124 246C150 238 190 238 216 246L218 262C190 256 150 256 122 262Z"/><g class="rr-mot"><circle cx="142" cy="270" r="4"/><circle cx="150" cy="277" r="5"/><circle cx="143" cy="284" r="3.500"/><circle cx="196" cy="270" r="4"/><circle cx="189" cy="278" r="5"/><circle cx="198" cy="284" r="3.500"/></g>' +
      '<path class="rr-fol" d="M170 236C176 260 170 296 210 306C240 312 268 296 280 284"/><path class="rr-bag" d="M266 268h34v38a8 8 0 0 1-8 8h-18a8 8 0 0 1-8-8z"/><path class="rr-pee" d="M268 300h30v6a6 6 0 0 1-6 6h-18a6 6 0 0 1-6-6z"/>' +
      '<rect class="rr-mon" x="10" y="42" width="60" height="66" rx="8"/><path class="rr-wv" d="M16 62h8l3-9 5 17 4-8h28"/><path class="rr-w2" d="M16 86c6-10 10-10 14 0s8 10 14 0 8-10 14 0 6 6 6 6"/>' +
      '<path class="rr-fast" d="M112 158q-9 10 0 20M104 152q-13 16 0 32M228 158q9 10 0 20M236 152q13 16 0 32"/>';
  }
  function Find(host, data) {
    var D = data.rrfind, on = {}, N = D.spots.length;
    host.classList.add('ngt', 'rr');
    host.innerHTML = '<div class="card"><p class="ngt-q">' + esc(D.ask) + '</p><div class="rr-rm"></div><div class="rr-ft" aria-live="polite"></div></div>';
    function paint(id) {
      $('.rr-rm', host).innerHTML = '<svg class="rr-svg" viewBox="0 0 340 330" role="group" aria-label="Patient in bed, seen from above">' + room() + D.spots.map(function (p, i) { return '<g class="rr-pin' + (on[p.id] ? ' on' : '') + (p.id === id ? ' cur' : '') + '" data-p="' + p.id + '" tabindex="0" role="button" aria-pressed="' + !!on[p.id] + '" aria-label="' + (on[p.id] ? esc(p.label) : 'Look here, spot ' + (i + 1)) + '"><circle class="rr-hit" cx="' + p.x + '" cy="' + p.y + '" r="23"/><circle class="rr-pc" cx="' + p.x + '" cy="' + p.y + '" r="13"/><text x="' + p.x + '" y="' + (p.y + 5) + '" text-anchor="middle">' + (on[p.id] ? i + 1 : '?') + '</text></g>'; }).join('') + '</svg>';
      var n = Object.keys(on).length, p = id && D.spots.filter(function (x) { return x.id === id; })[0];
      $('.rr-ft', host).innerHTML = (p ? '<div class="rr-say" style="' + sevVars(p.sev) + '"><em>' + esc(p.tag) + '</em><b>' + esc(p.label) + '</b><p>' + p.text + '</p></div>' : '') + (n === N ? verdict('severe', D.done) : '<p class="rr-ct"><b>' + n + '</b> of ' + N + ' found</p>');
      keyTap(host, '.rr-pin', function (g) { var k = g.dataset.p; on[k] = 1; paint(k); $('.rr-pin[data-p="' + k + '"]', host).focus({ preventScroll: true }); });
    }
    paint();
  }

  /* ------------------------------------------------------------ 2) trend detective */
  var ROWS = [['rr', 'Breaths'], ['spo2', 'SpO₂'], ['hr', 'Heart'], ['bp', 'BP'], ['mind', 'Mind']];
  function Trend(host, data) {
    var D = data.rrtrend, w = 0, at, called;
    host.classList.add('ngt', 'rr');
    host.innerHTML = '<div class="card"><div class="ngt-22" role="group" aria-label="Patient">' + D.pts.map(function (p, i) { return '<button type="button" class="chip-b" data-w="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="rr-td"></div></div>';
    function mark(k, r, r0) { // colour by that vital's own points; BP also marks a clear fall
      var n = news(r).parts, v = k === 'bp' ? n.sbp : k === 'mind' ? n.alert : n[k];
      if (k === 'spo2') v = Math.max(v, n.o2); if (k === 'mind' && r.alert && r.mind !== 'calm') v = 1; return v;
    }
    function line(P) {
      var x = function (i) { return 48 + i * 81; }, s = '<rect class="rr-bg" width="340" height="118" rx="12"/>', a = [], h = [], i, r;
      for (i = 0; i <= at; i++) { r = P.rows[i]; a.push(x(i) + ' ' + (104 - (r.rr - 12) * 3.2)); h.push(x(i) + ' ' + (92 - (r.hr - 70) * 1.15)); }
      s += '<path class="rr-g" d="M20 104H320"/><path class="rr-lh" d="M' + h.join('L') + '"/><path class="rr-lr" d="M' + a.join('L') + '"/>';
      a.forEach(function (q, j) { var c = q.split(' '); s += '<circle class="rr-dr" cx="' + c[0] + '" cy="' + c[1] + '" r="5"/>'; c = h[j].split(' '); s += '<circle class="rr-dh" cx="' + c[0] + '" cy="' + c[1] + '" r="4"/>'; });
      return '<svg class="rr-svg" viewBox="0 0 340 118" role="img" aria-label="Breathing rate and heart rate over time">' + s + '</svg><ul class="rr-lg"><li class="r">breaths</li><li class="h">heart rate</li></ul>';
    }
    function paint() {
      var P = D.pts[w], n = at + 1, end = called != null;
      pressed($$('[data-w]', host), function (b) { return +b.dataset.w === w; });
      $('.rr-td', host).innerHTML = '<p class="rr-who">' + P.who + '</p>' + line(P) + '<table class="rr-tb"><thead><tr><td></td>' + P.rows.map(function (r, i) { return '<th scope="col">' + (i < n ? esc(r.t) : '·') + '</th>'; }).join('') + '</tr></thead><tbody>' + ROWS.map(function (k) {
        return '<tr class="' + k[0] + '"><th scope="row">' + k[1] + '</th>' + P.rows.map(function (r, i) { if (i >= n) return '<td class="off"></td>'; var v = k[0] === 'bp' ? r.sbp + '/' + r.dbp : k[0] === 'mind' ? esc(r.mind) : k[0] === 'spo2' ? r.spo2 + (r.o2 ? '<small>on O₂</small>' : '') : r[k[0]]; return '<td class="p' + mark(k[0], r) + '">' + v + '</td>'; }).join('') + '</tr>';
      }).join('') + (end ? '<tr class="rr-sc"><th scope="row">NEWS2</th>' + P.rows.map(function (r, i) { return i < n ? '<td>' + news(r).total + '</td>' : '<td class="off"></td>'; }).join('') + '</tr>' : '') + '</tbody></table>' +
        (end ? verdict(called < P.best ? 'info' : called === P.best ? 'normal' : 'critical', called < P.best ? P.early : called === P.best ? P.right : P.late) + '<button type="button" class="btn btn-ghost rr-ag">' + icon('refresh') + 'Again</button>' :
          '<div class="rr-2"><button type="button" class="btn rr-cl">' + icon('phone') + 'Call now</button>' + (at < 3 ? '<button type="button" class="btn btn-ghost rr-wt">' + icon('clock') + 'Wait an hour</button>' : '') + '</div>');
      each(host, '.rr-cl', function () { called = at; paint(); $('.rr-ag', host).focus({ preventScroll: true }); });
      each(host, '.rr-wt', function () { at += 1; paint(); $('.rr-cl', host).focus({ preventScroll: true }); });
      each(host, '.rr-ag', function () { start(); $('.rr-cl', host).focus({ preventScroll: true }); });
    }
    function start() { at = 0; called = null; paint(); }
    each(host, '[data-w]', function (b) { w = +b.dataset.w; start(); });
    start();
  }

  /* ------------------------------------------------------------ 3) NEWS2 calculator */
  var SL = [['rr', 'Breaths a minute', 4, 40, 1], ['spo2', 'SpO₂', 78, 100, 1], ['hr', 'Heart rate', 30, 160, 1], ['sbp', 'Top BP number', 60, 230, 1], ['tc', 'Temperature', 34, 41, 0.1]];
  function News(host, data) {
    var D = data.rrnews, v = Object.assign({}, D.start);
    host.classList.add('ngt', 'rr');
    host.innerHTML = '<div class="card"><div class="rr-ps" role="group" aria-label="Examples">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="rr-nt" aria-live="polite"></div><div class="rr-ng">' + SL.map(function (s) {
      return '<label class="rr-sl"><span><i data-p="' + s[0] + '"></i>' + s[1] + '<b data-o="' + s[0] + '"></b></span><input type="range" class="rng-neu" data-r="' + s[0] + '" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '"></label>';
    }).join('') + '</div><div class="rr-tg"><button type="button" data-t="o2"><i data-p="o2"></i><span>Extra oxygen</span></button><button type="button" data-t="alert"><i data-p="alert"></i><span>New confusion or drowsy</span></button><button type="button" data-t="s2"><i>S2</i><span>CO₂ retainer scale</span></button></div><div class="rr-nv"></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var r = news(v), b = band(r);
      SL.forEach(function (s) { $('[data-o="' + s[0] + '"]', host).textContent = s[0] === 'tc' ? degF(v.tc) + ' °F (' + v.tc.toFixed(1) + ' °C)' : s[0] === 'spo2' ? v.spo2 + '%' : v[s[0]]; $('[data-r="' + s[0] + '"]', host).value = v[s[0]]; });
      Object.keys(r.parts).forEach(function (k) { var e = $('[data-p="' + k + '"]', host); e.textContent = r.parts[k] ? '+' + r.parts[k] : '0'; e.className = 'p' + r.parts[k]; });
      pressed($$('[data-t]', host), function (x) { return x.dataset.t === 'alert' ? !v.alert : !!v[x.dataset.t]; });
      $('.rr-nt', host).innerHTML = '<div class="rr-big" style="' + sevVars(BSEV[b]) + '"><b>' + r.total + '</b><span>' + D.bands[b] + '</span></div>';
      $('.rr-nv', host).innerHTML = v.s2 ? verdict('info', D.s2) : '';
      pressed($$('[data-i]', host), function (x) { var q = D.presets[+x.dataset.i].v; return Object.keys(q).every(function (k) { return q[k] === v[k]; }); });
    }
    $$('[data-r]', host).forEach(function (r) { r.addEventListener('input', function () { v[r.dataset.r] = r.dataset.r === 'tc' ? Math.round(+r.value * 10) / 10 : +r.value; paint(); }); });
    each(host, '[data-t]', function (b) { v[b.dataset.t] = !v[b.dataset.t]; paint(); });
    each(host, '[data-i]', function (b) { v = Object.assign({}, D.presets[+b.dataset.i].v); paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) same patient, three tools */
  function Scores(host, data) {
    var D = data.rrscores;
    host.classList.add('ngt', 'rr');
    host.innerHTML = '<div class="card"><p class="ngt-cue">' + D.who + '</p><div class="rr-tl">' + D.tools.map(function (t) {
      var d = ''; for (var i = 1; i <= t.max; i++) d += '<i class="' + (i <= t.got ? 'on' : '') + (i === t.need ? ' nd' : '') + '"></i>';
      return '<div class="rr-tc ' + (t.ok ? 'ok' : 'no') + '"><div class="rr-th"><b>' + esc(t.name) + '</b><strong>' + icon(t.ok ? 'warn' : 'x') + (t.ok ? 'Alarm' : 'Silent') + '</strong></div><div class="rr-dots" style="--n:' + t.max + '" role="img" aria-label="' + t.got + ' points, alarm at ' + t.need + '">' + d + '</div><small>' + t.got + ' of ' + t.max + '. Alarm at ' + t.need + '.</small><p>' + t.text + '</p></div>';
    }).join('') + '</div><p class="fine">' + D.note + '</p></div>';
  }

  /* ------------------------------------------------------------ 5) first 5 minutes */
  function Five(host, data) {
    var D = data.rrfive;
    host.classList.add('ngt', 'rr');
    host.innerHTML = '<div class="card"><div class="ngt-3 rr-f6" role="group" aria-label="Problem">' + D.tabs.map(function (t, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + icon(t.icon) + '<span>' + esc(t.label) + '</span></button>'; }).join('') + '</div><div class="rr-fv" aria-live="polite"></div></div>';
    function show(i) {
      var t = D.tabs[i]; pressed($$('[data-i]', host), function (b) { return +b.dataset.i === i; });
      $('.rr-fv', host).innerHTML = '<ol class="rr-st">' + t.steps.map(function (s) { return '<li>' + icon(s.icon) + '<span><b>' + esc(s.t) + '</b>' + s.d + '</span></li>'; }).join('') + '</ol><p class="rr-ask">' + icon('phone') + '<span>' + t.ask + '</span></p>';
    }
    each(host, '[data-i]', function (b) { show(+b.dataset.i); }); show(0);
  }

  /* ------------------------------------------------------------ 6) sepsis or not */
  function Sep(host, data) {
    var D = data.rrsep, deck, i, right, a, done;
    host.classList.add('ngt', 'rr'); host.innerHTML = '<div class="card rr-sp"></div>'; var box = $('.rr-sp', host);
    function yn(k, lab, ic) { return '<div class="rr-q">' + icon(ic) + '<b>' + lab + '</b><div role="group" aria-label="' + lab + '"><button type="button" data-k="' + k + '" data-v="1">Yes</button><button type="button" data-k="' + k + '" data-v="0">No</button></div></div>'; }
    function q() {
      var c = deck[i]; a = {}; done = false;
      box.innerHTML = '<div class="ngt-bar"><span>' + (i + 1) + ' of ' + deck.length + '</span><i><em style="width:' + (i / deck.length * 100) + '%"></em></i></div><h3 tabindex="-1">' + esc(c.who) + '</h3><p class="ngt-cue">' + c.clue + '</p>' + yn('inf', 'Likely infection?', 'rrbug') + yn('org', 'New organ trouble?', 'warn') + '<div class="rr-fb" aria-live="polite"></div>';
      each(box, '[data-k]', function (b) {
        if (done) return; a[b.dataset.k] = b.dataset.v === '1';
        pressed($$('[data-k="' + b.dataset.k + '"]', box), function (x) { return x === b; });
        if (a.inf != null && a.org != null) judge();
      });
    }
    function judge() {
      var c = deck[i], ok = a.inf === c.inf && a.org === c.org; done = true; if (ok) right += 1;
      $$('[data-k]', box).forEach(function (b) { b.disabled = true; if ((b.dataset.v === '1') === c[b.dataset.k]) b.classList.add('yes'); else if (b.getAttribute('aria-pressed') === 'true') b.classList.add('no'); });
      $('.ngt-bar em', box).style.width = ((i + 1) / deck.length * 100) + '%';
      $('.rr-fb', box).innerHTML = verdict(ok ? 'normal' : 'severe', (ok ? 'Yes. ' : 'Look again. ') + '<b>' + esc(c.name) + '.</b> ' + c.why) + '<button type="button" class="btn rr-nx">' + (i < deck.length - 1 ? 'Next patient' : 'See score') + icon('right') + '</button>';
      $('.rr-nx', box).focus({ preventScroll: true });
      each(box, '.rr-nx', function () { i += 1; if (i < deck.length) { q(); $('h3', box).focus({ preventScroll: true }); } else { box.innerHTML = '<h3 tabindex="-1">' + icon('star') + ' ' + right + ' of ' + deck.length + '</h3>' + verdict('normal', D.done) + '<button type="button" class="btn btn-ghost rr-ag">' + icon('refresh') + 'Play again</button>'; $('h3', box).focus({ preventScroll: true }); each(box, '.rr-ag', start); } });
    }
    function start() { deck = shuffle(D.items); i = 0; right = 0; q(); }
    start();
  }

  /* ------------------------------------------------------------ 7) build the first hour */
  function Hour(host, data) {
    var D = data.rrhour, log, t, ord = shuffle(D.acts);
    var core = D.acts.filter(function (x) { return x.core; });
    host.classList.add('ngt', 'rr');
    host.innerHTML = '<div class="card"><p class="ngt-cue">' + D.who + '</p><div class="rr-hr"></div><p class="ngt-q">What do you do next?</p><div class="rr-ac"></div><div class="rr-hv" aria-live="polite"></div><button type="button" class="btn btn-ghost rr-rs">' + icon('refresh') + 'Start over</button><p class="fine">' + D.note + '</p></div>';
    function has(id) { return log.filter(function (x) { return x.a.id === id; })[0]; }
    function paint(msg) {
      var max = Math.max(60, t), end = core.every(function (x) { return has(x.id); }), abx = has('abx');
      $('.rr-hr', host).innerHTML = '<div class="rr-ck"><b>' + t + '</b><span>min</span></div><div><div class="rr-bar">' + log.map(function (x) { return '<i class="' + (x.a.core ? '' : 'bad') + (x.a.id === 'abx' ? ' abx' : '') + '" style="left:' + (x.s / max * 100) + '%;width:' + (x.a.min / max * 100) + '%">' + (x.a.min / max >= 0.08 ? icon(x.a.icon) : '') + '</i>'; }).join('') + '<em style="left:' + (60 / max * 100) + '%"></em></div><div class="rr-tk"><span>0</span><span>' + (t > 60 ? '1-hour line passed' : '1 hour') + '</span></div></div>';
      $('.rr-ac', host).innerHTML = ord.map(function (x) { return '<button type="button" data-a="' + x.id + '"' + (has(x.id) || end ? ' disabled' : '') + ' class="' + (has(x.id) ? 'dn' : '') + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span><small>' + x.min + ' min</small></button>'; }).join('');
      var h = msg || verdict('info', 'You have one IV and good hands. The clock adds up as you tap.');
      if (end) {
        var late = abx.e > 60, wrong = has('cult').s > abx.s, trap = log.some(function (x) { return !x.a.core; });
        h = (msg || '') + verdict(late ? 'critical' : wrong || trap ? 'moderate' : 'normal', '<b>Antibiotic in at ' + abx.e + ' minutes.</b> ' + (late ? D.over : wrong ? D.order : trap ? D.trap : D.good));
      }
      $('.rr-hv', host).innerHTML = h;
      each(host, '[data-a]', function (b) { var x = D.acts.filter(function (y) { return y.id === b.dataset.a; })[0]; log.push({ a: x, s: t, e: t + x.min }); t += x.min; paint(verdict(x.core ? 'info' : 'severe', x.text)); var f = $('[data-a]:not(:disabled)', host) || $('.rr-rs', host); f.focus({ preventScroll: true }); });
    }
    function start() { log = []; t = 0; paint(); }
    each(host, '.rr-rs', start); start();
  }

  /* ------------------------------------------------------------ 8) numbers + fluid */
  function Nums(host, data) {
    var D = data.rrnums;
    host.classList.add('ngt', 'rr');
    host.innerHTML = '<div class="card"><ul class="rr-nu">' + D.rows.map(function (r) { return '<li>' + icon(r.icon) + '<b>' + esc(r.big) + '</b><span><strong>' + esc(r.label) + '</strong>' + r.text + '</span></li>'; }).join('') + '</ul><label class="ngt-sl"><span>Weight <b class="rr-kg"></b></span><input type="range" class="rng-neu" min="40" max="150" step="1" value="' + D.start + '"></label><div class="rr-ml" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    var inp = $('input', host);
    function paint() { var k = +inp.value; $('.rr-kg', host).textContent = k + ' kg (' + Math.round(k * 2.20462) + ' lb)'; $('.rr-ml', host).innerHTML = '30 mL/kg × ' + k + ' kg = <b>' + (30 * k).toLocaleString('en-US') + ' mL</b> in the first 3 hours'; }
    inp.addEventListener('input', paint); paint();
  }

  S.register('rrfind', Find, 'rrfind'); S.register('rrtrend', Trend, 'rrtrend'); S.register('rrnews', News, 'rrnews'); S.register('rrscores', Scores, 'rrscores');
  S.register('rrfive', Five, 'rrfive'); S.register('rrsep', Sep, 'rrsep'); S.register('rrhour', Hour, 'rrhour'); S.register('rrnums', Nums, 'rrnums');
  window.RrtUI = { news: news, map: map };
})();
