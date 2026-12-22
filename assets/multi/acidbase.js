/*
 * Acid-base lesson components. Load after shock.js, cardio.js, lesson.js, endo.js, ngt.js, icp.js, tbi.js and sepsis.js, before the data file.
 * All drawings are original. Numbers come from the data file; the gas math is here, in one place:
 *   pH = 6.1 + log10(HCO3 / (0.03 x PaCO2))
 *   metabolic acidosis: PaCO2 = 1.5 x HCO3 + 8 (+/- 2)        metabolic alkalosis: PaCO2 = 0.7 x HCO3 + 21 (about +/- 5, not over 55)
 *   high CO2: HCO3 + 1 per 10 (new), + 3.5 to 4 per 10 (old)   low CO2: HCO3 - 2 per 10 (new), - 4 to 5 per 10 (old)
 *
 *   abseesaw { presets:[{label, icon, co2, hco3, sev, head, text (html)}], note? }             lungs (CO2) and kidneys (HCO3) on a seesaw, live pH, "let the other side help"
 *   abfour   { gas:{co2, hco3, o2}, who (html), steps:[{short, ask, hot:[keys], ans, sev, text (html)}] }     one gas, read in 4 steps
 *   abgas    { cases:[{who (html), co2, hco3, o2, on, a:[ph, side, help, oxy], w:[html x4], name, sev, act (html)}], note? }   practice machine
 *                ph: 'acid' | 'ok' | 'base'    side: 'lung' | 'met' | 'both'    help: 'new' | 'yes' | 'no'    oxy: 'ok' | 'low' | 'high'
 *   abcomp   { items:[{id, label, icon, min, max, start, text:{lo, ok, hi} (html)}], note? }        slide the problem, see what the other side should be
 *   abgap    { start:{na, cl, hco3, alb}, presets:[{label, v:{...}, say (html)}], note? }         columns, albumin correction, delta ratio
 *   abshift  { bands:[{to, label, sev, head, text (html), do (html)}], note? }                     potassium and calcium move with pH
 *   abvent   { hco3, dead, before:{rr, vt, co2}, start:{rr, vt}, maxRR, goal (html), note? }          set the ventilator, see the gas (model)
 */
