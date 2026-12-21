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
 *   --- added for acute pulmonary edema (generic): edema (Starling forces lab + schematic chest X-ray + lung ultrasound),
 *       classify picture type vis:{type:'cxr'}: formats in the "part 2" block near the END of this file.
 *   --- added for acute pulmonary embolism (generic): score (point-score calculators: Wells, PERC, sPESI + age-adjusted
 *       D-dimer), pecg (ECG findings explorer), rvspiral (clot burden → RV failure spiral lab), classify picture type
 *       vis:{type:'pa'}: formats in the "part 3" block at the END of this file.
 *   --- added for acute respiratory infection (generic): pna (setting → bugs + empiric drugs + tappable lobe X-ray), sorter
 *       (sort-into-bins game, e.g. isolation precautions), bundle (VAP-prevention lab: head-of-bed angle, cuff pressure,
 *       bundle picker), classify picture type vis:{type:'pna'}: formats in the "part 5" block at the END of this file.
 *   --- added for status asthmaticus (generic): tiring (the tiring asthma patient: stage slider, PaCO₂ crossover chart,
 *       signs, ABG, recording), ladder (escalation ladder), asthvent (asthma ventilator lab; needs vent.js): "part 8" block.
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

  /* ==========================================================================================================
   * PulmUI part 2 (added for acute pulmonary edema; generic). Same loading rules as above.
   * DATA FORMAT  (? = optional)
   *   edema     { intro? (html), pawp:{min, max, start, cut (cardiogenic cut-off, e.g. 18)}, leak?:{start (0–1)},
   *               presets:[{id, label, sub?, sev?, pawp, leak (0–1)}],
   *               stages:[{id, label, sev, cardio (html), leak (html), mixed? (html; shown in the mixed state, else cardio)}]
   *               (exactly 4: dry, early, interstitial, alveolar),
   *               cxr:{cardio:[[min stage, text, pureOnly?]], leak:[[min stage, text, pureOnly?]]} (clue chips under the X-ray;
   *               pureOnly = true hides the clue in the mixed picture, e.g. "normal heart size"), us?:[html × 4]
   *               (lung ultrasound line per stage), labels?:{pawp, leak, push, pull, lymph, cxr, us, cause:{cardio, leak, mixed}},
   *               note? (html) }
   *               Starling forces at the alveolar–capillary membrane: drag the hydrostatic push (PAWP) and/or damage the
   *               membrane (permeability) → fluid fills the interstitium, then the alveoli; a matching schematic chest X-ray
   *               (cephalization, Kerley B lines, effusions, bat wing vs patchy peripheral) and a lung-ultrasound B-line sketch.
   *               Teaching model, not physiology: hydro = max(0, PAWP − 12) / 6 (1 at 18, ~2.2 at 25: the classic X-ray
   *               bands), leak part = leak × (2.6 + max(0, PAWP − 8) / 10); wet = hydro + leak part; stages: dry < 0.15 ≤
   *               early ≤ 1 < interstitial ≤ 2.17 < alveolar (PAWP 13–18 / 19–25 / > 25 with an intact membrane).
   *               Cause: leak share > 0.6 = permeability, < 0.3 = pressure, else mixed.
   *   classify picture type vis:{type:'cxr', kind:'cardio'|'leak', stage (0–3), note?} — the same schematic chest X-ray.
   * PUBLIC: PulmUI.edemaModel(pawp, leak) -> {wet, stage, cause}, PulmUI.cxrSVG(kind, stage, opts?), PulmUI.usSVG(stage)
   * ========================================================================================================== */
  U.addIcons({
    mask: '<path d="M12 3c-3 0-6 6-6 11 0 3 2.5 5 6 5s6-2 6-5c0-5-3-11-6-11z"/><path d="M6 13H2M18 13h4M12 19v3"/>',
    xray: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 6v12M9 9c-2 0-3 2-3 5s1 3 3 3M15 9c2 0 3 2 3 5s-1 3-3 3M8 12h8"/>'
  });
  function edemaModel(pawp, leak) {
    leak = clamp(leak || 0, 0, 1);
    var hydro = Math.max(0, pawp - 12) / 6, lp = leak * (2.6 + Math.max(0, pawp - 8) / 10), wet = hydro + lp;
    var stage = wet < 0.15 ? 0 : wet <= 1 ? 1 : wet <= 2.17 ? 2 : 3, share = wet > 0 ? lp / wet : 0;
    return { wet: wet, hydro: hydro, leakPart: lp, stage: stage, cause: wet < 0.15 ? 'none' : share > 0.6 ? 'leak' : share < 0.3 ? 'cardio' : 'mixed' };
  }
  // schematic PA chest X-ray (viewBox 200x170). kind 'cardio' | 'leak' | 'mixed'; stage 0–3
  function cxrSVG(kind, stage, o) {
    o = o || {};
    var id = uid('cx'), c = kind !== 'leak', l = kind !== 'cardio', s = stage || 0, k = [], lb = [];
    var lungR = 'M96 30 C70 26 40 40 32 80 C26 110 28 140 34 150 C50 146 70 144 92 146 C94 110 96 60 96 30Z';
    var lungL = 'M104 30 C130 26 160 40 168 80 C174 110 172 140 166 150 C150 146 130 144 108 146 C106 110 104 60 104 30Z';
    var big = c && s >= 2 && !o.smallHeart;
    k.push('<rect width="200" height="170" rx="10" class="cx-bg"/>');
    k.push('<path d="M20 160 C18 100 30 40 60 22 C80 12 120 12 140 22 C170 40 182 100 180 160" class="cx-wall"/>');
    k.push('<defs><clipPath id="' + id + '"><path d="' + lungR + lungL + '"/></clipPath><radialGradient id="' + id + 'g"><stop offset="0" stop-color="#f1f3f5" stop-opacity=".95"/><stop offset="1" stop-color="#f1f3f5" stop-opacity="0"/></radialGradient></defs>');
    k.push('<path d="' + lungR + '" class="cx-lung"/><path d="' + lungL + '" class="cx-lung"/>');
    k.push('<g clip-path="url(#' + id + ')">');
    // vessels: lower-zone heavier normally; cephalization = upper-zone vessels as big as lower
    var up = c && s >= 1 ? 2.6 : 1.1, lo = 2.2;
    [[-1], [1]].forEach(function (d) {
      var sg = d[0], hx = 100 + sg * 22;
      k.push('<path class="cx-ves" style="stroke-width:' + up + '" d="M' + hx + ' 74 L' + (hx + sg * 16) + ' 46 M' + hx + ' 74 L' + (hx + sg * 30) + ' 54"/>');
      k.push('<path class="cx-ves" style="stroke-width:' + lo + '" d="M' + hx + ' 84 L' + (hx + sg * 22) + ' 120 M' + hx + ' 84 L' + (hx + sg * 38) + ' 108"/>');
    });
    if (c && s >= 2) {   // Kerley B lines at the lateral bases + peribronchial haze
      [[36, 1], [164, -1]].forEach(function (q) { for (var i = 0; i < 4; i++) k.push('<path class="cx-kb" d="M' + q[0] + ' ' + (112 + i * 7) + ' h' + (q[1] * 11) + '"/>'); });
      k.push('<ellipse cx="74" cy="84" rx="20" ry="26" fill="url(#' + id + 'g)" opacity=".35"/><ellipse cx="126" cy="84" rx="20" ry="26" fill="url(#' + id + 'g)" opacity=".35"/>');
    }
    if (c && s >= 3) k.push('<ellipse cx="72" cy="86" rx="28" ry="36" fill="url(#' + id + 'g)"/><ellipse cx="128" cy="86" rx="28" ry="36" fill="url(#' + id + 'g)"/>');   // bat wing
    if (c && s >= 2) k.push('<path class="cx-eff" d="M28 150 C40 136 52 134 64 150Z"/><path class="cx-eff" d="M172 150 C160 136 148 134 136 150Z"/>');   // effusions: blunted angles
    if (l && s >= 1) {   // patchy, peripheral, both sides; air bronchograms when dense
      var pts = [[44, 70], [52, 110], [40, 132], [62, 132], [156, 70], [148, 110], [160, 132], [138, 132], [70, 50], [130, 50]];
      var n = s === 1 ? 4 : s === 2 ? 8 : 10, r = s === 1 ? 9 : s === 2 ? 14 : 22;
      for (var i = 0; i < n; i++) k.push('<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="' + r + '" fill="url(#' + id + 'g)" opacity="' + (s === 3 ? 0.95 : 0.7) + '"/>');
      if (s >= 3) k.push('<path class="cx-ab" d="M80 76 L60 104 M68 92 L54 96 M120 76 L140 104 M132 92 L146 96"/>');
    }
    k.push('</g>');
    // mediastinum + heart (cardiothoracic ratio: normal < 0.5)
    k.push('<path class="cx-med" d="M92 18 L108 18 L110 60 L90 60Z"/>');
    k.push(big ? '<path class="cx-heart" d="M88 70 C64 74 50 102 56 140 L150 142 C156 112 146 84 116 70Z"/>' : '<path class="cx-heart" d="M90 72 C74 78 66 104 70 138 L136 140 C142 112 134 86 112 72Z"/>');
    k.push('<path class="cx-dia" d="M26 152 C50 138 76 140 96 148 M104 148 C124 140 150 138 174 152"/>');
    // callouts
    function tag(x, y, t, a) { lb.push('<text x="' + x + '" y="' + y + '" class="cx-t"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + esc(t) + '</text>'); }
    if (s === 0) tag(100, 12, 'Clear lungs', 'middle');
    if (c && s >= 1) tag(6, 38, 'Cephalization');
    if (c && s >= 2) { tag(194, 104, 'Kerley B', 'end'); tag(6, 166, 'Effusions'); }
    if (big) tag(100, 166, 'Big heart', 'middle');
    if (c && s >= 3) tag(194, 38, 'Bat wing', 'end');
    if (l && s >= 1) tag(194, kind === 'leak' ? 40 : 26, kind === 'leak' ? 'Patchy, peripheral' : '+ patchy leak', 'end');
    if (kind === 'leak' && s >= 1) tag(100, 166, 'Normal heart size, no effusions', 'middle');
    if (kind === 'leak' && s >= 3) tag(6, 26, 'Air bronchograms');
    var aria = 'Schematic chest X-ray: ' + (s === 0 ? 'clear lungs' : (c ? (s >= 1 ? 'upper-lobe vessels enlarged (cephalization)' : '') + (s >= 2 ? ', Kerley B lines, small effusions' + (big ? ', large heart' : '') : '') + (s >= 3 ? ', bat-wing perihilar opacities' : '') : '') + (l ? (c ? '; ' : '') + 'patchy peripheral opacities on both sides' + (kind === 'leak' ? ', normal heart size, no effusions' : '') : ''));
    return '<svg class="cx-svg" viewBox="0 0 200 170" role="img" aria-label="' + esc(aria) + '">' + k.join('') + lb.join('') + '</svg>';
  }
  // lung ultrasound sketch: pleural line + A-lines (dry) or B-lines (wet)
  function usSVG(stage) {
    var id = uid('us'), k = [], n = [0, 2, 4, 9][stage || 0];
    k.push('<defs><clipPath id="' + id + '"><path d="M60 8 L112 104 A110 110 0 0 1 8 104Z"/></clipPath></defs>');
    k.push('<path d="M60 8 L112 104 A110 110 0 0 1 8 104Z" class="us-fan"/>');
    k.push('<g clip-path="url(#' + id + ')"><path class="us-rib" d="M18 30 a10 10 0 0 1 20 0 M82 30 a10 10 0 0 1 20 0"/><path class="us-pl" d="M10 34 H110"/>');
    if (!n) for (var a = 0; a < 3; a++) k.push('<path class="us-a" d="M10 ' + (56 + a * 22) + ' H110"/>');
    for (var i = 0; i < n; i++) { var x = n >= 9 ? 22 + i * 9.5 : 30 + i * (60 / Math.max(1, n - 1 || 1)); if (n === 2) x = 40 + i * 40; k.push('<path class="us-b" d="M' + x.toFixed(1) + ' 34 L' + (x + (x - 60) * 0.35).toFixed(1) + ' 112"/>'); }
    k.push('</g><text x="60" y="128" class="us-t" text-anchor="middle">' + (n ? (n >= 9 ? 'Confluent B-lines' : n + ' B-lines') : 'A-lines (dry)') + '</text>');
    return '<svg class="us-svg" viewBox="0 0 120 132" role="img" aria-label="Lung ultrasound sketch: ' + (n ? (n >= 9 ? 'confluent B-lines (white lung)' : n + ' B-lines') : 'A-lines only, dry lung') + '">' + k.join('') + '</svg>';
  }
  // alveolar–capillary unit (viewBox 360x236)
  function unitSVG(st, P) {
    var m = st.m, wet = m.wet, leak = st.leak, pawp = st.pawp;
    var wi = clamp((wet - 0.15) / 1.6, 0, 1), wa = m.stage >= 3 ? clamp(0.4 + (wet - 2.17) / 2, 0.4, 0.9) : 0;
    var protein = leak > 0.15, k = [], i;
    k.push('<defs><clipPath id="' + P + 'a"><rect x="14" y="10" width="332" height="84" rx="34"/></clipPath></defs>');
    // alveolus
    k.push('<rect x="14" y="10" width="332" height="84" rx="34" class="eu-air"/>');
    if (wa > 0) {
      var top = 94 - wa * 84;
      k.push('<rect clip-path="url(#' + P + 'a)" x="0" y="' + top.toFixed(1) + '" width="360" height="100" class="eu-fl' + (protein ? ' eu-prot' : '') + '"/>');
      if (!protein || m.cause === 'mixed') for (i = 0; i < 9; i++) k.push('<circle clip-path="url(#' + P + 'a)" class="eu-foam" cx="' + (40 + i * 34) + '" cy="' + (top + 1).toFixed(1) + '" r="' + (4 + seeded(i) * 4).toFixed(1) + '"/>');
      if (protein) for (i = 0; i < 6; i++) k.push('<circle clip-path="url(#' + P + 'a)" class="eu-pd" cx="' + (50 + i * 50) + '" cy="' + (Math.max(top + 10, 70) + seeded(i + 4) * 14).toFixed(1) + '" r="3"/>');
    }
    k.push('<rect x="14" y="10" width="332" height="84" rx="34" class="eu-wall"/>');
    k.push('<text x="30" y="30" class="eu-lb">' + (m.stage >= 3 ? 'Alveolus (flooded)' : 'Alveolus (air)') + '</text>');
    // interstitium
    k.push('<rect x="14" y="100" width="332" height="44" rx="10" class="eu-int"/><rect x="14" y="100" width="332" height="44" rx="10" class="eu-intw" style="opacity:' + wi.toFixed(2) + '"/>');
    k.push('<text x="22" y="116" class="eu-lb">Interstitium</text>');
    // lymphatic (right)
    var lym = clamp(0.25 + wet * 0.35, 0.25, 1);
    k.push('<path class="eu-lym" d="M304 106 C320 110 324 130 340 138"/><path class="eu-lyma" style="opacity:' + lym.toFixed(2) + '" d="M308 108 C320 112 324 128 336 136"/><text x="300" y="138" class="eu-lb eu-lg" text-anchor="end">lymph</text>');
    // capillary
    k.push('<rect x="14" y="152" width="332" height="40" rx="20" class="eu-cap"/>');
    for (i = 0; i < 7; i++) k.push('<ellipse class="eu-rbc" cx="' + (40 + i * 46) + '" cy="172" rx="11" ry="5.5"/>');
    k.push('<text x="22" y="206" class="eu-lb eu-cl">Pulmonary capillary</text>');
    // membrane gaps (permeability)
    var gaps = Math.round(leak * 6);
    for (i = 0; i < gaps; i++) { var gx = 60 + i * 44; k.push('<path class="eu-gap" d="M' + gx + ' 152 h14"/><path class="eu-gap" d="M' + (gx + 6) + ' 97 h14"/>'); }
    // push / pull arrows
    var push = clamp((pawp - 4) / 32, 0.08, 1), pull = clamp(1 - leak * 0.85, 0.15, 1);
    k.push('<g class="eu-push"><path d="M120 150 V' + (150 - push * 44).toFixed(1) + '" style="stroke-width:' + (3 + push * 5).toFixed(1) + '"/><path d="M' + (113 - push * 2) + ' ' + (156 - push * 44).toFixed(1) + ' l' + (7 + push * 2) + ' -10 ' + (7 + push * 2) + ' 10"/></g>');
    k.push('<text x="' + (130 + push * 3).toFixed(1) + '" y="' + (146 - push * 26).toFixed(1) + '" class="eu-lb eu-pt">push ' + Math.round(pawp) + '</text>');
    k.push('<g class="eu-pull" style="opacity:' + (0.35 + pull * 0.65).toFixed(2) + '"><path d="M196 106 V150"/><path d="M189 142 l7 10 7 -10"/></g><text x="204" y="122" class="eu-lb eu-pl">pull: albumin</text>');
    // moving droplets: capillary → interstitium (→ alveolus when flooding)
    var nd = Math.round(clamp(wet, 0, 3.2) * 2.5);
    for (i = 0; i < nd; i++) k.push('<circle class="eu-drop' + (protein ? ' eu-dp' : '') + (m.stage >= 3 ? ' eu-far' : '') + '" cx="' + (36 + i * 31 + seeded(i + 9) * 10).toFixed(1) + '" cy="150" r="3.4" style="animation-delay:' + (-seeded(i + 2) * 2).toFixed(2) + 's"/>');
    if (protein) k.push('<text x="338" y="210" class="eu-lb eu-pk" text-anchor="end">protein leaks out</text>');
    var aria = 'Alveolar–capillary unit: hydrostatic push ' + Math.round(pawp) + ' mmHg' + (gaps ? ', leaky membrane' : ', intact membrane') + '. ' + (m.stage === 0 ? 'Lymphatics keep up; interstitium and alveolus dry.' : m.stage < 3 ? 'Fluid collects in the interstitium; alveolus still has air.' : 'Fluid floods the alveolus' + (protein ? ' (protein-rich)' : ' (frothy, protein-poor)') + '.');
    return '<svg class="eu-svg" viewBox="0 0 360 214" role="img" aria-label="' + esc(aria) + '">' + k.join('') + '</svg>';
  }
  function Edema(host, data) {
    var E = data.edema, P = uid('ed'), Lb = Object.assign({ pawp: 'Hydrostatic push (PAWP)', leak: 'Membrane damage (leak)', cxr: 'Chest X-ray', us: 'Lung ultrasound', cause: { none: 'No edema', cardio: 'Cardiogenic (pressure)', leak: 'Non-cardiogenic (leak)', mixed: 'Mixed: pressure + leak' } }, E.labels || {});
    var st = { pawp: E.pawp.start, leak: E.leak ? E.leak.start || 0 : 0 };
    host.classList.add('ed');
    host.innerHTML = (E.intro ? '<p class="ed-intro">' + E.intro + '</p>' : '') +
      '<div class="card ed-card"><div class="seg seg-sm ed-pre" role="group" aria-label="Presets">' + E.presets.map(function (p) {
        return '<button type="button" class="seg-b" data-id="' + esc(p.id) + '" style="' + sevVars(p.sev || 'info') + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="ed-sl"><div class="hc-row"><label for="' + P + 'p"><b>' + esc(Lb.pawp) + '</b> <small>mmHg</small></label><output class="ed-pv" for="' + P + 'p"></output>' +
      '<input type="range" id="' + P + 'p" class="ed-p" min="' + E.pawp.min + '" max="' + E.pawp.max + '" step="1" value="' + st.pawp + '"></div>' +
      '<div class="hc-row"><label for="' + P + 'l"><b>' + esc(Lb.leak) + '</b></label><output class="ed-lv" for="' + P + 'l"></output>' +
      '<input type="range" id="' + P + 'l" class="ed-l" min="0" max="100" step="5" value="' + Math.round(st.leak * 100) + '"></div></div>' +
      '<div class="ed-grid"><figure class="ed-unit"></figure><div class="ed-side"><div class="ed-tx" aria-live="polite"></div>' +
      '<div class="ed-imgs"><figure class="ed-x"><figcaption class="eyebrow">' + icon('xray') + esc(Lb.cxr) + '</figcaption><div class="ed-xf"></div><ul class="ed-clues"></ul></figure>' +
      '<figure class="ed-u"><figcaption class="eyebrow">' + icon('waves') + esc(Lb.us) + '</figcaption><div class="ed-uf"></div><p class="ed-ut fine"></p></figure></div></div></div>' +
      (E.note ? '<p class="fine ed-note">' + E.note + '</p>' : '') + '</div>';
    var unit = $('.ed-unit', host), tx = $('.ed-tx', host), pr = $('.ed-p', host), lr = $('.ed-l', host);
    function render() {
      var m = edemaModel(st.pawp, st.leak), sg = E.stages[m.stage], kind = m.cause === 'none' ? 'cardio' : m.cause;
      st.m = m;
      pr.value = st.pawp; lr.value = Math.round(st.leak * 100);
      var lw = st.leak < 0.1 ? 'intact' : st.leak < 0.4 ? 'mild' : st.leak < 0.7 ? 'leaky' : 'very leaky';
      $('.ed-pv', host).innerHTML = '<b>' + st.pawp + '</b>' + (st.pawp > E.pawp.cut ? ' <span class="ed-hi">&gt; ' + E.pawp.cut + '</span>' : '');
      $('.ed-lv', host).textContent = lw;
      pr.setAttribute('aria-valuetext', st.pawp + ' mmHg'); lr.setAttribute('aria-valuetext', lw);
      pressed($$('.ed-pre .seg-b', host), function (b) { var p = find(E.presets, b.dataset.id); return p.pawp === st.pawp && Math.abs(p.leak - st.leak) < 0.01; });
      unit.innerHTML = unitSVG(st, P);
      tx.setAttribute('style', sevVars(sg.sev));
      var cause = Lb.cause[m.cause] || '';
      tx.innerHTML = '<p class="ed-st"><span class="ed-badge">' + esc(sg.label) + '</span><span class="ed-cause">' + esc(cause) + '</span></p>' +
        '<p>' + (m.cause === 'leak' ? sg.leak : m.cause === 'mixed' ? (sg.mixed || sg.cardio) : sg.cardio) + '</p>';
      $('.ed-xf', host).innerHTML = cxrSVG(kind, m.stage);
      var cl = [];
      ['cardio', 'leak'].forEach(function (kk) { if (kind === kk || kind === 'mixed') (E.cxr[kk] || []).forEach(function (c) { if (kind === 'mixed' && c[2]) return; if (m.stage === 0 ? c[0] === 0 && kk === 'cardio' : c[0] > 0 && m.stage >= c[0]) cl.push(c[1]); }); });
      $('.ed-clues', host).innerHTML = cl.filter(function (c, i) { return cl.indexOf(c) === i; }).map(function (c) { return '<li>' + c + '</li>'; }).join('');
      $('.ed-uf', host).innerHTML = usSVG(m.stage);
      $('.ed-ut', host).innerHTML = E.us ? E.us[m.stage] : '';
    }
    $$('.ed-pre .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { var p = find(E.presets, b.dataset.id); st.pawp = p.pawp; st.leak = p.leak; render(); }); });
    pr.addEventListener('input', function () { st.pawp = +pr.value; render(); });
    lr.addEventListener('input', function () { st.leak = +lr.value / 100; render(); });
    render();
    host.edTest = { set: function (p, l) { st.pawp = p; st.leak = l; render(); }, model: edemaModel };
  }
  if (window.CardioUI && window.CardioUI.addVis) window.CardioUI.addVis('cxr', function (v) { return cxrSVG(v.kind || 'cardio', v.stage == null ? 3 : v.stage, v).replace('class="cx-svg"', 'class="cx-svg cl-svg"'); });

  S.register('alveolus', Alveolus, 'alveolus');
  S.register('lpv', Lpv, 'lpv');
  S.register('wave', Wave, 'wave');
  S.register('peeptab', PeepTab, 'peeptab');
  S.register('prone', Prone, 'prone');
  S.register('edema', Edema, 'edema');
  window.PulmUI = { shuntPaO2: shuntPaO2, pbw: pbw, ctSVG: ctSVG, edemaModel: edemaModel, cxrSVG: cxrSVG, usSVG: usSVG };
})();

/* ==========================================================================================================
 * PulmUI part 3 (added for acute pulmonary embolism; generic, backward-compatible). Same loading rules as above
 * (needs assets/cardio/cardio.js for CardioUI.lead / CardioUI.rhythm, used by `pecg`).
 * DATA FORMAT  (? = optional)
 *   score     { intro? (html), note? (html), start? (tab id),
 *               tabs:[{id, label, sub?, icon?, kind?:'sum' (default) | 'ddimer', title? (html), use? (html: when to use it),
 *                 sum: items:[{id, label, sub?, pts}], bands:[{max? (total below this), sev, label, text (html)}] (ascending;
 *                   the first band whose max > total wins; the last has no max), presets?:[{label, on:[item ids]}],
 *                   unit? (default 'points'), dec? (decimals of the total, default 1 when any item has half points),
 *                   (added for acute respiratory infection, optional:) result?(on, total) -> band (overrides the bands lookup,
 *                   e.g. "1 major OR ≥ 3 minor" rules; on = {item id: true}), totalText?(on, total) -> text (big number shown),
 *                   items[].badge? (text shown instead of the points, e.g. 'Major'),
 *                 ddimer: age:{min, max, value}, dd:{min, max, step, value} (µg/L FEU), base (cut-off up to ageFrom, e.g. 500),
 *                   ageFrom (e.g. 50: above it the cut-off = age × perYear), perYear (e.g. 10), unit?, texts:{neg, pos} (html),
 *                   presets?:[{label, age, dd}] }],
 *               labels?:{total, reset} }
 *               Point-score calculators (e.g. Wells, PERC, sPESI): tap the findings → running total, band, meter. The 'ddimer'
 *               tab is an age-adjusted D-dimer cut-off: age + D-dimer sliders → cut-off (with the math) → negative / positive.
 *   pecg      { intro? (html), note? (html), start? (item id), rr? (s, default 0.6: lead snippets drawn at ~100/min),
 *               items:[{id, label, short, sub?, sev, freq? (text, e.g. 'most common'), text (html), look?:[html],
 *                 strip?:{rhythm (CardioUI.rhythm id), rate?, label?},
 *                 leads?:[{label, shape (CardioUI.leads id) | {comps:[[amp mm, centre s, sigma L, sigma R?]]}, note? (text)}]}] }
 *               ECG explorer: chips → lead snippets (and/or a rhythm strip) + what to look for (e.g. PE: sinus tachycardia,
 *               S1Q3T3, RV-strain T inversion V1–V4, new RBBB).
 *   rvspiral  { intro? (html), note? (html), start? (clot burden 0–100, default 0),
 *               chain:[{id:'clot'|'pvr'|'rv'|'septum'|'lv'|'co'|'bp'|'isch', label, sub?}] (the order shown),
 *               moves:[{id, label, icon?, sev?, set?:{fluid?: mL added, ppv?: true, ne?: true, ino?: true, lysis?: true},
 *                 text (html)}],
 *               presets?:[{label, burden}], labels?:{burden, reset, chain, moves} }
 *               RV failure spiral lab: a clot-burden slider drives a teaching model (not physiology): PA pressure, RV size,
 *               septal shift (short-axis echo-style picture: RV grows, LV turns into a "D"), LV filling, CO, MAP and RV
 *               perfusion; each link of the chain lights up when it is reached. Moves (fluid, intubation, norepinephrine,
 *               dobutamine, lysis) change the model and say why.
 *               Model: o = burden/100 (× 0.35 after lysis); afterload a = o + 0.18·ppv; rv = clamp(1.25·(a − 0.25) +
 *               fluid/1000 · 0.22 · (a > 0.35), 0, 1); septum = clamp((rv − 0.3)/0.6, 0, 1); lvFill = 1 − 0.55·septum;
 *               CO = 5.2 · lvFill · (1 − 0.3·rv) (+0.5 dobutamine when rv > 0.3; small fluid gain only while rv < 0.3);
 *               MAP = 18 + 11·CO (+ 14 norepinephrine, − 8 ppv); RV perfusion = MAP − (6 + 16·rv).
 *   classify picture type vis:{type:'pa', clot:'none'|'saddle'|'rpa'|'lobar'|'seg', rv?: 0–1, note?} — a flat front view of
 *               the pulmonary arteries in both lungs (patient's right on screen left): the clot, the grey (unperfused,
 *               dead-space) lung downstream and the RV size. Fallback picture for the 3D lungs.
 * PUBLIC: PulmUI.paSVG(v), PulmUI.rvModel(state)
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid;
  var icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }

  /* ------------------------------------------------------------ vis 'pa': pulmonary arteries + clot + dead space */
  function paSVG(v) {
    v = v || {};
    var c = v.clot || 'none', P = uid('pa'), rv = clamp(v.rv == null ? (c === 'saddle' ? 1 : c === 'rpa' ? 0.6 : 0) : v.rv, 0, 1);
    var RL = 'M104 22C78 16 46 30 32 62C20 92 18 124 24 146C44 152 78 150 104 140C110 104 110 58 104 22Z';
    var LL = 'M136 22C162 16 194 30 208 62C220 92 222 124 216 146C206 150 186 148 168 142L150 132C138 110 132 60 136 22Z';
    var k = ['<defs><clipPath id="' + P + 'r"><path d="' + RL + '"/></clipPath><clipPath id="' + P + 'l"><path d="' + LL + '"/></clipPath></defs>'];
    k.push('<path class="pa-lung" d="' + RL + '"/><path class="pa-lung" d="' + LL + '"/>');
    // dead space (ventilated, not perfused): grey
    var poor = [];
    if (c === 'saddle') poor = ['<rect x="0" y="0" width="240" height="170" clip-path="url(#' + P + 'r)"/>', '<rect x="0" y="0" width="240" height="170" clip-path="url(#' + P + 'l)"/>'];
    else if (c === 'rpa') poor = ['<rect x="0" y="0" width="240" height="170" clip-path="url(#' + P + 'r)"/>'];
    else if (c === 'lobar') poor = ['<path d="M20 100 L108 96 L108 160 L20 160Z" clip-path="url(#' + P + 'r)"/>'];
    else if (c === 'seg') poor = ['<path d="M22 150 L48 112 L70 150Z" clip-path="url(#' + P + 'r)"/>'];
    if (poor.length) k.push('<g class="pa-poor">' + poor.join('') + '</g>');
    // arteries (trunk from the RV, then right / left, lobar and segmental branches)
    var dimR = c === 'saddle' || c === 'rpa', dimL = c === 'saddle', dimLo = dimR || c === 'lobar';
    function art(d, w, dim) { return '<path class="pa-art' + (dim ? ' pa-dim' : '') + '" d="' + d + '" style="stroke-width:' + w + '"/>'; }
    k.push(art('M120 132V92', 11, false));
    k.push(art('M120 94C108 84 96 80 84 80', 8, dimR), art('M120 94C132 84 144 80 156 80', 8, dimL));
    k.push(art('M86 80C74 66 66 54 58 40', 5, dimR), art('M84 82C76 92 70 98 62 104', 4, dimR), art('M86 82C82 104 76 118 64 132', 5, dimLo));
    k.push(art('M66 128C60 134 54 140 46 146', 3, dimLo || c === 'seg'), art('M68 128C70 136 72 142 74 150', 3, dimLo));
    k.push(art('M154 80C166 66 174 54 182 40', 5, dimL), art('M156 82C162 102 170 118 180 132', 5, dimL));
    // heart (RV below the trunk; dilates)
    var r = 15 + rv * 9;
    k.push('<ellipse class="pa-lv" cx="138" cy="150" rx="15" ry="' + (13 - rv * 3).toFixed(1) + '"/>');
    k.push('<ellipse class="pa-rv' + (rv > 0.4 ? ' pa-rvbig' : '') + '" cx="' + (112 - rv * 4).toFixed(1) + '" cy="148" rx="' + r.toFixed(1) + '" ry="' + (14 + rv * 4).toFixed(1) + '"/>');
    k.push('<text class="pa-tx" x="' + (112 - rv * 4).toFixed(1) + '" y="152" text-anchor="middle">RV</text>');
    // clot
    var clot = { saddle: 'M106 90C112 84 128 84 134 90L132 98C126 94 114 94 108 98Z', rpa: 'M98 80C104 76 112 80 112 86C108 90 100 88 98 84Z', lobar: 'M80 104C84 100 88 104 86 112C84 118 78 118 78 112Z', seg: 'M50 140C54 138 57 142 54 146C51 148 48 146 50 140Z' }[c];
    if (clot) k.push('<path class="pa-clot" d="' + clot + '"/>');
    var lab = { none: 'Open arteries: every perfused alveolus is ventilated', saddle: 'Saddle clot at the bifurcation: both lungs grey (no flow), RV dilated', rpa: 'Clot in the right pulmonary artery: right lung grey', lobar: 'Lobar clot: the right lower lobe is grey', seg: 'Small segmental clot: a small grey wedge' }[c] || '';
    return '<svg class="pa-svg cl-svg" viewBox="0 0 240 170" role="img" aria-label="' + esc(lab) + '">' + k.join('') +
      '<text class="pa-tx pa-side" x="10" y="12">R</text><text class="pa-tx pa-side" x="224" y="12">L</text></svg>';
  }
  if (CU && CU.addVis) CU.addVis('pa', paSVG);

  /* ------------------------------------------------------------ score: point-score calculators + age-adjusted D-dimer */
  function Score(host, data) {
    var C = data.score, ti = 0, on = {}, dd = {}, P = uid('sc');
    if (C.start) C.tabs.forEach(function (t, i) { if (t.id === C.start) ti = i; });
    var Lb = Object.assign({ total: 'Total', reset: 'Clear' }, C.labels || {});
    host.classList.add('sc');
    host.innerHTML = (C.intro ? '<p class="sc-intro">' + C.intro + '</p>' : '') +
      (C.tabs.length > 1 ? '<div class="seg seg-sm sc-tabs" role="group" aria-label="Calculators">' + C.tabs.map(function (t, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '">' + (t.icon ? icon(t.icon) : '') + '<b>' + esc(t.label) + '</b>' + (t.sub ? '<small>' + esc(t.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' : '') + '<div class="card sc-card"></div>' + (C.note ? '<p class="fine sc-note">' + C.note + '</p>' : '');
    var card = $('.sc-card', host);
    function bandOf(t, x) { for (var i = 0; i < t.bands.length; i++) { var b = t.bands[i]; if (b.max == null || x < b.max) return b; } return t.bands[t.bands.length - 1]; }
    function sumTab(t) {
      var o = on[t.id] || (on[t.id] = {}), half = t.items.some(function (it) { return it.pts % 1; }), dec = t.dec != null ? t.dec : half ? 1 : 0;
      var tot = 0; t.items.forEach(function (it) { if (o[it.id]) tot += it.pts; });
      var b = t.result ? t.result(o, tot) : bandOf(t, tot), max = 0; t.items.forEach(function (it) { max += Math.max(0, it.pts); });
      card.setAttribute('style', sevVars(b.sev));
      card.innerHTML = (t.title ? '<h3 class="sc-h">' + t.title + '</h3>' : '') + (t.use ? '<p class="sc-use">' + t.use + '</p>' : '') +
        (t.presets ? '<div class="sc-pre"><span class="eyebrow">Try a patient</span>' + t.presets.map(function (p, i) { return '<button type="button" class="chip-b sc-p" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="sc-grid"><ul class="sc-list" role="list">' + t.items.map(function (it) {
          return '<li><button type="button" class="sc-it" data-id="' + esc(it.id) + '" aria-pressed="' + !!o[it.id] + '"><span class="sc-box" aria-hidden="true">' + icon('check') + '</span><span class="sc-lb"><b>' + esc(it.label) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</span><span class="sc-pts">' + (it.badge ? esc(it.badge) : (it.pts > 0 ? '+' : '') + it.pts.toFixed(it.pts % 1 ? 1 : 0)) + '</span></button></li>';
        }).join('') + '</ul>' +
        '<div class="sc-out" aria-live="polite"><div class="sc-tot"><span>' + esc(Lb.total) + '</span><b>' + (t.totalText ? esc(t.totalText(o, tot)) : tot.toFixed(dec)) + '</b><small>' + esc(t.unit || 'points') + '</small></div>' +
        '<div class="sc-meter" aria-hidden="true"><i style="width:' + (max ? clamp(tot / max, 0, 1) * 100 : 0).toFixed(1) + '%"></i></div>' +
        '<p class="sc-band"><span class="ed-badge">' + esc(b.label) + '</span></p><p class="sc-tx">' + b.text + '</p>' +
        '<button type="button" class="chip-b sc-clr">' + icon('refresh') + esc(Lb.reset) + '</button></div></div>';
      $$('.sc-it', card).forEach(function (bt) { bt.addEventListener('click', function () { o[bt.dataset.id] = !o[bt.dataset.id]; render(); var x = $('.sc-it[data-id="' + bt.dataset.id + '"]', card); if (x) x.focus({ preventScroll: true }); }); });
      $$('.sc-p', card).forEach(function (bt) { bt.addEventListener('click', function () { var p = t.presets[+bt.dataset.i]; on[t.id] = {}; p.on.forEach(function (id) { on[t.id][id] = true; }); render(); }); });
      $('.sc-clr', card).addEventListener('click', function () { on[t.id] = {}; render(); });
    }
    function ddTab(t) {
      var s = dd[t.id] || (dd[t.id] = { age: t.age.value, v: t.dd.value }), unit = t.unit || 'µg/L';
      card.innerHTML = (t.title ? '<h3 class="sc-h">' + t.title + '</h3>' : '') + (t.use ? '<p class="sc-use">' + t.use + '</p>' : '') +
        (t.presets ? '<div class="sc-pre"><span class="eyebrow">Try a patient</span>' + t.presets.map(function (p, i) { return '<button type="button" class="chip-b sc-p" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="sc-grid"><div class="sc-sl"><div class="hc-row"><label for="' + P + 'a"><b>Age</b> <small>years</small></label><output class="sc-av" for="' + P + 'a"></output>' +
        '<input type="range" id="' + P + 'a" class="sc-a" min="' + t.age.min + '" max="' + t.age.max + '" step="1" value="' + s.age + '"></div>' +
        '<div class="hc-row"><label for="' + P + 'd"><b>D-dimer</b> <small>' + esc(unit) + '</small></label><output class="sc-dv" for="' + P + 'd"></output>' +
        '<input type="range" id="' + P + 'd" class="sc-d" min="' + t.dd.min + '" max="' + t.dd.max + '" step="' + (t.dd.step || 10) + '" value="' + s.v + '"></div></div>' +
        '<div class="sc-out" aria-live="polite"></div></div>';
      var a = $('.sc-a', card), d = $('.sc-d', card);
      function out() {
        var cut = s.age > t.ageFrom ? s.age * t.perYear : t.base, pos = s.v >= cut, fixedPos = s.v >= t.base;
        a.value = s.age; d.value = s.v;
        $('.sc-av', card).textContent = s.age; $('.sc-dv', card).textContent = s.v;
        a.setAttribute('aria-valuetext', s.age + ' years'); d.setAttribute('aria-valuetext', s.v + ' ' + unit);
        card.setAttribute('style', sevVars(pos ? 'severe' : 'normal'));
        $('.sc-out', card).innerHTML = '<div class="sc-tot"><span>Cut-off</span><b>' + cut + '</b><small>' + esc(unit) + '</small></div>' +
          '<p class="sc-math">' + (s.age > t.ageFrom ? 'Age ' + s.age + ' &gt; ' + t.ageFrom + ': ' + s.age + ' × ' + t.perYear + ' = <b>' + cut + '</b>' : 'Age ≤ ' + t.ageFrom + ': standard cut-off <b>' + t.base + '</b>') + '</p>' +
          '<p class="sc-band"><span class="ed-badge">' + (pos ? 'Positive: image (CTPA)' : 'Negative: PE excluded') + '</span></p><p class="sc-tx">' + (pos ? t.texts.pos : t.texts.neg) +
          (!pos && fixedPos ? ' <b>With the fixed ' + t.base + ' cut-off this patient would have gone to CT.</b>' : '') + '</p>';
      }
      a.addEventListener('input', function () { s.age = +a.value; out(); });
      d.addEventListener('input', function () { s.v = +d.value; out(); });
      $$('.sc-p', card).forEach(function (bt) { bt.addEventListener('click', function () { var p = t.presets[+bt.dataset.i]; s.age = p.age; s.v = p.dd; out(); }); });
      out();
    }
    function render() {
      var t = C.tabs[ti];
      pressed($$('.sc-tabs .seg-b', host), function (b) { return +b.dataset.i === ti; });
      if (t.kind === 'ddimer') ddTab(t); else sumTab(t);
    }
    $$('.sc-tabs .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { ti = +b.dataset.i; render(); }); });
    render();
    host.scTest = { tab: function (id) { C.tabs.forEach(function (t, i) { if (t.id === id) ti = i; }); render(); }, set: function (id, ids) { on[id] = {}; ids.forEach(function (x) { on[id][x] = true; }); render(); } };
  }

  /* ------------------------------------------------------------ pecg: ECG findings explorer (lead snippets + strip) */
  function Pecg(host, data) {
    var E = data.pecg, cur = E.start || E.items[0].id;
    host.classList.add('pecg');
    host.innerHTML = (E.intro ? '<p class="pecg-intro">' + E.intro + '</p>' : '') +
      '<div class="seg seg-sm pecg-items" role="group" aria-label="ECG findings">' + E.items.map(function (it) {
        return '<button type="button" class="seg-b" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + '"><b>' + esc(it.short) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div><div class="card pecg-card"></div>' + (E.note ? '<p class="fine">' + E.note + '</p>' : '');
    var card = $('.pecg-card', host);
    function render() {
      var it = find(E.items, cur);
      pressed($$('.pecg-items .seg-b', host), function (b) { return b.dataset.id === cur; });
      card.setAttribute('style', sevVars(it.sev));
      var figs = '';
      if (it.strip && CU && CU.rhythm) figs += '<figure class="pecg-strip">' + CU.rhythm.strip(it.strip.rhythm, { rate: it.strip.rate, sec: 4, label: it.strip.label || it.label }) + '<figcaption>' + esc(it.strip.label || 'Lead II rhythm strip') + '</figcaption></figure>';
      if (it.leads && CU && CU.lead) figs += '<div class="pecg-leads">' + it.leads.map(function (l) {
        return '<figure class="pecg-ld">' + CU.lead(l.shape, { label: l.label, rr: l.rr || E.rr || 0.6, beats: 2, h: 30, aria: 'Lead ' + l.label + (l.note ? ': ' + l.note : '') }) + (l.note ? '<figcaption>' + esc(l.note) + '</figcaption>' : '') + '</figure>';
      }).join('') + '</div>';
      card.innerHTML = '<div class="pecg-head"><h3 class="cls-h">' + esc(it.label) + '</h3>' + (it.freq ? '<span class="ed-badge">' + esc(it.freq) + '</span>' : '') + '</div>' + figs +
        '<p class="pecg-tx">' + it.text + '</p>' + (it.look ? '<ul class="pecg-ul">' + it.look.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '');
    }
    $$('.pecg-items .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; render(); }); });
    render();
  }

  /* ------------------------------------------------------------ rvspiral: clot burden → RV failure spiral */
  function rvModel(s) {
    var o = clamp((s.burden || 0) / 100, 0, 1) * (s.lysis ? 0.35 : 1), a = o + (s.ppv ? 0.18 : 0);
    var rv = clamp(1.25 * (a - 0.25) + (a > 0.35 ? (s.fluid || 0) / 1000 * 0.22 : 0), 0, 1);
    var sep = clamp((rv - 0.3) / 0.6, 0, 1), lv = 1 - 0.55 * sep;
    var co = 5.2 * lv * (1 - 0.3 * rv) + (s.ino && rv > 0.3 ? 0.5 : 0) + (rv < 0.3 ? Math.min(0.3, (s.fluid || 0) / 1000 * 0.3) : 0);
    var map = clamp(18 + 11 * co + (s.ne ? 14 : 0) - (s.ppv ? 8 : 0), 30, 105);
    var pap = Math.round(14 + 26 * Math.min(1, a) - (rv > 0.85 ? 6 * (rv - 0.85) / 0.15 : 0));
    var rvedp = 6 + 16 * rv, perf = map - rvedp;
    return { o: o, a: a, rv: rv, sep: sep, lv: lv, co: co, map: Math.round(map), pap: pap, rvedp: Math.round(rvedp), perf: Math.round(perf),
      on: { clot: o > 0.02, pvr: a > 0.3, rv: rv > 0.3, septum: sep > 0.25, lv: lv < 0.88, co: co < 4, bp: map < 65, isch: perf < 50 } };
  }
  function saxSVG(m) {
    // short-axis view (echo style): RV on screen left, LV on the right; the septum flattens into a "D" as the RV grows
    var cx = 150, cy = 92, r = 34 * (0.75 + 0.25 * m.lv), fl = r * (1 - 0.62 * m.sep), pts = [], pto = [], i, a, x, y;
    for (i = 0; i <= 48; i++) {
      a = i / 48 * Math.PI * 2; x = cx + r * Math.cos(a); y = cy + r * Math.sin(a); if (x < cx - fl) x = cx - fl; pts.push(x.toFixed(1) + ' ' + y.toFixed(1));
      x = cx + (r + 13) * Math.cos(a); y = cy + (r + 13) * Math.sin(a); if (x < cx - fl - 11) x = cx - fl - 11; pto.push(x.toFixed(1) + ' ' + y.toFixed(1));
    }
    var rvx = cx - fl - 10 - 18 * m.rv, rvrx = 30 + 34 * m.rv, rvry = 40 + 16 * m.rv;
    var aria = 'Short-axis view of the ventricles: RV ' + (m.rv > 0.6 ? 'severely dilated' : m.rv > 0.3 ? 'dilated' : 'normal size') + ', septum ' + (m.sep > 0.5 ? 'flattened, LV D-shaped and under-filled' : m.sep > 0.15 ? 'starting to flatten' : 'round') + '.';
    return '<svg class="rvs-svg" viewBox="0 0 240 184" role="img" aria-label="' + esc(aria) + '">' +
      '<ellipse class="rvs-rvw" cx="' + rvx.toFixed(1) + '" cy="' + cy + '" rx="' + (rvrx + 5).toFixed(1) + '" ry="' + (rvry + 5).toFixed(1) + '"/>' +
      '<ellipse class="rvs-rv" style="opacity:' + (0.55 + 0.4 * m.rv).toFixed(2) + '" cx="' + rvx.toFixed(1) + '" cy="' + cy + '" rx="' + rvrx.toFixed(1) + '" ry="' + rvry.toFixed(1) + '"/>' +
      '<path class="rvs-myo" fill-rule="evenodd" d="M' + pto.join('L') + 'ZM' + pts.join('L') + 'Z"/>' +
      '<path class="rvs-lv" d="M' + pts.join('L') + 'Z"/>' +
      '<text class="rvs-t" x="' + rvx.toFixed(1) + '" y="' + (cy + 4) + '" text-anchor="middle">RV</text><text class="rvs-t rvs-tl" x="' + (cx + 4) + '" y="' + (cy + 4) + '" text-anchor="middle">LV</text>' +
      (m.sep > 0.25 ? '<path class="rvs-arr" d="M' + (cx - fl - 34).toFixed(1) + ' ' + (cy - 46) + 'L' + (cx - fl - 4).toFixed(1) + ' ' + (cy - 22) + '"/><text class="rvs-lab" x="' + (cx - fl - 36).toFixed(1) + '" y="' + (cy - 50) + '" text-anchor="middle">septum bows</text>' : '') +
      '<text class="rvs-cap" x="120" y="178" text-anchor="middle">' + (m.sep > 0.5 ? '"D" sign: LV squeezed by the RV' : 'short-axis view') + '</text></svg>';
  }
  function RvSpiral(host, data) {
    var R = data.rvspiral, P = uid('rvs');
    var Lb = Object.assign({ burden: 'Clot burden', reset: 'Start over', chain: 'The spiral', moves: 'What if you…' }, R.labels || {});
    var st = { burden: R.start || 0, fluid: 0, ppv: false, ne: false, ino: false, lysis: false }, last = null;
    host.classList.add('rvs');
    host.innerHTML = (R.intro ? '<p class="rvs-intro">' + R.intro + '</p>' : '') +
      '<div class="card rvs-card"><div class="hc-row"><label for="' + P + 'b"><b>' + esc(Lb.burden) + '</b> <small>% of the pulmonary arterial bed</small></label><output class="rvs-bv"></output>' +
      '<input type="range" id="' + P + 'b" class="rvs-b" min="0" max="100" step="5" value="' + st.burden + '"></div>' +
      (R.presets ? '<div class="rvs-pre">' + R.presets.map(function (p, i) { return '<button type="button" class="chip-b rvs-p" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="rvs-grid"><figure class="rvs-fig"></figure><div class="rvs-side"><div class="rvs-nums"></div><span class="eyebrow">' + esc(Lb.chain) + '</span><ol class="rvs-chain"></ol></div></div>' +
      '<div class="rvs-mv"><span class="eyebrow">' + esc(Lb.moves) + '</span><div class="rvs-mvb">' + R.moves.map(function (m) {
        return '<button type="button" class="chip-b rvs-m" data-id="' + esc(m.id) + '" style="' + sevVars(m.sev || 'info') + '">' + (m.icon ? icon(m.icon) : '') + esc(m.label) + '</button>';
      }).join('') + '<button type="button" class="chip-b rvs-r">' + icon('refresh') + esc(Lb.reset) + '</button></div><div class="rvs-out" aria-live="polite"></div></div>' +
      (R.note ? '<p class="fine">' + R.note + '</p>' : '') + '</div>';
    var br = $('.rvs-b', host);
    function render() {
      var m = rvModel(st);
      br.value = st.burden; br.setAttribute('aria-valuetext', st.burden + '%' + (st.lysis ? ' (lysed)' : ''));
      $('.rvs-bv', host).innerHTML = '<b>' + st.burden + '%</b>' + (st.lysis ? ' <small>→ ' + Math.round(m.o * 100) + '% after lysis</small>' : '');
      $('.rvs-fig', host).innerHTML = saxSVG(m);
      function tile(lbl, val, sev) { return '<div style="' + sevVars(sev) + '"><span>' + lbl + '</span><b>' + val + '</b></div>'; }
      $('.rvs-nums', host).innerHTML = tile('mean PAP', m.pap, m.pap > 30 ? 'severe' : m.pap > 22 ? 'moderate' : 'normal') + tile('CO L/min', m.co.toFixed(1), m.co < 3 ? 'critical' : m.co < 4 ? 'severe' : 'normal') +
        tile('MAP', m.map, m.map < 65 ? 'critical' : 'normal') + tile('RV perf.', m.perf, m.perf < 45 ? 'critical' : m.perf < 55 ? 'moderate' : 'normal');
      $('.rvs-chain', host).innerHTML = R.chain.map(function (c, i) {
        var hit = m.on[c.id];
        return '<li class="rvs-n' + (hit ? ' on' : '') + '"><b>' + esc(c.label) + '</b>' + (c.sub ? '<small>' + esc(c.sub) + '</small>' : '') + (hit ? '<span class="sr-only"> (happening)</span>' : '') + '</li>';
      }).join('') + (m.on.isch ? '<li class="rvs-n rvs-loop on"><b>↻ RV ischemia weakens the RV further</b><small>the spiral feeds itself</small></li>' : '');
      pressed($$('.rvs-m', host), function (b) { var mv = find(R.moves, b.dataset.id), s = mv.set || {}; return (s.ppv && st.ppv) || (s.ne && st.ne) || (s.ino && st.ino) || (s.lysis && st.lysis); });
      host.rvsTest = { model: m, state: st };
    }
    function say(mv, before, after) {
      var d = function (a, b) { return a === b ? '' : (b > a ? '↑' : '↓'); };
      $('.rvs-out', host).setAttribute('style', sevVars(mv.sev || 'info'));
      $('.rvs-out', host).innerHTML = '<p><b>' + esc(mv.label) + ':</b> MAP ' + before.map + ' → <b>' + after.map + '</b> ' + d(before.map, after.map) + ' · CO ' + before.co.toFixed(1) + ' → <b>' + after.co.toFixed(1) + '</b> · RV ' + (after.rv > before.rv + 0.02 ? 'bigger' : after.rv < before.rv - 0.02 ? 'smaller' : 'same') + '</p><p>' + mv.text + '</p>';
    }
    br.addEventListener('input', function () { st.burden = +br.value; render(); });
    $$('.rvs-p', host).forEach(function (b) { b.addEventListener('click', function () { st = { burden: R.presets[+b.dataset.i].burden, fluid: 0, ppv: false, ne: false, ino: false, lysis: false }; $('.rvs-out', host).innerHTML = ''; render(); }); });
    $$('.rvs-m', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var mv = find(R.moves, b.dataset.id), s = mv.set || {}, before = rvModel(st);
        if (s.fluid) st.fluid += s.fluid;
        if (s.ppv) st.ppv = true; if (s.ne) st.ne = true; if (s.ino) st.ino = true; if (s.lysis) st.lysis = true;
        render(); say(mv, before, rvModel(st));
      });
    });
    $('.rvs-r', host).addEventListener('click', function () { st = { burden: st.burden, fluid: 0, ppv: false, ne: false, ino: false, lysis: false }; $('.rvs-out', host).innerHTML = ''; render(); });
    render();
  }

  S.register('score', Score, 'score');
  S.register('pecg', Pecg, 'pecg');
  S.register('rvspiral', RvSpiral, 'rvspiral');
  if (window.PulmUI) { window.PulmUI.paSVG = paSVG; window.PulmUI.rvModel = rvModel; }
})();

/* ==========================================================================================================
 * PulmUI part 4 (added for acute respiratory failure; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   abg       { intro? (html), note? (html), start? (preset id), age? (default 60, for the A–a normal),
 *               presets:[{id, label, sub?, sev?, paco2, hco3, pao2, fio2 (0.21–1), text? (html: who this is)}],
 *               rules?:[{label, text (html)}] (memory card under the lab), labels?:{next, all, again} }
 *               ABG interpreter. PaCO₂ + HCO₃⁻ sliders; the pH is CALCULATED (Henderson–Hasselbalch: 6.1 + log(HCO₃⁻ ÷
 *               0.03·PaCO₂)) so every gas is physiologic. PaO₂ + FiO₂ sliders. Five steps shown one at a time or all at
 *               once: pH → PaCO₂ → HCO₃⁻ → primary problem + compensation → oxygenation (SpO₂ estimate, P/F, A–a gradient,
 *               type 1 / type 2 failure). Expected compensation: respiratory acidosis HCO₃⁻ +1 per 10 PaCO₂ (acute) or
 *               +3.5–4 per 10 (chronic), between = acute-on-chronic; respiratory alkalosis −2 (acute) / −4 to −5 (chronic)
 *               per 10; metabolic acidosis PaCO₂ = 1.5·HCO₃⁻ + 8 ± 2 (Winter); metabolic alkalosis PaCO₂ = 0.7·HCO₃⁻ + 21 ± 2.
 *               PUBLIC: PulmUI.abgRead({paco2, hco3, pao2, fio2, age}) -> {ph, primary, label, comp, ox, type}.
 *   vq        { intro? (html), note? (html), start? (−1..1), o2? (FiO₂ of the "give oxygen" toggle, default 0.6),
 *               zones:[{id, max (slider upper bound, −1..1, ascending), label, sev, text (html), causes (html)}] }
 *               One alveolus + capillary: slide from shunt (no air, V/Q 0) through matched (≈ 1) to dead space (no blood,
 *               V/Q ∞). Teaching model of the O₂–CO₂ diagram (West): end-capillary PO₂, PCO₂ and saturation; the O₂ toggle
 *               shows low V/Q responding and shunt not.
 *   odc       { intro? (html), note? (html), start? (PaO₂), shifts:[{id, label, dir:'right'|'left', d (P50 change, mmHg),
 *               text (html)}], marks?:[{p (PaO₂), label}] }
 *               Oxyhemoglobin dissociation curve (Severinghaus, P50 26.8 mmHg): tap shift chips (right / left), drag the
 *               PaO₂ to read the saturation on the normal and the shifted curve.
 *   copdo2    { intro? (html), note? (html), start? (SpO₂), base:{paco2, hco3}, target:[lo, hi],
 *               parts:[{id, label, text (html)}], texts:{low, ok, high} (html) }
 *               "Too much O₂ in a CO₂ retainer": slide the SpO₂ the O₂ is driving → teaching-model PaCO₂ and pH, and the
 *               mechanisms that light up as the SpO₂ climbs above the target.
 *   o2ladder  { intro? (html), note? (html), start? (rung id),
 *               rungs:[{id, label, short, sub?, sev, icon?, flow?:{min, max, step, value, unit?, label?},
 *                 fio2:{a, b} (FiO₂ % ≈ a + b × flow) | {list:[{v (FiO₂ %), label}]} | {set:[min, max, value]} (own slider),
 *                 range:[lo, hi] (typical FiO₂ %), text? (html), use:[html], watch:[html]}] }
 *               O₂ escalation ladder: tap a rung → its FiO₂ band on a 21–100% bar, a flow / adaptor / FiO₂ slider with the
 *               delivered FiO₂ estimate, "Use when" and "Watch" lists.
 *   bipap     { intro? (html), note? (html), start:{ipap, epap, fio2 (0.21–1)}, presets?:[{label, ipap, epap, fio2?}],
 *               base:{paco2, hco3, chronic (the patient's usual PaCO₂), vt0, rr0, dead (mL), pao2 (on room air, no NIV), k? (CO₂ curve: PaCO₂ = chronic + (paco2 − chronic)·e^(−k·PS^1.5), default 0.0245)},
 *               target?:[lo, hi] (SpO₂) }
 *               BiPAP lab: IPAP / EPAP / FiO₂ sliders → pressure waveform, pressure support (IPAP − EPAP), teaching-model VT,
 *               RR, alveolar ventilation and, after 1–2 h, PaCO₂, pH and SpO₂, with warnings (gastric insufflation, too
 *               little support, SpO₂ above the target in a CO₂ retainer).
 *   classify picture type vis:{type:'gas', kind:'normal'|'vq'|'shunt'|'diffusion'|'hypovent'|'lowfio2'|'deadspace'|
 *               'mixed'|'atel'|'shock', note?} — one alveolus over a capillary showing the gas-exchange problem.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid;
  var icon = S.icon;
  U.addIcons({
    mask: '<path d="M12 4c-4 0-7 5-7 10 0 3 3 5 7 5s7-2 7-5c0-5-3-10-7-10z"/><path d="M5 11 2 9M19 11l3-2M12 19v3"/>',
    mountain: '<path d="m3 20 6-11 4 6 3-4 5 9z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function r0(v) { return String(Math.round(v)); }
  function sat(p, p50) { p = Math.max(1, p) * 26.8 / (p50 || 26.8); return 100 / (23400 / (p * p * p + 150 * p) + 1); }   // Severinghaus (+ P50 shift)
  function hh(paco2, hco3) { return 6.1 + Math.log(hco3 / (0.03 * paco2)) / Math.LN10; }
  function slider(id, label, min, max, step, val, unit) {
    return '<div class="hc-row ar-sl"><label for="' + id + '"><b>' + label + '</b>' + (unit ? ' <small>' + unit + '</small>' : '') + '</label><output for="' + id + '"></output>' +
      '<input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  }

  /* ------------------------------------------------------------ ABG reading (teaching rules) */
  function abgRead(g) {
    var pc = g.paco2, hc = g.hco3, ph = Math.round(hh(pc, hc) * 100) / 100, prim, comp = '', label, csev = 'info', bar = null;
    var rA = pc > 45, rK = pc < 35, mA = hc < 22, mK = hc > 26;
    if (ph < 7.35) prim = rA && mA ? 'mixa' : rA ? 'racid' : mA ? 'macid' : pc >= 40 ? 'racid' : 'macid';
    else if (ph > 7.45) prim = rK && mK ? 'mixk' : rK ? 'ralk' : mK ? 'malk' : pc <= 40 ? 'ralk' : 'malk';
    else if (!rA && !rK && !mA && !mK) prim = 'normal';
    else if (ph <= 7.4) prim = rA ? 'racid' : mA ? 'macid' : rK ? 'ralk' : 'malk';
    else prim = rK ? 'ralk' : mK ? 'malk' : rA ? 'racid' : 'macid';
    var d, a, cl, ch, e;
    if (prim === 'racid') {
      d = pc - 40; a = 24 + d / 10; cl = 24 + 0.35 * d; ch = 24 + 0.4 * d;
      bar = { lo: 18, hi: Math.max(46, ch + 6), acute: a, cl: cl, ch: ch, v: hc };
      if (hc < a - 2) { label = 'Respiratory + metabolic acidosis (mixed)'; comp = 'HCO₃⁻ ' + r0(hc) + ' is <b>below</b> even the acute expectation (' + a.toFixed(0) + '): a metabolic acidosis too (lactate? ketones?).'; csev = 'critical'; }
      else if (hc <= a + 2) { label = 'Acute respiratory acidosis'; comp = 'Acute: HCO₃⁻ should rise only <b>1 per 10</b> PaCO₂ → ' + a.toFixed(0) + '. It is ' + r0(hc) + ': the kidneys have not had time (hours to days). <b>Uncompensated.</b>'; csev = 'critical'; }
      else if (hc < cl - 2) { label = 'Acute-on-chronic respiratory acidosis'; comp = 'HCO₃⁻ ' + r0(hc) + ' sits <b>between</b> acute (' + a.toFixed(0) + ') and chronic (' + cl.toFixed(0) + '–' + ch.toFixed(0) + '): a CO₂ retainer whose CO₂ rose <b>further</b> today. The usual COPD exacerbation.'; csev = 'severe'; }
      else if (hc <= ch + 2) { label = (ph >= 7.35 ? 'Compensated (chronic)' : 'Chronic') + ' respiratory acidosis'; comp = 'Chronic: HCO₃⁻ rises <b>3.5–4 per 10</b> PaCO₂ → ' + cl.toFixed(0) + '–' + ch.toFixed(0) + '. It is ' + r0(hc) + ': the kidneys have caught up (days). Often this patient\'s baseline.'; csev = 'moderate'; }
      else { label = 'Respiratory acidosis + metabolic alkalosis'; comp = 'HCO₃⁻ ' + r0(hc) + ' is <b>above</b> the chronic expectation (' + ch.toFixed(0) + '): an added metabolic alkalosis (diuretics, steroids, vomiting, NG suction).'; csev = 'severe'; }
    } else if (prim === 'ralk') {
      d = 40 - pc; a = 24 - 0.2 * d; cl = 24 - 0.5 * d; ch = 24 - 0.4 * d;
      bar = { lo: Math.min(10, cl - 4), hi: 30, acute: a, cl: cl, ch: ch, v: hc, alk: true };
      if (hc > a + 2) { label = 'Respiratory + metabolic alkalosis (mixed)'; comp = 'HCO₃⁻ ' + r0(hc) + ' is higher than expected (' + a.toFixed(0) + '): a metabolic alkalosis too.'; csev = 'severe'; }
      else if (hc >= a - 2) { label = 'Acute respiratory alkalosis'; comp = 'Acute: HCO₃⁻ falls <b>2 per 10</b> PaCO₂ → ' + a.toFixed(0) + '. Fast breathing from hypoxemia, pain, anxiety, PE, early sepsis.'; csev = 'moderate'; }
      else if (hc > ch + 2) { label = 'Respiratory alkalosis, partly compensated'; comp = 'HCO₃⁻ ' + r0(hc) + ' is on its way down to the chronic level (' + ch.toFixed(0) + ').'; csev = 'moderate'; }
      else if (hc >= cl - 2) { label = 'Chronic respiratory alkalosis'; comp = 'Chronic: HCO₃⁻ falls <b>4–5 per 10</b> → ' + cl.toFixed(0) + '–' + ch.toFixed(0) + ' (pregnancy, liver disease, altitude).'; csev = 'mild'; }
      else { label = 'Respiratory alkalosis + metabolic acidosis'; comp = 'HCO₃⁻ ' + r0(hc) + ' is lower than any compensation: a metabolic acidosis too (sepsis, salicylates).'; csev = 'severe'; }
    } else if (prim === 'macid' || prim === 'mixa') {
      e = 1.5 * hc + 8;
      if (prim === 'mixa' || pc > e + 2) { label = 'Metabolic + respiratory acidosis (mixed)'; comp = 'Expected PaCO₂ (Winter: 1.5 × HCO₃⁻ + 8 ± 2) = <b>' + (e - 2).toFixed(0) + '–' + (e + 2).toFixed(0) + '</b>. It is ' + r0(pc) + ': the lungs are <b>not</b> blowing off enough CO₂. Tiring? Sedated? A "normal" PaCO₂ here is a red flag.'; csev = 'critical'; }
      else if (pc < e - 2) { label = 'Metabolic acidosis + respiratory alkalosis'; comp = 'PaCO₂ ' + r0(pc) + ' is lower than Winter\'s ' + (e - 2).toFixed(0) + '–' + (e + 2).toFixed(0) + ': a separate respiratory alkalosis (sepsis, salicylates).'; csev = 'severe'; }
      else { label = 'Metabolic acidosis, compensated by breathing'; comp = 'Winter: expected PaCO₂ = 1.5 × ' + r0(hc) + ' + 8 = <b>' + (e - 2).toFixed(0) + '–' + (e + 2).toFixed(0) + '</b>; it is ' + r0(pc) + ': appropriate (Kussmaul breathing). Watch for fatigue.'; csev = 'severe'; }
    } else if (prim === 'malk' || prim === 'mixk') {
      e = 0.7 * hc + 21;
      if (prim === 'mixk' || pc < e - 2) { label = 'Metabolic + respiratory alkalosis (mixed)'; comp = 'Expected PaCO₂ (0.7 × HCO₃⁻ + 21 ± 2) = ' + (e - 2).toFixed(0) + '–' + (e + 2).toFixed(0) + '; it is ' + r0(pc) + ': also hyperventilating.'; csev = 'severe'; }
      else if (pc > e + 2) { label = 'Metabolic alkalosis + respiratory acidosis'; comp = 'PaCO₂ ' + r0(pc) + ' is above the expected ' + (e - 2).toFixed(0) + '–' + (e + 2).toFixed(0) + ': a respiratory acidosis too.'; csev = 'severe'; }
      else { label = 'Metabolic alkalosis, compensated'; comp = 'Expected PaCO₂ = 0.7 × ' + r0(hc) + ' + 21 = ' + (e - 2).toFixed(0) + '–' + (e + 2).toFixed(0) + '; it is ' + r0(pc) + ': appropriate (slower breathing). Causes: vomiting, NG suction, diuretics.'; csev = 'moderate'; }
    } else { label = 'Normal acid–base'; comp = 'pH, PaCO₂ and HCO₃⁻ all in range.'; csev = 'normal'; }
    // oxygenation
    var f = clamp(g.fio2 || 0.21, 0.21, 1), po = g.pao2, age = g.age || 60;
    var pA = f * 713 - pc / 0.8, aa = pA - po, aaN = age / 4 + 4, pf = po / f, s = sat(po);
    var hyp = po < 60 ? 'hypoxemia' : '';
    var t2 = pc > 50 && ph < 7.35, t1 = po < 60 || (f > 0.21 && pf < 300);
    var type = t2 && t1 ? 'Type 2 (hypercapnic) with hypoxemia' : t2 ? 'Type 2 (hypercapnic)' : t1 ? 'Type 1 (hypoxemic)' : '';
    var aaTxt = f <= 0.22 ? (aa > aaN ? '<b>wide</b> (normal ≈ age ÷ 4 + 4 = ' + aaN.toFixed(0) + '): the lung itself is the problem (V/Q, shunt, diffusion)' : 'normal (≤ ' + aaN.toFixed(0) + '): the lung is fine; the CO₂ is high because breathing is low (hypoventilation)') :
      'on O₂ the normal A–a rises: use the P/F to judge oxygenation';
    var ox = { pA: pA, aa: aa, aaN: aaN, pf: pf, sat: s, aaTxt: aaTxt, hyp: hyp, sev: po < 40 ? 'critical' : po < 60 ? 'severe' : po < 80 ? 'mild' : 'normal' };
    return { ph: ph, primary: prim, label: label, comp: comp, csev: csev, bar: bar, ox: ox, type: type, t1: t1, t2: t2 };
  }
  function compBar(b) {
    if (!b) return '';
    var W = 300, x = function (v) { return 10 + (clamp(v, b.lo, b.hi) - b.lo) / (b.hi - b.lo) * W; };
    var s = '<svg class="abg-bar" viewBox="0 0 320 58" role="img" aria-label="Expected bicarbonate: acute ' + b.acute.toFixed(0) + ', chronic ' + b.cl.toFixed(0) + ' to ' + b.ch.toFixed(0) + '; measured ' + Math.round(b.v) + '">' +
      '<line x1="10" y1="30" x2="310" y2="30" class="abg-ax"/>' +
      '<rect class="abg-z1" x="' + (x(b.acute - 2)).toFixed(1) + '" y="22" width="' + (x(b.acute + 2) - x(b.acute - 2)).toFixed(1) + '" height="16" rx="4"/>' +
      '<rect class="abg-z2" x="' + Math.min(x(b.cl - 2), x(b.ch + 2)).toFixed(1) + '" y="22" width="' + Math.abs(x(b.ch + 2) - x(b.cl - 2)).toFixed(1) + '" height="16" rx="4"/>' +
      '<text x="' + x(b.acute).toFixed(1) + '" y="15" class="abg-bt" text-anchor="middle">acute</text>' +
      '<text x="' + x((b.cl + b.ch) / 2).toFixed(1) + '" y="15" class="abg-bt" text-anchor="middle">chronic</text>' +
      '<circle cx="' + x(b.v).toFixed(1) + '" cy="30" r="7" class="abg-dot"/><text x="' + x(b.v).toFixed(1) + '" y="54" class="abg-bv" text-anchor="middle">HCO₃⁻ ' + Math.round(b.v) + '</text></svg>';
    return s;
  }
  function Abg(host, data) {
    var A = data.abg, P = uid('abg'), Lb = Object.assign({ next: 'Next step', all: 'Show all steps', again: 'Start over' }, A.labels || {});
    var cur = find(A.presets, A.start) || A.presets[0], g = Object.assign({}, cur), shown = 1;
    host.classList.add('abg');
    host.innerHTML = (A.intro ? '<p class="ar-intro">' + A.intro + '</p>' : '') +
      '<div class="card abg-card"><p class="eyebrow">' + icon('flask') + 'Pick a patient, or build your own gas</p>' +
      '<div class="seg seg-sm abg-pre" role="group" aria-label="Example gases">' + A.presets.map(function (p) {
        return '<button type="button" class="seg-b" data-id="' + esc(p.id) + '" style="' + sevVars(p.sev || 'info') + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div><p class="abg-story" aria-live="polite"></p>' +
      '<div class="abg-strip" aria-live="polite"></div>' +
      '<details class="abg-ed"><summary>' + icon('calc') + 'Change the numbers</summary><div class="abg-sls">' +
      slider(P + 'c', 'PaCO₂', 15, 110, 1, g.paco2, 'mmHg') + slider(P + 'h', 'HCO₃⁻', 6, 50, 1, g.hco3, 'mEq/L') +
      slider(P + 'o', 'PaO₂', 30, 200, 1, g.pao2, 'mmHg') + slider(P + 'f', 'FiO₂', 21, 100, 1, Math.round(g.fio2 * 100), '%') +
      '</div><p class="fine">The pH is calculated from PaCO₂ and HCO₃⁻ (Henderson–Hasselbalch), so every gas you build is possible.</p></details>' +
      '<ol class="abg-steps"></ol><div class="qz-nav abg-nav"><button type="button" class="btn abg-next">' + icon('right') + esc(Lb.next) + '</button>' +
      '<button type="button" class="btn btn-ghost abg-all">' + esc(Lb.all) + '</button><button type="button" class="btn btn-ghost abg-again" hidden>' + icon('refresh') + esc(Lb.again) + '</button></div>' +
      '<div class="abg-dx" aria-live="polite" hidden></div></div>' +
      (A.rules ? '<div class="card abg-rules"><h3 class="ar-h">' + icon('list') + 'Rules to carry in your head</h3><dl>' + A.rules.map(function (r) { return '<dt>' + esc(r.label) + '</dt><dd>' + r.text + '</dd>'; }).join('') + '</dl></div>' : '') +
      (A.note ? '<p class="fine">' + A.note + '</p>' : '');
    var ins = { c: $('#' + P + 'c', host), h: $('#' + P + 'h', host), o: $('#' + P + 'o', host), f: $('#' + P + 'f', host) };
    function cell(k, v, u, sev, dir) { return '<div style="' + sevVars(sev) + '"><span>' + k + '</span><b>' + v + (dir ? ' <i aria-hidden="true">' + dir + '</i>' : '') + '</b>' + (u ? '<small>' + u + '</small>' : '') + '</div>'; }
    function render() {
      var R = abgRead(g), ox = R.ox;
      ins.c.value = g.paco2; ins.h.value = g.hco3; ins.o.value = g.pao2; ins.f.value = Math.round(g.fio2 * 100);
      $$('.ar-sl output', host).forEach(function (o, i) { o.textContent = [g.paco2, g.hco3, g.pao2, Math.round(g.fio2 * 100) + '%'][i]; });
      pressed($$('.abg-pre .seg-b', host), function (b) { return cur && b.dataset.id === cur.id; });
      $('.abg-story', host).innerHTML = cur && cur.text ? cur.text : 'Your own gas.';
      var phs = R.ph < 7.35 ? (R.ph < 7.2 ? 'critical' : 'severe') : R.ph > 7.45 ? 'moderate' : 'normal';
      $('.abg-strip', host).innerHTML = cell('pH', R.ph.toFixed(2), '7.35–7.45', phs, R.ph < 7.35 ? '↓' : R.ph > 7.45 ? '↑' : '') +
        cell('PaCO₂', r0(g.paco2), '35–45', g.paco2 > 45 ? 'severe' : g.paco2 < 35 ? 'moderate' : 'normal', g.paco2 > 45 ? '↑' : g.paco2 < 35 ? '↓' : '') +
        cell('HCO₃⁻', r0(g.hco3), '22–26', g.hco3 < 22 ? 'severe' : g.hco3 > 26 ? 'moderate' : 'normal', g.hco3 > 26 ? '↑' : g.hco3 < 22 ? '↓' : '') +
        cell('PaO₂', r0(g.pao2), '80–100', ox.sev, g.pao2 < 80 ? '↓' : '') + cell('FiO₂', Math.round(g.fio2 * 100) + '%', g.fio2 <= 0.21 ? 'room air' : 'on O₂', 'info');
      var acid = R.ph < 7.35, alk = R.ph > 7.45;
      var steps = [
        { h: '1. pH', v: R.ph.toFixed(2), sev: phs, t: acid ? '<b>Acidemia</b> (below 7.35).' : alk ? '<b>Alkalemia</b> (above 7.45).' : 'In range (7.35–7.45). Still check the other two: a normal pH can hide two problems or full compensation (' + (R.ph < 7.4 ? 'acid side of 7.40' : R.ph > 7.4 ? 'alkaline side of 7.40' : 'exactly 7.40') + ').' },
        { h: '2. PaCO₂ (the lungs)', v: r0(g.paco2), sev: g.paco2 > 45 ? 'severe' : g.paco2 < 35 ? 'moderate' : 'normal', t: g.paco2 > 45 ? '<b>High = acid</b>: not breathing enough CO₂ off (hypoventilation).' + (acid ? ' Matches the pH → respiratory.' : '') : g.paco2 < 35 ? '<b>Low = base</b>: blowing CO₂ off (hyperventilation).' + (alk ? ' Matches the pH → respiratory.' : acid ? ' Opposite to the pH → compensating.' : '') : 'Normal (35–45).' },
        { h: '3. HCO₃⁻ (the kidneys)', v: r0(g.hco3), sev: g.hco3 < 22 ? 'severe' : g.hco3 > 26 ? 'moderate' : 'normal', t: g.hco3 < 22 ? '<b>Low = acid</b>' + (acid ? ': matches the pH → metabolic.' : ': opposite to the pH → compensating.') : g.hco3 > 26 ? '<b>High = base</b>' + (alk ? ': matches the pH → metabolic.' : ': opposite to the pH → the kidneys are holding base (compensation).') : 'Normal (22–26).' },
        { h: '4. Primary problem + compensation', v: '', sev: R.csev, t: '<b>' + esc(R.label) + '.</b> ' + R.comp + compBar(R.bar) },
        { h: '5. Oxygenation', v: r0(g.pao2), sev: ox.sev, t: 'PaO₂ ' + r0(g.pao2) + ' ≈ SpO₂ <b>' + Math.round(ox.sat) + '%</b>' + (ox.hyp ? ' (<b>hypoxemia</b>)' : '') + '. P/F = ' + r0(g.pao2) + ' ÷ ' + g.fio2.toFixed(2) + ' = <b>' + r0(ox.pf) + '</b>' + (ox.pf < 300 ? ' (&lt; 300 = impaired)' : '') +
          '. A–a gradient = ' + r0(ox.pA) + ' − ' + r0(g.pao2) + ' = <b>' + r0(ox.aa) + '</b>: ' + ox.aaTxt + '.' + (R.type ? ' <b>Respiratory failure: ' + R.type + '.</b>' : '') }
      ];
      $('.abg-steps', host).innerHTML = steps.map(function (s, i) {
        return '<li class="abg-st" style="' + sevVars(s.sev) + '"' + (i < shown ? '' : ' hidden') + '><h4>' + s.h + (s.v ? ' <span>' + s.v + '</span>' : '') + '</h4><p>' + s.t + '</p></li>';
      }).join('');
      var done = shown >= steps.length;
      $('.abg-next', host).hidden = done; $('.abg-all', host).hidden = done; $('.abg-again', host).hidden = !done;
      var dx = $('.abg-dx', host); dx.hidden = !done;
      dx.style.cssText = sevVars(R.csev);
      dx.innerHTML = '<b>Answer:</b> ' + esc(R.label) + (ox.hyp ? ' · hypoxemia' : '') + (R.type ? ' · ' + esc(R.type) + ' respiratory failure' : '') + '.';
    }
    $$('.abg-pre .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = find(A.presets, b.dataset.id); g = Object.assign({}, cur); shown = 1; render(); }); });
    function inp() { cur = null; g = { paco2: +ins.c.value, hco3: +ins.h.value, pao2: +ins.o.value, fio2: +ins.f.value / 100, age: A.age }; render(); }
    Object.keys(ins).forEach(function (k) { ins[k].addEventListener('input', inp); });
    $('.abg-next', host).addEventListener('click', function () { shown++; render(); if (shown >= 5) $('.abg-again', host).focus({ preventScroll: true }); else $('.abg-next', host).focus({ preventScroll: true }); });
    $('.abg-all', host).addEventListener('click', function () { shown = 5; render(); $('.abg-again', host).focus({ preventScroll: true }); });
    $('.abg-again', host).addEventListener('click', function () { shown = 1; render(); $('.abg-next', host).focus({ preventScroll: true }); });
    render();
  }

  /* ------------------------------------------------------------ V/Q lab: one alveolus + capillary */
  var VQT = [[0, 40, 46], [0.05, 43, 45.5], [0.1, 48, 45], [0.3, 65, 43], [0.5, 78, 42], [1, 100, 40], [2, 113, 35], [4, 125, 28], [10, 138, 15]];
  function vqGas(r) {
    if (r === Infinity) return [150, 0];
    if (r <= 0) return [40, 46];
    if (r < 0.05) { var t = r / 0.05; return [40 + 3 * t, 46 - 0.5 * t]; }
    if (r > 10) { var u = clamp((r - 10) / 90, 0, 1); return [138 + 12 * u, 15 - 15 * u]; }
    var lr = Math.log(r);
    for (var i = 1; i < VQT.length; i++) {
      if (r <= VQT[i][0]) { var a = VQT[i - 1], b = VQT[i], k = (lr - Math.log(a[0])) / (Math.log(b[0]) - Math.log(a[0])); return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
    }
    return [138, 15];
  }
  function bloodCol(po) { var t = clamp((po - 40) / 60, 0, 1); return 'rgb(' + Math.round(112 + t * 112) + ',' + Math.round(72 - t * 30) + ',' + Math.round(200 - t * 150) + ')'; }
  function vqSVG(V, Q, po, pc) {
    var s = '', i, nR = Math.round(Q * 7), cx = 160, cy = 74, r = 48;
    // airway (width ∝ ventilation) and plug
    s += '<path class="vq-aw" d="M' + (cx - 10) + ' 0 V' + (cy - r + 6) + ' M' + (cx + 10) + ' 0 V' + (cy - r + 6) + '"/>';
    if (V < 0.98) s += '<rect class="vq-plug" x="' + (cx - 9) + '" y="' + (8 + V * 6) + '" width="18" height="' + (14 * (1 - V) + 3).toFixed(1) + '" rx="5"/>';
    if (V > 0.02) s += '<path class="vq-in" style="stroke-width:' + (1.5 + V * 3.5).toFixed(1) + '" d="M' + cx + ' 4 V' + (cy - r + 14) + ' M' + (cx - 5) + ' ' + (cy - r + 8) + ' l5 6 5 -6"/>';
    s += '<circle class="vq-alv" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
    if (V < 0.15) s += '<circle class="vq-fl" cx="' + cx + '" cy="' + cy + '" r="' + (r - 4) + '" style="opacity:' + (0.9 - V * 4).toFixed(2) + '"/>';
    // O₂ (blue) and CO₂ (grey) dots in the alveolus: counts follow the gas tensions
    var nO = Math.round(clamp(po / 150, 0, 1) * 9), nC = Math.round(clamp(pc / 46, 0, 1) * 7);
    for (i = 0; i < nO; i++) { var a1 = i * 2.4, d1 = 14 + (i % 3) * 10; s += '<circle class="vq-o2" cx="' + (cx + Math.cos(a1) * d1).toFixed(1) + '" cy="' + (cy - 6 + Math.sin(a1) * d1 * 0.8).toFixed(1) + '" r="4.2"/>'; }
    for (i = 0; i < nC; i++) { var a2 = i * 2.4 + 1.2, d2 = 18 + (i % 3) * 9; s += '<circle class="vq-co2" cx="' + (cx + Math.cos(a2) * d2).toFixed(1) + '" cy="' + (cy + 4 + Math.sin(a2) * d2 * 0.7).toFixed(1) + '" r="3.6"/>'; }
    // capillary + red cells; clot when Q ~ 0
    s += '<path class="vq-cap" d="M8 138 H312 M8 160 H312"/>';
    s += '<rect x="8" y="140" width="304" height="18" class="vq-pl"/>';
    if (Q < 0.05) s += '<rect class="vq-clot" x="22" y="139" width="26" height="20" rx="6"/><text class="vq-lb" x="35" y="176" text-anchor="middle">clot</text>';
    for (i = 0; i < nR; i++) { var x = 60 + i * 36, t = clamp((x - 60) / 200, 0, 1); s += '<ellipse class="vq-rbc" cx="' + x + '" cy="149" rx="11" ry="6" style="fill:' + (t < 0.3 ? bloodCol(40) : bloodCol(40 + (po - 40) * Math.min(1, (t - 0.3) * 2.5))) + '"/>'; }
    s += '<text class="vq-lb" x="10" y="132">from the body (PO₂ 40)</text><text class="vq-lb" x="310" y="132" text-anchor="end">to the heart</text>';
    var alt = 'Alveolus with ' + (V < 0.05 ? 'no air reaching it' : V < 0.95 ? 'reduced air flow' : 'normal air flow') + ' over a capillary with ' + (Q < 0.05 ? 'no blood flow (clot)' : Q < 0.95 ? 'reduced blood flow' : 'normal blood flow');
    return '<svg class="vq-svg" viewBox="0 0 320 180" role="img" aria-label="' + esc(alt) + '">' + s + '</svg>';
  }
  function Vq(host, data) {
    var Q = data.vq, P = uid('vq'), pos = Q.start || 0, o2 = false, F = Q.o2 || 0.6;
    host.classList.add('vqlab');
    host.innerHTML = (Q.intro ? '<p class="ar-intro">' + Q.intro + '</p>' : '') + '<div class="card vq-card">' +
      '<div class="seg seg-sm vq-z" role="group" aria-label="Jump to">' + Q.zones.map(function (z, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(z.sev) + '"><b>' + esc(z.label) + '</b></button>';
      }).join('') + '</div>' +
      '<div class="vq-grid"><figure class="vq-fig"></figure><div><div class="vq-nums" aria-live="polite"></div>' +
      '<button type="button" class="btn btn-sm btn-ghost vq-o2b" aria-pressed="false">' + icon('lungs') + 'Give ' + Math.round(F * 100) + '% O₂</button><div class="vq-tx"></div></div></div>' +
      '<label class="sr-only" for="' + P + 'r">Ventilation to perfusion balance</label><input type="range" id="' + P + 'r" class="vq-r" min="-100" max="100" step="1" value="' + Math.round(pos * 100) + '">' +
      '<div class="vq-ends" aria-hidden="true"><span>◀ no air<br>(shunt)</span><span>matched</span><span>no blood ▶<br>(dead space)</span></div></div>' +
      (Q.note ? '<p class="fine">' + Q.note + '</p>' : '');
    var rng = $('#' + P + 'r', host);
    function zone() { for (var i = 0; i < Q.zones.length; i++) if (pos <= Q.zones[i].max) return i; return Q.zones.length - 1; }
    function render() {
      var V = pos < 0 ? 1 + pos : 1, Qf = pos > 0 ? 1 - pos : 1, r = Qf <= 0.001 ? Infinity : V / Qf;
      var gs = vqGas(r), po = gs[0], pc = gs[1];
      if (o2 && V > 0.001) { var f = (po - 40) / 110; po = 40 + Math.pow(clamp(f, 0, 1), 0.6) * (F * 713 - 40); }
      var zi = zone(), z = Q.zones[zi], sv = Qf <= 0.001 ? null : sat(po);
      pressed($$('.vq-z .seg-b', host), function (b) { return +b.dataset.i === zi; });
      $('.vq-fig', host).innerHTML = vqSVG(V, Qf, po, pc);
      $('.vq-card', host).style.cssText = sevVars(z.sev);
      $('.vq-nums', host).innerHTML = '<div><span>V/Q</span><b>' + (r === Infinity ? '∞' : r < 0.01 ? '0' : r >= 10 ? r.toFixed(0) : r.toFixed(2)) + '</b></div>' +
        '<div><span>PO₂</span><b>' + r0(po) + '</b><small>leaving unit</small></div><div><span>PCO₂</span><b>' + r0(pc) + '</b><small>leaving unit</small></div>' +
        '<div><span>Sat</span><b>' + (sv == null ? '—' : Math.round(sv) + '%') + '</b><small>' + (sv == null ? 'no blood' : 'of this blood') + '</small></div>';
      $('.vq-tx', host).innerHTML = '<h3>' + esc(z.label) + '</h3><p>' + z.text + '</p><p class="vq-c"><b>Causes:</b> ' + z.causes + '</p>' +
        (o2 ? '<p class="vq-o2t">' + (V < 0.02 ? '<b>Extra O₂ does nothing here:</b> it never reaches this blood. Shunt needs the alveolus reopened (PEEP, prone, treat the cause).' : Qf < 0.02 ? 'Extra O₂ fills an alveolus no blood visits: no gain.' : V < 0.95 ? '<b>Extra O₂ works:</b> even a little air carrying 60% O₂ loads this blood.' : 'Already well loaded: extra O₂ adds little saturation.') + '</p>' : '');
      rng.value = Math.round(pos * 100);
    }
    rng.addEventListener('input', function () { pos = +rng.value / 100; render(); });
    $$('.vq-z .seg-b', host).forEach(function (b) {
      b.addEventListener('click', function () { var i = +b.dataset.i, lo = i ? Q.zones[i - 1].max : -1; pos = i === 0 ? -1 : i === Q.zones.length - 1 ? 1 : (lo + Q.zones[i].max) / 2; render(); });
    });
    var ob = $('.vq-o2b', host);
    ob.addEventListener('click', function () { o2 = !o2; ob.setAttribute('aria-pressed', o2 ? 'true' : 'false'); render(); });
    render();
  }

  /* ------------------------------------------------------------ oxyhemoglobin dissociation curve */
  function Odc(host, data) {
    var O = data.odc, P = uid('odc'), on = {}, p = O.start || 60;
    host.classList.add('odc');
    host.innerHTML = (O.intro ? '<p class="ar-intro">' + O.intro + '</p>' : '') + '<div class="card odc-card">' +
      '<div class="odc-chips" role="group" aria-label="Shift the curve">' + O.shifts.map(function (s) {
        return '<button type="button" class="odc-c odc-' + s.dir + '" data-id="' + esc(s.id) + '" aria-pressed="false">' + (s.dir === 'right' ? '→ ' : '← ') + esc(s.label) + '</button>';
      }).join('') + '</div><div class="odc-grid"><figure class="odc-fig"></figure><div class="odc-out" aria-live="polite"></div></div>' +
      slider(P + 'p', 'PaO₂', 10, 120, 1, p, 'mmHg') + '</div>' + (O.note ? '<p class="fine">' + O.note + '</p>' : '');
    var X = function (v) { return 34 + v / 120 * 276; }, Y = function (s) { return 186 - s / 100 * 170; };
    function curve(p50) { var d = ''; for (var v = 1; v <= 120; v += 1.5) d += (d ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(sat(v, p50)).toFixed(1); return d; }
    function render() {
      var dP = 0, act = O.shifts.filter(function (s) { return on[s.id]; });
      act.forEach(function (s) { dP += s.d; });
      var p50 = clamp(26.8 + dP, 14, 42), s0 = sat(p), s1 = sat(p, p50), g = '';
      for (var i = 0; i <= 120; i += 20) g += '<line class="odc-g" x1="' + X(i) + '" y1="16" x2="' + X(i) + '" y2="186"/><text class="odc-t" x="' + X(i) + '" y="200" text-anchor="middle">' + i + '</text>';
      for (var j = 0; j <= 100; j += 25) g += '<line class="odc-g" x1="34" y1="' + Y(j) + '" x2="310" y2="' + Y(j) + '"/><text class="odc-t" x="28" y="' + (Y(j) + 4) + '" text-anchor="end">' + j + '</text>';
      g += (dP ? [] : O.marks || []).map(function (m) { return '<circle class="odc-m" cx="' + X(m.p) + '" cy="' + Y(sat(m.p)) + '" r="3.5"/><text class="odc-ml" x="' + (X(m.p) + 8) + '" y="' + (Y(sat(m.p)) + 18) + '">' + esc(m.label) + '</text>'; }).join('');
      g += '<path class="odc-n" d="' + curve(26.8) + '"/>' + (dP ? '<path class="odc-s ' + (dP > 0 ? 'r' : 'l') + '" d="' + curve(p50) + '"/>' : '');
      g += '<line class="odc-pl" x1="' + X(p) + '" y1="16" x2="' + X(p) + '" y2="186"/><circle class="odc-d" cx="' + X(p) + '" cy="' + Y(s1) + '" r="6"/>';
      g += '<text class="odc-ax" x="172" y="214" text-anchor="middle">PaO₂ (mmHg)</text><text class="odc-ax" x="40" y="9">SpO₂ %</text>';
      $('.odc-fig', host).innerHTML = '<svg class="odc-svg" viewBox="0 0 320 218" role="img" aria-label="Oxyhemoglobin dissociation curve; at PaO₂ ' + p + ' the saturation is ' + Math.round(s1) + ' percent' + (dP ? ' on the shifted curve (normal curve ' + Math.round(s0) + ' percent)' : '') + '">' + g + '</svg>';
      $('.ar-sl output', host).textContent = p;
      var dir = dP > 0 ? 'right' : dP < 0 ? 'left' : '';
      $('.odc-out', host).innerHTML = '<div class="odc-nums"><div><span>PaO₂</span><b>' + p + '</b></div><div><span>Sat (normal)</span><b>' + Math.round(s0) + '%</b></div>' +
        (dP ? '<div class="odc-sh-' + dir + '"><span>Sat (shifted)</span><b>' + Math.round(s1) + '%</b></div>' : '') + '<div><span>P50</span><b>' + p50.toFixed(0) + '</b></div></div>' +
        (dP > 0 ? '<p><b>Right shift:</b> Hb lets go of O₂ more easily: the tissues get more, but the same PaO₂ gives a lower SpO₂.</p>' : dP < 0 ? '<p><b>Left shift:</b> Hb holds on tighter: a good SpO₂ but the tissues get less.</p>' : '<p>' + (p < 60 ? '<b>Steep part:</b> below a PaO₂ of 60 the saturation falls fast. Small drops = big trouble.' : '<b>Flat part:</b> above 60 the saturation barely moves. A PaO₂ of 60 ≈ SpO₂ 90%.') + '</p>') +
        act.map(function (s) { return '<p class="odc-why">' + s.text + '</p>'; }).join('');
      pressed($$('.odc-c', host), function (b) { return !!on[b.dataset.id]; });
    }
    $$('.odc-c', host).forEach(function (b) { b.addEventListener('click', function () { on[b.dataset.id] = !on[b.dataset.id]; render(); }); });
    $('#' + P + 'p', host).addEventListener('input', function (e) { p = +e.target.value; render(); });
    render();
  }

  /* ------------------------------------------------------------ COPD: too much O₂ */
  function CopdO2(host, data) {
    var C = data.copdo2, P = uid('cx'), s = C.start || 90, T = C.target || [88, 92];
    host.classList.add('copdo2');
    host.innerHTML = (C.intro ? '<p class="ar-intro">' + C.intro + '</p>' : '') + '<div class="card co-card">' +
      slider(P + 's', 'SpO₂ the O₂ is driving', 84, 100, 1, s, '%') +
      '<div class="co-scale" aria-hidden="true"><i style="left:' + ((T[0] - 84) / 16 * 100) + '%;width:' + ((T[1] - T[0]) / 16 * 100) + '%"></i><span style="left:' + ((T[0] - 84) / 16 * 100) + '%">target ' + T[0] + '–' + T[1] + '%</span></div>' +
      '<div class="co-grid"><div class="co-nums" aria-live="polite"></div><ul class="co-parts">' + C.parts.map(function (p) { return '<li data-id="' + esc(p.id) + '"><b>' + esc(p.label) + '</b><span>' + p.text + '</span></li>'; }).join('') + '</ul></div>' +
      '<p class="co-msg" aria-live="polite"></p></div>' + (C.note ? '<p class="fine">' + C.note + '</p>' : '');
    function render() {
      var over = Math.max(0, s - T[1]), rise = 18 * Math.pow(over / (100 - T[1]), 1.4), pc = C.base.paco2 + rise, ph = hh(pc, C.base.hco3);
      var sev = s < T[0] ? 'severe' : s <= T[1] ? 'normal' : rise > 8 ? 'critical' : 'severe';
      $('.ar-sl output', host).textContent = s + '%';
      $('.co-card', host).style.cssText = sevVars(sev);
      $('.co-nums', host).innerHTML = '<div><span>PaCO₂</span><b>' + r0(pc) + '</b><small>mmHg</small></div><div><span>pH</span><b>' + ph.toFixed(2) + '</b></div><div><span>Mental status</span><b class="co-mn">' + (rise > 12 ? 'drowsy' : rise > 5 ? 'sleepy' : 'awake') + '</b></div>';
      $$('.co-parts li', host).forEach(function (li, i) { li.classList.toggle('on', over > i * 2); });
      $('.co-msg', host).innerHTML = s < T[0] ? C.texts.low : s <= T[1] ? C.texts.ok : C.texts.high;
    }
    $('#' + P + 's', host).addEventListener('input', function (e) { s = +e.target.value; render(); });
    render();
  }

  /* ------------------------------------------------------------ O₂ escalation ladder */
  function O2Ladder(host, data) {
    var L = data.o2ladder, cur = find(L.rungs, L.start) || L.rungs[0], P = uid('o2l'), val = {};
    L.rungs.forEach(function (r) { val[r.id] = { flow: r.flow ? r.flow.value : 0, set: r.fio2.set ? r.fio2.set[2] : 0, li: r.fio2.list ? (r.fio2.start || 0) : 0 }; });
    host.classList.add('o2l');
    host.innerHTML = (L.intro ? '<p class="ar-intro">' + L.intro + '</p>' : '') +
      '<ol class="o2l-rungs" role="group" aria-label="Oxygen devices, least to most support">' + L.rungs.map(function (r, i) {
        return '<li><button type="button" class="o2l-b" data-id="' + esc(r.id) + '" style="' + sevVars(r.sev) + '"><span class="o2l-n">' + (i + 1) + '</span>' + (r.icon ? icon(r.icon) : '') + '<b>' + esc(r.short) + '</b></button></li>';
      }).join('') + '</ol><div class="card o2l-card" aria-live="polite"></div>' + (L.note ? '<p class="fine">' + L.note + '</p>' : '');
    var card = $('.o2l-card', host);
    function fio2(r) {
      var v = val[r.id];
      if (r.fio2.list) return r.fio2.list[v.li].v;
      if (r.fio2.set) return v.set;
      return clamp(r.fio2.a + r.fio2.b * v.flow, 21, 100);
    }
    function bar(r, f) {
      var x = function (q) { return (q - 21) / 79 * 100; };
      return '<div class="o2l-bar" aria-hidden="true"><i class="o2l-band" style="left:' + x(r.range[0]) + '%;width:' + (x(r.range[1]) - x(r.range[0])) + '%"></i><i class="o2l-mk" style="left:' + x(f) + '%"></i>' +
        '<span style="left:0">21%</span><span style="left:50%">60%</span><span style="left:100%">100%</span></div>';
    }
    function nums(r) {
      var f = fio2(r), v = val[r.id];
      $('.o2l-out', card).innerHTML = (r.flow ? '<div><span>' + esc(r.flow.label || 'Flow') + '</span><b>' + v.flow + '</b><small>' + esc(r.flow.unit || 'L/min') + '</small></div>' : '') +
        '<div><span>FiO₂</span><b>' + (r.fio2.set || r.fio2.list ? '' : '≈ ') + Math.round(f) + '%</b><small>' + (r.fio2.set ? 'set' : r.fio2.list ? 'fixed by adaptor' : 'varies with breathing') + '</small></div>';
      $('.o2l-barw', card).innerHTML = bar(r, f);
      $$('.ar-sl output', card).forEach(function (o) { var k = o.getAttribute('data-k'); o.textContent = k === 'flow' ? v.flow + ' ' + (r.flow.unit || 'L/min') : k === 'set' ? v.set + '%' : r.fio2.list[v.li].label; });
    }
    function render() {
      var r = cur, v = val[r.id];
      pressed($$('.o2l-b', host), function (b) { return b.dataset.id === r.id; });
      card.style.cssText = sevVars(r.sev);
      card.innerHTML = '<h3 class="o2l-h">' + (r.icon ? icon(r.icon) : '') + esc(r.label) + (r.sub ? ' <small>' + esc(r.sub) + '</small>' : '') + '</h3>' + (r.text ? '<p class="o2l-t">' + r.text + '</p>' : '') +
        '<div class="o2l-barw"></div><div class="o2l-ctl">' +
        (r.flow ? slider(P + 'f', esc(r.flow.label || 'Flow'), r.flow.min, r.flow.max, r.flow.step, v.flow).replace('<output ', '<output data-k="flow" ') : '') +
        (r.fio2.set ? slider(P + 's', 'FiO₂', r.fio2.set[0], r.fio2.set[1], 1, v.set).replace('<output ', '<output data-k="set" ') : '') +
        (r.fio2.list ? slider(P + 'l', 'Adaptor', 0, r.fio2.list.length - 1, 1, v.li).replace('<output ', '<output data-k="li" ') : '') +
        '</div><div class="o2l-out"></div><div class="o2l-cols"><div><p class="eyebrow">' + icon('check') + 'Use when</p><ul>' + r.use.map(function (u) { return '<li>' + u + '</li>'; }).join('') + '</ul></div>' +
        '<div><p class="eyebrow">' + icon('warn') + 'Watch</p><ul>' + r.watch.map(function (u) { return '<li>' + u + '</li>'; }).join('') + '</ul></div></div>';
      var f = $('#' + P + 'f', card), s = $('#' + P + 's', card), l = $('#' + P + 'l', card);
      if (f) f.addEventListener('input', function () { v.flow = +f.value; nums(r); });
      if (s) s.addEventListener('input', function () { v.set = +s.value; nums(r); });
      if (l) l.addEventListener('input', function () { v.li = +l.value; nums(r); });
      nums(r);
    }
    $$('.o2l-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = find(L.rungs, b.dataset.id); render(); }); });
    render();
  }

  /* ------------------------------------------------------------ BiPAP lab */
  function bipapModel(B, st) {
    var b = B.base, ps = Math.max(0, st.ipap - st.epap), vt = b.vt0 + 26 * ps, rr = Math.max(14, b.rr0 - 0.9 * ps);
    var va = (vt - b.dead) * rr / 1000;
    // CO₂ falls toward the patient's chronic baseline as pressure support rises (teaching curve: little at PS ≤ 5, most of the gain by PS 12–15)
    var pc = b.chronic + (b.paco2 - b.chronic) * Math.exp(-(b.k || 0.0245) * Math.pow(ps, 1.5)), ph = Math.round(hh(pc, b.hco3) * 100) / 100;   // round once: display and thresholds use the same pH
    var po = b.pao2 + (st.fio2 - 0.21) * 300 + (st.epap - 4) * 1.5 + (b.paco2 - pc) * 0.8;
    return { ps: ps, vt: vt, rr: rr, va: va, mv: vt * rr / 1000, paco2: pc, ph: ph, pao2: po, spo2: sat(po) };
  }
  function Bipap(host, data) {
    var B = data.bipap, P = uid('bp'), st = Object.assign({}, B.start), T = B.target || [88, 92];
    host.classList.add('bipap');
    host.innerHTML = (B.intro ? '<p class="ar-intro">' + B.intro + '</p>' : '') + '<div class="card bp-card">' +
      (B.presets ? '<div class="seg seg-sm bp-pre" role="group" aria-label="Try">' + B.presets.map(function (p, i) { return '<button type="button" class="seg-b" data-i="' + i + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>'; }).join('') + '</div>' : '') +
      '<div class="bp-grid"><div>' + slider(P + 'i', 'IPAP', 5, 28, 1, st.ipap, 'cmH₂O') + slider(P + 'e', 'EPAP', 4, 15, 1, st.epap, 'cmH₂O') + slider(P + 'f', 'FiO₂', 21, 60, 1, Math.round(st.fio2 * 100), '%') +
      '<div class="bp-wave"></div></div><div><div class="bp-nums" aria-live="polite"></div><p class="eyebrow bp-ah">' + icon('clock') + 'After 1–2 h on these settings</p><div class="bp-abg"></div><ul class="bp-ck"></ul></div></div></div>' +
      (B.note ? '<p class="fine">' + B.note + '</p>' : '');
    var I = $('#' + P + 'i', host), E = $('#' + P + 'e', host), F = $('#' + P + 'f', host);
    function wave(m) {
      var y = function (p) { return 96 - p / 30 * 84; }, cyc = 60 / m.rr, pxs = 300 / 8, t = 0, d = 'M10 ' + y(st.epap);
      while (t < 8) { var x0 = 10 + t * pxs; d += ' L' + (x0 + 4) + ' ' + y(st.ipap) + ' L' + (x0 + 1 * pxs) + ' ' + y(st.ipap) + ' L' + (x0 + 1 * pxs + 6) + ' ' + y(st.epap) + ' L' + Math.min(310, x0 + cyc * pxs) + ' ' + y(st.epap); t += cyc; }
      return '<svg class="bp-svg" viewBox="0 0 320 112" role="img" aria-label="Airway pressure: IPAP ' + st.ipap + ', EPAP ' + st.epap + ' cmH₂O">' +
        '<line class="bp-g" x1="10" y1="' + y(20) + '" x2="310" y2="' + y(20) + '"/><text class="bp-gt" x="312" y="' + (y(20) + 3) + '">20</text>' +
        '<path class="bp-ps" d="M290 ' + y(st.ipap) + ' V' + y(st.epap) + '"/><text class="bp-pst" x="286" y="' + ((y(st.ipap) + y(st.epap)) / 2 + 4) + '" text-anchor="end">PS ' + m.ps + '</text>' +
        '<path class="bp-w" d="' + d + '"/><text class="bp-gt" x="12" y="108">pressure over 8 s</text></svg>';
    }
    function render() {
      if (st.epap > st.ipap) st.ipap = st.epap;
      I.value = st.ipap; E.value = st.epap; F.value = Math.round(st.fio2 * 100);
      var o = $$('.ar-sl output', host); o[0].textContent = st.ipap; o[1].textContent = st.epap; o[2].textContent = Math.round(st.fio2 * 100) + '%';
      var m = bipapModel(B, st);
      $('.bp-wave', host).innerHTML = wave(m);
      $('.bp-nums', host).innerHTML = '<div><span>Pressure support</span><b>' + m.ps + '</b><small>IPAP − EPAP</small></div><div><span>VT</span><b>' + r0(m.vt) + '</b><small>mL</small></div><div><span>RR</span><b>' + r0(m.rr) + '</b></div><div><span>Minute vent.</span><b>' + m.mv.toFixed(1) + '</b><small>L/min</small></div>';
      var phs = m.ph < 7.25 ? 'critical' : m.ph < 7.35 ? 'severe' : 'normal', ss = m.spo2 > T[1] ? 'moderate' : m.spo2 < T[0] ? 'severe' : 'normal';
      $('.bp-abg', host).innerHTML = '<div style="' + sevVars(phs) + '"><span>pH</span><b>' + m.ph.toFixed(2) + '</b></div><div style="' + sevVars(phs) + '"><span>PaCO₂</span><b>' + r0(m.paco2) + '</b></div><div style="' + sevVars(ss) + '"><span>SpO₂</span><b>' + Math.round(m.spo2) + '%</b></div>';
      var ck = [];
      if (m.ps < 5) ck.push(['bad', '<b>Too little support</b> (PS ' + m.ps + '): the breaths stay small, the CO₂ stays high. Raise the <b>IPAP</b>.']);
      else if (m.ph < 7.3 && st.ipap < 20) ck.push(['bad', 'PS ' + m.ps + ': some help, not enough yet. Raise the <b>IPAP</b> by 2–5 cmH₂O every 10–30 min as tolerated.']);
      else ck.push(['ok', 'PS ' + m.ps + ': bigger breaths (VT ' + r0(m.vt) + ') wash out CO₂; RR falls as the work eases.']);
      if (st.ipap > 20) ck.push(['bad', 'IPAP ' + st.ipap + ' &gt; 20: air starts going into the <b>stomach</b> (distension, vomiting, aspiration). Leaks and discomfort rise.']);
      if (m.spo2 > T[1]) ck.push(['bad', 'SpO₂ ' + Math.round(m.spo2) + '% in a CO₂ retainer: <b>turn the FiO₂ down</b> to ' + T[0] + '–' + T[1] + '%.']);
      else if (m.spo2 < T[0]) ck.push(['bad', 'SpO₂ ' + Math.round(m.spo2) + '%: raise the <b>FiO₂</b> (or the EPAP) a little.']);
      else ck.push(['ok', 'SpO₂ ' + Math.round(m.spo2) + '%: on target (' + T[0] + '–' + T[1] + '%).']);
      if (m.ph < 7.25) ck.push(['bad', 'pH still &lt; 7.25 at 1–2 h: NIV is <b>failing</b>. Call the provider; prepare to intubate.']);
      else if (m.ph >= 7.3) ck.push(['ok', 'pH ' + m.ph.toFixed(2) + ' and rising: NIV is working. Keep going, repeat the ABG.']);
      $('.bp-ck', host).innerHTML = ck.map(function (c) { return '<li class="' + c[0] + '">' + icon(c[0] === 'ok' ? 'check' : 'warn') + '<span>' + c[1] + '</span></li>'; }).join('');
    }
    I.addEventListener('input', function () { st.ipap = +I.value; if (st.epap > st.ipap) st.epap = st.ipap; render(); });
    E.addEventListener('input', function () { st.epap = +E.value; render(); });
    F.addEventListener('input', function () { st.fio2 = +F.value / 100; render(); });
    $$('.bp-pre .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { var p = B.presets[+b.dataset.i]; st.ipap = p.ipap; st.epap = p.epap; if (p.fio2) st.fio2 = p.fio2; pressed($$('.bp-pre .seg-b', host), function (x) { return x === b; }); render(); }); });
    render();
  }

  /* ------------------------------------------------------------ vis 'gas': the gas-exchange problem for classify cards */
  function gasSVG(v) {
    var k = v.kind || 'normal', cx = 120, cy = 58, r = 38, s = '', i;
    var fluid = k === 'shunt' ? 1 : k === 'mixed' ? 0.55 : 0, thick = k === 'diffusion', atel = k === 'atel', noFlow = k === 'deadspace', fewR = k === 'shock';
    var airW = k === 'hypovent' || k === 'mixed' ? 2 : k === 'vq' ? 2.5 : k === 'shunt' || atel ? 0 : 4.5;
    var out = { normal: 100, vq: 62, shunt: 40, diffusion: 70, hypovent: 62, lowfio2: 58, deadspace: 100, mixed: 48, atel: 44, shock: 85 }[k] || 100;
    var nO = { normal: 6, vq: 3, shunt: 0, diffusion: 6, hypovent: 3, lowfio2: 2, deadspace: 7, mixed: 2, atel: 0, shock: 6 }[k];
    var nC = { normal: 2, vq: 3, shunt: 0, diffusion: 2, hypovent: 7, lowfio2: 2, deadspace: 0, mixed: 6, atel: 0, shock: 2 }[k];
    s += '<path class="gs-aw" d="M110 0 V24 M130 0 V24"/>';
    if (k === 'vq') s += '<rect class="vq-plug" x="111" y="6" width="18" height="9" rx="4"/>';
    if (airW) s += '<path class="gs-in" style="stroke-width:' + airW + '" d="M120 2 V28 M115 22 l5 6 5 -6"/>';
    if (atel) s += '<ellipse class="gs-alv" cx="' + cx + '" cy="' + (cy + 18) + '" rx="40" ry="12"/>';
    else s += '<circle class="gs-alv" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (thick ? ' style="stroke-width:9;stroke:#a1887f"' : '') + '/>';
    if (fluid) s += '<path class="gs-fl" d="M' + (cx - r + 2) + ' ' + (cy + r - fluid * 2 * r + 4).toFixed(1) + ' H' + (cx + r - 2) + ' A' + (r - 2) + ' ' + (r - 2) + ' 0 0 1 ' + (cx - r + 2) + ' ' + (cy + r - fluid * 2 * r + 4).toFixed(1) + 'Z" />';
    for (i = 0; i < nO; i++) s += '<circle class="vq-o2" cx="' + (cx - 22 + (i % 3) * 22) + '" cy="' + (cy - 16 + Math.floor(i / 3) * 14) + '" r="4"/>';
    for (i = 0; i < nC; i++) s += '<circle class="vq-co2" cx="' + (cx - 26 + (i % 4) * 17) + '" cy="' + (cy + 8 + Math.floor(i / 4) * 12) + '" r="3.4"/>';
    if (k === 'lowfio2') s += '<path class="gs-mt" d="M168 40 l14 -22 10 14 6 -8 12 16z"/>';
    s += '<path class="vq-cap" d="M8 112 H232 M8 132 H232"/><rect x="8" y="114" width="224" height="16" class="vq-pl"/>';
    if (noFlow) s += '<rect class="vq-clot" x="16" y="113" width="22" height="18" rx="6"/>';
    else for (i = 0; i < (fewR ? 3 : 6); i++) { var x = 30 + i * 36, t = clamp((x - 70) / 100, 0, 1); s += '<ellipse class="vq-rbc" cx="' + x + '" cy="122" rx="10" ry="5.5" style="fill:' + bloodCol(40 + (out - 40) * t) + '"/>'; }
    if (!noFlow && !fluid && !atel) s += '<path class="gs-x" d="M120 ' + (cy + r - 6) + ' V108"/>';
    var lab = { normal: 'O₂ in, CO₂ out', vq: 'little air, normal blood', shunt: 'blood passes a flooded alveolus', diffusion: 'thick wall slows O₂', hypovent: 'small breaths: CO₂ piles up', lowfio2: 'less O₂ in the air', deadspace: 'air, but no blood', mixed: 'flooded + tired', atel: 'collapsed (atelectasis)', shock: 'too little flow, high O₂ use' }[k];
    s += '<text class="gs-l" x="120" y="150" text-anchor="middle">' + esc(lab) + '</text>';
    return '<svg class="gs-svg cl-svg" viewBox="0 0 240 156" role="img" aria-label="Alveolus and capillary: ' + esc(lab) + '">' + s + '</svg>';
  }

  S.register('abg', Abg, 'abg');
  S.register('vq', Vq, 'vq');
  S.register('odc', Odc, 'odc');
  S.register('copdo2', CopdO2, 'copdo2');
  S.register('o2ladder', O2Ladder, 'o2ladder');
  S.register('bipap', Bipap, 'bipap');
  if (CU && CU.addVis) CU.addVis('gas', gasSVG);
  if (window.PulmUI) { window.PulmUI.abgRead = abgRead; window.PulmUI.gasSVG = gasSVG; window.PulmUI.bipapModel = bipapModel; window.PulmUI.vqGas = vqGas; }
})();

/* ==========================================================================================================
 * PulmUI part 5 (added for acute respiratory infection; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   pna       { intro? (html), note? (html), start? (setting id),
 *               settings:[{id, label, sub?, sev, when (html: who / where), lobes:[lobe ids] (shaded on the X-ray),
 *                 pattern?:'lobar' (default) | 'patchy' | 'ggo' | 'cavity', bronch? (air bronchograms), cxr? (html: X-ray line),
 *                 bugs:[{label, tag?, text (html)}], rx:[html] (empiric start), add?:{<risk id>: html} (extra line when that
 *                 risk toggle is on), lobe? (lobe id selected first)}],
 *               risks?:[{id, label, text (html)}] (toggles, shared by every setting),
 *               lobes:{rul, rml, rll, lul, lll: {label, text (html)}} (tap a lobe tag on the X-ray), labels?:{bugs, rx, risks} }
 *               Key picture for pneumonia: "where it was caught decides the bug". Setting chips → usual organisms (tap a
 *               chip), empiric drug families, risk toggles (MRSA / Pseudomonas) that add coverage, and a schematic frontal
 *               chest X-ray (patient's right on screen left) with tappable lobe tags and the silhouette sign (RML hides the
 *               right heart border, lingula the left, lower lobes the hemidiaphragm).
 *   sorter    { title?, prompt?, bins:[{id, label, sub?, icon?, sev?, ppe (html), room? (html)}],
 *               items:[{label, sub?, bin: bin id | [bin ids] (any is right), why (html)}], sheet? (label of the cheat sheet),
 *               labels?:{next, again, done, right, wrong} }
 *               Sorting game: one item at a time (shuffled) → tap a bin → right / wrong + why → next; score of first-try
 *               answers; a "cheat sheet" (details) lists every bin with its PPE and room.
 *   bundle    { intro? (html), note? (html), need? (number of correct items, default = items with ok),
 *               hob:{start, lo, hi, texts:{low, ok, high} (html)}, cuff:{start, lo, hi, texts:{low, ok, high} (html)},
 *               items:[{id, label, sub?, icon?, ok (true = belongs in the bundle; false = myth / not recommended), why (html),
 *                 show?:'brush'|'sss'|'sat'|'mob' (what the picture adds when picked)}], labels?:{pick, check, reset, risk} }
 *               VAP-prevention lab: a ventilated patient whose head of bed follows a slider (30–45° target), an ETT cuff
 *               inset whose size follows a cuff-pressure slider (20–30 cmH₂O target: low = secretions leak past the cuff,
 *               high = tracheal ischemia), and a "build the bundle" picker (Check marks each choice right / wrong with why).
 *               A teaching "risk" bar sums the three.
 *   classify picture type vis:{type:'pna', lobes:[ids], pattern?, bronch?, note?} — the same schematic X-ray, not interactive.
 * PUBLIC: PulmUI.pnaSVG(v, opts?:{tags: true (tappable lobe tags), sel: lobe id})
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid;
  var icon = S.icon;
  U.addIcons({
    bug: '<ellipse cx="12" cy="13" rx="5" ry="7"/><path d="M12 6V4M9 4l1.5 2M15 4l-1.5 2M7 10H3M7 14H3M7 18l-3 2M17 10h4M17 14h4M17 18l3 2"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',
    brush: '<path d="M4 20l9-9M13 11l2-2 4 4-2 2zM15 9l3-6M17 13l4-1"/>',
    door: '<rect x="5" y="2" width="14" height="20" rx="1.5"/><circle cx="15.5" cy="12" r="1"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function keyTap(node, fn) { node.addEventListener('click', fn); node.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } }); }

  /* ------------------------------------------------------------ schematic frontal X-ray with lobes */
  var LOBE = {
    rul: { d: 'M0 0H100V78H0Z', side: 'r', c: [62, 54], tag: [58, 46], name: 'Right upper lobe', abbr: 'RUL' },
    rml: { d: 'M58 78H100V140L76 147Z', side: 'r', c: [84, 108], tag: [82, 98], name: 'Right middle lobe', abbr: 'RML' },
    rll: { d: 'M0 78H58L70 138L96 147V170H0Z', side: 'r', c: [46, 122], tag: [42, 128], name: 'Right lower lobe', abbr: 'RLL' },
    lul: { d: 'M100 0H200V96L100 122Z', side: 'l', c: [140, 66], tag: [142, 50], name: 'Left upper lobe + lingula', abbr: 'LUL' },
    lll: { d: 'M100 122L200 96V170H100Z', side: 'l', c: [152, 126], tag: [156, 132], name: 'Left lower lobe', abbr: 'LLL' }
  };
  var LUNG_R = 'M96 30 C70 26 40 40 32 80 C26 110 28 140 34 150 C50 146 70 144 92 146 C94 110 96 60 96 30Z';
  var LUNG_L = 'M104 30 C130 26 160 40 168 80 C174 110 172 140 166 150 C150 146 130 144 108 146 C106 110 104 60 104 30Z';
  function pnaSVG(v, o) {
    v = v || {}; o = o || {};
    var id = uid('pn'), lobes = v.lobes || [], pat = v.pattern || 'lobar', k = [], lb = [];
    k.push('<rect width="200" height="170" rx="10" class="cx-bg"/>');
    k.push('<path d="M20 160 C18 100 30 40 60 22 C80 12 120 12 140 22 C170 40 182 100 180 160" class="cx-wall"/>');
    k.push('<defs><clipPath id="' + id + 'r"><path d="' + LUNG_R + '"/></clipPath><clipPath id="' + id + 'l"><path d="' + LUNG_L + '"/></clipPath>' +
      '<radialGradient id="' + id + 'g"><stop offset="0" stop-color="#e9ecef" stop-opacity=".95"/><stop offset="1" stop-color="#e9ecef" stop-opacity="0"/></radialGradient></defs>');
    k.push('<path d="' + LUNG_R + '" class="cx-lung"/><path d="' + LUNG_L + '" class="cx-lung"/>');
    // vessels
    [-1, 1].forEach(function (sg) { var hx = 100 + sg * 22; k.push('<path class="cx-ves" style="stroke-width:1.2" d="M' + hx + ' 74 L' + (hx + sg * 16) + ' 46 M' + hx + ' 84 L' + (hx + sg * 22) + ' 120"/>'); });
    // fissures (faint)
    k.push('<path class="pn-fis" d="M30 78H96" clip-path="url(#' + id + 'r)"/>');
    // heart + mediastinum (drawn BEFORE the opacities: a consolidated RML / lingula hides the border = silhouette sign)
    k.push('<path class="cx-med" d="M92 18 L108 18 L110 60 L90 60Z"/>');
    k.push('<path class="cx-heart" d="M90 72 C74 78 66 104 70 138 L136 140 C142 112 134 86 112 72Z"/>');
    k.push('<path class="cx-dia" d="M26 152 C50 138 76 140 96 148 M104 148 C124 140 150 138 174 152"/>');
    if (pat === 'ggo') {   // diffuse, both sides, perihilar haze (e.g. PJP, viral)
      k.push('<g class="pn-ggo"><rect x="0" y="0" width="200" height="170" clip-path="url(#' + id + 'r)"/><rect x="0" y="0" width="200" height="170" clip-path="url(#' + id + 'l)"/></g>');
      k.push('<ellipse cx="70" cy="92" rx="30" ry="40" fill="url(#' + id + 'g)" opacity=".55" clip-path="url(#' + id + 'r)"/><ellipse cx="130" cy="92" rx="30" ry="40" fill="url(#' + id + 'g)" opacity=".55" clip-path="url(#' + id + 'l)"/>');
    }
    lobes.forEach(function (lid) {
      var L = LOBE[lid]; if (!L) return;
      var cp = 'url(#' + id + L.side + ')';
      if (pat === 'patchy') {
        var c = L.c;
        [[0, 0, 13], [-12, 12, 9], [10, -12, 8], [12, 10, 7]].forEach(function (q) { k.push('<circle cx="' + (c[0] + q[0]) + '" cy="' + (c[1] + q[1]) + '" r="' + q[2] + '" fill="url(#' + id + 'g)" clip-path="' + cp + '"/>'); });
      } else {
        k.push('<g clip-path="' + cp + '"><path class="pn-con" d="' + L.d + '"/></g>');
        if (v.bronch) k.push('<path class="cx-ab" d="M' + (L.c[0] + 6) + ' ' + (L.c[1] - 16) + ' L' + L.c[0] + ' ' + L.c[1] + ' L' + (L.c[0] - 8) + ' ' + (L.c[1] + 12) + ' M' + L.c[0] + ' ' + L.c[1] + ' L' + (L.c[0] + 9) + ' ' + (L.c[1] + 10) + '"/>');
        if (pat === 'cavity') k.push('<circle class="pn-cav" cx="' + L.c[0] + '" cy="' + (L.c[1] - 8) + '" r="9"/><path class="pn-cavl" d="M' + (L.c[0] - 8) + ' ' + (L.c[1] - 5) + 'H' + (L.c[0] + 8) + '"/>');
      }
    });
    function tag(x, y, t, a) { lb.push('<text x="' + x + '" y="' + y + '" class="cx-t"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + esc(t) + '</text>'); }
    var lob = pat === 'lobar' || pat === 'cavity';
    if (lob && lobes.indexOf('rml') >= 0) tag(6, 166, 'R heart border lost');
    else if (lob && lobes.indexOf('rll') >= 0) tag(6, 166, 'R diaphragm lost');
    if (lob && lobes.indexOf('lll') >= 0) tag(194, 166, 'L diaphragm lost', 'end');
    if (v.bronch && lobes.length && lob) tag(100, 12, 'Air bronchograms', 'middle');
    if (pat === 'ggo') tag(100, 12, 'Hazy, both sides', 'middle');
    if (pat === 'patchy' && lobes.length) tag(100, 12, lobes.length > 1 ? 'Patchy, several lobes' : 'Patchy', 'middle');
    if (pat === 'cavity') tag(194, 12, 'Cavity', 'end');
    if (!lobes.length && pat !== 'ggo') tag(100, 12, 'Clear lungs', 'middle');
    var tags = '';
    if (o.tags) tags = Object.keys(LOBE).map(function (lid) {
      var L = LOBE[lid], hit = lobes.indexOf(lid) >= 0, on = o.sel === lid;
      return '<g class="pn-tag' + (hit ? ' hit' : '') + (on ? ' on' : '') + '" data-lobe="' + lid + '" tabindex="0" role="button" aria-pressed="' + on + '" aria-label="' + esc(L.name) + (hit ? ' (opacity)' : '') + '">' +
        '<rect x="' + (L.tag[0] - 15) + '" y="' + (L.tag[1] - 9) + '" width="30" height="16" rx="8"/><text x="' + L.tag[0] + '" y="' + (L.tag[1] + 3) + '" text-anchor="middle">' + L.abbr + '</text></g>';
    }).join('');
    var aria = 'Schematic frontal chest X-ray, patient\'s right on the left: ' + (lobes.length ? (pat === 'patchy' ? 'patchy opacities in ' : pat === 'ggo' ? 'diffuse haze; ' : 'consolidation in ') + lobes.map(function (l) { return LOBE[l] ? LOBE[l].name : l; }).join(', ') : pat === 'ggo' ? 'diffuse hazy opacities in both lungs' : 'clear lungs') +
      (v.bronch ? ', air bronchograms' : '') + (pat === 'cavity' ? ', a cavity' : '');
    return '<svg class="cx-svg pn-svg' + (o.tags ? '' : ' cl-svg') + '" viewBox="0 0 200 170" role="' + (o.tags ? 'group' : 'img') + '" aria-label="' + esc(aria) + '">' + k.join('') + lb.join('') +
      '<text class="cx-t pn-side" x="8" y="26">R</text><text class="cx-t pn-side" x="192" y="26" text-anchor="end">L</text>' + tags + '</svg>';
  }
  if (CU && CU.addVis) CU.addVis('pna', function (v) { return pnaSVG(v); });

  /* ------------------------------------------------------------ pna: setting → bugs, drugs, X-ray */
  function Pna(host, data) {
    var P = data.pna, si = 0, bi = -1, risk = {}, sel = null, Lb = Object.assign({ bugs: 'Usual bugs', rx: 'Start empiric', risks: 'Risk factors? Tap to add' }, P.labels || {});
    if (P.start) P.settings.forEach(function (s, i) { if (s.id === P.start) si = i; });
    host.classList.add('pna');
    host.innerHTML = (P.intro ? '<p class="pna-intro">' + P.intro + '</p>' : '') +
      '<div class="card pna-card"><div class="seg seg-sm pna-set" role="group" aria-label="Where it was caught">' + P.settings.map(function (s, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(s.sev) + '"><b>' + esc(s.label) + '</b>' + (s.sub ? '<small>' + esc(s.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div><p class="pna-when" aria-live="polite"></p>' +
      '<div class="pna-grid"><figure class="pna-fig"><div class="pna-x"></div><figcaption class="pna-lobe" aria-live="polite"></figcaption></figure>' +
      '<div class="pna-info"><p class="eyebrow">' + icon('bug') + esc(Lb.bugs) + '</p><div class="pna-bugs" role="group" aria-label="' + esc(Lb.bugs) + '"></div><p class="pna-bug" aria-live="polite"></p>' +
      '<p class="eyebrow">' + icon('syringe') + esc(Lb.rx) + '</p><ul class="pna-rx"></ul>' +
      (P.risks ? '<p class="eyebrow">' + icon('warn') + esc(Lb.risks) + '</p><div class="pna-risks">' + P.risks.map(function (r) {
        return '<button type="button" class="chip-b pna-r" data-id="' + esc(r.id) + '" aria-pressed="false">' + esc(r.label) + '</button>';
      }).join('') + '</div><p class="pna-rtx" aria-live="polite"></p>' : '') + '</div></div></div>' + (P.note ? '<p class="fine">' + P.note + '</p>' : '');
    function paintX() {
      var s = P.settings[si];
      $('.pna-x', host).innerHTML = pnaSVG({ lobes: s.lobes, pattern: s.pattern, bronch: s.bronch }, { tags: true, sel: sel });
      $$('.pn-tag', host).forEach(function (g) { keyTap(g, function () { sel = g.getAttribute('data-lobe'); paintX(); var n = $('.pn-tag[data-lobe="' + sel + '"]', host); if (n) n.focus({ preventScroll: true }); }); });
      var L = sel && P.lobes && P.lobes[sel];
      $('.pna-lobe', host).innerHTML = (s.cxr ? '<span class="pna-cxr">' + icon('xray') + '<span>' + s.cxr + '</span></span>' : '') +
        (L ? '<span class="pna-lt"><b>' + esc(L.label) + ':</b> ' + L.text + '</span>' : '<span class="pna-lt pna-hint">Tap a lobe tag (RUL, RML…) on the X-ray.</span>');
    }
    function paintBug() {
      var s = P.settings[si], b = s.bugs[bi];
      pressed($$('.pna-bugs .chip-b', host), function (x) { return +x.dataset.i === bi; });
      $('.pna-bug', host).innerHTML = b ? '<b>' + esc(b.label) + ':</b> ' + b.text : '<span class="pna-hint">Tap a bug for its clues.</span>';
    }
    function paintRx() {
      var s = P.settings[si], extra = [];
      (P.risks || []).forEach(function (r) { if (risk[r.id] && s.add && s.add[r.id]) extra.push('<li class="pna-add">' + icon('right') + '<span>' + s.add[r.id] + '</span></li>'); });
      $('.pna-rx', host).innerHTML = s.rx.map(function (x) { return '<li>' + icon('check') + '<span>' + x + '</span></li>'; }).join('') + extra.join('');
      pressed($$('.pna-r', host), function (b) { return !!risk[b.dataset.id]; });
      var on = (P.risks || []).filter(function (r) { return risk[r.id]; });
      if ($('.pna-rtx', host)) $('.pna-rtx', host).innerHTML = on.map(function (r) { return '<b>' + esc(r.label) + ':</b> ' + r.text; }).join('<br>');
    }
    function render() {
      var s = P.settings[si];
      pressed($$('.pna-set .seg-b', host), function (b) { return +b.dataset.i === si; });
      $('.pna-card', host).setAttribute('style', sevVars(s.sev));
      $('.pna-when', host).innerHTML = s.when;
      sel = s.lobe || (s.lobes && s.lobes[0]) || null; bi = 0;
      $('.pna-bugs', host).innerHTML = s.bugs.map(function (b, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(b.label) + (b.tag ? ' <small>' + esc(b.tag) + '</small>' : '') + '</button>'; }).join('');
      $$('.pna-bugs .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { bi = +b.dataset.i; paintBug(); }); });
      paintX(); paintBug(); paintRx();
    }
    $$('.pna-set .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { si = +b.dataset.i; render(); }); });
    $$('.pna-r', host).forEach(function (b) { b.addEventListener('click', function () { risk[b.dataset.id] = !risk[b.dataset.id]; paintRx(); }); });
    render();
  }

  /* ------------------------------------------------------------ sorter: sort items into bins */
  function Sorter(host, data) {
    var G = data.sorter, Lb = Object.assign({ next: 'Next', again: 'Play again', done: 'Done', right: 'Right.', wrong: 'Not quite.' }, G.labels || {});
    var order, i, first, tried;
    host.classList.add('srt');
    host.innerHTML = '<div class="card srt-card">' + (G.title ? '<h3 class="srt-h">' + icon('shield') + esc(G.title) + '</h3>' : '') + (G.prompt ? '<p class="srt-p">' + G.prompt + '</p>' : '') +
      '<div class="srt-top"><span class="eyebrow srt-n" aria-live="polite"></span><span class="srt-sc"></span></div><div class="srt-item" aria-live="polite"></div>' +
      '<div class="srt-bins" role="group" aria-label="Bins">' + G.bins.map(function (b) {
        return '<button type="button" class="srt-b" data-id="' + esc(b.id) + '" style="' + sevVars(b.sev || 'info') + '">' + icon(b.icon || 'shield') + '<span><b>' + esc(b.label) + '</b>' + (b.sub ? '<small>' + esc(b.sub) + '</small>' : '') + '</span></button>';
      }).join('') + '</div><div class="srt-fb" aria-live="polite"></div></div>' +
      '<details class="srt-sheet"><summary>' + icon('list') + esc(G.sheet || 'Cheat sheet') + '</summary><div class="srt-tab">' + G.bins.map(function (b) {
        return '<div class="srt-row" style="' + sevVars(b.sev || 'info') + '"><b>' + icon(b.icon || 'shield') + esc(b.label) + '</b><p>' + b.ppe + '</p>' + (b.room ? '<p class="srt-room">' + icon('door') + '<span>' + b.room + '</span></p>' : '') + '</div>';
      }).join('') + '</div></details>';
    var fb = $('.srt-fb', host);
    function ok(it, id) { return [].concat(it.bin).indexOf(id) >= 0; }
    function show() {
      var it = order[i];
      tried = false;
      $('.srt-n', host).textContent = (i + 1) + ' / ' + order.length;
      $('.srt-sc', host).textContent = first + ' right first time';
      $('.srt-item', host).innerHTML = '<b>' + esc(it.label) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '');
      $$('.srt-b', host).forEach(function (b) { b.disabled = false; b.className = 'srt-b'; });
      fb.innerHTML = '';
    }
    function pick(b) {
      var it = order[i], id = b.dataset.id;
      if (ok(it, id)) {
        if (!tried) first += 1;
        b.classList.add('yes');
        $$('.srt-b', host).forEach(function (x) { x.disabled = true; if (ok(it, x.dataset.id)) x.classList.add('yes'); });
        var last = i === order.length - 1;
        fb.innerHTML = '<p class="cs-why cs-good">' + icon('check') + '<span><b>' + esc(Lb.right) + '</b> ' + it.why + '</span></p><button type="button" class="btn srt-next">' + (last ? esc(Lb.done) + icon('check') : esc(Lb.next) + icon('right')) + '</button>';
        $('.srt-sc', host).textContent = first + ' right first time';
        $('.srt-next', host).addEventListener('click', function () { if (last) end(); else { i += 1; show(); var n = $('.srt-b', host); if (n) n.focus({ preventScroll: true }); } });
        $('.srt-next', host).focus({ preventScroll: true });
      } else {
        tried = true; b.disabled = true; b.classList.add('no');
        var B = find(G.bins, id);
        fb.innerHTML = '<p class="cs-why cs-bad">' + icon('x') + '<span><b>' + esc(Lb.wrong) + '</b> Not ' + esc(B ? B.label.toLowerCase() : id) + '. Try again.</span></p>';
        var nx = $$('.srt-b', host).filter(function (x) { return !x.disabled; })[0];
        if (nx) nx.focus({ preventScroll: true });
      }
    }
    function end() {
      $('.srt-item', host).innerHTML = '<b>' + icon('star') + first + ' / ' + order.length + ' right first time</b>';
      $$('.srt-b', host).forEach(function (b) { b.disabled = true; });
      fb.innerHTML = '<button type="button" class="btn btn-ghost srt-again">' + icon('refresh') + esc(Lb.again) + '</button>';
      $('.srt-again', host).addEventListener('click', function () { start(); var n = $('.srt-b', host); if (n) n.focus({ preventScroll: true }); });
      $('.srt-again', host).focus({ preventScroll: true });
    }
    function start() { order = shuffle(G.items); i = 0; first = 0; show(); }
    $$('.srt-b', host).forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
    start();
    host.srtTest = { answer: function () { var it = order[i]; var b = $('.srt-b[data-id="' + [].concat(it.bin)[0] + '"]', host); b.click(); }, count: function () { return order.length; } };
  }

  /* ------------------------------------------------------------ bundle: VAP-prevention lab */
  function bundleSVG(st, B) {
    var a = clamp(st.hob, 0, 60) * Math.PI / 180, hx = 150, hy = 120, len = 120, ex = hx - Math.cos(a) * len, ey = hy - Math.sin(a) * len;
    var k = [], hOk = st.hob >= B.hob.lo && st.hob <= B.hob.hi, c = st.cuff, cOk = c >= B.cuff.lo && c <= B.cuff.hi;
    var px = function (d) { return [ex + Math.cos(a) * d, ey + Math.sin(a) * d]; };
    k.push('<rect x="0" y="0" width="360" height="190" rx="12" class="bd-bg"/>');
    // bed: frame + mattress (legs flat, back raised)
    k.push('<path class="bd-frame" d="M20 150H310M40 150V176M290 150V176"/><circle cx="40" cy="180" r="6" class="bd-wheel"/><circle cx="290" cy="180" r="6" class="bd-wheel"/>');
    k.push('<path class="bd-mat" d="M' + hx + ' ' + (hy + 12) + 'H312V' + (hy + 26) + 'H' + hx + 'Z"/>');
    k.push('<path class="bd-mat" d="M' + hx + ' ' + (hy + 12) + ' L' + (ex - Math.sin(a) * 12).toFixed(1) + ' ' + (ey + Math.cos(a) * 12).toFixed(1) + ' L' + (ex - Math.sin(a) * 26 + 0).toFixed(1) + ' ' + (ey + Math.cos(a) * 26).toFixed(1) + ' L' + hx + ' ' + (hy + 26) + 'Z"/>');
    // patient: legs, torso, head
    k.push('<path class="bd-body" d="M' + hx + ' ' + (hy + 4) + 'H300" style="stroke-width:16"/>');
    var t0 = px(26);
    k.push('<path class="bd-body" d="M' + hx + ' ' + (hy + 4) + 'L' + t0[0].toFixed(1) + ' ' + (t0[1] + 4).toFixed(1) + '" style="stroke-width:24"/>');
    var hd = px(6);
    k.push('<circle class="bd-head" cx="' + hd[0].toFixed(1) + '" cy="' + (hd[1] - 6).toFixed(1) + '" r="15"/>');
    // ETT to the ventilator
    k.push('<path class="bd-ett" d="M' + (hd[0] - 12).toFixed(1) + ' ' + (hd[1] - 6).toFixed(1) + ' C' + (hd[0] - 30).toFixed(1) + ' ' + (hd[1] - 10).toFixed(1) + ' 20 30 14 20"/>');
    k.push('<rect x="2" y="4" width="26" height="18" rx="3" class="bd-vent"/>');
    // angle arc + label
    var r = 44, ax = hx - r * Math.cos(a), ay = hy - r * Math.sin(a);
    k.push('<path class="bd-ref" d="M' + hx + ' ' + hy + 'H' + (hx - 70) + '"/>');
    k.push('<path class="bd-arc ' + (hOk ? 'ok' : 'bad') + '" d="M' + (hx - r) + ' ' + hy + ' A' + r + ' ' + r + ' 0 0 1 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '"/>');
    k.push('<text class="bd-deg ' + (hOk ? 'ok' : 'bad') + '" x="' + (hx - 52) + '" y="' + (hy - 6) + '" text-anchor="end">' + Math.round(st.hob) + '°</text>');
    // picked extras drawn on the patient
    var p = st.picked || {};
    if (p.brush) k.push('<g class="bd-x" transform="translate(' + (hd[0] - 34).toFixed(1) + ' ' + (hd[1] + 12).toFixed(1) + ')"><rect width="22" height="5" rx="2"/><rect x="-6" y="-2" width="8" height="9" rx="2"/></g>');
    if (p.sat) k.push('<text class="bd-tag" x="200" y="88">Sedation off · SBT</text>');
    if (p.mob) k.push('<text class="bd-tag" x="200" y="102">Up in the chair</text>');
    // cuff inset (trachea, cuff, secretions above it)
    var ix = 286, iy = 54, rad = 46, cw = clamp(6 + (c - 10) * 0.55, 4, 22), pool = p.sss ? 0.25 : 1;
    k.push('<circle cx="' + ix + '" cy="' + iy + '" r="' + rad + '" class="bd-ins"/>');
    var cid = uid('bdc');
    k.push('<defs><clipPath id="' + cid + '"><circle cx="' + ix + '" cy="' + iy + '" r="' + rad + '"/></clipPath></defs><g clip-path="url(#' + cid + ')">');
    k.push('<path class="bd-tr" d="M' + (ix - 24) + ' ' + (iy - 60) + 'V' + (iy + 60) + 'M' + (ix + 24) + ' ' + (iy - 60) + 'V' + (iy + 60) + '"/>');
    k.push('<path class="bd-tube" d="M' + (ix - 7) + ' ' + (iy - 60) + 'V' + (iy + 60) + 'M' + (ix + 7) + ' ' + (iy - 60) + 'V' + (iy + 60) + '"/>');
    k.push('<rect class="bd-cuff ' + (cOk ? 'ok' : c < B.cuff.lo ? 'lo' : 'hi') + '" x="' + (ix - 7 - cw) + '" y="' + (iy + 4) + '" width="' + (14 + 2 * cw) + '" height="20" rx="9"/>');
    k.push('<path class="bd-sec" style="opacity:' + pool + '" d="M' + (ix - 24) + ' ' + (iy + 4) + 'H' + (ix - 7) + 'V' + (iy - 6) + 'Q' + (ix - 16) + ' ' + (iy - 10) + ' ' + (ix - 24) + ' ' + (iy - 4) + 'Z M' + (ix + 24) + ' ' + (iy + 4) + 'H' + (ix + 7) + 'V' + (iy - 6) + 'Q' + (ix + 16) + ' ' + (iy - 10) + ' ' + (ix + 24) + ' ' + (iy - 4) + 'Z"/>');
    if (c < B.cuff.lo) k.push('<g class="bd-leak"><circle cx="' + (ix - 20) + '" cy="' + (iy + 32) + '" r="3"/><circle cx="' + (ix + 19) + '" cy="' + (iy + 38) + '" r="2.6"/><circle cx="' + (ix - 18) + '" cy="' + (iy + 42) + '" r="2"/></g>');
    if (p.sss) k.push('<path class="bd-sss" d="M' + (ix - 11) + ' ' + (iy - 60) + 'V' + (iy - 2) + '"/>');
    k.push('</g><text class="bd-il" x="' + ix + '" y="' + (iy + rad + 12) + '" text-anchor="middle">ETT cuff ' + Math.round(c) + ' cmH₂O</text>');
    var lab = 'Ventilated patient, head of bed ' + Math.round(st.hob) + ' degrees (' + (hOk ? 'in target' : 'out of target') + '); cuff ' + Math.round(c) + ' cmH2O (' + (cOk ? 'in target' : c < B.cuff.lo ? 'too low: secretions leak past' : 'too high: tracheal ischemia risk') + ')';
    return '<svg class="bd-svg" viewBox="0 0 360 200" role="img" aria-label="' + esc(lab) + '">' + k.join('') + '</svg>';
  }
  function Bundle(host, data) {
    var B = data.bundle, P = uid('bd'), Lb = Object.assign({ pick: 'Build the bundle: tap what belongs', check: 'Check', reset: 'Start over', risk: 'VAP risk (teaching meter)' }, B.labels || {});
    var need = B.need || B.items.filter(function (x) { return x.ok; }).length, st, checked;
    host.classList.add('bd');
    host.innerHTML = (B.intro ? '<p class="bd-intro">' + B.intro + '</p>' : '') + '<div class="card bd-card"><div class="bd-grid"><div class="bd-left"><figure class="bd-fig"></figure>' +
      '<div class="hc-row"><label for="' + P + 'h"><b>Head of bed</b> <small>degrees</small></label><output for="' + P + 'h" class="bd-hv"></output><input type="range" id="' + P + 'h" class="bd-h" min="0" max="60" step="5"></div>' +
      '<div class="hc-row"><label for="' + P + 'c"><b>Cuff pressure</b> <small>cmH₂O</small></label><output for="' + P + 'c" class="bd-cv"></output><input type="range" id="' + P + 'c" class="bd-c" min="10" max="40" step="1"></div>' +
      '<div class="bd-msg" aria-live="polite"></div>' +
      '<div class="bd-risk"><div class="tt-gh"><span class="eyebrow">' + esc(Lb.risk) + '</span><b class="bd-rv"></b></div><div class="bd-rt" aria-hidden="true"><i></i></div></div></div>' +
      '<div class="bd-right"><p class="eyebrow">' + icon('list') + esc(Lb.pick) + ' <span class="bd-cnt"></span></p><ul class="bd-list">' + B.items.map(function (it) {
        return '<li><button type="button" class="bd-it" data-id="' + esc(it.id) + '" aria-pressed="false">' + icon(it.icon || 'check') + '<span><b>' + esc(it.label) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</span><i class="bd-mark" aria-hidden="true"></i></button><p class="bd-why" hidden></p></li>';
      }).join('') + '</ul><div class="bd-acts"><button type="button" class="btn bd-chk">' + icon('check') + esc(Lb.check) + '</button><button type="button" class="btn btn-ghost bd-rst">' + icon('refresh') + esc(Lb.reset) + '</button></div><p class="bd-res" aria-live="polite"></p></div></div></div>' +
      (B.note ? '<p class="fine">' + B.note + '</p>' : '');
    var H = $('.bd-h', host), C = $('.bd-c', host);
    function picked() { var o = {}; B.items.forEach(function (it) { if (st.on[it.id] && it.show) o[it.show] = true; }); return o; }
    function paint() {
      st.picked = picked();
      $('.bd-fig', host).innerHTML = bundleSVG(st, B);
      H.value = st.hob; C.value = st.cuff;
      $('.bd-hv', host).textContent = st.hob + '°'; $('.bd-cv', host).textContent = st.cuff;
      H.setAttribute('aria-valuetext', st.hob + ' degrees'); C.setAttribute('aria-valuetext', st.cuff + ' centimeters of water');
      var h = st.hob < B.hob.lo ? 'low' : st.hob > B.hob.hi ? 'high' : 'ok', c = st.cuff < B.cuff.lo ? 'low' : st.cuff > B.cuff.hi ? 'high' : 'ok';
      $('.bd-msg', host).innerHTML = '<p style="' + sevVars(h === 'ok' ? 'normal' : 'severe') + '">' + icon(h === 'ok' ? 'check' : 'warn') + '<span>' + B.hob.texts[h] + '</span></p>' +
        '<p style="' + sevVars(c === 'ok' ? 'normal' : 'severe') + '">' + icon(c === 'ok' ? 'check' : 'warn') + '<span>' + B.cuff.texts[c] + '</span></p>';
      var good = 0, bad = 0; B.items.forEach(function (it) { if (st.on[it.id]) { if (it.ok) good += 1; else bad += 1; } });
      var r = clamp(0.2 + (h === 'ok' ? 0 : 0.2) + (c === 'ok' ? 0 : 0.2) + (need - good) * 0.07 + bad * 0.04, 0.05, 1);
      r = Math.round(r * 100) / 100;
      var t = $('.bd-rt', host); t.style.setProperty('--m', r > 0.6 ? '#c92a2a' : r > 0.35 ? '#f08c00' : '#2f9e44'); $('i', t).style.width = (r * 100).toFixed(0) + '%';
      $('.bd-rv', host).textContent = r > 0.6 ? 'High' : r > 0.35 ? 'Moderate' : 'Lower';
      $('.bd-cnt', host).textContent = '(' + (good + bad) + ' picked)';
      $$('.bd-it', host).forEach(function (b) {
        var it = find(B.items, b.dataset.id), on = !!st.on[it.id], li = b.parentNode, why = $('.bd-why', li);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.classList.toggle('yes', checked && it.ok); b.classList.toggle('no', checked && !it.ok && on); b.classList.toggle('miss', checked && it.ok && !on);
        why.hidden = !checked || (!on && !it.ok);
        why.innerHTML = checked ? (it.ok ? (on ? '' : '<b>Missed:</b> ') : '<b>Not in the bundle:</b> ') + it.why : '';
      });
      if (checked) $('.bd-res', host).innerHTML = '<b>' + good + ' / ' + need + '</b> bundle items found' + (bad ? ', <b>' + bad + '</b> myth' + (bad > 1 ? 's' : '') + ' picked' : '') + '.';
      else $('.bd-res', host).innerHTML = '';
    }
    function reset() { st = { hob: B.hob.start, cuff: B.cuff.start, on: {} }; checked = false; paint(); }
    H.addEventListener('input', function () { st.hob = +H.value; paint(); });
    C.addEventListener('input', function () { st.cuff = +C.value; paint(); });
    $$('.bd-it', host).forEach(function (b) { b.addEventListener('click', function () { st.on[b.dataset.id] = !st.on[b.dataset.id]; paint(); }); });
    $('.bd-chk', host).addEventListener('click', function () { checked = true; paint(); });
    $('.bd-rst', host).addEventListener('click', reset);
    reset();
  }

  S.register('pna', Pna, 'pna');
  S.register('sorter', Sorter, 'sorter');
  S.register('bundle', Bundle, 'bundle');
  if (window.PulmUI) window.PulmUI.pnaSVG = pnaSVG;
})();

/* ==========================================================================================================
 * PulmUI part 6 (added for chronic respiratory conditions; generic, backward-compatible). Same loading rules as above.
 * The breath-sound button in `airways` needs assets/pulm/lung-sounds.js (LungSounds) + data.lsAudio; without it the
 * sound row shows its text only.
 * DATA FORMAT  (? = optional)
 *   airways   { intro? (html), note? (html), start? (type id), scale? (litres at full bar width, default 4.6),
 *               types:[{id, label, sub?, sev, what (html: one line), nick? (html: old nickname line),
 *                 pic:{wall (0–1 thickening), mucus (0–1), spasm (0–1 smooth-muscle squeeze), red (0–1 inflammation),
 *                   alv:'normal'|'destroyed', trap? (0–1 air trapping), chest:'normal'|'barrel', label? (airway caption),
 *                   chestCap? ([line 1, line 2?]: replaces the chest caption, e.g. ['Hyperinflated', 'normal between attacks'])},
 *                 spiro:{fvc, fev1 (litres)}, post?:{fvc, fev1} (after a bronchodilator), postText? (html),
 *                 postPic? (pic fields that change after the bronchodilator, e.g. {spasm: 0}),
 *                 sound:{clip?, label, text (html)}, abg:{ph, paco2, hco3, pao2, sev?, text (html)} |
 *                 abgs:[{id, label, ph, paco2, hco3, pao2, sev, text (html)}] (stage chips, e.g. an asthma attack),
 *                 points?:[html]}], labels?:{bd, bdOff, abg, sound, exhale} }
 *               Key picture for obstructive lung disease: type chips → airway cross-section (wall, mucus, smooth muscle),
 *               alveoli (normal grapes vs destroyed, merged sacs with trapped air), chest cross-section (normal vs barrel),
 *               a "breath out" bar (FEV₁ inside FVC, the 0.70 line; a bronchodilator toggle shows reversibility), the
 *               breath-sound recording and a typical ABG (optionally in stages).
 *   peakflow  { intro? (html), note? (html), best (personal best, L/min), start (% of best), min? (default 10),
 *               zones:[{min (% of best, the zone starts here; descending order), label, short? (scale label), sub?, sev, signs:[html],
 *                 do:[html]}], (the slider track runs red → green, low to high)
 *               danger?:{label, items:[{id, label}], title, text (html), do:[html]} }
 *               Peak-flow slider (% of personal best + L/min) → zone card (signs + nursing actions). Danger chips
 *               (e.g. silent chest, drowsy) override the zone: any one on = the life-threatening card.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid;
  var icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function f1(v) { return (Math.round(v * 100) / 100).toFixed(2); }

  /* ------------------------------------------------------------ airway + alveoli + chest picture */
  function airwaySVG(p) {
    p = p || {};
    var id = uid('aw'), k = [], wall = clamp(p.wall || 0, 0, 1), mucus = clamp(p.mucus || 0, 0, 1), sp = clamp(p.spasm || 0, 0, 1), red = clamp(p.red || 0, 0, 1);
    var cx = 70, cy = 78, R = 52, ri = R - 9 - wall * 13 - sp * 10, lumen = Math.max(8, ri - mucus * 6);
    // airway cross-section
    k.push('<text class="aw-t" x="' + cx + '" y="14" text-anchor="middle">Airway (cut across)</text>');
    k.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" class="aw-cart"/>');
    k.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 5) + '" class="aw-wall" style="fill:' + (red > 0.3 ? 'rgb(255,' + Math.round(200 - red * 90) + ',' + Math.round(200 - red * 100) + ')' : '#ffd8cc') + '"/>');
    // smooth muscle ring: thicker + darker when in spasm
    k.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (ri + 4) + '" class="aw-sm" style="stroke-width:' + (3 + sp * 7).toFixed(1) + ';opacity:' + (0.45 + sp * 0.5).toFixed(2) + '"/>');
    k.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + lumen.toFixed(1) + '" class="aw-lumen"/>');
    if (mucus > 0) {
      var n = Math.round(3 + mucus * 5);
      for (var i = 0; i < n; i++) {
        var a = i / n * Math.PI * 2 + 0.4, rr = lumen - 2;
        k.push('<ellipse class="aw-muc" cx="' + (cx + Math.cos(a) * rr).toFixed(1) + '" cy="' + (cy + Math.sin(a) * rr).toFixed(1) + '" rx="' + (4 + mucus * 5).toFixed(1) + '" ry="' + (3 + mucus * 3).toFixed(1) + '"/>');
      }
      if (mucus > 0.6) k.push('<ellipse class="aw-muc" cx="' + (cx + 3) + '" cy="' + (cy - 2) + '" rx="' + (lumen * 0.45).toFixed(1) + '" ry="' + (lumen * 0.3).toFixed(1) + '"/>');
    }
    var lab = p.label ? p.label : sp > 0.4 ? 'Squeezed by muscle' : mucus > 0.5 ? 'Thick wall + mucus' : wall > 0.2 ? 'Thick wall' : 'Wide open';
    k.push('<text class="aw-s" x="' + cx + '" y="146" text-anchor="middle">' + esc(lab) + '</text>');
    // alveoli
    var ax = 210, ay = 74;
    k.push('<text class="aw-t" x="' + ax + '" y="14" text-anchor="middle">Air sacs (alveoli)</text>');
    k.push('<path class="aw-br" d="M' + ax + ' 26 V48"/>');
    if (p.alv === 'destroyed') {
      k.push('<path class="aw-sac big" d="M' + (ax - 52) + ' 80 C' + (ax - 60) + ' 46 ' + (ax - 20) + ' 40 ' + ax + ' 50 C' + (ax + 22) + ' 38 ' + (ax + 62) + ' 50 ' + (ax + 54) + ' 86 C' + (ax + 52) + ' 124 ' + (ax + 10) + ' 132 ' + (ax - 8) + ' 122 C' + (ax - 34) + ' 132 ' + (ax - 58) + ' 116 ' + (ax - 52) + ' 80Z"/>');
      // broken wall remnants
      k.push('<path class="aw-rem" d="M' + (ax - 30) + ' 70 l8 10 M' + (ax + 6) + ' 62 l-4 14 M' + (ax + 28) + ' 92 l-12 4 M' + (ax - 14) + ' 104 l6 8"/>');
      k.push('<text class="aw-trap" x="' + ax + '" y="92" text-anchor="middle">trapped air</text>');
      k.push('<text class="aw-s" x="' + ax + '" y="146" text-anchor="middle">Walls gone, no recoil</text>');
    } else {
      var pts = [[-30, 62], [-10, 56], [12, 56], [32, 64], [-38, 84], [-16, 80], [6, 78], [28, 84], [44, 88], [-28, 106], [-6, 102], [16, 104], [36, 108], [-14, 124], [10, 124]];
      pts.forEach(function (q) { k.push('<circle class="aw-sac" cx="' + (ax + q[0]) + '" cy="' + (q[1] - 4) + '" r="10.5"/>'); });
      k.push('<text class="aw-s" x="' + ax + '" y="146" text-anchor="middle">' + (p.trap ? 'Air trapped behind plugs' : 'Small elastic sacs') + '</text>');
    }
    // chest cross-section
    var bx = 312, by = 78, barrel = p.chest === 'barrel';
    k.push('<text class="aw-t" x="' + bx + '" y="14" text-anchor="middle">Chest</text>');
    k.push('<ellipse class="aw-chest" cx="' + bx + '" cy="' + by + '" rx="' + (barrel ? 26 : 30) + '" ry="' + (barrel ? 26 : 15) + '"/>');
    k.push('<path class="aw-ap" d="M' + bx + ' ' + (by - (barrel ? 26 : 15)) + ' V' + (by + (barrel ? 26 : 15)) + '"/>');
    var cc = p.chestCap && p.chestCap.length ? p.chestCap : [barrel ? 'Barrel' : 'Normal', barrel ? 'AP ≈ side' : 'AP : side 1:2'];
    k.push('<text class="aw-s" x="' + bx + '" y="132" text-anchor="middle">' + esc(cc[0]) + '</text>');
    if (cc[1]) k.push('<text class="aw-s" x="' + bx + '" y="146" text-anchor="middle">' + esc(cc[1]) + '</text>');
    var aria = 'Airway: ' + lab + '. Alveoli: ' + (p.alv === 'destroyed' ? 'destroyed walls, large sacs with trapped air' : 'normal small sacs') + '. Chest: ' + (p.chestCap && p.chestCap.length ? p.chestCap.join(', ') : (barrel ? 'barrel shaped' : 'normal shape')) + '.';
    return '<svg class="aw-svg" viewBox="0 0 350 152" role="img" aria-label="' + esc(aria) + '" data-id="' + id + '">' + k.join('') + '</svg>';
  }

  function abgHTML(g) {
    function cell(l, v, u, bad) { return '<div class="aw-g' + (bad ? ' bad' : '') + '"><small>' + l + '</small><b>' + v + '</b>' + (u ? '<small>' + u + '</small>' : '') + '</div>'; }
    return '<div class="aw-abg">' + cell('pH', g.ph.toFixed(2), '', g.ph < 7.35 || g.ph > 7.45) + cell('PaCO₂', g.paco2, 'mmHg', g.paco2 > 45 || g.paco2 < 35) +
      cell('HCO₃⁻', g.hco3, 'mEq/L', g.hco3 > 26 || g.hco3 < 22) + cell('PaO₂', g.pao2, 'mmHg', g.pao2 < 80) + '</div><p class="aw-abgt" style="' + sevVars(g.sev || 'info') + '">' + g.text + '</p>';
  }

  /* ------------------------------------------------------------ airways: three airways key picture */
  function Airways(host, data) {
    var A = data.airways, ti = 0, bd = false, gi = 0, scale = A.scale || 4.6, owner = null;
    var Lb = Object.assign({ bd: 'Give albuterol', bdOff: 'Before albuterol', abg: 'Typical ABG', sound: 'Listen', exhale: 'Blow out hard: FEV₁ inside FVC' }, A.labels || {});
    if (A.start) A.types.forEach(function (t, i) { if (t.id === A.start) ti = i; });
    var LS = window.LungSounds, canPlay = !!(LS && LS.play && data.lsAudio);
    host.classList.add('aw');
    host.innerHTML = (A.intro ? '<p class="aw-intro">' + A.intro + '</p>' : '') +
      '<div class="card aw-card"><div class="seg seg-sm aw-set" role="group" aria-label="Pick an airway">' + A.types.map(function (t, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(t.sev) + '"><b>' + esc(t.label) + '</b>' + (t.sub ? '<small>' + esc(t.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div><p class="aw-what" aria-live="polite"></p>' +
      '<div class="aw-grid"><figure class="aw-fig"><div class="aw-pic"></div><figcaption class="aw-nick"></figcaption></figure>' +
      '<div class="aw-info">' +
      '<div class="aw-blk"><p class="eyebrow">' + icon('lungs') + esc(Lb.exhale) + '</p><div class="aw-spiro"></div>' +
      '<button type="button" class="chip-b aw-bd" aria-pressed="false">' + icon('lungs') + '<span>' + esc(Lb.bd) + '</span></button><p class="aw-bdt" aria-live="polite"></p></div>' +
      '<div class="aw-blk aw-snd"><p class="eyebrow">' + icon('steth') + esc(Lb.sound) + '</p><div class="aw-sr"></div><p class="ls-cr aw-cr" hidden></p></div>' +
      '<div class="aw-blk"><p class="eyebrow">' + icon('flask') + esc(Lb.abg) + '</p><div class="aw-stg" role="group" aria-label="Stage of the attack"></div><div class="aw-gas" aria-live="polite"></div></div>' +
      '<ul class="aw-pts"></ul></div></div></div>' + (A.note ? '<p class="fine">' + A.note + '</p>' : '');
    if (canPlay) LS.base(data);
    function spiro() {
      var t = A.types[ti], s = bd && t.post ? t.post : t.spiro, r = s.fev1 / s.fvc, obs = r < 0.7;
      var w = clamp(s.fvc / scale, 0.1, 1) * 100, f = clamp(s.fev1 / scale, 0, 1) * 100, m = clamp(0.7 * s.fvc / scale, 0, 1) * 100;
      $('.aw-spiro', host).innerHTML = '<div class="aw-bar" aria-hidden="true"><i class="aw-fvc" style="width:' + w.toFixed(1) + '%"></i><i class="aw-fev" style="width:' + f.toFixed(1) + '%;' + sevVars(obs ? 'severe' : 'normal') + '"></i>' +
        '<i class="aw-70" style="left:' + m.toFixed(1) + '%"><span>0.70</span></i></div>' +
        '<p class="aw-ratio"><span>FEV₁ <b>' + s.fev1.toFixed(1) + ' L</b> · FVC <b>' + s.fvc.toFixed(1) + ' L</b></span><span class="aw-r' + (obs ? ' bad' : '') + '">FEV₁/FVC <b>' + f1(r) + '</b> ' + (obs ? '&lt; 0.70: obstruction' : 'normal') + '</span></p>';
      var b = $('.aw-bd', host);
      b.hidden = !t.post; b.setAttribute('aria-pressed', bd ? 'true' : 'false');
      $('span', b).textContent = bd ? Lb.bdOff : Lb.bd;
      $('.aw-bdt', host).innerHTML = bd && t.postText ? t.postText : '';
    }
    function gas() {
      var t = A.types[ti], g = t.abgs ? t.abgs[gi] : t.abg;
      $('.aw-stg', host).innerHTML = t.abgs ? t.abgs.map(function (x, i) { return '<button type="button" class="chip-b" data-i="' + i + '" aria-pressed="' + (i === gi) + '" style="' + sevVars(x.sev) + '">' + esc(x.label) + '</button>'; }).join('') : '';
      $('.aw-stg', host).hidden = !t.abgs;
      $$('.aw-stg .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { gi = +b.dataset.i; gas(); var n = $('.aw-stg .chip-b[data-i="' + gi + '"]', host); if (n) n.focus({ preventScroll: true }); }); });
      $('.aw-gas', host).innerHTML = abgHTML(g);
    }
    function sound() {
      var t = A.types[ti], s = t.sound || {}, box = $('.aw-sr', host), cr = $('.aw-cr', host);
      if (owner && LS && LS.stop && LS.current && LS.current() && LS.current().owner === owner) LS.stop();
      owner = null;
      box.innerHTML = (s.clip && canPlay ? LS.playBtnHTML(s.label, 'aw-play') : '') + '<p class="aw-st"><b>' + esc(s.label || '') + ':</b> ' + (s.text || '') + '</p>';
      cr.hidden = true; cr.innerHTML = '';
      if (s.clip && canPlay) {
        var btn = $('.aw-play', box);
        owner = LS.makeOwner(btn, null, s.label, cr);
        btn.addEventListener('click', function () { LS.play(owner, s.clip); });
        LS.fillCredit(cr, s.clip);
      }
    }
    function render() {
      var t = A.types[ti];
      pressed($$('.aw-set .seg-b', host), function (b) { return +b.dataset.i === ti; });
      $('.aw-card', host).setAttribute('style', sevVars(t.sev));
      $('.aw-what', host).innerHTML = t.what;
      $('.aw-pic', host).innerHTML = airwaySVG(Object.assign({}, t.pic, bd && t.postPic ? t.postPic : {}));
      $('.aw-nick', host).innerHTML = t.nick || '';
      $('.aw-pts', host).innerHTML = (t.points || []).map(function (x) { return '<li>' + icon('right') + '<span>' + x + '</span></li>'; }).join('');
      spiro(); gas(); sound();
    }
    $$('.aw-set .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { ti = +b.dataset.i; bd = false; gi = 0; render(); }); });
    $('.aw-bd', host).addEventListener('click', function () {
      bd = !bd;
      var t = A.types[ti];
      $('.aw-pic', host).innerHTML = airwaySVG(Object.assign({}, t.pic, bd && t.post && t.postPic ? t.postPic : {}));
      spiro();
    });
    render();
  }

  /* ------------------------------------------------------------ peakflow: % of personal best → zone */
  function PeakFlow(host, data) {
    var P = data.peakflow, v = P.start, on = {}, sid = uid('pf');
    var zones = P.zones.slice().sort(function (a, b) { return b.min - a.min; });
    host.classList.add('pf');
    host.innerHTML = (P.intro ? '<p class="pf-intro">' + P.intro + '</p>' : '') +
      '<div class="card pf-card"><div class="pf-top"><label for="' + sid + '" class="pf-l">Peak flow</label><span class="pf-v" aria-live="polite"></span></div>' +
      '<input type="range" id="' + sid + '" min="' + (P.min || 10) + '" max="100" step="5" value="' + v + '" aria-describedby="' + sid + 'z">' +
      '<div class="pf-scale" aria-hidden="true">' + zones.map(function (z, i) {
        var hi = i ? zones[i - 1].min : 100, lo = z.min;
        return '<i style="flex:' + Math.max(1, hi - Math.max(lo, P.min || 10)) + ';' + sevVars(z.sev) + '"><span>' + esc(z.short || z.label) + '</span></i>';
      }).reverse().join('') + '</div>' +
      (P.danger ? '<p class="eyebrow pf-dl">' + icon('warn') + esc(P.danger.label) + '</p><div class="pf-dg">' + P.danger.items.map(function (d) {
        return '<button type="button" class="chip-b" data-id="' + esc(d.id) + '" aria-pressed="false">' + esc(d.label) + '</button>';
      }).join('') + '</div>' : '') +
      '<div class="pf-zone" id="' + sid + 'z" aria-live="polite"></div></div>' + (P.note ? '<p class="fine">' + P.note + '</p>' : '');
    function zone() { for (var i = 0; i < zones.length; i++) if (v >= zones[i].min) return zones[i]; return zones[zones.length - 1]; }
    function paint() {
      var z = zone(), dg = P.danger && Object.keys(on).some(function (k) { return on[k]; });
      $('.pf-v', host).innerHTML = '<b>' + v + '%</b> of best · ' + Math.round(P.best * v / 100) + ' L/min';
      var card = dg ? { label: P.danger.title, sev: 'critical', signs: P.danger.items.filter(function (d) { return on[d.id]; }).map(function (d) { return d.label; }), do: P.danger.do, text: P.danger.text } : z;
      $('.pf-zone', host).setAttribute('style', sevVars(card.sev));
      $('.pf-zone', host).innerHTML = '<p class="pf-zt">' + icon(dg || card.sev === 'critical' ? 'warn' : card.sev === 'normal' ? 'check' : 'info') + '<b>' + esc(card.label) + '</b>' + (card.sub && !dg ? '<small>' + esc(card.sub) + '</small>' : '') + '</p>' +
        (card.text ? '<p class="pf-tx">' + card.text + '</p>' : '') +
        '<div class="pf-cols"><div><p class="eyebrow">' + icon('eye') + 'You see</p><ul>' + card.signs.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
        '<div><p class="eyebrow">' + icon('check') + 'You do</p><ul>' + card.do.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>';
      pressed($$('.pf-dg .chip-b', host), function (b) { return !!on[b.dataset.id]; });
    }
    $('input', host).addEventListener('input', function (e) { v = +e.target.value; paint(); });
    $$('.pf-dg .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { on[b.dataset.id] = !on[b.dataset.id]; paint(); }); });
    paint();
  }

  S.register('airways', Airways, 'airways');
  S.register('peakflow', PeakFlow, 'peakflow');
  if (window.PulmUI) window.PulmUI.airwaySVG = airwaySVG;
})();

/* ==========================================================================================================
 * PulmUI part 7 (added for pleural space abnormalities; generic, backward-compatible). Same loading rules as above.
 * The breath-sound buttons in `pleura` need assets/pulm/lung-sounds.js (LungSounds) + data.lsAudio; without them the
 * sound row shows its text only (recordings only: no synthetic audio).
 * DATA FORMAT  (? = optional)
 *   pleura    { intro? (html), note? (html), start? (item id), labels?:{anat, xray, supine, supineOff, hint},
 *               rows:[{key, label, icon?}] (finding rows, e.g. sounds, perc, trachea, xray, do),
 *               items:[{id, label, sub?, sev, what (html: one line),
 *                 pic:{air? (0–1 collapse by air), fluid? (0–1 height), kind? ('serous'|'blood'|'pus'|'chyle'), shift? (0–1
 *                   mediastinum pushed away from the sick side), flat? (0–1 flattened diaphragm), wound? (open chest wound),
 *                   loc? (loculated pockets, e.g. empyema)},
 *                 tags?:[[x, y, text, anchor?]] (anatomy callouts, viewBox 320x250), xtags?:[...] (upright X-ray),
 *                 stags?:[...] (supine X-ray), sounds?:[{clip?, label, text (html)}], rows:{<row key>: html}}] }
 *               Key picture: front view of the chest; the sick side is the patient's RIGHT (screen left). Chips pick the
 *               problem; "Anatomy" vs "X-ray" redraws the same chest as a schematic film (air black without lung markings,
 *               fluid white, visceral pleural line); "Supine film" (X-ray only) shows where air and fluid go when the
 *               patient lies flat (deep sulcus sign; diffuse haze without a meniscus). Rows: findings + the nursing action.
 *   lights    { intro? (html), note? (html), uln (serum LDH upper limit of normal, U/L), start? (preset id),
 *               presets:[{id, label, sub?, v:{pp, sp (pleural / serum protein g/dL), pl, sl (pleural / serum LDH U/L),
 *                 ph?, glu? (pleural pH, glucose mg/dL), look? (text)}, cause (html), next? (html)}],
 *               sliders? (true: pleural protein + pleural LDH sliders to play with the numbers) }
 *               Light's criteria (any one = exudate): protein ratio > 0.5, LDH ratio > 0.6, pleural LDH > 2/3 of the ULN.
 *               pH < 7.2 (or glucose < 60 with pus, a positive Gram stain or culture) = complicated: needs a drain.
 *   ctube     { intro? (html), note? (html), start? (scenario id),
 *               parts:[{id ('patient'|'tubing'|'collect'|'seal'|'suction'), label, text (html), check?:[html]}],
 *               suction:{wet (html), dry (html), off (html)},
 *               scenarios:[{id, label, sev, ws:'tidal'|'bubble'|'cough'|'still', ml (collection mL), color?
 *                 ('serous'|'blood'|'pus'), tube?:'ok'|'disc'|'out', title, means (html), do:[html], game? (true: find-the-leak)}],
 *               game?:{intro (html), clamps:[{id, label}] (3, patient → unit), leaks:[{id, label, at (0: patient side of the
 *                 first clamp, 1: between clamps 1 and 2, 2: between clamps 2 and 3, 3: inside the unit, past every clamp (no clamp
 *                 stops it)), why (html)}]} }
 *               Three-chamber chest drainage unit: tap a chamber (or its button) for what it does and what to check;
 *               wet vs dry suction control and suction on / off; scenario chips animate the water seal (tidaling, continuous
 *               bubbling, bubbling with a cough, still), fill the collection chamber and show the meaning + actions.
 *               The air-leak scenario adds a "find the leak" game: clamp one point at a time (briefly, per policy) and
 *               watch whether the bubbling stops, then name the leak.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid;
  var icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return i; return -1; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
  // mirror an absolute path (pairs "x y") left ↔ right across x = 160
  function mirror(d) { return d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, function (m, x, y) { return (320 - +x) + ' ' + y; }); }
  var FLUID = { serous: ['#ffe066', '#f2c200', 'Straw-colored fluid'], blood: ['#e03131', '#a51111', 'Blood'], pus: ['#c0c95a', '#8f9a2c', 'Pus'], chyle: ['#f8f9fa', '#adb5bd', 'Milky chyle'] };

  /* ------------------------------------------------------------ pleura: what is in the pleural space? */
  function pleuraSVG(p, mode, supine, tags) {
    p = p || {};
    var id = uid('ps'), k = [], xr = mode === 'xray';
    var air = clamp(p.air || 0, 0, 1), fl = clamp(p.fluid || 0, 0, 1), sh = clamp(p.shift || 0, 0, 1), flat = clamp(p.flat || 0, 0, 1);
    if (supine) air = 0;
    var dx = Math.round(sh * 18), dome = flat * 20;
    // pleural cavity (patient's right = screen left) and lungs
    var cavR = 'M' + (150 + dx) + ' 40 C110 34 66 52 54 100 C46 140 46 190 52 214 C70 ' + (192 + dome) + ' 120 ' + (182 + dome) + ' ' + (148 + dx) + ' ' + (202 + dome / 4) + ' Z';
    var cavL = mirror('M150 40 C110 34 66 52 54 100 C46 140 46 190 52 214 C70 192 120 182 148 202 Z');
    var lungR = 'M146 44 C110 38 70 56 59 100 C52 140 52 186 57 208 C74 190 120 180 144 198 C147 150 148 92 146 44Z';
    var lungL = mirror(lungR);
    var sy = 1 - (supine ? 0.15 : 0.55) * fl, sx = 1 - 0.15 * fl, ax = 1 - 0.62 * air, ay = 1 - 0.5 * air;
    var lungBottom = 40 + 168 * sy * (air ? (1 - 0.3 * air) : 1);
    var level = Math.max(60, lungBottom + 4);
    k.push('<defs><clipPath id="' + id + 'r"><path d="' + cavR + '"/></clipPath><clipPath id="' + id + 'l"><path d="' + cavL + '"/></clipPath>' +
      '<pattern id="' + id + 'm" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10 L10 0" class="ps-mk"/></pattern></defs>');
    k.push('<rect width="320" height="250" rx="12" class="ps-bg"/>');
    // abdomen below the diaphragm + chest wall + ribs
    k.push('<path class="ps-abd" d="M30 206 C70 186 250 186 290 206 L296 250 L24 250Z"/>');
    k.push('<path class="ps-wall" d="M44 30 C26 80 24 160 30 236 M276 30 C294 80 296 160 290 236"/>');
    for (var r = 0; r < 6; r++) {
      var y = 56 + r * 28;
      k.push('<path class="ps-rib" d="M150 ' + (y - 14) + ' C110 ' + (y - 18) + ' 60 ' + (y - 6) + ' 40 ' + (y + 16) + ' M170 ' + (y - 14) + ' C210 ' + (y - 18) + ' 260 ' + (y - 6) + ' 280 ' + (y + 16) + '"/>');
    }
    // sick side: cavity, then lung (scaled toward the hilum by air, pushed up by fluid), then fluid
    k.push('<path class="ps-cav' + (air ? ' air' : '') + '" d="' + cavR + '"/>');
    var lt = 'translate(120 40) scale(' + sx.toFixed(3) + ' ' + sy.toFixed(3) + ') translate(-120 -40) translate(' + (146 + dx * air) + ' 100) scale(' + ax.toFixed(3) + ' ' + ay.toFixed(3) + ') translate(-146 -100)';
    k.push('<g clip-path="url(#' + id + 'r)"><path class="ps-lung' + (air ? ' edge' : '') + '" transform="' + lt + '" d="' + lungR + '"/>' +
      '<path class="ps-ves" transform="' + lt + '" d="M130 104 L100 70 M130 104 L84 110 M130 104 L96 150 M112 86 L92 62 M108 128 L78 150"/>');
    if (air && !supine) k.push('<text class="ps-air" x="' + (air > 0.6 ? 80 : 66) + '" y="' + (air > 0.6 ? 170 : 66) + '">' + (xr ? '' : 'air') + '</text>');
    if (fl) {
      var c = FLUID[p.kind || 'serous'];
      if (supine) k.push('<path class="ps-haze" style="opacity:' + (0.3 + fl * 0.45).toFixed(2) + (xr ? '' : ';fill:' + c[0]) + '" d="' + cavR + '"/>');
      else {
        var top = level - 16;
        k.push('<path class="ps-fl" style="' + (xr ? '' : 'fill:' + c[0] + ';stroke:' + c[1]) + '" d="M30 ' + top.toFixed(1) + ' C46 ' + (level + 4).toFixed(1) + ' 100 ' + (level + 10).toFixed(1) + ' 160 ' + (level + 12).toFixed(1) + ' L170 250 L30 250Z"/>');
      }
    }
    if (p.loc) k.push('<g class="ps-loc"' + (xr ? '' : ' style="fill:' + FLUID.pus[0] + ';stroke:' + FLUID.pus[1] + '"') + '><ellipse cx="58" cy="126" rx="12" ry="30" transform="rotate(8 58 126)"/><ellipse cx="74" cy="182" rx="22" ry="13"/></g>');
    k.push('</g>');
    // healthy side
    k.push('<path class="ps-cav" d="' + cavL + '"/><g clip-path="url(#' + id + 'l)"><path class="ps-lung" transform="translate(266 110) scale(' + (1 - sh * 0.1).toFixed(3) + ' 1) translate(-266 -110)" d="' + lungL + '"/>' +
      '<path class="ps-ves" d="' + mirror('M130 104 L100 70 M130 104 L84 110 M130 104 L96 150 M112 86 L92 62 M108 128 L78 150') + '"/></g>');
    // supine pneumothorax: deep sulcus sign
    if (supine && p.air) k.push('<path class="ps-sulc" d="M46 186 C42 214 42 236 48 248 C56 230 66 214 82 204 C66 204 54 198 46 186Z"/>');
    // diaphragm lines
    k.push('<path class="ps-dia" d="M52 214 C70 ' + (192 + dome) + ' 120 ' + (182 + dome) + ' ' + (148 + dx) + ' ' + (202 + dome / 4) + ' M' + (172 + dx) + ' 204 C200 184 250 192 268 214"/>');
    // mediastinum + heart + trachea (shifted away from the sick side)
    k.push('<g class="ps-med" transform="translate(' + dx + ' 0)"><path class="ps-mdb" d="M148 30 L172 30 L176 120 L146 120Z"/>' +
      '<path class="ps-heart" d="M150 128 C132 136 128 170 140 200 L214 204 C230 176 218 138 186 128Z"/>' +
      '<path class="ps-tr" d="M155 4 L165 4 L165 78 L184 102 L178 106 L160 86 L142 106 L136 102 L155 78Z"/></g>');
    if (p.wound) k.push('<g class="ps-wound"><ellipse cx="36" cy="150" rx="5" ry="9"/><path class="ps-wa" d="M4 140 L28 146 M22 140 l6 6 -7 4 M28 160 L4 166 M10 160 l-6 6 7 3"/></g>');
    // callouts
    (tags || []).forEach(function (q) { k.push('<text class="ps-t" x="' + q[0] + '" y="' + q[1] + '"' + (q[3] ? ' text-anchor="' + q[3] + '"' : '') + '>' + esc(q[2]) + '</text>'); });
    k.push('<text class="ps-side" x="12" y="244">R</text><text class="ps-side" x="308" y="244" text-anchor="end">L</text>');
    return k.join('');
  }
  function Pleura(host, data) {
    var P = data.pleura, ti = 0, mode = 'anat', sup = false, owners = [];
    var Lb = Object.assign({ anat: 'Anatomy', xray: 'Chest X-ray', supine: 'Supine film', supineOff: 'Upright film', hint: 'The sick side is the patient’s right (left of the screen).' }, P.labels || {});
    var LS = window.LungSounds, canPlay = !!(LS && LS.play && data.lsAudio);
    if (P.start && find(P.items, P.start) >= 0) ti = find(P.items, P.start);
    host.classList.add('ps');
    host.innerHTML = (P.intro ? '<p class="ps-intro">' + P.intro + '</p>' : '') +
      '<div class="card ps-card"><div class="ps-set" role="group" aria-label="What is in the pleural space?">' + P.items.map(function (t, i) {
        return '<button type="button" class="ps-b" data-i="' + i + '" style="' + sevVars(t.sev) + '"><b>' + esc(t.label) + '</b>' + (t.sub ? '<small>' + esc(t.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div><p class="ps-what" aria-live="polite"></p>' +
      '<div class="ps-grid"><figure class="ps-fig"><div class="ps-mode" role="group" aria-label="View">' +
      '<button type="button" class="chip-b chip-sm" data-m="anat">' + icon('lungs') + esc(Lb.anat) + '</button><button type="button" class="chip-b chip-sm" data-m="xray">' + icon('xray') + esc(Lb.xray) + '</button>' +
      '<button type="button" class="chip-b chip-sm ps-sup" aria-pressed="false" hidden>' + icon('bed') + '<span>' + esc(Lb.supine) + '</span></button></div>' +
      '<svg class="ps-svg" viewBox="0 0 320 250" role="img"></svg><figcaption class="fine">' + esc(Lb.hint) + '</figcaption></figure>' +
      '<div class="ps-info"><dl class="ps-rows"></dl><div class="ps-snd"></div></div></div></div>' + (P.note ? '<p class="fine">' + P.note + '</p>' : '');
    if (canPlay) LS.base(data);
    function stopMine() { if (LS && LS.current && LS.current() && owners.indexOf(LS.current().owner) >= 0) LS.stop(); owners = []; }
    function draw() {
      var t = P.items[ti], xr = mode === 'xray', s = xr && sup, svg = $('.ps-svg', host);
      svg.setAttribute('class', 'ps-svg' + (xr ? ' ps-xr' : ''));
      svg.innerHTML = pleuraSVG(t.pic, mode, s, xr ? (s ? t.stags || t.xtags : t.xtags) : t.tags);
      svg.setAttribute('aria-label', (xr ? (s ? 'Schematic supine chest X-ray: ' : 'Schematic upright chest X-ray: ') : 'Front view of the chest: ') + t.label + '. ' +
        ((xr ? (s ? t.stags || t.xtags : t.xtags) : t.tags) || []).map(function (q) { return q[2]; }).join(', '));
      pressed($$('.ps-mode [data-m]', host), function (b) { return b.dataset.m === mode; });
      var sb = $('.ps-sup', host); sb.hidden = !xr; sb.setAttribute('aria-pressed', sup ? 'true' : 'false'); $('span', sb).textContent = sup ? Lb.supineOff : Lb.supine;
    }
    function render() {
      var t = P.items[ti];
      pressed($$('.ps-b', host), function (b) { return +b.dataset.i === ti; });
      $('.ps-card', host).setAttribute('style', sevVars(t.sev));
      $('.ps-what', host).innerHTML = t.what;
      $('.ps-rows', host).innerHTML = P.rows.map(function (r) {
        return t.rows[r.key] ? '<div class="ps-r' + (r.key === 'do' ? ' ps-do' : '') + '"><dt>' + icon(r.icon || 'right') + esc(r.label) + '</dt><dd>' + t.rows[r.key] + '</dd></div>' : '';
      }).join('');
      stopMine();
      var box = $('.ps-snd', host);
      box.innerHTML = (t.sounds || []).map(function (s, n) {
        return '<div class="ps-sr">' + (s.clip && canPlay ? LS.playBtnHTML(s.label, 'ps-play') : '') + '<p><b>' + esc(s.label) + ':</b> ' + s.text + '</p></div><p class="ls-cr ps-cr" data-n="' + n + '" hidden></p>';
      }).join('');
      (t.sounds || []).forEach(function (s, n) {
        if (!s.clip || !canPlay) return;
        var btn = $$('.ps-sr', box)[n].querySelector('.ps-play'), cr = $('.ps-cr[data-n="' + n + '"]', box), o = LS.makeOwner(btn, null, s.label, cr);
        owners.push(o);
        btn.addEventListener('click', function () { LS.play(o, s.clip); });
        LS.fillCredit(cr, s.clip);
      });
      draw();
    }
    $$('.ps-b', host).forEach(function (b) { b.addEventListener('click', function () { ti = +b.dataset.i; render(); }); });
    $$('.ps-mode [data-m]', host).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; if (mode !== 'xray') sup = false; draw(); }); });
    $('.ps-sup', host).addEventListener('click', function () { sup = !sup; draw(); });
    render();
  }

  /* ------------------------------------------------------------ lights: transudate or exudate? */
  function Lights(host, data) {
    var L = data.lights, pi = 0, v, P = uid('lc'), uln = L.uln || 250;
    if (L.start && find(L.presets, L.start) >= 0) pi = find(L.presets, L.start);
    host.classList.add('lc');
    host.innerHTML = (L.intro ? '<p class="lc-intro">' + L.intro + '</p>' : '') +
      '<div class="card lc-card"><div class="lc-set" role="group" aria-label="Pick a patient">' + L.presets.map(function (p, i) {
        return '<button type="button" class="chip-b chip-sm" data-i="' + i + '" aria-pressed="false">' + esc(p.label) + (p.sub ? ' <small>' + esc(p.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="lc-grid"><div><ul class="lc-crit" aria-live="polite"></ul>' +
      (L.sliders ? '<div class="lc-sl"><label for="' + P + 'p">Pleural protein <output class="lc-pv"></output></label><input type="range" id="' + P + 'p" min="0.5" max="6" step="0.1">' +
        '<label for="' + P + 'l">Pleural LDH <output class="lc-lv"></output></label><input type="range" id="' + P + 'l" min="40" max="2000" step="10"></div>' : '') +
      '</div><div class="lc-out" aria-live="polite"></div></div></div>' + (L.note ? '<p class="fine">' + L.note + '</p>' : '');
    function bar(val, cut, max, lab, num, unitTxt) {
      var on = val > cut, w = clamp(val / max, 0, 1) * 100, c = clamp(cut / max, 0, 1) * 100;
      return '<li class="lc-c' + (on ? ' on' : '') + '"><div class="lc-ch"><span>' + lab + '</span><b>' + num + ' ' + (on ? '&gt;' : '≤') + ' ' + unitTxt + '</b></div>' +
        '<div class="lc-bar" aria-hidden="true"><i style="width:' + w.toFixed(1) + '%"></i><span style="left:' + c.toFixed(1) + '%"></span></div>' +
        '<p class="lc-yn">' + (on ? icon('check') + 'Exudate criterion met' : icon('x') + 'Not met') + '</p></li>';
    }
    function paint() {
      var p = L.presets[pi], pr = v.pp / v.sp, lr = v.pl / v.sl, cut = Math.round(uln * 2 / 3), ex = pr > 0.5 || lr > 0.6 || v.pl > uln * 2 / 3;
      pressed($$('.lc-set .chip-b', host), function (b) { return +b.dataset.i === pi; });
      $('.lc-crit', host).innerHTML =
        bar(pr, 0.5, 1, 'Protein: pleural ÷ serum', v.pp.toFixed(1) + ' ÷ ' + v.sp.toFixed(1) + ' = ' + f2(pr), '0.5') +
        bar(lr, 0.6, 1.5, 'LDH: pleural ÷ serum', Math.round(v.pl) + ' ÷ ' + v.sl + ' = ' + f2(lr), '0.6') +
        bar(v.pl, cut, Math.max(uln * 2, v.pl), 'Pleural LDH vs ⅔ of the upper normal limit', Math.round(v.pl) + ' U/L', cut + ' U/L');
      if (L.sliders) {
        $('#' + P + 'p').value = v.pp; $('#' + P + 'l').value = v.pl;
        $('.lc-pv', host).textContent = v.pp.toFixed(1) + ' g/dL'; $('.lc-lv', host).textContent = Math.round(v.pl) + ' U/L';
      }
      var inf = v.ph != null ? '<div class="lc-ph"><span class="lc-k' + (v.ph <= 7.2 ? ' bad' : '') + '"><small>pH</small><b>' + v.ph.toFixed(2) + '</b></span>' +
        (v.glu != null ? '<span class="lc-k' + (v.glu <= 72 ? ' bad' : '') + '"><small>Glucose</small><b>' + v.glu + '</b></span>' : '') +
        (v.look ? '<span class="lc-k"><small>Looks</small><b>' + esc(v.look) + '</b></span>' : '') + '</div>' : '';
      $('.lc-out', host).setAttribute('style', sevVars(ex ? 'severe' : 'info'));
      $('.lc-out', host).innerHTML = '<p class="lc-v">' + icon(ex ? 'flame' : 'drop') + '<b>' + (ex ? 'Exudate' : 'Transudate') + '</b><small>' + (ex ? 'any one criterion: leaky, inflamed pleura' : 'none met: pressure or low protein, pleura healthy') + '</small></p>' +
        inf + '<p class="lc-cause">' + p.cause + '</p>' + (p.next ? '<p class="lc-next">' + icon('right') + '<span>' + p.next + '</span></p>' : '');
    }
    function pick(i) { pi = i; v = Object.assign({}, L.presets[i].v); paint(); }
    $$('.lc-set .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.i); }); });
    if (L.sliders) {
      $('#' + P + 'p').addEventListener('input', function (e) { v.pp = +e.target.value; paint(); });
      $('#' + P + 'l').addEventListener('input', function (e) { v.pl = +e.target.value; paint(); });
    }
    pick(pi);
  }

  /* ------------------------------------------------------------ ctube: three-chamber chest drainage unit */
  var CT_COL = { serous: '#f4a3a3', blood: '#b91c1c', pus: '#c0c95a' };
  function ctubeSVG(st, sc, P) {
    var k = [], wet = st.wet, on = st.suction, tube = sc.tube || 'ok', ws = sc.ws, ml = sc.ml || 0, col = CT_COL[sc.color || 'serous'];
    k.push('<defs><clipPath id="' + P + 'w"><rect x="222" y="112" width="60" height="132" rx="6"/></clipPath><clipPath id="' + P + 's"><rect x="152" y="112" width="62" height="132" rx="6"/></clipPath></defs>');
    k.push('<rect width="400" height="272" rx="12" class="ct-bg"/>');
    // patient (side-lying torso, top left) + the tube in the 4th–5th ICS, midaxillary line
    k.push('<g class="ct-pt" data-part="patient"><path class="ct-torso" d="M8 24 C40 8 96 8 118 24 L122 128 C90 140 40 140 6 128Z"/>' +
      '<path class="ct-lungp" d="M30 34 C52 22 90 24 100 40 L104 112 C80 120 50 120 28 112Z"/>' +
      '<path class="ct-ribs" d="M20 54 C50 46 90 46 112 54 M20 74 C50 66 90 66 112 74 M20 94 C50 86 90 86 112 94"/>' +
      '<path class="ct-tri" d="M58 60 L104 60 L96 112 Z"/><text class="ct-tt" x="62" y="132">Patient</text></g>');
    var tubeD = 'M88 84 C110 84 116 48 150 48 L372 48 C384 48 386 58 386 70 L386 104';
    if (tube === 'out') {
      k.push('<circle class="ct-site" cx="90" cy="84" r="5"/><path class="ct-tube" data-part="tubing" d="M130 100 C140 70 150 48 180 48 L372 48 C384 48 386 58 386 70 L386 104"/><text class="ct-alarm" x="126" y="118">tube out</text>');
    } else if (tube === 'disc') {
      k.push('<path class="ct-tube" data-part="tubing" d="M88 84 C110 84 116 48 150 48 L226 48"/><path class="ct-tube" d="M252 58 L262 48 L372 48 C384 48 386 58 386 70 L386 104"/><text class="ct-alarm" x="238" y="40" text-anchor="middle">disconnected</text>');
    } else {
      k.push('<path class="ct-tube" data-part="tubing" d="' + tubeD + '"/><rect class="ct-conn" x="232" y="42" width="14" height="12" rx="3"/>');
      k.push('<path class="ct-tubein" d="M88 84 L72 84"/>');
    }
    if (sc.game) (st.clamps || []).forEach(function (c, i) {
      var pos = [[124, 58], [262, 48], [386, 86]][i];
      k.push('<g class="ct-clamp' + (c ? ' on' : '') + '"><rect x="' + (pos[0] - 8) + '" y="' + (pos[1] - 9) + '" width="16" height="18" rx="4"/><text x="' + pos[0] + '" y="' + (pos[1] + 4) + '" text-anchor="middle">' + 'ABC'[i] + '</text></g>');
    });
    // the unit, sitting below the chest
    k.push('<rect class="ct-unit" x="146" y="104" width="248" height="146" rx="10"/>');
    // suction control chamber
    k.push('<g class="ct-ch" data-part="suction"><rect class="ct-cham" x="152" y="112" width="62" height="132" rx="6"/>');
    if (wet) {
      var lvl = 150;
      k.push('<g clip-path="url(#' + P + 's)"><rect class="ct-water" x="152" y="' + lvl + '" width="62" height="132"/></g><path class="ct-mark" d="M152 ' + lvl + ' h10"/><text class="ct-tt" x="166" y="' + (lvl - 4) + '">−20 cm</text>');
      if (on) for (var b = 0; b < 5; b++) k.push('<circle class="ct-bub slow" cx="' + (172 + (b % 3) * 10) + '" cy="236" r="3" style="animation-delay:' + (-b * 0.5) + 's"/>');
    } else {
      k.push('<circle class="ct-dial" cx="183" cy="150" r="17"/><path class="ct-needle" d="M183 150 L' + (on ? '171 138' : '183 134') + '"/><text class="ct-tt" x="183" y="182" text-anchor="middle">−20</text>' +
        '<rect class="ct-float' + (on ? ' on' : '') + '" x="168" y="198" width="30" height="30" rx="5"/><text class="ct-tt" x="183" y="240" text-anchor="middle">' + (on ? 'indicator ✓' : 'no suction') + '</text>');
    }
    k.push('<text class="ct-cl" x="183" y="124" text-anchor="middle">Suction</text></g>');
    // water seal chamber (2 cm water; narrow arm shows tidaling; bubbles = air leaving the chest)
    k.push('<g class="ct-ch" data-part="seal"><rect class="ct-cham" x="222" y="112" width="60" height="132" rx="6"/>' +
      '<g clip-path="url(#' + P + 'w)"><rect class="ct-water" x="222" y="214" width="60" height="40"/></g>' +
      '<rect class="ct-arm" x="232" y="140" width="12" height="100" rx="5"/><g class="ct-tide' + (ws === 'tidal' || ws === 'cough' ? ' go' : '') + '"><rect class="ct-water" x="233" y="196" width="10" height="44" rx="4"/></g>' +
      '<text class="ct-tt" x="252" y="210">2 cm</text><text class="ct-cl" x="252" y="124" text-anchor="middle">Water seal</text>');
    if (ws === 'bubble' || ws === 'cough') for (var j = 0; j < (ws === 'bubble' ? 7 : 3); j++) k.push('<circle class="ct-bub' + (ws === 'cough' ? ' burst' : '') + '" cx="' + (256 + (j % 3) * 8) + '" cy="238" r="3.2" style="animation-delay:' + (-j * 0.28) + 's"/>');
    k.push('</g>');
    // collection chamber: three columns filling in order
    k.push('<g class="ct-ch" data-part="collect"><rect class="ct-cham" x="290" y="112" width="98" height="132" rx="6"/><text class="ct-cl" x="339" y="124" text-anchor="middle">Collection</text>');
    var caps = [200, 800, 1000], rest = ml;
    for (var c2 = 0; c2 < 3; c2++) {
      var x = 294 + c2 * 31, part = clamp(rest / caps[c2], 0, 1); rest = Math.max(0, rest - caps[c2]);
      k.push('<rect class="ct-colm" x="' + x + '" y="132" width="28" height="108" rx="3"/>');
      if (part > 0) k.push('<rect x="' + (x + 1) + '" y="' + (239 - part * 106).toFixed(1) + '" width="26" height="' + (part * 106).toFixed(1) + '" rx="2" style="fill:' + col + '"/>');
      for (var t = 1; t < 5; t++) k.push('<path class="ct-grad" d="M' + x + ' ' + (240 - t * 21.6).toFixed(1) + ' h6"/>');
    }
    k.push('<text class="ct-ml" x="339" y="265" text-anchor="middle">' + ml + ' mL</text></g>');
    k.push('<text class="ct-tt" x="6" y="158">unit below chest level</text>');
    if (on) k.push('<path class="ct-stube" d="M150 226 H104"/><text class="ct-tt" x="100" y="230" text-anchor="end">to suction</text>');
    return k.join('');
  }
  function Ctube(host, data) {
    var C = data.ctube, si = 0, P = uid('ct'), st = { wet: true, suction: true, clamps: [false, false, false], leak: (C.game && C.game.start) || 0, found: false, part: null };
    if (C.start && find(C.scenarios, C.start) >= 0) si = find(C.scenarios, C.start);
    var G = C.game;
    host.classList.add('ct');
    host.innerHTML = (C.intro ? '<p class="ct-intro">' + C.intro + '</p>' : '') +
      '<div class="card ct-card"><div class="ct-set" role="group" aria-label="What do you see?">' + C.scenarios.map(function (s, i) {
        return '<button type="button" class="chip-b chip-sm" data-i="' + i + '" aria-pressed="false" style="' + sevVars(s.sev) + '"><i class="ct-dot" aria-hidden="true"></i>' + esc(s.label) + '</button>';
      }).join('') + '</div>' +
      '<div class="ct-grid"><figure class="ct-fig"><svg class="ct-svg" viewBox="0 0 400 272" role="img"></svg>' +
      '<div class="ct-parts" role="group" aria-label="Tap a part">' + C.parts.map(function (p) { return '<button type="button" class="chip-b chip-sm" data-p="' + esc(p.id) + '" aria-pressed="false">' + esc(p.label) + '</button>'; }).join('') + '</div>' +
      '<div class="ct-tog"><button type="button" class="chip-b chip-sm ct-wet" aria-pressed="true">Wet suction</button><button type="button" class="chip-b chip-sm ct-dry" aria-pressed="false">Dry suction</button>' +
      '<button type="button" class="chip-b chip-sm ct-on" aria-pressed="true">Suction on</button></div></figure>' +
      '<div class="ct-side"><div class="ct-part" aria-live="polite" hidden></div><div class="ct-sc" aria-live="polite"></div><div class="ct-game" hidden></div></div></div></div>' +
      (C.note ? '<p class="fine">' + C.note + '</p>' : '');
    var svg = $('.ct-svg', host);
    function sc() { return C.scenarios[si]; }
    function draw() {
      var s = sc();
      svg.innerHTML = ctubeSVG(st, Object.assign({}, s, s.game && leakStops() ? { ws: 'still' } : {}), P);
      svg.setAttribute('aria-label', 'Chest drainage unit: ' + s.label + '. ' + (s.ws === 'tidal' ? 'Water in the water seal rises and falls with breathing.' : s.ws === 'bubble' ? (s.game && leakStops() ? 'Bubbling has stopped while clamped.' : 'Continuous bubbling in the water seal.') : s.ws === 'cough' ? 'Bubbles with coughing or breathing out only.' : 'Water seal still: no tidaling.') +
        ' Collection ' + (s.ml || 0) + ' mL. Suction control ' + (st.wet ? 'wet' : 'dry') + ', suction ' + (st.suction ? 'on' : 'off') + '.');
      $$('.ct-ch', svg).forEach(function (g) { g.classList.toggle('sel', g.dataset.part === st.part); });
      $$('[data-part]', svg).forEach(function (g) { g.addEventListener('click', function () { part(g.dataset.part); }); });
    }
    function leakStops() { if (!sc().game) return false; for (var i = 0; i < 3; i++) if (st.clamps[i] && G.leaks[st.leak].at <= i) return true; return false; }
    function part(id) {
      st.part = st.part === id ? null : id;
      var p = null; C.parts.forEach(function (x) { if (x.id === st.part) p = x; });
      pressed($$('.ct-parts .chip-b', host), function (b) { return b.dataset.p === st.part; });
      var box = $('.ct-part', host);
      box.hidden = !p;
      box.innerHTML = p ? '<p class="ct-ph">' + icon('search') + '<b>' + esc(p.label) + '</b></p><p>' + p.text + '</p>' + (p.check ? '<ul class="ticks">' + p.check.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
        (p.id === 'suction' && C.suction ? '<p class="ct-sx">' + (!st.suction ? C.suction.off : st.wet ? C.suction.wet : C.suction.dry) + '</p>' : '') : '';
      draw();
    }
    // the wet / dry / off explanation lives in the Suction control part: a toggle opens it (or refreshes it)
    function suctionText() { if (C.suction && C.parts.some(function (x) { return x.id === 'suction'; })) { st.part = null; part('suction'); } else draw(); }
    // small copy of the water seal next to the result line, so the bubbling (or its stop) is seen on a phone too
    function sealMini(bub) {
      var b = '';
      if (bub) for (var j = 0; j < 4; j++) b += '<circle class="ct-bub" cx="' + (12 + (j % 2) * 8) + '" cy="40" r="2.6" style="animation-delay:' + (-j * 0.28) + 's"/>';
      return '<svg class="ct-mini" viewBox="0 0 32 48" aria-hidden="true"><rect class="ct-cham" x="2" y="2" width="28" height="44" rx="4"/><rect class="ct-water" x="3" y="30" width="26" height="15" rx="2"/>' + b + '</svg>';
    }
    function game() {
      var box = $('.ct-game', host), s = sc();
      box.hidden = !s.game || !G;
      if (box.hidden) return;
      var stop = leakStops();
      box.innerHTML = '<p class="ct-gh">' + icon('search') + '<b>Find the leak</b></p><p class="ct-gi">' + G.intro + '</p>' +
        '<div class="ct-cl3" role="group" aria-label="Clamp briefly">' + G.clamps.map(function (c, i) {
          return '<button type="button" class="chip-b chip-sm" data-c="' + i + '" aria-pressed="' + st.clamps[i] + '">' + icon('block') + esc('ABC'[i] + ': ' + c.label) + '</button>';
        }).join('') + '</div>' +
        '<p class="ct-res" style="' + sevVars(stop ? 'normal' : st.clamps.some(Boolean) ? 'severe' : 'info') + '">' + sealMini(!stop) + '<span>' + (st.clamps.some(Boolean) ? (stop ? 'Bubbling <b>stops</b> with this clamp on.' : 'Still bubbling with this clamp on.') : 'No clamp on: continuous bubbling.') + '</span></p>' +
        '<p class="eyebrow">Where is the leak?</p><div class="ct-ans" role="group" aria-label="Where is the leak?">' + G.leaks.map(function (l, i) {
          return '<button type="button" class="chip-b chip-sm" data-a="' + i + '">' + esc(l.label) + '</button>';
        }).join('') + '</div><div class="ct-why" aria-live="polite"></div><button type="button" class="btn btn-ghost btn-sm ct-new">' + icon('refresh') + 'New leak</button>';
      $$('[data-c]', box).forEach(function (b) {
        b.addEventListener('click', function () { var i = +b.dataset.c, was = st.clamps[i]; st.clamps = [false, false, false]; st.clamps[i] = !was; draw(); game(); var n = $('[data-c="' + i + '"]', host); if (n) n.focus({ preventScroll: true }); });
      });
      $$('[data-a]', box).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.dataset.a, ok = i === st.leak, why = $('.ct-why', box);
          b.classList.add(ok ? 'ok' : 'no');
          why.setAttribute('style', sevVars(ok ? 'normal' : 'severe'));
          why.innerHTML = ok ? '<p>' + icon('check') + '<span><b>Right.</b> ' + G.leaks[i].why + '</span></p>' : '<p>' + icon('x') + '<span><b>Not this one.</b> Clamp A, then B, then C (one at a time): where the bubbling stops tells you.</span></p>';
        });
      });
      $('.ct-new', box).addEventListener('click', function () { var o = st.leak; while (st.leak === o) st.leak = Math.floor(Math.random() * G.leaks.length); st.clamps = [false, false, false]; draw(); game(); $('.ct-new', host).focus({ preventScroll: true }); });
    }
    function render() {
      var s = sc();
      pressed($$('.ct-set .chip-b', host), function (b) { return +b.dataset.i === si; });
      $('.ct-card', host).setAttribute('style', sevVars(s.sev));
      $('.ct-sc', host).setAttribute('style', sevVars(s.sev));
      $('.ct-sc', host).innerHTML = '<p class="ct-st">' + icon(s.sev === 'normal' ? 'check' : 'warn') + '<b>' + esc(s.title) + '</b></p><p>' + s.means + '</p>' +
        '<p class="eyebrow">' + icon('check') + 'Do</p><ul class="ticks">' + s.do.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      st.clamps = [false, false, false];
      draw(); game();
    }
    $$('.ct-set .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { si = +b.dataset.i; render(); }); });
    $$('.ct-parts .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { part(b.dataset.p); }); });
    $('.ct-wet', host).addEventListener('click', function () { st.wet = true; pressed([this], function () { return true; }); pressed([$('.ct-dry', host)], function () { return false; }); suctionText(); });
    $('.ct-dry', host).addEventListener('click', function () { st.wet = false; pressed([this], function () { return true; }); pressed([$('.ct-wet', host)], function () { return false; }); suctionText(); });
    $('.ct-on', host).addEventListener('click', function () { st.suction = !st.suction; this.setAttribute('aria-pressed', st.suction ? 'true' : 'false'); this.textContent = st.suction ? 'Suction on' : 'Suction off (water seal)'; suctionText(); });
    render();
  }

  S.register('pleura', Pleura, 'pleura');
  S.register('lights', Lights, 'lights');
  S.register('ctube', Ctube, 'ctube');
  if (window.PulmUI) { window.PulmUI.pleuraSVG = pleuraSVG; window.PulmUI.ctubeSVG = ctubeSVG; }
})();

/* ==========================================================================================================
 * PulmUI part 8 (added for status asthmaticus; generic, backward-compatible). Same loading rules as above.
 * The breath-sound button in `tiring` needs assets/pulm/lung-sounds.js (LungSounds) + data.lsAudio (recordings only; a
 * stage without a clip shows its text only). `asthvent` needs assets/pulm/vent.js (PulmVent.model / PulmVent.fig) + vent.css.
 * DATA FORMAT  (? = optional)
 *   tiring    { intro? (html), note? (html), start? (stage index), labels?:{abg, sound, do, slider},
 *               rows:[{key, label, icon?}] (sign tiles, e.g. rr, speech, muscles, wheeze, pulsus, mental),
 *               stages:[{id, label, sub?, sev, when? (text), text (html: one or two lines), wheeze (0–1 loudness for the chart),
 *                 abg:{ph, paco2, hco3, pao2}, cells:{<row key>: [value text, sev]}, do?:[html],
 *                 sound?:{clip?, label, text (html)}}],
 *               chart?:{title?, cross? (stage index where the PaCO₂ crosses back into "normal" on the way up), crossLabel?} }
 *               Key picture "the tiring asthma patient": a stage slider + chips; a chart of PaCO₂ (normal band 35–45) and
 *               wheeze loudness by stage with the danger crossover marked; sign tiles; the ABG; what to do; the recording.
 *   ladder    { intro? (html), note? (html), start? (rung id | '' = all closed), tiers:[{id, label, sev}],
 *               rungs:[{id, tier, label, sub?, icon?, dose (html), why (html), watch?:[html], tag? (text)}],
 *               avoid?:{label, items:[html]} }
 *               Escalation ladder: rungs grouped by tier (e.g. first hour → not improving → refractory → airway); tap a
 *               rung to open its dose, why and watch list (one open at a time). An "avoid" card closes the ladder.
 *   asthvent  { intro? (html), note? (html), pbw (kg), lung:{R, C, tau (s), peep, limit}, gas:{vco2 (mL/min), vd (mL), hco3,
 *                 vdAuto? (extra dead space mL per cmH₂O of auto-PEEP, default 10)}, bp:{sbp, dbp, k (mmHg per cmH₂O of
 *                 auto-PEEP above 2)}, start (preset id), presets:[{id, label, sub?, sev, set:{rr, mlkg, flow}, text (html)}],
 *               targets?:{plat (≤), autop (≤), ph (≥)}, disc?:{label, text (html)} }
 *               Asthma ventilator lab: RR, VT (mL/kg PBW) and inspiratory-flow sliders → inspiratory and expiratory time,
 *               I:E, minute ventilation, trapped air (auto-PEEP), plateau, teaching-model PaCO₂ / pH (permissive
 *               hypercapnia) and BP; pressure and flow waveforms (PulmVent.fig); expiratory hold; a "Disconnect" button
 *               for post-intubation hypotension. Auto-PEEP is shown only during an expiratory hold ("--" otherwise); BP is
 *               floored at 40/20 and below a model systolic of 50 the BP tile reads "No pulse? PEA risk: disconnect now".
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid;
  var icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function abgCells(g) {
    function cell(l, v, u, bad) { return '<div class="aw-g' + (bad ? ' bad' : '') + '"><small>' + l + '</small><b>' + v + '</b>' + (u ? '<small>' + u + '</small>' : '') + '</div>'; }
    return '<div class="aw-abg">' + cell('pH', g.ph.toFixed(2), '', g.ph < 7.35 || g.ph > 7.45) + cell('PaCO₂', g.paco2, 'mmHg', g.paco2 > 45 || g.paco2 < 35) +
      cell('HCO₃⁻', g.hco3, 'mEq/L', g.hco3 > 26 || g.hco3 < 22) + cell('PaO₂', g.pao2, 'mmHg', g.pao2 < 80) + '</div>';
  }

  /* ------------------------------------------------------------ tiring: the tiring asthma patient */
  function tiringChart(T, si) {
    var st = T.stages, n = st.length, W = 340, H = 180, x0 = 58, x1 = W - 14, yT = 14, yB = 112, lo = 20, hi = 75;
    var X = function (i) { return x0 + (x1 - x0) * (n > 1 ? i / (n - 1) : 0.5); };
    var Y = function (v) { return yB - (clamp(v, lo, hi) - lo) / (hi - lo) * (yB - yT); };
    var C = T.chart || {}, s = '';
    s += '<rect class="ti-band" x="' + x0 + '" y="' + Y(45).toFixed(1) + '" width="' + (x1 - x0) + '" height="' + (Y(35) - Y(45)).toFixed(1) + '"/>';
    s += '<text class="ti-bt" x="' + (x0 + 4) + '" y="' + (Y(45) - 3).toFixed(1) + '">normal 35–45</text>';   // just above the band, clear of the 40 gridline
    [20, 40, 60].forEach(function (v) { s += '<text class="ti-ax" x="' + (x0 - 6) + '" y="' + (Y(v) + 3).toFixed(1) + '" text-anchor="end">' + v + '</text><path class="ti-g" d="M' + x0 + ' ' + Y(v).toFixed(1) + 'H' + x1 + '"/>'; });
    s += '<text class="ti-yl" x="4" y="' + (yT + 4) + '">PaCO₂</text><text class="ti-ax" x="4" y="' + (yT + 14) + '">mmHg</text>';
    // wheeze loudness bars along the bottom
    st.forEach(function (g, i) {
      var h = clamp(g.wheeze || 0, 0, 1) * 30, x = X(i);
      s += '<rect class="ti-wz' + (i === si ? ' on' : '') + '" x="' + (x - 9).toFixed(1) + '" y="' + (yB + 40 - h).toFixed(1) + '" width="18" height="' + Math.max(1.5, h).toFixed(1) + '" rx="3"/>';
      if ((g.wheeze || 0) < 0.05) s += '<text class="ti-sil" x="' + x.toFixed(1) + '" y="' + (yB + 36) + '" text-anchor="middle">silent</text>';
    });
    s += '<text class="ti-yl" x="4" y="' + (yB + 30) + '">Wheeze</text><text class="ti-ax" x="4" y="' + (yB + 40) + '">loudness</text>';
    // PaCO₂ line
    s += '<path class="ti-ln" d="' + st.map(function (g, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(g.abg.paco2).toFixed(1); }).join('') + '"/>';
    if (C.cross != null && st[C.cross]) {
      var cx = X(C.cross), cy = Y(st[C.cross].abg.paco2);
      s += '<circle class="ti-cx" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="10"/><text class="ti-cxt" x="' + (cx + 8).toFixed(1) + '" y="' + (cy + 24).toFixed(1) + '">' + esc(C.crossLabel || 'Danger crossover') + '</text>';
    }
    st.forEach(function (g, i) {
      s += '<circle class="ti-pt' + (i === si ? ' on' : '') + '" cx="' + X(i).toFixed(1) + '" cy="' + Y(g.abg.paco2).toFixed(1) + '" r="' + (i === si ? 6.5 : 4.5) + '" style="' + sevVars(g.sev) + '"/>';
    });
    s += '<path class="ti-cur" d="M' + X(si).toFixed(1) + ' ' + (yT - 4) + 'V' + (yB + 44) + '"/>';
    s += '<text class="ti-val" x="' + clamp(X(si), x0 + 20, x1 - 20).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle">' + esc(st[si].label) + ': PaCO₂ ' + st[si].abg.paco2 + '</text>';
    return '<svg class="ti-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc((C.title || 'PaCO₂ and wheeze loudness through an asthma attack') + '. ' + st.map(function (g) { return g.label + ': PaCO₂ ' + g.abg.paco2 + ', wheeze ' + (g.wheeze >= 0.7 ? 'loud' : g.wheeze >= 0.3 ? 'quieter' : g.wheeze > 0.05 ? 'faint' : 'silent'); }).join('; ')) + '">' + s + '</svg>';
  }
  function Tiring(host, data) {
    var T = data.tiring, si = T.start || 0, sid = uid('ti'), owner = null;
    var Lb = Object.assign({ abg: 'ABG', sound: 'Listen', do: 'Do now', slider: 'Stage of the attack' }, T.labels || {});
    var LS = window.LungSounds, canPlay = !!(LS && LS.play && data.lsAudio);
    if (canPlay && LS.base) LS.base(data);
    host.classList.add('ti');
    host.innerHTML = (T.intro ? '<p class="ti-intro">' + T.intro + '</p>' : '') +
      '<div class="card ti-card"><div class="seg seg-sm ti-set" role="group" aria-label="' + esc(Lb.slider) + '">' + T.stages.map(function (g, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(g.sev) + '"><b>' + esc(g.label) + '</b>' + (g.sub ? '<small>' + esc(g.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<label class="sr-only" for="' + sid + '">' + esc(Lb.slider) + '</label><input type="range" class="ti-r" id="' + sid + '" min="0" max="' + (T.stages.length - 1) + '" step="1" value="' + si + '">' +
      '<div class="ti-grid"><div class="ti-left"><figure class="ti-fig"></figure><p class="ti-tx" aria-live="polite"></p></div>' +
      '<div class="ti-right"><div class="ti-cells" role="list"></div>' +
      '<div class="ti-blk"><p class="eyebrow">' + icon('flask') + esc(Lb.abg) + '</p><div class="ti-gas"></div></div>' +
      '<div class="ti-blk ti-snd"><p class="eyebrow">' + icon('steth') + esc(Lb.sound) + '</p><div class="ti-sr"></div><p class="ls-cr ti-cr" hidden></p></div>' +
      '<div class="ti-blk ti-do"></div></div></div></div>' + (T.note ? '<p class="fine">' + T.note + '</p>' : '');
    function sound() {
      var g = T.stages[si], s = g.sound || {}, box = $('.ti-sr', host), cr = $('.ti-cr', host);
      if (owner && LS && LS.stop && LS.current && LS.current() && LS.current().owner === owner) LS.stop();
      owner = null;
      box.innerHTML = (s.clip && canPlay ? LS.playBtnHTML(s.label, 'ti-play') : '') + '<p class="ti-st"><b>' + esc(s.label || '') + ':</b> ' + (s.text || '') + '</p>';
      cr.hidden = true; cr.innerHTML = '';
      if (s.clip && canPlay) {
        var btn = $('.ti-play', box);
        owner = LS.makeOwner(btn, null, s.label, cr);
        btn.addEventListener('click', function () { LS.play(owner, s.clip); });
        LS.fillCredit(cr, s.clip);
      }
    }
    function render() {
      var g = T.stages[si];
      pressed($$('.ti-set .seg-b', host), function (b) { return +b.dataset.i === si; });
      $('.ti-r', host).value = si;
      $('.ti-r', host).setAttribute('aria-valuetext', g.label);
      $('.ti-card', host).setAttribute('style', sevVars(g.sev));
      $('.ti-fig', host).innerHTML = tiringChart(T, si);
      $('.ti-tx', host).innerHTML = (g.when ? '<b>' + esc(g.when) + '.</b> ' : '') + g.text;
      $('.ti-cells', host).innerHTML = T.rows.map(function (r) {
        var c = (g.cells || {})[r.key] || ['–', 'info'];
        return '<div class="ti-c" role="listitem" style="' + sevVars(c[1] || 'info') + '">' + (r.icon ? icon(r.icon) : '') + '<span><small>' + esc(r.label) + '</small><b>' + c[0] + '</b></span></div>';
      }).join('');
      $('.ti-gas', host).innerHTML = abgCells(g.abg);
      $('.ti-do', host).setAttribute('style', sevVars(g.sev));
      $('.ti-do', host).innerHTML = g.do ? '<p class="eyebrow">' + icon('check') + esc(Lb.do) + '</p><ul>' + g.do.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '';
      sound();
    }
    $$('.ti-set .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { si = +b.dataset.i; render(); }); });
    $('.ti-r', host).addEventListener('input', function (e) { si = +e.target.value; render(); });
    render();
  }

  /* ------------------------------------------------------------ ladder: escalation ladder */
  function Ladder(host, data) {
    var L = data.ladder, open = L.start != null ? L.start : (L.rungs[0] && L.rungs[0].id), P = uid('ld');
    host.classList.add('ld');
    var tiers = L.tiers.map(function (t) { return { t: t, rungs: L.rungs.filter(function (r) { return r.tier === t.id; }) }; });
    var n = 0;
    host.innerHTML = (L.intro ? '<p class="ld-intro">' + L.intro + '</p>' : '') + '<div class="ld-wrap">' + tiers.map(function (g) {
      return '<div class="ld-tier" style="' + sevVars(g.t.sev) + '"><p class="ld-th"><span>' + esc(g.t.label) + '</span></p><ol class="ld-list" start="' + (n + 1) + '">' + g.rungs.map(function (r) {
        n += 1;
        return '<li class="ld-r" data-id="' + esc(r.id) + '"><button type="button" class="ld-b" aria-expanded="false" aria-controls="' + P + r.id + '"><span class="ld-n">' + n + '</span>' + icon(r.icon || 'syringe') +
          '<span class="ld-l"><b>' + esc(r.label) + '</b>' + (r.sub ? '<small>' + esc(r.sub) + '</small>' : '') + '</span>' + (r.tag ? '<span class="ld-tag">' + esc(r.tag) + '</span>' : '') + '<span class="ld-ch" aria-hidden="true">' + icon('right') + '</span></button>' +
          '<div class="ld-p" id="' + P + r.id + '" hidden><p class="ld-dose"><b>Dose:</b> ' + r.dose + '</p><p class="ld-why"><b>Why:</b> ' + r.why + '</p>' +
          (r.watch && r.watch.length ? '<p class="ld-wl">' + icon('eye') + '<b>Watch</b></p><ul class="ld-w">' + r.watch.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + '</div></li>';
      }).join('') + '</ol></div>';
    }).join('') + '</div>' +
      (L.avoid ? '<div class="card ld-avoid"><p class="eyebrow">' + icon('x') + esc(L.avoid.label) + '</p><ul>' + L.avoid.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : '') +
      (L.note ? '<p class="fine">' + L.note + '</p>' : '');
    function render() {
      $$('.ld-r', host).forEach(function (li) {
        var on = li.dataset.id === open;
        li.classList.toggle('open', on);
        $('.ld-b', li).setAttribute('aria-expanded', String(on));
        $('.ld-p', li).hidden = !on;
      });
    }
    $$('.ld-b', host).forEach(function (b) {
      b.addEventListener('click', function () { var id = b.parentNode.dataset.id; open = open === id ? '' : id; render(); });
    });
    render();
  }

  /* ------------------------------------------------------------ asthvent: ventilating the asthma patient */
  function AsthVent(host, data) {
    var A = data.asthvent, PV = window.PulmVent, P = uid('av8'), pre = A.start || A.presets[0].id, st = {}, hold = false, disc = false;
    var TG = Object.assign({ plat: 30, autop: 10, ph: 7.2 }, A.targets || {});
    if (!PV || !PV.model) { host.innerHTML = '<p class="fine">Ventilator lab needs assets/pulm/vent.js.</p>'; return; }
    host.classList.add('avl');
    function slider(k, label, min, max, step, unit) {
      return '<div class="avl-s"><div class="avl-sh"><label for="' + P + k + '"><b>' + label + '</b></label><output class="avl-o" data-k="' + k + '" for="' + P + k + '"></output></div>' +
        '<input type="range" id="' + P + k + '" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '"><div class="avl-e" aria-hidden="true"><span>' + min + '</span><span>' + max + ' ' + unit + '</span></div></div>';
    }
    host.innerHTML = (A.intro ? '<p class="avl-intro">' + A.intro + '</p>' : '') +
      '<div class="seg seg-sm avl-pre" role="group" aria-label="Settings">' + A.presets.map(function (p) {
        return '<button type="button" class="seg-b" data-id="' + esc(p.id) + '" style="' + sevVars(p.sev) + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card avl-card"><div class="avl-grid"><div class="avl-ctl">' +
      slider('rr', 'Rate (RR)', 6, 30, 1, '/min') + slider('mlkg', 'Tidal volume', 5, 10, 0.5, 'mL/kg') + slider('flow', 'Inspiratory flow', 40, 100, 5, 'L/min') +
      '<div class="avl-tm" aria-live="polite"></div></div>' +
      '<div class="avl-out"><div class="avl-fig"></div><div class="avl-btns"><button type="button" class="chip-b avl-eh" aria-pressed="false">' + icon('clock') + 'Expiratory hold</button>' +
      '<button type="button" class="chip-b avl-dc" aria-pressed="false">' + icon('vent') + esc(A.disc ? A.disc.label : 'Disconnect') + '</button></div></div></div>' +
      '<div class="avl-nums" aria-live="polite"></div><div class="avl-tx"></div></div>' + (A.note ? '<p class="fine">' + A.note + '</p>' : '');
    function setPre(id) {
      pre = id; var p = A.presets.filter(function (x) { return x.id === id; })[0];
      st = Object.assign({}, p.set); disc = false;
      ['rr', 'mlkg', 'flow'].forEach(function (k) { $('input[data-k="' + k + '"]', host).value = st[k]; });
    }
    function calc() {
      var vt = Math.round(st.mlkg * A.pbw / 10) * 10, L = A.lung, G = A.gas;
      var prm = { vt: vt, rr: st.rr, flow: st.flow, peep: L.peep, R: L.R, C: L.C, tau: L.tau, limit: L.limit, disc: disc };
      var m = PV.model(Object.assign({}, prm, { disc: false }));
      var ti = vt / 1000 / (st.flow / 60), T = 60 / st.rr, te = Math.max(0.2, T - ti);
      var autop = Math.max(0, m.autop), vd = G.vd + (G.vdAuto == null ? 10 : G.vdAuto) * autop;
      var va = st.rr * Math.max(40, vt - vd) / 1000, paco2 = Math.round(clamp(0.863 * G.vco2 / va, 20, 130));
      var ph = 6.1 + Math.log(G.hco3 / (0.03 * paco2)) / Math.LN10;
      var drop = Math.max(0, autop - 2) * A.bp.k, rawS = A.bp.sbp - drop;
      var sbp = Math.max(40, Math.round(rawS)), dbp = Math.max(20, Math.round(A.bp.dbp - drop * 0.6)), pea = rawS < 50;   // floored: below ~50 systolic the tile shows a PEA warning, not a number
      if (disc) { sbp = A.bp.sbp; dbp = A.bp.dbp; pea = false; }
      return { prm: prm, m: m, vt: vt, ti: ti, te: te, ie: te / ti, ve: vt * st.rr / 1000, autop: autop, plat: m.plat, peak: m.peak, paco2: paco2, ph: ph, sbp: sbp, dbp: dbp, pea: pea, tpeep: L.peep + autop };
    }
    function nb(l, v, sev, sub) { return '<div style="' + sevVars(sev) + '"><span>' + l + '</span><b>' + v + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'; }
    function render() {
      var r = calc(), p = A.presets.filter(function (x) { return x.id === pre; })[0];
      var match = p && p.set.rr === st.rr && p.set.mlkg === st.mlkg && p.set.flow === st.flow;
      pressed($$('.avl-pre .seg-b', host), function (b) { return match && b.dataset.id === pre; });
      $('.avl-o[data-k="rr"]', host).textContent = st.rr + ' /min';
      $('.avl-o[data-k="mlkg"]', host).textContent = st.mlkg + ' mL/kg = ' + r.vt + ' mL';
      $('.avl-o[data-k="flow"]', host).textContent = st.flow + ' L/min';
      $('.avl-tm', host).innerHTML = '<div class="avl-bar" aria-hidden="true"><i class="avl-i" style="flex:' + r.ti.toFixed(2) + '"></i><i class="avl-x" style="flex:' + r.te.toFixed(2) + '"></i></div>' +
        '<p><span><b>In</b> ' + r.ti.toFixed(1) + ' s</span><span><b>Out</b> ' + r.te.toFixed(1) + ' s</span><span><b>I:E</b> 1:' + r.ie.toFixed(1) + '</span><span><b>VE</b> ' + r.ve.toFixed(1) + ' L/min</span></p>';
      $('.avl-fig', host).innerHTML = PV.fig(r.prm, { vol: false, hold: hold && !disc ? 'exp' : '', label: disc ? 'Disconnected: no pressure, the trapped air flows out' : 'Pressure and flow waveforms. ' + (hold ? 'Expiratory hold: auto-PEEP ' + Math.round(r.autop) + ' cmH2O. ' : '') + 'Expiratory flow ' + (r.autop >= 3 ? 'does not return to zero' : 'returns to zero') + '.' });
      $('.avl-eh', host).setAttribute('aria-pressed', String(hold));
      $('.avl-dc', host).setAttribute('aria-pressed', String(disc));
      var ap = Math.round(r.autop), phs = r.ph < 7.1 ? 'critical' : r.ph < TG.ph ? 'severe' : r.ph < 7.35 ? 'moderate' : 'normal';
      $('.avl-nums', host).innerHTML =
        (disc ? nb('Auto-PEEP', 0, 'normal', 'total 0 (set ' + A.lung.peep + ')')
          : hold ? nb('Auto-PEEP', ap, ap > TG.autop ? 'critical' : ap >= 5 ? 'severe' : 'normal', 'total ' + Math.round(r.tpeep) + ' (set ' + A.lung.peep + ')')
          : nb('Auto-PEEP', '--', 'info', 'tap Expiratory hold')) +
        nb('Plateau', disc ? '--' : r.plat, r.plat >= TG.plat ? 'critical' : r.plat >= TG.plat - 4 ? 'moderate' : 'normal', '&lt; ' + TG.plat) +
        nb('Peak', disc ? '--' : r.peak, 'info', 'high is expected') +
        (r.pea ? nb('BP', 'No pulse?', 'critical', 'PEA risk: disconnect now') : nb('BP', r.sbp + '/' + r.dbp, r.sbp < 90 ? 'critical' : r.sbp < 105 ? 'moderate' : 'normal', 'mmHg')) +
        nb('PaCO₂ · pH', disc ? '--' : r.paco2 + ' · ' + r.ph.toFixed(2), disc ? 'info' : phs, disc ? 'off the vent' : 'after ~30 min');
      var tx = $('.avl-tx', host), msg, sev;
      if (disc) { msg = A.disc ? A.disc.text : ''; sev = 'normal'; }
      else if (match) { msg = (r.pea ? '<b>No pulse? PEA risk: disconnect now.</b> ' : '') + p.text; sev = r.pea ? 'critical' : p.sev; }
      else {
        var w = [];
        if (r.pea) w.push('<b>No pulse? PEA risk: disconnect now.</b> So much trapped air' + (hold ? ' (auto-PEEP ' + ap + ')' : '') + ' that blood cannot return to the heart; then a slower rate, smaller VT or faster flow.');
        else if (ap > TG.autop || r.sbp < 90) w.push('<b>Too much trapped air</b> (' + (hold ? 'auto-PEEP ' + ap + ', ' : '') + 'BP ' + r.sbp + '): slower rate, smaller VT or faster flow.');
        if (r.plat >= TG.plat) w.push('<b>Plateau ' + r.plat + '</b>: over-inflated; risk of pneumothorax.');
        if (r.ph < 7.1) w.push('<b>pH ' + r.ph.toFixed(2) + '</b>: below what most teams accept; call the provider (a little more rate, if the auto-PEEP allows).');
        else if (r.ph < TG.ph) w.push('pH ' + r.ph.toFixed(2) + ': a bit below the usual floor (≈ 7.15–7.20).');
        if (!w.length) w.push('<b>Safe zone:</b> long exhale, little trapped air, plateau under ' + TG.plat + '. The high PaCO₂ is <b>accepted</b> (permissive hypercapnia).');
        msg = w.join(' '); sev = r.pea ? 'critical' : w.length && !/Safe zone/.test(msg) ? 'severe' : 'normal';
      }
      tx.setAttribute('style', sevVars(sev));
      tx.innerHTML = '<p>' + msg + '</p>' + (!hold && !disc ? '<p class="avl-hint">Tap <b>Expiratory hold</b> to measure the trapped air.</p>' : '');
    }
    $$('.avl-pre .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { setPre(b.dataset.id); render(); }); });
    $$('.avl-ctl input', host).forEach(function (inp) { inp.addEventListener('input', function () { st[inp.dataset.k] = +inp.value; disc = false; render(); }); });
    $('.avl-eh', host).addEventListener('click', function () { hold = !hold; disc = false; render(); });
    $('.avl-dc', host).addEventListener('click', function () { disc = !disc; hold = false; render(); });
    setPre(pre); render();
    host.avlTest = { state: function () { return calc(); } };
  }

  S.register('tiring', Tiring, 'tiring');
  S.register('ladder', Ladder, 'ladder');
  S.register('asthvent', AsthVent, 'asthvent');
})();
