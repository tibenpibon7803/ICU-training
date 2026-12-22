/*!
 * LiverUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/gastrointestinal/hepatic-failure.html and
 * modules/gastrointestinal/liver-disease.html. Pure vanilla JS, no dependencies, offline, no sound. All drawings are original sketches.
 * Load after shock.js (cardio.js, lesson.js) and assets/gi/bowel.js, before the page data file; css: bowel.css (shared bw- classes), then liver.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, <a>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   lvjobs    { start, off (html), items:[{id, label, icon, off (word on the picture), see, do (html)}] }   exactly 6 jobs of the liver, 3 above and 3 below the drawing
 *   lvtwo     { a:{pic:'acute'|'chronic', name, sub}, b:{...}, rows:[{label, a (html), b (html)}], foot? (html) }
 *   lvhe      { start, grades:[5: {tag, sev, say, body, do (html), air, airSev}], note? (html) }   encephalopathy slider with a drawn patient
 *   lvstool   { start, max, zones:[{min, sev, tag, text (html)}] (ascending), note? (html) }   soft stools a day on lactulose
 *   lvnac     { title, bags:[{mgkg, h, text (html)}], reacts:[{label, sev, icon, text (html)}], note? (html) }
 *   lvportal  { start, items:[{id:'varices'|'spleen'|'ascites'|'kidney'|'chest'|'lung', label, sub, why, see, do (html)}] }   pressure backs up
 *   lvalb     { sbp:{pmn, kg, cut, low (html), high (html)}, tap:{liters, cut, low (html), high (html)}, note? (html) }
 *              SBP: albumin 1.5 g/kg day 1, 1 g/kg day 3.  Large tap: 6-8 g per liter removed when more than `cut` liters.
 *   lvstage   { start, stages:[5: {label, tag, sev, inside, feel, back (html)}], note? }   healthy, fatty, inflamed, scar, cirrhosis
 *   lvlab     { tabs:[{id, label, sev, rows:[{k, v, b (0-1, 0.3 = top of normal), z?: [from, to] normal zone, low?: true, hot?: true}], say (html)}], note? }
 *   lvabc     { items:[{id:'A'.., route, vax, stay, nurse (html), vaxOk: bool}], stick:{title, steps:[html]}, note? }
 *
 * PUBLIC: window.LiverUI = { albSBP(kg) -> [day 1, day 3], albTap(liters) -> [low, high] }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('LiverUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    lvliver: '<path d="M2.5 11C3.5 6 9 5 14 5.5c4 .4 8 1.5 7.5 3.5-1 3.5-5 4-8 5-2 2.5-5 5-8.5 4C2.5 17 2 14 2.5 11z"/>',
    lvfilter: '<path d="M3 4h18l-7 9v6l-4 2v-8z"/>',
    lvegg: '<path d="M12 3c4 0 7 6 7 10.500a7 7 0 0 1-14 0C5 9 8 3 12 3z"/>',
    lvstool: '<path d="M9 9c0-3 3-3 3-6 3 1 4 4 2 6M6 14c-2-3 1-5 3-5h6c2 0 5 2 3 5M5 20c-3-1-3-6 1-6h12c4 0 4 5 1 6z"/>',
    lvbaby: '<circle cx="12" cy="7" r="4"/><path d="M5 21c0-5 3-8 7-8s7 3 7 8M10 7h.01M14 7h.01"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function P(d, fill, stroke, w, x) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + ' ' + (x || '') + '/>'; }
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="bw-t ' + (c || '') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function E(x, y, rx, ry, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function fine(t) { return t ? '<p class="bw-fine">' + t + '</p>' : ''; }
  function svg(w, h, lbl, s, c) { return '<svg class="' + (c || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function row(ic, k, t, c) { return '<div class="bw-row ' + (c || '') + '">' + icon(ic) + '<p><b class="bw-k">' + esc(k) + '</b> ' + t + '</p></div>'; }
  function zone(zs, v) { var z = zs[0]; zs.forEach(function (q) { if (v >= q.min) z = q; }); return z; }
  function slider(id, label, min, max, step, v) { return '<div class="bw-sl"><label for="' + id + '">' + esc(label) + '</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"></div>'; }
  function ring(x, y, rx, ry) { return '<ellipse class="lv-ring" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#c92a2a" stroke-width="4"/>'; }

  /* a liver, about 230 x 112 at (0,0): st 0 healthy, 1 fatty, 2 inflamed, 3 scarred, 4 cirrhosis */
  var SMOOTH = 'M4 62C8 20 60 2 130 6C186 9 236 24 230 42C222 68 176 74 140 82C112 104 62 118 28 108C8 102 0 84 4 62Z';
  var BUMPY = 'M14 66C10 54 18 44 28 42C28 30 42 22 54 26C60 14 78 12 88 20C98 10 116 12 122 20C134 14 150 18 154 26C168 22 184 28 186 36C200 36 206 48 198 54C192 64 178 62 172 66C164 76 150 74 144 76C136 88 122 88 116 88C108 100 92 100 86 98C76 108 60 106 54 102C42 108 28 102 28 94C16 92 10 78 14 66Z';
  function liver(st) {
    var fill = ['#a5463a', '#d9a75a', '#c4503a', '#a8644a', '#9a7148'][st], ed = ['#6d2a22', '#96692a', '#8c2a1c', '#6b3f2c', '#5d4328'][st], d = st === 4 ? BUMPY : SMOOTH, s = P(d, fill, ed, 3), i;
    if (st < 2) s += P('M34 44C60 22 110 18 150 24', null, '#fff', 4, 'opacity=".35"');
    var dots = [[40, 62], [66, 44], [92, 62], [118, 40], [144, 58], [172, 40], [60, 86], [98, 88], [128, 68], [200, 42], [30, 84], [78, 66], [156, 38], [110, 56]];
    if (st === 1) for (i = 0; i < dots.length; i++) s += C(dots[i][0], dots[i][1], 5 + i % 3 * 1.5, '#ffe9a8', 'stroke="#c08a2c" stroke-width="1"');
    if (st === 2) { for (i = 0; i < 6; i++) s += C(dots[i][0], dots[i][1], 4.5, '#ffe0a0', 'opacity=".8"'); for (i = 6; i < 14; i++) s += P('M' + (dots[i][0] - 5) + ' ' + dots[i][1] + 'h10M' + dots[i][0] + ' ' + (dots[i][1] - 5) + 'v10', null, '#ffd0c4', 2.6); s += '<g class="bw-bub">' + P('M60 -4c-6-6 4-8-1-14M112 -8c-6-6 4-8-1-14M164 -4c-6-6 4-8-1-14', null, '#e8590c', 4) + '</g>'; }
    if (st === 3) s += P('M18 66C50 58 60 84 96 74S150 54 216 48M52 26C60 50 46 80 58 106M104 12C96 40 118 60 106 92M160 14C152 34 172 50 164 72', null, '#f0ddc8', 4);
    if (st === 4) { [[36, 64, 13], [62, 42, 13], [62, 78, 14], [92, 38, 12], [94, 68, 15], [122, 40, 13], [126, 68, 12], [152, 46, 13], [178, 48, 11]].forEach(function (q) { s += C(q[0], q[1], q[2], '#b98a58', 'stroke="#ecd9bd" stroke-width="3"'); }); }
    return s;
  }

  /* ------------------------------------------------------------ 1) lvjobs: six jobs, tap one off */
  function Jobs(host, data) {
    var D = data.lvjobs, cur = D.start, X = [58, 175, 292];
    host.classList.add('bw', 'lv');
    function btn(o) { return '<button type="button" data-id="' + o.id + '">' + icon(o.icon) + '<span>' + esc(o.label) + '</span></button>'; }
    host.innerHTML = '<div class="card bw-two"><div><div class="lv-jb" role="group" aria-label="Jobs of the liver, upper row">' + D.items.slice(0, 3).map(btn).join('') + '</div><div class="lv-jf"></div><div class="lv-jb" role="group" aria-label="Jobs of the liver, lower row">' + D.items.slice(3).map(btn).join('') + '</div></div><div class="bw-rows" aria-live="polite"></div></div>';
    function paint() {
      var o = D.items.filter(function (q) { return q.id === cur; })[0], s = '';
      D.items.forEach(function (q, i) {
        var up = i < 3, x = X[i % 3], off = q.id === cur, d = up ? 'M' + x + ' 2V' + [66, 34, 62][i] : 'M' + x + ' 158V' + [118, 116, 66][i - 3];
        s += P(d, null, off ? '#c92a2a' : '#2f9e44', off ? 5 : 4, off ? 'stroke-dasharray="3 9"' : 'class="lv-flow"');
      });
      s += '<g transform="translate(52 22)' + (o ? '' : '') + '">' + liver(o ? 3 : 0) + '</g>';
      s += o ? '<rect x="98" y="62" width="154" height="30" rx="15" fill="#fff" stroke="#c92a2a" stroke-width="3"/>' + T(175, 82, o.off, 'r') : T(170, 82, 'all jobs running', 'w');
      $('.lv-jf', host).innerHTML = svg(350, 160, o ? 'Liver drawing: one job has stopped: ' + o.label : 'Liver drawing: all six jobs are running', s);
      pressed($$('.lv-jb button', host), function (b) { return b.dataset.id === cur; });
      $('.bw-rows', host).innerHTML = o ? row('eye', 'You see:', o.see) + row('bolt', 'You do:', o.do, 'do') : row('check', 'Healthy:', D.off, 'do');
    }
    $$('.lv-jb button', host).forEach(function (b) { b.addEventListener('click', function () { cur = cur === b.dataset.id ? '' : b.dataset.id; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 2) lvtwo: acute or chronic */
  function headBrain() {
    var s = P('M52 122V108C30 104 24 84 26 62C28 28 56 10 86 12C118 14 136 38 134 66C133 80 128 88 126 96V122', '#f3cf8e', '#b98a4a', 2.5);
    s += P('M38 62C34 36 58 20 84 22C112 22 128 42 124 64C122 78 106 82 96 78C84 88 66 84 60 78C48 80 40 74 38 62Z', '#f29a96', '#b9484a', 3) + P('M50 50c8-8 14 4 22-4s14 4 24-4 14 6 20 2M46 66c10-8 16 4 24-3s16 6 26-2 16 2 22-3', null, '#b9484a', 2.5);
    s += '<g class="bw-bub">' + P('M22 40L8 34M14 28l-7 6 5 8M138 40l14-6M146 28l7 6-5 8M80 12V-2', null, '#c92a2a', 3.5) + '</g>';
    return s + '<g transform="translate(66 118) scale(.36)">' + liver(2) + '</g>';
  }
  function bigBelly() {
    var s = P('M44 0C34 26 14 58 14 100C14 142 44 168 82 168S150 142 150 100C150 58 130 26 120 0Z', '#f3cf8e', '#b98a4a', 2.5);
    s += P('M20 116C30 108 44 122 58 114S90 120 104 113 132 120 145 114C140 146 116 162 82 162S26 146 20 116Z', '#a9d6f5', '#3b8ac4', 2);
    s += '<g transform="translate(24 38) scale(.5)">' + liver(4) + '</g>' + P('M104 2V46', null, '#8a5648', 11) + P('M104 2V46', null, '#f3b3a2', 7) + '<g>' + C(100, 38, 5, '#6b2fa0') + C(108, 31, 5, '#6b2fa0') + C(102, 22, 4.5, '#6b2fa0') + '</g>';
    s += P('M82 132c-10-8-22-10-32-6M82 132c10-8 22-10 32-6M82 132v16', null, '#5f3dc4', 2.5) + C(82, 132, 4, '#8a5a2b');
    return s;
  }
  function Two(host, data) {
    var D = data.lvtwo;
    host.classList.add('bw', 'lv');
    function fig(q) { return '<figure>' + (q.pic === 'acute' ? svg(168, 170, 'Head with a swollen brain above an inflamed liver that was healthy before', '<g transform="translate(2 6)">' + headBrain() + '</g>') : svg(168, 174, 'Large belly full of fluid, a small bumpy liver, and swollen veins in the esophagus', '<g transform="translate(2 4)">' + bigBelly() + '</g>')) + '<figcaption><b>' + esc(q.name) + '</b><small>' + esc(q.sub) + '</small></figcaption></figure>'; }
    host.innerHTML = '<div class="card lv-tw"><div class="bw-2">' + fig(D.a) + fig(D.b) + '</div><dl class="bw-dl">' + D.rows.map(function (r) { return '<div><dt>' + esc(r.label) + '</dt><dd>' + r.a + '</dd><dd>' + r.b + '</dd></div>'; }).join('') + '</dl>' + fine(D.foot) + '</div>';
  }

  /* ------------------------------------------------------------ 3) lvhe: encephalopathy lab */
  function patient(g, say) {
    var SK = '#f0cd86', ED = '#b98a4a', s = '<rect width="350" height="206" rx="12" fill="#eaf1f8"/>', night = g === 1;
    s += '<rect x="12" y="12" width="66" height="54" rx="6" fill="' + (night ? '#1b2a4a' : '#bfe3fb') + '" stroke="#fff" stroke-width="5"/>' + (night ? P('M52 24a14 14 0 1 0 6 22a12 12 0 0 1-6-22z', '#ffe066') + C(28, 26, 1.8, '#fff') + C(66, 30, 1.5, '#fff') : C(45, 39, 11, '#ffd43b')) + T(45, 82, night ? 'night: awake' : 'day', 'sm');
    s += '<rect x="96" y="58" width="158" height="96" rx="26" fill="#fff" stroke="#cfd9e4" stroke-width="2"/>';
    s += P('M92 206C94 160 134 148 176 148S258 160 260 206Z', '#cfe2f1', '#8fb0c9', 2.5) + P('M160 134v18q16 12 32 0v-18', SK, ED, 2);
    var tilt = [0, 0, -5, -10, -13][g];
    s += '<g transform="rotate(' + tilt + ' 176 150)">' + E(176, 100, 38, 44, SK, 'stroke="' + ED + '" stroke-width="2.5"') + P('M138 92C136 58 158 50 178 50C202 50 218 64 214 92C206 74 190 70 176 70S148 76 138 92Z', '#59616b');
    [162, 190].forEach(function (x) {
      if (g >= 4) s += P('M' + (x - 8) + ' 98q8 5 16 0', null, '#4b3621', 2.8);
      else { var h = [6, 5.5, 3.6, 1.8][g]; s += E(x, 97, 7.5, h, '#fff3b0', 'stroke="#4b3621" stroke-width="1.6"') + C(x, 97, Math.min(3, h), '#3b2a20'); }
    });
    s += P('M176 102q-4 8 0 10', null, ED, 2) + (g === 4 ? '' : P(['M162 124q14 9 28 0', 'M164 126h24', 'M164 127q12-5 24 0', 'M166 126q10-4 20 0'][g], null, '#8a3b32', 3));
    if (g === 4) s += E(176, 125, 8, 6, '#5a2a2a') + P('M176 125C186 134 214 140 252 128L300 108', null, '#7cc4e8', 8) + P('M160 120h32', null, '#fff', 5);
    s += '</g>';
    // hands held up like "stop"
    if (g < 3) {
      [96, 256].forEach(function (x, i) {
        s += P('M' + (i ? 246 : 106) + ' 190C' + (i ? '270 184 268 166 ' : '80 184 84 166 ') + x + ' 152', null, SK, 15) + '<g class="lv-hand' + (g ? ' f' + g : '') + (i ? ' r' : '') + '" style="transform-origin:' + x + 'px 154px"><path d="M' + (x - 11) + ' 154v-20q0-4 3-4t3 4v-12q0-4 3-4t3 4v-3q0-4 3-4t3 4v5q0-3 3-3t3 3v24q-2 9-10 9t-11-3z" fill="' + SK + '" stroke="' + ED + '" stroke-width="2"/></g>';
      });
    } else s += P('M104 205C110 184 126 182 150 194M248 205C242 184 226 182 202 194', null, ED, 17) + P('M104 205C110 184 126 182 150 194M248 205C242 184 226 182 202 194', null, SK, 13);
    if (g === 1 || g === 2) s += T(305, 172, 'hands flap', 'ha r') + P('M278 146l10-7M282 156l12-2', null, '#c92a2a', 3);
    s += '<rect x="222" y="12" width="120" height="42" rx="12" fill="#fff" stroke="#9fb0c2" stroke-width="2"/>' + P('M236 53l-14 18 28-18', '#fff', '#9fb0c2', 2) + P('M238 52h12', null, '#fff', 4) + T(282, 38, say, '');
    return svg(350, 206, 'Drawn patient, grade ' + g + (night ? ', awake at night' : '') + (g === 4 ? ', eyes closed, breathing tube in place' : ''), s);
  }
  function He(host, data) {
    var D = data.lvhe, g = D.start, id = uid('he');
    host.classList.add('bw', 'lv');
    host.innerHTML = '<div class="card bw-two bw-sv lv-hc"><div>' + slider(id, 'Encephalopathy grade', 0, 4, 1, g) + '<div class="lv-tk" aria-hidden="true"><i>0</i><i>1</i><i>2</i><i>3</i><i>4</i></div><div class="bw-fig"></div></div><div class="lv-hr" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var q = D.grades[g];
      $('.lv-hc', host).setAttribute('style', sevVars(q.sev)); $('output', host).innerHTML = '<small>grade</small> ' + g; $('#' + id, host).setAttribute('aria-valuetext', 'grade ' + g + ', ' + q.tag);
      $('.bw-fig', host).innerHTML = patient(g, q.say);
      $('.lv-hr', host).innerHTML = '<p class="lv-air" style="' + sevVars(q.airSev) + '">' + icon('lungs') + '<span><b>Airway:</b> ' + esc(q.air) + '</span></p><div class="bw-rows">' + row('eye', q.tag + ':', q.body) + row('bolt', 'You do:', q.do, 'do') + '</div>';
    }
    $('#' + id, host).addEventListener('input', function () { g = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) lvstool */
  function Stool(host, data) {
    var D = data.lvstool, v = D.start, id = uid('st');
    host.classList.add('bw', 'lv');
    host.innerHTML = '<div class="card bw-sv lv-st">' + slider(id, 'Lactulose: soft stools a day', 0, D.max, 1, v) + '<div class="lv-sb" aria-hidden="true"></div><p class="bw-say" aria-live="polite"></p></div>' + fine(D.note);
    function paint() {
      var z = zone(D.zones, v), h = '';
      for (var i = 1; i <= D.max; i++) h += '<i class="' + (i <= v ? 'on' : '') + (i === 2 || i === 3 ? ' goal' : '') + '">' + icon('lvstool') + '</i>';
      $('.lv-st', host).setAttribute('style', sevVars(z.sev) + ';--n:' + D.max); $('.lv-sb', host).innerHTML = h;
      $('output', host).textContent = v; $('#' + id, host).setAttribute('aria-valuetext', v + ' stools, ' + z.tag);
      $('.bw-say', host).innerHTML = '<b class="bw-sevt">' + esc(z.tag) + '</b> ' + z.text;
    }
    $('#' + id, host).addEventListener('input', function () { v = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 5) lvnac: three bags, three reactions */
  function Nac(host, data) {
    var D = data.lvnac, r = 0;
    host.classList.add('bw', 'lv');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="bw-two"><div><div class="lv-bags">' + D.bags.map(function (b, i) {
      return '<figure>' + svg(90, 104, 'Bag ' + (i + 1), P('M45 2v10', null, '#8d9aa9', 4) + '<rect x="16" y="12" width="58" height="66" rx="10" fill="#eef7ff" stroke="#6f97bf" stroke-width="2.5"/><rect x="19" y="' + [26, 40, 32][i] + '" width="52" height="' + [49, 35, 43][i] + '" rx="7" fill="#ffe3a3"/>' + T(45, 56, String(b.mgkg), 'lg') + T(45, 71, 'mg/kg', 'sm') + P('M45 78v14', null, '#6f97bf', 3) + C(45, 97, 3.5, '#f0b429')) + '<figcaption><b>' + b.h + ' h</b><small>' + b.text + '</small></figcaption></figure>';
    }).join('') + '</div><div class="lv-tl" aria-hidden="true">' + D.bags.map(function (b, i) { return '<i style="flex:' + b.h + '">' + (i === 2 ? '21 h in total' : '') + '</i>'; }).join('') + '</div></div><div><p class="lv-q"><b>During the drip the patient gets…</b></p><div class="bw-tabs" style="--n:3" role="group" aria-label="Reaction">' + D.reacts.map(function (q, i) { return '<button type="button" data-i="' + i + '">' + esc(q.label) + '</button>'; }).join('') + '</div><p class="bw-say" aria-live="polite"></p></div></div></div>' + fine(D.note);
    function paint() {
      var q = D.reacts[r], o = $('.bw-say', host); pressed($$('.bw-tabs button', host), function (b) { return +b.dataset.i === r; });
      o.setAttribute('style', sevVars(q.sev)); o.innerHTML = q.text;
    }
    $$('.bw-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { r = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 6) lvportal: the pressure backs up */
  function torso(k) {
    var s = '', V = '#6b2fa0';
    s += P('M70 6C54 40 48 90 52 140C54 190 58 220 84 252H266C292 220 296 190 298 140C302 90 296 40 280 6', '#fbe6d8', '#d3a58a', 2.5);
    // lungs
    s += P('M150 14C120 8 84 40 80 96Q112 74 150 84Z', '#f6c8c8', '#c98b8b', 2) + P('M200 14C230 8 266 40 270 96Q238 74 200 84Z', '#f6c8c8', '#c98b8b', 2);
    if (k === 'chest') s += P('M83 74Q112 62 150 70V84Q112 74 80 96Q81 84 83 74Z', '#4dabf7', '#1864ab', 2);
    if (k === 'lung') [[222, 66], [240, 72], [256, 82], [104, 78], [124, 72], [141, 70]].forEach(function (q) { s += C(q[0], q[1], 5.5, '#3b5bdb'); });
    s += P('M74 100Q118 74 175 92Q232 74 276 100', null, '#9c4a2f', 5);
    // fluid
    var as = k === 'ascites'; s += P('M54 ' + (as ? 176 : 204) + 'q14-8 28 0t28 0 28 0 28 0 28 0 28 0 28 0 ' + (as ? '46 0' : '44 0') + 'C292 226 284 238 266 252H84C62 226 56 206 54 ' + (as ? 176 : 204) + 'Z', as ? '#74c0fc' : '#cbe5f8', as ? '#1864ab' : '#8fbfe0', 2);
    // kidneys
    var kd = k === 'kidney' ? '#8a93a0' : '#b5574a';
    s += P('M112 178c-14-2-18 16-12 28s18 8 16-2c-2-8 6-8 6-14s-4-11-10-12z', kd, '#5a2a24', 2) + P('M238 178c14-2 18 16 12 28s-18 8-16-2c2-8-6-8-6-14s4-11 10-12z', kd, '#5a2a24', 2);
    // esophagus + stomach
    s += P('M178 8V96C178 108 196 108 204 116', null, '#8a5648', 15) + P('M178 8V96C178 108 196 108 204 116', null, '#f3b3a2', 11) + P('M200 106C226 98 240 116 232 138C224 158 196 162 186 152C200 146 206 136 200 124Z', '#f3b3a2', '#8a5648', 2);
    // spleen
    s += P(k === 'spleen' ? 'M246 108C272 100 292 124 282 152C272 172 250 170 248 152C247 138 252 124 246 108Z' : 'M258 116C274 112 284 128 278 144C270 156 258 152 258 142C258 134 262 126 258 116Z', '#7d2f56', '#4b1a33', 2.5);
    // portal vein tree, pressure
    s += P('M172 206C172 180 172 166 166 150L150 136M168 158C200 172 232 170 262 142M170 166C184 170 194 152 206 144', null, V, 9) + '<g class="lv-back">' + P('M171 192v-14M176 184l-5-7-5 7', null, '#fff', 0) + '</g>';
    if (k === 'varices') s += P('M206 144C200 120 186 112 180 96', null, V, 6) + [[174, 92], [183, 82], [173, 72], [183, 62], [175, 52]].map(function (q) { return C(q[0], q[1], 6, V, 'stroke="#fff" stroke-width="1.5"'); }).join('');
    else s += P('M206 144C200 120 186 112 180 96', null, V, 2.5);
    s += '<g transform="translate(72 90) scale(.52)">' + liver(4) + '</g>' + P('M140 128l22 16M162 126l-22 20', null, '#c92a2a', 5);
    s += T(116, 158, 'stiff liver', 'ha') + T(175, 243, 'blood from the gut', 'ha');
    s += { varices: ring(178, 72, 22, 36), spleen: ring(264, 137, 30, 42), ascites: ring(175, 222, 104, 34), kidney: ring(110, 194, 22, 26) + ring(240, 194, 22, 26), chest: ring(114, 78, 44, 25), lung: ring(114, 72, 44, 26) + ring(238, 72, 40, 26) }[k];
    return svg(350, 256, 'Body drawing. The liver is stiff, blood from the gut backs up. Highlighted: ' + k, s);
  }
  function Portal(host, data) {
    var D = data.lvportal, cur = D.start;
    host.classList.add('bw', 'lv');
    host.innerHTML = '<div class="card bw-two"><div><div class="lv-pf"></div><div class="lv-pb" role="group" aria-label="Where does the pressure go?">' + D.items.map(function (o) { return '<button type="button" data-id="' + o.id + '"><b>' + esc(o.label) + '</b><small>' + esc(o.sub) + '</small></button>'; }).join('') + '</div></div><div class="bw-rows" aria-live="polite"></div></div>';
    function paint() {
      var o = D.items.filter(function (q) { return q.id === cur; })[0];
      $('.lv-pf', host).innerHTML = torso(cur); pressed($$('.lv-pb button', host), function (b) { return b.dataset.id === cur; });
      $('.bw-rows', host).innerHTML = row('info', 'Why:', o.why) + row('eye', 'You see:', o.see) + row('bolt', 'You do:', o.do, 'do');
    }
    $$('.lv-pb button', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 7) lvalb: belly tap and albumin */
  function albSBP(kg) { return [Math.round(kg * 1.5), Math.round(kg)]; }
  function albTap(l) { return [l * 6, l * 8]; }
  function Alb(host, data) {
    var D = data.lvalb, m = 's', pmn = D.sbp.pmn, kg = D.sbp.kg, L = D.tap.liters, a = uid('al'), b = uid('al'), c = uid('al');
    host.classList.add('bw', 'lv');
    host.innerHTML = '<div class="card bw-sv lv-al"><div class="bw-tabs" style="--n:2" role="group" aria-label="Why the tap?"><button type="button" data-m="s">Is it infected?</button><button type="button" data-m="t">Draining liters</button></div><div class="lv-ms">' + slider(a, 'PMN (neutrophils) in the fluid', 0, 1000, 10, pmn) + slider(b, 'Weight', 40, 130, 1, kg) + '</div><div class="lv-mt">' + slider(c, 'Fluid taken out', 1, 12, 1, L) + '</div><p class="bw-say" aria-live="polite"></p></div>' + fine(D.note);
    function out(id, h, t) { $('output[for="' + id + '"]', host).innerHTML = h; $('#' + id, host).setAttribute('aria-valuetext', t); }
    function g(q) { return '<b class="lv-g">' + q + ' g</b>'; }
    function paint() {
      var hi = m === 's' ? pmn >= D.sbp.cut : L > D.tap.cut, x = m === 's' ? albSBP(kg) : albTap(L);
      pressed($$('.bw-tabs button', host), function (q) { return q.dataset.m === m; }); $('.lv-ms', host).hidden = m !== 's'; $('.lv-mt', host).hidden = m === 's';
      out(a, pmn + ' <small>/mm³</small>', pmn + ' per cubic millimeter'); out(b, kg + ' <small>kg</small>', kg + ' kilograms'); out(c, L + ' <small>L</small>', L + ' liters');
      $('.lv-al', host).setAttribute('style', sevVars(hi ? (m === 's' ? 'critical' : 'moderate') : 'normal'));
      $('.bw-say', host).innerHTML = m === 's' ? (hi ? D.sbp.high + '<span class="lv-al2"><span><small>Albumin day 1</small>' + g(x[0]) + '<small>1.5 g × ' + kg + ' kg</small></span><span><small>Albumin day 3</small>' + g(x[1]) + '<small>1 g × ' + kg + ' kg</small></span></span>' + (x[0] > 100 ? '<b class="lv-cap">Over 100 g: ask about your hospital’s cap.</b>' : '') : D.sbp.low)
        : (hi ? D.tap.high + '<span class="lv-al2"><span><small>Albumin, low end</small>' + g(x[0]) + '<small>6 g × ' + L + ' L</small></span><span><small>Albumin, high end</small>' + g(x[1]) + '<small>8 g × ' + L + ' L</small></span></span>' : D.tap.low);
    }
    $$('.bw-tabs button', host).forEach(function (q) { q.addEventListener('click', function () { m = q.dataset.m; paint(); }); });
    $('#' + a, host).addEventListener('input', function () { pmn = +this.value; paint(); }); $('#' + b, host).addEventListener('input', function () { kg = +this.value; paint(); }); $('#' + c, host).addEventListener('input', function () { L = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 8) lvstage: from healthy to cirrhosis */
  function Stage(host, data) {
    var D = data.lvstage, v = D.start, id = uid('sg');
    host.classList.add('bw', 'lv');
    host.innerHTML = '<div class="card bw-two bw-sv lv-sc"><div><div class="bw-sl"><label for="' + id + '">Slide the damage</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="0" max="4" step="1" value="' + v + '"></div><div class="lv-tk lv-tl5" aria-hidden="true">' + D.stages.map(function (q) { return '<i>' + esc(q.label) + '</i>'; }).join('') + '</div><div class="bw-fig"></div></div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var q = D.stages[v];
      $('.lv-sc', host).setAttribute('style', sevVars(q.sev)); $('output', host).textContent = q.tag; $('#' + id, host).setAttribute('aria-valuetext', q.tag);
      $$('.lv-tk i', host).forEach(function (n, i) { n.classList.toggle('on', i === v); });
      $('.bw-fig', host).innerHTML = svg(280, 150, 'Liver: ' + q.tag, '<g transform="translate(' + (v === 4 ? 36 : 24) + ' 30)">' + liver(v) + '</g>');
      $('.bw-rows', host).innerHTML = row('lvliver', 'Inside:', q.inside) + row('eye', 'Patient:', q.feel) + row('refresh', 'Way back?', q.back, 'do');
    }
    $('#' + id, host).addEventListener('input', function () { v = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 9) lvlab: five lab patterns */
  function Lab(host, data) {
    var D = data.lvlab, cur = 0;
    host.classList.add('bw', 'lv');
    host.innerHTML = '<div class="card"><div class="bw-tabs lv-t5" role="group" aria-label="Pattern">' + D.tabs.map(function (t, i) { return '<button type="button" data-i="' + i + '">' + esc(t.label) + '</button>'; }).join('') + '</div><div class="lv-lb"></div><p class="bw-say" aria-live="polite"></p></div>' + fine(D.note);
    function paint() {
      var t = D.tabs[cur]; pressed($$('.bw-tabs button', host), function (b) { return +b.dataset.i === cur; });
      $('.lv-lb', host).innerHTML = t.rows.map(function (r) { return '<div class="lv-lr' + (r.hot ? ' hot' : '') + (r.low ? ' low' : '') + '"><b>' + esc(r.k) + '</b><span class="lv-lt" aria-hidden="true"><u style="left:' + (r.z ? r.z[0] * 100 : 0) + '%;width:' + (r.z ? (r.z[1] - r.z[0]) * 100 : 30) + '%"></u><i style="width:' + r.b * 100 + '%"></i></span><em>' + esc(r.v) + '</em></div>'; }).join('');
      var o = $('.bw-say', host); o.setAttribute('style', sevVars(t.sev)); o.innerHTML = t.say;
    }
    $$('.bw-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 10) lvabc: hepatitis A to E, and the needle stick */
  function Abc(host, data) {
    var D = data.lvabc, cur = 0;
    host.classList.add('bw', 'lv');
    host.innerHTML = '<div class="card bw-two"><div><div class="lv-ab" role="group" aria-label="Hepatitis type">' + D.items.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + esc(o.id) + '</button>'; }).join('') + '</div><div class="bw-rows" aria-live="polite"></div></div><div class="lv-ns"><p><b>' + icon('syringe') + esc(D.stick.title) + '</b></p><ol>' + D.stick.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol></div></div>' + fine(D.note);
    function paint() {
      var o = D.items[cur]; pressed($$('.lv-ab button', host), function (b) { return +b.dataset.i === cur; });
      $('.bw-rows', host).innerHTML = row(o.gut ? 'glass' : 'blood', 'Spread:', o.route) + row(o.vaxOk ? 'check' : 'x', 'Vaccine:', o.vax, o.vaxOk ? 'do' : 'nv') + row('clock', 'Stays?', o.stay) + row('user', 'You:', o.nurse);
    }
    $$('.lv-ab button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  S.register('lvjobs', Jobs, 'lvjobs'); S.register('lvtwo', Two, 'lvtwo'); S.register('lvhe', He, 'lvhe'); S.register('lvstool', Stool, 'lvstool'); S.register('lvnac', Nac, 'lvnac');
  S.register('lvportal', Portal, 'lvportal'); S.register('lvalb', Alb, 'lvalb'); S.register('lvstage', Stage, 'lvstage'); S.register('lvlab', Lab, 'lvlab'); S.register('lvabc', Abc, 'lvabc');
  window.LiverUI = { albSBP: albSBP, albTap: albTap };
})();
