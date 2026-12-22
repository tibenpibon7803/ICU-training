/*!
 * SafeUI — drawings and controls for modules/behavioral/substance-use-disorder.html, self-harm.html and suicidal-ideation.html.
 * Vanilla JS, offline, no sound, nothing moves by itself. Load after shock.js and assets/skills/icp.js; chips, rows and message
 * boxes use assets/skills/icp.css. Styles in safe.css. All drawings are original and simplified.
 * SAFE MESSAGING: pages about self-harm and suicide never name or draw a method, dose, wound or place, and always show the crisis line.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   sfline   { text (html) }                       crisis line card (988: call, text), moved to the top of the page
 *   sfclock  { start (h), sick:[[h, hr, sbp, dbp, temp, rr, sweat 0-1, mental 0-4]], calm:[same], bars:[{label, from, to, sev}],
 *              phases:[{from (h), title, sev, rows:[row]}], calmRows:[row], note (html) }     alcohol withdrawal 0-96 h; teaching model
 *   sfciwa   { ask:[[icon, label, max]], see:[...], presets:[{label, v:[numbers]}], start, zones:[{max, sev, text (html)}], no:[row], note (html) }
 *   sfnalo   { texts:{...} (html), note (html) }   naloxone in small steps; model in naloAt()
 *   sfvenn   { a, b, both, items:{a|both|b: (html)} }
 *   sfroad   { items:[{icon, label, sev, rows:[row]}], start? }     stepping stones
 *   sfladder { qs:[{q, note?}] (6, fixed logic in risk()), levels:{none|low|mod|high: {label, sev, rows:[row]}}, note (html) }
 *   sftalk   { who, turns:[{says, opts:[{t, ok?, re, why (html)}]}], done (html) }     what do you say next?
 *   sfplan   { title, items:[{icon, label, eg}], done (html) }       six-line safety plan card
 * PUBLIC: window.SafeUI = { face(o), tox(o), naloAt(mg), risk(answers), lerpAt(rows, h) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('SafeUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    sfban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    sftalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    sfpill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    sfear: '<path d="M7 10a5.500 5.500 0 0 1 11 0c0 4-4 4.500-4 8a3 3 0 0 1-5.500 1.500"/><path d="M10 10a2.500 2.500 0 0 1 5 0c0 1.500-1.500 2-1.500 3"/>',
    sfsun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    sfduo: '<circle cx="8" cy="8" r="3.500"/><circle cx="17" cy="9" r="3"/><path d="M2 20c0-7 12-7 12 0M15 14.500c4-1 7 1.500 7 5.500"/>',
    sfdoor: '<path d="M5 21V3h12v18M2 21h20"/><circle cx="13.500" cy="12" r="1"/>',
    sfkit: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M12 11v6M9 14h6"/>',
    sfwarm: '<path d="M12 20S4 15 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500C20 15 12 20 12 20z"/>',
    sfpen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function say(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function on(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- crisis line ---------- */
  function Line(host, data) {
    host.classList.add('sf-line');
    host.innerHTML = '<div class="sf-l1">' + icon('sfwarm') + '<p>' + data.sfline.text + '</p></div><div class="sf-l2"><a href="tel:988">' + icon('phone') + 'Call 988</a><a href="sms:988">' + icon('sftalk') + 'Text 988</a></div>';
    var m = $('#main'); if (m) m.insertBefore(host, m.firstChild);
  }

  /* ---------- alcohol withdrawal clock ---------- */
  function lerpAt(t, h) {
    var i = 0; while (i < t.length - 2 && h > t[i + 1][0]) i++;
    var a = t[i], b = t[i + 1], k = clamp((h - a[0]) / (b[0] - a[0]), 0, 1); return a.map(function (v, n) { return v + (b[n] - v) * k; });
  }
  function Clock(host, data) {
    var D = data.sfclock, h = D.start, tx = false; host.classList.add('ic', 'sf');
    host.innerHTML = '<div class="card"><div class="sf-ck"><div class="c-p"></div><div class="c-n"></div></div><div class="c-g"></div>' +
      '<div class="ic-rng"><button type="button" class="ic-pm" data-d="-2" aria-label="Two hours earlier">−</button><input type="range" class="rng-neu" min="0" max="96" step="2" aria-label="Hours since the last drink"><button type="button" class="ic-pm" data-d="2" aria-label="Two hours later">+</button></div>' +
      '<div class="ic-chips sf-tx" style="--n:2" role="group" aria-label="Treated or not"><button type="button" class="chip-b c-t" aria-pressed="true">Not treated</button><button type="button" class="chip-b c-t" aria-pressed="false">Treated early</button></div><div class="c-r" aria-live="polite"></div></div><p class="fine">' + D.note + '</p>';
    var inp = $('input', host), pt = S.Patient($('.c-p', host), { viewBox: '118 67 300 176', label: 'Patient in bed. The face and sweat change with the hours.' });
    function X(v) { return 8 + v * 324 / 96; }
    function gantt() {
      var s = '', tx2 = '';
      D.bars.forEach(function (b, i) {
        var y = 6 + i * 25, live = !tx && h >= b.from && h <= b.to;
        s += '<g style="' + sevVars(b.sev) + '"><rect class="g-bg" x="8" y="' + y + '" width="324" height="21" rx="6"/><rect class="g-b' + (live ? ' on' : '') + '" x="' + X(b.from) + '" y="' + y + '" width="' + (X(b.to) - X(b.from)) + '" height="21" rx="6"/></g>';
        var out = b.to - b.from < 30; tx2 += '<text x="' + (out ? X(b.to) + 7 : X((b.from + b.to) / 2)) + '" y="' + (y + 15) + '"' + (out ? '' : ' text-anchor="middle"') + ' class="' + (live && !out ? 'w' : '') + '">' + esc(b.label) + '</text>';
      });
      var H = 6 + D.bars.length * 25;
      [0, 24, 48, 72, 96].forEach(function (v) { s += '<path class="g-t" d="M' + X(v) + ' 4V' + H + '"/><text class="s" x="' + X(v) + '" y="' + (H + 13) + '" text-anchor="' + (v === 0 ? 'start' : v === 96 ? 'end' : 'middle') + '">' + (v === 96 ? '96 h' : v) + '</text>'; });
      return '<svg class="ic-svg" viewBox="0 0 340 ' + (H + 17) + '" role="img" aria-label="Hour ' + h + ' after the last drink">' + s + '<path class="g-now" d="M' + X(h) + ' 2V' + H + '"/>' + tx2 + '</svg>';
    }
    function t(l, v, bad, u) { return '<div class="' + (bad > 1 ? 'crit' : bad ? 'warn' : '') + '"><small>' + l + '</small><b>' + v + '</b>' + (u ? '<em>' + u + '</em>' : '') + '</div>'; }
    function paint() {
      var v = lerpAt(tx ? D.calm : D.sick, h), hr = Math.round(v[1]), sb = Math.round(v[2]), db = Math.round(v[3]), te = Math.round(v[4] * 10) / 10, rr = Math.round(v[5]), p = D.phases[0];
      D.phases.forEach(function (x) { if (h >= x.from) p = x; });
      inp.value = h; inp.setAttribute('aria-valuetext', h + ' hours after the last drink');
      pt.set({ sweat: v[6], mental: Math.round(v[7]), rr: rr, flush: v[6] * .5 });
      $('.c-n', host).innerHTML = '<p class="sf-h"><b>' + h + ' h</b> after the last drink</p><div class="sf-vt">' + t('HR', hr, hr > 130 ? 2 : hr > 100 ? 1 : 0) + t('BP', sb + '/' + db, sb >= 170 ? 2 : sb > 140 ? 1 : 0) + t('RR', rr, rr > 24 ? 2 : rr > 20 ? 1 : 0) + t('Temp', te.toFixed(1), te > 38.3 ? 2 : te > 37.5 ? 1 : 0, '°C') + '</div>';
      $('.c-g', host).innerHTML = gantt(); press($$('.c-t', host), tx ? 1 : 0);
      var calm = tx && h >= 6;
      $('.c-r', host).innerHTML = '<h3 class="sf-ti" style="' + sevVars(calm ? 'normal' : p.sev) + '">' + esc(calm ? D.calmTitle : p.title) + '</h3>' + (calm ? D.calmRows : p.rows).map(row).join('');
    }
    function go(x) { h = clamp(x, 0, 96); paint(); }
    inp.addEventListener('input', function () { go(+inp.value); }); on(host, '.ic-pm', function (b) { go(h + +b.dataset.d); }); on(host, '.c-t', function (b, i) { tx = i === 1; paint(); }); paint();
  }

  /* ---------- CIWA-Ar: two doors ---------- */
  function Ciwa(host, data) {
    var D = data.sfciwa, all = D.ask.concat(D.see), v = D.presets[D.start].v.slice(), pre = D.start, door = 0; host.classList.add('ic', 'sf');
    host.innerHTML = '<div class="card"><p class="ic-q">Can the patient answer you?</p><div class="ic-chips" style="--n:2" role="group" aria-label="Can the patient answer"><button type="button" class="chip-b w-d">' + icon('sftalk') + 'Yes: CIWA-Ar</button><button type="button" class="chip-b w-d">' + icon('sfban') + 'No: RASS</button></div><div class="w-b"></div></div><p class="fine">' + D.note + '</p>';
    function line(x, i) { return '<div class="sf-it"><span>' + icon(x[0]) + esc(x[1]) + '</span><button type="button" class="ic-pm w-m" data-i="' + i + '" data-d="-1" aria-label="' + esc(x[1]) + ' down">−</button><b data-v="' + i + '"></b><button type="button" class="ic-pm w-m" data-i="' + i + '" data-d="1" aria-label="' + esc(x[1]) + ' up">+</button></div>'; }
    function nums() {
      var sum = v.reduce(function (a, b) { return a + b; }, 0), z = D.zones.filter(function (q) { return q.max == null || sum <= q.max; })[0];
      all.forEach(function (x, i) { $('[data-v="' + i + '"]', host).innerHTML = v[i] + '<small>/' + x[2] + '</small>'; });
      press($$('.w-p', host), pre);
      $('.w-s', host).innerHTML = '<div class="sf-bar" role="img" aria-label="Score ' + sum + ' of 67"><i class="a"></i><i class="b"></i><i class="c"></i><u style="left:' + clamp(sum / 67 * 100, 1, 99) + '%"></u></div><div class="sf-sum" style="' + sevVars(z.sev) + '"><b>' + sum + '</b><div>' + z.text + '</div></div>';
    }
    function paint() {
      press($$('.w-d', host), door);
      if (door) { $('.w-b', host).innerHTML = D.no.map(row).join(''); return; }
      $('.w-b', host).innerHTML = '<div class="ic-chips" style="--n:' + D.presets.length + '" role="group" aria-label="Example patients">' + D.presets.map(function (p) { return '<button type="button" class="chip-b w-p">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="w-s" aria-live="polite"></div><div class="sf-2c"><div><h4>You ask</h4>' + D.ask.map(line).join('') + '</div><div><h4>You see</h4>' + D.see.map(function (x, i) { return line(x, i + D.ask.length); }).join('') + '</div></div>';
      on(host, '.w-p', function (b, i) { pre = i; v = D.presets[i].v.slice(); nums(); });
      on(host, '.w-m', function (b) { var i = +b.dataset.i; v[i] = clamp(v[i] + +b.dataset.d, 0, all[i][2]); pre = -1; nums(); }); nums();
    }
    on(host, '.w-d', function (b, i) { door = i; paint(); }); paint();
  }

  /* ---------- a face for toxidromes and naloxone ---------- */
  function face(o) {
    var skin = o.cyan ? '#b9b4c6' : o.flush ? '#ea8f78' : o.pale ? '#ecd3bd' : '#e3b48f', lip = o.cyan ? '#5d6aa0' : '#a8504a', s = '';
    s += '<path class="f-sk" style="fill:' + skin + '" d="M40 104C40 46 66 22 100 22C134 22 160 46 160 104C160 150 134 182 100 182C66 182 40 150 40 104Z"/><path class="f-ha" d="M37 92C28 38 62 8 100 8C138 8 172 38 163 92C154 56 132 46 100 46C68 46 46 56 37 92Z"/>';
    [74, 126].forEach(function (x) {
      s += '<ellipse class="f-wh" cx="' + x + '" cy="98" rx="21" ry="14"/>' + (o.lid >= 1 ? '' : '<circle class="f-ir" cx="' + x + '" cy="98" r="11.500"/><circle class="f-pu" cx="' + x + '" cy="98" r="' + o.pupil + '"/>');
      if (o.lid) s += '<path style="fill:' + skin + '" class="f-li" d="M' + (x - 23) + ' ' + (82) + 'H' + (x + 23) + 'V' + (84 + 28 * o.lid) + 'Q' + x + ' ' + (88 + 28 * o.lid) + ' ' + (x - 23) + ' ' + (84 + 28 * o.lid) + 'Z"/><path class="f-ln" d="M' + (x - 20) + ' ' + (84 + 27 * o.lid) + 'Q' + x + ' ' + (89 + 28 * o.lid) + ' ' + (x + 20) + ' ' + (84 + 27 * o.lid) + '"/>';
      s += '<path class="f-br" d="M' + (x - 18) + ' ' + (o.brow === 'down' ? (x < 100 ? 70 : 78) : 72) + 'Q' + x + ' ' + (o.brow === 'up' ? 60 : 68) + ' ' + (x + 18) + ' ' + (o.brow === 'down' ? (x < 100 ? 78 : 70) : 72) + '"/>';
    });
    s += '<path class="f-ln" d="M100 104v24h-7"/>' + (o.mouth === 'open' ? '<ellipse cx="100" cy="150" rx="13" ry="8" style="fill:#6d2f2b;stroke:' + lip + '" stroke-width="4"/>' : '<path style="stroke:' + lip + '" class="f-mo" d="' + (o.mouth === 'down' ? 'M80 156Q100 142 120 156' : o.mouth === 'smile' ? 'M80 148Q100 160 120 148' : 'M82 151H118') + '"/>');
    if (o.sweat) [[60, 58], [98, 54], [138, 60], [50, 126], [150, 126]].forEach(function (p) { s += '<path class="f-dr" d="M' + p[0] + ' ' + p[1] + 'q-6 9 0 12q6 -3 0 -12z"/>'; });
    if (o.drool) s += '<path class="f-dr" d="M116 154q-7 18 0 24q7 -6 0 -24zM84 84m-22 26q-6 14 0 18q6 -4 0 -18z"/>';
    if (o.dry) s += '<path class="f-cr" d="M88 147v7M100 146v8M111 147v7"/>';
    return '<svg class="sf-face" viewBox="20 0 160 190" role="img" aria-label="' + esc(o.alt || 'Face') + '">' + s + '</svg>';
  }
  function tox(o) {
    return '<div class="sf-tox">' + face(o) + '<div class="sf-vt">' + [['HR', o.v[0]], ['BP', o.v[1]], ['RR', o.v[2]], ['Temp', o.v[3]]].map(function (x) { return '<div><small>' + x[0] + '</small><b>' + x[1] + '</b></div>'; }).join('') + '<div class="wide"><small>Skin</small><b>' + esc(o.skin) + '</b></div><div class="wide"><small>Belly</small><b>' + esc(o.gut) + '</b></div></div></div>';
  }

  /* ---------- naloxone in small steps (teaching model) ---------- */
  function naloAt(mg) { return { rr: Math.round(4 + 12 * (1 - Math.exp(-mg / .1))), mis: clamp((mg - .16) / .7, 0, 1) }; }
  function Nalo(host, data) {
    var D = data.sfnalo, T = D.texts, mg, bag, gone, drip, msg; host.classList.add('ic', 'sf');
    host.innerHTML = '<div class="card"><div class="sf-nl"><div class="n-f"></div><div class="n-g"></div></div><div class="n-t" aria-live="polite"></div><div class="ic-chips n-b" style="--n:3" role="group" aria-label="Actions"><button type="button" class="chip-b" data-a="bag">' + icon('lungs') + 'Bag-mask</button><button type="button" class="chip-b" data-a="0.04">0.04 mg</button><button type="button" class="chip-b" data-a="2">2 mg fast</button><button type="button" class="chip-b" data-a="wait">' + icon('clock') + '1 hour later</button><button type="button" class="chip-b" data-a="drip">Repeat + drip</button><button type="button" class="chip-b" data-a="reset">' + icon('refresh') + 'Again</button></div></div><p class="fine">' + D.note + '</p>';
    function bar(l, val, max, lo, txt, bad) { return '<div class="sf-g"><span>' + l + '<b>' + txt + '</b></span><div>' + (lo ? '<u style="left:' + lo / max * 100 + '%"></u>' : '') + '<i class="' + (bad ? 'bad' : '') + '" style="width:' + clamp(val / max * 100, 2, 100) + '%"></i></div></div>'; }
    function paint() {
      var m = naloAt(mg), low = gone && !drip, rr = low ? 6 : m.rr, mis = low ? 0 : m.mis, ox = rr >= 12 ? 97 : bag ? 95 : low ? 86 : 78, ok = rr >= 12;
      $('.n-f', host).innerHTML = face({ pupil: ok ? 4.5 : 2, lid: mis > .4 ? 0 : ok ? .45 : 1, cyan: ox < 88, sweat: mis > .4, mouth: mis > .4 ? 'down' : ok ? '' : 'open', brow: mis > .4 ? 'down' : '', alt: ok ? 'Sleepy, breathing' : 'Asleep, hardly breathing' });
      $('.n-g', host).innerHTML = bar('Breaths a minute', rr, 20, 12, rr, !ok) + bar('SpO₂', ox - 70, 30, 24, ox + '%', ox < 94) + bar('Sudden withdrawal', mis, 1, 0, mis > .6 ? 'severe' : mis > .2 ? 'some' : 'little', mis > .2) + '<p class="sf-mg">Naloxone given: <b>' + (Math.round(mg * 100) / 100) + ' mg</b></p>';
      $('.n-t', host).innerHTML = say(msg[0], msg[1]);
      $$('.n-b button', host).forEach(function (b) { var a = b.dataset.a; b.disabled = a === 'bag' ? bag || ok : a === 'wait' ? !ok || gone : a === 'drip' ? !gone || drip : a === 'reset' ? false : gone || mg >= 2; });
    }
    function start() { mg = 0; bag = gone = drip = false; msg = ['critical', T.start]; paint(); }
    on(host, '.n-b button', function (b) {
      var a = b.dataset.a;
      if (a === 'reset') return start();
      if (a === 'bag') { bag = true; msg = ['info', gone ? T.bag2 : T.bag]; }
      else if (a === 'wait') { gone = true; bag = false; msg = ['critical', T.wait]; }
      else if (a === 'drip') { drip = true; msg = ['normal', (mg >= 2 && T.dripBig || T.drip).replace('{t}', String(Math.round(mg * 100) / 100)).replace('{d}', (mg * 2 / 3).toFixed(2))]; }
      else {
        mg = Math.min(2, mg + +a); var r = naloAt(mg);
        msg = r.mis > .3 ? ['severe', T.much] : r.rr >= 12 ? ['normal', T.goal] : bag ? ['moderate', T.more] : ['critical', T.nobag];
      }
      paint();
    });
    start();
  }

  /* ---------- two circles that overlap ---------- */
  function Venn(host, data) {
    var D = data.sfvenn, k = 'both'; host.classList.add('ic', 'sf');
    host.innerHTML = '<div class="card"><div class="v-f"></div><div class="v-t" aria-live="polite"></div></div>';
    function lines(t, x) { return t.map(function (l, i) { return '<text x="' + x + '" y="' + (92 - (t.length - 1) * 8 + i * 17) + '" text-anchor="middle">' + esc(l) + '</text>'; }).join(''); }
    function paint() {
      $('.v-f', host).innerHTML = '<svg class="ic-svg" viewBox="0 0 340 176" role="group" aria-label="Two circles that overlap"><g class="v-z a' + (k === 'a' ? ' on' : '') + '" data-k="a" tabindex="0" role="button" aria-pressed="' + (k === 'a') + '"><circle cx="118" cy="88" r="84"/>' + lines(D.a, 78) + '</g><g class="v-z b' + (k === 'b' ? ' on' : '') + '" data-k="b" tabindex="0" role="button" aria-pressed="' + (k === 'b') + '"><circle cx="222" cy="88" r="84"/>' + lines(D.b, 262) + '</g><g class="v-z m' + (k === 'both' ? ' on' : '') + '" data-k="both" tabindex="0" role="button" aria-pressed="' + (k === 'both') + '"><path d="M170 22A84 84 0 0 1 170 154A84 84 0 0 1 170 22Z"/>' + lines(D.both, 170) + '</g></svg>';
      $('.v-t', host).innerHTML = say(k === 'both' ? 'moderate' : 'info', D.items[k]);
      $$('.v-z', host).forEach(function (g) { function f() { k = g.dataset.k; paint(); } g.addEventListener('click', f); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); $('.v-z.on', host).focus({ preventScroll: true }); } }); });
    }
    paint();
  }

  /* ---------- stepping stones ---------- */
  function Road(host, data) {
    var D = data.sfroad; host.classList.add('ic', 'sf');
    host.innerHTML = '<div class="card"><div class="sf-rd" role="group" aria-label="Steps">' + D.items.map(function (x, i) { return '<button type="button" style="' + sevVars(x.sev || 'info') + '"><i>' + icon(x.icon) + '</i><span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="r-t" aria-live="polite"></div></div>';
    var bs = $$('.sf-rd button', host); function show(i) { press(bs, i); $('.r-t', host).innerHTML = D.items[i].rows.map(row).join(''); }
    on(host, '.sf-rd button', function (b, i) { show(i); }); show(D.start || 0);
  }

  /* ---------- screening ladder ---------- */
  // answers: array of 'y' | 'n' | 's' (won't say) | null for: wish, thoughts, how, intent, plan, acted (last 3 months 'y', longer ago 'o')
  function risk(a) {
    if (a[3] === 'y' || a[4] === 'y' || a[5] === 'y') return 'high';
    if (a[2] === 'y' || a[5] === 'o') return 'mod';
    if (a.indexOf('s') >= 0) return 'mod';
    if (a[0] === 'y' || a[1] === 'y') return 'low';
    return 'none';
  }
  function Ladder(host, data) {
    var D = data.sfladder, a, i, done; host.classList.add('ic', 'sf');
    function start() { a = [null, null, null, null, null, null]; i = 0; done = false; paint(); }
    function next() { do { i++; } while (i < 5 && i > 1 && a[1] === 'n'); if (i > 5) done = true; }
    function paint(foc) {
      var r = risk(a), ks = ['high', 'mod', 'low'], any = a.some(function (x) { return x; });
      host.innerHTML = '<div class="card"><div class="sf-ld"><div class="sf-ru" role="img" aria-label="Risk ladder, now: ' + esc(D.levels[r].label) + '">' + ks.map(function (k) { return '<div class="' + (any && r === k ? 'on' : '') + '" style="' + sevVars(D.levels[k].sev) + '">' + esc(D.levels[k].label) + '</div>'; }).join('') + '</div><div class="sf-qs">' +
        (done ? '<h3 tabindex="-1" class="l-h" style="' + sevVars(D.levels[r].sev) + '">' + esc(D.levels[r].label) + '</h3>' + D.levels[r].rows.map(row).join('') + '<button type="button" class="btn btn-ghost btn-sm l-a">' + icon('refresh') + 'Try other answers</button>' :
          '<p class="sf-qn">Question ' + (i + 1) + ' of 6</p><h3 tabindex="-1" class="l-h">' + esc(D.qs[i].q) + '</h3>' + (D.qs[i].note ? '<p class="sf-nt">' + D.qs[i].note + '</p>' : '') + '<div class="sf-an">' + (i === 5 ? [['y', 'Yes, in the last 3 months'], ['o', 'Yes, longer ago'], ['n', 'No'], ['s', 'Won’t say']] : [['y', 'Yes'], ['n', 'No'], ['s', 'Won’t say']]).map(function (x) { return '<button type="button" class="chip-b" data-a="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>') + '</div></div></div><p class="fine">' + D.note + '</p>';
      on(host, '.sf-an button', function (b) { a[i] = b.dataset.a; next(); paint(true); }); on(host, '.l-a', function () { start(); $('.l-h', host).focus({ preventScroll: true }); });
      if (foc) $('.l-h', host).focus({ preventScroll: true });
    }
    start();
  }

  /* ---------- what do you say next? ---------- */
  function Talk(host, data) {
    var D = data.sftalk, i, first, tries; host.classList.add('ic', 'sf');
    function door(k) { var w = 58 * (1 - k * .82); return '<svg class="sf-dr" viewBox="0 0 90 92" role="img" aria-label="A door, ' + Math.round(k * 100) + ' percent open"><rect class="d-l" x="14" y="6" width="62" height="80"/><path class="d-d" d="M16 8H' + (16 + w) + 'V' + (86 + (k ? 5 : 0)) + 'L16 84Z"/><circle class="d-k" cx="' + (10 + w) + '" cy="48" r="' + (w > 16 ? 3 : 0) + '"/><path class="d-f" d="M10 86V3H80V86"/></svg>'; }
    function start() { i = 0; first = 0; turn(); }
    function turn(foc) {
      var t = D.turns[i]; tries = 0;
      host.innerHTML = '<div class="card"><div class="sf-tk">' + door(i / D.turns.length) + '<div><h3 tabindex="-1" class="k-h">' + esc(D.who) + '</h3><p>' + (i + 1) + ' of ' + D.turns.length + '. Right words open the door.</p></div></div><p class="sf-bb him">' + esc(t.says) + '</p><div class="k-re" aria-live="polite"></div><div class="sf-op">' + shuffle(t.opts.map(function (o, n) { return n; })).map(function (n) { return '<button type="button" class="sf-bb me" data-n="' + n + '">' + esc(t.opts[n].t) + '</button>'; }).join('') + '</div></div>';
      on(host, '.sf-op button', function (b) {
        var o = t.opts[+b.dataset.n];
        $('.k-re', host).innerHTML = (o.ok ? '<p class="sf-bb me on">' + esc(o.t) + '</p>' : '') + '<p class="sf-bb him">' + esc(o.re) + '</p>' + say(o.ok ? 'normal' : 'severe', o.why) + (o.ok ? '<button type="button" class="btn k-n">' + (i + 1 < D.turns.length ? 'Keep talking' : 'Finish') + icon('right') + '</button>' : '');
        if (!o.ok) { tries++; b.disabled = true; return; }
        if (!tries) first++;
        $('.sf-op', host).innerHTML = ''; $('.sf-dr', host).outerHTML = door((i + 1) / D.turns.length);
        $('.k-n', host).addEventListener('click', function () { i++; if (i < D.turns.length) turn(true); else end(); }); $('.k-n', host).focus({ preventScroll: true });
      });
      if (foc) $('.k-h', host).focus({ preventScroll: true });
    }
    function end() {
      host.innerHTML = '<div class="card"><div class="sf-tk">' + door(1) + '<div><h3 tabindex="-1" class="k-h">The door is open</h3><p>' + first + ' of ' + D.turns.length + ' right first time</p></div></div>' + say('normal', D.done) + '<button type="button" class="btn btn-ghost btn-sm k-a">' + icon('refresh') + 'Talk again</button></div>';
      $('.k-h', host).focus({ preventScroll: true }); $('.k-a', host).addEventListener('click', function () { start(); $('.k-h', host).focus({ preventScroll: true }); });
    }
    start();
  }

  /* ---------- safety plan card ---------- */
  function Plan(host, data) {
    var D = data.sfplan, seen = {}; host.classList.add('ic', 'sf');
    host.innerHTML = '<div class="card"><div class="sf-pl"><h3>' + icon('sfpen') + esc(D.title) + '</h3>' + D.items.map(function (x, i) { return '<button type="button" aria-expanded="false"><i>' + (i + 1) + '</i><span><b>' + esc(x.label) + '</b><em>Tap to fill in</em></span>' + icon(x.icon) + '</button>'; }).join('') + '</div><div class="p-t" aria-live="polite"></div></div>';
    on(host, '.sf-pl button', function (b, i) { seen[i] = 1; b.classList.add('on'); b.setAttribute('aria-expanded', 'true'); $('em', b).textContent = D.items[i].eg; if (Object.keys(seen).length === D.items.length) $('.p-t', host).innerHTML = say('normal', D.done); });
  }

  S.register('sfline', Line, 'sfline'); S.register('sfclock', Clock, 'sfclock'); S.register('sfciwa', Ciwa, 'sfciwa'); S.register('sfnalo', Nalo, 'sfnalo'); S.register('sfvenn', Venn, 'sfvenn');
  S.register('sfroad', Road, 'sfroad'); S.register('sfladder', Ladder, 'sfladder'); S.register('sftalk', Talk, 'sftalk'); S.register('sfplan', Plan, 'sfplan');
  window.SafeUI = { face: face, tox: tox, naloAt: naloAt, risk: risk, lerpAt: lerpAt };
})();
