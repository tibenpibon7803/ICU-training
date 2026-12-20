/*!
 * LungSoundsUI — add-on components for ShockUI (assets/shock/shock.js): lung sounds you can play, see and compare.
 * First used by modules/pulmonary/lung-assessment.html. Pure vanilla JS, no dependencies, offline.
 *
 * HOW A PAGE USES IT
 *   Load site.css + shock.css + cardio.css + lung-sounds.css (pulm.css is not needed), then site/curriculum.js, site/site.js,
 *   shock/shock.js, THIS file, the page data file (window.SHOCK_DATA), then ShockUI.mount(window.SHOCK_DATA).
 *   Audio: recordings (theSimTech Clinical Audio Database; SPRSound children's patient recordings, CC BY 4.0) prepared by tools/lungsounds/prepare_real.py →
 *   assets/audio/lung-sounds/<clip>.mp3, plus clips.json (per clip: duration, amplitude envelope, pitch map, credit;
 *   breathing phases and expert-annotated events only where reliable) so a waveform draws at once.
 *   CREDITS: every player shows a credit line built from clips.json (clip.credit + sources): cards, map, compare and guide
 *   under the player; lstable and lsmatrix one shared line that names the clip last played; quiz without patient details
 *   (they could give the answer away). lscredits lists them all.
 *
 * AUDIO RULES: one shared <audio class="ls-audio" preload="none"> element (works on iPhone Safari: playback only ever
 *   starts from a tap); one sound at a time; a play button toggles play / pause (fixed "Play: X" label + aria-pressed);
 *   a global Loop switch (lsbar). Reduced motion: the playhead moves in steps (4 per second) instead of every frame.
 *   A playing control that leaves the page (e.g. the quiz moved on) is stopped.
 *
 * TEXT: plain text is escaped; fields marked (html) may use <b>, <i>, &lt; ... Keep labels short.
 *
 * DATA FORMAT  (? = optional)
 *   lsAudio   { base (folder URL of the clips, relative to the page, ending in '/') }   (required by every component)
 *   lsbar     { text (html: the recordings note), loop? (label), legend? (true: "how to read the waveform" key) }
 *   lsindex   { label? (text), items:[{label, href ('#ls-<card id>')}] }   "I hear…" row of chips that jump to a card.
 *   lsmap     { intro? (html), views:[{id, label, start? (spot index selected first), note? (html), spots:[{n (dot label),
 *                 x, y (viewBox 220x240), type ('vesicular'|'bronchovesicular'|'bronchial': dot style), clip? (no clip =
 *                 no recording: shows norec instead), sound (name of the normal sound), where (text), lobe? (text)}]}],
 *                 ladder? (html, always shown), notes?:[html] (landmarks, in a disclosure), notesLabel?, legend?:[[type, text]],
 *                 norec? (html: shown for a dot without a clip) }
 *               Flat chest (front / back / right side) with numbered dots in the side-to-side order; tap a dot →
 *               it lights up and plays the normal sound expected there (nothing plays until a tap).
 *   lscards   { items:[{id, name, clip? (no clip: norec box instead of a player), norec? (html),
 *                 sub? (text), tag? (text), sev?, means? (html: the one-line answer, shown big), chips?:[text], wvnote? (text),
 *                 diag?:{i, e (relative sound lengths), gap? (0/1), w (intensity 0–3), p (pitch 1–3),
 *                 adv?:'fine'|'coarse'|'wheeze'|'rhonchi'|'stridor'|'rub'|'dim' (added-sound glyph)},
 *                 variants?:[{label, clip, note? (html)}], rows:[[label, html]], more?:[[label, html]] (in a "More"
 *                 disclosure, closed on phones), flag? (html: red flag)}] }
 *               One card per sound: big play button + waveform (Insp / Exp bands only where clips.json has phases;
 *               expert-annotated events as bars; a moving playhead) and a pitch map, the credit line, the classic
 *               breath-sound diagram (length = duration, thickness = loudness, slope = pitch) with the added-sound glyph; rows.
 *               sev 'critical' adds an "Emergency" badge (not colour alone).
 *               Use instances: 'lscards@lsnormal', 'lscards@lsabn'. Card anchor: #ls-<id>.
 *   lsperc    { items:[{id, name, tag?, sev?, means (html), found (html: where you find it normally), abn (html: meaning
 *                 when abnormal), m:{pitch:[text, 1-4|null], length:[...], loud:[...]}}], tryit?:{title, intro? (html),
 *                 steps:[{name, where (html), hear (text)}], foot? (html)} }   Percussion: visual only (no audio).
 *   lscompare { title?, options:[{clip, label}], presets:[{a, b (clips), label, diff (html)}], start? (preset index) }
 *               A/B player: pick any two sounds, play them back to back, waveforms stacked.
 *   lsguide   { title?, start (node id), nodes:{id:{q, hint? (html), opts:[{label, sub?, to (node or leaf id)}]}},
 *               leaves:{id:{name, clip?, means (html), more? (html), card? (lscards item id), link?:{href, label}}} }
 *               Tap-through decision guide that ends at the named sound and what it means.
 *   lstable   { title?, cols:[text], rows:[{clip?, name, cells:[html]}], note? (html) }   compact "key differences" table;
 *               cells[0] is shown bold ("Means"). Under 600 px wide each row becomes a small card.
 *   lsmatrix  { intro? (html), rows:[{key, label}], items:[{id, label, sub?, fig:'consol'|'effusion'|'ptx'|'atel'|'copd'|
 *                 'edema'|'ards', cells:{<row key>: [{t (text), clip?, dir?:'up'|'down'|'left'|'right'}]}, note? (html)}] }
 *               "Put it together": tap a condition → its exam findings (chips play the matching sound) + a mini chest.
 *   lscredits { title?, intro? (html), items:[{clip, name}], norec? (html), note? (html), onlyUsed? (true: list only the
 *               sources of these items, e.g. a lesson page with one clip) }   "Sound credits" table built
 *               from clips.json; the block moves itself into the page footer, after the references (#sound-credits).
 *   Quiz: put a play button in a question's fig: '<button type="button" class="ls-qplay" data-clip="wheeze">' +
 *         '</button>' (filled in automatically: label, icon, progress bar).
 *
 * PUBLIC: window.LungSounds = { load, play, stop, audio(), setLoop, clips(), Player, Wave, makeOwner, playBtnHTML, fillCredit,
 *   creditHTML, groupCredit }  (add-on packs such as assets/cardio/heart-sounds.js build on these).
 *
 * OTHER PAGES (options added for the heart assessment page; the lung page uses none of them and is unchanged):
 *   clips.json  phases may also be 's' | 'd' (systole S1→S2 / diastole S2→S1: drawn as bands without a text label);
 *               ticks?:[[t, label]] (e.g. 'S1', 'S2', 'S3': a short white tick + label at the top of the waveform);
 *               sources[k].pop? (who was recorded, for the shared credit line; default 'children').
 *   lsbar.legend  true = the lung key; a string (html) = your own key.
 *   lsmap.views[].svg? (svg markup drawn instead of the chest), views[].vb? (its viewBox, default '0 0 220 240'),
 *               lsmap.dotR? (dot radius, default 9), spot.more? (html shown under the spot name: best heard, what is normal
 *               there), lsmap.hitFit? (true: tap circles never overlap), lsmap.buttons? (true: a row of spot buttons under
 *               the picture, label spot.short || spot.sound), lsmap.ariaFull? (true: dot labels name the area + recording).
 *   ticks: S1 / S2 white on label row 1; any other label (S3, S4, Click, OS) yellow on row 2 with a yellow outline over the burst.
 *   lstable without any clip: no shared credit line.
 *   lscards item.fig? (html, e.g. an svg) shown in place of the breath diagram.   lscompare.hint? (html) when no preset matches.
 */
