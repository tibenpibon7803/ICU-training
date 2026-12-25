/*!
 * RSeriesUI — add-on component for ShockUI: a free-play practice model of a ZOLL R Series with ICU scenarios (modules/skills/rapid-response.html, part 6).
 * Pure vanilla JS, no dependencies, offline. Load after shock.js, cardio/cardio.js and defib.js (icons, .df styles). Styles: rseries.css. Content: rseries-data.js.
 * The panel is an original, simplified drawing in HTML and CSS. No maker's artwork, screen picture, photo or logo was traced or copied. Behaviour follows the maker's guides (see rseries-data.js).
 *
 * DATA   rsunit { intro (html), credit (html), limits (html), info:{<control>: [name, what (html), when (html)]}, rhythms:[{id, label, rate, pulse}],
 *          scenarios:[{ id, label, sub, icon, who (html), order (html), start:{state}, vit:[[label, value, bad?]], goals:[{id, text, why (html)}], fact (html),
 *                       can?(action, st, api) -> html (blocks the action) , on(event, st, api), hint(st) -> [html, [actions]] }] }
 * EVENTS {t:'mode'|'energy'|'sync'|'ready'|'dropped'|'shock'|'silent'|'blocked'|'analyze'|'pace'|'four1'|'hand', a?, J?, sync?, was?}
 * API    say(sev, html) · ok(goal) · miss(goal) · vit([...]) · wait(label, fn) · harm(html) · log(text) · end()
 * PUBLIC window.RSeriesUI = { ENERGY }
 */
