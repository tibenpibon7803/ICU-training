/*!
 * CalmUI — drawings and small games for modules/behavioral/delirium.html (cbface, cbfour, cbrisk, cbboard, cbday, cbbars),
 * agitation.html (cbfind) and aggression-violence.html (cbladder, cbtalk, cbroom). Vanilla JS, offline, no sound, nothing flashes.
 * Load after shock.js and assets/skills/icp.js; chips, rows and message boxes use assets/skills/icp.css. Styles in calm.css. All drawings are original.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   cbface   { items:[{label, share (number for the bar), word, sev, fig (bed options), cap, rows:[row]}], note (html) }
 *   cbfour   { items:[{label, sev, curve:'delirium'|'dementia'|'depression'|'psychosis'}], qs:[{label, a:[4 texts], hit (index)}], rule (html) }
 *   cbrisk   { brings:[{icon, label, w, on?}], ours:[{icon, label, w, fix (html)}], texts:{high, mid, low} (html), note (html) }     a sketch, not a score
 *   cbboard  { who, items:[{icon, label, bad?, find (html), fix (html)}], intro (html), done (html) }     find every cause that is "bad"
 *   cbday    { start (0-100), down, up (points per choice), steps:[{k, time, title, opts:[{text, ok?, why (html)}]}], good (marker under 10: every choice right), mid, bad (html), note (html) }     a sketch, not a score
 *   cbbars   { title, unit, max, bars:[{label, v, sev}], text (html) }
 *   cbfind   { items:[{label, icon, x, y (pin on the drawn patient), first?:true, sev, rows:[row]}], firstLabel, thenLabel }
 *   cbladder { items:[{label, sev, h (step height px), fig (scene options), rows:[row]}] }
 *   cbtalk   { calm, hot (words), scns:[{label, who, intro (html), start (0-100), turns:[{say, opts:[{t, d (change), re (reply), why (html)}]}], good, bad (html)}] }     the option with the lowest d is the best one; any other last answer lifts the tension to at least 78 (bad ending)
 *   cbroom   { items:[{id:'exit'|'close'|'cart'|'tray'|'pole'|'steth'|'lany', label, x, y, to? ([x, y] of the pin once fixed), why (html)}], intro, done (html) }
 * PUBLIC: window.CalmUI = { bed(options), scene(options) }  -> svg text, also usable as `art` in icpick
 *   bed   { eyes:'open'|'wide'|'half'|'shut'|'tight', brow:'calm'|'worry'|'angry', mouth:'flat'|'smile'|'open'|'sad', aL, aR:'rest'|'fidget'|'reach'|'swing'|'guard', tube?, night?, sweat?, glasses?, bugs?, zz?, tone (0-2), hair }
 *   scene { p:'sit'|'stand'|'swing'|'slump', face, nx (nurse x), helper?, chair?, tone }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('CalmUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    cbmoon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',
    cbglasses: '<circle cx="6.500" cy="14" r="4"/><circle cx="17.500" cy="14" r="4"/><path d="M10.500 14q1.500-1.500 3 0M2.500 13L5 6M21.500 13L19 6"/>',
    cbpill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    cbtalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    cbban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    cbdoor: '<path d="M5 21V3h11v18M3 21h18"/><circle cx="13" cy="12" r="1"/>',
    cbwalk: '<circle cx="13" cy="4" r="2"/><path d="M13 7l-2 6 4 3 1 5M11 13l-3 8M12 8l-4 2-1 3M13 9l3 3h3"/>',
    cbfear: '<circle cx="12" cy="12" r="9"/><path d="M8 9.500h.01M16 9.500h.01M9 17q3-4 6 0M7 6.500l3-1M17 6.500l-3-1"/>',
    cbtube: '<path d="M4 4c6 0 8 3 8 8s3 8 8 8M4 8c4 0 5 2 5 5"/>',
    cbblad: '<path d="M6 8c0 7 3 9 6 9s6-2 6-9c-3-3-9-3-12 0zM12 17v5M7 3v4M17 3v4"/>',
    cbgut: '<path d="M6 21V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v9a2.500 2.500 0 0 1-5 0V10a1.500 1.500 0 0 0-3 0v11"/>',
    cbshake: '<path d="M8 21v-8l-2-5 2-1 3 4V4h2v6h2l3 2v5l-2 4zM3 8l1.500 2L3 12M21 5l-1.500 2L21 9"/>',
    cbstrap: '<rect x="3" y="8" width="12" height="8" rx="3"/><path d="M15 12h6M7 8v8M11 8v8"/>',
    cbflag: '<path d="M5 22V3M5 4h13l-3 4 3 4H5"/>',
    cbfamily: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.300"/><path d="M2 21c0-5 2-8 6-8s6 3 6 8M14.500 14c4-1 6.500 2 6.500 7"/>',
    cbclot: '<path d="M12 2c4 5 6 8 6 12a6 6 0 0 1-12 0c0-4 2-7 6-12zM9 14h6"/>',
    cbshield: '<path d="M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5zM8.500 12l2.500 2.500 4.500-5"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function box(sev, ic, html) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic) + '<div>' + html + '</div></div>'; }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function chips(items, cols, cls) { return '<div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + items.map(function (x, i) { return '<button type="button" class="chip-b p-b ' + (cls || '') + '" style="' + sevVars(x.sev || 'info') + '" data-i="' + i + '">' + (x.icon ? icon(x.icon) : '') + esc(x.label) + '</button>'; }).join('') + '</div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function meter(id, label, lo, hi) { return '<div class="cb-m ' + id + '"><p><b>' + esc(label) + '</b><span class="m-w"></span></p><div class="m-t"><i></i></div><p class="m-e"><span>' + esc(lo) + '</span><span>' + esc(hi) + '</span></p></div>'; }
  function setMeter(host, v, word) { var m = $('.cb-m', host); $('.m-t i', m).style.left = clamp(v, 2, 98) + '%'; $('.m-w', m).textContent = word; }

  var SKIN = [['#e8b996', '#b07f5c'], ['#c68a5f', '#8a5a37'], ['#8d5b3c', '#5c3822']];

  /* ------------------------------------------------------------ patient sitting up in bed, seen from the front */
  function face(o, sk) {   /* centred on 0,0; about 60 x 72 */
    var e = o.eyes || 'open', b = o.brow || 'calm', m = o.mouth || 'flat', s = '';
    s += '<ellipse class="k" cx="-31" cy="2" rx="6" ry="10"/><ellipse class="k" cx="31" cy="2" rx="6" ry="10"/><path class="k" d="M-30 -8C-30 -30 -16 -40 0 -40S30 -30 30 -8C30 18 16 36 0 36S-30 18 -30 -8Z"/>';
    s += '<path style="fill:' + (o.hair || '#cfd4da') + '" d="M-32 -6C-38 -36 -16 -47 0 -47S38 -36 32 -6C28 -22 20 -28 0 -28S-28 -22 -32 -6Z"/>';
    [-12, 12].forEach(function (x) {
      if (e === 'shut') s += '<path class="l" d="M' + (x - 7) + ' -2q7 5 14 0"/>';
      else if (e === 'tight') s += '<path class="l" d="M' + (x - 6) + ' -6l' + (x < 0 ? '11 4 -11 4' : '0 0') + '"/>' + (x > 0 ? '<path class="l" d="M' + (x + 6) + ' -6l-11 4 11 4"/>' : '');
      else { var h = e === 'wide' ? 8 : e === 'half' ? 3 : 5.5; s += '<ellipse class="w" cx="' + x + '" cy="-2" rx="7.500" ry="' + h + '"/><circle class="u" cx="' + (x + (o.look || 0)) + '" cy="' + (e === 'half' ? -1 : -2) + '" r="' + Math.min(3.2, h) + '"/>'; if (e === 'half') s += '<path class="l" d="M' + (x - 8) + ' -5h16"/>'; }
      var d = b === 'angry' ? (x < 0 ? 'M-20 -18L-5 -12' : 'M20 -18L5 -12') : b === 'worry' ? (x < 0 ? 'M-20 -12L-6 -17' : 'M20 -12L6 -17') : 'M' + (x - 7) + ' -14q7 -4 14 0'; s += '<path class="l" d="' + d + '"/>';
    });
    s += '<path class="l t" d="M0 2v9h-4"/>';
    s += m === 'open' ? '<ellipse class="o" cx="0" cy="22" rx="8" ry="6.500"/>' : '<path class="l" d="' + (m === 'smile' ? 'M-9 19q9 8 18 0' : m === 'sad' ? 'M-9 24q9 -8 18 0' : 'M-8 21h16') + '"/>';
    if (o.glasses) s += '<g class="g"><circle cx="-12" cy="-2" r="11"/><circle cx="12" cy="-2" r="11"/><path d="M-1 -2h2M-23 -4l-7 -2M23 -4l7 -2"/></g>';
    return '<g class="f" style="--k:' + sk[0] + ';--kl:' + sk[1] + '">' + s + '</g>';
  }
  var ARM = { rest: [[82, 156], [112, 172]], fidget: [[70, 146], [96, 132]], reach: [[70, 132], [124, 100]], swing: [[58, 110], [44, 58]], guard: [[82, 154], [140, 156]] };
  function bed(o) {
    var sk = SKIN[o.tone || 0], id = o.night, s = '';
    s += '<rect x="0" y="0" width="300" height="196" rx="14" style="fill:' + (id ? '#1d2b4a' : '#e8f2fb') + '"/>';
    s += id ? '<path d="M268 40a16 16 0 1 1 -18 -20a13 13 0 0 0 18 20z" fill="#ffe8a3"/><circle cx="222" cy="22" r="1.600" fill="#fff"/><circle cx="276" cy="62" r="1.600" fill="#fff"/>' : '<circle cx="262" cy="32" r="13" fill="#ffd43b"/><path d="M262 10v-5M262 59v-5M240 32h-5M289 32h-5M247 17l-4 -4M277 17l4 -4M247 47l-4 4M277 47l4 4" stroke="#ffd43b" stroke-width="3" stroke-linecap="round"/>';
    s += '<rect x="66" y="14" width="168" height="182" rx="16" fill="#9fb1c4"/><rect x="88" y="22" width="124" height="82" rx="22" fill="#fff" stroke="#c6d2df" stroke-width="2"/>';
    s += '<g style="--k:' + sk[0] + ';--kl:' + sk[1] + '"><path class="k" d="M138 90h24v22h-24z"/></g><path d="M98 196V134C98 116 116 108 134 106Q150 118 166 106C184 108 202 116 202 134V196Z" fill="#bcd9f2" stroke="#6f9cc4" stroke-width="2"/>';
    s += '<path d="M72 196V168Q150 148 228 168V196Z" fill="#dbe4ee" stroke="#9fb1c4" stroke-width="2"/>';
    [['aL', 0], ['aR', 1]].forEach(function (a) {
      var p = ARM[o[a[0]] || 'rest'], f = function (q) { return (a[1] ? 300 - q[0] : q[0]) + ' ' + q[1]; }, x = a[1] ? 192 : 108, h = p[1], hx = a[1] ? 300 - h[0] : h[0], v = o[a[0]];
      s += '<path d="M' + x + ' 128L' + f(p[0]) + 'L' + f(h) + '" fill="none" stroke="' + sk[1] + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + x + ' 128L' + f(p[0]) + 'L' + f(h) + '" fill="none" stroke="' + sk[0] + '" stroke-width="15.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + x + ' 128L' + (x * .4 + (a[1] ? 300 - p[0][0] : p[0][0]) * .6) + ' ' + (128 * .4 + p[0][1] * .6) + '" stroke="#bcd9f2" stroke-width="21" stroke-linecap="round"/><circle cx="' + hx + '" cy="' + h[1] + '" r="10" fill="' + sk[0] + '" stroke="' + sk[1] + '" stroke-width="1.500"/>';
      if (v === 'swing' || v === 'fidget') { var q = a[1] ? 1 : -1; s += '<path d="M' + (hx + q * 17) + ' ' + (h[1] - 9) + 'q' + (q * 6) + ' 9 0 18M' + (hx + q * 25) + ' ' + (h[1] - 12) + 'q' + (q * 8) + ' 12 0 24" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round"/>'; }
    });
    s += '<g transform="translate(150 62)">' + face(o, sk) + '</g>';
    if (o.tube) s += '<path d="M150 86C152 104 190 98 214 122S250 152 300 150" fill="none" stroke="#1971c2" stroke-width="6" stroke-linecap="round"/><path d="M128 84h44" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M128 84h44" stroke="#adb5bd" stroke-width="1.500"/>';
    if (o.sweat) s += '<path d="M112 40q-6 8 0 11q6 -3 0 -11zM190 52q-6 8 0 11q6 -3 0 -11zM184 28q-5 7 0 10q5 -3 0 -10z" fill="#4dabf7"/>';
    if (o.zz) s += '<path d="M196 34h11l-11 13h11M214 14h14l-14 16h14" fill="none" stroke="' + (id ? '#cfe2ff' : '#495057') + '" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>';
    if (o.bugs) s += '<g fill="#111" stroke="#111" stroke-width="1.500">' + [[34, 34], [26, 84], [52, 58]].map(function (b) { return '<g transform="translate(' + b[0] + ' ' + b[1] + ')"><ellipse rx="7" ry="4.500" style="fill:' + (id ? '#f1a5a5' : '#5c0f16') + '"/><path style="stroke:' + (id ? '#f1a5a5' : '#5c0f16') + '" d="M-5 -4l-4 -5M0 -5v-6M5 -4l4 -5M-5 4l-4 5M0 5v6M5 4l4 5"/></g>'; }).join('') + '</g>';
    return '<svg class="ic-svg cb-bed" viewBox="0 0 300 196" role="img" aria-label="' + esc(o.alt || 'Drawn patient in bed') + '">' + s + '</svg>';
  }

  /* ------------------------------------------------------------ two people in a room */
  function person(x, o) {
    var sk = SKIN[o.tone || 0], c = o.c, y = o.sit ? 26 : 0, ex = o.arms, s = '<g transform="translate(' + x + ' ' + y + ')">';
    function limb(d, w, col) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
    s += o.sit ? limb('M-9 96v30M9 96v30', 13, o.leg) : limb('M-7 96v52M7 96v52', 13, o.leg);
    s += '<path d="M-19 98V60C-19 50 -10 47 0 47S19 50 19 60V98Z" fill="' + c + '"/>';
    var A = { down: ['M-17 58L-22 80L-20 98', 'M17 58L22 80L20 98'], open: ['M-17 58L-32 74L-40 62', 'M17 58L32 74L40 62'], cross: ['M-17 58L-20 76L8 78', 'M17 58L20 74L-8 72'], fist: ['M-17 58L-26 78L-18 96', 'M17 58L36 46L40 22'], point: ['M-17 58L-24 78L-20 96', 'M17 58L34 60L54 56'], wring: ['M-17 58L-20 80L-2 84', 'M17 58L20 80L2 84'] }[ex || 'down'];
    s += limb(A[0], 11, c) + limb(A[1], 11, c);
    A.forEach(function (d) { var m = d.match(/L([-\d]+) ([-\d]+)$/); s += '<circle cx="' + m[1] + '" cy="' + m[2] + '" r="6.500" fill="' + sk[0] + '" stroke="' + sk[1] + '" stroke-width="1.500"/>'; });
    if (ex === 'fist') s += '<path d="M52 12q8 10 0 20M60 6q12 16 0 32" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round"/>';
    if (o.bow) s += '<g transform="translate(5 28) rotate(14) scale(.6)">' + face(o, sk) + '</g>'; else s += '<g transform="translate(0 22) scale(.6)">' + face(o, sk) + '</g>';
    return s + '</g>';
  }
  function scene(o) {
    var P = { sit: { sit: 1, arms: 'wring', eyes: 'open', brow: 'worry' }, stand: { arms: 'point', eyes: 'open', brow: 'angry', mouth: 'open' }, swing: { arms: 'fist', eyes: 'wide', brow: 'angry', mouth: 'open' }, slump: { sit: 1, arms: 'down', eyes: 'half', brow: 'worry', mouth: 'sad', bow: 1 } }[o.p];
    var s = '<rect y="-16" width="340" height="188" rx="14" fill="#eef4fa"/><path d="M0 152H340V158A14 14 0 0 1 326 172H14A14 14 0 0 1 0 158Z" fill="#d5dfea"/>';
    s += '<rect x="294" y="34" width="38" height="118" rx="3" fill="#fff" stroke="#7c93ab" stroke-width="3"/><circle cx="301" cy="96" r="3" fill="#7c93ab"/><text x="313" y="27" text-anchor="middle">exit</text>';
    s += '<rect x="6" y="112" width="104" height="16" rx="6" fill="#fff" stroke="#9fb1c4" stroke-width="2"/><rect x="6" y="126" width="104" height="8" fill="#9fb1c4"/><path d="M14 134v18M100 134v18" stroke="#7c93ab" stroke-width="5"/>';
    var px = P.sit ? 76 : 100;
    s += person(px, Object.assign({ c: '#9cc3e6', leg: '#cfa27e', hair: '#3a2c22', tone: o.tone || 0 }, P));
    if (o.chair) s += '<path d="M' + (o.nx - 18) + ' 124h36v28M' + (o.nx - 18) + ' 124v28M' + (o.nx + 18) + ' 124V92" fill="none" stroke="#7c93ab" stroke-width="5" stroke-linejoin="round"/>';
    if (o.helper) { s += person(o.nx + 52, { c: '#495057', leg: '#343a40', hair: '#1d1d1d', tone: 1, arms: 'down', eyes: 'open' }); }
    s += person(o.nx, { c: '#0e7c86', leg: '#0b5563', hair: '#5a3a22', tone: 2, arms: o.chair ? 'wring' : 'open', eyes: 'open', sit: o.chair });
    s += '<path d="M' + (px + 26) + ' 163H' + (o.nx - 22) + 'M' + (px + 33) + ' 159l-7 4 7 4M' + (o.nx - 29) + ' 159l7 4 -7 4" fill="none" stroke="#0b2545" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>';
    return '<svg class="ic-svg cb-sc" viewBox="0 -16 340 188" role="img" aria-label="' + esc(o.alt || 'Patient on the left, nurse near the exit on the right') + '">' + s + '</svg>';
  }

  /* ------------------------------------------------------------ one patient, three faces */
  function Face(host, data) {
    var D = data.cbface; host.classList.add('ic', 'cb');
    host.innerHTML = '<div class="card">' + chips(D.items, 3) + '<div class="ic-two cb-2"><div><div class="f-f"></div><p class="cb-cap"></p></div><div><div class="cb-share" role="img" aria-label="' + esc(D.items.map(function (x) { return x.label + ' ' + x.word; }).join(', ')) + '">' + D.items.map(function (x, i) { return '<i data-i="' + i + '" style="flex:' + x.share + ' 1 0;' + sevVars(x.sev) + '"><b>' + esc(x.word) + '</b></i>'; }).join('') + '</div><div class="f-r" aria-live="polite"></div></div></div></div>' + fine(D.note);
    var bs = $$('.p-b', host);
    function show(i) { var x = D.items[i]; press(bs, i); $('.f-f', host).innerHTML = bed(x.fig); $('.cb-cap', host).textContent = x.cap; $('.f-r', host).innerHTML = x.rows.map(row).join(''); $$('.cb-share i', host).forEach(function (e, n) { e.className = n === i ? 'on' : ''; }); }
    each(host, '.p-b', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ------------------------------------------------------------ delirium, dementia, depression, psychosis */
  var CURVE = { delirium: 'M4 10H40L48 38L58 18L68 42L80 20L92 40L104 26L116 36', dementia: 'M4 10C40 12 80 26 116 42', depression: 'M4 10C24 10 34 30 54 32S96 32 116 32', psychosis: 'M4 14H30L42 9H60L72 14H116' };
  function Four(host, data) {
    var D = data.cbfour; host.classList.add('ic', 'cb');
    host.innerHTML = '<div class="card">' + chips(D.qs, 3) + '<div class="cb-4">' + D.items.map(function (x) { return '<div style="' + sevVars(x.sev) + '"><b>' + esc(x.label) + '</b><svg viewBox="0 0 120 50" aria-hidden="true"><path class="ax" d="M4 47H116"/><path class="cv" d="' + CURVE[x.curve] + '"/></svg><p></p></div>'; }).join('') + '</div><p class="cb-leg">The line = clear thinking and attention over time (sketch)</p>' + box('critical', 'warn', D.rule) + '</div>';
    var bs = $$('.p-b', host), cs = $$('.cb-4 > div', host);
    function show(i) { press(bs, i); cs.forEach(function (c, n) { $('p', c).innerHTML = D.qs[i].a[n]; c.classList.toggle('hit', D.qs[i].hit === n); }); }
    each(host, '.p-b', function (b, i) { show(i); }); show(0);
  }

  /* ------------------------------------------------------------ risk builder: blocks */
  function Risk(host, data) {
    var D = data.cbrisk, L = D.brings.map(function (x) { return !!x.on; }), R = D.ours.map(function () { return true; }), last = -1; host.classList.add('ic', 'cb');
    function col(list, k) { return '<div class="cb-col ' + k + '">' + list.map(function (x, i) { return '<button type="button" data-k="' + k + '" data-i="' + i + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
    host.innerHTML = '<div class="card"><div class="cb-hd"><b class="l">The patient brings</b><b class="r">We add</b></div><div class="cb-cols">' + col(D.brings, 'l') + col(D.ours, 'r') + '</div><div class="cb-stack" role="img"></div><p class="cb-leg"><i class="a"></i>brought in <i class="b"></i>added by us: tap to take away</p><div class="k-t" aria-live="polite"></div></div>' + fine(D.note);
    var all = 0; D.brings.concat(D.ours).forEach(function (x) { all += x.w; });
    function paint() {
      var a = 0, b = 0; D.brings.forEach(function (x, i) { if (L[i]) a += x.w; }); D.ours.forEach(function (x, i) { if (R[i]) b += x.w; });
      $$('.cb-col button', host).forEach(function (e) { var on = (e.dataset.k === 'l' ? L : R)[+e.dataset.i]; e.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      var st = $('.cb-stack', host); st.innerHTML = '<i class="a" style="width:' + (a / all * 100) + '%"></i><i class="b" style="width:' + (b / all * 100) + '%"></i>'; st.setAttribute('aria-label', 'Risk sketch: brought in ' + a + ', added by us ' + b);
      var left = R.filter(Boolean).length, x = left === D.ours.length ? ['critical', D.texts.high] : left ? ['moderate', D.texts.mid] : ['normal', D.texts.low];
      $('.k-t', host).innerHTML = (last >= 0 && !R[last] ? box('normal', D.ours[last].icon, D.ours[last].fix) : '') + (last >= 0 && !R[last] && left ? '' : box(x[0], left ? 'info' : 'check', x[1]));
    }
    each(host, '.cb-col button', function (e) { var i = +e.dataset.i; if (e.dataset.k === 'l') { L[i] = !L[i]; last = -1; } else { R[i] = !R[i]; last = i; } paint(); }); paint();
  }

  /* ------------------------------------------------------------ find every cause */
  function Board(host, data) {
    var D = data.cbboard, seen, need = D.items.filter(function (x) { return x.bad; }).length; host.classList.add('ic', 'cb');
    function start() {
      seen = {};
      host.innerHTML = '<div class="card"><p class="cb-who">' + D.intro + '</p><div class="cb-tl">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><p class="cb-cnt"></p><div class="b-t" aria-live="polite"></div></div>';
      each(host, '.cb-tl button', function (b, i) { seen[i] = 1; b.classList.add(D.items[i].bad ? 'bad' : 'ok'); press($$('.cb-tl button', host), i); paint(i); }); paint(-1);
    }
    function paint(i) {
      var f = 0, n = Object.keys(seen).length; D.items.forEach(function (x, k) { if (x.bad && seen[k]) f += 1; });
      $('.cb-cnt', host).innerHTML = 'Checked <b>' + n + ' of ' + D.items.length + '</b> · Causes found <b>' + f + (n === D.items.length ? '' : ' so far') + '</b>';
      var x = D.items[i];
      $('.b-t', host).innerHTML = (x ? row([x.icon, x.label, x.find, x.bad ? 'nv' : '']) + row(['check', x.bad ? 'Fix' : 'Always', x.fix, 'do']) : '') + (n === D.items.length ? box('normal', 'star', D.done) + '<button type="button" class="btn btn-ghost b-a">' + icon('refresh') + 'Again</button>' : '');
      each(host, '.b-a', start);
    }
    start();
  }

  /* ------------------------------------------------------------ build a day */
  function Day(host, data) {
    var D = data.cbday, pick, cur; host.classList.add('ic', 'cb');
    function val() { var v = D.start; pick.forEach(function (p, i) { if (p != null) v += D.steps[i].opts[p].ok ? -D.down : D.up; }); return clamp(v, 4, 96); }
    function word(v) { return v > 66 ? 'high' : v > 38 ? 'medium' : 'lower'; }
    function start() { pick = D.steps.map(function () { return null; }); cur = 0; paint(); }
    function paint() {
      var s = D.steps[cur], done = pick.every(function (p) { return p != null; }), p = pick[cur], v = val();
      host.innerHTML = '<div class="card"><div class="cb-ltr" style="--n:' + D.steps.length + '" role="group" aria-label="Parts of the day">' + D.steps.map(function (x, i) { var q = pick[i]; return '<button type="button" class="' + (q == null ? '' : x.opts[q].ok ? 'ok' : 'no') + '" aria-pressed="' + (i === cur) + '" aria-label="' + esc(x.k + ', ' + x.time + ', ' + x.title) + '"><b>' + esc(x.k) + '</b><small>' + esc(x.time) + '</small></button>'; }).join('') + '</div>' +
        meter('d', 'Delirium risk', 'lower', 'higher') + '<h3 class="d-h" tabindex="-1">' + esc(s.time + '  ' + s.title) + '</h3><div class="cb-op">' + s.opts.map(function (o, i) { return '<button type="button" class="' + (p === i ? (o.ok ? 'ok' : 'no') : '') + '" aria-pressed="' + (p === i) + '">' + esc(o.text) + '</button>'; }).join('') + '</div><div aria-live="polite">' + (p == null ? '' : box(s.opts[p].ok ? 'normal' : 'severe', s.opts[p].ok ? 'check' : 'warn', s.opts[p].why)) +
        (done ? box(v < 10 ? 'normal' : v < 60 ? 'moderate' : 'critical', 'cbmoon', v < 10 ? D.good : v < 60 ? D.mid : D.bad) : '') + '</div>' + (p != null && !done ? '<button type="button" class="btn d-n">Next part' + icon('right') + '</button>' : '') + (done ? '<button type="button" class="btn btn-ghost d-a">' + icon('refresh') + 'New day</button>' : '') + '</div>' + fine(D.note);
      setMeter(host, v, word(v));
      each(host, '.cb-ltr button', function (b, i) { cur = i; paint(); foc(); });
      each(host, '.cb-op button', function (b, i) { pick[cur] = i; paint(); foc(); });
      each(host, '.d-n', function () { do { cur = (cur + 1) % pick.length; } while (pick[cur] != null); paint(); foc(); });
      each(host, '.d-a', function () { start(); foc(); });
    }
    function foc() { $('.d-h', host).focus({ preventScroll: true }); }
    start();
  }

  /* ------------------------------------------------------------ three bars */
  function Bars(host, data) {
    var D = data.cbbars; host.classList.add('ic', 'cb');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="cb-bars">' + D.bars.map(function (b) { return '<div style="' + sevVars(b.sev) + '"><span>' + esc(b.label) + '</span><i><u style="width:' + (b.v / D.max * 100) + '%"></u></i><b>' + b.v.toFixed(1) + '</b></div>'; }).join('') + '</div><p class="cb-leg">' + esc(D.unit) + '</p><p>' + D.text + '</p></div>';
  }

  /* ------------------------------------------------------------ agitated? find it first */
  function Find(host, data) {
    var D = data.cbfind; host.classList.add('ic', 'cb');
    function grp(f) { return '<div class="ic-chips cb-' + (f ? 'one' : 'two') + '" style="--n:' + (f ? 4 : 5) + '" role="group" aria-label="' + esc(f ? D.firstLabel : D.thenLabel) + '">' + D.items.map(function (x, i) { return !!x.first === f ? '<button type="button" class="chip-b p-b" style="' + sevVars(x.sev) + '" data-i="' + i + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>' : ''; }).join('') + '</div>'; }
    host.innerHTML = '<div class="card"><p class="cb-gl crit">' + esc(D.firstLabel) + '</p>' + grp(true) + '<p class="cb-gl">' + esc(D.thenLabel) + '</p>' + grp(false) + '<div class="ic-two cb-2"><div class="n-f">' + bed({ eyes: 'wide', brow: 'worry', mouth: 'flat', aL: 'swing', aR: 'fidget', tube: 1, sweat: 1, tone: 1, hair: '#3a2c22', alt: 'Agitated patient in bed with a breathing tube' }) + '</div><div class="n-r" aria-live="polite"></div></div></div>';
    var bs = $$('.p-b', host), svg = $('.cb-bed', host), NS = 'http://www.w3.org/2000/svg';
    var pin = document.createElementNS(NS, 'g'); pin.setAttribute('class', 'cb-pin'); svg.appendChild(pin);
    function show(i) { var x = D.items[i]; bs.forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.i === i ? 'true' : 'false'); }); pin.innerHTML = '<circle cx="' + x.x + '" cy="' + x.y + '" r="17"/><circle class="in" cx="' + x.x + '" cy="' + x.y + '" r="4"/>'; $('.n-r', host).innerHTML = x.rows.map(row).join(''); }
    each(host, '.p-b', function (b) { show(+b.dataset.i); }); show(0);
  }

  /* ------------------------------------------------------------ calm-down ladder */
  function Ladder(host, data) {
    var D = data.cbladder; host.classList.add('ic', 'cb');
    host.innerHTML = '<div class="card"><div class="cb-stp" role="group" aria-label="Four levels">' + D.items.map(function (x) { return '<button type="button" style="' + sevVars(x.sev) + ';height:' + x.h + 'px"><span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="ic-two cb-2"><div class="s-f"></div><div class="s-r" aria-live="polite"></div></div></div>' + fine(D.note);
    var bs = $$('.cb-stp button', host);
    function show(i) { var x = D.items[i]; press(bs, i); $('.s-f', host).innerHTML = scene(x.fig); $('.s-r', host).innerHTML = x.rows.map(row).join(''); }
    each(host, '.cb-stp button', function (b, i) { show(i); }); show(0);
  }

  /* ------------------------------------------------------------ pick the sentence, watch the tension */
  function Talk(host, data) {
    var D = data.cbtalk, si = 0, t, v, clean, log; host.classList.add('ic', 'cb');
    function start() { t = 0; v = D.scns[si].start; clean = 0; log = null; paint(); }
    function foc() { $('.t-h', host).focus({ preventScroll: true }); }
    function paint() {
      var s = D.scns[si], T = s.turns[t], end = t >= s.turns.length;
      var best = function (o, os) { return os.every(function (q) { return o.d <= q.d; }); };
      host.innerHTML = '<div class="card">' + chips(D.scns, D.scns.length) + '<h3 class="t-h" tabindex="-1">' + icon('cbtalk') + esc(s.who) + (end ? '' : ' <small>' + (t + 1) + ' of ' + s.turns.length + '</small>') + '</h3>' + (t || log ? '' : '<p class="t-i">' + s.intro + '</p>') + meter('t', 'Tension', D.calm, D.hot) +
        (end ? box(v <= 40 ? 'normal' : 'severe', v <= 40 ? 'check' : 'warn', '<b>' + clean + ' of ' + s.turns.length + ' best sentences.</b> ' + (v <= 40 ? s.good : s.bad)) + '<button type="button" class="btn btn-ghost t-a">' + icon('refresh') + 'Try again</button>' :
          '<p class="cb-bub">' + esc(log ? log.re : T.say) + '</p>' + (log ? '<p class="cb-bub me">' + esc(log.t) + '</p>' + box(log.best ? 'normal' : log.d > 0 ? 'critical' : 'moderate', log.best ? 'check' : 'warn', log.why) + '<button type="button" class="btn t-n">' + (t + 1 === s.turns.length ? 'How did it go?' : 'Go on') + icon('right') + '</button>' :
            '<p class="ic-q">You say:</p><div class="cb-op one">' + shuffle(T.opts.map(function (o, i) { return i; })).map(function (i) { return '<button type="button" data-i="' + i + '">' + esc(T.opts[i].t) + '</button>'; }).join('') + '</div>')) + '</div>';
      press($$('.p-b', host), si); setMeter(host, v, v > 75 ? 'danger' : v > 40 ? 'rising' : 'calmer');
      if (log) { var me = $('.cb-bub.me', host), re = $('.cb-bub:not(.me)', host); me.parentNode.insertBefore(me, re); }
      each(host, '.p-b', function (b, i) { si = i; start(); });
      each(host, '.cb-op button', function (b) { var o = T.opts[+b.dataset.i]; log = { t: o.t, re: o.re, why: o.why, d: o.d, best: best(o, T.opts) }; v = clamp(v + o.d, 3, 97); if (t === D.scns[si].turns.length - 1 && !log.best) v = Math.max(v, 78); if (log.best) clean += 1; paint(); foc(); });
      each(host, '.t-n', function () { log = null; t += 1; paint(); foc(); });
      each(host, '.t-a', function () { start(); foc(); });
    }
    start();
  }

  /* ------------------------------------------------------------ the room, from above */
  function Room(host, data) {
    var D = data.cbroom, fx, last; host.classList.add('ic', 'cb');
    function top(x, y, c, rot, sk, st, ly) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><ellipse rx="22" ry="11" fill="' + c + '"/><path d="M-17 -2v-13M17 -2v-13" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/><circle r="9.500" fill="' + sk + '" stroke="#3a2c22" stroke-width="3"/></g>'; }
    function fig() {
      var ex = fx.exit, cl = fx.close, s = '<rect x="4" y="4" width="332" height="246" rx="8" fill="#f6f9fc" stroke="#52637a" stroke-width="6"/>';
      s += '<path d="M272 250h52" stroke="#f6f9fc" stroke-width="9"/><path d="M272 250A52 52 0 0 1 324 198" fill="none" stroke="#7c93ab" stroke-width="2" stroke-dasharray="5 4"/><path d="M324 250V198" stroke="#7c93ab" stroke-width="5"/><text x="298" y="270" text-anchor="middle">DOOR</text>';
      s += '<rect x="60" y="1" width="86" height="7" fill="#8ecbf5"/><text x="103" y="24" text-anchor="middle" class="s">window</text>';
      s += '<rect x="22" y="84" width="112" height="76" rx="10" fill="#fff" stroke="#9fb1c4" stroke-width="3"/><rect x="28" y="92" width="26" height="60" rx="8" fill="#dbe4ee"/>';
      s += top(150, 122, '#9cc3e6', 90, '#e8b996');
      /* nurse: trapped by the window / too close, or two arm's lengths away with the door behind */
      var nx = ex ? (cl ? 266 : 212) : (cl ? 226 : 196), ny = ex ? 150 : (cl ? 50 : 74);
      s += '<path d="M176 ' + (122 + (ny - 122) * .15) + 'L' + (nx - 18) + ' ' + ny + '" stroke="' + (cl ? '#2b8a3e' : '#c92a2a') + '" stroke-width="2.500" stroke-dasharray="6 4"/>';
      if (ex) s += '<path d="M' + (nx + 14) + ' ' + (ny + 22) + 'L298 ' + (fx.cart ? 236 : 194) + '" stroke="#2b8a3e" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/>';
      s += top(nx, ny, '#0e7c86', -90, '#8d5b3c');
      s += '<g transform="translate(' + (fx.cart ? '34 212' : '274 206') + ')"><rect width="48" height="24" rx="4" fill="#ced4da" stroke="#52637a" stroke-width="2"/><path d="M8 8h32M8 16h32" stroke="#52637a" stroke-width="2"/></g>';
      if (!fx.tray) s += '<g transform="translate(150 184)"><rect x="-26" y="-13" width="52" height="26" rx="4" fill="#fff3bf" stroke="#8f6b00" stroke-width="2"/><path d="M-16 -6L4 6M-16 6L4 -6" stroke="#495057" stroke-width="2.500"/><circle cx="14" cy="0" r="6" fill="#fff" stroke="#8f6b00" stroke-width="2"/></g>';
      s += fx.pole ? '' : '<g transform="translate(152 66) scale(1.3)" stroke="#495057" stroke-width="3"><path d="M-11 0H11M0 -11V11M-8 -8L8 8M-8 8L8 -8"/><circle r="4" fill="#fff"/></g>';
      /* close-up of the nurse */
      s += '<g transform="translate(8 286)"><rect width="324" height="104" rx="10" fill="#e6f4f1"/><path d="M44 104V84C44 66 74 62 92 60H112C130 62 160 66 160 84V104Z" fill="#0e7c86"/><g transform="translate(102 42) scale(.78)">' + face({ eyes: 'open', hair: '#5a3a22' }, SKIN[2]) + '</g>' +
        (fx.steth ? '<path d="M138 92q10 -10 18 2" fill="none" stroke="#343a40" stroke-width="4"/>' : '<path d="M82 60C80 90 124 90 122 60M103 82v14" fill="none" stroke="#343a40" stroke-width="5" stroke-linecap="round"/><circle cx="103" cy="98" r="6" fill="#adb5bd" stroke="#343a40" stroke-width="2"/>') +
        (fx.lany ? '<rect x="60" y="78" width="16" height="20" rx="3" fill="#fff" stroke="#0b2545" stroke-width="2"/>' : '<path d="M90 62L84 88M114 62L88 88" stroke="#e03131" stroke-width="3.500"/><rect x="76" y="84" width="17" height="19" rx="3" fill="#fff" stroke="#0b2545" stroke-width="2"/>') +
        '<text x="186" y="26">On you</text><text x="186" y="' + 50 + '" class="s">' + (fx.steth ? 'stethoscope in pocket' : 'cord around the neck') + '</text><text x="186" y="70" class="s">' + (fx.lany ? 'clip badge' : 'fixed lanyard') + '</text></g>';
      D.items.forEach(function (x, i) { var p = fx[x.id] && x.to ? x.to : [x.x, x.y]; s += '<g class="cb-rp' + (fx[x.id] ? ' ok' : '') + (last === i ? ' on' : '') + '" data-i="' + i + '"><circle class="h" cx="' + p[0] + '" cy="' + p[1] + '" r="22"/><circle class="d" cx="' + p[0] + '" cy="' + p[1] + '" r="11"/>' + (fx[x.id] ? '<path d="M' + (p[0] - 5) + ' ' + p[1] + 'l4 4 7 -8"/>' : '<text x="' + p[0] + '" y="' + (p[1] + 4.500) + '" text-anchor="middle">' + (i + 1) + '</text>') + '</g>'; });
      return '<svg class="ic-svg cb-room" viewBox="0 0 340 396" role="img" aria-label="Room seen from above and the nurse close up, ' + Object.keys(fx).length + ' of ' + D.items.length + ' fixed">' + s + '</svg>';
    }
    function start() {
      fx = {}; last = -1;
      host.innerHTML = '<div class="card"><p class="t-i">' + D.intro + '</p><div class="ic-two cb-2"><div class="r-f"></div><div><div class="ic-chips cb-rc" style="--n:2">' + D.items.map(function (x, i) { return '<button type="button" class="chip-b"><b>' + (i + 1) + '</b> ' + esc(x.label) + '</button>'; }).join('') + '</div><div class="r-t" aria-live="polite"></div></div></div></div>';
      each(host, '.cb-rc button', function (b, i) { fix(i); }); paint();
    }
    function fix(i) { fx[D.items[i].id] = 1; last = i; paint(); }
    function paint() {
      $('.r-f', host).innerHTML = fig(); var n = Object.keys(fx).length;
      $$('.cb-rc button', host).forEach(function (b, i) { b.classList.toggle('ok', !!fx[D.items[i].id]); b.setAttribute('aria-pressed', last === i ? 'true' : 'false'); });
      $('.r-t', host).innerHTML = (last < 0 ? '' : box('normal', 'check', D.items[last].why)) + (n === D.items.length ? box('info', 'star', D.done) + '<button type="button" class="btn btn-ghost r-a">' + icon('refresh') + 'Again</button>' : '');
      each(host, '.cb-rp', function (g) { fix(+g.dataset.i); }); each(host, '.r-a', start);
    }
    start();
  }

  S.register('cbface', Face, 'cbface'); S.register('cbfour', Four, 'cbfour'); S.register('cbrisk', Risk, 'cbrisk'); S.register('cbboard', Board, 'cbboard'); S.register('cbday', Day, 'cbday'); S.register('cbbars', Bars, 'cbbars');
  S.register('cbfind', Find, 'cbfind'); S.register('cbladder', Ladder, 'cbladder'); S.register('cbtalk', Talk, 'cbtalk'); S.register('cbroom', Room, 'cbroom');
  window.CalmUI = { bed: bed, scene: scene };
})();
