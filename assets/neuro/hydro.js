/*!
 * HydroUI — three drawings for modules/neurological/hydrocephalus.html. Vanilla JS, offline, no sound. Load after shock.js;
 * uses the look of assets/skills/icp.css (chips, rows). Styles in hydro.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   hyriver  { items:[{id:'flow'|'inside'|'roof'|'nph', label, sev, pressure, vents, rows:[row]}] }     CSF river; the numbered spots in the picture can be tapped
 *   hysigns  { items:[{id:'ok'|'sleepy'|'sick'|'eyes'|'late', label, sev, rows:[row]}] }                 a face that changes, step by step
 *   hyshunt  { items:[{id:'ok'|'block'|'germ'|'over'|'mri', label, sev, rows:[row]}] }                   VP shunt, head to belly
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('HydroUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    hyban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    hymag: '<path d="M5 4v8a7 7 0 0 0 14 0V4h-5v8a2 2 0 0 1-4 0V4zM5 8h5M14 8h5"/>',
    hytube: '<path d="M8 2v7M8 9a3 3 0 0 1 0 6M8 15v3a3 3 0 0 0 3 3h7"/><circle cx="8" cy="12" r="3"/>',
    hywalk: '<circle cx="13" cy="4" r="2"/><path d="M13 8l-3 5 4 3v6M10 13l-3 8M13 8l4 4h3M12 8L8 10v4"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function picker(host, D, cols, draw) {
    host.classList.add('ic', 'hy');
    host.innerHTML = '<div class="card"><div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + D.items.map(function (x, i) { return '<button type="button" class="chip-b p-b" style="' + sevVars(x.sev) + '" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="ic-two"><div class="h-f"></div><div class="h-r" aria-live="polite"></div></div></div>';
    function show(i) {
      var x = D.items[i];
      $$('.p-b', host).forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); });
      $('.h-f', host).innerHTML = draw(x); $('.h-r', host).innerHTML = x.rows.map(row).join('');
      $$('[data-go]', host).forEach(function (g) { g.addEventListener('click', function () { D.items.forEach(function (y, n) { if (y.id === g.dataset.go) show(n); }); }); });
    }
    $$('.p-b', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }
  function about(x, y, s, d) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') translate(' + -x + ' ' + -y + ')">' + d + '</g>'; }

  /* ---------- the CSF river, head from the side (front = left) ---------- */
  function river(x) {
    var id = x.id, up = id === 'flow' ? 1 : id === 'nph' ? 1.38 : 1.5, low = id === 'inside' ? .8 : id === 'flow' ? 1 : 1.5, tint = id === 'inside' || id === 'roof' ? ' hot' : '';
    function spot(go, n, cx, cy, on) { return '<g class="hy-sp' + (on ? ' on' : '') + '" data-go="' + go + '"><circle class="hit" cx="' + cx + '" cy="' + cy + '" r="24"/><circle class="d" cx="' + cx + '" cy="' + cy + '" r="12"/>' + (on ? '<path d="M' + (cx - 5) + ' ' + (cy - 5) + 'l10 10m0 -10l-10 10"/>' : '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle">' + n + '</text>') + '</g>'; }
    return '<svg class="ic-svg" viewBox="0 -24 352 268" role="img" aria-label="Head from the side with the path of brain fluid: ' + esc(x.label) + '">' +
      '<path class="hy-skin" d="M64 244L66 216C44 216 36 208 38 194L31 182L36 170L18 158L36 128C32 58 92 6 174 6C264 6 322 62 318 132C316 172 292 190 264 204V244Z"/>' +
      '<path class="hy-csf" d="M50 118C48 62 102 24 174 24C248 24 303 70 301 128C299 164 276 182 242 184L232 244H198L194 188C152 180 120 172 86 166C60 160 50 142 50 118Z"/>' +
      '<path class="hy-vein" d="M96 32C150 8 226 12 272 58"/>' +
      '<path class="hy-br" d="M62 118C60 70 108 36 174 36C240 36 290 74 289 124C288 140 280 146 262 144C240 142 226 150 212 156L222 244H208L200 178C160 172 126 162 94 156C70 152 62 138 62 118Z"/><path class="hy-cb" d="M232 160C240 146 276 142 288 146C290 164 270 176 246 176C236 176 230 170 232 160Z"/>' +
      about(165, 94, up, '<path class="hy-v' + tint + '" d="M96 104C108 78 168 68 212 84C234 94 238 110 226 118C214 110 198 102 176 101C150 100 118 110 96 104Z"/>') +
      '<path class="hy-pi" d="M170 102L172 122M182 128L212 152M220 164L218 190"/>' + about(172, 126, up, '<ellipse class="hy-v' + tint + '" cx="172" cy="126" rx="13" ry="8"/>') + about(218, 158, low, '<path class="hy-v' + (id === 'roof' ? tint : '') + '" d="M210 152L228 156L220 168Z"/>') +
      '<path class="hy-ch" d="M130 94q5 -7 10 0t10 0t10 0t10 0t10 0"/>' +
      '<path class="hy-fl' + (id === 'inside' ? ' stop' : id === 'flow' ? '' : ' slow') + '" d="M176 98L173 124L184 130L214 154L219 190C254 188 292 172 295 128C296 82 250 32 184 30"/>' +
      '<text x="100" y="' + (id === 'flow' ? 72 : 58) + '" class="s">made here</text><text x="282" y="26" class="s">drains here</text>' +
      '<text x="4" y="-9" class="k">' + esc(x.vents) + '</text><text x="348" y="-9" text-anchor="end" class="k p-' + (tint ? 'hi' : 'ok') + '">' + esc(x.pressure) + '</text>' +
      spot('inside', 1, 198, 141, id === 'inside') + spot('roof', 2, 236, 30, id === 'roof' || id === 'nph') + '</svg>';
  }

  /* ---------- the face ---------- */
  function face(x) {
    var id = x.id, L = 104, R = 164, y = 86, dn = id === 'eyes' ? 7 : 0, lid = { ok: 0, sleepy: 11, sick: 8, eyes: 0, late: 8 }[id], s = '';
    function eye(cx, dx, r, cid) {
      return '<clipPath id="' + cid + '"><ellipse cx="' + cx + '" cy="' + y + '" rx="19" ry="12"/></clipPath><ellipse class="hy-wh" cx="' + cx + '" cy="' + y + '" rx="19" ry="12"/><g clip-path="url(#' + cid + ')"><circle class="hy-ir" cx="' + (cx + dx) + '" cy="' + (y + dn) + '" r="9"/><circle class="hy-pu" cx="' + (cx + dx) + '" cy="' + (y + dn) + '" r="' + r + '"/>' +
        (lid ? '<rect class="hy-lid" x="' + (cx - 20) + '" y="' + (y - 14) + '" width="40" height="' + lid + '"/>' : '') + '</g><path class="hy-ln" d="M' + (cx - 19) + ' ' + (y - 22) + 'q19 -9 38 0"/>';
    }
    s += '<path class="hy-skin" d="M66 82C64 34 96 14 134 14C172 14 204 34 202 82C202 128 176 162 134 162C92 162 66 128 66 82Z"/><path class="hy-hair" d="M64 78C54 24 98 4 134 4C172 4 214 24 204 78C196 48 172 38 134 38C96 38 72 48 64 78Z"/>';
    s += eye(L, 0, id === 'late' ? 8 : 4, 'hyl' + x.id) + eye(R, id === 'eyes' ? -8 : 0, 4, 'hyr' + x.id);
    s += '<path class="hy-ln" d="M134 92v18h-6"/><path class="hy-ln" d="' + (id === 'ok' ? 'M116 132q18 12 36 0' : id === 'sick' ? 'M116 136q9 -9 18 0t18 0' : 'M118 136h32') + '"/>';
    if (id === 'sleepy' || id === 'late') s += '<text x="208" y="44" class="z">z</text><text x="224" y="28" class="z">Z</text>';
    if (id === 'sick') s += '<path class="hy-bolt" d="M206 20l-10 16h10l-8 16M222 44l-10 10h10l-6 12"/>';
    if (id === 'eyes') s += '<path class="hy-arr" d="M28 70v32m-9 -10l9 10 9 -10"/><text x="28" y="122" text-anchor="middle" class="s">can’t</text><text x="28" y="137" text-anchor="middle" class="s">look up</text><text x="240" y="122" text-anchor="middle" class="s">one eye</text><text x="240" y="137" text-anchor="middle" class="s">turns in</text>';
    if (id === 'late') s += '<text x="30" y="82" text-anchor="middle" class="s">big, fixed</text><text x="30" y="97" text-anchor="middle" class="s">pupil</text>';
    return '<svg class="ic-svg hy-face" viewBox="-14 0 296 166" role="img" aria-label="Face: ' + esc(x.label) + '">' + s + '</svg>';
  }

  /* ---------- the shunt, front view ---------- */
  function shunt(x) {
    var id = x.id, v = id === 'block' ? 1.55 : id === 'over' ? .5 : 1, s = '';
    s += '<path class="hy-skin" d="M112 98C112 108 104 112 84 116C52 122 40 134 36 164L28 262H232L224 164C220 134 208 122 176 116C156 112 148 108 148 98Z"/><ellipse class="hy-skin" cx="130" cy="58" rx="46" ry="52"/>';
    s += '<ellipse class="hy-br" cx="130" cy="46" rx="36" ry="33"/>' + (id === 'over' ? '<path class="hy-sd" d="M96 36C98 18 114 10 130 11C146 10 162 18 164 36C156 24 144 19 130 19C116 19 104 24 96 36Z"/>' : '');
    s += about(130, 46, v, '<path class="hy-v' + (id === 'block' ? ' hot' : '') + '" d="M127 38C118 30 108 32 106 38C114 40 120 46 123 56C127 54 129 46 127 38ZM133 38C142 30 152 32 154 38C146 40 140 46 137 56C133 54 131 46 133 38Z"/>');
    s += '<path class="hy-bel" d="M70 206C70 186 100 180 130 180C160 180 190 186 190 206C190 236 164 250 130 250C96 250 70 236 70 206Z"/><path class="hy-gut" d="M92 208q12 -14 24 0t24 0t24 0M96 226q12 -12 24 0t24 0t20 0"/>';
    s += '<path class="hy-tb' + (id === 'germ' ? ' bad' : id === 'block' ? ' dry' : '') + '" d="M144 42C160 26 178 40 176 62C174 92 164 104 164 126C166 160 172 176 160 196C152 208 146 212 138 214"/>';
    s += '<rect class="hy-val" x="167" y="54" width="18" height="26" rx="7"/>' + (id === 'block' ? '<path class="hy-x" d="M166 57l20 20m0 -20l-20 20"/>' : '');
    if (id === 'over') s += '<path class="hy-arr" d="M210 96v64m-10 -11l10 11 10 -11"/>';
    if (id === 'mri') s += '<g transform="translate(206 48)"><path class="hy-mag" d="M0 0h30a18 18 0 0 1 0 38H0V26h28a7 7 0 0 0 0 -14H0z"/><path class="hy-mt" d="M0 0h9v12H0zM0 26h9v12H0z"/></g>';
    s += '<text x="' + 196 + '" y="' + (id === 'mri' ? 104 : 72) + '" text-anchor="' + 'start' + '">valve</text><text x="130" y="197" text-anchor="middle" class="s">belly</text><text x="20" y="28">ventricle</text><path class="hy-ld" d="M80 30L112 40"/>';
    return '<svg class="ic-svg hy-sh" viewBox="10 0 254 256" role="img" aria-label="Shunt from the brain, behind the ear, under the skin to the belly: ' + esc(x.label) + '">' + s + '</svg>';
  }

  S.register('hyriver', function (h, d) { picker(h, d.hyriver, 2, river); }, 'hyriver');
  S.register('hysigns', function (h, d) { picker(h, d.hysigns, 5, face); }, 'hysigns');
  S.register('hyshunt', function (h, d) { picker(h, d.hyshunt, 5, shunt); }, 'hyshunt');
})();
