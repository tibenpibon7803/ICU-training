/*!
 * NsurgUI — drawings and two small tools for four quick lessons in modules/neurological/: neuromuscular-disorders, neurosurgery,
 * neurovascular-abnormalities, space-occupying-lesions. Vanilla JS, offline, no sound. Load after shock.js; uses the look of assets/skills/icp.css
 * (chips, rows). Styles in nsurg.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   nspic    { art, cols? (none = chips flow), start?, items:[{id, label, sev, rows:[row], bed? (0 = flat, 30), bedText?}], note? (html) }
 *            tap a chip or a numbered spot in the picture. art and its item ids, in number order:
 *            'path'    als gbs mg cim                                        nerve to muscle
 *            'crisis'  less more                                             face: too little / too much myasthenia drug
 *            'ops'     above below burr big nose                             head operations; bed angle in the corner
 *            'flap'    soft bulge sunk helmet                                bone flap missing
 *            'vessel'  an avm fist cav diss sinus moya                       vessel problems
 *            'fix'     coil clip flow glue                                   ways to close it
 *            'mass'    front temp par occ cereb stem pit                     where the mass sits
 *            Use it more than once on a page with 'nspic@key'.
 *   nstire   { who, kg, base:{vc, nif, mep}, max:{vc, nif, mep}, text:{ok, near, call, tube} (html), note? (html) }   20/30/40 lines and a fall over 30%
 *   nsclock  { stops:[{at, sev, head, rows:[row]}], lanes:[{label, from, to (stop numbers), color}], start?, note? (html) }   hours after surgery
 *
 * PUBLIC: window.NsurgUI = { tire(d, vc, nif, mep), foldRefs() }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('NsurgUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    nsnose: '<path d="M13 3c0 5-7 8-6 13 1 3 4 2 6 3 2-1 4 0 4-3"/><path d="M4 21L20 5"/>',
    nshelm: '<path d="M3 15a9 9 0 0 1 18 0v2H3zM8 7v8M16 7v8M6 17v4M18 17v4"/>',
    nsair: '<path d="M3 8h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 18h7"/>',
    nsmask: '<path d="M6 8h12l-1 8a5 5 0 0 1-10 0zM6 9L2 7M18 9l4-2M12 21v2"/><path d="M9 12h6"/>',
    nstalk: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9h2M11 9h2M15 9h2M7 13h2M11 13h2M15 13h2M12 18v3"/>',
    nsban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    nsear: '<path d="M7 10a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-5 1M10 10a2 2 0 0 1 4 0c0 2-2 2-2 4"/>',
    nspill: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.700 8.700l4.600 6.600"/>',
    nstree: '<circle cx="12" cy="5" r="2.500"/><circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="M12 8v4M6 15v-3h12v3"/>',
    nsleg: '<path d="M8 2v9l-2 9h7l-1-3 3-6V2"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function P(c, d) { return '<path class="' + c + '" d="' + d + '"/>'; }
  function C(c, x, y, r) { return '<circle class="' + c + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
  function T(x, y, t, a, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '"' + (c ? ' class="' + c + '"' : '') + '>' + t + '</text>'; }
  function svg(box, cls, label, s) { return '<svg class="ic-svg ' + cls + '" viewBox="' + box + '" role="img" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function spot(id, n, x, y, cur, keep) {
    if (id === cur && !keep) return '';
    return '<g class="ns-sp' + (id === cur ? ' on' : '') + '" data-go="' + id + '">' + C('hit', x, y, 23) + C('d', x, y, 12) + T(x, y + 5, n) + '</g>';
  }
  function spots(list, cur, keep) { return list.map(function (q, i) { return spot(q[0], i + 1, q[1], q[2], cur, keep); }).join(''); }

  /* ---------- shared head, from the side (front = left) ---------- */
  var SKIN = 'M64 244L66 216C44 216 36 208 38 194L31 182L36 170L18 158L36 128C32 58 92 6 174 6C264 6 322 62 318 132C316 172 292 190 264 204V244Z',
    BONE = 'M50 118C48 62 102 24 174 24C248 24 303 70 301 128C299 164 276 184 242 186L232 244H198L194 188C152 180 120 174 86 166C60 160 50 142 50 118Z',
    BR = 'M62 118C60 70 108 36 174 36C240 36 290 74 289 124C288 140 280 146 262 144C240 142 226 150 212 156L222 244H208L200 178C160 172 126 162 94 156C70 152 62 138 62 118Z',
    CB = 'M232 160C240 146 276 142 288 146C290 164 270 178 246 178C236 178 230 170 232 160Z';
  function head(brain) { return P('ns-skin', SKIN) + P(brain ? 'ns-csf' : 'ns-bone', BONE) + (brain ? P('ns-br', BR) + P('ns-cb', CB) : ''); }
  var BOX = '8 0 336 244';

  var ART = {
    /* ---------- nerve to muscle ---------- */
    path: function (x) {
      var k = x.id, s = '', i, off = { als: 0, gbs: 1, mg: 2, cim: 3 }[k];
      s += '<ellipse class="ns-cord" cx="50" cy="58" rx="42" ry="48"/>' + P('ns-gray', 'M48 24C40 24 34 34 42 48C32 54 20 60 20 78C20 94 38 94 44 78C46 72 54 72 56 78C62 94 80 94 80 78C80 60 68 54 58 48C66 34 60 24 52 24Z');
      s += P('ns-ax' + (off < 1 ? ' off' : ''), 'M66 78H232');
      for (i = 0; i < 5; i++) s += (k === 'gbs' && i > 0 && i < 4) ? P('ns-frag', 'M' + (96 + i * 26) + ' 66l7 3M' + (104 + i * 26) + ' 90l8 -2M' + (99 + i * 26) + ' 93l3 -5') : '<rect class="ns-my' + (off < 1 ? ' off' : '') + '" x="' + (94 + i * 26) + '" y="68" width="21" height="20" rx="8"/>';
      s += '<g class="' + (k === 'als' ? 'ns-dead' : '') + '">' + P('ns-cell', 'M66 64l4 8 9 -2 -5 8 6 8 -9 -1 -5 8 -4 -8 -9 1 5 -8 -5 -8 9 2Z') + '</g>';
      s += P('ns-end' + (off < 1 ? ' off' : ''), 'M228 72C240 54 248 58 247 78C248 98 240 102 228 84Z');
      if (off > 1) s += [66, 78, 90].map(function (y, n) { return C('ns-ach', 252.5, y, 2.6); }).join('');
      var thin = k === 'als' ? 13 : 0;
      s += '<g class="' + (k === 'cim' ? 'ns-sick' : '') + '">' + [0, 1, 2, 3].map(function (n) { var h = thin ? 11 : 17, y = 78 - 2 * (h + 2) + n * (h + 2); return '<rect class="ns-mu" x="262" y="' + y + '" width="84" height="' + h + '" rx="7"/>' + P('ns-st', [274, 286, 298, 310, 322, 334].map(function (q) { return 'M' + q + ' ' + (y + 2) + 'v' + (h - 4); }).join('')); }).join('') + '</g>';
      if (k === 'mg') s += [60, 76, 92].map(function (y) { return P('ns-ab', 'M266 ' + y + 'h-7m0 0l-6 -5m6 5l-6 5'); }).join('');
      if (k === 'cim') s += P('ns-tear', 'M296 40l8 12 -9 12 10 13 -9 13 8 14');
      var stop = [66, 116, 246, 262][off];
      if (off) s += P('ns-sig', 'M66 78H' + (stop - 4));
      var X = [66, 156, 256, 304][off], Y = off === 2 ? 34 : off === 3 ? 26 : off === 1 ? 46 : 44;
      s += P('ns-bolt', 'M' + (X + 4) + ' ' + (Y - 22) + 'l-10 14h9l-6 13 14 -17h-9l6 -10z');
      var ls = [['als', 50, 'Cord'], ['gbs', 156, 'Nerve'], ['mg', 246, 'Gap'], ['cim', 308, 'Muscle']];
      s += ls.map(function (q, n) { return spot(q[0], n + 1, q[1], 128, k, 1) + T(q[1], 158, q[2], 'middle', q[0] === k ? 'hot' : ''); }).join('');
      return svg('2 0 348 164', '', 'From the cord through the nerve and the gap to the muscle. Broken at: ' + x.label, s);
    },

    /* ---------- one face, two crises ---------- */
    crisis: function (x) {
      var m = x.id === 'more', y = 74, s = P('ns-skin', 'M74 70C72 28 100 10 134 10C168 10 196 28 194 70C194 112 170 142 134 142C98 142 74 112 74 70Z') + P('ns-hair', 'M72 66C62 20 100 0 134 0C168 0 206 20 196 66C188 40 168 32 134 32C100 32 80 40 72 66Z');
      [106, 162].forEach(function (cx, n) {
        var lid = m ? 3 : n ? 14 : 11, id = 'nsc' + x.id + n;
        s += '<clipPath id="' + id + '"><ellipse cx="' + cx + '" cy="' + y + '" rx="18" ry="11"/></clipPath><ellipse class="ns-wh" cx="' + cx + '" cy="' + y + '" rx="18" ry="11"/><g clip-path="url(#' + id + ')">' + C('ns-ir', cx, y, 9) + C('ns-pu', cx, y, m ? 1.7 : 4.8) + '<rect class="ns-lid" x="' + (cx - 19) + '" y="' + (y - 13) + '" width="38" height="' + lid + '"/></g>' + P('ns-ln', 'M' + (cx - 18) + ' ' + (y - (m ? 18 : 23)) + 'q18 -8 36 0');
      });
      s += P('ns-ln', 'M134 80v16h-6') + (m ? P('ns-mouth', 'M120 114q14 10 28 0q-4 12 -14 12t-14 -12Z') : P('ns-ln', 'M116 118q9 -4 18 0t18 3'));
      if (m) { s += P('ns-drop', 'M100 90q-5 9 0 11q6 -2 0 -11ZM168 90q-5 9 0 11q6 -2 0 -11ZM150 122q-5 12 0 15q6 -3 0 -15ZM88 46q-4 8 0 10q5 -2 0 -10ZM182 48q-4 8 0 10q5 -2 0 -10Z') + P('ns-tw', 'M58 58q-6 6 0 12t0 12M210 58q6 6 0 12t0 12'); }
      s += (m ? T(40, 34, 'tiny', 'middle') + T(40, 50, 'pupils') + T(232, 114, 'drool,') + T(232, 130, 'tears') + T(234, 34, 'muscle') + T(234, 50, 'twitches') : T(40, 34, 'lids') + T(40, 50, 'droop') + T(232, 114, 'weak') + T(232, 130, 'smile') + T(234, 34, 'pupils') + T(234, 50, 'normal'));
      return svg('0 -2 272 146', 'ns-face', 'Face: ' + x.label, s);
    },

    /* ---------- operations on the head ---------- */
    ops: function (x) {
      var k = x.id, s = head(0), a = (x.bed || 0) * Math.PI / 180;
      s += P('ns-tent', 'M196 158C222 150 262 138 300 138') + T(282, 128, 'tent', 'middle', 's');
      function win(d, closed) { return P('ns-win' + (closed ? ' shut' : ''), d); }
      if (k === 'above') s += win('M88 60C112 46 150 46 162 62C170 84 160 108 142 116C116 122 86 116 78 100C72 86 76 68 88 60Z', 1) + P('ns-plate', 'M84 58l9 9M156 58l-8 9M80 108l9 -8M150 118l-6 -9') + T(120, 80, 'bone goes', 'middle', 's') + T(120, 95, 'back', 'middle', 's');
      if (k === 'below') s += win('M240 156C254 146 286 144 292 152C290 172 268 182 246 180C234 178 232 164 240 156Z', 1) + P('ns-plate', 'M236 152l8 7M290 148l-7 7M242 184l3 -9');
      if (k === 'burr') s += C('ns-hole', 168, 52, 9) + C('ns-hole', 232, 62, 9) + P('ns-drain', 'M232 62C262 50 306 40 330 60');
      if (k === 'big') s += win('M92 72C110 44 206 38 238 66C252 92 236 126 204 138C168 148 116 142 98 124C82 106 82 88 92 72Z') + P('ns-gy', 'M112 78q12 -14 26 -2t26 -2 26 4 24 0M104 100q14 -10 26 2t28 -2 28 4 34 -4M122 122q12 -8 24 2t26 -2 26 2') + T(148, 160, 'no bone here', 'middle', 'k');
      if (k === 'nose') s += C('ns-pit', 150, 168, 6) + P('ns-arr', 'M12 190L136 171M122 163l16 8 -13 12') + T(136, 208, 'pituitary', 'middle', 'k');
      s += spots([['above', 118, 84], ['below', 264, 166], ['burr', 214, 48], ['big', 186, 104], ['nose', 60, 182]], k);
      /* bed */
      var L = 40, hx = 318 - 24 - L * Math.cos(a) + 12, hy = 226 - L * Math.sin(a);
      s += '<g>' + P('ns-bed', 'M340 226H' + (306) + 'L' + (306 - L * Math.cos(a)).toFixed(1) + ' ' + hy.toFixed(1)) + C('ns-bh', (306 - (L - 6) * Math.cos(a) - 7 * Math.sin(a)).toFixed(1), (226 - (L - 6) * Math.sin(a) - 7 * Math.cos(a)).toFixed(1), 6) + T(340, 243, x.bedText || '', 'end', 'k') + '</g>';
      return svg('8 0 336 250', '', 'Head from the side: ' + x.label, s);
    },

    /* ---------- bone flap missing, front view ---------- */
    flap: function (x) {
      var k = x.id, side = { soft: 'C172 12 198 28 197 66', bulge: 'C186 -2 226 22 197 66', sunk: 'C150 22 160 46 197 66', helmet: 'C172 12 198 28 197 66' }[k], s;
      s = P('ns-skin', 'M71 66C70 28 100 10 134 10' + side + 'C198 110 172 140 134 140C96 140 70 110 71 66Z');
      if (k !== 'helmet') s += P('ns-miss', 'M140 6C176 8 206 28 202 64') + T(240, 20, 'no bone', 'middle', 'k') + P('ns-ld', 'M212 24L200 34');
      s += P('ns-stitch', k === 'sunk' ? 'M136 14C146 26 156 50 188 66' : k === 'bulge' ? 'M138 14C172 8 206 32 192 64' : 'M138 14C166 16 190 32 190 62');
      [106, 160].forEach(function (cx) { s += '<ellipse class="ns-wh" cx="' + cx + '" cy="80" rx="13" ry="8"/>' + C('ns-ir', cx, 80, 6) + C('ns-pu', cx, 80, 3) + P('ns-ln', 'M' + (cx - 13) + ' 66q13 -6 26 0'); });
      s += P('ns-ln', 'M134 84v15h-5') + P('ns-ln', k === 'soft' || k === 'helmet' ? 'M118 118q16 9 32 0' : 'M118 120q16 -7 32 0');
      if (k === 'bulge') s += P('ns-arr', 'M164 58l24 -24m-13 1l14 -1 -2 14') + T(238, 78, 'tense', 'middle', 'hot');
      if (k === 'sunk') s += P('ns-arr', 'M212 40l-32 8m11 -10l-12 10 14 6') + T(236, 78, 'sunken', 'middle', 'hot');
      if (k === 'soft') s += T(234, 78, 'flat, soft', 'middle', 'good');
      if (k === 'helmet') s += P('ns-hel', 'M58 66C54 18 92 -6 134 -6C176 -6 214 18 210 66C196 54 176 50 134 50C92 50 72 54 58 66Z') + P('ns-hl2', 'M134 -6V50M92 4C84 20 82 36 84 52M176 4C184 20 186 36 184 52') + P('ns-strap', 'M68 62C70 110 100 146 134 146C168 146 198 110 200 62');
      return svg('16 -10 260 158', 'ns-face', 'Head from the front, bone missing on one side: ' + x.label, s);
    },

    /* ---------- vessels ---------- */
    vessel: function (x) {
      var k = x.id, s = head(1);
      s += P('ns-vein', 'M72 74C100 34 146 25 178 25C250 26 302 74 300 128C299 142 292 148 280 151C258 158 246 176 244 200V244');
      s += P('ns-art', 'M150 244C150 212 148 196 156 178C160 168 160 160 152 154') + P('ns-art t', 'M152 154C130 148 104 142 92 126C82 112 84 92 100 78M152 154C166 140 170 118 164 96M166 116C186 100 198 92 204 74M160 104C140 92 132 78 136 60M154 156C176 152 214 146 238 128C250 118 258 108 262 92') + P('ns-art t', 'M216 244C214 216 206 200 192 182C182 170 170 160 156 156');
      if (k === 'an') s += P('ns-art t', 'M128 147V140') + C('ns-ber', 126, 132, 14) + P('ns-shine', 'M118 128q3 -7 9 -7');
      if (k === 'avm') s += P('ns-art t', 'M196 92L204 84') + P('ns-tr', 'M196 82q-8 -14 8 -14t12 12 14 -6 -4 20 -18 -2 -14 6 4 -18 16 4 6 12 -16 6 -10 -8') + P('ns-tb', 'M204 68q18 -10 24 6t-10 22 -26 4 4 -22 22 2') + P('ns-vein t', 'M228 72C240 60 246 52 250 48');
      if (k === 'fist') s += P('ns-art', 'M318 176C312 166 304 160 292 152') + P('ns-vein hot', 'M296 138C292 148 280 151 266 156');
      if (k === 'cav') s += [[104, 88], [114, 84], [122, 91], [100, 97], [111, 95], [119, 101], [108, 104]].map(function (q) { return C('ns-mul', q[0], q[1], 7); }).join('');
      if (k === 'diss') s += P('ns-dis', 'M150 238C150 218 146 206 150 192') + P('ns-dl', 'M144 234C141 220 142 208 147 196') + P('ns-arr sm', 'M112 214h26m-9 -8l9 8 -9 8');
      if (k === 'sinus') s += P('ns-clot', 'M168 25C206 25 244 40 268 64') + P('ns-hem', 'M206 56C218 50 232 58 230 70C226 82 208 82 202 72C198 64 200 58 206 56Z');
      if (k === 'moya') s += P('ns-thin', 'M156 178C159 168 159 162 154 156') + [[140, 146, 8], [152, 138, 9], [164, 144, 8], [146, 132, 7], [160, 130, 7]].map(function (q) { return C('ns-smoke', q[0], q[1], q[2]); }).join('') + P('ns-puff', 'M154 154q-10 -8 -14 -18M154 154q0 -12 -4 -22M154 154q6 -10 10 -22M154 154q10 -6 14 -10');
      s += spots([['an', 116, 140], ['avm', 212, 84], ['fist', 288, 150], ['cav', 98, 92], ['diss', 150, 214], ['sinus', 222, 32], ['moya', 166, 146]], k);
      return svg(BOX, '', 'Head from the side with arteries in red and veins in blue: ' + x.label, s);
    },

    /* ---------- ways to close it ---------- */
    fix: function (x) {
      var k = x.id, s = '';
      if (k === 'glue') {
        s += P('ns-tube', 'M0 74H116') + P('ns-tr big', 'M116 74C108 44 134 30 146 50C158 72 172 84 184 64C194 44 212 50 206 74C200 100 172 104 162 84C150 60 130 62 128 80C126 98 146 102 156 90M146 50C160 36 178 42 184 64') + P('ns-tubeb', 'M206 74H320') + P('ns-glue', 'M116 74C108 44 134 30 146 50C158 72 172 84 184 64M162 84C150 60 130 62 128 80C126 98 146 102 156 90') + P('ns-cat', 'M0 74H112') + T(6, 108, 'tiny tube', 'start', 's') + T(160, 24, 'glue fills the tangle');
        return svg('0 0 320 118', 'ns-fix', 'Embolization: glue fills the tangle', s);
      }
      s += P('ns-tube', 'M0 84H320') + P('ns-neck', 'M146 72h28v-10h-28z') + C('ns-ber', 160, 40, 27);
      if (k === 'coil') s += P('ns-coil', 'M160 66C150 52 138 46 144 32C152 18 176 20 180 36C182 52 158 58 150 44C146 32 166 26 172 38C174 48 160 52 156 42M148 52C164 62 182 50 176 30') + P('ns-cat', 'M0 88H148Q160 88 160 66') + T(6, 112, 'tiny tube from groin or wrist', 'start', 's') + T(200, 36, 'soft coils', 'start');
      if (k === 'clip') s += P('ns-clip', 'M128 68H196M128 62H196M196 65h24M212 57v16') + T(204, 34, 'clip on', 'start') + T(204, 50, 'the neck', 'start') + T(6, 112, 'open surgery', 'start', 's');
      if (k === 'flow') s += P('ns-mesh', 'M110 72H212M110 96H212M112 72l24 24M136 72l24 24M160 72l24 24M184 72l24 24M136 72l-24 24M160 72l-24 24M184 72l-24 24M208 72l-24 24') + T(200, 30, 'flow passes by,', 'start') + T(200, 46, 'bubble clots off', 'start') + T(6, 114, 'mesh tube stays in', 'start', 's');
      return svg('0 6 320 112', 'ns-fix', 'Aneurysm on an artery: ' + x.label, s);
    },

    /* ---------- where the mass sits ---------- */
    mass: function (x) {
      var k = x.id, cid = 'nsm' + k, L = { front: [104, 92], temp: [158, 134], par: [196, 66], occ: [258, 106], cereb: [262, 162], stem: [210, 192], pit: [134, 184] }, p = L[k], s = head(1);
      s += '<clipPath id="' + cid + '"><path d="' + BR + '"/></clipPath><g clip-path="url(#' + cid + ')">' + P('ns-l1', 'M40 20H160L142 116L60 170H40Z') + P('ns-l2', 'M160 20H250L226 108L142 116Z') + P('ns-l3', 'M250 20H310V160H224L226 108Z') + P('ns-l4', 'M60 170L142 116L226 108L224 156L200 180H60Z') + P('ns-l5', 'M196 156H230V250H196Z') + '</g>' + C('ns-pit', 134, 172, 6);
      s += C('ns-halo', p[0], p[1], k === 'pit' || k === 'stem' ? 20 : 33) + P('ns-ms', 'M' + p[0] + ' ' + (p[1] - 16) + 'c9 -3 17 4 16 12c4 8 0 17 -9 18c-7 5 -18 3 -20 -5c-6 -6 -4 -16 2 -19c2 -5 7 -7 11 -6z');
      s += spots(Object.keys(L).map(function (q) { return [q, L[q][0], L[q][1]]; }), k);
      return svg(BOX, '', 'Head from the side, mass in the area: ' + x.label, s);
    }
  };

  function Pic(host, data) {
    var D = data.nspic, art = ART[D.art];
    host.classList.add('ic', 'ns');
    host.innerHTML = '<div class="card"><div class="' + (D.cols ? 'ic-chips' : 'ns-flow') + '"' + (D.cols ? ' style="--n:' + D.cols + '"' : '') + ' role="group" aria-label="Choose">' + D.items.map(function (x, i) { return '<button type="button" class="chip-b p-b" style="' + sevVars(x.sev) + '" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="ns-two"><div class="n-f"></div><div class="n-r" aria-live="polite"></div></div></div>' + fine(D.note);
    function show(i) {
      var x = D.items[i];
      $$('.p-b', host).forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); });
      $('.n-f', host).innerHTML = art(x); $('.n-r', host).innerHTML = x.rows.map(row).join('');
      $$('[data-go]', host).forEach(function (g) { g.addEventListener('click', function () { D.items.forEach(function (y, n) { if (y.id === g.getAttribute('data-go')) show(n); }); }); });
    }
    $$('.p-b', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(D.start || 0);
  }

  /* ---------- who is tiring? VC under 20 mL/kg, NIF weaker than -30, MEP under 40, or a fall over 30% ---------- */
  function tire(D, vc, nif, mep) {
    var k = vc / D.kg, B = D.base, f = { vc: (B.vc - vc) / B.vc, nif: (B.nif - nif) / B.nif, mep: (B.mep - mep) / B.mep };
    var bad = { vc: k < 20 || f.vc > 0.3, nif: nif < 30 || f.nif > 0.3, mep: mep < 40 || f.mep > 0.3 }, near = { vc: k < 25 || f.vc > 0.15, nif: nif < 40 || f.nif > 0.15, mep: mep < 50 || f.mep > 0.15 };
    return { perKg: k, fall: f, bad: bad, near: near, zone: k < 15 ? 'tube' : bad.vc || bad.nif || bad.mep ? 'call' : near.vc || near.nif || near.mep ? 'near' : 'ok', spo2: k < 15 ? 91 : k < 20 ? 95 : 97, co2: k < 15 ? 56 : k < 20 ? 44 : 38 };
  }
  function Tire(host, data) {
    var D = data.nstire, SEV = { ok: 'normal', near: 'moderate', call: 'severe', tube: 'critical' }, Q = [['vc', 'VC: breath', 20], ['nif', 'NIF: pull in', 1], ['mep', 'MEP: push out', 1]];
    host.classList.add('ic', 'ns');
    host.innerHTML = '<div class="card"><p class="ns-who">' + D.who + '</p>' + Q.map(function (q) { return '<label class="ns-tl" data-k="' + q[0] + '"><span><b>' + q[1] + '</b><em></em></span><input class="rng-rev" type="range" min="0" max="' + D.max[q[0]] + '" step="' + q[2] + '" value="' + D.base[q[0]] + '"></label>'; }).join('') +
      '<div class="ns-late"><span>SpO₂ <b data-o="s"></b></span><span>CO₂ <b data-o="c"></b></span><small>still “fine” until late</small></div><div class="ic-v" aria-live="polite">' + icon('lungs') + '<p></p></div></div>' + fine(D.note);
    function v(k) { return +$('[data-k="' + k + '"] input', host).value; }
    function paint() {
      var r = tire(D, v('vc'), v('nif'), v('mep'));
      Q.forEach(function (q) {
        var k = q[0], n = v(k), el = $('[data-k="' + k + '"]', host), fl = Math.round(r.fall[k] * 1000) / 10, fall = fl > 30 && fl < 31 ? 31 : Math.round(fl), t = k === 'vc' ? n.toLocaleString('en-US') + ' mL = ' + (Math.round(r.perKg * 10) / 10) + ' mL/kg' : (k === 'nif' && n ? '−' : '') + n + ' cmH₂O';
        el.className = 'ns-tl ' + (r.bad[k] ? 'bad' : r.near[k] ? 'mid' : 'fine0'); $('em', el).textContent = t + (fall > 0 ? ' ↓' + fall + '%' : '');
      });
      $('[data-o="s"]', host).textContent = r.spo2 + '%'; $('[data-o="c"]', host).textContent = r.co2; $('.ns-late', host).classList.toggle('bad', r.zone === 'tube'); $('.ns-late small', host).hidden = r.zone === 'tube';
      $('.ic-v', host).setAttribute('style', sevVars(SEV[r.zone])); $('.ic-v p', host).innerHTML = D.text[r.zone];
    }
    $$('input', host).forEach(function (i) { i.addEventListener('input', paint); }); paint();
  }

  /* ---------- hours after surgery ---------- */
  function Clock(host, data) {
    var D = data.nsclock, m = D.stops.length - 1;
    host.classList.add('ic', 'ns');
    host.innerHTML = '<div class="card"><div class="ns-ck"><div class="ns-ln">' + D.lanes.map(function (l) { return '<div><small>' + esc(l.label) + '</small><span><i style="left:' + l.from / m * 100 + '%;width:' + (l.to - l.from) / m * 100 + '%;background:' + l.color + '"></i><u></u></span></div>'; }).join('') + '</div></div>' +
      '<div class="ic-rng"><button type="button" class="ic-pm" data-d="-1" aria-label="Earlier">−</button><input class="rng-neu" type="range" min="0" max="' + m + '" step="1" value="' + (D.start || 0) + '" aria-label="Time after surgery"><button type="button" class="ic-pm" data-d="1" aria-label="Later">+</button></div><div class="ns-co" aria-live="polite"></div></div>' + fine(D.note);
    var inp = $('input', host);
    function paint() {
      var i = +inp.value, x = D.stops[i]; inp.setAttribute('aria-valuetext', x.at); $('.ns-ln', host).style.setProperty('--p', i / m);
      $('.ns-co', host).setAttribute('style', sevVars(x.sev)); $('.ns-co', host).innerHTML = '<p class="ns-at"><b>' + esc(x.at) + '</b>' + x.head + '</p>' + x.rows.map(row).join('');
    }
    inp.addEventListener('input', paint);
    $$('.ic-pm', host).forEach(function (b) { b.addEventListener('click', function () { inp.value = +inp.value + (+b.dataset.d); paint(); }); });
    paint();
  }

  function foldRefs() {
    var l = $('.refs ul') || $('.refs ol'); if (!l) return; var d = document.createElement('details'), s = document.createElement('summary'); d.className = 'ic-refs';
    s.textContent = 'Show the ' + l.children.length + ' sources'; l.parentNode.insertBefore(d, l); d.appendChild(s); d.appendChild(l);
  }
  S.register('nspic', Pic, 'nspic'); S.register('nstire', Tire, 'nstire'); S.register('nsclock', Clock, 'nsclock');
  window.NsurgUI = { tire: tire, foldRefs: foldRefs };
})();
