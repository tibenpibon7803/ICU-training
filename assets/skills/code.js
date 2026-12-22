/*!
 * CodeUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/code-blue.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js; styles in code.css. All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   cbfirst  { intro (html), items:[{id, label, icon, sec (seconds it takes), after:[ids that come first], early (html), why (html), trap?: true}],
 *              show:[ids as displayed], slow (seconds lost per wrong tap), done (html; {t} = time of the first shock) }   tap the actions in order
 *   cbroom   { roles:[{id, label, icon, x, y (percent of the map), color, stand (html), job (html), say (html)}],
 *              arrive:[{label, role (id), text (html)}] }                               drawn room from above
 *   cbloop   { rounds:[{lead, options:[{text, ok?, why (html)}], after}], done (html) }
 *   cblab    { presets:[{label, v:{rate, depth, lean, off, vent}}], note (html), tips:{...} (html) }   teaching model is in this file (lab())
 *   cbsafe   { spots:[{id, x, y, label, bad (html), fix (html)}] (ids: oxy, pads, patch, sync, hand), steps:[{id, label, icon, text (html), no (html)}], note (html) }
 *   cbrun    { scenarios:[{id, label, sub, who (html), checks:[{r:'vf'|'org'|'flat', pulse?, say (html), co2}], epi:'shock2'|'now',
 *                ask?:{at (s), q (html), options, log}, sum (html)}], note (html) }      recorder / medication nurse simulator, runs on an accelerated clock
 *   cbht     { items:[{id, g:'H'|'T', label, icon, clue (html), nurse (html), team (html)}], cases:[{text (html), a (id), why (html)}] }
 *   cbrosc   { intro (html), tiles:[{label, value, icon, act? (true = needs action now), text (html)}], done (html) }
 *
 * PUBLIC: window.CodeUI = { lab }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('CodeUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    press: '<path d="M8 3v7M16 3v7M8 10c0 2 1.5 3 4 3s4-1 4-3M12 13v3"/><path d="M3 20h4l2-3h6l2 3h4"/>',
    bagm: '<ellipse cx="9" cy="9" rx="6.5" ry="4.5"/><path d="M15.5 9H19M19 5.5v7l3 2v-11zM6 13.5 4 20"/>',
    pads: '<rect x="3" y="4" width="8" height="7" rx="2"/><rect x="13" y="13" width="8" height="7" rx="2"/><path d="M13 5h5v5M6 19h4v-5"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M9 10h6M9 14h6M9 17.5h3"/>',
    lead: '<circle cx="12" cy="6" r="3"/><path d="M12 9v7M12 11l-6 3M12 11l6 3M9 22l3-6 3 6"/>',
    run: '<circle cx="14" cy="4.5" r="2"/><path d="M13 8l-4 5 4 3v5M9 13l-2 4H4M13 8l3 4h3M13 8H9L7 11"/>',
    fam: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2.5 20v-2a5.5 5.5 0 0 1 11 0v2M14.5 20v-2.5a4 4 0 0 1 7 0V20"/>',
    cart: '<rect x="4" y="4" width="15" height="14" rx="1.5"/><path d="M4 8.5h15M4 13h15M10 6.3h3M10 10.8h3M10 15.5h3"/><circle cx="7" cy="20.5" r="1.3"/><circle cx="16" cy="20.5" r="1.3"/>',
    noch: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
    pulseh: '<path d="M3 14c3-1 5-1 7-4l2-3c1-1.500 3-.5 2.500 1L13 12h6a2 2 0 0 1 0 4h-2M3 20h9c3 0 5-1 6-4"/>',
    baby: '<circle cx="12" cy="7" r="4"/><path d="M6 21c0-5 2.500-8 6-8s6 3 6 8"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    talk: '<path d="M4 4h16v11H11l-5 5v-5H4z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="cb-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function choices(list, cls) { return '<div class="cb-opts">' + shuffle(list.map(function (o, i) { return i; })).map(function (i) { return '<button type="button" class="cb-o ' + (cls || '') + '" data-i="' + i + '">' + esc(list[i].text) + '</button>'; }).join('') + '</div>'; }

  /* ------------------------------------------------------------ 1) first 60 seconds */
  function person(x, y, col, arms, cls) {
    return '<g class="' + (cls || '') + '" transform="translate(' + x + ' ' + y + ')"><path d="M-15 62V24q0-12 15-12t15 12v38z" fill="' + col + '"/><path d="' + arms + '" fill="none" stroke="#e8b28a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle r="12" fill="#e8b28a"/><path d="M-12 -1a12 12 0 0 1 24 0q-12-7-24 0z" fill="#3b2a20"/></g>';
  }
  function scene(d) {
    var cpr = d.cpr && !d.stopped, up = !d.cpr, rot = up ? ' transform="rotate(24 190 122)"' : '';
    var s = '<rect width="360" height="190" rx="14" fill="#e8f1fa"/><rect y="160" width="360" height="30" fill="#cfdbe8"/>';
    s += '<g transform="translate(10 20)"><rect width="66" height="46" rx="6" fill="#10233a"/><path d="' + (d.shock ? 'M6 26h12l3-3 3 3h3l3-15 4 24 3-9h20' : 'M6 26c3-14 6 12 9 0s5-16 8 2 5 10 8-4 6-12 8 5 5 12 8-3 6-6 10 0') + '" fill="none" stroke="' + (d.shock ? '#51cf66' : '#ff8787') + '" stroke-width="2.4"/></g>';
    if (d.call) s += '<g><circle cx="336" cy="26" r="15" fill="#c92a2a"/><path d="M336 17v11M336 33v.5" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path class="cb-ring" d="M314 14a24 24 0 0 0 0 24" stroke="#c92a2a" stroke-width="3" fill="none"/></g>';
    // bed
    s += '<path d="M70 158v-22M300 158v-22" stroke="#5b6f86" stroke-width="7"/><circle cx="70" cy="162" r="6" fill="#33475e"/><circle cx="300" cy="162" r="6" fill="#33475e"/><rect x="50" y="130" width="270" height="9" rx="4" fill="#7b8fa6"/>';
    s += '<rect x="186" y="118" width="134" height="14" rx="6" fill="#fff" stroke="#9fb2c6" stroke-width="2"/>';
    if (d.cpr) s += person(138, 34, '#0e7c86', 'M-11 22 L-3 72 M11 22 L3 72', cpr ? 'cb-pump' : '');
    if (d.mask) s += person(42, 58, '#5f3dc4', 'M10 24 L40 42 M4 28 L36 50');
    if (d.pads) s += person(268, 44, '#1565c0', 'M-10 24 L-34 54 M10 24 L22 48');
    // head + trunk section
    s += '<g' + rot + '><rect x="50" y="118" width="142" height="14" rx="6" fill="#fff" stroke="#9fb2c6" stroke-width="2"/>' + (d.board ? '<rect x="98" y="114" width="78" height="6" rx="2" fill="#e67700"/>' : '') +
      '<path d="M98 100h94v18H98q-8-9 0-18z" fill="#a9c8e6"/><circle cx="80" cy="106" r="13" fill="' + (d.shock ? '#e8b28a' : '#c9b6b0') + '"/><path d="M68 112a13 13 0 0 1 0-12q4-6 12-7-6 8-12 19z" fill="#6b4a35"/>' +
      (d.mask ? '<path d="M74 93h14l3-9H71z" fill="#9ad7e0" stroke="#0e7c86" stroke-width="1.500"/><ellipse class="' + (d.stopped ? '' : 'cb-sq') + '" cx="81" cy="76" rx="17" ry="9" fill="#74c0fc" stroke="#1565c0" stroke-width="2"/>' : '<path d="M72 94h17l3-7H70z" fill="#ced4da" stroke="#5b6f86" stroke-width="1.500"/><path d="M80 87V66q0-20-22-22" fill="none" stroke="#5b6f86" stroke-width="4"/>') +
      (d.pads ? '<rect x="102" y="96" width="17" height="8" rx="2" fill="#ffd43b" stroke="#8f6b00"/><rect x="158" y="96" width="17" height="8" rx="2" fill="#ffd43b" stroke="#8f6b00"/>' : '') + '</g>';
    s += '<path d="M188 100h100q14 0 18 6l8 12H188z" fill="#a9c8e6"/>';
    if (d.pads) s += '<path d="M168 98q60-24 128 2" fill="none" stroke="#8f6b00" stroke-width="2.500"/><g transform="translate(292 74)"><rect width="52" height="34" rx="5" fill="#ffd43b" stroke="#8f6b00" stroke-width="2"/><rect x="5" y="5" width="28" height="17" rx="2" fill="#10233a"/><circle cx="42" cy="13" r="5" fill="#c92a2a"/></g><path d="M300 108v50M336 108v50" stroke="#8f6b00" stroke-width="4"/>';
    if (d.bolt) s += '<path class="cb-bolt" d="M146 52l-18 30h14l-6 24 24-34h-15l10-20z" fill="#ffd43b" stroke="#c92a2a" stroke-width="2.500"/>';
    return '<svg class="cb-scene" viewBox="0 0 360 190" role="img" aria-label="Side view of the bed. ' + (up ? 'Head up, mask on, nobody helping yet.' : 'Flat bed, compressions' + (d.mask ? ', bag and mask' : '') + (d.pads ? ', pads on' : '') + (d.shock ? ', first shock given' : '') + '.') + '">' + s + '</svg>';
  }
  function First(host, data) {
    var D = data.cbfirst, by = {}, need, done, t, slips, stamp;
    D.items.forEach(function (i) { by[i.id] = i; }); need = D.items.filter(function (i) { return !i.trap; }).length;
    host.classList.add('cb');
    host.innerHTML = '<div class="card cb-first"><div class="cb-bar"><span class="cb-clock" role="timer">' + icon('clock') + '<b></b></span><p>' + D.intro + '</p></div><div class="cb-pic"></div><div class="cb-acts">' + D.show.map(function (id) {
      return '<button type="button" class="cb-a" data-id="' + id + '">' + icon(by[id].icon) + '<span>' + esc(by[id].label) + '</span><i></i></button>';
    }).join('') + '</div><div class="cb-fb" aria-live="polite"></div></div>';
    function paint(bolt) {
      var o = {}; done.forEach(function (x) { o[x] = 1; });
      if (o.shock && !o.resume) o.stopped = 1; o.bolt = bolt;
      $('.cb-pic', host).innerHTML = scene(o); $('.cb-clock b', host).textContent = mmss(t);
    }
    function reset() {
      done = []; t = 0; slips = 0; stamp = 0; paint();
      $$('.cb-a', host).forEach(function (b) { b.className = 'cb-a'; b.disabled = false; $('i', b).textContent = ''; });
      $('.cb-fb', host).innerHTML = '<p class="cb-hint">The clock runs with every tap. A wrong tap costs ' + D.slow + ' seconds.</p>';
    }
    each(host, '.cb-a', function (b) {
      var it = by[b.dataset.id], fb = $('.cb-fb', host), miss = (it.after || []).filter(function (x) { return done.indexOf(x) < 0; });
      if (it.trap || miss.length) { t += D.slow; slips++; if (it.trap) { b.disabled = true; b.classList.add('no'); } paint(); fb.innerHTML = verdict('severe', '<b>' + (it.trap ? 'Not now.' : 'Not yet.') + '</b> ' + it.early); return; }
      t += it.sec; done.push(it.id); b.disabled = true; b.classList.add('yes'); $('i', b).textContent = done.length;
      if (it.id === 'shock') stamp = t;
      paint(it.id === 'shock');
      fb.innerHTML = verdict('normal', it.why);
      if (done.length === need) {
        fb.innerHTML = verdict('normal', it.why) + '<div class="cb-end"><h3>First shock at ' + mmss(stamp) + (slips ? ', ' + slips + (slips > 1 ? ' slips' : ' slip') : ', no slips') + '</h3><p>' + D.done.replace('{t}', mmss(stamp)) + '</p><button type="button" class="btn btn-ghost cb-again">' + icon('refresh') + 'Run it again</button></div>';
        $('.cb-again', host).addEventListener('click', reset);
      }
    });
    reset();
  }

  /* ------------------------------------------------------------ 2) room map */
  function roomSVG() {
    return '<svg viewBox="0 0 360 430" aria-hidden="true"><rect x="3" y="3" width="354" height="424" rx="14" fill="#eef4fa" stroke="#9fb2c6" stroke-width="5"/>' +
      '<path d="M3 352v58" stroke="#fff" stroke-width="9"/><path d="M3 352h44q0 34-44 58" fill="none" stroke="#7b8fa6" stroke-width="2.500" stroke-dasharray="5 4"/>' +
      '<rect x="122" y="74" width="116" height="270" rx="12" fill="#fff" stroke="#7b8fa6" stroke-width="4"/><rect x="140" y="82" width="80" height="46" rx="12" fill="#dbe7f3"/>' +
      '<path d="M150 158q-8 40-12 78M210 158q8 40 12 78" stroke="#c9b6b0" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M148 150q32-16 64 0l-4 92h-56z" fill="#a9c8e6"/><path d="M152 238h56l4 92h-64z" fill="#c8dced"/>' +
      '<circle cx="180" cy="112" r="21" fill="#c9b6b0"/><path d="M159 110a21 21 0 0 1 42 0q-20-14-42 0z" fill="#6b4a35"/>' +
      '<rect x="152" y="158" width="22" height="15" rx="4" fill="#ffd43b" stroke="#8f6b00" stroke-width="1.500"/><rect x="192" y="190" width="20" height="17" rx="4" fill="#ffd43b" stroke="#8f6b00" stroke-width="1.500"/><path d="M200 200q32-16 60-26M173 165q50-22 86 2" stroke="#8f6b00" stroke-width="2.200" fill="none"/>' +
      '<rect x="262" y="82" width="80" height="22" rx="5" fill="#ffd43b" stroke="#8f6b00" stroke-width="2"/><text x="302" y="97.500" text-anchor="middle">Defib</text><rect x="318" y="196" width="28" height="76" rx="5" fill="#c92a2a"/><path d="M318 215h28M318 234h28M318 253h28" stroke="#fff" stroke-width="2"/>' +
      '<rect x="20" y="24" width="72" height="42" rx="7" fill="#dbe7f3" stroke="#7b8fa6" stroke-width="2"/><text x="56" y="50" text-anchor="middle">Vent, O₂</text>' +
      '<rect x="56" y="196" width="46" height="14" rx="4" fill="#c3d0de"/></svg>';
  }
  function Room(host, data) {
    var D = data.cbroom, by = {};
    D.roles.forEach(function (r) { by[r.id] = r; });
    host.classList.add('cb');
    host.innerHTML = '<div class="card cb-roomc"><div class="cb-arr" role="group" aria-label="When do you arrive?">' + D.arrive.map(function (a, i) { return '<button type="button" class="chip-b" data-i="' + i + '" aria-pressed="false">' + esc(a.label) + '</button>'; }).join('') + '</div><p class="cb-arrt" aria-live="polite"></p>' +
      '<div class="cb-two"><div class="cb-map">' + roomSVG() + D.roles.map(function (r) {
        return '<button type="button" class="cb-r" data-id="' + r.id + '" style="left:' + r.x + '%;top:' + r.y + '%;--c:' + r.color + '"><span>' + icon(r.icon) + '</span><b>' + esc(r.label) + '</b></button>';
      }).join('') + '</div><div class="cb-rd" aria-live="polite"></div></div></div>';
    function show(id) {
      var r = by[id];
      pressed($$('.cb-r', host), function (b) { return b.dataset.id === id; });
      $('.cb-rd', host).innerHTML = '<h3 style="color:' + r.color + '">' + icon(r.icon) + esc(r.label) + '</h3><dl><div><dt>' + icon('target') + 'Stand</dt><dd>' + r.stand + '</dd></div><div><dt>' + icon('check') + 'Do</dt><dd>' + r.job + '</dd></div><div class="cb-say"><dt>' + icon('talk') + 'Say</dt><dd>' + r.say + '</dd></div></dl>';
    }
    function arr(i) { pressed($$('.cb-arr button', host), function (b) { return +b.dataset.i === i; }); $('.cb-arrt', host).innerHTML = D.arrive[i].text; show(D.arrive[i].role); }
    each(host, '.cb-r', function (b) { show(b.dataset.id); });
    each(host, '.cb-arr button', function (b) { arr(+b.dataset.i); });
    arr(0);
  }

  /* ------------------------------------------------------------ 3) say it back */
  function Loop(host, data) {
    var D = data.cbloop, n = 0, first = 0, tries;
    host.classList.add('cb');
    function render(f) {
      var r = D.rounds[n]; tries = 0;
      host.innerHTML = '<div class="card cb-loop"><h3>' + icon('talk') + 'Close the loop <small>' + (n + 1) + ' of ' + D.rounds.length + '</small></h3><p class="cb-bub"><small>Leader</small>“' + esc(r.lead) + '”</p><p class="cb-ask" tabindex="-1">What do you say?</p>' + choices(r.options) + '<div class="cb-fb" aria-live="polite"></div></div>';
      each(host, '.cb-o', function (b) {
        var o = r.options[+b.dataset.i];
        if (!o.ok) { tries++; b.disabled = true; b.classList.add('no'); $('.cb-fb', host).innerHTML = verdict('severe', o.why); return; }
        if (!tries) first++;
        $$('.cb-o', host).forEach(function (x) { x.disabled = true; }); b.classList.add('yes');
        var last = n === D.rounds.length - 1;
        $('.cb-fb', host).innerHTML = verdict('normal', o.why) + (last ? '<p class="cb-fin"><b>' + first + ' of ' + D.rounds.length + ' first time.</b> ' + D.done + '</p>' : '') + '<button type="button" class="btn ' + (last ? 'btn-ghost ' : '') + 'cb-nx">' + (last ? icon('refresh') + 'Again' : 'Next' + icon('right')) + '</button>';
        $('.cb-nx', host).addEventListener('click', function () { if (last) { n = 0; first = 0; } else n++; render(true); });
      });
      if (f) $('.cb-ask', host).focus({ preventScroll: true });
    }
    render();
  }

  /* ------------------------------------------------------------ 4) CPR quality lab (invented teaching model, shape only) */
  function lab(v) {
    var f = { rate: v.rate < 100 ? Math.max(0.2, v.rate / 100 - 0.12) : v.rate > 120 ? 1 - (v.rate - 120) / 55 : 1,
      depth: v.depth < 5 ? Math.max(0.12, 1 - (5 - v.depth) * 0.38) : 1,
      lean: 1 - 0.55 * Math.max(0, v.lean - 5) / 100, off: 1 - Math.max(0, v.off - 10) / 80, vent: v.vent > 12 ? 1 - (v.vent - 12) * 0.028 : 1 };
    var p = f.rate * f.depth * f.lean * f.off * f.vent;
    return { dbp: Math.round(7 + 28 * p), co2: Math.round(3 + 20 * p), ccf: Math.round(100 * (120 - v.off) / 120), f: f, p: p };
  }
  var LAB = [['rate', 'Rate', '/min', 80, 150, 1, 100, 120], ['depth', 'Depth', 'cm', 3, 8, 0.1, 5, 6], ['lean', 'Leaning on the chest', '', 0, 100, 5, 0, 5], ['off', 'Hands off, per 2 min', 's', 0, 60, 1, 0, 24], ['vent', 'Breaths (tube in)', '/min', 4, 30, 1, 9, 11]];
  function Lab(host, data) {
    var D = data.cblab, v = {};
    host.classList.add('cb');
    host.innerHTML = '<div class="card cb-lab"><div class="cb-pre" role="group" aria-label="Examples">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="cb-two"><div>' +
      '<svg class="cb-chest" viewBox="0 0 340 118" aria-hidden="true"><rect width="340" height="118" rx="12" fill="#0b2545"/><path class="cb-art" fill="none" stroke="#ff8787" stroke-width="3" stroke-linejoin="round"/><path class="cb-dl" stroke="#ffd43b" stroke-width="2" stroke-dasharray="5 4"/><text class="cb-tx" x="10" y="18">Arterial line</text><text class="cb-tx cb-dt" x="330" y="18" text-anchor="end"></text></svg>' +
      '<div class="cb-gs"><div class="cb-g" data-g="dbp"><small>Arterial diastolic</small><b></b><em>mmHg</em><span><i></i></span></div><div class="cb-g" data-g="co2"><small>ETCO₂</small><b></b><em>mmHg</em><span><i></i></span></div><div class="cb-g" data-g="ccf"><small>Time on the chest</small><b></b><em>%</em><span><i></i></span></div></div></div>' +
      '<div class="cb-sls">' + LAB.map(function (s) {
        var a = 100 * (s[6] - s[3]) / (s[4] - s[3]), b = 100 * (s[7] - s[3]) / (s[4] - s[3]);
        return '<label class="cb-sl"><span>' + s[1] + '<b data-o="' + s[0] + '"></b></span><input type="range" style="--a:' + a.toFixed(1) + '%;--b:' + Math.max(b, a + 8).toFixed(1) + '%" data-k="' + s[0] + '" min="' + s[3] + '" max="' + s[4] + '" step="' + s[5] + '"></label>';
      }).join('') + '</div></div><div class="cb-fb" aria-live="polite"></div><p class="cb-sm">' + D.note + '</p></div>';
    function label(k) { var x = v[k]; return k === 'depth' ? (x / 2.54).toFixed(1) + ' in (' + x.toFixed(1) + ' cm)' : k === 'lean' ? (x <= 5 ? 'none, full recoil' : x < 50 ? 'some' : 'heavy') : k === 'off' ? x + ' s' : x + '/min'; }
    function paint() {
      var r = lab(v), i, d = '', W = 340, w = 48 * 110 / v.rate, base = 108 - r.dbp * 1.05, amp = 8 + 34 * r.p, n = function (x) { return x.toFixed(1); };
      for (i = 0; i * w < W + w; i++) d += (i ? '' : 'M0 ' + n(base)) + 'c' + n(w * 0.16) + ' 0 ' + n(w * 0.18) + ' ' + n(-amp) + ' ' + n(w * 0.34) + ' ' + n(-amp) + 'c' + n(w * 0.2) + ' 0 ' + n(w * 0.22) + ' ' + n(amp) + ' ' + n(w * 0.66) + ' ' + n(amp);
      $('.cb-art', host).setAttribute('d', d); $('.cb-dl', host).setAttribute('d', 'M0 ' + (base + 3).toFixed(1) + 'H340'); $('.cb-dt', host).textContent = 'diastolic ' + r.dbp;
      [['dbp', r.dbp >= 30 ? 'normal' : 'severe', r.dbp / 45], ['co2', r.co2 >= 20 ? 'normal' : r.co2 >= 10 ? 'moderate' : 'critical', r.co2 / 30], ['ccf', r.ccf >= 80 ? 'normal' : r.ccf >= 60 ? 'moderate' : 'critical', r.ccf / 100]].forEach(function (g) {
        var x = $('.cb-g[data-g="' + g[0] + '"]', host); x.setAttribute('style', sevVars(g[1])); $('b', x).textContent = r[g[0]]; $('i', x).style.width = clamp(100 * g[2], 3, 100) + '%';
      });
      LAB.forEach(function (s) { $('[data-o="' + s[0] + '"]', host).textContent = label(s[0]); var inp = $('[data-k="' + s[0] + '"]', host); inp.value = v[s[0]]; inp.setAttribute('aria-valuetext', label(s[0])); });
      var T = D.tips, m = [];
      if (v.rate < 100) m.push(T.slow); if (v.rate > 120) m.push(T.fast);
      if (v.depth < 5) m.push(T.shallow); if (v.depth > 6) m.push(T.deep);
      if (v.lean > 5) m.push(T.lean); if (v.off > 24) m.push(T.off);
      if (v.vent > 12) m.push(T.bag); if (v.vent < 8) m.push(T.few);
      $('.cb-fb', host).innerHTML = verdict(m.length ? 'severe' : 'normal', m.length ? m.slice(0, 2).join('<br>') + (m.length > 2 ? '<br>And ' + (m.length - 2) + ' more to fix.' : '') : T.good);
      pressed($$('.cb-pre button', host), function (b) { var q = D.presets[+b.dataset.i].v; return Object.keys(q).every(function (k) { return Math.abs(q[k] - v[k]) < 0.01; }); });
    }
    function set(i) { v = Object.assign({}, D.presets[i].v); paint(); }
    each(host, '.cb-pre button', function (b) { set(+b.dataset.i); });
    $$('input', host).forEach(function (inp) { inp.addEventListener('input', function () { v[inp.dataset.k] = +inp.value; paint(); }); });
    set(0);
  }

  /* ------------------------------------------------------------ 5) shock safely */
  function safeSVG(f, st) {
    var s = '<rect width="340" height="250" rx="14" fill="#eef4fa"/><rect x="58" y="6" width="196" height="238" rx="14" fill="#fff" stroke="#9fb2c6" stroke-width="3"/>';
    s += '<circle cx="156" cy="42" r="27" fill="#d9b9a2"/><path d="M129 40a27 27 0 0 1 54 0q-27-18-54 0z" fill="#6b4a35"/><path d="M144 66h24v14h-24z" fill="#d9b9a2"/><path d="M92 92q64-24 128 0l-8 146H100z" fill="#e3c4ae"/><path d="M96 96Q78 150 80 220M216 96q18 54 16 124" stroke="#d9b9a2" stroke-width="19" stroke-linecap="round" fill="none"/><path d="M156 92v80M118 128q20 10 36 2M194 128q-20 10-36 2" stroke="#c39e86" stroke-width="2" fill="none"/>';
    var pad = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="42" height="30" rx="7" fill="#ffd43b" stroke="#8f6b00" stroke-width="2"/>'; };
    s += '<path d="M' + (f.pads ? '208 192' : '190 150') + 'Q262 172 284 118M128 116q90-54 150 0" fill="none" stroke="#8f6b00" stroke-width="2.500"/>';
    s += pad(107, 101) + (f.pads ? pad(180, 176) : pad(164, 134));
    if (!f.patch) s += '<rect x="120" y="94" width="24" height="17" rx="3" fill="#fff" stroke="#c92a2a" stroke-width="2"/><text x="132" y="106.500" text-anchor="middle" class="cb-t9">NTG</text>';
    if (!f.oxy) s += '<path d="M130 176h34l6 16h-46z" fill="#9ad7e0" stroke="#0e7c86" stroke-width="2"/><path d="M130 184Q60 190 20 160" fill="none" stroke="#0e7c86" stroke-width="3"/><path class="cb-hiss" d="M176 178q8-4 14 0M178 186q8 4 16 0M116 174q-6-5-12-2" stroke="#1971c2" stroke-width="2.500" fill="none"/>';
    else s += '<path d="M10 206h28l5 14H5z" fill="#9ad7e0" stroke="#0e7c86" stroke-width="2"/>';
    if (!f.hand) s += '<path d="M330 214q-40-2-66-4" stroke="#1565c0" stroke-width="17" stroke-linecap="round"/><path d="M262 210h-16M262 204h-14M262 216h-13" stroke="#e8b28a" stroke-width="6" stroke-linecap="round"/>';
    s += '<g transform="translate(262 56)"><rect width="72" height="62" rx="8" fill="#ffd43b" stroke="#8f6b00" stroke-width="2.500"/><rect x="7" y="7" width="58" height="27" rx="3" fill="#10233a"/><path d="M10 21c3-9 5 8 8 0s4-10 7 1 4 7 7-2 5-8 7 3 5 6 8-2 5-3 8 0" fill="none" stroke="#ff8787" stroke-width="2"/>' + (f.sync ? '<text x="36" y="51" text-anchor="middle" class="cb-t10">SYNC off</text>' : '<rect x="7" y="38" width="58" height="19" rx="5" fill="#c92a2a"/><text x="36" y="51.500" text-anchor="middle" class="cb-t10 cb-wh">SYNC ON</text>') + '</g>';
    if (st < 1 || st === 1 || st > 3) s += '<g class="cb-hp"><path d="M146 156q10-16 20 0l-2 20h-16z" fill="#e8b28a" stroke="#a87a58" stroke-width="2"/><path d="M148 166h16" stroke="#a87a58" stroke-width="2"/></g>';
    if (st === 3) s += '<path class="cb-bolt" d="M160 88l-24 44h19l-9 36 34-50h-20l14-30z" fill="#ffe066" stroke="#c92a2a" stroke-width="3"/>';
    return '<svg viewBox="0 0 340 250" aria-hidden="true">' + s + '</svg>';
  }
  function Safe(host, data) {
    var D = data.cbsafe, f, st;
    host.classList.add('cb');
    host.innerHTML = '<div class="card cb-safe"><p class="cb-ask"></p><div class="cb-two"><div class="cb-body"><div class="cb-bsv"></div>' + D.spots.map(function (s, i) {
      return '<button type="button" class="cb-pin" data-id="' + s.id + '" style="left:' + s.x + '%;top:' + s.y + '%" aria-label="' + esc(s.label) + '">' + (i + 1) + '</button>';
    }).join('') + '</div><div><div class="cb-fb" aria-live="polite"></div><div class="cb-steps">' + D.steps.map(function (s, i) { return '<button type="button" class="cb-st" data-i="' + i + '">' + icon(s.icon) + '<span>' + esc(s.label) + '</span></button>'; }).join('') + '</div><p class="cb-sm">' + D.note + '</p></div></div></div>';
    function left() { return D.spots.filter(function (s) { return !f[s.id]; }).length; }
    function paint() {
      $('.cb-bsv', host).innerHTML = safeSVG(f, st);
      $$('.cb-pin', host).forEach(function (b) { b.classList.toggle('ok', !!f[b.dataset.id]); if (f[b.dataset.id]) b.innerHTML = icon('check'); else b.textContent = D.spots.map(function (s) { return s.id; }).indexOf(b.dataset.id) + 1; });
      $$('.cb-st', host).forEach(function (b, i) { b.classList.toggle('yes', i < st); b.classList.toggle('cur', !left() && i === st); });
      $('.cb-ask', host).innerHTML = left() ? 'VF. <b>' + left() + ' thing' + (left() > 1 ? 's' : '') + ' to fix</b> before the shock. Tap the numbers.' : st < D.steps.length ? '<b>All fixed.</b> Now the four steps, in order.' : '<b>Shock given, hands back on.</b>';
    }
    function reset() { f = {}; st = 0; paint(); $('.cb-fb', host).innerHTML = verdict('info', 'Someone keeps compressing while you fix this.'); }
    each(host, '.cb-pin', function (b) {
      var s = D.spots.filter(function (x) { return x.id === b.dataset.id; })[0]; f[s.id] = 1; paint();
      $('.cb-fb', host).innerHTML = verdict('normal', '<b>' + esc(s.label) + '.</b> ' + s.fix);
    });
    each(host, '.cb-st', function (b) {
      var i = +b.dataset.i, fb = $('.cb-fb', host);
      if (left()) { var m = D.spots.filter(function (x) { return !f[x.id]; })[0]; fb.innerHTML = verdict('critical', '<b>Stop.</b> ' + m.bad); return; }
      if (i < st) return;
      if (i > st) { fb.innerHTML = verdict('severe', D.steps[i].no); return; }
      st++; paint(); fb.innerHTML = verdict('normal', D.steps[i].text) + (st === D.steps.length ? '<button type="button" class="btn btn-ghost cb-again">' + icon('refresh') + 'Set it up again</button>' : '');
      var a = $('.cb-again', host); if (a) a.addEventListener('click', reset);
    });
    reset();
  }

  /* ------------------------------------------------------------ 6) run the code */
  function strip(kind) { // one 300-wide period, drawn twice for a seamless scroll
    var one = function (x0) {
      var d = '', x, y;
      if (kind === 'org') { for (x = 0; x < 300; x += 60) d += 'L' + (x0 + x + 12) + ' 34q5-8 10 0h6l3 4 4-30 5 38 3-12h7q7-13 14 0'; return d + 'L' + (x0 + 300) + ' 34'; }
      for (x = 0; x < 300; x += 3) {
        var a = 2 * Math.PI * x / 300;
        y = kind === 'vf' ? 34 + 11 * Math.sin(17 * a) + 7 * Math.sin(23 * a + 1) + 5 * Math.sin(11 * a + 2) : kind === 'cpr' ? 34 - 17 * Math.sin(9 * a) - 5 * Math.sin(18 * a) : 34 + 1.200 * Math.sin(3 * a);
        d += 'L' + (x0 + x) + ' ' + y.toFixed(1);
      }
      return d;
    };
    return 'M0 34' + one(0) + one(300);
  }
  function Run(host, data) {
    var D = data.cbrun, sc, s, timer = null, last = 0, speed = 8;
    host.classList.add('cb');
    host.innerHTML = '<div class="card cb-run"><div class="cb-seg" role="group" aria-label="Which code">' + D.scenarios.map(function (c, i) { return '<button type="button" class="chip-b" data-i="' + i + '"><b>' + esc(c.label) + '</b><small>' + esc(c.sub) + '</small></button>'; }).join('') + '</div><p class="cb-who"></p>' +
      '<div class="cb-two"><div><div class="cb-mon"><svg viewBox="0 0 300 66" preserveAspectRatio="none" aria-hidden="true"><path class="cb-ln" fill="none" stroke="#69db7c" stroke-width="2.500" vector-effect="non-scaling-stroke"/></svg><span class="cb-rl"></span><span class="cb-co"></span></div>' +
      '<div class="cb-tm"><div class="cb-ti" data-k="cyc"><small>This cycle</small><b></b><span><i></i></span></div><div class="cb-ti" data-k="epi"><small>Since epinephrine</small><b></b><span><i></i></span></div></div>' +
      '<div class="cb-ctl"><button type="button" class="btn cb-go"></button><div class="cb-spd" role="group" aria-label="Clock speed"><button type="button" class="chip-b" data-s="4">Slow</button><button type="button" class="chip-b" data-s="8">Medium</button><button type="button" class="chip-b" data-s="16">Fast</button></div></div>' +
      '<div class="cb-calls" role="group" aria-label="Call it out"><button type="button" class="cb-c" data-c="check">' + icon('pulse') + '<span>Rhythm check, switch</span></button><button type="button" class="cb-c" data-c="epi">' + icon('syringe') + '<span>Epinephrine</span></button><button type="button" class="cb-c" data-c="amio">' + icon('bolt') + '<span>Amiodarone</span></button></div>' +
      '<div class="cb-q" aria-live="polite"></div></div><div class="cb-rec"><h3>' + icon('clip') + 'Code record</h3><ol></ol></div></div></div>';
    function stamp() { var m = 600 + Math.floor(s.t / 60); return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2) + ':' + ('0' + Math.floor(s.t % 60)).slice(-2); }
    function log(ic, tx) { s.log.push([stamp(), ic, tx]); var o = $('.cb-rec ol', host); o.innerHTML = s.log.map(function (l) { return '<li><time>' + l[0] + '</time>' + icon(l[1]) + '<span>' + l[2] + '</span></li>'; }).join(''); o.scrollTop = o.scrollHeight; }
    function q(h) { $('.cb-q', host).innerHTML = h; }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function epiFrom() { if (s.epi) return s.lastEpi + 180; return sc.epi === 'now' ? 0 : s.shocks >= 2 ? s.shockT[1] : null; }
    function epiLate() { return s.epi ? s.lastEpi + 300 : epiFrom() + 60; }
    function amioFrom() { return !s.amio && s.shocks >= 3 ? s.shockT[2] : null; }
    function paint() {
      var c = s.t - s.cyc, comp = s.run && !s.hold, ef = epiFrom(), due;
      $('.cb-ln', host).setAttribute('d', strip(comp || (s.started && !s.view && !s.over) ? 'cpr' : s.view || 'flat'));
      $('.cb-mon', host).classList.toggle('mv', !!(s.run || s.view));
      $('.cb-rl', host).textContent = s.over ? 'Pulse is back' : s.view ? 'Compressions paused' : s.started ? 'Compressions on' : 'Clock starts at 10:00';
      $('.cb-co', host).textContent = s.started ? 'ETCO₂ ' + (s.view && s.co2v != null ? s.co2v : Math.round(sc.checks[Math.max(0, s.n - 1)].co2 - 4 * clamp(c / 120, 0, 1))) : '';
      var a = $('.cb-ti[data-k="cyc"]', host), b = $('.cb-ti[data-k="epi"]', host);
      $('b', a).textContent = mmss(Math.min(c, 599)); $('i', a).style.width = clamp(c / 1.2, 0, 100) + '%'; a.className = 'cb-ti' + (c >= 105 && !s.over ? ' due' : '');
      $('b', b).textContent = s.epi ? mmss(s.t - s.lastEpi) : 'none yet'; $('i', b).style.width = s.epi ? clamp((s.t - s.lastEpi) / 3, 0, 100) + '%' : '0'; b.className = 'cb-ti' + (ef != null && s.t >= ef && s.started && !s.over ? ' due' : '');
      due = s.miss; $$('.cb-c', host).forEach(function (x) { x.disabled = !s.started || s.over || !!s.view || !!s.ask; x.classList.toggle('late', due === x.dataset.c); });
      var g = $('.cb-go', host); g.innerHTML = s.over ? icon('refresh') + 'Run it again' : !s.started ? icon('play') + 'Start the clock' : s.run ? icon('pause') + 'Pause' : icon('play') + 'Go on'; g.disabled = !!(s.view || s.ask || s.miss) && !s.over;
      pressed($$('.cb-spd button', host), function (x) { return +x.dataset.s === speed; });
    }
    function play() {
      stop(); s.run = true; last = Date.now(); paint();
      timer = setInterval(function () {
        var now = Date.now(); if (document.hidden) { last = now; return; }
        s.t += Math.min(0.3, (now - last) / 1000) * speed; last = now;
        var c = s.t - s.cyc, ef = epiFrom(), af = amioFrom();
        if (sc.ask && !s.asked && s.t >= sc.ask.at) { s.asked = true; hold(); ask(sc.ask.q, sc.ask.options, function (o) { log('search', sc.ask.log); resume(o.why); }); return; }
        if (c >= 135) { s.t = s.cyc + 135; return missed('check', 'More than 2 minutes on the chest. The compressor is tired. <b>Call the check and the switch.</b>'); }
        if (ef != null && s.t >= epiLate()) return missed('epi', s.epi ? 'Five minutes since the last dose. <b>Call it now.</b>' : 'The first epinephrine is waiting. <b>Call it now.</b>');
        if (af != null && s.t >= af + 60) return missed('amio', 'VF after 3 shocks. <b>Which drug has nobody asked for?</b>');
        paint();
      }, 100);
    }
    function hold() { s.run = false; s.hold = true; stop(); paint(); }
    function resume(html) { s.hold = false; s.ask = false; s.miss = null; if (html) q(verdict('normal', html)); play(); }
    function missed(k, html) { s.miss = k; s.late++; hold(); s.hold = false; s.run = false; q(verdict('severe', '<b>Clock stopped.</b> ' + html)); paint(); }
    function ask(html, opts, ok) {
      s.ask = true; paint(); s.tries = 0;
      q('<div class="cb-qq"><p class="cb-ask" tabindex="-1">' + html + '</p>' + choices(opts) + '<div class="cb-fb"></div></div>');
      each(host, '.cb-q .cb-o', function (b) {
        var o = opts[+b.dataset.i]; if (b.disabled) return;
        if (!o.ok) { s.slips++; b.disabled = true; b.classList.add('no'); $('.cb-q .cb-fb', host).innerHTML = verdict('severe', o.why); return; }
        s.good++; ok(o);
      });
      var f = $('.cb-q .cb-ask', host); f.focus({ preventScroll: true });
    }
    function no(html) { s.slips++; q(verdict('severe', html)); }
    var NAME = { vf: 'VF', org: 'Organized rhythm', flat: 'Flat line' };
    function check() {
      var k = sc.checks[s.n]; s.miss = null; if (s.n) s.t = Math.max(s.t, s.cyc + 120); // called up to 15 s ahead: the pause itself comes at 2:00
      hold(); s.view = k.r; s.co2v = k.pulse ? 41 : null; paint();
      ask((s.n ? '<b>“Two minutes. Stop. Rhythm check, switch.”</b> ' : '<b>Pads are on. Compressions pause.</b> ') + 'What do you call?', [
        { text: 'Shockable: charge, clear, shock', ok: k.r === 'vf', why: k.r === 'org' ? 'Regular narrow beats are not shockable. Something else first.' : 'A flat line is not shockable. Every second off the chest costs flow.' },
        { text: 'Organized: feel for a pulse', ok: k.r === 'org', why: k.r === 'vf' ? 'Chaos on the screen has no pulse. Don’t lose time feeling for one.' : 'Nothing organized here to feel for. Back on the chest.' },
        { text: 'Flat: no shock, back on the chest', ok: k.r === 'flat', why: k.r === 'vf' ? 'This is not flat. Look again: wild waves.' : 'There are clear QRS beats here.' }
      ], function () {
        s.view = null; s.ask = false;
        if (s.n) { s.comp++; }
        s.t += 6; s.n++;
        if (k.r === 'vf') { s.shocks++; s.shockT.push(s.t); log('bolt', '<b>VF. Shock ' + s.shocks + '</b>, 200 J. CPR on.'); }
        else if (k.pulse) { log('heart', '<b>Organized rhythm, pulse. ROSC.</b>'); return end(k); }
        else log('pulse', k.r === 'org' ? '<b>Organized, no pulse: PEA.</b> CPR on.' : '<b>Asystole</b>, leads and gain checked. CPR on.');
        if (s.n > 1) log('refresh', 'Compressor ' + s.comp + ' on the chest');
        s.cyc = s.t; resume(k.say);
      });
    }
    function drug(k) {
      var epi = k === 'epi';
      if (epi) {
        var ef = epiFrom();
        if (ef == null) return no('In VF, shocks and compressions come first. Epinephrine follows the <b>2nd</b> shock.');
        if (s.t < ef) return no('Only ' + mmss(s.t - s.lastEpi) + ' since the last dose. Every <b>3 to 5 minutes</b>.');
      } else {
        if (s.amio) return no('300 mg is in. A second dose (150 mg) is the leader’s call if VF goes on.');
        if (s.shocks < 3) return no(sc.checks[s.n - 1].r === 'vf' ? 'Shock ' + s.shocks + ' so far. Amiodarone comes in when VF survives <b>3 shocks</b>.' : 'Amiodarone is for VF or pulseless VT that shocks don’t fix. Not this rhythm.');
      }
      s.miss = null; hold();
      ask(epi ? '<b>“Epinephrine is due.”</b> Leader: “Go ahead, 1 milligram IV.” Read it back.' : '<b>“VF after three shocks. Amiodarone?”</b> Leader: “Yes, 300 IV push.” Read it back.', epi ? [
        { text: '“Epinephrine, 1 milligram IV, giving now.”', ok: true, why: 'Given, flushed, said out loud: <b>“Epinephrine is in.”</b>' },
        { text: '“OK, got it, it’s going in.”', why: 'Which drug? How much? Nobody can catch a mistake.' },
        { text: '“One of epi. Do you want it IM?”', why: 'Arrest dose goes IV or IO. IM is for anaphylaxis with a pulse.' }] : [
        { text: '“Amiodarone, 300 milligrams IV, giving now.”', ok: true, why: 'Given, flushed, said out loud: <b>“Amiodarone is in.”</b>' },
        { text: '“Amiodarone 150 over 10 minutes, starting.”', why: 'That is the dose for VT <b>with</b> a pulse.' },
        { text: '“Sure, the usual dose.”', why: 'There are two usual doses. Say the number.' }],
      function (o) {
        if (epi) { s.epi++; s.lastEpi = s.t; log('syringe', '<b>Epinephrine 1 mg IV</b>, dose ' + s.epi); } else { s.amio = 1; log('syringe', '<b>Amiodarone 300 mg IV</b>'); }
        resume(o.why);
      });
    }
    function end(k) {
      stop(); s.over = true; s.run = false; s.view = 'org'; s.co2v = 41; paint();
      $$('.cb-c', host).forEach(function (x) { x.disabled = true; });
      q('<div class="cb-end"><h3 tabindex="-1">' + icon('heart') + 'ROSC at ' + stamp().slice(0, 5) + '</h3><p>' + k.say + '</p><p><b>' + s.good + ' calls made.</b> ' + (s.late ? s.late + ' came late. ' : 'None late. ') + (s.slips ? s.slips + ' wrong tap' + (s.slips > 1 ? 's' : '') + '.' : 'No wrong taps.') + '</p><p>' + sc.sum + '</p></div>');
      $('.cb-q h3', host).focus({ preventScroll: true });
    }
    function load(i) {
      stop(); sc = D.scenarios[i];
      s = { i: i, t: 0, cyc: 0, n: 0, shocks: 0, shockT: [], epi: 0, lastEpi: 0, amio: 0, comp: 1, log: [], late: 0, slips: 0, good: 0, started: false, run: false };
      pressed($$('.cb-seg button', host), function (b) { return +b.dataset.i === i; });
      $('.cb-who', host).innerHTML = sc.who; $('.cb-rec ol', host).innerHTML = '<li class="cb-em">Every call you make lands here.</li>';
      q('<p class="cb-hint">' + D.note + '</p>'); paint();
    }
    each(host, '.cb-seg button', function (b) { load(+b.dataset.i); });
    each(host, '.cb-spd button', function (b) { speed = +b.dataset.s; paint(); });
    each(host, '.cb-c', function (b) {
      var c = b.dataset.c;
      if (c !== 'check') return drug(c);
      if (s.t - s.cyc < 105) return no('Too early: ' + mmss(120 - (s.t - s.cyc)) + ' left in this cycle. Every pause drops the flow.');
      check();
    });
    $('.cb-go', host).addEventListener('click', function () {
      if (s.over) return load(s.i);
      if (!s.started) { s.started = true; log('phone', 'Code started. CPR on, IV works.'); check(); return; }
      if (s.run) { s.run = false; stop(); paint(); } else play();
    });
    load(0);
  }

  /* ------------------------------------------------------------ 7) H's and T's */
  function HT(host, data) {
    var D = data.cbht, by = {}, game = -1, right = 0, tries = 0, seen = {};
    D.items.forEach(function (i) { by[i.id] = i; });
    host.classList.add('cb');
    host.innerHTML = '<div class="card cb-ht"><div class="cb-seg"><button type="button" class="chip-b" data-m="learn"><b>Learn</b></button><button type="button" class="chip-b" data-m="play"><b>Match the clue</b></button></div><div class="cb-clue" aria-live="polite"></div>' + ['H', 'T'].map(function (g) {
      return '<div class="cb-hr" data-g="' + g + '"><em>' + g + '</em><div>' + D.items.filter(function (i) { return i.g === g; }).map(function (i) { return '<button type="button" class="cb-h" data-id="' + i.id + '">' + icon(i.icon) + '<span>' + esc(i.label) + '</span></button>'; }).join('') + '</div></div>';
    }).join('') + '<div class="cb-fb cb-hd" aria-live="polite"></div></div>';
    function detail(id) { var i = by[id]; return '<div class="cb-hc" data-g="' + i.g + '"><h3>' + icon(i.icon) + esc(i.label) + '</h3><p>' + icon('eye') + '<span><b>Clue:</b> ' + i.clue + '</span></p><p>' + icon('hand') + '<span><b>You:</b> ' + i.nurse + '</span></p><p>' + icon('user') + '<span><b>Team:</b> ' + i.team + '</span></p></div>'; }
    function learn(id) { game = -1; mode(); pressed($$('.cb-h', host), function (b) { return b.dataset.id === id; }); $('.cb-hd', host).innerHTML = detail(id); $('.cb-clue', host).innerHTML = ''; }
    function mode() { pressed($$('.cb-seg button', host), function (b) { return (b.dataset.m === 'play') === (game >= 0); }); $$('.cb-h', host).forEach(function (b) { b.disabled = false; b.classList.remove('no', 'yes'); }); }
    function round() {
      tries = 0; mode(); pressed($$('.cb-h', host), function () { return false; });
      $('.cb-clue', host).innerHTML = '<p class="cb-bub"><small>' + (game + 1) + ' of ' + D.cases.length + ': which cause?</small>' + D.cases[game].text + '</p>'; $('.cb-hd', host).innerHTML = '';
    }
    each(host, '.cb-seg button', function (b) { if (b.dataset.m === 'learn') learn(D.items[0].id); else { game = 0; right = 0; round(); } });
    each(host, '.cb-h', function (b) {
      if (game < 0) return learn(b.dataset.id);
      var c = D.cases[game], fb = $('.cb-hd', host);
      if (b.dataset.id !== c.a) { tries++; b.disabled = true; b.classList.add('no'); fb.innerHTML = verdict('severe', 'Not the best fit. Read the clue again.'); return; }
      if (!tries) right++;
      $$('.cb-h', host).forEach(function (x) { x.disabled = true; }); b.classList.add('yes');
      var lastC = game === D.cases.length - 1;
      fb.innerHTML = verdict('normal', '<b>' + esc(by[c.a].label) + '.</b> ' + c.why) + (lastC ? '<p class="cb-fin"><b>' + right + ' of ' + D.cases.length + ' first time.</b></p>' : '') + '<button type="button" class="btn cb-nx">' + (lastC ? 'Back to the board' : 'Next clue') + icon('right') + '</button>';
      $('.cb-nx', host).addEventListener('click', function () { if (lastC) learn(D.items[0].id); else { game++; round(); } });
    });
    learn(D.items[0].id);
  }

  /* ------------------------------------------------------------ 8) after ROSC */
  function Rosc(host, data) {
    var D = data.cbrosc, total = D.tiles.filter(function (t) { return t.act; }).length, got = 0;
    host.classList.add('cb');
    host.innerHTML = '<div class="card cb-rosc"><p class="cb-ask">' + D.intro + '</p><p class="cb-cnt" aria-live="polite"></p><div class="cb-rt">' + D.tiles.map(function (t, i) { return '<button type="button" class="cb-t" data-i="' + i + '">' + icon(t.icon) + '<small>' + esc(t.label) + '</small><b>' + esc(t.value) + '</b></button>'; }).join('') + '</div><div class="cb-fb" aria-live="polite"></div></div>';
    function cnt() { $('.cb-cnt', host).innerHTML = 'Fixed: <b>' + got + ' of ' + total + '</b>'; }
    each(host, '.cb-t', function (b) {
      var t = D.tiles[+b.dataset.i];
      if (!b.classList.contains('act') && !b.classList.contains('okay')) { b.classList.add(t.act ? 'act' : 'okay'); if (t.act) got++; }
      cnt(); $('.cb-fb', host).innerHTML = verdict(t.act ? 'severe' : 'normal', '<b>' + (t.act ? 'Act now.' : 'Fine for now.') + '</b> ' + t.text) + (got === total ? '<div class="cb-end"><p>' + D.done + '</p></div>' : '');
    });
    cnt();
  }

  S.register('cbfirst', First, 'cbfirst'); S.register('cbroom', Room, 'cbroom'); S.register('cbloop', Loop, 'cbloop'); S.register('cblab', Lab, 'cblab');
  S.register('cbsafe', Safe, 'cbsafe'); S.register('cbrun', Run, 'cbrun'); S.register('cbht', HT, 'cbht'); S.register('cbrosc', Rosc, 'cbrosc');
  window.CodeUI = { lab: lab };
})();
