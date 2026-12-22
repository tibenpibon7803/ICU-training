/*!
 * HaiUI — drawings and small games for modules/multisystem/: healthcare-associated-infections, infectious-diseases, sleep-disruption.
 * Vanilla JS, offline, no sound, nothing flashes. Load after shock.js and assets/skills/icp.js (chips, rows, message boxes: icp.css).
 * Styles in hai.css. All drawings are original and simplified.
 *
 * DATA FORMAT: plain text is escaped; (html) fields may use <b>, <i>, <a>.  row = [icon, key, text (html), 'do' | 'nv' ?]
 *   hatabs    { tabs:[{label, icon, show:[component names as listed in the section]}] }   first in a section: shows its neighbours one tab at a time
 *   hamap     { cols, items:[{id, label, x, y (pin in the 360 x 214 drawing), sev, head, rows:[row]}], note? }      patient with devices
 *   hadays    { max, lo, hi (% per day), text(day, lo, hi) -> html, note? }      day counter; range = 1 - (1 - p)^day
 *   haround   { who (html), devs:[{id, label, icon}], days:[{cue (html), need:{id: true | false}, keep:{id: html}, out:{id: html}}], best, some (html), note? }
 *   hahand    { items:[{cue (html), m (1-5), use:'gel' | 'soap', why (html)}], names:[5], done (html), note? }
 *   habundle  { sets:[{label, icon, title, items:[{t, ok?, why (html)}], done (html)}] }      tap only what belongs
 *   hadecide  { title, cols?, opts:[{id, label, icon}], items:[{cue (html), ans, why (html)}], done (html), note? }
 *   hachain   { links:[{label, icon, text (html), cut (html)}] (6), start (html), note? }
 *   haboard   { drugs:[{id, label, sub?}], germs:[{label, hits:[drug ids], maybe?:[ids], text (html)}], note? }
 *   haring    { views:[{label, sev, sleep:[[from h, to h]], total, long, text (html)}], note? }
 *   haroom    { start:{db, lux, wakes}, lux:[labels], note? }      sketch; model in roomAt()
 *   hanight   { from, to (hours, 22 to 30), stops:[hours of interruption], items:[{id, label, icon, cuts:[hours], text (html)}], start, mid, end (html), note? }
 *
 * PUBLIC: window.HaiUI = { range(day, p), roomAt(state), pieces(from, to, stops), foldRefs() }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('HaiUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    hagel: '<path d="M7 9h10v12H7zM10 9V5h4v4M10 5H6v3M12 13v4M10 15h4"/>',
    hatap: '<path d="M4 9h9a4 4 0 0 1 4 4v1M4 6v6M9 9V5M6 5h6M17 17c-1.300 1.700-1.300 4 0 4s1.300-2.300 0-4z"/>',
    haban: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
    haline: '<path d="M3 5c6 0 7 4 7 8M10 13v8M10 13c3 0 4-3 8-3M18 7v6h3V7z"/>',
    habag: '<path d="M7 8h10v12H7zM12 8V3M7 15h10M12 20v2"/>',
    hatube: '<path d="M4 4c7 0 9 3 9 9v8M4 9c4 0 5 1 5 5v7"/>',
    hacut: '<path d="M4 12h16M7 9v6M11 9v6M15 9v6M19 9v6"/>',
    habath: '<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0"/>',
    hatoilet: '<path d="M6 3h5v8H6zM5 11h14c0 4-2 6-5 6v4H8v-4c-2-1-3-3-3-6z"/>',
    hamoon: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>',
    hasun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    haear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0M10 9a2 2 0 0 1 4 0"/>',
    habell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4"/>',
    hapill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/>',
    hamask: '<path d="M4 9c5-3 11-3 16 0v4c0 4-4 6-8 6s-8-2-8-6zM4 10H1M20 10h3M8 12h8M8 15h8"/>',
    haplane: '<path d="M2 14l20-7-2 4-7 3-3 6-2 0 1-5-4 1-2 2z"/>',
    hatick: '<ellipse cx="12" cy="14" rx="5" ry="6"/><circle cx="12" cy="6" r="2"/><path d="M7 12L3 9M7 15H3M8 18l-4 3M17 12l4-3M17 15h4M16 18l4 3"/>',
    hatalk: '<path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8 8.500h8M8 12h5"/>',
    haneedle: '<path d="M3 21l6-6M8 12l4 4 8-8-4-4zM15 3l6 6"/>',
    habug: '<rect x="7" y="4" width="10" height="16" rx="5"/><path d="M7 9H3M7 15H3M17 9h4M17 15h4M12 8v.010M12 13v.010"/>',
    hawalk: '<circle cx="13" cy="4" r="2"/><path d="M12 8l-2 6 3 3 1 5M10 14l-3 7M12 8l4 3h3M12 8l-4 2-1 3"/>'
  });
  function row(r) { return '<div class="ic-row ' + (r[3] || '') + '">' + icon(r[0]) + '<p>' + (r[1] ? '<b class="ic-k">' + esc(r[1]) + ':</b> ' : '') + r[2] + '</p></div>'; }
  function box(sev, html, ic) { return '<div class="ic-v" style="' + sevVars(sev) + '">' + icon(ic || (sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn')) + '<div>' + html + '</div></div>'; }
  function fine(t) { return t ? '<p class="fine">' + t + '</p>' : ''; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
  function press(bs, i) { bs.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function chips(items, cols, cls) { return '<div class="ic-chips" style="--n:' + cols + '" role="group" aria-label="Choose">' + items.map(function (x) { return '<button type="button" class="chip-b p-b ' + (cls || '') + '" style="' + sevVars(x.sev || 'info') + '" aria-pressed="false">' + (x.icon ? icon(x.icon) : '') + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div>'; }
  function svg(w, h, label, s, cls) { return '<svg class="ic-svg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="group" aria-label="' + esc(label) + '">' + s + '</svg>'; }
  function R(c, x, y, w, h, r) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/>'; }
  function P(c, d) { return '<path class="' + c + '" d="' + d + '"/>'; }
  function C(c, x, y, r) { return '<circle class="' + c + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
  function T(x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" class="' + (c || '') + '">' + esc(t) + '</text>'; }
  function pin(n, x, y, i) { return '<g class="ha-pin" data-i="' + i + '">' + C('hit', x, y, 23) + C('d', x, y, 12.5) + T(x, y + 5, n) + '</g>'; }
  function bar(i, n, done) { return '<div class="ha-bar"><span>' + (i + 1) + ' of ' + n + '</span><i><em style="width:' + ((i + (done ? 1 : 0)) / n * 100) + '%"></em></i></div>'; }
  function finish(host, sel, score, n, html, again) {
    $(sel, host).innerHTML = '<p class="ha-score" tabindex="-1">' + icon('star') + ' ' + score + ' of ' + n + '</p>' + box('normal', html) + '<button type="button" class="btn btn-ghost ha-ag">' + icon('refresh') + 'Again</button>';
    $('.ha-score', host).focus({ preventScroll: true }); each(host, '.ha-ag', again);
  }

  /* ------------------------------------------------------------ tabs */
  function Tabs(host, data) {
    var D = data.hatabs; host.classList.add('ic', 'ha-tw');
    host.innerHTML = '<div class="ha-tabs" style="--n:' + D.tabs.length + '" role="group" aria-label="Choose">' + D.tabs.map(function (t) { return '<button type="button">' + icon(t.icon) + '<span>' + esc(t.label) + '</span></button>'; }).join('') + '</div>';
    function show(i) { press($$('button', host), i); $$('[data-shock]', host.parentNode).forEach(function (c) { if (c !== host && c.parentNode === host.parentNode) c.hidden = D.tabs[i].show.indexOf(c.getAttribute('data-shock')) < 0; }); }
    each(host, 'button', function (b, i) { show(i); }); show(0);
  }

  /* ------------------------------------------------------------ the patient in bed */
  function bedArt(o) {
    o = o || {}; var s = R('a-w', 0, 0, 360, 214, 14) + R('a-f', 0, 188, 360, 26, 0);
    s += P('a-pole', 'M66 188V12M48 12h36M54 188h24') + R('a-bag', 44, 18, 17, 32, 4) + R('a-fl', 45.5, 30, 14, 18, 3) + R('a-pump', 51, 58, 30, 28, 4) + R('a-scr', 56, 62, 20, 9, 2);
    s += R('a-vent', 8, 92, 44, 66, 6) + R('a-scr', 14, 98, 32, 24, 3) + P('a-wave', 'M17 114h6l4 -10h6l4 10h6') + P('a-leg', 'M16 158v30M44 158v30');
    s += P('a-leg', 'M80 158v30M318 158v30') + R('a-foot', 327, 100, 9, 60, 4) + R('a-mat', 66, 142, 268, 18, 8) + P('a-rail', 'M196 142v-22h92v22M226 120v22M258 120v22');
    s += R('a-pil', 70, 122, 72, 24, 11) + P('a-body', 'M138 142V122q4 -16 26 -17l64 1q60 8 92 26q6 4 4 10z') + P('a-gown', 'M138 142V122q4 -16 26 -17l46 .500V142z');
    s += C('a-skin', 116, 110, 21) + P('a-hair', 'M96 104q2 -20 22 -19q15 1 18 14q-22 -7 -40 5z') + P('a-ln', 'M108 109q4 3 8 0M120 109q4 3 8 0M114 121h9') + P('a-skin', 'M176 124q26 14 44 8q8 0 8 6t-9 6q-26 4 -48 -10z');
    s += P('a-tube', 'M118 121C108 134 74 116 52 118') + P('a-line', 'M136 120C160 96 140 66 81 72') + P('a-dr', 'M178 104l22 .500') + P('a-st', 'M182 101v7M188 101v7M194 101v7');
    s += P('a-foley', 'M250 132C268 150 292 146 296 162') + R('a-bag', 284, 162, 24, 24, 4) + R('a-ur', 286, 172, 20, 12, 2);
    return s;
  }
  function Map(host, data) {
    var D = data.hamap; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card ha-2"><div>' + svg(360, 214, 'Patient in bed with breathing tube, central line, abdominal incision, urinary catheter', bedArt() + D.items.map(function (x, i) { return pin(i + 1, x.x, x.y, i); }).join(''), 'ha-bed') + chips(D.items.map(function (x, i) { return { label: (i + 1) + ' ' + x.label, sev: x.sev }; }), D.cols || 3) + '</div><div class="ha-o" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { var x = D.items[i]; press($$('.p-b', host), i); $$('.ha-pin', host).forEach(function (g, n) { g.classList.toggle('on', n === i); }); $('.ha-o', host).innerHTML = '<h3>' + x.head + '</h3>' + x.rows.map(row).join(''); }
    each(host, '.p-b', function (b, i) { show(i); }); each(host, '.ha-pin', function (b, i) { show(i); }); show(0);
  }

  /* ------------------------------------------------------------ day counter */
  function range(day, p) { return (1 - Math.pow(1 - p / 100, day)) * 100; }
  function Days(host, data) {
    var D = data.hadays; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card"><label class="ic-lab"><span>Foley day</span><b class="d-o"></b></label><div class="ic-rng"><button type="button" class="ic-pm" aria-label="One day less">−</button><input type="range" class="rng-neu" min="1" max="' + D.max + '" step="1" value="1" aria-label="Foley day"><button type="button" class="ic-pm" aria-label="One day more">+</button></div><div class="ha-ppl" aria-hidden="true"></div><div class="d-t" aria-live="polite"></div></div>' + fine(D.note);
    var r = $('input', host), pm = $$('.ic-pm', host);
    function paint() {
      var d = +r.value, lo = range(d, D.lo), hi = range(d, D.hi), a = Math.round(lo / 5), b = Math.round(hi / 5), s = '', i;
      for (i = 0; i < 20; i++) s += '<svg viewBox="0 0 20 34" class="' + (i < a ? 'a' : i < b ? 'b' : '') + '"><circle cx="10" cy="6" r="5"/><path d="M3 32V18q0 -5 7 -5t7 5v14z"/></svg>';
      $('.ha-ppl', host).innerHTML = s; $('.d-o', host).textContent = 'Day ' + d; r.setAttribute('aria-valuetext', 'Day ' + d);
      $('.d-t', host).innerHTML = box(d < 3 ? 'mild' : d < 7 ? 'severe' : 'critical', D.text(d, Math.round(lo), Math.round(hi)), 'droplets'); pm[0].disabled = d <= 1; pm[1].disabled = d >= D.max;
    }
    r.addEventListener('input', paint); pm[0].addEventListener('click', function () { r.value = +r.value - 1; paint(); }); pm[1].addEventListener('click', function () { r.value = +r.value + 1; paint(); }); paint();
  }

  /* ------------------------------------------------------------ rounds: keep or take out */
  function Round(host, data) {
    var D = data.haround, d, inn, extra, asked; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card r-c"></div>' + fine(D.note);
    function start() { d = 0; inn = {}; extra = 0; D.devs.forEach(function (v) { inn[v.id] = 1; }); open(); }
    function open() { asked = {}; if (!D.devs.some(function (v) { return inn[v.id]; })) return end(); paint(); }
    function paint(foc) {
      var X = D.days[d], left = D.devs.filter(function (v) { return inn[v.id] && !asked[v.id]; }).length;
      $('.r-c', host).innerHTML = '<div class="ha-days" aria-hidden="true">' + D.days.map(function (_, i) { return '<i class="' + (i < d ? 'p' : i === d ? 'on' : '') + '">' + (i + 1) + '</i>'; }).join('') + '<b>Extra device days: ' + extra + '</b></div>' + (d === 0 ? '<p class="ha-who">' + D.who + '</p>' : '') + '<p class="ha-cue" tabindex="-1"><b>Day ' + (d + 1) + '.</b> ' + X.cue + '</p>' +
        D.devs.map(function (v) {
          var a = asked[v.id]; if (!inn[v.id] && !a) return '<div class="ha-dev gone">' + icon('check') + '<b>' + esc(v.label) + '</b><span>out</span></div>';
          return '<div class="ha-dev" data-d="' + v.id + '">' + icon(v.icon) + '<b>' + esc(v.label) + '</b>' + (a ? '<span class="' + (a.ok ? 'y' : 'n') + '">' + (a.keep ? 'Kept' : a.ok ? 'Out' : 'Kept') + '</span>' : '<button type="button" data-a="keep">Keep</button><button type="button" data-a="out">Take out</button>') + '</div>' + (a ? box(a.ok ? 'normal' : 'severe', a.t) : '');
        }).join('') + (left ? '' : '<button type="button" class="btn r-n">' + (d < D.days.length - 1 ? 'Next day' : 'See the count') + icon('right') + '</button>');
      each(host, '[data-a]', function (b) {
        var id = b.parentNode.dataset.d, keep = b.dataset.a === 'keep', need = X.need[id], ok = keep === need;
        asked[id] = { keep: keep, ok: ok, t: (keep ? X.keep : X.out)[id] };
        if (!need && keep) extra += 1; if (!need && !keep) inn[id] = 0; paint(1);
      });
      each(host, '.r-n', function () { d += 1; if (d < D.days.length) { open(); var c = $('.ha-cue', host); if (c) c.focus({ preventScroll: true }); } else end(); });
      if (foc) { var n = $('.r-n', host) || $('[data-a]', host); if (n) n.focus({ preventScroll: true }); }
    }
    function end() { $('.r-c', host).innerHTML = '<p class="ha-score" tabindex="-1">' + icon('star') + ' Extra device days: ' + extra + '</p>' + box(extra ? 'moderate' : 'normal', extra ? D.some : D.best) + '<button type="button" class="btn btn-ghost ha-ag">' + icon('refresh') + 'Again</button>'; $('.ha-score', host).focus({ preventScroll: true }); each(host, '.ha-ag', start); }
    start();
  }

  /* ------------------------------------------------------------ five moments */
  function Hand(host, data) {
    var D = data.hahand, i, score, m, slip, PIN = [[168, 128], [148, 82], [296, 160], [226, 128], [66, 76]]; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card"><div class="h-c"></div></div>' + fine(D.note);
    var art = bedArt();
    function paint(done) {
      var x = D.items[i];
      $('.h-c', host).innerHTML = bar(i, D.items.length, done) + '<p class="ha-cue" tabindex="-1">' + x.cue + '</p>' +
        svg(360, 214, 'Patient zone with five hand cleaning moments', art + PIN.map(function (p, n) { return '<g class="ha-pin' + (m === n + 1 ? ' on' : '') + '">' + C('hit', p[0], p[1], 23) + C('d', p[0], p[1], 14) + T(p[0], p[1] + 5, n + 1) + '</g>'; }).join(''), 'ha-bed') +
        '<p class="ic-q">' + (m ? (done ? '' : 'With what?') : 'Which moment is it?') + '</p>' + (m ? (done ? '' : '<div class="ha-ab" style="--n:2"><button type="button" data-u="gel">' + icon('hagel') + 'Gel</button><button type="button" data-u="soap">' + icon('hatap') + 'Soap + water</button></div>') : '<div class="ha-ab m" style="--n:5">' + D.names.map(function (t, n) { return '<button type="button" data-m="' + (n + 1) + '"><b>' + (n + 1) + '</b><span>' + esc(t) + '</span></button>'; }).join('') + '</div>') +
        '<div class="h-m" aria-live="polite">' + (done ? box('normal', x.why) : '') + '</div>' + (done ? '<button type="button" class="btn h-n">' + (i < D.items.length - 1 ? 'Next' : 'See score') + icon('right') + '</button>' : '');
      function moment(n) { if (n === x.m) { m = n; paint(); $('[data-u]', host).focus({ preventScroll: true }); } else { slip = 1; $('.h-m', host).innerHTML = box('severe', '<b>Not ' + n + '.</b> That is “' + esc(D.names[n - 1].toLowerCase()) + '”. What did the hands just do, or what comes next?'); } }
      each(host, '[data-m]', function (b) { moment(+b.dataset.m); });
      each(host, '.ha-pin', function (b, n) { if (!m) moment(n + 1); });
      each(host, '[data-u]', function (b) { if (b.dataset.u === x.use) { if (!slip) score += 1; paint(1); $('.h-n', host).focus({ preventScroll: true }); } else { slip = 1; $('.h-m', host).innerHTML = box('severe', x.use === 'gel' ? 'Soap works, but gel is faster and kinder to skin when hands look clean. <b>Pick gel.</b>' : 'Gel is weak here. <b>Think of the germ, or of what you can see.</b>'); } });
      each(host, '.h-n', function () { i += 1; m = 0; slip = 0; if (i < D.items.length) { paint(); $('.ha-cue', host).focus({ preventScroll: true }); } else finish(host, '.h-c', score, D.items.length, D.done, start); });
    }
    function start() { i = 0; score = 0; m = 0; slip = 0; paint(); }
    start();
  }

  /* ------------------------------------------------------------ bundle builder */
  function Bundle(host, data) {
    var D = data.habundle, k = 0, on, last; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card">' + chips(D.sets, D.sets.length, 'b-s') + '<div class="b-c"></div></div>';
    function set(i) { k = i; on = {}; last = null; press($$('.b-s', host), i); D.sets[i].ord = shuffle(D.sets[i].items); paint(); }
    function paint() {
      var X = D.sets[k], good = X.items.filter(function (x) { return x.ok; }).length, n = X.ord.filter(function (x, i) { return x.ok && on[i]; }).length, f = n / good;
      $('.b-c', host).innerHTML = '<div class="ha-sh"><svg viewBox="0 0 60 66" aria-hidden="true"><defs><clipPath id="hash"><path d="M30 3L56 12V32C56 48 45 58 30 64C15 58 4 48 4 32V12Z"/></clipPath></defs><path d="M30 3L56 12V32C56 48 45 58 30 64C15 58 4 48 4 32V12Z" fill="#e9eef4"/><rect clip-path="url(#hash)" x="0" y="' + (66 - 64 * f) + '" width="60" height="66" fill="' + (f === 1 ? '#2f9e44' : '#4dabf7') + '"/><path d="M30 3L56 12V32C56 48 45 58 30 64C15 58 4 48 4 32V12Z" fill="none" stroke="#0b2545" stroke-width="3"/>' + (f === 1 ? '<path d="M18 33l8 8 16 -17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' : '') + '</svg><div><h3>' + esc(X.title) + '</h3><p>' + n + ' of ' + good + ' in place. Two don’t belong.</p></div></div>' +
        '<div class="ha-grid">' + X.ord.map(function (x, i) { return '<button type="button" class="' + (on[i] ? (x.ok ? 'ok' : 'no') : '') + '" data-i="' + i + '">' + (on[i] ? icon(x.ok ? 'check' : 'x') : '') + '<span>' + esc(x.t) + '</span></button>'; }).join('') + '</div><div aria-live="polite">' + (last == null ? '' : box(X.ord[last].ok ? 'normal' : 'severe', X.ord[last].why)) + (f === 1 ? box('normal', X.done, 'star') : '') + '</div>';
      each(host, '.ha-grid button', function (b) { last = +b.dataset.i; on[last] = 1; paint(); $('.ha-grid [data-i="' + last + '"]', host).focus({ preventScroll: true }); });
    }
    each(host, '.b-s', function (b, i) { set(i); }); set(0);
  }

  /* ------------------------------------------------------------ quick calls */
  function Decide(host, data) {
    var D = data.hadecide, i, score; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="q-c"></div></div>' + fine(D.note);
    function paint(a) {
      var x = D.items[i], ok = a === x.ans;
      $('.q-c', host).innerHTML = bar(i, D.items.length, !!a) + '<p class="ha-cue" tabindex="-1">' + x.cue + '</p><div class="ha-ab" style="--n:' + (D.cols || D.opts.length) + '">' + D.opts.map(function (o) { return '<button type="button" data-k="' + o.id + '" class="' + (a ? (o.id === x.ans ? 'yes' : o.id === a ? 'no' : 'dim') : '') + '"' + (a ? ' disabled' : '') + '>' + icon(o.icon) + '<span>' + esc(o.label) + '</span></button>'; }).join('') + '</div><div aria-live="polite">' + (a ? box(ok ? 'normal' : 'severe', (ok ? '<b>Yes.</b> ' : '<b>Not this one.</b> ') + x.why) : '') + '</div>' + (a ? '<button type="button" class="btn q-n">' + (i < D.items.length - 1 ? 'Next' : 'See score') + icon('right') + '</button>' : '');
      each(host, '[data-k]', function (b) { if (b.dataset.k === x.ans) score += 1; paint(b.dataset.k); $('.q-n', host).focus({ preventScroll: true }); });
      each(host, '.q-n', function () { i += 1; if (i < D.items.length) { paint(); $('.ha-cue', host).focus({ preventScroll: true }); } else finish(host, '.q-c', score, D.items.length, D.done, start); });
    }
    function start() { i = 0; score = 0; paint(); }
    start();
  }

  /* ------------------------------------------------------------ chain of infection */
  function Chain(host, data) {
    var D = data.hachain, cut = {}, cur = null, XY = [[180, 42], [286, 88], [286, 172], [180, 218], [74, 172], [74, 88]]; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card ha-2"><div class="c-a"></div><div class="c-t" aria-live="polite"></div></div>' + fine(D.note);
    function paint(foc) {
      var n = Object.keys(cut).filter(function (k) { return cut[k]; }).length, s = '';
      XY.forEach(function (p, i) { var q = XY[(i + 1) % 6], dead = cut[i] || cut[(i + 1) % 6]; s += P('ch-l' + (dead ? ' x' : ''), 'M' + p[0] + ' ' + p[1] + 'L' + q[0] + ' ' + q[1]); });
      s += C('ch-m' + (n ? ' ok' : ''), 180, 130, 40) + (n ? T(180, 127, 'Spread', 'cw') + T(180, 143, 'stopped', 'cw') : T(180, 127, 'Germ', 'cw') + T(180, 143, 'spreads', 'cw'));
      D.links.forEach(function (x, i) { var p = XY[i]; s += '<g class="ch-b' + (cut[i] ? ' x' : '') + (cur === i ? ' on' : '') + '" data-i="' + i + '" role="button" tabindex="0" aria-pressed="' + !!cut[i] + '" aria-label="' + esc(x.label) + '">' + R('b', p[0] - 62, p[1] - 23, 124, 46, 23) + T(p[0], p[1] + 5, (cut[i] ? '✂ ' : (i + 1) + ' ') + x.label) + '</g>'; });
      $('.c-a', host).innerHTML = svg(360, 260, 'Chain of infection, six links, ' + n + ' broken', s, 'ha-chain');
      $('.c-t', host).innerHTML = cur == null ? box('info', D.start) : '<h3>' + esc(D.links[cur].label) + '</h3>' + row([D.links[cur].icon, 'Link', D.links[cur].text]) + (cut[cur] ? row(['check', 'Break it', D.links[cur].cut, 'do']) : box('moderate', 'Link is back. The germ can travel again.'));
      function hit(g) { var i = +g.dataset.i; cut[i] = !cut[i]; cur = i; paint(i); }
      $$('.ch-b', host).forEach(function (g) { g.addEventListener('click', function () { hit(g); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(g); } }); });
      if (foc != null) $$('.ch-b', host)[foc].focus({ preventScroll: true });
    }
    paint();
  }

  /* ------------------------------------------------------------ coverage board */
  function Board(host, data) {
    var D = data.haboard; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card"><p class="ic-q" style="margin-top:0">The lab found</p>' + chips(D.germs, 4, 'g-b') + '<p class="ic-q">Drugs that usually work</p><div class="ha-drugs">' + D.drugs.map(function (d) { return '<div data-d="' + d.id + '"><b>' + esc(d.label) + '</b>' + (d.sub ? '<small>' + esc(d.sub) + '</small>' : '') + '</div>'; }).join('') + '</div><div class="g-t" aria-live="polite"></div></div>' + fine(D.note);
    function show(i) { var g = D.germs[i]; press($$('.g-b', host), i); $$('[data-d]', host).forEach(function (e) { var k = e.dataset.d; e.className = g.hits.indexOf(k) >= 0 ? 'on' : (g.maybe || []).indexOf(k) >= 0 ? 'mb' : ''; }); $('.g-t', host).innerHTML = box('info', g.text); }
    each(host, '.g-b', function (b, i) { show(i); }); show(0);
  }

  /* ------------------------------------------------------------ 24-hour ring */
  function arc(a, b, r) { function pt(h) { var t = (h / 24) * 2 * Math.PI - Math.PI / 2; return (130 + r * Math.cos(t)).toFixed(1) + ' ' + (130 + r * Math.sin(t)).toFixed(1); } var l = b - a; return 'M' + pt(a) + 'A' + r + ' ' + r + ' 0 ' + (l > 12 ? 1 : 0) + ' 1 ' + pt(b); }
  function Ring(host, data) {
    var D = data.haring; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card">' + chips(D.views, D.views.length) + '<div class="ha-2 g-a"></div></div>' + fine(D.note);
    function show(i) {
      var V = D.views[i], s = P('rg-n', arc(-3, 7, 116)) + P('rg-d', arc(7, 21, 116)) + '<circle class="rg-t" cx="130" cy="130" r="92"/>';
      V.sleep.forEach(function (p) { s += P('rg-s', arc(p[0], p[1], 92)); });
      [[0, '00'], [6, '06'], [12, '12'], [18, '18']].forEach(function (h) { var t = h[0] / 24 * 2 * Math.PI - Math.PI / 2; s += T(130 + 66 * Math.cos(t), 135 + 66 * Math.sin(t), h[1], 'rg-h'); });
      s += T(130, 126, V.total, 'rg-b') + T(130, 146, 'sleep in 24 h', 'rg-u');
      press($$('.p-b', host), i);
      $('.g-a', host).innerHTML = svg(260, 260, V.label + ': ' + V.total + ' of sleep in ' + V.sleep.length + ' pieces', s, 'ha-ring') + '<div aria-live="polite">' + box(V.sev, '<b>' + V.sleep.length + (V.sleep.length > 1 ? ' pieces, longest ' : ' piece of ') + esc(V.long) + '.</b> ' + V.text, 'hamoon') + '</div>';
    }
    each(host, '.p-b', function (b, i) { show(i); }); show(1);
  }

  /* ------------------------------------------------------------ room sliders: a sketch */
  function roomAt(s) { var piece = 480 / (s.wakes + 1), deep = clamp(1 - Math.max(0, s.db - 35) / 45 - s.lux * .15, .1, 1); return { piece: Math.round(piece), deep: deep }; }
  function Room(host, data) {
    var D = data.haroom, st = Object.assign({}, D.start); host.classList.add('ic', 'ha');
    function sl(k, l, a, b, step) { return '<label class="ic-lab"><span>' + l + '</span><b data-o="' + k + '"></b></label><div class="ic-rng"><input type="range" class="rng-neu" data-k="' + k + '" min="' + a + '" max="' + b + '" step="' + step + '" value="' + st[k] + '" aria-label="' + l + '"></div>'; }
    host.innerHTML = '<div class="card"><div class="m-a"></div><div class="m-bar"></div><div class="ic-ends"><span>22:00</span><span>06:00</span></div>' + sl('db', 'Noise', 30, 85, 5) + sl('lux', 'Light', 0, D.lux.length - 1, 1) + sl('wakes', 'Wake-ups by us', 0, 12, 1) + '<div class="m-t" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var M = roomAt(st), n = st.wakes + 1, l = st.lux, dbt = st.db <= 35 ? 'WHO goal range' : st.db <= 45 ? 'quiet talk' : st.db < 65 ? 'usual ICU night' : st.db < 80 ? 'loud talk, alarms' : 'alarm at the ear';
      $('[data-o="db"]', host).textContent = st.db + ' dB: ' + dbt; $('[data-o="lux"]', host).textContent = D.lux[l]; $('[data-o="wakes"]', host).textContent = st.wakes;
      var bg = ['#141f3a', '#2d3c63', '#8fa3c7', '#f3f6fb'][l], fg = l < 2 ? '#fff' : '#0b2545', w = Math.round((st.db - 30) / 11), s = '<rect width="340" height="104" rx="14" fill="' + bg + '"/>' + (l ? '<path d="M150 0h40l' + (l * 14) + ' 104h-' + (40 + l * 28) + 'z" fill="#ffe066" opacity="' + (.12 + l * .1) + '"/><rect x="146" y="0" width="48" height="7" rx="3" fill="#ffd43b"/>' : '<path d="M170 16a12 12 0 1 0 12 18a14 14 0 0 1 -12 -18z" fill="#ffe8a3"/>');
      s += '<rect x="236" y="22" width="44" height="32" rx="5" fill="#0b1626" stroke="' + fg + '" stroke-width="2"/><path d="M241 40h8l4 -10 6 16 4 -6h12" fill="none" stroke="#51cf66" stroke-width="2.500"/>'; for (var i = 0; i < w; i++) s += '<path d="M' + (288 + i * 8) + ' ' + (32 - i * 4) + 'q' + (5 + i) + ' ' + (6 + i * 4) + ' 0 ' + (12 + i * 8) + '" fill="none" stroke="#ff922b" stroke-width="3" stroke-linecap="round"/>';
      s += '<rect x="30" y="80" width="200" height="12" rx="5" fill="#7c93ab"/><rect x="34" y="62" width="50" height="20" rx="9" fill="#fff" stroke="#9fb1c4"/><path d="M80 80q4 -20 24 -20l100 6q18 4 20 14z" fill="#9cc3e6"/><circle cx="66" cy="56" r="15" fill="#c68a5f"/><path d="M52 50q4 -12 16 -10q10 0 12 8q-14 -4 -28 2z" fill="#3a2c22"/>' + (M.piece >= 90 && st.db < 65 && l < 3 ? '<path d="M58 57q3 3 6 0M69 57q3 3 6 0" stroke="#3a2417" stroke-width="2" fill="none"/>' : '<circle cx="61" cy="56" r="2.200" fill="#21130b"/><circle cx="72" cy="56" r="2.200" fill="#21130b"/>');
      $('.m-a', host).innerHTML = '<svg class="ic-svg ha-room" viewBox="0 0 340 104" role="img" aria-label="Room at night, ' + esc(D.lux[l]) + ', ' + st.db + ' decibels">' + s + '</svg>';
      var g = ''; for (i = 0; i < n; i++) g += '<i style="background:' + (M.piece < 90 ? '#c2c9d6' : M.deep > .6 ? '#4263eb' : M.deep > .35 ? '#748ffc' : '#bac8ff') + '"></i>'; $('.m-bar', host).innerHTML = g;
      var sev = M.piece >= 90 && M.deep > .6 ? 'normal' : M.piece >= 90 ? 'moderate' : 'severe', mn = M.piece >= 60 ? Math.floor(M.piece / 60) + ' h' + (M.piece % 60 ? ' ' + (M.piece % 60) + ' min' : '') : M.piece + ' min';
      $('.m-t', host).innerHTML = box(sev, '<b>Longest piece: about ' + mn + '.</b> ' + (M.piece < 90 ? 'Too short for one full sleep cycle (about 90 minutes).' : M.deep > .6 ? 'Room for deep sleep and dreams.' : 'Long enough, but light and shallow. Turn down noise and light.'), 'hamoon');
    }
    $$('input', host).forEach(function (r) { r.addEventListener('input', function () { st[r.dataset.k] = +r.value; paint(); }); }); paint();
  }

  /* ------------------------------------------------------------ night plan */
  function pieces(from, to, stops) { var a = [from].concat(stops.slice().sort(function (x, y) { return x - y; }), [to]), p = []; for (var i = 1; i < a.length; i++) if (a[i] > a[i - 1]) p.push([a[i - 1], a[i]]); return p; }
  function hm(h) { h = h % 24; var m = Math.round((h % 1) * 60); return (h < 10 ? '0' : '') + Math.floor(h) + ':' + (m < 10 ? '0' : '') + m; }
  function Night(host, data) {
    var D = data.hanight, on = {}, cur = null; host.classList.add('ic', 'ha');
    host.innerHTML = '<div class="card"><div class="n-a"></div><div class="ha-grid n-g"></div><div class="n-t" aria-live="polite"></div></div>' + fine(D.note);
    function paint(foc) {
      var gone = {}, X = cur && D.items.filter(function (x) { return x.id === cur; })[0]; D.items.forEach(function (x) { if (on[x.id]) x.cuts.forEach(function (h) { gone[h] = 1; }); });
      var stops = D.stops.filter(function (h) { return !gone[h]; }), pc = pieces(D.from, D.to, stops), long = Math.max.apply(null, pc.map(function (p) { return p[1] - p[0]; })), n = D.items.filter(function (x) { return on[x.id]; }).length, all = n === D.items.length, span = D.to - D.from, s = '', h;
      function X0(t) { return 10 + (t - D.from) / span * 320; }
      s += '<rect width="340" height="92" rx="14" fill="#141f3a"/>' + T(170, 20, 'Longest sleep: ' + (long % 1 ? Math.floor(long) + ' h ' + Math.round(long % 1 * 60) + ' min' : long + ' h'), 'nt-b');
      pc.forEach(function (p) { var w = X0(p[1]) - X0(p[0]) - 3; s += '<rect x="' + (X0(p[0]) + 1.5) + '" y="34" width="' + w + '" height="26" rx="6" fill="' + (p[1] - p[0] >= 1.5 ? '#5c7cfa' : '#56648a') + '"/>'; });
      stops.forEach(function (t) { s += '<circle cx="' + X0(t) + '" cy="47" r="7" fill="#ff922b" stroke="#141f3a" stroke-width="2"/>'; });
      for (h = D.from; h <= D.to; h += 2) s += T(clamp(X0(h), 24, 316), 80, hm(h), 'nt-h');
      $('.n-a', host).innerHTML = '<svg class="ic-svg ha-night" viewBox="0 0 340 92" role="img" aria-label="Night with ' + stops.length + ' interruptions, longest sleep ' + long + ' hours">' + s + '</svg>';
      $('.n-g', host).innerHTML = D.items.map(function (x) { return '<button type="button" class="' + (on[x.id] ? 'ok' : '') + '" aria-pressed="' + !!on[x.id] + '" data-n="' + x.id + '">' + icon(on[x.id] ? 'check' : x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('');
      $('.n-t', host).innerHTML = box(all ? 'normal' : n ? 'mild' : 'severe', all && !X ? D.end : X && on[cur] ? X.text : n ? D.mid : D.start, 'hamoon') + (all && X ? box('normal', D.end, 'star') : '');
      each(host, '[data-n]', function (b) { cur = b.dataset.n; on[cur] = !on[cur]; paint(cur); });
      if (foc) $('[data-n="' + foc + '"]', host).focus({ preventScroll: true });
    }
    paint();
  }

  function foldRefs() {
    var l = $('.refs ul') || $('.refs ol'); if (!l) return; var d = document.createElement('details'), m = document.createElement('summary'); d.className = 'ic-refs';
    m.textContent = 'Show the ' + l.children.length + ' sources'; l.parentNode.insertBefore(d, l); d.appendChild(m); d.appendChild(l);
  }
  [['hatabs', Tabs], ['hamap', Map], ['hadays', Days], ['haround', Round], ['hahand', Hand], ['habundle', Bundle], ['hadecide', Decide], ['hachain', Chain], ['haboard', Board], ['haring', Ring], ['haroom', Room], ['hanight', Night]].forEach(function (c) { S.register(c[0], c[1], c[0]); });
  window.HaiUI = { range: range, roomAt: roomAt, pieces: pieces, foldRefs: foldRefs };
})();
