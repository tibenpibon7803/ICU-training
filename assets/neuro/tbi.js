/*!
 * TbiUI: add-on components for ShockUI (assets/shock/shock.js), made for modules/neurological/tbi.html.
 * Pure vanilla JS, offline, no sound. Load after shock.js, cardio.js, lesson.js, endo.js, ngt.js and icp.js, before the page data file; css: tbi.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   tbpick   { cols?, start?, items:[{ label, icon?, sev?, title, sub?, figs:[{ f: figure name (see FIGS), a?: argument, cap }],
 *              ages?:[{label, a, cap}] (buttons that redraw the LAST figure), rows:[[icon, key, html, 'do'|'nv'?]] }], note? (html) }
 *            pick one, see the drawing(s), read the rows
 *   tbslide  { items:[{ id, label, icon, unit?, min, max, step, start, dec?, floor? (text),
 *              groups?:[{label, bands}] , bands:[{to, sev, head, text (html), hurt (0..1)}] }], brain?: true (draws the bruise and the brain around it), note? (html) }
 *   tbflap   { title, positions:[{label, rot (degrees), ok, text (html)}], note? (html) }     bone out on the right: which position is safe?
 *
 * PUBLIC: window.TbiUI = { figs }
 */
(function () {
  'use strict';
  var S = window.ShockUI; if (!S) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    tbbike: '<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="m6 16 4-8h5l3 8M10 8l3 8H6M9 5h3M15 8l-1-3h3"/>',
    tblens: '<circle cx="12" cy="12" r="9"/><path d="M5 6c6 2 6 10 0 12"/>',
    tbcres: '<circle cx="12" cy="12" r="9"/><path d="M9 3.5c-6 5-6 12 0 17"/>',
    tbnet: '<circle cx="12" cy="12" r="9"/><path d="M12 5v14M12 9 8 7M12 9l4-2M12 13l-5-1M12 13l5-1"/>',
    tbbone: '<path d="M5 14a7 7 0 0 1 14 0v3H5z"/><path d="M12 7v4M9 9h6"/>',
    tbban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    tbdown: '<path d="M12 4v15M6 13l6 6 6-6"/>',
    tbtalk: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.6-4.6A8 8 0 1 1 21 12z"/>',
    tbcollar: '<circle cx="12" cy="7" r="4.5"/><path d="M6 14c4 2 8 2 12 0v4c-4 2-8 2-12 0z"/>',
    tbup: '<path d="M12 20V5M6 11l6-6 6 6"/>'
  });
  function on(host, sel, f, ev) { $$(sel, host).forEach(function (b) { b.addEventListener(ev || 'click', function () { f(b); }); }); }
  function press(l, f) { l.forEach(function (b) { b.setAttribute('aria-pressed', f(b) ? 'true' : 'false'); }); }
  function note(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }
  function row(r) { return '<div class="tb-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p><b>' + esc(r[1]) + ':</b> ' + r[2] + '</p></div>'; }
  function verdict(sev, head, text) { return '<div class="tb-v" style="' + sevVars(sev) + '">' + icon({ normal: 'check', info: 'info' }[sev] || 'warn') + '<div><b>' + esc(head) + '</b> ' + (text || '') + '</div></div>'; }

  /* ---------------------------------------------------------------- figures (all original drawings) */
  var CX = 120, CY = 140, RX = 84, RY = 104;           // the inside of the skull, seen like a CT: forehead on top, patient's right on the left
  function P(a, k) { a = a * Math.PI / 180; return [(CX + RX * k * Math.cos(a)).toFixed(1), (CY - RY * k * Math.sin(a)).toFixed(1)]; }
  // a clot between angle a and b: the outside follows the bone; the inside is a lens (straight chord pushed in) or a crescent (follows the brain)
  function clot(a, b, depth, kind) {
    var o = [], i = [], n = 26, k, t, p, q, m;
    for (k = 0; k <= n; k++) o.push(P(a + (b - a) * k / n, 0.985));
    p = P(a, 0.985); q = P(b, 0.985); m = P((a + b) / 2, 0);
    for (k = n; k >= 0; k--) {
      t = k / n;
      if (kind === 'lens') { var x = +p[0] + (q[0] - p[0]) * t, y = +p[1] + (q[1] - p[1]) * t, s = Math.sin(t * Math.PI) * depth, dx = m[0] - (+p[0] + +q[0]) / 2, dy = m[1] - (+p[1] + +q[1]) / 2, l = Math.sqrt(dx * dx + dy * dy); i.push([(x + dx / l * s).toFixed(1), (y + dy / l * s).toFixed(1)]); }
      else i.push(P(a + (b - a) * t, 0.985 - depth * Math.pow(Math.sin(t * Math.PI), 0.55)));
    }
    return 'M' + o.concat(i).map(function (z) { return z.join(' '); }).join('L') + 'Z';
  }
  function T(x, y, t, a, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '"' + (c ? ' class="' + c + '"' : '') + '>' + t + '</text>'; }
  var GY = [[62, 92, 80, 100], [56, 120, 78, 122], [54, 150, 76, 148], [60, 178, 80, 170], [76, 204, 92, 192], [96, 222, 104, 206], [82, 66, 94, 82], [104, 50, 108, 68]];
  function folds(cls) { return GY.map(function (g) { return '<path class="' + cls + '" d="M' + g[0] + ' ' + g[1] + 'Q' + (g[0] + 10) + ' ' + (g[1] - 6) + ' ' + g[2] + ' ' + g[3] + 'M' + (240 - g[0]) + ' ' + g[1] + 'Q' + (230 - g[0]) + ' ' + (g[1] - 6) + ' ' + (240 - g[2]) + ' ' + g[3] + '"/>'; }).join(''); }
  function axial(kind, ct, age) {
    var sh = kind === 'edh' ? 8 : kind === 'sdh' && age !== 'thin' ? -8 : 0, o = '', B;
    o += '<ellipse class="bn" cx="120" cy="140" rx="96" ry="116"/><ellipse class="cs" cx="120" cy="140" rx="84" ry="104"/>';
    o += '<g transform="translate(' + sh * 0.35 + ' 0)"><ellipse class="br" cx="120" cy="140" rx="' + (sh ? 79 : 80) + '" ry="100"/>' + folds('gy') + '</g>';
    o += '<path class="fx" d="M120 38Q' + (120 + sh * 0.5) + ' 60 ' + (120 + sh) + ' 88M120 242Q' + (120 + sh * 0.4) + ' 214 ' + (120 + sh) + ' 186"/>';
    var sm = kind === 'edh' ? [0.6, 1] : kind === 'sdh' ? [1, 0.6] : [1, 1];
    o += '<g transform="translate(' + (120 + sh) + ' 138)"><path class="vn" transform="scale(' + sm[0] + ' 1)" d="M-4 -26C-14 -40 -26 -44 -30 -40C-24 -30 -14 -18 -9 0C-14 16 -26 32 -34 44C-24 46 -8 30 -4 14Z"/><path class="vn" transform="scale(' + sm[1] + ' 1)" d="M4 -26C14 -40 26 -44 30 -40C24 -30 14 -18 9 0C14 16 26 32 34 44C24 46 8 30 4 14Z"/></g>';
    if (kind === 'edh') { B = clot(152, 206, 30, 'lens'); o += (ct ? '' : '<path class="ar" d="M33 196C27 170 27 128 36 96M29 150l12 -6"/>') + '<path class="bl" d="' + B + '"/><path class="crk" d="M20 128l7 6-5 6 8 7"/>' }
    if (kind === 'sdh') { B = clot(-72, 74, 0.19, 'c'); o += '<path class="bl ' + (ct ? age || 'acute' : '') + '" d="' + B + '"/>'; if (!ct) o += '<path class="ve" d="M168 60l10 -16M184 78l14 -13M176 214l14 12"/>'; }
    if (kind === 'sah') { o += '<path class="bk" d="M120 40V84M120 188V240M46 128Q64 134 84 124M194 128Q176 134 156 124M58 86L80 100M182 86L160 100M60 184L82 172M180 184L158 172"/><path class="bl" d="M120 116l13 9 5 15 -9 11h-18l-9 -11 5 -15z"/>'; }
    if (kind === 'con') { o += [[92, 58, 13, 10], [108, 50, 8, 6], [84, 76, 6, 5], [148, 226, 12, 8], [164, 212, 7, 6]].map(function (e) { return '<ellipse class="ed" cx="' + e[0] + '" cy="' + e[1] + '" rx="' + (e[2] + 7) + '" ry="' + (e[3] + 6) + '"/>'; }).join('') + [[92, 58, 13, 10], [108, 50, 8, 6], [84, 76, 6, 5], [148, 226, 12, 8], [164, 212, 7, 6]].map(function (e) { return '<ellipse class="bl" cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '"/>'; }).join(''); if (!ct) o += '<path class="hit" d="M62 6l22 26M66 28h18V12"/>' + T(70, 116, '1') + T(174, 196, '2'); }
    if (kind === 'dai') { var d = [[78, 88], [166, 84], [70, 128], [172, 134], [84, 178], [160, 184], [118, 100], [126, 176], [98, 72], [146, 208]]; if (!ct) o += '<path class="ax" d="M120 170L78 90M120 170L98 72M120 170L142 70M120 170L166 84M120 170L70 128M120 170L172 134M120 170L84 184M120 170L160 188"/><path class="tw" d="M22 60A118 118 0 0 1 64 20M218 220A118 118 0 0 1 176 260"/><path class="tw" d="M50 18l16 1-5 15M190 262l-16 -1 5 -15"/>'; o += d.slice(0, ct ? 5 : 10).map(function (e) { return '<circle class="bl" cx="' + e[0] + '" cy="' + e[1] + '" r="' + (ct ? 2.2 : 3.6) + '"/>'; }).join(''); }
    return svg('0 0 240 280', o + (ct ? T(12, 146, 'R', 'start', 'w') + T(228, 146, 'L', 'end', 'w') : T(6, 24, 'R', 'start', 's') + T(234, 24, 'L', 'end', 's')), ct ? 'ct' : 'col', (ct ? 'CT drawing: ' : 'Cut through the head: ') + { edh: 'epidural, a lens on the right side', sdh: 'subdural, a crescent on the left side', sah: 'blood in the folds and around the brainstem', con: 'bruises front and back', dai: 'tiny spots deep in the brain' }[kind]);
  }
  function svg(vb, inner, cls, label) { return '<svg class="tbf ' + cls + '" viewBox="' + vb + '" role="img" aria-label="' + esc(label) + '">' + inner + '</svg>'; }

  // head cut from ear to ear, for the kinds of herniation
  function coronal(k) {
    var sh = k === 'mid' ? 13 : k === 'tent' ? 7 : 0, dn = k === 'down' ? 9 : k === 'hole' ? 11 : 0, o = '';
    o += '<path class="bn" d="M150 10C70 10 22 62 22 128C22 174 44 204 72 216L116 224V268H184V224L228 216C256 204 278 174 278 128C278 62 230 10 150 10Z"/><path class="cs" d="M150 24C80 24 36 72 36 128C36 166 54 192 78 203L130 211V268H170V211L222 203C246 192 264 166 264 128C264 72 220 24 150 24Z"/>';
    o += '<path class="stem" d="M' + (138 + sh * 0.7) + ' ' + (150 + dn) + 'Q136 190 139 268H161Q164 190 ' + (162 + sh * 0.7) + ' ' + (150 + dn) + 'Z"/>';
    o += '<path class="cbl" d="M88 ' + (194 + (k === 'hole' ? 3 : 0)) + 'Q112 174 138 178V204Q112 212 88 ' + (194 + (k === 'hole' ? 3 : 0)) + 'ZM212 194Q188 174 162 178V204Q188 212 212 194Z"/>';
    if (k === 'hole') o += '<path class="cbl hotb" d="M128 194Q138 190 140 200L141 240Q134 242 132 230ZM172 194Q162 190 160 200L159 240Q166 242 168 230Z"/>';
    var L = 'M' + (146 + sh) + ' ' + (36 + dn * 0.3) + 'C94 34 48 78 48 126C48 156 60 176 80 180C104 182 128 170 ' + (140 + sh) + ' ' + (156 + dn) + 'Z', R = 'M' + (154 + sh) + ' ' + (36 + dn * 0.3) + 'C206 34 252 78 252 126C252 156 240 176 220 180C196 182 172 170 ' + (160 + sh) + ' ' + (156 + dn) + 'Z';
    o += '<path class="br" d="' + L + '"/><path class="br" d="' + R + '"/>';
    o += '<path class="vn" d="M' + (147 + sh) + ' 104l-20 -8 6 14 14 6zM' + (153 + sh) + ' 104l' + (sh ? 14 : 20) + ' -8 -5 14 -9 6z"/>';
    o += '<path class="tn" d="M56 192Q100 186 128 168M244 192Q200 186 172 168"/><path class="fx" d="M150 24V' + (k === 'mid' ? 84 : 96) + '"/>';
    if (k === 'mid') o += '<path class="bl" d="M52 92C38 118 40 146 56 166C92 150 92 104 52 92Z"/><path class="hotb" d="M140 90Q152 86 170 92Q166 106 152 110Q140 108 140 90Z"/><path class="arw" d="M96 128H132M122 118l11 10 -11 10"/>';
    if (k === 'tent') o += '<path class="bl" d="M52 92C38 118 40 146 56 166C92 150 92 104 52 92Z"/><path class="hotb" d="M112 160Q136 156 143 172Q138 188 124 182Q112 176 112 160Z"/><path class="nv" d="M147 176Q122 192 92 178"/><path class="arw" d="M92 142L116 168M116 154v15h-15"/>';
    if (k === 'down') o += '<path class="arw" d="M150 62V132M138 120l12 13 12 -13M92 92v40M82 124l10 11 10 -11M208 92v40M198 124l10 11 10 -11"/>';
    if (k === 'hole') o += '<path class="arw" d="M104 188l18 20M121 196l1 13h-13M196 188l-18 20M179 196l-1 13h13"/>';
    return svg('0 0 300 272', o + T(26, 24, 'R', 'middle', 's') + T(274, 24, 'L', 'middle', 's'), 'col', 'Cut through the head from ear to ear: ' + { mid: 'one side slides under the middle wall', tent: 'the inner temple presses on the brainstem and the eye nerve', down: 'both sides press straight down', hole: 'the cerebellum is pushed into the hole at the base' }[k]);
  }

  // skull base fracture signs
  function sign(k) {
    var o = '';
    if (k === 'eyes' || k === 'tube') {
      o = '<path class="hr" d="M60 96C52 30 188 30 180 96L172 74H68Z"/><path class="sk" d="M66 90C66 44 174 44 174 90C174 150 152 196 120 196C88 196 66 150 66 90Z"/><path class="sk" d="M66 104c-12 -6 -12 28 2 30M174 104c12 -6 12 28 -2 30"/>';
      if (k === 'eyes') o += '<ellipse class="ra" cx="94" cy="106" rx="21" ry="17"/><ellipse class="ra" cx="146" cy="106" rx="21" ry="17"/>';
      o += [94, 146].map(function (x) { return '<path class="ey" d="M' + (x - 11) + ' 106Q' + x + ' 96 ' + (x + 11) + ' 106Q' + x + ' 114 ' + (x - 11) + ' 106Z"/><circle cx="' + x + '" cy="105" r="4.5" fill="#2b1a10"/><path class="ln" d="M' + (x - 13) + ' 86q13 -8 26 0"/>'; }).join('') + '<path class="ln" d="M118 112q-10 24 -2 28h10M104 164q16 8 32 0"/>';
      if (k === 'tube') o += '<path class="tb" d="M113 138C104 150 106 176 98 206"/><circle class="no" cx="112" cy="146" r="38"/><path class="no" d="M85 119l54 54"/>';
    }
    if (k === 'ear') o = '<path class="hr" d="M38 110C30 34 150 14 186 70C196 96 190 118 178 128L150 70H70Z"/><path class="sk" d="M58 104C56 60 96 44 132 48C176 54 188 96 178 136C170 164 152 170 146 208H92C90 186 88 182 72 180C58 178 62 164 60 156L48 146Z"/><path class="ra" d="M142 132Q166 128 164 152Q156 176 140 164Q132 148 142 132Z"/><path class="sk ea" d="M112 98C126 86 146 96 140 118C136 132 130 134 126 146C120 154 110 146 112 136Z"/><path class="ln" d="M120 104c8 -4 14 2 10 12s-8 10 -8 18M70 118q10 -6 16 2"/>';
    if (k === 'halo') o = '<path class="gz" d="M34 40l172 -8 8 160 -176 8z"/><path class="gl" d="M70 38l6 158M110 36l6 158M150 34l6 160M36 80l172 -6M38 120l172 -6M40 160l172 -6"/><circle class="h2" cx="122" cy="116" r="56"/><circle class="h1" cx="122" cy="116" r="28"/>' + T(122, 121, 'blood', 'middle', 'w') + T(122, 165, 'clear ring', 'middle');
    return svg('0 0 240 214', o, 'fc', { eyes: 'Face with dark bruises around both eyes', ear: 'Side of the head with a bruise behind the ear', halo: 'Gauze with a red spot and a pale ring around it', tube: 'Face with a crossed-out tube in the nose' }[k]);
  }
  var FIGS = { cut: function (a) { return axial(a, false); }, ct: function (a) { a = a.split(':'); return axial(a[0], true, a[1]); }, down: coronal, sign: sign };

  /* ---------------------------------------------------------------- 1) tbpick */
  function Pick(host, data) {
    var D = data.tbpick, cur;
    host.classList.add('tb');
    host.innerHTML = '<div class="card"><div class="tb-chips" style="--n:' + (D.cols || 3) + '" role="group" aria-label="Choose">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="tb-g"><div class="tb-figs"></div><div class="tb-c" aria-live="polite"></div></div></div>' + note(D);
    function figs(age) {
      $('.tb-figs', host).innerHTML = '<div class="tb-two n' + cur.figs.length + '">' + cur.figs.map(function (f, n) { var l = n === cur.figs.length - 1 && cur.ages ? cur.ages[age] : null; return '<figure>' + FIGS[f.f](l ? l.a : f.a) + '<figcaption>' + esc(l ? l.cap : f.cap) + '</figcaption></figure>'; }).join('') + '</div>' +
        (cur.ages ? '<div class="tb-ages" role="group" aria-label="Age of the blood">' + cur.ages.map(function (g, n) { return '<button type="button" data-g="' + n + '" aria-pressed="' + (n === age) + '">' + esc(g.label) + '</button>'; }).join('') + '</div>' : '');
      on(host, '[data-g]', function (b) { figs(+b.dataset.g); $('[data-g="' + b.dataset.g + '"]', host).focus({ preventScroll: true }); });
    }
    function show(i) {
      cur = D.items[i]; press($$('[data-i]', host), function (b) { return +b.dataset.i === i; }); figs(0);
      $('.tb-c', host).innerHTML = '<h3>' + esc(cur.title) + '</h3>' + (cur.sub ? '<p class="tb-sub">' + esc(cur.sub) + '</p>' : '') + cur.rows.map(row).join('');
    }
    on(host, '[data-i]', function (b) { show(+b.dataset.i); });
    show(D.start || 0);
  }

  /* ---------------------------------------------------------------- 2) tbslide */
  function brain(h) {       // h 0..1 = how much of the brain around the bruise is dying
    var r = 17 + 33 * h;
    return '<svg class="tbf col sb" viewBox="0 0 200 150" aria-hidden="true"><path class="br" d="M24 84C16 54 40 24 78 22C104 10 150 18 166 46C186 58 188 92 168 102C160 118 132 120 118 112C90 126 40 118 24 84Z"/><path class="stem" d="M118 110q8 20 4 36h20q0 -22 -6 -36z"/><path class="gy" d="M52 44q14 8 10 24M84 28q-2 18 12 26M124 26q-10 14 0 26M150 44q-14 4 -14 20M36 84q18 -8 30 4M96 78q18 -8 34 4M140 88q12 -10 24 -4"/><circle class="pn" cx="78" cy="70" r="50"/><circle class="dd" cx="78" cy="70" r="' + r.toFixed(1) + '"/><circle class="co" cx="78" cy="70" r="15"/></svg>';
  }
  function Slide(host, data) {
    var D = data.tbslide, x, g = 0, one = D.items.length === 1, r, last;
    host.classList.add('tb');
    host.innerHTML = '<div class="card">' + (one ? '' : '<div class="tb-chips" style="--n:3" role="group" aria-label="Choose">' + D.items.map(function (q, i) { return '<button type="button" data-i="' + i + '">' + icon(q.icon) + '<span>' + esc(q.label) + '</span></button>'; }).join('') + '</div>') +
      '<div class="tb-seg" role="group" aria-label="Age" hidden></div><div class="tb-top' + (D.brain ? '' : ' nob') + '">' + (D.brain ? '<div class="tb-br"></div>' : '') + '<div class="tb-n"><small></small><b></b><i></i></div></div>' +
      '<div class="tb-zone" aria-hidden="true"></div><div class="tb-rng"><button type="button" class="tb-pm" data-d="-1">−</button><input type="range" class="rng-neu"><button type="button" class="tb-pm" data-d="1">+</button></div><div class="tb-o" aria-live="polite"></div>' +
      (D.brain ? '<div class="tb-leg"><span><i class="k1"></i>first injury</span><span><i class="k2"></i>dying now</span><span><i class="k3"></i>can still be saved</span></div>' : '') + '</div>' + note(D);
    r = $('input', host);
    function bands() { return x.groups ? x.groups[g].bands : x.bands; }
    function draw() {
      var v = +r.value, B = bands(), b = B.filter(function (q) { return v <= q.to; })[0] || B[B.length - 1], t = v.toFixed(x.dec || 0) + (x.unit ? ' ' + x.unit : '');
      $('.tb-n b', host).textContent = v.toFixed(x.dec || 0); $('.tb-n i', host).textContent = x.unit || ''; r.setAttribute('aria-valuetext', t + ': ' + b.head); $('.tb-n', host).setAttribute('style', sevVars(b.sev));
      if (b === last) return; last = b;
      if (D.brain) $('.tb-br', host).innerHTML = brain(b.hurt || 0);
      $('.tb-o', host).innerHTML = verdict(b.sev, b.head, b.text);
    }
    function zones() { var p = x.min, w = x.max - x.min; $('.tb-zone', host).innerHTML = bands().map(function (b) { var e = Math.min(b.to, x.max), o = '<i style="width:' + ((e - p) / w * 100).toFixed(2) + '%;' + sevVars(b.sev) + '"></i>'; p = e; return o; }).join(''); }
    function group(n) { g = n; press($$('.tb-seg button', host), function (b) { return +b.dataset.g === n; }); last = null; zones(); draw(); }
    function pick(i) {
      x = D.items[i]; press($$('.tb-chips button', host), function (b) { return +b.dataset.i === i; });
      r.min = x.min; r.max = x.max; r.step = x.step; r.value = x.start; r.setAttribute('aria-label', x.label); $('.tb-n small', host).textContent = x.label;
      $$('.tb-pm', host).forEach(function (b) { b.setAttribute('aria-label', x.label + (b.dataset.d < 0 ? ' down' : ' up')); });
      var s = $('.tb-seg', host); s.hidden = !x.groups; s.innerHTML = x.groups ? x.groups.map(function (q, n) { return '<button type="button" data-g="' + n + '">' + esc(q.label) + '</button>'; }).join('') : ''; on(s, 'button', function (b) { group(+b.dataset.g); });
      group(0);
    }
    r.addEventListener('input', draw);
    on(host, '.tb-pm', function (b) { r.value = +r.value + b.dataset.d * (x.pm || x.step); draw(); });
    on(host, '.tb-chips button', function (b) { pick(+b.dataset.i); });
    pick(0);
  }

  /* ---------------------------------------------------------------- 3) tbflap */
  function Flap(host, data) {
    var D = data.tbflap;
    host.classList.add('tb');
    host.innerHTML = '<div class="card"><h3>' + icon('tbbone') + esc(D.title) + '</h3><div class="tb-fl"><div class="tb-fp"></div><div class="tb-fr"><div class="tb-fb" role="group" aria-label="Position">' + D.positions.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="tb-o" aria-live="polite"></div></div></div></div>' + note(D);
    function show(i) {
      var p = D.positions[i]; press($$('[data-i]', host), function (b) { return +b.dataset.i === i; });
      $('.tb-fp', host).innerHTML = svg('0 0 220 210', '<rect class="pil" x="20" y="158" width="180" height="34" rx="16"/><g transform="rotate(' + p.rot + ' 110 100)"><ellipse class="sk" cx="110" cy="100" rx="58" ry="66"/><path class="sk" d="M102 36q8 -16 16 0z"/><path class="sk" d="M52 92q-10 6 0 22M168 92q10 6 0 22"/><ellipse class="cs" cx="110" cy="102" rx="47" ry="55"/><ellipse class="br" cx="110" cy="102" rx="43" ry="51"/><path class="gy" d="M110 52V152M82 74q12 6 10 18M80 104q12 -4 20 4M86 132q8 -8 18 -4M138 74q-12 6 -10 18M140 104q-12 -4 -20 4M134 132q-8 -8 -18 -4"/><path class="bonearc" d="M88 53A47 55 0 0 0 110 47A47 55 0 0 1 110 157A47 55 0 0 1 88 151"/><path class="gap" d="M86 54A47 55 0 0 0 86 150"/></g>' + (p.ok ? '' : '<path class="arw" d="M110 204v-34M98 180l12 -12 12 12"/>'), 'col', 'Head on a pillow, bone missing on the right: ' + p.label);
      $('.tb-o', host).innerHTML = verdict(p.ok ? 'normal' : 'critical', p.ok ? 'OK.' : 'No.', p.text);
    }
    on(host, '[data-i]', function (b) { show(+b.dataset.i); });
    show(0);
  }

  S.register('tbpick', Pick, 'tbpick');
  S.register('tbslide', Slide, 'tbslide');
  S.register('tbflap', Flap, 'tbflap');
  window.TbiUI = { figs: FIGS };
})();
