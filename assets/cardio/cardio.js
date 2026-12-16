/*!
 * CardioUI — add-on components for ShockUI (assets/shock/shock.js) used by the cardiovascular lessons
 * (ACS now; heart failure, dysrhythmias, cardiogenic shock later). Pure vanilla JS, no dependencies, offline.
 *
 * HOW A PAGE USES IT
 *   Load shock.css + cardio.css, then shock.js, THEN this file, then the page data file (window.SHOCK_DATA),
 *   then call ShockUI.mount(window.SHOCK_DATA). Each component below registers itself with
 *   ShockUI.register(name, fn, dataKey); put the name in a page section's `components` list. A component whose
 *   data key is missing is skipped with a console.warn (same rule as shock.js).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   spectrum  { items:[{id, label, short, sub?, sev, occl (0–1 vessel occlusion), damage:'none'|'sub'|'trans',
 *                       trop:'neg'|'pos', ecg:{st, t} (mini complex, mm), ecgLabel, rows:{<rowKey>: html}}],
 *               rows:[{key, label}], compareLabel?, types?:{title, items:[{id, label, text (html)}]} }
 *   ecg12     { base:{<lead>:{p,q,r,s,t,w?,tw?}} (mm; every lead drawn), views:{<lead>: text} (what a lead looks at),
 *               territories:[{id, label, sub?, artery:[ids], occ:[x,y] (culprit dot, coronary viewBox 300x300),
 *                 regions:[ids], elev:{lead: mm}, depr:{lead: mm}, over?:{lead:{param}} (e.g. tall R in V1–V2),
 *                 show?:'right'|'post', key (lead for the evolution text), title, watch:[html], note? (html)}],
 *               equivalents:[{id, label, territory? (alias to a territory id) | leads:{lead:{param}}, all?:{param},
 *                 mark?:{lead:'ste'|'std'|'eq'}, badge?:{lead:text}, artery?, regions?, occ?, show?, title,
 *                 tag? (e.g. 'Clinician decision'), watch:[html], note?}],
 *               criteria:{title, lines:[html], v23:{label, opts:[{id,label,mm}]}, extra?:[html], source?},
 *               evolution:{title, stages:[{label, time, text}]}, arteries?:{<id>: name} }
 *               Lead params (mm unless noted): p, q (depth), qw (Q width ×), r, s, st (+elev / −depr), t (T height,
 *               negative = inverted), tw (T width ×), w (QRS width ×). Contiguous leads + reciprocal changes come from data.
 *   ischemia  { steps:[{label, art:0–4 (cascade picture), text (html), drugs?:[text]}],
 *               time:{max (min), pts:[[min, necrosis 0–1]], phases:[{to (min), label, text}], fixLabel?} }
 *   balance   { title?, items:[{id, label, kind:'problem'|'fix', supply (±), demand (±), needs? (problem id), note}],
 *               t1? (problem id = thrombus), texts:{ok, bad, type1, type2 (html)} }
 *   troponin  { curves:[{id, label, color, pts:[[hours, ×URL]]}], phases:[{to (h), text}], draws?:{label, at:[h,h], text}}
 *   timeline  { paths:[{id, label, sub?, max (min), marks:[{t, at? (label), short, sev, icon?, detail (html)}]}], note? (html) }
 *   meds      { labels?:{give, hold, tap}, items:[{id, name, icon?, dose (html), give:[html], hold:[html], tag?}] }
 *   contra    { title, prompt, items:[{text, kind:'abs'|'rel'|'no', why}], labels?:{abs, rel, no} }
 *   complications { phases:[{id, label}], items:[{id, label, phase, when, sev, icon?, pin:[x,y] (viewBox 420x300),
 *               signs:[html], do:[html], link?:{label, href}}] }
 *
 * PUBLIC: window.CardioUI = { beat (ECG one-beat generator), ecgPath }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('CardioUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, el = U.el, clamp = U.clamp, lerp = U.lerp, sevVars = U.sevVars, reduced = U.reduced, uid = U.uid;
  var icon = S.icon;
  U.addIcons({
    ecg: '<path d="M2 12h4l2-5 3 10 3-14 3 9h5"/>',
    pill: '<g transform="rotate(-35 12 12)"><rect x="2.5" y="8" width="19" height="8" rx="4"/><path d="M6.5 8H12v8H6.5a4 4 0 0 1 0-8z" fill="currentColor"/></g>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    flip: '<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
    vessel: '<path d="M2 8h20M2 16h20"/><path d="M9 8c1 2 3 3 6 3v-3" fill="currentColor"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/>',
    scale: '<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>'
  });
  function G(x, m, s) { var d = (x - m) / s; return Math.exp(-0.5 * d * d); }
  function sig(x) { return 1 / (1 + Math.exp(-x)); }
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }

  /* ------------------------------------------------------------ ECG beat generator (mm, seconds from beat start) */
  function beat(t, L) {
    var w = L.w || 1, qw = L.qw || 1, J = 0.19 + 0.06 * w, tc = J + 0.17 * (L.tw || 1);
    var y = (L.p || 0) * G(t, 0.1, 0.022);
    y -= (L.q || 0) * G(t, 0.19 + 0.008 * w * qw, 0.006 * w * qw);
    y += (L.r || 0) * G(t, 0.19 + 0.024 * w + (qw > 1 ? 0.01 : 0), 0.0085 * w);
    y -= (L.s || 0) * G(t, 0.19 + 0.042 * w + (qw > 1 ? 0.01 : 0), 0.0085 * w);
    y += (L.st || 0) * sig((t - J) / 0.005) * (1 - sig((t - (tc + 0.06)) / 0.02));
    y += (L.t || 0) * G(t, tc, 0.045 * (L.tw || 1));
    return y;
  }
  // SVG path for `sec` seconds of a lead. x0,y0 = left/baseline (px); pxs = px per second; pmm = px per mm; t0 = start time
  function ecgPath(L, x0, y0, sec, pxs, pmm, t0, period) {
    period = period || 0.8;
    var n = Math.round(sec * pxs), d = '';
    for (var i = 0; i <= n; i++) {
      var tt = (t0 || 0) + i / pxs, bt = ((tt + 0.32) % period + period) % period;
      d += (i ? 'L' : 'M') + (x0 + i).toFixed(1) + ' ' + (y0 - beat(bt, L) * pmm).toFixed(1);
    }
    return d;
  }
  function miniECG(L, w, h, cls) {   // one complex in a small box (viewBox w x h)
    var pmm = h / 26, y0 = h * 0.58, pxs = w / 0.75, d = '';
    for (var i = 0; i <= w; i++) { var t = 0.03 + i / pxs; d += (i ? 'L' : 'M') + i + ' ' + (y0 - beat(t, L) * pmm).toFixed(1); }
    return '<svg class="mini-ecg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true"><path class="me-base" d="M0 ' + y0 + 'H' + w + '"/><path class="me-tr" d="' + d + '"/></svg>';
  }
  window.CardioUI = { beat: beat, ecgPath: ecgPath, miniECG: miniECG };

  /* ------------------------------------------------------------ shared coronary diagram (viewBox 300x300) */
  function coronarySVG() {
    return '<svg class="cor" viewBox="0 0 300 300" role="img" aria-label="Heart with coronary arteries, anterior view">' +
      '<path class="cor-heart" d="M118 52 C70 50 40 96 44 150 C48 206 98 258 166 284 C214 262 262 214 266 156 C270 102 238 64 196 62 C176 54 140 48 118 52Z"/>' +
      // regions (shaded when involved)
      '<path class="cor-reg" data-region="rv" d="M60 112 C52 150 66 206 120 250 L150 262 C138 200 140 140 152 92 C120 84 84 90 60 112Z"/>' +
      '<path class="cor-reg" data-region="ant" d="M152 92 C140 140 138 200 150 262 L166 270 C200 240 224 190 226 140 C214 108 188 92 152 92Z"/>' +
      '<path class="cor-reg" data-region="sept" d="M150 92 C142 140 140 200 152 264 L166 270 C158 210 160 140 170 94Z"/>' +
      '<path class="cor-reg" data-region="lat" d="M226 104 C246 124 262 150 258 180 C250 214 226 240 200 258 C222 216 232 160 226 104Z"/>' +
      '<path class="cor-reg" data-region="inf" d="M76 214 C104 248 136 272 166 284 C198 270 230 244 246 220 C206 246 150 252 76 214Z"/>' +
      '<path class="cor-reg cor-back" data-region="post" d="M200 70 C236 80 262 120 262 160 L240 150 C238 120 224 96 200 86Z"/>' +
      '<path class="cor-ao" d="M126 52 C126 26 150 12 172 20 C190 26 196 44 190 60"/>' +
      '<g class="cor-art">' +
      '<path data-artery="lm" d="M170 62 C178 70 184 78 190 86"/>' +
      '<path data-artery="lad" d="M190 86 C176 120 166 168 164 210 C163 240 166 262 166 280"/>' +
      '<path data-artery="diag" d="M180 120 C198 140 214 160 220 186"/>' +
      '<path data-artery="lcx" d="M190 86 C216 88 238 104 250 128 C258 146 260 160 258 172"/>' +
      '<path data-artery="om" d="M238 108 C238 136 236 164 228 196"/>' +
      '<path class="cor-dash" data-artery="lcxp" d="M258 172 C252 200 236 226 210 248"/>' +
      '<path data-artery="rca" d="M134 60 C110 70 80 92 66 128 C56 160 62 196 86 224 C110 248 140 262 160 270"/>' +
      '<path class="cor-dash" data-artery="pda" d="M160 270 C176 262 196 256 210 248"/>' +
      '</g>' +
      '<circle class="cor-occ" r="9" cx="-50" cy="-50"/>' +
      '<g class="cor-lbl" aria-hidden="true"><text x="94" y="96">RCA</text><text x="148" y="162">LAD</text><text x="236" y="98">LCx</text><text x="186" y="74">LM</text><text x="214" y="270">PDA</text></g>' +
      '</svg>';
  }
  function setCoronary(svg, arteries, regions, occ) {
    $$('[data-artery]', svg).forEach(function (p) { p.classList.toggle('on', (arteries || []).indexOf(p.getAttribute('data-artery')) >= 0); });
    $$('[data-region]', svg).forEach(function (p) { p.classList.toggle('on', (regions || []).indexOf(p.getAttribute('data-region')) >= 0); });
    var o = $('.cor-occ', svg);
    if (occ) { o.setAttribute('cx', occ[0]); o.setAttribute('cy', occ[1]); o.style.display = ''; } else o.style.display = 'none';
  }

  /* ------------------------------------------------------------ 1) ACS spectrum (UA / NSTEMI / STEMI) */
  function vesselSVG(occl, flowId) {
    var th = Math.round(occl * 38);                                  // thrombus height (lumen 40 px)
    var down = occl >= 0.98 ? 0.06 : 1 - occl * 0.55;
    var dots = '';
    for (var i = 0; i < 6; i++) dots += '<circle class="vs-rbc" cx="' + (i * 22 + 6) + '" cy="' + (45 + (i % 2 ? 7 : -7)) + '" r="5"/>';
    return '<svg class="vs" viewBox="0 0 260 90" role="img" aria-label="Coronary artery, ' + Math.round(occl * 100) + '% blocked by plaque and thrombus">' +
      '<rect x="0" y="22" width="260" height="46" fill="#fbe3e3"/>' +
      '<path d="M0 22H260M0 68H260" stroke="#c98a86" stroke-width="5"/>' +
      '<g class="vs-flow vs-up">' + dots + '</g>' +
      '<g class="vs-flow vs-down" style="opacity:' + down.toFixed(2) + '">' + dots.replace(/cx="(\d+)"/g, function (m, x) { return 'cx="' + (+x + 150) + '"'; }) + '</g>' +
      '<path d="M100 24 C108 42 140 44 150 24Z" fill="#f4d35e" stroke="#c9a227"/>' +
      (th ? '<path class="vs-thr" d="M104 24 C104 ' + (24 + th) + ' 146 ' + (24 + th) + ' 146 24Z" fill="#b71c1c"/>' : '') +
      (occl >= 0.98 ? '<path d="M104 66 C112 52 140 52 146 66Z" fill="#b71c1c"/>' : '') +
      '<text x="125" y="86" text-anchor="middle" class="vs-t">' + (occl >= 0.98 ? 'Complete occlusion' : occl > 0.05 ? 'Partial occlusion' : 'Open') + '</text></svg>';
  }
  function wallSVG(damage, extra) {   // LV wall cross-section with a damaged sector (UA ischemia / subendocardial / transmural)
    function sector(r1, r2, a1, a2) {
      var A = function (r, a) { var t = (a - 90) * Math.PI / 180; return [60 + r * Math.cos(t), 60 + r * Math.sin(t)]; };
      var p1 = A(r2, a1), p2 = A(r2, a2), p3 = A(r1, a2), p4 = A(r1, a1), lg = a2 - a1 > 180 ? 1 : 0;
      return 'M' + p1 + ' A' + r2 + ' ' + r2 + ' 0 ' + lg + ' 1 ' + p2 + ' L' + p3 + ' A' + r1 + ' ' + r1 + ' 0 ' + lg + ' 0 ' + p4 + 'Z';
    }
    var f = damage === 'trans' ? 1 : damage === 'sub' ? 0.38 : 0;
    if (typeof extra === 'number') f = extra;
    var isch = damage === 'none' ? '<path class="wl-isch" d="' + sector(28, 52, -45, 45) + '"/>' : '<path class="wl-isch" d="' + sector(28, 52, -45, 45) + '"/>';
    return '<svg class="wall" viewBox="0 0 120 120" role="img" aria-label="Heart wall cross-section: ' + (damage === 'trans' ? 'transmural infarction' : damage === 'sub' ? 'subendocardial infarction' : 'ischemia without necrosis') + '">' +
      '<circle cx="60" cy="60" r="52" fill="#f3c2b8" stroke="#b5655a" stroke-width="2"/><circle cx="60" cy="60" r="28" fill="#fff5f5" stroke="#b5655a" stroke-width="2"/>' +
      isch + (f > 0 ? '<path class="wl-nec" d="' + sector(28, 28 + 24 * f, -45, 45) + '"/>' : '') +
      '<text x="60" y="64" text-anchor="middle" class="wl-t">LV</text></svg>';
  }
  function Spectrum(host, data) {
    var P = data.spectrum, cur = P.items[0].id, cmp = false;
    host.classList.add('spec');
    host.innerHTML = '<div class="spec-top"><div class="seg" role="group" aria-label="ACS type">' + P.items.map(function (it) {
      return '<button type="button" class="seg-b" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + '"><b>' + esc(it.short) + '</b><small>' + esc(it.sub || '') + '</small></button>';
    }).join('') + '</div><button type="button" class="chip-b spec-cmp" aria-pressed="false">' + icon('grid') + esc(P.compareLabel || 'Compare all') + '</button></div>' +
      '<div class="spec-body"></div>' +
      (P.types ? '<div class="card spec-types"><span class="eyebrow">' + icon('info') + ' ' + esc(P.types.title) + '</span><div class="spec-tchips">' + P.types.items.map(function (t) {
        return '<button type="button" class="chip-b" data-t="' + esc(t.id) + '" aria-pressed="false">' + esc(t.label) + '</button>';
      }).join('') + '</div><p class="spec-tx" aria-live="polite"></p></div>' : '');
    var body = $('.spec-body', host);
    function visuals(it) {
      return '<div class="spec-vis"><figure>' + vesselSVG(it.occl) + '<figcaption>Artery</figcaption></figure>' +
        '<figure>' + wallSVG(it.damage) + '<figcaption>' + (it.damage === 'trans' ? 'Transmural' : it.damage === 'sub' ? 'Subendocardial' : 'Ischemia, no necrosis') + '</figcaption></figure>' +
        '<figure class="spec-trop" data-trop="' + esc(it.trop) + '"><span class="trop-b">' + (it.trop === 'pos' ? '+' : '−') + '</span><figcaption>Troponin ' + (it.trop === 'pos' ? 'rises' : 'normal') + '</figcaption></figure>' +
        '<figure>' + miniECG(Object.assign({ p: 1, q: 0.5, r: 10, s: 1.5, t: 3 }, it.ecg || {}), 120, 90) + '<figcaption>' + esc(it.ecgLabel || '') + '</figcaption></figure></div>';
    }
    function render() {
      pressed($$('.seg-b', host), function (b) { return !cmp && b.dataset.id === cur; });
      $('.spec-cmp', host).setAttribute('aria-pressed', cmp ? 'true' : 'false');
      if (cmp) {
        body.innerHTML = '<div class="card spec-cmpt"><div class="tbl-wrap"><table><thead><tr><th scope="col"><span class="sr-only">Feature</span></th>' + P.items.map(function (it) {
          return '<th scope="col" style="' + sevVars(it.sev) + '"><span class="spec-th">' + esc(it.short) + '</span></th>';
        }).join('') + '</tr></thead><tbody>' +
          '<tr><th scope="row">Picture</th>' + P.items.map(function (it) { return '<td><div class="spec-mini">' + vesselSVG(it.occl) + wallSVG(it.damage) + '</div></td>'; }).join('') + '</tr>' +
          P.rows.map(function (r) { return '<tr><th scope="row">' + esc(r.label) + '</th>' + P.items.map(function (it) { return '<td>' + (it.rows[r.key] || '—') + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div></div>';
        return;
      }
      var it = find(P.items, cur);
      body.innerHTML = '<div class="card spec-card" style="' + sevVars(it.sev) + '"><h3 class="spec-h">' + esc(it.label) + '</h3>' + visuals(it) +
        '<dl class="spec-kv">' + P.rows.map(function (r) { return '<div><dt>' + esc(r.label) + '</dt><dd>' + (it.rows[r.key] || '—') + '</dd></div>'; }).join('') + '</dl></div>';
    }
    $$('.seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; cmp = false; render(); }); });
    $('.spec-cmp', host).addEventListener('click', function () { cmp = !cmp; render(); });
    $$('.spec-tchips .chip-b', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') !== 'true';
        pressed($$('.spec-tchips .chip-b', host), function (x) { return on && x === b; });
        var t = find(P.types.items, b.dataset.t);
        $('.spec-tx', host).innerHTML = on ? '<b>' + esc(t.label) + ':</b> ' + t.text : '';
      });
    });
    render();
  }

  /* ------------------------------------------------------------ 2) 12-lead ECG explorer */
  var LAYOUT4 = [['I', 'aVR', 'V1', 'V4'], ['II', 'aVL', 'V2', 'V5'], ['III', 'aVF', 'V3', 'V6']];
  var LAYOUT2 = [['I', 'V1'], ['II', 'V2'], ['III', 'V3'], ['aVR', 'V4'], ['aVL', 'V5'], ['aVF', 'V6']];
  var EXTRA = { right: ['V3R', 'V4R', 'V5R'], post: ['V7', 'V8', 'V9'] };
  var EXTRA_T = { right: 'Right-sided leads', post: 'Posterior leads' };
  // evolution keyframes (applied to the territory's leads): 0 normal · 1 hyperacute T · 2 ST elevation · 3 Q waves · 4 T inversion · 5 old MI
  var EVO = [
    { st: 0, tAdd: 0, tw: 1, q: 0, rK: 1, inv: 0 },
    { st: 0.15, tAdd: 4.5, tw: 1.35, q: 0, rK: 1, inv: 0 },
    { st: 1, tAdd: 1.5, tw: 1.15, q: 0, rK: 0.95, inv: 0 },
    { st: 0.65, tAdd: 0.5, tw: 1.1, q: 4, rK: 0.45, inv: 0 },
    { st: 0.15, tAdd: 0, tw: 1, q: 4.5, rK: 0.4, inv: 1 },
    { st: 0, tAdd: 0, tw: 1, q: 4.5, rK: 0.4, inv: 0.35 }
  ];
  function evoAt(k) {
    k = clamp(k, 0, EVO.length - 1);
    var i = Math.min(EVO.length - 2, Math.floor(k)), f = k - i, a = EVO[i], b = EVO[i + 1], o = {};
    Object.keys(a).forEach(function (x) { o[x] = lerp(a[x], b[x], f); });
    return o;
  }
  function Ecg12(host, data) {
    var E = data.ecg12, id = uid('ecg');
    var cur = null, eq = null, evo = 2, showX = { right: false, post: false }, narrow = null, sex = E.criteria && E.criteria.v23 ? E.criteria.v23.opts[0].id : null;
    host.classList.add('ecg12');
    host.innerHTML =
      '<div class="card ecg-ctl"><span class="eyebrow">' + icon('target') + ' Tap a territory</span>' +
      '<div class="ecg-chips" role="group" aria-label="Infarct territory">' +
      '<button type="button" class="chip-b" data-ter="" aria-pressed="true">Normal</button>' +
      E.territories.map(function (t) { return '<button type="button" class="chip-b" data-ter="' + esc(t.id) + '" aria-pressed="false">' + esc(t.label) + '</button>'; }).join('') + '</div>' +
      '<span class="eyebrow">' + icon('warn') + ' STEMI-equivalents &amp; look-alikes</span>' +
      '<div class="ecg-chips ecg-eqs" role="group" aria-label="STEMI equivalents">' + E.equivalents.map(function (q) {
        return '<button type="button" class="chip-b chip-eq" data-eq="' + esc(q.id) + '" aria-pressed="false">' + esc(q.label) + '</button>';
      }).join('') + '</div>' +
      '<div class="ecg-xtra"><span class="eyebrow">Extra leads</span><button type="button" class="chip-b chip-sm" data-x="right" aria-pressed="false">V3R–V5R</button><button type="button" class="chip-b chip-sm" data-x="post" aria-pressed="false">V7–V9</button></div></div>' +
      '<div class="ecg-grid"><figure class="card ecg-fig"><div class="ecg-paper" id="' + id + '"></div>' +
      '<figcaption class="ecg-cap"><span class="ecg-leg"><i class="lg-ste"></i>ST elevation</span><span class="ecg-leg"><i class="lg-std"></i>Reciprocal ST depression</span><span class="ecg-leg"><i class="lg-eq"></i>Equivalent pattern</span>' +
      '<span class="ecg-tip" aria-live="polite">25 mm/s · 10 mm/mV. Tap a lead to see which wall it looks at.</span></figcaption></figure>' +
      '<div class="ecg-side"><div class="card ecg-cor">' + coronarySVG() + '<p class="ecg-art" aria-live="polite"></p></div>' +
      '<div class="card ecg-info" aria-live="polite"></div></div></div>' +
      (E.evolution ? '<div class="card ecg-evo"><span class="eyebrow">' + icon('clock') + ' ' + esc(E.evolution.title) + '</span>' +
        '<div class="evo-row"><div class="evo-big"></div><div class="evo-ctl"><label class="range-wrap"><span class="sr-only">ECG evolution stage</span><input type="range" class="evo-r" min="0" max="' + ((E.evolution.stages.length - 1) * 100) + '" step="1" value="200" disabled></label>' +
        '<div class="evo-ticks">' + E.evolution.stages.map(function (s, i) { return '<button type="button" class="evo-tk" data-i="' + i + '" disabled><b>' + esc(s.label) + '</b><small>' + esc(s.time) + '</small></button>'; }).join('') + '</div>' +
        '<p class="evo-tx" aria-live="polite"></p></div></div></div>' : '') +
      (E.criteria ? '<div class="card ecg-crit"><h3 class="ecg-ch">' + icon('ecg') + esc(E.criteria.title) + '</h3><ul class="ecg-cl">' + E.criteria.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' +
        (E.criteria.v23 ? '<div class="crit-v23"><span class="eyebrow">' + esc(E.criteria.v23.label) + '</span><div class="seg seg-sm" role="group" aria-label="Patient">' + E.criteria.v23.opts.map(function (o) {
          return '<button type="button" class="seg-b" data-sx="' + esc(o.id) + '"><b>' + esc(o.label) + '</b></button>'; }).join('') + '</div><p class="crit-out" aria-live="polite"></p></div>' : '') +
        (E.criteria.extra ? '<ul class="ecg-cl ecg-cx">' + E.criteria.extra.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '') +
        (E.criteria.source ? '<p class="fine">' + esc(E.criteria.source) + '</p>' : '') + '</div>' : '');

    var paper = $('.ecg-paper', host), cor = $('.cor', host);
    function active() { return eq && eq.territory ? find(E.territories, eq.territory) : (eq ? null : cur); }
    // per-lead params + display state
    function lead(name) {
      var b = Object.assign({}, E.base[name] || { r: 5, s: 1, t: 1.5 });
      var st = 0, state = '', badge = '';
      var T = active();
      if (T) {
        var e = evoAt(evo / 100), up = T.elev && T.elev[name], dn = T.depr && T.depr[name];
        if (T.over && T.over[name]) Object.assign(b, T.over[name]);
        if (up) {
          st = up * e.st;
          b.r = (b.r || 0) * e.rK; b.q = Math.max(b.q || 0, e.q); b.qw = e.q > 1 ? 2 : 1;
          var tUp = (b.t || 0) + (e.tAdd + up * 0.6) * (1 - e.inv);
          b.t = lerp(tUp, -Math.max(2.5, up + 1.5), e.inv); b.tw = e.tw;
          if (st >= 0.5) { state = 'ste'; badge = 'ST +' + (Math.round(st * 2) / 2); }
          else if (e.q > 1 && evo >= 280) { state = 'ste'; badge = e.inv > 0.5 ? 'Q + T↓' : 'Q wave'; }
          else if (e.tAdd > 2) { state = 'ste'; badge = 'Tall T'; }
        } else if (dn) {
          st = -dn * Math.min(1, e.st * 1.2);
          if (st <= -0.5) { state = 'std'; badge = 'ST −' + (Math.round(-st * 2) / 2); }
        }
        b.st = st;
      } else if (eq) {
        if (eq.all) Object.assign(b, eq.all);
        if (eq.leads && eq.leads[name]) Object.assign(b, eq.leads[name]);
        st = b.st || 0;
        state = eq.mark && name in eq.mark ? eq.mark[name] : st >= 1 ? 'ste' : st <= -0.5 ? 'std' : '';
        badge = eq.badge && eq.badge[name] ? eq.badge[name] : state === 'ste' ? 'ST +' + st : state === 'std' ? 'ST −' + (-st) : '';
      }
      return { p: b, state: state, badge: badge };
    }
    var GRID = 'ecg-g-' + id;
    function draw() {
      var nar = paper.clientWidth > 0 ? paper.clientWidth < 620 : (window.innerWidth < 700);
      narrow = nar;
      var lay = (nar ? LAYOUT2 : LAYOUT4).map(function (r) { return r.slice(); });
      var xrows = [];
      ['right', 'post'].forEach(function (k) { if (showX[k]) xrows.push({ k: k, leads: EXTRA[k] }); });
      var cols = nar ? 2 : 4, CW = 250, RH = 120, ML = 30, MT = 6, top = MT;
      var rows = lay.map(function (r) { return { leads: r }; });
      xrows.forEach(function (x) {
        if (nar) { rows.push({ leads: x.leads.slice(0, 2), title: EXTRA_T[x.k] }); rows.push({ leads: x.leads.slice(2) }); }
        else rows.push({ leads: x.leads, title: EXTRA_T[x.k] });
      });
      var W = ML + cols * CW + 6, H = MT + rows.reduce(function (a, r) { return a + RH + (r.title ? 18 : 0); }, 0) + 6;
      var out = '<svg class="ecg-svg" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="12-lead ECG"><defs>' +
        '<pattern id="' + GRID + 's" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="#f6c9c9" stroke-width=".5"/></pattern>' +
        '<pattern id="' + GRID + '" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#' + GRID + 's)"/><path d="M20 0H0V20" fill="none" stroke="#eb9a9a" stroke-width="1"/></pattern></defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="#fffafa"/><rect x="' + ML + '" y="' + MT + '" width="' + (cols * CW) + '" height="' + (H - MT - 6) + '" fill="url(#' + GRID + ')"/>';
      rows.forEach(function (r) {
        if (r.title) { out += '<text class="ecg-rt" x="' + (ML + 4) + '" y="' + (top + 13) + '">' + esc(r.title) + '</text>'; top += 18; }
        var y0 = top + 68;
        out += '<path class="ecg-cal" d="M6 ' + y0 + 'h6v-40h12v40h6"/>';
        r.leads.forEach(function (name, c) {
          if (!name) return;
          var L = lead(name), x0 = ML + c * CW, v = (E.views && E.views[name]) || '';
          out += '<g class="ld" data-lead="' + esc(name) + '" data-state="' + L.state + '" tabindex="0" role="button" aria-label="Lead ' + esc(name) + (L.badge ? ', ' + esc(L.badge) : '') + (v ? ', views ' + esc(v) : '') + '">' +
            '<rect class="ld-bg" x="' + (x0 + 1) + '" y="' + (top + 1) + '" width="' + (CW - 2) + '" height="' + (RH - 2) + '" rx="6"/>' +
            '<path class="ld-tr" d="' + ecgPath(L.p, x0 + 2, y0, 2.46, 100, 4, c * 2.5) + '"/>' +
            '<text class="ld-n" x="' + (x0 + 8) + '" y="' + (top + 20) + '">' + esc(name) + '</text>' +
            (L.badge ? '<g class="ld-badge"><rect x="' + (x0 + CW - 92) + '" y="' + (top + 6) + '" width="84" height="20" rx="10"/><text x="' + (x0 + CW - 50) + '" y="' + (top + 20) + '" text-anchor="middle">' + esc(L.badge) + '</text></g>' : '') +
            '</g>';
          if (c) out += '<path class="ecg-sep" d="M' + x0 + ' ' + (y0 - 8) + 'v16"/>';
        });
        top += RH;
      });
      paper.innerHTML = out + '</svg>';
      $$('.ld', paper).forEach(function (g) {
        function tip() { var n = g.getAttribute('data-lead'), v = (E.views && E.views[n]) || ''; $('.ecg-tip', host).textContent = 'Lead ' + n + (v ? ' looks at: ' + v : '') + '.'; $$('.ld', paper).forEach(function (x) { x.classList.toggle('sel', x === g); }); }
        g.addEventListener('click', tip);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tip(); } });
      });
    }
    function leadsWith(st) { return Object.keys(st || {}); }
    function info() {
      var T = active(), box = $('.ecg-info', host), src = eq || T;
      if (!src) {
        setCoronary(cor, [], [], null);
        $('.ecg-art', host).textContent = 'Tap a territory: the culprit artery lights up.';
        box.innerHTML = '<h3 class="ecg-ih">' + icon('ecg') + 'Normal 12-lead</h3><p class="ecg-il">Sinus rhythm, no ST changes. Tap a territory or an equivalent.</p>';
        return;
      }
      var art = (eq && eq.artery) || (T && T.artery) || [], reg = (eq && eq.regions) || (T && T.regions) || [], occ = (eq && eq.occ) || (T && T.occ) || null;
      setCoronary(cor, art, reg, occ);
      var names = E.arteries || {};
      $('.ecg-art', host).innerHTML = art.length ? '<b>Culprit:</b> ' + esc(src.culprit || art.filter(function (a) { return names[a]; }).map(function (a) { return names[a]; }).join(' / ')) : '<b>Culprit:</b> varies';
      var up = T ? leadsWith(T.elev) : [], dn = T ? leadsWith(T.depr) : [];
      box.innerHTML = '<h3 class="ecg-ih">' + icon('heart') + esc(src.title || src.label) + (src.tag ? ' <span class="pill ecg-tag">' + esc(src.tag) + '</span>' : '') + '</h3>' +
        (T && !eq ? '<p class="ecg-il"><span class="ecg-k k-ste">ST↑</span> ' + esc(up.join(', ')) + (dn.length ? ' <span class="ecg-k k-std">ST↓</span> ' + esc(dn.join(', ')) : '') + '</p>' : '') +
        (src.note ? '<p class="ecg-il">' + src.note + '</p>' : '') +
        '<p class="ecg-wf">' + icon('eye') + ' Watch for</p><ul class="ecg-w">' + (src.watch || []).map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul>';
    }
    function evoUI() {
      if (!E.evolution) return;
      var T = active(), r = $('.evo-r', host), k = evo / 100, S2 = E.evolution.stages, i = Math.round(k);
      r.disabled = !T; $$('.evo-tk', host).forEach(function (b) { b.disabled = !T; b.setAttribute('aria-pressed', T && +b.dataset.i === i ? 'true' : 'false'); });
      r.value = evo; r.setAttribute('aria-valuetext', S2[i].label + ', ' + S2[i].time);
      if (!T) { $('.evo-big', host).innerHTML = miniECG({ p: 1, q: 0.5, r: 10, s: 1.5, t: 3 }, 220, 150, 'evo-svg'); $('.evo-tx', host).textContent = 'Pick a territory (above) to play its ECG evolution.'; return; }
      var key = T.key || leadsWith(T.elev)[0], L = lead(key).p;
      $('.evo-big', host).innerHTML = miniECG(L, 220, 150, 'evo-svg') + '<span class="evo-l">Lead ' + esc(key) + '</span>';
      $('.evo-tx', host).innerHTML = '<b>' + esc(S2[i].label) + '</b> <small>(' + esc(S2[i].time) + ')</small>: ' + esc(S2[i].text);
    }
    function xtraUI() { $$('[data-x]', host).forEach(function (b) { b.setAttribute('aria-pressed', showX[b.dataset.x] ? 'true' : 'false'); }); }
    function update() {
      pressed($$('[data-ter]', host), function (b) { return !eq && ((cur && b.dataset.ter === cur.id) || (!cur && b.dataset.ter === '')); });
      pressed($$('[data-eq]', host), function (b) { return eq && b.dataset.eq === eq.id; });
      xtraUI(); draw(); info(); evoUI();
    }
    function pickTer(tid) {
      eq = null; cur = tid ? find(E.territories, tid) : null; evo = 200;
      showX = { right: !!(cur && cur.show === 'right'), post: !!(cur && cur.show === 'post') };
      update();
    }
    $$('[data-ter]', host).forEach(function (b) { b.addEventListener('click', function () { pickTer(b.dataset.ter); }); });
    $$('[data-eq]', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var q = find(E.equivalents, b.dataset.eq);
        if (eq === q) { pickTer(''); return; }
        eq = q; cur = q.territory ? find(E.territories, q.territory) : null; evo = 200;
        var sh = q.show || (cur && cur.show);
        showX = { right: sh === 'right', post: sh === 'post' };
        update();
      });
    });
    $$('[data-x]', host).forEach(function (b) { b.addEventListener('click', function () { showX[b.dataset.x] = !showX[b.dataset.x]; xtraUI(); draw(); }); });
    if (E.evolution) {
      $('.evo-r', host).addEventListener('input', function (e) { evo = +e.target.value; draw(); evoUI(); });
      $$('.evo-tk', host).forEach(function (b) { b.addEventListener('click', function () { evo = +b.dataset.i * 100; draw(); evoUI(); }); });
    }
    if (E.criteria && E.criteria.v23) {
      var sxb = $$('[data-sx]', host);
      var setSx = function (x) { sex = x; pressed(sxb, function (b) { return b.dataset.sx === x; }); var o = find(E.criteria.v23.opts, x); $('.crit-out', host).innerHTML = 'V2–V3 cut-off: <b>≥ ' + esc(o.mm) + ' mm</b> in both leads. All other leads: <b>≥ 1 mm</b> in 2 contiguous leads.'; };
      sxb.forEach(function (b) { b.addEventListener('click', function () { setSx(b.dataset.sx); }); });
      setSx(sex);
    }
    var rt = 0;
    if ('ResizeObserver' in window) new ResizeObserver(function () { var n = paper.clientWidth < 620; if (n !== narrow) { clearTimeout(rt); rt = setTimeout(draw, 60); } }).observe(paper);
    update();
    host.ecgTest = { leads: function () { var o = {}; $$('.ld', paper).forEach(function (g) { o[g.getAttribute('data-lead')] = g.getAttribute('data-state'); }); return o; },
      arteries: function () { return $$('[data-artery].on', cor).map(function (p) { return p.getAttribute('data-artery'); }); } };
  }

  /* ------------------------------------------------------------ 3) inside the heart: cascade + time is muscle */
  function cascadeSVG(k) {
    var plt = function (x, y, act) { return act ? '<path class="cs-plt act" d="M' + x + ' ' + (y - 7) + 'l2 4 5-1-3 4 4 3-5 1 0 5-4-3-4 3 0-5-5-1 4-3-3-4 5 1z"/>' : '<ellipse class="cs-plt" cx="' + x + '" cy="' + y + '" rx="6" ry="3"/>'; };
    var s = '<svg class="cs" viewBox="0 0 320 140" role="img" aria-label="Coronary artery close-up: plaque, platelets and thrombus">' +
      '<rect x="0" y="20" width="320" height="100" fill="#fde8e8"/><path d="M0 20H320M0 120H320" stroke="#c98a86" stroke-width="6"/>' +
      '<path d="M110 23 C120 70 200 72 214 23Z" fill="#f4d35e" stroke="#c9a227" stroke-width="2"/>' +
      '<text x="162" y="42" text-anchor="middle" class="cs-t">lipid core</text>';
    if (k >= 1) s += '<path d="M150 23 l6 18 l-8 6 l10 10" fill="none" stroke="#7f1d1d" stroke-width="3" stroke-linecap="round"/>' +
      '<g fill="#6d28d9"><circle cx="146" cy="56" r="2.5"/><circle cx="160" cy="62" r="2.5"/><circle cx="170" cy="56" r="2.5"/></g><text x="196" y="90" class="cs-t">cap ruptures: collagen + tissue factor exposed</text>';
    if (k === 1) s += plt(60, 80, false) + plt(250, 96, false);
    if (k >= 2) { s += plt(140, 66, true) + plt(162, 70, true) + plt(180, 64, true) + plt(60, 86, false); }
    if (k >= 3) { s += plt(150, 78, true) + plt(172, 82, true) + plt(132, 74, true) + plt(192, 74, true) + '<path d="M140 66 L150 78 M162 70 L172 82 M150 78 L172 82 M132 74 L150 78" stroke="#ca8a04" stroke-width="2"/>'; }
    if (k >= 4) s += '<path class="cs-thr" d="M118 24 C116 80 120 116 136 118 L196 118 C210 112 212 70 208 24Z"/><path d="M126 50 L200 100 M130 100 L204 40 M120 76 L206 76" stroke="#fca5a5" stroke-width="1.5"/>' +
      '<text x="250" y="72" class="cs-t">no flow →</text>';
    else s += '<g class="cs-flow"><circle cx="20" cy="70" r="6"/><circle cx="50" cy="100" r="6"/><circle cx="260" cy="70" r="6"/><circle cx="290" cy="100" r="6"/></g>';
    return s + '</svg>';
  }
  function interp(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (var i = 1; i < pts.length; i++) if (x <= pts[i][0]) { var a = pts[i - 1], b = pts[i]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); }
    return pts[pts.length - 1][1];
  }
  function Ischemia(host, data) {
    var I = data.ischemia, k = 0, T = I.time, t = 0, fixed = null;
    host.classList.add('isch');
    host.innerHTML = '<div class="isch-grid"><div class="card isch-casc"><span class="eyebrow">' + icon('vessel') + ' Inside the artery</span>' +
      '<ol class="isch-chain">' + I.steps.map(function (s, i) { return '<li><button type="button" class="isch-c" data-i="' + i + '"><span>' + (i + 1) + '</span>' + esc(s.label) + '</button></li>'; }).join('') + '</ol>' +
      '<div class="isch-pic"></div><p class="isch-tx" aria-live="polite"></p><div class="isch-drugs"></div>' +
      '<div class="step-nav"><button type="button" class="btn btn-ghost isch-prev">' + icon('left') + 'Back</button><button type="button" class="btn isch-next">Next' + icon('right') + '</button></div></div>' +
      '<div class="card isch-time"><span class="eyebrow">' + icon('timer') + ' Time is muscle: after total occlusion</span>' +
      '<div class="isch-tv"><div class="isch-wall"></div><div class="isch-read"><b class="isch-clock">0 min</b><span class="isch-ph"></span><span class="isch-save"></span><div class="isch-ecg"></div></div></div>' +
      '<label class="range-wrap"><span class="sr-only">Minutes since occlusion</span><input type="range" class="isch-r" min="0" max="' + T.max + '" step="5" value="0"></label>' +
      '<div class="isch-marks" aria-hidden="true">' + [0, 60, 120, 180, 240, 300, 360].filter(function (m) { return m <= T.max; }).map(function (m) { return '<span style="left:' + (m / T.max * 100) + '%">' + (m ? m / 60 + ' h' : '0') + '</span>'; }).join('') + '</div>' +
      '<p class="isch-tt" aria-live="polite"></p>' +
      '<button type="button" class="btn isch-fix">' + icon('zap') + esc(T.fixLabel || 'Open the artery now') + '</button><p class="isch-fixo" aria-live="polite"></p></div></div>';
    function step(i) {
      k = clamp(i, 0, I.steps.length - 1);
      var s = I.steps[k];
      $$('.isch-c', host).forEach(function (b, j) { b.setAttribute('aria-current', j === k ? 'step' : 'false'); b.classList.toggle('done', j < k); });
      $('.isch-pic', host).innerHTML = cascadeSVG(s.art);
      $('.isch-tx', host).innerHTML = s.text;
      $('.isch-drugs', host).innerHTML = (s.drugs || []).map(function (d) { return '<span class="drug">' + icon('pill') + esc(d) + '</span>'; }).join('');
      $('.isch-prev', host).disabled = k === 0; $('.isch-next', host).disabled = k === I.steps.length - 1;
    }
    function nec(m) { return clamp(interp(T.pts, m), 0, 1); }
    function time(m) {
      t = m;
      var f = fixed == null ? nec(m) : fixed, ph = T.phases.filter(function (p) { return m <= p.to; })[0] || T.phases[T.phases.length - 1];
      $('.isch-wall', host).innerHTML = wallSVG('trans', f);
      $('.isch-clock', host).textContent = m < 60 ? m + ' min' : (m / 60).toFixed(m % 60 ? 1 : 0) + ' h';
      $('.isch-ph', host).innerHTML = '<b>' + esc(ph.label) + '</b>';
      $('.isch-save', host).innerHTML = 'Salvageable: <b>' + Math.round((1 - f) * 100) + '%</b>';
      var L = m < 20 ? { p: 1, q: 0.5, r: 10, s: 1.5, t: 7, tw: 1.3, st: 0.5 } : m < 240 ? { p: 1, q: f > 0.4 ? 2 : 0.5, r: 10 * (1 - f * 0.4), s: 1, st: 3, t: 4 } : { p: 1, q: 4, qw: 2, r: 5, s: 1, st: 2, t: 3 };
      $('.isch-ecg', host).innerHTML = miniECG(L, 110, 80);
      $('.isch-tt', host).innerHTML = ph.text;
      var r = $('.isch-r', host); r.value = m; r.setAttribute('aria-valuetext', $('.isch-clock', host).textContent + ', ' + Math.round(f * 100) + '% of the wall necrotic');
      host.style.setProperty('--nec', f);
    }
    $$('.isch-c', host).forEach(function (b) { b.addEventListener('click', function () { step(+b.dataset.i); }); });
    $('.isch-prev', host).addEventListener('click', function () { step(k - 1); });
    $('.isch-next', host).addEventListener('click', function () { step(k + 1); });
    $('.isch-r', host).addEventListener('input', function (e) { fixed = null; $('.isch-fixo', host).textContent = ''; time(+e.target.value); });
    $('.isch-fix', host).addEventListener('click', function () {
      var f = nec(t); fixed = f; time(t);
      $('.isch-fixo', host).innerHTML = 'Reperfused at <b>' + $('.isch-clock', host).textContent + '</b>: <b>' + Math.round((1 - f) * 100) + '%</b> of the at-risk wall saved. ' + (t <= 120 ? 'Early: most muscle saved.' : t <= 240 ? 'Some saved; the rest is scar.' : 'Late: little left to save.') + ' Drag the slider to try again.';
    });
    step(0); time(0);
  }

  /* ------------------------------------------------------------ supply vs demand balance */
  function Balance(host, data) {
    var B = data.balance, on = {};
    host.classList.add('bal', 'card');
    host.innerHTML = '<span class="eyebrow">' + icon('scale') + ' ' + esc(B.title || 'O₂ supply vs demand') + '</span>' +
      '<div class="bal-row"><svg class="bal-svg" viewBox="0 0 300 150" role="img" aria-label="Balance of myocardial oxygen supply and demand">' +
      '<path d="M150 140 L132 148 L168 148Z" fill="#adb5bd"/><rect x="146" y="40" width="8" height="102" fill="#adb5bd"/>' +
      '<g class="bal-beam"><rect x="30" y="34" width="240" height="8" rx="4" fill="#495057"/>' +
      '<g class="bal-l"><path d="M60 42 L44 86 M60 42 L76 86" stroke="#868e96" stroke-width="2"/><path d="M28 86 h64 a32 12 0 0 1 -64 0z" fill="#1971c2"/><text x="60" y="80" text-anchor="middle" fill="#1864ab" font-weight="800" font-size="13">Supply</text></g>' +
      '<g class="bal-r"><path d="M240 42 L224 86 M240 42 L256 86" stroke="#868e96" stroke-width="2"/><path d="M208 86 h64 a32 12 0 0 1 -64 0z" fill="#e8590c"/><text x="240" y="80" text-anchor="middle" fill="#c2410c" font-weight="800" font-size="13">Demand</text></g>' +
      '</g><circle cx="150" cy="38" r="7" fill="#343a40"/></svg>' +
      '<div class="bal-side"><p class="bal-out" aria-live="polite"></p></div></div>' +
      '<div class="bal-items"><span class="eyebrow">Problems</span><div class="bal-chips">' + B.items.filter(function (x) { return x.kind === 'problem'; }).map(chip).join('') + '</div>' +
      '<span class="eyebrow">Fixes</span><div class="bal-chips">' + B.items.filter(function (x) { return x.kind === 'fix'; }).map(chip).join('') + '</div></div>' +
      '<p class="bal-note" aria-live="polite"></p>';
    function chip(x) { return '<button type="button" class="chip-b bal-c bal-' + x.kind + '" data-id="' + esc(x.id) + '" aria-pressed="false">' + esc(x.label) + '</button>'; }
    function calc() {
      var s = 0, d = 0;
      B.items.forEach(function (x) { if (!on[x.id]) return; if (x.needs && !on[x.needs]) return; s += x.supply || 0; d += x.demand || 0; });
      return { s: s, d: d, net: d - s };
    }
    function paint(last) {
      var c = calc(), tilt = clamp(c.net * 4, -14, 14);
      $('.bal-beam', host).style.transform = 'rotate(' + tilt + 'deg)';
      $('.bal-l', host).style.transform = 'rotate(' + (-tilt) + 'deg)'; $('.bal-r', host).style.transform = 'rotate(' + (-tilt) + 'deg)';
      var any = B.items.some(function (x) { return on[x.id] && x.kind === 'problem'; });
      $('.bal-out', host).innerHTML = c.net > 0 ? B.texts.bad : B.texts.ok;
      host.classList.toggle('bal-bad', c.net > 0);
      $$('.bal-c', host).forEach(function (b) { b.setAttribute('aria-pressed', on[b.dataset.id] ? 'true' : 'false'); });
      var x = last && find(B.items, last);
      $('.bal-note', host).innerHTML = x && on[last] ? '<b>' + esc(x.label) + ':</b> ' + x.note + (x.needs && !on[x.needs] ? ' <i>(No effect now: that problem is not present.)</i>' : '') : (any && c.net > 0 ? ((B.t1 && on[B.t1]) ? (B.texts.type1 || '') : (B.texts.type2 || '')) : '');
    }
    $$('.bal-c', host).forEach(function (b) { b.addEventListener('click', function () { on[b.dataset.id] = !on[b.dataset.id]; paint(b.dataset.id); }); });
    paint();
  }

  /* ------------------------------------------------------------ troponin curve scrubber */
  function Troponin(host, data) {
    var P = data.troponin, W = 600, H = 240, ML = 56, MR = 12, MT = 14, MB = 36, pw = W - ML - MR, ph = H - MT - MB;
    var MAXH = 336;
    function xOf(h) { return ML + (h <= 24 ? h / 24 * pw * 0.5 : pw * 0.5 + (h - 24) / (MAXH - 24) * pw * 0.5); }
    function hOf(f) { return f <= 0.5 ? f / 0.5 * 24 : 24 + (f - 0.5) / 0.5 * (MAXH - 24); }
    function yOf(v) { var l = Math.log10(clamp(v, 0.1, 1000)); return MT + ph - (l + 1) / 4 * ph; }
    function val(c, h) {
      var p = c.pts; if (h <= p[0][0]) return p[0][1];
      for (var i = 1; i < p.length; i++) if (h <= p[i][0]) { var f = (h - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return Math.pow(10, lerp(Math.log10(p[i - 1][1]), Math.log10(p[i][1]), f)); }
      return p[p.length - 1][1];
    }
    var paths = P.curves.map(function (c) {
      var d = '';
      for (var i = 0; i <= 300; i++) { var f = i / 300, h = hOf(f); d += (i ? 'L' : 'M') + xOf(h).toFixed(1) + ' ' + yOf(val(c, h)).toFixed(1); }
      return '<path class="tp-c" d="' + d + '" stroke="' + c.color + '"/>';
    }).join('');
    var xt = [[0, '0'], [6, '6 h'], [12, '12 h'], [24, '24 h'], [72, '3 d'], [168, '7 d'], [240, '10 d'], [336, '14 d']];
    host.classList.add('trop', 'card');
    host.innerHTML = '<span class="eyebrow">' + icon('flask') + ' Troponin curve: drag the time</span>' +
      '<svg class="tp-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cardiac biomarker curves after myocardial infarction (log scale, multiples of the 99th percentile upper reference limit)">' +
      [0.1, 1, 10, 100, 1000].map(function (v) { return '<path class="tp-gl" d="M' + ML + ' ' + yOf(v) + 'H' + (W - MR) + '"/><text class="tp-ax" x="' + (ML - 6) + '" y="' + (yOf(v) + 4) + '" text-anchor="end">' + (v < 1 ? v : v + '×') + '</text>'; }).join('') +
      '<path class="tp-url" d="M' + ML + ' ' + yOf(1) + 'H' + (W - MR) + '"/><text class="tp-urlt" x="' + (ML + 6) + '" y="' + (yOf(1) - 6) + '">99th percentile (URL)</text>' +
      '<path class="tp-brk" d="M' + xOf(24) + ' ' + MT + 'V' + (MT + ph) + '"/>' +
      xt.map(function (x) { return '<text class="tp-ax" x="' + xOf(x[0]) + '" y="' + (H - MB + 16) + '" text-anchor="middle">' + x[1] + '</text>'; }).join('') +
      '<text class="tp-ax" x="' + (ML + pw * 0.25) + '" y="' + (H - 4) + '" text-anchor="middle">hours</text><text class="tp-ax" x="' + (ML + pw * 0.75) + '" y="' + (H - 4) + '" text-anchor="middle">days</text>' +
      paths + '<path class="tp-now" d="M0 ' + MT + 'V' + (MT + ph) + '"/>' + P.curves.map(function (c, i) { return '<circle class="tp-dot" data-i="' + i + '" r="5" fill="' + c.color + '"/>'; }).join('') +
      '<g class="tp-draws"></g></svg>' +
      '<label class="range-wrap"><span class="sr-only">Time since symptom onset</span><input type="range" class="tp-r" min="0" max="1000" step="1" value="125"></label>' +
      '<div class="tp-read" aria-live="polite"></div>' +
      (P.draws ? '<div class="tp-dr"><button type="button" class="btn btn-ghost btn-sm tp-db">' + icon('syringe') + esc(P.draws.label) + '</button><span class="tp-dt" aria-live="polite"></span></div>' : '') +
      '<p class="fine">' + esc(P.note || 'Teaching curves (shape and timing), not lab values. Each lab has its own assay cut-off.') + '</p>';
    var r = $('.tp-r', host);
    function paint() {
      var f = +r.value / 1000, h = hOf(f), x = xOf(h);
      $('.tp-now', host).setAttribute('d', 'M' + x + ' ' + MT + 'V' + (MT + ph));
      $$('.tp-dot', host).forEach(function (c, i) { c.setAttribute('cx', x); c.setAttribute('cy', yOf(val(P.curves[i], h))); });
      var lab = h < 24 ? (h < 1 ? Math.round(h * 60) + ' min' : h.toFixed(h < 10 ? 1 : 0) + ' h') : (h / 24).toFixed(1) + ' days';
      var ph2 = P.phases.filter(function (p) { return h <= p.to; })[0] || P.phases[P.phases.length - 1];
      $('.tp-read', host).innerHTML = '<b class="tp-when">' + lab + ' after onset</b>' + P.curves.map(function (c) {
        var v = val(c, h), pos = v >= 1;
        return '<span class="tp-v" style="--c:' + c.color + '"><i></i>' + esc(c.label) + ': <b>' + (v < 1 ? '&lt; URL' : (v >= 10 ? Math.round(v) : v.toFixed(1)) + '× URL') + '</b> <em class="' + (pos ? 'pos' : 'neg') + '">' + (pos ? 'elevated' : 'normal') + '</em></span>';
      }).join('') + '<p class="tp-ph">' + ph2.text + '</p>';
      r.setAttribute('aria-valuetext', lab + ' after symptom onset');
    }
    r.addEventListener('input', paint);
    function fOf(h) { return h <= 24 ? h / 24 * 0.5 : 0.5 + (h - 24) / (MAXH - 24) * 0.5; }
    if (P.draws) {
      var di = 0;
      $('.tp-db', host).addEventListener('click', function () {
        var at = P.draws.at, h = at[di % at.length], c = P.curves[0], g = $('.tp-draws', host);
        if (di % at.length === 0) g.innerHTML = '';
        r.value = Math.round(fOf(h) * 1000); paint();
        g.insertAdjacentHTML('beforeend', '<circle class="tp-draw" cx="' + xOf(h) + '" cy="' + yOf(val(c, h)) + '" r="8"/>');
        var t = P.draws.text[di % at.length];
        $('.tp-dt', host).innerHTML = t;
        di += 1;
      });
    }
    paint();
  }

  /* ------------------------------------------------------------ time-goals timeline */
  function Timeline(host, data) {
    var T = data.timeline, cur = T.paths[0], sel = null, mq = window.matchMedia ? window.matchMedia('(max-width: 560px)') : null;
    host.classList.add('tl');
    host.innerHTML = '<div class="card tl-card"><div class="seg seg-sm tl-paths" role="group" aria-label="Where is the patient?">' + T.paths.map(function (p) {
      return '<button type="button" class="seg-b" data-p="' + esc(p.id) + '"><b>' + esc(p.label) + '</b><small>' + esc(p.sub || '') + '</small></button>';
    }).join('') + '</div><div class="tl-track"><div class="tl-line"></div><div class="tl-marks"></div></div><div class="tl-detail" aria-live="polite"></div>' +
      (T.note ? '<p class="fine">' + T.note + '</p>' : '') + '</div>';
    function render() {
      pressed($$('.tl-paths .seg-b', host), function (b) { return b.dataset.p === cur.id; });
      var even = mq && mq.matches, n = cur.marks.length;   // phone: evenly spaced by order (real time still shown) so markers never overlap
      var pos = cur.marks.map(function (m, i) { return even ? (n > 1 ? i / (n - 1) * 100 : 50) : m.t / cur.max * 100; });
      var tw = $('.tl-track', host).clientWidth, gap = tw ? 80 / tw * 100 : 0;   // wider screens: nudge close marks apart (min ~80px)
      for (var k = 1; k < n; k++) pos[k] = Math.max(pos[k], pos[k - 1] + gap);
      for (k = n - 1; k >= 0 && pos[k] > 100; k--) { pos[k] = Math.min(pos[k], k === n - 1 ? 100 : pos[k + 1] - gap); }
      $('.tl-marks', host).innerHTML = cur.marks.map(function (m, i) {
        var left = pos[i];
        return '<button type="button" class="tl-m" data-i="' + i + '" style="left:' + left + '%;' + sevVars(m.sev || 'info') + '" aria-pressed="false"><b class="tl-at">' + esc(m.at || (m.t + "'")) + '</b><i class="tl-dot">' + icon(m.icon || 'clock') + '</i><span class="tl-s">' + esc(m.short) + '</span></button>';
      }).join('');
      $$('.tl-m', host).forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.i); }); });
      pick(sel != null && sel < cur.marks.length ? sel : 1);
    }
    function pick(i) {
      sel = i; var m = cur.marks[i];
      pressed($$('.tl-m', host), function (b) { return +b.dataset.i === i; });
      $('.tl-detail', host).innerHTML = '<p class="tl-dh" style="' + sevVars(m.sev || 'info') + '"><b>' + esc(m.at || (m.t + ' min')) + '</b> ' + esc(m.short) + '</p><p>' + m.detail + '</p>';
    }
    $$('.tl-paths .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = find(T.paths, b.dataset.p); sel = 1; render(); }); });
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', render); else if (mq.addListener) mq.addListener(render); }
    render();
  }

  /* ------------------------------------------------------------ medication flip cards */
  function Meds(host, data) {
    var M = data.meds, Lb = Object.assign({ give: 'Give', hold: 'Hold if', tap: 'Tap to flip' }, M.labels || {});
    host.classList.add('meds');
    host.innerHTML = '<p class="meds-h">' + icon('flip') + '<span>' + esc(Lb.tap) + ': <b>' + esc(Lb.give) + '</b> on the front, <b>' + esc(Lb.hold) + '</b> on the back.</span></p><div class="meds-g">' + M.items.map(function (m) {
      return '<button type="button" class="med" data-id="' + esc(m.id) + '" aria-pressed="false"><span class="med-in">' +
        '<span class="med-f"><span class="med-n">' + icon(m.icon || 'pill') + '<b>' + esc(m.name) + '</b>' + (m.tag ? '<em class="med-tag">' + esc(m.tag) + '</em>' : '') + '</span><span class="med-d">' + m.dose + '</span>' +
        '<span class="med-l med-give">' + esc(Lb.give) + '</span><ul>' + m.give.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><span class="med-flip">' + icon('flip') + Lb.hold + '</span></span>' +
        '<span class="med-b"><span class="med-n">' + icon('block') + '<b>' + esc(m.name) + '</b></span><span class="med-l med-hold">' + esc(Lb.hold) + '</span><ul>' + m.hold.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><span class="med-flip">' + icon('flip') + Lb.give + '</span></span>' +
        '</span></button>';
    }).join('') + '</div>';
    $$('.med', host).forEach(function (b) {
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on); });
    });
  }

  /* ------------------------------------------------------------ "tap the contraindications" game */
  function Contra(host, data) {
    var C = data.contra, Lb = Object.assign({ abs: 'Absolute', rel: 'Relative', no: 'Not a contraindication' }, C.labels || {}), order = [], checked = false;
    host.classList.add('contra', 'card');
    function render() {
      order = shuffle(C.items.map(function (x, i) { return i; })); checked = false;
      host.innerHTML = '<div class="qz-top"><h3 class="ct-h">' + icon('block') + esc(C.title) + '</h3><span class="ct-score" aria-live="polite"></span></div><p class="ct-p">' + esc(C.prompt) + '</p>' +
        '<div class="ct-g" role="group" aria-label="Findings">' + order.map(function (i) {
          return '<button type="button" class="ct-i" data-i="' + i + '" aria-pressed="false"><span class="ct-t">' + esc(C.items[i].text) + '</span><span class="ct-k"></span></button>';
        }).join('') + '</div><div class="qz-nav"><button type="button" class="btn ct-check">' + icon('check') + 'Check</button><button type="button" class="btn btn-ghost ct-retry" hidden>' + icon('refresh') + 'Shuffle &amp; retry</button></div>';
      $$('.ct-i', host).forEach(function (b) { b.addEventListener('click', function () { if (checked) { why(b); return; } b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }); });
      $('.ct-check', host).addEventListener('click', check);
      $('.ct-retry', host).addEventListener('click', function () { render(); $('.ct-i', host).focus(); });
    }
    function why(b) { var it = C.items[+b.dataset.i]; $$('.ct-i', host).forEach(function (x) { x.classList.toggle('sel', x === b); }); $('.ct-score', host).innerHTML = '<b>' + esc(it.text) + ':</b> ' + esc(it.why); }
    function check() {
      checked = true; var ok = 0, n = C.items.length;
      $$('.ct-i', host).forEach(function (b) {
        var it = C.items[+b.dataset.i], picked = b.getAttribute('aria-pressed') === 'true', abs = it.kind === 'abs', right = picked === abs;
        if (right) ok++;
        b.classList.add(right ? 'ct-ok' : 'ct-no', 'ct-kind-' + it.kind);
        $('.ct-k', b).innerHTML = (right ? icon('check') : icon('x')) + '<b>' + esc(Lb[it.kind]) + '</b><small>' + esc(it.why) + '</small>';
      });
      $('.ct-score', host).innerHTML = '<b>' + ok + ' / ' + n + '</b> right' + (ok === n ? ' — perfect.' : '. Red = missed or wrong pick.');
      host.setAttribute('data-score', ok + '/' + n);
      var cb = $('.ct-check', host); cb.hidden = true; cb.disabled = true; $('.ct-retry', host).hidden = false;
    }
    render();
  }

  /* ------------------------------------------------------------ complications explorer (heart + body map) */
  function compSVG(items) {
    return '<svg class="cx-svg" viewBox="0 0 420 300" role="img" aria-label="Heart cut-away and body map with complication sites">' +
      // heart cut-away
      '<path d="M100 40 C50 38 18 88 22 144 C26 204 82 256 130 284 C178 254 226 202 228 144 C232 90 196 44 150 46 C134 38 114 36 100 40Z" fill="none" stroke="#adb5bd" stroke-width="3" stroke-dasharray="6 5"/>' +
      '<text x="190" y="34" class="cx-t">pericardium</text>' +
      '<path d="M104 52 C62 52 34 96 38 146 C42 198 90 240 130 266 C170 240 212 196 214 144 C218 96 186 58 146 60 C132 52 116 50 104 52Z" fill="#f3c2b8" stroke="#b5655a" stroke-width="2"/>' +
      '<path d="M64 110 C58 150 72 196 108 230 C100 190 98 140 112 100 C94 96 76 100 64 110Z" fill="#fff5f5" stroke="#b5655a"/>' +
      '<path d="M132 96 C120 140 124 196 140 236 C176 204 196 160 192 124 C186 100 160 90 132 96Z" fill="#fff5f5" stroke="#b5655a"/>' +
      '<path d="M146 200 C150 186 160 178 170 180" stroke="#9c4a40" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<path d="M150 214 L168 186" stroke="#b5655a" stroke-width="1.5"/>' +
      '<text x="84" y="170" class="cx-t">RV</text><text x="160" y="150" class="cx-t">LV</text><text x="104" y="250" class="cx-t">apex</text>' +
      '<circle cx="118" cy="92" r="5" fill="#f08c00"/><text x="60" y="78" class="cx-t">AV node</text>' +
      '<path d="M104 52 C104 30 120 18 140 22" stroke="#b5655a" stroke-width="10" fill="none"/>' +
      // body
      '<g class="cx-body"><circle cx="340" cy="34" r="16" fill="#e9ecef" stroke="#adb5bd"/>' +
      '<path d="M310 56 h60 l10 90 h-80z" fill="#e9ecef" stroke="#adb5bd"/>' +
      '<path d="M300 146 h80 l-6 30 h-68z" fill="#dee2e6" stroke="#adb5bd"/>' +
      '<path d="M310 176 l-6 110 h22 l8-110M370 176 l6 110 h-22 l-8-110" fill="#e9ecef" stroke="#adb5bd"/>' +
      '<path d="M310 60 l-30 80 l10 6 l28-68M370 60 l30 80 l-10 6 l-28-68" fill="#e9ecef" stroke="#adb5bd"/>' +
      '<ellipse cx="322" cy="128" rx="7" ry="11" fill="#c0716a"/><ellipse cx="358" cy="128" rx="7" ry="11" fill="#c0716a"/>' +
      '<text x="390" y="180" class="cx-t">groin</text></g>' +
      items.map(function (it, i) {
        return '<g class="cx-pin" data-id="' + esc(it.id) + '" data-ph="' + esc(it.phase) + '" style="' + sevVars(it.sev) + '"><circle cx="' + it.pin[0] + '" cy="' + it.pin[1] + '" r="11"/><text x="' + it.pin[0] + '" y="' + (it.pin[1] + 4) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
      }).join('') + '</svg>';
  }
  function Complications(host, data) {
    var C = data.complications, ph = 'all', open = null;
    host.classList.add('cx');
    host.innerHTML = '<div class="cx-ctl seg seg-sm" role="group" aria-label="When">' + [{ id: 'all', label: 'All' }].concat(C.phases).map(function (p) {
      return '<button type="button" class="seg-b" data-ph="' + esc(p.id) + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div>' +
      '<div class="cx-grid"><figure class="card cx-fig">' + compSVG(C.items) + '<figcaption class="fine">Tap a number or a card.</figcaption></figure>' +
      '<div class="cx-list">' + C.items.map(function (it, i) {
        return '<div class="cx-card card" data-id="' + esc(it.id) + '" data-ph="' + esc(it.phase) + '" style="' + sevVars(it.sev) + '"><button type="button" class="cx-b" aria-expanded="false"><span class="cx-n">' + (i + 1) + '</span>' + icon(it.icon || 'warn') + '<span class="cx-l"><b>' + esc(it.label) + '</b><small>' + esc(it.when) + '</small></span>' + icon('right', 'cx-ch') + '</button>' +
          '<div class="cx-d" hidden><p class="cx-k">Signs</p><ul>' + it.signs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p class="cx-k cx-do">Do</p><ul>' + it.do.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
          (it.link ? '<a class="btn btn-sm btn-ghost" href="' + esc(it.link.href) + '">' + icon('right') + esc(it.link.label) + '</a>' : '') + '</div></div>';
      }).join('') + '</div></div>';
    function filt(p) {
      ph = p;
      pressed($$('.cx-ctl .seg-b', host), function (b) { return b.dataset.ph === p; });
      $$('.cx-card', host).forEach(function (c) { c.hidden = !(p === 'all' || c.dataset.ph === p); });
      $$('.cx-pin', host).forEach(function (g) { g.classList.toggle('dim', !(p === 'all' || g.getAttribute('data-ph') === p)); });
    }
    function toggle(id, fromPin) {
      var c = $('.cx-card[data-id="' + id + '"]', host);
      if (!c) return;
      if (c.hidden) filt('all');
      var willOpen = open !== id;
      $$('.cx-card', host).forEach(function (x) { var on = willOpen && x === c; $('.cx-d', x).hidden = !on; $('.cx-b', x).setAttribute('aria-expanded', on ? 'true' : 'false'); x.classList.toggle('on', on); });
      $$('.cx-pin', host).forEach(function (g) { g.classList.toggle('on', willOpen && g.getAttribute('data-id') === id); });
      open = willOpen ? id : null;
      if (fromPin && willOpen && c.scrollIntoView) c.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    }
    $$('.cx-ctl .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { filt(b.dataset.ph); }); });
    $$('.cx-b', host).forEach(function (b) { b.addEventListener('click', function () { toggle(b.parentNode.dataset.id); }); });
    $$('.cx-pin', host).forEach(function (g) { g.addEventListener('click', function () { toggle(g.getAttribute('data-id'), true); }); });
    filt('all');
  }

  S.register('spectrum', Spectrum, 'spectrum');
  S.register('ecg12', Ecg12, 'ecg12');
  S.register('ischemia', Ischemia, 'ischemia');
  S.register('balance', Balance, 'balance');
  S.register('troponin', Troponin, 'troponin');
  S.register('timeline', Timeline, 'timeline');
  S.register('meds', Meds, 'meds');
  S.register('contra', Contra, 'contra');
  S.register('complications', Complications, 'complications');
})();
