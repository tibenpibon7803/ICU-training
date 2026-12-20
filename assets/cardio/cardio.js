/*!
 * CardioUI — add-on components for ShockUI (assets/shock/shock.js) used by the cardiovascular lessons
 * (ACS, heart failure; dysrhythmias, cardiogenic shock later). Pure vanilla JS, no dependencies, offline.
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
 *               evolution:{title, stages:[{label, time, text}]}, arteries?:{<id>: name},
 *               heart3d? (true = 3D heart from assets/cardio/heart3d.js instead of the flat drawing, when WebGL works;
 *                 territories / equivalents then take h3d?:{clot (point in assets/3d/heart-points.json), view (region id,
 *                 point or named view: front below behind left right rightbelow postlat leftfront lao inferior lateral crux)}) }
 *               Lead params (mm unless noted): p, q (depth), qw (Q width ×), r, s, st (+elev / −depr), t (T height,
 *               negative = inverted), tw (T width ×), w (QRS width ×). Contiguous leads + reciprocal changes come from data.
 *   ischemia  { steps:[{label, art:0–4 (cascade picture), text (html), drugs?:[text]}],
 *               time:{max (min), pts:[[min, necrosis 0–1]], phases:[{to (min), label, text}], fixLabel?} }
 *   balance   { title?, items:[{id, label, kind:'problem'|'fix', supply (±), demand (±), needs? (problem id), note}],
 *               t1? (problem id = thrombus), texts:{ok, bad, type1, type2 (html)} }
 *   troponin  { curves:[{id, label, color, pts:[[hours, ×URL]]}], phases:[{to (h), text}], draws?:{label, at:[h,h], text}}
 *   timeline  { paths:[{id, label, sub?, max (min), marks:[{t, at? (label), short, sev, icon?, detail (html)}]}], note? (html) }
 *   meds      { labels?:{give, hold, tap, all?, filter?}, groups?:[{id, label}] (filter chips; optional), start? (group id shown first),
 *               items:[{id, name, icon?, dose (html), give:[html], hold:[html], tag?, group? (id from groups)}] }
 *   contra    { title, prompt, items:[{text, kind:'abs'|'rel'|'no', why}], labels?:{abs, rel, no} }
 *   complications { phases:[{id, label}], items:[{id, label, phase, when, sev, icon?, pin:[x,y] (viewBox 420x300),
 *               signs:[html], do:[html], link?:{label, href}, h3d?:{at (point in assets/3d/heart-points.json), push?, off?:[x,y,z], view?, glow? (artery ids lit while selected)}}],
 *               heart3d? (true = items with h3d get pins on a 3D heart; the others stay on a small body map; the flat
 *               drawing is the fallback without WebGL) }
 *   --- added for heart failure (generic) ---
 *   classify  { label?, title? + icon? (optional heading), note? (html), sets:[{id, label, sub?, icon?, compareLabel?, compare? (default true when rows),
 *                 startCompare? (true = the set opens on its "Compare all" table, e.g. a 2-way side-by-side),
 *                 cols?, colsSm? (optional: item buttons as a grid of N columns, colsSm on phones (default min(cols, 4)); for many items; with > 3 items the
 *                 "Compare all" table stays a sideways-scrolling table with a sticky label column on phones),
 *                 rows:[{key, label}], items:[{id, label, short, sub?, sev, text? (html), rows:{<key>: html},
 *                 vis?:{type:'ef', ef (0–1), from? (0–1, improved EF), wall:'thin'|'normal'|'thick', note?}
 *                     | {type:'side', side:'left'|'right'|'both'} | {type:'course', mode:'acute'|'chronic'}
 *                     | {type:'device', dev:'icd'|'crt'|'lvad'} }],
 *                 ladder?:{title, pairs:[{id, label, text}], map:{<itemId>:[pairIds]}, note? (html)} (staircase + pairing) }],
 *               lungs3d? (true = one interactive 3D lungs view (assets/cardio/lungs3d.js) in the card's picture slot, beside the
 *                 text on wide screens, when WebGL works; items then take l3d?:{lobes, collapse:{side, amount}, shift:{toward, amount},
 *                 clot, heart, pins, focus} (lungs3d.js setCase). The item's flat picture shows while the model loads and stays if
 *                 it fails; the "Compare all" table keeps the flat pictures), lungs3dLabel? (canvas description) }
 *   devices   same format as classify (a 2nd instance on the same page)
 *   quadrant  { x:{label, lo, hi, cut}, y:{label, hi, lo, cut}, start? (item id), gameTitle?,
 *               items:[{id, pos:'wd'|'ww'|'cd'|'cw' (warm-dry, warm-wet, cold-dry, cold-wet), label, letter?, share?, sev,
 *                       hemo:[{k, v, dir?:'up'|'down'|'nl'}], signs:[html], tx:[html], avoid?:[html], note? (html)}],
 *               clues?:[{title, icon?, sev?, items:[html]}], cases?:[{text (html), answer (item id), why (html)}] }
 *   starling  { x:{label, short, unit, max, min?, cut, cutLabel?}, y:{label, short, unit, max, cut, cutLabel?},
 *               family:{max:[curve plateaus, weakest → strongest], k}, normal? (index of the reference curve), normalLabel?,
 *               labels:{warm, cold, wet, dry}, starts:[{id, label, p (curve index, may be fractional), x, text? (html)}],
 *               actions:[{id, label, icon?, dp? (curve steps), dx? | x?, text (html), reset?}] }   y = max·(1 − e^(−x/k))
 *   cycle     { label?, intro? (html), hint?, breakLabel?, center?:{title, sub?}, nodes:[{id, label, sub?}] (clockwise),
 *               breakers:[{id, label, group?:'pillar', at:[node ids | 'center'], tag?, short? (html), text (html)}],
 *               pillarsLabel?, pillarsText? (html) }
 *   pillars   { roof:{title, sub?}, base (text), countText? ('{n} of {N}'), doneText? (any number of items, one row),
 *               items:[{id, label, drugs, icon?, color?, text (html), start? (html), watch?:[html]}] }
 *   zones     { teach?:[{icon, text (html)}], signsLabel?, doLabel?, items:[{id, label, sev, icon?, signs:[html], do (html)}],
 *               weight?:{title?, unit, step, day (gain/day to call), week (gain/week to call), rule (text), days:[7 labels],
 *                        presets:[{label, vals:[7 numbers]}], texts:{ok, call, day, week}} }
 *   repair    same format as classify (a 3rd instance; e.g. open vs endovascular aortic repair)
 *   --- added for aortic disease (generic; used by the Standard-format lesson modules/cardiovascular/aortic.html) ---
 *   aorta     { modes:[{id, label, sub?, icon?, sev?, hint?, groups?:[{label, items:[ids]}],
 *                 items:[{id, label, short, sub?, sev, text? (html), rows:{<key>: html},
 *                         segs:[segment ids] (highlighted), look?:'flap' (dissected = false lumen + flap), bulge?:[segment ids],
 *                         tear?: segment id (entry tear; asc|arch|desc|infra), bleed?:'abd'|'peri'|'chest',
 *                         hit?:[segment ids] (tapping that segment selects this item)}]}],
 *               rows:[{key, label}], key? (row key highlighted, default 'mgmt'), note? (html),
 *               aorta3d? (true = interactive 3D aorta from assets/cardio/aorta3d.js in place of the flat drawing, when WebGL
 *                 works; same rules and fallback as heart3d: the drawing shows until the 3D view is ready and stays if it fails) }
 *               segment ids: root, asc, arch, desc, supra, infra, iliac (front view, patient's right = viewer's left)
 *   armbp     { title?, cut? (mmHg, default 20), tip? (html),
 *               presets:[{id, label, sub?, sev?, r:[sbp, dbp], l:[sbp, dbp], pulses?:{rr, lr, rf, lf: 1 | 0.5 | 0}, text (html)}] }
 *   --- added for cardiogenic shock (generic): calc (bedside calculators, e.g. CPO / PAPi), iabp (IABP timing trainer),
 *       classify picture type vis:{type:'mcs', dev:'iabp'|'impella'|'ecmo'|'vad'}: formats in the add-on block at the END of this file.
 *   --- added for obstructive shock (generic): pulsus (tamponade lab: pulsus paradoxus, BP-cuff game, equalized pressures,
 *       alternans), trend (tap-an-hour chart), site (chest landmark picker), spot (which-one-is-it case game),
 *       classify picture type vis:{type:'obst', kind}: formats in the "part 3" block at the END of this file.
 *   --- added for distributive shock (generic): receptors (vasopressor receptor explorer + escalation ladder), criteria
 *       (definition checker, e.g. Sepsis-3), classify picture type vis:{type:'vessel', kind}: formats in the "part 4" block.
 *   --- added for dysrhythmias (generic): rhythm library (CardioUI.rhythm; also registered as bedside-monitor rhythms), strips
 *       (rhythm-strip explorer + "Name that rhythm"), conduction, rtools (6-s rate, 5 steps, QTc), acls (decision flowcharts +
 *       H's & T's), shocks (defibrillator trainer), pacer (pacing lab): formats in the "part 5" block at the END of this file.
 *   --- added for cardiac tamponade (generic): sac (pericardial pressure–volume lab): format in the "part 6" block.
 *   --- added for hypertensive crisis (generic): crisis (urgency vs emergency: BP dial + target-organ body map), autoreg
 *       (autoregulation curve + "how fast to lower" slider and timeline): formats in the "part 7" block at the END of this file.
 *   --- added for cardiac surgery (generic): lines (lines / tubes / devices map on a body figure + time slider of the expected
 *       course): format in the "part 8" block at the END of this file.
 *   --- added for cardiomyopathy (generic): hearts (morphing, beating schematic heart: dilated / hypertrophic / restrictive /
 *       Takotsubo ...), obstruct (dynamic LV outflow obstruction lab: maneuvers → gradient + murmur): formats in the "part 9" block.
 *   --- added for structural heart defects (generic): valves (four-valve beating heart + murmur timing strip + chest
 *       listening map + maneuver chips): format in the "part 11" block at the END of this file.
 *   --- added for the EKG for nurses skill page (generic): ekgpaper (paper boxes + 300 rule), ekgread (live strip, 5 steps,
 *       calipers), ekgleads (electrode placement), danger ("never miss" rhythms → priority actions), lytes (electrolyte lab:
 *       the strip morphs with K / Ca / Mg); also rhythm 'artif', rhythm.morph / morphAt and optional strips fields (only,
 *       see, danger, weight, first): formats in the "part 12" block at the END of this file.
 *   (Generic Standard / Quick format components (titrate, case, flashcards, points, redflags) live in assets/lesson/lesson.js.)
 *
 * PUBLIC: window.CardioUI = { beat (ECG one-beat generator), ecgPath }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('CardioUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, el = U.el, clamp = U.clamp, lerp = U.lerp, sevVars = U.sevVars, reduced = U.reduced, uid = U.uid;
  var icon = S.icon;
  /* Some icons below (e.g. zap) are adapted from Lucide (ISC) / Feather (MIT); see assets/vendor/THIRD-PARTY-NOTICES.txt */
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

  /* ------------------------------------------------------------ optional 3D heart (assets/cardio/heart3d.js, ES module)
   * Used only when a component's data has heart3d:true, the browser has WebGL + ES modules, and the page has the
   * "three" import map. The module is imported only when the view comes near the screen. Any failure falls back to
   * the component's SVG drawing (the original code path). h3dOk() is a cheap check at render time (no WebGL context);
   * the real WebGL probe runs in h3dLater(), only when a view comes near the screen. Save-Data users get the drawings. */
  var H3D_URL = (function () { try { var s = document.currentScript; return s && s.src ? new URL('heart3d.js', s.src).href : null; } catch (e) { return null; } })();
  var A3D_URL = H3D_URL ? H3D_URL.replace(/heart3d\.js$/, 'aorta3d.js') : null;   // 3D aorta (same viewer core: view3d.js)
  var L3D_URL = H3D_URL ? H3D_URL.replace(/heart3d\.js$/, 'lungs3d.js') : null;   // 3D lungs (same viewer core)
  var h3dYes = null, h3dMods = {};
  function h3dOk() {
    if (h3dYes !== null) return h3dYes;
    h3dYes = false;
    try {
      if (!H3D_URL || !('noModule' in HTMLScriptElement.prototype) || !document.querySelector('script[type="importmap"]')) return false;
      if (!window.WebGLRenderingContext) return false;
      if (navigator.connection && navigator.connection.saveData) return false;
      h3dYes = true;
    } catch (e) { h3dYes = false; }
    return h3dYes;
  }
  var h3dGL = null;
  function h3dProbe() {                   // real WebGL check (creates and frees one context), once per page
    if (h3dGL !== null) return h3dGL;
    h3dGL = false;
    try {
      var c = document.createElement('canvas'), gl = c.getContext('webgl2') || c.getContext('webgl');
      if (gl) { var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); h3dGL = true; }
    } catch (e) { h3dGL = false; }
    return h3dGL;
  }
  function h3dLater(node, ok, bad, url) {  // import heart3d.js (or `url`, e.g. aorta3d.js) once `node` is about to scroll into view
    url = url || H3D_URL;
    var go = function () {
      if (!h3dProbe()) { bad(new Error('WebGL not available')); return; }
      if (!h3dMods[url]) { try { h3dMods[url] = (new Function('u', 'return import(u)'))(url); } catch (e) { h3dMods[url] = Promise.reject(e); } }
      h3dMods[url].then(ok).catch(function (e) { if (window.console) console.warn((url === H3D_URL ? 'heart3d' : '3D') + ': 3D view unavailable', e); bad(e); });
    };
    if (!('IntersectionObserver' in window)) { go(); return; }
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); go(); } }, { rootMargin: '400px 0px' });
    io.observe(node);
  }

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
    // optional 3D heart in place of the flat coronary drawing (data flag heart3d:true; per item h3d:{clot, view})
    var h3 = null, h3touched = false;
    if (E.heart3d && h3dOk()) {
      // the flat drawing stays visible (with a small "Loading 3D heart" badge) until the 3D view is ready
      var corCard = $('.ecg-cor', host), h3host = el('<div class="ecg-h3d"></div>');
      host.classList.add('ecg-3d');
      corCard.insertBefore(h3host, $('.ecg-art', host)); corCard.classList.add('h3d-wait');
      corCard.insertBefore(el('<span class="h3d-badge" aria-hidden="true">Loading 3D heart…</span>'), corCard.firstChild);
      var h3off = function () {
        corCard.classList.remove('h3d-on', 'h3d-wait'); host.classList.remove('ecg-3d');
        if (h3) { h3.destroy(); h3 = null; } if (h3host.parentNode) h3host.parentNode.removeChild(h3host);
      };
      h3dLater(h3host, function (M) {
        h3 = M.mount(h3host, { autoRotate: true, reduced: reduced, label: 'Rotatable 3D heart: the selected territory is shaded, the culprit artery glows and a dark dot marks the clot', onError: h3off,
          onReady: function () { corCard.classList.remove('h3d-wait'); corCard.classList.add('h3d-on'); } });
        sync3d();
      }, h3off);
    }
    function show3d() {      // phones: after a tap, bring the heart into view if it is off screen (it sits right under the chips)
      if (!h3 || !window.matchMedia || !window.matchMedia('(max-width: 700px)').matches) return;
      var c = $('.ecg-cor', host), r = c.getBoundingClientRect(), vh = window.innerHeight || 0;
      if (r.top < 0 || r.bottom > vh) c.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    }
    function sync3d() {
      if (!h3) return;
      var T = active(), src = eq || T;
      if (!src) { h3.setRegions([]); h3.setArteries([]); h3.setClot(null); if (h3touched) h3.focus('front'); return; }
      h3touched = true;
      var art = (eq && eq.artery) || (T && T.artery) || [], reg = (eq && eq.regions) || (T && T.regions) || [], v = (eq && eq.h3d) || (T && T.h3d) || {};
      h3.setRegions(reg, { pulse: true }); h3.setArteries(art); h3.setClot(v.clot || null);
      if (v.view || reg[0]) h3.focus(v.view || reg[0]);
    }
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
        sync3d();
        return;
      }
      var art = (eq && eq.artery) || (T && T.artery) || [], reg = (eq && eq.regions) || (T && T.regions) || [], occ = (eq && eq.occ) || (T && T.occ) || null;
      setCoronary(cor, art, reg, occ); sync3d();
      var names = E.arteries || {};
      $('.ecg-art', host).innerHTML = art.length ? '<b>Culprit:</b> ' + esc(src.culprit || art.filter(function (a) { return names[a]; }).map(function (a) { return names[a]; }).filter(function (n, i, all) { return all.indexOf(n) === i; }).join(' / ')) : '<b>Culprit:</b> varies';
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
    $$('[data-ter]', host).forEach(function (b) { b.addEventListener('click', function () { pickTer(b.dataset.ter); if (b.dataset.ter) show3d(); }); });
    $$('[data-eq]', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var q = find(E.equivalents, b.dataset.eq);
        if (eq === q) { pickTer(''); return; }
        eq = q; cur = q.territory ? find(E.territories, q.territory) : null; evo = 200;
        var sh = q.show || (cur && cur.show);
        showX = { right: sh === 'right', post: sh === 'post' };
        update(); show3d();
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
      arteries: function () { return $$('[data-artery].on', cor).map(function (p) { return p.getAttribute('data-artery'); }); },
      heart3d: function () { return h3 ? h3.state() : null; } };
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
    var GR = M.groups || null;
    host.innerHTML = '<p class="meds-h">' + icon('flip') + '<span>' + esc(Lb.tap) + ': <b>' + esc(Lb.give) + '</b> on the front, <b>' + esc(Lb.hold) + '</b> on the back.</span></p>' +
      (GR ? '<div class="meds-f" role="group" aria-label="' + esc(Lb.filter || 'Show') + '"><button type="button" class="chip-b chip-sm" data-g="*" aria-pressed="true">' + esc(Lb.all || 'All') + ' <small>' + M.items.length + '</small></button>' + GR.map(function (g) {
        return '<button type="button" class="chip-b chip-sm" data-g="' + esc(g.id) + '" aria-pressed="false">' + esc(g.label) + ' <small>' + M.items.filter(function (m) { return m.group === g.id; }).length + '</small></button>';
      }).join('') + '</div>' : '') + '<div class="meds-g">' + M.items.map(function (m) {
      return '<button type="button" class="med" data-id="' + esc(m.id) + '"' + (m.group ? ' data-g="' + esc(m.group) + '"' : '') + ' aria-pressed="false"><span class="med-in">' +
        '<span class="med-f"><span class="med-n">' + icon(m.icon || 'pill') + '<b>' + esc(m.name) + '</b>' + (m.tag ? '<em class="med-tag">' + esc(m.tag) + '</em>' : '') + '</span><span class="med-d">' + m.dose + '</span>' +
        '<span class="med-l med-give">' + esc(Lb.give) + '</span><ul>' + m.give.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><span class="med-flip">' + icon('flip') + Lb.hold + '</span></span>' +
        '<span class="med-b"><span class="med-n">' + icon('block') + '<b>' + esc(m.name) + '</b></span><span class="med-l med-hold">' + esc(Lb.hold) + '</span><ul>' + m.hold.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><span class="med-flip">' + icon('flip') + Lb.give + '</span></span>' +
        '</span></button>';
    }).join('') + '</div>';
    $$('.med', host).forEach(function (b) {
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on); });
    });
    $$('.meds-f .chip-b', host).forEach(function (f) {
      f.addEventListener('click', function () {
        var g = f.dataset.g;
        pressed($$('.meds-f .chip-b', host), function (x) { return x === f; });
        $$('.med', host).forEach(function (b) { b.hidden = g !== '*' && b.dataset.g !== g; });
      });
    });
    // optional M.start = group id shown first (shorter page on phones); default = All
    var st0 = M.start && $('.meds-f .chip-b[data-g="' + M.start + '"]', host); if (st0) st0.click();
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
  var CX_BODY = '<g class="cx-body"><circle cx="340" cy="34" r="16" fill="#e9ecef" stroke="#adb5bd"/>' +
      '<path d="M310 56 h60 l10 90 h-80z" fill="#e9ecef" stroke="#adb5bd"/>' +
      '<path d="M300 146 h80 l-6 30 h-68z" fill="#dee2e6" stroke="#adb5bd"/>' +
      '<path d="M310 176 l-6 110 h22 l8-110M370 176 l6 110 h-22 l-8-110" fill="#e9ecef" stroke="#adb5bd"/>' +
      '<path d="M310 60 l-30 80 l10 6 l28-68M370 60 l30 80 l-10 6 l-28-68" fill="#e9ecef" stroke="#adb5bd"/>' +
      '<ellipse cx="322" cy="128" rx="7" ry="11" fill="#c0716a"/><ellipse cx="358" cy="128" rx="7" ry="11" fill="#c0716a"/>' +
      '<text x="390" y="180" class="cx-t">groin</text></g>';
  function cxPinsSVG(items, all, r) {
    r = r || 11;
    return items.map(function (it) {
      var n = all.indexOf(it) + 1;
      return '<g class="cx-pin" data-id="' + esc(it.id) + '" data-ph="' + esc(it.phase) + '" style="' + sevVars(it.sev) + '"><circle cx="' + it.pin[0] + '" cy="' + it.pin[1] + '" r="' + r + '"/><text x="' + it.pin[0] + '" y="' + (it.pin[1] + Math.round(r * 0.36)) + '" text-anchor="middle"' + (r > 11 ? ' style="font-size:' + Math.round(r) + 'px"' : '') + '>' + n + '</text></g>';
    }).join('');
  }
  var CX_HEART = '<path d="M104 52 C62 52 34 96 38 146 C42 198 90 240 130 266 C170 240 212 196 214 144 C218 96 186 58 146 60 C132 52 116 50 104 52Z" fill="#f3c2b8" stroke="#b5655a" stroke-width="2"/>';
  function compSVG(items) {
    return '<svg class="cx-svg" viewBox="0 0 420 300" role="img" aria-label="Heart cut-away and body map with complication sites">' +
      // heart cut-away
      '<path d="M100 40 C50 38 18 88 22 144 C26 204 82 256 130 284 C178 254 226 202 228 144 C232 90 196 44 150 46 C134 38 114 36 100 40Z" fill="none" stroke="#adb5bd" stroke-width="3" stroke-dasharray="6 5"/>' +
      '<text x="190" y="34" class="cx-t">pericardium</text>' +
      CX_HEART +
      '<path d="M64 110 C58 150 72 196 108 230 C100 190 98 140 112 100 C94 96 76 100 64 110Z" fill="#fff5f5" stroke="#b5655a"/>' +
      '<path d="M132 96 C120 140 124 196 140 236 C176 204 196 160 192 124 C186 100 160 90 132 96Z" fill="#fff5f5" stroke="#b5655a"/>' +
      '<path d="M146 200 C150 186 160 178 170 180" stroke="#9c4a40" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<path d="M150 214 L168 186" stroke="#b5655a" stroke-width="1.5"/>' +
      '<text x="84" y="170" class="cx-t">RV</text><text x="160" y="150" class="cx-t">LV</text><text x="104" y="250" class="cx-t">apex</text>' +
      '<circle cx="118" cy="92" r="5" fill="#f08c00"/><text x="60" y="78" class="cx-t">AV node</text>' +
      '<path d="M104 52 C104 30 120 18 140 22" stroke="#b5655a" stroke-width="10" fill="none"/>' +
      // body
      CX_BODY + cxPinsSVG(items, items) + '</svg>';
  }
  function bodySVG(items, all) {   // the body map alone (after-PCI sites), for the 3D layout
    return '<svg class="cx-svg cx-bsvg" viewBox="274 4 146 292" role="img" aria-label="Body map with after-PCI complication sites">' + CX_BODY + cxPinsSVG(items, all, 16) + '</svg>';
  }
  function Complications(host, data) {
    var C = data.complications, ph = 'all', open = null, h3 = null;
    var heart = C.heart3d && h3dOk() ? C.items.filter(function (it) { return it.h3d && it.h3d.at; }) : [];
    var body = C.items.filter(function (it) { return heart.indexOf(it) < 0; });
    host.classList.add('cx');
    function fig3d() {
      // heart items: HTML pins, first at their flat-drawing position, then placed on the 3D heart once it loads
      // while loading: a faint outline of the flat heart under the pins + a "Loading" label
      return '<div class="cx-3d"><div class="cx-hwrap"><span class="eyebrow">' + icon('heart') + ' Heart</span><div class="cx-h3d"><div class="cx-pre">' +
        '<svg class="cx-ghost" viewBox="20 30 210 260" preserveAspectRatio="none" aria-hidden="true">' + CX_HEART + '</svg><span class="cx-loading" aria-hidden="true">Loading 3D heart…</span>' + heart.map(function (it) {
        var n = C.items.indexOf(it) + 1, x = clamp((it.pin[0] - 20) / 210 * 100, 4, 96), y = clamp((it.pin[1] - 30) / 260 * 100, 4, 96);
        return '<button type="button" class="cx-pin h3d-pin" data-id="' + esc(it.id) + '" data-ph="' + esc(it.phase) + '" style="' + sevVars(it.sev) + ';left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%" aria-label="' + n + '. ' + esc(it.label) + '">' + n + '</button>';
      }).join('') + '</div></div><div class="cx-sel" aria-live="polite" hidden></div></div>' +
        (body.length ? '<div class="cx-bwrap"><span class="eyebrow">' + icon('user') + ' Body</span>' + bodySVG(body, C.items) + '</div>' : '') + '</div>';
    }
    host.innerHTML = '<div class="cx-ctl seg seg-sm" role="group" aria-label="When">' + [{ id: 'all', label: 'All' }].concat(C.phases).map(function (p) {
      return '<button type="button" class="seg-b" data-ph="' + esc(p.id) + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div>' +
      '<div class="cx-grid"><figure class="card cx-fig' + (heart.length ? ' cx-fig3d' : '') + '">' + (heart.length ? fig3d() : compSVG(C.items)) + '<figcaption class="fine">Tap a number or a card.</figcaption></figure>' +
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
      $$('.cx-pin', host).forEach(function (g) { var on = willOpen && g.getAttribute('data-id') === id; g.classList.toggle('on', on); if (g.tagName === 'BUTTON') g.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      open = willOpen ? id : null;
      var hit = open ? find(heart, open) : null;
      if (h3) { h3.selectPin(hit ? open : null); h3.setArteries(hit && hit.h3d.glow ? hit.h3d.glow : []); }
      selBar(hit);
      // phones: a pin on the 3D heart keeps the heart in view (the camera turns to the site); the bar under it links to the card
      var stay = fromPin && hit && h3 && window.matchMedia && window.matchMedia('(max-width: 560px)').matches;
      if (fromPin && willOpen && !stay && c.scrollIntoView) c.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    }
    function selBar(it) {
      var b = $('.cx-sel', host); if (!b) return;
      if (!it || !h3) { b.hidden = true; b.innerHTML = ''; return; }
      var n = C.items.indexOf(it) + 1;
      b.style.cssText = sevVars(it.sev);
      b.innerHTML = '<span class="cx-n">' + n + '</span><span class="cx-l"><b>' + esc(it.label) + '</b><small>' + esc(it.when) + '</small></span><button type="button" class="btn btn-sm btn-ghost cx-go">Details ↓</button>';
      b.hidden = false;
      $('.cx-go', b).addEventListener('click', function () { var c = $('.cx-card[data-id="' + it.id + '"]', host); if (c) { c.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' }); var x = $('.cx-b', c); if (x) x.focus({ preventScroll: true }); } });
    }
    function bindPins() { $$('.cx-pin', host).forEach(function (g) { g.addEventListener('click', function () { toggle(g.getAttribute('data-id'), true); }); }); }
    $$('.cx-ctl .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { filt(b.dataset.ph); }); });
    $$('.cx-b', host).forEach(function (b) { b.addEventListener('click', function () { toggle(b.parentNode.dataset.id); }); });
    bindPins();
    filt('all');
    if (heart.length) {
      var fig = $('.cx-fig', host), hh = $('.cx-h3d', host);
      var off = function () {     // back to the original flat drawing
        if (h3) { h3.destroy(); h3 = null; }
        selBar(null);
        fig.classList.remove('cx-fig3d');
        fig.innerHTML = compSVG(C.items) + '<figcaption class="fine">Tap a number or a card.</figcaption>';
        heart = []; bindPins(); filt(ph);
        if (open) $$('.cx-pin', host).forEach(function (g) { g.classList.toggle('on', g.getAttribute('data-id') === open); });
      };
      h3dLater(hh, function (M) {
        var pre = $('.cx-pre', hh);
        h3 = M.mount(hh, { reduced: reduced, zoom: 0.86, label: 'Rotatable 3D heart with numbered complication sites', onError: off });
        h3.setPins(heart.map(function (it) {
          return { id: it.id, anchor: it.h3d.at, offset: it.h3d.off, push: it.h3d.push, view: it.h3d.view, el: $('.h3d-pin[data-id="' + it.id + '"]', pre) };
        }));
        var gh = pre && $('.cx-ghost', pre), stg = $('.h3d-stage', hh);
        if (gh && stg) stg.insertBefore(gh, stg.firstChild);    // keep the outline under the pins until the model is in
        if (pre && pre.parentNode) pre.parentNode.removeChild(pre);
        if (open && find(heart, open)) { h3.selectPin(open); h3.setArteries(find(heart, open).h3d.glow || []); selBar(find(heart, open)); } else h3.focus('lao');   // left anterior oblique: LV in view
      }, off);
    }
    host.cxTest = { heart3d: function () { return h3 ? h3.state() : null; }, open: function () { return open; } };
  }

  /* ============================================================ heart-failure add-ons (generic; data formats in the header)
   * classify / devices, quadrant, starling, cycle, pillars, zones. All tap-first, phone-first, no dependencies. */

  /* ---------- small schematic pictures used by classify / devices (vis:{type, ...}) */
  function efSVG(v) {          // LV short-axis: wall + cavity; the cavity squeezes by the EF (CSS animation)
    var ef = clamp(v.ef == null ? 0.6 : v.ef, 0.05, 0.85), wall = v.wall || 'normal';
    var cav = wall === 'thin' ? [40, 46] : wall === 'thick' ? [20, 26] : [29, 35], wt = wall === 'thin' ? 6 : wall === 'thick' ? 17 : 10;
    var s = Math.sqrt(1 - ef), so = 1 - (1 - s) * 0.35;
    var lab = v.from != null ? Math.round(v.from * 100) + '% → ' + Math.round(ef * 100) + '%' : 'EF ' + Math.round(ef * 100) + '%';
    return '<svg class="cl-svg cl-ef" viewBox="0 0 140 132" role="img" aria-label="Left ventricle, ejection fraction ' + Math.round(ef * 100) + ' percent' + (v.note ? ', ' + esc(v.note) : '') + '" style="--s:' + s.toFixed(3) + ';--so:' + so.toFixed(3) + '">' +
      '<g class="ef-out"><ellipse cx="70" cy="56" rx="' + (cav[0] + wt) + '" ry="' + (cav[1] + wt) + '" class="ef-wall"/></g>' +
      '<g class="ef-in"><ellipse cx="70" cy="56" rx="' + cav[0] + '" ry="' + cav[1] + '" class="ef-cav"/></g>' +
      '<ellipse cx="70" cy="56" rx="' + (cav[0] * s).toFixed(1) + '" ry="' + (cav[1] * s).toFixed(1) + '" class="ef-sys"/>' +
      '<text x="70" y="124" text-anchor="middle" class="cl-t">' + esc(lab) + '</text></svg>';
  }
  function sideSVG(v) {        // lungs on top, heart (R | L), body below: which side backs up where
    var L = v.side === 'left' || v.side === 'both', R = v.side === 'right' || v.side === 'both';
    function drops(xs, y, cls) { return xs.map(function (x, i) { return '<path class="' + cls + '" d="M' + x + ' ' + (y + (i % 2) * 6) + 'c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9z"/>'; }).join(''); }
    return '<svg class="cl-svg cl-side" viewBox="0 0 170 150" role="img" aria-label="' + (L && R ? 'Both sides fail: lungs and body congested' : L ? 'Left heart fails: blood backs up into the lungs' : 'Right heart fails: blood backs up into the veins, liver and legs') + '">' +
      '<path class="sd-lung' + (L ? ' on' : '') + '" d="M60 12c-16 0-26 18-26 36 0 10 6 14 14 12 8-2 12-8 12-18z M110 12c16 0 26 18 26 36 0 10-6 14-14 12-8-2-12-8-12-18z"/>' +
      (L ? drops([44, 54, 116, 126], 30, 'sd-drop') : '') +
      '<text x="85" y="10" text-anchor="middle" class="cl-t">Lungs</text>' +
      '<path class="sd-h sd-r' + (R ? ' on' : '') + '" d="M85 70 v44 C70 104 58 96 58 84 c0-8 6-14 14-14z"/><path class="sd-h sd-l' + (L ? ' on' : '') + '" d="M85 70 v44 c15-10 27-18 27-30 0-8-6-14-14-14z"/>' +
      '<text x="70" y="92" text-anchor="middle" class="sd-k">R</text><text x="100" y="92" text-anchor="middle" class="sd-k">L</text>' +
      (L ? '<path class="sd-arw" d="M100 68 L104 46"/><path class="sd-arw" d="M100 68 L118 50"/>' : '') +
      (R ? '<path class="sd-arw" d="M70 72 L58 62 M70 112 L60 128 M74 112 L86 130"/>' : '') +
      '<path class="sd-body' + (R ? ' on' : '') + '" d="M40 124h90v8H40z"/>' +
      (R ? drops([46, 66, 104, 124], 134, 'sd-drop') + '<path class="sd-jvd" d="M58 62 l-8 -14"/>' : '') +
      '<text x="85" y="146" text-anchor="middle" class="cl-t">' + (R ? 'Veins, liver, legs' : 'Body') + '</text></svg>';
  }
  function courseSVG(v) {      // symptoms over time: chronic baseline vs an acute decompensation spike
    var acute = v.mode === 'acute';
    return '<svg class="cl-svg cl-course" viewBox="0 0 170 100" role="img" aria-label="' + (acute ? 'Symptoms spike over hours to days: acute decompensation' : 'Symptoms stable for months on treatment: chronic heart failure') + '">' +
      '<path class="co-ax" d="M14 8v70h150"/><text x="16" y="94" class="cl-t">time →</text><text x="20" y="16" class="cl-t">symptoms</text>' +
      '<path class="co-line' + (acute ? '' : ' on') + '" d="M16 66 C30 62 40 68 54 64 S76 62 84 64"/>' +
      '<path class="co-spike' + (acute ? ' on' : '') + '" d="M84 64 C92 62 96 22 104 20 C112 22 114 58 124 60"/>' +
      '<path class="co-line' + (acute ? '' : ' on') + '" d="M124 60 C134 58 146 64 162 60"/>' +
      (acute ? '<text x="104" y="15" text-anchor="middle" class="cl-t cl-tr">ADHF</text>' : '') + '</svg>';
  }
  function deviceSVG(v) {      // ICD (1 lead + coil), CRT (RA, RV, LV leads), LVAD (apical pump + driveline)
    var d = v.dev;
    var heart = '<path class="dv-heart" d="M96 128 C60 110 46 88 50 66 C54 46 70 40 84 46 C90 49 94 54 96 58 C100 52 108 46 118 46 C136 46 146 62 142 80 C138 100 124 116 96 128Z"/>';
    var gen = '<rect class="dv-gen" x="10" y="10" width="34" height="24" rx="8"/>';
    var s = '';
    if (d === 'icd') s = gen + '<path class="dv-lead" d="M40 30 C64 40 78 52 86 78 C90 92 92 104 94 114"/><path class="dv-coil" d="M86 80 C89 92 91 102 93 112"/><text x="27" y="48" text-anchor="middle" class="cl-t">ICD</text>';
    else if (d === 'crt') s = gen + '<path class="dv-lead" d="M40 26 C60 30 72 40 76 56"/><path class="dv-lead" d="M40 30 C64 40 78 52 86 78 C90 92 92 104 94 114"/><path class="dv-lead dv-lv" d="M40 22 C80 20 120 30 132 60 C138 76 134 92 126 102"/><text x="27" y="48" text-anchor="middle" class="cl-t">CRT</text><text x="138" y="112" class="cl-t" text-anchor="middle">LV</text>';
    else s = '<path class="dv-graft" d="M98 54 C98 30 110 18 128 16"/><circle class="dv-pump" cx="104" cy="122" r="14"/><path class="dv-drive" d="M104 136 C104 146 80 146 60 142 C40 138 26 142 18 132"/><rect class="dv-gen" x="4" y="112" width="22" height="18" rx="4"/><text x="15" y="106" text-anchor="middle" class="cl-t">controller</text><text x="132" y="140" class="cl-t" text-anchor="middle">pump</text>';
    return '<svg class="cl-svg cl-dev" viewBox="0 0 160 150" role="img" aria-label="' + esc(d === 'icd' ? 'ICD: generator under the collarbone, one lead to the right ventricle with a shock coil' : d === 'crt' ? 'CRT: leads in the right atrium, right ventricle and, through the coronary sinus, the left ventricle' : 'LVAD: pump at the left ventricular apex, outflow graft to the aorta, driveline to an external controller') + '">' + heart + s + '</svg>';
  }
  var VIS = { ef: efSVG, side: sideSVG, course: courseSVG, device: deviceSVG };
  window.CardioUI.addVis = function (k, f) { if (!VIS[k]) VIS[k] = f; };   // add-on picture types (e.g. vis type 'mcs' below)
  function visHTML(v) { return v && VIS[v.type] ? VIS[v.type](v) : ''; }

  /* ---------- classify: tap-to-compare sets (one card per item, "Compare all" table, optional ladder pairing) */
  function Classify(host, C) {
    var si = 0, cur = {}, cmp = {};
    C.sets.forEach(function (s, i) { if (s.startCompare) cmp[i] = true; });   // optional: a set opens on its "Compare all" table
    host.classList.add('cls');
    var multi = C.sets.length > 1;
    host.innerHTML = (C.title ? '<h3 class="cls-title">' + icon(C.icon || 'grid') + esc(C.title) + '</h3>' : '') + (multi ? '<div class="seg seg-sm cls-sets" role="group" aria-label="' + esc(C.label || 'Compare') + '">' + C.sets.map(function (s, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '">' + (s.icon ? icon(s.icon) : '') + '<b>' + esc(s.label) + '</b>' + (s.sub ? '<small>' + esc(s.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div>' : '') + '<div class="cls-body"></div>' + (C.note ? '<p class="fine cls-note">' + C.note + '</p>' : '');
    var body = $('.cls-body', host);
    // optional 3D lungs (data flag lungs3d:true): ONE persistent view, moved into the picture slot of whichever card is shown
    var l3 = null, l3host = null, l3state = 'wait', park = null;
    if (C.lungs3d && L3D_URL && h3dOk()) {
      host.classList.add('cls-has3d');
      l3host = el('<div class="cls-l3d"></div>'); park = el('<div class="cls-park" hidden></div>'); host.appendChild(park); park.appendChild(l3host);
      var l3off = function () {
        l3state = 'off'; host.classList.remove('cls-has3d');
        if (l3) { l3.destroy(); l3 = null; } if (l3host && l3host.parentNode) l3host.parentNode.removeChild(l3host); l3host = null;
        $$('.cls-fig', host).forEach(function (f) { f.classList.remove('h3d-on', 'h3d-wait'); });
      };
      var l3start = function () {
        h3dLater(l3host, function (M) {
          if (!l3host) return;
          l3 = M.mount(l3host, { reduced: reduced, onError: l3off,
            label: C.lungs3dLabel || 'Rotatable 3D lungs, heart and chest wall showing the selected obstruction',
            onReady: function () { l3state = 'on'; $$('.cls-fig', host).forEach(function (f) { f.classList.remove('h3d-wait'); f.classList.add('h3d-on'); }); } });
          sync3d();
        }, l3off, L3D_URL);
      };
    }
    function sync3d() {
      if (!l3 || cmp[si]) return;
      var set = C.sets[si], it = find(set.items, cur[si]);
      l3.setCase(it && it.l3d || {});
    }
    function place3d() {                 // after a render: the 3D view goes into the shown card's picture (or is parked)
      if (!l3host) return;
      var fig = !cmp[si] && $('.cls-fig', body);
      if (fig) {
        fig.classList.add('cls-fig3d', l3state === 'on' ? 'h3d-on' : 'h3d-wait');
        fig.insertBefore(el('<span class="h3d-badge" aria-hidden="true">Loading 3D lungs…</span>'), fig.firstChild);
        fig.insertBefore(l3host, $('figcaption', fig));
        if (l3start) { var go = l3start; l3start = null; go(); }
      } else park.appendChild(l3host);
      sync3d();
    }
    function rowsKV(set, it) { return (set.rows || []).map(function (r) { return '<div><dt>' + esc(r.label) + '</dt><dd>' + (it.rows && it.rows[r.key] || '—') + '</dd></div>'; }).join(''); }
    function ladder(set) {
      var L = set.ladder, it = find(set.items, cur[si]), on = (L.map && L.map[it.id]) || [];
      return '<div class="cls-lad"><div class="lad-steps" role="group" aria-label="' + esc(set.label) + '">' + set.items.map(function (x, n) {
        return '<button type="button" class="lad-b" data-id="' + esc(x.id) + '" style="' + sevVars(x.sev) + ';--n:' + n + '" aria-pressed="' + (x.id === it.id) + '"><b>' + esc(x.short) + '</b><small>' + esc(x.sub || '') + '</small></button>';
      }).join('') + '</div><div class="lad-pairs"><span class="eyebrow">' + esc(L.title) + '</span><ul>' + L.pairs.map(function (p) {
        var hit = on.indexOf(p.id) >= 0;
        return '<li class="lad-p' + (hit ? ' on' : '') + '"><b>' + esc(p.label) + '</b><span>' + esc(p.text) + '</span>' + (hit ? '<span class="sr-only"> (matches)</span>' : '') + '</li>';
      }).join('') + '</ul></div></div>' +
        '<div class="card cls-card" style="' + sevVars(it.sev) + '"><h3 class="cls-h">' + esc(it.label) + '</h3>' + (it.text ? '<p class="cls-tx">' + it.text + '</p>' : '') +
        '<dl class="spec-kv">' + rowsKV(set, it) + '</dl></div>' + (L.note ? '<p class="fine">' + L.note + '</p>' : '');
    }
    function render() {
      var set = C.sets[si];
      if (cur[si] == null) cur[si] = set.items[0].id;
      if (multi) pressed($$('.cls-sets .seg-b', host), function (b) { return +b.dataset.i === si; });
      if (set.ladder) { body.innerHTML = ladder(set); wire(); place3d(); return; }
      var canCmp = set.compare !== false && (set.rows || []).length > 0;
      // optional set.cols / set.colsSm: lay many items out as a grid (e.g. 8 → 8 columns on desktop, 4 on phones) instead of one row
      var colsAttr = set.cols ? ' cls-cols" style="--cols:' + (+set.cols) + ';--cols-sm:' + (+(set.colsSm || Math.min(set.cols, 4))) : '';
      var top = '<div class="spec-top"><div class="seg cls-items' + colsAttr + '" role="group" aria-label="' + esc(set.label) + '">' + set.items.map(function (it) {
        return '<button type="button" class="seg-b" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + '" aria-pressed="' + (!cmp[si] && it.id === cur[si]) + '"><b>' + esc(it.short) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' + (canCmp ? '<button type="button" class="chip-b cls-cmp" aria-pressed="' + !!cmp[si] + '">' + icon('grid') + esc(set.compareLabel || 'Compare all') + '</button>' : '') + '</div>';
      if (cmp[si]) {
        // > 3 items: on phones keep a real table that scrolls sideways with a sticky label column (cls-cmpt-many)
        body.innerHTML = top + '<div class="card spec-cmpt cls-cmpt' + (set.items.length > 3 ? ' cls-cmpt-many" style="--n:' + set.items.length + '"><p class="cls-cmpt-hint">Swipe the table sideways →</p>' : '" style="--cn:' + set.items.length + '">') + '<div class="tbl-wrap"><table><thead><tr><th scope="col"><span class="sr-only">Feature</span></th>' + set.items.map(function (it) {
          return '<th scope="col" style="' + sevVars(it.sev) + '"><span class="spec-th">' + esc(it.short) + '</span></th>';
        }).join('') + '</tr></thead><tbody>' +
          (set.items.some(function (it) { return it.vis; }) ? '<tr><th scope="row">Picture</th>' + set.items.map(function (it) { return '<td><div class="cls-mini">' + visHTML(it.vis) + '</div></td>'; }).join('') + '</tr>' : '') +
          set.rows.map(function (r) { return '<tr><th scope="row">' + esc(r.label) + '</th>' + set.items.map(function (it) { return '<td>' + (it.rows[r.key] || '—') + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div></div>';
      } else {
        var it = find(set.items, cur[si]);
        body.innerHTML = top + '<div class="card cls-card" style="' + sevVars(it.sev) + '"><div class="cls-grid' + (it.vis ? '' : ' cls-novis') + '">' + (it.vis ? '<figure class="cls-fig">' + visHTML(it.vis) + (it.vis.note ? '<figcaption>' + esc(it.vis.note) + '</figcaption>' : '') + '</figure>' : '') +
          '<div><h3 class="cls-h">' + esc(it.label) + '</h3>' + (it.text ? '<p class="cls-tx">' + it.text + '</p>' : '') + '<dl class="spec-kv">' + rowsKV(set, it) + '</dl></div></div></div>';
      }
      wire();
      place3d();
    }
    function wire() {
      $$('.cls-items .seg-b, .lad-b', body).forEach(function (b) { b.addEventListener('click', function () { cur[si] = b.dataset.id; cmp[si] = false; render(); }); });
      var cb = $('.cls-cmp', body); if (cb) cb.addEventListener('click', function () { cmp[si] = !cmp[si]; render(); var x = $('.cls-cmp', body); if (x) x.focus({ preventScroll: true }); });
    }
    $$('.cls-sets .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { si = +b.dataset.i; render(); }); });
    render();
    if (C.lungs3d) host.clsTest = { lungs3d: function () { return l3; }, item: function () { return cur[si]; } };
  }

  /* ---------- quadrant: 2 × 2 hemodynamic profiles (warm/cold × dry/wet) + "sort the patient" cases */
  function Quadrant(host, data) {
    var Q = data.quadrant, cur = null, ci = 0, score = 0, n = 0, order = shuffle(Q.cases ? Q.cases.map(function (c, i) { return i; }) : []);
    host.classList.add('quad');
    var POS = { wd: [0, 0], ww: [0, 1], cd: [1, 0], cw: [1, 1] };
    function cell(it, mini) {
      return '<button type="button" class="' + (mini ? 'qg-o' : 'qd-b') + '" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + ';grid-row:' + (POS[it.pos][0] + 1) + ';grid-column:' + (POS[it.pos][1] + 1) + '" aria-pressed="false">' +
        (it.letter ? '<span class="qd-l">' + esc(it.letter) + '</span>' : '') + '<b>' + esc(it.label) + '</b>' + (!mini && it.share ? '<small>' + esc(it.share) + '</small>' : '') + '</button>';
    }
    host.innerHTML = '<div class="qd-wrap card"><div class="qd-axes"><span class="qd-y">' + icon('thermo') + esc(Q.y.label) + ' <small>(' + esc(Q.y.cut) + ')</small></span><span class="qd-x">' + icon('drop') + esc(Q.x.label) + ' <small>(' + esc(Q.x.cut) + ')</small></span></div>' +
      '<div class="qd-frame"><span class="qd-hy qd-hy1">' + esc(Q.y.hi) + '</span><span class="qd-hy qd-hy2">' + esc(Q.y.lo) + '</span><span class="qd-hx qd-hx1">' + esc(Q.x.lo) + '</span><span class="qd-hx qd-hx2">' + esc(Q.x.hi) + '</span>' +
      '<div class="qd-grid" role="group" aria-label="Hemodynamic profiles">' + Q.items.map(function (it) { return cell(it); }).join('') + '</div></div>' +
      '<div class="qd-det" aria-live="polite"><p class="qd-hint">' + icon('hand') + ' Tap a box.</p></div></div>' +
      (Q.clues ? '<div class="qd-clues">' + Q.clues.map(function (c) {
        return '<div class="card qd-clue" style="' + sevVars(c.sev || 'info') + '"><span class="eyebrow">' + icon(c.icon || 'info') + ' ' + esc(c.title) + '</span><ul class="qd-cl">' + c.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>' : '') +
      (Q.cases ? '<div class="card qd-game"><div class="qz-top"><h3 class="eyebrow qg-h" tabindex="-1">' + icon('target') + ' ' + esc(Q.gameTitle || 'Sort the patient') + '</h3><span class="qz-score"></span></div><p class="qg-case"></p>' +
        '<div class="qg-grid" role="group" aria-label="Choose a profile">' + Q.items.map(function (it) { return cell(it, true); }).join('') + '</div><div class="qz-fb" aria-live="polite"></div><div class="qz-nav"></div></div>' : '');
    function show(id) {
      cur = id; var it = find(Q.items, id);
      pressed($$('.qd-b', host), function (b) { return b.dataset.id === id; });
      $('.qd-det', host).innerHTML = '<div class="qd-card" style="' + sevVars(it.sev) + '"><h3 class="qd-h">' + (it.letter ? '<span class="qd-l">' + esc(it.letter) + '</span>' : '') + esc(it.label) + (it.share ? ' <small>' + esc(it.share) + '</small>' : '') + '</h3>' +
        '<div class="qd-hemo">' + it.hemo.map(function (h) { return '<span class="qd-hv"><small>' + esc(h.k) + '</small><b>' + esc(h.v) + '</b>' + (h.dir ? '<span class="qd-dir qd-' + esc(h.dir) + '" aria-hidden="true">' + ({ up: '▲', down: '▼', nl: '↔' }[h.dir] || '') + '</span>' : '') + '</span>'; }).join('') + '</div>' +
        '<div class="qd-cols"><div><p class="qd-lab">' + icon('eye') + ' Looks like</p><ul>' + it.signs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>' +
        '<div><p class="qd-lab qd-tx">' + icon('syringe') + ' Treat</p><ul>' + it.tx.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
        (it.avoid ? '<p class="qd-lab qd-av">' + icon('block') + ' Avoid</p><ul>' + it.avoid.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' : '') + '</div></div>' +
        (it.note ? '<p class="qd-note">' + it.note + '</p>' : '') + '</div>';
    }
    $$('.qd-b', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    if (Q.start) show(Q.start);
    if (!Q.cases) return;
    var game = $('.qd-game', host);
    function next(focus) {
      if (!order.length) order = shuffle(Q.cases.map(function (c, i) { return i; }));
      ci = order.pop(); var c = Q.cases[ci];
      $('.qg-case', game).innerHTML = c.text;
      $('.qz-score', game).innerHTML = '<span class="sr-only">Score </span>' + score + ' / ' + n;
      $('.qz-fb', game).innerHTML = ''; $('.qz-nav', game).innerHTML = '';
      $$('.qg-o', game).forEach(function (b) { b.disabled = false; b.classList.remove('right', 'wrong'); b.setAttribute('aria-pressed', 'false'); });
      if (focus) $('.qg-h', game).focus({ preventScroll: true });
    }
    $$('.qg-o', game).forEach(function (b) {
      b.addEventListener('click', function () {
        var c = Q.cases[ci], ok = b.dataset.id === c.answer, it = find(Q.items, c.answer);
        n++; if (ok) score++;
        $$('.qg-o', game).forEach(function (x) { x.disabled = true; if (x.dataset.id === c.answer) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        b.setAttribute('aria-pressed', 'true');
        $('.qz-score', game).innerHTML = '<span class="sr-only">Score </span>' + score + ' / ' + n;
        $('.qz-fb', game).innerHTML = '<p class="fb ' + (ok ? 'fb-ok' : 'fb-no') + '">' + icon(ok ? 'check' : 'x') + '<span><b>' + (ok ? 'Correct: ' : 'Not quite: ') + esc(it.label) + '.</b> ' + c.why + '</span></p>';
        $('.qz-nav', game).innerHTML = '<button type="button" class="btn qg-next">Next patient' + icon('right') + '</button>';
        var nb = $('.qg-next', game); nb.addEventListener('click', function () { next(true); }); nb.focus({ preventScroll: true });
      });
    });
    next(false);
  }

  /* ---------- starling: SV/CI vs preload (PAWP) with the Forrester cut-offs; therapy buttons move the dot */
  function Starling(host, data) {
    var F = data.starling, fam = F.family, X = F.x, Y = F.y, st = null, trail = [];
    var W = 340, H = 240, L = 48, R = 330, T = 12, B = 196;
    function fx(x) { return L + (R - L) * x / X.max; }
    function fy(y) { return B - (B - T) * y / Y.max; }
    function yAt(p, x) { var m = typeof p === 'number' ? lerp(fam.max[Math.floor(p)], fam.max[Math.min(fam.max.length - 1, Math.ceil(p))], p - Math.floor(p)) : p; return m * (1 - Math.exp(-x / fam.k)); }
    function path(m) { var d = ''; for (var x = 0; x <= X.max; x += 0.5) d += (x ? 'L' : 'M') + fx(x).toFixed(1) + ' ' + fy(yAt(m, x)).toFixed(1); return d; }
    function qname(x, y) { return (y >= Y.cut ? F.labels.warm : F.labels.cold) + ' & ' + (x > X.cut ? F.labels.wet : F.labels.dry); }
    function ticks() {
      var o = '', sx = X.tick || 10, sy = Y.tick || 1, v;
      for (v = 0; v <= X.max; v += sx) o += '<path class="stl-tk" d="M' + fx(v).toFixed(1) + ' ' + B + 'v4"/><text class="stl-tl" x="' + fx(v).toFixed(1) + '" y="' + (B + 14) + '" text-anchor="middle">' + v + '</text>';
      for (v = 0; v <= Y.max + 1e-9; v += sy) o += '<path class="stl-tk" d="M' + L + ' ' + fy(v).toFixed(1) + 'h-4"/><text class="stl-tl" x="' + (L - 6) + '" y="' + (fy(v) + 3.5).toFixed(1) + '" text-anchor="end">' + (Math.round(v * 10) / 10) + '</text>';
      return o;
    }
    host.classList.add('stl', 'card');
    var nm = F.normal != null ? fam.max[F.normal] : null;
    host.innerHTML = '<div class="stl-grid"><figure class="stl-fig"><svg class="stl-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Frank-Starling curve: cardiac index against preload (PAWP)">' +
      '<rect x="' + fx(X.cut) + '" y="' + T + '" width="' + (R - fx(X.cut)) + '" height="' + (B - T) + '" class="stl-wet"/>' +
      '<rect x="' + L + '" y="' + fy(Y.cut) + '" width="' + (R - L) + '" height="' + (B - fy(Y.cut)) + '" class="stl-cold"/>' +
      '<path class="stl-ax" d="M' + L + ' ' + T + 'V' + B + 'H' + R + '"/>' + ticks() +
      '<path class="stl-cut" d="M' + fx(X.cut) + ' ' + T + 'V' + B + 'M' + L + ' ' + fy(Y.cut) + 'H' + R + '"/>' +
      '<text class="stl-ct" x="' + (fx(X.cut) + 3) + '" y="' + (B - 4) + '">' + esc(X.cutLabel || X.cut) + '</text><text class="stl-ct" x="' + (R - 2) + '" y="' + (fy(Y.cut) + 12) + '" text-anchor="end">' + esc(Y.cutLabel || Y.cut) + '</text>' +
      '<text class="stl-q" x="' + (L + 6) + '" y="' + (T + 14) + '">' + esc(F.labels.warm + ' & ' + F.labels.dry) + '</text><text class="stl-q" x="' + (R - 4) + '" y="' + (T + 14) + '" text-anchor="end">' + esc(F.labels.warm + ' & ' + F.labels.wet) + '</text>' +
      '<text class="stl-q" x="' + (fx(X.cut) - 5) + '" y="' + (B - 6) + '" text-anchor="end">' + esc(F.labels.cold + ' & ' + F.labels.dry) + '</text><text class="stl-q" x="' + (R - 4) + '" y="' + (B - 18) + '" text-anchor="end">' + esc(F.labels.cold + ' & ' + F.labels.wet) + '</text>' +
      (nm ? '<path class="stl-norm" d="' + path(nm) + '"/><text class="stl-nl" x="' + (R - 4) + '" y="' + (fy(yAt(nm, X.max)) + 15) + '" text-anchor="end">' + esc(F.normalLabel || 'Normal heart') + '</text>' : '') +
      '<path class="stl-cur" d=""/><path class="stl-trail" d=""/><circle class="stl-dot" r="8"/>' +
      '<text class="stl-axl" x="' + ((L + R) / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(X.label) + ' →</text>' +
      '<text class="stl-axl" transform="translate(13 ' + ((T + B) / 2) + ') rotate(-90)" text-anchor="middle">' + esc(Y.label) + ' →</text></svg></figure>' +
      '<div class="stl-side"><div class="seg seg-sm stl-starts" role="group" aria-label="Starting patient">' + F.starts.map(function (s) { return '<button type="button" class="seg-b" data-s="' + esc(s.id) + '"><b>' + esc(s.label) + '</b></button>'; }).join('') + '</div>' +
      '<div class="stl-read" aria-live="polite"></div><div class="stl-acts">' + F.actions.map(function (a) {
        return '<button type="button" class="chip-b stl-a" data-a="' + esc(a.id) + '">' + icon(a.icon || 'syringe') + esc(a.label) + '</button>';
      }).join('') + '</div><p class="stl-x" aria-live="polite"></p></div></div>';
    var svg = $('svg', host);
    function paint(anim) {
      var y = yAt(st.p, st.x);
      $('.stl-cur', svg).setAttribute('d', path(st.p));
      var dot = $('.stl-dot', svg);
      dot.style.transition = anim && !reduced() ? '' : 'none';
      dot.setAttribute('cx', fx(st.x).toFixed(1)); dot.setAttribute('cy', fy(y).toFixed(1));
      dot.setAttribute('class', 'stl-dot ' + (y < Y.cut ? 'cold' : 'warm') + (st.x > X.cut ? ' wet' : ''));
      $('.stl-trail', svg).setAttribute('d', trail.length > 1 ? trail.map(function (t, i) { return (i ? 'L' : 'M') + fx(t[0]).toFixed(1) + ' ' + fy(t[1]).toFixed(1); }).join('') : '');
      $('.stl-read', host).innerHTML = '<span class="stl-v"><small>' + esc(X.short) + '</small><b>' + Math.round(st.x) + '</b> ' + esc(X.unit) + '</span><span class="stl-v"><small>' + esc(Y.short) + '</small><b>' + y.toFixed(1) + '</b> ' + esc(Y.unit) + '</span>' +
        '<span class="stl-qn ' + (y < Y.cut ? 'cold' : 'warm') + (st.x > X.cut ? ' wet' : '') + '">' + esc(qname(st.x, y)) + '</span>';
    }
    function start(id) {
      var s = find(F.starts, id); st = { p: s.p, x: s.x }; trail = [[st.x, yAt(st.p, st.x)]];
      pressed($$('.stl-starts .seg-b', host), function (b) { return b.dataset.s === id; });
      $('.stl-x', host).innerHTML = s.text || '';
      paint(false);
    }
    $$('.stl-starts .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { start(b.dataset.s); }); });
    $$('.stl-a', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var a = find(F.actions, b.dataset.a), y0 = yAt(st.p, st.x), x0 = st.x;
        if (a.reset) { start(F.starts[0].id); return; }
        st.p = clamp(st.p + (a.dp || 0), 0, fam.max.length - 1);
        st.x = clamp(a.x != null ? a.x : st.x + (a.dx || 0), X.min || 3, X.max - 1);
        var y1 = yAt(st.p, st.x);
        trail.push([st.x, y1]); if (trail.length > 6) trail.shift();
        paint(true);
        $('.stl-x', host).innerHTML = '<b>' + esc(a.label) + ':</b> ' + a.text + ' <span class="stl-d">' + esc(X.short) + ' ' + Math.round(x0) + '→' + Math.round(st.x) + ', ' + esc(Y.short) + ' ' + y0.toFixed(1) + '→' + y1.toFixed(1) + '.</span>';
      });
    });
    start(F.starts[0].id);
  }

  /* ---------- cycle: a vicious circle of nodes; drug "breakers" mark where they cut it */
  function Cycle(host, data) {
    var C = data.cycle, N = C.nodes.length, cx = 180, cy = 176, r = 128, sel = null;
    function ctrText() {
      var t = String(C.center.title).split('|'), sb = String(C.center.sub || '').split('|').filter(Boolean), o = '', y = cy - ((t.length - 1) * 15 + sb.length * 13) / 2 + 4;
      t.forEach(function (x) { o += '<text x="' + cx + '" y="' + y + '" text-anchor="middle" class="cy-ct">' + esc(x) + '</text>'; y += 15; });
      sb.forEach(function (x) { o += '<text x="' + cx + '" y="' + y + '" text-anchor="middle" class="cy-cs">' + esc(x) + '</text>'; y += 13; });
      return o;
    }
    host.classList.add('cyc', 'card');
    function pos(i) { var a = -Math.PI / 2 + i * 2 * Math.PI / N; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    var arcs = '', mid = uid('cy');
    for (var i = 0; i < N; i++) {
      var a0 = -Math.PI / 2 + (i + 0.27) * 2 * Math.PI / N, a1 = -Math.PI / 2 + (i + 0.73) * 2 * Math.PI / N;
      arcs += '<path class="cy-arc" data-i="' + i + '" d="M' + (cx + r * Math.cos(a0)).toFixed(1) + ' ' + (cy + r * Math.sin(a0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ' ' + (cy + r * Math.sin(a1)).toFixed(1) + '" marker-end="url(#' + mid + 'ah)"/>';
    }
    host.innerHTML = (C.intro ? '<p class="cyc-i">' + C.intro + '</p>' : '') + '<div class="cyc-grid"><svg class="cyc-svg" viewBox="0 0 360 356" role="img" aria-label="' + esc(C.label || 'Vicious cycle') + ': ' + C.nodes.map(function (n) { return n.label; }).join(', then ') + ', and back to the start.">' +
      '<defs><marker id="' + mid + 'ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#c92a2a"/></marker></defs>' +
      arcs +
      (C.center ? '<g class="cy-ctr" data-id="center"><circle cx="' + cx + '" cy="' + cy + '" r="60"/>' + ctrText() + '<g class="cy-x"><circle cx="' + (cx + 40) + '" cy="' + (cy - 40) + '" r="12"/><path d="M' + (cx + 35) + ' ' + (cy - 45) + 'l10 10M' + (cx + 45) + ' ' + (cy - 45) + 'l-10 10"/></g></g>' : '') +
      C.nodes.map(function (n, j) {
        var p = pos(j);
        return '<g class="cy-n" data-id="' + esc(n.id) + '" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')"><rect x="-66" y="-24" width="132" height="48" rx="14"/>' +
          '<text y="' + (n.sub ? -4 : 5) + '" text-anchor="middle" class="cy-nt">' + esc(n.label) + '</text>' + (n.sub ? '<text y="12" text-anchor="middle" class="cy-ns">' + esc(n.sub) + '</text>' : '') +
          '<g class="cy-x"><circle cx="58" cy="-22" r="12"/><path d="M53 -27l10 10M63 -27l-10 10"/></g></g>';
      }).join('') + '</svg>' +
      '<div class="cyc-side"><span class="eyebrow">' + icon('block') + ' ' + esc(C.breakLabel || 'Break the cycle: tap a drug') + '</span><div class="cyc-chips">' +
      (C.pillarsLabel ? '<button type="button" class="chip-b cyc-all" aria-pressed="false">' + icon('star') + esc(C.pillarsLabel) + '</button>' : '') +
      C.breakers.map(function (b) { return '<button type="button" class="chip-b cyc-b' + (b.group === 'pillar' ? ' cyc-p' : '') + '" data-id="' + esc(b.id) + '" aria-pressed="false">' + esc(b.label) + '</button>'; }).join('') +
      '</div><div class="cyc-tx" aria-live="polite"><p class="fine">' + esc(C.hint || 'Each drug shows where it cuts the loop.') + '</p></div></div></div>';
    var svg = $('svg', host);
    function mark(ids) {
      $$('.cy-n, .cy-ctr', svg).forEach(function (g) { g.classList.toggle('cut', ids.indexOf(g.getAttribute('data-id')) >= 0); });
      svg.classList.toggle('cy-sel', ids.length > 0);
    }
    function pick(id) {
      sel = sel === id ? null : id;
      pressed($$('.cyc-b', host), function (b) { return b.dataset.id === sel; });
      var ab = $('.cyc-all', host); if (ab) ab.setAttribute('aria-pressed', sel === '*' ? 'true' : 'false');
      var tx = $('.cyc-tx', host);
      if (!sel) { mark([]); tx.innerHTML = '<p class="fine">' + esc(C.hint || 'Each drug shows where it cuts the loop.') + '</p>'; return; }
      if (sel === '*') {
        var ps = C.breakers.filter(function (b) { return b.group === 'pillar'; }), at = [];
        ps.forEach(function (b) { at = at.concat(b.at); });
        mark(at);
        tx.innerHTML = '<p class="cyc-h">' + esc(C.pillarsLabel) + '</p><ul class="cyc-l">' + ps.map(function (b) { return '<li><b>' + esc(b.label) + ':</b> ' + b.short + '</li>'; }).join('') + '</ul>' + (C.pillarsText ? '<p class="cyc-p2">' + C.pillarsText + '</p>' : '');
        return;
      }
      var b = find(C.breakers, sel);
      mark(b.at);
      tx.innerHTML = '<p class="cyc-h">' + esc(b.label) + (b.tag ? ' <em class="cyc-tag' + (b.group === 'pillar' ? ' cyc-tagp' : '') + '">' + esc(b.tag) + '</em>' : '') + '</p><p>' + b.text + '</p>' +
        '<p class="cyc-at">' + icon('block') + ' Cuts: ' + b.at.map(function (id) { var n = find(C.nodes, id); return esc(n ? n.label : (C.center && id === 'center' ? C.center.title.replace(/\|/g, ' ') : id)); }).join(' · ') + '</p>';
    }
    $$('.cyc-b', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    var all = $('.cyc-all', host); if (all) all.addEventListener('click', function () { pick('*'); });
  }

  /* ---------- pillars: tap to build the roof (e.g. 4 pillars of GDMT) */
  function Pillars(host, data) {
    var P = data.pillars, built = {}, cur = null;
    host.classList.add('pil', 'card');
    host.innerHTML = '<div class="pil-fig"><div class="pil-roof"><b>' + esc(P.roof.title) + '</b><small>' + esc(P.roof.sub || '') + '</small></div><div class="pil-cols" role="group" aria-label="' + esc(P.roof.title) + '"' + (P.items.length !== 4 ? ' style="--pn:' + P.items.length + '"' : '') + '>' + P.items.map(function (it) {
      return '<button type="button" class="pil-c" data-id="' + esc(it.id) + '" style="--pc:' + esc(it.color || '#1565c0') + '" aria-pressed="false">' + icon(it.icon || 'pill') + '<b>' + esc(it.label) + '</b><small>' + esc(it.drugs) + '</small></button>';
    }).join('') + '</div><div class="pil-base">' + esc(P.base) + '</div></div><p class="pil-count" aria-live="polite"></p><div class="pil-det" aria-live="polite"></div>';
    function paint() {
      var k = Object.keys(built).length, all = k === P.items.length;
      host.classList.toggle('pil-done', all);
      $('.pil-count', host).innerHTML = all ? icon('check') + ' <b>' + esc(P.doneText || 'All pillars in place.') + '</b>' : esc((P.countText || '{n} of {N} pillars built: tap each one.').replace('{n}', k).replace('{N}', P.items.length));
      $$('.pil-c', host).forEach(function (b) { b.classList.toggle('built', !!built[b.dataset.id]); b.setAttribute('aria-pressed', b.dataset.id === cur ? 'true' : 'false'); });
      if (!cur) { $('.pil-det', host).innerHTML = ''; return; }
      var it = find(P.items, cur);
      $('.pil-det', host).innerHTML = '<div class="pil-card" style="--pc:' + esc(it.color || '#1565c0') + '"><h3>' + icon(it.icon || 'pill') + esc(it.label) + ' <small>' + esc(it.drugs) + '</small></h3><p>' + it.text + '</p>' +
        (it.start ? '<p class="pil-st"><b>Start:</b> ' + it.start + '</p>' : '') + (it.watch ? '<p class="pil-wl">' + icon('eye') + ' Watch</p><ul>' + it.watch.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    }
    $$('.pil-c', host).forEach(function (b) { b.addEventListener('click', function () { built[b.dataset.id] = true; cur = b.dataset.id; paint(); }); });
    paint();
  }

  /* ---------- zones: self-care traffic-light zones + daily-weight checker */
  function Zones(host, data) {
    var Z = data.zones, Wt = Z.weight, vals = null, sel = 6;
    host.classList.add('zon');
    host.innerHTML = (Z.teach ? '<ul class="zon-teach">' + Z.teach.map(function (t) { return '<li class="card">' + icon(t.icon || 'info') + '<span>' + t.text + '</span></li>'; }).join('') + '</ul>' : '') +
      (Wt ? '<div class="card zon-wt"><span class="eyebrow">' + icon('scale') + ' ' + esc(Wt.title || 'Daily weight check') + '</span>' +
        '<div class="zon-pre" role="group" aria-label="Example weeks">' + Wt.presets.map(function (p, i) { return '<button type="button" class="chip-b chip-sm" data-p="' + i + '" aria-pressed="false">' + esc(p.label) + '</button>'; }).join('') + '</div>' +
        '<div class="zon-bars" role="group" aria-label="Weights this week (tap a day to edit)"></div>' +
        '<div class="zon-ed"><button type="button" class="btn btn-ghost btn-sm zon-m" aria-label="Lower the selected day by ' + Wt.step + ' ' + esc(Wt.unit) + '">−</button><span class="zon-sel" aria-live="polite"></span><button type="button" class="btn btn-ghost btn-sm zon-p" aria-label="Raise the selected day by ' + Wt.step + ' ' + esc(Wt.unit) + '">+</button></div>' +
        '<p class="zon-out" aria-live="polite"></p><p class="fine">' + esc(Wt.rule) + '</p></div>' : '') +
      '<div class="zon-g">' + Z.items.map(function (z) {
        return '<div class="card zon-z" style="' + sevVars(z.sev) + '"><h3>' + icon(z.icon || 'info') + esc(z.label) + '</h3><p class="zon-l">' + esc(Z.signsLabel || 'If') + '</p><ul>' + z.signs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
          '<p class="zon-l zon-do">' + esc(Z.doLabel || 'Then') + '</p><p class="zon-dx">' + z.do + '</p></div>';
      }).join('') + '</div>';
    if (!Wt) return;
    function verdict() {
      var day = -1, wk = -1;
      for (var i = 1; i < vals.length; i++) {
        if (day < 0 && vals[i] - vals[i - 1] >= Wt.day - 1e-9) day = i;
        var lo = Math.min.apply(null, vals.slice(0, i + 1));
        if (wk < 0 && vals[i] - lo >= Wt.week - 1e-9) wk = i;
      }
      return { day: day, wk: wk };
    }
    function fmt(x) { return (Math.round(x * 10) / 10).toFixed(1); }
    function paint() {
      var lo = Math.min.apply(null, vals) - 2, hi = Math.max.apply(null, vals) + 1, v = verdict();
      $('.zon-bars', host).innerHTML = vals.map(function (x, i) {
        var flag = i === v.day || i === v.wk, h = 18 + 70 * (x - lo) / Math.max(1, hi - lo), dd = i ? x - vals[i - 1] : 0;
        return '<button type="button" class="zon-b' + (flag ? ' flag' : '') + '" data-i="' + i + '" aria-pressed="' + (i === sel) + '" aria-label="' + esc(Wt.days[i]) + ': ' + fmt(x) + ' ' + esc(Wt.unit) + (flag ? ', call' : '') + '">' +
          '<span class="zon-d">' + (i ? (dd > 0 ? '+' : dd < 0 ? '−' : '±') + fmt(Math.abs(dd)) : '') + '</span><i style="height:' + h.toFixed(0) + 'px"></i><b>' + fmt(x) + '</b><small>' + esc(Wt.days[i]) + '</small></button>';
      }).join('');
      $$('.zon-b', host).forEach(function (b) { b.addEventListener('click', function () { sel = +b.dataset.i; paint(); }); });
      $('.zon-sel', host).textContent = Wt.days[sel] + ': ' + fmt(vals[sel]) + ' ' + Wt.unit;
      var out = $('.zon-out', host), T = Wt.texts;
      if (v.day >= 0 || v.wk >= 0) {
        var i0 = v.day >= 0 && (v.wk < 0 || v.day <= v.wk) ? v.day : v.wk;
        out.className = 'zon-out bad';
        out.innerHTML = icon('phone') + '<span><b>' + esc(Wt.days[i0]) + ': ' + esc(T.call) + '</b> ' + esc(i0 === v.day ? T.day : T.week) + '</span>';
      } else { out.className = 'zon-out ok'; out.innerHTML = icon('check') + '<span>' + esc(T.ok) + '</span>'; }
    }
    function preset(i) { vals = Wt.presets[i].vals.slice(); pressed($$('.zon-pre .chip-b', host), function (b) { return +b.dataset.p === i; }); paint(); }
    $$('.zon-pre .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { preset(+b.dataset.p); }); });
    $('.zon-m', host).addEventListener('click', function () { vals[sel] = Math.round((vals[sel] - Wt.step) * 10) / 10; pressed($$('.zon-pre .chip-b', host), function () { return false; }); paint(); });
    $('.zon-p', host).addEventListener('click', function () { vals[sel] = Math.round((vals[sel] + Wt.step) * 10) / 10; pressed($$('.zon-pre .chip-b', host), function () { return false; }); paint(); });
    preset(0);
  }


  /* ============================================================ aortic disease add-ons (generic; data formats in the header)
   * aorta (interactive aorta map: aneurysm / dissection / rupture) and armbp (two-arm BP + pulse check). */
  var AO_SEG = {   // aorta centre-line pieces (viewBox 320x520, anterior view: patient's right = viewer's left)
    root: 'M120 178 L120 150', asc: 'M120 150 L120 92', arch: 'M120 92 C120 38 200 38 200 92',
    desc: 'M200 92 L200 286', supra: 'M200 286 L200 338', infra: 'M200 338 L200 436', iliac: 'M200 436 L166 508 M200 436 L234 508'
  };
  var AO_NAME = { root: 'Aortic root', asc: 'Ascending aorta', arch: 'Aortic arch', desc: 'Descending thoracic aorta', supra: 'Abdominal aorta (renal level)', infra: 'Infrarenal abdominal aorta', iliac: 'Iliac arteries' };
  var AO_BULGE = { root: [120, 164, 22, 16], asc: [120, 118, 25, 30], arch: [160, 50, 40, 20], desc: [200, 196, 25, 46], supra: [200, 312, 24, 26], infra: [200, 390, 32, 44], iliac: [182, 470, 16, 20] };
  var AO_TEAR = { asc: [120, 128], arch: [160, 48], desc: [204, 112], infra: [200, 360] };
  var AO_BLEED = {
    abd: '<path d="M222 352 C262 344 286 376 280 414 C276 446 246 462 226 446 C212 434 214 404 216 384Z"/><text x="290" y="470" text-anchor="end" class="ao-bt">retroperitoneal bleed</text>',
    peri: '<path d="M66 210 C58 160 98 142 122 162 C146 140 190 158 182 210 C176 248 142 278 120 290 C98 278 72 250 66 210Z" class="ao-peri"/><text x="8" y="306" class="ao-bt">pericardium: tamponade</text>',
    chest: '<path d="M232 150 C270 140 296 170 294 214 C292 252 268 270 240 262 C224 240 222 190 232 150Z"/><text x="306" y="286" text-anchor="end" class="ao-bt">L hemothorax</text>'
  };
  function aortaSVG() {
    var segs = Object.keys(AO_SEG);
    return '<svg class="ao-svg" viewBox="0 0 320 520" role="group" aria-label="Aorta, front view. Tap a segment.">' +
      '<path class="ao-dia" d="M92 288 Q200 266 308 288"/><text x="306" y="280" text-anchor="end" class="ao-t ao-tm">diaphragm</text>' +
      '<g class="ao-bleeds">' + Object.keys(AO_BLEED).map(function (k) { return '<g class="ao-bleed" data-b="' + k + '">' + AO_BLEED[k] + '</g>'; }).join('') + '</g>' +
      '<path class="ao-heart" d="M80 206 C68 164 102 152 122 174 C140 154 178 162 170 206 C164 238 136 262 120 276 C104 262 86 240 80 206Z"/><text x="122" y="228" text-anchor="middle" class="ao-t ao-tw">heart</text>' +
      '<g class="ao-br"><path d="M134 60 L112 14"/><path d="M158 48 L157 8"/><path d="M184 54 Q206 28 252 30"/><path d="M200 302 L226 296"/><path d="M200 320 L228 322"/><path d="M200 338 L162 344"/><path d="M200 338 L238 344"/></g>' +
      '<ellipse class="ao-kid" cx="148" cy="348" rx="12" ry="20"/><ellipse class="ao-kid" cx="252" cy="348" rx="12" ry="20"/>' +
      '<g class="ao-t ao-tm"><text x="108" y="12" text-anchor="end">brachiocephalic</text><text x="166" y="10">L carotid</text><text x="256" y="24" text-anchor="end">L subclavian</text>' +
      '<text x="232" y="300">celiac · SMA</text><text x="270" y="382" text-anchor="middle">renal</text></g>' +
      '<g class="ao-bulges">' + Object.keys(AO_BULGE).map(function (k) { var b = AO_BULGE[k]; return '<ellipse class="ao-bulge" data-seg="' + k + '" cx="' + b[0] + '" cy="' + b[1] + '" rx="' + b[2] + '" ry="' + b[3] + '"/>'; }).join('') + '</g>' +
      segs.map(function (k) {
        return '<g class="ao-seg" data-seg="' + k + '" tabindex="0" role="button" aria-label="' + esc(AO_NAME[k]) + '"><path class="ao-hit" d="' + AO_SEG[k] + '"/><path class="ao-wall" d="' + AO_SEG[k] + '"/><path class="ao-lum" d="' + AO_SEG[k] + '"/><path class="ao-flap" d="' + AO_SEG[k] + '"/></g>';
      }).join('') +
      '<g class="ao-tears">' + Object.keys(AO_TEAR).map(function (k) { var t = AO_TEAR[k]; return '<g class="ao-tear" data-seg="' + k + '"><circle cx="' + t[0] + '" cy="' + t[1] + '" r="9"/><path d="M' + (t[0] - 4) + ' ' + (t[1] - 4) + 'l8 8M' + (t[0] + 4) + ' ' + (t[1] - 4) + 'l-8 8"/></g>'; }).join('') + '</g>' +
      '<g class="ao-t ao-seglbl"><text x="86" y="112" text-anchor="end">Ascending</text><text x="160" y="80" text-anchor="middle" class="ao-arch-l">Arch</text>' +
      '<text x="226" y="160">Descending</text><text x="226" y="174">thoracic</text><text x="174" y="400" text-anchor="end">Infrarenal</text><text x="174" y="414" text-anchor="end">abdominal</text><text x="200" y="518" text-anchor="middle">iliacs</text></g>' +
      '</svg>';
  }
  function Aorta(host, data) {
    var A = data.aorta, mi = 0, cur = {};
    host.classList.add('ao');
    host.innerHTML = '<div class="seg seg-sm ao-modes" role="group" aria-label="Show">' + A.modes.map(function (m, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(m.sev || 'critical') + '">' + (m.icon ? icon(m.icon) : '') + '<b>' + esc(m.label) + '</b>' + (m.sub ? '<small>' + esc(m.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div><div class="ao-items"></div><div class="ao-grid"><figure class="card ao-fig">' + aortaSVG() + '<figcaption class="fine ao-cap"></figcaption></figure><div class="card ao-card" aria-live="polite"></div></div>' +
      (A.note ? '<p class="fine">' + A.note + '</p>' : '');
    var svg = $('.ao-svg', host);
    function item(m, id) { return find(m.items, id) || m.items[0]; }
    // optional 3D aorta in place of the flat drawing (data flag aorta3d:true). The drawing stays visible (with a small
    // "Loading 3D aorta" badge) until the 3D view is ready, and comes back if WebGL / the model fails.
    var a3 = null, fig = $('.ao-fig', host);
    if (A.aorta3d && A3D_URL && h3dOk()) {
      var a3host = el('<div class="ao-3d"></div>');
      host.classList.add('ao-has3d'); fig.classList.add('h3d-wait');
      fig.insertBefore(a3host, $('.ao-cap', host));
      fig.insertBefore(el('<span class="h3d-badge" aria-hidden="true">Loading 3D aorta…</span>'), fig.firstChild);
      var a3off = function () {
        fig.classList.remove('h3d-on', 'h3d-wait'); host.classList.remove('ao-has3d');
        if (a3) { a3.destroy(); a3 = null; } if (a3host.parentNode) a3host.parentNode.removeChild(a3host);
      };
      h3dLater(a3host, function (M) {
        a3 = M.mount(a3host, { names: AO_NAME, reduced: reduced, onPick: hit, onError: a3off,
          label: 'Rotatable 3D aorta: the involved segments are highlighted; an aneurysm bulges, a dissection shows a purple false lumen from the entry tear, a rupture shows blood outside the aorta. Tap a segment to pick the matching type.',
          onReady: function () { fig.classList.remove('h3d-wait'); fig.classList.add('h3d-on'); } });
        sync3d();
      }, a3off, A3D_URL);
    }
    function sync3d() {
      if (!a3) return;
      var it = item(A.modes[mi], cur[mi]);
      a3.setCase({ segs: it.segs || [], bulge: it.bulge || [], look: it.look || null, tear: it.tear || null, bleed: it.bleed || null });
    }
    function render() {
      var m = A.modes[mi], it = item(m, cur[mi]);
      cur[mi] = it.id;
      pressed($$('.ao-modes .seg-b', host), function (b) { return +b.dataset.i === mi; });
      var groups = m.groups || [{ label: '', items: m.items.map(function (x) { return x.id; }) }];
      $('.ao-items', host).innerHTML = groups.map(function (g) {
        return '<div class="ao-ig">' + (g.label ? '<span class="eyebrow">' + esc(g.label) + '</span>' : '') + '<div class="ao-ib" role="group" aria-label="' + esc(g.label || m.label) + '">' + g.items.map(function (id) {
          var x = find(m.items, id);
          return '<button type="button" class="chip-b ao-i" data-id="' + esc(x.id) + '" style="' + sevVars(x.sev) + '" aria-pressed="' + (x.id === it.id) + '"><b>' + esc(x.short) + '</b>' + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</button>';
        }).join('') + '</div></div>';
      }).join('');
      $$('.ao-i', host).forEach(function (b) { b.addEventListener('click', function () { cur[mi] = b.dataset.id; render(); }); });
      $('.ao-card', host).setAttribute('style', sevVars(it.sev));
      $('.ao-card', host).innerHTML = '<h3 class="ao-h">' + esc(it.label) + '</h3>' + (it.text ? '<p class="ao-tx">' + it.text + '</p>' : '') +
        '<dl class="spec-kv">' + (A.rows || []).filter(function (r) { return it.rows && it.rows[r.key]; }).map(function (r) {
          return '<div' + (r.key === (A.key || 'mgmt') ? ' class="ao-key"' : '') + '><dt>' + esc(r.label) + '</dt><dd>' + it.rows[r.key] + '</dd></div>';
        }).join('') + '</dl>';
      // picture
      var on = it.segs || [];
      $$('.ao-seg', svg).forEach(function (g) {
        var k = g.getAttribute('data-seg'), inv = on.indexOf(k) >= 0;
        g.classList.toggle('on', inv); g.classList.toggle('dis', inv && it.look === 'flap');
        g.setAttribute('aria-pressed', inv ? 'true' : 'false');
      });
      $$('.ao-bulge', svg).forEach(function (e) { e.classList.toggle('on', (it.bulge || []).indexOf(e.getAttribute('data-seg')) >= 0); });
      $$('.ao-tear', svg).forEach(function (e) { e.classList.toggle('on', it.tear === e.getAttribute('data-seg')); });
      $$('.ao-bleed', svg).forEach(function (e) { e.classList.toggle('on', it.bleed === e.getAttribute('data-b')); });
      $('.ao-cap', host).textContent = m.hint || 'Tap a segment of the aorta.';
      sync3d();
    }
    function hit(k) {
      var m = A.modes[mi], best = null;
      m.items.forEach(function (x) { if (!best && (x.hit || []).indexOf(k) >= 0) best = x; });
      if (best) { cur[mi] = best.id; render(); }
      else $('.ao-cap', host).textContent = AO_NAME[k] + ': not involved in any ' + m.label.toLowerCase() + ' type shown here.';
    }
    $$('.ao-seg', svg).forEach(function (g) {
      g.addEventListener('click', function () { hit(g.getAttribute('data-seg')); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(g.getAttribute('data-seg')); } });
      g.addEventListener('focus', function () { if (a3) a3.flash(g.getAttribute('data-seg')); });   // 3D on: the (visually hidden) segment buttons still work from the keyboard
    });
    $$('.ao-modes .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { mi = +b.dataset.i; render(); }); });
    render();
    host.aoTest = { aorta3d: function () { return a3; }, item: function () { return cur[mi]; }, mode: function () { return A.modes[mi].id; } };
  }

  /* ---------- armbp: two-arm blood pressure + pulse check */
  function ArmBP(host, data) {
    var A = data.armbp, cut = A.cut || 20, pi = 0;
    host.classList.add('abp', 'card');
    host.innerHTML = '<div class="abp-top"><span class="eyebrow">' + icon('steth') + esc(A.title || 'Check both arms') + '</span><div class="seg seg-sm" role="group" aria-label="Patient">' + A.presets.map(function (p, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(p.sev || 'info') + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div></div><div class="abp-grid"><svg class="abp-svg" viewBox="0 0 300 250" role="img" aria-label="Patient with a blood pressure cuff on each arm and pulse points">' +
      '<path class="abp-leg" d="M118 170 L112 246M182 170 L188 246"/><path class="abp-arm" d="M100 74 L62 140 L52 206"/><path class="abp-arm" d="M200 74 L238 140 L248 206"/>' +
      '<circle cx="150" cy="36" r="24" class="abp-skin"/><path class="abp-skin" d="M100 70 C120 62 180 62 200 70 L210 170 C190 178 110 178 90 170Z"/>' +
      '<rect class="abp-cuff" x="62" y="92" width="34" height="22" rx="5" transform="rotate(-58 79 103)"/><rect class="abp-cuff" x="204" y="92" width="34" height="22" rx="5" transform="rotate(58 221 103)"/>' +
      '<g class="abp-p" data-p="rr"><circle cx="54" cy="200" r="9"/></g><g class="abp-p" data-p="lr"><circle cx="246" cy="200" r="9"/></g>' +
      '<g class="abp-p" data-p="rf"><circle cx="124" cy="182" r="9"/></g><g class="abp-p" data-p="lf"><circle cx="176" cy="182" r="9"/></g>' +
      '<text x="20" y="80" class="abp-side">R arm</text><text x="280" y="80" text-anchor="end" class="abp-side">L arm</text>' +
      '<g class="abp-read"><rect x="4" y="130" width="70" height="32" rx="8"/><text x="39" y="152" text-anchor="middle" class="abp-r" data-arm="r"></text>' +
      '<rect x="226" y="130" width="70" height="32" rx="8"/><text x="261" y="152" text-anchor="middle" class="abp-r" data-arm="l"></text></g>' +
      '</svg><div class="abp-out" aria-live="polite"></div></div>' +
      '<p class="fine abp-leg-k"><span class="abp-dot full"></span>strong pulse <span class="abp-dot weak"></span>weak <span class="abp-dot none"></span>absent</p>';
    function show(i) {
      pi = i; var p = A.presets[i], d = Math.abs(p.r[0] - p.l[0]), big = d > cut;
      pressed($$('.abp-top .seg-b', host), function (b) { return +b.dataset.i === i; });
      $('.abp-r[data-arm="r"]', host).textContent = p.r[0] + '/' + p.r[1];
      $('.abp-r[data-arm="l"]', host).textContent = p.l[0] + '/' + p.l[1];
      $$('.abp-p', host).forEach(function (g) { var s = (p.pulses || {})[g.getAttribute('data-p')]; s = s == null ? 1 : s; g.setAttribute('class', 'abp-p ' + (s >= 1 ? 'full' : s > 0 ? 'weak' : 'none')); });
      $('.abp-out', host).innerHTML = '<p class="abp-d' + (big ? ' big' : '') + '"><small>SBP difference</small><b>' + d + ' mmHg</b><span>' + (big ? '&gt; ' + cut + ' mmHg: suspect dissection' : '≤ ' + cut + ' mmHg') + '</span></p><p class="abp-tx">' + p.text + '</p>' +
        (A.tip ? '<p class="fine">' + A.tip + '</p>' : '');
    }
    $$('.abp-top .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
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
  S.register('classify', function (h, d) { Classify(h, d.classify); }, 'classify');
  S.register('devices', function (h, d) { Classify(h, d.devices); }, 'devices');
  S.register('quadrant', Quadrant, 'quadrant');
  S.register('starling', Starling, 'starling');
  S.register('cycle', Cycle, 'cycle');
  S.register('pillars', Pillars, 'pillars');
  S.register('zones', Zones, 'zones');
  S.register('repair', function (h, d) { Classify(h, d.repair); }, 'repair');
  S.register('aorta', Aorta, 'aorta');
  S.register('armbp', ArmBP, 'armbp');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 2 (added for cardiogenic shock; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   calc      { intro? (html), note? (html), tabs:[{id, label, sub?, icon?, name (result label), unit, dec?,
 *                 formula (html), inputs:[{key, label, unit?, min, max, step, value}],
 *                 calc(v) -> number (v = {<input key>: value}), show?(v, r) -> html (worked substitution line),
 *                 bands:[{max?, sev, label, text (html)}] (ascending; the first band with r < max wins; last has no max),
 *                 band?(v, r) -> {sev, label, text} | null (optional override of the band, e.g. a stop criterion on an input),
 *                 scale?:{min, max} (meter range; default = band edges), presets?:[{label, vals:{<key>: value}}] }] }
 *               Bedside calculators (e.g. cardiac power output, PAPi). Sliders + presets → result, band and meter.
 *   iabp      { intro? (html), modes:[{id, label, sev, inflate:'ok'|'early'|'late', deflate:'ok'|'early'|'late',
 *                 look:[html], effect:[html], fix? (html)}], game?:{title?, prompt?} | false, labels?:{...} }
 *               IABP timing trainer: arterial waveform at 1:2 assist redrawn per timing (labels PSP, DN, PDP, BAEDP,
 *               APSP, PAEDP; balloon inflated/deflated strip) + "spot the timing error" game.
 *   classify / devices / repair: new picture type vis:{type:'mcs', dev:'iabp'|'impella'|'ecmo'|'vad', note?}
 *               (temporary mechanical circulatory support drawn on a heart + aorta).
 * PUBLIC: CardioUI.iabpSVG(mode | {inflate, deflate}, opts?:{labels: true | false, strip: true | false, title}) -> svg html
 *         (e.g. a quiz item's `fig`).
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid;
  var icon = S.icon;
  U.addIcons({
    calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
    balloon: '<rect x="9" y="2" width="6" height="15" rx="3"/><path d="M12 17v5"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function G(x, m, s) { var d = (x - m) / s; return Math.exp(-0.5 * d * d); }
  function fmt(n, dec) { return dec ? (+n).toFixed(dec) : String(Math.round(n)); }

  /* ------------------------------------------------------------ calc: bedside hemodynamic calculators */
  function Calc(host, data) {
    var C = data.calc, ti = 0, vals = {};
    host.classList.add('hcalc');
    C.tabs.forEach(function (t) { vals[t.id] = {}; t.inputs.forEach(function (i) { vals[t.id][i.key] = i.value; }); });
    host.innerHTML = (C.intro ? '<p class="hc-intro">' + C.intro + '</p>' : '') +
      (C.tabs.length > 1 ? '<div class="seg seg-sm hc-tabs" role="group" aria-label="Calculator">' + C.tabs.map(function (t, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '">' + (t.icon ? icon(t.icon) : '') + '<b>' + esc(t.label) + '</b>' + (t.sub ? '<small>' + esc(t.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' : '') + '<div class="card hc-card"></div>' + (C.note ? '<p class="fine">' + C.note + '</p>' : '');
    var card = $('.hc-card', host);
    function band(t, r) { for (var i = 0; i < t.bands.length; i++) { var b = t.bands[i]; if (b.max == null || r < b.max) return b; } return t.bands[t.bands.length - 1]; }
    function render() {
      var t = C.tabs[ti], v = vals[t.id], id = uid('hc');
      pressed($$('.hc-tabs .seg-b', host), function (b) { return +b.dataset.i === ti; });
      var edges = t.bands.filter(function (b) { return b.max != null; }).map(function (b) { return b.max; });
      var lo = t.scale ? t.scale.min : 0, hi = t.scale ? t.scale.max : (edges.length ? edges[edges.length - 1] * 1.6 : 1);
      var segs = '', prev = lo;
      t.bands.forEach(function (b) {
        var to = b.max == null ? hi : Math.min(hi, b.max);
        if (to > prev) segs += '<i style="left:' + ((prev - lo) / (hi - lo) * 100) + '%;width:' + ((to - prev) / (hi - lo) * 100) + '%;' + sevVars(b.sev) + '"></i>';
        prev = Math.max(prev, to);
      });
      card.innerHTML = '<div class="hc-grid"><div class="hc-in"><p class="hc-f">' + t.formula + '</p>' +
        (t.presets ? '<div class="hc-pre" role="group" aria-label="Example patients">' + t.presets.map(function (p, k) { return '<button type="button" class="chip-b chip-sm" data-p="' + k + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') +
        t.inputs.map(function (i) {
          return '<div class="hc-row"><label for="' + id + i.key + '"><b>' + esc(i.label) + '</b>' + (i.unit ? ' <small>' + esc(i.unit) + '</small>' : '') + '</label>' +
            '<output class="hc-v" data-k="' + esc(i.key) + '" for="' + id + i.key + '"></output>' +
            '<input type="range" id="' + id + i.key + '" data-k="' + esc(i.key) + '" min="' + i.min + '" max="' + i.max + '" step="' + i.step + '" value="' + v[i.key] + '"></div>';
        }).join('') + '</div>' +
        '<div class="hc-out" aria-live="polite"><span class="eyebrow">' + icon('calc') + ' ' + esc(t.name) + '</span><div class="hc-res"><b class="hc-num"></b> <span class="hc-u">' + esc(t.unit) + '</span></div>' +
        '<span class="hc-band"></span><div class="hc-meter" aria-hidden="true">' + segs + '<em class="hc-mk"></em></div><p class="hc-show"></p><p class="hc-tx"></p></div></div>';
      $$('input[type=range]', card).forEach(function (inp) {
        inp.addEventListener('input', function () { v[inp.dataset.k] = +inp.value; paint(); });
      });
      $$('.hc-pre .chip-b', card).forEach(function (b) {
        b.addEventListener('click', function () {
          var p = t.presets[+b.dataset.p];
          Object.keys(p.vals).forEach(function (k) { v[k] = p.vals[k]; var inp = $('input[data-k="' + k + '"]', card); if (inp) inp.value = p.vals[k]; });
          pressed($$('.hc-pre .chip-b', card), function (x) { return x === b; });
          paint();
        });
      });
      paint();
      function paint() {
        t.inputs.forEach(function (i) { var o = $('output[data-k="' + i.key + '"]', card); o.textContent = fmt(v[i.key], (String(i.step).split('.')[1] || '').length); });
        var r = t.calc(v), ok = isFinite(r), b = ok ? ((t.band && t.band(v, r)) || band(t, r)) : null;
        $('.hc-num', card).textContent = ok ? fmt(r, t.dec) : '--';
        var be = $('.hc-band', card);
        be.setAttribute('style', b ? sevVars(b.sev) : ''); be.textContent = b ? b.label : '';
        $('.hc-out', card).setAttribute('style', b ? sevVars(b.sev) : '');
        $('.hc-mk', card).style.left = ok ? clamp((r - lo) / (hi - lo) * 100, 0, 100) + '%' : '0%';
        $('.hc-show', card).innerHTML = t.show && ok ? t.show(v, r) : '';
        $('.hc-tx', card).innerHTML = b ? b.text : '';
      }
    }
    $$('.hc-tabs .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { ti = +b.dataset.i; render(); }); });
    render();
  }

  /* ------------------------------------------------------------ IABP arterial waveform (1:2 assist) */
  // Teaching model, mmHg vs seconds. Beat period 0.8 s; dicrotic notch ~0.305 s; beat 0's diastole is augmented,
  // beat 1 = assisted systole, beat 2 = unassisted again. Timing: inflate ok 0.31 / early 0.2 / late 0.42;
  // deflate ok 0.775 (just before systole) / early 0.58 / late 0.86 (into the next systole).
  var IA = { P: 0.8, ti: { ok: 0.31, early: 0.2, late: 0.42 }, td: { ok: 0.775, early: 0.58, late: 0.86 } };
  function unassisted(tb, m) {
    var amp = 50 * m, p;
    if (tb < 0.11) p = 62 + amp * (0.5 - 0.5 * Math.cos(Math.PI * tb / 0.11));
    else if (tb < 0.3) p = 62 + amp - (amp - 24) * Math.pow((tb - 0.11) / 0.19, 1.3);
    else { var e1 = Math.exp(-0.5 / 0.17); p = 62 + 24 * (Math.exp(-(tb - 0.3) / 0.17) - e1) / (1 - e1); }
    return p - 6 * G(tb, 0.306, 0.009) + 2.5 * G(tb, 0.336, 0.015);
  }
  function iabpModel(mode) {
    var ti = IA.ti[mode.inflate || 'ok'], td = IA.td[mode.deflate || 'ok'];
    var m1 = mode.deflate === 'early' ? 0.98 : mode.deflate === 'late' ? 1.0 : 0.84;
    function balloon(t) {
      if (t < ti) return 0;
      var a = 40 * (1 - Math.exp(-(t - ti) / 0.018)) * (0.8 + 0.2 * Math.exp(-(t - ti) / 0.25));
      if (t > td) { var x = (t - td) / 0.03; a = a * Math.exp(-(t - td) / 0.012) - 12 * x * Math.exp(1 - x); }
      return a;
    }
    function p(t) {
      var k = Math.floor(t / IA.P), tb = t - k * IA.P;
      return unassisted(tb, k === 1 ? m1 : 1) + balloon(t);
    }
    function pick(a, b, fn) { var best = null, bt = a; for (var t = a; t <= b; t += 0.002) { var v = p(t); if (best == null || fn(v, best)) { best = v; bt = t; } } return [bt, best]; }
    var gt = function (x, y) { return x > y; }, lt = function (x, y) { return x < y; };
    var pts = { psp: pick(0.05, 0.2, gt), pdp: pick(Math.max(ti, 0.25), Math.min(td, 0.79), gt), baedp: pick(0.7, 0.82, lt), apsp: pick(0.82, 1.05, gt), paedp: pick(1.5, 1.62, lt) };
    if ((mode.inflate || 'ok') !== 'early') pts.dn = pick(0.29, 0.33, lt);
    return { p: p, ti: ti, td: td, pts: pts };
  }
  function iabpSVG(mode, o) {
    o = o || {};
    if (typeof mode === 'string') mode = { inflate: 'ok', deflate: 'ok' };
    var M = iabpModel(mode), W = 640, H = o.strip === false ? 236 : 262, x0 = 44, x1 = 628, T0 = 0, T1 = 1.85;
    function X(t) { return x0 + (x1 - x0) * (t - T0) / (T1 - T0); }
    function Y(pr) { return 214 - (pr - 40) * 1.9; }
    var d = '';
    for (var t = T0; t <= T1 + 1e-9; t += 0.004) d += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(M.p(t)).toFixed(1);
    var grid = [60, 80, 100, 120].map(function (g) { return '<path class="ib-g" d="M' + x0 + ' ' + Y(g) + 'H' + x1 + '"/><text class="ib-gl" x="' + (x0 - 6) + '" y="' + (Y(g) + 4) + '" text-anchor="end">' + g + '</text>'; }).join('');
    var lab = '';
    if (o.labels !== false) {
      var L = [['psp', 'PSP', 0, -10], ['dn', 'DN', 4, 18], ['pdp', 'PDP', 0, -10], ['baedp', 'BAEDP', 0, 20], ['apsp', 'APSP', 0, -10], ['paedp', 'PAEDP', 0, 20]];
      L.forEach(function (l) {
        var q = M.pts[l[0]]; if (!q) return;
        lab += '<g class="ib-pt ib-' + l[0] + '"><circle cx="' + X(q[0]).toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="4"/><text x="' + (X(q[0]) + l[2]).toFixed(1) + '" y="' + (Y(q[1]) + l[3]).toFixed(1) + '" text-anchor="middle">' + l[1] + '</text></g>';
      });
    }
    var strip = o.strip === false ? '' : '<g class="ib-strip"><text x="' + (x0 - 6) + '" y="250" text-anchor="end">IAB</text><path class="ib-off" d="M' + x0 + ' 246H' + x1 + '"/>' +
      [0, 1.6].map(function (k) { var a = X(k + M.ti), b = X(Math.min(T1, k + M.td)); return a < x1 ? '<rect class="ib-on" x="' + a.toFixed(1) + '" y="239" width="' + Math.max(0, b - a).toFixed(1) + '" height="14" rx="4"/>' : ''; }).join('') +
      '<path class="ib-mk" d="M' + X(M.ti).toFixed(1) + ' 24V253M' + X(M.td).toFixed(1) + ' 24V253"/><text class="ib-mt" x="' + (X(M.ti) + 3).toFixed(1) + '" y="34">inflate</text><text class="ib-mt" x="' + (X(M.td) + 3).toFixed(1) + '" y="34">deflate</text></g>';
    var ttl = o.title || ('Arterial pressure with the balloon at 1:2: inflation ' + (mode.inflate || 'ok').replace('ok', 'on time') + ', deflation ' + (mode.deflate || 'ok').replace('ok', 'on time') + '.');
    return '<svg class="ib-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(ttl) + '">' + grid +
      '<text class="ib-gl" x="' + x0 + '" y="14">mmHg</text>' + strip + '<path class="ib-tr" d="' + d + '"/>' + lab + '</svg>';
  }
  CU.iabpSVG = iabpSVG;

  function Iabp(host, data) {
    var I = data.iabp, cur = I.modes[0].id, gi = -1, order = [], score = 0, n = 0;
    host.classList.add('iabp');
    var game = I.game !== false;
    host.innerHTML = (I.intro ? '<p class="ib-intro">' + I.intro + '</p>' : '') +
      '<div class="card ib-card"><div class="ib-modes" role="group" aria-label="Balloon timing">' + I.modes.map(function (m) {
        return '<button type="button" class="chip-b ib-m" data-id="' + esc(m.id) + '" style="' + sevVars(m.sev) + '" aria-pressed="false">' + esc(m.label) + '</button>';
      }).join('') + '</div><figure class="ib-fig"></figure>' +
      '<p class="ib-key fine"><b>PSP</b> patient (unassisted) systole · <b>DN</b> dicrotic notch · <b>PDP</b> peak diastolic (augmented) pressure · <b>BAEDP</b> balloon-assisted end-diastolic pressure · <b>APSP</b> assisted systole · <b>PAEDP</b> patient end-diastolic pressure</p>' +
      '<div class="ib-det" aria-live="polite"></div></div>' +
      (game ? '<div class="card ib-game"><div class="qz-top"><h3 class="eyebrow ib-gh" tabindex="-1">' + icon('target') + ' ' + esc((I.game && I.game.title) || 'Spot the timing error') + '</h3><span class="qz-score"></span></div>' +
        '<p class="ib-gp">' + esc((I.game && I.game.prompt) || 'Read the waveform. What is the balloon doing?') + '</p><figure class="ib-gfig"></figure>' +
        '<div class="ib-gopts" role="group" aria-label="Answer">' + I.modes.map(function (m) { return '<button type="button" class="chip-b ib-go" data-id="' + esc(m.id) + '">' + esc(m.label) + '</button>'; }).join('') + '</div>' +
        '<div class="qz-fb" aria-live="polite"></div><div class="qz-nav"></div></div>' : '');
    function show(id) {
      cur = id; var m = find(I.modes, id);
      pressed($$('.ib-m', host), function (b) { return b.dataset.id === id; });
      $('.ib-fig', host).innerHTML = iabpSVG(m);
      $('.ib-det', host).innerHTML = '<div class="ib-d" style="' + sevVars(m.sev) + '"><h3 class="ib-h">' + esc(m.label) + '</h3><div class="ib-cols"><div><p class="qd-lab">' + icon('eye') + ' On the waveform</p><ul>' + m.look.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
        '<div><p class="qd-lab">' + icon('heart') + ' What it does</p><ul>' + m.effect.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>' + (m.fix ? '<p class="ib-fix">' + icon('check') + '<span>' + m.fix + '</span></p>' : '') + '</div>';
    }
    $$('.ib-m', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(cur);
    if (!game) return;
    var gm = $('.ib-game', host);
    function next(focus) {
      if (!order.length) order = shuffle(I.modes.map(function (m, i) { return i; }));
      gi = order.pop(); var m = I.modes[gi];
      $('.ib-gfig', gm).innerHTML = iabpSVG(m, { labels: false, strip: false, title: 'Arterial pressure waveform with the balloon at 1:2. Which timing is shown?' });
      $('.qz-score', gm).innerHTML = '<span class="sr-only">Score </span>' + score + ' / ' + n;
      $('.qz-fb', gm).innerHTML = ''; $('.qz-nav', gm).innerHTML = '';
      $$('.ib-go', gm).forEach(function (b) { b.disabled = false; b.classList.remove('right', 'wrong'); });
      if (focus) $('.ib-gh', gm).focus({ preventScroll: true });
    }
    $$('.ib-go', gm).forEach(function (b) {
      b.addEventListener('click', function () {
        var m = I.modes[gi], ok = b.dataset.id === m.id;
        n++; if (ok) score++;
        $$('.ib-go', gm).forEach(function (x) { x.disabled = true; if (x.dataset.id === m.id) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        $('.qz-score', gm).innerHTML = '<span class="sr-only">Score </span>' + score + ' / ' + n;
        $('.qz-fb', gm).innerHTML = '<p class="fb ' + (ok ? 'fb-ok' : 'fb-no') + '">' + icon(ok ? 'check' : 'x') + '<span><b>' + (ok ? 'Correct: ' : 'Not quite: ') + esc(m.label) + '.</b> ' + m.look[0] + '</span></p>';
        $('.qz-nav', gm).innerHTML = '<button type="button" class="btn ib-next">Next waveform' + icon('right') + '</button>';
        var nb = $('.ib-next', gm); nb.addEventListener('click', function () { next(true); }); nb.focus({ preventScroll: true });
      });
    });
    next(false);
  }

  /* ------------------------------------------------------------ MCS pictures for classify (vis:{type:'mcs', dev}) */
  function mcsSVG(v) {
    var d = v.dev;
    var heart = '<path class="dv-heart" d="M84 130 C52 114 38 94 42 72 C46 54 60 48 74 54 C80 57 84 62 86 66 C90 60 98 54 108 54 C124 54 132 70 128 88 C124 106 110 120 84 130Z"/>';
    var aorta = '<path class="mc-ao" d="M92 62 C88 36 104 20 120 22 C134 24 140 36 140 52 V146"/><path class="mc-br" d="M108 24 L104 8 M122 22 L124 6 M134 30 L144 14"/>' +
      '<path class="mc-br" d="M140 122 h12 M140 122 h-6"/><text x="150" y="12" class="cl-t" text-anchor="end">L subcl.</text><text x="158" y="118" class="cl-t" text-anchor="end">renal</text>';
    var s = '', lab = '';
    if (d === 'iabp') {
      s = '<rect class="mc-bal" x="135" y="38" width="10" height="74" rx="5"/><path class="mc-cath" d="M140 112 V150"/>';
      lab = 'IABP: balloon in the descending thoracic aorta, tip just below the left subclavian artery, above the renal arteries';
    } else if (d === 'impella') {
      s = '<path class="mc-cath" d="M140 150 V52 C140 36 134 24 120 22 C104 20 92 34 94 58 L98 96"/><path class="mc-imp" d="M93 56 L98 96"/><circle class="mc-in" cx="98" cy="98" r="4"/>' +
        '<path class="mc-flow" d="M104 96 C108 80 106 66 100 50"/><text x="66" y="108" class="cl-t" text-anchor="middle">inlet (LV)</text><text x="62" y="46" class="cl-t" text-anchor="middle">outlet (aorta)</text>';
      lab = 'Impella: microaxial pump across the aortic valve, inlet in the left ventricle, outlet in the ascending aorta';
    } else if (d === 'ecmo') {
      s = '<path class="mc-ven" d="M14 150 C30 140 52 132 60 118 C64 108 64 98 66 90"/><path class="mc-art" d="M14 136 C60 132 120 146 140 140"/>' +
        '<rect class="mc-box" x="2" y="96" width="34" height="30" rx="6"/><text x="19" y="92" class="cl-t" text-anchor="middle">pump +</text><text x="19" y="138" class="cl-t" text-anchor="middle">O₂</text>' +
        '<path class="mc-flow" d="M140 140 V100"/><text x="66" y="86" class="cl-t" text-anchor="middle">RA</text>';
      lab = 'VA-ECMO: venous blood drained from the right atrium, pumped through an oxygenator and returned up the aorta from the femoral artery';
    } else {
      s = '<circle class="dv-pump" cx="96" cy="122" r="12"/><path class="dv-graft" d="M96 110 C100 84 96 66 94 62"/><path class="dv-drive" d="M96 134 C96 144 70 146 50 142 C34 139 24 142 16 134"/><rect class="dv-gen" x="4" y="116" width="20" height="16" rx="4"/>';
      lab = 'Ventricular assist device: pump at the left ventricular apex returning blood to the aorta, driveline to a controller';
    }
    return '<svg class="cl-svg cl-mcs" viewBox="0 0 160 152" role="img" aria-label="' + esc(lab) + '">' + aorta + heart + s + '</svg>';
  }
  if (CU.addVis) CU.addVis('mcs', mcsSVG);

  S.register('calc', Calc, 'calc');
  S.register('iabp', Iabp, 'iabp');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 3 (added for obstructive shock; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   pulsus    { intro? (html), note? (html), resp? (s per breath, default 3), insp? (s of inspiration, default 1.3),
 *               levels:[{id, label, sub?, sev, effusion (0–1, pericardial fluid in the picture), hr, sbp (expiratory),
 *                 dbp, paradox (mmHg inspiratory SBP fall), pres?:{cvp, rvdp, pad, pawp} (mmHg; bars + "equalized" badge),
 *                 ecg?:{amp (QRS voltage ×), alt (0–1 electrical alternans)}, text (html), signs?:[html]}],
 *               cuff?: true (default) | false  (BP-cuff game: lower the cuff, find the first sound vs sounds on every beat),
 *               start? (level index shown first; default 0), heart?: false (hide the heart picture, e.g. when the page already
 *                 has one; the pressure bars stay) }
 *               Tamponade lab: arterial waveform over breathing (pulsus paradoxus), heart + effusion picture,
 *               diastolic pressures (equalization), ECG (low voltage, electrical alternans).
 *   trend     { title?, intro? (html), note? (html), labels:[x labels, e.g. hours], start? (index),
 *               series:[{key, label, unit?, color, type:'bar'|'line', max (scale top), vals:[numbers | null]}],
 *               marks?:[{i (x index), sev, title, text (html)}] }   Tap-an-hour trend chart (e.g. chest-tube output vs CVP).
 *   site      { title?, prompt (html), need? (correct spots to find; default all ok spots), side?:'right'|'left' (lines drawn),
 *               spots:[{id, x, y (% of the chest picture), label, ok: bool, why (html)}], done? (html) }
 *               Tap the landmark on a chest diagram (ribs, intercostal spaces, MCL / AAL / MAL), e.g. needle decompression.
 *               Optional: icon? (title icon; default 'needle'), fig? (html: your own picture <svg class="nds-svg" viewBox=...>
 *               in place of the built-in chest; spot x / y are still % of it; e.g. the cardiac box in cardiac-trauma.html).
 *   spot      { title?, prompt?, options:[{id, label, icon?, sev?}], cols? (option columns at every width; short labels), cases:[{fig? (html, e.g. a rhythm strip above the clues), clues:[html], answer (option id), why (html)}],
 *               labels?:{next, again, done, perfect, retry (end-of-game lines)} }   "Which one is it?" case game: clue chips → pick an option → rationale.
 *   classify / devices / repair: new picture type vis:{type:'obst', kind:'normal'|'tamponade'|'ptx'|'pe', note?}
 *               (lungs + heart schematic: effusion, collapsed lung with mediastinal shift, PA clot with a D-shaped septum).
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, reduced = U.reduced;
  var icon = S.icon;
  U.addIcons({
    needle: '<path d="M3 21l5-5M8 16l2 2 9-9-2-2zM15 5l4 4M17 3l4 4"/>',
    tube: '<path d="M4 3v6a4 4 0 0 0 4 4h8a4 4 0 0 1 4 4v4"/><path d="M14 17h8"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ------------------------------------------------------------ pulsus: tamponade lab */
  function Pulsus(host, data) {
    var P = data.pulsus, li = clamp(P.start || 0, 0, P.levels.length - 1), cuffOn = P.cuff !== false, TR = P.resp || 3, TI = P.insp || 1.3, DUR = 6;
    var rec = { first: null, all: null };
    host.classList.add('pls');
    host.innerHTML = (P.intro ? '<p class="pls-intro">' + P.intro + '</p>' : '') +
      '<div class="seg seg-sm pls-lv" role="group" aria-label="Effusion">' + P.levels.map(function (l, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(l.sev) + '"><b>' + esc(l.label) + '</b>' + (l.sub ? '<small>' + esc(l.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card pls-card"><div class="pls-grid' + (P.heart === false ? ' pls-noheart' : '') + '"><div class="pls-l">' + (P.heart === false ? '' : '<figure class="pls-heart"></figure>') + '<div class="pls-bars"></div></div>' +
      '<div class="pls-r"><div class="pls-wave"></div><div class="pls-ecg"></div>' +
      (cuffOn ? '<div class="pls-cuff"><label class="pls-cl"><span>' + icon('gauge') + '<b>BP cuff</b> <small>slowly deflate: when do you hear Korotkoff sounds?</small></span><output class="pls-cv"></output></label>' +
        '<input type="range" class="pls-cr" step="1" aria-label="Cuff pressure (mmHg)"><p class="pls-heard" aria-live="polite"></p><p class="pls-res" aria-live="polite"></p></div>' : '') +
      '</div></div><div class="pls-out" aria-live="polite"></div></div>' + (P.note ? '<p class="fine">' + P.note + '</p>' : '');

    function insp(t) { var q = ((t % TR) + TR) % TR; return q < TI ? Math.pow(Math.sin(Math.PI * q / TI), 2) : 0; }
    function beats(l) {
      var T = 60 / l.hr, out = [];
      for (var t = 0.15; t < DUR; t += T) { var r = insp(t + 0.12); out.push({ t: t, peak: l.sbp - l.paradox * r, dia: l.dbp - l.paradox * 0.3 * r }); }
      return out;
    }
    function shape(q, T) {
      if (q < 0) return 0;
      var up = 0.09;
      if (q < up) return 0.5 - 0.5 * Math.cos(Math.PI * q / up);
      var nt = Math.min(0.3, 0.55 * T);
      var e1 = Math.exp(-Math.max(0.05, T - up) / 0.28), s = (Math.exp(-(q - up) / 0.28) - e1) / (1 - e1);
      s += -0.08 * Math.exp(-0.5 * Math.pow((q - nt) / 0.014, 2)) + 0.06 * Math.exp(-0.5 * Math.pow((q - nt - 0.035) / 0.03, 2));
      return s;
    }
    var W = 600, H = 210, L0 = 38, R0 = 592, top = 12, bot = 186, lo = 30, hi = 150;
    function X(t) { return L0 + (R0 - L0) * t / DUR; }
    function Y(p) { return bot - (bot - top) * (clamp(p, lo, hi) - lo) / (hi - lo); }
    function waveSVG(l, bs) {
      var T = 60 / l.hr, d = '', n = 600, k = 0;
      for (var i = 0; i <= n; i++) {
        var t = DUR * i / n;
        while (k + 1 < bs.length && bs[k + 1].t <= t) k++;
        var b = bs[k], pb = k > 0 ? bs[k - 1] : b, p;
        if (t < b.t) p = pb.dia + (b.dia - pb.dia) * 0.5;
        else {
          var nx = bs[k + 1], dia = nx ? nx.dia : b.dia, s = shape(t - b.t, T);
          p = dia + (b.peak - dia) * s;
        }
        d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(p).toFixed(1);
      }
      var bands = '', t0;
      for (t0 = 0; t0 < DUR; t0 += TR) bands += '<rect class="pls-insp" x="' + X(t0).toFixed(1) + '" y="' + top + '" width="' + (X(Math.min(DUR, t0 + TI)) - X(t0)).toFixed(1) + '" height="' + (bot - top) + '"/><text class="pls-it" x="' + (X(t0) + 4).toFixed(1) + '" y="' + (top + 12) + '">Insp</text>';
      var grid = '';
      for (var g = 40; g <= 140; g += 20) grid += '<path class="pls-g" d="M' + L0 + ' ' + Y(g) + 'H' + R0 + '"/><text class="pls-gl" x="' + (L0 - 4) + '" y="' + (Y(g) + 4) + '" text-anchor="end">' + g + '</text>';
      var mx = Math.max.apply(null, bs.map(function (b) { return b.peak; })), mn = Math.min.apply(null, bs.map(function (b) { return b.peak; })), pp = Math.round(mx - mn), big = pp > 10;
      var ann = '<path class="pls-ref" d="M' + L0 + ' ' + Y(mx) + 'H' + R0 + '"/><path class="pls-ref pls-ref2" d="M' + L0 + ' ' + Y(mn) + 'H' + R0 + '"/>' +
        '<g class="pls-br' + (big ? ' big' : '') + '"><path d="M' + (R0 - 8) + ' ' + Y(mx) + 'h6v' + (Y(mn) - Y(mx)).toFixed(1) + 'h-6"/><text x="' + (R0 - 12) + '" y="' + ((Y(mx) + Y(mn)) / 2 + 4).toFixed(1) + '" text-anchor="end">' + pp + ' mmHg</text></g>';
      var cuff = cuffOn ? '<path class="pls-cuffl" d="M' + L0 + ' 0H' + R0 + '"/>' + bs.map(function (b, i) { return '<circle class="pls-k" data-k="' + i + '" cx="' + X(b.t + 0.09).toFixed(1) + '" cy="' + (Y(b.peak) - 9).toFixed(1) + '" r="5"/>'; }).join('') : '';
      return '<svg class="pls-svg" viewBox="0 0 ' + W + ' ' + (H - 6) + '" role="img" aria-label="Arterial pressure over 6 seconds of breathing: systolic peaks ' + Math.round(mx) + ' in expiration and ' + Math.round(mn) + ' in inspiration, a ' + pp + ' mmHg fall' + (big ? ' (pulsus paradoxus)' : '') + '.">' +
        bands + grid + ann + '<path class="pls-art" d="' + d + '"/>' + cuff + '<text class="pls-gl" x="' + L0 + '" y="' + (bot + 16) + '">ART (mmHg) · 6 s · shaded = inspiration</text></svg>';
    }
    function ecgSVG(l) {
      var e = l.ecg || {}, amp = e.amp == null ? 1 : e.amp, alt = e.alt || 0, T = 60 / l.hr, d = '', y0 = 46, pmm = 3.4, n = 600, beatsN;
      for (var i = 0; i <= n; i++) {
        var t = DUR * i / n, k = Math.floor((t + 0.32) / T), bt = ((t + 0.32) % T + T) % T;
        var a = amp * (alt && k % 2 ? 1 - 0.55 * alt : 1);
        var y = CU.beat(bt, { p: 1.2 * amp, q: 1 * a, r: 10 * a, s: 2.4 * a, t: 2.2 * amp });
        d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + (y0 - y * pmm).toFixed(1);
      }
      beatsN = alt > 0.3 ? ' Electrical alternans: QRS height alternates beat to beat.' : '';
      return '<svg class="pls-esvg" viewBox="0 0 ' + W + ' 70" role="img" aria-label="ECG lead II' + (amp < 0.7 ? ', low voltage' : '') + '.' + beatsN + '"><path class="pls-g" d="M' + L0 + ' ' + y0 + 'H' + R0 + '"/><path class="pls-ecgp" d="' + d + '"/>' +
        '<text class="pls-gl" x="' + L0 + '" y="66">II' + (amp < 0.7 ? ' · low voltage' : '') + (alt > 0.3 ? ' · electrical alternans' : '') + '</text></svg>';
    }
    function heartSVG(l) {
      var f = clamp(l.effusion || 0, 0, 1), ring = 6 + f * 26, rvS = 1 - f * 0.55, raS = 1 - f * 0.5;
      return '<svg class="pls-hsvg" viewBox="0 0 200 180" role="img" aria-label="Heart in the pericardial sac' + (f > 0.05 ? ' with ' + (f > 0.6 ? 'a large' : 'a small') + ' effusion' + (f > 0.6 ? ' compressing the right atrium and ventricle' : '') : '') + '">' +
        '<ellipse class="pls-sac" cx="100" cy="92" rx="' + (62 + ring).toFixed(1) + '" ry="' + (58 + ring * 0.9).toFixed(1) + '"/>' +
        '<ellipse class="pls-fl" cx="100" cy="92" rx="' + (60 + ring - 3).toFixed(1) + '" ry="' + (56 + ring * 0.9 - 3).toFixed(1) + '" style="opacity:' + (f > 0.02 ? 0.85 : 0) + '"/>' +
        '<g class="pls-hrt"><path class="pls-lv" d="M104 40 C140 36 162 66 158 100 C154 132 128 150 104 150 C112 120 112 70 104 40Z"/>' +
        '<g transform="translate(104 96) scale(' + rvS.toFixed(2) + ' 1) translate(-104 -96)"><path class="pls-rv" d="M102 44 C70 50 46 76 50 106 C54 130 78 146 102 148 C94 118 94 74 102 44Z"/></g>' +
        '<g transform="translate(70 44) scale(' + raS.toFixed(2) + ') translate(-70 -44)"><ellipse class="pls-ra" cx="70" cy="44" rx="22" ry="15"/></g>' +
        '<text class="pls-ht" x="76" y="104" text-anchor="middle">RV</text><text class="pls-ht" x="132" y="104" text-anchor="middle">LV</text><text class="pls-ht" x="70" y="48" text-anchor="middle">RA</text></g>' +
        (f > 0.05 ? '<text class="pls-ft" x="100" y="' + (172 - (1 - f) * 6).toFixed(0) + '" text-anchor="middle">' + (f > 0.6 ? 'fluid squeezes RA + RV' : 'pericardial fluid') + '</text>' : '<text class="pls-ft" x="100" y="174" text-anchor="middle">normal pericardium</text>') + '</svg>';
    }
    function barsHTML(l) {
      if (!l.pres) return '';
      var K = [['cvp', 'CVP (RA)'], ['rvdp', 'RV diastolic'], ['pad', 'PA diastolic'], ['pawp', 'PAWP']], vals = K.map(function (k) { return l.pres[k[0]]; });
      var mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals), eq = mx - mn <= 5 && mn >= 12;
      return '<div class="pls-bh"><span class="eyebrow">' + icon('gauge') + ' Diastolic pressures</span>' + (eq ? '<span class="pls-eq">Equalized</span>' : '') + '</div><div class="pls-bg">' + K.map(function (k) {
        var v = l.pres[k[0]];
        return '<div class="pls-b"><span class="pls-bv">' + v + '</span><span class="pls-bt"><i style="height:' + clamp(v / 30 * 100, 4, 100).toFixed(0) + '%"></i></span><small>' + k[1] + '</small></div>';
      }).join('') + '</div>';
    }
    function cuffRange(bs) {
      var mx = Math.max.apply(null, bs.map(function (b) { return b.peak; })), mn = Math.min.apply(null, bs.map(function (b) { return b.peak; }));
      return [Math.round(mn) - 14, Math.round(mx) + 12];
    }
    var bs = [];
    function cuffSet(v) {
      var line = $('.pls-cuffl', host); if (!line) return;
      line.setAttribute('d', 'M' + L0 + ' ' + Y(v).toFixed(1) + 'H' + R0);
      var heard = 0;
      bs.forEach(function (b, i) { var on = b.peak > v; if (on) heard++; var c = $('.pls-k[data-k="' + i + '"]', host); if (c) c.classList.toggle('on', on); });
      $('.pls-cv', host).textContent = v + ' mmHg';
      var st = heard === 0 ? 'none' : heard === bs.length ? 'all' : 'some';
      $('.pls-heard', host).innerHTML = st === 'none' ? icon('x') + ' No sounds: cuff above every systolic peak.' : st === 'some' ? icon('steth') + ' Sounds <b>only in expiration</b> (' + heard + ' of ' + bs.length + ' beats).' : icon('check') + ' Sounds with <b>every beat</b>.';
      if (st !== 'none' && (rec.first == null || v > rec.first)) rec.first = v;
      if (st === 'all' && (rec.all == null || v > rec.all)) rec.all = v;
      var res = $('.pls-res', host);
      if (rec.first != null && rec.all != null) {
        var d = rec.first - rec.all, big = d > 10;
        res.className = 'pls-res on' + (big ? ' big' : '');
        res.innerHTML = 'First sound <b>' + rec.first + '</b> − every beat <b>' + rec.all + '</b> = <b>' + d + ' mmHg</b> ' + (big ? '→ pulsus paradoxus (&gt; 10)' : '→ normal (≤ 10)');
      } else { res.className = 'pls-res'; res.innerHTML = rec.first == null ? 'Start high and lower the cuff.' : 'Keep lowering until you hear every beat.'; }
    }
    function render() {
      var l = P.levels[li]; bs = beats(l);
      pressed($$('.pls-lv .seg-b', host), function (b) { return +b.dataset.i === li; });
      $('.pls-card', host).setAttribute('style', sevVars(l.sev));
      if (P.heart !== false) $('.pls-heart', host).innerHTML = heartSVG(l);
      $('.pls-bars', host).innerHTML = barsHTML(l);
      $('.pls-wave', host).innerHTML = waveSVG(l, bs);
      $('.pls-ecg', host).innerHTML = ecgSVG(l);
      var mx = Math.max.apply(null, bs.map(function (b) { return b.peak; })), mn = Math.min.apply(null, bs.map(function (b) { return b.peak; })), pp = Math.round(mx - mn);
      $('.pls-out', host).innerHTML = '<div class="pls-sum"><span class="pls-pp' + (pp > 10 ? ' big' : '') + '"><small>Pulsus paradoxus</small><b>' + pp + ' mmHg</b><em>' + (pp > 10 ? '&gt; 10: abnormal' : '≤ 10: normal') + '</em></span>' +
        '<span class="pls-pp"><small>BP (exp / insp)</small><b>' + Math.round(mx) + ' / ' + Math.round(mn) + '</b><em>systolic</em></span><span class="pls-pp"><small>HR</small><b>' + l.hr + '</b><em>/min</em></span></div>' +
        '<p class="pls-tx">' + l.text + '</p>' + (l.signs ? '<ul class="pls-signs">' + l.signs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' : '');
      if (cuffOn) {
        var r = cuffRange(bs), cr = $('.pls-cr', host);
        rec = { first: null, all: null };
        cr.min = r[0]; cr.max = r[1]; cr.value = r[1];
        cuffSet(r[1]);
      }
    }
    if (cuffOn) $('.pls-cr', host).addEventListener('input', function (e) { cuffSet(+e.target.value); });
    $$('.pls-lv .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { li = +b.dataset.i; render(); }); });
    render();
  }

  /* ------------------------------------------------------------ trend: tap-an-hour chart */
  function Trend(host, data) {
    var T = data.trend, n = T.labels.length, cur = T.start == null ? n - 1 : T.start;
    host.classList.add('trd', 'card');
    var W = 600, H = 230, L0 = 16, R0 = 584, top = 22, bot = 196, cw = (R0 - L0) / n;
    function cx(i) { return L0 + cw * (i + 0.5); }
    function Y(v, s) { return bot - (bot - top) * clamp(v / s.max, 0, 1); }
    var svg = '<svg class="trd-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T.title || 'Trend') + ': ' + T.series.map(function (s) { return s.label + ' ' + s.vals.map(function (v) { return v == null ? 'none' : v; }).join(', '); }).join('; ') + '">' +
      '<path class="trd-ax" d="M' + L0 + ' ' + bot + 'H' + R0 + '"/>' +
      T.labels.map(function (lb, i) { return '<rect class="trd-col" data-i="' + i + '" x="' + (L0 + cw * i + 1).toFixed(1) + '" y="' + top + '" width="' + (cw - 2).toFixed(1) + '" height="' + (bot - top) + '"/><text class="trd-xl" x="' + cx(i).toFixed(1) + '" y="' + (bot + 16) + '" text-anchor="middle">' + esc(lb) + '</text>'; }).join('') +
      T.series.filter(function (s) { return s.type === 'bar'; }).map(function (s) {
        return s.vals.map(function (v, i) { if (v == null) return ''; var y = Y(v, s); return '<rect class="trd-bar" x="' + (cx(i) - cw * 0.28).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (cw * 0.56).toFixed(1) + '" height="' + (bot - y).toFixed(1) + '" style="fill:' + s.color + '"/><text class="trd-v" x="' + cx(i).toFixed(1) + '" y="' + (y - 4).toFixed(1) + '" text-anchor="middle" style="fill:' + s.color + '">' + v + '</text>'; }).join('');
      }).join('') +
      T.series.filter(function (s) { return s.type !== 'bar'; }).map(function (s) {
        var d = '';
        s.vals.forEach(function (v, i) { if (v == null) return; d += (d ? 'L' : 'M') + cx(i).toFixed(1) + ' ' + Y(v, s).toFixed(1); });
        return '<path class="trd-line" d="' + d + '" style="stroke:' + s.color + '"/>' + s.vals.map(function (v, i) { return v == null ? '' : '<circle class="trd-pt" cx="' + cx(i).toFixed(1) + '" cy="' + Y(v, s).toFixed(1) + '" r="4" style="stroke:' + s.color + '"/>'; }).join('');
      }).join('') +
      (T.marks || []).map(function (m) { return '<g class="trd-mk" style="' + sevVars(m.sev) + '"><circle cx="' + cx(m.i).toFixed(1) + '" cy="12" r="8"/><text x="' + cx(m.i).toFixed(1) + '" y="16" text-anchor="middle">!</text></g>'; }).join('') + '</svg>';
    host.innerHTML = (T.title ? '<span class="eyebrow">' + icon('clock') + ' ' + esc(T.title) + '</span>' : '') + (T.intro ? '<p class="trd-intro">' + T.intro + '</p>' : '') +
      '<div class="trd-leg">' + T.series.map(function (s) { return '<span><i class="trd-sw trd-sw-' + (s.type === 'bar' ? 'bar' : 'line') + '" style="--c:' + s.color + '"></i>' + esc(s.label) + (s.unit ? ' <small>(' + esc(s.unit) + ')</small>' : '') + '</span>'; }).join('') + '</div>' +
      '<div class="trd-fig">' + svg + '</div>' +
      '<div class="trd-x" role="group" aria-label="Choose a time">' + T.labels.map(function (lb, i) {
        var m = (T.marks || []).filter(function (x) { return x.i === i; })[0];
        return '<button type="button" class="chip-b chip-sm trd-b" data-i="' + i + '"' + (m ? ' style="' + sevVars(m.sev) + '"' : '') + '>' + (m ? icon('warn') : '') + esc(lb) + '</button>';
      }).join('') + '</div><div class="trd-det" aria-live="polite"></div>' + (T.note ? '<p class="fine">' + T.note + '</p>' : '');
    function show(i) {
      cur = i;
      pressed($$('.trd-b', host), function (b) { return +b.dataset.i === i; });
      $$('.trd-col', host).forEach(function (r) { r.classList.toggle('on', +r.getAttribute('data-i') === i); });
      var m = (T.marks || []).filter(function (x) { return x.i === i; })[0];
      $('.trd-det', host).innerHTML = '<div class="trd-vals"><b>' + esc(T.labels[i]) + '</b>' + T.series.map(function (s) { var v = s.vals[i]; return '<span style="--c:' + s.color + '"><small>' + esc(s.label) + '</small><b>' + (v == null ? '—' : v) + '</b>' + (s.unit ? '<em>' + esc(s.unit) + '</em>' : '') + '</span>'; }).join('') + '</div>' +
        (m ? '<p class="trd-m" style="' + sevVars(m.sev) + '">' + icon('warn') + '<span><b>' + esc(m.title) + '</b> ' + m.text + '</span></p>' : '');
    }
    $$('.trd-b', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(cur);
  }

  /* ------------------------------------------------------------ site: tap the landmark on a chest diagram */
  function chestSVG(side) {
    var r = side !== 'left';           // lines on the patient's right = viewer's left
    var ribs = '';
    [[2, 70], [3, 98], [4, 126], [5, 154], [6, 182]].forEach(function (rb) {
      var y = rb[1];
      ribs += '<path class="nds-rib" d="M176 ' + (y - 8) + ' C150 ' + (y - 4) + ' 104 ' + (y + 2) + ' 62 ' + (y + 20) + '"/><path class="nds-rib" d="M184 ' + (y - 8) + ' C210 ' + (y - 4) + ' 256 ' + (y + 2) + ' 298 ' + (y + 20) + '"/>';
      ribs += '<text class="nds-rl" x="' + (r ? 66 : 294) + '" y="' + (y + 14) + '" text-anchor="' + (r ? 'end' : 'start') + '">' + rb[0] + '</text>';
    });
    var mcl = r ? 118 : 242, aal = r ? 76 : 284, mal = r ? 54 : 306;
    return '<svg class="nds-svg" viewBox="0 0 360 300" role="img" aria-label="Front of the chest: clavicles, ribs 2 to 6, sternum, nipples, and the midclavicular, anterior axillary and midaxillary lines on the patient\'s ' + (r ? 'right' : 'left') + ' side">' +
      '<path class="nds-body" d="M40 300 C34 220 30 140 44 70 C56 40 100 30 140 26 L220 26 C260 30 304 40 316 70 C330 140 326 220 320 300Z"/>' +
      '<path class="nds-arm" d="M44 70 C30 110 22 180 18 300M316 70 C330 110 338 180 342 300"/>' +
      '<path class="nds-clav" d="M172 46 C140 40 104 42 70 52M188 46 C220 40 256 42 290 52"/>' + ribs +
      '<rect class="nds-st" x="170" y="44" width="20" height="150" rx="8"/>' +
      '<circle class="nds-nip" cx="112" cy="168" r="5"/><circle class="nds-nip" cx="248" cy="168" r="5"/>' +
      '<path class="nds-line" d="M' + mcl + ' 40V260"/><path class="nds-line" d="M' + aal + ' 60V270"/><path class="nds-line nds-mal" d="M' + mal + ' 70V280"/>' +
      '<text class="nds-ll" x="' + mcl + '" y="276" text-anchor="middle">MCL</text><text class="nds-ll" x="' + aal + '" y="286" text-anchor="middle">AAL</text><text class="nds-ll" x="' + mal + '" y="296" text-anchor="middle">MAL</text>' +
      '<text class="nds-side" x="' + (r ? 92 : 268) + '" y="22" text-anchor="middle">patient\'s ' + (r ? 'RIGHT' : 'LEFT') + '</text></svg>';
  }
  function Site(host, data) {
    var Sd = data.site, found = {}, need = Sd.need || Sd.spots.filter(function (s) { return s.ok; }).length;
    host.classList.add('nds', 'card');
    host.innerHTML = '<div class="qz-top"><h3 class="eyebrow">' + icon(Sd.icon || 'needle') + ' ' + esc(Sd.title || 'Find the spot') + '</h3><span class="qz-score nds-score" aria-live="polite"></span></div>' +
      '<p class="nds-p">' + Sd.prompt + '</p><div class="nds-grid"><div class="nds-fig">' + (Sd.fig || chestSVG(Sd.side)) +
      Sd.spots.map(function (s) { return '<button type="button" class="nds-s" data-id="' + esc(s.id) + '" style="left:' + s.x + '%;top:' + s.y + '%" aria-label="' + esc(s.label) + '"><span aria-hidden="true">' + esc(s.id.toUpperCase()) + '</span></button>'; }).join('') +
      '</div><div class="nds-out" aria-live="polite"><p class="nds-hint">' + icon('hand') + ' Tap a lettered spot.</p></div></div>';
    function score() { var k = Object.keys(found).length; $('.nds-score', host).textContent = k + ' / ' + need + ' found'; return k; }
    $$('.nds-s', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var s = find(Sd.spots, b.dataset.id);
        b.classList.add(s.ok ? 'ok' : 'no'); $$('.nds-s', host).forEach(function (x) { x.classList.toggle('cur', x === b); });
        if (s.ok) found[s.id] = 1;
        var k = score();
        $('.nds-out', host).innerHTML = '<p class="fb ' + (s.ok ? 'fb-ok' : 'fb-no') + '">' + icon(s.ok ? 'check' : 'x') + '<span><b>' + esc(s.label) + ':</b> ' + s.why + '</span></p>' +
          (k >= need && Sd.done ? '<p class="nds-done">' + icon('star') + '<span>' + Sd.done + '</span></p>' : '');
      });
    });
    score();
  }

  /* ------------------------------------------------------------ spot: "which one is it?" case game */
  function Spot(host, data) {
    var Q = data.spot, Lb = Object.assign({ it: 'It\'s ', right: 'Right: ', next: 'Next patient', again: 'Play again', done: 'Done', perfect: 'perfect: you can spot every obstruction.', retry: 'right. Replay to lock it in.' }, Q.labels || {}), order = [], k = 0, score = 0, n = 0;
    host.classList.add('spt', 'card');
    function start() { order = shuffle(Q.cases.map(function (c, i) { return i; })); k = 0; score = 0; n = 0; show(false); }
    function show(focus) {
      if (k >= order.length) {
        host.innerHTML = '<div class="qz-top"><h3 class="eyebrow spt-h" tabindex="-1">' + icon('target') + ' ' + esc(Q.title || 'Which one is it?') + '</h3><span class="qz-score">' + score + ' / ' + n + '</span></div>' +
          '<p class="spt-end"><b>' + score + ' / ' + n + '</b> ' + esc(score === n ? Lb.perfect : Lb.retry) + '</p><div class="qz-nav"><button type="button" class="btn spt-again">' + icon('refresh') + esc(Lb.again) + '</button></div>';
        $('.spt-again', host).addEventListener('click', function () { start(); $('.spt-h', host).focus({ preventScroll: true }); });
        if (focus) $('.spt-h', host).focus({ preventScroll: true });
        return;
      }
      var ci = order[k], c = Q.cases[ci];
      host.innerHTML = '<div class="qz-top"><h3 class="eyebrow spt-h" tabindex="-1">' + icon('target') + ' ' + esc(Q.title || 'Which one is it?') + ' <span class="spt-n">' + (k + 1) + ' / ' + order.length + '</span></h3><span class="qz-score"><span class="sr-only">Score </span>' + score + ' / ' + n + '</span></div>' +
        (Q.prompt ? '<p class="spt-p">' + esc(Q.prompt) + '</p>' : '') + (c.fig ? '<div class="spt-fig">' + c.fig + '</div>' : '') + '<ul class="spt-clues" data-c="' + ci + '">' + c.clues.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
        '<div class="spt-opts' + (Q.cols ? ' spt-cols" style="--spt-c:' + (+Q.cols) : '') + '" role="group" aria-label="Choose">' + Q.options.map(function (o) { return '<button type="button" class="qz-o spt-o" data-id="' + esc(o.id) + '" style="' + sevVars(o.sev || 'info') + '">' + (o.icon ? icon(o.icon) : '') + '<span>' + esc(o.label) + '</span></button>'; }).join('') + '</div>' +
        '<div class="qz-fb" aria-live="polite"></div><div class="qz-nav"></div>';
      if (focus) $('.spt-h', host).focus({ preventScroll: true });
      $$('.spt-o', host).forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = b.dataset.id === c.answer, ans = find(Q.options, c.answer); n++; if (ok) score++;
          $$('.spt-o', host).forEach(function (x) { x.disabled = true; x.classList.add('done'); if (x.dataset.id === c.answer) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
          $('.qz-score', host).innerHTML = '<span class="sr-only">Score </span>' + score + ' / ' + n;
          $('.qz-fb', host).innerHTML = '<p class="fb ' + (ok ? 'fb-ok' : 'fb-no') + '">' + icon(ok ? 'check' : 'x') + '<span><b>' + (ok ? Lb.right : Lb.it) + esc(ans.label) + '.</b> ' + c.why + '</span></p>';
          $('.qz-nav', host).innerHTML = '<button type="button" class="btn spt-next">' + esc(k + 1 >= order.length ? Lb.done : Lb.next) + icon('right') + '</button>';
          var nb = $('.spt-next', host); nb.addEventListener('click', function () { k++; show(true); }); nb.focus({ preventScroll: true });
        });
      });
    }
    start();
  }

  /* ------------------------------------------------------------ vis 'obst': lungs + heart schematic for classify cards */
  function obstSVG(v) {
    var k = v.kind || 'normal';
    var lungR = k === 'ptx' ? 'M64 40 C52 44 46 62 48 82 C50 96 58 100 66 96 C72 88 72 60 64 40Z' : 'M70 22 C44 24 26 54 26 88 C26 112 38 122 54 120 C66 118 72 104 72 88 Z';
    var shift = k === 'ptx' ? 14 : 0;
    var heart = '<g transform="translate(' + shift + ' 0)">' +
      (k === 'tamponade' ? '<ellipse class="ob-fl" cx="86" cy="98" rx="30" ry="27"/>' : '') +
      '<ellipse class="ob-peri" cx="86" cy="98" rx="' + (k === 'tamponade' ? 30 : 22) + '" ry="' + (k === 'tamponade' ? 27 : 21) + '"/>' +
      '<path class="ob-rv' + (k === 'pe' ? ' big' : '') + '" d="' + (k === 'pe' ? 'M86 78 C66 80 58 92 60 104 C62 116 74 120 86 118 C82 108 82 90 86 78Z' : k === 'tamponade' ? 'M86 84 C78 86 74 94 75 102 C76 110 80 113 86 113 C84 104 84 92 86 84Z' : 'M86 80 C72 82 66 92 67 102 C68 112 76 117 86 117 C83 106 83 92 86 80Z') + '"/>' +
      '<path class="ob-lv" d="' + (k === 'pe' ? 'M88 80 C100 80 108 90 107 101 C106 112 98 118 90 118 C94 108 94 92 88 80Z' : 'M88 80 C102 80 110 90 109 101 C108 112 100 118 90 118 C86 106 86 92 88 80Z') + '"/>' +
      '<text x="' + (k === 'pe' ? 73 : 77) + '" y="103" class="ob-k">RV</text><text x="98" y="103" class="ob-k">LV</text></g>';
    var pa = '<path class="ob-pa" d="M' + (84 + shift) + ' 78 C' + (84 + shift) + ' 62 ' + (92 + shift) + ' 56 104 56 M' + (104) + ' 56 C116 56 122 60 126 66 M104 56 C88 54 80 58 74 64"/>' + (k === 'pe' ? '<circle class="ob-clot" cx="104" cy="56" r="7"/>' : '');
    var trach = '<path class="ob-tr" d="M' + (90 + shift * 0.6) + ' 4 L' + (90 + shift * 0.4) + ' 36"/>';
    var air = k === 'ptx' ? '<path class="ob-air" d="M70 22 C44 24 26 54 26 88 C26 112 38 122 54 120 C58 112 50 96 48 82 C46 62 52 44 64 40Z"/><text x="36" y="70" class="ob-k ob-aw">air</text><path class="ob-arw" d="M104 66 l14 0 m-5 -4 l5 4 l-5 4"/>' : '';
    var lab = { normal: 'Normal: lungs expanded, heart free', tamponade: 'Tamponade: fluid in the pericardium squeezes the heart', ptx: 'Tension pneumothorax: trapped air collapses the lung and shifts the heart and trachea away', pe: 'Massive PE: clot in the pulmonary artery; the RV dilates and bows the septum into the LV' }[k] || k;
    return '<svg class="cl-svg ob-svg" viewBox="0 0 180 140" role="img" aria-label="' + esc(lab + (v.note ? ', ' + v.note : '')) + '">' +
      '<path class="ob-lung" d="' + lungR + '"/><path class="ob-lung" d="M110 22 C136 24 154 54 154 88 C154 112 142 122 126 120 C114 118 108 104 108 88 Z"/>' + air + trach + pa + heart +
      (k === 'tamponade' ? '<text x="' + 86 + '" y="136" text-anchor="middle" class="ob-k ob-fk">fluid</text>' : '') +
      (k === 'pe' ? '<text x="116" y="48" class="ob-k ob-ck">clot</text>' : '') + '</svg>';
  }
  if (CU.addVis) CU.addVis('obst', obstSVG);

  S.register('pulsus', Pulsus, 'pulsus');
  S.register('trend', Trend, 'trend');
  S.register('site', Site, 'site');
  S.register('spot', Spot, 'spot');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 4 (added for distributive shock; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   receptors { intro? (html), note? (html), receptors:[{id, label (e.g. 'α₁'), where (text), effect (html), icon?, color?}],
 *               effects?:[{key, label}] (default HR, SVR, CO, MAP), drugs:[{id, label, short?, sub?, tag?, dose (html),
 *                 hits:{<receptor id>: 0–3 (strength)}, fx:{<effect key>: -2..2 (↓↓ … ↑↑), or 'var'}, text (html),
 *                 use?:[html], watch?:[html]}],
 *               ladder?:{title, note? (html), steps:[{drug? (drug id; tapping selects it), label, when (html)}]},
 *               labels?:{pick, compare, use, watch, ladder} }
 *               Vasopressor / inotrope receptor explorer: tap a drug → its receptors light up (0–3 pips) and the
 *               HR / SVR / CO / MAP arrows change; "Compare all" = drug × receptor table; optional escalation ladder.
 *   criteria  { title?, intro? (html), items:[{id, label, sub?, icon?}], results:[{need:[item ids] (all must be on),
 *                 label, sev, text (html)}] (checked in order: put the most specific first), none:{label, sev, text},
 *               tiers?:[result labels in display order] (the staircase; default = results reversed),
 *               presets?:[{label, on:[item ids]}] }
 *               Definition checker: toggle findings → the matching definition lights up (e.g. infection → sepsis → septic shock).
 *   classify / devices / repair: new picture type vis:{type:'vessel', kind:'normal'|'septic'|'anaph'|'neuro', note?}
 *               (a small artery: width = tone, gaps + dots = capillary leak, bacteria / allergen / cut sympathetic nerve).
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars;
  var icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  var ARR = { '-2': ['↓↓', 'falls a lot', 'dn2'], '-1': ['↓', 'falls', 'dn'], '0': ['↔', 'little change', 'nl'], '1': ['↑', 'rises', 'up'], '2': ['↑↑', 'rises a lot', 'up2'], 'var': ['↕', 'variable', 'var'] };
  function arrow(v) { return ARR[String(v == null ? 0 : v)] || ARR['0']; }
  function pips(n) { var s = ''; for (var i = 1; i <= 3; i++) s += '<i class="' + (i <= n ? 'on' : '') + '"></i>'; return '<span class="rx-pips" aria-hidden="true">' + s + '</span>'; }
  var STR = ['none', 'weak', 'moderate', 'strong'];

  /* ------------------------------------------------------------ receptors: vasopressor receptor explorer */
  function Receptors(host, data) {
    var R = data.receptors, Lb = Object.assign({ pick: 'Pick a drug', compare: 'Compare all', use: 'Use it for', watch: 'Watch', ladder: 'Escalation' }, R.labels || {});
    var FX = R.effects || [{ key: 'hr', label: 'HR' }, { key: 'svr', label: 'SVR' }, { key: 'co', label: 'CO' }, { key: 'map', label: 'MAP' }];
    var cur = R.drugs[0].id, cmp = false, step = -1;
    host.classList.add('rx');
    host.innerHTML = (R.intro ? '<p class="rx-intro">' + R.intro + '</p>' : '') +
      '<div class="spec-top"><div class="seg rx-drugs" role="group" aria-label="' + esc(Lb.pick) + '">' + R.drugs.map(function (d) {
        return '<button type="button" class="seg-b" data-id="' + esc(d.id) + '"><b>' + esc(d.short || d.label) + '</b>' + (d.sub ? '<small>' + esc(d.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div><button type="button" class="chip-b rx-cmp" aria-pressed="false">' + icon('grid') + esc(Lb.compare) + '</button></div>' +
      '<div class="rx-body"></div>' +
      (R.ladder ? '<div class="card rx-lad"><span class="eyebrow">' + icon('right') + ' ' + esc(R.ladder.title || Lb.ladder) + '</span><ol class="rx-steps">' + R.ladder.steps.map(function (s, i) {
        return '<li><button type="button" class="rx-st" data-i="' + i + '" aria-pressed="false"><span class="rx-sn">' + (i + 1) + '</span><b>' + esc(s.label) + '</b></button></li>';
      }).join('') + '</ol><p class="rx-when" aria-live="polite"></p>' + (R.ladder.note ? '<p class="fine">' + R.ladder.note + '</p>' : '') + '</div>' : '') +
      (R.note ? '<p class="fine rx-note">' + R.note + '</p>' : '');
    var body = $('.rx-body', host);
    function one() {
      var d = find(R.drugs, cur);
      return '<div class="card rx-card"><div class="rx-grid"><div class="rx-recs" role="list" aria-label="Receptors">' + R.receptors.map(function (r) {
        var n = (d.hits && d.hits[r.id]) || 0;
        return '<div role="listitem" class="rx-r rx-l' + n + '" style="--rc:' + esc(r.color || '#1565c0') + '"><span class="rx-rh">' + (r.icon ? icon(r.icon) : '') + '<b>' + esc(r.label) + '</b>' + pips(n) +
          '<span class="sr-only">: ' + STR[n] + '</span></span><small>' + esc(r.where) + '</small><span class="rx-re">' + r.effect + '</span></div>';
      }).join('') + '</div><div class="rx-side"><div class="rx-fx" role="list" aria-label="Effects">' + FX.map(function (f) {
        var a = arrow(d.fx && d.fx[f.key]);
        return '<div role="listitem" class="rx-f rx-' + a[2] + '"><span>' + esc(f.label) + '</span><b aria-hidden="true">' + a[0] + '</b><span class="sr-only">' + a[1] + '</span></div>';
      }).join('') + '</div><h3 class="rx-h">' + esc(d.label) + (d.tag ? ' <span class="rx-tag">' + esc(d.tag) + '</span>' : '') + '</h3><p class="rx-dose">' + icon('syringe') + '<span>' + d.dose + '</span></p><p class="rx-tx">' + d.text + '</p>' +
        (d.use ? '<p class="rx-l">' + icon('check') + ' ' + esc(Lb.use) + '</p><ul>' + d.use.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
        (d.watch ? '<p class="rx-l rx-lw">' + icon('eye') + ' ' + esc(Lb.watch) + '</p><ul>' + d.watch.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
        '</div></div></div>';
    }
    function table() {
      return '<div class="card rx-cmpt"><div class="tbl-wrap"><table><thead><tr><th scope="col">Drug</th>' + R.receptors.map(function (r) { return '<th scope="col">' + esc(r.label) + '</th>'; }).join('') +
        FX.map(function (f) { return '<th scope="col" class="rx-thf">' + esc(f.label) + '</th>'; }).join('') + '</tr></thead><tbody>' + R.drugs.map(function (d) {
          return '<tr><th scope="row">' + esc(d.label) + '</th>' + R.receptors.map(function (r) { var n = (d.hits && d.hits[r.id]) || 0; return '<td class="rx-c' + n + '">' + pips(n) + '<span class="sr-only">' + STR[n] + '</span></td>'; }).join('') +
            FX.map(function (f) { var a = arrow(d.fx && d.fx[f.key]); return '<td class="rx-f rx-' + a[2] + '"><b aria-hidden="true">' + a[0] + '</b><span class="sr-only">' + a[1] + '</span></td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div></div>';
    }
    function render() {
      pressed($$('.rx-drugs .seg-b', host), function (b) { return !cmp && b.dataset.id === cur; });
      $('.rx-cmp', host).setAttribute('aria-pressed', cmp ? 'true' : 'false');
      body.innerHTML = cmp ? table() : one();
      host.setAttribute('data-drug', cmp ? '' : cur);
      if (R.ladder) {
        pressed($$('.rx-st', host), function (b) { return +b.dataset.i === step; });
        var s = R.ladder.steps[step];
        $('.rx-when', host).innerHTML = s ? '<b>' + esc(s.label) + ':</b> ' + s.when : 'Tap a step.';
      }
    }
    $$('.rx-drugs .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; cmp = false; step = -1; render(); }); });
    $('.rx-cmp', host).addEventListener('click', function () { cmp = !cmp; render(); });
    $$('.rx-st', host).forEach(function (b) {
      b.addEventListener('click', function () {
        step = +b.dataset.i; var s = R.ladder.steps[step];
        if (s.drug && find(R.drugs, s.drug)) { cur = s.drug; cmp = false; }
        render();
      });
    });
    render();
  }

  /* ------------------------------------------------------------ criteria: definition checker (toggle findings → definition) */
  function Criteria(host, data) {
    var C = data.criteria, on = {};
    var tiers = C.tiers || [C.none.label].concat(C.results.map(function (r) { return r.label; }).reverse());
    host.classList.add('crit', 'card');
    host.innerHTML = (C.title ? '<h3 class="crit-h">' + icon('list') + esc(C.title) + '</h3>' : '') + (C.intro ? '<p class="crit-i">' + C.intro + '</p>' : '') +
      (C.presets ? '<div class="crit-pre" role="group" aria-label="Example patients"><span class="eyebrow">Try a patient</span>' + C.presets.map(function (p, i) { return '<button type="button" class="chip-b chip-sm" data-p="' + i + '" aria-pressed="false">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="crit-g" role="group" aria-label="Findings">' + C.items.map(function (it) {
        return '<button type="button" class="crit-b" data-id="' + esc(it.id) + '" aria-pressed="false"><span class="crit-x" aria-hidden="true">' + icon('check') + '</span>' + (it.icon ? icon(it.icon) : '') + '<span><b>' + esc(it.label) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</span></button>';
      }).join('') + '</div><ol class="crit-tiers" aria-hidden="true">' + tiers.map(function (t) { return '<li data-t="' + esc(t) + '">' + esc(t) + '</li>'; }).join('') + '</ol><div class="crit-out" aria-live="polite"></div>';
    function result() {
      for (var i = 0; i < C.results.length; i++) { var r = C.results[i]; if (r.need.every(function (k) { return on[k]; })) return r; }
      return C.none;
    }
    function paint() {
      pressed($$('.crit-b', host), function (b) { return !!on[b.dataset.id]; });
      var r = result();
      $$('.crit-tiers li', host).forEach(function (li) { li.classList.toggle('on', li.getAttribute('data-t') === r.label); });
      $('.crit-out', host).innerHTML = '<div class="crit-r" style="' + sevVars(r.sev || 'info') + '"><b>' + esc(r.label) + '</b><p>' + r.text + '</p></div>';
      host.setAttribute('data-result', r.label);
    }
    $$('.crit-b', host).forEach(function (b) { b.addEventListener('click', function () { on[b.dataset.id] = !on[b.dataset.id]; pressed($$('.crit-pre .chip-b', host), function () { return false; }); paint(); }); });
    $$('.crit-pre .chip-b', host).forEach(function (b) {
      b.addEventListener('click', function () {
        on = {}; C.presets[+b.dataset.p].on.forEach(function (k) { on[k] = true; });
        pressed($$('.crit-pre .chip-b', host), function (x) { return x === b; }); paint();
      });
    });
    paint();
  }

  /* ------------------------------------------------------------ vis 'vessel': a small artery for classify cards */
  function vesselSVG(v) {
    var k = v.kind || 'normal', wide = k !== 'normal', leak = k === 'septic' || k === 'anaph';
    var h = wide ? 30 : 18, y1 = 70 - h, y2 = 70 + h;
    var wall = 'M10 ' + y1 + ' H170 M10 ' + y2 + ' H170';
    var gaps = leak ? '<path class="vs-gap" d="M52 ' + y2 + ' h8 M98 ' + y2 + ' h8 M128 ' + y1 + ' h8 M74 ' + y1 + ' h8"/>' : '';
    var cells = '', drops = '';
    [24, 46, 68, 90, 112, 134, 156].forEach(function (x, i) { cells += '<ellipse class="vs-rbc" cx="' + x + '" cy="' + (70 + (i % 2 ? 6 : -6) * (wide ? 1.6 : 0.7)) + '" rx="7" ry="4.5"/>'; });
    if (leak) [[56, y2 + 10], [60, y2 + 20], [102, y2 + 12], [104, y2 + 24], [132, y1 - 10], [78, y1 - 12], [80, y1 - 22]].forEach(function (p) { drops += '<circle class="vs-leak" cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>'; });
    var extra = '';
    if (k === 'septic') extra = '<g class="vs-bug"><rect x="22" y="' + (y1 + 6) + '" width="14" height="6" rx="3"/><rect x="140" y="' + (y2 - 12) + '" width="14" height="6" rx="3" transform="rotate(20 147 ' + (y2 - 9) + ')"/></g>';
    if (k === 'anaph') extra = '<g class="vs-mast"><circle cx="30" cy="' + (y2 + 20) + '" r="10"/><circle cx="26" cy="' + (y2 + 17) + '" r="2"/><circle cx="33" cy="' + (y2 + 22) + '" r="2"/><circle cx="29" cy="' + (y2 + 25) + '" r="2"/><path d="M40 ' + (y2 + 16) + ' l10 -6 M40 ' + (y2 + 22) + ' l12 0"/></g>';
    if (k === 'neuro') extra = '<g class="vs-nerve"><path d="M10 12 H70"/><path class="vs-cut" d="M70 6 l8 12 M78 6 l-8 12"/><path class="vs-off" d="M80 12 H170"/></g>';
    var lab = { normal: 'Normal artery: normal tone, no leak', septic: 'Septic: inflammation dilates the artery and makes it leak; bacteria in the blood', anaph: 'Anaphylactic: mast cells release histamine; the artery dilates and leaks fast', neuro: 'Neurogenic: the sympathetic nerve signal is cut; the artery dilates but does not leak' }[k] || k;
    return '<svg class="cl-svg vs-svg vs-' + esc(k) + '" viewBox="0 0 180 140" role="img" aria-label="' + esc(lab + (v.note ? ', ' + v.note : '')) + '">' +
      '<rect class="vs-lumen" x="10" y="' + y1 + '" width="160" height="' + (2 * h) + '"/>' + cells + '<path class="vs-wall" d="' + wall + '"/>' + gaps + drops + extra +
      (k === 'neuro' ? '<text x="40" y="34" class="vs-k">SNS signal</text>' : '') + (leak ? '<text x="112" y="' + (y2 + 30 > 136 ? 136 : y2 + 30) + '" class="vs-k">leak</text>' : '') + '</svg>';
  }
  if (CU.addVis) CU.addVis('vessel', vesselSVG);

  S.register('receptors', Receptors, 'receptors');
  S.register('criteria', Criteria, 'criteria');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 5 (added for dysrhythmias; generic, backward-compatible). Same loading rules as above.
 *
 * RHYTHM LIBRARY  CardioUI.rhythm — procedural ECG (lead II, mV; 25 mm/s, 10 mm/mV on strips). Every rhythm is a
 *   repeating schedule of P waves, QRS-T complexes, pacer spikes and/or a continuous baseline (fibrillatory /
 *   flutter / VF / torsades), so strips loop seamlessly and the bedside monitor can show it.
 *   ids: nsr, sbrady, stach, sarr, pac, afib, flutter, svt, mat, wap, junc, ajunc, avb1, wenck, mobitz2, chb3, pvc,
 *        bigem, idio, aivr, vtm, tdp, vfib, asystole, pea, apace, vpace, dpace, ftc, fts (undersensing),
 *        ovs (oversensing / failure to pace), tcp (transcutaneous, capture), tcpnc (transcutaneous, no capture),
 *        (added for EKG for nurses, part 12) artif (sinus with motion / tremor artifact that can mimic VF),
 *        (added for conduction defects) lqt (sinus with a long QT; strip opts.qt / sched qt = QT in s), wpw (short PR + delta
 *        wave), pafib (pre-excited AF: irregular, wide, very fast), tdprun (long QT, short–long–short, R-on-T PVC → self-
 *        terminating torsades), brug (Brugada type 1 pattern as seen in V1).
 *   API: rhythm.sched(id, rate?, qt?) -> {P (loop s), ev:[...], cont?}, rhythm.sample(sched, t) -> mV,
 *        rhythm.strip(id | sched, opts?) -> svg html  (opts: {rate, sec (6), h (mm, 30), anim (scroll), marks (sync
 *          triangles on R waves), cls, label (aria), over (extra svg in mm units), from (start s), qt (s, for 'lqt')}),
 *        rhythm.qrs(sched) -> [{t, perf, k}] (QRS onsets), rhythm.ps(sched) -> [{t}] (P onsets),
 *        rhythm.morph(m) -> sched and rhythm.morphAt(anchors, value) -> m (part 12: shape-parameter strips, e.g. electrolytes),
 *        rhythm.pacer(o) -> sched (VVI pacing model: {rate, output, thr, sens, rAmp?, tAmp?, noise?, miss?, off?,
 *          under:'mobitz'|'chb'|'sinus'})
 *   Every library rhythm is also registered as a bedside-monitor rhythm (ShockUI.addRhythm): vitals.rhythm = id
 *   (the monitor's own built-ins 'sinus', 'vf', 'vt', 'pvt', 'chb', 'chbw', 'asys' are unchanged).
 *
 * DATA FORMAT  (? = optional)
 *   strips    { intro? (html), groups:[{id, label, sev?}], items:[{id, rhythm (library id), rate?, name, short?, group, sev,
 *                 crit:{rate, reg, p, pr, qrs} (criteria chips), look (html), stable:[html], unstable:[html],
 *                 stableLabel?, unstableLabel? (e.g. 'Pulse' / 'No pulse'), meds?:[text], note? (html), game? (false = not
 *                 in the game)}],
 *               game?:{title?, prompt?, rounds? (default 10)}, labels?:{...},
 *               (part 12, optional) only?:'game' (just the game card), items[].see?:[html] ("What you see" bullets),
 *               items[].danger?:{label, sev} (badge), items[].weight? (game frequency, default 1), items[].first? (html: shown
 *               after each game answer, e.g. the nurse's first action) }
 *               Rhythm-strip explorer: group chips → rhythm chips → animated 6-s strip + criteria + stable/unstable
 *               actions + meds; "Name that rhythm" game (random strip, 4 choices, streak).
 *   conduction { intro? (html), waves:[{id:'p'|'pr'|'qrs'|'st'|'t'|'qt', label, norm, text (html), parts:[part ids]}],
 *                parts:{sa, atria, av, his, bb, purk, vent: label} }  Conduction system synced to a live ECG beat;
 *                tap a wave / interval to measure it (calipers) and light up where it comes from.
 *   rtools    { rate?:{strips:[{rhythm, rate?, label}], note? (html)},
 *               steps?:{examples:[{rhythm, rate?, label, name, notes:{rate, reg, p, pr, qrs} (html)}]},
 *               qtc?:{...one ShockUI 'calc' tab (assets/cardio/cardio.js part 2)} }
 *               Tabs: 6-second rate method, 5-step interpretation (auto overlays from the schedule), QTc calculator.
 *   acls      { tabs:[{id, label, sub?, icon?, sev?, start (node id), hts? (true = show data.acls.hts under it),
 *                 nodes:{<id>:{title, text? (html), sev?, opts?:[{label, to, sev?}], do?:[html], drugs?:[{name, dose (html)}],
 *                 note? (html)}}}],
 *               hts?:{title?, items:[{id, label, group:'H'|'T', clue (html), fix (html)}]} }
 *               Tappable ACLS flowcharts: each answer reveals the next box (path kept as a mini flowchart).
 *   shocks    { modes:[{id, label, sub?, sev?, rhythm, rate?, needSync (bool), after (rhythm id), afterRate?,
 *                 rows:[{label, html}], ok (html), noSync? (html: shock pressed with SYNC on but no R waves),
 *                 rOnT? (html: unsynchronized shock on a T wave)}],
 *               safety?:[html] (the "clear" chant / checks), pads?:[{id, label, text (html)}] }
 *               Defibrillator trainer: SYNC → Charge → Clear → Shock, sync markers on R waves, R-on-T demo, pad positions.
 *   pacer     { gen?:{intro? (html), thr (mA), under?, rates:[..], outputs:[..], sens:[..], start:{rate, output, sens},
 *                 texts:{ok, ftc, under, over, async? } (html)},
 *               cases?:[{id, label?, set:{rate, output, sens}, thr?, under?, problem (problem id), fix (fix id), why (html)}],
 *               problems?:[{id, label}], fixes?:[{id, label}],
 *               tcp?:{thr (mA), rate, steps:[html], pulse:{carotid (html), femoral (html)}},
 *               nbg?:{letters:[{pos, label, opts:[{k, label}]}], presets:[{code, text (html)}]},
 *               icd?:[{icon?, label, text (html)}] }
 *               Pacing lab: temporary pulse generator (rate / output mA / sensitivity mV → live strip), malfunction
 *               troubleshooting game (problem + fix), transcutaneous pacing (mA to capture, femoral pulse), NBG code.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, reduced = U.reduced;
  var icon = S.icon;
  U.addIcons({
    paddle: '<rect x="3" y="7" width="7" height="11" rx="2"/><rect x="14" y="7" width="7" height="11" rx="2"/><path d="M6.5 7V4M17.5 7V4"/>',
    sync: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5"/>',
    pacer: '<rect x="3" y="6" width="10" height="12" rx="3"/><path d="M13 12h3l2-4 2 8 1-4h2"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function G(x, m, s) { var d = (x - m) / s; return Math.exp(-0.5 * d * d); }
  function AG(x, m, sl, sr) { var d = (x - m) / (x < m ? sl : sr); return Math.exp(-0.5 * d * d); }
  function rng(seed) { var a = (seed >>> 0) || 1; return function () { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; }
  var TAU = 2 * Math.PI;

  /* ------------------------------------------------------------ rhythm library */
  // QRS shapes, u = s from QRS onset (lead II)
  var QRS = {
    n: function (u) { return -0.08 * G(u, 0.012, 0.006) + 1.05 * G(u, 0.04, 0.0095) - 0.24 * G(u, 0.066, 0.008); },
    b: function (u) { return -0.06 * G(u, 0.012, 0.006) + 0.92 * G(u, 0.045, 0.012) - 0.34 * G(u, 0.1, 0.024); },
    v: function (u) { return 0.95 * G(u, 0.06, 0.027) - 0.4 * G(u, 0.135, 0.026); },
    vt: function (u) { return 0.9 * G(u, 0.07, 0.034) - 0.55 * G(u, 0.19, 0.042); },
    p: function (u) { return 0.3 * G(u, 0.035, 0.016) - 0.85 * G(u, 0.1, 0.03) + 0.08 * G(u, 0.165, 0.03); },
    tc: function (u) { return 0.45 * G(u, 0.05, 0.03) - 1.0 * G(u, 0.14, 0.04); },
    // pre-excited (WPW): slurred delta upstroke, then R; QRS ≈ 0.13 s
    d: function (u) { return 0.36 * AG(u, 0.052, 0.028, 0.014) + 0.92 * G(u, 0.082, 0.011) - 0.22 * G(u, 0.114, 0.011); },
    // fully pre-excited (pre-excited AF): broad slurred complex, QRS ≈ 0.16 s
    pd: function (u) { return 0.55 * AG(u, 0.07, 0.04, 0.022) + 0.7 * G(u, 0.105, 0.018) - 0.38 * G(u, 0.16, 0.022); },
    // Brugada type 1 as seen in V1: small r, S, high J point with a coved (convex) ST that slopes down into a negative T
    br: function (u) { return 0.22 * G(u, 0.022, 0.009) - 0.32 * G(u, 0.052, 0.012) + 0.34 * AG(u, 0.094, 0.012, 0.085); }
  };
  // T wave per shape: [amp, peak offset from QRS onset (null = from the QT rule), sigma left, sigma right]
  var TW = { n: [0.28, null, 0.05, 0.036], b: [-0.14, null, 0.05, 0.04], v: [-0.36, 0.33, 0.06, 0.05], vt: [0, 0.3, 0.05, 0.05], p: [0.3, 0.36, 0.06, 0.05], tc: [0.32, 0.4, 0.07, 0.06],
    d: [-0.08, null, 0.05, 0.04], pd: [-0.12, null, 0.05, 0.04], br: [-0.2, 0.3, 0.05, 0.05] };
  function regular(rate, P0) { var RR = 60 / rate, N = Math.max(1, Math.round(rate * (P0 || 6) / 60)); return { RR: RR, N: N, P: N * RR }; }
  function P_(ev, onset, a, w) { ev.push({ k: 'p', t: onset + 0.05 * (w || 1), a: a == null ? 0.15 : a, w: w || 1 }); }
  function Q_(ev, t, m, o) { ev.push(Object.assign({ k: 'q', t: t, m: m || 'n', a: 1, rr: 0.8, perf: true }, o || {})); }
  function SP(ev, t, a, ch) { ev.push({ k: 's', t: t, a: a || 1.4, ch: ch || 'v' }); }
  function normRR(list, P) { var s = list.reduce(function (x, y) { return x + y; }, 0); return list.map(function (x) { return x * P / s; }); }
  function fromRR(rrs, start, each) { var t = start; rrs.forEach(function (rr, i) { each(t, rr, i); t += rr; }); }
  function sinusLike(rate, pr, m, o) {
    var R = regular(rate), ev = [];
    for (var i = 0; i < R.N; i++) { var t = 0.2 + i * R.RR; if (pr) P_(ev, t - pr); Q_(ev, t, m, Object.assign({ rr: R.RR }, o || {})); }
    return { P: R.P, ev: ev };
  }
  function fib(t) { return (0.75 + 0.25 * Math.sin(TAU * t / 3)) * (0.045 * Math.sin(TAU * 37 / 6 * t) + 0.035 * Math.sin(TAU * 29 / 6 * t + 1.3) + 0.028 * Math.sin(TAU * 47 / 6 * t + 2.1) + 0.02 * Math.sin(TAU * 53 / 6 * t + 0.4)); }
  function saw(t) { var ph = (t / 0.2) % 1; if (ph < 0) ph += 1; return ph < 0.72 ? 0.07 - 0.3 * (ph / 0.72) : -0.23 + 0.3 * ((ph - 0.72) / 0.28); }
  function vfw(t) { return (0.62 + 0.28 * Math.sin(TAU * 0.5 * t + 0.5)) * (0.48 * Math.sin(TAU * 25 / 6 * t) + 0.3 * Math.sin(TAU * 19 / 6 * t + 1) + 0.2 * Math.sin(TAU * 33 / 6 * t + 2) + 0.12 * Math.sin(TAU * 41 / 6 * t + 0.4)); }
  function tdpw(t) { var A = 0.95 * Math.sin(TAU * t / 3), f = 4; return A * (Math.sin(TAU * f * t) + 0.35 * Math.sin(2 * TAU * f * t + 0.9)) * 0.8; }

  var LIB = {};
  function def(id, label, rate, build, o) { LIB[id] = Object.assign({ id: id, label: label, rate: rate, build: build }, o || {}); }
  def('nsr', 'Sinus rhythm', 80, function (r) { return sinusLike(r, 0.16); });
  def('sbrady', 'Sinus bradycardia', 50, function (r) { return sinusLike(r, 0.17); });
  def('stach', 'Sinus tachycardia', 120, function (r) { return sinusLike(r, 0.13, 'n', { ta: 0.24 }); });
  def('sarr', 'Sinus arrhythmia', 70, function (r) {
    var N = Math.max(3, Math.round(r / 10)), rr = [], ev = [], i;
    for (i = 0; i < N; i++) rr.push(1 + 0.3 * Math.sin(TAU * i / N));
    fromRR(normRR(rr, 6), 0.2, function (t, x) { P_(ev, t - 0.16); Q_(ev, t, 'n', { rr: x }); });
    return { P: 6, ev: ev };
  });
  def('pac', 'Sinus rhythm with PACs', 80, function () {
    var ev = [], rr = [0.78, 0.78, 0.5, 0.92, 0.78, 0.78, 0.5, 0.96];
    fromRR(rr, 0.2, function (t, x, i) {
      if (i === 3 || i === 7) { ev.push({ k: 'p', t: t - 0.14 + 0.04, a: 0.11, w: 0.75 }); ev.push({ k: 'p', t: t - 0.14 + 0.085, a: -0.05, w: 0.5 }); }
      else P_(ev, t - 0.16);
      Q_(ev, t, 'n', { rr: x });
    });
    return { P: 6, ev: ev };
  });
  def('afib', 'Atrial fibrillation', 100, function (r) {
    var N = Math.max(3, Math.round(r / 10)), R = rng(7 + N), rr = [], ev = [];
    for (var i = 0; i < N; i++) rr.push(0.55 + R() * 0.75);
    fromRR(normRR(rr, 6), 0.15, function (t, x) { Q_(ev, t, 'n', { rr: x, ta: 0.2 }); });
    return { P: 6, ev: ev, cont: fib };
  }, { irregular: true });
  def('flutter', 'Atrial flutter', 75, function (r) {
    var k = clamp(Math.round(300 / r), 2, 4), P = k === 3 ? 6 : 6.4, n = Math.round(P / 0.2), ev = [];
    for (var j = 0; j * k < n; j++) Q_(ev, j * k * 0.2 + 0.15, 'n', { rr: k * 0.2, ta: 0.1 });
    return { P: P, ev: ev, cont: saw };
  });
  def('svt', 'SVT (AVNRT)', 180, function (r) { return sinusLike(r, 0, 'n', { ta: 0.2 }); });
  def('mat', 'Multifocal atrial tachycardia', 110, function (r) {
    var N = Math.max(4, Math.round(r / 10)), R = rng(31), rr = [], ev = [], PA = [0.18, 0.07, -0.08, 0.13, 0.11], PW = [0.75, 1.2, 0.9, 1, 0.65];
    for (var i = 0; i < N; i++) rr.push(0.7 + R() * 0.6);
    fromRR(normRR(rr, 6), 0.25, function (t, x, j) { var m = j % 5, pr = 0.12 + ((j * 7) % 5) * 0.02; P_(ev, t - pr, PA[m], PW[m]); Q_(ev, t, 'n', { rr: x, ta: 0.22 }); });
    return { P: 6, ev: ev };
  }, { irregular: true });
  def('wap', 'Wandering atrial pacemaker', 70, function () {
    var ev = [], rr = [0.86, 0.9, 0.82, 0.88, 0.84, 0.9, 0.8], A = [0.16, 0.12, 0.07, 0.03, -0.05, 0.06, 0.12], PR = [0.18, 0.17, 0.15, 0.13, 0.12, 0.14, 0.17];
    fromRR(normRR(rr, 6), 0.25, function (t, x, i) { P_(ev, t - PR[i], A[i], 0.9); Q_(ev, t, 'n', { rr: x }); });
    return { P: 6, ev: ev };
  });
  def('junc', 'Junctional rhythm', 50, function (r) {
    var R = regular(r), ev = [];
    for (var i = 0; i < R.N; i++) { var t = 0.3 + i * R.RR; P_(ev, t - 0.11, -0.14, 0.9); Q_(ev, t, 'n', { rr: R.RR }); }
    return { P: R.P, ev: ev };
  });
  def('ajunc', 'Accelerated junctional', 80, function (r) {
    var R = regular(r), ev = [];
    for (var i = 0; i < R.N; i++) { var t = 0.2 + i * R.RR; Q_(ev, t, 'n', { rr: R.RR }); P_(ev, t + 0.13, -0.1, 0.8); }
    return { P: R.P, ev: ev };
  });
  def('avb1', 'First-degree AV block', 70, function (r) { return sinusLike(r, 0.3); });
  def('wenck', 'Second-degree type I (Wenckebach)', 60, function () {
    var ev = [], PRS = [0.18, 0.28, 0.35, null];
    for (var i = 0; i < 8; i++) { var p = 0.1 + i * 0.75, pr = PRS[i % 4]; P_(ev, p); if (pr) Q_(ev, p + pr, 'n', { rr: 0.9 }); }
    return { P: 6, ev: ev };
  });
  def('mobitz2', 'Second-degree type II (Mobitz II)', 60, function () {
    var ev = [];
    for (var i = 0; i < 8; i++) { var p = 0.1 + i * 0.75; P_(ev, p); if (i % 4 !== 3) Q_(ev, p + 0.18, 'b', { rr: 0.75 }); }
    return { P: 6, ev: ev };
  });
  def('chb3', 'Third-degree (complete) AV block', 40, function (r) {
    var ev = [], N = Math.max(1, Math.round(r * 12 / 60)), RR = 12 / N, i;
    // 18 P waves per 12 s (PP 0.667 s, atrial 90): RR / PP is never a whole number (40/min: 2.25; 34–35/min: 2.57),
    // so P waves truly march through (P-to-QRS varies beat to beat, some buried in QRS / T) instead of looking like
    // 2:1 block, and without a steady PR drift that could pass for Wenckebach.
    for (i = 0; i < 18; i++) P_(ev, 0.1 + i * 12 / 18, 0.2);
    for (i = 0; i < N; i++) Q_(ev, 0.55 + i * RR, 'v', { rr: RR, a: 0.9 });
    return { P: 12, ev: ev };
  }, { atrial: 90 });
  def('pvc', 'Sinus rhythm with a PVC', 80, function () {
    var ev = [], i;
    for (i = 0; i < 8; i++) {
      var t = 0.2 + i * 0.75;
      P_(ev, t - 0.16);
      if (i === 5) continue;                     // this sinus P is buried in the PVC: not conducted
      Q_(ev, t, 'n', { rr: 0.75 });
    }
    Q_(ev, 0.2 + 4 * 0.75 + 0.44, 'v', { rr: 0.44, pvc: true });
    return { P: 6, ev: ev };
  });
  def('bigem', 'Ventricular bigeminy', 80, function () {
    var ev = [];
    for (var i = 0; i < 8; i++) { var t = 0.2 + i * 0.75; P_(ev, t - 0.16); if (i % 2 === 0) { Q_(ev, t, 'n', { rr: 1.06 }); Q_(ev, t + 0.44, 'v', { rr: 0.44, pvc: true }); } }
    return { P: 6, ev: ev };
  });
  def('idio', 'Idioventricular rhythm', 30, function (r) { return sinusLike(r, 0, 'v'); });
  def('aivr', 'Accelerated idioventricular (AIVR)', 70, function (r) { return sinusLike(r, 0, 'v'); });
  def('vtm', 'Monomorphic VT', 170, function (r) { return sinusLike(r, 0, 'vt'); });
  def('tdp', 'Torsades de pointes', 240, function () { return { P: 6, ev: [], cont: tdpw }; }, { pulseless: false });
  def('vfib', 'Ventricular fibrillation', 0, function () { return { P: 6, ev: [], cont: vfw }; }, { pulseless: true });
  def('asystole', 'Asystole', 0, function () { return { P: 6, ev: [], cont: function (t) { return 0.012 * Math.sin(TAU * t / 3) + 0.006 * Math.sin(TAU * 7 * t / 6); } }; }, { pulseless: true });
  def('pea', 'PEA', 60, function (r) { var s = sinusLike(r, 0.18, 'n', { a: 0.75, perf: false }); return s; }, { pulseless: true });
  def('apace', 'Atrial paced (AAI)', 70, function (r) {
    var R = regular(r), ev = [];
    for (var i = 0; i < R.N; i++) { var s = 0.15 + i * R.RR; SP(ev, s, 1.1, 'a'); P_(ev, s + 0.02, 0.13, 1.1); Q_(ev, s + 0.2, 'n', { rr: R.RR }); }
    return { P: R.P, ev: ev };
  });
  def('vpace', 'Ventricular paced (VVI)', 70, function (r) {
    var R = regular(r), ev = [];
    for (var i = 0; i < R.N; i++) { var s = 0.2 + i * R.RR; SP(ev, s, 1.4); Q_(ev, s + 0.004, 'p', { rr: R.RR, paced: true }); }
    return { P: R.P, ev: ev };
  });
  def('dpace', 'Dual-chamber paced (DDD)', 70, function (r) {
    var R = regular(r), ev = [];
    for (var i = 0; i < R.N; i++) { var s = 0.15 + i * R.RR; SP(ev, s, 1.1, 'a'); P_(ev, s + 0.02, 0.12, 1.1); SP(ev, s + 0.17, 1.4); Q_(ev, s + 0.174, 'p', { rr: R.RR, paced: true }); }
    return { P: R.P, ev: ev };
  });
  // Paced rhythms with malfunctions come from the VVI model below.
  def('ftc', 'Failure to capture', 70, function () { return pacer({ rate: 70, output: 5, thr: 2, sens: 2, under: 'chb', miss: [2, 4, 5] }); });
  def('fts', 'Undersensing (failure to sense)', 60, function () { return pacer({ rate: 60, output: 5, thr: 1, sens: 20, under: 'sinus' }); });
  def('ovs', 'Oversensing (failure to pace)', 70, function () { return pacer({ rate: 70, output: 5, thr: 1, sens: 0.5, under: 'chb', noise: [[2.0, 3.6]] }); });
  def('tcp', 'Transcutaneous pacing: capture', 70, function (r) {
    var R = regular(r), ev = [], i;
    for (i = 0; i < 16; i++) P_(ev, 0.1 + i * 0.75);
    for (i = 0; i < R.N; i++) { var s = 0.25 + i * R.RR; SP(ev, s, 2.2, 't'); Q_(ev, s + 0.03, 'tc', { rr: R.RR, paced: true }); }
    return { P: R.N * R.RR, ev: ev.filter(function (e) { return e.t < R.N * R.RR; }) };
  });
  def('tcpnc', 'Transcutaneous pacing: no capture', 70, function () {
    var ev = [], i;
    for (i = 0; i < 16; i++) P_(ev, 0.1 + i * 0.75);
    for (i = 0; i < 14; i++) SP(ev, 0.25 + i * (60 / 70), 2.2, 't');
    for (i = 0; i < 7; i++) Q_(ev, 0.55 + i * 12 / 7, 'v', { rr: 12 / 7, a: 0.9 });
    return { P: 12, ev: ev.filter(function (e) { return e.t < 12; }) };
  });

  // --- added for conduction defects (generic): long QT, pre-excitation (WPW), pre-excited AF, R-on-T → torsades run, Brugada (V1)
  def('lqt', 'Sinus rhythm with a long QT', 75, function (r, qt) {
    return sinusLike(r, 0.16, 'n', { ta: 0.3, qt: Math.min(qt || 0.5, 60 / r * 0.88) });   // qt (s) is capped below the R-R
  });
  def('wpw', 'Sinus rhythm with pre-excitation (WPW)', 75, function (r) { return sinusLike(r, 0.1, 'd'); });
  def('pafib', 'Pre-excited atrial fibrillation (WPW)', 250, function (r) {
    var N = Math.max(6, Math.round(r / 10)), R = rng(91), rr = [], ev = [], i;
    for (i = 0; i < N; i++) rr.push(0.85 + R() * 0.6);
    fromRR(normRR(rr, 6), 0.12, function (t, x, j) { Q_(ev, t, j % 4 === 2 ? 'b' : (j % 3 ? 'pd' : 'd'), { rr: x, a: 0.55 + R() * 0.8, ta: 0.05 }); });
    return { P: 6, ev: ev, cont: function (t) { return fib(t) * 0.7; } };
  }, { irregular: true });
  def('tdprun', 'Long QT: R-on-T PVC → run of torsades', 75, function () {
    // sinus 75 with QT 0.50 s · PVC → compensatory pause (short–long) → longer QT → R-on-T PVC (short) → self-terminating torsades
    var ev = [];
    [[0.2, 0.5], [1.0, 0.5], [2.6, 0.56], [5.4, 0.5]].forEach(function (b, i) { P_(ev, b[0] - 0.16); Q_(ev, b[0], 'n', { rr: i === 2 ? 1.1 : 0.8, ta: i === 2 ? 0.36 : 0.3, qt: b[1] }); });
    P_(ev, 1.64);                                                     // sinus P hidden in the PVC: not conducted
    Q_(ev, 1.5, 'v', { rr: 0.5, pvc: true });
    Q_(ev, 3.07, 'v', { rr: 0.47, pvc: true, ta: 0 });                // lands on the peak of the long T wave
    return { P: 6, ev: ev, cont: function (t) {
      if (t < 3.24 || t > 5.1) return 0;
      var x = t - 3.24, env = Math.min(1, x / 0.12) * Math.min(1, (5.1 - t) / 0.18);
      return env * (0.5 + 0.5 * Math.cos(TAU * x / 1.15)) * Math.sin(TAU * 4.3 * x) * 1.1;
    } };
  });
  def('brug', 'Brugada type 1 pattern (V1)', 80, function (r) { return sinusLike(r, 0.16, 'br'); });

  // --- added for EKG for nurses (part 12; generic): motion / tremor artifact over sinus rhythm (QRS complexes keep marching through)
  def('artif', 'Sinus rhythm with motion artifact', 80, function (r) {
    var s = sinusLike(r, 0.16);
    s.cont = function (t) {
      if (t < 0.9 || t > 4.9) return 0;
      var env = Math.min(1, (t - 0.9) / 0.25) * Math.min(1, (4.9 - t) / 0.25);
      return env * (0.42 * Math.sin(TAU * 5.3 * t) + 0.3 * Math.sin(TAU * 7.9 * t + 1.1) + 0.2 * Math.sin(TAU * 3.1 * t + 2.3) + 0.12 * Math.sin(TAU * 11.7 * t + 0.5));
    };
    return s;
  });

  /* MORPH (part 12, generic): a sinus-based schedule from a few shape parameters, for strips that change shape with a slider
   * (e.g. potassium, calcium, magnesium). m = {rate (bpm), pa (P amp, mV), pw (P width ×), pr (s), qw (QRS width ×),
   *   ta (T amp, mV; − = inverted), tpk (T peak, s from QRS onset), tl, tr (T sigma left / right, s), ua (U wave amp, mV),
   *   st (ST shift, mV; − = depression), sine (0–1: blend into a sine wave), pvc (> 0.5: one PVC), tdp (> 0.5: a run of torsades)}.
   * morphAt(anchors:[{v, m}], value) interpolates m between anchors (sorted by v); missing keys take MORPH0 (normal sinus 75). */
  var MORPH0 = { rate: 75, pa: 0.15, pw: 1, pr: 0.16, qw: 1, ta: 0.28, tpk: 0.27, tl: 0.05, tr: 0.036, ua: 0, st: 0, sine: 0, pvc: 0, tdp: 0 };
  function morphAt(anchors, x) {
    var A = anchors.slice().sort(function (p, q) { return p.v - q.v; }), out = {};
    function full(m) { return Object.assign({}, MORPH0, m); }
    if (x <= A[0].v) return full(A[0].m);
    if (x >= A[A.length - 1].v) return full(A[A.length - 1].m);
    for (var i = 1; i < A.length; i++) if (x <= A[i].v) {
      var a = full(A[i - 1].m), b = full(A[i].m), f = (x - A[i - 1].v) / (A[i].v - A[i - 1].v);
      Object.keys(MORPH0).forEach(function (k) { out[k] = a[k] + (b[k] - a[k]) * f; });
      return out;
    }
    return full(A[A.length - 1].m);
  }
  function morph(m0) {
    var m = Object.assign({}, MORPH0, m0 || {}), rate = Math.max(20, m.rate), RR = 60 / rate, N = Math.max(2, Math.round(rate * 6 / 60)), P = N * RR, ev = [];
    var k = 1 - clamp(m.sine, 0, 1), qEnd = 0.085 * m.qw, tdp = m.tdp > 0.5, i;
    for (i = 0; i < N; i++) {
      var t = 0.3 + i * RR;
      if (tdp && t > 2.3 && t < 4.4) continue;                       // replaced by the torsades run
      if (m.pa > 0.005) P_(ev, t - m.pr, m.pa * k, m.pw);
      if (m.pvc > 0.5 && i === 2) { Q_(ev, t - RR * 0.42, 'v', { rr: RR * 0.6, pvc: true, a: k }); continue; }   // early PVC, then a pause
      Q_(ev, t, 'n', { rr: RR, a: k, qw: m.qw, tc: [m.ta * k, m.tpk, m.tl, m.tr], uw: m.ua ? [m.ua * k, m.tpk + 0.17, 0.045] : null, st: m.st ? [m.st * k, qEnd, m.tpk - 1.2 * m.tl] : null });
    }
    var sw = clamp(m.sine, 0, 1);
    return { P: P, ev: ev, morph: m, cont: function (t) {
      var v = 0;
      if (sw > 0) { var x = TAU * ((t - 0.3) / RR); v += sw * (0.6 * Math.sin(x) + 0.16 * Math.sin(2 * x + 0.6)); }
      if (tdp && t > 2.35 && t < 4.35) { var y = t - 2.35, env = Math.min(1, y / 0.12) * Math.min(1, (4.35 - t) / 0.15); v += env * (0.55 + 0.45 * Math.cos(TAU * y / 1.0)) * Math.sin(TAU * 4.4 * y) * 1.05; }
      return v;
    } };
  }

  /* VVI pacing model (temporary transvenous pacer teaching model).
   *   o.rate (ppm), o.output (mA), o.thr (capture threshold mA), o.sens (mV; LOWER number = MORE sensitive),
   *   o.off (true = no output at all: battery / connection failure),
 *   o.miss ([spike numbers in the 0–6 s window that fail to capture anyway: intermittent loss of capture]),
 *   o.rAmp (intrinsic R wave as seen by the lead, default 5 mV), o.tAmp (T wave, default 0.8 mV), o.noise ([[t0, t1]]
   *   myopotential bursts, ~1.5 mV), o.under: 'chb' (P waves only, no escape), 'mobitz' (sinus 80 with dropped beats),
   *   'sinus' (sinus 70). Sensed events reset the escape timer; a spike captures if output >= thr and the ventricle is
   *   not refractory (0.3 s after a depolarization). Simulated from -6 s so the 0–6 s window is steady state. */
  function pacer(o) {
    var rate = o.rate || 60, esc0 = 60 / rate, out = o.output == null ? 5 : o.output, thr = o.thr || 1, sens = o.sens == null ? 2 : o.sens;
    var rAmp = o.rAmp || 5, tAmp = o.tAmp || 0.8, noiseAmp = 1.5;
    var under = o.under || 'mobitz', P = 6, intr = [], pw = [], k, t;
    if (under === 'sinus') { for (k = -7; k < 7; k++) { t = 0.2 + k * (60 / 70); pw.push(t - 0.16); intr.push(t); } }
    else if (under === 'mobitz') { for (k = -8; k < 8; k++) { t = 0.15 + k * 0.75; pw.push(t); if (((k % 4) + 4) % 4 !== 2) intr.push(t + 0.18); } }
    else { for (k = -8; k < 8; k++) pw.push(0.1 + k * 0.75); }
    var noise = [];
    (o.noise || []).forEach(function (n) { noise.push([n[0] - P, n[1] - P]); noise.push(n); });
    var noisy = function (x) { for (var i = 0; i < noise.length; i++) if (x >= noise[i][0] && x <= noise[i][1]) return true; return false; };
    var ev = [], lastV = -99, lastReset = -6, step = 0.002, ii = 0, refUntil = -99, tq = [], nSp = 0;
    // walk time, handling intrinsic beats, T waves (possibly sensed), noise and the escape timer
    for (t = -6; t < P; t += step) {
      while (ii < intr.length && intr[ii] <= t) {
        var ti = intr[ii]; ii++;
        if (ti - lastV < 0.3) continue;                                   // ventricle refractory: conduction blocked
        lastV = ti; ev.push({ k: 'q', t: ti, m: 'n', a: 1, rr: 0.8, perf: true });
        tq.push(ti + 0.3);
        if (sens <= rAmp && ti > refUntil) { lastReset = ti; refUntil = ti + 0.25; ev.push({ k: 'sense', t: ti + 0.03 }); }
      }
      for (var q = 0; q < tq.length; q++) {
        if (tq[q] != null && tq[q] <= t) {
          if (sens <= tAmp && tq[q] > refUntil) { lastReset = tq[q]; refUntil = tq[q] + 0.25; ev.push({ k: 'sense', t: tq[q], tw: true }); }
          tq[q] = null;
        }
      }
      if (sens <= noiseAmp * 0.6 && noisy(t) && t > refUntil) { lastReset = t; refUntil = t + 0.1; }
      if (t - lastReset >= esc0 && !o.off) {
        ev.push({ k: 's', t: t, a: 1.4, ch: 'v' });
        var sn = t >= 0 ? nSp++ : -1;
        if (out >= thr && t - lastV >= 0.3 && (!o.miss || o.miss.indexOf(sn) < 0)) { lastV = t; ev.push({ k: 'q', t: t + 0.004, m: 'p', a: 1, rr: esc0, perf: true, paced: true }); tq.push(t + 0.36); }
        lastReset = t; refUntil = t + 0.25;
      }
    }
    pw.forEach(function (p) { P_(ev, p); });
    var keep = ev.filter(function (e) { return e.t >= -0.7 && e.t < P + 0.7; });
    return { P: P, ev: keep, noLoop: true, cont: o.noise && o.noise.length ? function (x) { return noisy(x) ? 0.07 * Math.sin(TAU * 31 * x) * Math.sin(TAU * 7.3 * x + 1) + 0.04 * Math.sin(TAU * 53 * x) : 0; } : null };
  }

  var CACHE = {};
  function sched(id, rate, qt) {    // qt (s, optional): QT for rhythms that take one (e.g. 'lqt')
    if (id && typeof id === 'object') return id;
    var L = LIB[id] || LIB.nsr, r = rate || L.rate || 60, key = L.id + '@' + r + (qt ? 'q' + qt : '');
    if (!CACHE[key]) {
      var s = L.build(r, qt);
      s.ev.sort(function (a, b) { return a.t - b.t; });
      s.id = L.id; s.rate = r;
      CACHE[key] = s;
    }
    return CACHE[key];
  }
  // value (mV) at time t; spikes are drawn separately on strips (rect of half-width spk on the monitor)
  function sample(s, t, spk) {
    var P = s.P, tm = ((t % P) + P) % P, v = s.cont ? s.cont(tm) : 0, ev = s.ev;
    for (var i = 0; i < ev.length; i++) {
      var e = ev[i], d = tm - e.t;
      if (!s.noLoop) { if (d > P / 2) d -= P; else if (d < -P / 2) d += P; }
      if (d < -0.2 || d > 0.75) continue;
      if (e.k === 'p') v += e.a * G(d, 0, 0.021 * e.w);
      else if (e.k === 'q') {
        var u = e.qw ? d / e.qw : d, f = QRS[e.m] || QRS.n, tw = TW[e.m] || TW.n;   // e.qw: QRS widened (× time; part 12)
        v += e.a * f(u);
        var ta = e.ta != null ? e.ta : tw[0];
        // part 12 (generic morphing, e.g. electrolytes): e.tc = [amp, peak (s from QRS onset), sigma L, sigma R] replaces the T rule;
        // e.uw = [amp, peak, sigma] adds a U wave; e.st = [mV, from, to] (s from QRS onset) shifts the ST segment
        if (e.tc) { v += e.tc[0] * AG(d, e.tc[1], e.tc[2], e.tc[3]); ta = 0; }
        if (e.uw) v += e.uw[0] * G(d, e.uw[1], e.uw[2]);
        if (e.st) v += e.st[0] / ((1 + Math.exp(-(d - e.st[1]) / 0.008)) * (1 + Math.exp((d - e.st[2]) / 0.02)));
        if (ta && e.qt) {          // explicit QT (s, QRS onset → T end): long, broad T wave (generic; e.g. long QT)
          var sr = 0.036 * Math.max(1, e.qt / 0.4), sl = 0.05 * Math.pow(Math.max(1, e.qt / 0.4), 1.6);   // long QT: broader, flatter-topped T
          v += ta * e.a * Math.min(1.35, Math.max(1, e.qt / 0.4)) * AG(u, e.qt - 2.4 * sr, sl, sr);   // broad T drawn a bit taller so it reads on a phone
        } else if (ta) {
          var qt = clamp(0.4 * Math.sqrt(Math.max(0.3, e.rr)), 0.24, 0.46), pk = tw[1] != null ? tw[1] : qt - 0.085;
          v += ta * e.a * AG(u, pk, tw[2], tw[3]) * (e.m === 'n' && e.rr < 0.45 ? 0.8 : 1);
        }
      } else if (e.k === 's' && spk) { if (Math.abs(d) <= spk) v += e.a; }
    }
    return v;
  }
  function qrsList(s) { return s.ev.filter(function (e) { return e.k === 'q'; }); }
  function pList(s) { return s.ev.filter(function (e) { return e.k === 'p'; }).map(function (e) { return { t: e.t - 0.05 * e.w, a: e.a }; }); }

  // SVG strip: viewBox in mm (25 mm/s, 10 mm/mV)
  function stripSVG(id, o) {
    o = o || {};
    var s = sched(id, o.rate, o.qt), sec = o.sec || 6, H = o.h || 30, base = o.base != null ? o.base : H * 0.62, from = o.from || 0;
    var anim = !!o.anim && !s.noLoop, len = sec + (anim ? s.P : 0), W = sec * 25, gid = uid('rsg'), cid = uid('rsc');
    var d = '', step = 0.004, spikes = s.ev.filter(function (e) { return e.k === 's'; }), n = Math.round(len / step);
    function y(v) { return clamp(base - v * 10, -2, H + 2).toFixed(2); }
    function spikesBetween(a, b) {
      var out = [];
      spikes.forEach(function (e) {
        for (var k = -2; k <= 4; k++) { var ts = e.t + (s.noLoop ? 0 : k * s.P) - from; if (ts > a && ts <= b) out.push({ t: ts, a: e.a }); if (s.noLoop) break; }
      });
      return out.sort(function (p, q) { return p.t - q.t; });
    }
    for (var i = 0; i <= n; i++) {
      var t = i * step;
      if (i) spikesBetween(t - step, t).forEach(function (sp) {
        var xs = (sp.t * 25).toFixed(2), yb = y(sample(s, sp.t + from));
        d += 'L' + xs + ' ' + yb + 'L' + xs + ' ' + y(sample(s, sp.t + from) + sp.a) + 'L' + (sp.t * 25 + 0.3).toFixed(2) + ' ' + yb;
      });
      d += (i ? 'L' : 'M') + (t * 25).toFixed(2) + ' ' + y(sample(s, t + from));
    }
    var marks = '';
    if (o.marks) qrsList(s).forEach(function (e) {
      for (var k = 0; k < 4; k++) { var tt = e.t + k * s.P - from; if (tt >= 0 && tt <= len) marks += '<path class="rs-mk" d="M' + (tt * 25 + 1).toFixed(1) + ' 2.2l-1.2 -1.8h2.4z"/>'; }
    });
    var dur = s.P.toFixed(3);
    return '<svg class="rs' + (o.cls ? ' ' + o.cls : '') + '" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(o.label || ((LIB[s.id] || {}).label || 'ECG') + ' rhythm strip') + '">' +
      '<defs><pattern id="' + gid + '" width="5" height="5" patternUnits="userSpaceOnUse"><path class="rs-g1" d="M1 0V5M2 0V5M3 0V5M4 0V5M0 1H5M0 2H5M0 3H5M0 4H5"/><path class="rs-g5" d="M0 0V5M0 0H5"/></pattern>' +
      '<clipPath id="' + cid + '"><rect width="' + W + '" height="' + H + '"/></clipPath></defs>' +
      '<rect class="rs-bg" width="' + W + '" height="' + H + '"/><rect width="' + W + '" height="' + H + '" fill="url(#' + gid + ')"/>' +
      '<g clip-path="url(#' + cid + ')"><g class="rs-tr' + (anim ? ' rs-run' : '') + '"' + (anim ? ' style="--dx:-' + (s.P * 25).toFixed(2) + 'px;animation-duration:' + dur + 's"' : '') + '>' + marks + '<path class="rs-ln" d="' + d + '"/></g></g>' +
      (o.over || '') + '</svg>';
  }
  CU.rhythm = { lib: LIB, sched: sched, sample: sample, strip: stripSVG, qrs: qrsList, ps: pList, pacer: pacer, morph: morph, morphAt: morphAt, MORPH0: MORPH0 };

  // register every library rhythm with the bedside monitor
  if (S.addRhythm) Object.keys(LIB).forEach(function (id) {
    var L = LIB[id];
    S.addRhythm(id, {
      label: L.label, pulseless: !!L.pulseless,
      wave: function (gt, hr, res) { var r = L.rate ? Math.max(20, Math.round(hr / 5) * 5) : 0; return sample(sched(id, /^(pac|pvc|bigem|wenck|mobitz2|wap|ftc|fts|ovs|tcpnc|tdprun)$/.test(id) ? null : r || null), gt, Math.max(0.003, res * 0.6)); },
      beat: L.pulseless ? null : function (gt, hr) {
        var r = L.rate ? Math.max(20, Math.round(hr / 5) * 5) : 0, s = sched(id, /^(pac|pvc|bigem|wenck|mobitz2|wap|ftc|fts|ovs|tcpnc|tdprun)$/.test(id) ? null : r || null);
        var q = qrsList(s).filter(function (e) { return e.perf !== false; });
        if (!q.length) return { since: 9, rr: 1 };
        var P = s.P, tm = ((gt % P) + P) % P, last = null, prev = null;
        for (var i = q.length - 1; i >= 0; i--) if (q[i].t <= tm) { last = q[i]; prev = q[i - 1] || q[q.length - 1]; break; }
        var since;
        if (!last) { last = q[q.length - 1]; prev = q[q.length - 2] || last; since = tm + P - last.t; } else since = tm - last.t;
        var rr = last.t - prev.t; if (rr <= 0) rr += P;
        return { since: since, rr: rr };
      }
    });
  });

  /* ------------------------------------------------------------ strips: rhythm-strip explorer + "Name that rhythm" */
  function Strips(host, data) {
    var R = data.strips, Lb = Object.assign({ stable: 'If stable', unstable: 'If unstable', meds: 'Key meds', look: 'Look for', game: 'Name that rhythm', next: 'Next strip', streak: 'Streak', best: 'Best', start: 'Play', score: 'Score' }, R.labels || {});
    var gi = R.groups[0].id, cur = null, side = 'stable', io = null;
    host.classList.add('rsx');
    var gameOnly = R.only === 'game';   // part 12: R.only:'game' = just the "Name that rhythm" card (e.g. a 2nd instance in a quiz section)
    host.innerHTML = (R.intro ? '<p class="rsx-intro">' + R.intro + '</p>' : '') + (gameOnly ? '' :
      '<div class="rsx-gr" role="group" aria-label="Rhythm origin">' + R.groups.map(function (g) {
        var n = R.items.filter(function (i) { return i.group === g.id; }).length;
        return '<button type="button" class="chip-b chip-sm" data-g="' + esc(g.id) + '" style="' + sevVars(g.sev || 'info') + '">' + esc(g.label) + ' <small>' + n + '</small></button>';
      }).join('') + '</div><div class="rsx-items" role="group" aria-label="Rhythm"></div>' +
      '<div class="card rsx-card" aria-live="polite"></div>') +
      (R.game !== false ? '<div class="card rsx-game"><div class="rsx-gh"><span class="eyebrow">' + icon('ecg') + ' ' + esc((R.game && R.game.title) || Lb.game) + '</span>' +
        '<span class="rsx-sc"><span>' + esc(Lb.streak) + ' <b class="rsx-streak">0</b></span><span>' + esc(Lb.best) + ' <b class="rsx-best">0</b></span><span>' + esc(Lb.score) + ' <b class="rsx-score">0 / 0</b></span></span></div>' +
        '<div class="rsx-gbody"><p class="rsx-gp">' + esc((R.game && R.game.prompt) || 'A random strip. Which rhythm is it?') + '</p><button type="button" class="btn rsx-go">' + icon('play') + esc(Lb.start) + '</button></div></div>' : '');
    var itemsEl = $('.rsx-items', host), card = $('.rsx-card', host);
    function showGroup(g) {
      gi = g;
      pressed($$('.rsx-gr .chip-b', host), function (b) { return b.dataset.g === g; });
      var list = R.items.filter(function (i) { return i.group === g; });
      itemsEl.innerHTML = list.map(function (it) { return '<button type="button" class="rsx-i" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + '">' + esc(it.short || it.name) + '</button>'; }).join('');
      $$('.rsx-i', itemsEl).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
      show(list[0].id);
    }
    function lst(a) { return '<ul class="ticks">' + (a || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
    function show(id) {
      var it = find(R.items, id); cur = id;
      pressed($$('.rsx-i', itemsEl), function (b) { return b.dataset.id === id; });
      var c = it.crit || {};
      var CR = [['Rate', c.rate], ['Rhythm', c.reg], ['P waves', c.p], ['PR', c.pr], ['QRS', c.qrs]].filter(function (x) { return x[1]; });
      var sl = it.stableLabel || Lb.stable, ul = it.unstableLabel || Lb.unstable;
      card.setAttribute('style', sevVars(it.sev));
      card.innerHTML = '<div class="rsx-h"><h3>' + esc(it.name) + '</h3>' + (it.tag ? '<span class="tag">' + esc(it.tag) + '</span>' : '') +
        (it.danger ? '<span class="rsx-dg" style="' + sevVars(it.danger.sev || it.sev) + '">' + icon(it.danger.sev === 'normal' ? 'check' : 'warn') + esc(it.danger.label) + '</span>' : '') + '</div>' +
        '<div class="rsx-strip">' + stripSVG(it.rhythm, { rate: it.rate, anim: true, label: it.name + ' rhythm strip, 6 seconds' }) + '<span class="rsx-6">6 s</span></div>' +
        (it.see && it.see.length ? '<p class="rsx-k">' + icon('eye') + esc(Lb.see || 'What you see') + '</p><ul class="ticks rsx-see">' + it.see.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
        '<dl class="rsx-crit">' + CR.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' +
        (it.look ? '<p class="rsx-look">' + icon('eye') + '<span><b>' + esc(Lb.look) + ':</b> ' + it.look + '</span></p>' : '') +
        '<div class="seg seg-sm rsx-side" role="group" aria-label="Patient status"><button type="button" class="seg-b" data-s="stable" style="' + sevVars('normal') + '"><b>' + esc(sl) + '</b></button>' +
        '<button type="button" class="seg-b" data-s="unstable" style="' + sevVars('critical') + '"><b>' + esc(ul) + '</b></button></div>' +
        '<div class="rsx-do"></div>' +
        (it.meds && it.meds.length ? '<p class="rsx-meds"><span class="eyebrow">' + icon('syringe') + ' ' + esc(Lb.meds) + '</span>' + it.meds.map(function (m) { return '<span class="chip">' + esc(m) + '</span>'; }).join('') + '</p>' : '') +
        (it.note ? '<p class="fine">' + it.note + '</p>' : '');
      function side_(sd) {
        side = sd;
        pressed($$('.rsx-side .seg-b', card), function (b) { return b.dataset.s === sd; });
        $('.rsx-do', card).innerHTML = lst(sd === 'stable' ? it.stable : it.unstable);
      }
      $$('.rsx-side .seg-b', card).forEach(function (b) { b.addEventListener('click', function () { side_(b.dataset.s); }); });
      side_(it.unstable && it.unstable.length && !(it.stable && it.stable.length) ? 'unstable' : 'stable');
      watchRun(card);
    }
    // only animate strips that are on screen
    function watchRun(root) {
      if (!('IntersectionObserver' in window)) return;
      if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('rs-on', e.isIntersecting); }); });
      $$('svg.rs', root).forEach(function (s) { io.observe(s); });
    }
    $$('.rsx-gr .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { showGroup(b.dataset.g); }); });
    if (!gameOnly) showGroup(gi);
    // game
    var gb = $('.rsx-gbody', host);
    if (gb) {
      // part 12: item.weight (default 1) = how often it comes up (e.g. weight the dangerous rhythms); options stay unique
      var uniq = R.items.filter(function (i) { return i.game !== false; }), pool = [], streak = 0, best = 0, right = 0, total = 0, last = null;
      uniq.forEach(function (i) { for (var w = 0; w < (i.weight || 1); w++) pool.push(i); });
      var score = function () { $('.rsx-streak', host).textContent = streak; $('.rsx-best', host).textContent = best; $('.rsx-score', host).textContent = right + ' / ' + total; };
      var round = function () {
        var q; do { q = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && q === last);
        last = q;
        var same = shuffle(uniq.filter(function (x) { return x !== q && x.group === q.group && x.name !== q.name; })), other = shuffle(uniq.filter(function (x) { return x !== q && x.group !== q.group && x.name !== q.name; }));
        var opts = shuffle([q].concat(same.slice(0, 2), other).slice(0, 4));
        gb.innerHTML = '<div class="rsx-strip">' + stripSVG(q.rhythm, { rate: q.rate, anim: true, label: 'Mystery rhythm strip, 6 seconds' }) + '</div>' +
          '<div class="rsx-opts" role="group" aria-label="Your answer">' + opts.map(function (x) { return '<button type="button" class="qz-o rsx-o" data-id="' + esc(x.id) + '">' + esc(x.name) + '</button>'; }).join('') + '</div><div class="rsx-fb" aria-live="polite"></div>';
        gb.dataset.answer = q.id;
        watchRun(gb);
        $$('.rsx-o', gb).forEach(function (b) {
          b.addEventListener('click', function () {
            if (gb.classList.contains('done')) return;
            gb.classList.add('done'); total += 1;
            var ok = b.dataset.id === q.id;
            if (ok) { streak += 1; right += 1; best = Math.max(best, streak); } else streak = 0;
            $$('.rsx-o', gb).forEach(function (x) { x.disabled = true; if (x.dataset.id === q.id) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
            $('.rsx-fb', gb).innerHTML = '<p class="rsx-res ' + (ok ? 'ok' : 'no') + '">' + icon(ok ? 'check' : 'x') + '<span><b>' + (ok ? 'Correct: ' : 'It is ') + esc(q.name) + '.</b> ' + (q.look || '') + '</span></p>' +
              (q.first ? '<p class="rsx-first" style="' + sevVars(q.sev) + '">' + icon('zap') + '<span><b>' + esc(Lb.first || 'Nurse does first') + ':</b> ' + q.first + '</span></p>' : '') +
              '<button type="button" class="btn rsx-next">' + esc(Lb.next) + icon('right') + '</button>';
            score();
            var nRounds = (R.game && R.game.rounds) || 10, nb = $('.rsx-next', gb);
            if (total >= nRounds) {
              nb.innerHTML = icon('refresh') + ' ' + esc(Lb.again || 'Play again');
              $('.rsx-fb', gb).insertAdjacentHTML('beforeend', '<p class="rsx-res ' + (right >= nRounds * 0.8 ? 'ok' : 'no') + '"><span><b>Round over: ' + right + ' / ' + nRounds + '</b> (best streak ' + best + ').</span></p>');
              $('.rsx-fb', gb).appendChild(nb);
              nb.addEventListener('click', function () { streak = 0; right = 0; total = 0; score(); gb.classList.remove('done'); round(); });
            } else nb.addEventListener('click', function () { gb.classList.remove('done'); round(); });
          });
        });
      };
      $('.rsx-go', gb).addEventListener('click', round);
    }
  }

  /* ------------------------------------------------------------ conduction: conduction system + live ECG */
  // Reference beat: 60/min (1 s), P 0.10–0.20, PR 0.16 (QRS onset 0.26), QRS 0.08 (to 0.34), T peak ~0.57, T end ~0.66 → QT 0.40.
  var BEAT = { p0: 0.1, p1: 0.2, q0: 0.26, q1: 0.34, t0: 0.44, t1: 0.66 };
  var WIN = { p: ['p0', 'p1'], pr: ['p0', 'q0'], qrs: ['q0', 'q1'], st: ['q1', 't0'], t: ['t0', 't1'], qt: ['q0', 't1'] };
  function heartSVG() {
    return '<svg class="cd-heart" viewBox="0 0 260 260" role="img" aria-label="Heart with the conduction system: SA node, atria, AV node, bundle of His, bundle branches, Purkinje fibers">' +
      '<path class="cd-myo" data-part="vent" d="M54 118 C40 160 64 214 130 246 C196 214 222 160 206 118 C190 104 168 100 150 108 L130 122 L110 108 C92 100 70 104 54 118Z"/>' +
      '<path class="cd-atr" data-part="atria" d="M52 112 C38 70 60 34 102 32 C116 32 124 40 130 50 C136 40 146 32 160 32 C200 34 222 70 208 112 C190 100 168 98 150 106 L130 118 L110 106 C92 98 70 100 52 112Z"/>' +
      '<path class="cd-sep" d="M130 50 V246"/>' +
      '<text x="80" y="76" class="cd-lb">RA</text><text x="170" y="76" class="cd-lb">LA</text><text x="88" y="178" class="cd-lb">RV</text><text x="162" y="178" class="cd-lb">LV</text>' +
      '<path class="cd-path" data-part="atria" d="M70 58 C92 70 108 90 122 112 M70 58 C100 50 140 52 182 70 M70 58 C80 84 100 104 122 114"/>' +
      '<path class="cd-path cd-his" data-part="his" d="M126 118 L130 140"/>' +
      '<path class="cd-path cd-bb" data-part="bb" d="M130 140 C126 166 112 196 98 214 M130 140 C140 162 156 190 168 212 M130 140 C150 150 168 162 182 178"/>' +
      '<path class="cd-path cd-pk" data-part="purk" d="M98 214 C90 222 82 222 74 214 M98 214 C104 226 116 232 126 232 M168 212 C176 222 186 222 194 212 M168 212 C160 226 146 232 136 232 M182 178 C192 176 200 168 204 156 M98 214 C84 206 70 190 64 170"/>' +
      '<circle class="cd-node" data-part="sa" cx="70" cy="58" r="8"/><circle class="cd-node" data-part="av" cx="124" cy="116" r="7"/>' +
      '<text x="56" y="44" class="cd-nl">SA</text><text x="96" y="132" class="cd-nl">AV</text></svg>';
  }
  function beatPath(o) {   // 2 reference beats, viewBox mm: 50 x 24 (25 mm/s, 10 mm/mV)
    var d = '', s = sched('nsr', 60), off = 0.26 - 0.2;   // library nsr@60: QRS onset at 0.2 → shift so it sits at 0.26
    for (var i = 0; i <= 500; i++) { var t = i * 0.004; d += (i ? 'L' : 'M') + (t * 25).toFixed(2) + ' ' + (15 - sample(s, t - off) * 10).toFixed(2); }
    return d;
  }
  function Conduction(host, data) {
    var C = data.conduction, W = C.waves, sel = null, playing = !reduced(), slow = true, t0 = 0, raf = 0, ph = 0;
    var gid = uid('cdg');
    host.classList.add('cdx');
    host.innerHTML = (C.intro ? '<p class="cdx-intro">' + C.intro + '</p>' : '') +
      '<div class="card cdx-card"><div class="cdx-grid"><figure class="cdx-fig">' + heartSVG() + '</figure>' +
      '<div class="cdx-right"><div class="cdx-ecg"><svg class="rs cd-ecg" viewBox="0 0 50 24" role="img" aria-label="Two normal beats, lead II, with a moving cursor">' +
      '<defs><pattern id="' + gid + '" width="5" height="5" patternUnits="userSpaceOnUse"><path class="rs-g1" d="M1 0V5M2 0V5M3 0V5M4 0V5M0 1H5M0 2H5M0 3H5M0 4H5"/><path class="rs-g5" d="M0 0V5M0 0H5"/></pattern></defs>' +
      '<rect class="rs-bg" width="50" height="24"/><rect width="50" height="24" fill="url(#' + gid + ')"/><g class="cd-band"></g><path class="rs-ln" d="' + beatPath() + '"/><path class="cd-cur" d="M0 1V23"/></svg></div>' +
      '<div class="cdx-ctl"><button type="button" class="chip-b chip-sm cdx-play" aria-pressed="' + playing + '">' + icon('play') + '<span>Play</span></button>' +
      '<button type="button" class="chip-b chip-sm cdx-slow" aria-pressed="true">Slow motion</button><span class="cdx-now" aria-live="off"></span></div>' +
      '<div class="cdx-waves" role="group" aria-label="Tap a wave or interval">' + W.map(function (w) { return '<button type="button" class="chip-b chip-sm cdx-w" data-w="' + esc(w.id) + '" aria-pressed="false"><b>' + esc(w.label) + '</b></button>'; }).join('') + '</div>' +
      '<div class="cdx-info" aria-live="polite"></div></div></div></div>';
    var svg = $('.cd-heart', host), cur = $('.cd-cur', host), band = $('.cd-band', host), info = $('.cdx-info', host), nowEl = $('.cdx-now', host);
    var PHASES = [[0.1, 0.2, ['sa', 'atria'], 'SA node fires → atria depolarize (P)'], [0.2, 0.26, ['av'], 'AV node delay (PR segment)'], [0.26, 0.275, ['his'], 'Bundle of His'],
      [0.275, 0.3, ['his', 'bb'], 'Bundle branches'], [0.3, 0.34, ['bb', 'purk', 'vent'], 'Purkinje → ventricles depolarize (QRS)'], [0.34, 0.44, ['vent'], 'Plateau (ST segment)'], [0.44, 0.66, ['rep'], 'Ventricles repolarize (T)']];
    function light(parts) { $$('[data-part]', svg).forEach(function (n) { n.classList.toggle('on', parts.indexOf(n.getAttribute('data-part')) >= 0); }); svg.classList.toggle('rep', parts.indexOf('rep') >= 0); }
    function at(t) {   // t in s within a 1-s beat
      var x = (t + 1) * 25; cur.setAttribute('transform', 'translate(' + x.toFixed(2) + ' 0)');
      var p = null; PHASES.forEach(function (q) { if (t >= q[0] && t < q[1]) p = q; });
      if (!sel) { light(p ? p[2] : []); nowEl.textContent = p ? p[3] : 'Resting (isoelectric)'; }
    }
    function frame(ts) {
      raf = 0; if (!playing) return;
      if (!t0) t0 = ts;
      ph = ((ts - t0) / 1000 / (slow ? 3 : 1)) % 1;
      at(ph);
      raf = requestAnimationFrame(frame);
    }
    function play(on) {
      playing = on; $('.cdx-play', host).setAttribute('aria-pressed', on ? 'true' : 'false'); $('.cdx-play span', host).textContent = on ? 'Pause' : 'Play';
      if (on && !raf) { t0 = 0; raf = requestAnimationFrame(frame); }
    }
    function pick(id) {
      sel = sel === id ? null : id;
      pressed($$('.cdx-w', host), function (b) { return b.dataset.w === sel; });
      if (!sel) { band.innerHTML = ''; info.innerHTML = ''; return; }
      var w = find(W, id), k = WIN[id], a = BEAT[k[0]] + 1, b = BEAT[k[1]] + 1, x0 = a * 25, x1 = b * 25, ms = Math.round((b - a) * 1000);
      band.innerHTML = '<rect class="cd-b" x="' + x0.toFixed(2) + '" y="1" width="' + (x1 - x0).toFixed(2) + '" height="22"/><path class="cd-cal" d="M' + x0.toFixed(2) + ' 21.5H' + x1.toFixed(2) + 'M' + x0.toFixed(2) + ' 20.3V22.7M' + x1.toFixed(2) + ' 20.3V22.7"/>' +
        '<text class="cd-ms" x="' + ((x0 + x1) / 2).toFixed(2) + '" y="20">' + (ms / 1000).toFixed(2) + ' s</text>';
      light(w.parts || []);
      info.innerHTML = '<p class="cdx-it"><b>' + esc(w.label) + '</b> <span class="chip">' + esc(w.norm) + '</span></p><p>' + w.text + '</p>';
      nowEl.textContent = '';
    }
    $('.cdx-play', host).addEventListener('click', function () { play(!playing); });
    $('.cdx-slow', host).addEventListener('click', function () { slow = !slow; this.setAttribute('aria-pressed', slow ? 'true' : 'false'); t0 = 0; });
    $$('.cdx-w', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.w); }); });
    at(0.15);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; if (v && playing && !raf) { t0 = 0; raf = requestAnimationFrame(frame); } if (!v && raf) { cancelAnimationFrame(raf); raf = 0; } }).observe(host);
    else play(playing);
  }

  /* ------------------------------------------------------------ rtools: 6-second rate, 5 steps, QTc */
  function RTools(host, data) {
    var T = data.rtools, tabs = [];
    if (T.rate) tabs.push(['rate', '6-second rate', 'timer']);
    if (T.steps) tabs.push(['steps', '5 steps', 'list']);
    if (T.qtc) tabs.push(['qtc', 'QTc', 'calc']);
    var ti = tabs[0][0];
    host.classList.add('rtl');
    host.innerHTML = '<div class="seg seg-sm rtl-tabs" role="group" aria-label="Rhythm tools">' + tabs.map(function (t) { return '<button type="button" class="seg-b" data-t="' + t[0] + '"><b>' + icon(t[2]) + ' ' + esc(t[1]) + '</b></button>'; }).join('') + '</div><div class="rtl-body"></div>';
    var body = $('.rtl-body', host);
    function ticks6(H) { var s = ''; [0, 3, 6].forEach(function (k) { var x = k * 25; s += '<path class="rs-tick" d="M' + Math.min(149.6, Math.max(0.4, x)) + ' 0v3"/><text class="rs-tt" x="' + Math.min(146, Math.max(1, x + 1)) + '" y="5.2">' + k + ' s</text>'; }); return s; }
    function inWin(e) { return e.t >= 0 && e.t < 6; }
    function rate() {
      var si = 0;
      body.innerHTML = '<div class="card"><div class="rtl-ch" role="group" aria-label="Strip">' + T.rate.strips.map(function (x, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div>' +
        '<div class="rtl-strip"></div><div class="rtl-row"><button type="button" class="btn rtl-count">' + icon('timer') + 'Count the QRS complexes</button><p class="rtl-out" aria-live="polite"></p></div>' + (T.rate.note ? '<p class="fine">' + T.rate.note + '</p>' : '') + '</div>';
      function draw(counted) {
        var x = T.rate.strips[si], s = sched(x.rhythm, x.rate), q = qrsList(s).filter(inWin), over = ticks6();
        if (counted) q.forEach(function (e, i) { over += '<circle class="rs-num" cx="' + (e.t * 25 + 1).toFixed(2) + '" cy="3.6" r="2.2"/><text class="rs-numt" x="' + (e.t * 25 + 1).toFixed(2) + '" y="4.6">' + (i + 1) + '</text>'; });
        $('.rtl-strip', body).innerHTML = stripSVG(s, { label: x.label + ' rhythm strip, 6 seconds', over: over });
        pressed($$('.rtl-ch .chip-b', body), function (b) { return +b.dataset.i === si; });
        $('.rtl-out', body).innerHTML = counted ? '<b>' + q.length + ' QRS × 10 = ' + q.length * 10 + '/min</b>' + (x.why ? ' · ' + x.why : '') : 'Count every QRS inside the 6-second window, then × 10.';
      }
      $$('.rtl-ch .chip-b', body).forEach(function (b) { b.addEventListener('click', function () { si = +b.dataset.i; draw(false); }); });
      $('.rtl-count', body).addEventListener('click', function () { draw(true); });
      draw(false);
    }
    var STEPN = ['Rate', 'Regularity', 'P waves', 'PR interval', 'QRS width', 'Name it'];
    function steps() {
      var ei = 0, k = 0;
      body.innerHTML = '<div class="card"><div class="rtl-ch" role="group" aria-label="Example strip">' + T.steps.examples.map(function (x, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div>' +
        '<div class="rtl-strip"></div><ol class="rtl-steps" role="list">' + STEPN.map(function (n, i) { return '<li><button type="button" class="rtl-st" data-k="' + i + '"><span>' + (i + 1) + '</span>' + esc(n) + '</button></li>'; }).join('') + '</ol>' +
        '<p class="rtl-out" aria-live="polite"></p><div class="step-nav"><button type="button" class="btn btn-ghost rtl-prev">' + icon('left') + 'Prev</button><button type="button" class="btn rtl-next">Next' + icon('right') + '</button></div></div>';
      function draw() {
        var x = T.steps.examples[ei], s = sched(x.rhythm, x.rate), q = qrsList(s).filter(inWin), ps = pList(s).filter(inWin), over = '';
        var notes = x.notes || {}, key = ['rate', 'reg', 'p', 'pr', 'qrs', 'name'][k];
        if (k === 0) q.forEach(function (e, i) { over += '<circle class="rs-num" cx="' + (e.t * 25 + 1).toFixed(2) + '" cy="3.6" r="2.2"/><text class="rs-numt" x="' + (e.t * 25 + 1).toFixed(2) + '" y="4.6">' + (i + 1) + '</text>'; });
        if (k === 1) for (var i = 1; i < q.length; i++) { var a = q[i - 1].t * 25 + 1, b = q[i].t * 25 + 1; over += '<path class="rs-rr" d="M' + a.toFixed(2) + ' 3V5H' + b.toFixed(2) + 'V3"/><text class="rs-rrt" x="' + ((a + b) / 2).toFixed(2) + '" y="2.6">' + (q[i].t - q[i - 1].t).toFixed(2) + '</text>'; }
        if (k === 2) ps.forEach(function (p) { over += '<path class="rs-pm" d="M' + (p.t * 25 + 1.25).toFixed(2) + ' ' + (p.a < 0 ? 26 : 13.5) + 'l-1.3 ' + (p.a < 0 ? 2 : -2) + 'h2.6z"/>'; });
        if (k === 3) q.forEach(function (e) {
          var pp = null; ps.forEach(function (p) { if (p.t < e.t - 0.08 && e.t - p.t < 0.45) pp = p; });   // a P buried in the QRS has no measurable PR
          if (pp && pp.a > 0) { var a = pp.t * 25, b = e.t * 25; over += '<rect class="rs-band" x="' + a.toFixed(2) + '" y="6" width="' + (b - a).toFixed(2) + '" height="22"/><text class="rs-bt" x="' + ((a + b) / 2).toFixed(2) + '" y="29.2">' + (e.t - pp.t).toFixed(2) + '</text>'; }
        });
        if (k === 4) q.forEach(function (e) { var wd = e.m === 'n' ? 0.08 : e.m === 'b' ? 0.14 : 0.18, a = e.t * 25, b = (e.t + wd) * 25; over += '<rect class="rs-band rs-bq" x="' + a.toFixed(2) + '" y="6" width="' + (b - a).toFixed(2) + '" height="22"/>'; });
        $('.rtl-strip', body).innerHTML = stripSVG(s, { label: x.label + ' rhythm strip, 6 seconds', over: ticks6() + over });
        pressed($$('.rtl-ch .chip-b', body), function (b) { return +b.dataset.i === ei; });
        $$('.rtl-st', body).forEach(function (b) { var n = +b.dataset.k; b.setAttribute('aria-current', n === k ? 'step' : 'false'); b.classList.toggle('done', n < k); });
        $('.rtl-out', body).innerHTML = '<b>' + (k + 1) + '. ' + STEPN[k] + ':</b> ' + (key === 'name' ? '<span class="rtl-name">' + esc(x.name) + '</span>' : (notes[key] || ''));
        $('.rtl-prev', body).disabled = k === 0; $('.rtl-next', body).disabled = k === STEPN.length - 1;
      }
      $$('.rtl-ch .chip-b', body).forEach(function (b) { b.addEventListener('click', function () { ei = +b.dataset.i; k = 0; draw(); }); });
      $$('.rtl-st', body).forEach(function (b) { b.addEventListener('click', function () { k = +b.dataset.k; draw(); }); });
      $('.rtl-prev', body).addEventListener('click', function () { k = Math.max(0, k - 1); draw(); });
      $('.rtl-next', body).addEventListener('click', function () { k = Math.min(STEPN.length - 1, k + 1); draw(); });
      draw();
    }
    function qtc() {
      body.innerHTML = '<div class="rtl-qtc"></div>';
      var f = S.components.calc;
      if (f) f($('.rtl-qtc', body), { calc: { tabs: [T.qtc], intro: T.qtc.intro, note: T.qtc.note } });
    }
    function render() {
      pressed($$('.rtl-tabs .seg-b', host), function (b) { return b.dataset.t === ti; });
      ({ rate: rate, steps: steps, qtc: qtc })[ti]();
    }
    $$('.rtl-tabs .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { ti = b.dataset.t; render(); }); });
    render();
  }

  /* ------------------------------------------------------------ acls: tappable decision flowcharts */
  function Acls(host, data) {
    var A = data.acls, ti = 0, path = [];
    host.classList.add('acx');
    // one tab only: no tab bar (generic, backward-compatible; pages with 2+ tabs unchanged)
    host.innerHTML = '<div class="seg seg-sm acx-tabs" role="group" aria-label="Algorithm"' + (A.tabs.length < 2 ? ' hidden' : '') + '>' + A.tabs.map(function (t, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(t.sev || 'critical') + '">' + (t.icon ? icon(t.icon) : '') + '<b>' + esc(t.label) + '</b>' + (t.sub ? '<small>' + esc(t.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div><div class="acx-flow" aria-live="polite"></div><div class="acx-hts"></div>';
    var flow = $('.acx-flow', host), hts = $('.acx-hts', host);
    function box(t, id, i, last) {
      var n = t.nodes[id], chosen = path[i + 1] ? path[i + 1].via : null;
      return '<div class="acx-box card' + (last ? ' cur' : ' past') + '" style="' + sevVars(n.sev || 'info') + '"><h4>' + esc(n.title) + '</h4>' + (n.text ? '<p class="acx-tx">' + n.text + '</p>' : '') +
        (n.do ? '<ul class="ticks">' + n.do.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
        (n.drugs ? '<dl class="acx-drugs">' + n.drugs.map(function (d) { return '<div><dt>' + icon('syringe') + esc(d.name) + '</dt><dd>' + d.dose + '</dd></div>'; }).join('') + '</dl>' : '') +
        (n.note ? '<p class="warnline">' + icon('warn') + '<span>' + n.note + '</span></p>' : '') +
        (n.opts ? '<div class="acx-opts">' + n.opts.map(function (o, k) {
          var on = chosen === k;
          return '<button type="button" class="acx-o' + (on ? ' on' : '') + '" data-k="' + k + '" data-i="' + i + '" style="' + sevVars(o.sev || 'info') + '"' + (last || on ? '' : ' disabled') + ' aria-pressed="' + on + '">' + esc(o.label) + '</button>';
        }).join('') + '</div>' : '') + '</div>';
    }
    function render() {
      var t = A.tabs[ti];
      pressed($$('.acx-tabs .seg-b', host), function (b) { return +b.dataset.i === ti; });
      flow.innerHTML = path.map(function (p, i) { return (i ? '<span class="acx-arw" aria-hidden="true">' + (p.label ? '<em>' + esc(p.label) + '</em>' : '') + '</span>' : '') + box(t, p.id, i, i === path.length - 1); }).join('') +
        (path.length > 1 ? '<div class="acx-nav"><button type="button" class="btn btn-ghost btn-sm acx-back">' + icon('left') + 'Back</button><button type="button" class="btn btn-ghost btn-sm acx-re">' + icon('refresh') + 'Start over</button></div>' : '');
      $$('.acx-o', flow).forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.dataset.i, k = +b.dataset.k, o = t.nodes[path[i].id].opts[k];
          path = path.slice(0, i + 1); path.push({ id: o.to, via: k, label: o.label });
          render();
          var bx = $$('.acx-box', flow); if (bx.length && bx[bx.length - 1].scrollIntoView && !reduced()) bx[bx.length - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
      });
      var bk = $('.acx-back', flow); if (bk) bk.addEventListener('click', function () { path.pop(); render(); });
      var re = $('.acx-re', flow); if (re) re.addEventListener('click', function () { path = [{ id: t.start }]; render(); });
      hts.innerHTML = t.hts && A.hts ? htsHTML() : '';
      if (t.hts && A.hts) wireHts();
    }
    function htsHTML() {
      var H = A.hts;
      return '<div class="card acx-ht"><span class="eyebrow">' + icon('search') + ' ' + esc(H.title || "H's and T's") + '</span><div class="acx-htg">' + ['H', 'T'].map(function (g) {
        return '<div class="acx-col"><b class="acx-gl">' + g + '</b>' + H.items.filter(function (x) { return x.group === g; }).map(function (x) { return '<button type="button" class="chip-b chip-sm acx-h" data-id="' + esc(x.id) + '" aria-pressed="false">' + esc(x.label) + '</button>'; }).join('') + '</div>';
      }).join('') + '</div><div class="acx-hd" aria-live="polite"><p class="fine">Tap one: clue → fix.</p></div></div>';
    }
    function wireHts() {
      $$('.acx-h', hts).forEach(function (b) {
        b.addEventListener('click', function () {
          var x = find(A.hts.items, b.dataset.id);
          pressed($$('.acx-h', hts), function (y) { return y === b; });
          b.classList.add('seen');
          $('.acx-hd', hts).innerHTML = '<p><b>' + esc(x.label) + '</b></p><p class="acx-cl">' + icon('eye') + '<span>' + x.clue + '</span></p><p class="acx-cl">' + icon('check') + '<span>' + x.fix + '</span></p>';
        });
      });
    }
    $$('.acx-tabs .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { ti = +b.dataset.i; path = [{ id: A.tabs[ti].start }]; render(); }); });
    path = [{ id: A.tabs[0].start }];
    render();
  }

  /* ------------------------------------------------------------ shocks: defibrillator trainer */
  function Shocks(host, data) {
    var D = data.shocks, mi = 0, st = {};
    host.classList.add('shx');
    host.innerHTML = '<div class="seg seg-sm shx-modes" role="group" aria-label="Electrical therapy">' + D.modes.map(function (m, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(m.sev || 'critical') + '"><b>' + esc(m.label) + '</b>' + (m.sub ? '<small>' + esc(m.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div><div class="card shx-card"></div>' +
      (D.pads ? '<div class="card shx-pads"><span class="eyebrow">' + icon('paddle') + ' Pad position</span><div class="shx-pg"><svg class="shx-torso" viewBox="0 0 120 120" role="img" aria-label="Torso with defibrillation pads"><path class="shx-body" d="M30 14 C40 8 80 8 90 14 L104 36 L98 112 H22 L16 36 Z"/><g class="shx-pd"></g></svg><div><div class="seg seg-sm shx-pb" role="group" aria-label="Pad position">' + D.pads.map(function (p) {
        return '<button type="button" class="seg-b" data-id="' + esc(p.id) + '"><b>' + esc(p.label) + '</b></button>';
      }).join('') + '</div><p class="shx-pt"></p></div></div></div>' : '');
    var card = $('.shx-card', host);
    function render() {
      var m = D.modes[mi];
      st = { sync: false, charged: false, clear: false, done: false };
      pressed($$('.shx-modes .seg-b', host), function (b) { return +b.dataset.i === mi; });
      card.setAttribute('style', sevVars(m.sev || 'critical'));
      card.innerHTML = '<div class="shx-scr"><div class="shx-top"><span class="shx-lb">' + esc((LIB[m.rhythm] || {}).label || m.rhythm) + '</span><span class="shx-syn" aria-live="polite">SYNC OFF</span><span class="shx-en">' + esc(m.energy || '') + '</span></div><div class="shx-strip"></div></div>' +
        '<div class="shx-btns"><button type="button" class="shx-b shx-sync" aria-pressed="false">' + icon('sync') + '<span>SYNC</span></button>' +
        '<button type="button" class="shx-b shx-chg">' + icon('bolt') + '<span>1 Charge</span></button><button type="button" class="shx-b shx-clr">' + icon('hand') + '<span>2 Clear</span></button>' +
        '<button type="button" class="shx-b shx-go" disabled>' + icon('zap') + '<span>3 Shock</span></button><button type="button" class="shx-b shx-rst" aria-label="Reset">' + icon('refresh') + '</button></div>' +
        '<p class="shx-msg" aria-live="polite">' + (m.hint || 'Follow the sequence. Is SYNC needed for this rhythm?') + '</p>' +
        '<dl class="spec-kv shx-kv">' + m.rows.map(function (r) { return '<div><dt>' + esc(r.label) + '</dt><dd>' + r.html + '</dd></div>'; }).join('') + '</dl>';
      strip();
      wire();
    }
    function strip(o) {
      var m = D.modes[mi];
      $('.shx-strip', card).innerHTML = o ? o : stripSVG(m.rhythm, { rate: m.rate, anim: true, marks: st.sync, label: (LIB[m.rhythm] || {}).label + ' on the defibrillator screen' });
      var s = $('.shx-strip svg', card); if (s) s.classList.add('rs-on');
    }
    function msg(h, sev) { var e = $('.shx-msg', card); e.innerHTML = h; e.className = 'shx-msg' + (sev ? ' ' + sev : ''); }
    function after(m, tShock, post, postRate) {   // pre-shock rhythm, shock artifact, then the new rhythm
      var pre = sched(m.rhythm, m.rate), ps = sched(post, postRate), comp = { P: 6, noLoop: true, ev: [], cont: function (t) {
        if (t < tShock) return sample(pre, t, 0.003);
        var u = t - tShock;
        if (u < 0.5) return 1.8 * Math.exp(-u / 0.06) * (u < 0.01 ? 1 : 1) - 0.25 * Math.exp(-u / 0.2);
        return sample(ps, u - 0.5, 0.003);
      } };
      return stripSVG(comp, { label: 'Strip after the shock' , over: '<path class="shx-bolt" d="M' + (tShock * 25 - 1.2).toFixed(2) + ' 1l2.4 0-1.2 3h1.6l-3 4 0.6-3h-1.4z"/>' });
    }
    function wire() {
      var m = D.modes[mi];
      $('.shx-sync', card).addEventListener('click', function () {
        if (st.done) return;
        st.sync = !st.sync; this.setAttribute('aria-pressed', st.sync ? 'true' : 'false');
        $('.shx-syn', card).textContent = st.sync ? 'SYNC ON' : 'SYNC OFF'; $('.shx-syn', card).classList.toggle('on', st.sync);
        strip();
        msg(st.sync ? (m.rhythm === 'vfib' ? 'SYNC on: the device looks for R waves to time the shock. Do you see any in VF?' : 'SYNC on: a marker sits on every R wave. The shock will be timed to one of them (never on the T wave).') : 'SYNC off: the shock fires the moment you press it.');
      });
      $('.shx-chg', card).addEventListener('click', function () { if (st.done) return; st.charged = true; this.classList.add('on'); msg('Charging to ' + esc(m.energy || 'the set energy') + '… charged. ' + (m.chargeMsg || (m.needSync ? 'Check that a sync marker sits on every R wave, then clear.' : 'Continue compressions while charging (arrest).'))); upd(); });
      $('.shx-clr', card).addEventListener('click', function () { if (st.done) return; st.clear = true; this.classList.add('on'); msg((D.safety || ['"I\'m clear, you\'re clear, everybody clear." O₂ away from the chest; no one touching the patient or bed.']).join(' ')); upd(); });
      $('.shx-go', card).addEventListener('click', function () {
        if (!st.charged || !st.clear || st.done) return;
        if (m.needSync === false && st.sync) { msg(m.noSync || 'Nothing happens: in SYNC mode the defibrillator waits for an R wave. Turn SYNC off.', 'bad'); return; }
        st.done = true; upd();
        if (m.needSync && !st.sync) {
          var q = qrsList(sched(m.rhythm, m.rate)).filter(function (e) { return e.t > 1.6; })[0], ts = q ? q.t + 0.26 : 2.5;
          strip(after(m, ts, 'vfib'));
          msg(m.rOnT || 'Unsynchronized shock landed on the T wave (R-on-T) → VF! Now defibrillate (unsynchronized) and start CPR.', 'bad');
        } else {
          var q2 = qrsList(sched(m.rhythm, m.rate)).filter(function (e) { return e.t > 2; })[0], ts2 = st.sync && q2 ? q2.t + 0.02 : 2.6;
          strip(after(m, ts2, m.after || 'nsr', m.afterRate));
          msg(m.ok, 'good');
          if (st.sync) { st.sync = false; $('.shx-sync', card).setAttribute('aria-pressed', 'false'); $('.shx-syn', card).textContent = 'SYNC OFF'; $('.shx-syn', card).classList.remove('on'); }
        }
      });
      $('.shx-rst', card).addEventListener('click', render);
      function upd() { $('.shx-go', card).disabled = !(st.charged && st.clear) || st.done; }
    }
    $$('.shx-modes .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { mi = +b.dataset.i; render(); }); });
    render();
    if (D.pads) {
      var pads = function (id) {
        var p = find(D.pads, id);
        pressed($$('.shx-pb .seg-b', host), function (b) { return b.dataset.id === id; });
        $('.shx-pd', host).innerHTML = id === 'ap' ? '<rect class="shx-pad" x="44" y="40" width="20" height="26" rx="4"/><rect class="shx-pad shx-back" x="66" y="44" width="22" height="28" rx="4"/><text class="shx-pl" x="54" y="36">front</text><text class="shx-pl" x="77" y="82">back (dashed)</text>'
          : '<rect class="shx-pad" x="32" y="24" width="22" height="16" rx="4"/><rect class="shx-pad" x="76" y="56" width="18" height="26" rx="4"/><text class="shx-pl" x="43" y="20">R infraclavicular</text><text class="shx-pl" x="85" y="92">L midaxillary (apex)</text>';
        $('.shx-pt', host).innerHTML = p.text;
      };
      $$('.shx-pb .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { pads(b.dataset.id); }); });
      pads(D.pads[0].id);
    }
  }

  /* ------------------------------------------------------------ pacer: pacing lab */
  function Pacer(host, data) {
    var P = data.pacer, tabs = [];
    if (P.gen) tabs.push(['gen', 'Temp pacer', 'pacer']);
    if (P.cases) tabs.push(['trb', 'Troubleshoot', 'warn']);
    if (P.tcp) tabs.push(['tcp', 'Transcutaneous', 'paddle']);
    if (P.nbg || P.icd) tabs.push(['nbg', 'Codes · ICD', 'grid']);
    var ti = tabs[0][0];
    host.classList.add('pcx');
    host.innerHTML = '<div class="seg seg-sm pcx-tabs" role="group" aria-label="Pacing lab">' + tabs.map(function (t) { return '<button type="button" class="seg-b" data-t="' + t[0] + '"><b>' + icon(t[2]) + ' ' + esc(t[1]) + '</b></button>'; }).join('') + '</div><div class="pcx-body"></div>';
    var body = $('.pcx-body', host);
    function classify(set, thr, under) {   // what the strip shows
      var s = pacer({ rate: set.rate, output: set.output, thr: thr, sens: set.sens, under: under, noise: set.noise });
      var sp = s.ev.filter(function (e) { return e.k === 's' && e.t >= 0 && e.t < 6; }), cap = s.ev.filter(function (e) { return e.k === 'q' && e.paced; });
      var problem = set.output < thr ? 'ftc' : set.sens > 5 ? 'under' : set.sens <= 0.8 ? 'over' : 'ok';
      return { s: s, spikes: sp.length, captured: cap.length, problem: problem };
    }
    function stepper(key, label, unit, list, v, hint) {
      return '<div class="pcx-k" data-k="' + key + '"><span class="pcx-kl">' + esc(label) + (hint ? '<small>' + esc(hint) + '</small>' : '') + '</span><div class="pcx-kc"><button type="button" class="pcx-m" aria-label="Decrease ' + esc(label) + '">−</button><output class="pcx-v">' + v + '</output><span class="pcx-u">' + esc(unit) + '</span><button type="button" class="pcx-p" aria-label="Increase ' + esc(label) + '">+</button></div></div>';
    }
    function gen() {
      var g = P.gen, set = Object.assign({}, g.start), L = { rate: g.rates, output: g.outputs, sens: g.sens };
      body.innerHTML = '<div class="card pcx-gen">' + (g.intro ? '<p class="pcx-intro">' + g.intro + '</p>' : '') + '<div class="pcx-gg"><div class="pcx-box"><span class="pcx-brand">' + icon('pacer') + ' Pulse generator · VVI</span>' +
        stepper('rate', 'Rate', 'ppm', g.rates, set.rate) + stepper('output', 'Output', 'mA', g.outputs, set.output) + stepper('sens', 'Sensitivity', 'mV', g.sens, set.sens, 'lower number = MORE sensitive') +
        '<div class="pcx-leds"><span class="pcx-led pace">PACE</span><span class="pcx-led sense">SENSE</span></div></div>' +
        '<div class="pcx-r"><div class="pcx-strip"></div><p class="pcx-out" aria-live="polite"></p><p class="fine">Capture threshold in this patient: ' + g.thr + ' mA. Underlying rhythm: sinus with intermittent AV block (pauses).</p></div></div></div>';
      function draw() {
        var r = classify(set, g.thr, g.under || 'mobitz'), sensed = r.s.ev.filter(function (e) { return e.k === 'sense' && e.t >= 0 && e.t < 6; }), over = '';
        sensed.forEach(function (e) { over += '<path class="rs-sn" d="M' + (e.t * 25).toFixed(2) + ' 29.6l-1 -1.7h2z"/>'; });
        $('.pcx-strip', body).innerHTML = stripSVG(r.s, { label: 'Temporary pacer strip, 6 seconds', over: over }) + '<span class="pcx-key"><i class="pcx-ks"></i> sensed event</span>';
        var tx = g.texts[r.problem] || '', inh = r.spikes === 0 && (r.problem === 'ok' || r.problem === 'ftc');
        if (inh) tx = g.texts.inhibited || 'Own rhythm is above the set rate: the pacer is fully inhibited (sensing OK). Capture can\'t be judged until it paces.';
        $('.pcx-out', body).innerHTML = '<b>' + r.spikes + ' spikes, ' + r.captured + ' captured.</b> ' + tx;
        $('.pcx-out', body).className = 'pcx-out ' + (r.problem === 'ok' || inh ? 'good' : 'bad');
        $$('.pcx-k', body).forEach(function (k) { $('.pcx-v', k).textContent = set[k.dataset.k]; });
        $('.pcx-led.pace', body).classList.toggle('on', r.spikes > 0); $('.pcx-led.sense', body).classList.toggle('on', sensed.length > 0);
      }
      $$('.pcx-k', body).forEach(function (k) {
        var key = k.dataset.k, list = L[key];
        function mv(d) { var i = list.indexOf(set[key]); i = clamp((i < 0 ? 0 : i) + d, 0, list.length - 1); set[key] = list[i]; draw(); }
        $('.pcx-m', k).addEventListener('click', function () { mv(-1); });
        $('.pcx-p', k).addEventListener('click', function () { mv(1); });
      });
      draw();
    }
    function trb() {
      var order = P.cases.map(function (c, i) { return i; }), ci = 0, stage = 0, right = 0, tries = 0;
      body.innerHTML = '<div class="card pcx-trb"><div class="pcx-th"><span class="eyebrow">' + icon('warn') + ' Case <b class="pcx-cn">1</b> / ' + P.cases.length + '</span><span class="pcx-sc">First-try score <b>0</b></span></div><div class="pcx-tb"></div></div>';
      function draw() {
        var c = P.cases[order[ci]], s = pacer(Object.assign({ thr: c.thr || 1, under: c.under || 'mobitz' }, c.set)), tb = $('.pcx-tb', body);
        var opts = stage === 0 ? P.problems : P.fixes;
        tb.innerHTML = (c.label ? '<p class="pcx-cl">' + c.label + '</p>' : '') + '<div class="pcx-strip">' + stripSVG(s, { label: 'Pacemaker strip, 6 seconds' }) + '</div>' +
          '<p class="pcx-set">VVI · rate ' + c.set.rate + ' · output ' + c.set.output + ' mA · sensitivity ' + c.set.sens + ' mV</p>' +
          '<p class="pcx-q"><b>' + (stage === 0 ? '1. What is the problem?' : '2. Best first fix?') + '</b></p><div class="pcx-opts">' + opts.map(function (o) { return '<button type="button" class="qz-o pcx-o" data-id="' + esc(o.id) + '">' + esc(o.label) + '</button>'; }).join('') + '</div><div class="pcx-fb" aria-live="polite"></div>';
        $$('.pcx-o', tb).forEach(function (b) {
          b.addEventListener('click', function () {
            var want = stage === 0 ? c.problem : c.fix, ok = b.dataset.id === want, fb = $('.pcx-fb', tb);
            if (!ok) { tries += 1; b.classList.add('wrong'); b.disabled = true; fb.innerHTML = '<p class="pcx-no">' + icon('x') + 'Not this one: look again at the spikes and what follows them.</p>'; return; }
            b.classList.add('right'); $$('.pcx-o', tb).forEach(function (x) { x.disabled = true; });
            if (stage === 0) {
              fb.innerHTML = '<p class="pcx-ok">' + icon('check') + '<span>Right: <b>' + esc(find(P.problems, want).label) + '</b>.</span></p><button type="button" class="btn pcx-nx">Now the fix' + icon('right') + '</button>';
              $('.pcx-nx', tb).addEventListener('click', function () { stage = 1; draw(); });
            } else {
              if (!tries) right += 1;
              $('.pcx-sc b', body).textContent = right;
              fb.innerHTML = '<p class="pcx-ok">' + icon('check') + '<span>' + c.why + '</span></p>' + (ci < P.cases.length - 1 ? '<button type="button" class="btn pcx-nx">Next case' + icon('right') + '</button>' : '<p class="pcx-done"><b>Done: ' + right + ' / ' + P.cases.length + ' cases right first time.</b></p><button type="button" class="btn btn-ghost pcx-again">' + icon('refresh') + 'Again</button>');
              var nx = $('.pcx-nx', tb); if (nx) nx.addEventListener('click', function () { ci += 1; stage = 0; tries = 0; $('.pcx-cn', body).textContent = ci + 1; draw(); });
              var ag = $('.pcx-again', tb); if (ag) ag.addEventListener('click', function () { ci = 0; stage = 0; tries = 0; right = 0; $('.pcx-sc b', body).textContent = 0; $('.pcx-cn', body).textContent = 1; draw(); });
            }
          });
        });
      }
      draw();
    }
    function tcp() {
      var T = P.tcp, ma = 0;
      body.innerHTML = '<div class="card pcx-tcp"><div class="pcx-gg"><div><ol class="pcx-ts">' + T.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol></div>' +
        '<div class="pcx-r"><div class="pcx-strip"></div><label class="pcx-ma"><span><b>Output</b> <output class="pcx-mav">0</output> mA · rate ' + T.rate + ' · demand</span><input type="range" min="0" max="140" step="10" value="0" aria-label="Transcutaneous pacer output, mA"></label>' +
        '<p class="pcx-out" aria-live="polite"></p><div class="pcx-pulse"><span class="eyebrow">' + icon('hand') + ' Confirm mechanical capture</span><button type="button" class="chip-b chip-sm" data-p="carotid">Carotid pulse</button><button type="button" class="chip-b chip-sm" data-p="femoral">Femoral pulse</button></div><p class="pcx-pr" aria-live="polite"></p></div></div></div>';
      function draw() {
        var cap = ma >= T.thr;
        $('.pcx-mav', body).textContent = ma;
        $('.pcx-strip', body).innerHTML = stripSVG(ma === 0 ? 'chb3' : cap ? 'tcp' : 'tcpnc', { rate: ma === 0 ? 34 : T.rate, label: 'Transcutaneous pacing strip' });
        $('.pcx-out', body).innerHTML = ma === 0 ? '<b>Pacer off:</b> complete heart block, ventricular escape ~35/min.' : cap ? '<b>Electrical capture at ' + ma + ' mA:</b> every spike is followed by a wide QRS and a T wave. Set the output slightly above threshold (safety margin per protocol), then confirm a pulse.' : '<b>No capture at ' + ma + ' mA:</b> large spikes, nothing after them. Keep increasing the mA.';
        $('.pcx-out', body).className = 'pcx-out ' + (cap ? 'good' : 'bad');
        $('.pcx-pr', body).innerHTML = '';
        pressed($$('.pcx-pulse .chip-b', body), function () { return false; });
      }
      $('.pcx-ma input', body).addEventListener('input', function () { ma = +this.value; draw(); });
      $$('.pcx-pulse .chip-b', body).forEach(function (b) {
        b.addEventListener('click', function () {
          pressed($$('.pcx-pulse .chip-b', body), function (x) { return x === b; });
          var p = b.dataset.p, cap = ma >= T.thr;
          $('.pcx-pr', body).innerHTML = p === 'carotid' ? T.pulse.carotid : cap ? T.pulse.femoral : 'Femoral: pulse at the escape rate only (~35/min): <b>no mechanical capture</b> yet. Increase the mA.';
          $('.pcx-pr', body).className = 'pcx-pr ' + (p === 'femoral' && cap ? 'good' : 'bad');
        });
      });
      draw();
    }
    function nbg() {
      var N = P.nbg, code = N ? N.presets[0].code : '';
      body.innerHTML = '<div class="card pcx-nbg">' + (N ? '<div class="pcx-code" aria-live="polite"></div><div class="pcx-pre" role="group" aria-label="Pacing mode">' + N.presets.map(function (p) { return '<button type="button" class="chip-b chip-sm" data-c="' + esc(p.code) + '">' + esc(p.code) + '</button>'; }).join('') + '</div><p class="pcx-ct"></p>' : '') +
        (P.icd ? '<div class="pcx-icd">' + P.icd.map(function (x) { return '<div class="pcx-ic">' + icon(x.icon || 'zap') + '<div><b>' + esc(x.label) + '</b><p>' + x.text + '</p></div></div>'; }).join('') + '</div>' : '') + '</div>';
      function draw() {
        var p = find(N.presets.map(function (x) { return { id: x.code, text: x.text }; }), code);
        $('.pcx-code', body).innerHTML = N.letters.map(function (L, i) {
          var ch = code.charAt(i) || '–', o = null; L.opts.forEach(function (x) { if (x.k === ch) o = x; });
          return '<div class="pcx-lt' + (i >= code.length ? ' off' : '') + '"><b>' + esc(ch) + '</b><small>' + esc(L.label) + '</small><span>' + esc(o ? o.label : '—') + '</span></div>';
        }).join('');
        $('.pcx-ct', body).innerHTML = p ? p.text : '';
        pressed($$('.pcx-pre .chip-b', body), function (b) { return b.dataset.c === code; });
      }
      if (N) { $$('.pcx-pre .chip-b', body).forEach(function (b) { b.addEventListener('click', function () { code = b.dataset.c; draw(); }); }); draw(); }
    }
    function render() {
      pressed($$('.pcx-tabs .seg-b', host), function (b) { return b.dataset.t === ti; });
      ({ gen: gen, trb: trb, tcp: tcp, nbg: nbg })[ti]();
    }
    $$('.pcx-tabs .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { ti = b.dataset.t; render(); }); });
    render();
  }

  S.register('strips', Strips, 'strips');
  S.register('conduction', Conduction, 'conduction');
  S.register('rtools', RTools, 'rtools');
  S.register('acls', Acls, 'acls');
  S.register('shocks', Shocks, 'shocks');
  S.register('pacer', Pacer, 'pacer');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 6 (added for cardiac tamponade; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   sac       { intro? (html), note? (html), pMax? (mmHg, top of the y axis; default 30), vMax? (mL, end of the x axis;
 *               default 2000; the x axis is square-root scaled so 100 mL and 2 L both fit), bsa? (m², default 2.0),
 *               ticks?:[mL] (x-axis labels), ranges? ({key:{lo, hi, critLo, critHi}} over ShockUI.ranges),
 *               modes:[{id, label, sub?, sev?, max (slider end, mL), step? (mL), start (mL), k (mL), p0 (mmHg),
 *                 reserve (mL: end of the flat part, marked on the curve), examples? (html)}]
 *                 curve: pericardial pressure P = p0 · (e^(V/k) − 1), capped at pMax,
 *               table:[{p (pericardial pressure, mmHg), hr, sbp, dbp, cvp, pad, pawp, sv (mL), paradox (mmHg)}]
 *                 (sorted by p; linearly interpolated; MAP, CO = HR × SV, CI = CO / bsa and SVR = (MAP − CVP) × 80 / CO
 *                 are computed from the rounded numbers so every screen agrees),
 *               zones:[{p (from, mmHg), label, sev, text (html)}] (sorted by p), collapse?:{ra, rv} (mmHg: chamber
 *                 diastolic-collapse chips), drain?:{ml, label} (button that removes fluid), labels?:{volume, curve, now} }
 *               Pericardial pressure–volume lab: heart in its sac (fluid ring, RA / RV compressed), the P–V curve for fast vs
 *               slow accumulation, live numbers and status chips (RA / RV collapse, equalized pressures, pulsus > 10).
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars;
  var icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function rStat(r, v) {
    if (!r || v == null || isNaN(v)) return 'ok';
    if ((r.critLo != null && v < r.critLo) || (r.critHi != null && v > r.critHi)) return 'crit';
    if ((r.lo != null && v < r.lo) || (r.hi != null && v > r.hi)) return 'warn';
    return 'ok';
  }

  /* ------------------------------------------------------------ sac: pericardial pressure–volume lab */
  function Sac(host, data) {
    var D = data.sac, M = D.modes, mi = 0, vol = M[0].start, pMax = D.pMax || 30, vMax = D.vMax || 2000, bsa = D.bsa || 2;
    var Lb = Object.assign({ volume: 'Pericardial fluid', curve: 'Pericardial pressure–volume curve', now: 'Now' }, D.labels || {});
    var R = Object.assign({}, S.ranges || {}, { pdx: { hi: 10, critHi: 20 }, pad: { lo: 8, hi: 15 } }, D.ranges || {});
    var CL = D.collapse || { ra: 8, rv: 14 };
    host.classList.add('sac');
    var TILES = [['hr', 'HR', '/min'], ['bp', 'BP', 'mmHg'], ['cvp', 'CVP', 'mmHg'], ['pad', 'PAD', 'mmHg'], ['pawp', 'PAWP', 'mmHg'], ['ci', 'CI', 'L/min/m²'], ['svr', 'SVR', 'dyn·s/cm⁵'], ['pdx', 'Pulsus', 'mmHg']];
    host.innerHTML = (D.intro ? '<p class="sac-intro">' + D.intro + '</p>' : '') +
      '<div class="seg seg-sm sac-modes" role="group" aria-label="How fast the fluid builds up">' + M.map(function (m, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(m.sev || 'info') + '"><b>' + esc(m.label) + '</b>' + (m.sub ? '<small>' + esc(m.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card sac-card"><p class="sac-ex"></p><div class="sac-grid"><figure class="sac-fig"></figure><div class="sac-chart"></div></div>' +
      '<div class="sac-ctl"><label class="sac-cl"><span>' + icon('drop') + '<b>' + esc(Lb.volume) + '</b></span><output class="sac-v"></output></label>' +
      '<div class="sac-row"><input type="range" class="sac-r" aria-label="' + esc(Lb.volume) + ' (mL)">' +
      (D.drain ? '<button type="button" class="btn btn-sm btn-ghost sac-drain">' + icon('needle') + esc(D.drain.label || ('Drain ' + D.drain.ml + ' mL')) + '</button>' : '') + '</div>' +
      '<p class="sac-log" aria-live="polite"></p></div>' +
      '<div class="sac-zone" aria-live="polite"></div>' +
      '<div class="sac-nums" role="group" aria-label="Monitor numbers">' + TILES.map(function (t) {
        return '<div class="sac-t" data-k="' + t[0] + '"><small>' + t[1] + '</small><b>--</b><em>' + t[2] + '</em></div>';
      }).join('') + '</div><div class="sac-chips"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');

    function P(m, v) { return Math.min(pMax + 4, m.p0 * (Math.exp(v / m.k) - 1)); }
    function interp(p) {
      var T = D.table, o = {}, i, a = T[0], b = T[T.length - 1], f = 0;
      if (p <= T[0].p) b = a; else if (p >= b.p) a = b;
      else for (i = 1; i < T.length; i++) if (p <= T[i].p) { a = T[i - 1]; b = T[i]; f = (p - a.p) / (b.p - a.p); break; }
      Object.keys(a).forEach(function (k) { o[k] = a[k] + (b[k] - a[k]) * f; });
      return o;
    }
    function numbers(p) {
      var x = interp(p), v = {};
      ['hr', 'sbp', 'dbp', 'cvp', 'pad', 'pawp', 'sv', 'paradox'].forEach(function (k) { v[k] = Math.round(x[k]); });
      v.map = Math.round(v.dbp + (v.sbp - v.dbp) / 3);
      v.co = Math.round(v.hr * v.sv / 100) / 10;
      v.ci = Math.round(v.co / bsa * 10) / 10;
      v.svr = Math.round((v.map - v.cvp) * 80 / v.co);
      v.pdx = v.paradox;
      return v;
    }
    function zone(p) { var z = D.zones[0]; D.zones.forEach(function (x) { if (p >= x.p) z = x; }); return z; }
    // geometry
    var W = 320, H = 214, L0 = 40, R0 = 308, T0 = 12, B0 = 180;
    function X(v) { return L0 + (R0 - L0) * Math.sqrt(clamp(v, 0, vMax) / vMax); }
    function Y(p) { return B0 - (B0 - T0) * clamp(p, 0, pMax) / pMax; }
    function curve(m) {
      var d = '', v, n = 160;
      for (var i = 0; i <= n; i++) {
        v = vMax * Math.pow(i / n, 2);
        var p = P(m, v);
        d += (i ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(p).toFixed(1);
        if (p >= pMax) break;
      }
      return d;
    }
    function chart(m, p) {
      var g = '', ticks = D.ticks || [0, 100, 250, 500, 1000, 2000];
      [0, 10, 20, 30].filter(function (q) { return q <= pMax; }).forEach(function (q) { g += '<path class="sac-g" d="M' + L0 + ' ' + Y(q) + 'H' + R0 + '"/><text class="sac-gl" x="' + (L0 - 5) + '" y="' + (Y(q) + 3.5) + '" text-anchor="end">' + q + '</text>'; });
      ticks.forEach(function (t) { g += '<text class="sac-gl" x="' + X(t).toFixed(1) + '" y="' + (B0 + 13) + '" text-anchor="middle">' + (t >= 1000 ? (t / 1000) + ' L' : t) + '</text>'; });
      var zl = CL.rv != null ? '<rect class="sac-danger" x="' + L0 + '" y="' + T0 + '" width="' + (R0 - L0) + '" height="' + (Y(CL.rv) - T0).toFixed(1) + '"/><text class="sac-dl" x="' + (R0 - 4) + '" y="' + (Y(CL.rv) - 5).toFixed(1) + '" text-anchor="end">tamponade zone</text>' : '';
      var cs = M.map(function (o, i) { return '<path class="sac-c' + (i === mi ? ' on' : '') + '" d="' + curve(o) + '" style="' + sevVars(o.sev || 'info') + '"/>'; }).join('');
      var lab = M.map(function (o, i) {
        var v = o.reserve * 1.18, pp = Math.min(pMax * 0.55, P(o, v));
        return '<text class="sac-cn' + (i === mi ? ' on' : '') + '" x="' + (X(v) + 6).toFixed(1) + '" y="' + (Y(pp) + 4).toFixed(1) + '" style="' + sevVars(o.sev || 'info') + '">' + esc(o.label) + '</text>';
      }).join('');
      var rx = X(m.reserve), ry = Y(P(m, m.reserve));
      var res = '<g class="sac-res"><circle cx="' + rx.toFixed(1) + '" cy="' + ry.toFixed(1) + '" r="3.5"/><text x="' + (rx - 6).toFixed(1) + '" y="' + (ry - 7).toFixed(1) + '" text-anchor="end">reserve used up</text></g>';
      var dot = '<circle class="sac-dot" cx="' + X(vol).toFixed(1) + '" cy="' + Y(p).toFixed(1) + '" r="7" style="' + sevVars(zone(p).sev) + '"/>';
      return '<svg class="sac-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(Lb.curve) + ': ' + Math.round(vol) + ' mL gives a pericardial pressure of about ' + Math.round(p) + ' mmHg on the ' + esc(m.label) + ' curve.">' +
        zl + g + '<path class="sac-ax" d="M' + L0 + ' ' + T0 + 'V' + B0 + 'H' + R0 + '"/>' + cs + lab + res + dot +
        '<text class="sac-at" x="' + ((L0 + R0) / 2) + '" y="' + (H - 2) + '" text-anchor="middle">Fluid in the sac (mL)</text>' +
        '<text class="sac-at" x="10" y="' + ((T0 + B0) / 2) + '" text-anchor="middle" transform="rotate(-90 10 ' + ((T0 + B0) / 2) + ')">Pressure (mmHg)</text></svg>';
    }
    function heart(p) {
      var f = Math.sqrt(clamp(vol, 0, vMax) / vMax), ring = 3 + 34 * f, t = clamp(p / pMax, 0, 1);
      var ra = 1 - 0.6 * clamp((p - (CL.ra || 8) + 4) / 14, 0, 1), rv = 1 - 0.55 * clamp((p - (CL.rv || 14) + 6) / 14, 0, 1), lv = 1 - 0.12 * clamp((p - 10) / 16, 0, 1);
      var tight = t > 0.4;
      return '<svg class="sac-hsvg" viewBox="0 0 220 200" role="img" aria-label="Heart in the pericardial sac with ' + Math.round(vol) + ' mL of fluid' + (p >= (CL.rv || 14) ? ': the right atrium and right ventricle are squeezed in diastole' : p >= (CL.ra || 8) ? ': the right atrium starts to collapse' : '') + '.">' +
        '<ellipse class="sac-sac' + (tight ? ' tight' : '') + '" cx="110" cy="100" rx="' + (62 + ring).toFixed(1) + '" ry="' + (58 + ring * 0.9).toFixed(1) + '" style="--t:' + t.toFixed(2) + '"/>' +
        '<ellipse class="sac-fl" cx="110" cy="100" rx="' + (60 + ring - 2).toFixed(1) + '" ry="' + (56 + ring * 0.9 - 2).toFixed(1) + '" style="opacity:' + (vol > 5 ? 0.9 : 0) + '"/>' +
        '<g class="sac-hrt"><g transform="translate(112 104) scale(' + lv.toFixed(2) + ') translate(-112 -104)"><path class="sac-lv" d="M114 48 C150 44 172 74 168 108 C164 140 138 158 114 158 C122 128 122 78 114 48Z"/></g>' +
        '<g transform="translate(112 104) scale(' + rv.toFixed(2) + ' 1) translate(-112 -104)"><path class="sac-rv" d="M112 52 C80 58 56 84 60 114 C64 138 88 154 112 156 C104 126 104 82 112 52Z"/></g>' +
        '<g transform="translate(80 52) scale(' + ra.toFixed(2) + ') translate(-80 -52)"><ellipse class="sac-ra" cx="80" cy="52" rx="22" ry="15"/></g>' +
        '<text class="sac-ht" x="86" y="112" text-anchor="middle">RV</text><text class="sac-ht" x="142" y="112" text-anchor="middle">LV</text>' + (ra > 0.55 ? '<text class="sac-ht" x="80" y="56" text-anchor="middle">RA</text>' : '') + '</g></svg>';
    }
    var r = $('.sac-r', host), last = null;
    function paint(msg) {
      // pr = the integer pressure shown; zone, chips, numbers and the dot all use it so every readout agrees.
      var m = M[mi], praw = P(m, vol), p = Math.round(Math.min(praw, pMax)), z = zone(p), v = numbers(p);
      $('.sac-card', host).setAttribute('style', sevVars(z.sev));
      $('.sac-ex', host).innerHTML = m.examples ? icon('info') + '<span>' + m.examples + '</span>' : '';
      $('.sac-fig', host).innerHTML = heart(p) + '<figcaption><b>' + Math.round(vol) + ' mL</b> · pericardial pressure <b>' + p + (praw > pMax ? '+' : '') + ' mmHg</b></figcaption>';
      $('.sac-chart', host).innerHTML = chart(m, p);
      $('.sac-v', host).textContent = Math.round(vol) + ' mL';
      r.setAttribute('aria-valuetext', Math.round(vol) + ' mL, ' + z.label);
      $('.sac-zone', host).innerHTML = '<p class="sac-zh"><span class="sac-dotk"></span><b>' + esc(z.label) + '</b></p><p class="sac-zt">' + z.text + '</p>';
      TILES.forEach(function (t) {
        var box = $('.sac-t[data-k="' + t[0] + '"]', host), x, s;
        if (t[0] === 'bp') { x = v.map; s = v.sbp + '/' + v.dbp + ' (' + v.map + ')'; box.className = 'sac-t st-' + rStat(R.map, x); }
        else { x = v[t[0]]; s = t[0] === 'ci' ? x.toFixed(1) : String(x); box.className = 'sac-t st-' + rStat(R[t[0]], x); }
        $('b', box).textContent = s;
      });
      var eqv = [v.cvp, v.pad, v.pawp], eq = Math.max.apply(null, eqv) - Math.min.apply(null, eqv) <= 5 && v.cvp >= 12;
      var chips = [[p >= CL.ra, 'RA collapse', 'RA fills'], [p >= CL.rv, 'RV collapse', 'RV fills'], [eq, 'Equalized pressures', 'Not equalized'], [v.pdx > 10, 'Pulsus > 10', 'Pulsus ≤ 10']];
      $('.sac-chips', host).innerHTML = chips.map(function (c) { return '<span class="sac-chip' + (c[0] ? ' on' : '') + '">' + icon(c[0] ? 'warn' : 'check') + '<span>' + esc(c[0] ? c[1] : c[2]) + '</span></span>'; }).join('');
      $('.sac-log', host).innerHTML = msg || '';
      last = p;
    }
    function setMode(i, keepFrac) {
      var f = keepFrac ? vol / M[mi].max : null;
      mi = i; var m = M[mi];
      pressed($$('.sac-modes .seg-b', host), function (b) { return +b.dataset.i === mi; });
      r.min = 0; r.max = m.max; r.step = m.step || 5;
      vol = f == null ? m.start : clamp(Math.round(f * m.max / (m.step || 5)) * (m.step || 5), 0, m.max);
      r.value = vol;
      paint();
    }
    $$('.sac-modes .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { setMode(+b.dataset.i, false); }); });
    r.addEventListener('input', function () { vol = +r.value; paint(); });
    if (D.drain) $('.sac-drain', host).addEventListener('click', function () {
      var m = M[mi], q0 = P(m, vol), p0 = Math.round(Math.min(pMax, q0)), v0 = vol;
      vol = Math.max(0, vol - D.drain.ml); r.value = vol;
      var q1 = P(m, vol), p1 = Math.round(Math.min(pMax, q1));
      function lab(q, pr) { return q > pMax ? pMax + '+' : String(pr); }
      paint(v0 === 0 ? 'Nothing to drain.' : '<b>Removed ' + Math.round(v0 - vol) + ' mL:</b> pressure ' + lab(q0, p0) + ' → ' + lab(q1, p1) + ' mmHg' +
        (q1 > pMax ? '. Still above ' + pMax + ' mmHg: keep draining; on the steep part each 50 mL drops it fast.' : (q0 - q1 >= 8 ? '. On the steep part of the curve a small volume makes a big difference.' : '.')));
    });
    setMode(0, false);
  }
  S.register('sac', Sac, 'sac');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 7 (added for hypertensive crisis; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   crisis    "Urgency vs emergency": BP dial + body map of target organs + finding toggles → live verdict card.
 *             { intro? (html), cut?:{sbp, dbp} (crisis threshold, default 180/120), bp:{min, max, start, step?} (SBP slider, mmHg),
 *               dbp?: fn(sbp) -> dbp (default Math.round(40 + 0.45 · sbp)), dial?:{min, max, bands:[{to, sev, label}]} (SBP arc),
 *               organs:[{id: 'brain'|'eyes'|'heart'|'lungs'|'aorta'|'kidneys'|'uterus' (body-map region), label, icon?,
 *                 findings:[{id, label, text (html), speed? (html: a compelling-exception target shown in the verdict)}]}],
 *               triggers?:{label, items:[{id, label, icon?, text (html), speed? (html), emergency? (false = shows its text and
 *                 speed note but does not by itself force EMERGENCY, e.g. rebound after a stopped drug)}]},
 *               rows:[{key, label}] (verdict rows), verdicts:{none, urgency, emergency: {label, sub?, sev, rows:{<key>: html}, low? (html,
 *                 emergency below the cut)}}, excRow? (verdict row key replaced by the active exception speeds; default 'speed'),
 *               labels?:{bp, clear, finds, tap, exc, now} }
 *             Verdict = EMERGENCY when any finding / trigger is on (whatever the number; triggers with emergency:false excepted);
 *             else URGENCY when SBP ≥ cut.sbp or DBP ≥ cut.dbp; else "none". MAP = DBP + (SBP − DBP) / 3.
 *             When an active finding / trigger has a speed, the excRow cell shows those exception speeds INSTEAD of the default
 *             speed (no conflicting instructions on one card). The finding-detail panel repeats the live verdict in one line,
 *             so the label flip stays visible next to the chips on phones.
 *   autoreg   "How fast to lower": cerebral autoregulation curve (normal vs shifted right in chronic HTN), a "% drop in hour 1"
 *             slider and a timeline of the phases.
 *             { intro? (html), start:{sbp, dbp}, x?:{min, max} (MAP axis, default 40–200), safe? (% default 25), max? (slider %, default 50),
 *               curves:[{id, label, sub?, lo (lower limit, MAP), hi (upper limit, MAP), sev?}] (first = selected at start),
 *               texts:{ok, over, low, high, none?} (html; {map}, {pct}, {lo}, {hi}, {bp}, {s25}, {d25}, {m25}, {map0} are filled in;
 *                 none = shown at a 0% drop instead of "ok", e.g. "not lowered yet"), curves[].note? (html, extra line for that curve),
 *               phases:[{id, label, time, sev?, pct? (sets the slider), text (html; {s25} {d25} {m25} {map0} filled in)}],
 *               note? (html), labels?:{drop, start, now, flow, axis} }
 *             The drop is applied to SBP and DBP alike, so SBP, DBP and MAP all fall by the same %. The slider track is coloured by
 *             zone (green ≤ safe %, amber up to the selected curve's lower limit, red beyond) via --ar-s / --ar-l.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars;
  var icon = S.icon;
  U.addIcons({
    preg: '<circle cx="12" cy="4" r="2"/><path d="M10 8h3c1 0 2 1 2 2v1a4 4 0 0 1 0 7v4M10 8v14M10 13h2"/>',
    vessel: '<path d="M2 8h20M2 16h20"/><path d="M9 8c1 2 3 3 6 3v-3" fill="currentColor"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function mapOf(s, d) { return Math.round(d + (s - d) / 3); }
  function fill(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }

  /* ------------------------------------------------------------ crisis: urgency vs emergency (BP dial + target organs) */
  var BODY = {   // front-view body map regions (viewBox 160x250)
    lungs: '<path d="M56 78c-12 4-18 22-17 44 1 10 9 12 17 8 4-14 5-34 4-50zM104 78c12 4 18 22 17 44-1 10-9 12-17 8-4-14-5-34-4-50z"/>',
    aorta: '<path class="cr-tube" d="M82 82c0-10 14-12 14-2 0 6-6 6-14 10v86"/>',
    heart: '<path d="M88 96c8-6 20 0 16 12-3 8-12 14-18 18-4-6-6-16-4-22 1-5 3-7 6-8z"/>',
    kidneys: '<path d="M60 146c-8 0-10 16-2 20 5 2 9-2 8-8-1-3-2-5 0-8 1-3-2-4-6-4zM100 146c8 0 10 16 2 20-5 2-9-2-8-8 1-3 2-5 0-8-1-3 2-4 6-4z"/>',
    uterus: '<path d="M72 186c0-6 16-6 16 0 0 6-4 10-8 14-4-4-8-8-8-14z"/>',
    brain: '<path d="M67 24c0-10 26-10 26 0 3 1 3 7 0 8-5 3-21 3-26 0-3-1-3-7 0-8z"/>',
    eyes: '<circle cx="74" cy="40" r="3"/><circle cx="86" cy="40" r="3"/>'
  };
  function bodySVG() {
    return '<svg class="cr-body" viewBox="0 0 160 250" aria-hidden="true">' +
      '<path class="cr-skin" d="M80 6c14 0 22 10 22 24s-6 22-12 26v8c14 2 26 8 30 18l10 52c1 6-8 8-10 2l-10-40v56l6 76c0 6-12 8-14 1l-10-60h-4l-10 60c-2 7-14 5-14-1l6-76V96l-10 40c-2 6-11 4-10-2l10-52c4-10 16-16 30-18v-8c-6-4-12-12-12-26S66 6 80 6z"/>' +
      ['lungs', 'aorta', 'heart', 'kidneys', 'uterus', 'brain', 'eyes'].map(function (k) { return '<g class="cr-o" data-o="' + k + '">' + BODY[k] + '</g>'; }).join('') + '</svg>';
  }
  function Crisis(host, data) {
    var C = data.crisis, cut = C.cut || { sbp: 180, dbp: 120 }, on = {}, last = null;
    var Lb = Object.assign({ bp: 'Blood pressure', clear: 'Clear all', finds: 'Tap any acute organ damage', tap: 'Tap a finding (or an organ) to switch it on.', exc: 'Compelling exception', now: 'Verdict' }, C.labels || {});
    var excRow = C.excRow || 'speed';
    var dbpOf = C.dbp || function (s) { return Math.round(40 + 0.45 * s); };
    var dial = C.dial || { min: 100, max: 260, bands: [{ to: 130, sev: 'normal', label: '' }, { to: 180, sev: 'moderate', label: '' }, { to: 260, sev: 'critical', label: '≥ 180' }] };
    var sbp = C.bp.start, all = [];
    C.organs.forEach(function (o) { o.findings.forEach(function (f) { all.push({ f: f, o: o }); }); });
    (C.triggers ? C.triggers.items : []).forEach(function (f) { all.push({ f: f, o: null }); });
    host.classList.add('cr');
    host.innerHTML = (C.intro ? '<p class="cr-intro">' + C.intro + '</p>' : '') +
      '<div class="card cr-card"><div class="cr-top"><div class="cr-dialw"><div class="cr-dial"></div>' +
      '<label class="cr-cl"><span>' + icon('gauge') + '<b>' + esc(Lb.bp) + '</b></span></label>' +
      '<input type="range" class="cr-r" min="' + C.bp.min + '" max="' + C.bp.max + '" step="' + (C.bp.step || 2) + '" value="' + sbp + '" aria-label="' + esc(Lb.bp) + ' (systolic, mmHg)"></div>' +
      '<div class="cr-bw">' + bodySVG() + '</div></div>' +
      '<div class="cr-v" aria-live="polite"></div>' +
      '<p class="cr-fh">' + icon('target') + '<b>' + esc(Lb.finds) + '</b><button type="button" class="chip-b chip-sm cr-clear">' + icon('refresh') + esc(Lb.clear) + '</button></p>' +
      '<div class="cr-groups">' + C.organs.map(function (o) {
        return '<div class="cr-g" data-o="' + esc(o.id) + '"><span class="cr-gl">' + icon(o.icon || 'target') + esc(o.label) + '</span><div class="cr-fs">' + o.findings.map(function (f) {
          return '<button type="button" class="cr-f" data-id="' + esc(f.id) + '" aria-pressed="false">' + esc(f.label) + '</button>';
        }).join('') + '</div></div>';
      }).join('') + (C.triggers ? '<div class="cr-g cr-trig"><span class="cr-gl">' + icon('flask') + esc(C.triggers.label) + '</span><div class="cr-fs">' + C.triggers.items.map(function (f) {
        return '<button type="button" class="cr-f" data-id="' + esc(f.id) + '" aria-pressed="false">' + (f.icon ? icon(f.icon) : '') + esc(f.label) + '</button>';
      }).join('') + '</div></div>' : '') + '</div>' +
      '<div class="cr-d" aria-live="polite"></div></div>';
    var W = 200, cx = 100, cy = 100, R = 80;
    function ang(v) { return Math.PI * (1 - (clamp(v, dial.min, dial.max) - dial.min) / (dial.max - dial.min)); }
    function pt(a, r) { return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
    function arc(a0, a1, r) { var p = pt(a0, r), q = pt(a1, r); return 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'A' + r + ' ' + r + ' 0 0 1 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
    function dialSVG(s, d, sev) {
      var from = dial.min, g = '';
      dial.bands.forEach(function (b) { g += '<path class="cr-band" d="' + arc(ang(from), ang(b.to), R) + '" style="' + sevVars(b.sev) + '"/>'; from = b.to; });
      var cAng = ang(cut.sbp), c1 = pt(cAng, R - 14), c2 = pt(cAng, R + 12), n = pt(ang(s), R - 6);
      [dial.min, cut.sbp, dial.max].forEach(function (t) { var q = pt(ang(t), R + 20); g += '<text class="cr-tk" x="' + q[0].toFixed(1) + '" y="' + (q[1] + 4).toFixed(1) + '" text-anchor="middle">' + t + '</text>'; });
      return '<svg class="cr-dsvg" viewBox="-26 -14 ' + (W + 52) + ' 140" role="img" aria-label="Blood pressure ' + s + '/' + d + ' mmHg, MAP ' + mapOf(s, d) + '. Crisis range starts at ' + cut.sbp + '/' + cut.dbp + '.">' + g +
        '<path class="cr-cut" d="M' + c1[0].toFixed(1) + ' ' + c1[1].toFixed(1) + 'L' + c2[0].toFixed(1) + ' ' + c2[1].toFixed(1) + '"/>' +
        '<path class="cr-needle" d="M' + cx + ' ' + cy + 'L' + n[0].toFixed(1) + ' ' + n[1].toFixed(1) + '" style="' + sevVars(sev) + '"/><circle class="cr-hub" cx="' + cx + '" cy="' + cy + '" r="6"/>' +
        '<text class="cr-bp" x="' + cx + '" y="' + (cy + 24) + '" text-anchor="middle">' + s + '/' + d + '</text></svg>' +
        '<p class="cr-map">MAP <b>' + mapOf(s, d) + '</b> mmHg</p>';
    }
    function verdict() {
      var act = all.filter(function (x) { return on[x.f.id]; }), d = dbpOf(sbp);
      var key = act.some(function (x) { return x.f.emergency !== false; }) ? 'emergency' : (sbp >= cut.sbp || d >= cut.dbp) ? 'urgency' : 'none';
      return { key: key, v: C.verdicts[key], act: act, d: d };
    }
    function paint() {
      var r = verdict(), V = r.v, d = r.d;
      $('.cr-card', host).setAttribute('style', sevVars(V.sev));
      $('.cr-dial', host).innerHTML = dialSVG(sbp, d, V.sev);
      $('.cr-r', host).setAttribute('aria-valuetext', sbp + '/' + d + ' mmHg: ' + V.label);
      var orgOn = {};
      r.act.forEach(function (x) { if (x.o) orgOn[x.o.id] = 1; });
      $$('.cr-o', host).forEach(function (g) { g.classList.toggle('on', !!orgOn[g.dataset.o]); });
      $$('.cr-g', host).forEach(function (g) { g.classList.toggle('on', !!orgOn[g.dataset.o] || (g.classList.contains('cr-trig') && r.act.some(function (x) { return !x.o; }))); });
      pressed($$('.cr-f', host), function (b) { return !!on[b.dataset.id]; });
      var sp = r.act.filter(function (x) { return x.f.speed; });
      $('.cr-v', host).innerHTML = '<div class="cr-vh"><span class="cr-vl">' + esc(V.label) + '</span>' + (V.sub ? '<span class="cr-vs">' + V.sub + '</span>' : '') + '</div>' +
        (r.key === 'emergency' && sbp < cut.sbp && d < cut.dbp && V.low ? '<p class="cr-low">' + icon('warn') + '<span>' + V.low + '</span></p>' : '') +
        '<dl class="spec-kv cr-kv">' + C.rows.map(function (row) {
          var swap = sp.length && row.key === excRow;
          return '<div' + (swap ? ' class="cr-kx"' : '') + '><dt>' + esc(row.label) + '</dt><dd>' + (swap ? '<span class="cr-xl">' + icon('star') + esc(Lb.exc) + '</span> ' + sp.map(function (x) { return x.f.speed; }).join('<br>') : (V.rows[row.key] || '—')) + '</dd></div>';
        }).join('') + '</dl>' +
        (sp.length && !C.rows.some(function (row) { return row.key === excRow; }) ? '<p class="cr-exc">' + icon('star') + '<span><b>' + esc(Lb.exc) + ':</b> ' + sp.map(function (x) { return x.f.speed; }).join(' · ') + '</span></p>' : '');
      var L = last && all.filter(function (x) { return x.f.id === last; })[0];
      var vline = '<p class="cr-dv" style="' + sevVars(V.sev) + '"><span class="ar-dk"></span><small>' + esc(Lb.now) + ' at ' + sbp + '/' + d + ':</small> <b>' + esc(V.label) + '</b>' + (V.sub ? ' <small>' + V.sub + '</small>' : '') + '</p>';
      $('.cr-d', host).innerHTML = vline + (L ? '<p class="cr-dh">' + icon(L.o ? (L.o.icon || 'target') : (L.f.icon || 'flask')) + '<b>' + esc(L.f.label) + '</b>' + (on[last] ? '' : ' <small>(off)</small>') + '</p><p class="cr-dt">' + L.f.text + '</p>' : '<p class="cr-dt cr-hint">' + esc(Lb.tap) + '</p>');
    }
    function toggle(id) { on[id] = !on[id]; last = id; paint(); }
    $$('.cr-f', host).forEach(function (b) { b.addEventListener('click', function () { toggle(b.dataset.id); }); });
    $$('.cr-o', host).forEach(function (g) {
      g.addEventListener('click', function () {
        var o = C.organs.filter(function (x) { return x.id === g.dataset.o; })[0]; if (!o) return;
        var any = o.findings.filter(function (f) { return on[f.id]; });
        if (any.length) { any.forEach(function (f) { on[f.id] = false; }); last = any[0].id; paint(); } else toggle(o.findings[0].id);
      });
    });
    $('.cr-r', host).addEventListener('input', function () { sbp = +this.value; paint(); });
    $('.cr-clear', host).addEventListener('click', function () { on = {}; last = null; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ autoreg: how fast to lower (autoregulation curve + timeline) */
  function Autoreg(host, data) {
    var A = data.autoreg, ci = 0, pct = 0, pi = -1, X0 = (A.x || {}).min || 40, X1 = (A.x || {}).max || 200, safe = A.safe || 25;
    var Lb = Object.assign({ drop: 'Drop in the first hour', start: 'Start', now: 'Now', flow: 'Blood flow to the brain', axis: 'MAP (mmHg)' }, A.labels || {});
    var s0 = A.start.sbp, d0 = A.start.dbp, m0 = mapOf(s0, d0);
    var ctx = { s25: Math.round(s0 * (1 - safe / 100)), d25: Math.round(d0 * (1 - safe / 100)), map0: m0 };
    ctx.m25 = mapOf(ctx.s25, ctx.d25);
    host.classList.add('ar');
    host.innerHTML = (A.intro ? '<p class="ar-intro">' + A.intro + '</p>' : '') +
      '<div class="seg seg-sm ar-cv" role="group" aria-label="Whose brain?">' + A.curves.map(function (c, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(c.sev || 'info') + '"><b>' + esc(c.label) + '</b>' + (c.sub ? '<small>' + esc(c.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card ar-card"><div class="ar-grid"><div class="ar-chart"></div><div class="ar-side">' +
      '<div class="ar-nums" role="group" aria-label="Blood pressure"><div class="ar-t"><small>' + esc(Lb.start) + '</small><b>' + s0 + '/' + d0 + '</b><em>MAP ' + m0 + '</em></div>' +
      '<div class="ar-t ar-now"><small>' + esc(Lb.now) + '</small><b></b><em></em></div><div class="ar-t ar-pct"><small>Drop</small><b></b><em>of the start</em></div></div>' +
      '<div class="ar-ctl"><label class="ar-cl"><span>' + icon('clock') + '<b>' + esc(Lb.drop) + '</b></span><output class="ar-o"></output></label>' +
      '<input type="range" class="ar-r" min="0" max="' + (A.max || 50) + '" step="1" value="0" aria-label="' + esc(Lb.drop) + ' (%)"></div>' +
      '<div class="ar-zone" aria-live="polite"></div></div></div>' +
      '<ol class="ar-tl" aria-label="Timeline">' + A.phases.map(function (p, i) {
        return '<li><button type="button" class="ar-p" data-i="' + i + '" aria-pressed="false" style="' + sevVars(p.sev || 'info') + '"><small>' + esc(p.time) + '</small><b>' + esc(p.label) + '</b></button></li>';
      }).join('') + '</ol><div class="ar-pd" aria-live="polite"></div></div>' + (A.note ? '<p class="fine">' + A.note + '</p>' : '');
    var W = 320, H = 200, L0 = 30, R0 = 312, T0 = 14, B0 = 170, YM = 1.6;
    function X(m) { return L0 + (R0 - L0) * (clamp(m, X0, X1) - X0) / (X1 - X0); }
    function Y(f) { return B0 - (B0 - T0) * clamp(f, 0, YM) / YM; }
    function cbf(c, m) { if (m < c.lo) return Math.max(0.15, 1 - (c.lo - m) * 0.018); if (m > c.hi) return Math.min(YM, 1 + (m - c.hi) * 0.02); return 1; }
    function path(c) { var d = ''; for (var m = X0, i = 0; m <= X1; m += 2, i++) d += (i ? 'L' : 'M') + X(m).toFixed(1) + ' ' + Y(cbf(c, m)).toFixed(1); return d; }
    function now() { var s = Math.round(s0 * (1 - pct / 100)), d = Math.round(d0 * (1 - pct / 100)); return { s: s, d: d, m: mapOf(s, d) }; }
    function zone(c, m) { return m < c.lo ? 'low' : m > c.hi ? 'high' : pct > safe ? 'over' : (pct === 0 && A.texts.none) ? 'none' : 'ok'; }
    var ZS = { ok: 'normal', over: 'moderate', low: 'critical', high: 'severe', none: 'moderate' };
    function chart(c, v) {
      var g = '';
      g += '<rect class="ar-isch" x="' + L0 + '" y="' + T0 + '" width="' + (X(c.lo) - L0).toFixed(1) + '" height="' + (B0 - T0) + '"/>';
      g += '<rect class="ar-brk" x="' + X(c.hi).toFixed(1) + '" y="' + T0 + '" width="' + (R0 - X(c.hi)).toFixed(1) + '" height="' + (B0 - T0) + '"/>';
      g += '<text class="ar-zl ar-zl-i" x="' + (L0 + 4) + '" y="' + (T0 + 12) + '">ischemia</text><text class="ar-zl ar-zl-b" x="' + (R0 - 4) + '" y="' + (T0 + 12) + '" text-anchor="end">edema</text>';
      [60, 100, 140, 180].forEach(function (t) { if (t >= X0 && t <= X1) g += '<text class="ar-gl" x="' + X(t).toFixed(1) + '" y="' + (B0 + 13) + '" text-anchor="middle">' + t + '</text><path class="ar-g" d="M' + X(t).toFixed(1) + ' ' + B0 + 'v4"/>'; });
      var lim = '<path class="ar-25" d="M' + X(ctx.m25).toFixed(1) + ' ' + T0 + 'V' + B0 + '"/><text class="ar-25l" x="' + (X(ctx.m25) - 3).toFixed(1) + '" y="' + (B0 - 6) + '" text-anchor="end">−' + safe + '%</text>';
      var cs = A.curves.map(function (o, i) { return '<path class="ar-c' + (i === ci ? ' on' : '') + '" d="' + path(o) + '" style="' + sevVars(o.sev || 'info') + '"/>'; }).join('');
      var st = '<circle class="ar-st" cx="' + X(m0).toFixed(1) + '" cy="' + Y(cbf(c, m0)).toFixed(1) + '" r="5"/>';
      var z = zone(c, v.m), dot = '<circle class="ar-dot" cx="' + X(v.m).toFixed(1) + '" cy="' + Y(cbf(c, v.m)).toFixed(1) + '" r="7.5" style="' + sevVars(ZS[z]) + '"/>';
      return '<svg class="ar-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(Lb.flow) + ' versus MAP, ' + esc(c.label) + ': flow is flat between MAP ' + c.lo + ' and ' + c.hi + '. Now MAP ' + v.m + '.">' +
        g + '<path class="ar-ax" d="M' + L0 + ' ' + T0 + 'V' + B0 + 'H' + R0 + '"/>' + lim + cs + st + dot +
        '<text class="ar-at" x="' + ((L0 + R0) / 2) + '" y="' + (H - 2) + '" text-anchor="middle">' + esc(Lb.axis) + '</text>' +
        '<text class="ar-at" x="10" y="' + ((T0 + B0) / 2) + '" text-anchor="middle" transform="rotate(-90 10 ' + ((T0 + B0) / 2) + ')">' + esc(Lb.flow) + '</text></svg>';
    }
    var r = $('.ar-r', host);
    function paint() {
      var c = A.curves[ci], v = now(), z = zone(c, v.m), o = Object.assign({}, ctx, { map: v.m, pct: pct, lo: c.lo, hi: c.hi, bp: v.s + '/' + v.d });
      pressed($$('.ar-cv .seg-b', host), function (b) { return +b.dataset.i === ci; });
      $('.ar-card', host).setAttribute('style', sevVars(ZS[z]));
      $('.ar-chart', host).innerHTML = chart(c, v);
      $('.ar-now b', host).textContent = v.s + '/' + v.d; $('.ar-now em', host).textContent = 'MAP ' + v.m;
      $('.ar-pct b', host).textContent = pct + '%';
      $('.ar-pct', host).className = 'ar-t ar-pct st-' + (z === 'low' ? 'crit' : pct > safe ? 'warn' : 'ok');
      $('.ar-o', host).textContent = pct + '%';
      r.value = pct; r.setAttribute('aria-valuetext', pct + '% drop: ' + v.s + '/' + v.d + ', MAP ' + v.m);
      $('.ar-zone', host).innerHTML = '<p class="ar-zh"><span class="ar-dk"></span><b>' + esc({ ok: 'Safe pace', over: 'Too much for hour 1', low: 'Below the lower limit: ischemia', high: 'Above the upper limit: breakthrough', none: 'Not lowered yet' }[z]) + '</b></p><p class="ar-zt">' + fill(A.texts[z], o) + '</p>' + (c.note ? '<p class="ar-zt ar-cn">' + icon('star') + '<span>' + fill(c.note, o) + '</span></p>' : '');
      var mx = A.max || 50, lp = Math.max(0, (1 - c.lo / m0) * 100);
      r.style.setProperty('--ar-s', Math.min(100, safe / mx * 100).toFixed(1) + '%');
      r.style.setProperty('--ar-l', Math.min(100, lp / mx * 100).toFixed(1) + '%');
      pressed($$('.ar-p', host), function (b) { return +b.dataset.i === pi; });
      var P = A.phases[pi];
      $('.ar-pd', host).innerHTML = P ? '<p>' + fill(P.text, ctx) + '</p>' : '';
      $('.ar-pd', host).setAttribute('style', P ? sevVars(P.sev || 'info') : '');
    }
    $$('.ar-cv .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { ci = +b.dataset.i; paint(); }); });
    r.addEventListener('input', function () { pct = +r.value; paint(); });
    $$('.ar-p', host).forEach(function (b) { b.addEventListener('click', function () { pi = +b.dataset.i; var P = A.phases[pi]; if (P.pct != null) pct = P.pct; paint(); }); });
    paint();
  }
  S.register('crisis', Crisis, 'crisis');
  S.register('autoreg', Autoreg, 'autoreg');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 8 (added for cardiac surgery; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   lines     "Lines, tubes and devices" map on a body figure + a time slider of the expected course.
 *             { intro? (html), note? (html),
 *               items:[{id, label, short? (chip text), icon?, pin:[x, y] (numbered pin, figure viewBox 300x520; patient's right =
 *                 viewer's left), draw (svg markup drawn on the figure in the same viewBox), opt? (true = only some patients:
 *                 drawn dashed, chip says "if used"), check:[html], normal:[html], flag:[html] (red flags),
 *                 out? (phase index from which the device is usually out: drawn faded, chip struck through), outText? (html)}],
 *               phases:[{id, label (e.g. '0 h'), sub?, sev?, title, course:[html] (expected course), problems:[{label, sev}]
 *                 (typical problems in that window)}],
 *               start?:{item (id), phase (index)}, labels?:{time, course, problems, check, normal, flag, out, opt, tap},
 *               figLabel? (accessible name of the figure; default: the cardiac-surgery wording),
 *               outMark? ('fade' = chips of items that are out fade without the line-through, e.g. an artery that stays),
 *               extra? (svg markup drawn on the figure under every device, e.g. the heart the catheters lead to) }
 *             Tap a pin on the figure or a chip beside it → check / expected / red-flag card. Drag the time slider (or tap a
 *             phase) → devices that are usually out by then fade, and the expected course + typical problems update.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars;
  var icon = S.icon;
  U.addIcons({
    wire: '<path d="M3 20c4-4 4-10 9-10s5 6 9 2M18 8l3-3M6 18l-3 3"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function bodySVG() {   // front view, viewBox 300x520: outline stroke under a skin stroke = a soft silhouette
    var limbs = 'M104 112 L76 206 L60 298M196 112 L224 206 L240 298M128 286 L122 398 L120 500M172 286 L178 398 L180 500';
    var torso = 'M100 100 Q150 88 200 100 L208 150 Q206 230 198 292 L102 292 Q94 230 92 150 Z';
    return '<g class="ln-body" aria-hidden="true">' +
      '<path class="ln-out" d="' + limbs + '"/><path class="ln-skin" d="' + limbs + '"/>' +
      '<path class="ln-outf" d="' + torso + '"/>' +
      '<rect class="ln-outf" x="136" y="70" width="28" height="36" rx="8"/><ellipse class="ln-outf" cx="150" cy="46" rx="28" ry="32"/>' +
      '<circle class="ln-outf" cx="58" cy="312" r="13"/><circle class="ln-outf" cx="242" cy="312" r="13"/>' +
      '<path class="ln-line" d="M116 146 Q132 156 146 148M154 148 Q168 156 184 146"/></g>';
  }
  function Lines(host, data) {
    var L = data.lines, items = L.items, P = L.phases;
    var Lb = Object.assign({ time: 'Time after surgery', course: 'Expected course', problems: 'Typical problems now', check: 'Check', normal: 'Expected', flag: 'Red flag', out: 'usually out by now', opt: 'if used', tap: 'Tap a numbered pin or a chip.' }, L.labels || {});
    var st = L.start || {}, cur = st.item || null, ph = st.phase || 0;
    host.classList.add('ln');
    if (L.outMark === 'fade') host.classList.add('ln-fadeout');
    host.innerHTML = (L.intro ? '<p class="ln-intro">' + L.intro + '</p>' : '') +
      '<div class="card ln-card"><div class="ln-time"><div class="ln-tl"><span>' + icon('clock') + '<b>' + esc(Lb.time) + '</b></span><output class="ln-o"></output></div>' +
      '<input type="range" class="ln-r rng-rev" min="0" max="' + (P.length - 1) + '" step="1" value="' + ph + '" aria-label="' + esc(Lb.time) + '">' +
      '<ol class="ln-ph" style="--n:' + P.length + '">' + P.map(function (p, i) {
        return '<li><button type="button" class="ln-p" data-i="' + i + '" style="' + sevVars(p.sev || 'info') + '"><b>' + esc(p.label) + '</b>' + (p.sub ? '<small>' + esc(p.sub) + '</small>' : '') + '</button></li>';
      }).join('') + '</ol></div>' +
      '<div class="ln-grid"><figure class="ln-fig"><svg class="ln-svg" viewBox="0 0 300 520" role="img" aria-label="' + esc(L.figLabel || 'Patient after cardiac surgery with numbered lines, tubes and devices') + '">' + bodySVG() +
      (L.extra ? '<g class="ln-extra" aria-hidden="true">' + L.extra + '</g>' : '') +
      items.map(function (it) { return '<g class="ln-dev' + (it.opt ? ' ln-optd' : '') + '" data-id="' + esc(it.id) + '">' + it.draw + '</g>'; }).join('') +
      items.map(function (it, n) {
        return '<g class="ln-pin" data-id="' + esc(it.id) + '" transform="translate(' + it.pin[0] + ' ' + it.pin[1] + ')"><circle r="12"/><text y="0" dy=".35em" text-anchor="middle">' + (n + 1) + '</text></g>';
      }).join('') + '</svg></figure>' +
      '<div class="ln-side"><div class="ln-chips" role="group" aria-label="Lines, tubes and devices">' + items.map(function (it, n) {
        return '<button type="button" class="ln-c" data-id="' + esc(it.id) + '" aria-pressed="false"><span class="ln-n">' + (n + 1) + '</span><span class="ln-cl">' + esc(it.short || it.label) + (it.opt ? ' <small>' + esc(Lb.opt) + '</small>' : '') + '</span></button>';
      }).join('') + '</div><div class="ln-d" aria-live="polite"></div></div></div>' +
      '<div class="ln-now" aria-live="polite"></div></div>' + (L.note ? '<p class="fine ln-note">' + L.note + '</p>' : '');
    var r = $('.ln-r', host);
    function list(cls, ic, label, arr) {
      return arr && arr.length ? '<div class="ln-k ' + cls + '"><p class="ln-kh">' + icon(ic) + '<b>' + esc(label) + '</b></p><ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : '';
    }
    function isOut(it) { return it.out != null && ph >= it.out; }
    function paint() {
      var p = P[ph];
      r.value = ph; r.setAttribute('aria-valuetext', p.label + (p.sub ? ' (' + p.sub + ')' : '') + ': ' + p.title);
      $('.ln-o', host).textContent = p.label + (p.sub ? ' · ' + p.sub : '');
      $('.ln-card', host).setAttribute('style', sevVars(p.sev || 'info'));
      pressed($$('.ln-p', host), function (b) { return +b.dataset.i === ph; });
      items.forEach(function (it) {
        var o = isOut(it), on = it.id === cur;
        $$('[data-id="' + it.id + '"]', host).forEach(function (n) { n.classList.toggle('out', o); n.classList.toggle('on', on); });
      });
      pressed($$('.ln-c', host), function (b) { return b.dataset.id === cur; });
      var it = cur ? find(items, cur) : null, d = $('.ln-d', host);
      if (!it) d.innerHTML = '<p class="ln-hint">' + icon('target') + '<span>' + esc(Lb.tap) + '</span></p>';
      else {
        var n = items.indexOf(it) + 1;
        d.innerHTML = '<h4 class="ln-h"><span class="ln-n">' + n + '</span>' + esc(it.label) + (it.opt ? ' <small>(' + esc(Lb.opt) + ')</small>' : '') + '</h4>' +
          (isOut(it) ? '<p class="ln-outl">' + icon('clock') + '<span><b>' + esc(p.label) + ': ' + esc(Lb.out) + '.</b> ' + (it.outText || '') + '</span></p>' : '') +
          '<div class="ln-ks">' + list('ln-kc', 'search', Lb.check, it.check) + list('ln-kn', 'check', Lb.normal, it.normal) + list('ln-kf', 'warn', Lb.flag, it.flag) + '</div>';
      }
      $('.ln-now', host).innerHTML = '<p class="ln-nh">' + icon('clock') + '<span><b>' + esc(p.label) + (p.sub ? ' · ' + esc(p.sub) : '') + ':</b> ' + esc(p.title) + '</span></p><div class="ln-ng"><div><p class="eyebrow">' + esc(Lb.course) + '</p><ul class="ticks">' + p.course.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
        '<div><p class="eyebrow">' + esc(Lb.problems) + '</p><div class="ln-pr">' + p.problems.map(function (x) { return '<span class="ln-pb" style="' + sevVars(x.sev || 'moderate') + '">' + esc(x.label) + '</span>'; }).join('') + '</div></div></div>';
    }
    function pick(id, fromFig) {
      cur = id; paint();
      if (fromFig) { var d = $('.ln-d', host); if (d && d.getBoundingClientRect && d.getBoundingClientRect().top > window.innerHeight - 80 && d.scrollIntoView && !U.reduced()) d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    }
    $$('.ln-c', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    $$('.ln-pin, .ln-dev', host).forEach(function (g) { g.addEventListener('click', function () { pick(g.getAttribute('data-id'), true); }); });
    $$('.ln-p', host).forEach(function (b) { b.addEventListener('click', function () { ph = +b.dataset.i; paint(); }); });
    r.addEventListener('input', function () { ph = +r.value; paint(); });
    paint();
  }
  S.register('lines', Lines, 'lines');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 9 (added for cardiomyopathy; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   hearts    "Four hearts": one schematic long-axis heart (RA, RV, LA, LV, aortic root, mitral leaflets) that MORPHS between
 *             types and beats (diastole ↔ systole). Tap a type → the figure morphs, the card shows its rows + "the one thing
 *             to avoid". A dashed outline of the normal LV can stay on for comparison.
 *             { intro? (html), figLabel?, start? (item id), rows:[{key, label}], note? (html), viewBox? (crop of the 340x300
 *               drawing space, e.g. '78 0 262 300' to enlarge the heart on phones; default '0 0 340 300'),
 *               normal?: {d:{geo}, s:{geo}} (reference heart; default built in), labels?:{beat, dia, sys, ghost, avoid, ef, efNote},
 *               items:[{id, label, short, sub?, sev, tag? (chip, e.g. 'Systolic problem'), avoid (html),
 *                 d:{geo}, s:{geo} (diastole / systole geometry; missing keys = the normal heart's),
 *                 marks?:{sam?, lvoto?, mr?, speckle?, balloon?} (systolic anterior motion, LV outflow jet, mitral leak jet,
 *                   sparkling wall, apical balloon highlight), tags?:[{x, y, text ('\n' = new line), anchor?, ax?, ay?, from?:[x, y]}] (figure labels,
 *                 viewBox 340x300; ax/ay = leader-line target, from = its start),
 *                 rows:{<key>: html}}] }
 *             geo (viewBox 340x300; AV plane y = 118, LV axis x = 214): wb (LV half-width at the base), wa (mid / apical
 *               half-width), L (LV length), t (LV wall), sep (basal septal bulge), rv (RV width), lar, rar (LA / RA radius),
 *               amh?, amx, amy (anterior mitral leaflet hinge x and tip x as fractions of wb from the axis, tip y below the
 *               AV plane), 
 *               pmx, pmy (posterior leaflet tip, same units).
 *             The "schematic EF" badge = 1 − Vs / Vd with V ∝ L · ((wb + wa) / 2)² (so the picture and the number agree).
 *   obstruct  Dynamic outflow-obstruction lab (e.g. HOCM): toggle maneuvers / drugs / states → LVOT gradient, murmur grade,
 *             phonocardiogram, preload / afterload / contractility arrows, optional comparison murmur (e.g. aortic stenosis).
 *             { intro? (html), base (resting gradient), min?, max (gauge end), unit?, cuts:[{at, label, sev}],
 *               grades:[{min (gradient), label}] (murmur grade from the gradient), labels?:{...},
 *               items:[{id, label, sub?, icon?, d (gradient change), pre?, aft?, con? (+1 / −1 / 0), ex? (exclusive group id:
 *                 only one item of a group on at a time, e.g. posture), cmp? (+1 louder / −1 softer / 0 same, comparison
 *                 murmur; omit = not a classic bedside sign for it), why (html)}],
 *               compare?:{label, text (html)} , rule? (html) }
 *             gradient = clamp(base + Σ d of the items that are on, min, max).
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, clamp = U.clamp, lerp = U.lerp, reduced = U.reduced;
  var icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* ---------- hearts ---------- */
  var AV = 118, CX = 214;
  var NORMAL = {
    d: { wb: 40, wa: 37, L: 120, t: 10, sep: 0, rv: 44, lar: 28, rar: 26, amh: -0.12, amx: -0.05, amy: 36, pmx: 0.92, pmy: 26 },
    s: { wb: 27, wa: 24, L: 100, t: 14, sep: 0, rv: 36, lar: 24, rar: 22, amh: -0.12, amx: 0.4, amy: 9, pmx: 0.46, pmy: 9 }
  };
  function fill(g, base) { var o = {}; for (var k in base) o[k] = g && g[k] != null ? g[k] : base[k]; return o; }
  function mix(a, b, t) { var o = {}; for (var k in a) o[k] = lerp(a[k], b[k], t); return o; }
  function vol(g) { var w = (g.wb + g.wa) / 2; return g.L * w * w; }
  function efOf(d, s) { return Math.round((1 - vol(s) / vol(d)) * 100); }
  function lvD(g, closed) {
    var x1 = CX - g.wb, x2 = CX + g.wb, L = g.L, a = g.wa, y = AV, f = function (v) { return r1(v); };
    return 'M' + f(x1) + ' ' + y + ' C' + f(x1) + ' ' + f(y + L * 0.3) + ' ' + f(CX - a) + ' ' + f(y + L * 0.4) + ' ' + f(CX - a) + ' ' + f(y + L * 0.62) +
      ' C' + f(CX - a) + ' ' + f(y + L * 0.88) + ' ' + f(CX - a * 0.45) + ' ' + f(y + L) + ' ' + CX + ' ' + f(y + L) +
      ' C' + f(CX + a * 0.45) + ' ' + f(y + L) + ' ' + f(CX + a) + ' ' + f(y + L * 0.88) + ' ' + f(CX + a) + ' ' + f(y + L * 0.62) +
      ' C' + f(CX + a) + ' ' + f(y + L * 0.4) + ' ' + f(x2) + ' ' + f(y + L * 0.3) + ' ' + f(x2) + ' ' + y + (closed ? ' Z' : '');
  }
  function rvD(g) {
    var xr = CX - Math.max(g.wb, g.wa) - g.t, xl = xr - g.rv, Lr = g.L * 0.8, y = AV, f = r1;
    return 'M' + f(xr) + ' ' + y + ' L' + f(xl) + ' ' + y + ' C' + f(xl - 6) + ' ' + f(y + Lr * 0.55) + ' ' + f(xr - g.rv * 0.3) + ' ' + f(y + Lr) + ' ' + f(xr) + ' ' + f(y + Lr) + ' Z';
  }
  function Hearts(host, data) {
    var H = data.hearts, items = H.items, nb = H.normal || NORMAL;
    var Lb = Object.assign({ beat: 'Beating', dia: 'Diastole', sys: 'Systole', ghost: 'Normal outline', avoid: 'The one thing to avoid', ef: 'schematic EF', pick: 'Pick a heart' }, H.labels || {});
    var N = { d: fill(nb.d, NORMAL.d), s: fill(nb.s, NORMAL.s) };
    var G = {}; items.forEach(function (it) { G[it.id] = { d: fill(it.d, N.d), s: fill(it.s, N.s) }; });
    var cur = H.start || items[0].id, from = null, k0 = 0, mode = reduced() ? 'dia' : 'beat', ghost = true, ph = 0, raf = 0, vis = true, t0 = 0;
    host.classList.add('hz');
    host.innerHTML = (H.intro ? '<p class="hz-intro">' + H.intro + '</p>' : '') +
      '<div class="hz-tabs" role="group" aria-label="' + esc(Lb.pick) + '">' + items.map(function (it) {
        return '<button type="button" class="hz-t" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + '" aria-pressed="false"><b>' + esc(it.short) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card hz-card"><div class="hz-grid"><figure class="hz-fig"><svg class="hz-svg" viewBox="' + esc(H.viewBox || '0 0 340 300') + '" role="img" aria-label="">' +
      '<defs><linearGradient id="hzBlood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff8f8f"/><stop offset="1" stop-color="#e45656"/></linearGradient>' +
      '<pattern id="hzSpk" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#c9605c"/><circle cx="2" cy="2" r="1.1" fill="#fff4d6"/><circle cx="5.5" cy="5" r=".8" fill="#fff4d6"/></pattern></defs>' +
      '<ellipse class="hz-atr hz-ra"/><ellipse class="hz-atr hz-la"/><text class="hz-k hz-rak" text-anchor="middle">RA</text><text class="hz-k hz-lak" text-anchor="middle">LA</text>' +
      '<path class="hz-ao" d=""/><text class="hz-k hz-aok" text-anchor="middle">Ao</text>' +   // aortic root drawn over the atria: the ejection arrow clearly enters it
      '<path class="hz-rvw"/><path class="hz-rvc"/><text class="hz-k hz-rvk" text-anchor="middle">RV</text>' +
      '<path class="hz-lvw"/><path class="hz-lvc"/><ellipse class="hz-sep"/>' +
      '<path class="hz-ghost"/>' +
      '<path class="hz-jet hz-flow" marker-end="url(#hzArw)"/><path class="hz-mr"/>' +
      '<defs><marker id="hzArw" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="hz-arwh"/></marker></defs>' +
      '<path class="hz-mv hz-amv"/><path class="hz-mv hz-pmv"/><text class="hz-k hz-lvk" text-anchor="middle">LV</text>' +
      '<g class="hz-tags"></g></svg>' +
      '<div class="hz-ctl"><div class="hz-mode" role="group" aria-label="Heart motion">' +
      [['beat', Lb.beat], ['dia', Lb.dia], ['sys', Lb.sys]].map(function (m) { return '<button type="button" class="chip-b chip-sm hz-m" data-m="' + m[0] + '" aria-pressed="false">' + (m[0] === 'beat' ? icon('play') : '') + esc(m[1]) + '</button>'; }).join('') +
      '</div><button type="button" class="chip-b chip-sm hz-gh" aria-pressed="true">' + esc(Lb.ghost) + '</button></div></figure>' +
      '<div class="hz-info" aria-live="polite"></div></div></div>' + (H.note ? '<p class="fine hz-note">' + H.note + '</p>' : '');
    var svg = $('.hz-svg', host), q = function (s) { return $(s, svg); };
    function geo() {
      var tg = G[cur], d = tg.d, s = tg.s;
      if (from && k0 < 1) { var e = k0 * k0 * (3 - 2 * k0); d = mix(from.d, d, e); s = mix(from.s, s, e); }
      return { d: d, s: s };
    }
    function draw() {
      var gg = geo(), g = mix(gg.d, gg.s, ph), it = find(items, cur), m = it.marks || {};
      var xr = CX - Math.max(g.wb, g.wa) - g.t, rvc = xr - g.rv / 2, x0 = CX - g.wb - g.t + 2;
      q('.hz-ao').setAttribute('d', 'M' + r1(x0) + ' ' + (AV - 2) + ' V22 a10 10 0 0 1 20 0 V' + (AV - 2) + ' Z');
      q('.hz-aok').setAttribute('x', r1(x0 + 10)); q('.hz-aok').setAttribute('y', 40);
      var la = q('.hz-la'), ra = q('.hz-ra'), lax = CX + g.wb * 0.45 + 6, lay = AV - g.lar * 0.8;
      la.setAttribute('cx', r1(lax)); la.setAttribute('cy', r1(lay)); la.setAttribute('rx', r1(g.lar * 1.1)); la.setAttribute('ry', r1(g.lar * 0.85));
      ra.setAttribute('cx', r1(rvc - 4)); ra.setAttribute('cy', r1(AV - g.rar * 0.8)); ra.setAttribute('rx', r1(g.rar * 1.05)); ra.setAttribute('ry', r1(g.rar * 0.85));
      q('.hz-lak').setAttribute('x', r1(lax + 4)); q('.hz-lak').setAttribute('y', r1(lay + 4));
      q('.hz-rak').setAttribute('x', r1(rvc - 4)); q('.hz-rak').setAttribute('y', r1(AV - g.rar * 0.8 + 4));
      var rv = rvD(g); q('.hz-rvw').setAttribute('d', rv); q('.hz-rvc').setAttribute('d', rv);
      q('.hz-rvk').setAttribute('x', r1(rvc)); q('.hz-rvk').setAttribute('y', r1(AV + g.L * 0.4));
      q('.hz-lvw').setAttribute('d', lvD(g)); q('.hz-lvw').style.strokeWidth = r1(g.t * 2) + 'px';
      q('.hz-lvw').classList.toggle('hz-spark', !!m.speckle);
      q('.hz-lvc').setAttribute('d', lvD(g, true));
      q('.hz-lvc').classList.toggle('hz-bal', !!m.balloon && ph > 0.3);
      q('.hz-lvk').setAttribute('x', CX + (m.balloon ? 0 : 4)); q('.hz-lvk').setAttribute('y', r1(AV + g.L * 0.66));
      var se = q('.hz-sep');
      se.setAttribute('cx', r1(CX - g.wb)); se.setAttribute('cy', AV + 26); se.setAttribute('rx', r1(Math.max(0, g.sep))); se.setAttribute('ry', r1(g.sep > 0.5 ? 24 + g.sep * 0.4 : 0));
      var n = mix(N.d, N.s, ph); q('.hz-ghost').setAttribute('d', ghost ? lvD(n, true) : '');
      var ah = [CX + g.wb * (g.amh != null ? g.amh : -0.12), AV], at = [CX + g.amx * g.wb, AV + g.amy], pt = [CX + g.pmx * g.wb, AV + g.pmy];
      q('.hz-amv').setAttribute('d', 'M' + r1(ah[0]) + ' ' + AV + ' Q' + r1((ah[0] + at[0]) / 2 + 4) + ' ' + r1(AV + g.amy * 0.6) + ' ' + r1(at[0]) + ' ' + r1(at[1]));
      q('.hz-pmv').setAttribute('d', 'M' + r1(CX + g.wb) + ' ' + AV + ' Q' + r1((CX + g.wb + pt[0]) / 2) + ' ' + r1(AV + g.pmy * 0.7) + ' ' + r1(pt[0]) + ' ' + r1(pt[1]));
      var sysOn = clamp((ph - 0.25) / 0.6, 0, 1);
      var fl = q('.hz-flow');
      fl.setAttribute('d', 'M' + r1(CX - g.wb * 0.2 + g.sep * 0.5) + ' ' + r1(AV + g.L * 0.5) + ' Q' + r1(x0 + 16) + ' ' + r1(AV + 10) + ' ' + r1(x0 + 10) + ' ' + (AV - 34));
      fl.style.opacity = sysOn.toFixed(2); fl.classList.toggle('hz-obs', !!m.lvoto);
      q('.hz-mr').setAttribute('d', m.mr ? 'M' + r1(CX + g.wb * 0.45) + ' ' + (AV + 4) + ' q 8 -22 26 -34 M' + r1(CX + g.wb * 0.45) + ' ' + (AV + 4) + ' q 16 -14 34 -18' : '');
      q('.hz-mr').style.opacity = sysOn.toFixed(2);
    }
    function tags() {
      var it = find(items, cur);
      $('.hz-tags', svg).innerHTML = (it.tags || []).map(function (t) {
        return (t.ax != null ? '<path class="hz-tl" d="M' + (t.from ? t.from[0] : t.x) + ' ' + (t.from ? t.from[1] : t.y + 3) + ' L' + t.ax + ' ' + t.ay + '"/><circle class="hz-td" cx="' + t.ax + '" cy="' + t.ay + '" r="3"/>' : '') +
          '<text class="hz-tg" x="' + t.x + '" y="' + t.y + '" text-anchor="' + (t.anchor || 'middle') + '">' + String(t.text).split('\n').map(function (l, i) { return '<tspan x="' + t.x + '" dy="' + (i ? '1.15em' : '0') + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
      }).join('');
    }
    function info() {
      var it = find(items, cur), tg = G[cur];
      pressed($$('.hz-t', host), function (b) { return b.dataset.id === cur; });
      $('.hz-card', host).setAttribute('style', sevVars(it.sev));
      svg.setAttribute('aria-label', 'Schematic heart, ' + it.label + ': ' + (it.figText || it.sub || ''));
      $('.hz-info', host).innerHTML = '<h3 class="hz-h">' + esc(it.label) + '</h3><p class="hz-badges">' + (it.tag ? '<span class="hz-chip">' + esc(it.tag) + '</span>' : '') +
        '<span class="hz-ef" title="' + esc(Lb.efNote || '') + '">' + esc(Lb.ef) + ' ≈ <b>' + efOf(tg.d, tg.s) + '%</b></span></p>' +
        '<dl class="spec-kv hz-kv">' + H.rows.map(function (r) { return '<div><dt>' + esc(r.label) + '</dt><dd>' + (it.rows[r.key] || '—') + '</dd></div>'; }).join('') + '</dl>' +
        '<p class="hz-avoid">' + icon('block') + '<span><b>' + esc(Lb.avoid) + ':</b> ' + it.avoid + '</span></p>';
      tags();
    }
    function frame(ts) {
      raf = 0;
      if (from && k0 < 1) { k0 = clamp(k0 + 0.06, 0, 1); }
      if (mode === 'beat') {
        if (!t0) t0 = ts; var c = ((ts - t0) / 900) % 1;
        ph = c < 0.3 ? Math.sin(c / 0.3 * Math.PI / 2) : c < 0.55 ? Math.cos((c - 0.3) / 0.25 * Math.PI / 2) : 0;
      }
      draw();
      if (vis && (mode === 'beat' || (from && k0 < 1))) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && vis) raf = requestAnimationFrame(frame); }
    function setMode(m) {
      mode = m; if (m === 'dia') ph = 0; if (m === 'sys') ph = 1;
      pressed($$('.hz-m', host), function (b) { return b.dataset.m === mode; });
      if (m !== 'beat') draw(); kick();
    }
    function pick(id) {
      if (id === cur) return;
      var g = geo(); from = { d: g.d, s: g.s }; k0 = reduced() ? 1 : 0; cur = id; info();
      if (reduced()) { from = null; draw(); } else kick();
    }
    $$('.hz-t', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    $$('.hz-m', host).forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.m); }); });
    $('.hz-gh', host).addEventListener('click', function () { ghost = !ghost; this.setAttribute('aria-pressed', ghost ? 'true' : 'false'); draw(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (vis) kick(); }).observe(host);
    }
    info(); setMode(mode); draw();
    host.hzState = function () { return { cur: cur, mode: mode, ph: ph, ef: efOf(G[cur].d, G[cur].s) }; };   // for tests / debugging
  }

  /* ---------- obstruct: dynamic LV outflow obstruction lab ---------- */
  function Obstruct(host, data) {
    var O = data.obstruct, items = O.items, on = {}, last = null;
    var Lb = Object.assign({ grad: 'LVOT gradient', murmur: 'Murmur', rest: 'at rest', tap: 'Tap a maneuver, drug or state (more than one can be on).', reset: 'Back to rest', louder: 'louder', softer: 'softer', same: 'no change', pre: 'Preload', aft: 'Afterload', con: 'Contractility', items: 'Maneuvers, drugs and states', phono: 'Phonocardiogram: S1 – murmur – S2' }, O.labels || {});
    var min = O.min != null ? O.min : 5, max = O.max, unit = O.unit || 'mmHg';
    host.classList.add('ob');
    host.innerHTML = (O.intro ? '<p class="ob-intro">' + O.intro + '</p>' : '') +
      '<div class="card ob-card"><div class="ob-grid"><div class="ob-left">' +
      '<svg class="ob-svg" viewBox="0 0 200 150" role="img" aria-label="Left ventricular outflow tract: thick septum on the left, mitral leaflet on the right">' +
      '<path class="ob-ao" d="M58 0 H128 V46 H58 Z"/><path class="ob-aow" d="M58 0 V46 M128 0 V46"/><text class="hz-k" x="164" y="24" text-anchor="middle">Aorta</text>' +
      '<path class="ob-lv" d="M30 50 H190 V150 H30 Z"/><path class="ob-septum" d="M0 40 H62 C92 56 96 92 70 120 C56 136 30 150 0 150 Z"/><text class="ob-sl" x="26" y="100">septum</text>' +
      '<path class="ob-leaf" d=""/><g class="ob-jet"></g><text class="ob-gt" x="150" y="140" text-anchor="middle">LV</text></svg>' +
      '<div class="ob-read"><div class="ob-num"><small>' + esc(Lb.grad) + '</small><b class="ob-g">--</b><em>' + esc(unit) + '</em></div>' +
      '<div class="ob-bar" aria-hidden="true"><i class="ob-fill"></i>' + O.cuts.map(function (c) { return '<span class="ob-cut" style="left:' + (c.at / max * 100) + '%"><em>' + esc(c.label) + '</em></span>'; }).join('') + '</div>' +
      '<p class="ob-st"></p></div></div>' +
      '<div class="ob-right"><p class="eyebrow ob-ph">' + icon('steth') + esc(Lb.phono) + '</p><svg class="ob-pcg" viewBox="0 0 260 84" role="img" aria-label=""></svg>' +
      '<div class="ob-mur"></div><div class="ob-arw"></div>' + (O.compare ? '<p class="ob-cmp"></p>' : '') + '</div></div>' +
      '<p class="eyebrow ob-ih">' + esc(Lb.items) + '</p><div class="ob-items" role="group" aria-label="' + esc(Lb.items) + '">' + items.map(function (it) {
        return '<button type="button" class="ob-i" data-id="' + esc(it.id) + '" aria-pressed="false">' + icon(it.icon || 'pulse') + '<span><b>' + esc(it.label) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</span><em class="ob-dir" aria-hidden="true"></em></button>';
      }).join('') + '</div><div class="ob-why" aria-live="polite"></div>' +
      '<div class="ob-foot"><button type="button" class="btn btn-ghost btn-sm ob-reset">' + icon('refresh') + esc(Lb.reset) + '</button></div></div>' +
      (O.rule ? '<p class="ob-rule">' + O.rule + '</p>' : '');
    function grad() { var g = O.base; items.forEach(function (it) { if (on[it.id]) g += it.d; }); return clamp(g, min, max); }
    function grade(g) { var r = O.grades[0]; O.grades.forEach(function (x, i) { if (g >= x.min) r = x; }); return r; }
    function sum(k) { var s = 0; items.forEach(function (it) { if (on[it.id]) s += it[k] || 0; }); return s; }
    function arw(v) { return v > 0 ? '<span class="ob-up">↑</span>' : v < 0 ? '<span class="ob-dn">↓</span>' : '<span class="ob-nl">↔</span>'; }
    function sevOf(g) { var s = 'normal'; O.cuts.forEach(function (c) { if (g >= c.at) s = c.sev; }); return s; }
    function paint() {
      var g = grad(), gr = grade(g), gi = O.grades.indexOf(gr), base = grade(O.base), bi = O.grades.indexOf(base), sv = sevOf(g);
      $('.ob-card', host).setAttribute('style', sevVars(sv));
      $('.ob-g', host).textContent = Math.round(g);
      $('.ob-fill', host).style.width = (g / max * 100) + '%';
      var any = items.some(function (it) { return on[it.id]; });
      $('.ob-st', host).innerHTML = any ? (g > O.base ? '▲ ' : g < O.base ? '▼ ' : '') + esc(Lb.rest) + ': ' + O.base + ' ' + esc(unit) : esc(Lb.rest);
      // phonocardiogram: S1, crescendo–decrescendo bars, S2
      var amp = 5 + gi * 7, bars = '';
      for (var i = 0; i < 30; i++) { var x = 52 + i * 4.6, e = 1 - Math.abs((i - 14.5) / 15), h = Math.max(1.5, amp * e * (0.82 + 0.18 * Math.sin(i * 2.3))); bars += '<rect x="' + r1(x) + '" y="' + r1(42 - h) + '" width="2.4" height="' + r1(h * 2) + '" rx="1"/>'; }
      var pcg = $('.ob-pcg', host);
      pcg.innerHTML = '<path class="ob-base" d="M6 42H254"/><rect class="ob-s" x="30" y="16" width="6" height="52" rx="2"/><text class="ob-sk" x="33" y="82" text-anchor="middle">S1</text><g class="ob-bars">' + bars + '</g><rect class="ob-s" x="200" y="22" width="5" height="40" rx="2"/><text class="ob-sk" x="202" y="82" text-anchor="middle">S2</text>';
      pcg.setAttribute('aria-label', 'Systolic crescendo-decrescendo murmur, grade ' + gr.label);
      var dir = gi !== bi ? gi - bi : g - O.base;   // same grade band: louder / softer still follows the gradient
      $('.ob-mur', host).innerHTML = '<span class="ob-ml">' + esc(Lb.murmur) + '</span><b class="ob-gr">' + esc(gr.label) + '</b>' + (any ? '<span class="ob-cm ' + (dir > 0 ? 'ob-up' : dir < 0 ? 'ob-dn' : 'ob-nl') + '">' + (dir > 0 ? esc(Lb.louder) : dir < 0 ? esc(Lb.softer) : esc(Lb.same)) + '</span>' : '');
      $('.ob-arw', host).innerHTML = [['pre', Lb.pre], ['aft', Lb.aft], ['con', Lb.con]].map(function (k) { return '<span class="ob-a"><small>' + esc(k[1]) + '</small>' + arw(sum(k[0])) + '</span>'; }).join('');
      if (O.compare) {
        var used = items.filter(function (it) { return on[it.id] && it.cmp != null; }), c = 0; used.forEach(function (it) { c += it.cmp; });
        $('.ob-cmp', host).innerHTML = icon('info') + '<span><b>' + esc(O.compare.label) + ':</b> ' + (used.length ? (c > 0 ? '<b class="ob-up">' + esc(Lb.louder) + '</b> ' : c < 0 ? '<b class="ob-dn">' + esc(Lb.softer) + '</b> ' : '<b>' + esc(Lb.same) + '</b> ') + '(' + used.map(function (it) { return esc(it.label); }).join(', ') + '). ' : '') + O.compare.text + '</span>';
      }
      // LVOT picture: the leaflet swings toward the septum as the gradient rises
      var k = clamp((g - min) / (max * 0.75), 0, 1), tipX = lerp(150, 80, k), tipY = lerp(116, 64, k);
      $('.ob-leaf', host).setAttribute('d', 'M190 54 Q' + r1(lerp(176, 130, k)) + ' ' + r1(lerp(96, 60, k)) + ' ' + r1(tipX) + ' ' + r1(tipY));
      var jets = Math.round(1 + k * 4), jh = '';
      for (var j = 0; j < jets; j++) jh += '<path d="M' + (78 + j * 9) + ' 46 q' + (j % 2 ? 6 : -6) + ' -12 0 -24 q' + (j % 2 ? -6 : 6) + ' -10 0 -20"/>';
      $('.ob-jet', host).innerHTML = jh; $('.ob-jet', host).setAttribute('class', 'ob-jet' + (g >= O.cuts[0].at ? ' hot' : ''));
      $$('.ob-i', host).forEach(function (b) {
        var it = find(items, b.dataset.id), o = !!on[it.id];
        b.setAttribute('aria-pressed', o ? 'true' : 'false');
        $('.ob-dir', b).textContent = o ? (it.d > 0 ? '▲' : it.d < 0 ? '▼' : '') : '';
        b.classList.toggle('up', o && it.d > 0); b.classList.toggle('dn', o && it.d < 0);
      });
      var w = last ? find(items, last) : null;
      $('.ob-why', host).innerHTML = w ? '<p class="' + (w.d > 0 ? 'ob-wu' : 'ob-wd') + '">' + (w.d > 0 ? '▲ ' : '▼ ') + '<b>' + esc(w.label) + (on[w.id] ? '' : ' (off)') + ':</b> ' + w.why + '</p>' : '<p class="ob-hint">' + icon('hand') + esc(Lb.tap) + '</p>';
    }
    $$('.ob-i', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var it = find(items, b.dataset.id), v = !on[it.id];
        if (v && it.ex) items.forEach(function (x) { if (x.ex === it.ex) on[x.id] = false; });
        on[it.id] = v; last = it.id; paint();
      });
    });
    $('.ob-reset', host).addEventListener('click', function () { on = {}; last = null; paint(); });
    paint();
    host.obState = function () { var g = grad(); return { grad: g, grade: grade(g).label }; };
  }

  S.register('hearts', Hearts, 'hearts');
  S.register('obstruct', Obstruct, 'obstruct');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 10 (added for conduction defects; generic, backward-compatible). Same loading rules as above.
 * Uses the part 5 rhythm library (CardioUI.rhythm), incl. its conduction-defect rhythms (lqt, wpw, pafib, tdprun, brug).
 *
 * LEAD SNIPPETS  CardioUI.lead(shape, opts?) -> svg html: one or more beats of ONE 12-lead lead on ECG paper
 *   (25 mm/s, 10 mm/mV; viewBox in mm). shape = a library id (CardioUI.leads) or a custom morphology
 *   {comps:[[amp (mm, − = down), centre (s from beat start; QRS onset ≈ 0.20 s), sigma left (s), sigma right? (s)]]}.
 *   opts: {beats (2), rr (s, 0.9), sec?, h (mm, 30), base? (baseline y, mm), label (lead name, drawn top-left), aria?, cls?,
 *          marks?:[{a, b (s), label, y? (mm)}] (caliper brackets)}.
 *   Library ids: n-ii, n-v1, n-v6 (normal), rbbb-v1 (rsR'), rbbb-v6 (wide slurred S), lbbb-v1 (QS, discordant ST ↑),
 *   lbbb-v6 (broad notched R, discordant ST ↓ / T inversion), brug-v1, brug-v2 (coved ST ↑ → negative T), lafb-i (qR),
 *   lafb-avf (rS), wpw-ii (short PR + delta wave). Teaching morphologies, not to exact scale.
 *
 * DATA FORMAT  (? = optional)
 *   wiring    "The wiring": a schematic heart with the conduction system (SA node, internodal paths, AV node, His,
 *             right bundle, left anterior + posterior fascicles, Purkinje) and an accessory pathway (Kent bundle).
 *             Tabs light up where the problem lives and swap the matching ECG (rhythm strip and / or lead snippets).
 *             { intro? (html), start? (tab id), rows:[{key, label}], labels?:{pick, danger, ecg, flow},
 *               note? (html), figLabel?,
 *               tabs:[{id, label, short, sub?, sev, tag?, figText (aria),
 *                 on?:[parts] (lit), flow?:[parts] (animated impulse), rev?:[parts] (impulse runs backward: retrograde),
 *                 block?:[parts] (X: blocked), slow?: true (ventricles repolarize slowly: glow), af?: true (chaotic atria),
 *                 zone?:['rvot'|'pre'|'vent'] (shaded areas: RV outflow tract, pre-excited LV wall, ventricles),
 *                 hide?:[parts] (e.g. ['kent'] when there is no accessory pathway), hit?:[parts] (tapping one opens this tab),
 *                 tags?:[{x, y, text ('\n' = new line), anchor?}] (figure labels, viewBox 320x300),
 *                 strip?:{rhythm, rate?, qt?, sec? (default 4), label?, marks?:[{a, b (s from strip start), label}]},
 *                 leads?:[{shape, label, marks?, rr?, beats?, h?, base?}] (lead snippets), cap? (figure caption for this tab;
 *                 default: figLabel),
 *                 rows:{<key>: html}, danger? (html), link?:{label, href}}] }
 *             parts: sa, atr, av, his, rbb, lbb, lafb, lpfb, purk, kent, vent.
 *   qtlab     QT / QTc lab: QT + heart-rate sliders (+ baseline QTc) → R-R, Bazett and Fridericia QTc with the math shown, sex-
 *             specific cut-offs, a live strip with calipers, and risk-factor toggles that move a torsades-risk meter.
 *             { intro? (html), qt:{min, max, step, value}, hr:{min, max, step, value}, base?:{min, max, step, value}
 *               (each slider: neutral?: true = plain grey track instead of the green→red risk gradient),
 *               sex?:'m'|'f' (start), cut:{normM, normF (upper normal), m, f (prolonged above), high (e.g. 500), delta (e.g. 60)},
 *               qtcPts?:{border, prolonged, high, delta} (meter points from the QTc), groups:[{id, label}],
 *               risks:[{id, label, group, pts, tip (html), sex? ('f'|'m': chip mirrors the sex toggle)}], levels:[{max?, label, sev, text (html)}] (last = no max),
 *               meterMax?, presets?:[{label, vals:{qt, hr, base?, sex?}, risks?:[ids]}], measure?:[html], note? (html),
 *               labels?:{...} }
 *             RR = 60 ÷ HR; Bazett QTc = QT ÷ √RR; Fridericia QTc = QT ÷ ∛RR (RR in s). QT ≥ 0.9 × RR = not measurable.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU || !CU.rhythm) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, clamp = U.clamp, uid = U.uid;
  var icon = S.icon, RH = CU.rhythm;
  U.addIcons({ ruler: '<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>' });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function AG(x, m, sl, sr) { var d = (x - m) / (x < m ? sl : (sr || sl)); return Math.exp(-0.5 * d * d); }

  /* ------------------------------------------------------------ lead snippet library (mm, s from beat start) */
  var P2 = [1.4, 0.09, 0.02], P1 = [0.8, 0.09, 0.02];
  var LEADS = {
    'n-ii': [P2, [-0.6, 0.212, 0.006], [10, 0.235, 0.0095], [-2, 0.26, 0.008], [2.8, 0.5, 0.05, 0.036]],
    'n-v1': [P1, [2, 0.22, 0.008], [-9, 0.25, 0.012], [1, 0.49, 0.05, 0.04]],
    'n-v6': [[1.2, 0.09, 0.02], [-1, 0.208, 0.005], [12, 0.235, 0.01], [-1.5, 0.262, 0.008], [3, 0.5, 0.05, 0.036]],
    'rbbb-v1': [P1, [3, 0.22, 0.009], [-3.2, 0.252, 0.009], [8, 0.292, 0.012, 0.016], [-2.2, 0.52, 0.05, 0.04]],
    'rbbb-v6': [[1.2, 0.09, 0.02], [-0.8, 0.208, 0.005], [11, 0.232, 0.01], [-3.5, 0.29, 0.02, 0.026], [2.5, 0.53, 0.05, 0.036]],
    'lbbb-v1': [P1, [0.6, 0.215, 0.007], [-15, 0.272, 0.03, 0.028], [2, 0.37, 0.03, 0.06], [3.2, 0.52, 0.05, 0.045]],
    'lbbb-v6': [[1.2, 0.09, 0.02], [9, 0.242, 0.016], [10, 0.302, 0.018], [-1.2, 0.38, 0.03, 0.05], [-3, 0.52, 0.05, 0.04]],
    'brug-v1': [P1, [2, 0.218, 0.008], [-2, 0.25, 0.01], [3.6, 0.29, 0.012, 0.09], [-2.2, 0.54, 0.05, 0.05]],
    'brug-v2': [P1, [3, 0.218, 0.008], [-2.6, 0.25, 0.01], [3.2, 0.29, 0.012, 0.085], [-1.6, 0.54, 0.05, 0.05]],
    'lafb-i': [[1.2, 0.09, 0.02], [-1, 0.21, 0.006], [11, 0.24, 0.011], [-0.5, 0.27, 0.008], [2.5, 0.5, 0.05, 0.036]],
    'lafb-avf': [[1, 0.09, 0.02], [2.5, 0.22, 0.008], [-9, 0.255, 0.013], [0.8, 0.5, 0.05, 0.036]],
    'wpw-ii': [[1.4, 0.115, 0.02], [3.6, 0.252, 0.028, 0.014], [9.2, 0.282, 0.011], [-2.2, 0.314, 0.011], [1.2, 0.52, 0.05, 0.036]]
  };
  function leadSVG(shape, o) {
    o = o || {};
    var comps = typeof shape === 'string' ? LEADS[shape] : (shape && shape.comps);
    if (!comps) { U.warn('CardioUI.lead: unknown shape ' + shape); comps = LEADS['n-ii']; }
    var rr = o.rr || 0.9, beats = o.beats || 2, sec = o.sec || beats * rr, H = o.h || 30, base = o.base != null ? o.base : H * 0.55;
    var W = sec * 25, gid = uid('ldg'), d = '', n = Math.round(sec / 0.004);
    function f(t) { var bt = ((t % rr) + rr) % rr, v = 0; comps.forEach(function (c) { v += c[0] * AG(bt, c[1], c[2], c[3]); }); return v; }
    for (var i = 0; i <= n; i++) { var t = i * 0.004; d += (i ? 'L' : 'M') + (t * 25).toFixed(2) + ' ' + clamp(base - f(t), -2, H + 2).toFixed(2); }
    var marks = (o.marks || []).map(function (m) {
      var x0 = m.a * 25, x1 = m.b * 25, y = m.y != null ? m.y : H - 3;
      return '<path class="ld-cal" d="M' + x0.toFixed(2) + ' ' + y + 'H' + x1.toFixed(2) + 'M' + x0.toFixed(2) + ' ' + (y - 1.2) + 'V' + (y + 1.2) + 'M' + x1.toFixed(2) + ' ' + (y - 1.2) + 'V' + (y + 1.2) + '"/>' +
        '<text class="ld-ct" x="' + ((x0 + x1) / 2).toFixed(2) + '" y="' + (y - 1.4) + '" text-anchor="middle">' + esc(m.label) + '</text>';
    }).join('');
    return '<svg class="rs ld' + (o.cls ? ' ' + o.cls : '') + '" viewBox="0 0 ' + W.toFixed(2) + ' ' + H + '" role="img" aria-label="' + esc(o.aria || ('Lead ' + (o.label || '') + ' ECG complex')) + '">' +
      '<defs><pattern id="' + gid + '" width="5" height="5" patternUnits="userSpaceOnUse"><path class="rs-g1" d="M1 0V5M2 0V5M3 0V5M4 0V5M0 1H5M0 2H5M0 3H5M0 4H5"/><path class="rs-g5" d="M0 0V5M0 0H5"/></pattern></defs>' +
      '<rect class="rs-bg" width="' + W.toFixed(2) + '" height="' + H + '"/><rect width="' + W.toFixed(2) + '" height="' + H + '" fill="url(#' + gid + ')"/>' +
      '<path class="rs-ln" d="' + d + '"/>' + marks + (o.label ? '<text class="ld-lb" x="1.2" y="4.2">' + esc(o.label) + '</text>' : '') + '</svg>';
  }
  CU.leads = LEADS; CU.lead = leadSVG;

  // marks (calipers) over a rhythm strip, in mm units
  function stripMarks(marks, H) {
    return (marks || []).map(function (m, i) {
      var x0 = m.a * 25, x1 = m.b * 25, y = m.y != null ? m.y : H - 2.5 - (i % 2) * 5.2;
      return '<path class="ld-cal" d="M' + x0.toFixed(2) + ' ' + y + 'H' + x1.toFixed(2) + 'M' + x0.toFixed(2) + ' ' + (y - 1.2) + 'V' + (y + 1.2) + 'M' + x1.toFixed(2) + ' ' + (y - 1.2) + 'V' + (y + 1.2) + '"/>' +
        '<text class="ld-ct" x="' + ((x0 + x1) / 2).toFixed(2) + '" y="' + (y - 1.4) + '" text-anchor="middle">' + esc(m.label) + '</text>';
    }).join('');
  }

  /* ------------------------------------------------------------ wiring: conduction system map + ECG per defect */
  var BLOCK_AT = { av: [146, 128], his: [148, 143], rbb: [132, 196], lbb: [158, 160], lafb: [196, 152], lpfb: [176, 206] };
  function wiringSVG() {
    return '<svg class="wr-svg" viewBox="0 0 320 300" role="img" aria-label="">' +
      '<path class="wr-v" data-part="vent" d="M60 126 C44 172 72 236 150 278 C228 236 256 172 240 126 C220 112 196 110 176 118 L150 134 L124 118 C104 110 80 112 60 126Z"/>' +
      '<path class="wr-a" data-part="atrw" d="M60 122 C42 80 66 36 112 34 C128 34 140 42 150 54 C160 42 172 34 188 34 C234 36 258 80 240 122 C218 110 194 108 176 116 L150 130 L124 116 C106 108 82 110 60 122Z"/>' +
      '<ellipse class="wr-zone" data-zone="rvot" cx="114" cy="150" rx="30" ry="17"/>' +
      '<ellipse class="wr-zone" data-zone="pre" cx="220" cy="162" rx="21" ry="27"/>' +
      '<path class="wr-sep" d="M150 134 V270"/>' +
      '<g class="wr-fibw" aria-hidden="true"><path d="M70 92 q6 -8 12 0 t12 0 t12 0 t12 0M84 70 q5 -7 10 0 t10 0 t10 0M166 70 q5 -7 10 0 t10 0 t10 0 t10 0M178 94 q6 -8 12 0 t12 0 t12 0"/></g>' +
      '<text x="72" y="106" class="wr-lb">RA</text><text x="202" y="88" class="wr-lb">LA</text><text x="92" y="214" class="wr-lb">RV</text><text x="204" y="214" class="wr-lb">LV</text>' +
      '<g class="wr-cs">' +
      '<path class="wr-p" data-part="atr" d="M82 58 C100 76 118 100 140 124M82 58 C110 48 158 52 200 72M82 58 C86 86 106 112 138 126"/>' +
      '<path class="wr-p" data-part="his" d="M146 134 L150 152"/>' +
      '<path class="wr-p" data-part="rbb" d="M150 152 C140 180 128 214 120 246"/>' +
      '<path class="wr-p" data-part="lbb" d="M150 152 C156 157 160 161 164 166"/>' +
      '<path class="wr-p" data-part="lafb" d="M164 166 C184 160 204 150 222 138"/>' +
      '<path class="wr-p" data-part="lpfb" d="M164 166 C176 196 186 224 192 250"/>' +
      '<path class="wr-p wr-pk" data-part="purk" d="M120 246 C108 252 94 240 86 222M120 246 C132 262 144 270 150 272M192 250 C202 254 214 240 222 222M222 138 C232 150 238 164 238 182M192 250 C178 264 162 270 150 272M86 222 C80 200 78 170 84 148"/>' +
      '<path class="wr-p wr-kent" data-part="kent" d="M226 98 C238 112 238 128 230 144"/>' +
      '<circle class="wr-n" data-part="sa" cx="82" cy="58" r="8"/><circle class="wr-n" data-part="av" cx="144" cy="128" r="8"/>' +
      '</g><g class="wr-x"></g>' +
      '<g class="wr-nl" aria-hidden="true"><text x="64" y="44" class="wr-nt">SA</text><text x="116" y="146" class="wr-nt" text-anchor="end">AV</text>' +
      '<text x="156" y="148" class="wr-nt wr-sm">His</text><text x="246" y="116" class="wr-nt wr-sm wr-kt">Kent</text></g>' +
      '<g class="wr-tags"></g></svg>';
  }
  function Wiring(host, data) {
    var Wd = data.wiring, tabs = Wd.tabs, cur = Wd.start || tabs[0].id;
    var Lb = Object.assign({ pick: 'Pick a problem', danger: 'The danger', ecg: 'On the ECG', flow: 'Moving dashes = the impulse' }, Wd.labels || {});
    host.classList.add('wr');
    host.innerHTML = (Wd.intro ? '<p class="wr-intro">' + Wd.intro + '</p>' : '') +
      '<div class="wr-tabs" role="group" aria-label="' + esc(Lb.pick) + '" style="--n:' + tabs.length + ';--nm:' + (tabs.length % 3 === 0 ? 3 : 2) + '">' + tabs.map(function (t) {
        return '<button type="button" class="wr-t" data-id="' + esc(t.id) + '" style="' + sevVars(t.sev) + '" aria-pressed="false"><b>' + esc(t.short) + '</b>' + (t.sub ? '<small>' + esc(t.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card wr-card"><div class="wr-grid"><figure class="wr-fig">' + wiringSVG() + '<figcaption class="fine wr-cap">' + esc(Wd.figLabel || Lb.flow) + '</figcaption></figure>' +
      '<div class="wr-info" aria-live="polite"></div></div></div>' + (Wd.note ? '<p class="fine wr-note">' + Wd.note + '</p>' : '');
    var svg = $('.wr-svg', host);
    function show(id) {
      cur = id; var t = find(tabs, id);
      pressed($$('.wr-t', host), function (b) { return b.dataset.id === id; });
      $('.wr-card', host).setAttribute('style', sevVars(t.sev));
      svg.setAttribute('aria-label', 'Conduction system: ' + t.label + '. ' + (t.figText || ''));
      $('.wr-cap', host).textContent = t.cap || Wd.figLabel || Lb.flow;
      $$('[data-part]', svg).forEach(function (n) {
        var p = n.getAttribute('data-part');
        n.classList.toggle('on', (t.on || []).indexOf(p) >= 0);
        n.classList.toggle('flow', (t.flow || []).indexOf(p) >= 0);
        n.classList.toggle('rev', (t.rev || []).indexOf(p) >= 0);
        n.classList.toggle('off', (t.block || []).indexOf(p) >= 0);
        n.classList.toggle('gone', (t.hide || []).indexOf(p) >= 0);
      });
      $$('[data-zone]', svg).forEach(function (z) { z.classList.toggle('on', (t.zone || []).indexOf(z.getAttribute('data-zone')) >= 0); });
      $('.wr-kt', svg).classList.toggle('gone', (t.hide || []).indexOf('kent') >= 0);
      svg.classList.toggle('wr-slow', !!t.slow); svg.classList.toggle('wr-af', !!t.af);
      $('.wr-x', svg).innerHTML = (t.block || []).map(function (p) {
        var c = BLOCK_AT[p]; if (!c) return '';
        return '<path d="M' + (c[0] - 7) + ' ' + (c[1] - 7) + 'l14 14M' + (c[0] + 7) + ' ' + (c[1] - 7) + 'l-14 14"/>';
      }).join('');
      $('.wr-tags', svg).innerHTML = (t.tags || []).map(function (g) {
        var lines = String(g.text).split('\n');
        return '<text class="wr-tg" x="' + g.x + '" y="' + g.y + '" text-anchor="' + (g.anchor || 'middle') + '">' + lines.map(function (l, i) { return '<tspan x="' + g.x + '" dy="' + (i ? 13 : 0) + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
      }).join('');
      var ecg = '';
      if (t.strip) {
        var H = 30, sx = t.strip;
        ecg += '<div class="wr-strip">' + RH.strip(sx.rhythm, { rate: sx.rate, qt: sx.qt, sec: sx.sec || 4, h: H, label: sx.label || t.label, over: stripMarks(sx.marks, H) + (sx.lead ? '<text class="ld-lb" x="1.2" y="4.2">' + esc(sx.lead) + '</text>' : '') }) + '</div>';
      }
      if (t.leads && t.leads.length) ecg += '<div class="wr-leads" style="--n:' + t.leads.length + '">' + t.leads.map(function (l) {
        return '<div class="wr-lead">' + leadSVG(l.shape, { label: l.label, marks: l.marks, rr: l.rr, beats: l.beats || 1, h: l.h, base: l.base, aria: l.aria || ('Lead ' + l.label + ': ' + t.label) }) + '</div>';
      }).join('') + '</div>';
      $('.wr-info', host).innerHTML = '<h3 class="wr-h">' + esc(t.label) + '</h3>' + (t.tag ? '<p class="wr-badges"><span class="hz-chip">' + esc(t.tag) + '</span></p>' : '') +
        '<div class="wr-ecg"><p class="eyebrow wr-el">' + icon('ecg') + ' ' + esc(Lb.ecg) + '</p>' + ecg + '</div>' +
        '<dl class="spec-kv wr-kv">' + Wd.rows.map(function (r) { return t.rows[r.key] ? '<div><dt>' + esc(r.label) + '</dt><dd>' + t.rows[r.key] + '</dd></div>' : ''; }).join('') + '</dl>' +
        (t.danger ? '<p class="hz-avoid wr-danger">' + icon('warn') + '<span><b>' + esc(Lb.danger) + ':</b> ' + t.danger + '</span></p>' : '') +
        (t.link ? '<p class="wr-link"><a class="btn btn-sm btn-ghost" href="' + esc(t.link.href) + '">' + icon('right') + esc(t.link.label) + '</a></p>' : '');
    }
    $$('.wr-t', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    svg.addEventListener('click', function (e) {
      var n = e.target.closest ? e.target.closest('[data-part],[data-zone]') : null; if (!n) return;
      var p = n.getAttribute('data-part') || n.getAttribute('data-zone');
      var hit = tabs.filter(function (t) { return (t.hit || []).indexOf(p) >= 0; })[0];
      if (hit) show(hit.id);
    });
    show(cur);
  }

  /* ------------------------------------------------------------ qtlab: QT / QTc calculator + torsades-risk meter */
  function QtLab(host, data) {
    var Q = data.qtlab, Lb = Object.assign({ qt: 'Measured QT', hr: 'Heart rate', base: 'Baseline QTc', sex: 'Sex', m: 'Male', f: 'Female', bz: 'Bazett', fr: 'Fridericia', rr: 'R-R interval',
      risks: 'Add risk factors', meter: 'Torsades risk (teaching meter)', measure: 'How to measure', presets: 'Try', reset: 'Clear risk factors', delta: 'Change from baseline' }, Q.labels || {});
    var cut = Q.cut, st = { qt: Q.qt.value, hr: Q.hr.value, base: Q.base ? Q.base.value : null, sex: Q.sex || 'f', on: {} };
    var QP = Object.assign({ border: 1, prolonged: 2, high: 4, delta: 2 }, Q.qtcPts || {});
    var mMax = Q.meterMax || 16;
    function slider(k, d) {
      return '<label class="ql-sl"><span class="ql-sh"><span>' + esc(Lb[k]) + '</span><b class="ql-sv" data-k="' + k + '"></b></span>' +
        '<input type="range" class="ql-in' + (d.neutral ? ' rng-neu' : '') + '" data-k="' + k + '" min="' + d.min + '" max="' + d.max + '" step="' + d.step + '" value="' + d.value + '" aria-label="' + esc(Lb[k]) + '"></label>';
    }
    host.classList.add('ql');
    host.innerHTML = (Q.intro ? '<p class="ql-intro">' + Q.intro + '</p>' : '') +
      '<div class="ql-grid"><div class="card ql-calc">' +
      '<div class="ql-top"><div class="seg seg-sm ql-sex" role="group" aria-label="' + esc(Lb.sex) + '"><button type="button" class="seg-b" data-s="f"><b>' + esc(Lb.f) + '</b></button><button type="button" class="seg-b" data-s="m"><b>' + esc(Lb.m) + '</b></button></div>' +
      (Q.presets ? '<div class="ql-pre" role="group" aria-label="' + esc(Lb.presets) + '"><span class="fine">' + esc(Lb.presets) + ':</span>' + Q.presets.map(function (p, i) { return '<button type="button" class="chip-b chip-sm ql-p" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div>' : '') + '</div>' +
      slider('qt', Q.qt) + slider('hr', Q.hr) + (Q.base ? slider('base', Q.base) : '') +
      '<div class="ql-strip"></div>' +
      '<div class="ql-out" aria-live="polite"></div>' +
      (Q.measure ? '<details class="ql-how"><summary>' + icon('ruler') + ' ' + esc(Lb.measure) + '</summary><ul>' + Q.measure.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul></details>' : '') +
      '</div><div class="card ql-risk"><p class="eyebrow">' + icon('warn') + ' ' + esc(Lb.risks) + '</p>' +
      Q.groups.map(function (g) {
        return '<p class="ql-gl">' + esc(g.label) + '</p><div class="ql-rs" role="group" aria-label="' + esc(g.label) + '">' + Q.risks.filter(function (r) { return r.group === g.id; }).map(function (r) {
          return '<button type="button" class="chip-b chip-sm ql-r" data-id="' + esc(r.id) + '" aria-pressed="false">' + esc(r.label) + '</button>';
        }).join('') + '</div>';
      }).join('') +
      '<div class="ql-meter"><div class="ql-mh"><span>' + esc(Lb.meter) + '</span><b class="ql-ml"></b></div><div class="ql-mt" aria-hidden="true"><i></i></div><p class="ql-mtx"></p></div>' +
      '<p class="ql-tip" aria-live="polite"></p><button type="button" class="btn btn-ghost btn-sm ql-reset">' + icon('refresh') + esc(Lb.reset) + '</button></div></div>' +
      (Q.note ? '<p class="fine ql-note">' + Q.note + '</p>' : '');
    function calc() {
      var rr = 60 / st.hr, sq = Math.sqrt(rr), cb = Math.cbrt(rr), bz = st.qt / sq, fr = st.qt / cb;
      return { rr: rr, sq: sq, cb: cb, bz: bz, fr: fr, bad: st.qt >= rr * 1000 * 0.9 };
    }
    function band(qtc) {
      var nl = st.sex === 'm' ? cut.normM : cut.normF, pr = st.sex === 'm' ? cut.m : cut.f;
      if (qtc > cut.high) return { id: 'high', sev: 'critical', label: '> ' + cut.high + ' ms: high torsades risk', pts: QP.high };
      if (qtc > pr) return { id: 'prolonged', sev: 'severe', label: 'Prolonged (> ' + pr + ' ms)', pts: QP.prolonged };
      if (qtc >= nl) return { id: 'border', sev: 'moderate', label: 'Borderline (' + nl + '–' + pr + ' ms)', pts: QP.border };
      return { id: 'normal', sev: 'normal', label: 'Normal (< ' + nl + ' ms)', pts: 0 };
    }
    function paint() {
      var c = calc(), q = Math.round(c.bz), f = Math.round(c.fr);
      $$('.ql-in', host).forEach(function (i) { i.value = st[i.dataset.k]; });
      $('.ql-sv[data-k="qt"]', host).textContent = st.qt + ' ms';
      $('.ql-sv[data-k="hr"]', host).textContent = st.hr + '/min';
      if (Q.base) $('.ql-sv[data-k="base"]', host).textContent = st.base + ' ms';
      pressed($$('.ql-sex .seg-b', host), function (b) { return b.dataset.s === st.sex; });
      var rate = Math.max(30, Math.round(st.hr / 5) * 5), qtS = Math.min(st.qt / 1000, (60 / rate) * 0.88), H = 26;
      var marks = [{ a: 0.2, b: 0.2 + qtS, label: 'QT ' + st.qt, y: H - 2.6 }, { a: 0.2, b: 0.2 + 60 / rate, label: 'R-R ' + c.rr.toFixed(2) + ' s', y: 5.6 }];
      $('.ql-strip', host).innerHTML = RH.strip('lqt', { rate: rate, qt: qtS, sec: 3, h: H, label: 'Lead II, heart rate ' + st.hr + ', QT ' + st.qt + ' ms', over: stripMarks(marks, H) });
      var out = $('.ql-out', host), pts = 0, b = null, dl = null;
      if (c.bad) {
        out.innerHTML = '<p class="ql-bad">' + icon('warn') + '<span><b>Not possible:</b> at ' + st.hr + '/min the R-R interval is only ' + Math.round(c.rr * 1000) + ' ms; the QT must end well before the next QRS. Re-measure the QT or the rate.</span></p>';
      } else {
        b = band(c.bz); pts += b.pts;
        if (Q.base && st.base != null) { dl = q - st.base; if (dl > cut.delta) pts += QP.delta; }
        var slow = st.hr < 60, fast = st.hr > 90;
        out.innerHTML = '<div class="ql-res" style="' + sevVars(b.sev) + '"><div class="ql-big"><small>QTc (' + esc(Lb.bz) + ')</small><b>' + q + '</b><em>ms</em></div><span class="hz-chip ql-band">' + esc(b.label) + '</span></div>' +
          '<ol class="ql-math"><li>' + esc(Lb.rr) + ' = 60 ÷ ' + st.hr + ' = <b>' + c.rr.toFixed(2) + ' s</b></li>' +
          '<li>' + esc(Lb.bz) + ': QT ÷ √RR = ' + st.qt + ' ÷ √' + c.rr.toFixed(2) + ' = ' + st.qt + ' ÷ ' + c.sq.toFixed(3) + ' = <b>' + q + ' ms</b></li>' +
          '<li>' + esc(Lb.fr) + ': QT ÷ ∛RR = ' + st.qt + ' ÷ ' + c.cb.toFixed(3) + ' = <b>' + f + ' ms</b>' + (slow || fast ? ' <span class="ql-pref">' + (fast ? 'better at this fast rate: Bazett over-corrects' : 'better at this slow rate: Bazett under-corrects') + '</span>' : '') + '</li>' +
          (dl != null ? '<li>' + esc(Lb.delta) + ': ' + q + ' − ' + st.base + ' = <b' + (dl > cut.delta ? ' class="ql-hot"' : '') + '>' + (dl >= 0 ? '+' : '') + dl + ' ms</b>' + (dl > cut.delta ? ' (&gt; ' + cut.delta + ' ms: high risk)' : '') + '</li>' : '') + '</ol>';
      }
      Q.risks.forEach(function (r) { if (r.sex) st.on[r.id] = st.sex === r.sex; if (st.on[r.id]) pts += r.pts; });
      pressed($$('.ql-r', host), function (x) { return !!st.on[x.dataset.id]; });
      var lv = Q.levels[Q.levels.length - 1];
      for (var i = 0; i < Q.levels.length; i++) if (Q.levels[i].max == null || pts <= Q.levels[i].max) { lv = Q.levels[i]; break; }
      var m = $('.ql-meter', host); m.setAttribute('style', sevVars(lv.sev)); m.setAttribute('data-pts', pts);
      $('.ql-mt i', host).style.width = clamp(pts / mMax * 100, 3, 100) + '%';
      $('.ql-ml', host).textContent = lv.label;
      $('.ql-mtx', host).innerHTML = lv.text;
      host.setAttribute('data-qtc', c.bad ? 'na' : q); host.setAttribute('data-level', lv.label);
    }
    $$('.ql-in', host).forEach(function (i) { i.addEventListener('input', function () { st[i.dataset.k] = +i.value; paint(); }); });
    $$('.ql-sex .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { st.sex = b.dataset.s; paint(); }); });
    $$('.ql-r', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var r = find(Q.risks, b.dataset.id); st.on[r.id] = !st.on[r.id];
        if (r.sex) st.sex = st.on[r.id] ? r.sex : (r.sex === 'f' ? 'm' : 'f');   // a sex-linked chip mirrors the sex toggle
        $('.ql-tip', host).innerHTML = st.on[r.id] ? '<b>' + esc(r.label) + ':</b> ' + r.tip : '';
        paint();
      });
    });
    $$('.ql-p', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var p = Q.presets[+b.dataset.i]; Object.keys(p.vals).forEach(function (k) { st[k] = p.vals[k]; });
        st.on = {}; (p.risks || []).forEach(function (id) { st.on[id] = true; });
        pressed($$('.ql-p', host), function (x) { return x === b; });
        $('.ql-tip', host).innerHTML = p.text || '';
        paint();
      });
    });
    $('.ql-reset', host).addEventListener('click', function () { st.on = {}; $('.ql-tip', host).innerHTML = ''; paint(); });
    paint();
  }

  S.register('wiring', Wiring, 'wiring');
  S.register('qtlab', QtLab, 'qtlab');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 11 (added for structural heart defects; generic, backward-compatible). Same loading rules as above.
 * DATA FORMAT  (? = optional)
 *   valves    "The four valves": one schematic beating heart (RA, RV, LA, LV, pulmonary artery, aorta, 4 valves) with
 *             animated forward flow, + a murmur timing strip (S1 – systole – S2 – diastole – S1, murmur shape, moving
 *             playhead in step with the heart), + a chest map of where to listen (and where it radiates), + maneuver chips
 *             (louder / softer). Tap a tab (or a valve in the drawing) → the valve lesion, its jet, the chamber that
 *             remodels (thick = pressure overload, big = volume overload) and its info card.
 *             { intro? (html), start? (item id), rows:[{key, label}], note? (html), labels?:{...},
 *               maneuvers?:[{id, label, sub?, icon?, text (html: the physiology, shown when tapped)}],
 *               items:[{id, label, short, sub?, sev, tag? (chip), load?:'pressure'|'volume' (badge), loadText? (badge text), figText (aria),
 *                 valve?:'ao'|'pu'|'mi'|'tr', kind?:'sten'|'regurg',
 *                 g?:{ra, la, rv, lv (chamber size ×, 0.8–1.25), lvw, rvw (wall thickness ×), ao (aortic root width ×)},
 *                 hot?:[chamber ids: ra|la|rv|lv|ao|pa] (outlined: the chamber that suffers),
 *                 tags?:[{x, y, text ('\n' = new line), anchor?, ax?, ay?, from?:[x, y]}] (viewBox 340x310),
 *                 murmur:{shape:'none'|'ejection'|'holo'|'early-dia'|'rumble'|'continuous', peak? (0–0.36 of the cycle,
 *                   ejection), end?, click? (ejection click), snap? (opening snap), presys? (presystolic accentuation),
 *                   s1?, s2? (× loudness), text (html caption)},
 *                 listen?:{at:[point ids: ao|pu|erb|tr|mi], rad?:'carotid'|'axilla', pos? (html: position / tip)},
 *                 man?:{<maneuver id>: 1 (louder) | -1 (softer) | 0 (no change)} (missing = not a classic sign),
 *                 foil?:{label, man:{<maneuver id>: 1 | -1 | 0}} (comparison murmur, e.g. HOCM),
 *                 rows:{<key>: html}, key? (html: the one rule, shown last)}] }
 *             Cycle = 1.0: systole 0–0.36 (S1 at 0, S2 at 0.36), diastole 0.36–1.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, clamp = U.clamp, lerp = U.lerp, reduced = U.reduced;
  var icon = S.icon;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function sm(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  var SYS = 0.36, PERIOD = 1500;
  var VAL = {
    tr: { x: 92, y: 150, hw: 15, av: true, k: 'T', name: 'Tricuspid' },
    mi: { x: 256, y: 146, hw: 16, av: true, k: 'M', name: 'Mitral' },
    pu: { x: 140, y: 150, hw: 11, av: false, k: 'P', name: 'Pulmonic' },
    ao: { x: 196, y: 148, hw: 11, av: false, k: 'A', name: 'Aortic' }
  };
  var FLOW = { tr: 'M84 118 L94 182', mi: 'M264 112 L252 184', pu: 'M120 206 Q138 184 140 72', ao: 'M232 220 Q198 194 196 66' };
  var JET = {
    tr: 'M92 154 Q86 134 66 114 M92 154 Q98 130 92 108', mi: 'M256 150 Q262 128 284 110 M256 150 Q250 126 258 100',
    ao: 'M196 152 Q206 180 226 204 M196 152 Q190 182 204 214', pu: 'M140 154 Q134 180 118 200'
  };
  // listening points on the chest map (viewBox 160x170; patient's right = viewer's left)
  var PTS = {
    ao: { x: 64, y: 50, k: 'A', name: 'Aortic: 2nd ICS, right sternal border' },
    pu: { x: 96, y: 50, k: 'P', name: 'Pulmonic: 2nd ICS, left sternal border' },
    erb: { x: 98, y: 72, k: 'E', name: 'Erb point: 3rd ICS, left sternal border' },
    tr: { x: 96, y: 98, k: 'T', name: 'Tricuspid: 4th ICS, left lower sternal border' },
    mi: { x: 122, y: 112, k: 'M', name: 'Mitral: apex, 5th ICS, midclavicular line' }
  };
  var RAD = { carotid: 'M64 46 Q60 26 66 6', axilla: 'M128 110 Q142 104 154 96' };
  function env(m, t) {
    var sh = m.shape;
    if (sh === 'ejection') { var a = 0.06, b = m.end || 0.33, p = m.peak || 0.17; return t < a || t > b ? 0 : t < p ? (t - a) / (p - a) : (b - t) / (b - p); }
    if (sh === 'holo') return t > 0.02 && t < 0.355 ? 0.82 + 0.06 * Math.sin(t * 90) : 0;
    if (sh === 'early-dia') { var e = m.end || 0.8; return t > 0.37 && t < e ? (e - t) / (e - 0.37) : 0; }
    if (sh === 'rumble') {
      if (t > 0.47 && t < 0.8) return 0.6 - 0.35 * (t - 0.47) / 0.33;
      if (m.presys && t > 0.86 && t < 0.99) return 0.3 + 0.5 * (t - 0.86) / 0.13;
      return 0;
    }
    if (sh === 'continuous') return t > 0.03 && t < 0.97 ? Math.max(0.15, 1 - Math.abs(t - SYS) / 0.62) : 0;
    return 0;
  }
  function Valves(host, data) {
    var V = data.valves, items = V.items, mans = V.maneuvers || [];
    var Lb = Object.assign({ pick: 'Pick a valve problem', beat: 'Beating', sys: 'Systole', dia: 'Diastole', phono: 'Murmur timing: S1 – systole – S2 – diastole',
      listen: 'Where to listen', man: 'Maneuvers: louder or softer?', tapMan: 'Tap a maneuver to predict the change.', louder: 'louder', softer: 'softer', same: 'no clear change', none: 'not a classic sign', noMur: 'no murmur to change',
      pressure: 'Pressure overload: thick wall', volume: 'Volume overload: big chamber', key: 'Key rule', sysNow: 'Systole: ventricles squeeze, aortic + pulmonic valves open',
      diaNow: 'Diastole: ventricles fill, mitral + tricuspid valves open', other: { pu: 'Pulmonic valve (P, 2nd left ICS): pulmonic stenosis or regurgitation, mostly congenital; less common in the adult ICU.' }, rad: { carotid: 'radiates to the carotids', axilla: 'radiates to the left axilla' } }, V.labels || {});
    var cur = V.start || items[0].id, mode = reduced() ? 'sys' : 'beat', man = null, t = 0, t0 = 0, raf = 0, vis = true, lastPh = '';
    host.classList.add('vv');
    host.innerHTML = (V.intro ? '<p class="hz-intro">' + V.intro + '</p>' : '') +
      '<div class="vv-tabs" role="group" aria-label="' + esc(Lb.pick) + '">' + items.map(function (it) {
        return '<button type="button" class="hz-t vv-t" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + '" aria-pressed="false"><b>' + esc(it.short) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="card vv-card"><div class="vv-grid"><figure class="vv-fig">' +
      '<svg class="vv-svg" viewBox="0 0 340 310" role="img" aria-label="">' +
      '<defs><marker id="vvArw" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="vv-arwh"/></marker>' +
      '<marker id="vvArj" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="vv-arjh"/></marker></defs>' +
      '<path class="vv-tw vv-paw" d="M140 196 V62 Q140 42 118 38 L74 34"/><path class="vv-tl vv-pal" d="M140 196 V62 Q140 42 118 38 L74 34"/>' +
      '<path class="vv-tw vv-aow" d="M196 196 V58 Q196 22 234 20 Q290 20 300 64 V132"/><path class="vv-tl vv-aol" d="M196 196 V58 Q196 22 234 20 Q290 20 300 64 V132"/>' +
      '<ellipse class="vv-ch vv-r" data-ch="ra"/><ellipse class="vv-ch vv-l" data-ch="la"/>' +
      '<ellipse class="vv-ch vv-r" data-ch="rv"/><ellipse class="vv-ch vv-l" data-ch="lv"/>' +
      '<g class="vv-flows">' + Object.keys(FLOW).map(function (k) { return '<path class="vv-fl" data-v="' + k + '" d="' + FLOW[k] + '" marker-end="url(#vvArw)"/>'; }).join('') + '</g>' +
      '<g class="vv-jets">' + Object.keys(JET).map(function (k) { return '<path class="vv-jet" data-v="' + k + '" d="' + JET[k] + '" marker-end="url(#vvArj)"/>'; }).join('') + '</g>' +
      '<g class="vv-vs">' + Object.keys(VAL).map(function (k) { return '<g class="vv-v" data-v="' + k + '"><path class="vv-lf"/><g class="vv-ca"></g></g>'; }).join('') + '</g>' +
      '<g class="vv-lbl"><text class="hz-k" data-k="ra" text-anchor="middle">RA</text><text class="hz-k" data-k="la" text-anchor="middle">LA</text><text class="hz-k" data-k="rv" text-anchor="middle">RV</text><text class="hz-k vv-lvk" data-k="lv" text-anchor="middle">LV</text>' +
      '<text class="hz-k" x="252" y="24" text-anchor="middle">Ao</text><text class="hz-k" x="98" y="40" text-anchor="middle">PA</text></g>' +
      Object.keys(VAL).map(function (k) { var v = VAL[k]; return '<text class="vv-vk" data-v="' + k + '" x="' + (v.x + (v.av ? (k === 'tr' ? -24 : 24) : (k === 'pu' ? -19 : 19))) + '" y="' + (v.y + 4) + '" text-anchor="middle">' + v.k + '</text>'; }).join('') +
      '<g class="vv-tags"></g><text class="vv-ph" x="8" y="300"></text>' +
      Object.keys(VAL).map(function (k) { var v = VAL[k]; return '<circle class="vv-hit" data-v="' + k + '" cx="' + v.x + '" cy="' + v.y + '" r="17"><title>' + esc(v.name) + ' valve</title></circle>'; }).join('') +
      '</svg><div class="hz-ctl"><div class="hz-mode" role="group" aria-label="Heart motion">' +
      [['beat', Lb.beat], ['sys', Lb.sys], ['dia', Lb.dia]].map(function (m) { return '<button type="button" class="chip-b chip-sm vv-m" data-m="' + m[0] + '" aria-pressed="false">' + (m[0] === 'beat' ? icon('play') : '') + esc(m[1]) + '</button>'; }).join('') +
      '</div></div></figure>' +
      '<div class="vv-side"><p class="eyebrow vv-eb">' + icon('steth') + esc(Lb.phono) + '</p><svg class="vv-pcg" viewBox="0 0 300 92" role="img" aria-label=""></svg><p class="vv-mt"></p>' +
      '<div class="vv-row2"><div class="vv-mapw"><p class="eyebrow vv-eb">' + esc(Lb.listen) + '</p><svg class="vv-map" viewBox="0 0 160 170" role="img" aria-label="">' +
      '<path class="vv-body" d="M56 18 Q56 6 66 2 H94 Q104 6 104 18 L106 24 Q140 26 152 44 L158 168 H2 L8 44 Q20 26 54 24 Z"/>' +
      '<path class="vv-bone" d="M14 36 Q40 26 74 34 M146 36 Q120 26 86 34"/><rect class="vv-bone" x="74" y="34" width="12" height="96" rx="5"/>' +
      '<path class="vv-rib" d="M12 62 Q40 52 72 58 M88 58 Q120 52 148 62 M12 86 Q40 76 72 82 M88 82 Q120 76 148 86 M14 110 Q40 100 72 106 M88 106 Q120 100 146 110 M16 134 Q42 124 72 130 M88 130 Q118 124 146 134"/>' +
      '<path class="vv-rad" data-r="carotid" d="' + RAD.carotid + '" marker-end="url(#vvArj)"/><path class="vv-rad" data-r="axilla" d="' + RAD.axilla + '" marker-end="url(#vvArj)"/>' +
      Object.keys(PTS).map(function (k) { var p = PTS[k]; return '<g class="vv-pt" data-p="' + k + '" role="button" tabindex="0" aria-label="' + esc(p.name) + '"><circle class="vv-pth" cx="' + p.x + '" cy="' + p.y + '" r="11"/><circle class="vv-pd" cx="' + p.x + '" cy="' + p.y + '" r="8"/><text x="' + p.x + '" y="' + (p.y + 3.5) + '" text-anchor="middle">' + p.k + '</text><title>' + esc(p.name) + '</title></g>'; }).join('') +
      '</svg><p class="vv-lt"></p></div>' +
      (mans.length ? '<div class="vv-manw"><p class="eyebrow vv-eb">' + esc(Lb.man) + '</p><div class="vv-mans" role="group" aria-label="' + esc(Lb.man) + '">' + mans.map(function (m) {
        return '<button type="button" class="vv-mb" data-id="' + esc(m.id) + '" aria-pressed="false">' + icon(m.icon || 'pulse') + '<span><b>' + esc(m.label) + '</b>' + (m.sub ? '<small>' + esc(m.sub) + '</small>' : '') + '</span></button>';
      }).join('') + '</div><div class="vv-mo" aria-live="polite"></div></div>' : '') + '</div></div></div>' +
      '<div class="vv-info" aria-live="polite"></div></div>' + (V.note ? '<p class="fine hz-note">' + V.note + '</p>' : '');
    var svg = $('.vv-svg', host), pcg = $('.vv-pcg', host);
    function G(it) { return Object.assign({ ra: 1, la: 1, rv: 1, lv: 1, lvw: 1, rvw: 1, ao: 1 }, it.g || {}); }
    var gNow = G(find(items, cur)), gFrom = null, k0 = 1;
    function geoNow() { var g = G(find(items, cur)); if (!gFrom || k0 >= 1) return g; var e = sm(k0), o = {}; for (var k in g) o[k] = lerp(gFrom[k], g[k], e); return o; }
    function phases(tt) {
      var c = tt < SYS ? sm(tt / SYS * 1.3) : tt < 0.6 ? 1 - sm((tt - SYS) / 0.24) : 0;             // ventricular squeeze
      var semi = tt > 0.03 && tt < SYS - 0.02 ? Math.sin((tt - 0.03) / (SYS - 0.05) * Math.PI) : 0;  // aortic + pulmonic open
      var avo = tt > 0.42 && tt < 0.98 ? Math.min(1, Math.sin((tt - 0.42) / 0.56 * Math.PI) * 1.6) : 0; // mitral + tricuspid open
      return { c: c, semi: clamp(semi, 0, 1), avo: clamp(avo, 0, 1) };
    }
    function ell(node, cx, cy, rx, ry) { node.setAttribute('cx', r1(cx)); node.setAttribute('cy', r1(cy)); node.setAttribute('rx', r1(rx)); node.setAttribute('ry', r1(ry)); }
    function leaf(k, open, kind) {
      var v = VAL[k], x = v.x, y = v.y, hw = v.hw, L, R, cl, op;
      if (v.av) {
        cl = kind === 'regurg' ? [[x - 7, y - 1], [x + 7, y - 1]] : [[x - 1, y - 2], [x + 1, y - 2]];
        op = kind === 'sten' ? [[x - 4, y + 15], [x + 4, y + 15]] : [[x - hw + 4, y + 20], [x + hw - 4, y + 20]];
      } else {
        cl = kind === 'regurg' ? [[x - 5, y + 3], [x + 5, y + 3]] : [[x - 1, y + 5], [x + 1, y + 5]];
        op = kind === 'sten' ? [[x - 3.5, y - 9], [x + 3.5, y - 9]] : [[x - hw + 2, y - 14], [x + hw - 2, y - 14]];
      }
      L = [lerp(cl[0][0], op[0][0], open), lerp(cl[0][1], op[0][1], open)]; R = [lerp(cl[1][0], op[1][0], open), lerp(cl[1][1], op[1][1], open)];
      return 'M' + (x - hw) + ' ' + y + ' Q' + r1((x - hw + L[0]) / 2) + ' ' + r1((y + L[1]) / 2 + (v.av ? 3 : -2)) + ' ' + r1(L[0]) + ' ' + r1(L[1]) +
        ' M' + (x + hw) + ' ' + y + ' Q' + r1((x + hw + R[0]) / 2) + ' ' + r1((y + R[1]) / 2 + (v.av ? 3 : -2)) + ' ' + r1(R[0]) + ' ' + r1(R[1]);
    }
    function draw() {
      var it = find(items, cur), g = geoNow(), p = phases(t), c = p.c, q = function (s) { return $(s, svg); };
      var kv = 1 - 0.13 * c, ka = 1 + 0.07 * c;
      var ra = q('[data-ch="ra"]'), la = q('[data-ch="la"]'), rv = q('[data-ch="rv"]'), lv = q('[data-ch="lv"]');
      var rarx = 33 * g.ra * ka, rary = 28 * g.ra * ka; ell(ra, 86 - (g.ra - 1) * 22, 147 - rary, rarx, rary);
      var larx = 33 * g.la * ka, lary = 27 * g.la * ka; ell(la, 262 + (g.la - 1) * 22, 143 - lary, larx, lary);
      var rvrx = 43 * g.rv * kv, rvry = 50 * g.rv * kv; ell(rv, 106 - (g.rv - 1) * 18, 155 + rvry, rvrx, rvry);
      var lvrx = 47 * g.lv * kv, lvry = 57 * g.lv * kv; ell(lv, 234 + (g.lv - 1) * 18, 153 + lvry, lvrx, lvry);
      lv.style.strokeWidth = r1(6 * g.lvw + 3.5 * c) + 'px'; rv.style.strokeWidth = r1(4 * g.rvw + 2 * c) + 'px';
      ra.style.strokeWidth = la.style.strokeWidth = '3px';
      q('.vv-aol').style.strokeWidth = r1(20 * g.ao) + 'px'; q('.vv-aow').style.strokeWidth = r1(20 * g.ao + 6) + 'px';
      var L = function (k, x, y) { var n = q('[data-k="' + k + '"]'); n.setAttribute('x', r1(x)); n.setAttribute('y', r1(y)); };
      L('ra', 86 - (g.ra - 1) * 22, 147 - rary + 4); L('la', 262 + (g.la - 1) * 22 + 6, 143 - lary + 4);
      L('rv', 100 - (g.rv - 1) * 18, 155 + rvry + 6); L('lv', 240 + (g.lv - 1) * 18, 153 + lvry + 10);
      Object.keys(VAL).forEach(function (k) {
        var kind = it.valve === k ? it.kind : null, open = VAL[k].av ? p.avo : p.semi;
        var gnode = q('.vv-v[data-v="' + k + '"]');
        $('.vv-lf', gnode).setAttribute('d', leaf(k, open, kind));
        gnode.setAttribute('class', 'vv-v' + (kind ? ' vv-' + kind : '') + (it.valve === k ? ' vv-on' : ''));
        var fl = q('.vv-fl[data-v="' + k + '"]');
        fl.style.opacity = (open > 0.15 ? Math.min(1, open * 1.4) : 0).toFixed(2);
        fl.setAttribute('class', 'vv-fl' + (kind === 'sten' ? ' vv-turb' : ''));
        var jt = q('.vv-jet[data-v="' + k + '"]');
        var back = kind === 'regurg' ? (VAL[k].av ? (t < SYS + 0.02 ? Math.min(1, c * 1.5 + 0.2) : 0) : (t > SYS + 0.02 && t < 0.97 ? 1 - (t - SYS) / 0.8 : 0)) : 0;
        jt.style.opacity = back.toFixed(2);
      });
      var ph = t < SYS ? 'sys' : 'dia';
      if (ph !== lastPh) { lastPh = ph; q('.vv-ph').textContent = ph === 'sys' ? Lb.sysNow : Lb.diaNow; q('.vv-ph').setAttribute('class', 'vv-ph vv-' + ph); }
      var hd = $('.vv-play', pcg); if (hd) hd.setAttribute('transform', 'translate(' + r1(t * 260) + ' 0)');
    }
    function phono(it) {
      var m = it.murmur || { shape: 'none' }, X = function (tt) { return 20 + tt * 260; }, bars = '', amp = 27, s1 = 26 * (m.s1 || 1), s2 = 22 * (m.s2 || 1);
      for (var tt = 0.01; tt < 0.995; tt += 0.0135) {
        var e = env(m, tt); if (e <= 0.02) continue;
        var h = Math.max(1.5, amp * e * (0.85 + 0.15 * Math.sin(tt * 211))), dia = tt > SYS;
        bars += '<rect class="' + (dia ? 'vv-bd' : 'vv-bs') + (m.shape === 'rumble' ? ' vv-lo' : '') + '" x="' + r1(X(tt) - 1.2) + '" y="' + r1(44 - h) + '" width="2.4" height="' + r1(h * 2) + '" rx="1"/>';
      }
      var extra = (m.click ? '<rect class="vv-x" x="' + r1(X(0.05) - 1) + '" y="26" width="2" height="36"/><text class="vv-sk" x="' + r1(X(0.05)) + '" y="20" text-anchor="middle">EC</text>' : '') +
        (m.snap ? '<rect class="vv-x" x="' + r1(X(0.43) - 1) + '" y="24" width="2" height="40"/><text class="vv-sk" x="' + r1(X(0.43)) + '" y="18" text-anchor="middle">OS</text>' : '');
      pcg.innerHTML = '<rect class="vv-band" x="20" y="4" width="' + r1(SYS * 260) + '" height="76" rx="4"/>' +
        '<text class="vv-bl" x="' + r1(20 + SYS * 130) + '" y="13" text-anchor="middle">systole</text><text class="vv-bl" x="' + r1(20 + SYS * 260 + (1 - SYS) * 130) + '" y="13" text-anchor="middle">diastole</text>' +
        '<path class="ob-base" d="M4 44H296"/>' + bars +
        '<rect class="ob-s" x="' + r1(X(0) - 3) + '" y="' + r1(44 - s1) + '" width="6" height="' + r1(s1 * 2) + '" rx="2"/><text class="ob-sk" x="' + X(0) + '" y="90" text-anchor="middle">S1</text>' +
        '<rect class="ob-s" x="' + r1(X(SYS) - 2.5) + '" y="' + r1(44 - s2) + '" width="5" height="' + r1(s2 * 2) + '" rx="2"/><text class="ob-sk" x="' + r1(X(SYS)) + '" y="90" text-anchor="middle">S2</text>' +
        '<rect class="ob-s" x="' + r1(X(1) - 3) + '" y="' + r1(44 - s1) + '" width="6" height="' + r1(s1 * 2) + '" rx="2"/><text class="ob-sk" x="' + X(1) + '" y="90" text-anchor="middle">S1</text>' + extra +
        '<g class="vv-play"><path d="M20 4V82"/></g>';
      pcg.setAttribute('aria-label', 'Murmur timing: ' + String(m.text || 'no murmur').replace(/<[^>]+>/g, ''));
      $('.vv-mt', host).innerHTML = m.text || '';
    }
    function mapPaint(it) {
      var l = it.listen || { at: [] };
      $$('.vv-pt', host).forEach(function (n) { var k = n.getAttribute('data-p'), i = l.at.indexOf(k); n.setAttribute('class', 'vv-pt' + (i === 0 ? ' on' : i > 0 ? ' on2' : '')); });
      $$('.vv-rad', host).forEach(function (n) { n.setAttribute('class', 'vv-rad' + (l.rad === n.getAttribute('data-r') ? ' on' : '')); });
      var main = l.at[0] ? PTS[l.at[0]].name : '';
      $('.vv-map', host).setAttribute('aria-label', 'Chest map' + (main ? ': loudest at ' + main : ''));
      $('.vv-lt', host).innerHTML = main ? '<b>' + esc(main) + '</b>' + (l.rad ? '; ' + esc(Lb.rad[l.rad] || '') : '') + (l.pos ? '. ' + l.pos : '') : (l.pos || '');
    }
    function manPaint(it) {
      if (!mans.length) return;
      pressed($$('.vv-mb', host), function (b) { return b.dataset.id === man; });
      var o = $('.vv-mo', host);
      if (!man) { o.innerHTML = '<p class="ob-hint">' + icon('hand') + esc(Lb.tapMan) + '</p>'; return; }
      var M = find(mans, man), e = (it.man || {})[man];
      var word = function (v) { return v == null ? '<span class="ob-nl">' + esc(Lb.none) + '</span>' : v > 0 ? '<b class="ob-up">▲ ' + esc(Lb.louder) + '</b>' : v < 0 ? '<b class="ob-dn">▼ ' + esc(Lb.softer) + '</b>' : '<b class="ob-nl">' + esc(Lb.same) + '</b>'; };
      var mur = it.murmur && it.murmur.shape !== 'none';
      o.innerHTML = '<p class="vv-mr"><b>' + esc(it.short) + ':</b> ' + (mur ? word(e) : '<span class="ob-nl">' + esc(Lb.noMur) + '</span>') +
        (it.foil ? ' <span class="vv-foil">· ' + esc(it.foil.label) + ': ' + word(it.foil.man[man]) + '</span>' : '') + '</p><p class="vv-mw">' + M.text + '</p>';
    }
    function info() {
      var it = find(items, cur);
      pressed($$('.vv-t', host), function (b) { return b.dataset.id === cur; });
      $('.vv-card', host).setAttribute('style', sevVars(it.sev));
      svg.setAttribute('aria-label', 'Schematic beating heart, ' + it.label + ': ' + (it.figText || ''));
      $$('.vv-ch', svg).forEach(function (n) { n.classList.toggle('vv-hot', (it.hot || []).indexOf(n.getAttribute('data-ch')) >= 0); });
      svg.classList.toggle('vv-aohot', (it.hot || []).indexOf('ao') >= 0); svg.classList.toggle('vv-pahot', (it.hot || []).indexOf('pa') >= 0);
      $$('.vv-vk', svg).forEach(function (n) { n.classList.toggle('on', n.getAttribute('data-v') === it.valve); });
      $('.vv-tags', svg).innerHTML = (it.tags || []).map(function (tg) {
        return (tg.ax != null ? '<path class="hz-tl" d="M' + (tg.from ? tg.from[0] : tg.x) + ' ' + (tg.from ? tg.from[1] : tg.y + 3) + ' L' + tg.ax + ' ' + tg.ay + '"/><circle class="hz-td" cx="' + tg.ax + '" cy="' + tg.ay + '" r="3"/>' : '') +
          '<text class="hz-tg" x="' + tg.x + '" y="' + tg.y + '" text-anchor="' + (tg.anchor || 'middle') + '">' + String(tg.text).split('\n').map(function (l, i) { return '<tspan x="' + tg.x + '" dy="' + (i ? '1.15em' : '0') + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
      }).join('');
      $('.vv-info', host).innerHTML = '<h3 class="hz-h">' + esc(it.label) + '</h3><p class="hz-badges">' + (it.tag ? '<span class="hz-chip">' + esc(it.tag) + '</span>' : '') +
        (it.load ? '<span class="vv-load vv-' + it.load + '">' + esc(it.loadText || Lb[it.load]) + '</span>' : '') + '</p>' +
        '<dl class="spec-kv hz-kv vv-kv">' + V.rows.map(function (r) { return '<div><dt>' + esc(r.label) + '</dt><dd>' + (it.rows[r.key] || '—') + '</dd></div>'; }).join('') + '</dl>' +
        (it.key ? '<p class="vv-key">' + icon('star') + '<span><b>' + esc(Lb.key) + ':</b> ' + it.key + '</span></p>' : '');
      phono(it); mapPaint(it); manPaint(it);
    }
    function frame(ts) {
      raf = 0;
      if (gFrom && k0 < 1) k0 = clamp(k0 + 0.07, 0, 1);
      if (mode === 'beat') { if (!t0) t0 = ts; t = ((ts - t0) / PERIOD) % 1; }
      draw();
      if (vis && (mode === 'beat' || (gFrom && k0 < 1))) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && vis) raf = requestAnimationFrame(frame); }
    function setMode(m) {
      mode = m; if (m === 'sys') t = 0.2; if (m === 'dia') t = 0.68;
      pressed($$('.vv-m', host), function (b) { return b.dataset.m === mode; });
      draw(); kick();
    }
    function pick(id) {
      if (id === cur || !find(items, id)) return;
      gFrom = geoNow(); k0 = reduced() ? 1 : 0; cur = id; info();
      if (reduced()) { gFrom = null; } draw(); kick();
    }
    $$('.vv-t', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    $$('.vv-m', host).forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.m); }); });
    $$('.vv-hit', svg).forEach(function (n) {
      n.addEventListener('click', function () {
        var v = n.getAttribute('data-v'), list = items.filter(function (it) { return it.valve === v; });
        if (!list.length) { other(v); return; }
        var i = list.indexOf(find(items, cur)); pick(list[(i + 1) % list.length].id);
      });
    });
    function other(k) {   // a valve / listening point no lesion uses: say what it is instead of doing nothing
      var tx = Lb.other && Lb.other[k]; if (!tx) return;
      var lt = $('.vv-lt', host); lt.innerHTML = '<b>' + esc(tx) + '</b>';
    }
    $$('.vv-pt', host).forEach(function (n) {
      function go() {
        var p = n.getAttribute('data-p'), list = items.filter(function (it) { return it.listen && it.listen.at[0] === p; });
        if (!list.length) { other(p); return; }
        var i = list.indexOf(find(items, cur)); pick(list[(i + 1) % list.length].id);
      }
      n.addEventListener('click', go);
      n.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    $$('.vv-mb', host).forEach(function (b) { b.addEventListener('click', function () { man = man === b.dataset.id ? null : b.dataset.id; manPaint(find(items, cur)); }); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (vis) kick(); }).observe(host);
    info(); setMode(mode);
    host.vvState = function () { return { cur: cur, mode: mode, t: t, man: man }; };   // for tests / debugging
  }

  S.register('valves', Valves, 'valves');
})();

/* ==========================================================================================================
 * CardioUI add-ons, part 12 (added for the "EKG for nurses" skill page; generic, backward-compatible). Same loading
 * rules as above. Uses the part 5 rhythm library (CardioUI.rhythm, incl. 'artif' and rhythm.morph / morphAt).
 * DATA FORMAT  (? = optional)
 *   ekgpaper  { intro? (html), labels?:{small, big, rule}, rule?:[big-box counts] (default 1–6), facts?:[{k, v, sub? (html)}],
 *               note? (html) }   ECG paper close-up (small box / big box) + "count the big boxes between two R waves"
 *               (300 ÷ big boxes) + fact tiles (e.g. normal values).
 *   ekgread   { intro? (html), examples:[{rhythm, rate?, label, name, sev?, notes:{rate, reg, p, pr, qrs, name?} (html)}],
 *               steps?:[6 labels], labels?:{live, freeze, calipers, start, cal} }
 *               "Read any strip": the strip runs live; tapping a step freezes it and marks that step (QRS count, R-R
 *               spacing, P waves, PR band, QRS band, name); Calipers = tap two points on the frozen strip → small boxes,
 *               seconds and (for an R-R) the rate.
 *   ekgleads  { intro? (html), spots:[{id, label, color, ink?, x, y (viewBox 200x230), title, text (html)}], tips?:[html],
 *               figLabel? }   Tap an electrode on a chest drawing (patient's right = viewer's left).
 *   danger    { intro? (html), items:[{id, label, sub?, rhythm, rate?, sev, see (html), do:[html] (priority order),
 *               drugs?:[{name, dose (html)}], dont? (html), link?:{label, href}}], links?:[{label, sub?, href, icon?}],
 *               labels?:{tap, do, drugs} }   "Never miss" grid: strip thumbnails → priority actions.
 *   lytes     { intro? (html), note? (html), ions:[{id, label, short, unit, min, max, step, value, normal:[lo, hi], dec?,
 *               anchors:[{v, m (rhythm.morph params)}], presets?:[{v, label}],
 *               bands:[{max? (upper bound, exclusive; last band has none), sev, label, see:[html], causes?:[html],
 *                 when? (html), do:[html]}]}], labels?:{...} }
 *               Electrolyte lab: pick an ion, move the level → the strip morphs live (P, PR, QRS, T, U, ST, QT, sine
 *               wave, PVCs, torsades) with measured intervals, plus causes, when it shows and nursing actions.
 * ========================================================================================================== */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU || !CU.rhythm) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, reduced = U.reduced, icon = S.icon;
  var RH = CU.rhythm, strip = RH.strip;
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function ul(a, cls) { return a && a.length ? '<ul class="ticks' + (cls ? ' ' + cls : '') + '">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : ''; }
  var io = null;
  function watch(root) {   // animate only strips that are on screen
    if (!('IntersectionObserver' in window)) { $$('svg.rs', root).forEach(function (s) { s.classList.add('rs-on'); }); return; }
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('rs-on', e.isIntersecting); }); });
    $$('svg.rs', root).forEach(function (s) { io.observe(s); });
  }
  var QW = { n: 0.085, b: 0.14, v: 0.17, vt: 0.2, p: 0.16, tc: 0.18, d: 0.13, pd: 0.16, br: 0.12 };

  /* ------------------------------------------------------------ ekgpaper: boxes + the 300 rule */
  function EkgPaper(host, data) {
    var P = data.ekgpaper, Lb = Object.assign({ small: 'Small box', big: 'Big box', rule: 'Big boxes between two R waves' }, P.labels || {});
    var rule = P.rule || [1, 2, 3, 4, 5, 6], n = 3;
    host.classList.add('ekp');
    var gid = U.uid('ekpg');
    var grid = '<defs><pattern id="' + gid + '" width="5" height="5" patternUnits="userSpaceOnUse"><path class="rs-g1" d="M1 0V5M2 0V5M3 0V5M4 0V5M0 1H5M0 2H5M0 3H5M0 4H5"/><path class="rs-g5" d="M0 0V5M0 0H5"/></pattern></defs>';
    var paper = '<svg class="rs ekp-zoom" viewBox="0 0 40 17" role="img" aria-label="ECG paper close-up: one small box is 1 millimeter, 0.04 seconds; one big box is 5 small boxes, 0.20 seconds">' + grid +
      '<rect class="rs-bg" width="40" height="17"/><rect width="40" height="17" fill="url(#' + gid + ')"/>' +
      '<rect class="ekp-big" x="3" y="2" width="5" height="5"/><rect class="ekp-sm" x="20" y="3" width="1" height="1"/>' +
      '<path class="ekp-cal" d="M3 8.6H8M3 7.9V9.3M8 7.9V9.3M20.5 4.3V8.2"/>' +
      '<text class="ekp-t" x="5.5" y="11.6">' + esc(Lb.big) + '</text><text class="ekp-t ekp-tb" x="5.5" y="14.4">0.20 s</text>' +
      '<text class="ekp-t" x="20.5" y="11.6">' + esc(Lb.small) + '</text><text class="ekp-t ekp-tb" x="20.5" y="14.4">0.04 s</text>' +
      '<text class="ekp-t ekp-ts" x="33.5" y="11.6">5 small</text><text class="ekp-t ekp-ts" x="33.5" y="14.4">= 1 big</text></svg>';
    host.innerHTML = (P.intro ? '<p class="ekp-intro">' + P.intro + '</p>' : '') +
      '<div class="ekp-grid"><div class="card ekp-c"><p class="eyebrow">' + icon('ruler') + ' The paper</p>' + paper + '</div>' +
      '<div class="card ekp-c"><p class="eyebrow">' + icon('timer') + ' ' + esc(Lb.rule) + '</p><div class="ekp-ch" role="group" aria-label="Big boxes between R waves">' +
      rule.map(function (k) { return '<button type="button" class="chip-b chip-sm" data-n="' + k + '">' + k + '</button>'; }).join('') + '</div><div class="ekp-rr"></div><p class="ekp-out" aria-live="polite"></p></div></div>' +
      (P.facts ? '<dl class="ekp-facts">' + P.facts.map(function (f) { return '<div><dt>' + esc(f.k) + '</dt><dd><b>' + f.v + '</b>' + (f.sub ? '<small>' + f.sub + '</small>' : '') + '</dd></div>'; }).join('') + '</dl>' : '') +
      (P.note ? '<p class="fine">' + P.note + '</p>' : '');
    function draw() {
      var rr = n * 0.2, t0 = 0.24, ev = [{ k: 'q', t: t0, m: 'n', a: 1, rr: rr, perf: true }, { k: 'q', t: t0 + rr, m: 'n', a: 1, rr: rr, perf: true }];
      if (rr >= 0.6) { ev.unshift({ k: 'p', t: t0 - 0.11, a: 0.15, w: 1 }); ev.push({ k: 'p', t: t0 + rr - 0.11, a: 0.15, w: 1 }); }
      var s = { P: 99, ev: ev, noLoop: true }, x0 = (t0 + 0.04) * 25, x1 = x0 + rr * 25;
      var over = '<path class="ekp-br" d="M' + x0.toFixed(2) + ' 3.2H' + x1.toFixed(2) + 'M' + x0.toFixed(2) + ' 2V4.4M' + x1.toFixed(2) + ' 2V4.4"/>' +
        '<text class="ekp-bt" x="' + ((x0 + x1) / 2).toFixed(2) + '" y="1.9">' + n + ' big</text>';
      $('.ekp-rr', host).innerHTML = strip(s, { sec: 1.85, h: 22, base: 16, over: over, label: 'Two QRS complexes ' + n + ' big boxes apart' });
      pressed($$('.ekp-ch .chip-b', host), function (b) { return +b.dataset.n === n; });
      $('.ekp-out', host).innerHTML = '<b>300 ÷ ' + n + ' = ' + Math.round(300 / n) + '/min</b>' + (n === 1 ? ' (a QRS rate this fast is rare; 300 is the typical atrial rate of flutter waves)' : '') + ' · works only when the rhythm is regular.';
    }
    $$('.ekp-ch .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { n = +b.dataset.n; draw(); }); });
    draw();
  }

  /* ------------------------------------------------------------ ekgread: live strip, 5 steps, calipers */
  function EkgRead(host, data) {
    var R = data.ekgread, Lb = Object.assign({ live: 'Play live', freeze: 'Freeze', calipers: 'Calipers', start: 'The strip is live. Tap step 1 (or Next) to freeze it and read it.',
      cal: 'Calipers on: tap two points on the strip (for example the tops of two R waves).' }, R.labels || {});
    var STEPN = R.steps || ['Rate', 'Regular?', 'P waves', 'PR', 'QRS', 'Name it'], KEYS = ['rate', 'reg', 'p', 'pr', 'qrs', 'name'];
    var ei = 0, k = -1, cal = false, pts = [];
    host.classList.add('ekr');
    host.innerHTML = (R.intro ? '<p class="ekr-intro">' + R.intro + '</p>' : '') + '<div class="card ekr-card">' +
      '<div class="ekr-ch" role="group" aria-label="Example strip">' + R.examples.map(function (x, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '" style="' + sevVars(x.sev || 'info') + '">' + esc(x.label) + '</button>'; }).join('') + '</div>' +
      '<div class="ekr-tools"><button type="button" class="chip-b chip-sm ekr-live"></button>' +
      '<button type="button" class="chip-b chip-sm ekr-cal" aria-pressed="false">' + icon('ruler') + '<span>' + esc(Lb.calipers) + '</span></button><span class="ekr-state"></span></div>' +
      '<div class="ekr-strip"></div><p class="ekr-swipe" aria-hidden="true">← Swipe the strip to see all 6 seconds →</p><ol class="rtl-steps ekr-steps" role="list">' + STEPN.map(function (nm, i) { return '<li><button type="button" class="rtl-st" data-k="' + i + '"><span>' + (i < 5 ? i + 1 : '✓') + '</span>' + esc(nm) + '</button></li>'; }).join('') + '</ol>' +
      '<p class="ekr-out" aria-live="polite"></p><p class="ekr-calo" aria-live="polite"></p><div class="step-nav"><button type="button" class="btn btn-ghost ekr-prev">' + icon('left') + 'Prev</button><button type="button" class="btn ekr-next">Next' + icon('right') + '</button></div></div>';
    var box = $('.ekr-strip', host), out = $('.ekr-out', host), calo = $('.ekr-calo', host);
    function inWin(e) { return e.t >= 0 && e.t < 6; }
    function overlay(s) {
      var q = RH.qrs(s).filter(inWin), ps = RH.ps(s).filter(inWin), o = '';
      if (k === 0) q.forEach(function (e, i) { o += '<circle class="rs-num" cx="' + (e.t * 25 + 1).toFixed(2) + '" cy="3.6" r="2.2"/><text class="rs-numt" x="' + (e.t * 25 + 1).toFixed(2) + '" y="4.6">' + (i + 1) + '</text>'; });
      if (k === 1) for (var i = 1; i < q.length; i++) { var a = q[i - 1].t * 25 + 1, b = q[i].t * 25 + 1; o += '<path class="rs-rr" d="M' + a.toFixed(2) + ' 3V5H' + b.toFixed(2) + 'V3"/><text class="rs-rrt" x="' + ((a + b) / 2).toFixed(2) + '" y="2.6">' + (q[i].t - q[i - 1].t).toFixed(2) + '</text>'; }
      if (k === 2) ps.forEach(function (p) { o += '<path class="rs-pm" d="M' + (p.t * 25 + 1.25).toFixed(2) + ' ' + (p.a < 0 ? 26 : 13.5) + 'l-1.3 ' + (p.a < 0 ? 2 : -2) + 'h2.6z"/>'; });
      if (k === 3) q.forEach(function (e) {
        var pp = null; ps.forEach(function (p) { if (p.t < e.t - 0.08 && e.t - p.t < 0.45) pp = p; });
        if (pp && pp.a > 0) { var a = pp.t * 25, b = e.t * 25; o += '<rect class="rs-band" x="' + a.toFixed(2) + '" y="6" width="' + (b - a).toFixed(2) + '" height="22"/><text class="rs-bt" x="' + ((a + b) / 2).toFixed(2) + '" y="29.2">' + (e.t - pp.t).toFixed(2) + '</text>'; }
      });
      if (k === 4) q.forEach(function (e) { var wd = (QW[e.m] || 0.1) * (e.qw || 1), a = e.t * 25, b = (e.t + wd) * 25; o += '<rect class="rs-band rs-bq" x="' + a.toFixed(2) + '" y="6" width="' + (b - a).toFixed(2) + '" height="22"/>'; });
      if (pts.length) {
        pts.forEach(function (x) { o += '<path class="ekr-pin" d="M' + x.toFixed(2) + ' 1V29"/>'; });
        if (pts.length === 2) { var a2 = Math.min(pts[0], pts[1]), b2 = Math.max(pts[0], pts[1]); o += '<path class="ekr-span" d="M' + a2.toFixed(2) + ' 27H' + b2.toFixed(2) + '"/>'; }
      }
      return o;
    }
    function draw() {
      var x = R.examples[ei], s = RH.sched(x.rhythm, x.rate), live = k < 0 && !cal;
      box.innerHTML = strip(s, live ? { anim: !reduced(), label: x.label + ' rhythm strip, 6 seconds, running' } : { label: x.label + ' rhythm strip, 6 seconds, frozen', over: overlay(s) });
      box.classList.toggle('ekr-on', cal);
      if (live) watch(box);
      pressed($$('.ekr-ch .chip-b', host), function (b) { return +b.dataset.i === ei; });
      $('.ekr-live', host).innerHTML = live ? '<span class="ekr-pz" aria-hidden="true"></span><span>' + esc(Lb.freeze) + '</span>' : icon('play') + '<span>' + esc(Lb.live) + '</span>';
      $('.ekr-state', host).textContent = live ? 'running' : 'frozen';
      $('.ekr-cal', host).setAttribute('aria-pressed', cal ? 'true' : 'false');
      $$('.rtl-st', host).forEach(function (b) { var n = +b.dataset.k; b.setAttribute('aria-current', n === k ? 'step' : 'false'); b.classList.toggle('done', n < k); });
      var notes = x.notes || {};
      out.innerHTML = k < 0 ? esc(Lb.start) : '<b>' + (k < 5 ? (k + 1) + '. ' : '') + esc(STEPN[k]) + ':</b> ' + (KEYS[k] === 'name' ? '<span class="rtl-name">' + esc(x.name) + '</span>' + (notes.name ? ' ' + notes.name : '') : (notes[KEYS[k]] || ''));
      if ((k === 0 || k === 1) && box.scrollWidth > box.clientWidth + 4) out.insertAdjacentHTML('beforeend', ' <small class="ekr-sw">(Swipe the strip to count them all.)</small>');
      $('.ekr-prev', host).disabled = k <= 0; $('.ekr-next', host).disabled = k === STEPN.length - 1;
      calText();
    }
    function calText() {
      if (!cal) { calo.innerHTML = ''; return; }
      if (pts.length < 2) { calo.innerHTML = icon('ruler') + '<span>' + esc(Lb.cal) + '</span>'; return; }
      var mm = Math.abs(pts[1] - pts[0]), sec = mm * 0.04;
      calo.innerHTML = icon('ruler') + '<span><b>' + (Math.round(mm * 2) / 2) + ' small boxes = ' + sec.toFixed(2) + ' s</b>' +
        (sec >= 0.24 ? ' · if that is R to R: 1500 ÷ ' + (Math.round(mm * 2) / 2) + ' ≈ <b>' + Math.round(1500 / mm) + '/min</b>' : '') + '. Tap again to measure something else.</span>';
    }
    box.addEventListener('pointerdown', function (ev) {
      if (!cal) return;
      var svg = $('svg', box); if (!svg || !svg.getScreenCTM) return;
      var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      var m = svg.getScreenCTM(); if (!m) return;
      var p = pt.matrixTransform(m.inverse()), x = clamp(Math.round(p.x * 2) / 2, 0, 150);
      if (pts.length >= 2) pts = [];
      pts.push(x); draw();
    });
    $$('.ekr-ch .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { ei = +b.dataset.i; k = -1; cal = false; pts = []; draw(); }); });
    $$('.rtl-st', host).forEach(function (b) { b.addEventListener('click', function () { k = +b.dataset.k; draw(); }); });
    $('.ekr-prev', host).addEventListener('click', function () { k = Math.max(0, k - 1); draw(); });
    $('.ekr-next', host).addEventListener('click', function () { k = Math.min(STEPN.length - 1, k + 1); draw(); });
    $('.ekr-live', host).addEventListener('click', function () {
      if (k < 0 && !cal) { k = 0; } else { k = -1; cal = false; pts = []; }
      draw();
    });
    $('.ekr-cal', host).addEventListener('click', function () { cal = !cal; pts = []; draw(); });
    draw();
  }

  /* ------------------------------------------------------------ ekgleads: electrode placement */
  function EkgLeads(host, data) {
    var L = data.ekgleads, cur = null;
    host.classList.add('ekl');
    var fig = '<svg class="ekl-svg" viewBox="0 0 200 230" role="img" aria-label="' + esc(L.figLabel || 'Chest with 5 monitoring electrodes. The patient’s right is on your left.') + '">' +
      '<path class="ekl-body" d="M40 230V120C40 92 34 70 20 60 14 50 22 38 40 34L78 24C86 30 92 34 100 34S114 30 122 24L160 34C178 38 186 50 180 60 166 70 160 92 160 120V230Z"/>' +
      '<path class="ekl-neck" d="M82 24C84 10 90 2 100 2S116 10 118 24"/><path class="ekl-st" d="M100 40V130"/>' +
      '<path class="ekl-rib" d="M58 62Q100 54 142 62M54 80Q100 72 146 80M52 98Q100 90 148 98M52 116Q100 108 148 116M54 134Q100 126 146 134"/>' +
      '<text class="ekl-side" x="10" y="222">Patient’s R</text><text class="ekl-side" x="190" y="222" text-anchor="end">Patient’s L</text>' +
      L.spots.map(function (p) {
        return '<g class="ekl-e" data-id="' + esc(p.id) + '" tabindex="0" role="button" aria-label="' + esc(p.title) + '"><circle cx="' + p.x + '" cy="' + p.y + '" r="11" style="fill:' + esc(p.color) + '"/>' +
          '<text x="' + p.x + '" y="' + (p.y + 3.6) + '" style="fill:' + esc(p.ink || '#fff') + '">' + esc(p.label) + '</text></g>';
      }).join('') + '</svg>';
    host.innerHTML = (L.intro ? '<p class="ekl-intro">' + L.intro + '</p>' : '') + '<div class="card ekl-card"><div class="ekl-grid"><figure class="ekl-fig">' + fig + '</figure>' +
      '<div><div class="ekl-btns" role="group" aria-label="Electrodes">' + L.spots.map(function (p) { return '<button type="button" class="chip-b chip-sm" data-id="' + esc(p.id) + '"><i class="ekl-dot" style="background:' + esc(p.color) + '"></i>' + esc(p.label) + '</button>'; }).join('') + '</div>' +
      '<div class="ekl-info" aria-live="polite"></div>' + ul(L.tips, 'ekl-tips') + '</div></div></div>';
    function pick(id) {
      cur = id; var p = find(L.spots, id);
      pressed($$('.ekl-btns .chip-b', host), function (b) { return b.dataset.id === id; });
      $$('.ekl-e', host).forEach(function (g) { g.classList.toggle('on', g.getAttribute('data-id') === id); });
      $('.ekl-info', host).innerHTML = '<p><b>' + esc(p.title) + '</b></p><p>' + p.text + '</p>';
    }
    $$('.ekl-btns .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    $$('.ekl-e', host).forEach(function (g) {
      g.addEventListener('click', function () { pick(g.getAttribute('data-id')); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g.getAttribute('data-id')); } });
    });
    pick(L.spots[0].id);
  }

  /* ------------------------------------------------------------ danger: the rhythms you must never miss */
  function Danger(host, data) {
    var D = data.danger, Lb = Object.assign({ tap: 'Tap a rhythm', do: 'Do now, in this order', drugs: 'Drugs (per ACLS / order)' }, D.labels || {});
    host.classList.add('dgx');
    host.innerHTML = (D.intro ? '<p class="dgx-intro">' + D.intro + '</p>' : '') + '<div class="dgx-grid" role="group" aria-label="' + esc(Lb.tap) + '">' + D.items.map(function (it, i) {
      return '<button type="button" class="dgx-t" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + '" aria-pressed="false"><span class="dgx-n">' + (i + 1) + '</span>' +
        strip(it.rhythm, { rate: it.rate, sec: 3, h: 26, label: it.label + ' thumbnail' }) + '<b>' + esc(it.label) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div>' +
      (D.links ? '<div class="dgx-links">' + D.links.map(function (l) { return '<a class="dgx-l" href="' + esc(l.href) + '"' + (l.lyte ? ' data-lyte="' + esc(l.lyte) + '"' : '') + '>' + icon(l.icon || 'right') + '<span><b>' + esc(l.label) + '</b>' + (l.sub ? '<small>' + esc(l.sub) + '</small>' : '') + '</span></a>'; }).join('') + '</div>' : '') +
      '<div class="card dgx-card" aria-live="polite"></div>';
    var card = $('.dgx-card', host);
    function show(id, scroll) {
      var it = find(D.items, id);
      pressed($$('.dgx-t', host), function (b) { return b.dataset.id === id; });
      card.setAttribute('style', sevVars(it.sev));
      card.innerHTML = '<div class="rsx-h"><h3 class="dgx-h" tabindex="-1">' + esc(it.label) + '</h3>' + (it.sub ? '<span class="rsx-dg" style="' + sevVars(it.sev) + '">' + icon('warn') + esc(it.sub) + '</span>' : '') + '</div>' +
        '<div class="rsx-strip">' + strip(it.rhythm, { rate: it.rate, anim: true, label: it.label + ' rhythm strip, 6 seconds' }) + '</div>' +
        '<p class="rsx-look">' + icon('eye') + '<span>' + it.see + '</span></p>' +
        '<p class="rsx-k">' + icon('zap') + esc(Lb.do) + '</p><ol class="dgx-do">' + it.do.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' +
        (it.drugs && it.drugs.length ? '<dl class="acx-drugs">' + it.drugs.map(function (d) { return '<div><dt>' + icon('syringe') + esc(d.name) + '</dt><dd>' + d.dose + '</dd></div>'; }).join('') + '</dl>' : '') +
        (it.dont ? '<p class="warnline">' + icon('x') + '<span>' + it.dont + '</span></p>' : '') +
        (it.link ? '<p class="dgx-more"><a href="' + esc(it.link.href) + '">' + esc(it.link.label) + ' →</a></p>' : '');
      watch(card);
      if (scroll && card.getBoundingClientRect) {
        var r = card.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.6 || r.top < 0) {
          var nav = document.querySelector('.snav-wrap'), off = nav ? nav.getBoundingClientRect().height + 8 : 64;
          window.scrollTo({ top: window.pageYOffset + r.top - off, behavior: reduced() ? 'auto' : 'smooth' });
        }
        var h = $('.dgx-h', card); if (h) h.focus({ preventScroll: true });
      }
    }
    $$('.dgx-t', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id, true); }); });
    show(D.items[0].id, false);
  }

  /* ------------------------------------------------------------ lytes: electrolyte lab */
  function Lytes(host, data) {
    var L = data.lytes, Lb = Object.assign({ see: 'What you see', causes: 'Common ICU causes', when: 'When it shows (approximate)', do: 'Nurse does now', level: 'Level', normal: 'normal' }, L.labels || {});
    var ion = L.ions[0], val = {}, raf = 0;
    L.ions.forEach(function (x) { val[x.id] = x.value; });
    host.classList.add('lyx');
    host.innerHTML = (L.intro ? '<p class="lyx-intro">' + L.intro + '</p>' : '') + '<div class="card lyx-card">' +
      '<div class="seg seg-sm lyx-tabs" role="group" aria-label="Electrolyte">' + L.ions.map(function (x) { return '<button type="button" class="seg-b" data-id="' + esc(x.id) + '"><b>' + esc(x.short) + '</b><small>' + esc(x.label) + '</small></button>'; }).join('') + '</div>' +
      '<div class="lyx-top"><label class="lyx-lab" for="' + U.uid('x') + '"><span class="lyx-name"></span> <b class="lyx-val"></b> <span class="lyx-unit"></span></label><span class="lyx-band"></span></div>' +
      '<input type="range" class="lyx-rng"><div class="lyx-scale"><span class="lyx-min"></span><span class="lyx-nl"></span><span class="lyx-max"></span></div>' +
      '<div class="lyx-pre" role="group" aria-label="Jump to a level"></div>' +
      '<div class="lyx-strip"></div><div class="lyx-meas" aria-live="polite"></div><div class="lyx-info" aria-live="polite"></div></div>' + (L.note ? '<p class="fine">' + L.note + '</p>' : '');
    var rng = $('.lyx-rng', host), lab = $('.lyx-lab', host);
    rng.id = lab.getAttribute('for');
    function band(x, v) { for (var i = 0; i < x.bands.length; i++) if (x.bands[i].max == null || v < x.bands[i].max) return x.bands[i]; return x.bands[x.bands.length - 1]; }
    function fmt(x, v) { return v.toFixed(x.dec == null ? 1 : x.dec); }
    function meas(m) {
      var c = [], RR = 60 / m.rate, qt = m.tpk + 2.3 * m.tr + 0.01, qtc = qt / Math.sqrt(RR);
      c.push(['Rate', Math.round(m.rate) + '/min']);
      if (m.sine > 0.5) { c.push(['QRS', 'merges with T: sine wave']); return c; }
      c.push(['P', m.pa < 0.03 ? 'flat / gone' : m.pa < 0.1 ? 'small' : 'normal']);
      if (m.pa >= 0.03) c.push(['PR', m.pr.toFixed(2) + ' s']);
      c.push(['QRS', (0.085 * m.qw).toFixed(2) + ' s']);
      c.push(['T', m.ta < 0 ? 'inverted' : m.ta < 0.12 ? 'flat' : m.ta > 0.5 ? 'tall, peaked' : 'normal']);
      if (m.ua > 0.06) c.push(['U wave', 'yes']);
      if (m.st < -0.04) c.push(['ST', 'depressed']);
      c.push(['QT / QTc', m.ua > 0.1 ? 'T–U fused: QU long' : qt.toFixed(2) + ' / ' + qtc.toFixed(2) + ' s']);
      if (m.pvc > 0.5) c.push(['Ectopy', 'PVCs']);
      if (m.tdp > 0.5) c.push(['Rhythm', 'torsades run']);
      return c;
    }
    function render() {
      raf = 0;
      var v = val[ion.id], m = RH.morphAt(ion.anchors, v), b = band(ion, v), s = RH.morph(m);
      $('.lyx-val', host).textContent = fmt(ion, v);
      $('.lyx-band', host).innerHTML = '<span class="rsx-dg" style="' + sevVars(b.sev) + '">' + icon(b.sev === 'normal' ? 'check' : 'warn') + esc(b.label) + '</span>';
      rng.setAttribute('aria-valuetext', fmt(ion, v) + ' ' + ion.unit + ', ' + b.label);
      $('.lyx-strip', host).innerHTML = strip(s, { sec: 4, h: 30, base: 18, cls: 'rs-lyte', label: ion.short + ' ' + fmt(ion, v) + ' ' + ion.unit + ': ' + b.label + ' rhythm strip, 4 seconds' });
      $('.lyx-meas', host).innerHTML = meas(m).map(function (x) { return '<span class="lyx-m"><small>' + esc(x[0]) + '</small><b>' + esc(x[1]) + '</b></span>'; }).join('');
      var info = $('.lyx-info', host);
      if (info.dataset.b !== ion.id + ':' + b.label) {
        info.dataset.b = ion.id + ':' + b.label;
        info.setAttribute('style', sevVars(b.sev));
        info.innerHTML = '<div class="lyx-cols"><div><p class="rsx-k">' + icon('eye') + esc(Lb.see) + '</p>' + ul(b.see) +
          (b.when ? '<p class="rsx-k">' + icon('flask') + esc(Lb.when) + '</p><p class="lyx-when">' + b.when + '</p>' : '') +
          (b.causes && b.causes.length ? '<p class="rsx-k">' + icon('search') + esc(Lb.causes) + '</p>' + ul(b.causes) : '') + '</div>' +
          '<div class="lyx-do"><p class="rsx-k">' + icon('zap') + esc(Lb.do) + '</p>' + ul(b.do) + '</div></div>';
      }
      pressed($$('.lyx-pre .chip-b', host), function (x) { return Math.abs(+x.dataset.v - v) < ion.step / 2; });
    }
    function setIon(id) {
      ion = find(L.ions, id);
      pressed($$('.lyx-tabs .seg-b', host), function (b) { return b.dataset.id === id; });
      rng.min = ion.min; rng.max = ion.max; rng.step = ion.step; rng.value = val[ion.id];
      var lo = (ion.normal[0] - ion.min) / (ion.max - ion.min) * 100, hi = (ion.normal[1] - ion.min) / (ion.max - ion.min) * 100;
      rng.style.setProperty('--lyx-lo', lo.toFixed(1) + '%'); rng.style.setProperty('--lyx-hi', hi.toFixed(1) + '%');
      $('.lyx-name', host).textContent = ion.short; $('.lyx-unit', host).textContent = ion.unit;
      $('.lyx-min', host).textContent = fmt(ion, ion.min); $('.lyx-max', host).textContent = fmt(ion, ion.max);
      $('.lyx-nl', host).textContent = Lb.normal + ' ' + fmt(ion, ion.normal[0]) + '–' + fmt(ion, ion.normal[1]);
      $('.lyx-pre', host).innerHTML = (ion.presets || []).map(function (p) { return '<button type="button" class="chip-b chip-sm" data-v="' + p.v + '">' + esc(p.label) + '</button>'; }).join('');
      $$('.lyx-pre .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { val[ion.id] = +b.dataset.v; rng.value = val[ion.id]; render(); }); });
      $('.lyx-info', host).dataset.b = '';
      render();
    }
    rng.addEventListener('input', function () { val[ion.id] = +rng.value; if (!raf) raf = requestAnimationFrame(render); });
    document.addEventListener('click', function (e) {   // a link with data-lyte="<ion id>:<value>" presets the lab (e.g. the sine-wave link)
      var a = e.target && e.target.closest ? e.target.closest('[data-lyte]') : null; if (!a) return;
      var pr = String(a.getAttribute('data-lyte')).split(':'), x = find(L.ions, pr[0]); if (!x) return;
      val[x.id] = clamp(+pr[1], x.min, x.max); setIon(x.id);
    });
    $$('.lyx-tabs .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { setIon(b.dataset.id); }); });
    setIon(ion.id);
  }

  S.register('ekgpaper', EkgPaper, 'ekgpaper');
  S.register('ekgread', EkgRead, 'ekgread');
  S.register('ekgleads', EkgLeads, 'ekgleads');
  S.register('danger', Danger, 'danger');
  S.register('lytes', Lytes, 'lytes');
})();
