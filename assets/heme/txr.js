/*!
 * TxrUI — add-on components for ShockUI (assets/shock/shock.js), made for modules/hematology/transfusion-reactions.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js (cardio.js, lesson.js, coag.js), before the page data file; css: txr.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, &lt; ... Everything else is escaped. All drawings are original.
 *
 * DATA FORMAT  (? = optional)
 *   rxclock   { ask, start (stop index), stops:[{h (hours), label, tick? (axis text)}] (ascending; first = 0 h), items:[{id, icon, sev, label, from, to (hours; to past the last stop = arrow),
 *               when, clue (html), why (html), do (html)}], note? (html) }
 *               One row per reaction on a shared time line; the slider asks "when did it start?" and dims what does not fit.
 *   wetlung   { presets:[{label, v:{sbp, bnp, temp, bal, hrs, neck, diu}}], text:{taco, trali, mixed, after6 (leak clues but > 6 h), late (> 12 h)} (html), low (html: BP too low for a diuretic), note? (html) }
 *               sbp mmHg, bnp = after / before ratio, temp = rise in °F, bal = liters, hrs since the end of the unit, neck 0 flat | 1 normal | 2 full,
 *               diu 0 not given | 1 better | 2 no better. The lean (lean() below) is a teaching weight, not a published score.
 *   hemo      { pins:[{label, icon, sev, text (html), see (html)}] (5, in picture order: antibody, burst, kidney, clots, potassium), labs:[{label, dir:'up'|'dn'|'pos', word}],
 *               urine:{lo, hi (mL/kg/h), start (kg), text (html)}, note? }
 *   txbag     { items:[{id:'irr'|'leu'|'was'|'slo', label, sev, title, who:[html], why (html), not (html)}], note? }
 *
 * PUBLIC: window.TxrUI = { lean, timePos }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('TxrUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    hives: '<circle cx="7" cy="8" r="2.6"/><circle cx="15.5" cy="6.5" r="2"/><circle cx="16" cy="14.5" r="3"/><circle cx="8" cy="16.5" r="2"/>',
    spots: '<circle cx="6" cy="7" r="1.6" fill="currentColor"/><circle cx="13" cy="5" r="1.6" fill="currentColor"/><circle cx="18" cy="10" r="2.4" fill="currentColor"/><circle cx="10" cy="13" r="2" fill="currentColor"/><circle cx="6" cy="18" r="1.6" fill="currentColor"/><circle cx="15" cy="18" r="1.6" fill="currentColor"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function fine(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }

  /* ------------------------------------------------------------ 1) rxclock */
  function timePos(stops, h) {           // 0-100; every stop is the same distance apart
    var n = stops.length - 1, i;
    if (h >= stops[n].h) return 100;
    for (i = 1; i <= n; i++) if (h <= stops[i].h) return (i - 1 + (h - stops[i - 1].h) / (stops[i].h - stops[i - 1].h)) / n * 100;
    return 100;
  }
  function RxClock(host, data) {
    var D = data.rxclock, T = D.stops, n = T.length - 1, at = D.start, sel = D.items[0].id, id = uid('trx');
    host.classList.add('tx');
    host.innerHTML = '<div class="card trx"><div class="trx-ask"><label for="' + id + '">' + icon('clock') + esc(D.ask) + '</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="1" max="' + n + '" step="1" value="' + at + '"></div>' +
      '<div class="trx-rows" role="group" aria-label="Transfusion reactions on a time line"><i class="trx-now" aria-hidden="true"></i>' + D.items.map(function (o) {
        var a = timePos(T, o.from), b = timePos(T, o.to), more = o.to > T[n].h;
        return '<button type="button" class="trx-r" data-id="' + o.id + '" style="' + sevVars(o.sev) + '"><span class="trx-l">' + esc(o.label) + '</span><span class="trx-t"><i class="' + (more ? 'more' : '') + '" style="left:' + a.toFixed(1) + '%;width:' + Math.max(3, b - a).toFixed(1) + '%"></i></span><span class="sr-only">, ' + esc(o.when) + '</span></button>';
      }).join('') + '</div><div class="trx-ax" aria-hidden="true">' + T.map(function (t, i) { return t.tick ? '<u style="left:' + (i / n * 100) + '%"' + (i === n ? ' class="end"' : i ? '' : ' class="st"') + '>' + esc(t.tick) + '</u>' : ''; }).join('') + '</div>' +
      '<p class="trx-n" aria-live="polite"></p><div class="trx-d" aria-live="polite"></div></div>' + fine(D);
    function fits(o) { return T[at].h >= o.from && T[at].h <= o.to; }
    function time() {
      var k = 0;
      $('output', host).textContent = T[at].label; $('input', host).setAttribute('aria-valuetext', T[at].label);
      $('.trx-now', host).style.setProperty('--p', at / n);
      $$('.trx-r', host).forEach(function (b, i) { var f = fits(D.items[i]); if (f) k++; b.classList.toggle('off', !f); });
      $('.trx-n', host).innerHTML = '<b>' + k + ' of ' + D.items.length + '</b> fit this time. Tap a colored row.';
    }
    function pick(v) {
      sel = v; var o = D.items.filter(function (x) { return x.id === v; })[0];
      pressed($$('.trx-r', host), function (b) { return b.dataset.id === v; });
      var d = $('.trx-d', host); d.setAttribute('style', sevVars(o.sev));
      d.innerHTML = '<h3>' + icon(o.icon) + esc(o.label) + ' <small>' + esc(o.when) + '</small></h3><p><b class="k">You see</b>' + o.clue + '</p><p><b class="k">Why</b>' + o.why + '</p><p><b class="k do">Do</b>' + o.do + '</p>';
    }
    $('input', host).addEventListener('input', function () { at = +this.value; time(); });
    $$('.trx-r', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    time(); pick(sel);
  }

  /* ------------------------------------------------------------ 2) wetlung: TACO or TRALI */
  function lean(v) {                      // above 0 = overload (TACO), below 0 = leak (TRALI)
    var s = 0;
    s += v.sbp >= 150 ? 2 : v.sbp < 100 ? -2 : 0;
    s += v.bnp > 1.5 ? 2 : -1;
    s += v.temp >= 1.8 ? -1 : 0;
    s += v.bal >= 1 ? 1 : v.bal <= 0 ? -1 : 0;
    s += v.neck === 2 ? 2 : v.neck === 0 ? -1 : 0;
    s += v.diu === 1 ? 2 : v.diu === 2 ? -1 : 0;
    s += v.hrs > 6 ? 2 : 0;
    return s;
  }
  function sac(cx, lvl) { return '<circle class="twl-a" cx="' + cx + '" cy="44" r="30"/><path class="twl-f" d="M' + (cx - 27) + ' ' + (44 + 13 - lvl) + 'Q' + cx + ' ' + (44 + 19 - lvl) + ' ' + (cx + 27) + ' ' + (44 + 13 - lvl) + 'A30 30 0 0 1 ' + (cx - 27) + ' ' + (44 + 13 - lvl) + 'Z"/>'; }
  function drop(x, y, d) { return '<path class="twl-d" style="animation-delay:-' + d + 's" d="M' + x + ' ' + y + 'q-5 7 0 10q5-3 0-10z"/>'; }
  function tacoSVG() {
    var s = sac(48, 6) + sac(118, 4), i;
    s += '<rect class="twl-w" x="-6" y="86" width="178" height="56" rx="8"/><rect class="twl-b" x="-6" y="92" width="178" height="44" rx="6"/>';
    for (i = 0; i < 15; i++) s += '<circle class="twl-r" cx="' + (10 + (i * 37) % 152) + '" cy="' + (100 + (i * 13) % 29) + '" r="6"/>';
    s += '<path class="twl-p" d="M40 126V106m-6 7l6-8l6 8M83 126V106m-6 7l6-8l6 8M126 126V106m-6 7l6-8l6 8"/>';
    [30, 60, 100, 134].forEach(function (x, k) { s += drop(x, 84, k * 0.4); });
    return '<svg viewBox="0 0 166 146" aria-hidden="true">' + s + '</svg>';
  }
  function traliSVG() {
    var s = sac(48, 8) + sac(118, 8), i;
    s += '<rect class="twl-b" x="-6" y="100" width="178" height="26"/>';
    [[-6, 28], [44, 26], [92, 24], [138, 34]].forEach(function (q) { s += '<rect class="twl-w" x="' + q[0] + '" y="94" width="' + q[1] + '" height="7" rx="3"/>'; });
    s += '<rect class="twl-w" x="-6" y="126" width="178" height="7" rx="3"/>';
    for (i = 0; i < 6; i++) s += '<circle class="twl-r" cx="' + (12 + i * 29) + '" cy="' + (i % 2 ? 118 : 112) + '" r="5"/>';
    [[33, 104], [81, 104], [127, 104]].forEach(function (q) { s += '<g transform="translate(' + q[0] + ' ' + q[1] + ')"><circle class="twl-c" r="9"/><path class="twl-n" d="M-4 1a3 3 0 1 1 4-3a3 3 0 1 1 4 3a3 3 0 1 1-4 2a3 3 0 1 1-4-2z"/></g>'; });
    [30, 78, 124].forEach(function (x, k) { s += drop(x, 82, k * 0.5) + drop(x + 8, 86, k * 0.5 + 0.8); });
    return '<svg viewBox="0 0 166 146" aria-hidden="true">' + s + '</svg>';
  }
  function WetLung(host, data) {
    var D = data.wetlung, v = Object.assign({}, D.presets[0].v), P = uid('twl');
    var R = [['sbp', 'Systolic BP', 70, 200, 2, function (x) { return x + ' <small>mmHg</small>'; }, 'was 130'], ['bnp', 'BNP: after ÷ before', 0.5, 4, 0.1, function (x) { return '× ' + x.toFixed(1); }, ''],
      ['temp', 'Fever: rise', 0, 4, 0.1, function (x) { return '+' + x.toFixed(1) + ' °F'; }, ''], ['bal', 'Fluid balance', -1, 4, 0.1, function (x) { return (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1) + ' L'; }, ''],
      ['hrs', 'Started after the unit', 0, 14, 1, function (x) { return x ? x + ' h' : 'during'; }, '']];
    var G = [['neck', 'Neck veins', ['Flat', 'Normal', 'Full']], ['diu', 'Diuretic', ['Not given', 'Helped', 'No help']]];
    host.classList.add('tx');
    host.innerHTML = '<div class="card twl"><div class="twl-pics"><figure class="twl-t"><figcaption><b>TACO</b><span>tank too full</span></figcaption>' + tacoSVG() + '</figure><figure class="twl-i"><figcaption><b>TRALI</b><span>leaky pipe</span></figcaption>' + traliSVG() + '</figure></div>' +
      '<div class="twl-bar" aria-hidden="true"><i></i></div><div class="twl-v" aria-live="polite"></div>' +
      '<div class="tx-chips" role="group" aria-label="Examples">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="twl-c2">' +
      R.map(function (r) { return '<div class="twl-s"><label for="' + P + r[0] + '">' + r[1] + '</label><output for="' + P + r[0] + '"></output><input type="range" class="rng-neu" id="' + P + r[0] + '" min="' + r[2] + '" max="' + r[3] + '" step="' + r[4] + '"></div>'; }).join('') +
      G.map(function (g) { return '<div class="twl-g"><span>' + g[1] + '</span><div role="group" aria-label="' + g[1] + '">' + g[2].map(function (t, i) { return '<button type="button" data-k="' + g[0] + '" data-v="' + i + '">' + t + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div></div>' + fine(D);
    function paint() {
      var s = lean(v), late = v.hrs > 12, past = v.hrs > 6, k = late ? 'late' : s >= 4 ? 'taco' : (past ? s - 2 : s) <= -4 ? (past ? 'after6' : 'trali') : 'mixed';   // s - 2: same leak clues, without the +2 for time
      R.forEach(function (r) { var i = $('#' + P + r[0], host); i.value = v[r[0]]; var o = i.previousElementSibling; o.innerHTML = r[5](v[r[0]]); i.setAttribute('aria-valuetext', o.textContent); });
      pressed($$('.twl-g button', host), function (b) { return v[b.dataset.k] === +b.dataset.v; });
      pressed($$('.tx-chips .chip-b', host), function (b) { var p = D.presets[+b.dataset.i].v; return Object.keys(p).every(function (q) { return p[q] === v[q]; }); });
      $('.twl-bar i', host).style.left = (50 - Math.max(-8, Math.min(8, s)) / 8 * 46) + '%';
      host.setAttribute('data-k', k);
      $('.twl-t', host).classList.toggle('dim', k === 'trali' || k === 'after6' || k === 'late'); $('.twl-i', host).classList.toggle('dim', k === 'taco' || k === 'after6' || k === 'late');
      $('.twl-v', host).innerHTML = '<p>' + D.text[k] + '</p>' + (v.sbp < 100 ? '<p class="lo">' + icon('warn') + '<span>' + D.low + '</span></p>' : '');
    }
    R.forEach(function (r) { $('#' + P + r[0], host).addEventListener('input', function () { v[r[0]] = +this.value; paint(); }); });
    $$('.twl-g button', host).forEach(function (b) { b.addEventListener('click', function () { v[b.dataset.k] = +b.dataset.v; paint(); }); });
    $$('.tx-chips .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { v = Object.assign({}, D.presets[+b.dataset.i].v); paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) hemo: wrong blood, one chain */
  function rbc(x, y, r) { return '<circle class="he-r" cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle class="he-ri" cx="' + x + '" cy="' + y + '" r="' + r * 0.45 + '"/>'; }
  function hemoSVG() {
    var s = '<path class="he-v" d="M10 60H350"/><path class="he-v2" d="M10 60H350"/><path class="he-v th" d="M178 74V124M292 74V128"/><path class="he-v2 th" d="M178 60V126M292 60V130"/>', i;
    // 1 antibodies on the donor cell
    s += '<g data-p="0">' + rbc(46, 60, 17) + '<path class="he-ab" d="M46 36v-10m0 0l-7-8m7 8l7-8M66 72l8 6m0 0l10-1m-10 1l1 10M27 74l-7 7m0 0l-9-1m9 1l1 9"/></g>';
    // 2 burst
    s += '<g data-p="1"><path class="he-r" d="M98 48q12-10 24-3l-6 9l8 6l-9 6l5 10q-13 7-23-3q-9-13 1-25z"/><path class="he-sp" d="M132 46l9-7M136 60h11M130 74l9 7"/>';
    for (i = 0; i < 9; i++) s += '<circle class="he-hb" cx="' + (152 + (i * 23) % 76) + '" cy="' + (48 + (i * 11) % 26) + '" r="3.6"/>';
    s += '</g>';
    // 3 kidney
    s += '<g data-p="2"><path class="he-k" d="M150 128c26-14 58 4 58 38s-26 52-46 46c-16-5-12-22-6-30c5-8 4-14-2-20c-10-8-18-26-4-34z"/><path class="he-tu" d="M176 146q18 6 14 24t-20 26"/>';
    [[180, 148], [189, 158], [190, 171], [184, 183]].forEach(function (q) { s += '<circle class="he-hb" cx="' + q[0] + '" cy="' + q[1] + '" r="4.6"/>'; });
    s += '<path class="he-ur" d="M160 210v12"/></g>';
    // 4 clots and oozing
    s += '<g data-p="3"><circle class="he-cl" cx="262" cy="58" r="12"/><circle class="he-cl" cx="318" cy="64" r="10"/><path class="he-fi" d="M250 54l24 8M254 66l18-16M309 60l18 8M312 72l12-16"/><path class="he-oz" d="M338 74q-6 9 0 13q6-4 0-13zM326 80q-5 8 0 11q5-3 0-11z"/></g>';
    // 5 heart + potassium
    s += '<g data-p="4"><path class="he-h" d="M292 212l-32-34a20 20 0 0 1 32-26a20 20 0 0 1 32 26z"/><text class="he-kt" x="292" y="184" text-anchor="middle">K⁺</text></g>';
    [[46, 100], [120, 100], [132, 178], [326, 116], [342, 168]].forEach(function (q, k) { s += '<g class="he-pin" data-pin="' + k + '"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="12"/><text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle">' + (k + 1) + '</text></g>'; });
    return '<svg class="he-svg" viewBox="0 0 360 224" role="img" aria-label="Antibodies hit the donor cells, the cells burst, free hemoglobin blocks the kidney, clots form while the patient oozes, and potassium reaches the heart.">' + s + '</svg>';
  }
  var DIR = { up: '▲', dn: '▼', pos: '+' };
  function Hemo(host, data) {
    var D = data.hemo, id = uid('he'), H = D.urine;
    host.classList.add('tx');
    host.innerHTML = '<div class="card he"><div class="he-2"><div>' + hemoSVG() + '<div class="he-b" role="group" aria-label="Steps of the reaction">' + D.pins.map(function (p, i) { return '<button type="button" data-i="' + i + '" style="' + sevVars(p.sev) + '"><i>' + (i + 1) + '</i><span>' + esc(p.label) + '</span></button>'; }).join('') + '</div><div class="he-d" aria-live="polite"></div></div>' +
      '<div><h3 class="he-t">' + icon('flask') + 'Labs that say “cells are bursting”</h3><div class="he-l">' + D.labs.map(function (l) { return '<div class="' + l.dir + '"><b>' + esc(l.label) + '</b><span><i aria-hidden="true">' + DIR[l.dir] + '</i> ' + esc(l.word) + '</span></div>'; }).join('') + '</div>' +
      '<div class="he-u"><label for="' + id + '">' + icon('droplets') + 'Weight</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="40" max="140" step="5" value="' + H.start + '"><p class="he-g" aria-live="polite"></p></div></div></div></div>' + fine(D);
    function pick(i) {
      var p = D.pins[i];
      pressed($$('.he-b button', host), function (b) { return +b.dataset.i === i; });
      $$('.he-svg [data-p]', host).forEach(function (g) { g.classList.toggle('fade', +g.dataset.p !== i); });
      $$('.he-pin', host).forEach(function (g) { g.classList.toggle('on', +g.dataset.pin === i); });
      var d = $('.he-d', host); d.setAttribute('style', sevVars(p.sev)); d.innerHTML = '<p>' + p.text + '</p><p>' + icon('eye') + '<span>' + p.see + '</span></p>';
    }
    function kg() { var w = +$('#' + id, host).value; $('output', host).textContent = w + ' kg'; $('.he-g', host).innerHTML = 'Urine goal: <b>' + Math.round(w * H.lo) + '–' + Math.round(w * H.hi) + ' mL/h</b> ' + H.text; }
    $$('.he-b button', host).forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.i); }); });
    $$('.he-pin', host).forEach(function (g) { g.addEventListener('click', function () { pick(+g.dataset.pin); }); });
    $('#' + id, host).addEventListener('input', kg);
    pick(0); kg();
  }

  /* ------------------------------------------------------------ 4) txbag: which bag for whom */
  var BAG = {
    irr: '<path class="bg-ray" d="M34 34l-9-9M66 34l9-9M50 28V15M28 52H15M72 52h13"/>',
    leu: '<g transform="translate(50 52)"><circle class="bg-w" r="12"/><path class="bg-x" d="M-13-13L13 13M13-13L-13 13"/></g>',
    was: '<path class="bg-d" d="M41 44q-8 12 0 17q8-5 0-17zM58 48q-8 12 0 17q8-5 0-17zM50 34q-6 9 0 13q6-4 0-13z"/>',
    slo: '<circle class="bg-ck" cx="50" cy="52" r="14"/><path class="bg-ch" d="M50 44v8l6 4"/>'
  };
  function TxBag(host, data) {
    var D = data.txbag; host.classList.add('tx');
    host.innerHTML = '<div class="card bg"><div class="bg-g" role="group" aria-label="Special blood">' + D.items.map(function (o) {
      return '<button type="button" data-id="' + o.id + '" style="' + sevVars(o.sev) + '"><svg viewBox="10 4 80 92" aria-hidden="true"><path class="bg-b" d="M34 10h32a8 8 0 0 1 8 8v52a14 14 0 0 1-14 14H40a14 14 0 0 1-14-14V18a8 8 0 0 1 8-8z"/><path class="bg-l" d="M29 28h42v42a11 11 0 0 1-11 11H40a11 11 0 0 1-11-11z"/><path class="bg-t" d="M50 84v11"/>' + BAG[o.id] + '</svg><span>' + esc(o.label) + '</span></button>';
    }).join('') + '</div><div class="bg-x1" aria-live="polite"></div></div>' + fine(D);
    function pick(id) {
      var o = D.items.filter(function (x) { return x.id === id; })[0], d = $('.bg-x1', host);
      pressed($$('.bg-g button', host), function (b) { return b.dataset.id === id; });
      d.setAttribute('style', sevVars(o.sev));
      d.innerHTML = '<h3>' + esc(o.title) + '</h3><ul class="ticks">' + o.who.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul><p>' + o.why + '</p><p class="no">' + icon('warn') + '<span>' + o.not + '</span></p>';
    }
    $$('.bg-g button', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    pick(D.items[0].id);
  }

  S.register('rxclock', RxClock, 'rxclock'); S.register('wetlung', WetLung, 'wetlung'); S.register('hemo', Hemo, 'hemo'); S.register('txbag', TxBag, 'txbag');
  window.TxrUI = { lean: lean, timePos: timePos };
})();
