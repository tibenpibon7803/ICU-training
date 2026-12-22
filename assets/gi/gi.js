/*!
 * GiUI — add-on components for ShockUI (assets/shock/shock.js) used by the gastrointestinal lessons.
 * First used by modules/gastrointestinal/abdominal-compartment-syndrome.html. Pure vanilla JS, no dependencies, offline.
 * Load after shock.js (cardio.js, lesson.js), before the page data file; css: gi.css. A component whose data key is missing is skipped.
 * Fields marked (html) may use <b>, &lt; ... Everything else is escaped. All drawings are original.
 *
 * DATA FORMAT  (? = optional)
 *   belly     { start (mmHg), levels:[{min, tag, sev, text (html)}] (5: under 12, grade I, II, III, IV; ascending), organs:[{id:'lungs'|'heart'|'vein'|'kidney'|'gut'|'brain', label, icon,
 *               say:[5 short texts, one per level], why (html)}] (6), note? }
 *               Slider 5-35 mmHg on a drawn torso. The drawing is a sketch; the words come from the data.
 *   iapcheck  { presets:[{label, v:{map, iap, stay, organ}}], text:{ok, once, iah, high, acs} (html), app:{lo (mmHg), low (html), fine (html)}, note? }
 *               APP = MAP − IAP. ACS = IAP above 20 that stays up + NEW organ trouble.
 *   bladlab   { steps:[{id:'flat'|'zero'|'clamp'|'fill'|'wait'|'read'|'open', label, icon, do (html), early (html: why not yet)}] (7, in order), show:[ids as displayed], done (html),
 *               base (true mmHg), errs (insp must add 5, the drawn swing):[{id:'hob'|'zero'|'full'|'cough'|'insp', label, add (mmHg) | null (= no steady reading), why (html)}], clean (html), note? }
 *
 * PUBLIC: window.GiUI = { grade, app, verdict }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('GiUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, lerp = U.lerp, clamp = U.clamp, sevVars = U.sevVars, uid = U.uid, icon = S.icon;
  U.addIcons({
    belly: '<path d="M8 2c0 4-4 6-4 11 0 5 3 8 8 8s8-3 8-8c0-5-4-7-4-11"/><path d="M12 12v2"/>',
    clamp: '<path d="M4 8h9l6-4M4 16h9l6 4M4 8v8"/><circle cx="9" cy="12" r="1.5"/>',
    level: '<path d="M2 12h5M17 12h5"/><circle cx="12" cy="12" r="4"/><path d="M12 5v2M12 17v2"/>',
    tube: '<path d="M6 2v9a6 6 0 0 0 12 0V8"/><path d="M18 8V3M15 3h6"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function fine(D) { return D.note ? '<p class="fine">' + D.note + '</p>' : ''; }
  function grade(p) { return p > 25 ? 4 : p >= 21 ? 3 : p >= 16 ? 2 : p >= 12 ? 1 : 0; }
  function app(map, iap) { return map - iap; }
  function verdict(v) { return v.iap < 12 ? 'ok' : !v.stay ? 'once' : v.iap > 20 ? (v.organ ? 'acs' : 'high') : 'iah'; }

  /* ------------------------------------------------------------ 1) belly: one torso, one slider */
  function mix(a, b, t) { return 'rgb(' + a.map(function (x, i) { return Math.round(lerp(x, b[i], t)); }).join(',') + ')'; }
  function torso(p) {
    var t = clamp((p - 5) / 30, 0, 1), up = 46 * t, w = 34 * t, s = '', base = 176 - up;
    // body outline: the belly swells
    s += '<path class="by-sk" d="M146 4c0 22-6 28-34 34C78 46 70 62 70 96c0 26 6 48 4 74C' + (70 - w) + ' 210 ' + (66 - w) + ' 262 88 316H272C' + (294 + w) + ' 262 ' + (290 + w) + ' 210 286 170c-2-26 4-48 4-74c0-34-8-50-42-58c-28-6-34-12-34-34z"/>';
    // lungs: floor pushed up
    s += '<path class="by-lu" d="M166 62c-34-6-62 26-68 66c-3 18-4 ' + (34 - up * 0.6) + ' 0 ' + (base - 136) + 'Q132 ' + (base - 34 - up * 0.15) + ' 166 ' + (base - 12) + 'Z"/><path class="by-lu" d="M194 62c34-6 62 26 68 66c3 18 4 ' + (34 - up * 0.6) + ' 0 ' + (base - 136) + 'Q228 ' + (base - 34 - up * 0.15) + ' 194 ' + (base - 12) + 'Z"/>';
    s += '<path class="by-tr" d="M180 6V60M180 58l-16 12M180 58l16 12"/>';
    // heart
    s += '<path class="by-he" transform="translate(186 ' + (124 - up * 0.42) + ') scale(' + (1.04 - 0.16 * t) + ')" d="M0 34l-26-27a16 16 0 0 1 26-21a16 16 0 0 1 26 21z"/>';
    // diaphragm
    s += '<path class="by-di" d="M86 ' + (base + 6) + 'Q132 ' + (base - 36 - up * 0.15) + ' 180 ' + (base - 6) + 'Q228 ' + (base - 36 - up * 0.15) + ' 274 ' + (base + 6) + '"/>';
    // great vein: squeezed flat
    s += '<path class="by-iv" style="stroke-width:' + (20 - 15.5 * t).toFixed(1) + '" d="M180 306V' + (base - 4) + '"/>';
    // kidneys
    var k = mix([196, 98, 78], [122, 92, 112], t), r = 1 - 0.14 * t;
    s += '<g style="fill:' + k + '"><path class="by-ki" transform="translate(126 232) scale(' + r + ')" d="M4-30c18 0 20 22 10 30c-6 6-2 12-2 20c0 14-22 14-28-4c-8-22 2-46 20-46z"/><path class="by-ki" transform="translate(234 232) scale(-' + r + ' ' + r + ')" d="M4-30c18 0 20 22 10 30c-6 6-2 12-2 20c0 14-22 14-28-4c-8-22 2-46 20-46z"/></g>';
    // gut
    var g = mix([246, 178, 160], [150, 112, 138], t), gw = 17 + 5 * t;
    s += '<path class="by-go" style="stroke-width:' + (gw + 3).toFixed(1) + '" d="M144 284q20-22 40 0t36 0M150 262q16-14 32 0t30 0"/><path class="by-gu" style="stroke:' + g + ';stroke-width:' + gw.toFixed(1) + '" d="M144 284q20-22 40 0t36 0M150 262q16-14 32 0t30 0"/>';
    // pressure arrows
    if (p >= 12) { var L = 8 + 16 * t; [[180, 212, 0], [104, 268, -90], [256, 268, 90]].forEach(function (q) { s += '<path class="by-ar" transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')" d="M0 0V-' + L.toFixed(0) + 'm-7 8l7-8l7 8"/>'; }); }
    // urine bag
    var u = p >= 30 ? 0 : p >= 15 ? lerp(12, 2, (p - 15) / 15) : lerp(40, 20, (p - 5) / 10);
    s += '<path class="by-tb" d="M268 312C300 318 326 312 326 246"/><rect class="by-bg" x="302" y="196" width="48" height="58" rx="8"/><rect class="by-ur" x="305" y="' + (251 - u).toFixed(1) + '" width="42" height="' + u.toFixed(1) + '" rx="4"/><text class="by-tx" x="326" y="188" text-anchor="middle">urine</text>';
    return '<svg class="by-svg" viewBox="0 0 360 320" role="img" aria-label="Torso at a belly pressure of ' + p + ' mmHg: the higher the pressure, the higher the diaphragm, the smaller the lungs, the flatter the large vein and the less urine.">' + s + '</svg>';
  }
  function Belly(host, data) {
    var D = data.belly, p = D.start, sel = 'lungs', id = uid('by');
    host.classList.add('gx');
    host.innerHTML = '<div class="card by"><div class="by-l"><div class="by-top"><label for="' + id + '">Pressure in the belly</label><output for="' + id + '"></output><input type="range" class="rng-neu" id="' + id + '" min="5" max="35" step="1" value="' + p + '"><div class="by-sc" aria-hidden="true">' + D.levels.map(function (l, i) {
      var a = i ? l.min : 5, b = i < 4 ? D.levels[i + 1].min : 35; return '<i style="flex:' + (b - a) + ';' + sevVars(l.sev) + '">' + ['', 'I', 'II', 'III', 'IV'][i] + '</i>';
    }).join('') + '</div></div><div class="by-fig"></div></div><div class="by-r"><div class="by-v" aria-live="polite"></div><div class="by-o" role="group" aria-label="Organs">' + D.organs.map(function (o) {
      return '<button type="button" data-id="' + o.id + '"><b>' + icon(o.icon) + esc(o.label) + '</b><span></span></button>';
    }).join('') + '</div><div class="by-w" aria-live="polite"></div></div></div>' + fine(D);
    function paint() {
      var g = grade(p), L = D.levels[g];
      $('.by-fig', host).innerHTML = torso(p); $('output', host).innerHTML = p + ' <small>mmHg</small>'; $('#' + id, host).setAttribute('aria-valuetext', p + ' mmHg, ' + L.tag);
      $('.by', host).setAttribute('style', sevVars(L.sev));
      $$('.by-sc i', host).forEach(function (x, i) { x.classList.toggle('on', i === g); });
      $('.by-v', host).innerHTML = '<b>' + esc(L.tag) + '</b> ' + L.text;
      $$('.by-o button', host).forEach(function (b, i) { $('span', b).textContent = D.organs[i].say[g]; });
    }
    function pick(v) { sel = v; pressed($$('.by-o button', host), function (b) { return b.dataset.id === v; }); var o = D.organs.filter(function (x) { return x.id === v; })[0]; $('.by-w', host).innerHTML = '<b>' + esc(o.label) + ':</b> ' + o.why; }
    $('#' + id, host).addEventListener('input', function () { p = +this.value; paint(); });
    $$('.by-o button', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    paint(); pick(sel);
  }

  /* ------------------------------------------------------------ 2) iapcheck: grade, APP, ACS or not */
  function IapCheck(host, data) {
    var D = data.iapcheck, v = Object.assign({}, D.presets[0].v), P = uid('ic');
    var SV = { ok: 'normal', once: 'mild', iah: 'moderate', high: 'severe', acs: 'critical' };
    host.classList.add('gx');
    host.innerHTML = '<div class="card ic"><div class="gx-chips" role="group" aria-label="Examples">' + D.presets.map(function (p, i) { return '<button type="button" class="chip-b chip-sm" data-i="' + i + '">' + esc(p.label) + '</button>'; }).join('') + '</div><div class="ic-2"><div>' +
      [['map', 'MAP', 40, 110], ['iap', 'Belly pressure (IAP)', 5, 35]].map(function (r) { return '<div class="gx-s"><label for="' + P + r[0] + '">' + r[1] + '</label><output for="' + P + r[0] + '"></output><input type="range" class="rng-neu" id="' + P + r[0] + '" min="' + r[2] + '" max="' + r[3] + '" step="1"></div>'; }).join('') +
      '<div class="ic-t"><button type="button" data-k="stay">' + icon('check') + '<span>Still high when repeated</span></button><button type="button" data-k="organ">' + icon('check') + '<span><b>New</b> organ trouble</span></button></div></div>' +
      '<div><div class="ic-e"><span><small>MAP</small><b class="m"></b></span><em>−</em><span><small>IAP</small><b class="i"></b></span><em>=</em><span class="a"><small>APP</small><b class="p"></b></span></div><p class="ic-a"></p><div class="ic-v" aria-live="polite"></div></div></div></div>' + fine(D);
    function paint() {
      var a = app(v.map, v.iap), k = verdict(v), g = grade(v.iap);
      ['map', 'iap'].forEach(function (q) { var i = $('#' + P + q, host); i.value = v[q]; i.previousElementSibling.innerHTML = v[q] + ' <small>mmHg</small>'; });
      $('.ic .m', host).textContent = v.map; $('.ic .i', host).textContent = v.iap; $('.ic .p', host).textContent = a;
      $('.ic-a', host).innerHTML = a < D.app.lo ? D.app.low : D.app.fine; $('.ic-e .a', host).classList.toggle('bad', a < D.app.lo);
      pressed($$('.ic-t button', host), function (b) { return v[b.dataset.k]; });
      pressed($$('.gx-chips .chip-b', host), function (b) { var q = D.presets[+b.dataset.i].v; return Object.keys(q).every(function (x) { return q[x] === v[x]; }); });
      var o = $('.ic-v', host); o.setAttribute('style', sevVars(SV[k])); o.setAttribute('data-k', k);
      o.innerHTML = (g && k !== 'once' ? '<span class="gr">Grade ' + ['', 'I', 'II', 'III', 'IV'][g] + '</span>' : '') + D.text[k];
    }
    ['map', 'iap'].forEach(function (q) { $('#' + P + q, host).addEventListener('input', function () { v[q] = +this.value; paint(); }); });
    $$('.ic-t button', host).forEach(function (b) { b.addEventListener('click', function () { v[b.dataset.k] = !v[b.dataset.k]; paint(); }); });
    $$('.gx-chips .chip-b', host).forEach(function (b) { b.addEventListener('click', function () { v = Object.assign({}, D.presets[+b.dataset.i].v); paint(); }); });
    paint();
  }

  /* ------------------------------------------------------------ 3) bladlab: measure it, then spoil it */
  function wx(i) { return 214 + i * 0.78; }
  function wy(mm) { return 63 - mm * 1.12; }
  var BR = 5;                             // swing of the drawn tracing with each breath, mmHg
  function wave(o) {
    var s = '', i, y;
    for (i = 0; i <= 120; i++) {
      y = o.on ? wy(o.vEnd + BR * Math.pow(Math.sin(i / 40 * Math.PI), 2)) : 63;
      if (o.on && o.cough) y -= Math.abs(Math.sin(i * 1.7)) * 22 * (i % 40 < 22 ? 1 : 0.2);
      s += (i ? 'L' : 'M') + wx(i).toFixed(1) + ' ' + Math.max(11, y).toFixed(1);
    }
    return s;
  }
  function bedSVG(o) {
    // o: hob, low (transducer too low), full (bladder), clamp, syr, on (tracing), v, cough, insp, zeroed, hi (highlighted part)
    var s = '<rect class="bl-scr" x="208" y="4" width="146" height="66" rx="8"/><path class="bl-wv' + (o.cough ? ' bad' : '') + '" d="' + wave(o) + '"/>', ty = o.low ? 166 : 124;
    s += '<text class="bl-num" x="346" y="24" text-anchor="end">' + (o.on ? (o.v == null || o.cough ? '? ?' : o.v) : '– –') + '</text>';
    var mx = wx(o.insp ? 60 : 40), my = wy(o.vEnd + (o.insp ? BR : 0));
    if (o.on && !o.cough) s += '<circle class="bl-mk" cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="4.5"/>';
    // bed
    s += '<path class="bl-bed" d="M12 146H258M30 146v36M240 146v36"/>' + (o.hob ? '<path class="bl-bed" d="M118 146L30 95"/>' : '');
    // body: head end left, turns at the hip
    s += '<g transform="' + (o.hob ? 'rotate(30 118 140)' : '') + '"><circle class="bl-sk" cx="34" cy="122" r="15"/><path class="bl-sk" d="M48 114q26-8 72 2v26H50z"/><path class="bl-be" d="M62 112Q90 ' + (o.hob ? 88 : 94) + ' 122 116"/></g>';
    s += '<path class="bl-sk" d="M112 114q18-4 34 2l96 8q8 8 0 16H112z"/><path class="bl-sh" d="M150 116l92 8q8 8 0 16h-92z"/>';
    // bladder, hip bone, catheter
    s += '<path class="bl-hip" d="M112 122q12-10 24 0"/><ellipse class="bl-bd" cx="139" cy="131" rx="' + (o.full ? 15 : o.syr ? 9 : 6) + '" ry="' + (o.full ? 11 : o.syr ? 7 : 4.5) + '"/>';
    s += '<path class="bl-tb" d="M150 132C172 134 176 160 204 160H236"/><path class="bl-tb" d="M236 160C262 160 268 166 268 176"/><rect class="bl-bag" x="254" y="174" width="30" height="34" rx="5"/><rect class="bl-uri" x="256" y="192" width="26" height="14" rx="3"/>';
    s += '<g class="bl-cl' + (o.clamp ? ' on' : '') + '"><path d="M236 ' + (o.clamp ? 152 : 146) + 'v' + (o.clamp ? 16 : 28) + 'M244 ' + (o.clamp ? 152 : 146) + 'v' + (o.clamp ? 16 : 28) + '"/></g>';
    // syringe
    s += '<g class="' + (o.syr ? '' : 'bl-off') + '"><path class="bl-tb" d="M204 160v-14"/><rect class="bl-sy" x="197" y="112" width="14" height="34" rx="3"/><rect class="bl-sf" x="199" y="' + (o.full ? 114 : 134) + '" width="10" height="' + (o.full ? 30 : 10) + '"/><path class="bl-tb" d="M204 112v-12M198 100h12"/></g>';
    // transducer on its pole + level line
    s += '<path class="bl-pole" d="M326 84V208M312 208h28"/><path class="bl-tb" d="M212 160C250 ' + (ty + 24) + ' 290 ' + ty + ' 320 ' + ty + '"/><rect class="bl-tr" x="316" y="' + (ty - 9) + '" width="20" height="18" rx="4"/><path class="bl-lv' + (o.low ? ' bad' : '') + '" d="M124 ' + ty + 'H316"/><circle class="bl-pt" cx="124" cy="124" r="4.5"/>';
    if (o.hi === 'zero') s += '<circle class="bl-hl" cx="326" cy="' + ty + '" r="19"/><circle class="bl-hl" cx="124" cy="124" r="12"/>';
    if (o.hi === 'clamp') s += '<circle class="bl-hl" cx="240" cy="160" r="19"/>'; if (o.hi === 'fill') s += '<rect class="bl-hl" x="186" y="94" width="36" height="58" rx="12"/>'; if (o.hi === 'open') s += '<circle class="bl-hl" cx="240" cy="160" r="21"/>';
    if (o.hi === 'flat') s += '<path class="bl-hl" d="M14 154H256"/>'; if (o.hi === 'read' && !o.cough) s += '<circle class="bl-hl" cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="10"/>'; if (o.hi === 'wait') s += '<circle class="bl-hl" cx="139" cy="131" r="18"/>';
    return '<svg class="bl-svg" viewBox="0 0 360 214" role="img" aria-label="Patient in bed with a bladder catheter, a clamp, a syringe port, a pressure transducer level with the hip bone, and a monitor.">' + s + '</svg>';
  }
  function BladLab(host, data) {
    var D = data.bladlab, mode = 'do', at = 0, msg = '', bad = false, er = {};
    host.classList.add('gx');
    host.innerHTML = '<div class="card bl"><div class="bl-m" role="group" aria-label="Mode"><button type="button" data-m="do">' + icon('list') + '1. Measure it</button><button type="button" data-m="err">' + icon('warn') + '2. Spoil it</button></div><div class="bl-2"><div class="bl-f"></div><div class="bl-x"></div></div></div>' + fine(D);
    function has(id) { for (var i = 0; i < at; i++) if (D.steps[i].id === id) return true; return false; }
    function paintDo() {
      var last = at ? D.steps[at - 1].id : '', done = at >= D.steps.length;
      $('.bl-f', host).innerHTML = bedSVG({ hob: !has('flat'), low: !has('zero'), clamp: has('clamp') && !has('open'), syr: has('fill') && !has('open'), on: has('wait'), v: has('read') ? D.base : null, vEnd: D.base, hi: last });
      $('.bl-x', host).innerHTML = '<ol class="bl-p" aria-label="Progress">' + D.steps.map(function (q, i) { return '<li class="' + (i < at ? 'ok' : i === at ? 'cur' : '') + '">' + (i + 1) + '</li>'; }).join('') + '</ol><div class="bl-say' + (bad ? ' no' : '') + '" aria-live="polite">' + msg + '</div>' +
        (done ? '<button type="button" class="btn btn-ghost bl-re">' + icon('refresh') + 'Again</button>' : '<div class="bl-c" role="group" aria-label="What is next?">' + D.show.map(function (id) {
          var q = D.steps.filter(function (z) { return z.id === id; })[0]; return has(id) ? '' : '<button type="button" data-id="' + id + '">' + icon(q.icon) + '<span>' + esc(q.label) + '</span></button>';
        }).join('') + '</div>');
      $$('.bl-c button', host).forEach(function (b) { b.addEventListener('click', function () {
        var q = D.steps[at];
        if (b.dataset.id === q.id) { at++; bad = false; msg = '<b>' + at + '. ' + esc(q.label) + '</b> ' + q.do + (at === D.steps.length ? '<br>' + D.done : ''); }
        else { bad = true; msg = '<b>Not yet.</b> ' + D.steps.filter(function (z) { return z.id === b.dataset.id; })[0].early; }
        paintDo(); var f = $('.bl-c button', host) || $('.bl-re', host); f.focus({ preventScroll: true });
      }); });
      var re = $('.bl-re', host); if (re) re.addEventListener('click', function () { start(); });
    }
    function start() { at = 0; bad = false; msg = '<b>The order: “Bladder pressure now.”</b> He lies at 30 degrees. What is first?'; paintDo(); }
    function paintErr() {
      var add = 0, cough = false, why = [];
      D.errs.forEach(function (e) { if (er[e.id]) { if (e.add == null) cough = true; else add += e.add; why.push(e.why); } });
      var v = D.base + add;
      $('.bl-f', host).innerHTML = bedSVG({ hob: er.hob, low: er.zero, full: er.full, clamp: true, syr: true, on: true, v: v, vEnd: v - (er.insp ? BR : 0), cough: cough, insp: er.insp });
      $('.bl-x', host).innerHTML = '<div class="bl-e" role="group" aria-label="Mistakes">' + D.errs.map(function (e) { return '<button type="button" data-id="' + e.id + '" aria-pressed="' + (er[e.id] ? 'true' : 'false') + '"><span>' + esc(e.label) + '</span><b>' + (e.add == null ? '?' : '+' + e.add) + '</b></button>'; }).join('') + '</div>' +
        '<div class="bl-say' + (why.length ? ' no' : '') + '" aria-live="polite">' + (why.length ? '<b>' + (cough ? 'No honest number.' : 'Shows ' + v + ', true ' + D.base + '.') + '</b> ' + why.join(' ') : D.clean) + '</div>';
      $$('.bl-e button', host).forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.id; er[k] = !er[k]; paintErr(); $('.bl-e button[data-id="' + k + '"]', host).focus({ preventScroll: true }); }); });
    }
    $$('.bl-m button', host).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; go(); }); });
    function go() { pressed($$('.bl-m button', host), function (b) { return b.dataset.m === mode; }); if (mode === 'do') start(); else { er = {}; er[D.errs[0].id] = true; paintErr(); } }
    go();
  }

  S.register('belly', Belly, 'belly'); S.register('iapcheck', IapCheck, 'iapcheck'); S.register('bladlab', BladLab, 'bladlab');
  window.GiUI = { grade: grade, app: app, verdict: verdict };
})();
