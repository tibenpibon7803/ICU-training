/*!
 * RecoverUI — drawings and small tools for four quick lessons in modules/behavioral/: medical-non-adherence, mood-disorders, pics, ptsd.
 * Vanilla JS, offline, no sound. Load after shock.js and lesson.js. Styles in recover.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   rcpick   { cols?, start?, art?, items:[{id, label, icon?, sev, rows:[row]}], note? (html) }     chips (and numbered spots when there is art)
 *            art: 'worry' (ids lung clot heart sugar brain drug), 'after' (body think mood family), 'clusters' (back away dark guard)
 *   rcfix    { art:'road' (9 items) | 'room' (6 items), items:[{id, label, rows:[row], btn, done (html)}], count (text), end (html), note? }   tap, then fix each one
 *   rctalk   { scenes:[{tab?, who, look (html), trust (0-100), turns:[{say, cue?, opts:[{t, ok?, tag?, why}]}], end (html)}], meter, note? }   conversation game; first ok is the only right one
 *   rcmatch  { left, right (headings), pairs:[[a, b, why]], end }
 *   rccap    { parts:[{id, label, ask}], cases:[{who, said:[4 texts], a: index | -1 (all four present), why (html)}], end, note? }
 *   rcclue   { qs:[{label, opts:[text x3]}], names:[3], cases:[{label, v:[..]}], text:[3 html], mix (html), note? }   option 0/1/2 points to name 0/1/2
 *   rcbreath { gate:[text], inS, outS, rounds, say, end, note? }
 *   rcphq    { qs:[2 texts], opts:[4 texts], cut, low, high (html), note? }
 *   rctime   { start?, bars?:[{label, color}], stops:[{label, sev, head, v?:[[lo, hi]], fig?, rows:[row]}], note? }   fig 0-3: lying, sitting, walker, walking
 *   rcbuild  { items:[{id (a b c d e f s y), label, k, text (html)}], end, start, note? }   A-F day builder
 *   rctabs   [{ label, icon, comp, key? }]   shows one of several components at a time ('rctabs@key' for a second set)
 *   rcvs     { heads:[2], rows:[[icon, key, a (html), b (html)]], note? }
 *
 * PUBLIC: window.RecoverUI = { clue(v), foldRefs() }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('RecoverUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    rcsay: '<path d="M21 12a8 8 0 0 1-8 8H4l2-3.5A8 8 0 1 1 21 12z"/><path d="M9 11h7M9 14h4"/>',
    rccoin: '<circle cx="12" cy="12" r="9"/><path d="M15 9c-1-1.5-5.5-1.5-5.5 1s5.5 1.5 5.5 4-4.5 2.5-6 1M12 6v12"/>',
    rcban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    rcmoon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    rcmusic: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    rcwalk: '<circle cx="13" cy="4" r="2"/><path d="M12 8l-2 6 3 3 1 5M10 14l-3 7M12 8l4 3 3 0M12 8l-4 2-1 3"/>',
    rcteam: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20v-1a6 6 0 0 1 12 0v1M15 14.5a5 5 0 0 1 7 4.5v1"/>',
    rclock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    rccloud: '<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.300 1.200A3.5 3.5 0 0 1 17.5 18z"/>',
    rcwork: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3 13h18"/>',
    rcdoor: '<path d="M6 21V3h12v18M3 21h18"/><path d="M14.5 12h.01"/>',
    rclight: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 11c.5.5.5 1 .5 2h6c0-1 0-1.5.5-2A6 6 0 0 0 12 3z"/>'
  });
  function row(r) { return '<div class="rc-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="rc-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function rows(a) { return (a || []).map(row).join(''); }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function P(c, d) { return '<path class="' + c + '" d="' + d + '"/>'; }
  function C(c, x, y, r) { return '<circle class="' + c + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
  function R(c, x, y, w, h, r) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/>'; }
  function T(x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '"' + (c ? ' class="' + c + '"' : '') + '>' + esc(t) + '</text>'; }
  function svg(w, h, label, s, cls) { return '<svg class="rc-svg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="group" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function spot(id, n, x, y, on, label, done) {
    return '<g class="rc-sp' + (on ? ' on' : '') + (done ? ' ok' : '') + '" data-go="' + esc(id) + '" role="button" tabindex="0" aria-label="' + esc(label) + (done ? ', done' : '') + '">' + C('hit', x, y, 24.5) + C('d', x, y, 12) + (done ? P('tick', 'M' + (x - 5) + ' ' + y + 'l4 4 7 -8') : T(x, y + 5, n)) + '</g>';
  }
  /* click + keyboard on anything with data-go; keeps the focus on the same control after a redraw */
  function go(host, fn) {
    function hit(e) { var g = e.target.closest ? e.target.closest('[data-go]') : null; return g && host.contains(g) ? g : null; }
    function run(g) { var id = g.getAttribute('data-go'), tag = g.tagName; fn(id); $$('[data-go]', host).some(function (n) { if (n.getAttribute('data-go') === id && n.tagName === tag) { n.focus({ preventScroll: true }); return true; } }); }
    host.addEventListener('click', function (e) { var g = hit(e); if (g) run(g); });
    host.addEventListener('keydown', function (e) { var g = hit(e); if (g && g.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); run(g); } });
  }
  function chips(items, cols, cur, done) {
    return '<div class="rc-chips" style="--n:' + (cols || 3) + '" role="group">' + items.map(function (x, i) {
      return '<button type="button" class="chip-b" data-go="' + esc(x.id) + '" aria-pressed="' + (x.id === cur) + '">' + (done && done[x.id] ? icon('check') : done ? '<span class="rc-num">' + (i + 1) + '</span>' : x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>';
    }).join('') + '</div>';
  }
  function find(a, id) { return a.filter(function (x) { return x.id === id; })[0]; }
  function card(host) { host.classList.add('rc', 'card'); }

  /* ---------- drawings ---------- */
  function face(x, y, r, mood, skin, hair) {   // mood: 0 upset, 1 flat, 2 calm
    var m = mood === 2 ? 'q' + r * 0.4 + ' ' + r * 0.36 + ' ' + r * 0.8 + ' 0' : mood === 1 ? 'h' + r * 0.8 : 'q' + r * 0.4 + ' ' + (-r * 0.34) + ' ' + r * 0.8 + ' 0';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + skin + '" stroke="#5d3f28" stroke-width="1.5"/>' +
      '<path fill="' + hair + '" d="M' + (x - r) + ' ' + (y - r * 0.05) + 'a' + r + ' ' + r + ' 0 0 1 ' + 2 * r + ' 0q-' + r * 0.35 + ' -' + r * 0.55 + ' -' + r + ' -' + r * 0.55 + 't-' + r + ' ' + r * 0.55 + 'z"/>' +
      C('rc-eye', x - r * 0.36, y + r * 0.08, r * 0.1) + C('rc-eye', x + r * 0.36, y + r * 0.08, r * 0.1) +
      (mood === 0 ? P('rc-ln', 'M' + (x - r * 0.55) + ' ' + (y - r * 0.08) + 'l' + r * 0.32 + ' -' + r * 0.14 + 'M' + (x + r * 0.55) + ' ' + (y - r * 0.08) + 'l-' + r * 0.32 + ' -' + r * 0.14) : '') +
      P('rc-ln', 'M' + (x - r * 0.4) + ' ' + (y + r * (mood === 0 ? 0.56 : 0.46)) + m);
  }
  var ART = {
    worry: function (cur, it) {
      var s = P('rc-gown', 'M92 210C92 150 108 126 150 116L166 108H194L210 116C252 126 268 150 268 210Z') + P('rc-skin', 'M166 84V112Q180 126 194 112V84Z') + face(180, 56, 38, 0, '#c98e62', '#2f241d');
      s += P('rc-lung' + (cur === 'lung' ? ' hot' : ''), 'M170 132C150 130 128 150 126 190Q126 202 140 200L166 194Q172 190 172 180Z') + P('rc-lung' + (cur === 'clot' ? ' hot' : ''), 'M192 132C212 130 232 150 234 190Q234 202 220 200L204 196Q190 190 190 176Z');
      s += P('rc-heart' + (cur === 'heart' ? ' hot' : ''), 'M184 160q12 -14 20 0q4 14 -18 30q-18 -14 -14 -28q6 -10 12 -2z');
      s += P('rc-iv', 'M268 190C300 190 306 160 306 96') + R('rc-bag', 292, 40, 28, 54, 6) + R('rc-bagf', 294, 62, 24, 30, 4);
      s += P('rc-shake', 'M84 130q-9 9 0 18t0 18M74 136q-7 8 0 14t0 14M276 126q9 9 0 18') + (cur === 'brain' ? '<ellipse class="rc-glow" cx="180" cy="36" rx="34" ry="20"/>' : '');
      var L = [['lung', 140, 172], ['clot', 222, 172], ['heart', 181, 194], ['sugar', 74, 196], ['brain', 180, 28], ['drug', 306, 78]];
      s += '<rect class="rc-met" x="34" y="176" width="34" height="42" rx="6"/>' + R('rc-scrn', 38, 181, 26, 15, 2) + T(51, 193, '58', 'scr');
      return svg(360, 220, 'A worried patient with six places to check', s + L.map(function (q, i) { return spot(q[0], i + 1, q[1], q[2], q[0] === cur, find(it, q[0]).label); }).join(''));
    },
    after: function (cur, it) {
      var s = '<ellipse class="rc-shad" cx="180" cy="214" rx="140" ry="7"/>';
      s += P('rc-leg' + (cur === 'body' ? ' hot' : ''), 'M118 144L114 208M140 144L148 208') + P('rc-shirt', 'M102 92Q128 78 156 92L150 148H108Z') + P('rc-arm', 'M106 96L84 140M152 96L186 134') + P('rc-cane', 'M76 138q8 -8 10 2L82 210') + face(130, 54, 27, 1, '#e3b68f', '#8a8f96');
      s += '<g transform="translate(0 7)">' + P('rc-fog' + (cur === 'think' ? ' hot' : ''), 'M64 36a13 13 0 0 1 6 -25a18 18 0 0 1 32 -2a12 12 0 0 1 4 24z') + P('rc-q', 'M80 18q0 -6 6 -6t6 6q0 4 -6 6v3M86 30v1') + '</g>';
      s += P('rc-mood' + (cur === 'mood' ? ' hot' : ''), 'M129 106q9 -11 16 0q3 11 -15 23q-15 -12 -12 -22q5 -9 11 -1z') + P('rc-crack', 'M131 106l-4 7 6 4 -4 8');
      s += P('rc-leg fam', 'M242 146L238 208M264 146L268 208') + P('rc-shirt fam', 'M226 94Q252 80 280 94L274 150H232Z') + P('rc-arm fam', 'M230 98L190 134M276 98L290 142') + face(253, 56, 25, 1, '#a9714b', '#2f241d') + (cur === 'family' ? '<circle class="rc-glow" cx="253" cy="100" r="52"/>' : '');
      s += P('rc-bags', 'M247 63l-4 3M259 63l4 3');
      var L = [['body', 131, 180], ['think', 48, 31], ['mood', 172, 90], ['family', 308, 92]];
      return svg(360, 222, 'A patient after the ICU, with a family member', s + L.map(function (q, i) { return spot(q[0], i + 1, q[1], q[2], q[0] === cur, find(it, q[0]).label); }).join(''));
    },
    clusters: function (cur, it) {
      var s = P('rc-shirt', 'M124 214Q128 158 164 150H196Q232 158 236 214Z') + P('rc-skin', 'M168 128V152Q180 162 192 152V128Z') + face(180, 104, 32, 1, '#b77f56', '#2f241d');
      var B = [['back', 6, 6, 'M36 40a22 22 0 1 1 8 15M36 40l-6 -9M36 40l9 -5M58 30v12l8 6'], ['away', 240, 6, 'M286 60V22h26v38M280 60h38M306 42v.1M276 42h-22m7 -7l-7 7 7 7'], ['dark', 6, 126, 'M44 172a11 11 0 0 1 0 -21a16 16 0 0 1 30 -3a12 12 0 0 1 2 24zM50 180l-3 7M62 180l-3 7M74 180l-3 7'], ['guard', 240, 126, 'M280 176h36q-6 -6 -6 -20a12 12 0 0 0 -24 0q0 14 -6 20zM294 182q4 4 8 0M272 150q-4 7 0 14M324 150q4 7 0 14']];
      B.forEach(function (b, i) {
        var on = b[0] === cur, x = b[1], y = b[2];
        s += P('rc-link', 'M' + (x < 100 ? 118 : 242) + ' ' + (y < 60 ? 66 : 140) + 'L' + (x < 100 ? 146 : 214) + ' ' + (y < 60 ? 88 : 124));
        s += '<g class="rc-box' + (on ? ' on' : '') + '" data-go="' + b[0] + '" role="button" tabindex="0" aria-label="' + esc(find(it, b[0]).label) + '">' + R('bx', x, y, 114, 88, 12) + P('bi', b[3]) + T(x + 57, y + 80, find(it, b[0]).label, 'bt') + '</g>';
      });
      return svg(360, 220, 'Four groups of signs around one person', s);
    },
    road: function (cur, it, done, first) {
      var y = [44, 134, 224], s = '', X = [112, 192, 272, 266, 184, 102, 104, 182, 258];
      s += P('rc-road', 'M40 44H296A45 45 0 0 1 296 134H64A45 45 0 0 0 64 224H318') + P('rc-dash', 'M40 44H296A45 45 0 0 1 296 134H64A45 45 0 0 0 64 224H300');
      s += R('rc-pad', 12, 22, 34, 44, 5) + R('rc-clip', 22, 17, 14, 9, 3) + P('rc-ln', 'M19 36h20M19 45h20M19 54h13') + T(29, 82, 'Order', 'lb');
      s += face(334, 222, 22, first < 0 ? 2 : 1, '#c98e62', '#2f241d') + (first < 0 ? '' : '<ellipse cx="334" cy="233" rx="6" ry="4" fill="#5b1f1f"/>') + T(334, 262, 'Mouth', 'lb');
      it.forEach(function (q, i) {
        var ln = Math.floor(i / 3), yy = y[ln], x = X[i], ok = done[q.id];
        if (!ok) s += R('rc-bar', x - 15, yy - 15, 30, 30, 4) + P('rc-str', 'M' + (x - 14) + ' ' + (yy + 6) + 'L' + (x - 4) + ' ' + (yy - 14) + 'M' + (x - 4) + ' ' + (yy + 14) + 'L' + (x + 10) + ' ' + (yy - 14) + 'M' + (x + 7) + ' ' + (yy + 14) + 'L' + (x + 14) + ' ' + yy);
        s += spot(q.id, i + 1, x, yy, q.id === cur, q.label, ok) + T(x, yy + 36, q.label, 'lb' + (q.id === cur ? ' hot' : ''));
      });
      var px, py; if (first < 0) { px = 300; py = 224; } else { px = X[first] + (Math.floor(first / 3) === 1 ? 34 : -34); py = y[Math.floor(first / 3)]; }
      s += '<g class="rc-pill" transform="translate(' + px + ' ' + py + ') rotate(-25)">' + R('pa', -14, -7, 28, 14, 7) + P('pb', 'M0 -7H-7a7 7 0 0 0 0 14H0Z') + '</g>';
      return svg(364, 272, 'Road from the order to the mouth with nine blocks', s);
    },
    room: function (cur, it, done) {
      var n = it.filter(function (q) { return done[q.id]; }).length, s = R(done.dark ? 'rm-w lit' : 'rm-w', 0, 0, 360, 214, 12) + R(done.dark ? 'rm-f lit' : 'rm-f', 0, 178, 360, 36, 0);
      s += R('rm-win', 18, 18, 56, 54, 4) + P('rm-moon', 'M54 34a12 12 0 1 0 6 18a10 10 0 0 1 -6 -18z') + (done.dark ? P('rm-ray', 'M118 24l-26 62h64z') + P('rm-lamp', 'M106 24h24l8 16h-40zM118 4v20') : P('rm-lamp off', 'M106 24h24l8 16h-40zM118 4v20'));
      s += R('rm-mon', 196, 14, 66, 44, 5) + P('rm-tr' + (done.alarm ? ' ok' : ''), done.alarm ? 'M202 38h16l4 -10 5 18 4 -8h24' : 'M202 38h8l4 -18 6 30 6 -30 6 30 5 -12h18') + (done.alarm ? '' : P('rm-noise', 'M188 24q-8 12 0 24M180 18q-12 18 0 36M270 24q8 12 0 24M278 18q12 18 0 36'));
      s += R('rm-door', 304, 60, 46, 118, 3) + (done.behind ? '' : P('rm-shape', 'M314 178V128q0 -16 13 -16t13 16V178z') + C('rm-shape', 327, 98, 11));
      s += R('rm-leg', 52, 158, 7, 28) + R('rm-leg', 276, 158, 7, 28) + R('rm-mat', 40, 144, 250, 18, 7) + P('rm-pil', 'M46 144q-4 -30 22 -34q22 0 26 16l2 18z') + face(92, 116, 21, n > 4 ? 2 : n > 2 ? 1 : 0, '#c98e62', '#2f241d') + P('rm-bl', 'M104 146q6 -24 34 -26l134 12q10 2 10 14z');
      s += done.mask ? P('rm-can', 'M80 126q12 7 26 0') : P('rm-mask', 'M80 118h24l-3 18q-9 6 -18 0zM80 121l-9 -7M104 121l9 -7M101 134q20 6 26 -14');
      s += P('rm-arm', 'M140 130q22 6 46 14') + C('rm-hand', 188, 144, 6) + (done.tie ? '' : P('rm-tie', 'M180 136v16M182 152l-6 14M187 150l3 16'));
      if (done.touch) s += P('rm-sl', 'M262 104L236 112') + P('rm-palm', 'M236 118v-16q3 -4 5 0v-4q3 -4 5 0v3q4 -3 5 1v9q-1 9 -8 9q-5 0 -7 -2z'); else s += P('rm-sl', 'M232 84L172 112') + P('rm-palm', 'M176 106q-14 0 -18 9q4 9 16 4l6 -6z');
      var L = [['alarm', 229, 72], ['dark', 46, 92], ['mask', 62, 132], ['tie', 206, 172], ['touch', 196, 94], ['behind', 327, 142]];
      return svg(360, 214, 'Hospital room at night with six triggers', s + L.map(function (q, i) { return spot(q[0], i + 1, q[1], q[2], q[0] === cur, find(it, q[0]).label, done[q[0]]); }).join(''));
    }
  };

  /* ---------- pick ---------- */
  function Pick(host, data) {
    var D = data.rcpick, cur = D.start || D.items[0].id; card(host);
    function draw() {
      var x = find(D.items, cur);
      host.innerHTML = (D.art ? ART[D.art](cur, D.items) : '') + (D.art === 'clusters' ? '' : chips(D.items, D.cols, cur)) + '<div class="rc-out" aria-live="polite" style="' + sevVars(x.sev) + '"><h3>' + esc(x.head || x.label) + '</h3>' + rows(x.rows) + '</div>' + fine(D.note);
    }
    go(host, function (id) { cur = id; draw(); }); draw();
  }

  /* ---------- fix each one ---------- */
  function Fix(host, data) {
    var D = data.rcfix, cur = D.start || D.items[0].id, done = {}; card(host);
    function draw() {
      var x = find(D.items, cur), first = -1, n = 0;
      D.items.forEach(function (q, i) { if (done[q.id]) n++; else if (first < 0) first = i; });
      host.innerHTML = '<div class="rc-top"><b>' + n + ' of ' + D.items.length + ' ' + esc(D.count) + '</b>' + (n ? '<button type="button" class="btn btn-ghost btn-sm" data-go="_r">' + icon('refresh') + 'Start over</button>' : '') + '</div>' +
        ART[D.art](cur, D.items, done, first) + (D.art === 'road' ? '' : chips(D.items, 3, cur, done)) +
        '<div class="rc-out" aria-live="polite" style="' + sevVars(done[cur] ? 'normal' : 'severe') + '"><h3>' + esc(x.label) + '</h3>' + (done[cur] ? row(['check', '', x.done, 'do']) : rows(x.rows) + '<button type="button" class="btn rc-fixb" data-go="_f">' + icon('check') + esc(x.btn) + '</button>') + '</div>' +
        (n === D.items.length ? '<div class="rc-end">' + icon('star') + '<p>' + D.end + '</p></div>' : '') + fine(D.note);
    }
    go(host, function (id) { if (id === '_r') { done = {}; cur = D.items[0].id; } else if (id === '_f') done[cur] = 1; else cur = id; draw(); }); draw();
  }

  /* ---------- conversation ---------- */
  function Talk(host, data) {
    var D = data.rctalk, sc = 0, i, tr, order, tried, ok, miss; card(host);
    function open() { order = shuffle(D.scenes[sc].turns[i].opts.map(function (_, n) { return n; })); tried = {}; ok = false; }
    function reset() { i = 0; miss = 0; tr = D.scenes[sc].trust; open(); }
    function draw(last) {
      var Q = D.scenes[sc], end = i >= Q.turns.length, t = Q.turns[i], md = tr >= 70 ? 2 : tr >= 40 ? 1 : 0;
      host.innerHTML = (D.scenes.length > 1 ? '<div class="rc-chips" style="--n:' + D.scenes.length + '" role="group">' + D.scenes.map(function (q, n) { return '<button type="button" class="chip-b" data-go="s' + n + '" aria-pressed="' + (n === sc) + '">' + esc(q.tab) + '</button>'; }).join('') + '</div>' : '') +
        '<p class="rc-who"><b>' + esc(Q.who) + '</b> ' + Q.look + '</p>' +
        '<div class="rc-meter"><span>' + esc(D.meter) + '</span><i><u style="width:' + tr + '%;background:' + ['#e8590c', '#d9a400', '#2f9e44'][md] + '"></u></i><b>' + (end ? 'Done' : (i + 1) + ' of ' + Q.turns.length) + '</b></div>' +
        (end ? '<div class="rc-end">' + icon('star') + '<p>' + Q.end + (miss ? ' <b>Retries: ' + miss + '.</b>' : ' <b>No retries.</b>') + '</p></div><button type="button" class="btn btn-ghost" data-go="_r">' + icon('refresh') + 'Again</button>' :
          '<div class="rc-bub"><svg viewBox="0 0 60 60" aria-hidden="true">' + face(30, 31, 26, md, Q.skin || '#c98e62', Q.hair || '#2f241d') + '</svg><p>' + (t.cue ? '<i>' + esc(t.cue) + '</i> ' : '') + (t.say ? '“' + esc(t.say) + '”' : '') + '</p></div>' +
          '<div class="rc-opts">' + order.map(function (n) { var o = t.opts[n]; return '<button type="button" class="rc-o' + (tried[n] ? (o.ok ? ' yes' : ' no') : '') + '" data-go="o' + n + '"' + (ok || tried[n] ? ' disabled' : '') + '>' + (tried[n] ? icon(o.ok ? 'check' : 'x') : '') + '<span>' + esc(o.t) + '</span></button>'; }).join('') + '</div>' +
          '<div aria-live="polite">' + (last != null ? '<p class="rc-fb ' + (ok ? 'yes' : 'no') + '">' + (ok && t.opts[last].tag ? '<b>' + esc(t.opts[last].tag) + '.</b> ' : ok ? '' : '<b>Try again.</b> ') + t.opts[last].why + '</p>' : '') + '</div>' +
          (ok ? '<button type="button" class="btn" data-go="_n">' + (i === Q.turns.length - 1 ? 'How it ends' : 'Next') + icon('right') + '</button>' : '')) + fine(D.note);
    }
    go(host, function (id) {
      if (id === '_r') { reset(); draw(); } else if (id === '_n') { i++; if (i < D.scenes[sc].turns.length) open(); draw(); } else if (id[0] === 's') { sc = +id.slice(1); reset(); draw(); } else {
        var n = +id.slice(1), o = D.scenes[sc].turns[i].opts[n]; if (ok || tried[n]) return; tried[n] = 1;
        if (o.ok) { ok = true; tr = Math.min(100, tr + Math.round((100 - D.scenes[sc].trust) / D.scenes[sc].turns.length) + 4); } else { miss++; tr = Math.max(5, tr - 8); }
        draw(n); var b = $('[data-go="_n"]', host); if (b) b.focus({ preventScroll: true });
      }
    });
    reset(); draw();
  }

  /* ---------- match ---------- */
  function Match(host, data) {
    var D = data.rcmatch, L, Rr, sel, done, msg, bad; card(host);
    function reset() { var ix = D.pairs.map(function (_, i) { return i; }); L = shuffle(ix); Rr = shuffle(ix); sel = null; done = {}; msg = ''; bad = 0; }
    function draw() {
      var n = Object.keys(done).length;
      function b(k, i) { return '<button type="button" class="rc-m' + (done[i] ? ' yes' : '') + '" data-go="' + k + i + '" aria-pressed="' + (k === 'l' && sel === i) + '"' + (done[i] ? ' disabled' : '') + '>' + (done[i] ? icon('check') : '') + '<span>' + esc(D.pairs[i][k === 'l' ? 0 : 1]) + '</span></button>'; }
      host.innerHTML = '<div class="rc-top"><b>' + n + ' of ' + D.pairs.length + ' matched</b>' + (n || bad ? '<button type="button" class="btn btn-ghost btn-sm" data-go="_r">' + icon('refresh') + 'Start over</button>' : '') + '</div>' +
        '<div class="rc-mg"><div><h3>' + esc(D.left) + '</h3>' + L.map(function (i) { return b('l', i); }).join('') + '</div><div><h3>' + esc(D.right) + '</h3>' + Rr.map(function (i) { return b('r', i); }).join('') + '</div></div>' +
        '<div aria-live="polite">' + (n === D.pairs.length ? '<div class="rc-end">' + icon('star') + '<p>' + D.end + '</p></div>' : '<p class="rc-fb ' + (msg ? msg[0] : '') + '">' + (msg ? msg[1] : sel == null ? 'Tap a problem on the left, then its fix.' : 'Now tap the best fix on the right.') + '</p>') + '</div>';
    }
    go(host, function (id) {
      if (id === '_r') reset(); else { var i = +id.slice(1); if (id[0] === 'l') { sel = i; msg = ''; } else if (sel == null) msg = ['no', 'Pick a problem on the left first.']; else if (sel === i) { done[i] = 1; sel = null; msg = ['yes', D.pairs[i][2]]; } else { bad++; msg = ['no', '<b>Not the best fit.</b> That fixes a different block.']; } }
      draw();
    }); reset(); draw();
  }

  /* ---------- capacity ---------- */
  function Cap(host, data) {
    var D = data.rccap, i = 0, res = null, tries = 0; card(host);
    function draw() {
      var end = i >= D.cases.length, c = D.cases[i], right = res != null && res === c.a;
      host.innerHTML = end ? '<div class="rc-end">' + icon('star') + '<p>' + D.end + '</p></div><button type="button" class="btn btn-ghost" data-go="_r">' + icon('refresh') + 'Again</button>' + fine(D.note) :
        '<div class="rc-top"><b>Patient ' + (i + 1) + ' of ' + D.cases.length + '</b></div><p class="rc-who">' + c.who + '</p><p class="rc-ask">Which part is missing? Tap it.</p>' +
        '<div class="rc-cap">' + D.parts.map(function (p, n) { return '<button type="button" class="' + (right ? (c.a === n ? 'no' : 'yes') : res === n ? 'try' : '') + '" data-go="p' + n + '"' + (right ? ' disabled' : '') + '><small>' + esc(p.label) + '</small><em>' + esc(p.ask) + '</em><span>“' + esc(c.said[n]) + '”</span></button>'; }).join('') + '</div>' +
        (right ? '' : '<button type="button" class="btn btn-ghost rc-all" data-go="p-1">' + icon('check') + 'All four are there</button>') +
        '<div aria-live="polite">' + (res == null ? '' : '<p class="rc-fb ' + (right ? 'yes' : 'no') + '">' + (right ? c.why : '<b>Look again.</b> Read each answer. Does it fit the question?') + '</p>') + '</div>' + (right ? '<button type="button" class="btn" data-go="_n">' + (i === D.cases.length - 1 ? 'Finish' : 'Next patient') + icon('right') + '</button>' : '') + fine(D.note);
    }
    go(host, function (id) { if (id === '_r') { i = 0; res = null; } else if (id === '_n') { i++; res = null; } else { res = +id.slice(1); tries++; } draw(); var b = $('[data-go="_n"]', host); if (b && id[0] === 'p') b.focus({ preventScroll: true }); }); draw();
  }

  /* ---------- three look-alikes ---------- */
  function clue(v) {   // v = chosen column (0,1,2) per question, null = not answered -> {n:[counts], best: 0|1|2|-1 (tie or empty)}
    var n = [0, 0, 0], best = -1; v.forEach(function (x) { if (x != null) n[x]++; });
    var m = Math.max.apply(null, n); if (m && n.filter(function (x) { return x === m; }).length === 1) best = n.indexOf(m);
    return { n: n, best: best };
  }
  function Clue(host, data) {
    var D = data.rcclue, v = D.cases[0].v.slice(), cs = 0; card(host);
    function draw() {
      var r = clue(v), mix = (r.best !== 1 && r.n[1] > 0) || (r.best !== 2 && r.n[2] > 0), warn = '<p>' + D.mix + '</p>';   // one sedation clue is enough to put breathing first
      host.innerHTML = '<div class="rc-chips" style="--n:3" role="group">' + D.cases.map(function (c, i) { return '<button type="button" class="chip-b" data-go="c' + i + '" aria-pressed="' + (i === cs) + '">' + esc(c.label) + '</button>'; }).join('') + '</div>' +
        '<div class="rc-ct">' + D.qs.map(function (q, i) { return '<p class="rc-ql">' + esc(q.label) + '</p><div class="rc-seg" role="group" aria-label="' + esc(q.label) + '">' + q.opts.map(function (o, k) { return '<button type="button" class="k' + k + '" data-go="q' + i + k + '" aria-pressed="' + (v[i] === k) + '">' + esc(o) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>' +
        '<div class="rc-bars">' + D.names.map(function (n, k) { return '<div class="k' + k + (r.best === k ? ' on' : '') + '"><span>' + esc(n) + '</span><i>' + D.qs.map(function (_, j) { return '<u class="' + (j < r.n[k] ? 'f' : '') + '"></u>'; }).join('') + '</i></div>'; }).join('') + '</div>' +
        '<div class="rc-out" aria-live="polite" style="' + sevVars(r.best === 0 && !mix ? 'info' : 'severe') + '">' + (mix && (r.best === 0 || r.best === 1) ? warn : '') + (r.best >= 0 ? '<p>' + D.text[r.best] + '</p>' : '') + ((mix && r.best === 2) || r.best < 0 ? warn : '') + '</div>' + fine(D.note);
    }
    go(host, function (id) { if (id[0] === 'c') { cs = +id.slice(1); v = D.cases[cs].v.slice(); } else { v[+id[1]] = +id[2]; cs = -1; } draw(); }); draw();
  }

  /* ---------- breathing coach ---------- */
  function Breath(host, data) {
    var D = data.rcbreath, open = false, tm = null, t = 0, tot = (D.inS + D.outS), max = tot * D.rounds; card(host);
    host.innerHTML = '<div class="rc-gate"><p class="rc-ask">Check first</p><ul>' + D.gate.map(function (g) { return '<li>' + icon('check') + esc(g) + '</li>'; }).join('') + '</ul><button type="button" class="btn rc-g">' + icon('steth') + 'All checked and OK</button></div>' +
      '<div class="rc-br" hidden><div class="rc-circ"><i></i><b>Ready</b></div><div><p class="rc-say"></p><p class="rc-rd" aria-live="polite"></p><button type="button" class="btn rc-s"></button></div></div>' + fine(D.note);
    var circ = $('.rc-circ i', host), word = $('.rc-circ b', host), rd = $('.rc-rd', host), btn = $('.rc-s', host);
    $('.rc-say', host).innerHTML = D.say;
    function idle(txt, r) { clearInterval(tm); tm = null; word.textContent = txt; rd.innerHTML = r; btn.innerHTML = icon('play') + (txt === 'Ready' ? 'Start' : 'Again'); circ.style.transitionDuration = '.5s'; circ.style.transform = 'scale(.55)'; }
    function tick() {
      if (t >= max) { idle('Done', D.end); return; }
      var p = t % tot, inn = p < D.inS;
      if (p === 0 || p === D.inS) { circ.style.transitionDuration = (U.reduced() ? 0 : inn ? D.inS : D.outS) + 's'; circ.style.transform = inn ? 'scale(1)' : 'scale(.55)'; }
      word.innerHTML = (inn ? 'In ' + (p + 1) : 'Out ' + (p - D.inS + 1));
      if (p === 0) rd.textContent = 'Breath ' + (t / tot + 1) + ' of ' + D.rounds; t++;
    }
    $('.rc-g', host).addEventListener('click', function () { $('.rc-gate', host).hidden = true; $('.rc-br', host).hidden = false; btn.focus({ preventScroll: true }); });
    btn.addEventListener('click', function () { if (tm) { idle('Ready', ''); return; } t = 0; btn.innerHTML = icon('x') + 'Stop'; tick(); tm = setInterval(tick, 1000); });
    idle('Ready', '');
  }

  /* ---------- two questions ---------- */
  function Phq(host, data) {
    var D = data.rcphq, v = [null, null]; card(host);
    function draw() {
      var full = v[0] != null && v[1] != null, s = (v[0] || 0) + (v[1] || 0), pos = full && s >= D.cut;
      host.innerHTML = '<p class="rc-ask">' + esc(D.title) + '</p>' + D.qs.map(function (q, i) { return '<p class="rc-ql">' + (i + 1) + '. ' + esc(q) + '</p><div class="rc-seg four" role="group" aria-label="' + esc(q) + '">' + D.opts.map(function (o, k) { return '<button type="button" data-go="q' + i + k + '" aria-pressed="' + (v[i] === k) + '"><b>' + k + '</b>' + esc(o) + '</button>'; }).join('') + '</div>'; }).join('') +
        '<div class="rc-out rc-sc" aria-live="polite" style="' + sevVars(!full ? 'info' : pos ? 'severe' : 'normal') + '"><b class="rc-big">' + (full ? s : '–') + '<small>/6</small></b><p>' + (!full ? 'Tap one answer in each row.' : pos ? D.high : D.low) + '</p></div>' + fine(D.note);
    }
    go(host, function (id) { v[+id[1]] = +id[2]; draw(); }); draw();
  }

  /* ---------- time slider ---------- */
  var FIG = [
    R('fb', 6, 58, 88, 10, 4) + P('fl', 'M12 68v14M88 68v14') + P('fp', 'M8 58q2 -12 16 -12v12z') + C('fh', 26, 46, 9) + P('fg', 'M36 57q4 -12 18 -11l36 4v8z') + P('ft', 'M32 48q12 -14 10 -34'),
    R('fb', 6, 60, 88, 10, 4) + P('fl', 'M12 70v14M88 70v14') + C('fh', 48, 20, 10) + P('fa', 'M48 32v24h22v22M48 38l14 10'),
    C('fh', 46, 16, 10) + P('fa', 'M46 28v28l-6 28M46 56l8 28M46 34l22 12') + P('fw', 'M68 44v40M68 46h14v38M68 64h14'),
    C('fh', 50, 14, 10) + P('fa', 'M50 26v28l-14 30M50 54l12 14 -2 18M50 32l16 12 8 -6M50 32l-14 14')
  ];
  function Time(host, data) {
    var D = data.rctime, i = D.start || 0, n = D.stops.length; card(host);
    host.innerHTML = '<div class="rc-tb"></div><div class="rc-rng"><button type="button" class="rc-pm" aria-label="Earlier">−</button><input type="range" class="rng-neu" min="0" max="' + (n - 1) + '" step="1" aria-label="Time"><button type="button" class="rc-pm" aria-label="Later">+</button></div><div class="rc-ends" aria-hidden="true">' + D.stops.map(function (s) { return '<span>' + esc(s.label) + '</span>'; }).join('') + '</div><div class="rc-td" aria-live="polite"></div>' + fine(D.note);
    var inp = $('input', host), pm = $$('.rc-pm', host);
    function draw() {
      var s = D.stops[i]; inp.value = i; inp.setAttribute('aria-valuetext', s.label); pm[0].disabled = i === 0; pm[1].disabled = i === n - 1;
      $$('.rc-ends span', host).forEach(function (e, k) { e.className = k === i ? 'on' : ''; });
      $('.rc-tb', host).innerHTML = (s.fig != null ? '<svg class="rc-fig" viewBox="0 0 100 90" aria-hidden="true">' + FIG[s.fig] + '</svg>' : '') + (D.bars ? '<div class="rc-bb">' + D.bars.map(function (b, k) { var v = s.v && s.v[k]; return '<div><span>' + esc(b.label) + '</span><i>' + (v ? '<u style="width:' + v[1] + '%;opacity:.4;background:' + b.color + '"></u><u style="width:' + v[0] + '%;background:' + b.color + '"></u>' : '') + '</i><b>' + (v ? (v[0] === v[1] ? v[0] : v[0] + '–' + v[1]) + '%' : s.none || '') + '</b></div>'; }).join('') + '</div>' : '');
      $('.rc-td', host).innerHTML = '<div class="rc-out" style="' + sevVars(s.sev) + '"><h3>' + esc(s.head) + '</h3>' + rows(s.rows) + '</div>';
    }
    inp.addEventListener('input', function () { i = +inp.value; draw(); });
    pm[0].addEventListener('click', function () { if (i > 0) { i--; draw(); } }); pm[1].addEventListener('click', function () { if (i < n - 1) { i++; draw(); } });
    draw();
  }

  /* ---------- A-F day builder ---------- */
  function scene(o) {
    var up = o.e, lite = o.c || o.e, s = R('bd-w' + (o.s ? ' cal' : ''), 0, 0, 360, 170, 12) + R('bd-f', 0, 146, 360, 24), n = Object.keys(o).filter(function (k) { return o[k]; }).length;
    s += R('bd-win', 16, 16, 52, 46, 4) + (o.s ? P('rm-moon', 'M48 26a11 11 0 1 0 6 17a9 9 0 0 1 -6 -17z') : C('bd-sun', 42, 39, 11));
    if (o.d) s += C('bd-clk', 96, 34, 14) + P('rc-ln', 'M96 26v8l6 4') + R('bd-cal', 116, 20, 28, 28, 3) + T(130, 41, 'Tue', 'cal');
    s += P('bd-pole', 'M306 146V18h-18M306 18h16') + R('rc-bag', 312, 20, 20, 34, 4) + R('rc-bagf', 314, lite ? 44 : 26, 16, lite ? 8 : 26, 3) + (lite ? T(331, 68, 'light', 'cal') : T(331, 68, 'deep', 'cal'));
    s += R('rm-leg', 84, 130, 7, 24) + R('rm-leg', 270, 130, 7, 24) + R('rm-mat', 74, 120, 214, 15, 6);
    if (up) {
      s += P('rc-gown', 'M150 120Q146 86 166 82Q186 82 188 120Z') + P('bd-lg', 'M180 116H214V148') + P('bd-ar', 'M172 92q16 12 30 14') + face(167, 60, 19, n > 5 ? 2 : 1, '#e3b68f', '#8a8f96');
    } else s += P('rm-pil', 'M78 120q-4 -26 20 -30q20 0 26 14l2 16z') + face(120, 98, 19, o.a ? 1 : 0, '#e3b68f', '#8a8f96') + P('rm-bl', 'M130 122q6 -22 32 -24l108 10q10 2 10 14z');
    var fx = up ? 167 : 120, fy = up ? 60 : 98;
    if (!o.c && !up) s += P('bd-lid', 'M' + (fx - 11) + ' ' + (fy + 1) + 'h8M' + (fx + 3) + ' ' + (fy + 1) + 'h8');
    if (o.d) s += '<g class="bd-gl">' + C('', fx - 7, fy + 2, 5.5) + C('', fx + 7, fy + 2, 5.5) + P('', 'M' + (fx - 1.5) + ' ' + (fy + 2) + 'h3') + '</g>';
    s += o.b ? P('bd-nc', 'M' + (fx - 9) + ' ' + (fy + 9) + 'q9 5 18 0q14 6 18 34') : P('bd-ett', 'M' + (fx + 1) + ' ' + (fy + 11) + (up ? 'q30 2 40 -24t28 -22' : 'q24 -8 44 -44t74 -34')) + (function () { return R('bd-vent', 236, 12, 34, 30, 4) + P('bd-vt', 'M241 30h6l4 -10h6l4 10h5'); })();
    if (o.f) s += P('rc-shirt fam', 'M226 146V112q2 -14 17 -14t17 14v34z') + face(243, 82, 17, 2, '#a9714b', '#2f241d') + P('rc-arm fam', up ? 'M232 112L206 108' : 'M232 112L200 112');
    if (o.y) s += R('bd-dia', 18, 104, 40, 30, 3) + P('bd-dl', 'M38 104v30M23 112h10M23 119h10M43 112h10M43 119h10') + T(38, 100, 'diary', 'cal');
    return svg(360, 170, 'ICU bed, ' + n + ' of 8 habits added', s, 'nt');
  }
  function Build(host, data) {
    var D = data.rcbuild, on = {}, cur = null; card(host);
    function draw() {
      var n = D.items.filter(function (x) { return on[x.id]; }).length, x = cur && find(D.items, cur), sev = n === 8 ? 'normal' : n > 4 ? 'mild' : 'severe';
      host.innerHTML = '<div class="rc-top"><b>' + n + ' of 8 in today’s plan</b><button type="button" class="btn btn-ghost btn-sm" data-go="' + (n === 8 ? '_r' : '_all') + '">' + icon(n === 8 ? 'refresh' : 'check') + (n === 8 ? 'Start over' : 'Add all') + '</button></div>' + scene(on) +
        '<div class="rc-chips" style="--n:4" role="group">' + D.items.map(function (q) { return '<button type="button" class="chip-b rc-ab" data-go="' + q.id + '" aria-pressed="' + !!on[q.id] + '"><b>' + (on[q.id] ? '✓' : esc(q.k)) + '</b><span>' + esc(q.label) + '</span></button>'; }).join('') + '</div>' +
        '<div class="rc-out" aria-live="polite" style="' + sevVars(sev) + '"><p>' + (n === 8 && !x ? D.end : x ? '<b>' + esc(x.k + ' · ' + x.label) + ':</b> ' + x.text : D.start) + '</p></div>' + (n === 8 && x ? '<div class="rc-end">' + icon('star') + '<p>' + D.end + '</p></div>' : '') + fine(D.note);
    }
    go(host, function (id) { if (id === '_r') { on = {}; cur = null; } else if (id === '_all') { D.items.forEach(function (x) { on[x.id] = 1; }); cur = null; } else if (on[id] && cur === id) { delete on[id]; } else { on[id] = 1; cur = id; } draw(); }); draw();
  }

  /* ---------- two columns ---------- */
  function Vs(host, data) {
    var D = data.rcvs; card(host);
    host.innerHTML = '<table class="rc-vs"><thead><tr><td></td><th scope="col">' + esc(D.heads[0]) + '</th><th scope="col">' + esc(D.heads[1]) + '</th></tr></thead><tbody>' + D.rows.map(function (r) { return '<tr><th scope="row">' + icon(r[0]) + '<span>' + esc(r[1]) + '</span></th><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</tbody></table>' + fine(D.note);
  }

  /* ---------- two tools behind tabs ---------- */
  function Tabs(host, data) {
    var D = data.rctabs; host.classList.add('rc-tabs');
    host.innerHTML = '<div class="rc-tl" role="group">' + D.map(function (t, i) { return '<button type="button" aria-pressed="' + !i + '">' + icon(t.icon) + '<span>' + esc(t.label) + '</span></button>'; }).join('') + '</div>' + D.map(function (_, i) { return '<div class="rc-pane"' + (i ? ' hidden' : '') + '></div>'; }).join('');
    var b = $$('.rc-tl button', host), p = $$('.rc-pane', host);
    D.forEach(function (t, i) { var d = Object.assign({}, data); if (t.key) d[t.comp] = data[t.key]; S.components[t.comp](p[i], d); b[i].addEventListener('click', function () { b.forEach(function (x, k) { x.setAttribute('aria-pressed', k === i); p[k].hidden = k !== i; }); }); });
  }

  function foldRefs() {
    var l = $('.refs ul'); if (!l) return; var d = document.createElement('details'), s = document.createElement('summary'); d.className = 'rc-refs';
    s.textContent = 'Show the ' + l.children.length + ' sources'; l.parentNode.insertBefore(d, l); d.appendChild(s); d.appendChild(l);
  }
  [['rcpick', Pick], ['rcfix', Fix], ['rctalk', Talk], ['rcmatch', Match], ['rccap', Cap], ['rcclue', Clue], ['rcbreath', Breath], ['rcphq', Phq], ['rctime', Time], ['rcbuild', Build], ['rcvs', Vs], ['rctabs', Tabs]].forEach(function (c) { S.register(c[0], c[1], c[0]); });
  window.RecoverUI = { clue: clue, foldRefs: foldRefs };
})();
