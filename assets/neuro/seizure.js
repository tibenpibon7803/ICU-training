/*!
 * SeizureUI — drawings and controls for modules/neurological/seizure-disorders.html (szbrain, szclock, szsort, szbody),
 * neurological-storming.html (ststorm) and neurologic-infectious-disease.html (nibrain, nicsf). Vanilla JS, offline, no sound.
 * NOTHING here flashes, blinks or moves by itself (photosensitive viewers): every picture is still and changes only on a tap.
 * Load after shock.js and assets/skills/icp.js; chips, rows and message boxes use assets/skills/icp.css. Styles in seizure.css.
 * All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   szbrain  { items:[{id:'aware'|'impaired'|'gtc'|'abs', label, sev, facts:[[question, answer, 'y'|'n'|'m']], text (html), spread? (html)}], spread (button label) }
 *   szclock  { kgs:[kg], kg (index), start (min), phases:[{from (min), tag, title, sev, rows:[row], show:''|'benzo'|'second'}], order:{ask, opts:[mg], full, texts:{low, full}}, note (html) }
 *   szsort   { yes, no (button labels), items:[{icon, text, ok:0|1, why (html)}], done (html) }
 *   szbody   { items:[{id:'brain'|'mouth'|'lungs'|'arm'|'back'|'urine'|'blood', label, sev, rows:[row]}] }        numbered spots can be tapped too
 *   ststorm  { base, storm:{hr, rr, sbp, temp}, triggers:[{label, icon, k (0-1 strength), on (html), off (html)}], calm (html), stop (button label), score:{title, bands:[[range, text, sev]], text (html)} }
 *   nibrain  { items:[{id:'men'|'enc'|'abs'|'ven', label, sev, rows:[row]}] }
 *   nicsf    { tabs:[learn, game], items:[{id, label, sev, look, op, wbc, glu, pro, v:{n, kind:'n'|'l', glu, pro, op, cloud, col}, text (html)}], cases:[{who, a (id), op, wbc, glu, pro, v, why (html)}], done (html), note (html) }
 * PUBLIC: window.SeizureUI = { doses(kg) -> {lor, mid, lev, fos, val}, stormAt(D, k) -> {hr, rr, sbp, temp} }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('SeizureUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon, uid = U.uid;
  U.addIcons({
    szban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    szpill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    szside: '<circle cx="5" cy="9" r="2.500"/><path d="M8 11h7l6 6M10 11l-1 6h5M2 20h20"/>',
    szspoon: '<ellipse cx="7" cy="7" rx="3.500" ry="4.500" transform="rotate(-45 7 7)"/><path d="M9.500 9.500L21 21"/>',
    szhold: '<path d="M3 8h5v8H3zM16 8h5v8h-5zM8 12h8M10 9l-2 3 2 3M14 9l2 3-2 3"/>',
    szpillow: '<path d="M4 7c5-2 11-2 16 0-1 3-1 7 0 10-5 2-11 2-16 0 1-3 1-7 0-10z"/>',
    szmask: '<path d="M5 9c4-2 10-2 14 0v5c-3 5-11 5-14 0zM5 10L2 8M19 10l3-2"/>',
    szscan: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5"/>',
    szeeg: '<path d="M2 7h5l1-4 2 8 1-4h11M2 17h9l1-4 2 8 1-4h7"/>',
    sztalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    szmoon: '<path d="M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10z"/>',
    szear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-5 2M10 9a2 2 0 0 1 4 0c0 2-2 2-2 4"/>',
    szbag: '<path d="M7 3h10v13a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4zM7 11h10M12 20v2"/>',
    szgerm: '<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.600 5.600l2.900 2.900M15.500 15.500l2.900 2.900M5.600 18.400l2.900-2.900M15.500 8.500l2.900-2.900"/>',
    szspine: '<path d="M12 2v20M8 5h8M8 10h8M8 15h8M8 20h8"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + (/\?$/.test(r[1]) ? '' : ':') + '</b> ' : '') + r[2] + '</p></div>'; }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function say(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function chips(items, cols, num) { return '<div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + items.map(function (x, i) { return '<button type="button" class="chip-b p-b" style="' + sevVars(x.sev || 'info') + '" data-i="' + i + '">' + (num ? (i + 1) + ' ' : '') + esc(x.label) + '</button>'; }).join('') + '</div>'; }
  function n1(v) { return Math.round(v * 10) / 10; }

  /* ---------- 1) brain from above + four EEG lines: where the storm starts and how far it goes ---------- */
  function eegLine(kind, y, seed) {
    var d = 'M232 ' + y, x, i;
    if (kind === 'calm') for (i = 1; i <= 40; i++) d += 'L' + (232 + i * 3) + ' ' + n1(y + 2.6 * Math.sin(i * .95 + seed) + 1.6 * Math.sin(i * .41 + seed * 2));
    if (kind === 'spike') for (i = 1; i <= 24; i++) d += 'L' + (232 + i * 5) + ' ' + n1(y + (i % 2 ? -1 : 1) * (9 + 5 * Math.abs(Math.sin(i * 1.3 + seed))));
    if (kind === 'wave') for (x = 232; x < 350; x += 24) d += 'l3 -17l3 25l3 -8q7 -15 15 0';
    return '<path class="sz-e' + (kind === 'calm' ? '' : ' hot') + '" d="' + d + '"/>';
  }
  function brainFig(id, spread) {
    var both = id === 'gtc' || spread, abs = id === 'abs', c = uid('szc'), L = 'M95 16C50 14 14 58 14 112C14 164 48 202 95 202Z', s;
    s = '<defs><clipPath id="' + c + '"><path d="' + L + '"/></clipPath></defs>';
    s += '<path class="sz-br' + (both ? ' on' : abs ? ' ab' : '') + '" d="' + L + '"/><path class="sz-br' + (both ? ' on' : abs ? ' ab' : '') + '" transform="translate(196 0) scale(-1 1)" d="' + L + '"/>';
    if (id === 'aware') s += '<g clip-path="url(#' + c + ')"><circle class="sz-z2" cx="52" cy="98" r="28"/><circle class="sz-z1" cx="52" cy="98" r="17"/></g>';
    if (id === 'impaired') s += '<g clip-path="url(#' + c + ')"><ellipse class="sz-z3" cx="42" cy="118" rx="54" ry="72"/><ellipse class="sz-z2" cx="36" cy="122" rx="38" ry="50"/><ellipse class="sz-z1" cx="32" cy="124" rx="22" ry="29"/></g>';
    s += '<path class="sz-gy" d="M80 40q-18 -6 -30 10M84 66q-22 -8 -46 12M84 92q-26 -4 -54 16M84 122q-24 -4 -56 14M84 150q-22 -4 -44 12M86 176q-12 -2 -24 8M116 40q18 -6 30 10M112 66q22 -8 46 12M112 92q26 -4 54 16M112 122q24 -4 56 14M112 150q22 -4 44 12M110 176q12 -2 24 8"/>';
    if (spread) s += '<path class="sz-ar" d="M62 98C80 84 112 84 132 96m-13 -9l14 9l-15 7"/>';
    if (both || id === 'aware' || id === 'impaired') { var p = id === 'impaired' ? [32, 124] : id === 'gtc' ? null : [52, 98]; if (p) s += '<path class="sz-bo" transform="translate(' + (p[0] - 12) + ' ' + (p[1] - 13) + ')" d="M13 0L2 15h8l-1 11L21 10h-8z"/>'; }
    if (id === 'gtc') s += '<path class="sz-bo" transform="translate(40 88)" d="M13 0L2 15h8l-1 11L21 10h-8z"/><path class="sz-bo" transform="translate(132 88)" d="M13 0L2 15h8l-1 11L21 10h-8z"/>';
    s += '<text x="98" y="12" text-anchor="middle" class="s">front</text><text x="26" y="206" text-anchor="middle" class="s">left</text><text x="170" y="206" text-anchor="middle" class="s">right</text>';
    ['L1', 'L2', 'R1', 'R2'].forEach(function (t, i) {
      var y = 38 + i * 46, k = both ? 'spike' : abs ? 'wave' : id === 'aware' ? (i === 0 ? 'spike' : 'calm') : (i < 2 ? 'spike' : 'calm');
      s += '<rect class="sz-eb" x="206" y="' + (y - 20) + '" width="150" height="40" rx="7"/><text x="211" y="' + (y - 7) + '" class="s">' + t[0] + '</text>' + eegLine(k, y, i + 1);
    });
    return '<svg class="ic-svg" viewBox="0 0 360 212" role="img" aria-label="Brain from above. ' + ({ aware: 'A small area on the left is active', impaired: 'A large area on the left is active', gtc: 'Both halves are active', abs: 'Both halves pause together' }[id]) + (spread ? ', now spreading to both halves' : '') + '. Four EEG lines beside it.">' + s + '</svg>';
  }
  function Brain(host, data) {
    var D = data.szbrain, cur = 0, sp = false; host.classList.add('ic', 'sz');
    host.innerHTML = '<div class="card">' + chips(D.items, 2) + '<div class="ic-two sz-two"><div class="b-f"></div><div><ul class="sz-facts"></ul><div class="b-t" aria-live="polite"></div><button type="button" class="btn btn-ghost btn-sm b-s"></button></div></div></div>';
    var bs = $$('.p-b', host), sb = $('.b-s', host);
    function paint() {
      var x = D.items[cur]; press(bs, cur); $('.b-f', host).innerHTML = brainFig(x.id, sp);
      $('.sz-facts', host).innerHTML = (sp ? D.items.filter(function (q) { return q.id === 'gtc'; })[0] : x).facts.map(function (f) { return '<li class="f-' + f[2] + '"><span>' + esc(f[0]) + '</span><b>' + esc(f[1]) + '</b></li>'; }).join('');
      $('.b-t', host).innerHTML = say(sp ? 'critical' : x.sev, sp ? x.spread : x.text, 'bolt'); sb.hidden = !x.spread; sb.innerHTML = icon(sp ? 'refresh' : 'right') + esc(sp ? 'Back' : D.spread);
    }
    each(host, '.p-b', function (b, i) { cur = i; sp = false; paint(); }); sb.addEventListener('click', function () { sp = !sp; paint(); }); paint();
  }

  /* ---------- 2) the clock ---------- */
  function doses(kg) { return { lor: Math.min(4, n1(kg * .1)), mid: kg > 40 ? 10 : 5, lev: Math.min(4500, kg * 60), fos: Math.min(1500, kg * 20), val: Math.min(3000, kg * 40) }; }
  function num(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function Clock(host, data) {
    var D = data.szclock, m = D.start, kg = D.kgs[D.kg], pick = -1; host.classList.add('ic', 'sz');
    host.innerHTML = '<div class="card"><div class="sz-ck"><div class="k-f"></div><div class="k-h" aria-live="polite"></div></div>' +
      '<div class="ic-rng"><button type="button" class="ic-pm" data-d="-1" aria-label="One minute less">−</button><input type="range" class="rng-neu" min="0" max="60" step="1" aria-label="Minutes since the seizure started"><button type="button" class="ic-pm" data-d="1" aria-label="One minute more">+</button></div>' +
      '<div class="sz-ph" role="group" aria-label="Jump to a time">' + D.phases.map(function (p) { return '<button type="button" style="' + sevVars(p.sev) + '" data-m="' + p.from + '">' + esc(p.tag) + '</button>'; }).join('') + '</div><div class="k-r"></div><div class="k-d"></div></div><p class="fine">' + D.note + '</p>';
    var inp = $('input', host);
    function at() { var i = 0; D.phases.forEach(function (p, n) { if (m >= p.from) i = n; }); return i; }
    function pt(min, r) { var a = min / 60 * 2 * Math.PI - Math.PI / 2; return n1(90 + r * Math.cos(a)) + ' ' + n1(90 + r * Math.sin(a)); }
    function fig(i) {
      var s = '<circle class="sz-face" cx="90" cy="90" r="84"/>';
      D.phases.forEach(function (p, n) { var e = n < D.phases.length - 1 ? D.phases[n + 1].from : 59.99; s += '<path style="' + sevVars(p.sev) + '" class="sz-arc' + (n === i ? ' on' : '') + '" d="M' + pt(p.from + .4, 70) + 'A70 70 0 ' + (e - p.from > 30 ? 1 : 0) + ' 1 ' + pt(e - .4, 70) + '"/>'; });
      s += '<path class="sz-hand" d="M90 90L' + pt(m, 74) + '"/>';
      [5, 10, 20, 40, 60].forEach(function (v) { var q = pt(v, 50).split(' '); s += '<text x="' + q[0] + '" y="' + (+q[1] + 4) + '" text-anchor="middle" class="s h">' + v + '</text>'; });
      return '<svg class="ic-svg" viewBox="0 0 180 180" role="img" aria-label="Clock: ' + m + ' minutes"><g>' + s + '<circle class="sz-hub" cx="90" cy="90" r="21"/><text x="90" y="93" text-anchor="middle" class="w">' + m + '</text><text x="90" y="105" text-anchor="middle" class="w m">min</text></g></svg>';
    }
    function dose() {
      var p = D.phases[at()], d = doses(kg), h = '';
      if (!p.show) return '';
      h = '<div class="sz-kg" role="group" aria-label="Patient weight"><span>Weight</span>' + D.kgs.map(function (v) { return '<button type="button" class="chip-b k-w" data-v="' + v + '" aria-pressed="' + (v === kg) + '">' + v + ' kg</button>'; }).join('') + '</div>';
      if (p.show === 'benzo') {
        h += '<div class="sz-dz two"><div><small>Lorazepam IV</small><b>' + d.lor + ' mg</b><em>0.1 mg/kg, max 4 mg</em></div><div><small>No IV? Midazolam IM</small><b>' + d.mid + ' mg</b><em>over 40 kg, one time</em></div></div>' +
          '<p class="ic-q">' + esc(D.order.ask) + '</p><div class="ic-chips" style="--n:' + D.order.opts.length + '" role="group" aria-label="Dose ordered">' + D.order.opts.map(function (v, i) { return '<button type="button" class="chip-b k-o" data-i="' + i + '" aria-pressed="' + (i === pick) + '">' + v + ' mg</button>'; }).join('') + '</div>';
        if (pick >= 0) { var pc = Math.round(D.order.opts[pick] / d.lor * 100); h += '<div class="sz-fill" aria-hidden="true"><i class="' + (pc < 100 ? 'lo' : '') + '" style="width:' + Math.min(100, pc) + '%"></i><span>' + pc + '% of the full dose</span></div>' + say(pc < 100 ? 'critical' : 'normal', pc < 100 ? D.order.texts.low : D.order.texts.full); }
      } else h += '<div class="sz-dz three"><div><small>Levetiracetam</small><b>' + num(d.lev) + ' mg</b><em>60 mg/kg, max 4,500</em></div><div><small>Fosphenytoin</small><b>' + num(d.fos) + ' PE</b><em>20 mg PE/kg, max 1,500</em></div><div><small>Valproate</small><b>' + num(d.val) + ' mg</b><em>40 mg/kg, max 3,000</em></div></div>';
      return h;
    }
    function paintD() { $('.k-d', host).innerHTML = dose(); each(host, '.k-w', function (b) { kg = +b.dataset.v; paintD(); }); each(host, '.k-o', function (b, i) { pick = i; paintD(); }); }
    function paint() {
      var i = at(), p = D.phases[i]; inp.value = m; inp.setAttribute('aria-valuetext', m + ' minutes: ' + p.title);
      $('.k-f', host).innerHTML = fig(i); $('.k-h', host).setAttribute('style', sevVars(p.sev)); $('.k-h', host).innerHTML = '<small>' + esc(p.tag) + ' min</small><b>' + esc(p.title) + '</b>';
      press($$('.sz-ph button', host), i); $('.k-r', host).innerHTML = p.rows.map(row).join(''); paintD();
    }
    function go(v) { m = U.clamp(v, 0, 60); paint(); }
    inp.addEventListener('input', function () { go(+inp.value); }); each(host, '.ic-pm', function (b) { go(m + +b.dataset.d); }); each(host, '.sz-ph button', function (b) { go(+b.dataset.m); }); paint();
  }

  /* ---------- 3) do or don't, one card at a time ---------- */
  function Sort(host, data) {
    var D = data.szsort, q, i, ok; host.classList.add('ic', 'sz');
    function start() { q = shuffle(D.items); i = 0; ok = 0; show(); }
    function show(foc) {
      if (i >= q.length) {
        host.innerHTML = '<div class="card"><h3 tabindex="-1" class="s-h">' + icon('check') + ok + ' of ' + q.length + ' right</h3><div class="sz-2l"><ul class="y">' + D.items.filter(function (x) { return x.ok; }).map(li).join('') + '</ul><ul class="n">' + D.items.filter(function (x) { return !x.ok; }).map(li).join('') + '</ul></div>' + say('normal', D.done) + '<button type="button" class="btn btn-ghost btn-sm s-a">' + icon('refresh') + 'Again</button></div>';
        $('.s-a', host).addEventListener('click', function () { start(); $('.s-h', host).focus({ preventScroll: true }); });
      } else {
        var x = q[i];
        host.innerHTML = '<div class="card"><h3 tabindex="-1" class="s-h">' + (i + 1) + ' of ' + q.length + '</h3><div class="sz-cd">' + icon(x.icon) + '<b>' + esc(x.text) + '</b></div><div class="sz-yn"><button type="button" class="y" data-k="1">' + icon('check') + esc(D.yes) + '</button><button type="button" class="n" data-k="0">' + icon('x') + esc(D.no) + '</button></div><div class="s-f" aria-live="polite"></div></div>';
        each(host, '.sz-yn button', function (b) {
          var good = +b.dataset.k === x.ok; if (good) ok++;
          $$('.sz-yn button', host).forEach(function (z) { z.disabled = true; if (+z.dataset.k === x.ok) z.classList.add('hit'); });
          $('.s-f', host).innerHTML = say(good ? 'normal' : 'severe', '<b>' + (good ? 'Right.' : (x.ok ? 'This is a do.' : 'This is a don’t.')) + '</b> ' + x.why) + '<button type="button" class="btn btn-sm s-n">' + (i === q.length - 1 ? 'See the list' : 'Next') + icon('right') + '</button>';
          var nb = $('.s-n', host); nb.addEventListener('click', function () { i++; show(1); }); nb.focus({ preventScroll: true });
        });
      }
      if (foc) $('.s-h', host).focus({ preventScroll: true });
    }
    function li(x) { return '<li>' + icon(x.ok ? 'check' : 'x') + esc(x.text) + '</li>'; }
    start();
  }

  /* ---------- a patient in bed, seen from above ---------- */
  function bedFig(o) { // o: flush, sweat (0-1), post (0-1 posturing), limp (one weak arm), shut (eyes), over (svg), label
    var p = o.post || 0, sk = o.flush > .5 ? '#ea9a7c' : '#e3b48f', s = '';
    s += '<rect class="sz-bed" x="4" y="6" width="352" height="158" rx="14"/><rect class="sz-pil" x="10" y="38" width="80" height="94" rx="16"/>';
    s += '<path class="sz-lg" style="stroke:' + sk + '" d="M206 ' + (70 + 2 * p) + 'L324 ' + (62 + 8 * p) + 'M206 ' + (100 - 2 * p) + 'L324 ' + (108 - 8 * p) + '"/><path class="sz-ft" style="stroke:' + sk + '" d="M324 ' + (62 + 8 * p) + 'l' + (4 + 14 * p) + ' ' + (-10 + 12 * p) + 'M324 ' + (108 - 8 * p) + 'l' + (4 + 14 * p) + ' ' + (10 - 12 * p) + '"/>';
    /* posturing: arms straight at the sides, hands turned out */
    s += p ? '<path class="sz-am" style="stroke:' + sk + '" d="M116 46L206 36M116 124L206 134"/><path class="sz-hd" style="stroke:' + sk + '" d="M206 36l9 -11M206 134l9 11"/>'
      : '<path class="sz-am" style="stroke:' + sk + '" d="M116 48L152 28L196 34"/><path class="sz-am' + (o.limp ? ' limp' : '') + '"' + (o.limp ? '' : ' style="stroke:' + sk + '"') + ' d="M116 122L150 144L200 148"/>';
    s += '<path class="sz-gn" d="M96 52Q104 42 120 42H196Q214 44 216 60V110Q214 126 196 128H120Q104 128 96 118Z"/><path class="sz-gl" d="M150 42V128"/>';
    s += '<rect style="fill:' + sk + '" x="78" y="74" width="22" height="22"/><ellipse class="sz-hr" cx="50" cy="85" rx="33" ry="31"/><ellipse style="fill:' + sk + '" cx="58" cy="85" rx="28" ry="26"/>';
    s += o.shut ? '<path class="sz-ln" d="M54 70q6 5 0 10M54 90q6 5 0 10"/>' : '<circle class="sz-ey" cx="55" cy="75" r="3.500"/><circle class="sz-ey" cx="55" cy="95" r="3.500"/>';
    s += '<path class="sz-ln" d="M64 85h6M75 78q3 7 0 14"/>';
    if (o.sweat) [[32, 58], [40, 108], [70, 60], [74, 110], [126, 56], [138, 112], [176, 58], [190, 112], [248, 58], [262, 112]].slice(0, Math.round(o.sweat * 10)).forEach(function (q) { s += '<path class="sz-sw" d="M' + q[0] + ' ' + (q[1] - 7) + 'c-5 7 -5 11 0 11s5 -4 0 -11z"/>'; });
    return '<svg class="ic-svg sz-bd" viewBox="0 0 360 170" role="img" aria-label="' + esc(o.label) + '">' + s + (o.over || '') + '</svg>';
  }

  /* ---------- 4) after the seizure: numbered spots ---------- */
  var SPOT = { brain: [32, 84], mouth: [78, 102], lungs: [128, 72], back: [178, 96], urine: [226, 85], arm: [172, 147], blood: [168, 30] };
  function Body(host, data) {
    var D = data.szbody; host.classList.add('ic', 'sz');
    host.innerHTML = '<div class="card">' + chips(D.items, 4, 1) + '<div class="ic-two sz-two"><div class="y-f"></div><div class="y-r" aria-live="polite"></div></div></div>';
    var bs = $$('.p-b', host);
    function show(i) {
      press(bs, i);
      var over = D.items.map(function (y, n) { var p = SPOT[y.id]; return '<g class="sz-sp' + (n === i ? ' on' : '') + '" data-n="' + n + '"><circle class="hit" cx="' + p[0] + '" cy="' + p[1] + '" r="22"/><circle class="d" cx="' + p[0] + '" cy="' + p[1] + '" r="12"/><text x="' + p[0] + '" y="' + (p[1] + 4.5) + '" text-anchor="middle">' + (n + 1) + '</text></g>'; }).join('');
      $('.y-f', host).innerHTML = bedFig({ limp: 1, shut: 1, over: over, label: 'Patient after a seizure, asleep, one arm weak. Seven numbered places to check' }); $('.y-r', host).innerHTML = D.items[i].rows.map(row).join('');
      each(host, '.sz-sp', function (g) { show(+g.getAttribute('data-n')); });
    }
    each(host, '.p-b', function (b, i) { show(i); }); show(0);
  }

  /* ---------- 5) the storm switch ---------- */
  function stormAt(D, k) { var o = {}; ['hr', 'rr', 'sbp', 'temp'].forEach(function (q) { var v = D.base[q] + (D.storm[q] - D.base[q]) * k; o[q] = q === 'temp' ? n1(v) : Math.round(v); }); return o; }
  function Storm(host, data) {
    var D = data.ststorm, cur = -1, seen = false; host.classList.add('ic', 'sz');
    host.innerHTML = '<div class="card"><div class="ic-chips" style="--n:3" role="group" aria-label="Pick a trigger">' + D.triggers.map(function (t, i) { return '<button type="button" class="chip-b t-b" data-i="' + i + '">' + icon(t.icon) + '<span>' + esc(t.label) + '</span></button>'; }).join('') + '</div>' +
      '<div class="ic-two sz-two"><div class="t-f"></div><div class="t-m"></div></div><div class="t-t" aria-live="polite"></div><button type="button" class="btn t-x"></button>' +
      '<div class="sz-sc"><p class="ic-q">' + esc(D.score.title) + '</p><div>' + D.score.bands.map(function (b) { return '<span style="' + sevVars(b[2]) + '"><b>' + esc(b[0]) + '</b>' + esc(b[1]) + '</span>'; }).join('') + '</div><p class="fine">' + D.score.text + '</p></div></div>';
    var xb = $('.t-x', host), last = -1;
    function bar(ic, l, v, k) { return '<div class="' + (k > .02 ? 'hi' : '') + '">' + icon(ic) + '<span>' + l + '</span><i><u style="width:' + Math.round(18 + 82 * k) + '%"></u></i><b>' + v + '</b></div>'; }
    function paint() {
      var t = D.triggers[cur], k = t ? t.k : 0, v = stormAt(D, k); press($$('.t-b', host), cur);
      $('.t-f', host).innerHTML = bedFig({ flush: k, sweat: k, post: k ? 1 : 0, shut: !k, label: k ? 'Patient flushed, sweating, arms and legs stiff and straight' : 'Patient resting quietly in bed' });
      $('.t-m', host).innerHTML = '<div class="sz-br6">' + bar('heart', 'HR', v.hr, k) + bar('lungs', 'Breaths', v.rr, k) + bar('gauge', 'Top BP', v.sbp, k) + bar('thermo', 'Temp °C', v.temp.toFixed(1), k) + bar('droplets', 'Sweat', k > .8 ? 'soaked' : k ? 'wet' : 'dry', k) + bar('hand', 'Posture', k ? 'stiff' : 'relaxed', k) + '</div>';
      $('.t-t', host).innerHTML = t ? say(k > .8 ? 'critical' : 'severe', t.on) : last >= 0 ? say('normal', D.triggers[last].off) : say('info', D.calm);
      xb.hidden = !t; xb.innerHTML = icon('check') + esc(D.stop);
    }
    each(host, '.t-b', function (b, i) { cur = i; last = i; paint(); }); xb.addEventListener('click', function () { cur = -1; paint(); $$('.t-b', host)[last].focus({ preventScroll: true }); }); paint();
  }

  /* ---------- 6) where is the germ? side view of the head ---------- */
  function headFig(id) {
    var B = 'M66 92C60 54 96 26 142 26C190 26 226 56 222 98C220 122 206 128 190 126C178 138 160 132 150 126C130 132 112 138 94 128C76 122 68 110 66 92Z', s;
    s = '<path class="sz-sk" d="M62 208L64 184C42 186 32 178 36 162L28 150L34 138L16 126L34 98C32 40 80 6 142 6C208 6 248 50 244 108C242 146 220 164 202 176V208Z"/><path class="sz-ln" d="M42 114q7 -7 13 0"/>';
    s += '<path class="sz-cv' + (id === 'men' ? ' on' : '') + '" d="' + B + '"/><path class="sz-ce" d="M176 126C190 122 214 122 212 138C206 152 184 150 174 140Z"/><path class="sz-ce" d="M148 124H172L176 208H156Z"/><path class="sz-bb" d="' + B + '"/>';
    s += '<path class="sz-gy" d="M88 74q14 -16 28 -2t28 -4t28 4t26 2M84 52M112 46q14 -10 26 0t34 4M190 100q12 -4 20 4"/>';
    s += '<path class="sz-tl' + (id === 'enc' ? ' on' : '') + '" d="M88 108C100 94 136 92 158 100C170 106 164 122 146 126C124 132 98 136 90 126C84 120 84 112 88 108Z"/>';
    s += '<path class="sz-vn' + (id === 'ven' ? ' on' : '') + '" d="M112 80C128 62 162 62 178 76C186 84 182 92 176 88C160 78 134 78 120 88C112 92 108 86 112 80Z"/>';
    if (id === 'men') s += '<path class="sz-cv on" d="M150 134V206M182 150V206"/>';
    if (id === 'abs') s += '<circle class="sz-ab2" cx="106" cy="66" r="26"/><circle class="sz-ab" cx="106" cy="66" r="15"/><path class="sz-ar2" d="M137 74l15 6m-7 -8l7 8l-10 2M118 94l6 13m-9 -5l9 5l2 -10"/>';
    if (id === 'ven') s += '<path class="sz-tb" d="M134 74L112 0"/>';
    var T = { men: ['covers', 238, 20, 216, 42], enc: ['temporal lobe', 4, 200, 100, 122], abs: ['pocket of pus', 4, 24, 88, 54], ven: ['ventricles', 210, 24, 172, 74] }[id];
    s += '<path class="sz-ld" d="M' + (T[1] + (T[1] > 230 ? 10 : T[1] > 100 ? 26 : 40)) + ' ' + (T[2] + (id === 'enc' ? -14 : 5)) + 'L' + T[3] + ' ' + T[4] + '"/><text class="h" x="' + T[1] + '" y="' + T[2] + '">' + T[0] + '</text>';
    return '<svg class="ic-svg sz-side" viewBox="0 -4 292 212" role="img" aria-label="Side view of the head. Lit: ' + T[0] + '">' + s + '</svg>';
  }
  function Where(host, data) {
    var D = data.nibrain; host.classList.add('ic', 'sz');
    host.innerHTML = '<div class="card">' + chips(D.items, 2) + '<div class="ic-two sz-two"><div class="w-f"></div><div class="w-r" aria-live="polite"></div></div></div>';
    function show(i) { press($$('.p-b', host), i); $('.w-f', host).innerHTML = headFig(D.items[i].id); $('.w-r', host).innerHTML = D.items[i].rows.map(row).join(''); }
    each(host, '.p-b', function (b, i) { show(i); }); show(0);
  }

  /* ---------- 7) CSF decoder ---------- */
  function tubeFig(v) {
    var s = '', c = uid('szt'), i, x, y; // manometer 0-45 cmH2O
    function H(p) { return 176 - p * 3.5; }
    s += '<defs><clipPath id="' + c + '"><path d="M112 34V158A24 24 0 0 0 160 158V34Z"/></clipPath></defs><rect class="sz-nz" x="30" y="' + H(20) + '" width="22" height="' + (H(6) - H(20)) + '"/><path class="sz-mn" d="M30 14V180H52V14"/><rect class="sz-ml" x="32" y="' + H(v.op) + '" width="18" height="' + (179 - H(v.op)) + '"/>';
    [0, 20, 40].forEach(function (p) { s += '<path class="sz-tk" d="M52 ' + H(p) + 'h6"/><text x="62" y="' + (H(p) + 4) + '" class="s">' + p + '</text>'; });
    s += '<g clip-path="url(#' + c + ')"><rect x="110" y="56" width="52" height="130" style="fill:' + v.col + ';fill-opacity:' + v.cloud + '"/>';
    for (i = 0; i < v.n; i++) { x = 120 + (i * 17.3) % 33; y = 66 + (i * 29.7) % 106; s += v.kind === 'n' ? '<g class="sz-nt"><circle cx="' + n1(x - 2) + '" cy="' + n1(y) + '" r="2.600"/><circle cx="' + n1(x + 2) + '" cy="' + n1(y - 1.5) + '" r="2.600"/><circle cx="' + n1(x + 1) + '" cy="' + n1(y + 2.4) + '" r="2.600"/></g>' : '<circle class="sz-ly" cx="' + n1(x) + '" cy="' + n1(y) + '" r="4.200"/>'; }
    s += '</g><path class="sz-gt" d="M112 30V158A24 24 0 0 0 160 158V30M106 30H166"/>';
    [['sugar', v.glu, 206, .5, 1], ['protein', v.pro, 278, .2, 0]].forEach(function (b) { var bad = b[4] ? b[1] < .5 : b[1] > .2; s += '<rect class="sz-bk" x="' + b[2] + '" y="34" width="34" height="144" rx="6"/><rect class="' + (bad ? 'sz-bh' : 'sz-bn') + '" x="' + b[2] + '" y="' + n1(178 - 144 * b[1]) + '" width="34" height="' + n1(144 * b[1]) + '" rx="6"/><path class="sz-nl" d="M' + (b[2] - 6) + ' ' + n1(178 - 144 * b[3]) + 'h46"/>'; });
    s += '<text x="41" y="198" text-anchor="middle" class="s">pressure</text><text x="136" y="198" text-anchor="middle" class="s">cells</text><text x="223" y="198" text-anchor="middle" class="s">sugar</text><text x="295" y="198" text-anchor="middle" class="s">protein</text><text x="223" y="24" text-anchor="middle" class="s">OK above</text><text x="295" y="24" text-anchor="middle" class="s">OK below</text>';
    return '<svg class="ic-svg" viewBox="12 6 316 196" role="img" aria-label="CSF tube with cells, a pressure column and bars for sugar and protein">' + s + '</svg>';
  }
  function Csf(host, data) {
    var D = data.nicsf, mode = 0, cur = 0, q, i, ok; host.classList.add('ic', 'sz');
    host.innerHTML = '<div class="ngt-tabs" style="--n:2" role="group" aria-label="Choose">' + D.tabs.map(function (t, n) { return '<button type="button" class="c-m" data-n="' + n + '">' + icon(n ? 'search' : 'flask') + '<span>' + esc(t) + '</span></button>'; }).join('') + '</div><div class="card c-b"></div><p class="fine">' + D.note + '</p>';
    var box = $('.c-b', host);
    function vals(x) { return '<dl class="sz-vl"><div><dt>Pressure</dt><dd>' + x.op + '</dd></div><div><dt>White cells</dt><dd>' + x.wbc + '</dd></div><div><dt>Sugar</dt><dd>' + x.glu + '</dd></div><div><dt>Protein</dt><dd>' + x.pro + '</dd></div></dl>'; }
    function learn(n) { cur = n; var x = D.items[n]; box.innerHTML = chips(D.items, 5) + '<div class="ic-two sz-two"><div>' + tubeFig(x.v) + '</div><div aria-live="polite">' + vals(x) + say(x.sev, x.text) + '</div></div>'; press($$('.p-b', box), n); each(box, '.p-b', function (b, k) { learn(k); $$('.p-b', box)[k].focus({ preventScroll: true }); }); }
    function start() { q = shuffle(D.cases); i = 0; ok = 0; ask(); }
    function ask(foc) {
      if (i >= q.length) { box.innerHTML = '<h3 tabindex="-1" class="c-h">' + icon('check') + ok + ' of ' + q.length + ' right</h3>' + say('normal', D.done) + '<button type="button" class="btn btn-ghost btn-sm c-a">' + icon('refresh') + 'Play again</button>'; $('.c-a', box).addEventListener('click', function () { start(); $('.c-h', box).focus({ preventScroll: true }); }); }
      else {
        var x = q[i], op = D.items.filter(function (z) { return z.id !== 'ok'; });
        box.innerHTML = '<h3 tabindex="-1" class="c-h">' + (i + 1) + ' of ' + q.length + '</h3><p class="c-w">' + esc(x.who) + '</p><div class="ic-two sz-two"><div>' + tubeFig(x.v) + '</div><div>' + vals(x) + '</div></div><div class="ic-chips c-o" style="--n:2" role="group" aria-label="Your answer">' + op.map(function (z) { return '<button type="button" class="chip-b" data-id="' + z.id + '">' + esc(z.label) + '</button>'; }).join('') + '</div><div class="c-f" aria-live="polite"></div>';
        each(box, '.c-o button', function (b) {
          var good = b.dataset.id === x.a, nm = D.items.filter(function (z) { return z.id === x.a; })[0].label; if (good) ok++;
          $$('.c-o button', box).forEach(function (z) { z.disabled = true; if (z.dataset.id === x.a) z.classList.add('hit'); else if (z === b) z.classList.add('miss'); });
          $('.c-f', box).innerHTML = say(good ? 'normal' : 'severe', '<b>' + (good ? 'Yes: ' : 'It fits ') + esc(nm.toLowerCase().replace('tb', 'TB')) + '.</b> ' + x.why) + '<button type="button" class="btn btn-sm c-n">' + (i === q.length - 1 ? 'See the result' : 'Next tube') + icon('right') + '</button>';
          var nb = $('.c-n', box); nb.addEventListener('click', function () { i++; ask(1); }); nb.focus({ preventScroll: true });
        });
      }
      if (foc) $('.c-h', box).focus({ preventScroll: true });
    }
    function tab(n) { mode = n; press($$('.c-m', host), n); if (n) start(); else learn(cur); }
    each(host, '.c-m', function (b, n) { tab(n); }); tab(mode);
  }

  S.register('szbrain', Brain, 'szbrain'); S.register('szclock', Clock, 'szclock'); S.register('szsort', Sort, 'szsort'); S.register('szbody', Body, 'szbody');
  S.register('ststorm', Storm, 'ststorm'); S.register('nibrain', Where, 'nibrain'); S.register('nicsf', Csf, 'nicsf');
  window.SeizureUI = { doses: doses, stormAt: stormAt };
})();
