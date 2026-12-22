/*!
 * CompatUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/iv-compatibility.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in compat.css (it also uses the shared .ngt classes
 * of ngt.css: cards, chips, verdict box, tabs). All drawings are original and simplified.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT
 *   cpnote    { text (html) }                                                                    the "always check" banner
 *   cpwrong   { views:[{id:'crystal'|'color'|'gas'|'none', label, sev, text (html)}], note (html) }      two lines meet in one tube
 *   cpmeet    { items:[{id:'y'|'bag'|'syr', label, time, text (html)}], note (html) }
 *   cpchart   { title, codes:[{k, name, go:'yes'|'ask'|'no', text (html)}], ask:[text] }
 *   cppairs   { title, items:[{a, b, look:'crystal'|'color'|'gas'|'none'|'clot'|'dose', res, text (html), do (html)}], note (html) }
 *   cpplan    { title, who (html), drips:[{id, label, sub, run (bool: running now)}], lanes:[{id, label, cen (bool), color}], tray:{label},
 *               say:{rule id: html}, done (html), next:{q (html), options:[{text, ok?, why (html)}]} }       rules are in judge() below
 *   cpcarrier { modes:[{id:'start'|'stop'|'flush', label}], note (html) }                        plug-flow teaching model: sim() below
 *   cpswap    { title, bars:[{label, v (percent), sev}], text (html), steps:[html] }
 *   cpfilter  { title, items:[{label, size, r (drawn hole radius), text (html)}], note (html) }
 *   cpline    { title, pins:[{label, text (html)}] (6, in picture order), note (html) }
 *
 * PUBLIC: window.CompatUI = { judge(placed) -> [{r, d, sev}], sim(V, p, q, mode) }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('CompatUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    cpy: '<path d="M5 3l7 8M19 3l-7 8M12 11v10"/>',
    cpbag: '<path d="M7 3h10v12a5 5 0 0 1-10 0zM12 20v2M10 3V1h4v2"/><path d="M7 10h10"/>',
    cpcry: '<path d="M12 3v18M4 7.500l16 9M20 7.500l-16 9"/>',
    cpfil: '<path d="M4 5h16l-6 8v7l-4-2v-5z"/>',
    cplines: '<path d="M4 4v6c0 4 8 4 8 10M12 4v16M20 4v6c0 4-8 4-8 10"/>',
    cpdead: '<path d="M3 9h18M3 15h18M8 9v6M13 9v6"/>',
    cptag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8" r="1.500"/>',
    cpask: '<circle cx="12" cy="12" r="9"/><path d="M9 9.500a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17.500v.1"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function byId(a, id) { return a.filter(function (x) { return x.id === id; })[0]; }
  function svg(vb, label, s, c) { return '<svg class="cp-svg ' + (c || '') + '" viewBox="' + vb + '" role="img" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function keyTap(host, sel, fn) { $$(sel, host).forEach(function (g) { g.addEventListener('click', function () { fn(g); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(g); } }); }); }

  function Note(host, data) { host.classList.add('ngt', 'cp'); host.innerHTML = '<div class="cp-note">' + icon('shield') + '<span>' + data.cpnote.text + '</span></div>'; }

  /* ------------------------------------------------------------ the shared picture: two drugs, one tube */
  function mix(look) {
    var x, y, i, s = '', cls = { color: 'pink', gas: 'clear', crystal: 'milk', clot: 'redt', none: 'clear', dose: 'clear' }[look];
    s += '<path class="cp-wall" d="M62 34C62 92 150 74 160 108M258 34C258 92 170 74 160 108M160 104V206"/><path class="cp-a" d="M62 34C62 92 150 74 160 108"/><path class="cp-b" d="M258 34C258 92 170 74 160 108"/><path class="cp-m ' + cls + '" d="M160 106V206"/>';
    if (look === 'crystal') for (i = 0; i < 15; i++) { x = 151 + (i * 7) % 19; y = 118 + i * 6; s += '<path class="cp-cry" d="M' + (x - 4) + ' ' + y + 'h8M' + x + ' ' + (y - 4) + 'v8"/>'; }
    if (look === 'gas') for (i = 0; i < 12; i++) s += '<circle class="cp-gas" cx="' + (152 + (i * 7) % 17) + '" cy="' + (118 + i * 7) + '" r="' + (2.6 + i % 3) + '"/>';
    if (look === 'clot') for (i = 0; i < 7; i++) s += '<ellipse class="cp-clot" cx="' + (154 + (i * 5) % 13) + '" cy="' + (122 + i * 12) + '" rx="7" ry="4.500"/>';
    if (look === 'none') s += '<path class="cp-arr" d="M204 124V196m-9-11l9 11 9-11"/><text x="222" y="156">less</text><text x="222" y="172">drug</text>';
    if (look === 'dose') s += '<path class="cp-arr" d="M196 196V124m-9 11l9-11 9 11"/><text x="211" y="156">sudden</text><text x="211" y="172">dose</text>';
    return s;
  }
  function bagAt(x, lab, c) { return '<rect class="cp-bag ' + c + '" x="' + (x - 40) + '" y="4" width="80" height="32" rx="8"/><text x="' + x + '" y="25" text-anchor="middle">' + esc(lab) + '</text>'; }
  function Wrong(host, data) {
    var D = data.cpwrong, v = D.views[0].id;
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><div class="ngt-22" role="group" aria-label="What happens in the tube">' + D.views.map(function (x) { return '<button type="button" class="chip-b" data-v="' + x.id + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="cp-pic"></div><div class="cp-tx" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var x = byId(D.views, v); pressed($$('[data-v]', host), function (b) { return b.dataset.v === v; });
      $('.cp-pic', host).innerHTML = svg('0 0 320 214', 'Two drugs meet in one tube: ' + x.label, '<rect class="cp-bg" width="320" height="214" rx="14"/>' + mix(v) + bagAt(62, 'drug A', 'a') + bagAt(258, 'drug B', 'b') + '<text x="66" y="150" text-anchor="middle">Y-site</text><path class="cp-dash" d="M94 145L146 113"/>');
      $('.cp-tx', host).innerHTML = verdict(x.sev, x.text);
    }
    each(host, '[data-v]', function (b) { v = b.dataset.v; paint(); }); paint();
  }
  function Meet(host, data) {
    var D = data.cpmeet, v = D.items[0].id;
    function pic(id) {
      var s = '<rect class="cp-bg" width="320" height="150" rx="14"/>';
      if (id === 'y') s += '<g transform="translate(0 -8) scale(1 .74)">' + mix('gas').replace(/<circle[^>]*>/g, '') + '</g>' + bagAt(62, 'A', 'a') + bagAt(258, 'B', 'b');
      if (id === 'bag') s += '<path class="cp-wall" d="M160 108v36"/><path class="cp-m pink" d="M160 108v36"/><path class="cp-bag" d="M112 10h96v72q0 28 -48 28t-48 -28z"/><path class="cp-fillm" d="M114 44h92v38q0 26 -46 26t-46 -26z"/><text x="160" y="35" text-anchor="middle">one bag</text><text class="cp-w" x="160" y="78" text-anchor="middle">A + B</text>';
      if (id === 'syr') s += '<path class="cp-bag" d="M70 56h150v40H70z"/><path class="cp-fillm" d="M112 58h106v36H112z"/><path class="cp-ln" d="M108 58v36M108 76H46M46 60v32M220 76h18"/><path class="cp-ln t" d="M238 76h36"/><text class="cp-w" x="166" y="81" text-anchor="middle">A + B</text><text x="160" y="40" text-anchor="middle">one syringe</text>';
      return s;
    }
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><div class="ngt-3">' + D.items.map(function (x) { return '<button type="button" class="chip-b" data-v="' + x.id + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="cp-pic"></div><div class="cp-tx" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint() { var x = byId(D.items, v); pressed($$('[data-v]', host), function (b) { return b.dataset.v === v; }); $('.cp-pic', host).innerHTML = svg('0 0 320 150', x.label, pic(v)); $('.cp-tx', host).innerHTML = '<div class="cp-time">' + icon('clock') + '<b>' + esc(x.time) + '</b></div>' + verdict('info', x.text); }
    each(host, '[data-v]', function (b) { v = b.dataset.v; paint(); }); paint();
  }

  /* ------------------------------------------------------------ chart letters */
  function Chart(host, data) {
    var D = data.cpchart, v = 0;
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="cp-codes">' + D.codes.map(function (x, i) { return '<button type="button" class="' + x.go + '" data-i="' + i + '"><b>' + esc(x.k) + '</b><span>' + esc(x.name) + '</span></button>'; }).join('') + '</div><div class="cp-tx" aria-live="polite"></div><ul class="cp-ask">' + D.ask.map(function (t) { return '<li>' + icon('check') + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul></div>';
    function paint() { var x = D.codes[v]; pressed($$('[data-i]', host), function (b) { return +b.dataset.i === v; }); $('.cp-tx', host).innerHTML = verdict({ yes: 'normal', ask: 'moderate', no: 'critical' }[x.go], x.text); }
    each(host, '[data-i]', function (b) { v = +b.dataset.i; paint(); }); paint();
  }

  /* ------------------------------------------------------------ famous bad pairs */
  function Pairs(host, data) {
    var D = data.cppairs, v = 0;
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="cp-pg"><div class="cp-pl">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '"><span>' + esc(x.a) + '</span><i>' + icon(x.look === 'dose' ? 'warn' : 'x') + '</i><span>' + esc(x.b) + '</span></button>'; }).join('') + '</div><div class="cp-pd" aria-live="polite"></div></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var x = D.items[v]; pressed($$('[data-i]', host), function (b) { return +b.dataset.i === v; });
      $('.cp-pd', host).innerHTML = '<div class="cp-two">' + svg('90 100 180 108', x.res, '<rect class="cp-bg" x="90" y="100" width="180" height="108" rx="12"/>' + mix(x.look)) + '<div><b class="cp-res">' + esc(x.res) + '</b><p>' + x.text + '</p></div></div><div class="cp-do">' + icon('hand') + '<span>' + x.do + '</span></div>';
    }
    each(host, '[data-i]', function (b) { v = +b.dataset.i; paint(); }); paint();
  }

  /* ------------------------------------------------------------ plan the lines */
  var PRESS = { ne: 1, vaso: 1 };
  // placed: {drip id: lane id | 'tray'}; returns broken rules (sev critical = must fix, moderate = works, with a caution)
  function judge(pl) {
    var out = [], by = {}, k;
    for (k in pl) (by[pl[k]] = by[pl[k]] || []).push(k);
    function bad(r, d, sev) { out.push({ r: r, d: d, sev: sev || 'critical' }); }
    for (k in pl) {
      var ln = pl[k], mates = ln === 'tray' ? [] : by[ln].filter(function (x) { return x !== k; });
      if (ln === 'tray') { if ({ ne: 1, vaso: 1, prop: 1, tpn: 1, amio: 1 }[k]) bad('running', k); continue; }
      if (ln === 'piv' && k === 'tpn') bad('tpnpiv', k);
      if (ln === 'piv' && PRESS[k]) bad('presspiv', k);
      if (ln === 'piv' && k === 'amio') bad('amiopiv', k, 'moderate');
      if (!mates.length) continue;
      if (PRESS[k]) { if (mates.some(function (m) { return !PRESS[m]; })) bad('press', k); }
      else if (k === 'tpn') bad('tpn', k);
      else if (k === 'rbc') bad('rbc', k);
      else if (k === 'prop') bad('prop', k);
      else if (k === 'amio' && mates.indexOf('bic') >= 0) bad('amiobic', k);
      else if (k === 'ins') bad('ins', k);
    }
    var order = ['press', 'tpn', 'rbc', 'amiobic', 'prop', 'ins', 'tpnpiv', 'presspiv', 'running', 'amiopiv'];
    return out.sort(function (a, b) { return order.indexOf(a.r) - order.indexOf(b.r); });
  }
  function Plan(host, data) {
    var D = data.cpplan, pl, pick, ans;
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><p>' + D.who + '</p><div class="cp-dr" role="group" aria-label="Drips to place"></div><p class="cp-hint ngt-q"></p><div class="cp-ln-list"></div><div class="cp-tx" aria-live="polite"></div></div>';
    function lab(id) { return byId(D.drips, id).label; }
    function paint() {
      var J = judge(pl), hard = J.filter(function (x) { return x.sev === 'critical'; }), left = D.drips.filter(function (d) { return !pl[d.id]; }), badD = {};
      hard.forEach(function (x) { badD[x.d] = 1; });
      $('.cp-dr', host).innerHTML = left.map(function (d) { return '<button type="button" draggable="true" class="cp-chip' + (d.run ? '' : ' new') + '" data-d="' + d.id + '" aria-pressed="' + (pick === d.id) + '"><b>' + esc(d.label) + '</b><small>' + esc(d.sub) + '</small></button>'; }).join('');
      $('.cp-hint', host).textContent = pick ? 'Now tap a line for ' + lab(pick) + '.' : left.length ? 'Tap a drip, then a line. (Or drag it.)' : hard.length ? 'Tap a red drip to take it back.' : 'Every drip has a place.';
      $('.cp-ln-list', host).innerHTML = D.lanes.concat([{ id: 'tray', label: D.tray.label, tray: true }]).map(function (l) {
        var inn = D.drips.filter(function (d) { return pl[d.id] === l.id; });
        return '<div class="cp-lane' + (l.tray ? ' tray' : '') + (pick ? ' hot' : '') + '" data-l="' + l.id + '"' + (l.color ? ' style="--lc:' + l.color + '"' : '') + '><button type="button" class="cp-hub" data-h="' + l.id + '">' + esc(l.label) + (l.sub ? '<small>' + esc(l.sub) + '</small>' : '') + '</button><div>' + (inn.length ? inn.map(function (d) { return '<button type="button" class="cp-in' + (badD[d.id] ? ' bad' : '') + '" data-b="' + d.id + '" aria-label="Take ' + esc(d.label) + ' back">' + esc(d.label) + '</button>'; }).join('') : '<em>empty</em>') + '</div></div>';
      }).join('');
      var fin = !left.length && !hard.length, seen = {}, h = '';
      J.forEach(function (x) { if (!seen[x.r] && Object.keys(seen).length < 2) { seen[x.r] = 1; h += verdict(x.sev, D.say[x.r]); } });
      if (fin) {
        h += verdict('normal', D.done) + '<p class="ngt-q">' + D.next.q + '</p><div class="ngt-ops">' + D.next.o.map(function (o, i) { return '<button type="button" class="ngt-o' + (ans != null ? (o.ok ? ' yes' : ans === i ? ' no' : '') : '') + '" data-o="' + i + '"' + (ans != null ? ' disabled' : '') + '>' + esc(o.text) + '</button>'; }).join('') + '</div>' + (ans != null ? verdict(D.next.o[ans].ok ? 'normal' : 'critical', D.next.o[ans].why) : '');
      } else if (!h && !left.length) h = '';
      if (Object.keys(pl).length) h += '<button type="button" class="btn btn-ghost cp-rs">' + icon('refresh') + 'Start over</button>';
      $('.cp-tx', host).innerHTML = h;
      each(host, '[data-d]', function (b) { pick = pick === b.dataset.d ? null : b.dataset.d; paint(); var f = $('[data-d="' + b.dataset.d + '"]', host); if (f) f.focus({ preventScroll: true }); });
      $$('[data-d]', host).forEach(function (b) { b.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', b.dataset.d); }); });
      $$('.cp-lane', host).forEach(function (l) {
        l.addEventListener('dragover', function (e) { e.preventDefault(); });
        l.addEventListener('drop', function (e) { e.preventDefault(); var d = e.dataTransfer.getData('text/plain'); if (byId(D.drips, d)) put(d, l.dataset.l); });
        l.addEventListener('click', function (e) {
          var b = e.target.closest('[data-b]');
          if (pick) put(pick, l.dataset.l); else if (b) { delete pl[b.dataset.b]; ans = null; pick = b.dataset.b; paint(); $('[data-d="' + pick + '"]', host).focus({ preventScroll: true }); }
        });
      });
      each(host, '[data-o]', function (b) { ans = +b.dataset.o; paint(); });
      each(host, '.cp-rs', function () { start(); });
    }
    function put(d, l) { pl[d] = l; pick = null; ans = null; paint(); $('[data-h="' + l + '"]', host).focus({ preventScroll: true }); }
    function start() { pl = {}; pick = null; ans = null; D.next.o = shuffle(D.next.options); paint(); }
    start();
  }

  /* ------------------------------------------------------------ carrier + dead space: plug flow, drug at 100% strength joins a carrier */
  var CONC = 32, STOP = 5, BACK = 25, END = 45, DT = 0.05;   // mcg/mL; minutes
  // V shared mL, p drug mL/h, q carrier mL/h. Returns pts [[min, dose reaching the vein in % of ordered]] and key numbers.
  function sim(V, p, q, mode) {
    var share = p / (p + q), tube = [[V, mode === 'start' ? 0 : share]], pts = [], t, n = Math.round(END / DT), i, fl = false;
    for (i = 0; i <= n; i++) {
      t = i * DT;
      var qq = mode === 'stop' && t >= STOP && t < BACK ? 0 : q, f = (p + qq) / 60 * DT, need = f, got = 0;
      if (mode === 'flush' && !fl && t >= STOP) { fl = true; tube = [[V, 0]]; pts.push([t, -1]); }
      tube.push([f, p / (p + qq)]);
      while (need > 1e-12) { var c = tube[0], take = Math.min(c[0], need); got += take * c[1]; c[0] -= take; need -= take; if (c[0] <= 1e-12) tube.shift(); }
      pts.push([t, got / (p / 60 * DT) * 100]);
    }
    return { pts: pts, lag: V / (p + q) * 60, low: share * 100, lowFor: Math.min(BACK - STOP, V / p * 60), high: (p + q) / p, highFor: Math.min(V, p * (BACK - STOP) / 60) / (p + q) * 60, bolus: V * CONC * share };
  }
  function r1(n) { return n >= 10 ? Math.round(n) : Math.round(n * 10) / 10; }
  function Carrier(host, data) {
    var D = data.cpcarrier, m = 'start', P = 5;
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><div class="ngt-3">' + D.modes.map(function (x) { return '<button type="button" class="chip-b" data-v="' + x.id + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="cp-tb"></div>' +
      '<label class="ngt-sl"><span>Carrier fluid <b data-o="q"></b></span><input type="range" class="rng-neu" data-k="q" min="0" max="50" step="5" value="10"></label><label class="ngt-sl"><span>Shared tubing + lumen <b data-o="v"></b></span><input type="range" class="rng-neu" data-k="v" min="0.3" max="3" step="0.1" value="1"></label><div class="cp-gr"></div><div class="cp-tx" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function X(t) { return 38 + t / END * 270; } function Y(v) { return 128 - Math.min(v, 400) / 400 * 108; }
    function paint() {
      var q = +$('[data-k="q"]', host).value, V = +$('[data-k="v"]', host).value, R = sim(V, P, q, m), w = 50 + V / 3 * 110, d = '', top = 0, sp = null;
      pressed($$('[data-v]', host), function (b) { return b.dataset.v === m; });
      $('[data-o="q"]', host).textContent = q ? q + ' mL/h' : 'none'; $('[data-o="v"]', host).textContent = V.toFixed(1) + ' mL';
      $('.cp-tb', host).innerHTML = svg('0 0 320 104', 'Pressor and carrier join, then share ' + V.toFixed(1) + ' mL of tubing', '<rect class="cp-bg" width="320" height="104" rx="14"/><path class="cp-wall s" d="M8 32H66L92 52"/><path class="cp-wall s" d="M8 74H66L92 52"/><path class="cp-a s" d="M8 32H66L92 52"/><path class="cp-c s' + (q ? '' : ' off') + '" d="M8 74H66L92 52"/><path class="cp-wall s" d="M92 52H' + (92 + w) + '"/><path class="cp-a s" style="opacity:' + (0.3 + 0.7 * P / (P + q)) + '" d="M92 52H' + (92 + w) + '"/><path class="cp-vein" d="M' + (92 + w) + ' 36H320V68H' + (92 + w) + 'z"/><text x="8" y="16">pressor 5 mL/h</text><text x="8" y="97">carrier</text><text class="cp-w" x="' + ((92 + w + 320) / 2) + '" y="57" text-anchor="middle">vein</text><text x="' + (92 + w / 2) + '" y="86" text-anchor="middle">' + V.toFixed(1) + ' mL</text>');
      R.pts.forEach(function (a) { if (a[1] < 0) { sp = a[0]; return; } top = Math.max(top, a[1]); d += (d ? 'L' : 'M') + X(a[0]).toFixed(1) + ' ' + Y(a[1]).toFixed(1); });
      $('.cp-gr', host).innerHTML = svg('0 0 320 160', 'Dose reaching the vein over 45 minutes', '<rect class="cp-bg" width="320" height="160" rx="14"/><path class="cp-ax" d="M38 20V128H308"/><path class="cp-100" d="M38 ' + Y(100) + 'H308"/><text x="34" y="' + (Y(100) + 4) + '" text-anchor="end">1×</text><text x="34" y="' + (Y(200) + 4) + '" text-anchor="end">2×</text><text x="34" y="' + (Y(300) + 4) + '" text-anchor="end">3×</text><path class="cp-dose" d="' + d + '"/>' +
        (sp != null ? '<path class="cp-spk" d="M' + X(sp) + ' 128V24m-7 9l7-10 7 10"/><text x="' + (X(sp) + 12) + '" y="34">' + r1(R.bolus) + ' mcg at once</text>' : '') + (top > 400 ? '<text x="' + (X(BACK) + 8) + '" y="16">' + r1(top / 100) + '× (off the chart)</text>' : '') +
        (m === 'stop' && q ? '<path class="cp-ev" d="M' + X(STOP) + ' 20V128M' + X(BACK) + ' 20V128"/><text x="' + (X(STOP) + 4) + '" y="32">stops</text><text x="' + (X(BACK) - 4) + '" y="32" text-anchor="end">back on</text>' : '') + '<text x="38" y="150">0</text><text x="308" y="150" text-anchor="end">45 min</text><text x="173" y="150" text-anchor="middle">dose reaching the vein</text>');
      var h;
      if (m === 'start') h = verdict(R.lag >= 5 ? 'severe' : 'info', 'First drug reaches the vein after about <b>' + r1(R.lag) + ' min</b>. ' + (R.lag >= 5 ? 'The pump says “running”. The patient gets nothing yet.' : 'Less shared tubing or a faster carrier makes it shorter.'));
      if (m === 'flush') h = verdict('critical', 'The flush pushes in <b>' + r1(R.bolus) + ' mcg at once</b>: ' + r1(R.lag) + ' min of drug. BP can jump. Then the tubing is full of saline: <b>no drug for ' + r1(R.lag) + ' min</b>. BP can drop.');
      if (m === 'stop') h = q ? verdict('critical', '<b>Carrier stops:</b> dose falls to ' + r1(R.low) + '% for ' + r1(R.lowFor) + ' min' + (R.lowFor >= 20 ? ' or longer' : '') + '. <b>Back on after 20 min:</b> up to ' + r1(R.high) + '× the dose for ' + r1(R.highFor) + ' min.') : verdict('info', 'No carrier, so nothing to stop. The tubing is full of full-strength drug.');
      $('.cp-tx', host).innerHTML = h;
    }
    each(host, '[data-v]', function (b) { m = b.dataset.v; paint(); }); $$('input', host).forEach(function (i) { i.addEventListener('input', paint); }); paint();
  }
  function Swap(host, data) {
    var D = data.cpswap, mx = 50;
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="cp-bars">' + D.bars.map(function (b) { return '<div style="' + sevVars(b.sev) + '"><span>' + esc(b.label) + '</span><i><em style="width:' + b.v / mx * 100 + '%"></em></i><b>' + b.v + '%</b></div>'; }).join('') + '</div><p>' + D.text + '</p><ol class="cp-steps">' + D.steps.map(function (s) { return '<li><span>' + s + '</span></li>'; }).join('') + '</ol></div>';
  }

  /* ------------------------------------------------------------ filters */
  function Filter(host, data) {
    var D = data.cpfilter;
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><ul class="cp-fl">' + D.items.map(function (x) {
      var h = '', i, n = x.r > 12 ? 1 : x.r > 5 ? 2 : 4, g = 44 / n;
      for (i = 0; i < n * n; i++) h += '<circle cx="' + (6 + g * (i % n + 0.5)) + '" cy="' + (6 + g * (Math.floor(i / n) + 0.5)) + '" r="' + x.r + '"/>';
      return '<li><svg class="cp-fd" viewBox="0 0 56 56" aria-hidden="true"><rect x="1" y="1" width="54" height="54" rx="12"/>' + h + '</svg><div><b>' + esc(x.label) + '</b><i>' + esc(x.size) + '</i><p>' + x.text + '</p></div></li>';
    }).join('') + '</ul><p class="fine">' + D.note + '</p></div>';
  }

  /* ------------------------------------------------------------ bag to patient */
  var PIN = [[50, 34], [50, 100], [50, 146], [226, 152], [150, 192], [278, 218]];
  function Line(host, data) {
    var D = data.cpline, v = 0;
    host.classList.add('ngt', 'cp');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="cp-pic"></div><div class="cp-tx" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint(f) {
      var s = '<rect class="cp-bg" width="320" height="250" rx="14"/>', C = ['#c2410c', '#0b7285', '#6741d9'];
      C.forEach(function (c, i) { var x = 72 + i * 46; s += '<rect class="cp-bag" x="' + x + '" y="12" width="36" height="40" rx="7"/><rect x="' + (x + 4) + '" y="26" width="28" height="13" rx="3" fill="' + c + '"/><path d="M' + (x + 18) + ' 52V92" stroke="' + c + '" class="cp-tl"/><rect class="cp-pump" x="' + x + '" y="92" width="36" height="38" rx="6"/><path class="cp-scr" d="M' + (x + 6) + ' 101h24v11h-24z"/><path d="M' + (x + 18) + ' 130C' + (x + 18) + ' ' + (178 + i * 12) + ' ' + (200 - i * 6) + ' ' + (150 + i * 30) + ' 262 ' + (170 + i * 20) + '" stroke="' + c + '" class="cp-tl"/><rect x="' + (x + 11) + '" y="136" width="14" height="12" rx="3" fill="#fff" stroke="' + c + '" stroke-width="2.500"/>'; });
      s += '<path class="cp-body" d="M262 156Q318 160 320 160V234Q290 236 262 222Q252 190 262 156Z"/><circle class="cp-site" cx="266" cy="190" r="9"/><path class="cp-port" d="M176 178l-10 14h18z"/>';
      s += PIN.map(function (p, i) { return '<g class="cp-pin' + (i === v ? ' on' : '') + '" data-p="' + i + '" tabindex="0" role="button" aria-pressed="' + (i === v) + '" aria-label="' + esc(D.pins[i].label) + '"><circle class="cp-hit" cx="' + p[0] + '" cy="' + p[1] + '" r="21"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="13"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle">' + (i + 1) + '</text></g>'; }).join('');
      $('.cp-pic', host).innerHTML = '<svg class="cp-svg" viewBox="0 0 320 250" role="group" aria-label="Three bags, three pumps, tubing to the patient">' + s + '</svg>';
      $('.cp-tx', host).innerHTML = '<div class="cp-say"><i>' + (v + 1) + '</i><span><b>' + esc(D.pins[v].label) + '.</b> ' + D.pins[v].text + '</span></div>';
      keyTap(host, '.cp-pin', function (g) { v = +g.dataset.p; paint(true); });
      if (f) $('.cp-pin[data-p="' + v + '"]', host).focus({ preventScroll: true });
    }
    paint();
  }

  S.register('cpnote', Note, 'cpnote'); S.register('cpwrong', Wrong, 'cpwrong'); S.register('cpmeet', Meet, 'cpmeet'); S.register('cpchart', Chart, 'cpchart'); S.register('cppairs', Pairs, 'cppairs');
  S.register('cpplan', Plan, 'cpplan'); S.register('cpcarrier', Carrier, 'cpcarrier'); S.register('cpswap', Swap, 'cpswap'); S.register('cpfilter', Filter, 'cpfilter'); S.register('cpline', Line, 'cpline');
  window.CompatUI = { judge: judge, sim: sim };
})();
