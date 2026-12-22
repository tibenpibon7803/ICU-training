/*!
 * RestrUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/restraints-safety.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in restr.css (it also uses the shared .ngt classes
 * of ngt.css: cards, chips, verdict box, tabs). All drawings are original and simplified.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT
 *   rswhy    { title, items:[{label, icon, x, y (spot on the patient, 320 x 210), see (html), fix (html)}], note (html) }
 *   rspick   { title, btn:[{id, label, icon}] (3), items:[{who, cue (html), ans: btn id, why (html), no?:{btn id: html}}], done (html) }
 *   rsorder  { cols:[label, label], rows:[{icon, label, a (html), b (html)}], both:[html], note (html) }     plus a drawn 24-hour strip
 *   rswrist  { title, fit, ties:[{id:'frame'|'rail', label}], knots:[{id:'quick'|'hard', label}], pos:[{id:'up'|'flat'|'prone', label}],
 *              text:{prone, flat, rail, hard, tight, loose, ok} (html), note (html) }
 *   rscheck  { title, modes:[{id, label, every (min)}], text:{ok, due, late} (html; {n} = minutes), items:[{icon, label, text (html)}], offTitle, off:[html], note (html) }
 *   rstrial  { title, sets:[{label, max, unit, a:[label, value], b:[label, value]}], text (html) }
 *   rsroom   { title, spots:[{id:'bed'|'alarm'|'call'|'lines'|'shoes'|'table', label, why (html)}] (6), done (html), note (html) }
 *   rswords  { title, items:[{bad, good, why? (html)}], hint }        tap to swap a weak line for one that holds up
 *
 * PUBLIC: window.RestrUI = { wrist(fingers, tie, knot, pos) -> text key }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('RestrUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    rspain: '<path d="M13 2L5 13h6l-1 9 9-12h-6z"/>',
    rsfog: '<path d="M4 8h11M8 12h12M4 16h9M17 16h3"/>',
    rsblad: '<path d="M7 5c0 4-2 5-2 9a7 7 0 0 0 14 0c0-4-2-5-2-9M12 21v2"/><path d="M6 14h12"/>',
    rstube: '<path d="M4 6c7 0 9 3 9 9v6"/><path d="M4 3v6M9 21h8"/>',
    rsfear: '<circle cx="12" cy="12" r="9"/><path d="M8 9h.1M16 9h.1M8.500 17c2-3 5-3 7 0"/>',
    rsshake: '<path d="M8 20V9a2 2 0 0 1 4 0V6a2 2 0 0 1 4 0v14"/><path d="M4 8v6M20 8v6"/>',
    rscuff: '<rect x="4" y="8" width="16" height="8" rx="4"/><path d="M12 16v6M9 8V4M15 8V4"/>',
    rsswap: '<path d="M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',
    rsfall: '<circle cx="8" cy="5" r="2"/><path d="M9 9l4 4 5 1M13 13l-4 4M3 21h18M18 7l2 3"/>',
    rswalk: '<circle cx="13" cy="4" r="2"/><path d="M12 8l-3 5 4 3 1 6M9 13l-3 8M12 8l5 4"/>',
    rsfood: '<path d="M7 3v7M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-3 3-3 8 0 10v8"/>',
    rsmits: '<path d="M7 21v-6c-3-3-2-11 4-11 5 0 7 4 6 9l-1 8z"/><path d="M7 17h9"/>',
    rsdoor: '<path d="M4 21h16M6 21V4h12v17M14 12h.1"/>',
    rstalk: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>',
    rsfree: '<path d="M8 11V7a4 4 0 0 1 7-2M5 11h14v10H5z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function byId(a, id) { return a.filter(function (x) { return x.id === id; })[0]; }
  function svg(vb, label, s, c) { return '<svg class="rs-svg ' + (c || '') + '" viewBox="' + vb + '" role="img" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function keyTap(host, sel, fn) { $$(sel, host).forEach(function (g) { g.addEventListener('click', function () { fn(g); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(g); } }); }); }
  function chips(list, key) { return list.map(function (x) { return '<button type="button" class="chip-b" data-' + key + '="' + x.id + '">' + esc(x.label) + '</button>'; }).join(''); }

  /* ------------------------------------------------------------ 1) why does he pull? */
  function inBed() {
    return '<rect class="rs-bg" width="320" height="210" rx="14"/><rect class="rs-pil" x="104" y="12" width="112" height="66" rx="16"/><rect class="rs-sheet" x="66" y="70" width="188" height="150" rx="16"/>' +
      '<path class="rs-arm" d="M118 98C84 122 82 160 98 184"/><path class="rs-gown" d="M116 92C134 80 186 80 204 92L212 220H108Z"/><path class="rs-arm" d="M202 98C236 112 226 82 184 74"/><path class="rs-hand" d="M190 66c-9-3-15 3-13 9s12 9 18 3z"/>' +
      '<ellipse class="rs-skin" cx="160" cy="48" rx="24" ry="28"/><path class="rs-hair" d="M136 44C136 12 184 12 184 44C174 30 146 30 136 44Z"/><path class="rs-face" d="M147 41l8 3M173 41l-8 3M151 49h5M164 49h5"/><path class="rs-tube" d="M160 62C162 78 200 84 244 58L306 44"/><path class="rs-cov" d="M84 164C130 152 190 152 236 164L244 220H76Z"/>';
  }
  function Why(host, data) {
    var D = data.rswhy, v = 0;
    host.classList.add('ngt', 'rs');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="rs-pic"></div><div class="rs-wg">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="rs-tx" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var x = D.items[v]; pressed($$('[data-i]', host), function (b) { return +b.dataset.i === v; });
      $('.rs-pic', host).innerHTML = svg('0 0 320 210', 'Patient in bed reaching for the breathing tube. Spot: ' + x.label, inBed() + '<circle class="rs-halo" cx="' + x.x + '" cy="' + x.y + '" r="24"/><circle class="rs-dot" cx="' + x.x + '" cy="' + x.y + '" r="7"/>');
      $('.rs-tx', host).innerHTML = '<dl class="rs-sf"><dt>' + icon('eye') + 'Look</dt><dd>' + x.see + '</dd><dt class="g">' + icon('hand') + 'Try first</dt><dd>' + x.fix + '</dd></dl>';
    }
    each(host, '[data-i]', function (b) { v = +b.dataset.i; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 2) three-way game */
  function Pick(host, data) {
    var D = data.rspick, i, score;
    host.classList.add('ngt', 'rs');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="rs-pk"></div></div>';
    function paint(a) {
      var x = D.items[i], done = !!a, ok = a === x.ans;
      $('.rs-pk', host).innerHTML = '<div class="ngt-bar"><span>' + (i + 1) + ' of ' + D.items.length + '</span><i><em style="width:' + ((i + (done ? 1 : 0)) / D.items.length * 100) + '%"></em></i></div><p class="ngt-cue" tabindex="-1"><b>' + esc(x.who) + '</b><br>' + x.cue + '</p><div class="rs-three">' + D.btn.map(function (k) {
        return '<button type="button" class="ngt-o' + (done && x.ans === k.id ? ' yes' : done && a === k.id ? ' no' : '') + '" data-k="' + k.id + '"' + (done ? ' disabled' : '') + '>' + icon(k.icon) + esc(k.label) + '</button>';
      }).join('') + '</div><div aria-live="polite">' + (done ? verdict(ok ? 'normal' : 'critical', (ok ? '<b>Yes.</b> ' : '<b>Not this one.</b> ') + x.why) : '') + '</div>' + (done ? '<button type="button" class="btn ngt-go">' + (i < D.items.length - 1 ? 'Next' + icon('right') : 'See score' + icon('star')) + '</button>' : '');
      each(host, '[data-k]', function (b) { if (b.dataset.k === x.ans) score += 1; paint(b.dataset.k); $('.ngt-go', host).focus({ preventScroll: true }); });
      each(host, '.ngt-go', function () { i += 1; if (i < D.items.length) { paint(); $('.ngt-cue', host).focus({ preventScroll: true }); } else end(); });
    }
    function end() { $('.rs-pk', host).innerHTML = '<p class="ngt-nm" tabindex="-1">' + icon('star') + ' ' + score + ' of ' + D.items.length + '</p>' + verdict('normal', D.done) + '<button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Again</button>'; $('.ngt-nm', host).focus({ preventScroll: true }); each(host, '.ngt-ag', start); }
    function start() { i = 0; score = 0; paint(); }
    start();
  }

  /* ------------------------------------------------------------ 3) the order */
  function Order(host, data) {
    var D = data.rsorder, h, s = '<rect class="rs-bg" width="340" height="128" rx="12"/>';
    function X(t) { return 26 + t / 24 * 288; }
    s += '<text x="12" y="20">' + esc(D.cols[1]) + ' (adult)</text><path class="rs-ax" d="M26 52H314"/>';
    for (h = 4; h < 24; h += 4) s += '<circle class="rs-ren" cx="' + X(h) + '" cy="52" r="9"/>';
    s += '<circle class="rs-st" cx="' + X(0) + '" cy="52" r="9"/><path class="rs-face1" d="M' + X(1) + ' 38v28"/><text x="' + (X(1) + 4) + '" y="36">1 h: seen</text><rect class="rs-new" x="' + (X(24) - 9) + '" y="43" width="18" height="18" rx="4"/>';
    s += '<text x="26" y="80" text-anchor="middle">0</text>'; for (h = 4; h <= 24; h += 4) s += '<text x="' + X(h) + '" y="80" text-anchor="middle">' + h + '</text>';
    s += '<circle class="rs-ren" cx="20" cy="107" r="6"/><text x="31" y="112">renew every 4 h</text><rect class="rs-new" x="166" y="101" width="12" height="12" rx="3"/><text x="184" y="112">seen again, new order</text>';
    host.classList.add('ngt', 'rs');
    host.innerHTML = '<div class="card"><div class="rs-tbl"><div class="rs-th a">' + esc(D.cols[0]) + '</div><div class="rs-th b">' + esc(D.cols[1]) + '</div>' + D.rows.map(function (r) { return '<h4>' + icon(r.icon) + esc(r.label) + '</h4><div class="a">' + r.a + '</div><div class="b">' + r.b + '</div>'; }).join('') + '</div><div class="rs-strip">' + svg('0 0 340 128', 'Violent restraint, adult: seen within 1 hour, renewed every 4 hours, new order after 24 hours', s) + '</div><ul class="rs-both">' + D.both.map(function (b) { return '<li>' + icon('check') + '<span>' + b + '</span></li>'; }).join('') + '</ul><p class="fine">' + D.note + '</p></div>';
  }

  /* ------------------------------------------------------------ 4) put it on */
  function wrist(f, tie, knot, pos) { return pos === 'prone' ? 'prone' : tie === 'rail' ? 'rail' : knot === 'hard' ? 'hard' : f < 2 ? 'tight' : f > 2 ? 'loose' : pos === 'flat' ? 'flat' : 'ok'; }
  function Wrist(host, data) {
    var D = data.rswrist, st = { f: 0, t: 'rail', k: 'hard', p: 'flat' };
    host.classList.add('ngt', 'rs');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="rs-pic"></div><div class="rs-tx" aria-live="polite"></div>' +
      '<label class="ngt-sl"><span>' + esc(D.fit) + ' <b data-o></b></span><input type="range" class="rng-neu" min="0" max="4" step="1" value="0"></label>' +
      '<p class="rs-lb">Tie it to</p><div class="ngt-22">' + chips(D.ties, 't') + '</div><p class="rs-lb">Knot</p><div class="ngt-22">' + chips(D.knots, 'k') + '</div><p class="rs-lb">Position</p><div class="ngt-3">' + chips(D.pos, 'p') + '</div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var k = wrist(st.f, st.t, st.k, st.p), gap = st.f * 3.6, tight = st.f < 2, hy = 78, i, s, ex = st.t === 'rail' ? 176 : 226, ey = st.t === 'rail' ? 128 : 186, kx = (132 + ex) / 2 - 6, ky = st.t === 'rail' ? 122 : 146;
      s = '<rect class="rs-bg" width="340" height="216" rx="14"/>';
      s += '<rect class="rs-mat" x="6" y="98" width="232" height="26" rx="8"/><path class="rs-rail' + (st.t === 'rail' ? ' on' : '') + '" d="M108 130H232M108 146H232M120 124v30M170 124v30M220 124v30"/><rect class="rs-frame' + (st.t === 'frame' ? ' on' : '') + '" x="6" y="178" width="232" height="15" rx="5"/><text x="16" y="172">bed frame</text><text x="16" y="146">side rail</text>';
      s += '<path class="rs-strap" d="M132 ' + (hy + 16 + gap) + 'C132 ' + (ky - 10) + ' ' + kx + ' ' + ky + ' ' + ex + ' ' + ey + '"/>';
      if (st.k === 'quick') s += '<path class="rs-bow" d="M' + ex + ' ' + ey + 'c-22 -18 -26 8 0 0c22 -18 26 8 0 0m0 0l-6 18"/>'; else s += '<path class="rs-kn" d="M' + (ex - 9) + ' ' + (ey - 7) + 'l18 14M' + (ex + 9) + ' ' + (ey - 7) + 'l-18 14"/><circle class="rs-knc" cx="' + ex + '" cy="' + ey + '" r="7"/>';
      s += '<path class="rs-fore" d="M8 ' + (hy - 18) + 'L128 ' + (hy - 13) + 'V' + (hy + 13) + 'L8 ' + (hy + 18) + 'Z"/><path class="rs-hnd' + (tight ? ' pale' : '') + '" d="M126 ' + (hy - 13) + 'C148 ' + (hy - 22) + ' 166 ' + (hy - 20) + ' 178 ' + (hy - 14) + 'L214 ' + (hy - 12) + 'q8 4 0 8L184 ' + (hy - 3) + 'L218 ' + (hy + 1) + 'q7 5 -1 8L182 ' + (hy + 6) + 'L206 ' + (hy + 11) + 'q5 6 -3 7L168 ' + (hy + 17) + 'C150 ' + (hy + 20) + ' 138 ' + (hy + 16) + ' 126 ' + (hy + 13) + 'Z"/>';
      s += '<rect class="rs-cuff' + (st.f === 2 ? ' good' : ' bad') + '" x="108" y="' + (hy - 15 - gap) + '" width="34" height="' + (30 + gap * 2) + '" rx="7"/>';
      for (i = 0; i < st.f; i++) s += '<path class="rs-fin" d="M' + (113 + i * 8) + ' 26V' + (hy - 13) + '"/>';
      s += '<text x="125" y="19" text-anchor="middle">' + (st.f ? st.f + ' finger' + (st.f > 1 ? 's' : '') : 'no gap') + '</text>';
      // small bed for the position
      s += '<rect class="rs-inset" x="246" y="10" width="86" height="76" rx="10"/><path class="rs-bedl" d="' + (st.p === 'up' ? 'M256 34L280 62H324' : 'M256 62H324') + '"/>' + (st.p === 'up' ? '<circle class="rs-skin" cx="263" cy="28" r="8"/><path class="rs-bod" d="M270 38L286 54H318"/>' : '<circle class="rs-skin" cx="264" cy="51" r="8"/><path class="rs-bod" d="M276 54H318"/>' + (st.p === 'prone' ? '<path class="rs-nose" d="M264 60v-1"/><path class="rs-x" d="M276 20l24 22M300 20l-24 22"/>' : '')) + '<text x="289" y="79" text-anchor="middle">' + ({ up: 'head up', flat: 'flat', prone: 'face down' })[st.p] + '</text>';
      if (k === 'ok') s += '<g class="rs-okk"><circle cx="292" cy="140" r="22"/><path d="M281 140l8 9 14-17"/></g>';
      $('.rs-pic', host).innerHTML = svg('0 0 340 216', 'Wrist restraint: ' + st.f + ' fingers fit, tied to the ' + st.t, s);
      $('.rs-tx', host).innerHTML = verdict(k === 'ok' ? 'normal' : k === 'prone' || k === 'rail' || k === 'hard' ? 'critical' : 'severe', D.text[k]);
      $('[data-o]', host).textContent = st.f;
      ['t', 'k', 'p'].forEach(function (q) { pressed($$('[data-' + q + ']', host), function (b) { return b.dataset[q] === st[q]; }); });
    }
    $('input', host).addEventListener('input', function (e) { st.f = +e.target.value; paint(); });
    ['t', 'k', 'p'].forEach(function (q) { each(host, '[data-' + q + ']', function (b) { st[q] = b.dataset[q]; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) checks */
  function Check(host, data) {
    var D = data.rscheck, m = D.modes[0].id, it = 0, MAX = 240;
    host.classList.add('ngt', 'rs');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-22">' + chips(D.modes, 'm') + '</div><div class="rs-pic"></div><label class="ngt-sl"><span>Since the last full check <b data-o></b></span><input type="range" class="rng-neu" min="0" max="' + MAX + '" step="5" value="60"></label><div class="rs-tx" aria-live="polite"></div>' +
      '<div class="rs-ck">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="rs-ci" aria-live="polite"></div><div class="rs-off"><b>' + icon('rsfree') + esc(D.offTitle) + '</b><ul>' + D.off.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul></div><p class="fine">' + D.note + '</p></div>';
    function X(t) { return 18 + t / MAX * 304; }
    function hm(t) { return t < 60 ? t + ' min' : Math.floor(t / 60) + ' h' + (t % 60 ? ' ' + t % 60 + ' min' : ''); }
    function paint() {
      var M = byId(D.modes, m), t = +$('input', host).value, e = M.every, k = t < e ? 'ok' : t === e ? 'due' : 'late', s, i;
      s = '<rect class="rs-bg" width="340" height="82" rx="12"/><path class="rs-okz" d="M18 40H' + X(Math.min(e, MAX)) + '"/><path class="rs-late" d="M' + X(e) + ' 40H322"/>';
      for (i = e; i <= MAX; i += e) s += '<circle class="rs-tick" cx="' + X(i) + '" cy="40" r="' + (e < 60 ? 4.5 : 9) + '"/>';
      s += '<path class="rs-now" d="M' + X(t) + ' 18v40m-7-40h14l-7 9z"/>'; for (i = 0; i <= 4; i++) s += '<text x="' + X(i * 60) + '" y="75" text-anchor="middle">' + i + ' h</text>';
      $('.rs-pic', host).innerHTML = svg('0 0 340 82', 'Time line, a check is due every ' + hm(e), s);
      $('[data-o]', host).textContent = hm(t);
      $('.rs-tx', host).innerHTML = verdict(k === 'ok' ? 'normal' : k === 'due' ? 'moderate' : 'critical', D.text[k].replace('{n}', hm(Math.abs(e - t))));
      pressed($$('[data-m]', host), function (b) { return b.dataset.m === m; });
    }
    function item() { pressed($$('[data-i]', host), function (b) { return +b.dataset.i === it; }); $('.rs-ci', host).innerHTML = verdict('info', '<b>' + esc(D.items[it].label) + '.</b> ' + D.items[it].text); }
    each(host, '[data-m]', function (b) { m = b.dataset.m; paint(); }); each(host, '[data-i]', function (b) { it = +b.dataset.i; item(); }); $('input', host).addEventListener('input', paint); paint(); item();
  }

  function Trial(host, data) {
    var D = data.rstrial;
    host.classList.add('ngt', 'rs');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3>' + D.sets.map(function (s) {
      function bar(x, c) { return '<div class="' + c + '"><span>' + esc(x[0]) + '</span><i><em style="width:' + x[1] / s.max * 100 + '%"></em></i><b>' + x[1] + s.unit + '</b></div>'; }
      return '<p class="rs-lb">' + esc(s.label) + '</p><div class="rs-bars">' + bar(s.a, 'a') + bar(s.b, 'b') + '</div>';
    }).join('') + '<div class="rs-sum">' + D.text + '</div></div>';
  }

  /* ------------------------------------------------------------ 6) the room */
  function room(on) {
    var by = on.bed ? 26 : 0, s = '<rect class="rs-wall" width="340" height="236" rx="14"/><path class="rs-floor" d="M0 190H340V222q0 14 -14 14H14q-14 0 -14 -14z"/>';
    s += '<rect class="rs-win" x="14" y="16" width="52" height="46" rx="5"/><path class="rs-pole" d="M250 24V196M236 26h28M238 200h26"/><rect class="rs-bagg" x="254" y="30" width="16" height="26" rx="4"/><rect class="rs-pump" x="240" y="84" width="22" height="26" rx="4"/>';
    s += '<g transform="translate(0 ' + by + ')"><path class="rs-bleg" d="M66 142V' + (190 - by) + 'M206 142V' + (190 - by) + '"/><rect class="rs-mat" x="48" y="122" width="178" height="20" rx="8"/><rect class="rs-hd" x="40" y="88" width="10" height="56" rx="4"/><path class="rs-bod w" d="M96 94L120 112H156"/><circle class="rs-skin" cx="86" cy="80" r="14"/><path class="rs-hair" d="M72 80C70 60 98 58 99 74C92 70 82 72 72 80Z"/><path class="rs-face" d="M90 80h4"/><path class="rs-leg" d="M156 112L190 116L194 ' + (on.bed ? 148 : 146) + '"/>' + (on.shoes ? '<path class="rs-shoe" d="M187 ' + (on.bed ? 148 : 146) + 'h20q3 9 -4 9h-16z"/>' : '<path class="rs-foot" d="M190 146h16q3 7 -4 7h-12z"/>') + '<rect class="rs-al' + (on.alarm ? ' on' : '') + '" x="24" y="98" width="18" height="18" rx="4"/>' + (on.call ? '<path class="rs-cord" d="M42 118C62 134 70 118 104 116"/><rect class="rs-btn" x="102" y="110" width="12" height="10" rx="3"/>' : '') + '</g>';
    if (!on.call) s += '<path class="rs-cord" d="M40 130C24 170 30 200 56 208"/><rect class="rs-btn" x="54" y="203" width="12" height="10" rx="3"/>';
    s += on.lines ? '<path class="rs-iv" d="M240 98C210 62 170 60 142 108"/>' : '<path class="rs-iv" d="M240 98C232 214 210 226 196 206C176 186 150 226 132 208C116 190 122 130 142 108"/>';
    s += '<g transform="translate(' + (on.table ? 64 : 278) + ' 0)">' + (on.table ? '<path class="rs-tab" d="M22 158h40M42 158v34M28 194h28"/><path class="rs-gl" d="M26 151a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M37 151a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><rect class="rs-ur" x="50" y="142" width="9" height="15" rx="3"/>' : '<path class="rs-tab" d="M6 146h48M30 146v46M16 194h28"/><path class="rs-gl" d="M9 139a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M20 139a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><rect class="rs-ur" x="38" y="130" width="9" height="15" rx="3"/>') + '</g>';
    return s;
  }
  function pins(on) { var by = on.bed ? 26 : 0; return { bed: [66, 158 + by * 0.5], alarm: [24, 88 + by], call: on.call ? [120, 100 + by] : [76, 218], lines: on.lines ? [196, 66] : [166, 216], shoes: [218, 150 + by], table: on.table ? [132, 176] : [308, 118] }; }
  function Room(host, data) {
    var D = data.rsroom, on, last;
    host.classList.add('ngt', 'rs');
    function paint(f) {
      var P = pins(on), n = Object.keys(on).length;
      host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-bar"><span>' + n + ' of 6 fixed</span><i><em style="width:' + n / 6 * 100 + '%"></em></i></div><div class="rs-pic"><svg class="rs-svg" viewBox="0 0 340 236" role="group" aria-label="Patient about to stand up. Tap each risk to fix it.">' + room(on) + D.spots.map(function (p) { var q = P[p.id]; return '<g class="rs-pin' + (on[p.id] ? ' ok' : '') + '" data-p="' + p.id + '" tabindex="0" role="button" aria-label="' + esc(p.label) + (on[p.id] ? ', fixed' : '') + '"><circle class="rs-hit" cx="' + q[0] + '" cy="' + q[1] + '" r="22.5"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="12"/>' + (on[p.id] ? '<path d="M' + (q[0] - 5) + ' ' + q[1] + 'l4 4 7-8"/>' : '<text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle">!</text>') + '</g>'; }).join('') + '</svg></div><div class="rs-tx" aria-live="polite">' + (last ? verdict('info', '<b>' + esc(byId(D.spots, last).label) + '.</b> ' + byId(D.spots, last).why) : verdict('moderate', 'He wants to get up. <b>Tap each red mark to fix it.</b>')) + (n === 6 ? verdict('normal', D.done) + '<button type="button" class="btn btn-ghost rs-ag">' + icon('refresh') + 'Again</button>' : '') + '</div><p class="fine">' + D.note + '</p></div>';
      keyTap(host, '.rs-pin', function (g) { last = g.dataset.p; on[last] = 1; paint(true); }); each(host, '.rs-ag', start);
      if (f) $('.rs-pin[data-p="' + last + '"]', host).focus({ preventScroll: true });
    }
    function start() { on = {}; last = null; paint(); }
    start();
  }

  function Words(host, data) {
    var D = data.rswords, on = {};
    host.classList.add('ngt', 'rs');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><p class="fine">' + esc(D.hint) + '</p><div class="rs-wd"></div></div>';
    function paint(k) {
      $('.rs-wd', host).innerHTML = D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '" class="' + (on[i] ? 'good' : '') + '" aria-pressed="' + !!on[i] + '">' + icon(on[i] ? 'check' : 'x') + '<span>' + esc(on[i] ? x.good : x.bad) + (on[i] && x.why ? '<small>' + x.why + '</small>' : '') + '</span></button>'; }).join('');
      each(host, '[data-i]', function (b) { on[b.dataset.i] = !on[b.dataset.i]; paint(b.dataset.i); });
      if (k != null) $('[data-i="' + k + '"]', host).focus({ preventScroll: true });
    }
    paint();
  }

  S.register('rswhy', Why, 'rswhy'); S.register('rspick', Pick, 'rspick'); S.register('rsorder', Order, 'rsorder'); S.register('rswrist', Wrist, 'rswrist'); S.register('rscheck', Check, 'rscheck');
  S.register('rstrial', Trial, 'rstrial'); S.register('rsroom', Room, 'rsroom'); S.register('rswords', Words, 'rswords');
  window.RestrUI = { wrist: wrist };
})();
