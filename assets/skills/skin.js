/*!
 * SkinUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/skin-pressure-injury.html.
 * Pure vanilla JS, no dependencies, offline, no sound. All drawings are original, simple and non-graphic.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css + skin.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js, lesson/lesson.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT
 *   skmap    { views:[{id:'supine'|'side'|'prone'|'sit', label, spots:[{id, label, hot? (highest risk), text (html)}]}],
 *              devLabel, devices:[{id:'niv'|'ett'|'trach'|'collar'|'ng'|'ox'|'foley'|'scd', label, icon, text (html)}], foot (html) }
 *   sklab    { stages:[{id:'blanch'|'s1'|'s2'|'s3'|'s4'|'un'|'dt', label, name, look (html), key (html), dark (html: extra line on medium and
 *              dark skin), press? (html by light / dark)}] }
 *   skgame   { cases:[{pic, tone, clue (html), opts:[{t, ok?, why (html)}]}], table:[[name, where, looks]], end (html) }
 *   skbraden { parts:[{id, label, max, levels:[text...], do (html)}], presets:[{label, v:[6 numbers]}], bands:[{lo, hi, label, sev, text (html)}], foot (html) }
 *   skday    { tabs:[label x4], turn:{zero, lo, ok, hi (html), foot (html)}, hob:{pts:[{label, sub}], ...}, care:[{icon, label, text (html)}], prone:{items:[{label, text}], foot} }
 *   skwound  { tabs:[label x3], measure:[{id, label, val, text (html)}], line (html), bed:[{id, label, text (html)}], dress:[{label, sub, text (html)}], foot (html) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('SkinUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, icon = S.icon;
  U.addIcons({
    skheel: '<path d="M6 2v9c-2 3-2 7 1 8h11c3 0 4-3 1-4-4-1-6-3-6-7V2"/><path d="M3 22h18" stroke-dasharray="3 2"/>',
    skfoam: '<rect x="3" y="6" width="18" height="12" rx="3"/><rect x="7.5" y="9.5" width="9" height="5" rx="1.5" fill="currentColor"/>',
    skdev: '<circle cx="12" cy="10" r="6"/><path d="M6 10H2M18 10h4M12 16v6"/>',
    skfood: '<path d="M4 11h16c0 5-3 8-8 8s-8-3-8-8zM9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>',
    skturn: '<path d="M4 14a8 8 0 0 1 15-4M20 4v6h-6"/><path d="M3 20h18"/>',
    skmat: '<path d="M2 18h20M4 14h16v4H4zM6 14v-3h5v3"/>',
    skcam: '<rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l2-3h4l2 3"/>',
    skback: '<path d="M20 12H5M11 6l-6 6 6 6"/><path d="M3 3l18 18"/>',
    skmouth: '<path d="M3 12c3-4 6-4 9-2 3-2 6-2 9 2-3 5-6 6-9 6s-6-1-9-6zM3 12h18"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function P(d, f, st, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x ? ' ' + x : '') + '/>'; }
  function E(cx, cy, rx, ry, f, x) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (x ? ' ' + x : '') + '/>'; }
  function T(x, y, t, c, a) { return '<text class="' + (c || 'sk-t') + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
  function svg(w, h, s, lbl, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  // smooth irregular closed shape, always the same for one seed
  function blob(cx, cy, rx, ry, seed, rough) {
    var n = 12, p = [], i, d;
    for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2, r = 1 + (rough == null ? 0.13 : rough) * Math.sin(seed * 7.3 + i * 2.7 + Math.sin(i * seed)); p.push([cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)]); }
    function m(q, w) { return [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2]; }
    var s = m(p[n - 1], p[0]); d = 'M' + s[0].toFixed(1) + ' ' + s[1].toFixed(1);
    for (i = 0; i < n; i++) { var e = m(p[i], p[(i + 1) % n]); d += 'Q' + p[i][0].toFixed(1) + ' ' + p[i][1].toFixed(1) + ' ' + e[0].toFixed(1) + ' ' + e[1].toFixed(1); }
    return d + 'Z';
  }

  /* ------------------------------------------------------------ skin colors */
  var TONE = {
    light:  { b: '#f3d2b6', s: '#dcab88', red: '#dc4b48', pale: '#fff3e8', pur: '#6d2c62', rim: '#d98b72' },
    medium: { b: '#bd8a60', s: '#96683f', red: '#96332f', pale: '#dcb48e', pur: '#4c1e44', rim: '#8d5136' },
    dark:   { b: '#66432f', s: '#472b1c', red: '#422618', pale: '#6e4a35', pur: '#25101f', rim: '#3d2318' }
  };
  var TN = [['light', 'Light'], ['medium', 'Medium'], ['dark', 'Dark']], uid = 0;
  function blur(n) { uid++; return { d: '<filter id="skb' + uid + '" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="' + n + '"/></filter>', u: 'filter="url(#skb' + uid + ')"' }; }

  /* wound(kind, tone, cx, cy, k): one wound seen from above. k = size */
  function wound(kind, tn, x, y, k, press) {
    var c = TONE[tn], b = blur(kind === 'dt' ? 3 : kind === 'blanch' ? 8 : 4), s = '<defs>' + b.d + '</defs>', q = function (v) { return v * k; };
    if (kind === 'blanch' || kind === 's1') {
      s += '<path d="' + blob(x, y, q(56), q(34), 2) + '" fill="' + c.red + '" opacity="' + (kind === 's1' ? (tn === 'dark' ? 0.85 : 0.75) : 0.5) + '" ' + b.u + '/>';
      if (press) {
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + q(19) + '" fill="' + (kind === 'blanch' ? c.pale : c.red) + '" opacity="' + (kind === 'blanch' ? (tn === 'dark' ? 0.55 : 1) : 0.9) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + q(19) + '" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4"/>';
      }
    } else if (kind === 's2') {
      s += '<path d="' + blob(x, y, q(56), q(36), 3) + '" fill="' + c.rim + '" opacity=".6" ' + b.u + '/>' + P(blob(x, y, q(44), q(27), 3), '#e8777a', '#c4555c', 2) + P(blob(x - q(4), y - q(3), q(28), q(14), 5), '#f29ea0') + P('M' + (x - q(26)) + ' ' + (y - q(8)) + 'q' + q(10) + ' ' + q(-10) + ' ' + q(24) + ' ' + q(-8), null, '#ffe3e3', 3, 'opacity=".9"');
    } else if (kind === 's3' || kind === 's4') {
      s += P(blob(x, y, q(62), q(42), 4), c.rim) + P(blob(x, y, q(57), q(38), 4), c.s) + P(blob(x, y, q(49), q(31), 4), '#8d2630') + P(blob(x + q(2), y + q(3), q(44), q(26), 4), '#c33c44');
      if (kind === 's3') [[-22, -4, 8], [-8, 8, 9], [10, -6, 9], [24, 7, 7], [4, 14, 6], [-10, -11, 6]].forEach(function (g) { s += E(x + q(g[0]), y + q(g[1]), q(g[2]), q(g[2] * 0.8), '#f3cf6b', 'stroke="#d9a93c"'); });
      else { for (var i = -3; i < 4; i++) s += P('M' + (x + q(i * 11 - 6)) + ' ' + (y - q(15)) + 'q' + q(6) + ' ' + q(17) + ' ' + q(2) + ' ' + q(33), null, '#9b1f2b', 2.5); s += P(blob(x + q(2), y + q(3), q(18), q(12), 6), '#f7efdc', '#cdbb94', 2) + P('M' + (x - q(8)) + ' ' + y + 'q' + q(9) + ' ' + q(-5) + ' ' + q(18) + ' 0', null, '#cdbb94', 1.5); }
    } else if (kind === 'un') {
      s += P(blob(x, y, q(60), q(41), 4), c.rim) + P(blob(x, y, q(54), q(35), 4), '#b9414a') + P(blob(x, y, q(49), q(31), 4), '#dfc27a') + P(blob(x + q(12), y - q(2), q(27), q(21), 7, 0.2), '#2e2320') + P('M' + (x - q(36)) + ' ' + (y + q(6)) + 'q' + q(10) + ' ' + q(8) + ' ' + q(22) + ' ' + q(4) + 'M' + (x - q(32)) + ' ' + (y - q(9)) + 'q' + q(8) + ' ' + q(4) + ' ' + q(16) + ' 0', null, '#b8954a', 2.5);
    } else if (kind === 'dt') {
      s += '<path d="' + blob(x, y, q(54), q(35), 8, 0.2) + '" fill="' + c.pur + '" opacity=".6" ' + b.u + '/><path d="' + blob(x + q(3), y, q(40), q(24), 8, 0.22) + '" fill="' + c.pur + '" opacity=".95" ' + b.u + '/>' + P('M' + (x - q(20)) + ' ' + (y - q(12)) + 'q' + q(12) + ' ' + q(-8) + ' ' + q(26) + ' ' + q(-3), null, '#fff', 2.5, 'opacity=".28"');
    }
    return s;
  }
  function surface(kind, tn, press) {
    var c = TONE[tn], s = '<rect width="320" height="124" fill="' + c.b + '"/>';
    s += P('M0 26q60 -10 130 0M210 18q60 8 110 0M0 104q70 10 120 2M220 108q50 -6 100 2', null, c.s, 1.5, 'opacity=".45"');
    s += wound(kind, tn, 160, 62, 1.28, press) + T(10, 19, 'ON TOP', 'sk-cap' + (tn === 'light' ? '' : ' w'), 'start');
    return s;
  }

  /* ------------------------------------------------------------ cross-section: epidermis, dermis, fat, muscle, bone */
  function section(kind, tn) {
    var c = TONE[tn], b = blur(9), i, j, s = '<defs>' + b.d + '<clipPath id="skc' + uid + '"><rect x="0" y="24" width="320" height="190"/></clipPath></defs><rect width="320" height="214" fill="#eef4f9"/><g clip-path="url(#skc' + uid + ')">';
    s += '<rect y="28" width="320" height="18" fill="' + c.b + '"/><rect y="46" width="320" height="34" fill="#f2b3ab"/><rect y="80" width="320" height="42" fill="#f7dd8f"/><rect y="122" width="320" height="42" fill="#c8545a"/><rect y="164" width="320" height="50" fill="#b04a50"/>';
    for (i = 0; i < 17; i++) for (j = 0; j < 2; j++) s += E(8 + i * 20 + j * 10, 92 + j * 19, 9, 8, '#fbe8ae', 'stroke="#e3bd58" stroke-width="1.2"');
    for (i = 0; i < 6; i++) s += P('M0 ' + (128 + i * 8) + 'q80 ' + (i % 2 ? 6 : -5) + ' 160 0t160 0', null, '#a83c44', 1.6);
    s += P('M0 46' + new Array(17).join('q10 7 20 0'), null, c.s, 2) + P('M96 80q14 -18 2 -30M250 80q-12 -16 4 -28', null, '#c0392b', 2, 'opacity=".6"');
    s += P('M60 214C90 160 150 158 205 158S316 166 340 214Z', '#fbf3df', '#cbb78c', 2.5) + P('M96 206q16 -14 34 -18M280 200q-12 -10 -24 -12', null, '#e2d2ab', 2);
    if (kind === 'blanch' || kind === 's1') s += '<ellipse cx="205" cy="54" rx="' + (kind === 's1' ? 66 : 58) + '" ry="22" fill="#d6242e" opacity="' + (kind === 's1' ? 0.75 : 0.38) + '" ' + b.u + '/>';
    if (kind === 'dt') s += '<ellipse cx="205" cy="136" rx="74" ry="42" fill="#4a1240" opacity=".92" ' + b.u + '/><ellipse cx="205" cy="72" rx="42" ry="44" fill="#4a1240" opacity=".75" ' + b.u + '/>';
    s += '</g>';
    var air = '#eef4f9';
    if (kind === 's2') s += P('M150 24C156 52 166 62 205 62S256 52 262 24Z', air) + P('M152 29C158 52 168 62 205 62S254 52 260 29', null, '#e0555c', 5);
    if (kind === 's3') s += P('M156 22C158 40 138 72 146 96C154 116 256 116 264 96C272 72 252 40 254 22Z', air) + P('M157 36C156 48 138 74 146 96C154 116 256 116 264 96C272 74 254 48 253 36', null, '#c12f3a', 5) + rim(156, 254, c);
    if (kind === 's4') s += P('M146 22C150 44 118 88 134 128C146 162 180 157 205 157S266 162 276 128C290 88 260 44 264 22Z', air) + P('M147 36C146 54 118 90 134 128C142 150 160 157 178 158M234 158C250 157 268 150 276 128C290 90 264 54 263 36', null, '#c12f3a', 5) + rim(146, 264, c);
    if (kind === 'un') s += P('M150 28C152 46 128 88 142 120C152 142 258 142 268 120C282 88 258 46 260 28Z', '#d9bb70', '#a9483f', 4) + P('M150 26C180 18 232 18 260 26C256 50 236 56 205 54S154 50 150 26Z', '#2e2320') + '<circle cx="205" cy="94" r="19" fill="#fff" stroke="#0b2545" stroke-width="2.5"/>' + T(205, 103, '?', 'sk-q');
    s += T(10, 16, 'INSIDE', 'sk-cap', 'start');
    [['Epidermis', 41], ['Dermis', 67], ['Fat', 105], ['Muscle', 148], ['Bone', 203]].forEach(function (l, n) { var bw = l[0].length * 7.1 + 12, x = n === 4 ? 100 : 5; s += '<rect x="' + x + '" y="' + (l[1] - 12.5) + '" width="' + bw + '" height="17" rx="5" fill="#fff" opacity=".86"/>' + T(x + 6, l[1], l[0], 'sk-t', 'start'); });
    return s;
  }
  function rim(a, b, c) { return E(a - 4, 32, 12, 8, c.b, 'stroke="' + c.s + '" stroke-width="2"') + E(b + 4, 32, 12, 8, c.b, 'stroke="' + c.s + '" stroke-width="2"'); }
  function toneBar(cur) { return '<div class="sk-tone" role="group" aria-label="Skin tone">' + TN.map(function (t) { return '<button type="button" data-t="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '"><i style="background:' + TONE[t[0]].b + '"></i>' + t[1] + '</button>'; }).join('') + '</div>'; }

  /* ------------------------------------------------------------ 1) skmap: where to look */
  var SK = '#e5b48f', SKL = '#b98056', GOWN = '#bcdcec';
  function limb(d, w) { return P(d, null, SKL, w + 3) + P(d, null, SK, w); }
  function bodyPic(v) {
    var s = '', bed = '<rect x="6" y="126" width="328" height="24" rx="9" fill="#cddbe8" stroke="#9db3c8" stroke-width="2"/>';
    var hair = '#54402f', ln = '#7a4f33';
    if (v === 'supine') {
      s += bed + limb('M186 110C214 98 232 94 250 104L296 114', 20) + limb('M300 112L306 84', 15) + '<path d="M62 96C84 84 150 82 194 94V125H64C58 118 56 106 62 96Z" fill="' + GOWN + '" stroke="#7fb0c8" stroke-width="2"/>' + limb('M88 100L134 116L176 104', 12) +
        '<circle cx="40" cy="104" r="21" fill="' + SK + '" stroke="' + SKL + '" stroke-width="2"/>' + P('M21 112C16 92 26 84 34 84C30 94 32 118 40 125C30 124 23 120 21 112Z', hair) + P('M46 83l3 -7 6 8', SK, SKL, 2) + P('M33 95v5M47 104h0', null, ln, 2.4);
    } else if (v === 'side') {
      s += bed + limb('M182 104C214 100 226 112 240 113L292 116', 21) + limb('M182 98C204 90 220 90 238 96L292 104', 19) + limb('M290 104L312 102', 13) + limb('M290 117L312 117', 12) + '<path d="M62 92C90 80 160 78 192 88C200 100 200 116 192 125H66C58 116 56 104 62 92Z" fill="' + GOWN + '" stroke="#7fb0c8" stroke-width="2"/>' + limb('M88 98L124 108L150 98', 12) +
        '<circle cx="40" cy="104" r="21" fill="' + SK + '" stroke="' + SKL + '" stroke-width="2"/>' + P('M22 94C24 82 36 79 44 83C36 90 30 112 32 124C22 120 18 106 22 94Z', hair) + P('M47 95v5M47 109v5M52 104l4 0M55 98v12', null, ln, 2.2);
    } else if (v === 'prone') {
      s += bed + limb('M186 104C214 106 226 112 244 113L290 106', 20) + limb('M292 106L300 120', 14) + '<path d="M66 92C90 82 150 78 176 82C196 84 204 98 200 112C196 122 180 125 160 125H74C62 118 58 102 66 92Z" fill="' + GOWN + '" stroke="#7fb0c8" stroke-width="2"/>' + limb('M84 104L62 118L40 121', 11) +
        '<circle cx="40" cy="101" r="21" fill="' + SK + '" stroke="' + SKL + '" stroke-width="2"/>' + P('M20 96C22 76 52 72 60 94C52 88 34 86 20 96Z', hair) + P('M30 121l-3 5 8 -2', SK, SKL, 2) + P('M27 110v4', null, ln, 2.4);
    } else {
      s += '<path d="M70 18L88 122H180V146H76L52 20Z" fill="#cddbe8" stroke="#9db3c8" stroke-width="2"/><path d="M90 146V188M172 146V188" stroke="#9db3c8" stroke-width="7"/><rect x="196" y="180" width="60" height="9" rx="4" fill="#cddbe8" stroke="#9db3c8" stroke-width="2"/>';
      s += limb('M116 108L190 108', 24) + limb('M192 108L206 166', 18) + limb('M206 171L234 171', 14) + '<path d="M80 50C98 38 116 44 122 62L136 98C140 112 130 121 116 121H96C90 104 82 74 80 50Z" fill="' + GOWN + '" stroke="#7fb0c8" stroke-width="2"/>' + limb('M108 60L124 92L160 88', 12) +
        '<circle cx="96" cy="24" r="20" fill="' + SK + '" stroke="' + SKL + '" stroke-width="2"/>' + P('M80 34C72 14 84 2 104 6C96 10 90 20 88 36Z', hair) + P('M115 22l7 5 -7 4M106 18v5', null, ln, 2.2);
    }
    return s;
  }
  var XY = { // contact point -> pin
    supine: { occ: [38, 124, 38], scap: [88, 124, 86], elb: [134, 124, 134], sac: [180, 124, 182], heel: [300, 124, 300] },
    side: { ear: [40, 124, 38], sho: [84, 124, 86], tro: [176, 124, 176], knee: [238, 124, 236], ank: [292, 124, 296] },
    prone: { face: [36, 122, 38], chest: [94, 124, 92], ili: [164, 124, 150], knee: [238, 124, 236], toe: [300, 124, 300] },
    sit: { scap: [80, 58, 0, 28, 74], sac: [90, 108, 0, 28, 126], isch: [120, 122, 0, 128, 174], kneeb: [180, 122, 0, 252, 116], heel: [202, 176, 0, 292, 168] }
  };
  function face(id) { // head and neck from the front, one device at a time
    var s = '<rect width="340" height="196" fill="#f3f8fb"/>' + P('M96 196C100 172 126 164 146 160V136H194V160C214 164 240 172 244 196Z', SK, SKL, 2) + '<ellipse cx="170" cy="82" rx="50" ry="62" fill="' + SK + '" stroke="' + SKL + '" stroke-width="2"/>' + E(118, 86, 8, 14, SK, 'stroke="' + SKL + '" stroke-width="2"') + E(222, 86, 8, 14, SK, 'stroke="' + SKL + '" stroke-width="2"') +
      P('M120 74C112 8 228 8 220 74C212 48 196 40 170 40S128 48 120 74Z', '#54402f') + P('M142 78q9 5 18 0M180 78q9 5 18 0M170 84l-5 16h9M156 120q14 6 28 0', null, '#7a4f33', 2.6);
    var d = [];
    if (id === 'niv') { s += P('M122 70L148 78M218 70L192 78M124 112L144 122M216 112L196 122', null, '#4c8fd6', 7) + P('M170 66C158 68 150 92 142 116C142 136 198 136 198 116C190 92 182 68 170 66Z', '#cfe8fb', '#3b7fc4', 5, 'fill-opacity=".55"') + '<circle cx="170" cy="112" r="10" fill="#3b7fc4"/>'; d = [[170, 68, 13, 11], [144, 118, 9, 12], [196, 118, 9, 12]]; }
    if (id === 'ett') { s += '<rect x="118" y="110" width="104" height="9" rx="4" fill="#4c8fd6"/><rect x="150" y="106" width="40" height="17" rx="6" fill="#dcebf8" stroke="#3b7fc4" stroke-width="2.5"/>' + P('M166 122C164 146 190 152 214 152', null, '#3b8fd0', 13) + P('M166 122C164 146 190 152 214 152', null, '#e7f5ff', 8); d = [[156, 124, 12, 7], [131, 114, 7, 9], [209, 114, 7, 9]]; }
    if (id === 'trach') { s += P('M146 160C156 166 184 166 194 160', null, '#4c8fd6', 7) + '<rect x="138" y="154" width="64" height="22" rx="10" fill="#fff" stroke="#5c7080" stroke-width="3"/><circle cx="170" cy="165" r="9" fill="#dfe7ee" stroke="#5c7080" stroke-width="3"/>'; d = [[170, 180, 24, 7], [142, 172, 8, 7]]; }
    if (id === 'collar') { s += '<path d="M118 126C126 140 148 150 170 150S214 140 222 126L232 178C210 190 130 190 108 178Z" fill="#f3e7c8" stroke="#b79b5b" stroke-width="3"/>' + P('M150 164h40v14h-40z', '#fff', '#b79b5b', 2); d = [[170, 146, 22, 7], [122, 132, 9, 9], [218, 132, 9, 9]]; }
    if (id === 'ng') { s += P('M176 100C182 116 196 122 214 110L236 128V196', null, '#d9a400', 6) + '<path d="M160 86h20l5 18h-30z" fill="#fff" stroke="#adb5bd" stroke-width="2"/>'; d = [[178, 103, 9, 7]]; }
    return s + glow(d);
  }
  function glow(d) { return d.map(function (g) { return '<ellipse class="sk-hot" cx="' + g[0] + '" cy="' + g[1] + '" rx="' + g[2] + '" ry="' + g[3] + '"/>'; }).join(''); }
  function devPic(id) {
    var s = '<rect width="340" height="196" fill="#f3f8fb"/>';
    if (id === 'ox') return s + limb('M-10 118H96', 58) + P('M90 88C120 84 150 80 170 86C172 130 160 150 130 150C110 150 96 146 88 146Z', SK, SKL, 2) + limb('M160 96L282 96', 19) + limb('M160 116L262 118', 19) + limb('M154 134L230 138', 17) + limb('M112 92L150 58L186 52', 18) + '<rect x="238" y="80" width="52" height="33" rx="9" fill="#4c8fd6" stroke="#1d5fa6" stroke-width="2.5"/><circle cx="262" cy="96" r="6" fill="#ff6b6b"/>' + P('M290 96C320 96 316 150 340 150', null, '#1d5fa6', 5) + P('M279 88q9 7 0 15', '#f6d5bd', SKL, 1.5) + glow([[240, 97, 9, 14], [286, 97, 8, 14]]);
    if (id === 'foley') return s + limb('M-10 62C80 58 200 66 350 58', 60) + limb('M-10 146C80 146 200 140 350 146', 60) + P('M0 104H60C90 104 100 126 130 126L214 128C250 128 262 108 340 108', null, '#d9a400', 8) + '<rect x="134" y="114" width="38" height="25" rx="5" fill="#fff" stroke="#5c7080" stroke-width="2.5"/>' + T(153, 131, 'strap', 'sk-t') + T(292, 66, 'thigh', 'sk-t') + T(292, 158, 'thigh', 'sk-t') + glow([[208, 132, 34, 9], [40, 104, 26, 9]]);
    return s + limb('M-10 84C70 76 150 92 250 100', 66) + P('M236 70C262 78 282 60 284 36C300 32 306 44 304 62C302 96 296 126 276 132C256 134 246 130 236 132Z', SK, SKL, 2) + '<path d="M60 40C110 40 160 52 206 62L204 138C150 134 100 126 58 124Z" fill="#a9cdec" stroke="#4c8fd6" stroke-width="3"/>' + P('M106 44L103 128M156 53L153 134', null, '#4c8fd6', 3) + P('M130 128C130 170 200 168 236 196', null, '#1d5fa6', 6) + glow([[206, 100, 7, 34], [128, 128, 18, 8]]) + T(290, 160, 'tubing under', 'sk-t') + T(290, 176, 'the leg', 'sk-t');
  }
  function Map(host, data) {
    var D = data.skmap, vi = 0, cur = null;
    var tabs = D.views.map(function (v) { return v.label; }).concat([D.devLabel]);
    host.classList.add('sk');
    host.innerHTML = '<div class="card"><div class="sk-tabs t5" role="group" aria-label="Position">' + tabs.map(function (t, i) { return '<button type="button" class="sk-b" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div><div class="sk-two"><figure class="sk-fig"></figure><div><div class="sk-chips" role="group" aria-label="Spots"></div><div class="sk-out" aria-live="polite"></div></div></div></div><p class="sk-note">' + icon('eye') + '<span>' + D.foot + '</span></p>';
    function list() { return vi < D.views.length ? D.views[vi].spots : D.devices; }
    function tab(i) { vi = i; cur = (list().filter(function (q) { return q.hot; })[0] || list()[0]).id; paint(true); }
    function paint(re) {
      var L = list(), dev = vi >= D.views.length, v = dev ? null : D.views[vi], it = L.filter(function (q) { return q.id === cur; })[0], s;
      pressed($$('.sk-tabs button', host), function (b) { return +b.dataset.i === vi; });
      if (re) {
        $('.sk-chips', host).className = 'sk-chips' + (dev ? ' g4' : '');
        $('.sk-chips', host).innerHTML = L.map(function (q, i) { return '<button type="button" class="sk-b" data-id="' + q.id + '">' + (dev ? '' : '<i>' + (i + 1) + '</i>') + esc(q.label) + '</button>'; }).join('');
        $$('.sk-chips button', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; paint(); }); });
      }
      pressed($$('.sk-chips button', host), function (b) { return b.dataset.id === cur; });
      if (dev) s = svg(340, 196, 'ox foley scd'.indexOf(cur) >= 0 ? devPic(cur) : face(cur), it.label + ': pressure spots in red', 'sk-dv');
      else {
        s = '<g' + (v.id === 'sit' ? '' : ' transform="translate(0 -34)"') + '>' + bodyPic(v.id);
        L.forEach(function (q, i) {
          var p = XY[v.id][q.id], px = v.id === 'sit' ? p[3] : p[2], py = v.id === 'sit' ? p[4] : 184, on = q.id === cur;
          s += '<ellipse class="sk-hot' + (q.hot ? '' : ' lo') + '" cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (q.hot ? 15 : 11) + '" ry="' + (q.hot ? 8 : 6) + '"/><path class="sk-ld" d="M' + p[0] + ' ' + (p[1] + (v.id === 'sit' ? 0 : 5)) + 'L' + px + ' ' + py + '"/>' +
            '<g class="sk-pin' + (on ? ' on' : '') + (q.hot ? ' hot' : '') + '" data-id="' + q.id + '"><circle class="hit" cx="' + px + '" cy="' + py + '" r="24"/><circle cx="' + px + '" cy="' + py + '" r="14"/><text x="' + px + '" y="' + (py + 5) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
        });
        s = svg(340, v.id === 'sit' ? 200 : 172, s + '</g>', v.label + ' position with pressure spots');
      }
      $('.sk-fig', host).innerHTML = s;
      $$('.sk-pin', host).forEach(function (p) { p.addEventListener('click', function () { cur = p.dataset.id; paint(); }); });
      $('.sk-out', host).innerHTML = '<h3>' + esc(it.label) + (it.hot ? ' <em class="sk-tag">Highest risk</em>' : '') + '</h3><p>' + it.text + '</p>';
    }
    $$('.sk-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { tab(+b.dataset.i); }); });
    tab(0);
  }

  /* ------------------------------------------------------------ 2) sklab: staging lab */
  function Lab(host, data) {
    var D = data.sklab, i = 0, tn = 'light', pr = false;
    host.classList.add('sk');
    host.innerHTML = '<div class="card">' + toneBar(tn) + '<div class="sk-tabs t4" role="group" aria-label="Stage">' + D.stages.map(function (s, n) { return '<button type="button" class="sk-b" data-i="' + n + '">' + esc(s.label) + '</button>'; }).join('') + '</div><div class="sk-two"><figure class="sk-fig sk-stk"></figure><div><button type="button" class="btn btn-ghost sk-press">' + icon('hand') + '<span></span></button><div class="sk-out" aria-live="polite"></div></div></div></div>';
    function paint() {
      var s = D.stages[i], can = !!s.press;
      $('.sk-fig', host).innerHTML = svg(320, 124, surface(s.id, tn, pr && can), s.name + ' seen from above, ' + tn + ' skin') + svg(320, 214, section(s.id, tn), s.name + ': cut through skin, fat, muscle and bone');
      pressed($$('.sk-tone button', host), function (b) { return b.dataset.t === tn; });
      pressed($$('.sk-tabs button', host), function (b) { return +b.dataset.i === i; });
      $('.sk-press', host).hidden = !can; $('.sk-press span', host).textContent = pr ? 'Let go' : 'Press the spot';
      $('.sk-out', host).innerHTML = '<h3>' + esc(s.name) + '</h3>' + (pr && can ? '<p class="sk-pr">' + icon('hand') + '<span>' + s.press[tn === 'light' ? 0 : tn === 'medium' ? 1 : 2] + '</span></p>' : '') + '<p>' + s.look + '</p>' + (tn !== 'light' ? '<p class="sk-dk"><b>' + (tn === 'dark' ? 'Dark' : 'Medium') + ' skin:</b> ' + s.dark + '</p>' : '') + '<p class="sk-key">' + icon('target') + '<span>' + s.key + '</span></p>';
    }
    $$('.sk-tone button', host).forEach(function (b) { b.addEventListener('click', function () { tn = b.dataset.t; paint(); }); });
    $$('.sk-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { i = +b.dataset.i; pr = false; paint(); }); });
    $('.sk-press', host).addEventListener('click', function () { pr = !pr; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 3) skgame: stage it, with look-alikes */
  function butt(c) { return '<rect width="320" height="180" fill="' + c.b + '"/>' + P('M160 84C157 116 158 150 160 180', null, c.s, 5) + P('M160 84C150 74 140 66 130 62M160 84C170 74 180 66 190 62', null, c.s, 2.5, 'opacity=".7"') + P('M44 180C36 130 60 84 118 78M276 180C284 130 260 84 202 78', null, c.s, 2.5, 'opacity=".55"'); }
  function foot(c) { return '<rect width="320" height="180" fill="#eaf2f8"/>' + P('M78 -4C82 50 78 90 64 118C50 144 58 168 90 168C132 162 164 170 212 168C252 170 290 168 292 150C292 136 266 130 242 123C200 111 158 92 151 60C147 40 149 20 152 -4Z', c.b, c.s, 3) + P('M266 134q10 6 8 16M116 98q10 -10 20 0', null, c.s, 2.5); }
  function pic(id, tn) {
    var c = TONE[tn], b = blur(7), s = '';
    if (id === 's1') s = butt(c) + wound('s1', tn, 160, 62, 0.95);
    if (id === 'iad') { s = butt(c) + '<defs>' + b.d + '</defs><g fill="' + c.red + '" ' + b.u + '><path d="M158 88C120 92 98 130 104 180H156Z" opacity=".55"/><path d="M162 88C200 92 222 130 216 180H164Z" opacity=".55"/></g>'; [[128, 126, 9], [138, 150, 7], [186, 120, 8], [192, 148, 10], [176, 164, 6], [118, 160, 6]].forEach(function (g, n) { s += P(blob(g[0], g[1], g[2] * 1.4, g[2], n + 1, 0.25), '#e8777a', '#cf5f63', 1); }); [[92, 122], [98, 140], [226, 118], [232, 140], [88, 156], [224, 158]].forEach(function (g) { s += E(g[0], g[1], 3, 3, c.red, 'opacity=".7"'); }); }
    if (id === 's3') s = butt(c) + wound('s3', tn, 232, 116, 0.95);
    if (id === 'tear') s = '<rect width="320" height="180" fill="#eaf2f8"/>' + P('M-4 40C100 34 220 48 324 56V132C220 146 100 152 -4 148Z', c.b, c.s, 3) + E(76, 74, 13, 8, '#9a5a86', 'opacity=".35"') + E(250, 116, 16, 9, '#9a5a86', 'opacity=".3"') + P('M120 82C150 70 196 74 206 92C212 110 176 122 146 116C126 112 112 96 120 82Z', '#d4525a', '#b63e48', 2) + P('M120 82C140 66 170 66 180 76C170 84 164 98 166 116C150 118 136 114 128 106C118 98 114 90 120 82Z', c.b, c.s, 2.5) + P('M180 76C170 84 164 98 166 116', null, '#a8604a', 3) + '<rect x="222" y="66" width="62" height="17" rx="3" fill="#fff" stroke="#adb5bd" stroke-width="2" transform="rotate(12 250 74)"/>' + T(256, 40, 'tape', 'sk-t');
    if (id === 'dt') s = foot(c) + wound('dt', tn, 82, 140, 0.5);
    if (id === 'art') s = foot(c) + E(230, 140, 60, 24, '#fff', 'opacity=".22"') + E(272, 146, 14, 12, '#6b4a3c') + E(272, 146, 11, 9, '#e7d8b4') + E(273, 147, 5, 4, '#3a2a26') + P('M214 118l10 -5M196 112l9 -5', null, '#fff', 2, 'opacity=".6"');
    if (id === 'ven') s = foot(c) + '<defs>' + b.d + '</defs><g ' + b.u + '><path d="M84 14H146V84L78 92Z" fill="#5a3018" opacity=".55"/></g>' + P(blob(113, 52, 25, 27, 9, 0.3), '#d2545a', '#a83c40', 2.5) + P(blob(110, 50, 13, 12, 3, 0.3), '#e88588') + P('M100 82v8M116 84v10M126 80v7', null, '#7cc0e8', 4);
    if (id === 'dia') s = '<rect width="320" height="180" fill="#eaf2f8"/>' + P('M30 92C30 52 72 46 116 58C150 66 182 36 226 38C262 40 264 78 262 98C260 132 232 146 190 138C150 130 120 136 84 138C48 138 30 122 30 92Z', c.b, c.s, 3) + [[276, 60, 21, 17], [282, 88, 13, 10], [278, 109, 12, 9], [270, 127, 11, 8], [257, 142, 10, 7]].map(function (t) { return E(t[0], t[1], t[2], t[3], c.b, 'stroke="' + c.s + '" stroke-width="3"'); }).join('') + E(222, 70, 27, 23, '#f0dcae', 'stroke="' + c.s + '" stroke-width="2"') + E(222, 70, 15, 13, '#8d2630') + E(222, 71, 12, 10, '#cc4a50');
    return svg(320, 180, s, 'Wound drawing');
  }
  function Game(host, data) {
    var D = data.skgame, i = 0, score = 0, N = D.cases.length;
    host.classList.add('sk');
    function next() {
      var q = D.cases[i], ops = shuffle(q.opts), miss = false;
      host.innerHTML = '<div class="card sk-two"><figure class="sk-fig">' + pic(q.pic, q.tone) + '</figure><div><div class="sk-tr" aria-hidden="true">' + D.cases.map(function (_, n) { return '<i class="' + (n < i ? 'dn' : n === i ? 'on' : '') + '"></i>'; }).join('') + '</div><p class="sk-clue"><b>' + (i + 1) + ' of ' + N + '.</b> ' + q.clue + '</p><div class="sk-opts">' + ops.map(function (o, n) { return '<button type="button" data-n="' + n + '">' + esc(o.t) + '</button>'; }).join('') + '</div><div class="sk-fb" aria-live="polite"></div></div></div>';
      $$('.sk-opts button', host).forEach(function (b) {
        b.addEventListener('click', function () {
          var o = ops[+b.dataset.n], fb = $('.sk-fb', host);
          if (!o.ok) { miss = true; b.disabled = true; b.classList.add('no'); fb.innerHTML = '<p class="sk-said no">' + icon('x') + '<span>' + o.why + '</span></p>'; return; }
          if (!miss) score++;
          b.classList.add('yes'); $$('.sk-opts button', host).forEach(function (z) { z.disabled = true; if (z !== b) z.hidden = true; });
          fb.innerHTML = '<p class="sk-said yes">' + icon('check') + '<span>' + o.why + '</span></p><button type="button" class="btn sk-nx">' + (i + 1 < N ? 'Next wound' : 'See the look-alikes') + '</button>';
          $('.sk-nx', host).addEventListener('click', function () { i++; if (i < N) next(); else done(); });
        });
      });
    }
    function done() {
      host.innerHTML = '<div class="card"><h3>' + icon('check') + score + ' of ' + N + ' right on the first try</h3><div class="sk-tb"><table><thead><tr><th>Wound</th><th>Where</th><th>Looks like</th></tr></thead><tbody>' + D.table.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="sk-key">' + icon('target') + '<span>' + D.end + '</span></p><button type="button" class="btn btn-ghost sk-ag">' + icon('refresh') + 'Play again</button></div>';
      $('.sk-ag', host).addEventListener('click', function () { i = 0; score = 0; next(); });
    }
    next();
  }

  /* ------------------------------------------------------------ 4) skbraden */
  function Braden(host, data) {
    var D = data.skbraden, v = D.presets[0].v.slice();
    host.classList.add('sk');
    host.innerHTML = '<div class="card"><div class="sk-tabs t3" role="group" aria-label="Example patient">' + D.presets.map(function (p, i) { return '<button type="button" class="sk-b" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="sk-two top"><div class="sk-br">' + D.parts.map(function (p, i) {
      var b = ''; for (var n = 1; n <= p.max; n++) b += '<button type="button" data-p="' + i + '" data-n="' + n + '" aria-label="' + esc(p.label + ' ' + n + ': ' + p.levels[n - 1]) + '">' + n + '</button>';
      return '<div class="sk-bp"><p><b>' + esc(p.label) + '</b><small></small></p><div class="sk-seg" role="group" aria-label="' + esc(p.label) + '">' + b + '</div></div>';
    }).join('') + '</div><div><div class="sk-sc" aria-live="polite"></div><ul class="sk-do"></ul></div></div></div><p class="sk-note">' + icon('info') + '<span>' + D.foot + '</span></p>';
    function paint() {
      var t = v.reduce(function (a, b) { return a + b; }, 0), bd = D.bands.filter(function (b) { return t >= b.lo && t <= b.hi; })[0];
      $$('.sk-bp', host).forEach(function (r, i) { $('small', r).textContent = D.parts[i].levels[v[i] - 1]; r.classList.toggle('low', low(i)); pressed($$('button', r), function (b) { return +b.dataset.n === v[i]; }); });
      pressed($$('.sk-tabs button', host), function (b) { return D.presets[+b.dataset.i].v.join() === v.join(); });
      $('.sk-sc', host).innerHTML = '<p class="sk-big" style="' + U.sevVars(bd.sev) + '"><b>' + t + '</b><span>' + esc(bd.label) + '<small>out of 23. Lower = more risk</small></span></p><div class="sk-bar" aria-hidden="true">' + D.bands.map(function (b) { return '<i style="flex:' + (b.hi - b.lo + 1) + ';' + U.sevVars(b.sev) + '">' + b.lo + '–' + b.hi + '</i>'; }).join('') + '<em style="left:' + ((t - 6 + 0.5) / 18 * 100) + '%"></em></div>';
      var L = D.parts.filter(function (_, i) { return low(i); });
      $('.sk-do', host).innerHTML = L.length ? L.map(function (p) { return '<li>' + icon('check') + '<span><b>' + esc(p.label) + ':</b> ' + p.do + '</span></li>'; }).join('') : '<li>' + icon('check') + '<span>' + (t <= 18 ? 'No very low part, but the total says <b>at risk</b>. Start the basics: turning plan, heels off the bed, dry skin, look under devices.' : 'No low part now. Score again per policy and when the patient changes.') + '</span></li>';
    }
    function low(i) { return v[i] <= 2; }
    $$('.sk-seg button', host).forEach(function (b) { b.addEventListener('click', function () { v[+b.dataset.p] = +b.dataset.n; paint(); }); });
    $$('.sk-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { v = D.presets[+b.dataset.i].v.slice(); paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) skday: turn angle, head of bed, every shift, prone. Teaching models, not measurements. */
  function tabset(host, tabs, cls) { return '<div class="card"><div class="sk-tabs ' + cls + ' sk-main" role="group" aria-label="Topic">' + tabs.map(function (t, i) { return '<button type="button" class="sk-b" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div><div class="sk-pane"></div></div>'; }
  function heat(f) { return f < 0.25 ? '#51b368' : f < 0.6 ? '#f08c00' : '#d6242e'; }
  function turnPic(a) {
    var r = a * Math.PI / 180, rx = 84, ry = 50, h = Math.sqrt(Math.pow(rx * Math.sin(r), 2) + Math.pow(ry * Math.cos(r), 2)), cy = 176 - h, sac = clamp(1 - a / 25, 0, 1), tro = clamp((a - 36) / 20, 0, 1);
    function pt(x, y) { return [165 + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]; }
    var s = '<rect width="330" height="212" fill="#f3f8fb"/><rect x="14" y="170" width="302" height="30" rx="10" fill="#cddbe8" stroke="#9db3c8" stroke-width="2"/>';
    if (a && a <= 60) { var L = pt(-84, 0); s += '<path d="M' + (L[0] - 26) + ' 172L' + (L[0] + 46) + ' 172L' + (L[0] + 2) + ' ' + Math.min(166, L[1] + 24) + 'Z" fill="#8fb8dc" stroke="#5a8dba" stroke-width="2"/>'; }
    s += '<g transform="translate(165 ' + cy.toFixed(1) + ') rotate(' + a + ')"><ellipse rx="84" ry="50" fill="' + SK + '" stroke="' + SKL + '" stroke-width="3"/><path d="M-58 -2C-54 -22 -34 -22 -26 -6C-20 14 -12 30 0 32C12 30 20 14 26 -6C34 -22 54 -22 58 -2C56 12 44 20 34 22L10 38H-10L-34 22C-44 20 -56 12 -58 -2Z" fill="#fbf3df" stroke="#cbb78c" stroke-width="2.5"/><circle cx="-66" cy="4" r="11" fill="#fbf3df" stroke="#cbb78c" stroke-width="2.5"/></g>';
    var A = pt(0, 40), B = pt(66, 4);
    s += '<circle cx="' + A[0] + '" cy="' + A[1] + '" r="12" fill="' + heat(sac) + '" stroke="#fff" stroke-width="2.5"/><circle cx="' + B[0] + '" cy="' + B[1] + '" r="12" fill="' + heat(tro) + '" stroke="#fff" stroke-width="2.5"/>';
    s += T(A[0] - 18, A[1] - 8 - (a > 60 ? 8 : 0), 'tailbone', 'sk-t ha', 'end') + (a > 45 ? T(B[0] + 20, B[1] - 4, 'hip bone', 'sk-t ha', 'start') : T(B[0], B[1] - 20, 'hip bone', 'sk-t ha')) + T(40, 26, a + '°', 'sk-deg');
    return svg(330, 212, s, 'Hips seen from the feet, turned ' + a + ' degrees');
  }
  function hobPic(a) {
    var r = a * Math.PI / 180, hx = 168, hy = 140, L = 118, c = Math.cos(r), n = Math.sin(r), s = '<rect width="330" height="190" fill="#f3f8fb"/>';
    function p(d, o) { return (hx - d * c + o * n).toFixed(1) + ' ' + (hy - d * n - o * c).toFixed(1); }
    s += P('M' + (hx) + ' 150H314', null, '#9db3c8', 15) + P('M' + hx + ' 150L' + (hx - (L + 24) * c).toFixed(1) + ' ' + (150 - (L + 24) * n).toFixed(1), null, '#9db3c8', 15) + P('M150 174H300M200 158V174', null, '#9db3c8', 5);
    s += limb('M' + hx + ' 124H296', 19) + limb('M298 124V104', 13) + P('M' + p(0, 14) + 'L' + p(84, 18), null, '#7fb0c8', 42) + P('M' + p(0, 14) + 'L' + p(84, 18), null, GOWN, 38);
    var h = p(122, 16).split(' '); s += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="18" fill="' + SK + '" stroke="' + SKL + '" stroke-width="2.5"/>' + E(p(66, 18).split(' ')[0], p(66, 18).split(' ')[1], 9, 9, '#f0c987', 'stroke="#c9963f" stroke-width="2"') + T(14, 184, '<tspan fill="#c9963f">●</tspan> stomach', 'sk-t', 'start');
    var sh = clamp((a - 5) / 50, 0, 1); s += '<ellipse cx="' + (hx + 2) + '" cy="140" rx="' + (12 + sh * 16) + '" ry="' + (6 + sh * 5) + '" fill="' + heat(sh * 1.05) + '" opacity=".85"/>';
    if (a >= 35) s += P('M196 96h28l-7 -6m7 6l-7 6', null, '#c92a2a', 4) + T(238, 101, 'slides', 'sk-t', 'start');
    return svg(330, 190, s + T(306, 34, a + '°', 'sk-deg', 'end'), 'Patient in bed with the head up ' + a + ' degrees');
  }
  function Day(host, data) {
    var D = data.skday, ang = 0, hob = 45, pt = 0, ci = 0, ck = {};
    host.classList.add('sk'); host.innerHTML = tabset(host, D.tabs, 't4');
    var pane = $('.sk-pane', host);
    function turn() {
      pane.innerHTML = '<div class="sk-two"><figure class="sk-fig"></figure><div><label class="sk-sl tn"><span>Turn the patient <b></b></span><input type="range" min="0" max="90" step="5" value="' + ang + '" aria-label="Turn angle in degrees"></label><div class="sk-out" aria-live="polite"></div><p class="sk-key">' + icon('clock') + '<span>' + D.turn.foot + '</span></p></div></div>';
      function p() { $('.sk-fig', pane).innerHTML = turnPic(ang); $('.sk-sl b', pane).textContent = ang + '°'; var k = ang === 0 ? ['no', D.turn.zero] : ang < 20 ? ['wa', D.turn.lo] : ang <= 40 ? ['ok', D.turn.ok] : [ang < 50 ? 'wa' : 'no', D.turn.hi]; var o = $('.sk-out', pane); o.className = 'sk-out ' + k[0]; o.innerHTML = '<p>' + k[1] + '</p>'; }
      $('input', pane).addEventListener('input', function () { ang = +this.value; p(); }); p();
    }
    function head() {
      pane.innerHTML = '<div class="sk-two"><figure class="sk-fig"></figure><div><div class="sk-tabs t2" role="group" aria-label="Patient">' + D.hob.pts.map(function (q, i) { return '<button type="button" class="sk-b" data-i="' + i + '">' + esc(q.label) + '<small>' + esc(q.sub) + '</small></button>'; }).join('') + '</div><label class="sk-sl hb"><span>Head of bed <b></b></span><input type="range" min="0" max="60" step="5" value="' + hob + '" aria-label="Head of bed angle in degrees"></label><div class="sk-2b"></div><div class="sk-out" aria-live="polite"></div></div></div>';
      function p() {
        var q = D.hob.pts[pt], sk = clamp(0.1 + hob / 70, 0, 1), as = clamp((pt ? 0.42 : 1) - hob / (pt ? 90 : 56), 0.06, 1), k = 0; q.zones.forEach(function (z, i) { if (hob >= z.from) k = i; });
        $('.sk-fig', pane).innerHTML = hobPic(hob); $('.sk-sl b', pane).textContent = hob + '°'; pressed($$('.t2 button', pane), function (b) { return +b.dataset.i === pt; });
        $('.sk-2b', pane).innerHTML = [['Skin: sliding, pressure', sk], ['Lungs: stomach fluid', as]].map(function (m) { return '<p><span>' + m[0] + '</span><i><u style="width:' + m[1] * 100 + '%;background:' + heat(m[1]) + '"></u></i></p>'; }).join('');
        var o = $('.sk-out', pane); o.className = 'sk-out ' + q.zones[k].c; o.innerHTML = '<p>' + q.zones[k].text + '</p>';
      }
      $$('.t2 button', pane).forEach(function (b) { b.addEventListener('click', function () { pt = +b.dataset.i; p(); }); });
      $('input', pane).addEventListener('input', function () { hob = +this.value; p(); }); p();
    }
    function care() {
      pane.innerHTML = '<div class="sk-kit" role="group" aria-label="Care">' + D.care.map(function (c, i) { return '<button type="button" class="sk-b" data-i="' + i + '">' + icon(c.icon) + esc(c.label) + '</button>'; }).join('') + '</div><div class="sk-out" aria-live="polite"></div>';
      function p() { pressed($$('.sk-kit button', pane), function (b) { return +b.dataset.i === ci; }); $('.sk-out', pane).innerHTML = '<h3>' + esc(D.care[ci].label) + '</h3><p>' + D.care[ci].text + '</p>'; }
      $$('.sk-kit button', pane).forEach(function (b) { b.addEventListener('click', function () { ci = +b.dataset.i; p(); }); }); p();
    }
    function prone() {
      pane.innerHTML = '<p class="sk-ct" aria-live="polite"></p><div class="sk-ck">' + D.prone.items.map(function (c, i) { return '<button type="button" data-i="' + i + '"><i>' + icon('check') + '</i><span><b>' + esc(c.label) + '</b> ' + c.text + '</span></button>'; }).join('') + '</div><p class="sk-key">' + icon('info') + '<span>' + D.prone.foot + '</span></p>';
      function p() { var n = 0; $$('.sk-ck button', pane).forEach(function (b) { var on = !!ck[b.dataset.i]; if (on) n++; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); $('.sk-ct', pane).textContent = n === D.prone.items.length ? 'All checked. Keep looking at each turn.' : 'Tick each one: ' + n + ' of ' + D.prone.items.length; }
      $$('.sk-ck button', pane).forEach(function (b) { b.addEventListener('click', function () { ck[b.dataset.i] = !ck[b.dataset.i]; p(); }); }); p();
    }
    mainTabs(host, [turn, head, care, prone]);
  }
  function mainTabs(host, fns) {
    var B = $$('.sk-main button', host);
    function go(i) { pressed(B, function (b) { return +b.dataset.i === i; }); fns[i](); }
    B.forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.i); }); }); go(0);
  }

  /* ------------------------------------------------------------ 6) skwound: measure, color, dressing */
  function mPic(id) { // 22 px = 1 cm. Wound 5 cm (head to toe) x 3 cm
    if (id === 'dep') return depthPic();
    var c = TONE.medium, x = 160, y = 125, i, s = '<rect width="320" height="250" fill="' + c.b + '"/>' + E(x, y, 41, 63, c.rim) + E(x, y, 33, 55, '#8d2630') + E(x + 1, y + 2, 29, 50, '#c9444c') + P(blob(x + 4, y + 24, 19, 14, 3, 0.25), '#dfc27a');
    if (id === 'und') s += P('M105 125A55 77 0 0 1 160 48V70A33 55 0 0 0 127 125Z', '#ffd43b', '#fff', 2.5, 'fill-opacity=".55" stroke-dasharray="6 4"');
    if (id === 'tun') s += P('M183 165L205 203', null, '#0b2545', 14, 'opacity=".45"') + P('M146 101L204 201', null, '#fff', 5) + E(205, 203, 7, 7, '#fff', 'stroke="#0b2545" stroke-width="2"');
    for (i = 1; i <= 12; i++) { var a = i * Math.PI / 6, on = (id === 'und' && (i >= 9)) || (id === 'tun' && i === 5); s += '<circle cx="' + (x + 112 * Math.sin(a)) + '" cy="' + (y - 110 * Math.cos(a)) + '" r="11.5" fill="' + (on ? '#ffd43b' : '#fff') + '" opacity="' + (on ? 1 : 0.88) + '"/>' + T(x + 112 * Math.sin(a), y - 110 * Math.cos(a) + 5, i, 'sk-t'); }
    if (id === 'len') s += P('M160 70V180M150 70h20M150 180h20', null, '#fff', 4.5) + big(160, 125, '5 cm');
    if (id === 'wid') s += P('M127 125H193M127 115v20M193 115v20', null, '#fff', 4.5) + big(160, 97, '3 cm');
    if (id === 'tun') s += big(272, 224, '2 cm');
    if (id === 'und') s += big(160, 125, '1 cm');
    s += T(12, 20, '↑ head', 'sk-t', 'start').replace('sk-t', 'sk-t wh');
    return svg(320, 250, s, 'Wound with clock numbers. 12 points to the head');
    function big(cx, cy, t) { var w = t.length * 9 + 14; return '<rect x="' + (cx - w / 2) + '" y="' + (cy - 14) + '" width="' + w + '" height="27" rx="8" fill="#0b2545"/>' + T(cx, cy + 5, t, 'sk-m'); }
  }
  function depthPic() { // side view, 48 px = 1 cm
    var c = TONE.medium, s = '<rect width="320" height="250" fill="#eef4f9"/><rect y="96" width="320" height="16" fill="' + c.b + '"/><rect y="112" width="320" height="30" fill="#f2b3ab"/><rect y="142" width="320" height="62" fill="#f7dd8f"/><rect y="204" width="320" height="46" fill="#c8545a"/>';
    s += P('M92 94C96 120 92 168 124 168C150 168 196 168 214 164C238 156 230 118 234 94Z', '#eef4f9') + P('M93 100C96 126 94 168 124 168C150 168 196 168 214 164C236 156 230 120 233 100', null, '#c12f3a', 5);
    s += P('M84 96H262', null, '#0b2545', 2, 'stroke-dasharray="6 5"') + P('M160 20V152', null, '#fff', 8) + P('M160 20V152', null, '#c9b79a', 4) + E(160, 157, 7, 11, '#fff', 'stroke="#8795a5" stroke-width="2"') + P('M150 96h20', null, '#e8590c', 6);
    s += P('M200 98V166M193 98h14M193 166h14', null, '#0b2545', 3) + '<rect x="212" y="118" width="66" height="27" rx="8" fill="#0b2545"/>' + T(245, 137, '1.5 cm', 'sk-m') + T(178, 40, 'swab', 'sk-t', 'start') + T(142, 88, 'mark here', 'sk-t', 'end') + T(268, 88, 'skin level', 'sk-t', 'middle') + T(12, 24, 'Side view', 'sk-cap', 'start');
    return svg(320, 250, s, 'Side view: swab in the deepest spot, marked at skin level, 1.5 cm');
  }
  function bedPic(id) {
    var s = '<rect width="320" height="150" fill="' + TONE.medium.b + '"/>' + P(blob(160, 75, 124, 60, 4), TONE.medium.rim), o = function (f, st) { return P(blob(160, 75, 114, 52, 4), f, st, 2); };
    if (id === 'red') { s += o('#cf3f48', '#a32c36'); for (var i = 0; i < 44; i++) s += E(82 + (i * 47) % 160, 43 + (i * 29) % 62, 5.5, 4.5, i % 2 ? '#e2616a' : '#b9303b', ''); }
    if (id === 'pink') s += o('#c94a52', '#a32c36') + P(blob(160, 75, 114, 52, 4), '#f7b5b8') + P(blob(160, 75, 88, 36, 4), '#c94a52', '#e88f95', 3);
    if (id === 'yel') s += o('#d9bb70', '#a9483f') + P('M80 60q30 18 60 4t60 6M96 92q34 -12 60 2t66 -6M130 40q20 10 50 2', null, '#b8954a', 5) + P(blob(206, 88, 22, 12, 2), '#eddba2');
    if (id === 'blk') s += o('#2b211e', '#11100f') + P('M80 66l40 12 24 -20 40 26 44 -14M150 58l6 -20M186 84l10 24', null, '#57463f', 3);
    return svg(320, 150, s, 'Wound bed color');
  }
  function Wound(host, data) {
    var D = data.skwound, m = 0, bi = 0, di = 1, seen = {};
    host.classList.add('sk'); host.innerHTML = tabset(host, D.tabs, 't3');
    var pane = $('.sk-pane', host);
    function two(L, cls) { pane.innerHTML = '<div class="sk-two"><figure class="sk-fig"></figure><div><div class="sk-tabs ' + cls + '" role="group">' + L.map(function (q, i) { return '<button type="button" class="sk-b" data-i="' + i + '">' + esc(q.label) + (q.sub ? '<small>' + esc(q.sub) + '</small>' : '') + '</button>'; }).join('') + '</div><div class="sk-out" aria-live="polite"></div><div class="sk-ex"></div></div></div>'; }
    function wire(f, p) { $$('.sk-tabs button', pane).forEach(function (b) { b.addEventListener('click', function () { f(+b.dataset.i); p(); }); }); p(); }
    function measure() {
      two(D.measure, 't5');
      wire(function (i) { m = i; }, function () {
        var q = D.measure[m]; seen[q.id] = 1;
        $('.sk-fig', pane).innerHTML = mPic(q.id); pressed($$('.sk-tabs button', pane), function (b) { return +b.dataset.i === m; });
        $('.sk-out', pane).innerHTML = '<p>' + q.text + '</p>';
        $('.sk-ex', pane).innerHTML = '<p class="sk-chart"><b>You chart:</b> ' + D.measure.map(function (z) { return seen[z.id] ? '<u>' + z.val + '</u>' : '<s>' + '?' + '</s>'; }).join(' ') + '</p>';
      });
    }
    function bed() { two(D.bed, 't4'); wire(function (i) { bi = i; }, function () { $('.sk-fig', pane).innerHTML = bedPic(D.bed[bi].id); pressed($$('.sk-tabs button', pane), function (b) { return +b.dataset.i === bi; }); $('.sk-out', pane).innerHTML = '<p>' + D.bed[bi].text + '</p>'; $('.sk-ex', pane).innerHTML = '<p class="sk-fine">' + D.bedFoot + '</p>'; }); }
    function dress() {
      pane.innerHTML = '<div class="sk-tabs t4" role="group" aria-label="How wet is the wound">' + D.dress.map(function (q, i) { return '<button type="button" class="sk-b" data-i="' + i + '">' + esc(q.label) + '</button>'; }).join('') + '</div><div class="sk-wet" aria-hidden="true"></div><div class="sk-out" aria-live="polite"></div><p class="sk-key">' + icon('info') + '<span>' + D.dressFoot + '</span></p>';
      wire(function (i) { di = i; }, function () { var q = D.dress[di], n = ''; for (var i = 0; i < 4; i++) n += '<i class="' + (i < q.drops ? 'on' : '') + '">' + icon('drop') + '</i>'; $('.sk-wet', pane).innerHTML = n; pressed($$('.sk-tabs button', pane), function (b) { return +b.dataset.i === di; }); $('.sk-out', pane).className = 'sk-out ' + (q.c || ''); $('.sk-out', pane).innerHTML = '<h3>' + esc(q.head) + '</h3><p>' + q.text + '</p>'; });
    }
    mainTabs(host, [measure, bed, dress]);
  }

  S.register('skmap', Map, 'skmap');
  S.register('sklab', Lab, 'sklab');
  S.register('skgame', Game, 'skgame');
  S.register('skbraden', Braden, 'skbraden');
  S.register('skday', Day, 'skday');
  S.register('skwound', Wound, 'skwound');
})();
