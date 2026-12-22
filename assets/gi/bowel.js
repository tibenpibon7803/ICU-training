/*!
 * BowelUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/gastrointestinal/bowel-emergencies.html and
 * modules/gastrointestinal/gi-surgeries.html. Pure vanilla JS, no dependencies, offline, no sound. All drawings are original sketches.
 * Load after shock.js (cardio.js, lesson.js), before the page data file; css: bowel.css. A component whose data key is missing is skipped.
 * Fields marked (html) may use <b>, <a>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   bwgut    { start, off (html), items:[{id:'block'|'starve'|'hole', label, sub, icon, sev, happens, see, first, fix (html)}] }   one gut, three switches
 *   bwfilm   { pairs:[{label, a:{film, name, sub}, b:{...}, rows:[{label, a (html), b (html)}], foot? (html)}] }
 *              films: small large ileus ogilvie sigmoid cecal
 *   bwcecum  { start (cm), min, max, zones:[{min, sev, tag, text (html)}] (ascending), note? }
 *   bwtypes  { items:[{id:'embolus'|'thrombus'|'vein'|'spasm', label, share, sev, who, clue, fix (html)}], foot? (html) }
 *   bwclock  { stops:[{h, tag, sev, text (html), pain, hard, lact (0-1)}] (ascending h, last = slider end), note? }   play button, no sound
 *   bwair    { upright (html), flat (html), do:[html], dont:[html] }
 *   bwwhich  { kinds:[{id, label, icon}], cases:[{who, clue (html), vit, a (kind id), why (html), act (html), no:{kind: html}}], end (html) }
 *   bwop     { items:[{id:'whipple'|'eso'|'bowel'|'bari'|'liver', label, out (html), leak, watch, never (html)}], labels? }   before / after drawing
 *   bwleak   { start (day), bands:[{id, label, from, to, peak?:[from, to], sev, text (html)}], days:[{max, text (html)}], note? }   day 0-14
 *
 * PUBLIC: window.BowelUI = { zone, active, foldRefs }   foldRefs() puts the reference list behind a button (call after mount)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('BowelUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, lerp = U.lerp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    belly: '<path d="M8 2c0 4-4 6-4 11 0 5 3 8 8 8s8-3 8-8c0-5-4-7-4-11"/><path d="M12 12v2"/>',
    tube: '<path d="M6 2v9a6 6 0 0 0 12 0V8"/><path d="M18 8V3M15 3h6"/>',
    bwhole: '<circle cx="12" cy="12" r="8" stroke-dasharray="38 12"/><path d="M19 5l3-3M20 9h3M15 4l1-3"/>',
    bwtwist: '<path d="M7 3c0 8 10 8 10 16M17 3c0 8-10 8-10 16"/>',
    bwsleep: '<path d="M4 7h7l-7 8h7M14 4h6l-6 7h6"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="M13 8l-3 5 4 3v6M10 13l-3 8M13 8l4 4h3M12 8L8 10v4"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function P(d, fill, stroke, w, x) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + ' ' + (x || '') + '/>'; }
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="bw-t ' + (c || '') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function tubeP(d, w, col, edge) { return P(d, null, edge || '#8a5648', w + 4) + P(d, null, col, w); }
  function fine(t) { return t ? '<p class="bw-fine">' + t + '</p>' : ''; }
  function svg(w, h, lbl, s, c) { return '<svg class="' + (c || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function row(ic, k, t, c) { return '<div class="bw-row ' + (c || '') + '">' + icon(ic) + '<p><b class="bw-k">' + esc(k) + '</b> ' + t + '</p></div>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function zone(zs, v) { var z = zs[0]; zs.forEach(function (q) { if (v >= q.min) z = q; }); return z; }
  function active(b, d) { return d >= b.from && d <= b.to; }

  /* ------------------------------------------------------------ 1) bwgut: one gut, three switches */
  var PINK = '#f3b3a2', COLON = '#e2a184';
  function gut(m) {
    var s = '', dead = m === 'starve', big = m === 'block', hole = m === 'hole';
    s += P('M96 8C60 40 34 96 38 170C42 236 66 276 96 292H264C294 276 318 236 322 170C326 96 300 40 264 8', hole ? '#fbd9cf' : '#fbe6d8', hole ? '#c92a2a' : '#d3a58a', hole ? 5 : 2.5);
    s += P('M54 66Q116 10 180 36Q244 10 306 66', null, '#9c4a2f', 6);
    if (hole) s += P('M66 68Q118 25 178 46Q242 25 294 68Q240 44 180 58Q120 44 66 68Z', '#fff', '#4a90c2', 2);
    // colon
    var co = 'M88 242V138Q88 112 114 112H248Q274 112 274 138V222Q274 250 240 250Q200 250 196 288';
    // stomach
    var st = 'M236 60C262 66 262 100 236 106C216 110 200 98 178 100C170 101 168 92 176 90C200 88 206 84 212 72C216 62 224 58 236 60Z';
    s += P('M232 34C234 46 232 54 230 64', null, '#8a5648', 13) + P('M232 34C234 46 232 54 230 64', null, PINK, 9);
    s += P(st, big ? '#c9d9a0' : PINK, '#8a5648', 2.5, big ? 'transform="translate(-13 -6) scale(1.07)"' : '');
    s += tubeP(co, 15, COLON);
    [[88, 158], [88, 182], [88, 206], [130, 112], [160, 112], [190, 112], [220, 112], [274, 156], [274, 180], [274, 204]].forEach(function (q) { s += q[0] === 88 || q[0] === 274 ? P('M' + (q[0] - 8) + ' ' + q[1] + 'h7', null, '#b0705a', 2) : P('M' + q[0] + ' ' + (q[1] - 8) + 'v7', null, '#b0705a', 2); });
    // small bowel, two parts
    var up = 'M178 95C150 98 136 128 132 142Q130 150 142 150H216Q232 150 232 164Q232 178 216 178H146Q130 178 130 192Q130 206 146 206H184', dn = 'M184 206H216Q232 206 232 219Q232 232 216 232H100';
    var sb = dead ? '#7d4a78' : PINK, ed = dead ? '#4b2547' : '#8a5648';
    s += tubeP(dn, big ? 7 : 13, sb, ed) + tubeP(up, big ? 22 : 13, big ? '#c9d9a0' : sb, ed);
    // artery
    var ok = dead ? '#c4c9d0' : '#d6303b', ar = 'M181 120V214M181 164H212M181 164H152M181 192H212M181 192H152M181 219H206M181 219H156';
    s += P('M181 104V126', null, '#d6303b', 5.5) + P(ar, null, ok, dead ? 2.6 : 3.4);
    if (dead) s += C(181, 129, 8, '#2b0d10', 'stroke="#fff" stroke-width="2"') + T(200, 134, 'clot', 'ha', 'start');
    if (big) {
      s += P('M184 191V221', null, '#c92a2a', 7) + '<g class="bw-up">' + P('M232 24V6M225 13l7-8 7 8', null, '#5c7a1f', 4.5) + '</g>' + T(252, 24, 'vomit', 'ha', 'start') + P('M196 214l34 34', null, '#0b2545', 1.5) + T(232, 266, 'band or lump', 'ha');
      [[150, 150], [196, 150], [205, 178], [150, 178], [154, 206]].forEach(function (q, i) { s += '<g class="bw-bub" style="animation-delay:' + i * 0.35 + 's">' + C(q[0], q[1], 3.6, '#fff', 'opacity=".85"') + '</g>'; });
    }
    if (hole) {
      s += C(232, 165, 7, '#3c1d12') + '<g class="bw-leak">' + [[246, 172, 5], [252, 186, 6], [244, 200, 5], [254, 210, 4], [240, 190, 4]].map(function (q) { return C(q[0], q[1], q[2], '#8a7a1e'); }).join('') + '</g>';
      s += '<g class="bw-bubs">' + [[244, 148, 4], [252, 126, 3.4], [292, 96, 4], [296, 80, 3.4]].map(function (q) { return C(q[0], q[1], q[2], '#fff', 'stroke="#4a90c2" stroke-width="1.6"'); }).join('') + '</g>' + T(120, 84, 'free air', 'ha b') + P('M130 72l10-18', null, '#1864ab', 2) + T(284, 262, 'leak', 'ha r') + P('M280 246l-22-32', null, '#c92a2a', 2);
    }
    return svg(360, 298, { block: 'Gut with a block in the small bowel: swollen above the block, flat below it.', starve: 'Gut with a clot in its artery: the small bowel turns purple.', hole: 'Gut with a hole: stool leaks out and free air collects under the diaphragm.' }[m] || 'Healthy gut with open tube, blood supply and closed wall.', s, 'bw-gut');
  }
  function Gut(host, data) {
    var D = data.bwgut, cur = D.start;
    host.classList.add('bw');
    host.innerHTML = '<div class="card bw-two"><div><div class="bw-sw" role="group" aria-label="Switch a problem on or off">' + D.items.map(function (o) { return '<button type="button" data-id="' + o.id + '" style="' + sevVars(o.sev) + '"><i></i><b>' + esc(o.label) + '</b><small>' + esc(o.sub) + '</small></button>'; }).join('') + '</div><div class="bw-fig"></div></div><div class="bw-rows" aria-live="polite"></div></div>';
    function paint() {
      var o = D.items.filter(function (q) { return q.id === cur; })[0];
      $('.bw-fig', host).innerHTML = gut(cur);
      pressed($$('.bw-sw button', host), function (b) { return b.dataset.id === cur; });
      $('.bw-rows', host).innerHTML = o ? row(o.icon, 'Inside:', o.happens) + row('eye', 'You see:', o.see) + row('bolt', 'Do first:', o.first, 'do') + row('scalpel', 'The fix:', o.fix) : '<div class="bw-row do">' + icon('check') + '<p>' + D.off + '</p></div>';
    }
    $$('.bw-sw button', host).forEach(function (b) { b.addEventListener('click', function () { cur = cur === b.dataset.id ? '' : b.dataset.id; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 2) bwfilm: two drawn X-rays side by side */
  var FN = 0;
  function gasLoop(x, y, w, h, folds) {   // arch filled with gas, fluid under a flat line
    var id = 'bwf' + (++FN), d = 'M' + x + ' ' + (y + h) + 'V' + (y + h * 0.5) + 'Q' + x + ' ' + y + ' ' + (x + w / 2) + ' ' + y + 'T' + (x + w) + ' ' + (y + h * 0.5) + 'V' + (y + h) + 'Q' + (x + w / 2) + ' ' + (y + h + 9) + ' ' + x + ' ' + (y + h) + 'Z', s = '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h + 10) + '" fill="#11161d"/>';
    if (folds) for (var i = 1; i < folds; i++) s += P('M' + (x + w * i / folds) + ' ' + y + 'v' + h, null, '#aeb9c4', 1.6);
    s += '<rect x="' + x + '" y="' + (y + h * 0.68) + '" width="' + w + '" height="' + h + '" fill="#a9b4bf"/></g>' + P(d, null, '#d5dde5', 2);
    return s + P('M' + (x + 2) + ' ' + (y + h * 0.68) + 'h' + (w - 4), null, '#ffd43b', 2.4);
  }
  function colonGas(d, w, notch) { return P(d, null, '#d5dde5', w + 4) + P(d, null, '#11161d', w) + notch.map(function (q) { return P(q, null, '#d5dde5', 2.6); }).join(''); }
  var FILM = {
    small: ['Small bowel blocked: stacked loops in the middle, folds run all the way across, flat fluid levels, no gas in the colon', function () { return gasLoop(38, 34, 58, 30, 8) + gasLoop(62, 72, 58, 30, 8) + gasLoop(34, 110, 62, 30, 8); }],
    large: ['Large bowel blocked: a wide frame around the edge, folds only part of the way across, empty after the block', function () {
      return colonGas('M34 132V60Q34 40 54 40H110Q128 40 128 58V96', 22, ['M23 76h12', 'M45 92H34', 'M23 108h12', 'M62 29v12', 'M80 51V40', 'M98 29v12', 'M139 74h-12']) + P('M118 108h20M118 116h20', null, '#ff6b6b', 5) + T(110, 132, 'block', 'w');
    }],
    ileus: ['Ileus: a bit of gas everywhere, small and large bowel, down to the rectum', function () {
      return colonGas('M30 128V54Q30 40 44 40H114Q128 40 128 54V120Q126 136 104 138Q86 140 82 156', 11, []) + gasLoop(48, 62, 46, 22, 6) + gasLoop(60, 98, 46, 22, 6);
    }],
    ogilvie: ['Ogilvie: the right colon and cecum are very wide, but there is no lump', function () {
      return C(37, 126, 24, '#d5dde5') + colonGas('M37 126V58Q37 40 56 40H112Q128 40 128 56V104', 20, ['M27 76h11', 'M47 94H36', 'M66 30v11', 'M88 50V39', 'M108 30v11']) + C(37, 126, 21, '#11161d') + P('M128 114Q126 136 104 140Q88 142 84 154', null, '#d5dde5', 8) + P('M128 114Q126 136 104 140Q88 142 84 154', null, '#11161d', 5) + P('M19 126h36M24 121l-5 5 5 5M50 121l5 5-5 5', null, '#ffd43b', 2.4) + T(94, 124, 'cecum', 'w');
    }],
    sigmoid: ['Sigmoid volvulus: one huge bent loop rises from the pelvis like a coffee bean', function () {
      return P('M84 146C40 128 22 70 52 38C70 20 98 20 116 38C146 70 126 128 88 146Z', '#11161d', '#d5dde5', 3) + P('M86 144C80 108 80 78 84 52', null, '#d5dde5', 5) + P('M74 146l22 10M96 146l-22 10', null, '#ff6b6b', 4);
    }],
    cecal: ['Cecal volvulus: one large round gas bubble away from its usual place, small bowel loops beside it', function () {
      return P('M66 66C64 34 98 22 122 36C144 50 142 92 118 102C94 110 68 98 66 66Z', '#11161d', '#d5dde5', 3) + P('M68 60h16M140 66h-14M100 106V94', null, '#d5dde5', 2.6) + gasLoop(28, 92, 40, 20, 6) + gasLoop(52, 122, 40, 18, 6) + P('M56 82l14 10M70 80l-12 14', null, '#ff6b6b', 4);
    }]
  };
  function film(k) {
    var s = '<rect width="160" height="166" rx="10" fill="#3d4854"/>' + P('M80 8V150', null, '#6b7885', 15, 'opacity=".75"');
    for (var i = 0; i < 8; i++) s += P('M72 ' + (22 + i * 17) + 'h16', null, '#4a5561', 2);
    s += P('M22 146C30 122 58 128 66 150M138 146C130 122 102 128 94 150', null, '#7d8a97', 7, 'opacity=".6"');
    return svg(160, 166, FILM[k][0], s + FILM[k][1](), 'bw-film');
  }
  function Film(host, data) {
    var D = data.bwfilm, cur = 0;
    host.classList.add('bw');
    host.innerHTML = '<div class="card"><div class="bw-tabs" style="--n:' + D.pairs.length + '" role="group" aria-label="Compare">' + D.pairs.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="bw-cmp" aria-live="polite"></div></div>';
    function paint() {
      var p = D.pairs[cur];
      pressed($$('.bw-tabs button', host), function (b) { return +b.dataset.i === cur; });
      function col(q) { return '<figure>' + film(q.film) + '<figcaption><b>' + esc(q.name) + '</b><small>' + esc(q.sub) + '</small></figcaption></figure>'; }
      $('.bw-cmp', host).innerHTML = '<div class="bw-2">' + col(p.a) + col(p.b) + '</div><dl class="bw-dl">' + p.rows.map(function (r) { return '<div><dt>' + esc(r.label) + '</dt><dd>' + r.a + '</dd><dd>' + r.b + '</dd></div>'; }).join('') + '</dl>' + fine(p.foot);
    }
    $$('.bw-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) bwcecum: how wide is the cecum? */
  function Cecum(host, data) {
    var D = data.bwcecum, v = D.start, id = uid('cc');
    host.classList.add('bw');
    host.innerHTML = '<div class="card bw-sv bw-cec"><div class="bw-ct"></div><div><div class="bw-sl"><label for="' + id + '">How wide is the cecum?</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="' + D.min + '" max="' + D.max + '" step="1" value="' + v + '"></div><p class="bw-say" aria-live="polite"></p></div></div>' + fine(D.note);
    function paint() {
      var z = zone(D.zones, v), r = v * 3.05, col = S.SEV[z.sev];
      $('.bw-cec', host).setAttribute('style', sevVars(z.sev));
      $('.bw-ct', host).innerHTML = svg(110, 118, 'Cecum ' + v + ' cm wide', P('M56 58V4', null, '#8a5648', 26) + P('M56 58V4', null, COLON, 21) + C(56, 66, r.toFixed(1), COLON, 'stroke="' + col + '" stroke-width="' + (6.5 - v * 0.28).toFixed(1) + '"') + P('M' + (56 - r + 4) + ' 66H' + (52 + r), null, '#0b2545', 2) + T(56, 60, v + ' cm', 'ha'));
      $('output', host).innerHTML = v + ' <small>cm</small>'; $('#' + id, host).setAttribute('aria-valuetext', v + ' centimeters, ' + z.tag);
      $('.bw-say', host).innerHTML = '<b class="bw-sevt">' + esc(z.tag) + '</b> ' + z.text;
    }
    $('#' + id, host).addEventListener('input', function () { v = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) bwtypes: four ways to starve the bowel */
  function vessels(k) {
    var bow = { embolus: '#8d5583', thrombus: '#7d4a78', vein: '#8f3f5e', spasm: '#b98aa6' }[k], s = '';
    s += P('M38 6V174', null, '#8f1d26', 30) + P('M38 6V174', null, '#d6303b', 25) + T(38, 100, 'aorta', 'w v');
    var bowel = 'M286 24C326 34 300 58 322 72C344 88 306 100 322 118C338 138 304 146 292 160';
    s += tubeP(bowel, 19, bow, '#4b2547');
    var art = k === 'embolus' ? '#c4c9d0' : k === 'thrombus' ? '#c4c9d0' : '#d6303b', thin = k === 'spasm';
    var br = 'M190 66C220 56 250 34 280 26M190 66C230 70 260 74 304 76M190 66C216 84 250 112 306 118';
    s += P(br, null, art, thin ? 1.8 : 4.4, thin ? 'stroke-dasharray="7 4"' : '') + P('M50 46C100 40 150 50 190 66', null, k === 'thrombus' ? '#c4c9d0' : '#d6303b', thin ? 5 : 11);
    var ve = k === 'vein' ? '#3b5bdb' : '#8ea2e0', bl = k === 'vein' ? 9 : 5;
    s += P('M300 142C260 146 226 136 196 138C150 140 110 152 74 168', null, ve, bl) + T(120, 174, 'vein', 'sm');
    s += T(96, 32, 'gut artery', 'sm');
    if (k === 'embolus') s += C(189, 66, 10, '#2b0d10', 'stroke="#fff" stroke-width="2"') + '<g class="bw-fly">' + C(60, 45, 5, '#2b0d10') + '</g>' + T(186, 98, 'clot lands here', 'ha');
    if (k === 'thrombus') s += P('M50 36C64 36 78 38 90 40L88 54C74 52 62 52 50 54Z', '#f2c94c', '#8a6500', 2) + C(94, 47, 7, '#2b0d10', 'stroke="#fff" stroke-width="2"') + T(124, 80, 'old plaque closes', 'ha');
    if (k === 'vein') s += C(196, 138, 11, '#1c1440', 'stroke="#fff" stroke-width="2"') + T(196, 122, 'clot in the way out', 'ha');
    if (k === 'spasm') s += P('M150 26v12M144 33l6 7 6-7M150 80V68M144 73l6-7 6 7M232 26v10M226 31l6 7 6-7M238 112V100M232 105l6-7 6 7', null, '#0b2545', 3) + T(140, 112, 'open, but squeezed', 'ha');
    return svg(350, 180, { embolus: 'A clot from the heart sits in the gut artery.', thrombus: 'Plaque and clot close the start of the gut artery.', vein: 'A clot blocks the vein that drains the bowel.', spasm: 'No clot: the arteries are squeezed narrow.' }[k], s);
  }
  function Types(host, data) {
    var D = data.bwtypes, cur = 0;
    host.classList.add('bw');
    host.innerHTML = '<div class="card bw-two"><div><div class="bw-tabs" style="--n:' + D.items.length + '" role="group" aria-label="Cause">' + D.items.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + esc(p.label) + '<small>' + esc(p.share) + '</small></button>'; }).join('') + '</div><div class="bw-fig"></div></div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.foot);
    function paint() {
      var o = D.items[cur];
      pressed($$('.bw-tabs button', host), function (b) { return +b.dataset.i === cur; });
      $('.bw-fig', host).innerHTML = vessels(o.id);
      $('.bw-rows', host).innerHTML = row('user', 'Who:', o.who) + row('eye', 'Clue:', o.clue) + row('bolt', 'Plan:', o.fix, 'do');
    }
    $$('.bw-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) bwclock: hours without blood */
  function hex(a, b, t) { function q(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); } var x = q(a), y = q(b); return 'rgb(' + x.map(function (v, i) { return Math.round(lerp(v, y[i], t)); }).join(',') + ')'; }
  function Clock(host, data) {
    var D = data.bwclock, max = D.stops[D.stops.length - 1].h, h = 0, tm = null, id = uid('ck');
    host.classList.add('bw');
    host.innerHTML = '<div class="card bw-sv bw-clk"><div class="bw-sl"><label for="' + id + '">Hours without blood</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="' + max + '" step="0.5" value="0"></div><div class="bw-ck2"><div class="bw-ckf"></div><div class="bw-ms">' + [['pain', 'Pain'], ['hard', 'Hard belly'], ['lact', 'Lactate']].map(function (m) { return '<p><span>' + m[1] + '</span><i><u data-k="' + m[0] + '"></u></i></p>'; }).join('') + '<button type="button" class="btn bw-pl">' + icon('play') + '<span>Play</span></button></div></div><p class="bw-say" aria-live="polite"></p></div>' + fine(D.note);
    function val(k) { var a = D.stops[0], b = a, i; for (i = 0; i < D.stops.length; i++) { if (D.stops[i].h <= h) { a = D.stops[i]; b = D.stops[i + 1] || a; } } return a === b ? a[k] : lerp(a[k], b[k], (h - a.h) / (b.h - a.h)); }
    var last = null;
    function paint() {
      var z = D.stops[0], t = h / max; D.stops.forEach(function (q) { if (h >= q.h) z = q; });
      var col = t < 0.5 ? hex('#f3b3a2', '#8d4f86', t * 2) : hex('#8d4f86', '#2f2230', (t - 0.5) * 2), hole = h >= max - 4, d = 'M22 34H118Q140 34 140 54Q140 74 118 74H42Q22 74 22 94Q22 114 42 114H142';
      $('.bw-ckf', host).innerHTML = svg(164, 134, 'Bowel after ' + h + ' hours without blood', tubeP(d, 22 + 6 * t, col, '#3a1d33') + (t < 0.5 ? P('M34 30H112M50 70h64M50 110h84', null, '#fff', 3, 'opacity="' + (0.7 - 1.4 * t).toFixed(2) + '"') : '') + (hole ? C(100, 114, 6, '#fff', 'stroke="#c92a2a" stroke-width="3"') + C(104, 128, 4, '#8a7a1e') + C(94, 130, 3, '#8a7a1e') : ''));
      $('output', host).innerHTML = (h % 1 ? h.toFixed(1) : h) + ' <small>h</small>'; $('#' + id, host).value = h; $('#' + id, host).setAttribute('aria-valuetext', h + ' hours, ' + z.tag);
      $$('.bw-ms u', host).forEach(function (u) { var x = val(u.dataset.k); u.style.width = Math.round(x * 100) + '%'; u.style.background = x > 0.66 ? '#c92a2a' : x > 0.33 ? '#f08c00' : '#2f9e44'; });
      if (z !== last) { last = z; $('.bw-clk', host).setAttribute('style', sevVars(z.sev)); $('.bw-say', host).innerHTML = '<b class="bw-sevt">' + esc(z.tag) + '</b> ' + z.text; }
    }
    function stop() { if (tm) clearInterval(tm); tm = null; $('.bw-pl span', host).textContent = h >= max ? 'Replay' : 'Play'; }
    $('.bw-pl', host).addEventListener('click', function () {
      if (tm) { stop(); return; }
      if (h >= max) h = 0;
      if (U.reduced()) { var n = D.stops.filter(function (q) { return q.h > h; })[0]; h = n ? n.h : 0; paint(); return; }
      $('span', this).textContent = 'Pause';
      tm = setInterval(function () { h = Math.min(max, h + 0.5); paint(); if (h >= max) stop(); }, 260);
    });
    $('#' + id, host).addEventListener('input', function () { h = +this.value; if (tm) stop(); paint(); if (h >= max) stop(); });
    paint();
  }

  /* ------------------------------------------------------------ 6) bwair: free air shows when you sit the patient up */
  function chest(up) {
    var s = '<rect width="200" height="150" rx="10" fill="#3d4854"/>';
    s += P('M20 96C18 46 48 12 78 12C88 30 88 70 86 92Q56 62 20 96ZM180 96C182 46 152 12 122 12C112 30 112 70 114 92Q146 66 180 96Z', '#151b22', '#8b98a5', 2);
    for (var i = 0; i < 4; i++) s += P('M26 ' + (40 + i * 15) + 'Q56 ' + (22 + i * 15) + ' 84 ' + (34 + i * 15) + 'M174 ' + (40 + i * 15) + 'Q144 ' + (22 + i * 15) + ' 116 ' + (34 + i * 15), null, '#5f6c79', 2.4);
    s += P('M88 20h24V88C124 96 120 112 100 112S82 108 88 88Z', '#c3ccd5') ;
    s += P('M16 150V112Q56 78 98 108V150Z', '#b3bec9') + P('M102 150V110Q146 82 184 112V150Z', '#8f9ba7');
    if (up) s += P('M20 104Q56 68 96 102Q56 86 20 104Z', '#0a0e12', '#fff', 1.6) + P('M108 104Q146 74 180 106Q146 90 108 104Z', '#0a0e12', '#fff', 1.6);
    s += P('M18 100Q56 64 98 100M104 102Q146 70 182 102', null, '#eef2f6', 3);
    if (up) s += P('M58 128V92M52 99l6-8 6 8', null, '#ffd43b', 4) + T(60, 142, 'black air', 'w');
    else s += T(100, 138, 'air hides in front', 'w');
    return svg(200, 150, up ? 'Chest X-ray sketch, sitting up: a black air crescent between diaphragm and liver.' : 'Chest X-ray sketch, lying flat: no crescent, the air is spread out in front.', s);
  }
  function Air(host, data) {
    var D = data.bwair, up = true;
    host.classList.add('bw');
    host.innerHTML = '<div class="card bw-two"><div><div class="bw-tabs" style="--n:2" role="group" aria-label="Position"><button type="button" data-u="1">Sitting up</button><button type="button" data-u="">Lying flat</button></div><div class="bw-ck2"><div class="bw-fig"></div><p class="bw-airt" aria-live="polite"></p></div></div><div class="bw-dd"><ul class="ok">' + D.do.map(function (x) { return '<li>' + icon('check') + '<span>' + x + '</span></li>'; }).join('') + '</ul><ul class="no">' + D.dont.map(function (x) { return '<li>' + icon('x') + '<span>' + x + '</span></li>'; }).join('') + '</ul></div></div>';
    function paint() { pressed($$('.bw-tabs button', host), function (b) { return !!b.dataset.u === up; }); $('.bw-fig', host).innerHTML = chest(up); $('.bw-airt', host).innerHTML = up ? D.upright : D.flat; }
    $$('.bw-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { up = !!b.dataset.u; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 7) bwwhich: six patients */
  function Which(host, data) {
    var D = data.bwwhich, i, ok, first, order;
    host.classList.add('bw', 'bw-wh'); host.innerHTML = '<div class="card"></div>';
    var box = $('.card', host);
    function start() { i = 0; ok = 0; order = shuffle(D.cases.map(function (c, n) { return n; })); q(); }
    function q() {
      var c = D.cases[order[i]]; first = true;
      box.innerHTML = '<div class="bw-tr" aria-hidden="true">' + D.cases.map(function (x, n) { return '<i class="' + (n < i ? 'dn' : n === i ? 'on' : '') + '"></i>'; }).join('') + '</div><h3 tabindex="-1">' + (i + 1) + '. ' + esc(c.who) + '</h3><p>' + c.clue + '</p><p class="bw-vit">' + icon('pulse') + '<span>' + esc(c.vit) + '</span></p><div class="bw-ks" role="group" aria-label="Which one?">' +
        D.kinds.map(function (k) { return '<button type="button" data-k="' + k.id + '">' + icon(k.icon) + '<span>' + esc(k.label) + '</span></button>'; }).join('') + '</div><div class="bw-fb" aria-live="polite"></div>';
      $$('.bw-ks button', box).forEach(function (b) { b.addEventListener('click', function () { pick(b, c); }); });
    }
    function pick(b, c) {
      var k = b.dataset.k, fb = $('.bw-fb', box);
      if (k !== c.a) { first = false; b.disabled = true; b.classList.add('no'); fb.innerHTML = '<div class="bw-out no"><p><b>Look again.</b> ' + c.no[k] + '</p></div>'; return; }
      if (first) ok++;
      $$('.bw-ks button', box).forEach(function (x) { x.disabled = true; }); b.classList.add('yes');
      var last = i === D.cases.length - 1;
      fb.innerHTML = '<div class="bw-out ok"><p><b>Yes.</b> ' + c.why + '</p><p>' + icon('bolt') + '<span><b>First:</b> ' + c.act + '</span></p></div><button type="button" class="btn bw-nx">' + (last ? 'See result' : 'Next patient') + icon('right') + '</button>';
      $('.bw-nx', box).addEventListener('click', function () { i++; if (last) end(); else q(); $('h3', box).focus({ preventScroll: true }); });
    }
    function end() {
      box.innerHTML = '<h3 tabindex="-1">' + ok + ' of ' + D.cases.length + ' right on the first try</h3><p>' + D.end + '</p><button type="button" class="btn btn-ghost bw-ag">' + icon('refresh') + 'Play again</button>';
      $('.bw-ag', box).addEventListener('click', function () { start(); $('h3', box).focus({ preventScroll: true }); });
    }
    start();
  }

  /* ------------------------------------------------------------ 8) bwop: before and after the operation */
  var LIV = '#a5513f', PAN = '#efc46a', BIL = '#5f8a2f', JEJ = '#e9a08e', OUT = '#c92a2a';
  function stitch(x, y, n) { return '<g>' + C(x, y, 11, '#fff', 'stroke="#c92a2a" stroke-width="3"') + '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" class="bw-t r">' + n + '</text></g>'; }
  function cut(d, w) { return P(d, null, '#fff', w + 5) + P(d, null, OUT, w, 'stroke-dasharray="7 7"'); }
  var STO = 'M196 36C236 28 262 58 252 96C246 124 214 134 186 124L180 112C204 108 214 94 208 76C202 60 196 52 196 36Z';
  var ES = 'M196 4V38', LV = 'M36 60C60 22 140 20 184 42C172 74 120 84 84 98C56 106 32 96 36 60Z', PA = 'M136 138C170 128 220 140 286 118C296 132 286 148 262 152C222 160 170 164 140 176C128 168 128 146 136 138Z', DU = 'M182 118C150 112 122 122 118 142C114 168 122 190 152 194';
  var OPS = {
    whipple: { b: function () {
      return P(LV, LIV, '#6d3226', 2) + P(PA, PAN, '#a87d22', 2) + P('M136 138C150 132 170 134 184 136L178 162C160 166 150 172 140 176C128 168 128 146 136 138Z', '#f6d7a0', OUT, 3, 'stroke-dasharray="6 5"') + tubeP(ES, 9, PINK) + P(STO, PINK, '#8a5648', 2.5) + cut(DU, 14) + P(DU, null, '#f3b3a2', 9) + tubeP('M152 194C200 200 240 190 262 206C280 222 220 232 150 226', 12, JEJ) +
        P('M118 84C120 104 132 118 132 142', null, BIL, 5) + P('M104 84c-10 6-12 22-2 26s16-10 12-22z', BIL, OUT, 3, 'stroke-dasharray="5 4"') + C(152, 152, 9, '#4a2b1a') + T(76, 158, 'tumor', 'ha') + P('M98 154h42', null, '#0b2545', 1.5) + T(64, 66, 'liver', 'w') + T(240, 144, 'pancreas', '') + T(230, 88, 'stomach', '');
    }, a: function () {
      return P(LV, LIV, '#6d3226', 2) + P('M196 138C230 138 250 132 286 118C296 132 286 148 262 152C240 158 216 160 196 160Z', PAN, '#a87d22', 2) + tubeP(ES, 9, PINK) + P(STO, PINK, '#8a5648', 2.5) +
        tubeP('M190 150H132C104 150 96 122 116 116M132 150C96 156 92 196 130 200C172 204 196 190 200 176M130 200C180 214 240 200 262 214', 12, JEJ) + tubeP('M186 122C214 140 214 164 200 182', 12, JEJ) + P('M118 84V110', null, BIL, 6) + stitch(192, 150, 1) + stitch(118, 112, 2) + stitch(188, 122, 3) + T(250, 144, 'pancreas', '') + T(64, 66, 'liver', 'w');
    }, cap: '1 pancreas · 2 bile duct · 3 stomach, all joined to small bowel' },
    eso: { b: function () {
      return P('M60 128Q120 92 178 116Q240 92 300 128', null, '#9c4a2f', 6) + T(70, 146, 'diaphragm', '') + P('M178 4V122', null, '#8a5648', 15) + P('M178 4V122', null, PINK, 11) + cut('M178 34V116', 11) + C(178, 84, 9, '#4a2b1a') + T(214, 88, 'tumor', 'ha') + P(STO, PINK, '#8a5648', 2.5, 'transform="translate(-18 84)"') + T(212, 176, 'stomach', '') + tubeP('M166 200C140 210 150 226 190 224', 11, JEJ) + T(118, 22, 'throat', '');
    }, a: function () {
      return P('M60 128Q120 92 166 114M194 114Q240 92 300 128', null, '#9c4a2f', 6) + T(70, 146, 'diaphragm', '') + tubeP('M178 4V34', 11, PINK) + P('M168 40H192C200 80 198 130 196 170C194 196 180 206 166 204L160 192C172 188 172 176 170 150C168 110 164 70 168 40Z', PINK, '#8a5648', 2.5) + tubeP('M164 200C140 210 150 226 190 224', 11, JEJ) + stitch(180, 38, 1) + T(214, 66, 'stomach,', 'ha', 'start') + T(214, 82, 'now a tube', 'ha', 'start') + T(118, 22, 'throat', '') + P('M184 4C186 60 184 120 182 150', null, '#1971c2', 3.4) + T(214, 24, 'NG tube', 'ha b', 'start');
    }, cap: '1 the new join, high in the chest or in the neck' },
    bowel: { b: function () {
      var c = 'M92 190V66Q92 40 118 40H232Q258 40 258 66V168Q258 200 224 202Q186 204 182 226';
      return tubeP('M116 96H214Q232 96 232 110T214 124H134Q118 124 118 138T134 152H214Q232 152 232 166T214 180H100', 13, PINK) + tubeP(c, 17, COLON) + cut('M258 84V140', 17) + C(258, 112, 9, '#4a2b1a') + T(290, 116, 'tumor', 'ha');
    }, a: function () {
      return tubeP('M116 96H206Q222 96 222 110T206 124H134Q118 124 118 138T134 152H206Q222 152 222 166T206 180H100', 13, PINK) + tubeP('M92 190V66Q92 40 118 40H222Q248 40 248 66V168Q248 200 216 202Q186 204 182 226', 17, COLON) + stitch(248, 112, 1) + C(56, 150, 17, '#d9434e', 'stroke="#8a1f28" stroke-width="2.5"') + C(56, 150, 5, '#8a1f28') + T(56, 184, 'or a stoma', 'ha');
    }, cap: '1 the ends are sewn together, or the bowel opens on the skin' },
    bari: { b: function () {
      return tubeP(ES, 9, PINK) + P(STO, PINK, '#8a5648', 2.5) + tubeP(DU + 'C200 200 240 190 262 206', 12, JEJ) + P('M204 40C214 62 220 96 186 122', null, OUT, 3.5, 'stroke-dasharray="7 6"') + T(284, 78, 'taken out', 'ha r') + P('M262 80l-18 4', null, OUT, 2) + T(230, 156, 'sleeve: cut here', 'ha');
    }, a: function () {
      return '<g transform="translate(-86 0)">' + tubeP(ES, 9, PINK) + P('M196 36C210 34 216 48 218 70C220 100 210 124 186 124L180 112C200 106 202 90 200 70Z', PINK, '#8a5648', 2.5) + P('M213 42C222 70 222 100 206 120', null, OUT, 3, 'stroke-dasharray="4 4"') + tubeP('M182 118C150 112 134 122 132 142C130 168 140 190 162 194', 11, JEJ) + '</g>' + T(94, 224, 'SLEEVE', '') +
        '<g transform="translate(74 0)">' + tubeP(ES, 9, PINK) + P('M188 36H206C212 46 208 58 197 60S184 48 188 36Z', PINK, '#8a5648', 2.5) + P('M216 60C244 58 256 74 248 100C242 122 214 130 190 122L186 112C206 106 212 94 210 78Z', '#e3cfc6', '#a08478', 2) + tubeP('M184 118C160 114 146 124 144 142C142 162 160 172 180 170', 9, '#e3cfc6', '#a08478') + tubeP('M197 66C176 84 172 110 180 140V206', 11, JEJ) + stitch(197, 66, 1) + stitch(180, 170, 2) + '</g>' + T(262, 224, 'BYPASS', '') + P('M172 20V210', null, '#d9e2ec', 2);
    }, cap: 'Sleeve: one long staple line. Bypass: joins 1 and 2' },
    liver: { b: function () {
      return P('M46 100C70 30 200 20 306 74C300 118 230 128 176 150C120 176 34 170 46 100Z', LIV, '#6d3226', 2.5) + C(108, 104, 15, '#3a1a12') + T(108, 82, 'tumor', 'w') + P('M168 40C160 80 164 116 170 154', null, '#fff', 4, 'stroke-dasharray="7 6"') + P('M176 150C176 172 178 186 180 210', null, BIL, 7) + T(204, 200, 'bile duct', 'ha', 'start');
    }, a: function () {
      return P('M46 100C70 30 200 20 306 74C300 118 230 128 176 150C120 176 34 170 46 100Z', 'none', '#c9b4aa', 2.5, 'stroke-dasharray="6 6"') + P('M168 38C214 34 262 48 306 74C300 118 230 128 176 150L170 152C164 116 160 80 168 38Z', LIV, '#6d3226', 2.5) + P('M166 40C158 80 162 116 170 152', null, '#d6303b', 6, 'stroke-dasharray="3 7"') + C(150, 78, 5, '#d6303b') + C(144, 104, 5, BIL) + C(152, 126, 4, '#d6303b') + T(98, 100, 'gone', '') + T(236, 92, 'does all the work', 'w') + P('M176 150C176 172 178 186 180 210', null, BIL, 7) + T(92, 152, 'raw edge can leak', 'ha r');
    }, cap: 'No bowel join. The raw edge can bleed or leak bile' }
  };
  function Op(host, data) {
    var D = data.bwop, cur = 0, aft = false;
    host.classList.add('bw');
    host.innerHTML = '<div class="card bw-two"><div><div class="bw-tabs bw-ops" role="group" aria-label="Operation">' + D.items.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="bw-ba" role="group" aria-label="Before or after"><button type="button" data-a="">Before</button><button type="button" data-a="1">After</button></div><div class="bw-fig"></div><p class="bw-cap"></p></div><div class="bw-rows" aria-live="polite"></div></div>';
    function paint() {
      var o = D.items[cur], q = OPS[o.id];
      pressed($$('.bw-ops button', host), function (b) { return +b.dataset.i === cur; }); pressed($$('.bw-ba button', host), function (b) { return !!b.dataset.a === aft; });
      $('.bw-fig', host).innerHTML = svg(350, 232, o.label + (aft ? ', after the operation' : ', before: dashes show what comes out'), aft ? q.a() : q.b());
      $('.bw-cap', host).textContent = aft ? q.cap : (o.id === 'liver' ? 'Dashed line: the cut' : 'Red dashes: what comes out');
      $('.bw-rows', host).innerHTML = row('scalpel', 'Out:', o.out) + row('warn', 'Fear:', o.leak) + row('eye', 'Watch:', o.watch) + row('block', 'Never:', o.never, 'nv');
    }
    $$('.bw-ops button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    $$('.bw-ba button', host).forEach(function (b) { b.addEventListener('click', function () { aft = !!b.dataset.a; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 9) bwleak: what goes wrong on which day */
  function Leak(host, data) {
    var D = data.bwleak, d = D.start, sel = null, id = uid('lk'), N = 14;
    host.classList.add('bw');
    host.innerHTML = '<div class="card"><div class="bw-sl"><label for="' + id + '">Day after surgery</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="' + N + '" step="1" value="' + d + '"></div><div class="bw-gt" role="group" aria-label="Problems by day"><i class="bw-cur" aria-hidden="true"></i>' + D.bands.map(function (b, i) {
      var pk = b.peak ? '<u style="left:' + (b.peak[0] - b.from) / (b.to - b.from + 1) * 100 + '%;width:' + (b.peak[1] - b.peak[0] + 1) / (b.to - b.from + 1) * 100 + '%"></u>' : '';
      return '<button type="button" data-i="' + i + '" style="' + sevVars(b.sev) + '"><span class="bw-gl">' + esc(b.label) + '</span><span class="bw-gb" aria-hidden="true"><i style="left:' + b.from / (N + 1) * 100 + '%;width:' + (b.to - b.from + 1) / (N + 1) * 100 + '%">' + pk + '</i></span></button>';
    }).join('') + '</div><div class="bw-out bw-lo" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      $('output', host).innerHTML = '<small>day</small> ' + d; $('#' + id, host).setAttribute('aria-valuetext', 'day ' + d);
      $('.bw-gt', host).style.setProperty('--d', (d + 0.5) / (N + 1));
      $$('.bw-gt button', host).forEach(function (b, i) { b.classList.toggle('on', active(D.bands[i], d)); b.setAttribute('aria-pressed', sel === i ? 'true' : 'false'); });
      var o = $('.bw-lo', host);
      if (sel != null) { var q = D.bands[sel]; o.setAttribute('style', sevVars(q.sev)); o.innerHTML = '<p><b class="bw-sevt">' + esc(q.label) + '.</b> ' + q.text + '</p>'; }
      else { var y = D.days.filter(function (q) { return d <= q.max; })[0]; o.setAttribute('style', sevVars('info')); o.innerHTML = '<p>' + y.text + '</p>'; }
    }
    $('#' + id, host).addEventListener('input', function () { d = +this.value; sel = null; paint(); });
    $$('.bw-gt button', host).forEach(function (b, i) { b.addEventListener('click', function () { sel = sel === i ? null : i; paint(); }); });
    paint();
  }

  function foldRefs() {
    var ul = $('.refs ul'); if (!ul) return;
    var d = document.createElement('details'), m = document.createElement('summary'); d.className = 'bw-refs';
    m.textContent = 'Show the ' + ul.children.length + ' sources'; ul.parentNode.insertBefore(d, ul); d.appendChild(m); d.appendChild(ul);
  }

  S.register('bwgut', Gut, 'bwgut'); S.register('bwfilm', Film, 'bwfilm'); S.register('bwcecum', Cecum, 'bwcecum'); S.register('bwtypes', Types, 'bwtypes'); S.register('bwclock', Clock, 'bwclock');
  S.register('bwair', Air, 'bwair'); S.register('bwwhich', Which, 'bwwhich'); S.register('bwop', Op, 'bwop'); S.register('bwleak', Leak, 'bwleak');
  window.BowelUI = { zone: zone, active: active, foldRefs: foldRefs };
})();
