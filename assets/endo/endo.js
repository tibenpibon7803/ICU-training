/*!
 * EndoUI — add-on components for ShockUI (assets/shock/shock.js) used by the endocrine lessons.
 * Used by modules/endocrine/dka.html, hhs.html, diabetes-insipidus.html, siadh.html, adrenal-insufficiency.html and
 * thyroid-disorders.html. Pure vanilla JS, no dependencies, offline.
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
 *   versus    { intro? (html), a:{label, sub, art:'young'|'old'|'pit' (brain, ADH source cut)|'kid' (kidney)}, b:{...}, rows:[{label, icon?, a (html), b (html), why (html),
 *                 bar?:{min, max, unit, a:[lo, hi], b:[lo, hi], norm?:[lo, hi], cut?:{v, label}}}], note? (html) }
 *               Side-by-side comparison with scale bars; tap a row for the reason.
 *   inslevel  { intro? (html), start (0–100), zones:[{max, at (slider value for its button), label, sev, text (html)}] (ascending; last has no max) }
 *               Insulin slider: a little insulin already stops fat breakdown; moving glucose into cells needs much more.
 *   osmlab    { intro? (html), start (mOsm/kg), goal, lo, hi (safe fall per hour), rate (slider start), zones:{slow, ok, fast} (html),
 *               presets?:[{label, v}], note? (html) }   Osmolality fall-rate lab: line vs safe corridor + brain picture.
 *   faucet    { start (0-100 ADH level), intro? (html), resist? (true = "kidney ignores ADH" toggle), text?:{low, ok, high, resist} (html), note? }
 *               The shared ADH picture: tap → water doors in the collecting duct → urine bag and blood. Numbers = anchors FX / FQ.
 *   tri       { intro?, cols:[{label, sub, color}] (3), rows:[{label, icon?, cells:[html x3], tank?:[0-1 x3], hot? (highlight), why (html)}], note? }
 *   triphasic { title?, intro?, days?, ticks?:[day], phases:[{label, when, from, to (days), sev, text (html)}], urine:[[day, 0-1]], note? }
 *   wdef      { intro?, start:{kg, f, na}, drop? (max fall per 24 h, default 10), bodies:[{f, label}], presets:[{label, vals:{kg, f, na}, say?}], note? }
 *               Water missing = TBW × (Na ÷ 140 − 1); first 24 h = TBW × (Na ÷ (Na − drop) − 1), never below 140.
 *   symspeed  { title?, start, fast?, acute:[{min, label, sev, text}], chronic:[...] (descending min), note? }   needs Na 105-134
 *   narate    { title?, intro?, start (Na), rise, high?, who (html), usual?, zones:{slow, goal, edge, gray, over} (html), rescue:{title, steps:[html]}, note? }
 *               24 h rise vs goal and limit. Usual risk: goal 4-8, limit 10-12. High risk: goal 4-6, limit 8.
 *   hpa       { ask, start? (state id), states:[{id:'normal'|'primary'|'secondary'|'tertiary', label, sub, sev, out:[[label, value, sev]], text (html)}], note? }
 *               Hypothalamus → pituitary → adrenal picture: tap where the chain breaks → hormones, labs, skin.
 *   grip      { title, states:[4: none, norepinephrine, hydrocortisone, both] ({label, map, sev, text (html)}), note? }   why pressors need cortisol
 *   dial      { start? (0-100), zones:[5: myxedema coma, low, normal, high, storm] ({label, mind, tsh, t4, text (html)}), note? }   vitals = anchors TX / TQ
 *   crisis    { tabs:[{label, icon, sev, triggers:[[icon, text]], signs:[[icon, text]], steps:[{title, dose (html), why (html)}], note?}] }
 *   sequence  { title, prompt (html), sets:[{label, show:[ids as displayed], done (html), items:[{id, text, after:[ids that must come first], early (html), why (html)}]}] }
 *               Any order that respects `after` is accepted.
 *
 * PUBLIC: window.EndoUI = { gap, corrNa, effOsm, ecgBeat, faucetState, waterDef, naZone, dialState }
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
    if (kind === 'pit') return '<svg class="vs-p" viewBox="0 0 120 92" aria-hidden="true"><path d="M60 6C36 0 14 16 14 40c-6 12 2 22 14 22 10 8 24 6 32 0 10 6 26 6 34-2 12 0 18-12 12-22C106 16 84 0 60 6Z" fill="#f8b4b4" stroke="#fff" stroke-width="3"/><path d="M34 22c8 6 14 2 18 10M70 18c-2 8 8 8 14 16M28 44c8-4 14 2 20-2M76 46c6-2 12 2 18-2" fill="none" stroke="#c96a6a" stroke-width="2.6" stroke-linecap="round"/><path d="M60 58v14" stroke="#ffd43b" stroke-width="5"/><circle cx="60" cy="78" r="9" fill="#ffd43b" stroke="#fff" stroke-width="2.5"/><path d="M50 68l20 20M70 68l-20 20" stroke="#d32f2f" stroke-width="4" stroke-linecap="round"/></svg>';
    if (kind === 'kid') return '<svg class="vs-p" viewBox="0 0 120 92" aria-hidden="true"><path d="M44 12C70 0 98 16 98 46S70 90 46 80C34 74 46 62 46 48S30 20 44 12Z" fill="#b8514a" stroke="#fff" stroke-width="3"/><path d="M48 48H20" stroke="#ffd43b" stroke-width="6" stroke-linecap="round"/><path d="M64 34h16M64 48h20M64 62h16" stroke="#ffc9c9" stroke-width="4" stroke-linecap="round"/><path d="M60 24l32 46M92 24L60 70" stroke="#ffd43b" stroke-width="5" stroke-linecap="round"/></svg>';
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
  function brain(st, size) {   // st: -1 shrunken, 0 normal, 1 swollen; size? = exact scale
    var r = size ? size : st < 0 ? 0.8 : st > 0 ? 1.13 : 0.97, c = st > 0 ? '#ff8787' : st < 0 ? '#e5b8b8' : '#f3a6a6';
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

  /* ------------------------------------------------------------ 7) faucet: ADH, water doors, urine and blood */
  // teaching anchors: x = ADH level 0-100 → urine mL/h, urine osmolality, serum sodium (patient drinks too little in DI, keeps drinking in SIADH)
  var FX = [0, 30, 50, 70, 100], FQ = { vol: [500, 150, 60, 45, 35], uosm: [80, 250, 500, 650, 800], na: [158, 145, 140, 135, 118] };
  function anch(key, x) { var a = FQ[key]; for (var i = 1; i < FX.length; i++) if (x <= FX[i]) { var t = (x - FX[i - 1]) / (FX[i] - FX[i - 1]); return key === 'vol' ? Math.exp(Math.log(a[i - 1]) * (1 - t) + Math.log(a[i]) * t) : a[i - 1] + (a[i] - a[i - 1]) * t; } return a[a.length - 1]; }
  function faucetState(x, resist) {
    var k = resist ? 0 : clamp(x, 0, 100), v = anch('vol', k), u = anch('uosm', k), n = Math.round(anch('na', k));
    return { x: x, zone: k < 30 ? 'low' : k > 70 ? 'high' : 'ok', vol: v >= 100 ? Math.round(v / 10) * 10 : Math.round(v / 5) * 5, uosm: Math.round(u / 10) * 10, sg: 1 + u / 35000, na: n, sosm: Math.round(2 * n + 100 / 18 + 14 / 2.8), doors: k < 8 ? 0 : Math.min(5, Math.round(k / 50 * 3)) };
  }
  function urineCol(u) { var t = clamp((u - 80) / 720, 0, 1), a = [252, 249, 214], b = [214, 137, 16]; return 'rgb(' + a.map(function (c, i) { return Math.round(c + (b[i] - c) * t); }).join(',') + ')'; }
  function faucetSVG(s, resist) {
    var i, o = '', dr = Math.round(s.x / 100 * 6), col = urineCol(s.uosm), wet = clamp((158 - s.na) / 40, 0, 1), nW = Math.round(6 + wet * 26), lvl = clamp(Math.log(s.vol / 25) / Math.log(20), 0.06, 1), fw = 3 + 19 * clamp((s.vol - 30) / 470, 0, 1);
    // vessel + tap
    o += '<rect class="fc-ves" x="254" y="66" width="92" height="160" rx="26"/>';
    for (i = 0; i < nW; i++) o += '<circle class="fc-w" cx="' + (266 + ((i * 0.618 + 0.13) % 1) * 68).toFixed(1) + '" cy="' + (82 + ((i * 0.7549 + 0.42) % 1) * 130).toFixed(1) + '" r="4.4"/>';
    for (i = 0; i < 8; i++) { var nx = 274 + (i % 2) * 38 + seeded(i + 9) * 12, ny = 92 + Math.floor(i / 2) * 32 + seeded(i + 20) * 8; o += '<g class="fc-na"><circle cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="9"/><text x="' + nx.toFixed(1) + '" y="' + (ny + 3.8).toFixed(1) + '" text-anchor="middle">Na</text></g>'; }
    o += '<g class="fc-tap"><path d="M232 16h46a14 14 0 0 1 14 14v8h-18v-4a4 4 0 0 0-4-4h-38z"/><path d="M246 16v-7M234 7h24" class="fc-hd"/></g><text class="fc-t" x="226" y="28" text-anchor="end">Pituitary: ADH</text>';
    for (i = 0; i < dr; i++) o += '<path class="fc-adh" style="--d:' + (i * 0.22).toFixed(2) + 's" d="M' + (276 + (i % 3) * 8) + ' ' + (43 + Math.floor(i / 3) * 12) + 'c-3 4.5-4 6-4 8a4 4 0 0 0 8 0c0-2-1-3.5-4-8z"/>';
    if (!dr) o += '<text class="fc-s" x="300" y="55">dry</text>';
    // collecting duct
    o += '<path class="fc-in" d="M112 34v22M104 48l8 10 8-10"/><text class="fc-s" x="100" y="46" text-anchor="end">water in</text>';
    o += '<rect class="fc-duct" x="80" y="66" width="64" height="150"/><path d="M' + (112 - fw).toFixed(1) + ' 66h' + (fw * 2).toFixed(1) + 'V214L' + (112 + Math.min(fw, 6)) + ' 244H' + (112 - Math.min(fw, 6)) + 'L' + (112 - fw).toFixed(1) + ' 214z" fill="#8ccbff" opacity=".6"/><path class="fc-wall" d="M80 66V216L100 240M144 66V216L124 240"/>';
    for (i = 0; i < 5; i++) {
      var y = 82 + i * 28, on = i < s.doors;
      o += '<g class="fc-door ' + (on ? 'on' : '') + '"><rect x="139" y="' + (y - 9) + '" width="10" height="18" rx="3"/>' + (on ? '<path class="fc-flow" d="M152 ' + y + 'H240M232 ' + (y - 6) + 'l9 6-9 6"/>' : '') + '</g>';
    }
    if (!s.doors) o += '<text class="fc-s" x="199" y="132" text-anchor="middle">' + (resist && s.x > 20 ? 'kidney can’t' : 'water doors') + '</text><text class="fc-s" x="199" y="148" text-anchor="middle">' + (resist && s.x > 20 ? 'hear ADH' : 'shut') + '</text>';
    o += '<text class="fc-t" x="72" y="120" text-anchor="end">Collecting</text><text class="fc-t" x="72" y="136" text-anchor="end">duct</text><text class="fc-t" x="300" y="243" text-anchor="middle">Blood</text>';
    // bag
    var h = 56 * lvl;
    o += '<path class="fc-tube" d="M112 240V256"/><path class="fc-bag" d="M64 254h96v56a12 12 0 0 1-12 12H76a12 12 0 0 1-12-12z"/><path d="M67 ' + (319 - h).toFixed(1) + 'h90V309a10 10 0 0 1-10 10H77a10 10 0 0 1-10-10z" style="fill:' + col + '"/>' +
      '<text class="fc-n" x="170" y="284">' + s.vol + ' mL/h</text><text class="fc-s" x="170" y="302">' + (s.vol >= 200 ? 'pale as water' : s.uosm > 600 ? 'dark, scant' : 'yellow') + '</text><text class="fc-n" x="300" y="264" text-anchor="middle">Na⁺ ' + s.na + '</text><text class="fc-s" x="300" y="281" text-anchor="middle">' + (s.zone === 'low' ? 'thick' : s.zone === 'high' ? 'watery' : 'balanced') + '</text>';
    return '<svg class="fc-svg" viewBox="0 0 360 328" role="img" aria-label="ADH ' + (s.x < 30 ? 'low' : s.x > 70 ? 'high' : 'normal') + ': ' + s.doors + ' of 5 water doors open in the collecting duct, urine ' + s.vol + ' mL per hour, serum sodium ' + s.na + '">' + o + '</svg>';
  }
  function Faucet(host, data) {
    var D = data.faucet, x = D.start, rs = false, P = uid('fc');
    var T = Object.assign({
      low: '<b>Too little ADH = diabetes insipidus.</b> The water doors stay shut. Water pours into the bag, Na⁺ is left behind in the blood.',
      ok: '<b>Just enough ADH.</b> Some doors open. Urine and blood stay in balance.',
      high: '<b>Too much ADH = SIADH.</b> Almost every door is open. Water floods back and dilutes the Na⁺. The urine is small and dark.',
      resist: '<b>Nephrogenic: ADH is there, the kidney can’t hear it.</b> Doors stay shut however far you open the faucet. That is why desmopressin fails here.'
    }, D.text || {}), Z = [['DI', 'too little', 0, 'moderate', 'low'], ['Normal', 'just right', 50, 'normal', 'ok'], ['SIADH', 'too much', 100, 'critical', 'high']];
    host.classList.add('fc');
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') + '<div class="card fc-card"><div class="fc-fig"></div><div class="fc-side"><div class="seg seg-sm fc-seg" role="group" aria-label="ADH level">' + Z.map(function (z, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(z[3]) + '"><b>' + z[0] + '</b><small>' + z[1] + '</small></button>';
    }).join('') + '</div><div class="gl-row"><label for="' + P + '"><b>ADH faucet</b></label><output for="' + P + '"></output><input type="range" class="fc-r" id="' + P + '" min="0" max="100" step="1" value="' + x + '"></div>' +
      (D.resist ? '<button type="button" class="chip-b chip-sm fc-rs" aria-pressed="false">' + icon('kidney') + ' Kidney ignores ADH (nephrogenic)</button>' : '') +
      '<div class="fc-out"></div><div class="fc-tx" aria-live="polite"></div></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function paint() {
      var s = faucetState(x, rs), z = s.zone;
      $('.fc-fig', host).innerHTML = faucetSVG(s, rs);
      $('output', host).textContent = x < 30 ? 'barely dripping' : x > 70 ? 'wide open' : 'normal';
      function sv(lo, hi, v) { return v < lo || v > hi ? (z === 'ok' ? 'mild' : 'critical') : 'normal'; }
      $('.fc-out', host).innerHTML = [['Urine osm', s.uosm, 'mOsm/kg', z === 'low' ? 'critical' : z === 'high' ? 'critical' : 'normal'], ['Urine SG', s.sg.toFixed(3), '', z === 'ok' ? 'normal' : 'critical'], ['Serum Na⁺', s.na, 'mEq/L', sv(135, 145, s.na)], ['Serum osm', s.sosm, 'mOsm/kg', sv(275, 295, s.sosm)]].map(function (r) {
        return '<div class="fc-o" style="' + sevVars(r[3]) + '"><small>' + r[0] + '</small><b>' + r[1] + '</b><i>' + r[2] + '</i></div>';
      }).join('');
      var t = $('.fc-tx', host); t.setAttribute('style', sevVars(z === 'ok' ? 'normal' : z === 'low' ? 'moderate' : 'critical')); t.innerHTML = rs ? T.resist : T[z];
      pressed($$('.fc-seg .seg-b', host), function (b) { var q = Z[+b.dataset.i]; return !rs && q[4] === z; });
      if (D.resist) $('.fc-rs', host).setAttribute('aria-pressed', rs ? 'true' : 'false');
      $('input', host).value = x;
    }
    $('input', host).addEventListener('input', function (e) { x = +e.target.value; paint(); });
    $$('.fc-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { x = Z[+b.dataset.i][2]; rs = false; $('input', host).min = 0; paint(); }); });
    if (D.resist) $('.fc-rs', host).addEventListener('click', function () { rs = !rs; if (rs && x < 60) x = 85; $('input', host).min = rs ? 30 : 0; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 8) tri: three conditions side by side */
  function Tri(host, data) {
    var D = data.tri, open = -1;
    host.classList.add('t3');
    function tank(v, c) { return '<svg class="t3-tk" viewBox="0 0 44 40" aria-hidden="true"><rect x="5" y="3" width="34" height="34" rx="7" fill="#fff" stroke="' + c + '" stroke-width="2.6"/><rect x="8" y="' + (34 - 28 * v).toFixed(1) + '" width="28" height="' + (28 * v).toFixed(1) + '" rx="4" fill="#74c0fc"/><path d="M5 20h6" stroke="#0b2545" stroke-width="2"/></svg>'; }
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') + '<div class="card t3-card"><div class="t3-h">' + D.cols.map(function (c) { return '<div style="background:' + c.color + '"><b>' + esc(c.label) + '</b><small>' + esc(c.sub) + '</small></div>'; }).join('') + '</div>' +
      D.rows.map(function (r, i) {
        return '<div class="t3-r' + (r.hot ? ' hot' : '') + '"><button type="button" aria-expanded="false" data-i="' + i + '"><span class="t3-l">' + (r.icon ? icon(r.icon) : '') + esc(r.label) + '<i class="vs-q" aria-hidden="true">why?</i></span>' + r.cells.map(function (c, k) {
          return '<span class="t3-c" style="--tc:' + D.cols[k].color + '">' + (r.tank ? tank(r.tank[k], D.cols[k].color) : '') + '<span>' + c + '</span></span>';
        }).join('') + '</button><p class="t3-w" hidden>' + r.why + '</p></div>';
      }).join('') + '</div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    $$('.t3-r button', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.i; open = open === i ? -1 : i;
        $$('.t3-r', host).forEach(function (r, k) { r.classList.toggle('on', k === open); $('button', r).setAttribute('aria-expanded', k === open ? 'true' : 'false'); $('.t3-w', r).hidden = k !== open; });
      });
    });
  }

  /* ------------------------------------------------------------ 9) triphasic: after pituitary surgery */
  function Triphasic(host, data) {
    var D = data.triphasic, cur = 0, L = 34, R = 346, T = 30, B = 132, days = D.days || 14;
    host.classList.add('tp');
    function X(d) { return L + (R - L) * d / days; } function Y(v) { return B - (B - T - 8) * v; }
    host.innerHTML = '<div class="card">' + (D.title ? '<h3 class="eyebrow">' + icon('brain') + ' ' + esc(D.title) + '</h3>' : '') + (D.intro ? '<p>' + D.intro + '</p>' : '') + '<div class="tp-fig"></div><div class="seg seg-sm tp-seg" role="group" aria-label="Phase">' + D.phases.map(function (p, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(p.sev) + '"><b>' + (i + 1) + '. ' + esc(p.label) + '</b><small>' + esc(p.when) + '</small></button>';
    }).join('') + '</div><div class="tp-tx" aria-live="polite"></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</div>';
    function show(i) {
      cur = i; var p = D.phases[i], s = '';
      D.phases.forEach(function (q, k) { s += '<rect class="tp-b' + (k === i ? ' on' : '') + '" data-i="' + k + '" style="' + sevVars(q.sev) + '" x="' + X(q.from) + '" y="' + T + '" width="' + (X(q.to) - X(q.from) - 2) + '" height="' + (B - T) + '" rx="6"/><text class="tp-l" x="' + X((q.from + q.to) / 2) + '" y="22" text-anchor="middle">' + esc(q.label) + '</text>'; });
      function smooth(pts) { var d = 'M' + X(pts[0][0]) + ' ' + Y(pts[0][1]); for (var k = 1; k < pts.length; k++) { var a = pts[k - 1], b = pts[k], m = (X(a[0]) + X(b[0])) / 2; d += 'C' + m + ' ' + Y(a[1]) + ' ' + m + ' ' + Y(b[1]) + ' ' + X(b[0]) + ' ' + Y(b[1]); } return d; }
      $('.tp-fig', host).innerHTML = '<svg viewBox="0 0 356 160" role="img" aria-label="Urine output after pituitary surgery: high in phase 1, low in phase 2, high again in phase 3">' + s +
        '<path class="tp-u" d="' + smooth(D.urine) + '"/><path class="tp-ax" d="M' + L + ' ' + B + 'H' + R + '"/><text class="tp-a" x="' + (L - 6) + '" y="' + (T + 12) + '" text-anchor="end">high</text><text class="tp-a" x="' + (L - 6) + '" y="' + (B - 4) + '" text-anchor="end">low</text>' +
        (D.ticks || [0, 5, 10]).map(function (d) { return '<text class="tp-a" x="' + X(d) + '" y="' + (B + 18) + '" text-anchor="middle">' + (d ? 'day ' + d : 'surgery') + '</text>'; }).join('') + '</svg><p class="tp-k"><i></i>urine output</p>';
      $$('.tp-b', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
      pressed($$('.tp-seg .seg-b', host), function (b) { return +b.dataset.i === i; });
      var t = $('.tp-tx', host); t.setAttribute('style', sevVars(p.sev)); t.innerHTML = p.text;
    }
    $$('.tp-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }

  /* ------------------------------------------------------------ 10) wdef: free water deficit + safe pace */
  function waterDef(kg, f, na, drop) {
    var tbw = kg * f, def = tbw * (na / 140 - 1), to = Math.max(140, na - drop), d1 = tbw * (na / to - 1);
    return { tbw: tbw, def: def, to: to, d1: d1, rate: d1 / 24 * 1000, hours: (na - 140) / drop * 24 };
  }
  function WDef(host, data) {
    var D = data.wdef, v = Object.assign({}, D.start), P = uid('wd'), drop = D.drop || 10, say = (D.presets[0] || {}).say || '', pi = 0;
    var RW = [{ k: 'kg', label: 'Weight', unit: 'kg', min: 40, max: 140 }, { k: 'na', label: 'Serum Na⁺', unit: 'mEq/L', min: 146, max: 175 }];
    host.classList.add('wd');
    host.innerHTML = (D.intro ? '<p class="en-intro">' + D.intro + '</p>' : '') + '<div class="card"><div class="gl-pre" role="group" aria-label="Example patients">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b chip-sm wd-p" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' +
      '<div class="wd-grid"><div><div class="seg seg-sm wd-seg" role="group" aria-label="Share of body weight that is water">' + D.bodies.map(function (b, i) { return '<button type="button" class="seg-b" data-i="' + i + '"><b>' + b.f + '</b><small>' + esc(b.label) + '</small></button>'; }).join('') + '</div>' +
      RW.map(function (r) { return '<div class="gl-row"><label for="' + P + r.k + '"><b>' + r.label + '</b> <small>' + r.unit + '</small></label><output for="' + P + r.k + '"></output><input type="range" class="rng-neu" data-k="' + r.k + '" id="' + P + r.k + '" min="' + r.min + '" max="' + r.max + '" step="1"></div>'; }).join('') + '</div><div class="wd-fig"></div></div><div class="wd-out" aria-live="polite"></div><p class="wd-say"></p></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function paint() {
      var c = waterDef(v.kg, v.f, v.na, drop), n = Math.max(1, Math.ceil((v.na - 140) / drop - 1e-9)), i, s = '', W = 300, bw = Math.min(54, 250 / (n + 1) - 8);
      RW.forEach(function (r) { $('#' + P + r.k, host).value = v[r.k]; $('output[for="' + P + r.k + '"]', host).textContent = v[r.k]; });
      for (i = 0; i <= n; i++) { var na = Math.max(140, v.na - drop * i), h = 16 + (na - 140) / Math.max(1, v.na - 140) * 66, x = 30 + i * (bw + 10); s += '<rect x="' + x + '" y="' + (100 - h).toFixed(1) + '" width="' + bw + '" height="' + h.toFixed(1) + '" rx="5" class="' + (na > 145 ? 'hi' : 'ok') + '"/><text class="n" x="' + (x + bw / 2) + '" y="' + (94 - h).toFixed(1) + '" text-anchor="middle">' + na + '</text><text class="a" x="' + (x + bw / 2) + '" y="117" text-anchor="middle">' + (i ? 'day ' + i : 'now') + '</text>'; }
      $('.wd-fig', host).innerHTML = '<svg viewBox="0 0 ' + W + ' 122" role="img" aria-label="Safe steps: sodium ' + v.na + ' now, no more than ' + drop + ' lower each day, ' + n + (n === 1 ? ' day' : ' days') + ' to 140"><path class="ax" d="M22 100H292"/>' + s + '</svg>';
      $('.wd-out', host).innerHTML = '<div class="wd-r"><small>Water missing</small><b>' + c.def.toFixed(1) + ' L</b><i>' + (+c.tbw.toFixed(1)) + ' × (' + v.na + ' ÷ 140 − 1)</i></div><div class="wd-r"><small>First 24 h: to Na⁺ ' + c.to + '</small><b>' + c.d1.toFixed(1) + ' L</b><i>about ' + Math.round(c.rate / 5) * 5 + ' mL/h</i></div><div class="wd-r plus"><small>Plus</small><b>ongoing losses</b><i>urine + about 0.5–1 L/day unseen</i></div>';
      $('.wd-say', host).innerHTML = say; $('.wd-say', host).hidden = !say;
      pressed($$('.wd-p', host), function (b) { return +b.dataset.i === pi; });
      pressed($$('.wd-seg .seg-b', host), function (b) { return D.bodies[+b.dataset.i].f === v.f; });
    }
    $$('input', host).forEach(function (n) { n.addEventListener('input', function () { v[n.dataset.k] = +n.value; say = ''; pi = -1; paint(); }); });
    $$('.wd-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { v.f = D.bodies[+b.dataset.i].f; say = ''; pi = -1; paint(); }); });
    $$('.wd-p', host).forEach(function (b) { b.addEventListener('click', function () { pi = +b.dataset.i; v = Object.assign({}, D.presets[pi].vals); say = D.presets[pi].say || ''; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 11) symspeed: sodium level × speed of fall */
  function SymSpeed(host, data) {
    var D = data.symspeed, fast = D.fast !== false, na = D.start, P = uid('sy');
    host.classList.add('sy');
    host.innerHTML = '<div class="card">' + (D.title ? '<h3 class="eyebrow">' + icon('brain') + ' ' + esc(D.title) + '</h3>' : '') + '<div class="seg seg-sm sy-seg" role="group" aria-label="Speed of the fall"><button type="button" class="seg-b" data-f="1" style="' + sevVars('critical') + '"><b>Fell in hours</b><small>under 48 h</small></button><button type="button" class="seg-b" data-f="0" style="' + sevVars('moderate') + '"><b>Fell over days</b><small>48 h or more, or unknown</small></button></div>' +
      '<div class="gl-row"><label for="' + P + '"><b>Serum Na⁺</b> <small>mEq/L</small></label><output for="' + P + '"></output><input type="range" class="sy-r" id="' + P + '" min="105" max="134" step="1" value="' + na + '"></div><div class="sy-g"><div class="sy-br"></div><div class="sy-tx" aria-live="polite"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</div>';
    function paint() {
      var set = fast ? D.acute : D.chronic, b = set[set.length - 1], i;
      for (i = 0; i < set.length; i++) if (na >= set[i].min) { b = set[i]; break; }
      var sw = (135 - na) / 30 * (fast ? 1 : 0.35);
      $('output', host).textContent = na;
      $('.sy-br', host).innerHTML = brain(sw > 0.32 ? 1 : 0, 0.97 + 0.2 * sw) + '<small>' + (sw > 0.32 ? 'swelling' : fast ? 'taking on water' : 'has adapted') + '</small>';
      var t = $('.sy-tx', host); t.setAttribute('style', sevVars(b.sev)); t.innerHTML = '<b>' + esc(b.label) + '</b><p>' + b.text + '</p>';
      pressed($$('.sy-seg .seg-b', host), function (x) { return (x.dataset.f === '1') === fast; });
    }
    $('input', host).addEventListener('input', function (e) { na = +e.target.value; paint(); });
    $$('.sy-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { fast = b.dataset.f === '1'; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 12) narate: how fast may sodium rise in 24 h */
  function nerve(bad) {
    var s = '<path d="M6 30H214" stroke="#e8a800" stroke-width="6" stroke-linecap="round"/>', i;
    for (i = 0; i < 4; i++) { var x = 12 + i * 51; s += bad ? '<path d="M' + x + ' 16c9-7 17 4 24-2l-5 11 7 6-9 5 2 9c-8-4-13 4-19-1l3-9-7-5 7-5z" fill="#ffc9c9" stroke="#c92a2a" stroke-width="2" stroke-dasharray="4 3"/>' : '<rect x="' + x + '" y="15" width="42" height="30" rx="13" fill="#d0ebff" stroke="#1971c2" stroke-width="2.4"/><path d="M' + (x + 8) + ' 30h26" stroke="#e8a800" stroke-width="5"/>'; }
    return '<svg class="nr-ax" viewBox="0 0 220 60" role="img" aria-label="' + (bad ? 'Nerve fiber with its myelin coat stripped' : 'Nerve fiber with its myelin coat intact') + '">' + s + '</svg>';
  }
  function naZone(rise, high) {
    if (high) return rise < 4 ? 'slow' : rise <= 6 ? 'goal' : rise <= 8 ? 'edge' : 'over';
    return rise < 4 ? 'slow' : rise <= 8 ? 'goal' : rise <= 10 ? 'edge' : rise <= 12 ? 'gray' : 'over';
  }
  function NaRate(host, data) {
    var D = data.narate, r = D.rise, hi = !!D.high, P = uid('nr'), L = 34, R = 336, T = 10, B = 156, M = 18;
    host.classList.add('nr');
    host.innerHTML = '<div class="card">' + (D.title ? '<h3 class="eyebrow">' + icon('gauge') + ' ' + esc(D.title) + '</h3>' : '') + (D.intro ? '<p>' + D.intro + '</p>' : '') + '<div class="seg seg-sm nr-seg" role="group" aria-label="Risk of osmotic demyelination"><button type="button" class="seg-b" data-h="0"><b>Usual risk</b><small>limit 10–12</small></button><button type="button" class="seg-b" data-h="1" style="' + sevVars('severe') + '"><b>High risk</b><small>limit 8</small></button></div><p class="nr-who"></p>' +
      '<div class="gl-row"><label for="' + P + '"><b>Rise in 24 h</b></label><output for="' + P + '"></output><input type="range" class="nr-r" id="' + P + '" min="0" max="16" step="1" value="' + r + '"></div><div class="nr-g"><div class="nr-fig"></div><div class="nr-side"></div></div><div class="nr-tx" aria-live="polite"></div><div class="nr-res"></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</div>';
    function Y(v) { return B - (B - T) * v / M; }
    function paint() {
      var z = naZone(r, hi), sev = { slow: 'mild', goal: 'normal', edge: 'moderate', gray: 'severe', over: 'critical' }[z], g = hi ? 6 : 8, lim = hi ? 8 : 10, top = hi ? 8 : 12, bad = z === 'over';
      function band(a, b, c) { return '<rect x="' + L + '" y="' + Y(b) + '" width="' + (R - L) + '" height="' + (Y(a) - Y(b)) + '" fill="' + c + '"/>'; }
      $('output', host).textContent = '+' + r + ': ' + D.start + ' → ' + (D.start + r);
      $('.nr-fig', host).innerHTML = '<svg viewBox="0 0 346 180" role="img" aria-label="Sodium rises ' + r + ' in 24 hours; goal 4 to ' + g + ', limit ' + (hi ? '8' : '10 to 12') + '">' + band(top, M, '#ffd3d3') + band(g, top, '#ffe8b3') + band(4, g, '#c3ecca') + band(0, 4, '#eef2f7') +
        '<text class="nr-z" x="' + (L + 8) + '" y="' + (Y(M) + 16) + '">too fast: demyelination</text><text class="nr-z" x="' + (L + 8) + '" y="' + (Y((g + top) / 2) + 4) + '">' + (hi ? 'stop by 8' : 'limit 10–12') + '</text><text class="nr-z" x="' + (L + 8) + '" y="' + (Y((4 + g) / 2) + 4) + '">goal 4–' + g + '</text>' +
        '<path class="ol-ax" d="M' + L + ' ' + T + 'V' + B + 'H' + R + '"/>' + [0, 4, 8, 12, 16].map(function (q) { return '<text class="ol-a" x="' + (L - 5) + '" y="' + (Y(q) + 4) + '" text-anchor="end">+' + q + '</text>'; }).join('') + [0, 6, 12, 18, 24].map(function (h) { return '<text class="ol-a" x="' + (L + (R - L) * h / 24) + '" y="' + (B + 17) + '" text-anchor="' + (h === 24 ? 'end' : 'middle') + '">' + h + ' h</text>'; }).join('') +
        '<path class="ol-l" style="' + sevVars(sev) + '" d="M' + L + ' ' + B + 'L' + (R - 3) + ' ' + Y(r) + '"/></svg>';
      $('.nr-side', host).innerHTML = nerve(bad) + '<small>' + (bad ? 'Myelin stripped, days later' : 'Myelin coat safe') + '</small>';
      $('.nr-r', host).classList.toggle('hi', hi); $('.nr-who', host).innerHTML = hi ? D.who : D.usual || '';
      var t = $('.nr-tx', host); t.setAttribute('style', sevVars(sev)); t.innerHTML = D.zones[z];
      var q = $('.nr-res', host); q.hidden = !(bad || z === 'gray'); q.innerHTML = q.hidden ? '' : '<h4>' + icon('warn') + ' ' + esc(D.rescue.title) + '</h4><ol>' + D.rescue.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
      pressed($$('.nr-seg .seg-b', host), function (b) { return (b.dataset.h === '1') === hi; });
    }
    $('input', host).addEventListener('input', function (e) { r = +e.target.value; paint(); });
    $$('.nr-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { hi = b.dataset.h === '1'; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 13) hpa: the cortisol chain, tap where it breaks */
  function hpaSVG(st, br) {
    var prim = st === 'primary', off = st !== 'normal', aldo = !prim, tan = prim, s = '', P = uid('hx');
    function mk(id, c) { return '<marker id="' + P + id + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + c + '"/></marker>'; }
    function ar(d, on, c, w) { return '<path class="hx-ar' + (on ? ' on' : '') + '" d="' + d + '" stroke="' + (on ? { v: '#6741d9', o: '#c2560a', b: '#1971c2' }[c] : '#adb5bd') + '" stroke-width="' + (w || 4) + '" marker-end="url(#' + P + (on ? c : 'g') + ')"/>'; }
    function xx(x, y) { return '<g class="hx-x"><circle cx="' + x + '" cy="' + y + '" r="15"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'l12 12M' + (x + 6) + ' ' + (y - 6) + 'l-12 12"/></g>'; }
    s += '<defs>' + mk('v', '#6741d9') + mk('o', '#c2560a') + mk('b', '#1971c2') + mk('g', '#adb5bd') + '</defs>';
    // brain + the two glands
    s += '<path class="hx-br" d="M96 8C58 0 22 18 20 48C8 60 14 82 34 82C46 94 66 92 78 82H122C142 90 168 84 172 66C184 42 150 6 96 8Z"/><path class="hx-fo" d="M44 26c10 8 18 2 24 12M106 20c-2 10 12 10 20 18M34 58c12-6 18 4 28 0M134 58c8-4 16 2 24-2"/>';
    var slp = st === 'tertiary';
    s += '<g class="hx-n" data-n="tertiary"><rect x="60" y="56" width="76" height="24" rx="12" class="hx-hy' + (slp ? ' off' : '') + '"/><text x="98" y="72.5" text-anchor="middle" class="hx-w">Hypothal.</text></g>';
    s += ar('M98 82V98', !slp, 'v', 4) + '<text class="hx-s" x="108" y="97">CRH</text>';
    s += '<g class="hx-n" data-n="secondary"><rect x="60" y="104" width="76" height="26" rx="13" class="hx-pi' + (st === 'secondary' || slp ? ' off' : '') + '"/><text x="98" y="121.5" text-anchor="middle" class="hx-w">Pituitary</text></g>';
    s += ar('M98 134V186', st === 'normal' || prim, 'v', prim ? 9 : 4) + '<text class="hx-s" x="' + (prim ? 117 : 108) + '" y="' + (prim ? 150 : 162) + '">ACTH' + (off && !prim ? ' low' : '') + '</text>' + (prim ? '<text class="hx-s" x="117" y="166">very high</text>' : '');
    // kidney with the adrenal on top: outer layer = aldosterone, inner = cortisol
    s += '<path class="hx-kd" d="M70 262C74 240 122 238 128 266C132 288 122 312 106 312C92 312 98 296 92 290C80 296 66 284 70 262Z"/>';
    s += '<g class="hx-n" data-n="primary"><path class="hx-ao' + (prim ? ' off' : '') + '" d="M54 250C58 214 82 194 98 194C116 194 138 214 142 250C122 236 74 236 54 250Z"/><path class="hx-ai' + (off ? ' off' : '') + '" d="M72 236C76 218 88 208 98 208C108 208 120 218 124 236C110 230 86 230 72 236Z"/></g><text class="hx-t" x="2" y="206">Adrenal</text>';
    s += '<path class="hx-ar on" d="M64 284C36 282 34 256 48 246" stroke="#1971c2" stroke-width="3.5" marker-end="url(#' + P + 'b)"/><text class="hx-s" x="30" y="300" text-anchor="middle">renin</text><text class="hx-s" x="99" y="328" text-anchor="middle">kidney</text>';
    // hormones and what they do
    function box(y, name, on, c, l1, l2) {
      return '<g class="hx-bx ' + (on ? 'on' : 'no') + '"><rect x="206" y="' + y + '" width="150" height="66" rx="14" style="--c:' + c + '"/><text class="hx-t" x="218" y="' + (y + 20) + '">' + name + '</text><g transform="translate(332 ' + (y + 16) + ')"><circle r="10" fill="' + (on ? '#2b8a3e' : '#c92a2a') + '"/><path d="' + (on ? 'M-4.5 0l3 3.5 6-7' : 'M-4 -4l8 8M4 -4l-8 8') + '" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g><text class="hx-s" x="218" y="' + (y + 39) + '">' + l1 + '</text><text class="hx-s" x="218" y="' + (y + 55) + '">' + l2 + '</text></g>';
    }
    s += ar('M124 222C152 214 166 196 198 188', !off, 'o', 5) + ar('M140 242C164 250 176 262 198 266', aldo, 'b', 5);
    s += box(152, 'Cortisol', !off, '#c2560a', off ? 'Vessels go slack' : 'Vessels stay tight', off ? 'Sugar can crash' : 'Sugar stays up') + box(234, 'Aldosterone', aldo, '#1971c2', aldo ? 'Keeps Na⁺ + water' : 'Na⁺ + water lost', aldo ? 'Throws K⁺ out' : 'K⁺ piles up');
    // the patient: skin colour
    var sk = tan ? '#dba673' : off ? '#f3dcc6' : '#f0c8a0';
    s += '<g class="hx-pt"><path d="M224 142C226 114 246 106 276 106S326 114 328 142Z" fill="#c5dcea"/><rect x="265" y="88" width="22" height="24" rx="8" fill="' + sk + '"/><circle cx="276" cy="58" r="34" fill="' + sk + '"/><path d="M243 56C238 24 258 14 276 15C296 13 314 26 309 56C305 38 294 32 276 32S248 38 243 56Z" fill="#5c3d2e"/>' +
      (off ? '<path d="M258 60h10M284 60h10M268 78c5-4 11-4 16 0" class="hx-f"/>' : '<circle cx="263" cy="60" r="3"/><circle cx="289" cy="60" r="3"/><path d="M267 74c5 5 13 5 18 0" class="hx-f"/>') +
      (slp ? '<g transform="translate(312 88) rotate(-25)"><rect x="0" y="0" width="38" height="17" rx="8.5" fill="#fff" stroke="#495057" stroke-width="2"/><path d="M19 0H8.500a8.5 8.5 0 0 0 0 17H19z" fill="#ffa94d"/></g><path class="hx-stp" d="M314 104l32-26"/>' : '') + '</g>';
    if (br) s += xx(br[0], br[1]);
    return '<svg class="hx-svg" viewBox="0 0 364 334" role="img" aria-label="' + ({ normal: 'Normal chain: hypothalamus, pituitary, adrenal; cortisol and aldosterone both made', primary: 'Adrenal gland broken: no cortisol and no aldosterone, ACTH very high, skin darker', secondary: 'Pituitary broken: ACTH low, no cortisol, aldosterone still made', tertiary: 'Long-term steroids stopped: brain signals asleep, no cortisol, aldosterone still made' })[st] + '">' + s + '</svg>';
  }
  function Hpa(host, data) {
    var D = data.hpa, cur = D.start || 'normal', Z = D.states, BR = { primary: [98, 226], secondary: [50, 117], tertiary: [50, 68] };
    host.classList.add('hpx');
    host.innerHTML = '<div class="card hx-card"><div class="hx-fig"></div><div class="hx-side"><p class="hx-q">' + icon('hand') + '<b>' + esc(D.ask) + '</b></p><div class="seg seg-sm hx-seg" role="group" aria-label="Where the chain breaks">' + Z.map(function (z) {
      return '<button type="button" class="seg-b" data-id="' + z.id + '" style="' + sevVars(z.sev) + '"><b>' + esc(z.label) + '</b><small>' + esc(z.sub) + '</small></button>';
    }).join('') + '</div><div class="hx-out"></div><div class="hx-tx" aria-live="polite"></div></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function show(id) {
      cur = id; var z = Z.filter(function (q) { return q.id === id; })[0];
      $('.hx-fig', host).innerHTML = hpaSVG(id, BR[id]);
      pressed($$('.hx-seg .seg-b', host), function (b) { return b.dataset.id === id; });
      $('.hx-out', host).innerHTML = z.out.map(function (o) { return '<div class="fc-o" style="' + sevVars(o[2]) + '"><small>' + esc(o[0]) + '</small><b>' + esc(o[1]) + '</b></div>'; }).join('');
      var t = $('.hx-tx', host); t.setAttribute('style', sevVars(z.sev)); t.innerHTML = z.text;
      $$('.hx-n', host).forEach(function (g) { g.addEventListener('click', function () { show(g.dataset.n === cur ? 'normal' : g.dataset.n); }); });
    }
    $$('.hx-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(cur);
  }

  /* ------------------------------------------------------------ 14) grip: why pressors need cortisol */
  function Grip(host, data) {
    var D = data.grip, ne = true, co = false;
    host.classList.add('grx');
    host.innerHTML = '<div class="card"><h3 class="eyebrow">' + icon('vessel') + ' ' + esc(D.title) + '</h3><div class="gr-g"><div class="gr-fig"></div><div class="gr-side"><div class="gr-b" role="group" aria-label="Give or stop">' +
      '<button type="button" class="chip-b" data-k="ne"><i class="gr-ne"></i>Norepinephrine</button><button type="button" class="chip-b" data-k="co"><i class="gr-co"></i>Hydrocortisone</button></div><div class="gr-tx" aria-live="polite"></div></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</div>';
    function paint() {
      var k = (ne ? 1 : 0) + (co ? 2 : 0), st = D.states[k], r = [46, 43, 38, 24][k], i, s = '';
      s += '<circle cx="90" cy="82" r="' + (r + 17) + '" fill="#e58b84"/><circle cx="90" cy="82" r="' + (r + 17) + '" fill="none" stroke="#b8514a" stroke-width="3"/><circle cx="90" cy="82" r="' + r + '" fill="#fff0f0" stroke="#c92a2a" stroke-width="2.5"/>';
      for (i = 0; i < 8; i++) {
        var a = i * Math.PI / 4 + 0.39, c = Math.cos(a), n = Math.sin(a), R = r + 17;
        s += '<g transform="translate(' + (90 + c * R).toFixed(1) + ' ' + (82 + n * R).toFixed(1) + ') rotate(' + (a * 180 / Math.PI).toFixed(0) + ')"><path d="M0 -7H7M0 7H7M0 -7V7" fill="none" stroke="' + (co ? '#c2560a' : '#868e96') + '" stroke-width="3.5" stroke-linecap="round"/>' + (ne ? '<circle cx="' + (co ? 6 : 15) + '" cy="0" r="5" fill="#6741d9"/>' : '') + '</g>';
      }
      $('.gr-fig', host).innerHTML = '<svg viewBox="0 0 180 164" role="img" aria-label="Blood vessel cross-section: ' + esc(st.label) + '">' + s + '</svg><p class="gr-map" style="' + sevVars(st.sev) + '">MAP <b>' + st.map + '</b></p>';
      pressed($$('.gr-b button', host), function (b) { return b.dataset.k === 'ne' ? ne : co; });
      var t = $('.gr-tx', host); t.setAttribute('style', sevVars(st.sev)); t.innerHTML = '<b>' + esc(st.label) + '</b><p>' + st.text + '</p>';
    }
    $$('.gr-b button', host).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.k === 'ne') ne = !ne; else co = !co; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 15) dial: thyroid level from myxedema coma to storm */
  var TX = [0, 12, 13, 25, 50, 75, 87, 88, 100], TQ = { hr: [38, 48, 50, 56, 74, 104, 118, 131, 152], sbp: [84, 98, 118, 128, 118, 146, 150, 152, 158], dbp: [50, 60, 80, 88, 74, 70, 68, 66, 62], temp: [31, 34.4, 35.2, 36, 37, 37.5, 37.9, 38.6, 40.2], rr: [7, 9, 11, 12, 15, 20, 22, 26, 34] };
  function dialState(x) {
    function at(k) { var a = TQ[k]; for (var i = 1; i < TX.length; i++) if (x <= TX[i]) return a[i - 1] + (a[i] - a[i - 1]) * (x - TX[i - 1]) / (TX[i] - TX[i - 1]); return a[a.length - 1]; }
    return { x: x, zone: x < 13 ? 0 : x < 38 ? 1 : x <= 62 ? 2 : x <= 87 ? 3 : 4, hr: Math.round(at('hr')), sbp: Math.round(at('sbp')), dbp: Math.round(at('dbp')), temp: Math.round(at('temp') * 10) / 10, rr: Math.round(at('rr')) };
  }
  function dialSVG(q) {
    var x = q.x, lo = clamp((50 - x) / 50, 0, 1), hi = clamp((x - 50) / 50, 0, 1), s = '', i, C = ['#1864ab', '#74c0fc', '#40a85a', '#ffa94d', '#d32f2f'];
    function pt(p, r) { var a = Math.PI * (1 - p / 100); return (180 + r * Math.cos(a)).toFixed(1) + ' ' + (184 - r * Math.sin(a)).toFixed(1); }
    [[0, 13], [13, 38], [38, 62], [62, 87], [87, 100]].forEach(function (z, n) { s += '<path d="M' + pt(z[0] + 0.6, 158) + 'A158 158 0 0 1 ' + pt(z[1] - 0.6, 158) + '" fill="none" stroke="' + C[n] + '" stroke-width="' + (q.zone === n ? 26 : 16) + '"/>'; });
    var an = 180 - x * 1.8;
    s += '<g transform="translate(' + pt(x, 139) + ') rotate(' + (-an) + ')"><path d="M7 0L-9 -8V8Z" fill="#0b2545"/></g>';
    function mix(a, b, t) { return 'rgb(' + a.map(function (c, k) { return Math.round(c + (b[k] - c) * t); }).join(',') + ')'; }
    var skin = lo ? mix([240, 200, 160], [217, 210, 184], lo) : mix([240, 200, 160], [242, 146, 122], hi), cold = lo > 0.74, hot = hi > 0.74;
    var g = '<path d="M112 222C114 186 146 176 180 176S246 186 248 222Z" fill="' + (hot ? '#ffd6d6' : '#c5dcea') + '"/><path d="M164 146h32v34c-8 8-24 8-32 0z" fill="' + skin + '"/>';
    if (hi > 0.2) g += '<ellipse cx="172" cy="170" rx="' + (6 + 7 * hi) + '" ry="' + (6 + 4 * hi) + '" fill="#e0705c" opacity=".75"/><ellipse cx="188" cy="170" rx="' + (6 + 7 * hi) + '" ry="' + (6 + 4 * hi) + '" fill="#e0705c" opacity=".75"/>';
    g += '<ellipse cx="180" cy="112" rx="' + (36 + 7 * lo - 3 * hi) + '" ry="42" fill="' + skin + '"/><path d="M' + (143 - 6 * lo) + ' 110C136 70 158 60 180 61C204 59 226 72 ' + (217 + 6 * lo) + ' 110C212 88 200 80 180 80S148 88 ' + (143 - 6 * lo) + ' 110Z" fill="#5c3d2e" opacity="' + (1 - 0.45 * lo) + '"/>';
    if (cold) g += '<path d="M156 112c5 4 11 4 16 0M188 112c5 4 11 4 16 0" class="td-f"/>';
    else { var e = 5 + 4.5 * hi - 2.5 * lo; g += '<ellipse cx="165" cy="112" rx="8" ry="' + e + '" fill="#fff" stroke="#7a5a44"/><ellipse cx="195" cy="112" rx="8" ry="' + e + '" fill="#fff" stroke="#7a5a44"/><circle cx="165" cy="112" r="3.4"/><circle cx="195" cy="112" r="3.4"/>'; }
    if (lo > 0.3) g += '<path d="M153 121c7 7 17 7 23 0M184 121c7 7 17 7 23 0" fill="none" stroke="#a9967a" stroke-width="' + (2 + 3 * lo) + '" stroke-linecap="round" opacity=".7"/>';
    g += cold ? '<ellipse cx="180" cy="137" rx="10" ry="5" fill="#8a4a4a"/><ellipse cx="180" cy="140" rx="7.5" ry="5" fill="#d98a8a"/>' : hot ? '<ellipse cx="180" cy="137" rx="9" ry="7" fill="#7a2e2e"/>' : '<path d="M170 ' + (lo > 0.3 || hi > 0.3 ? '138c6-3 14-3 20 0' : '134c6 6 14 6 20 0') + '" class="td-f"/>';
    if (hi > 0.4) for (i = 0; i < 6; i++) g += '<path class="td-sw" d="M' + [150, 210, 142, 219, 158, 203][i] + ' ' + [88, 86, 118, 120, 146, 148][i] + 'c-3 4.5-4 6-4 8a4 4 0 0 0 8 0c0-2-1-3.5-4-8z"/>';
    if (cold) g += '<path d="M104 226C108 190 140 184 180 192S252 190 256 226Z" fill="#4c6ef5" opacity=".88"/><path d="M116 206c40-12 88-12 128 0M110 218c44-12 96-12 140 0" fill="none" stroke="#dbe4ff" stroke-width="3"/>';
    s += '<g class="' + (hot ? 'td-shk' : '') + '">' + g + '</g>';
    // thermometer (28-42 °C)
    var h = clamp((q.temp - 28) / 14, 0.04, 1) * 62, tc = q.temp > 38.3 ? '#d32f2f' : q.temp < 35 ? '#1864ab' : '#40a85a';
    s += '<rect x="66" y="112" width="16" height="76" rx="8" fill="#fff" stroke="#868e96" stroke-width="2.5"/><rect x="70" y="' + (182 - h).toFixed(1) + '" width="8" height="' + (h + 6).toFixed(1) + '" rx="4" fill="' + tc + '"/><circle cx="74" cy="194" r="12" fill="' + tc + '" stroke="#868e96" stroke-width="2.5"/>';
    s += '<g transform="translate(278 146)"><path class="td-ht" style="animation-duration:' + (60 / q.hr).toFixed(2) + 's" d="M0 20C-26 2 -24 -18 -10 -18C-4 -18 0 -13 0 -10C0 -13 4 -18 10 -18C24 -18 26 2 0 20Z"/></g><text class="td-n" x="278" y="188" text-anchor="middle">' + q.hr + '</text>';
    return '<svg class="td-svg" viewBox="0 0 360 226" role="img" aria-label="Thyroid dial: heart rate ' + q.hr + ', temperature ' + q.temp.toFixed(1) + ' °C">' + s + '</svg>';
  }
  function Dial(host, data) {
    var D = data.dial, x = D.start == null ? 50 : D.start, P = uid('td'), B = [['Myxedema coma', 0, 'info'], ['Normal', 50, 'normal'], ['Thyroid storm', 100, 'critical']];
    host.classList.add('tdx');
    host.innerHTML = '<div class="card td-card"><div class="td-fig"></div><div class="td-side"><div class="gl-row"><label for="' + P + '"><b>Thyroid hormone</b></label><output for="' + P + '"></output><input type="range" class="td-r" id="' + P + '" min="0" max="100" step="1" value="' + x + '"></div><div class="seg seg-sm td-seg" role="group" aria-label="Jump to">' + B.map(function (b) {
      return '<button type="button" class="seg-b" data-x="' + b[1] + '" style="' + sevVars(b[2]) + '"><b>' + b[0] + '</b></button>';
    }).join('') + '</div><div class="fc-out td-out"></div><div class="td-tx" aria-live="polite"></div></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function paint() {
      var q = dialState(x), z = D.zones[q.zone], e = q.zone === 0 || q.zone === 4 ? 'critical' : q.zone === 2 ? 'normal' : 'moderate';
      $('.td-fig', host).innerHTML = dialSVG(q);
      $('output', host).textContent = z.label;
      $('.td-out', host).innerHTML = [['HR', q.hr, '/min'], ['BP', q.sbp + '/' + q.dbp, 'mmHg'], ['Temp', q.temp.toFixed(1) + '°', (q.temp * 1.8 + 32).toFixed(1) + ' °F'], ['RR', q.rr, '/min'], ['Mind', z.mind, '', 'w'], ['TSH', z.tsh, ''], ['Free T4', z.t4, '']].map(function (r) {
        return '<div class="fc-o' + (r[3] ? ' td-w' : '') + '" style="' + sevVars(e) + '"><small>' + r[0] + '</small><b>' + esc(r[1]) + '</b>' + (r[2] ? '<i>' + r[2] + '</i>' : '') + '</div>';
      }).join('');
      var t = $('.td-tx', host); t.setAttribute('style', sevVars(q.zone === 0 ? 'info' : e)); t.innerHTML = z.text;
      pressed($$('.td-seg .seg-b', host), function (b) { return Math.abs(+b.dataset.x - x) < 13; });
      $('input', host).value = x;
    }
    $('input', host).addEventListener('input', function (ev) { x = +ev.target.value; paint(); });
    $$('.td-seg .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { x = +b.dataset.x; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 16) crisis: two emergencies, treatment in order */
  function Crisis(host, data) {
    var D = data.crisis, cur = 0, open = -1;
    host.classList.add('crx');
    host.innerHTML = '<div class="seg tm-seg" role="group" aria-label="Emergency">' + D.tabs.map(function (t, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(t.sev) + '">' + icon(t.icon) + '<b>' + esc(t.label) + '</b></button>';
    }).join('') + '</div><div class="card tm-b"></div>';
    function chips(a) { return '<div class="tm-c">' + a.map(function (q) { return '<span>' + icon(q[0]) + esc(q[1]) + '</span>'; }).join('') + '</div>'; }
    function paint(focus) {
      var t = D.tabs[cur], b = $('.tm-b', host);
      pressed($$('.tm-seg .seg-b', host), function (n) { return +n.dataset.i === cur; });
      b.setAttribute('style', sevVars(t.sev));
      b.innerHTML = '<div class="tm-g"><div><p class="tm-k">Often set off by</p>' + chips(t.triggers) + '<p class="tm-k">Looks like</p>' + chips(t.signs) + '</div><div><p class="tm-k">Treat in this order <small>(tap for why)</small></p><ol class="tm-s">' + t.steps.map(function (s, i) {
        return '<li><button type="button" aria-expanded="' + (i === open) + '" data-i="' + i + '"><i>' + (i + 1) + '</i><span><b>' + esc(s.title) + '</b><small>' + s.dose + '</small></span>' + icon('right', 'tm-ch') + '</button>' + (i === open ? '<p class="tm-w">' + s.why + '</p>' : '') + '</li>';
      }).join('') + '</ol></div></div>' + (t.note ? '<p class="fine">' + t.note + '</p>' : '');
      $$('.tm-s button', b).forEach(function (n) { n.addEventListener('click', function () { var i = +n.dataset.i; open = open === i ? -1 : i; paint(i); }); });
      if (focus != null) $('.tm-s button[data-i="' + focus + '"]', b).focus({ preventScroll: true });
    }
    $$('.tm-seg .seg-b', host).forEach(function (n) { n.addEventListener('click', function () { cur = +n.dataset.i; open = -1; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 17) sequence: tap the steps in a safe order */
  function Sequence(host, data) {
    var D = data.sequence, cur = 0, done, miss, msg;
    host.classList.add('sqx');
    host.innerHTML = '<div class="card"><h3 class="eyebrow">' + icon('list') + ' ' + esc(D.title) + '</h3><p class="sq-p">' + D.prompt + '</p><div class="sq-t" role="group" aria-label="Patient">' + D.sets.map(function (s, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(s.label) + '</button>'; }).join('') + '</div><div class="sq-o"></div><p class="sq-m" aria-live="polite"></p><button type="button" class="btn btn-ghost btn-sm sq-r">' + icon('refresh') + 'Start over</button></div>';
    function paint() {
      var S0 = D.sets[cur], full = done.length === S0.items.length;
      pressed($$('.sq-t button', host), function (b) { return +b.dataset.i === cur; });
      $('.sq-o', host).innerHTML = S0.show.map(function (id) {
        var it = S0.items.filter(function (q) { return q.id === id; })[0], n = done.indexOf(id);
        return '<button type="button" class="sq-b' + (n >= 0 ? ' ok' : '') + '" data-id="' + id + '"' + (n >= 0 ? ' disabled' : '') + '><i>' + (n >= 0 ? n + 1 : '') + '</i>' + esc(it.text) + '</button>';
      }).join('');
      var m = $('.sq-m', host); m.className = 'sq-m' + (msg ? ' ' + msg[0] : '');
      m.innerHTML = full ? '<b>' + (miss ? 'Done, with ' + miss + (miss > 1 ? ' retries' : ' retry') + '.' : 'Safe order, first try.') + '</b> ' + S0.done : msg ? msg[1] : '';
      if (full) m.className = 'sq-m good';
      $$('.sq-b', host).forEach(function (b) { b.addEventListener('click', function () { tap(b.dataset.id); }); });
    }
    function tap(id) {
      var it = D.sets[cur].items.filter(function (q) { return q.id === id; })[0], need = it.after.filter(function (a) { return done.indexOf(a) < 0; });
      if (need.length) { miss += 1; msg = ['bad', '<b>Not yet.</b> ' + it.early]; } else { done.push(id); msg = ['good', '<b>Yes.</b> ' + it.why]; }
      paint();
      var n = $('.sq-b[data-id="' + id + '"]:not(:disabled)', host) || $('.sq-b:not(:disabled)', host) || $('.sq-r', host); n.focus({ preventScroll: true });
    }
    function start(i) { cur = i; done = []; miss = 0; msg = null; paint(); }
    $$('.sq-t button', host).forEach(function (b) { b.addEventListener('click', function () { start(+b.dataset.i); }); });
    $('.sq-r', host).addEventListener('click', function () { start(cur); });
    start(0);
  }

  S.register('pathway', Pathway, 'pathway');
  S.register('glabs', GLabs, 'glabs');
  S.register('ktrap', KTrap, 'ktrap');
  S.register('versus', Versus, 'versus');
  S.register('inslevel', InsLevel, 'inslevel');
  S.register('osmlab', OsmLab, 'osmlab');
  S.register('faucet', Faucet, 'faucet');
  S.register('tri', Tri, 'tri');
  S.register('triphasic', Triphasic, 'triphasic');
  S.register('wdef', WDef, 'wdef');
  S.register('symspeed', SymSpeed, 'symspeed');
  S.register('narate', NaRate, 'narate');
  S.register('hpa', Hpa, 'hpa');
  S.register('grip', Grip, 'grip');
  S.register('dial', Dial, 'dial');
  S.register('crisis', Crisis, 'crisis');
  S.register('sequence', Sequence, 'sequence');
  window.EndoUI = { gap: gap, corrNa: corrNa, effOsm: effOsm, ecgBeat: ecgBeat, faucetState: faucetState, waterDef: waterDef, naZone: naZone, dialState: dialState };
})();
