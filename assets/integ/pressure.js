/*!
 * IntegUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/integumentary/iv-infiltration.html, pressure-injury.html
 * and skin-failure.html. Pure vanilla JS, no dependencies, offline, no sound. All drawings are original sketches, not photos.
 * Load after shock.js, lesson.js, gi/bowel.js and renal/renal.js (shared icons, bw- and rn- classes), before the page data file.
 * css: bowel.css, renal.css, then pressure.css. Fields marked (html) may use <b>, <a>, &lt; ... Everything else is escaped.
 * Any component can be used twice with 'name@key' (see shock.js). A component whose data key is missing is skipped.
 *
 * DATA FORMAT  (? = optional)
 *   igpick   { name, cols, start (id), art? (picture set, see ART), tones? (true = light / medium / dark skin switch), tone? (first tone),
 *              items:[{id, label, icon?, sev, k? (picture, default id), rows:[[icon, key, text (html), 'do'|'nv'?]]}], note? (html) }
 *   igslide  { label, art, side? (picture beside the text), tones?, tone?, start (index), ends:[left, right], out? (short text for the slider value),
 *              stops:[{label, sev, text (html), do? (html), v?:{gauge key: value}}], gauges?:[{k, label, unit?, max? (draws a bar)}], note? (html) }
 *   igpress  { start (degrees), zones:[{max, sev, text (html)}] (ascending), wet (html), flow (html), both (html), note? (html) }
 *              head-of-bed slider + wet skin + low flow switches: bone, muscle, fat and skin squeezed on the mattress (teaching sketch)
 *   igmatch  { ask, left:[{id, label, sub?}], right:[{id, label}], why:{id: html}, miss:{id: html}, end (html) }   same id = pair
 *   iggame   { kinds:[{id, label, icon}], cols?, cases:[{who, clue (html), art, k, tone, a, why (html), act (html), no (html)}], end (html) }
 *   igvs     { lead (html), tones?, tone?, a:{label, art, k}, b:{...}, rows:[[label, a (html), b (html)]], note? (html) }
 *   igstrip  { items:[{k: 's1'|'s2'|'s3'|'s4'|'un'|'dt'|'mu', label, text (html)}], start, foot (html) }
 *   igalert  { items:[{icon, label, text (html), do (html)}], title? }     igdd { do:[html], dont:[html] }
 *
 * PUBLIC: window.IntegUI = { load }   load(deg) = { press, shear } used by the pressure picture (0-1, a sketch, not a measurement)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('IntegUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    igban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    igknee: '<path d="M8 2c0 5-1 7-1 9 0 3 1 5 1 11M16 2c0 5 1 7 1 9 0 3-1 5-1 11"/><circle cx="12" cy="11" r="2.500"/>',
    igtoe: '<path d="M7 2v9c-3 3-3 8 0 9h11c3 0 3-4 0-5-4-1-5-3-5-6V2"/><path d="M17 15v3M14 14v3"/>',
    igcollar: '<circle cx="12" cy="11" r="6"/><path d="M6 11H2M18 11h4M12 17v5"/>',
    igprone: '<path d="M2 18h20M4 15c4-5 9-5 14-4"/><circle cx="20" cy="12" r="2"/>',
    igegg: '<path d="M12 3c4 0 6.500 6 6.500 10a6.500 6.500 0 0 1-13 0C5.500 9 8 3 12 3z"/>',
    igbone: '<path d="M7 4a2.500 2.500 0 0 0-3 3 2.500 2.500 0 0 0 3 3l7 7a2.500 2.500 0 0 0 3 3 2.500 2.500 0 0 0 3-3 2.500 2.500 0 0 0-3-3l-7-7a2.500 2.500 0 0 0-3-3z"/>',
    igsqueeze: '<path d="M2 12h6M5 9l3 3-3 3M22 12h-6M19 9l-3 3 3 3M12 5v14"/>',
    igdna: '<path d="M7 2c0 7 10 7 10 10S7 15 7 22M17 2c0 7-10 7-10 10s10 3 10 10M9 6h6M9 18h6"/>',
    igtilt: '<path d="M3 19h18M4 19L19 9"/><path d="M13 19a8 8 0 0 0-1.500-5"/>',
    igspeak: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>'
  });

  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function P(d, fill, stroke, w, x) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + ' ' + (x || '') + '/>'; }
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="bw-t ' + (c == null ? 'ha' : c) + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function E(x, y, rx, ry, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function fine(t) { return t ? '<p class="bw-fine">' + t + '</p>' : ''; }
  function svg(w, h, lbl, s) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function row(r) { return '<div class="bw-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="bw-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function blur(n) { var id = uid('igb'); return { d: '<filter id="' + id + '" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="' + n + '"/></filter>', u: 'filter="url(#' + id + ')"' }; }
  function rnd(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }
  function blob(x, y, rx, ry, seed, j) {
    var n = 11, p = [], i, d;
    for (i = 0; i < n; i++) { var a = i / n * 6.2832, k = 1 - (j || 0.14) + 2 * (j || 0.14) * rnd(seed * 7 + i); p.push([x + rx * k * Math.cos(a), y + ry * k * Math.sin(a)]); }
    function m(q, r) { return [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]; }
    var s0 = m(p[n - 1], p[0]); d = 'M' + s0[0].toFixed(1) + ' ' + s0[1].toFixed(1);
    for (i = 0; i < n; i++) { var e = m(p[i], p[(i + 1) % n]); d += 'Q' + p[i][0].toFixed(1) + ' ' + p[i][1].toFixed(1) + ' ' + e[0].toFixed(1) + ' ' + e[1].toFixed(1); }
    return d + 'Z';
  }

  /* ------------------------------------------------------------ skin colors */
  var TONE = {
    light: { b: '#f3d2b6', s: '#c4906c', pale: '#fffaf3', red: '#dc4b48', dusk: '#7f7aa8', pur: '#6d2c62', net: '#9c4a78', blk: '#2b1d20', n: 'light skin' },
    medium: { b: '#bd8a60', s: '#85572f', pale: '#ecd3b6', red: '#96332f', dusk: '#665374', pur: '#4c1e44', net: '#6a2f50', blk: '#21150f', n: 'medium skin' },
    dark: { b: '#66432f', s: '#371f13', pale: '#a1836d', red: '#451c14', dusk: '#3c3450', pur: '#25101f', net: '#331426', blk: '#0f0808', n: 'dark skin' }
  }, TN = [['light', 'Light'], ['medium', 'Medium'], ['dark', 'Dark']];
  function toneBar(cur) { return '<div class="ig-tone" role="group" aria-label="Skin tone">' + TN.map(function (t) { return '<button type="button" data-t="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '"><i style="background:' + TONE[t[0]].b + '"></i>' + t[1] + '</button>'; }).join('') + '</div>'; }
  function onTone(host, f) { $$('.ig-tone button', host).forEach(function (b) { b.addEventListener('click', function () { pressed($$('.ig-tone button', host), function (x) { return x === b; }); f(b.dataset.t); }); }); }
  // lace-like net used for mottling: uneven rings that touch
  function net(id, c, k) {
    var s = '', w = 84, h = 80, i, a, b; k = k || 1;
    for (i = 0; i < 12; i++) { var x = (i % 3) * 28 + (Math.floor(i / 3) % 2) * 14 + rnd(i + 3) * 6, y = Math.floor(i / 3) * 20 + rnd(i + 21) * 5; for (a = -1; a < 2; a++) for (b = -1; b < 2; b++) s += '<path d="' + blob(x + a * w, y + b * h, 13.5, 11, i + 1, 0.2) + '"/>'; }
    return '<pattern id="' + id + '" width="' + w + '" height="' + h + '" patternUnits="userSpaceOnUse" patternTransform="scale(' + k + ')"><g fill="none" stroke="' + c + '" stroke-width="4.600" opacity=".85">' + s + '</g></pattern>';
  }

  /* ------------------------------------------------------------ pictures: ART[set](k, tone) */
  var ART = {};

  /* forearm with an IV */
  ART.arm = function (k, tn) {
    var c = TONE[tn], s = '', b = blur(5), b2 = blur(2.5), big = { infil: 1, dox: 0.8, white: 0.55, tight: 0.9, blister: 0.8, comp: 1 }[k] || 0, sh = 'M0 ' + (30 - big * 6) + 'C50 ' + (24 - big * 12) + ' 110 ' + (26 - big * 24) + ' 160 ' + (40 - big * 12) + 'C185 48 205 50 222 50C246 46 262 48 272 58C282 74 282 96 270 112C254 122 238 118 222 112C160 118 80 134 0 132Z';
    var fg = [[262, 62, 320, 50], [266, 77, 332, 72], [266, 92, 328, 94], [260, 105, 314, 114]];
    s += '<defs>' + b.d + b2.d + '</defs>';
    fg.forEach(function (f) { s += P('M' + f[0] + ' ' + f[1] + 'L' + f[2] + ' ' + f[3], null, c.s, 17); });
    s += P('M236 56C248 40 262 30 280 26', null, c.s, 18) + P(sh, c.b, c.s, 2.5) + P('M218 53C242 49 262 49 271 59C280 74 280 95 269 110C254 119 238 116 218 111Z', c.b);
    fg.forEach(function (f) { s += P('M' + f[0] + ' ' + f[1] + 'L' + f[2] + ' ' + f[3], null, c.b, 13); });
    s += P('M236 57C248 41 262 31 280 27', null, c.b, 14) + P('M0 88C50 92 90 74 130 80S200 84 226 78', null, '#5b7fae', 5, 'opacity="' + (tn === 'dark' ? 0.3 : 0.4) + '"');
    if (k === 'infil') s += E(112, 74, 62, 36, c.pale, 'opacity=".62" ' + b.u) + P('M56 50C80 34 146 34 168 52', null, '#fff', 3.5, 'opacity=".55"');
    if (k === 'dox') s += P(blob(112, 76, 60, 34, 6), c.red, null, 0, 'opacity=".7" ' + b.u);
    if (k === 'phleb') s += P('M6 88C50 92 90 74 142 80', null, c.red, 22, 'opacity=".55" ' + b.u) + P('M6 88C50 92 90 74 142 80', null, c.red, 7, b2.u) + [22, 50, 78, 106].map(function (x, i) { return C(x, [90, 87, 81, 78][i], 4.5, c.red); }).join('');
    if (k === 'white' || k === 'tight') s += P(blob(112, 76, k === 'tight' ? 66 : 50, k === 'tight' ? 36 : 27, 4), c.pale, null, 0, 'opacity=".95" ' + b2.u) + P('M88 66C104 70 116 78 138 76M92 88C108 84 122 90 134 88', null, k === 'tight' ? c.dusk : '#9bb0cf', 2.5, 'opacity=".8"');
    if (k === 'tight') s += P(blob(112, 76, 26, 15, 6), c.dusk, null, 0, 'opacity=".6" ' + b.u);
    if (k === 'blister') s += P(blob(112, 76, 64, 34, 4), c.pur, null, 0, 'opacity=".75" ' + b.u) + [[92, 66, 13, 9], [122, 84, 16, 10], [134, 62, 9, 7]].map(function (q) { return E(q[0], q[1], q[2], q[3], '#f4dfa6', 'stroke="#a8863c" stroke-width="2" opacity=".92"') + P('M' + (q[0] - q[2] * 0.5) + ' ' + (q[1] - 3) + 'q4 -4 9 -3', null, '#fff', 2); }).join('');
    if (k === 'black') s += P(blob(112, 76, 62, 33, 4), c.red, null, 0, 'opacity=".7" ' + b2.u) + P(blob(112, 76, 48, 25, 7, 0.2), '#1d1312', '#000', 1.5) + P('M82 74q20 -9 40 1M96 86q18 4 34 -3', null, '#4c3a35', 2.2);
    if (k === 'ulcer') s += P(blob(112, 76, 60, 32, 4), c.s) + P(blob(112, 76, 52, 26, 4), '#b8323c') + P(blob(104, 74, 22, 12, 6), '#f0cf77') + P('M112 92C124 84 136 84 150 74M114 86C126 78 138 78 150 68', null, '#fff6e6', 4.5);
    if (k === 'purple') s = purpleHand(c, b, fg);
    if (k === 'comp') s += E(112, 74, 74, 42, c.dusk, 'opacity=".4" ' + b.u) + P('M40 40C80 18 146 20 176 44', null, '#fff', 5, 'opacity=".7"') + P('M112 -2V12M104 5l8 9 8-9M112 146V134M104 141l8-9 8 9', null, '#c92a2a', 4);
    // catheter
    if (k !== 'black' && k !== 'ulcer') s += P('M150 80H178', null, '#e8590c', 6) + '<rect x="176" y="73" width="17" height="14" rx="4" fill="#fff" stroke="#44566c" stroke-width="2"/>' + (/ok|phleb|infil|white|dox/.test(k) ? P('M193 80C214 80 206 128 236 132S300 138 340 134', null, '#8fb4e8', 5) : '');
    var tx = { ok: 'flat, same color, no pain', infil: 'puffy, cool, tight', dox: 'burning, swollen', phleb: 'hot, sore, a cord', white: 'white, cold, hurts', tight: 'hard, stinging', blister: 'purple, blisters', black: 'dead skin', ulcer: 'open to the tendon', comp: 'rock-hard, huge pain', purple: 'purple, swollen' }[k];
    if (tx) s += k === 'comp' ? T(334, 148, tx, 'ha', 'end') : T(6, 148, tx, 'ha', 'start');
    return svg(340, 154, 'Forearm with an IV, ' + c.n + ': ' + tx, s);
  };
  function purpleHand(c, b, fg) {
    var s = '<defs>' + b.d + '</defs>'; fg.forEach(function (f) { s += P('M' + f[0] + ' ' + f[1] + 'L' + f[2] + ' ' + f[3], null, c.s, 23); });
    s += P('M236 52C248 38 262 28 280 24', null, c.s, 24) + P('M0 32C70 28 150 40 214 42C246 36 270 40 282 56C290 76 290 100 276 118C250 130 236 126 214 122C150 124 70 134 0 132Z', c.b, c.s, 2.5);
    fg.forEach(function (f) { s += P('M' + f[0] + ' ' + f[1] + 'L' + f[2] + ' ' + f[3], null, c.pur, 19, 'opacity=".9"'); }); s += P('M236 53C248 39 262 29 280 25', null, c.pur, 20, 'opacity=".9"');
    return s + E(244, 80, 46, 40, c.pur, 'opacity=".85" ' + b.u);
  }

  /* how a leaked drug harms: vein on top, tissue below */
  ART.harm = function (k) {
    var s = '<rect width="340" height="150" rx="12" fill="#fdeee6"/>', i, cells = [[44, 88], [98, 100], [152, 86], [206, 100], [260, 86], [306, 104], [70, 132], [126, 136], [180, 132], [234, 136], [284, 136]];
    function cell(x, y, r, f, st, n) { return E(x, y, r * 1.25, r, f, 'stroke="' + st + '" stroke-width="2.2"') + C(x, y, r * 0.32, n || '#a05a78'); }
    s += '<rect y="10" width="340" height="38" fill="#e58f94"/>' + P('M0 10H340M0 48H130M168 48H340', null, '#a43c46', 4) + P('M30 29H170', null, '#fff', 7) + P('M30 29H170', null, '#e8590c', 3) + T(54, 25, 'IV', 'sm ha');
    if (k === 'squeeze') {
      cells.forEach(function (q) { s += cell(q[0], q[1], 14, '#d9dfe8', '#7a8797', '#7a8797'); });
      s += P('M0 68C90 76 230 60 340 70', null, '#b9434c', 5) + P('M0 114C100 120 240 110 340 118', null, '#b9434c', 5);
      [[90, 70], [210, 66], [120, 117], [250, 115]].forEach(function (q) { s += '<g class="bw-up">' + P('M' + q[0] + ' ' + (q[1] - 17) + 'v11m-5 -5l5 6 5 -6M' + q[0] + ' ' + (q[1] + 17) + 'v-11m-5 5l5 -6 5 6', null, '#0b2545', 3) + '</g>'; });
      s += T(332, 34, 'small vessels clamp shut', 'ha', 'end');
    } else if (k === 'water') {
      cells.forEach(function (q, n) { s += n % 2 ? P(blob(q[0], q[1], 15, 11, n + 2, 0.3), '#f6d9a8', '#b07c2c', 2.2) + C(q[0], q[1], 4, '#a05a78') : cell(q[0], q[1], 14, '#ffe3ba', '#b07c2c'); });
      [[118, 66], [148, 62], [178, 68], [206, 64], [140, 112], [200, 118], [250, 62]].forEach(function (q) { s += '<rect x="' + (q[0] - 5) + '" y="' + (q[1] - 5) + '" width="10" height="10" rx="2" fill="#fff" stroke="#6741d9" stroke-width="2"/>'; });
      s += '<g class="bw-bub">' + [[72, 78], [128, 92], [234, 82], [178, 96]].map(function (q) { return P('M' + q[0] + ' ' + q[1] + 'c-5 7 -7 9 -7 12a7 7 0 0 0 14 0c0 -3 -2 -5 -7 -12z', '#3d9be0', '#1864ab', 1.5); }).join('') + '</g>' + T(332, 34, 'water leaves the cells', 'ha', 'end');
    } else if (k === 'burn') {
      cells.forEach(function (q, n) { var hit = q[0] > 90 && q[0] < 270; s += hit ? P(blob(q[0], q[1], 17, 13, n + 5, 0.3), '#8b5a4a', '#4b241a', 2.2) + P('M' + (q[0] - 6) + ' ' + (q[1] - 5) + 'l12 10M' + (q[0] + 6) + ' ' + (q[1] - 5) + 'l-12 10', null, '#fff', 2.4) : cell(q[0], q[1], 14, '#ffd8cc', '#b0705a'); });
      s += '<g class="bw-bub">' + P('M150 78c-10 -8 -6 -18 0 -28c4 8 14 12 10 22c4 -2 5 -6 5 -9c8 10 2 20 -8 22c-3 0 -5 -3 -7 -7z', '#f08c00', '#c92a2a', 2) + '</g>' + T(332, 34, 'acid or base burns', 'ha', 'end');
    } else {
      cells.forEach(function (q, n) { s += cell(q[0], q[1], 16, n === 2 || n === 7 || n === 3 ? '#f3b5c0' : '#ffe0e6', '#a8485a', n === 2 || n === 7 || n === 3 ? '#c92a2a' : '#a05a78'); });
      s += P('M156 98Q150 112 134 122', null, '#c92a2a', 4) + P('M145 113L133 123L147 126', null, '#c92a2a', 4) + P('M172 90H186M180 84L188 91L180 98', null, '#c92a2a', 4);
      s += P('M18 66q9 -9 18 0t18 0t18 0t18 0M18 66q9 9 18 0t18 0t18 0t18 0', null, '#6741d9', 3) + '<g class="bw-bub">' + C(36, 66, 5, '#c92a2a') + C(72, 66, 5, '#c92a2a') + '</g>' + T(332, 34, 'passed from cell to cell', 'ha', 'end');
    }
    return svg(340, 150, { squeeze: 'Leaked drug clamps small vessels shut and cells go gray', water: 'Strong solution pulls water out of cells', burn: 'Acid or base burns cells near the leak', dna: 'Drug sticks to cell DNA and passes to the next cell' }[k], s);
  };

  /* standing figure, front view: k = mottling score 0-5 */
  ART.figure = function (k, tn) {
    var n = +k, c = TONE[tn], id = uid('ig'), y0 = [0, 212, 200, 160, 124, 92][n], b = blur(1.2);
    var leg = 'M46 118C44 160 50 190 52 212C52 240 54 268 56 300L34 310Q30 318 40 319H70C76 312 74 262 76 214C78 190 80 160 80 136C80 160 82 190 84 214C86 262 84 312 90 319H120Q130 318 126 310L104 300C106 268 108 240 108 212C110 190 116 160 114 118Z';
    var body = 'M56 50H104C122 52 124 66 120 86L114 128H46L40 86C36 66 38 52 56 50Z', s = '<defs>' + b.d + net(id, c.net, 0.5) + '<clipPath id="' + id + 'c"><path d="' + leg + '"/>' + (n === 5 ? '<path d="' + body + '"/>' : '') + '</clipPath></defs>';
    s += P('M44 60C26 90 26 120 20 146', null, c.s, 18) + P('M116 60C134 90 134 120 140 146', null, c.s, 18) + P(leg, c.b, c.s, 2.5) + P(body, c.b, c.s, 2.5) + P('M44 60C26 90 26 120 20 146', null, c.b, 14) + P('M116 60C134 90 134 120 140 146', null, c.b, 14) + P('M47 114H113V126H47Z', c.b);
    s += P('M80 42V54', null, c.b, 16) + C(80, 24, 20, c.b, 'stroke="' + c.s + '" stroke-width="2.5"');
    // core keeps its blood: brain, heart, gut
    s += '<g>' + P('M66 22C66 8 94 8 94 22C94 30 86 31 80 31S66 30 66 22Z', '#e8505a', '#fff', 2) + P('M80 88C64 78 66 62 74 62C78 62 80 67 80 67C80 67 82 62 87 62C95 63 95 79 80 88Z', '#e8505a', '#fff', 2) + '</g>' + P('M80 88V122M80 122L64 134M80 122L96 134', null, '#e8505a', 5);
    var w = [4.5, 3.4, 2.6, 1.8, 1.1, 0.5][n]; s += P('M64 134C62 180 64 240 64 296M96 134C98 180 96 240 96 296', null, '#e8505a', w, 'opacity=".9"');
    s += C(66, 212, 9, 'none', 'stroke="' + c.s + '" stroke-width="2"') + C(95, 212, 9, 'none', 'stroke="' + c.s + '" stroke-width="2"');
    if (n === 1) s += '<g ' + b.u + '>' + C(66, 212, 8, 'url(#' + id + ')') + C(95, 212, 8, 'url(#' + id + ')') + C(66, 212, 7, c.net, 'opacity=".5"') + C(95, 212, 7, c.net, 'opacity=".5"') + '</g>';
    if (n > 1) s += '<g clip-path="url(#' + id + 'c)" ' + b.u + '><rect x="26" y="' + y0 + '" width="110" height="' + (n > 3 ? 230 - y0 + 40 : 236 - y0) + '" fill="url(#' + id + ')"/><rect x="26" y="' + y0 + '" width="110" height="' + (236 - y0) + '" fill="' + c.net + '" opacity=".22"/></g>';
    if (n > 2) s += '<g fill="' + c.dusk + '" opacity="' + (0.5 + n * 0.09) + '">' + E(40, 314, 9, 5, c.dusk) + E(120, 314, 9, 5, c.dusk) + E(19, 150, 7, 8, c.dusk) + E(141, 150, 7, 8, c.dusk) + '</g>';
    // score marks beside the leg
    [[1, 216], [2, 200], [3, 160], [4, 124], [5, 100]].forEach(function (q) { var on = q[0] <= n; s += P('M146 ' + q[1] + 'H158', null, on ? '#c92a2a' : '#b9c4d0', 3) + '<text x="164" y="' + (q[1] + 5) + '" class="bw-t" style="fill:' + (on ? '#c92a2a' : '#76869a') + '">' + q[0] + '</text>'; });
    return svg(178, 324, 'Person with mottling score ' + n + ', ' + c.n, s);
  };

  /* skin that lost its blood: name it */
  function foot(x, y, m, c, toe, skin) {
    var t = '', i; for (i = 0; i < 5; i++) { var q = [[-26, 34, 9], [-11, 40, 6.5], [1, 40, 6], [12, 36, 5.5], [22, 30, 5]][i]; t += E(q[0], q[1], q[2], q[2] * 1.35, toe || skin || c.b, 'stroke="' + c.s + '" stroke-width="2"') + E(q[0], q[1] + q[2] * 0.6, q[2] * 0.5, q[2] * 0.45, toe ? '#cfc6dd' : '#fff', 'opacity=".6"'); }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (m ? -1 : 1) + ' 1)">' + P('M-24 -80C-22 -50 -36 -20 -36 6C-36 28 -20 34 -4 34C14 34 28 26 28 6C28 -18 14 -44 14 -80', skin || c.b, c.s, 2.5) + t + '</g>';
  }
  function patch(c, s) { return '<rect width="340" height="150" rx="12" fill="' + c.b + '"/>' + P('M0 30q70 -12 150 0M190 20q70 10 150 0M0 128q80 10 140 2M210 134q60 -8 130 2', null, c.s, 1.5, 'opacity=".4"') + s; }
  function star(x, y, r, seed, f, st) { var d = '', n = 9, i; for (i = 0; i < n * 2; i++) { var a = i / (n * 2) * 6.283, k = i % 2 ? 0.58 : 0.72 + 0.4 * rnd(seed + i); d += (i ? 'L' : 'M') + (x + Math.cos(a) * r * k).toFixed(1) + ' ' + (y + Math.sin(a) * r * 0.62 * k).toFixed(1); } return P(d + 'Z', f, st, 6); }
  ART.name = function (k, tn) {
    var c = TONE[tn], s = '', b = blur(2), id = uid('ig'), i, tx = '', D = '<defs>' + b.d + net(id, c.net) + '</defs>';
    if (k === 'mottle') {
      var l = 'M0 20C60 16 120 26 160 30C200 24 260 34 340 44V118C260 126 210 128 170 132C120 126 60 134 0 136Z';
      s = '<rect width="340" height="150" rx="12" fill="#eef4f9"/><clipPath id="' + id + 'c"><path d="' + l + '"/></clipPath>' + P(l, c.b, c.s, 2.5) + '<g clip-path="url(#' + id + 'c)"><g ' + b.u + '><ellipse cx="160" cy="80" rx="104" ry="70" fill="url(#' + id + ')"/><ellipse cx="164" cy="80" rx="60" ry="46" fill="' + c.net + '" opacity=".28"/></g></g>' + P('M140 58Q168 44 190 66Q196 92 170 104Q142 104 138 82', null, c.s, 2.5); tx = 'lace pattern over the knee';
    } else if (k === 'toes') { s = '<rect width="340" height="150" rx="12" fill="#eef4f9"/>' + foot(110, 74, 0, c, c.pur) + foot(230, 74, 1, c, c.pur) + '<g opacity=".6" ' + b.u + '>' + E(108, 100, 24, 8, c.dusk) + E(232, 100, 24, 8, c.dusk) + '</g>'; tx = 'both sides, tips first'; }
    else if (k === 'limb') { s = '<rect width="340" height="150" rx="12" fill="#eef4f9"/>' + foot(110, 86, 0, c) + foot(230, 86, 1, c, null, c.pale) + '<g opacity=".45" ' + b.u + '>' + E(232, 72, 18, 24, c.dusk) + '</g>' + P('M112 62q5 -8 10 0t10 0', null, '#1f7a33', 3.5) + P('M206 52l16 16M222 52l-16 16', null, '#c92a2a', 4.5); tx = ''; s += T(52, 66, 'pulse') + T(286, 58, 'no pulse', 'ha r') + T(286, 76, 'cold, pale', 'ha r'); }
    else if (k === 'purp') {
      s = patch(c, '<g ' + b.u + '>' + star(110, 72, 66, 3, c.red) + star(226, 66, 54, 8, c.red) + star(286, 112, 28, 5, c.red) + '</g>' + star(110, 72, 54, 3, c.pur, c.pur) + star(226, 66, 43, 8, c.pur, c.pur) + star(286, 112, 19, 5, c.pur, c.pur) + P(blob(108, 72, 25, 13, 4, 0.25), '#150b10') + P(blob(226, 66, 18, 10, 6, 0.25), '#150b10') + P('M52 78L28 90M160 60L182 48M262 78L276 92M80 44L70 26', null, c.pur, 6)); tx = 'branching purple, black center';
    } else if (k === 'calci') {
      s = patch(c, '<g ' + b.u + '>' + E(168, 76, 112, 52, c.pur, 'opacity=".45"') + '</g>' + star(168, 76, 88, 12, c.pur, c.pur) + P(blob(170, 76, 50, 27, 9, 0.24), '#150b10', '#f0cf77', 3.5) + P('M88 62L52 44M92 92L60 116M246 64L286 40M246 92L284 112', null, c.pur, 6)); tx = 'fatty skin, hard, agony';
    } else if (k === 'sjs') {
      for (i = 0; i < 9; i++) { var x = [30, 74, 46, 100, 22, 70, 128, 300, 316][i], y = [32, 22, 68, 56, 104, 98, 24, 30, 118][i]; s += C(x, y, 13, c.red, 'opacity=".55"') + C(x, y, 6, c.pur); }
      s += P('M140 48C190 24 262 28 292 60C306 92 280 124 226 126C176 128 132 104 140 48Z', '#e4636a') + P('M140 48C190 24 262 28 292 60', null, '#f7b6b4', 5) + P('M140 48C132 104 176 128 226 126C196 112 170 98 158 70C152 58 148 52 140 48Z', c.b, c.s, 2.5) + P('M150 66C158 86 176 104 200 116', null, c.s, 2) + E(262, 116, 22, 12, '#f6e2b4', 'stroke="#a8863c" stroke-width="2"');
      s = patch(c, s); tx = 'spots, then skin slides off';
    }
    return svg(340, 150, 'Skin sketch, ' + c.n + ': ' + ({ limb: 'one pale foot with no pulse' }[k] || tx), D + s + (tx ? T(170, 144, tx) : ''));
  };

  /* small wound pictures for the "what is it?" game and the side-by-side card */
  ART.spot = function (k, tn) {
    var c = TONE[tn], b = blur(3), s = '<defs>' + b.d + '</defs>', tx = '';
    function but(f, k, o) { return P(blob(134, 60, 42 * k, 29 * k, 5, 0.16), f, null, 0, o) + P(blob(207, 58, 45 * k, 27 * k, 9, 0.18), f, null, 0, o) + P(blob(170, 74, 22 * k, 19 * k, 3), f, null, 0, o); }
    var hips = function (i) { return '<rect width="340" height="150" rx="12" fill="#eef4f9"/>' + P('M60 0C54 40 20 62 22 104C24 130 40 146 52 150H288C300 146 316 130 318 104C320 62 286 40 280 0Z', c.b, c.s, 2.5) + P('M170 74V150', null, c.s, 3) + i; };
    if (k === 'heel') { s += '<rect width="340" height="150" rx="12" fill="#eef4f9"/>' + P('M0 34C70 28 150 30 200 40C224 46 236 34 262 22C284 14 300 22 292 40C284 72 268 104 236 108C160 116 70 108 0 106Z', c.b, c.s, 2.5); s += '<g ' + b.u + '>' + P(blob(216, 92, 32, 17, 8, 0.2), c.pur) + '</g>' + P('M0 122H340', null, '#9fb0c2', 7); tx = 'heel on the mattress'; }
    else if (k === 'fold') { s += hips('<g ' + b.u + '>' + E(142, 104, 32, 38, c.red, 'opacity=".75"') + E(198, 104, 32, 38, c.red, 'opacity=".75"') + '</g>' + [[128, 86], [150, 110], [136, 122], [196, 88], [212, 112], [190, 122]].map(function (q) { return E(q[0], q[1], 6, 4.5, '#ef8d8d', 'stroke="#c4555c"'); }).join('') + '<g class="bw-bub">' + [[156, 92], [184, 104], [160, 132], [180, 128]].map(function (q) { return P('M' + q[0] + ' ' + q[1] + 'c-3 4 -4 6 -4 8a4 4 0 0 0 8 0c0 -2 -1 -4 -4 -8z', '#3d9be0'); }).join('') + '</g>'); tx = 'wet, both sides, blurry edge'; }
    else if (k === 'ear') { s += '<rect width="340" height="150" rx="12" fill="' + c.b + '"/>' + P('M150 24C190 8 226 36 214 74C208 96 192 100 190 120C186 142 160 142 154 122C148 100 134 44 150 24Z', c.b, c.s, 3) + P('M164 38C188 30 202 50 194 72C188 86 178 86 176 102', null, c.s, 3) + P('M0 60C60 48 110 26 148 14C176 4 212 6 224 34C232 58 224 84 214 100', null, '#9fd3f5', 8, 'opacity=".95"') + '<g ' + b.u + '>' + E(158, 18, 21, 9, c.red) + '</g>' + P(blob(158, 19, 13, 6, 4), '#e8777a', '#b5434b', 2); tx = 'under the oxygen tube'; }
    else if (k === 'lip') { s += '<rect width="340" height="150" rx="12" fill="' + c.b + '"/>' + P('M70 74C100 44 142 48 170 60C198 48 240 44 270 74C240 116 206 124 170 124C134 124 100 116 70 74Z', '#c46a6e', c.s, 2.5) + P('M92 76C130 72 210 72 248 76C220 98 200 102 170 102C140 102 120 98 92 76Z', '#4b1f26') + P('M214 150V84C214 62 226 40 250 0', null, '#7fb4dd', 17, 'opacity=".95"') + P('M214 150V84C214 62 226 40 250 0', null, '#d7ecfa', 9) + P(blob(200, 112, 15, 8, 5), '#f7e3b0', '#8e2a33', 2.5); tx = 'lip under the breathing tube'; }
    else if (k === 'sac') { s += hips(P(blob(170, 58, 40, 27, 4), c.s) + P(blob(170, 58, 33, 21, 4), '#b8323c') + [[156, 54], [170, 62], [184, 54], [168, 48], [180, 66]].map(function (q) { return E(q[0], q[1], 7, 5.5, '#f3cf6b', 'stroke="#d9a93c"'); }).join('')); tx = 'one round hole over the tailbone'; }
    else if (k === 'sacdt') { s += hips('<g ' + b.u + '>' + P(blob(170, 58, 38, 24, 4), c.pur) + '</g>'); tx = 'one spot, over bone'; }
    else if (k === 'fly') { s += hips('<g ' + b.u + '>' + but(c.pur, 1) + but('#1c0d18', 0.5) + '</g>'); tx = 'wide, sudden, odd shape'; }
    else if (k === 'many') { return ART.name('toes', tn).replace('</svg>', '<g opacity=".8">' + P(blob(108, 26, 19, 12, 3, 0.25), c.pur) + P(blob(232, 30, 21, 11, 7, 0.25), c.pur) + '</g></svg>'); }
    return svg(340, 150, 'Skin sketch, ' + c.n + ': ' + tx, s + T(170, 144, tx));
  };

  /* ------------------------------------------------------------ igpick */
  function Pick(host, data) {
    var D = data.igpick, cur = D.start || D.items[0].id, tn = D.tone || 'light';
    host.classList.add('bw', 'rn', 'ig');
    host.innerHTML = '<div class="card bw-sv rn-pk ig-pk' + (D.art ? ' has' : '') + '"><div class="rn-top"><div class="rn-bt' + (D.items.length === 5 ? ' five' : '') + '" style="--n:' + D.cols + '" role="group" aria-label="' + esc(D.name) + '">' + D.items.map(function (o) { return '<button type="button" data-id="' + o.id + '">' + (o.icon ? icon(o.icon) : '') + '<span><b>' + esc(o.label) + '</b></span></button>'; }).join('') + '</div>' +
      (D.art ? '<figure class="ig-art"></figure>' : '') + (D.tones ? toneBar(tn) : '') + '</div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var o = D.items.filter(function (q) { return q.id === cur; })[0];
      $('.ig-pk', host).setAttribute('style', sevVars(o.sev)); pressed($$('.rn-bt button', host), function (b) { return b.dataset.id === cur; });
      if (D.art) $('.ig-art', host).innerHTML = ART[D.art](o.k || o.id, tn);
      $('.bw-rows', host).innerHTML = o.rows.map(row).join('');
    }
    $$('.rn-bt button', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; paint(); }); });
    onTone(host, function (t) { tn = t; paint(); }); paint();
  }

  /* ------------------------------------------------------------ igslide */
  function Slide(host, data) {
    var D = data.igslide, id = uid('igs'), i = D.start || 0, tn = D.tone || 'light';
    host.classList.add('bw', 'ig');
    host.innerHTML = '<div class="card bw-sv ig-sl' + (D.side ? ' side' : '') + '"><div class="bw-sl"><label for="' + id + '">' + esc(D.label) + '</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="' + (D.stops.length - 1) + '" step="1" value="' + i + '"></div>' +
      '<div class="ig-ends" aria-hidden="true"><span>' + esc(D.ends[0]) + '</span><span>' + esc(D.ends[1]) + '</span></div><div class="ig-two"><div><figure class="ig-art"></figure></div><div class="ig-r">' + (D.gauges ? '<div class="ig-gs">' + D.gauges.map(function (g) { return '<div data-k="' + g.k + '"><span>' + esc(g.label) + '</span><b></b>' + (g.max ? '<i aria-hidden="true"><u></u></i>' : '') + '</div>'; }).join('') + '</div>' : '') + (D.tones ? toneBar(tn) : '') + '</div></div><div class="ig-say" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var q = D.stops[i]; $('.ig-sl', host).setAttribute('style', sevVars(q.sev));
      $('output', host).textContent = q.label; $('#' + id, host).setAttribute('aria-valuetext', q.label);
      $('.ig-art', host).innerHTML = ART[D.art](q.k == null ? String(i) : q.k, tn);
      (D.gauges || []).forEach(function (g) { var n = $('[data-k="' + g.k + '"]', host), v = q.v[g.k]; $('b', n).textContent = g.max ? '' : v + (g.unit ? ' ' + g.unit : ''); if (g.max) $('u', n).style.cssText = 'width:' + v / g.max * 100 + '%;background:' + (v / g.max > 0.65 ? '#2f9e44' : v / g.max > 0.35 ? '#f08c00' : '#c92a2a'); });
      $('.ig-say', host).innerHTML = '<p class="bw-say">' + q.text + '</p>' + (q.do ? '<div class="bw-row do">' + icon('bolt') + '<p>' + q.do + '</p></div>' : '');
    }
    $('#' + id, host).addEventListener('input', function () { i = +this.value; paint(); });
    onTone(host, function (t) { tn = t; paint(); }); paint();
  }

  /* ------------------------------------------------------------ igpress: bone, muscle, fat and skin on the mattress */
  function load(d) { return { press: clamp(0.3 + d / 90 * 0.6, 0, 1), shear: clamp((d - 8) / 52, 0, 1) }; }
  function bed(d) {
    var a = d * Math.PI / 180, x = 176, y = 74, L = 116, hx = x - Math.cos(a) * L, hy = y - Math.sin(a) * L * 0.5, s = '';
    s += P('M' + x + ' ' + (y + 13) + 'H322', null, '#8fa3b8', 13) + P('M' + x + ' ' + (y + 13) + 'L' + hx.toFixed(1) + ' ' + (hy + 13).toFixed(1), null, '#8fa3b8', 13);
    s += P('M' + (x + 4) + ' ' + y + 'C216 ' + (y - 6) + ' 250 ' + y + ' 308 ' + y + 'V' + (y - 12), null, '#c4906c', 13) + P('M' + (x + 4) + ' ' + y + 'L' + (hx + 26 * Math.cos(a)).toFixed(1) + ' ' + (hy + 16 * Math.sin(a)).toFixed(1), null, '#4c84b8', 18) + C((hx + 6 * Math.cos(a)).toFixed(1), (hy - 1).toFixed(1), 13, '#f3d2b6', 'stroke="#c4906c" stroke-width="2.5"');
    s += C(x + 2, y + 1, 12, 'none', 'stroke="#c92a2a" stroke-width="3.5"');
    if (d > 32) s += '<g class="bw-bub">' + P('M' + (x - 40 * Math.cos(a) - 14) + ' ' + (y - 40 * Math.sin(a) * 0.5 - 20) + 'l26 ' + (15 * Math.sin(a) + 6).toFixed(1) + 'm-11 -1l11 2 -3 -10', null, '#c92a2a', 4) + '</g>' + T(x + 74, 34, 'sliding down', 'ha r');
    return s;
  }
  function squeeze(d, wet, low) {
    var L = load(d), sq = L.press * 15, k = L.shear * 34, s = '', i, id = uid('igp'), bad = clamp(L.press * 0.45 + L.shear * 0.4 + (low ? 0.28 : 0), 0, 1), y0 = 104, b = blur(6);
    var ves = low ? '#b9a3b4' : bad > 0.62 ? '#8a5a86' : '#e0303c', w = clamp(6.5 - bad * 5, 1.4, 6);
    s += '<defs>' + b.d + '<clipPath id="' + id + '"><rect y="' + y0 + '" width="340" height="134" rx="10"/></clipPath></defs><g clip-path="url(#' + id + ')">';
    s += '<rect y="' + y0 + '" width="340" height="90" fill="#c8545a"/>' + '<rect y="' + (y0 + 66) + '" width="340" height="24" fill="#f7dd8f"/><rect y="' + (y0 + 90) + '" width="340" height="14" fill="' + (wet ? '#e9b9a8' : '#f3d2b6') + '"/><rect y="' + (y0 + 104) + '" width="340" height="30" fill="#c9d6e3"/>';
    s += P('M70 ' + y0 + 'C90 ' + (y0 + 44 + sq) + ' 130 ' + (y0 + 52 + sq) + ' 170 ' + (y0 + 52 + sq) + 'S250 ' + (y0 + 44 + sq) + ' 270 ' + y0 + 'Z', '#fbf3df', '#cbb78c', 2.5);
    if (bad > 0.4) s += E(170, y0 + 62, 40 + bad * 42, 12 + bad * 14, '#4a1240', 'opacity="' + (bad * 0.85).toFixed(2) + '" ' + b.u);
    for (i = 0; i < 7; i++) { var x = 40 + i * 43; s += P('M' + (x + k).toFixed(1) + ' ' + (y0 + (i > 1 && i < 5 ? 56 + sq : 40)) + 'C' + (x + k * 0.9).toFixed(1) + ' ' + (y0 + 76) + ' ' + (x + 4) + ' ' + (y0 + 78) + ' ' + x + ' ' + (y0 + 96), null, ves, w); }
    if (wet) s += '<g class="bw-bub">' + [58, 122, 186, 226, 288].map(function (x) { return P('M' + x + ' ' + (y0 + 93) + 'c-4 5 -5 7 -5 9a5 5 0 0 0 10 0c0 -2 -1 -4 -5 -9z', '#3d9be0'); }).join('') + '</g>';
    s += '</g>' + T(170, y0 + 30, 'Bone', '') + T(6, y0 + 24, 'Muscle', 'w', 'start') + T(6, y0 + 83, 'Fat', '', 'start') + T(6, y0 + 125, 'Mattress', '', 'start');
    s += P('M170 ' + (y0 + 36) + 'v' + (6 + L.press * 10).toFixed(0) + 'm-6 -6l6 7 6 -7', null, '#0b2545', 2 + L.press * 3.5) + (L.shear > 0.15 ? P('M272 ' + (y0 + 26) + 'h' + (18 + L.shear * 32).toFixed(0) + 'm-8 -6l9 6 -9 6', null, '#fff', 4) + T(332, y0 + 16, 'shear', 'w', 'end') : '');
    return s;
  }
  function Press(host, data) {
    var D = data.igpress, id = uid('igd'), d = D.start, wet = false, low = false;
    host.classList.add('bw', 'ig');
    host.innerHTML = '<div class="card bw-sv ig-pr"><div class="bw-sl"><label for="' + id + '">Head of the bed</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="70" step="5" value="' + d + '"></div><div class="ig-pg"><figure class="ig-art"></figure><div class="ig-pc"><div class="ig-tg" role="group" aria-label="Add a problem"><button type="button" data-k="wet">' + icon('droplets') + 'Wet skin</button><button type="button" data-k="low">' + icon('gauge') + 'Low blood flow</button></div>' +
      '<div class="ig-ms"><div><span>Pressure</span><i aria-hidden="true"><u></u></i></div><div><span>Shear (sliding)</span><i aria-hidden="true"><u></u></i></div></div></div></div><div class="ig-say" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var L = load(d), z = D.zones.filter(function (q) { return d <= q.max; })[0];
      $('.ig-pr', host).setAttribute('style', sevVars(low && z.sev === 'normal' ? 'moderate' : low ? 'critical' : z.sev)); $('output', host).textContent = d + '°'; $('#' + id, host).setAttribute('aria-valuetext', d + ' degrees');
      $('.ig-art', host).innerHTML = svg(340, 240, 'Head of bed at ' + d + ' degrees: tissue squeezed between bone and mattress' + (wet ? ', wet skin' : '') + (low ? ', low blood flow' : ''), bed(d) + squeeze(d, wet, low));
      [L.press, L.shear].forEach(function (v, n) { $$('.ig-ms u', host)[n].style.cssText = 'width:' + Math.round(v * 100) + '%;background:' + (v > 0.66 ? '#c92a2a' : v > 0.38 ? '#f08c00' : '#2f9e44'); });
      pressed($$('.ig-tg button', host), function (b) { return b.dataset.k === 'wet' ? wet : low; });
      $('.ig-say', host).innerHTML = '<p class="bw-say">' + z.text + (wet && low ? ' ' + D.both : wet ? ' ' + D.wet : low ? ' ' + D.flow : '') + '</p>';
    }
    $('#' + id, host).addEventListener('input', function () { d = +this.value; paint(); });
    $$('.ig-tg button', host).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.k === 'wet') wet = !wet; else low = !low; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ igmatch */
  function Match(host, data) {
    var D = data.igmatch, sel, done;
    host.classList.add('bw', 'ig');
    function start() {
      sel = null; done = 0;
      host.innerHTML = '<div class="card ig-ma"><p class="ig-ask">' + D.ask + '</p><div class="ig-mg"><div role="group" aria-label="Drug that leaked">' + D.left.map(function (o) { return '<button type="button" class="l" data-id="' + o.id + '" aria-pressed="false"><b>' + esc(o.label) + '</b></button>'; }).join('') + '</div><div role="group" aria-label="Answer">' + shuffle(D.right).map(function (o) { return '<button type="button" class="r" data-id="' + o.id + '"><b>' + esc(o.label) + '</b></button>'; }).join('') + '</div></div><div class="ig-mf" aria-live="polite"></div></div>';
      var L = $$('.l', host), R = $$('.r', host), fb = $('.ig-mf', host);
      L.forEach(function (b) { b.addEventListener('click', function () { sel = b.dataset.id; pressed(L, function (x) { return x === b; }); fb.innerHTML = ''; }); });
      R.forEach(function (b) { b.addEventListener('click', function () {
        if (!sel) { fb.innerHTML = '<p class="bw-out">Tap a drug on the left first.</p>'; return; }
        if (b.dataset.id !== sel) { fb.innerHTML = '<p class="bw-out no"><b>Not this one.</b> ' + D.miss[sel] + '</p>'; return; }
        var l = L.filter(function (x) { return x.dataset.id === sel; })[0]; done++; [l, b].forEach(function (x) { x.disabled = true; x.classList.add('yes'); x.setAttribute('data-n', done); }); l.setAttribute('aria-pressed', 'false');
        fb.innerHTML = '<p class="bw-out ok">' + icon('check') + D.why[sel] + '</p>' + (done === D.left.length ? '<p class="ig-me">' + D.end + '</p><button type="button" class="btn btn-ghost bw-ag">' + icon('refresh') + 'Again</button>' : ''); sel = null;
        if (done === D.left.length) $('.bw-ag', host).addEventListener('click', start);
      }); });
    }
    start();
  }

  /* ------------------------------------------------------------ iggame */
  function Game(host, data) {
    var D = data.iggame, i, ok, first, order;
    host.classList.add('bw', 'rn', 'ig'); host.innerHTML = '<div class="card rn-gm ig-gm"></div>'; var box = $('.ig-gm', host);
    function start() { i = 0; ok = 0; order = shuffle(D.cases); q(); }
    function q() {
      var c = order[i]; first = true;
      box.innerHTML = '<div class="bw-tr" aria-hidden="true">' + order.map(function (x, n) { return '<i class="' + (n < i ? 'dn' : n === i ? 'on' : '') + '"></i>'; }).join('') + '</div><div class="ig-gg"><figure class="ig-art">' + ART[c.art](c.k, c.tone) + '</figure><div><h3 tabindex="-1">' + (i + 1) + '. ' + esc(c.who) + '</h3><p class="ig-cl">' + c.clue + '</p><div class="rn-ks" role="group" aria-label="Your answer">' + D.kinds.map(function (k) { return '<button type="button" data-k="' + k.id + '">' + icon(k.icon) + '<b>' + esc(k.label) + '</b></button>'; }).join('') + '</div><div class="bw-fb" aria-live="polite"></div></div></div>';
      $$('.rn-ks button', box).forEach(function (b) { b.addEventListener('click', function () { pick(b, c); }); });
    }
    function pick(b, c) {
      var fb = $('.bw-fb', box), last = i === order.length - 1;
      if (b.dataset.k !== c.a) { first = false; b.disabled = true; b.classList.add('no'); fb.innerHTML = '<div class="bw-out no"><p><b>Look again.</b> ' + c.no + '</p></div>'; return; }
      if (first) ok++;
      $$('.rn-ks button', box).forEach(function (x) { x.disabled = true; }); b.classList.add('yes');
      fb.innerHTML = '<div class="bw-out ok"><p>' + icon('check') + '<b>Yes.</b> ' + c.why + '</p><p><b>You do:</b> ' + c.act + '</p></div><button type="button" class="btn bw-nx">' + (last ? 'See the result' : 'Next patient') + icon('right') + '</button>';
      $('.bw-nx', box).addEventListener('click', function () { i++; if (last) fin(); else q(); $('h3', box).focus({ preventScroll: true }); });
    }
    function fin() { box.innerHTML = '<h3 tabindex="-1">' + ok + ' of ' + order.length + ' right on the first try</h3><p>' + D.end + '</p><button type="button" class="btn btn-ghost bw-ag">' + icon('refresh') + 'Play again</button>'; $('.bw-ag', box).addEventListener('click', function () { start(); $('h3', box).focus({ preventScroll: true }); }); }
    start();
  }

  /* ------------------------------------------------------------ igvs, igstrip, igalert, igdd */
  function Versus(host, data) {
    var D = data.igvs, tn = D.tone || 'light';
    host.classList.add('bw', 'ig');
    host.innerHTML = '<div class="card ig-vs"><p class="ig-ld">' + D.lead + '</p><div class="ig-vh"><div><b>' + esc(D.a.label) + '</b><figure class="ig-art"></figure></div><div><b>' + esc(D.b.label) + '</b><figure class="ig-art"></figure></div></div>' + (D.tones ? toneBar(tn) : '') + '<dl>' + D.rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd><dd>' + r[2] + '</dd></div>'; }).join('') + '</dl></div>' + fine(D.note);
    function paint() { $$('.ig-art', host).forEach(function (f, n) { var q = n ? D.b : D.a; f.innerHTML = ART[q.art](q.k, tn); }); }
    onTone(host, function (t) { tn = t; paint(); }); paint();
  }
  function mini(k) {
    var s = '<rect y="6" width="60" height="7" fill="#e8b48e"/><rect y="13" width="60" height="9" fill="#f2b3ab"/><rect y="22" width="60" height="11" fill="#f7dd8f"/><rect y="33" width="60" height="10" fill="#c8545a"/>' + P('M8 54Q30 36 52 54Z', '#fbf3df', '#cbb78c', 1.5), a = '#fff';
    if (k === 's1') s += '<rect x="14" y="6" width="32" height="7" fill="#d6242e"/>';
    if (k === 's2') s += P('M16 4C18 17 42 17 44 4Z', a, '#d6242e', 2);
    if (k === 's3') s += P('M14 4C10 30 20 31 30 31S50 30 46 4Z', a, '#b8323c', 2);
    if (k === 's4') s += P('M12 4C6 40 16 46 30 46S54 40 48 4Z', a, '#b8323c', 2);
    if (k === 'un') s += P('M12 6C8 34 18 36 30 36S52 34 48 6Z', '#d9bb70', '#a9483f', 2) + P('M12 5H48C46 17 14 17 12 5Z', '#2e2320');
    if (k === 'dt') s += E(30, 35, 20, 9, '#4a1240', 'opacity=".9"') + E(30, 18, 11, 11, '#4a1240', 'opacity=".7"');
    if (k === 'mu') s = '<rect width="60" height="54" rx="6" fill="#f6b9b5"/>' + P('M0 20Q15 12 30 20T60 20', null, '#d9807d', 2) + E(30, 34, 15, 8, '#f7e3b0', 'stroke="#8e2a33" stroke-width="2.5"') + P('M44 0V54', null, '#7fb4dd', 7);
    return '<svg viewBox="0 0 60 54" aria-hidden="true">' + s + '</svg>';
  }
  function Strip(host, data) {
    var D = data.igstrip, cur = D.start; host.classList.add('bw', 'ig');
    host.innerHTML = '<div class="card"><div class="ig-st" role="group" aria-label="Stages">' + D.items.map(function (o) { return '<button type="button" data-k="' + o.k + '">' + mini(o.k) + '<b>' + esc(o.label) + '</b></button>'; }).join('') + '</div><p class="bw-say" aria-live="polite" style="' + sevVars('info') + '"></p><p class="ig-ft">' + D.foot + '</p></div>';
    function paint() { pressed($$('.ig-st button', host), function (b) { return b.dataset.k === cur; }); $('.bw-say', host).innerHTML = D.items.filter(function (o) { return o.k === cur; })[0].text; }
    $$('.ig-st button', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.k; paint(); }); }); paint();
  }
  function Alert(host, data) {
    var D = data.igalert; host.classList.add('bw', 'ig');
    host.innerHTML = '<div class="card ig-al">' + (D.title ? '<h3>' + icon('warn') + esc(D.title) + '</h3>' : '') + '<ul>' + D.items.map(function (o) { return '<li>' + icon(o.icon) + '<p><b>' + esc(o.label) + ':</b> ' + o.text + ' <span>' + o.do + '</span></p></li>'; }).join('') + '</ul></div>';
  }
  function DoDont(host, data) {
    var D = data.igdd; host.classList.add('bw', 'ig');
    host.innerHTML = '<div class="card bw-dd ig-dd"><ul class="ok">' + D.do.map(function (t) { return '<li>' + icon('check') + '<span>' + t + '</span></li>'; }).join('') + '</ul><ul class="no">' + D.dont.map(function (t) { return '<li>' + icon('x') + '<span>' + t + '</span></li>'; }).join('') + '</ul></div>';
  }

  [['igpick', Pick], ['igslide', Slide], ['igpress', Press], ['igmatch', Match], ['iggame', Game], ['igvs', Versus], ['igstrip', Strip], ['igalert', Alert], ['igdd', DoDont]].forEach(function (q) { S.register(q[0], q[1], q[0]); });
  window.IntegUI = { load: load };
})();
