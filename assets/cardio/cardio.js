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
 *               evolution:{title, stages:[{label, time, text}]}, arteries?:{<id>: name} }
 *               Lead params (mm unless noted): p, q (depth), qw (Q width ×), r, s, st (+elev / −depr), t (T height,
 *               negative = inverted), tw (T width ×), w (QRS width ×). Contiguous leads + reciprocal changes come from data.
 *   ischemia  { steps:[{label, art:0–4 (cascade picture), text (html), drugs?:[text]}],
 *               time:{max (min), pts:[[min, necrosis 0–1]], phases:[{to (min), label, text}], fixLabel?} }
 *   balance   { title?, items:[{id, label, kind:'problem'|'fix', supply (±), demand (±), needs? (problem id), note}],
 *               t1? (problem id = thrombus), texts:{ok, bad, type1, type2 (html)} }
 *   troponin  { curves:[{id, label, color, pts:[[hours, ×URL]]}], phases:[{to (h), text}], draws?:{label, at:[h,h], text}}
 *   timeline  { paths:[{id, label, sub?, max (min), marks:[{t, at? (label), short, sev, icon?, detail (html)}]}], note? (html) }
 *   meds      { labels?:{give, hold, tap, all?, filter?}, groups?:[{id, label}] (filter chips; optional),
 *               items:[{id, name, icon?, dose (html), give:[html], hold:[html], tag?, group? (id from groups)}] }
 *   contra    { title, prompt, items:[{text, kind:'abs'|'rel'|'no', why}], labels?:{abs, rel, no} }
 *   complications { phases:[{id, label}], items:[{id, label, phase, when, sev, icon?, pin:[x,y] (viewBox 420x300),
 *               signs:[html], do:[html], link?:{label, href}}] }
 *   --- added for heart failure (generic) ---
 *   classify  { label?, note? (html), sets:[{id, label, sub?, icon?, compareLabel?, compare? (default true when rows),
 *                 rows:[{key, label}], items:[{id, label, short, sub?, sev, text? (html), rows:{<key>: html},
 *                 vis?:{type:'ef', ef (0–1), from? (0–1, improved EF), wall:'thin'|'normal'|'thick', note?}
 *                     | {type:'side', side:'left'|'right'|'both'} | {type:'course', mode:'acute'|'chronic'}
 *                     | {type:'device', dev:'icd'|'crt'|'lvad'} }],
 *                 ladder?:{title, pairs:[{id, label, text}], map:{<itemId>:[pairIds]}, note? (html)} (staircase + pairing) }] }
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
 *   pillars   { roof:{title, sub?}, base (text), countText? ('{n} of {N}'), doneText?,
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
 *               rows:[{key, label}], key? (row key highlighted, default 'mgmt'), note? (html) }
 *               segment ids: root, asc, arch, desc, supra, infra, iliac (front view, patient's right = viewer's left)
 *   armbp     { title?, cut? (mmHg, default 20), tip? (html),
 *               presets:[{id, label, sub?, sev?, r:[sbp, dbp], l:[sbp, dbp], pulses?:{rr, lr, rf, lf: 1 | 0.5 | 0}, text (html)}] }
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
  function visHTML(v) { return v && VIS[v.type] ? VIS[v.type](v) : ''; }

  /* ---------- classify: tap-to-compare sets (one card per item, "Compare all" table, optional ladder pairing) */
  function Classify(host, C) {
    var si = 0, cur = {}, cmp = {};
    host.classList.add('cls');
    var multi = C.sets.length > 1;
    host.innerHTML = (multi ? '<div class="seg seg-sm cls-sets" role="group" aria-label="' + esc(C.label || 'Compare') + '">' + C.sets.map(function (s, i) {
      return '<button type="button" class="seg-b" data-i="' + i + '">' + (s.icon ? icon(s.icon) : '') + '<b>' + esc(s.label) + '</b>' + (s.sub ? '<small>' + esc(s.sub) + '</small>' : '') + '</button>';
    }).join('') + '</div>' : '') + '<div class="cls-body"></div>' + (C.note ? '<p class="fine cls-note">' + C.note + '</p>' : '');
    var body = $('.cls-body', host);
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
      if (set.ladder) { body.innerHTML = ladder(set); wire(); return; }
      var canCmp = set.compare !== false && (set.rows || []).length > 0;
      var top = '<div class="spec-top"><div class="seg cls-items" role="group" aria-label="' + esc(set.label) + '">' + set.items.map(function (it) {
        return '<button type="button" class="seg-b" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev) + '" aria-pressed="' + (!cmp[si] && it.id === cur[si]) + '"><b>' + esc(it.short) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</button>';
      }).join('') + '</div>' + (canCmp ? '<button type="button" class="chip-b cls-cmp" aria-pressed="' + !!cmp[si] + '">' + icon('grid') + esc(set.compareLabel || 'Compare all') + '</button>' : '') + '</div>';
      if (cmp[si]) {
        body.innerHTML = top + '<div class="card spec-cmpt cls-cmpt"><div class="tbl-wrap"><table><thead><tr><th scope="col"><span class="sr-only">Feature</span></th>' + set.items.map(function (it) {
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
    }
    function wire() {
      $$('.cls-items .seg-b, .lad-b', body).forEach(function (b) { b.addEventListener('click', function () { cur[si] = b.dataset.id; cmp[si] = false; render(); }); });
      var cb = $('.cls-cmp', body); if (cb) cb.addEventListener('click', function () { cmp[si] = !cmp[si]; render(); var x = $('.cls-cmp', body); if (x) x.focus({ preventScroll: true }); });
    }
    $$('.cls-sets .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { si = +b.dataset.i; render(); }); });
    render();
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
    host.innerHTML = '<div class="pil-fig"><div class="pil-roof"><b>' + esc(P.roof.title) + '</b><small>' + esc(P.roof.sub || '') + '</small></div><div class="pil-cols" role="group" aria-label="' + esc(P.roof.title) + '">' + P.items.map(function (it) {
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
    });
    $$('.ao-modes .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { mi = +b.dataset.i; render(); }); });
    render();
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
