/*!
 * AbdUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/skills/abdominal-assessment.html and
 * modules/gastrointestinal/acute-abdominal-trauma.html. Pure vanilla JS, no dependencies, offline, no sound.
 * All drawings are original, simple and non-graphic.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css + abdomen.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js, lesson/lesson.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   aborder  { ask, items:[{id, label, icon, why (html), no (html: said when tapped too early)}] (in the right order), done (html) }
 *   abmap    { tabs:[label x2], sets:[[region...] (4), [region...] (9)], start:[id, id] }
 *              region = {id, label, organs:[organ id], under (text), think (html), ref:[spot id], refText (html), note? (html)}
 *              organ ids: liver gb stomach spleen pancreas kidR kidL colon bowel append bladder aorta pelvis diaph
 *              spot ids: rsho lsho rscap lscap back flankR flankL navel groinR groinL chest low
 *   ablook   { items:[{pic, label, sev, text (html), do (html)}], foot? (html) }   pics: see PICS below. 'name@key' gives a second instance.
 *   ablisten { items:[{id:'normal'|'hyper'|'high'|'none', label, text (html), do (html)}], proof:{title, caught (of 10), line (html), a:{label, v}, b:{label, v}, note (html)}, bruit (html) }
 *   abfeel   { items:[{id:'soft'|'tender'|'guard'|'rigid'|'rebound'|'bladder', label, sev, text (html), do (html)}] }
 *   abcolor  { tabs:[{id:'ng'|'stool'|'drain'|'stoma', label, items:[{color, name, tag:'ok'|'soon'|'now', text (html)}], foot? (html)}] }
 *   abgame   { labels:{now, soon, watch}, legend (html), cases:[{who, clue (html), vit, a:'now'|'soon'|'watch', name, why (html), say (html), no:{now?, soon?, watch?} (html)}], end (html) }
 *   abtrauma { modes:[{id, label}], start, items:[{id, label, organs:[ids], x, y, how:{blunt, pen} (html), see (html), do (html), hit:{blunt:0-2, pen:0-2}}] }
 *   abfast   { wins:[{id, label, x, y, dry (html), wet (html), out?:{u, s} (own next step when wet: unstable, stable)}], out:{'uy','un','sy','sn'} ({c:'ok'|'wa'|'no', t, text (html)}), limits (html) }
 *   abwatch  { who (html), stops:[{t, hgb, hr, bp, sev, title, text (html)}], foot (html) }
 *   abdia    { mid, corners:[{label, text (html), do (html)}] (4: top, right, bottom, left), steps:[{t, text}], foot (html) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('AbdUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, icon = S.icon, sevVars = U.sevVars;
  U.addIcons({
    abpercuss: '<path d="M4 20h16M5 16h8M9 16V9l3-5 3 2-2 5"/><path d="M17 11l3-1M17 14h3"/>',
    abbelly: '<path d="M6 2c1 6-2 9-2 14 0 3 1 5 2 6M18 2c-1 6 2 9 2 14 0 3-1 5-2 6"/><circle cx="12" cy="14" r="1.2"/>',
    abvent: '<rect x="3" y="4" width="13" height="10" rx="2"/><path d="M5 10h2l2-4 2 5 1-1h2M9 14v5M5 20h9M16 8c4 0 5 2 5 5v3"/>',
    abaorta: '<path d="M12 2v5M12 17v-1M12 17l-4 5M12 17l4 5"/><ellipse cx="12" cy="12" rx="4.5" ry="5"/>',
    abspleen: '<path d="M9 3c7 0 9 6 8 11-1 4-5 7-8 6-3-2 0-5 0-8s-4-6 0-9z"/>'
  });

  /* ------------------------------------------------------------ helpers */
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function P(d, f, st, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x ? ' ' + x : '') + '/>'; }
  function E(cx, cy, rx, ry, f, x) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (x ? ' ' + x : '') + '/>'; }
  function T(x, y, t, c, a) { return '<text class="' + (c || 'ab-t') + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
  function svg(w, h, s, lbl, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  // tappable shapes inside a drawing: mouse, touch and keyboard
  function taps(host, sel, fn) {
    $$(sel, host).forEach(function (g) {
      g.addEventListener('click', function () { fn(g.getAttribute('data-id')); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(g.getAttribute('data-id')); } });
    });
  }
  function line(ic, k, html, cls) { return '<p class="ab-l ' + (cls || '') + '">' + icon(ic) + '<span>' + (k ? '<b class="ab-k">' + esc(k) + '</b> ' : '') + html + '</span></p>'; }

  /* ------------------------------------------------------------ torso (front view: the patient's right is on YOUR left) */
  var BODY = 'M122 2V26C120 40 96 44 74 50C48 57 36 72 32 98L24 168H50L58 112C62 118 66 140 68 170C70 205 66 232 62 262C58 292 56 320 54 348H236C234 320 232 292 228 262C224 232 220 205 222 170C224 140 228 118 232 112L240 168H266L258 98C254 72 242 57 216 50C194 44 170 40 168 26V2Z';
  var ORG = {
    pelvis: P('M68 266C64 300 86 324 118 334L145 338L172 334C204 324 226 300 222 266C206 274 190 292 184 314M68 266C84 274 100 292 106 314', null, '#b9a88a', 9) + P('M68 266C64 300 86 324 118 334L145 338L172 334C204 324 226 300 222 266C206 274 190 292 184 314M68 266C84 274 100 292 106 314', null, '#f6eed9', 6),
    kidR: E(98, 210, 12, 20, '#a8483c', 'stroke="#6f2a22" stroke-width="2"'),
    kidL: E(192, 208, 12, 20, '#a8483c', 'stroke="#6f2a22" stroke-width="2"'),
    aorta: P('M137 118V264L120 306M137 264L152 304', null, '#4b74c4', 6) + P('M148 112V262L130 304M148 262L166 304', null, '#d6303a', 7),
    diaph: P('M69 152C73 122 100 111 122 115C138 118 152 118 168 115C190 109 217 122 221 150', null, '#8f4030', 6),
    liver: P('M74 150C78 126 104 118 128 123C150 126 172 129 182 139C172 151 150 157 138 167C122 181 100 193 82 191C74 181 72 165 74 150Z', '#a4553d', '#6f3120', 2),
    gb: E(113, 189, 7, 11, '#5f9e4a', 'stroke="#356b27" stroke-width="2" transform="rotate(12 113 189)"'),
    pancreas: P('M122 199C130 190 148 194 164 190C182 186 196 178 206 172C208 181 194 194 178 199C160 205 136 211 126 209C119 207 118 203 122 199Z', '#f0c05a', '#b38220', 2),
    stomach: P('M170 134C188 124 207 136 205 155C203 177 182 188 160 190C149 191 146 184 152 180C168 176 172 160 166 146Z', '#ef9d92', '#b8564c', 2),
    spleen: P('M207 128C222 130 228 150 221 166C215 177 204 172 206 158C207 148 198 132 207 128Z', '#7f3f86', '#4f1f56', 2),
    bowel: P('M114 238H174C186 238 186 252 174 252H116C104 252 104 266 116 266H174C186 266 186 280 172 280H122', null, '#b8685a', 13) + P('M114 238H174C186 238 186 252 174 252H116C104 252 104 266 116 266H174C186 266 186 280 172 280H122', null, '#f5bdae', 9.5),
    colon: P('M90 290V222C90 208 100 208 112 213C136 223 158 223 182 212C194 207 203 208 203 222V276C203 296 180 292 168 300C160 306 148 304 145 316', null, '#8d5a48', 15) + P('M90 290V222C90 208 100 208 112 213C136 223 158 223 182 212C194 207 203 208 203 222V276C203 296 180 292 168 300C160 306 148 304 145 316', null, '#d9a58f', 11),
    append: P('M94 297C102 303 100 312 95 316', null, '#8d3f38', 7) + P('M94 297C102 303 100 312 95 316', null, '#e5796c', 4),
    bladder: E(145, 324, 20, 12, '#f7dd6b', 'stroke="#b3921c" stroke-width="2"')
  };
  var ORDER = ['pelvis', 'kidR', 'kidL', 'aorta', 'diaph', 'liver', 'gb', 'pancreas', 'stomach', 'spleen', 'bowel', 'colon', 'append', 'bladder'];
  function organs(hi) {
    var on = hi && hi.length;
    // highlighted organs are drawn last, so nothing covers them
    return ORDER.filter(function (k) { return !on || hi.indexOf(k) < 0; }).map(function (k) { return '<g' + (on ? ' opacity=".26"' : '') + '>' + ORG[k] + '</g>'; }).join('') +
      (on ? ORDER.filter(function (k) { return hi.indexOf(k) >= 0; }).map(function (k) { return '<g class="ab-hi">' + ORG[k] + '</g>'; }).join('') : '');
  }
  function torso(hi) {
    return P(BODY, '#f7dcc6', '#c99a7b', 2.5) + P('M100 60C116 66 132 68 142 66M190 60C174 66 158 68 148 66', null, '#d9b092', 2) + organs(hi) ;
  }
  // front and back pain spots
  var SPOT = {
    rsho: [66, 62], lsho: [224, 62], navel: [145, 232], groinR: [104, 330], groinL: [186, 330], chest: [145, 88], low: [145, 306],
    rscap: [190, 98, 1], lscap: [100, 98, 1], back: [145, 170, 1], flankR: [206, 206, 1], flankL: [84, 206, 1], lowback: [145, 232, 1]
  };
  var BK = 0.35, BX = 292, BY = 34;
  function spotDots(ids, back) {
    return (ids || []).map(function (id) {
      var s = SPOT[id]; if (!s || !!s[2] !== !!back) return '';
      var x = back ? BX + s[0] * BK : s[0], y = back ? BY + s[1] * BK : s[1], r = back ? 8 : 13;
      return '<g class="ab-spot"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle class="in" cx="' + x + '" cy="' + y + '" r="' + r * 0.42 + '"/></g>';
    }).join('');
  }
  function backView() {
    return '<g transform="translate(' + BX + ' ' + BY + ') scale(' + BK + ')">' + P(BODY, '#f7dcc6', '#c99a7b', 6) + P('M145 30V330', null, '#d9b092', 7, 'stroke-dasharray="3 14"') + P('M84 78L118 84L104 132ZM206 78L172 84L186 132Z', '#eecbb0', '#c99a7b', 5) + '</g>' + T(BX + 51, 26, 'Back');
  }

  /* ------------------------------------------------------------ aborder: put the four steps in order */
  function Order(host, data) {
    var D = data.aborder, n, bad;
    host.classList.add('ab', 'ab-ord');
    function start() {
      n = 0; bad = 0;
      host.innerHTML = '<div class="card"><h3>' + icon('list') + esc(D.ask) + '</h3><div class="ab-or">' + shuffle(D.items).map(function (it) {
        return '<button type="button" class="ab-b ab-oc" data-id="' + it.id + '">' + icon(it.icon) + '<span>' + esc(it.label) + '</span><i></i></button>';
      }).join('') + '</div><div class="ab-out" aria-live="polite"><p>Tap what you do <b>first</b>.</p></div></div>';
      $$('.ab-oc', host).forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
    }
    function pick(b) {
      var it = D.items.filter(function (x) { return x.id === b.dataset.id; })[0], want = D.items[n], out = $('.ab-out', host);
      if (b.classList.contains('yes')) return;
      if (it !== want) { bad++; b.classList.add('no'); setTimeout(function () { b.classList.remove('no'); }, 700); out.className = 'ab-out no'; out.innerHTML = line('x', 'Not yet.', it.no); return; }
      n++; b.classList.add('yes'); $('i', b).textContent = n; b.style.order = n - 5;
      out.className = 'ab-out ok';
      out.innerHTML = line('check', n + '. ' + it.label + '.', it.why) + (n === D.items.length ? '<p class="ab-end">' + D.done + '</p><button type="button" class="btn btn-ghost ab-ag">' + icon('refresh') + 'Play again</button>' : '');
      var a = $('.ab-ag', host); if (a) a.addEventListener('click', start);
    }
    start();
  }

  /* ------------------------------------------------------------ abmap: tap the abdomen */
  var BOX = [
    { ruq: [62, 118, 83, 114], luq: [145, 118, 83, 114], rlq: [62, 232, 83, 100], llq: [145, 232, 83, 100] },
    { r1: [64, 118, 53, 80], r2: [117, 118, 56, 80], r3: [173, 118, 53, 80], r4: [64, 198, 53, 66], r5: [117, 198, 56, 66], r6: [173, 198, 53, 66], r7: [64, 264, 53, 70], r8: [117, 264, 56, 70], r9: [173, 264, 53, 70] }
  ];
  function Map(host, data) {
    var D = data.abmap, tab = 0, cur = D.start.slice();
    host.classList.add('ab', 'ab-map');
    host.innerHTML = '<div class="card"><div class="ab-tabs t2 ab-main" role="group" aria-label="Map">' + D.tabs.map(function (t, i) { return '<button type="button" class="ab-b" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
      '<div class="ab-two"><figure class="ab-fig"></figure><div class="ab-side"></div></div></div>';
    $$('.ab-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { tab = +b.dataset.i; paint(); }); });
    function paint(focus) {
      var set = D.sets[tab], r = set.filter(function (x) { return x.id === cur[tab]; })[0], B = BOX[tab];
      pressed($$('.ab-tabs button', host), function (b) { return +b.dataset.i === tab; });
      var s = torso(r.organs) + backView() + T(29, 190, 'Patient’s', 'ab-t sm') + T(29, 205, 'RIGHT', 'ab-t') + T(263, 190, 'Patient’s', 'ab-t sm') + T(263, 205, 'LEFT', 'ab-t');
      set.forEach(function (x) {
        var b = B[x.id], on = x === r;
        s += '<g class="ab-reg' + (on ? ' on' : '') + '" data-id="' + x.id + '" role="button" tabindex="0" aria-pressed="' + on + '" aria-label="' + esc(x.label) + '"><rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="8"/></g>';
      });
      s += spotDots(r.ref) + spotDots(r.ref, true);
      s += '<g class="ab-spot"><circle cx="304" cy="218" r="8"/><circle class="in" cx="304" cy="218" r="3.4"/></g>' + T(317, 215, 'pain can', 'ab-t sm', 'start') + T(317, 230, 'travel here', 'ab-t sm', 'start');
      $('.ab-fig', host).innerHTML = svg(400, 350, s, 'Drawing of the belly from the front. Tap a part.');
      $('.ab-fig svg', host).setAttribute('role', 'group');
      taps(host, '.ab-reg', function (id) { cur[tab] = id; paint(true); });
      if (focus) { var g = $('.ab-reg.on', host); if (g && document.activeElement !== document.body) g.focus({ preventScroll: true }); }
      $('.ab-side', host).innerHTML = '<div class="ab-out" aria-live="polite"><h3>' + esc(r.label) + '</h3>' + line('search', 'Under it:', esc(r.under)) + line('warn', 'Pain here, think:', r.think) + line('right', 'Travels to:', r.refText) + (r.note ? line('info', '', r.note, 'nt') : '') + '</div>';
    }
    paint();
  }

  /* ------------------------------------------------------------ small belly pictures (viewBox 0 0 110 84) */
  var SKN = '#f3cfb3', SKL = '#c08c69';
  function belly(d) { return '<rect width="110" height="84" rx="9" fill="#e8f0f7"/>' + P(d || 'M24 0C28 24 20 54 17 84H93C90 54 82 24 86 0Z', SKN, SKL, 2.4); }
  function nav(y) { return E(55, y || 46, 3, 4, '#a87350'); }
  function legs() { return '<rect width="110" height="84" rx="9" fill="#e8f0f7"/>' + P('M22 0C24 14 17 26 15 40L22 84H50L55 52L60 84H88L95 40C93 26 86 14 88 0Z', SKN, SKL, 2.4); }
  var PICS = {
    dist: function () { return belly('M30 0C14 18 4 40 14 66C18 76 20 80 20 84H90C90 80 92 76 96 66C106 40 96 18 80 0Z') + E(55, 48, 5, 2.4, '#a87350') + P('M34 22C24 38 24 54 32 66M76 22C86 38 86 54 78 66', null, '#fff', 3, 'opacity=".75"') + P('M9 42H2M5 39l-3 3 3 3M101 42h7M105 39l3 3-3 3', null, '#c92a2a', 2.6); },
    scar: function () { return belly() + nav() + P('M55 12V40M55 52V74', null, '#b1544c', 2.6) + P('M50 18h10M50 26h10M50 34h10M50 58h10M50 66h10', null, '#b1544c', 1.8) + P('M27 58L40 66', null, '#b1544c', 2.6); },
    navel: function () { return belly() + E(55, 46, 19, 15, '#6b4a8c', 'opacity=".55"') + E(55, 46, 11, 9, '#4b2f6e', 'opacity=".7"') + nav(); },
    flank: function () { return belly() + nav() + P('M24 28C34 36 34 62 20 74C19 60 22 44 24 28Z', '#5b3b7c', null, 0, 'opacity=".75"') + P('M86 28C76 36 76 62 90 74C91 60 88 44 86 28Z', '#5b3b7c', null, 0, 'opacity=".75"'); },
    veins: function () { return belly() + P('M55 42C50 30 42 28 38 14M55 42C60 30 68 28 72 12M55 50C48 58 40 60 34 76M55 50C62 58 70 60 76 76M52 46C42 46 36 42 28 44M58 46C68 46 74 42 82 44', null, '#3b6fa8', 3) + nav(); },
    hernia: function () { return belly() + P('M55 8V34', null, '#b1544c', 2.2) + E(55, 46, 18, 16, '#efbd9b', 'stroke="' + SKL + '" stroke-width="2.4"') + P('M46 38c3 -4 8 -5 12 -4', null, '#fff', 3) + P('M50 50h10', null, '#a87350', 2); },
    pulse: function () { return belly() + E(55, 33, 12, 15, '#e03131', 'opacity=".3"') + P('M55 8V18M55 48V60L46 78M55 60L64 78', null, '#d6303a', 5) + E(55, 33, 10, 14, '#d6303a') + P('M36 24c-5 5 -5 13 0 18M74 24c5 5 5 13 0 18', null, '#c92a2a', 2.6) + nav(56); },
    open: function () { return belly() + P('M55 12C66 26 66 54 55 70C44 54 44 26 55 12Z', '#b5303a', '#8a1f28', 2) + P('M50 34c6 -4 12 2 6 6s-10 6 -2 9 10 2 4 6', null, '#f5bdae', 6) + P('M34 20H76V66H34Z', '#fff', '#74a5c9', 2, 'opacity=".5" stroke-dasharray="5 4"'); },
    drain: function () { return belly() + nav() + P('M34 58C44 66 50 74 62 74C76 74 80 66 86 60', null, '#fff', 5) + P('M34 58C44 66 50 74 62 74C76 74 80 66 86 60', null, '#c94b4b', 2.6) + E(34, 58, 5, 5, '#fff', 'stroke="#52637a" stroke-width="2"') + P('M84 50h16c5 8 5 18 0 24H84c-4 -6 -4 -16 0 -24Z', '#fff', '#52637a', 2) + P('M82 64h20c0 4 -1 7 -3 9H85c-2 -2 -3 -5 -3 -9Z', '#c94b4b'); },
    binder: function () { return legs() + P('M12 30H98V50H12Z', '#3b6fa8', '#1f4470', 2) + P('M48 34h14v12H48Z', '#fff', '#1f4470', 2) + E(17, 40, 5, 5, '#ffd43b', 'stroke="#8a6500" stroke-width="2"') + E(93, 40, 5, 5, '#ffd43b', 'stroke="#8a6500" stroke-width="2"') + P('M26 10C30 6 40 6 46 10M84 10C80 6 70 6 64 10', null, '#c08c69', 2.4); },
    impaled: function () { return belly() + nav(60) + E(62, 40, 7, 4, '#8a1f28') + P('M62 40L80 14', null, '#8795a5', 6) + P('M76 18L88 4', null, '#5a3a22', 9) + P('M40 46C48 34 56 30 66 30M50 54C60 54 72 50 78 40', null, '#fff', 8) + P('M40 46C48 34 56 30 66 30M50 54C60 54 72 50 78 40', null, '#b9c8d6', 1.6); },
    nofoley: function () { return legs() + P('M55 50C50 60 66 66 78 62C90 58 98 66 104 72', null, '#e0a53a', 4.5) + P('M55 46c-3 4 -4 6 -4 8a4 4 0 0 0 8 0c0 -2 -1 -4 -4 -8z', '#c92a2a') + '<circle cx="76" cy="58" r="19" fill="#fff" fill-opacity=".55" stroke="#c92a2a" stroke-width="5"/>' + P('M63 45L89 71', null, '#c92a2a', 5); },
    belt: function () { return belly() + nav(38) + P('M19 56C40 66 70 66 91 56', null, '#6b2f5e', 11, 'opacity=".7"') + P('M19 56C40 66 70 66 91 56', null, '#9c3b52', 5, 'opacity=".7"') + P('M30 0L80 34', null, '#6b2f5e', 7, 'opacity=".32"'); },
    clock3: function () { return '<rect width="110" height="84" rx="9" fill="#e8f0f7"/><circle cx="55" cy="42" r="33" fill="#fff" stroke="#0b2545" stroke-width="3.5"/>' + P('M55 42V11A31 31 0 0 1 86 42Z', '#69c47d') + P('M55 42V18M55 42H76', null, '#0b2545', 4) + T(55, 66, '3 h', 'ab-t'); }
  };
  function Look(host, data) {
    var D = data.ablook, cur = 0;
    host.classList.add('ab', 'ab-look');
    host.innerHTML = '<div class="card ab-two top"><div class="ab-pics" role="group" aria-label="Pictures">' + D.items.map(function (it, i) {
      return '<button type="button" class="ab-b ab-pic" data-i="' + i + '" style="' + sevVars(it.sev) + '">' + '<svg viewBox="0 0 110 84" aria-hidden="true">' + PICS[it.pic]() + '</svg><span>' + esc(it.label) + '</span></button>';
    }).join('') + '</div><div><div class="ab-out ab-sv" aria-live="polite"></div>' + (D.foot ? '<p class="ab-fine">' + D.foot + '</p>' : '') + '</div></div>';
    function show(i) {
      cur = i; var it = D.items[i], o = $('.ab-out', host);
      pressed($$('.ab-pic', host), function (b) { return +b.dataset.i === i; });
      o.setAttribute('style', sevVars(it.sev));
      o.innerHTML = '<h3>' + esc(it.label) + '</h3><p>' + it.text + '</p>' + line('check', 'Do:', it.do, 'do');
    }
    $$('.ab-pic', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }

  /* ------------------------------------------------------------ ablisten: sound patterns as pictures (no audio) */
  function wave(id) {
    var s = '<rect width="340" height="104" rx="10" fill="#0b2545"/>' + P('M12 60H328', null, '#3d5c86', 2), i, x;
    function blip(x0, h, w, c) { return P('M' + x0 + ' 60q' + w / 4 + ' ' + -h + ' ' + w / 2 + ' 0t' + w / 2 + ' 0', null, c, 2.6); }
    if (id === 'normal') [16, 40, 62, 96, 124, 146, 184, 204, 232, 262, 284, 312].forEach(function (v, n) { s += blip(v, 26 + (n * 7) % 16, 13, '#69db7c'); });
    if (id === 'hyper') for (i = 0; i < 21; i++) s += blip(14 + i * 15, 38 + (i * 11) % 14, 14, '#ffd43b');
    if (id === 'high') [30, 142, 254].forEach(function (g) { for (i = 0; i < 9; i++) { x = g + i * 6; s += P('M' + x + ' 60V' + (60 - 18 - 22 * Math.sin((i + 1) / 10 * Math.PI)) + 'l3 ' + (30 + 24 * Math.sin((i + 1) / 10 * Math.PI)) + 'V60', null, '#ff8787', 2); } });
    s += T(12, 97, '0 s', 'ab-ax', 'start') + T(170, 97, '30 s', 'ab-ax') + T(328, 97, '60 s', 'ab-ax', 'end');
    return svg(340, 104, s, 'One minute of bowel sounds, drawn: ' + id);
  }
  function Listen(host, data) {
    var D = data.ablisten, F = D.proof, d = '', i;
    for (i = 0; i < 10; i++) d += '<i class="' + (i < F.caught ? 'on' : '') + '">' + icon('user') + '</i>';
    host.classList.add('ab', 'ab-lis');
    host.innerHTML = '<div class="card"><div class="ab-two top"><div><div class="ab-tabs t4" role="group" aria-label="Pattern">' + D.items.map(function (it, n) { return '<button type="button" class="ab-b" data-i="' + n + '">' + esc(it.label) + '</button>'; }).join('') + '</div><figure class="ab-fig ab-wave"></figure><div class="ab-out" aria-live="polite"></div></div>' +
      '<div class="ab-proof"><h3>' + icon('search') + esc(F.title) + '</h3><div class="ab-ten" aria-hidden="true">' + d + '</div><p>' + F.line + '</p>' +
      '<div class="ab-bars">' + [F.a, F.b].map(function (b) { return '<p><span>' + esc(b.label) + '</span><i><u style="width:' + b.v + '%"></u></i><b>' + b.v + '%</b></p>'; }).join('') + '</div><p class="ab-fine">' + F.note + '</p></div></div>' + line('waves', '', D.bruit, 'ab-note') + '</div>';
    function show(n) {
      var it = D.items[n];
      pressed($$('.ab-tabs button', host), function (b) { return +b.dataset.i === n; });
      $('.ab-wave', host).innerHTML = wave(it.id);
      $('.ab-out', host).innerHTML = '<p>' + it.text + '</p>' + line('check', 'Do:', it.do, 'do');
    }
    $$('.ab-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }

  /* ------------------------------------------------------------ abfeel: hand on the belly, seen from the side */
  function feelPic(id) {
    var d = { soft: 30, tender: 15, guard: 5, rigid: 0, rebound: 0, bladder: 0 }[id], hurt = id !== 'soft' && id !== 'bladder', y = 74, i;
    var top = id === 'bladder' ? 'M0 74H96C120 74 130 50 170 50C210 50 220 74 244 74H340' : 'M0 74H104C132 74 132 ' + (y + d) + ' 170 ' + (y + d) + 'C208 ' + (y + d) + ' 208 74 236 74H340';
    var s = '<rect width="340" height="176" rx="10" fill="#e8f0f7"/>' + P(top + 'V176H0Z', '#f8e3cf');
    // gut or bladder under the wall
    for (i = 0; i < 6; i++) if (!(id === 'bladder' && i > 1 && i < 4)) s += '<circle cx="' + (30 + i * 56) + '" cy="146" r="19" fill="#f5bdae" stroke="#b8685a" stroke-width="2.5"/>';
    if (id === 'bladder') s += E(170, 118, 52, 46, '#f7dd6b', 'stroke="#b3921c" stroke-width="3"') + T(170, 124, 'bladder');
    // muscle layer
    var mt = id === 'rigid' ? 20 : 9, mc = id === 'rigid' ? '#c92a2a' : '#dd8a80', m = top.replace(/V.*$/, '');
    s += '<g transform="translate(0 ' + (11 + mt / 2) + ')">' + P(m, null, mc, mt) + (id === 'guard' ? P('M112 74C134 74 134 79 170 79C206 79 206 74 228 74', null, '#c92a2a', 18) : '') + '</g>';
    s += P(top, null, '#c99a7b', 7);
    s += T(8, 116, id === 'rigid' ? 'muscle: hard' : 'muscle', 'ab-t ha', 'start');
    // hand
    var hy = (id === 'rebound' ? 30 : id === 'bladder' ? 46 : y + d) - 4;
    s += '<g transform="translate(170 ' + hy + ')">' + P('M-34 0C-38 -8 -30 -13 -20 -13L44 -20L96 -52L112 -30L58 -2C50 2 40 2 30 1Z', '#dba57f', '#8f5f3d', 2.5) + P('M-20 -7H22M-14 -1H20', null, '#8f5f3d', 1.6) + '</g>';
    if (id === 'rebound') s += P('M120 62V34M112 42l8 -9 8 9', null, '#c92a2a', 4);
    // face
    s += '<g transform="translate(42 34)"><circle r="25" fill="#f3cfb3" stroke="#a87350" stroke-width="2.5"/>' + (hurt ? P('M-13 -9l8 4M13 -9l-8 4M-12 -1h7M5 -1h7M-9 13C-5 6 5 6 9 13', null, '#5a3a22', 2.8) : P('M-9 -5v2M9 -5v2M-8 8C-4 ' + (id === 'bladder' ? '8 4 8 8 8' : '13 4 13 8 8'), null, '#5a3a22', 2.8)) + '</g>';
    return svg(340, 176, s, 'A hand on the belly, side view: ' + id);
  }
  function Feel(host, data) {
    var D = data.abfeel;
    host.classList.add('ab', 'ab-feel');
    host.innerHTML = '<div class="card ab-two"><div><div class="ab-tabs t3" role="group" aria-label="What you feel">' + D.items.map(function (it, n) { return '<button type="button" class="ab-b" data-i="' + n + '">' + esc(it.label) + '</button>'; }).join('') + '</div><figure class="ab-fig"></figure></div><div class="ab-out ab-sv" aria-live="polite"></div></div>';
    function show(n) {
      var it = D.items[n], o = $('.ab-out', host);
      pressed($$('.ab-tabs button', host), function (b) { return +b.dataset.i === n; });
      $('.ab-fig', host).innerHTML = feelPic(it.id);
      o.setAttribute('style', sevVars(it.sev));
      o.innerHTML = '<h3>' + esc(it.label) + '</h3><p>' + it.text + '</p>' + line('check', 'Do:', it.do, 'do');
    }
    $$('.ab-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }

  /* ------------------------------------------------------------ abcolor: tube, stool, drain and stoma colors */
  function vessel(kind, c, it) {
    var g = '';
    if (it.grain) for (var i = 0; i < 14; i++) g += '<circle cx="' + (19 + (i * 13) % 27) + '" cy="' + (30 + (i * 7) % 22) + '" r="1.9" fill="' + it.grain + '"/>';
    if (kind === 'stoma') return E(32, 34, 27, 22, '#f3cfb3', 'stroke="#d9b092" stroke-width="2"') + E(32, 34, 18, 15, c, 'stroke="' + (it.rim || '#7a1f26') + '" stroke-width="2.5"') + E(32, 35, 5, 4, it.hole || '#5e1219') + (it.gap ? P('M13 40C18 52 46 52 51 40', null, '#c92a2a', 4) : '') + P('M22 26c3 -3 7 -4 11 -4', null, '#fff', 2.5, 'opacity="' + (it.dry ? 0 : 0.8) + '"');
    if (kind === 'stool') return E(32, 46, 27, 12, '#dfe7ee', 'stroke="#8795a5" stroke-width="2"') + (it.wet ? E(32, 44, 20, 8, c) : P('M14 46C12 38 20 38 20 34C20 28 30 28 32 20C38 26 44 28 44 34C44 38 52 38 50 46C44 52 20 52 14 46Z', c, 'rgba(0,0,0,.35)', 1.6)) + g;
    if (kind === 'drain') return P('M27 6h10v7c10 4 15 14 15 24s-7 21 -20 21 -20 -11 -20 -21 5 -20 15 -24Z', '#fff', '#52637a', 2.4) + P('M13 34h38c1 12 -6 23 -19 23S12 46 13 34Z', c) + g;
    return P('M14 10H50L47 58H17Z', '#fff', '#52637a', 2.4) + P('M15.6 27H48.4L46.4 56.6H17.6Z', c) + P('M12 10H52', null, '#52637a', 5) + g;
  }
  var TAG = { ok: ['Expected', 'ok'], soon: ['Tell the team', 'wa'], now: ['Call now', 'no'] };
  function Color(host, data) {
    var D = data.abcolor, tab = 0, cur = D.tabs.map(function () { return 0; });
    host.classList.add('ab', 'ab-col');
    host.innerHTML = '<div class="card"><div class="ab-tabs t4 ab-main" role="group" aria-label="What are you looking at?">' + D.tabs.map(function (t, i) { return '<button type="button" class="ab-b" data-i="' + i + '">' + esc(t.label) + '</button>'; }).join('') + '</div><div class="ab-sws" role="group" aria-label="Colors"></div><div class="ab-out" aria-live="polite"></div><p class="ab-fine"></p></div>';
    function paint() {
      var t = D.tabs[tab], it = t.items[cur[tab]], o = $('.ab-out', host), g = TAG[it.tag];
      pressed($$('.ab-main button', host), function (b) { return +b.dataset.i === tab; });
      $('.ab-sws', host).innerHTML = t.items.map(function (x, i) { return '<button type="button" class="ab-b ab-sw" data-i="' + i + '" aria-pressed="' + (i === cur[tab]) + '"><svg viewBox="0 0 64 64" aria-hidden="true">' + vessel(t.id, x.color, x) + '</svg><span>' + esc(x.name) + '</span></button>'; }).join('');
      $$('.ab-sw', host).forEach(function (b) { b.addEventListener('click', function () { cur[tab] = +b.dataset.i; paint(); $$('.ab-sw', host)[cur[tab]].focus({ preventScroll: true }); }); });
      o.className = 'ab-out ' + g[1];
      o.innerHTML = '<h3>' + esc(it.name) + '<em class="ab-tag ' + g[1] + '">' + (it.tagText ? esc(it.tagText) : g[0]) + '</em></h3><p>' + it.text + '</p>';
      $('.ab-fine', host).innerHTML = t.foot || '';
    }
    $$('.ab-main button', host).forEach(function (b) { b.addEventListener('click', function () { tab = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ abgame: is this abdomen an emergency? */
  function Game(host, data) {
    var D = data.abgame, i, ok, first, order;
    host.classList.add('ab', 'ab-game');
    host.innerHTML = '<div class="card"></div>';
    var box = $('.card', host);
    function start() { i = 0; ok = 0; order = shuffle(D.cases.map(function (c, n) { return n; })); q(); }
    function q() {
      var c = D.cases[order[i]]; first = true;
      box.innerHTML = '<div class="ab-tr" aria-hidden="true">' + D.cases.map(function (x, n) { return '<i class="' + (n < i ? 'dn' : n === i ? 'on' : '') + '"></i>'; }).join('') + '</div><p class="eyebrow">Patient ' + (i + 1) + ' of ' + D.cases.length + '</p>' +
        '<h3 tabindex="-1">' + esc(c.who) + '</h3><p class="ab-clue">' + c.clue + '</p><p class="ab-vit">' + icon('pulse') + '<span>' + esc(c.vit) + '</span></p>' +
        '<div class="ab-ops" role="group" aria-label="Your decision">' + ['now', 'soon', 'watch'].map(function (k) { return '<button type="button" class="ab-b ab-op ' + k + '" data-k="' + k + '">' + icon({ now: 'phone', soon: 'clock', watch: 'eye' }[k]) + '<span>' + esc(D.labels[k]) + '</span></button>'; }).join('') + '</div><div class="ab-fb" aria-live="polite"></div>' + (i ? '' : '<p class="ab-fine">' + D.legend + '</p>');
      $$('.ab-op', box).forEach(function (b) { b.addEventListener('click', function () { pick(b, c); }); });
    }
    function pick(b, c) {
      var k = b.dataset.k, fb = $('.ab-fb', box);
      if (b.disabled) return;
      if (k !== c.a) { first = false; b.disabled = true; fb.innerHTML = '<div class="ab-out no">' + line('x', 'Not this one.', c.no[k]) + '</div>'; return; }
      if (first) ok++;
      $$('.ab-op', box).forEach(function (x) { x.disabled = true; }); b.classList.add('yes');
      var last = i === D.cases.length - 1;
      fb.innerHTML = '<div class="ab-out ok"><h3>' + icon('check') + esc(c.name) + '</h3><p>' + c.why + '</p><p class="ab-say">' + c.say + '</p></div><button type="button" class="btn ab-nx">' + (last ? 'See result' : 'Next patient') + icon('right') + '</button>';
      $('.ab-nx', box).addEventListener('click', function () { i++; if (last) end(); else { q(); } $('h3', box).focus({ preventScroll: true }); });
    }
    function end() {
      box.innerHTML = '<h3 tabindex="-1">' + icon('star') + ok + ' of ' + D.cases.length + ' right on the first try</h3><p class="ab-clue">' + D.end + '</p><button type="button" class="btn btn-ghost ab-ag">' + icon('refresh') + 'Play again</button>';
      $('.ab-ag', box).addEventListener('click', function () { start(); $('h3', box).focus({ preventScroll: true }); });
    }
    start();
  }

  /* ------------------------------------------------------------ abtrauma: tap the injured organ */
  function pin(x, y, n, on, lbl, hot, hr) { return '<g class="ab-pin' + (on ? ' on' : '') + (hot ? ' h' + hot : '') + '" data-id="' + n + '" role="button" tabindex="0" aria-pressed="' + !!on + '" aria-label="' + esc(lbl) + '"><circle class="hit" cx="' + x + '" cy="' + y + '" r="' + (hr || 24) + '"/><circle cx="' + x + '" cy="' + y + '" r="12.5"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle">' + (+n + 1) + '</text></g>'; }
  function Trauma(host, data) {
    var D = data.abtrauma, mode = D.modes[0].id, cur = D.start || 0;
    host.classList.add('ab', 'ab-tra');
    host.innerHTML = '<div class="card"><div class="ab-tabs t2 ab-main" role="group" aria-label="Mechanism">' + D.modes.map(function (m) { return '<button type="button" class="ab-b" data-m="' + m.id + '">' + esc(m.label) + '</button>'; }).join('') + '</div><div class="ab-two"><div><figure class="ab-fig"></figure><p class="ab-leg"><i class="h2"></i>hit most often<i class="h1"></i>hit less often</p></div><div><div class="ab-tabs t4 ab-names" role="group" aria-label="Organ">' + D.items.map(function (o, n) { return '<button type="button" class="ab-b" data-i="' + n + '">' + esc(o.label) + '</button>'; }).join('') + '</div><div class="ab-out" aria-live="polite"></div></div></div></div>';
    function paint() {
      var it = D.items[cur], s = torso(it.organs), W = 290;
      pressed($$('.ab-main button', host), function (b) { return b.dataset.m === mode; });
      pressed($$('.ab-names button', host), function (b) { return +b.dataset.i === cur; });
      D.items.forEach(function (o, n) {
        var a = o.ax != null ? P('M' + o.x + ' ' + o.y + 'L' + o.ax + ' ' + o.ay, null, '#33475e', 2, 'stroke-dasharray="3 4"') : '';
        s += a;
      });
      D.items.forEach(function (o, n) { s += pin(o.x, o.y, n, n === cur, o.label, o.hit[mode]); });
      $('.ab-fig', host).innerHTML = svg(W + 40, 350, '<g transform="translate(20 0)">' + s + '</g>', 'Torso with organs. Tap a number.');
      $('.ab-fig svg', host).setAttribute('role', 'group');
      taps(host, '.ab-pin', function (id) { cur = +id; paint(); var g = $('.ab-pin.on', host); if (g) g.focus({ preventScroll: true }); });
      $('.ab-out', host).innerHTML = '<h3>' + (cur + 1) + '. ' + esc(it.label) + '</h3>' + line(mode === 'pen' ? 'scalpel' : 'car', 'How:', it.how[mode]) + line('eye', 'Watch for:', it.see) + line('check', 'Do:', it.do, 'do');
    }
    $$('.ab-main button', host).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; paint(); }); });
    $$('.ab-names button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ abfast: four windows, then the next step */
  function usPic(id, wet) {
    var s = '<rect width="170" height="150" rx="10" fill="#0a0f16"/><clipPath id="abfan"><path d="M70 8H100L162 118C130 146 40 146 8 118Z"/></clipPath><g clip-path="url(#abfan)"><rect width="170" height="150" fill="#39424d"/>', k = '#05070a';
    if (id === 'heart') s += (wet ? P('M36 78C40 40 128 40 134 82C134 122 40 128 36 78Z', k) : '') + P('M46 80C50 50 118 50 124 82C122 112 52 116 46 80Z', '#78838f', '#c9d2da', 2.5) + P('M60 82C64 66 82 66 84 82C82 96 64 98 60 82ZM92 82C94 66 110 66 112 84C108 96 94 96 92 82Z', '#1a2028');
    else if (id === 'pelvis') s += P('M52 44C70 36 104 36 118 46C124 74 108 88 84 88S46 74 52 44Z', '#141a21', '#aeb9c3', 2.5) + T(85, 68, 'bladder', 'ab-us') + (wet ? P('M34 84C50 96 66 98 84 98S122 96 136 82C140 104 112 116 84 116S32 106 34 84Z', k) : '') + P('M30 124c30 -6 80 -6 110 0', null, '#8b97a3', 5);
    else s += P('M10 40C40 16 110 16 128 50C124 80 92 84 66 96C40 104 14 96 10 40Z', '#6d7883') + T(64, 58, id === 'luq' ? 'spleen' : 'liver', 'ab-us') + (wet ? P('M34 104C62 102 104 90 132 58C142 66 142 74 134 80C112 104 74 116 40 116Z', k) : P('M34 104C62 102 104 90 132 60', null, '#dfe6ec', 3)) + P('M66 118C90 112 120 92 138 82C152 96 140 128 112 132S66 132 66 118Z', '#525d68', '#aeb9c3', 2) + T(110, 119, 'kidney', 'ab-us');
    s += '</g>' + (wet ? T(85, 144, 'black stripe = free fluid', 'ab-usc') : '');
    return svg(170, 150, s, 'Ultrasound picture, ' + id + (wet ? ', with free fluid' : ', no free fluid'), 'ab-uss');
  }
  function Fast(host, data) {
    var D = data.abfast, cur = 0, wet = true, un = true;
    host.classList.add('ab', 'ab-fast');
    host.innerHTML = '<div class="card"><div class="ab-sg"><div role="group" aria-label="Blood pressure"><small>Patient</small><button type="button" class="ab-b" data-k="un">Unstable</button><button type="button" class="ab-b" data-k="st">Stable</button></div><div role="group" aria-label="FAST result"><small>FAST</small><button type="button" class="ab-b" data-k="wet">Fluid seen</button><button type="button" class="ab-b" data-k="dry">No fluid</button></div></div>' +
      '<div class="ab-two"><div class="ab-ff"><figure class="ab-fig ab-fb1"></figure><figure class="ab-fig ab-fb2"></figure></div><div><p class="ab-wtx" aria-live="polite"></p><div class="ab-out" aria-live="polite"></div></div></div>' + line('warn', '', D.limits, 'ab-note') + '</div>';
    function paint() {
      var w = D.wins[cur], o = (wet && w.out && w.out[un ? 'u' : 's']) || D.out[(un ? 'u' : 's') + (wet ? 'y' : 'n')];
      pressed($$('.ab-sg button', host), function (b) { return { un: un, st: !un, wet: wet, dry: !wet }[b.dataset.k]; });
      var s = torso(null).replace(/<g>/g, '<g opacity=".55">');
      D.wins.forEach(function (x, n) { s += pin(x.x, x.y, n, n === cur, x.label, 0, 40); });
      $('.ab-fb1', host).innerHTML = svg(290, 350, s, 'Where the ultrasound probe goes. Tap a number.'); $('.ab-fb1 svg', host).setAttribute('role', 'group');
      $('.ab-fb2', host).innerHTML = usPic(w.id, wet) + '<figcaption>' + (cur + 1) + '. ' + esc(w.label) + '</figcaption>';
      $('.ab-wtx', host).innerHTML = wet ? w.wet : w.dry;
      $('.ab-out', host).className = 'ab-out ' + o.c; $('.ab-out', host).innerHTML = '<h3>' + icon('right') + esc(o.t) + '</h3><p>' + o.text + '</p>';
      taps(host, '.ab-pin', function (id) { cur = +id; paint(); var g = $('.ab-pin.on', host); if (g) g.focus({ preventScroll: true }); });
    }
    $$('.ab-sg button', host).forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.k; if (k === 'un') un = true; if (k === 'st') un = false; if (k === 'wet') wet = true; if (k === 'dry') wet = false; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ abwatch: watching a spleen without surgery */
  function Watch(host, data) {
    var D = data.abwatch, cur = 0, N = D.stops.length;
    host.classList.add('ab', 'ab-wat');
    host.innerHTML = '<div class="card"><p class="ab-who">' + D.who + '</p><div class="ab-two"><div><figure class="ab-fig"></figure><div class="ab-tabs ab-stops" style="grid-template-columns:repeat(' + N + ',1fr)" role="group" aria-label="Time">' + D.stops.map(function (s, n) { return '<button type="button" class="ab-b" data-i="' + n + '">' + esc(s.t) + '</button>'; }).join('') + '</div></div><div class="ab-out ab-sv" aria-live="polite"></div></div><div class="ab-foot">' + D.foot + '</div></div>';
    function X(n) { return 42 + n * (276 / (N - 1)); }
    function YH(v) { return 116 - (v - 7) / 7 * 96; }
    function YR(v) { return 116 - (v - 60) / 80 * 96; }
    function paint() {
      var st = D.stops[cur], o = $('.ab-out', host), s = '<rect width="340" height="140" rx="10" fill="#f3f6fa"/>', i, a = '', b = '';
      pressed($$('.ab-stops button', host), function (x) { return +x.dataset.i === cur; });
      for (i = 0; i < N; i++) s += P('M' + X(i) + ' 14V120', null, '#dde5ee', 2);
      for (i = 0; i <= cur; i++) { a += (i ? 'L' : 'M') + X(i) + ' ' + YH(D.stops[i].hgb); b += (i ? 'L' : 'M') + X(i) + ' ' + YR(D.stops[i].hr); }
      s += P('M' + X(cur) + ' 12V126', null, '#c3cedb', 2, 'stroke-dasharray="4 4"') + P(b, null, '#1971c2', 3) + P(a, null, '#c92a2a', 4);
      for (i = 0; i <= cur; i++) s += '<circle cx="' + X(i) + '" cy="' + YR(D.stops[i].hr) + '" r="4" fill="#1971c2"/><circle cx="' + X(i) + '" cy="' + YH(D.stops[i].hgb) + '" r="5.5" fill="#c92a2a"/>';
      s += T(12, 134, 'Hgb', 'ab-t r', 'start') + T(48, 134, 'HR', 'ab-t b', 'start');
      $('.ab-fig', host).innerHTML = svg(340, 140, s, 'Hemoglobin ' + st.hgb + ', heart rate ' + st.hr);
      o.setAttribute('style', sevVars(st.sev));
      o.innerHTML = '<div class="ab-vs"><span><small>Hgb</small><b>' + st.hgb.toFixed(1) + '</b></span><span><small>HR</small><b>' + st.hr + '</b></span><span><small>BP</small><b>' + esc(st.bp) + '</b></span></div><h3>' + esc(st.title) + '</h3><p>' + st.text + '</p>';
    }
    $$('.ab-stops button', host).forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ abdia: the lethal diamond + damage control in 3 steps */
  function Diamond(host, data) {
    var D = data.abdia, cur = 0, C = [[170, 38], [276, 112], [170, 186], [64, 112]];
    host.classList.add('ab', 'ab-dia');
    host.innerHTML = '<div class="card"><div class="ab-two"><figure class="ab-fig"></figure><div class="ab-out" aria-live="polite"></div></div><ol class="ab-3">' + D.steps.map(function (s, n) { return '<li><i>' + (n + 1) + '</i><b>' + esc(s.t) + '</b><span>' + esc(s.text) + '</span></li>'; }).join('') + '</ol><p class="ab-fine">' + D.foot + '</p></div>';
    function paint() {
      var s = P('M170 38L276 112L170 186L64 112Z', '#ffe3e3', '#c92a2a', 5) + P('M170 92c-9 12 -13 18 -13 24a13 13 0 0 0 26 0c0 -6 -4 -12 -13 -24z', '#c92a2a') + T(170, 148, esc(D.mid));
      D.corners.forEach(function (c, n) {
        var p = C[n], w = 104;
        s += '<g class="ab-cor' + (n === cur ? ' on' : '') + '" data-id="' + n + '" role="button" tabindex="0" aria-pressed="' + (n === cur) + '" aria-label="' + esc(c.label) + '"><rect x="' + (p[0] - w / 2) + '" y="' + (p[1] - 23) + '" width="' + w + '" height="46" rx="23"/>' + T(p[0], p[1] + 5.5, esc(c.label), 'ab-ct') + '</g>';
      });
      $('.ab-fig', host).innerHTML = svg(340, 224, s, 'Four problems around bleeding. Tap one.'); $('.ab-fig svg', host).setAttribute('role', 'group');
      var it = D.corners[cur];
      $('.ab-out', host).innerHTML = '<h3>' + esc(it.label) + '</h3><p>' + it.text + '</p>' + line('check', 'Do:', it.do, 'do');
      taps(host, '.ab-cor', function (id) { cur = +id; paint(); var g = $('.ab-cor.on', host); if (g) g.focus({ preventScroll: true }); });
    }
    paint();
  }

  S.register('aborder', Order, 'aborder');
  S.register('abmap', Map, 'abmap');
  S.register('ablook', Look, 'ablook');
  S.register('ablisten', Listen, 'ablisten');
  S.register('abfeel', Feel, 'abfeel');
  S.register('abcolor', Color, 'abcolor');
  S.register('abgame', Game, 'abgame');
  S.register('abtrauma', Trauma, 'abtrauma');
  S.register('abfast', Fast, 'abfast');
  S.register('abwatch', Watch, 'abwatch');
  S.register('abdia', Diamond, 'abdia');
})();
