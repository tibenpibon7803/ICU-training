/*!
 * AkiUI: add-on components for ShockUI (assets/shock/shock.js), made for modules/renal/aki-atn.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js (cardio.js, lesson.js), before the page data file; css: aki.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   kid      { start?, items:[{id, x, y (0-360, 0-420), zone 'before'|'in'|'after', label, sev, urine, clues:[html], first (html)}], note? }   tap a cause on kidneys + bladder
 *   fena     { presets:[{id, label, vals:{una, pna, ucr, pcr, bun, uun}, diur (bool), say (html)}], note? }    BUN:Cr, FeNa and FeUrea calculator
 *   kdigo    { presets:[{label, base, now, wt, uo (0-3), rrt, say (html)}], note? }         AKI stage from creatinine and urine
 *   atnphase { phases:[{id, label, sub, sev, x (0-100), kills (html), look:[html], do:[html], k, ur, cr (words)}], note? }   four phases on a urine + creatinine curve
 *   tox      { start?, items:[{id, name, icon, hit 'in'|'out'|'cell'|'pipe', who, see (html), rows:[[label, html]], link?}], note? }   kidney-toxic drugs, where each one hits
 *   kfix     { rows:[{id, step, name, color, from, to, fade? (min), dose (html), why (html)}], max (min), note? }     potassium drugs on a time line
 *   aeiou    { items:[{l, word, icon, sev, text (html)}], note? }                           five letters, tap for detail
 *   modes    { cols:[{label, sub, color}] (3), rows:[{label, icon, cells:[html x3]}], note? }
 *   crrt     { start?, parts:[{id, x, y (0-360, 0-400), label, sev, alarm (html), why (html), do:[html]}], note? }    circuit drawing, tap a part or alarm
 *   crmath   { note? }                                                                        net fluid removal and citrate ratio
 *
 * PUBLIC: window.AkiUI = { fe(u, p, ucr, pcr) -> percent, stage({base, now, uo, rrt}) -> 0-3, curve(x) }
 */
