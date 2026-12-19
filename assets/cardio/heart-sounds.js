/*!
 * HeartSoundsUI — heart-sound add-ons for ShockUI + LungSoundsUI (assets/pulm/lung-sounds.js: the shared sound engine:
 * one <audio>, players with waveform + moving playhead, credit lines, cards, map, A/B compare, guide, table, quiz buttons).
 * First used by modules/cardiovascular/heart-assessment.html. Pure vanilla JS, no dependencies, offline.
 *
 * HOW A PAGE USES IT
 *   CSS: site.css + shock.css + cardio.css + pulm/lung-sounds.css + THIS pack's heart-sounds.css.
 *   JS: site/curriculum.js, site/site.js, shock/shock.js, pulm/lung-sounds.js, THIS file, the page data file, then
 *   ShockUI.mount(window.SHOCK_DATA). The data file can call HeartSounds.glyph() / HeartSounds.chestSVG() (this file loads first).
 *   Audio: assets/audio/heart-sounds/ (tools/heartsounds/prepare_real.py → <clip>.mp3 + clips.json with S1 / S2 marks).
 *
 * HELPERS (window.HeartSounds)
 *   glyph(key, label)  small one-cycle timing diagram (svg string) for a card (lscards item.fig): S1 and S2 as bars,
 *                      extra sounds as short bars, murmurs as shapes. keys: normal, split-s1, split-s2, s3, s4, click, snap,
 *                      early, late, pan, diamond, ar, rumble, rub.
 *   chestSVG()         flat chest + heart outline for lsmap (views[].svg, with views[].vb '0 0 220 170'); 5 listening spots go
 *                      in the data.
 *
 * COMPONENTS
 *   hstimeline { intro? (html), start? (item key), items:[{key (glyph key), label, group, when (html), means? (html),
 *                clip?, norec? (html), card? (lscards id: "Open its card")}] }
 *                The heartbeat timeline: ECG (P, QRS, T) + carotid pulse + heart sounds on one cardiac cycle. Tap a sound
 *                chip: it is drawn in colour where it falls, with a band through the ECG and pulse; its player (or "No
 *                recording") shows below. While its clip plays, a thin line sweeps the diagram once per beat (placed from the
 *                clip's S1 marks; none with reduced motion).
 *   hssplit    { text? (html), exp (html), insp (html) }   S2 split with breathing: A2 and P2, a Breathe in / out toggle.
 */
