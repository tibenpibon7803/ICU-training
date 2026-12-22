/*!
 * InsUI — ShockUI add-on components for modules/skills/insulin-drip.html. Pure vanilla JS, offline.
 * Load after shock.js, cardio.js, lesson.js and lines.js (apcheck), before assets/skills/ins-data.js.
 *
 * DATA FORMAT  (html = may use <b>, <i>, <a>)
 *   insband   { start, marks:[{v, label, sev, text (html)}] }                 glucose ruler, tap a zone
 *   insset    { parts:[{id:'bag'|'pump'|'prime'|'line'|'two', label, text (html)}] }   the set-up picture, tap a part
 *   inscheck  { rounds:[{order, bag, pump, tube, line, wrong:'bag'|'pump'|'tube'|'line'|null, why (html), harm?}] }   "tap what is wrong"
 *   insgate   { start (K), bands:[{max, sev, label, text (html)}], checks:[{id, label, no (html)}], note }
 *   inssim    { note, pts:[{id:'stress'|'dka', tab, who (html), card:[[if, then]], foot (html)?, end (html)}] }   model = InsMath below
 *   insmeter  { items:[{label, icon, meter, real | range:[lo, hi], tag, text (html)}], fix (html), note }
 *   insneed   { items:[{label, icon, dir:'up'|'down'|'both'|'trip', head, text (html)}] }
 *   insoff    { rate, more (html), times:[{label, lead (h), sev, text (html)}], eat:[{label, text (html)}], note }
 *
 * PUBLIC: window.InsMath = { create, act, expected, ACTS, half, daily, mlh } (no DOM: tested by script)
 */
