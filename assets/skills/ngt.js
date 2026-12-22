/*!
 * NgtUI — add-on components for ShockUI (assets/shock/shock.js) used by the skill page modules/skills/ng-tube-feeding.html.
 * Pure vanilla JS, no dependencies, offline. Load after shock.js; styles in ngt.css. All drawings are original.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   ngtubes   { tubes:[{id:'salem'|'small'|'og'|'nj'|'peg'|'pegj', label, size, fr (number, drawn to scale), use (html), suction (html), watch (html)}] }
 *   ngvent    { title, states:[{id:'up'|'down'|'clamp'|'fluid', label, sev, text (html)}], note (html) }
 *   ngmeasure { title, points:[label x3], done (html), sliderLabel, start, min, max, note (html) }   drag nose, earlobe, xiphoid; then the two lengths
 *   ngpass    { steps:[{ask, cue? (html), fig (picture id when the step opens), options:[{text, ok?, why (html), fig? (picture id), pull?: true}] (shuffled)}],
 *               labels:{pull}, done (html) }
 *               picture ids: out, up, nose, throat, chin, lung, lungbad, food, stomach, coil, fixed.  pull = tube in the wrong place: learner must pull back first
 *   ngxray    { films:[{id:'good'|'lung'|'coil'|'high'|'post', ok: bool, yes (html), name, look (html)}], labels:{ok, no}, done (html), note (html) }
 *   ngbed     { zones:[{to (deg, inclusive), sev, text (html)}], start }
 *   ngdecide  { title, a:{label, icon}, b:{label, icon}, items:[{cue (html), ans:'a'|'b', why (html)}], done (html) }   quick two-button calls
 *   ngcalc    { title, vol:[min,max,step,start], hrs:[min,max,start], cap (mL/h), capText (html), note (html) }
 *   nghang    { title, max (h), rows:[{label, from, to? (h), text}], note (html) }
 *   ngrefeed  { title, states:[{id:'starve'|'feed'|'plan', label, sev, levels:[p,k,mg] (0..1), text (html)}], note (html) }
 *   ngtabs    { tabs:[{label, icon, show:[component names as listed in the section]}] }   put it FIRST in a section: shows its neighbours one tab at a time
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('NgtUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, clamp = U.clamp, sevVars = U.sevVars, icon = S.icon;
  U.addIcons({
    ngtube: '<path d="M7 2c0 5 5 3 5 8v5"/><path d="M12 15c-5 0-6 6-1 6h5c3 0 3-5 0-6z"/>',
    ngbag: '<path d="M7 3h10v10a5 5 0 0 1-10 0zM12 18v4"/><path d="M7 9h10"/>',
    ngplug: '<path d="M9 2v7M15 2v7M6 9h12v4a6 6 0 0 1-12 0zM12 19v3"/><path d="M9 14h6"/>',
    ngnose: '<path d="M13 3c0 5-7 8-6 13 1 3 4 2 6 3 2-1 4 0 4-3"/><path d="M10 19v3"/>',
    ngpeg: '<circle cx="12" cy="12" r="4"/><path d="M3 12h5M16 12h5M12 3v5"/>',
    ngloo: '<path d="M6 3h4v8H6zM5 11h14c0 5-3 7-6 7v3H9v-3"/>',
    ngfilm: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 6v12M8 9h8M7 13h10"/>',
    ngvomit: '<circle cx="12" cy="8" r="5"/><path d="M12 11v4M9 18l-2 3M12 18v3M15 18l2 3"/>'
  });
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function verdict(sev, html) { return '<div class="ngt-v" style="' + sevVars(sev) + '">' + icon(sev === 'normal' ? 'check' : 'warn') + '<span>' + html + '</span></div>'; }
  function each(host, sel, fn) { $$(sel, host).forEach(function (b) { b.addEventListener('click', function () { fn(b); }); }); }
  function p(cls, d) { return '<path class="' + cls + '" d="' + d + '"/>'; }

  /* ------------------------------------------------------------ 1) which tube: front view */
  var NOSE = 'M152 62C152 50 160 52 160 66V196', IN = 'C161 216 176 224 190 238', JEJ = 'C200 262 174 270 154 262C126 252 116 266 118 284C120 306 150 306 172 298C200 288 222 296 214 314';
  var RT = {
    salem: { d: NOSE + IN, out: 'M152 62C136 68 118 74 112 98L98 150', tip: [190, 238], blue: 1 },
    small: { d: NOSE + IN, out: 'M152 62C136 68 118 74 112 98L98 150', tip: [190, 238], thin: 1 },
    og: { d: 'M160 80V196' + IN, out: 'M160 80C140 84 122 88 114 106L98 150', tip: [190, 238] },
    nj: { d: NOSE + 'C161 216 176 224 188 236' + JEJ, out: 'M152 62C136 68 118 74 112 98L98 150', tip: [214, 314], thin: 1 },
    peg: { d: 'M214 232L206 232', out: 'M214 232C246 234 270 250 280 286', tip: [204, 232], peg: 1 },
    pegj: { d: 'M214 232C204 232 200 236 196 242' + JEJ, out: 'M214 232C246 234 270 250 280 286', tip: [214, 314], peg: 1, thin: 1 }
  };
  function torso() {
    return '<path class="ngt-skin" d="M140 88V110C120 122 84 122 64 134C46 146 44 190 42 236L38 340H284L280 236C278 190 274 146 256 134C236 122 200 122 180 110V88Z"/>' +
      '<ellipse class="ngt-skin" cx="160" cy="54" rx="32" ry="42"/><path class="ngt-hair" d="M127 52C122 0 198 0 193 52C188 28 174 26 160 26S132 28 127 52Z"/>' +
      '<path class="ngt-face" d="M146 46h6M168 46h6M160 48v12M152 62h16"/><path class="ngt-mouth" d="M150 78C156 84 164 84 170 78"/>' +
      '<path class="ngt-lung" d="M146 134C120 134 94 164 90 214C102 222 132 220 146 208ZM174 134C200 134 226 156 232 196C218 194 196 194 174 190Z"/>' +
      '<path class="ngt-eso" d="M160 84V204"/>' +
      '<path class="ngt-gut" d="M154 260C126 250 114 264 116 284C118 308 150 308 172 300C200 290 224 296 214 316"/>' +
      '<path class="ngt-sto" d="M156 200C160 206 164 204 168 200C176 190 208 180 224 200C242 226 226 262 196 270C178 274 162 272 150 268V252C164 256 176 250 176 238C176 226 156 220 156 200Z"/>';
  }
  function lumen(t, blue) {
    var r = t.fr * 1.45;
    return '<svg class="ngt-fr" viewBox="0 0 64 64" role="img" aria-label="Cut end of the tube, about ' + t.fr + ' French"><circle class="ngt-fo" cx="32" cy="32" r="' + r + '"/>' +
      (blue ? '<circle class="ngt-fi" cx="29" cy="34" r="' + (r * .58) + '"/><circle class="ngt-fb" cx="' + (32 + r * .55) + '" cy="' + (32 - r * .5) + '" r="' + (r * .2) + '"/>' : '<circle class="ngt-fi" cx="32" cy="32" r="' + (r * .68) + '"/>') + '</svg>';
  }
  function Tubes(host, data) {
    var D = data.ngtubes;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><div class="ngt-6" role="group" aria-label="Tubes">' + D.tubes.map(function (t, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(t.label) + '</button>'; }).join('') + '</div>' +
      '<div class="ngt-two ngt-tb"><svg class="ngt-svg" viewBox="30 4 262 326" role="img" aria-label="Front view of the body with the tube in place">' + torso() + '<g class="ngt-r"></g></svg><div class="ngt-det" aria-live="polite"></div></div></div>';
    function show(i) {
      var t = D.tubes[i], r = RT[t.id];
      pressed($$('.ngt-6 button', host), function (b) { return +b.dataset.i === i; });
      $('.ngt-r', host).innerHTML = p('ngt-ln' + (r.thin ? ' thin' : ''), r.d) + p('ngt-ln out' + (r.thin && !r.peg ? ' thin' : ''), r.out) + (r.blue ? p('ngt-blue', 'M110 104C96 96 92 82 102 70') + '<circle class="ngt-bend" cx="102" cy="68" r="5"/>' : '') +
        (r.peg ? '<rect class="ngt-bump" x="214" y="219" width="7" height="26" rx="3"/>' : '') +
        '<circle class="ngt-tip" cx="' + r.tip[0] + '" cy="' + r.tip[1] + '" r="6"/>';
      $('.ngt-det', host).innerHTML = '<div class="ngt-sz">' + lumen(t, r.blue) + '<h3>' + esc(t.label) + '<small>' + esc(t.size) + '</small></h3></div><dl class="ngt-dl"><dt>For</dt><dd>' + t.use + '</dd><dt>Suction</dt><dd>' + t.suction + '</dd><dt>Watch</dt><dd>' + t.watch + '</dd></dl>';
    }
    each(host, '.ngt-6 button', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 2) the blue air vent */
  function Vent(host, data) {
    var D = data.ngvent;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-two"><div class="ngt-vf"></div><div><div class="ngt-22" role="group" aria-label="Blue tail">' + D.states.map(function (s, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(s.label) + '</button>'; }).join('') + '</div><div class="ngt-vt" aria-live="polite"></div><p class="fine">' + D.note + '</p></div></div></div>';
    function show(i) {
      var s = D.states[i], id = s.id, bad = id !== 'up', down = id === 'down';
      pressed($$('.ngt-22 button', host), function (b) { return +b.dataset.i === i; });
      var tail = down ? 'M226 48C262 50 270 90 268 140' : 'M226 48C250 48 262 40 262 16';
      var k = '<path class="ngt-wall" d="M96 74C60 70 34 92 36 124C38 158 84 164 130 160C152 158 160 142 150 122C142 104 128 78 96 74Z"/><path class="ngt-juice" d="M40 124H151C158 142 152 157 130 159C84 163 42 156 40 124Z"/>' +
        p('ngt-big', 'M104 138V60C104 48 116 44 130 44H214') + p('ngt-big2', 'M104 138V60C104 48 116 44 130 44H214') + p('ngt-big', 'M214 52C222 62 222 84 222 104') + '<path class="ngt-can" d="M202 104H242V158H202Z"/><path class="ngt-juice" d="M204 134H240V156H204Z"/>' +
        p('ngt-vb', 'M110 130V62C110 54 118 50 130 50H214C220 50 222 48 226 48') + p('ngt-vb big', tail) +
        (id === 'up' ? p('ngt-air', 'M262 -2V12M256 6L262 13L268 6') + p('ngt-air', 'M112 128V142M106 136L112 143L118 136') + '<circle class="ngt-bub" cx="118" cy="134" r="3"/><circle class="ngt-bub b2" cx="126" cy="130" r="4"/>' : '') +
        (down ? p('ngt-leak', tail) + '<path class="ngt-drop" d="M268 146C262 156 264 162 268 162S274 156 268 146Z"/>' : '') +
        (id === 'clamp' ? '<rect class="ngt-cl" x="248" y="22" width="28" height="11" rx="3"/>' : '') + (id === 'fluid' ? p('ngt-leak', 'M262 18C262 40 250 48 226 48H130C118 50 110 54 110 64V130') : '') +
        (id === 'clamp' || id === 'fluid' ? '<path class="ngt-suck" d="M60 76C80 84 96 104 99 132C110 108 124 92 140 104"/>' : '') +
        '<text x="222" y="174" text-anchor="middle">suction</text><text x="92" y="176" text-anchor="middle">stomach</text><path class="ngt-lev" d="M20 74H190"/>';
      $('.ngt-vf', host).innerHTML = '<svg class="ngt-svg" viewBox="10 -6 280 186" role="img" aria-label="Stomach, tube and suction canister. Blue tail: ' + esc(s.label) + '">' + k + '</svg>';
      $('.ngt-vt', host).innerHTML = verdict(bad ? s.sev : 'normal', s.text);
    }
    each(host, '.ngt-22 button', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 3) measuring lab */
  function conex(n) { return Math.round(n * 0.38696 + 30.37 + 6); }
  var MP = [[66, 84], [148, 82], [128, 252]];
  function Measure(host, data) {
    var D = data.ngmeasure, at = 0, pos = MP[0].slice(), drag = false;
    host.classList.add('ngt');
    var fig = '<path class="ngt-skin" d="M128 128L124 150C96 158 74 176 66 208L58 300H262L252 204C246 176 222 160 196 152L190 118Z"/>' +
      '<path class="ngt-skin" d="M146 12C104 8 84 32 84 54C82 64 70 76 64 86C64 92 72 92 76 92L74 102L78 106L75 112C74 126 88 132 106 128C116 140 130 142 136 142L194 134C210 112 220 76 206 44C196 22 172 12 146 12Z"/>' +
      '<path class="ngt-hair" d="M96 30C110 2 188 -4 208 40C222 78 212 112 196 128C186 118 180 104 172 96C174 74 158 58 148 60C132 58 110 50 96 30Z"/>' +
      '<path class="ngt-ear" d="M150 62C164 58 166 76 156 80C156 86 148 88 146 82Z"/><path class="ngt-face" d="M92 58h10"/>' +
      '<path class="ngt-ribs" d="M128 176V240M128 184C108 184 92 194 86 208M128 200C108 200 92 212 86 226M128 216C112 218 98 228 92 242M128 184C150 184 170 194 176 208M128 200C150 200 168 212 176 226M128 216C146 218 162 228 168 242"/><path class="ngt-xi" d="M122 238H134L128 254Z"/>';
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-two"><div><svg class="ngt-svg ngt-ms" viewBox="40 0 240 292" role="img" aria-label="Head from the side and chest. Drag the tube from nose to earlobe to the end of the breastbone.">' + fig + '<g class="ngt-tp"></g></svg>' +
      '<div class="ngt-row"><button type="button" class="btn ngt-nxp"></button><button type="button" class="btn btn-ghost ngt-rs">' + icon('refresh') + 'Again</button></div></div>' +
      '<div><p class="ngt-say" aria-live="polite"></p><label class="ngt-sl"><span>' + esc(D.sliderLabel) + ' <b class="ngt-nx"></b></span><input type="range" class="rng-neu" min="' + D.min + '" max="' + D.max + '" step="1" value="' + D.start + '"></label><div class="ngt-bars" aria-live="polite"></div><p class="fine">' + D.note + '</p></div></div></div>';
    var svg = $('.ngt-ms', host), inp = $('input', host);
    function line() {
      var pts = MP.slice(0, at + 1); if (at < 2) pts.push(pos);
      $('.ngt-tp', host).innerHTML = MP.map(function (m, i) { return '<circle class="ngt-tg' + (i <= at ? ' hit' : i === at + 1 ? ' nxt' : '') + '" cx="' + m[0] + '" cy="' + m[1] + '" r="' + (i === at + 1 ? 13 : 7) + '"/>'; }).join('') +
        '<polyline class="ngt-pl" points="' + pts.map(function (q) { return q.join(','); }).join(' ') + '"/>' +
        MP.map(function (m, i) { return '<text x="' + (m[0] + [-4, 16, 14][i]) + '" y="' + (m[1] + [-14, 6, 18][i]) + '" text-anchor="' + (i ? 'start' : 'middle') + '">' + esc(D.points[i]) + '</text>'; }).join('') +
        (at < 2 ? '<g class="ngt-hd" transform="translate(' + pos.join(' ') + ')"><circle class="ngt-hit" r="30"/><circle class="ngt-hc" r="12"/><path d="M-5 0H5M0 -5V5"/></g>' : '');
      $('.ngt-say', host).innerHTML = at < 2 ? '<b>' + (at + 1) + '.</b> Drag the blue tube end to the <b>' + esc(D.points[at + 1].toLowerCase()) + '</b>.' : D.done;
      $('.ngt-nxp', host).innerHTML = at < 2 ? 'Go to ' + esc(D.points[at + 1].toLowerCase()) : icon('check') + 'Measured';
      $('.ngt-nxp', host).disabled = at >= 2;
    }
    function reach() { at += 1; pos = MP[at].slice(); line(); }
    function xy(e) { var m = svg.getScreenCTM().inverse(), q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; q = q.matrixTransform(m); return [clamp(q.x, 46, 274), clamp(q.y, 6, 286)]; }
    svg.addEventListener('pointerdown', function (e) { if (at < 2 && e.target.closest('.ngt-hd')) { drag = true; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* pointer already gone */ } e.preventDefault(); } });
    svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      pos = xy(e); var t = MP[at + 1];
      if (Math.hypot(pos[0] - t[0], pos[1] - t[1]) < 17) { reach(); if (at >= 2) drag = false; } else line();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { if (drag) { drag = false; pos = MP[at].slice(); line(); } }); });
    $('.ngt-nxp', host).addEventListener('click', reach);
    $('.ngt-rs', host).addEventListener('click', function () { at = 0; pos = MP[0].slice(); line(); });
    function bars() {
      var n = +inp.value, c = conex(n), d = c - n;
      $('.ngt-nx', host).textContent = n + ' cm';
      $('.ngt-bars', host).innerHTML = [['Old way: nose, ear, xiphoid', n, '#868e96'], ['Newer formula (CoNEX)', c, '#1565c0']].map(function (q) { return '<div class="ngt-b"><span>' + q[0] + '</span><i><em style="width:' + (q[1] / 75 * 100) + '%;background:' + q[2] + '"></em></i><b>' + q[1] + ' cm</b></div>'; }).join('') +
        '<p class="ngt-df">' + (d > 0 ? '<b>' + d + ' cm deeper.</b> At the old mark the tip or side holes may still sit in the esophagus.' : d < 0 ? '<b>' + (-d) + ' cm less.</b> In a long body the old way can go too deep and coil.' : '<b>Same length.</b>') + '</p>';
    }
    inp.addEventListener('input', bars);
    line(); bars();
  }

  /* ------------------------------------------------------------ 4) pass it: side view */
  var PATHS = {
    out: 'M22 96L62 111', up: 'M22 126L68 112C84 92 98 76 108 70', nose: 'M22 116L68 113H112', throat: 'M22 116L68 113H128C146 114 154 126 156 150V166',
    lung: 'M22 116L68 113H128C146 114 154 126 155 150C155 172 140 180 138 204V262C134 284 116 296 104 318',
    food: 'M22 116L68 113H128C146 114 154 126 156 150C158 176 172 186 172 206V244',
    stomach: 'M22 116L68 113H128C146 114 154 126 156 150C158 176 172 186 172 206V286C174 304 196 308 214 326',
    coil: 'M22 116L68 113H128C146 114 156 126 157 148C158 164 146 166 142 152C138 140 120 138 104 140'
  };
  function sideView(f) {
    var chin = f === 'chin' || f === 'food' || f === 'stomach' || f === 'fixed', bad = f === 'lung' || f === 'lungbad';
    var d = PATHS[f] || (f === 'fixed' ? PATHS.stomach : f === 'chin' ? PATHS.throat : PATHS.lung);
    var k = '<path class="ngt-skin" d="M156 22C108 18 84 44 82 72C80 84 66 98 58 108C56 116 64 117 71 117L69 126C62 129 63 135 69 137C63 142 66 149 71 151C68 168 82 178 106 176C114 180 116 188 114 202C96 216 56 226 44 250L38 372H284L276 250C268 228 240 218 230 206L228 178C250 150 260 112 248 72C238 40 202 24 156 22Z"/>' +
      '<path class="ngt-cav" d="M68 112C76 78 110 70 140 86C156 96 164 120 164 148C164 168 158 186 150 190C142 184 146 160 142 146C134 126 116 120 68 117Z"/>' +
      '<path class="ngt-turb" d="M88 94C104 88 120 90 132 98M84 104C102 100 118 102 132 108"/>' +
      '<path class="ngt-cav" d="M70 128C92 124 122 126 142 144L142 156C120 140 94 140 70 138Z"/><path class="ngt-ton" d="M76 140C96 134 126 142 136 162C138 172 128 178 118 174C100 176 84 160 76 140Z"/>' +
      '<path class="ngt-cav" d="M142 146H164C166 170 180 184 180 204H164C156 196 150 200 146 206H130C130 188 144 176 142 146Z"/>' +
      '<path class="ngt-lungs" d="M132 262C96 262 66 296 62 348C86 360 128 352 140 330ZM146 262C160 268 160 300 158 326L144 330Z"/>' +
      '<path class="ngt-tra" d="M138 204V268"/><path class="ngt-esb" d="M172 204V288"/>' +
      '<path class="ngt-sto" d="M166 286H180C200 278 250 286 252 320C254 354 206 364 172 356C158 350 164 338 180 334C188 322 168 306 166 286Z"/>' +
      '<path class="ngt-epi" d="' + (chin ? 'M128 190C138 190 148 194 154 200' : 'M128 190C130 180 136 174 142 172') + '"/>' +
      '<text x="122" y="240" text-anchor="end">windpipe</text><text x="184" y="240">food pipe</text><text class="ngt-w" x="98" y="338" text-anchor="middle">lung</text><text class="ngt-w" x="208" y="347" text-anchor="middle">stomach</text>' +
      p('ngt-ps' + (bad ? ' bad' : ''), d) + (f === 'fixed' ? '<rect class="ngt-tape" x="50" y="106" width="26" height="13" rx="3" transform="rotate(-6 62 112)"/>' : '') +
      (bad ? '<g class="ngt-cough"><path d="M54 142L34 148M54 134L30 132M56 150L40 162"/></g>' : '') + (f === 'up' ? '<path class="ngt-nb" d="M70 118C66 126 67 131 70 131S75 126 70 118Z"/>' : '');
    return '<svg class="ngt-svg ngt-side" viewBox="14 14 276 350" role="img" aria-label="Side view of nose, throat, windpipe, food pipe, lung and stomach with the tube">' + k + '</svg>';
  }
  function Pass(host, data) {
    var D = data.ngpass, i, ord, bad, first;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card ngt-two"><div class="ngt-pf"></div><div class="ngt-pb"></div></div>';
    function pic(f, spo2) { $('.ngt-pf', host).innerHTML = sideView(f) + '<p class="ngt-sp' + (spo2 < 92 ? ' low' : '') + '">SpO₂ <b>' + spo2 + '%</b></p>'; }
    function step() {
      var s = D.steps[i]; ord = shuffle(s.options.map(function (o, n) { return n; })); bad = {};
      pic(s.fig, s.fig === 'lungbad' ? 88 : 97); paint();
    }
    function paint(o) {
      var s = D.steps[i], ok = o && o.ok, pull = o && o.pull;
      $('.ngt-pb', host).innerHTML = '<div class="ngt-bar"><span>Step ' + (i + 1) + ' of ' + D.steps.length + '</span><i><em style="width:' + ((i + (ok ? 1 : 0)) / D.steps.length * 100) + '%"></em></i></div>' + (s.cue ? '<p class="ngt-cue">' + s.cue + '</p>' : '') + '<p class="ngt-q" tabindex="-1">' + esc(s.ask) + '</p><div class="ngt-ops">' + ord.map(function (n) {
        var x = s.options[n]; return '<button type="button" class="ngt-o' + (ok && x.ok ? ' yes' : bad[n] ? ' no' : '') + '" data-n="' + n + '"' + (ok || pull || bad[n] ? ' disabled' : '') + '>' + esc(x.text) + '</button>';
      }).join('') + '</div><div aria-live="polite">' + (o ? verdict(ok ? 'normal' : 'critical', o.why) : '') + '</div>' +
        (ok ? '<button type="button" class="btn ngt-go">' + (i < D.steps.length - 1 ? 'Next step' + icon('right') : 'Finish' + icon('check')) + '</button>' : pull ? '<button type="button" class="btn ngt-pull">' + icon('refresh') + esc(D.labels.pull) + '</button>' : '');
      each(host, '.ngt-o', function (b) { var n = +b.dataset.n, x = s.options[n]; if (x.ok) { if (!Object.keys(bad).length) first += 1; } else bad[n] = 1; if (x.fig) pic(x.fig, x.fig === 'lung' ? 88 : 97); paint(x); var f = $('.ngt-go,.ngt-pull', host) || $('.ngt-o:not(:disabled)', host); if (f) f.focus({ preventScroll: true }); });
      each(host, '.ngt-go', function () { i += 1; if (i < D.steps.length) { step(); $('.ngt-q', host).focus({ preventScroll: true }); } else end(); });
      each(host, '.ngt-pull', function () { pic(s.fig, 97); paint(); $('.ngt-q', host).focus({ preventScroll: true }); });
    }
    function end() {
      $('.ngt-pb', host).innerHTML = '<h3 tabindex="-1">' + icon('star') + ' ' + first + ' of ' + D.steps.length + ' right first time</h3>' + verdict('normal', D.done) + '<button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Pass it again</button>';
      $('h3', host).focus({ preventScroll: true }); each(host, '.ngt-ag', start);
    }
    function start() { i = 0; first = 0; step(); }
    start();
  }

  /* ------------------------------------------------------------ 5) X-ray game (schematic films, original) */
  var XP = {
    good: ['M152 0V120C153 180 156 214 163 238C172 258 196 260 212 274C222 284 214 298 198 296', [198, 296]],
    lung: ['M151 0V102C148 120 132 136 120 152C110 164 104 176 101 188', [101, 188]],
    coil: ['M152 0V146C152 174 170 174 170 152V74C170 56 159 56 159 70V104', [159, 104]],
    high: ['M152 0V120C153 180 156 208 162 232L168 250', [168, 250]],
    post: ['M152 0V120C153 180 156 214 163 238C176 262 214 262 206 286C198 304 170 300 146 292C120 284 106 292 108 308C112 328 150 326 172 316', [172, 316]]
  };
  function film(id, open) {
    var k = '<rect class="ngt-xb" width="300" height="340"/><path class="ngt-xbody" d="M96 0C92 30 40 38 24 66L10 340H290L276 66C260 38 208 30 204 0Z"/>' +
      '<path class="ngt-xl" d="M134 52C98 46 54 96 44 190C42 214 42 226 44 232C70 200 122 202 140 224ZM166 52C202 46 246 96 256 190C258 216 258 230 256 238C240 214 214 210 206 212C206 176 176 160 166 150Z"/>' +
      '<path class="ngt-xh" d="M142 140C168 132 206 168 208 214C206 230 172 232 150 232C134 226 132 170 142 140Z"/>' +
      '<path class="ngt-xab" d="M22 246C60 194 122 194 146 230H154C182 206 244 206 278 250L290 340H10Z"/><ellipse class="ngt-xgas" cx="216" cy="256" rx="28" ry="18"/>' +
      '<path class="ngt-xsp" d="M138 0H162V340H138Z"/>' + [20, 50, 80, 110, 140, 170, 200, 230, 260, 290, 320].map(function (y) { return '<path class="ngt-xv" d="M136 ' + y + 'H164"/>'; }).join('') +
      '<path class="ngt-xt" d="M150 0V104M150 104C142 124 124 136 110 150M150 104C158 124 178 134 196 146"/>' +
      [62, 92, 122, 152, 182, 212].map(function (y, i) { var w = 66 + i * 8; return p('ngt-xr', 'M136 ' + (y - 10) + 'C' + (136 - w * .5) + ' ' + (y - 24) + ' ' + (140 - w) + ' ' + (y - 2) + ' ' + (136 - w) + ' ' + (y + 26)) + p('ngt-xr', 'M164 ' + (y - 10) + 'C' + (164 + w * .5) + ' ' + (y - 24) + ' ' + (160 + w) + ' ' + (y - 2) + ' ' + (164 + w) + ' ' + (y + 26)); }).join('') +
      '<path class="ngt-xc" d="M132 44C104 32 66 38 34 62M168 44C196 32 234 38 266 62"/>' +
      p('ngt-xtube', XP[id][0]) + '<text class="ngt-xs" x="14" y="24">R</text><text class="ngt-xs" x="286" y="24" text-anchor="end">L</text>';
    if (open) {
      var t = XP[id][1];
      k += p('ngt-xg', 'M22 246C60 194 122 194 146 230M154 230C182 206 244 206 278 250') + '<circle class="ngt-xca" cx="150" cy="106" r="9"/><circle class="ngt-xtip" cx="' + t[0] + '" cy="' + t[1] + '" r="11"/>' + (id === 'high' ? '<ellipse class="ngt-xtip" cx="160" cy="214" rx="9" ry="18"/><text class="ngt-xx" x="174" y="196">side holes</text>' : '') +
        '<text class="ngt-xx" x="' + (id === 'coil' ? 196 : 166) + '" y="' + (id === 'coil' ? 122 : 104) + '">windpipe splits</text><text class="ngt-xx" x="286" y="' + (id === 'good' || id === 'post' || id === 'high' ? 232 : 226) + '" text-anchor="end">diaphragm</text><text class="ngt-xx" x="' + (t[0] + (id === 'lung' ? -14 : 16)) + '" y="' + (t[1] + 5) + '" text-anchor="' + (id === 'lung' ? 'end' : 'start') + '">tip</text>';
    }
    return '<svg class="ngt-svg ngt-x" viewBox="0 0 300 340" role="img" aria-label="Drawn chest and upper belly X-ray with a tube">' + k + '</svg>';
  }
  function Xray(host, data) {
    var D = data.ngxray, i, score;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><div class="ngt-two"><div class="ngt-xf"></div><div class="ngt-xq"></div></div><p class="fine">' + D.note + '</p></div>';
    function paint(a) {
      var f = D.films[i], done = a != null, ok = a === f.ok;
      $('.ngt-xf', host).innerHTML = film(f.id, done);
      $('.ngt-xq', host).innerHTML = '<div class="ngt-bar"><span>Film ' + (i + 1) + ' of ' + D.films.length + '</span><i><em style="width:' + ((i + (done ? 1 : 0)) / D.films.length * 100) + '%"></em></i></div><p class="ngt-q" tabindex="-1">Follow the white line. Is it in a safe place?</p><div class="ngt-ab"><button type="button" class="ngt-o a' + (done && f.ok ? ' yes' : done && a ? ' no' : '') + '" data-a="1"' + (done ? ' disabled' : '') + '>' + icon('check') + esc(D.labels.ok) + '</button><button type="button" class="ngt-o b' + (done && !f.ok ? ' yes' : done && !a ? ' no' : '') + '" data-a="0"' + (done ? ' disabled' : '') + '>' + icon('x') + esc(D.labels.no) + '</button></div><div aria-live="polite">' +
        (done ? '<p class="ngt-nm">' + esc(f.name) + '</p>' + verdict(ok ? 'normal' : 'critical', (ok ? '<b>Right.</b> ' : '<b>Look again.</b> ') + f.look) : '') + '</div>' + (done ? '<button type="button" class="btn ngt-go">' + (i < D.films.length - 1 ? 'Next film' + icon('right') : 'See score' + icon('star')) + '</button>' : '');
      each(host, '[data-a]', function (b) { var v = b.dataset.a === '1'; if (v === f.ok) score += 1; paint(v); $('.ngt-go', host).focus({ preventScroll: true }); });
      each(host, '.ngt-go', function () { i += 1; if (i < D.films.length) { paint(); $('.ngt-q', host).focus({ preventScroll: true }); } else end(); });
    }
    function end() {
      $('.ngt-xq', host).innerHTML = '<h3 tabindex="-1">' + icon('star') + ' ' + score + ' of ' + D.films.length + '</h3>' + verdict('normal', D.done) + '<button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Look again</button>';
      $('h3', host).focus({ preventScroll: true }); each(host, '.ngt-ag', start);
    }
    function start() { i = 0; score = 0; paint(); }
    start();
  }

  /* ------------------------------------------------------------ 6) head of bed */
  function Bed(host, data) {
    var D = data.ngbed;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card ngt-two"><div class="ngt-bf"></div><div><label class="ngt-sl"><span>Head of bed <b class="ngt-ang"></b></span><input type="range" class="rng-neu" min="0" max="75" step="5" value="' + D.start + '"></label><div class="ngt-bt" aria-live="polite"></div></div></div>';
    var inp = $('input', host);
    function paint() {
      var a = +inp.value, z = D.zones.filter(function (q) { return a <= q.to; })[0], r = a < 30, t = a * Math.PI / 180, nx = 180 - 122 * Math.cos(t) + 52 * Math.sin(t), ny = 146 - 122 * Math.sin(t) - 52 * Math.cos(t);
      $('.ngt-ang', host).textContent = a + '°'; inp.setAttribute('aria-valuetext', a + ' degrees');
      $('.ngt-bf', host).innerHTML = '<svg class="ngt-svg" viewBox="0 -6 330 196" role="img" aria-label="Patient in bed, head raised ' + a + ' degrees">' +
        '<path class="ngt-pole" d="M318 176V6H290"/><path class="ngt-fbag" d="M276 8H304V42C304 54 276 54 276 42Z"/><path class="ngt-ff" d="M279 20H301V42C301 50 279 50 279 42Z"/><rect class="ngt-pump" x="292" y="80" width="32" height="26" rx="4"/>' +
        '<path class="ngt-frame" d="M30 172H300M50 172V184M280 172V184"/><rect class="ngt-mat" x="176" y="142" width="124" height="16" rx="6"/><path class="ngt-leg" d="M180 130H280" /><path class="ngt-foot" d="M280 130V112"/>' +
        '<g transform="rotate(' + a + ' 180 146)"><rect class="ngt-mat" x="22" y="142" width="160" height="16" rx="6"/><path class="ngt-pil" d="M28 142C24 128 74 128 72 142Z"/><path class="ngt-bod" d="M84 140C80 112 100 108 130 110C160 108 184 114 188 140Z"/><path class="ngt-skin" d="M74 122H90V138H74Z"/><circle class="ngt-skin" cx="58" cy="116" r="21"/><path class="ngt-hair" d="M52 96C30 98 34 136 50 136C40 124 42 108 52 96Z"/><path class="ngt-face" d="M60 106h.1M66 98l4 -6"/>' +
        '<path class="ngt-eso2" d="M70 122H118"/><path class="ngt-sto" d="M116 116C134 112 152 118 150 128C146 138 124 138 116 128Z"/>' + (r ? p('ngt-rfx', 'M140 126H74M84 119L73 126L84 133') : '') + p('ngt-ftb in', 'M66 95C74 100 72 112 78 121H122') + '</g>' +
        p('ngt-ftb', 'M' + nx.toFixed(1) + ' ' + ny.toFixed(1) + 'C' + (nx + 30).toFixed(1) + ' ' + (ny - 22).toFixed(1) + ' 230 96 292 94') + '</svg>';
      $('.ngt-bt', host).innerHTML = verdict(z.sev, z.text);
    }
    inp.addEventListener('input', paint); paint();
  }

  /* ------------------------------------------------------------ 7) two-button calls */
  function Decide(host, data) {
    var D = data.ngdecide, i, score;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-dc"></div></div>';
    function paint(a) {
      var x = D.items[i], done = !!a, ok = a === x.ans;
      $('.ngt-dc', host).innerHTML = '<div class="ngt-bar"><span>' + (i + 1) + ' of ' + D.items.length + '</span><i><em style="width:' + ((i + (done ? 1 : 0)) / D.items.length * 100) + '%"></em></i></div><p class="ngt-cue" tabindex="-1">' + x.cue + '</p><div class="ngt-ab">' + ['a', 'b'].map(function (k) {
        return '<button type="button" class="ngt-o ' + k + (done && x.ans === k ? ' yes' : done && a === k ? ' no' : '') + '" data-k="' + k + '"' + (done ? ' disabled' : '') + '>' + icon(D[k].icon) + esc(D[k].label) + '</button>';
      }).join('') + '</div><div class="ngt-fb" aria-live="polite">' + (done ? verdict(ok ? 'normal' : 'critical', (ok ? '<b>Yes.</b> ' : '<b>Not this one.</b> ') + x.why) : '') + '</div>' + (done ? '<button type="button" class="btn ngt-go">' + (i < D.items.length - 1 ? 'Next' + icon('right') : 'See score' + icon('star')) + '</button>' : '');
      each(host, '[data-k]', function (b) { if (b.dataset.k === x.ans) score += 1; paint(b.dataset.k); $('.ngt-go', host).focus({ preventScroll: true }); });
      each(host, '.ngt-go', function () { i += 1; if (i < D.items.length) { paint(); $('.ngt-cue', host).focus({ preventScroll: true }); } else end(); });
    }
    function end() {
      $('.ngt-dc', host).innerHTML = '<p class="ngt-nm" tabindex="-1">' + icon('star') + ' ' + score + ' of ' + D.items.length + '</p>' + verdict('normal', D.done) + '<button type="button" class="btn btn-ghost ngt-ag">' + icon('refresh') + 'Again</button>';
      $('.ngt-nm', host).focus({ preventScroll: true }); each(host, '.ngt-ag', start);
    }
    function start() { i = 0; score = 0; paint(); }
    start();
  }

  /* ------------------------------------------------------------ 8) goal rate + catch-up */
  function Calc(host, data) {
    var D = data.ngcalc, V = D.vol, H = D.hrs;
    function sl(k, label, a, b, st, v) { return '<label class="ngt-sl"><span>' + label + ' <b data-o="' + k + '"></b></span><input type="range" class="rng-neu" data-k="' + k + '" min="' + a + '" max="' + b + '" step="' + st + '" value="' + v + '"></label>'; }
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-cg">' + sl('v', 'Per day', V[0], V[1], V[2], V[3]) + sl('h', 'Hours fed', H[0], H[1], 1, H[2]) + sl('d', 'Given', 0, V[1], 20, D.given) + sl('l', 'Hours left', 1, H[1], 1, D.left) +
      '<div class="ngt-out"><span>Goal rate</span><b data-r="g"></b><small data-r="gs"></small></div><div class="ngt-out" data-r="box"><span>Catch-up rate</span><b data-r="c"></b><small data-r="cs"></small></div></div><p class="ngt-ct" aria-live="polite"></p><p class="fine">' + D.note + '</p></div>';
    function q(k) { return $('input[data-k="' + k + '"]', host); }
    function paint() {
      var v = +q('v').value, h = +q('h').value; q('d').max = v; q('l').max = h;
      var d = +q('d').value, l = +q('l').value, left = v - d, g = v / h, c = left / l, over = c > D.cap;
      function o(k, t) { $('[data-o="' + k + '"]', host).textContent = t; } function r(k, t) { $('[data-r="' + k + '"]', host).textContent = t; }
      var f = function (n) { return n.toLocaleString('en-US'); };
      o('v', f(v) + ' mL'); o('h', h + ' h'); o('d', f(d) + ' mL'); o('l', l + ' h');
      r('g', Math.round(g) + ' mL/h'); r('gs', f(v) + ' ÷ ' + h);
      r('c', left ? Math.round(c) + ' mL/h' : 'Done'); r('cs', left ? f(left) + ' left ÷ ' + l : 'nothing left to give');
      $('[data-r="box"]', host).classList.toggle('hi', over);
      $('.ngt-ct', host).innerHTML = !left ? '<b>Goal met.</b>' : over ? D.capText.replace('{give}', f(D.cap * l)).replace('{left}', f(left)) : c < g - .5 ? '<b>Ahead.</b> Do not speed up. At the goal rate you reach the day’s volume early: ask if you stop there.' : c <= g + .5 ? '<b>On track.</b> Keep the goal rate.' : '<b>Behind.</b> Speed up only if your order or protocol allows catch-up.';
    }
    $$('input', host).forEach(function (n) { n.addEventListener('input', paint); });
    paint();
  }

  /* ------------------------------------------------------------ 9) hang time bars */
  function Hang(host, data) {
    var D = data.nghang;
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-hg">' + D.rows.map(function (r) {
      var to = r.to || r.from;
      return '<div><span><b>' + esc(r.label) + '</b><small>' + esc(r.text) + '</small></span><i><em style="width:' + (to / D.max * 100) + '%"' + (r.to ? ' class="f" ' : '') + '></em>' + (r.to ? '<em style="width:' + (r.from / D.max * 100) + '%"></em>' : '') + '</i><strong>' + r.from + (r.to ? '–' + r.to : '') + ' h</strong></div>';
    }).join('') + '</div><p class="fine">' + D.note + '</p></div>';
  }

  /* ------------------------------------------------------------ 10) refeeding: minerals move into the cell */
  function Refeed(host, data) {
    var D = data.ngrefeed, N = [['Phosphate', 'P', '#e8590c'], ['Potassium', 'K', '#7048e8'], ['Magnesium', 'Mg', '#0b7285']];
    host.classList.add('ngt');
    host.innerHTML = '<div class="card"><h3>' + esc(D.title) + '</h3><div class="ngt-3" role="group" aria-label="Moment">' + D.states.map(function (s, i) { return '<button type="button" class="chip-b" data-i="' + i + '">' + esc(s.label) + '</button>'; }).join('') + '</div><div class="ngt-two"><div class="ngt-rf"></div><div class="ngt-rt" aria-live="polite"></div></div><p class="fine">' + D.note + '</p></div>';
    var k = '<rect class="ngt-bld" x="0" y="0" width="150" height="150" rx="14"/><path class="ngt-cel" d="M196 14C240 -2 312 14 316 74C318 132 262 150 210 140C170 130 162 28 196 14Z"/><text x="14" y="24">Blood</text><text x="228" y="34">Cell</text><path class="ngt-door" d="M150 60H176M168 52L178 60L168 68"/>';
    N.forEach(function (n, r) { for (var c = 0; c < 4; c++) k += '<g class="ngt-dot" data-r="' + r + '" data-c="' + c + '" style="--x:' + (24 + c * 32) + 'px;--y:' + (50 + r * 36) + 'px;--tx:' + (202 + c * 26) + 'px;--ty:' + (56 + r * 30) + 'px"><circle r="12" fill="' + n[2] + '"/><text y="4" text-anchor="middle">' + n[1] + '</text></g>'; });
    $('.ngt-rf', host).innerHTML = '<svg class="ngt-svg" viewBox="0 -2 322 154" role="img" aria-label="Phosphate, potassium and magnesium in the blood and in the cell">' + k + '</svg>';
    function show(i) {
      var s = D.states[i];
      pressed($$('.ngt-3 button', host), function (b) { return +b.dataset.i === i; });
      $$('.ngt-dot', host).forEach(function (d) { d.classList.toggle('in', +d.dataset.c >= Math.round(s.levels[+d.dataset.r] * 4)); });
      $('.ngt-door', host).classList.toggle('on', s.id !== 'starve');
      $('.ngt-rt', host).innerHTML = verdict(s.sev, s.text);
    }
    each(host, '.ngt-3 button', function (b) { show(+b.dataset.i); });
    show(0);
  }

  /* ------------------------------------------------------------ 11) tabs for the other components of the section */
  function Tabs(host, data) {
    var D = data.ngtabs;
    host.classList.add('ngt');
    host.innerHTML = '<div class="ngt-tabs" style="--n:' + D.tabs.length + '" role="group" aria-label="Choose">' + D.tabs.map(function (t, i) { return '<button type="button" data-i="' + i + '">' + icon(t.icon) + '<span>' + esc(t.label) + '</span></button>'; }).join('') + '</div>';
    function show(i) {
      pressed($$('button', host), function (b) { return +b.dataset.i === i; });
      $$('[data-shock]', host.parentNode).forEach(function (c) { if (c !== host && c.parentNode === host.parentNode) c.hidden = D.tabs[i].show.indexOf(c.getAttribute('data-shock')) < 0; });
    }
    each(host, 'button', function (b) { show(+b.dataset.i); });
    show(0);
  }

  S.register('ngtabs', Tabs, 'ngtabs');
  S.register('ngtubes', Tubes, 'ngtubes');
  S.register('ngvent', Vent, 'ngvent');
  S.register('ngmeasure', Measure, 'ngmeasure');
  S.register('ngpass', Pass, 'ngpass');
  S.register('ngxray', Xray, 'ngxray');
  S.register('ngbed', Bed, 'ngbed');
  S.register('ngdecide', Decide, 'ngdecide');
  S.register('ngcalc', Calc, 'ngcalc');
  S.register('nghang', Hang, 'nghang');
  S.register('ngrefeed', Refeed, 'ngrefeed');
})();
