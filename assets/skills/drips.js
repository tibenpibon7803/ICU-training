/*!
 * DripsUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/drip-calculations.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js; styles in drips.css. All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * SHARED SHAPES
 *   unit  'mcg/kg/min' | 'mcg/min' | 'mg/h' | 'units/h' | 'units/kg/h' | 'units/min' | 'mcg/h'
 *   bag   { amt, u:'mg'|'mcg'|'units', vol (mL) }
 *
 * DATA FORMAT  (? = optional)
 *   drflow   { types:[{label (unit), drug, unit, dose, kg?, bag} | {label:'mL/h', fluid:{vol, h}}] }     one picture + the 3 steps
 *   drlab    { drugs:[{id, name, unit, bags:[bag], lo, hi, min, max, step, start, dec, range (text), note (html), gen:[doses]}] }
 *   drtrap   { items:[{label, title, order (html), right:{label, unit, dose, kg?, bag}, wrong:{…}, fix (html)}] }   bars are computed
 *   drorder  { parts:[{label, text, vague (true = missing in the vague order)}], note? (html) }
 *   drtitr   { name, order (html), bag, start, step, every (min), max, goal:[lo, hi], rounds:[{time, map, since (min since last change),
 *              dose? (dose already running when the round opens), cue (html), answer:'up'|'hold'|'down'|'check'|'call',
 *              why:{up, hold, down, check, call} (html)}], summary (html) }
 *   drdead   { conc (mcg/mL), note (html) }
 *   drdrops  { note (html) }
 *   drgen    { note (html) }      uses the drug list of drlab
 *
 * PUBLIC: window.DripMath = pure functions, no DOM (tested by script); window.DripsUI = { make }
 */
