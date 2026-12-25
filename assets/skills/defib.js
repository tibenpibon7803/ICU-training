/*!
 * DefibUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/rapid-response.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js and cardio/cardio.js (rhythm strips); styles in defib.css.
 * The training unit is invented. All drawings are original: no maker's panel, screen, logo or picture was traced or copied.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, <a>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   dfmode    { choices:[{id, label, sub, icon, color, rows:[html]}], cases:[{who (html), rhythm, rate?, vit:[[label, value, bad?]], ok (choice id), why:{<choice id>: html}}], done (html) }
 *   dfpads    { sets:[{id, label, sub, spots:[ids], ok (html)}], spots:[{id, x, y (percent of the picture), label, no (html)}], intro (html), note (html) }
 *   dfunit    { info:{<control id>: [name, what (html), when (html)]}, drills:[{id, label, sub, who (html), steps:[{ask, accept:[action ids], test? (name of a check in TEST), hint, no?:{<action id>: html}, yes? (html)}], start:{state}, done (html)}], note (html) }
 *   dftraps   { items:[{tab, who (html), screen:{top, rhythm, rate?, marks?, flat?, msg?}, ask, options:[{text, ok?, why (html)}]}] }
 *   dffind    { items:[{id, label, text (html), icon}], done (html) }          tick list, remembered in this browser only
 *   dfzoll    { intro (html), tabs:[{id, label, icon, rows:[{big, label, text (html)}]}], note (html) }
 *   dfquiz    { title (for the copied text), items:[{tag, q, options:[{text, ok?, why}], point}] }   A–D stay in the written order; copies results as text
 *
 * PUBLIC: window.DefibUI = { TEST }
 */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU || !CU.rhythm) { if (window.console) console.error('DefibUI: load assets/shock/shock.js and assets/cardio/cardio.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon, strip = CU.rhythm.strip;
  U.addIcons({
    dfbolt: '<path d="M13 2 4 14h7l-1 8 10-13h-7z"/>',
    dfsync: '<path d="M3 15h4l2-9 3 12 2-6h7"/><path d="M9 2.500l1.500 2h-3z" fill="currentColor"/>',
    dfpace: '<path d="M3 17h3V6v11h3l2-6 3 6h2V6v11h5"/>',
    dfnone: '<circle cx="12" cy="12" r="9"/><path d="M6 18 18 6"/>',
    dfpad: '<rect x="3" y="4" width="8" height="7" rx="2"/><rect x="13" y="13" width="8" height="7" rx="2"/><path d="M13 5h5v5M6 19h4v-5"/>',
    dfhand: '<path d="M3 14c3-1 5-1 7-4l2-3c1-1.500 3-.5 2.500 1L13 12h6a2 2 0 0 1 0 4h-2M3 20h9c3 0 5-1 6-4"/>',
    dfcopy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>',
    dfplug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
    dftalk: '<path d="M4 4h16v11H11l-5 5v-5H4z"/>',
    dfpress: '<path d="M8 3v7M16 3v7M8 10c0 2 1.500 3 4 3s4-1 4-3M12 13v3M3 20h4l2-3h6l2 3h4"/>',
    dfcut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.500 7.500 20 18M8.500 16.500 20 6"/>',
    dfperson: '<circle cx="12" cy="5" r="3"/><path d="M5 21c0-7 2-10 7-10s7 3 7 10"/>',
    dfscreen: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M6 11h3l2-3 2 5 1.500-2H18"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function verdict(sev, html) { return '<div class="df-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function (e) { fn(b, e); }); }); }
  function ecg(rhythm, o) { // strip on a dark screen; moves unless the reader asked for less motion
    o = Object.assign({ anim: true, h: 26 }, o || {});
    return strip(rhythm, o).replace('class="rs', 'class="rs-on rs');
  }

  /* ------------------------------------------------------------ 1) pick the mode */
  function Mode(host, data) {
    var D = data.dfmode, i = 0, miss = 0, wrong = false, solved = false;
    host.classList.add('df');
    host.innerHTML = '<div class="df-map">' + D.choices.map(function (c) {
      return '<div class="df-way" style="--c:' + c.color + '"><h3>' + icon(c.icon) + '<span>' + esc(c.label) + '<small>' + esc(c.sub) + '</small></span></h3><ul>' + c.rows.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div><div class="card df-case"></div>';
    var box = $('.df-case', host);
    function show() {
      var c = D.cases[i]; wrong = solved = false;
      box.innerHTML = '<div class="df-top"><b>Patient ' + (i + 1) + ' of ' + D.cases.length + '</b><span class="df-dots" aria-hidden="true">' + D.cases.map(function (x, n) { return '<i class="' + (n < i ? 'on' : n === i ? 'cur' : '') + '"></i>'; }).join('') + '</span></div>' +
        '<p class="df-who" tabindex="-1">' + c.who + '</p><div class="df-scr">' + ecg(c.rhythm, { rate: c.rate, label: 'Monitor strip of patient ' + (i + 1) }) + '<div class="df-vit">' + c.vit.map(function (v) { return '<span' + (v[2] ? ' class="bad"' : '') + '><small>' + esc(v[0]) + '</small><b>' + esc(v[1]) + '</b></span>'; }).join('') + '</div></div>' +
        '<p class="df-ask">What does this patient need from the defibrillator?</p><div class="df-ch">' + D.choices.map(function (x) { return '<button type="button" class="df-c" style="--c:' + x.color + '" data-id="' + x.id + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><div class="df-fb" aria-live="polite"></div>';
      each(box, '.df-c', function (b) {
        if (solved) return;
        var ok = b.dataset.id === c.ok; b.classList.add(ok ? 'yes' : 'no');
        if (!ok) { if (!wrong) miss++; wrong = true; $('.df-fb', box).innerHTML = verdict('severe', c.why[b.dataset.id]); return; }
        solved = true;
        var last = i === D.cases.length - 1;
        $('.df-fb', box).innerHTML = verdict('normal', c.why[c.ok]) + '<button type="button" class="btn df-next">' + (last ? 'See how it went' : 'Next patient') + icon('right') + '</button>';
        $('.df-next', box).addEventListener('click', function () { if (last) end(); else { i++; show(); $('.df-who', box).focus(); } });
      });
    }
    function end() {
      var n = D.cases.length;
      box.innerHTML = '<div class="df-end"><h3 tabindex="-1">' + (n - miss) + ' of ' + n + ' right on the first tap</h3><p>' + D.done + '</p><button type="button" class="btn btn-ghost df-again">' + icon('refresh') + 'Go again</button></div>';
      $('h3', box).focus(); $('.df-again', box).addEventListener('click', function () { i = 0; miss = 0; show(); });
    }
    show();
  }

  /* ------------------------------------------------------------ 2) pads */
  function bodySVG(set, on, good) {
    var torso = function (x) { return '<g transform="translate(' + x + ' 0)"><circle cx="90" cy="34" r="24" class="df-sk"/><path d="M80 54h20v18H80z" class="df-sk"/><path d="M34 84q56-22 112 0l-8 150H42z" class="df-sk"/><path d="M38 88Q14 140 18 212M142 88q24 52 20 124" class="df-arm"/></g>'; };
    var front = '<path d="M66 40a24 24 0 0 1 48 0q-24-14-48 0z" class="df-hair"/><path d="M52 88q20 9 36 1M128 88q-20 9-36 1M90 92v66" class="df-bone"/><circle cx="64" cy="132" r="3.500" class="df-nip"/><circle cx="116" cy="132" r="3.500" class="df-nip"/><path d="M96 116c10-8 26 0 22 16-3 13-16 20-22 24-8-8-13-14-13-24 0-8 6-14 13-16z" class="df-heart"/>';
    var back = '<path d="M66 34a24 24 0 0 1 48 0v14q-24 10-48 0z" class="df-hair"/><path d="M90 74v150" class="df-bone"/><path d="M52 98l26 6-10 42zM128 98l-26 6 10 42z" class="df-scap"/>';
    var pad = { rc: [44, 92, 34, 26, -14], la: [122, 146, 24, 36, 6], ls: [96, 128, 30, 36, 0], fr: [92, 118, 34, 26, 0], st: [76, 96, 28, 34, 0], bl: [230, 136, 28, 36, 0], br: [282, 136, 28, 36, 0] };
    var s = '<rect width="360" height="250" rx="14" fill="#eaf2fa"/>' + torso(0) + '<g>' + front + '</g>' + '<g transform="translate(180 0)">' + torso(0).replace('translate(0 0)', 'translate(0 0)') + back + '</g>';
    s += '<text x="90" y="246" class="df-t">FRONT</text><text x="270" y="246" class="df-t">BACK</text><text x="28" y="20" class="df-t2">right</text><text x="152" y="20" class="df-t2">left</text><text x="208" y="20" class="df-t2">left</text><text x="334" y="20" class="df-t2">right</text>';
    if (good) s += set === 'side' ? '<path class="df-cur" d="M66 108Q96 124 132 162M62 114Q88 142 126 170M72 104Q112 112 138 150"/>' : '<path class="df-cur" d="M112 146Q170 96 238 150M112 152Q172 122 238 156"/><text x="176" y="96" class="df-t2">through the chest</text>';
    on.forEach(function (id) { var p = pad[id]; if (p) s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + p[3] + '" rx="7" class="df-padr" transform="rotate(' + p[4] + ' ' + (p[0] + p[2] / 2) + ' ' + (p[1] + p[3] / 2) + ')"/>'; });
    return '<svg viewBox="0 0 360 250" role="img" aria-label="Upper body from the front and from the back. Left and right are the patient’s own.">' + s + '</svg>';
  }
  function Pads(host, data) {
    var D = data.dfpads, k = 0, on = [];
    host.classList.add('df');
    host.innerHTML = '<div class="card df-pads"><p class="df-in">' + D.intro + '</p><div class="df-seg" role="group" aria-label="Pad position">' + D.sets.map(function (s, n) { return '<button type="button" class="chip-b" data-i="' + n + '"><b>' + esc(s.label) + '</b><small>' + esc(s.sub) + '</small></button>'; }).join('') + '</div>' +
      '<div class="df-two"><div class="df-body"><div class="df-bsv"></div>' + D.spots.map(function (s, n) { return '<button type="button" class="df-pin" data-id="' + s.id + '" style="left:' + s.x + '%;top:' + s.y + '%" aria-label="Spot ' + (n + 1) + ': ' + esc(s.label) + '">' + (n + 1) + '</button>'; }).join('') + '</div><div><p class="df-ask"></p><div class="df-fb" aria-live="polite"></div><p class="df-sm">' + D.note + '</p></div></div></div>';
    function paint() {
      var set = D.sets[k], good = on.length === set.spots.length;
      $('.df-bsv', host).innerHTML = bodySVG(set.id, on, good);
      pressed($$('.df-seg button', host), function (b) { return +b.dataset.i === k; });
      $$('.df-pin', host).forEach(function (b) { b.classList.toggle('ok', on.indexOf(b.dataset.id) >= 0); });
      $('.df-ask', host).innerHTML = good ? '<b>Both pads are on.</b>' : '<b>' + esc(set.label) + ':</b> tap the ' + (on.length ? 'second' : 'first') + ' spot.';
    }
    function pick(n) { k = n; on = []; $('.df-fb', host).innerHTML = ''; paint(); }
    each(host, '.df-seg button', function (b) { pick(+b.dataset.i); });
    each(host, '.df-pin', function (b) {
      var set = D.sets[k], id = b.dataset.id, sp = D.spots.filter(function (x) { return x.id === id; })[0], fb = $('.df-fb', host);
      if (on.indexOf(id) >= 0) return;
      if (set.spots.indexOf(id) < 0) { fb.innerHTML = verdict('severe', '<b>Not here.</b> ' + (sp.no[set.id] || sp.no)); return; }
      on.push(id); paint();
      fb.innerHTML = on.length === set.spots.length ? verdict('normal', set.ok) : verdict('info', '<b>' + esc(sp.label) + '.</b> One more.');
    });
    pick(0);
  }

  /* ------------------------------------------------------------ 3) the training unit */
  var ENERGY = [50, 70, 100, 120, 150, 200, 250, 300, 360], NEED = 70; // NEED = capture threshold (mA) of this model
  var TEST = {
    defib: function (s) { return s.mode === 'defib'; }, pace: function (s) { return s.mode === 'pace'; }, charged: function (s) { return s.charged; }, sync: function (s) { return s.sync; },
    fired: function (s) { return s.fired; }, again: function (s) { return s.energy > 200 && s.sync; }, rate70: function (s) { return s.rate === 70; }, capture: function (s) { return s.ma >= NEED; }, margin: function (s) { return s.ma >= NEED + 10; }
  };
  function Unit(host, data) {
    var D = data.dfunit, st, dr = null, step = 0, over = false, timer = null, downAt = 0;
    host.classList.add('df');
    var B = function (id, label, cls, ic) { return '<button type="button" class="df-k ' + (cls || '') + '" data-a="' + id + '">' + (ic ? icon(ic) : '') + '<span>' + label + '</span></button>'; };
    host.innerHTML = '<div class="card"><div class="df-seg df-dr" role="group" aria-label="Explore or drill"><button type="button" class="chip-b" data-d=""><b>Explore</b><small>tap anything</small></button>' + D.drills.map(function (d) { return '<button type="button" class="chip-b" data-d="' + d.id + '"><b>' + esc(d.label) + '</b><small>' + esc(d.sub) + '</small></button>'; }).join('') + '</div>' +
      '<div class="df-coach"></div><div class="df-unit"><div class="df-face"><div class="df-scr"><div class="df-hd"><b class="df-md"></b><span class="df-hr"></span></div><div class="df-ecg"></div><div class="df-msg" aria-live="polite"></div></div>' +
      '<div class="df-modes" role="group" aria-label="Mode">' + B('off', 'Off') + B('mon', 'Monitor', '', 'dfscreen') + B('defib', 'Defib', '', 'dfbolt') + B('pace', 'Pace', '', 'dfpace') + '</div>' +
      '<div class="df-zone df-zs"><h4>Shock</h4><div class="df-row">' + B('sync', 'Sync', 'df-sy', 'dfsync') + '<div class="df-step">' + B('edn', '−') + '<output class="df-en"></output>' + B('eup', '+') + '</div>' + B('charge', 'Charge', 'df-chg') + B('shock', 'Shock', 'df-go', 'dfbolt') + '</div></div>' +
      '<div class="df-zone df-zp"><h4>Pace</h4><div class="df-row"><div class="df-step"><small>Rate</small>' + B('rdn', '−') + '<output class="df-rt"></output>' + B('rup', '+') + '</div><div class="df-step"><small>Current</small>' + B('mdn', '−') + '<output class="df-ma"></output>' + B('mup', '+') + '</div></div></div>' +
      '<div class="df-zone df-zg"><h4>Picture</h4><div class="df-row">' + B('lead', 'Lead') + B('size', 'Size') + B('print', 'Print') + '</div></div></div>' +
      '<div class="df-hands"><h4>Your hands and voice</h4><div class="df-row">' + B('clear', '“Clear!”', '', 'dftalk') + B('cpr', 'Back on the chest', '', 'dfpress') + B('femoral', 'Feel the groin pulse', '', 'dfhand') + B('neck', 'Feel the neck pulse', '', 'dfhand') + '</div><div class="df-tip" aria-live="polite"></div></div></div><p class="df-sm">' + D.note + '</p></div>';
    ['up', 'dn'].forEach(function (x) { [['e', 'Energy'], ['r', 'Pacing rate'], ['m', 'Pacing current']].forEach(function (y) { $('[data-a="' + y[0] + x + '"]', host).setAttribute('aria-label', y[1] + (x === 'up' ? ' up' : ' down')); }); });
    function drill() { return D.drills.filter(function (d) { return d.id === dr; })[0]; }
    function disarm(t) { if (timer) clearTimeout(timer); timer = null; if (st.charged) { st.charged = false; st.msg = t; } }
    function rhythm() { // what the screen shows now
      if (st.mode === 'pace' && st.r === 'chb3') return st.ma >= NEED ? ['tcp', st.rate] : st.ma > 0 ? ['tcpnc', null] : ['chb3', 34];
      return [st.r, st.hr];
    }
    function paint() {
      var on = st.mode !== 'off', q = rhythm(), hr = q[0] === 'vfib' ? '–' : q[0] === 'tcp' ? st.rate : q[0] === 'tcpnc' ? st.rate + '?' : st.hr;
      $('.df-face', host).classList.toggle('isoff', !on);
      $('.df-md', host).textContent = !on ? 'Off' : st.mode === 'mon' ? 'Monitoring' : st.mode === 'pace' ? 'Pacing ' + st.rate + ' a minute, ' + st.ma + ' mA' : (st.sync ? 'SYNC ' : 'DEFIB ') + st.energy + ' J ' + (st.charged ? 'charged' : 'chosen');
      $('.df-md', host).className = 'df-md' + (st.charged ? ' hot' : st.sync ? ' syn' : '');
      $('.df-hr', host).textContent = on ? 'Heart rate ' + hr : '';
      $('.df-ecg', host).innerHTML = on ? ecg(q[0], { rate: q[1], marks: st.sync, base: 16, label: 'Rhythm on the training unit' + (st.sync ? ', with a marker on every R wave' : '') }) : '<p>Choose a mode to switch it on.</p>';
      $('.df-ecg', host).style.setProperty('--sz', st.size);
      $('.df-msg', host).textContent = on ? st.msg : '';
      $('.df-en', host).textContent = st.energy + ' J'; $('.df-rt', host).textContent = st.rate; $('.df-ma', host).textContent = st.ma + ' mA';
      pressed($$('.df-modes .df-k', host), function (b) { return b.dataset.a === st.mode; });
      $('.df-sy', host).setAttribute('aria-pressed', st.sync ? 'true' : 'false'); $('.df-go', host).classList.toggle('hot', st.charged);
      $('.df-zs', host).classList.toggle('dim', st.mode !== 'defib'); $('.df-zp', host).classList.toggle('dim', st.mode !== 'pace');
      pressed($$('.df-dr button', host), function (b) { return b.dataset.d === (dr || ''); });
      var c = $('.df-coach', host), d = drill();
      if (!d) c.innerHTML = '<p class="df-in">Tap any control to see <b>what it does</b> and <b>when you reach for it</b>. Then try the three drills.</p>';
      else c.innerHTML = '<p class="df-who">' + d.who + '</p><ol class="df-track" aria-label="Progress">' + d.steps.map(function (x, n) { return '<li class="' + (n < step ? 'on' : n === step && !over ? 'cur' : '') + '"><span class="sr-only">Step ' + (n + 1) + (n < step ? ' done' : '') + '</span></li>'; }).join('') + '</ol>' +
        (over ? '<div class="df-end"><h3>Done.</h3><p>' + d.done + '</p><button type="button" class="btn btn-ghost df-again">' + icon('refresh') + 'Run it again</button></div>' : '<p class="df-ask">' + (step + 1) + '. ' + d.steps[step].ask + ' <button type="button" class="df-hint">Show me</button></p>');
      var h = $('.df-hint', c), g = $('.df-again', c);
      if (h) h.addEventListener('click', function () { var s = d.steps[step]; tip('info', s.hint); s.accept.forEach(function (a) { var k = $('[data-a="' + a + '"]', host); if (k) k.classList.add('look'); }); });
      if (g) g.addEventListener('click', function () { start(dr); });
    }
    function tip(sev, h) { $('.df-tip', host).innerHTML = verdict(sev, h); }
    function start(id) {
      if (timer) clearTimeout(timer); timer = null;
      dr = id || null; step = 0; over = false;
      st = Object.assign({ mode: dr ? 'off' : 'mon', r: 'nsr', hr: 80, energy: 200, sync: false, charged: false, fired: false, shocks: 0, rate: 60, ma: 0, size: 1, lead: 2, clear: false, msg: '' }, dr ? drill().start : {});
      $('.df-tip', host).innerHTML = ''; $$('.look', host).forEach(function (x) { x.classList.remove('look'); }); paint();
    }
    // the unit itself. Returns a refusal (html) when the control does nothing now.
    function act(a, quick) {
      st.fired = false; if (a !== 'shock') st.msg = '';
      if (['off', 'mon', 'defib', 'pace'].indexOf(a) >= 0) { disarm(''); st.mode = a; st.sync = false; st.clear = false; if (a === 'pace') st.ma = 0; st.msg = a === 'defib' ? 'Set to this unit’s own first dose' : a === 'pace' ? 'Current starts at zero' : ''; return; }
      if (['clear', 'cpr', 'femoral', 'neck'].indexOf(a) >= 0) { if (a === 'clear') st.clear = true; return; }
      if (st.mode === 'off') return 'The unit is off. Choose a mode first.';
      if (a === 'lead') { st.lead = st.lead % 3 + 1; st.msg = 'Lead ' + ['I', 'II', 'III'][st.lead - 1]; return; }
      if (a === 'size') { st.size = st.size >= 1.5 ? 0.6 : st.size + 0.45; st.msg = 'Picture size changed'; return; }
      if (a === 'print') { st.msg = 'Strip printed'; return; }
      if (['rup', 'rdn', 'mup', 'mdn'].indexOf(a) >= 0) {
        if (st.mode !== 'pace') return 'These work in <b>Pace</b> mode only.';
        if (a[0] === 'r') st.rate = clamp(st.rate + (a === 'rup' ? 5 : -5), 40, 120); else st.ma = clamp(st.ma + (a === 'mup' ? 10 : -10), 0, 140);
        if (st.r === 'chb3') st.msg = st.ma === 0 ? 'Not pacing yet' : st.ma >= NEED ? 'Wide beat after every spike' : 'Spikes, but no beat after them';
        return;
      }
      if (st.mode !== 'defib') return 'This works in <b>Defib</b> mode only.';
      if (a === 'eup' || a === 'edn') { var i = clamp(ENERGY.indexOf(st.energy) + (a === 'eup' ? 1 : -1), 0, ENERGY.length - 1); st.energy = ENERGY[i]; disarm('Energy changed: charge dropped. Charge again.'); return; }
      if (a === 'sync') { st.sync = !st.sync; if (st.sync && st.r === 'vfib') st.msg = 'Looking for R waves… none found'; return; }
      if (a === 'charge') { st.charged = true; st.clear = false; st.msg = 'Charged. Drops the charge by itself after 60 seconds.'; if (timer) clearTimeout(timer); timer = setTimeout(function () { disarm('60 seconds passed: charge dropped.'); paint(); }, 60000); return; }
      if (a === 'shock') {
        if (!st.charged) return 'Nothing happens. It is <b>not charged</b>.';
        if (!st.clear) return '<b>Stop.</b> Nobody has called “Clear” and looked from head to toe.';
        if (st.sync && st.r === 'vfib') return 'Nothing happens. In <b>SYNC</b> it waits for an R wave, and VF has none.';
        if (st.sync && quick) return 'You let go too early. In SYNC, <b>press and hold</b> until it fires on the next R wave.';
        var was = st.sync; st.fired = true; st.shocks++; disarm(''); st.sync = false; st.clear = false; st.msg = 'Shock given: ' + st.energy + ' J' + (was ? '. SYNC is off again.' : '');
        if (st.plan) { var n = st.plan[Math.min(st.shocks, st.plan.length) - 1]; st.r = n[0]; st.hr = n[1]; }
        else if (!was && st.r !== 'vfib') { st.r = 'nsr'; st.hr = 80; }
      }
    }
    each(host, '.df-dr button', function (b) { start(b.dataset.d); });
    $$('.df-go', host).forEach(function (b) { b.addEventListener('pointerdown', function () { downAt = Date.now(); }); });
    each(host, '.df-k', function (b, e) {
      var a = b.dataset.a, info = D.info[/^[erm](up|dn)$/.test(a) ? a[0] : a], d = drill(), s = d && !over && d.steps[step];
      $$('.look', host).forEach(function (x) { x.classList.remove('look'); });
      var mouse = e && e.detail > 0 && downAt, quick = a === 'shock' && mouse && Date.now() - downAt < 450; // keyboard users: one press is enough
      if (s && s.accept.indexOf(a) < 0) {
        // wrong control in a drill: explain, change nothing (except harmless picture controls)
        if (['lead', 'size', 'print'].indexOf(a) >= 0) { act(a); paint(); tip('info', 'Fine, but it is not the next step.'); return; }
        tip('severe', (s.no && s.no[a]) || '<b>Not yet.</b> ' + (a === 'shock' && !st.charged ? 'It is not charged, so nothing would happen.' : 'Read the screen, then the question again.')); return;
      }
      var no = act(a, quick);
      if (s && !no) {
        if (!s.test || TEST[s.test](st)) { step++; if (step >= d.steps.length) over = true; paint(); tip('normal', s.yes || 'Yes.'); return; }
        paint(); tip('info', 'Right control. Keep going.'); return;
      }
      paint();
      if (no) tip('severe', no); else if (info && !s) tip('info', '<b>' + esc(info[0]) + '.</b> ' + info[1] + ' <b>When:</b> ' + info[2]);
    });
    start('');
  }

  /* ------------------------------------------------------------ 4) what went wrong? */
  function Traps(host, data) {
    var D = data.dftraps, done = {};
    host.classList.add('df');
    host.innerHTML = '<div class="card"><div class="df-seg df-tb" role="group" aria-label="Trap">' + D.items.map(function (t, n) { return '<button type="button" class="chip-b" data-i="' + n + '"><b>' + (n + 1) + '</b><small>' + esc(t.tab) + '</small></button>'; }).join('') + '</div><div class="df-bx"></div></div>';
    function show(n) {
      var t = D.items[n], c = t.screen, bx = $('.df-bx', host);
      pressed($$('.df-tb button', host), function (b) { return +b.dataset.i === n; });
      bx.innerHTML = '<div class="df-two"><div><div class="df-scr"><div class="df-hd"><b class="df-md">' + esc(c.top) + '</b><span class="df-hr">' + esc(c.hr || '') + '</span></div>' + ecg(c.rhythm, { rate: c.rate, marks: !!c.marks, base: 16, label: 'Screen for trap ' + (n + 1) }) + '<div class="df-msg">' + esc(c.msg || '') + '</div></div><p class="df-who">' + t.who + '</p></div><div><p class="df-ask">' + esc(t.ask) + '</p><div class="df-op">' +
        t.options.map(function (o, i) { return '<button type="button" class="df-o" data-i="' + i + '">' + esc(o.text) + '</button>'; }).join('') + '</div><div class="df-fb" aria-live="polite"></div></div></div>';
      each(bx, '.df-o', function (b) {
        var o = t.options[+b.dataset.i]; if (done[n]) return; b.classList.add(o.ok ? 'yes' : 'no');
        if (o.ok) { done[n] = 1; $$('.df-tb button', host)[n].classList.add('fin'); }
        $('.df-fb', bx).innerHTML = verdict(o.ok ? 'normal' : 'severe', o.why);
      });
      done[n] = 0;
    }
    each(host, '.df-tb button', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 5) find it on yours */
  function Find(host, data) {
    var D = data.dffind, KEY = 'icu-defib-find', got = {};
    try { got = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { got = {}; }
    host.classList.add('df');
    host.innerHTML = '<div class="card"><p class="df-in">' + D.intro + '</p><div class="df-fl">' + D.items.map(function (x) { return '<button type="button" class="df-f" data-id="' + x.id + '">' + icon(x.icon) + '<span><b>' + esc(x.label) + '</b><small>' + x.text + '</small></span><i aria-hidden="true"></i></button>'; }).join('') + '</div><p class="df-cnt" aria-live="polite"></p></div>';
    function paint() {
      var n = D.items.filter(function (x) { return got[x.id]; }).length;
      pressed($$('.df-f', host), function (b) { return !!got[b.dataset.id]; });
      $('.df-cnt', host).innerHTML = n === D.items.length ? '<b>' + D.done + '</b>' : '<b>' + n + ' of ' + D.items.length + '</b> found. Your ticks stay in this browser.';
    }
    each(host, '.df-f', function (b) { got[b.dataset.id] = got[b.dataset.id] ? 0 : 1; try { localStorage.setItem(KEY, JSON.stringify(got)); } catch (e) { /* private window: ticks last until the page closes */ } paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 6) one real device, in facts */
  function Zoll(host, data) {
    var D = data.dfzoll;
    host.classList.add('df');
    host.innerHTML = '<div class="card"><p class="df-in">' + D.intro + '</p><div class="df-seg" role="group" aria-label="Topic">' + D.tabs.map(function (t, n) { return '<button type="button" class="chip-b" data-i="' + n + '">' + icon(t.icon) + '<b>' + esc(t.label) + '</b></button>'; }).join('') + '</div><div class="df-facts" aria-live="polite"></div><p class="df-sm">' + D.note + '</p></div>';
    function show(n) {
      pressed($$('.df-seg button', host), function (b) { return +b.dataset.i === n; });
      $('.df-facts', host).innerHTML = D.tabs[n].rows.map(function (r) { return '<div><strong>' + esc(r.big) + '</strong><span><b>' + esc(r.label) + '</b>' + r.text + '</span></div>'; }).join('');
    }
    each(host, '.df-seg button', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 7) quiz: a reason for every answer, and "Copy my results" */
  function Quiz(host, data) {
    var D = data.dfquiz, Q = D.items, L = 'ABCD', pool, i, ans;
    host.classList.add('df', 'quiz', 'card');
    function key(q) { for (var n = 0; n < q.options.length; n++) if (q.options[n].ok) return n; return -1; }
    function right() { return pool.filter(function (n) { return ans[n] === key(Q[n]); }).length; }
    function why(q, a) {
      var k = key(q);
      return '<ul class="df-why">' + [k].concat(q.options.map(function (o, n) { return n; }).filter(function (n) { return n !== k; })).map(function (n) {
        return '<li class="' + (n === k ? 'r' : n === a ? 'w' : '') + '"><b>' + L[n] + '</b><span>' + esc(q.options[n].why) + '</span></li>';
      }).join('') + '</ul><p class="df-pt">' + icon('star') + '<span>' + esc(q.point) + '</span></p>';
    }
    function show() {
      var q = Q[pool[i]];
      host.innerHTML = '<div class="qz-top"><span class="eyebrow">Question ' + (i + 1) + ' of ' + pool.length + '</span><span class="qz-score">' + icon('star') + '<span class="sr-only">Score </span>' + right() + '</span></div><div class="qz-bar" aria-hidden="true"><i style="width:' + (i / pool.length * 100) + '%"></i></div>' +
        '<div class="qz-tags"><span class="pill pill-l">' + esc(q.tag) + '</span></div><h3 class="qz-q" tabindex="-1">' + esc(q.q) + '</h3><div class="qz-opts" role="group" aria-label="Answer options">' +
        q.options.map(function (o, n) { return '<button type="button" class="qz-o" data-n="' + n + '"><span class="qz-l">' + L[n] + '</span><span>' + esc(o.text) + '</span></button>'; }).join('') + '</div><div class="qz-fb" aria-live="polite"></div><div class="qz-nav"></div>';
      each(host, '.qz-o', function (b) {
        if (ans[pool[i]] != null) return;
        var a = +b.dataset.n, k = key(q), last = i === pool.length - 1; ans[pool[i]] = a;
        $$('.qz-o', host).forEach(function (x) { var n = +x.dataset.n; x.setAttribute('aria-disabled', 'true'); x.classList.add('done'); if (n === k) x.classList.add('right'); else if (n === a) x.classList.add('wrong'); if (n === k || n === a) x.insertAdjacentHTML('beforeend', icon(n === k ? 'check' : 'x', 'qz-m') + '<span class="sr-only">' + (n === k ? ' (correct answer)' : ' (your answer, incorrect)') + '</span>'); });
        $('.qz-score', host).innerHTML = icon('star') + '<span class="sr-only">Score </span>' + right();
        $('.qz-fb', host).innerHTML = '<p class="fb ' + (a === k ? 'fb-ok' : 'fb-no') + '">' + icon(a === k ? 'check' : 'x') + '<b>' + (a === k ? 'Correct.' : 'Not quite. The answer is ' + L[k] + '.') + '</b></p>' + why(q, a);
        $('.qz-nav', host).innerHTML = '<button type="button" class="btn qz-next">' + (last ? 'See my score' : 'Next question') + icon('right') + '</button>';
        $('.qz-next', host).addEventListener('click', function () { if (last) end(); else { i++; show(); $('.qz-q', host).focus(); } });
      });
    }
    function text() {
      var r = right(), out = [D.title, 'Score: ' + r + ' of ' + pool.length + ' (' + Math.round(100 * r / pool.length) + '%)', ''];
      pool.forEach(function (n) {
        var q = Q[n], a = ans[n], k = key(q), ok = a === k;
        out.push((n + 1) + '. ' + q.tag + ': ' + (ok ? 'correct (' + L[k] + ')' : 'MISSED'));
        if (!ok) out.push('   ' + q.q, '   My answer: ' + L[a] + '. ' + q.options[a].text, '   Correct: ' + L[k] + '. ' + q.options[k].text, '   Why: ' + q.options[k].why);
      });
      return out.join('\n');
    }
    function end() {
      var r = right(), missed = pool.filter(function (n) { return ans[n] !== key(Q[n]); }), t = text();
      host.innerHTML = '<div class="df-end"><h3 class="qz-result" tabindex="-1">' + r + ' of ' + pool.length + ' correct</h3><p>' + (missed.length ? 'Read the ones you missed, then try them again.' : 'Every one right. Now find each control on your own unit.') + '</p><div class="qz-end-b"><button type="button" class="btn df-copy">' + icon('dfcopy') + '<span>Copy my results</span></button><button type="button" class="btn btn-ghost df-all">' + icon('refresh') + 'Start over</button>' + (missed.length ? '<button type="button" class="btn btn-ghost df-mis">' + icon('target') + 'Only the missed (' + missed.length + ')</button>' : '') + '</div><p class="df-cp" role="status"></p><textarea class="df-tx" rows="8" readonly hidden aria-label="Your results as text"></textarea></div>' +
        missed.map(function (n) { var q = Q[n]; return '<div class="df-ms"><h4>' + (n + 1) + '. ' + esc(q.q) + '</h4><p>Your answer: <b>' + L[ans[n]] + '.</b> ' + esc(q.options[ans[n]].text) + '</p>' + why(q, ans[n]) + '</div>'; }).join('');
      function show2() { var x = $('.df-tx', host); x.hidden = false; x.value = t; x.focus(); x.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } say(ok ? 'Copied. Paste it anywhere.' : 'Select the text below and copy it.'); }
      function say(m) { $('.df-cp', host).textContent = m; }
      $('.df-copy', host).addEventListener('click', function () { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { say('Copied. Paste it anywhere.'); }, show2); else show2(); });
      $('.df-all', host).addEventListener('click', function () { go(all()); });
      var m = $('.df-mis', host); if (m) m.addEventListener('click', function () { go(missed); });
      $('.qz-result', host).focus();
    }
    function all() { return Q.map(function (q, n) { return n; }); }
    function go(p) { pool = p; i = 0; ans = {}; show(); }
    go(all());
  }

  S.register('dfmode', Mode, 'dfmode'); S.register('dfpads', Pads, 'dfpads'); S.register('dfunit', Unit, 'dfunit'); S.register('dftraps', Traps, 'dftraps');
  S.register('dffind', Find, 'dffind'); S.register('dfzoll', Zoll, 'dfzoll'); S.register('dfquiz', Quiz, 'dfquiz');
  window.DefibUI = { TEST: TEST };
})();
