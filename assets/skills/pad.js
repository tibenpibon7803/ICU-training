/*!
 * PadUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/sedation-pain-delirium.html.
 * Pure vanilla JS, no dependencies, offline. (pad = pain, agitation, delirium)
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css + pad.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js, lesson/lesson.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   pdorder  { steps:[{label, title, pin:[x, y] (patient viewBox 320x250), fig (see person()), ask (html), tool (html), yes (html)}], foot (html) }
 *   pdrass   { levels:[{v (4..-5), name, off (scale term), see (html), step:'look'|'voice'|'touch', goal? (light target), fig}],
 *              cases:[{who, long?, look, voice?, touch? (html findings), figs:{look, voice?, touch?}, v, why (html)}], note (html) }
 *              A case with no `voice` finding = already awake or agitated on Look.
 *   pdcpot   { rows:[{id:'face'|'body'|'musc'|'vent', label, icon, opts:[3 texts, 0..2], voice?:[3 texts] (no tube)}], cut,
 *              cases:[{who, long?, tube (bool), clue (html), a:{face, body, musc, vent}, why (html)}] }
 *   pdladder { title, steps:[{label, text (html)}], myth:{title, text (html)} }     how to ask about pain
 *   pdcam    { letters:'10 letters', boxes:[4 × {label, rule (html)}], cases:[{who, long?, fig, rass (text), story (html), f1 (html), f1ok (bool),
 *              sq:[10 × 0|1 squeezed], f3 (bool: RASS is not 0), f4?:{items:[[question, answer, right (bool)]]}, end (html)}] }
 *              rass '−4' / '−5' = cannot be tested; errors are counted from letters + sq, positive above 2; f4 positive above 1.
 *   pdsat    { items:[{label, why (html)}], pass (html), flow:[{label, icon, text (html)}] }
 *   pdtof    { before:[text], start, reads:[5 × {sev, title, text (html)}] (0..4 twitches), trust:[[label, ok (bool)]], note (html) }
 *   pdday    { stops:[{time, h (0-24), label, icon, tag (bundle letters), text (html)}] }
 *
 * PUBLIC: window.PadUI = { person, camErrors, camResult, cpotSum }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('PadUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    speech: '<path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.8A8 8 0 1 1 21 12zM9 11h8M9 14h5"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.500V22M2 12h2.500M19.5 12H22M5 5l1.7 1.700M17.3 17.300L19 19M19 5l-1.7 1.700M6.7 17.300L5 19"/>',
    glasses: '<circle cx="6.5" cy="14" r="4"/><circle cx="17.5" cy="14" r="4"/><path d="M10.5 13.500q1.5-1.5 3 0M2.5 13l2-7M21.5 13l-2-7"/>',
    bladder: '<path d="M12 21c-5 0-8-3-8-7s3-6 8-6 8 2 8 6-3 7-8 7zM8 8L6 3M16 8l2-5"/><path d="M6 15h12"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="M13 8l-2 6 4 3 1 5M11 14l-3 7M13 8l-4 3v3M13 8l3 4 3 1"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function signed(v) { return v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0'; }
  function scrollTo(el) { el.scrollIntoView({ block: 'nearest', behavior: U.reduced() ? 'auto' : 'smooth' }); }

  /* ------------------------------------------------------------ the drawn patient (viewBox 0 0 320 250)
   * o = { eyes: wide|open|half|slit|shut|tight, brow: calm|worry|tense|angry, aR, aL: arm poses (patient's right = viewer's left):
   *       rest|flop|guard|reach|swing|fidget|stiff|squeeze, tube (default true), vent: ok|cough|fight, mouth: shut|smile|moan|cry (no tube),
   *       nurse: ''|voice|touch, say (text, '|' = new line), long (hair), stir (small movement marks), alarm } */
  var ARM = {
    rest: [[114, 156], [84, 200], [116, 226]], flop: [[114, 156], [92, 204], [72, 236]], guard: [[114, 156], [78, 204], [146, 206]],
    reach: [[114, 156], [76, 188], [138, 120]], swing: [[114, 156], [64, 144], [44, 88]], fidget: [[114, 156], [74, 190], [78, 226]],
    stiff: [[114, 156], [78, 208], [104, 172]], squeeze: [[114, 156], [88, 204], [58, 218]]
  };
  function arm(k) {
    var P = ARM[k] || ARM.rest, h = P[2], s = '<path class="pd-arm" d="M' + P[0] + 'L' + P[1] + 'L' + h + '"/><path class="pd-slv" d="M' + P[0] + 'L' + [Math.round(P[0][0] * 0.45 + P[1][0] * 0.55), Math.round(P[0][1] * 0.45 + P[1][1] * 0.55)] + '"/><circle class="pd-fist" cx="' + h[0] + '" cy="' + h[1] + '" r="10"/>';
    if (k === 'swing') s += '<path class="pd-mv" d="M22 104q-6 -20 6 -36M62 62q12 0 20 8"/>';
    if (k === 'fidget') s += '<path class="pd-mv" d="M58 214q-8 10 0 22M50 180q-8 -8 -4 -18"/>';
    if (k === 'stiff') s += '<path class="pd-ten" d="M62 194l-11 -4M62 208h-12M64 222l-11 5"/><path class="pd-knk" d="M98 168h12M98 173h12"/>';
    if (k === 'reach') s += '<path class="pd-fg" d="M142 114l8 -5M146 121l9 -2"/>';
    return s;
  }
  function eye(x, y, k, m) {   // m = -1 viewer's left, 1 viewer's right
    if (k === 'shut') return '<path class="pd-ln" d="M' + (x - 8) + ' ' + y + 'q8 5 16 0"/>';
    if (k === 'tight') return '<path class="pd-ln" d="M' + (x - 8 * m) + ' ' + (y - 4) + 'l' + (13 * m) + ' 4l' + (-13 * m) + ' 4"/>';
    var ry = { wide: 7, open: 5.6, half: 3.4, slit: 1.7 }[k] || 5.6, r = Math.min(k === 'wide' ? 3.4 : 4, ry);
    return '<ellipse class="pd-ew" cx="' + x + '" cy="' + y + '" rx="8" ry="' + ry + '"/><circle class="pd-ir" cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r * 0.5 + '" fill="#111"/><path class="pd-ln" d="M' + (x - 9) + ' ' + (y - ry + 1) + 'q9 ' + (ry > 4 ? -4 : -1.5) + ' 18 0"/>';
  }
  var BROW = { calm: 'M137 65q9 -5 17 -1M166 64q9 -4 17 1', worry: 'M137 66q8 -8 17 -9M166 57q9 1 17 9', tense: 'M137 65L153 68M167 68L183 65', angry: 'M136 60L154 69M166 69L184 60' };
  var WAVE = { ok: 'M240 44h6q4 -24 9 -24t7 24h9q4 -24 9 -24t7 24h9q3 -20 6 -22', cough: 'M240 44h5q4 -24 9 -24t6 20l3 -30l3 34h8q4 -24 9 -24t6 20l3 -26l3 30h6', fight: 'M240 40l4 -26l5 30l4 -18l5 14l4 -28l5 32l5 -22l4 14l5 -24l4 30l5 -18l4 10l4 -14' };
  function bubble(t, x, y, w, tail) {
    var L = t.split('|'), h = 12 + L.length * 15;
    return '<g class="pd-say"><path d="' + tail + '"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/>' + L.map(function (q, i) { return '<text x="' + (x + w / 2) + '" y="' + (y + 17 + i * 15) + '" text-anchor="middle">' + esc(q) + '</text>'; }).join('') + '</g>';
  }
  function person(o, lbl, extra) {
    var tube = o.tube !== false, br = o.brow || 'calm', s = '', v = o.vent || 'ok';
    s += '<rect class="pd-pil" x="82" y="18" width="156" height="114" rx="26"/>';
    if (o.long) s += '<path class="pd-hair" d="M120 74C116 18 204 18 200 74C200 100 210 122 204 134H116C110 122 120 100 120 74Z"/>';
    s += '<path class="pd-sk" d="M146 110h28v36h-28z"/><path class="pd-gown" d="M112 152Q130 142 146 140Q160 154 174 140Q190 142 208 152L214 250H106Z"/><path class="pd-neck" d="M146 140Q160 156 174 140"/>';
    s += '<path class="pd-bl" d="M58 230H262a14 14 0 0 1 14 14V252H44V244a14 14 0 0 1 14 -14Z"/>';
    s += '<ellipse class="pd-sk" cx="125" cy="82" rx="6" ry="9"/><ellipse class="pd-sk" cx="195" cy="82" rx="6" ry="9"/><ellipse class="pd-sk pd-face" cx="160" cy="78" rx="35" ry="43"/><path class="pd-hair" d="M124 74C120 30 146 24 162 26C186 26 202 40 196 74C190 56 182 50 160 52C140 50 130 58 124 74Z"/>';
    s += eye(146, 78, o.eyes || 'open', -1) + eye(174, 78, o.eyes || 'open', 1) + '<path class="pd-ln" d="' + BROW[br] + '"/><path class="pd-ln" d="M160 82l-4 12h7"/>';
    if (br === 'angry') s += '<path class="pd-ln" d="M157 63v7M163 63v7M144 94l-6 9M176 94l6 9"/>';
    else if (br === 'tense') s += '<path class="pd-ln" d="M158 64v5M162 64v5"/>';
    if (tube) s += '<path class="pd-tube" d="M160 106L178 122L262 112V62"/><rect class="pd-tape" x="138" y="100" width="44" height="8" rx="3"/>' +
      '<rect class="pd-vent' + (v === 'fight' || o.alarm ? ' al' : '') + '" x="232" y="4" width="84" height="58" rx="8"/><path class="pd-wave w-' + v + '" d="' + WAVE[v] + '"/>' + (v === 'fight' || o.alarm ? '<circle class="pd-al" cx="306" cy="13" r="5"/>' : '');
    else s += { smile: '<path class="pd-lip" d="M147 103q13 10 26 0"/>', moan: '<ellipse class="pd-mo" cx="160" cy="106" rx="6" ry="4.5"/>', cry: '<path class="pd-mo" d="M146 101q14 -5 28 0q-3 16 -14 16t-14 -16z"/><path class="pd-tear" d="M139 86v12M181 86v12"/>' }[o.mouth] || '<path class="pd-lip" d="M149 106h22"/>';
    s += '<g transform="translate(320 0) scale(-1 1)">' + arm(o.aL) + '</g>' + arm(o.aR);
    if (o.aR === 'squeeze') s += '<path class="pd-nslv" d="M-4 236L30 226"/><path class="pd-nh" d="M30 226L52 224"/><path class="pd-fg pd-nf" d="M54 212l12 4M52 220l14 4M52 228l12 1"/>';
    if (o.stir) s += '<path class="pd-mv" d="M112 56q-8 12 -4 26M208 56q8 12 4 26"/>';
    if (o.nurse === 'voice') s += bubble('Open your|eyes, please', 2, 4, 90, 'M52 34L74 66L78 34Z');
    if (o.nurse === 'touch') s += '<path class="pd-nslv" d="M-4 116L52 138"/><path class="pd-nh" d="M52 138L100 150"/><path class="pd-fg pd-nf" d="M102 143l12 2M104 151l13 1M101 158l12 2"/>';
    if (o.say) s += bubble(o.say, 222, 6, 96, 'M240 36L200 92L262 36Z');
    return '<svg class="pd-p" viewBox="0 0 320 250" role="img" aria-label="' + esc(lbl || 'Patient in bed') + '">' + s + (extra || '') + '</svg>';
  }
  function seg(a, b) { return '<div class="pd-seg" role="group" aria-label="Mode"><button type="button" data-m="learn">' + esc(a) + '</button><button type="button" data-m="game">' + esc(b) + '</button></div>'; }

  /* ------------------------------------------------------------ 1) pdorder */
  function Order(host, data) {
    var D = data.pdorder, cur = 0;
    host.classList.add('pd');
    host.innerHTML = '<div class="card pd-two"><figure class="pd-fig"></figure><div><div class="pd-ord" role="group" aria-label="Order">' + D.steps.map(function (s, i) { return '<button type="button" data-i="' + i + '"><i>' + (i + 1) + '</i>' + esc(s.label) + '</button>'; }).join('') + '</div><div class="pd-det" aria-live="polite"></div><p class="pd-foot">' + icon('refresh') + '<span>' + D.foot + '</span></p></div></div>';
    function paint() {
      var s = D.steps[cur];
      $('.pd-fig', host).innerHTML = person(s.fig, 'Ventilated patient. Step ' + (cur + 1) + ': ' + s.title, D.steps.map(function (q, i) { return '<g class="pd-pin' + (i === cur ? ' on' : '') + '" data-i="' + i + '"><circle class="hit" cx="' + q.pin[0] + '" cy="' + q.pin[1] + '" r="24"/><circle cx="' + q.pin[0] + '" cy="' + q.pin[1] + '" r="14"/><text x="' + q.pin[0] + '" y="' + (q.pin[1] + 5.5) + '" text-anchor="middle">' + (i + 1) + '</text></g>'; }).join(''));
      $$('.pd-pin', host).forEach(function (p) { p.addEventListener('click', function () { cur = +p.dataset.i; paint(); }); });
      pressed($$('.pd-ord button', host), function (b) { return +b.dataset.i === cur; });
      $('.pd-det', host).innerHTML = '<h3>' + (cur + 1) + '. ' + esc(s.title) + '</h3><p class="pd-l">' + icon('eye') + '<span>' + s.ask + '</span></p><p class="pd-l">' + icon('list') + '<span><b>Tool:</b> ' + s.tool + '</span></p><p class="pd-l pd-yes">' + icon('hand') + '<span>' + s.yes + '</span></p>';
    }
    $$('.pd-ord button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 2) pdrass */
  var STEP = { look: ['eye', 'Look'], voice: ['speech', 'Voice'], touch: ['hand', 'Touch'] }, SK = ['look', 'voice', 'touch'];
  function tone(v) { return v >= 3 ? 'r3' : v === 2 ? 'r2' : v === 1 ? 'r1' : v === 0 ? 'z' : v >= -2 ? 'b1' : v === -3 ? 'b2' : 'b3'; }
  function Rass(host, data) {
    var D = data.pdrass, mode = 'learn', cur = 0, ci = 0, seen, pick, right = 0;
    host.classList.add('pd');
    host.innerHTML = seg('Learn the scale', 'Score ' + D.cases.length + ' patients') + '<div class="card pd-two"><div><p class="pd-clue" aria-live="polite"></p><figure class="pd-fig"></figure><div class="pd-steps" role="group" aria-label="Steps in order">' + SK.map(function (k, i) { return '<button type="button" data-k="' + k + '"><i>' + (i + 1) + '</i>' + icon(STEP[k][0]) + STEP[k][1] + '</button>'; }).join('') + '</div></div>' +
      '<div><div class="pdr-g" role="group" aria-label="Score">' + D.levels.map(function (l) { return '<button type="button" class="' + tone(l.v) + (l.goal ? ' goal' : '') + '" data-v="' + l.v + '">' + signed(l.v) + '</button>'; }).join('') + '</div><p class="pdr-key"><i></i>Light sedation range</p><div class="pd-out" aria-live="polite"></div></div></div><p class="pd-note">' + icon('bed') + '<span>' + D.note + '</span></p>';
    function lv(v) { return D.levels.filter(function (l) { return l.v === v; })[0]; }
    function paint() {
      var g = mode === 'game', c = D.cases[ci], l = lv(cur), out = $('.pd-out', host), done = g && pick != null;
      pressed($$('.pd-seg button', host), function (b) { return b.dataset.m === mode; });
      $('.pd-clue', host).hidden = !g;
      var last = g ? seen[seen.length - 1] : l.step;
      $('.pd-fig', host).innerHTML = person(g ? Object.assign({ long: c.long }, c.figs[last]) : l.fig, g ? 'Practice patient, step: ' + STEP[last][1] : 'Patient at RASS ' + signed(l.v) + ': ' + l.name);
      $$('.pd-steps button', host).forEach(function (b) {
        var k = b.dataset.k, i = SK.indexOf(k);
        b.classList.toggle('on', g ? seen.indexOf(k) >= 0 : i <= SK.indexOf(l.step));
        b.disabled = !g || done || i > seen.length || seen.indexOf(k) >= 0;
        b.classList.toggle('nx', g && !done && i === seen.length && !!c[k]);
      });
      $$('.pdr-g button', host).forEach(function (b) {
        var v = +b.dataset.v;
        b.setAttribute('aria-pressed', (g ? pick === v : cur === v) ? 'true' : 'false');
        b.classList.toggle('ok', done && v === c.v); b.classList.toggle('no', done && v === pick && v !== c.v); b.disabled = done;
      });
      if (!g) { out.className = 'pd-out t-' + tone(l.v); out.innerHTML = '<h3><b>' + signed(l.v) + '</b> ' + esc(l.name) + '</h3><p>' + l.see + '</p><small>On the scale: “' + esc(l.off) + '”</small>'; return; }
      $('.pd-clue', host).innerHTML = '<b>Patient ' + (ci + 1) + ' of ' + D.cases.length + ': ' + esc(c.who) + '.</b> Look first. Go to the next step only if you need it. Then tap a score.';
      var find = seen.map(function (k) { return '<p class="pd-l">' + icon(STEP[k][0]) + '<span><b>' + STEP[k][1] + ':</b> ' + (c[k] || 'Not needed. You already have your answer.') + '</span></p>'; }).join('');
      out.className = 'pd-out' + (done ? ' t-' + tone(c.v) : '');
      if (!done) { out.innerHTML = find; return; }
      var end = ci === D.cases.length - 1;
      out.innerHTML = find + '<p class="pd-ans"><b>' + (pick === c.v ? 'Right: ' : 'Answer: ') + signed(c.v) + '.</b> ' + c.why + (end ? ' <b>Done: ' + right + ' of ' + D.cases.length + ' right.</b>' : '') + '</p><button type="button" class="btn pd-nx">' + (end ? 'Start again' + icon('refresh') : 'Next patient' + icon('right')) + '</button>';
      $('.pd-nx', host).addEventListener('click', function () { if (end) { ci = 0; right = 0; } else ci += 1; fresh(); paint(); scrollTo($('.pd-clue', host)); });
    }
    function fresh() { seen = ['look']; pick = null; }
    $$('.pd-steps button', host).forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.k; if (D.cases[ci][k]) { seen.push(k); paint(); } else { var o = $('.pd-out', host); if (!$('.pd-stop', o)) o.insertAdjacentHTML('beforeend', '<p class="pd-stop">You can stop here: you already have enough to score.</p>'); } }); });
    $$('.pdr-g button', host).forEach(function (b) { b.addEventListener('click', function () {
      var v = +b.dataset.v, c = D.cases[ci];
      if (mode === 'learn') { cur = v; paint(); return; }
      var nk = SK[seen.length];
      if (nk && c[nk]) { var o = $('.pd-out', host); if (!$('.pd-stop', o)) o.insertAdjacentHTML('beforeend', '<p class="pd-stop">Too early to score. Do step ' + (seen.length + 1) + ' first: ' + STEP[nk][1].toLowerCase() + '.</p>'); return; }
      pick = v; if (v === c.v) right += 1; paint();
    }); });
    $$('.pd-seg button', host).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; ci = 0; right = 0; fresh(); paint(); }); });
    fresh(); paint();
  }

  /* ------------------------------------------------------------ 3) pdladder + pdcpot */
  function Ladder(host, data) {
    var D = data.pdladder;
    host.classList.add('pd');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><ol class="pd-lad">' + D.steps.map(function (s, i) { return '<li><i>' + (i + 1) + '</i><span><b>' + esc(s.label) + '</b> ' + s.text + '</span></li>'; }).join('') + '</ol><p class="pd-myth">' + icon('pulse') + '<span><b>' + esc(D.myth.title) + '</b> ' + D.myth.text + '</span></p></div>';
  }
  function cpotSum(a) { return a.face + a.body + a.musc + a.vent; }
  function cpotFig(a, tube, long) {
    return { long: long, tube: tube, eyes: ['open', 'half', 'tight'][a.face], brow: ['calm', 'tense', 'angry'][a.face],
      aR: a.body === 2 ? 'reach' : a.body === 1 ? 'guard' : a.musc ? 'stiff' : 'rest', aL: a.musc ? 'stiff' : a.body === 2 ? 'fidget' : 'rest',
      vent: ['ok', 'cough', 'fight'][a.vent], mouth: ['shut', 'moan', 'cry'][a.vent], stir: a.musc === 2 || a.body === 2 };
  }
  function Cpot(host, data) {
    var D = data.pdcpot, mode = 'learn', tube = true, a = { face: 0, body: 0, musc: 0, vent: 0 }, ci = 0, pick = {}, done = false, right = 0;
    host.classList.add('pd');
    host.innerHTML = seg('Learn the CPOT', 'Score ' + D.cases.length + ' patients') + '<div class="card pd-two"><div><p class="pd-clue" aria-live="polite"></p><figure class="pd-fig"></figure><div class="pdc-tot" aria-live="polite"></div></div><div class="pdc-in"><div class="pdc-tb" role="group" aria-label="Airway"><button type="button" data-t="1">Breathing tube</button><button type="button" data-t="0">No tube</button></div>' + D.rows.map(function (r) {
      return '<div class="pdc-r" data-id="' + r.id + '"><h4>' + icon(r.icon) + '<span>' + esc(r.label) + '</span></h4><div class="pdc-o">' + r.opts.map(function (t, n) { return '<button type="button" data-n="' + n + '"><b>' + n + '</b><span>' + esc(t) + '</span></button>'; }).join('') + '</div></div>';
    }).join('') + '</div></div>';
    function paint() {
      var g = mode === 'game', c = D.cases[ci], T = g ? c.tube : tube, A = g ? c.a : a;
      pressed($$('.pd-seg button', host), function (b) { return b.dataset.m === mode; });
      $('.pdc-tb', host).hidden = g; pressed($$('.pdc-tb button', host), function (b) { return (b.dataset.t === '1') === tube; });
      $('.pd-clue', host).hidden = !g; if (g) $('.pd-clue', host).innerHTML = '<b>Patient ' + (ci + 1) + ' of ' + D.cases.length + ': ' + esc(c.who) + '.</b> ' + c.clue;
      $('.pd-fig', host).innerHTML = person(cpotFig(A, T, g && c.long), 'Patient showing pain signs');
      D.rows.forEach(function (r) {
        var box = $('.pdc-r[data-id="' + r.id + '"]', host), O = !T && r.voice ? r.voice : r.opts;
        if (r.voice) $('h4 span', box).textContent = T ? r.label : 'Voice';
        $$('button', box).forEach(function (b) {
          var n = +b.dataset.n; $('span', b).textContent = O[n];
          b.setAttribute('aria-pressed', (g ? pick[r.id] === n : a[r.id] === n) ? 'true' : 'false');
          b.disabled = g && done; b.classList.toggle('ok', g && done && c.a[r.id] === n); b.classList.toggle('no', g && done && pick[r.id] === n && c.a[r.id] !== n);
        });
      });
      var tot = $('.pdc-tot', host), sum = g ? (done ? cpotSum(c.a) : null) : cpotSum(a), hot = sum >= D.cut;
      var bar = '<span class="pdc-bar" aria-hidden="true">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return '<i class="' + (sum != null && n <= sum ? 'f' : '') + (n === D.cut ? ' cut' : '') + '"></i>'; }).join('') + '</span>';
      tot.className = 'pdc-tot' + (sum == null ? '' : hot ? ' hot' : ' cool');
      if (g && !done) {
        var all = D.rows.every(function (r) { return pick[r.id] != null; });
        tot.innerHTML = '<span><b>Tap one box in each row.</b></span><button type="button" class="btn pdc-ck"' + (all ? '' : ' disabled') + '>Check</button>';
        $('.pdc-ck', host).addEventListener('click', function () { done = true; if (D.rows.every(function (r) { return pick[r.id] === c.a[r.id]; })) right += 1; paint(); $('.pd-nx', host).focus({ preventScroll: true }); });
      } else if (g) {
        var end = ci === D.cases.length - 1, ok = D.rows.every(function (r) { return pick[r.id] === c.a[r.id]; });
        tot.innerHTML = '<span class="pdc-n">' + sum + '</span><span><b>' + (ok ? 'Right. ' : 'Not quite. ') + '</b>' + c.why + (end ? ' <b>Done: ' + right + ' of ' + D.cases.length + ' right.</b>' : '') + '</span><button type="button" class="btn pd-nx">' + (end ? 'Start again' + icon('refresh') : 'Next patient' + icon('right')) + '</button>';
        $('.pd-nx', host).addEventListener('click', function () { if (end) { ci = 0; right = 0; } else ci += 1; pick = {}; done = false; paint(); scrollTo($('.pd-clue', host)); });
      } else tot.innerHTML = '<span class="pdc-n">' + sum + '<small>of 8</small></span><span>' + bar + '<b>' + (hot ? 'Likely pain: treat, then score again.' : sum ? 'Below the line. Keep watching, recheck with care.' : 'No pain signs seen.') + '</b></span>';
    }
    $$('.pdc-o button', host).forEach(function (b) { b.addEventListener('click', function () { var id = b.closest('.pdc-r').dataset.id, n = +b.dataset.n; if (mode === 'game') pick[id] = n; else a[id] = n; paint(); }); });
    $$('.pdc-tb button', host).forEach(function (b) { b.addEventListener('click', function () { tube = b.dataset.t === '1'; paint(); }); });
    $$('.pd-seg button', host).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; ci = 0; right = 0; pick = {}; done = false; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 4) pdcam */
  function camErrors(L, sq) { return L.split('').reduce(function (t, c, i) { return t + ((c === 'A') !== !!sq[i] ? 1 : 0); }, 0); }
  function camResult(L, c) {
    if (/[45]$/.test(c.rass) && c.rass.charAt(0) === '−') return 'uta';
    if (!c.f1ok || camErrors(L, c.sq) <= 2) return 'neg';
    if (c.f3) return 'pos';
    return c.f4.items.filter(function (x) { return !x[2]; }).length > 1 ? 'pos' : 'neg';
  }
  function Cam(host, data) {
    var D = data.pdcam, L = D.letters, ci = 0, st, shown, box, msg, trail;
    host.classList.add('pd');
    host.innerHTML = '<div class="card"><div class="pdm-t" role="group" aria-label="Practice patients">' + D.cases.map(function (c, i) { return '<button type="button" data-i="' + i + '">' + esc(c.who) + '</button>'; }).join('') + '</div><div class="pdm-f" aria-label="The four checks">' + D.boxes.map(function (b, i) { return '<div class="pdm-b" data-b="' + (i + 1) + '"><i>' + (i + 1) + '</i>' + esc(b.label) + '<em></em></div>' + ['<span>and</span>', '<span>and</span>', '<span>or</span>', ''][i]; }).join('') + '</div>' +
      '<div class="pd-two pdm-m"><figure class="pd-fig"></figure><div><p class="pd-clue"></p><div class="pdm-s" aria-live="polite"></div></div></div></div>';
    var K = { yes: ['Yes', 'y'], no: ['No', 'n'], skip: ['Skip', 's'] };
    function reset(i) { ci = i; st = 'gate'; shown = 0; box = {}; msg = ''; paint(); }
    function ask(q, rule, opts) { return '<h4>' + q + '</h4>' + (rule ? '<p class="pdm-r">' + rule + '</p>' : '') + '<div class="pdm-o">' + opts.map(function (o) { return '<button type="button" class="pdm-a" data-ok="' + (o[1] ? 1 : 0) + '" data-no="' + esc(o[2] || '') + '">' + esc(o[0]) + '</button>'; }).join('') + '</div><p class="pdm-w"></p>'; }
    function paint() {
      var c = D.cases[ci], b = $('.pdm-s', host), er = camErrors(L, c.sq || []), res = camResult(L, c), h = '';
      pressed($$('.pdm-t button', host), function (x) { return +x.dataset.i === ci; });
      $('.pd-fig', host).innerHTML = person(Object.assign({ long: c.long }, c.fig, st === 'f2' && shown ? { aR: 'squeeze' } : {}), 'Practice patient ' + c.who);
      $('.pd-clue', host).innerHTML = c.story + ' <b class="pdm-rs">RASS ' + esc(c.rass) + '</b>';
      $$('.pdm-b', host).forEach(function (x) { var k = +x.dataset.b, v = box[k]; x.className = 'pdm-b' + (v ? ' b-' + K[v][1] : '') + (st === 'f' + k ? ' cur' : ''); $('em', x).textContent = v ? K[v][0] : ''; });
      if (st === 'gate') h = ask('Awake enough to test?', 'At RASS −4 or −5: stop. Chart “unable to assess” and come back.', res === 'uta' ? [['Yes, go on', 0, 'This patient does not respond to your voice.'], ['No, come back later', 1]] : [['Yes, go on', 1], ['No, come back later', 0, 'This patient responds to your voice. You can test.']]);
      else if (st === 'f1') h = '<p class="pd-l">' + icon('clock') + '<span>' + c.f1 + '</span></p>' + ask('1. Sudden or changing?', D.boxes[0].rule, [['Yes', c.f1ok, 'Read the last 24 hours again.'], ['No', !c.f1ok, 'Read the last 24 hours again.']]);
      else if (st === 'f2') {
        var all = shown >= L.length;
        h = '<h4>2. Attention: the letter game</h4><p class="pdm-r">' + D.boxes[1].rule + '</p><div class="pdm-lt">' + L.split('').map(function (q, i) { var on = i < shown; return '<span class="' + (on ? (c.sq[i] ? 'sq' : 'nq') : 'hd') + (i === shown - 1 && !all ? ' cu' : '') + '"><b>' + (on ? q : '·') + '</b>' + (on && c.sq[i] ? icon('hand') : '<i></i>') + '</span>'; }).join('') + '</div>' +
          (all ? '<p class="pdm-c">' + icon('hand') + ' = squeezed. <b>Count the errors.</b></p><div class="pdm-o"><button type="button" class="pdm-a" data-ok="' + (er <= 2 ? 1 : 0) + '" data-no="Count both kinds: no squeeze on A, and a squeeze on another letter.">0 to 2 errors</button><button type="button" class="pdm-a" data-ok="' + (er > 2 ? 1 : 0) + '" data-no="Count again: a squeeze on A is correct. No squeeze on another letter is correct.">3 or more</button></div><p class="pdm-w"></p>'
            : '<div class="pdm-o"><button type="button" class="btn pdm-n">' + (shown ? 'Next letter' : 'Say the first letter') + '</button><button type="button" class="btn btn-ghost pdm-all">Read them all</button></div>');
      } else if (st === 'f3') h = ask('3. Is the RASS anything but 0?', D.boxes[2].rule, [['Yes', c.f3, 'RASS is 0: awake and calm.'], ['No', !c.f3, 'RASS is ' + c.rass + '. That is not 0.']]);
      else if (st === 'f4') { var w = c.f4.items.filter(function (x) { return !x[2]; }).length; h = '<h4>4. Muddled thinking</h4><p class="pdm-r">' + D.boxes[3].rule + '</p><ul class="pdm-q">' + c.f4.items.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></li>'; }).join('') + '</ul><div class="pdm-o"><button type="button" class="pdm-a" data-ok="' + (w <= 1 ? 1 : 0) + '" data-no="Count the wrong answers again.">0 or 1 wrong</button><button type="button" class="pdm-a" data-ok="' + (w > 1 ? 1 : 0) + '" data-no="Count the wrong answers again.">2 or more wrong</button></div><p class="pdm-w"></p>'; }
      else h = '<div class="pdm-e e-' + res + '"><h3>' + { pos: 'Positive: delirium', neg: 'Negative right now', uta: 'Unable to assess' }[res] + '</h3><p>' + c.end + '</p></div><button type="button" class="btn pd-nx">' + (ci === D.cases.length - 1 ? 'Back to the first' + icon('refresh') : 'Next patient' + icon('right')) + '</button>';
      b.innerHTML = (msg && st !== 'gate' ? '<p class="pdm-ok">' + icon('check') + '<span>' + msg + '</span></p>' : '') + h;
      $$('.pdm-a', b).forEach(function (x) { x.addEventListener('click', function () { if (x.dataset.ok === '1') { next(c, er, res); return; } x.classList.add('no'); x.disabled = true; $('.pdm-w', b).textContent = 'Not quite. ' + x.dataset.no; }); });
      var n = $('.pdm-n', b), al = $('.pdm-all', b), nx = $('.pd-nx', b);
      if (n) n.addEventListener('click', function () { shown += 1; paint(); var q = $('.pdm-n', host); if (q) q.focus({ preventScroll: true }); });
      if (al) al.addEventListener('click', function () { shown = L.length; paint(); });
      if (nx) nx.addEventListener('click', function () { reset(ci === D.cases.length - 1 ? 0 : ci + 1); });
    }
    function next(c, er, res) {
      if (st === 'gate') { if (res === 'uta') { box = { 1: 'skip', 2: 'skip', 3: 'skip', 4: 'skip' }; st = 'end'; msg = ''; } else { st = 'f1'; msg = ''; } }
      else if (st === 'f1') { box[1] = c.f1ok ? 'yes' : 'no'; msg = 'Check 1: ' + (c.f1ok ? 'yes.' : 'no. Stop: negative.'); st = c.f1ok ? 'f2' : 'end'; if (!c.f1ok) box[2] = box[3] = box[4] = 'skip'; }
      else if (st === 'f2') { box[2] = er > 2 ? 'yes' : 'no'; msg = er + (er === 1 ? ' error.' : ' errors.') + (er > 2 ? ' Poor attention.' : ' Attention is good enough: stop here.'); st = er > 2 ? 'f3' : 'end'; if (er <= 2) box[3] = box[4] = 'skip'; }
      else if (st === 'f3') { box[3] = c.f3 ? 'yes' : 'no'; msg = c.f3 ? '1 + 2 + 3 are all yes. You can skip number 4.' : 'Alert and calm. So test the thinking.'; st = c.f3 ? 'end' : 'f4'; if (c.f3) box[4] = 'skip'; }
      else if (st === 'f4') { box[4] = res === 'pos' ? 'yes' : 'no'; msg = 'Check 4: ' + (res === 'pos' ? 'yes.' : 'no.'); st = 'end'; }
      paint();
    }
    $$('.pdm-t button', host).forEach(function (b) { b.addEventListener('click', function () { reset(+b.dataset.i); }); });
    reset(0);
  }

  /* ------------------------------------------------------------ 5) pdsat, pdtof */
  function Sat(host, data) {
    var D = data.pdsat, on = {}, f = 0;
    host.classList.add('pd');
    host.innerHTML = '<div class="card"><h3>' + icon('sun') + 'Can we wake this patient today?</h3><p class="pd-h">Safety screen. Tap anything that is true.</p><div class="pds-g" role="group" aria-label="Safety screen">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-pressed="false"><i></i>' + esc(x.label) + '</button>'; }).join('') + '</div><div class="pds-o" aria-live="polite"></div>' +
      '<div class="pds-f" role="group" aria-label="The trial">' + D.flow.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + icon(x.icon) + esc(x.label) + '</button>'; }).join('') + '</div><p class="pds-x" aria-live="polite"></p></div>';
    function paint() {
      var hit = D.items.filter(function (x, i) { return on[i]; });
      $$('.pds-g button', host).forEach(function (b) { b.setAttribute('aria-pressed', on[b.dataset.i] ? 'true' : 'false'); });
      $('.pds-o', host).className = 'pds-o ' + (hit.length ? 'no' : 'go');
      $('.pds-o', host).innerHTML = icon(hit.length ? 'warn' : 'check') + '<span>' + (hit.length ? '<b>Not now. Ask the team.</b>' + hit.map(function (x) { return '<br><b>' + esc(x.label) + ':</b> ' + x.why; }).join('') : D.pass) + '</span>';
      pressed($$('.pds-f button', host), function (b) { return +b.dataset.i === f; });
      $('.pds-x', host).innerHTML = D.flow[f].text;
    }
    $$('.pds-g button', host).forEach(function (b) { b.addEventListener('click', function () { on[b.dataset.i] = !on[b.dataset.i]; paint(); }); });
    $$('.pds-f button', host).forEach(function (b) { b.addEventListener('click', function () { f = +b.dataset.i; paint(); }); });
    paint();
  }
  function Tof(host, data) {
    var D = data.pdtof, cur = D.start;
    host.classList.add('pd');
    host.innerHTML = '<div class="card"><h3>' + icon('bolt') + 'On a paralytic</h3><ol class="pdt-b">' + D.before.map(function (t, i) { return '<li><i>' + (i + 1) + '</i>' + esc(t) + '</li>'; }).join('') + '</ol><div class="pdt-m"><figure></figure><div><p class="pd-h"><b>Train-of-four:</b> 4 small shocks. Count the thumb twitches.</p><div class="pdt-g" role="group" aria-label="Twitches seen">' + [0, 1, 2, 3, 4].map(function (n) { return '<button type="button" data-n="' + n + '">' + n + '</button>'; }).join('') + '</div><div class="pdt-o" aria-live="polite"></div></div></div><p class="pd-h pdt-q"><b>Can you trust it while the patient is paralyzed?</b></p><div class="pdt-t">' + D.trust.map(function (t) { return '<span class="' + (t[1] ? 'y' : 'n') + '">' + icon(t[1] ? 'check' : 'x') + esc(t[0]) + '</span>'; }).join('') + '</div><p class="pd-foot">' + icon('warn') + '<span>' + D.note + '</span></p></div>';
    function paint() {
      var r = D.reads[cur], tw = '';
      for (var i = 0; i < 4; i++) tw += '<path class="pdt-w' + (i < cur ? ' f' : '') + '" d="M' + (22 + i * 36) + ' 34' + (i < cur ? 'l8 -22l8 22' : 'h16') + '"/>';
      $('figure', host).innerHTML = '<svg viewBox="0 0 170 130" role="img" aria-label="' + cur + ' of 4 twitches"><rect x="4" y="4" width="162" height="38" rx="8" fill="#0b2545"/>' + tw +
        '<path d="M-4 82H76V122H-4Z" fill="#eab98f"/><rect x="70" y="78" width="54" height="46" rx="16" fill="#eab98f"/><path d="M118 92h32M120 102h34M118 112h30" stroke="#eab98f" stroke-width="9" stroke-linecap="round"/><path d="M118 97h28M118 107h30" stroke="#c9956a" stroke-width="1"/><path class="pdt-th' + (cur ? ' mv' : '') + '" d="M84 84L' + (cur ? '122 72' : '106 58') + '" stroke="#e0a97b" stroke-width="13" stroke-linecap="round"/><circle cx="24" cy="112" r="8" fill="#343a40"/><circle cx="48" cy="112" r="8" fill="#c92a2a"/>' + (cur ? '<path d="M126 62q6 -4 4 -12M134 68q8 -4 8 -12" fill="none" stroke="#1971c2" stroke-width="3" stroke-linecap="round"/>' : '') + '</svg>';
      pressed($$('.pdt-g button', host), function (b) { return +b.dataset.n === cur; });
      $('.pdt-o', host).setAttribute('style', sevVars(r.sev)); $('.pdt-o', host).innerHTML = '<b>' + cur + ' of 4: ' + esc(r.title) + '.</b> ' + r.text;
    }
    $$('.pdt-g button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.n; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 6) pdday */
  function Day(host, data) {
    var D = data.pdday, cur = 0;
    host.classList.add('pd');
    host.innerHTML = '<div class="card pd-two"><div><figure class="pdd-f"></figure><div class="pdd-g" role="group" aria-label="Time of day">' + D.stops.map(function (s, i) { return '<button type="button" data-i="' + i + '">' + icon(s.icon) + '<b>' + esc(s.time) + '</b></button>'; }).join('') + '</div></div><div class="pdd-d" aria-live="polite"></div></div>';
    function xy(h) { var t = (h - 6) / 18; return [20 + 280 * t, 92 - 74 * Math.sin(Math.PI * Math.min(1, Math.max(0, t)))]; }
    function paint() {
      var s = D.stops[cur], p = xy(s.h), night = s.h >= 20;
      $('.pdd-f', host).innerHTML = '<svg viewBox="0 0 320 112" role="img" aria-label="' + (night ? 'Night' : 'Day') + ', ' + esc(s.time) + '"><rect width="320" height="112" rx="14" class="' + (night ? 'pdd-n' : 'pdd-s') + '"/>' + (night ? '<g fill="#fff"><circle cx="40" cy="24" r="1.8"/><circle cx="96" cy="16" r="1.5"/><circle cx="150" cy="40" r="1.8"/><circle cx="212" cy="18" r="1.5"/><circle cx="70" cy="50" r="1.5"/></g>' : '') +
        '<path class="pdd-a" d="' + [6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24].map(function (h, i) { var q = xy(h); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + '"/>' + D.stops.map(function (q) { var z = xy(q.h); return '<circle cx="' + z[0].toFixed(1) + '" cy="' + z[1].toFixed(1) + '" r="4" fill="' + (night ? '#91a7ff' : '#0b7285') + '"/>'; }).join('') +
        (night ? '<path d="M' + (p[0] + 2) + ' ' + (p[1] - 13) + 'a13 13 0 1 0 11 20a10.5 10.5 0 0 1 -11 -20z" fill="#ffe066"/>' : '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="13" fill="#ffc107" stroke="#fff" stroke-width="3"/>') +
        '<g transform="translate(116 70)"><path d="M0 34V10M0 24H92V34M92 24v-6" stroke="' + (night ? '#a5b4d0' : '#5c7080') + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14 24q4 -12 22 -12h50v12z" fill="' + (night ? '#3b4f7d' : '#a9cbe6') + '"/><circle cx="12" cy="15" r="7" fill="#eab98f"/></g></svg>';
      pressed($$('.pdd-g button', host), function (b) { return +b.dataset.i === cur; });
      $('.pdd-d', host).innerHTML = '<div class="pdd-t">' + s.tag.split('').map(function (q) { return '<i>' + q + '</i>'; }).join('') + '</div><h3>' + esc(s.time) + ' ' + esc(s.label) + '</h3><p>' + s.text + '</p>';
    }
    $$('.pdd-g button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  S.register('pdorder', Order, 'pdorder');
  S.register('pdrass', Rass, 'pdrass');
  S.register('pdladder', Ladder, 'pdladder');
  S.register('pdcpot', Cpot, 'pdcpot');
  S.register('pdcam', Cam, 'pdcam');
  S.register('pdsat', Sat, 'pdsat');
  S.register('pdtof', Tof, 'pdtof');
  S.register('pdday', Day, 'pdday');
  window.PadUI = { person: person, camErrors: camErrors, camResult: camResult, cpotSum: cpotSum };
})();
