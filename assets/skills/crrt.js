/*!
 * CrrtUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/crrt.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in crrt.css.
 * The machine is invented. All drawings are original: no maker's cabinet, screen, logo or picture was traced or copied.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   crwhy    { clocks:[{big, label, hours, color, text (html), dip:boolean}], cap (html), why:[{icon, label, text (html)}], note (html) }
 *   crtypes  { items:[{id:'scuf'|'cvvh'|'cvvhd'|'cvvhdf', label, name, moves (html), good (html), bags:['rep','dia','waste']}], letters:[{l, word, on:[ids]}], note (html) }
 *   crflow   { steps:[{spot (id in SPOT), label, text (html)}], note (html) }                 follow the blood, one part at a time
 *   crshift  { items:[{icon, when, color, points:[html]}] }                                     the shift as a time line
 *   crround  { title, spots:[{spot, label, ok (html), bad (html)}], done (html) }               hourly round on the same machine
 *   crcalc   { start:{inn, out, goal}, clean (mL/h), notes:[html] }                             fluid removal
 *   cralarm  { items:[{id, label, icon, sev, spot, p:{a,f,r,e}, what (html), steps:[html], trap? (html)}], normal:{a,f,r,e}, note (html) }   pressures in mmHg
 *   crclog   { items:[{id:'clog'|'clot', label, tmp, drop, text (html), act (html)}] }          two ways a filter fails
 *   crthin   { items:[{icon, label, text (html)}] }
 *   crtake   { items:[{id:'heat'|'bp'|'salt'|'drug'|'blood'|'move', label, big, color, art (svg paths, 24 x 24), text (html), act (html)}] }   six things CRRT changes, around a body
 *   crquiz   { title (for the copied text), items:[{tag, q, options:[{text, ok?, why}], point}] }   A–D stay in the written order; copies results as text
 *
 * PUBLIC: window.CrrtUI = { pull(in, out, goal) -> mL/h, tmp(p), drop(p) }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('CrrtUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    crkid: '<path d="M8 3C4.500 3 3 6.500 3 10s1.500 7 5 7c2 0 2.500-1.500 2.500-3S9 11.500 9 10s1.500-2 1.500-4S10 3 8 3z"/><path d="M16 3c3.500 0 5 3.500 5 7s-1.500 7-5 7c-2 0-2.500-1.500-2.500-3s1.500-2.500 1.500-4-1.500-2-1.500-4S14 3 16 3z"/><path d="M9.500 10.500c2 2 1.500 6 1.500 10M14.500 10.500c-2 2-1.500 6-1.500 10"/>',
    crwater: '<path d="M12 3s6 6.600 6 11a6 6 0 0 1-12 0c0-4.400 6-11 6-11z"/>',
    crkplus: '<path d="M5 5v14M13 5l-8 8M8 10.500L13 19M19 7v6M16 10h6"/>',
    cracid: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.500 15h9"/>',
    crhead: '<path d="M9 21v-4c-4-1-5-4-5-7a7 7 0 0 1 14 0l2 4h-2v3h-4v4"/><path d="M9 8l2 2-2 2M14 8v4"/>',
    crlist: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2.500h6v3H9zM8.500 11l1.500 1.500L12.500 10M8.500 16l1.500 1.500 2.500-2.500M15 11.500h1.500M15 16.500h1.500"/>',
    crplay: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
    crclock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
    crbag: '<path d="M7 4h10v12a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4zM12 1.500V4M12 20v2.500M7 10h10"/>',
    crstop: '<circle cx="12" cy="12" r="9"/><rect x="9" y="9" width="6" height="6"/>',
    crpull: '<path d="M4 12h13M12 7l5 5-5 5"/><path d="M4 7v10"/>',
    crback: '<path d="M20 12H7M12 7l-5 5 5 5"/><path d="M20 7v10"/>',
    croff: '<path d="M3 12h6M15 12h6M9 9v6M15 9v6M11 5l2 2M13 17l-2 2"/>',
    crfilt: '<rect x="7" y="3" width="10" height="18" rx="3"/><path d="M10 6v12M12 6v12M14 6v12"/>',
    crair: '<circle cx="8" cy="15" r="3.500"/><circle cx="15.500" cy="9" r="2.500"/><circle cx="16" cy="17" r="1.500"/><circle cx="9" cy="6.500" r="1.500"/>',
    crnone: '<circle cx="12" cy="12" r="9"/><path d="M6 18L18 6"/>',
    crhep: '<path d="M8 2h8a1 1 0 0 1 1 1v9a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3V3a1 1 0 0 1 1-1zM7 8h10M12 15v7"/>',
    crcit: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/><path d="M12 6v12M6.800 9l10.400 6M17.200 9L6.800 15"/>',
    crcopy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>',
    pill: '<rect x="2" y="8.500" width="20" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.700 8.700l4.600 6.600"/>',
    shield: '<path d="M12 3l7 3v5.500c0 4.500-3 8-7 9.500-4-1.500-7-5-7-9.500V6z"/><path d="M9 12l2.200 2.200L15.500 10"/>',
    crstar: '<path d="M12 3l2.700 5.600 6.100.900-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function byId(a, id) { return a.filter(function (x) { return x.id === id; })[0]; }
  function verdict(sev, html) { return '<div class="cr-vd" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function note(h) { return h ? '<p class="cr-note">' + h + '</p>' : ''; }
  var RED = '#c92a2a', BLUE = '#1c63c9', GREEN = '#2b9348', YEL = '#f0b400', INK = '#0b2545', T = 'font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-weight="700"';

  /* ------------------------------------------------------------ the machine (400 x 560), used by crflow, crround and cralarm */
  var PIN = { patient: [22, 474], cath: [116, 480], pump: [189, 198], thin: [122, 280], filter: [298, 182], waste: [342, 398], trap: [163, 332], warmer: [126, 412], screen: [246, 92], clean: [221, 398] };   // where the number sits, so that it hides nothing
  var SPOT = { // x, y, ring radius (or half width, half height)
    patient: [46, 503, 34], cath: [87, 494, 20], lines: [76, 300, 22], pump: [150, 170, 36], thin: [122, 240, 27], filter: [254, 207, 44], waste: [342, 420, 45, 45], trap: [163, 288, 32],
    warmer: [94, 412, 30], screen: [246, 57, 137, 40], clean: [219, 420, 86, 45], ret: [94, 366, 22], leak: [336, 246, 24]
  };
  function pipe(d, c) {
    return '<path d="' + d + '" fill="none" stroke="#31445a" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path class="cr-run" d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.6" stroke-dasharray="3 15" stroke-linecap="round"/>';
  }
  function bag(x, w, fill, level, l1, l2) {
    var h = 76, y = 382, t = y + h - level;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="#fff" stroke="#6d849c" stroke-width="2"/><path d="M' + (x + 2) + ' ' + t + 'H' + (x + w - 2) + 'V' + (y + h - 9) + 'q0 7-7 7H' + (x + 9) + 'q-7 0-7-7z" fill="' + fill + '"/><path d="M' + (x + w / 2) + ' ' + (y - 9) + 'v9" stroke="#6d849c" stroke-width="4"/>' +
      '<text ' + T + ' x="' + (x + w / 2) + '" y="' + (y + 43) + '" text-anchor="middle" font-size="12.500" fill="' + INK + '">' + l1 + '</text>' + (l2 ? '<text ' + T + ' x="' + (x + w / 2) + '" y="' + (y + 59) + '" text-anchor="middle" font-size="12.500" fill="' + INK + '">' + l2 + '</text>' : '');
  }
  function machine(o) {
    o = o || {};
    var P = o.p || { a: -80, f: 150, r: 90, e: 40 }, pink = o.waste === 'pink', s = '';
    s += '<rect width="400" height="560" rx="16" fill="#e9f1f8"/><rect y="470" width="400" height="90" fill="#cfdfec"/>';
    // cabinet, screen, hook bar
    s += '<rect x="104" y="12" width="284" height="346" rx="20" fill="#fdfeff" stroke="#8aa0b6" stroke-width="2.500"/><path d="M104 100h284" stroke="#d5e0ea" stroke-width="2"/><rect x="116" y="24" width="260" height="66" rx="10" fill="#0a1c33"/>';
    s += [['access', P.a, '#ff8787'], ['filter', P.f, '#ffd8a8'], ['return', P.r, '#91c4ff'], ['take off', o.pull == null ? 150 : o.pull, '#ffe066']].map(function (q, i) {
      var x = 149 + i * 64; return '<text ' + T + ' x="' + x + '" y="46" text-anchor="middle" font-size="13" fill="#c9d9ea">' + q[0] + '</text><text ' + T + ' x="' + x + '" y="73" text-anchor="middle" font-size="21" fill="' + q[2] + '">' + String(q[1]).replace('-', '−') + '</text>'; }).join('');
    s += '<rect x="132" y="366" width="252" height="9" rx="4.500" fill="#6d849c"/>';
    // fluid lines
    s += pipe('M212 384V320', GREEN) + pipe('M261 384V352Q261 340 273 340H288Q300 340 300 328V290Q300 278 288 278H272', GREEN) + pipe('M272 138H324Q336 138 336 150V384', pink ? '#e58a7a' : YEL);
    // blood lines
    s += pipe('M78 482V182Q78 170 90 170H190Q202 170 202 158V118Q202 106 214 106H242Q254 106 254 118', RED);
    s += pipe('M254 296V306Q254 318 242 318H212Q200 318 200 306V262Q200 250 188 250H175Q163 250 163 262V330Q163 342 151 342H106Q96 342 96 352V482', BLUE);
    // filter
    s += '<rect x="235" y="116" width="38" height="182" rx="12" fill="#dff3e4" stroke="#31445a" stroke-width="3"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + (242 + i * 6) + ' 130v154" stroke="' + (o.clot && i < 3 ? '#4a0e14' : '#d9414e') + '" stroke-width="3.600"/>'; }).join('') + '<rect x="235" y="116" width="38" height="12" rx="5" fill="' + (o.clot ? '#6b1a22' : '#e8939b') + '" stroke="#31445a" stroke-width="2.500"/><rect x="235" y="286" width="38" height="12" rx="5" fill="#8fb6ea" stroke="#31445a" stroke-width="2.500"/>';
    if (!o.clot) s += '<text ' + T + ' x="281" y="212" font-size="15" fill="' + INK + '">filter</text>';
    // pump
    s += '<circle cx="150" cy="170" r="28" fill="#e6edf5" stroke="#5b7391" stroke-width="3"/><g class="cr-spin"><path d="M150 170v-20M150 170l17.300 10M150 170l-17.300 10" stroke="#5b7391" stroke-width="7" stroke-linecap="round"/></g><circle cx="150" cy="170" r="5" fill="#31445a"/><text ' + T + ' x="150" y="132" text-anchor="middle" font-size="15" fill="' + INK + '">pump</text>';
    // blood thinner
    s += '<path d="M117 216V176" stroke="#7048b8" stroke-width="5"/><rect x="108" y="214" width="30" height="52" rx="6" fill="#efe8fc" stroke="#7048b8" stroke-width="2.500"/><path d="M116 224h14M116 232h14M116 240h14M123 248v12" stroke="#7048b8" stroke-width="3"/>';
    // air trap, leak eye, warmer, pressure pods
    s += '<rect x="149" y="262" width="28" height="52" rx="8" fill="#fff" stroke="#31445a" stroke-width="2.500"/><path d="M151.500 ' + (o.air ? 296 : 280) + 'h23v' + (o.air ? 9 : 25) + 'q0 6-6 6h-11q-6 0-6-6z" fill="#4f7fd1"/>' + (o.air ? '<g fill="#fff" stroke="#1c63c9" stroke-width="1.800"><circle cx="158" cy="288" r="4"/><circle cx="168" cy="281" r="5"/><circle cx="164" cy="300" r="3.500"/><circle cx="163" cy="331" r="3.600"/></g>' : '');
    s += '<rect x="322" y="236" width="28" height="20" rx="5" fill="#22384f"/><circle cx="336" cy="246" r="5" fill="' + (pink ? '#ff6b6b' : '#ffe066') + '"/>';
    s += '<rect x="82" y="388" width="28" height="48" rx="8" fill="#ffd8a8" stroke="#c2620a" stroke-width="2.500"/><path d="M89 398q4 4 0 8t0 8 0 8M97 398q4 4 0 8t0 8 0 8" fill="none" stroke="#c2620a" stroke-width="2.600" stroke-linecap="round"/>';
    s += [[78, 336, RED], [202, 140, '#c2620a'], [122, 342, BLUE], [336, 186, '#a07800']].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="9" fill="#fff" stroke="' + q[2] + '" stroke-width="3.500"/><path d="M' + q[0] + ' ' + q[1] + 'l4-4" stroke="' + q[2] + '" stroke-width="2.600" stroke-linecap="round"/>'; }).join('');
    // bags
    s += bag(140, 78, '#c9ecd2', 60, 'replace-', 'ment') + bag(224, 74, '#c9ecd2', 52, 'dialysate') + bag(304, 76, pink ? '#f2a79b' : '#ffe58a', 42, 'waste');
    // patient in bed
    s += '<rect x="6" y="516" width="388" height="38" rx="12" fill="#fff" stroke="#9db4c8" stroke-width="2"/><rect x="12" y="492" width="70" height="34" rx="14" fill="#fff" stroke="#9db4c8" stroke-width="2"/><path d="M68 540C72 508 96 500 132 500H320C360 500 384 512 390 540Z" fill="#8fb3d9" stroke="#5f86b0" stroke-width="2"/><path d="M62 500q14 2 26 4v16H60z" fill="#b9825a"/><circle cx="46" cy="502" r="21" fill="#b9825a" stroke="#8a5c3a" stroke-width="2"/><path d="M26 498a21 21 0 0 1 33-13c-9-2-24 1-33 13z" fill="#2b2320"/><path d="M50 500h6M46 511h8" stroke="#4e311d" stroke-width="2.600" stroke-linecap="round"/>';
    s += (o.off ? '<path d="M96 482l22 12" stroke="' + BLUE + '" stroke-width="8" stroke-linecap="round"/><ellipse cx="140" cy="516" rx="42" ry="11" fill="#c92a2a"/><circle cx="116" cy="508" r="5" fill="#c92a2a"/>' : '') + '<path d="M78 480v6l9 12M96 480v6l-9 12' + '" stroke="#f5f8fb" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M78 478v9" stroke="' + RED + '" stroke-width="9"/><path d="M96 478v9" stroke="' + (o.off ? '#c7d3df' : BLUE) + '" stroke-width="9"/>';
    return s;
  }
  function ring(id, c) {
    var q = SPOT[id]; if (!q) return '';
    var sh = q.length > 3 ? '<rect class="cr-ring" x="' + (q[0] - q[2]) + '" y="' + (q[1] - q[3]) + '" width="' + q[2] * 2 + '" height="' + q[3] * 2 + '" rx="14" fill="none"' : '<circle class="cr-ring" cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="none"';
    return sh + ' stroke="#fff" stroke-width="9"/>' + sh + ' stroke="' + (c || '#e8590c') + '" stroke-width="5"/>';
  }
  function place(id) { return PIN[id] || SPOT[id]; }
  function pin(q, n, cls, lab, i, dark) {
    return '<g class="cr-pin ' + cls + '" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(lab) + '"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="24" fill="#fff" fill-opacity="0"/><circle class="cr-pc" cx="' + q[0] + '" cy="' + q[1] + '" r="15" fill="' + (dark || INK) + '" stroke="#fff" stroke-width="3"/><text ' + T + ' x="' + q[0] + '" y="' + (q[1] + 5.500) + '" text-anchor="middle" font-size="16" fill="#fff">' + n + '</text></g>';
  }
  function pinTap(host, fn) { $$('.cr-pin', host).forEach(function (g) { var f = function () { fn(+g.dataset.i); }; g.addEventListener('click', f); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); }); }
  function box(inner, label) { return '<svg class="cr-svg" viewBox="0 0 400 560" role="group" aria-label="' + esc(label) + '">' + inner + '</svg>'; }

  /* ------------------------------------------------------------ 1) why: two 24-hour clocks and the reasons */
  function clockPic(c) {
    var r = 52, C = 2 * Math.PI * r, on = C * c.hours / 24, w = '', x, y;
    for (x = 0; x <= 150; x += 3) { y = c.dip ? 30 - (x > 25 && x < 70 ? 24 * Math.sin((x - 25) / 45 * Math.PI) * -1 : 0) : 30 + 2.500 * Math.sin(x / 14); w += (x ? 'L' : 'M') + (145 + x) + ' ' + (y + 40).toFixed(1); }
    return '<svg class="cr-svg" viewBox="0 0 310 140" role="img" aria-label="' + esc(c.label + ': ' + c.big) + '"><circle cx="68" cy="70" r="' + r + '" fill="#fff" stroke="#dbe5ee" stroke-width="18"/><circle cx="68" cy="70" r="' + r + '" fill="none" stroke="' + c.color + '" stroke-width="18" stroke-dasharray="' + on.toFixed(1) + ' ' + (C - on + 0.1).toFixed(1) + '" transform="rotate(-90 68 70)"/><text ' + T + ' x="68" y="68" text-anchor="middle" font-size="22" fill="' + INK + '">' + esc(c.big) + '</text><text ' + T + ' x="68" y="88" text-anchor="middle" font-size="14" fill="#4a5b70">a day</text>' +
      '<rect x="138" y="26" width="166" height="92" rx="10" fill="#0a1c33"/><text ' + T + ' x="148" y="46" font-size="14" fill="#c9d9ea">blood pressure</text><path d="' + w + '" fill="none" stroke="' + (c.dip ? '#ff8787' : '#69db7c') + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }
  function Why(host, data) {
    var D = data.crwhy; host.classList.add('cr');
    host.innerHTML = '<div class="cr-2">' + D.clocks.map(function (c) { return '<div class="card cr-ck" style="--c:' + c.color + '"><h3>' + esc(c.label) + '</h3>' + clockPic(c) + '<p>' + c.text + '</p></div>'; }).join('') + '</div>' + note(D.cap) +
      '<h3 class="cr-h">Why start it?</h3><div class="cr-4">' + D.why.map(function (w) { return '<div class="cr-w">' + icon(w.icon) + '<b>' + esc(w.label) + '</b><span>' + w.text + '</span></div>'; }).join('') + '</div>' + note(D.note);
  }

  /* ------------------------------------------------------------ 2) types: a close look at one thread of the filter */
  function close(id) {
    var F = id === 'cvvh' || id === 'cvvhdf', Di = id === 'cvvhd' || id === 'cvvhdf', s = '', i;
    s += '<rect width="400" height="262" rx="14" fill="#f4f8fc"/><rect x="10" y="30" width="380" height="84" rx="10" fill="#ffdfe0"/><rect x="10" y="142" width="380" height="84" rx="10" fill="' + (Di ? '#d6f1dd' : '#fff3c4') + '"/>';
    s += '<text ' + T + ' x="14" y="21" font-size="15" fill="#a61e1e">blood runs this way</text><path d="M170 16h60m-10-6l10 6-10 6" fill="none" stroke="#a61e1e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    s += Di ? '<text ' + T + ' x="386" y="250" text-anchor="end" font-size="15" fill="#1f6b34">clean dialysate runs the other way</text><path d="M116 245H56m10-6l-10 6 10 6" fill="none" stroke="#1f6b34" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : '<text ' + T + ' x="14" y="250" font-size="15" fill="#7a5a00">waste side: no dialysate</text>';
    for (i = 0; i < 9; i++) s += '<rect x="' + (14 + i * 42.500) + '" y="121" width="30" height="14" rx="6" fill="#51677f"/>';
    [[40, 50], [92, 92], [150, 52], [206, 92], [262, 50], [318, 90], [366, 54]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="14" ry="10" fill="#d9414e"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="6" ry="3.600" fill="#ee8f96"/>'; });
    var gaps = [50.250, 92.750, 135.250, 177.750, 220.250, 262.750, 305.250, 347.750];
    gaps.forEach(function (g, n) {
      var x = g + 0, water = id === 'scuf' ? n % 2 === 0 : F && n % 2 === 0, drift = Di && n % 2 === 1;
      if (water) s += '<path d="M' + x + ' 84v84" stroke="#2f8fdc" stroke-width="' + (F ? 11 : 6) + '" stroke-opacity=".85" stroke-linecap="round"/><path d="M' + (x - (F ? 13 : 9)) + ' 164h' + (F ? 26 : 18) + 'l-' + (F ? 13 : 9) + ' ' + (F ? 17 : 13) + 'z" fill="#2f8fdc"/>';
      if (drift) s += '<path d="M' + x + ' 92v74" stroke="#c77700" stroke-width="3.500" stroke-dasharray="2 8" stroke-linecap="round"/><path d="M' + (x - 6) + ' 164l6 8 6-8" fill="none" stroke="#c77700" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    var small = [[66, 74], [118, 58], [182, 72], [236, 74], [290, 88], [340, 60]], mid = [[70, 100], [174, 100], [342, 104]];
    small.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#f08c00" stroke="#8f4d00" stroke-width="1.500"/>'; }); mid.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#9c6ade" stroke="#5f3dc4" stroke-width="1.800"/>'; });
    if (F || Di) [[72, 196], [112, 184], [158, 204], [200, 186], [284, 200], [326, 188], [372, 204]].forEach(function (p, n) { s += '<g class="cr-fall" style="animation-delay:-' + (n * 0.4) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#f08c00" stroke="#8f4d00" stroke-width="1.500"/></g>'; });
    if (F) [[92, 210], [180, 210], [250, 206], [348, 208]].forEach(function (p, n) { s += '<g class="cr-fall" style="animation-delay:-' + (n * 0.6) + 's"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#9c6ade" stroke="#5f3dc4" stroke-width="1.800"/></g>'; });
    if (!Di) [[34, 200], [128, 210], [232, 194], [306, 210]].forEach(function (p, n) { s += '<g class="cr-fall" style="animation-delay:-' + (n * 0.5) + 's"><path d="M' + p[0] + ' ' + (p[1] - 9) + 'q8 9 0 15q-8-6 0-15z" fill="#2f8fdc"/></g>'; });
    return s;
  }
  function bagIc(on, c, label) { return '<div class="cr-bg' + (on ? ' on' : '') + '"><svg viewBox="0 0 48 60" aria-hidden="true"><path d="M24 2v6" stroke="#6d849c" stroke-width="4"/><rect x="6" y="8" width="36" height="42" rx="8" fill="#fff" stroke="' + (on ? '#31445a' : '#b6c4d2') + '" stroke-width="2.500"/>' + (on ? '<path d="M8 22h32v20q0 6-6 6H14q-6 0-6-6z" fill="' + c + '"/>' : '<path d="M12 44L36 14" stroke="#b6c4d2" stroke-width="3"/>') + '<path d="M24 50v8" stroke="#6d849c" stroke-width="4"/></svg><span>' + label + (on ? '' : '<span class="sr-only"> not used</span>') + '</span></div>'; }
  function Types(host, data) {
    var D = data.crtypes; host.classList.add('cr');
    host.innerHTML = '<div class="card"><div class="cr-seg" role="group" aria-label="Type of CRRT">' + D.items.map(function (x) { return '<button type="button" data-id="' + x.id + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="cr-ty"><div><div class="cr-zoom"></div><ul class="cr-key"><li><i style="background:#2f8fdc"></i>water</li><li><i style="background:#f08c00"></i>small waste: potassium, urea</li><li><i style="background:#9c6ade"></i>middle-size waste</li><li><i style="background:#d9414e"></i>blood cells: they stay</li></ul></div><div class="cr-tx" aria-live="polite"></div></div></div>' + note(D.note);
    function show(id) {
      var x = byId(D.items, id), has = function (k) { return x.bags.indexOf(k) >= 0; };
      pressed($$('.cr-seg button', host), function (b) { return b.dataset.id === id; });
      $('.cr-zoom', host).innerHTML = '<svg class="cr-svg" viewBox="0 0 400 262" role="img" aria-label="' + esc('Close look inside the filter, ' + x.label) + '">' + close(id) + '</svg>';
      $('.cr-tx', host).innerHTML = '<div class="cr-let" aria-hidden="true">' + (id === 'scuf' ? '' : D.letters.map(function (q) { var on = q.on.indexOf(id) >= 0; return '<span class="' + (on ? 'on' : '') + '"><b>' + q.l + '</b>' + esc(q.word) + '</span>'; }).join('')) + '</div><h3>' + esc(x.name) + '</h3><p class="cr-big">' + x.moves + '</p><p>' + x.good + '</p><h4>What hangs on the machine</h4><div class="cr-bags">' + bagIc(has('dia'), '#bfe8ca', 'Dialysate') + bagIc(has('rep'), '#bfe8ca', 'Replacement') + bagIc(has('waste'), '#ffe58a', 'Waste') + '</div>';
    }
    each(host, '.cr-seg button', function (b) { show(b.dataset.id); }); show(D.start || D.items[0].id);
  }

  /* ------------------------------------------------------------ 3) follow the blood */
  function Flow(host, data) {
    var D = data.crflow, N = D.steps.length, at = 0; host.classList.add('cr');
    host.innerHTML = '<div class="card cr-side"><div class="cr-pic"></div><div class="cr-cap"><div class="cr-dots" aria-hidden="true">' + D.steps.map(function () { return '<i></i>'; }).join('') + '</div><div class="cr-say" aria-live="polite"></div><div class="cr-nav"><button type="button" class="btn btn-ghost" data-m="-1">Back</button><button type="button" class="btn" data-m="1"></button></div><div class="cr-chips cr-wide">' + D.steps.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-pressed="false"><i>' + (i + 1) + '</i>' + esc(x.label) + '</button>'; }).join('') + '</div><ul class="cr-key"><li><i style="background:' + RED + '"></i>blood out</li><li><i style="background:' + BLUE + '"></i>blood back</li><li><i style="background:' + GREEN + '"></i>clean fluid</li><li><i style="background:' + YEL + '"></i>waste</li><li><i class="cr-pod"></i>pressure sensor</li></ul></div></div>' + note(D.note);
    function show(i, f) {
      at = (i + N) % N; var x = D.steps[at];
      $('.cr-pic', host).innerHTML = box(machine() + ring(x.spot) + D.steps.map(function (q, n) { return pin(place(q.spot), n + 1, n === at ? 'on' : '', q.label, n, n === at ? '#c2410c' : INK); }).join(''), 'A CRRT machine and the patient. Numbered parts follow the blood.');
      pinTap(host, function (n) { show(n, true); });
      $('.cr-say', host).innerHTML = '<h3><i>' + (at + 1) + '</i>' + esc(x.label) + '</h3><p>' + x.text + '</p>';
      $$('.cr-dots i', host).forEach(function (d, n) { d.className = n <= at ? 'on' : ''; });
      $$('.cr-chips button', host).forEach(function (b, n) { b.classList.toggle('cur', n === at); b.setAttribute('aria-pressed', n === at ? 'true' : 'false'); });
      $('[data-m="1"]', host).textContent = at === N - 1 ? 'Start again' : 'Next: ' + D.steps[at + 1].label.toLowerCase();
      $('[data-m="-1"]', host).disabled = at === 0;
      if (f) $('.cr-pin.on', host).focus({ preventScroll: true });
    }
    each(host, '[data-m]', function (b) { show(at + +b.dataset.m); }); each(host, '.cr-chips button', function (b) { show(+b.dataset.i); }); show(0);
  }

  /* ------------------------------------------------------------ 4) the shift + the hourly round */
  function Shift(host, data) {
    var D = data.crshift; host.classList.add('cr');
    host.innerHTML = '<ol class="cr-line">' + D.items.map(function (x) { return '<li style="--c:' + x.color + '"><span class="cr-ic">' + icon(x.icon) + '</span><div><h3>' + esc(x.when) + '</h3><ul>' + x.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div></li>'; }).join('') + '</ol>';
  }
  function Round(host, data) {
    var D = data.crround, N = D.spots.length, on = {}, cur = -1; host.classList.add('cr');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="cr-bar"><span></span><i><em></em></i></div><div class="cr-side"><div class="cr-pic"></div><div class="cr-cap"><div class="cr-say" aria-live="polite"></div><div class="cr-chips">' + D.spots.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-pressed="false"><i>' + (i + 1) + '</i>' + esc(x.label) + '</button>'; }).join('') + '</div></div></div></div>';
    function show(i, f) {
      if (i >= 0) { on[i] = 1; cur = i; } var n = Object.keys(on).length, x = D.spots[cur];
      $('.cr-pic', host).innerHTML = box(machine() + (x ? ring(x.spot) : '') + D.spots.map(function (q, k) { return pin(place(q.spot), on[k] ? '✓' : k + 1, k === cur ? 'on' : '', q.label, k, k === cur ? '#c2410c' : on[k] ? '#2b8a3e' : INK); }).join(''), 'The machine and the patient with eight things to check');
      pinTap(host, function (k) { show(k, true); });
      $('.cr-bar span', host).textContent = n + ' of ' + N + ' checked'; $('.cr-bar em', host).style.width = (n / N * 100) + '%';
      $$('.cr-chips button', host).forEach(function (b, k) { b.setAttribute('aria-pressed', on[k] ? 'true' : 'false'); b.classList.toggle('cur', k === cur); });
      $('.cr-say', host).innerHTML = x ? '<h3><i>' + (cur + 1) + '</i>' + esc(x.label) + '</h3><p class="cr-ok">' + icon('check') + '<span>' + x.ok + '</span></p><p class="cr-no">' + icon('warn') + '<span>' + x.bad + '</span></p>' + (n === N ? verdict('normal', D.done) : '') : '<p class="cr-big">Tap the numbers. Patient first, then the machine.</p>';
      if (f) { var g = $('.cr-pin.on', host); if (g) g.focus({ preventScroll: true }); }
    }
    each(host, '.cr-chips button', function (b) { show(+b.dataset.i); }); show(-1);
  }

  /* ------------------------------------------------------------ 5) fluid math: both bars are always the same length */
  function pull(inn, out, goal) { return inn - out + goal; }
  function Calc(host, data) {
    var D = data.crcalc, st = { inn: D.start.inn, out: D.start.out, goal: D.start.goal }, MAX = 560; host.classList.add('cr');
    function sl(k, lab, max, c) { return '<label class="cr-sl" style="--c:' + c + '"><span>' + lab + ' <b data-o="' + k + '"></b></span><input type="range" class="rng-neu" data-r="' + k + '" min="0" max="' + max + '" step="10" value="' + st[k] + '"></label>'; }
    host.innerHTML = '<div class="card cr-side cr-ca"><div class="cr-cap">' + sl('inn', 'Goes in: drips, feeds, flushes', 400, '#1c7ed6') + sl('out', 'Leaves on its own: urine, drains', 150, '#c79300') + sl('goal', 'Ordered net loss', 150, '#7048b8') + '</div><div><div class="cr-bars" aria-hidden="true"></div><div class="cr-res" aria-live="polite"></div></div></div><div class="cr-3">' + D.notes.map(function (n) { return '<div class="cr-w">' + n + '</div>'; }).join('') + '</div>';
    function seg(v, c, t) { return v > 0 ? '<i style="width:' + (v / MAX * 100).toFixed(2) + '%;background:' + c + '"><span>' + (v >= 40 ? v : '') + '</span></i>' : ''; }
    function paint() {
      var p = pull(st.inn, st.out, st.goal), m = Math.max(0, p);
      ['inn', 'out', 'goal'].forEach(function (k) { $('[data-o="' + k + '"]', host).textContent = st[k] + ' mL'; });
      $('.cr-bars', host).innerHTML = '<p>Needs to leave this hour</p><div>' + seg(st.inn, '#1c7ed6') + seg(st.goal, '#7048b8') + '</div><ul><li><i style="background:#1c7ed6"></i>went in</li><li><i style="background:#7048b8"></i>net loss</li></ul><p>How it leaves</p><div>' + seg(st.out, '#c79300') + seg(m, '#c2410c') + '</div><ul><li><i style="background:#c79300"></i>urine, drains</li><li><i style="background:#c2410c"></i>machine</li></ul>';
      $('.cr-res', host).innerHTML = p < 0 ? '<p class="cr-eq">Nothing to pull</p><p>More leaves on its own than you need. Ask for a new goal.</p>' : '<p class="cr-eq">' + st.inn + ' − ' + st.out + ' + ' + st.goal + ' = <b>' + p + ' mL/h</b></p><p>Set the machine to take off <b>' + p + ' mL</b> this hour, if your order allows it.</p><p class="cr-wb">' + icon('crbag') + '<span>The waste bag will show about <b>' + (D.clean + p).toLocaleString('en-US') + ' mL</b>: ' + D.clean.toLocaleString('en-US') + ' of clean fluid that ran through, plus your ' + p + '. <b>Chart ' + p + '.</b></span></p>';
    }
    $$('[data-r]', host).forEach(function (r) { r.addEventListener('input', function () { st[r.dataset.r] = +r.value; paint(); }); }); paint();
  }

  /* ------------------------------------------------------------ 6) alarms: gauges + where to look */
  function tmp(p) { return Math.round((p.f + p.r) / 2 - p.e); }
  function drop(p) { return p.f - p.r; }
  var G = [['Access', 'a', -300, 0, -150, -30], ['Filter', 'f', 0, 400, 100, 250], ['Return', 'r', 0, 350, 50, 150], ['Across the wall (TMP)', 't', 0, 400, null, null, 300], ['Lost along the filter (drop)', 'd', 0, 300, null, null, 250]];
  function gauges(p, n) {
    var v = { a: p.a, f: p.f, r: p.r, t: tmp(p), d: drop(p) }, o = { a: n.a, f: n.f, r: n.r, t: tmp(n), d: drop(n) };
    return G.map(function (g) {
      var x = v[g[1]], pc = function (y) { return clamp((y - g[2]) / (g[3] - g[2]) * 100, 1.500, 98.500); }, bad = Math.abs(x - o[g[1]]) >= (g[1] === 'f' ? 70 : 45);
      return '<div class="cr-gg' + (bad ? ' bad' : '') + '"><span>' + g[0] + '<b>' + String(x).replace('-', '−') + '</b></span><div>' + (g[4] != null ? '<i class="u" style="left:' + pc(g[4]) + '%;width:' + (pc(g[5]) - pc(g[4])) + '%"></i>' : '<i class="h" style="left:' + pc(g[6]) + '%;right:0"></i>') + '<i class="was" style="left:' + pc(o[g[1]]) + '%"></i><i class="n" style="left:' + pc(x) + '%"></i></div></div>';
    }).join('');
  }
  function Alarm(host, data) {
    var D = data.cralarm; host.classList.add('cr');
    host.innerHTML = '<div class="card"><div class="cr-al" role="group" aria-label="Pick a problem">' + D.items.map(function (x) { return '<button type="button" data-id="' + x.id + '" style="' + sevVars(x.sev) + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="cr-side"><div class="cr-pic"></div><div class="cr-cap"><div class="cr-do" aria-live="polite"></div><div class="cr-gs"></div><ul class="cr-key"><li><i style="background:#b2e0bd"></i>often seen</li><li><i style="background:#ffc9c9"></i>alarm in some units</li><li><i class="cr-was"></i>an hour ago</li></ul></div></div></div>' + note(D.note);
    function show(id) {
      var x = byId(D.items, id);
      pressed($$('.cr-al button', host), function (b) { return b.dataset.id === id; });
      $('.cr-pic', host).innerHTML = box(machine({ p: x.p, waste: x.id === 'pink' ? 'pink' : '', air: x.id === 'air', off: x.id === 'off', clot: x.id === 'clot', pull: x.stopped ? 0 : 150 }) + ring(x.spot, '#c92a2a'), 'The machine. The trouble spot is circled: ' + x.label);
      $('.cr-do', host).innerHTML = '<p class="cr-big">' + x.what + '</p><ol class="cr-st">' + x.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' + (x.trap ? verdict(x.sev === 'critical' ? 'critical' : 'severe', x.trap) : '');
      $('.cr-gs', host).innerHTML = gauges(x.p, D.normal);
    }
    each(host, '.cr-al button', function (b) { show(b.dataset.id); }); show(D.items[0].id);
  }
  function Clog(host, data) {
    var D = data.crclog; host.classList.add('cr');
    function tube(id) {
      var s = '<rect width="320" height="132" rx="12" fill="#e2f4e7"/><rect x="0" y="34" width="320" height="64" fill="#ffd3d6"/>', i, c = id === 'clot';
      for (i = 0; i < 8; i++) s += '<rect x="' + (6 + i * 40) + '" y="26" width="28" height="9" rx="4" fill="#51677f"/><rect x="' + (6 + i * 40) + '" y="97" width="28" height="9" rx="4" fill="#51677f"/>' + (i < 7 && !c ? '<circle cx="' + (40 + i * 40) + '" cy="31" r="6.500" fill="#c77700"/><circle cx="' + (40 + i * 40) + '" cy="101" r="6.500" fill="#c77700"/>' : '');
      if (c) s += '<path d="M150 34C140 52 158 60 146 72S152 92 148 98H246C254 84 238 78 248 62S240 44 246 34Z" fill="#5c0f18"/><path d="M20 66h92m-12-9l12 9-12 9" fill="none" stroke="#a61e1e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M272 58l14 16M286 58l-14 16" stroke="#a61e1e" stroke-width="5" stroke-linecap="round"/>';
      else s += '<path d="M20 66h270m-12-9l12 9-12 9" fill="none" stroke="#a61e1e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
      return '<svg class="cr-svg" viewBox="0 0 320 132" role="img" aria-label="' + (c ? 'A clot blocks the inside of the thread' : 'Blood still flows, but the holes in the wall are plugged') + '">' + s + '</svg>';
    }
    host.innerHTML = '<h3 class="cr-h">Two ways a filter fails</h3><div class="cr-2">' + D.items.map(function (x) { return '<div class="card cr-ck"><h3>' + esc(x.label) + '</h3>' + tube(x.id) + '<div class="cr-ud"><span class="up">TMP<b>' + esc(x.tmp) + '</b></span><span class="' + (x.id === 'clot' ? 'up' : 'ok') + '">Drop<b>' + esc(x.drop) + '</b></span></div><p>' + x.text + '</p><p>' + x.act + '</p></div>'; }).join('') + '</div>';
  }

  /* ------------------------------------------------------------ 7) blood thinner */
  function Thin(host, data) { var D = data.crthin; host.classList.add('cr'); host.innerHTML = '<h3 class="cr-h">What keeps the filter open?</h3><div class="cr-3">' + D.items.map(function (x) { return '<div class="cr-w">' + icon(x.icon) + '<b>' + esc(x.label) + '</b><span>' + x.text + '</span></div>'; }).join('') + '</div>'; }

  /* ------------------------------------------------------------ 7b) what it takes from the patient */
  var TK = { heat: [70, 62], bp: [70, 176], salt: [70, 290], drug: [330, 62], blood: [330, 176], move: [330, 290] };
  function Take(host, data) {
    var D = data.crtake; host.classList.add('cr');
    host.innerHTML = '<div class="card cr-side"><div class="cr-pic"></div><div class="cr-cap cr-tk" aria-live="polite"></div></div>';
    function show(id, f) {
      var x = byId(D.items, id), s = '<rect width="400" height="352" rx="16" fill="#e9f1f8"/><path d="M200 24a32 34 0 0 1 14 65v13c30 5 48 18 52 46l8 82c1 14-17 17-20 3l-12-68-4 58 6 106c0 18-29 18-31 1l-11-86h-4l-11 86c-2 17-31 17-31-1l6-106-4-58-12 68c-3 14-21 11-20-3l8-82c4-28 22-41 52-46V89a32 34 0 0 1 14-65z" fill="#cfe0ef" stroke="#8fb0cd" stroke-width="2.500"/>' +
        '<path d="M184 178c-13-4-20 7-20 19s7 23 16 22c7-1 7-8 4-13s-1-9 2-14 4-12-2-14zM216 178c13-4 20 7 20 19s-7 23-16 22c-7-1-7-8-4-13s1-9-2-14-4-12 2-14z" fill="#b0566a" stroke="#7a2f42" stroke-width="2"/>';
      D.items.forEach(function (q) {
        var p = TK[q.id], on = q.id === id, l = p[0] < 200;
        s += '<path d="M' + (l ? 180 : 220) + ' ' + (148 + (p[1] - 176) * 0.8).toFixed(1) + 'L' + (l ? p[0] + 46 : p[0] - 46) + ' ' + p[1] + '" stroke="' + q.color + '" stroke-width="' + (on ? 7 : 4) + '" stroke-dasharray="2 10" stroke-linecap="round"/><g class="cr-pin" data-id="' + q.id + '" tabindex="0" role="button" aria-pressed="' + on + '" aria-label="' + esc(q.label) + '"><circle class="cr-pc" cx="' + p[0] + '" cy="' + p[1] + '" r="36" fill="' + (on ? q.color : '#fff') + '" stroke="' + q.color + '" stroke-width="4"/><svg x="' + (p[0] - 21) + '" y="' + (p[1] - 21) + '" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="' + (on ? '#fff' : q.color) + '" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round">' + q.art + '</svg><text ' + T + ' x="' + p[0] + '" y="' + (p[1] + 54) + '" text-anchor="middle" font-size="16" fill="' + INK + '">' + esc(q.label) + '</text></g>';
      });
      $('.cr-pic', host).innerHTML = '<svg class="cr-svg" viewBox="0 0 400 352" role="group" aria-label="A patient, and six things CRRT changes">' + s + '</svg>';
      $('.cr-tk', host).innerHTML = '<h3 style="color:' + x.color + '">' + esc(x.label) + '</h3><p class="cr-huge" style="color:' + x.color + '">' + esc(x.big) + '</p><p class="cr-big">' + x.text + '</p><p class="cr-ok">' + icon('check') + '<span>' + x.act + '</span></p>';
      $$('.cr-pin', host).forEach(function (g) { var go = function () { show(g.dataset.id, true); }; g.addEventListener('click', go); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
      if (f) $('.cr-pin[data-id="' + id + '"]', host).focus({ preventScroll: true });
    }
    show(D.items[0].id);
  }

  /* ------------------------------------------------------------ 8) quick check: a reason for every answer, and "Copy my results" */
  function Quiz(host, data) {
    var D = data.crquiz, Q = D.items, L = 'ABCD', pool, i, ans;
    host.classList.add('cr', 'quiz', 'card');
    function key(q) { for (var n = 0; n < q.options.length; n++) if (q.options[n].ok) return n; return -1; }
    function right() { return pool.filter(function (n) { return ans[n] === key(Q[n]); }).length; }
    function why(q, a) {
      var k = key(q);
      return '<ul class="cr-why">' + [k].concat(q.options.map(function (o, n) { return n; }).filter(function (n) { return n !== k; })).map(function (n) { return '<li class="' + (n === k ? 'r' : n === a ? 'w' : '') + '"><b>' + L[n] + '</b><span>' + esc(q.options[n].why) + '</span></li>'; }).join('') + '</ul><p class="cr-pt">' + icon('crstar') + '<span>' + esc(q.point) + '</span></p>';
    }
    function show() {
      var q = Q[pool[i]];
      host.innerHTML = '<div class="qz-top"><span class="eyebrow">Question ' + (i + 1) + ' of ' + pool.length + '</span><span class="qz-score">' + icon('crstar') + '<span class="sr-only">Score </span>' + right() + '</span></div><div class="qz-bar" aria-hidden="true"><i style="width:' + (i / pool.length * 100) + '%"></i></div><div class="qz-tags"><span class="pill pill-l">' + esc(q.tag) + '</span></div><h3 class="qz-q" tabindex="-1">' + esc(q.q) + '</h3><div class="qz-opts" role="group" aria-label="Answer options">' +
        q.options.map(function (o, n) { return '<button type="button" class="qz-o" data-n="' + n + '"><span class="qz-l">' + L[n] + '</span><span>' + esc(o.text) + '</span></button>'; }).join('') + '</div><div class="qz-fb" aria-live="polite"></div><div class="qz-nav"></div>';
      each(host, '.qz-o', function (b) {
        if (ans[pool[i]] != null) return;
        var a = +b.dataset.n, k = key(q), last = i === pool.length - 1; ans[pool[i]] = a;
        $$('.qz-o', host).forEach(function (x) { var n = +x.dataset.n; x.setAttribute('aria-disabled', 'true'); x.classList.add('done'); if (n === k) x.classList.add('right'); else if (n === a) x.classList.add('wrong'); if (n === k || n === a) x.insertAdjacentHTML('beforeend', icon(n === k ? 'check' : 'x', 'qz-m') + '<span class="sr-only">' + (n === k ? ' (correct answer)' : ' (your answer, incorrect)') + '</span>'); });
        $('.qz-score', host).innerHTML = icon('crstar') + '<span class="sr-only">Score </span>' + right();
        $('.qz-fb', host).innerHTML = '<p class="fb ' + (a === k ? 'fb-ok' : 'fb-no') + '">' + icon(a === k ? 'check' : 'x') + '<b>' + (a === k ? 'Correct.' : 'Not quite. The answer is ' + L[k] + '.') + '</b></p>' + why(q, a);
        $('.qz-nav', host).innerHTML = '<button type="button" class="btn qz-next">' + (last ? 'See my score' : 'Next question') + icon('right') + '</button>';
        $('.qz-next', host).addEventListener('click', function () { if (last) end(); else { i++; show(); $('.qz-q', host).focus(); } });
      });
    }
    function text() {
      var r = right(), out = [D.title, 'Score: ' + r + ' of ' + pool.length + ' (' + Math.round(100 * r / pool.length) + '%)', ''];
      pool.forEach(function (n) { var q = Q[n], a = ans[n], k = key(q), ok = a === k; out.push((n + 1) + '. ' + q.tag + ': ' + (ok ? 'correct (' + L[k] + ')' : 'MISSED')); if (!ok) out.push('   ' + q.q, '   My answer: ' + L[a] + '. ' + q.options[a].text, '   Correct: ' + L[k] + '. ' + q.options[k].text, '   Why: ' + q.options[k].why); });
      return out.join('\n');
    }
    function end() {
      var r = right(), missed = pool.filter(function (n) { return ans[n] !== key(Q[n]); }), t = text();
      host.innerHTML = '<div><h3 class="qz-result" tabindex="-1">' + r + ' of ' + pool.length + ' correct</h3><p>' + (missed.length ? 'Read the ones you missed, then try them again.' : 'Every one right. Now find each part on your own unit’s machine.') + '</p><div class="qz-end-b"><button type="button" class="btn cr-copy">' + icon('crcopy') + '<span>Copy my results</span></button><button type="button" class="btn btn-ghost cr-all">' + icon('refresh') + 'Start over</button>' + (missed.length ? '<button type="button" class="btn btn-ghost cr-mis">Only the missed (' + missed.length + ')</button>' : '') + '</div><p class="cr-cp" role="status"></p><textarea class="cr-ta" rows="8" readonly hidden aria-label="Your results as text"></textarea></div>' +
        missed.map(function (n) { var q = Q[n]; return '<div class="cr-ms"><h4>' + (n + 1) + '. ' + esc(q.q) + '</h4><p>Your answer: <b>' + L[ans[n]] + '.</b> ' + esc(q.options[ans[n]].text) + '</p>' + why(q, ans[n]) + '</div>'; }).join('');
      function say(m) { $('.cr-cp', host).textContent = m; }
      function byHand() { var x = $('.cr-ta', host), ok = false; x.hidden = false; x.value = t; x.focus(); x.select(); try { ok = document.execCommand('copy'); } catch (e) { ok = false; } say(ok ? 'Copied. Paste it anywhere.' : 'Select the text below and copy it.'); }
      $('.cr-copy', host).addEventListener('click', function () { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { say('Copied. Paste it anywhere.'); }, byHand); else byHand(); });
      $('.cr-all', host).addEventListener('click', function () { go(all()); });
      var m = $('.cr-mis', host); if (m) m.addEventListener('click', function () { go(missed); });
      $('.qz-result', host).focus();
    }
    function all() { return Q.map(function (q, n) { return n; }); }
    function go(p) { pool = p; i = 0; ans = {}; show(); }
    go(all());
  }

  S.register('crwhy', Why, 'crwhy'); S.register('crtypes', Types, 'crtypes'); S.register('crflow', Flow, 'crflow'); S.register('crshift', Shift, 'crshift'); S.register('crround', Round, 'crround');
  S.register('crcalc', Calc, 'crcalc'); S.register('cralarm', Alarm, 'cralarm'); S.register('crclog', Clog, 'crclog'); S.register('crthin', Thin, 'crthin'); S.register('crtake', Take, 'crtake'); S.register('crquiz', Quiz, 'crquiz');
  window.CrrtUI = { pull: pull, tmp: tmp, drop: drop };
})();
