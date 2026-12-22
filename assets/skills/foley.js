/*!
 * FoleyUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/foley-care.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js; styles in foley.css (it also uses the shared .ngt classes
 * of ngt.css: cards, chips, verdict box, sliders). All drawings are original and simplified.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   foorder   { title, prompt (html), items:[{t, d? (small line), no (html: why not yet)}] in the right order, done (html) }   tap what comes next
 *   foanat    { title, views:[{id:'m'|'f'|'w', label, facts:[[label, html]], say:{start, mid, urine, deep, bad, good} (html)}], btn:{on, off, wait? (too early)}, slider, note (html) }
 *               side-view cutaway: slide the catheter in, then try the balloon.  'w' = wrong opening (no balloon button)
 *   fofind    { title?, scenes:[{id:'bedA'|'bedB'|'field', label, cue (html), faults:[{id, label, why (html)}], ok:[{id, label, why (html)}]}], word, done (html) }
 *               tap what is wrong in the drawing; bed scenes repair themselves as faults are found
 *   fourine   { cards:[{name, color, kind?:'clot'|'cloud'|'bag', sev, tag, think (html), act (html)}] }
 *   focalc    { title, wt:[min,max,start], ml:[min,max,start], hrs:[min,max,start], high (mL/h), texts:{zero, ok, soon, s1, s2, s3, high} (html), note (html) }
 *   fopat     { goal (mL/h), who, items:[{id, label, sev, bars:[mL per hour], lead (html), steps:[html]}] }
 *   focbi     { title, start:{in, out, h}, texts:{neg, zero, ok, low} (html), note (html) }     true urine = out - in
 *   fovoid    { title, start, texts:{sLow, sHigh, sTop (500+), aLow, aMid, aHigh} (html), note (html) }       bladder scan after the catheter is out
 *
 * PUBLIC: window.FoleyUI = { stage(kg, mL, h), anat }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('FoleyUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    fobladder: '<path d="M4 9c0 6 3 10 7 10h2c4 0 7-4 7-10-3-2-13-2-16 0z"/><path d="M12 19v3M6 8 4 3M18 8l2-5"/>',
    fobag: '<path d="M6 5h12v13a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM12 5V2"/><path d="M6 13h12"/>',
    foscan: '<path d="M8 3h8l-1 6H9z"/><path d="M7 13a7 7 0 0 1 10 0M4.500 17a11 11 0 0 1 15 0"/>',
    fourinal: '<path d="M7 9h9a4 4 0 0 1 4 4v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z"/><path d="M8 9 6 3h6l1 6"/>',
    foloop: '<path d="M3 5c6 0 6 6 6 9a4 4 0 0 0 8 0c0-5-6-5-6-1 0 5 5 7 10 7"/>',
    foballoon: '<path d="M12 2v5M12 17v5"/><ellipse cx="12" cy="12" rx="7" ry="5"/>',
    fostraight: '<path d="M4 20 17 7"/><circle cx="18.500" cy="5.500" r="2.500"/><path d="M4 20h5"/>',
    foscale: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M6 9V6h12v3M9 14h6"/>',
    fosheath: '<path d="M8 3h8v9a4 4 0 0 1-8 0zM12 16v5M7 6h10"/>',
    foleak: '<path d="M12 2v8"/><path d="M6 13c-2 3-2 5 0 5s2-2 0-5zM18 13c-2 3-2 5 0 5s2-2 0-5zM12 15c-2 3-2 5 0 5s2-2 0-5z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function p(cls, d) { return '<path class="' + cls + '" d="' + d + '"/>'; }
  function fmt(n) { return n.toLocaleString('en-US').replace('-', '−'); }
  function slider(k, label, a, b, st, v) { return '<label class="ngt-sl"><span>' + esc(label) + ' <b data-o="' + k + '"></b></span><input type="range" class="rng-neu" data-k="' + k + '" min="' + a + '" max="' + b + '" step="' + st + '" value="' + v + '"></label>'; }

  /* ------------------------------------------------------------ 1) steps in order */
  function Order(host, data) {
    var D = data.foorder, N = D.items.length, ord, at, miss;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><p class="fo-pr">' + D.prompt + '</p><div class="fo-ol"></div><div class="fo-of" aria-live="polite"></div></div>';
    function paint(msg) {
      var list = at >= N ? D.items.map(function (x, i) { return i; }) : ord;
      $('.fo-ol', host).innerHTML = list.map(function (n) {
        var x = D.items[n], ok = n < at;
        return '<button type="button" class="ngt-o fo-ob' + (ok ? ' yes' : '') + '" data-n="' + n + '"' + (ok ? ' disabled' : '') + '><i>' + (ok ? n + 1 : '?') + '</i><span>' + esc(x.t) + (ok && x.d ? '<small>' + esc(x.d) + '</small>' : '') + '</span></button>';
      }).join('');
      $('.fo-of', host).innerHTML = at >= N ? verdict('normal', D.done) + '<button type="button" class="btn btn-ghost fo-ag">' + icon('refresh') + 'Mix them again</button><p class="fine">' + (miss ? miss + ' wrong tap' + (miss > 1 ? 's' : '') + ' on the way.' : 'No wrong taps.') + '</p>' : msg || '';
      each(host, '.fo-ob', function (b) {
        var n = +b.dataset.n;
        if (n === at) { at += 1; paint(); } else { miss += 1; paint(verdict('severe', '<b>Not yet.</b> ' + D.items[n].no)); }
        var f = at >= N ? $('.fo-ag', host) : $('.fo-ob[data-n="' + n + '"]:not(:disabled)', host) || $('.fo-ob:not(:disabled)', host); if (f) f.focus({ preventScroll: true });
      });
      each(host, '.fo-ag', start);
    }
    function start() { at = 0; miss = 0; do { ord = shuffle(D.items.map(function (x, i) { return i; })); } while (ord[0] === 0); paint(); }
    start();
  }

  /* ------------------------------------------------------------ 2) side view: slide the catheter in */
  function curve(pts) { // smooth line through the points, sampled
    var out = [], i, t;
    for (i = 0; i < pts.length - 1; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)];
      for (t = 0; t < 1; t += .1) out.push([0, 1].map(function (k) { return .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); }));
    }
    out.push(pts[pts.length - 1]);
    var L = [0]; for (i = 1; i < out.length; i++) L.push(L[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
    return { p: out, l: L, len: L[L.length - 1] };
  }
  function at(c, s) { s = clamp(s, 0, c.len); for (var i = 1; i < c.l.length; i++) if (s <= c.l[i]) { var f = (s - c.l[i - 1]) / ((c.l[i] - c.l[i - 1]) || 1); return [c.p[i - 1][0] + (c.p[i][0] - c.p[i - 1][0]) * f, c.p[i - 1][1] + (c.p[i][1] - c.p[i - 1][1]) * f]; } return c.p[c.p.length - 1]; }
  function part(c, a, b) { var q = [at(c, a)]; c.p.forEach(function (x, i) { if (c.l[i] > a && c.l[i] < b) q.push(x); }); q.push(at(c, b)); return q.map(function (x) { return x[0].toFixed(1) + ',' + x[1].toFixed(1); }).join(' '); }
  // out = points outside the body (far end first), inn = opening to bladder; neck = index in inn of the bladder neck
  var AN = {
    m: { out: [[-330, -40], [-200, 20], [-90, 62], [-20, 88], [18, 103]], inn: [[46, 114], [88, 134], [126, 154], [158, 170], [180, 160], [185, 140], [185, 118], [188, 90], [200, 66]], neck: 6 },
    f: { out: [[-90, 214], [-20, 236], [60, 236], [112, 220], [138, 200]], inn: [[150, 178], [161, 150], [173, 121], [181, 98], [192, 74]], neck: 2 },
    w: { out: [[-90, 226], [-10, 244], [80, 240], [140, 220], [164, 204]], inn: [[176, 186], [190, 160], [208, 128]], neck: 9 }
  };
  Object.keys(AN).forEach(function (k) {
    var a = AN[k], o = curve(a.out.concat([a.inn[0]])), i = curve(a.inn);
    a.c = curve(a.out.concat(a.inn)); a.o = o.len; a.total = i.len; a.nk = a.neck < a.inn.length ? curve(a.inn.slice(0, a.neck + 1)).len : 9999; a.L = i.len + 16;
  });
  function depth(k, f) { // f 0..1
    var a = AN[k], s = 4 + f * (a.total - 4);
    return { s: s, urine: s > a.nk + 6, safe: k !== 'w' && f >= .97, end: f >= .97 };
  }
  function body(k, urine) {
    var g = k === 'm' ?
      '<path class="fo-shaft-o" d="M130 156L58 119"/>' + p('fo-skin', 'M66 -10C70 40 84 82 104 120C108 140 112 158 118 170C140 184 170 194 204 198C232 202 262 214 286 206C318 194 350 150 350 90V-10Z') + '<path class="fo-shaft" d="M150 166L58 119"/>' + p('fo-gut', 'M262 20C276 60 244 92 250 130C254 160 268 176 272 208') + '<ellipse class="fo-bone" cx="126" cy="110" rx="21" ry="13" transform="rotate(38 126 110)"/><ellipse class="fo-pros" cx="185" cy="136" rx="22" ry="18"/>' + '<polyline class="fo-ur" points="' + part(AN.m.c, AN.m.o, AN.m.o + AN.m.nk + 4) + '"/>' :
      p('fo-skin', 'M66 -10C70 40 84 92 108 138C120 162 134 176 152 182C180 190 214 196 240 202C262 212 292 212 308 190C330 164 350 130 350 90V-10Z') + p('fo-gut', 'M272 20C290 60 258 96 258 134C258 164 260 182 262 206') + '<ellipse class="fo-bone" cx="128" cy="126" rx="20" ry="13" transform="rotate(48 128 126)"/>' + p('fo-vag', 'M176 188L192 158L212 122') + '<path class="fo-ut" d="M206 126C200 104 204 74 220 58C238 46 252 62 246 82C240 102 226 118 216 130Z"/>' + '<polyline class="fo-ur" points="' + part(AN.f.c, AN.f.o, AN.f.o + AN.f.nk + 4) + '"/>';
    var b = k === 'm' ? [188, 84] : [180, 88];
    return g + '<ellipse class="fo-bl" cx="' + b[0] + '" cy="' + b[1] + '" rx="46" ry="34"/><clipPath id="foB' + k + '"><ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="43" ry="31"/></clipPath><rect class="fo-pee" clip-path="url(#foB' + k + ')" x="130" y="' + (urine ? b[1] - 2 : b[1] - 16) + '" width="110" height="60"/>';
  }
  function labels(k) {
    var L = k === 'm' ? [[188, 44, 'bladder', 'middle'], [212, 142, 'prostate', 'start'], [90, 172, 'urethra', 'middle'], [280, 34, 'rectum', 'start']] : [[158, 48, 'bladder', 'middle'], [142, 158, 'urethra', 'end'], [218, 168, 'vagina', 'start'], [250, 58, 'uterus', 'middle'], [288, 34, 'rectum', 'start']];
    return L.map(function (q) { return '<text x="' + q[0] + '" y="' + q[1] + '" text-anchor="' + q[3] + '">' + q[2] + '</text>'; }).join('');
  }
  function Anat(host, data) {
    var D = data.foanat, cur = 0, f = 0, inf = 0;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-3" role="group" aria-label="View">' + D.views.map(function (v, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(v.label) + '</button>'; }).join('') + '</div><div class="ngt-two"><div class="fo-af"></div><div>' +
      '<label class="ngt-sl fo-ds"><span>' + esc(D.slider) + ' <b></b></span><input type="range" class="rng-neu" min="0" max="100" step="1" value="0"></label><button type="button" class="btn fo-inf"></button><div class="fo-at" aria-live="polite"></div><dl class="ngt-dl fo-facts"></dl></div></div><p class="fine">' + D.note + '</p></div>';
    var inp = $('input', host), btn = $('.fo-inf', host);
    function paint() {
      var v = D.views[cur], k = v.id, a = AN[k], d = depth(k, f / 100), s = d.s, c = a.c, o = a.o, good = inf && d.safe;
      var bo = k === 'f' ? 34 : 26; if (good) s = a.nk + (k === 'f' ? 47 : 40);
      var tip = at(c, o + s), bal = at(c, o + s - bo), hub = o + s - a.L, h = at(c, hub), h2 = at(c, Math.max(0, hub - 8)), an = Math.atan2(h[1] - h2[1], h[0] - h2[0]) * 180 / Math.PI;
      var g = body(k === 'w' ? 'f' : k, d.urine) + '<polyline class="fo-cath" points="' + part(c, Math.max(0, hub), o + s) + '"/>' + (d.urine ? '<polyline class="fo-flow" points="' + part(c, Math.max(0, hub), o + s - 3) + '"/>' : '') +
        '<g transform="translate(' + h[0] + ' ' + h[1] + ') rotate(' + an + ')"><path class="fo-hub" d="M2 -4H-12L-28 -13V-5L-16 0L-28 5V13L-12 4H2Z"/></g>' +
        (inf ? '<circle class="fo-ba' + (good ? '' : ' bad') + '" cx="' + bal[0] + '" cy="' + bal[1] + '" r="' + (good ? 13 : 11) + '"/>' + (good ? '' : '<path class="fo-ouch" d="M' + (bal[0] - 24) + ' ' + (bal[1] - 14) + 'l-9 -6M' + (bal[0] + 20) + ' ' + (bal[1] - 14) + 'l9 -6M' + (bal[0] + 20) + ' ' + (bal[1] + 14) + 'l9 6"/>') : '') +
        '<circle class="fo-tip" cx="' + tip[0] + '" cy="' + tip[1] + '" r="5"/>' + labels(k === 'w' ? 'f' : k);
      $('.fo-af', host).innerHTML = '<svg class="ngt-svg fo-an" viewBox="-18 -4 354 246" role="img" aria-label="Side view of the lower body with bladder and urethra. ' + esc(v.label) + '">' + g + '</svg>';
      $('.fo-ds b', host).textContent = f >= 97 ? (k === 'w' ? 'stop' : k === 'f' ? 'deep enough' : 'at the hub') : f + '%';
      var early = !inf && s < bo + 14; // balloon would still be outside the body
      inp.disabled = !!inf; btn.hidden = k === 'w'; btn.disabled = early;
      btn.innerHTML = icon(inf ? 'refresh' : 'foballoon') + esc(inf ? D.btn.off : early && D.btn.wait ? D.btn.wait : D.btn.on);
      var t = v.say, key = inf ? (good ? 'good' : 'bad') : d.end ? 'deep' : d.urine ? 'urine' : f > 4 ? 'mid' : 'start';
      $('.fo-at', host).innerHTML = verdict(key === 'bad' ? 'critical' : key === 'good' || (key === 'deep' && k !== 'w') ? 'normal' : key === 'urine' || k === 'w' ? 'moderate' : 'info', t[key]);
    }
    function view(i) {
      cur = i; f = 0; inf = 0; inp.value = 0;
      pressed($$('.ngt-3 button', host), function (b) { return +b.dataset.i === i; });
      $('.fo-facts', host).innerHTML = D.views[i].facts.map(function (q) { return '<dt>' + esc(q[0]) + '</dt><dd>' + q[1] + '</dd>'; }).join('');
      paint();
    }
    each(host, '.ngt-3 button', function (b) { view(+b.dataset.i); });
    inp.addEventListener('input', function () { f = +inp.value; paint(); });
    btn.addEventListener('click', function () { inf = inf ? 0 : 1; paint(); });
    view(0);
  }

  /* ------------------------------------------------------------ 3) find what is wrong */
  function bed() {
    return p('fo-floor', 'M0 234H340') + p('fo-frame', 'M20 146H322M44 146V226M300 146V226') + '<circle class="fo-wheel" cx="44" cy="228" r="6"/><circle class="fo-wheel" cx="300" cy="228" r="6"/>' +
      '<path class="fo-frame" d="M18 146V62M322 146V96"/><path class="fo-mat" d="M20 142V126L34 122L92 74C98 70 104 76 100 82L84 122H322V142Z"/><path class="fo-pil" d="M44 96C42 84 66 60 80 62C92 66 74 104 60 106C52 106 46 104 44 96Z"/>' +
      '<circle class="fo-head" cx="82" cy="66" r="17"/><path class="fo-hr" d="M66 60C68 42 94 42 98 58C90 52 76 52 72 64Z"/><path class="fo-gown" d="M84 80C94 74 106 80 112 88C126 104 150 100 172 100C182 100 184 120 172 122H86C74 116 74 92 84 80Z"/><path class="fo-leg" d="M172 110C200 96 226 110 300 112"/><path class="fo-foot" d="M302 114V98"/>' +
      '<path class="fo-sheet" d="M250 122C250 100 300 98 318 112V124H250Z"/>';
  }
  function bag(x, y, fill, extra) {
    var h = 52, fh = (h - 8) * fill;
    return '<rect class="fo-bag" x="' + x + '" y="' + y + '" width="38" height="' + h + '" rx="5"/><rect class="fo-pee" x="' + (x + 3) + '" y="' + (y + h - 3 - fh) + '" width="32" height="' + fh + '" rx="3"/><path class="fo-tick" d="M' + (x + 26) + ' ' + (y + 14) + 'h9M' + (x + 26) + ' ' + (y + 25) + 'h9M' + (x + 26) + ' ' + (y + 36) + 'h9"/>' + (extra || '');
  }
  var SCN = {
    bedA: { box: '0 34 340 206', draw: function (d) {
      var low = d.onbed, j = d.open, bx = low ? 236 : 256, by = low ? 160 : 68;
      return bed() + (d.free ? '<rect class="fo-strap" x="200" y="95" width="13" height="20" rx="3" transform="rotate(8 206 105)"/>' : '') +
        p('fo-tube cat', 'M178 108C190 98 204 102 ' + (j ? '230 106' : '222 105')) +
        p('fo-tube', (j ? 'M230 106' : 'M240 116') + (low ? 'C246 110 250 130 ' + (bx + 19) + ' ' + by : 'C250 118 252 60 ' + (bx + 19) + ' ' + by)) + (j ? '<rect class="fo-jn" x="222" y="101" width="14" height="9" rx="2"/>' : '<circle class="fo-end" cx="223" cy="105" r="4"/><circle class="fo-end" cx="239" cy="116" r="4"/><path class="fo-dr" d="M226 113c-3 5-3 8 0 8s3-3 0-8z"/>') +
        (low ? p('fo-hook', 'M' + (bx + 8) + ' 146V160M' + (bx + 30) + ' 146V160') : '') + bag(bx, by, .4);
    }, pts: function (d) { return { onbed: d.onbed ? [255, 186] : [275, 84], open: [238, d.open ? 108 : 112], free: [192, 105], head: [80, 66], rail: [44, 190] }; }, r: { open: 22, free: 22 } },
    bedB: { box: '0 34 340 206', draw: function (d) {
      var by = d.floor ? 160 : 180, bx = 236, f = d.full ? .12 : 1, tx = bx + 19;
      return bed() + '<rect class="fo-strap" x="200" y="95" width="13" height="20" rx="3" transform="rotate(8 206 105)"/>' + p('fo-tube cat', 'M178 108C190 98 204 102 222 105') + '<rect class="fo-jn" x="220" y="101" width="14" height="9" rx="2"/>' +
        p('fo-tube' + (d.loop ? '' : ' pee'), d.loop ? 'M234 106C250 108 ' + tx + ' 130 ' + tx + ' ' + by : 'M234 106C236 130 182 170 178 196C176 222 206 222 208 196C210 170 236 152 ' + tx + ' ' + by) +
        p('fo-hook', 'M' + (bx + 8) + ' 146V' + by + 'M' + (bx + 30) + ' 146V' + by) + bag(bx, by, f) +
        '<path class="fo-jug" d="M' + (d.spig ? 300 : 286) + ' 200h34l-3 33h-28z"/>' + (d.spig ? p('fo-spout', 'M274 ' + (by + 44) + 'h7v-14') : p('fo-spout', 'M274 ' + (by + 44) + 'C284 ' + (by + 40) + ' 288 196 296 190C304 188 304 204 304 216'));
    }, pts: function (d) { var by = d.floor ? 160 : 180; return { floor: [250, by + 50], full: [252, by + 4], loop: d.loop ? [252, 128] : [192, 200], spig: [306, 202], strap: [206, 104], head: [80, 66] }; }, r: { floor: 22, full: 22, strap: 22 } },
    field: { box: '0 6 340 232', draw: function () {
      return '<rect class="fo-tbl" x="6" y="12" width="328" height="220" rx="10"/><rect class="fo-drape" x="44" y="30" width="238" height="178"/><rect class="fo-inch" x="58" y="44" width="210" height="150"/>' +
        p('fo-wet', 'M74 172C70 156 90 148 104 154C122 148 132 166 122 178C112 192 80 190 74 172Z') + '<rect class="fo-tray" x="112" y="66" width="132" height="74" rx="8"/>' +
        '<rect class="fo-gel" x="122" y="78" width="26" height="36" rx="3"/><path class="fo-gc" d="M128 86h14M128 92h14"/><g transform="translate(166 100)"><rect class="fo-syr" x="0" y="-8" width="48" height="16" rx="3"/><rect class="fo-wtr" x="2" y="-6" width="34" height="12"/><path class="fo-pl" d="M48 0h16M64 -7V7M0 0h-8"/></g>' +
        '<g><rect class="fo-pk" x="150" y="20" width="58" height="26" rx="4"/><path class="fo-gc" d="M158 28h42M158 36h30"/></g>' +
        p('fo-tube cat', 'M206 168C186 190 160 172 176 158C196 144 246 152 262 162C284 172 300 172 316 190') + '<circle class="fo-tip" cx="316" cy="190" r="5"/>' +
        '<path class="fo-arm" d="M64 236C72 200 82 160 92 124"/><path class="fo-hand" d="M84 128C80 112 82 98 88 98C91 98 91 108 92 108C93 100 97 92 100 94C104 96 100 108 101 110C104 104 109 102 110 106C111 114 106 126 102 134Z"/>';
    }, pts: function () { return { edge: [179, 33], wet: [112, 172], tip: [308, 184], arm: [88, 118], gel: [138, 100], syr: [198, 100] }; }, r: { arm: 22 } }
  };
  function Find(host, data) {
    var D = data.fofind, cur = 0, got = D.scenes.map(function () { return {}; }), tot = D.scenes.reduce(function (n, s) { return n + s.faults.length; }, 0), hint = '';
    host.classList.add('ngt');
    host.innerHTML = '<div class="card">' + (D.title ? '<h3>' + esc(D.title) + '</h3>' : '') + (D.scenes.length > 1 ? '<div class="ngt-22" role="group" aria-label="Scene">' + D.scenes.map(function (s, i) { return '<button type="button" class="chip-b" data-i="' + i + '"></button>'; }).join('') + '</div>' : '') +
      '<p class="fo-cu"></p><div class="ngt-two"><div class="fo-sc"></div><div><div class="fo-row"><b class="fo-n"></b><button type="button" class="btn btn-ghost fo-h">' + icon('search') + 'Hint</button></div><div class="fo-ff" aria-live="polite"></div></div></div></div>';
    function n() { return got.reduce(function (a, g) { return a + Object.keys(g).length; }, 0); }
    function paint(msg, focus) {
      var s = D.scenes[cur], sc = SCN[s.id], g = got[cur], pt = sc.pts(g), left = s.faults.filter(function (x) { return !g[x.id]; });
      $$('.ngt-22 button', host).forEach(function (b) { var i = +b.dataset.i, x = D.scenes[i]; b.setAttribute('aria-pressed', i === cur); b.innerHTML = esc(x.label) + '<small>' + Object.keys(got[i]).length + '/' + x.faults.length + '</small>'; });
      $('.fo-cu', host).innerHTML = s.cue;
      $('.fo-sc', host).innerHTML = '<svg class="ngt-svg fo-pic" viewBox="' + sc.box + '" role="group" aria-label="' + esc(s.label) + ': tap what is wrong">' + sc.draw(g) + s.ok.concat(s.faults).map(function (x) {
        var q = pt[x.id], f = s.faults.indexOf(x) >= 0, r = (sc.r || {})[x.id] || 23;
        return '<g class="fo-pt' + (g[x.id] ? ' got' : hint === x.id ? ' hint' : '') + '" role="button" tabindex="0" data-id="' + x.id + '" aria-label="' + esc(g[x.id] ? 'Found: ' + x.label : 'Look at: ' + (x.spot || x.label)) + '" transform="translate(' + q[0] + ' ' + q[1] + ')"><circle class="fo-hit" r="' + r + '"/>' + (f && g[x.id] ? '<circle class="fo-bd" r="10"/><path class="fo-bk" d="M-5 0l4 4 7-8"/>' : '') + '</g>';
      }).join('') + '</svg>';
      $('.fo-n', host).textContent = n() + ' of ' + tot + ' ' + D.word;
      $('.fo-h', host).hidden = !left.length;
      $('.fo-ff', host).innerHTML = (msg || '') + (n() >= tot ? verdict('normal', D.done) + '<button type="button" class="btn btn-ghost fo-ag">' + icon('refresh') + 'Again</button>' : !left.length ? '<button type="button" class="btn fo-nx">' + 'Next bed' + icon('right') + '</button>' : '');
      $$('.fo-pt', host).forEach(function (b) {
        function go() {
          var id = b.dataset.id, ft = s.faults.filter(function (x) { return x.id === id; })[0], x = ft || s.ok.filter(function (y) { return y.id === id; })[0];
          hint = ''; if (ft) g[id] = 1;
          paint(verdict(ft ? 'moderate' : 'normal', '<b>' + esc(x.label) + '.</b> ' + x.why), id);
        }
        b.addEventListener('click', go);
        b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
      each(host, '.fo-ag', function () { got = D.scenes.map(function () { return {}; }); cur = 0; hint = ''; paint(); });
      each(host, '.fo-nx', function () { cur = (cur + 1) % D.scenes.length; paint(); });
      if (focus) { var e = $('.fo-pt[data-id="' + focus + '"]', host); if (e) e.focus({ preventScroll: true }); }
    }
    each(host, '.ngt-22 button', function (b) { cur = +b.dataset.i; hint = ''; paint(); });
    $('.fo-h', host).addEventListener('click', function () { var s = D.scenes[cur], x = s.faults.filter(function (y) { return !got[cur][y.id]; })[0]; hint = x ? x.id : ''; paint(verdict('info', 'Look inside the orange ring.')); });
    paint();
  }

  /* ------------------------------------------------------------ 4) urine colors */
  function Urine(host, data) {
    var D = data.fourine;
    host.classList.add('ngt');
    function pic(c) {
      var b = c.kind === 'bag', x = '<path class="fo-ub" d="M8 10H40V46a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6Z" fill="' + (b ? '#b07fd0' : '#fff') + '"/><path d="M11 22H37V45a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4Z" fill="' + c.color + '"/><path class="fo-ut2" d="M24 10V2" style="stroke:' + (b ? '#8a4fb3' : c.color) + '"/>';
      if (c.kind === 'clot') x += '<path fill="#6b0f14" d="M15 40c0-4 6-5 7-2s-2 6-5 6-2-2-2-4zM27 44c1-3 6-3 6 0s-6 3-6 0zM26 31c2-2 5 0 4 2s-5 1-4-2z"/>';
      if (c.kind === 'cloud') x += '<path fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" d="M14 29c4-3 6 3 10 0s6-3 10 0M14 36c4-3 6 3 10 0s6-3 10 0M15 43c4-3 5 3 9 0s6-3 9 0"/>';
      return '<svg viewBox="4 0 40 54" aria-hidden="true">' + x + '</svg>';
    }
    host.innerHTML = '<div class="card"><div class="fo-ug" role="group" aria-label="Urine colors">' + D.cards.map(function (c, i) { return '<button type="button" class="fo-uc" data-i="' + i + '">' + pic(c) + '<span>' + esc(c.name) + '</span></button>'; }).join('') + '</div><div class="fo-ud" aria-live="polite"></div></div>';
    function show(i) {
      var c = D.cards[i];
      pressed($$('.fo-uc', host), function (b) { return +b.dataset.i === i; });
      $('.fo-ud', host).innerHTML = '<div class="fo-uh"><h3>' + esc(c.name) + '</h3><span class="fo-tag" style="' + sevVars(c.sev) + '">' + esc(c.tag) + '</span></div><dl class="ngt-dl"><dt>Think</dt><dd>' + c.think + '</dd><dt>Do</dt><dd>' + c.act + '</dd></dl>';
    }
    each(host, '.fo-uc', function (b) { show(+b.dataset.i); });
    show(D.start || 0);
  }

  /* ------------------------------------------------------------ 5) mL/kg/h */
  function stage(kg, ml, h) { // KDIGO 2012 urine criteria
    var r = ml / kg / h;
    if ((ml === 0 && h >= 12) || (r < .3 && h >= 24)) return 3;
    if (r < .5 && h >= 12) return 2;
    if (r < .5 && h >= 6) return 1;
    return r < .5 ? -1 : 0;
  }
  function Calc(host, data) {
    var D = data.focalc, T = D.texts;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-cg">' + slider('w', 'Weight', D.wt[0], D.wt[1], 1, D.wt[2]) + slider('m', 'Urine', D.ml[0], D.ml[1], 5, D.ml[2]) + slider('h', 'Over', D.hrs[0], D.hrs[1], 1, D.hrs[2]) +
      '<div class="ngt-out"><span>Result</span><b data-r="r"></b><small data-r="s"></small></div></div><div class="fo-bar"><i style="width:20%;background:#c92a2a"></i><i style="width:13.333%;background:#f08c00"></i><i style="flex:1;background:#2f9e44"></i><em></em></div><div class="fo-bl2"><span style="left:20%">0.3</span><span style="left:33.333%">0.5</span><span style="left:66.667%">1.0</span></div><div class="fo-ct" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function q(k) { return +$('input[data-k="' + k + '"]', host).value; }
    function paint() {
      var w = q('w'), m = q('m'), h = q('h'), r = m / w / h, st = stage(w, m, h), hr = m / h;
      function o(k, t) { $('[data-o="' + k + '"]', host).textContent = t; }
      o('w', w + ' kg'); o('m', fmt(m) + ' mL'); o('h', h + (h > 1 ? ' hours' : ' hour'));
      var shown = r.toFixed(2); if (st !== 0 && r < .5 && +shown >= .5) shown = '< 0.5'; else if (st === 3 && +shown >= .3) shown = '< 0.3';
      $('[data-r="r"]', host).textContent = shown + ' mL/kg/h'; $('[data-r="s"]', host).textContent = fmt(m) + ' ÷ ' + w + ' ÷ ' + h + ' · goal here ' + (w * .5) + ' mL/h';
      $('.fo-bar em', host).style.left = clamp(r / 1.5 * 100, 1, 99) + '%';
      $('.ngt-out', host).classList.toggle('hi', st > 0);
      $('.fo-ct', host).innerHTML = verdict(st === 3 ? 'critical' : st > 0 ? 'severe' : st < 0 ? 'moderate' : hr > D.high ? 'moderate' : 'normal', st === 3 ? T.s3 : st === 2 ? T.s2 : st === 1 ? T.s1 : m === 0 ? T.zero : st < 0 ? T.soon : hr > D.high ? T.high : T.ok);
    }
    $$('input', host).forEach(function (n) { n.addEventListener('input', paint); });
    paint();
  }

  /* ------------------------------------------------------------ 6) three hourly patterns */
  function Pat(host, data) {
    var D = data.fopat;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><div class="ngt-3" role="group" aria-label="Pattern">' + D.items.map(function (x, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="ngt-two"><div class="fo-pf"></div><div class="fo-pt2" aria-live="polite"></div></div></div>';
    function show(i) {
      var x = D.items[i], mx = Math.max.apply(null, x.bars.concat([D.goal * 1.6])) * 1.12, y = function (v) { return 128 - v / mx * 112; }, w = 300 / x.bars.length;
      pressed($$('.ngt-3 button', host), function (b) { return +b.dataset.i === i; });
      $('.fo-pf', host).innerHTML = '<svg class="ngt-svg" viewBox="0 0 340 154" role="img" aria-label="Urine per hour: ' + x.bars.join(', ') + ' mL">' + '<path class="fo-ax" d="M20 128H330"/>' + x.bars.map(function (v, n) {
        var bad = v < D.goal ? '#e8590c' : v > 250 ? '#1c7ed6' : '#e0a800', cx = 24 + n * w;
        return '<rect x="' + (cx + 6) + '" y="' + y(v) + '" width="' + (w - 12) + '" height="' + Math.max(2, 128 - y(v)) + '" rx="4" fill="' + bad + '"/><text x="' + (cx + w / 2) + '" y="' + (y(v) - 5) + '" text-anchor="middle">' + v + '</text><text class="fo-hx" x="' + (cx + w / 2) + '" y="145" text-anchor="middle">' + (n + 1) + ' h</text>';
      }).join('') + '<path class="fo-goal" d="M20 ' + y(D.goal) + 'H334"/></svg><p class="fine fo-lg"><i></i>' + D.who + '</p>';
      $('.fo-pt2', host).innerHTML = verdict(x.sev, x.lead) + '<ol class="fo-st">' + x.steps.map(function (s) { return '<li><span>' + s + '</span></li>'; }).join('') + '</ol>';
    }
    each(host, '.ngt-3 button', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 7) bladder irrigation math */
  function Cbi(host, data) {
    var D = data.focbi, T = D.texts;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-two"><div class="fo-cf"></div><div>' + slider('i', 'Irrigation in', 0, 6000, 100, D.start.in) + slider('o', 'Total drained', 0, 7000, 50, D.start.out) + slider('h', 'Over', 1, 12, 1, D.start.h) + '<div class="ngt-out"><span>True urine = drained − in</span><b data-r="r"></b><small data-r="s"></small></div></div></div><div class="fo-ct" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function q(k) { return +$('input[data-k="' + k + '"]', host).value; }
    function paint() {
      var a = q('i'), b = q('o'), h = q('h'), t = b - a, neg = t < 0, hr = t / h, big = neg ? clamp(-t / 1000, .15, 1) : 0;
      function o(k, s) { $('[data-o="' + k + '"]', host).textContent = s; }
      o('i', fmt(a) + ' mL'); o('o', fmt(b) + ' mL'); o('h', h + (h > 1 ? ' hours' : ' hour'));
      $('[data-r="r"]', host).textContent = fmt(t) + ' mL'; $('[data-r="s"]', host).textContent = neg ? 'less came out than went in' : 'about ' + fmt(Math.round(hr)) + ' mL each hour';
      $('.ngt-out', host).classList.toggle('hi', neg);
      var H = function (v) { return v / 7000 * 96; };
      $('.fo-cf', host).innerHTML = '<svg class="ngt-svg" viewBox="0 0 330 150" role="img" aria-label="Irrigation bag, bladder and drainage bag">' +
        '<rect class="fo-bag" x="14" y="16" width="62" height="100" rx="8"/><rect class="fo-irr" x="17" y="' + (113 - H(a)) + '" width="56" height="' + H(a) + '" rx="4"/>' + p('fo-tube', 'M76 66H122') + p('fo-arw', 'M96 58L106 66L96 74') +
        '<ellipse class="fo-bl" cx="165" cy="66" rx="' + (34 + 14 * big) + '" ry="' + (28 + 16 * big) + '"/><ellipse class="' + (neg ? 'fo-full' : 'fo-pee') + '" cx="165" cy="68" rx="' + (24 + 20 * big) + '" ry="' + (17 + 21 * big) + '"/>' + p('fo-tube', 'M208 66H254') + (neg ? '<path fill="#6b0f14" d="M224 60h14v12h-14z"/>' : p('fo-arw', 'M226 58L236 66L226 74')) +
        '<rect class="fo-bag" x="254" y="16" width="62" height="100" rx="8"/><rect class="fo-irr" x="257" y="' + (113 - H(Math.min(a, b))) + '" width="56" height="' + H(Math.min(a, b)) + '"/>' + (t > 0 ? '<rect class="fo-pee2" x="257" y="' + (113 - H(b)) + '" width="56" height="' + H(t) + '"/>' : '') +
        '<text x="45" y="136" text-anchor="middle">went in</text><text x="165" y="136" text-anchor="middle">bladder</text><text x="285" y="136" text-anchor="middle">came out</text></svg>';
      $('.fo-ct', host).innerHTML = verdict(neg ? 'critical' : t === 0 ? 'severe' : hr < 40 ? 'moderate' : 'normal', neg ? T.neg.replace('{n}', fmt(-t)) : t === 0 ? T.zero : hr < 40 ? T.low : T.ok);
    }
    $$('input', host).forEach(function (n) { n.addEventListener('input', paint); });
    paint();
  }

  /* ------------------------------------------------------------ 8) bladder scan after removal */
  function Void(host, data) {
    var D = data.fovoid, T = D.texts, sy = 0;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-22" role="group" aria-label="Symptoms"><button type="button" class="chip-b" data-i="0">' + esc(D.no) + '</button><button type="button" class="chip-b" data-i="1">' + esc(D.yes) + '</button></div><div class="fo-vd"><div class="fo-vf"></div><div>' + slider('v', 'Bladder scan', 0, 900, 10, D.start) + '<div class="fo-ct" aria-live="polite"></div></div></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var v = +$('input', host).value, y = 128 - v / 900 * 112, k = sy ? (v >= 500 ? 'sTop' : v >= 300 ? 'sHigh' : 'sLow') : v >= 500 ? 'aHigh' : v >= 300 ? 'aMid' : 'aLow';
      pressed($$('.ngt-22 button', host), function (b) { return +b.dataset.i === sy; });
      $('[data-o="v"]', host).textContent = v + ' mL';
      function ln(m) { var yy = 128 - m / 900 * 112; return '<path class="fo-goal" d="M12 ' + yy + 'H132"/><text x="136" y="' + (yy + 4) + '">' + m + '</text>'; }
      $('.fo-vf', host).innerHTML = '<svg class="ngt-svg" viewBox="4 4 162 146" role="img" aria-label="Bladder with ' + v + ' mL"><clipPath id="foV"><path d="M72 14C112 14 130 40 126 74C122 108 96 128 72 130C48 128 22 108 18 74C14 40 32 14 72 14Z"/></clipPath><path class="fo-bl" d="M72 12C114 12 132 40 128 74C124 110 96 130 72 132C48 130 20 110 16 74C12 40 30 12 72 12Z"/><rect class="fo-pee" clip-path="url(#foV)" x="10" y="' + y + '" width="124" height="' + (134 - y) + '"/>' + ln(sy ? 300 : 500) + '<path class="fo-frame" d="M72 132V146"/></svg>';
      $('.fo-ct', host).innerHTML = verdict(/High|Top/.test(k) ? 'severe' : k === 'aMid' ? 'moderate' : 'normal', T[k]);
    }
    each(host, '.ngt-22 button', function (b) { sy = +b.dataset.i; paint(); });
    $('input', host).addEventListener('input', paint);
    paint();
  }

  S.register('foorder', Order, 'foorder');
  S.register('foanat', Anat, 'foanat');
  S.register('fofind', Find, 'fofind');
  S.register('fourine', Urine, 'fourine');
  S.register('focalc', Calc, 'focalc');
  S.register('fopat', Pat, 'fopat');
  S.register('focbi', Cbi, 'focbi');
  S.register('fovoid', Void, 'fovoid');
  window.FoleyUI = { stage: stage, anat: AN };
})();
