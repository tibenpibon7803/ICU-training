/*!
 * NutritionUI — add-on components for ShockUI (assets/shock/shock.js), used by modules/gastrointestinal/malnutrition.html.
 * Pure vanilla JS, no dependencies, offline, no sound. Load after shock.js; styles in nutrition.css (after ngt.css and bowel.css). All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ...
 *
 * DATA FORMAT  (? = optional)
 *   nutank  { max (days), start, signs:[{icon, label, from (day it lights up)}], stages:[{to (day), sev, name, text (html)}], note (html) }
 *           fuel level = 1 - day/max (a sketch); muscle left = 100 - 2 a day to day 7, then 1 a day (a sketch after day 7)
 *   nurisk  { ask (html), a:{label}, b:{label}, items:[{label, kind:'a'|'b'|'x', why (html)}], say:{none, a, b, both} (html), note (html) }
 *   numap   { start, parts:[{id, label, x, y, lose, sign (html), think (html), act (html)}], note (html) }   ids drawn: stomach, bile, pancreas, duod, jej, ileum, short
 *   nugoal  { min, max, start (kg), kcal:[lo, hi], prot:[lo, hi], prop:{rate max, start}, text (html), note (html) }
 *   nubag   { spots:[{icon, label, x, y, text (html), sev?}], note (html) }
 *
 * PUBLIC: window.NutritionUI = { muscle(day) -> %, goal(kg, kcal, prot) -> [kcalLo, kcalHi, gLo, gHi], propofol(mL/h) -> kcal/day }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('NutritionUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    nuscale: '<path d="M4 20h16L18 9H6zM12 9V5M8 5h8M9 15a3 3 0 0 1 6 0"/>',
    numuscle: '<path d="M4 19c0-8 2-13 6-15l3 2-2 4c5-1 9 2 9 6 0 3-3 4-7 4s-6-1-9-1z"/><path d="M10 13c1-2 3-3 5-2"/>',
    nufork: '<path d="M6 3v6a2 2 0 0 0 4 0V3M8 3v18M17 21v-8h-3c0-5 1-9 3-10z"/>',
    nubag: '<path d="M7 5h10v11a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3zM12 19v3M10 5V2h4v3M10 12h4M12 10v4"/>',
    nufilter: '<path d="M12 1v4M12 19v4M5 5h14v14H5zM5 12h14M8 15h1M12 16h1M16 15h1"/>',
    nugut: '<path d="M8 3v4c0 3 8 2 8 5s-9 2-9 5 8 2 8 5M4 8v11M20 8v11"/>',
    nubelow: '<path d="M3 7h18M12 11v9M8 16l4 4 4-4"/>'
  });
  function pressed(n, on) { n.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function each(h, s, fn) { $$(s, h).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : sev === 'info' ? 'info' : 'warn') + '<span>' + html + '</span></div>'; }
  function pins(list) { return list.map(function (q, i) { return '<g class="nu-pin" data-i="' + i + '" role="button" tabindex="0" aria-label="' + esc(q.label) + '"><circle class="nu-hit" cx="' + q.x + '" cy="' + q.y + '" r="21"/><circle class="nu-pc" cx="' + q.x + '" cy="' + q.y + '" r="12"/><text x="' + q.x + '" y="' + (q.y + 5) + '" text-anchor="middle">' + (i + 1) + '</text></g>'; }).join(''); }
  function wire(host, show) {
    $$('[data-i]', host).forEach(function (b) {
      b.addEventListener('click', function () { show(+b.dataset.i); });
      if (b.tagName.toLowerCase() === 'g') b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(+b.dataset.i); } });
    });
  }
  function mark(host, i) { $$('.nu-pin', host).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === i); }); pressed($$('button[data-i]', host), function (b) { return +b.dataset.i === i; }); }

  /* ------------------------------------------------------------ 1) the tank */
  function muscle(d) { return d <= 7 ? 100 - 2 * d : 86 - (d - 7); }
  function Tank(host, data) {
    var D = data.nutank;
    host.classList.add('ngt', 'nu');
    host.innerHTML = '<div class="card"><label class="ngt-sl"><span>ICU day without a feeding plan <b></b></span><input type="range" class="rng-neu" min="0" max="' + D.max + '" step="1" value="' + D.start + '"></label><div class="nu-tk"><div class="nu-ts"></div><ul class="nu-ls"></ul></div><div class="nu-tt" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function show(d) {
      var L = 1 - d / D.max, st = D.stages.filter(function (s) { return d <= s.to; })[0], y = 34 + 146 * (1 - L), m = muscle(d), k = .55 + .45 * (m - 79) / 21, col = L > .66 ? '#2b8a3e' : L > .33 ? '#e8890c' : '#c92a2a';
      $('.ngt-sl b', host).textContent = 'day ' + d;
      $('.nu-ts', host).innerHTML = '<svg viewBox="0 0 190 200" role="img" aria-label="Fuel tank ' + Math.round(L * 100) + '% full; arm with about ' + m + '% of its muscle left"><rect x="14" y="26" width="74" height="162" rx="14" fill="#eef3f8" stroke="#495a6b" stroke-width="5"/><path d="M36 26V14H66V26" fill="none" stroke="#495a6b" stroke-width="5"/><path d="M20 ' + y.toFixed(1) + 'q9 -5 18 0t18 0t18 0h8V172q0 10 -10 10H30q-10 0 -10 -10Z" fill="' + col + '"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M74 ' + (48 + i * 36) + 'h10" stroke="#0b2545" stroke-width="3"/>'; }).join('') +
        '<text x="51" y="112" text-anchor="middle" class="nu-big">' + Math.round(L * 100) + '%</text>' +
        '<g transform="translate(142 104)"><path d="M' + (-26 * k) + ' -80C' + (-40 * k) + ' -30 ' + (-34 * k) + ' 30 ' + (-22 * k) + ' 84H' + (22 * k) + 'C' + (34 * k) + ' 30 ' + (40 * k) + ' -30 ' + (26 * k) + ' -80Z" fill="#e8b98f" stroke="#b9855c" stroke-width="2.5"/><path d="M0 -76C' + (-30 * k) + ' -40 ' + (-26 * k) + ' 30 0 76C' + (26 * k) + ' 30 ' + (30 * k) + ' -40 0 -76Z" fill="#c0453a"/><path d="M' + (-8 * k) + ' -40Q' + (-14 * k) + ' 0 ' + (-6 * k) + ' 44M' + (8 * k) + ' -40Q' + (14 * k) + ' 0 ' + (6 * k) + ' 44" stroke="#f0a79f" stroke-width="2" fill="none"/><text y="4" text-anchor="middle" class="nu-big nu-w">' + m + '%</text></g></svg><p><span>Fuel</span><span>Muscle</span></p>';
      $('.nu-ls', host).innerHTML = D.signs.map(function (s) { var on = d >= s.from; return '<li class="' + (on ? 'on' : '') + '">' + icon(s.icon) + '<span>' + esc(s.label) + '</span>' + icon(on ? 'warn' : 'check', 'nu-e') + '</li>'; }).join('');
      $('.nu-tt', host).innerHTML = verdict(st.sev, '<b>' + esc(st.name) + '.</b> ' + st.text);
    }
    $('input', host).addEventListener('input', function (e) { show(+e.target.value); }); show(D.start);
  }

  /* ------------------------------------------------------------ 2) who is at risk */
  function Risk(host, data) {
    var D = data.nurisk, on = {};
    host.classList.add('ngt', 'nu');
    host.innerHTML = '<div class="card"><p class="ngt-q">' + D.ask + '</p><div class="nu-rk">' + D.items.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-pressed="false">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="nu-bx"><div data-k="a">' + icon('user') + '<b>' + esc(D.a.label) + '</b><span></span></div><i>+</i><div data-k="b">' + icon('flask') + '<b>' + esc(D.b.label) + '</b><span></span></div></div><div class="nu-rt" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function n(k) { return D.items.filter(function (x, i) { return x.kind === k && on[i]; }).length; }
    function show(last) {
      var a = n('a'), b = n('b'); pressed($$('.nu-rk button', host), function (q) { return !!on[q.dataset.i]; });
      ['a', 'b'].forEach(function (k) { var e = $('[data-k="' + k + '"]', host), c = k === 'a' ? a : b; e.classList.toggle('on', c > 0); $('span', e).textContent = c ? c + ' found' : 'none yet'; });
      var w = last != null && on[last] ? D.items[last].why + '<br>' : '';
      $('.nu-rt', host).innerHTML = last != null && on[last] && D.items[last].kind === 'x' ? verdict('severe', D.items[last].why) : verdict(a && b ? 'critical' : a || b ? 'moderate' : 'info', w + (a && b ? D.say.both : a ? D.say.a : b ? D.say.b : D.say.none));
    }
    each(host, '[data-i]', function (q) { var i = q.dataset.i; on[i] = !on[i]; show(i); }); show(null);
  }

  /* ------------------------------------------------------------ 3) gut map */
  var GUT = [
    ['colon', 'M66 300V206H238V300C238 322 210 326 170 318', 26],
    ['jej', 'M150 196C96 190 92 214 130 214H176C214 214 212 234 176 234H132', 15],
    ['ileum0', 'M132 234C96 234 96 256 132 256H178C212 256 210 276 176 276H120', 14],
    ['ileum', 'M120 276C106 276 96 282 72 284', 14],
    ['duod', 'M136 128C112 130 104 144 106 166C108 188 130 194 150 196', 17]
  ];
  function gut(id) {
    var hit = { short: ['jej', 'ileum0', 'ileum'], duod: ['duod'], jej: ['jej'], ileum: ['ileum'] }[id] || [], s = '<path d="M60 4C52 90 34 150 38 330H262C266 150 248 90 240 4Z" fill="#fbeee3"/>';
    s += '<path d="M66 62C60 40 100 26 168 34C182 40 160 62 132 74C104 88 72 92 66 62Z" class="nu-o' + (id === 'bile' ? ' hit' : '') + '" style="--c:#b5623a"/><path d="M106 76c-6 12 0 26 10 26s10-14 4-28z" class="nu-o' + (id === 'bile' ? ' hit' : '') + '" style="--c:#6a9f3b"/><path d="M116 102C116 116 112 122 114 134" class="nu-duct' + (id === 'bile' ? ' hit' : '') + '"/>';
    s += '<path d="M186 4V56C186 70 176 74 174 84C168 112 150 116 136 118V138C172 142 214 126 220 88C224 60 206 48 198 54V4Z" class="nu-o' + (id === 'stomach' ? ' hit' : '') + '" style="--c:#e8a08c"/>';
    s += GUT.map(function (g) { var h = hit.indexOf(g[0]) >= 0; return '<path d="' + g[1] + '" fill="none" stroke="#a65b48" stroke-width="' + (g[2] + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + g[1] + '" fill="none" stroke="' + (h ? '#ff5a4d' : g[0] === 'colon' ? '#f0c9b8' : '#f1ad9b') + '" stroke-width="' + g[2] + '" stroke-linecap="round" stroke-linejoin="round"' + (id === 'short' && h ? ' stroke-dasharray="3 22"' : '') + (h ? ' class="nu-h"' : '') + '/>'; }).join('');
    s += '<path d="M120 164C130 152 160 156 178 150C200 142 216 144 220 150C212 164 186 168 168 172C146 178 124 178 120 164Z" class="nu-o' + (id === 'pancreas' ? ' hit' : '') + '" style="--c:#f2c14e"/>';
    return s;
  }
  function Gut(host, data) {
    var D = data.numap;
    host.classList.add('ngt', 'nu');
    host.innerHTML = '<div class="card"><div class="nu-gm"><div class="nu-gs"></div><div class="nu-gt" aria-live="polite"></div></div><div class="nu-gb" role="group" aria-label="Sick or missing part">' + D.parts.map(function (q, i) { return '<button type="button" class="chip-b" data-i="' + i + '"><b>' + (i + 1) + '</b> ' + esc(q.label) + '</button>'; }).join('') + '</div><p class="fine">' + D.note + '</p></div>';
    var box = $('.nu-gs', host);
    box.innerHTML = '<svg viewBox="30 0 240 330" role="group" aria-label="Gut map. Tap a part."><g class="nu-dw"></g>' + pins(D.parts) + '</svg>';
    function show(i) {
      var q = D.parts[i]; $('.nu-dw', box).innerHTML = gut(q.id); mark(host, i);
      $('.nu-gt', host).innerHTML = '<h3>' + esc(q.label) + '</h3><p class="nu-ls1">' + icon('nubelow') + '<span><b>' + esc(q.lose) + '</b></span></p><p>' + icon('eye') + '<span>' + q.sign + '</span></p><p>' + icon('search') + '<span>' + q.think + '</span></p><p class="ok">' + icon('check') + '<span>' + q.act + '</span></p>';
    }
    wire(host, show); show(D.start);
  }

  /* ------------------------------------------------------------ 4) goals */
  function goal(kg, k, g) { return [kg * k[0], kg * k[1], kg * g[0], kg * g[1]].map(function (v) { return Math.round(v); }); }
  function propofol(r) { return Math.round(r * 24 * 1.1); }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ','); }
  function Goal(host, data) {
    var D = data.nugoal;
    host.classList.add('ngt', 'nu');
    host.innerHTML = '<div class="card"><label class="ngt-sl"><span>Weight <b class="w"></b></span><input type="range" class="rng-neu" data-k="w" min="' + D.min + '" max="' + D.max + '" step="1" value="' + D.start + '"></label><div class="nu-gl" aria-live="polite"></div><label class="ngt-sl"><span>Propofol running? <b class="p"></b></span><input type="range" class="rng-neu" data-k="p" min="0" max="' + D.prop.max + '" step="1" value="' + D.prop.start + '"></label><p class="nu-pp" aria-live="polite"></p>' + verdict('info', D.text) + '<p class="fine">' + D.note + '</p></div>';
    var w = $('[data-k="w"]', host), p = $('[data-k="p"]', host);
    function show() {
      var g = goal(+w.value, D.kcal, D.prot), r = +p.value, c = propofol(r);
      $('b.w', host).textContent = w.value + ' kg · ' + Math.round(w.value * 2.2046) + ' lb'; $('b.p', host).textContent = r + ' mL/h';
      $('.nu-gl', host).innerHTML = '<div><small>Calories a day</small><b>' + num(g[0]) + '–' + num(g[1]) + '</b><span>' + D.kcal.join('–') + ' kcal/kg</span></div><div><small>Protein a day</small><b>' + g[2] + '–' + g[3] + ' g</b><span>' + D.prot.map(function (x) { return x.toFixed(1); }).join('–') + ' g/kg</span></div>';
      $('.nu-pp', host).innerHTML = r ? '<b>+' + num(c) + ' kcal a day of fat.</b> Tell the dietitian. No protein in it.' : 'No extra calories from propofol.';
    }
    w.addEventListener('input', show); p.addEventListener('input', show); show();
  }

  /* ------------------------------------------------------------ 5) the TPN bag */
  function Bag(host, data) {
    var D = data.nubag;
    host.classList.add('ngt', 'nu');
    var s = '<rect width="340" height="250" rx="14" fill="#eef5fb"/><path d="M44 244V14H96" stroke="#6c7a89" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M92 14v12" stroke="#6c7a89" stroke-width="4"/><path d="M60 26H126V102C126 116 116 122 104 122H82C70 122 60 116 60 102Z" fill="#fffdf3" stroke="#8596a8" stroke-width="3"/><path d="M63 50H123V102C123 113 114 119 104 119H82C72 119 63 113 63 102Z" fill="#fbe9a9"/><rect x="72" y="60" width="42" height="26" rx="3" fill="#fff" stroke="#8596a8"/><path d="M77 67h32M77 73h32M77 79h20" stroke="#8596a8" stroke-width="2"/>' +
      '<path d="M93 122V150H40" stroke="#e6c65a" stroke-width="4" fill="none"/><rect x="20" y="136" width="48" height="58" rx="6" fill="#495a6b"/><rect x="26" y="143" width="36" height="17" rx="2" fill="#8ce99a"/><circle cx="34" cy="178" r="5" fill="#dfe5ec"/><circle cx="54" cy="178" r="5" fill="#dfe5ec"/>' +
      '<path d="M44 194V226H120" stroke="#e6c65a" stroke-width="4" fill="none"/><rect x="120" y="210" width="34" height="32" rx="7" fill="#fff" stroke="#1971c2" stroke-width="3"/><path d="M126 226h22M129 218v16M137 218v16M145 218v16" stroke="#1971c2" stroke-width="2"/>' +
      '<circle cx="272" cy="44" r="26" fill="#e8b98f" stroke="#b9855c" stroke-width="2"/><path d="M246 38C246 8 298 8 298 38C286 26 260 26 246 38Z" fill="#4a2f22"/><path d="M262 66V86C240 92 214 98 208 130V250H336V130C332 98 306 92 284 86V66Z" fill="#e8b98f" stroke="#b9855c" stroke-width="2"/><path d="M206 202C230 192 312 192 338 202V250H206Z" fill="#9cc3e6" stroke="#5c86ad" stroke-width="2"/>' +
      '<path d="M222 160C236 150 268 152 278 160C274 180 236 190 222 160Z" fill="#a4552f" stroke="#6f3217" stroke-width="2"/><rect x="286" y="100" width="36" height="32" rx="4" fill="#fff" fill-opacity=".85" stroke="#1971c2" stroke-width="2"/><path d="M304 118V146M304 118L316 146" stroke="#6c7a89" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M314 144l5 14" stroke="#1971c2" stroke-width="6" stroke-linecap="round"/><path d="M154 226H292Q304 226 304 214V146" stroke="#d9a821" stroke-width="4.5" fill="none"/>';
    host.innerHTML = '<div class="card"><svg class="ngt-svg" viewBox="0 0 340 250" role="group" aria-label="TPN bag, pump, filter and central line. Tap a number.">' + s + pins(D.spots) + '</svg><div class="nu-bt" role="group" aria-label="Checks">' + D.spots.map(function (q, i) { return '<button type="button" data-i="' + i + '">' + icon(q.icon) + '<span>' + (i + 1) + '. ' + esc(q.label) + '</span></button>'; }).join('') + '</div><div class="nu-bs" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function show(i) { mark(host, i); $('.nu-bs', host).innerHTML = verdict(D.spots[i].sev || 'info', D.spots[i].text); }
    wire(host, show); show(0);
  }

  S.register('nutank', Tank, 'nutank'); S.register('nurisk', Risk, 'nurisk'); S.register('numap', Gut, 'numap'); S.register('nugoal', Goal, 'nugoal'); S.register('nubag', Bag, 'nubag');
  window.NutritionUI = { muscle: muscle, goal: goal, propofol: propofol };
})();
