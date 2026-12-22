/*!
 * MskUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/musculoskeletal/fractures.html and muscular-deconditioning.html.
 * Pure vanilla JS, no dependencies, offline, no sound. All drawings are original sketches.
 * Load after shock.js, lesson.js, gi/bowel.js, renal/renal.js and integ/pressure.js (shared icons, bw-, rn- and ig- classes, igpick, igalert),
 * before the page data file; css: bowel.css, renal.css, pressure.css, then bones.css. Fields marked (html) may use <b>, <a>, &lt; ...
 * A component whose data key is missing is skipped.
 *
 * DATA FORMAT  (? = optional)
 *   mskel    { start (id), items:[{id:'skull'|'ribs'|'spine'|'pelvis'|'hip'|'femur'|'tibia', label, sev, bags:[full, part] (half-liter bags) | null, blood, hurt, act (html)}], note? (html) }
 *   mbinder  { ask (html), start (id), items:[{id:'waist'|'crest'|'troch', label, sev, rows:[[icon, key, text (html), 'do'|'nv'?]]}] }
 *   mfat     { start (h), who (html), stops:[{from (h), sev, tag, text (html), spo2, on:[ 'lungs','brain','skin' ]}] (ascending), note? (html) }   0-96 h
 *   mnv      { ask (html), times:[3 labels], right (index), rows:[{icon, label, how (html), cells:[[text, 0|1|2] x3]}], fb:[html x3], tip (html) }
 *   mdays    { start, stops:[{to (day), sev, tag, text (html), stand, cough, breathe (0-100, sketch)}], note? (html) }   day 0-14
 *   mmrc     { moves:[{label, how}] x6, grades:[6 texts], bands:[{under, sev, text (html)}] (ascending), side:{sev, text (html)} (replaces the band when right and left do not match), presets:[{label, v:[6 values, both sides]}], note? (html) }
 *   msafe    { cases:[{who, clue, v:{fio2, peep, spo2, rr, map, press:'none'|'low'|'up', dose?, icp?, bleed?}, a:'g'|'y'|'r' (checked against judge() in the tests), why, act, no (html)}], end (html), note? (html) }
 *   mladder  { start, items:[{label, team, lines, stop (html)}] x7, note? (html) }
 *   mteam    { title, bars:[{label, unit, max, a, b}], names:[a, b], same (html), text (html) }
 *
 * PUBLIC: window.MskUI = { left(day), lights(v), judge(v), total(vals) }   (used by the tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('MskUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    mkbone: '<path d="M7 4a2.500 2.500 0 0 0-3 3 2.500 2.500 0 0 0 3 3l7 7a2.500 2.500 0 0 0 3 3 2.500 2.500 0 0 0 3-3 2.500 2.500 0 0 0-3-3l-7-7a2.500 2.500 0 0 0-3-3z"/>',
    mkopen: '<path d="M5 3l5 7M14 14l5 7M10 10l4-2-1 4 4-1-3 3"/><path d="M3 14c2-1 4 1 6-1M15 5c2 1 4-1 6 1"/>',
    mkweight: '<path d="M12 2v8M9 10h6l3 11H6z"/>',
    mkcast: '<path d="M8 2v11c-3 3-3 8 0 9h10c3 0 3-4 0-5-3-1-4-2-4-5V2z"/><path d="M8 6h6M8 10h6M7 15l7-1"/>',
    mkcane: '<circle cx="9" cy="4" r="2"/><path d="M9 7v7l-3 7M9 14l3 7M9 9l6 3M15 21v-9a2 2 0 0 1 4 0"/>',
    mkpill: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-40 12 12)"/><path d="M9.500 9l5 6"/>',
    mkban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    mkmuscle: '<path d="M4 14c0-6 2-10 5-10l2 2-2 3c5-1 11 1 11 6 0 4-4 6-9 6-4 0-7-2-7-7z"/>',
    mksleep: '<path d="M4 7h7l-7 8h7M14 4h6l-6 7h6"/>',
    mkwave: '<path d="M4 12h3l2-6 4 12 2-6h5"/>'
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
  function byId(L, id) { return L.filter(function (o) { return o.id === id; })[0]; }
  var BN = '#fffaf0', ED = '#8c7b5e', RED = '#c92a2a';
  function bone(d, w, c) { return P(d, null, ED, w + 3.5) + P(d, null, c || BN, w); }

  /* ------------------------------------------------------------ 1) mskel: drawn skeleton with seven spots */
  var PIN = { skull: [100, 38], ribs: [62, 98], spine: [100, 142], pelvis: [100, 186], hip: [52, 206], femur: [131, 236], tibia: [68, 300] };
  function skeleton(cur) {
    var s = '', i, hot = '#ffb3a8';
    function c(id) { return cur === id ? hot : BN; }
    // soft outline of the body
    s += P('M100 6C76 6 72 30 76 46C78 58 88 62 88 70C62 74 46 80 42 100L22 196L34 200L56 128L60 176C50 200 54 240 58 262L58 336H88L98 226H102L112 336H142L142 262C146 240 150 200 140 176L144 128L166 200L178 196L158 100C154 80 138 74 112 70C112 62 122 58 124 46C128 30 124 6 100 6Z', '#e3ecf6');
    // arms
    s += bone('M50 88L38 138', 6) + bone('M150 88L162 138', 6) + bone('M37 143L28 188M42 143L33 189', 2.5) + bone('M163 143L172 188M158 143L167 189', 2.5) + C(28, 196, 6, BN, 'stroke="' + ED + '" stroke-width="2"') + C(172, 196, 6, BN, 'stroke="' + ED + '" stroke-width="2"');
    // spine
    for (i = 0; i < 13; i++) s += '<rect x="' + (94 - i * 0.2) + '" y="' + (62 + i * 8.4) + '" width="' + (12 + i * 0.4) + '" height="6.400" rx="2" fill="' + c('spine') + '" stroke="' + ED + '" stroke-width="1.600"/>';
    // ribs, collarbones, breastbone
    for (i = 0; i < 7; i++) { var y = 82 + i * 7.2, w = 27 + Math.min(i, 4) * 2.6; s += bone('M97 ' + (y - 3) + 'C' + (100 - w * 1.25) + ' ' + (y - 6) + ' ' + (100 - w * 1.3) + ' ' + (y + 12) + ' ' + (100 - 8 - (i > 4 ? (i - 4) * 5 : 0)) + ' ' + (y + 12), 2.6, c('ribs')) + bone('M103 ' + (y - 3) + 'C' + (100 + w * 1.25) + ' ' + (y - 6) + ' ' + (100 + w * 1.3) + ' ' + (y + 12) + ' ' + (108 + (i > 4 ? (i - 4) * 5 : 0)) + ' ' + (y + 12), 2.6, c('ribs')); }
    s += P('M96 84H104L103 124H97Z', c('ribs'), ED, 1.8) + bone('M97 80L52 84M103 80L148 84', 3);
    // skull
    s += P('M100 10C80 10 76 28 80 40C82 46 86 46 87 52C88 58 94 60 100 60S112 58 113 52C114 46 118 46 120 40C124 28 120 10 100 10Z', c('skull'), ED, 2.2) + E(91, 36, 5, 5.5, '#6d6048') + E(109, 36, 5, 5.5, '#6d6048') + P('M100 41L97 47H103Z', '#6d6048') + P('M92 53H108', null, ED, 2);
    // thigh and shin bones
    s += bone('M66 200L74 262', 7.5, c('femur')) + bone('M134 200L126 262', 7.5, c('femur')) + bone('M74 199L64 206', 6, c('hip')) + bone('M126 199L136 206', 6, c('hip'));
    s += bone('M76 274L76 328', 6, c('tibia')) + bone('M124 274L124 328', 6, c('tibia')) + bone('M69 276L69 326', 2.4, c('tibia')) + bone('M131 276L131 326', 2.4, c('tibia')) + C(75, 267, 5, BN, 'stroke="' + ED + '" stroke-width="2"') + C(125, 267, 5, BN, 'stroke="' + ED + '" stroke-width="2"') + bone('M75 333H62M125 333H138', 5);
    // pelvis
    s += P('M100 172C88 172 72 164 62 172C58 184 66 198 78 204C86 208 92 214 100 214S114 208 122 204C134 198 142 184 138 172C128 164 112 172 100 172Z', c('pelvis'), ED, 2.2) + E(100, 194, 13, 9, '#e3ecf6', 'stroke="' + ED + '" stroke-width="1.800"') + C(74, 199, 5, c('hip'), 'stroke="' + ED + '" stroke-width="2"') + C(126, 199, 5, c('hip'), 'stroke="' + ED + '" stroke-width="2"');
    return s;
  }
  function bags(b) {
    var s = '', i; for (i = 0; i < 5; i++) { var x = 4 + i * 30, f = i < b[0] ? 1 : i < b[1] ? 0.35 : 0; s += P('M' + x + ' 6h22v26q0 5 -5 5h-12q-5 0 -5 -5z', '#fff', '#9aa9ba', 2) + (f ? P('M' + (x + 2) + ' 14h18v17q0 4 -4 4h-10q-4 0 -4 -4z', '#c4161c', null, 0, 'opacity="' + f + '"') : '') + P('M' + (x + 11) + ' 2v4', null, '#9aa9ba', 3); }
    return svg(154, 40, 'Half-liter bags: ' + b[0] + (b[1] > b[0] ? ' to ' + b[1] : '') + ' of 5', s);
  }
  function Skel(host, data) {
    var D = data.mskel, cur = D.start;
    host.classList.add('bw', 'rn', 'mk');
    host.innerHTML = '<div class="card bw-sv mk-sk"><div class="mk-sg"><div class="mk-man"></div><div class="mk-list" role="group" aria-label="Which bone?">' + D.items.map(function (o, i) { return '<button type="button" data-id="' + o.id + '"><i>' + (i + 1) + '</i><b>' + esc(o.label) + '</b></button>'; }).join('') + '</div></div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function set(id) { cur = id; paint(); }
    function paint() {
      var o = byId(D.items, cur);
      $('.mk-sk', host).setAttribute('style', sevVars(o.sev)); pressed($$('.mk-list button', host), function (b) { return b.dataset.id === cur; });
      $('.mk-man', host).innerHTML = svg(200, 344, 'Skeleton, ' + o.label + ' picked', skeleton(cur) + D.items.map(function (q, i) { var p = PIN[q.id], on = q.id === cur; return '<g class="mk-pin" data-id="' + q.id + '">' + C(p[0], p[1], 24, 'transparent') + C(p[0], p[1], on ? 13 : 10.5, on ? RED : '#0b2545', 'stroke="#fff" stroke-width="2.500"') + '<text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" class="bw-t w">' + (i + 1) + '</text></g>'; }).join(''));
      $$('.mk-pin', host).forEach(function (g) { g.addEventListener('click', function () { set(g.getAttribute('data-id')); }); });
      $('.bw-rows', host).innerHTML = '<div class="bw-row mk-bl">' + icon('blood') + '<p><b class="bw-k">Hidden blood:</b> ' + o.blood + '</p>' + (o.bags ? '<span>' + bags(o.bags) + '</span>' : '') + '</div>' + row(['search', 'Also hurt', o.hurt]) + row(['bolt', 'You do', o.act, 'do']);
    }
    $$('.mk-list button', host).forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.id); }); });
    paint();
  }

  /* ------------------------------------------------------------ 2) mbinder: where does the binder go? */
  function pelvis(k) {
    var ok = k === 'troch', g = ok ? 3 : k === 'crest' ? 19 : 14, s = '', y = { waist: 24, crest: 62, troch: 138 }[k], m;
    s += P('M88 0C80 36 60 62 50 100C42 134 46 170 52 206H288C294 170 298 134 290 100C280 62 260 36 252 0Z', '#f7dcc8', '#c4906c', 2.5) + P('M170 206V176', null, '#c4906c', 2.5);
    function half(f) {
      var t = 'transform="translate(' + (f ? 170 + g / 2 : 170 - g / 2) + ' 0) scale(' + (f ? 1 : -1) + ' 1)"';
      return '<g ' + t + '>' + bone('M84 142L98 134', 15) + bone('M100 134L88 212', 17) + C(100, 134, 11, BN, 'stroke="' + ED + '" stroke-width="2.500"') + P('M14 62C34 50 66 44 84 58C96 72 84 100 74 116C82 130 78 146 64 150C46 152 40 166 2 164V148C22 148 30 140 34 126C26 112 10 104 14 62Z', BN, ED, 2.5) + C(68, 134, 13, BN, 'stroke="' + ED + '" stroke-width="2.500"') + '</g>';
    }
    if (!ok) s += E(170, 128, 44, 34, '#c4161c', 'opacity=".45" class="bw-bub"') + E(170, 152, 26, 20, '#c4161c', 'opacity=".6"');
    s += half(0) + half(1) + P('M154 56H186L180 106Q170 114 160 106Z', BN, ED, 2.5) + [66, 77, 88].map(function (q) { return C(164, q, 2, ED) + C(176, q, 2, ED); }).join('');
    if (ok) s += E(170, 132, 15, 10, '#c4161c', 'opacity=".4"');
    m = ok ? '#1f7a33' : RED;
    s += '<rect x="42" y="' + (y - 17) + '" width="256" height="34" rx="8" fill="' + m + '" opacity=".42" stroke="' + m + '" stroke-width="3"/><rect x="148" y="' + (y - 12) + '" width="44" height="24" rx="5" fill="#fff" stroke="' + m + '" stroke-width="3"/>' + P('M156 ' + y + 'H184', null, m, 3);
    s += P('M8 ' + y + 'h24m-8 -8l8 8 -8 8M332 ' + y + 'h-24m8 -8l-8 8 8 8', null, m, 4);
    return svg(340, 206, { waist: 'Binder at the waist: too high, pelvis still open', crest: 'Binder on the hip crests: too high, pelvis opens more', troch: 'Binder over the greater trochanters: the pelvis closes' }[k], s + T(170, 200, ok ? 'ring closes, space gets small' : 'ring open, blood fills the space', ok ? 'ha' : 'ha r'));
  }
  function Binder(host, data) {
    var D = data.mbinder, cur = D.start;
    host.classList.add('bw', 'rn', 'mk');
    host.innerHTML = '<div class="card bw-sv rn-pk has mk-bi"><div class="rn-top"><p class="mk-q">' + D.ask + '</p><div class="rn-bt" style="--n:3" role="group" aria-label="Binder level">' + D.items.map(function (o) { return '<button type="button" data-id="' + o.id + '"><b>' + esc(o.label) + '</b></button>'; }).join('') + '</div><figure class="mk-fig"></figure></div><div class="bw-rows" aria-live="polite"></div></div>';
    function paint() { var o = byId(D.items, cur); $('.mk-bi', host).setAttribute('style', sevVars(o.sev)); pressed($$('.rn-bt button', host), function (b) { return b.dataset.id === cur; }); $('.mk-fig', host).innerHTML = pelvis(cur); $('.bw-rows', host).innerHTML = o.rows.map(row).join(''); }
    $$('.rn-bt button', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) mfat: hours after the break */
  function fatman(on, h) {
    var sk = '#f1c9ab', ed = '#a67a5c', L = on.indexOf('lungs') >= 0, B = on.indexOf('brain') >= 0, K = on.indexOf('skin') >= 0, s = '', i;
    s += P('M52 62C36 86 32 110 30 138M108 62C124 86 128 110 130 138', null, ed, 19) + P('M52 62C36 86 32 110 30 138M108 62C124 86 128 110 130 138', null, sk, 15);
    s += P('M56 54H104C116 58 118 70 114 92L110 152L108 212H86L80 164L74 212H52L50 152L46 92C42 70 44 58 56 54Z', sk, ed, 2.5) + P('M80 44V58', null, sk, 17) + C(80, 27, 22, sk, 'stroke="' + ed + '" stroke-width="2.500"');
    s += P('M65 24C65 8 95 8 95 24C95 33 86 34 80 34S65 33 65 24Z', B ? '#f08c00' : '#f3d9d9', B ? '#8a3f00' : '#b98f8f', 2, B ? 'class="bw-bub"' : '');
    s += P('M73 68C58 68 54 86 55 106C63 110 72 107 75 101ZM87 68C102 68 106 86 105 106C97 110 88 107 85 101Z', L ? '#7a8fc9' : '#fbd5cd', L ? '#2b3f86' : '#a8645a', 2);
    if (L) [[62, 84], [68, 94], [64, 100], [94, 82], [98, 95], [91, 98]].forEach(function (q) { s += C(q[0], q[1], 2.8, '#ffd43b', 'stroke="#8f6b00" stroke-width="1"'); });
    // broken thigh bone, fat drops travel up
    s += bone('M98 162L100 184', 6) + bone('M95 190L98 210', 6) + P('M90 186l7 -3 3 4 7 -4', null, RED, 2.5);
    if (h >= 8 && h <= 72) s += '<g class="bw-up">' + [[92, 168], [90, 150], [84, 134], [82, 118]].map(function (q) { return C(q[0], q[1], 3.2, '#ffd43b', 'stroke="#8f6b00" stroke-width="1"'); }).join('') + '</g>';
    if (K) for (i = 0; i < 26; i++) s += C(54 + (i * 37 % 53), (i % 2 ? 58 : 60) + (i * 11 % 9), 1.7, '#b0122b') + (i < 7 ? C(40 + (i * 5 % 9), 72 + i * 3, 1.7, '#b0122b') + C(112 + (i * 5 % 9), 72 + i * 3, 1.7, '#b0122b') : '');
    return svg(160, 214, 'Patient ' + h + ' hours after a thigh bone fracture. ' + (on.length ? 'Affected: ' + on.join(', ') : 'No signs yet'), s);
  }
  function Fat(host, data) {
    var D = data.mfat, id = uid('mf'), h = D.start, TR = [['lungs', 'lungs', 'Lungs', 'short of breath'], ['brain', 'brain', 'Brain', 'confused, sleepy'], ['skin', 'hand', 'Skin', 'tiny red dots: chest, armpit, eyelid']];
    host.classList.add('bw', 'rn', 'mk');
    host.innerHTML = '<div class="card bw-sv mk-fa"><p class="mk-q">' + D.who + '</p><div class="bw-sl"><label for="' + id + '">Hours after the break</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="96" step="4" value="' + h + '"></div><div class="mk-win" aria-hidden="true"><i></i><span>window: 24 to 72 h</span></div><div class="mk-fg"><div class="mk-fm"></div><div class="mk-tri"></div></div><p class="bw-say" aria-live="polite"></p></div>' + fine(D.note);
    function paint() {
      var q = D.stops[0]; D.stops.forEach(function (o) { if (h >= o.from) q = o; });
      $('.mk-fa', host).setAttribute('style', sevVars(q.sev)); $('output', host).innerHTML = h + ' <small>h</small>'; $('#' + id, host).setAttribute('aria-valuetext', h + ' hours, ' + q.tag);
      $('.mk-fm', host).innerHTML = fatman(q.on, h);
      $('.mk-tri', host).innerHTML = '<div class="mk-sp">SpO₂ <b>' + q.spo2 + '%</b></div>' + TR.map(function (t) { var on = q.on.indexOf(t[0]) >= 0; return '<div class="' + (on ? 'on' : '') + '">' + icon(t[1]) + '<span><b>' + t[2] + '</b><small>' + (on ? t[3] : 'fine') + '</small></span></div>'; }).join('');
      $('.bw-say', host).innerHTML = '<b class="bw-sevt">' + esc(q.tag) + '.</b> ' + q.text;
    }
    $('#' + id, host).addEventListener('input', function () { h = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) mnv: five checks, three times, one call */
  function Nv(host, data) {
    var D = data.mnv, col = -1, open = 0;
    host.classList.add('bw', 'rn', 'mk');
    host.innerHTML = '<div class="card"><p class="mk-q">' + D.ask + '</p><div class="mk-nv"><div class="h"><span>Tap a check</span>' + D.times.map(function (t, i) { return '<button type="button" class="t" data-c="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>' + D.rows.map(function (r, i) { return '<div class="r"><button type="button" class="k" data-r="' + i + '">' + icon(r.icon) + '<b>' + esc(r.label) + '</b></button>' + r.cells.map(function (c, n) { return '<span class="c l' + c[1] + '" data-n="' + n + '">' + esc(c[0]) + '</span>'; }).join('') + '</div>'; }).join('') + '</div><div class="mk-how bw-rows" aria-live="polite"></div></div>';
    function paint() {
      pressed($$('.k', host), function (b) { return +b.dataset.r === open; }); pressed($$('.t', host), function (b) { return +b.dataset.c === col; });
      $$('.t', host).forEach(function (b) { b.classList.toggle('yes', col === +b.dataset.c && col === D.right); b.classList.toggle('no', col === +b.dataset.c && col !== D.right); });
      $$('.c', host).forEach(function (c) { c.classList.toggle('pk', +c.dataset.n === col); });
      $('.mk-how', host).innerHTML = (open >= 0 ? row([D.rows[open].icon, D.rows[open].label, D.rows[open].how]) : '<div class="bw-out ' + (col === D.right ? 'ok' : 'no') + '"><p>' + D.fb[col] + '</p></div>');
    }
    $$('.k', host).forEach(function (b) { b.addEventListener('click', function () { open = +b.dataset.r; paint(); }); });
    $$('.t', host).forEach(function (b) { b.addEventListener('click', function () { col = +b.dataset.c; open = -1; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) mdays: the thigh gets thinner */
  function left(d) { return d <= 7 ? 100 - 2 * d : 86 - (d - 7); }
  function thigh(d) {
    var t = (100 - left(d)) / 21, q = 66 - t * 17, s = '';
    s += C(84, 84, 80, 'none', 'stroke="#8493a3" stroke-width="2" stroke-dasharray="5 6"') + C(84, 84, (q + 12).toFixed(1), '#f7dd8f', 'stroke="#c4906c" stroke-width="3"') + C(84, 84, q.toFixed(1), '#b8434a');
    for (var i = 0; i < 7; i++) { var a = i / 7 * 6.283; s += P('M' + (84 + 16 * Math.cos(a)).toFixed(1) + ' ' + (84 + 16 * Math.sin(a)).toFixed(1) + 'L' + (84 + (q - 2) * Math.cos(a + 0.25)).toFixed(1) + ' ' + (84 + (q - 2) * Math.sin(a + 0.25)).toFixed(1), null, '#f0b7a8', 1.5 + t * 3.5); }
    return svg(168, 168, 'Cut through the thigh on day ' + d + ': muscle ' + (d <= 7 ? 'about ' + left(d) + ' percent of the start' : 'still thinner'), s + C(84, 84, 15, BN, 'stroke="' + ED + '" stroke-width="3"') + C(84, 84, 6, '#e9c46a'));
  }
  function Days(host, data) {
    var D = data.mdays, id = uid('md'), d = D.start, B = [['stand', 'walk', 'Stand alone'], ['cough', 'waves', 'Strong cough'], ['breathe', 'lungs', 'Breathe alone']];
    host.classList.add('bw', 'rn', 'mk');
    host.innerHTML = '<div class="card bw-sv mk-da"><div class="bw-sl"><label for="' + id + '">Day in bed in the ICU</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="14" step="1" value="' + d + '"></div><div class="mk-dg"><div><div class="mk-th"></div><p class="mk-pc"></p></div><div class="mk-ab">' + B.map(function (b) { return '<div data-k="' + b[0] + '">' + icon(b[1]) + '<span><b>' + b[2] + '</b><i aria-hidden="true"><u></u></i><small></small></span></div>'; }).join('') + '</div></div><p class="bw-say" aria-live="polite"></p></div>' + fine(D.note);
    function paint() {
      var q = D.stops.filter(function (o) { return d <= o.to; })[0];
      $('.mk-da', host).setAttribute('style', sevVars(q.sev)); $('output', host).textContent = 'Day ' + d; $('#' + id, host).setAttribute('aria-valuetext', 'Day ' + d + ', ' + q.tag);
      $('.mk-th', host).innerHTML = thigh(d); $('.mk-pc', host).innerHTML = d === 0 ? '<b>100%</b> thigh muscle' : d <= 7 ? '<b>about ' + left(d) + '%</b> left' : '<b>less each day</b> (sketch)';
      B.forEach(function (b) { var n = $('[data-k="' + b[0] + '"]', host), v = q[b[0]]; $('u', n).style.cssText = 'width:' + v + '%;background:' + (v > 65 ? '#2f9e44' : v > 35 ? '#f08c00' : '#c92a2a'); $('small', n).textContent = v > 65 ? 'yes' : v > 35 ? 'with help' : 'barely'; });
      $('.bw-say', host).innerHTML = '<b class="bw-sevt">' + esc(q.tag) + '.</b> ' + q.text;
    }
    $('#' + id, host).addEventListener('input', function () { d = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 6) mmrc: twelve movements, 0-5 */
  function total(v) { return v.reduce(function (a, b) { return a + b; }, 0); }
  /* Right and left do not match: 2 or more points apart in one movement, or 3 or more over all six. These gaps are a TEACHING CHOICE, not a published cut-off. */
  function uneven(v) { var r = 0, l = 0, gap = false; v.forEach(function (n, i) { if (i % 2) l += n; else { r += n; if (Math.abs(n - v[i + 1]) >= 2) gap = true; } }); return gap || Math.abs(r - l) >= 3; }
  function Mrc(host, data) {
    var D = data.mmrc, v = [], cur = 0;
    D.presets[0].v.forEach(function (n) { v.push(n, n); });
    host.classList.add('bw', 'rn', 'mk');
    host.innerHTML = '<div class="card bw-sv mk-mr"><div class="mk-mt" aria-live="polite"><b class="n"></b><i aria-hidden="true"><u></u><em></em></i><p></p></div><div class="mk-mg"><div class="h"><span>Tap a box, then a number</span><b>Right</b><b>Left</b></div>' + D.moves.map(function (m, i) { return '<div><span><b>' + esc(m.label) + '</b><small>' + esc(m.how) + '</small></span><button type="button" data-i="' + i * 2 + '"></button><button type="button" data-i="' + (i * 2 + 1) + '"></button></div>'; }).join('') + '</div><div class="mk-pad" role="group" aria-label="Strength 0 to 5">' + D.grades.map(function (g, i) { return '<button type="button" data-g="' + i + '">' + i + '</button>'; }).join('') + '</div><p class="mk-gr" aria-live="polite"></p><div class="mk-pre">' + D.presets.map(function (p, i) { return '<button type="button" data-p="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div></div>' + fine(D.note);
    function paint() {
      var t = total(v), b = uneven(v) ? D.side : D.bands.filter(function (o) { return t < o.under; })[0];
      $('.mk-mr', host).setAttribute('style', sevVars(b.sev)); $('.mk-mt .n', host).innerHTML = t + '<small>/60</small>'; $('.mk-mt u', host).style.width = t / 60 * 100 + '%'; $('.mk-mt p', host).innerHTML = b.text;
      $$('.mk-mg button', host).forEach(function (x) { var i = +x.dataset.i; x.textContent = v[i]; x.className = v[i] < 3 ? 'lo' : v[i] < 5 ? 'mi' : 'hi'; x.setAttribute('aria-pressed', i === cur ? 'true' : 'false'); x.setAttribute('aria-label', D.moves[i >> 1].label + ', ' + (i % 2 ? 'left' : 'right') + ': ' + v[i]); });
      pressed($$('.mk-pad button', host), function (x) { return +x.dataset.g === v[cur]; }); $('.mk-gr', host).innerHTML = '<b>' + v[cur] + ':</b> ' + esc(D.grades[v[cur]]);
    }
    $$('.mk-mg button', host).forEach(function (x) { x.addEventListener('click', function () { cur = +x.dataset.i; paint(); }); });
    $$('.mk-pad button', host).forEach(function (x) { x.addEventListener('click', function () { v[cur] = +x.dataset.g; paint(); }); });
    $$('.mk-pre button', host).forEach(function (x) { x.addEventListener('click', function () { D.presets[+x.dataset.p].v.forEach(function (n, i) { v[i * 2] = v[i * 2 + 1] = n; }); paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 7) msafe: traffic light with five patients */
  function lights(v) {
    var L = [['FiO₂', v.fio2.toFixed(2), v.fio2 < 0.6 ? 'g' : 'y', 'under 0.6'], ['PEEP', v.peep, v.peep < 10 ? 'g' : 'y', 'under 10'], ['SpO₂', v.spo2 + '%', v.spo2 > 90 ? 'g' : 'y', 'over 90%'], ['RR', v.rr, v.rr < 30 ? 'g' : 'y', 'under 30'],
      ['MAP', v.map, v.map >= 65 ? 'g' : 'r', '65 or more'], ['Pressor', { none: 'none', low: 'low, steady', up: 'going up' }[v.press], { none: 'g', low: 'y', up: 'r' }[v.press], 'none'],
      ['ICP', v.icp == null ? 'no monitor' : v.icp, v.icp == null || v.icp <= 22 ? 'g' : 'r', '22 or less'], ['Bleeding', v.bleed ? 'active' : 'none', v.bleed ? 'r' : 'g', 'none']];
    return L.map(function (q) { return { k: q[0], v: q[1], c: q[2], ok: q[3] }; });
  }
  function judge(v) { var L = lights(v).map(function (q) { return q.c; }); return L.indexOf('r') >= 0 ? 'r' : L.indexOf('y') >= 0 ? 'y' : 'g'; }
  var KN = { g: ['Green', 'go'], y: ['Yellow', 'ask first'], r: ['Red', 'not now'] };
  function Safe(host, data) {
    var D = data.msafe, i, ok, first, order;
    host.classList.add('bw', 'rn', 'mk'); host.innerHTML = '<div class="card mk-sf"></div>'; var box = $('.mk-sf', host);
    function start() { i = 0; ok = 0; order = shuffle(D.cases); q(); }
    function q() {
      var c = order[i]; first = true;
      box.innerHTML = '<div class="bw-tr" aria-hidden="true">' + order.map(function (x, n) { return '<i class="' + (n < i ? 'dn' : n === i ? 'on' : '') + '"></i>'; }).join('') + '</div><h3 tabindex="-1">' + (i + 1) + '. ' + esc(c.who) + '</h3><p class="mk-cl">' + c.clue + '</p><div class="mk-li">' + lights(c.v).map(function (l) { return '<div data-c="' + l.c + '"><small>' + l.k + '</small><b>' + esc(l.v) + '</b><em>' + l.ok + '</em></div>'; }).join('') + '</div><div class="mk-tl" role="group" aria-label="Out of bed now?">' + ['g', 'y', 'r'].map(function (k) { return '<button type="button" class="' + k + '" data-k="' + k + '"><b>' + KN[k][0] + '</b><small>' + KN[k][1] + '</small></button>'; }).join('') + '</div><div class="bw-fb" aria-live="polite"></div>';
      $$('.mk-tl button', box).forEach(function (b) { b.addEventListener('click', function () { pick(b, c); }); });
    }
    function pick(b, c) {
      var fb = $('.bw-fb', box), last = i === order.length - 1;
      if (b.dataset.k !== c.a) { first = false; b.disabled = true; b.classList.add('off'); fb.innerHTML = '<div class="bw-out no"><p><b>Look again.</b> ' + c.no + '</p></div>'; return; }
      if (first) ok++;
      $$('.mk-tl button', box).forEach(function (x) { x.disabled = true; if (x !== b) x.classList.add('off'); }); $('.mk-li', box).classList.add('lit');
      fb.innerHTML = '<div class="bw-out ok"><p>' + icon('check') + '<b>' + KN[c.a][0] + '.</b> ' + c.why + '</p><p><b>You do:</b> ' + c.act + '</p></div><button type="button" class="btn bw-nx">' + (last ? 'See the result' : 'Next patient') + icon('right') + '</button>';
      $('.bw-nx', box).addEventListener('click', function () { i++; if (last) fin(); else q(); $('h3', box).focus({ preventScroll: true }); });
    }
    function fin() { box.innerHTML = '<h3 tabindex="-1">' + ok + ' of ' + order.length + ' right on the first try</h3><p>' + D.end + '</p><button type="button" class="btn btn-ghost bw-ag">' + icon('refresh') + 'Play again</button>'; $('.bw-ag', box).addEventListener('click', function () { start(); $('h3', box).focus({ preventScroll: true }); }); }
    start(); if (D.note) host.insertAdjacentHTML('beforeend', fine(D.note));
  }

  /* ------------------------------------------------------------ 8) mladder: seven steps up */
  function stick(n) {
    var c = '#0b2545', h = '#e8590c', s = '', L = function (d, k, w) { return P(d, null, k || c, w || 4); }, bed = '#9fb0c2';
    if (n === 0) s = L('M3 34H41', bed, 5) + C(9, 25, 4.5, c) + L('M15 27H26L36 27') + L('M26 27L31 17L37 26') + L('M34 5L31 14', h) + C(36, 4, 3.5, h);
    if (n === 1) s = L('M3 34H41', bed, 5) + L('M6 34L13 16', bed, 4) + C(16, 11, 4.5, c) + L('M17 17L20 28H37') + L('M18 20L28 23');
    if (n === 2) s = L('M3 26H24', bed, 6) + C(18, 6, 4.5, c) + L('M18 12V22H29V36') + L('M18 15L26 19');
    if (n === 3) s = C(24, 5, 4.5, c) + L('M24 11V23L20 37M24 23L28 37M24 14L15 20') + C(7, 9, 4, h) + L('M7 14V26L4 37M7 26L10 37M7 17L14 20', h);
    if (n === 4) s = L('M10 8V37M10 25H31V37', bed, 5) + C(17, 7, 4.5, c) + L('M17 13V22H30V35') + L('M17 16L27 18');
    if (n === 5) s = C(20, 5, 4.5, c) + L('M20 11V23L20 37M20 23L30 24L29 33M20 14L28 18M20 14L13 19');
    if (n === 6) s = C(17, 5, 4.5, c) + L('M17 11V23L10 37M17 23L25 36M17 14L27 18') + '<rect x="30" y="12" width="12" height="14" rx="2" fill="#fff" stroke="' + h + '" stroke-width="2.500"/>' + L('M36 26V37M31 37H41', h, 2.5) + P('M20 7C26 5 28 10 31 15', null, '#1971c2', 2.5);
    return '<svg viewBox="0 0 44 40" aria-hidden="true">' + s + '</svg>';
  }
  function Ladder(host, data) {
    var D = data.mladder, cur = D.start;
    host.classList.add('bw', 'rn', 'mk');
    host.innerHTML = '<div class="card"><div class="mk-la" role="group" aria-label="Mobility step">' + D.items.map(function (o, i) { return '<button type="button" data-i="' + i + '" aria-label="Step ' + (i + 1) + ': ' + esc(o.label) + '" style="--h:' + i + '">' + stick(i) + '<i>' + (i + 1) + '</i></button>'; }).join('') + '</div><h3 class="mk-lt"></h3><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function paint() { var o = D.items[cur]; pressed($$('.mk-la button', host), function (b) { return +b.dataset.i === cur; }); $$('.mk-la button', host).forEach(function (b) { b.classList.toggle('dn', +b.dataset.i < cur); }); $('.mk-lt', host).textContent = (cur + 1) + '. ' + o.label; $('.bw-rows', host).innerHTML = row(['user', 'Team', o.team]) + row(['tube', 'Lines', o.lines]) + row(['warn', 'Stop', o.stop, 'nv']); }
    $$('.mk-la button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 9) mteam: two bars from one trial */
  function Team(host, data) {
    var D = data.mteam; host.classList.add('bw', 'rn', 'mk');
    host.innerHTML = '<div class="card mk-te"><h3>' + esc(D.title) + '</h3><div class="mk-tg">' + D.bars.map(function (b) { return '<div><b>' + esc(b.label) + '</b>' + [b.a, b.b].map(function (v, i) { return '<div class="b' + i + '"><small>' + esc(D.names[i]) + '</small><i><u style="width:' + (v / b.max * 100).toFixed(1) + '%"></u></i><span>' + v + b.unit + '</span></div>'; }).join('') + '</div>'; }).join('') + '</div><div class="bw-rows">' + row(['scale', '', D.same]) + row(['bolt', '', D.text, 'do']) + '</div></div>';
  }

  [['mskel', Skel], ['mbinder', Binder], ['mfat', Fat], ['mnv', Nv], ['mdays', Days], ['mmrc', Mrc], ['msafe', Safe], ['mladder', Ladder], ['mteam', Team]].forEach(function (q) { S.register(q[0], q[1], q[0]); });
  window.MskUI = { left: left, lights: lights, judge: judge, total: total, uneven: uneven };
})();
