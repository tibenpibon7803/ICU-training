/*!
 * SpineUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/neurological/spinal-cord-injury.html and
 * modules/neurological/spinal-surgeries.html. Pure vanilla JS, no dependencies, offline, no sound. All drawings are original sketches.
 * Load after shock.js and assets/gi/bowel.js (shared bw- classes), before the page data file; css: bowel.css, renal.css, compart.css, then spine.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, <a>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)      row = [icon, key, text (html), 'do' | 'nv' ?]
 *   splevel  { start (index), lamps:[6 labels], levels:[12, in this order: C2 C4 C5 C6 C7 T1 T4 T6 T10 L1 L3 S1: {label, sev, lamp:'n|m|o' x6, text (html), rows:[row]}], note? (html) }
 *            slide the injury down the spine; the body below it turns gray (map in REG)
 *   spcord   { start, items:[{id:'central'|'brown'|'front'|'cauda', label, sev, rows:[row]}], note? }      slice of the cord + what the body loses
 *   spasia   { start, items:[5: {id:'A'..'E', cap, sev, rows:[row]}], note? }
 *   sproll   { steps:[{ask, who:'head'|'chest'|'hip'|'legs'|'back', tag, why (html), no (html)}], last:{ask, options:[{text, ok?, why (html)}]}, done (html), note? }
 *   spbreath { kg:[..], start:{kg, vc (mL), nif}, zones:{ok, mid, bad, nif} (html), rows:[row], note? }      VC in mL/kg; bad under 15, mid 15 to 20; NIF weaker than −20 = bad
 *   spduo    { a:{label, sub}, b:{label, sub}, rows:[{label, a (html), b (html)}], note? (html) }
 *   spad     { base:{sbp, dbp, hr}, start:{sbp, dbp, hr}, cut (mmHg, drug), cases:[{id:'tube'|'stool'|'skin', label, cue (html), find:{tube, stool, skin} (html)}],
 *              acts:[8: {id:'sit'|'loose'|'tube'|'drug'|'stool'|'skin'|'flat'|'pill', icon, text}], say:{...} (html), note? }      BP model in adBP()
 *   spsite   { items:[{id:'front'|'neck'|'low'|'big', label, sev, rows:[row]}], note? }                       side view: where is the cut?
 *   spclot   { start, max (h), zones:[{to (h), sev, label, text (html)}], note? }                              clot in the canal, hour by hour
 *   sproots  { start, items:[{id:'C5'..'S1'|'S24', move, feel, sev?}], note? (html), say (html) }              tap a root: which muscle, which skin
 *
 * PUBLIC: window.SpineUI = { perKg(vc, kg), adBP(data, done, case) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('SpineUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    spup: '<path d="M12 20V5M5 12l7-7 7 7"/>', spban: '<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>',
    sproll: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5"/><rect x="5" y="15" width="14" height="5" rx="2.5"/>',
    spcollar: '<circle cx="12" cy="7" r="4.5"/><path d="M6 13h12l2 7H4z"/>', spsit: '<path d="M4 21V9M4 17h16v4M8 16l3-9M11 7l3 9"/><circle cx="12" cy="4" r="2"/>',
    spshirt: '<path d="M8 3l-5 4 2 4 3-2v12h8V9l3 2 2-4-5-4a4 4 0 0 1-8 0z"/>', sptoilet: '<path d="M6 3h4v8h9a7 7 0 0 1-6 7v3H8v-4a8 8 0 0 1-2-6z"/>',
    spbag: '<path d="M7 3h10l1 13a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z"/><path d="M12 20v2M6.5 11h11"/>', sppill: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-40 12 12)"/><path d="M9.5 9l5 6"/>',
    spcough: '<circle cx="9" cy="10" r="6"/><path d="M17 8l4-2M17 11h5M17 14l4 2M7 21v-5"/>', spscan: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="4"/>',
    spdrain: '<path d="M4 3c0 8 5 6 5 11"/><rect x="6" y="14" width="13" height="7" rx="3"/><path d="M15 14v-3"/>', sptalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.5h8M8 12h5"/>',
    spswallow: '<path d="M7 3h10l-1.500 9h-7zM12 12v9M8 21h8"/>'
  });

  /* ------------------------------------------------------------ helpers */
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function P(d, fill, stroke, w, x) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + ' ' + (x || '') + '/>'; }
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="bw-t ' + (c || '') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function E(x, y, rx, ry, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function R(x, y, w, h, r, f, x2) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function tube(d, w, col, edge) { return P(d, null, edge, w + 4) + P(d, null, col, w); }
  function svg(w, h, lbl, s) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function fine(t) { return t ? '<p class="bw-fine">' + t + '</p>' : ''; }
  function row(r) { return '<div class="bw-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="bw-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function rows(a) { return a.map(row).join(''); }
  function slider(id, label, min, max, step, v) { return '<div class="bw-sl"><label for="' + id + '">' + esc(label) + '</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"></div>'; }
  function out(host, id, h, t) { $('output[for="' + id + '"]', host).innerHTML = h; $('#' + id, host).setAttribute('aria-valuetext', t); }
  function on(host, id, fn) { $('#' + id, host).addEventListener('input', function () { fn(+this.value); }); }
  function say(sev, h) { return '<p class="bw-say" style="' + sevVars(sev) + '">' + h + '</p>'; }
  function btns(items, cols, name) { return '<div class="sp-b" style="--n:' + cols + '" role="group" aria-label="' + esc(name) + '">' + items.map(function (q, i) { return '<button type="button" data-i="' + i + '">' + esc(q.label || q.id) + '</button>'; }).join('') + '</div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(+b.dataset.i, b); }); }); }
  function upTo(list, v) { for (var i = 0; i < list.length; i++) if (v <= list[i].to) return list[i]; return list[list.length - 1]; }
  function fb(ok, h) { return '<div class="bw-out ' + (ok ? 'ok' : 'no') + '"><p>' + h + '</p></div>'; }
  var SK = '#f0c9a4', ED = '#9c6d49', OFF = '#8b98a8', WK = '#ffb84d', NB = '#74a9f7', BONE = '#fdf3d6', BE = '#a99a6c', CORD = '#ffd43b';

  /* ------------------------------------------------------------ the body, seen from the front (patient's right = left side of the picture) */
  // f(part, side) -> fill color; parts: face neck shoulder upper fore hand chest belly pelvis saddle thigh shin foot
  function body(f, extra) {
    var s = '';
    [0, 1].forEach(function (k) {
      var X = function (x) { return k ? 160 - x : x; }, L = function (a, b, w, id) { return tube('M' + X(a[0]) + ' ' + a[1] + 'L' + X(b[0]) + ' ' + b[1], w, f(id, k), ED); };
      s += L([54, 281], [45, 284], 11, 'foot') + L([57, 226], [55, 270], 16, 'shin') + L([63, 178], [58, 222], 23, 'thigh') + C(X(21), 162, 8.5, f('hand', k), 'stroke="' + ED + '" stroke-width="2"') + L([29, 116], [23, 150], 13, 'fore') + L([39, 72], [30, 112], 16, 'upper');
    });
    s += tube('M80 42V56', 15, f('neck', 0), ED) + P('M47 146H113L115 170C104 178 92 176 80 184C68 176 56 178 45 170Z', f('pelvis', 0), ED, 2) + P('M46 112H114L113 147H47Z', f('belly', 0), ED, 2);
    s += P('M54 57H106C116 60 122 74 118 94L114 113H46L42 94C38 74 44 60 54 57Z', f('chest', 0), ED, 2) + C(47, 68, 10, f('shoulder', 0), 'stroke="' + ED + '" stroke-width="2"') + C(113, 68, 10, f('shoulder', 1), 'stroke="' + ED + '" stroke-width="2"');
    if (f('chest', 0) !== f('chest', 1)) s += P('M80 58H106C116 60 122 74 118 94L114 113H80Z', f('chest', 1), ED, 2) + P('M80 112H114L113 147H80Z', f('belly', 1), ED, 2) + P('M80 146H113L115 170C104 178 92 176 80 184Z', f('pelvis', 1), ED, 2) + C(113, 68, 10, f('shoulder', 1), 'stroke="' + ED + '" stroke-width="2"');
    s += P('M69 172Q80 170 91 172Q88 181 80 184Q72 181 69 172Z', f('saddle', 0), ED, 1.6);
    s += C(80, 25, 19, f('face', 0), 'stroke="' + ED + '" stroke-width="2"') + P('M61 21C64 2 96 2 99 21C90 12 70 12 61 21Z', '#4b382c') + C(73, 26, 2, '#26323f') + C(87, 26, 2, '#26323f') + P('M75 34Q80 37 85 34', null, '#8a4b3a', 2);
    return s + (extra || '');
  }

  /* ------------------------------------------------------------ 1) splevel */
  // for each body part: works a little from level a, works well from level b (index in the 12 levels)
  var REG = { face: [0, 0], neck: [0, 1], shoulder: [1, 2], upper: [2, 4], fore: [3, 5], hand: [4, 5], chest: [6, 8], belly: [8, 9], pelvis: [9, 10], thigh: [10, 11], shin: [10, 11], foot: [11, 11], saddle: [99, 99] };
  // vertebra number (0 = C1 ... 23 = L5, 24+ = sacrum) of each level
  var VN = [1, 3, 4, 5, 6, 7, 10, 12, 16, 19, 21, 24.6];
  function vPos(n) { return n < 7 ? 14 + n * 9.6 : n < 19 ? 82 + (n - 7) * 10.6 : n < 24 ? 211 + (n - 19) * 12 : 272 + (n - 24) * 10; }
  function vX(y) { return 262 + 10 * Math.sin((y - 10) / 42); }
  function spine(i) {
    var s = '', n, y, w, cut = vPos(VN[i]) + (i < 11 ? 4 : 0);
    for (n = 0; n < 24; n++) { y = vPos(n); w = n < 7 ? 25 : n < 19 ? 31 : 39; s += R(vX(y) - w / 2, y - 4, w, n < 19 ? 8.4 : 10, 3, BONE, 'stroke="' + BE + '" stroke-width="1.6"'); }
    s += P('M' + (vX(268) - 20) + ' 266H' + (vX(268) + 20) + 'L' + (vX(292) + 5) + ' 300H' + (vX(292) - 5) + 'Z', BONE, BE, 1.6);
    function line(a, b) { var d = ''; for (var k = a; k <= b; k += 4) d += (d ? 'L' : 'M') + vX(k).toFixed(1) + ' ' + k; return d || 'M0 0'; }
    var top = Math.min(cut, 218);
    s += P(line(6, top), null, CORD, 7) + (cut < 216 ? P(line(top + 5, 220), null, OFF, 7) : '');
    s += [-5, 0, 5].map(function (o) { return P('M' + vX(222).toFixed(1) + ' 222Q' + (vX(245) + o) + ' 245 ' + (vX(285) + o * 1.3) + ' 288', null, cut < 230 ? OFF : CORD, 2.4); }).join('') + (cut > 230 ? [-5, 0, 5].map(function (o) { return P('M' + (vX(cut) + o * 1.1) + ' ' + (cut + 4) + 'L' + (vX(285) + o * 1.3) + ' 289', null, OFF, 2.6); }).join('') : '');
    var bx = vX(cut);
    s += '<g class="sp-bl">' + P('M' + (bx - 27) + ' ' + cut + 'H' + (bx + 27), null, '#c92a2a', 5) + '</g>';
    s += [['C', 'neck', 8, 72], ['T', 'chest', 80, 203], ['L', 'low back', 208, 263], ['S', '', 269, 298]].map(function (g) { return P('M296 ' + g[2] + 'h5V' + g[3] + 'h-5', null, '#7b8794', 1.8) + T(314, (g[2] + g[3]) / 2 + 5, g[0], 'sp-big'); }).join('');
    s += T(bx - 31, Math.max(14, cut + 5), ['C2', 'C4', 'C5', 'C6', 'C7', 'T1', 'T4', 'T6', 'T10', 'L1', 'L3', 'S1'][i], 'r ha sp-big', 'end');
    return s;
  }
  function Level(host, data) {
    var D = data.splevel, i = D.start, a = uid('lv');
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card bw-sv bw-two sp-c"><div>' + slider(a, 'Last level that works', 0, D.levels.length - 1, 1, i) + '<figure class="sp-fig"></figure></div><div><div class="sp-lamps"></div><div class="sp-o" aria-live="polite"></div></div></div>' + fine(D.note);
    function paint() {
      var q = D.levels[i], di = { n: '#e03131', m: '#e8890c', o: '#2f9e44' }[q.lamp[0]];
      var ex = P('M52 66C44 80 44 96 48 104C58 108 70 106 74 100V70C68 60 58 58 52 66Z', '#fff', '#b98c86', 1.5, 'opacity=".55"') + P('M108 66C116 80 116 96 112 104C102 108 90 106 86 100V70C92 60 102 58 108 66Z', '#fff', '#b98c86', 1.5, 'opacity=".55"') + P('M46 112Q62 100 80 108Q98 100 114 112', null, di, 6, q.lamp[0] === 'n' ? 'class="sp-bl"' : '') + E(80, 160, 11, 8, q.lamp[5] === 'o' ? '#ffe066' : '#e9b93c', 'stroke="#8a6a00" stroke-width="1.6"');
      $('.sp-c', host).setAttribute('style', sevVars(q.sev)); out(host, a, esc(q.label), q.label);
      $('.sp-fig', host).innerHTML = svg(330, 304, 'Body and spine, injury at ' + q.label + ': the gray parts do not work', '<g transform="translate(8 6)">' + body(function (p) { var r = REG[p]; return i >= r[1] ? SK : i >= r[0] ? WK : OFF; }, ex) + '</g>' + '<g transform="translate(0 2)">' + spine(i) + '</g>');
      $('.sp-lamps', host).innerHTML = D.lamps.map(function (l, k) { var c = { n: 'no', m: 'mid', o: 'ok' }[q.lamp[k]]; return '<i class="' + c + '">' + icon(c === 'ok' ? 'check' : c === 'no' ? 'x' : 'warn') + esc(l) + '</i>'; }).join('');
      $('.sp-o', host).innerHTML = say(q.sev, q.text) + '<div class="bw-rows">' + rows(q.rows) + '</div>';
    }
    on(host, a, function (v) { i = v; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 2) spcord: slice of the cord */
  function slice(id) {
    var s = '', c = uid('sc'), O = 'M12 92C12 44 52 20 98 22C144 20 184 44 184 92C184 138 146 162 98 160C50 162 12 138 12 92Z', H = 'M88 82C74 72 66 52 56 40L44 48C52 62 60 78 62 94C62 112 50 122 56 134C68 142 84 130 88 106H108C112 130 128 142 140 134C146 122 134 112 134 94C136 78 144 62 152 48L140 40C130 52 122 72 108 82Z';
    if (id === 'cauda') {
      s += R(24, 4, 40, 172, 8, BONE, 'stroke="' + BE + '" stroke-width="2"') + [34, 68, 102, 136].map(function (y) { return R(22, y, 44, 9, 3, '#c3d7e8', 'stroke="#7c93ab" stroke-width="1.5"'); }).join('');
      s += P('M84 -4H128V46C122 60 114 66 106 70C98 66 90 60 84 46Z', '#ffe79a', '#a87d00', 2.5) + [-17, -10, -3, 4, 11, 18].map(function (o) { return P('M' + (106 + o * 0.7) + ' 54C' + (106 + o) + ' 90 ' + (106 + o) + ' 130 ' + (106 + o * 1.3) + ' 180', null, '#d9a400', 3); }).join('');
      s += '<g class="sp-bl">' + P('M66 102C84 94 116 98 128 110C118 124 84 124 66 116Z', '#c92a2a') + '</g>' + T(150, 26, 'cord ends', '', 'start') + T(150, 43, 'at L1–L2', '', 'start') + T(140, 112, 'disc, clot', 'r', 'start') + T(140, 150, 'nerve roots', '', 'start');
      return s;
    }
    s += '<clipPath id="' + c + '"><path d="' + O + '"/></clipPath>' + P(O, '#fff6da', '#a87d00', 2.5) + '<g clip-path="url(#' + c + ')">';
    s += P('M62 14H134L104 80H92Z', '#b7e4c1') + E(38, 90, 23, 20, '#ffc78f') + E(158, 90, 23, 20, '#ffc78f') + E(50, 144, 34, 19, '#b5d3ff') + E(146, 144, 34, 19, '#b5d3ff') + P(H, '#cbb7c9', '#7d6379', 1.5);
    var dmg = { central: E(98, 92, 46, 34, '#c92a2a', 'opacity=".62"'), brown: R(98, 10, 100, 160, 0, '#c92a2a', 'opacity=".62"'), front: P('M0 76H200V180H0Z', '#c92a2a', null, 0, 'opacity=".62"') }[id];
    s += '<g>' + dmg + '</g></g>' + P(O, null, '#a87d00', 2.5) + P('M98 24V76M98 116V158', null, '#a87d00', 1.5);
    return s + T(98, 14, 'BACK: touch, position', '') + T(98, 178, 'FRONT: pain, temperature', '') + T(33, 95, 'move', 'ha') + T(163, 95, 'move', 'ha');
  }
  var LOSS = {
    central: function (p) { return /upper|fore|hand|shoulder/.test(p) ? OFF : /thigh|shin|foot/.test(p) ? WK : SK; },
    brown: function (p, k) { return /face|neck/.test(p) ? SK : p === 'saddle' ? SK : k ? OFF : NB; }, // cord damage on the picture's right = the patient's left
    front: function (p) { return /face|neck|shoulder/.test(p) ? SK : OFF; },
    cauda: function (p) { return p === 'saddle' ? '#e03131' : /shin|foot/.test(p) ? OFF : p === 'thigh' ? WK : SK; }
  };
  function Cord(host, data) {
    var D = data.spcord, i = D.start || 0;
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card bw-sv bw-two sp-c"><div>' + btns(D.items, 4, 'Which cord syndrome?') + '<figure class="sp-fig"></figure><div class="sp-leg"></div></div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var q = D.items[i];
      $('.sp-c', host).setAttribute('style', sevVars(q.sev)); pressed($$('.sp-b button', host), function (b) { return +b.dataset.i === i; });
      $('.sp-fig', host).innerHTML = svg(350, 192, q.label + ': damaged part of the cord in red, and the parts of the body that lose strength or feeling', '<g transform="translate(2 4)">' + slice(q.id) + '</g><g transform="translate(234 2) scale(.64)">' + body(LOSS[q.id]) + '</g>');
      $('.sp-leg', host).innerHTML = [['#c92a2a', 'damaged'], [OFF, 'can’t move'], [WK, 'weak']].concat(q.id === 'brown' ? [[NB, 'no pain, no temperature']] : []).filter(function (l) { return !((q.id === 'brown' || q.id === 'front') && l[1] === 'weak'); }).map(function (l) { return '<span style="--c:' + l[0] + '">' + l[1] + '</span>'; }).join('');
      $('.bw-rows', host).innerHTML = rows(q.rows);
    }
    each(host, '.sp-b button', function (n) { i = n; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 3) spasia */
  function Asia(host, data) {
    var D = data.spasia, i = D.start || 0, col = { A: OFF, B: NB, C: WK, D: '#9bd8a6', E: SK };
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card bw-sv sp-c"><div class="sp-as" role="group" aria-label="Grade">' + D.items.map(function (q, n) {
      return '<button type="button" data-i="' + n + '"><b>' + q.id + '</b><svg viewBox="8 0 144 296" aria-hidden="true">' + body(function (p) { return /face|neck|shoulder|upper/.test(p) ? SK : col[q.id]; }) + '</svg><small>' + esc(q.cap) + '</small></button>'; }).join('') + '</div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function paint() { var q = D.items[i]; $('.sp-c', host).setAttribute('style', sevVars(q.sev)); pressed($$('.sp-as button', host), function (b) { return +b.dataset.i === i; }); $('.bw-rows', host).innerHTML = rows(q.rows); }
    each(host, '.sp-as button', function (n) { i = n; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 4) sproll: log roll from above */
  var STAFF = { head: [26, 92], chest: [116, 156], hip: [190, 156], legs: [268, 156], back: [160, 26] };
  function bed(done, steps, end) {
    var s = R(0, 0, 350, 186, 12, '#eef3f8') + R(50, 50, 290, 82, 10, '#fff', 'stroke="#9fb1c4" stroke-width="2.5"') + R(58, 62, 38, 58, 8, '#e3ecf5');
    if (end) s += P('M112 78C150 72 200 74 226 80L318 84V100L226 102C190 108 150 108 112 102Z', '#bcd9f2', '#6f9cc4', 2) + P('M130 84H222', null, '#f0c9a4', 6) + P('M150 122V108M144 114l6-6 6 6M210 122V108M204 114l6-6 6 6', null, '#1f7a33', 0.1);
    else s += P('M110 70C150 64 200 66 224 72L320 74V88L236 90L320 94V108L224 110C200 116 150 118 110 112Z', '#bcd9f2', '#6f9cc4', 2) + tube('M126 66L206 62', 9, SK, ED) + tube('M126 116L206 120', 9, SK, ED);
    s += E(end ? 84 : 82, 91, 19, 17, SK, 'stroke="' + ED + '" stroke-width="2"') + P('M68 80C60 88 60 96 68 103C64 96 64 88 68 80Z', '#4b382c', '#4b382c', 4) + R(98, 76, 13, 30, 4, '#fff', 'stroke="#1864ab" stroke-width="2.5"');
    s += T(250, 24, done.back || end ? '' : 'far side', 'sm') + T(338, 178, '', 'sm');
    Object.keys(STAFF).forEach(function (k) {
      var p = STAFF[k], ok = done[k];
      s += '<g class="sp-st" data-who="' + k + '">' + C(p[0], p[1], 24, ok ? '#1f7a33' : '#3b3a8f', 'stroke="#fff" stroke-width="3"') + C(p[0], p[1] - 5, 6.5, '#fff') + P('M' + (p[0] - 11) + ' ' + (p[1] + 13) + 'q0 -12 11 -12t11 12z', '#fff') + '</g>';
      if (ok) s += k === 'head' ? T(4, 134, ok, 'ha', 'start') : k === 'back' ? T(192, 31, ok, 'ha', 'start') : '';
    });
    return svg(350, 186, 'Bed from above: patient with a collar, one nurse at the head, three on one side, one on the far side', s);
  }
  function Roll(host, data) {
    var D = data.sproll, n, done, miss, bad;
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card"><p class="sp-q" aria-live="polite"></p><figure class="sp-fig"></figure><div class="sp-op"></div><div class="sp-fb" aria-live="polite"></div><button type="button" class="btn btn-ghost sp-rs" hidden>' + icon('refresh') + 'Start over</button></div>' + fine(D.note);
    function start() { n = 0; done = {}; miss = 0; bad = []; $('.sp-fb', host).innerHTML = ''; paint(); }
    function paint() {
      var last = n === D.steps.length, end = n > D.steps.length;
      $('.sp-q', host).innerHTML = end ? 'Rolled in one piece.' : (n + 1) + ' of ' + (D.steps.length + 1) + ': ' + esc(last ? D.last.ask : D.steps[n].ask);
      $('.sp-fig', host).innerHTML = bed(done, D.steps, last || end);
      if (!last && !end) $$('[data-who]', host).forEach(function (g) { g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', { head: 'Nurse at the head', chest: 'Nurse at the chest', hip: 'Nurse at the hips', legs: 'Nurse at the legs', back: 'Nurse on the far side' }[g.dataset.who]); g.addEventListener('click', function () { tap(g.dataset.who); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g.dataset.who); } }); });
      $('.sp-op', host).innerHTML = last ? D.last.options.map(function (o, k) { return '<button type="button" data-i="' + k + '" class="' + (bad.indexOf(k) >= 0 ? 'no' : '') + '"' + (bad.indexOf(k) >= 0 ? ' disabled' : '') + '>' + esc(o.text) + '</button>'; }).join('') : '';
      each(host, '.sp-op button', function (k) {
        var o = D.last.options[k];
        if (o.ok) { n++; paint(); $('.sp-fb', host).innerHTML = fb(1, icon('check') + '<b>' + (miss ? 'Done, with ' + miss + (miss > 1 ? ' retries.' : ' retry.') : 'All right, first try.') + '</b> ' + o.why + ' ' + D.done); }
        else { miss++; bad.push(k); paint(); $('.sp-fb', host).innerHTML = fb(0, '<b>No.</b> ' + o.why); }
      });
      $('.sp-rs', host).hidden = !n && !miss;
    }
    function tap(w) {
      var q = D.steps[n], h;
      if (w === q.who) { done[w] = q.tag; n++; h = fb(1, icon('check') + '<b>Yes.</b> ' + q.why); } else { miss++; h = fb(0, '<b>Not this one.</b> ' + q.no); }
      paint(); $('.sp-fb', host).innerHTML = h;
    }
    $('.sp-rs', host).addEventListener('click', start); start();
  }

  /* ------------------------------------------------------------ 5) spbreath */
  function perKg(vc, kg) { return Math.floor(vc / kg * 10 + 1e-6) / 10; } // cut, not rounded: 14.75 must not show as 15
  function Breath(host, data) {
    var D = data.spbreath, kg = D.start.kg, vc = D.start.vc, nif = D.start.nif, a = uid('vc'), b = uid('nf');
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card bw-sv bw-two sp-c"><div><figure class="sp-fig"></figure>' + btns(D.kg.map(function (k) { return { label: k + ' kg' }; }), D.kg.length, 'Ideal body weight') + slider(a, 'Vital capacity', 400, 3000, 20, vc) + slider(b, 'NIF: how hard can he pull?', -80, -5, 5, nif) + '</div><div><div class="sp-o" aria-live="polite"></div><div class="bw-rows">' + rows(D.rows) + '</div></div></div>' + fine(D.note);
    function paint() {
      var m = perKg(vc, kg), raw = vc / kg, weak = nif > -20, z = raw < 15 ? 'bad' : weak ? 'nif' : raw <= 20 ? 'mid' : 'ok', sev = { bad: 'critical', nif: 'critical', mid: 'severe', ok: 'normal' }[z], col = { bad: '#e03131', nif: '#e03131', mid: '#f08c00', ok: '#2f9e44' }[z];
      $('.sp-c', host).setAttribute('style', sevVars(sev)); pressed($$('.sp-b button', host), function (q) { return D.kg[+q.dataset.i] === kg; });
      out(host, a, vc.toLocaleString('en-US') + ' <small>mL</small>', vc + ' mL'); out(host, b, String(nif).replace('-', '−') + ' <small>cmH₂O</small>', nif + ' cmH2O');
      var c = uid('lu'), h = Math.min(1, raw / 45) * 96, l = 'M66 16C40 20 20 62 22 100C24 116 52 112 68 98Z M92 16C118 20 138 62 136 100C134 116 106 112 90 98Z', dy = 112 + Math.min(12, (-nif) / 6);
      var s = R(0, 0, 350, 134, 12, '#eef3f8') + '<clipPath id="' + c + '"><path d="' + l + '"/></clipPath>' + P(l, '#fff', '#7c93ab', 2.5) + '<g clip-path="url(#' + c + ')">' + R(0, 114 - h, 160, h, 0, col, 'opacity=".55"') + '</g>' + P('M79 6V34M79 34L64 48M79 34L94 48', null, '#7c93ab', 5) + P('M16 ' + dy + 'Q46 ' + (98 + (dy - 112) * 1.4) + ' 79 ' + (dy - 4) + 'Q112 ' + (98 + (dy - 112) * 1.4) + ' 142 ' + dy, null, '#b3401f', 6);
      s += '<text x="248" y="62" text-anchor="middle" class="bw-t" style="font-size:42px;font-weight:900;fill:' + { bad: '#b02525', nif: '#b02525', mid: '#a35200', ok: '#1f7a33' }[z] + '">' + m + '</text>' + T(248, 84, 'mL for each kg', '') + T(248, 112, vc.toLocaleString('en-US') + ' ÷ ' + kg, 'sm');
      $('.sp-fig', host).innerHTML = svg(350, 134, 'Lungs, vital capacity ' + m + ' milliliters per kilogram', s); $('.sp-o', host).innerHTML = say(sev, D.zones[z]);
    }
    each(host, '.sp-b button', function (n) { kg = D.kg[n]; paint(); }); on(host, a, function (v) { vc = v; paint(); }); on(host, b, function (v) { nif = v; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 6) spduo */
  function Duo(host, data) {
    var D = data.spduo;
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card"><table class="sp-duo"><thead><tr><th class="a" scope="col">' + esc(D.a.label) + '<small>' + esc(D.a.sub) + '</small></th><th class="b" scope="col">' + esc(D.b.label) + '<small>' + esc(D.b.sub) + '</small></th></tr></thead><tbody>' + D.rows.map(function (r) { return '<tr class="rw"><th colspan="2" scope="rowgroup">' + esc(r.label) + '</th></tr><tr><td>' + r.a + '</td><td>' + r.b + '</td></tr>'; }).join('') + '</tbody></table></div>' + fine(D.note);
  }

  /* ------------------------------------------------------------ 7) spad: autonomic dysreflexia */
  // teaching model: each step takes its share off the systolic; the found trigger ends it
  function adBP(D, done, cs) {
    var has = function (k) { return done.indexOf(k) >= 0; }, s = D.start.sbp, fixed = has(cs), t;
    if (has('sit')) s -= 20; if (has('loose')) s -= 8; if (has('drug')) s -= 32;
    if (fixed) s = has('drug') ? D.base.sbp + 4 : D.base.sbp + 10;
    t = (s - D.base.sbp) / (D.start.sbp - D.base.sbp);
    return { sbp: s, dbp: Math.round(D.base.dbp + t * (D.start.dbp - D.base.dbp)), hr: Math.round(D.base.hr + t * (D.start.hr - D.base.hr)), fixed: fixed };
  }
  function adFig(v, done, D) {
    var sit = done.indexOf('sit') >= 0, red = Math.max(0, Math.min(1, (v.sbp - 120) / 80)), Y = function (q) { return 152 - (q - 80) * 0.98; };
    var face = red > 0.1 ? 'rgb(' + Math.round(240 - 14 * red) + ',' + Math.round(201 - 95 * red) + ',' + Math.round(164 - 76 * red) + ')' : SK, s = R(0, 0, 350, 164, 12, '#eef3f8') + P('M14 146H222', null, '#ced4da', 3);
    if (sit) s += P('M92 116L52 34', null, '#7c93ab', 12) + P('M92 118H160V142', null, '#7c93ab', 12) + tube('M96 100L150 102L156 138', 20, '#cdd7e2', ED) + P('M80 100L64 58Q74 48 92 58L108 108Z', '#bcd9f2', '#6f9cc4', 2) + tube('M84 68L108 92', 10, SK, ED) + C(70, 32, 17, face, 'stroke="' + ED + '" stroke-width="2"') + P('M54 28C56 10 84 10 87 26C76 18 64 20 54 28Z', '#4b382c');
    else s += P('M20 122H214', null, '#7c93ab', 12) + P('M40 128V146M196 128V146', null, '#7c93ab', 6) + tube('M124 104L204 104', 20, '#cdd7e2', ED) + P('M66 92Q96 84 128 92V114H66Z', '#bcd9f2', '#6f9cc4', 2) + C(46, 98, 17, face, 'stroke="' + ED + '" stroke-width="2"') + P('M32 90C26 98 28 110 34 112C32 104 34 96 40 84Z', '#4b382c');
    var hx = sit ? 70 : 46, hy = sit ? 32 : 98;
    if (!v.fixed) s += '<g class="sp-bl">' + P('M' + (hx + 24) + ' ' + (hy - 14) + 'l12 -8M' + (hx + 26) + ' ' + (hy - 2) + 'h14M' + (hx + 14) + ' ' + (hy - 24) + 'l5 -10', null, '#c92a2a', 4) + '</g>' + T(sit ? 178 : 110, sit ? 24 : 62, 'pounding headache', 'r');
    s += T(sit ? 190 : 164, sit ? 74 : 84, v.fixed ? 'pink again' : 'pale, cold legs', 'sm');
    s += R(262, 14, 26, 142, 8, '#fff', 'stroke="#9fb1c4" stroke-width="2"') + R(264, Math.max(16, Y(v.sbp)), 22, 154 - Math.max(16, Y(v.sbp)), 6, v.sbp >= D.cut ? '#e03131' : v.sbp > D.base.sbp + 20 ? '#f08c00' : '#2f9e44');
    s += P('M256 ' + Y(D.cut) + 'H294', null, '#0b2545', 2.5, 'stroke-dasharray="5 4"') + T(298, Y(D.cut) + 5, D.cut, 'sm', 'start') + P('M256 ' + Y(D.base.sbp) + 'H294', null, '#1f7a33', 2.5) + T(298, Y(D.base.sbp) + 5, 'usual', 'sm', 'start');
    return svg(350, 164, (sit ? 'Patient sitting up, legs down' : 'Patient lying flat') + ', systolic ' + v.sbp, s);
  }
  function Ad(host, data) {
    var D = data.spad, cs = 0, done, bad, msg, miss;
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card bw-sv bw-two sp-c"><div>' + btns(D.cases, 3, 'Patient') + '<p class="sp-q"></p><div class="sp-num"></div><figure class="sp-fig"></figure></div><div><div class="sp-act"></div><div class="sp-fb" aria-live="polite"></div><button type="button" class="btn btn-ghost sp-rs">' + icon('refresh') + 'Start over</button></div></div>' + fine(D.note);
    function start() { done = []; bad = []; msg = ''; miss = 0; paint(); }
    function has(k) { return done.indexOf(k) >= 0; }
    function paint() {
      var c = D.cases[cs], v = adBP(D, done, c.id), sev = v.fixed ? 'normal' : v.sbp >= D.cut ? 'critical' : 'severe';
      $('.sp-c', host).setAttribute('style', sevVars(sev)); pressed($$('.sp-b button', host), function (b) { return +b.dataset.i === cs; });
      $('.sp-q', host).innerHTML = c.cue; $('.sp-num', host).innerHTML = '<div><small>BP (usual ' + D.base.sbp + '/' + D.base.dbp + ')</small><b>' + v.sbp + '/' + v.dbp + '</b></div><div><small>Heart rate</small><b>' + v.hr + '</b></div>';
      $('.sp-fig', host).innerHTML = adFig(v, done, D);
      $('.sp-act', host).innerHTML = D.acts.map(function (q) { var o = has(q.id), x = bad.indexOf(q.id) >= 0; return '<button type="button" data-id="' + q.id + '" class="' + (o ? 'ok' : x ? 'no' : '') + '"' + (o || x || v.fixed ? ' disabled' : '') + '>' + icon(o ? 'check' : x ? 'x' : q.icon) + '<span>' + esc(q.text) + '</span></button>'; }).join('');
      $('.sp-fb', host).innerHTML = msg; $('.sp-rs', host).hidden = !msg;
      $$('.sp-act button', host).forEach(function (b) { b.addEventListener('click', function () { tap(b.dataset.id); }); });
    }
    function tap(k) {
      var c = D.cases[cs], v = adBP(D, done, c.id), Y = D.say, no = null;
      if (k === 'flat' || k === 'pill') { bad.push(k); no = Y[k]; }
      else if (k !== 'sit' && !has('sit')) no = Y.sitFirst;
      else if (k !== 'sit' && k !== 'loose' && !has('loose')) no = Y.looseFirst;
      else if ((k === 'drug' || k === 'stool' || k === 'skin') && !has('tube')) no = Y.tubeFirst;
      else if ((k === 'stool' || k === 'skin') && v.sbp >= D.cut) no = Y.drugFirst;
      else if (k === 'skin' && !has('stool')) no = Y.stoolFirst;
      if (no) { miss++; msg = fb(0, '<b>' + (bad.indexOf(k) >= 0 ? 'No.' : 'Not yet.') + '</b> ' + no); }
      else {
        done.push(k); var w = adBP(D, done, c.id);
        msg = fb(1, icon('check') + '<b>' + w.sbp + '/' + w.dbp + '.</b> ' + (c.find[k] || Y[k]) + (w.fixed ? ' ' + (miss ? '' : '<b>First try.</b> ') + Y.done : ''));
      }
      paint(); var n = $('.sp-act button:not(:disabled)', host) || $('.sp-rs', host); if (document.activeElement === document.body) n.focus({ preventScroll: true });
    }
    each(host, '.sp-b button', function (n) { cs = n; start(); }); $('.sp-rs', host).addEventListener('click', start); start();
  }

  /* ------------------------------------------------------------ 8) spsite: side view, face to the left */
  function side(id) {
    var s = R(0, 0, 350, 214, 12, '#eef3f8'), n, V = [], y, x;
    s += P('M84 216C78 190 80 176 90 160C94 140 88 112 100 92C106 82 116 78 122 74C120 68 112 68 104 66C98 64 98 58 98 54L90 50L98 40C98 18 118 4 142 6C168 8 182 28 178 50C176 62 170 68 172 78C186 88 194 108 192 132C190 154 180 164 182 180C184 196 196 200 198 216Z', SK, ED, 2.5) + C(112, 38, 2.6, '#26323f') + P('M98 40C100 14 124 2 146 6C170 10 184 30 176 54C168 48 166 36 152 32C132 28 112 26 98 40Z', '#4b382c');
    s += P('M116 62C124 68 131 72 132 84C132 96 122 108 120 120', null, '#4dabf7', 6) + P('M122 60C132 66 138 74 138 88C138 104 130 120 128 134', null, '#e8a0a8', 5);
    for (n = 0; n < 24; n++) { y = n < 7 ? 58 + n * 5.6 : n < 19 ? 98 + (n - 7) * 5.9 : 171 + (n - 19) * 7.4; x = n < 7 ? 154 - 5 * Math.sin((n + 0.5) / 7 * Math.PI) : n < 19 ? 155 + 17 * Math.sin((n - 7) / 12 * Math.PI) : 156 - 9 * Math.sin((n - 18.5) / 5.5 * Math.PI); V.push([x, y]); s += R(x - (n < 7 ? 5 : n < 19 ? 6.5 : 8), y - 2.4, n < 7 ? 10 : n < 19 ? 13 : 16, n < 19 ? 4.6 : 5.8, 1.6, BONE, 'stroke="' + BE + '" stroke-width="1.2"'); }
    s += P('M' + V.map(function (v, k) { return (v[0] + (k < 7 ? 7 : k < 19 ? 9 : 11)).toFixed(1) + ' ' + v[1].toFixed(1); }).slice(0, 20).join('L'), null, CORD, 3.4);
    function rod(a, b, dx) { return P('M' + V.slice(a, b + 1).map(function (v) { return (v[0] + dx).toFixed(1) + ' ' + v[1].toFixed(1); }).join('L'), null, '#343a40', 4.5) + V.slice(a, b + 1).map(function (v) { return C(v[0] + dx, v[1], 2.6, '#adb5bd', 'stroke="#343a40" stroke-width="1.2"'); }).join(''); }
    function cut(d) { return P(d, null, '#fff', 8) + P(d, null, '#c92a2a', 5); }
    var q = { front: [rod(4, 5, -8) + cut('M121 80L112 90'), 116, 84], neck: [rod(2, 5, 13) + cut('M171 66C172 74 174 82 180 90'), 176, 78], low: [cut('M181 178C182 188 186 196 192 204'), 186, 190], big: [rod(16, 23, 17) + cut('M190 142C186 158 180 166 182 180C184 192 190 198 194 206'), 187, 172] }[id];
    s += q[0] + P(id === 'front' ? 'M60 92L104 88' : 'M' + (q[1] + 40) + ' ' + q[2] + 'H' + (q[1] + 10), null, '#c92a2a', 2.5) + T(id === 'front' ? 56 : q[1] + 44, q[2] + (id === 'front' ? 14 : 5), id === 'front' ? 'cut' : 'cut on the back', 'r', id === 'front' ? 'end' : 'start');
    if (id === 'front') s += T(212, 62, 'windpipe (blue)', 'b', 'start') + T(212, 80, 'food pipe (pink)', '', 'start') + T(212, 98, 'are pushed aside', 'sm', 'start');
    if (id === 'neck') s += T(220, 112, 'rods and screws', 'sm', 'start') + T(220, 130, 'behind the cord', 'sm', 'start');
    if (id === 'low') s += T(230, 150, 'only nerve roots', 'sm', 'start') + T(230, 168, 'at this level', 'sm', 'start');
    if (id === 'big') s += T(232, 122, 'many levels,', 'sm', 'start') + T(232, 140, 'hours face down', 'sm', 'start');
    return svg(350, 214, 'Side view of the spine with the cut and the metal in place', s);
  }
  function pick(host, D, cols, name, draw) {
    var i = D.start || 0;
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card bw-sv bw-two sp-c"><div>' + btns(D.items, cols, name) + '<figure class="sp-fig"></figure></div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function paint() { var q = D.items[i]; $('.sp-c', host).setAttribute('style', sevVars(q.sev)); pressed($$('.sp-b button', host), function (b) { return +b.dataset.i === i; }); $('.sp-fig', host).innerHTML = draw(q); $('.bw-rows', host).innerHTML = rows(q.rows); }
    each(host, '.sp-b button', function (n) { i = n; paint(); }); paint();
  }
  function Site(host, data) { pick(host, data.spsite, 4, 'Which surgery?', function (q) { return side(q.id); }); }

  /* ------------------------------------------------------------ 9) spclot */
  function canal(h, max) {
    var t = h / max, g = Math.max(0, Math.min(1, (h - 1) / (max - 2))), c = uid('ca'), s = R(0, 0, 350, 168, 12, '#eef3f8');
    s += P('M70 90C70 50 110 22 175 22C240 22 280 50 280 90C262 100 238 104 230 112L262 122V136L214 140L175 164L136 140L88 136V122L120 112C112 104 88 100 70 90Z', BONE, BE, 2.5) + '<clipPath id="' + c + '"><path d="M126 98C126 88 224 88 224 98C224 122 200 142 175 142C150 142 126 122 126 98Z"/></clipPath><g clip-path="url(#' + c + ')">' + R(120, 80, 110, 70, 0, '#bfe0fb');
    s += E(175, 112 - g * 8, 27, 16 - g * 9, t > 0.7 ? '#a9885a' : CORD, 'stroke="#8a6a00" stroke-width="2"') + (g > 0 ? P('M118 150V' + (138 - g * 26) + 'C150 ' + (134 - g * 34) + ' 200 ' + (134 - g * 34) + ' 232 ' + (138 - g * 26) + 'V150Z', '#8c1220') : '') + '</g>' + P('M126 98C126 88 224 88 224 98C224 122 200 142 175 142C150 142 126 122 126 98Z', null, BE, 2.5);
    s += T(175, 58, 'bone (front)', 'sm') + (g > 0.15 ? T(300, 154, 'clot', 'r') + P('M284 150L206 ' + (136 - g * 10), null, '#b02525', 1.8) : '') + T(36, 154, g > 0.5 ? 'squeezed' : 'nerves', '', 'start') + P('M' + (g > 0.5 ? 100 : 66) + ' 140L156 ' + (112 - g * 6), null, '#0b2545', 1.8);
    return svg(350, 168, 'Spine from above: ' + (g > 0.15 ? 'a clot squeezes the nerves in the canal' : 'the nerves have room'), s);
  }
  function Clot(host, data) {
    var D = data.spclot, h = D.start, a = uid('cl');
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card bw-sv bw-two sp-c"><div>' + slider(a, 'Hours after surgery', 0, D.max, 0.5, h) + '<figure class="sp-fig"></figure></div><div><div class="sp-o" aria-live="polite"></div><div class="bw-rows">' + rows(D.rows) + '</div></div></div>' + fine(D.note);
    function paint() { var z = upTo(D.zones, h); $('.sp-c', host).setAttribute('style', sevVars(z.sev)); out(host, a, h + ' <small>h</small>', h + ' hours'); $('.sp-fig', host).innerHTML = canal(h, D.max); $('.sp-o', host).innerHTML = say(z.sev, '<b class="bw-sevt">' + esc(z.label) + '</b> ' + z.text); }
    on(host, a, function (v) { h = v; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 10) sproots */
  var HOT = { C5: 'upper', C6: 'fore', C7: 'upper', C8: 'hand', T1: 'hand', L2: 'thigh', L3: 'thigh', L4: 'shin', L5: 'foot', S1: 'foot', S24: 'saddle' };
  function Roots(host, data) {
    var D = data.sproots, i = D.start || 0;
    host.classList.add('bw', 'sp');
    host.innerHTML = '<div class="card sp-rt"><div class="sp-rg"><figure class="sp-fig"></figure><div><div class="sp-rb" role="group" aria-label="Nerve root">' + D.items.map(function (q, n) { return '<button type="button" data-i="' + n + '">' + esc(q.id === 'S24' ? 'S2–S4' : q.id) + '</button>'; }).join('') + '</div><div class="sp-o" aria-live="polite"></div></div></div><div class="bw-rows">' + rows(D.rows) + '</div></div>' + fine(D.note);
    function paint() {
      var q = D.items[i];
      pressed($$('.sp-rb button', host), function (b) { return +b.dataset.i === i; });
      $('.sp-fig', host).innerHTML = '<svg viewBox="4 0 152 296" role="img" aria-label="Body with the ' + esc(q.id) + ' area marked">' + body(function (p) { return p === HOT[q.id] ? '#e8590c' : SK; }) + '</svg>';
      $('.sp-o', host).innerHTML = '<p class="sp-mv"><small>Ask</small><b>“' + esc(q.move) + '”</b></p><p class="sp-mv"><small>Touch</small>' + esc(q.feel) + '</p>';
    }
    each(host, '.sp-rb button', function (n) { i = n; paint(); }); paint();
  }

  S.register('splevel', Level, 'splevel'); S.register('spcord', Cord, 'spcord'); S.register('spasia', Asia, 'spasia'); S.register('sproll', Roll, 'sproll'); S.register('spbreath', Breath, 'spbreath'); S.register('spduo', Duo, 'spduo');
  S.register('spad', Ad, 'spad'); S.register('spsite', Site, 'spsite'); S.register('spclot', Clot, 'spclot'); S.register('sproots', Roots, 'sproots');
  window.SpineUI = { perKg: perKg, adBP: adBP };
})();
