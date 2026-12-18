/*!
 * LessonUI — generic components for the SHORTER lesson formats (Standard, Quick), as ShockUI add-ons.
 * Pure vanilla JS, no dependencies, offline. Any area of the site can use them (not only cardiovascular).
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css (+ cardio.css if cardio components are used) + lesson.css, then site/curriculum.js,
 *   site/site.js, shock/shock.js, (cardio/cardio.js), THIS file, then the page data file (window.SHOCK_DATA), then
 *   ShockUI.mount(window.SHOCK_DATA). Put component names in page.sections[].components. A component whose data key is
 *   missing is skipped with a console.warn (same rule as shock.js).
 *
 * ============================================================ LESSON FORMATS  (length follows exam weight)
 *   Every format: shared site header + search, back nav "← <Area>" | Home, breadcrumb "Home › <Area> › <n>. <title>",
 *   hero with eyebrow "CCRN test plan · <Area> <n>" and the badge page.format = {type, min} ("Lesson format: X · ~N min"),
 *   sticky section nav, "On the CCRN exam" panel (verbatim test-plan item names), end nav card, AMA references +
 *   disclaimer (education only; follow local protocols). Fictional patients only.
 *
 *   FULL (~45–60 min; 'full' tier; e.g. modules/cardiovascular/acs.html, heart-failure.html, shock/hypovolemic.html)
 *     Watch (3D journey) → Bedside (monitor + patient hotspots) → Inside the body → topic sections → Fix it
 *     (steps + meds) → What's next? (guided simulator) → Test (exam panel + 12–15 questions) → Refs.
 *
 *   STANDARD (~20–25 min; no 3D journey; about half a full lesson; e.g. modules/cardiovascular/aortic.html)
 *     1 Key picture   ONE strong interactive hero infographic of the condition (topic component, e.g. 'aorta').
 *     2 Bedside       compact monitor + patient hotspots ('bedside', reuse) OR a signs card grid ('tiles') + one small
 *                     topic widget if it teaches an exam point (e.g. 'armbp').
 *     3 Topic sections what the exam needs for this topic (1–2 components; e.g. 'titrate', 'repair').
 *     4 Fix it        nursing priority steps ('steps', data.fix) + Give / Hold-if cards ('meds').
 *     5 Watch for     complications / red flags ('redflags').
 *     6 Mini case     3–5 "What's next?" steps ('case').
 *     7 Test          'exam' + 'quiz' (8 questions).        8 Refs (footer).
 *
 *   QUICK (~5 min; one screen-ish; e.g. modules/cardiovascular/vascular-interventions.html)
 *     1 At a glance   one tap-to-flip deck ('flashcards').
 *     2 Must-know     5 nursing points as icon chips ('points').
 *     3 Red flags     ('redflags').
 *     4 Test          'exam' + 'quiz' (5 questions with rationale).   5 Refs (footer).
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   titrate   { intro? (html), gauges:[{key, label, unit, min, max, lo, hi (target band), target? (band label), start, dec?}],
 *               actions:[{id, label, sub?, icon?, apply(st) -> {text (html), sev}}]  (st = {<gauge key>: value, given:{id: n}};
 *                 apply() changes st in place; values are clamped to the gauge range),
 *               meter?:{label, calc(st) -> 0..1, lo?, hi? (end labels)}, goal:{test(st) -> bool, text (html)}, labels?:{reset, log} }
 *   case      { title, intro (html), tiles?:[{key, label, unit?}] (default HR, BP, MAP, SpO₂, RR; key 'bp' = sbp/dbp, 'map' calc),
 *               ranges? ({key:{lo, hi, critLo, critHi}}), start:{vitals},
 *               steps:[{label (2–3 words; tracker chip shows only the number until done), cue (html), vitals? (applied when the
 *                       step opens), ask? (default "What's next?"), options:[{text, ok?: true, why (html)}] (shuffled),
 *                       after?:{vitals after the right answer}}],
 *               summary (html), labels?:{eyebrow, next, done, again} }
 *               A wrong choice is not applied: it shows why and counts as a retry.
 *   flashcards { labels?:{tap, flipAll, flipBack}, items:[{id, title, sub?, icon?, tag?, art? (html: small inline SVG),
 *               front (html), back:{title?, groups:[{label, icon?, sev?, items:[html]}]}}] }
 *   points    { items:[{icon, label, text (html), sev?}] }   icon chips; tap one for its 1–2 line detail
 *   redflags  { labels?:{signs, do, all}, filters?:[{id, label}], start? (filter id shown first; default all), items:[{icon?, label, when?, sev, group? (filter id; '*' = shown under every filter),
 *               signs:[html], do:[html]}] }
 *
 * PUBLIC: window.LessonUI = { formats }  (format names + typical minutes, used by docs/tests)
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('LessonUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars;
  var icon = S.icon;
  U.addIcons({
    flip: '<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
    pill: '<g transform="rotate(-35 12 12)"><rect x="2.5" y="8" width="19" height="8" rx="4"/><path d="M6.5 8H12v8H6.5a4 4 0 0 1 0-8z" fill="currentColor"/></g>',
    vessel: '<path d="M2 8h20M2 16h20"/><path d="M9 8c1 2 3 3 6 3v-3" fill="currentColor"/>',
    neck: '<path d="M8 3c0 4-1 6-1 9s1 5 1 9M16 3c0 4 1 6 1 9s-1 5-1 9"/><path d="M12 6v12" stroke-dasharray="2 2"/>',
    airway: '<path d="M12 2v9M12 11c-2 0-4 2-5 5s-1 5 1 6M12 11c2 0 4 2 5 5s1 5-1 6"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
    ruler: '<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>'
  });
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function fn(v) { var a = Array.prototype.slice.call(arguments, 1); return typeof v === 'function' ? v.apply(null, a) : v; }

  /* ------------------------------------------------------------ titrate: gauges with a target band + drug buttons */
  function Titrate(host, data) {
    var T = data.titrate, Lb = Object.assign({ reset: 'Start over', log: 'What happened' }, T.labels || {}), st, log;
    host.classList.add('tt');
    host.innerHTML = (T.intro ? '<p class="tt-intro">' + T.intro + '</p>' : '') +
      '<div class="tt-grid"><div class="card tt-mon"><div class="tt-gs">' + T.gauges.map(function (g) {
        var span = g.max - g.min, lo = (g.lo - g.min) / span * 100, hi = (g.hi - g.min) / span * 100;
        return '<div class="tt-g" data-k="' + esc(g.key) + '"><div class="tt-gh"><span class="tt-gl">' + esc(g.label) + '</span><span class="tt-gv" aria-live="polite"><b>--</b> <small>' + esc(g.unit || '') + '</small></span></div>' +
          '<div class="tt-track" aria-hidden="true"><i class="tt-band" style="left:' + lo + '%;width:' + (hi - lo) + '%"></i><i class="tt-mark"></i></div>' +
          '<div class="tt-ends" aria-hidden="true"><span>' + g.min + '</span><span class="tt-tg">target ' + esc(g.target || (g.lo + '–' + g.hi)) + '</span><span>' + g.max + '</span></div></div>';
      }).join('') + '</div>' +
      (T.meter ? '<div class="tt-meter"><div class="tt-gh"><span class="tt-gl">' + esc(T.meter.label) + '</span><span class="tt-mv"></span></div><div class="tt-mtrack" aria-hidden="true"><i></i></div>' +
        '<div class="tt-ends" aria-hidden="true"><span>' + esc(T.meter.lo || 'low') + '</span><span>' + esc(T.meter.hi || 'high') + '</span></div></div>' : '') +
      '<div class="tt-goal" aria-live="polite"></div></div>' +
      '<div class="card tt-side"><div class="tt-acts" role="group" aria-label="Give">' + T.actions.map(function (a) {
        return '<button type="button" class="tt-a" data-id="' + esc(a.id) + '">' + icon(a.icon || 'syringe') + '<span><b>' + esc(a.label) + '</b>' + (a.sub ? '<small>' + esc(a.sub) + '</small>' : '') + '</span></button>';
      }).join('') + '</div><p class="eyebrow tt-lh">' + icon('list') + esc(Lb.log) + '</p><ol class="tt-log" aria-live="polite"></ol>' +
      '<button type="button" class="btn btn-ghost btn-sm tt-reset">' + icon('refresh') + esc(Lb.reset) + '</button></div></div>';
    function paint() {
      T.gauges.forEach(function (g) {
        var v = st[g.key], box = $('.tt-g[data-k="' + g.key + '"]', host), inb = v >= g.lo && v <= g.hi;
        $('.tt-gv b', box).textContent = g.dec ? v.toFixed(g.dec) : Math.round(v);
        $('.tt-mark', box).style.left = ((v - g.min) / (g.max - g.min) * 100) + '%';
        box.classList.toggle('in', inb); box.classList.toggle('hi', v > g.hi); box.classList.toggle('lo', v < g.lo);
      });
      if (T.meter) {
        var m = clamp(T.meter.calc(st), 0, 1);
        $('.tt-mtrack i', host).style.width = (m * 100) + '%';
        $('.tt-mtrack', host).style.setProperty('--m', m > 0.66 ? '#c92a2a' : m > 0.4 ? '#f08c00' : '#2f9e44');
        $('.tt-mv', host).textContent = m > 0.66 ? 'High' : m > 0.4 ? 'Moderate' : 'Low';
      }
      var ok = T.goal.test(st);
      $('.tt-goal', host).innerHTML = ok ? '<p class="tt-ok">' + icon('check') + '<span>' + T.goal.text + '</span></p>' : '';
      $('.tt-log', host).innerHTML = log.slice(0, 4).map(function (l) { return '<li style="' + sevVars(l.sev || 'info') + '">' + l.text + '</li>'; }).join('');
    }
    function reset() {
      st = { given: {} }; log = [];
      T.gauges.forEach(function (g) { st[g.key] = g.start; });
      paint();
    }
    $$('.tt-a', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var a = T.actions.filter(function (x) { return x.id === b.dataset.id; })[0];
        var r = a.apply(st) || {};
        st.given[a.id] = (st.given[a.id] || 0) + 1;
        T.gauges.forEach(function (g) { st[g.key] = clamp(st[g.key], g.min, g.max); });
        log.unshift({ text: '<b>' + esc(a.label) + ':</b> ' + (r.text || ''), sev: r.sev });
        paint();
      });
    });
    $('.tt-reset', host).addEventListener('click', reset);
    reset();
  }

  /* ------------------------------------------------------------ case: lightweight "What's next?" mini case */
  var CASE_TILES = [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }];
  var CASE_R = { hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, sbp: { lo: 90, hi: 140, critLo: 80, critHi: 180 }, map: { lo: 65, hi: 105, critLo: 60, critHi: 130 }, spo2: { lo: 94, critLo: 90 }, rr: { lo: 12, hi: 20, critLo: 8, critHi: 28 } };
  function Case(host, data) {
    var C = data.case, Lb = Object.assign({ eyebrow: 'Mini case', next: 'Next', done: 'Case complete', again: 'Run it again', ask: 'What\'s next?' }, C.labels || {});
    var tiles = C.tiles || CASE_TILES, R = Object.assign({}, CASE_R, C.ranges || {}), v, i, tries, first, order;
    host.classList.add('cs');
    host.innerHTML = '<div class="card cs-card"><div class="cs-top"><span class="eyebrow">' + icon('user') + esc(Lb.eyebrow) + '</span><ol class="cs-track" aria-label="Steps"></ol></div>' +
      '<h3 class="cs-title">' + esc(C.title) + '</h3><p class="cs-intro">' + C.intro + '</p>' +
      '<div class="cs-vit" role="group" aria-label="Vital signs">' + tiles.map(function (t) {
        return '<div class="cs-t" data-k="' + esc(t.key) + '"><small>' + esc(t.label) + '</small><b>--</b>' + (t.unit ? '<em>' + esc(t.unit) + '</em>' : '') + '</div>';
      }).join('') + '</div><div class="cs-body" aria-live="polite"></div></div>';
    function status(k, x) {
      var r = R[k === 'bp' ? 'sbp' : k]; if (!r || x == null) return 'ok';
      if ((r.critLo != null && x < r.critLo) || (r.critHi != null && x > r.critHi)) return 'crit';
      if ((r.lo != null && x < r.lo) || (r.hi != null && x > r.hi)) return 'warn';
      return 'ok';
    }
    function paintV() {
      tiles.forEach(function (t) {
        var box = $('.cs-t[data-k="' + t.key + '"]', host), x, txt;
        if (t.key === 'bp') { x = v.sbp; txt = v.sbp != null ? Math.round(v.sbp) + '/' + Math.round(v.dbp) : '--'; }
        else if (t.key === 'map') { x = v.sbp != null ? Math.round(v.dbp + (v.sbp - v.dbp) / 3) : null; txt = x == null ? '--' : String(x); }
        else { x = v[t.key]; txt = x == null ? '--' : String(x); }
        $('b', box).textContent = txt;
        box.className = 'cs-t st-' + status(t.key, typeof x === 'number' ? x : null);
      });
    }
    function track() {
      $('.cs-track', host).innerHTML = C.steps.map(function (s, n) {
        var done = n < i;
        return '<li class="' + (done ? 'done' : n === i ? 'cur' : '') + '"' + (n === i ? ' aria-current="step"' : '') + '>' + (done ? icon('check') + '<span>' + esc(s.label) + '</span>' : '<span>' + (n + 1) + '</span>') + '</li>';
      }).join('');
    }
    function step() {
      var s = C.steps[i];
      if (s.vitals) Object.assign(v, s.vitals);
      paintV(); track();
      order = shuffle(s.options.map(function (o, n) { return n; }));
      tries = 0;
      $('.cs-body', host).innerHTML = '<p class="cs-n eyebrow">Step ' + (i + 1) + ' of ' + C.steps.length + '</p><p class="cs-cue">' + fn(s.cue) + '</p>' +
        '<h4 class="cs-ask" tabindex="-1">' + esc(s.ask || Lb.ask) + '</h4><div class="cs-opts">' + order.map(function (n) {
          return '<button type="button" class="cs-o" data-n="' + n + '">' + esc(s.options[n].text) + '</button>';
        }).join('') + '</div><div class="cs-fb"></div>';
      $$('.cs-o', host).forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
    }
    function pick(b) {
      var s = C.steps[i], o = s.options[+b.dataset.n], fb = $('.cs-fb', host);
      if (b.disabled) return;
      if (!o.ok) {
        tries += 1; b.disabled = true; b.classList.add('no');
        fb.innerHTML = '<p class="cs-why cs-bad">' + icon('x') + '<span><b>Not yet.</b> ' + o.why + '</span></p>';
        return;
      }
      if (!tries) first += 1;
      b.classList.add('yes');
      $$('.cs-o', host).forEach(function (x) { x.disabled = true; });
      if (s.after) { Object.assign(v, s.after); paintV(); }
      var last = i === C.steps.length - 1;
      fb.innerHTML = '<p class="cs-why cs-good">' + icon('check') + '<span><b>Right.</b> ' + o.why + '</span></p>' +
        '<button type="button" class="btn cs-next">' + (last ? esc(Lb.done) + icon('check') : esc(Lb.next) + icon('right')) + '</button>';
      $('.cs-next', host).addEventListener('click', function () { i += 1; if (last) end(); else { step(); $('.cs-ask', host).focus({ preventScroll: true }); } });
    }
    function end() {
      track();
      $('.cs-body', host).innerHTML = '<div class="cs-end"><h4 tabindex="-1">' + icon('star') + esc(Lb.done) + ': ' + first + ' / ' + C.steps.length + ' right first time</h4>' +
        (C.summary ? '<p>' + C.summary + '</p>' : '') + '<button type="button" class="btn btn-ghost cs-again">' + icon('refresh') + esc(Lb.again) + '</button></div>';
      $('.cs-end h4', host).focus({ preventScroll: true });
      $('.cs-again', host).addEventListener('click', start);
    }
    function start() { v = Object.assign({}, C.start); i = 0; first = 0; step(); }
    start();
  }

  /* ------------------------------------------------------------ flashcards: tap-to-flip deck */
  function Flashcards(host, data) {
    var F = data.flashcards, Lb = Object.assign({ tap: 'Tap a card to flip it', flipAll: 'Flip all', flipBack: 'Flip back' }, F.labels || {}), seen = {};
    host.classList.add('fc');
    host.innerHTML = '<div class="fc-bar"><p class="fc-h">' + icon('flip') + '<span>' + esc(Lb.tap) + '</span></p><span class="fc-swipe">Swipe for more →</span><span class="fc-seen" aria-live="polite"></span>' +
      '<button type="button" class="chip-b chip-sm fc-all" aria-pressed="false">' + icon('flip') + '<span>' + esc(Lb.flipAll) + '</span></button></div>' +
      '<div class="fc-g">' + F.items.map(function (c) {
        return '<button type="button" class="fc-c" data-id="' + esc(c.id) + '" aria-pressed="false" aria-label="' + esc(c.title) + ': flip card"><span class="fc-in">' +
          '<span class="fc-f">' + (c.tag ? '<em class="fc-tag">' + esc(c.tag) + '</em>' : '') + '<span class="fc-n">' + icon(c.icon || 'vessel') + '<b>' + esc(c.title) + '</b></span>' +
          (c.sub ? '<small class="fc-sub">' + esc(c.sub) + '</small>' : '') + (c.art ? '<span class="fc-art" aria-hidden="true">' + c.art + '</span>' : '') +
          '<span class="fc-x">' + c.front + '</span><span class="fc-flip">' + icon('flip') + 'Nursing care</span></span>' +
          '<span class="fc-b"><span class="fc-n">' + icon(c.icon || 'vessel') + '<b>' + esc(c.back.title || c.title) + '</b></span>' + c.back.groups.map(function (g) {
            return '<span class="fc-grp" style="' + sevVars(g.sev || 'info') + '"><span class="fc-gl">' + (g.icon ? icon(g.icon) : '') + esc(g.label) + '</span><ul>' + g.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></span>';
          }).join('') + '<span class="fc-flip">' + icon('flip') + 'Front</span></span></span></button>';
      }).join('') + '</div>';
    function count() { var n = Object.keys(seen).length; $('.fc-seen', host).textContent = n + ' / ' + F.items.length + ' flipped'; }
    function set(b, on) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on); if (on) seen[b.dataset.id] = 1; }
    $$('.fc-c', host).forEach(function (b) { b.addEventListener('click', function () { set(b, b.getAttribute('aria-pressed') !== 'true'); count(); }); });
    $('.fc-all', host).addEventListener('click', function () {
      var on = this.getAttribute('aria-pressed') !== 'true';
      this.setAttribute('aria-pressed', on ? 'true' : 'false');
      $('span', this).textContent = on ? Lb.flipBack : Lb.flipAll;
      $$('.fc-c', host).forEach(function (b) { set(b, on); }); count();
    });
    count();
  }

  /* ------------------------------------------------------------ points: must-know icon chips */
  function Points(host, data) {
    var P = data.points;
    host.classList.add('pt');
    host.innerHTML = '<div class="pt-g" role="group" aria-label="Must-know points">' + P.items.map(function (p, n) {
      return '<button type="button" class="pt-c" data-i="' + n + '" aria-pressed="false" style="' + sevVars(p.sev || 'info') + '"><span class="pt-ic">' + icon(p.icon || 'check') + '<span class="pt-n">' + (n + 1) + '</span></span><span class="pt-l">' + esc(p.label) + '</span></button>';
    }).join('') + '</div><div class="card pt-d" aria-live="polite"></div>';
    function show(n) {
      var p = P.items[n];
      pressed($$('.pt-c', host), function (b) { return +b.dataset.i === n; });
      $('.pt-d', host).setAttribute('style', sevVars(p.sev || 'info'));
      $('.pt-d', host).innerHTML = '<p class="pt-dh">' + icon(p.icon || 'check') + '<b>' + esc(p.label) + '</b></p><p class="pt-dx">' + p.text + '</p>';
    }
    $$('.pt-c', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }

  /* ------------------------------------------------------------ redflags: expandable warning cards */
  function Redflags(host, data) {
    var R = data.redflags, Lb = Object.assign({ signs: 'Signs', do: 'Do now', all: 'All', open: 'Open all', close: 'Close all' }, R.labels || {});
    host.classList.add('rf');
    host.innerHTML = '<div class="rf-bar">' + (R.filters ? '<div class="rf-f" role="group" aria-label="Show"><button type="button" class="chip-b chip-sm" data-g="*" aria-pressed="true">' + esc(Lb.all) + '</button>' + R.filters.map(function (f) {
      return '<button type="button" class="chip-b chip-sm" data-g="' + esc(f.id) + '" aria-pressed="false">' + esc(f.label) + '</button>';
    }).join('') + '</div>' : '<span></span>') + '<button type="button" class="chip-b chip-sm rf-all" aria-pressed="false">' + esc(Lb.open) + '</button></div>' +
      '<div class="rf-g">' + R.items.map(function (it, n) {
        return '<div class="rf-c card" data-g="' + esc(it.group || '') + '" style="' + sevVars(it.sev || 'critical') + '"><button type="button" class="rf-b" aria-expanded="false" aria-controls="rfd' + n + '">' + icon(it.icon || 'warn') +
          '<span class="rf-l"><b>' + esc(it.label) + '</b>' + (it.when ? '<small>' + esc(it.when) + '</small>' : '') + '</span>' + icon('right', 'rf-ch') + '</button>' +
          '<div class="rf-d" id="rfd' + n + '" hidden><p class="rf-k">' + esc(Lb.signs) + '</p><ul>' + it.signs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
          '<p class="rf-k rf-do">' + esc(Lb.do) + '</p><ul>' + it.do.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div></div>';
      }).join('') + '</div>';
    function setOpen(c, on) { $('.rf-d', c).hidden = !on; $('.rf-b', c).setAttribute('aria-expanded', on ? 'true' : 'false'); c.classList.toggle('on', on); }
    $$('.rf-b', host).forEach(function (b) { b.addEventListener('click', function () { setOpen(b.parentNode, b.getAttribute('aria-expanded') !== 'true'); }); });
    $('.rf-all', host).addEventListener('click', function () {
      var on = this.getAttribute('aria-pressed') !== 'true';
      this.setAttribute('aria-pressed', on ? 'true' : 'false'); this.textContent = on ? Lb.close : Lb.open;
      $$('.rf-c', host).forEach(function (c) { if (!c.hidden) setOpen(c, on); });
    });
    $$('.rf-f .chip-b', host).forEach(function (f) {
      f.addEventListener('click', function () {
        var g = f.dataset.g;
        pressed($$('.rf-f .chip-b', host), function (x) { return x === f; });
        $$('.rf-c', host).forEach(function (c) { c.hidden = g !== '*' && c.dataset.g !== g && c.dataset.g !== '*'; });
      });
    });
    // optional R.start = filter id shown first (shorter page on phones); default = All
    var st0 = R.start && $('.rf-f .chip-b[data-g="' + R.start + '"]', host); if (st0) st0.click();
  }

  S.register('titrate', Titrate, 'titrate');
  S.register('case', Case, 'case');
  S.register('flashcards', Flashcards, 'flashcards');
  S.register('points', Points, 'points');
  S.register('redflags', Redflags, 'redflags');
  window.LessonUI = { formats: { full: { min: [45, 60] }, standard: { min: [20, 25] }, quick: { min: [5, 5] } } };
})();
