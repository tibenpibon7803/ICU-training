/*!
 * MultiUI — drawings and controls for modules/multisystem/sirs.html and modules/multisystem/mods.html.
 * Vanilla JS, offline, no sound. Load after shock.js and assets/skills/icp.js; chips, rows and message boxes use assets/skills/icp.css.
 * Styles in mods.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   mualarm  { items:[{icon, label, at:[x, y] (body, 200x290), clue (html), fix (html)}], end (html) }       one alarm, many causes
 *   mucheck  { presets:[{label, v:{t (C), hr, rr, co2, wbc (thousand), bands (%)}, why (html)}], start, note (html) }       SIRS checker; logic in sirs()
 *   muscores { pts:[{label, who (html), v:{t, hr, rr, sbp, dbp, spo2, o2 (bool), conf (bool), wbc, sofa (points up), inf (bool), why}, truth (html)}],
 *              tools:{sirs|qsofa|news|s3: {name, ask, rows:[row]}}, note (html) }       four tools, one patient; logic in sirs(), qsofa(), news()
 *   mubed    { stages:[{label, sev, title, v:{hr, sbp, dbp, rr, spo2, t}, more?:[label, value], pt:{Patient params}, rows:[row]}], note? (html) }
 *   mubody   { paths:[{label}], organs:[{id, icon, label, late:[[day, 0-1]], early:[[day, 0-1]], see (html), help (html)}], intro:{ok, early} (html), note (html) }
 *   musofa   { organs:[{icon, label, t:[5 short texts]}], presets:[{label, d:[[6 scores] x 3 days]}], start, texts:{up, same, down} (html), note (html) }
 *   mudo2    { pts:[{label, who (html), hb, sa, co, dem:{fever, shiver, pain, wob}, par, win (html)}], note (html) }       model in do2()
 *   mubal    { items:[{label, l:{icon, name}, r:{icon, name}, who (html), opts:[{t, tilt (-1, 0, 1), l, r, why (html)}]}], done (html), note? }
 *              tilt -1 = the left organ pays, 1 = the right organ pays, 0 = balance (the answer)
 * PUBLIC: window.MultiUI = { sirs, qsofa, news, do2, at(rows, x), vessel(kind), bars(list) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('MultiUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    mubell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4M12 3v2"/>',
    mutalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    mubone: '<path d="M8 16l8-8M6 14a2.500 2.500 0 1 0-2 4 2.500 2.500 0 1 0 4 2.200 2.500 2.500 0 0 0 2-3.200M18 10a2.500 2.500 0 1 0 2-4 2.500 2.500 0 1 0-4-2.200A2.500 2.500 0 0 0 14 7"/>',
    muban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    muup: '<path d="M4 17l6-6 4 4 7-8M15 7h6v6"/>',
    muline: '<path d="M4 4v9a5 5 0 0 0 10 0V9a3 3 0 0 1 6 0v11"/><circle cx="4" cy="4" r="1.500"/>',
    muwalk: '<circle cx="13" cy="4" r="2"/><path d="M9 21l3-6-2-3 1-5 4 3 3 1M12 15l4 6M11 7l-4 3v3"/>',
    mufood: '<path d="M4 11h16a8 8 0 0 1-16 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
    muduo: '<circle cx="8" cy="8" r="3.500"/><circle cx="17" cy="9" r="3"/><path d="M2 20c0-7 12-7 12 0M15 14.500c4-1 7 1.500 7 5.500"/>',
    muvent: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M6 11h2l2-4 3 6 2-3h3M9 20h6M12 16v4"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function say(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function on(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function chips(items, cls, n, label) { return '<div class="ic-chips" style="--n:' + n + '" role="group" aria-label="' + esc(label) + '">' + items.map(function (x) { return '<button type="button" class="chip-b ' + cls + '">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
  function f1(n) { return n.toFixed(1); }
  function degF(c) { return f1(c * 9 / 5 + 32); }
  function at(t, x) {
    if (x <= t[0][0]) return t[0][1];
    for (var i = 1; i < t.length; i++) if (x <= t[i][0]) return t[i - 1][1] + (t[i][1] - t[i - 1][1]) * (x - t[i - 1][0]) / (t[i][0] - t[i - 1][0]);
    return t[t.length - 1][1];
  }
  function tile(l, v, lv, u) { return '<div class="' + (lv > 1 ? 'crit' : lv ? 'warn' : '') + '"><small>' + esc(l) + '</small><b>' + v + '</b>' + (u ? '<em>' + u + '</em>' : '') + '</div>'; }
  function vit(v, more) {
    return '<div class="mu-vt">' + tile('HR', v.hr, v.hr > 130 ? 2 : v.hr > 90 ? 1 : 0) + tile('BP', v.sbp + '/' + v.dbp, v.sbp < 90 || (v.sbp + 2 * v.dbp) / 3 < 65 ? 2 : v.sbp <= 100 ? 1 : 0) + tile('RR', v.rr, v.rr > 29 ? 2 : v.rr > 20 ? 1 : 0) +
      tile('SpO₂', v.spo2 + '%', v.spo2 < 90 ? 2 : v.spo2 < 94 ? 1 : 0) + tile('Temp', f1(v.t), v.t >= 39 || v.t < 35.5 ? 2 : v.t > 38 || v.t < 36 ? 1 : 0, '°C') + (more ? tile(more[0], more[1], more[2]) : '') + '</div>';
  }

  /* ---------- scores ---------- */
  function sirs(v) { var a = [v.t > 38 || v.t < 36, v.hr > 90, v.rr > 20 || (v.co2 != null && v.co2 < 32), v.wbc > 12 || v.wbc < 4 || (v.bands || 0) > 10]; return { on: a, n: a.filter(Boolean).length }; }
  function qsofa(v) { return (v.rr >= 22 ? 1 : 0) + (v.sbp <= 100 ? 1 : 0) + (v.conf ? 1 : 0); }
  function news(v) {
    return (v.rr <= 8 || v.rr >= 25 ? 3 : v.rr >= 21 ? 2 : v.rr <= 11 ? 1 : 0) + (v.spo2 <= 91 ? 3 : v.spo2 <= 93 ? 2 : v.spo2 <= 95 ? 1 : 0) + (v.o2 ? 2 : 0) +
      (v.sbp <= 90 || v.sbp >= 220 ? 3 : v.sbp <= 100 ? 2 : v.sbp <= 110 ? 1 : 0) + (v.hr <= 40 || v.hr >= 131 ? 3 : v.hr >= 111 ? 2 : v.hr >= 91 || v.hr <= 50 ? 1 : 0) +
      (v.conf ? 3 : 0) + (v.t <= 35 ? 3 : v.t >= 39.1 ? 2 : v.t >= 38.1 || v.t <= 36 ? 1 : 0);
  }

  /* ---------- the drawn body (200 x 290) ---------- */
  var ORG = {
    brain: '<path d="M100 14C84 12 80 24 83 32C84 42 94 44 100 41C106 44 116 42 117 32C120 24 116 12 100 14Z"/><path class="ln" d="M100 15V40M88 24q5 4 9 0M112 24q-5 4 -9 0M88 33q5 3 9 0M112 33q-5 3 -9 0"/>',
    lungs: '<path d="M95 88C82 86 70 104 67 126C66 140 75 143 85 138C93 134 95 128 95 116Z"/><path d="M105 88C118 86 130 104 133 126C134 140 125 143 115 138C107 134 105 128 105 116Z"/><path class="ln" d="M100 72V92L90 104M100 92L110 104"/>',
    heart: '<path d="M103 113C109 106 121 111 119 122C117 132 108 138 102 142C95 137 90 130 91 121C92 112 100 108 103 113Z"/>',
    liver: '<path d="M68 148C80 141 106 143 115 150C108 162 90 170 73 168C65 162 65 154 68 148Z"/>',
    kidneys: '<path d="M70 176C61 176 61 198 70 199C77 199 77 192 74 188C77 183 77 176 70 176Z"/><path d="M130 176C139 176 139 198 130 199C123 199 123 192 126 188C123 183 123 176 130 176Z"/>',
    gut: '<path class="tube" d="M84 184H116Q122 184 122 190T116 197H86Q79 197 79 204T86 211H114Q120 211 120 217T112 223H96"/>',
    blood: '<path class="ves" d="M54 104L40 190M146 104L160 190M80 230V286M120 230V286"/>'
  };
  var SKIN = 'M90 56V68C70 75 50 78 44 96L27 188Q25 204 35 206Q43 206 46 194L58 130L60 190C57 215 58 245 60 290H96L100 236L104 290H140C142 245 143 215 140 190L142 130L154 194Q157 206 165 206Q175 204 173 188L156 96C150 78 130 75 110 68V56Z';
  function body(o) {
    var s = '<ellipse class="mb-sk" cx="100" cy="33" rx="23" ry="28"/><path class="mb-sk" d="' + SKIN + '"/>';
    ['blood', 'gut', 'kidneys', 'liver', 'lungs', 'heart', 'brain'].forEach(function (k) { s += '<g class="mb-o ' + k + ' s' + (o.st ? o.st[k] : 9) + (o.sel === k ? ' sel' : '') + '" data-o="' + k + '">' + ORG[k] + '</g>'; });
    return s;
  }

  /* ---------- one alarm, many causes ---------- */
  function Alarm(host, data) {
    var D = data.mualarm, i = 0, seen = {}; host.classList.add('ic', 'mu');
    host.innerHTML = '<div class="card"><div class="a-p"></div><p class="ic-q">What set it off? Tap each one.</p>' + chips(D.items, 'a-b', 4, 'Causes') + '<div class="a-r" aria-live="polite"></div></div>';
    function paint() {
      var x = D.items[i], a = x.at, L = ['Temp', 'Heart rate', 'Breathing', 'White cells'], ic = ['thermo', 'heart', 'lungs', 'virus']; seen[i] = 1;
      var s = '<g transform="translate(0 4)">' + body({}) + '<path class="a-w" d="M' + a[0] + ' ' + a[1] + 'C' + (a[0] + 60) + ' ' + (a[1] - 40) + ' 190 60 232 60"/><circle class="a-g" cx="' + a[0] + '" cy="' + a[1] + '" r="19"/><circle class="a-c" cx="' + a[0] + '" cy="' + a[1] + '" r="14"/><g class="a-i" transform="translate(' + (a[0] - 9) + ' ' + (a[1] - 9) + ') scale(.75)">' + icon(x.icon).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>' +
        '<rect class="a-x" x="226" y="22" width="78" height="76" rx="14"/><g class="a-l" transform="translate(238 32) scale(2.250)">' + icon('mubell').replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g><path class="a-v" d="M314 40q10 20 0 40M324 32q15 28 0 56M216 40q-6 10 -7 14"/>';
      L.forEach(function (t, n) { s += '<g transform="translate(200 ' + (112 + n * 41) + ')"><rect class="a-t" width="134" height="35" rx="10"/><g class="a-n" transform="translate(9 8) scale(.8)">' + icon(ic[n]).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g><text class="w" x="35" y="23">' + t + '</text></g>'; });
      $('.a-p', host).innerHTML = '<svg class="ic-svg mu-al" viewBox="14 2 326 274" role="img" aria-label="' + esc(x.label) + ' sets off the alarm: temperature, heart rate, breathing and white cells change">' + s + '</g></svg>';
      $$('.a-b', host).forEach(function (b, n) { b.classList.toggle('seen', !!seen[n]); }); press($$('.a-b', host), i);
      $('.a-r', host).innerHTML = row(['search', 'Clue', x.clue]) + row(['check', 'Put out this fire', x.fix, 'do']) + (Object.keys(seen).length === D.items.length ? say('info', D.end) : '');
    }
    on(host, '.a-b', function (b, n) { i = n; paint(); }); paint();
  }

  /* ---------- SIRS checker ---------- */
  function Check(host, data) {
    var D = data.mucheck, pre = D.start || 0, v = Object.assign({}, D.presets[pre].v); host.classList.add('ic', 'mu');
    var F = [['t', 'thermo', 'Temp', .2, 33, 42, 0], ['hr', 'heart', 'Heart rate', 2, 40, 180, 1], ['rr', 'lungs', 'Breaths', 1, 6, 44, 2], ['co2', 'waves', 'PaCO₂', 1, 15, 70, 2], ['wbc', 'virus', 'WBC', .5, .5, 40, 3], ['bands', 'flask', 'Bands', 1, 0, 40, 3]];
    var RULE = ['over 38 or under 36 °C', 'over 90', 'over 20', 'or under 32 mmHg', 'over 12 or under 4', 'or over 10%'];
    host.innerHTML = '<div class="card">' + chips(D.presets, 'k-p', 2, 'Example patients') + '<div class="k-s" aria-live="polite"></div><div class="k-f">' + F.map(function (f, i) {
      return '<div class="mu-ln' + (i === 3 || i === 5 ? ' mu-sub' : '') + '">' + icon(f[1]) + '<span><b>' + f[2] + '</b><small>' + RULE[i] + '</small></span><button type="button" class="ic-pm k-m" data-f="' + i + '" data-d="-1" aria-label="' + f[2] + ' down">−</button><output data-v="' + i + '"></output><button type="button" class="ic-pm k-m" data-f="' + i + '" data-d="1" aria-label="' + f[2] + ' up">+</button></div>';
    }).join('') + '</div></div><p class="fine">' + D.note + '</p>';
    function hit(i) { return [v.t > 38 || v.t < 36, v.hr > 90, v.rr > 20, v.co2 < 32, v.wbc > 12 || v.wbc < 4, v.bands > 10][i]; }
    function paint() {
      var r = sirs(v), p = pre >= 0 ? D.presets[pre] : null;
      press($$('.k-p', host), pre);
      F.forEach(function (f, i) {
        var o = $('[data-v="' + i + '"]', host); o.innerHTML = f[0] === 't' ? f1(v.t) + '<small>' + degF(v.t) + ' °F</small>' : f[0] === 'wbc' ? f1(v.wbc) + '<small>thousand</small>' : v[f[0]] + (f[0] === 'bands' ? '%' : '');
        o.parentNode.classList.toggle('hit', hit(i));
      });
      $('.k-s', host).innerHTML = '<div class="mu-bulbs" role="img" aria-label="' + r.n + ' of 4 criteria">' + ['thermo', 'heart', 'lungs', 'virus'].map(function (x, i) { return '<i class="' + (r.on[i] ? 'on' : '') + '">' + icon(x) + '</i>'; }).join('') + '<b>' + r.n + '<small> of 4</small></b></div>' +
        say(r.n > 1 ? 'severe' : 'info', '<b>' + (r.n > 1 ? 'SIRS: yes.' : 'SIRS: no.') + '</b> ' + (p ? p.why : r.n > 1 ? 'Now ask why. Infection is only one answer.' : 'This does not rule out infection. Look at the patient.'), r.n > 1 ? 'mubell' : 'info');
    }
    on(host, '.k-p', function (b, i) { pre = i; v = Object.assign({}, D.presets[i].v); paint(); });
    on(host, '.k-m', function (b) { var f = F[+b.dataset.f]; v[f[0]] = Math.round(clamp(v[f[0]] + f[3] * +b.dataset.d, f[4], f[5]) * 10) / 10; pre = -1; paint(); });
    paint();
  }

  /* ---------- four tools, one patient ---------- */
  function Scores(host, data) {
    var D = data.muscores, i = 0, t = 'sirs', K = ['sirs', 'qsofa', 'news', 's3']; host.classList.add('ic', 'mu');
    host.innerHTML = '<div class="card">' + chips(D.pts, 's-p', D.pts.length, 'Patients') + '<div class="s-w"></div><div class="mu-4" role="group" aria-label="Tools">' + K.map(function (k) { return '<button type="button" class="s-t" data-k="' + k + '"></button>'; }).join('') + '</div><div class="s-r" aria-live="polite"></div></div><p class="fine">' + D.note + '</p>';
    function paint() {
      var p = D.pts[i], v = p.v, a = sirs(v).n, q = qsofa(v), n = news(v), s3 = v.inf && v.sofa >= 2;
      var R = { sirs: [a + ' / 4', a >= 2], qsofa: [q + ' / 3', q >= 2], news: [String(n), n >= 5], s3: [s3 ? 'Yes' : 'No', s3] };
      press($$('.s-p', host), i);
      $('.s-w', host).innerHTML = '<p class="mu-who">' + p.who + '</p>' + vit(v, ['WBC', f1(v.wbc), v.wbc > 12 || v.wbc < 4 ? 1 : 0]);
      $$('.s-t', host).forEach(function (b) { var k = b.dataset.k, r = R[k]; b.className = 's-t ' + (r[1] ? 'on' : ''); b.setAttribute('aria-pressed', k === t ? 'true' : 'false'); b.innerHTML = '<small>' + D.tools[k].name + '</small><b>' + r[0] + '</b><span>' + icon(r[1] ? 'mubell' : 'check') + (k === 's3' ? (r[1] ? 'sepsis' : 'not sepsis') : r[1] ? 'rings' : 'quiet') + '</span>'; });
      $('.s-r', host).innerHTML = say(v.inf ? 'severe' : 'normal', '<b>The truth:</b> ' + p.truth, 'eye') + '<h4 class="mu-h4">' + esc(D.tools[t].name) + ': ' + esc(D.tools[t].ask) + '</h4>' + D.tools[t].rows.map(row).join('');
    }
    on(host, '.s-p', function (b, n) { i = n; paint(); }); on(host, '.s-t', function (b) { t = b.dataset.k; paint(); }); paint();
  }

  /* ---------- the vessel, by what the alarm signals do ---------- */
  function vessel(k) {
    var w = k === 'dilate' ? 46 : 30, c = 62, s = '', i, T = { dilate: 'Wide pipe, low pressure', leak: 'Water leaks out, tissue swells', clot: 'Tiny clots block the way', burn: 'Everything burns faster', tired: 'Few defenders left' };
    var top = c - w, bot = c + w;
    s += '<rect class="v-t" x="0" y="0" width="320" height="124" rx="12"/><path class="v-b" d="M0 ' + top + 'H320V' + bot + 'H0Z"/>';
    if (k === 'leak') { s += '<path class="v-w" d="M0 ' + top + 'H70M96 ' + top + 'H168M194 ' + top + 'H320M0 ' + bot + 'H120M146 ' + bot + 'H226M252 ' + bot + 'H320"/>'; [[83, 18], [181, 18], [133, 108], [239, 108], [98, 12], [196, 10], [150, 114], [256, 112]].forEach(function (p) { s += '<path class="v-d" d="M' + p[0] + ' ' + (p[1] - 8) + 'q-7 10 0 13q7 -3 0 -13z"/>'; }); }
    else s += '<path class="v-w" d="M0 ' + top + 'H320M0 ' + bot + 'H320"/>';
    for (i = 0; i < 9; i++) { var x = 18 + i * 36, y = c + ((i * 37) % 5 - 2) * w / 4.5; if (k === 'clot' && x > 170) continue; s += '<ellipse class="v-r" cx="' + x + '" cy="' + y + '" rx="10" ry="7"/>'; }
    if (k === 'clot') s += '<path class="v-c" d="M176 32C196 40 206 34 226 32C234 52 232 72 224 92C204 86 192 88 178 92C188 72 186 52 176 32Z"/><path class="v-m" d="M180 40l44 44M224 40l-44 44M200 36v52M184 62h44"/>';
    if (k === 'burn') [40, 120, 200, 280].forEach(function (x) { s += '<path class="v-f" d="M' + x + ' 34c-14 16 -18 24 -18 34a18 18 0 0 0 36 0c0 -10 -10 -14 -9 -24c-5 3 -6 7 -6 11c-4 -6 -5 -12 -3 -21z"/>'; });
    if (k === 'tired') { s += '<g class="v-z"><circle cx="90" cy="62" r="17"/><path d="M82 60q4 4 8 0M94 60q4 4 8 0M85 70h10"/></g><text x="112" y="50">zz</text>'; [[190, 50], [226, 74], [262, 48], [292, 72]].forEach(function (p) { s += '<g class="v-g" transform="translate(' + p[0] + ' ' + p[1] + ')"><circle r="8"/><path d="M0 -13V13M-13 0H13M-9 -9L9 9M-9 9L9 -9"/></g>'; }); }
    return '<svg class="ic-svg mu-ve" viewBox="0 0 320 124" role="img" aria-label="' + esc(T[k]) + '">' + s + '</svg><p class="mu-cap">' + T[k] + '</p>';
  }
  function bars(l) { return '<div class="mu-bars">' + l.map(function (x) { return '<div><span>' + esc(x[0]) + '</span><i><u style="width:' + x[1] + '%"></u></i><b>' + x[1] + '%</b></div>'; }).join('') + '</div>'; }

  /* ---------- bedside patient over time ---------- */
  function Bed(host, data) {
    var D = data.mubed, i = 0; host.classList.add('ic', 'mu');
    host.innerHTML = '<div class="card">' + chips(D.stages, 'b-s', D.stages.length, 'When') + '<div class="mu-bd"><div class="b-p"></div><div class="b-v"></div></div><div class="b-r" aria-live="polite"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var pt = S.Patient($('.b-p', host), { viewBox: D.view || '118 72 300 124', label: 'Patient in bed. Skin, face and sweat change with time.' });
    function paint() { var s = D.stages[i]; press($$('.b-s', host), i); pt.set(Object.assign({ rr: s.v.rr }, s.pt)); $('.b-v', host).innerHTML = vit(s.v, s.more); $('.b-r', host).innerHTML = '<h3 class="mu-ti" style="' + sevVars(s.sev) + '">' + esc(s.title) + '</h3>' + s.rows.map(row).join(''); }
    on(host, '.b-s', function (b, n) { i = n; paint(); }); paint();
  }

  /* ---------- organs as dominoes, day 0-14 ---------- */
  function Body(host, data) {
    var D = data.mubody, d = 2, p = 0, sel = null; host.classList.add('ic', 'mu');
    host.innerHTML = '<div class="card">' + chips(D.paths, 'o-t', 2, 'What happened') + '<div class="mu-bo"><div class="o-b"></div><div class="o-n"></div></div><div class="mu-dom" role="group" aria-label="Organs">' + D.organs.map(function (o) { return '<button type="button" class="o-d">' + '<i>' + icon(o.icon) + '</i><span>' + esc(o.label) + '</span></button>'; }).join('') + '</div>' +
      '<div class="ic-rng"><button type="button" class="ic-pm" data-d="-1" aria-label="One day earlier">−</button><input type="range" class="rng-neu" min="0" max="14" step="1" aria-label="ICU day"><button type="button" class="ic-pm" data-d="1" aria-label="One day later">+</button></div><div class="ic-ends"><span>Day 0</span><span>Day 7</span><span>Day 14</span></div><div class="o-r" aria-live="polite"></div></div><p class="fine">' + D.note + '</p>';
    var inp = $('input', host);
    function key() { return p ? 'early' : 'late'; }
    function lv(o, x) { var v = at(o[key()], x); return v >= .6 ? 2 : v >= .3 ? 1 : 0; }
    function newest() { var best = null, b = -1; D.organs.forEach(function (o) { if (!lv(o, d)) return; var x = d; while (x > 0 && lv(o, x - 1) >= lv(o, d)) x--; var sc = lv(o, d) * 100 + x; if (sc > b) { b = sc; best = o; } }); return best; }
    function paint() {
      var o = sel || newest() || D.organs[0], st = {}, n = 0, w = 0; D.organs.forEach(function (x) { var q = lv(x, d); st[x.id] = q; if (q > 1) n++; else if (q) w++; });
      inp.value = d; inp.setAttribute('aria-valuetext', 'Day ' + d + ', ' + n + ' organs failing'); press($$('.o-t', host), p);
      $('.o-b', host).innerHTML = '<svg class="ic-svg" viewBox="18 0 164 290" role="img" aria-label="Day ' + d + ': ' + n + ' organs failing, ' + w + ' strained">' + body({ st: st, sel: o.id }) + '</svg>';
      $('.o-n', host).innerHTML = '<p class="mu-day">Day <b>' + d + '</b></p><p class="mu-cnt c2"><b>' + n + '</b> need' + (n === 1 ? 's' : '') + ' support</p><p class="mu-cnt c1"><b>' + w + '</b> strained</p><p class="mu-cnt c0"><b>' + (7 - n - w) + '</b> OK</p><p class="mu-in">' + (p ? D.intro.early : D.intro.late) + '</p>';
      $$('.o-d', host).forEach(function (b, i) { b.className = 'o-d s' + st[D.organs[i].id]; b.setAttribute('aria-pressed', D.organs[i] === o ? 'true' : 'false'); b.setAttribute('aria-label', D.organs[i].label + ': ' + ['OK', 'strained', 'needs support'][st[D.organs[i].id]]); });
      var q = st[o.id];
      $('.o-r', host).innerHTML = '<h3 class="mu-ti" style="' + sevVars(['normal', 'moderate', 'critical'][q]) + '">' + esc(o.label) + ': ' + ['OK today. Keep watching', 'strained', 'needs support'][q] + '</h3>' + row(['eye', 'See', o.see]) + row([o.icon, 'Support', o.help, 'do']);
    }
    function go(x) { d = clamp(x, 0, 14); sel = null; paint(); }
    inp.addEventListener('input', function () { go(+inp.value); }); on(host, '.ic-pm', function (b) { go(d + +b.dataset.d); }); on(host, '.o-t', function (b, i) { p = i; sel = null; paint(); }); on(host, '.o-d', function (b, i) { sel = D.organs[i]; paint(); });
    $('.o-b', host).addEventListener('click', function (e) { var g = e.target.closest && e.target.closest('.mb-o'); if (!g) return; D.organs.forEach(function (o) { if (o.id === g.dataset.o) sel = o; }); paint(); });
    paint();
  }

  /* ---------- SOFA, day by day ---------- */
  function Sofa(host, data) {
    var D = data.musofa, pre = D.start || 0, day = 2, v; host.classList.add('ic', 'mu');
    function load(i) { pre = i; v = D.presets[i].d.map(function (a) { return a.slice(); }); }
    load(pre);
    host.innerHTML = '<div class="card">' + chips(D.presets, 'f-p', D.presets.length, 'Examples') + '<div class="mu-days" role="group" aria-label="Day">' + [1, 2, 3].map(function (n) { return '<button type="button" class="f-d" data-n="' + (n - 1) + '"></button>'; }).join('') + '</div><div class="f-v" aria-live="polite"></div><p class="ic-q f-q"></p>' + D.organs.map(function (o, i) {
      return '<div class="mu-ln">' + icon(o.icon) + '<span><b>' + esc(o.label) + '</b><small data-t="' + i + '"></small></span><button type="button" class="ic-pm f-m" data-i="' + i + '" data-d="-1" aria-label="' + esc(o.label) + ' points down">−</button><output data-v="' + i + '"></output><button type="button" class="ic-pm f-m" data-i="' + i + '" data-d="1" aria-label="' + esc(o.label) + ' points up">+</button></div>';
    }).join('') + '</div><p class="fine">' + D.note + '</p>';
    function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
    function paint() {
      var s = v.map(sum), df = s[2] - s[0]; press($$('.f-p', host), pre); press($$('.f-d', host), day);
      $$('.f-d', host).forEach(function (b, i) { var q = s[i] > 11 ? 'critical' : s[i] > 6 ? 'severe' : 'moderate'; b.setAttribute('style', sevVars(q)); b.innerHTML = '<i><u style="height:' + Math.max(4, s[i] / 24 * 100) + '%"></u></i><b>' + s[i] + '</b><small>Day ' + (i + 1) + '</small>'; });
      $('.f-v', host).innerHTML = say(df > 0 ? 'critical' : df < 0 ? 'normal' : 'moderate', '<b>' + (df > 0 ? 'Up ' + df : df < 0 ? 'Down ' + (-df) : 'No change') + ' since day 1.</b> ' + (s[0] + s[2] === 0 ? 'No organ points on day 1 or day 3. Keep watching.' : D.texts[df > 0 ? 'up' : df < 0 ? 'down' : 'same']), df > 0 ? 'muup' : df < 0 ? 'check' : 'clock');
      $('.f-q', host).textContent = 'Points on day ' + (day + 1) + ' (0 to 4 for each organ)';
      D.organs.forEach(function (o, i) { var n = v[day][i]; $('[data-t="' + i + '"]', host).textContent = o.t[n]; var e = $('[data-v="' + i + '"]', host); e.textContent = n; e.parentNode.className = 'mu-ln p' + n; });
    }
    on(host, '.f-p', function (b, i) { load(i); paint(); }); on(host, '.f-d', function (b, i) { day = i; paint(); });
    on(host, '.f-m', function (b) { var i = +b.dataset.i; v[day][i] = clamp(v[day][i] + +b.dataset.d, 0, 4); pre = -1; paint(); }); paint();
  }

  /* ---------- oxygen: delivery against demand ---------- */
  var DEM = { fever: .25, shiver: .4, pain: .15, wob: .2 }, REST = 200;
  function do2(s) {
    var vo = REST, k; for (k in DEM) if (s.dem[k]) vo += REST * DEM[k];
    var del = s.co * s.hb * 13.4 * s.sa; return { del: del, use: vo, back: clamp(s.sa - vo / (s.co * s.hb * 13.4), .1, 1) };
  }
  function Oxy(host, data) {
    var D = data.mudo2, i = 0, s, n, msg; host.classList.add('ic', 'mu');
    var A = [['blood', 'blood', 'Red cells: 1 unit'], ['o2', 'lungs', 'More oxygen'], ['co', 'heart', 'More output'], ['shiver', 'snow', 'Stop shivering'], ['fever', 'thermo', 'Cool the fever'], ['pain', 'hand', 'Treat pain'], ['wob', 'muvent', 'Ventilator help']];
    host.innerHTML = '<div class="card">' + chips(D.pts, 'x-p', D.pts.length, 'Patients') + '<div class="x-w"></div><div class="x-s"></div><div class="x-m" aria-live="polite"></div><div class="mu-ac" role="group" aria-label="Actions"><h4>Bring more</h4><h4>Need less</h4>' + [A[0], A[3], A[1], A[4], A[2], A[5]].concat([null, A[6]]).map(function (a) { return a ? '<button type="button" class="chip-b x-a" data-a="' + a[0] + '">' + icon(a[1]) + '<span>' + a[2] + '</span></button>' : '<button type="button" class="chip-b x-z">' + icon('refresh') + '<span>Start over</span></button>'; }).join('') + '</div></div><p class="fine">' + D.note + '</p>';
    function load(k) { var p = D.pts[k]; i = k; n = 0; msg = null; s = { hb: p.hb, sa: p.sa, co: p.co, dem: Object.assign({}, p.dem), o2: 0 }; }
    function paint() {
      var r = do2(s), b = Math.round(r.back * 100), P = D.pts[i], T = Math.round(s.hb / 2), k, g = '', full = clamp((s.sa - .7) / .3, .1, 1), win = b >= 65;
      press($$('.x-p', host), i); $('.x-w', host).innerHTML = '<p class="mu-who">' + P.who + '</p>';
      for (k = 0; k < 7; k++) g += '<g transform="translate(' + (6 + k * 47) + ' 8)" class="x-t' + (k < T ? '' : ' no') + '"><rect class="t-b" x="0" y="0" width="27" height="19" rx="3"/>' + (k < T ? '<rect class="t-l" x="2" y="' + (17 - 15 * full) + '" width="23" height="' + 15 * full + '" rx="2"/>' : '') + '<path class="t-c" d="M28 6h8l5 7v6h-13z"/><circle cx="9" cy="21" r="4"/><circle cx="33" cy="21" r="4"/></g>';
      $('.x-s', host).innerHTML = '<svg class="ic-svg mu-tr" viewBox="0 0 334 36" role="img" aria-label="Trucks carry oxygen: number of trucks is hemoglobin, load is SaO2, speed is cardiac output">' + g + '</svg><div class="mu-3"><div><small>Trucks: Hb</small><b>' + s.hb + '</b></div><div><small>Load: SaO₂</small><b>' + Math.round(s.sa * 100) + '%</b></div><div><small>Speed: CO</small><b>' + s.co + '</b><em>L/min</em></div></div>' +
        '<div class="mu-od"><div><span>Brought</span><i><u class="d1" style="width:' + clamp(r.del / 10, 3, 100) + '%"></u></i><b>' + Math.round(r.del) + '</b></div><div><span>Used</span><i><u class="d2" style="width:' + clamp(r.use / 10, 3, 100) + '%"></u></i><b>' + Math.round(r.use) + '</b></div><div style="' + sevVars(win ? 'normal' : b >= 50 ? 'moderate' : 'critical') + '"><span>Comes back</span><i class="z"><u class="d3" style="width:' + b + '%"></u><s style="left:65%"></s></i><b>' + b + '%</b></div></div>';
      $('.x-m', host).innerHTML = win ? say('normal', '<b>Enough. ' + n + ' move' + (n === 1 ? '' : 's') + '</b>' + (n > P.par ? ' (possible in ' + P.par + ')' : '') + '. ' + P.win) : say(b >= 50 ? 'moderate' : 'critical', msg || '<b>' + b + '% comes back.</b> Goal here: 65% or more, in as few moves as you can.');
      $$('.x-a', host).forEach(function (q) { q.disabled = win; });
    }
    on(host, '.x-p', function (b, k) { load(k); paint(); }); on(host, '.x-z', function () { load(i); paint(); });
    on(host, '.x-a', function (b) {
      var a = b.dataset.a, before = do2(s).back, no = '';
      if (a === 'blood') s.hb >= 8 ? no = 'Hemoglobin ' + s.hb + ' is above the usual trigger of 7. A unit has its own risks.' : s.hb++;
      else if (a === 'o2') s.o2 || s.sa >= .98 ? no = 'The trucks are already full. More oxygen adds almost nothing.' : (s.sa = Math.min(.98, Math.round((s.sa + .06) * 100) / 100), s.o2 = 1);
      else if (a === 'co') s.co >= 6 ? no = 'The pump is already fast enough. Pushing harder costs oxygen too.' : s.co++;
      else if (!s.dem[a]) no = { shiver: 'No shivering here.', fever: 'No fever here.', pain: 'No pain signs right now.', wob: 'Breathing is easy here. No tube needed.' }[a];
      else s.dem[a] = 0;
      if (!no) n++;
      var gain = Math.round(do2(s).back * 100) - Math.round(before * 100);
      msg = no ? '<b>' + no + '</b> Not counted.' : '<b>+' + gain + '.</b> ' + (gain >= 9 ? 'Big win.' : gain >= 5 ? 'Helps.' : 'Small help.') + ' Now ' + Math.round(do2(s).back * 100) + '%. Goal: 65%.'; paint();
    });
    load(0); paint();
  }

  /* ---------- fix one organ, hurt another ---------- */
  function Bal(host, data) {
    var D = data.mubal, i = 0, pick = -1, ok = {}; host.classList.add('ic', 'mu');
    host.innerHTML = '<div class="card">' + chips(D.items, 'l-t', D.items.length, 'Cases') + '<div class="l-b"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function sev(t, side, chosen) { return !chosen ? '#52637a' : t === side ? '#c92a2a' : '#2b8a3e'; }
    function paint() {
      var x = D.items[i], o = x.opts[pick], t = o ? o.tilt : 0, ch = !!o, a = t * 9;
      press($$('.l-t', host), i); $$('.l-t', host).forEach(function (b, n) { b.classList.toggle('won', !!ok[n]); });
      function pan(side, q, px) { var y = 58 + side * t * 14; return '<g transform="translate(' + px + ' ' + (y - 34) + ')"><circle r="27" fill="#fff" stroke="' + sev(t, side, ch) + '" stroke-width="4"/><g class="l-i" style="stroke:' + sev(t, side, ch) + '" transform="translate(-16 -16) scale(1.330)">' + icon(q.icon).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g></g><text x="' + (px + (side < 0 ? 36 : -36)) + '" y="' + (y - 34) + '" text-anchor="' + (side < 0 ? 'start' : 'end') + '">' + esc(q.name) + '</text><text class="s" x="' + (px + (side < 0 ? 36 : -36)) + '" y="' + (y - 17) + '" text-anchor="' + (side < 0 ? 'start' : 'end') + '">' + esc(o ? (side < 0 ? o.l : o.r) : '?') + '</text>'; }
      $('.l-b', host).innerHTML = '<svg class="ic-svg mu-se" viewBox="0 -20 340 134" role="img" aria-label="Scale: ' + esc(x.l.name) + ' and ' + esc(x.r.name) + (ch ? t ? ', tipped' : ', balanced' : '') + '"><g transform="rotate(' + a + ' 170 66)"><rect class="l-p" x="24" y="62" width="292" height="8" rx="4"/></g><path class="l-f" d="M170 70L150 110H190Z"/>' + pan(-1, x.l, 44) + pan(1, x.r, 296) + '</svg><p class="mu-who">' + x.who + '</p><div class="mu-op" role="group" aria-label="Choose">' + x.opts.map(function (q, n) { return '<button type="button" class="chip-b l-o' + (n === pick ? q.tilt ? ' bad' : ' good' : '') + '" aria-pressed="' + (n === pick) + '">' + esc(q.t) + '</button>'; }).join('') + '</div><div aria-live="polite">' + (o ? say(t ? 'critical' : 'normal', (t ? '<b>It tips.</b> ' : '<b>Best balance.</b> ') + o.why) : '') + (Object.keys(ok).length === D.items.length ? say('info', D.done) : '') + '</div>';
      on(host, '.l-o', function (b, n) { pick = n; if (!x.opts[n].tilt) ok[i] = 1; paint(); $$('.l-o', host)[n].focus({ preventScroll: true }); });
    }
    on(host, '.l-t', function (b, n) { i = n; pick = -1; paint(); }); paint();
  }

  window.MultiUI = { sirs: sirs, qsofa: qsofa, news: news, do2: do2, at: at, vessel: vessel, bars: bars };
  S.register('mualarm', Alarm, 'mualarm'); S.register('mucheck', Check, 'mucheck'); S.register('muscores', Scores, 'muscores'); S.register('mubed', Bed, 'mubed');
  S.register('mubody', Body, 'mubody'); S.register('musofa', Sofa, 'musofa'); S.register('mudo2', Oxy, 'mudo2'); S.register('mubal', Bal, 'mubal');
})();
