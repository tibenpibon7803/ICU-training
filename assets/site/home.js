/* ICU Training — home page rendering: area cards, test-plan outline, filters, deep links (#t-slug). */
(function () {
  'use strict';
  var C = window.CURRICULUM, ICU = window.ICU;
  if (!C || !ICU) return;
  var esc = ICU.esc, $ = function (s, r) { return (r || document).querySelector(s); };
  var maxW = Math.max.apply(null, C.areas.map(function (a) { return a.weight; }));

  /* stats */
  var nTopics = 0, nLive = 0;
  C.areas.forEach(function (a) { a.groups.forEach(function (g) { g.topics.forEach(function (t) { if (!t.skill) nTopics++; }); }); });
  nLive = document.querySelectorAll('.live .lcard').length + (C.skills ? C.skills.lessons.length : 0);   // the skills live in the room
  var st = function (k, v) { var el = $('[data-stat="' + k + '"]'); if (el) el.textContent = v; };
  st('areas', C.areas.length); st('topics', nTopics); st('live', nLive);
  if (C.skills) st('labs', C.skills.groups.reduce(function (n, g) { return n + g.items.length; }, 0));

  function areaTopics(a) { var l = []; a.groups.forEach(function (g) { l = l.concat(g.topics); }); return l; }
  // numbered test-plan topics only (skill pages, t.skill, are extras and not counted)
  function planTopics(a) { return areaTopics(a).filter(function (t) { return !t.skill; }); }

  /* area cards + jump chips; each card has a Test bank strip under it (a sibling link: links can't nest) */
  function testbankStrip(a) {
    var sets = (C.testbank || []).filter(function (s) { return s.area === a.id; });
    if (!sets.length) return '';
    var n = sets.reduce(function (k, s) { return k + (s.same ? 0 : s.n); }, 0);   // unique questions (the exam simulation reuses a set)
    return '<a class="acard-tb" href="testbank/index.html#' + a.id + '" style="--ac:' + ICU.areaColor[a.id] + '">' + ICU.icon('list') + 'Test bank<span>' + sets.length + ' set' + (sets.length > 1 ? 's' : '') + ' · ' + n + ' questions</span></a>';
  }
  $('[data-home="areas"]').innerHTML = C.areas.map(function (a) {
    var ts = planTopics(a), live = ts.filter(function (t) { return t.status === 'live'; }).length;
    var tb = testbankStrip(a);
    return (tb ? '<div class="acard-wrap">' : '') + '<a class="acard" href="#' + a.id + '" style="--ac:' + ICU.areaColor[a.id] + '">' +
      '<span class="acard-top"><span class="acard-ic">' + ICU.icon(a.icon) + '</span><span><span class="acard-code">' + (a.domain === 'pcep' ? 'II · PROFESSIONAL' : a.code + ' · CLINICAL JUDGMENT') + '</span><h3>' + esc(a.title) + '</h3></span>' +
      '<span class="acard-pct">' + a.weight + '<small style="font-size:.55em">%</small></span></span>' +
      '<span class="wbar" role="img" aria-label="' + a.weight + ' percent of the exam"><i style="--w:' + (a.weight / maxW * 100).toFixed(1) + '%"></i></span>' +
      '<span class="acard-f"><span>' + ts.length + ' topics</span>' + (live ? '<span class="lv">● ' + live + ' live</span>' : '<span>Coming soon</span>') + '</span></a>' + (tb ? tb + '</div>' : '');
  }).join('');
  $('[data-home="jump"]').innerHTML = C.areas.map(function (a) {
    return '<a href="#' + a.id + '" style="--ac:' + ICU.areaColor[a.id] + '"><i></i>' + esc(a.short) + ' · ' + a.weight + '%</a>';
  }).join('');

  /* nursing actions */
  function itemsHtml(items) {
    return '<ul>' + items.map(function (it) {
      return typeof it === 'string' ? '<li>' + esc(it) + '</li>' : '<li>' + esc(it.text) + '<ul>' + it.sub.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></li>';
    }).join('') + '</ul>';
  }
  function naBlock(id, title, groups) {
    return '<details class="na" id="' + id + '"><summary>' + ICU.icon('check') + esc(title) + '</summary><div class="na-b">' +
      groups.map(function (g) { return '<div>' + (groups.length > 1 || g.label ? '<h5>' + esc(g.label) + '</h5>' : '') + itemsHtml(g.items) + '</div>'; }).join('') + '</div></details>';
  }
  if (C.general) $('[data-home="general"]').innerHTML = naBlock('na-general', 'Testable nursing actions — General (all Clinical Judgment areas)', [{ label: '', items: C.general.items }]);

  /* outline */
  var linkIcon = ICU.icon('link');
  $('[data-home="plan"]').innerHTML = C.areas.map(function (a) {
    var ac = ICU.areaColor[a.id];
    var body = a.groups.map(function (g) {
      return '<div class="grp">' + (g.title ? '<h4>' + esc(g.num + '. ' + g.title) + '</h4>' : '') + '<ol class="tps" role="list">' +
        g.topics.map(function (t) {
          var code = ICU.topicCode(a, g, t);
          var title = t.status === 'live' && t.href ? '<a href="' + esc(t.href) + '">' + esc(t.title) + '</a>' : esc(t.title);
          var lessons = (t.lessons || []).filter(function (l) { return l.href !== t.href; });
          return '<li class="tp" id="t-' + t.slug + '" tabindex="-1" data-status="' + t.status + '" data-tier="' + t.tier + '">' +
            (t.skill ? '<span class="tp-n tp-skill" aria-hidden="true">Skill</span>' : '<span class="tp-n" aria-hidden="true">' + esc(g.num ? g.num + t.num : t.num) + '</span>') +
            '<span class="tp-t"><span class="icu-sr">' + esc(code) + ' </span>' + title + '<span class="icu-sr">. ' + (t.skill ? 'Supporting skill, not a numbered test-plan item. ' : '') + ICU.tierLabel[t.tier] + ', ' + (t.status === 'live' ? 'live lesson' : 'coming soon') + '.</span></span>' +
            '<span class="tp-x">' + ICU.tierMeter(t.tier).replace('class="icu-tier"', 'class="icu-tier" aria-hidden="true"') + '<span aria-hidden="true">' + ICU.badge(t.status) + '</span>' +
            '<button type="button" class="copy" data-copy="' + t.slug + '" aria-label="Copy link to ' + esc(t.title.replace(/ \(.*\)$/, '')) + '">' + linkIcon + '<span class="tip" aria-hidden="true">Link copied</span></button></span>' +
            (lessons.length ? '<span class="lessons">' + lessons.map(function (l) { return '<a href="' + esc(l.href) + '">' + ICU.icon('play') + esc(l.title) + '</a>'; }).join('') + '</span>' : '') +
            '</li>';
        }).join('') + '</ol></div>';
    }).join('');
    var na = a.actions.length ? naBlock('na-' + a.id, 'Testable nursing actions — ' + a.short, a.actions) : '';
    return '<section class="area" id="' + a.id + '" style="--ac:' + ac + '" aria-labelledby="h-' + a.id + '">' +
      '<div class="area-h"><span class="acard-ic">' + ICU.icon(a.icon) + '</span><h3 id="h-' + a.id + '">' + esc(a.title) + '</h3>' +
      '<span class="sub"><span>' + (a.domain === 'pcep' ? 'II. Professional Caring &amp; Ethical Practice' : esc(a.code) + ' Clinical Judgment') + '</span><b>' + a.weight + '%</b><span class="wbar" aria-hidden="true"><i style="--w:' + (a.weight / maxW * 100).toFixed(1) + '%"></i></span><span>' + planTopics(a).length + ' topics</span></span></div>' +
      '<div class="area-b">' + body + na + '</div></section>';
  }).join('');

  /* filters */
  var plan = $('#test-plan'), status = $('[data-home="status"]');
  function setFilter(f) {
    plan.setAttribute('data-f', f);
    Array.prototype.forEach.call(plan.querySelectorAll('.seg button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-f') === f ? 'true' : 'false'); });
    var shown = 0;
    Array.prototype.forEach.call(plan.querySelectorAll('.area'), function (sec) {
      var any = false;
      Array.prototype.forEach.call(sec.querySelectorAll('.grp'), function (g) {
        var vis = Array.prototype.filter.call(g.querySelectorAll('.tp'), function (tp) { return f === 'all' || (f === 'live' ? tp.dataset.status === 'live' : tp.dataset.tier === 'full'); }).length;
        g.classList.toggle('empty', !vis); shown += vis; if (vis) any = true;
      });
      sec.classList.toggle('empty', !any);
    });
    status.textContent = shown + ' topics shown.';
  }
  plan.querySelector('.seg').addEventListener('click', function (ev) { var b = ev.target.closest('button[data-f]'); if (b) setFilter(b.getAttribute('data-f')); });

  /* copy link */
  plan.addEventListener('click', function (ev) {
    var b = ev.target.closest('.copy'); if (!b) return;
    var hash = '#t-' + b.getAttribute('data-copy');
    var url = location.href.split('#')[0] + hash;
    function done(ok) {
      b.querySelector('.tip').textContent = ok ? 'Link copied' : 'Link in address bar';
      b.classList.add('done'); status.textContent = ok ? 'Link copied.' : 'Link shown in the address bar.';
      setTimeout(function () { b.classList.remove('done'); }, 1600);
    }
    history.replaceState(null, '', hash);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(false); });
    else done(false);
  });

  /* deep links: #t-slug and #na-area */
  var lastHl = null;
  function reveal() {
    var h = decodeURIComponent(location.hash || '');
    if (!/^#(t|na)-/.test(h)) return;
    var el = document.getElementById(h.slice(1)); if (!el) return;
    if (el.classList.contains('tp') && getComputedStyle(el).display === 'none') setFilter('all');
    if (el.tagName === 'DETAILS') el.open = true;
    if (lastHl) lastHl.classList.remove('hl');
    el.classList.remove('hl'); void el.offsetWidth; el.classList.add('hl'); lastHl = el;
    var smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(function () {
      el.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' });
      if (el.classList.contains('tp')) el.focus({ preventScroll: true });
    });
  }
  window.addEventListener('hashchange', reveal);
  setFilter('all');
  if (document.readyState === 'complete') reveal(); else window.addEventListener('load', reveal);

  /* live lessons: topic tiles, one open at a time */
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.ltile')), KEY = 'icu-topic';
  var panelOf = function (t) { return document.getElementById(t.getAttribute('aria-controls')); };
  var remember = function (id) { try { id ? sessionStorage.setItem(KEY, id) : sessionStorage.removeItem(KEY); } catch (e) { /* private mode */ } };
  function openTopic(tile) {   // null closes the open one
    tiles.forEach(function (t) { var on = t === tile; t.setAttribute('aria-expanded', on); panelOf(t).classList.toggle('on', on); });
    remember(tile && tile.id);
  }
  function toTile(t) { t.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  tiles.forEach(function (t) {
    var p = panelOf(t), n = p.querySelectorAll('.lcard').length;
    t.querySelector('small').textContent = n + (n === 1 ? ' lesson' : ' lessons');
    t.addEventListener('click', function () {
      var show = t.getAttribute('aria-expanded') !== 'true';
      openTopic(show ? t : null);
      if (show) toTile(t);
    });
    p.querySelector('.lpanel-x').addEventListener('click', function () { openTopic(null); t.focus({ preventScroll: true }); toTile(t); });
  });
  /* coming back from a lesson: keep its topic open */
  try {
    var nav = performance.getEntriesByType('navigation')[0], was = sessionStorage.getItem(KEY);
    if (nav && nav.type === 'back_forward' && was && document.getElementById(was)) openTopic(document.getElementById(was)); else remember(null);
  } catch (e) { /* no storage */ }

  /* inline search */
  var host = $('[data-icu-search-inline]');
  if (host) ICU.searchBox(host, { pop: true, placeholder: 'Search ' + nTopics + ' topics — try ARDS, DKA, GI bleed, shock…' });
})();
