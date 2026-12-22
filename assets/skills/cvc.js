/*!
 * CvcUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/central-line-care.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js; styles in cvc.css. All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   clmap     { lines:[{id:'ij'|'sub'|'fem'|'picc'|'tun'|'port'|'hd', label, tag, use (html), watch (html)}], note? (html) }   7 lines, tap to draw the route.
 *   cllumen   { title, lumens:[{label, text (html)}] (3: distal, middle, proximal), note (html) }
 *   clgerm    { doors:[{id:'fluid'|'hub'|'skin'|'blood', label, open (html), shut (html)}] (4, in this order), steps:[{id, label, icon, text (html)}],
 *               need:{door id:[step ids]} (a door shuts when all its steps are on), done (html), note? (html) }
 *   cldress   { steps:[{ask, oops?: true, options:[{text, ok?, why (html)}] (shuffled), show:{picture flags applied after the right answer}}],
 *               kit:[text], recap:[text], done (html) }    flags: old, stain, look, wet, dry, secure, gel, film, label, mask, glove ('none'|'clean'|'sterile')
 *   cldue     { title, types:[{label, days}] }              "Change it now?" checker: dressing type, age, damp / loose / dirty
 *   clscrub   { min (s), goal (s), dry (s), max (s), texts:{short, min, good, wet, ready} (html), note (html) }   count-in-your-head trainer
 *   cltube    { cols:[label], rows:[{label, icon, from (col index), to? (col index), text (html)}], note? (html) }
 *   clflush   { types:[{label, order:'clamp'|'off'|'any', right (html), wrong (html)}], note (html) }
 *   cltrouble { items:[{label, icon, sev, cue (html), options:[{text, ok?, why (html)}] (shuffled), then:[html]}] }
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('CvcUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    tubing: '<path d="M8 2h8v7H8zM12 9v4c0 5 7 3 7 8"/><path d="M10 5h4"/>',
    scrub: '<path d="M5 14h14v6H5zM9 14V9h6v5"/><path d="M8 5l1-2M12 5V2M16 5l-1-2"/>',
    crack: '<path d="M2 9h7l2 3-2 3H2M22 9h-7l-2 3 2 3h7"/><path d="M12 3v3M12 18v3"/>',
    out: '<path d="M3 12h13M12 7l5 5-5 5M20 4v16"/>',
    door: '<path d="M6 3h12v18H6zM3 21h18"/><path d="M14.5 12h.01"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="cvl-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function pin(n, x, y) { return '<g class="cvl-pin" data-i="' + (n - 1) + '"><circle class="cvl-hit" cx="' + x + '" cy="' + y + '" r="25"/><circle class="cvl-pc" cx="' + x + '" cy="' + y + '" r="13"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle">' + n + '</text></g>'; }

  /* ------------------------------------------------------------ 1) body map */
  var TIP = 'C166 172 169 186 170 204';
  var ROUTE = {
    ij: ['M196 90C194 116 184 136 174 150' + TIP, 'M196 90C206 84 214 82 226 84', 226, 84],
    sub: ['M238 138C216 128 194 134 176 150' + TIP, 'M238 138C246 146 250 152 252 162', 252, 162],
    fem: ['M148 366C156 344 170 326 172 300V272', 'M148 366C142 376 138 380 132 388', 132, 388],
    picc: ['M60 226C64 190 78 152 104 142C132 132 152 140 164 152' + TIP, 'M60 226C54 236 52 246 52 258', 52, 258],
    tun: ['M120 206C116 160 134 124 152 112C158 120 160 136 166 152' + TIP, 'M120 206C118 218 116 224 114 236', 114, 236],
    port: ['M236 188C240 160 226 134 206 136C192 138 182 142 176 150' + TIP, '', 236, 194],
    hd: ['M154 90C156 116 162 134 166 152' + TIP, 'M154 90C144 84 136 80 124 80', 124, 80]
  };
  var PINS = { ij: [222, 119], sub: [266, 134], fem: [116, 362], picc: [36, 212], tun: [94, 196], port: [262, 202], hd: [130, 106] };
  function mapSVG(lines) {
    var s = '';
    s += '<path class="cvl-skin" d="M70 128C48 136 40 160 38 196L26 330C24 346 46 350 50 334L66 226L74 190ZM282 128C304 136 312 160 314 196L326 330C328 346 306 350 302 334L286 226L278 190Z"/>';
    s += '<path class="cvl-skin" d="M152 56V92C148 108 112 114 76 124C62 130 66 160 74 190C82 230 84 262 80 300C74 340 74 372 74 404H278C278 372 278 340 272 300C268 262 270 230 278 190C286 160 290 130 276 124C240 114 204 108 200 92V56Z"/>';
    s += '<ellipse class="cvl-skin" cx="176" cy="36" rx="29" ry="35"/><path class="cvl-hair" d="M147 34C144 -6 208 -6 205 34C200 16 188 14 176 14S152 16 147 34Z"/>';
    s += '<path class="cvl-bone" d="M166 122C146 116 112 118 84 134M186 122C206 116 240 118 268 134"/>';
    s += '<path class="cvl-short" d="M78 330H274C277 356 278 380 278 404H190L176 372L162 404H74C74 380 75 356 78 330Z"/>';
    s += '<path class="cvl-vein" d="M196 78C194 112 182 134 172 150M156 78C156 112 162 134 170 150M66 222C66 180 80 150 106 140C134 132 156 140 170 152M286 222C286 180 272 150 246 140C218 132 188 138 170 152"/><path class="cvl-vc" d="M170 150V210M172 256V306"/><path class="cvl-vein" d="M172 304C168 328 156 344 148 372M172 304C178 328 192 344 202 372"/>';
    s += '<path class="cvl-heart" d="M168 208C176 200 196 200 208 212C224 228 220 252 196 262C178 266 160 252 158 232C156 220 160 212 168 208Z"/><text class="cvl-ht" x="188" y="238" text-anchor="middle">heart</text>';
    s += '<g class="cvl-route"></g>';
    lines.forEach(function (l, i) { s += pin(i + 1, PINS[l.id][0], PINS[l.id][1]); });
    return '<svg class="cvl-svg" viewBox="0 0 352 404" role="img" aria-label="Front view of a body with the big veins, the heart and seven numbered central line sites">' + s + '</svg>';
  }
  function hubs(id, x, y) {
    if (id === 'port') return '<circle class="cvl-prt" cx="' + x + '" cy="' + y + '" r="13"/><circle class="cvl-sep" cx="' + x + '" cy="' + y + '" r="6"/>';
    var c = id === 'hd' ? ['#e03131', '#1971c2'] : id === 'picc' || id === 'tun' ? ['#7048e8', '#e03131'] : ['#a0704a', '#1971c2', '#f1f3f5'];
    return c.map(function (f, i) { var d = (i - (c.length - 1) / 2) * 11; return '<rect class="cvl-hb" x="' + (x - 5 + (id === 'hd' || id === 'ij' ? 0 : d)) + '" y="' + (y - 5 + (id === 'hd' || id === 'ij' ? d : 0)) + '" width="10" height="10" rx="3" fill="' + f + '"/>'; }).join('');
  }
  function Map_(host, data) {
    var D = data.clmap;
    host.classList.add('cvl');
    host.innerHTML = '<div class="card cvl-two"><div>' + mapSVG(D.lines) + '</div><div><div class="cvl-parts" role="group" aria-label="Lines">' + D.lines.map(function (l, i) {
      return '<button type="button" class="cvl-part" data-i="' + i + '"><i>' + (i + 1) + '</i>' + esc(l.label) + '</button>';
    }).join('') + '</div><div class="cvl-det" aria-live="polite"></div></div></div>' + (D.note ? '<p class="cvl-w cvl-big">' + icon('warn') + '<span>' + D.note + '</span></p>' : '');
    function show(i) {
      var l = D.lines[i], r = ROUTE[l.id], fem = l.id === 'fem';
      pressed($$('.cvl-part', host), function (b) { return +b.dataset.i === i; });
      $$('.cvl-pin', host).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === i); });
      $('.cvl-route', host).innerHTML = '<path class="cvl-ct" d="' + r[0] + '"/>' + (r[1] ? '<path class="cvl-ex" d="' + r[1] + '"/>' : '') + hubs(l.id, r[2], r[3]) +
        '<circle class="cvl-tip" cx="' + (fem ? 172 : 170) + '" cy="' + (fem ? 272 : 204) + '" r="6"/><text class="cvl-tt" x="' + (fem ? 184 : 158) + '" y="' + (fem ? 286 : 210) + '" text-anchor="' + (fem ? 'start' : 'end') + '">tip</text>';
      $('.cvl-det', host).innerHTML = '<h3>' + (i + 1) + '. ' + esc(l.label) + ' <span class="cvl-tag">' + esc(l.tag) + '</span></h3><p>' + l.use + '</p><p class="cvl-w">' + icon('warn') + '<span>' + l.watch + '</span></p>';
    }
    each(host, '.cvl-part, .cvl-pin', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 2) three lumens */
  function Lumen(host, data) {
    var D = data.cllumen, C = ['#a0704a', '#1971c2', '#868e96'];
    host.classList.add('cvl');
    var s = '<path class="cvl-sk2" d="M0 100H352V150H0Z"/><path class="cvl-body" d="M116 62H330C342 62 346 72 346 72S342 82 330 82H116Z"/><path class="cvl-jn" d="M96 54H122V90H96Z"/>';
    [[0, 'M96 60C66 52 52 28 34 22', 34, 22, 'M116 77H344'], [1, 'M96 72H34', 34, 72, 'M116 72H262'], [2, 'M96 84C66 92 52 116 34 122', 34, 122, 'M116 67H200']].forEach(function (q) {
      s += '<g class="cvl-lu" data-i="' + q[0] + '" style="--c:' + C[q[0]] + '"><path class="cvl-lh" d="' + q[1] + '"/><path class="cvl-lt" d="' + q[1] + '"/><path class="cvl-li" d="' + q[4] + '"/><rect class="cvl-lb" x="' + (q[2] - 26) + '" y="' + (q[3] - 13) + '" width="38" height="26" rx="7"/></g>';
    });
    s += '<text class="cvl-s" x="344" y="54" text-anchor="end">tip</text><g class="cvl-out"></g>';
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><svg class="cvl-svg cvl-lsv" viewBox="0 0 352 146" role="img" aria-label="A three-lumen catheter: three hubs on the left, each opening at a different place near the tip">' + s.replace('<path class="cvl-sk2" d="M0 100H352V150H0Z"/>', '') + '</svg><div class="cvl-3" role="group" aria-label="Lumens">' + D.lumens.map(function (l, i) {
      return '<button type="button" class="chip-b" data-i="' + i + '" style="--c:' + C[i] + '"><i class="cvl-dot"></i>' + esc(l.label) + '</button>';
    }).join('') + '</div><p class="cvl-tx" aria-live="polite"></p><p class="fine">' + D.note + '</p></div>';
    function show(i) {
      pressed($$('.cvl-3 button', host), function (b) { return +b.dataset.i === i; });
      $$('.cvl-lu', host).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === i); });
      var x = [344, 262, 200][i], y = [77, 82, 62][i];
      $('.cvl-out', host).innerHTML = i ? '<path class="cvl-jet" style="stroke:' + C[i] + '" d="M' + x + ' ' + y + (i === 1 ? 'v24m-8 -8l8 9l8 -9' : 'v-24m-8 8l8 -9l8 9') + '"/>' : '<path class="cvl-jet" style="stroke:' + C[0] + '" d="M330 90l10 14m-11 -4l11 5l3 -11"/>';
      $('.cvl-tx', host).innerHTML = D.lumens[i].text;
    }
    each(host, '.cvl-3 button, .cvl-lu', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 3) germ doors */
  function bug(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ')"><g class="cvl-bug" style="animation-delay:-' + k + 's"><circle r="6"/><path d="M0 -6V-10M0 6V10M-6 0H-10M6 0H10M-4 -4L-7 -7M4 4L7 7M4 -4L7 -7M-4 4L-7 7"/></g></g>'; }
  function Germ(host, data) {
    var D = data.clgerm, on = {}, P = { fluid: [74, 60], hub: [194, 74], skin: [262, 132], blood: [44, 226] };
    var B = { fluid: [[28, 44], [46, 62], [30, 74]], hub: [[166, 48], [190, 38], [216, 50]], skin: [[236, 156], [290, 154], [312, 146]], blood: [[84, 220], [112, 234], [142, 222]] };
    host.classList.add('cvl');
    var s = '<rect class="cvl-sk" x="0" y="164" width="352" height="96"/><path class="cvl-skl" d="M0 164H352"/><path class="cvl-ves" d="M0 200H352V252H0Z"/><text class="cvl-vt" x="340" y="246" text-anchor="end">bloodstream</text>' +
      '<rect class="cvl-bag" x="12" y="8" width="54" height="80" rx="10"/><rect class="cvl-flu" x="16" y="32" width="46" height="52" rx="7"/>' +
      '<path class="cvl-tb" d="M39 88C39 128 110 118 150 100"/><rect class="cvl-hubb" x="150" y="86" width="34" height="22" rx="6" transform="rotate(4 167 97)"/><path class="cvl-tb" d="M184 100C214 104 236 128 256 164L286 214"/><path class="cvl-tb2" d="M256 164L286 214H330"/>' +
      '<path class="cvl-dr" d="M212 164C216 140 304 140 308 164Z"/>';
    D.doors.forEach(function (d, i) {
      s += '<g class="cvl-bugs" data-d="' + d.id + '">' + B[d.id].map(function (q, k) { return bug(q[0], q[1], k * .5); }).join('') + '</g>' +
        '<g class="cvl-door" data-d="' + d.id + '"><circle class="cvl-hit" cx="' + P[d.id][0] + '" cy="' + P[d.id][1] + '" r="21"/><circle class="cvl-dc" cx="' + P[d.id][0] + '" cy="' + P[d.id][1] + '" r="14"/><text x="' + P[d.id][0] + '" y="' + (P[d.id][1] + 5) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
    });
    host.innerHTML = '<div class="card cvl-two"><div><svg class="cvl-svg" viewBox="0 0 352 260" role="img" aria-label="An IV bag, tubing, hub, skin and vein with four numbered places where germs get in">' + s + '</svg><div class="cvl-doors"></div></div>' +
      '<div><p class="cvl-q">Turn on the steps that shut the doors</p><div class="cvl-steps">' + D.steps.map(function (x) { return '<button type="button" class="cvl-st" data-id="' + x.id + '" aria-pressed="false">' + icon(x.icon) + '<span><b>' + esc(x.label) + '</b><small>' + x.text + '</small></span></button>'; }).join('') + '</div><div class="cvl-out2" aria-live="polite"></div></div></div>' + (D.note ? '<p class="cvl-w cvl-big">' + icon('hand') + '<span>' + D.note + '</span></p>' : '');
    function paint() {
      var n = 0;
      $('.cvl-doors', host).innerHTML = D.doors.map(function (d, i) {
        var ok = D.need[d.id].every(function (q) { return on[q]; }); n += ok;
        $$('[data-d="' + d.id + '"]', host).forEach(function (g) { g.classList.toggle('shut', ok); });
        return '<div class="cvl-dl' + (ok ? ' shut' : '') + '"><i>' + (i + 1) + '</i><span><b>' + esc(d.label) + '</b> ' + (ok ? d.shut : d.open) + '</span></div>';
      }).join('');
      $('.cvl-out2', host).innerHTML = verdict(n === 4 ? 'normal' : n > 1 ? 'moderate' : 'critical', n === 4 ? D.done : '<b>' + n + ' of 4 doors shut.</b> ' + (4 - n) + ' still open.');
    }
    each(host, '.cvl-st', function (b) { on[b.dataset.id] = !on[b.dataset.id]; b.setAttribute('aria-pressed', !!on[b.dataset.id]); paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 4) dressing change lab */
  function siteSVG(f) {
    var s = '<rect class="cvl-sk" x="0" y="0" width="352" height="190" rx="14"/>';
    if (f.wet || f.dry) s += '<rect class="' + (f.wet ? 'cvl-wet' : 'cvl-dry') + '" x="72" y="16" width="208" height="150" rx="26"/>';
    if (f.wet) s += '<path class="cvl-zz" d="M92 44H258L94 66H260L94 90H260L94 114H258L94 138H256"/>';
    s += f.look ? '<circle class="cvl-ok" cx="136" cy="80" r="19"/>' : '';
    s += '<circle class="cvl-hole" cx="136" cy="80" r="5"/><path class="cvl-ct2" d="M136 80C170 82 190 96 214 112"/><path class="cvl-ct3" d="M214 112C240 130 262 136 300 142"/>';
    s += '<path class="cvl-wing" d="M202 94L230 104L222 130L194 120Z"/><circle class="cvl-su" cx="207" cy="101" r="2.5"/><circle class="cvl-su" cx="218" cy="123" r="2.5"/>';
    s += '<rect class="cvl-hb" x="296" y="122" width="26" height="11" rx="4" fill="#a0704a"/><rect class="cvl-hb" x="300" y="137" width="26" height="11" rx="4" fill="#1971c2"/><rect class="cvl-hb" x="296" y="152" width="26" height="11" rx="4" fill="#f1f3f5"/>';
    if (f.secure) s += '<rect class="cvl-sec" x="186" y="88" width="52" height="48" rx="9" transform="rotate(20 212 112)"/>';
    if (f.gel) s += '<rect class="cvl-gel" x="112" y="58" width="48" height="44" rx="8"/><text class="cvl-s" x="136" y="54" text-anchor="middle">CHG gel</text>';
    if (f.film) s += '<rect class="cvl-film" x="78" y="22" width="190" height="136" rx="16"/>';
    if (f.label) s += '<rect class="cvl-lab" x="84" y="126" width="104" height="26" rx="4"/><text class="cvl-s" x="136" y="143.5" text-anchor="middle">date · time · RN</text>';
    if (f.old) s += '<path class="cvl-old" d="M92 22H252C262 22 268 28 268 38V142C268 152 262 158 252 158H112L78 122V38C78 28 82 22 92 22Z"/><path class="cvl-curl" d="M78 122L112 158L112 128Z"/>' + (f.stain ? '<path class="cvl-stn" d="M124 88C118 70 148 60 158 78C168 92 152 108 138 104C128 102 126 98 124 88Z"/>' : '');
    return '<svg class="cvl-svg cvl-site" viewBox="0 0 352 190" role="img" aria-label="Close-up of the catheter site">' + s + '</svg>';
  }
  function Dress(host, data) {
    var D = data.cldress, i, f, miss, slip, T = D.steps.length;
    host.classList.add('cvl');
    host.innerHTML = '<div class="card"><div class="cvl-bar"><b class="cvl-cnt"></b><span class="cvl-prog"><i></i></span></div><div class="cvl-two"><div class="cvl-pic"></div><div class="cvl-bd"></div></div></div>';
    function pic() {
      $('.cvl-pic', host).innerHTML = siteSVG(f) + '<div class="cvl-ppe"><span class="' + (f.mask ? 'on' : '') + '">' + icon(f.mask ? 'check' : 'x') + 'Masks: you + patient</span><span class="' + (f.glove !== 'none' ? 'on' : '') + '">' + icon('hand') + 'Gloves: ' + f.glove + '</span></div>';
      $('.cvl-cnt', host).textContent = i < T ? 'Step ' + (i + 1) + ' of ' + T : 'Done'; $('.cvl-prog i', host).style.width = (100 * Math.min(i, T) / T) + '%';
    }
    function step(focus) {
      var s = D.steps[i]; slip = 0; pic();
      $('.cvl-bd', host).innerHTML = '<h3 class="cvl-ask' + (s.oops ? ' oops' : '') + '" tabindex="-1">' + (s.oops ? icon('warn') : '') + '<span>' + esc(s.ask) + '</span></h3><div class="cvl-ops">' + shuffle(s.options.map(function (o, n) { return n; })).map(function (n) { return '<button type="button" class="cvl-o" data-n="' + n + '">' + esc(s.options[n].text) + '</button>'; }).join('') + '</div><div class="cvl-fb" aria-live="polite"></div>';
      each(host, '.cvl-o', pick);
      if (focus) $('.cvl-ask', host).focus({ preventScroll: true });
    }
    function pick(b) {
      var s = D.steps[i], o = s.options[+b.dataset.n], fb = $('.cvl-fb', host);
      if (!o.ok) { slip += 1; b.disabled = true; b.classList.add('no'); fb.innerHTML = verdict('critical', o.why); return; }
      if (slip) miss += 1;
      b.classList.add('yes'); $$('.cvl-o', host).forEach(function (x) { x.disabled = true; });
      Object.assign(f, s.show || {}); pic();
      fb.innerHTML = verdict('normal', o.why) + '<button type="button" class="btn cvl-nx">' + (i === T - 1 ? 'Finish' : 'Next') + icon('right') + '</button>';
      $('.cvl-nx', host).addEventListener('click', function () { i += 1; if (i < T) step(true); else end(); });
      $('.cvl-nx', host).focus({ preventScroll: true });
    }
    function end() {
      pic();
      $('.cvl-bd', host).innerHTML = '<h3 class="cvl-ask" tabindex="-1">' + icon('star') + '<span>' + (T - miss) + ' of ' + T + ' right first time</span></h3><ol class="cvl-rc">' + D.recap.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><p>' + D.done + '</p><button type="button" class="btn btn-ghost cvl-ag">' + icon('refresh') + 'Do it again</button>';
      $('.cvl-ask', host).focus({ preventScroll: true });
      $('.cvl-ag', host).addEventListener('click', function () { start(true); });
    }
    function start(focus) {
      i = -1; miss = 0; f = { old: true, stain: true, glove: 'none' }; pic();
      $('.cvl-cnt', host).textContent = 'Get your kit';
      $('.cvl-bd', host).innerHTML = '<h3 class="cvl-ask" tabindex="-1">On a clean table, before you start</h3><ul class="cvl-kit">' + D.kit.map(function (k) { return '<li>' + icon('check') + esc(k) + '</li>'; }).join('') + '</ul><button type="button" class="btn cvl-go">Start the dressing change' + icon('right') + '</button>';
      $('.cvl-go', host).addEventListener('click', function () { i = 0; step(true); });
      if (focus) $('.cvl-ask', host).focus({ preventScroll: true });
    }
    start();
  }

  /* ------------------------------------------------------------ 5) change it now? */
  function Due(host, data) {
    var D = data.cldue, t = 0, d = 3, fl = [false, false, false], N = ['Damp', 'Loose', 'Dirty'];
    host.classList.add('cvl');
    host.innerHTML = '<div class="card cvl-due"><h3>' + esc(D.title) + '</h3><div class="cvl-seg cvl-ty" role="group" aria-label="Dressing">' + D.types.map(function (x, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div>' +
      '<label class="cvl-lbl" for="cvl-dd"><span>On for</span><b></b></label><div class="cvl-rng"><button type="button" class="cvl-pm" data-d="-1" aria-label="One day less">−</button><input id="cvl-dd" class="rng-neu" type="range" min="0" max="10" step="1"><button type="button" class="cvl-pm" data-d="1" aria-label="One day more">+</button></div>' +
      '<div class="cvl-seg cvl-fl" role="group" aria-label="Problems">' + N.map(function (x, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + x + '</button>'; }).join('') + '</div><div class="cvl-r" aria-live="polite"></div></div>';
    function paint() {
      var x = D.types[t], bad = N.filter(function (q, i) { return fl[i]; });
      pressed($$('.cvl-ty button', host), function (b) { return +b.dataset.i === t; }); pressed($$('.cvl-fl button', host), function (b) { return fl[+b.dataset.i]; });
      var L = d + (d === 1 ? ' day' : ' days'); $('.cvl-lbl b', host).textContent = L; $('input', host).value = d; $('input', host).setAttribute('aria-valuetext', L);
      var left = x.days - d;
      $('.cvl-r', host).innerHTML = bad.length ? verdict('critical', '<b>Change it now.</b> ' + bad.join(' + ') + ': it no longer protects the site. The date no longer matters.')
        : left <= 0 ? verdict('critical', '<b>Change it now.</b> ' + esc(x.label) + ': every ' + x.days + ' days at the latest.') : verdict('normal', '<b>Leave it alone.</b> Clean, dry, stuck down. Due in ' + left + (left === 1 ? ' day' : ' days') + '. Look at it every shift.');
    }
    each(host, '.cvl-ty button', function (b) { t = +b.dataset.i; paint(); });
    each(host, '.cvl-fl button', function (b) { fl[+b.dataset.i] = !fl[+b.dataset.i]; paint(); });
    each(host, '.cvl-pm', function (b) { d = clamp(d + +b.dataset.d, 0, 10); paint(); });
    $('input', host).addEventListener('input', function () { d = +this.value; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 6) scrub trainer */
  function Scrub(host, data) {
    var D = data.clscrub, st = 'idle', t0 = 0, scr = 0, dry = 0, tm = null, g = '';
    for (var k = 0; k < 18; k++) { var a = k * 2.399, r = 9 + 9.5 * Math.sqrt(k); g += '<g class="cvl-gm" data-k="' + k + '" transform="translate(' + (110 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1) + ') scale(.62)"><circle r="6"/><path d="M0 -6V-10M0 6V10M-6 0H-10M6 0H10"/></g>'; }
    host.classList.add('cvl');
    host.innerHTML = '<div class="card cvl-sc"><h3>Scrub the hub for ' + D.goal + ' seconds</h3><div class="cvl-sg"><svg viewBox="0 0 220 200" class="cvl-svg cvl-hv" role="img" aria-label="Top view of a connector with germs on it"><circle class="cvl-h1" cx="110" cy="100" r="84"/><path class="cvl-th" d="M110 16V30M110 170V184M26 100H40M180 100H194M51 41L61 51M169 159L159 149M51 159L61 149M169 41L159 51"/><circle class="cvl-h2" cx="110" cy="100" r="60"/>' + g + '<circle class="cvl-sheen" cx="110" cy="100" r="60"/><g class="cvl-pad"><rect x="66" y="66" width="88" height="68" rx="12"/><text x="110" y="106" text-anchor="middle">alcohol</text></g></svg>' +
      '<div class="cvl-sr"><p class="cvl-say" aria-live="polite"></p><button type="button" class="btn cvl-sb"></button></div></div><p class="fine">' + D.note + '</p></div>';
    var btn = $('.cvl-sb', host), say = $('.cvl-say', host), box = $('.cvl-sc', host);
    function germs(sec) { var n = clamp(Math.round(18 * (1 - sec / D.goal)), 0, 18); $$('.cvl-gm', host).forEach(function (x) { x.style.opacity = +x.dataset.k < n ? 1 : 0; }); }
    function set(s) { st = s; box.setAttribute('data-s', s); }
    function idle() { set('idle'); germs(0); say.innerHTML = '<b>No clock. Count in your head.</b> Rub hard, twist, top and sides. Stop when you think it is enough.'; btn.innerHTML = icon('scrub') + 'Start'; }
    function stopScrub() { clearInterval(tm); scr = Math.min((Date.now() - t0) / 1000, D.max); set('dry'); germs(scr); t0 = Date.now(); say.innerHTML = '<b>Now let it air dry.</b> Don’t blow, don’t fan. Tap when it is ready.'; btn.innerHTML = icon('syringe') + 'Connect now'; }
    btn.addEventListener('click', function () {
      if (st === 'idle') { set('scrub'); t0 = Date.now(); btn.innerHTML = icon('check') + 'Stop scrubbing'; say.innerHTML = '<b>Scrubbing…</b> keep counting.'; tm = setInterval(function () { var s = (Date.now() - t0) / 1000; germs(s); if (s >= D.max) stopScrub(); }, 150); }
      else if (st === 'scrub') stopScrub();
      else if (st === 'dry') {
        dry = (Date.now() - t0) / 1000; set('end');
        var ok = scr >= D.goal, T = D.texts;
        say.innerHTML = '<span class="cvl-tm"><b>' + scr.toFixed(1) + ' s</b> scrub</span><span class="cvl-tm"><b>' + (dry > 99 ? '99+' : dry.toFixed(1)) + ' s</b> dry</span>' + verdict(scr < D.min ? 'critical' : ok ? 'normal' : 'moderate', scr < D.min ? T.short : ok ? T.good : T.min) + verdict(dry < D.dry ? 'critical' : 'normal', dry < D.dry ? T.wet : T.ready);
        btn.innerHTML = icon('refresh') + 'Try again';
      } else idle();
    });
    idle();
  }

  /* ------------------------------------------------------------ 7) tubing table */
  function Tube(host, data) {
    var D = data.cltube, n = D.cols.length;
    host.classList.add('cvl');
    host.innerHTML = '<div class="card"><h3>When does it get changed?</h3><div class="cvl-tt2" role="group" aria-label="Tubing"><div class="cvl-tr cvl-hd"><span></span>' + D.cols.map(function (c) { return '<b>' + esc(c) + '</b>'; }).join('') + '</div>' + D.rows.map(function (r, i) {
      var to = r.to == null ? r.from : r.to;
      return '<button type="button" class="cvl-tr" data-i="' + i + '" aria-pressed="false"><span>' + icon(r.icon) + esc(r.label) + '</span><em style="grid-column:' + (r.from + 2) + '/' + (to + 3) + '"' + (to > r.from ? ' class="w"' : '') + '><span class="sr-only">' + esc(D.cols[r.from] + (to > r.from ? ' to ' + D.cols[to] : '')) + '</span></em></button>';
    }).join('') + '</div><p class="cvl-tx cvl-tbx" aria-live="polite"></p>' + (D.note ? '<p class="fine">' + D.note + '</p>' : '') + '</div>';
    host.style.setProperty('--n', n);
    function show(i) { pressed($$('button.cvl-tr', host), function (b) { return +b.dataset.i === i; }); $('.cvl-tbx', host).innerHTML = '<b>' + esc(D.rows[i].label) + ':</b> ' + D.rows[i].text; }
    each(host, 'button.cvl-tr', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 8) clamp or disconnect first? */
  function Flush(host, data) {
    var D = data.clflush, t = 0, ch = null;
    host.classList.add('cvl');
    host.innerHTML = '<div class="card"><h3>Flush is in. What comes first?</h3><p class="cvl-q">1. Your connector (read the package)</p><div class="cvl-3 cvl-ty" role="group" aria-label="Connector type">' + D.types.map(function (x, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(x.label) + '</button>'; }).join('') + '</div><div class="cvl-fp"></div>' +
      '<p class="cvl-q">2. Your move</p><div class="cvl-seg cvl-mv" role="group" aria-label="First move"><button type="button" class="chip-b" data-m="clamp">Clamp first</button><button type="button" class="chip-b" data-m="off">Syringe off first</button></div><div class="cvl-r" aria-live="polite"></div><p class="fine">' + D.note + '</p></div>';
    function paint() {
      var x = D.types[t], ok = ch && (x.order === 'any' || x.order === ch), back = ch && !ok;
      pressed($$('.cvl-ty button', host), function (b) { return +b.dataset.i === t; }); pressed($$('.cvl-mv button', host), function (b) { return b.dataset.m === ch; });
      var dx = ch === 'off' ? 22 : 0, cl = ch === 'clamp';
      $('.cvl-fp', host).innerHTML = '<svg class="cvl-svg cvl-fs" viewBox="0 -4 352 96" role="img" aria-label="Syringe, connector, clamp and catheter tip in the vein">' +
        '<path class="cvl-ves" d="M236 14H352V74H236Z"/><path class="cvl-tb" d="M124 44H330"/>' + (back ? '<path class="cvl-bk" d="M330 44H250"/>' : '') + '<g transform="translate(' + -dx + ' 0)"><rect class="cvl-sy" x="26" y="31" width="66" height="26" rx="5"/><path class="cvl-pl" d="M26 44H24M24 32V56M92 44H100"/><text class="cvl-s" x="59" y="48.5" text-anchor="middle">saline</text></g><rect class="cvl-cn" x="102" y="33" width="26" height="22" rx="5"/>' +
        '<g class="cvl-cp' + (cl ? ' on' : '') + '"><rect x="172" y="' + (cl ? 30 : 24) + '" width="20" height="' + (cl ? 28 : 40) + '" rx="5"/></g><text class="cvl-s" x="115" y="74" text-anchor="middle">connector</text><text class="cvl-s" x="182" y="82" text-anchor="middle">' + (cl ? 'clamped' : 'open') + '</text><text class="cvl-s cvl-wh" x="344" y="68" text-anchor="end">vein</text></svg>';
      $('.cvl-r', host).innerHTML = !ch ? '' : verdict(ok ? 'normal' : 'critical', ok ? x.right : x.wrong);
    }
    each(host, '.cvl-ty button', function (b) { t = +b.dataset.i; ch = null; paint(); });
    each(host, '.cvl-mv button', function (b) { ch = b.dataset.m; paint(); });
    paint();
  }

  /* ------------------------------------------------------------ 9) troubleshooting lab */
  function Trouble(host, data) {
    var D = data.cltrouble, ord = D.items.map(function (x) { return shuffle(x.options.map(function (o, n) { return n; })); }), sol = {}, bad = {}, cur = 0;
    host.classList.add('cvl');
    host.innerHTML = '<div class="card"><div class="cvl-pg" role="group" aria-label="Problems">' + D.items.map(function (x, i) { return '<button type="button" class="cvl-pb" data-i="' + i + '" style="' + sevVars(x.sev) + '">' + icon(x.icon) + '<span>' + esc(x.label) + '</span></button>'; }).join('') + '</div><p class="cvl-sol"></p><div class="cvl-tb0"></div></div>';
    function paint(msg) {
      var x = D.items[cur], done = sol[cur], n = Object.keys(sol).length;
      $$('.cvl-pb', host).forEach(function (b) { b.classList.toggle('ok', !!sol[b.dataset.i]); });
      pressed($$('.cvl-pb', host), function (b) { return +b.dataset.i === cur; });
      $('.cvl-sol', host).textContent = n + ' of ' + D.items.length + ' solved';
      $('.cvl-tb0', host).innerHTML = '<p class="cvl-cue">' + x.cue + '</p><p class="cvl-q">What do you do first?</p><div class="cvl-ops">' + ord[cur].map(function (k) {
        var o = x.options[k], no = (bad[cur] || {})[k];
        return '<button type="button" class="cvl-o' + (done && o.ok ? ' yes' : no ? ' no' : '') + '" data-n="' + k + '"' + (done || no ? ' disabled' : '') + '>' + esc(o.text) + '</button>';
      }).join('') + '</div><div class="cvl-fb" aria-live="polite">' + (done ? verdict('normal', x.options.filter(function (o) { return o.ok; })[0].why) + '<p class="cvl-q">Then</p><ul class="cvl-th2">' + x.then.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' + (n < D.items.length ? '<button type="button" class="btn btn-ghost cvl-nx">Next problem' + icon('right') + '</button>' : '') : msg ? verdict('critical', msg) : '') + '</div>';
      each(host, '.cvl-o', function (b) {
        var k = +b.dataset.n, o = x.options[k];
        if (o.ok) { sol[cur] = 1; paint(); } else { (bad[cur] = bad[cur] || {})[k] = 1; paint(o.why); }
        var nx = $('.cvl-nx', host) || $('.cvl-o:not(:disabled)', host); if (nx) nx.focus({ preventScroll: true });
      });
      each(host, '.cvl-nx', function () { do { cur = (cur + 1) % D.items.length; } while (sol[cur]); paint(); $('.cvl-pb[data-i="' + cur + '"]', host).focus({ preventScroll: true }); });
    }
    each(host, '.cvl-pb', function (b) { cur = +b.dataset.i; paint(); });
    paint();
  }

  S.register('clmap', Map_, 'clmap');
  S.register('cllumen', Lumen, 'cllumen');
  S.register('clgerm', Germ, 'clgerm');
  S.register('cldress', Dress, 'cldress');
  S.register('cldue', Due, 'cldue');
  S.register('clscrub', Scrub, 'clscrub');
  S.register('cltube', Tube, 'cltube');
  S.register('clflush', Flush, 'clflush');
  S.register('cltrouble', Trouble, 'cltrouble');
})();
