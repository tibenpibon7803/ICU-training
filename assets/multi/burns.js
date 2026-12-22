/*!
 * BurnUI — drawings and controls for modules/multisystem/burns.html and modules/multisystem/rhabdomyolysis.html.
 * Vanilla JS, offline, no sound. Load after shock.js and assets/skills/icp.js; chips, rows and message boxes use assets/skills/icp.css.
 * Styles in burns.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   budepth  { items:[4 x {label, old, sev, look, pain, refill, heals (html), count (html)}] (superficial, partial, deep partial, full), note (html) }     skin layers + depth slider
 *   bunines  { tasks:[{label, ask (html), want:{region: 1 | 'r'}, ok (html)}], go? (section id of the calculator), note (html) }     rule of nines, front and back
 *              regions: h, t, ra, la, rl, ll + f (front) or b (back), and g (groin). 1 = burned, .5 = half, 'r' = red only (0 %).  logic in total()
 *   bufluid  { types:[{label, ml, uo (text), why (html)}], start:{kg, tbsa, h}, texts:{small, smallE (small skin burn, electric tab = types[1]), late, creep} (html), note (html) }     logic in fluid()
 *   buurine  { modes:[{label, ask? (html), zones:[{max, sev, dir:'up'|'ok'|'down', text (html)}] (ascending; last has no max)}], unit?, min, max, step, start, toggle?:{label, sev, word (text on the pump), text (html)}, note? (html) }
 *   busmoke  { co (starting COHb %), zones:[{max, sev, text (html)}], note (html) }     what the finger probe shows vs. the truth; model in cohb()
 *   rhcell   { items:[{id, label, sub, dir:'out'|'in', sev, rows:[row]}] (6), ok (html), note? (html) }     muscle cell, whole or burst
 *   rhck     { paths:[{label, pts:[[day, CK]]}], texts:{rise, peak, fall, safe, again} (html), note (html) }     CK over ten days (log scale)
 * PUBLIC: window.BurnUI = { total, fluid, cohb, ckAt, face(i), shifts(list), eschar(), strip(), ekg() }    (art for icpick, and logic for tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('BurnUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    butub: '<path d="M3 11h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 11V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>',
    busmk: '<path d="M7 21c-3-3 2-5 0-9s2-6 1-9M13 21c-3-3 2-5 0-9s2-6 1-9M19 21c-3-3 2-5 0-9s1-5 0-8"/>',
    bubrush: '<path d="M14 3l7 7-6 3-4-4zM11 9L4 16l4 4 7-7M4 16l-1 5 5-1"/>',
    bufrost: '<path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2"/>',
    bufood: '<path d="M4 11h16a8 8 0 0 1-16 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
    bupal: '<path d="M8 13V6a1.500 1.500 0 0 1 3 0v5V4a1.500 1.500 0 0 1 3 0v7V6a1.500 1.500 0 0 1 3 0v9a6 6 0 0 1-6 6c-3 0-4-2-7-7a1.500 1.500 0 0 1 2.500-1.500z"/>',
    butalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    buban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    bujar: '<path d="M6 8h12v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM5 4h14v4H5zM9 13h6"/>',
    bumus: '<path d="M4 15c0-6 5-9 8-9 5 0 8 4 8 8 0 3-3 5-6 5-2 0-3-1-5-1s-5 1-5-3zM9 11c2-1 4-1 6 1"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function say(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function on(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function chips(items, cls, n, label) { return '<div class="ic-chips" style="--n:' + n + '" role="group" aria-label="' + esc(label) + '">' + items.map(function (x) { return '<button type="button" class="chip-b ' + cls + '">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function zone(zs, x) { return zs.filter(function (z) { return z.max == null || x < z.max; })[0]; }
  function num(n) { return Math.round(n).toLocaleString('en-US'); }
  function slider(cls, label, min, max, step) {
    return '<label class="ic-lab"><span>' + esc(label) + '</span><b class="' + cls + '-o"></b></label><div class="ic-rng"><button type="button" class="ic-pm ' + cls + '-p" data-d="' + (-step) + '" aria-label="' + esc(label) + ' down">−</button><input type="range" class="rng-neu ' + cls + '" min="' + min + '" max="' + max + '" step="' + step + '" aria-label="' + esc(label) + '"><button type="button" class="ic-pm ' + cls + '-p" data-d="' + step + '" aria-label="' + esc(label) + ' up">+</button></div>';
  }
  function bind(host, cls, set) {
    var i = $('.' + cls, host); i.addEventListener('input', function () { set(+i.value); });
    on(host, '.' + cls + '-p', function (b) { set(clamp(+i.value + +b.dataset.d, +i.min, +i.max)); });
    return function (v, text) { i.value = v; i.setAttribute('aria-valuetext', text); $('.' + cls + '-o', host).textContent = text; };
  }

  /* ---------- 1) how deep: skin layers ---------- */
  function skin(k) {
    var end = [31, 62, 104, 146][k], s = '', x, i;
    s += '<rect x="0" y="128" width="232" height="46" fill="#ffe08a"/>';
    for (i = 0; i < 9; i++) s += '<circle cx="' + (14 + i * 26) + '" cy="' + (142 + (i % 2) * 14) + '" r="13" class="bu-fat"/>';
    s += '<rect x="0" y="36" width="232" height="94" fill="#f7b8a8"/>';
    s += '<path class="bu-v r" d="M0 118H232M30 118V66q8 -14 16 0V118M110 118V60q8 -14 16 0V118M190 118V66q8 -14 16 0V118"/>';
    s += '<path class="bu-n" d="M0 124H232M68 124V56m-6 6l6 -10l6 10M160 124V56m-6 6l6 -10l6 10"/>';
    s += '<path class="bu-h" d="M88 4L92 96"/><ellipse class="bu-hf" cx="92" cy="98" rx="7" ry="10"/><path class="bu-g" d="M142 20V84q-8 4 -2 9t-4 8q9 5 12 -3"/>';
    s += '<path class="bu-epi" d="M0 20H232V36q-10 8 -20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-12 0z"/>';
    var col = ['rgba(224,49,49,.55)', 'rgba(214,40,40,.62)', 'rgba(160,40,20,.72)', 'rgba(60,34,24,.86)'][k];
    s += '<path class="bu-dmg" fill="' + col + '" d="M22 20H210L' + (204) + ' ' + end + 'Q116 ' + (end + (k ? 12 : 4)) + ' 28 ' + end + 'Z"/>';
    if (k === 1) s += '<path class="bu-bl" d="M44 21q28 -26 62 0zM132 21q22 -20 50 0z"/>';
    if (k === 2) s += '<path class="bu-bl" d="M60 21q16 -12 34 0z" style="opacity:.8"/>';
    s += '<path class="bu-dl" d="M226 20V' + end + 'M220 ' + end + 'H232M220 20H232"/>';
    s += '<text x="238" y="33">outer skin</text><text x="238" y="86">dermis</text><text x="238" y="156">fat</text>';
    return '<svg class="ic-svg bu-skin" viewBox="0 0 312 176" role="img" aria-label="Skin cut open. Burn reaches: ' + ['the outer skin only', 'the top of the dermis', 'deep in the dermis', 'through all of the skin into the fat'][k] + '">' + s + '</svg>';
  }
  function patch(k) {
    var bg = ['#ef7b6d', '#e8504a', '#efcfc4', '#e9dfcf'][k], s = '<circle cx="50" cy="50" r="46" fill="' + bg + '" stroke="#b98d6c" stroke-width="3"/>';
    if (k === 1) s += '<ellipse cx="36" cy="40" rx="17" ry="13" class="bu-bl"/><ellipse cx="64" cy="62" rx="14" ry="11" class="bu-bl"/><path d="M28 36q6 -6 12 -4M57 58q5 -4 9 -3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (k === 2) s += '<path d="M20 34q14 -12 26 2t22 -4q6 14 -8 20t-18 6t-20 -4zM56 70q12 -10 22 -2q-8 14 -20 10z" fill="#d9635a" opacity=".8"/>';
    if (k === 3) s += '<path d="M12 60q18 -10 34 4t30 2q8 12 -8 22q-34 12 -52 -12z" fill="#3b2a22"/><path d="M26 26l12 12M48 14l-4 22M70 26l-10 16M80 48l-16 2" stroke="#9c7f63" stroke-width="2.500" fill="none"/>';
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' + s + '</svg>';
  }
  function Depth(host, data) {
    var D = data.budepth, k = 1; host.classList.add('ic', 'bu');
    host.innerHTML = '<div class="card">' + chips(D.items, 'd-b', 4, 'Burn depth') + '<div class="d-s"></div><div class="ic-rng"><input type="range" class="rng-neu" min="0" max="3" step="1" aria-label="Slide deeper"></div><div class="ic-ends"><span>Outer skin</span><span>Through to fat</span></div><div class="d-r" aria-live="polite"></div></div>' + fine(D.note);
    var inp = $('input', host);
    function paint() {
      var x = D.items[k]; inp.value = k; inp.setAttribute('aria-valuetext', x.label); press($$('.d-b', host), k);
      $('.d-s', host).innerHTML = skin(k);
      $('.d-r', host).innerHTML = '<div class="bu-dh" style="' + sevVars(x.sev) + '">' + patch(k) + '<div><h3>' + esc(x.label) + '</h3><p class="bu-old">' + esc(x.old) + '</p><p>' + x.look + '</p></div></div><div class="bu-4">' +
        [['bolt', 'Pain', x.pain], ['droplets', 'Press: refill', x.refill], ['bandage', 'Heals', x.heals], ['bupal', 'In the %?', x.count]].map(function (t) { return '<div>' + icon(t[0]) + '<span><small>' + t[1] + '</small>' + t[2] + '</span></div>'; }).join('') + '</div>';
    }
    on(host, '.d-b', function (b, i) { k = i; paint(); }); inp.addEventListener('input', function () { k = +inp.value; paint(); }); paint();
  }

  /* ---------- 2) rule of nines ---------- */
  var PC = { hf: 4.5, tf: 18, raf: 4.5, laf: 4.5, rlf: 9, llf: 9, g: 1, hb: 4.5, tb: 18, rab: 4.5, lab: 4.5, rlb: 9, llb: 9 };
  function total(st) { var s = 0; Object.keys(st).forEach(function (k) { if (typeof st[k] === 'number' && PC[k]) s += PC[k] * st[k]; }); return Math.min(100, s + (st.palms || 0)); }
  var SHP = {
    h: 'M100 6C84 6 78 18 79 32C80 46 88 54 92 57V68H108V57C112 54 120 46 121 32C122 18 116 6 100 6Z',
    t: 'M92 68C80 73 68 75 64 82L66 128Q68 160 66 178H134Q132 160 134 128L136 82C132 75 120 73 108 68Z',
    aL: 'M62 82C48 84 40 96 36 112L16 176Q10 198 22 203Q36 206 41 188L63 138Z', aR: 'M138 82C152 84 160 96 164 112L184 176Q190 198 178 203Q164 206 159 188L137 138Z',
    lL: 'M65 180H98V206L95 300Q94 322 80 324Q66 324 68 304Q66 250 65 180Z', lR: 'M135 180H102V206L105 300Q106 322 120 324Q134 324 132 304Q134 250 135 180Z'
  };
  var AT = { h: [100, 38], t: [100, 124], aL: [41, 150], aR: [159, 150], lL: [81, 250], lR: [119, 250] };
  var NAME = { h: 'head', t: 'trunk', aL: 'arm', aR: 'arm', lL: 'leg', lR: 'leg' };
  function Nines(host, data) {
    var D = data.bunines, st = {}, side = 'f', red = false, task = -1; host.classList.add('ic', 'bu');
    host.innerHTML = '<div class="card">' + chips([{ label: 'Front' }, { label: 'Back' }], 'n-s', 2, 'Side') + '<div class="bu-n9"><div class="n-b"></div><div class="n-p"><div class="bu-tot" aria-live="polite"><small>Burned</small><b></b><em>of the body</em></div><p class="bu-h5">I paint</p><button type="button" class="chip-b n-k">' + icon('flame') + '<span>Blisters or deeper</span></button><button type="button" class="chip-b n-k">' + icon('thermo') + '<span>Only red</span></button><p class="bu-h5">Small spots: palms</p><div class="bu-pal"><button type="button" class="ic-pm n-q" data-d="-1" aria-label="One palm less">−</button><output></output><button type="button" class="ic-pm n-q" data-d="1" aria-label="One palm more">+</button></div><button type="button" class="chip-b n-c">' + icon('refresh') + '<span>Clear</span></button></div></div>' +
      '<p class="ic-q">Tap a part. Tap again: half. Again: off. Now try:</p>' + chips(D.tasks, 'n-t', D.tasks.length, 'Practice') + '<div class="n-r" aria-live="polite"></div>' + (D.go ? '<button type="button" class="btn n-g"></button>' : '') + '</div>' + fine(D.note);
    function id(k) { return k.length === 1 ? k + side : ((k[1] === 'L') === (side === 'f') ? 'r' : 'l') + k[0] + side; }
    function name(k) { var i = id(k); return (k.length > 1 ? (i[0] === 'r' ? 'right ' : 'left ') : '') + NAME[k] + ', ' + (side === 'f' ? 'front' : 'back'); }
    function part(k) {
      var i = id(k), v = st[i], c = v === 'r' ? 'red' : v === .5 ? 'half' : v ? 'full' : '';
      return '<g class="bu-p ' + c + '" data-k="' + i + '" role="button" tabindex="0" aria-label="' + name(k) + ', ' + PC[i] + ' percent' + (c ? ', ' + (c === 'red' ? 'only red' : c === 'half' ? 'half burned' : 'burned') : '') + '"><path class="hit" d="' + SHP[k] + '"/><path class="sh" d="' + SHP[k] + '"/><text x="' + AT[k][0] + '" y="' + AT[k][1] + '">' + (v === 'r' ? '0' : v === .5 ? PC[i] / 2 : PC[i]) + '</text></g>';
    }
    function same(w) { var a = Object.keys(w), b = Object.keys(st).filter(function (k) { return st[k]; }); return a.length === b.length && a.every(function (k) { return st[k] === w[k]; }); }
    function paint() {
      var t = total(st), s = ['aL', 'aR', 'lL', 'lR', 'h', 't'].map(part).join('');
      if (side === 'f') { var g = st.g; s += '<g class="bu-p ' + (g === 'r' ? 'red' : g ? 'full' : '') + '" data-k="g" role="button" tabindex="0" aria-label="groin, 1 percent"><circle class="hit" cx="100" cy="186" r="20"/><circle class="sh" cx="100" cy="186" r="12"/><text x="100" y="191">' + (g === 'r' ? 0 : 1) + '</text></g>'; s += '<path class="bu-f" d="M91 30h5M104 30h5M95 44q5 4 10 0"/>'; }
      else s += '<path class="bu-f" d="M100 78V166M78 92q10 14 16 8M122 92q-10 14 -16 8"/>';
      s += '<text class="s" x="24" y="72">' + (side === 'f' ? 'Right' : 'Left') + '</text><text class="s" x="176" y="72">' + (side === 'f' ? 'Left' : 'Right') + '</text>';
      $('.n-b', host).innerHTML = '<svg class="ic-svg" viewBox="2 0 196 330" role="group" aria-label="Body, ' + (side === 'f' ? 'front' : 'back') + '">' + s + '</svg>';
      $$('.bu-p', host).forEach(function (g) { g.addEventListener('click', function () { tap(g.dataset.k); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); var k = g.dataset.k; tap(k); var n = $('[data-k="' + k + '"]', host); if (n) n.focus(); } }); });
      press($$('.n-s', host), side === 'f' ? 0 : 1); press($$('.n-k', host), red ? 1 : 0); press($$('.n-t', host), task);
      $('.bu-tot b', host).textContent = t + '%'; $('.bu-pal output', host).textContent = st.palms || 0;
      $('.n-r', host).innerHTML = task < 0 ? '' : same(D.tasks[task].want) ? say('normal', D.tasks[task].ok) : say('info', D.tasks[task].ask, 'bupal');
      if (D.go) { // the calculator runs from 5 to 95 %
        var b = $('.n-g', host); b.innerHTML = 'Use ' + clamp(Math.round(t), 5, 95) + '% in the fluid math'; b.hidden = t < 5;
      }
    }
    function tap(k) { var v = st[k]; if (red) st[k] = v === 'r' ? 0 : 'r'; else st[k] = v === 1 ? (k === 'g' ? 0 : .5) : v === .5 ? 0 : 1; paint(); }
    on(host, '.n-s', function (b, i) { side = i ? 'b' : 'f'; paint(); }); on(host, '.n-k', function (b, i) { red = !!i; paint(); });
    on(host, '.n-q', function (b) { st.palms = clamp((st.palms || 0) + +b.dataset.d, 0, 9); paint(); }); on(host, '.n-c', function () { st = {}; paint(); });
    on(host, '.n-t', function (b, i) { task = i; st = {}; red = false; side = 'f'; paint(); });
    if (D.go) $('.n-g', host).addEventListener('click', function () { window.dispatchEvent(new CustomEvent('burn-tbsa', { detail: Math.round(total(st)) })); var e = document.getElementById(D.go); if (e) e.scrollIntoView(); });
    paint();
  }

  /* ---------- 3) the fluid math ---------- */
  function fluid(ml, kg, tbsa, h) { // h = hours since the burn on arrival, nothing given yet
    var t = ml * kg * tbsa, half = t / 2;
    return { total: t, half: half, left: 8 - h, r1: half / (8 - h), r2: half / 16, perKg: t / kg };
  }
  function Fluid(host, data) {
    var D = data.bufluid, ty = 0, kg = D.start.kg, tb = D.start.tbsa, h = D.start.h; host.classList.add('ic', 'bu');
    host.innerHTML = '<div class="card">' + chips(D.types, 'f-t', D.types.length, 'Kind of burn') + slider('f-k', 'Weight', 40, 160, 1) + slider('f-z', 'Burn size (no red-only skin)', 5, 95, 1) + slider('f-h', 'Hours since the burn', 0, 7, 1) + '<div class="f-o" aria-live="polite"></div></div>' + fine(D.note);
    var sk = bind(host, 'f-k', function (v) { kg = v; paint(); }), sb = bind(host, 'f-z', function (v) { tb = v; paint(); }), sh = bind(host, 'f-h', function (v) { h = v; paint(); });
    function paint() {
      var T = D.types[ty], r = fluid(T.ml, kg, tb, h); press($$('.f-t', host), ty);
      sk(kg, kg + ' kg (' + Math.round(kg * 2.2046) + ' lb)'); sb(tb, tb + '%'); sh(h, h === 0 ? 'just now' : h + ' h');
      $('.f-o', host).innerHTML = '<p class="bu-eq"><b>' + T.ml + ' mL</b> × ' + kg + ' × ' + tb + ' = <b>' + num(r.total) + ' mL</b><small> in 24 h</small></p>' +
        '<div class="bu-24" role="img" aria-label="Half by hour 8, half over the next 16 hours"><i class="gone" style="width:' + (h / 24 * 100) + '%"></i><i class="a" style="width:' + ((8 - h) / 24 * 100) + '%"></i><i class="b"></i></div><div class="bu-24t"><span>burn</span><span>hour 8</span><span>hour 24</span></div>' +
        '<div class="bu-2"><div class="a"><small>First half, by hour 8</small><b>' + (r.r1 > 1500 ? 'Ask first' : num(r.r1) + '<em> mL/h</em>') + '</b><span>' + num(r.half) + ' mL in ' + r.left + ' h' + (r.r1 > 1500 ? ': too fast' : '') + '</span></div><div class="b"><small>Second half, 16 h</small><b>' + num(r.r2) + '<em> mL/h</em></b><span>' + num(r.half) + ' mL</span></div></div>' +
        (tb < 20 ? (ty === 1 ? say('critical', D.texts.smallE) : say('info', D.texts.small)) : '') + ((h >= 3 && tb >= 20) || r.r1 > 1500 ? say('moderate', D.texts.late) : '') + (r.perKg >= 250 ? say('critical', D.texts.creep) : '') +
        row(['info', T.label, T.why]) + row(['droplets', 'Then follow the urine', T.uo, 'do']);
    }
    on(host, '.f-t', function (b, i) { ty = i; paint(); });
    window.addEventListener('burn-tbsa', function (e) { tb = clamp(e.detail, 5, 95); paint(); });
    paint();
  }

  /* ---------- 4) urine drives the pump ---------- */
  function Urine(host, data) {
    var D = data.buurine, m = 0, v = D.start, bad = false; host.classList.add('ic', 'bu');
    host.innerHTML = '<div class="card">' + (D.modes.length > 1 ? chips(D.modes, 'u-m', D.modes.length, 'Patient') : '') + '<div class="u-q"></div><div class="bu-ur"><div class="u-b"></div><div class="u-d"></div></div>' + slider('u-v', 'Urine this hour', D.min, D.max, D.step) + (D.toggle ? '<button type="button" class="chip-b u-t" aria-pressed="false">' + icon('lungs') + '<span>' + esc(D.toggle.label) + '</span></button>' : '') + '<div class="u-r" aria-live="polite"></div></div>' + fine(D.note);
    var set = bind(host, 'u-v', function (x) { v = x; paint(); });
    function paint() {
      var M = D.modes[m], z = zone(M.zones, v), d = bad && D.toggle ? 'stop' : z.dir, y = 104 - v / D.max * 84, col = M.color || '#f2c832';
      press($$('.u-m', host), m); set(v, v + ' mL/h'); $('.u-q', host).innerHTML = M.ask ? '<p class="bu-who">' + M.ask + '</p>' : '';
      $('.u-b', host).innerHTML = '<svg viewBox="0 0 110 118" role="img" aria-label="Urine bag"><path d="M50 0h10v14h-10z" fill="#ced4da"/><rect x="14" y="14" width="82" height="96" rx="10" fill="#fff" stroke="#868e96" stroke-width="3"/><path d="M17 ' + y + 'H93V102q0 5 -6 5H23q-6 0 -6 -5z" fill="' + col + '"/><path d="M78 35h15M78 56h15M78 77h15" stroke="#868e96" stroke-width="2.500"/></svg>';
      $('.u-d', host).innerHTML = '<div class="bu-pump ' + d + '"><small>Fluid rate</small><b>' + ({ up: '▲ Up', ok: '= Keep', down: '▼ Down', stop: esc((D.toggle || {}).word) })[d] + '</b></div>';
      $('.u-r', host).innerHTML = d === 'stop' ? say(D.toggle.sev, D.toggle.text) : say(z.sev, z.text);
      if (D.toggle) $('.u-t', host).setAttribute('aria-pressed', bad ? 'true' : 'false');
    }
    on(host, '.u-m', function (b, i) { m = i; paint(); }); if (D.toggle) on(host, '.u-t', function () { bad = !bad; paint(); }); paint();
  }

  /* ---------- 5) carbon monoxide: the finger probe lies ---------- */
  function cohb(start, h, o2) { return start * Math.pow(.5, h / (o2 ? 1.25 : 5)); } // half-life model: 75 min on 100 % oxygen, 5 h on room air
  function Smoke(host, data) {
    var D = data.busmoke, h = 0, o2 = false; host.classList.add('ic', 'bu');
    host.innerHTML = '<div class="card">' + chips([{ label: 'Room air' }, { label: '100% oxygen' }], 's-o', 2, 'Oxygen') + '<div class="s-m"></div>' + slider('s-h', 'Time since rescue', 0, 6, .5) + '<div class="s-r" aria-live="polite"></div></div>' + fine(D.note);
    var set = bind(host, 's-h', function (v) { h = v; paint(); });
    function paint() {
      var c = Math.round(cohb(D.co, h, o2)), t = 99 - c, z = zone(D.zones, c), n = Math.round(c / 5), s = ''; press($$('.s-o', host), o2 ? 1 : 0); set(h, h + ' h');
      for (var i = 0; i < 20; i++) s += '<circle class="' + (i < n ? 'co' : 'o2') + '" cx="' + (15 + (i % 10) * 30) + '" cy="' + (14 + Math.floor(i / 10) * 28) + '" r="11"/>';
      $('.s-m', host).innerHTML = '<div class="bu-2 sm"><div class="lie"><small>Finger probe shows</small><b>99<em>%</em></b><span>looks fine</span></div><div class="' + (c >= 10 ? 'tru' : 'ok') + '"><small>Blood really carries</small><b>' + t + '<em>%</em></b><span>CO holds ' + c + '%</span></div></div><svg class="ic-svg bu-co" viewBox="0 0 300 56" role="img" aria-label="' + n + ' of 20 oxygen seats taken by carbon monoxide">' + s + '</svg><p class="bu-key"><i class="o2"></i>oxygen <i class="co"></i>carbon monoxide</p>';
      $('.s-r', host).innerHTML = say(z.sev, z.text);
    }
    on(host, '.s-o', function (b, i) { o2 = !!i; paint(); }); paint();
  }

  /* ---------- 6) the muscle cell bursts ---------- */
  function Cell(host, data) {
    var D = data.rhcell, burst = true, i = 0, seen = {}; host.classList.add('ic', 'bu');
    var IN = [[96, 82], [146, 82], [196, 82], [96, 138], [146, 138]], OUT = [[34, 34], [146, 24], [268, 34], [34, 186], [146, 198]], CA = [[290, 110], [206, 122]];
    host.innerHTML = '<div class="card">' + chips([{ label: 'Whole cell' }, { label: 'Burst cell' }], 'c-t', 2, 'Cell') + '<svg class="ic-svg bu-cell" viewBox="0 -4 320 230" role="group" aria-label="Muscle cell"><path class="c-w" d=""/><path class="c-st" d="M78 58V164M102 54V168M126 54V168M150 54V168M174 54V168M198 54V168M222 58V164"/><g class="c-a"></g>' +
      D.items.map(function (x, n) { return '<g class="c-n ' + x.dir + '" role="button" tabindex="0" data-n="' + n + '" aria-label="' + esc(x.label + ', ' + x.sub) + '"><circle class="hit" r="27"/><circle class="bg" r="24"/><text y="5">' + esc(x.id) + '</text></g>'; }).join('') + '</svg><div class="c-r" aria-live="polite"></div></div>' + fine(D.note);
    function pos(n) { var x = D.items[n]; if (x.dir === 'in') return CA[burst ? 1 : 0]; return (burst ? OUT : IN)[n]; }
    function paint() {
      $('.c-w', host).setAttribute('d', burst ? 'M84 52C64 54 56 70 56 86L64 96L54 108L56 134C58 156 68 168 90 168H128L136 160L146 170L156 160L164 168H212C234 168 244 156 246 134L250 116L240 106L246 92C246 66 236 54 214 52H168L158 60L146 50L136 60L126 52Z' : 'M88 52H212C236 52 246 70 246 110S236 168 212 168H88C64 168 54 150 54 110S64 52 88 52Z');
      $('.bu-cell', host).classList.toggle('burst', burst);
      $('.c-a', host).innerHTML = burst ? '<path d="M78 70L58 54M146 74V56M222 70L240 54M78 150L58 166M146 146V166"/><path class="in" d="M306 118H242"/><path class="in tip" d="M252 108L240 118L252 128"/>' : '';
      $$('.c-n', host).forEach(function (g) { var p = pos(+g.dataset.n); g.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)'; g.classList.toggle('sel', burst && +g.dataset.n === i); g.classList.toggle('seen', !!seen[g.dataset.n]); });
      press($$('.c-t', host), burst ? 1 : 0); if (burst) seen[i] = 1; var x = D.items[i];
      $('.c-r', host).innerHTML = burst ? '<h3 class="bu-ti" style="' + sevVars(x.sev) + '">' + esc(x.label) + ' ' + (x.dir === 'in' ? 'goes IN' : 'leaks OUT') + '</h3>' + x.rows.map(row).join('') : say('normal', D.ok);
    }
    function pick(g) { i = +g.dataset.n; burst = true; paint(); }
    $$('.c-n', host).forEach(function (g) { g.addEventListener('click', function () { pick(g); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g); } }); });
    on(host, '.c-t', function (b, n) { burst = !!n; paint(); }); paint();
  }

  /* ---------- 7) CK over ten days ---------- */
  function ckAt(pts, d) { for (var i = 1; i < pts.length; i++) if (d <= pts[i][0]) { var a = pts[i - 1], b = pts[i], t = (d - a[0]) / (b[0] - a[0]); return Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * t); } return pts[pts.length - 1][1]; }
  function Ck(host, data) {
    var D = data.rhck, p = 0, d = 1; host.classList.add('ic', 'bu');
    host.innerHTML = '<div class="card">' + chips(D.paths, 'k-p', 2, 'What happens') + '<div class="k-g"></div>' + slider('k-d', 'Days since the injury', 0, 10, .5) + '<div class="k-r" aria-live="polite"></div></div>' + fine(D.note);
    var set = bind(host, 'k-d', function (v) { d = v; paint(); });
    function X(t) { return 44 + t * 27; } function Y(c) { return 150 - (Math.log(c) / Math.LN10 - 2) * 46; }
    function paint() {
      var P = D.paths[p].pts, c = ckAt(P, d), s = '', t, L = '', r = Math.round(c / 100) * 100, next = ckAt(P, Math.min(10, d + .5)), k; press($$('.k-p', host), p); set(d, 'day ' + d);
      s += '<rect x="44" y="12" width="270" height="' + (Y(5000) - 12) + '" fill="#ffe0de"/><rect x="44" y="' + Y(5000) + '" width="270" height="' + (Y(1000) - Y(5000)) + '" fill="#fff0d1"/><rect x="44" y="' + Y(1000) + '" width="270" height="' + (150 - Y(1000)) + '" fill="#e3f5e7"/>';
      s += '<path d="M44 150C52 60 62 60 72 100S86 148 98 150Z" fill="#7a4a21" opacity=".5"/>';
      [[100000, '100k'], [10000, '10k'], [5000, '5,000'], [1000, '1,000']].forEach(function (y) { s += '<path class="bu-gl" d="M44 ' + Y(y[0]) + 'H314"/><text class="s" x="40" y="' + (Y(y[0]) + 4) + '" text-anchor="end">' + y[1] + '</text>'; });
      for (t = 0; t <= 10.01; t += .25) L += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(ckAt(P, t)).toFixed(1);
      s += '<path class="bu-ck" d="' + L + '"/><path class="bu-now" d="M' + X(d) + ' 12V150"/><text class="s" x="102" y="142" style="fill:#4a2a10;paint-order:stroke;stroke:#e3f5e7;stroke-width:5px">dark urine</text><circle class="bu-dot" cx="' + X(d) + '" cy="' + Y(c) + '" r="8"/>';
      [0, 2, 4, 6, 8, 10].forEach(function (x) { s += '<text class="s" x="' + X(x) + '" y="167" text-anchor="middle">' + x + '</text>'; });
      $('.k-g', host).innerHTML = '<p class="bu-ckv">CK <b>' + r.toLocaleString('en-US') + '</b> U/L</p><svg class="ic-svg" viewBox="0 6 322 166" role="img" aria-label="CK curve, day ' + d + ': about ' + r + '">' + s + '</svg>';
      k = d < 1 ? 'rise' : p && d >= 3 ? 'again' : c < 5000 ? 'safe' : d <= 3 ? 'peak' : 'fall';
      $('.k-r', host).innerHTML = say({ rise: 'moderate', peak: 'critical', fall: 'moderate', safe: 'normal', again: 'critical' }[k], D.texts[k]);
    }
    on(host, '.k-p', function (b, i) { p = i; if (i && d < 3) d = 4; paint(); }); paint();
  }

  /* ---------- small drawings for icpick ---------- */
  function face(i) { // 0 hair, 1 mouth, 2 voice, 3 noise, 4 swelling
    var ring = [[80, 66, 31], [80, 88, 22], [80, 128, 22], [80, 128, 26], [80, 74, 60]][i], s = '';
    s += '<path d="M58 104V146Q80 156 102 146V104Z" fill="#e9b898"/><path d="M30 60C28 18 132 18 130 60C132 96 108 120 80 120S28 96 30 60Z" fill="#f3c7a8" stroke="#b98d6c" stroke-width="2"/>';
    s += '<path d="M34 46C36 8 124 8 126 46C112 30 48 30 34 46Z" fill="#4a3426"/><path d="M44 26l-6 -12M60 18l-3 -12M80 15V2M100 18l4 -12M116 26l7 -12" stroke="#8a6a4d" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M50 60h16M94 60h16" stroke="#2f241d" stroke-width="5" stroke-linecap="round"/><path d="M80 62v16l-6 3M66 94q14 8 28 0" fill="none" stroke="#7a4a30" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M70 82q10 8 20 0l-2 8H72zM60 92q20 -6 40 0q-4 14 -20 14t-20 -14z" fill="#2b2b2b" opacity=".38"/>';
    if (i === 4) s += '<path d="M34 80q-10 24 18 34M126 80q10 24 -18 34" fill="none" stroke="#e03131" stroke-width="7" stroke-linecap="round"/>';
    if (i === 3) s += '<path d="M116 116q12 10 0 22M128 108q20 18 0 38M44 116q-12 10 0 22M32 108q-20 18 0 38" fill="none" stroke="#c92a2a" stroke-width="4" stroke-linecap="round"/>';
    if (i === 2) s += '<path d="M112 96h10M112 104l10 5" stroke="#c92a2a" stroke-width="4" stroke-linecap="round"/>';
    s += '<circle cx="' + ring[0] + '" cy="' + ring[1] + '" r="' + ring[2] + '" fill="none" stroke="#c92a2a" stroke-width="4" stroke-dasharray="7 5"/>';
    return '<svg class="bu-face" viewBox="0 -8 160 166" aria-hidden="true">' + s + '</svg>';
  }
  function shifts(list) { return '<div class="bu-sh">' + list.map(function (x) { return '<div class="' + x[2] + '"><small>' + x[0] + '</small><b>' + x[1] + '</b></div>'; }).join('') + '</div>'; } // [label, text, 'hi' | 'lo' | 'ok']
  function eschar() {
    var s = '<path class="bu-sk" d="M70 20Q100 34 130 20L150 34V150H50V34Z"/><path class="bu-sk" d="M48 36L22 62V150H42V80ZM152 36L178 62V150H158V80Z"/><path class="bu-ec" d="M52 44H148V140H52Z"/><path class="bu-ec" d="M24 76L42 72V130H24ZM176 76L158 72V130H176Z"/>';
    s += '<path class="bu-cut" d="M66 40V142M134 40V142M66 60H134M66 122H134M33 68V138M167 68V138"/>';
    return '<svg class="bu-es" viewBox="10 10 180 144" role="img" aria-label="Dashed lines: typical cuts along the sides of the arms, down both sides of the chest and across">' + s + '</svg>';
  }
  function strip() {
    var c = ['#e8d9a0', '#f0e0b8', '#2f7d5b', '#dcc7a0'];
    return '<div class="bu-strip"><svg viewBox="0 0 64 120" aria-hidden="true"><path d="M8 6h48l-6 106q-1 6 -8 6H22q-7 0 -8 -6z" fill="#fff" stroke="#868e96" stroke-width="3"/><path d="M12 40h40l-4 70q-1 5 -6 5H22q-5 0 -6 -5z" fill="#6b3a16"/></svg><div><div class="bu-st">' + c.map(function (x, i) { return '<i style="background:' + x + '">' + (i === 2 ? 'blood +++' : '') + '</i>'; }).join('') + '</div><p>Microscope: <b>0 to 2 red cells</b></p></div></div>';
  }
  function ekg() {
    var b = function (x, k) { return k ? 'M' + x + ' 50q14 0 16 0l8 -34l14 58l10 -24q12 -40 24 0h8' : 'M' + x + ' 50h10q5 -8 10 0h6l3 -30l5 38l3 -8h8q8 -42 18 0h17'; };
    return '<svg class="bu-ekg" viewBox="0 0 320 96" role="img" aria-label="Tall narrow T waves, then no P wave and a wide QRS"><rect width="320" height="96" rx="10" fill="#0b1626"/><path d="' + b(4) + b(80) + '" class="g"/><path d="' + b(168, 1) + b(244, 1).replace('h8', 'h0') + '" class="g r"/><text x="78" y="88">tall, narrow T</text><text x="242" y="88">P gone, QRS wide</text></svg>';
  }

  window.BurnUI = { total: total, fluid: fluid, cohb: cohb, ckAt: ckAt, face: face, shifts: shifts, eschar: eschar, strip: strip, ekg: ekg };
  S.register('budepth', Depth, 'budepth'); S.register('bunines', Nines, 'bunines'); S.register('bufluid', Fluid, 'bufluid'); S.register('buurine', Urine, 'buurine');
  S.register('busmoke', Smoke, 'busmoke'); S.register('rhcell', Cell, 'rhcell'); S.register('rhck', Ck, 'rhck');
})();
