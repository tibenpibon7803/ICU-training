/*!
 * PpeUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/isolation-ppe.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in ppe.css (after ngt.css, foley.css). All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   ppsigns  { start?, signs:[{id, label, sub, color, ink, icon, wear:[gear ids], room (html), who (html), hands (html)}], note (html) }
 *            gear ids: gel, soap, gown, mask, n95, eye, gloves, door, fan, flower.   The sign list is shared with ppgame.
 *   ppgame   { ask, items:[{who, clue (html), ans:[sign ids], why (html), wear:[gear ids], tip?:{signId: html}}], bonus:{title, items:[...]}, done (html), end (html) }
 *            one or two signs per door; every wrong try shows a hint and is counted once
 *   ppdress  { start, sets:[{id, label, sub, gear:['gown','mask'|'n95','eye','gloves']}], on:{ok:{gear: html}, early:{gear: html}, extra:{gear: html}, done (html)},
 *              off:{ok:{}, bad:{}, done (html), dirty (html)}, note (html) }
 *   ppfit    { tabs:[{id:'fit'|'seal'|'papr', label, when, text (html)}], beard:{label, text (html)} }
 *   pphands  { moments:[{label, icon, text (html)} x5], times:[{icon, label, text (html)}], note? (html) }
 *   ppair    { views:[{id:'ok'|'open'|'fail'|'left', label, sev, text (html)}], ach:[{v, label}], note (html) }
 *            air cleaning: share left = exp(-ACH x minutes / 60); 99.9% gone = 69 min at 6, 35 min at 12 air changes an hour
 *   ppstop   { bars:[{label, from?: text, days (0-7), text (html)}], open:[{label, text (html)}], note (html) }
 *   pptime   { max (h), start, lanes:[{label, zones:[{to (h, inclusive), sev, text (html)}]}], note (html) }
 *
 * PUBLIC: window.PpeUI = { left(ach, min) -> 0..1, off(set, taps) -> [places touched] }   (used by tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('PpeUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    ppgown: '<path d="M9 3c1 2 5 2 6 0l5 3-2 7-2-1v9H8v-9l-2 1-2-7z"/><path d="M8 13h8"/>',
    ppmask: '<path d="M5 8c4-2 10-2 14 0v6c-4 4-10 4-14 0z"/><path d="M5 9H2v4l3 1M19 9h3v4l-3 1M8 11h8M8 14h8"/>',
    ppn95: '<path d="M4 13c1-5 4-7 8-7s7 2 8 7c-1 4-4 6-8 6s-7-2-8-6z"/><path d="M12 6v13M5 10L2 5M19 10l3-5"/>',
    ppeye: '<path d="M3 9h18v4c0 3-6 4-8 1h-2c-2 3-8 2-8-1z"/><path d="M3 10L1 8M21 10l2-2"/>',
    ppglove: '<path d="M7 21v-6l-3-4c-1-2 1-3 2-2l2 2V4c0-2 2-2 2 0v5V3c0-2 3-2 3 0v6-5c0-2 2-2 2 0v6-3c0-2 2-2 2 0v8l-2 6z"/>',
    ppgel: '<path d="M8 10h8v11H8zM10 10V6h4v4M10 6V3h6v2"/><path d="M12 13v4M10 15h4"/>',
    ppsoap: '<path d="M4 6h8a3 3 0 0 1 3 3v1M4 3v6M13 10h4"/><path d="M15 13v2M12 17c2-2 5-2 8 0l-2 4h-7z"/>',
    ppdoor: '<path d="M5 21V3h12v18M3 21h18"/><circle cx="14" cy="12" r="1"/>',
    ppfan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c-3-3-1-7 2-7s2 5-2 7zM14 12c3-3 7-1 7 2s-5 2-7-2zM12 14c3 3 1 7-2 7s-2-5 2-7zM10 12c-3 3-7 1-7-2s5-2 7 2z"/>',
    ppflower: '<circle cx="12" cy="8" r="2"/><path d="M12 6c-2-5 4-5 0 0zM14 8c5-2 5 4 0 0zM12 10v11M10 8c-5 2-5-4 0 0zM12 17c3 0 5-2 5-4M4 4l16 16"/>',
    ppshield: '<path d="M12 2l8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5z"/>',
    pptoilet: '<path d="M7 3h10v7H7zM4 11h16c0 5-3 7-6 7v3H9v-3c-3 0-5-3-5-7z"/>',
    ppneedle: '<path d="M3 21l6-6M8 12l4 4M10 10l4 4 6-6-4-4zM18 6l3-3"/>',
    pptruck: '<path d="M2 7h12v9H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    ppwipe: '<path d="M4 14c4-3 9 2 16-2v7H4zM9 11V6a2 2 0 0 1 4 0v5"/>'
  });
  var GEAR = { gel: ['ppgel', 'Clean hands'], soap: ['ppsoap', 'Soap + water'], gown: ['ppgown', 'Gown'], mask: ['ppmask', 'Surgical mask'], n95: ['ppn95', 'N95 or PAPR'], eye: ['ppeye', 'Eye protection'], gloves: ['ppglove', 'Gloves'], door: ['ppdoor', 'Door closed'], fan: ['ppfan', 'Negative pressure'], flower: ['ppflower', 'No plants'] };
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function p(cls, d) { return '<path class="' + cls + '" d="' + d + '"/>'; }
  function same(a, b) { return a.slice().sort().join() === b.slice().sort().join(); }
  function gearRow(ids) { return '<ul class="pp-gear">' + ids.map(function (g) { return '<li>' + icon(GEAR[g][0]) + '<span>' + GEAR[g][1] + '</span></li>'; }).join('') + '</ul>'; }
  function svg(w, h, label, s, c) { return '<svg class="' + (c || '') + '" viewBox="' + (w === 'nurse' ? '34 12 262 338' : '0 0 ' + w + ' ' + h) + '" role="img" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function germ(x, y, r, c) {
    var s = '', i, a; r = r || 7;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += 'M' + (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1) + 'L' + (x + Math.cos(a) * r * 1.55).toFixed(1) + ' ' + (y + Math.sin(a) * r * 1.55).toFixed(1); }
    return '<g class="pp-germ ' + (c || '') + '"><path d="' + s + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></g>';
  }

  /* ------------------------------------------------------------ door picture */
  function door(signs, open) {
    var s = '<rect class="pp-wall" width="150" height="200" rx="10"/><rect class="pp-frame" x="22" y="14" width="106" height="186"/><rect class="pp-door" x="29" y="21" width="92" height="179"/><rect class="pp-win" x="' + (signs.length ? 84 : 58) + '" y="34" width="' + (signs.length ? 27 : 34) + '" height="54" rx="3"/><circle class="pp-knob" cx="110" cy="124" r="5"/>';
    if (!signs.length) return s + '<rect class="pp-empty" x="40" y="98" width="58" height="62" rx="5"/><text class="pp-q" x="69" y="140" text-anchor="middle">?</text>';
    signs.forEach(function (g, i) {
      var y = signs.length > 1 ? 32 + i * 76 : 58;
      s += '<g transform="translate(35 ' + y + ')"><rect width="46" height="68" rx="5" style="fill:' + g.color + '" class="pp-sg"/><g transform="translate(9 6) scale(1.17)" fill="none" stroke="' + g.ink + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + icon(g.icon).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g><path d="M9 46h28M9 53h28M9 60h17" stroke="' + g.ink + '" stroke-width="3" stroke-linecap="round" opacity=".75"/></g>';
    });
    return s;
  }
  function doorSVG(signs) { return svg(150, 200, signs.length ? 'Room door with the sign: ' + signs.map(function (g) { return g.label; }).join(' and ') : 'Room door with no sign yet', door(signs), 'pp-dr'); }
  function pick(all, id) { return all.filter(function (g) { return g.id === id; })[0]; }
  function signBtns(all, cls) { return '<div class="pp-sb ' + (cls || '') + '" role="group" aria-label="Door signs">' + all.map(function (g) { return '<button type="button" data-s="' + g.id + '" style="--c:' + g.color + ';--k:' + g.ink + '" aria-pressed="false">' + icon(g.icon) + '<b>' + esc(g.label) + '</b><small>' + esc(g.sub) + '</small></button>'; }).join('') + '</div>'; }

  /* ------------------------------------------------------------ 1) six signs */
  function Signs(host, data) {
    var D = data.ppsigns;
    host.classList.add('ngt', 'pp');
    host.innerHTML = '<div class="card">' + signBtns(D.signs) + '<div class="pp-sd" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function show(id) {
      var g = pick(D.signs, id);
      pressed($$('[data-s]', host), function (b) { return b.dataset.s === id; });
      $('.pp-sd', host).innerHTML = '<div class="pp-dg">' + doorSVG([g]) + gearRow(g.wear) + '</div><dl class="pp-dl"><div><dt>Who</dt><dd>' + g.who + '</dd></div><div><dt>Room</dt><dd>' + g.room + '</dd></div><div><dt>Hands</dt><dd>' + g.hands + '</dd></div></dl>';
    }
    each(host, '[data-s]', function (b) { show(b.dataset.s); });
    show(D.start || D.signs[0].id);
  }

  /* ------------------------------------------------------------ 2) pick the door sign */
  function Game(host, data) {
    var D = data.ppgame, all = data.ppsigns.signs, deck, i, sel, tries, right, bonus, hung;
    host.classList.add('ngt', 'pp');
    host.innerHTML = '<div class="card pp-gm"></div>';
    var box = $('.pp-gm', host);
    function q() {
      var c = deck[i]; sel = []; tries = 0; hung = false;
      box.innerHTML = '<div class="ngt-bar"><span>' + (bonus ? 'Bonus ' : '') + (i + 1) + ' of ' + deck.length + '</span><i><em style="width:' + (i / deck.length * 100) + '%"></em></i></div><div class="pp-cs"><div class="pp-dw">' + doorSVG([]) + '</div><div><h3 tabindex="-1">' + esc(c.who) + '</h3><p>' + c.clue + '</p></div></div><p class="ngt-q">' + esc(D.ask) + '</p>' + signBtns(all, 'sm') + '<button type="button" class="btn pp-hang" disabled>Hang it' + icon('right') + '</button><div class="pp-fb" aria-live="polite"></div>';
      each(box, '[data-s]', function (b) {
        var id = b.dataset.s, k = sel.indexOf(id); if (hung) return;
        if (k >= 0) sel.splice(k, 1); else { if (sel.length > 1) sel.shift(); sel.push(id); }
        paint(); $('.pp-fb', box).innerHTML = '';
      });
      $('.pp-hang', box).addEventListener('click', hang);
    }
    function paint() {
      pressed($$('[data-s]', box), function (b) { return sel.indexOf(b.dataset.s) >= 0; });
      $('.pp-dw', box).innerHTML = doorSVG(sel.map(function (s) { return pick(all, s); }));
      var h = $('.pp-hang', box); h.disabled = !sel.length; h.innerHTML = (sel.length > 1 ? 'Hang both' : 'Hang it') + icon('right');
    }
    function hang() {
      var c = deck[i], fb = $('.pp-fb', box);
      if (!same(sel, c.ans)) {
        tries += 1;
        var part = sel.every(function (s) { return c.ans.indexOf(s) >= 0; }), t = '';
        sel.forEach(function (s) { if (!t && c.tip && c.tip[s] && c.ans.indexOf(s) < 0) t = c.tip[s]; });
        if (!part && !t) t = c.ans.length > 1 && sel.some(function (s) { return c.ans.indexOf(s) >= 0; }) ? 'One of them is right. Which one doesn’t fit?' : 'How does this germ travel: hands, drops or air?';
        fb.innerHTML = verdict('severe', part ? '<b>Right, but not enough.</b> This door needs a second sign.' : '<b>Not this door.</b> ' + t); return;
      }
      if (!tries) right += 1; hung = true;
      $$('[data-s]', box).forEach(function (b) { b.disabled = true; }); $('.pp-hang', box).hidden = true;
      $('.ngt-bar em', box).style.width = ((i + 1) / deck.length * 100) + '%';
      fb.innerHTML = verdict('normal', '<b>Yes.</b> ' + c.why) + gearRow(c.wear) + '<button type="button" class="btn pp-nx">' + (i < deck.length - 1 ? 'Next door' : 'See score') + icon('right') + '</button>';
      $('.pp-nx', box).addEventListener('click', function () { i += 1; if (i < deck.length) { q(); $('h3', box).focus({ preventScroll: true }); } else end(); });
      $('.pp-nx', box).focus({ preventScroll: true });
    }
    function end() {
      box.innerHTML = '<h3 tabindex="-1">' + icon('star') + ' ' + right + ' of ' + deck.length + ' right on the first try</h3>' + verdict('normal', bonus ? D.end : D.done) + '<div class="pp-btns">' + (bonus ? '' : '<button type="button" class="btn pp-bn">' + esc(D.bonus.title) + icon('right') + '</button>') + '<button type="button" class="btn btn-ghost pp-ag">' + icon('refresh') + 'Play again</button></div>';
      each(box, '.pp-bn', function () { start(true); $('h3', box).focus({ preventScroll: true }); });
      each(box, '.pp-ag', function () { start(false); $('h3', box).focus({ preventScroll: true }); });
      $('h3', box).focus({ preventScroll: true });
    }
    function start(b) { bonus = b; i = 0; right = 0; deck = b ? D.bonus.items : shuffle(D.items); q(); }
    start(false);
  }

  /* ------------------------------------------------------------ 3) dress the nurse */
  var SKIN = '#e8b98f', LINE = '#0b2545';
  var L = {
    base: '<path d="M116 44C108 92 112 112 122 120H178C188 112 192 92 184 44Z" fill="#4a2f22"/>' +
      '<path d="M84 176L68 250M216 176L232 250" stroke="#b9855c" stroke-width="25" stroke-linecap="round"/><path d="M84 176L68 250M216 176L232 250" stroke="' + SKIN + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M57 252c-4 14-3 28 6 32 10 3 18-8 19-28zM243 252c4 14 3 28-6 32-10 3-18-8-19-28z" fill="' + SKIN + '" stroke="#b9855c" stroke-width="1.6"/>' +
      '<path d="M112 122L88 132C78 138 74 152 70 188L100 196L104 180V350H196V180L200 196L230 188C226 152 222 138 212 132L188 122L150 152Z" fill="#2a9d8f" stroke="#1b6f65" stroke-width="2" stroke-linejoin="round"/><path d="M150 152V200M160 214h24v26h-24z" fill="none" stroke="#1b6f65" stroke-width="2"/>' +
      '<path d="M134 100V122L150 146L166 122V100Z" fill="#dba67b"/><ellipse cx="150" cy="68" rx="32" ry="40" fill="' + SKIN + '" stroke="#b9855c" stroke-width="1.6"/><path d="M118 62C116 20 184 20 182 62C172 48 160 44 140 40C132 48 124 52 118 62Z" fill="#4a2f22"/>' +
      '<path d="M133 56q5-4 10 0M157 56q5-4 10 0" stroke="#4a2f22" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="138" cy="65" r="3.4" fill="' + LINE + '"/><circle cx="162" cy="65" r="3.4" fill="' + LINE + '"/><path d="M150 68l-3 11h6M139 90q11 9 22 0" stroke="#8f5b38" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    gown: '<path d="M88 140L70 240M212 140L230 240" stroke="#c79a13" stroke-width="37" stroke-linecap="round"/><path d="M88 140L70 240M212 140L230 240" stroke="#ffd84d" stroke-width="33" stroke-linecap="round"/><path d="M120 118C134 132 166 132 180 118L212 130L208 350H92L88 130Z" fill="#ffe071" stroke="#c79a13" stroke-width="2" stroke-linejoin="round"/><path d="M92 226H208M150 226l-12 26M150 226l10 24" stroke="#c79a13" stroke-width="3" fill="none" stroke-linecap="round"/>',
    mask: '<path d="M121 78L113 62M121 92L115 84M179 78L187 62M179 92L185 84" stroke="#6b8cae" stroke-width="2.4"/><path d="M120 76C138 68 162 68 180 76L176 98C164 112 136 112 124 98Z" fill="#a9d4f5" stroke="#3f78a8" stroke-width="2"/><path d="M123 85q27-6 54 0M124 94q26-3 52 0" stroke="#3f78a8" stroke-width="1.6" fill="none"/>',
    n95: '<path d="M120 84C118 60 124 34 150 30S182 60 180 84M122 92C112 100 116 112 124 116M178 92C188 100 184 112 176 116" stroke="#e8a100" stroke-width="3.4" fill="none"/><path d="M118 88C122 70 138 64 150 64S178 70 182 88C178 106 164 114 150 114S122 106 118 88Z" fill="#fff" stroke="#5d6b7a" stroke-width="2.4"/><path d="M136 72q14-7 28 0M150 78v30" stroke="#5d6b7a" stroke-width="2.2" fill="none"/><text x="150" y="96" text-anchor="middle" class="pp-n95">N95</text>',
    eye: '<path d="M118 60L112 56M182 60L188 56" stroke="#5f3dc4" stroke-width="5"/><path d="M118 52H182V68C182 78 160 78 154 70H146C140 78 118 78 118 68Z" fill="#d0ebff" fill-opacity=".72" stroke="#5f3dc4" stroke-width="3" stroke-linejoin="round"/><path d="M126 58l8 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    gloves: '<path d="M52 222L88 230L84 258C84 280 72 292 62 288C52 284 50 266 54 250ZM248 222L212 230L216 258C216 280 228 292 238 288C248 284 250 266 246 250Z" fill="#4c6ef5" stroke="#26389c" stroke-width="2.4" stroke-linejoin="round"/>'
  };
  var DIRT = { gown: [[118, 196], [180, 176], [134, 284], [186, 300], [74, 196]], gloves: [[66, 268], [234, 268]], mask: [[164, 92]], n95: [[166, 84]], eye: [[170, 60]] };
  var SPOT = { neck: [[128, 120], [172, 118]], face: [[128, 84], [172, 88], [150, 102]], hair: [[124, 38], [174, 36]], air: [[150, 90], [96, 70], [204, 74], [198, 44]], hall: [[272, 200], [280, 246]] };
  var NAMES = { neck: 'neck', face: 'face', hair: 'hair and eyes', air: 'lungs', hall: 'hallway door' };
  // taps on the way out: returns what that tap touches (or null), changes st
  function offTap(st, g) {
    var has = function (x) { return !!st.on[x]; }, hit = null, k = g;
    if (g === 'both') { st.on.gown = st.on.gloves = false; }
    else if (g === 'gloves') st.on.gloves = false;
    else if (g === 'gown') { if (has('gloves')) { hit = 'neck'; k = 'gown'; } st.on.gown = false; }
    else if (g === 'eye') { if (has('gloves')) hit = 'hair'; st.on.eye = false; }
    else if (g === 'mask' || g === 'n95') {
      if (g === 'n95' && !st.left) hit = 'air'; else if (has('gloves')) { hit = 'face'; k = 'maskglove'; } else if (has('gown') || has('eye')) { hit = 'face'; k = 'maskearly'; }
      st.on[g] = false;
    } else if (g === 'exit') { if (has('gown') || has('gloves') || has('eye')) { hit = 'hall'; } else st.left = true; }
    if (hit && st.hits.indexOf(hit) < 0) st.hits.push(hit);
    return { hit: hit, key: k };
  }
  function startOff(gear) { var st = { on: {}, left: gear.indexOf('n95') < 0, hits: [] }; gear.forEach(function (g) { st.on[g] = true; }); return st; }

  function Dress(host, data) {
    var D = data.ppdress, set, mode = 'on', st, need, miss, fin, TRAY = ['gel', 'gown', 'mask', 'n95', 'eye', 'gloves'], NM = { gel: 'Clean hands', gown: 'Gown', mask: 'Surgical mask', n95: 'N95', eye: 'Eye protection', gloves: 'Gloves', both: 'Gown + gloves in one', exit: 'Step out, door shut', wash: 'Clean hands' };
    host.classList.add('ngt', 'pp');
    host.innerHTML = '<div class="card"><p class="ngt-q">Which door?</p><div class="pp-ds" role="group" aria-label="Door">' + D.sets.map(function (x, i) { return '<button type="button" class="chip-b" data-i="' + i + '"><span><b>' + esc(x.label) + '</b><small>' + esc(x.sub) + '</small></span></button>'; }).join('') + '</div><div class="ngt-22 pp-md" role="group" aria-label="On or off"><button type="button" class="chip-b" data-m="on">Put it on</button><button type="button" class="chip-b" data-m="off">Take it off</button></div><div class="pp-nz"><div class="pp-nu"></div><div class="pp-tr"></div></div><div class="pp-fb" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function ico(g) { return g === 'both' ? icon('ppgown') + icon('ppglove') : g === 'exit' ? icon('ppdoor') : icon(g === 'wash' ? 'ppgel' : GEAR[g][0]); }
    function draw() {
      var on = mode === 'on' ? st.on : st.on, s = '<rect class="pp-bg" x="34" y="12" width="262" height="338" rx="14"/>', d = '';
      s += L.base; ['gown', 'mask', 'n95', 'eye', 'gloves'].forEach(function (g) { if (on[g]) { s += '<g class="pp-l">' + L[g] + '</g>'; if (mode === 'off') DIRT[g].forEach(function (q) { d += germ(q[0], q[1], 7); }); } });
      if (mode === 'off') { st.hits.forEach(function (h) { SPOT[h].forEach(function (q) { d += germ(q[0], q[1], 8, 'bad'); }); }); if (st.hits.indexOf('hall') >= 0) s += '<rect x="262" y="150" width="30" height="130" rx="4" class="pp-door"/><circle cx="270" cy="222" r="4" class="pp-knob"/>'; }
      if (st.gel) d += '<path class="pp-shine" d="M42 236l-8-6M40 254H30M44 272l-8 6M258 236l8-6M260 254h10M256 272l8 6"/>';
      $('.pp-nu', host).innerHTML = svg('nurse', 350, 'Nurse wearing: ' + (['gown', 'mask', 'n95', 'eye', 'gloves'].filter(function (g) { return on[g]; }).map(function (g) { return NM[g]; }).join(', ') || 'scrubs only') + (mode === 'off' ? '. Germs on the nurse: ' + (st.hits.map(function (h) { return NAMES[h]; }).join(', ') || 'none') : ''), s + d) +
        (mode === 'off' ? '<p class="pp-ct ' + (st.hits.length ? 'bad' : '') + '">' + (st.hits.length ? 'Germs on: <b>' + st.hits.map(function (h) { return NAMES[h]; }).join(', ') + '</b>' : 'Germs on you: <b>none</b>') + '</p>' : '<p class="pp-ct">' + need.filter(function (g) { return g === 'gel' ? st.gel : on[g]; }).length + ' of ' + need.length + ' steps</p>');
      var list = mode === 'on' ? TRAY : ['gloves', 'gown', 'both', 'eye', 'mask', 'n95', 'exit', 'wash'].filter(function (g) { return g === 'both' ? set.gear.indexOf('gown') >= 0 && set.gear.indexOf('gloves') >= 0 : g === 'exit' ? set.gear.indexOf('n95') >= 0 : g === 'wash' || set.gear.indexOf(g) >= 0; });
      $('.pp-tr', host).innerHTML = list.map(function (g) {
        var off = fin || (mode === 'on' ? (g === 'gel' ? st.gel : on[g]) : g === 'both' ? !(on.gown && on.gloves) : g === 'exit' ? st.left : g === 'wash' ? false : !on[g]);
        return '<button type="button" class="pp-t' + (off && !fin ? ' dn' : '') + '" data-g="' + g + '"' + (off ? ' disabled' : '') + '><i>' + ico(g) + '</i><span>' + NM[g] + '</span></button>';
      }).join('');
      each(host, '.pp-t', function (b) { tap(b.dataset.g); });
    }
    function say(sev, t) { $('.pp-fb', host).innerHTML = verdict(sev, t) + (fin ? '<div class="pp-btns">' + (mode === 'on' ? '<button type="button" class="btn pp-go">Now take it off' + icon('right') + '</button>' : '') + '<button type="button" class="btn btn-ghost pp-re">' + icon('refresh') + 'Again</button></div>' : ''); each(host, '.pp-re', function () { start(); }); each(host, '.pp-go', function () { mode = 'off'; start(); }); }
    function tap(g) {
      if (mode === 'on') {
        var next = need.filter(function (x) { return x === 'gel' ? !st.gel : !st.on[x]; })[0];
        if (need.indexOf(g) < 0) { miss += 1; draw(); say('severe', '<b>Not for this door.</b> ' + (g === 'mask' && need.indexOf('n95') >= 0 ? D.on.extra.maskair : D.on.extra[g])); }
        else if (g !== next) { miss += 1; draw(); say('severe', '<b>Not yet.</b> ' + (next === 'gel' ? D.on.early.gel : D.on.early[g])); }
        else { if (g === 'gel') st.gel = true; else st.on[g] = true; fin = need.every(function (x) { return x === 'gel' ? st.gel : st.on[x]; }); draw(); say('normal', D.on.ok[g] + (fin ? '<br>' + D.on.done + (miss ? ' Wrong taps: ' + miss + '.' : '') : '')); }
      } else if (g === 'wash') {
        var left = Object.keys(st.on).filter(function (x) { return st.on[x]; });
        if (!left.length) { fin = true; st.gel = true; draw(); if (st.hits.length) say('critical', D.off.dirty.replace('{where}', st.hits.map(function (h) { return NAMES[h]; }).join(', '))); else say('normal', D.off.done); }
        else say(st.on.gloves ? 'severe' : 'normal', st.on.gloves ? D.off.bad.washglove : D.off.ok.wash);
      } else {
        var r = offTap(st, g); draw();
        if (r.hit) say('critical', D.off.bad[r.key]); else say('normal', D.off.ok[g]);
      }
      var f = $('.pp-t[data-g="' + g + '"]:not(:disabled)', host) || $('.pp-go', host) || $('.pp-re', host) || $('.pp-t:not(:disabled)', host); if (f) f.focus({ preventScroll: true });
    }
    function start() {
      need = ['gel', 'gown', 'mask', 'n95', 'eye', 'gloves'].filter(function (g) { return g === 'gel' || set.gear.indexOf(g) >= 0; }); miss = 0; fin = false;
      st = mode === 'on' ? { on: {}, gel: false, hits: [] } : startOff(set.gear);
      pressed($$('[data-i]', host), function (b) { return D.sets[+b.dataset.i] === set; }); pressed($$('[data-m]', host), function (b) { return b.dataset.m === mode; });
      draw(); say('info', mode === 'on' ? D.on.start : D.off.start);
    }
    each(host, '[data-i]', function (b) { set = D.sets[+b.dataset.i]; start(); });
    each(host, '[data-m]', function (b) { mode = b.dataset.m; start(); });
    set = D.sets[D.start || 0]; start();
  }

  /* ------------------------------------------------------------ 4) fit test, seal check, PAPR */
  function head(kind, beard) {
    var s = '<rect class="pp-bg" width="220" height="190" rx="14"/>';
    var g = '<g transform="translate(-40 20)">' + (kind === 'papr' ? '' : '<path d="M104 180C104 150 120 142 134 138V110H166V138C180 142 196 150 196 180Z" fill="#2a9d8f"/><path d="M134 104V140L150 152L166 140V104Z" fill="#dba67b"/>') +
      '<ellipse cx="150" cy="68" rx="32" ry="40" fill="' + SKIN + '" stroke="#b9855c" stroke-width="1.6"/><path d="M118 62C116 20 184 20 182 62C172 46 128 46 118 62Z" fill="#3b2a20"/><path d="M133 56q5-4 10 0M157 56q5-4 10 0" stroke="#3b2a20" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="138" cy="65" r="3.4" fill="' + LINE + '"/><circle cx="162" cy="65" r="3.4" fill="' + LINE + '"/>';
    if (beard || kind === 'papr') g += '<path d="M118 72C120 112 136 122 150 122S180 112 182 72C174 86 164 82 150 82S126 86 118 72Z" fill="#3b2a20"/><path d="M140 92q10 6 20 0" stroke="#d98c7a" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (kind === 'fit') s += g + L.n95 + '</g><path d="M50 178V74C50 34 78 12 110 12S170 34 170 74V178Z" fill="#dff1ff" fill-opacity=".5" stroke="#4c86b8" stroke-width="3"/><g class="pp-mist">' + [[70, 60], [152, 70], [66, 116], [156, 122], [110, 30], [84, 150], [140, 152]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4"/>'; }).join('') + '</g><text x="192" y="28" text-anchor="middle">hood</text>';
    if (kind === 'seal') {
      s += g + L.n95 + '</g>';
      s += beard ? '<g class="pp-leak"><path d="M76 122q-18 8-34 2M144 122q18 8 34 2M88 134q-8 14-24 18M132 134q8 14 24 18"/></g><text class="pp-bad" x="110" y="17" text-anchor="middle">air leaks along the hair</text>' :
        '<path d="M22 178C34 138 52 122 80 116C90 116 90 128 82 132L70 140C68 154 60 168 54 182ZM198 178C186 138 168 122 140 116C130 116 130 128 138 132L150 140C152 154 160 168 166 182Z" fill="' + SKIN + '" stroke="#b9855c" stroke-width="2"/><g class="pp-breath"><path d="M100 124v14M110 126v16M120 124v14"/></g>';
    }
    if (kind === 'papr') s += '<path d="M40 190C44 170 60 160 84 156H136C160 160 176 170 180 190Z" fill="#2a9d8f"/>' + g + '</g><path d="M62 150C52 60 74 22 110 22S168 60 158 150C130 164 90 164 62 150Z" fill="#e7f5ff" fill-opacity=".45" stroke="#4c86b8" stroke-width="3"/><path d="M66 66C70 36 88 22 110 22S150 36 154 66Z" fill="#f1f3f5" stroke="#4c86b8" stroke-width="2.5"/><path d="M150 40C186 44 196 100 184 146" fill="none" stroke="#6c7a89" stroke-width="12" stroke-dasharray="5 3"/><rect x="164" y="144" width="42" height="32" rx="6" fill="#495a6b"/><circle cx="185" cy="160" r="9" fill="#8ce99a"/><g class="pp-breath"><path d="M128 50v16M110 46v14M92 50v16"/></g><text x="34" y="52" text-anchor="middle">clean</text><text x="34" y="67" text-anchor="middle">air</text>';
    return svg(220, 190, { fit: 'Fit test: N95 under a test hood with a taste mist', seal: beard ? 'Seal check with a beard: air leaks' : 'Seal check: both hands over the N95', papr: 'PAPR: hood with a hose and a battery fan, over a beard' }[kind], s, 'pp-hd');
  }
  function Fit(host, data) {
    var D = data.ppfit, cur = 1, beard = false;
    host.classList.add('ngt', 'pp');
    host.innerHTML = '<div class="card"><div class="ngt-3" role="group" aria-label="Choose">' + D.tabs.map(function (t, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(t.label) + '</button>'; }).join('') + '</div><div class="pp-ft"></div></div>';
    function show() {
      var t = D.tabs[cur]; pressed($$('[data-i]', host), function (b) { return +b.dataset.i === cur; });
      $('.pp-ft', host).innerHTML = '<div class="pp-hz">' + head(t.id, beard) + '<div aria-live="polite"><p class="pp-wh">' + icon('clock') + esc(t.when) + '</p><p>' + t.text + '</p></div></div>' + (t.id === 'seal' ? '<button type="button" class="chip-b pp-bd" aria-pressed="' + beard + '">' + icon('user') + esc(D.beard.label) + '</button>' + (beard ? verdict('critical', D.beard.text) : '') : '');
      each(host, '.pp-bd', function () { beard = !beard; show(); $('.pp-bd', host).focus({ preventScroll: true }); });
    }
    each(host, '[data-i]', function (b) { cur = +b.dataset.i; beard = false; show(); });
    show();
  }

  /* ------------------------------------------------------------ 5) five moments at the bed */
  function Hands(host, data) {
    var D = data.pphands, P = [[196, 88], [88, 62], [262, 168], [164, 118], [52, 140]];
    host.classList.add('ngt', 'pp');
    var s = '<rect class="pp-bg" width="340" height="210" rx="14"/><rect y="186" width="340" height="24" fill="#d5dee8"/>' +
      '<path d="M52 186V22M52 28H30M52 28H76" stroke="#6c7a89" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M66 32h20v26c0 6-20 6-20 0z" fill="#dff1ff" stroke="#4c86b8" stroke-width="2"/><rect x="34" y="88" width="38" height="44" rx="5" fill="#495a6b"/><rect x="39" y="94" width="28" height="15" rx="2" fill="#8ce99a"/><path d="M76 62C76 84 100 78 118 84S150 92 160 96" stroke="#4c86b8" stroke-width="3" fill="none"/>' +
      '<rect x="104" y="140" width="212" height="16" rx="6" fill="#8596a8"/><path d="M118 156V186M302 156V186" stroke="#6c7a89" stroke-width="7"/><path d="M108 140L100 92" stroke="#6c7a89" stroke-width="8" stroke-linecap="round"/><path d="M112 140L108 100C126 92 148 92 156 104L176 118H312V140Z" fill="#fff" stroke="#b7c4d3" stroke-width="2"/>' +
      '<circle cx="138" cy="84" r="17" fill="#c98a5e" stroke="#8a5a38" stroke-width="1.6"/><path d="M122 80C124 62 152 60 155 80C146 72 132 72 122 80Z" fill="#d9dde2"/><path d="M154 100C176 92 206 98 224 108L312 116V138H168C158 128 150 112 154 100Z" fill="#9cc3e6" stroke="#5c86ad" stroke-width="2"/><path d="M172 106C182 114 176 124 164 130" stroke="#c98a5e" stroke-width="10" fill="none" stroke-linecap="round"/>' +
      '<path d="M240 140V160" stroke="#d9a400" stroke-width="3"/><path d="M228 158h26v20c0 5-26 5-26 0z" fill="#fff" stroke="#8596a8" stroke-width="2"/><path d="M229 168h24v10c0 4-24 4-24 0z" fill="#ffd43b"/>' + '<path d="M196 134V122H300V134" fill="none" stroke="#6c7a89" stroke-width="4"/>';
    s += P.map(function (q, i) { return '<g class="pp-pin" data-n="' + i + '" role="button" tabindex="0" aria-label="Moment ' + (i + 1) + '"><circle class="pp-hit" cx="' + q[0] + '" cy="' + q[1] + '" r="24"/><circle class="pp-pc" cx="' + q[0] + '" cy="' + q[1] + '" r="14"/><text x="' + q[0] + '" y="' + (q[1] + 6) + '" text-anchor="middle">' + (i + 1) + '</text></g>'; }).join('');
    host.innerHTML = '<div class="card"><div class="ngt-two pp-h2"><div>' + '<svg class="ngt-svg" viewBox="0 0 340 210" role="group" aria-label="Bedside with five places to clean your hands">' + s + '</svg></div><div><div class="pp-ms" role="group" aria-label="Moments">' + D.moments.map(function (m, i) { return '<button type="button" data-n="' + i + '"><b>' + (i + 1) + '</b><span>' + esc(m.label) + '</span></button>'; }).join('') + '</div><div class="pp-mt" aria-live="polite"></div></div></div><div class="pp-tm">' + D.times.map(function (t) { return '<div>' + icon(t.icon) + '<p><b>' + esc(t.label) + '</b> ' + t.text + '</p></div>'; }).join('') + '</div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</div>';
    function show(i) {
      pressed($$('.pp-ms button', host), function (b) { return +b.dataset.n === i; }); $$('.pp-pin', host).forEach(function (g) { g.classList.toggle('on', +g.dataset.n === i); });
      $('.pp-mt', host).innerHTML = verdict('info', D.moments[i].text);
    }
    $$('[data-n]', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.n); }); if (b.tagName.toLowerCase() === 'g') b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(+b.dataset.n); } }); });
    show(0);
  }

  /* ------------------------------------------------------------ 6) negative-pressure room */
  function left(ach, min) { return Math.exp(-ach * min / 60); }
  function Air(host, data) {
    var D = data.ppair, cur = 0, ach = D.ach[0].v, min = 0;
    host.classList.add('ngt', 'pp');
    host.innerHTML = '<div class="card"><div class="pp-v4" role="group" aria-label="What is happening">' + D.views.map(function (v, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(v.label) + '</button>'; }).join('') + '</div><div class="pp-ar"></div><div class="pp-ac"></div><div class="pp-at" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    var G = [[176, 60], [204, 88], [232, 52], [150, 92], [262, 82], [186, 116], [300, 94], [146, 56], [222, 118], [252, 112], [168, 34], [208, 34], [280, 110], [132, 74], [298, 76], [240, 30]];
    function arrow(x1, y, x2, bad) { var d = x2 > x1 ? -7 : 7; return '<path class="pp-aw' + (bad ? ' bad' : '') + '" d="M' + x1 + ' ' + y + 'H' + x2 + 'm' + d + ' -6l' + (-d) + ' 6l' + d + ' 6"/>'; }
    function draw() {
      var v = D.views[cur].id, open = v === 'open', bad = v === 'fail' || open, s = '<rect width="340" height="180" rx="14" fill="#e9edf2"/><rect x="108" y="14" width="222" height="152" fill="#f8fbff" stroke="#495a6b" stroke-width="5"/>', n = 9;
      if (v === 'left') n = Math.round(16 * left(ach, min));
      s += open ? '<rect x="103" y="64" width="10" height="100" fill="#e9edf2"/><path d="M108 64L80 74V172L108 164Z" fill="#c08a5a" stroke="#6f4a29" stroke-width="2"/>' : '<rect x="103" y="64" width="10" height="100" fill="#f8fbff"/><rect x="102" y="64" width="12" height="84" fill="#c08a5a" stroke="#6f4a29" stroke-width="2"/>';
      if (v !== 'left') s += '<rect x="196" y="136" width="116" height="10" rx="4" fill="#8596a8"/><path d="M206 146v18M302 146v18" stroke="#6c7a89" stroke-width="5"/><circle cx="216" cy="118" r="11" fill="#c98a5e"/><path d="M228 124h80v12h-86z" fill="#9cc3e6" stroke="#5c86ad" stroke-width="1.6"/>';
      s += '<g transform="translate(318 34)"><rect x="-13" y="-13" width="26" height="26" rx="4" fill="#fff" stroke="#495a6b" stroke-width="2.4"/><g class="' + (v === 'fail' ? '' : 'pp-spin') + '"><path d="M0 0C-6 -9 5 -11 0 0C9 -6 11 5 0 0C6 9 -5 11 0 0C-9 6 -11 -5 0 0" fill="' + (v === 'fail' ? '#c92a2a' : '#1971c2') + '"/></g></g>';
      if (v === 'fail') s += '<path d="M306 22L330 46M330 22L306 46" stroke="#c92a2a" stroke-width="4"/>';
      s += v === 'fail' ? arrow(182, 156, 134, 1) + arrow(50, 156, 14, 1) : open ? arrow(150, 88, 60, 1) : arrow(14, 156, 78) + arrow(146, 156, 186);
      if (v !== 'fail') s += '<path class="pp-aw" d="M262 60L296 42m-10 0l10 0l-4 9"/>';
      s += '<text x="8" y="22">Hall</text>';
      // tissue strip at the door gap: sucked in or blown out
      if (!open) s += '<path class="pp-strip' + (v === 'fail' ? ' bad' : '') + '" d="' + (v === 'fail' ? 'M96 150C92 160 82 152 74 158S64 156 58 160' : 'M90 150C94 160 106 152 114 158S126 156 134 160') + '"/><circle cx="' + (v === 'fail' ? 96 : 90) + '" cy="148" r="5" fill="#c98a5e"/><text x="50" y="136" text-anchor="middle" class="pp-sm">tissue strip</text>';
      G.slice(0, n).forEach(function (q) { s += germ(q[0], q[1], 4.2); }); if (bad) s += germ(40, 84, 4.6, 'bad') + germ(62, 112, 4.6, 'bad') + germ(26, 108, 4.6, 'bad');
      $('.pp-ar', host).innerHTML = svg(340, 180, D.views[cur].label, s, 'ngt-svg pp-rm');
    }
    function txt() {
      var v = D.views[cur], p1 = left(ach, min) * 100, m = Math.ceil(Math.log(1000) / ach * 60 - .1);
      $('.pp-at', host).innerHTML = v.id === 'left' ? verdict(min >= m ? 'normal' : 'severe', '<b>' + (min >= m ? 'More than 99.9% is gone.' : p1 >= 99.5 ? 'He just left. The air has not.' : (p1 < 1 ? p1.toFixed(1) : Math.round(p1)) + '% of the germs still float.') + '</b> ' + (min >= m ? 'Now you can go in without an N95.' : 'Door closed. <b>N95 for anyone who goes in</b>, until ' + m + ' minutes have passed.')) : verdict(v.sev, v.text);
    }
    function show(i) {
      cur = i; pressed($$('[data-i]', host), function (b) { return +b.dataset.i === cur; }); var v = D.views[cur];
      $('.pp-ac', host).innerHTML = v.id === 'left' ? '<div class="ngt-22">' + D.ach.map(function (a) { return '<button type="button" class="chip-b" data-a="' + a.v + '">' + esc(a.label) + '</button>'; }).join('') + '</div><label class="ngt-sl"><span>Minutes since he left <b></b></span><input type="range" class="rng-neu" min="0" max="90" step="1" value="' + min + '"></label>' : '';
      if (v.id === 'left') {
        var up = function () { pressed($$('[data-a]', host), function (b) { return +b.dataset.a === ach; }); $('.ngt-sl b', host).textContent = min + ' min'; draw(); txt(); };
        each(host, '[data-a]', function (b) { ach = +b.dataset.a; up(); }); $('input', host).addEventListener('input', function (e) { min = +e.target.value; up(); }); up();
      } else { draw(); txt(); }
    }
    each(host, '[data-i]', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 7) when can the sign come down */
  function Stop(host, data) {
    var D = data.ppstop;
    host.classList.add('ngt', 'pp');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="pp-ax" aria-hidden="true"><span>day 0</span><span>7</span></div><ul class="pp-bars">' + D.bars.map(function (b) { return '<li><b>' + esc(b.label) + '</b><i aria-hidden="true"><em style="width:' + (b.days / 7 * 100) + '%"></em></i><p>' + b.text + '</p></li>'; }).join('') + '</ul><ul class="pp-open">' + D.open.map(function (o) { return '<li><b>' + esc(o.label) + '</b><span>' + o.text + '</span></li>'; }).join('') + '</ul><p class="fine">' + D.note + '</p></div>';
  }

  /* ------------------------------------------------------------ 8) hours since the needle stick */
  function Time(host, data) {
    var D = data.pptime;
    host.classList.add('ngt', 'pp');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><label class="ngt-sl"><span>Hours since the stick <b></b></span><input type="range" class="rng-neu" min="0" max="' + D.max + '" step="1" value="' + D.start + '"></label><div class="pp-ln"></div><p class="fine">' + D.note + '</p></div>';
    function show(h) {
      $('.ngt-sl b', host).textContent = h + ' h';
      $('.pp-ln', host).innerHTML = D.lanes.map(function (l) {
        var z = l.zones.filter(function (q) { return h <= q.to; })[0], a = 0;
        return '<div style="' + sevVars(z.sev) + '"><b>' + esc(l.label) + '</b><i aria-hidden="true">' + l.zones.map(function (q) { var w = Math.min(q.to, D.max) - a, o = '<em style="' + sevVars(q.sev) + ';left:' + (a / D.max * 100) + '%;width:' + (w / D.max * 100) + '%"></em>'; a = q.to; return o; }).join('') + '<u style="left:' + (h / D.max * 100) + '%"></u></i><p>' + z.text + '</p></div>';
      }).join('');
    }
    $('input', host).addEventListener('input', function (e) { show(+e.target.value); });
    show(D.start);
  }

  S.register('ppsigns', Signs, 'ppsigns'); S.register('ppgame', Game, 'ppgame'); S.register('ppdress', Dress, 'ppdress'); S.register('ppfit', Fit, 'ppfit');
  S.register('pphands', Hands, 'pphands'); S.register('ppair', Air, 'ppair'); S.register('ppstop', Stop, 'ppstop'); S.register('pptime', Time, 'pptime');
  window.PpeUI = { left: left, off: function (gear, taps) { var st = startOff(gear); taps.forEach(function (t) { offTap(st, t); }); return st.hits; } };
})();
