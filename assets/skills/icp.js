/*!
 * IcpUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/skills/icp-evd-care.html (all of them) and
 * modules/neurological/hydrocephalus.html (icpick, foldRefs). Pure vanilla JS, no dependencies, offline, no sound.
 * Load after shock.js; styles in icp.css. All drawings are original and simplified.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   icbox     { map, zones:[{max (ICP), sev, text (html)}] (ascending; last has no max), note? (html) }     skull + volume slider; model in boxAt()
 *   iccpp     { map, icp (start values), zones:[{max (CPP), sev, text (html)}], high?:{over (ICP), sev, text (html)} (shown when CPP is 60+ but ICP is above it), ear:{off, on} (html), note? (html) }     CPP = MAP - ICP
 *   icmon     { items:[{id:'evd'|'bolt'|'o2', label, rows:[row]}], note? (html) }      drawn head, three devices
 *   iclevel   { icp (true, mmHg), orders:[cmH2O], order (index), hob:[degrees], start (index), note? (html) }     drag the rack; model in levelAt()
 *   icunit    { start (mmHg), text (html) }                                            mmHg <-> cmH2O (1 mmHg = 1.36 cmH2O)
 *   icstop    { modes:[{id:'drain'|'read'|'clamp'|'zero', label, icp, sev, text (html)}], chipsTitle, chips:[text], note? (html) }
 *   icwave    { modes:[{id:'live'|'damp'|'flat'|'plateau', label}], live:[{max (0-100), sev, text (html), do (html)}], damp|flat|plateau:{sev, text, do} }
 *   iccsf     { items:[{id:'clear'|'pink'|'red'|'cloud'|'yellow'|'none', label, sev, rows:[row]}], start }
 *   icout     { start, zones:[{max (mL/h), sev, text (html)}], note? (html) }
 *   icorder   { title, intro? (html), items:[{id, text, after:[ids that must come first], early (html), why (html)}], done (html) }
 *               any order that respects `after` is accepted
 *   icpick    { cols?, start?, items:[{id, label, icon?, sev?, art? (html), rows:[row]}], note? (html) }
 *   row = [icon, key, text (html), 'do' | 'nv' ?]
 *
 * PUBLIC: window.IcpUI = { K, boxAt(v), levelAt(state), waveFig(stiff 0-1, label?), foldRefs() }    (used by the page, questions and tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('IcpUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  var K = 1.36; // cmH2O per mmHg
  U.addIcons({
    icban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    icdrain: '<path d="M8 2h8v8a4 4 0 0 1-8 0zM12 14v3"/><path d="M12 18.500c-1.300 1.500-1.300 3.500 0 3.500s1.300-2 0-3.500z"/>',
    icclamp: '<path d="M3 12h6M15 12h6M9 6v12M15 6v12"/>',
    iclevelr: '<rect x="2" y="8" width="20" height="8" rx="2"/><circle cx="12" cy="12" r="2.200"/><path d="M7 8v8M17 8v8"/>',
    icbolt: '<path d="M8 3h8v5H8zM10 8v9l2 4 2-4V8"/>',
    ictalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    icspine: '<path d="M12 2v20M8 5h8M8 10h8M8 15h8M8 20h8"/>',
    icout: '<path d="M4 12h11M11 8l4 4-4 4M20 4v16"/>',
    icgerm: '<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.600 5.600l2.900 2.900M15.500 15.500l2.900 2.900M5.600 18.400l2.900-2.900M15.500 8.500l2.900-2.900"/>',
    icscan: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="4"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function f1(n) { return n.toFixed(1); }
  function verdict(sev, html) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function zone(zs, x) { return zs.filter(function (z) { return z.max == null || x <= z.max; })[0]; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function range(cls, label, min, max, step, pm) {
    return '<label class="ic-lab"><span>' + esc(label) + '</span><b class="' + cls + '-o"></b></label><div class="ic-rng">' + (pm ? '<button type="button" class="ic-pm" data-d="-' + step + '" aria-label="' + esc(label) + ' down">−</button>' : '') +
      '<input type="range" class="rng-neu ' + cls + '" min="' + min + '" max="' + max + '" step="' + step + '" aria-label="' + esc(label) + '">' + (pm ? '<button type="button" class="ic-pm" data-d="' + step + '" aria-label="' + esc(label) + ' up">+</button>' : '') + '</div>';
  }
  function chips(items, cls, cols) { return '<div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + items.map(function (x, i) { return '<button type="button" class="chip-b ' + cls + '" data-i="' + i + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }

  /* ------------------------------------------------------------ the drawn head, seen from the front */
  // o: rim (CSF rim, px), ven (ventricle size 0-1.6), clot (0-1), down (brainstem push, px), over (svg on top)
  function headSVG(o, label) {
    var c = o.clot || 0, sh = c * 15, rim = o.rim, ven = o.ven, d = o.down || 0, s = '';
    var half = 'M126 24C96 20 60 34 44 66C30 94 36 130 58 150C76 166 104 172 122 166C128 140 128 60 126 24Z';
    s += '<path class="ic-bone" d="M130 4C62 4 14 50 16 108C18 152 48 184 96 196L104 224H156L164 196C212 184 242 152 244 108C246 50 198 4 130 4Z"/>';
    s += '<path class="ic-csf" d="M130 14C68 14 26 54 26 106C26 148 58 176 106 184L110 224H150L154 184C202 176 234 148 234 106C234 54 192 14 130 14Z"/>';
    s += '<g transform="translate(' + f1(130 + sh * .5) + ' 100) scale(' + f1((1 - (rim - 2) / 100) * 1000) / 1000 + ') translate(-130 -100)">' +
      '<path class="ic-stem" d="M108 150C112 170 116 190 116 ' + (216 + d) + 'H144C144 190 148 170 152 150Z"/>' +
      '<path class="ic-brain" d="' + half + '"/><path class="ic-brain" transform="translate(260 0) scale(-1 1)" d="' + half + '"/>' +
      '<path class="ic-gy" d="M62 62c12 -8 20 4 30 -4M50 96c12 -6 14 8 26 2M58 130c12 -8 18 4 30 -2M198 62c-12 -8 -20 4 -30 -4M210 96c-12 -6 -14 8 -26 2M202 130c-12 -8 -18 4 -30 -2"/>' +
      '<path class="ic-ves r" d="M120 150C100 146 92 122 74 116M140 150C160 146 168 122 186 116"/><path class="ic-ves b" style="stroke-width:' + f1(4.5 - 3 * c) + '" d="M120 44C102 40 88 46 80 48M140 44C158 40 172 46 180 48"/>' +
      '<g transform="translate(130 92) scale(' + f1(ven * 10) / 10 + ') translate(-130 -92)"><path class="ic-ven" d="M126 80C112 66 94 66 88 76C98 80 108 90 116 108C122 108 127 98 126 80Z"/><path class="ic-ven" d="M134 80C148 66 166 66 172 76C162 80 152 90 144 108C138 108 133 98 134 80Z"/><path class="ic-ven" d="M127 104h6v26h-6z"/></g></g>';
    s += '<path class="ic-falx" d="M130 14Q' + f1(130 + sh * .3) + ' 40 ' + f1(130 + sh) + ' 64"/>';
    if (c > .01) s += '<path class="ic-clot" d="M49 52A104 92 0 0 0 49 158Q' + f1(4 + c * 150) + ' 105 49 52Z"/>';
    return '<svg class="ic-svg ic-head" viewBox="' + (o.vb || '4 -2 252 232') + '" role="img" aria-label="' + esc(label) + '">' + s + (o.over || '') + '</svg>';
  }

  /* ------------------------------------------------------------ 1) the box */
  function boxAt(v) { // v 0-60: teaching curve, not patient data
    var clot = v / 60 * 16, used = Math.min(1, clot / 13);
    return { icp: Math.round(8 + .08 * v + 1.6 * Math.exp((v - 38) / 6.5)), clot: clot, csf: 10 - 8 * used, blood: 10 - 5 * used, over: Math.max(0, clot - 13) };
  }
  function Box(host, data) {
    var D = data.icbox, i, d = '';
    function X(v) { return 30 + v / 60 * 300; } function Y(p) { return 100 - p / 60 * 88; }
    for (i = 0; i <= 60; i++) { var q = 8 + .08 * i + 1.6 * Math.exp((i - 38) / 6.5); d += (i ? 'L' : 'M') + f1(X(i)) + ' ' + f1(Y(q)); }
    host.classList.add('ic');
    host.innerHTML = '<div class="card ic-two"><div class="b-h"></div><div><div class="ic-nums"><div class="b-i"><small>ICP</small><b></b></div><div class="b-c"><small>CPP</small><b></b><em>MAP ' + D.map + ' − ICP</em></div></div>' +
      '<div class="ic-bar" aria-hidden="true"><i class="q-br"><span>Brain 80</span></i><i class="q-bl"></i><i class="q-cs"></i><i class="q-cl"></i><u></u></div><div class="ic-leg"><span class="q-bl">Blood 10</span><span class="q-cs">CSF 10</span><span class="q-cl">New clot</span><span class="q-wl">Skull</span></div>' +
      range('b-r', 'Something grows inside', 0, 60, 1) +
      '<svg class="ic-svg ic-curve" viewBox="0 0 340 118" role="img" aria-label="Curve: ICP stays nearly flat, then rises steeply when the space is used up"><rect x="30" y="8" width="300" height="' + f1(Y(22) - 8) + '" class="ic-hot"/><path class="ic-ax" d="M30 8V100H330"/><path class="ic-cv" d="' + d + '"/><text x="36" y="' + f1(Y(22) - 5) + '">over 22: treat</text><text x="330" y="115" text-anchor="end">more volume</text><text x="24" y="16" text-anchor="end" class="s">60</text><text x="24" y="101" text-anchor="end" class="s">0</text><circle class="ic-dot" r="7"/></svg></div><div class="ic-wide b-t" aria-live="polite"></div></div>' + fine(D.note);
    var rg = $('.b-r', host);
    function paint() {
      var v = +rg.value, B = boxAt(v), cpp = D.map - B.icp, z = zone(D.zones, B.icp), t = Math.min(1, B.clot / 13);
      $('.b-h', host).innerHTML = headSVG({ rim: 11 - 9 * t, ven: 1 - .72 * t, clot: v / 60, down: B.icp > 40 ? 6 : 0, over: B.icp > 40 ? '<path class="ic-arr" d="M130 176V214m-9 -11l9 11 9 -11"/>' : '' }, 'Head from the front. Clot ' + (v ? 'growing on one side' : 'absent') + ', ICP ' + B.icp);
      [['q-br', 80], ['q-bl', B.blood], ['q-cs', B.csf], ['q-cl', B.clot]].forEach(function (p) { $('.ic-bar .' + p[0], host).style.width = (p[1] / 1.06) + '%'; });
      $('.b-i b', host).textContent = B.icp; $('.b-c b', host).textContent = cpp; $('.b-r-o', host).textContent = v ? (v < 48 ? 'space is shrinking' : 'no space left') : 'nothing yet';
      $('.b-i', host).setAttribute('style', sevVars(z.sev)); $('.b-c', host).setAttribute('style', sevVars(cpp < 50 ? 'critical' : cpp < 60 ? 'severe' : 'normal'));
      var dt = $('.ic-dot', host); dt.setAttribute('cx', f1(X(v))); dt.setAttribute('cy', f1(Y(B.icp)));
      $('.b-t', host).innerHTML = verdict(z.sev, z.text); rg.setAttribute('aria-valuetext', 'ICP ' + B.icp);
    }
    rg.value = 0; rg.addEventListener('input', paint); paint();
  }

  /* ------------------------------------------------------------ 2) CPP calculator */
  function Cpp(host, data) {
    var D = data.iccpp, ear = false;
    host.classList.add('ic');
    host.innerHTML = '<div class="card"><div class="c-eq"><span><small>MAP</small><b class="c-m"></b></span><i>−</i><span><small>ICP</small><b class="c-i"></b></span><i>=</i><span class="c-c"><small>CPP</small><b></b></span></div>' +
      '<div class="ic-gauge" aria-hidden="true"><u style="left:' + (60 / 120 * 100) + '%;width:' + (10 / 120 * 100) + '%"></u><i></i><span style="left:' + (65 / 120 * 100) + '%">60–70</span></div>' +
      range('c-mr', 'MAP (mmHg)', 40, 130, 1, 1) + range('c-ir', 'ICP (mmHg)', 0, 50, 1, 1) + '<div class="c-t" aria-live="polite"></div>' +
      '<p class="ic-q">Where is the arterial line leveled?</p><div class="ic-chips" style="--n:2" role="group" aria-label="Arterial line level"><button type="button" class="chip-b c-e" data-e="0">' + icon('heart') + '<span>Heart</span></button><button type="button" class="chip-b c-e" data-e="1">' + icon('brain') + '<span>Ear (tragus)</span></button></div><div class="c-x" aria-live="polite"></div></div>' + fine(D.note);
    var m = $('.c-mr', host), p = $('.c-ir', host); m.value = D.map; p.value = D.icp;
    function paint() {
      var c = m.value - p.value, z = c >= 60 && D.high && +p.value > D.high.over ? D.high : zone(D.zones, c);
      $('.c-m', host).textContent = $('.c-mr-o', host).textContent = m.value; $('.c-i', host).textContent = $('.c-ir-o', host).textContent = p.value; $('.c-c b', host).textContent = String(c).replace('-', '−');
      $('.c-c', host).setAttribute('style', sevVars(z.sev)); $('.ic-gauge i', host).style.left = clamp(c / 120 * 100, 0, 100) + '%';
      $('.c-t', host).innerHTML = verdict(z.sev, z.text);
      pressed($$('.c-e', host), function (b) { return (b.dataset.e === '1') === ear; });
      $('.c-x', host).innerHTML = verdict(ear ? 'normal' : 'moderate', ear ? D.ear.on : D.ear.off.replace('{lo}', String(c - 13).replace('-', '−')).replace('{hi}', String(c - 10).replace('-', '−')));
    }
    [m, p].forEach(function (r) { r.addEventListener('input', paint); $$('.ic-pm', r.parentNode).forEach(function (b) { b.addEventListener('click', function () { r.value = +r.value + +b.dataset.d; paint(); }); }); });
    each(host, '.c-e', function (b) { ear = b.dataset.e === '1'; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 3) three monitors */
  function Mon(host, data) {
    var D = data.icmon;
    host.classList.add('ic');
    host.innerHTML = '<div class="card">' + chips(D.items, 'm-b', 3) + '<div class="ic-two"><div class="m-f"></div><div class="m-r" aria-live="polite"></div></div></div>' + fine(D.note);
    function dev(id, cur) {
      var on = id === cur ? ' on' : '';
      if (id === 'evd') return '<g class="ic-dev' + on + '" data-id="evd"><path class="hit" d="M150 84L188 2L250 2V60"/><path class="t" d="M149 86L186 6C194 -14 246 -16 250 20V56"/><rect class="ch" x="238" y="54" width="24" height="42" rx="6"/><path class="cw" d="M240 80h20v8a6 6 0 0 1 -6 6h-8a6 6 0 0 1 -6 -6z"/><circle class="tip" cx="149" cy="86" r="5"/></g>';
      if (id === 'bolt') return '<g class="ic-dev' + on + '" data-id="bolt"><path class="hit" d="M94 64L66 2"/><path class="t" d="M94 62L76 24"/><path class="bo" d="M66 22l18 -9 6 14 -18 9z"/><path class="w" d="M74 14C66 -8 40 -10 8 -8"/><circle class="tip" cx="94" cy="63" r="5"/></g>';
      return '<g class="ic-dev' + on + '" data-id="o2"><path class="hit" d="M74 112L10 60"/><path class="t" d="M76 112L36 76"/><path class="bo" d="M24 76l12 -14 11 10 -12 14z"/><path class="w" d="M28 66C16 56 10 50 2 50"/><circle class="tip" cx="76" cy="112" r="5"/><circle class="halo" cx="76" cy="112" r="15"/></g>';
    }
    function show(i) {
      var x = D.items[i];
      pressed($$('.m-b', host), function (b) { return +b.dataset.i === i; });
      $('.m-f', host).innerHTML = headSVG({ rim: 8, ven: 1.1, vb: '-6 -22 276 252', over: D.items.map(function (y) { return y.id === x.id ? '' : dev(y.id, x.id); }).join('') + dev(x.id, x.id) }, 'Head from the front with three devices; ' + x.label + ' is highlighted');
      $('.m-r', host).innerHTML = x.rows.map(row).join('');
      each(host, '.ic-dev', function (g) { D.items.forEach(function (y, n) { if (y.id === g.dataset.id) show(n); }); });
    }
    each(host, '.m-b', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 4) level lab (3 px = 1 cm) */
  // s: {icp (true mmHg), order (cmH2O), zero (cm), ear (cm), shut}
  function levelAt(s) {
    var e = s.zero - s.ear, trip = s.order + e, p = s.icp * K;
    return { err: e, trip: trip, shown: Math.round(s.icp - e / K), flow: s.shut ? 0 : Math.max(0, p - trip) };
  }
  function Level(host, data) {
    var D = data.iclevel, ho = D.start, od = D.order, bed = 0, shut = false, moved = false, X0 = 254, Y0 = 254, z;
    function ear() { var r = D.hob[ho] * Math.PI / 180; return Math.round(bed + (209 * Math.sin(r) + 34 * Math.cos(r)) / 3); }
    function Y(cm) { return Y0 - 3 * cm; }
    host.classList.add('ic');
    host.innerHTML = '<div class="card ic-two"><div><svg class="ic-svg l-s" viewBox="0 -28 352 306" role="img" aria-label="Patient in bed seen from the side. A drain rack on a pole has a zero pointer and a drip chamber above it. The dashed line marks the ear.">' +
      '<path class="ic-floor" d="M0 274H352"/><path class="ic-pole" d="M326 -20V272"/><g class="l-bed"><path class="ic-frame" d="M10 20H330M40 20V60M296 20V60"/><path class="ic-mat" d="M0 7H76"/><g class="l-up"><path class="ic-mat" d="M4 7H-244"/><rect class="ic-pil" x="-240" y="-15" width="58" height="17" rx="8"/><path class="ic-skin" d="M-186 -12C-180 -18 -172 -22 -162 -24L-162 -44C-174 -42 -182 -44 -188 -42Z"/><circle class="ic-skin" cx="-212" cy="-37" r="27"/><path class="ic-hair" d="M-230 -17A27 27 0 0 1 -222 -62C-230 -49 -228 -33 -216 -12Z"/><path class="ic-face" d="M-216 -50h7M-197 -54q5 4 2 9"/><path class="ic-gown" d="M-172 0C-178 -28 -168 -52 -150 -56C-120 -64 -90 -60 -62 -52C-40 -46 -16 -48 6 -42V0Z"/><circle class="ic-ear" cx="-209" cy="-34" r="5.500"/><path class="ic-cath" d="M-220 -62C-224 -74 -214 -80 -206 -78"/></g><path class="ic-blan" d="M-14 2C-16 -32 0 -44 24 -40C44 -38 60 -32 78 -32V2Z"/></g>' +
      '<path class="ic-eline"/><text class="ic-elt"></text><path class="ic-tube"/>' +
      '<g class="l-rack"><rect class="hit" x="236" y="-70" width="116" height="112"/><rect class="ic-board" x="292" y="-62" width="56" height="92" rx="8"/><g class="l-ch"><rect class="ic-cham" x="298" y="0" width="22" height="32" rx="5"/><path class="ic-cwat" d="M300 22h18v6a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z"/><path class="ic-lip" d="M286 0H322"/></g><path class="ic-zero" d="M292 0L274 -8V8Z"/><text x="335" y="5" text-anchor="middle">0</text><text class="l-ot" x="336" text-anchor="middle"></text><path class="ic-grip" d="M334 14l-6 6h12zM334 28l-6 -6h12z"/></g>' +
      '<g class="l-drip"></g></svg></div><div><div class="ic-nums"><div class="l-i"><small>ICP on screen</small><b></b></div><div class="l-f"><small>Drainage</small><b></b></div></div>' +
      '<div class="ic-chips l-top" style="--n:2"><button type="button" class="chip-b l-c"></button><button type="button" class="chip-b l-e">' + icon('target') + '<span>Level to the ear</span></button></div>' +
      range('l-r', 'Rack height', 10, 76, 1, 1) +
      '<div class="ic-mv"><div role="group" aria-label="Head of bed">' + D.hob.map(function (h, i) { return '<button type="button" class="chip-b l-h" data-i="' + i + '">' + (i ? '' : 'Head ') + h + '°</button>'; }).join('') + '</div><div role="group" aria-label="Bed height and drain order"><button type="button" class="chip-b l-b"></button>' + D.orders.map(function (o, i) { return '<button type="button" class="chip-b l-o" data-i="' + i + '">' + (i ? '' : 'Order ') + '+' + o + '</button>'; }).join('') + '</div></div>' +
      '</div><div class="ic-wide l-t" aria-live="polite"></div></div>' + fine(D.note);
    var rg = $('.l-r', host), rack = $('.l-rack', host), svg = $('.l-s', host); z = ear();
    function paint() {
      var E = ear(), L = levelAt({ icp: D.icp, order: D.orders[od], zero: z, ear: E, shut: shut }), r = D.hob[ho] * Math.PI / 180, e = L.err, ey = Y(E), zy = Y(z), good = Math.abs(e) <= 1;
      $('.l-bed', host).setAttribute('transform', 'translate(' + X0 + ' ' + (Y0 - 3 * bed) + ')'); $('.l-up', host).setAttribute('transform', 'rotate(' + D.hob[ho] + ')');
      var ex = X0 - 209 * Math.cos(r) + 34 * Math.sin(r);
      $('.ic-eline', host).setAttribute('d', 'M' + f1(ex) + ' ' + f1(ey) + 'H290');
      var t = $('.ic-elt', host); t.setAttribute('x', 8); t.setAttribute('y', -10); t.textContent = good ? 'zero = ear' : Math.abs(e) + ' cm too ' + (e > 0 ? 'high' : 'low');
      svg.classList.toggle('good', good); svg.classList.toggle('shut', shut);
      rack.setAttribute('transform', 'translate(0 ' + f1(zy) + ')');
      var oy = -3 * D.orders[od]; $('.l-ch', host).setAttribute('transform', 'translate(0 ' + oy + ')');
      var ot = $('.l-ot', host); ot.setAttribute('y', oy + 5); ot.textContent = '+' + D.orders[od];
      var cx = X0 - 206 * Math.cos(r) + 78 * Math.sin(r), cy = Y0 - 3 * bed - 206 * Math.sin(r) - 78 * Math.cos(r);
      $('.ic-tube', host).setAttribute('d', 'M' + f1(cx) + ' ' + f1(cy) + 'C' + f1(cx + 50) + ' ' + f1(cy + 6) + ' 210 ' + f1(zy + oy + 34) + ' 286 ' + f1(zy + oy));
      var n = L.flow > 10 ? 3 : L.flow > 3 ? 1 : 0, dr = ''; for (var i = 0; i < n; i++) dr += '<circle cx="' + 309 + '" cy="' + f1(zy + oy + 6 + i * 6) + '" r="2.600"/>'; $('.l-drip', host).innerHTML = dr;
      $('.l-i b', host).textContent = shut ? L.shown : '––'; $('.l-f b', host).textContent = shut ? 'closed' : e < -1 ? 'too fast' : L.flow > .5 ? (e > 1 ? 'too slow' : 'as ordered') : 'none';
      $('.l-i', host).setAttribute('style', sevVars(!shut ? 'info' : good ? 'normal' : 'severe')); $('.l-f', host).setAttribute('style', sevVars(shut ? 'info' : e < -1 ? 'critical' : good ? 'normal' : 'severe'));
      $('.l-c', host).innerHTML = icon(shut ? 'icdrain' : 'icclamp') + '<span>' + (shut ? 'Open the drain' : 'Close the drain') + '</span>';
      $('.l-b', host).textContent = bed ? 'Bed down' : 'Bed up'; rg.value = z; $('.l-r-o', host).textContent = good ? 'at the ear' : Math.abs(e) + ' cm too ' + (e > 0 ? 'high' : 'low'); rg.setAttribute('aria-valuetext', $('.l-r-o', host).textContent);
      pressed($$('.l-h', host), function (b) { return +b.dataset.i === ho; }); pressed($$('.l-o', host), function (b) { return +b.dataset.i === od; });
      var sev, x, off = Math.abs(D.icp - L.shown);
      if (moved && !shut && !good) { sev = 'critical'; x = '<b>You moved him with the drain open.</b> ' + (e < 0 ? 'Now it is ' + -e + ' cm too low: CSF pours out. ' : 'Now it is ' + e + ' cm too high: it ' + (L.flow > .5 ? 'drains too little. ' : 'cannot drain. ')) + 'Close first, move, level, then open.'; }
      else if (good) { sev = 'normal'; x = shut ? '<b>Level and closed: ' + L.shown + ' is a true ICP.</b> Now open it again. Never leave it closed by accident.' : '<b>Level.</b> CSF spills only when his pressure is above the ordered ' + D.orders[od] + ' cmH₂O. Close it for a moment to read the ICP.'; }
      else if (e < 0) { sev = 'critical'; x = shut ? '<b>Too low = reads too high, by ' + off + '.</b> And when you open it, too much CSF will run out.' : '<b>Too low = drains too much.</b> Headache, collapsed ventricles, torn veins (subdural). An unsecured aneurysm can bleed again.'; }
      else { sev = 'severe'; x = shut ? '<b>Too high = reads too low, by ' + off + '.</b> A high ICP can hide.' : '<b>Too high = drains too little.</b> CSF backs up and ICP climbs while the chamber looks calm.'; }
      $('.l-t', host).innerHTML = verdict(sev, x);
    }
    function set(n) { z = clamp(Math.round(n), 10, 76); moved = false; paint(); }
    rg.addEventListener('input', function () { set(+rg.value); });
    each(host, '.ic-pm', function (b) { set(z + +b.dataset.d); });
    each(host, '.l-h', function (b) { if (ho !== +b.dataset.i) { ho = +b.dataset.i; moved = !shut; paint(); } });
    each(host, '.l-b', function () { bed = bed ? 0 : 10; moved = !shut; paint(); });
    each(host, '.l-o', function (b) { od = +b.dataset.i; paint(); });
    each(host, '.l-c', function () { shut = !shut; moved = false; paint(); });
    each(host, '.l-e', function () { set(ear()); });
    var on = false, dy = 0;
    function at(e) { var q = svg.getBoundingClientRect(); return (Y0 + 28 - (e.clientY - q.top) / q.height * 306) / 3; }
    rack.addEventListener('pointerdown', function (e) { on = true; dy = z - at(e); try { rack.setPointerCapture(e.pointerId); } catch (x) { /* synthetic pointer */ } e.preventDefault(); });
    rack.addEventListener('pointermove', function (e) { if (on) set(at(e) + dy); });
    ['pointerup', 'pointercancel'].forEach(function (n) { rack.addEventListener(n, function () { on = false; }); });
    paint();
  }

  /* ------------------------------------------------------------ 5) mmHg and cmH2O */
  function Unit(host, data) {
    var D = data.icunit, i, s = '';
    function X(mm) { return 24 + mm / 25 * 304; }
    for (i = 0; i <= 25; i += 5) s += '<path class="ic-ax" d="M' + f1(X(i)) + ' 34V44"/><text x="' + f1(X(i)) + '" y="28" text-anchor="middle">' + i + '</text>';
    for (i = 0; i <= 30; i += 5) s += '<path class="ic-ax" d="M' + f1(X(i / K)) + ' 50V60"/><text x="' + f1(X(i / K)) + '" y="75" text-anchor="middle">' + i + '</text>';
    host.classList.add('ic');
    host.innerHTML = '<div class="card"><h3>mmHg or cmH₂O?</h3><svg class="ic-svg ic-unit" viewBox="0 0 352 96" role="img" aria-label="Two scales side by side: 10 mmHg equals about 14 cmH2O"><rect class="ic-sc" x="24" y="38" width="304" height="18" rx="9"/>' + s + '<text class="s" x="4" y="12">mmHg (monitor)</text><text class="s" x="4" y="93">cmH₂O (drip chamber)</text><path class="ic-mk"/></svg>' +
      range('u-r', 'Slide', 0, 25, 1, 1) + '<div class="u-t" aria-live="polite"></div></div>';
    var r = $('.u-r', host); r.value = D.start;
    function paint() { var v = +r.value; $('.ic-mk', host).setAttribute('d', 'M' + f1(X(v)) + ' 32V62'); $('.u-r-o', host).textContent = v + ' mmHg = ' + Math.round(v * K) + ' cmH₂O'; $('.u-t', host).innerHTML = verdict('info', D.text); }
    r.addEventListener('input', paint); each(host, '.ic-pm', function (b) { r.value = +r.value + +b.dataset.d; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 6) stopcock */
  function Stop(host, data) {
    var D = data.icstop;
    host.classList.add('ic');
    host.innerHTML = '<div class="card">' + chips(D.modes, 's-b', 4) + '<div class="ic-two"><div class="s-f"></div><div class="s-t" aria-live="polite"></div></div><p class="ic-q">' + esc(D.chipsTitle) + '</p><ul class="ic-tags">' + D.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' + fine(D.note);
    function show(i) {
      var x = D.modes[i], id = x.id, up = id === 'drain', rt = id === 'read' || id === 'drain', ang = { drain: 180, read: 0, clamp: 270, zero: 270 }[id], s = '', w;
      function pipe(d, on, c) { s += '<path class="ic-pw" d="' + d + '"/><path class="ic-pi ' + (on ? c || 'on' : 'off') + '" d="' + d + '"/>'; }
      pipe('M84 128H172', id === 'drain' || id === 'read'); pipe('M172 128V84', up); pipe('M172 128H262', rt || id === 'zero', id === 'zero' ? 'air' : 'on');
      s += '<circle class="ic-skin" cx="48" cy="126" r="36"/><path class="ic-face" d="M22 118h9M18 134q6 4 11 1"/><circle class="ic-ear" cx="56" cy="128" r="5"/><path class="ic-hair" d="M40 91A36 36 0 1 1 62 159C74 140 78 104 40 91Z"/>';
      s += '<rect class="ic-cham" x="154" y="20" width="36" height="62" rx="8"/><path class="ic-cwat" d="M157 58h30v14a7 7 0 0 1 -7 7h-16a7 7 0 0 1 -7 -7z"/>' + (up ? '<circle class="ic-dp" cx="172" cy="34" r="4"/><circle class="ic-dp" cx="172" cy="48" r="4"/>' : '') + '<text x="198" y="38">chamber</text>';
      w = id === 'read' ? wavePath(.25, 262, 338, 122, 29) : id === 'zero' ? 'M262 136H338' : id === 'drain' ? 'M262 118q19 -8 38 0t38 0' : 'M262 118H338';
      s += '<rect class="ic-scr" x="254" y="82" width="92" height="68" rx="8"/><path class="ic-trace" d="' + w + '"/><text class="ic-sn" x="300" y="142" text-anchor="middle"></text><text x="300" y="168" text-anchor="middle">monitor</text>';
      s += '<g transform="translate(172 128)"><circle class="ic-kn" r="17"/><g transform="rotate(' + ang + ')"><path class="ic-hd" d="M-5 4V-30h10V4z"/></g><circle r="4" class="ic-kc"/></g>';
      if (id === 'zero') s += '<path class="ic-airr" d="M238 156V136m-6 7l6 -7 6 7"/><text x="232" y="176" text-anchor="middle">room air</text>';
      s += '<text x="172" y="176" text-anchor="middle" class="s">' + (id === 'zero' ? '' : id === 'drain' ? 'all paths open' : id === 'read' ? 'off to chamber' : 'off to patient') + '</text>';
      pressed($$('.s-b', host), function (b) { return +b.dataset.i === i; });
      $('.s-f', host).innerHTML = '<svg class="ic-svg" viewBox="0 8 352 176" role="img" aria-label="Stopcock between the patient, the drip chamber and the monitor: ' + esc(x.label) + '">' + s + '</svg>';
      $('.s-t', host).innerHTML = '<div class="ic-nums one"><div style="' + sevVars(x.sev) + '"><small>Screen</small><b>' + esc(x.icp) + '</b></div></div>' + verdict(x.sev, x.text);
    }
    each(host, '.s-b', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 7) waveforms (drawn shapes, zoomed in) */
  function g(t, c, w) { var q = (t - c) / w; return Math.exp(-q * q); }
  function peaks(s) { return [1 - .22 * s, .7 + .62 * s, .46 + .3 * s]; }
  function beat(t, s) { var a = peaks(s); return Math.max(a[0] * g(t, .17, .075), a[1] * g(t, .36, .095 + .02 * s), a[2] * g(t, .57, .1), .16 * g(t, .75, .16)) + .1 * g(t, .4, .3); }
  function wavePath(s, x0, x1, base, amp) { var d = '', x, per = (x1 - x0) / 2; for (x = x0; x <= x1; x += 1) d += (x > x0 ? 'L' : 'M') + x + ' ' + f1(base - amp * beat(((x - x0) / per) % 1, s)); return d; }
  function waveFig(s, marks) {
    var amp = 62 + 3 * s, d = '', x, per = 117, base = 128, a = peaks(s), m = '';
    for (x = 0; x <= 352; x += 1) d += (x ? 'L' : 'M') + x + ' ' + f1(base - amp * beat((x / per) % 1, s));
    if (marks !== false) [.17, .36, .57].forEach(function (t, i) { m += '<text class="ic-pk' + (i === 1 && a[1] > a[0] ? ' hot' : '') + '" x="' + f1(per + t * per + (i ? i === 2 ? 5 : 1 : -7)) + '" y="' + f1(base - amp * beat(t, s) - 7) + '" text-anchor="middle">P' + (i + 1) + '</text>'; });
    return '<svg class="ic-svg ic-strip" viewBox="0 0 352 144" role="img" aria-label="ICP waveform with three peaks; ' + (a[1] > a[0] ? 'the second peak is the tallest' : 'the first peak is the tallest, then lower and lower') + '"><rect class="ic-scr" width="352" height="144" rx="10"/><path class="ic-trace" d="' + d + '"/>' + m + '</svg>';
  }
  function flatFig(id) {
    var d = '', x;
    if (id === 'plateau') {
      for (x = 34; x <= 344; x += 2) { var q = (x - 34) / 310, v = 18 + 40 * (1 / (1 + Math.exp(-(q - .22) * 90)) - 1 / (1 + Math.exp(-(q - .42) * 90)) + 1 / (1 + Math.exp(-(q - .64) * 90)) - 1 / (1 + Math.exp(-(q - .86) * 90))) + 1.4 * Math.sin(x); d += (d ? 'L' : 'M') + x + ' ' + f1(118 - v * 1.5); }
      return '<svg class="ic-svg ic-strip" viewBox="0 0 352 144" role="img" aria-label="One hour trend: ICP jumps from about 18 to nearly 60 twice and stays there for many minutes"><rect class="ic-scr" width="352" height="144" rx="10"/><path class="ic-gr" d="M34 43H344M34 85H344"/><text class="ic-w" x="30" y="47" text-anchor="end">50</text><text class="ic-w" x="30" y="89" text-anchor="end">22</text><path class="ic-trace" d="' + d + '"/><text class="ic-w" x="34" y="137">0</text><text class="ic-w" x="344" y="137" text-anchor="end">60 minutes</text></svg>';
    }
    for (x = 0; x <= 352; x += 2) d += (x ? 'L' : 'M') + x + ' ' + f1(id === 'flat' ? 88 : 88 - 9 * Math.sin(x / 117 * 6.283));
    return '<svg class="ic-svg ic-strip" viewBox="0 0 352 144" role="img" aria-label="' + (id === 'flat' ? 'A flat line' : 'A low, rounded wave without peaks') + '"><rect class="ic-scr" width="352" height="144" rx="10"/><path class="ic-trace" d="' + d + '"/></svg>';
  }
  function Wave(host, data) {
    var D = data.icwave, m = 0;
    host.classList.add('ic');
    host.innerHTML = '<div class="card">' + chips(D.modes, 'w-b', 4) + '<div class="w-f"></div><div class="w-s">' + range('w-r', 'How stiff is the brain?', 0, 100, 1) + '<div class="ic-ends"><span>soft, has room</span><span>stiff, no room</span></div></div><div class="w-t" aria-live="polite"></div></div>';
    var r = $('.w-r', host); r.value = 10;
    function paint() {
      var id = D.modes[m].id, v = +r.value, x = id === 'live' ? zone(D.live, v) : D[id];
      pressed($$('.w-b', host), function (b) { return +b.dataset.i === m; });
      $('.w-s', host).hidden = id !== 'live'; $('.w-f', host).innerHTML = id === 'live' ? waveFig(v / 100) : flatFig(id);
      $('.w-r-o', host).textContent = 'ICP ' + Math.round(8 + v * .24);
      $('.w-t', host).innerHTML = verdict(x.sev, x.text) + row(['hand', 'You do', x.do, 'do']);
    }
    r.addEventListener('input', paint); each(host, '.w-b', function (b) { m = +b.dataset.i; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 8) read the CSF */
  function tubeSVG(id) {
    return '<svg viewBox="0 0 60 74" aria-hidden="true"><path class="ic-tb" d="M30 0V12"/>' + (id === 'none' ? '' : '<circle class="cs-' + id + '" cx="30" cy="22" r="4"/>') + '<rect class="ic-cham" x="12" y="10" width="36" height="58" rx="8"/><path class="cs-' + id + '" d="M15 36h30v20a9 9 0 0 1 -9 9H24a9 9 0 0 1 -9 -9z"/>' +
      (id === 'none' ? '' : '<circle class="cs-' + id + '" cx="30" cy="22" r="4"/>') + (id === 'cloud' ? '<path class="ic-fl" d="M20 44h4M30 50h5M22 57h5M36 42h4"/>' : '') + (id === 'none' ? '<path class="ic-xx" d="M22 14l16 16M38 14l-16 16"/>' : '') + '</svg>';
  }
  function Csf(host, data) {
    var D = data.iccsf;
    host.classList.add('ic');
    host.innerHTML = '<div class="card"><div class="ic-6" role="group" aria-label="What is in the chamber?">' + D.items.map(function (x, i) { return '<button type="button" class="f-b" data-i="' + i + '">' + tubeSVG(x.id) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="f-r" aria-live="polite"></div></div>';
    function show(i) { var x = D.items[i]; pressed($$('.f-b', host), function (b) { return +b.dataset.i === i; }); $('.f-r', host).innerHTML = '<div class="ic-hd2" style="' + sevVars(x.sev) + '">' + esc(x.name || x.label) + '</div>' + x.rows.map(row).join(''); }
    each(host, '.f-b', function (b) { show(+b.dataset.i); });
    show(D.start || 0);
  }
  function Out(host, data) {
    var D = data.icout, s = '', i;
    for (i = 0; i <= 40; i += 10) s += '<path class="ic-ax" d="M88 ' + (150 - i * 3) + 'h12"/><text x="106" y="' + (155 - i * 3) + '">' + i + '</text>';
    host.classList.add('ic');
    host.innerHTML = '<div class="card ic-o"><svg class="ic-svg" viewBox="0 0 150 168" role="img" aria-label="Drip chamber filling over one hour"><rect class="ic-cham" x="24" y="16" width="64" height="142" rx="12"/><path class="ic-cwat o-w"/>' + s + '<path class="ic-lim" d="M18 90H100"/></svg><div>' + range('o-r', 'This hour', 0, 40, 1, 1) + '<div class="o-t" aria-live="polite"></div></div></div>' + fine(D.note);
    var r = $('.o-r', host); r.value = D.start;
    function paint() { var v = +r.value, z = zone(D.zones, v), y = 150 - v * 3; $('.o-w', host).setAttribute('d', v ? 'M27 ' + y + 'H85V150a5 5 0 0 1 -5 5H32a5 5 0 0 1 -5 -5Z' : ''); $('.o-r-o', host).textContent = v + ' mL'; $('.o-t', host).innerHTML = verdict(z.sev, z.text); }
    r.addEventListener('input', paint); each(host, '.ic-pm', function (b) { r.value = +r.value + +b.dataset.d; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 9) put it in order */
  function Order(host, data) {
    var D = data.icorder, done, miss, show;
    host.classList.add('ic');
    function start() { done = []; miss = 0; show = shuffle(D.items); paint(); }
    function get(id) { return D.items.filter(function (x) { return x.id === id; })[0]; }
    function paint(msg, foc) {
      var end = done.length === D.items.length;
      host.innerHTML = '<div class="card"><h3 tabindex="-1" class="r-h">' + icon('list') + esc(D.title) + '</h3>' + (D.intro && !done.length ? '<p class="r-i">' + D.intro + '</p>' : '') +
        '<ol class="r-d">' + done.map(function (id) { return '<li><b>' + esc(get(id).text) + '</b></li>'; }).join('') + '</ol>' +
        (end ? verdict('normal', '<b>' + (miss ? miss + (miss === 1 ? ' slip. ' : ' slips. ') : 'No slips. ') + '</b>' + D.done) + '<button type="button" class="btn btn-ghost r-a">' + icon('refresh') + 'Again</button>' :
          '<p class="ic-q">' + (done.length ? 'What next?' : 'Tap what comes first') + '</p><div class="r-o">' + show.filter(function (x) { return done.indexOf(x.id) < 0; }).map(function (x) { return '<button type="button" class="r-b" data-id="' + esc(x.id) + '">' + esc(x.text) + '</button>'; }).join('') + '</div><div class="r-m" aria-live="polite">' + (msg || '') + '</div>') + '</div>';
      each(host, '.r-b', function (b) {
        var x = get(b.dataset.id);
        if (x.after.every(function (a) { return done.indexOf(a) >= 0; })) { done.push(x.id); paint(verdict('normal', x.why), 1); }
        else { miss += 1; b.classList.add('no'); $('.r-m', host).innerHTML = verdict('severe', '<b>Not yet.</b> ' + x.early); }
      });
      each(host, '.r-a', function () { start(); $('.r-h', host).focus({ preventScroll: true }); });
      if (foc) $('.r-h', host).focus({ preventScroll: true });
    }
    start();
  }

  /* ------------------------------------------------------------ 10) tap one, read its rows */
  function Pick(host, data) {
    var D = data.icpick;
    host.classList.add('ic');
    host.innerHTML = '<div class="card">' + chips(D.items, 'p-b', D.cols || 3) + '<div class="p-r" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) {
      var x = D.items[i];
      $$('.p-b', host).forEach(function (b, n) { b.setAttribute('style', sevVars(D.items[n].sev || 'info')); });
      pressed($$('.p-b', host), function (b) { return +b.dataset.i === i; });
      $('.p-r', host).innerHTML = (x.art ? '<div class="p-a">' + x.art + '</div>' : '') + '<div>' + x.rows.map(row).join('') + '</div>'; $('.p-r', host).classList.toggle('has', !!x.art);
    }
    each(host, '.p-b', function (b) { show(+b.dataset.i); });
    show(D.start || 0);
  }

  function foldRefs() {
    var ul = $('.refs ul') || $('.refs ol'); if (!ul) return;
    var d = document.createElement('details'), m = document.createElement('summary'); d.className = 'ic-refs';
    m.textContent = 'Show the ' + ul.children.length + ' sources'; ul.parentNode.insertBefore(d, ul); d.appendChild(m); d.appendChild(ul);
  }

  S.register('icbox', Box, 'icbox'); S.register('iccpp', Cpp, 'iccpp'); S.register('icmon', Mon, 'icmon'); S.register('iclevel', Level, 'iclevel'); S.register('icunit', Unit, 'icunit'); S.register('icstop', Stop, 'icstop');
  S.register('icwave', Wave, 'icwave'); S.register('iccsf', Csf, 'iccsf'); S.register('icout', Out, 'icout'); S.register('icorder', Order, 'icorder'); S.register('icpick', Pick, 'icpick');
  window.IcpUI = { K: K, boxAt: boxAt, levelAt: levelAt, waveFig: waveFig, foldRefs: foldRefs };
})();