(function () {
  'use strict';
  var S = window.ShockUI; if (!S) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon, clamp = U.clamp;
  U.addIcons({
    abvent: '<rect x="3" y="4" width="13" height="12" rx="2"/><path d="M5.5 12l2-3 2 2 2-4 2 3M16 9h3a2 2 0 0 1 2 2v9M8 16v4h13"/>',
    abpill: '<rect x="2.5" y="8" width="19" height="8" rx="4"/><path d="M12 8v8"/>',
    abscale: '<path d="M12 4v16M7 20h10M4 8h16M4 8l-2 6h5zM20 8l-3 6h5z"/>',
    abtox: '<path d="M9 3h6M10 3v5l-5 10a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3L14 8V3M9 14l6 4M15 14l-6 4"/>',
    abbub: '<path d="M8 3h8v14a4 4 0 0 1-8 0z"/><circle cx="12" cy="8" r="2"/>',
    abmix: '<path d="M4 6c6 0 10 12 16 12M4 18c6 0 10-12 16-12"/>',
    abcol: '<path d="M5 21V4h5v17M14 21V9h5v12M3 21h18"/>'
  });
  function on(h, s, f) { $$(s, h).forEach(function (b) { b.addEventListener('click', function () { f(b); }); }); }
  function press(l, f) { l.forEach(function (b) { b.setAttribute('aria-pressed', f(b) ? 'true' : 'false'); }); }
  function note(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }
  function verdict(sev, head, text) { return '<div class="tb-v" style="' + sevVars(sev) + '">' + icon({ normal: 'check', info: 'info' }[sev] || 'warn') + '<div><b>' + esc(head) + '</b> ' + (text || '') + '</div></div>'; }
  function ph(c, b) { return 6.1 + Math.log(b / (0.03 * c)) / Math.LN10; }
  function phSev(p) { return p < 7.2 || p > 7.6 ? 'critical' : p < 7.35 || p > 7.45 ? 'severe' : 'normal'; }
  function phWord(p) { return p < 7.35 ? 'too much acid' : p > 7.45 ? 'too much base' : 'normal'; }
  function r2(p) { return Math.round(p * 100) / 100; }
  function expect(id, v) {   // the range of the other side
    if (id === 'mac') return [1.5 * v + 6, 1.5 * v + 10];
    if (id === 'mal') return [0.7 * v + 16, Math.min(55, 0.7 * v + 26)];
    var d = (v - 40) / 10; if (id === 'rac') return [24 + d - 1, 24 + d + 1]; if (id === 'racc') return [24 + 3.5 * d - 1, 24 + 4 * d + 1];
    if (id === 'ral') return [24 + 2 * d - 1, 24 + 2 * d + 1]; return [24 + 5 * d - 1, 24 + 4 * d + 1];
  }

  /* ---------------------------------------------------------------- the seesaw drawing */
  function saw(c, b) {
    var p = ph(c, b), a = clamp((p - 7.4) * 40, -15, 15), nA = clamp(Math.round(c / 5), 2, 20), nB = clamp(Math.round(b / 3), 1, 20);
    function pile(n, x, col, t) { var o = '', i; for (i = 0; i < n; i++) { var row = i < 6 ? 0 : i < 11 ? 1 : i < 15 ? 2 : i < 18 ? 3 : 4, st = [0, 6, 11, 15, 18][row], w = [6, 5, 4, 3, 2][row]; o += '<circle cx="' + (x + (i - st - (w - 1) / 2) * 12.5).toFixed(1) + '" cy="' + (76 - row * 11.5) + '" r="6.2"/>'; } return '<g fill="' + col + '" stroke="#fff" stroke-width="1.2">' + o + '</g>'; }
    return '<svg class="abs" viewBox="0 0 320 168" aria-hidden="true"><path d="M160 96l-24 52h48z" fill="#33475f"/><path d="M96 150h128" stroke="#33475f" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="bm" style="transform:rotate(' + a.toFixed(1) + 'deg)"><rect x="22" y="88" width="276" height="10" rx="5" fill="#0b2545"/><path d="M34 82h84l-6 8H40z" fill="#e8590c" opacity=".35"/><path d="M202 82h84l-6 8h-72z" fill="#1971c2" opacity=".35"/>' + pile(nA, 76, '#e8590c') + pile(nB, 244, '#1971c2') + '</g><circle cx="160" cy="94" r="7" fill="#fff" stroke="#33475f" stroke-width="3"/></svg>';
  }
  function scale(p) { var x = clamp((p - 6.8) / 1 * 100, 0, 100); return '<div class="abph" aria-hidden="true"><i class="z1"></i><i class="z2"></i><i class="z3"></i><u style="left:' + x.toFixed(1) + '%"></u><span style="left:0">6.80</span><span style="left:55%">7.35</span><span style="left:65%">7.45</span><span style="left:100%">7.80</span></div>'; }

  function Seesaw(host, data) {
    var D = data.abseesaw, c = 40, b = 24, say = D.presets[0], cur = 0;
    host.classList.add('tb', 'ab');
    function side(k, ic, t, sub) { return '<div class="ab-sd ' + k + '"><b>' + icon(ic) + t + '</b><small>' + sub + '</small><div><button type="button" data-k="' + k + '" data-d="-1" aria-label="' + t + ' down">−</button><span></span><button type="button" data-k="' + k + '" data-d="1" aria-label="' + t + ' up">+</button></div></div>'; }
    host.innerHTML = '<div class="card"><div class="ab-pre" role="group" aria-label="Load a problem">' + D.presets.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="ab-pn"><b></b><span></span></div><div class="ab-sc"></div><div class="ab-dr"></div>' +
      '<div class="ab-two">' + side('co2', 'lungs', 'CO₂ (acid)', 'the lungs, in minutes') + side('hco3', 'kidney', 'HCO₃⁻ (base)', 'the kidneys, in days') + '</div><button type="button" class="btn btn-ghost ab-help">' + icon('refresh') + 'Let the other side help</button><div class="ab-o" aria-live="polite"></div></div>' + note(D);
    function draw(msg) {
      var p = ph(c, b), s = phSev(p); $('.ab-pn', host).setAttribute('style', sevVars(s)); $('.ab-pn b', host).textContent = 'pH ' + (p < 6.5 ? 'under 6.50' : p > 8 ? 'over 8.00' : p.toFixed(2)); $('.ab-pn span', host).textContent = phWord(r2(p));
      $('.ab-sc', host).innerHTML = scale(p); if (!$('.abs', host)) $('.ab-dr', host).innerHTML = saw(c, b); else { var t = document.createElement('div'); t.innerHTML = saw(c, b); var n = $('.bm', t), o = $('.bm', host); o.innerHTML = n.innerHTML; o.setAttribute('style', n.getAttribute('style')); }
      $('.co2 span', host).textContent = c; $('.hco3 span', host).textContent = b; press($$('.ab-pre button', host), function (q) { return +q.dataset.i === cur; });
      $('.ab-o', host).innerHTML = msg || verdict(say.sev, say.head, say.text); $('.ab-help', host).disabled = cur <= 0;
    }
    on(host, '.ab-pre button', function (q) { cur = +q.dataset.i; say = D.presets[cur]; c = say.co2; b = say.hco3; draw(); });
    on(host, '.ab-sd button', function (q) { var d = +q.dataset.d; if (q.dataset.k === 'co2') c = clamp(c + 5 * d, 10, 110); else b = clamp(b + 2 * d, 4, 50); cur = -1; var p = r2(ph(c, b)); draw(verdict(phSev(p), phWord(p) === 'normal' ? 'Level.' : p < 7.35 ? 'Tips to acid.' : 'Tips to base.', p >= 7.35 && p <= 7.45 && (c > 45 || c < 35) ? 'But both sides are off: someone is <b>helping</b>, or there are <b>two problems.</b>' : 'CO₂ up or HCO₃⁻ down = acid. CO₂ down or HCO₃⁻ up = base.')); });
    on(host, '.ab-help', function () { if (say.help.co2 != null) c = say.help.co2; if (say.help.hco3 != null) b = say.help.hco3; cur = -2; draw(verdict('info', say.help.head, say.help.text)); });
    draw();
  }

  /* ---------------------------------------------------------------- a gas as four tiles */
  function strip(g, hot) {
    var p = ph(g.co2, g.hco3); function t(k, l, v, u) { return '<div class="' + (hot && hot.indexOf(k) < 0 ? 'dim' : hot ? 'hot' : '') + '"><small>' + l + '</small><b>' + v + '</b><i>' + u + '</i></div>'; }
    return '<div class="ab-st">' + t('ph', 'pH', p.toFixed(2), '7.35–7.45') + t('co2', 'PaCO₂', g.co2, '35–45') + t('hco3', 'HCO₃⁻', g.hco3, '22–26') + t('o2', 'PaO₂', g.o2, g.on || '80–100') + '</div>';
  }
  function Four(host, data) {
    var D = data.abfour; host.classList.add('tb', 'ab');
    host.innerHTML = '<div class="card"><p class="ab-who">' + D.who + '</p><div class="ab-gs"></div><div class="sp-seg" role="group" aria-label="Step">' + D.steps.map(function (s, i) { return '<button type="button" data-i="' + i + '"><b>' + (i + 1) + '</b> ' + esc(s.short) + '</button>'; }).join('') + '</div><div class="ab-o" aria-live="polite"></div></div>' + note(D);
    function show(i) { var s = D.steps[i]; press($$('.sp-seg button', host), function (b) { return +b.dataset.i === i; }); $('.ab-gs', host).innerHTML = strip(D.gas, s.hot); $('.ab-o', host).innerHTML = '<p class="ab-q">' + esc(s.ask) + '</p>' + verdict(s.sev, s.ans, s.text); }
    on(host, '.sp-seg button', function (b) { show(+b.dataset.i); }); show(0);
  }

  /* ---------------------------------------------------------------- practice machine */
  var Q = [
    { ask: '1. The pH?', o: [['acid', 'Acid'], ['ok', 'Normal'], ['base', 'Base']] },
    { ask: '2. Who caused it?', o: [['lung', 'Lungs'], ['met', 'Metabolic'], ['both', 'Both']] },
    { ask: '3. Is the other side helping?', o: [['new', 'Hardly: it is new'], ['yes', 'Yes, as expected'], ['no', 'Doesn’t fit: more going on']] },
    { ask: '4. The oxygen?', o: [['ok', 'Fine for this patient'], ['low', 'Too low'], ['high', 'Too high']] }
  ];
  function Gas(host, data) {
    var D = data.abgas, n = 0, st = 0, miss = 0, clean = 0, N = D.cases.length;
    host.classList.add('tb', 'ab');
    function paint(msg, focus) {
      var g = D.cases[n], end = st > 3;
      host.innerHTML = '<div class="card"><p class="ab-top"><b>Gas ' + (n + 1) + ' of ' + N + '</b><span>' + clean + ' without a slip</span></p><p class="ab-who">' + g.who + '</p>' + strip(g, end ? null : [['ph'], ['ph', 'co2', 'hco3'], ['co2', 'hco3'], ['o2']][st]) +
        (st ? '<ul class="ab-dn">' + g.w.slice(0, st).map(function (w, i) { return '<li>' + icon('check') + '<span>' + w + '</span></li>'; }).join('') + '</ul>' : '') +
        (end ? '<div class="ab-fin">' + verdict(g.sev, g.name + '.', g.act) + '</div><button type="button" class="btn btn-primary ab-nx">' + (n < N - 1 ? 'Next gas' : 'See my result') + '</button>' :
          '<p class="ab-q" tabindex="-1">' + Q[st].ask + '</p><div class="ab-op" role="group">' + Q[st].o.map(function (o) { return '<button type="button" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div><div class="ab-m" aria-live="polite">' + (msg || '') + '</div>') + '</div>' + note(D);
      on(host, '.ab-op button', function (b) {
        if (b.dataset.v === g.a[st]) { st += 1; if (st > 3 && !miss) clean += 1; paint('', 1); }
        else { miss += 1; b.disabled = true; $('.ab-m', host).innerHTML = verdict('severe', 'Look again.', g.h && g.h[st] || [st === 0 ? 'Normal is 7.35–7.45. Under = acid, over = base.' : '', 'Which number is on the <b>same side</b> as the pH? High CO₂ = acid. Low HCO₃⁻ = acid.', 'Use the rules: 1 per 10 is new, 3.5 to 4 per 10 is old. Low HCO₃⁻: 1.5 × HCO₃⁻ + 8.', 'Goal is about 80–100. Long-term COPD: about 60 is fine.'][st]); }
      });
      on(host, '.ab-nx', function () { if (n < N - 1) { n += 1; st = 0; miss = 0; paint('', 1); } else done(); });
      if (focus) { var q = $('.ab-q', host) || $('.ab-nx', host); if (q) q.focus({ preventScroll: true }); }
    }
    function done() { host.innerHTML = '<div class="card ab-end"><h3>' + clean + ' of ' + N + ' without a slip</h3><p>' + (clean > N - 3 ? 'You can read a gas at 3 a.m.' : 'Same four questions, every time. Go again.') + '</p><button type="button" class="btn btn-primary ab-ag">' + icon('refresh') + 'Again</button></div>'; on(host, '.ab-ag', function () { n = st = miss = clean = 0; paint(); }); }
    paint();
  }

  /* ---------------------------------------------------------------- compensation */
  function Comp(host, data) {
    var D = data.abcomp, x, r, m;
    host.classList.add('tb', 'ab');
    function rng(k, l) { return '<label class="ab-rl"><span>' + l + '</span><b data-b="' + k + '"></b></label><div class="tb-rng"><button type="button" class="tb-pm" data-r="' + k + '" data-d="-1" aria-label="Down">−</button><input type="range" class="rng-neu" data-r="' + k + '"><button type="button" class="tb-pm" data-r="' + k + '" data-d="1" aria-label="Up">+</button></div>'; }
    host.innerHTML = '<div class="card"><div class="ab-pre six" role="group" aria-label="Problem">' + D.items.map(function (q, i) { return '<button type="button" data-i="' + i + '">' + icon(q.icon) + '<span>' + esc(q.label) + '</span></button>'; }).join('') + '</div>' + rng('a', '<em></em>: the problem') + '<div class="ab-ex"></div>' + rng('m', '<em></em>: what the gas shows') + '<div class="ab-o" aria-live="polite"></div></div>' + note(D);
    r = $('input[data-r="a"]', host); m = $('input[data-r="m"]', host);
    function met() { return x.id === 'mac' || x.id === 'mal'; }
    function draw() {
      var v = +r.value, e = expect(x.id, v), lo = Math.round(e[0]), hi = Math.round(e[1]), g = +m.value, st = g < lo ? 'lo' : g > hi ? 'hi' : 'ok', p = met() ? ph(g, v) : ph(v, g);
      $('[data-b="a"]', host).textContent = v; $('[data-b="m"]', host).textContent = g; var w = m.max - m.min, L = (lo - m.min) / w * 100, W = (hi - lo) / w * 100;
      $('.ab-ex', host).innerHTML = '<p><b>' + x.rule + '</b> Expect <strong>' + lo + ' to ' + hi + '</strong></p><div class="ab-bd" aria-hidden="true"><i style="left:' + L.toFixed(1) + '%;width:' + Math.max(2, W).toFixed(1) + '%"></i><u class="' + st + '" style="left:' + clamp((g - m.min) / w * 100, 0, 100).toFixed(1) + '%"></u></div>';
      $('.ab-o', host).innerHTML = verdict(st === 'ok' ? 'normal' : 'severe', (st === 'ok' ? 'Fits' : st === 'lo' ? 'Lower than it should be' : 'Higher than it should be') + ' (pH ' + p.toFixed(2) + ').', x.text[st]);
    }
    function pick(i) { x = D.items[i]; press($$('.ab-pre button', host), function (b) { return +b.dataset.i === i; }); r.min = x.min; r.max = x.max; r.value = x.start; m.min = x.m[0]; m.max = x.m[1]; m.value = x.m[2]; var n = met() ? ['HCO₃⁻', 'PaCO₂'] : ['PaCO₂', 'HCO₃⁻']; $$('em', host).forEach(function (e, k) { e.textContent = n[k]; }); r.setAttribute('aria-label', n[0]); m.setAttribute('aria-label', n[1]); draw(); }
    [r, m].forEach(function (q) { q.addEventListener('input', draw); });
    on(host, '.tb-pm', function (b) { var q = b.dataset.r === 'a' ? r : m; q.value = +q.value + +b.dataset.d; draw(); });
    on(host, '.ab-pre button', function (b) { pick(+b.dataset.i); }); pick(0);
  }

  /* ---------------------------------------------------------------- gap */
  function Gap(host, data) {
    var D = data.abgap, v = {}, F = [['na', 'Na⁺', 120, 160, 1], ['cl', 'Cl⁻', 80, 125, 1], ['hco3', 'HCO₃⁻', 4, 40, 1], ['alb', 'Albumin', 1, 4.5, 0.1]], say = '';
    host.classList.add('tb', 'ab');
    host.innerHTML = '<div class="card"><div class="ab-pre" role="group" aria-label="Load a patient">' + D.presets.map(function (q, i) { return '<button type="button" data-i="' + i + '">' + icon(q.icon) + '<span>' + esc(q.label) + '</span></button>'; }).join('') + '</div><div class="ab-gp"><div class="ab-cl"></div><div class="ab-gr"></div></div><div class="ab-in">' + F.map(function (f) { return '<div><small>' + f[1] + '</small><span><button type="button" data-f="' + f[0] + '" data-d="-1" aria-label="' + f[1] + ' down">−</button><b data-v="' + f[0] + '"></b><button type="button" data-f="' + f[0] + '" data-d="1" aria-label="' + f[1] + ' up">+</button></span></div>'; }).join('') + '</div><div class="ab-o" aria-live="polite"></div></div>' + note(D);
    function draw() {
      var g = v.na - v.cl - v.hco3, add = Math.max(0, 2.5 * (4 - v.alb)), cg = g + add, H = 190, k = H / Math.max(v.na, v.cl + v.hco3), hB = v.hco3 * k, hC = v.cl * k, hG = Math.max(0, g) * k, hA = add * k, dg = cg - 12, db = 24 - v.hco3, dr = db > 0 ? dg / db : 0;
      $('.ab-cl', host).innerHTML = '<svg viewBox="0 0 190 226" aria-hidden="true"><rect x="8" y="' + (208 - v.na * k) + '" width="76" height="' + v.na * k + '" rx="6" fill="#f59f00"/><text x="46" y="112" fill="#3b2500">Na⁺</text><rect x="100" y="' + (208 - hC) + '" width="82" height="' + hC + '" rx="4" fill="#2f9e44"/><text x="141" y="' + (212 - hC / 2) + '" fill="#fff">Cl⁻</text><rect x="100" y="' + (208 - hC - hB) + '" width="82" height="' + hB + '" fill="#1971c2"/>' + (hB > 13 ? '<text x="141" y="' + (213 - hC - hB / 2) + '" fill="#fff">HCO₃⁻</text>' : '') + '<rect x="100" y="' + (208 - hC - hB - hG) + '" width="82" height="' + hG + '" rx="4" fill="' + (cg > 12.05 ? '#e03131' : '#adb5bd') + '"/>' + (hG > 13 ? '<text x="141" y="' + (213 - hC - hB - hG / 2) + '" fill="' + (cg > 12.05 ? '#fff' : '#212529') + '">gap</text>' : '') + '<text x="46" y="223" class="s">plus</text><text x="141" y="223" class="s">minus</text></svg>';
      function rw(l, x, c) { return '<div' + (c ? ' class="' + c + '"' : '') + '><small>' + l + '</small><b>' + x + '</b></div>'; }
      $('.ab-gr', host).innerHTML = rw('Gap = Na⁺ − Cl⁻ − HCO₃⁻', g) + rw('Low albumin: add', '+' + add.toFixed(1)) + rw('True gap', cg.toFixed(1), cg > 12.05 ? 'bad' : '') + rw('Delta ratio', cg > 12.05 && db > 0 ? dr.toFixed(1) : '–');
      F.forEach(function (f) { $('[data-v="' + f[0] + '"]', host).textContent = f[0] === 'alb' ? v.alb.toFixed(1) : v[f[0]]; });
      var hi = cg > 12.05, low = v.hco3 < 22, t = hi ? (low ? (dr < 0.795 ? ['critical', 'High gap, and bicarbonate is lost too.', 'Ratio under about 0.8: a second acidosis without a gap.'] : dr > 2 ? ['critical', 'High gap, plus an alkalosis.', 'Ratio over 2: HCO₃⁻ is higher than it should be. Vomiting? COPD?'] : ['severe', 'High gap: an extra acid.', 'Ratio about 1 to 2: the gap explains it all.']) : ['severe', 'High gap, but HCO₃⁻ is not low.', 'An acid <b>and</b> a base problem hide each other.']) : cg < 3 ? ['severe', 'Gap far too low.', 'Check the numbers and repeat the labs. A real low gap is rare: ask.'] : low ? ['moderate', 'No extra acid.', 'Bicarbonate was lost, or chloride came in. (Low CO₂ for days also lowers it.)'] : v.hco3 > 26 ? ['moderate', 'Normal gap, but HCO₃⁻ is high.', 'Think vomiting, a diuretic, or an old high CO₂.'] : ['normal', 'Normal gap.', ''];
      $('.ab-o', host).innerHTML = verdict(t[0], t[1], t[2] + (say ? ' ' + say : ''));
    }
    function load(i) { var q = D.presets[i]; for (var k in q.v) v[k] = q.v[k]; say = q.say; press($$('.ab-pre button', host), function (b) { return +b.dataset.i === i; }); draw(); }
    on(host, '.ab-pre button', function (b) { load(+b.dataset.i); });
    on(host, '.ab-in button', function (b) { var f = F.filter(function (q) { return q[0] === b.dataset.f; })[0], s = f[0] === 'alb' ? 0.5 : 1; v[f[0]] = Math.round(clamp(v[f[0]] + s * b.dataset.d, f[2], f[3]) * 10) / 10; say = ''; press($$('.ab-pre button', host), function () { return false; }); draw(); });
    load(0);
  }

  /* ---------------------------------------------------------------- potassium and calcium */
  function Shift(host, data) {
    var D = data.abshift, r, last;
    host.classList.add('tb', 'ab');
    host.innerHTML = '<div class="card"><div class="ab-sh"></div><p class="ab-leg"><span class="k">K⁺</span>potassium <span class="h">H⁺</span>acid <span class="c">Ca</span>free calcium</p><label class="ab-rl"><span>Slide the pH</span><b></b></label><div class="tb-rng"><button type="button" class="tb-pm" data-d="-0.05" aria-label="pH down">−</button><input type="range" class="rng-neu" min="6.9" max="7.7" step="0.01" value="7.4" aria-label="pH"><button type="button" class="tb-pm" data-d="0.05" aria-label="pH up">+</button></div><div class="ab-o" aria-live="polite"></div></div>' + note(D);
    r = $('input', host);
    function sign(x, y, t, c) { return '<g style="transform:translate(' + x + 'px,' + y + 'px)"><circle r="11" fill="' + c + '" stroke="#fff" stroke-width="1.5"/><text y="4">' + t + '</text></g>'; }
    function draw() {
      var p = +r.value, t = clamp((7.4 - p) / 0.5, -0.6, 1), i, o = '<rect width="320" height="190" rx="14" fill="#fdecec"/><rect x="6" y="14" width="166" height="162" rx="44" fill="#fff3d6" stroke="#e0a83a" stroke-width="4"/><text x="88" y="36" class="t">cell</text><text x="246" y="20" class="t">blood</text>';
      var out = Math.round(clamp(2 + 5 * t, 0, 7)), hn = Math.round(clamp(3 + 5 * t, 0, 8)), IN = [[40, 66], [70, 58], [102, 64], [134, 70], [38, 98], [68, 92], [100, 96], [132, 102], [70, 124]], OUT = [[196, 52], [226, 40], [196, 84], [226, 72], [196, 116], [226, 104], [258, 48]], HI = [[44, 130], [98, 128], [128, 132], [60, 154], [90, 156], [118, 158], [143, 154], [32, 152]];
      for (i = 0; i < 9; i++) { var q = i < out && i < 7 ? OUT[i] : IN[i]; o += sign(q[0], q[1], 'K⁺', '#d9480f'); }
      for (i = 0; i < 8; i++) { var h = i < hn ? HI[i] : [190 + (i % 3) * 26, 150]; if (i < hn) o += sign(h[0], h[1], 'H⁺', '#5c7c0a'); }
      var fr = Math.round(clamp(3 + 3 * t, 1, 6)), AL = [[262, 142], [284, 136], [306, 144], [264, 162], [286, 166], [306, 164]], FR = [[288, 44], [306, 66], [284, 82], [306, 100], [262, 84], [272, 110]];
      o += '<ellipse cx="284" cy="152" rx="35" ry="26" fill="#ced4da" stroke="#868e96" stroke-width="2"/><text x="212" y="172" class="s">albumin</text><text x="212" y="184" class="s">holds calcium</text>';
      for (i = 0; i < 6; i++) { var a = i < fr ? FR[i] : AL[i]; o += sign(a[0], a[1], 'Ca', '#1971c2'); }
      var svg = $('svg', host); if (!svg) $('.ab-sh', host).innerHTML = '<svg viewBox="0 0 320 190" aria-hidden="true">' + o + '</svg>'; else svg.innerHTML = o;
      $('.ab-rl b', host).textContent = p.toFixed(2); var b = D.bands.filter(function (q) { return p <= q.to + 0.001; })[0]; r.setAttribute('aria-valuetext', p.toFixed(2) + ', ' + b.head);
      if (b !== last) { last = b; $('.ab-o', host).innerHTML = verdict(b.sev, b.head, b.text) + '<div class="tb-row do">' + icon('check') + '<p><b>You:</b> ' + b.do + '</p></div>'; }
    }
    r.addEventListener('input', draw); on(host, '.tb-pm', function (b) { r.value = +r.value + +b.dataset.d; draw(); }); draw();
  }

  /* ---------------------------------------------------------------- ventilator match */
  function ventCO2(D, rr, vt) { var B = D.before; return B.co2 * B.rr * (B.vt - D.dead) / (rr * (vt - D.dead)); }
  function Vent(host, data) {
    var D = data.abvent, rr = D.start.rr, vt = D.start.vt, B = D.before;
    host.classList.add('tb', 'ab');
    host.innerHTML = '<div class="card"><p class="ab-who">' + D.who + '</p><div class="ab-vb"><div><small>Before the tube</small><b>' + (B.rr * B.vt / 1000).toFixed(1) + ' L/min</b><i>' + B.rr + ' breaths, ' + B.vt + ' mL</i></div><div class="v"><small>The ventilator</small><b></b><i></i></div></div><div class="ab-br" aria-hidden="true"></div>' +
      '<div class="ab-in two"><div><small>Rate</small><span><button type="button" data-k="rr" data-d="-2" aria-label="Rate down">−</button><b data-v="rr"></b><button type="button" data-k="rr" data-d="2" aria-label="Rate up">+</button></span></div><div><small>Breath, mL</small><span><button type="button" data-k="vt" data-d="-35" aria-label="Breath smaller">−</button><b data-v="vt"></b><button type="button" data-k="vt" data-d="35" aria-label="Breath bigger">+</button></span></div></div><div class="ab-gs"></div><div class="ab-o" aria-live="polite"></div></div>' + note(D);
    function wave(n, h, c) { var o = '', w = 300 / n, i; for (i = 0; i < n; i++) o += 'M' + (i * w).toFixed(1) + ' 34q' + (w * 0.25).toFixed(1) + ' ' + (-h).toFixed(1) + ' ' + (w * 0.5).toFixed(1) + ' 0'; return '<path d="' + o + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>'; }
    function draw() {
      var c = Math.round(ventCO2(D, rr, vt)), p = r2(ph(c, D.hco3)), mv = rr * vt / 1000; $('.v b', host).textContent = mv.toFixed(1) + ' L/min'; $('.v i', host).textContent = rr + ' breaths, ' + vt + ' mL'; $('[data-v="rr"]', host).textContent = rr; $('[data-v="vt"]', host).textContent = vt;
      $('.ab-br', host).innerHTML = '<svg viewBox="0 0 300 42">' + wave(Math.round(B.rr / 3), B.vt / 11, '#adb5bd') + '</svg><small>gray: his own breaths, 20 seconds</small><svg viewBox="0 0 300 42">' + wave(Math.round(rr / 3), vt / 11, p < 6.9 ? '#e03131' : p < 7 ? '#e8590c' : '#2f9e44') + '</svg>';
      $('.ab-gs', host).innerHTML = strip({ co2: c, hco3: D.hco3, o2: 140, on: 'FiO₂ 0.6' }).replace(/<div class="">(?=<small>PaO₂)/, '<div class="dim">');
      $('.ab-o', host).innerHTML = p < 6.9 ? verdict('critical', 'His heart can stop.', '“Normal” settings trap the CO₂ he was blowing off.') : p < 7 ? verdict('severe', 'Still too slow.', 'pH was 7.09 before the tube. More breaths.') : verdict('normal', 'Close to his own breathing.', 'Gas in 15–30 minutes. <b>Watch that he breathes all the way out.</b>' + (vt > 560 ? ' This breath is over 8 mL/kg: only for a short time, per provider.' : ''));
    }
    on(host, '[data-k]', function (b) { var d = +b.dataset.d; if (b.dataset.k === 'rr') rr = clamp(rr + d, 8, D.maxRR); else vt = clamp(vt + d, 350, 630); draw(); }); draw();
  }

  S.register('abseesaw', Seesaw, 'abseesaw'); S.register('abfour', Four, 'abfour'); S.register('abgas', Gas, 'abgas'); S.register('abcomp', Comp, 'abcomp'); S.register('abgap', Gap, 'abgap'); S.register('abshift', Shift, 'abshift'); S.register('abvent', Vent, 'abvent');
  window.AcidBaseUI = { ph: ph, expect: expect, ventCO2: ventCO2, saw: saw };
})();
