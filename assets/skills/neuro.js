/*!
 * NeuroUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/neuro-check.html.
 * Pure vanilla JS, no dependencies, offline.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css + neuro.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js, lesson/lesson.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   nkcheck   { steps:[{label, title, pin:[x, y] (patient viewBox 320x290), fig (patient options, see person()), ask (html), look (html), chart (text)}] }
 *   nkgcs     { eyes / verbal / motor:[{v, label, say?, tip (html)}] (highest first), stims:[{id, label, tip (html)}],
 *               cases:[{who, long? (long hair), clue (html), eyes, verbal (1-5 or 'T'), mR, mL (motor of the patient's right / left arm), stim, why (html)}] }
 *   nkpupil   { presets:[{label, r:[mm, rx, shape, lid], l:[...], note? (html)}], drugs:[{icon, label, text (html)}] }   rx: brisk | slow | fixed
 *               The reading comes from readPupils() below, so any slider position gets an answer.
 *   nkmotor   { grades:[6 texts, 0 → 5] }     limbs in patient terms; pattern text comes from readMotor()
 *   nklkw     { title, intro (html), events:[{time, text, ok?, why (html)}] }     pick the last known well
 *   nknihss   { intro (html), items:[{n, label, max, test (html), find (html), score, why (html)}], end (html) }
 *   nkfreq    { title, intro, segs:[{label, every, n (checks), span (hours)}], note (html) }
 *   nksed     { cols:[3 labels], rows:[{label, icon, cells:[3 × 'y'|'p'|'n'], why (html)}], hold:{title, text (html)} }
 *   nkcord    { levels:[{id, label, y (line on the body, viewBox 160x262), arms? (true = arms lose feeling too), feel, move, breathe (html), sev}], intro (html) }
 *
 * PUBLIC: window.NeuroUI = { person, readPupils, readMotor, gcs }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('NeuroUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    torch: '<path d="M8 2h8v5l-2 3v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V10L8 7zM8 6h8M12 13v2"/>',
    speech: '<path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.8A8 8 0 1 1 21 12zM9 11h8M9 14h5"/>',
    arm: '<path d="M4 20l3-8 5-2 2-6 3 1-1 7-6 4-2 5z"/>',
    pillow: '<path d="M2 19h20M3 15l13-7 5 3v4H3z"/>',
    scan: '<circle cx="12" cy="10" r="8"/><circle cx="12" cy="10" r="3.6"/><path d="M3 21h18"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }

  /* ------------------------------------------------------------ the drawn patient (viewBox 0 0 320 290)
   * o = { eyes 4..1, verbal 5..1|'T', mR, mL 6..1 (patient's right = viewer's left), stim 'finger'|'trap'|'brow'|'', say, droop 'L'|'R'|'', torch, long (hair), arms? 'out' } */
  function eye(x, y, lv) {
    if (lv <= 1) return '<path class="np-ln" d="M' + (x - 8) + ' ' + y + 'q8 5 16 0"/>';
    var ry = lv >= 4 ? 5.6 : lv === 3 ? 3.6 : 1.8, yy = lv >= 4 ? y : y + 1.5;
    return '<ellipse class="np-ew" cx="' + x + '" cy="' + yy + '" rx="8" ry="' + ry + '"/><circle class="np-ir" cx="' + x + '" cy="' + yy + '" r="' + Math.min(4, ry) + '"/><circle cx="' + x + '" cy="' + yy + '" r="' + Math.min(1.9, ry * 0.6) + '" fill="#111"/>' +
      '<path class="np-ln" d="M' + (x - 9) + ' ' + (yy - ry + 1) + 'q9 ' + (lv >= 4 ? -4 : -1.5) + ' 18 0"/>';
  }
  // arm in viewer-left coordinates; mirrored for the other side
  function arm(m, tgt, out) {
    var P, hand = '', ex = '';
    if (out) P = [[114, 158], [72, 172], [30, 172]];
    else if (m === 6) { P = [[114, 158], [74, 186], [62, 132]]; hand = '<path class="np-fg" d="M59 122l-6-20M65 121l3-21"/>'; }
    else if (m === 5) P = tgt === 'trap' ? [[114, 158], [64, 190], [112, 132]] : tgt ? [[114, 158], [82, 122], [126, 72]] : [[114, 158], [72, 146], [112, 100]];   // hand to the shoulder mark | to the brow mark | up beside the face, clear of a tube
    else if (m === 4) { P = [[114, 158], [66, 178], [46, 138]]; ex = '<path class="np-mv" d="M30 176q-10 -18 -2 -40"/>'; }
    else if (m === 3) { P = [[114, 158], [104, 214], [142, 186]]; ex = '<path class="np-ten" d="M88 206l-10 4M92 220l-8 8"/>'; }
    else if (m === 2) { P = [[114, 158], [102, 210], [98, 256]]; ex = '<path class="np-ten" d="M86 184h-12M84 206h-12M82 228h-12"/>'; }
    else P = [[114, 158], [92, 208], [76, 252]];
    var h = P[2], s = '<path class="np-arm" d="M' + P[0] + 'L' + P[1] + 'L' + h + '"/><path class="np-slv" d="M' + P[0] + 'L' + [(P[0][0] * 0.45 + P[1][0] * 0.55).toFixed(1), (P[0][1] * 0.45 + P[1][1] * 0.55).toFixed(1)] + '"/>';
    if (m === 3 && !out) s += '<path class="np-hand" d="M' + h[0] + ' ' + h[1] + 'q12 2 10 18"/><circle class="np-fist" cx="' + (h[0] + 10) + '" cy="' + (h[1] + 18) + '" r="9"/>';
    else if (m === 2 && !out) s += '<path class="np-hand" d="M' + h[0] + ' ' + h[1] + 'q-2 12 -16 14"/><path class="np-fg" d="M84 268l-9 -1M86 273l-8 4"/>';
    else if (m === 4 && !out) s += '<circle class="np-fist" cx="' + h[0] + '" cy="' + h[1] + '" r="10"/>';
    else s += hand + '<circle class="np-fist" cx="' + h[0] + '" cy="' + h[1] + '" r="10"/>' + (m === 5 && !out ? '<path class="np-fg" d="M' + (h[0] + 6) + ' ' + (h[1] - 6) + 'l8 -8M' + (h[0] + 8) + ' ' + h[1] + 'l11 -4"/>' : '');
    return s + ex;
  }
  var STIM = { finger: [76, 252, 'Fingertip'], trap: [128, 146, 'Trapezius'], brow: [146, 64, 'Brow'] };
  function person(o, lbl) {
    var v = o.verbal, s = '';
    s += '<rect class="np-pil" x="78" y="16" width="164" height="118" rx="26"/>';
    s += '<path class="np-sk" d="M146 112h28v34h-28z"/>';
    s += '<path class="np-gown" d="M112 152Q130 142 146 140Q160 154 174 140Q190 142 208 152L214 290H106Z"/><path class="np-neckl" d="M146 140Q160 156 174 140"/>';
    s += '<path class="np-bl" d="M58 236H262a14 14 0 0 1 14 14V290H44V250a14 14 0 0 1 14 -14Z"/>';
    // head
    if (o.long) s += '<path class="np-hair" d="M120 74C116 18 204 18 200 74C200 100 210 122 204 134H176V100H144V134H116C110 122 120 100 120 74Z"/><path class="np-sk" d="M146 112h28v34h-28z"/>';
    s += '<ellipse class="np-sk" cx="125" cy="82" rx="6" ry="9"/><ellipse class="np-sk" cx="195" cy="82" rx="6" ry="9"/><ellipse class="np-sk np-face" cx="160" cy="78" rx="35" ry="43"/>' +
      '<path class="np-hair" d="M124 74C120 30 146 24 162 26C186 26 202 40 196 74C190 56 182 50 160 52C140 50 130 58 124 74Z"/>';
    s += eye(146, 78, o.eyes) + eye(174, 78, o.eyes);
    s += '<path class="np-ln" d="M137 66q9 -5 17 -1M166 65q9 -4 17 1"/><path class="np-ln" d="M160 82l-4 12h7"/>';
    // mouth
    if (v === 'T') s += '<path class="np-tube" d="M160 106L176 124L236 130"/><rect class="np-tape" x="138" y="100" width="44" height="7" rx="3"/>';
    else if (o.droop) s += '<path class="np-lip" d="' + (o.droop === 'L' ? 'M144 103Q158 109 178 111' : 'M142 111Q162 109 176 103') + '"/><path class="np-ln" d="' + (o.droop === 'L' ? 'M136 96q2 5 6 7' : 'M184 96q-2 5 -6 7') + '"/>';
    else if (v >= 2) s += '<ellipse class="np-lipo" cx="160" cy="106" rx="' + (v >= 3 ? 9 : 5) + '" ry="' + (v >= 3 ? 5 : 3.5) + '"/>';
    else s += '<path class="np-lip" d="M149 106h22"/>';
    // arms: patient's right on the viewer's left
    var atBrow = o.stim === 'brow' || o.stim === 'trap', lefty = atBrow && o.mL === 5 && o.mR !== 5;   // only the left arm localizes: press on the left side
    s += '<g class="np-aL" transform="translate(320 0) scale(-1 1)">' + arm(o.mL, lefty && o.stim, o.arms) + '</g><g class="np-aR">' + arm(o.mR, atBrow ? o.stim : !o.stim, o.arms) + '</g>';
    if (o.torch) s += '<path class="np-beam" d="M268 60L182 72V86L268 84Z"/><rect class="np-tor" x="266" y="58" width="44" height="28" rx="6"/>';
    if (o.stim && STIM[o.stim]) { var q = STIM[o.stim], qx = lefty ? 320 - q[0] : q[0]; s += '<g class="np-stim"><circle cx="' + qx + '" cy="' + q[1] + '" r="15"/><circle cx="' + qx + '" cy="' + q[1] + '" r="5"/></g>'; }
    if (o.say) { var L = o.say.split('|'), w = Math.max.apply(null, L.map(function (x) { return x.length; })) * 6.9 + 18; w = Math.min(w, 122); var x0 = 316 - w; s += '<g class="np-say"><path d="M' + (x0 + 8) + ' ' + (10 + L.length * 16) + 'L196 96L' + (x0 + 30) + ' ' + (10 + L.length * 16) + 'Z"/><rect x="' + x0 + '" y="4" width="' + w + '" height="' + (12 + L.length * 16) + '" rx="10"/>' + L.map(function (t, i) { return '<text x="' + (x0 + w / 2) + '" y="' + (22 + i * 16) + '" text-anchor="middle">' + esc(t) + '</text>'; }).join('') + '</g>'; }
    return '<svg class="np" viewBox="0 0 320 278" role="img" aria-label="' + esc(lbl || 'Patient in bed') + '">' + s + (o.extra || '') + '</svg>';
  }
  function thumb(m) {   // arms-only thumbnail for a motor score
    return '<svg class="np np-th" viewBox="22 26 276 250" aria-hidden="true"><path class="np-gown" d="M112 152Q160 138 208 152L214 276H106Z"/><path class="np-sk" d="M146 112h28v34h-28z"/><ellipse class="np-sk np-face" cx="160" cy="78" rx="35" ry="43"/>' +
      '<path class="np-hair" d="M124 74C120 30 146 24 162 26C186 26 202 40 196 74C190 56 182 50 160 52C140 50 130 58 124 74Z"/>' + (m === 5 ? '<g class="np-stim"><circle cx="146" cy="64" r="15"/></g>' : '') +
      (m === 6 || m === 5 ? '<g transform="translate(320 0) scale(-1 1)">' + arm(1) + '</g>' : '<g transform="translate(320 0) scale(-1 1)">' + arm(m) + '</g>') + arm(m, true) + '</svg>';
  }

  /* ------------------------------------------------------------ 1) nkcheck: 5 steps on the patient */
  function Check(host, data) {
    var D = data.nkcheck, cur = 0;
    host.classList.add('nk');
    host.innerHTML = '<div class="card nk-two"><figure class="nk-fig"></figure><div><div class="nk-tabs nk-t5" role="group" aria-label="Steps">' + D.steps.map(function (s, i) {
      return '<button type="button" class="nk-tb" data-i="' + i + '"><i>' + (i + 1) + '</i>' + esc(s.label) + '</button>';
    }).join('') + '</div><div class="nk-det" aria-live="polite"></div><div class="nk-nav"><button type="button" class="btn btn-ghost nk-prev">' + icon('left') + 'Prev</button><button type="button" class="btn nk-next"></button></div></div></div>';
    function paint() {
      var s = D.steps[cur];
      var pins = D.steps.map(function (q, i) { return '<g class="nk-pin' + (i === cur ? ' on' : '') + '" data-i="' + i + '"><circle class="hit" cx="' + q.pin[0] + '" cy="' + q.pin[1] + '" r="22"/><circle cx="' + q.pin[0] + '" cy="' + q.pin[1] + '" r="13"/><text x="' + q.pin[0] + '" y="' + (q.pin[1] + 5) + '" text-anchor="middle">' + (i + 1) + '</text></g>'; }).join('');
      $('.nk-fig', host).innerHTML = person(Object.assign({ extra: pins }, s.fig), 'Patient in bed. Step ' + (cur + 1) + ': ' + s.title);
      $$('.nk-pin', host).forEach(function (p) { p.addEventListener('click', function () { go(+p.dataset.i); }); });
      $$('.nk-tb', host).forEach(function (b, i) { b.setAttribute('aria-pressed', i === cur ? 'true' : 'false'); });
      $('.nk-det', host).innerHTML = '<h3>' + (cur + 1) + '. ' + esc(s.title) + '</h3><p class="nk-l">' + icon('hand') + '<span><b>Do:</b> ' + s.ask + '</span></p><p class="nk-l">' + icon('eye') + '<span><b>Look for:</b> ' + s.look + '</span></p><p class="nk-chart">' + icon('list') + '<span><b>Chart:</b> ' + esc(s.chart) + '</span></p>';
      $('.nk-prev', host).disabled = cur === 0;
      $('.nk-next', host).innerHTML = cur === D.steps.length - 1 ? 'Start over' + icon('refresh') : 'Next' + icon('right');
    }
    function go(i) { cur = clamp(i, 0, D.steps.length - 1); paint(); }
    $$('.nk-tb', host).forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.i); }); });
    $('.nk-prev', host).addEventListener('click', function () { go(cur - 1); if (!cur) $('.nk-next', host).focus(); });
    $('.nk-next', host).addEventListener('click', function () { go(cur === D.steps.length - 1 ? 0 : cur + 1); });
    paint();
  }

  /* ------------------------------------------------------------ 2) nkgcs */
  function gcs(e, v, mr, ml) { var m = Math.max(mr, ml), t = v === 'T'; return { e: e, v: v, m: m, total: e + m + (t ? 0 : v), text: (e + m + (t ? 0 : v)) + (t ? 'T' : ''), parts: 'E' + e + ' V' + v + ' M' + m }; }
  function Gcs(host, data) {
    var D = data.nkgcs, st, mode = 'learn', side = 'both', ci = 0, pick, checked, right = 0, tip, tkey;
    var SAY = {}; D.verbal.forEach(function (x) { SAY[x.v] = x.say || ''; });
    host.classList.add('nk', 'nkg');
    host.innerHTML = '<div class="nk-seg" role="group" aria-label="Mode"><button type="button" data-m="learn">Learn the scale</button><button type="button" data-m="game">Score ' + D.cases.length + ' patients</button></div>' +
      '<div class="card nk-two"><div><p class="nkg-clue" aria-live="polite"></p><figure class="nk-fig"></figure><div class="nkg-tot" aria-live="polite"></div></div><div class="nkg-in">' +
      '<div class="nkg-r"><h4>Eyes <small>E</small></h4><div class="nkg-o nkg-4" data-k="e">' + D.eyes.map(function (x) { return '<button type="button" data-v="' + x.v + '"><b>' + x.v + '</b>' + esc(x.label) + '</button>'; }).join('') + '</div></div>' +
      '<div class="nkg-r"><h4>Verbal <small>V</small></h4><div class="nkg-o nkg-3" data-k="v">' + D.verbal.map(function (x) { return '<button type="button" data-v="' + x.v + '"><b>' + x.v + '</b>' + esc(x.label) + '</button>'; }).join('') + '</div></div>' +
      '<div class="nkg-r"><h4>Motor <small>M</small><span class="nkg-side" role="group" aria-label="Which arm to set"><button type="button" data-s="both">Both arms</button><button type="button" data-s="r">Right</button><button type="button" data-s="l">Left</button></span></h4><div class="nkg-o nkg-3 nkg-m" data-k="m">' + D.motor.map(function (x) { return '<button type="button" data-v="' + x.v + '">' + thumb(x.v) + '<span><b>' + x.v + '</b>' + esc(x.label) + '</span></button>'; }).join('') + '</div></div>' +
      '<div class="nkg-tip" aria-live="polite"></div></div></div>' +
      '<div class="card nkg-st"><h4>' + icon('hand') + 'No response? Step up slowly</h4><div class="nkg-ss" role="group" aria-label="Stimulus ladder">' + D.stims.map(function (x, i) { return '<button type="button" data-id="' + x.id + '"><i>' + (i + 1) + '</i>' + esc(x.label) + '</button>'; }).join('') + '</div><p class="nkg-sx" aria-live="polite"></p></div>';
    var clue = $('.nkg-clue', host), tot = $('.nkg-tot', host);
    function item(k, v) { return { e: D.eyes, v: D.verbal, m: D.motor }[k].filter(function (x) { return String(x.v) === String(v); })[0]; }
    function draw() {
      var c = mode === 'game' ? D.cases[ci] : null, o = c ? { eyes: c.eyes, verbal: c.verbal, mR: c.mR, mL: c.mL, stim: c.stim, long: c.long, say: SAY[c.verbal] } : { eyes: st.e, verbal: st.v, mR: st.mr, mL: st.ml, stim: st.stim, say: SAY[st.v] };
      $('.nk-fig', host).innerHTML = person(o, c ? 'Practice patient: read the description, then score' : 'Patient showing eyes ' + st.e + ', verbal ' + st.v + ', motor right ' + st.mr + ', left ' + st.ml);
    }
    function paint() {
      pressed($$('.nk-seg button', host), function (b) { return b.dataset.m === mode; });
      $('.nkg-side', host).hidden = mode === 'game'; $('.nkg-st', host).hidden = mode === 'game';
      pressed($$('.nkg-side button', host), function (b) { return b.dataset.s === side; });
      $$('.nkg-o', host).forEach(function (g) {
        var k = g.dataset.k;
        $$('button', g).forEach(function (b) {
          var v = b.dataset.v, on, c = D.cases[ci];
          if (mode === 'learn') on = k === 'm' ? (side === 'l' ? String(st.ml) === v : side === 'r' ? String(st.mr) === v : String(st.mr) === v || String(st.ml) === v) : String(st[k]) === v;
          else on = String(pick[k]) === v;
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
          var ans = mode === 'game' && checked ? String(k === 'e' ? c.eyes : k === 'v' ? c.verbal : Math.max(c.mR, c.mL)) : null;
          b.classList.toggle('ok', ans === v); b.classList.toggle('no', !!ans && on && ans !== v); b.disabled = !!ans;
        });
      });
      if (mode === 'learn') {
        var g = gcs(st.e, st.v, st.mr, st.ml), dif = st.mr !== st.ml;
        clue.hidden = true;
        tot.className = 'nkg-tot' + (g.total <= 8 ? ' low' : g.total <= 12 ? ' mid' : '');
        tot.innerHTML = '<span class="nkg-n">' + g.text + '</span><span><b>' + g.parts + '</b><small>' + (dif ? 'Arms differ: score the better arm (M' + g.m + '), chart both: right M' + st.mr + ', left M' + st.ml + '.' : st.v === 'T' ? 'T = tube. The most an intubated patient can score is 10T.' : g.total <= 8 ? '8 or less: can this patient protect the airway? Call.' : 'Chart the parts, not only the total.') + '</small></span>';
        $('.nkg-tip', host).innerHTML = '<b>' + esc(tip.label) + ':</b> ' + tip.tip;
      } else {
        var cs = D.cases[ci], n = gcs(cs.eyes, cs.verbal, cs.mR, cs.mL), all = pick.e && pick.v && pick.m;
        clue.hidden = false; clue.innerHTML = '<b>Patient ' + (ci + 1) + ' of ' + D.cases.length + ': ' + esc(cs.who) + '.</b> ' + cs.clue;
        tot.className = 'nkg-tot game';
        if (!checked) { tot.innerHTML = '<span><b>Tap one E, one V and one M.</b><small>Then check your score.</small></span><button type="button" class="btn nkg-chk"' + (all ? '' : ' disabled') + '>Check</button>'; $('.nkg-tip', host).innerHTML = ''; }
        else {
          var last = ci === D.cases.length - 1, ok = String(pick.e) === String(cs.eyes) && String(pick.v) === String(cs.verbal) && String(pick.m) === String(n.m);
          tot.innerHTML = '<span class="nkg-n">' + n.text + '</span><span><b>' + (ok ? 'Right: ' : 'Answer: ') + n.parts + '</b><small>' + right + ' right so far</small></span><button type="button" class="btn nkg-nx">' + (last ? 'Start again' + icon('refresh') : 'Next' + icon('right')) + '</button>';
          $('.nkg-tip', host).innerHTML = cs.why + (last ? ' <b>Done: ' + right + ' of ' + D.cases.length + ' right.</b>' : '');
        }
        var b1 = $('.nkg-chk', host), b2 = $('.nkg-nx', host);
        if (b1) b1.addEventListener('click', function () { checked = true; if (String(pick.e) === String(cs.eyes) && String(pick.v) === String(cs.verbal) && String(pick.m) === String(n.m)) right += 1; paint(); $('.nkg-nx', host).focus({ preventScroll: true }); });
        if (b2) b2.addEventListener('click', function () { if (ci === D.cases.length - 1) { ci = 0; right = 0; } else ci += 1; pick = {}; checked = false; paint(); clue.scrollIntoView({ block: 'center', behavior: U.reduced() ? 'auto' : 'smooth' }); });
      }
      draw();
    }
    $$('.nkg-o button', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.parentNode.dataset.k, v = b.dataset.v === 'T' ? 'T' : +b.dataset.v;
        if (mode === 'game') { pick[k] = v; paint(); return; }
        if (k === 'm') { if (side !== 'l') st.mr = v; if (side !== 'r') st.ml = v; st.stim = v === 6 ? '' : v === 5 ? 'brow' : 'trap'; } else st[k] = v;
        tip = item(k, v); stimPaint(); paint();
      });
    });
    $$('.nkg-side button', host).forEach(function (b) { b.addEventListener('click', function () { side = b.dataset.s; paint(); }); });
    $$('.nk-seg button', host).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; ci = 0; right = 0; pick = {}; checked = false; paint(); }); });
    function stimPaint() { pressed($$('.nkg-ss button', host), function (b) { return b.dataset.id === tkey; }); var x = D.stims.filter(function (q) { return q.id === tkey; })[0]; $('.nkg-sx', host).innerHTML = x.tip; }
    $$('.nkg-ss button', host).forEach(function (b) { b.addEventListener('click', function () { tkey = b.dataset.id; st.stim = STIM[tkey] ? tkey : ''; stimPaint(); paint(); }); });
    st = { e: 4, v: 5, mr: 6, ml: 6, stim: '' }; pick = {}; tip = item('m', 6); tkey = D.stims[0].id;
    stimPaint(); paint();
  }

  /* ------------------------------------------------------------ 3) nkpupil */
  var RX = { brisk: 'Brisk', slow: 'Sluggish', fixed: 'Fixed' };
  function readPupils(r, l) {   // r, l = {mm, rx, shape, lid}
    var d = Math.abs(r.mm - l.mm), big = r.mm > l.mm ? r : l, small = big === r ? l : r, bs = big === r ? 'Right' : 'Left', ss = big === r ? 'Left' : 'Right', fx = (r.rx === 'fixed') + (l.rx === 'fixed'), lo = Math.min(r.mm, l.mm), hi = Math.max(r.mm, l.mm);
    var CALL = 'Call now (rapid response or stroke / neuro alert). ';
    if (hi < 2) return ['severe', 'Pinpoint, both sides', 'Think opioids or a bleed in the pons (brainstem).', 'Breathing first: rate, SpO₂, airway. Check the drug list and glucose. Naloxone per order if opioids fit. No opioid reason? ' + CALL, 'A tiny pupil may still react: use a magnifier or pupillometer.'];
    if (fx === 2 && lo >= 6.5) return ['critical', 'Both large and fixed', 'Late brain herniation, severe lack of oxygen, or a drug (atropine).', 'Airway, breathing, pulse. ' + CALL + 'Tell the team about any atropine or eye drops.'];
    if (fx === 2 && hi < 4 && d <= 1) return ['critical', 'Small, no reaction seen', 'Think opioids or a bleed in the pons (brainstem). A tiny reaction is easy to miss.', 'Breathing first: rate, SpO₂, airway. Naloxone per order if opioids fit. ' + CALL + 'Recheck with a magnifier or pupillometer.'];
    if (fx === 2) return ['critical', d > 1 ? 'Unequal and both fixed' : 'Midposition and fixed', 'Midbrain damage: a late sign of herniation.', CALL + 'Airway, HOB 30°, neck straight. Prepare for CT.'];
    if (big.rx === 'fixed' && d >= 1 && hi >= 4) return ['critical', bs + ' pupil "blown"', 'Pressure on the 3rd cranial nerve: herniation until proven otherwise. Usually the same side as the brain swelling.', CALL + 'Airway, HOB 30°, neck straight, glucose, prepare for CT. Do not wait for the next check.'];
    if (fx === 1) return ['critical', (r.rx === 'fixed' ? 'Right' : 'Left') + ' pupil does not react', 'New loss of a light reflex is an emergency, even when the sizes look close.', CALL + 'Compare with the last charted size and ask about eye drops or an artificial eye.'];
    if (d >= 1 && big.rx === 'slow') return ['critical', bs + ' pupil bigger and slow', 'Often the stage before a blown pupil.', CALL + 'Full neuro check, airway, HOB 30°, neck straight.'];
    if (d >= 0.5 && d <= 2 && small.lid) return ['severe', 'Horner pattern, ' + ss.toLowerCase() + ' side', 'Small pupil + droopy lid = the sympathetic nerve on that side. Think neck artery tear, neck line or surgery, chest or brainstem.', 'New? Call now. With neck pain, headache or any deficit: stroke alert.'];
    if (big.lid && d >= 0.5) return ['critical', bs + ': big pupil + droopy lid', 'Points to the 3rd cranial nerve: aneurysm or pressure on the nerve.', CALL + 'Ask about sudden headache.'];
    if (r.shape === 'oval' || l.shape === 'oval') return ['severe', 'Oval pupil', 'Can be an early sign of rising brain pressure.', 'New? Call, and do a full neuro check now.'];
    if (d > 1) return ['severe', 'Unequal by more than 1 mm', 'New = an emergency until explained.', CALL + 'Full neuro check. Compare with the last charted size.'];
    if (r.rx === 'slow' || l.rx === 'slow') return ['severe', 'Sluggish', 'Early warning of rising pressure. Also cold, sedation, or a small pupil that is hard to see.', 'Recheck in a dim room with a bright light. New? Do a full check and call.'];
    if (d >= 0.5) return ['moderate', 'Slightly unequal, both brisk', 'About 1 to 2 in 10 healthy people have this (about 1 mm or less).', 'Is it old? Check the chart, family, ID photo. New or not sure: full check and call.'];
    if (r.lid || l.lid) return ['moderate', 'Droopy lid, equal pupils', 'Old, swollen, sleepy, or a nerve problem.', 'New? Full check, then call.'];
    if (r.shape === 'odd' || l.shape === 'odd') return ['mild', 'Irregular shape', 'Often old eye surgery or injury.', 'Confirm in the history and chart it as the baseline.'];
    if (hi < 2.5) return ['mild', 'Small, equal, reactive', 'Bright room, age, opioids or sedation.', 'Dim the light, check sedation and breathing rate, chart it.'];
    if (lo > 5) return ['mild', 'Large, equal, reactive', 'Dark room, pain, fear, stimulants, atropine-type drugs.', 'Look at the light and the drug list. Watch for change.'];
    return ['normal', 'Normal', 'Equal, round, brisk. In normal room light most are about 2 to 5 mm.', 'Chart the number for each eye, not "PERRL" alone.'];
  }
  function eyeSVG(q, side) {
    var id = uid('ey'), k = 7.6, r = q.mm * k / 2;
    var p = q.shape === 'oval' ? '<ellipse class="nkp-p" cx="80" cy="60" rx="' + (r * 0.72) + '" ry="' + r + '"/>' : q.shape === 'odd' ? '<path class="nkp-p" transform="translate(80 60) scale(' + r + ')" d="M-1 0C-1 -.6 -.55 -1 0 -1C.5 -1 .5 -.72 .8 -.62C1.1 -.4 1 .3 .85 .55C.6 .95 .2 1 -.1 .85C-.3 .72 -.6 .9 -.8 .62C-.95 .4 -1 .2 -1 0Z"/>' : '<circle class="nkp-p" cx="80" cy="60" r="' + r + '"/>';
    return '<svg viewBox="0 0 160 112" role="img" aria-label="' + side + ' eye, pupil ' + q.mm + ' mm"><defs><clipPath id="' + id + '"><path d="M4 62Q80 ' + (q.lid ? 22 : -18) + ' 156 62Q80 128 4 62Z"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect width="160" height="112" fill="#fff"/><circle cx="80" cy="60" r="41" fill="#7a9bb5"/><circle cx="80" cy="60" r="41" fill="none" stroke="#3f5e78" stroke-width="3"/><g class="nkp-g">' + p + '</g><circle cx="92" cy="46" r="4" fill="#fff" opacity=".9"/></g>' +
      '<path class="nkp-lid" d="M4 62Q80 ' + (q.lid ? 22 : -18) + ' 156 62Q80 128 4 62Z"/></svg>';
  }
  function Pupil(host, data) {
    var D = data.nkpupil, st, pi = 0, note = '';
    host.classList.add('nk', 'nkp');
    function col(k, name) {
      var i = uid('pm');
      return '<div class="nkp-c" data-e="' + k + '"><h4>' + name + ' eye</h4><div class="nkp-eye"></div><label for="' + i + '"><output></output></label><input type="range" class="rng-neu" id="' + i + '" min="1" max="9" step="0.5" aria-label="' + name + ' pupil size in millimeters">' +
        '<div class="nkp-rx" role="group" aria-label="' + name + ' reaction">' + Object.keys(RX).map(function (r) { return '<button type="button" data-rx="' + r + '">' + RX[r] + '</button>'; }).join('') + '</div>' +
        '<div class="nkp-x"><button type="button" class="nkp-sh"></button><button type="button" class="nkp-ld">Lid droop</button></div></div>';
    }
    host.innerHTML = '<div class="nkp-pre" role="group" aria-label="Patterns">' + D.presets.map(function (p, i) {
      function mini(x, q) { return '<circle cx="' + x + '" cy="17" r="14" fill="#7a9bb5"/><circle cx="' + x + '" cy="17" r="' + (q[0] * 1.35) + '" fill="#111"/>' + (q[3] ? '<path d="M' + (x - 14.5) + ' 14A14.8 14.8 0 0 1 ' + (x + 14.5) + ' 14Q' + x + ' 9 ' + (x - 14.5) + ' 14Z" fill="#e2b48d"/>' : ''); }
      return '<button type="button" data-i="' + i + '"><svg viewBox="0 0 72 34" aria-hidden="true">' + mini(18, p.r) + mini(54, p.l) + '</svg><span>' + esc(p.label) + '</span></button>';
    }).join('') + '</div><div class="card nk-two"><div><div class="nkp-g2">' + col('r', 'Right') + col('l', 'Left') + '</div><button type="button" class="btn nkp-light">' + icon('torch') + 'Shine the light</button></div><div><div class="nkp-out" aria-live="polite"></div></div></div>' +
      '<div class="card nkp-dr"><h4>' + icon('syringe') + 'Is it a drug?</h4><div class="nkp-dl">' + D.drugs.map(function (x) { return '<p>' + icon(x.icon) + '<span><b>' + esc(x.label) + '</b> ' + x.text + '</span></p>'; }).join('') + '</div></div>';
    function eyes() { ['r', 'l'].forEach(function (k) { $('.nkp-c[data-e="' + k + '"] .nkp-eye', host).innerHTML = eyeSVG(st[k], k === 'r' ? 'Right' : 'Left'); }); }
    function paint() {
      eyes();
      ['r', 'l'].forEach(function (k) {
        var c = $('.nkp-c[data-e="' + k + '"]', host), q = st[k];
        $('output', c).textContent = q.mm + ' mm'; $('input', c).value = q.mm;
        pressed($$('.nkp-rx button', c), function (b) { return b.dataset.rx === q.rx; });
        $('.nkp-sh', c).innerHTML = '<span class="sr-only">Shape: </span>' + { round: 'Round', oval: 'Oval', odd: 'Irregular' }[q.shape] + icon('refresh');
        $('.nkp-ld', c).setAttribute('aria-pressed', q.lid ? 'true' : 'false');
      });
      pressed($$('.nkp-pre button', host), function (b) { return +b.dataset.i === pi; });
      var o = readPupils(st.r, st.l), out = $('.nkp-out', host);
      out.setAttribute('style', sevVars(o[0]));
      out.innerHTML = '<h3>' + esc(o[1]) + '</h3><p>' + esc(o[2]) + '</p><p class="nkp-do"><b>Do now:</b> ' + esc(o[3]) + '</p>' + (note ? '<p class="nkp-note">' + note + '</p>' : o[4] ? '<p class="fine">' + esc(o[4]) + '</p>' : '');
    }
    function own() { pi = -1; note = ''; paint(); }
    function load(i) { var p = D.presets[i]; function q(a) { return { mm: a[0], rx: a[1], shape: a[2] || 'round', lid: !!a[3] }; } pi = i; st = { r: q(p.r), l: q(p.l) }; note = p.note || ''; paint(); }
    $$('.nkp-pre button', host).forEach(function (b) { b.addEventListener('click', function () { load(+b.dataset.i); }); });
    $$('.nkp-c', host).forEach(function (c) {
      var k = c.dataset.e;
      $('input', c).addEventListener('input', function () { st[k].mm = +this.value; own(); });
      $$('.nkp-rx button', c).forEach(function (b) { b.addEventListener('click', function () { st[k].rx = b.dataset.rx; own(); }); });
      $('.nkp-sh', c).addEventListener('click', function () { var o = ['round', 'oval', 'odd']; st[k].shape = o[(o.indexOf(st[k].shape) + 1) % 3]; own(); });
      $('.nkp-ld', c).addEventListener('click', function () { st[k].lid = !st[k].lid; own(); });
    });
    $('.nkp-light', host).addEventListener('click', function () {
      eyes();
      ['r', 'l'].forEach(function (k) { var g = $('.nkp-c[data-e="' + k + '"] .nkp-g', host); void g.getBoundingClientRect(); g.classList.add('lit-' + st[k].rx); });
      host.classList.add('lit'); setTimeout(function () { host.classList.remove('lit'); }, 2200);
    });
    load(0);
  }

  /* ------------------------------------------------------------ 4) nkmotor */
  function readMotor(g) {   // g = {ra, la, rl, ll}
    var ks = ['ra', 'la', 'rl', 'll'], N = { ra: 'right arm', la: 'left arm', rl: 'right leg', ll: 'left leg' }, weak = ks.filter(function (k) { return g[k] < 5; });
    if (!weak.length) return ['normal', 'Strong and equal', 'Chart it as 5/5 for each limb.'];
    var arms = Math.min(g.ra, g.la) < 5, legs = Math.min(g.rl, g.ll) < 5, R = g.ra + g.rl, L = g.la + g.ll;
    if (weak.length === 1) return ['severe', 'One weak limb: ' + N[weak[0]], 'New? Think stroke first, then cord, nerve or no blood flow. Check the pulse, color and warmth too. Call.'];
    if (!arms) return ['critical', 'Both legs weak, arms strong', 'Think spinal cord. Check the feeling level and the bladder. Keep the spine still if injury is possible. Call now.'];
    if (weak.length === 2 && ((g.ra < 5 && g.rl < 5) || (g.la < 5 && g.ll < 5))) { var s = R < L ? ['Right', 'left'] : ['Left', 'right']; return ['critical', s[0] + ' side weak', 'Think the ' + s[1] + ' side of the brain. New = stroke alert. Glucose, last known well, call now.']; }
    if (!legs) return ['critical', 'Both arms weak, legs strong', 'Think neck (cervical cord). Watch the breathing. Call now.'];
    if (weak.length === 4 && Math.abs(g.ra - g.la) <= 1 && Math.abs(g.rl - g.ll) <= 1 && Math.abs(R - L) < 2) return ['critical', 'All four weak', 'Think neck cord, brainstem, sedation, paralytic, or weakness from critical illness. Watch the breathing. New = call now.'];
    if (Math.abs(R - L) >= 2) { var q = R < L ? 'Right' : 'Left'; return ['critical', q + ' side weaker', 'Uneven = brain until proven otherwise. New = stroke alert. Call now.']; }
    return ['severe', 'Mixed pattern', 'Compare with the last check, limb by limb. Weak on both sides? Think spinal cord too. Any new drop: call now.'];
  }
  var GC = ['#c92a2a', '#d9480f', '#e8590c', '#f08c00', '#d9a400', '#2f9e44'];
  function Motor(host, data) {
    var D = data.nkmotor, g = { ra: 5, la: 5, rl: 5, ll: 5 }, cur = 'la', drift = false, N = { ra: 'Right arm', la: 'Left arm', rl: 'Right leg', ll: 'Left leg' };
    host.classList.add('nk', 'nkm');
    host.innerHTML = '<div class="card nk-two"><div><p class="nk-hint">Tap a limb, then its strength.</p><div class="nkm-top"><svg class="nkm-b" viewBox="0 0 160 220" role="group" aria-label="Body: pick a limb"><circle cx="80" cy="26" r="19" class="nkm-h"/><rect x="56" y="50" width="48" height="76" rx="14" class="nkm-h"/>' +
      '<text class="nkm-s" x="14" y="26">Right</text><text class="nkm-s" x="122" y="26">Left</text>' +
      [['ra', 'M52 62L26 122', 26, 122, 0, 50, 56, 78], ['la', 'M108 62L134 122', 134, 122, 104, 50, 56, 78], ['rl', 'M68 130L60 206', 60, 200, 30, 128, 50, 92], ['ll', 'M92 130L100 206', 100, 200, 80, 128, 50, 92]].map(function (q) {
        return '<g class="nkm-l" data-k="' + q[0] + '" tabindex="0" role="button" aria-label="' + N[q[0]] + '"><rect class="nkm-hit" x="' + q[4] + '" y="' + q[5] + '" width="' + q[6] + '" height="' + q[7] + '"/><path d="' + q[1] + '"/><circle cx="' + q[2] + '" cy="' + q[3] + '" r="14"/><text x="' + q[2] + '" y="' + (q[3] + 6) + '" text-anchor="middle"></text></g>';
      }).join('') + '</svg><div class="nkm-g" role="group" aria-label="Strength">' + [5, 4, 3, 2, 1, 0].map(function (n) { return '<button type="button" data-n="' + n + '" style="--c:' + GC[n] + '"><b>' + n + '</b>' + esc(D.grades[n]) + '</button>'; }).join('') + '</div></div><div class="nkm-out" aria-live="polite"></div></div>' +
      '<div class="nkm-d"><h4>Drift test: 10 seconds, eyes closed</h4><svg viewBox="0 0 300 166" role="img" aria-label="Arms held out, palms up"><circle cx="150" cy="42" r="22" class="nkm-sk"/><path class="np-ln" d="M138 42q5 3 9 0M153 42q5 3 9 0M144 53h12"/><rect x="124" y="66" width="52" height="100" rx="14" class="nkm-gw"/>' +
      '<path class="nkm-a" d="M126 84L30 84"/><circle class="nkm-hd" cx="26" cy="84" r="10"/><g class="nkm-dr"><path class="nkm-a" d="M174 84L270 84"/><circle class="nkm-hd" cx="274" cy="84" r="10"/><path class="nkm-turn" d="M286 70q12 14 0 28"/></g><text class="nkm-s" x="22" y="64">palm up</text><text class="nkm-s nkm-dl" x="224" y="64">palm up</text></svg>' +
      '<button type="button" class="btn btn-ghost nkm-db" aria-pressed="false"></button><p class="nkm-dt" aria-live="polite"></p></div></div>';
    function paint() {
      $$('.nkm-l', host).forEach(function (l) { var k = l.dataset.k; l.style.setProperty('--c', GC[g[k]]); l.classList.toggle('on', k === cur); l.setAttribute('aria-pressed', k === cur ? 'true' : 'false'); l.setAttribute('aria-label', N[k] + ', strength ' + g[k] + ' of 5'); $('text', l).textContent = g[k]; });
      pressed($$('.nkm-g button', host), function (b) { return +b.dataset.n === g[cur]; });
      var o = readMotor(g), out = $('.nkm-out', host); out.setAttribute('style', sevVars(o[0])); out.innerHTML = '<b>' + esc(o[1]) + '</b> ' + esc(o[2]);
      host.classList.toggle('drift', drift);
      $('.nkm-d > svg', host).setAttribute('aria-label', drift ? 'Left palm turns in and the left arm sinks' : 'Arms held out, palms up');
      $('.nkm-dl', host).textContent = drift ? 'turns, sinks' : 'palm up';
      $('.nkm-db', host).innerHTML = icon('refresh') + (drift ? 'Show normal' : 'Show drift'); $('.nkm-db', host).setAttribute('aria-pressed', drift ? 'true' : 'false');
      $('.nkm-dt', host).innerHTML = drift ? '<b>Left arm drifts:</b> the palm turns in and the arm sinks. It finds mild weakness that a hand squeeze misses. New = call.' : '<b>Normal:</b> both arms stay up, palms stay up. In bed: hold the arms at 45°.';
    }
    $$('.nkm-l', host).forEach(function (l) { function f() { cur = l.dataset.k; paint(); } l.addEventListener('click', f); l.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); });
    $$('.nkm-g button', host).forEach(function (b) { b.addEventListener('click', function () { g[cur] = +b.dataset.n; paint(); }); });
    $('.nkm-db', host).addEventListener('click', function () { drift = !drift; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 5) nklkw, nknihss, nkfreq */
  function Lkw(host, data) {
    var D = data.nklkw;
    host.classList.add('nk');
    host.innerHTML = '<div class="card nkl"><h3>' + icon('clock') + esc(D.title) + '</h3><p>' + D.intro + '</p><ol>' + D.events.map(function (e, i) { return '<li><button type="button" data-i="' + i + '"><b>' + esc(e.time) + '</b><span>' + esc(e.text) + '</span></button></li>'; }).join('') + '</ol><p class="nkl-fb" aria-live="polite"></p></div>';
    $$('button', host).forEach(function (b) { b.addEventListener('click', function () { var e = D.events[+b.dataset.i]; $$('button', host).forEach(function (x) { x.classList.remove('ok', 'no'); }); b.classList.add(e.ok ? 'ok' : 'no'); $('.nkl-fb', host).className = 'nkl-fb ' + (e.ok ? 'ok' : 'no'); $('.nkl-fb', host).innerHTML = icon(e.ok ? 'check' : 'x') + '<span>' + e.why + '</span>'; }); });
  }
  function Nihss(host, data) {
    var D = data.nknihss, i, ans, sum, hits;
    host.classList.add('nk');
    host.innerHTML = '<div class="card nkn"><p class="nkn-in">' + D.intro + '</p><div class="nkn-dots" role="group" aria-label="Items">' + D.items.map(function (x, n) { return '<button type="button" data-i="' + n + '" aria-label="' + esc(x.n + ' ' + x.label) + '">' + esc(x.n) + '</button>'; }).join('') + '</div><div class="nkn-b" aria-live="polite"></div></div>';
    function calc() { sum = 0; hits = 0; ans.forEach(function (a, n) { if (a != null) { sum += D.items[n].score; if (a === D.items[n].score) hits += 1; } }); }
    function paint() {
      calc();
      $$('.nkn-dots button', host).forEach(function (b, n) { b.classList.toggle('done', ans[n] != null); b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); });
      var body = $('.nkn-b', host), n, bt = '';
      if (i >= D.items.length) {
        var all = ans.every(function (a) { return a != null; });
        body.innerHTML = '<h3>Total: ' + sum + ' of ' + D.items.reduce(function (t, x) { return t + x.max; }, 0) + '</h3><p>' + (all ? 'You matched ' + hits + ' of ' + D.items.length + ' items. ' + D.end : 'Some items are not scored yet: tap an open number above.') + '</p><button type="button" class="btn btn-ghost nkn-re">' + icon('refresh') + 'Start over</button>';
        $('.nkn-re', host).addEventListener('click', reset); return;
      }
      var x = D.items[i], a = ans[i];
      for (n = 0; n <= x.max; n++) bt += '<button type="button" data-n="' + n + '"' + (a != null ? ' disabled' : '') + ' class="' + (a != null && n === x.score ? 'ok' : a === n ? 'no' : '') + '">' + n + '</button>';
      body.innerHTML = '<div class="nkn-h"><h3>' + esc(x.n) + '. ' + esc(x.label) + '</h3><span>Total <b>' + sum + '</b></span></div><p class="nk-l">' + icon('hand') + '<span><b>Test:</b> ' + x.test + '</span></p><p class="nk-l nkn-f">' + icon('user') + '<span><b>He</b> ' + x.find + '</span></p><div class="nkn-s" role="group" aria-label="Score">' + bt + '</div>' +
        '<p class="nkn-w">' + (a != null ? (a === x.score ? '<b>Right.</b> ' : '<b>Score ' + x.score + '.</b> ') + x.why : 'Tap a score: 0 = normal, ' + x.max + ' = worst.') + '</p><div class="nk-nav"><button type="button" class="btn btn-ghost nkn-p"' + (i ? '' : ' disabled') + '>' + icon('left') + 'Prev</button><button type="button" class="btn nkn-x">' + (i === D.items.length - 1 ? 'Total' : 'Next') + icon('right') + '</button></div>';
      $$('.nkn-s button', host).forEach(function (b) { b.addEventListener('click', function () { ans[i] = +b.dataset.n; paint(); $('.nkn-x', host).focus({ preventScroll: true }); }); });
      $('.nkn-p', host).addEventListener('click', function () { i -= 1; paint(); });
      $('.nkn-x', host).addEventListener('click', function () { i += 1; paint(); });
    }
    function reset() { i = 0; ans = D.items.map(function () { return null; }); paint(); }
    $$('.nkn-dots button', host).forEach(function (b) { b.addEventListener('click', function () { i = +b.dataset.i; paint(); }); });
    reset();
  }
  function Freq(host, data) {
    var D = data.nkfreq, tot = D.segs.reduce(function (t, s) { return t + s.n; }, 0);
    host.classList.add('nk');
    host.innerHTML = '<div class="card nkf"><h3>' + icon('clock') + esc(D.title) + '</h3><p>' + D.intro + '</p><div class="nkf-b">' + D.segs.map(function (s, i) {
      var t = ''; for (var k = 0; k < s.n; k++) t += '<i></i>';
      return '<div class="nkf-s nkf-' + i + '"><b>' + esc(s.every) + '</b><small>' + esc(s.label) + '</small><span aria-hidden="true">' + t + '</span><em>' + s.n + ' checks</em></div>';
    }).join('') + '</div><p class="nkf-t"><b>' + tot + ' checks in 24 hours.</b> ' + D.note + '</p></div>';
  }

  /* ------------------------------------------------------------ 6) nksed */
  function Sed(host, data) {
    var D = data.nksed, L = { y: ['check', 'Yes'], p: ['info', 'Partly'], n: ['x', 'No'] };
    host.classList.add('nk');
    host.innerHTML = '<div class="card nks"><p class="nk-hint">Can you still trust it? Tap a row for the reason.</p><div class="nks-t"><div class="nks-r nks-h"><span></span>' + D.cols.map(function (c) { return '<b>' + esc(c) + '</b>'; }).join('') + '</div>' + D.rows.map(function (r, i) {
      return '<button type="button" class="nks-r" data-i="' + i + '" aria-expanded="false"><span>' + icon(r.icon) + esc(r.label) + '</span>' + r.cells.map(function (c) { return '<i class="c-' + c + '">' + icon(L[c][0]) + '<em>' + L[c][1] + '</em></i>'; }).join('') + '</button><p class="nks-w" hidden>' + r.why + '</p>';
    }).join('') + '</div><div class="nks-hold">' + icon('warn') + '<span><b>' + esc(D.hold.title) + '</b> ' + D.hold.text + '</span></div></div>';
    $$('button.nks-r', host).forEach(function (b) { b.addEventListener('click', function () { var on = b.getAttribute('aria-expanded') !== 'true'; $$('button.nks-r', host).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); x.nextElementSibling.hidden = true; }); b.setAttribute('aria-expanded', on ? 'true' : 'false'); b.nextElementSibling.hidden = !on; }); });
  }

  /* ------------------------------------------------------------ 7) nkcord */
  function Cord(host, data) {
    var D = data.nkcord, cur = D.start || 0, id = uid('cd');
    host.classList.add('nk');
    host.innerHTML = '<div class="card nkc"><p>' + D.intro + '</p><div class="nkc-g"><figure class="nkc-f"></figure><div><div class="nkc-l" role="group" aria-label="Injury level">' + D.levels.map(function (l, i) { return '<button type="button" data-i="' + i + '">' + esc(l.id) + '</button>'; }).join('') + '</div><div class="nkc-d" aria-live="polite"></div></div></div></div>';
    var trunk = '<circle cx="80" cy="24" r="18"/><path d="M72 40H88V54H72Z"/><path d="M52 52H108L110 88L108 150L106 256H86L80 168L74 256H54L52 150L50 88Z"/>',
      arms = '<path d="M53 52Q42 54 38 66L16 132L28 138L52 90ZM107 52Q118 54 122 66L144 132L132 138L108 90Z"/>', body = trunk + arms;
    function paint() {
      var l = D.levels[cur];
      $('.nkc-f', host).innerHTML = '<svg viewBox="0 0 160 262" role="img" aria-label="Body with feeling lost below ' + esc(l.id) + '"><defs><clipPath id="' + id + '">' + (l.arms ? body : trunk) + '</clipPath></defs><g class="nkc-ok">' + body + '</g><rect class="nkc-no" clip-path="url(#' + id + ')" x="0" y="' + l.y + '" width="160" height="262"/><path class="nkc-ln" d="M4 ' + l.y + 'H156"/><text class="nkc-tx" x="' + (l.y < 60 ? 8 : 4) + '" y="' + (l.y - 6) + '">' + esc(l.id) + '</text></svg>';
      pressed($$('.nkc-l button', host), function (b) { return +b.dataset.i === cur; });
      $('.nkc-d', host).setAttribute('style', sevVars(l.sev));
      $('.nkc-d', host).innerHTML = '<h4>' + esc(l.label) + '</h4><p>' + icon('hand') + '<span><b>Feels:</b> ' + l.feel + '</span></p><p>' + icon('legs') + '<span><b>Moves:</b> ' + l.move + '</span></p><p class="nkc-br">' + icon('lungs') + '<span><b>Breathing:</b> ' + l.breathe + '</span></p>';
    }
    $$('.nkc-l button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  S.register('nkcheck', Check, 'nkcheck');
  S.register('nkgcs', Gcs, 'nkgcs');
  S.register('nkpupil', Pupil, 'nkpupil');
  S.register('nkmotor', Motor, 'nkmotor');
  S.register('nklkw', Lkw, 'nklkw');
  S.register('nknihss', Nihss, 'nknihss');
  S.register('nkfreq', Freq, 'nkfreq');
  S.register('nksed', Sed, 'nksed');
  S.register('nkcord', Cord, 'nkcord');
  window.NeuroUI = { person: person, readPupils: readPupils, readMotor: readMotor, gcs: gcs };
})();
