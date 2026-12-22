/*!
 * GibUI — add-on components for ShockUI (assets/shock/shock.js), made for modules/gastrointestinal/gi-hemorrhage.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js (cardio.js, lesson.js), before the page data file; css: gib.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   tract   { intro? (html), start?, items:[{id, x, y (0-360, 0-420), label, zone 'up'|'mid'|'low', sev, up?:[color, words], down?:[color, words],
 *               clues:[html], first (html), fix (html)}], note? }      tap the bleeding site on a drawn GI tract. color: red|coffee|black|maroon|brown|none
 *   loss    { intro? (html), start (percent), beta:{label}, pts:[{p (percent), hr, sbp, dbp, rr, uo, skin, mind}], levels:[{max, label, sev, tip (html)}],
 *               hgb (starting value), note? }                          blood-loss slider, beta-blocker switch, first / later hemoglobin
 *   duo     { title?, icon?, cols:[{label, sub, color, icon?}] (2), rows:[{label, icon?, cells:[html x2], why (html)}], note? }   side by side, tap a row for why
 *   gbs     { intro?, presets:[{label, sex, vals:{bun, hgb, sbp, flags:[id]}, say (html)}], bands:[{min, label, sev, text}], note? }   Glasgow-Blatchford score
 *   balloon { intro?, parts:[{id, x, y (0-360, 0-330), label, text (html), sev}], order:[html], warn (html), note? }       balloon tube at the bedside
 *
 * PUBLIC: window.GibUI = { gbs({sex, bun, hgb, sbp, flags}) -> total, at(pts, p, beta) -> vitals }   (bun, hgb, sbp = option index)
 */
