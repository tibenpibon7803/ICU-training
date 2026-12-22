/*!
 * ProneUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/proning.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in prone.css (after ngt.css, foley.css). All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   pnlung   { views:[{id:'supine'|'prone', label, sev, text (html)}], blood:{label, text (html)}, crit:[{big, text}], note (html) }   chest slice, air sacs open or shut
 *   pnteam   { people:[{id:'air'|'l1'|'l2'|'r1'|'r2'|'six', label, text (html)}], start, note (html) }
 *   pnready  { title, items:[{icon, label, why (html)}], done (html), note (html) }     tap = done; shows why it matters
 *   pnturn   { title, prompt, items:[{t, d, no (html)}] x6 in the right order, done (html) }   order game; the picture follows each right step
 *   pnswim   { text:{ok, side, high, low, elbow, swap} (html), note (html) }     head side, raised arm, shoulder and elbow angle
 *   pnpads   { spots:[{id, x, y, label, text (html)}], done (html) }   front of the body, 200 x 372
 *   pnarrest { views:[{id:'in'|'out', label}], out (html), ask (html), hands:[{id, x, y, ok?, text (html)}], pads:[{id:'sides'|'diag', label, text (html)}], done (html), note (html) }
 *
 * PUBLIC: window.ProneUI = { swim(face, arm, shoulder, elbow) -> 'ok'|'side'|'high'|'low'|'elbow' }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('ProneUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    pnprone: '<path d="M2 18h20M4 14c3-3 10-3 14-1"/><circle cx="19.500" cy="11.500" r="2.500"/><path d="M4 14l-2 1"/>',
    pntube: '<path d="M4 6c7 0 9 3 9 9v6"/><path d="M4 3v6M9 21h8"/>',
    pnpad: '<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M8 12h8"/>',
    pnlead: '<circle cx="7" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><circle cx="12" cy="17" r="3"/><path d="M8.500 9.500l2 5M15.500 9.500l-2 5"/>',
    pnlid: '<path d="M3 10c4 6 14 6 18 0M6 14l-2 3M12 15v3M18 14l2 3"/>',
    pnlip: '<path d="M3 11c3-4 6-4 9-2 3-2 6-2 9 2-4 7-14 7-18 0z"/><path d="M10 13v4a2 2 0 0 0 4 0v-4"/>',
    pnfeed: '<path d="M7 3h10v9a5 5 0 0 1-10 0zM12 17v4"/><path d="M4 4l16 16"/>',
    pnsleep: '<path d="M4 6h7l-7 8h7M14 12h6l-6 7h6"/>',
    pnarm: '<path d="M4 20V9a3 3 0 0 1 3-3h5M12 6l7-3v5l-7 1"/><circle cx="7" cy="6" r="1"/>',
    pnswap: '<path d="M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',
    pnhands: '<path d="M5 9l7 5 7-5M12 14v7M8 21h8"/><path d="M12 3v5M9.500 6L12 8.500 14.500 6"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function byId(a, id) { return a.filter(function (x) { return x.id === id; })[0]; }
  function svg(vb, label, s, c) { return '<svg class="pn-svg ' + (c || '') + '" viewBox="' + vb + '" role="img" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function keyTap(host, sel, fn) { $$(sel, host).forEach(function (g) { g.addEventListener('click', function () { fn(g); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(g); } }); }); }

  /* ------------------------------------------------------------ 1) chest slice */
  function slice(view, blood) {
    var pr = view === 'prone', s = '', x, y, row = 0, side, d, st, r;
    s += '<ellipse class="pn-body" cx="160" cy="105" rx="146" ry="88"/><ellipse class="pn-ribs" cx="160" cy="105" rx="133" ry="77"/>';
    s += '<path class="pn-lung" d="M140 40C104 30 56 48 40 98C34 142 66 172 104 172C130 172 142 160 142 132Z"/><path class="pn-lung" d="M196 48C240 34 270 60 280 98C286 142 254 172 216 172C190 172 178 160 178 142C214 122 216 82 196 48Z"/>';
    s += '<path class="pn-heart" d="M144 44C170 28 204 44 210 84C212 112 192 130 172 128C150 126 142 96 144 44Z"/><rect class="pn-spine" x="146" y="142" width="28" height="30" rx="9"/><path class="pn-spine" d="M155 170h10l-2 14h-6z"/><rect class="pn-stern" x="142" y="24" width="36" height="8" rx="4"/>';
    for (y = 58; y <= 162; y += 13) { row += 1; for (x = 50 + (row % 2) * 7; x < 276; x += 14) {
      side = x < 160 ? -1 : 1;
      if (side < 0) { if (Math.pow((x - 92) / 46, 2) + Math.pow((y - 106) / 60, 2) > 1) continue; } else if (Math.pow((x - 231) / 43, 2) + Math.pow((y - 108) / 58, 2) > 1 || Math.pow((x - 176) / 44, 2) + Math.pow((y - 84) / 52, 2) < 1) continue;
      d = pr ? (y < 66 ? 2 : y < 80 ? 1 : 0) : (y > 122 ? 2 : y > 104 ? 1 : 0);
      st = ['open', 'half', 'shut'][d]; r = [5.6, 4, 2.8][d];
      if (blood) s += '<circle class="pn-ring" cx="' + x + '" cy="' + y + '" r="6.600" style="stroke-width:' + (y > 104 ? 2.6 : y > 80 ? 1.6 : 0.7) + '"/>';
      s += '<circle class="pn-' + st + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
    } }
    return '<rect class="pn-bg" width="320" height="236" rx="14"/><g' + (pr ? ' transform="rotate(180 160 105)"' : '') + '>' + s + '</g><rect class="pn-mat" x="8" y="195" width="304" height="13" rx="6"/><text x="160" y="226" text-anchor="middle">mattress</text>' +
      '<text class="pn-hal" x="160" y="16" text-anchor="middle">' + (pr ? 'back' : 'chest') + '</text><text class="pn-hal" x="' + (pr ? 144 : 176) + '" y="' + (pr ? 136 : 90) + '" text-anchor="middle">heart</text>';
  }
  function Lung(host, data) {
    var D = data.pnlung, v = 'supine', bl = false;
    host.classList.add('ngt', 'pn');
    host.innerHTML = '<div class="card"><div class="ngt-22" role="group" aria-label="Position">' + D.views.map(function (x) { return '<button type="button" class="chip-b" data-v="' + x.id + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="pn-sl"></div><ul class="pn-key"><li><i class="o"></i>open</li><li><i class="h"></i>half shut</li><li><i class="s"></i>shut</li></ul><button type="button" class="chip-b pn-bl" aria-pressed="false">' + icon('drop') + '<span>' + esc(D.blood.label) + '</span></button><div class="pn-lt" aria-live="polite"></div><ul class="pn-cr">' + D.crit.map(function (c) { return '<li><b>' + esc(c.big) + '</b><span>' + esc(c.text) + '</span></li>'; }).join('') + '</ul><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var x = byId(D.views, v);
      pressed($$('[data-v]', host), function (b) { return b.dataset.v === v; }); $('.pn-bl', host).setAttribute('aria-pressed', bl ? 'true' : 'false');
      $('.pn-sl', host).innerHTML = svg('0 0 320 236', 'Slice through the chest, ' + x.label, slice(v, bl));
      $('.pn-lt', host).innerHTML = verdict(bl ? 'info' : x.sev, bl ? D.blood.text : x.text);
    }
    each(host, '[data-v]', function (b) { v = b.dataset.v; paint(); }); each(host, '.pn-bl', function () { bl = !bl; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 2) team around the bed */
  var POS = { air: [170, 36], l1: [52, 134], l2: [52, 224], r1: [288, 134], r2: [288, 224], six: [170, 322] };
  function person(p, i, on) {
    var q = POS[p.id];
    return '<g class="pn-per' + (on ? ' on' : '') + '" data-p="' + p.id + '" tabindex="0" role="button" aria-pressed="' + on + '" aria-label="' + esc(p.label) + '"><circle class="pn-hit" cx="' + q[0] + '" cy="' + q[1] + '" r="34"/><ellipse class="pn-sh" cx="' + q[0] + '" cy="' + (q[1] + 4) + '" rx="31" ry="19"/><circle class="pn-cap" cx="' + q[0] + '" cy="' + q[1] + '" r="17"/><text x="' + q[0] + '" y="' + (q[1] + 6) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
  }
  function Team(host, data) {
    var D = data.pnteam, cur = D.start || 'air';
    host.classList.add('ngt', 'pn');
    host.innerHTML = '<div class="card"><div class="pn-tm"></div><div class="pn-tt" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint(f) {
      var s = '<rect class="pn-bg" width="340" height="356" rx="14"/><rect class="pn-bed" x="100" y="70" width="140" height="222" rx="12"/><rect class="pn-pil" x="128" y="76" width="84" height="46" rx="10"/>' +
        '<path class="pn-gn" d="M136 134C146 126 194 126 204 134L206 226H134Z"/><path class="pn-limb" d="M132 142L122 212M208 142L218 212M154 226L152 280M186 226L188 280"/><ellipse class="pn-skin" cx="170" cy="100" rx="17" ry="20"/><path class="pn-hr" d="M153 96C154 74 186 74 187 96C178 88 162 88 153 96Z"/><path class="pn-face" d="M163 101h4M173 101h4"/>' +
        '<path class="pn-hose" d="M170 112C160 126 120 100 98 74L62 58"/><rect class="pn-vent" x="14" y="22" width="52" height="56" rx="8"/><path class="pn-wv" d="M21 44h7l4-10 5 16 4-8h16"/><text x="40" y="70" text-anchor="middle">vent</text>' +
        '<path class="pn-iv" d="M218 206C246 190 262 90 284 74"/><path class="pn-pole" d="M288 26v62M276 28h24"/><rect class="pn-bag" x="272" y="30" width="15" height="24" rx="4"/><text x="308" y="62" text-anchor="middle">IV</text>' + D.people.map(function (p, i) { return person(p, i, p.id === cur); }).join('');
      $('.pn-tm', host).innerHTML = '<svg class="pn-svg" viewBox="0 0 340 356" role="group" aria-label="Bed from above with the team around it">' + s + '</svg>';
      var p = byId(D.people, cur);
      $('.pn-tt', host).innerHTML = '<div class="pn-say"><i>' + (D.people.indexOf(p) + 1) + '</i><span><b>' + esc(p.label) + '.</b> ' + p.text + '</span></div>';
      keyTap(host, '.pn-per', function (g) { cur = g.dataset.p; paint(true); });
      if (f) $('.pn-per[data-p="' + cur + '"]', host).focus({ preventScroll: true });
    }
    paint();
  }

  /* ------------------------------------------------------------ 3) before: checklist */
  function Ready(host, data) {
    var D = data.pnready, on = {}, N = D.items.length;
    host.classList.add('ngt', 'pn');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-bar"><span></span><i><em></em></i></div><div class="pn-ck">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-pressed="false">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="pn-cv" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function bar() { var n = Object.keys(on).length; $('.ngt-bar span', host).textContent = n + ' of ' + N + ' done'; $('.ngt-bar em', host).style.width = (n / N * 100) + '%'; return n; }
    each(host, '[data-i]', function (b) { on[b.dataset.i] = 1; b.setAttribute('aria-pressed', 'true'); var n = bar(), x = D.items[+b.dataset.i]; $('.pn-cv', host).innerHTML = verdict('info', '<b>' + esc(x.label) + '.</b> ' + x.why) + (n === N ? verdict('normal', D.done) : ''); });
    bar(); $('.pn-cv', host).innerHTML = verdict('info', 'Tap each job. See what it prevents.');
  }

  /* ------------------------------------------------------------ 4) the turn: order game with a picture (seen from the foot of the bed) */
  function bedView(n) {
    // n = steps done: 0 start .. 6
    var st = [[160, 0], [160, 0], [160, 0], [208, 0], [196, -90], [160, -180], [160, -180]][n], x = st[0], rot = st[1], cy = rot === -90 ? 70 : 88, mouth = rot === 0 ? [x, cy - 17] : rot === -90 ? [x - 17, cy] : [x - 15, cy + 5];
    var b = '<g transform="translate(' + x + ' ' + cy + ') rotate(' + rot + ')">' + (n >= 2 ? '<rect class="pn-padr" x="-38" y="-33" width="76" height="9" rx="4"/>' : '') + '<ellipse class="pn-gn" rx="46" ry="25"/><circle class="pn-skin" r="17"/>' + (rot === -180 ? '<path class="pn-hr" d="M-17 0A17 17 0 0 0 17 0A17 12 0 0 1 -17 0Z"/>' : '<path class="pn-hr" d="M-17 3A17 17 0 0 0 17 3A20 9 0 0 1 -17 3Z"/>') + (rot === -180 ? '' : '<path class="pn-nose" d="M-3 -15L0 -22L3 -15Z"/><path class="pn-face" d="M-9 -7h5M4 -7h5"/>') + '</g>';
    var s = '<rect class="pn-bg" width="320" height="168" rx="14"/><rect class="pn-mat" x="66" y="114" width="188" height="14" rx="6"/><path class="pn-leg" d="M84 128v15M236 128v15"/><rect class="pn-vent" x="8" y="32" width="46" height="52" rx="8"/><path class="pn-wv" d="M14 52h6l4-9 5 15 4-7h14"/><text x="31" y="77" text-anchor="middle">vent</text>';
    s += b + '<path class="pn-hose" d="M54 58C' + (rot === -180 ? '84 60 98 100' : '90 24 ' + (mouth[0] - 28) + ' ' + (mouth[1] - 26)) + ' ' + mouth[0] + ' ' + mouth[1] + '"/>';
    if (n === 3) s += '<path class="pn-ar" d="M112 104h34m-9-7l9 7-9 7"/>';
    if (n === 4) s += '<path class="pn-ar" d="M250 52C238 28 214 22 190 26m9-9l-9 9 10 7"/>';
    if (n >= 1) s += '<g class="pn-tick"><circle cx="286" cy="36" r="17"/><path d="M278 36l6 6 11-12"/></g>';
    if (n === 6) s += '<text x="160" y="161" text-anchor="middle">checked, arms set, leads on the back</text>';
    return svg('0 0 320 168', ['On the back', 'Paused and checked', 'Pads and sheet on the front', 'Moved to the edge, away from the ventilator', 'On the side, facing the ventilator', 'Face down on the pads', 'Face down, checked'][n], s);
  }
  function Turn(host, data) {
    var D = data.pnturn, N = D.items.length, at, miss, ord;
    host.classList.add('ngt', 'pn');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="pn-bv"></div><p class="ngt-q">' + D.prompt + '</p><div class="pn-ol"></div><div class="pn-of" aria-live="polite"></div></div>';
    function paint(msg) {
      $('.pn-bv', host).innerHTML = bedView(at);
      $('.pn-ol', host).innerHTML = (at >= N ? D.items.map(function (x, i) { return i; }) : ord).map(function (n) { var x = D.items[n], ok = n < at; return '<button type="button" class="ngt-o fo-ob' + (ok ? ' yes' : '') + '" data-n="' + n + '"' + (ok ? ' disabled' : '') + '><i>' + (ok ? n + 1 : '?') + '</i><span>' + esc(x.t) + (ok && x.d ? '<small>' + esc(x.d) + '</small>' : '') + '</span></button>'; }).join('');
      $('.pn-of', host).innerHTML = at >= N ? verdict('normal', D.done + (miss ? ' Wrong taps: ' + miss + '.' : ' No wrong taps.')) + '<button type="button" class="btn btn-ghost pn-ag">' + icon('refresh') + 'Turn again</button>' : msg || '';
      each(host, '.fo-ob', function (b) { var n = +b.dataset.n; if (n === at) { at += 1; paint(); } else { miss += 1; paint(verdict('severe', '<b>Not yet.</b> ' + D.items[n].no)); } var f = $('.pn-ag', host) || $('.fo-ob[data-n="' + n + '"]:not(:disabled)', host) || $('.fo-ob:not(:disabled)', host); f.focus({ preventScroll: true }); });
      each(host, '.pn-ag', start);
    }
    function start() { at = 0; miss = 0; do { ord = shuffle(D.items.map(function (x, i) { return i; })); } while (ord[0] === 0); paint(); }
    start();
  }

  /* ------------------------------------------------------------ 5) swimmer position */
  function swim(face, arm, sh, el) { return face !== arm ? 'side' : sh > 90 ? 'high' : sh < 60 ? 'low' : (el < 70 || el > 110) ? 'elbow' : 'ok'; }
  function backBody(face, arms) {
    var f = face === 'L' ? -1 : 1;
    return arms + '<path class="pn-gn" d="M112 104C124 88 196 88 208 104C212 150 204 190 206 252H114C116 190 108 150 112 104Z"/><path class="pn-bone" d="M160 102V244"/><path class="pn-scap" d="M146 116L124 122L140 158ZM174 116L196 122L180 158Z"/>' +
      '<path class="pn-skin" d="M148 74h24v24h-24z"/><g transform="translate(160 54) scale(' + f + ' 1)"><ellipse class="pn-skin" rx="24" ry="29"/><path class="pn-skin" d="M22 -4L32 3L22 8Z"/><path class="pn-hr" d="M4 -29C-34 -28 -32 28 4 29C-8 14 -8 -14 4 -29Z"/><path class="pn-face" d="M13 -7q4 3 8 0"/><ellipse class="pn-ear" cx="-2" cy="2" rx="4" ry="7"/></g>';
  }
  function limb(side, a, e, bad, len) {
    var s = side === 'L' ? -1 : 1, R = Math.PI / 180, x0 = 160 + s * 42, y0 = 114, L = len || 58, x1 = x0 + s * Math.sin(a * R) * L, y1 = y0 + Math.cos(a * R) * L, b = (a + e) * R, x2 = x1 + s * Math.sin(b) * L, y2 = y1 + Math.cos(b) * L, d = 'M' + x0 + ' ' + y0 + 'L' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    return '<path class="pn-armo" d="' + d + '"/><path class="pn-arm" d="' + d + '"/><circle class="pn-hand" cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="10"/>' + (bad == null ? '' : '<path class="pn-nerve' + (bad ? ' bad' : '') + '" d="M' + (160 + s * 8) + ' 88Q' + (160 + s * 26) + ' 96 ' + x0 + ' ' + y0 + 'L' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '"/>');
  }
  function Swim(host, data) {
    var D = data.pnswim, st = { f: 'L', a: 'R', s: 115, e: 90 }, first = 'L', won = false, swapped = false;
    function seg(k, lab) { return '<div class="pn-seg"><span>' + lab + '</span><div class="ngt-22" role="group" aria-label="' + lab + '"><button type="button" class="chip-b" data-k="' + k + '" data-v="L">Left</button><button type="button" class="chip-b" data-k="' + k + '" data-v="R">Right</button></div></div>'; }
    function sl(k, lab, a, b, v) { return '<label class="ngt-sl"><span>' + lab + ' <b data-o="' + k + '"></b></span><input type="range" class="rng-neu" data-r="' + k + '" min="' + a + '" max="' + b + '" step="5" value="' + v + '"></label>'; }
    host.classList.add('ngt', 'pn');
    host.innerHTML = '<div class="card"><p class="ngt-q">Fix this position.</p><div class="pn-sw"><div class="pn-sp"></div><div class="pn-sc">' + seg('f', 'Face to the') + seg('a', 'Arm up on the') + sl('s', 'Shoulder', 40, 130, 115) + sl('e', 'Elbow bend', 30, 140, 90) + '</div></div><div class="pn-sv" aria-live="polite"></div><button type="button" class="btn pn-go" hidden>' + icon('pnswap') + '<span></span></button><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var r = swim(st.f, st.a, st.s, st.e), o = st.a === 'L' ? 'R' : 'L', bad = r === 'side' || r === 'high';
      pressed($$('[data-k]', host), function (b) { return st[b.dataset.k] === b.dataset.v; });
      $('[data-o="s"]', host).textContent = st.s + '°'; $('[data-o="e"]', host).textContent = st.e + '°';
      $('.pn-sp', host).innerHTML = svg('16 6 288 256', 'Patient face down, seen from above. Face to the ' + (st.f === 'L' ? 'left' : 'right') + ', ' + (st.a === 'L' ? 'left' : 'right') + ' arm up, shoulder ' + st.s + ' degrees, elbow ' + st.e + ' degrees', '<rect class="pn-bg" x="16" y="6" width="288" height="256" rx="14"/>' + backBody(st.f, limb(st.a, st.s, st.e, null) + limb(o, 9, 4, null, 60)) + limb(st.a, st.s, st.e, bad).replace(/^.*?(?=<path class="pn-nerve)/, '') + '<text x="40" y="254">L</text><text x="280" y="254" text-anchor="end">R</text>');
      var need = swapped && st.f === first, t = need ? D.text.swap : D.text[r];
      $('.pn-sv', host).innerHTML = verdict(need ? 'moderate' : r === 'ok' ? 'normal' : bad ? 'critical' : 'moderate', t);
      won = r === 'ok' && !need; var g = $('.pn-go', host); g.hidden = !won; $('span', g).textContent = swapped ? 'Start over' : '2 to 4 hours later';
    }
    each(host, '[data-k]', function (b) { st[b.dataset.k] = b.dataset.v; paint(); });
    $$('[data-r]', host).forEach(function (r) { r.addEventListener('input', function () { st[r.dataset.r] = +r.value; paint(); }); });
    each(host, '.pn-go', function () { if (swapped) { swapped = false; st = { f: 'L', a: 'R', s: 115, e: 90 }; $('[data-r="s"]', host).value = 115; $('[data-r="e"]', host).value = 90; } else { swapped = true; first = st.f; } paint(); $('[data-k]', host).focus({ preventScroll: true }); });
    paint();
  }

  /* ------------------------------------------------------------ 6) pad map: front of the body */
  function Pads(host, data) {
    var D = data.pnpads, on = {}, N = D.spots.length;
    host.classList.add('ngt', 'pn');
    host.innerHTML = '<div class="card"><p class="ngt-q">This side meets the mattress. Tap to pad it.</p><div class="pn-pg"><div class="pn-pb"></div><div class="pn-pt" aria-live="polite"></div></div></div>';
    function paint(id) {
      var s = '<rect class="pn-bg" x="20" width="160" height="372" rx="14"/><path class="pn-limb w" d="M68 104L46 162L38 212M132 104L154 162L162 212M84 218L80 288L80 344M116 218L120 288L120 344"/><path class="pn-gn" d="M64 98C76 84 124 84 136 98L130 158L134 220C120 230 80 230 66 220L70 158Z"/><path class="pn-skin" d="M91 66h18v22h-18z"/><ellipse class="pn-skin" cx="100" cy="44" rx="23" ry="28"/><path class="pn-hr" d="M77 40C76 4 124 4 123 40C114 26 86 26 77 40Z"/><path class="pn-face" d="M87 44q5 4 9 0M104 44q5 4 9 0M100 47v8M94 62h12"/><path class="pn-skin" d="M72 344h16v14h-20zM112 344h16l4 14h-20z"/>';
      s += D.spots.map(function (p) { return '<g class="pn-pin' + (on[p.id] ? ' on' : '') + (p.id === id ? ' cur' : '') + '" data-p="' + p.id + '" tabindex="0" role="button" aria-pressed="' + !!on[p.id] + '" aria-label="' + esc(p.label) + '"><circle class="pn-hit" cx="' + p.x + '" cy="' + p.y + '" r="21"/>' + (on[p.id] ? '<rect class="pn-foam" x="' + (p.x - 15) + '" y="' + (p.y - 8) + '" width="30" height="16" rx="7"/>' : '<circle class="pn-red" cx="' + p.x + '" cy="' + p.y + '" r="9"/>') + '</g>'; }).join('');
      $('.pn-pb', host).innerHTML = '<svg class="pn-svg" viewBox="20 0 160 372" role="group" aria-label="Front of the body with pressure points">' + s + '</svg>';
      var n = Object.keys(on).length, p = id && byId(D.spots, id);
      $('.pn-pt', host).innerHTML = '<p class="pn-ct"><b>' + n + '</b> of ' + N + ' padded</p>' + (p ? '<h3>' + esc(p.label) + '</h3><p>' + p.text + '</p>' : '<p>Red dots take the load.</p>') + (n === N ? verdict('normal', D.done) : '');
      keyTap(host, '.pn-pin', function (g) { on[g.dataset.p] = 1; paint(g.dataset.p); $('.pn-pin[data-p="' + g.dataset.p + '"]', host).focus({ preventScroll: true }); });
    }
    paint();
  }

  /* ------------------------------------------------------------ 7) arrest while prone */
  function Arrest(host, data) {
    var D = data.pnarrest, v = 'in', hit = null, pad = null;
    host.classList.add('ngt', 'pn');
    host.innerHTML = '<div class="card"><p class="ngt-q">Face down, no pulse. Call the code. Is there a tube?</p><div class="ngt-22" role="group" aria-label="Airway">' + D.views.map(function (x) { return '<button type="button" class="chip-b" data-v="' + x.id + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="pn-aw"></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      pressed($$('[data-v]', host), function (b) { return b.dataset.v === v; });
      var w = $('.pn-aw', host);
      if (v === 'out') { w.innerHTML = verdict('critical', D.out); return; }
      var h = hit && byId(D.hands, hit), won = h && h.ok, s = '<rect class="pn-bg" x="28" y="6" width="264" height="256" rx="14"/>' + backBody('L', limb('L', 80, 90, null) + limb('R', 9, 4, null, 60)) + '<text x="40" y="254">L</text><text x="280" y="254" text-anchor="end">R</text>';
      if (!won) s += D.hands.map(function (q) { return '<g class="pn-hz' + (q.id === hit ? ' no' : '') + '" data-h="' + q.id + '" tabindex="0" role="button" aria-label="' + esc(q.label) + '"><circle class="pn-hit" cx="' + q.x + '" cy="' + q.y + '" r="24"/><circle cx="' + q.x + '" cy="' + q.y + '" r="15"/></g>'; }).join('');
      else {
        if (pad) s += pad === 'sides' ? '<rect class="pn-pd" x="104" y="126" width="17" height="42" rx="6"/><rect class="pn-pd" x="199" y="126" width="17" height="42" rx="6"/>' : '<rect class="pn-pd" x="114" y="98" width="30" height="25" rx="6"/><rect class="pn-pd" x="199" y="128" width="17" height="42" rx="6"/>';
        s += '<g class="pn-cpr"><path d="M160 164m-20 0a20 15 0 1 0 40 0a20 15 0 1 0 -40 0"/><path class="pn-kn" d="M148 158v12M156 156v15M164 156v15M172 158v12"/></g>';
      }
      w.innerHTML = '<p class="ngt-q">' + (won ? 'Shockable? Where do the pads go?' : D.ask) + '</p><div class="pn-ap"><svg class="pn-svg" viewBox="28 6 264 256" role="group" aria-label="Patient face down, seen from above">' + s + '</svg></div>' + (won ? '<div class="ngt-22" role="group" aria-label="Pads">' + D.pads.map(function (p) { return '<button type="button" class="chip-b" data-d="' + p.id + '" aria-pressed="' + (p.id === pad) + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') + '<div aria-live="polite">' + (h ? verdict(won ? 'normal' : 'severe', h.text) : '') + (won && pad ? verdict('info', byId(D.pads, pad).text) + verdict('normal', D.done) : '') + '</div>' + (won ? '<button type="button" class="btn btn-ghost pn-ag">' + icon('refresh') + 'Again</button>' : '');
      keyTap(w, '.pn-hz', function (g) { hit = g.dataset.h; paint(); var f = $('.pn-hz[data-h="' + hit + '"]', w) || $('[data-d]', w); if (f) f.focus({ preventScroll: true }); });
      each(w, '[data-d]', function (b) { pad = b.dataset.d; paint(); $('[data-d="' + pad + '"]', w).focus({ preventScroll: true }); });
      each(w, '.pn-ag', function () { hit = pad = null; paint(); });
    }
    each(host, '[data-v]', function (b) { v = b.dataset.v; hit = pad = null; paint(); });
    paint();
  }

  S.register('pnlung', Lung, 'pnlung'); S.register('pnteam', Team, 'pnteam'); S.register('pnready', Ready, 'pnready'); S.register('pnturn', Turn, 'pnturn');
  S.register('pnswim', Swim, 'pnswim'); S.register('pnpads', Pads, 'pnpads'); S.register('pnarrest', Arrest, 'pnarrest');
  window.ProneUI = { swim: swim };
})();
