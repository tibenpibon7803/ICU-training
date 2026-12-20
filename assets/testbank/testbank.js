/* ICU Training — Test bank practice-set helper (loaded by every page in testbank/ except index.html).
 * Adds a small fixed bar: "← Test bank" and "Copy my results" (shown once the set's results screen is visible).
 * The page describes itself BEFORE this script with window.TB_PAGE = {
 *   name, title, area,            // set file name (no .html), display title, test-plan area label
 *   results: 'css selector',      // the results / report container of this quiz shell
 *   drop: ['css selector', ...],  // parts of the results to leave out of the copied text (missed-item review, notes)
 *   own: 'fnName'                 // optional: a global function of the quiz that already returns results text
 * }.
 * The quiz itself is not changed: results are read from what its own results screen shows.
 */
(function () {
  'use strict';
  var P = window.TB_PAGE || {};

  function canonical() {
    var c = document.querySelector('link[rel="canonical"]');
    return (c && c.href) || location.href.split('#')[0];
  }

  function resultsEl() {
    if (!P.results) return null;
    var els = document.querySelectorAll(P.results);
    for (var i = 0; i < els.length; i++) if (els[i].getClientRects().length && /\d/.test(els[i].textContent)) return els[i];
    return null;
  }

  /* Visible text of the results screen, without the per-question review, buttons and long notes. */
  function resultsBody() {
    if (P.own && typeof window[P.own] === 'function') {
      try { return String(window[P.own]()); } catch (e) { /* fall back to the screen text */ }
    }
    var el = resultsEl(); if (!el) return '';
    var box = document.createElement('div');
    box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:fixed;left:-10000px;top:0;width:900px;white-space:normal';
    var clone = el.cloneNode(true);
    clone.classList.remove('hidden', 'hide');
    var drop = (P.drop || []).concat(['button', 'script', 'style', 'svg', 'canvas', 'input', 'select', 'textarea']);
    drop.forEach(function (sel) { Array.prototype.forEach.call(clone.querySelectorAll(sel), function (n) { n.remove(); }); });
    box.appendChild(clone); el.parentNode.appendChild(box);
    var txt = clone.innerText || clone.textContent || '';
    box.remove();
    var out = [], prev = '';
    txt.split('\n').forEach(function (line) {
      line = line.replace(/\s+/g, ' ').trim();
      if (!line && !prev) return;
      out.push(line); prev = line;
    });
    return out.join('\n').trim();
  }

  /* The text that lands on the clipboard. info = { set, area, body, url, date } — body is the results screen's text.
   * Set, date, score/breakdown and a disclaimer; no link (people paste this into notes and messages). */
  function formatResults(info) {
    // "Dec 19, 2026": spelled-out month, so it can't be misread as day/month.
    var when = info.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return [
      'ICU Training · Test bank',
      info.set + (info.area ? ' (' + info.area + ')' : ''),
      when,
      '',
      info.body,
      '',
      'Practice set, not an official CCRN score.'
    ].join('\n');
  }

  function copyText(txt, done) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-10000px;top:0';
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove(); done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(function () { done(true); }, fallback);
    else fallback();
  }

  function mount() {
    if (document.querySelector('.tb-bar')) return;
    var bar = document.createElement('nav');
    bar.className = 'tb-bar'; bar.setAttribute('aria-label', 'Test bank');
    bar.innerHTML = '<a class="tb-pill" href="index.html' + (P.area_id ? '#' + P.area_id : '') + '">&larr; Test bank</a>' +
      '<button type="button" class="tb-pill tb-copy" hidden>Copy my results</button>' +
      '<span class="tb-sr" aria-live="polite"></span>';
    document.body.appendChild(bar);
    var btn = bar.querySelector('.tb-copy'), live = bar.querySelector('.tb-sr'), timer = null;

    btn.addEventListener('click', function () {
      var body = resultsBody();
      if (!body) { live.textContent = 'Finish the set to see your results first.'; return; }
      var txt = formatResults({ set: P.title || document.title, area: P.area || '', body: body, url: canonical(), date: new Date() });
      copyText(txt, function (ok) {
        btn.textContent = ok ? 'Copied ✓' : 'Copy failed — select the results and copy them';
        live.textContent = ok ? 'Results copied to the clipboard.' : 'Copy failed.';
        clearTimeout(timer); timer = setTimeout(function () { btn.textContent = 'Copy my results'; }, 2400);
      });
    });

    // sit just above any fixed / sticky bar the quiz keeps at the bottom of the screen (its own Prev / Next controls)
    function place() {
      var lift = 12, x = 24, y = window.innerHeight - 20;
      var stack = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
      for (var i = 0; i < stack.length; i++) {
        if (bar.contains(stack[i])) continue;
        for (var n = stack[i]; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
          var pos = getComputedStyle(n).position;
          if (pos === 'fixed' || pos === 'sticky') {
            var r = n.getBoundingClientRect();
            if (r.bottom >= window.innerHeight - 2 && r.height < window.innerHeight / 2) lift = Math.max(lift, window.innerHeight - r.top + 8);
            break;
          }
        }
      }
      if (bar.style.bottom !== lift + 'px') bar.style.bottom = lift + 'px';
    }
    window.addEventListener('resize', place);
    var placing = null;
    window.addEventListener('scroll', function () { if (!placing) placing = setTimeout(function () { placing = null; place(); }, 80); }, { passive: true });

    // show the copy button only while the results screen is on screen
    function sync() { var show = !!resultsEl(); if (btn.hidden === show) btn.hidden = !show; place(); }
    var pending = false;
    new MutationObserver(function (list) {
      if (pending || list.every(function (m) { return bar.contains(m.target); })) return;
      pending = true; setTimeout(function () { pending = false; sync(); }, 60);
    })
      .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style'] });
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