(function () {
  'use strict';
  var S = window.ShockUI; if (!S) return;
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon, reg = S.register;
  function press(list, f) { list.forEach(function (b) { b.setAttribute('aria-pressed', f(b) ? 'true' : 'false'); }); }
  function find(a, id) { for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return a[0]; }
  var COL = { red: '#e0182b', coffee: '#5b3420', black: '#17120f', maroon: '#7a1030', brown: '#8d5a2b' };

  /* ------------------------------------------------------------ 1) tract */
  function vomit(c) { return '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M7 18h30l-4 18q-1 4-5 4H16q-4 0-5-4z" fill="#dbe7f3" stroke="#7c93ad" stroke-width="2"/><ellipse cx="22" cy="18" rx="15" ry="5" fill="' + c + '" stroke="#7c93ad" stroke-width="2"/>' + (c === COL.coffee ? '<g fill="#24120a"><circle cx="16" cy="18" r="1.5"/><circle cx="21" cy="20" r="1.5"/><circle cx="26" cy="17" r="1.5"/><circle cx="30" cy="19" r="1.2"/></g>' : '') + '<path d="M22 3v7M15 5l2 5M29 5l-2 5" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/></svg>'; }
  function stool(c) { return '<svg viewBox="0 0 44 44" aria-hidden="true"><ellipse cx="22" cy="24" rx="19" ry="15" fill="#eef3f8" stroke="#7c93ad" stroke-width="2"/><ellipse cx="22" cy="24" rx="13" ry="9.5" fill="' + c + '"/><path d="M14 22q5-5 11-3" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'; }
  function gut() {
    return '<rect x="0" y="0" width="360" height="226" fill="#fff4f0"/><rect x="0" y="226" width="360" height="194" fill="#eef5ff"/><path d="M0 226h360" stroke="#7c93ad" stroke-width="2" stroke-dasharray="6 5"/>' +
      '<text x="10" y="20" class="gt-z">UPPER</text><text x="10" y="244" class="gt-z">LOWER</text>' +
      '<path d="M22 92C30 62 74 52 112 58c34 5 52 16 56 28-26 8-40 24-66 34-32 12-70 8-80-28z" fill="#a4482f" stroke="#6e2a18" stroke-width="2"/><text x="78" y="92" class="gt-o" style="fill:#fff">liver</text>' +
      '<path d="M186 0v78q0 16 12 24" class="gt-w1"/><path d="M186 0v78q0 16 12 24" class="gt-w2"/>' +                                                           // esophagus
      '<path d="M192 98C204 78 232 64 256 78c32 20 28 76-8 100-26 17-60 20-84 8-8-4-8-20 2-20 26 2 42-10 40-30-1-14-20-22-14-38z" fill="#f4a9a4" stroke="#a8434a" stroke-width="3"/>' +          // stomach
      '<path d="M168 176c-20 2-32 12-32 30s14 26 34 24 34-6 44-14" class="gt-w1 s"/><path d="M168 176c-20 2-32 12-32 30s14 26 34 24 34-6 44-14" class="gt-w2 s"/>' +      // duodenum
      '<path d="M214 216c26-10 34 22 6 26-40 6-74 0-76 18s66 6 74 20-74 6-72 22 62 2 72 16-30 18-52 16-46-2-62 4" class="gt-w1 s"/><path d="M214 216c26-10 34 22 6 26-40 6-74 0-76 18s66 6 74 20-74 6-72 22 62 2 72 16-30 18-52 16-46-2-62 4" class="gt-w2 s"/>' +   // small bowel
      '<path d="M82 352c-14-10-12-38-10-62 2-26-4-44 14-50 24-6 40 10 90 8s98-22 112-6-2 62 0 92c2 34-6 46-32 44-26-1-30-18-50-14-16 3-18 14-18 30v26" class="gt-c1"/><path d="M82 352c-14-10-12-38-10-62 2-26-4-44 14-50 24-6 40 10 90 8s98-22 112-6-2 62 0 92c2 34-6 46-32 44-26-1-30-18-50-14-16 3-18 14-18 30v26" class="gt-c2"/>' +   // colon
      '<text x="34" y="320" class="gt-o" text-anchor="middle">colon</text><text x="318" y="150" class="gt-o" text-anchor="middle">stomach</text><text x="226" y="22" class="gt-o">esophagus</text>';
  }
  function Tract(host, data) {
    var D = data.tract; host.classList.add('gb');
    host.innerHTML = (D.intro ? '<p class="gb-in">' + D.intro + '</p>' : '') + '<div class="card gt"><div class="gt-p"><svg viewBox="0 0 360 420" role="img" aria-label="Drawing of the esophagus, stomach, small bowel and colon with eight bleeding sites">' + gut() + '</svg>' +
      D.items.map(function (i, n) { return '<button type="button" class="gt-b" data-id="' + i.id + '" style="left:' + (i.x / 3.6).toFixed(2) + '%;top:' + (i.y / 4.2).toFixed(2) + '%" aria-label="' + esc(i.label) + '"><span>' + (n + 1) + '</span></button>'; }).join('') + '</div>' +
      '<div class="gt-side"><div class="gt-l" role="group" aria-label="Bleeding sites">' + D.items.map(function (i, n) { return '<button type="button" data-id="' + i.id + '"><em>' + (n + 1) + '</em>' + esc(i.label) + '</button>'; }).join('') + '</div><div class="gt-d" aria-live="polite"></div></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    function show(id) {
      var i = find(D.items, id), o = $('.gt-d', host);
      press($$('[data-id]', host), function (b) { return b.dataset.id === i.id; });
      o.style.cssText = sevVars(i.sev);
      o.innerHTML = '<h4>' + esc(i.label) + '</h4><div class="gt-cs"><div>' + (i.up ? vomit(COL[i.up[0]]) + '<span><small>Vomit</small><b>' + esc(i.up[1]) + '</b></span>' : vomit('#f4f7fa') + '<span><small>Vomit</small><b>no blood</b></span>') + '</div><div>' + stool(COL[i.down[0]]) + '<span><small>Stool</small><b>' + esc(i.down[1]) + '</b></span></div></div>' +
        '<ul>' + i.clues.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul><p class="gt-f"><b>First</b> ' + i.first + '</p><p class="gt-x"><b>Fix</b> ' + i.fix + '</p>';
    }
    $$('[data-id]', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(D.start || D.items[0].id);
  }

  /* ------------------------------------------------------------ 2) loss */
  function at(pts, p, beta) {
    var i = 0; while (i < pts.length - 2 && p > pts[i + 1].p) i++;
    var a = pts[i], b = pts[i + 1], f = Math.max(0, Math.min(1, (p - a.p) / (b.p - a.p))), o = {};
    ['hr', 'sbp', 'dbp', 'rr', 'uo'].forEach(function (k) { o[k] = Math.round(a[k] + (b[k] - a[k]) * f); });
    if (beta) o.hr = Math.round(62 + (o.hr - pts[0].hr) * 0.42);
    o.si = o.hr / o.sbp; return o;
  }
  function Loss(host, data) {
    var D = data.loss, p = D.start || 0, beta = false, late = false; host.classList.add('gb');
    host.innerHTML = (D.intro ? '<p class="gb-in">' + D.intro + '</p>' : '') + '<div class="card ls"><div class="ls-top"><svg viewBox="0 0 150 250" aria-hidden="true"><defs><clipPath id="gbBody"><path d="M75 6c14 0 22 11 22 25 0 10-4 18-9 23 20 4 34 10 38 26l13 62c2 9-10 13-14 4l-16-46-2 44-7 92c-1 12-19 12-20 0l-5-76-5 76c-1 12-19 12-20 0l-7-92-2-44-16 46c-4 9-16 5-14-4l13-62c4-16 18-22 38-26-5-5-9-13-9-23C53 17 61 6 75 6z"/></clipPath></defs>' +
      '<g clip-path="url(#gbBody)"><rect class="ls-sk" width="150" height="250"/><rect class="ls-bl" width="150" height="250" y="0"/></g><path d="M75 6c14 0 22 11 22 25 0 10-4 18-9 23 20 4 34 10 38 26l13 62c2 9-10 13-14 4l-16-46-2 44-7 92c-1 12-19 12-20 0l-5-76-5 76c-1 12-19 12-20 0l-7-92-2-44-16 46c-4 9-16 5-14-4l13-62c4-16 18-22 38-26-5-5-9-13-9-23C53 17 61 6 75 6z" fill="none" stroke="#7c93ad" stroke-width="3"/></svg>' +
      '<div class="ls-v" aria-live="polite"></div></div>' +
      '<label class="ls-r"><span>Blood lost</span><b></b><input type="range" min="0" max="45" step="1" value="' + p + '" aria-label="Percent of blood volume lost"></label><div class="ls-m"></div>' +
      '<div class="ls-t"><button type="button" class="chip-b" data-t="beta">' + esc(D.beta.label) + '</button><button type="button" class="chip-b" data-t="late">Hgb hours later</button></div><div class="ls-c" aria-live="polite"></div></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    var bl = $('.ls-bl', host), r = $('input', host);
    function tile(k, v, u, bad) { return '<div class="' + (bad ? 'bad' : '') + '"><small>' + k + '</small><b>' + v + '</b><i>' + u + '</i></div>'; }
    function show() {
      var v = at(D.pts, p, beta), L = D.levels.filter(function (l) { return p <= l.max; })[0], near = D.pts.reduce(function (m, q) { return Math.abs(q.p - p) < Math.abs(m.p - p) ? q : m; }), hg = late ? D.hgb * (1 - p / 100) : D.hgb;
      bl.setAttribute('y', (250 * p / 100 * 1.6).toFixed(0)); $('.ls-sk', host).style.fill = p < 12 ? '#f7dccb' : p < 28 ? '#efe0d6' : p < 38 ? '#dfe0e2' : '#cdd3da';
      $('.ls-r b', host).textContent = p + '% · about ' + (p * 50).toLocaleString('en-US') + ' mL';
      r.setAttribute('aria-valuetext', p + ' percent, about ' + p * 50 + ' milliliters');
      $('.ls-v', host).innerHTML = tile('HR', v.hr, 'bpm', v.hr > 100) + tile('BP', v.sbp + '/' + v.dbp, 'mmHg', v.sbp < 90) + tile('Urine', v.uo, 'mL/h', v.uo < 30) + tile('Hgb', hg.toFixed(1), late ? 'hours later' : 'first draw', hg < 7) + tile('Skin', near.skin, near.mind, p >= 15) + tile('HR ÷ SBP', v.si.toFixed(2), 'shock index', v.si > 0.9);
      $('.ls-m', host).innerHTML = D.levels.map(function (l) { return '<span style="' + sevVars(l.sev) + '" class="' + (l === L ? 'on' : '') + '">' + esc(l.label) + '</span>'; }).join('');
      var c = $('.ls-c', host); c.style.cssText = sevVars(L.sev);
      c.innerHTML = '<p>' + (beta && p >= 15 ? '<b>HR ' + v.hr + ' looks fine. It is not.</b> The beta-blocker holds it down. ' + (p > 30 ? L.tip : 'Look at skin, urine and BP.') : !late && p >= 20 ? L.tip + ' <b>And the first Hgb still reads ' + D.hgb.toFixed(1) + '.</b>' : L.tip) + '</p>';
      press($$('.ls-t button', host), function (b) { return b.dataset.t === 'beta' ? beta : late; });
    }
    r.addEventListener('input', function () { p = +r.value; show(); });
    $$('.ls-t button', host).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.t === 'beta') beta = !beta; else late = !late; show(); }); });
    show();
  }

  /* ------------------------------------------------------------ 3) duo: two columns, tap for why */
  function Duo(host, data) {
    var D = data.duo; host.classList.add('gb');
    host.innerHTML = (D.title ? '<h3 class="gb-h">' + icon(D.icon || 'grid') + ' ' + esc(D.title) + '</h3>' : '') + '<div class="card du"><div class="du-h">' + D.cols.map(function (c) { return '<div style="--pc:' + c.color + '">' + (c.icon ? icon(c.icon) : '') + '<b>' + esc(c.label) + '</b><small>' + esc(c.sub) + '</small></div>'; }).join('') + '</div>' +
      D.rows.map(function (r) { return '<div class="du-r"><button type="button" aria-expanded="false"><span class="du-l">' + (r.icon ? icon(r.icon) : '') + ' ' + esc(r.label) + '<i>why?</i></span>' + r.cells.map(function (c, k) { return '<span class="du-x" style="--pc:' + D.cols[k].color + '">' + c + '</span>'; }).join('') + '</button><p hidden>' + r.why + '</p></div>'; }).join('') + '</div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '');
    $$('.du-r button', host).forEach(function (b) { b.addEventListener('click', function () { var on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on ? 'true' : 'false'); b.nextElementSibling.hidden = !on; $('i', b).textContent = on ? 'close' : 'why?'; }); });
  }

  /* ------------------------------------------------------------ 4) gbs */
  var GB = {
    bun: { label: 'BUN (mg/dL)', icon: 'kidney', opts: [[0, 'under 18.2'], [2, '18.2–22.3'], [3, '22.4–27.9'], [4, '28–69.9'], [6, '70 or more']] },
    hgbM: { label: 'Hemoglobin (g/dL), men', icon: 'blood', opts: [[0, '13 or more'], [1, '12–12.9'], [3, '10–11.9'], [6, 'under 10']] },
    hgbW: { label: 'Hemoglobin (g/dL), women', icon: 'blood', opts: [[0, '12 or more'], [1, '10–11.9'], [6, 'under 10']] },
    sbp: { label: 'Systolic BP (mmHg)', icon: 'gauge', opts: [[0, '110 or more'], [1, '100–109'], [2, '90–99'], [3, 'under 90']] },
    flags: [['hr', 1, 'Pulse ≥ 100'], ['mel', 1, 'Melena'], ['syn', 2, 'Fainted'], ['liv', 2, 'Liver disease'], ['hf', 2, 'Heart failure']]
  };
  function gbs(v) { return GB.bun.opts[v.bun][0] + GB[v.sex === 'w' ? 'hgbW' : 'hgbM'].opts[v.hgb][0] + GB.sbp.opts[v.sbp][0] + GB.flags.reduce(function (t, f) { return t + (v.flags.indexOf(f[0]) >= 0 ? f[1] : 0); }, 0); }
  function Gbs(host, data) {
    var D = data.gbs, v = { sex: 'm', bun: 0, hgb: 0, sbp: 0, flags: [] }, say = ''; host.classList.add('gb');
    host.innerHTML = '<div class="card gs">' + (D.intro ? '<p class="gb-in">' + D.intro + '</p>' : '') + '<div class="gs-pre" role="group" aria-label="Load a patient">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b" data-p="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="gs-in"></div><div class="gs-out" aria-live="polite"></div>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</div>';
    function row(k, q) { return '<div class="gs-r" role="group" aria-label="' + esc(q.label) + '"><b>' + icon(q.icon) + ' ' + esc(q.label) + '</b><div style="--n:' + q.opts.length + '">' + q.opts.map(function (o, i) { return '<button type="button" data-k="' + k + '" data-i="' + i + '" aria-pressed="' + (v[k] === i) + '"><em>' + o[0] + '</em><span>' + esc(o[1]) + '</span></button>'; }).join('') + '</div></div>'; }
    function show(f) {
      var act = f && document.activeElement && host.contains(document.activeElement) ? document.activeElement.getAttribute('data-k') + '|' + document.activeElement.getAttribute('data-i') : null;
      $('.gs-in', host).innerHTML = '<div class="gs-sex" role="group" aria-label="Sex"><button type="button" data-k="sex" data-i="m" aria-pressed="' + (v.sex === 'm') + '">Man</button><button type="button" data-k="sex" data-i="w" aria-pressed="' + (v.sex === 'w') + '">Woman</button></div>' + row('bun', GB.bun) + row('hgb', v.sex === 'w' ? GB.hgbW : GB.hgbM) + row('sbp', GB.sbp) +
        '<div class="gs-f" role="group" aria-label="Yes or no">' + GB.flags.map(function (q) { return '<button type="button" data-k="flag" data-i="' + q[0] + '" aria-pressed="' + (v.flags.indexOf(q[0]) >= 0) + '"><em>+' + q[1] + '</em>' + esc(q[2]) + '</button>'; }).join('') + '</div>';
      var t = gbs(v), b = D.bands[0]; D.bands.forEach(function (x) { if (t >= x.min) b = x; });
      var o = $('.gs-out', host); o.style.cssText = sevVars(b.sev); o.innerHTML = '<div class="gs-n"><b>' + t + '</b><small>of 23</small></div><div><strong>' + esc(b.label) + '</strong><p>' + b.text + '</p>' + (say ? '<p class="gs-say">' + say + '</p>' : '') + '</div>';
      press($$('.gs-pre button', host), function (x) { return D.presets[+x.dataset.p].say === say; });
      if (act) { var q = act.split('|'), e = $('[data-k="' + q[0] + '"][data-i="' + q[1] + '"]', host); if (e) e.focus(); }
    }
    $('.gs-in', host).addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var k = b.dataset.k, i = b.dataset.i; say = ''; b.focus();
      if (k === 'sex') { if (v.sex !== i) { v.sex = i; v.hgb = 0; } } else if (k === 'flag') { var n = v.flags.indexOf(i); if (n >= 0) v.flags.splice(n, 1); else v.flags.push(i); } else v[k] = +i;
      show(true);
    });
    $$('.gs-pre button', host).forEach(function (b) { b.addEventListener('click', function () { var p = D.presets[+b.dataset.p]; v = { sex: p.sex, bun: p.vals.bun, hgb: p.vals.hgb, sbp: p.vals.sbp, flags: p.vals.flags.slice() }; say = p.say; show(); }); });
    show();
  }

  /* ------------------------------------------------------------ 5) balloon tube */
  function tube() {
    return '<rect width="360" height="330" fill="#f4f8fc"/><path d="M118 34c0-22 22-34 48-34h40c30 0 44 20 44 46v32c0 14-10 20-22 24l-6 40c32 8 60 22 66 60l14 128H60l16-128c6-34 32-50 62-58l-2-34c-12-8-18-22-18-40z" fill="#f6ddcc" stroke="#caa48a" stroke-width="2"/>' +
      '<path d="M176 74v124" stroke="#f0b0a8" stroke-width="42" fill="none"/><path d="M176 74v124" stroke="#fbdcd6" stroke-width="32" fill="none"/>' +
      '<path d="M160 196c-4 18-46 24-56 62-8 34 20 60 62 58 50-2 88-30 86-70-2-26-24-40-42-34-12 4-20-4-18-16z" fill="#fbdcd6" stroke="#d9857c" stroke-width="5"/>' +
      '<rect x="163" y="104" width="26" height="80" rx="13" fill="#ffd43b" fill-opacity=".85" stroke="#c98a00" stroke-width="2"/><ellipse cx="178" cy="234" rx="44" ry="34" fill="#4dabf7" fill-opacity=".75" stroke="#1864ab" stroke-width="2.5"/>' +
      '<path d="M176 292v-170c0-40-2-50-34-54L20 58" fill="none" stroke="#c92a2a" stroke-width="9" stroke-linecap="round"/><path d="M176 292v-170c0-40-2-50-34-54L20 58" fill="none" stroke="#ff8787" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M20 58v52" stroke="#495057" stroke-width="3" stroke-dasharray="4 4"/><path d="M8 110h24l4 32H4z" fill="#868e96" stroke="#495057" stroke-width="2"/><path d="M12 48h16v14H12z" fill="#495057"/>' +
      '<path d="M176 78C176 62 206 58 250 44l60-18" fill="none" stroke="#1971c2" stroke-width="7" stroke-linecap="round"/><path d="M176 78v88" stroke="#1971c2" stroke-width="5" opacity=".55"/>' +
      '<g transform="translate(316 150)"><rect x="-36" y="-26" width="72" height="56" rx="8" fill="#fff" stroke="#adb5bd" stroke-width="2"/><path d="M-20-14L12 14M20-14L-12 14" stroke="#495057" stroke-width="4" stroke-linecap="round"/><circle cx="-16" cy="18" r="6.5" fill="none" stroke="#e03131" stroke-width="4"/><circle cx="16" cy="18" r="6.5" fill="none" stroke="#e03131" stroke-width="4"/></g>';
  }
  function Balloon(host, data) {
    var D = data.balloon; host.classList.add('gb');
    host.innerHTML = '<details class="card bt"><summary>' + icon('warn') + '<span><b>' + esc(D.title) + '</b><small>' + esc(D.sub) + '</small></span></summary>' + (D.intro ? '<p class="gb-in">' + D.intro + '</p>' : '') + '<div class="bt-g"><div class="bt-p"><svg viewBox="0 0 360 330" role="img" aria-label="Drawing: balloon tube in the esophagus and stomach with traction, a breathing tube, and scissors at the bed">' + tube() + '</svg>' +
      D.parts.map(function (i, n) { return '<button type="button" class="gt-b" data-id="' + i.id + '" style="left:' + (i.x / 3.6).toFixed(2) + '%;top:' + (i.y / 3.3).toFixed(2) + '%" aria-label="' + esc(i.label) + '"><span>' + (n + 1) + '</span></button>'; }).join('') + '</div><div><div class="bt-d" aria-live="polite"></div><ol class="bt-o">' + D.order.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ol></div></div><p class="bt-w">' + D.warn + '</p>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</details>';
    function show(id) { var i = find(D.parts, id), o = $('.bt-d', host); press($$('.gt-b', host), function (b) { return b.dataset.id === i.id; }); o.style.cssText = sevVars(i.sev); o.innerHTML = '<b>' + (D.parts.indexOf(i) + 1) + '. ' + esc(i.label) + '</b><p>' + i.text + '</p>'; }
    $$('.gt-b', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.id); }); });
    show(D.parts[0].id);
  }

  reg('tract', Tract, 'tract'); reg('loss', Loss, 'loss'); reg('duo', Duo, 'duo'); reg('gbs', Gbs, 'gbs'); reg('balloon', Balloon, 'balloon');
  window.GibUI = { gbs: gbs, at: at };
})();
