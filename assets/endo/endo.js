/*!
 * EndoUI — add-on components for ShockUI (assets/shock/shock.js) used by the endocrine lessons.
 * First used by modules/endocrine/dka.html and hhs.html. Pure vanilla JS, no dependencies, offline.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css + endo.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js, lesson/lesson.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *   Put component names in page.sections[].components; a component whose data key is missing is skipped with a console.warn.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   pathway   { intro? (html), steps:[{label, title, text (html), see (html: what you find at the bedside), num? (text: patient value)}]
 *                 (exactly 6, in picture order: 1 no insulin, 2 cells locked out, 3 fat breaks down, 4 liver makes ketones,
 *                 5 lungs blow off CO2, 6 kidney spills glucose + water + K),
 *               fixes:[{id:'fluid'|'insulin'|'k', label, icon, title, text (html)}], note? (html) }
 *               One picture of DKA: tap a step or a numbered pin, then tap a treatment to see which arrows it stops.
 *   glabs     { intro? (html), start:{na, cl, hco3, glu}, presets:[{label, vals:{na, cl, hco3, glu}, say? (html)}], note? (html),
 *               first? ('gap'|'na'|'osm': the result listed first) }
 *               One calculator: 4 sliders → anion gap (drawn as two stacked columns), corrected sodium, effective osmolality.
 *               gap = Na − (Cl + HCO3); corrected Na = Na + 1.6 × (glucose − 100) / 100; effective osm = 2 × Na + glucose / 18.
 *   ktrap     { intro? (html), states:[{id, label, sub?, sev, serum (mEq/L), body (0–1 fill of the body store), bodyLabel,
 *                 cell (0–24 dots), blood (0–12 dots), urine? (bool), insulin? (bool), iv? (bool), text (html)}],
 *               gate:{title, intro? (html), start, presets:[{label, v}], bands:[{max?, sev, ins ('stop'|'go'), k ('give'|'add'|'wait'),
 *                 label, text (html)}] (ascending max; v < max), note? (html)} }
 *               Potassium in the cell vs the blood with a live ECG beat, then a serum K slider that opens or shuts the insulin gate.
 *   versus    { intro? (html), a:{label, sub, art:'young'|'old'}, b:{...}, rows:[{label, icon?, a (html), b (html), why (html),
 *                 bar?:{min, max, unit, a:[lo, hi], b:[lo, hi], norm?:[lo, hi], cut?:{v, label}}}], note? (html) }
 *               Side-by-side comparison with scale bars; tap a row for the reason.
 *   inslevel  { intro? (html), start (0–100), zones:[{max, at (slider value for its button), label, sev, text (html)}] (ascending; last has no max) }
 *               Insulin slider: a little insulin already stops fat breakdown; moving glucose into cells needs much more.
 *   osmlab    { intro? (html), start (mOsm/kg), goal, lo, hi (safe fall per hour), rate (slider start), zones:{slow, ok, fast} (html),
 *               presets?:[{label, v}], note? (html) }   Osmolality fall-rate lab: line vs safe corridor + brain picture.
 *
 * PUBLIC: window.EndoUI = { gap, corrNa, effOsm, ecgBeat }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('EndoUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M11 12l9-9M16 7l3 3"/>',
    cube6: '<path d="M12 2l8.5 5v10L12 22l-8.5-5V7z"/>',
    scale: '<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function seeded(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }
  function gap(v) { return v.na - (v.cl + v.hco3); }
  function corrNa(v) { return v.na + 1.6 * Math.max(0, v.glu - 100) / 100; }
  function effOsm(v) { return 2 * v.na + v.glu / 18; }

  /* ------------------------------------------------------------ 1) pathway: one picture of DKA */
  function hex(x, y, r) { var p = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push((x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1)); } return p.join(' '); }
  function pathSVG(p) {
    var i, s = '', glu = '', ket = '', kk = '';
    function mk(id, c) { return '<marker id="' + p + id + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + c + '"/></marker>'; }
    s += '<defs>' + mk('r', '#d32f2f') + mk('o', '#c77700') + mk('b', '#1971c2') + mk('v', '#6741d9') + '</defs>';
    for (i = 0; i < 14; i++) glu += '<polygon points="' + hex(159 + seeded(i + 1) * 42, 88 + i * 22, 5) + '"/>';
    for (i = 0; i < 9; i++) ket += '<path d="M' + (158 + seeded(i + 40) * 42).toFixed(1) + ' ' + (212 + i * 21) + 'l5.5 9.5h-11z"/>';
    for (i = 0; i < 7; i++) kk += '<circle cx="' + (158 + seeded(i + 70) * 42).toFixed(1) + '" cy="' + (142 + i * 36) + '" r="4.2"/>';
    // vessel
    s += '<rect class="pw-ves" x="150" y="66" width="60" height="346" rx="28"/><text class="pw-t pw-mid" x="180" y="428" text-anchor="middle">Blood</text>';
    s += '<g class="pw-glu" data-on="2">' + glu + '</g><g class="pw-ket" data-on="4">' + ket + '</g><g class="pw-k" data-on="2">' + kk + '</g>';
    // 1 pancreas / insulin
    s += '<g class="pw-n" data-n="1"><rect class="pw-box" x="96" y="4" width="168" height="44" rx="14"/><g class="pw-key" transform="translate(112 13) scale(1.1)"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M11 12l9-9M16 7l3 3"/></g>' +
      '<text class="pw-t" x="146" y="31">No insulin</text><path class="pw-xx" d="M110 14l28 26M138 14l-28 26"/></g>';
    s += '<path class="pw-ar pw-dim" d="M112 50C90 58 74 62 66 74"/><path class="pw-ar pw-dim" d="M248 50C270 58 286 62 294 74"/>';
    // 2 cell (locked)
    s += '<g class="pw-n" data-n="2"><rect class="pw-cell" x="240" y="80" width="112" height="78" rx="20"/><text class="pw-t" x="298" y="103" text-anchor="middle">Cells starve</text>' +
      '<g class="pw-lock" transform="translate(284 112) scale(1.15)"><rect x="5" y="11" width="14" height="10" rx="2"/><path class="pw-shk" d="M8 11V7a4 4 0 0 1 8 0v4"/></g></g>';
    s += '<g class="pw-a2" data-on="2"><path class="pw-ar pw-o" marker-end="url(#' + p + 'o)" d="M212 100H232"/><path class="pw-xs" d="M219 93l8 14M227 93l-8 14"/><path class="pw-ar pw-v" marker-end="url(#' + p + 'v)" d="M244 142H216"/><text class="pw-s pw-vt" x="256" y="147">K⁺</text></g>';
    // 3 fat
    s += '<g class="pw-n" data-n="3"><g class="pw-fat"><circle cx="34" cy="104" r="21"/><circle cx="74" cy="98" r="23"/><circle cx="104" cy="122" r="17"/><circle cx="54" cy="132" r="21"/></g><text class="pw-t" x="62" y="119" text-anchor="middle">Fat breaks down</text></g>';
    s += '<g class="pw-a3" data-on="3"><path class="pw-ar pw-r" marker-end="url(#' + p + 'r)" d="M62 158V186"/><text class="pw-s" x="72" y="177">fatty acids</text></g>';
    // 4 liver
    s += '<g class="pw-n" data-n="4"><path class="pw-liv" d="M10 214C12 194 44 190 78 194C108 198 126 204 122 216C116 236 92 238 76 252C58 268 22 266 14 246C10 236 9 224 10 214Z"/><text class="pw-t pw-w" x="60" y="222" text-anchor="middle">Liver makes</text><text class="pw-t pw-w" x="56" y="239" text-anchor="middle">ketones</text></g>';
    s += '<g class="pw-a4" data-on="4"><path class="pw-ar pw-r" marker-end="url(#' + p + 'r)" d="M122 226H145"/></g>';
    // 5 lungs
    s += '<g class="pw-n" data-n="5"><path class="pw-lng" d="M56 318C36 318 14 346 14 376C14 394 24 398 36 396C50 394 56 386 56 372Z"/><path class="pw-lng" d="M72 318C92 318 114 346 114 376C114 394 104 398 92 396C78 394 72 386 72 372Z"/><path class="pw-tr" d="M64 300V326M64 326L54 338M64 326L74 338"/><text class="pw-t" x="64" y="416" text-anchor="middle">Deep, fast breaths</text></g>';
    s += '<g class="pw-a5" data-on="5"><path class="pw-ar pw-r" marker-end="url(#' + p + 'r)" d="M148 352H122"/><path class="pw-ar pw-g" d="M64 296V282"/><text class="pw-s" x="72" y="292">CO₂ out</text></g>';
    // 6 kidney + urine
    s += '<g class="pw-n" data-n="6"><path class="pw-kid" d="M262 206C286 190 330 198 336 230C342 262 306 280 282 270C268 264 282 250 280 238C278 226 250 222 262 206Z"/><text class="pw-t pw-w" x="308" y="230" text-anchor="middle">Kidney</text><text class="pw-t pw-w" x="308" y="246" text-anchor="middle">spills</text>' +
      '<path class="pw-bag" d="M250 330h96v56a14 14 0 0 1-14 14h-68a14 14 0 0 1-14-14z"/><rect class="pw-uri" x="253" y="342" width="90" height="55" rx="10"/><text class="pw-t" x="298" y="362" text-anchor="middle">Sugar, water,</text><text class="pw-t" x="298" y="379" text-anchor="middle">Na⁺, K⁺ lost</text></g>';
    s += '<g class="pw-a6" data-on="6"><path class="pw-ar pw-o" marker-end="url(#' + p + 'o)" d="M212 226H248"/><path class="pw-ar pw-bl" marker-end="url(#' + p + 'b)" d="M298 278V322"/><path class="pw-dropz" d="M276 290c-5 7-7 10-7 14a7 7 0 0 0 14 0c0-4-2-7-7-14zM322 294c-5 7-7 10-7 14a7 7 0 0 0 14 0c0-4-2-7-7-14z"/></g>';
    // pins
    [[1, 96, 8], [2, 350, 84], [3, 12, 84], [4, 12, 196], [5, 14, 330], [6, 350, 206]].forEach(function (q) {
      s += '<g class="pw-pin" data-n="' + q[0] + '"><circle cx="' + q[1] + '" cy="' + q[2] + '" r="11"/><text x="' + q[1] + '" y="' + (q[2] + 4.5) + '" text-anchor="middle">' + q[0] + '</text></g>';
    });
    return '<svg class="pw-svg" viewBox="-4 -6 370 440" role="img" aria-label="How DKA happens: no insulin, so glucose stays in the blood and fat breaks down; the liver turns fat into ketones, which are acids; the lungs blow off carbon dioxide; the kidney spills glucose, water, sodium and potassium">' + s + '</svg>';
  }
  function Pathway(host, data) {
    var D = data.pathway, cur = 0, fix = {}, P = uid('pw');
    host.classList.add('pw');
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') +
      '<div class="card pw-card"><figure class="pw-fig">' + pathSVG(P) + '<figcaption class="pw-leg"><span><i class="lg-g"></i>glucose</span><span><i class="lg-k"></i>ketone (acid)</span><span><i class="lg-p"></i>K⁺</span></figcaption></figure>' +
      '<div class="pw-side"><div class="pw-steps" role="group" aria-label="Steps">' + D.steps.map(function (s, i) {
        return '<button type="button" class="pw-b" data-i="' + i + '"><i>' + (i + 1) + '</i>' + esc(s.label) + '</button>';
      }).join('') + '</div><div class="pw-det" aria-live="polite"></div><div class="step-nav pw-nav"><button type="button" class="btn btn-ghost pw-prev">' + icon('left') + 'Prev</button><button type="button" class="btn pw-next"></button></div>' +
      '<div class="pw-fix"><p class="eyebrow">' + icon('syringe') + ' Now treat it: tap what stops</p><div class="pw-fb" role="group" aria-label="Treatments">' + D.fixes.map(function (f) {
        return '<button type="button" class="chip-b pw-f pw-f-' + f.id + '" data-id="' + f.id + '" aria-pressed="false">' + icon(f.icon) + esc(f.label) + '</button>';
      }).join('') + '</div><div class="pw-ft" aria-live="polite"></div></div></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var svg = $('.pw-svg', host), det = $('.pw-det', host), nx = $('.pw-next', host), pv = $('.pw-prev', host);
    function paint() {
      var n = cur + 1, s = D.steps[cur], any = Object.keys(fix).some(function (k) { return fix[k]; });
      $$('.pw-n', svg).forEach(function (g) { var k = +g.dataset.n; g.classList.toggle('on', k <= n || any); g.classList.toggle('hot', k === n && !any); });
      $$('[data-on]', svg).forEach(function (g) { g.classList.toggle('on', +g.dataset.on <= n || any); });
      $$('.pw-pin', svg).forEach(function (g) { g.classList.toggle('hot', +g.dataset.n === n && !any); });
      ['fluid', 'insulin', 'k'].forEach(function (k) { svg.classList.toggle('fx-' + k, !!fix[k]); });
      $$('.pw-b', host).forEach(function (b, i) { b.setAttribute('aria-current', i === cur ? 'step' : 'false'); });
      det.innerHTML = '<h3>' + n + '. ' + esc(s.title) + '</h3><p>' + s.text + '</p><p class="pw-see">' + icon('eye') + '<span>' + s.see + '</span></p>' + (s.num ? '<p class="pw-num">' + esc(s.num) + '</p>' : '');
      pv.disabled = cur === 0;
      nx.innerHTML = cur === D.steps.length - 1 ? 'Start over' + icon('refresh') : 'Next' + icon('right');
    }
    function go(i) { cur = clamp(i, 0, D.steps.length - 1); fix = {}; fixes(null); paint(); }
    function fixes(id) {
      pressed($$('.pw-f', host), function (b) { return !!fix[b.dataset.id]; });
      var f = D.fixes.filter(function (x) { return x.id === id; })[0];
      $('.pw-ft', host).innerHTML = f ? '<p><b>' + esc(f.title) + '</b> ' + f.text + '</p>' : '';
    }
    $$('.pw-b', host).forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.i); }); });
    $$('.pw-pin, .pw-n', svg).forEach(function (g) { g.addEventListener('click', function () { go(+g.dataset.n - 1); }); });
    pv.addEventListener('click', function () { go(cur - 1); if (pv.disabled) nx.focus(); });
    nx.addEventListener('click', function () { go(cur === D.steps.length - 1 ? 0 : cur + 1); });
    $$('.pw-f', host).forEach(function (b) {
      b.addEventListener('click', function () { var id = b.dataset.id; fix[id] = !fix[id]; if (fix[id]) cur = D.steps.length - 1; fixes(fix[id] ? id : null); paint(); });
    });
    paint();
  }

  /* ------------------------------------------------------------ 2) glabs: gap + corrected sodium + effective osmolality */
  var GL = [{ key: 'na', label: 'Na⁺', unit: 'mEq/L', min: 110, max: 165, step: 1 }, { key: 'cl', label: 'Cl⁻', unit: 'mEq/L', min: 75, max: 130, step: 1 },
    { key: 'hco3', label: 'HCO₃⁻', unit: 'mEq/L', min: 2, max: 32, step: 1 }, { key: 'glu', label: 'Glucose', unit: 'mg/dL', min: 80, max: 1400, step: 1 }];
  function GLabs(host, data) {
    var D = data.glabs, v = Object.assign({}, D.start), P = uid('gl'), say = (D.presets[0] || {}).say || '';
    var order = D.first === 'osm' ? ['osm', 'na', 'gap'] : ['gap', 'na', 'osm'];
    host.classList.add('gl');
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') + '<div class="card"><div class="gl-pre" role="group" aria-label="Example patients">' + D.presets.map(function (p, i) {
      return '<button type="button" class="chip-b chip-sm" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(p.label) + '</button>';
    }).join('') + '</div><p class="gl-say" aria-live="polite"></p><div class="gl-grid"><div class="gl-in">' + GL.map(function (g) {
      return '<div class="gl-row"><label for="' + P + g.key + '"><b>' + g.label + '</b> <small>' + g.unit + '</small></label><output for="' + P + g.key + '" data-k="' + g.key + '"></output>' +
        '<input type="range" class="rng-neu" id="' + P + g.key + '" data-k="' + g.key + '" min="' + g.min + '" max="' + g.max + '" step="' + g.step + '"></div>';
    }).join('') + '</div><div class="gl-fig"></div></div><div class="gl-out" aria-live="polite">' + order.map(function (k) { return '<div class="gl-r" data-r="' + k + '"></div>'; }).join('') + '</div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function col(x, w, parts, tot) {
      var y = 176, s = '';
      parts.forEach(function (q) { var h = Math.max(0, q.v) / tot * 160; y -= h; s += '<rect x="' + x + '" y="' + y.toFixed(1) + '" width="' + w + '" height="' + h.toFixed(1) + '" style="fill:' + q.c + '"/>' + (h > 13 ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5).toFixed(1) + '" text-anchor="middle"' + (q.d ? ' class="dk"' : '') + '>' + q.t + '</text>' : ''); });
      return s;
    }
    function fig() {
      var g = gap(v), tot = Math.max(165, v.cl + v.hco3);
      return '<svg viewBox="0 0 220 200" role="img" aria-label="Two columns: sodium ' + v.na + ' on the left; chloride ' + v.cl + ', bicarbonate ' + v.hco3 + ' and a gap of ' + g + ' on the right">' +
        col(20, 80, [{ v: v.na, c: '#1971c2', t: 'Na⁺ ' + v.na }], tot) +
        col(116, 80, [{ v: v.cl, c: '#2b8a3e', t: 'Cl⁻ ' + v.cl }, { v: v.hco3, c: '#0e7c86', t: 'HCO₃⁻ ' + v.hco3 }, { v: g, c: g > 12 ? '#d32f2f' : '#ced4da', t: 'GAP ' + g, d: g <= 12 }], tot) +
        '<text class="ax" x="60" y="193" text-anchor="middle">positive</text><text class="ax" x="156" y="193" text-anchor="middle">negative</text></svg>';
    }
    function paint() {
      GL.forEach(function (g) { $('output[data-k="' + g.key + '"]', host).textContent = v[g.key]; $('input[data-k="' + g.key + '"]', host).value = v[g.key]; });
      $('.gl-fig', host).innerHTML = fig();
      $('.gl-say', host).innerHTML = say; $('.gl-say', host).hidden = !say;
      var g = gap(v), c = corrNa(v), o = effOsm(v);
      var R = {
        gap: ['Anion gap', g, 'mEq/L', v.na + ' − (' + v.cl + ' + ' + v.hco3 + ')', g < 0 ? ['info', 'Impossible: recheck'] : g <= 12 ? ['normal', 'Normal (about 8–12)'] : g <= 16 ? ['moderate', 'Slightly high'] : ['critical', 'High: extra acid']],
        na: ['Corrected Na⁺', c.toFixed(0), 'mEq/L', v.na + ' + 1.6 × ' + (Math.max(0, v.glu - 100) / 100).toFixed(2), c < 135 ? ['moderate', 'Truly low'] : c <= 145 ? ['normal', 'Normal once glucose falls'] : ['severe', 'High: big water loss']],
        osm: ['Effective osmolality', o.toFixed(0), 'mOsm/kg', '2 × ' + v.na + ' + ' + v.glu + ' ÷ 18', o > 300 ? ['critical', '> 300: hyperosmolar'] : o >= 275 ? ['normal', 'Not hyperosmolar'] : ['moderate', 'Low']]
      };
      $$('.gl-r', host).forEach(function (n) { var r = R[n.dataset.r]; n.setAttribute('style', sevVars(r[4][0])); n.innerHTML = '<span class="gl-l">' + r[0] + '</span><span class="gl-n"><b>' + r[1] + '</b> <small>' + r[2] + '</small></span><span class="gl-b">' + esc(r[4][1]) + '</span><span class="gl-f">' + r[3] + '</span>'; });
    }
    $$('input', host).forEach(function (i) { i.addEventListener('input', function () { v[i.dataset.k] = +i.value; say = ''; pressed($$('.gl-pre .chip-b', host), function () { return false; }); paint(); }); });
    $$('.gl-pre .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { var p = D.presets[+b.dataset.i]; v = Object.assign({}, p.vals); say = p.say || ''; pressed($$('.gl-pre .chip-b', host), function (x) { return x === b; }); paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) potassium trap + insulin gate */
  function G(x, m, s) { var d = (x - m) / s; return Math.exp(-0.5 * d * d); }
  // one schematic beat (0..1) for a serum K: T grows and narrows when high; T flattens and a U wave shows when low
  function ecgBeat(t, k) {
    var hi = clamp((k - 5) / 2, 0, 1), lo = clamp((3.8 - k) / 1.3, 0, 1);
    return (0.12 - 0.08 * hi) * G(t, 0.16, 0.022) - 0.12 * G(t, 0.28, 0.008) + G(t, 0.3, 0.011) - 0.25 * G(t, 0.325, 0.01) - 0.08 * lo * G(t, 0.42, 0.05) +
      (0.26 + 0.55 * hi - 0.19 * lo) * G(t, 0.55, 0.045 - 0.017 * hi) + 0.17 * lo * G(t, 0.71, 0.035);
  }
  function ecgSVG(k) {
    var d = '', i, W = 300;
    for (i = 0; i <= W; i++) { var t = (i / W * 3) % 1; d += (i ? 'L' : 'M') + i + ' ' + (46 - ecgBeat(t, k) * 38).toFixed(1); }
    return '<svg class="kt-ecg" viewBox="0 0 300 62" role="img" aria-label="ECG sketch for a potassium of ' + k.toFixed(1) + ': ' + ecgWord(k) + '"><path d="' + d + '"/></svg>';
  }
  function ecgWord(k) { return k >= 5.5 ? 'tall, narrow T waves' : k > 5 ? 'T waves a little taller' : k < 3 ? 'flat T waves with U waves' : k < 3.5 ? 'flatter T waves, small U waves' : 'normal T waves'; }
  function KTrap(host, data) {
    var D = data.ktrap, cur = 0, Gt = D.gate, gv = Gt.start, P = uid('kt');
    host.classList.add('kt');
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') +
      '<div class="card"><div class="seg seg-sm kt-seg" role="group" aria-label="Moment">' + D.states.map(function (s, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(s.sev) + '"><b>' + esc(s.label) + '</b>' + (s.sub ? '<small>' + esc(s.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div><div class="kt-grid"><figure class="kt-fig"></figure><div class="kt-side"><div class="kt-m kt-ser"></div><div class="kt-m kt-body"></div></div></div><p class="kt-tx" aria-live="polite"></p></div>' +
      '<div class="card kt-gate"><h3 class="eyebrow">' + icon('lock') + ' ' + esc(Gt.title) + '</h3>' + (Gt.intro ? '<p>' + Gt.intro + '</p>' : '') +
      '<div class="gl-pre" role="group" aria-label="Example patients">' + Gt.presets.map(function (p, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' +
      '<div class="gl-row"><label for="' + P + 'g"><b>Serum K⁺</b> <small>mEq/L</small></label><output for="' + P + 'g"></output><input type="range" class="kt-r" id="' + P + 'g" min="2.5" max="6.5" step="0.1" value="' + gv + '"></div>' +
      '<div class="kt-go" aria-live="polite"></div>' + (Gt.note ? '<p class="fine">' + Gt.note + '</p>' : '') + '</div>';
    function fig(s) {
      var i, x = '';
      x += '<rect class="kt-cell" x="6" y="22" width="190" height="150" rx="34"/><text class="kt-l" x="101" y="16" text-anchor="middle">Inside the cells</text>' +
        '<rect class="kt-ves" x="250" y="22" width="84" height="150" rx="26"/><text class="kt-l" x="292" y="16" text-anchor="middle">Blood</text>';
      for (i = 0; i < 24; i++) { x += '<circle class="kt-d' + (i < s.cell ? '' : ' off') + '" cx="' + (32 + (i % 6) * 27.5) + '" cy="' + (50 + Math.floor(i / 6) * 31) + '" r="8"/>'; }
      for (i = 0; i < s.blood; i++) x += '<circle class="kt-d" cx="' + (274 + (i % 2) * 36) + '" cy="' + (42 + Math.floor(i / 2) * 22) + '" r="8"/>';
      var out = s.id === 'dka';
      x += out ? '<path class="kt-ar" d="M200 97H238M230 89l10 8-10 8"/>' : s.insulin ? '<path class="kt-ar in" d="M246 97H208M216 89l-10 8 10 8"/>' : '<path class="kt-ar eq" d="M206 90H240M233 84l8 6-8 6M240 106H206M213 100l-8 6 8 6"/>';
      x += '<text class="kt-as" x="223" y="78" text-anchor="middle">' + (out ? 'K⁺ out' : s.insulin ? 'insulin' : '') + '</text>';
      if (s.urine) x += '<path class="kt-u" d="M292 174V202M284 194l8 9 8-9"/><text class="kt-l" x="280" y="197" text-anchor="end">lost in urine + vomit</text>';
      if (s.iv) x += '<path class="kt-iv" d="M350 97H338M345 91l-8 6 8 6"/><text class="kt-l kt-ivt" x="346" y="84" text-anchor="middle">KCl</text>';
      return '<svg viewBox="0 0 364 210" role="img" aria-label="' + esc(s.label) + ': ' + s.cell + ' of 24 potassium dots left inside the cell, serum potassium ' + s.serum + '">' + x + '</svg>';
    }
    function show(i) {
      cur = i; var s = D.states[i], pos = clamp((s.serum - 2) / 5 * 100, 0, 100);
      pressed($$('.kt-seg .seg-b', host), function (b) { return +b.dataset.i === i; });
      $('.kt-fig', host).innerHTML = fig(s);
      var sv = s.serum < 3.5 ? 'critical' : s.serum > 5 ? 'severe' : 'normal';
      var a = $('.kt-ser', host); a.setAttribute('style', sevVars(sv));
      a.innerHTML = '<span class="kt-ml">What the lab shows</span><span class="kt-mn">K⁺ <b>' + s.serum.toFixed(1) + '</b></span><span class="kt-sc" aria-hidden="true"><i style="left:30%;width:30%"></i><em style="left:' + pos + '%"></em></span>' + ecgSVG(s.serum) + '<small>' + ecgWord(s.serum) + '</small>';
      var bsv = s.body > 0.97 ? 'normal' : 'critical', b = $('.kt-body', host); b.setAttribute('style', sevVars(bsv));
      b.innerHTML = '<span class="kt-ml">What the body has left</span><span class="kt-tank" aria-hidden="true"><i style="width:' + (s.body * 100) + '%"></i></span><b class="kt-bl">' + esc(s.bodyLabel) + '</b>';
      $('.kt-tx', host).innerHTML = s.text;
    }
    function gate() {
      var b = Gt.bands[Gt.bands.length - 1];
      for (var i = 0; i < Gt.bands.length; i++) if (Gt.bands[i].max != null && gv < Gt.bands[i].max - 1e-6) { b = Gt.bands[i]; break; }
      $('.kt-gate output', host).textContent = gv.toFixed(1); $('.kt-r', host).value = gv;
      var kw = { give: 'KCl first', add: 'KCl in every liter', wait: 'No KCl yet' }[b.k], g = $('.kt-go', host);
      g.setAttribute('style', sevVars(b.sev));
      g.innerHTML = '<div class="kt-sig"><span class="' + (b.ins === 'go' ? 'go' : 'no') + '">' + icon(b.ins === 'go' ? 'check' : 'x') + '<b>Insulin</b><small>' + (b.ins === 'go' ? 'start' : 'hold') + '</small></span>' +
        '<span class="' + (b.k === 'wait' ? 'wt' : 'go') + '">' + icon(b.k === 'wait' ? 'clock' : 'check') + '<b>Potassium</b><small>' + kw + '</small></span></div><h4>' + esc(b.label) + '</h4><p>' + b.text + '</p>';
      pressed($$('.kt-gate .chip-b', host), function (x) { return Math.abs(Gt.presets[+x.dataset.i].v - gv) < 0.01; });
    }
    $$('.kt-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    $('.kt-r', host).addEventListener('input', function (e) { gv = +e.target.value; gate(); });
    $$('.kt-gate .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { gv = Gt.presets[+b.dataset.i].v; gate(); }); });
    show(0); gate();
  }

  /* ------------------------------------------------------------ 4) versus: side-by-side comparison */
  function person(kind) {
    var old = kind === 'old', skin = old ? '#e8c9a8' : '#f0c8a0';
    return '<svg class="vs-p" viewBox="0 0 120 92" aria-hidden="true"><path d="M12 92C14 66 34 58 60 58S106 66 108 92Z" fill="' + (old ? '#c5d8de' : '#ffd6d6') + '"/><rect x="51" y="46" width="18" height="18" rx="7" fill="' + skin + '"/>' +
      '<circle cx="60" cy="32" r="21" fill="' + skin + '"/>' + (old ? '<path d="M39 30C37 12 50 8 60 9C72 8 83 13 81 30C78 22 70 19 60 19S42 22 39 30Z" fill="#ced4da"/><path d="M48 34h8M64 34h8" stroke="#495057" stroke-width="2.4" stroke-linecap="round"/><path d="M53 44c4-3 10-3 14 0" stroke="#7a4b3a" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M45 27h10M65 27h10" stroke="#adb5bd" stroke-width="2"/><g fill="#5c7cfa" font-family="sans-serif" font-weight="800"><text x="86" y="22" font-size="13">z</text><text x="95" y="13" font-size="10">z</text></g>' :
        '<path d="M38 36C34 10 48 6 60 7C74 6 87 11 82 36C80 24 74 20 64 19C54 22 42 22 38 36Z" fill="#6b3e26"/><circle cx="52" cy="32" r="2.6" fill="#343a40"/><circle cx="68" cy="32" r="2.6" fill="#343a40"/><ellipse cx="60" cy="43" rx="5" ry="4.4" fill="#7a2e2e"/><g fill="none" stroke="#d32f2f" stroke-width="2.6" stroke-linecap="round"><path d="M72 45c7-1 11 2 16-1M71 50c8 1 13 5 20 2"/></g>') + '</svg>';
  }
  function Versus(host, data) {
    var D = data.versus, open = -1;
    host.classList.add('vs');
    function bar(b) {
      function pc(x) { return clamp((x - b.min) / (b.max - b.min) * 100, 0, 100); }
      function rg(r, c) { return '<i class="' + c + '" style="left:' + pc(r[0]) + '%;width:' + Math.max(2.5, pc(r[1]) - pc(r[0])) + '%"></i>'; }
      return '<span class="vs-bar" aria-hidden="true">' + (b.norm ? rg(b.norm, 'nm') : '') + rg(b.a, 'a') + rg(b.b, 'b') + (b.cut ? '<em style="left:' + pc(b.cut.v) + '%"><u' + (pc(b.cut.v) > 70 ? ' class="lf"' : '') + '>' + esc(b.cut.label) + '</u></em>' : '') + '</span>';
    }
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') + '<div class="card vs-card"><div class="vs-h"><div class="a">' + person(D.a.art) + '<b>' + esc(D.a.label) + '</b><small>' + esc(D.a.sub) + '</small></div><div class="b">' + person(D.b.art) + '<b>' + esc(D.b.label) + '</b><small>' + esc(D.b.sub) + '</small></div></div>' +
      D.rows.map(function (r, i) {
        return '<div class="vs-r"><button type="button" aria-expanded="false" data-i="' + i + '"><span class="vs-l">' + (r.icon ? icon(r.icon) : '') + esc(r.label) + '<i class="vs-q" aria-hidden="true">why?</i></span><span class="vs-c a">' + r.a + '</span><span class="vs-c b">' + r.b + '</span>' + (r.bar ? bar(r.bar) : '') + '</button><p class="vs-w" hidden>' + r.why + '</p></div>';
      }).join('') + '</div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    $$('.vs-r button', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.i; open = open === i ? -1 : i;
        $$('.vs-r', host).forEach(function (r, k) { r.classList.toggle('on', k === open); $('button', r).setAttribute('aria-expanded', k === open ? 'true' : 'false'); $('.vs-w', r).hidden = k !== open; });
      });
    });
  }

  /* ------------------------------------------------------------ 5) inslevel: how much insulin stops what */
  function fatBurn(x) { return 1 / (1 + Math.exp((x - 13) / 3)); }        // share of fat breakdown left
  function gluIn(x) { return 1 / (1 + Math.exp(-(x - 62) / 9)); }         // share of glucose uptake
  function InsLevel(host, data) {
    var D = data.inslevel, x = D.start, P = uid('il');
    host.classList.add('il');
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') + '<div class="card"><div class="il-fig"></div><div class="gl-row il-row"><label for="' + P + '"><b>Insulin working</b></label><output for="' + P + '"></output><input type="range" class="rng-neu" id="' + P + '" min="0" max="100" step="1" value="' + x + '"></div>' +
      '<div class="il-chips" role="group" aria-label="Jump to">' + D.zones.map(function (z, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(z.label) + '</button>'; }).join('') + '</div><div class="il-tx" aria-live="polite"></div></div>';
    var W = 340, x0 = 14, x1 = 326, y0 = 150, y1 = 26;
    function X(v) { return x0 + (x1 - x0) * v / 100; } function Y(f) { return y0 - (y0 - y1) * f; }
    function line(f) { var d = ''; for (var i = 0; i <= 100; i += 2) d += (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(f(i)).toFixed(1); return d; }
    function zone() { for (var i = 0; i < D.zones.length; i++) if (D.zones[i].max == null || x <= D.zones[i].max) return i; return D.zones.length - 1; }
    function paint() {
      var zi = zone(), z = D.zones[zi], prev = 0, bands = '';
      D.zones.forEach(function (q, i) { var to = q.max == null ? 100 : q.max; bands += '<rect class="il-z' + (i === zi ? ' on' : '') + '" x="' + X(prev) + '" y="20" width="' + (X(to) - X(prev)) + '" height="130"/><text class="il-zl' + (i === zi ? ' on' : '') + '" x="' + (X(prev) + X(to)) / 2 + '" y="14" text-anchor="middle">' + esc(q.short || q.label) + '</text>'; prev = to; });
      $('.il-fig', host).innerHTML = '<svg viewBox="0 0 ' + W + ' 172" role="img" aria-label="At this insulin level about ' + Math.round(fatBurn(x) * 100) + '% of fat breakdown continues and about ' + Math.round(gluIn(x) * 100) + '% of glucose uptake works">' + bands +
        '<path class="il-ax" d="M' + x0 + ' ' + y0 + 'H' + x1 + '"/><path class="il-f" d="' + line(fatBurn) + '"/><path class="il-g" d="' + line(gluIn) + '"/><path class="il-m" d="M' + X(x) + ' 20V150"/><circle class="il-fd" cx="' + X(x) + '" cy="' + Y(fatBurn(x)) + '" r="6"/><circle class="il-gd" cx="' + X(x) + '" cy="' + Y(gluIn(x)) + '" r="6"/>' +
        '<text class="il-a" x="' + x0 + '" y="167">no insulin</text><text class="il-a" x="' + x1 + '" y="167" text-anchor="end">plenty</text></svg><div class="il-leg"><span class="f"><i></i>Fat breakdown → ketones</span><span class="g"><i></i>Glucose into cells</span></div>';
      $('output', host).textContent = x < 10 ? 'almost none' : x < 45 ? 'a little' : 'enough';
      $('.il-tx', host).setAttribute('style', sevVars(z.sev));
      $('.il-tx', host).innerHTML = z.text;
      pressed($$('.il-chips .chip-b', host), function (b) { return +b.dataset.i === zi; });
    }
    $('input', host).addEventListener('input', function (e) { x = +e.target.value; paint(); });
    $$('.il-chips .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { x = D.zones[+b.dataset.i].at; $('input', host).value = x; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 6) osmlab: how fast may the osmolality fall */
  function brain(st) {   // st: -1 shrunken, 0 normal, 1 swollen
    var r = st < 0 ? 0.8 : st > 0 ? 1.13 : 0.97, c = st > 0 ? '#ff8787' : st < 0 ? '#e5b8b8' : '#f3a6a6';
    return '<svg class="ol-br" viewBox="0 0 120 120" role="img" aria-label="' + (st < 0 ? 'Shrunken brain with space around it' : st > 0 ? 'Swollen brain pressing on the skull' : 'Brain at a normal size') + '"><ellipse cx="60" cy="58" rx="52" ry="49" fill="#dbeafe" stroke="' + (st > 0 ? '#c92a2a' : '#5c7080') + '" stroke-width="5"/>' +
      '<g transform="translate(60 58) scale(' + r + ')"><path d="M0 -40C-14 -44 -30 -38 -35 -26C-46 -20 -47 -2 -40 6C-42 20 -30 32 -18 30C-12 38 -4 38 0 34C4 38 12 38 18 30C30 32 42 20 40 6C47 -2 46 -20 35 -26C30 -38 14 -44 0 -40Z" fill="' + c + '"/><path d="M0 -38V32M-14 -30C-8 -22 -22 -16 -14 -6M-34 -8C-24 -10 -24 4 -14 6M-26 22C-20 14 -12 22 -8 14M14 -30C8 -22 22 -16 14 -6M34 -8C24 -10 24 4 14 6M26 22C20 14 12 22 8 14" fill="none" stroke="#a84848" stroke-width="2.4" stroke-linecap="round"/></g></svg>';
  }
  function OsmLab(host, data) {
    var D = data.osmlab, r = D.rate, P = uid('ol');
    host.classList.add('ol');
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') + '<div class="card"><div class="gl-row"><label for="' + P + '"><b>Osmolality falls by</b></label><output for="' + P + '"></output><input type="range" class="ol-r" id="' + P + '" min="1" max="14" step="0.5" value="' + r + '"></div>' +
      (D.presets ? '<div class="gl-pre" role="group" aria-label="Examples">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="ol-grid"><div class="ol-fig"></div><div class="ol-side"></div></div><div class="ol-tx" aria-live="polite"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var L = 40, R = 344, T = 14, B = 178, hrs = 12, lo = D.goal - 20, hi = D.start + 5;
    function X(h) { return L + (R - L) * h / hrs; } function Y(o) { return B - (B - T) * (o - lo) / (hi - lo); }
    function pts(rate) { var o = []; for (var h = 0; h <= hrs + 0.01; h += 0.25) o.push([X(h).toFixed(1), Y(Math.max(lo, D.start - rate * h)).toFixed(1)]); return o; }
    function paint() {
      var st = r < D.lo ? -1 : r > D.hi ? 1 : 0, sev = st < 0 ? 'moderate' : st > 0 ? 'critical' : 'normal', hit = (D.start - D.goal) / r;
      var cor = 'M' + pts(D.lo).join('L') + 'L' + pts(D.hi).reverse().join('L') + 'Z';
      $('output', host).textContent = r + ' mOsm/kg per hour';
      $('.ol-fig', host).innerHTML = '<svg viewBox="0 0 356 204" role="img" aria-label="Osmolality from ' + D.start + ' falling ' + r + ' per hour; the safe corridor is ' + D.lo + ' to ' + D.hi + ' per hour">' +
        '<path class="ol-cor" d="' + cor + '"/><path class="ol-goal" d="M' + L + ' ' + Y(D.goal) + 'H' + R + '"/><text class="ol-a" x="' + (R - 2) + '" y="' + (Y(D.goal) - 5) + '" text-anchor="end">goal &lt; ' + D.goal + '</text>' +
        '<path class="ol-ax" d="M' + L + ' ' + T + 'V' + B + 'H' + R + '"/>' + [0, 4, 8, 12].map(function (h) { return '<text class="ol-a" x="' + X(h) + '" y="' + (B + 16) + '" text-anchor="middle">' + h + ' h</text>'; }).join('') +
        [D.start, D.goal + 15, D.goal].map(function (o) { return '<text class="ol-a" x="' + (L - 5) + '" y="' + (Y(o) + 4) + '" text-anchor="end">' + o + '</text>'; }).join('') +
        '<path class="ol-l" style="' + sevVars(sev) + '" d="M' + pts(r).join('L') + '"/></svg>';
      $('.ol-side', host).innerHTML = brain(st) + '<b>' + (st < 0 ? 'Still shrunken' : st > 0 ? 'Swelling' : 'Refills gently') + '</b><small>under ' + D.goal + ' in about ' + (hit >= 10 ? Math.round(hit) : +hit.toFixed(1)) + ' h</small>';
      var t = $('.ol-tx', host); t.setAttribute('style', sevVars(sev)); t.innerHTML = st < 0 ? D.zones.slow : st > 0 ? D.zones.fast : D.zones.ok;
      if (D.presets) pressed($$('.gl-pre .chip-b', host), function (b) { return D.presets[+b.dataset.i].v === r; });
    }
    $('input', host).addEventListener('input', function (e) { r = +e.target.value; paint(); });
    $$('.gl-pre .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { r = D.presets[+b.dataset.i].v; $('input', host).value = r; paint(); }); });
    paint();
  }

  S.register('pathway', Pathway, 'pathway');
  S.register('glabs', GLabs, 'glabs');
  S.register('ktrap', KTrap, 'ktrap');
  S.register('versus', Versus, 'versus');
  S.register('inslevel', InsLevel, 'inslevel');
  S.register('osmlab', OsmLab, 'osmlab');
  window.EndoUI = { gap: gap, corrNa: corrNa, effOsm: effOsm, ecgBeat: ecgBeat };
})();