(function () {
  'use strict';
  var S = window.ShockUI, CU = window.CardioUI;
  if (!S || !S.register || !CU || !CU.rhythm) { if (window.console) console.error('RSeriesUI: load shock.js and cardio.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, icon = S.icon, RH = CU.rhythm;
  var ENERGY = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 30, 50, 75, 100, 120, 150, 200], SIZE = [0.5, 1, 1.5, 2, 3], LEADS = ['PADS', 'I', 'II', 'III'];
  var HAND = ['clear', 'cpr', 'groin', 'neck', 'pads', 'cable'];

  function verdict(sev, html) { return '<div class="df-v" style="' + U.sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function mmss(ms) { var s = Math.floor(ms / 1000); return ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2); }
  function paced(rate, own, cap) { // her own slow beats plus spikes; with cap, a wide beat follows each spike
    var b = RH.sched('chb3', own), tc = RH.sched('tcp', 70), q = tc.ev.filter(function (e) { return e.k === 'q'; })[0], sp = tc.ev.filter(function (e) { return e.k === 's'; })[0];
    var gap = 60 / rate, n = Math.max(1, Math.round(b.P / gap)), at = [], ev, i; gap = b.P / n;
    for (i = 0; i < n; i++) at.push(0.25 + i * gap);
    ev = b.ev.filter(function (e) { return !cap || e.k !== 'q' || !at.some(function (t) { var d = e.t - t; return d > -0.35 && d < 0.75; }); });
    at.forEach(function (t) { ev.push(Object.assign({}, sp, { t: t })); if (cap) ev.push(Object.assign({}, q, { t: t + 0.03 })); });
    return Object.assign({}, b, { ev: ev.sort(function (x, y) { return x.t - y.t; }) });
  }

  function Unit(host, data) {
    var D = data.rsunit, st, sc = null, res = {}, got, log, t0, over, waitFn, snap, timer = null, busy = null, key = '', results = {};
    host.classList.add('df', 'rz');
    function B(a, label, cls, extra) { return '<button type="button" class="rz-b ' + (cls || '') + '" data-a="' + a + '"' + (extra || '') + '>' + label + '</button>'; }
    host.innerHTML = '<div class="card"><p class="df-in">' + D.intro + '</p>' +
      '<div class="df-seg rz-pick" role="group" aria-label="Free play or a scenario"><button type="button" class="chip-b" data-s=""><b>Free play</b><small>touch everything</small></button>' + D.scenarios.map(function (x, n) { return '<button type="button" class="chip-b" data-s="' + x.id + '"><b>' + (n + 1) + '. ' + esc(x.label) + '</b><small>' + esc(x.sub) + '</small></button>'; }).join('') + '</div>' +
      '<div class="rz-case" tabindex="-1"></div>' +
      '<div class="rz-dev" role="group" aria-label="Practice model of a ZOLL R Series front panel">' +
        '<div class="rz-top"><span>Practice model</span><span class="rz-rdy"><i></i>AC <i></i>Battery <b aria-label="Code Readiness: ready">✓</b></span></div>' +
        '<div class="rz-left"><div class="rz-scr"><div class="rz-l1"><span class="rz-clock">00:00</span><b class="rz-mode"></b><span class="rz-hr"></span></div><div class="rz-l2"><span class="rz-lead"></span><span class="rz-cnt"></span></div><div class="rz-ecg"></div><div class="rz-msg" aria-live="polite"></div><div class="rz-sl" aria-hidden="true"></div></div>' +
          '<div class="rz-soft">' + [0, 1, 2, 3, 4, 5].map(function (i) { return B('k' + i, '<i></i>', 'rz-k'); }).join('') + '</div>' +
          '<div class="rz-row">' + B('lead', 'LEAD') + B('size', 'SIZE') + B('alarm', 'ALARM<br>SUSPEND') + B('rec', 'RECORDER') + '</div></div>' +
        '<div class="rz-right"><div class="rz-en"><small>ENERGY SELECT</small><div>' + B('eup', '▲', '', ' aria-label="Energy up"') + B('edn', '▼', '', ' aria-label="Energy down"') + '</div></div>' +
          '<div class="rz-ac">' + B('analyze', 'ANALYZE') + '<span class="rz-n" aria-hidden="true">2</span>' + B('charge', 'CHARGE', 'rz-chg') + '</div>' +
          '<div class="rz-sh"><span class="rz-n" aria-hidden="true">3</span>' + B('shock', 'SHOCK<small>press and hold</small>', 'rz-go') + '</div>' +
          '<div class="rz-dial" role="group" aria-label="Mode Selector"><span class="rz-n" aria-hidden="true">1</span><span class="rz-knob" aria-hidden="true"><i></i></span>' + B('OFF', 'OFF', 'rz-m m-off') + B('DEFIB', 'DEFIB', 'rz-m m-def') + B('PACER', 'PACER', 'rz-m m-pac') + B('MONITOR', 'MONITOR', 'rz-m m-mon') + '</div></div>' +
        '<div class="rz-pace"><b>PACER</b><div class="rz-kn"><small>OUTPUT mA</small><div>' + B('mdn', '−', '', ' aria-label="Pacer output down 2 milliamps"') + '<output class="rz-ma"></output>' + B('mup', '+', '', ' aria-label="Pacer output up 2 milliamps"') + '</div></div><div class="rz-kn"><small>RATE ppm</small><div>' + B('rdn', '−', '', ' aria-label="Pacer rate down 2"') + '<output class="rz-rt"></output>' + B('rup', '+', '', ' aria-label="Pacer rate up 2"') + '</div></div>' + B('four1', '4:1<small>hold</small>', 'rz-41') + '</div>' +
      '</div>' +
      '<div class="df-hands rz-hands"><h4>Your hands and voice</h4><div class="df-row">' + [['clear', '“Clear!”', 'dftalk'], ['cpr', 'Back on the chest', 'dfpress'], ['groin', 'Feel the groin pulse', 'dfhand'], ['neck', 'Feel the neck pulse', 'dfhand'], ['pads', 'Check the pads', 'dfpad'], ['cable', 'Check the cable', 'dfplug']].map(function (x) { return '<button type="button" class="df-k" data-a="' + x[0] + '">' + icon(x[2]) + '<span>' + x[1] + '</span></button>'; }).join('') + '</div></div>' +
      '<div class="rz-dock"><div class="rz-echo" aria-hidden="true"></div><div class="rz-tip" aria-live="polite"></div></div><div class="rz-all"></div><p class="rz-credit">' + D.credit + '</p><p class="df-sm">' + D.limits + '</p></div>';
    var el = {}; ['case', 'clock', 'mode', 'hr', 'lead', 'cnt', 'ecg', 'msg', 'sl', 'ma', 'rt', 'tip', 'all', 'dev', 'echo'].forEach(function (k) { el[k] = $('.rz-' + k, host); });
    function btn(a) { return $('[data-a="' + a + '"]', host); }
    function tip(sev, h) { el.tip.innerHTML = h ? verdict(sev, h) : ''; }
    function soft() { return st.mode === 'OFF' ? ['', '', '', '', '', ''] : ['Options', 'Param', 'Code Marker', st.charged || st.charging ? 'DISARM' : 'Report Data', 'Alarms', st.mode === 'DEFIB' ? 'Sync On/Off' : st.mode === 'PACER' ? 'Async Pacing' : '']; }

    /* ---------- picture ---------- */
    function trace() { // [rhythm or schedule, rate, key]
      if (st.lead === 0 && !st.contact) return ['asystole', null, 'flat'];
      if (st.mode === 'PACER' && st.ma > 0 && st.own) {
        var cap = st.ma >= st.thr;
        if (st.four1) return [paced(st.rate / 4, st.hr, cap), null, 'q' + st.rate + cap];
        return cap ? ['tcp', st.rate, 'c' + st.rate] : [paced(st.rate, st.hr, false), null, 'n' + st.rate];
      }
      return [st.r, st.hr, st.r + st.hr];
    }
    function paint() {
      var on = st.mode !== 'OFF', q = trace(), poor = st.poor && st.poor.indexOf(st.lead) >= 0, gain = SIZE[st.size] * (st.amp || 1) * (poor ? 0.45 : 1), sync = st.sync && st.mode === 'DEFIB', sk = soft();
      el.dev.classList.toggle('isoff', !on);
      $('.rz-knob', host).style.setProperty('--a', { OFF: 0, DEFIB: 62, PACER: 118, MONITOR: 240 }[st.mode] + 'deg');
      el.echo.innerHTML = on ? '<b class="' + (st.charged ? 'hot' : sync ? 'syn' : '') + '"></b><span></span>' : '<b>OFF</b>';
      ['OFF', 'DEFIB', 'PACER', 'MONITOR'].forEach(function (m) { btn(m).setAttribute('aria-pressed', st.mode === m ? 'true' : 'false'); });
      el.mode.textContent = !on ? '' : st.mode === 'MONITOR' ? 'MONITOR' : st.mode === 'PACER' ? 'PACE ' + st.ma + ' mA ' + st.rate + ' PPM' : (sync ? 'SYNC ' : 'DEFIB ') + st.energy + 'J ' + (st.charging ? 'CHARGING' : st.charged ? 'READY' : 'SEL.');
      if (on) { $('b', el.echo).textContent = el.mode.textContent; $('span', el.echo).textContent = !st.contact && st.mode !== 'MONITOR' ? 'CHECK PADS' : LEADS[st.lead]; }
      el.mode.className = 'rz-mode' + (st.charged ? ' hot' : sync ? ' syn' : '');
      el.hr.textContent = !on || st.mode === 'PACER' ? '' : '♥ ' + (st.r === 'vfib' || q[2] === 'flat' || !st.hr ? '---' : st.hr);
      el.lead.textContent = on ? LEADS[st.lead] + '  x' + SIZE[st.size] + (st.alarm ? '' : '  alarms off') : '';
      el.cnt.textContent = on && st.shocks ? 'SHOCKS: ' + st.shocks : '';
      var k = [on, q[2], sync, poor].join('|');
      if (k !== key) {
        key = k; var n = 0;
        el.ecg.innerHTML = !on ? '<p>Off. Turn the Mode Selector.</p>' : RH.strip(q[0], { rate: q[1], anim: true, sec: window.innerWidth < 600 ? 4 : 6, h: 26, base: 16, marks: sync, cls: 'rz-s', label: 'Rhythm on the practice model' + (sync ? poor ? ', sync markers missing on many beats' : ', a sync marker above every R wave' : '') }).replace(/<path class="rs-mk"[^>]*>/g, function (m) { return poor && n++ % 3 ? '' : m; });
      }
      el.ecg.style.setProperty('--sz', q[2] === 'flat' ? 1 : gain);
      var bad = !st.contact && on && st.mode !== 'MONITOR' ? 'CHECK PADS / POOR PAD CONTACT' : '';
      el.msg.innerHTML = on ? (bad ? '<b class="rz-bad">' + bad + '</b> ' : '') + esc(st.msg) : '';
      el.sl.innerHTML = sk.map(function (x) { return '<span' + (x === 'DISARM' || (x === 'Sync On/Off' && sync) ? ' class="hi"' : '') + '>' + esc(x) + '</span>'; }).join('');
      sk.forEach(function (x, i) { var b = btn('k' + i); b.setAttribute('aria-label', x ? 'Softkey: ' + x : 'Softkey, no function now'); });
      el.ma.textContent = st.ma; el.rt.textContent = st.rate;
      btn('shock').classList.toggle('hot', st.charged);
      btn('cpr').setAttribute('aria-pressed', st.cpr ? 'true' : 'false'); btn('clear').setAttribute('aria-pressed', st.clear ? 'true' : 'false');
      $('span', btn('cpr')).textContent = st.cpr ? 'Compressions running' : 'Back on the chest';
      $$('.rz-pick button', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.s === (sc ? sc.id : '') ? 'true' : 'false'); b.classList.toggle('fin', !!results[b.dataset.s]); });
      vitals();
    }
    function vitals() {
      var v = $('.rz-vit', host); if (!v) return;
      v.innerHTML = st.vit.map(function (x) { return '<span' + (x[2] ? ' class="bad"' : '') + '><small>' + esc(x[0]) + '</small><b>' + esc(x[1]) + '</b></span>'; }).join('');
    }

    /* ---------- scenario ---------- */
    var api = {
      say: tip,
      ok: function (id) { if (!got[id]) got[id] = 'ok'; else if (got[id] === 'miss') got[id] = 'late'; },
      miss: function (id) { if (got[id] !== 'ok') got[id] = 'miss'; },
      vit: function (v) { st.vit = v; }, log: note,
      wait: function (label, fn) { waitFn = fn; var w = $('.rz-wait', host); w.innerHTML = '<button type="button" class="btn">' + esc(label) + icon('right') + '</button>'; $('button', w).addEventListener('click', function () { var f = waitFn; waitFn = null; w.innerHTML = ''; if (f) f(); paint(); }); },
      harm: function (h) {
        var keep = snap; stop(); over = true;
        el.tip.innerHTML = verdict('severe', h) + '<button type="button" class="btn rz-back">' + icon('refresh') + 'Go back one step</button>';
        $('.rz-back', host).addEventListener('click', function () { st = keep; over = false; key = ''; tip('info', 'Back to just before that shock. Read the top line first.'); note('Went back one step'); paint(); $('.rz-case', host).focus(); });
      },
      end: function () { stop(); over = true; finish(); }
    };
    function note(t) { log.push([Date.now() - t0, t]); }
    function stop() { if (timer) clearTimeout(timer); if (busy) clearTimeout(busy); timer = busy = null; if (st) st.charging = false; }
    function emit(t, o) { if (sc && !over) sc.on(Object.assign({ t: t }, o || {}), st, api); }
    function freeHead() {
      el.case.innerHTML = '<div class="rz-free"><p class="df-in"><b>Free play.</b> Touch any control to see what it does. Choose what the monitor shows:</p><div class="rz-rh" role="group" aria-label="Rhythm">' + D.rhythms.map(function (r) { return '<button type="button" class="chip-b" data-r="' + r.id + '">' + esc(r.label) + '</button>'; }).join('') + '</div></div>';
      $$('.rz-rh button', host).forEach(function (b) { b.addEventListener('click', function () { var r = D.rhythms.filter(function (x) { return x.id === b.dataset.r; })[0]; stop(); st.charged = false; st.r = r.id; st.hr = r.rate; st.own = !!r.own; st.arrest = !r.pulse; st.cpr = false; st.msg = ''; mark(); tip('info', r.text); paint(); }); });
      function mark() { $$('.rz-rh button', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.r === st.r ? 'true' : 'false'); }); }
      mark();
    }
    function caseHead() {
      el.case.innerHTML = '<div class="rz-cs"><div><p class="df-who">' + sc.who + '</p><p class="rz-ord">' + icon('dftalk') + '<span>' + sc.order + '</span></p></div><div class="df-vit rz-vit"></div><div class="rz-act"><button type="button" class="btn btn-ghost rz-hint">Show me the next step</button><button type="button" class="btn btn-ghost rz-re">' + icon('refresh') + 'Start over</button><span class="rz-wait"></span></div></div>';
      $('.rz-re', host).addEventListener('click', function () { start(sc.id); });
      $('.rz-hint', host).addEventListener('click', function () {
        if (over) return; var h = sc.hint(st); if (waitFn) h = ['Nothing on the machine now. Tap the blue button under the patient.', []];
        tip('info', h[0]); note('Asked for a hint'); st.hints++; h[1].forEach(function (a) { var b = btn(a); if (b) b.classList.add('look'); });
      });
    }
    function start(id) {
      stop(); sc = id ? D.scenarios.filter(function (x) { return x.id === id; })[0] : null;
      st = Object.assign({ mode: 'MONITOR', r: 'nsr', hr: 78, energy: 120, manual: false, sync: false, charged: false, charging: false, shocks: 0, rate: 70, ma: 0, thr: 62, own: false, lead: 2, size: 1, amp: 1, poor: null, contact: true, cpr: false, clear: false, arrest: false, alarm: true, four1: false, msg: '', ph: 0, hints: 0, offAt: 0, vit: [] }, sc ? JSON.parse(JSON.stringify(sc.start)) : {});
      got = {}; log = []; t0 = Date.now(); over = false; waitFn = null; key = ''; host.classList.remove('rz-fin');
      if (sc) { st.vit = sc.vit.slice(); caseHead(); } else freeHead();
      tip(); $$('.look', host).forEach(function (x) { x.classList.remove('look'); }); paint(); all();
    }
    function finish() {
      var n = sc.goals.filter(function (g) { return got[g.id] === 'ok'; }).length, i = D.scenarios.indexOf(sc), nx = D.scenarios[i + 1];
      results[sc.id] = { n: n, of: sc.goals.length, hints: st.hints, time: mmss(Date.now() - t0), miss: sc.goals.filter(function (g) { return got[g.id] !== 'ok'; }) };
      var end = document.createElement('div'); end.className = 'df-end rz-end';
      end.innerHTML = '<h3 tabindex="-1">' + n + ' of ' + sc.goals.length + ' right the first time</h3><ul class="rz-goals">' + sc.goals.map(function (g) { var ok = got[g.id] === 'ok'; return '<li class="' + (ok ? 'r' : 'w') + '">' + icon(ok ? 'check' : 'x') + '<span><b>' + esc(g.text) + '</b>' + (ok ? '' : '<em> Practice this one.</em>') + '<br>' + g.why + '</span></li>'; }).join('') + '</ul><p>' + icon('star') + ' ' + sc.fact + '</p><details><summary>Your event record</summary><ol class="rz-log">' + log.map(function (x) { return '<li><b>' + mmss(x[0]) + '</b> ' + esc(x[1]) + '</li>'; }).join('') + '</ol></details><div class="qz-end-b">' + (nx ? '<button type="button" class="btn rz-nx">Next: ' + esc(nx.label) + icon('right') + '</button>' : '') + '<button type="button" class="btn btn-ghost rz-ag">' + icon('refresh') + 'Run it again</button></div>';
      tip('normal', '<b>Scenario done.</b> Your debrief is above the machine.');
      el.case.appendChild(end);
      if (nx) $('.rz-nx', end).addEventListener('click', function () { start(nx.id); el.case.focus(); });
      $('.rz-ag', end).addEventListener('click', function () { start(sc.id); el.case.focus(); });
      host.classList.add('rz-fin'); all(); $('h3', end).focus();
    }
    function text() {
      var out = ['ICU Training · ZOLL R Series scenarios', ''];
      D.scenarios.forEach(function (x, i) { var r = results[x.id]; out.push((i + 1) + '. ' + x.label + ': ' + (r ? r.n + ' of ' + r.of + ' right the first time, ' + r.time + (r.hints ? ', hints used: ' + r.hints : '') : 'not done yet')); if (r) r.miss.forEach(function (g) { out.push('   MISSED: ' + g.text, '   Why: ' + g.why.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<')); }); });
      return out.join('\n');
    }
    function all() {
      var n = Object.keys(results).length; if (!n) { el.all.innerHTML = ''; return; }
      el.all.innerHTML = '<b>' + n + ' of ' + D.scenarios.length + ' scenarios done</b><button type="button" class="btn rz-copy">' + icon('dfcopy') + '<span>Copy my results</span></button><span class="rz-cp" role="status"></span><textarea class="df-tx" rows="7" readonly hidden aria-label="Your results as text"></textarea>';
      $('.rz-copy', host).addEventListener('click', function () {
        var t = text(), say = function (m) { $('.rz-cp', host).textContent = m; };
        function manual() { var x = $('.rz-all .df-tx', host), ok = false; x.hidden = false; x.value = t; x.focus(); x.select(); try { ok = document.execCommand('copy'); } catch (e) { ok = false; } say(ok ? 'Copied. Paste it anywhere.' : 'Select the text below and copy it.'); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { say('Copied. Paste it anywhere.'); }, manual); else manual();
      });
    }

    /* ---------- the machine. Returns html when the control does nothing now ---------- */
    function drop(why) { var was = st.charged || st.charging; stop(); st.charged = false; if (was) { note(why); } return was; }
    function setMode(m) {
      var was = st.mode; if (was === m) return;
      if (drop('Charge dropped: mode changed')) { st.mode = m; emit('dropped', { a: m }); }
      if (was === 'OFF' && st.offAt && Date.now() - st.offAt > 10000) { st.ma = 0; st.rate = 70; st.energy = 120; st.manual = false; }
      if (was === 'OFF' && m !== 'OFF') st.lead = 0;
      if (m === 'OFF') st.offAt = Date.now();
      if (m === 'PACER' && st.lead === 0) st.lead = 2;
      st.mode = m; st.sync = false; st.clear = false; st.four1 = false; st.msg = ''; note('Mode Selector: ' + m); emit('mode', { a: m, was: was });
    }
    function machine(a, held) {
      if (['OFF', 'MONITOR', 'DEFIB', 'PACER'].indexOf(a) >= 0) { setMode(a); return; }
      if (HAND.indexOf(a) >= 0) return hand(a);
      if (st.mode === 'OFF') return 'The unit is off. Start with the <b>Mode Selector</b>.';
      st.msg = '';
      if (a === 'lead') { st.lead = (st.lead + 1) % LEADS.length; emit('lead'); return; }
      if (a === 'size') { st.size = (st.size + 1) % SIZE.length; emit('size'); return; }
      if (a === 'alarm') { st.alarm = !st.alarm; return; }
      if (a === 'rec') { st.msg = 'Strip printed'; note('Strip printed'); emit('strip'); return; }
      if (a[0] === 'k') {
        var l = soft()[+a[1]];
        if (l === 'DISARM') { drop('DISARM pressed'); st.msg = ''; emit('dropped', { a: 'DISARM' }); return; }
        if (l === 'Sync On/Off') {
          var c = st.charged || st.charging; if (c) drop('Charge dropped: SYNC changed');
          st.sync = !st.sync; note('SYNC ' + (st.sync ? 'on' : 'off')); if (st.sync && st.r === 'vfib') st.msg = 'No R wave to mark'; emit('sync', { was: c }); return;
        }
        if (l === 'Code Marker') { st.msg = 'Event marked with the time'; note('Code marker'); }
        return l ? undefined : 'No label above this key now, so it does nothing.';
      }
      if (/^[mr](up|dn)$/.test(a)) {
        if (st.mode !== 'PACER') return 'These knobs work in <b>PACER</b> mode only.';
        var d = /up$/.test(a) ? 2 : -2, cap = st.ma >= st.thr; if (a[0] === 'm') st.ma = clamp(st.ma + d, 0, 140); else st.rate = clamp(st.rate + d, 30, 180);
        emit('pace', { a: a, was: cap }); return;
      }
      if (a === 'four1') return st.mode === 'PACER' ? undefined : '4:1 works in <b>PACER</b> mode only.';
      if (st.mode !== 'DEFIB') return 'This works in <b>DEFIB</b> mode only. Turn the Mode Selector.';
      if (a === 'eup' || a === 'edn') {
        var i = ENERGY.indexOf(st.energy) + (a === 'eup' ? 1 : -1);
        if (i >= ENERGY.length) { emit('energy', { a: a, top: 1 }); return '<b>200 J is the top</b> of this unit.'; }
        if (i < 0) return '1 J is the lowest.';
        st.energy = ENERGY[i]; st.manual = true; var w = drop('Charge dropped: energy changed'); if (w) st.msg = 'Charge dropped. Press CHARGE again.'; emit('energy', { a: a, was: w }); return;
      }
      if (a === 'analyze') {
        if (st.sync) { st.msg = 'REMOVE SYNC'; emit('analyze', { a: 'sync' }); return 'ANALYZE is blocked while SYNC is on.'; }
        if (st.lead !== 0) return 'ANALYZE reads through the pads only. Press LEAD until the screen says <b>PADS</b>.';
        if (!st.contact) return 'No clean signal through the pads. Fix the pads first.';
        if (st.cpr) return 'Someone is moving the chest. <b>Hands off</b> while it reads: say “Clear!” first.';
        st.msg = 'Reading the rhythm. Nobody touches the patient.'; if (busy) clearTimeout(busy);
        busy = setTimeout(function () { var sh = st.r === 'vfib' || (st.r === 'vtm' && st.hr > 150); st.msg = sh ? 'SHOCK ADVISED / PRESS CHARGE' : 'NO SHOCK ADV.'; note('ANALYZE: ' + st.msg); emit('analyze', { a: sh ? 'yes' : 'no' }); paint(); }, 2200); return;
      }
      if (a === 'charge') {
        if (st.charged || st.charging) return 'It is already charged or charging. Read the top line.';
        st.charging = true; st.clear = false; note('CHARGE at ' + st.energy + ' J' + (st.sync ? ', SYNC on' : '')); emit('charge');
        busy = setTimeout(function () {
          st.charging = false; st.charged = true; st.msg = 'PRESS SHOCK'; emit('ready');
          if (!st.free60) timer = setTimeout(function () { if (!st.charged) return; drop('Charge dropped by itself after 60 seconds'); st.msg = '60 seconds passed. Not charged any more.'; emit('dropped', { a: 'time' }); paint(); }, 60000);
          paint();
        }, 1300); return;
      }
      if (a === 'shock') {
        if (!st.charged) { emit('silent'); return 'Nothing happens. The button is dark: it is <b>not charged</b>.'; }
        if (!st.contact) { emit('blocked'); return '<b>No shock comes out.</b> The pads do not touch well enough, so the unit blocks it.'; }
        if (!st.clear) { emit('touch'); return '<b>Stop.</b> Nobody has called “Clear” and looked from head to toe.'; }
        if (!held) return 'You let go too early. <b>Press and hold</b> until the energy is delivered.';
        if (st.sync && st.r === 'vfib') { emit('silent', { a: 'vf' }); return 'You hold it, and nothing comes. In <b>SYNC</b> it waits for an R wave, and VF has none.'; }
        snap = JSON.parse(JSON.stringify(st));
        var J = st.energy, sy = st.sync, r = st.r; stop(); st.charged = false; st.sync = false; st.clear = false; st.shocks++; st.msg = J + 'J DELIVERED'; note(J + ' J delivered' + (sy ? ', timed to the R wave' : ''));
        if (!sy && !st.manual && st.shocks < 3) { st.energy = st.shocks === 1 ? 150 : 200; st.msg += '. ENERGY INCREMENTED'; }
        if (!sc) { if (r === 'vfib' || sy) { st.r = 'nsr'; st.hr = 84; st.arrest = false; tip('normal', sy ? '<b>Timed shock given.</b> Now read the top line: it says DEFIB. SYNC switched itself off.' : '<b>Shock given.</b> Next in real life: straight back on the chest.'); } else if (r !== 'asystole' && r !== 'pea') { st.r = 'vfib'; st.hr = null; st.arrest = true; tip('severe', 'There was a pulse and SYNC was off. This time the shock hit a T wave: <b>VF</b>.'); } else tip('severe', 'A shock does not help here. This needs compressions and epinephrine.'); return ''; }
        emit('shock', { J: J, sync: sy, was: r }); return '';
      }
    }
    function hand(a) {
      if (a === 'clear') {
        if (st.arrest && !st.charged) { emit('early'); return st.charging ? '<b>Too early.</b> It is still charging. Hands stay on the chest until it says READY.' : '<b>Too early.</b> Nothing is loaded, and the chest just went quiet for no reason.'; }
        st.clear = true; st.cpr = false; note('“Clear!”'); emit('hand', { a: a }); if (!sc) tip('normal', '<b>“Clear!”</b> Head to toe: nobody on the patient, the bed or the cables. You count too.'); return '';
      }
      if (a === 'cpr') { if (st.cpr) return ''; if (!st.arrest) { emit('hand', { a: a }); return 'There is a pulse. No compressions now.'; } st.cpr = true; st.clear = false; note('Compressions restarted'); emit('hand', { a: a }); if (!sc) tip('normal', '<b>Hands back on the chest.</b>'); return ''; }
      if (sc) { emit('hand', { a: a }); return ''; }
      tip('info', '<b>' + esc(D.info[a][0]) + '.</b> ' + D.info[a][1]); return '';
    }

    /* ---------- press ---------- */
    function go(a, held) {
      if (over) { if (sc) tip('info', $('.rz-end', host) ? 'This one is finished. Run it again or take the next.' : 'Go back one step first.'); return; }
      if (waitFn && a !== 'rec') { tip('info', 'First tap the blue button under the patient.'); return; }
      $$('.look', host).forEach(function (x) { x.classList.remove('look'); });
      var label = a[0] === 'k' && a.length === 2 ? soft()[+a[1]] : '', stopIt = sc && sc.can && sc.can(label || a, st, api);
      if (stopIt) { tip('severe', stopIt); paint(); return; }
      var before = el.tip.innerHTML, no = machine(a, held); paint();
      if (no) { if (el.tip.innerHTML === before || !sc) tip('severe', no); else el.tip.insertAdjacentHTML('afterbegin', verdict('severe', no)); return; }
      if (sc || no === '') return;
      var k = label || (/^[emr](up|dn)$/.test(a) ? a[0] : a), i = D.info[k]; if (i) tip('info', '<b>' + esc(i[0]) + '.</b> ' + i[1] + ' <b>When:</b> ' + i[2]);
    }
    $$('.rz-b, .rz-hands .df-k', host).forEach(function (b) {
      var a = b.dataset.a, rep = /^[emr](up|dn)$/.test(a), h = null, used = false;
      function let_() { if (h) { clearTimeout(h); clearInterval(h); h = null; } if (a === 'four1' && st.four1) { st.four1 = false; paint(); } }
      b.addEventListener('pointerdown', function (e) {
        if (e.button) return; used = false; let_();
        if (a === 'shock') { b.classList.add('down'); h = setTimeout(function () { h = null; used = true; b.classList.remove('down'); go(a, true); }, st.sync ? 900 : 450); }
        else if (a === 'four1') { if (st.mode === 'PACER' && !over && !waitFn) { st.four1 = true; used = true; paint(); if (!sc) go(a); emit('four1'); paint(); } }
        else if (rep && a[0] !== 'e') h = setTimeout(function () { used = true; h = setInterval(function () { if (over || waitFn) { let_(); return; } go(a); }, 85); }, 380);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { b.addEventListener(t, function () { b.classList.remove('down'); let_(); }); });
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      b.addEventListener('click', function (e) {
        if (used) { used = false; return; }
        if (a === 'four1' && st.mode === 'PACER' && !over && !waitFn) { st.four1 = true; if (!sc) go(a); emit('four1'); paint(); setTimeout(function () { st.four1 = false; paint(); }, 4000); return; }
        go(a, e.detail === 0); // keyboard and screen readers: one press counts as holding
      });
    });
    $$('.rz-pick button', host).forEach(function (b) { b.addEventListener('click', function () { start(b.dataset.s); }); });
    setInterval(function () { if (!over && st.mode !== 'OFF') el.clock.textContent = mmss(Date.now() - t0); }, 1000);
    start('');
  }

  S.register('rsunit', Unit, 'rsunit');
  window.RSeriesUI = { ENERGY: ENERGY };
})();