(function () {
  'use strict';

  /* ============================================================ the model (teaching numbers, not physiology)
   * stress: change per hour = load - 16 x insulin working.  Epinephrine stops before hour 3, lunch before hour 8.
   * dka:    change per hour = 15 + dextrose - 11 x insulin working (insulin works 4% better each hour as the acid clears). */
  function r5(x) { return Math.round(x * 2) / 2; }
  function half(r) { return Math.floor(r) / 2 >= 0.5 ? Math.floor(r) / 2 : 0; }
  function mlh(units, amt, vol) { return units / (amt / vol); }
  function daily(rate, pct) { return { day: rate * 24, sc: Math.round(rate * 24 * pct / 100) }; }
  var LOAD = [0, 44, 44, 0, 38, 38, 38, 38, 74, 44, 38];   // sugar coming in, mg/dL per hour: epinephrine off before hour 3, lunch before hour 8
  function clampG(g) { return Math.max(48, Math.min(480, Math.round(g))); }

  function create(id) {
    var s = id === 'dka' ?
      { id: id, h: 0, g: 412, prev: 470, rate: 7, eff: 5.6, dex: 0, k: 5.2, kNow: true, kcl: false, boh: 5.4, hrs: 10 } :
      { id: id, h: 0, g: 214, prev: 206, rate: 2, eff: 0.6, last: 2, shown: null, hrs: 10 };
    s.log = [{ h: 0, g: s.g, rate: s.rate, ok: null }]; s.lows = 0; s.hits = 0; s.done = 0; s.over = false; s.off = s.rate === 0;
    return s;
  }
  function delta(s) { return s.g - s.prev; }
  // what the example card says for this state
  function expected(s) {
    var g = s.g, d = delta(s);
    if (s.id === 'dka') {
      if (g < 70) return 'low';
      if (s.kNow && s.k < 3.5) return 'kcl';
      if (g >= 250) return s.rate === 7 && !s.dex ? 'same' : 'full';
      if (s.rate !== 3.5 || !s.dex) return 'dex';
      return g < 170 && s.dex < 2 ? 'd10' : 'same';
    }
    if (s.shown != null) return 're';
    if (g < 70) return 'low';
    if (s.rate === 0) return g >= 140 ? 'up' : 'same';
    if (g < 100) return 'stop';
    if (d < -60 || g < 140) return 'half';
    if (g <= 180) return 'same';
    return d >= 0 ? 'up' : 'same';
  }
  function hour(s) {
    var e0 = s.eff, d;
    s.prev = s.g; s.h++;
    if (s.id === 'dka') {
      s.eff = e0 + (s.rate - e0) * 0.85;
      d = 15 + [0, 8, 46][s.dex] - 11 * (1 + 0.04 * s.h) * s.eff;
      s.g = clampG(s.g + Math.max(d, -110));
      s.boh = Math.max(0.7, s.boh + (s.eff > 1.2 ? -0.35 - 0.02 * s.eff : 0.6));
      if (s.kcl) s.k += (4.1 - s.k) * 0.55; else s.k -= 0.9 * s.eff / 7;
      s.kNow = s.h % 2 === 0 || s.rate === 0;
      if (s.kNow && s.k >= 3.5 && s.k < 5) s.kcl = true;
      s.k = Math.round(s.k * 10) / 10; s.boh = Math.round(s.boh * 10) / 10;
    } else {
      s.eff = e0 + (s.rate - e0) * 0.75;
      d = LOAD[s.h] - 16 * s.eff;
      if (s.rate === 0 && s.g > 175) d = Math.min(d, 6);
      s.g = clampG(s.g + d);
      s.shown = s.h === 6 && s.g >= 70 ? 348 : null; s.clean = false;   // a true low is never hidden behind the bad sample
    }
    if (s.g < 70) s.lows++;
  }
  // apply one choice. Dangerous choices are not applied: the preceptor does the safe thing instead (forced)
  function act(s, a) {
    var want = expected(s), ok = a === want, forced = null, use = a, mid = null;
    if (s.over) return null;
    if (s.g < 70 && a !== 'low') forced = use = 'low';
    else if (s.id === 'dka' && want === 'kcl' && a !== 'kcl') forced = use = 'kcl';
    else if (s.id === 'dka' && s.g < 150 && s.rate === 7 && (a === 'same' || a === 'd10')) forced = use = 'dex';
    else if (s.id === 'dka' && s.g < 150 && a === 'full') forced = use = 'dex';
    else if (s.id === 'stress' && s.shown == null && s.g < 100 && s.rate > 0 && a !== 'stop' && a !== 'low') forced = use = 'stop';
    else if (s.id === 'stress' && s.g < 140 && s.rate === 0 && a === 'up') forced = use = 'same';
    if (s.id === 'dka') {
      if (use === 'full') { s.rate = 7; s.dex = 0; }
      else if (use === 'dex') { s.rate = 3.5; s.dex = Math.max(1, s.dex); }
      else if (use === 'd10') s.dex = 2;
      else if (use === 'kcl') { s.rate = 0; s.kcl = true; }
      else if (use === 'stop') s.rate = 0;
      else if (use === 'low') { mid = low(s); s.rate = 3.5; s.dex = 2; s.eff = 1; }
    } else {
      if (use === 'up') { s.rate = s.rate === 0 ? Math.max(0.5, half(s.last)) : Math.min(8, s.rate + 1); }
      else if (use === 'half') { if (s.rate > 0) { s.last = s.rate; s.rate = half(s.rate); } }
      else if (use === 'stop') { if (s.rate > 0) s.last = s.rate; s.rate = 0; }
      else if (use === 'low') { if (s.rate > 0) s.last = s.rate; s.rate = 0; mid = low(s); s.eff = 0.3; }
      else if (use === 're' && s.shown != null) { s.shown = null; s.clean = true; mid = s.g; s.log.push({ h: s.h + 0.25, g: s.g, rate: s.rate, ok: null, mid: true }); }
    }
    s.off = s.rate === 0;
    s.done++; if (ok) s.hits++;
    return { ok: ok, want: want, forced: forced, used: use, mid: mid };
  }
  function low(s) { var m = clampG(s.g + (s.g < 180 ? 58 : 40)); s.g = m; s.log.push({ h: s.h + 0.25, g: m, rate: 0, ok: null, mid: true }); return m; }
  function next(s) { hour(s); s.log.push({ h: s.h, g: s.shown == null ? s.g : s.shown, rate: s.rate, ok: null, odd: s.shown != null }); if (s.h >= s.hrs) s.over = true; }
  var ACTS = {
    stress: [['up', 'Raise by 1 unit/h', 'right'], ['same', 'No change', 'check'], ['half', 'Halve the rate', 'gauge'], ['stop', 'Stop, recheck in 15 min', 'x'], ['low', 'Stop + dextrose IV, 15 min', 'syringe'], ['re', 'Repeat with a clean sample', 'refresh']],
    dka: [['same', 'No change', 'check'], ['full', 'Insulin 7 units/h, no dextrose', 'right'], ['dex', 'Add D5, insulin 3.5 units/h', 'cube'], ['d10', 'Same insulin, more dextrose', 'cube'], ['kcl', 'Pause insulin, KCl, call', 'bolt'], ['stop', 'Stop: glucose looks fine', 'x'], ['low', 'Stop + D50 IV, 15 min', 'syringe']]
  };
  window.InsMath = { create: create, act: act, next: next, expected: expected, delta: delta, half: half, daily: daily, mlh: mlh, r5: r5, ACTS: ACTS };

  /* ============================================================ the components */
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('InsUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    infpump: '<rect x="5" y="2" width="14" height="20" rx="2.5"/><rect x="8" y="5" width="8" height="6" rx="1"/><path d="M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18.5h.01M12 18.5h.01M15.5 18.5h.01"/>',
    ivport: '<path d="M2 8h8c3 0 3 4 6 4h6M2 16h8c3 0 3-4 6-4"/><circle cx="16" cy="12" r="2.2" fill="currentColor"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function on(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(+b.dataset.i, b); }); }); }
  function chips(list, cls, label) { return '<div class="in-chips" role="group" aria-label="' + esc(label) + '">' + list.map(function (x, i) { return '<button type="button" class="chip-b ' + cls + '" data-i="' + i + '" aria-pressed="false">' + esc(x) + '</button>'; }).join('') + '</div>'; }
  function verd(sev, ic, html) { return '<p class="in-verd" style="' + sevVars(sev) + '">' + icon(ic) + '<span>' + html + '</span></p>'; }
  function slider(o) {
    return '<div class="in-sl" data-s="' + o.id + '"><div class="in-slh"><label for="' + o.id + '">' + o.label + '</label><output class="in-out"></output></div><div class="in-slr"><button type="button" class="in-pm" data-d="-1" aria-label="Less: ' + esc(o.label) + '">−</button><input type="range" class="rng-neu" id="' + o.id + '" min="' + o.min + '" max="' + o.max + '" step="' + o.step + '" value="' + o.val + '"><button type="button" class="in-pm" data-d="1" aria-label="More: ' + esc(o.label) + '">+</button></div></div>';
  }
  function wire(root, fn) {
    $$('.in-sl', root).forEach(function (w) {
      var r = $('input', w); r.addEventListener('input', fn);
      $$('.in-pm', w).forEach(function (b) { b.addEventListener('click', function () { r.value = +r.value + (+b.dataset.d) * +r.step; fn(); }); });
    });
  }

  /* ------------------------------------------------------------ 1) glucose ruler */
  function Band(host, data) {
    var D = data.insband;
    host.classList.add('in');
    host.innerHTML = '<div class="card"><div class="in-ruler" role="group" aria-label="Glucose zones, mg/dL">' + D.marks.map(function (m, i) { return '<button type="button" class="in-z" data-i="' + i + '" style="' + sevVars(m.sev) + '" aria-pressed="false"><b>' + esc(m.v) + '</b><small>' + esc(m.label) + '</small></button>'; }).join('') + '</div><div class="in-bt" aria-live="polite"></div></div>';
    function show(i) { pressed($$('.in-z', host), function (b) { return +b.dataset.i === i; }); $('.in-bt', host).innerHTML = verd(D.marks[i].sev, i === D.start ? 'target' : D.marks[i].icon || 'warn', D.marks[i].text); }
    on(host, '.in-z', show); show(D.start);
  }

  /* ------------------------------------------------------------ 2) set-up picture */
  function setSVG(p) {
    function g(id, inner) { return '<g class="in-p' + (p === id ? ' on' : '') + '">' + inner + '</g>'; }
    return '<svg class="in-svg" viewBox="0 0 360 214" role="img" aria-label="Insulin bag, pump, primed tubing and the port closest to the patient">' +
      '<path class="in-hook" d="M66 20V10a6 6 0 0 1 12 0"/>' +
      '<path class="in-tube" d="M72 118v14c0 12 14 14 30 14h34"/><path class="in-tube" d="M196 146h48"/>' +
      '<path class="in-tube2" d="M262 40v66c0 26 4 40 14 40h32"/><rect class="in-bag2" x="236" y="6" width="52" height="38" rx="7"/><text class="in-t3" x="262" y="22" text-anchor="middle">carrier</text><text class="in-t3" x="262" y="36" text-anchor="middle">fluid</text>' +
      g('bag', '<path class="in-bag" d="M32 20h80a8 8 0 0 1 8 8v70c0 12-10 20-22 20H46c-12 0-22-8-22-20V28a8 8 0 0 1 8-8z"/><path class="in-liq" d="M28 44h88v52c0 12-8 18-18 18H46c-10 0-18-6-18-18z"/><rect class="in-lab" x="34" y="50" width="76" height="50" rx="5"/><text class="in-t1" x="72" y="66" text-anchor="middle">INSULIN</text><text class="in-t2" x="72" y="80" text-anchor="middle">100 units</text><text class="in-t2" x="72" y="94" text-anchor="middle">100 mL</text>') +
      g('pump', '<rect class="in-pump" x="134" y="104" width="66" height="84" rx="10"/><rect class="in-scr" x="141" y="112" width="52" height="36" rx="5"/><text class="in-lcd" x="167" y="129" text-anchor="middle">4</text><text class="in-lcd2" x="167" y="142" text-anchor="middle">units/h</text><circle class="in-b1" cx="152" cy="166" r="6"/><circle class="in-b2" cx="167" cy="166" r="6"/><circle class="in-b3" cx="182" cy="166" r="6"/>') +
      g('prime', '<path class="in-cup" d="M26 158h44l-5 44H31z"/><path class="in-cupl" d="M30 176h36l-3 24H33z"/><text class="in-t1" x="48" y="192" text-anchor="middle">20 mL</text><path class="in-drop" d="M48 140c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10z"/>') +
      g('line', '<path class="in-tube in-hot" d="M244 146h64"/><circle class="in-port" cx="274" cy="146" r="9"/><path class="in-arm" d="M304 128c18-6 38-4 56 0v36c-18 4-38 6-56 0z"/><text class="in-t3" x="333" y="150" text-anchor="middle">patient</text><text class="in-t3" x="266" y="172" text-anchor="middle">closest port</text>') +
      g('two', '<circle class="in-h1" cx="104" cy="184" r="7"/><path class="in-h1" d="M92 210c0-20 24-20 24 0z"/><circle class="in-h2" cx="222" cy="184" r="7"/><path class="in-h2" d="M210 210c0-20 24-20 24 0z"/>') + '</svg>';
  }
  function Setup(host, data) {
    var D = data.insset;
    host.classList.add('in');
    host.innerHTML = '<div class="card in-two"><div class="in-pic"></div><div>' + chips(D.parts.map(function (p, i) { return p.label; }), 'in-sp', 'Set-up part') + '<div class="in-st" aria-live="polite"></div></div></div>';
    function show(i) { pressed($$('.in-sp', host), function (b) { return +b.dataset.i === i; }); $('.in-pic', host).innerHTML = setSVG(D.parts[i].id); $('.in-st', host).innerHTML = '<p class="in-det">' + D.parts[i].text + '</p>'; }
    on(host, '.in-sp', show); show(0);
  }

  /* ------------------------------------------------------------ 3) independent double check game */
  function CheckGame(host, data) {
    var D = data.inscheck, i, right, T = [['bag', 'Vial + bag', 'flask'], ['pump', 'Pump', 'infpump'], ['tube', 'Tubing', 'drop'], ['line', 'Line', 'ivport']];
    host.classList.add('in');
    host.innerHTML = '<div class="card in-ck"><div class="in-h"><h3>You are the second nurse</h3><span class="in-n"></span></div><div class="in-cb"></div></div>';
    function start() { i = 0; right = 0; open(); }
    function open(focus) {
      var r = D.rounds[i];
      $('.in-n', host).textContent = (i + 1) + ' / ' + D.rounds.length;
      $('.in-cb', host).innerHTML = '<p class="in-or" tabindex="-1">' + icon('list') + '<span><b>Order:</b> ' + r.order + '</span></p><p class="in-q">Tap what is wrong. Nothing wrong? Start it.</p><div class="in-tiles">' + T.map(function (t) { return '<button type="button" class="in-tile" data-k="' + t[0] + '">' + icon(t[2]) + '<span><small>' + t[1] + '</small><b>' + r[t[0]] + '</b></span></button>'; }).join('') + '</div><button type="button" class="btn in-go" data-k="ok">' + icon('check') + 'All correct: start it</button><div class="in-fb" aria-live="polite"></div>';
      if (focus) $('.in-or', host).focus({ preventScroll: true });
      $$('[data-k]', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.k); }); });
    }
    function pick(k) {
      var r = D.rounds[i], ans = r.wrong || 'ok', ok = k === ans, last = i === D.rounds.length - 1;
      if (ok) right++;
      $$('[data-k]', host).forEach(function (b) { b.disabled = true; if (b.dataset.k === ans) b.classList.add(r.wrong ? 'bad' : 'yes'); });
      $('.in-fb', host).innerHTML = '<p class="fb ' + (ok ? 'fb-ok' : 'fb-no') + '">' + icon(ok ? 'check' : 'x') + '<span><b>' + (ok ? (r.wrong ? 'Caught it.' : 'Right: safe to start.') : (r.wrong ? 'Missed it.' : 'This one was fine.')) + '</b> ' + r.why + '</span></p><button type="button" class="btn in-nx">' + (last ? 'See my score' : 'Next set-up') + icon('right') + '</button>';
      $('.in-go', host).hidden = true;
      var n = $('.in-nx', host); n.addEventListener('click', function () { if (last) end(); else { i++; open(true); } }); n.focus({ preventScroll: true });
    }
    function end() {
      $('.in-cb', host).innerHTML = '<p class="in-or" tabindex="-1">' + icon('star') + '<span><b>' + right + ' of ' + D.rounds.length + '</b> set-ups judged correctly.</span></p>' + verd('normal', 'check', D.end) + '<button type="button" class="btn in-ag">' + icon('refresh') + 'Again</button>';
      $('.in-or', host).focus({ preventScroll: true });
      $('.in-ag', host).addEventListener('click', start);
    }
    start();
  }

  /* ------------------------------------------------------------ 4) before you start: the gate */
  function Gate(host, data) {
    var D = data.insgate, id = U.uid('ig'), st = D.checks.map(function () { return false; });
    host.classList.add('in');
    host.innerHTML = '<div class="card in-two"><div>' + slider({ id: id, label: 'Potassium (K⁺)', min: 2.8, max: 6.2, step: 0.1, val: D.start }) + '<div class="in-kb" aria-hidden="true"><i class="a"></i><i class="b"></i><i class="c"></i></div><div class="in-kt"></div><div class="in-tg" role="group" aria-label="Tick when ready">' + D.checks.map(function (c, i) { return '<button type="button" class="in-tk" data-i="' + i + '" aria-pressed="false"><i>' + icon('check') + '</i><span>' + esc(c.label) + '</span></button>'; }).join('') + '</div></div><div class="in-gr" aria-live="polite"></div></div>';
    function calc() {
      var k = Math.round(+$('#' + id, host).value * 10) / 10, b = D.bands.filter(function (x) { return k < x.max; })[0], miss = D.checks.filter(function (c, i) { return !st[i]; }), kOk = k >= 3.5, open = kOk && !miss.length;
      $('.in-out', host).innerHTML = '<b>' + k.toFixed(1) + '</b> mEq/L';
      $('.in-kt', host).innerHTML = verd(b.sev, kOk ? 'check' : 'x', '<b>' + b.label + '.</b> ' + b.text);
      pressed($$('.in-tk', host), function (z) { return st[+z.dataset.i]; });
      $('.in-gr', host).innerHTML = '<svg class="in-svg in-gate" viewBox="0 -32 320 158" role="img" aria-label="' + (open ? 'Gate open' : 'Gate closed') + '"><rect class="in-road" x="0" y="96" width="320" height="26" rx="6"/><rect class="in-post" x="196" y="28" width="14" height="80" rx="4"/><g class="in-armg' + (open ? ' up' : '') + '"><rect class="in-bar" x="118" y="52" width="86" height="13" rx="6"/><path class="in-st1" d="M130 52l10 13h14l-10-13zM162 52l10 13h14l-10-13z"/></g><circle class="' + (open ? 'in-gl' : 'in-rl') + '" cx="203" cy="20" r="13"/><g transform="translate(' + (open ? 226 : 6) + ' 66)"><rect class="in-bagc" width="58" height="38" rx="7"/><text class="in-t1" x="29" y="24" text-anchor="middle">insulin</text><circle class="in-wh" cx="14" cy="42" r="6"/><circle class="in-wh" cx="44" cy="42" r="6"/></g></svg>' +
        (open ? verd('normal', 'check', '<b>Gate open.</b> Second nurse checks, then start. Next glucose in 1 hour.') : verd('critical', 'hand', '<b>Not yet.</b> ' + (kOk ? '' : 'K⁺ first. ') + miss.map(function (c) { return c.no; }).join(' '))) + '<p class="in-note">' + D.note + '</p>';
    }
    on(host, '.in-tk', function (i) { st[i] = !st[i]; calc(); });
    wire(host, calc); calc();
  }

  /* ------------------------------------------------------------ 5) run the drip */
  var WHY = {
    stress: {
      up: function (s) { return s.rate === 0 ? 'Off, and back to 140 or more: restart at half the last rate.' : 'Over 180 and not falling: up 1 unit/h.'; },
      same: function (s) { return s.rate === 0 ? 'Still under 140: leave it off and keep checking.' : s.g > 180 ? 'High, but already coming down. More now means a low later.' : '140–180: in the goal. Leave it.'; },
      half: function (s) { return window.InsMath.delta(s) < -60 ? 'Down more than 60 in one hour. The number is fine, <b>the speed is not</b>.' : '100–139: too close to a low. Halve it.'; },
      stop: function () { return 'Under 100 on a drip: stop, recheck in 15 minutes.'; },
      low: function () { return 'Under 70: drip off, dextrose IV per order, recheck in 15 minutes.'; },
      re: function () { return '348 does not fit. Drawn next to a D5 line: <b>stop, waste, clean site, repeat</b>. Never dose on a number you don’t believe.'; }
    },
    dka: {
      same: function (s) { return s.g >= 250 ? 'Fixed rate, glucose falling. Leave it.' : s.g < 150 ? 'Lower than the 150–200 goal, but D10 is already on. <b>Call, and recheck early.</b> Ketones still need the insulin.' : 'Dextrose and insulin are balanced. Ketones still need the insulin.'; },
      full: function () { return '250 or more with ketones: 0.1 units/kg/h = 7 units/h, no dextrose yet.'; },
      dex: function () { return 'Under 250 with ketones: add dextrose, insulin 0.05 units/kg/h = 3.5. <b>Slower, not off.</b>'; },
      d10: function () { return 'Under 170 and ketones still up: <b>feed the insulin</b>, don’t stop it.'; },
      kcl: function () { return '<b>K⁺ under 3.5:</b> pause insulin, KCl per order, call. This is the real reason to pause.'; },
      low: function () { return 'Under 70: treat first, then restart lower with more dextrose.'; }
    }
  };
  function Sim(host, data) {
    var D = data.inssim, M = window.InsMath, s, p, waiting;
    host.classList.add('in');
    host.innerHTML = '<div class="card in-sim"><div class="seg seg-sm in-pt" role="group" aria-label="Patient">' + D.pts.map(function (x, i) { return '<button type="button" class="seg-b" data-i="' + i + '"><b>' + esc(x.tab) + '</b></button>'; }).join('') + '</div><p class="in-who"></p><details class="in-card"><summary><b>EXAMPLE card, not a real protocol</b></summary><dl></dl><p class="in-note in-foot"></p></details><div class="in-two"><div class="in-l"></div><div class="in-r"></div></div></div>';
    function name(id) { var a = M.ACTS[p.id].filter(function (x) { return x[0] === id; })[0]; return id === 'up' && s.rate === 0 ? 'Restart at ' + Math.max(0.5, M.half(s.last)) + ' unit' + (Math.max(0.5, M.half(s.last)) === 1 ? '' : 's') + '/h' : a[1]; }
    function graph() {
      var dka = p.id === 'dka', hi = dka ? 480 : 360, lo = 40, X = function (h) { return 52 + h * 28.6; }, Y = function (g) { return 126 - (clamp(g, lo, hi) - lo) / (hi - lo) * 116; };
      var band = dka ? [150, 200] : [140, 180], L = s.log, pts = L.filter(function (q) { return !q.odd; }), mr = dka ? 8 : 6;
      return '<svg class="in-svg in-graph" viewBox="0 0 352 188" role="img" aria-label="Glucose by hour: ' + L.map(function (q) { return q.g; }).join(', ') + '"><rect class="in-goal" x="42" y="' + Y(band[1]) + '" width="304" height="' + (Y(band[0]) - Y(band[1])) + '"/><rect class="in-lowz" x="42" y="' + Y(70) + '" width="304" height="' + (126 - Y(70)) + '"/>' +
        [70, band[0], band[1]].concat(dka ? [250, 400] : [300]).map(function (v) { return '<text class="in-ax" x="38" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '</text>'; }).join('') +
        '<polyline class="in-pl" points="' + pts.map(function (q) { return X(q.h) + ',' + Y(q.g); }).join(' ') + '"/>' +
        L.map(function (q, k) { var c = k === L.length - 1 ? ' cur' : ''; return '<circle class="in-pp' + c + (q.g < 70 ? ' lo' : '') + (q.odd ? ' odd' : '') + '" cx="' + X(q.h) + '" cy="' + Y(q.g) + '" r="' + (c ? 6.5 : q.mid ? 3 : 4) + '"/>'; }).join('') +
        L.filter(function (q) { return !q.mid; }).map(function (q) { var h = q.rate / mr * 26; return '<rect class="in-rb" x="' + (X(q.h) - 9) + '" y="' + (164 - h) + '" width="18" height="' + Math.max(1, h) + '" rx="2"/>'; }).join('') +
        [0, 2, 4, 6, 8, 10].map(function (h) { return '<text class="in-ax" x="' + X(h) + '" y="182" text-anchor="middle">' + h + ' h</text>'; }).join('') + '<text class="in-ax" x="38" y="160" text-anchor="end">units</text></svg>';
    }
    function left() {
      var g = s.shown == null ? s.g : s.shown, d = g - s.prev, dka = p.id === 'dka', fast = d < (dka ? -90 : -60);
      function cell(l, v, c) { return '<div class="' + (c || '') + '"><small>' + l + '</small><b>' + v + '</b></div>'; }
      $('.in-l', host).innerHTML = graph() + '<div class="in-cells">' + cell('Glucose', g, g < 70 ? 'bad' : g > (dka ? 250 : 180) ? 'hi' : g < (dka ? 150 : 140) ? 'hi' : 'good') + cell('in 1 h', (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d), fast ? 'bad' : '') + cell('Insulin', s.rate + '<em> units/h</em>', s.rate === 0 ? 'hi' : '') +
        (dka ? cell(s.kNow ? 'K⁺ now' : 'K⁺', s.kNow ? s.k.toFixed(1) : 'due next', s.kNow && s.k < 3.5 ? 'bad' : '') + cell('Ketones', s.boh.toFixed(1)) + cell('Dextrose', ['none', 'D5', 'D10'][s.dex]) : '') + '</div>';
    }
    function cue() {
      var h = s.h, t = '';
      if (p.id === 'stress') t = s.g < 70 ? 'He is sweaty and shaky.' : h === 0 ? 'Drip on for 1 hour at 2 units/h. Glucose has not come down yet.' : s.shown != null ? 'This sample came from the central line, next to running D5. He looks the same.' : s.clean ? 'Clean sample. This number is real: use the card again.' : h === 3 ? 'Epinephrine was turned off an hour ago.' + (s.g >= 140 && s.g <= 180 ? ' Lovely number?' : '') : h === 8 ? 'He just ate lunch, his first full meal.' : s.rate === 0 ? 'The drip is off.' : 'Awake, sipping water.';
      else t = s.g < 70 ? 'She is sweaty and shaky.' : h === 0 ? 'Fluids in, K⁺ over 5.0, insulin running. No KCl yet.' : s.kNow && s.k < 3.5 ? 'Lab calls the K⁺. Her legs feel weak.' : s.rate === 0 ? 'The insulin is off and ketones are climbing. K⁺ is 3.5 or more.' : s.g < 250 ? 'She feels better and asks if the drip can stop.' : 'Breathing deep and fast. KCl per order when K⁺ is 3.5–5.0.';
      return t;
    }
    function begin(i) { p = D.pts[i]; s = M.create(p.id); pressed($$('.in-pt .seg-b', host), function (b) { return +b.dataset.i === i; }); $('.in-who', host).innerHTML = p.who; $('.in-card dl', host).innerHTML = p.card.map(function (c) { return '<div><dt>' + c[0] + '</dt><dd>' + c[1] + '</dd></div>'; }).join(''); $('.in-foot', host).innerHTML = p.foot || ''; $('.in-foot', host).hidden = !p.foot; $('.in-card', host).open = true; open(); }
    function open(focus) {
      waiting = false; left();
      $('.in-r', host).innerHTML = '<p class="in-cue" tabindex="-1"><b>Hour ' + s.h + '.</b> ' + cue() + '</p><div class="in-acts" role="group" aria-label="What do you do?">' + M.ACTS[p.id].map(function (a) { return '<button type="button" class="in-act" data-a="' + a[0] + '"' + (a[0] === 'half' && s.rate === 0 ? ' disabled' : '') + '>' + icon(a[2]) + '<span>' + esc(name(a[0])) + '</span></button>'; }).join('') + '</div><div class="in-fb" aria-live="polite"></div>';
      if (focus) $('.in-cue', host).focus({ preventScroll: true });
      $$('.in-act', host).forEach(function (b) { b.addEventListener('click', function () { choose(b.dataset.a); }); });
    }
    function choose(a) {
      if (waiting) return; waiting = true;
      var want = M.expected(s), why = WHY[p.id][want](s), wn = name(want), r = M.act(s, a), last = s.h >= s.hrs - 1, again = r.used === 're' && r.mid != null && (r.mid < 140 || r.mid > 180 || M.expected(s) !== 'same');
      left();
      $$('.in-act', host).forEach(function (b) { b.disabled = true; if (b.dataset.a === want) b.classList.add('yes'); else if (b.dataset.a === a) b.classList.add('no'); });
      $('.in-fb', host).innerHTML = '<p class="fb ' + (r.ok ? 'fb-ok' : 'fb-no') + '">' + icon(r.ok ? 'check' : 'x') + '<span>' + (r.ok ? '<b>Follows the card.</b> ' : '<b>Card: ' + esc(wn) + '.</b> ') + why + (r.forced ? ' <b>Your preceptor stepped in and did the safe thing.</b>' : r.ok ? '' : ' Your choice is running: watch what it does.') + (r.mid ? (r.used === 're' ? ' New sample: <b>' : ' 15 minutes later: <b>') + r.mid + '</b>.' : '') + '</span></p><button type="button" class="btn in-nx">' + (again ? 'Now act on ' + r.mid : last ? 'Last hour' : 'One hour later') + icon('right') + '</button>';
      var n = $('.in-nx', host); n.addEventListener('click', function () { if (again) { open(true); return; } M.next(s); if (s.over) end(); else open(true); }); n.focus({ preventScroll: true });
    }
    function end() {
      left();
      $('.in-r', host).innerHTML = '<p class="in-cue" tabindex="-1"><b>10 hours done.</b> You followed the card <b>' + s.hits + ' of ' + s.done + '</b> times. Lows under 70: <b>' + s.lows + '</b>.</p>' + verd('normal', 'check', p.end) + '<button type="button" class="btn in-ag">' + icon('refresh') + 'Run it again</button>';
      $('.in-cue', host).focus({ preventScroll: true });
      $('.in-ag', host).addEventListener('click', function () { begin(D.pts.indexOf(p)); });
    }
    on(host, '.in-pt .seg-b', begin); begin(0);
    host.firstChild.insertAdjacentHTML('beforeend', '<p class="in-note">' + D.note + '</p>');
  }

  /* ------------------------------------------------------------ 6) when the meter lies */
  function Meter(host, data) {
    var D = data.insmeter;
    host.classList.add('in');
    host.innerHTML = '<div class="card">' + chips(D.items.map(function (x) { return x.label; }), 'in-mt', 'Meter trap') + '<div class="in-two in-mb" aria-live="polite"></div>' + verd('info', 'flask', D.fix) + '<p class="in-note">' + D.note + '</p></div>';
    function W(v) { return clamp(v / 450 * 100, 2, 100); }
    function show(i) {
      var x = D.items[i], sev = x.real && x.real < 70 ? 'critical' : 'normal';
      pressed($$('.in-mt', host), function (b) { return +b.dataset.i === i; });
      $('.in-mb', host).innerHTML = '<div><div class="in-br"><span>Meter says</span><b>' + x.meter + '</b><div class="in-tr"><i class="m" style="width:' + W(x.meter) + '%"></i></div></div><div class="in-br"><span>Real blood glucose</span><b style="' + sevVars(x.range ? 'moderate' : sev) + ';color:var(--sev-t)">' + (x.range ? 'could be ' + x.range[0] + ' or ' + x.range[1] : x.real) + '</b><div class="in-tr">' + (x.range ? '<i class="r" style="margin-left:' + W(x.range[0]) + '%;width:' + (W(x.range[1]) - W(x.range[0])) + '%"></i>' : '<i style="width:' + W(x.real) + '%;' + sevVars(sev) + ';background:var(--sev)"></i>') + '</div></div></div><p class="in-det"><b class="in-tag">' + esc(x.tag) + '</b> ' + x.text + '</p>';
    }
    on(host, '.in-mt', show); show(0);
  }

  /* ------------------------------------------------------------ 7) what changes the need */
  function Need(host, data) {
    var D = data.insneed, A = { up: ['▲', 'more insulin', 'severe'], down: ['▼', 'less insulin', 'critical'], both: ['▲▼', 'either way', 'moderate'], trip: ['●', 'plan it', 'info'] };
    host.classList.add('in');
    host.innerHTML = '<div class="card"><div class="in-ng" role="group" aria-label="What changed?">' + D.items.map(function (x, i) { var a = A[x.dir]; return '<button type="button" class="in-nb" data-i="' + i + '" style="' + sevVars(a[2]) + '" aria-pressed="false">' + icon(x.icon) + '<b>' + esc(x.label) + '</b><small>' + a[0] + ' ' + a[1] + '</small></button>'; }).join('') + '</div><div class="in-nd" aria-live="polite"></div></div>';
    function show(i) { var x = D.items[i]; pressed($$('.in-nb', host), function (b) { return +b.dataset.i === i; }); $('.in-nd', host).innerHTML = verd(A[x.dir][2], x.icon, '<b>' + x.head + '</b> ' + x.text); }
    on(host, '.in-nb', show); show(0);
  }

  /* ------------------------------------------------------------ 8) coming off */
  function Off(host, data) {
    var D = data.insoff, M = window.InsMath, id = U.uid('io'), t = 0, e = 0, pct = 1, P = [60, 70, 80];
    host.classList.add('in');
    host.innerHTML = '<div class="card in-two"><div><h3>When? Basal first</h3>' + chips(D.times.map(function (x) { return x.label; }), 'in-tm', 'When is basal insulin given?') + '<div class="in-tl" aria-live="polite"></div></div><div><h3>How much? See the math</h3>' + slider({ id: id, label: 'Steady rate, last 6–8 h', min: 0.5, max: 6, step: 0.5, val: D.rate }) + '<div class="in-row"><span>Safety cut: give</span>' + chips(P.map(function (x) { return x + '%'; }), 'in-pc', 'Percent of the 24-hour need') + '</div><div class="in-eq" aria-live="polite"></div>' + chips(D.eat.map(function (x) { return x.label; }), 'in-et', 'Is the patient eating?') + '<p class="in-det in-ed" aria-live="polite"></p></div><div class="in-full"><p class="in-note">' + D.note + '</p><details class="in-more"><summary>Why do units differ?</summary><p>' + D.more + '</p></details></div></div>';
    function time(i) {
      var x = D.times[i], X = function (h) { return 60 + (h + 3) * 34; }; t = i;
      pressed($$('.in-tm', host), function (b) { return +b.dataset.i === i; });
      var b0 = X(-x.lead), full = Math.min(346, b0 + 68), gap = x.lead < 1;
      $('.in-tl', host).innerHTML = '<svg class="in-svg" viewBox="0 0 352 118" role="img" aria-label="' + esc(x.label) + '"><text class="in-t2" x="54" y="33" text-anchor="end">Drip</text><rect class="in-dr" x="60" y="18" width="' + (X(0) - 60) + '" height="22" rx="5"/><text class="in-t2" x="54" y="67" text-anchor="end">Basal</text><path class="in-ba" d="M' + b0 + ' 74L' + full + ' 52H346V74z"/>' + (gap ? '<rect class="in-gap" x="' + X(0) + '" y="14" width="' + (full - X(0)) + '" height="64" rx="5"/><text class="in-t1 in-gt" x="' + Math.min(306, (X(0) + full) / 2) + '" y="33" text-anchor="middle">no cover</text>' : '') + '<path class="in-stop" d="M' + X(0) + ' 8V84"/><text class="in-t2" x="' + X(0) + '" y="100" text-anchor="' + (x.lead < 0 ? 'end' : 'middle') + '">drip off</text><path class="in-inj" d="M' + b0 + ' 78v8"/>' + (x.lead === 0 ? '' : '<text class="in-t2" x="' + (gap ? b0 + 2 : b0) + '" y="100" text-anchor="' + (gap ? 'start' : 'middle') + '">basal</text>') + '</svg>' + verd(x.sev, gap ? 'warn' : 'check', x.text);
    }
    function calc() {
      var r = +$('#' + id, host).value, c = M.daily(r, P[pct]);
      $('.in-out', host).innerHTML = '<b>' + r + '</b> units/h';
      pressed($$('.in-pc', host), function (b) { return +b.dataset.i === pct; });
      $('.in-eq', host).innerHTML = '<span>' + r + ' × 24 h = <b>' + c.day + '</b></span><span>× ' + P[pct] + '% = <b class="big">' + c.sc + ' units</b> a day</span>';
      eat(e);
    }
    function eat(i) { e = i; pressed($$('.in-et', host), function (b) { return +b.dataset.i === i; }); var c = M.daily(+$('#' + id, host).value, P[pct]).sc; $('.in-ed', host).innerHTML = D.eat[i].text.replace('{half}', Math.round(c / 2)); }
    on(host, '.in-tm', time); on(host, '.in-pc', function (i) { pct = i; calc(); }); on(host, '.in-et', eat);
    wire(host, calc); time(0); calc();
  }

  S.register('insband', Band, 'insband');
  S.register('insset', Setup, 'insset');
  S.register('inscheck', CheckGame, 'inscheck');
  S.register('insgate', Gate, 'insgate');
  S.register('inssim', Sim, 'inssim');
  S.register('insmeter', Meter, 'insmeter');
  S.register('insneed', Need, 'insneed');
  S.register('insoff', Off, 'insoff');
})();
