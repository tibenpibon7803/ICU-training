/*!
 * GlucoseUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/endocrine/diabetes-mellitus.html and
 * hyperglycemia.html. Pure vanilla JS, no dependencies, offline. Load after lesson.js / endo.js, before the page data file. Styles: glucose.css.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   insulin   { start (id), items:[{id: 'rapid'|'reg'|'iv'|'nph'|'long', name, ex, onset, peak, dur, tip (html)}],
 *               sit:[{label, icon, v:{<id>:[verdict, sev, text (html)]}, line (html)}], note? (html) }
 *               24 h action curves (teaching shapes, constants CV below) with an hour slider; pick a situation: give / hold / call per insulin.
 *   homemeds  { items:[{id, name, ex, icon, sev, tag, go:[html], hold:[html], why (html)}], note? }   home drugs: continue / hold if
 *   lowsugar  { levels:[[number, label, sev]], signs:[{icon, label, kind:'beta'|'sweat'|'sweat2' (hunger)|'brain'|'fit'}],
 *               modes:[{id:'none'|'beta'|'sed', label, text (html)}], paths:[{label, icon, steps:[html]}], after (html), note? }
 *   ggauge    { start, zones:[{max?, label, sev, chips:[[icon, text]], text (html)}] (ascending; v < max), jumps:[{label, v, sev}],
 *               trial:{title, rows:[{label, a, b}] (per 1,000), aLabel, bLabel, text (html)}, note? }   dial 40-400 mg/dL (scale GS)
 *   drip      { patient (html), card:{title, rows:[{id, if, then}]}, k0, acts:[{id, icon, label}], start:{rate, prev, prevAt},
 *               steps:[{at, glu, d, dt? ('in 90 min'), k?, cue (html), ok (act id), row (card row id), rate (after), why (html), no:{<act>: html}}],
 *               end:{at, glu, text (html)}, note? }   wrong choices are not applied: they explain and count as a retry
 *   overlap   { opts:[{label, lead (hours basal is given before the drip stops; null = not given), sev, text (html)}], start, note? }
 *
 * PUBLIC: window.GlucoseUI = { act, gFrac, cover }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('GlucoseUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function smooth(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function chips(a) { return '<div class="gx-chips">' + a.map(function (q) { return '<span>' + icon(q[0]) + esc(q[1]) + '</span>'; }).join('') + '</div>'; }

  /* ------------------------------------------------------------ 1) insulin action curves */
  // hours: on = onset, p1-p2 = strongest stretch, end = curve reaches zero, max = longest listed duration (SC only); h = drawn height (not to scale)
  var CV = {
    rapid: { on: 0.2, p1: 0.9, p2: 1.2, end: 4, max: 5, h: 0.95, c: '#d6336c' },
    reg: { on: 0.6, p1: 2.6, p2: 3.4, end: 7, max: 8, h: 0.74, c: '#e8590c' },
    iv: { on: 0.1, p1: 0.35, p2: 8, end: 8.7, h: 0.86, c: '#1971c2' },
    nph: { on: 1.4, p1: 5.5, p2: 9.5, end: 20, max: 26, h: 0.52, c: '#7048e8' },
    long: { on: 1.5, p1: 4.5, p2: 24, end: 30, h: 0.3, c: '#2b8a3e' }
  };
  function act(id, t) { // 0-1 of its own maximum
    var c = CV[id];
    if (t <= c.on || t >= c.end) return 0;
    if (t < c.p1) return smooth((t - c.on) / (c.p1 - c.on));
    if (t <= c.p2) return 1;
    return 1 - smooth((t - c.p2) / (c.end - c.p2));
  }
  var X0 = 14, XW = 332, Y0 = 158, YH = 128;
  function cx(t) { return X0 + XW * t / 24; }
  function cy(id, t) { return Y0 - YH * CV[id].h * act(id, t); }
  function curve(id) { var s = '', t; for (t = 0; t <= 24.001; t += 0.1) s += (s ? 'L' : 'M') + cx(t).toFixed(1) + ' ' + cy(id, t).toFixed(1); return s; }
  function Insulin(host, data) {
    var D = data.insulin, cur = D.start || 'rapid', t = 1, sit = 0, P = uid('in');
    var by = {}; D.items.forEach(function (x) { by[x.id] = x; });
    host.classList.add('gxgi');
    host.innerHTML = '<div class="card gxgi-card"><div class="gxgi-l"><svg class="gxgi-svg" viewBox="0 0 360 190" role="img" aria-label="How strongly each insulin lowers glucose over 24 hours"><path class="gxgi-base" d="M' + X0 + ' ' + Y0 + 'H' + (X0 + XW) + '"/>' +
      [0, 4, 8, 12, 16, 20, 24].map(function (h) { return '<path class="gxgi-tick" d="M' + cx(h) + ' 22V' + Y0 + '"/><text class="gxgi-t" x="' + cx(h) + '" y="177" text-anchor="middle">' + h + (h === 24 ? ' h' : '') + '</text>'; }).join('') +
      D.items.map(function (x) { return '<path class="gxgi-c" data-id="' + x.id + '" d="' + curve(x.id) + '" style="stroke:' + CV[x.id].c + '"/>'; }).join('') + '<path class="gxgi-fill"/><path class="gxgi-now"/><circle class="gxgi-dot" r="7"/><text class="gxgi-lb" y="14"></text></svg>' +
      '<div class="gl-row"><label for="' + P + '"><b class="gxgi-ln"></b></label><output for="' + P + '"></output><input type="range" class="gx-hr" id="' + P + '" min="0" max="24" step="0.5" value="' + t + '"></div>' +
      '<div class="gxgi-say" aria-live="polite"></div></div>' +
      '<div class="gxgi-r"><div class="seg seg-sm gxgi-seg" role="group" aria-label="Is the patient eating?">' + D.sit.map(function (s, i) { return '<button type="button" class="seg-b" data-i="' + i + '">' + icon(s.icon) + '<b>' + esc(s.label) + '</b></button>'; }).join('') + '</div>' +
      '<div class="gxgi-rows" role="group" aria-label="Insulins"></div><p class="gxgi-line" aria-live="polite"></p></div></div>' + fine(D.note);
    function chart() {
      var c = CV[cur], x = by[cur], a = act(cur, t), st, sv;
      $$('.gxgi-c', host).forEach(function (p) { p.classList.toggle('on', p.dataset.id === cur); });
      var f = $('.gxgi-fill', host); f.setAttribute('d', curve(cur) + 'V' + Y0 + 'H' + X0 + 'Z'); f.style.fill = c.c;
      $('.gxgi-now', host).setAttribute('d', 'M' + cx(t) + ' 22V' + Y0);
      var d = $('.gxgi-dot', host); d.setAttribute('cx', cx(t)); d.setAttribute('cy', cy(cur, t)); d.style.fill = c.c;
      var l = $('.gxgi-lb', host); l.textContent = t === 0 ? (cur === 'iv' ? 'drip on' : 'dose given') : t + ' h'; l.setAttribute('x', clamp(cx(t), 40, 325)); l.setAttribute('text-anchor', 'middle');
      if (cur === 'iv') { if (t < 0.4) { st = 'Starting'; sv = 'info'; } else if (t <= 8) { st = 'Running: check glucose every hour'; sv = 'moderate'; } else if (t <= 8.5) { st = 'Drip off at 8 h: fading fast'; sv = 'critical'; } else { st = 'Gone. No basal on board = no insulin'; sv = 'critical'; } }
      else if (cur === 'long') { if (t < 1.6) { st = 'Not working yet'; sv = 'info'; } else if (t < 4.5) { st = 'Building up'; sv = 'info'; } else { st = 'Steady, no real peak'; sv = 'normal'; } }
      else if (a === 0) { if (t < c.p1) { st = 'Not working yet'; sv = 'info'; } else if (t < c.max) { st = 'Nearly gone, may still lower glucose'; sv = 'moderate'; } else { st = 'Gone in most patients; longer in kidney failure'; sv = 'normal'; } }
      else if (a > 0.66) { st = 'Strongest now: watch for a low'; sv = 'critical'; }
      else if (t < c.p1) { st = 'Getting stronger'; sv = 'moderate'; }
      else { st = 'Fading, still working'; sv = 'moderate'; }
      $('.gxgi-ln', host).innerHTML = 'Hours after ' + (cur === 'iv' ? 'the drip starts' : 'the dose');
      $('output', host).textContent = t + ' h'; $('input', host).value = t;
      $('.gxgi-say', host).setAttribute('style', sevVars(sv));
      $('.gxgi-say', host).innerHTML = '<p class="gxgi-st"><i style="background:' + c.c + '"></i><b>' + esc(x.name) + ':</b> ' + esc(st) + '</p><div class="gxgi-k"><span><small>Starts</small>' + esc(x.onset) + '</span><span><small>Peak</small>' + esc(x.peak) + '</span><span><small>Lasts</small>' + esc(x.dur) + '</span></div><p class="gxgi-tip">' + x.tip + '</p>';
    }
    function rows() {
      var s = D.sit[sit];
      pressed($$('.gxgi-seg .seg-b', host), function (b) { return +b.dataset.i === sit; });
      $('.gxgi-rows', host).innerHTML = D.items.map(function (x) {
        var v = s.v[x.id];
        return '<button type="button" class="gxgi-row" data-id="' + x.id + '" aria-pressed="' + (x.id === cur) + '" style="' + sevVars(v[1]) + '"><i style="background:' + CV[x.id].c + '"></i><span class="gxgi-nm"><b>' + esc(x.name) + '</b><small>' + v[2] + '</small></span><em>' + esc(v[0]) + '</em></button>';
      }).join('');
      $('.gxgi-line', host).innerHTML = s.line;
      $$('.gxgi-row', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; t = { rapid: 1, reg: 3, iv: 8.5, nph: 8, long: 12 }[cur]; pressed($$('.gxgi-row', host), function (n) { return n === b; }); chart(); }); });
    }
    $('input', host).addEventListener('input', function (e) { t = +e.target.value; chart(); });
    $$('.gxgi-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { sit = +b.dataset.i; rows(); }); });
    rows(); chart();
  }

  /* ------------------------------------------------------------ 2) home drugs */
  function HomeMeds(host, data) {
    var D = data.homemeds, cur = 0;
    host.classList.add('gxgh');
    host.innerHTML = '<div class="card gxgh-card"><h3>' + esc(D.title) + '</h3><div class="gxgh-t" role="group" aria-label="Home drugs">' + D.items.map(function (m, i) {
      return '<button type="button" data-i="' + i + '" style="' + sevVars(m.sev) + '">' + icon(m.icon) + '<b>' + esc(m.name) + '</b><small>' + esc(m.ex) + '</small></button>';
    }).join('') + '</div><div class="gxgh-d" aria-live="polite"></div></div>' + fine(D.note);
    function li(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
    function paint() {
      var m = D.items[cur];
      pressed($$('.gxgh-t button', host), function (b) { return +b.dataset.i === cur; });
      $('.gxgh-d', host).innerHTML = '<p class="gxgh-tag" style="' + sevVars(m.sev) + '">' + icon('warn') + esc(m.tag) + '</p><div class="gxgh-g"><div class="gxgh-hold"><b>' + icon('block') + 'Hold if</b>' + li(m.hold) + '</div><div class="gxgh-go"><b>' + icon('check') + 'Give again when</b>' + li(m.go) + '</div></div><p class="gxgh-w">' + m.why + '</p>';
    }
    $$('.gxgh-t button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) low glucose */
  function LowSugar(host, data) {
    var D = data.lowsugar, m = 0, p = 0;
    host.classList.add('gxgw');
    host.innerHTML = '<div class="card gxgw-card"><div class="gxgw-a"><div class="gxgw-lv">' + D.levels.map(function (l) { return '<div style="' + sevVars(l[2]) + '"><b>' + esc(l[0]) + '</b><small>' + esc(l[1]) + '</small></div>'; }).join('') + '</div>' +
      '<h3>What will you see?</h3><div class="seg seg-sm gxgw-m" role="group" aria-label="Patient">' + D.modes.map(function (x, i) { return '<button type="button" class="seg-b" data-i="' + i + '"><b>' + esc(x.label) + '</b></button>'; }).join('') + '</div><div class="gxgw-s"></div><p class="gxgw-tx" aria-live="polite"></p></div>' +
      '<div class="gxgw-b"><h3>Treat now</h3><div class="seg seg-sm gxgw-p" role="group" aria-label="Which patient">' + D.paths.map(function (x, i) { return '<button type="button" class="seg-b" data-i="' + i + '">' + icon(x.icon) + '<b>' + esc(x.label) + '</b></button>'; }).join('') + '</div><ol class="gxgw-o" aria-live="polite"></ol><p class="gxgw-af">' + D.after + '</p></div></div>' + fine(D.note);
    function paint() {
      var id = D.modes[m].id;
      pressed($$('.gxgw-m .seg-b', host), function (b) { return +b.dataset.i === m; }); pressed($$('.gxgw-p .seg-b', host), function (b) { return +b.dataset.i === p; });
      $('.gxgw-s', host).innerHTML = D.signs.map(function (s) {
        var off = (id === 'sed' && (s.kind === 'sweat2' || s.kind === 'brain')) || (id === 'beta' && s.kind === 'beta');
        return '<span class="' + (off ? 'off' : id === 'beta' && s.kind === 'sweat' ? 'key' : '') + '">' + icon(s.icon) + '<b>' + esc(s.label) + '</b>' + (off ? '<em>hidden</em>' : '') + '</span>';
      }).join('');
      $('.gxgw-tx', host).innerHTML = D.modes[m].text;
      $('.gxgw-o', host).innerHTML = D.paths[p].steps.map(function (s) { return '<li><span>' + s + '</span></li>'; }).join('');
    }
    $$('.gxgw-m .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { m = +b.dataset.i; paint(); }); });
    $$('.gxgw-p .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { p = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 4) glucose gauge */
  var GS = [[40, 0], [70, 0.2], [140, 0.4], [180, 0.62], [250, 0.8], [400, 1]];
  function gFrac(v) { for (var i = 1; i < GS.length; i++) if (v <= GS[i][0]) { var a = GS[i - 1], b = GS[i]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); } return 1; }
  function pol(f, r) { var a = Math.PI * (1 - f); return [180 + r * Math.cos(a), 172 - r * Math.sin(a)]; }
  function arc(f0, f1, r) { var a = pol(f0, r), b = pol(f1, r); return 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'A' + r + ' ' + r + ' 0 0 1 ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); }
  function GGauge(host, data) {
    var D = data.ggauge, v = D.start, P = uid('gg'), T = D.trial;
    function bar(n, max, c) { return '<span class="gxgg-bw"><i style="width:' + (n / max * 100).toFixed(1) + '%;background:' + c + '"></i></span>'; }
    host.classList.add('gxgg');
    host.innerHTML = '<div class="card gxgg-card"><div class="gxgg-l"><svg class="gxgg-svg" viewBox="0 0 360 192" role="img" aria-label="Glucose gauge from 40 to 400 mg/dL, target 140 to 180">' +
      [[0, 0.2, '#c92a2a'], [0.2, 0.4, '#f08c00'], [0.4, 0.62, '#2f9e44'], [0.62, 0.8, '#f08c00'], [0.8, 1, '#c92a2a']].map(function (z) { return '<path d="' + arc(z[0] + 0.004, z[1] - 0.004, 132) + '" fill="none" stroke="' + z[2] + '" stroke-width="28"/>'; }).join('') +
      [70, 140, 180, 250].map(function (n) { var q = pol(gFrac(n), 159); return '<text class="gxgg-n" x="' + q[0].toFixed(1) + '" y="' + (q[1] + 4).toFixed(1) + '" text-anchor="middle">' + n + '</text>'; }).join('') +
      '<text class="gxgg-e" x="48" y="188" text-anchor="middle">too low</text><text class="gxgg-e" x="312" y="188" text-anchor="middle">too high</text>' +
      '<g class="gxgg-ndl"><path d="M174 172L180 62L186 172Z"/><circle cx="180" cy="172" r="10"/></g><text class="gxgg-v" x="180" y="142" text-anchor="middle"></text></svg>' +
      '<div class="gl-row"><label for="' + P + '"><b>Glucose</b> <small>mg/dL</small></label><output for="' + P + '"></output><input type="range" class="gx-gl" id="' + P + '" min="40" max="400" step="2" value="' + v + '"></div>' +
      '<div class="seg seg-sm gxgg-seg" role="group" aria-label="Jump to">' + D.jumps.map(function (j) { return '<button type="button" class="seg-b" data-v="' + j.v + '" style="' + sevVars(j.sev) + '"><b>' + esc(j.label) + '</b></button>'; }).join('') + '</div><div class="gxgg-tx" aria-live="polite"></div></div>' +
      '<div class="gxgg-tr"><h3>' + esc(T.title) + '</h3><p class="gxgg-lg"><span><i style="background:#c92a2a"></i>' + esc(T.aLabel) + '</span><span><i style="background:#2f9e44"></i>' + esc(T.bLabel) + '</span></p>' + T.rows.map(function (r) {
        var mx = Math.max(r.a, r.b) * 1.02;
        return '<div class="gxgg-r"><b>' + esc(r.label) + '</b><div>' + bar(r.a, mx, '#c92a2a') + '<u>' + r.a + '</u></div><div>' + bar(r.b, mx, '#2f9e44') + '<u>' + r.b + '</u></div></div>';
      }).join('') + '<p>' + T.text + '</p></div></div>' + fine(D.note);
    function paint() {
      var z = D.zones.filter(function (q) { return q.max == null || v < q.max; })[0];
      $('.gxgg-ndl', host).setAttribute('transform', 'rotate(' + (gFrac(v) * 180 - 90).toFixed(1) + ' 180 172)');
      $('output', host).textContent = v; $('input', host).value = v;
      var tx = $('.gxgg-tx', host); tx.setAttribute('style', sevVars(z.sev));
      tx.innerHTML = '<p class="gxgg-z"><b>' + esc(z.label) + '</b></p>' + chips(z.chips) + '<p>' + z.text + '</p>';
      pressed($$('.gxgg-seg .seg-b', host), function (b) { return D.zones.filter(function (q) { return q.max == null || +b.dataset.v < q.max; })[0] === z; });
    }
    $('input', host).addEventListener('input', function (e) { v = +e.target.value; paint(); });
    $$('.gxgg-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { v = +b.dataset.v; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) insulin drip mini-simulator */
  function Drip(host, data) {
    var D = data.drip, i, rate, k, first, missed, done, hist;
    function hr(s) { var q = s.split(':'); return +q[0] + q[1] / 60; }
    var A0 = hr(D.start.prevAt), A1 = hr(D.end.at);
    function X(s) { return 34 + 312 * (hr(s) - A0) / (A1 - A0); } function Y(g) { return 112 - 96 * (g - 40) / 220; }
    host.classList.add('gxgd');
    host.innerHTML = '<div class="card gxgd-card"><p class="gxgd-p">' + icon('user') + '<span>' + D.patient + '</span></p><div class="gxgd-g"><div class="gxgd-l"><div class="gxgd-fig"></div><div class="gxgd-v" role="group" aria-label="Now"></div></div>' +
      '<div class="gxgd-r"><details class="gxgd-c" open><summary>' + icon('list') + esc(D.card.title) + '</summary><ul>' + D.card.rows.map(function (r) { return '<li data-r="' + r.id + '"><span>' + esc(r['if']) + '</span><b>' + esc(r.then) + '</b></li>'; }).join('') + '</ul></details></div></div><div class="gxgd-b"></div></div>' + fine(D.note);
    function chart() {
      var pts = hist.map(function (h) { return X(h.at).toFixed(1) + ',' + Y(h.glu).toFixed(1); });
      $('.gxgd-fig', host).innerHTML = '<svg viewBox="0 0 360 134" role="img" aria-label="Glucose trend: ' + hist.map(function (h) { return h.at + ' ' + h.glu; }).join(', ') + '"><rect x="34" y="' + Y(180) + '" width="312" height="' + (Y(140) - Y(180)) + '" fill="#d3f9d8"/><path d="M34 ' + Y(70) + 'H346" stroke="#c92a2a" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        [[180, 180], [140, 140], [70, 70]].map(function (n) { return '<text class="gxgd-t" x="29" y="' + (Y(n[0]) + 4) + '" text-anchor="end">' + n[1] + '</text>'; }).join('') +
        '<text class="gxgd-t" x="34" y="129">' + D.start.prevAt + '</text><text class="gxgd-t" x="346" y="129" text-anchor="end">' + D.end.at + '</text><polyline points="' + pts.join(' ') + '" fill="none" stroke="#1565c0" stroke-width="3" stroke-linejoin="round"/>' +
        hist.map(function (h, n) { var l = n === hist.length - 1, c = h.glu < 70 ? '#c92a2a' : '#1565c0'; return '<circle cx="' + X(h.at) + '" cy="' + Y(h.glu) + '" r="' + (l ? 6 : 4) + '" fill="' + c + '"/>' + (l ? '<text class="gxgd-n" x="' + clamp(X(h.at), 48, 332) + '" y="' + (Y(h.glu) - 11) + '" text-anchor="middle">' + h.glu + '</text>' : ''); }).join('') + '</svg>';
    }
    function tiles(g, d, dt) {
      var gs = g < 70 ? 'critical' : g < 140 ? 'moderate' : g <= 180 ? 'normal' : 'moderate', ds = d < -60 ? 'critical' : 'info';
      $('.gxgd-v', host).innerHTML = [['Glucose', g, 'mg/dL', gs], ['Change', (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d), dt || 'in 1 h', ds], ['Insulin', rate, 'units/h', 'info'], ['K⁺', k, 'mEq/L', k < 4 ? 'moderate' : 'normal']].map(function (q) {
        return '<div class="fc-o" style="' + sevVars(q[3]) + '"><small>' + q[0] + '</small><b>' + q[1] + '</b><i>' + q[2] + '</i></div>';
      }).join('');
    }
    function step() {
      var s = D.steps[i]; missed = false; done = false;
      if (s.k) k = s.k;
      hist.push({ at: s.at, glu: s.glu }); chart(); tiles(s.glu, s.d, s.dt);
      $$('.gxgd-c li', host).forEach(function (l) { l.classList.remove('on'); });
      $('.gxgd-b', host).innerHTML = '<p class="gxgd-q" tabindex="-1"><em>' + s.at + '</em> ' + s.cue + '</p><p class="gxgd-ask">What do you do? <small>Check ' + (i + 1) + ' of ' + D.steps.length + '</small></p><div class="gxgd-a">' + D.acts.map(function (a) {
        return '<button type="button" data-id="' + a.id + '">' + icon(a.icon) + '<span>' + esc(a.label) + '</span></button>';
      }).join('') + '</div><div class="gxgd-f" aria-live="polite"></div>';
      $$('.gxgd-a button', host).forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
    }
    function pick(b) {
      var s = D.steps[i], f = $('.gxgd-f', host);
      if (done || b.disabled) return;
      if (b.dataset.id !== s.ok) { missed = true; b.disabled = true; f.innerHTML = '<p class="gxgd-no">' + icon('x') + '<span>' + s.no[b.dataset.id] + '</span></p>'; return; }
      done = true; if (!missed) first += 1; rate = s.rate; tiles(s.glu, s.d, s.dt); b.classList.add('ok');
      $$('.gxgd-a button', host).forEach(function (n) { n.disabled = true; });
      $$('.gxgd-c li', host).forEach(function (l) { l.classList.toggle('on', l.dataset.r === s.row); });
      f.innerHTML = '<p class="gxgd-ok">' + icon('check') + '<span>' + s.why + '</span></p><button type="button" class="btn gxgd-next">' + (i === D.steps.length - 1 ? 'See how it ends' : 'Next check') + icon('right') + '</button>';
      $('.gxgd-next', host).addEventListener('click', function () { i += 1; if (i < D.steps.length) step(); else end(); $('.gxgd-q', host).focus({ preventScroll: true }); });
    }
    function end() {
      var E = D.end, l = hist[hist.length - 1];
      hist.push({ at: E.at, glu: E.glu }); chart(); tiles(E.glu, E.glu - l.glu, E.dt);
      $$('.gxgd-c li', host).forEach(function (n) { n.classList.remove('on'); });
      $('.gxgd-b', host).innerHTML = '<p class="gxgd-q" tabindex="-1"><em>' + E.at + '</em> <b>' + first + ' of ' + D.steps.length + '</b> right on the first try.</p><p class="gxgd-ok">' + icon('check') + '<span>' + E.text + '</span></p><button type="button" class="btn btn-ghost gxgd-again">' + icon('refresh') + 'Run it again</button>';
      $('.gxgd-again', host).addEventListener('click', function () { reset(); $('.gxgd-q', host).focus({ preventScroll: true }); });
    }
    function reset() { i = 0; rate = D.start.rate; k = D.k0; first = 0; hist = [{ at: D.start.prevAt, glu: D.start.prev }]; step(); }
    reset();
  }

  /* ------------------------------------------------------------ 6) drip to basal overlap */
  function ivL(t) { return t <= 0 ? 1 : 1 - smooth(t / 0.8); }                                   // hours after the drip stops
  function baL(t, lead) { return lead == null ? 0 : smooth((t + lead - 0.8) / 4.5); }           // hours after the basal dose = t + lead
  function cover(t, lead) { return Math.max(ivL(t), baL(t, lead)); }
  function Overlap(host, data) {
    var D = data.overlap, cur = D.start || 0;
    function X(t) { return 14 + 332 * (t + 3) / 9; } function Y(v) { return 118 - 88 * v; }
    function path(f) { var s = '', t; for (t = -3; t <= 6.001; t += 0.05) s += (s ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(f(t)).toFixed(1); return s; }
    host.classList.add('gxgo');
    host.innerHTML = '<div class="card gxgo-card"><h3>' + esc(D.title) + '</h3><div class="seg seg-sm gxgo-seg" role="group" aria-label="When is the basal insulin given?">' + D.opts.map(function (o, i) { return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(o.sev) + '"><b>' + esc(o.label) + '</b></button>'; }).join('') + '</div><div class="gxgo-g"><div class="gxgo-fig"></div><p class="gxgo-tx" aria-live="polite"></p></div></div>' + fine(D.note);
    function paint() {
      var o = D.opts[cur], L = o.lead, a = null, b = null, t;
      for (t = 0; t <= 6.001; t += 0.05) if (cover(t, L) < 0.3) { if (a == null) a = t; b = t; }
      pressed($$('.gxgo-seg .seg-b', host), function (n) { return +n.dataset.i === cur; });
      $('.gxgo-fig', host).innerHTML = '<svg viewBox="0 0 360 146" role="img" aria-label="Insulin on board around the time the drip stops">' + (a != null ? '<rect class="gxgo-gap" x="' + X(a) + '" y="22" width="' + (X(b) - X(a)) + '" height="96"/><text class="gxgo-gt" x="' + ((X(a) + X(b)) / 2) + '" y="' + (L == null ? 72 : 40) + '" text-anchor="middle">' + (L == null ? 'NO INSULIN' : 'GAP') + '</text>' : '') +
        '<path d="M14 118H346" stroke="#9fb1c6" stroke-width="2"/><path d="' + path(ivL) + '" class="gxgo-iv"/>' + (L != null ? '<path d="' + path(function (q) { return baL(q, L) * 0.62; }) + '" class="gxgo-ba"/><path d="M' + X(-L) + ' 20V118" class="gxgo-mk"/><text class="gxgo-t" x="' + (L ? X(-L) : X(0) - 5) + '" y="' + (L ? 13 : 100) + '" text-anchor="' + (L ? 'middle' : 'end') + '" fill="#2b8a3e">basal given</text>' : '') +
        '<path d="M' + X(0) + ' 20V118" class="gxgo-off"/><text class="gxgo-t" x="' + X(0) + '" y="13" text-anchor="middle">drip off</text><text class="gxgo-t gxgo-ivt" x="60" y="48">IV drip</text>' + (L != null ? '<text class="gxgo-t" x="346" y="55" text-anchor="end" fill="#2b8a3e">basal</text>' : '') + '<text class="gxgo-s" x="' + X(-2) + '" y="136" text-anchor="middle">2 h before</text><text class="gxgo-s" x="' + X(2) + '" y="136" text-anchor="middle">2 h after</text><text class="gxgo-s" x="' + X(4) + '" y="136" text-anchor="middle">4 h</text></svg>';
      var q = $('.gxgo-tx', host); q.setAttribute('style', sevVars(o.sev)); q.innerHTML = o.text;
    }
    $$('.gxgo-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  S.register('insulin', Insulin, 'insulin');
  S.register('homemeds', HomeMeds, 'homemeds');
  S.register('lowsugar', LowSugar, 'lowsugar');
  S.register('ggauge', GGauge, 'ggauge');
  S.register('drip', Drip, 'drip');
  S.register('overlap', Overlap, 'overlap');
  window.GlucoseUI = { act: act, gFrac: gFrac, cover: cover };
})();
