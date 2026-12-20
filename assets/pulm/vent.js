/*!
 * PulmUI part 6 — ventilator add-ons for ShockUI (assets/shock/shock.js). Added for the Mechanical ventilation
 * complications lesson (modules/pulmonary/mechanical-ventilation-complications.html); generic and data-driven.
 * Load after shock.js (and cardio.js / pulm.js if the page uses them), BEFORE the page data file: the data file may call
 * PulmVent.fig() to draw static waveforms for quiz / spot items. Styles: assets/pulm/vent.css (+ the .wv-* / .wav-nums
 * waveform styles in pulm.css).
 *
 * DATA FORMAT  (? = optional)
 *   vlab   { intro? (html), base:{vt (mL), peep, rr, flow (L/min), R (cmH₂O/L/s), C (mL/cmH₂O), limit (high-pressure alarm)},
 *            problems:[{id, label, sub?, sev, text (html), causes?:[{id, label, set?:{model params}, do (html),
 *                       fix? (per-cause fix; overrides the problem's fix)}],
 *                       set?:{model params}, do? (html), fix?:{label, set:{model params}, text (html)}}],
 *            labels?:{...} }
 *            Live ventilator screen (volume control, constant flow): pressure–time, flow–time and volume–time traces sweep
 *            like a monitor. Problem chips (and cause chips) change the model; Inspiratory hold reveals the plateau,
 *            Expiratory hold reveals total PEEP (auto-PEEP); "Try the fix" applies the fix settings. Readouts: peak,
 *            plateau, PEEP set / total, VT in / out, alarms; formula chips peak − plateau and plateau − PEEP.
 *            Model params (any of): vt, peep, rr, flow, R, C, tau (expiratory time constant, s; default R·C/1000),
 *            leak (0–1 cuff leak), disc (true = disconnected), dbl (true = double triggering), starve (cmH₂O of patient
 *            pull during inspiration = flow starvation), bp (text shown in the patient chip), patient (text).
 *   vcomp  { intro? (html), zones:[{id, label, icon?}], items:[{id, label, when (short), zone, sev, icon?, signs:[html],
 *            do:[html], link?:{label, href}}], labels?:{all, signs, do, tap} }
 *            Complication map: a ventilated patient with tappable body zones (count badges) + filter chips → cards.
 * PUBLIC: window.PulmVent = { model(params) -> {series, peak, plat, tpeep, vti, vte, rr, alarms}, fig(params, opts?) -> svg html }
 *   fig opts: {hold:'insp'|'exp', vol:false, w, label (aria)}.
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('PulmVent: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, reduced = U.reduced;
  var icon = S.icon;
  U.addIcons({
    vent: '<rect x="3" y="4" width="13" height="12" rx="2"/><path d="M5.5 12l2-3 2 2 2-4 2 3M16 9h3a2 2 0 0 1 2 2v9M8 16v4h13"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L2 10l8-8z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }

  /* ------------------------------------------------------------ teaching model: volume control, constant flow */
  var WIN = 9, DT = 0.01;
  function model(prm, o) {
    o = o || {};
    var vt = prm.vt, peep = prm.disc ? 0 : prm.peep, F = prm.flow / 60, R = prm.R, C = prm.C, lk = prm.disc ? 1 : (prm.leak || 0);
    var T = 60 / prm.rr, Ti = vt / 1000 / F, hold = o.hold === 'insp' ? 0.5 : 0;
    var tau = prm.tau || R * C / 1000, Te = Math.max(0.2, T - Ti);
    var vin = vt * (1 - lk), e = Math.exp(-Te / tau);
    var vend = prm.dbl ? 0 : vin * e / (1 - e);             // steady-state trapped volume (auto-PEEP)
    var s = [], t = 0, V = vend, k = 0, plat = null, tpeep = null, pk = 0, last = peep;
    function push(p, f, vol) { s.push([t, p, f, vol]); if (p > pk) pk = p; last = p; t += DT; }
    var nb = o.hold === 'exp' ? Math.max(1, Math.floor((WIN - 1.6) / T)) : 1e9;
    while (t < WIN - 1e-6) {
      var start = k * T, vol = 0;
      if (o.hold === 'exp' && k >= nb) { // expiratory hold after the last breath: no flow, airway pressure climbs to total PEEP
        var pt = peep + V / C;
        while (t < WIN - 1e-6) { var a = Math.min(1, (t - start) / 0.4); push(peep + (pt - peep) * (prm.disc ? 0 : a), 0, s.length ? s[s.length - 1][3] : 0); }
        tpeep = prm.disc ? 0 : pt;
        break;
      }
      var reps = prm.dbl && k % 2 === 0 ? 2 : 1;               // double trigger: a 2nd breath on top of the first
      for (var r = 0; r < reps; r++) {
        var t0 = t;
        while (t - t0 < Ti - 1e-6 && t < WIN) {
          var ti = t - t0, ramp = Math.min(1, ti / 0.05);
          V += F * 1000 * DT * (1 - lk); vol += F * 1000 * DT;
          var p = peep * (1 - lk * 0.7) + V / C + R * F * ramp * (1 - lk * 0.6);
          if (prm.starve) p -= prm.starve * Math.sin(Math.PI * ti / Ti) * 0.9;
          if (prm.disc) p = 0.6 + 0.4 * ramp;
          push(p, prm.flow * ramp + (prm.starve ? 0 : 0), vol);
        }
      }
      if (hold && k === 0 && t < WIN) {
        var p0 = last, pl = peep + V / C, th = t;
        while (t - th < hold - 1e-6 && t < WIN) { var b = Math.min(1, (t - th) / 0.08); push(prm.disc ? 0.5 : p0 + (pl - p0) * b, 0, vol); }
        plat = prm.disc ? 0 : pl;
      }
      var te0 = t, pEnd = last, vStart = vol, vtExh = 0;
      while (t < start + (reps === 2 ? 2 : 1) * T - 1e-6 + (reps === 2 ? 0 : 0) && t < WIN) {
        if (k + 1 >= nb && o.hold === 'exp' && t - te0 >= Te - 1e-6) break;
        var dV = V * (1 - Math.exp(-DT / tau)); V -= dV;
        var ex = prm.disc ? 0 : dV;
        vtExh += ex; vol = vStart - vtExh * (lk > 0 && !prm.disc ? 1 : 1);
        var pa = peep + (pEnd - peep) * Math.exp(-(t - te0) / 0.06);
        push(prm.disc ? 0.5 : pa, prm.disc ? 0 : -ex / 1000 / DT * 60, Math.max(0, vol));
      }
      k += reps === 2 ? 2 : 1;
    }
    var pPlat = peep + (vend + vin * (prm.dbl ? 2 : 1)) / C, pTot = peep + vend / C;
    var vte = prm.disc ? 0 : Math.round(vin * (prm.dbl ? 2 : 1)), peakA = Math.round(pk);
    var rrShown = prm.dbl ? prm.rr * 1.5 : prm.rr;
    var al = [];
    if (peakA >= prm.limit) al.push({ sev: 'critical', text: 'High pressure' });
    if (prm.disc || lk > 0.15) al.push({ sev: 'critical', text: prm.disc ? 'Low pressure · disconnect' : 'Low pressure' });
    if (vte < vt * 0.8) al.push({ sev: 'severe', text: 'Low exhaled VT' });
    if (prm.disc) al.push({ sev: 'severe', text: 'Low minute volume' });
    if (prm.dbl) al.push({ sev: 'moderate', text: 'High RR' });
    return { series: s, peak: peakA, plat: Math.round(plat != null ? plat : pPlat), platSeen: plat != null, tpeep: Math.round(tpeep != null ? tpeep : pTot), tpeepSeen: tpeep != null,
      peep: peep, vti: vt * (prm.dbl ? 2 : 1), vte: vte, rr: Math.round(rrShown), autop: Math.round(pTot - peep), alarms: al, limit: prm.limit, disc: !!prm.disc, Ti: Ti, T: T };
  }

  /* ------------------------------------------------------------ drawing */
  var GEO = { w: 340, x0: 30, pTop: 8, pH: 92, fTop: 112, fH: 62, vTop: 186, vH: 40 };
  function paths(m, top, vol) {
    var g = GEO, sx = (g.w - g.x0 - 6) / WIN, pMax = Math.max(40, Math.ceil((Math.max(m.peak, m.limit) + 6) / 10) * 10);
    var vMax = Math.max(600, Math.ceil(m.vti / 200) * 200 + 100);
    var dP = '', dF = '', dV = '';
    m.series.forEach(function (q, i) {
      var X = (g.x0 + q[0] * sx).toFixed(1), c = i ? 'L' : 'M';
      dP += c + X + ' ' + (g.pTop + g.pH - clamp(q[1], -5, pMax) / pMax * g.pH).toFixed(1);
      dF += c + X + ' ' + (g.fTop + g.fH / 2 - clamp(q[2], -100, 100) / 100 * (g.fH / 2)).toFixed(1);
      dV += c + X + ' ' + (g.vTop + g.vH - clamp(q[3], 0, vMax) / vMax * g.vH).toFixed(1);
    });
    return { dP: dP, dF: dF, dV: dV, pMax: pMax, sx: sx };
  }
  function frame(m, pa, vol, o) {
    var g = GEO, h = vol ? g.vTop + g.vH + 8 : g.fTop + g.fH + 6, yP = function (v) { return (g.pTop + g.pH - v / pa.pMax * g.pH).toFixed(1); };
    var s = '', step = pa.pMax > 50 ? 20 : 10;
    for (var v = 0; v < pa.pMax; v += step) s += '<path class="wv-g" d="M' + g.x0 + ' ' + yP(v) + 'H' + (g.w - 4) + '"/><text class="wv-ax" x="' + (g.x0 - 4) + '" y="' + (+yP(v) + 3) + '" text-anchor="end">' + v + '</text>';
    s += '<path class="wv-lim" d="M' + g.x0 + ' ' + yP(m.limit) + 'H' + (g.w - 4) + '"/><text class="wv-limt" x="' + (g.w - 6) + '" y="' + (+yP(m.limit) - 3) + '" text-anchor="end">alarm ' + m.limit + '</text>';
    s += '<text class="wv-ax vl-lab" x="4" y="' + (g.pTop + 8) + '">Paw</text>';
    s += '<path class="wv-g vl-zero" d="M' + g.x0 + ' ' + (g.fTop + g.fH / 2) + 'H' + (g.w - 4) + '"/><text class="wv-ax vl-lab" x="4" y="' + (g.fTop + 8) + '">Flow</text>';
    if (vol) s += '<path class="wv-g" d="M' + g.x0 + ' ' + (g.vTop + g.vH) + 'H' + (g.w - 4) + '"/><text class="wv-ax vl-lab" x="4" y="' + (g.vTop + 8) + '">Vol</text>';
    return { h: h, grid: s, yP: yP };
  }
  function marks(m, pa, fr, o) {
    var s = '', g = GEO;
    // peak marker at the highest point; plateau / total PEEP markers when the holds were done
    var ip = 0; m.series.forEach(function (q, i) { if (q[0] < WIN * 0.6 && q[1] > m.series[ip][1]) ip = i; });
    var xp = g.x0 + m.series[ip][0] * pa.sx, yPk = +fr.yP(m.peak), right = xp > g.w - 70;
    var ty = Math.max(10, yPk - 3);
    if (right && Math.abs(ty - (+fr.yP(m.limit) - 3)) < 12) ty = yPk + 13;
    s += '<circle class="wv-pk" cx="' + xp.toFixed(1) + '" cy="' + fr.yP(m.peak) + '" r="3.5"/><text class="wv-pkt" x="' + (right ? xp - 5 : xp + 5).toFixed(1) + '" y="' + ty + '"' + (right ? ' text-anchor="end"' : '') + '>Peak ' + m.peak + '</text>';
    if (o.hold === 'insp' && m.platSeen) {
      var xl = g.x0 + (m.Ti + 0.4) * pa.sx;
      s += '<circle class="wv-pl" cx="' + xl.toFixed(1) + '" cy="' + fr.yP(m.plat) + '" r="3.5"/><text class="wv-plt" x="' + (xl + 5).toFixed(1) + '" y="' + (+fr.yP(m.plat) + 12) + '">Plateau ' + m.plat + '</text>';
    }
    if (o.hold === 'exp' && m.tpeepSeen) {
      var xe = g.w - 50;
      s += '<circle class="wv-pl" cx="' + xe + '" cy="' + fr.yP(m.tpeep) + '" r="3.5"/><text class="wv-plt" x="' + (xe - 4) + '" y="' + (+fr.yP(m.tpeep) - 6) + '" text-anchor="end">Total PEEP ' + m.tpeep + '</text>';
    }
    s += '<text class="wv-pe" x="' + (g.x0 + 2) + '" y="' + (+fr.yP(m.peep) + 11) + '">PEEP ' + m.peep + '</text>';
    return s;
  }
  function fig(prm, o) {
    o = o || {};
    var m = model(prm, o), vol = o.vol !== false;
    if (o.hold) m.peak = model(prm, {}).peak;   // a hold must not change the displayed peak
    var pa = paths(m, 0, vol), fr = frame(m, pa, vol, o);
    return '<svg class="wv-svg vl-svg" viewBox="0 0 ' + GEO.w + ' ' + fr.h + '" role="img" aria-label="' + esc(o.label || ('Ventilator waveforms: peak ' + m.peak + ' cmH2O')) + '">' + fr.grid +
      '<path class="wv-p" d="' + pa.dP + '"/><path class="wv-f" d="' + pa.dF + '"/>' + (vol ? '<path class="vl-v" d="' + pa.dV + '"/>' : '') + marks(m, pa, fr, o) + '</svg>';
  }

  /* ------------------------------------------------------------ vlab: live ventilator waveform lab */
  function VLab(host, data) {
    var L = data.vlab, Lb = Object.assign({ hold: 'Inspiratory hold', ehold: 'Expiratory hold', fix: 'Try the fix', undo: 'Undo fix', think: 'Think', act: 'Do', alarms: 'Alarms', none: 'No alarm', resist: 'Peak − plateau', drive: 'Plateau − PEEP' }, L.labels || {});
    var pi = 0, ci = 0, hold = '', fixed = false, P = uid('vl'), cur = null, prevSvg = '', raf = 0, t0 = 0, vis = false;
    host.classList.add('vl');
    host.innerHTML = (L.intro ? '<p class="vl-intro">' + L.intro + '</p>' : '') +
      '<div class="seg seg-sm vl-pre" role="group" aria-label="Problem">' + L.problems.map(function (p, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(p.sev) + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card vl-card"><div class="vl-scr"><div class="vl-hd"><span>' + icon('vent') + 'VC-AC</span><span class="vl-set"></span></div>' +
      '<div class="vl-al" aria-live="polite"></div><div class="vl-fig"></div>' +
      '<div class="vl-btns"><button type="button" class="chip-b vl-ih" aria-pressed="false">' + icon('pause') + esc(Lb.hold) + '</button>' +
      '<button type="button" class="chip-b vl-eh" aria-pressed="false">' + icon('pause') + esc(Lb.ehold) + '</button></div></div>' +
      '<div class="wav-nums vl-nums" aria-live="polite"></div><div class="vl-fx"></div>' +
      '<div class="vl-cs"></div><div class="wav-tx vl-tx"></div>' +
      '<button type="button" class="btn btn-sm vl-fix">' + icon('wrench') + '<span>' + esc(Lb.fix) + '</span></button></div>';
    function prm() {
      var p = L.problems[pi], c = p.causes ? p.causes[ci] : null;
      var f = (c && c.fix) || p.fix;   // a cause may carry its own fix
      return Object.assign({}, L.base, p.set || {}, c && c.set || {}, fixed && f ? f.set : {});
    }
    function draw() {
      var fg = $('.vl-fig', host);
      var x = prm(), m = model(x, { hold: hold });
      if (hold) m.peak = model(x, {}).peak;   // pressing a hold must not change the displayed peak
      var pa = paths(m, 0, true), fr = frame(m, pa, true, { hold: hold });
      cur = m;
      var body = '<path class="wv-p" d="' + pa.dP + '"/><path class="wv-f" d="' + pa.dF + '"/><path class="vl-v" d="' + pa.dV + '"/>' + marks(m, pa, fr, { hold: hold });
      var live = !reduced();
      fg.innerHTML = '<svg class="wv-svg vl-svg" viewBox="0 0 ' + GEO.w + ' ' + fr.h + '" role="img" aria-label="Live ventilator waveforms: pressure, flow and volume over time. Peak ' + m.peak + ' cmH2O.">' +
        '<defs><clipPath id="' + P + 'n"><rect class="vl-cn" x="0" y="0" width="' + (live ? GEO.x0 : GEO.w) + '" height="' + fr.h + '"/></clipPath><clipPath id="' + P + 'o"><rect class="vl-co" x="' + (live ? GEO.x0 : GEO.w) + '" y="0" width="' + GEO.w + '" height="' + fr.h + '"/></clipPath></defs>' +
        fr.grid + '<g clip-path="url(#' + P + 'o)" class="vl-old">' + (prevSvg || body) + '</g><g clip-path="url(#' + P + 'n)">' + body + '</g>' +
        (live ? '<rect class="vl-cur" x="' + GEO.x0 + '" y="0" width="7" height="' + fr.h + '"/>' : '') + '</svg>';
      prevSvg = body; swapped = false; t0 = performance.now();
    }
    var swapped = false;
    function tick(now) {
      raf = 0;
      if (!vis || reduced()) return;
      var g = GEO, span = g.w - 4 - g.x0, el = Math.max(0, now - t0), f = (el / 1000 % WIN) / WIN, x = g.x0 + f * span;
      if (!swapped && el >= WIN * 1000) { var o = $('.vl-old', host); if (o) o.innerHTML = prevSvg; swapped = true; }
      var cn = $('.vl-cn', host), co = $('.vl-co', host), cu = $('.vl-cur', host);
      if (cn) cn.setAttribute('width', x.toFixed(1));
      if (co) co.setAttribute('x', (x + 7).toFixed(1));
      if (cu) cu.setAttribute('x', x.toFixed(1));
      raf = requestAnimationFrame(tick);
    }
    function go() { if (!raf && vis && !reduced()) raf = requestAnimationFrame(tick); }
    function render() {
      var p = L.problems[pi], c = p.causes ? p.causes[ci] : null, x = prm(), f = (c && c.fix) || p.fix;
      pressed($$('.vl-pre .seg-b', host), function (b) { return +b.dataset.i === pi; });
      $('.vl-ih', host).setAttribute('aria-pressed', String(hold === 'insp'));
      $('.vl-eh', host).setAttribute('aria-pressed', String(hold === 'exp'));
      draw();
      var m = cur;
      $('.vl-set', host).innerHTML = 'VT ' + x.vt + ' · RR ' + x.rr + ' · PEEP ' + x.peep + ' · flow ' + x.flow;
      $('.vl-al', host).innerHTML = m.alarms.length ? m.alarms.map(function (a) { return '<span class="vl-a" style="' + sevVars(a.sev) + '">' + icon('warn') + esc(a.text) + '</span>'; }).join('') : '<span class="vl-a vl-ok">' + icon('check') + esc(Lb.none) + '</span>';
      function nb(l, v, sev, sub) { return '<div style="' + sevVars(sev) + '"><span>' + l + '</span><b>' + v + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; }
      var hp = hold === 'insp', he = hold === 'exp', noSeal = m.disc || (x.leak || 0) > 0.15;
      $('.vl-nums', host).innerHTML = nb('Peak', m.peak, m.peak >= m.limit ? 'critical' : m.peak < x.peep + 8 ? 'severe' : 'normal', 'cmH₂O') +
        nb('Plateau', hp && !noSeal ? m.plat : hp ? '--' : '?', !hp ? 'info' : noSeal ? 'severe' : m.plat > 30 ? 'critical' : 'normal', hp ? (m.disc ? 'no seal' : noSeal ? 'leak: unreliable' : '≤ 30') : 'insp. hold') +
        nb('PEEP', m.disc ? 0 : he ? m.tpeep : x.peep, m.disc ? 'critical' : he && m.tpeep - x.peep >= 3 ? 'critical' : 'info', m.disc ? 'measured (set ' + x.peep + ')' : he ? 'total (set ' + x.peep + ')' : 'set') +
        nb('VT out', m.vte, m.vte < x.vt * 0.8 ? 'critical' : 'normal', 'in ' + m.vti) +
        nb('RR', m.rr, m.rr > x.rr ? 'moderate' : 'info', '/min');
      var res = m.peak - m.plat, dp = m.plat - m.peep, hv = hp && !noSeal;
      $('.vl-fx', host).innerHTML = '<span class="vl-f' + (hv ? '' : ' off') + '" style="' + sevVars(hv && res > 10 ? 'severe' : 'info') + '"><b>' + esc(Lb.resist) + '</b> = ' + (hv ? res : hp ? '--' : '?') + '<small>airway resistance part (normal ≤ 10)</small></span>' +
        '<span class="vl-f' + (hv ? '' : ' off') + '" style="' + sevVars(hv && dp >= 15 ? 'severe' : 'info') + '"><b>' + esc(Lb.drive) + '</b> = ' + (hv ? dp : hp ? '--' : '?') + '<small>driving pressure: lung stiffness (aim &lt; 15)</small></span>';
      $('.vl-cs', host).innerHTML = p.causes ? '<div class="vl-csl"><b>' + esc(Lb.think) + ':</b> ' + p.causes.map(function (q, i) {
        return '<button type="button" class="chip-b chip-sm vl-c" data-i="' + i + '" aria-pressed="' + (i === ci) + '">' + esc(q.label) + '</button>';
      }).join('') + '</div>' : '';
      $$('.vl-c', host).forEach(function (b) { b.addEventListener('click', function () { ci = +b.dataset.i; fixed = false; render(); }); });
      var tx = $('.vl-tx', host);
      tx.setAttribute('style', sevVars(fixed ? 'normal' : p.sev));
      tx.innerHTML = '<p>' + (fixed && f ? f.text : p.text) + '</p>' + (!fixed && (c && c.do || p.do) ? '<p class="wav-c"><b>' + esc(Lb.act) + ':</b> ' + (c && c.do || p.do) + '</p>' : '') +
        (x.patient && !fixed ? '<p class="wav-c vl-pt">' + icon('user') + x.patient + '</p>' : '') +
        (!hp && !he && p.id !== 'normal' ? '<p class="wav-c vl-hint">Tap <b>' + esc(Lb.hold) + '</b> to see the plateau' + (p.set && p.set.tau ? ', or <b>' + esc(Lb.ehold) + '</b> to unmask trapped air' : '') + '.</p>' : '');
      var fb = $('.vl-fix', host);
      fb.hidden = !f;
      if (f) { $('span', fb).textContent = fixed ? Lb.undo : f.label || Lb.fix; fb.setAttribute('aria-pressed', String(fixed)); }
      go();
    }
    $$('.vl-pre .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { pi = +b.dataset.i; ci = 0; fixed = false; render(); }); });
    $('.vl-ih', host).addEventListener('click', function () { hold = hold === 'insp' ? '' : 'insp'; render(); });
    $('.vl-eh', host).addEventListener('click', function () { hold = hold === 'exp' ? '' : 'exp'; render(); });
    $('.vl-fix', host).addEventListener('click', function () { fixed = !fixed; render(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) go(); }).observe($('.vl-fig', host));
    } else vis = true;
    render();
    host.vlTest = { state: function () { return { pi: pi, ci: ci, hold: hold, fixed: fixed, m: cur, prm: prm() }; } };
  }
  S.register('vlab', VLab, 'vlab');

  /* ------------------------------------------------------------ vcomp: complication map on a ventilated patient */
  var ZONES = {   // tap areas on the figure (viewBox 220 300)
    brain: '<ellipse cx="110" cy="34" rx="26" ry="24"/>',
    face: '<path d="M88 46 h44 v20 h-44z"/>',
    airway: '<path d="M100 66 h20 v40 h-20z"/>',
    lungs: '<path d="M64 112 C60 140 58 170 66 190 L104 186 V112 C92 104 72 104 64 112Z M156 112 C160 140 162 170 154 190 L116 186 V112 C128 104 148 104 156 112Z"/>',
    heart: '<ellipse cx="114" cy="168" rx="16" ry="14"/>',
    gut: '<path d="M70 198 H150 V246 H70Z"/>',
    skin: '<path d="M22 118 l18 -10 18 90 -16 4z M198 118 l-18 -10 -18 90 16 4z"/>',
    legs: '<path d="M78 250 H106 V296 H78Z M114 250 H142 V296 H114Z"/>',
    body: '<path d="M60 102 H160 V112 H60Z"/>'
  };
  function patientSVG(zones, counts) {
    var s = '<svg class="vc-svg" viewBox="0 0 220 300" role="img" aria-label="Ventilated patient: tap a body area to see its complications">' +
      '<g class="vc-body"><path d="M72 104 C64 98 52 104 40 108 L22 118 L42 202 L60 196 L66 150 L68 250 L76 298 H106 L110 252 L114 298 H144 L152 250 L154 150 L160 196 L178 202 L198 118 L180 108 C168 104 156 98 148 104 L126 98 V86 H94 V98Z"/>' +
      '<ellipse cx="110" cy="44" rx="28" ry="32"/></g>' +
      '<path class="vc-lung" d="M66 114 C60 140 60 168 68 186 L104 182 V114 C92 106 74 106 66 114Z"/><path class="vc-lung" d="M154 114 C160 140 160 168 152 186 L116 182 V114 C128 106 146 106 154 114Z"/>' +
      '<path class="vc-tube" d="M110 84 V136 M110 136 L98 150 M110 136 L122 150"/><path class="vc-ett" d="M110 56 V128"/><circle class="vc-cuff" cx="110" cy="96" r="5"/>' +
      '<path class="vc-circ" d="M110 56 C112 40 140 30 170 34 L210 30"/>' +
      '<path class="vc-heart" d="M104 160 C100 152 110 148 114 156 C118 148 130 152 124 162 L114 178Z"/>' +
      '<path class="vc-gut" d="M84 206 C96 200 120 204 132 210 C140 222 126 232 112 230 C98 236 84 226 84 206Z"/>' +
      '<circle class="vc-eye" cx="100" cy="40" r="2.4"/><circle class="vc-eye" cx="120" cy="40" r="2.4"/>' +
      zones.map(function (z) {
        var n = counts[z.id] || 0;
        return '<g class="vc-z" data-z="' + esc(z.id) + '" tabindex="-1">' + (ZONES[z.id] || '') + '</g>';
      }).join('') + '</svg>';
    return s;
  }
  var BADGE = { brain: [140, 22], face: [140, 58], airway: [128, 86], lungs: [168, 130], heart: [136, 176], gut: [158, 214], skin: [18, 150], legs: [154, 280], body: [176, 104] };
  function VComp(host, data) {
    var C = data.vcomp, Lb = Object.assign({ all: 'All', signs: 'Watch for', do: 'Do', tap: 'Tap a body area or a chip.' }, C.labels || {});
    var zone = 'all', open = null, counts = {};
    C.items.forEach(function (it) { counts[it.zone] = (counts[it.zone] || 0) + 1; });
    host.classList.add('vc');
    var zs = C.zones.filter(function (z) { return counts[z.id]; });
    host.innerHTML = (C.intro ? '<p class="vc-intro">' + C.intro + '</p>' : '') +
      '<div class="vc-grid"><figure class="card vc-fig"><div class="vc-pic">' + patientSVG(zs, counts) + zs.map(function (z) {
        var b = BADGE[z.id] || [110, 150];
        return '<button type="button" class="vc-badge" data-z="' + esc(z.id) + '" style="left:' + (b[0] / 220 * 100).toFixed(1) + '%;top:' + (b[1] / 300 * 100).toFixed(1) + '%" aria-label="' + esc(z.label) + ': ' + counts[z.id] + ' complications">' + counts[z.id] + '</button>';
      }).join('') + '</div><figcaption class="fine">' + esc(Lb.tap) + '</figcaption></figure>' +
      '<div class="vc-side"><div class="vc-chips" role="group" aria-label="Body area">' + [{ id: 'all', label: Lb.all }].concat(zs).map(function (z) {
        return '<button type="button" class="chip-b chip-sm vc-zc" data-z="' + esc(z.id) + '">' + (z.icon ? icon(z.icon) : '') + esc(z.label) + (z.id === 'all' ? '' : ' <small>' + counts[z.id] + '</small>') + '</button>';
      }).join('') + '</div>' +
      '<div class="vc-list">' + C.items.map(function (it) {
        return '<div class="cx-card card vc-card" data-id="' + esc(it.id) + '" data-z="' + esc(it.zone) + '" style="' + sevVars(it.sev) + '"><button type="button" class="cx-b" aria-expanded="false">' + icon(it.icon || 'warn') + '<span class="cx-l"><b>' + esc(it.label) + '</b><small>' + esc(it.when) + '</small></span>' + icon('right', 'cx-ch') + '</button>' +
          '<div class="cx-d" hidden><p class="cx-k">' + esc(Lb.signs) + '</p><ul>' + it.signs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p class="cx-k cx-do">' + esc(Lb.do) + '</p><ul>' + it.do.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
          (it.link ? '<a class="btn btn-sm btn-ghost" href="' + esc(it.link.href) + '">' + icon('right') + esc(it.link.label) + '</a>' : '') + '</div></div>';
      }).join('') + '</div></div></div>';
    function filt(z) {
      zone = z;
      pressed($$('.vc-zc', host), function (b) { return b.dataset.z === z; });
      $$('.vc-badge, .vc-z', host).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-z') === z); b.classList.toggle('dim', z !== 'all' && b.getAttribute('data-z') !== z); });
      $$('.vc-card', host).forEach(function (c) { c.hidden = !(z === 'all' || c.dataset.z === z); });
    }
    function toggle(id) {
      var willOpen = open !== id;
      $$('.vc-card', host).forEach(function (x) { var on = willOpen && x.dataset.id === id; $('.cx-d', x).hidden = !on; $('.cx-b', x).setAttribute('aria-expanded', String(on)); x.classList.toggle('on', on); });
      open = willOpen ? id : null;
    }
    function pick(z) {
      filt(zone === z ? 'all' : z);
      var list = $('.vc-list', host);
      if (zone !== 'all' && window.matchMedia && window.matchMedia('(max-width: 720px)').matches && list.scrollIntoView) list.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    }
    $$('.vc-zc', host).forEach(function (b) { b.addEventListener('click', function () { filt(b.dataset.z); }); });
    $$('.vc-badge', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.z); }); });
    $$('.vc-z', host).forEach(function (g) { g.addEventListener('click', function () { pick(g.getAttribute('data-z')); }); });
    $$('.vc-card .cx-b', host).forEach(function (b) { b.addEventListener('click', function () { toggle(b.parentNode.dataset.id); }); });
    filt('all');
  }
  S.register('vcomp', VComp, 'vcomp');

  window.PulmVent = { model: model, fig: fig };
})();
