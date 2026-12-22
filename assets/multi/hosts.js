/*!
 * HostsUI — drawings and small tools for modules/multisystem/: anoxic-injury, transplant-comorbidity, maternal-fetal-complications, obesity-complications.
 * Vanilla JS, offline, no sound, nothing flashes. Load after shock.js, assets/skills/icp.js and assets/multi/hai.js (chips, rows, tabs and message boxes come from icp.css + hai.css).
 * Styles in hosts.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <i>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   hobrain   { start, max (minutes), parts:{hip|cer|cor|bas|stem:[first change, full change] (minutes)}, zones:[{to (not included), sev, name, rows:[row]}], note? }   colors are a sketch
 *   howall    { gates:[{label}], tests:[{label, kind, icon, when, bad (html), fool (html), weak? (never counts as proof)}], early, none, one, many (html), note? }   needs both gates and two kinds of test
 *   hotime    { start, stops:[{label, long, sev, name, rows:[row]}], groups:[{label, tracks:[{label, cls, v:[0-1 per stop]}]}], note? }
 *   homap     { art:'mom'|'torso'|'ramp', alt, cols?, items:[{label, x, y (pin), sev, head, rows:[row]}], note? }
 *   hotilt    { modes:[{id:'flat'|'tilt'|'push', label, sev, flow (0-1), flowText, text (html)}], note? }
 *   hopair    { heads:[2], art:[2 of 'abrupt'|'previa'], rows:[{icon, label, c:[2 html]}], more?:[row], note? }
 *   hostep    { items:[{icon, t, s (html)}], more?:[row], note? }      numbered cards
 *   hofhr     { items:[{label, kind:'ok'|'late'|'flat'|'sine', sev, rows:[row]}], note? }    drawn strips
 *   howt      { start:{sex, cm, kg}, drugs:[{label, use:'i'|'a'|'t', text (html), always? (stay with ideal in a light person)}], light (html: shown when actual is under ideal), note? }    weights, breath size, which weight for which drug
 *
 * PUBLIC: window.HostsUI = { pbw(sex, cm), adj(ideal, kg), dmg(t, [a, b]) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('HostsUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    hoban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    hopill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    hobaby: '<circle cx="12" cy="8" r="5"/><path d="M10 9.500c1.200 1.200 2.800 1.200 4 0M10 7v.010M14 7v.010M6 21c0-5 3-7 6-7s6 2 6 7"/>',
    hotalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    hobone: '<path d="M8 6a2.500 2.500 0 1 0-3 3l10 10a2.500 2.500 0 1 0 3-3z"/>',
    holiver: '<path d="M3 9c4-4 12-4 18-2-1 6-6 6-8 9-2 3-10 2-10-7z"/>',
    hoshield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>',
    hojuice: '<circle cx="12" cy="13" r="8"/><path d="M12 5v16M4 13h16M6.500 7.500l11 11M17.500 7.500l-11 11"/>',
    hoshot: '<path d="M3 21l6-6M8 12l4 4 8-8-4-4zM15 3l6 6"/>',
    hotube: '<path d="M4 4c7 0 9 3 9 9v8M4 9c4 0 5 1 5 5v7"/>',
    hocuff: '<rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 12h3a3 3 0 0 1 3 3v3M7 6v12M11 6v12"/>',
    hofold: '<path d="M3 7c5 5 13 5 18 0M3 13c5 5 13 5 18 0M12 17v4"/>',
    holift: '<path d="M4 21V4h12v5M16 9l-5 6M16 9l5 6M10 15h12c-1 4-11 4-12 0z"/>',
    hopush: '<path d="M21 12H8M12 7l-5 5 5 5M3 5v14"/>',
    hohead: '<path d="M8 21v-4H6v-4L4 12l2-4a7 7 0 0 1 14 2c0 3-2 5-2 7v4M12 8l-2 4h4l-2 4"/>',
    hocut: '<path d="M4 12h16M7 9v6M11 9v6M15 9v6M19 9v6"/>',
    hoorgan: '<path d="M9 4c-5 0-6 5-5 9s4 7 6 6 1-4 1-7M15 4c5 0 6 5 5 9s-4 7-6 6-1-4-1-7"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function box(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(i, b); }); }); }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function chips(items, cols) { return '<div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + items.map(function (x) { return '<button type="button" class="chip-b p-b" style="' + sevVars(x.sev || 'info') + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
  function svg(w, h, label, s, cls) { return '<svg class="ic-svg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function T(x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" class="' + (c || '') + '">' + esc(t) + '</text>'; }
  function P(d, o) { return '<path d="' + d + '" ' + (o || '') + '/>'; }
  function R(x, y, w, h, r, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" ' + (o || '') + '/>'; }
  function E(x, y, a, b, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" ' + (o || '') + '/>'; }
  function slider(label, min, max, step, val, key) { return '<div class="ic-rng" data-r="' + (key || 'r') + '"><button type="button" class="ic-pm" aria-label="' + esc(label) + ', less">−</button><input type="range" class="rng-neu" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" aria-label="' + esc(label) + '"><button type="button" class="ic-pm" aria-label="' + esc(label) + ', more">+</button></div>'; }
  function wire(el, paint) {
    var r = $('input[type=range]', el), pm = $$('.ic-pm', el), st = +r.step;
    function go() { paint(+r.value, r); pm[0].disabled = +r.value <= +r.min; pm[1].disabled = +r.value >= +r.max; }
    r.addEventListener('input', go); pm[0].addEventListener('click', function () { r.value = +r.value - st; go(); }); pm[1].addEventListener('click', function () { r.value = +r.value + st; go(); }); go();
  }

  /* ------------------------------------------------------------ brain: minutes without blood flow */
  function dmg(t, ab) { return clamp((t - ab[0]) / (ab[1] - ab[0]), 0, 1); }
  function mix(k) { var A = [245, 196, 190], B = [240, 140, 60], C = [140, 22, 28], a = k < .5 ? A : B, b = k < .5 ? B : C, f = k < .5 ? k * 2 : k * 2 - 1; return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * f); }).join(',') + ')'; }
  function Brain(host, data) {
    var D = data.hobrain; host.classList.add('ic', 'ho');
    host.innerHTML = '<div class="card ho-2"><div><div class="b-a"></div><div class="ho-heat" aria-hidden="true"><span>fine</span><i></i><span>dying</span></div><label class="ic-lab"><span>Minutes with no pulse, no CPR</span><b class="b-m"></b></label>' + slider('Minutes with no pulse and no CPR', 0, D.max, 1, D.start) + '</div><div class="b-t" aria-live="polite"></div></div>' + fine(D.note);
    wire(host, function (t, r) {
      var c = {}, s, st = 'stroke="#8c4a44" stroke-width="2"', z = D.zones.filter(function (q) { return t < q.to; })[0];
      Object.keys(D.parts).forEach(function (k) { c[k] = mix(dmg(t, D.parts[k])); });
      s = R(0, 0, 360, 212, 14, 'fill="#eaf3fb"');
      s += P('M168 128q14 2 20 14l6 56h-32l2 -40q-2 -16 -12 -22z', 'fill="' + c.stem + '" ' + st);
      s += P('M196 134q34 -8 50 10q4 26 -26 30q-24 0 -30 -22z', 'fill="' + c.cer + '" ' + st) + P('M200 144q22 -4 42 4M200 153q20 0 40 4M206 163q16 2 26 1', 'fill="none" stroke="#8c4a44" stroke-width="1.500"');
      s += P('M88 104q-8 -50 40 -74q62 -26 112 6q34 26 24 70q-8 26 -36 24q-30 -4 -52 0q-26 8 -54 2q-30 -4 -34 -28z', 'fill="' + c.cor + '" ' + st);
      s += P('M104 78q14 -6 20 6M118 46q14 4 12 18M154 30q-4 16 10 22M196 28q-8 12 2 24M232 44q-14 6 -10 20M252 78q-16 -4 -22 8M246 108q-10 -8 -20 -2', 'fill="none" stroke="#8c4a44" stroke-width="2.200" stroke-linecap="round"');
      s += E(168, 84, 26, 15, 'fill="' + c.bas + '" stroke="#5c2c28" stroke-width="2.200"') + P('M146 116q20 12 46 2q12 -6 8 -14', 'fill="none" stroke="#5c2c28" stroke-width="15" stroke-linecap="round"') + P('M146 116q20 12 46 2q12 -6 8 -14', 'fill="none" stroke="' + c.hip + '" stroke-width="11" stroke-linecap="round"');
      s += P('M64 40L104 56M62 150L146 118M74 94L142 85M292 158L244 154M108 192L160 184', 'stroke="#0b2545" stroke-width="1.500"');
      s += T(4, 36, 'Thinking', '', 'start') + T(4, 98, 'Movement', '', 'start') + T(4, 158, 'Memory', '', 'start') + T(356, 154, 'Balance', '', 'end') + T(36, 196, 'Breathing', '', 'start');
      $('.b-a', host).innerHTML = svg(360, 212, 'Side view of the brain at ' + t + ' minutes: ' + z.name, s, 'ho-brain');
      $('.b-m', host).textContent = t + ' min'; r.setAttribute('aria-valuetext', t + ' minutes, ' + z.name);
      $('.b-t', host).innerHTML = '<p class="ho-z" style="' + sevVars(z.sev) + '">' + esc(z.name) + '</p>' + z.rows.map(row).join('');
    });
  }

  /* ------------------------------------------------------------ outcome wall */
  function Wall(host, data) {
    var D = data.howall, g = [0, 0], on = {}, cur = -1; host.classList.add('ic', 'ho');
    host.innerHTML = '<div class="card"><p class="ic-q ho-q1">1. Is it time? Tap both locks</p><div class="ho-gates">' + D.gates.map(function (x) { return '<button type="button" class="w-g" aria-pressed="false">' + icon('block') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><p class="ic-q">2. Tap each test that came back bad</p><div class="ho-wall">' + D.tests.map(function (x) { return '<button type="button" class="w-t" aria-pressed="false">' + icon(x.icon) + '<b>' + esc(x.label) + '</b><small>' + esc(x.when) + '</small></button>'; }).join('') + '</div><div class="w-o" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var kinds = {}, n = 0, open = g[0] && g[1], x = D.tests[cur];
      D.tests.forEach(function (t, i) { if (on[i]) { if (!t.weak) kinds[t.kind] = 1; n += 1; } });
      $$('.w-g', host).forEach(function (b, i) { b.setAttribute('aria-pressed', g[i] ? 'true' : 'false'); $('.ico', b).outerHTML = icon(g[i] ? 'check' : 'block'); });
      $$('.w-t', host).forEach(function (b, i) { b.setAttribute('aria-pressed', on[i] ? 'true' : 'false'); });
      var k = Object.keys(kinds).length, m = !open ? ['critical', D.early] : !n ? ['info', D.none] : k < 2 ? ['severe', D.one] : ['moderate', D.many];
      $('.w-o', host).innerHTML = (x ? '<div class="w-d">' + row([x.icon, 'Bad sign', x.bad]) + row(['warn', 'Can fool you', x.fool]) + '</div>' : '') + box(m[0], m[1]);
    }
    each(host, '.w-g', function (i) { g[i] = !g[i]; paint(); }); each(host, '.w-t', function (i) { on[i] = !on[i]; cur = i; paint(); }); paint();
  }

  /* ------------------------------------------------------------ time after transplant */
  function Time(host, data) {
    var D = data.hotime, n = D.stops.length, X0 = 104, W = 252 / n; host.classList.add('ic', 'ho');
    host.innerHTML = '<div class="card ho-2"><div><div class="t-a"></div><label class="ic-lab"><span>Time since the transplant</span><b class="t-m"></b></label>' + slider('Time since the transplant', 0, n - 1, 1, D.start) + '</div><div class="t-t" aria-live="polite"></div></div>' + fine(D.note);
    wire(host, function (i, r) {
      var y = 26, s = R(0, 0, 360, 218, 14, 'fill="#f4f8fc"') + R(X0 + i * W, 2, W, 214, 8, 'class="t-now"'), x = D.stops[i];
      D.stops.forEach(function (q, k) { s += T(X0 + (k + .5) * W, 17, q.label, k === i ? 's on' : 's'); });
      D.groups.forEach(function (g) {
        s += T(6, y + 13, g.label, 't-g', 'start'); y += 20;
        g.tracks.forEach(function (t) {
          s += T(6, y + 15, t.label, 't-l', 'start');
          t.v.forEach(function (v, k) { var h = 3 + v * 17; s += R(X0 + k * W + 2, y + 21 - h, W - 4, h, 3, 'class="' + (v ? t.cls : 't-0') + (k === i ? ' on' : '') + '"'); });
          y += 25;
        }); y += 2;
      });
      $('.t-a', host).innerHTML = svg(360, 218, 'Risk by time. Now: ' + x.long, s, 'ho-time'); $('.t-m', host).textContent = x.long; r.setAttribute('aria-valuetext', x.long + ', ' + x.name);
      $('.t-t', host).innerHTML = '<p class="ho-z" style="' + sevVars(x.sev) + '">' + esc(x.name) + '</p>' + x.rows.map(row).join('');
    });
  }

  /* ------------------------------------------------------------ people with pins */
  var SK = '#c98e62', LN = 'stroke="#6b3f26" stroke-width="2"', HAIR = '#2f241d';
  var ART = {
    mom: function () {      // standing, side view, faces right
      var s = R(0, 0, 360, 232, 14, 'fill="#fdf1f4"');
      s += P('M150 86q-22 40 -14 92l-4 54h66l4 -46q52 -8 52 -48q-2 -30 -40 -40l-10 -14z', 'fill="#8fb7dc" stroke="#4b7aa6" stroke-width="2"');
      s += E(207, 142, 41, 37, 'fill="#f7b7c3" stroke="#a84a62" stroke-width="2.500"') + P('M236 128a15 15 0 1 0 -8 22q-10 8 -24 2q-14 -8 -10 -20', 'fill="#fbe0d2" stroke="#a84a62" stroke-width="2" stroke-linejoin="round"');
      s += P('M176 62l-4 26q14 10 30 2l-2 -22z', 'fill="' + SK + '"') + P('M166 40q0 -26 26 -26q22 2 24 24l6 12l-7 2q2 18 -14 18q-32 2 -35 -30z', 'fill="' + SK + '" ' + LN) + P('M216 32q-6 -24 -32 -22q-28 6 -24 40q2 18 -8 34q20 2 26 -18q-2 -10 2 -20q22 0 36 -14z', 'fill="' + HAIR + '"') + P('M206 40v3M208 60q4 0 7 -2', 'stroke="#4e3020" stroke-width="2.200" fill="none" stroke-linecap="round"');
      s += P('M150 96q-12 34 6 62q18 12 34 4', 'fill="none" stroke="#6b3f26" stroke-width="17" stroke-linecap="round"') + P('M150 96q-12 34 6 62q18 12 34 4', 'fill="none" stroke="' + SK + '" stroke-width="13" stroke-linecap="round"');
      return [360, 232, s];
    },
    torso: function () {
      var s = R(0, 0, 360, 226, 14, 'fill="#eef5fb"') + P('M180 62h-22v-10h44v10z', 'fill="' + SK + '"') + E(180, 32, 21, 25, 'fill="' + SK + '" ' + LN) + P('M158 30q0 -26 22 -26t22 26q-10 -12 -22 -12t-22 12z', 'fill="' + HAIR + '"');
      s += P('M160 56q-6 10 -36 14q-26 4 -30 30l-14 104h24l16 -76v98h120v-98l16 76h24l-14 -104q-4 -26 -30 -30q-30 -4 -36 -14z', 'fill="' + SK + '" ' + LN);
      s += P('M168 82q-26 2 -30 50q14 6 30 -2zM192 82q26 2 30 50q-14 6 -30 -2z', 'fill="#f6b8bd" stroke="#a8505a" stroke-width="2"') + P('M180 98q14 -8 18 4q4 14 -14 26q-16 -10 -14 -22q2 -10 10 -8z', 'fill="#c92a2a" stroke="#7a1515" stroke-width="2"');
      s += P('M136 142q30 -10 66 0q-2 14 -26 16q-16 16 -32 10q-10 -8 -8 -26z', 'fill="#8c3b2a" stroke="#571e12" stroke-width="2"') + P('M148 178q12 -4 12 10t-12 14q-8 -12 0 -24zM212 178q-12 -4 -12 10t12 14q8 -12 0 -24z', 'fill="#a8433a" stroke="#6b1f18" stroke-width="2"');
      s += P('M262 116l14 72', 'stroke="#fff8e6" stroke-width="8" stroke-linecap="round"') + P('M262 116l14 72', 'stroke="#c92a2a" stroke-width="3" stroke-dasharray="3 4"');
      return [360, 226, s];
    },
    ramp: function () {     // in bed, head and chest raised, head on the left
      var s = R(0, 0, 360, 214, 14, 'fill="#eaf3fb"') + R(0, 190, 360, 24, 0, 'fill="#d3deea"') + P('M70 112v80M306 154v38', 'stroke="#7c93ab" stroke-width="7"') + P('M36 82L128 150H334', 'fill="none" stroke="#7c93ab" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"');
      s += P('M30 66q14 -10 26 2l72 62l-14 14l-86 -66q-6 -8 2 -12z', 'fill="#fff" stroke="#b8c6d6" stroke-width="2"');
      s += P('M92 92q28 -40 66 -26q46 12 52 52q8 12 34 12l80 2q10 6 2 18h-198z', 'fill="#8fb7dc" stroke="#4b7aa6" stroke-width="2"') + P('M196 142q6 -10 14 -10M134 136q30 12 66 4', 'fill="none" stroke="#4b7aa6" stroke-width="2.200"');
      s += P('M116 78q18 24 14 58', 'fill="none" stroke="#c92a2a" stroke-width="2.500" stroke-dasharray="5 4"') + E(74, 58, 25, 24, 'fill="' + SK + '" ' + LN) + P('M84 76l16 10l-10 16l-20 -18z', 'fill="' + SK + '"') + P('M50 64q-6 -30 24 -32q18 0 22 12q-18 -2 -26 8q-4 14 -20 12z', 'fill="' + HAIR + '"') + P('M82 54q3 2 6 0M80 68q5 3 9 0', 'fill="none" stroke="#4e3020" stroke-width="2.200" stroke-linecap="round"');
      s += P('M126 98q16 34 56 30', 'fill="none" stroke="#6b3f26" stroke-width="19" stroke-linecap="round"') + P('M126 98q16 34 56 30', 'fill="none" stroke="' + SK + '" stroke-width="15" stroke-linecap="round"') + P('M128 104q4 10 10 14', 'stroke="#24476b" stroke-width="20"');
      s += P('M318 132q10 -16 18 -10l2 26h-14z', 'fill="' + SK + '" ' + LN);
      return [360, 214, s];
    }
  };
  function Map(host, data) {
    var D = data.homap, a = ART[D.art](); host.classList.add('ic', 'ha', 'ho');
    host.innerHTML = '<div class="card ho-2"><div><svg class="ic-svg ho-map" viewBox="0 0 ' + a[0] + ' ' + a[1] + '" role="group" aria-label="' + esc(D.alt) + '">' + a[2] + D.items.map(function (x, i) { return '<g class="ha-pin" data-i="' + i + '"><circle class="hit" cx="' + x.x + '" cy="' + x.y + '" r="24"/><circle class="d" cx="' + x.x + '" cy="' + x.y + '" r="12.500"/>' + T(x.x, x.y + 5, i + 1) + '</g>'; }).join('') + '</svg>' + chips(D.items.map(function (x, i) { return { label: (i + 1) + ' ' + x.label, sev: x.sev }; }), D.cols || 3) + '</div><div class="m-o" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { var x = D.items[i]; press($$('.p-b', host), i); $$('.ha-pin', host).forEach(function (g, n) { g.classList.toggle('on', n === i); }); $('.m-o', host).innerHTML = '<h3>' + esc(x.head) + '</h3>' + x.rows.map(row).join(''); }
    each(host, '.p-b', show); each(host, '.ha-pin', show); show(0);
  }

  /* ------------------------------------------------------------ belly slice: the vein under the uterus (seen from her feet) */
  function Tilt(host, data) {
    var D = data.hotilt; host.classList.add('ic', 'ha', 'ho');
    host.innerHTML = '<div class="card ho-2"><div><div class="ha-tabs l-t" style="--n:' + D.modes.length + '" role="group" aria-label="Position">' + D.modes.map(function (m) { return '<button type="button"><span>' + esc(m.label) + '</span></button>'; }).join('') + '</div><div class="l-a"></div></div><div class="l-o" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) {
      var m = D.modes[i], fl = m.id === 'flat', ti = m.id === 'tilt', dx = fl ? 0 : ti ? 30 : 36, ry = fl ? 3.500 : 11, s = R(0, 0, 360, 200, 14, 'fill="#fdf1f4"') + R(40, 178, 280, 12, 6, 'fill="#7c93ab"');
      if (ti) s += P('M82 178L82 118L200 178z', 'fill="#9fb2c6"');
      s += '<g transform="translate(0 ' + (ti ? -20 : 0) + ') rotate(' + (ti ? 24 : 0) + ' 180 ' + (ti ? 150 : 178) + ')">' + E(180, 112, 112, 66, 'fill="#f3cdb2" ' + LN) + R(166, 146, 28, 26, 8, 'fill="#efe3c8" stroke="#a98f5e" stroke-width="2"');
      s += E(152, fl ? 148 : 141, 15, ry, 'fill="#4263eb" stroke="#1b2f8a" stroke-width="2"') + E(205, 143, 9, 9, 'fill="#d32f2f" stroke="#7a1515" stroke-width="2"');
      s += E(176 + dx, fl ? 98 : 94, fl ? 70 : 60, fl ? 45 : 42, 'fill="#f7b7c3" stroke="#a84a62" stroke-width="2.500"') + E(166 + dx, 88, 15, 14, 'fill="#fbe0d2" stroke="#a84a62" stroke-width="2"') + E(192 + dx, 102, 24, 16, 'fill="#fbe0d2" stroke="#a84a62" stroke-width="2"') + '</g>';
      if (m.id === 'push') s += P('M62 84H134M116 66l20 18l-20 18', 'fill="none" stroke="#0b2545" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"') + T(66, 62, 'two hands', '');
      s += T(12, 20, 'her right', 's', 'start') + T(348, 20, 'her left', 's', 'end');
      if (!ti) s += T(84, 172, 'big vein', '') + P('M106 164L138 150', 'stroke="#0b2545" stroke-width="1.500"');
      press($$('.l-t button', host), i); $('.l-a', host).innerHTML = svg(360, 200, m.label + '. ' + m.flowText, s, 'ho-tilt');
      $('.l-o', host).innerHTML = '<div class="ho-flow" style="' + sevVars(m.sev) + '"><span>Blood back to the heart: <b>' + esc(m.flowText) + '</b></span><i><em style="width:' + m.flow * 100 + '%"></em></i></div>' + row(['info', '', m.text]);
    }
    each(host, '.l-t button', show); show(0);
  }

  /* ------------------------------------------------------------ two bleeding pictures side by side */
  function uterus(k) {
    var s = R(0, 0, 160, 150, 12, 'fill="#fdf1f4"') + P('M80 10q58 0 58 58q0 36 -36 52l-6 26h-32l-6 -26q-36 -16 -36 -52q0 -58 58 -58z', 'fill="#e79aa8" stroke="#a84a62" stroke-width="2.500"') + P('M80 20q48 0 48 48q0 30 -36 44h-24q-36 -14 -36 -44q0 -48 48 -48z', 'fill="#fbe9dc"');
    s += E(88, 84, 15, 14, 'fill="#fbe0d2" stroke="#a84a62" stroke-width="2"') + P('M84 70q-20 -20 -30 -2q-6 14 8 22q8 4 14 0', 'fill="#fbe0d2" stroke="#a84a62" stroke-width="2"');
    if (k === 'abrupt') s += P('M96 17q36 8 34 54q-4 12 -10 10q-10 -34 -34 -46q-2 -14 10 -18z', 'fill="#8c1c1c"') + P('M94 38q22 10 26 42q-12 4 -16 -6q-2 -16 -14 -24q-4 -8 4 -12z', 'fill="#b5525c" stroke="#7a2a36" stroke-width="2"') + P('M22 40l-14 -6M16 68H2M22 96l-12 6', 'stroke="#c92a2a" stroke-width="4" stroke-linecap="round"');
    else s += P('M44 104q34 22 74 -2q2 14 -16 18h-44q-14 -4 -14 -16z', 'fill="#b5525c" stroke="#7a2a36" stroke-width="2"') + P('M80 122v24', 'stroke="#e03131" stroke-width="10"') + P('M80 132v18', 'stroke="#ff6b6b" stroke-width="4"');
    return svg(160, 150, k === 'abrupt' ? 'Placenta torn off the wall, blood trapped behind it' : 'Placenta covers the way out, blood runs out', s, 'ho-ut');
  }
  function Pair(host, data) {
    var D = data.hopair; host.classList.add('ic', 'ha', 'ho');
    host.innerHTML = '<div class="card ho-p" role="table" aria-label="' + esc(D.heads.join(' and ')) + ' compared"><div class="r" role="row">' + D.heads.map(function (h, i) { return '<div role="columnheader"><b>' + esc(h) + '</b>' + uterus(D.art[i]) + '</div>'; }).join('') + '</div>' + D.rows.map(function (r) { return '<p class="k">' + icon(r.icon) + esc(r.label) + '</p><div class="r" role="row">' + r.c.map(function (c) { return '<span role="cell">' + c + '</span>'; }).join('') + '</div>'; }).join('') + (D.more ? '<div class="m">' + D.more.map(row).join('') + '</div>' : '') + '</div>' + fine(D.note);
  }

  /* ------------------------------------------------------------ numbered cards */
  function Step(host, data) {
    var D = data.hostep; host.classList.add('ic', 'ho');
    host.innerHTML = '<div class="card"><ol class="ho-s">' + D.items.map(function (x) { return '<li>' + icon(x.icon) + '<b>' + esc(x.t) + '</b><span>' + x.s + '</span></li>'; }).join('') + '</ol>' + (D.more || []).map(row).join('') + '</div>' + fine(D.note);
  }

  /* ------------------------------------------------------------ fetal heart strip */
  function strip(k) {
    var s = R(0, 0, 360, 170, 10, 'fill="#fffafa"'), x, y = function (b) { return 102 - (b - 60) * .62; }, d = '', c = '', pk = [70, 190, 310];
    for (x = 40; x < 360; x += 20) s += P('M' + x + ' 6V164', 'stroke="#f7d4d4" stroke-width="1"');
    [60, 110, 160].forEach(function (b) { s += P('M34 ' + y(b) + 'H360', 'stroke="#f0b8b8" stroke-width="1"') + T(30, y(b) + 4, b, 's', 'end'); });
    s += R(34, y(160), 326, y(110) - y(160), 0, 'fill="#2b8a3e" opacity=".1"');
    for (x = 34; x <= 358; x += 2) {
      var n = Math.sin(x * .9) * 4 + Math.sin(x * .37 + 1) * 5, v = 140;
      if (k === 'ok') { v += n; v += 18 * Math.exp(-Math.pow((x - 128) / 9, 2)) + 18 * Math.exp(-Math.pow((x - 252) / 9, 2)); }
      if (k === 'late') { v += n * .4; pk.forEach(function (p) { v -= 38 * Math.exp(-Math.pow((x - p - 26) / 14, 2)); }); }
      if (k === 'flat') v = 92 + Math.sin(x * .5) * .7;
      if (k === 'sine') v = 138 + 11 * Math.sin(x * .3);
      d += (d ? 'L' : 'M') + x + ' ' + y(v).toFixed(1);
      var q = 0; pk.forEach(function (p) { q += 22 * Math.exp(-Math.pow((x - p) / 15, 2)); }); c += (c ? 'L' : 'M') + x + ' ' + (158 - q).toFixed(1);
    }
    s += P('M0 114H360', 'stroke="#adb5bd" stroke-width="1.500"') + P(d, 'fill="none" stroke="#0b2545" stroke-width="2.200" stroke-linejoin="round"') + P(c, 'fill="none" stroke="#862e9c" stroke-width="2.200"') + R(36, 5, 72, 17, 4, 'fill="#fffafa"') + T(38, 18, 'baby’s heart', 's', 'start') + R(36, 116, 70, 14, 4, 'fill="#fffafa"') + T(38, 127, 'uterus', 's', 'start');
    return s;
  }
  function Fhr(host, data) {
    var D = data.hofhr; host.classList.add('ic', 'ho');
    host.innerHTML = '<div class="card ho-2"><div>' + chips(D.items, D.items.length) + '<div class="f-a"></div></div><div class="f-o" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { var x = D.items[i]; press($$('.p-b', host), i); $('.f-a', host).innerHTML = svg(360, 170, 'Drawn fetal heart strip: ' + x.label, strip(x.kind), 'ho-fhr'); $('.f-o', host).innerHTML = x.rows.map(row).join(''); }
    each(host, '.p-b', show); show(0);
  }

  /* ------------------------------------------------------------ three weights, one breath size, which drug */
  function pbw(sex, cm) { return (sex === 'm' ? 50 : 45.5) + .91 * (cm - 152.4); }
  function adj(i, kg) { return kg > i ? i + .4 * (kg - i) : kg; }
  function Wt(host, data) {
    var D = data.howt, st = { sex: D.start.sex, cm: D.start.cm, kg: D.start.kg }, cur = 0, ready = 0; host.classList.add('ic', 'ha', 'ho');
    var N = { i: 'Ideal', a: 'Adjusted', t: 'Actual' };
    host.innerHTML = '<div class="card ho-2"><div><div class="ha-tabs w-s" style="--n:2" role="group" aria-label="Sex"><button type="button" data-s="f"><span>Woman</span></button><button type="button" data-s="m"><span>Man</span></button></div><label class="ic-lab"><span>Height</span><b class="w-h"></b></label>' + slider('Height', 150, 200, 1, st.cm, 'cm') + '<label class="ic-lab"><span>Actual weight</span><b class="w-k"></b></label>' + slider('Actual weight', 60, 250, 5, st.kg, 'kg') + '<div class="ho-bars" aria-live="polite"></div></div><div><div class="ho-vt" aria-live="polite"></div><p class="ic-q">Which weight for which drug?</p>' + '<div class="ho-dr">' + D.drugs.map(function (d) { return '<button type="button" class="chip-b p-b" style="' + sevVars('info') + '"><span>' + esc(d.label) + '</span></button>'; }).join('') + '</div><div class="w-d" aria-live="polite"></div></div></div>' + fine(D.note);
    function paint() {
      if (!ready) return;
      var i = pbw(st.sex, st.cm), w = { i: i, a: adj(i, st.kg), t: st.kg }, inch = Math.round(st.cm / 2.54), d = D.drugs[cur], low = st.kg < i && d.use !== 't' && !d.always, use = low ? 't' : d.use, v6 = Math.round(6 * i), bad = Math.round(6 * st.kg);
      $('.w-h', host).textContent = st.cm + ' cm (' + Math.floor(inch / 12) + ' ft ' + inch % 12 + ' in)'; $('.w-k', host).textContent = st.kg + ' kg (' + Math.round(st.kg * 2.2046) + ' lb)';
      $$('.w-s button', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.s === st.sex ? 'true' : 'false'); });
      $('.ho-bars', host).innerHTML = ['i', 'a', 't'].map(function (k) { return '<div class="' + (use === k ? 'on' : '') + '"><span>' + N[k] + '</span><i><em style="width:' + (w[k] / 250 * 100).toFixed(1) + '%"></em></i><b>' + w[k].toFixed(0) + ' kg</b></div>'; }).join('');
      $('.ho-vt', host).innerHTML = icon('lungs') + '<div><small>Vent breath, 6 mL per kg of ideal weight</small><b>' + v6 + ' mL</b>' + (bad > v6 ? '<span>By actual weight: ' + bad + ' mL. <b>Too big, harms the lungs.</b></span>' : '<span>The real weight does not change it.</span>') + '</div>';
      press($$('.ho-dr button', host), cur); $('.w-d', host).innerHTML = row(['gauge', N[use] + ' weight', low ? D.light : d.text]);
    }
    ['cm', 'kg'].forEach(function (k) { wire($('[data-r="' + k + '"]', host), function (v) { st[k] = v; paint(); }); });
    each(host, '.w-s button', function (i, b) { st.sex = b.dataset.s; paint(); }); each(host, '.ho-dr button', function (i) { cur = i; paint(); }); ready = 1; paint();
  }

  [['hobrain', Brain], ['howall', Wall], ['hotime', Time], ['homap', Map], ['hotilt', Tilt], ['hopair', Pair], ['hostep', Step], ['hofhr', Fhr], ['howt', Wt]].forEach(function (c) { S.register(c[0], c[1], c[0]); });
  window.HostsUI = { pbw: pbw, adj: adj, dmg: dmg };
})();
