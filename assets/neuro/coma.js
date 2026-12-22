/*!
 * ComaUI — five drawings/controls for modules/neurological/brain-death.html (cmstate, cmgate, cmhead, cmapnea) and
 * modules/neurological/encephalopathy.html (cmbrain). Vanilla JS, offline, no sound. Load after shock.js and assets/skills/icp.js;
 * chips and rows use assets/skills/icp.css. Styles in coma.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   cmstate  { items:[{id:'coma'|'veg'|'lock'|'bd', label, sev, think, stem (0-1 light), eyes:0|1, facts:[[question, answer, 'y'|'n'|'m']], text (html)}] }
 *   cmgate   { items:[{icon, big, label, text (html)}], wait, ready (html) }          tap every tile, then the gate opens
 *   cmhead   { items:[{id:'pupil'|'cornea'|'turn'|'cold'|'gag'|'cough'|'pain'|'spine', label, rows:[row]}] }   numbered spots can be tapped too
 *   cmapnea  { starts:[mmHg], start (index), rate (mmHg/min), max (min), stops:[{label, sev, text (html)}], note (html) }   model in gasAt()
 *   cmbrain  { items:[{id, icon, label, sev, rows:[row]}] }                           11 switches around a brain
 * PUBLIC: window.ComaUI = { gasAt(start, minute, rate) -> {co2, up, ph, ok} }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('ComaUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    cmban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    cmtalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    cmcube: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5"/>',
    cmpill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    cmzz: '<path d="M4 8h7l-7 9h7M14 4h6l-6 7h6"/>',
    cmcloud: '<path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.500-1A4.500 4.500 0 0 0 7 18z"/>',
    cmscan: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function chips(items, cols) { return '<div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + items.map(function (x, i) { return '<button type="button" class="chip-b p-b" style="' + sevVars(x.sev || 'info') + '" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div>'; }

  /* ---------- 1) four states: which parts of the brain still work ---------- */
  function stateFig(x) {
    var eye = x.eyes ? '<path class="cm-wh" d="M56 106Q66 95 80 104Q68 115 56 106Z"/><circle class="cm-pu" cx="66" cy="105" r="4.500"/>' : '<path class="cm-ln" d="M57 104Q67 112 80 105"/>';
    return '<svg class="ic-svg cm-side" viewBox="0 0 250 226" role="img" aria-label="Side view of the head: ' + esc(x.label) + '">' +
      '<path class="cm-skin" d="M66 224L70 192C48 194 40 186 43 170L36 158L42 146L24 134L42 104C40 44 86 8 142 8C204 8 242 50 238 104C236 142 218 160 200 172V224Z"/>' + eye +
      '<path class="cm-th" style="fill-opacity:' + x.think + '" d="M78 90C74 50 108 26 146 26C190 26 222 56 220 96C218 116 206 124 190 124C172 124 166 130 152 128C132 126 118 132 104 122C88 118 80 106 78 90Z"/>' +
      '<path class="cm-gy" d="M96 78q14 -16 28 -2t28 -4t28 4t22 4M104 104q14 -12 26 0t26 -4t26 2M124 52q14 -10 26 0t30 4"/>' +
      '<path class="cm-st" style="fill-opacity:' + x.stem + '" d="M146 132C156 134 166 132 176 130L180 160L172 222H150L152 164Z"/>' +
      '</svg>';
  }
  function State(host, data) {
    var D = data.cmstate; host.classList.add('ic', 'cm');
    host.innerHTML = '<div class="card">' + chips(D.items, 4) + '<div class="cm-st2"><div class="c-f"></div><ul class="cm-facts"></ul></div><p class="cm-leg"><i class="a"></i>thinking brain <i class="b"></i>brainstem <i class="c"></i>not working</p><div class="c-t" aria-live="polite"></div></div>';
    var bs = $$('.p-b', host);
    function show(i) {
      var x = D.items[i]; press(bs, i); $('.c-f', host).innerHTML = stateFig(x);
      $('.cm-facts', host).innerHTML = x.facts.map(function (f) { return '<li class="f-' + f[2] + '"><span>' + esc(f[0]) + '</span><b>' + esc(f[1]) + '</b></li>'; }).join('');
      $('.c-t', host).innerHTML = '<div class="ic-v" style="' + sevVars(x.sev) + '">' + icon('info') + '<div>' + x.text + '</div></div>';
    }
    bs.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); }); show(0);
  }

  /* ---------- 2) the gate ---------- */
  function Gate(host, data) {
    var D = data.cmgate, seen = {}, n = D.items.length; host.classList.add('ic', 'cm');
    host.innerHTML = '<div class="card"><div class="cm-bar"><b class="g-n"></b><span class="g-s">' + D.items.map(function () { return '<i></i>'; }).join('') + '</span></div><div class="cm-tiles">' + D.items.map(function (x, i) {
      return '<button type="button" class="cm-tile" data-i="' + i + '" aria-pressed="false">' + icon(x.icon) + '<span><b>' + esc(x.big) + '</b><small>' + esc(x.label) + '</small></span></button>'; }).join('') + '</div><div class="g-t" aria-live="polite"></div></div>';
    var bs = $$('.cm-tile', host);
    function paint(i) {
      var c = Object.keys(seen).length;
      $('.g-n', host).textContent = c === n ? 'Gate open' : c + ' of ' + n; $$('.g-s i', host).forEach(function (e, k) { e.className = k < c ? 'on' : ''; }); $('.cm-bar', host).classList.toggle('open', c === n);
      $('.g-t', host).innerHTML = (i == null ? '<p class="cm-hint">' + esc(D.wait) + '</p>' : '<div class="ic-v" style="' + sevVars('info') + '">' + icon(D.items[i].icon) + '<div>' + D.items[i].text + '</div></div>') + (c === n ? '<div class="ic-v" style="' + sevVars('normal') + '">' + icon('check') + '<div>' + D.ready + '</div></div>' : '');
    }
    bs.forEach(function (b, i) { b.addEventListener('click', function () { seen[i] = 1; b.classList.add('seen'); press(bs, i); paint(i); }); }); paint();
  }

  /* ---------- 3) the exam on a drawn head ---------- */
  var SPOT = { pupil: [80, 108], cornea: [194, 108], pain: [136, 52], turn: [58, 152], cold: [231, 116], gag: [112, 146], cough: [160, 168] };
  function headFig(x, items) {
    var id = x.id, s = '';
    if (id === 'spine') {
      return '<svg class="ic-svg cm-head" viewBox="0 0 300 226" role="img" aria-label="A leg that bends by a reflex from the spinal cord"><path class="cm-bed" d="M10 196H290"/>' +
        '<path class="cm-limb" d="M30 172L130 172"/><path class="cm-limb dim" d="M130 172L262 178"/><path class="cm-limb" d="M130 172L196 104L236 172"/><path class="cm-limb ft" d="M236 172L262 158"/>' +
        '<path class="cm-loop" d="M246 142C240 60 110 40 62 140"/><path class="cm-loop" d="M52 128l9 14 13 -10"/><path class="cm-cord" d="M22 160H86"/><text x="146" y="56" text-anchor="middle">touch goes to the spine…</text><text x="146" y="216" text-anchor="middle">…and the leg answers. No brain needed.</text></svg>';
    }
    s += '<path class="cm-skin" d="M112 176V206C100 214 74 216 52 226H220C198 216 172 214 160 206V176Z"/><ellipse class="cm-skin" cx="62" cy="102" rx="10" ry="17"/><ellipse class="cm-skin" cx="210" cy="102" rx="10" ry="17"/>' +
      '<path class="cm-skin" d="M66 92C64 38 96 14 136 14C176 14 208 38 206 92C206 146 178 186 136 186C94 186 66 146 66 92Z"/><path class="cm-hair" d="M63 86C52 26 96 4 136 4C176 4 220 26 209 86C200 48 174 36 136 36C98 36 72 48 63 86Z"/>';
    [100, 172].forEach(function (cx) { s += '<ellipse class="cm-wh" cx="' + cx + '" cy="92" rx="19" ry="12"/><circle class="cm-ir" cx="' + cx + '" cy="92" r="10"/><circle class="cm-pu" cx="' + cx + '" cy="92" r="6.500"/><path class="cm-ln" d="M' + (cx - 18) + ' 70q18 -8 36 0"/>'; });
    s += '<path class="cm-ln" d="M136 100v22h-7"/><path class="cm-mouth" d="M112 146Q136 138 160 146Q136 160 112 146Z"/><path class="cm-tube" d="M142 148C146 166 150 184 168 206"/>';
    if (id === 'pupil') s += '<path class="cm-beam" d="M22 62L96 84V100L22 78Z"/><rect class="cm-tool" x="-6" y="58" width="32" height="24" rx="5"/>';
    if (id === 'cornea') s += '<path class="cm-stick" d="M250 58L184 90"/><circle class="cm-cot" cx="182" cy="91" r="6"/>';
    if (id === 'turn') s += '<path class="cm-arr" d="M40 122H0m12 -11l-12 11 12 11M248 128H282m-12 -11l12 11 -12 11"/>';
    if (id === 'cold') s += '<path class="cm-ice" d="M288 92H236M236 86V98"/><rect class="cm-syr" x="244" y="82" width="40" height="20" rx="4"/><path class="cm-ice" d="M236 92L220 98"/>';
    if (id === 'gag') s += '<path class="cm-stick" d="M36 186L124 149"/>';
    if (id === 'cough') s += '<path class="cm-cath" d="M250 226C210 226 178 218 164 200C152 184 146 166 143 150"/>';
    if (id === 'pain') s += '<path class="cm-arr" d="M136 -12V38m-10 -12l10 13 10 -13"/>';
    items.forEach(function (y, n) { var p = SPOT[y.id]; if (!p) return; var on = y.id === id; s += '<g class="cm-sp' + (on ? ' on' : '') + '" data-n="' + n + '"><circle class="hit" cx="' + p[0] + '" cy="' + p[1] + '" r="24"/><circle class="d" cx="' + p[0] + '" cy="' + p[1] + '" r="10.500"/><text x="' + p[0] + '" y="' + (p[1] + 4.500) + '" text-anchor="middle">' + (n + 1) + '</text></g>'; });
    return '<svg class="ic-svg cm-head" viewBox="-14 -14 308 240" role="img" aria-label="Drawn head with seven test spots: ' + esc(x.label) + '">' + s + '</svg>';
  }
  function Head(host, data) {
    var D = data.cmhead; host.classList.add('ic', 'cm');
    host.innerHTML = '<div class="card">' + chips(D.items.map(function (x, i) { return { label: (x.id === 'spine' ? '' : (i + 1) + ' ') + x.label, sev: x.sev }; }), 4) + '<div class="ic-two"><div class="h-f"></div><div class="h-r" aria-live="polite"></div></div></div>';
    var bs = $$('.p-b', host);
    function show(i) {
      press(bs, i); $('.h-f', host).innerHTML = headFig(D.items[i], D.items); $('.h-r', host).innerHTML = D.items[i].rows.map(row).join('');
      var svg = $('.h-f svg', host);   /* the nearest number wins, so close spots never steal a tap */
      svg.addEventListener('click', function (e) {
        var m = svg.getScreenCTM(); if (!m || !e.target.closest('.cm-sp')) return;
        var q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()), best = -1, far = 1e9;
        D.items.forEach(function (y, n) { var p = SPOT[y.id], d = p ? Math.hypot(p[0] - q.x, p[1] - q.y) : 1e9; if (d < far) { far = d; best = n; } });
        if (best >= 0) show(best);
      });
    }
    bs.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); }); show(0);
  }

  /* ---------- 4) apnea test: teaching model, CO2 climbs in a straight line, pH falls 0.008 per mmHg ---------- */
  function gasAt(st, m, rate) {
    var co2 = st + rate * m, ph = Math.round((7.4 - 0.008 * (co2 - 40)) * 100) / 100;
    return { co2: co2, up: co2 - st, ph: ph, ok: co2 >= 60 && co2 - st >= 20 && ph < 7.3 };
  }
  function Apnea(host, data) {
    var D = data.cmapnea, st = D.starts[D.start], m = 0, stop = -1; host.classList.add('ic', 'cm');
    host.innerHTML = '<div class="card"><p class="ic-q a-q">CO₂ before the test</p><div class="ic-chips" style="--n:' + D.starts.length + '" role="group" aria-label="Starting CO2">' + D.starts.map(function (v) { return '<button type="button" class="chip-b a-s" data-v="' + v + '">' + v + '</button>'; }).join('') + '</div>' +
      '<div class="a-f"></div><div class="ic-lab"><span>Off the ventilator, oxygen on</span><b class="a-m"></b></div><div class="ic-rng"><button type="button" class="ic-pm" data-d="-1" aria-label="One minute less">−</button><input type="range" class="rng-neu" min="0" max="' + D.max + '" step="1" value="0" aria-label="Minutes without the ventilator"><button type="button" class="ic-pm" data-d="1" aria-label="One minute more">+</button></div>' +
      '<div class="a-n"></div><div class="a-v" aria-live="polite"></div><p class="ic-q">What if…</p><div class="ic-chips" style="--n:4" role="group" aria-label="Stop rules">' + D.stops.map(function (x, i) { return '<button type="button" class="chip-b p-b a-x" style="' + sevVars(x.sev) + '" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div></div><p class="fine">' + D.note + '</p>';
    var inp = $('input', host);
    function X(v) { return 34 + v * 292 / D.max; } function Y(c) { return 150 - (c - 30) * 2.7; }
    function fig(g) {
      var goal = Math.max(60, st + 20), s = '<rect class="a-ok" x="34" y="' + Y(80) + '" width="292" height="' + (Y(goal) - Y(80)) + '"/><rect class="a-win" x="' + X(8) + '" y="' + Y(80) + '" width="' + (X(10) - X(8)) + '" height="135"/>';
      [40, 60, 80].forEach(function (c) { s += '<path class="a-g" d="M34 ' + Y(c) + 'H326"/><text x="21" y="' + (Y(c) + 4) + '" text-anchor="end" class="s">' + c + '</text>'; });
      s += '<path class="a-goal" d="M34 ' + Y(goal) + 'H326"/><text x="40" y="' + (Y(goal) - 6) + '">Goal here: ' + goal + '</text>';
      s += '<path class="a-l" d="M' + X(0) + ' ' + Y(st) + 'L' + X(m) + ' ' + Y(g.co2) + '"/><circle class="ic-dot" cx="' + X(m) + '" cy="' + Y(g.co2) + '" r="7"/>';
      [0, 2, 4, 6, 8, 10].forEach(function (v) { s += '<text x="' + X(v) + '" y="168" text-anchor="middle" class="s">' + v + '</text>'; });
      return '<svg class="ic-svg" viewBox="0 0 340 186" role="img" aria-label="CO2 ' + g.co2 + ' after ' + m + ' minutes, goal ' + goal + '">' + s + '<text x="180" y="183" text-anchor="middle" class="s">minutes (first blood gas: 8–10)</text></svg>';
    }
    function tile(k, v, ok) { return '<div class="' + (ok ? 'ok' : '') + '"><small>' + k + '</small><b>' + v + '</b>' + icon(ok ? 'check' : 'clock') + '</div>'; }
    function paint() {
      var g = gasAt(st, m, D.rate), t, sv;
      $$('.a-s', host).forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.v === st ? 'true' : 'false'); }); press($$('.a-x', host), stop);
      inp.value = m; $('.a-m', host).textContent = m + ' min'; $('.a-f', host).innerHTML = fig(g);
      $('.a-n', host).innerHTML = tile('60 or more', g.co2, g.co2 >= 60) + tile('up 20 or more', '+' + g.up, g.up >= 20) + tile('pH under 7.30', g.ph.toFixed(2), g.ph < 7.3);
      if (stop >= 0) { t = D.stops[stop].text; sv = D.stops[stop].sev; }
      else if (g.ok) { t = m < 8 ? '<b>The numbers are there early.</b> Only a real blood gas counts. Keep watching the chest.' : '<b>All three met and not one breath:</b> this fits brain death. The time the gas is reported becomes the time of death.'; sv = 'normal'; }
      else if (g.co2 >= 60) { t = '<b>Trap:</b> 60 is reached, but it is only ' + g.up + ' above the start. Not enough yet.'; sv = 'moderate'; }
      else { t = m ? '<b>Keep watching</b> the bare chest and belly for any breath.' : '<b>First: a blood gas with CO₂ 35–45 and pH 7.35–7.45,</b> and 100% oxygen for 10 minutes. Then off the ventilator, with oxygen still flowing. Slide the minutes.'; sv = 'info'; }
      $('.a-v', host).innerHTML = '<div class="ic-v" style="' + sevVars(sv) + '">' + icon(stop >= 0 ? 'warn' : g.ok ? 'check' : 'eye') + '<div>' + t + '</div></div>';
    }
    function go(v) { m = U.clamp(v, 0, D.max); stop = -1; paint(); }
    inp.addEventListener('input', function () { go(+inp.value); });
    $$('.ic-pm', host).forEach(function (b) { b.addEventListener('click', function () { go(m + +b.dataset.d); }); });
    $$('.a-s', host).forEach(function (b) { b.addEventListener('click', function () { st = +b.dataset.v; go(m); }); });
    $$('.a-x', host).forEach(function (b, i) { b.addEventListener('click', function () { stop = stop === i ? -1 : i; paint(); }); });
    paint();
  }

  /* ---------- 5) a brain with switches ---------- */
  function Brain(host, data) {
    var D = data.cmbrain; host.classList.add('ic', 'cm');
    host.innerHTML = '<div class="card"><div class="cm-sw" role="group" aria-label="Eleven switches">' + D.items.map(function (x, i) { return '<button type="button" class="cm-s s' + i + '" data-i="' + i + '" style="' + sevVars(x.sev || 'severe') + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '<div class="cm-mid"></div></div><div class="b-r" aria-live="polite"></div></div>';
    var bs = $$('.cm-s', host);
    function show(i) {
      var x = D.items[i]; press(bs, i);
      $('.cm-mid', host).innerHTML = '<svg class="ic-svg" viewBox="0 0 170 128" role="img" aria-label="Brain dimmed: ' + esc(x.label) + '"><path class="cm-bb" d="M14 66C8 30 42 8 82 8C126 8 160 32 158 68C157 86 144 92 130 92C116 104 98 98 92 96L98 124H80L76 98C60 102 46 98 38 90C24 90 16 80 14 66Z"/><path class="cm-gy" d="M30 56q14 -16 28 -2t28 -4t28 4t26 2M38 78q14 -12 26 0t26 -4t34 0M56 32q14 -10 26 0t34 4"/><rect class="cm-lamp" x="30" y="33" width="110" height="42" rx="12"/><text x="85" y="51" text-anchor="middle">' + esc(x.word || x.label) + '</text><text x="85" y="67" text-anchor="middle" class="o">' + esc(x.off || 'OFF') + '</text></svg>';
      $('.b-r', host).innerHTML = x.rows.map(row).join('');
    }
    bs.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); }); show(D.start || 0);
  }

  S.register('cmstate', State, 'cmstate'); S.register('cmgate', Gate, 'cmgate'); S.register('cmhead', Head, 'cmhead'); S.register('cmapnea', Apnea, 'cmapnea'); S.register('cmbrain', Brain, 'cmbrain');
  window.ComaUI = { gasAt: gasAt };
})();
