/* ICU Training — shared site chrome: header, search (inline + modal), icons, link helper.
 * Usage on any page (paths relative to that page):
 *   <link rel="stylesheet" href="../../assets/site/site.css">
 *   <div data-icu-header data-current="plan"></div>        (current: home | plan | testbank | skills | lesson)
 *   <script src="../../assets/site/curriculum.js"></script>
 *   <script src="../../assets/site/site.js"></script>
 * The site root is derived from this script's own src, so links work under the GitHub Pages subpath.
 * Also adds (generic, every page that loads this script): the site footer block (legal lines, feedback button, ©,
 * "Legal & credits" link to legal.html),
 * an end-of-lesson "Report an error / suggest a fix" card, and fills any <a data-icu-feedback> with the feedback URL.
 * Config (feedback URL builder, origin, footer text): window.ICU_SITE, below. Nothing is added when embedded (?embed=1).
 * Keyboard: "/" focuses search (home) or opens the search dialog (other pages); ↑ ↓ Enter Esc in results.
 */
(function () {
  'use strict';
  var ICU = window.ICU = window.ICU || {};

  /* ---------- base path ---------- */
  var me = document.currentScript || Array.prototype.slice.call(document.scripts).filter(function (s) { return /assets\/site\/site\.js/.test(s.getAttribute('src') || ''); })[0];
  var src = (me && me.getAttribute('src')) || 'assets/site/site.js';
  ICU.base = src.replace(/assets\/site\/site\.js.*$/, '');
  ICU.isHome = document.body && document.body.getAttribute('data-page') === 'home';
  ICU.href = function (p) {
    if (!p) return '#';
    if (p.charAt(0) === '#') return ICU.isHome ? p : ICU.base + 'index.html' + p;
    return ICU.base + p;
  };

  /* ---------- palette per area ---------- */
  ICU.areaColor = { 'cardiovascular': '#d32f2f', 'respiratory': '#1565c0', 'endo-heme-gi-renal-integ': '#00838f', 'msk-neuro-behavioral': '#3949ab', 'multisystem': '#ad1457', 'professional': '#37474f' };

  /* ---------- icons (inline SVG, stroke = currentColor) ---------- */
  var P = {
    heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.3C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.2-1.8 4.7-9.3 9.3-9.3 9.3z"/><path d="M3.5 12h4l1.5-3 2.5 6 2-4.5 1.2 1.5h5.8"/>',
    lungs: '<path d="M12 3v8"/><path d="M12 11c-1.5 1-2.5 2.3-3 4"/><path d="M12 11c1.5 1 2.5 2.3 3 4"/><path d="M8.5 6.5C6 6.5 3 11 3 16.5c0 2.3 1.2 3.5 3 3.5 2.6 0 3.5-1.6 3.5-4V8c0-.9-.4-1.5-1-1.5z"/><path d="M15.5 6.5C18 6.5 21 11 21 16.5c0 2.3-1.2 3.5-3 3.5-2.6 0-3.5-1.6-3.5-4V8c0-.9.4-1.5 1-1.5z"/>',
    syringe: '<path d="M8 2h8a1 1 0 0 1 1 1v9a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3V3a1 1 0 0 1 1-1z"/><path d="M7 8h10M12 15v2.500M12 18.500s1.700 1.700 1.700 2.700a1.700 1.700 0 0 1-3.400 0c0-1 1.700-2.700 1.700-2.700z"/>',
    moon: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/><path d="M15 3h5l-5 5h5"/>',
    trach: '<path d="M5 6v12M9 6v12"/><path d="M9 10h5a4 4 0 0 1 4 4v7M9 14h4a1 1 0 0 1 1 1v6"/><path d="M14 21h4"/>',
    ventilator: '<rect x="2.5" y="3" width="13" height="11" rx="2"/><path d="M5 10.5c1.5 0 1.5-4 3-4s1.5 4 3 4h2"/><path d="M9 14v6M5.5 20h7"/><path d="M15.5 6.5h1a4.5 4.5 0 0 1 4.5 4.5v3M15.5 11h.5a2 2 0 0 1 2 2v1M17 14.5h5v3h-5z"/>',
    shield: '<path d="M12 3l7 3v5.500c0 4.500-3 8-7 9.500-4-1.500-7-5-7-9.500V6z"/><path d="M9 12l2.200 2.200L15.500 10"/>',
    bloodbag: '<rect x="6" y="4" width="12" height="13" rx="3"/><path d="M12 2v2M12 17v5"/><path d="M12 7.500s2.300 2.500 2.300 4.100a2.300 2.300 0 0 1-4.600 0c0-1.600 2.300-4.100 2.300-4.100z"/>',
    layers: '<path d="M3 8c3-2 6 2 9 0s6-2 9 0"/><path d="M3 13c3-2 6 2 9 0s6-2 9 0"/><path d="M3 18c3-2 6 2 9 0s6-2 9 0"/><path d="M12 2v2.500"/>',
    phone: '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/><path d="M15 4a5 5 0 0 1 5 5"/>',
    belly: '<path d="M7 3c0 5-3 6-3 11 0 4 3 7 8 7s8-3 8-7c0-5-3-6-3-11"/><path d="M12 8v10M7 13h10"/>',
    ngtube: '<path d="M4 3h5a4 4 0 0 1 4 4v5"/><path d="M13 12c5-2 8 1 7 5-1 3-5 4-9 4-2 0-3-2-1-3 2-1 3-2 3-6z"/>',
    person: '<circle cx="12" cy="4.500" r="2.500"/><path d="M7 21l1.500-7L6 9.500h12L15.500 14l1.500 7M12 9.500v5"/>',
    urinebag: '<path d="M12 2v5"/><rect x="6" y="7" width="12" height="13" rx="2.500"/><path d="M6 14h12M9 10.500h2M12 20v2"/>',
    cannula: '<path d="M3 21l7-7M8.500 12.500l3 3 7-7-3-3zM17 7l3-3"/><path d="M18.500 2.500l3 3"/><path d="M3 17c2 0 3 .5 4 1.500"/>',
    glucose: '<path d="M3 4v16h18"/><path d="M6 8l4 1 3 5 3 1 4-1"/><path d="M6 12.500h2M11 12.500h2M16 12.500h4"/>',
    ppemask: '<path d="M5 9c3 0 5-2 7-2s4 2 7 2v5c0 3-4 5-7 5s-7-2-7-5z"/><path d="M5 10H2.500v3L5 14M19 10h2.500v3L19 14M9 12.500h6M9 15.500h6"/>',
    bandage: '<rect x="1.500" y="8" width="21" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M9 12h.01M12 9h.01M12 15h.01M15 12h.01"/>',
    pronebed: '<path d="M2 19h20M4 19v-4h16v4"/><circle cx="5.500" cy="11.500" r="2"/><path d="M9 13c3-2.500 7-2.500 11 0M12 7a5 5 0 0 1 7 1M19 5v3h-3"/>',
    rapidcall: '<path d="M12 3l9 16H3z"/><path d="M6.500 14.500H10l1.500-3 2 5 1.200-2h2.800"/>',
    ysite: '<path d="M5 3v4l7 6 7-6V3M12 13v8"/><circle cx="5" cy="3.500" r="1.500"/><circle cx="19" cy="3.500" r="1.500"/><path d="M9.500 21h5"/>',
    safehand: '<path d="M12 21s-8-4.500-8-11V5l8-3 8 3v5c0 6.500-8 11-8 11z"/><path d="M12 16s-3.500-2.200-3.500-4.500A1.800 1.800 0 0 1 12 10.500a1.800 1.800 0 0 1 3.500 1C15.500 13.800 12 16 12 16z"/>',
    evdrain: '<path d="M4 13a6 6 0 1 1 11-3.500V13l-2 1v3H8"/><path d="M9 8c4-5 9-4 11-1v4"/><rect x="17.500" y="11" width="5" height="9" rx="1"/><path d="M17.500 16h5"/>',
    crrt: '<path d="M8 3C4.500 3 3 6.500 3 10s1.500 7 5 7c2 0 2.500-1.500 2.500-3S9 11.500 9 10s1.500-2 1.500-4S10 3 8 3z"/><path d="M16 3c3.500 0 5 3.500 5 7s-1.500 7-5 7c-2 0-2.500-1.500-2.500-3s1.500-2.500 1.500-4-1.500-2-1.500-4S14 3 16 3z"/><path d="M9.500 11c2 2 1.500 6 1.500 10M14.500 11c-2 2-1.500 6-1.500 10"/>',
    drop: '<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.5"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/><path d="M12 9h2.5M12 14h3"/>',
    pulse: '<rect x="3" y="4" width="18" height="14" rx="2.5"/><path d="M5.5 12h3l1.5-3.5 2.5 6.5 2-4 1 1H19"/><path d="M9 21h6"/>',
    hands: '<path d="M12 21s-6.5-3.8-8.3-8C2.6 10.2 4.2 7 7 7c1.9 0 3.2 1.1 5 3 1.8-1.9 3.1-3 5-3 2.8 0 4.4 3.2 3.3 6-1.8 4.2-8.3 8-8.3 8z"/><path d="M12 3v3M9 4l.8 2M15 4l-.8 2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
    defib: '<rect x="3" y="4" width="8" height="7" rx="2"/><rect x="13" y="13" width="8" height="7" rx="2"/><path d="M13 5h5v5M6 19h4v-5"/><path d="M12.500 8.500l-2 3.500h3l-2 3.500"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  ICU.icon = function (name, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || '') + '</svg>';
  };
  ICU.logo = '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect x="1" y="1" width="38" height="38" rx="11" fill="#1565c0"/><rect x="1" y="1" width="38" height="38" rx="11" fill="url(#icuLg)"/><defs><linearGradient id="icuLg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e88e5"/><stop offset="1" stop-color="#0d47a1"/></linearGradient></defs><path d="M16 8h8v8h8v8h-8v8h-8v-8H8v-8h8z" fill="#fff" opacity=".16"/><path d="M5 22h8l2.5-6 4 12 3.5-9 2 3H35" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="35" cy="22" r="2.2" fill="#ff5c5c"/></svg>';
  ICU.ekgDivider = function () {
    return '<svg class="icu-ekg-div" viewBox="0 0 600 28" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 14H262l8-9 9 20 10-22 8 17 6-6H600" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>';
  };
  ICU.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  ICU.tierLabel = { full: 'Deep dive', standard: 'Core lesson', quick: 'Quick review' };
  ICU.tierMeter = function (t) { return '<span class="icu-tier" data-t="' + t + '" title="' + ICU.tierLabel[t] + '"><i></i><i></i><i></i></span>'; };
  ICU.badge = function (status) { return status === 'live' ? '<span class="icu-badge icu-badge-live">Live</span>' : '<span class="icu-badge icu-badge-soon">Soon</span>'; };

  /* ---------- search index ---------- */
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  ICU.norm = norm;
  // skill pages (t.skill, see curriculum.js) are not numbered test-plan items: "<area code> · Skill"
  function topicCode(area, group, t) { return t.skill ? area.code + ' · Skill' : area.code + '.' + (group.num ? group.num + t.num : t.num); }
  ICU.topicCode = topicCode;
  function buildIndex() {
    var C = window.CURRICULUM; if (!C) return [];
    var out = [];
    function add(e) { e.n = { title: norm(e.title), aliases: (e.aliases || []).map(norm), ctx: norm(e.ctx || '') }; out.push(e); }
    C.areas.forEach(function (a) {
      var ac = ICU.areaColor[a.id];
      add({ kind: 'area', title: a.title, meta: 'Test plan area · ' + a.weight + '% of exam', href: '#' + a.id, status: null, ac: ac, icon: a.icon, aliases: [a.short], ctx: a.code });
      a.groups.forEach(function (g) {
        g.topics.forEach(function (t) {
          var code = topicCode(a, g, t);
          var where = a.short + (g.title ? ' › ' + g.title : '');
          add({ kind: 'topic', title: t.title, meta: code + ' · ' + where, href: t.status === 'live' && t.href ? t.href : '#t-' + t.slug, anchor: '#t-' + t.slug, status: t.status, tier: t.tier, ac: ac, label: code.replace(/^I+\.?/, ''), skill: !!t.skill, icon: t.skill ? a.icon : null, aliases: t.aliases, ctx: a.title + ' ' + (g.title || '') });
          (t.lessons || []).forEach(function (l) {
            if (l.href === t.href) return;
            add({ kind: 'lesson', title: l.title, meta: 'Lesson in ' + code + ' ' + t.title.replace(/ \(.*\)$/, ''), href: l.href, status: l.status, ac: ac, icon: 'play', aliases: l.aliases, ctx: t.title + ' ' + a.title });
          });
        });
      });
      a.actions.forEach(function (grp) { addActions(grp, '#na-' + a.id, a.short, ac); });
    });
    if (C.general) addActions(C.general, '#na-general', 'General', '#0d47a1');
    // Nursing skills & assessment (curriculum.js, C.skills). The full skill lessons are already in the index as topics.
    if (C.skills) {
      add({ kind: 'skill', title: 'Nursing skills & assessment', meta: 'All skills in one place', href: C.skills.href, status: null, ac: '#00838f', icon: 'hands', aliases: ['skills', 'nursing skills', 'assessment', 'procedures'], ctx: '' });
      C.skills.groups.forEach(function (g) { g.items.forEach(function (s) {
        add({ kind: 'skill', title: s.title, meta: 'Skill lab · in ' + s.from, href: s.href, status: null, ac: '#00838f', icon: s.icon, aliases: s.aliases, ctx: 'skill ' + g.title });
      }); });
    }
    // Test bank practice sets (curriculum.js, C.testbank): "Practice set · <area>", opened from testbank/<name>.html
    (C.testbank || []).forEach(function (s) {
      var a = C.areas.filter(function (x) { return x.id === s.area; })[0] || {};
      add({ kind: 'quiz', title: 'Practice questions: ' + s.title, meta: 'Test bank · ' + s.n + ' questions · ' + (a.short || ''), href: 'testbank/' + s.name + '.html', status: null, ac: ICU.areaColor[s.area], icon: 'list', aliases: ['practice questions', 'quiz', 'test bank', 'questions'].concat(s.aliases || []), ctx: (a.title || '') + ' ' + s.desc });
    });
    if (C.testbank) add({ kind: 'quiz', title: 'Test bank', meta: 'All ' + C.testbank.length + ' practice question sets', href: 'testbank/index.html', status: null, ac: '#0d47a1', icon: 'list', aliases: ['practice questions', 'quiz', 'quizzes', 'question bank', 'practice exam'], ctx: '' });
    function addActions(grp, href, area, ac) {
      grp.items.forEach(function (it) {
        var list = typeof it === 'string' ? [it] : it.sub;
        list.forEach(function (txt) { add({ kind: 'action', title: txt.charAt(0).toUpperCase() + txt.slice(1), meta: 'Testable nursing action · ' + grp.label, href: href, status: null, ac: ac, icon: 'check', aliases: [], ctx: grp.label + ' ' + area }); });
      });
    }
    // vocabulary for typo-tolerant search: every word (>= 4 letters) of titles + aliases, once per entry
    out.forEach(function (e) {
      var w = {};
      (e.n.title + ' ' + e.n.aliases.join(' ')).split(' ').forEach(function (x) { if (x.length >= 3) w[x] = 1; });
      e.words = Object.keys(w);
    });
    return out;
  }
  var INDEX = null;
  function index() { return INDEX || (INDEX = buildIndex()); }

  /* Damerau-Levenshtein (optimal string alignment): a swap of two neighbours costs 1 (ARSD -> ARDS) */
  function dist(a, b, max) {
    var la = a.length, lb = b.length, i, j;
    if (Math.abs(la - lb) > max) return max + 1;
    var d = [];
    for (i = 0; i <= la; i++) { d[i] = [i]; }
    for (j = 0; j <= lb; j++) d[0][j] = j;
    for (i = 1; i <= la; i++) {
      var rowMin = Infinity;
      for (j = 1; j <= lb; j++) {
        var c = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        var v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) v = Math.min(v, d[i - 2][j - 2] + 1);
        d[i][j] = v; if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
    }
    return d[la][lb];
  }
  function fuzzyTok(e, tk) {
    // best (smallest) distance from a query token to any word of the entry, within the allowed budget
    var max = tk.length >= 7 ? 2 : 1, best = max + 1;
    for (var k = 0; k < e.words.length && best > 0; k++) {
      var w = e.words[k];
      var dd = dist(tk, w.length > tk.length + max ? w.slice(0, tk.length) : w, max);   // also allow a typo in a word prefix
      if (dd < best) best = dd;
    }
    return best <= max ? best : -1;
  }

  function wordStart(hay, tok) { return (' ' + hay).indexOf(' ' + tok) !== -1; }
  ICU.search = function (q, limit) {
    var qn = norm(q); if (!qn) return [];
    var toks = qn.split(' ');
    var res = [];
    index().forEach(function (e) {
      var n = e.n, s = 0, i;
      var all = n.title + ' ' + n.aliases.join(' ') + ' ' + n.ctx;
      for (i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (tk.length < 2 ? !wordStart(all, tk) : all.indexOf(tk) === -1) return;
        if (wordStart(n.title, tk)) s += 12; else if (n.title.indexOf(tk) !== -1) s += 6;
        else if (n.aliases.some(function (x) { return wordStart(x, tk); })) s += 10;
        else s += 2;
      }
      if (n.title.indexOf(qn) === 0) s += 30;
      if (n.title === qn) s += 120;
      else if (n.aliases.indexOf(qn) !== -1) s += 100;
      else if (n.title.indexOf(qn) === 0) s += 40;
      else if (n.aliases.some(function (x) { return x.indexOf(qn) === 0; })) s += 50;
      else if (wordStart(n.title, qn)) s += 40;
      s += { topic: 6, lesson: 5, skill: 4, area: 3, quiz: 1, action: -12 }[e.kind];
      if (e.status === 'live') s += 8;
      // tie-break for an exact alias hit: an alias listed earlier is more central to that entry ("chest tube": pleural space before tamponade)
      var ai = n.aliases.indexOf(qn);
      res.push({ e: e, s: s, ai: ai < 0 ? 999 : ai });
    });
    var fuzzy = false;
    if (!res.length) {
      // nothing exact: try close matches (typos) for tokens of 4+ letters; short tokens must still match exactly
      index().forEach(function (e) {
        var n = e.n, s = 5, i, all = n.title + ' ' + n.aliases.join(' ') + ' ' + n.ctx, anyFuzzy = false;
        for (i = 0; i < toks.length; i++) {
          var tk = toks[i];
          if (tk.length >= 2 && all.indexOf(tk) !== -1) { s += wordStart(n.title, tk) ? 6 : 3; continue; }
          if (tk.length < 4) return;
          var dd = fuzzyTok(e, tk); if (dd < 0) return;
          anyFuzzy = true; s += dd === 1 ? 4 : 1;
        }
        if (!anyFuzzy) return;
        s += { topic: 6, lesson: 5, skill: 4, area: 3, quiz: 1, action: -12 }[e.kind];
        if (e.status === 'live') s += 2;
        res.push({ e: e, s: s });
      });
      fuzzy = res.length > 0;
    }
    res.sort(function (a, b) { return b.s - a.s || (a.ai == null ? 999 : a.ai) - (b.ai == null ? 999 : b.ai) || a.e.title.length - b.e.title.length; });
    var out = res.slice(0, limit || 10).map(function (r) { return r.e; });
    out.fuzzy = fuzzy;
    return out;
  };
  function highlight(title, q) {
    var toks = norm(q).split(' ').filter(Boolean).sort(function (a, b) { return b.length - a.length; });
    var html = ICU.esc(title);
    toks.forEach(function (tk) {
      if (tk.length < 2) return;
      var re = new RegExp('(^|[^a-z0-9])(' + tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i');
      html = html.replace(re, function (m, a, b) { return a + '<mark>' + b + '</mark>'; });
    });
    return html;
  }

  /* ---------- combobox ---------- */
  var uid = 0;
  ICU.searchBox = function (host, opts) {
    opts = opts || {};
    var id = 'icus' + (++uid);
    host.classList.add('icu-search'); if (opts.pop) host.classList.add('is-pop');
    host.innerHTML =
      '<label class="icu-sr" for="' + id + '-in">Search the CCRN test plan</label>' +
      '<div class="icu-sfield">' + ICU.icon('search') +
      '<input id="' + id + '-in" type="search" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + '-lb" placeholder="' + ICU.esc(opts.placeholder || 'Search topics, e.g. ARDS, DKA, shock…') + '">' +
      '<button type="button" class="icu-sclear" aria-label="Clear search" hidden>×</button></div>' +
      '<ul class="icu-sres" id="' + id + '-lb" role="listbox" aria-label="Search results" hidden></ul>' +
      '<p class="icu-sr" aria-live="polite" id="' + id + '-st"></p>' +
      (opts.hint === false ? '' : '<div class="icu-shint" aria-hidden="true"><span><kbd>/</kbd> search</span><span><kbd>↑</kbd> <kbd>↓</kbd> choose</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div>');
    var input = host.querySelector('input'), lb = host.querySelector('ul'), clr = host.querySelector('.icu-sclear'), st = host.querySelector('#' + id + '-st');
    var items = [], active = -1;
    function render() {
      var q = input.value;
      clr.hidden = !q;
      if (!norm(q)) { close(); st.textContent = ''; return; }
      items = ICU.search(q, 10);
      var near = items.fuzzy ? '<li class="icu-snear" role="presentation">Showing close matches for “' + ICU.esc(q) + '”</li>' : '';
      if (!items.length) {
        lb.innerHTML = '<li class="icu-sempty" role="presentation">No match for “' + ICU.esc(q) + '”. Try an abbreviation (ARDS, DKA, GI bleed) or a body system.</li>';
      } else {
        lb.innerHTML = near + items.map(function (e, i) {
          var ic = e.kind === 'topic' && !e.skill ? ICU.esc(e.label) : ICU.icon(e.icon || 'book');
          return '<li class="icu-opt" role="option" id="' + id + '-o' + i + '" aria-selected="false" data-i="' + i + '" style="--ac:' + e.ac + '">' +
            '<span class="icu-opt-ic" aria-hidden="true">' + ic + '</span>' +
            '<span class="icu-opt-t">' + highlight(e.title, q) + '</span>' +
            '<span class="icu-opt-m">' + ICU.esc(e.meta) + '</span>' +
            (e.status ? ICU.badge(e.status) : '') + '</li>';
        }).join('');
      }
      lb.hidden = false; input.setAttribute('aria-expanded', 'true');
      st.textContent = items.length ? (items.fuzzy ? 'Showing close matches. ' : '') + items.length + ' result' + (items.length > 1 ? 's' : '') + '. Use up and down arrows to choose.' : 'No results.';
      setActive(items.length ? 0 : -1);
    }
    function setActive(i) {
      active = i;
      Array.prototype.forEach.call(lb.querySelectorAll('.icu-opt'), function (li, k) { li.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      if (i >= 0) { input.setAttribute('aria-activedescendant', id + '-o' + i); var el = document.getElementById(id + '-o' + i); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }
      else input.removeAttribute('aria-activedescendant');
    }
    function close() { lb.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); active = -1; }
    function go(i) {
      var e = items[i]; if (!e) return;
      var url = ICU.href(e.href);
      close();
      if (opts.onGo) opts.onGo(e);
      if (url.charAt(0) === '#') {
        if (location.hash === url) { window.dispatchEvent(new HashChangeEvent('hashchange')); } else { location.hash = url; }
      } else { location.href = url; }
    }
    input.addEventListener('input', render);
    input.addEventListener('focus', function () { if (norm(input.value)) render(); });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown') { ev.preventDefault(); if (lb.hidden) render(); else if (items.length) setActive((active + 1) % items.length); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); if (items.length) setActive(active <= 0 ? items.length - 1 : active - 1); }
      else if (ev.key === 'Enter') { if (!lb.hidden && items.length) { ev.preventDefault(); go(active < 0 ? 0 : active); } }
      else if (ev.key === 'Escape') { if (!lb.hidden) { ev.preventDefault(); ev.stopPropagation(); close(); } else if (input.value) { ev.preventDefault(); input.value = ''; clr.hidden = true; } else if (opts.onEscape) opts.onEscape(); }
      else if (ev.key === 'Home' || ev.key === 'End') { /* keep caret behavior */ }
    });
    lb.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
    lb.addEventListener('click', function (ev) { var li = ev.target.closest('.icu-opt'); if (li) go(+li.getAttribute('data-i')); });
    lb.addEventListener('mousemove', function (ev) { var li = ev.target.closest('.icu-opt'); if (li && +li.getAttribute('data-i') !== active) setActive(+li.getAttribute('data-i')); });
    clr.addEventListener('click', function () { input.value = ''; render(); input.focus(); });
    if (opts.pop) document.addEventListener('click', function (ev) { if (!host.contains(ev.target)) close(); });
    return { input: input, close: close, render: render };
  };

  /* ---------- header ---------- */
  function mountHeader() {
    var slot = document.querySelector('[data-icu-header]'); if (!slot) return;
    var cur = slot.getAttribute('data-current') || '';
    var homeHref = ICU.isHome ? '#top' : ICU.base + 'index.html';
    var planHref = ICU.isHome ? '#test-plan' : ICU.base + 'index.html#test-plan';
    var hdr = document.createElement('header');
    hdr.className = 'icu-hdr';
    hdr.innerHTML = '<div class="icu-hdr-in">' +
      '<a class="icu-logo" href="' + homeHref + '" aria-label="ICU Training home">' + ICU.logo + '<span>ICU Training<small>Adult CCRN review</small></span></a>' +
      '<nav class="icu-nav" aria-label="Site">' +
      '<a class="icu-nav-x" href="' + homeHref + '"' + (cur === 'home' ? ' aria-current="page"' : '') + '>Home</a>' +
      '<a href="' + planHref + '"' + (cur === 'plan' ? ' aria-current="page"' : '') + '>Test plan</a>' +
      (window.CURRICULUM && window.CURRICULUM.testbank ? '<a href="' + ICU.base + 'testbank/index.html"' + (cur === 'testbank' ? ' aria-current="page"' : '') + '>Test bank</a>' : '') +
      (window.CURRICULUM && window.CURRICULUM.skills ? '<a href="' + ICU.base + window.CURRICULUM.skills.href + '"' + (cur === 'skills' ? ' aria-current="page"' : '') + '>Skills</a>' : '') +
      '<button type="button" class="icu-sbtn" data-icu-search-open aria-label="Search (press /)">' + ICU.icon('search') + '<span class="icu-sbtn-t">Search</span><span class="icu-kbd">/</span></button>' +
      '</nav></div>';
    slot.parentNode.replaceChild(hdr, slot);
    hdr.querySelector('[data-icu-search-open]').addEventListener('click', openSearch);
  }

  var modal = null, modalBox = null, lastFocus = null;
  function openSearch() {
    var inline = document.querySelector('[data-icu-search-inline] input');
    if (inline) {
      var sec = inline.closest('[data-icu-search-inline]');
      sec.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      inline.focus({ preventScroll: true });
      return;
    }
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'icu-smodal'; modal.hidden = true;
      modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-label', 'Search the test plan');
      modal.innerHTML = '<div class="icu-smodal-box"></div>';
      document.body.appendChild(modal);
      modalBox = ICU.searchBox(modal.firstChild, { onEscape: closeModal, onGo: closeModal });
      modal.addEventListener('click', function (ev) { if (ev.target === modal) closeModal(); });
      modal.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeModal(); if (ev.key === 'Tab') { ev.preventDefault(); modalBox.input.focus(); } });
    }
    lastFocus = document.activeElement;
    modal.hidden = false; modalBox.input.focus(); modalBox.input.select();
  }
  function closeModal() { if (!modal || modal.hidden) return; modal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  ICU.openSearch = openSearch;

  /* ---------- site config: canonical origin, feedback link, footer text ----------
   * ONE place to change the feedback destination. To switch to e.g. a Google Form, replace feedbackUrl
   * (it receives { title, url } for the current page) and feedbackNote. Pages may predefine window.ICU_SITE
   * before this script to override any key. */
  var SITE = window.ICU_SITE = window.ICU_SITE || {};
  function dflt(k, v) { if (SITE[k] === undefined) SITE[k] = v; }
  dflt('name', 'ICU Training');
  dflt('origin', 'https://icutraining.org');
  dflt('repo', 'https://github.com/tibenpibon7803/ICU-training');
  dflt('feedbackLabel', 'Report an error / suggest a fix');
  dflt('feedbackNote', 'Needs a free GitHub account');
  dflt('feedbackUrl', function (page) {
    var body = 'Page: ' + page.url + '\nSection (optional): \nWhat\'s wrong or could be better: \nSource/reference (optional): \n\n(Please don\'t include any patient information.)';
    return SITE.repo + '/issues/new?title=' + encodeURIComponent('[Feedback] ' + page.title) + '&body=' + encodeURIComponent(body) + '&labels=feedback';
  });
  dflt('legal', [
    'Not affiliated with or endorsed by the American Association of Critical-Care Nurses (AACN) or the AACN Certification Corporation. CCRN® is a registered service mark of AACN Certification Corporation.',
    'Educational review only — not medical advice; follow your institution\'s protocols.'
  ]);
  dflt('copyright', '© 2026 ICU Training · ');
  dflt('creator', { name: 'Thierry J. Bien-Aime, BSN, RN, CCRN', url: 'https://www.linkedin.com/in/thierry-bien-aime' });   /* byline in every site footer */
  dflt('goatcounter', 'icutraining');   /* GoatCounter site code (the "mycode" in mycode.goatcounter.com); empty = visitor counting off */
  dflt('legalLabel', 'Legal & credits');
  dflt('legalHref', ICU.base + 'legal.html');   /* about, disclaimers, trademarks, sources, third-party licenses */
  /* the current page, as shared: canonical URL from <link rel="canonical"> (static in every page head), else the live URL */
  ICU.pageInfo = function () {
    var c = document.querySelector('link[rel="canonical"]');
    var url = (c && c.href) || (SITE.origin + location.pathname.replace(/\/ICU-training\//i, '/'));
    var t = (document.title || SITE.name).replace(/\s*[·|–-]\s*ICU Training\s*$/, '').trim() || SITE.name;
    return { title: t, url: url };
  };
  ICU.feedbackHref = function () { return SITE.feedbackUrl(ICU.pageInfo()); };
  ICU.embedded = (function () {
    if (/[?&]embed=1(&|$)/.test(location.search)) return true;
    try { return window.self !== window.top; } catch (e) { return true; }
  })();
  var FB_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z"/><path d="M12 6.8v4.4"/><circle cx="12" cy="13.6" r=".6" fill="currentColor"/></svg>';
  function fbLink(cls) {
    return '<a class="' + cls + '" data-icu-feedback href="' + ICU.esc(ICU.feedbackHref()) + '" target="_blank" rel="noopener">' + FB_ICON +
      '<span>' + ICU.esc(SITE.feedbackLabel) + '</span><span class="icu-sr"> (opens in a new tab)</span></a>';
  }
  /* any static <a data-icu-feedback> (e.g. journey footers) gets the configured URL */
  function wireFeedbackLinks() {
    Array.prototype.forEach.call(document.querySelectorAll('a[data-icu-feedback]'), function (a) {
      a.href = ICU.feedbackHref(); a.target = '_blank'; a.rel = 'noopener';
    });
  }

  /* ---------- end-of-lesson feedback card + site footer ----------
   * Lesson pages: a feedback card is appended INSIDE [data-icu-feedback-slot] if the page has one, otherwise placed
   *   right after the end-of-page nav (.bn-end, else .icu-pager); else at the end of <main>.
   * Every page: the site block (legal lines, feedback button, ©) is appended to <footer class="icu-ftr"> if the page
   *   has one, to [data-icu-footer] if present, otherwise a new footer is added at the end of <body>.
   * Skipped when embedded (?embed=1 or inside an iframe) and on pages with <body data-icu-footer="off">. */
  function mountFeedbackCard() {
    if (ICU.isHome || document.querySelector('.icu-fb')) return;
    var after = document.querySelector('[data-icu-feedback-slot]') || document.querySelector('.bn-end') || document.querySelector('.icu-pager');
    var box = document.createElement('aside');
    box.className = 'icu-fb'; box.setAttribute('aria-label', 'Feedback on this lesson');
    box.innerHTML = '<div class="icu-fb-t"><p class="icu-fb-h">Spot an error or have an idea?</p><p class="icu-fb-p">Help keep this review accurate and current. ' +
      '<span class="icu-fb-note">' + ICU.esc(SITE.feedbackNote) + '.</span></p></div>' + fbLink('icu-fb-btn');
    if (after && after.hasAttribute('data-icu-feedback-slot')) { after.appendChild(box); return; }
    if (after) { after.parentNode.insertBefore(box, after.nextSibling); return; }
    var main = document.querySelector('main'); if (main) main.appendChild(box);
  }
  function siteBlock() {
    var d = document.createElement('div');
    d.className = 'icu-ftr-site';
    d.innerHTML = '<div class="icu-ftr-legal">' + SITE.legal.map(function (t) { return '<p>' + ICU.esc(t) + '</p>'; }).join('') + '</div>' +
      '<div class="icu-ftr-fb">' + fbLink('icu-fb-btn icu-fb-btn-dark') + '<small>' + ICU.esc(SITE.feedbackNote) + '</small></div>' +
      (SITE.creator ? '<p class="icu-ftr-creator">Created by <a href="' + ICU.esc(SITE.creator.url) + '" target="_blank" rel="noopener author">' + ICU.esc(SITE.creator.name) + '</a> · <a class="icu-ftr-li" href="' + ICU.esc(SITE.creator.url) + '" target="_blank" rel="noopener">Connect on LinkedIn<span class="icu-sr"> (opens in a new tab)</span></a></p>' : '') +
      '<p class="icu-ftr-copy"><a class="icu-ftr-brand" href="' + ICU.esc(ICU.isHome ? '#top' : ICU.base + 'index.html') + '">' + ICU.logo + '<span>' + ICU.esc(SITE.name) + '</span></a>' +
      '<span>' + ICU.esc(SITE.copyright) + '<a href="' + ICU.esc(SITE.origin + '/') + '">' + ICU.esc(SITE.origin.replace(/^https?:\/\//, '')) + '</a></span>' +
      '<a class="icu-ftr-legal-link" href="' + ICU.esc(SITE.legalHref) + '">' + ICU.esc(SITE.legalLabel) + '</a></p>';
    return d;
  }
  function mountFooter() {
    if (document.querySelector('.icu-ftr-site')) return;
    var slot = document.querySelector('[data-icu-footer]'), ftr = document.querySelector('footer.icu-ftr');
    var block = siteBlock();
    if (slot) { slot.appendChild(block); return; }
    if (ftr) { (ftr.querySelector('.icu-ftr-in') || ftr).appendChild(block); return; }
    ftr = document.createElement('footer');
    ftr.className = 'icu-ftr icu-ftr-auto';
    ftr.innerHTML = '<div class="icu-ftr-in">' + ICU.ekgDivider() + '</div>';
    ftr.firstChild.appendChild(block);
    document.body.appendChild(ftr);
  }
  /* visitor counter (GoatCounter, no cookies): live site only, so local previews and forks are never counted */
  function mountCounter() {
    if (!SITE.goatcounter || location.hostname.replace(/^www\./, '') !== SITE.origin.replace(/^https?:\/\//, '')) return;
    if (document.querySelector('script[data-goatcounter]')) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://' + SITE.goatcounter + '.goatcounter.com/count');
    document.head.appendChild(s);
  }
  function mountChrome() {
    wireFeedbackLinks();
    if (ICU.embedded) { document.documentElement.classList.add('icu-embedded'); return; }
    mountCounter();
    if (document.body.getAttribute('data-icu-footer') === 'off') return;
    try { mountFeedbackCard(); mountFooter(); } catch (e) { if (window.console) console.error('ICU footer failed:', e); }
  }
  ICU.mountChrome = mountChrome;

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== '/' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var t = ev.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    if (!window.CURRICULUM) return;   // pages without the search index (e.g. standalone 3D journeys) keep "/" for themselves
    ev.preventDefault(); openSearch();
  });

  // header first; footer + feedback after the page's own scripts have built the lesson (DOMContentLoaded)
  function boot() { mountHeader(); mountChrome(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