(function () {
  'use strict';
  var S = window.ShockUI; if (!S) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon, reg = S.register;
  function press(list, f) { list.forEach(function (b) { b.setAttribute('aria-pressed', f(b) ? 'true' : 'false'); }); }
  function find(a, id) { for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return a[0]; }
  function fix(v, d) { return (Math.round(v * Math.pow(10, d) + 1e-9) / Math.pow(10, d)).toFixed(d); }
  function note(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function pins(items, w, h) { return items.map(function (i, n) { return '<button type="button" class="ak-b" data-id="' + i.id + '" style="left:' + (i.x / w * 100).toFixed(2) + '%;top:' + (i.y / h * 100).toFixed(2) + '%" aria-label="' + esc(i.label) + '"><span>' + (n + 1) + '</span></button>'; }).join(''); }
  function list(items, lab) { return '<div class="ak-l" role="group" aria-label="' + lab + '">' + items.map(function (i, n) { return '<button type="button" data-id="' + i.id + '"><em>' + (n + 1) + '</em>' + esc(i.label) + '</button>'; }).join('') + '</div>'; }

  /* monitor rhythm: small P, a little wider QRS, tall narrow T (high potassium) */
  function ga(t, c, w) { return Math.exp(-(t - c) * (t - c) / (2 * w * w)); }
  if (S.addRhythm) S.addRhythm('highk', { label: 'Tall T waves', wave: function (gt, hr) { var T = 60 / Math.max(20, hr), t = gt % T; return 0.05 * ga(t, 0.05, 0.025) + 0.85 * ga(t, 0.17, 0.018) - 0.3 * ga(t, 0.205, 0.016) + 0.82 * ga(t, 0.17 + 0.2 * Math.sqrt(T), 0.026); },
    beat: function (gt, hr) { var T = 60 / Math.max(20, hr); return { since: ((gt % T) - 0.17 + T) % T, rr: T }; } });

  /* ------------------------------------------------------------ 1) kid: before / in / after */
  function bean(x, s) { return '<g transform="translate(' + x + ' 176) scale(' + s + ' 1)"><path d="M-6-58c-34-6-56 22-56 60s24 64 54 58c20-4 24-22 14-36-8-12-8-32 0-44 12-16 8-34-12-38z" fill="#b5533f" stroke="#7a2c1e" stroke-width="3"/><path d="M-12-40c-20-2-32 18-32 42s14 42 32 38" fill="none" stroke="#e59a82" stroke-width="9" stroke-dasharray="11 7" stroke-linecap="round"/><path d="M8-16c-14 2-20 10-20 18s8 14 20 16" fill="#ffe08a" stroke="#c99a1a" stroke-width="2"/></g>'; }
  function kidneys() {
    return '<rect width="360" height="112" fill="#fff0f0"/><rect y="112" width="360" height="136" fill="#fdf3e7"/><rect y="248" width="360" height="172" fill="#eef6ff"/>' +
      '<text x="10" y="22" class="ak-z" fill="#b3202c">BEFORE</text><text x="10" y="134" class="ak-z" fill="#a05a00">IN</text><text x="10" y="270" class="ak-z" fill="#1c5fa8">AFTER</text>' +
      '<path d="M180 0v210" stroke="#8a1420" stroke-width="27"/><path d="M180 0v210" stroke="#e0404e" stroke-width="19"/><path d="M178 122C160 128 134 150 118 170M182 122c18 6 44 28 60 48" stroke="#8a1420" stroke-width="17" fill="none"/><path d="M178 122C160 128 134 150 118 170M182 122c18 6 44 28 60 48" stroke="#e0404e" stroke-width="11" fill="none"/>' +
      bean(102, 1) + bean(258, -1) +
      '<path d="M112 184C140 212 146 252 158 300M248 184c-28 28-34 68-46 116" stroke="#b98a10" stroke-width="12" fill="none"/><path d="M112 184C140 212 146 252 158 300M248 184c-28 28-34 68-46 116" stroke="#ffe08a" stroke-width="7" fill="none"/>' +
      '<path d="M136 306c0-16 20-22 44-22s44 6 44 22c0 34-22 52-44 52s-44-18-44-52z" fill="#ffd9c9" stroke="#b5654a" stroke-width="3"/><path d="M142 316h76c-3 24-20 37-38 37s-35-13-38-37z" fill="#ffd43b" opacity=".85"/><text x="180" y="306" text-anchor="middle" class="ak-t">bladder</text>' +
      '<path d="M180 350v28c0 14 12 20 32 20h62" stroke="#c98a1a" stroke-width="9" fill="none"/><path d="M180 350v28c0 14 12 20 32 20h62" stroke="#fff3c4" stroke-width="5" fill="none"/><path d="M276 366h56v42q0 6-6 6h-44q-6 0-6-6z" fill="#fff" stroke="#7c93ad" stroke-width="2.5"/><path d="M279 392h50v15q0 4-4 4h-42q-4 0-4-4z" fill="#ffd43b"/><text x="304" y="384" text-anchor="middle" class="ak-t">bag</text>';
  }
  var ZN = { before: ['Before the kidney', 'prerenal: not enough blood gets in', '#b3202c'], 'in': ['In the kidney', 'intrinsic: the kidney itself is hurt', '#a05a00'], after: ['After the kidney', 'postrenal: urine can\'t get out', '#1c5fa8'] };
  function Kid(host, data) {
    var D = data.kid; host.classList.add('ak');
    host.innerHTML = '<div class="card ak-two"><div class="ak-pic"><svg viewBox="0 0 360 420" role="img" aria-label="Drawing of the main artery, two kidneys, the bladder, a catheter and its bag">' + kidneys() + '</svg>' + pins(D.items, 360, 420) + '</div><div>' + list(D.items, 'Causes') + '<div class="ak-d" aria-live="polite"></div></div></div>' + note(D);
    function show(id) {
      var i = find(D.items, id), o = $('.ak-d', host), z = ZN[i.zone]; press($$('[data-id]', host), function (b) { return b.dataset.id === i.id; });
      o.style.cssText = sevVars(i.sev);
      o.innerHTML = '<span class="ak-zone" style="background:' + z[2] + '">' + z[0] + '</span><h4>' + esc(i.label) + '</h4><p class="ak-sub">' + z[1] + '</p><p class="ak-u">' + icon('drop') + '<span><b>Urine</b> ' + i.urine + '</span></p>' + ul(i.clues) + '<p class="ak-f"><b>First</b> ' + i.first + '</p>';
    }
    $$('[data-id]', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(D.start || D.items[0].id);
  }

  /* ------------------------------------------------------------ 2) fena */
  function fe(u, p, ucr, pcr) { return 100 * (u * pcr) / (p * ucr); }
  var FF = [['una', 'Urine Na⁺', 'mEq/L', 5, 150, 1], ['pna', 'Blood Na⁺', 'mEq/L', 115, 160, 1], ['ucr', 'Urine creatinine', 'mg/dL', 10, 300, 5], ['pcr', 'Blood creatinine', 'mg/dL', 0.6, 10, 0.1], ['bun', 'BUN', 'mg/dL', 5, 150, 1], ['uun', 'Urine urea', 'mg/dL', 50, 1500, 10]];
  function Fena(host, data) {
    var D = data.fena, v = {}, di = false, say = ''; host.classList.add('ak');
    host.innerHTML = '<div class="card fn"><div class="ak-chips" role="group" aria-label="Load a patient">' + D.presets.map(function (p) { return '<button type="button" class="chip-b" data-p="' + p.id + '">' + esc(p.label) + '</button>'; }).join('') + '</div><p class="fn-say"></p><div class="fn-out" aria-live="polite"></div>' +
      '<button type="button" class="chip-b fn-di">On a water pill (diuretic)</button><details class="fn-more"><summary>Change the numbers</summary><div class="fn-in">' + FF.map(function (f) { return '<label><span>' + f[1] + ' <b data-o="' + f[0] + '"></b> <small>' + f[2] + '</small></span><input class="rng-neu" type="range" data-k="' + f[0] + '" min="' + f[3] + '" max="' + f[4] + '" step="' + f[5] + '" aria-label="' + f[1] + '"></label>'; }).join('') + '</div></details>' + note(D) + '</div>';
    function gauge(name, val, max, a, b, txt, unit, off, inv) {   // a..b = gray zone. inv: high = prerenal
      var pos = Math.max(1, Math.min(99, val / max * 100)), pre = inv ? val > b : val < a, atn = inv ? val < a : val > b, side = off ? 'unreliable now' : pre ? 'points BEFORE' : atn ? 'points IN (ATN)' : 'gray zone';
      return '<div class="fn-g' + (off ? ' off' : '') + '"><div class="fn-gt"><b>' + name + '</b><strong>' + txt + (unit || '') + '</strong><em class="' + (off ? 'g' : pre ? 'p' : atn ? 'a' : 'g') + '">' + side + '</em></div><div class="fn-bar' + (inv ? ' inv' : '') + '" style="--a:' + (a / max * 100) + '%;--b:' + (b / max * 100) + '%"><i style="left:' + pos + '%"></i></div></div>';
    }
    function show() {
      var r = v.bun / v.pcr, na = fe(v.una, v.pna, v.ucr, v.pcr), ur = fe(v.uun, v.bun, v.ucr, v.pcr);
      $('.fn-out', host).innerHTML = gauge('FeNa', na, 6, 1, 2, na < 0.1 ? '&lt; 0.1' : na >= 100 ? '&gt; 99' : fix(na, 1), '%', di) + gauge('FeUrea', ur, 100, 35, 50, ur >= 100 ? '&gt; 99' : fix(ur, 0), '%', false) + gauge('BUN ÷ creatinine', r, 40, 15, 20, fix(r, 0), '', false, true) +
        '<p class="fn-w"><b>' + fix(v.una, 0) + '</b> × ' + fix(v.pcr, 1) + ' ÷ (' + fix(v.pna, 0) + ' × ' + fix(v.ucr, 0) + ') × 100 = <b>' + (na < 0.1 ? 'under 0.1' : na >= 100 ? 'over 99' : fix(na, 1)) + '%</b> of the sodium is lost in the urine.</p>';
      FF.forEach(function (f) { $('[data-o="' + f[0] + '"]', host).textContent = fix(v[f[0]], f[5] < 1 ? 1 : 0); var el = $('[data-k="' + f[0] + '"]', host); if (+el.value !== v[f[0]]) el.value = v[f[0]]; });
      $('.fn-di', host).setAttribute('aria-pressed', di ? 'true' : 'false'); $('.fn-say', host).innerHTML = say || 'Your own numbers. Read them with the patient, not alone.';
      press($$('[data-p]', host), function (b) { return find(D.presets, b.dataset.p).say === say; });
    }
    function load(id) { var p = find(D.presets, id); Object.keys(p.vals).forEach(function (k) { v[k] = p.vals[k]; }); di = !!p.diur; say = p.say; show(); }
    $$('[data-p]', host).forEach(function (b) { b.addEventListener('click', function () { load(b.dataset.p); }); });
    $('.fn-di', host).addEventListener('click', function () { di = !di; say = ''; show(); });
    $$('[data-k]', host).forEach(function (e) { e.addEventListener('input', function () { v[e.dataset.k] = +e.value; say = ''; show(); }); });
    load(D.presets[0].id);
  }

  /* ------------------------------------------------------------ 3) kdigo */
  function stage(q) {
    var r = Math.round(q.now / q.base * 100) / 100, d = Math.round((q.now - q.base) * 100) / 100, a = d >= 0.3 || r >= 1.5, c = !a ? 0 : r >= 3 || q.now >= 4 ? 3 : r >= 2 ? 2 : 1;
    return q.rrt ? 3 : Math.max(c, q.uo || 0);
  }
  var STG = [['No AKI by these numbers', 'normal', 'Keep watching the trend.'], ['Stage 1', 'moderate', 'Find the cause now. Check drugs, volume, tube.'], ['Stage 2', 'severe', 'Every drug dose checked. Tell the provider today, not tomorrow.'], ['Stage 3', 'critical', 'Kidney team. Watch K⁺, acid, lungs. Talk about dialysis.']];
  function Kdigo(host, data) {
    var D = data.kdigo, v = {}, say = ''; host.classList.add('ak');
    host.innerHTML = '<div class="card kd"><div class="ak-chips" role="group" aria-label="Load a patient">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b" data-p="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="kd-out" aria-live="polite"></div>' +
      '<details class="fn-more kd-more"><summary>Change the numbers</summary><div class="kd-in">' + [['base', 'Usual creatinine', 0.4, 2.5, 0.1], ['now', 'Creatinine now', 0.4, 8, 0.1], ['wt', 'Weight', 40, 160, 1]].map(function (f) { return '<label><span>' + f[1] + ' <b data-o="' + f[0] + '"></b></span><input class="rng-neu" type="range" data-k="' + f[0] + '" min="' + f[2] + '" max="' + f[3] + '" step="' + f[4] + '" aria-label="' + f[1] + '"></label>'; }).join('') + '</div></details>' +
      '<div class="kd-u" role="group" aria-label="Urine output"></div><button type="button" class="chip-b kd-r">Dialysis started</button>' + note(D) + '</div>';
    function show() {
      var s = stage(v), t = STG[s], o = $('.kd-out', host), half = fix(v.wt * 0.5, 0), third = fix(v.wt * 0.3, 0); o.style.cssText = sevVars(t[1]);
      o.innerHTML = '<div class="kd-n">' + [1, 2, 3].map(function (n) { return '<i class="' + (s >= n ? 'on' : '') + '">' + n + '</i>'; }).join('') + '</div><div><strong>' + t[0] + '</strong><p>' + (v.now >= v.base ? 'Creatinine × ' + fix(v.now / v.base, 1) + '. ' : 'Creatinine is below the usual value. ') + t[2] + '</p>' + (say ? '<p class="kd-say">' + say + '</p>' : '') + '</div>';
      $('[data-o="base"]', host).textContent = fix(v.base, 1) + ' mg/dL'; $('[data-o="now"]', host).textContent = fix(v.now, 1) + ' mg/dL'; $('[data-o="wt"]', host).textContent = v.wt + ' kg';
      ['base', 'now', 'wt'].forEach(function (k) { var e = $('[data-k="' + k + '"]', host); if (+e.value !== v[k]) e.value = v[k]; });
      var act = document.activeElement && document.activeElement.getAttribute('data-u'), H = [['Urine OK', half + ' mL/h or more'], ['Low 6–12 h', 'under ' + half + ' mL/h'], ['Low 12 h or more', 'under ' + half + ' mL/h'], ['Very low 24 h', 'under ' + third + ' mL/h, or none for 12 h']];
      $('.kd-u', host).innerHTML = H.map(function (h, i) { return '<button type="button" data-u="' + i + '" aria-pressed="' + (v.uo === i) + '"><b>' + h[0] + '</b><small>' + h[1] + '</small></button>'; }).join('');
      if (act != null) { var b = $('[data-u="' + act + '"]', host); if (b) b.focus({ preventScroll: true }); }
      $('.kd-r', host).setAttribute('aria-pressed', v.rrt ? 'true' : 'false'); press($$('[data-p]', host), function (b) { return !!say && D.presets[+b.dataset.p].say === say; });
    }
    function load(p) { v = { base: p.base, now: p.now, wt: p.wt, uo: p.uo, rrt: !!p.rrt }; say = p.say; show(); }
    $$('[data-p]', host).forEach(function (b) { b.addEventListener('click', function () { load(D.presets[+b.dataset.p]); }); });
    $$('[data-k]', host).forEach(function (e) { e.addEventListener('input', function () { v[e.dataset.k] = +e.value; say = ''; show(); }); });
    $('.kd-u', host).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; b.focus(); v.uo = +b.dataset.u; say = ''; show(); });
    $('.kd-r', host).addEventListener('click', function () { v.rrt = !v.rrt; say = ''; show(); });
    load(D.presets[0]);
  }

  /* ------------------------------------------------------------ 4) atnphase: urine + creatinine curves (drawn shape, no scale) */
  function mix(p, x) { for (var i = 1; i < p.length; i++) if (x <= p[i][0]) { var f = (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); f = f * f * (3 - 2 * f); return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f; } return p[p.length - 1][1]; }
  function curve(x) { return { ur: mix([[0, 0.5], [18, 0.1], [48, 0.07], [66, 0.96], [76, 0.86], [100, 0.52]], x), cr: mix([[0, 0.08], [16, 0.3], [50, 0.92], [62, 0.88], [82, 0.35], [100, 0.12]], x) }; }
  function Phase(host, data) {
    var D = data.atnphase, x = D.phases[1].x, W = 340, H = 118; host.classList.add('ak');
    function path(k) { var d = ''; for (var i = 0; i <= 100; i += 2) d += (i ? 'L' : 'M') + (i / 100 * W).toFixed(1) + ' ' + (H - 10 - curve(i)[k] * (H - 24)).toFixed(1); return d; }
    host.innerHTML = '<div class="card ph"><div class="ph-tabs" role="group" aria-label="Phase">' + D.phases.map(function (p) { return '<button type="button" data-id="' + p.id + '" style="' + sevVars(p.sev) + '"><b>' + esc(p.label) + '</b><small>' + esc(p.sub) + '</small></button>'; }).join('') + '</div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Drawn curves: urine falls, stays low, then floods and settles. Creatinine rises, then falls later."><path d="' + path('ur') + 'L' + W + ' ' + H + 'L0 ' + H + 'z" fill="#ffe08a" opacity=".7"/><path d="' + path('ur') + '" fill="none" stroke="#c98a00" stroke-width="3"/><path d="' + path('cr') + '" fill="none" stroke="#b3202c" stroke-width="3" stroke-dasharray="7 4"/><path class="ph-l" d="M0 0V' + H + '" stroke="#0b2545" stroke-width="2"/><circle class="ph-u" r="7" fill="#c98a00" stroke="#fff" stroke-width="2"/><circle class="ph-c" r="7" fill="#b3202c" stroke="#fff" stroke-width="2"/></svg>' +
      '<div class="ph-k"><span><i style="background:#ffd43b"></i>urine</span><span><i style="background:#b3202c"></i>creatinine</span></div><input class="rng-neu" type="range" min="0" max="100" step="1" aria-label="Move through the phases of ATN"><div class="ph-o" aria-live="polite"></div>' + note(D) + '</div>';
    var last = null;
    function show() {
      var c = curve(x), p = D.phases[x < 15 ? 0 : x < 54 ? 1 : x < 80 ? 2 : 3], X = x / 100 * W; $('.ph-l', host).setAttribute('transform', 'translate(' + X + ' 0)');
      [['.ph-u', 'ur'], ['.ph-c', 'cr']].forEach(function (q) { var e = $(q[0], host); e.setAttribute('cx', Math.max(8, Math.min(W - 8, X))); e.setAttribute('cy', H - 10 - c[q[1]] * (H - 24)); });
      $('input', host).value = x; $('input', host).setAttribute('aria-valuetext', p.label); if (p === last) return; last = p;
      press($$('[data-id]', host), function (b) { return b.dataset.id === p.id; }); var o = $('.ph-o', host); o.style.cssText = sevVars(p.sev);
      o.innerHTML = '<div class="ph-t"><span><small>Urine</small><b>' + p.ur + '</b></span><span><small>Creatinine</small><b>' + p.cr + '</b></span><span><small>K⁺</small><b>' + p.k + '</b></span></div><p class="ph-kill">' + icon('warn') + '<span><b>What kills here:</b> ' + p.kills + '</span></p>' + ul(p['do']);
    }
    $('input', host).addEventListener('input', function () { x = +this.value; show(); });
    $$('[data-id]', host).forEach(function (b) { b.addEventListener('click', function () { x = find(D.phases, b.dataset.id).x; show(); }); });
    show();
  }

  /* ------------------------------------------------------------ 5) tox: where a drug hits one small filter */
  function filterPic(h) {
    var on = function (k) { return h.indexOf(k) >= 0 ? ' class="on"' : ''; };
    return '<svg viewBox="0 0 330 118" role="img" aria-label="One filter unit: artery in, artery out, tubule wall, tubule channel"><g' + on('in') + '><path d="M2 34C30 34 40 44 62 50" class="tx-v1"/><path d="M2 34C30 34 40 44 62 50" class="tx-v2"/></g><g' + on('out') + '><path d="M62 74C40 82 30 92 2 94" class="tx-v1"/><path d="M62 74C40 82 30 92 2 94" class="tx-v2"/></g>' +
      '<path d="M88 24c26 0 40 14 44 30 4 6 10 8 18 8h176" fill="none" stroke="#c9a58a" stroke-width="3"/><path d="M88 100c26 0 38-10 44-18 4-4 10-4 18-4h176" fill="none" stroke="#c9a58a" stroke-width="3"/><path d="M88 24C60 24 48 40 48 62s12 38 40 38" fill="none" stroke="#c9a58a" stroke-width="3"/>' +
      '<path d="M62 50c10-16 36-14 34 2s-28 6-24 18 32 12 34-4-14-22-24-14-20 24-20 22" fill="none" stroke="#d9414e" stroke-width="7" stroke-linecap="round"/>' +
      '<g' + on('cell') + '>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<rect class="tx-c" x="' + (152 + i * 25) + '" y="38" width="22" height="21" rx="6"/><rect class="tx-c" x="' + (152 + i * 25) + '" y="81" width="22" height="21" rx="6"/>'; }).join('') + '</g><g' + on('pipe') + '><path class="tx-p" d="M140 70h186"/></g></svg>';
  }
  var HIT = { 'in': 'artery in', out: 'artery out', cell: 'tubule cells', pipe: 'tubule channel' };
  function Tox(host, data) {
    var D = data.tox; host.classList.add('ak');
    host.innerHTML = '<div class="card tx"><div class="tx-l" role="group" aria-label="Kidney-toxic drugs and pigment">' + D.items.map(function (i) { return '<button type="button" data-id="' + i.id + '">' + icon(i.icon) + '<span>' + esc(i.name) + '</span></button>'; }).join('') + '</div><div class="tx-d" aria-live="polite"></div></div>' + note(D);
    function show(id) {
      var i = find(D.items, id); press($$('[data-id]', host), function (b) { return b.dataset.id === i.id; });
      $('.tx-d', host).innerHTML = '<h4>' + esc(i.name) + '</h4><div class="tx-pic">' + filterPic(i.hit) + '<p>Hits: <b>' + i.hit.map(function (h) { return HIT[h]; }).join(' + ') + '</b></p></div><p class="tx-s">' + i.see + '</p>' + i.rows.map(function (r) { return '<p class="tx-r"><b>' + r[0] + '</b><span>' + r[1] + '</span></p>'; }).join('');
    }
    $$('[data-id]', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(D.start || D.items[0].id);
  }

  /* ------------------------------------------------------------ 6) kfix: potassium drugs on a time line */
  function KFix(host, data) {
    var D = data.kfix; host.classList.add('ak');
    host.innerHTML = '<div class="card kf"><div class="kf-ax" aria-hidden="true"><span></span><div>' + D.ticks.map(function (t) { return '<i style="left:' + (t[0] / D.max * 100) + '%">' + t[1] + '</i>'; }).join('') + '</div></div>' + D.rows.map(function (r) {
      return '<button type="button" class="kf-r" data-id="' + r.id + '" style="--pc:' + r.color + '"><span class="kf-n"><small>' + esc(r.step) + '</small><b>' + esc(r.name) + '</b></span><span class="kf-t"><i style="left:' + (r.from / D.max * 100).toFixed(1) + '%;width:' + ((Math.min(r.to, D.max) - r.from) / D.max * 100).toFixed(1) + '%"' + (r.to > D.max ? ' class="more"' : '') + '></i></span></button>'; }).join('') + '<div class="kf-d" aria-live="polite"></div></div>' + note(D);
    function show(id) { var r = find(D.rows, id), o = $('.kf-d', host); press($$('.kf-r', host), function (b) { return b.dataset.id === r.id; }); o.style.setProperty('--pc', r.color); o.innerHTML = '<b>' + esc(r.name) + '</b><p class="kf-dose">' + r.dose + '</p><p>' + r.why + '</p>'; }
    $$('.kf-r', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(D.rows[0].id);
  }

  /* ------------------------------------------------------------ 7) aeiou + 8) modes */
  function Aeiou(host, data) {
    var D = data.aeiou; host.classList.add('ak');
    host.innerHTML = '<div class="card ae"><div class="ae-l" role="group" aria-label="Reasons to start dialysis">' + D.items.map(function (i, n) { return '<button type="button" data-n="' + n + '" style="' + sevVars(i.sev) + '"><b>' + i.l + '</b><small>' + esc(i.word) + '</small></button>'; }).join('') + '</div><div class="ae-d" aria-live="polite"></div></div>' + note(D);
    function show(n) { var i = D.items[n], o = $('.ae-d', host); press($$('[data-n]', host), function (b) { return +b.dataset.n === n; }); o.style.cssText = sevVars(i.sev); o.innerHTML = icon(i.icon) + '<p>' + i.text + '</p>'; }
    $$('[data-n]', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.n); }); }); show(0);
  }
  function Modes(host, data) {
    var D = data.modes; host.classList.add('ak');
    host.innerHTML = '<div class="card md"><table><thead><tr><th scope="col"><span class="sr-only">Compare</span></th>' + D.cols.map(function (c) { return '<th scope="col" style="background:' + c.color + '">' + esc(c.label) + '<small>' + esc(c.sub) + '</small></th>'; }).join('') + '</tr></thead><tbody>' + D.rows.map(function (r) { return '<tr><th scope="row">' + icon(r.icon) + '<span>' + esc(r.label) + '</span></th>' + r.cells.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + note(D);
  }

  /* ------------------------------------------------------------ 9) crrt circuit */
  function circuit() {
    var pipe = function (d, c) { return '<path d="' + d + '" fill="none" stroke="#33475f" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>'; };
    return '<rect width="360" height="400" fill="#f3f7fc"/><rect x="104" y="10" width="246" height="286" rx="16" fill="#fff" stroke="#b8c7d9" stroke-width="2"/><text x="126" y="30" class="ak-t">machine</text>' +
      '<rect x="8" y="322" width="344" height="66" rx="14" fill="#dce8f5"/><circle cx="46" cy="352" r="18" fill="#f0c9ae" stroke="#b98a6a" stroke-width="2"/><path d="M66 370c10-22 40-26 80-24l150 4c26 2 40 12 44 26z" fill="#9db9d8" stroke="#6d8bb0" stroke-width="2"/><text x="236" y="370" class="ak-t" text-anchor="middle">patient</text><path d="M96 346l10-16" stroke="#33475f" stroke-width="5"/>' +
      pipe('M98 332V262C98 236 112 222 132 222V92C132 74 146 66 160 66H226', '#8a1626') +
      pipe('M226 238H188V300C188 316 150 330 112 336', '#d9202f') +
      '<circle cx="132" cy="160" r="27" fill="#dfe8f2" stroke="#5b7391" stroke-width="3"/><path d="M132 160l0-21M132 160l18 11M132 160l-18 11" stroke="#5b7391" stroke-width="7" stroke-linecap="round"/><circle cx="132" cy="160" r="5" fill="#33475f"/><text x="132" y="202" class="ak-t" text-anchor="middle">pump</text>' +
      '<rect x="204" y="50" width="46" height="204" rx="12" fill="#fff" stroke="#33475f" stroke-width="3"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + (212 + i * 7.5) + ' 64v176" stroke="#c01d2c" stroke-width="4"/>'; }).join('') + '<rect x="204" y="50" width="46" height="204" rx="12" fill="none" stroke="#33475f" stroke-width="3"/>' +
      '<path d="M250 222H306V272" fill="none" stroke="#33475f" stroke-width="11"/><path d="M250 222H306V272" fill="none" stroke="#ffd43b" stroke-width="7"/><path d="M280 262h54v26q0 6-6 6h-42q-6 0-6-6z" fill="#ffe58a" stroke="#a88300" stroke-width="2"/><text x="307" y="284" class="ak-t" text-anchor="middle">effluent</text>' +
      '<path d="M306 96H250" stroke="#33475f" stroke-width="11"/><path d="M306 96H250" stroke="#7ec4f5" stroke-width="7"/><path d="M282 30h50v44q0 6-6 6h-38q-6 0-6-6z" fill="#cfe8fb" stroke="#4b88b8" stroke-width="2"/><path d="M307 80v16" stroke="#33475f" stroke-width="9"/><text x="307" y="52" class="ak-t" text-anchor="middle">clean</text><text x="307" y="66" class="ak-t" text-anchor="middle">fluid</text>' +
      '<path d="M174 246h28v34h-28z" fill="#eef4fb" stroke="#33475f" stroke-width="2.5"/><path d="M178 262h20v14h-20z" fill="#d9202f"/><path d="M48 230h40v26q0 4-4 4H52q-4 0-4-4z" fill="#e6dcfb" stroke="#7048b8" stroke-width="2"/><path d="M68 260v10h28" fill="none" stroke="#7048b8" stroke-width="5"/><text x="68" y="222" class="ak-t" text-anchor="middle">citrate</text>';
  }
  function Crrt(host, data) {
    var D = data.crrt; host.classList.add('ak');
    host.innerHTML = '<div class="card ak-two"><div class="ak-pic"><svg viewBox="0 0 360 400" role="img" aria-label="Drawing of a CRRT circuit: blood leaves the patient, passes the pump and the filter, and returns; fluid leaves to the effluent bag">' + circuit() + '</svg>' + pins(D.parts, 360, 400) + '</div><div>' + list(D.parts, 'Circuit parts and alarms') + '<div class="ak-d" aria-live="polite"></div></div></div>' + note(D);
    function show(id) { var i = find(D.parts, id), o = $('.ak-d', host); press($$('[data-id]', host), function (b) { return b.dataset.id === i.id; }); o.style.cssText = sevVars(i.sev); o.innerHTML = '<h4>' + esc(i.label) + '</h4><p class="ak-u">' + icon('warn') + '<span>' + i.alarm + '</span></p><p class="ak-why">' + i.why + '</p>' + ul(i['do']); }
    $$('[data-id]', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); }); show(D.start || D.parts[0].id);
  }

  /* ------------------------------------------------------------ 10) crmath */
  function CrMath(host, data) {
    var D = data.crmath, tab = 'net', v = { iv: 120, goal: 100, wt: 80, tot: 9.6, ion: 1.15 }; host.classList.add('ak');
    host.innerHTML = '<details class="card cm"><summary>' + icon('ruler') + '<span><b>Do the math</b><small>Fluid to pull, citrate check</small></span></summary><div class="cm-tabs" role="group" aria-label="Which math"><button type="button" class="chip-b" data-t="net">Fluid to pull</button><button type="button" class="chip-b" data-t="cit">Citrate check</button></div><div class="cm-in"></div><div class="cm-out" aria-live="polite"></div>' + note(D) + '</details>';
    function sl(k, l, u, a, b, s) { return '<label><span>' + l + ' <b data-o="' + k + '"></b> <small>' + u + '</small></span><input class="rng-neu" type="range" data-k="' + k + '" min="' + a + '" max="' + b + '" step="' + s + '" value="' + v[k] + '" aria-label="' + l + '"></label>'; }
    function out() {
      var o = $('.cm-out', host), s, h;
      $$('[data-o]', host).forEach(function (e) { var k = e.dataset.o; e.textContent = k === 'ion' ? v[k].toFixed(2) : k === 'tot' ? v[k].toFixed(1) : v[k]; });
      if (tab === 'net') { var r = v.goal / v.wt; s = r > 1.75 ? 'severe' : 'normal'; h = '<b class="cm-big">' + v.iv + ' + ' + v.goal + ' = ' + (v.iv + v.goal) + ' mL/h</b><p>Set the machine to pull this. The patient really loses <b>' + v.goal + ' mL/h</b> (' + fix(r, 2) + ' mL/kg/h), ' + (v.goal * 24 / 1000).toFixed(1) + ' L a day. ' + (r > 1.75 ? '<b>Over 1.75 mL/kg/h was linked with more deaths in one large study.</b> Ask before going this fast.' : v.goal === 0 ? 'Even balance: in = out.' : 'If BP falls: stop pulling, call.') + '</p>'; }
      else { var q = v.tot / 4 / v.ion, hi = Math.round(q * 100) / 100 >= 2.5; s = hi ? 'critical' : v.ion < 1.1 || v.ion > 1.3 ? 'moderate' : 'normal'; h = '<b class="cm-big">' + v.tot.toFixed(1) + ' ÷ 4 = ' + fix(v.tot / 4, 2) + ' mmol/L.  ÷ ' + v.ion.toFixed(2) + ' = ' + fix(q, 2) + '</b><p>' + (hi ? '<b>2.5 or more: citrate is piling up.</b> The body can\'t clear it, often a failing liver or shock. Look for falling ionized calcium and worse acid. Call now: less citrate, or stop it, per protocol.' : v.ion < 1.1 ? 'The ratio is fine, but the <b>patient\'s ionized calcium is under the usual goal</b> (about 1.1–1.3; protocols differ). Adjust the calcium drip per protocol.' : v.ion > 1.3 ? 'The ratio is fine, but the <b>patient\'s ionized calcium is over the usual goal</b> (about 1.1–1.3; protocols differ). Adjust the calcium drip per protocol.' : 'Under 2.5: citrate is being cleared. Keep checking on schedule.') + '</p>'; }
      o.style.cssText = sevVars(s); o.innerHTML = h;
    }
    function show() {
      press($$('[data-t]', host), function (b) { return b.dataset.t === tab; });
      $('.cm-in', host).innerHTML = tab === 'net' ? sl('iv', 'All fluids going in', 'mL/h', 0, 400, 10) + sl('goal', 'Ordered net loss', 'mL/h', 0, 300, 10) + sl('wt', 'Weight', 'kg', 40, 160, 1) : sl('tot', 'Total calcium', 'mg/dL', 6, 14, 0.1) + sl('ion', 'Ionized calcium, patient', 'mmol/L', 0.7, 1.5, 0.01);
      $$('.cm-in input', host).forEach(function (e) { e.addEventListener('input', function () { v[e.dataset.k] = +e.value; out(); }); }); out();
    }
    $$('[data-t]', host).forEach(function (b) { b.addEventListener('click', function () { tab = b.dataset.t; show(); }); }); show();
  }

  reg('kid', Kid, 'kid'); reg('fena', Fena, 'fena'); reg('kdigo', Kdigo, 'kdigo'); reg('atnphase', Phase, 'atnphase'); reg('tox', Tox, 'tox'); reg('kfix', KFix, 'kfix'); reg('aeiou', Aeiou, 'aeiou'); reg('modes', Modes, 'modes'); reg('crrt', Crrt, 'crrt'); reg('crmath', CrMath, 'crmath');
  /* the long source list folds away; the note on what was checked stays open */
  function foldRefs() {
    var ul = document.querySelector('.refs ul'); if (!ul) return;
    var d = document.createElement('details'), s = document.createElement('summary'); d.className = 'ak-refs'; s.textContent = 'Show all ' + ul.children.length + ' sources';
    ul.parentNode.insertBefore(d, ul); d.appendChild(s); d.appendChild(ul);
  }
  window.AkiUI = { fe: fe, stage: stage, curve: curve, foldRefs: foldRefs };
})();