(function () {
  'use strict';
  var S = window.ShockUI;
  if (!S || !S.register) { if (window.console) console.error('LungSoundsUI: load assets/shock/shock.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, sevVars = U.sevVars, clamp = U.clamp;
  var icon = S.icon;
  U.addIcons({
    pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor"/>',
    loop: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
    phones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
    steth: '<path d="M5 3v6a5 5 0 0 0 10 0V3M10 14v2a5 5 0 0 0 10 0v-3"/><circle cx="20" cy="11" r="2"/>',
    ab: '<path d="M4 17 7.5 7 11 17M5.2 13.5h4.6M14 7h3.5a2.5 2.5 0 0 1 0 5H14zm0 5h4a2.5 2.5 0 0 1 0 5h-4z"/>'
  });
  var B62 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  function d62(ch) { return B62.indexOf(ch); }
  function pressed(nodes, on) { nodes.forEach(function (b) { b.setAttribute('aria-pressed', on(b) ? 'true' : 'false'); }); }
  function find(list, id, k) { k = k || 'id'; for (var i = 0; i < list.length; i++) if (list[i][k] === id) return list[i]; return null; }

  /* ============================================================ core: clip data + one shared audio element */
  var LS = { base: '', meta: null, ready: null, el: null, cur: null, loop: false, raf: 0, loopBtns: [], names: {} };
  function load(base) {
    if (LS.ready) return LS.ready;
    LS.base = base || LS.base;
    LS.ready = fetch(LS.base + 'clips.json').then(function (r) {
      if (!r.ok) throw new Error('clips.json ' + r.status);
      return r.json();
    }).then(function (j) { LS.meta = j; return j; });
    LS.ready.catch(function (e) { if (window.console) console.warn('LungSoundsUI: sound data did not load (' + e.message + ')'); });
    return LS.ready;
  }
  function clipMeta(id) { return LS.meta && LS.meta.clips[id]; }
  function audio() {
    if (LS.el) return LS.el;
    var a = document.createElement('audio');
    a.className = 'ls-audio'; a.preload = 'none'; a.setAttribute('playsinline', '');
    a.hidden = true;
    document.body.appendChild(a);
    a.addEventListener('play', function () { if (LS.cur) LS.cur.owner.state('play'); tick(); });
    a.addEventListener('pause', function () { if (LS.cur && !a.ended) LS.cur.owner.state('pause'); });
    a.addEventListener('ended', function () {
      var c = LS.cur; if (!c) return;
      c.owner.state('stop'); c.owner.progress(-1); LS.cur = null;
      if (c.onEnd) c.onEnd();
    });
    a.addEventListener('error', function () { if (LS.cur) { LS.cur.owner.state('stop'); LS.cur.owner.error && LS.cur.owner.error(); LS.cur = null; } });
    LS.el = a;
    return a;
  }
  function durOf(id) { var m = clipMeta(id); return m ? m.dur : (LS.el && LS.el.duration) || 8; }
  var reduced = U.reduced || function () { return false; };
  function tick() {
    cancelAnimationFrame(LS.raf); clearTimeout(LS.raf);
    (function loop() {
      var c = LS.cur, a = LS.el;
      if (!c || !a) return;
      if (c.owner.alive && !c.owner.alive()) { stop(); return; }
      c.owner.progress(clamp(a.currentTime / durOf(c.clip), 0, 1));
      if (!a.paused) LS.raf = reduced() ? setTimeout(loop, 250) : requestAnimationFrame(loop);
    })();
  }
  function stop() {
    var a = LS.el, c = LS.cur;
    LS.cur = null;
    if (a && !a.paused) a.pause();
    if (c) { c.owner.state('stop'); c.owner.progress(-1); }
  }
  // owner = {state(s: 'play'|'pause'|'stop'), progress(f 0..1 | -1 = hide), alive?() -> bool, error?()}
  function play(owner, clip, opts) {
    opts = opts || {};
    var a = audio(), c = LS.cur;
    if (c && c.owner === owner && c.clip === clip && !opts.restart) {   // same control + clip: toggle
      if (a.paused) { var p0 = a.play(); if (p0 && p0.catch) p0.catch(function () {}); } else a.pause();
      return;
    }
    if (c) { LS.cur = null; c.owner.state('stop'); c.owner.progress(-1); }
    var src = LS.base + clip + '.mp3';
    if (a.getAttribute('src') !== src) a.setAttribute('src', src);
    try { a.currentTime = 0; } catch (e) { /* not loaded yet */ }
    a.loop = LS.loop && !opts.noLoop;
    LS.cur = { owner: owner, clip: clip, onEnd: opts.onEnd || null, noLoop: !!opts.noLoop };
    owner.state('play');
    var p = a.play();
    if (p && p.catch) p.catch(function (e) {
      if (e && e.name === 'AbortError') return;
      if (LS.cur && LS.cur.owner === owner) { LS.cur = null; owner.state('stop'); owner.progress(-1); if (owner.error) owner.error(); }
    });
  }
  function setLoop(v) {
    LS.loop = !!v;
    if (LS.el && LS.cur && !LS.cur.noLoop) LS.el.loop = LS.loop;
    LS.loopBtns = LS.loopBtns.filter(function (b) { return b.isConnected; });
    pressed(LS.loopBtns, function () { return LS.loop; });
  }

  function base(data) { var b = (data.lsAudio && data.lsAudio.base) || '../../assets/audio/lung-sounds/'; load(b); return LS.ready; }

  /* ============================================================ waveform (canvas) + playhead */
  // n = no phases marked for this clip (real recording without a reliable in / out split): one neutral colour
  var COL = { i: [116, 192, 252], e: [255, 192, 120], t: [190, 220, 255], x: [173, 181, 189], n: [150, 205, 235], s: [255, 150, 140], d: [126, 196, 250] };
  var PHL = { i: 'Insp', e: 'Exp' };   // phases with a text label (s / d bands are explained by the S1 / S2 ticks)
  function phaseAt(ph, t) { if (!ph || !ph.length) return 'n'; for (var k = 0; k < ph.length; k++) if (t >= ph[k][0] && t < ph[k][1]) return ph[k][2]; return 'x'; }
  var EVN = { 'Fine Crackle': 'Fine crackle', 'Coarse Crackle': 'Coarse crackle', 'Rhonchi': 'Rhonchi', 'Wheeze': 'Wheeze', 'Stridor': 'Stridor',
    'Wheeze+Crackle': 'Wheeze + crackle', 'Normal': 'Normal' };
  function heat(v) {   // pitch-map colour: navy → teal → yellow
    var s = [[14, 26, 43], [12, 110, 130], [80, 200, 170], [255, 224, 102]];
    var x = clamp(v, 0, 1) * 3, i = Math.min(2, Math.floor(x)), f = x - i, a = s[i], b = s[i + 1];
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')';
  }
  function Wave(host, opts) {
    opts = opts || {};
    var clip = opts.clip, H = opts.h || 78, HP = opts.pitch === false ? 0 : (opts.hp || 30), w = 0;
    host.classList.add('ls-wv');
    host.innerHTML = '<canvas class="ls-cv" aria-hidden="true"></canvas><span class="ls-ph" aria-hidden="true"></span>' +
      (HP ? '<span class="ls-pl-k" aria-hidden="true"><i>↑</i><i>↓</i></span>' : '');
    var cv = $('canvas', host), ph = $('.ls-ph', host);
    host.style.height = (H + HP + (HP ? 4 : 0)) + 'px';
    function draw() {
      w = host.clientWidth; if (!w) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1), Ht = H + HP + (HP ? 4 : 0);
      cv.width = Math.round(w * dpr); cv.height = Math.round(Ht * dpr);
      cv.style.width = w + 'px'; cv.style.height = Ht + 'px';
      var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, Ht);
      g.fillStyle = '#0e1a2b'; g.fillRect(0, 0, w, H);
      var m = clipMeta(clip);
      if (!m) { g.fillStyle = '#9fb3c8'; g.font = '600 12px system-ui, sans-serif'; g.fillText(LS.meta ? 'No data' : 'Loading…', 10, H / 2 + 4); return; }
      var D = m.dur, X = function (t) { return t / D * w; };
      // phase bands + labels
      (m.phases || []).forEach(function (p) {
        var x0 = X(p[0]), x1 = X(p[1]), c = COL[p[2]];
        g.fillStyle = 'rgba(' + c.join(',') + ',' + (p[2] === 't' ? 0.08 : 0.15) + ')';
        g.fillRect(x0, 0, x1 - x0, H);
        g.fillStyle = 'rgba(' + c.join(',') + ',0.95)'; g.fillRect(x0, 0, x1 - x0, 3);
        if (x1 - x0 > 30 && PHL[p[2]]) { g.font = '700 10px system-ui, sans-serif'; g.fillText(PHL[p[2]], x0 + 4, 14); }
      });
      // mirrored envelope, coloured by phase
      var env = m.env, n = env.length, mid = H / 2 + 5, amp = H / 2 - 9, bw = Math.max(1, w / n);
      for (var k = 0; k < n; k++) {
        var v = d62(env.charAt(k)) / 61, t = (k + 0.5) / (LS.meta.envRate || 80), c = COL[phaseAt(m.phases, t)];
        var hh = Math.max(0.6, v * amp);
        g.fillStyle = 'rgb(' + c.join(',') + ')';
        g.fillRect(X(k / (LS.meta.envRate || 80)), mid - hh, bw + 0.4, hh * 2);
      }
      // expert-annotated events (SPRSound): a yellow bar along the bottom over each annotated breath, labelled
      (m.events || []).forEach(function (ev) {
        var x0 = X(ev[0]), x1 = X(ev[1]);
        g.fillStyle = 'rgba(255,214,102,.95)'; g.fillRect(x0, H - 5, Math.max(2, x1 - x0), 4);
        if (x1 - x0 > 64) { g.fillStyle = 'rgba(255,224,140,.95)'; g.font = '700 9.5px system-ui, sans-serif'; g.fillText(EVN[ev[2]] || ev[2], x0 + 2, H - 8); }
      });
      // event marks: fine crackle = thin tall tick; coarse = wider, shorter tick; rub burst = zigzag bar over its span
      (m.marks || []).forEach(function (mk, j) {
        var x = X(mk[0]);
        if (mk[1] === 'f') { g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(x - 0.5, mid - amp, 1.2, amp * 2); }
        else if (mk[1] === 'c') { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x - 1.5, mid - amp * 0.62, 3.2, amp * 1.24); }
        else if (mk[1] === 'r' && m.marks[j + 1]) {
          var x1 = X(m.marks[j + 1][0]), yy = 22, st = 4;
          g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, yy);
          for (var q = x, up = true; q < x1; q += st, up = !up) g.lineTo(Math.min(q + st, x1), yy + (up ? -3 : 3));
          g.stroke();
        }
      });
      // ticks (heart clips; lung clips have none): S1 / S2 = short white mark at the top + label on row 1. Any other
      // label (S3, S4, Click, OS) = an extra sound: yellow mark, its own label row (row 2, so S1 / S2 never give way to it)
      // and a yellow outline over the burst (about 20 ms before to 50 ms after the mark). A label is skipped only when it
      // would overlap the one before it on the same row (only on very narrow players).
      var last = [-99, -99];
      g.font = '800 10.5px system-ui, sans-serif';
      (m.ticks || []).forEach(function (tk) {
        var x = X(tk[0]), xtra = tk[1] !== 'S1' && tk[1] !== 'S2', row = xtra ? 1 : 0, tw = g.measureText(tk[1]).width;
        if (xtra) {
          var bx0 = X(tk[0] - 0.02), bx1 = X(tk[0] + 0.05);
          g.strokeStyle = 'rgba(255,214,102,.95)'; g.lineWidth = 1.3; g.strokeRect(bx0, 31, Math.max(3, bx1 - bx0), H - 34);
          g.fillStyle = 'rgba(255,214,102,1)'; g.fillRect(x - 0.8, 0, 1.8, 8);
        } else { g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(x - 0.6, 0, 1.4, 8); }
        var lx = Math.min(x + 2, w - tw - 1);
        if (lx - last[row] > 3) { g.fillStyle = xtra ? '#ffd666' : '#fff'; g.fillText(tk[1], lx, xtra ? 28 : 16); last[row] = lx + tw; }
      });
      // pitch map
      if (HP && m.spec) {
        var B = LS.meta.specBands || 12, cols = m.spec.length / B, cw = w / cols, bh = HP / B, y0 = H + 4;
        g.fillStyle = '#0e1a2b'; g.fillRect(0, y0, w, HP);
        for (var ci = 0; ci < cols; ci++) for (var b = 0; b < B; b++) {
          var vv = (+m.spec.charAt(ci * B + b)) / 9;
          if (vv <= 0.05) continue;
          g.fillStyle = heat(vv);
          g.fillRect(ci * cw, y0 + HP - (b + 1) * bh, cw + 0.5, bh + 0.3);
        }
      }
    }
    var api = {
      host: host,
      set: function (c) { clip = c; ph.classList.remove('on'); draw(); },
      progress: function (f) {
        if (f < 0) { ph.classList.remove('on'); return; }
        ph.classList.add('on'); ph.style.transform = 'translateX(' + (f * (w || host.clientWidth)).toFixed(1) + 'px)';
      },
      draw: draw
    };
    (LS.ready || Promise.resolve()).then(draw, draw);
    if (window.ResizeObserver) new ResizeObserver(function () { if (host.clientWidth !== w) draw(); }).observe(host);
    else window.addEventListener('resize', draw);
    draw();
    return api;
  }

  /* play button + waveform pair: returns an owner for play() */
  function playBtnHTML(label, cls) {
    return '<button type="button" class="ls-play' + (cls ? ' ' + cls : '') + '" aria-pressed="false" aria-label="Play: ' + esc(label) + '">' +
      '<span class="ls-pi">' + icon('play') + '</span><span class="ls-pp">' + icon('pause') + '</span></button>';
  }
  function makeOwner(btn, wave, label, msgEl) {
    var o = {
      label: label,
      state: function (s) {
        btn.classList.toggle('is-on', s === 'play');
        btn.setAttribute('aria-pressed', s === 'play' ? 'true' : 'false');   // label stays "Play: X"; pressed = playing
        btn.setAttribute('aria-label', 'Play: ' + o.label);
        if (wave) wave.host.classList.toggle('is-on', s !== 'stop');
      },
      progress: function (f) { if (wave) wave.progress(f); if (o.bar) o.bar.style.transform = 'scaleX(' + Math.max(0, f) + ')'; },
      alive: function () { return btn.isConnected; },
      error: function () { if (msgEl) msgEl.textContent = 'Sound could not play. Check the connection and tap again.'; }
    };
    return o;
  }
  /* credit line for a clip (from clips.json: clip.credit + sources). Links open in a new tab; "credits" jumps to the list. */
  var NEWTAB = ' target="_blank" rel="noopener"';
  function ext(href, text) { return '<a href="' + esc(href) + '"' + NEWTAB + '>' + esc(text) + '<span class="sr-only"> (opens in a new tab)</span></a>'; }
  // short: no "Sound credits" link. short === 'q' (quiz): also no patient details or contributor (they could give the answer away).
  function creditHTML(id, short) {
    var m = clipMeta(id), c = m && m.credit, src = c && LS.meta.sources && LS.meta.sources[c.src], q = short === 'q';
    if (!c || !src) return '';
    var s = 'Recording: ' + ext(src.url, src.short);
    if (src.lic) s += (q ? '' : ' (' + esc(String(c.desc || 'child').split(',').slice(0, 2).join(',')) + ')') + ', ' + ext(src.licUrl, src.lic) + ', trimmed';
    else if (c.who && !q) s += ', contributed by ' + esc(c.who);
    if (c.demo) s += ' · <b>' + esc(c.demo) + '</b>';
    return s + (short ? '' : ' · <a href="#sound-credits">Sound credits</a>');
  }
  function fillCredit(el, id, short) {
    if (!el) return;
    var go = function () { el.innerHTML = creditHTML(id, short); el.hidden = !el.innerHTML; };
    if (LS.meta) go(); else (LS.ready || Promise.resolve()).then(go, function () {});
  }
  // one shared credit line under a group of small ▶ buttons (table, matrix): all sources until a clip plays, then that clip
  function allCredit() {
    var S = (LS.meta && LS.meta.sources) || {};
    var k = Object.keys(S);
    if (!k.length) return '';
    return 'Recordings: ' + k.map(function (x) { var s = S[x]; return ext(s.url, s.short) + (s.lic ? ' (' + esc(s.pop || 'children') + '), ' + ext(s.licUrl, s.lic) : ''); }).join('; ') +
      ' · <a href="#sound-credits">Sound credits</a>';
  }
  function groupCredit(el, id, name) {
    if (!el) return;
    var go = function () { var h = id ? creditHTML(id) : allCredit(); el.innerHTML = h && id && name ? '<b>' + esc(name) + ':</b> ' + h : h; el.hidden = !el.innerHTML; };
    if (LS.meta) go(); else (LS.ready || Promise.resolve()).then(go, function () {});
  }
  function Player(host, clip, label, opts) {
    opts = opts || {};
    host.classList.add('ls-player');
    host.innerHTML = playBtnHTML(label) + '<div class="ls-wvh"></div><p class="ls-cr" hidden></p>';
    var btn = $('.ls-play', host), wv = Wave($('.ls-wvh', host), { clip: clip, h: opts.h, pitch: opts.pitch, hp: opts.hp });
    var o = makeOwner(btn, wv, label), cr = $('.ls-cr', host);
    o.clip = clip;
    fillCredit(cr, clip);
    function go() { play(o, o.clip, opts.playOpts ? opts.playOpts() : null); }
    btn.addEventListener('click', go);
    wv.host.addEventListener('click', go);
    o.setClip = function (c, l) { if (LS.cur && LS.cur.owner === o) stop(); o.clip = c; if (l) o.label = l; o.state('stop'); wv.set(c); fillCredit(cr, c); };
    o.btn = btn; o.wave = wv;
    return o;
  }

  /* breath-sound diagram: insp up-stroke, exp down-stroke; length = duration, thickness = loudness, slope = pitch */
  // + added-sound glyph (classic notation): dots on a limb = crackles, a wave = wheeze / rhonchus / stridor, zigzag = rub
  var ADV = { fine: 'small dots late on the inspiration line: fine crackles', coarse: 'large dots early in inspiration and in expiration: coarse crackles',
    wheeze: 'a fine wave on the expiration line: wheeze', rhonchi: 'a slow, low wave on the expiration line: rhonchus', stridor: 'a large wave on the inspiration line: stridor',
    rub: 'a zigzag on both lines: friction rub', dim: 'thin lines: quiet breath sounds' };
  function diagSVG(d, label) {
    var tot = d.i + d.e + (d.gap ? 0.5 : 0), W = 104, s = W / tot, x0 = 8, y0 = 40, rise = 6 + d.p * 7, sw = Math.max(1, 1.5 + d.w * 1.6);
    var xi = x0 + d.i * s, xe0 = xi + (d.gap ? 0.5 * s : 0), xe = xe0 + d.e * s;
    var LI = [x0, y0, xi, y0 - rise], LE = [xe0, y0 - rise, xe, y0];
    function at(L, t, off) {   // point along a limb, pushed `off` px perpendicular (up / outward)
      var dx = L[2] - L[0], dy = L[3] - L[1], n = Math.sqrt(dx * dx + dy * dy) || 1;
      return [L[0] + dx * t + (dy / n) * off, L[1] + dy * t - (dx / n) * off];
    }
    function wave(L, a, b, amp, cyc, zig) {
      var pts = [], N = zig ? cyc * 2 : 40;
      for (var k = 0; k <= N; k++) { var t = a + (b - a) * k / N, v = zig ? (k % 2 ? 1 : -1) : Math.sin(2 * Math.PI * cyc * k / N); pts.push(at(L, t, amp * v)); }
      return '<path class="ls-dg-a" d="M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L') + '"/>';
    }
    function dots(L, ts, r) { return ts.map(function (t) { var p = at(L, t, 0); return '<circle class="ls-dg-d" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '"/>'; }).join(''); }
    var g = '';
    if (d.adv === 'fine') g = dots(LI, [0.58, 0.68, 0.78, 0.88, 0.97], 1.7);
    else if (d.adv === 'coarse') g = dots(LI, [0.12, 0.3, 0.48], 2.8) + dots(LE, [0.18, 0.45], 2.8);
    else if (d.adv === 'wheeze') g = wave(LE, 0.08, 0.86, 2.4, 6);
    else if (d.adv === 'rhonchi') g = wave(LE, 0.06, 0.8, 3.4, 2.5);
    else if (d.adv === 'stridor') g = wave(LI, 0.06, 0.96, 4.2, 4);
    else if (d.adv === 'rub') g = wave(LI, 0.5, 0.95, 3, 6, true) + wave(LE, 0.03, 0.42, 3, 5, true);
    var lab = label + (d.adv && ADV[d.adv] ? '; ' + ADV[d.adv] : '');
    return '<svg class="ls-diag" viewBox="0 0 120 48" role="img" aria-label="' + esc(lab) + '">' +
      '<line x1="4" y1="' + y0 + '" x2="116" y2="' + y0 + '" class="ls-dg-b"/>' +
      '<path class="ls-dg-i" d="M' + x0 + ' ' + y0 + ' L' + xi.toFixed(1) + ' ' + (y0 - rise) + '" stroke-width="' + sw + '"/>' +
      '<path class="ls-dg-e" d="M' + xe0.toFixed(1) + ' ' + (y0 - rise) + ' L' + xe.toFixed(1) + ' ' + y0 + '" stroke-width="' + sw + '"/>' + g +
      '<text x="' + ((x0 + xi) / 2 - 10).toFixed(1) + '" y="' + (y0 - rise / 2 - 6) + '" class="ls-dg-t">I</text>' +
      '<text x="' + ((xe0 + xe) / 2 + 5).toFixed(1) + '" y="' + (y0 - rise / 2 - 6) + '" class="ls-dg-t">E</text></svg>';
  }

  function emgBadge(sev) { return sev === 'critical' ? '<span class="ls-emg">' + icon('warn') + 'Emergency</span>' : ''; }

  /* ============================================================ lsbar: note + Loop switch */
  function Bar(host, data) {
    var B = data.lsbar; base(data);
    host.classList.add('ls-bar');
    host.innerHTML = '<p class="ls-note">' + icon('phones') + '<span>' + B.text + '</span></p>' +
      '<button type="button" class="chip-b chip-sm ls-loop" aria-pressed="' + (LS.loop ? 'true' : 'false') + '">' + icon('loop') + esc(B.loop || 'Loop') + '</button>' +
      (typeof B.legend === 'string' ? '<p class="ls-key">' + B.legend + '</p>' : B.legend ? '<p class="ls-key"><b>Reading the picture:</b> height = loudness · bottom strip = pitch (↑ high) · white line = now playing · ' +
        '<span class="ls-k ls-k-i">Insp</span> <span class="ls-k ls-k-e">Exp</span> = breathing phase (only where it is clear in the recording) · ' +
        '<span class="ls-k ls-k-v">yellow bar</span> = a breath that SPRSound experts labelled with this sound</p>' : '');
    var b = $('.ls-loop', host); LS.loopBtns.push(b);
    b.addEventListener('click', function () { setLoop(!LS.loop); });
  }

  /* ============================================================ lsindex: "I hear…" → its card */
  function Index(host, data) {
    var X = data.lsindex;
    host.classList.add('ls-idx');
    host.innerHTML = '<nav aria-label="' + esc(X.label || 'Jump to a sound') + '"><span class="ls-idx-l">' + esc(X.label || 'Jump to') + '</span>' +
      X.items.map(function (it) { return '<a class="chip-b chip-sm" href="' + esc(it.href) + '">' + esc(it.label) + '</a>'; }).join('') + '</nav>';
  }

  /* ============================================================ lsmap: where to listen */
  function torso(view, v) {
    if (v && v.svg) return v.svg;
    if (view === 'side') {
      return '<path class="ls-body" d="M96 8 Q118 6 120 26 L124 44 Q160 52 168 92 Q176 150 166 236 H66 Q54 160 58 110 Q60 60 92 44 Z"/>' +
        '<path class="ls-lung" d="M98 50 Q130 44 150 80 Q162 120 160 190 Q130 200 80 186 Q72 140 78 96 Q82 62 98 50 Z"/>' +
        '<path class="ls-fis" d="M80 120 Q110 112 156 108"/><path class="ls-fis" d="M150 82 Q120 130 92 188"/>' +
        '<text class="ls-lb" x="124" y="100">RUL</text><text class="ls-lb" x="82" y="170">RML</text><text class="ls-lb" x="128" y="186">RLL</text>' +
        '<text class="ls-ax" x="70" y="230">front</text><text class="ls-ax" x="140" y="230">back</text>';
    }
    var back = view === 'back';
    var s = '<path class="ls-body" d="M92 2 H128 L130 30 Q178 34 206 58 L212 236 H8 L14 58 Q42 34 90 30 Z"/>';
    if (!back) {
      s += '<path class="ls-lung" d="M88 40 Q62 44 46 84 Q34 130 32 190 Q60 198 98 184 L100 74 Z"/>' +
        '<path class="ls-lung" d="M132 40 Q158 44 174 84 Q186 130 188 190 Q160 198 128 186 Q122 150 120 120 L120 74 Z"/>' +
        '<path class="ls-fis" d="M99 118 Q70 112 38 122"/><path class="ls-fis" d="M36 150 Q66 166 96 182"/><path class="ls-fis" d="M184 132 Q150 156 130 184"/>' +
        '<rect class="ls-trach" x="104" y="6" width="12" height="66" rx="5"/><path class="ls-trach-l" d="M110 72 L96 92 M110 72 L124 92"/>' +
        '<path class="ls-bone" d="M58 46 Q82 36 104 42 M162 46 Q138 36 116 42"/><rect class="ls-bone" x="103" y="44" width="14" height="94" rx="5"/>' +
        '<text class="ls-lb" x="46" y="108">RUL</text><text class="ls-lb" x="58" y="163">RML</text><text class="ls-lb" x="62" y="186">RLL</text>' +
        '<text class="ls-lb" x="140" y="110">LUL</text><text class="ls-lb" x="140" y="184">LLL</text>';
    } else {
      s += '<path class="ls-lung" d="M88 40 Q62 44 46 84 Q34 140 34 206 Q70 214 100 204 L100 74 Z"/>' +
        '<path class="ls-lung" d="M132 40 Q158 44 174 84 Q186 140 186 206 Q150 214 120 204 L120 74 Z"/>' +
        '<path class="ls-fis" d="M98 70 Q70 90 40 118"/><path class="ls-fis" d="M122 70 Q150 90 180 118"/>' +
        '<path class="ls-bone" d="M110 4 V230" stroke-dasharray="5 4"/>' +
        '<path class="ls-scap" d="M42 58 L82 58 L72 122 Z"/><path class="ls-scap" d="M178 58 L138 58 L148 122 Z"/>' +
        '<text class="ls-lb" x="48" y="96">LUL</text><text class="ls-lb" x="38" y="186">LLL</text><text class="ls-lb" x="154" y="96">RUL</text><text class="ls-lb" x="164" y="186">RLL</text>';
    }
    s += back ? '<text class="ls-ax" x="16" y="230">L</text><text class="ls-ax" x="196" y="230">R</text>' : '<text class="ls-ax" x="16" y="230">R</text><text class="ls-ax" x="196" y="230">L</text>';
    return s;
  }
  function MapC(host, data) {
    var M = data.lsmap; base(data);
    var view = M.views[0].id, sel = null;
    host.classList.add('ls-map');
    host.innerHTML = (M.intro ? '<p class="hz-intro">' + M.intro + '</p>' : '') +
      '<div class="card ls-map-c">' + (M.views.length > 1 ? '<div class="seg seg-sm ls-views" role="group" aria-label="Chest view">' + M.views.map(function (v) {
        return '<button type="button" class="seg-b" data-v="' + esc(v.id) + '" aria-pressed="false"><b>' + esc(v.label) + '</b></button>';
      }).join('') + '</div>' : '') + '<div class="ls-map-g"><figure class="ls-map-f"><svg class="ls-chest" viewBox="0 0 220 240" role="group" aria-label="Chest map"></svg><figcaption class="fine ls-map-vn"></figcaption></figure>' +
      '<div class="ls-map-s"><div class="ls-map-i" aria-live="polite"></div><div class="ls-map-p"></div>' +
      (M.ladder ? '<p class="ls-ladder">' + M.ladder + '</p>' : '') +
      (M.legend ? '<ul class="ls-mleg" aria-label="Dot key">' + M.legend.map(function (l) {
        return '<li><svg viewBox="0 0 20 20" aria-hidden="true"><circle class="ls-dot-c ls-dot-' + esc(l[0]) + '" cx="10" cy="10" r="7"/></svg>' + esc(l[1]) + '</li>'; }).join('') + '</ul>' : '') +
      (M.notes ? '<details class="ls-lmd"><summary>' + esc(M.notesLabel || 'Landmarks') + '</summary><ul class="ls-lm">' + M.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></details>' : '') + '</div></div></div>';
    var svg = $('.ls-chest', host), info = $('.ls-map-i', host), pw = $('.ls-map-p', host);
    pw.innerHTML = playBtnHTML('the sound at this spot', 'ls-play-sm') + '<div class="ls-wvh"></div><p class="ls-cr" hidden></p>';
    pw.insertAdjacentHTML('afterend', '<p class="ls-norec ls-map-nr" hidden></p>');
    var btn = $('.ls-play', pw), wv = Wave($('.ls-wvh', pw), { clip: null, h: 54, pitch: false });
    var own = makeOwner(btn, wv, 'the sound at this spot', info), nr = $('.ls-map-nr', host), cr = $('.ls-cr', pw);
    info.insertAdjacentHTML('afterend', '<div class="ls-map-m" hidden></div>');
    var mo = $('.ls-map-m', host), sb = null;
    if (M.buttons) { $('.ls-map-f', host).insertAdjacentHTML('beforeend', '<div class="ls-sbs" role="group" aria-label="Listening spots"></div>'); sb = $('.ls-sbs', host); }
    function cur() { return M.views.filter(function (v) { return v.id === view; })[0]; }
    // hit circle: R + 8; with hitFit, never more than half the distance to the nearest other spot (no overlapping targets)
    function hitR(v, p, R) {
      var r = R + 8;
      if (M.hitFit) v.spots.forEach(function (q) { if (q !== p) r = Math.min(r, Math.hypot(q.x - p.x, q.y - p.y) / 2 - 0.5); });
      return Math.max(R, r);
    }
    function aria(p) {
      return M.ariaFull ? esc(p.n) + ', ' + esc(p.sound) + ', ' + esc(p.where) + (p.clip ? ', plays a recording' : ', no recording')
        : 'Spot ' + esc(p.n) + ': ' + esc(p.where);
    }
    function render() {
      var v = cur();
      var R = M.dotR || 9;
      svg.setAttribute('viewBox', v.vb || '0 0 220 240');
      svg.innerHTML = torso(view, v) + v.spots.map(function (p, i) {
        return '<g class="ls-dot" data-i="' + i + '" role="button" tabindex="0" aria-pressed="false" aria-label="' + aria(p) + '">' +
          '<circle class="ls-dot-h" cx="' + p.x + '" cy="' + p.y + '" r="' + hitR(v, p, R) + '"/><circle class="ls-dot-c ls-dot-' + esc(p.type || p.clip) + '" cx="' + p.x + '" cy="' + p.y + '" r="' + R + '"/>' +
          '<text x="' + p.x + '" y="' + (p.y + 3.6) + '" text-anchor="middle">' + esc(p.n) + '</text></g>';
      }).join('');
      if (sb) {   // row of big spot buttons under the picture (same action as the dots; easy to hit on a phone)
        sb.innerHTML = v.spots.map(function (p, i) {
          return '<button type="button" class="ls-sb" data-i="' + i + '" aria-pressed="false" aria-label="' + aria(p) + '"><b>' + esc(p.n) + '</b>' + esc(p.short || p.sound) + '</button>';
        }).join('');
        $$('.ls-sb', sb).forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.i, true); }); });
      }
      $('.ls-map-vn', host).innerHTML = v.note || '';
      pressed($$('.ls-views .seg-b', host), function (b) { return b.dataset.v === view; });
      $$('.ls-dot', svg).forEach(function (g) {
        function go() { pick(+g.dataset.i, true); }
        g.addEventListener('click', go);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
      pick(v.start || 0, false);
    }
    function pick(i, doPlay) {
      var v = cur(), p = v.spots[i], same = sel === view + i;
      sel = view + i;
      $$('.ls-dot', svg).forEach(function (g) { var on = +g.dataset.i === i; g.classList.toggle('on', on); g.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      if (sb) pressed($$('.ls-sb', sb), function (b) { return +b.dataset.i === i; });
      info.innerHTML = '<span class="ls-map-n">' + esc(p.n) + '</span><span><b>' + esc(p.sound) + '</b><small>' + esc(p.where) + (p.lobe ? ' · ' + esc(p.lobe) : '') + '</small></span>';
      mo.innerHTML = p.more || ''; mo.hidden = !p.more;
      own.label = p.sound + ', ' + p.where;
      if (!same) { if (LS.cur && LS.cur.owner === own) stop(); if (p.clip) wv.set(p.clip); own.state('stop'); }
      own.clip = p.clip || null;
      pw.hidden = !p.clip; nr.hidden = !!p.clip;
      if (p.clip) fillCredit(cr, p.clip);
      else nr.innerHTML = icon('steth') + '<span>' + (p.note || M.norec || 'No recording for this spot.') + '</span>';
      if (doPlay && p.clip) play(own, p.clip);
    }
    btn.addEventListener('click', function () { if (own.clip) play(own, own.clip); });
    $$('.ls-views .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.v === view) return; if (LS.cur && LS.cur.owner === own) stop(); view = b.dataset.v; sel = null; render(); }); });
    render();
  }

  /* ============================================================ lscards */
  function Cards(host, data) {
    var C = data.lscards; base(data);
    host.classList.add('ls-cards');
    var narrow = window.matchMedia && window.matchMedia('(max-width: 600px)').matches;
    function dl(rows) { return '<dl class="ls-rows">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>'; }
    host.innerHTML = C.items.map(function (it) {
      var sv = it.sev || 'info';
      return '<article class="card ls-card ls-sev-' + esc(sv) + '" id="ls-' + esc(it.id) + '" style="' + sevVars(sv) + '">' +
        '<header class="ls-ch"><h3>' + esc(it.name) + '</h3>' + (it.tag || sv === 'critical' ? '<span class="ls-tag">' + emgBadge(sv) + esc(it.tag || '') + '</span>' : '') + '</header>' +
        (it.sub ? '<p class="ls-sub">' + esc(it.sub) + '</p>' : '') +
        (it.means ? '<p class="ls-means"><span class="ls-means-k">Means</span><span>' + it.means + '</span></p>' : '') +
        (it.clip ? '<div class="ls-pw"></div>' : '<p class="ls-norec">' + icon('steth') + '<span>' + (it.norec || 'No recording.') + '</span></p>') +
        (it.wvnote ? '<p class="fine ls-wvn">' + esc(it.wvnote) + '</p>' : '') +
        (it.variants ? '<div class="seg seg-sm ls-var" role="group" aria-label="Version of ' + esc(it.name) + '">' + it.variants.map(function (v, k) {
          return '<button type="button" class="seg-b" data-k="' + k + '" aria-pressed="' + (k ? 'false' : 'true') + '"><b>' + esc(v.label) + '</b></button>';
        }).join('') + '</div><p class="ls-vn fine" aria-live="polite">' + (it.variants[0].note || '') + '</p>' : '') +
        ((it.chips || it.diag || it.fig) ? '<div class="ls-meta">' + (it.chips ? '<ul class="ls-chips">' + it.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') +
          (it.fig ? it.fig : it.diag ? diagSVG(it.diag, it.name + ' diagram: inspiration ' + it.diag.i + ', expiration ' + it.diag.e + (it.diag.gap ? ', with a pause between' : '')) : '') + '</div>' : '') +
        (it.rows && it.rows.length ? dl(it.rows) : '') +
        (it.flag ? '<p class="ls-flag">' + icon('warn') + '<span>' + it.flag + '</span></p>' : '') +
        (it.more && it.more.length ? '<details class="ls-more"' + (narrow ? '' : ' open') + '><summary>More: ' + esc(it.more.map(function (r) { return r[0].toLowerCase(); }).join(', ')) + '</summary>' + dl(it.more) + '</details>' : '') +
        '</article>';
    }).join('');
    C.items.forEach(function (it) {
      var card = $('#ls-' + it.id, host);
      if (!it.clip) return;
      LS.names[it.clip] = it.name;
      var o = Player($('.ls-pw', card), it.clip, it.name, { h: 78, hp: 30 });
      if (it.variants) {
        it.variants.forEach(function (v) { LS.names[v.clip] = LS.names[v.clip] || it.name + ' (' + v.label + ')'; });
        $$('.ls-var .seg-b', card).forEach(function (b) {
          b.addEventListener('click', function () {
            // keep playing only if this card was actually playing (a paused card must not start on its own)
            var v = it.variants[+b.dataset.k], was = LS.cur && LS.cur.owner === o && LS.el && !LS.el.paused;
            pressed($$('.ls-var .seg-b', card), function (x) { return x === b; });
            o.setClip(v.clip, it.name + ' (' + v.label + ')');
            $('.ls-vn', card).innerHTML = v.note || '';
            if (was) play(o, v.clip);
          });
        });
      }
    });
  }

  /* ============================================================ lscompare: A/B */
  function Compare(host, data) {
    var C = data.lscompare; base(data);
    var pi = C.start || 0, a = C.presets[pi].a, b = C.presets[pi].b, seq = false;
    function label(c) { var o = find(C.options, c, 'clip'); return o ? o.label : c; }
    function sel(k) {
      return '<label class="ls-ab-s"><span class="ls-ab-k">' + k + '</span><select data-k="' + k + '" aria-label="Sound ' + k + '">' + C.options.map(function (o) {
        return '<option value="' + esc(o.clip) + '">' + esc(o.label) + '</option>';
      }).join('') + '</select></label>';
    }
    host.classList.add('ls-ab');
    host.innerHTML = (C.title ? '<h3 class="ls-h3">' + esc(C.title) + '</h3>' : '') + '<div class="card"><div class="ls-pre" role="group" aria-label="Preset pairs">' + C.presets.map(function (p, i) {
      return '<button type="button" class="chip-b chip-sm" data-i="' + i + '" aria-pressed="false">' + esc(p.label) + '</button>';
    }).join('') + '</div>' +
      '<div class="ls-ab-row" data-k="A">' + sel('A') + '<div class="ls-ab-p"></div></div>' +
      '<div class="ls-ab-row" data-k="B">' + sel('B') + '<div class="ls-ab-p"></div></div>' +
      '<div class="ls-ab-ctl"><button type="button" class="btn ls-ab-go" aria-pressed="false">' + icon('play') + '<span>Play A, then B</span></button></div>' +
      '<p class="ls-ab-d" aria-live="polite"></p></div>';
    var sa = $('select[data-k="A"]', host), sb = $('select[data-k="B"]', host);
    var pa = Player($('.ls-ab-row[data-k="A"] .ls-ab-p', host), a, 'A: ' + label(a), { h: 62, hp: 26 });
    var pb = Player($('.ls-ab-row[data-k="B"] .ls-ab-p', host), b, 'B: ' + label(b), { h: 62, hp: 26 });
    var go = $('.ls-ab-go', host);
    function setGo(on) { seq = on; go.setAttribute('aria-pressed', on ? 'true' : 'false'); go.innerHTML = icon(on ? 'pause' : 'play') + '<span>' + (on ? 'Stop' : 'Play A, then B') + '</span>'; }
    // wrap the owners so a manual tap cancels the A → B sequence
    [pa, pb].forEach(function (o) { var st = o.state; o.state = function (s) { st(s); if (s === 'stop' && seq && !(LS.cur && (LS.cur.owner === pa || LS.cur.owner === pb))) setGo(false); }; });
    go.addEventListener('click', function () {
      if (seq) { setGo(false); stop(); return; }
      setGo(true);
      play(pa, a, { restart: true, noLoop: true, onEnd: function () { if (!seq) return; setTimeout(function () { if (!seq) return; play(pb, b, { restart: true, noLoop: true, onEnd: function () { setGo(false); } }); }, 350); } });
    });
    function diffText() {
      var p = C.presets.filter(function (x) { return (x.a === a && x.b === b) || (x.a === b && x.b === a); })[0];
      $('.ls-ab-d', host).innerHTML = p ? p.diff : C.hint ? C.hint : 'Listen for: <b>continuous or popping?</b> · <b>high or low pitch?</b> · <b>inspiration or expiration?</b> Then look at the pitch maps.';
      pressed($$('.ls-pre .chip-b', host), function (x) { var q = C.presets[+x.dataset.i]; return q === p; });
    }
    function apply() {
      sa.value = a; sb.value = b;
      pa.setClip(a, 'A: ' + label(a)); pb.setClip(b, 'B: ' + label(b));
      setGo(false); diffText();
    }
    $$('.ls-pre .chip-b', host).forEach(function (x) { x.addEventListener('click', function () { var p = C.presets[+x.dataset.i]; a = p.a; b = p.b; apply(); }); });
    sa.addEventListener('change', function () { a = sa.value; apply(); });
    sb.addEventListener('change', function () { b = sb.value; apply(); });
    apply();
  }

  /* ============================================================ lsguide: decision guide */
  function Guide(host, data) {
    var G = data.lsguide; base(data);
    var trail = [];   // [{node, opt}]
    host.classList.add('ls-guide');
    host.innerHTML = (G.title ? '<h3 class="ls-h3">' + esc(G.title) + '</h3>' : '') + '<div class="card"><ol class="ls-gt" aria-label="Your answers"></ol><div class="ls-gq" aria-live="polite"></div>' +
      '<div class="ls-gc"><button type="button" class="btn btn-ghost btn-sm ls-gb">' + icon('left') + 'Back</button><button type="button" class="btn btn-ghost btn-sm ls-gr">' + icon('refresh') + 'Start over</button></div></div>';
    var q = $('.ls-gq', host), tl = $('.ls-gt', host), bk = $('.ls-gb', host), rs = $('.ls-gr', host);
    function at() { return trail.length ? trail[trail.length - 1].opt.to : G.start; }
    function render(focus) {
      var id = at(), node = G.nodes[id], leaf = G.leaves[id];
      tl.innerHTML = trail.map(function (t, i) {
        return '<li><button type="button" class="ls-gtb" data-i="' + i + '"><small>' + esc(G.nodes[t.node].q) + '</small><b>' + esc(t.opt.label) + '</b></button></li>';
      }).join('');
      $$('.ls-gtb', tl).forEach(function (b) { b.addEventListener('click', function () { trail = trail.slice(0, +b.dataset.i); render(true); }); });
      bk.disabled = !trail.length; rs.disabled = !trail.length;
      if (node) {
        q.innerHTML = '<p class="ls-gstep eyebrow">Step ' + (trail.length + 1) + '</p><h3 class="ls-gqh" tabindex="-1">' + esc(node.q) + '</h3>' + (node.hint ? '<p class="fine ls-ghint">' + node.hint + '</p>' : '') +
          '<div class="ls-go">' + node.opts.map(function (o, i) {
            return '<button type="button" class="ls-gopt" data-i="' + i + '"><b>' + esc(o.label) + '</b>' + (o.sub ? '<small>' + esc(o.sub) + '</small>' : '') + icon('right') + '</button>';
          }).join('') + '</div>';
        $$('.ls-gopt', q).forEach(function (b) { b.addEventListener('click', function () { trail.push({ node: id, opt: node.opts[+b.dataset.i] }); render(true); }); });
      } else if (leaf) {
        q.innerHTML = '<div class="ls-gl" style="' + sevVars(leaf.sev || 'info') + '"><p class="eyebrow">It is most likely</p>' + emgBadge(leaf.sev) + '<h3 class="ls-gqh" tabindex="-1">' + esc(leaf.name) + '</h3>' +
          (leaf.clip ? '<div class="ls-gp"></div>' : '') + '<p class="ls-gm">' + leaf.means + '</p>' + (leaf.more ? '<p class="fine">' + leaf.more + '</p>' : '') +
          (leaf.card ? '<a class="btn btn-sm btn-ghost" href="#ls-' + esc(leaf.card) + '">' + icon('right') + 'Open its card</a>' : '') +
          (leaf.link ? '<a class="btn btn-sm btn-ghost" href="' + esc(leaf.link.href) + '">' + icon('right') + esc(leaf.link.label) + '</a>' : '') + '</div>';
        if (leaf.clip) Player($('.ls-gp', q), leaf.clip, leaf.name, { h: 58, hp: 24 });
      }
      if (focus) { var h = $('.ls-gqh', q); if (h) h.focus({ preventScroll: true }); }
    }
    bk.addEventListener('click', function () { trail.pop(); render(true); });
    rs.addEventListener('click', function () { trail = []; render(true); });
    render(false);
  }

  /* ============================================================ lstable */
  function Table(host, data) {
    var T = data.lstable; base(data);
    host.classList.add('ls-tbl');
    host.innerHTML = (T.title ? '<h3 class="ls-h3">' + esc(T.title) + '</h3>' : '') +
      '<div class="card ls-tw" tabindex="0" role="region" aria-label="' + esc(T.title || 'Key differences') + ' table"><table><thead><tr>' + T.cols.map(function (c, i) {
      return '<th scope="col"' + (i ? '' : ' class="ls-t0"') + '>' + esc(c) + '</th>';
    }).join('') + '</tr></thead><tbody>' + T.rows.map(function (r, i) {
      return '<tr><th scope="row" class="ls-t0">' + (r.clip ? '<button type="button" class="ls-play ls-play-xs" data-i="' + i + '" aria-pressed="false" aria-label="Play: ' + esc(r.name) + '"><span class="ls-pi">' + icon('play') + '</span><span class="ls-pp">' + icon('pause') + '</span></button>' : '') + '<span>' + esc(r.name) + '</span></th>' +
        r.cells.map(function (c, k) { return '<td' + (k ? (c === '—' ? ' class="ls-te"' : '') : ' class="ls-tm"') + ' data-l="' + esc(T.cols[k + 1] || '') + '">' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>' + (T.note ? '<p class="fine">' + T.note + '</p>' : '') + '<p class="ls-cr ls-tbl-cr" aria-live="polite" hidden></p>';
    var cr = $('.ls-tbl-cr', host);
    if (T.rows.some(function (r) { return r.clip; })) groupCredit(cr); else cr.parentNode.removeChild(cr);   // no sounds: no credit line
    $$('.ls-play', host).forEach(function (b) {
      var r = T.rows[+b.dataset.i], o = makeOwner(b, null, r.name);
      b.addEventListener('click', function () { groupCredit(cr, r.clip, r.name); play(o, r.clip); });
    });
  }

  /* ============================================================ lsmatrix: put it together */
  function miniChest(fig) {
    // trachea shift in viewBox px; + = toward the viewer's LEFT = the patient's RIGHT (front view).
    // effusion / ptx are LEFT-sided → pushed to the patient's right (away); RLL collapse pulls to the patient's right (toward), smaller.
    var sh = { effusion: 6, ptx: 9, atel: 4 }[fig] || 0;
    var R = 'M58 30 Q40 34 32 62 Q26 92 26 124 Q44 130 64 122 L66 48 Z', L = 'M92 30 Q110 34 118 62 Q124 92 124 124 Q106 130 86 122 L84 48 Z';
    var s = '<path class="mc-body" d="M60 2 H90 L92 18 Q128 22 146 40 L148 146 H2 L4 40 Q22 22 58 18 Z"/>';
    var lungR = R, lungL = L, over = '';
    if (fig === 'copd') { lungR = 'M58 26 Q34 30 26 62 Q20 98 22 136 Q44 138 64 132 L66 46 Z'; lungL = 'M92 26 Q116 30 124 62 Q130 98 128 136 Q106 138 86 132 L84 46 Z';
      over = '<circle class="mc-bulla" cx="40" cy="56" r="7"/><circle class="mc-bulla" cx="110" cy="50" r="6"/><circle class="mc-bulla" cx="114" cy="72" r="4"/>'; }
    var under = '';   // drawn before the lungs (so the collapsed lung shows inside the air space)
    if (fig === 'ptx') { lungL = 'M90 50 Q100 56 102 74 Q104 98 98 112 Q92 116 86 112 L84 60 Z'; under = '<path class="mc-air" d="' + L + '"/>'; over = '<text class="mc-t" x="106" y="96">air</text>'; }
    if (fig === 'atel') { lungR = 'M58 30 Q40 34 32 62 Q28 84 30 104 Q46 108 64 100 L66 48 Z'; over = '<path class="mc-dense" d="M32 90 Q48 102 64 98 L64 104 Q46 110 30 104 Z"/><text class="mc-t" x="8" y="122">collapsed</text>'; }
    s += under + '<path class="mc-lung" d="' + lungR + '"/><path class="mc-lung" d="' + lungL + '"/>' + over;
    if (fig === 'consol') s += '<path class="mc-dense" d="M28 96 Q46 92 64 100 L64 122 Q44 130 26 124 Z"/><path class="mc-bronch" d="M56 104 L44 116 M52 106 L50 120"/>';
    if (fig === 'effusion') s += '<path class="mc-fluid" d="M86 92 Q104 86 122 98 Q124 110 124 124 Q106 130 86 122 Z"/><text class="mc-t" x="88" y="140">fluid</text>';
    if (fig === 'edema') s += '<path class="mc-haze" d="M30 104 Q46 96 64 102 L64 122 Q44 130 26 124 Z M86 102 Q104 96 120 104 L124 124 Q106 130 86 122 Z"/><ellipse class="mc-haze" cx="58" cy="76" rx="10" ry="16"/><ellipse class="mc-haze" cx="92" cy="76" rx="10" ry="16"/>';
    if (fig === 'ards') { var dots = [[38, 70], [46, 96], [54, 60], [36, 110], [56, 114], [104, 66], [112, 92], [96, 108], [116, 112], [100, 84], [44, 84], [108, 50]];
      s += dots.map(function (d) { return '<circle class="mc-haze" cx="' + d[0] + '" cy="' + d[1] + '" r="' + (6 + (d[0] % 3)) + '"/>'; }).join(''); }
    s += '<path class="mc-trach" d="M75 4 V' + 28 + ' Q75 36 ' + (75 - sh) + ' 44"/>';
    if (sh) s += '<path class="mc-arw" d="M' + (75 + (sh > 0 ? 6 : -6)) + ' 12 h' + (sh > 0 ? -12 : 12) + '" marker-end="url(#mcA)"/>';
    s += '<text class="mc-t mc-rl" x="6" y="14">R</text><text class="mc-t mc-rl" x="136" y="14">L</text>';
    return '<svg class="ls-mc" viewBox="0 0 150 150" aria-hidden="true"><defs><marker id="mcA" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" class="mc-arwh"/></marker></defs>' + s + '</svg>';
  }
  var DIR = { up: '▲', down: '▼', left: '◀', right: '▶' };
  function Matrix(host, data) {
    var M = data.lsmatrix; base(data);
    var cur = M.items[0].id;
    host.classList.add('ls-mx');
    host.innerHTML = (M.intro ? '<p class="hz-intro">' + M.intro + '</p>' : '') +
      '<div class="ls-mx-tabs" role="group" aria-label="Pick a condition">' + M.items.map(function (it) {
        return '<button type="button" class="hz-t" data-id="' + esc(it.id) + '" style="' + sevVars(it.sev || 'info') + '" aria-pressed="false"><b>' + esc(it.label) + '</b>' + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + emgBadge(it.sev) + '</button>';
      }).join('') + '</div><div class="card ls-mx-c" aria-live="polite"></div>';
    var box = $('.ls-mx-c', host);
    function render() {
      var it = find(M.items, cur);
      pressed($$('.ls-mx-tabs .hz-t', host), function (b) { return b.dataset.id === cur; });
      box.innerHTML = '<div class="ls-mx-g"><figure class="ls-mx-f">' + miniChest(it.fig) + '<figcaption class="fine">' + esc(it.figCap || 'Front view: patient’s right on your left.') + '</figcaption></figure>' +
        '<dl class="ls-mx-r">' + M.rows.map(function (r) {
          var cells = it.cells[r.key] || [];
          return '<div><dt>' + esc(r.label) + '</dt><dd>' + cells.map(function (c, k) {
            var t = (c.dir ? '<span class="ls-dir" aria-hidden="true">' + DIR[c.dir] + '</span>' : '') + esc(c.t);
            return c.clip ? '<button type="button" class="ls-fc" data-r="' + esc(r.key) + '" data-k="' + k + '" aria-pressed="false" aria-label="Play: ' + esc(c.t) + '">' + icon('play') + t + '</button>' : '<span class="ls-fc ls-fc-x">' + t + '</span>';
          }).join('') + '</dd></div>';
        }).join('') + '</dl></div>' + (it.note ? '<p class="ls-mx-n">' + icon('info') + '<span>' + it.note + '</span></p>' : '') +
        '<p class="ls-cr ls-mx-cr" aria-live="polite" hidden></p>';
      var cr = $('.ls-mx-cr', box);
      groupCredit(cr);
      $$('button.ls-fc', box).forEach(function (b) {
        var c = it.cells[b.dataset.r][+b.dataset.k], o = makeOwner(b, null, c.t);
        b.addEventListener('click', function () { groupCredit(cr, c.clip, c.t); play(o, c.clip); });
      });
    }
    $$('.ls-mx-tabs .hz-t', host).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.id; render(); }); });
    render();
  }

  /* ============================================================ lsperc: percussion notes (visual only, no audio) */
  function meter(lv) {
    if (!lv) return '';
    var s = '<span class="ls-pm" aria-hidden="true">';
    for (var k = 1; k <= 4; k++) s += '<i' + (k <= lv ? ' class="on"' : '') + '></i>';
    return s + '</span>';
  }
  function PercC(host, data) {
    var P = data.lsperc;
    var LAB = { pitch: 'Pitch', length: 'Length', loud: 'Loudness' };
    host.classList.add('ls-perc');
    host.innerHTML = '<div class="ls-pc-g">' + P.items.map(function (it) {
      var sv = it.sev || 'info';
      return '<article class="card ls-pc ls-sev-' + esc(sv) + '" id="ls-' + esc(it.id) + '" style="' + sevVars(sv) + '">' +
        '<header class="ls-ch"><h3>' + esc(it.name) + '</h3>' + (it.tag ? '<span class="ls-tag">' + esc(it.tag) + '</span>' : '') + '</header>' +
        (it.means ? '<p class="ls-means"><span class="ls-means-k">Means</span><span>' + it.means + '</span></p>' : '') +
        '<ul class="ls-pcm">' + ['pitch', 'length', 'loud'].map(function (k) {
          var v = (it.m || {})[k]; if (!v) return '';
          return '<li><span class="ls-pcm-k">' + LAB[k] + '</span><b>' + esc(v[0]) + '</b>' + meter(v[1]) + '</li>';
        }).join('') + '</ul>' +
        '<dl class="ls-rows">' + (it.found ? '<div><dt>Normally found</dt><dd>' + it.found + '</dd></div>' : '') +
        (it.abn ? '<div><dt>When abnormal</dt><dd>' + it.abn + '</dd></div>' : '') + '</dl></article>';
    }).join('') + '</div>' + (P.tryit ? '<aside class="card ls-try" aria-labelledby="ls-try-h"><h3 id="ls-try-h">' + icon('steth') + esc(P.tryit.title || 'Try it yourself') + '</h3>' +
      (P.tryit.intro ? '<p>' + P.tryit.intro + '</p>' : '') + '<ol class="ls-try-l">' + P.tryit.steps.map(function (st) {
        return '<li><b>' + esc(st.name) + '</b><span>' + st.where + '</span>' + (st.hear ? '<small>' + esc(st.hear) + '</small>' : '') + '</li>';
      }).join('') + '</ol>' + (P.tryit.foot ? '<p class="ls-try-f">' + P.tryit.foot + '</p>' : '') + '</aside>' : '');
  }

  /* ============================================================ lscredits: every recording, its source and licence */
  function Credits(host, data) {
    var C = data.lscredits; base(data);
    host.classList.add('refs', 'ls-credits'); host.id = 'sound-credits';
    var foot = $('footer [data-shock="refs"]');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(host, foot.nextSibling);   // sits right after the references
    function render() {
      var M = LS.meta || { clips: {}, sources: {} }, S = M.sources || {};
      host.innerHTML = '<h2>' + icon('phones') + esc(C.title || 'Sound credits') + '</h2>' + (C.intro ? '<p>' + C.intro + '</p>' : '') +
        '<ul class="ls-crs">' + Object.keys(S).filter(function (k) {   // onlyUsed: list only the sources of this page's items
          return !C.onlyUsed || C.items.some(function (it) { var m = M.clips[it.clip]; return m && m.credit && m.credit.src === k; });
        }).map(function (k) {
          var s = S[k], origin = s.origin || '';
          if (C.onlyUsed && origin) {   // drop origin clauses about named contributors of clips this page does not use
            var unused = Object.keys(M.clips).filter(function (id) {
              var c = M.clips[id].credit; return c && c.src === k && c.who && !C.items.some(function (it) { return it.clip === id; });
            }).map(function (id) { return M.clips[id].credit.who; });
            origin = origin.replace(/\.\s*$/, '').split('; ').filter(function (p) { return !unused.some(function (w) { return p.indexOf(w) >= 0; }); }).join('; ');
            if (origin) origin += '.';
          }
          return '<li><b>' + ext(s.url, s.name) + '</b>. ' + esc(s.owner || '') + '. ' +
            (s.lic ? 'License: ' + ext(s.licUrl, s.lic) + '. ' + (s.cite ? esc(s.cite) + ' ' : '') : '') +
            (s.perm ? 'Permission: “' + esc(s.perm.replace(/ \(Permissions,.*$/, '')) + '” ' : '') + (origin ? esc(origin) + ' ' : '') + esc(s.use || '') + '</li>';
        }).join('') + '</ul>' +
        '<div class="ls-crw" tabindex="0" role="region" aria-label="Sound credits table"><table class="ls-crt"><thead><tr><th scope="col">Sound</th><th scope="col">Recording</th>' +
        '<th scope="col">License / permission</th><th scope="col">Changes</th></tr></thead><tbody>' + C.items.map(function (it) {
          var m = M.clips[it.clip], c = m && m.credit, s = c && S[c.src];
          if (!c || !s) return '';
          return '<tr><th scope="row">' + esc(it.name) + '</th><td>' + ext(c.file, '“' + c.title + '”') + ', ' + esc(s.short) +
            (c.who ? '; contributor: ' + esc(c.who) : '') + (c.desc ? ' (' + esc(c.desc) + ')' : '') +
            (c.ann ? '; ' + ext(c.ann, c.annLabel || 'expert annotation') : '') + '</td><td>' +
            (s.lic ? ext(s.licUrl, s.lic) : 'theSimTech permission (non-commercial use)') + '</td><td>' + esc(c.changes) + '</td></tr>';
        }).join('') + '</tbody></table></div>' + (C.norec ? '<p>' + C.norec + '</p>' : '') + (C.note ? '<p class="refs-note">' + C.note + '</p>' : '');
    }
    render();
    (LS.ready || Promise.resolve()).then(render, function () {});
  }

  /* ============================================================ quiz play buttons (delegated: the quiz re-renders) */
  function fillQ(b) {
    if (b._ls) return b._ls;
    b.innerHTML = '<span class="ls-pi">' + icon('play') + '</span><span class="ls-pp">' + icon('pause') + '</span><span class="ls-ql">Play the sound</span><span class="ls-qbar" aria-hidden="true"><i></i></span>';
    var o = makeOwner(b, null, 'the sound for this question');
    o.bar = $('.ls-qbar i', b);
    b._ls = o; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Play: the sound for this question');   // fixed label; pressed = playing
    b.insertAdjacentHTML('afterend', '<span class="ls-cr ls-cr-q" hidden></span>');   // credit (no sound name: it would give the answer away)
    if (!LS.ready) load(LS.base || '../../assets/audio/lung-sounds/');
    fillCredit(b.nextElementSibling, b.getAttribute('data-clip'), 'q');
    return o;
  }
  if (window.MutationObserver) {
    new MutationObserver(function () { $$('.ls-qplay').forEach(fillQ); }).observe(document.documentElement, { childList: true, subtree: true });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ls-qplay');
    if (!b) return;
    if (!LS.ready) load(LS.base || '../../assets/audio/lung-sounds/');
    play(fillQ(b), b.getAttribute('data-clip'));
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden && LS.el && !LS.el.paused) LS.el.pause(); });

  window.LungSounds = { load: load, play: play, stop: stop, audio: audio, setLoop: setLoop, clips: function () { return LS.meta; },
    Player: Player, Wave: Wave, makeOwner: makeOwner, playBtnHTML: playBtnHTML, fillCredit: fillCredit, creditHTML: creditHTML, groupCredit: groupCredit,
    base: base, current: function () { return LS.cur; } };

  S.register('lsbar', Bar, 'lsbar');
  S.register('lsindex', Index, 'lsindex');
  S.register('lsmap', MapC, 'lsmap');
  S.register('lscards', Cards, 'lscards');
  S.register('lscompare', Compare, 'lscompare');
  S.register('lsguide', Guide, 'lsguide');
  S.register('lstable', Table, 'lstable');
  S.register('lsmatrix', Matrix, 'lsmatrix');
  S.register('lsperc', PercC, 'lsperc');
  S.register('lscredits', Credits, 'lscredits');
})();
