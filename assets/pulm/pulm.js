/*!
 * PulmUI — add-on components for ShockUI (assets/shock/shock.js) used by the pulmonary (Respiratory) lessons.
 * First used by modules/pulmonary/ards.html. Pure vanilla JS, no dependencies, offline.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + pulm.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js (classify, calc, meds and the optional 3D lungs), THIS file, the page data file (window.SHOCK_DATA),
 *   then ShockUI.mount(window.SHOCK_DATA). Put the component names in page.sections[].components. A component whose data
 *   key is missing is skipped with a console.warn (same rule as shock.js). The 3D lungs (classify lungs3d:true) need the
 *   "three" import map in the page <head> (copy it from modules/pulmonary/ards.html).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   alveolus  { intro? (html), phases:[{id, label, sub?, sev, text (html), bullets?:[html],
 *                 look:{fluid, hyaline, cells, surf (surfactant left), type2, fibro} (each 0–1),
 *                 shunt (0–1 shunt fraction on PEEP 5), recruit (0–1: share of that shunt PEEP 15 can reopen)}],
 *               o2:{title?, note? (html), hb? (g/dL, default 12), paco2? (default 40), avd? (CaO2 − CvO2 mL/dL, default 5)} }
 *               Alveolus + capillary picture per phase (slider + chips) and an "oxygen test": FiO₂ slider and PEEP 5/10/15 →
 *               PaO₂, SpO₂, P/F from a simple shunt model (why more O₂ barely helps a shunt; PEEP reopens recruitable units).
 *   lpv       { intro? (html), start?:{sex:'m'|'f', cm, mlkg, peep, pplat}, note? (html) }
 *               Lung-protective ventilation calculator: sex + height → predicted body weight (ARDSNet formula), mL/kg → VT;
 *               measured plateau + PEEP → driving pressure and static compliance, with target checks.
 *   wave      { intro? (html), vt, peep, flow (L/min), presets:[{id, label, sub?, sev, R (cmH₂O/L/s), C (mL/cmH₂O),
 *                 vt?, peep?, text (html), causes?:[text], fix? (html)}] }
 *               Volume-control pressure–time + flow–time waveforms with an inspiratory-hold toggle; VT / PEEP sliders;
 *               readouts Ppeak, Pplat, driving pressure, peak − plateau, compliance.
 *   peeptab   { intro? (html), tables:[{id, label, sub?, cols:[[FiO₂ (0–1), PEEP text]]}], goal (html), note? (html) }
 *               PEEP/FiO₂ table stepper (ARDSNet lower / higher PEEP tables).
 *   prone     { intro? (html), criteria?:[{label, text}], spots:[{id, x, y (pin, viewBox 360x170), label, icon?, sev?, care:[html]}],
 *               checklist?:{title, items:[text]}, note? (html) }
 *               Prone patient map: tap a numbered pin for the care at that spot; a tick-off "before the turn" checklist.
 *   classify picture type vis:{type:'ct', pattern:'none'|'dependent'|'prone'|'hilar'|'lobar', note?} — a schematic axial CT
 *               slice (flat fallback for the 3D lungs; anterior up, patient's right on screen left).
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('PulmUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid;
  var icon = S.icon;
  U.addIcons({
    vent: '<rect x="3" y="4" width="13" height="12" rx="2"/><path d="M5.5 12l2-3 2 2 2-4 2 3M16 9h3a2 2 0 0 1 2 2v9M8 16v4h13"/>',
    prone: '<circle cx="5" cy="11" r="2.5"/><path d="M8 12h13M9 15h12M3 19h18"/>',
    calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function seeded(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }

  /* ------------------------------------------------------------ oxygen physiology (teaching model) */
  function satOf(p) { p = Math.max(1, p); return 1 / (23400 / (p * p * p + 150 * p) + 1); }       // Severinghaus
  function contentOf(p, hb) { return 1.34 * hb * satOf(p) + 0.003 * p; }
  // PaO₂ for a shunt fraction qs at FiO₂ f: end-capillary blood is fully loaded at PAO₂; shunted blood keeps venous content
  function shuntPaO2(f, qs, o) {
    o = o || {};
    var hb = o.hb || 12, paco2 = o.paco2 || 40, avd = o.avd || 5;
    var pao = Math.max(30, f * 713 - paco2 / 0.8), cc = contentOf(pao, hb);
    qs = clamp(qs, 0, 0.8);
    var ca = cc - avd * qs / (1 - qs);
    var lo = 15, hi = pao;
    for (var k = 0; k < 40; k++) { var mid = (lo + hi) / 2; if (contentOf(mid, hb) < ca) lo = mid; else hi = mid; }
    var pa = (lo + hi) / 2;
    return { pao2: pa, sat: satOf(pa) * 100, pf: pa / f, pA: pao };
  }

  /* ------------------------------------------------------------ 1) alveolus: phases of ARDS + oxygen test */
  function alvSVG(L, p) {
    var f = clamp(L.fluid || 0, 0, 1), hy = clamp(L.hyaline || 0, 0, 1), ce = clamp(L.cells || 0, 0, 1), su = clamp(L.surf == null ? 1 : L.surf, 0, 1);
    var t2 = clamp(L.type2 || 0, 0, 1), fb = clamp(L.fibro || 0, 0, 1);
    var cx = 180, cy = 96, r = 74 - fb * 14, i, s = '';
    var top = cy + r - f * 2 * r * 0.92;                                        // fluid level
    s += '<defs><clipPath id="' + p + 'c"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath>' +
      '<linearGradient id="' + p + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc9c9"/><stop offset="1" stop-color="#f08c8c"/></linearGradient></defs>';
    // capillary along the bottom, with red cells
    s += '<path class="av-cap" d="M8 196 C80 176 280 176 352 196 L352 214 C280 196 80 196 8 214 Z"/>';
    s += '<g class="av-rbc">';
    for (i = 0; i < 7; i++) s += '<ellipse cx="' + (20 + i * 50) + '" cy="' + (199 - Math.sin(i) * 2) + '" rx="10" ry="5"/>';
    s += '</g>';
    // alveolus: wall, air, fluid
    s += '<circle class="av-air" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
    if (f > 0.01) s += '<rect class="av-fluid" clip-path="url(#' + p + 'c)" x="0" y="' + top.toFixed(1) + '" width="360" height="220" fill="url(#' + p + 'f)"/>';
    s += '<circle class="av-wall" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
    if (hy > 0.01) s += '<circle class="av-hy" cx="' + cx + '" cy="' + cy + '" r="' + (r - 4) + '" style="stroke-width:' + (2 + hy * 7).toFixed(1) + '"/>';
    // surfactant (yellow dots lining the wall)
    var ns = Math.round(su * 22);
    for (i = 0; i < ns; i++) { var a = (i / 22) * Math.PI * 2 + 0.2; s += '<circle class="av-surf" cx="' + (cx + Math.cos(a) * (r - 4)).toFixed(1) + '" cy="' + (cy + Math.sin(a) * (r - 4)).toFixed(1) + '" r="2.6"/>'; }
    // type II cells proliferating (cuboidal bumps)
    var nt = Math.round(t2 * 9);
    for (i = 0; i < nt; i++) { var b = Math.PI * (0.15 + i * 0.19); s += '<rect class="av-t2" x="' + (cx + Math.cos(b) * (r - 9) - 5).toFixed(1) + '" y="' + (cy - Math.sin(b) * (r - 9) - 5).toFixed(1) + '" width="10" height="10" rx="2.5"/>'; }
    // neutrophils (purple, lobed nuclei) in the fluid and crossing from the capillary
    var nc = Math.round(ce * 9);
    for (i = 0; i < nc; i++) {
      var x = cx - r * 0.6 + seeded(i + 3) * r * 1.2, y = Math.max(top + 8, cy + r * 0.1) + seeded(i + 11) * r * 0.55;
      if (i >= 6) { x = 120 + (i - 6) * 55; y = cy + r - 2; }
      s += '<g class="av-pmn" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><circle r="7"/><path d="M-3 -1a2 2 0 1 1 3 2a2 2 0 1 1 3 -2"/></g>';
    }
    // fibrosis: collagen strands
    if (fb > 0.01) {
      s += '<g class="av-fib" style="opacity:' + fb.toFixed(2) + '" clip-path="url(#' + p + 'c)">';
      for (i = 0; i < 6; i++) s += '<path d="M' + (cx - r) + ' ' + (cy - r + 16 + i * 22) + ' C' + (cx - 30) + ' ' + (cy - r + i * 22) + ' ' + (cx + 30) + ' ' + (cy - r + 32 + i * 22) + ' ' + (cx + r) + ' ' + (cy - r + 12 + i * 22) + '"/>';
      s += '</g><circle class="av-thick" cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="stroke-width:' + (3 + fb * 9).toFixed(1) + '"/>';
    }
    // O₂ path: air → blood; blocked when the alveolus is flooded
    var blocked = f > 0.45 || fb > 0.6;
    s += '<g class="av-o2' + (blocked ? ' blk' : '') + '"><path d="M' + cx + ' ' + (cy - 28) + ' V' + (cy + r + 14) + '"/><path d="M' + (cx - 7) + ' ' + (cy + r + 6) + ' l7 9 7 -9"/>' +
      '<text x="' + (cx + 10) + '" y="' + (cy - 20) + '">O₂</text>' + (blocked ? '<path class="av-x" d="M' + (cx - 11) + ' ' + (cy + 18) + ' l22 22 M' + (cx + 11) + ' ' + (cy + 18) + ' l-22 22"/>' : '') + '</g>';
    // labels
    var lb = [];
    if (f > 0.05) lb.push([12, 40, 'Protein-rich fluid']);
    if (hy > 0.05) lb.push([270, 40, 'Hyaline membrane']);
    if (su < 0.6) lb.push([270, 22, 'Surfactant lost → collapse']);
    if (nc) lb.push([12, 22, 'Neutrophils']);
    if (t2 > 0.05) lb.push([12, 58, 'Type II cells regrow']);
    if (fb > 0.05) lb.push([270, 58, 'Collagen: stiff, scarred']);
    if (!lb.length) lb.push([12, 22, 'Thin wall, dry, open']);
    s += lb.map(function (q) { return '<text class="av-lb" x="' + q[0] + '" y="' + q[1] + '">' + esc(q[2]) + '</text>'; }).join('');
    s += '<text class="av-cl" x="180" y="219" text-anchor="middle">capillary</text>';
    return '<svg class="av-svg" viewBox="0 0 360 222" role="img" aria-label="Alveolus above a pulmonary capillary: ' + esc(lb.map(function (q) { return q[2]; }).join(', ')) + (blocked ? '; oxygen cannot cross' : '; oxygen crosses into the blood') + '">' + s + '</svg>';
  }
  function Alveolus(host, data) {
    var A = data.alveolus, pi = 0, f = 0.6, peep = 5, P = uid('av'), O = A.o2 || {};
    host.classList.add('alv');
    host.innerHTML = (A.intro ? '<p class="alv-intro">' + A.intro + '</p>' : '') +
      '<div class="card alv-card"><div class="seg seg-sm alv-ph" role="group" aria-label="Phase of ARDS">' + A.phases.map(function (ph, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(ph.sev) + '"><b>' + esc(ph.label) + '</b>' + (ph.sub ? '<small>' + esc(ph.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<label class="sr-only" for="' + P + 'r">Phase</label><input type="range" class="alv-r" id="' + P + 'r" min="0" max="' + (A.phases.length - 1) + '" step="1" value="0">' +
      '<div class="alv-grid"><figure class="alv-fig"></figure><div class="alv-tx"></div></div></div>' +
      '<div class="card alv-o2"><h3 class="alv-h">' + icon('lungs') + esc(O.title || 'Oxygen test: does more O₂ fix it?') + '</h3>' +
      '<div class="alv-o2g"><div><div class="hc-row"><label for="' + P + 'f"><b>FiO₂</b></label><output class="alv-fv" for="' + P + 'f"></output>' +
      '<input type="range" id="' + P + 'f" min="21" max="100" step="1" value="60"></div>' +
      '<p class="eyebrow">PEEP (cmH₂O)</p><div class="seg seg-sm alv-peep" role="group" aria-label="PEEP">' + [5, 10, 15].map(function (v) { return '<button type="button" class="seg-b" data-p="' + v + '"><b>' + v + '</b></button>'; }).join('') + '</div></div>' +
      '<div class="alv-out" aria-live="polite"></div></div>' + (O.note ? '<p class="fine">' + O.note + '</p>' : '') + '</div>';
    var fig = $('.alv-fig', host), tx = $('.alv-tx', host), out = $('.alv-out', host), rng = $('.alv-r', host);
    function shuntNow() { var ph = A.phases[pi], k = peep === 15 ? 1 : peep === 10 ? 0.55 : 0; return ph.shunt * (1 - (ph.recruit || 0) * k); }
    function paintO2() {
      var qs = shuntNow(), r = shuntPaO2(f, qs, O), r21 = shuntPaO2(1, qs, O), sev = r.pf <= 100 ? 'critical' : r.pf <= 200 ? 'severe' : r.pf <= 300 ? 'moderate' : 'normal';
      $('.alv-fv', host).textContent = Math.round(f * 100) + '%';
      pressed($$('.alv-peep .seg-b', host), function (b) { return +b.dataset.p === peep; });
      out.setAttribute('style', sevVars(sev));
      out.innerHTML = '<div class="alv-nums"><div><span>Shunt</span><b>' + Math.round(qs * 100) + '%</b></div><div><span>PaO₂</span><b>' + Math.round(r.pao2) + '</b><small>mmHg</small></div>' +
        '<div><span>SpO₂</span><b>' + Math.round(r.sat) + '%</b></div><div><span>P/F</span><b>' + Math.round(r.pf) + '</b></div></div>' +
        '<p>' + (qs > 0.25 ? 'Even on <b>100% O₂</b> the PaO₂ only reaches <b>' + Math.round(r21.pao2) + '</b>: blood passing flooded alveoli never meets the oxygen. ' + (A.phases[pi].recruit > 0.2 ? '<b>PEEP</b> reopens recruitable alveoli and shrinks the shunt.' : 'Little is recruitable now: PEEP helps less.') :
          qs > 0.1 ? 'Moderate shunt: O₂ helps, PEEP helps more.' : 'Little shunt: a small FiO₂ change moves the PaO₂ a lot.') + '</p>';
    }
    function render() {
      var ph = A.phases[pi];
      pressed($$('.alv-ph .seg-b', host), function (b) { return +b.dataset.i === pi; });
      rng.value = pi; rng.setAttribute('aria-valuetext', ph.label);
      fig.innerHTML = alvSVG(ph.look || {}, P);
      tx.setAttribute('style', sevVars(ph.sev));
      tx.innerHTML = '<h3 class="cls-h">' + esc(ph.label) + (ph.sub ? ' <small>' + esc(ph.sub) + '</small>' : '') + '</h3><p>' + ph.text + '</p>' +
        (ph.bullets ? '<ul class="alv-ul">' + ph.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' : '');
      paintO2();
    }
    $$('.alv-ph .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { pi = +b.dataset.i; render(); }); });
    rng.addEventListener('input', function () { pi = +rng.value; render(); });
    $('#' + P + 'f', host).addEventListener('input', function (e) { f = +e.target.value / 100; paintO2(); });
    $$('.alv-peep .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { peep = +b.dataset.p; paintO2(); }); });
    render();
    host.alvTest = { set: function (i, fio2, pp) { pi = i; if (fio2) f = fio2; if (pp) peep = pp; render(); }, shunt: shuntNow, model: shuntPaO2 };
  }

  /* ------------------------------------------------------------ 2) lpv: PBW → VT; plateau → driving pressure, compliance */
  function pbw(sex, cm) { return (sex === 'f' ? 45.5 : 50) + 0.91 * (cm - 152.4); }
  function ftin(cm) { var inch = cm / 2.54, ft = Math.floor(inch / 12), i = Math.round(inch - ft * 12); if (i === 12) { ft++; i = 0; } return ft + ' ft ' + i + ' in'; }
  function Lpv(host, data) {
    var L = data.lpv, st = Object.assign({ sex: 'm', cm: 175, mlkg: 6, peep: 10, pplat: 26 }, L.start || {}), P = uid('lpv');
    host.classList.add('lpv');
    function row(k, label, unit, min, max, step) {
      return '<div class="hc-row"><label for="' + P + k + '"><b>' + esc(label) + '</b>' + (unit ? ' <small>' + esc(unit) + '</small>' : '') + '</label><output class="hc-v" data-k="' + k + '" for="' + P + k + '"></output>' +
        '<input type="range" id="' + P + k + '" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + st[k] + '"></div>';
    }
    host.innerHTML = (L.intro ? '<p class="lpv-intro">' + L.intro + '</p>' : '') + '<div class="lpv-grid">' +
      '<div class="card lpv-c"><span class="eyebrow">' + icon('calc') + ' Step 1 · Set the tidal volume</span>' +
      '<div class="seg seg-sm lpv-sex" role="group" aria-label="Sex (for the PBW formula)"><button type="button" class="seg-b" data-s="m"><b>Male</b></button><button type="button" class="seg-b" data-s="f"><b>Female</b></button></div>' +
      row('cm', 'Height', 'cm', 140, 200, 1) + '<p class="lpv-ft fine"></p>' + row('mlkg', 'Tidal volume', 'mL/kg PBW', 4, 10, 0.5) +
      '<div class="lpv-res" aria-live="polite"></div></div>' +
      '<div class="card lpv-c"><span class="eyebrow">' + icon('vent') + ' Step 2 · Check the pressures</span>' + row('pplat', 'Plateau pressure', 'cmH₂O', 14, 40, 1) + row('peep', 'PEEP', 'cmH₂O', 5, 20, 1) +
      '<div class="lpv-res2" aria-live="polite"></div></div></div>' + (L.note ? '<p class="fine">' + L.note + '</p>' : '');
    function chk(ok, text) { return '<li class="lpv-ck ' + (ok ? 'ok' : 'bad') + '">' + icon(ok ? 'check' : 'warn') + '<span>' + text + '</span></li>'; }
    function paint() {
      pressed($$('.lpv-sex .seg-b', host), function (b) { return b.dataset.s === st.sex; });
      $$('output[data-k]', host).forEach(function (o) { o.textContent = o.dataset.k === 'mlkg' ? st.mlkg.toFixed(1) : String(st[o.dataset.k]); });
      $('.lpv-ft', host).textContent = '= ' + ftin(st.cm);
      var w = pbw(st.sex, st.cm), vt = Math.round(w * st.mlkg / 10) * 10, vt6 = Math.round(w * 6 / 10) * 10;
      $('.lpv-res', host).innerHTML = '<p class="lpv-f">PBW = ' + (st.sex === 'f' ? '45.5' : '50') + ' + 0.91 × (' + st.cm + ' − 152.4) = <b>' + w.toFixed(1) + ' kg</b></p>' +
        '<div class="lpv-big" style="' + sevVars(st.mlkg <= 6 ? 'normal' : st.mlkg <= 8 ? 'moderate' : 'critical') + '"><span>VT</span><b>' + vt + '</b><small>mL</small></div>' +
        '<ul class="lpv-cks">' + chk(st.mlkg >= 4 && st.mlkg <= 8, '4–8 mL/kg PBW (start at <b>6</b> = ' + vt6 + ' mL)') + chk(st.mlkg <= 6, 'ARDS target: <b>6 mL/kg</b> PBW') + '</ul>' +
        '<p class="fine">PBW comes from <b>height and sex</b>, not the scale: lungs do not grow with body weight.</p>';
      var dp = st.pplat - st.peep, c = dp > 0 ? vt / dp : 0;
      $('.lpv-res2', host).innerHTML = '<div class="lpv-nums"><div><span>Driving pressure</span><b>' + dp + '</b><small>Pplat − PEEP</small></div><div><span>Compliance</span><b>' + (dp > 0 ? Math.round(c) : '--') + '</b><small>mL/cmH₂O = VT ÷ ΔP</small></div></div>' +
        '<ul class="lpv-cks">' + chk(st.pplat <= 30, 'Plateau ≤ 30 cmH₂O' + (st.pplat > 30 ? (st.mlkg <= 4 ? ': already at 4 mL/kg: higher PEEP, prone, ECMO referral' : ': ↓ VT by 1 mL/kg steps (to 4)') : '')) + chk(dp > 0 && dp < 15, 'Driving pressure &lt; 15' + (dp >= 15 ? ': lower VT or find a better PEEP' : '')) + (dp > 0 ? chk(c >= 30, 'Compliance ' + (c >= 30 ? '≥ 30 (less stiff)' : '&lt; 30: stiff, "baby" lung')) : '') + '</ul>';
    }
    $$('input[type=range]', host).forEach(function (i) { i.addEventListener('input', function () {
      st[i.dataset.k] = +i.value;
      if (st.pplat <= st.peep) { if (i.dataset.k === 'peep') st.pplat = Math.min(40, st.peep + 1); else st.peep = Math.max(5, st.pplat - 1); if (st.pplat <= st.peep) st.pplat = st.peep + 1; }   // Pplat is always above PEEP
      $$('input[type=range]', host).forEach(function (j) { j.value = st[j.dataset.k]; });
      paint(); }); });
    $$('.lpv-sex .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { st.sex = b.dataset.s; paint(); }); });
    paint();
    host.lpvTest = { pbw: pbw, state: function () { return st; } };
  }

  /* ------------------------------------------------------------ 3) wave: peak vs plateau waveform explorer */
  function Wave(host, data) {
    var W = data.wave, pi = 0, hold = true, vt = W.vt, peep = W.peep, flow = (W.flow || 60) / 60, P = uid('wv');
    host.classList.add('wav');
    host.innerHTML = (W.intro ? '<p class="wav-intro">' + W.intro + '</p>' : '') +
      '<div class="seg seg-sm wav-pre" role="group" aria-label="Lung and airway">' + W.presets.map(function (p, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(p.sev) + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card wav-card"><div class="wav-top"><span class="eyebrow">' + icon('vent') + ' Volume control · constant flow ' + Math.round(flow * 60) + ' L/min</span>' +
      '<button type="button" class="chip-b wav-hold" aria-pressed="true">' + icon('clock') + 'Inspiratory hold</button></div>' +
      '<div class="wav-fig"></div><div class="wav-nums" aria-live="polite"></div>' +
      '<div class="wav-sl"><div class="hc-row"><label for="' + P + 'v"><b>VT</b> <small>mL</small></label><output class="hc-v" data-k="vt"></output><input type="range" id="' + P + 'v" data-k="vt" min="300" max="800" step="10"></div>' +
      '<div class="hc-row"><label for="' + P + 'p"><b>PEEP</b> <small>cmH₂O</small></label><output class="hc-v" data-k="peep"></output><input type="range" id="' + P + 'p" data-k="peep" min="5" max="20" step="1"></div></div>' +
      '<div class="wav-tx"></div></div>';
    function vals() {
      var p = W.presets[pi], C = p.C, R = p.R;
      var pplat = peep + vt / C, ppk = pplat + R * flow;
      return { p: p, C: C, R: R, pplat: pplat, ppk: ppk, dp: pplat - peep, res: ppk - pplat };
    }
    function svg(x) {
      var w = 340, h = 200, ph = 120, x0 = 34, tmax = 6, sx = (w - x0 - 6) / tmax, top = Math.max(50, Math.ceil((x.ppk + 6) / 10) * 10), sy = (ph - 14) / top;
      var ti = vt / 1000 / flow, th = hold ? 0.5 : 0, tau = x.R * x.C / 1000, T = 3;
      function pr(t) {
        t = t % T;
        if (t < ti) return peep + x.R * flow + (flow * t * 1000) / x.C - (t < 0.05 ? x.R * flow * (1 - t / 0.05) : 0);
        if (t < ti + th) { var k = (t - ti) / 0.08; return t - ti < 0.08 ? x.ppk + (x.pplat - x.ppk) * k : x.pplat; }
        var te = t - ti - th, top = th ? x.pplat : x.ppk - x.R * flow * 0.6;
        return peep + (top - peep) * Math.exp(-te / Math.max(0.05, tau));
      }
      function fl(t) {
        t = t % T;
        if (t < ti) return flow * 60;
        if (t < ti + th) return 0;
        var te = t - ti - th; return -(x.pplat - peep) / (x.R) * 60 * Math.exp(-te / Math.max(0.05, tau)) * (th ? 1 : 1.1);
      }
      var d = '', dF = '', n = 300;
      for (var i = 0; i <= n; i++) {
        var t = i / n * tmax, X = (x0 + t * sx).toFixed(1);
        d += (i ? 'L' : 'M') + X + ' ' + (ph - 4 - clamp(pr(t), 0, top) * sy).toFixed(1);
        dF += (i ? 'L' : 'M') + X + ' ' + (ph + 42 - clamp(fl(t), -90, 90) / 90 * 32).toFixed(1);
      }
      var yP = function (v) { return (ph - 4 - v * sy).toFixed(1); };
      var gs = [], gstep = top > 60 ? 20 : 10; for (var g = 0; g < top - 4; g += gstep) gs.push(g);
      var grid = gs.map(function (v) { return '<path class="wv-g" d="M' + x0 + ' ' + yP(v) + 'H' + (w - 4) + '"/><text class="wv-ax" x="' + (x0 - 4) + '" y="' + (+yP(v) + 3) + '" text-anchor="end">' + v + '</text>'; }).join('');
      var xpk = x0 + ti * sx, xpl = x0 + (ti + 0.4) * sx;
      return '<svg class="wv-svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Airway pressure waveform: peak ' + Math.round(x.ppk) + ', plateau ' + Math.round(x.pplat) + ', PEEP ' + peep + ' cmH2O">' + grid +
        '<path class="wv-lim" d="M' + x0 + ' ' + yP(30) + 'H' + (w - 4) + '"/><text class="wv-limt" x="' + (w - 6) + '" y="' + (+yP(30) - 3) + '" text-anchor="end">Pplat limit 30</text>' +
        '<text class="wv-ax" x="4" y="' + (+yP(top - 2) + 3) + '">cmH₂O</text><path class="wv-p" d="' + d + '"/>' +
        '<path class="wv-g" d="M' + x0 + ' ' + (ph + 42) + 'H' + (w - 4) + '"/><path class="wv-f" d="' + dF + '"/><text class="wv-ax" x="4" y="' + (ph + 18) + '">flow</text>' +
        '<g class="wv-mk"><circle cx="' + xpk.toFixed(1) + '" cy="' + yP(x.ppk) + '" r="4" class="wv-pk"/><text x="' + (xpk + 6).toFixed(1) + '" y="' + Math.max(10, +yP(x.ppk) - 4) + '" class="wv-pkt">Peak ' + Math.round(x.ppk) + '</text>' +
        (hold ? '<circle cx="' + xpl.toFixed(1) + '" cy="' + yP(x.pplat) + '" r="4" class="wv-pl"/><text x="' + (xpl + 6).toFixed(1) + '" y="' + (+yP(x.pplat) + 13) + '" class="wv-plt">Plateau ' + Math.round(x.pplat) + '</text>' : '') +
        '<text x="' + (x0 + 2) + '" y="' + (+yP(peep) + 12) + '" class="wv-pe">PEEP ' + peep + '</text></g></svg>';
    }
    function render() {
      var x = vals(), p = x.p;
      pressed($$('.wav-pre .seg-b', host), function (b) { return +b.dataset.i === pi; });
      $('.wav-hold', host).setAttribute('aria-pressed', String(hold));
      $('.wav-fig', host).innerHTML = svg(x);
      $$('.wav-sl output', host).forEach(function (o) { o.textContent = o.dataset.k === 'vt' ? vt : peep; });
      $('#' + P + 'v', host).value = vt; $('#' + P + 'p', host).value = peep;
      function nb(l, v, sev, sub) { return '<div style="' + sevVars(sev) + '"><span>' + l + '</span><b>' + v + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; }
      $('.wav-nums', host).innerHTML = nb('Peak', Math.round(x.ppk), x.ppk > 40 ? 'severe' : 'info') +
        nb('Plateau', hold ? Math.round(x.pplat) : '?', !hold ? 'info' : x.pplat > 30 ? 'critical' : 'normal', hold ? '' : 'needs a hold') +
        nb('Peak − plat', hold ? Math.round(x.res) : '?', hold && x.res > 10 ? 'moderate' : 'info', 'airways') +
        nb('ΔP', hold ? Math.round(x.dp) : '?', !hold ? 'info' : x.dp >= 15 ? 'critical' : 'normal', 'Pplat − PEEP') +
        nb('Compliance', hold ? Math.round(vt / x.dp) : '?', !hold ? 'info' : vt / x.dp < 30 ? 'moderate' : 'normal', 'mL/cmH₂O');
      $('.wav-tx', host).setAttribute('style', sevVars(p.sev));
      $('.wav-tx', host).innerHTML = '<p>' + p.text + '</p>' + (p.causes ? '<p class="wav-c"><b>Think:</b> ' + p.causes.map(esc).join(' · ') + '</p>' : '') + (p.fix ? '<p class="wav-c"><b>Do:</b> ' + p.fix + '</p>' : '') +
        (hold ? '' : '<p class="wav-c"><b>No hold:</b> you can see the peak only. Press <b>Inspiratory hold</b> (0.5 s, no flow) to read the plateau.</p>');
    }
    $$('.wav-pre .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { pi = +b.dataset.i; var p = W.presets[pi]; vt = p.vt || W.vt; peep = p.peep || W.peep; render(); }); });
    $('.wav-hold', host).addEventListener('click', function () { hold = !hold; render(); });
    $$('.wav-sl input', host).forEach(function (i) { i.addEventListener('input', function () { if (i.dataset.k === 'vt') vt = +i.value; else peep = +i.value; render(); }); });
    render();
    host.wavTest = { vals: vals };
  }

  /* ------------------------------------------------------------ 4) peeptab: PEEP/FiO₂ table stepper */
  function PeepTab(host, data) {
    var T = data.peeptab, ti = 0, ci = 0, P = uid('pt');
    host.classList.add('ptab');
    host.innerHTML = (T.intro ? '<p class="ptab-intro">' + T.intro + '</p>' : '') + '<div class="card ptab-card">' +
      (T.tables.length > 1 ? '<div class="seg seg-sm ptab-t" role="group" aria-label="Table">' + T.tables.map(function (t, i) { return '<button type="button" class="seg-b" data-i="' + i + '"><b>' + esc(t.label) + '</b>' + (t.sub ? '<small>' + esc(t.sub) + '</small>' : '') + '</button>'; }).join('') + '</div>' : '') +
      '<div class="ptab-wrap"><table class="ptab-tbl"><tbody></tbody></table></div>' +
      '<label class="sr-only" for="' + P + 'r">Step through the table</label><input type="range" class="ptab-r" id="' + P + 'r" min="0" step="1" value="0">' +
      '<div class="ptab-now" aria-live="polite"></div><p class="ptab-goal">' + T.goal + '</p></div>' + (T.note ? '<p class="fine">' + T.note + '</p>' : '');
    var rng = $('.ptab-r', host);
    function render() {
      var t = T.tables[ti], cols = t.cols; ci = Math.min(ci, cols.length - 1);
      pressed($$('.ptab-t .seg-b', host), function (b) { return +b.dataset.i === ti; });
      rng.max = cols.length - 1; rng.value = ci;
      $('tbody', host).innerHTML = '<tr><th scope="row">FiO₂</th>' + cols.map(function (c, i) { return '<td class="' + (i === ci ? 'on' : '') + '" data-i="' + i + '">' + c[0].toFixed(1) + '</td>'; }).join('') + '</tr>' +
        '<tr><th scope="row">PEEP</th>' + cols.map(function (c, i) { return '<td class="' + (i === ci ? 'on' : '') + '" data-i="' + i + '">' + esc(c[1]) + '</td>'; }).join('') + '</tr>';
      var c = cols[ci];
      rng.setAttribute('aria-valuetext', 'FiO2 ' + c[0].toFixed(1) + ', PEEP ' + c[1]);
      $('.ptab-now', host).innerHTML = '<span>FiO₂ <b>' + Math.round(c[0] * 100) + '%</b></span>' + icon('right') + '<span>PEEP <b>' + esc(c[1]) + '</b> cmH₂O</span>';
      $$('td[data-i]', host).forEach(function (td) { td.addEventListener('click', function () { ci = +td.dataset.i; render(); }); });
      var on = $('td.on', host); if (on && on.scrollIntoView && host.dataset.seen) { var w = $('.ptab-wrap', host); w.scrollLeft = Math.max(0, on.offsetLeft - w.clientWidth / 2); }
      host.dataset.seen = '1';
    }
    $$('.ptab-t .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { ti = +b.dataset.i; render(); }); });
    rng.addEventListener('input', function () { ci = +rng.value; render(); });
    render();
  }

  /* ------------------------------------------------------------ 5) prone: positioning care map + checklist */
  function proneSVG() {
    return '<svg class="pr-svg" viewBox="0 0 360 170" role="img" aria-label="Patient lying prone on a bed, head turned to the side, arms in the swimmer position, chest and pelvis supported, belly free">' +
      '<rect x="6" y="128" width="348" height="12" rx="5" class="pr-bed"/><rect x="18" y="140" width="8" height="24" class="pr-leg"/><rect x="334" y="140" width="8" height="24" class="pr-leg"/>' +
      '<rect x="20" y="112" width="44" height="16" rx="7" class="pr-pad"/><rect x="88" y="110" width="66" height="18" rx="8" class="pr-pad"/><rect x="176" y="112" width="46" height="16" rx="7" class="pr-pad"/>' +
      '<rect x="292" y="116" width="34" height="12" rx="6" class="pr-pad"/>' +
      '<path class="pr-body" d="M72 104 C84 86 120 82 160 86 C182 88 196 84 214 88 C236 92 250 98 282 102 C304 104 322 106 334 112 C338 116 334 120 326 120 L300 118 C270 118 246 118 222 116 L196 116 C186 124 166 124 156 116 L120 114 C96 114 80 114 72 104Z"/>' +
      '<ellipse cx="44" cy="100" rx="20" ry="15" class="pr-head"/><path d="M28 96 C34 88 50 86 60 92" class="pr-hair"/>' +
      '<path class="pr-arm" d="M78 94 C66 78 56 70 42 70 C34 70 30 74 32 78"/><path class="pr-arm" d="M96 112 C108 120 124 124 132 124"/>' +
      '<path class="pr-ett" d="M30 108 C22 114 14 114 8 108"/>' +
      '<path class="pr-belly" d="M158 116 C164 124 182 124 192 116" />' +
      '<text x="170" y="152" text-anchor="middle" class="pr-cap">belly hangs free · chest + pelvis supported</text></svg>';
  }
  function Prone(host, data) {
    var R = data.prone, open = null, done = {};
    host.classList.add('prn');
    host.innerHTML = (R.intro ? '<p class="prn-intro">' + R.intro + '</p>' : '') +
      (R.criteria ? '<div class="prn-crit">' + R.criteria.map(function (c) { return '<div class="prn-c"><b>' + esc(c.label) + '</b><span>' + c.text + '</span></div>'; }).join('') + '</div>' : '') +
      '<div class="prn-grid"><div class="card prn-map"><div class="prn-fig">' + proneSVG() + '<div class="prn-pins">' + R.spots.map(function (sp, i) {
        return '<button type="button" class="prn-pin" data-id="' + esc(sp.id) + '" style="left:' + (sp.x / 360 * 100).toFixed(2) + '%;top:' + (sp.y / 170 * 100).toFixed(2) + '%;' + sevVars(sp.sev || 'severe') + '" aria-pressed="false" aria-label="' + esc((i + 1) + '. ' + sp.label) + '">' + (i + 1) + '</button>';
      }).join('') + '</div></div><div class="prn-card" aria-live="polite"></div></div>' +
      (R.checklist ? '<div class="card prn-ck"><span class="eyebrow">' + icon('check') + ' ' + esc(R.checklist.title) + '</span><ul>' + R.checklist.items.map(function (t, i) {
        return '<li><label><input type="checkbox" data-i="' + i + '"><span>' + t + '</span></label></li>';
      }).join('') + '</ul><p class="prn-ckc fine"></p></div>' : '') + '</div>' + (R.note ? '<p class="fine">' + R.note + '</p>' : '');
    var card = $('.prn-card', host);
    function show(id) {
      open = id;
      pressed($$('.prn-pin', host), function (b) { return b.dataset.id === id; });
      var sp = find(R.spots, id), n = R.spots.indexOf(sp) + 1;
      card.setAttribute('style', sevVars(sp.sev || 'severe'));
      card.innerHTML = '<h3 class="cls-h"><span class="prn-n">' + n + '</span>' + (sp.icon ? icon(sp.icon) : '') + esc(sp.label) + '</h3><ul>' + sp.care.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        '<p class="fine">' + n + ' of ' + R.spots.length + ' · tap another number</p>';
    }
    $$('.prn-pin', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    function cnt() { var n = Object.keys(done).filter(function (k) { return done[k]; }).length, N = R.checklist.items.length; $('.prn-ckc', host).textContent = n === N ? 'All ' + N + ' done: ready to turn (team of 4–5, one person at the head runs the count).' : n + ' of ' + N + ' done'; }
    if (R.checklist) { $$('.prn-ck input', host).forEach(function (c) { c.addEventListener('change', function () { done[c.dataset.i] = c.checked; cnt(); }); }); cnt(); }
    show(R.spots[0].id);
  }

  /* ------------------------------------------------------------ classify picture: schematic axial CT slice */
  function ctSVG(v) {
    var pat = v.pattern || 'none', id = uid('ct');
    function lung(side) {
      var sg = side === 'r' ? -1 : 1, cx = 100 + sg * 44;
      return 'M' + (100 + sg * 12) + ' 40 C' + (cx + sg * 30) + ' 30 ' + (cx + sg * 44) + ' 60 ' + (cx + sg * 42) + ' 92 C' + (cx + sg * 40) + ' 118 ' + (cx + sg * 20) + ' 128 ' + (100 + sg * 14) + ' 120 C' + (100 + sg * 20) + ' 100 ' + (100 + sg * 8) + ' 70 ' + (100 + sg * 12) + ' 40Z';
    }
    var fill = pat === 'none' ? '' : '<g clip-path="url(#' + id + ')">';
    if (pat === 'dependent') fill += '<rect x="0" y="86" width="200" height="60" class="ct-wet"/><rect x="0" y="72" width="200" height="16" class="ct-wet" opacity=".5"/>';
    if (pat === 'prone') fill += '<rect x="0" y="26" width="200" height="22" class="ct-wet" opacity=".7"/><rect x="0" y="48" width="200" height="10" class="ct-wet" opacity=".35"/>';
    if (pat === 'hilar') fill += '<ellipse cx="66" cy="80" rx="26" ry="24" class="ct-wet" opacity=".75"/><ellipse cx="134" cy="80" rx="26" ry="24" class="ct-wet" opacity=".75"/>';
    if (pat === 'lobar') fill += '<rect x="0" y="80" width="96" height="60" class="ct-wet"/>';
    if (pat !== 'none') fill += '</g>';
    var grav = pat === 'dependent' ? '<path class="ct-arw" d="M186 44v60m-6 -8l6 8 6-8"/><text x="182" y="38" text-anchor="end" class="ct-t">gravity</text>' :
      pat === 'prone' ? '<path class="ct-arw" d="M186 104v-60m-6 8l6-8 6 8"/><text x="182" y="118" text-anchor="end" class="ct-t">gravity (prone)</text>' : '';
    var lab = { none: 'Normal: both lungs black (air)', dependent: 'Supine ARDS: the back is white (airless)', prone: 'Prone: the back reopens; less, more even', hilar: 'Cardiogenic edema: around the hila', lobar: 'Pneumonia: one lobe' }[pat] || '';
    return '<svg class="cl-svg cl-ct" viewBox="0 0 200 150" role="img" aria-label="Schematic CT slice of the chest. ' + esc(lab) + '">' +
      '<defs><clipPath id="' + id + '"><path d="' + lung('r') + lung('l') + '"/></clipPath></defs>' +
      '<ellipse cx="100" cy="80" rx="92" ry="62" class="ct-body"/><path d="' + lung('r') + '" class="ct-lung"/><path d="' + lung('l') + '" class="ct-lung"/>' + fill +
      '<ellipse cx="104" cy="76" rx="16" ry="18" class="ct-heart"/><circle cx="100" cy="128" r="8" class="ct-spine"/>' +
      '<text x="8" y="20" class="ct-t">front</text><text x="8" y="146" class="ct-t">back</text><text x="24" y="84" class="ct-t ct-lr">R</text><text x="176" y="84" class="ct-t ct-lr">L</text>' + grav + '</svg>';
  }
  if (window.CardioUI && window.CardioUI.addVis) window.CardioUI.addVis('ct', ctSVG);

  S.register('alveolus', Alveolus, 'alveolus');
  S.register('lpv', Lpv, 'lpv');
  S.register('wave', Wave, 'wave');
  S.register('peeptab', PeepTab, 'peeptab');
  S.register('prone', Prone, 'prone');
  window.PulmUI = { shuntPaO2: shuntPaO2, pbw: pbw, ctSVG: ctSVG };
})();
