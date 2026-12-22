/*!
 * SbarUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/sbar-handoff.html.
 * Pure vanilla JS, no dependencies, offline, no sound. All drawings are original.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lesson.css + sbar.css, then site/curriculum.js, site/site.js, shock/shock.js,
 *   cardio/cardio.js, lesson/lesson.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ...
 *
 * DATA FORMAT  (? = optional)
 *   sbready  { items:[{id, icon, label, text (html)}], ready (html), crash (html) }
 *   sbbuild  { patients:[{id, icon, label, who, vit:[[label, value, bad?]], facts:[{t, b:'S'|'B'|'A'|'R'|'X', also?:['S'..], w (hint after a wrong bin)}],
 *              good:{S,B,A,R (html)}, bad:{text, flaws:[text]}, back (html: what to do after the call)}] }
 *   sbgame   { rounds:[{tag, who, said (html), line? 'bad' (noisy line), ask, opts:[{t, ok?, why (html)}], tip (html)}], end (html) }   ('sbgame@key' for more games)
 *   sbsort   { title, yes, no, items:[{t, y:true|false, why (html)}], foot (html) }      ('sbsort@key')
 *   sbroom   { spots:[{id, label, said, bad?:true, fix (html)}], end (html) }           ids are fixed: see ROOM below
 *   sbladder { scene (html), rungs:[{k (badge), label, say, note (html)}] from bottom to top, now (html), chain:[{icon, label}], chainNote (html) }
 *   sbcards  { title, letters? (big letters), tabs:[{k, label, icon?, head, rows:[[icon, html]], say?}], foot? (html) }     ('sbcards@key')
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('SbarUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, icon = S.icon;
  U.addIcons({
    sbband: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M7 12h6M16 12h1"/>',
    sbchart: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3h6v3H9zM8.5 11h7M8.5 15h5"/>',
    sbpen: '<path d="M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4"/>',
    sbteam: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 2.5-6 6-6s6 2 6 6M15 14c4-.5 7 1.500 7 5"/>',
    sbcode: '<path d="M12 21C5 16 2 12.500 2 8.500A5 5 0 0 1 12 6a5 5 0 0 1 10 2.500c0 4-3 7.500-10 12.500z"/><path d="M5 11h4l2-3 2 5 1.500-2H19"/>',
    sbtalk: '<path d="M3 5h18v11H11l-5 4v-4H3z"/><path d="M7.500 9h9M7.500 12h6"/>',
    sbmove: '<path d="M2 15h15V9H8M2 7v12M17 15h3v-3l-3-3"/><circle cx="6" cy="19" r="1.500"/><circle cx="15" cy="19" r="1.500"/>',
    sbup: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    sbbell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function words(h) { return h.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length; }
  function said(ok, html) { return '<p class="sb-said ' + (ok ? 'yes' : 'no') + '">' + icon(ok ? 'check' : 'x') + '<span>' + html + '</span></p>'; }
  // keep keyboard users in place after a repaint
  function focus(n) { if (n) n.focus({ preventScroll: true }); }

  /* ------------------------------------------------------------ 1) before you call */
  function Ready(host, data) {
    var D = data.sbready, done = {}, cur = -1;
    host.classList.add('sb');
    host.innerHTML = '<div class="card"><div class="sb-rdy"><div class="sb-hs" aria-hidden="true">' + icon('phone') + '<b></b></div><div class="sb-rg" role="group" aria-label="Before you call">' +
      D.items.map(function (q, i) { return '<button type="button" class="sb-b" data-i="' + i + '">' + icon(q.icon) + '<span>' + esc(q.label) + '</span></button>'; }).join('') +
      '</div></div><div class="sb-out" aria-live="polite"><p>Tap all six. The phone turns green.</p></div></div><p class="sb-note red">' + icon('bolt') + '<span>' + D.crash + '</span></p>';
    $$('.sb-rg button', host).forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        cur = +b.dataset.i; done[cur] = 1; b.classList.add('done');
        var n = Object.keys(done).length, all = n === D.items.length;
        pressed($$('.sb-rg button', host), function (x) { return +x.dataset.i === cur; });
        $('.sb-hs', host).classList.toggle('go', all); $('.sb-hs b', host).textContent = n + ' / ' + D.items.length;
        $('.sb-out', host).innerHTML = '<p>' + D.items[cur].text + '</p>' + (all ? said(true, D.ready) : '');
      });
    });
    $('.sb-hs b', host).textContent = '0 / ' + D.items.length;
  }

  /* ------------------------------------------------------------ 2) SBAR builder */
  var BIN = [['S', 'Situation'], ['B', 'Background'], ['A', 'Assess'], ['R', 'Request'], ['X', 'Leave out']];
  var FULL = { S: 'Situation', B: 'Background', A: 'Assessment', R: 'Recommendation or request', X: 'Leave out' };
  function Build(host, data) {
    var D = data.sbbuild, pi = 0, st = D.patients.map(function (p) { return { left: shuffle(p.facts.map(function (f, i) { return i; })), put: { S: 0, B: 0, A: 0, R: 0, X: 0 }, sel: null, msg: '', miss: 0, view: 'good' }; });
    st.forEach(function (s) { s.sel = s.left[0]; });
    host.classList.add('sb');
    host.innerHTML = '<div class="card"><div class="sb-tabs t4" role="group" aria-label="Patient">' + D.patients.map(function (p, i) { return '<button type="button" class="sb-b" data-i="' + i + '">' + icon(p.icon) + '<span>' + esc(p.label) + '</span></button>'; }).join('') + '</div><div class="sb-bd"></div></div>';
    var box = $('.sb-bd', host);
    $$('.sb-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { pi = +b.dataset.i; paint(); }); });
    function head(p) {
      return '<div class="sb-pt"><p><b>' + esc(p.who) + '</b></p><div class="sb-vit">' + p.vit.map(function (v) { return '<span class="' + (v[2] ? 'bad' : '') + '"><small>' + esc(v[0]) + '</small>' + esc(v[1]) + '</span>'; }).join('') + '</div></div>';
    }
    function drop(k, viaKey) {
      var p = D.patients[pi], s = st[pi], f = p.facts[s.sel], ok = f.b === k || (f.also || []).indexOf(k) >= 0;
      if (ok) {
        s.put[k]++; s.left = s.left.filter(function (i) { return i !== s.sel; });
        s.msg = said(true, f.b === k ? '<b>' + FULL[k] + '.</b> ' + esc(f.t) : '<b>Fine there too.</b> Many nurses put this in ' + FULL[f.b] + '. Say it once.');
        s.sel = s.left.length ? s.left[0] : null;
      } else { s.miss++; s.msg = said(false, '<b>Not ' + FULL[k] + '.</b> ' + f.w); }
      paint(); if (s.sel == null && host.getBoundingClientRect().top < 0) host.scrollIntoView({ block: 'start' }); if (viaKey) { if (s.sel == null) focus($('.sb-ph', box)); else focus($('.sb-bins [data-k="' + k + '"]', box)); }
    }
    function sort() {
      var p = D.patients[pi], s = st[pi];
      box.innerHTML = head(p) + '<p class="sb-how">Pick a fact. Then tap where it goes, or drag it there.</p><div class="sb-facts" role="group" aria-label="Facts">' +
        s.left.map(function (i) { return '<button type="button" data-f="' + i + '" aria-pressed="' + (i === s.sel) + '">' + esc(p.facts[i].t) + '</button>'; }).join('') +
        '</div><div class="sb-dock"><div class="sb-hold" aria-live="polite">' + icon('hand') + '<span>' + esc(p.facts[s.sel].t) + '</span></div><div class="sb-bins" role="group" aria-label="Where does it go?">' +
        BIN.map(function (b) { return '<button type="button" class="bin' + b[0] + '" data-k="' + b[0] + '"><b>' + (b[0] === 'X' ? icon('x') : b[0]) + '</b><small>' + b[1] + '</small><i aria-label="placed">' + s.put[b[0]] + '</i></button>'; }).join('') +
        '</div><div class="sb-msg" aria-live="polite">' + s.msg + '</div></div><button type="button" class="btn btn-ghost sb-skip">' + icon('phone') + ' Skip to the finished call</button>';
      $$('.sb-facts button', box).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.moved) return; s.sel = +b.dataset.f; pressed($$('.sb-facts button', box), function (x) { return x === b; }); $('.sb-hold span', box).textContent = p.facts[s.sel].t; }); drag(b, true); });
      $$('.sb-bins button', box).forEach(function (b) { b.addEventListener('click', function (e) { drop(b.dataset.k, e.detail === 0); }); });
      $('.sb-skip', box).addEventListener('click', function () { s.left = []; s.sel = null; s.skip = true; paint(); focus($('.sb-ph', box)); });
      drag($('.sb-hold', box), false);
    }
    // the "in your hand" card drags with finger or mouse; fact chips drag with the mouse only, so a finger can still scroll the page
    function drag(n, mouseOnly) {
      n.addEventListener('pointerdown', function (e) {
        if (e.button || (mouseOnly && e.pointerType !== 'mouse')) return;
        var x0 = e.clientX, y0 = e.clientY, g = null, over = null, s = st[pi], p = D.patients[pi];
        function mv(ev) {
          if (!g && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 7) return;
          if (!g) { if (mouseOnly) s.sel = +n.dataset.f; g = document.createElement('div'); g.className = 'sb-ghost'; g.textContent = p.facts[s.sel].t; document.body.appendChild(g); }
          g.style.left = ev.clientX + 'px'; g.style.top = ev.clientY + 'px';
          var t = document.elementFromPoint(ev.clientX, ev.clientY); over = t && t.closest ? t.closest('.sb-bins button') : null; if (over && !box.contains(over)) over = null;
          $$('.sb-bins button', box).forEach(function (b) { b.classList.toggle('over', b === over); }); ev.preventDefault();
        }
        function end(ev) {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end);
          if (!g) return; g.remove(); n.dataset.moved = '1'; setTimeout(function () { delete n.dataset.moved; }, 0);
          if (over && ev.type === 'pointerup') drop(over.dataset.k); else paint();
        }
        window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
      });
    }
    function call() {
      var p = D.patients[pi], s = st[pi], good = s.view === 'good', txt = ['S', 'B', 'A', 'R'].map(function (k) { return p.good[k]; }).join(' '), n = good ? words(txt) : words(p.bad.text), sec = Math.round(n / 2.5);
      box.innerHTML = head(p) + '<div class="sb-tabs t2 sb-gb" role="group" aria-label="Compare calls"><button type="button" class="sb-b" data-v="good">' + icon('check') + '<span>Good call</span></button><button type="button" class="sb-b" data-v="bad">' + icon('x') + '<span>Bad call</span></button></div>' +
        '<div class="sb-ph ' + s.view + '" tabindex="-1"><p class="sb-bar">' + icon('phone') + '<span>' + (good ? 'You to the provider' : 'Same patient, weak call') + '</span><b>about ' + sec + ' s</b></p>' +
        (good ? ['S', 'B', 'A', 'R'].map(function (k) { return '<p class="sb-bub b' + k + '"><b aria-label="' + FULL[k] + '">' + k + '</b><span>' + p.good[k] + '</span></p>'; }).join('') : '<p class="sb-bub bX"><span>“' + esc(p.bad.text) + '”</span></p><ul class="sb-flaw">' + p.bad.flaws.map(function (f) { return '<li>' + icon('x') + esc(f) + '</li>'; }).join('') + '</ul>') +
        '</div><p class="sb-key">' + icon('refresh') + '<span>' + p.back + '</span></p><p class="sb-fine">' + (s.skip ? '' : (s.miss ? 'Sorted with ' + s.miss + (s.miss === 1 ? ' miss. ' : ' misses. ') : 'Sorted with no misses. ')) + 'Time is estimated at 150 words a minute.</p><div class="sb-two-b"><button type="button" class="btn btn-ghost sb-again">' + icon('refresh') + ' Sort again</button>' + (pi < D.patients.length - 1 ? '<button type="button" class="btn sb-nextp">Next patient ' + icon('right') + '</button>' : '') + '</div>';
      pressed($$('.sb-gb button', box), function (b) { return b.dataset.v === s.view; });
      $$('.sb-gb button', box).forEach(function (b) { b.addEventListener('click', function () { s.view = b.dataset.v; paint(); focus($('.sb-gb [data-v="' + s.view + '"]', box)); }); });
      $('.sb-again', box).addEventListener('click', function () { s.left = shuffle(p.facts.map(function (f, i) { return i; })); s.sel = s.left[0]; s.put = { S: 0, B: 0, A: 0, R: 0, X: 0 }; s.msg = ''; s.miss = 0; s.skip = false; s.view = 'good'; paint(); });
      if ($('.sb-nextp', box)) $('.sb-nextp', box).addEventListener('click', function () { pi++; paint(); host.scrollIntoView({ block: 'start' }); });
    }
    function paint() { pressed($$('.card > .sb-tabs button', host), function (b) { return +b.dataset.i === pi; }); if (st[pi].left.length) sort(); else call(); }
    paint();
  }

  /* ------------------------------------------------------------ 3) say-it game (read-back, speaking up) */
  function Game(host, data, key) {
    var D = data[key || 'sbgame'] || data.sbgame, i = 0, tries = 0, clean = 0;
    host.classList.add('sb');
    host.innerHTML = '<div class="card"><div class="sb-tr" aria-hidden="true">' + D.rounds.map(function () { return '<i></i>'; }).join('') + '</div><div class="sb-rd"></div></div>';
    var box = $('.sb-rd', host);
    function round() {
      var r = D.rounds[i]; tries = 0;
      $$('.sb-tr i', host).forEach(function (n, k) { n.className = k < i ? 'dn' : k === i ? 'on' : ''; });
      box.innerHTML = '<p class="sb-tag">' + (i + 1) + ' of ' + D.rounds.length + ' · ' + esc(r.tag) + '</p><div class="sb-spk" tabindex="-1"><span class="sb-av">' + icon(r.icon || 'phone') + '</span><div class="sb-bub in"><small>' + esc(r.who) + '</small><span>' + r.said + '</span></div></div><p class="sb-ask"><b>' + esc(r.ask) + '</b></p><div class="sb-opts">' +
        shuffle(r.opts).map(function (o) { return '<button type="button" data-n="' + r.opts.indexOf(o) + '">' + o.t + '</button>'; }).join('') + '</div><div class="sb-msg" aria-live="polite"></div>';
      $$('.sb-opts button', box).forEach(function (b) {
        b.addEventListener('click', function () {
          var o = r.opts[+b.dataset.n];
          if (!o.ok) { tries++; b.disabled = true; b.classList.add('no'); $('.sb-msg', box).innerHTML = said(false, o.why); return; }
          if (!tries) clean++;
          $$('.sb-opts button', box).forEach(function (x) { x.disabled = true; if (x !== b) x.hidden = true; }); b.classList.add('yes');
          $('.sb-msg', box).innerHTML = said(true, o.why) + (r.tip ? '<p class="sb-key">' + icon('info') + '<span>' + r.tip + '</span></p>' : '') + '<button type="button" class="btn sb-nx">' + (i < D.rounds.length - 1 ? 'Next ' : 'Finish ') + icon('right') + '</button>';
          $('.sb-nx', box).addEventListener('click', function () { i++; if (i < D.rounds.length) { round(); focus($('.sb-spk', box)); } else end(); });
        });
      });
    }
    function end() {
      $$('.sb-tr i', host).forEach(function (n) { n.className = 'dn'; });
      box.innerHTML = '<div class="sb-end" tabindex="-1"><p class="sb-big">' + clean + ' / ' + D.rounds.length + ' <small>right on the first try</small></p><p>' + D.end + '</p></div><button type="button" class="btn btn-ghost sb-ag">' + icon('refresh') + ' Play again</button>';
      focus($('.sb-end', box)); $('.sb-ag', box).addEventListener('click', function () { i = 0; clean = 0; round(); });
    }
    round();
  }

  /* ------------------------------------------------------------ quick two-way sort: one item at a time */
  function Sort(host, data, key) {
    var D = data[key || 'sbsort'] || data.sbsort, i = 0, ans = [];
    host.classList.add('sb');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="sb-tr sb-st" aria-hidden="true">' + D.items.map(function () { return '<i></i>'; }).join('') + '</div><div class="sb-row"></div><p class="sb-fine">' + D.foot + '</p></div>';
    var box = $('.sb-row', host);
    function paint(foc) {
      var q = D.items[i], a = ans[i], last = i === D.items.length - 1, good = ans.filter(function (z) { return z && z.ok; }).length;
      $$('.sb-tr i', host).forEach(function (n, k) { n.className = k === i && !a ? 'on' : ans[k] ? (ans[k].ok ? 'dn' : 'ms') : ''; });
      box.innerHTML = '<p class="sb-it">' + esc(q.t) + '</p><div class="sb-yn" role="group" aria-label="' + esc(D.title) + '"><button type="button" data-y="1" aria-pressed="' + !!(a && a.y) + '">' + esc(D.yes) + '</button><button type="button" data-y="0" aria-pressed="' + !!(a && !a.y) + '">' + esc(D.no) + '</button></div><div class="sb-msg" aria-live="polite"></div>';
      box.className = 'sb-row' + (a ? (a.ok ? ' yes' : ' no') : '');
      if (!a) {
        $$('.sb-yn button', box).forEach(function (b) { b.addEventListener('click', function () { var y = b.dataset.y === '1'; ans[i] = { y: y, ok: y === !!q.y }; paint(true); }); });
        return;
      }
      $('.sb-msg', box).innerHTML = said(a.ok, (a.ok ? '' : '<b>Look again: “' + esc(q.y ? D.yes : D.no) + '.”</b> ') + q.why) + '<button type="button" class="btn ' + (last ? 'btn-ghost ' : '') + 'sb-nx">' + (last ? good + ' of ' + D.items.length + ' right. Again ' + icon('refresh') : 'Next ' + icon('right')) + '</button>';
      $$('.sb-yn button', box).forEach(function (b) { b.disabled = true; });
      $('.sb-nx', box).addEventListener('click', function () { if (last) { i = 0; ans = []; } else i++; paint(); focus($('.sb-yn button', box)); });
      if (foc) focus($('.sb-nx', box));
    }
    paint();
  }

  /* ------------------------------------------------------------ 4) the room */
  function P(d, f, st, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x ? ' ' + x : '') + '/>'; }
  function R(x, y, w, h, r, f, st, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function T(x, y, t, c, a) { return '<text class="' + (c || 'sb-t') + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
  var SK = '#c98f66', SKL = '#8f5d3a';
  function limb(d, w) { return P(d, null, SKL, w + 3) + P(d, null, SK, w); }
  function bell(x, y, off) { return P('M' + x + ' ' + (y + 7) + 'v-6a6 6 0 0 1 12 0v6l2 2h-16z', off ? '#ffd43b' : '#69db7c') + (off ? P('M' + (x - 2) + ' ' + (y - 5) + 'l17 16', null, '#ff6b6b', 3) : ''); }
  var PIN = { band: [226, 194], o2: [38, 118], belly: [172, 158], urine: [172, 296], heels: [292, 176], neck: [122, 176], pump: [326, 172], pig: [284, 92], alarm: [166, 82], rails: [62, 262] };
  function roomPic() {
    var s = R(0, 0, 360, 336, 14, '#eaf2f8') + '<rect y="300" width="360" height="36" fill="#d3dee8"/>';
    s += R(76, 14, 72, 40, 5, '#fff', '#9db3c8') + T(112, 31, 'TODAY', 'sb-t sm') + T(112, 47, '3/11', 'sb-t');
    // oxygen on the wall
    s += R(20, 14, 38, 20, 4, '#2b8a3e') + T(39, 29, 'O₂', 'sb-t wh') + R(31, 38, 16, 48, 5, '#fff', '#5c7080') + '<circle cx="39" cy="76" r="5" fill="#212529"/>' + P('M39 86v10C40 128 62 142 84 141', null, '#74b816', 3.500);
    // monitor
    s += R(166, 12, 96, 62, 7, '#0b1b2b', '#5c7080', 3) + P('M172 28h14l4 -9 5 17 5 -8h20', null, '#51cf66', 2) + T(240, 32, '88', 'sb-t gr') + T(223, 49, 'MAP 92', 'sb-t yl') + T(223, 66, 'SpO₂ 90', 'sb-t bl') + bell(173, 52, true);
    // pole, bags, pump
    s += P('M326 14V300M306 306h40', null, '#8795a5', 5) + P('M298 20H346', null, '#8795a5', 4) + R(330, 24, 22, 44, 6, '#dff1ff', '#6b9ac4') + R(292, 24, 24, 46, 6, '#fff3bf', '#d9a400') + P('M304 70v28C296 126 262 118 226 122C184 128 140 142 103 160', null, '#d9a400', 3) + R(297, 82, 15, 11, 3, '#e03131') + P('M341 68v40', null, '#6b9ac4', 3) + R(302, 106, 50, 42, 7, '#3b5b7a', '#22384d') + R(307, 111, 40, 18, 3, '#c3fae8') + T(327, 125, '15', 'sb-t') + '<circle cx="315" cy="139" r="4" fill="#69db7c"/><circle cx="339" cy="139" r="4" fill="#ff8787"/>';
    // bed
    s += P('M46 170L72 226H318', null, '#9db3c8', 11) + P('M96 232v58M296 232v58', null, '#8795a5', 7) + '<circle cx="96" cy="296" r="7" fill="#52637a"/><circle cx="296" cy="296" r="7" fill="#52637a"/>' + P('M42 142L76 216H322', null, '#fff', 15) + P('M40 130c6 -10 22 -10 28 0l8 26 -22 8z', '#fff', '#b8c8d6');
    // patient
    s += limb('M176 200C206 196 220 176 238 190L298 204', 22) + limb('M300 204l6 -20', 13);
    s += P('M98 156C122 142 150 156 172 182C186 192 190 206 178 210H118C104 200 88 172 98 156Z', '#a9d3ea', '#5f9cbd') + P('M176 210C206 196 226 172 246 186L302 198v16H178Z', '#dce9f5', '#a9bfd2');
    s += R(150, 172, 27, 17, 4, '#fff', '#5f9cbd', 2);
    s += limb('M116 176C130 200 160 214 214 208', 12) + R(196, 200, 9, 16, 3, '#fff', '#52637a', 2);
    s += '<circle cx="88" cy="132" r="23" fill="' + SK + '" stroke="' + SKL + '" stroke-width="2"/>' + P('M66 138C60 112 80 102 98 111C86 114 76 124 74 146Z', '#3b2b22') + P('M95 126v4M106 127v4M98 146q5 2 9 -1M103 132l4 6h-5', null, '#5b3a24', 2.200) + P('M84 141l20 -1', null, '#74b816', 3);
    // neck line
    s += R(94, 157, 17, 13, 3, '#e7f5ff', '#4c8fd6', 2) + P('M106 167C140 152 190 134 240 138C262 140 286 142 303 142', null, '#4c8fd6', 3);
    // rail, urine
    s += R(58, 218, 78, 6, 3, '#748ca3') + P('M66 220v24M96 220v24M128 220v24M62 244h70', null, '#748ca3', 5) + P('M190 212C196 240 184 246 182 252', null, '#d9a400', 3) + R(166, 250, 32, 34, 5, '#fff', '#8795a5') + R(168, 266, 28, 16, 3, '#ffe066');
    return s;
  }
  function zoom(id) {
    var s = R(0, 0, 320, 92, 10, '#f4f8fb');
    if (id === 'band') s += P('M0 34h320v30H0z', SK) + R(70, 22, 180, 52, 9, '#fff', '#52637a', 3) + T(160, 43, 'J., Marcus · 61', 'sb-t') + T(160, 64, 'ALLERGY: NONE', 'sb-t');
    if (id === 'o2') { s += R(124, 6, 30, 80, 7, '#fff', '#5c7080', 3); for (var i = 0; i <= 6; i++) s += P('M154 ' + (78 - i * 11) + 'h9', null, '#5c7080', 2) + T(172, 82 - i * 11, i, 'sb-t sm', 'start'); s += '<circle cx="139" cy="67" r="7" fill="#212529"/>' + T(220, 44, 'liters', 'sb-t', 'start') + T(220, 60, 'per minute', 'sb-t', 'start'); }
    if (id === 'belly') s += R(0, 0, 320, 92, 10, SK) + R(84, 14, 152, 64, 7, '#fff', '#b8c8d6', 3) + '<ellipse cx="160" cy="55" rx="20" ry="8" fill="#e8a0a0" opacity=".7"/>' + P('M136 38q20 -8 38 -3 18 2 10 15 0 18 -20 18 -30 1 -32 -11 -4 -10 4 -19z', null, '#1971c2', 2) + T(160, 30, 'marked at 16:00', 'sb-t sm');
    if (id === 'urine') s += P('M160 0v14', null, '#d9a400', 5) + R(112, 12, 96, 74, 8, '#fff', '#8795a5', 3) + R(115, 48, 90, 35, 5, '#ffe066') + [20, 34, 48, 62].map(function (y, i) { return P('M190 ' + y + 'h15', null, '#52637a', 2) + T(218, y + 5, 400 - i * 100, 'sb-t sm', 'start'); }).join('') + T(60, 50, 'draining', 'sb-t');
    if (id === 'heels') s += R(76, 48, 118, 34, 15, '#fff', '#a9bfd2', 3) + limb('M10 38L190 34', 24) + limb('M206 38l6 -22', 16) + P('M206 68h50', null, '#2b8a3e', 3, 'stroke-dasharray="5 4"') + T(262, 60, 'heel', 'sb-t', 'start') + T(262, 76, 'floats', 'sb-t', 'start');
    if (id === 'neck') s += R(0, 0, 320, 92, 10, SK) + R(70, 10, 180, 72, 12, '#dbeefd', '#4c8fd6', 3) + P('M92 34q24 14 46 10l-12 36M126 80l-8 6', null, '#2f6fb0', 5) + '<circle cx="94" cy="35" r="4" fill="#9c2b2b"/>' + R(150, 22, 88, 42, 4, '#fff', '#52637a', 2) + T(194, 39, 'Changed', 'sb-t sm') + T(194, 57, '3/2', 'sb-t');
    if (id === 'pump') s += R(56, 6, 208, 80, 12, '#3b5b7a', '#22384d', 3) + R(68, 15, 184, 50, 5, '#c3fae8') + T(160, 33, 'NOREPINEPHRINE', 'sb-t') + T(160, 55, '15 mcg/min', 'sb-t') + '<circle cx="92" cy="75" r="5" fill="#69db7c"/>' + T(104, 80, 'running', 'sb-t wh', 'start');
    if (id === 'pig') s += P('M66 0v10', null, '#d9a400', 5) + R(34, 8, 66, 56, 8, '#fff3bf', '#d9a400', 3) + T(67, 32, 'antibiotic', 'sb-t sm') + T(67, 50, 'bag full', 'sb-t sm') + P('M67 64c0 20 40 12 70 12h110', null, '#d9a400', 5) + R(156, 60, 48, 28, 5, '#e03131', '#a61e1e', 3) + P('M168 66v16M180 66v16M192 66v16', null, '#fff', 3) + T(180, 48, 'clamp shut', 'sb-t');
    if (id === 'alarm') s += R(44, 6, 232, 80, 10, '#0b1b2b', '#5c7080', 3) + P('M56 34h26l7 -18 9 34 8 -16h30', null, '#51cf66', 3) + T(170, 40, 'HR 88', 'sb-t gr', 'start') + bell(62, 64, true) + T(88, 74, 'ALARMS OFF', 'sb-t yl', 'start') + T(210, 74, 'SpO₂ 90', 'sb-t bl', 'start');
    if (id === 'rails') s += P('M20 62h280', null, '#9db3c8', 10) + P('M30 30h110M34 30v28M86 30v28M136 30v28', null, '#748ca3', 6) + R(148, 34, 24, 34, 6, '#fff', '#c92a2a', 3) + '<circle cx="160" cy="48" r="5" fill="#c92a2a"/>' + T(160, 86, 'top rail up, call light at hand, bed low', 'sb-t sm');
    return s;
  }
  function Room(host, data) {
    var D = data.sbroom, cur = 0, ans = {}, bad = D.spots.filter(function (q) { return q.bad; }).length;
    host.classList.add('sb');
    host.innerHTML = '<div class="card"><p class="sb-score" aria-live="polite"></p><div class="sb-two"><figure class="sb-fig"></figure><div class="sb-pan"></div></div></div>';
    function paint(foc) {
      var q = D.spots[cur], a = ans[q.id], found = D.spots.filter(function (z) { return z.bad && ans[z.id] && ans[z.id].ok; }).length, n = Object.keys(ans).length;
      $('.sb-score', host).innerHTML = '<span>Checked <b>' + n + ' / ' + D.spots.length + '</b></span><span class="r">Mismatches found <b>' + found + ' / ' + bad + '</b></span>';
      $('.sb-fig', host).innerHTML = '<svg viewBox="0 0 360 336" role="group" aria-label="Patient room with ten numbered places to check">' + roomPic() + D.spots.map(function (z, i) {
        var p = PIN[z.id], c = ans[z.id] ? (z.bad ? 'bad' : 'ok') : '';
        return '<g class="sb-pin ' + c + (i === cur ? ' on' : '') + '" data-i="' + i + '" role="button" tabindex="0" aria-label="' + (i + 1) + ': ' + esc(z.label) + '"><circle class="hit" cx="' + p[0] + '" cy="' + p[1] + '" r="24"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="12.500"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
      }).join('') + '</svg>';
      $('.sb-pan', host).innerHTML = '<h3>' + (cur + 1) + '. ' + esc(q.label) + '</h3><p class="sb-rep">' + icon('sbtalk') + '<span><small>Report said</small>“' + esc(q.said) + '”</span></p><p class="sb-lab">' + icon('eye') + ' You see</p><svg class="sb-zoom" viewBox="0 0 320 92" role="img" aria-label="Close-up: ' + esc(q.see) + '">' + zoom(q.id) + '</svg>' +
        (a ? said(a.ok, (a.ok ? '' : '<b>Look again: ' + (q.bad ? 'they do not match.' : 'they match.') + '</b> ') + q.fix) : '<div class="sb-mm" role="group" aria-label="Do they match?"><button type="button" class="sb-b" data-m="1">' + icon('check') + '<span>Match</span></button><button type="button" class="sb-b" data-m="0">' + icon('warn') + '<span>Mismatch</span></button></div>') +
        (n === D.spots.length ? '<p class="sb-key">' + icon('check') + '<span>' + D.end + '</span></p><button type="button" class="btn btn-ghost sb-ag">' + icon('refresh') + ' Walk again</button>' : a ? '<button type="button" class="btn sb-nx">Next spot ' + icon('right') + '</button>' : '');
      $$('.sb-pin', host).forEach(function (p) { function go() { cur = +p.dataset.i; paint(); } p.addEventListener('click', go); p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); focus($('.sb-pin[data-i="' + cur + '"]', host)); } }); });
      $$('.sb-mm button', host).forEach(function (b) { b.addEventListener('click', function () { ans[q.id] = { ok: (b.dataset.m === '0') === !!q.bad }; paint(true); }); });
      if ($('.sb-nx', host)) $('.sb-nx', host).addEventListener('click', function () { for (var k = 1; k <= D.spots.length; k++) { var j = (cur + k) % D.spots.length; if (!ans[D.spots[j].id]) { cur = j; break; } } paint(); focus($('.sb-mm button', host)); });
      if ($('.sb-ag', host)) $('.sb-ag', host).addEventListener('click', function () { ans = {}; cur = 0; paint(); });
      if (foc) focus($('.sb-nx', host) || $('.sb-ag', host));
    }
    paint();
  }

  /* ------------------------------------------------------------ 5) ladder */
  function Ladder(host, data) {
    var D = data.sbladder, c = 0;
    host.classList.add('sb');
    host.innerHTML = '<div class="card"><p class="sb-scene">' + icon('eye') + '<span>' + D.scene + '</span></p><div class="sb-two"><div class="sb-lad" role="group" aria-label="Ladder, bottom to top">' +
      D.rungs.map(function (r, i) { return '<button type="button" class="r' + i + '" data-i="' + i + '"><b>' + esc(r.k) + '</b><span>' + esc(r.label) + '</span><i aria-hidden="true">' + icon('user') + '</i></button>'; }).reverse().join('') + '</div><div class="sb-step" aria-live="polite"></div></div>' +
      '<p class="sb-note red">' + icon('hand') + '<span>' + D.now + '</span></p><h3 class="sb-ch-h">Chain of command</h3><div class="sb-chain">' + D.chain.map(function (q) { return '<span>' + icon(q.icon) + esc(q.label) + '</span>'; }).join('<em aria-hidden="true">' + icon('right') + '</em>') + '</div><p class="sb-fine">' + D.chainNote + '</p></div>';
    function paint() {
      var r = D.rungs[c];
      $$('.sb-lad button', host).forEach(function (b) { var i = +b.dataset.i; b.setAttribute('aria-pressed', i === c ? 'true' : 'false'); b.classList.toggle('dn', i < c); });
      $('.sb-step', host).innerHTML = '<p class="sb-bub out"><span>“' + esc(r.say) + '”</span></p><p>' + r.note + '</p><button type="button" class="btn ' + (c < D.rungs.length - 1 ? '' : 'btn-ghost ') + 'sb-climb">' + (c < D.rungs.length - 1 ? icon('sbup') + ' Brushed off? Climb' : icon('refresh') + ' Start at the bottom') + '</button>';
      $('.sb-climb', host).addEventListener('click', function () { c = (c + 1) % D.rungs.length; paint(); focus($('.sb-climb', host)); });
    }
    $$('.sb-lad button', host).forEach(function (b) { b.addEventListener('click', function () { c = +b.dataset.i; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ tabs with icon rows (I-PASS, other handoffs) */
  function Cards(host, data, key) {
    var D = data[key || 'sbcards'] || data.sbcards, i = 0;
    host.classList.add('sb');
    host.innerHTML = '<div class="card">' + (D.title ? '<h3 class="sb-ct">' + esc(D.title) + '</h3>' : '') + '<div class="sb-tabs ' + (D.letters ? 't5 let' : 't4') + '" role="group">' + D.tabs.map(function (t, n) { return '<button type="button" class="sb-b" data-i="' + n + '"' + (D.letters ? ' aria-label="' + esc(t.k + ': ' + t.head) + '"' : '') + '>' + (D.letters ? '<b>' + esc(t.k) + '</b>' : icon(t.icon)) + '<span>' + esc(t.label) + '</span></button>'; }).join('') + '</div><div class="sb-cb" aria-live="polite"></div>' + (D.foot ? '<p class="sb-fine">' + D.foot + '</p>' : '') + '</div>';
    function paint() {
      var t = D.tabs[i]; pressed($$('.sb-tabs button', host), function (b) { return +b.dataset.i === i; });
      $('.sb-cb', host).innerHTML = '<h3>' + esc(t.head) + '</h3>' + (t.rows || []).map(function (r) { return '<p class="sb-ir">' + icon(r[0]) + '<span>' + r[1] + '</span></p>'; }).join('') + (t.say ? '<p class="sb-bub out"><span>“' + esc(t.say) + '”</span></p>' : '');
    }
    $$('.sb-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { i = +b.dataset.i; paint(); }); });
    paint();
  }

  S.register('sbready', Ready, 'sbready');
  S.register('sbbuild', Build, 'sbbuild');
  S.register('sbgame', Game, 'sbgame');
  S.register('sbsort', Sort, 'sbsort');
  S.register('sbroom', Room, 'sbroom');
  S.register('sbladder', Ladder, 'sbladder');
  S.register('sbcards', Cards, 'sbcards');
})();