(function () {
  'use strict';
  var S = window.ShockUI, LSN = window.LungSounds;
  if (!S || !S.register || !LSN) { if (window.console) console.error('HeartSoundsUI: load shock.js and lung-sounds.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, icon = S.icon;
  var reduced = U.reduced || function () { return false; };

  /* ------------------------------------------------------------ one cardiac cycle: times as fractions (0..1.04) */
  // S1 at 0.12, S2 at 0.47, next S1 at 1.0: systole about 1/3 of the cycle, diastole about 2/3 (resting rate).
  var T = { s1: 0.12, s2: 0.47, s1b: 1.0, end: 1.06 };
  function sx(f, x0, w) { return x0 + f / T.end * w; }
  function bar(x, yb, h, cls, wd) { return '<rect class="' + cls + '" x="' + (x - (wd || 3) / 2).toFixed(1) + '" y="' + (yb - h).toFixed(1) + '" width="' + (wd || 3) + '" height="' + h.toFixed(1) + '" rx="1"/>'; }
  function poly(pts, cls) { return '<path class="' + cls + '" d="M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L') + ' Z"/>'; }
  function zig(x0, x1, yb, h, cls, n) {
    var pts = [[x0, yb]], k, st = (x1 - x0) / n;
    for (k = 0; k < n; k++) pts.push([x0 + st * (k + 0.5), yb - h * (k % 2 ? 0.55 : 1)]);
    pts.push([x1, yb]);
    return poly(pts, cls);
  }
  // draw the sound row for `key`: base sounds (S1, S2) always in grey; the key's own parts in class `hc` (highlight)
  // returns {svg, span:[f0, f1]} (time span to highlight across rows)
  function soundRow(key, x0, w, yb, H, hc) {
    var X = function (f) { return sx(f, x0, w); }, out = '', span = null;
    var big = H * 0.9, mid = H * 0.7, low = H * 0.42, g = 'hs-b';
    var s1c = key === 'normal-s1' ? hc : g, s2c = key === 'normal-s2' ? hc : g;
    function s1(f) {
      if (key === 'split-s1') { out += bar(X(f - 0.012), yb, big, hc) + bar(X(f + 0.018), yb, mid, hc); return; }
      out += bar(X(f), yb, big, s1c, 4);
    }
    s1(T.s1); s1(T.s1b);
    if (key === 'split-s2') out += bar(X(T.s2 - 0.012), yb, big * 0.85, hc) + bar(X(T.s2 + 0.03), yb, mid * 0.8, hc);
    else out += bar(X(T.s2), yb, mid, s2c, 4);
    var M = function (pts) { out += poly(pts.map(function (p) { return [X(p[0]), yb - p[1] * H]; }), hc + ' hs-m'); };
    switch (key) {
      case 'normal': out = out.replace(/hs-b/g, hc); span = [T.s1 - 0.02, T.s2 + 0.02]; break;
      case 'normal-s1': span = [T.s1 - 0.02, T.s1 + 0.03]; break;
      case 'normal-s2': span = [T.s2 - 0.02, T.s2 + 0.03]; break;
      case 'split-s1': span = [T.s1 - 0.03, T.s1 + 0.035]; break;
      case 'split-s2': span = [T.s2 - 0.03, T.s2 + 0.045]; break;
      case 's3': out += bar(X(T.s2 + 0.14), yb, low, hc, 5); span = [T.s2 + 0.11, T.s2 + 0.17]; break;
      case 's4': out += bar(X(T.s1 - 0.06), yb, low, hc, 5) + bar(X(T.s1b - 0.06), yb, low, hc, 5); span = [T.s1b - 0.085, T.s1b - 0.035]; break;   // after the P wave, before the QRS
      case 'click': out += bar(X(T.s1 + 0.06), yb, mid, hc, 2.5); span = [T.s1 + 0.04, T.s1 + 0.08]; break;
      case 'snap': out += bar(X(T.s2 + 0.08), yb, mid, hc, 2.5); span = [T.s2 + 0.06, T.s2 + 0.1]; break;
      case 'early': M([[T.s1 + 0.01, 0], [T.s1 + 0.015, 0.62], [T.s1 + 0.17, 0]]); span = [T.s1, T.s1 + 0.18]; break;
      case 'late': M([[T.s1 + 0.19, 0], [T.s1 + 0.22, 0.42], [T.s2 - 0.012, 0.55], [T.s2 - 0.008, 0]]); span = [T.s1 + 0.18, T.s2]; break;
      case 'pan': M([[T.s1 + 0.01, 0], [T.s1 + 0.015, 0.5], [T.s2 - 0.008, 0.5], [T.s2 - 0.004, 0]]); span = [T.s1, T.s2]; break;
      case 'diamond': M([[T.s1 + 0.04, 0], [(T.s1 + T.s2) / 2, 0.72], [T.s2 - 0.04, 0]]); span = [T.s1 + 0.03, T.s2 - 0.03]; break;
      case 'ar': M([[T.s2 + 0.006, 0], [T.s2 + 0.012, 0.5], [T.s2 + 0.3, 0]]); span = [T.s2, T.s2 + 0.3]; break;
      case 'rumble':
        out += bar(X(T.s2 + 0.08), yb, mid * 0.8, hc, 2.5);
        out += zig(X(T.s2 + 0.12), X(T.s2 + 0.34), yb, H * 0.38, hc + ' hs-m', 9);
        M([[T.s1b - 0.12, 0], [T.s1b - 0.012, 0.4], [T.s1b - 0.008, 0]]);
        span = [T.s2 + 0.06, T.s1b]; break;
      case 'rub':
        out += zig(X(T.s1 + 0.04), X(T.s1 + 0.2), yb, H * 0.45, hc + ' hs-m', 7) + zig(X(T.s2 + 0.05), X(T.s2 + 0.18), yb, H * 0.4, hc + ' hs-m', 6) +
          zig(X(T.s1b - 0.12), X(T.s1b - 0.03), yb, H * 0.4, hc + ' hs-m', 5);
        span = [T.s1 + 0.03, T.s1b - 0.02]; break;
    }
    return { svg: out, span: span };
  }
  var GL = { normal: 'S1 then S2', 'normal-s1': 'S1', 'normal-s2': 'S2', 'split-s1': 'S1 split in two', 'split-s2': 'S2 split in two (A2, P2)',
    s3: 'extra low sound early in diastole, after S2', s4: 'extra low sound late in diastole, just before S1', click: 'sharp click just after S1',
    snap: 'sharp snap just after S2', early: 'murmur in early systole, fading before S2', late: 'murmur in late systole, up to S2',
    pan: 'murmur filling all of systole, S1 to S2', diamond: 'murmur rising then falling in systole (crescendo-decrescendo)',
    ar: 'murmur starting at S2 and fading (decrescendo)', rumble: 'opening snap, low rumble in diastole, louder again before S1',
    rub: 'scratchy sounds in up to three parts of the cycle' };
  function glyph(key, label) {
    var W = 140, H = 54, x0 = 4, w = 132, yb = 40;
    var r = soundRow(key, x0, w, yb, 30, 'hs-hc');
    var txt = '<text class="hs-gt" x="' + sx(T.s1, x0, w).toFixed(1) + '" y="52" text-anchor="middle">S1</text><text class="hs-gt" x="' + sx(T.s2, x0, w).toFixed(1) +
      '" y="52" text-anchor="middle">S2</text><text class="hs-gt" x="' + sx(T.s1b, x0, w).toFixed(1) + '" y="52" text-anchor="middle">S1</text>';
    var band = '<rect class="hs-gsys" x="' + sx(T.s1, x0, w).toFixed(1) + '" y="4" width="' + (sx(T.s2, x0, w) - sx(T.s1, x0, w)).toFixed(1) + '" height="' + (yb - 4) + '"/>';
    return '<svg class="hs-glyph" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc((label ? label + ' timing: ' : 'Timing: ') + (GL[key] || '')) + '">' +
      band + '<line class="hs-gb" x1="2" y1="' + yb + '" x2="' + (W - 2) + '" y2="' + yb + '"/>' + r.svg + txt +
      '<text class="hs-gl" x="' + ((sx(T.s1, x0, w) + sx(T.s2, x0, w)) / 2).toFixed(1) + '" y="11" text-anchor="middle">sys</text>' +
      '<text class="hs-gl" x="' + ((sx(T.s2, x0, w) + sx(T.s1b, x0, w)) / 2).toFixed(1) + '" y="11" text-anchor="middle">dia</text></svg>';
  }

  /* ------------------------------------------------------------ flat chest + heart (lsmap view svg, viewBox 220x170: vb) */
  function chestSVG() {
    var s = '<path class="ls-body" d="M92 2 H128 L130 30 Q178 34 206 58 L209 168 H11 L14 58 Q42 34 90 30 Z"/>';
    // ribs (2nd..6th) as soft arcs on both sides of the sternum
    [58, 76, 94, 112, 130].forEach(function (y, i) {
      s += '<path class="hs-rib" d="M102 ' + y + ' Q70 ' + (y - 4) + ' ' + (36 - i * 2) + ' ' + (y + 12) + '"/><path class="hs-rib" d="M118 ' + y + ' Q150 ' + (y - 4) + ' ' + (184 + i * 2) + ' ' + (y + 12) + '"/>';
    });
    s += '<path class="ls-bone" d="M58 46 Q82 36 104 42 M162 46 Q138 36 116 42"/><rect class="ls-bone" x="103" y="42" width="14" height="100" rx="5"/>';
    s += '<path class="hs-mcl" d="M158 40 V164"/><text class="ls-ax" x="162" y="152">MCL</text>';
    s += '<path class="hs-ves" d="M106 64 Q100 44 116 40 Q130 38 132 50"/><path class="hs-ves" d="M120 66 Q122 52 134 50"/>';
    s += '<path class="hs-heart" d="M98 70 C96 60 112 56 124 60 C140 64 158 80 166 106 C170 120 166 132 156 136 C140 138 118 134 102 126 C92 120 90 104 92 90 C93 80 95 74 98 70 Z"/>';
    s += '<path class="hs-sep" d="M126 64 Q132 100 152 132"/>';
    s += '<text class="hs-ics" x="40" y="70">2nd ICS</text><text class="hs-ics" x="40" y="88">3rd</text><text class="hs-ics" x="40" y="106">4th</text><text class="hs-ics" x="40" y="124">5th</text>';
    s += '<text class="ls-ax" x="18" y="162">R</text><text class="ls-ax" x="194" y="162">L</text>';
    return s;
  }

  /* ------------------------------------------------------------ hstimeline */
  function ecgPath(x0, w, yb) {
    var X = function (f) { return sx(f, x0, w).toFixed(1); }, p = 'M' + x0 + ' ' + yb;
    function P(a) { return ' L' + X(a) + ' ' + yb + ' Q' + X(a + 0.025) + ' ' + (yb - 7) + ' ' + X(a + 0.05) + ' ' + yb; }
    function QRS(a) { return ' L' + X(a) + ' ' + yb + ' L' + X(a + 0.008) + ' ' + (yb + 4) + ' L' + X(a + 0.018) + ' ' + (yb - 34) + ' L' + X(a + 0.028) + ' ' + (yb + 7) + ' L' + X(a + 0.036) + ' ' + yb; }
    p += P(0.01) + QRS(0.08) + ' L' + X(0.29) + ' ' + yb + ' Q' + X(0.38) + ' ' + (yb - 13) + ' ' + X(0.465) + ' ' + yb + P(0.88) + QRS(0.955) + ' L' + X(T.end) + ' ' + yb;
    return p;
  }
  function pulsePath(x0, w, yb) {
    var X = function (f) { return sx(f, x0, w).toFixed(1); };
    // carotid: low in late diastole, sharp upstroke just after S1, peak, fall, dicrotic notch at S2, slow fall
    return 'M' + x0 + ' ' + (yb - 6) + ' L' + X(0.14) + ' ' + yb + ' C' + X(0.17) + ' ' + (yb - 30) + ' ' + X(0.2) + ' ' + (yb - 34) + ' ' + X(0.24) + ' ' + (yb - 33) +
      ' C' + X(0.32) + ' ' + (yb - 30) + ' ' + X(0.42) + ' ' + (yb - 20) + ' ' + X(0.47) + ' ' + (yb - 15) + ' L' + X(0.49) + ' ' + (yb - 18) +
      ' C' + X(0.6) + ' ' + (yb - 15) + ' ' + X(0.85) + ' ' + (yb - 4) + ' ' + X(1.02) + ' ' + yb + ' C' + X(1.04) + ' ' + (yb - 20) + ' ' + X(1.05) + ' ' + (yb - 26) + ' ' + X(T.end) + ' ' + (yb - 28);
  }
  function Timeline(host, data) {
    var D = data.hstimeline;
    LSN.base(data);
    var cur = D.start || D.items[0].key, W = 360, x0 = 40, w = 312;
    var groups = [];
    D.items.forEach(function (it) { if (groups.indexOf(it.group) < 0) groups.push(it.group); });
    host.classList.add('hs-tl');
    host.innerHTML = (D.intro ? '<p class="hz-intro">' + D.intro + '</p>' : '') + '<div class="card hs-tl-c">' +
      '<svg class="hs-tl-svg" viewBox="0 0 ' + W + ' 214" role="img" aria-label="One heartbeat: ECG, carotid pulse and heart sounds on the same time line"></svg>' +
      '<div class="hs-tl-chips">' + groups.map(function (gname) {
        return '<div class="hs-tl-g" role="group" aria-label="' + esc(gname) + '"><span class="hs-tl-gl">' + esc(gname) + '</span>' + D.items.filter(function (it) { return it.group === gname; }).map(function (it) {
          return '<button type="button" class="chip-b chip-sm hs-tl-b" data-k="' + esc(it.key) + '" aria-pressed="false">' + esc(it.label) + '</button>';
        }).join('') + '</div>';
      }).join('') + '</div><div class="hs-tl-d" aria-live="polite"></div></div>';
    var svg = $('.hs-tl-svg', host), box = $('.hs-tl-d', host);
    // clip time -> place in the drawn cycle: between this beat's S1 and the next S1 (from clips.json S1 marks)
    function cyclePos(clip, t) {
      var M = LSN.clips(), m = M && M.clips[clip];
      var s1 = m && (m.ticks || []).filter(function (k) { return k[1] === 'S1'; }).map(function (k) { return k[0]; });
      if (!s1 || s1.length < 2) return null;
      var k = 0;
      while (k < s1.length - 2 && t >= s1[k + 1]) k++;
      var f = (t - s1[k]) / (s1[k + 1] - s1[k]);
      return Math.max(0, Math.min(T.end, T.s1 + f * (T.s1b - T.s1)));
    }
    function sweep(o, clip) {   // wrap the player's owner: its progress also moves a line across the diagram
      var pr = o.progress;
      o.progress = function (f) {
        pr(f);
        var ln = $('.hs-tl-ph', svg);
        if (!ln) return;
        var m = LSN.clips() && LSN.clips().clips[clip], pos = f < 0 || !m || reduced() ? null : cyclePos(clip, f * m.dur);
        ln.style.display = pos === null ? 'none' : '';
        if (pos !== null) { var x = sx(pos, x0, w).toFixed(1); ln.setAttribute('x1', x); ln.setAttribute('x2', x); }
      };
    }
    function draw() {
      var it = D.items.filter(function (x) { return x.key === cur; })[0];
      var r = soundRow(it.key, x0, w, 196, 40, 'hs-hc');
      var X = function (f) { return sx(f, x0, w); };
      var s = '';
      // systole / diastole bands
      s += '<rect class="hs-sys" x="' + X(T.s1).toFixed(1) + '" y="16" width="' + (X(T.s2) - X(T.s1)).toFixed(1) + '" height="186"/>';
      s += '<text class="hs-ph" x="' + ((X(T.s1) + X(T.s2)) / 2).toFixed(1) + '" y="12" text-anchor="middle">Systole</text>' +
        '<text class="hs-ph" x="' + ((X(T.s2) + X(T.s1b)) / 2).toFixed(1) + '" y="12" text-anchor="middle">Diastole</text>';
      if (r.span) s += '<rect class="hs-span" x="' + X(r.span[0]).toFixed(1) + '" y="16" width="' + Math.max(3, X(r.span[1]) - X(r.span[0])).toFixed(1) + '" height="186" rx="3"/>';
      [T.s1, T.s2, T.s1b].forEach(function (f) { s += '<line class="hs-guide" x1="' + X(f).toFixed(1) + '" y1="16" x2="' + X(f).toFixed(1) + '" y2="202"/>'; });
      s += '<text class="hs-rl" x="2" y="62">ECG</text><text class="hs-rl" x="2" y="122">Pulse</text><text class="hs-rl" x="2" y="184">Heart</text><text class="hs-rl" x="2" y="195">sounds</text>';
      s += '<path class="hs-ecg" d="' + ecgPath(x0, w, 64) + '"/>';
      s += '<text class="hs-wl" x="' + X(0.1).toFixed(1) + '" y="26" text-anchor="middle">QRS</text><text class="hs-wl" x="' + X(0.378).toFixed(1) + '" y="45" text-anchor="middle">T</text>' +
        '<text class="hs-wl" x="' + X(0.905).toFixed(1) + '" y="52" text-anchor="middle">P</text>';
      s += '<path class="hs-pulse" d="' + pulsePath(x0, w, 128) + '"/>';
      s += '<line class="hs-gb" x1="' + x0 + '" y1="196" x2="' + (x0 + w) + '" y2="196"/>' + r.svg;
      s += '<text class="hs-sl" x="' + X(T.s1).toFixed(1) + '" y="210" text-anchor="middle">S1</text><text class="hs-sl" x="' + X(T.s2).toFixed(1) + '" y="210" text-anchor="middle">S2</text>' +
        '<text class="hs-sl" x="' + X(T.s1b).toFixed(1) + '" y="210" text-anchor="middle">S1</text>';
      s += '<line class="hs-tl-ph" x1="0" y1="16" x2="0" y2="202" style="display:none"/>';
      svg.innerHTML = s;
      svg.setAttribute('aria-label', 'One heartbeat: ECG, carotid pulse and heart sounds. Selected: ' + it.label + ', ' + (GL[it.key] || ''));
      $$('.hs-tl-b', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === cur ? 'true' : 'false'); });
      box.innerHTML = '<h3 class="hs-tl-h">' + esc(it.label) + '</h3><p class="hs-tl-w">' + it.when + '</p>' + (it.means ? '<p class="ls-means"><span class="ls-means-k">Means</span><span>' + it.means + '</span></p>' : '') +
        (it.clip ? '<div class="hs-tl-p"></div>' : '<p class="ls-norec">' + icon('steth') + '<span>' + (it.norec || 'No recording.') + '</span></p>') +
        (it.card ? '<a class="btn btn-sm btn-ghost" href="#ls-' + esc(it.card) + '">' + icon('right') + 'Open its card</a>' : '');
      if (it.clip) sweep(LSN.Player($('.hs-tl-p', box), it.clip, it.label, { h: 58, hp: 22 }), it.clip);
    }
    $$('.hs-tl-b', host).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.k === cur) return; LSN.stop(); cur = b.dataset.k; draw(); }); });
    draw();
  }

  /* ------------------------------------------------------------ hssplit: S2 split with breathing */
  function Split(host, data) {
    var D = data.hssplit, insp = false;
    host.classList.add('hs-split');
    host.innerHTML = '<div class="card hs-split-c"><div class="hs-split-top"><h3 class="ls-h3">' + esc(D.title || 'Split S2 and breathing') + '</h3>' +
      '<button type="button" class="btn btn-sm hs-split-b" aria-pressed="false">' + icon('lungs') + '<span>Breathe in</span></button></div>' +
      (D.text ? '<p class="fine">' + D.text + '</p>' : '') +
      '<svg class="hs-split-svg" viewBox="0 0 320 84" role="img" aria-label=""></svg><p class="hs-split-t" aria-live="polite"></p></div>';
    var svg = $('.hs-split-svg', host), btn = $('.hs-split-b', host), t = $('.hs-split-t', host);
    function draw() {
      var a2 = 150, p2 = insp ? 196 : 162;
      svg.innerHTML = '<line class="hs-gb" x1="10" y1="62" x2="310" y2="62"/>' +
        '<rect class="hs-b" x="40" y="22" width="6" height="40" rx="1"/><text class="hs-sl" x="43" y="78" text-anchor="middle">S1</text>' +
        '<rect class="hs-a2" x="' + (a2 - 3) + '" y="26" width="6" height="36" rx="1"/><text class="hs-sl" x="' + a2 + '" y="78" text-anchor="middle">A2</text>' +
        '<g class="hs-p2" style="transform:translateX(' + (p2 - 162) + 'px)"><rect x="159" y="34" width="6" height="28" rx="1"/><text class="hs-sl" x="162" y="78" text-anchor="middle"' + (insp ? '' : ' dx="10"') + '>P2</text></g>' +
        '<text class="hs-ph" x="' + ((a2 + p2) / 2 + (insp ? 0 : 6)) + '" y="16" text-anchor="middle">' + (insp ? 'split widens' : 'one sound (or a tiny split)') + '</text>' +
        '<rect class="hs-b" x="274" y="22" width="6" height="40" rx="1"/><text class="hs-sl" x="277" y="78" text-anchor="middle">S1</text>';
      svg.setAttribute('aria-label', insp ? 'Inspiration: A2 then P2, clearly split' : 'Expiration: A2 and P2 close together, heard as one S2');
      btn.setAttribute('aria-pressed', insp ? 'true' : 'false');
      btn.innerHTML = icon('lungs') + '<span>' + (insp ? 'Breathe out' : 'Breathe in') + '</span>';
      t.innerHTML = insp ? D.insp : D.exp;
    }
    btn.addEventListener('click', function () { insp = !insp; draw(); });
    draw();
  }

  window.HeartSounds = { glyph: glyph, chestSVG: chestSVG };
  S.register('hstimeline', Timeline, 'hstimeline');
  S.register('hssplit', Split, 'hssplit');
})();
