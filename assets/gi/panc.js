/*!
 * PancUI — add-on components for ShockUI (assets/shock/shock.js) used by modules/gastrointestinal/pancreatitis.html and
 * modules/gastrointestinal/peritonitis.html. Pure vanilla JS, no dependencies, offline, no sound. All drawings are original sketches.
 * Load after shock.js (cardio.js, lesson.js) and assets/gi/bowel.js, before the page data file; css: bowel.css (shared bw- classes), then panc.css.
 * A component whose data key is missing is skipped. Fields marked (html) may use <b>, <a>, &lt; ... Everything else is escaped.
 *
 * DATA FORMAT  (? = optional)
 *   pctrig   { start, items:[6: {id:'stone'|'alcohol'|'fat'|'ercp'|'drug'|'calcium', label, icon, how, do (html)}], stages:[3: {label, text (html)}] }
 *              tap a trigger, then follow the enzymes: wake up, leak here, leak everywhere
 *   pcdx     { start:{pain, x, scan}, yes, no, level (html), note? }   2 of 3 rule; x = lipase as a multiple of the upper limit
 *   pcbad    { tabs:[3 labels], grade:{h, local, tiers:[3: {tag, sev, text}]}, bisap:{on:[bool x5], items:[5: {label, sub}], risk:[6 strings], low, high},
 *              trend:{hct, b0, b24, cut, high, texts:{none, high, one, both}}, notes:[3 html] }
 *   pcfluid  { kg, dry, note, levels:[5: {tag, sev, hr, uo, bun, hct, see, do}] (html) }
 *   pcclock  { start, phases:[{label, sub, sev, lead (html), items:[{pin:[x, y], label, text (html)}]}] }   body with numbered pins
 *   pcca     { title, a:{name, how, yes}, b:{name, how, yes}, text (html) }   low calcium: cheek tap, cuff test
 *   pcstep   { title, steps:[3: {label, text}], note (html) }
 *   ptdoor   { start, items:[{id:'primary'|'secondary'|'tertiary'|'pd', label, sub, who, germs, fluid, fix (html)}] }
 *   ptlab    { kinds:[{id, label, icon}], cases:[{who, clue (html), rows:[[name, value, flagged?]], a, why, act, no:{kind: html}}], end (html) }
 *   ptquiet  { tabs:[{label, sev, belly, see, do (html), dots?:[{label, n}] (n of 100)}], note? }
 *   pthour   { steps:[{at, label, text (html), sev}], note? }
 *   ptspace  { start, levels:[4: {tag, sev, text (html)}] }   fluid moves from the vessels into the belly
 *
 * PUBLIC: window.PancUI = { fluids(kg, dry), grade(hours, local), bisap([bool]), trend(hct, b0, b24, cut) }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('PancUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    pcstone: '<path d="M8 4l8 1 5 7-4 7-9 1-5-7z"/><path d="M8 4l2 7 7 8M10 11l11 1"/>',
    pcscope: '<path d="M4 3v8a6 6 0 0 0 12 0V9a3 3 0 0 1 6 0"/><circle cx="4" cy="3" r="1.4"/><path d="M22 9v4"/>',
    pcpanc: '<path d="M3 12c0-4 4-5 7-4 4 1 7-3 10-2 2 1 2 4 0 5-4 2-7 2-10 4s-7 1-7-3z"/><path d="M6 12c4 0 8-3 12-4"/>',
    pcca: '<circle cx="12" cy="12" r="9"/><path d="M10.6 9.5a3 3 0 1 0 0 5"/><circle cx="14.8" cy="13.1" r="1.7"/><path d="M16.6 11.3v3.7"/>',
    pcbag: '<path d="M7 3h10l1 13a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z"/><path d="M12 20v2M6.5 10q3-2 5.5 0t5.5 0"/>',
    pchole: '<circle cx="12" cy="12" r="8" stroke-dasharray="38 12"/><path d="M19 5l3-3M20 9h3M15 4l1-3"/>',
    pcliver: '<path d="M2 11c1-5 7-7 12-6 4 0 8 1 8 4 0 4-6 5-10 6-3 2-7 3-9 1-1-1-1-3-1-5z"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function P(d, fill, stroke, w, x) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + ' ' + (x || '') + '/>'; }
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="bw-t ' + (c || '') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function E(x, y, rx, ry, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + (x2 || '') + '/>'; }
  function tube(d, w, col, edge) { return P(d, null, edge || '#8a5648', w + 4) + P(d, null, col, w); }
  function fine(t) { return t ? '<p class="bw-fine">' + t + '</p>' : ''; }
  function svg(w, h, lbl, s, c) { return '<svg class="' + (c || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(lbl) + '">' + s + '</svg>'; }
  function ico(n, x, y, z, col) { return '<g style="color:' + col + '">' + icon(n).replace('<svg', '<svg x="' + x + '" y="' + y + '" width="' + z + '" height="' + z + '" style="width:' + z + 'px;height:' + z + 'px"') + '</g>'; }
  function row(ic, k, t, c) { return '<div class="bw-row ' + (c || '') + '">' + icon(ic) + '<p>' + (k ? '<b class="bw-k">' + esc(k) + '</b> ' : '') + t + '</p></div>'; }
  function slider(id, label, min, max, step, v) { return '<div class="bw-sl"><label for="' + id + '">' + esc(label) + '</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"></div>'; }
  function tabs(labels, name) { return '<div class="bw-tabs" style="--n:' + labels.length + '" role="group" aria-label="' + esc(name) + '">' + labels.map(function (l, i) { return '<button type="button" data-i="' + i + '">' + esc(l) + '</button>'; }).join('') + '</div>'; }
  function onTabs(host, fn) { $$('.bw-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { fn(+b.dataset.i); }); }); }
  function tog(i, label, sub) { return '<button type="button" class="pc-tg" data-t="' + i + '"><i aria-hidden="true"></i><span><b>' + esc(label) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span></button>'; }
  function out(host, id, h, t) { $('output[for="' + id + '"]', host).innerHTML = h; $('#' + id, host).setAttribute('aria-valuetext', t); }
  function say(sev, h) { return '<p class="bw-say" style="' + sevVars(sev) + '">' + h + '</p>'; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ------------------------------------------------------------ 1) pctrig: trigger, enzymes, leak */
  var PAN = 'M84 98C96 76 124 72 150 80C190 88 236 68 282 52C306 46 318 64 306 80C280 106 226 114 180 120C150 124 138 142 116 146C90 148 76 122 84 98Z', PINK = '#f3b3a2';
  var DOTS = [[112, 100], [140, 96], [168, 104], [196, 94], [222, 98], [248, 80], [274, 76], [128, 122], [294, 64]];
  function pancreas(tr, st) {
    var s = '', stone = tr === 'stone';
    s += P('M70 6C100 -8 230 -10 262 8C250 30 190 34 150 34C110 40 72 34 70 6Z', '#a5513f', '#6d3226', 2) + T(222, 18, 'liver', 'w');
    if (st === 1) s += '<g class="bw-bub">' + E(196, 108, 142, 54, '#ffd8c9', 'opacity=".75"') + '</g>';
    s += tube('M124 48C78 40 58 70 58 112C58 158 84 176 140 172', 22, PINK);
    s += '<g' + (st === 1 ? ' transform="translate(-11 -7) scale(1.07)"' : '') + '>' + P(PAN, st === 1 ? '#ee8262' : '#f2ca72', st === 1 ? '#a4281c' : '#a87d22', 3);
    if (st === 1) s += P('M196 88C214 76 236 86 230 102C222 116 196 112 196 88Z', '#4a2b35') + P('M270 62C284 54 298 64 290 76C280 84 264 76 270 62Z', '#4a2b35') + [[150, 104], [156, 114], [166, 96]].map(function (q) { return C(q[0], q[1], 5, '#b3121e'); }).join('');
    s += P('M80 126C104 120 132 112 170 102S262 82 294 66', null, '#fff6da', 4) + '</g>';
    s += P('M164 24C162 62 134 104 80 126M140 32Q152 36 163 44', null, '#5f8a2f', 6) + P('M144 28c-14-6-26 4-24 18s20 14 26 2 6-16-2-20z', '#7aa83c', '#4d6f22', 2);
    if (st === 0) s += '<g class="pc-wake">' + DOTS.map(function (q) { return P('M' + (q[0] - 5) + ' ' + q[1] + 'h10M' + q[0] + ' ' + (q[1] - 5) + 'v10M' + (q[0] - 3) + ' ' + (q[1] - 3) + 'l6 6M' + (q[0] + 3) + ' ' + (q[1] - 3) + 'l-6 6', null, '#d9480f', 2); }).join('') + '</g>';
    if (stone) s += C(83, 125, 9, '#3f5a1c', 'stroke="#fff" stroke-width="2.5"') + T(34, 152, 'stone', 'ha r') + P('M46 142l26-11', null, '#c92a2a', 2);
    if (tr === 'ercp') s += P('M122 38C76 34 50 70 56 110C58 122 66 126 78 126', null, '#22384f', 6) + T(40, 34, 'scope', 'ha');
    if (tr === 'alcohol' || tr === 'drug') s += C(200, 58, 17, '#fff', 'stroke="#c92a2a" stroke-width="2.5"') + ico(tr === 'drug' ? 'pill' : 'glass', 189, 47, 22, '#c92a2a') + P('M200 76v10', null, '#c92a2a', 3);
    if (tr === 'fat' || tr === 'calcium') s += P('M120 188C180 178 250 160 330 120', null, '#b3121e', 15) + P('M120 188C180 178 250 160 330 120', null, tr === 'fat' ? '#fbeee0' : '#e8a0a4', 11) + [[150, 183], [190, 175], [230, 165], [268, 151], [304, 134]].map(function (q) { return tr === 'fat' ? C(q[0], q[1], 4, '#fff', 'stroke="#d3a94e" stroke-width="1.6"') : T(q[0], q[1] + 4, 'Ca', 'sm'); }).join('') + T(286, 182, tr === 'fat' ? 'milky blood' : 'too much Ca', 'ha');
    if (st === 0) s += T(286, 42, 'enzymes awake', 'ha r');
    if (st === 1) s += T(250, 132, 'dead tissue', 'ha') + T(180, 152, 'swelling, blood', 'ha r');
    return svg(350, 194, 'Pancreas behind the stomach, next to the duodenum. Trigger: ' + tr + (st === 0 ? '. Enzymes wake up inside the pancreas.' : '. Swollen pancreas with dead tissue and bleeding.'), s);
  }
  function wholeBody() {
    var q = [[52, 42, 'lungs', 'wet lungs'], [52, 138, 'kidney', 'less urine'], [175, 26, 'pipes', 'vessels leak: BP falls'], [298, 42, 'pcca', 'Ca²⁺ falls'], [298, 138, 'drop', 'sugar rises']], s = '';
    q.forEach(function (o) { s += P('M175 104L' + (o[0] + (175 - o[0]) * 0.28) + ' ' + (o[1] + (104 - o[1]) * 0.28), null, '#e8590c', 4, 'class="pc-flow"'); });
    s += '<g transform="translate(92 58) scale(.42)">' + P(PAN, '#ee8262', '#a4281c', 6) + '</g>';
    q.forEach(function (o) { s += C(o[0], o[1], 24, '#fff', 'stroke="#c92a2a" stroke-width="3"') + ico(o[2], o[0] - 15, o[1] - 15, 30, '#c92a2a') + T(o[0], o[1] + 41, o[3], 'ha'); });
    return svg(350, 194, 'Enzymes and alarm signals reach the lungs, kidneys, vessels, calcium and blood sugar', s);
  }
  function Trig(host, data) {
    var D = data.pctrig, cur = D.start, st = 0;
    host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card bw-two"><div><div class="pc-b6" role="group" aria-label="Trigger">' + D.items.map(function (o) { return '<button type="button" data-id="' + o.id + '">' + icon(o.icon) + '<span>' + esc(o.label) + '</span></button>'; }).join('') + '</div><div class="bw-fig"></div></div><div><div class="pc-go">' + tabs(D.stages.map(function (q, i) { return (i + 1) + ' ' + q.label; }), 'Follow the enzymes') + '</div><div class="bw-rows" aria-live="polite"></div></div></div>';
    function paint() {
      var o = D.items.filter(function (q) { return q.id === cur; })[0];
      pressed($$('.pc-b6 button', host), function (b) { return b.dataset.id === cur; }); pressed($$('.bw-tabs button', host), function (b) { return +b.dataset.i === st; });
      $('.bw-fig', host).innerHTML = st === 2 ? wholeBody() : pancreas(cur, st);
      $('.bw-rows', host).innerHTML = row('pcpanc', D.stages[st].label + ':', D.stages[st].text) + row(o.icon, o.label + ':', o.how) + row('bolt', 'You do:', o.do, 'do');
    }
    $$('.pc-b6 button', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; if (st === 2) st = 0; paint(); }); });
    onTabs(host, function (i) { st = i; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 2) pcdx: two of three */
  function painMan(on) {
    var SK = '#f0cd86', ED = '#b98a4a', s = '<rect width="350" height="150" rx="12" fill="#eaf1f8"/>' + P('M60 128H300', null, '#9fb0c2', 6);
    s += P('M136 122C128 96 140 70 176 58L204 66C206 86 196 104 190 124Z', '#cfe2f1', '#8fb0c9', 2.5);
    s += P('M176 122C200 124 222 112 230 84L262 120', null, ED, 21) + P('M176 122C200 124 222 112 230 84L262 120', null, '#8fb0c9', 17) + E(272, 122, 14, 7, SK, 'stroke="' + ED + '" stroke-width="2"');
    s += P('M168 74C182 98 200 104 222 98', null, ED, 14) + P('M168 74C182 98 200 104 222 98', null, SK, 10);
    s += C(206, 44, 20, SK, 'stroke="' + ED + '" stroke-width="2.5"') + P('M187 44C184 24 202 18 216 26C224 30 226 34 224 38C212 32 198 34 192 50Z', '#59616b') + C(216, 46, 2.2, '#3b2a20') + P(on ? 'M210 56q6-5 11 0' : 'M210 55h9', null, '#8a3b32', 2.5);
    if (on) s += '<g class="bw-bub">' + C(190, 88, 13, '#c92a2a', 'opacity=".85"') + C(146, 90, 10, '#e8590c', 'opacity=".85"') + '</g>' + P('M178 88H160M166 82l-7 6 7 6', null, '#fff', 3) + T(76, 84, 'through to', 'r') + T(76, 101, 'the back', 'r') + T(284, 40, 'better when', '') + T(284, 57, 'leaning forward', '');
    else s += T(282, 48, 'no typical pain', 'sm');
    return svg(350, 150, on ? 'Person sits bent forward. Pain in the upper middle belly goes straight through to the back.' : 'Person sits without typical pain', s);
  }
  function Dx(host, data) {
    var D = data.pcdx, v = [D.start.pain, D.start.scan], x = D.start.x, id = uid('dx');
    host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card bw-two bw-sv pc-dx"><div class="bw-fig"></div><div><div class="pc-2">' + tog(0, 'Typical pain') + tog(1, 'Scan fits') + '</div>' + slider(id, 'Lipase, × upper limit', 0, 20, 0.5, x) + '<div class="pc-ck" aria-hidden="true"></div><div aria-live="polite" class="pc-o"></div></div></div>' + fine(D.note);
    function paint() {
      var L = x >= 3, n = (v[0] ? 1 : 0) + (v[1] ? 1 : 0) + (L ? 1 : 0), ok = n >= 2;
      pressed($$('.pc-tg', host), function (b) { return v[+b.dataset.t]; });
      $('.pc-dx', host).setAttribute('style', sevVars(ok ? 'severe' : 'moderate')); $('.bw-fig', host).innerHTML = painMan(v[0]);
      out(host, id, x + ' <small>×</small>', x + ' times the upper limit');
      $('.pc-ck', host).innerHTML = [['Pain', v[0]], ['Lipase 3 × or more', L], ['CT, MRI, ultrasound', v[1]]].map(function (q) { return '<i class="' + (q[1] ? 'on' : '') + '">' + icon(q[1] ? 'check' : 'x') + esc(q[0]) + '</i>'; }).join('');
      $('.pc-o', host).innerHTML = say(ok ? 'severe' : 'moderate', '<b class="bw-sevt">' + n + ' of 3. ' + (ok ? D.yes : D.no) + '</b> ' + D.level);
    }
    $$('.pc-tg', host).forEach(function (b) { b.addEventListener('click', function () { v[+b.dataset.t] = !v[+b.dataset.t]; paint(); }); });
    $('#' + id, host).addEventListener('input', function () { x = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 3) pcbad: grade, BISAP, Hct + BUN */
  function grade(h, local) { return h > 48 ? 2 : h > 0 || local ? 1 : 0; }
  function bisap(on) { return on.filter(Boolean).length; }
  function trend(hct, b0, b24, cut) { return (hct >= cut ? 1 : 0) + (b24 > b0 ? 1 : 0); }
  function Bad(host, data) {
    var D = data.pcbad, t = 0, h = D.grade.h, loc = D.grade.local, on = D.bisap.on.slice(), hct = D.trend.hct, b0 = D.trend.b0, b24 = D.trend.b24, a = uid('bd'), b = uid('bd'), c = uid('bd'), d = uid('bd');
    host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card bw-sv pc-bd">' + tabs(D.tabs, 'How bad?') +
      '<div class="pc-p">' + slider(a, 'An organ has failed for', 0, 96, 6, h) + tog(0, 'Damage near the pancreas on CT', 'fluid, dead tissue') + '<div class="pc-st" aria-hidden="true"></div></div>' +
      '<div class="pc-p"><div class="pc-bi">' + D.bisap.items.map(function (q, i) { return tog(i + 1, q.label, q.sub); }).join('') + '</div><div class="pc-sc" aria-hidden="true"></div></div>' +
      '<div class="pc-p">' + slider(b, 'Hematocrit on arrival', 30, 56, 1, hct) + slider(c, 'BUN on arrival', 5, 60, 1, b0) + slider(d, 'BUN 24 hours later', 5, 60, 1, b24) + '<div class="bw-fig"></div></div><div class="pc-o" aria-live="polite"></div></div><div class="pc-n"></div>';
    var pan = $$('.pc-p', host);
    function paint() {
      pressed($$('.bw-tabs button', host), function (x) { return +x.dataset.i === t; }); pan.forEach(function (p, i) { p.hidden = i !== t; });
      pressed($$('.pc-tg', host), function (x) { var i = +x.dataset.t; return i ? on[i - 1] : loc; });
      var sev, o;
      if (t === 0) {
        var g = grade(h, loc), q = D.grade.tiers[g]; sev = q.sev; out(host, a, h + ' <small>h</small>', h + ' hours');
        $('.pc-st', host).innerHTML = D.grade.tiers.map(function (z, i) { return '<i class="' + (i === g ? 'on' : '') + '" style="' + sevVars(z.sev) + ';height:' + (34 + i * 14) + 'px">' + esc(z.tag) + '</i>'; }).join('');
        o = '<b class="bw-sevt">' + esc(q.tag) + '.</b> ' + q.text;
      } else if (t === 1) {
        var n = bisap(on); sev = n >= 3 ? 'critical' : n === 2 ? 'moderate' : 'normal';
        $('.pc-sc', host).innerHTML = [0, 1, 2, 3, 4, 5].map(function (z) { return '<i class="' + (z === n ? 'on' : '') + '" style="' + sevVars(z >= 3 ? 'critical' : z === 2 ? 'moderate' : 'normal') + '">' + z + '</i>'; }).join('');
        o = '<b class="bw-sevt">BISAP ' + n + ': about ' + D.bisap.risk[n] + ' died in the hospital.</b> ' + (n >= 3 ? D.bisap.high : D.bisap.low);
      } else {
        var k = trend(hct, b0, b24, D.trend.cut), high = k === 0 && b24 >= D.trend.high, up = b24 > b0, y0 = 88 - b0 * 1.25, y1 = 88 - b24 * 1.25; sev = high ? 'moderate' : ['normal', 'moderate', 'critical'][k];
        out(host, b, hct + ' <small>%</small>', hct + ' percent'); out(host, c, b0 + ' <small>mg/dL</small>', b0); out(host, d, b24 + ' <small>mg/dL</small>', b24);
        var col = up ? '#c92a2a' : b24 >= D.trend.high ? '#b35c00' : '#2f9e44', hh = (hct - 20) * 2.2;
        $('.bw-fig', host).innerHTML = svg(350, 112, 'Hematocrit ' + hct + ' percent, BUN from ' + b0 + ' to ' + b24, '<rect x="24" y="6" width="26" height="86" rx="12" fill="#fff3c4" stroke="#8d9aa9" stroke-width="2"/><rect x="26" y="' + (90 - hh) + '" width="22" height="' + hh + '" rx="9" fill="#b3121e"/>' + P('M18 ' + (90 - (D.trend.cut - 20) * 2.2) + 'h38', null, '#0b2545', 2.5) + T(62, 90 - (D.trend.cut - 20) * 2.2 + 5, String(D.trend.cut), '', 'start') + T(40, 108, 'Hct', 'sm') + P('M130 92H330', null, '#aab6c3', 2) + P('M160 ' + y0 + 'L298 ' + y1, null, col, 5) + C(160, y0, 7, col) + C(298, y1, 7, col) + T(160, 108, 'arrival', 'sm') + T(298, 108, '24 h', 'sm') + T(229, (y0 + y1) / 2 - ((y0 + y1) / 2 < 28 ? -24 : 12), up ? 'BUN rises' : b24 === b0 ? 'BUN flat' : 'BUN falls', up ? 'ha r' : 'ha'));
        o = D.trend.texts[high ? 'high' : ['none', 'one', 'both'][k]];
      }
      $('.pc-bd', host).setAttribute('style', sevVars(sev)); $('.pc-o', host).innerHTML = say(sev, o); $('.pc-n', host).innerHTML = fine(D.notes[t]);
    }
    onTabs(host, function (i) { t = i; paint(); });
    $$('.pc-tg', host).forEach(function (x) { x.addEventListener('click', function () { var i = +x.dataset.t; if (i) on[i - 1] = !on[i - 1]; else loc = !loc; paint(); }); });
    $('#' + a, host).addEventListener('input', function () { h = +this.value; paint(); }); $('#' + b, host).addEventListener('input', function () { hct = +this.value; paint(); });
    $('#' + c, host).addEventListener('input', function () { b0 = +this.value; paint(); }); $('#' + d, host).addEventListener('input', function () { b24 = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) pcfluid: how much, and how to read the patient */
  function fluids(kg, dry) { var m = { bolus: dry ? 10 * kg : 0, rate: 1.5 * kg }, g = { bolus: 20 * kg, rate: 3 * kg }; m.day = m.bolus + 24 * m.rate; g.day = g.bolus + 24 * g.rate; return { mod: m, agg: g }; }
  function num(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fillBody(v) {
    var wet = [0, 0, 0, 26, 46][v], big = [-4, 0, 2, 14, 26][v], ur = [5, 16, 34, 30, 9][v], s = '<rect width="350" height="190" rx="12" fill="#eaf1f8"/>', bl = [22, 34, 46, 50, 52][v];
    s += '<g transform="translate(-34 0)">' + P('M92 0C80 20 74 60 78 92C' + (72 - big) + ' 120 ' + (70 - big) + ' 160 90 190H200C' + (220 + big) + ' 160 ' + (218 + big) + ' 120 212 92C216 60 210 20 198 0', '#fbe6d8', '#d3a58a', 2.5);
    [['a', 'M138 12C112 10 92 40 92 84Q116 72 138 80Z'], ['b', 'M152 12C178 10 198 40 198 84Q174 72 152 80Z']].forEach(function (q) { var i = uid('lf'); s += '<clipPath id="' + i + '"><path d="' + q[1] + '"/></clipPath>' + P(q[1], '#f6c8c8', '#c98b8b', 2) + (wet ? '<rect clip-path="url(#' + i + ')" x="88" y="' + (84 - wet) + '" width="114" height="60" fill="#4dabf7" opacity=".85"/>' : ''); });
    s += P('M90 98Q145 72 200 98', null, '#9c4a2f', 5) + E(145, 138, 46 + big, 30 + big * 0.35, v > 2 ? '#a9d6f5' : '#f3b3a2', 'stroke="#8a5648" stroke-width="2"') + '<g transform="translate(74 98) scale(.36)">' + P(PAN, '#ee8262', '#a4281c', 6) + '</g>';
    if (v === 4) s += P('M' + (84 - big) + ' 138h-16M' + (78 - big) + ' 132l-8 6 8 6M' + (206 + big) + ' 138h16M' + (212 + big) + ' 132l8 6-8 6', null, '#c92a2a', 3.5);
    s += '</g>' + P('M250 24V110', null, '#b3121e', 28) + P('M250 24V110', null, '#fff', 22) + '<rect x="239" y="' + (116 - bl * 1.7) + '" width="22" height="' + bl * 1.7 + '" rx="9" fill="#d6303b"/>' + T(250, 144, 'vessels', 'sm');
    s += '<rect x="290" y="40" width="42" height="70" rx="9" fill="#fff" stroke="#8d9aa9" stroke-width="2.5"/><rect x="293" y="' + (107 - ur * 1.6) + '" width="36" height="' + ur * 1.6 + '" rx="6" fill="' + (v < 2 ? '#c27c0e' : '#f2cf4a') + '"/>' + T(311, 144, 'urine', 'sm');
    return svg(350, 190, 'Body drawing: ' + ['empty vessels, almost no urine', 'low vessels, little dark urine', 'well filled vessels, clear lungs, good urine', 'water in the lung bases, swollen belly', 'lungs flooded, tight belly, urine falls again'][v], s);
  }
  function Fluid(host, data) {
    var D = data.pcfluid, t = 0, kg = D.kg, dry = D.dry, v = 2, a = uid('fl'), b = uid('fl');
    host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card bw-sv pc-fl">' + tabs(['How much?', 'Is it enough?'], 'Fluid lab') + '<div class="pc-p">' + slider(a, 'Weight', 40, 150, 1, kg) + tog(0, 'The patient is dry', 'low BP, fast heart, little urine') + '<div class="pc-vs"></div></div><div class="pc-p"><div class="bw-two"><div>' + slider(b, 'Fluid given', 0, 4, 1, v) + '<div class="bw-fig"></div></div><div><div class="pc-m4"></div><div class="bw-rows" aria-live="polite"></div></div></div></div></div><div class="pc-n"></div>';
    var pan = $$('.pc-p', host);
    function col(n, sub, q, risk, c, mx) { return '<div class="' + c + '"><b class="pc-h">' + n + '</b><small>' + sub + '</small><p><small>First</small><b class="pc-big">' + (q.bolus ? num(q.bolus) + ' mL' : 'no bolus') + '</b></p><p><small>Then</small><b class="pc-big">' + num(q.rate) + ' mL/h</b></p><p><small>24 h, if never changed</small><b>' + (q.day / 1000).toFixed(1) + ' L</b><span class="pc-br"><i style="width:' + q.day / mx * 100 + '%"></i></span></p><p><small>Fluid overload</small><b>' + risk + '</b></p></div>'; }
    function paint() {
      pressed($$('.bw-tabs button', host), function (x) { return +x.dataset.i === t; }); pan.forEach(function (p, i) { p.hidden = i !== t; }); pressed($$('.pc-tg', host), function () { return dry; });
      var f = fluids(kg, dry), q = D.levels[v];
      out(host, a, kg + ' <small>kg</small>', kg + ' kilograms'); out(host, b, esc(q.tag), q.tag);
      $('.pc-fl', host).setAttribute('style', sevVars(t ? q.sev : 'normal'));
      $('.pc-vs', host).innerHTML = col('Moderate', dry ? '10 mL/kg, then 1.5 mL/kg/h' : '1.5 mL/kg/h', f.mod, 'about 6 in 100', 'ok', f.agg.day) + col('Aggressive', '20 mL/kg, then 3 mL/kg/h', f.agg, 'about 21 in 100', 'no', f.agg.day);
      $('.bw-fig', host).innerHTML = fillBody(v);
      $('.pc-m4', host).innerHTML = [['HR', q.hr], ['Urine', q.uo], ['BUN', q.bun], ['Hct', q.hct]].map(function (z) { return '<span><small>' + z[0] + '</small><b>' + esc(z[1]) + '</b></span>'; }).join('');
      $('.bw-rows', host).innerHTML = row('eye', 'You see:', q.see) + row('bolt', 'You do:', q.do, 'do'); $('.pc-n', host).innerHTML = fine(t ? '' : D.note);
    }
    onTabs(host, function (i) { t = i; paint(); }); $('.pc-tg', host).addEventListener('click', function () { dry = !dry; paint(); });
    $('#' + a, host).addEventListener('input', function () { kg = +this.value; paint(); }); $('#' + b, host).addEventListener('input', function () { v = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 5) pcclock: what goes wrong, and when */
  function bodyMap(o, n) {
    var s = P('M78 4C62 34 56 76 60 118C62 154 66 176 80 196H270C284 176 288 154 290 118C294 76 288 34 272 4', '#fbe6d8', '#d3a58a', 2.5);
    s += P('M164 14C134 8 104 36 100 88Q132 72 164 80Z', '#f6c8c8', '#c98b8b', 2) + P('M186 14C216 8 246 36 250 88Q218 72 186 80Z', '#f6c8c8', '#c98b8b', 2);
    if (n < 2) s += P('M249 72Q222 64 187 72V80Q218 72 250 88Z', '#4dabf7', '#1864ab', 2);
    s += P('M94 96Q124 74 175 88Q226 74 256 96', null, '#9c4a2f', 5) + P('M98 100C110 90 152 90 168 98C164 114 134 116 116 122C102 124 96 112 98 100Z', '#a5513f', '#6d3226', 2) + P('M240 104C254 98 266 112 260 128C252 140 238 134 238 124Z', '#7d2f56', '#4b1a33', 2);
    s += '<g transform="translate(88 86) scale(.5)">' + P(PAN, n > 1 ? '#c98a5a' : '#ee8262', '#a4281c', 5) + (n === 2 ? P('M190 86C214 72 250 84 236 104C222 120 190 112 190 86Z', '#4a2b35') + [[204, 94], [216, 90], [226, 98]].map(function (q) { return C(q[0], q[1], 4.5, '#fff'); }).join('') : '') + '</g>';
    if (n === 3) s += C(214, 142, 21, '#cfe6b8', 'stroke="#7a5a2a" stroke-width="3.5"') + P('M176 118C196 112 220 112 240 118', null, '#d6303b', 4) + C(186, 114, 6.5, '#d6303b', 'stroke="#7a0d16" stroke-width="2"');
    if (n === 2) s += P('M160 124C190 120 216 122 240 122', null, '#6b2fa0', 5) + C(208, 121, 6, '#2b0d3a');
    s += P('M112 142c-12-2-16 14-11 24s16 8 14-1c-2-8 6-8 6-13s-3-9-9-10z', '#b5574a', '#5a2a24', 2) + (n === 3 ? '' : P('M238 142c12-2 16 14 11 24s-16 8-14-1c2-8-6-8-6-13s3-9 9-10z', '#b5574a', '#5a2a24', 2));
    o.items.forEach(function (q, i) { s += C(q.pin[0], q.pin[1], 13, '#0b2545', 'stroke="#fff" stroke-width="2.5"') + T(q.pin[0], q.pin[1] + 5, String(i + 1), 'w'); });
    return svg(350, 200, 'Body map with ' + o.items.length + ' numbered problems: ' + o.items.map(function (q) { return q.label; }).join(', '), s);
  }
  function Clock(host, data) {
    var D = data.pcclock, t = D.start;
    host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card bw-two bw-sv pc-ck2"><div><div class="bw-tabs pc-ph" style="--n:4" role="group" aria-label="When?">' + D.phases.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + esc(p.label) + '<small>' + esc(p.sub) + '</small></button>'; }).join('') + '</div><div class="bw-fig"></div></div><div class="pc-li" aria-live="polite"></div></div>';
    function paint() {
      var p = D.phases[t]; pressed($$('.bw-tabs button', host), function (b) { return +b.dataset.i === t; });
      $('.pc-ck2', host).setAttribute('style', sevVars(p.sev)); $('.bw-fig', host).innerHTML = bodyMap(p, t);
      $('.pc-li', host).innerHTML = '<p>' + p.lead + '</p><ol>' + p.items.map(function (q, i) { return '<li><i aria-hidden="true">' + (i + 1) + '</i><span><b>' + esc(q.label) + ':</b> ' + q.text + '</span></li>'; }).join('') + '</ol>';
    }
    onTabs(host, function (i) { t = i; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 6) pcca: low calcium, two tests */
  function cheek(on) {
    var SK = '#f0cd86', ED = '#b98a4a', s = E(80, 66, 42, 50, SK, 'stroke="' + ED + '" stroke-width="2.5"') + P('M38 58C36 20 62 10 82 10C106 10 126 26 122 58C114 40 100 34 80 34S46 42 38 58Z', '#59616b');
    s += E(64, 60, 5, 4, '#3b2a20') + (on ? P('M91 60q7-5 13 0', null, '#3b2a20', 3) : E(97, 60, 5, 4, '#3b2a20')) + P('M80 64q-4 10 1 13', null, ED, 2) + P(on ? 'M64 92Q84 92 104 78' : 'M66 91q14 5 28 0', null, '#8a3b32', 3.5);
    s += '<g class="' + (on ? 'pc-tap' : '') + '">' + P('M156 88L128 78', null, ED, 13) + P('M156 88L128 78', null, SK, 9) + '</g>' + (on ? P('M112 70l5-7M118 82l8 0M112 90l5 6', null, '#c92a2a', 3) : '');
    return svg(160, 126, on ? 'Tap in front of the ear: the mouth and eye on that side twitch' : 'Face before the tap: relaxed', s);
  }
  function cuff(on) {
    var SK = '#f0cd86', ED = '#b98a4a', arm = 'M14 46C50 40 80 46 104 60', s = P(arm, null, ED, 27) + P(arm, null, SK, 23);
    s += P('M22 26L58 24L62 66L24 66Z', on ? '#c92a2a' : '#1971c2', '#0b2545', 2.5) + T(41, 51, on ? 'tight' : 'cuff', 'w sm2');
    s += on ? P('M100 48C116 50 124 62 122 76L128 100M112 56C126 62 134 74 134 88L132 104M118 60C136 64 144 78 142 94L137 106M104 70C108 84 114 94 126 98', null, ED, 11) + P('M100 48C116 50 124 62 122 76L128 100M112 56C126 62 134 74 134 88L132 104M118 60C136 64 144 78 142 94L137 106M104 70C108 84 114 94 126 98', null, SK, 7.5)
      : P('M104 56L148 46M106 62L154 60M106 68L152 74M102 72L140 88M100 50L118 28', null, ED, 11) + P('M104 56L148 46M106 62L154 60M106 68L152 74M102 72L140 88M100 50L118 28', null, SK, 7.5) + C(104, 61, 13, SK);
    return svg(160, 126, on ? 'Cuff inflated: wrist bends, fingers squeeze together' : 'Relaxed open hand, cuff not inflated', s);
  }
  function Ca(host, data) {
    var D = data.pcca, on = [false, false];
    host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="bw-2 pc-cc">' + [D.a, D.b].map(function (q, i) { return '<button type="button" data-i="' + i + '"><span class="pc-f"></span><b>' + esc(q.name) + '</b><small></small></button>'; }).join('') + '</div><div class="bw-rows">' + row('bolt', '', D.text, 'do') + '</div></div>';
    function paint() { $$('.pc-cc button', host).forEach(function (b, i) { b.setAttribute('aria-pressed', on[i] ? 'true' : 'false'); $('.pc-f', b).innerHTML = (i ? cuff : cheek)(on[i]); $('small', b).textContent = on[i] ? (i ? D.b : D.a).yes : (i ? D.b : D.a).how; }); }
    $$('.pc-cc button', host).forEach(function (b, i) { b.addEventListener('click', function () { on[i] = !on[i]; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 7) pcstep: step up, don't rush */
  function Step(host, data) {
    var D = data.pcstep; host.classList.add('bw', 'pc');
    function neck(k) {
      var s = P('M8 50C8 22 34 10 58 12C86 14 104 30 102 54C100 80 76 92 50 90C26 88 8 76 8 50Z', '#cfe6b8', '#7a5a2a', k ? 5 : 2.5) + P('M34 44C46 30 72 34 74 50C74 66 40 70 34 44Z', k > 1 ? '#fff' : '#4a2b35', k > 1 ? '#4a2b35' : null, 2) + (k > 1 ? '' : [[30, 68], [46, 74], [80, 40]].map(function (q) { return C(q[0], q[1], 4, '#fff'); }).join(''));
      if (k === 0) s += C(86, 24, 17, '#fff', 'stroke="#1971c2" stroke-width="2.5"') + ico('syringe', 76, 14, 20, '#1971c2');
      if (k === 1) s += P('M112 104C96 92 84 76 70 74', null, '#1971c2', 6) + [[104, 98], [94, 88]].map(function (q) { return C(q[0], q[1], 2.5, '#fff'); }).join('');
      if (k === 2) s += P('M112 104C98 92 86 80 72 66M72 66l-14-3M72 66l-3-14', null, '#22384f', 5);
      return svg(116, 108, D.steps[k].label, s);
    }
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="pc-3">' + D.steps.map(function (q, i) { return '<figure>' + neck(i) + '<figcaption><b>' + (i + 1) + '. ' + esc(q.label) + '</b><small>' + esc(q.text) + '</small></figcaption></figure>'; }).join('') + '</div><p class="pc-nt">' + D.note + '</p></div>';
  }

  /* ------------------------------------------------------------ 8) ptdoor: the lining and its doors */
  function germs(a) { return '<g class="bw-bub">' + a.map(function (q) { return P('M' + q[0] + ' ' + q[1] + 'l' + (q[2] || 8) + ' ' + (q[3] || 3), null, q[4] || '#2b8a3e', 5); }).join('') + '</g>'; }
  function door(k) {
    var s = '', pd = k === 'pd', LIN = { primary: '#e8590c', secondary: '#c92a2a', tertiary: '#862e9c', pd: '#e8590c' }[k];
    s += P('M62 4C36 40 30 90 38 136C44 172 64 192 92 200H258C286 192 306 172 312 136C320 90 314 40 288 4', '#fbe6d8', '#d3a58a', 2.5);
    s += P('M80 22C58 56 52 98 60 134C66 164 84 182 104 186H246C266 182 284 164 290 134C298 98 292 56 270 22Q175 -4 80 22Z', '#fff7f2', LIN, 6);
    if (k !== 'secondary') s += P('M58 ' + (pd ? 112 : 96) + 'Q90 88 120 98T182 98 242 98 293 98C294 136 284 178 246 186H104C70 180 52 136 58 ' + (pd ? 112 : 96) + 'Z', pd ? '#e7e2c4' : k === 'tertiary' ? '#e4d2b8' : '#bfe0f7', null);
    if (k === 'primary') s += P('M84 34C100 22 122 26 128 34C146 28 164 36 162 46C166 58 142 62 134 60C120 70 104 66 98 62C84 62 76 46 84 34Z', '#b98a58', '#6b4a2a', 2.5) + T(204, 52, 'scarred liver', 'ha');
    s += tube('M112 118H216Q236 118 236 132T216 146H134Q116 146 116 158T134 170H232', 13, PINK);
    if (k === 'primary') s += germs([[140, 112, 7, -9], [178, 110, 6, -10], [150, 92], [186, 86], [214, 92], [126, 90]]) + T(246, 82, 'germs slip out', 'ha') + T(262, 164, 'no hole', 'ha b');
    if (k === 'secondary') s += C(192, 118, 8, '#3c1d12') + '<g class="bw-leak">' + [[198, 104, 6], [212, 96, 7], [226, 104, 6], [240, 112, 5], [206, 84, 5], [246, 98, 4]].map(function (q) { return C(q[0], q[1], q[2], '#8a7a1e'); }).join('') + '</g>' + germs([[222, 82], [250, 122, 6, 8, '#6b2fa0'], [190, 88, 9, -3, '#c2255c'], [256, 86, 5, 7]]) + T(196, 60, 'hole: stool leaks', 'ha r') + P('M194 66L192 108', null, '#c92a2a', 2);
    if (k === 'tertiary') s += P('M184 111l16 14M200 111l-16 14M192 108v20', null, '#1864ab', 3) + T(150, 84, 'hole is closed', 'ha b') + germs([[232, 104, 9, 2, '#6b2fa0'], [252, 118, 6, 7, '#c2255c'], [110, 104, 8, 2, '#c2255c'], [256, 150, 7, -5, '#6b2fa0'], [90, 140, 7, 5]]) + T(178, 44, 'still infected after 48 h', 'ha r');
    if (pd) s += P('M31 104V74Q31 60 45 60H70C98 60 102 80 110 98C116 112 94 114 95 100', null, '#fff', 8) + P('M31 104V74Q31 60 45 60H70C98 60 102 80 110 98C116 112 94 114 95 100', null, '#7b8794', 5) + germs([[31, 84, 0, 8], [78, 60, 8, 0], [130, 92], [170, 104], [206, 98]]) + T(196, 60, 'germs on the tube', 'ha r') + '<rect x="6" y="104" width="50" height="72" rx="9" fill="#e7e2c4" stroke="#8d8456" stroke-width="3"/>' + [[18, 124], [32, 140], [42, 120], [22, 156], [40, 160]].map(function (q) { return C(q[0], q[1], 4, '#fffbe8'); }).join('') + T(34, 194, 'cloudy', 'ha');
    return svg(350, 204, 'Belly lining: ' + { primary: 'germs pass through the bowel wall into the belly fluid, there is no hole', secondary: 'a hole in the bowel leaks stool', tertiary: 'the hole is repaired but infection stays', pd: 'germs enter along the dialysis catheter, the drained bag is cloudy' }[k], s);
  }
  function Door(host, data) {
    var D = data.ptdoor, cur = D.start;
    host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card bw-two"><div><div class="pc-b4" role="group" aria-label="Door">' + D.items.map(function (o) { return '<button type="button" data-id="' + o.id + '"><b>' + esc(o.label) + '</b><small>' + esc(o.sub) + '</small></button>'; }).join('') + '</div><div class="bw-fig"></div></div><div class="bw-rows" aria-live="polite"></div></div>';
    function paint() {
      var o = D.items.filter(function (q) { return q.id === cur; })[0]; pressed($$('.pc-b4 button', host), function (b) { return b.dataset.id === cur; });
      $('.bw-fig', host).innerHTML = door(cur); $('.bw-rows', host).innerHTML = row('user', 'Who:', o.who) + row('virus', 'Germs:', o.germs) + row('flask', 'Fluid:', o.fluid) + row('bolt', 'Fix:', o.fix, 'do');
    }
    $$('.pc-b4 button', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 9) ptlab: read the fluid */
  function LabGame(host, data) {
    var D = data.ptlab, i, ok, first, order;
    host.classList.add('bw', 'pc'); host.innerHTML = '<div class="card pc-lg"></div>'; var box = $('.card', host);
    function start() { i = 0; ok = 0; order = shuffle(D.cases.map(function (c, n) { return n; })); q(); }
    function q() {
      var c = D.cases[order[i]]; first = true;
      box.innerHTML = '<div class="bw-tr" aria-hidden="true">' + D.cases.map(function (x, n) { return '<i class="' + (n < i ? 'dn' : n === i ? 'on' : '') + '"></i>'; }).join('') + '</div><h3 tabindex="-1">' + (i + 1) + '. ' + esc(c.who) + '</h3><p>' + c.clue + '</p><dl class="pc-lab">' + c.rows.map(function (r) { return '<div' + (r[2] ? ' data-f="1"' : '') + '><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl><div class="bw-ks" role="group" aria-label="What is it?">' + D.kinds.map(function (k) { return '<button type="button" data-k="' + k.id + '">' + icon(k.icon) + '<span>' + esc(k.label) + '</span></button>'; }).join('') + '</div><div class="bw-fb" aria-live="polite"></div>';
      $$('.bw-ks button', box).forEach(function (b) { b.addEventListener('click', function () { pick(b, c); }); });
    }
    function pick(b, c) {
      var k = b.dataset.k, fb = $('.bw-fb', box);
      if (k !== c.a) { first = false; b.disabled = true; b.classList.add('no'); fb.innerHTML = '<div class="bw-out no"><p><b>Look again.</b> ' + c.no[k] + '</p></div>'; return; }
      if (first) ok++;
      $$('.bw-ks button', box).forEach(function (x) { x.disabled = true; }); b.classList.add('yes'); $$('[data-f]', box).forEach(function (x) { x.classList.add('hot'); });
      var last = i === D.cases.length - 1;
      fb.innerHTML = '<div class="bw-out ok"><p><b>Yes.</b> ' + c.why + '</p><p>' + icon('bolt') + '<span><b>First:</b> ' + c.act + '</span></p></div><button type="button" class="btn bw-nx">' + (last ? 'See result' : 'Next fluid') + icon('right') + '</button>';
      $('.bw-nx', box).addEventListener('click', function () { i++; if (last) end(); else q(); $('h3', box).focus({ preventScroll: true }); });
    }
    function end() { box.innerHTML = '<h3 tabindex="-1">' + ok + ' of ' + D.cases.length + ' right on the first try</h3><p>' + D.end + '</p><button type="button" class="btn btn-ghost bw-ag">' + icon('refresh') + 'Play again</button>'; $('.bw-ag', box).addEventListener('click', function () { start(); $('h3', box).focus({ preventScroll: true }); }); }
    start();
  }

  /* ------------------------------------------------------------ 10) ptquiet: the quiet belly */
  function Quiet(host, data) {
    var D = data.ptquiet, t = 0; host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card bw-two">' + '<div>' + tabs(D.tabs.map(function (q) { return q.label; }), 'Patient') + '<div class="pc-q"></div></div><div class="bw-rows" aria-live="polite"></div></div>' + fine(D.note);
    function paint() {
      var q = D.tabs[t]; pressed($$('.bw-tabs button', host), function (b) { return +b.dataset.i === t; });
      $('.pc-q', host).innerHTML = q.dots.map(function (o) { var h = ''; for (var i = 0; i < 20; i++) h += '<i class="' + (i < Math.round(o.n / 5) ? 'on' : '') + '">' + icon('user') + '</i>'; return '<div class="pc-dt"><small>' + esc(o.label) + '</small><div aria-hidden="true">' + h + '</div></div>'; }).join('');
      $('.bw-rows', host).innerHTML = row('hand', 'Belly:', q.belly) + row('eye', 'Look for:', q.see) + row('bolt', 'You do:', q.do, 'do');
    }
    onTabs(host, function (i) { t = i; paint(); }); paint();
  }

  /* ------------------------------------------------------------ 11) pthour, 12) ptspace */
  function Hour(host, data) {
    var D = data.pthour; host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card"><ol class="pc-hr">' + D.steps.map(function (q) { return '<li style="' + sevVars(q.sev) + '"><b class="pc-at">' + esc(q.at) + '</b><span><b>' + esc(q.label) + '.</b> ' + q.text + '</span></li>'; }).join('') + '</ol></div>' + fine(D.note);
  }
  function Space(host, data) {
    var D = data.ptspace, v = D.start, id = uid('sp'); host.classList.add('bw', 'pc');
    host.innerHTML = '<div class="card bw-two bw-sv pc-sp"><div>' + slider(id, 'Fluid lost into the belly', 0, 3, 1, v) + '<div class="bw-fig"></div></div><div aria-live="polite" class="pc-o"></div></div>';
    function pic() {
      var a = [84, 66, 46, 26][v], b = [10, 32, 58, 84][v], s = '<rect x="36" y="16" width="70" height="92" rx="16" fill="#fff" stroke="#b3121e" stroke-width="4"/><rect x="41" y="' + (103 - a) + '" width="60" height="' + a + '" rx="11" fill="#d6303b"/>' + T(71, 126, 'in the vessels', 'sm');
      s += '<path d="M214 14C196 44 190 80 214 106H312C336 80 330 44 312 14" fill="#fff7f2" stroke="#e8590c" stroke-width="4"/><clipPath id="' + id + 'c"><path d="M214 14C196 44 190 80 214 106H312C336 80 330 44 312 14Z"/></clipPath><rect clip-path="url(#' + id + 'c)" x="190" y="' + (104 - b) + '" width="150" height="' + b + '" fill="#8ecbf3"/>' + T(263, 126, 'in the belly', 'sm');
      if (v) s += P('M118 60h64M166 48l18 12-18 12', null, '#1971c2', 3 + v * 2, 'class="pc-flow"') + T(150, 38, 'leaks', 'b');
      return svg(350, 132, 'Fluid moves out of the vessels into the belly: ' + D.levels[v].tag, s);
    }
    function paint() { var q = D.levels[v]; $('.pc-sp', host).setAttribute('style', sevVars(q.sev)); out(host, id, esc(q.tag), q.tag); $('.bw-fig', host).innerHTML = pic(); $('.pc-o', host).innerHTML = say(q.sev, q.text); }
    $('#' + id, host).addEventListener('input', function () { v = +this.value; paint(); }); paint();
  }

  S.register('pctrig', Trig, 'pctrig'); S.register('pcdx', Dx, 'pcdx'); S.register('pcbad', Bad, 'pcbad'); S.register('pcfluid', Fluid, 'pcfluid'); S.register('pcclock', Clock, 'pcclock'); S.register('pcca', Ca, 'pcca'); S.register('pcstep', Step, 'pcstep');
  S.register('ptdoor', Door, 'ptdoor'); S.register('ptlab', LabGame, 'ptlab'); S.register('ptquiet', Quiet, 'ptquiet'); S.register('pthour', Hour, 'pthour'); S.register('ptspace', Space, 'ptspace');
  window.PancUI = { fluids: fluids, grade: grade, bisap: bisap, trend: trend };
})();
