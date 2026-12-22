/*!
 * IvUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/iv-insertion.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in iv.css (it also uses the shared .ngt classes
 * of ngt.css: cards, chips, verdict box, sliders). All drawings are original and simplified.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   ivgauge  { title, start (index), items:[{g, color, mm (outer width), ml (mL/min), name, use (html), not (html)}], note (html) }   circles drawn to scale
 *   ivmatch  { title, lines:[{id:'cvc'|'io'|'mid'|'picc'|'piv', label, tip (html)}], items:[{cue (html), ans:line id, why (html)}], done (html) }
 *   ivarm    { title, people:[{id:'ok'|'fist'|'node'|'weak'|'leak'|'ckd', label, lead (html), all?:{sev, t (html)} (whole arm), spots?:{spot id:{sev, t (html)}} (overrides)}],
 *              spots:{fc, fb, ac, up, in, ra, ha: {label, sev:'normal'|'moderate'|'critical', t (html)}}, note (html) }
 *   ivus     { title, slider, texts:{start, mid, flat, hard} (html), note (html) }      press with the probe: the vein closes, the artery stays round
 *   ivangle  { title, angle, push, texts:{start, skin, flat, flatEnd, steep, thru, flash, steepFlash, low, stuck, done, noLow, ram, shear} (html), btn:{ram, lower, thread, needle, slide, rethread, stop, again}, note (html) }
 *   ivoften  { title, rows:[{label, sub, every (min), first?:[min, for min], sev, text (html)}], note (html) }     dots on a 4-hour line
 *   ivsite   { title, light, dark, items:[{id:'good'|'phleb'|'infil'|'extra'|'infect'|'hema'|'nerve'|'artery', label, sev, see (html), dark? (html), act:[html]}] }
 *   ivgrade  { title, slider, grades:[{label, sev, text (html)}] (0..4), note (html) }
 *   ivleak   { title, who (html), acts:[{id, label, icon}], ok:{id: html}, no:{id: html}, early:{first, order, last} (html), low (html), done (html) }
 *   ivtemp   { title, cols:[{id:'warm'|'cold'|'ask', label, items:[{name, anti (html), text (html)}]}], note (html) }
 *
 * PUBLIC: window.IvUI = { tip(angle, length) -> 'skin'|'vein'|'thru', LEAK }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('IvUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    ivcath: '<path d="M3 21 14 10"/><path d="M12 8l4 4 5-5-4-4z"/><path d="M3 21l3-1M9 9l6 6"/>',
    ivarm: '<path d="M8 2v9c0 3-1 5-1 7a4 4 0 0 0 4 4h2a4 4 0 0 0 4-4c0-3-1-5-1-8V2"/><path d="M12 2v11M12 8l3-2"/>',
    ivangle: '<path d="M3 20h18M3 20 17 6"/><path d="M11 20a8 8 0 0 0-2.300-5.700"/>',
    ivsun: '<path d="M8 3c-2 3 2 4 0 7M13 3c-2 3 2 4 0 7M18 3c-2 3 2 4 0 7"/><rect x="3" y="13" width="18" height="8" rx="3"/>',
    ivprobe: '<path d="M9 2h6v7l2 4v3H7v-3l2-4z"/><path d="M6 19c4 3 8 3 12 0"/>',
    ivcam: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
    ivdown: '<path d="M12 4v15M6 13l6 6 6-6"/>',
    ivup: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    ivtourn: '<ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M12 16l-4 6M12 16l5 5"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function p(cls, d) { return '<path class="' + cls + '" d="' + d + '"/>'; }
  function slider(k, label, a, b, v) { return '<label class="ngt-sl"><span>' + esc(label) + ' <b data-o="' + k + '"></b></span><input type="range" class="rng-neu" data-k="' + k + '" min="' + a + '" max="' + b + '" step="1" value="' + v + '"></label>'; }
  function svg(cls, box, label, inner) { return '<svg class="ngt-svg ' + cls + '" viewBox="' + box + '" role="img" aria-label="' + esc(label) + '">' + inner + '</svg>'; }
  function hit(host, fn) { // SVG groups that act as buttons
    $$('.iv-pt', host).forEach(function (g) {
      g.addEventListener('click', function () { fn(g.dataset.id); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(g.dataset.id); } });
    });
  }

  /* ------------------------------------------------------------ 1) gauges, to scale */
  function Gauge(host, data) {
    var D = data.ivgauge, cur = D.start || 0, top = D.items[0].ml;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="iv-gs" role="group" aria-label="Gauge">' + D.items.map(function (x, i) {
      var r = x.mm * 8.5;
      return '<button type="button" data-i="' + i + '"><svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="' + r + '" fill="' + x.color + '" stroke="#0b2545" stroke-width="1"/><circle r="' + (r * .68) + '" fill="#fff" stroke="#0b2545" stroke-width=".8"/></svg><b>' + esc(x.g) + '</b></button>';
    }).join('') + '</div><div class="iv-gd" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var x = D.items[cur], min = Math.round(1000 / x.ml);
      pressed($$('.iv-gs button', host), function (b) { return +b.dataset.i === cur; });
      $('.iv-gd', host).innerHTML = '<p class="ngt-nm"><i class="iv-dot" style="background:' + x.color + '"></i>' + esc(x.g + ' · ' + x.name) + '</p><div class="iv-fl"><i><em style="width:' + (x.ml / top * 100) + '%;background:' + x.color + '"></em></i><span><b>~' + x.ml + '</b> mL/min</span><span>1 liter in <b>~' + min + ' min</b></span></div>' +
        '<dl class="ngt-dl"><dt>Use</dt><dd>' + x.use + '</dd><dt>Know</dt><dd>' + x.not + '</dd></dl>';
    }
    each(host, '.iv-gs button', function (b) { cur = +b.dataset.i; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 2) which line? */
  var WAY = { // route from skin to tip; [entry x, y, tip x, y]
    piv: ['M42 176L48 150', 48, 150], mid: ['M52 120C54 104 57 92 64 80', 64, 80], picc: ['M52 120C55 98 62 78 78 70C94 64 104 74 106 92L107 112', 107, 112],
    cvc: ['M96 34C99 48 105 64 106 84L107 112', 107, 112], io: ['M50 62L62 70', 62, 70]
  };
  function bodyFig(sel, bad) {
    var b = p('iv-skin', 'M84 40C84 50 80 55 68 57C52 60 46 68 45 84C43 112 36 138 31 164C28 180 26 192 32 194C38 196 41 184 45 168C52 142 60 122 63 102L66 208H150L153 102C156 122 164 142 171 168C175 184 178 196 184 194C190 192 188 180 185 164C180 138 173 112 171 84C170 68 164 60 148 57C136 55 132 50 132 40') +
      '<ellipse class="iv-skin" cx="108" cy="26" rx="22" ry="25"/>' + p('iv-heart', 'M100 116C108 104 128 108 128 124C128 138 114 146 104 150C94 140 92 126 100 116Z') + p('iv-svc', 'M107 84V118');
    Object.keys(WAY).forEach(function (k) {
      var w = WAY[k], on = k === sel;
      b += '<path class="iv-way' + (on ? ' on' + (bad ? ' bad' : '') : '') + '" d="' + w[0] + '"/>' + (on ? '<circle class="iv-tip" cx="' + w[1] + '" cy="' + w[2] + '" r="5.500"/>' : '');
    });
    return svg('iv-body', '20 0 176 210', 'Chest and arms' + (sel ? ' with the line drawn in' : ''), b);
  }
  function Match(host, data) {
    var D = data.ivmatch, i, score;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="iv-mc"></div></div>';
    function by(id) { return D.lines.filter(function (l) { return l.id === id; })[0]; }
    function paint(a) {
      var x = D.items[i], ok = a === x.ans;
      $('.iv-mc', host).innerHTML = '<div class="ngt-bar"><span>' + (i + 1) + ' of ' + D.items.length + '</span><i><em style="width:' + ((i + (a ? 1 : 0)) / D.items.length * 100) + '%"></em></i></div><p class="ngt-cue" tabindex="-1">' + x.cue + '</p><div class="iv-mg">' + bodyFig(a ? x.ans : '', false) + '<div class="iv-mo">' + D.lines.map(function (l) {
        return '<button type="button" class="ngt-o' + (a && l.id === x.ans ? ' yes' : a === l.id ? ' no' : '') + '" data-k="' + l.id + '"' + (a ? ' disabled' : '') + '>' + esc(l.label) + '</button>';
      }).join('') + '</div></div><div class="iv-mf" aria-live="polite">' + (a ? verdict(ok ? 'normal' : 'critical', (ok ? '<b>Yes.</b> ' : '<b>' + esc(by(x.ans).label) + ' fits better.</b> ') + x.why) + '<p class="fine">' + by(x.ans).tip + '</p>' : '') + '</div>' + (a ? '<button type="button" class="btn ngt-go">' + (i < D.items.length - 1 ? 'Next' + icon('right') : 'See score' + icon('star')) + '</button>' : '');
      each(host, '[data-k]', function (b) { if (b.dataset.k === x.ans) score += 1; paint(b.dataset.k); $('.ngt-go', host).focus({ preventScroll: true }); });
      each(host, '.ngt-go', function () { i += 1; if (i < D.items.length) { paint(); $('.ngt-cue', host).focus({ preventScroll: true }); } else end(); });
    }
    function end() {
      $('.iv-mc', host).innerHTML = '<p class="ngt-nm" tabindex="-1">' + icon('star') + ' ' + score + ' of ' + D.items.length + '</p>' + verdict('normal', D.done) + '<button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Again</button>';
      $('.ngt-nm', host).focus({ preventScroll: true }); each(host, '.ngt-ag', start);
    }
    function start() { i = 0; score = 0; paint(); }
    start();
  }

  /* ------------------------------------------------------------ 3) arm map */
  var SPOT = { up: [116, 30], ac: [92, 78], fc: [62, 138], fb: [112, 150], in: [90, 214], ra: [266, 126], ha: [246, 184] };
  function armFig(who) {
    var a = p('iv-skin', 'M52 -6C50 30 46 56 44 84C40 124 54 170 66 206C66 222 54 230 46 244C40 256 48 262 58 254L66 246C66 262 68 288 74 288C80 288 80 270 82 262C84 278 84 298 91 298C98 298 97 276 99 262C102 276 104 294 110 292C116 290 113 272 113 260C118 270 122 282 127 279C132 276 126 254 122 240C120 226 116 214 118 202C126 168 144 128 140 90C138 60 138 28 138 -6Z') +
      p('iv-crease', 'M58 80C78 88 112 88 130 80') + p('iv-crease', 'M68 212C84 217 104 217 117 211') +
      p('iv-vein', 'M66 -4C62 30 60 60 60 92C58 130 68 170 76 204') + p('iv-vein', 'M116 -4C118 30 116 60 118 94C120 128 112 166 104 204') + p('iv-vein', 'M62 66C80 70 98 82 116 98') +
      p('iv-skin', 'M206 60C204 84 204 104 208 124C198 142 194 166 200 184C200 202 202 236 209 236C216 236 215 210 218 198C219 216 221 252 229 252C237 252 235 216 238 200C241 216 246 250 253 248C260 246 254 212 254 196C260 208 268 232 274 229C281 226 272 196 268 180C274 172 288 178 298 168C306 158 298 150 288 150C280 142 276 132 274 122C278 102 278 82 276 60Z') +
      p('iv-crease', 'M210 122C228 128 254 128 272 120') + p('iv-vein', 'M210 186C226 168 252 168 266 182M226 172C224 150 228 100 226 62M250 172C258 146 266 110 262 62') +
      '<text x="238" y="50" text-anchor="middle">back of hand</text>';
    if (who === 'fist') a += p('iv-fist', 'M80 118C92 106 104 118 98 134C92 150 78 142 80 118Z') + '<text x="148" y="126">fistula</text><path class="iv-lead" d="M145 122L104 126"/>';
    if (who === 'node') a += p('iv-scar', 'M126 0l10 22M124 8l9 -3M128 17l9 -3') + '<text x="146" y="18">nodes out</text>';
    if (who === 'weak') a += p('iv-weak', 'M52 -6C50 30 46 56 44 84C40 124 54 170 66 206H118C126 168 144 128 140 90C138 60 138 28 138 -6Z') + '<text x="148" y="98">weak,</text><text x="148" y="114">numb</text>';
    if (who === 'leak') a += '<ellipse class="iv-puff" cx="92" cy="118" rx="26" ry="17"/><circle class="iv-hole" cx="92" cy="118" r="3"/><text x="152" y="122">leak</text><path class="iv-lead" d="M149 118L120 118"/>';
    return a;
  }
  function Arm(host, data) {
    var D = data.ivarm, who = D.people[0], cur = '';
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-3" role="group" aria-label="Patient">' + D.people.map(function (x, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="ngt-two iv-two"><div class="iv-af"></div><div class="iv-at" aria-live="polite"></div></div><p class="fine">' + D.note + '</p></div>';
    function get(id) { var o = (who.spots || {})[id] || who.all || {}, s = D.spots[id]; return { label: s.label, sev: o.sev || s.sev, t: o.t || s.t }; }
    function paint(focus) {
      pressed($$('.chip-b', host), function (b) { return D.people[+b.dataset.i] === who; });
      $('.iv-af', host).innerHTML = '<svg class="ngt-svg iv-arm" viewBox="22 -4 292 304" role="group" aria-label="Arm, palm up, and the back of the hand. Tap a spot.">' + armFig(who.id) + Object.keys(SPOT).map(function (id) {
        var s = SPOT[id], x = get(id), on = cur === id;
        return '<g class="iv-pt' + (on ? ' on' : '') + '" role="button" tabindex="0" data-id="' + id + '" aria-label="' + esc(x.label) + '" aria-pressed="' + on + '" transform="translate(' + s[0] + ' ' + s[1] + ')"><circle class="iv-hit" r="22"/><circle class="iv-pin" r="11"' + (on ? ' style="fill:' + S.SEV_T[x.sev] + '"' : '') + '/>' + (on ? (x.sev === 'normal' ? '<path class="iv-mk" d="M-5 0l4 4 7-8"/>' : x.sev === 'critical' ? '<path class="iv-mk" d="M-4 -4l8 8M4 -4l-8 8"/>' : '<path class="iv-mk" d="M0 -6v7M0 5v.5"/>') : '<path class="iv-mk q" d="M-4 0h8M0 -4v8"/>') + '</g>';
      }).join('') + '</svg>';
      if (cur) { var x = get(cur); $('.iv-at', host).innerHTML = verdict(x.sev, '<b>' + esc(x.label) + ': ' + (x.sev === 'normal' ? 'good.' : x.sev === 'critical' ? 'avoid.' : 'only if needed.') + '</b> ' + x.t); }
      else $('.iv-at', host).innerHTML = verdict('info', who.lead);
      hit(host, function (id) { cur = id; paint(id); });
      if (focus) $('.iv-pt[data-id="' + focus + '"]', host).focus({ preventScroll: true });
    }
    each(host, '.chip-b', function (b) { who = D.people[+b.dataset.i]; cur = ''; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) ultrasound: press */
  function Us(host, data) {
    var D = data.ivus, inp;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="iv-uf"></div>' + slider('p', D.slider, 0, 100, 0) + '<div class="iv-ut" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    inp = $('input', host);
    function paint() {
      var v = +inp.value, y = v * .16, ry = Math.max(1.5, 21 * (1 - v / 72)), art = v > 88 ? 13 : 15;
      $('.iv-uf', host).innerHTML = svg('iv-us', '0 0 320 190', 'Ultrasound view: a vein and an artery side by side', '<rect class="iv-ub" width="320" height="190" rx="12"/>' + p('iv-pr', 'M110 ' + (y - 14) + 'H210V' + (y + 14) + 'Q160 ' + (y + 24) + ' 110 ' + (y + 14) + 'Z') +
        [44, 66, 132, 150, 170].map(function (q, n) { return p('iv-ly', 'M0 ' + (q + (n < 2 ? y * .5 : 0)) + 'Q80 ' + (q + (n % 2 ? 8 : -6) + (n < 2 ? y : 0)) + ' 160 ' + (q + (n < 2 ? y : 0)) + 'T320 ' + (q + (n < 2 ? y * .5 : 0))); }).join('') +
        '<ellipse class="iv-uv" cx="116" cy="' + (98 + y * .5) + '" rx="' + (29 + v * .06) + '" ry="' + ry.toFixed(1) + '"/><g transform="translate(214 110)"><circle class="iv-ua" r="' + art + '"/></g>' +
        '<text x="116" y="' + (98 + y * .5 + ry + 17).toFixed(0) + '" text-anchor="middle">' + (v < 70 ? 'A' : 'A = vein') + '</text><text x="214" y="146" text-anchor="middle">' + (v < 70 ? 'B' : 'B = artery') + '</text>');
      $('[data-o]', host).textContent = v < 5 ? 'no pressure' : v < 70 ? 'pressing' : v < 89 ? 'firm' : 'very hard';
      $('.iv-ut', host).innerHTML = verdict(v < 5 ? 'info' : v < 70 ? 'info' : v < 89 ? 'normal' : 'moderate', D.texts[v < 5 ? 'start' : v < 70 ? 'mid' : v < 89 ? 'flat' : 'hard']);
    }
    inp.addEventListener('input', paint); paint();
  }

  /* ------------------------------------------------------------ 5) angle lab */
  var EX = 130, EY = 80, VT = 102, VB = 126, MAXL = 140;   // entry point, vein roof and floor
  function tip(a, L) { var y = EY + L * Math.sin(a * Math.PI / 180); return y >= VB ? 'thru' : y > VT + 2 ? 'vein' : 'skin'; }
  function Angle(host, data) {
    var D = data.ivangle, ph, ang, L, note, a, l;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="iv-nf"></div><div class="iv-ns">' + slider('a', D.angle, 5, 50, 40) + slider('l', D.push, 0, MAXL, 0) + '</div><div class="iv-nt" aria-live="polite"></div><div class="iv-nb"></div><p class="fine">' + D.note + '</p></div>';
    a = $('[data-k="a"]', host); l = $('[data-k="l"]', host);
    function fig(t) {
      var A = ang, LL = L, slid = ph === 'done' || ph === 'stuck';
      if (ph === 'low' || slid) { A = 15.2; LL = 130; }
      var r = A * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), tx = EX + LL * c, ty = EY + LL * s, back = 150 - LL, needle = ph !== 'done';
      var off = slid ? 58 : 0, ax = EX - (back + off) * c, ay = EY - (back + off) * s, red = t !== 'skin' || ph !== 'aim';
      var g = '<rect class="iv-sky" x="-60" y="-60" width="420" height="140"/><rect class="iv-sk1" x="-60" y="80" width="420" height="8"/><rect class="iv-fat" x="-60" y="88" width="420" height="52"/><rect class="iv-mus" x="-60" y="140" width="420" height="50"/><rect class="iv-vl" x="-60" y="' + VT + '" width="420" height="' + (VB - VT) + '"/>' + p('iv-fw', 'M284 114H322M311 107l11 7 -11 7M-14 114H36M24 107l12 7 -12 7');
      if (t === 'thru') g += '<ellipse class="iv-bru" cx="' + tx + '" cy="' + (VB + 12) + '" rx="34" ry="13"/>';
      if (slid) {
        var end = ph === 'stuck' ? 190 : 292;
        g += '<path class="iv-ca" d="M' + (EX - 22) + ' ' + (EY - 7) + 'L' + EX + ' ' + EY + 'L' + (EX + 82) + ' ' + (VT + 5) + 'Q' + (EX + 100) + ' 113 ' + Math.max(end, EX + 96) + ' 114"/>' + (ph === 'stuck' ? p('iv-valve', 'M' + (EX + 108) + ' 103q10 11 0 22') : '');
        g += '<g transform="translate(' + (EX - 22) + ' ' + (EY - 7) + ') rotate(' + A + ')"><rect class="iv-chub" x="-24" y="-7" width="26" height="14" rx="3"/></g>';
        if (needle) g += '<g transform="translate(' + (EX - 48 * c - 6) + ' ' + (EY - 48 * s - 2) + ') rotate(' + A + ')"><path class="iv-ne" d="M-14 0H22"/><rect class="iv-hub" x="-62" y="-9" width="48" height="18" rx="5"/><rect class="iv-fla" x="-56" y="-5" width="34" height="10" rx="3"/></g>';
      } else {
        g += '<g transform="translate(' + tx.toFixed(1) + ' ' + ty.toFixed(1) + ') rotate(' + A + ')"><path class="iv-ne" d="M-12 -1.500H-2L2 1.500H-12Z"/><path class="iv-ca" d="M-150 0H-9"/><rect class="iv-chub" x="-168" y="-7" width="20" height="14" rx="3"/><rect class="iv-hub" x="-216" y="-9" width="48" height="18" rx="5"/><rect class="iv-fla' + (red ? '' : ' no') + '" x="-210" y="-5" width="34" height="10" rx="3"/></g>';
      }
      g += '<g transform="translate(236 -34)"><rect class="iv-win" width="84" height="46" rx="9"/><rect class="iv-fla' + (red ? '' : ' no') + '" x="10" y="8" width="64" height="15" rx="4"/><text x="42" y="39" text-anchor="middle">chamber</text></g><text x="-22" y="76">skin</text><text x="246" y="135" class="iv-w">vein</text>' + (ph === 'aim' ? '<text class="iv-dg" x="' + (EX + 14) + '" y="66">' + ang + '°</text>' : '');
      return svg('iv-ang', '-28 -44 356 210', 'Side view: needle and catheter going through the skin toward a vein', g);
    }
    function paint(focus) {
      var t = tip(ang, L), T = D.texts, b = '', m, sev;
      if (ph === 'aim') {
        if (t === 'vein') { ph = 'flash'; }
        else if (t === 'thru') ph = 'thru';
      }
      a.disabled = l.disabled = ph !== 'aim';
      a.value = ang; l.value = L;
      $('[data-o="a"]', host).textContent = ang + '°'; $('[data-o="l"]', host).textContent = L ? Math.round(L / MAXL * 100) + '%' : 'not in yet';
      if (ph === 'aim') {
        m = L < 6 ? T.start : ang < 10 ? (L > MAXL - 4 ? T.flatEnd : T.flat) : ang > 30 ? T.steep : T.skin;
        sev = L < 6 ? 'info' : m === T.skin ? 'info' : 'moderate';
      } else { m = T[ph]; sev = { flash: 'info', low: 'info', stuck: 'moderate', done: 'normal', thru: 'critical' }[ph]; }
      if (ph === 'flash' && ang > 30) m = T.steepFlash;
      var B = { flash: ['ram', 'lower', 'thread'], low: ['needle', 'slide'], stuck: ['rethread', 'stop'], thru: ['again'], done: ['again'] }[ph] || (L > 5 ? ['again'] : []);
      b = B.map(function (k) { return '<button type="button" class="' + (k === 'again' ? 'btn btn-ghost' : 'ngt-o') + '" data-b="' + k + '">' + (k === 'again' ? icon('refresh') : '') + esc(D.btn[k]) + '</button>'; }).join('');
      $('.iv-nf', host).innerHTML = fig(ph === 'aim' ? t : ph === 'thru' ? 'thru' : 'vein');
      $('.iv-nt', host).innerHTML = (note ? verdict('critical', note) : '') + verdict(sev, m);
      $('.iv-nb', host).innerHTML = b;
      each(host, '[data-b]', function (x) { act(x.dataset.b); });
      if (focus) { var f = $('[data-b]', host); if (f) f.focus({ preventScroll: true }); }
    }
    function act(k) {
      note = '';
      if (k === 'again') return start(true);
      if (k === 'ram' || k === 'needle') { ph = 'thru'; note = D.texts.ram; ang = Math.max(ang, 28); L = Math.min(MAXL, Math.ceil((VB - EY + 4) / Math.sin(ang * Math.PI / 180))); }
      if (k === 'thread') note = D.texts.noLow;
      if (k === 'lower') ph = 'low';
      if (k === 'slide') ph = 'stuck';
      if (k === 'rethread') note = D.texts.shear;
      if (k === 'stop') ph = 'done';
      paint(true);
    }
    function start(f) { ph = 'aim'; ang = 40; L = 0; note = ''; paint(); if (f) a.focus({ preventScroll: true }); }
    a.addEventListener('input', function () { ang = +a.value; paint(); });
    l.addEventListener('input', function () { L = +l.value; paint(); });
    start();
  }

  /* ------------------------------------------------------------ 6) how often to look */
  function Often(host, data) {
    var D = data.ivoften, cur = 0;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="iv-of" role="group" aria-label="Patient">' + D.rows.map(function (x, i) {
      var d = [], t = 0; while (t <= 240) { d.push(t); t += x.first && t < x.first[1] ? x.first[0] : x.every; }
      return '<button type="button" data-i="' + i + '" style="' + sevVars(x.sev) + '"><span><b>' + esc(x.label) + '</b><small>' + esc(x.sub) + '</small></span><svg viewBox="-6 0 252 20" aria-hidden="true"><path class="iv-ln" d="M0 10H240"/>' + d.map(function (q) { return '<circle cx="' + q + '" cy="10" r="5"/>'; }).join('') + '</svg></button>';
    }).join('') + '</div><div class="iv-ax" aria-hidden="true"><i></i><div><span>now</span><span>1 h</span><span>2 h</span><span>3 h</span><span>4 h</span></div></div><div class="iv-ot" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint() { pressed($$('.iv-of button', host), function (b) { return +b.dataset.i === cur; }); $('.iv-ot', host).innerHTML = verdict(D.rows[cur].sev, D.rows[cur].text); }
    each(host, '.iv-of button', function (b) { cur = +b.dataset.i; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 7) site pictures */
  function site(o) { // forearm: elbow left, hand right; o.k = picture id, o.dark, o.s = swelling 0..1
    var k = o.k, s = o.s || 0, cl = o.dark ? ' dk' : '', up = 30 - s * 24, dn = 100 + s * 24, w = 46 + s * 54, X = 140;
    var pale = k === 'artery' ? ' pale' : '';
    var g = p('iv-sf' + cl, 'M-10 22Q' + ((X - w) / 2) + ' 23 ' + (X - w) + ' 28C' + (X - w * .5) + ' ' + up + ' ' + (X + w * .5) + ' ' + up + ' ' + (X + w) + ' 34L250 36V96L' + (X + w) + ' 97C' + (X + w * .5) + ' ' + dn + ' ' + (X - w * .5) + ' ' + dn + ' ' + (X - w) + ' 102Q' + ((X - w) / 2) + ' 108 -10 110Z') +
      p('iv-sf' + cl + pale, 'M246 36C262 30 280 28 296 32L326 34C334 35 334 46 326 46H308L334 50C342 52 341 62 333 62L310 61L332 68C339 71 336 80 328 79L304 74L320 84C325 89 319 95 313 92L286 88C276 104 262 110 254 104C248 100 248 98 246 96Z') + p('iv-crease', 'M248 40C244 58 244 78 248 94');
    if (k !== 'phleb') g += p('iv-sv' + cl, 'M-10 62C40 58 90 68 ' + X + ' 65C180 62 220 66 250 64');
    if (s) g += '<ellipse class="iv-swe' + (k === 'extra' ? ' ex' : '') + cl + '" cx="' + X + '" cy="65" rx="' + (w * .8) + '" ry="' + (16 + s * 28) + '"/>';
    if (k === 'phleb') g += p('iv-red2' + cl, 'M14 60C50 58 90 68 146 65') + p('iv-red1' + cl, 'M14 60C50 58 90 68 146 65');
    if (k === 'infect') g += '<circle class="iv-hal' + cl + '" cx="146" cy="65" r="34"/><circle class="iv-hal' + cl + '" cx="146" cy="65" r="22"/><path class="iv-pus" d="M146 60c-9 8-9 18 0 18s9-10 0-18z"/>';
    if (k === 'hema') g += p('iv-bl' + cl, 'M104 56C112 38 150 36 172 48C194 56 190 84 168 90C146 98 112 94 104 80C100 72 100 64 104 56Z');
    if (k === 'extra') g += '<ellipse class="iv-nec" cx="' + (X - 8) + '" cy="62" rx="22" ry="13"/><circle class="iv-bli" cx="' + (X - 38) + '" cy="50" r="7"/><circle class="iv-bli" cx="' + (X - 28) + '" cy="82" r="5.500"/><circle class="iv-bli" cx="' + (X + 22) + '" cy="46" r="6"/>';
    if (k === 'nerve') g += p('iv-zap', 'M168 58l22 -8 -4 12 26 -8 -5 12 30 -8M172 74l24 4 -7 9 28 0 -6 9 34 -2');
    if (k === 'artery') g += p('iv-pul', 'M112 40q10 -8 20 0M106 32q16 -12 32 0');
    // catheter + tubing
    var red = k === 'artery' ? ' red' : '';
    if (o.out) return g;
    g += p('iv-c1', 'M' + (X + 6) + ' 65L170 60') + '<rect class="iv-chub" x="168" y="53" width="22" height="13" rx="3" transform="rotate(-6 168 60)"/>';
    if (!o.off) g += p('iv-tb', 'M190 57C212 52 216 22 238 18S290 14 340 10') + p('iv-tb2' + red, 'M190 57C212 52 216 22 238 18S290 14 340 10');
    if (o.film !== false) g += '<rect class="iv-film" x="112" y="42" width="88" height="46" rx="8"/>';
    return g;
  }
  function Sites(host, data) {
    var D = data.ivsite, cur = 1, dark = false;
    var SW = { infil: .55, extra: .5 };
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="iv-sg" role="group" aria-label="Site"></div><div class="iv-sd"></div></div>';
    function paint() {
      $('.iv-sg', host).innerHTML = D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === cur) + '" style="' + sevVars(x.sev) + '"><svg viewBox="66 0 170 130" aria-hidden="true">' + site({ k: x.id, dark: dark, s: SW[x.id] }) + '</svg><b>' + esc(x.label) + '</b></button>'; }).join('');
      var x = D.items[cur];
      $('.iv-sd', host).innerHTML = '<div class="ngt-two iv-two"><div class="iv-sp">' + svg('iv-big', '0 0 340 130', x.label, site({ k: x.id, dark: dark, s: SW[x.id] })) + '<div class="iv-tn" role="group" aria-label="Skin tone"><button type="button" data-t="0" aria-pressed="' + !dark + '">' + esc(D.light) + '</button><button type="button" data-t="1" aria-pressed="' + dark + '">' + esc(D.dark) + '</button></div></div><div aria-live="polite"><p class="ngt-nm">' + esc(x.label) + '</p><p class="iv-see">' + x.see + (dark && x.dark ? ' ' + x.dark : '') + '</p><ol class="iv-do" style="' + sevVars(x.sev) + '">' + x.act.map(function (t) { return '<li><span>' + t + '</span></li>'; }).join('') + '</ol></div></div>';
      each(host, '.iv-sg button', function (b) { cur = +b.dataset.i; paint(); $('.iv-sg button[data-i="' + cur + '"]', host).focus({ preventScroll: true }); });
      each(host, '.iv-tn button', function (b) { dark = b.dataset.t === '1'; paint(); $('.iv-tn button[data-t="' + (dark ? 1 : 0) + '"]', host).focus({ preventScroll: true }); });
    }
    paint();
  }
  function Grade(host, data) {
    var D = data.ivgrade, inp;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="iv-gf"></div>' + slider('g', D.slider, 0, D.grades.length - 1, 1) + '<div class="iv-gt" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    inp = $('input', host);
    function paint() {
      var v = +inp.value, x = D.grades[v];
      $('.iv-gf', host).innerHTML = svg('iv-big', '0 0 340 130', 'Forearm, ' + x.label, site({ k: v === 4 ? 'extra' : 'good', s: [0, .2, .5, .8, 1][v] }));
      $('[data-o]', host).textContent = x.label; $('.iv-gt', host).innerHTML = verdict(x.sev, x.text);
    }
    inp.addEventListener('input', paint); paint();
  }

  /* ------------------------------------------------------------ 8) leak simulator */
  var LEAK = { right: ['stop', 'line', 'call', 'draw', 'mark', 'anti', 'warm', 'lift', 'out'], wrong: ['flush', 'cold', 'rub', 'slow'] };
  function Leak(host, data) {
    var D = data.ivleak, ord = shuffle(D.acts), did, map, min, bad, msg, sw;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><p class="ngt-cue iv-who">' + D.who + '</p><div class="iv-lf"></div><div class="iv-lt" aria-live="polite"></div><div class="iv-la"></div></div>';
    function has(k) { return did.indexOf(k) >= 0; }
    function why(k) { // reason an action cannot be done yet ('' = fine)
      if (LEAK.wrong.indexOf(k) >= 0) return D.no[k];
      if (!has('stop') && k !== 'stop') return D.early.first;
      if (k === 'anti' && !has('call')) return D.early.order;
      if (k === 'out' && !(has('draw') && has('anti'))) return D.early.last;
      return '';
    }
    function paint(focus) {
      var end = did.length === LEAK.right.length, on = has('line');
      $('.iv-lf', host).innerHTML = '<div class="iv-lh"><span class="' + (map < 60 ? 'lo' : '') + '">MAP <b>' + map + '</b></span><span class="' + (on ? '' : 'lo') + '">Pressor: <b>' + (!has('stop') ? 'leaking' : on ? 'left arm' : 'OFF') + '</b></span><span><b>' + did.length + '</b> of ' + LEAK.right.length + '</span></div>' +
        svg('iv-big', '0 0 340 130', 'Forearm with a leaking IV', site({ k: 'leak', s: sw, off: has('draw'), out: has('out') }) + (has('mark') ? '<ellipse class="iv-pen" cx="140" cy="65" rx="' + ((46 + sw * 54) * .88) + '" ry="' + (20 + sw * 28) + '"/>' : '') + (has('warm') ? p('iv-hot', 'M108 24c-6 -8 6 -10 0 -18M136 22c-6 -8 6 -10 0 -18M164 24c-6 -8 6 -10 0 -18') : ''));
      $('.iv-lt', host).innerHTML = msg + (end ? verdict('normal', D.done.replace('{min}', min)) + '<p class="fine">' + (bad ? bad + ' unsafe or early tap' + (bad > 1 ? 's' : '') + '.' : 'No wrong taps.') + '</p><button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Again</button>' : has('stop') && !on && map < 60 ? verdict('critical', D.low) : '');
      $('.iv-la', host).innerHTML = end ? '' : ord.map(function (x) { var d = has(x.id); return '<button type="button" class="ngt-o' + (d ? ' yes' : '') + '" data-k="' + x.id + '"' + (d ? ' disabled' : '') + '>' + icon(d ? 'check' : x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('');
      each(host, '[data-k]', function (b) {
        var k = b.dataset.k, w = why(k);
        if (w) { bad += 1; msg = verdict('critical', w); if (k === 'flush' || k === 'slow' || k === 'rub') sw = Math.min(1, sw + .12); }
        else { did.push(k); msg = verdict('normal', D.ok[k]); if (k === 'line') map = 67; if (k === 'lift') sw = Math.max(.3, sw - .15); if (k === 'anti') sw = Math.max(.3, sw - .1); }
        if (has('stop') && !has('line')) map = Math.max(46, map - 4);
        min = Math.min(min, map); paint(k);
      });
      each(host, '.ngt-ag', function () { start(); });
      if (focus) { var f = $('[data-k="' + focus + '"]:not(:disabled)', host) || $('[data-k]:not(:disabled)', host) || $('.ngt-ag', host); if (f) f.focus({ preventScroll: true }); }
    }
    function start() { did = []; map = 68; min = 68; bad = 0; msg = ''; sw = .45; ord = shuffle(D.acts); paint(); }
    start();
  }

  /* ------------------------------------------------------------ 9) warm or cold */
  function Temp(host, data) {
    var D = data.ivtemp, cur = [0, 0];
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="iv-tg">' + D.cols.map(function (c, i) {
      return '<div class="iv-tc ' + c.id + '"><p>' + icon(c.id === 'warm' ? 'ivsun' : c.id === 'cold' ? 'snow' : 'info') + esc(c.label) + '</p><div>' + c.items.map(function (x, n) { return '<button type="button" data-c="' + i + '" data-n="' + n + '">' + esc(x.name) + '</button>'; }).join('') + '</div></div>';
    }).join('') + '</div><div class="iv-tt" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var c = D.cols[cur[0]], x = c.items[cur[1]];
      pressed($$('.iv-tg button', host), function (b) { return +b.dataset.c === cur[0] && +b.dataset.n === cur[1]; });
      $('.iv-tt', host).innerHTML = '<p class="ngt-nm">' + esc(x.name) + '</p><dl class="ngt-dl"><dt>Pack</dt><dd><b>' + esc(c.label) + '</b></dd><dt>Antidote</dt><dd>' + x.anti + '</dd><dt>Know</dt><dd>' + x.text + '</dd></dl>';
    }
    each(host, '.iv-tg button', function (b) { cur = [+b.dataset.c, +b.dataset.n]; paint(); });
    paint();
  }

  S.register('ivgauge', Gauge, 'ivgauge');
  S.register('ivmatch', Match, 'ivmatch');
  S.register('ivarm', Arm, 'ivarm');
  S.register('ivus', Us, 'ivus');
  S.register('ivangle', Angle, 'ivangle');
  S.register('ivoften', Often, 'ivoften');
  S.register('ivsite', Sites, 'ivsite');
  S.register('ivgrade', Grade, 'ivgrade');
  S.register('ivleak', Leak, 'ivleak');
  S.register('ivtemp', Temp, 'ivtemp');
  window.IvUI = { tip: tip, LEAK: LEAK };
})();
