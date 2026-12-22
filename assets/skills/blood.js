/*!
 * BloodUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/blood-transfusion.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js; styles in blood.css. All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   bldflow   { lanes:[{label, color, steps:[{label, icon, text (html), trap (html)}]}] }      the whole process on one picture, tap a step
 *   bldcheck  { rounds:[{ now, say:{name, dob}, band:{name, dob, mrn}, order:{what, need}, tag:{name, mrn, type, unit},
 *                 bag:{product, unit, type, exp, need}, bad:[field keys such as 'band.mrn' | 'tag.mrn'] (empty = everything matches),
 *                 hint (html), why (html)}], start (html), done (html) }                        tap the field that does not match
 *   bldabo    { start:'A+', plt (html), emerg (html) }            rules for red cells and plasma are in this file (ABO logic)
 *   bldprod   { items:[{label, short, look:{fill, w, h}, name, rows:[[icon, label, html]], watch (html)}] }
 *   bldset    { pins:[{label, text (html), sev?}] (7, in picture order), note (html) }
 *   bldclock  { back (min), limit (min), step, vols:[start mL, max mL, step], texts:{ok, late, short, never, over, run, tight, slow, done} (html; {r} = mL/h, {h} = time left), note (html) }
 *   bldsim    { start:{q (html), options:[{text, ok?, why (html)}]}, acts:[{id, label, icon}], no:{act id: html} (why an action is wrong),
 *               pts:[{who, base:{hr, sbp, dbp, temp, spo2, rr}, min, now:{...}, says (html), look:{ShockUI.Patient params, dark?}, right:'stop'|'go',
 *                 no:{stop?|slow?|go?: html}, why (html), need?:[act ids], actNo?:{act id: html}, then?:{q (html), options:[{text, ok?, why}]}, name, sum (html)}] }
 *
 * PUBLIC: window.BloodUI = { rbcOK, plasmaOK }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('BloodUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    tag: '<path d="M3 11V4a1 1 0 0 1 1-1h7l10 10-8 8z"/><path d="M7.5 7.5h.01"/>',
    pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
    slow: '<circle cx="12" cy="13" r="8"/><path d="M12 13l-4-3M12 2v3M9 2h6"/>',
    bagb: '<path d="M7 4h10v11a5 5 0 0 1-10 0zM12 20v2M12 1v3"/><path d="M7 10h10" />',
    hives: '<circle cx="7" cy="8" r="2.6"/><circle cx="15.5" cy="6.5" r="2"/><circle cx="16" cy="14.5" r="3"/><circle cx="8" cy="16.5" r="2"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="bld-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }

  /* ------------------------------------------------------------ 1) the whole process */
  function Flow(host, data) {
    var D = data.bldflow, all = [], h = '';
    host.classList.add('bld');
    D.lanes.forEach(function (l) {
      h += '<div class="bld-lane" style="--c:' + l.color + '"><h3>' + esc(l.label) + '</h3><div class="bld-row">' + l.steps.map(function (s) {
        all.push({ s: s, c: l.color });
        return '<button type="button" class="bld-fs" data-i="' + (all.length - 1) + '"><i>' + all.length + '</i>' + icon(s.icon) + '<span>' + esc(s.label) + '</span></button>';
      }).join('') + '</div></div>';
    });
    host.innerHTML = '<div class="card bld-flow"><div role="group" aria-label="Nine steps of a transfusion">' + h + '</div><div class="bld-fd" aria-live="polite"></div></div>';
    function show(i) {
      var a = all[i];
      pressed($$('.bld-fs', host), function (b) { return +b.dataset.i === i; });
      var d = $('.bld-fd', host); d.style.setProperty('--c', a.c);
      d.innerHTML = '<h3>' + (i + 1) + '. ' + esc(a.s.label) + '</h3><p>' + a.s.text + '</p><p class="bld-trap">' + icon('warn') + '<span>' + a.s.trap + '</span></p>';
    }
    each(host, '.bld-fs', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 2) bedside check game */
  function Check(host, data) {
    var D = data.bldcheck, n = 0, first = 0, tries = 0, solved = false;
    host.classList.add('bld');
    function f(key, lab, val, cls) { return '<button type="button" class="bld-f ' + (cls || '') + '" data-k="' + key + '"><small>' + esc(lab) + '</small><b>' + esc(val) + '</b></button>'; }
    function render(focus) {
      var r = D.rounds[n]; tries = 0; solved = false;
      host.innerHTML = '<div class="card bld-ck"><div class="bld-bar"><b>Unit ' + (n + 1) + ' of ' + D.rounds.length + '</b><span class="bld-prog"><i style="width:' + (100 * n / D.rounds.length) + '%"></i></span></div>' +
        '<p class="bld-q" tabindex="-1">' + D.start + '</p><div class="bld-desk">' +
        '<div class="bld-say">' + icon('user') + '<div class="bld-bub"><small class="bld-h">Patient says</small><div class="bld-g2">' + f('say.name', 'Name', r.say.name) + f('say.dob', 'Birth date', r.say.dob) + '</div></div></div>' +
        '<div class="bld-band"><small class="bld-h">Wristband</small><div class="bld-g3">' + f('band.name', 'Name', r.band.name) + f('band.dob', 'Birth date', r.band.dob) + f('band.mrn', 'ID number', r.band.mrn) + '</div></div>' +
        '<div class="bld-ord"><small class="bld-h">Order</small><div class="bld-g2">' + f('order.what', 'Give', r.order.what) + f('order.need', 'Special needs', r.order.need) + '</div></div>' +
        '<div class="bld-unit"><svg class="bld-top" viewBox="0 0 320 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20V14Q0 4 14 4H140Q144 -2 160 -2T180 4H306Q320 4 320 14V20Z"/><circle cx="160" cy="9" r="4"/></svg><div class="bld-ub">' +
        '<div class="bld-lab"><small class="bld-h">Bag label</small><div class="bld-ty">' + f('bag.type', 'Blood type', r.bag.type, 'bld-big') + '<div>' + f('bag.product', 'Product', r.bag.product) + f('bag.need', 'Treated', r.bag.need) + '</div></div><div class="bld-g2">' + f('bag.unit', 'Unit number', r.bag.unit) + f('bag.exp', 'Expires', r.bag.exp) + '</div></div>' +
        '<div class="bld-tag"><small class="bld-h">Blood bank tag</small><div class="bld-g2">' + f('tag.name', 'Name', r.tag.name) + f('tag.mrn', 'ID number', r.tag.mrn) + f('tag.unit', 'Unit number', r.tag.unit) + f('tag.type', 'Patient’s type', r.tag.type) + '</div></div></div></div></div>' +
        '<p class="bld-now">' + icon('clock') + 'Now: <b>' + esc(r.now) + '</b></p><button type="button" class="btn bld-all">' + icon('check') + 'Everything matches</button><div class="bld-fb" aria-live="polite"></div></div>';
      each(host, '.bld-f', function (b) { pick(b.dataset.k, b); });
      $('.bld-all', host).addEventListener('click', function () { pick('all'); });
      if (focus) $('.bld-q', host).focus({ preventScroll: true });
    }
    function pick(k, b) {
      if (solved) return;
      var r = D.rounds[n], ok = k === 'all' ? !r.bad.length : r.bad.indexOf(k) > -1, fb = $('.bld-fb', host);
      if (!ok) {
        tries++;
        if (b) b.classList.add('no');
        fb.innerHTML = verdict('severe', (k === 'all' ? '<b>Look again.</b> Something does not match.' : '<b>That one is fine.</b>') + (tries > 1 || k === 'all' ? ' ' + r.hint : ''));
        return;
      }
      solved = true; if (!tries) first++;
      $$('.bld-f', host).forEach(function (x) { x.disabled = true; x.classList.remove('no'); if (r.bad.indexOf(x.dataset.k) > -1) x.classList.add('hit'); });
      $('.bld-all', host).hidden = true;
      var last = n === D.rounds.length - 1;
      fb.innerHTML = verdict(r.bad.length ? 'critical' : 'normal', (r.bad.length ? '<b>Mismatch found. Do not give it.</b> ' : '<b>All match. Safe to go on.</b> ') + r.why) + '<button type="button" class="btn bld-nx">' + (last ? 'See the score' : 'Next unit') + icon('right') + '</button>';
      $('.bld-nx', host).addEventListener('click', function () { if (last) end(); else { n++; render(true); up(); } });
      $('.bld-nx', host).focus({ preventScroll: true });
    }
    function up() { var y = host.getBoundingClientRect().top; if (y < 0) window.scrollTo({ top: window.pageYOffset + y - 76, behavior: U.reduced() ? 'auto' : 'smooth' }); }
    function end() {
      host.innerHTML = '<div class="card bld-ck"><h3 tabindex="-1">' + first + ' of ' + D.rounds.length + ' right on the first look</h3>' + verdict('normal', D.done) + '<button type="button" class="btn btn-ghost bld-ag">' + icon('refresh') + 'Play again</button></div>';
      $('h3', host).focus({ preventScroll: true }); up();
      $('.bld-ag', host).addEventListener('click', function () { n = 0; first = 0; render(true); });
    }
    render();
  }

  /* ------------------------------------------------------------ 3) ABO / Rh */
  var TYPES = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
  function abo(t) { return t.replace(/[+-]/, ''); }
  function flags(t) { return abo(t) === 'O' ? '' : abo(t); }
  function rbcOK(don, rec) { // 'yes' | 'rh' (Rh positive cells to an Rh negative patient) | 'no'
    var f = flags(don), r = flags(rec);
    for (var i = 0; i < f.length; i++) if (r.indexOf(f[i]) < 0) return 'no';
    return /\+/.test(don) && /-/.test(rec) ? 'rh' : 'yes';
  }
  function plasmaOK(don, rec) { // plasma carries antibodies against the flags its donor lacks
    var r = flags(rec), d = flags(don === 'O' ? 'O+' : don + '+');
    for (var i = 0; i < r.length; i++) if (d.indexOf(r[i]) < 0) return 'no';
    return 'yes';
  }
  function T(t) { return t.replace('-', '−'); }
  function bagSVG(t, kind, st) {
    var c = kind === 'p' ? '#ffe066' : '#c92a2a';
    return '<svg viewBox="0 0 48 64" aria-hidden="true"><path d="M20 2h8v5h-8z" fill="#adb5bd"/><path d="M8 7h32q4 0 4 5v34q0 9-10 9H14Q4 55 4 46V12q0-5 4-5z" fill="' + c + '" stroke="#0b2545" stroke-width="1.5"/><path d="M24 55v7" stroke="#0b2545" stroke-width="2.5"/><rect x="8" y="17" width="32" height="22" rx="4" fill="#fff"/><text x="24" y="33" text-anchor="middle">' + T(t) + '</text></svg>' +
      '<i class="bld-mk">' + (st === 'yes' ? icon('check') : st === 'rh' ? '!' : icon('x')) + '</i>';
  }
  function cellSVG(t) {
    var f = flags(t), rh = /\+/.test(t), s = '<circle cx="78" cy="70" r="40" fill="#d6453d" stroke="#8f1d1d" stroke-width="3"/><circle cx="78" cy="70" r="19" fill="#b8322c" opacity=".55"/>', i, a;
    for (i = 0; i < 8; i++) {
      a = i * Math.PI / 4; var k = i % 2 ? (rh ? 'D' : '') : f.length === 2 ? f[(i / 2) % 2] : f;
      if (!k) continue;
      var x = 78 + Math.cos(a) * 51, y = 70 + Math.sin(a) * 51;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11" fill="' + (k === 'A' ? '#1971c2' : k === 'B' ? '#e67700' : '#2b8a3e') + '" stroke="#fff" stroke-width="2"/><text class="bld-w" x="' + x.toFixed(1) + '" y="' + (y + 4.5).toFixed(1) + '" text-anchor="middle">' + k + '</text>';
    }
    var anti = ['A', 'B'].filter(function (q) { return f.indexOf(q) < 0; });
    [0, 1, 2, 3].forEach(function (j) {
      if (!anti.length) return;
      var q = anti[j % anti.length], px = 190 + (j % 2) * 62, py = 26 + Math.floor(j / 2) * 58;
      s += '<g transform="translate(' + px + ' ' + py + ')" stroke="' + (q === 'A' ? '#1971c2' : '#e67700') + '" stroke-width="6" stroke-linecap="round" fill="none"><path d="M0 34V16M0 16L-11 2M0 16L11 2"/></g><text class="bld-an" x="' + (px + 10) + '" y="' + (py + 34) + '">' + q + '</text>';
    });
    if (!anti.length) s += '<text class="bld-an" x="222" y="68" text-anchor="middle">no antibodies</text>';
    return '<svg class="bld-cell" viewBox="0 0 290 158" role="img" aria-label="A red cell with its flags, and the antibodies in the plasma of type ' + T(t) + '">' + s + '<text class="bld-cap" x="78" y="152" text-anchor="middle">flags on the cell</text><text class="bld-cap" x="222" y="152" text-anchor="middle">antibodies in plasma</text></svg>';
  }
  function Abo(host, data) {
    var D = data.bldabo;
    host.classList.add('bld');
    host.innerHTML = '<div class="card"><p class="bld-q0">My patient is</p><div class="bld-types" role="group" aria-label="Patient blood type">' + TYPES.map(function (t) { return '<button type="button" class="chip-b" data-t="' + t + '">' + T(t) + '</button>'; }).join('') + '</div><div class="bld-two"><div class="bld-me"></div><div class="bld-res" aria-live="polite"></div></div></div>' +
      '<div class="bld-em">' + verdict('critical', D.emerg) + verdict('info', D.plt) + '</div>';
    function show(t) {
      pressed($$('.bld-types button', host), function (b) { return b.dataset.t === t; });
      var f = flags(t), anti = ['A', 'B'].filter(function (q) { return f.indexOf(q) < 0; });
      $('.bld-me', host).innerHTML = cellSVG(t) + '<p class="bld-tx">' + (anti.length ? 'This plasma attacks any cell with <b>' + anti.join(' or ') + '</b> flags.' : 'Nothing in this plasma attacks A or B: <b>any ABO red cells</b>.') + (/-/.test(t) ? ' No D flag: <b>Rh negative</b>.' : '') + '</p>';
      function row(list, kind, fn) { return '<div class="bld-bags bld-n' + list.length + '">' + list.map(function (d) { var o = fn(d, t); return '<span class="bld-b ' + o + '" role="img" aria-label="' + T(d) + ': ' + (o === 'yes' ? 'can be given' : o === 'rh' ? 'emergency only' : 'never') + '">' + bagSVG(d, kind, o) + '</span>'; }).join('') + '</div>'; }
      $('.bld-res', host).innerHTML = '<h3>Red cells ' + (rbcCount(t)) + '</h3>' + row(TYPES, 'r', rbcOK) + '<h3>Plasma <small>(the reverse; Rh does not matter)</small></h3>' + row(['O', 'A', 'B', 'AB'], 'p', plasmaOK) +
        '<p class="bld-key"><span class="yes">' + icon('check') + 'fits</span>' + (/-/.test(t) ? '<span class="rh"><i>!</i>emergency only, per policy</span>' : '') + '<span class="no">' + icon('x') + 'never</span></p>';
    }
    function rbcCount(t) { var n = TYPES.filter(function (d) { return rbcOK(d, t) === 'yes'; }).length; return '<small>(' + n + ' of 8 types fit)</small>'; }
    each(host, '.bld-types button', function (b) { show(b.dataset.t); });
    show(D.start);
  }

  /* ------------------------------------------------------------ 4) products */
  function Prod(host, data) {
    var D = data.bldprod;
    host.classList.add('bld');
    host.innerHTML = '<div class="card"><div class="bld-ptabs" role="group" aria-label="Blood products">' + D.items.map(function (p, i) {
      var L = p.look, x = 40 - L.w / 2;
      return '<button type="button" class="bld-pt" data-i="' + i + '"><svg viewBox="0 0 80 84" aria-hidden="true"><path d="M36 4h8v8h-8z" fill="#adb5bd"/><rect x="' + x + '" y="12" width="' + L.w + '" height="' + L.h + '" rx="9" fill="#fff" stroke="#0b2545" stroke-width="2.5"/><path d="M' + (x + 2) + ' 26H' + (x + L.w - 2) + 'V' + (L.h + 4) + 'q0 6-7 6H' + (x + 9) + 'q-7 0-7-6z" fill="' + L.fill + '"/><path d="M40 ' + (12 + L.h) + 'v8" stroke="#0b2545" stroke-width="3"/></svg><span>' + esc(p.label) + '</span></button>';
    }).join('') + '</div><div class="bld-pd" aria-live="polite"></div></div>';
    function show(i) {
      var p = D.items[i];
      pressed($$('.bld-pt', host), function (b) { return +b.dataset.i === i; });
      $('.bld-pd', host).innerHTML = '<h3>' + esc(p.name) + '</h3><dl class="bld-dl">' + p.rows.map(function (r) { return '<div><dt>' + icon(r[0]) + esc(r[1]) + '</dt><dd>' + r[2] + '</dd></div>'; }).join('') + '</dl><p class="bld-trap">' + icon('warn') + '<span>' + p.watch + '</span></p>';
    }
    each(host, '.bld-pt', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 5) the set-up */
  var PIN = [[266, 44], [50, 122], [196, 152], [192, 194], [212, 262], [108, 330], [208, 334]];
  function Set_(host, data) {
    var D = data.bldset, s = '';
    host.classList.add('bld');
    s += '<path d="M60 14H262M160 14V350" stroke="#adb5bd" stroke-width="6" stroke-linecap="round" fill="none"/>';
    s += '<path d="M82 118C82 150 150 142 156 168M226 128C226 152 168 142 162 168" stroke="#d6e4f0" stroke-width="9" fill="none"/><path d="M82 118C82 150 150 142 156 168" stroke="#74c0fc" stroke-width="5" fill="none"/><path d="M226 128C226 152 168 142 162 168" stroke="#c92a2a" stroke-width="5" fill="none"/>';
    s += '<rect x="54" y="22" width="56" height="92" rx="12" fill="#fff" stroke="#0b2545" stroke-width="2.5"/><path d="M57 40H107V100q0 11-11 11H68q-11 0-11-11z" fill="#d0ebff"/><text x="82" y="74" text-anchor="middle" class="bld-s">0.9%</text><text x="82" y="89" text-anchor="middle" class="bld-s">saline</text>';
    s += '<rect x="188" y="18" width="76" height="108" rx="14" fill="#e7edf4" stroke="#7c93ab" stroke-width="3"/><rect x="198" y="26" width="56" height="94" rx="12" fill="#c92a2a" stroke="#0b2545" stroke-width="2"/><rect x="204" y="44" width="44" height="40" rx="5" fill="#fff"/><text x="226" y="62" text-anchor="middle" class="bld-s">RED</text><text x="226" y="76" text-anchor="middle" class="bld-s">CELLS</text>';
    s += '<rect x="146" y="166" width="26" height="52" rx="8" fill="#fff" stroke="#0b2545" stroke-width="2.5"/><path d="M148 194H170V208q0 8-8 8H156q-8 0-8-8z" fill="#c92a2a"/><path d="M149 188H169M149 182l4 6 4-6 4 6 4-6 4 6" stroke="#1971c2" stroke-width="2.5" fill="none"/>';
    s += '<path d="M159 218V350C159 372 140 366 128 366" stroke="#c92a2a" stroke-width="6" fill="none"/>';
    s += '<rect x="112" y="236" width="94" height="52" rx="10" fill="#fff4e6" stroke="#e8590c" stroke-width="2.5"/><path d="M128 252c8-8 8 8 16 0s8 8 16 0 8 8 16 0 8 8 14 0" stroke="#c92a2a" stroke-width="5" fill="none"/><text x="159" y="280" text-anchor="middle" class="bld-s">warmer</text>';
    s += '<path d="M4 356C50 340 90 346 130 354C160 358 176 364 182 372C186 382 170 386 150 384L4 398Z" fill="#f0c9a8" stroke="#c08a62" stroke-width="2"/><path d="M128 366l-22 2" stroke="#2b8a3e" stroke-width="8" stroke-linecap="round"/><rect x="92" y="354" width="34" height="24" rx="5" fill="#fff" opacity=".75" stroke="#868e96"/>';
    s += '<g><rect x="208" y="334" width="100" height="58" rx="10" fill="#fff" stroke="#c92a2a" stroke-width="2.5"/><text x="258" y="357" text-anchor="middle" class="bld-s">No LR, no D5W</text><text x="258" y="375" text-anchor="middle" class="bld-s">No drugs</text></g>';
    D.pins.forEach(function (p, i) { s += '<g class="bld-pin" data-i="' + i + '"><circle cx="' + PIN[i][0] + '" cy="' + PIN[i][1] + '" r="26" fill="transparent"/><circle class="bld-pc" cx="' + PIN[i][0] + '" cy="' + PIN[i][1] + '" r="14"/><text x="' + PIN[i][0] + '" y="' + (PIN[i][1] + 5) + '" text-anchor="middle">' + (i + 1) + '</text></g>'; });
    host.innerHTML = '<div class="card bld-two"><svg class="bld-setsv" viewBox="0 0 320 402" role="img" aria-label="Blood and saline bags on Y tubing with a filter, a warmer and an IV in the arm, with seven numbered parts">' + s + '</svg><div><div class="bld-parts" role="group" aria-label="Parts">' + D.pins.map(function (p, i) { return '<button type="button" class="bld-part" data-i="' + i + '"><i>' + (i + 1) + '</i>' + esc(p.label) + '</button>'; }).join('') + '</div><div class="bld-det" aria-live="polite"></div></div></div>' + (D.note ? '<p class="bld-note">' + icon('info') + '<span>' + D.note + '</span></p>' : '');
    function show(i) {
      pressed($$('.bld-part', host), function (b) { return +b.dataset.i === i; });
      $$('.bld-pin', host).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === i); });
      $('.bld-det', host).innerHTML = '<h3>' + (i + 1) + '. ' + esc(D.pins[i].label) + '</h3><p>' + D.pins[i].text + '</p>';
    }
    each(host, '.bld-part, .bld-pin', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 6) the 4-hour clock */
  function Clock(host, data) {
    var D = data.bldclock, t = 15, v = D.vols[0], run = false;
    host.classList.add('bld');
    function rng(id, lab, max, step) { return '<div class="bld-lbl"><label for="' + id + '">' + lab + '</label><output></output></div><div class="bld-rng"><button type="button" class="bld-pm" data-for="' + id + '" data-d="-1" aria-label="Less">−</button><input type="range" id="' + id + '" min="0" max="' + max + '" step="' + step + '"><button type="button" class="bld-pm" data-for="' + id + '" data-d="1" aria-label="More">+</button></div>'; }
    host.innerHTML = '<div class="card"><h3>The 4-hour clock</h3><div class="bld-seg" role="group" aria-label="Is the unit running?"><button type="button" class="chip-b" data-r="0">Not started</button><button type="button" class="chip-b" data-r="1">Running</button></div>' +
      '<div class="bld-tl" aria-hidden="true"><span class="a"></span><span class="b"></span><span class="c"></span><i></i></div><div class="bld-ticks" aria-hidden="true"><span style="left:0">0</span><span style="left:20%">1 h</span><span style="left:40%">2 h</span><span style="left:60%">3 h</span><span style="left:80%"><b>4 h</b></span></div>' +
      rng('bldT', 'Time since it left the refrigerator', D.limit + 60, D.step) + '<div class="bld-vol">' + rng('bldV', 'Still in the bag', D.vols[1], D.vols[2]) + '</div><div class="bld-co" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    var iT = $('#bldT', host), iV = $('#bldV', host);
    function hm(m) { var h = Math.floor(m / 60), q = m % 60; return (h ? h + ' h' : '') + (h && q ? ' ' : '') + (q || !h ? q + ' min' : ''); }
    function paint() {
      iT.value = t; iV.value = v;
      pressed($$('.bld-seg button', host), function (b) { return (b.dataset.r === '1') === run; });
      $('.bld-vol', host).hidden = !run;
      var o = $$('output', host); o[0].textContent = hm(t); o[1].textContent = v + ' mL';
      $('.bld-tl i', host).style.left = (100 * t / (D.limit + 60)) + '%';
      var left = D.limit - t, r = left > 0 ? Math.ceil(v / (left / 60)) : 0, x = D.texts, k, sev;
      if (run && v === 0) { k = 'done'; sev = 'normal'; }
      else if (left <= 0) { k = run ? 'over' : 'never'; sev = 'critical'; }
      else if (!run) { k = t <= D.back ? 'ok' : left <= 120 ? 'short' : 'late'; sev = k === 'ok' ? 'normal' : k === 'short' ? 'severe' : 'moderate'; } // short: 2 h or less left is too little to start
      else if (r > 250) { k = 'tight'; sev = 'severe'; }
      else { k = 'run'; sev = 'normal'; }
      $('.bld-co', host).innerHTML = verdict(sev, x[k].replace('{r}', r).replace('{h}', hm(Math.max(0, left))));
    }
    iT.addEventListener('input', function () { t = +iT.value; paint(); });
    iV.addEventListener('input', function () { v = +iV.value; paint(); });
    each(host, '.bld-pm', function (b) {
      if (b.dataset.for === 'bldT') t = clamp(t + b.dataset.d * D.step, 0, D.limit + 60); else v = clamp(v + b.dataset.d * D.vols[2], 0, D.vols[1]);
      paint();
    });
    each(host, '.bld-seg button', function (b) { run = b.dataset.r === '1'; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 7) first minutes simulator */
  function Sim(host, data) {
    var D = data.bldsim, cur = 0, done = {}, started = false, pt = null;
    var K = [['hr', 'HR'], ['bp', 'BP'], ['temp', '°F'], ['spo2', 'SpO₂'], ['rr', 'RR']];
    host.classList.add('bld');
    host.innerHTML = '<div class="card bld-sim"><div class="bld-pts" role="group" aria-label="Patients">' + D.pts.map(function (p, i) { return '<button type="button" class="chip-b" data-i="' + i + '" aria-label="Patient ' + (i + 1) + '">' + (i + 1) + '</button>'; }).join('') + '</div>' +
      '<div class="bld-two"><div><div class="bld-scene"><div class="bld-pic"></div><div class="bld-pill"><span class="bld-min"></span><span class="bld-st"></span></div></div><table class="bld-vt"></table></div><div class="bld-act"><p class="bld-cue"></p><div class="bld-log"></div><h4 class="bld-ask" tabindex="-1"></h4><div class="bld-ops"></div><div class="bld-fb" aria-live="polite"></div></div></div></div>';
    pt = S.Patient($('.bld-pic', host), { bag: 'RBC', label: 'The patient in bed with a blood bag' });
    var ln = $('path[d^="M62 136"]', pt.svg); if (ln) ln.setAttribute('class', 'bld-ivl');
    function val(v, k) { return k === 'bp' ? v.sbp + '/' + v.dbp : k === 'temp' ? v.temp.toFixed(1) : k === 'spo2' ? v.spo2 + '%' : v[k]; }
    function vit(p, now) {
      var diff = { hr: 20, bp: 30, temp: 1.8, spo2: 4, rr: 8 };
      $('.bld-vt', host).innerHTML = '<tr><th></th>' + K.map(function (k) { return '<th scope="col">' + k[1] + '</th>'; }).join('') + '</tr><tr><th scope="row">Before</th>' + K.map(function (k) { return '<td>' + val(p.base, k[0]) + '</td>'; }).join('') + '</tr>' +
        '<tr class="now"><th scope="row">Now</th>' + K.map(function (k) { if (!now) return '<td>–</td>'; var a = k[0] === 'bp' ? 'sbp' : k[0], d = Math.round(Math.abs(p.now[a] - p.base[a]) * 10) / 10; return '<td class="' + (d >= diff[k[0]] ? 'hot' : '') + '">' + val(p.now, k[0]) + '</td>'; }).join('') + '</tr>';
    }
    function bagState(s) { var e = $('.bld-st', host); e.className = 'bld-st ' + s; $('.bld-scene', host).setAttribute('data-s', s); e.textContent = { wait: 'Not started', on: 'Blood running', off: 'Stopped' }[s]; }
    function ask(q, opts, fn, keep) {
      var a = $('.bld-ask', host); a.innerHTML = q; $('.bld-fb', host).innerHTML = '';
      $('.bld-ops', host).innerHTML = (keep ? opts : shuffle(opts)).map(function (o) { return '<button type="button" class="bld-o" data-i="' + opts.indexOf(o) + '">' + (o.icon ? icon(o.icon) : '') + '<span>' + esc(o.text) + '</span></button>'; }).join('');
      each(host, '.bld-ops .bld-o', function (b) {
        var o = opts[+b.dataset.i];
        if (!o.ok) { b.classList.add('no'); b.disabled = true; $('.bld-fb', host).innerHTML = verdict('severe', '<b>Not this.</b> ' + o.why); return; }
        fn(o, b);
      });
    }
    function log(html) { $('.bld-log', host).innerHTML += '<p>' + icon('check') + '<span>' + html + '</span></p>'; }
    function look(p, on) { pt.set(Object.assign({ rr: (on ? p.now : p.base).rr, urine: 0.4, conc: 0.1 }, on ? p.look : {})); $('.bld-pic', host).classList.toggle('dark', !!(on && p.look.dark)); $('.bld-pic', host).classList.toggle('shake', !!(on && p.look.shake)); }
    function open(i, focus) {
      cur = i; var p = D.pts[i];
      pressed($$('.bld-pts button', host), function (b) { return +b.dataset.i === i; });
      $$('.bld-pts button', host).forEach(function (b) { b.classList.toggle('ok', !!done[b.dataset.i]); });
      $('.bld-log', host).innerHTML = ''; $('.bld-scene', host).classList.remove('newline'); look(p, false); vit(p, false); bagState('wait');
      $('.bld-min', host).textContent = 'Before';
      $('.bld-cue', host).innerHTML = '<b>' + esc(p.who) + '</b> Check done, vital signs taken.';
      if (started) change(p); else ask(D.start.q, D.start.options, function (o) { started = true; log(o.why); change(p); });
      if (focus) $('.bld-ask', host).focus({ preventScroll: true });
    }
    function change(p) {
      look(p, true); vit(p, true); bagState('on'); $('.bld-min', host).textContent = p.min + ' min';
      $('.bld-cue', host).innerHTML = '<b>' + esc(p.who) + '</b> ' + p.says;
      ask('The blood is running. What do you do?', [{ id: 'stop', text: 'Stop the blood', icon: 'x' }, { id: 'slow', text: 'Slow it and watch', icon: 'slow' }, { id: 'go', text: 'Keep going', icon: 'right' }].map(function (o) { o.ok = o.id === p.right; o.why = (p.no || {})[o.id] || ''; return o; }), function () {
        log(p.why);
        if (p.right === 'go') { finish(p); return; }
        bagState('off'); drill(p);
      }, true);
      $('.bld-ask', host).focus({ preventScroll: true });
    }
    function drill(p) {
      var left = p.need.slice();
      ask('Stopped. Tap <b>all</b> you do next', D.acts.map(function (a) { return { id: a.id, text: a.label, icon: a.icon, ok: p.need.indexOf(a.id) > -1, why: (p.actNo || {})[a.id] || D.no[a.id] || '' }; }), function (o, b) {
        if (b.classList.contains('yes')) return;
        if (o.id === 'line') $('.bld-scene', host).classList.add('newline'); // the old tubing stays red until it is changed
        b.classList.add('yes'); b.setAttribute('aria-disabled', 'true'); left = left.filter(function (x) { return x !== o.id; });
        $('.bld-fb', host).innerHTML = left.length ? verdict('normal', '<b>Yes.</b> ' + left.length + ' more.') : '';
        if (!left.length) { log(p.need.map(function (id) { return esc(D.acts.filter(function (a) { return a.id === id; })[0].label); }).join(' · ')); ask(p.then.q, p.then.options, function (x) { log(x.why); finish(p); }); $('.bld-ask', host).focus({ preventScroll: true }); }
      });
    }
    function finish(p) {
      done[cur] = true; $$('.bld-pts button', host)[cur].classList.add('ok');
      var n = Object.keys(done).length, nx = -1, k;
      for (k = 1; k <= D.pts.length && nx < 0; k++) if (!done[(cur + k) % D.pts.length]) nx = (cur + k) % D.pts.length;
      $('.bld-ask', host).innerHTML = esc(p.name); $('.bld-ops', host).innerHTML = '';
      $('.bld-fb', host).innerHTML = verdict(p.right === 'go' ? 'normal' : 'critical', p.sum) + (nx < 0 ? '<p class="bld-end">' + icon('check') + '<b>All ' + n + ' patients done.</b></p>' : '') + '<button type="button" class="btn bld-nx">' + (nx < 0 ? icon('refresh') + 'Start over' : 'Next patient' + icon('right')) + '</button>';
      $('.bld-nx', host).addEventListener('click', function () {
        if (nx < 0) { done = {}; started = false; open(0, true); } else open(nx, true);
        var y = host.getBoundingClientRect().top; if (y < 0) window.scrollTo({ top: window.pageYOffset + y - 76, behavior: U.reduced() ? 'auto' : 'smooth' });
      });
      $('.bld-nx', host).focus({ preventScroll: true });
    }
    each(host, '.bld-pts button', function (b) { open(+b.dataset.i); });
    open(0);
  }

  S.register('bldflow', Flow, 'bldflow');
  S.register('bldcheck', Check, 'bldcheck');
  S.register('bldabo', Abo, 'bldabo');
  S.register('bldprod', Prod, 'bldprod');
  S.register('bldset', Set_, 'bldset');
  S.register('bldclock', Clock, 'bldclock');
  S.register('bldsim', Sim, 'bldsim');
  window.BloodUI = { rbcOK: rbcOK, plasmaOK: plasmaOK };
})();