(function () {
  'use strict';

  /* ============================================================ the math (no DOM) */
  function parse(unit) { var p = unit.split('/'); return { m: p[0], kg: p.length === 3, t: p[p.length - 1] }; }
  function rnd(x, d) { var k = Math.pow(10, d); return Math.round((x + 1e-9) * k) / k; }
  function r1(x) { return rnd(x, 1); }
  function lbToKg(lb) { return r1(lb / 2.2); }
  function amtIn(bag, m) { return bag.u === m ? bag.amt : bag.u === 'mg' && m === 'mcg' ? bag.amt * 1000 : bag.u === 'mcg' && m === 'mg' ? bag.amt / 1000 : NaN; }
  function conc(bag, m) { return amtIn(bag, m) / bag.vol; }
  function perHour(unit, dose, kg) { var p = parse(unit); return dose * (p.kg ? kg : 1) * (p.t === 'min' ? 60 : 1); }
  function rate(unit, dose, bag, kg) { return perHour(unit, dose, kg) / conc(bag, parse(unit).m); }
  function dose(unit, mlh, bag, kg) { var p = parse(unit); return mlh * conc(bag, p.m) / (p.t === 'min' ? 60 : 1) / (p.kg ? kg : 1); }
  function gtt(mlh, factor) { return mlh * factor / 60; }
  function fmt(n) { var a = Math.abs(n), d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : 3; return Number(n.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: 3 }); }
  function bagText(b) { return fmt(b.amt) + ' ' + b.u + ' / ' + b.vol + ' mL'; }
  function s(t, k) { return '<s class="dr-x dr-x' + k + '">' + t + '</s>'; }
  function v(n, u) { return '<span class="dr-v">' + fmt(n) + (u ? ' ' + u : '') + '</span>'; }
  function box(h) { return '<span class="dr-r">' + h + '</span>'; }
  // the same three steps for every drug; reverse = pump rate back to dose
  function steps(o) {
    var p = parse(o.unit), a = amtIn(o.bag, p.m), c = a / o.bag.vol, H = p.m + '/h', out = [], h, x;
    out.push({ t: 'Find the concentration', h: (o.bag.u !== p.m ? '<div>' + v(o.bag.amt, o.bag.u) + ' = ' + v(a, p.m) + '</div>' : '') + '<div>' + v(a, p.m) + ' ÷ ' + v(o.bag.vol, 'mL') + ' = ' + box(fmt(c) + ' ' + p.m + '/mL') + '</div>' });
    if (!o.reverse) {
      h = perHour(o.unit, o.dose, o.kg);
      x = '<span class="dr-v">' + fmt(o.dose) + ' ' + p.m + (p.kg ? '/' + s('kg', 1) : '') + '/' + (p.t === 'min' ? s('min', 2) : 'h') + '</span>' +
        (p.kg ? ' × <span class="dr-v">' + fmt(o.kg) + ' ' + s('kg', 1) + '</span>' : '') + (p.t === 'min' ? ' × <span class="dr-v">60 ' + s('min', 2) + '/h</span>' : '');
      out.push({ t: 'Line up the units', h: '<div>' + (p.kg || p.t === 'min' ? x + ' = ' + box(fmt(h) + ' ' + H) : box(fmt(h) + ' ' + H) + ' Already per hour, no kg.') + '</div>' });
      out.push({ t: 'Do the math', h: '<div><span class="dr-v">' + fmt(h) + ' ' + s(p.m, 3) + '/h</span> ÷ <span class="dr-v">' + fmt(c) + ' ' + s(p.m, 3) + '/mL</span> = ' + box(fmt(r1(h / c)) + ' mL/h') + '</div>' });
    } else {
      h = o.mlh * c; x = dose(o.unit, o.mlh, o.bag, o.kg);
      out.push({ t: 'Line up the units', h: '<div><span class="dr-v">' + fmt(o.mlh) + ' ' + s('mL', 3) + '/h</span> × <span class="dr-v">' + fmt(c) + ' ' + p.m + '/' + s('mL', 3) + '</span> = ' + box(fmt(h) + ' ' + H) + '</div>' });
      out.push({ t: 'Do the math', h: '<div>' + (p.kg || p.t === 'min' ? v(h, H) + (p.t === 'min' ? ' ÷ ' + v(60, 'min') : '') + (p.kg ? ' ÷ ' + v(o.kg, 'kg') : '') + ' = ' : 'Already per hour: ') + box(fmt(rnd(x, o.dec == null ? 3 : o.dec)) + ' ' + o.unit) + '</div>' });
    }
    return out;
  }
  function stepsHTML(list) {
    return '<ol class="dr-steps">' + list.map(function (x, i) { return '<li><i>' + (i + 1) + '</i><div><b>' + x.t + '</b>' + x.h + '</div></li>'; }).join('') + '</ol>';
  }

  /* ---------- random problems. kinds: rate, dose, lb, drops, time */
  function make(kind, drugs, rand) {
    rand = rand || Math.random;
    function pick(a) { return a[Math.floor(rand() * a.length)]; }
    if (kind === 'mix') kind = pick(['rate', 'rate', 'dose', 'dose', 'lb', 'drops', 'time']);
    var q = { kind: kind, near: [] }, d, b, kg, x, m, vol, h;
    if (kind === 'drops') {
      m = pick([50, 60, 75, 80, 100, 120, 125, 150]); x = pick([10, 15, 20, 60]);
      q.q = 'Gravity line, no pump. Run <b>' + m + ' mL/h</b> with <b>' + x + ' gtt/mL</b> tubing. How many drops per minute?';
      q.unit = 'gtt/min'; q.dec = 0; q.exact = gtt(m, x); q.ans = Math.round(q.exact + 1e-9); q.tol = 1.0001;
      q.near.push([m * x, 'That is drops per <b>hour</b>. Divide by 60.']); q.near.push([m / 60, 'That is mL per minute. Multiply by the tubing’s gtt/mL.']);
      q.steps = [{ t: 'Per minute', h: '<div>' + v(m, 'mL/h') + ' ÷ ' + v(60) + ' = ' + box(fmt(m / 60) + ' mL/min') + '</div>' }, { t: 'Times the drop factor', h: '<div>' + v(m / 60, 'mL/min') + ' × ' + v(x, 'gtt/mL') + ' = ' + box(fmt(q.ans) + ' gtt/min') + '</div>' }];
      return q;
    }
    if (kind === 'time') {
      m = pick([12.5, 20, 25, 30, 40, 50, 75, 80, 125]); vol = pick([50, 100, 150, 200, 250, 500]);
      while (vol / m < 1 || vol / m > 16) vol = pick([50, 100, 150, 200, 250, 500]);
      q.q = 'The bag has <b>' + vol + ' mL</b> left. The pump runs at <b>' + m + ' mL/h</b>. How many hours until it is empty?';
      q.unit = 'hours'; q.dec = 1; q.exact = vol / m; q.ans = r1(q.exact); q.tol = 0.1001;
      q.near.push([m / vol, 'Upside down. It is mL left ÷ mL per hour.']);
      q.steps = [{ t: 'mL left ÷ mL per hour', h: '<div><span class="dr-v">' + vol + ' ' + s('mL', 3) + '</span> ÷ <span class="dr-v">' + fmt(m) + ' ' + s('mL', 3) + '/h</span> = ' + box(fmt(q.ans) + ' h') + '</div>' }];
      return q;
    }
    d = pick(kind === 'lb' ? drugs.filter(function (z) { return parse(z.unit).kg; }) : drugs); b = pick(d.bags); x = pick(d.gen);
    kg = kind === 'lb' ? pick([50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110]) : pick([52, 58, 60, 64, 68, 70, 72, 75, 80, 84, 88, 90, 95, 100, 110]);
    var P = parse(d.unit), lb = Math.round(kg * 2.2);
    q.drug = d.id; q.bag = b; q.kg = P.kg ? kg : null; q.lb = kind === 'lb' ? lb : null; q.dose = x;
    var head = '<b>' + d.name + '</b>, bag ' + bagText(b) + '.' + (P.kg ? ' Weight <b>' + (kind === 'lb' ? lb + ' lb' : kg + ' kg') + '</b>.' : '');
    var ex = rate(d.unit, x, b, kg);
    if (kind === 'dose') {
      m = r1(ex); q.mlh = m;
      q.q = head + ' The pump runs at <b>' + fmt(m) + ' mL/h</b>. What is the dose?';
      q.unit = d.unit; q.dec = d.dec; q.exact = dose(d.unit, m, b, kg); q.ans = rnd(q.exact, d.dec); q.tol = q.exact * 0.03 + 1e-6;
      if (P.t === 'min') q.near.push([q.exact * 60, 'That is the dose per <b>hour</b>. Divide by 60 min.']);
      if (P.kg) q.near.push([q.exact * kg, 'You left out the weight. Divide by the kg.']);
      if (b.u === 'mg' && P.m === 'mcg') q.near.push([q.exact / 1000, 'Bag in mg, order in mcg: multiply by 1,000.']);
      q.steps = steps({ unit: d.unit, mlh: m, bag: b, kg: kg, reverse: true, dec: d.dec });
    } else {
      q.q = head + ' Order: <b>' + fmt(x) + ' ' + d.unit + '</b>. What is the pump rate?';
      q.unit = 'mL/h'; q.dec = 1; q.exact = ex; q.ans = r1(ex); q.tol = Math.max(ex * 0.01, 0.1) + 1e-6;
      if (kind === 'lb') q.near.push([ex * 2.2, 'You used pounds. Divide by 2.2 to get kg first.']);
      if (P.t === 'min') q.near.push([ex / 60, 'That is mL per <b>minute</b>. The order says per minute, the pump per hour: × 60.']);
      if (P.kg) q.near.push([ex / kg, 'You left out the weight. The order says <b>per kg</b>.']);
      if (b.u === 'mg' && P.m === 'mcg') q.near.push([ex * 1000, 'Bag in mg, order in mcg: multiply the bag by 1,000.']);
      d.bags.forEach(function (o) { if (o !== b) q.near.push([rate(d.unit, x, o, kg), 'That fits the <b>other</b> bag strength. Read the label again.']); });
      q.steps = steps({ unit: d.unit, dose: x, bag: b, kg: kg });
      if (kind === 'lb') q.steps.unshift({ t: 'Pounds to kg first', h: '<div>' + v(lb, 'lb') + ' ÷ ' + v(2.2) + ' = ' + box(fmt(kg) + ' kg') + '</div>' });
    }
    return q;
  }
  function check(q, n) {
    if (Math.abs(n - q.exact) <= q.tol || Math.abs(n - q.ans) <= q.tol) return { ok: true };
    for (var i = 0; i < q.near.length; i++) if (q.near[i][0] > 0 && Math.abs(n / q.near[i][0] - 1) < 0.02) return { ok: false, hint: q.near[i][1] };
    var k = n / q.exact;
    if (n > 0 && (Math.abs(k - 10) < 0.2 || Math.abs(k - 0.1) < 0.002)) return { ok: false, hint: 'Ten times off. Look at the <b>decimal point</b>.' };
    return { ok: false, hint: 'Go step by step: concentration, units, then divide.' };
  }
  window.DripMath = { parse: parse, rnd: rnd, r1: r1, lbToKg: lbToKg, conc: conc, perHour: perHour, rate: rate, dose: dose, gtt: gtt, fmt: fmt, steps: steps, make: make, check: check };

  /* ============================================================ the components */
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('DripsUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function chips(list, cls, label) {
    return '<div class="dr-chips" role="group" aria-label="' + esc(label) + '">' + list.map(function (x, i) { return '<button type="button" class="chip-b ' + cls + '" data-i="' + i + '" aria-pressed="false">' + esc(x) + '</button>'; }).join('') + '</div>';
  }
  function on(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(+b.dataset.i, b); }); }); }
  function verd(sev, ic, html) { return '<p class="dr-verd" style="' + sevVars(sev) + '">' + icon(ic) + '<span>' + html + '</span></p>'; }
  // slider with - / + buttons; o = {id, label, min, max, step, val}
  function slider(o) {
    return '<div class="dr-sl" data-s="' + o.id + '"><div class="dr-slh"><label for="' + o.id + '">' + o.label + '</label><output class="dr-out"></output></div><div class="dr-band" aria-hidden="true"><i></i></div>' +
      '<div class="dr-slr"><button type="button" class="dr-pm" data-d="-1" aria-label="Less: ' + esc(o.label) + '">−</button><input type="range" class="rng-neu" id="' + o.id + '" min="' + o.min + '" max="' + o.max + '" step="' + o.step + '" value="' + o.val + '"><button type="button" class="dr-pm" data-d="1" aria-label="More: ' + esc(o.label) + '">+</button></div></div>';
  }
  function wire(root, fn) {
    $$('.dr-sl', root).forEach(function (w) {
      var r = $('input', w); r.addEventListener('input', fn);
      $$('.dr-pm', w).forEach(function (b) { b.addEventListener('click', function () { r.value = +r.value + (+b.dataset.d) * +r.step; fn(); }); });
    });
  }
  function out(root, id, html) { $('[data-s="' + id + '"] .dr-out', root).innerHTML = html; }

  /* ------------------------------------------------------------ 1) one picture */
  function flowSVG(t) {
    var f = t.fluid, ord = f ? [fmt(f.vol) + ' mL', 'over ' + f.h + ' h'] : [fmt(t.dose), t.unit], bag = f ? [fmt(f.vol), 'mL'] : [fmt(t.bag.amt) + ' ' + t.bag.u, 'in ' + t.bag.vol + ' mL'];
    var ml = f ? f.vol / f.h : rate(t.unit, t.dose, t.bag, t.kg);
    return '<svg class="dr-svg" viewBox="0 0 360 172" role="img" aria-label="Order ' + esc(ord.join(' ')) + ', bag ' + esc(bag.join(' ')) + ', pump ' + fmt(r1(ml)) + ' mL per hour">' +
      '<rect class="dr-clip" x="6" y="26" width="104" height="100" rx="10"/><rect class="dr-clip2" x="38" y="17" width="40" height="17" rx="6"/><text class="dr-big" x="58" y="74" text-anchor="middle">' + ord[0] + '</text><text class="dr-mid" x="58" y="96" text-anchor="middle">' + ord[1] + '</text>' + (t.kg ? '<text class="dr-sm" x="58" y="116" text-anchor="middle">weight ' + t.kg + ' kg</text>' : '') +
      '<path class="dr-arr" d="M116 76h14m-6-6l7 6-7 6"/>' +
      '<path class="dr-hook" d="M184 26V12a6 6 0 0 1 12 0"/><path class="dr-bag" d="M150 26h72a8 8 0 0 1 8 8v74c0 12-10 18-20 18h-48c-10 0-20-6-20-18V34a8 8 0 0 1 8-8z"/><path class="dr-liq" d="M146 52h80v56c0 9-8 14-16 14h-48c-8 0-16-5-16-14z"/><text class="dr-big dr-b2" x="186" y="82" text-anchor="middle">' + bag[0] + '</text><text class="dr-mid" x="186" y="103" text-anchor="middle">' + bag[1] + '</text>' +
      '<path class="dr-tube" d="M186 126v10c0 10 20 8 40 8s22-14 22-36 0-22 10-22"/><path class="dr-flow" d="M186 126v10c0 10 20 8 40 8s22-14 22-36 0-22 10-22"/>' +
      '<rect class="dr-pump" x="256" y="26" width="98" height="100" rx="12"/><rect class="dr-scr" x="264" y="38" width="82" height="54" rx="6"/><text class="dr-lcd" x="305" y="66" text-anchor="middle">' + fmt(r1(ml)) + '</text><text class="dr-lcd2" x="305" y="84" text-anchor="middle">mL/h</text><circle class="dr-btn1" cx="282" cy="109" r="7"/><circle class="dr-btn2" cx="305" cy="109" r="7"/><circle class="dr-btn3" cx="328" cy="109" r="7"/>' +
      '<text class="dr-cap" x="58" y="164" text-anchor="middle">1 Order</text><text class="dr-cap" x="186" y="164" text-anchor="middle">2 Bag</text><text class="dr-cap" x="305" y="164" text-anchor="middle">3 Pump</text></svg>';
  }
  function Flow(host, data) {
    var D = data.drflow;
    host.classList.add('dr');
    host.innerHTML = '<div class="card">' + chips(D.types.map(function (t) { return t.label; }), 'dr-ty', 'Dose unit') + '<div class="dr-two"><div class="dr-pic"></div><div class="dr-det" aria-live="polite"></div></div></div>';
    function show(i) {
      var t = D.types[i], p = t.fluid ? { kg: false, t: 'h', m: '' } : parse(t.unit), mg = !t.fluid && t.bag.u === 'mg' && p.m === 'mcg';
      pressed($$('.dr-ty', host), function (b) { return +b.dataset.i === i; });
      $('.dr-pic', host).innerHTML = '<p class="dr-ex">' + esc(t.drug) + '</p>' + flowSVG(t) + '<ul class="dr-ask">' +
        [['kg in the order?', '× weight', p.kg], ['min in the order?', '× 60', p.t === 'min'], ['mg bag, mcg order?', '× 1,000', mg]].map(function (a) { return '<li class="' + (a[2] ? 'on' : '') + '"><small>' + a[0] + '</small><b>' + (a[2] ? a[1] : 'no') + '</b></li>'; }).join('') + '</ul>';
      $('.dr-det', host).innerHTML = stepsHTML(t.fluid ? [
        { t: 'Find the concentration', h: '<div>Plain fluid. Nothing to find.</div>' },
        { t: 'Line up the units', h: '<div>You need ' + box('mL') + ' and ' + box('hours') + '. Minutes? Divide by 60.</div>' },
        { t: 'Do the math', h: '<div>' + v(t.fluid.vol, 'mL') + ' ÷ ' + v(t.fluid.h, 'h') + ' = ' + box(fmt(r1(t.fluid.vol / t.fluid.h)) + ' mL/h') + '</div>' }] : steps(t));
    }
    on(host, '.dr-ty', show); show(0);
  }

  /* ------------------------------------------------------------ 2) drip lab */
  function Lab(host, data) {
    var D = data.drlab, d, bi = 0, rev = false, lbs = false, kg = 80, dv, mlh, id = U.uid('dr');
    host.classList.add('dr');
    host.innerHTML = '<div class="card dr-lab"><div class="dr-ctl"><label class="dr-lb" for="' + id + 'd">Drug</label><select class="dr-sel" id="' + id + 'd">' + D.drugs.map(function (x, i) { return '<option value="' + i + '">' + esc(x.name + ' (' + x.unit + ')') + '</option>'; }).join('') + '</select><div class="dr-bags"></div>' +
      '<div class="seg seg-sm dr-mode" role="group" aria-label="Direction"><button type="button" class="seg-b" data-i="0"><b>Dose → mL/h</b></button><button type="button" class="seg-b" data-i="1"><b>mL/h → dose</b></button></div><div class="dr-w"></div><div class="dr-dose"></div></div>' +
      '<div class="dr-res"><div class="dr-screen" aria-live="polite"></div><div class="dr-say" aria-live="polite"></div><details class="dr-math"><summary>Show the math</summary><div class="dr-mb"></div></details></div></div>';
    function wk() { return lbs ? lbToKg(+$('#' + id + 'w', host).value) : +$('#' + id + 'w', host).value; }
    function drug(i) {
      d = D.drugs[i]; bi = 0; dv = d.start; mlh = r1(rate(d.unit, dv, d.bags[0], kg));
      $('.dr-bags', host).innerHTML = '<span class="dr-lb">Bag</span>' + chips(d.bags.map(bagText), 'dr-bg', 'Bag');
      on(host, '.dr-bg', function (n) { bi = n; if (rev) build(); else calc(); });
      weight(); build();
    }
    function weight() {
      var w = $('.dr-w', host);
      if (!parse(d.unit).kg) { w.innerHTML = '<p class="dr-now">' + icon('user') + '<span><b>No weight here.</b> The order has no “kg”.</span></p>'; return; }
      w.innerHTML = slider(lbs ? { id: id + 'w', label: 'Weight', min: 88, max: 352, step: 1, val: Math.round(kg * 2.2) } : { id: id + 'w', label: 'Weight', min: 40, max: 160, step: 1, val: Math.round(kg) }) +
        '<div class="dr-chips dr-wu" role="group" aria-label="Weight unit"><button type="button" class="chip-b" data-i="0">kg</button><button type="button" class="chip-b" data-i="1">lb</button></div>';
      pressed($$('.dr-wu button', w), function (b) { return +b.dataset.i === (lbs ? 1 : 0); });
      on(w, '.dr-wu button', function (n) { lbs = n === 1; weight(); if (rev) build(); else calc(); });
      wire(w, function () { if (rev) { kg = wk(); var m = mlh; build(); mlh = m; } else calc(); });
    }
    function maxRate() { return Math.max(1, Math.ceil(rate(d.unit, d.max, d.bags[bi], kg))); }
    function build() {
      var h = $('.dr-dose', host), top = maxRate(), st = top > 60 || d.id === 'vaso' ? 0.5 : 0.1;
      if (rev) mlh = clamp(r1(mlh), st, top);
      h.innerHTML = rev ? slider({ id: id + 'v', label: 'Pump rate', min: st, max: top, step: st, val: mlh }) : slider({ id: id + 'v', label: 'Dose ordered', min: d.min, max: d.max, step: d.step, val: dv });
      wire(h, calc); calc();
    }
    function calc() {
      var P = parse(d.unit), b = d.bags[bi], x = +$('#' + id + 'v', host).value, r, inp = $('#' + id + 'v', host), lo, hi;
      if (P.kg) { kg = wk(); out(host, id + 'w', lbs ? '<b>' + fmt(+$('#' + id + 'w', host).value) + ' lb</b> ÷ 2.2 = <b>' + fmt(kg) + ' kg</b>' : '<b>' + fmt(kg) + ' kg</b>'); }
      if (rev) { mlh = rnd(x, 1); dv = dose(d.unit, mlh, b, kg); r = mlh; out(host, id + 'v', '<b>' + fmt(mlh) + '</b> mL/h'); lo = rate(d.unit, d.lo, b, kg); hi = rate(d.unit, d.hi, b, kg); }
      else { dv = rnd(x, 4); r = r1(rate(d.unit, dv, b, kg)); mlh = r; out(host, id + 'v', '<b>' + fmt(dv) + '</b> ' + d.unit); lo = d.lo; hi = d.hi; }
      var shown = rev ? rnd(dv, d.dec + 1) : dv, mn = +inp.min, mx = +inp.max, band = $('[data-s="' + id + 'v"] .dr-band i', host);
      function pos(z) { return clamp((z - mn) / (mx - mn), 0, 1); }
      $('[data-s="' + id + 'v"] .dr-band', host).style.visibility = 'visible';
      band.style.left = (pos(lo) * 100) + '%'; band.style.width = Math.max(1.5, (pos(hi) - pos(lo)) * 100) + '%';
      pressed($$('.dr-bg', host), function (z) { return +z.dataset.i === bi; });
      pressed($$('.dr-mode button', host), function (z) { return +z.dataset.i === (rev ? 1 : 0); });
      $('.dr-screen', host).innerHTML = '<span class="dr-s1">' + esc(d.name) + '</span><span class="dr-s2"><b>' + (rev ? fmt(shown) : fmt(r)) + '</b> ' + (rev ? d.unit : 'mL/h') + '</span><span class="dr-s3">' + (rev ? fmt(r) + ' mL/h' : fmt(shown) + ' ' + d.unit) + ' · ' + fmt(conc(b, P.m)) + ' ' + P.m + '/mL</span>';
      var tol = 1e-6 + (rev ? d.lo * 0.02 : 0), low = shown < d.lo - tol, high = shown > d.hi + (rev ? d.hi * 0.01 : 1e-6);
      $('.dr-say', host).innerHTML = verd(high ? 'critical' : low ? 'moderate' : 'normal', high || low ? 'warn' : 'check', (high ? '<b>Above' : low ? '<b>Below' : '<b>Inside') + ' the range shown</b> (' + d.range + '). ' + (high ? 'Stop. Recheck the unit, weight, bag and order.' : low ? 'Weaning or starting? Fine if ordered. If not, recheck.' : 'Your order and pump library still decide.')) + '<p class="dr-note">' + d.note + '</p>';
      if (d.id === 'hep' && dv * kg > 1000.5) $('.dr-verd', host).insertAdjacentHTML('afterend', verd('moderate', 'warn', '<b>This is ' + fmt(Math.round(dv * kg)) + ' units/h.</b> For ACS the usual starting maximum is 1,000 units/h.'));
      $('.dr-mb', host).innerHTML = stepsHTML(steps({ unit: d.unit, dose: dv, mlh: mlh, bag: b, kg: kg, reverse: rev, dec: d.dec + 1 }));
    }
    on(host, '.dr-mode button', function (n) { if (rev === (n === 1)) return; rev = n === 1; if (!rev) dv = clamp(rnd(Math.round(dv / d.step) * d.step, 4), d.min, d.max); build(); });
    $('#' + id + 'd', host).addEventListener('change', function () { drug(+this.value); });
    drug(0);
  }

  /* ------------------------------------------------------------ 3) traps: right bar vs wrong bar */
  function Trap(host, data) {
    var D = data.drtrap;
    host.classList.add('dr');
    host.innerHTML = '<div class="card">' + chips(D.items.map(function (x) { return x.label; }), 'dr-tp', 'Trap') + '<div class="dr-tb" aria-live="polite"></div></div>';
    function bar(z, r, w, cls, cut) { return '<div class="dr-bar ' + cls + '"><span>' + icon(cls === 'ok' ? 'check' : 'x') + esc(z.label) + '</span><b>' + fmt(r1(r)) + ' mL/h</b><div class="dr-tr"><i style="width:' + w + '%"></i>' + (cut ? '<em>off the chart »</em>' : '') + '</div></div>'; }
    function show(i) {
      var x = D.items[i], a = rate(x.right.unit, x.right.dose, x.right.bag, x.right.kg), b = rate(x.wrong.unit, x.wrong.dose, x.wrong.bag, x.wrong.kg), k = b / a, top = Math.min(Math.max(a, b), a * 12);
      pressed($$('.dr-tp', host), function (z) { return +z.dataset.i === i; });
      $('.dr-tb', host).innerHTML = '<h3>' + esc(x.title) + '</h3><p>' + x.order + '</p><div class="dr-tg"><div>' + bar(x.right, a, a / top * 100, 'ok') + bar(x.wrong, b, Math.min(100, b / top * 100), 'no', b > top * 1.01) + '</div><p class="dr-k"><b>' + fmt(k >= 10 ? Math.round(k) : rnd(k, 2)) + '×</b> the dose</p></div>' + verd('normal', 'check', x.fix);
    }
    on(host, '.dr-tp', show); show(0);
  }

  /* ------------------------------------------------------------ 4) the complete titration order */
  function Order(host, data) {
    var D = data.drorder;
    host.classList.add('dr');
    host.innerHTML = '<div class="card dr-od"><h3>Is the order complete?</h3><div class="seg seg-sm" role="group" aria-label="Order"><button type="button" class="seg-b" data-i="0"><b>Vague order</b></button><button type="button" class="seg-b" data-i="1"><b>Complete order</b></button></div><ol class="dr-ol" aria-live="polite"></ol><div class="dr-ov"></div></div>';
    function show(i) {
      var miss = 0;
      pressed($$('.seg-b', host), function (b) { return +b.dataset.i === i; });
      $('.dr-ol', host).innerHTML = D.parts.map(function (p, n) { var m = !i && p.vague; if (m) miss++; return '<li class="' + (m ? 'miss' : '') + '"><i>' + (n + 1) + '</i><span><small>' + esc(p.label) + '</small><b>' + (m ? 'missing' : esc(p.text)) + '</b></span></li>'; }).join('');
      $('.dr-ov', host).innerHTML = i ? verd('normal', 'check', '<b>All 7 parts.</b> You can titrate within these limits.') : verd('severe', 'phone', '<b>' + miss + ' parts missing.</b> Don’t guess. Call and get the order fixed.');
    }
    on(host, '.seg-b', show); show(0);
  }

  /* ------------------------------------------------------------ 5) titration trainer */
  function Titr(host, data) {
    var D = data.drtitr, i, cur, hist, first, tried, ACT = [['up', 'Raise one step', 'right'], ['hold', 'Hold', 'clock'], ['down', 'Lower one step', 'left'], ['check', 'Check patient, line, site', 'search'], ['call', 'Call the provider', 'phone']];
    var X0 = 34, W = 312, LO = 40, HI = 95;
    function y(m) { return 118 - (clamp(m, LO, HI) - LO) / (HI - LO) * 108; }
    function graph() {
      var n = D.rounds.length, dx = (W - 24) / (n - 1), pts = hist.map(function (h, k) { return [X0 + 12 + k * dx, y(h)]; });
      return '<svg class="dr-svg dr-graph" viewBox="0 0 352 138" role="img" aria-label="MAP readings: ' + hist.join(', ') + '. Goal ' + D.goal.join(' to ') + '"><rect class="dr-goal" x="' + X0 + '" y="' + y(D.goal[1]) + '" width="' + W + '" height="' + (y(D.goal[0]) - y(D.goal[1])) + '"/><text class="dr-ax" x="' + (X0 - 5) + '" y="' + (y(D.goal[1]) + 4) + '" text-anchor="end">' + D.goal[1] + '</text><text class="dr-ax" x="' + (X0 - 5) + '" y="' + (y(D.goal[0]) + 5) + '" text-anchor="end">' + D.goal[0] + '</text><text class="dr-gt" x="' + (X0 + 5) + '" y="' + (y((D.goal[0] + D.goal[1]) / 2) + 4) + '" text-anchor="start">goal</text>' +
        D.rounds.map(function (r, k) { return '<text class="dr-ax" x="' + (X0 + 12 + k * dx) + '" y="134" text-anchor="middle">' + esc(r.time) + '</text>'; }).join('') +
        '<polyline class="dr-pl" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>' + pts.map(function (p, k) { return '<circle class="dr-pt' + (k === pts.length - 1 ? ' cur' : '') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (k === pts.length - 1 ? 7 : 4.5) + '"/>'; }).join('') + '</svg>';
    }
    function ladder() {
      var a = [], z; for (z = D.start; z <= D.max; z += D.step) a.push(z);
      return '<div class="dr-lad" role="img" aria-label="Dose ' + cur + ' of maximum ' + D.max + ' mcg per minute">' + a.map(function (q) { return '<span class="' + (q === cur ? 'cur' : q < cur ? 'on' : '') + (q === D.max ? ' max' : '') + '"><b>' + q + '</b>' + (q === D.max ? '<small>max</small>' : '') + '</span>'; }).join('') + '</div>';
    }
    host.classList.add('dr');
    host.innerHTML = '<div class="card dr-ti"><div class="dr-tih"><h3>' + esc(D.name) + '</h3><span class="dr-tin"></span></div><p class="dr-or">' + icon('list') + '<span>' + D.order + '</span></p><div class="dr-tg2"><div class="dr-l"></div><div class="dr-rr"></div></div></div>';
    function start() { i = 0; cur = D.start; hist = []; first = 0; open(); }
    function left() {
      var r = D.rounds[Math.min(i, D.rounds.length - 1)];
      $('.dr-l', host).innerHTML = graph() + '<div class="dr-3"><div class="' + (r.map < D.goal[0] ? 'bad' : r.map > D.goal[1] ? 'hi' : 'good') + '"><small>MAP</small><b>' + r.map + '</b></div><div><small>mcg/min</small><b>' + cur + '</b></div><div><small>mL/h</small><b>' + fmt(r1(rate('mcg/min', cur, D.bag))) + '</b></div><div class="' + (r.since < D.every ? 'wait' : '') + '"><small>last change</small><b>' + r.since + ' min</b></div></div>' + ladder();
    }
    function open(focus) {
      var r = D.rounds[i]; tried = false; if (r.dose) cur = r.dose; hist.push(r.map); left();
      $('.dr-tin', host).textContent = (i + 1) + ' / ' + D.rounds.length;
      $('.dr-rr', host).innerHTML = '<p class="dr-cue" tabindex="-1"><b>' + esc(r.time) + '</b> ' + r.cue + '</p><div class="dr-acts" role="group" aria-label="What do you do?">' + ACT.map(function (a) { return '<button type="button" class="dr-act" data-a="' + a[0] + '">' + icon(a[2]) + esc(a[1]) + '</button>'; }).join('') + '</div><div class="dr-fb" aria-live="polite"></div>';
      if (focus) $('.dr-cue', host).focus({ preventScroll: true });
      $$('.dr-act', host).forEach(function (b) { b.addEventListener('click', function () { act(b.dataset.a, b); }); });
    }
    function act(a, b) {
      var r = D.rounds[i], ok = a === r.answer, fb = $('.dr-fb', host);
      if (!ok) { tried = true; b.disabled = true; b.classList.add('no'); fb.innerHTML = '<p class="fb fb-no">' + icon('x') + '<span><b>Not now.</b> ' + r.why[a] + '</span></p>'; return; }
      if (!tried) first++;
      if (a === 'up') cur += D.step; if (a === 'down') cur -= D.step;
      left();
      $$('.dr-act', host).forEach(function (z) { z.disabled = true; }); b.classList.add('yes');
      var last = i === D.rounds.length - 1;
      fb.innerHTML = '<p class="fb fb-ok">' + icon('check') + '<span><b>Right.</b> ' + r.why[a] + '</span></p><button type="button" class="btn dr-next">' + (last ? 'Finish' : 'Next reading') + icon('right') + '</button>';
      var n = $('.dr-next', host); n.addEventListener('click', function () { if (last) end(); else { i++; open(true); } }); n.focus({ preventScroll: true });
    }
    function end() {
      $('.dr-rr', host).innerHTML = '<p class="dr-cue" tabindex="-1"><b>' + first + ' of ' + D.rounds.length + '</b> right on the first try.</p>' + verd('normal', 'check', D.summary) + '<button type="button" class="btn dr-again">' + icon('refresh') + 'Run it again</button>';
      $('.dr-cue', host).focus({ preventScroll: true });
      $('.dr-again', host).addEventListener('click', function () { start(); });
    }
    start();
  }

  /* ------------------------------------------------------------ 6) the drug sitting in the tubing (plug-flow estimate) */
  function Dead(host, data) {
    var D = data.drdead, id = U.uid('dd');
    host.classList.add('dr');
    host.innerHTML = '<div class="card dr-lab"><div class="dr-ctl"><h3>The drug hiding in the tubing</h3>' + slider({ id: id + 'v', label: 'Shared tubing + lumen', min: 0.2, max: 3, step: 0.1, val: 1 }) + slider({ id: id + 'p', label: 'Norepinephrine', min: 2, max: 40, step: 1, val: 5 }) + slider({ id: id + 'c', label: 'Carrier fluid', min: 0, max: 50, step: 5, val: 10 }) + '</div><div class="dr-res"><div class="dr-dp"></div><div class="dr-dt" aria-live="polite"></div></div></div>';
    function calc() {
      var V = +$('#' + id + 'v', host).value, p = +$('#' + id + 'p', host).value, c = +$('#' + id + 'c', host).value, min = V / (p + c) * 60, mcg = V * D.conc * p / (p + c), t = min >= 10 ? Math.round(min) : r1(min), w = 60 + V / 3 * 150;
      out(host, id + 'v', '<b>' + fmt(V) + ' mL</b>'); out(host, id + 'p', '<b>' + p + ' mL/h</b>'); out(host, id + 'c', c ? '<b>' + c + ' mL/h</b>' : '<b>none</b>');
      $('.dr-dp', host).innerHTML = '<svg class="dr-svg" viewBox="0 0 352 96" role="img" aria-label="Drug and carrier join, then share ' + fmt(V) + ' mL of tubing before the vein"><path class="dr-tb1" d="M6 22H64L88 48"/><path class="dr-tb2' + (c ? '' : ' off') + '" d="M6 74H64L88 48"/><text class="dr-mid" x="6" y="13">drug</text><text class="dr-mid" x="6" y="93">carrier</text><path class="dr-tb3" style="opacity:' + clamp(0.35 + 0.65 * p / (p + c), 0.35, 1) + '" d="M88 48H' + (88 + w) + '"/><path class="dr-vein" d="M' + (88 + w) + ' 34H352V62H' + (88 + w) + 'z"/><text class="dr-mid dr-wt" x="' + ((88 + w + 352) / 2) + '" y="53" text-anchor="middle">vein</text><path class="dr-dim" d="M88 70v6H' + (88 + w) + 'v-6"/><text class="dr-mid" x="' + (88 + w / 2) + '" y="91" text-anchor="middle">' + fmt(V) + ' mL shared</text></svg>';
      $('.dr-dt', host).innerHTML = '<div class="dr-2">' + (c ? '<div><small>Full effect of a new rate after about</small><b>' + fmt(t) + ' min</b></div>' : '<div><small>Drug already in the line: a new rate reaches the vein</small><b>right away</b><small>Line full of saline? First drug after about ' + fmt(t) + ' min</small></div>') + '<div class="bad"><small>A flush pushes in at once</small><b>' + fmt(mcg >= 10 ? Math.round(mcg) : r1(mcg)) + ' mcg</b><small>= ' + fmt(t) + ' min of drug</small></div></div><p class="dr-note">' + D.note + '</p>';
    }
    wire(host, calc); calc();
  }

  /* ------------------------------------------------------------ 7) drops and bag time */
  function Drops(host, data) {
    var D = data.drdrops, tab = 0, F = [10, 15, 20, 60], f = 1, id = U.uid('dp');
    host.classList.add('dr');
    host.innerHTML = '<div class="card dr-lab dr-dr"><div class="dr-ctl"><div class="seg seg-sm" role="group" aria-label="Calculator"><button type="button" class="seg-b" data-i="0"><b>Drops per minute</b></button><button type="button" class="seg-b" data-i="1"><b>When is it empty?</b></button></div><div class="dr-in"></div></div><div class="dr-res"><div class="dr-dq" aria-live="polite"></div></div></div>';
    function build() {
      pressed($$('.seg-b', host), function (b) { return +b.dataset.i === tab; });
      $('.dr-in', host).innerHTML = tab ? slider({ id: id + 'a', label: 'Left in the bag', min: 5, max: 1000, step: 5, val: 120 }) + slider({ id: id + 'b', label: 'Pump rate', min: 1, max: 250, step: 0.5, val: 15 }) :
        slider({ id: id + 'a', label: 'Volume', min: 50, max: 1000, step: 50, val: 500 }) + slider({ id: id + 'b', label: 'Over', min: 0.5, max: 12, step: 0.5, val: 4 }) + '<span class="dr-lb">Drops per mL (on the tubing package)</span>' + chips(F.map(String), 'dr-f', 'Drops per mL');
      on(host, '.dr-f', function (n) { f = n; calc(); });
      wire($('.dr-in', host), calc); calc();
    }
    function calc() {
      var a = +$('#' + id + 'a', host).value, b = +$('#' + id + 'b', host).value;
      out(host, id + 'a', '<b>' + fmt(a) + ' mL</b>');
      if (tab) {
        var m = Math.round(a / b * 60), hh = Math.floor(m / 60), w = Math.max(0, m - 30), wh = Math.floor(w / 60), lvl = clamp(a / 1000, 0.03, 1) * 74;
        function hm(q, r) { return (q ? q + ' h ' : '') + (r || !q ? r + ' min' : ''); }
        out(host, id + 'b', '<b>' + fmt(b) + ' mL/h</b>');
        $('.dr-dq', host).innerHTML = '<div class="dr-dg"><svg viewBox="0 0 90 120" aria-hidden="true"><path class="dr-hook" d="M39 16V9a6 6 0 0 1 12 0"/><rect class="dr-bag" x="10" y="16" width="70" height="84" rx="12"/><rect class="dr-liq" x="14" y="' + (96 - lvl) + '" width="62" height="' + lvl + '" rx="6"/><path class="dr-tube" d="M45 100v18"/></svg><div class="dr-2 dr-1"><div><small>Empty in</small><b>' + hm(hh, m % 60) + '</b></div><div class="' + (m <= 30 ? 'bad' : '') + '"><small>New bag in your hand by</small><b>' + (m <= 30 ? 'now' : hm(wh, w % 60)) + '</b></div></div></div><p class="dr-eq">' + v(a, 'mL') + ' ÷ ' + v(b, 'mL/h') + ' = ' + box(fmt(rnd(a / b, 2)) + ' h') + '</p><p class="dr-note">' + D.note + '</p>';
      } else {
        var mh = a / b, g = gtt(mh, F[f]), gr = Math.round(g + 1e-9);
        out(host, id + 'b', '<b>' + fmt(b) + ' h</b>');
        pressed($$('.dr-f', host), function (z) { return +z.dataset.i === f; });
        $('.dr-dq', host).innerHTML = '<div class="dr-dg"><svg viewBox="0 0 90 120" aria-hidden="true"><path class="dr-tube" d="M45 0v16"/><rect class="dr-ch" x="22" y="14" width="46" height="84" rx="12"/><rect class="dr-liq" x="25" y="70" width="40" height="25" rx="9"/><path class="dr-drop" style="animation-duration:' + clamp(60 / g, 0.12, 6).toFixed(2) + 's" d="M45 20c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z"/><path class="dr-tube" d="M45 98v22"/></svg><div class="dr-2 dr-1">' + (gr > 250 ? '<div class="bad"><small>' + fmt(gr) + ' gtt/min</small><b>Too fast to count</b><small>Use a pump or bigger-drop tubing</small></div>' : '<div><small>Set the clamp to</small><b>' + fmt(gr) + ' gtt/min</b></div><div><small>Count for ' + (gr < 8 ? 60 : 15) + ' seconds</small><b>about ' + fmt(gr < 8 ? gr : Math.round(g / 4)) + '</b></div>') + '</div></div><p class="dr-eq">' + v(a, 'mL') + ' ÷ ' + v(b, 'h') + ' = ' + box(fmt(r1(mh)) + ' mL/h') + '</p><p class="dr-eq">' + v(r1(mh), 'mL/h') + ' × ' + v(F[f], 'gtt/mL') + ' ÷ ' + v(60) + ' = ' + box(fmt(gr) + ' gtt/min') + '</p><p class="dr-note">' + (F[f] === 60 ? 'Microdrip shortcut: with 60 gtt/mL, <b>drops per minute = mL per hour</b>.' : 'Never run a pressor, insulin or heparin by gravity.') + '</p>';
      }
    }
    on(host, '.seg-b', function (n) { tab = n; build(); }); build();
  }

  /* ------------------------------------------------------------ 8) practice generator */
  function Gen(host, data) {
    var D = data.drgen, drugs = data.drlab.drugs, K = [['mix', 'Mix'], ['rate', 'Dose → mL/h'], ['dose', 'mL/h → dose'], ['lb', 'Weight in lb'], ['drops', 'Drops'], ['time', 'Bag time']], k = 0, q, n = 0, good = 0, run = 0, tries, done, id = U.uid('dg');
    host.classList.add('dr');
    host.innerHTML = '<div class="card dr-gen">' + chips(K.map(function (x) { return x[1]; }), 'dr-kd', 'Problem type') + '<div class="dr-gs"><span>Solved <b class="dr-gn">0</b></span><span>First try <b class="dr-gg">0</b></span><span>In a row <b class="dr-gr">0</b></span></div><div class="dr-gb"></div><p class="dr-note">' + D.note + '</p></div>';
    function score() { $('.dr-gn', host).textContent = n; $('.dr-gg', host).textContent = good; $('.dr-gr', host).textContent = run; }
    function next(focus) {
      q = make(K[k][0], drugs); tries = 0; done = false; pressed($$('.dr-kd', host), function (b) { return +b.dataset.i === k; });
      $('.dr-gb', host).innerHTML = '<p class="dr-q" tabindex="-1">' + q.q + '</p><form class="dr-form" novalidate><label class="sr-only" for="' + id + '">Your answer in ' + esc(q.unit) + '</label><input id="' + id + '" class="dr-inp" type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer"><span class="dr-u">' + esc(q.unit) + '</span><button type="submit" class="btn">Check</button></form><p class="dr-rd">Round to ' + (q.dec === 0 ? 'a whole number' : fmt(Math.pow(10, -q.dec))) + '.</p><div class="dr-gf" aria-live="polite"></div><div class="dr-gx"><button type="button" class="btn btn-ghost btn-sm dr-show">Show me how</button><button type="button" class="btn btn-ghost btn-sm dr-nx">New problem</button></div>';
      if (focus) $('.dr-q', host).focus({ preventScroll: true });
      $('.dr-form', host).addEventListener('submit', function (e) { e.preventDefault(); go(); });
      $('.dr-show', host).addEventListener('click', function () { if (!done) { run = 0; score(); } solve(''); });
      $('.dr-nx', host).addEventListener('click', function () { next(true); });
    }
    function solve(msg) {
      done = true; $('.dr-inp', host).disabled = true; $('.dr-form .btn', host).disabled = true; $('.dr-show', host).hidden = true;
      var b = $('.dr-nx', host); b.classList.remove('btn-ghost');
      $('.dr-gf', host).innerHTML = msg + '<p class="dr-sol">Answer: <b>' + fmt(q.ans) + ' ' + esc(q.unit) + '</b></p>' + stepsHTML(q.steps);
      b.focus({ preventScroll: true });
    }
    function go() {
      if (done) return;
      var t = $('.dr-inp', host).value.trim().replace(/,(?=\d{3}(\D|$))/g, '').replace(',', '.'), x = /^\d*\.?\d+$|^\d+\.$/.test(t) ? parseFloat(t) : NaN;
      if (isNaN(x)) { $('.dr-gf', host).innerHTML = '<p class="fb fb-no">' + icon('info') + '<span>Type a number, like 12.5.</span></p>'; return; }
      var c = check(q, x);
      if (c.ok) { n++; if (!tries) { good++; run++; } else run = 0; score(); solve('<p class="fb fb-ok">' + icon('check') + '<span><b>Correct.</b></span></p>'); return; }
      tries++; run = 0; score();
      $('.dr-gf', host).innerHTML = '<p class="fb fb-no">' + icon('x') + '<span><b>Not yet.</b> ' + c.hint + '</span></p>';
      $('.dr-inp', host).select();
    }
    on(host, '.dr-kd', function (i) { k = i; next(); }); next();
  }

  S.register('drflow', Flow, 'drflow');
  S.register('drlab', Lab, 'drlab');
  S.register('drtrap', Trap, 'drtrap');
  S.register('drorder', Order, 'drorder');
  S.register('drtitr', Titr, 'drtitr');
  S.register('drdead', Dead, 'drdead');
  S.register('drdrops', Drops, 'drdrops');
  S.register('drgen', Gen, 'drgen');
  window.DripsUI = { make: make };
})();
