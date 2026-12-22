/*!
 * ShockUI — reusable, data-driven interactive components for the ICU Training
 * shock modules. Pure vanilla JS, no dependencies, works offline.
 *
 * HOW A PAGE USES IT
 *   1. Load shock.css, a page data file (e.g. hypovolemic-data.js) that sets
 *      `window.SHOCK_DATA = {...}`, then this file.
 *   2. Either put one <div data-shock="page"></div> in <body> (the hero, sticky nav and
 *      every section are then built from data.page), or hand-write sections that contain
 *      empty containers such as <div data-shock="bedside"></div>.
 *   3. Call `ShockUI.mount(window.SHOCK_DATA)`. A component whose data key is missing is
 *      skipped with a console.warn (never a silent blank).
 *   A new shock page (e.g. cardiogenic) = copy hypovolemic.html, write a new data file.
 *
 * TEXT FIELDS: plain text is escaped. Fields marked (html) below are inserted as HTML so
 * they may use <b>, <i>, &lt; ... Keep every label short: 2–6 words, bullets ≤ 1 line.
 *
 * DATA FORMAT  (? = optional)
 *   page      { title, lead?, eyebrow?, crumbs?:[{label, href?}], hero?:['#dark','#mid','#accent'],
 *               format?:{type:'full'|'standard'|'quick', min (minutes), label?}  (hero badge "Lesson format: Standard · ~25 min";
 *                 the three formats are specified in assets/lesson/lesson.js),
 *               chips?:[{label, dir:'up'|'down'|'nl'|'up/nl'|'down/nl'|'var', nl?:'2–6'} | 'text'],
 *               sections:[{id, nav, title, sub? ('{quizCount}' is replaced), components:[names] ('name@key' = another
 *                          instance of a component fed from data[key], e.g. 'calc@calcAna', 'classify@warmCold'),
 *                          links?:[{label, href, ghost?}] }] }
 *   causes    [{group, color, icon?, items:[{icon, label, note}]}]   (data.causesLayout?: 'list' = compact rows, icon left)
 *   bedside   { stageTitle, teaching (html), pearls?:[{icon, text (html)}],
 *               monitorTitle?, bagLabel?, mapTarget? (default 65),
 *               extras?: ['pp','si','uo','cr','temp','lact', ...] (monitor tiles; or {key,label,unit,dec,calc}),
 *               hemo?: {title, keys:['cvp','pawp','ci','svr','scvo2','svo2','co']}  (2nd monitor row),
 *               ranges?: {hr:{lo,hi,critLo,critHi}, map, spo2, rr, temp, uo, cr, pp, lact, si, cvp, ...},
 *               stages: [{ id, label, short, col? (short column header), sub?, tag?,
 *                          sev:'normal|mild|moderate|severe|critical',
 *                          vitals:{hr,sbp,dbp,spo2,rr,temp,uo,cr,pleth(0-1), + any extras/hemo key},
 *                          patient:{see Patient params}, info:{<infoRow key>: text} }],
 *               infoRows:[{key,label}], infoTitle?, infoNote? (html),
 *               signs?:[{label, from (stage index), early?, late?} | {label, at:[stage indices] (explicit cells, e.g. stages = causes)}]
 *                 (optional: leave out for a shorter bedside = teaching + pearls card without the grid),
 *               signsTitle? (default 'Early → late signs'), signsIcon?,
 *               zoom?:[{label, icon?, viewBox:'x y w h'}]  (close-up crops of the patient),
 *               hotspots:[{id, x, y (pin, patient viewBox 640x420), ax?, ay? (leader-line target),
 *                          icon, title, short?, look:[..], now:[text per stage], demo?:'caprefill'}] }
 *   Patient params (all 0–1 unless noted): pallor, mottle, sweat, cyan, mental (0–4), neck (-1 flat .. 1 JVD),
 *               urine (bag level), conc, dry, edema, crackles, rr (breaths/min),
 *               flush (warm/red skin), hives, lipEdema, trachea (-1..1 deviation), airway ('nc' | 'hfnc' | 'ett' | 'niv' | 'mask' | 'venturi' | 'nrb': cannula /
 *               high-flow cannula / endotracheal tube with ventilator circuit / NIV full-face mask with circuit / simple O₂ mask /
 *               Venturi mask (jet adaptor) / non-rebreather mask (reservoir bag); default none)
 *   body      { gauge?: {label, color} | false, baseline?:{hr,sv,svr,map},
 *               steps:[{title, text (html, ONE short line), parts:[ids], labels?:[{part, text}] (tags drawn on the map),
 *                       heart?:{hr, sv, svr, map} (CO = HR × SV gauge; CO computed),
 *               state:{vol|gauge, hr, constrict, dilate, shunt, leak, congestion, contractility, enlarged, fail,
 *                      signals:['sns','raas','adh']} }] }
 *               part ids: brain, pituitary, baro, heart, lungs, aorta, veins, kidneys, adrenals,
 *                         adrenalM, adrenalC, gut, skin, liver, pericardium, pa
 *   cell      { points:[{o2, lactate, ph}], phases:[{min, label, chip?, atp, sev, text,
 *               mito:'on|mixed|off', pumpFail?, swell?, lysis?}] }
 *   fix       { steps:[{icon, title, bullets:[html], warn? (html), visual?:'gauges'|'plr'|'mtp', more? (html)}] }
 *   tiles     [{icon, sev, title, big?, text (html)}]
 *   triad     { title, center, intro, corners:[{icon, label, points:[html]}] }  (3 corners)
 *   fluids    { items:[{id, name, kind, tag?, tonic?, color?, fill?, dist?:{iv,is,ic}, use:[html], se:[html],
 *               watch:[html], comp?:{na,cl,k,ca,other}}], scenarios?:[{id,label,icon,picks[],avoid?[],note (html)}],
 *               kinds?:{name:['Label','#color']}, labels?:{scenario,dist,use,avoidUse,se,watch,compare,...} }
 *   sim       { scenarios:[{id,label,sub?,bag?,start (html)}], actions:[{id,label,icon,kind,enabled?(st)}],
 *               init(scn)->state, act(state,id)->{text (html), sev}, derive(state)->{vitals, patient,
 *               alerts:[{sev,text(html)}], labs:[{label,value,sev,dir?}], totals:[{label,value}], overload},
 *               checks:[{label, hint: text | fn(v,st,d), test(v,st,d) -> true|false|null (info)}],
 *               monitor?:{extras, hemo, title, mapTarget}, labels?:{scenario,actions,checks,labs,timeline,reset},
 *               ranges? }   Helpers for the model: ShockUI.simKit.{stageInterp, ease, map, clamp}
 *               GUIDED MODE (default when any scenario has `steps`; a "Free play" toggle restores the plain sim):
 *               scenario.steps:[{id, label (2-3 words, tracker chip), cue: text | fn(st,d,g) (1-line patient state),
 *                 ask?: text (default "What's next?"),
 *                 accept?: [action ids] | fn(st,d,g)  (any ONE is correct; equally-correct alternatives),
 *                 all?: [action ids] | fn(st,d,g)  (order-flexible group: every id once, any order),
 *                 until?: fn(st,d,g) -> bool  (repeat `accept` until true; checked after each correct action),
 *                 parallel?: true  (may also be done while the step before it is still open),
 *                 anytime?: true | fn(st,d,g)  (may be done EARLY, at any earlier step, while it is still open;
 *                   e.g. time-critical drugs. Not for all/until steps),
 *                 ok?: [ids] (acceptable, applied, but does not advance), okWhy?: {id: text|fn},
 *                 why: text | {id: text|fn} | fn(st,d,g,id)  ("Correct: ..." line, read after the action),
 *                 wrong?: {id: text | fn(st,d,g)} }]
 *               Tracker chips show only the step NUMBER until a step is done (then its label), so the
 *               labels never give the next answer away.
 *               scenario.summary?: fn(st,d) -> html (one clinical wrap-up line on the completion card).
 *               actions[].short?: short label for the completion recap.
 *               scenario.wrong?: {id: text|fn} (scenario-wide wrong rationales), labels.intro/wrong (defaults).
 *               g = {last: last correct action id, done: [ids done in this step]}. In guided mode a wrong action
 *               is NOT applied (patient unchanged) and counts as a retry. actions[].guided:true = shown in guided only.
 *               actions[].only?:[scenario ids] = action shown only in those scenarios (default: all).
 *   quiz      [{tag?, plan?, q, options:[..], answer:index, why}
 *              |{type:'sata', ..., answer:[indices]}  |{type:'monitor', vitals:{...}, extras?:[keys], ...}]
 *              plan = exam test-plan item(s) the question maps to (text or [text]); shown after answering.
 *              fig? (html, e.g. an SVG waveform shown above the question), figCap? (html).
 *   journey   { src (iframe URL, e.g. 'journey-x.html?embed=1'), title, href? (full-screen page; default = src
 *               without ?embed), caption? (html), aspect?:{narrow:'9:16', wide:'16:9'}, maxVh? (default 85),
 *               openLabel? }   Lazy-loaded <iframe>; src is set only after the host page has loaded.
 *   exam      { title?, source? (text), groups:[{label, icon?, items:[text | {text, href} (chip is a link)]}] }  (test-plan chips)
 *   refs      { list:[text], note? (text), disclaimer }
 *   Overview types items: {name, icon, line, href?, badge? (link badge text, default 'Open')}
 *   Overview page: scale (data.scale: normal/shock/formula html), types, circuit, profiles, guess (data.profiles)
 *
 * PUBLIC API: ShockUI.mount, register(name, fn, dataKey) (add-on components, e.g. assets/cardio/cardio.js),
 *             addRhythm(id, {label, pulseless?, wave(gt, hr, res), beat?(gt, hr)}) (add-on monitor rhythms; see Monitor), util,
 *             Monitor (vitals.rhythm / st / lead: see Monitor), Patient, icon, components, SEV, SEV_T, simKit, ranges
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------ utils */
  var RMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function reduced() { return RMQ.matches || document.documentElement.classList.contains('rm'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  var uidN = 0;
  function uid(p) { uidN += 1; return (p || 'u') + uidN; }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function mixRGB(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  function rgb(c) { return 'rgb(' + c.map(function (v) { return Math.round(v); }).join(',') + ')'; }
  function interpPts(pts, key, x, yk) {
    // pts sorted by key ascending
    if (x <= pts[0][key]) return pts[0][yk];
    for (var i = 1; i < pts.length; i++) {
      if (x <= pts[i][key]) {
        var a = pts[i - 1], b = pts[i];
        return lerp(a[yk], b[yk], (x - a[key]) / (b[key] - a[key]));
      }
    }
    return pts[pts.length - 1][yk];
  }
  // SEV = bright fills/borders. SEV_T = text-safe versions (>= 4.5:1 on white) for any `color:` use.
  var SEV = { normal: '#2f9e44', mild: '#d9a400', moderate: '#f08c00', severe: '#e8590c', critical: '#c92a2a', info: '#1971c2' };
  var SEV_T = { normal: '#2b8a3e', mild: '#8f6b00', moderate: '#b35c00', severe: '#c2410c', critical: '#c92a2a', info: '#1864ab' };
  var SEV_INK = { mild: '#10233a', moderate: '#10233a' }; // icon/text colour ON a bright SEV fill
  function sevVars(s) { return '--sev:' + (SEV[s] || SEV.info) + ';--sev-t:' + (SEV_T[s] || SEV_T.info) + ';--sev-ink:' + (SEV_INK[s] || '#fff'); }
  function warn(msg) { if (window.console && console.warn) console.warn('ShockUI: ' + msg); }
  var ARW = { up: ['▲', 'Increased', 'up'], down: ['▼', 'Decreased', 'down'], nl: ['↔', 'Normal', 'nl'], 'up/nl': ['▲/↔', 'Increased or normal', 'up'], 'down/nl': ['▼/↔', 'Decreased or normal', 'down'], var: ['±', 'Variable', 'nl'] };
  function arrowCell(v) { var a = ARW[v] || ARW.nl; return '<span class="arw arw-' + a[2] + '" title="' + a[1] + '"><span aria-hidden="true">' + a[0] + '</span><span class="sr-only">' + a[1] + '</span></span>'; }

  /* ------------------------------------------------------------ simulator helpers (for data files) */
  var simKit = {
    // Interpolate stages[i][group][key] along `anchors` (blood-loss fractions, one per stage).
    stageInterp: function (stages, anchors, f, group, key) {
      if (f <= anchors[0]) return stages[0][group][key];
      for (var i = 1; i < anchors.length && i < stages.length; i++) {
        if (f <= anchors[i]) {
          var t = (f - anchors[i - 1]) / (anchors[i] - anchors[i - 1]);
          return lerp(stages[i - 1][group][key], stages[i][group][key], t);
        }
      }
      return stages[Math.min(stages.length, anchors.length) - 1][group][key];
    },
    // Move `cur` a fraction `k` of the way toward `target` (e.g. lactate clearance per step).
    ease: function (cur, target, k) { return cur + (target - cur) * (k == null ? 0.5 : k); },
    // MAP rounded the same way the monitor shows it, so checks, log and screen always agree
    map: function (v) { return Math.round(v.dbp + (v.sbp - v.dbp) / 3); },
    clamp: clamp
  };

  /* ------------------------------------------------------------ icons (24x24 stroke) */
  /* Some icons below are adapted from Lucide (ISC) / Feather (MIT); see assets/vendor/THIRD-PARTY-NOTICES.txt */
  var IC = {
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    syringe: '<path d="m18 2 4 4M17 7l3-3M19 9l-8.7 8.7a2 2 0 0 1-2.8 0l-.2-.2a2 2 0 0 1 0-2.8L16 4M9 11l4 4M5 19l-3 3M14 4l6 6"/>',
    bandage: '<rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M10 10h.01M14 14h.01M10 14h.01M14 10h.01"/>',
    bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
    lungs: '<path d="M12 4v8M12 12l-3 3M12 12l3 3M8.5 7C6 7 3 11 3 16c0 2 1 3 2.5 3S9 18 9 16V9.5M15.5 7C18 7 21 11 21 16c0 2-1 3-2.5 3S15 18 15 16V9.5"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10"/>',
    drop: '<path d="M12 2.7S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.7 12 2.7z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
    blood: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M12 17v5M9 8h6M9 11.5h6"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    brain: '<path d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.1A3 3 0 0 0 4.5 9a3 3 0 0 0 .5 5.5A3 3 0 0 0 9 19.5 2.5 2.5 0 0 0 12 20V4.5A2.5 2.5 0 0 0 9.5 2zM14.5 2A2.5 2.5 0 0 1 17 4.5v.1A3 3 0 0 1 19.5 9a3 3 0 0 1-.5 5.5 3 3 0 0 1-4 5 2.5 2.5 0 0 1-3 .5"/>',
    kidney: '<path d="M15 4c-4 0-8 3-8 8s4 8 8 8c3 0 4-2 4-4s-2-3-2-4 2-2 2-4-1-4-4-4z"/><path d="M7 12H3"/>',
    thermo: '<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/>',
    warn: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    car: '<path d="M5 17h14M3 17v-5l2.5-5h13L21 12v5M7 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0M3 12h18"/>',
    gi: '<path d="M8 2v4c0 3 2 4 2 6s-4 2-4 6a4 4 0 0 0 8 0c0-2 2-3 4-3s3-2 3-4-2-4-4-4-3 1-4 1"/>',
    scalpel: '<path d="M3 21 13 11l3 3-8 7H3zM13 11l6-6a2 2 0 0 1 3 3l-6 6"/>',
    droplets: '<path d="M7 16.3c2.2 0 4-1.8 4-4.1 0-1.2-.6-2.3-1.8-3.3S7.2 6.4 7 5.3c-.2 1.1-.9 2.6-2.2 3.6S3 11 3 12.2c0 2.3 1.8 4.1 4 4.1zM12.6 6.6A11 11 0 0 0 14 3.5c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.9 5"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.3 1.4 1.3 2.8 2.5 2.8z"/>',
    cube: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8"/>',
    glass: '<path d="M5 3h14l-2 18H7L5 3zM6 8h12"/>',
    waves: '<path d="M2 7c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2M2 13c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2M2 19c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2"/>',
    pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/>',
    face: '<circle cx="12" cy="12" r="9"/><path d="M8.5 15.5s1.2-1 3.5-1 3.5 1 3.5 1M9 9.5h.01M15 9.5h.01"/>',
    steth: '<path d="M5 3v6a5 5 0 0 0 10 0V3M10 14v2a5 5 0 0 0 10 0v-3"/><circle cx="20" cy="11" r="2"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    legs: '<path d="M3 20h18M5 16h7l7-8"/><circle cx="5" cy="13" r="2"/>',
    cell: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM20 17v4H6.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>',
    snow: '<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/>',
    ph: '<rect x="3" y="4" width="18" height="16" rx="3"/><text x="12" y="15.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" stroke="none" font-family="system-ui,sans-serif">pH</text>',
    clot: '<path d="M12 2.7S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.7 12 2.7z"/><path d="M9 13l6 4M15 13l-6 4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    pump: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/><path d="M7 12h2l1.5-3 2 6 1.5-3h3"/>',
    tank: '<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3v12c0 1.7-3.6 3-8 3s-8-1.3-8-3z"/><path d="M4 13c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    pipes: '<path d="M3 8h6a3 3 0 0 1 3 3v2a3 3 0 0 0 3 3h6M3 4v8M21 12v8"/>',
    block: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    bee: '<path d="M12 7a4 4 0 0 1 4 4v4a4 4 0 0 1-8 0v-4a4 4 0 0 1 4-4zM8 12h8M8 15.5h8M10 4 8.5 2.5M14 4l1.5-1.5"/><path d="M8 10 3 8M16 10l5-2"/>',
    spine: '<path d="M10 2h4v4h-4zM10 8h4v4h-4zM10 14h4v4h-4zM11 20h2v2h-2zM8 4H6M18 4h-2M8 10H6M18 10h-2M8 16H6M18 16h-2"/>',
    virus: '<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M4.9 19.1l3.5-3.5M15.6 8.4l3.5-3.5"/>',
    gland: '<path d="M7 9c0-3 2-5 5-5s5 2 5 5c0 4-2 6-2 9H9c0-3-2-5-2-9z"/><path d="M9 21h6"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    play: '<path d="m6 4 14 8-14 8z"/>'
  };
  function icon(name, cls) {
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (IC[name] || IC.info) + '</svg>';
  }

  /* ------------------------------------------------------------ section nav */
  function Nav(host, data) {
    var secs = $$('section[data-nav]'), bk = data && data.backnav && data.backnav.back;
    host.classList.add('snav');
    host.setAttribute('aria-label', 'Sections');
    host.innerHTML = (bk ? '<a class="snav-back" href="' + esc(bk.href) + '" title="Back to ' + esc(bk.label) + '">' + icon('left') + '<span class="snav-bl">' + esc(bk.label) + '</span><span class="sr-only"> (back)</span></a>' : '') + '<ol class="snav-list">' + secs.map(function (s, i) {
      return '<li><a href="#' + s.id + '" data-i="' + i + '"><span class="snav-n">' + (i + 1) + '</span>' + esc(s.getAttribute('data-nav')) + '</a></li>';
    }).join('') + '</ol>';
    var links = $$('.snav-list a', host);
    function setActive(i) {
      links.forEach(function (a, j) {
        var on = i === j;
        a.classList.toggle('on', on);
        if (on) { a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); }
      });
      var a = links[i];
      if (a && a.scrollIntoView && host.scrollWidth > host.clientWidth) {
        var list = a.parentNode.parentNode;
        var left = a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2;
        list.scrollTo({ left: left, behavior: reduced() ? 'auto' : 'smooth' });
      }
    }
    if ('IntersectionObserver' in window) {
      var vis = {};
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (e) { vis[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0; });
        var best = -1, bi = -1;
        secs.forEach(function (s, i) { if ((vis[s.id] || 0) > best && vis[s.id] > 0) { best = vis[s.id]; bi = i; } });
        if (bi < 0) {                       // nothing in the reading band (e.g. at the very bottom): last section above it
          secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < window.innerHeight * 0.3) bi = i; });
        }
        if (bi >= 0) setActive(bi);
      }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.01, 0.2, 0.5, 1] });
      secs.forEach(function (s) { io.observe(s); });
    }
  }

  /* ------------------------------------------------------------ bedside monitor */
  // Normal ranges: standard adult reference ranges (hemodynamics per Hartjes 2023 / Johnson 2023). Any page can override via data.
  var DEF_RANGES = {
    hr: { lo: 60, hi: 100, critLo: 40, critHi: 130 },
    map: { lo: 70, hi: 105, critLo: 65 },
    spo2: { lo: 94, critLo: 90 },
    rr: { lo: 12, hi: 20, critLo: 8, critHi: 30 },
    temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 },
    uo: { lo: 35, critLo: 20 },
    cr: { hi: 2, critHi: 4 },
    pp: { lo: 30, critLo: 20 },
    lact: { hi: 2, critHi: 4 },
    si: { hi: 0.9, critHi: 1.3 },
    cvp: { lo: 2, hi: 6 },
    pawp: { lo: 8, hi: 12, critHi: 18 },
    co: { lo: 4, hi: 8 },
    ci: { lo: 2.5, hi: 4.0, critLo: 2.0 },
    svr: { lo: 800, hi: 1200 },
    scvo2: { lo: 70, hi: 80, critLo: 60 },
    svo2: { lo: 60, hi: 75, critLo: 50 }
  };
  // Extra tiles a monitor can show. A page may pass its own {key,label,unit,dec,calc} objects too.
  function fmtCR(c) { if (c == null || isNaN(c)) return '--'; if (c < 2) return '&lt;2 s'; if (c >= 5) return '&gt;5 s'; return Math.round(c) + ' s'; }
  var EXDEF = {
    pp: { label: 'Pulse pressure', unit: 'mmHg', calc: function (v) { return v.sbp - v.dbp; } },
    temp: { label: 'Temp', unit: '°C', dec: 1 },
    uo: { label: 'Urine', unit: 'mL/h' },
    cr: { label: 'Cap refill', unit: '', fmt: fmtCR },
    lact: { label: 'Lactate', unit: 'mmol/L', dec: 1 },
    si: { label: 'Shock index', unit: 'HR ÷ SBP', dec: 2, calc: function (v) { return v.hr / Math.max(1, v.sbp); } },
    cvp: { label: 'CVP', unit: 'mmHg' },
    pawp: { label: 'PAWP', unit: 'mmHg' },
    co: { label: 'CO', unit: 'L/min', dec: 1 },
    ci: { label: 'CI', unit: 'L/min/m²', dec: 1 },
    svr: { label: 'SVR', unit: 'dyn·s/cm⁵' },
    scvo2: { label: 'ScvO₂', unit: '%' },
    svo2: { label: 'SvO₂', unit: '%' }
  };
  function exDef(x) {
    var k = typeof x === 'string' ? x : x.key;
    return Object.assign({ key: k, label: k.toUpperCase(), unit: '' }, EXDEF[k] || {}, typeof x === 'string' ? {} : x);
  }
  function rangeStatus(r, v) {
    if (!r || v == null || isNaN(v)) return 'ok';
    if ((r.critLo != null && v < r.critLo) || (r.critHi != null && v > r.critHi)) return 'crit';
    if ((r.lo != null && v < r.lo) || (r.hi != null && v > r.hi)) return 'warn';
    return 'ok';
  }
  function rangeDir(r, v) {
    if (!r || v == null || isNaN(v)) return '';
    if ((r.lo != null && v < r.lo) || (r.critLo != null && v < r.critLo)) return 'low';
    if ((r.hi != null && v > r.hi) || (r.critHi != null && v > r.critHi)) return 'high';
    return '';
  }
  function gauss(x, m, s) { var d = (x - m) / s; return Math.exp(-0.5 * d * d); }
  function ecgAt(t, T) {
    var tT = 0.17 + 0.2 * Math.sqrt(T);
    return 0.12 * gauss(t, 0.06, 0.022) - 0.12 * gauss(t, 0.152, 0.008) + 1.0 * gauss(t, 0.17, 0.011) -
      0.26 * gauss(t, 0.188, 0.009) + 0.28 * gauss(t, tT, 0.042);
  }
  // Rhythm library for the monitor's lead strip (vitals.rhythm). 'sinus' (default) | 'vf' | 'vt' | 'chb' (complete
  // heart block, narrow junctional escape) | 'chbw' (wide ventricular escape) | 'asys'. vitals.st = ST shift in mm.
  var PULSELESS = { vf: 1, asys: 1, pvt: 1 };
  var RHY_LABEL = { sinus: '', vf: 'VF', vt: 'VT', pvt: 'pulseless VT', chb: '3° AV block', chbw: '3° AV block', asys: 'Asystole' };
  // Add-on rhythms (generic, backward-compatible): ShockUI.addRhythm(id, {label, pulseless?, wave(gt, hr, res) -> mV
  // (sinus R ≈ 1), beat?(gt, hr) -> {since (s since the last PERFUSED beat), rr (s)} (ART + pleth follow it)}).
  // Built-in ids above are never replaced. Used by assets/cardio/cardio.js (rhythm library: AF, flutter, paced ...).
  var RHY_EXT = {};
  function addRhythm(id, def) {
    if (!id || !def || !def.wave || RHY_LABEL.hasOwnProperty(id) && !RHY_EXT[id]) return false;
    RHY_EXT[id] = def; RHY_LABEL[id] = def.label || ''; if (def.pulseless) PULSELESS[id] = 1; else delete PULSELESS[id];
    return true;
  }
  function sig(x) { return 1 / (1 + Math.exp(-x)); }
  function wideQRS(t) { return 0.85 * gauss(t, 0.12, 0.035) - 0.55 * gauss(t, 0.2, 0.04) - 0.3 * gauss(t, 0.36, 0.06); }
  function ecgRhythm(rh, t, T, gt, ap, st, res) {
    if (RHY_EXT[rh]) return RHY_EXT[rh].wave(gt, 60 / T, res || 0.01);
    if (rh === 'vf') return 0.1 + (0.6 + 0.4 * Math.sin(2 * Math.PI * 0.45 * gt)) * (0.2 * Math.sin(2 * Math.PI * 5.1 * gt) + 0.12 * Math.sin(2 * Math.PI * 3.3 * gt + 1) + 0.07 * Math.sin(2 * Math.PI * 7.7 * gt + 2));
    if (rh === 'asys') return 0.015 * Math.sin(2 * Math.PI * 0.7 * gt);
    if (rh === 'vt' || rh === 'pvt') return 0.95 * Math.sin(2 * Math.PI * t / T) * (0.75 + 0.25 * Math.sin(2 * Math.PI * t / T * 2 + 1));
    var p = 0;
    if (rh === 'chb' || rh === 'chbw') {
      p = 0.12 * gauss(ap % 0.72, 0.06, 0.022);
      return p + (rh === 'chbw' ? wideQRS(t) : ecgAt(t, T) - 0.12 * gauss(t, 0.06, 0.022));
    }
    var e = ecgAt(t, T);
    if (st) {
      var tT = 0.17 + 0.2 * Math.sqrt(T);
      e += st * 0.1 * sig((t - 0.196) / 0.004) * (1 - sig((t - (tT + 0.07)) / 0.022)) + (st > 0 ? st * 0.03 * gauss(t, tT, 0.05) : 0);
    }
    return e;
  }
  function pulseShape(q, T, up, notch) {
    // q: time since upstroke start (s), wrapped into [0,T). returns 0..1
    if (q < 0) q += T;
    if (q < up) return 0.5 - 0.5 * Math.cos(Math.PI * q / up);
    var tau = 0.26, span = Math.max(0.05, T - up);
    var e = Math.exp(-(q - up) / tau), e1 = Math.exp(-span / tau);
    var s = (e - e1) / (1 - e1);
    if (notch) {
      var nt = Math.min(0.3, 0.6 * T);
      s += -0.09 * gauss(q, nt, 0.014) + 0.07 * gauss(q, nt + 0.035, 0.03);
    }
    return s;
  }

  /* Monitor(host, opts)
   *   opts.ranges     normal ranges (merged over DEF_RANGES)
   *   opts.extras     tiles under the waves: ['pp','temp','uo','cr','lact','si', ...] or {key,label,unit,dec,calc}
   *   opts.hemo       optional 2nd row {title:'Central line / PA catheter', keys:['cvp','pawp','ci','svr','scvo2']}
   *   opts.mapTarget  dashed target line on the ART wave (default 65)
   *   opts.title, opts.compact
   * returns { set(vitals, {silent}) } — vitals: hr,sbp,dbp,spo2,rr,pleth(0-1) + any extra keys.
   *   optional: rhythm ('sinus'|'vf'|'vt'|'pvt'|'chb'|'chbw'|'asys'; VF/pVT/asystole = no pulse: flat ART + pleth,
   *   numbers '--'), st (ST shift in mm on the lead strip), lead (strip label, default 'II'), rhythmLabel (text),
   *   ecgAmp (QRS voltage multiplier, e.g. 0.45 = low voltage), alternans (0–1: electrical alternans),
   *   paradox (mmHg: inspiratory fall of the ART wave = pulsus paradoxus). Pass 0 / 1 to clear them on a later set(). */
  function Monitor(host, opts) {
    opts = opts || {};
    var ranges = Object.assign({}, DEF_RANGES, opts.ranges || {});
    var extras = (opts.extras || ['pp', 'temp', 'uo', 'cr']).map(exDef);
    var hemo = opts.hemo && opts.hemo.keys ? { title: opts.hemo.title || '', keys: opts.hemo.keys.map(exDef) } : null;
    var allEx = extras.concat(hemo ? hemo.keys : []);
    var mapT = opts.mapTarget == null ? 65 : opts.mapTarget;
    function tile(d) {
      return '<div class="mx" data-k="' + d.key + '"><span class="mx-l">' + esc(d.label) + '</span><b class="mx-v" data-v="' + d.key + '">--</b>' +
        '<span class="mx-u">' + esc(d.unit) + '</span><span class="flag" aria-hidden="true"></span></div>';
    }
    host.classList.add('mon');
    if (opts.compact) host.classList.add('mon--compact');
    host.innerHTML =
      '<div class="mon-bar"><span class="mon-bed">' + esc(opts.title || 'ICU · Bed 7') + '</span>' +
      '<span class="mon-alarm" aria-hidden="true">' + icon('warn') + '<span>ALARM</span></span>' +
      '<span class="mon-clock" aria-hidden="true"></span></div>' +
      '<div class="mon-main"><div class="mon-waves"><canvas aria-hidden="true"></canvas>' +
      '<span class="wl wl-1">II</span><span class="wl wl-2">ART</span><span class="wl wl-3">Pleth</span><span class="wl wl-4">Resp</span>' +
      '<span class="map-line" aria-hidden="true"><i>MAP ' + esc(mapT) + '</i></span></div>' +
      '<div class="mon-nums">' +
      '<div class="mn mn-hr" data-k="hr"><span class="mn-l"><span>HR</span><span class="beat">' + icon('heart') + '</span><span class="flag" aria-hidden="true"></span></span><b class="mn-v" data-v="hr">--</b></div>' +
      '<div class="mn mn-art" data-k="map"><span class="mn-l"><span>ART</span><span class="flag" aria-hidden="true"></span></span><b class="mn-v"><span data-v="sbp">--</span>/<span data-v="dbp">--</span></b><span class="mn-s">(<span data-v="map">--</span>)</span></div>' +
      '<div class="mn mn-sp" data-k="spo2"><span class="mn-l"><span>SpO₂</span><span class="flag" aria-hidden="true"></span></span><b class="mn-v" data-v="spo2">--</b></div>' +
      '<div class="mn mn-rr" data-k="rr"><span class="mn-l"><span>RR</span><span class="flag" aria-hidden="true"></span></span><b class="mn-v" data-v="rr">--</b></div>' +
      '</div></div>' +
      '<div class="mon-extra">' + extras.map(tile).join('') + '</div>' +
      (hemo ? '<div class="mon-hemo"><span class="mon-hemo-t">' + esc(hemo.title) + '</span><div class="mon-extra">' + hemo.keys.map(tile).join('') + '</div></div>' : '') +
      '<p class="sr-only" aria-live="polite" aria-atomic="true"></p>';

    var cv = $('canvas', host), ctx = cv.getContext('2d');
    var waves = $('.mon-waves', host), mapLine = $('.map-line', host);
    var live = $('p.sr-only', host), beatEl = $('.beat', host), clockEl = $('.mon-clock', host), wl1 = $('.wl-1', host);
    var W = 0, H = 0, dpr = 1, x = 0, prev = null, tb = 0, rp = 0, acc = 0, raf = 0, last = 0, visible = !('IntersectionObserver' in window), beatTimer = 0;   // offscreen until the first IO callback: set() snaps numbers to targets
    var SPEED = opts.compact ? 70 : 95; // px per second
    var tgt = { hr: 78, sbp: 120, dbp: 78, spo2: 98, rr: 16, pleth: 1, temp: 36.9, uo: 60, cr: 1.5, lact: 1, st: 0 };
    var gt = 0, ap = 0, beatN = 0, lastSince = 0;
    function rhy() { return tgt.rhythm || 'sinus'; }
    function noPulse() { return !!PULSELESS[rhy()]; }
    var cur = Object.assign({}, tgt);
    var COLORS = ['#3dff86', '#ff4d5e', '#38d9f5', '#ffd43b'];
    var PAD = 0.12;

    function rowY(i, n) { // n normalized 0..1 bottom->top
      var rh = H / 4, top = rh * i;
      return top + rh * (1 - PAD) - n * rh * (1 - 2 * PAD);
    }
    function sample() {
      var T = 60 / Math.max(20, cur.hr);
      var e = ecgRhythm(rhy(), tb, T, gt, ap, cur.st || 0, 1 / SPEED);
      var np = noPulse(), X = RHY_EXT[rhy()], xb = X && X.beat && !np ? X.beat(gt, cur.hr) : null;
      var art, pl;
      if (xb) {   // add-on rhythm: pressure + pleth follow its own (possibly irregular) perfused beats
        art = Math.max(0, pulseShape(xb.since - 0.2, Math.max(0.3, xb.rr), 0.09, true));
        pl = Math.max(0, pulseShape(xb.since - 0.3, Math.max(0.3, xb.rr), 0.13, false));
        if (xb.since < lastSince) flash();
        lastSince = xb.since;
      } else {
        art = np ? 0 : pulseShape(tb - 0.2, T, 0.09, true);
        pl = np ? 0 : pulseShape(tb - 0.3, T, 0.13, false);
      }
      var p = np ? 12 + 2 * Math.sin(2 * Math.PI * 0.6 * gt) : cur.dbp + art * (cur.sbp - cur.dbp);
      var r = 0.5 - 0.5 * Math.cos(2 * Math.PI * rp);
      // optional (generic): ecgAmp (QRS voltage ×, e.g. 0.45 = low voltage), alternans (0–1 beat-to-beat QRS height swing),
      // paradox (mmHg: ART + pleth fall with each spontaneous inspiration = pulsus paradoxus). Absent = unchanged.
      if (tgt.ecgAmp != null || tgt.alternans) e *= (tgt.ecgAmp == null ? 1 : tgt.ecgAmp) * (tgt.alternans && beatN % 2 ? 1 - 0.5 * tgt.alternans : 1);
      if (cur.paradox && !np) { p -= cur.paradox * r * (0.35 + 0.65 * art); pl *= 1 - clamp(cur.paradox / 40, 0, 0.6) * r; }
      return [
        rowY(0, (e + 0.32) / 1.4),
        rowY(1, clamp(p / 170, -0.05, 1.05)),
        rowY(2, 0.12 + 0.8 * pl * clamp(cur.pleth, 0.05, 1)),
        rowY(3, 0.15 + 0.7 * r)
      ];
    }
    function advance(dt) {
      var T = 60 / Math.max(20, cur.hr);
      var before = tb;
      tb += dt; gt += dt; ap += dt;
      if (gt > 1e4) gt = 0;
      if (ap > 72) ap -= 72;
      if (tb >= T) { tb -= T; beatN += 1; }
      if (before < 0.17 && tb >= 0.17 && !noPulse() && !(RHY_EXT[rhy()] && RHY_EXT[rhy()].beat)) flash();
      rp = (rp + dt * cur.rr / 60) % 1;
    }
    function flash() {
      if (!beatEl) return;
      beatEl.classList.add('on');
      clearTimeout(beatTimer);
      beatTimer = setTimeout(function () { beatEl.classList.remove('on'); }, 120);
    }
    function resize() {
      var r = cv.getBoundingClientRect();
      if (!r.width) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.round(r.width); H = Math.round(r.height);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mapLine.style.top = rowY(1, mapT / 170) + 'px';
      prefill();
    }
    function seg(a, b) {
      for (var i = 0; i < 4; i++) {
        ctx.strokeStyle = COLORS[i];
        ctx.beginPath(); ctx.moveTo(a.x, a.y[i]); ctx.lineTo(b.x, b.y[i]); ctx.stroke();
      }
    }
    // Draw a full screen of trace so the monitor never looks blank (first paint, resize, back on screen).
    function drawStatic() {
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 2; ctx.lineJoin = 'round';
      var saveTb = tb, saveRp = rp, saveGt = gt, saveAp = ap, saveLs = lastSince; tb = 0; rp = 0.2;
      var p = null;
      for (var px = 0; px < W; px += 1) {
        var pt = { x: px, y: sample() };
        if (p) seg(p, pt);
        p = pt; advance(1 / SPEED);
      }
      tb = saveTb; rp = saveRp; gt = saveGt; ap = saveAp; lastSince = saveLs;
    }
    function prefill() { drawStatic(); x = 0; prev = null; }
    function step(px) {
      ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      for (var k = 0; k < px; k++) {
        x += 1;
        if (x >= W) { x = 0; prev = null; }
        ctx.clearRect(x, 0, 14, H);
        if (x + 14 > W) ctx.clearRect(0, 0, x + 14 - W, H);
        advance(1 / SPEED);
        var pt = { x: x, y: sample() };
        if (prev) seg(prev, pt);
        prev = pt;
      }
    }
    // Deterministic tween: every set() glides from the shown values to the new targets in TWEEN ms
    // (ease-out) and then lands EXACTLY on the targets, so the numbers on screen always end equal to the model.
    var TWEEN = opts.tweenMs == null ? 900 : opts.tweenMs, from = Object.assign({}, cur), t0 = 0;
    function now() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
    function easeVitals() {
      var k = reduced() || !TWEEN ? 1 : clamp((now() - t0) / TWEEN, 0, 1), e = 1 - Math.pow(1 - k, 3);
      Object.keys(tgt).forEach(function (key) {
        var a = from[key], b = tgt[key];
        if (typeof b !== 'number' || !isFinite(b)) return;
        cur[key] = (typeof a !== 'number' || !isFinite(a) || k >= 1) ? b : a + (b - a) * e;
      });
    }
    function snap() { cur = Object.assign({}, tgt); from = Object.assign({}, tgt); paintNums(); }
    var numT = 0;
    function frame(t) {
      raf = 0;
      if (!visible || document.hidden) { last = 0; return; }
      if (!last) last = t;
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      easeVitals();
      if (reduced()) { paintNums(); return; }
      acc += SPEED * dt;
      var n = Math.floor(acc); acc -= n;
      if (W) step(n);
      numT += dt;
      if (numT > 0.2) { numT = 0; paintNums(); }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }

    function setTxt(k, v) { $$('[data-v="' + k + '"]', host).forEach(function (n) { n.innerHTML = v; }); }
    var FLAG = { low: '▼ LOW', high: '▲ HIGH' };
    function mark(k, st, dir) {
      var n = $('[data-k="' + k + '"]', host);
      if (!n) return;
      n.classList.toggle('warn', st === 'warn'); n.classList.toggle('crit', st === 'crit');
      var f = $('.flag', n);
      if (f) f.textContent = st === 'ok' || !dir ? '' : (st === 'crit' ? 'CRIT ' : '') + FLAG[dir];
    }
    function exVal(d, v) { var r = d.calc ? d.calc(v) : v[d.key]; return r == null || isNaN(r) ? null : r; }
    function exFmt(d, r) { if (r == null) return '--'; if (d.fmt) return d.fmt(r); return d.dec ? r.toFixed(d.dec) : String(Math.round(r)); }
    function statusOf(t) {
      var tm = Math.round(t.dbp + (t.sbp - t.dbp) / 3), s = {};
      [['hr', t.hr], ['map', tm], ['spo2', t.spo2], ['rr', t.rr]].forEach(function (p) { s[p[0]] = [rangeStatus(ranges[p[0]], p[1]), rangeDir(ranges[p[0]], p[1])]; });
      if (noPulse()) { s.hr = ['crit', 'low']; s.map = ['crit', 'low']; s.spo2 = ['crit', 'low']; }
      allEx.forEach(function (d) { var r = exVal(d, t); s[d.key] = [rangeStatus(ranges[d.key], r), rangeDir(ranges[d.key], r)]; });
      if (noPulse()) allEx.forEach(function (d) { if (d.key !== 'temp') s[d.key] = ['ok', null]; });   // pulseless: no derived numbers, no flags
      return s;
    }
    function paintNums() {
      var v = cur, map = Math.round(v.dbp + (v.sbp - v.dbp) / 3);
      setTxt('hr', Math.round(v.hr)); setTxt('sbp', Math.round(v.sbp)); setTxt('dbp', Math.round(v.dbp)); setTxt('map', map);
      setTxt('spo2', Math.round(v.spo2)); setTxt('rr', Math.round(v.rr));
      if (noPulse()) { setTxt('hr', '---'); setTxt('sbp', '--'); setTxt('dbp', '--'); setTxt('map', '--'); setTxt('spo2', '--'); }
      var rl = tgt.rhythmLabel != null ? tgt.rhythmLabel : (RHY_LABEL[rhy()] || '');
      wl1.textContent = (tgt.lead || 'II') + (rl ? ' · ' + rl : '');
      host.classList.toggle('mon-nopulse', noPulse());
      allEx.forEach(function (d) { setTxt(d.key, exFmt(d, exVal(d, d.key === 'cr' ? tgt : v))); });
      if (noPulse()) allEx.forEach(function (d) { if (d.key !== 'temp') setTxt(d.key, '--'); });
      var st = statusOf(tgt), any = false;
      Object.keys(st).forEach(function (k) { mark(k, st[k][0], st[k][1]); if (st[k][0] === 'crit' && k !== 'pp') any = true; });
      host.classList.toggle('alarming', any);
    }
    function word(s) { return s[0] === 'ok' ? '' : ', ' + (s[0] === 'crit' ? 'critically ' : '') + s[1]; }
    function set(v, o) {
      easeVitals();                       // freeze the in-between values, then glide from there (rapid clicks never jump)
      from = Object.assign({}, cur); t0 = now();
      Object.keys(v).forEach(function (k) { if (v[k] != null && (typeof v[k] !== 'number' || isFinite(v[k]))) tgt[k] = v[k]; });
      // an extra tile given explicitly as null = "not measured" for this patient: show "--" instead of the previous patient's value
      allEx.forEach(function (d) { if (!d.calc && Object.prototype.hasOwnProperty.call(v, d.key) && v[d.key] === null) { tgt[d.key] = null; cur[d.key] = null; from[d.key] = null; } });
      if (o && o.instant) { cur = Object.assign({}, tgt); from = Object.assign({}, tgt); }
      if (reduced() || !visible || document.hidden) cur = Object.assign({}, tgt);
      if (reduced()) drawStatic();
      paintNums();
      if (!(o && o.silent)) {
        var t = tgt, map = Math.round(t.dbp + (t.sbp - t.dbp) / 3), s = statusOf(t);
        if (noPulse()) live.textContent = 'Monitor: ' + ((tgt.rhythmLabel || RHY_LABEL[rhy()]) || rhy()) + ', no pulse.';
        else live.textContent = 'Monitor: ' + (RHY_LABEL[rhy()] ? RHY_LABEL[rhy()] + ', ' : '') + 'heart rate ' + Math.round(t.hr) + word(s.hr) + '; blood pressure ' + Math.round(t.sbp) + ' over ' + Math.round(t.dbp) +
          ', MAP ' + map + word(s.map) + '; SpO2 ' + Math.round(t.spo2) + ' percent' + word(s.spo2) + '; respiratory rate ' + Math.round(t.rr) + word(s.rr) + '.';
      }
      start();
    }
    function tick() { var d = new Date(); clockEl.textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
    tick(); setInterval(tick, 30000);
    if ('ResizeObserver' in window) new ResizeObserver(function () { resize(); }).observe(waves); else window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        var was = visible; visible = e[e.length - 1].isIntersecting;
        if (visible && !was) { easeVitals(); paintNums(); prefill(); start(); }   // numbers match the flags the moment it scrolls in
      }).observe(host);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });
    if (RMQ.addEventListener) RMQ.addEventListener('change', function () { resize(); start(); });
    setTimeout(resize, 0);
    return { set: set, snap: snap, el: host, tweenMs: function () { return reduced() ? 0 : TWEEN; }, shown: function () { return Object.assign({}, cur); } };
  }

  /* ------------------------------------------------------------ ICU bed + patient (SVG 640x420) */
  var SKIN_H = [233, 184, 152], SKIN_P = [241, 224, 212], SKIN_A = [222, 214, 212], SKIN_F = [238, 148, 128];
  var LIP_H = [196, 102, 102], LIP_P = [214, 172, 166], LIP_C = [128, 122, 176];
  var NAIL_H = [240, 160, 165], NAIL_P = [244, 226, 222];
  var URINE_L = [248, 226, 120], URINE_D = [196, 112, 20];

  // global point from bed-back local coords (origin 128,140 rotated 35deg)
  function patientSVG(p, bag) {
    var M = 'url(#' + p + 'mot)';
    return '' +
      '<svg class="pt-svg" viewBox="0 0 640 420" role="img" aria-label="ICU patient lying in bed with IV, monitor leads and urinary catheter">' +
      '<defs>' +
      '<linearGradient id="' + p + 'wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef4fa"/><stop offset="1" stop-color="#e2eaf3"/></linearGradient>' +
      '<linearGradient id="' + p + 'bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cdec"/><stop offset="1" stop-color="#76a6d2"/></linearGradient>' +
      '<linearGradient id="' + p + 'mat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe6ee"/></linearGradient>' +
      '<linearGradient id="' + p + 'metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d9aa9"/><stop offset=".5" stop-color="#c3ccd6"/><stop offset="1" stop-color="#7f8c9b"/></linearGradient>' +
      '<pattern id="' + p + 'gown" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#d7e8f4"/><circle cx="2.5" cy="2.5" r="1.1" fill="#86aed0"/><circle cx="7.5" cy="7.5" r="1.1" fill="#86aed0"/></pattern>' +
      '<pattern id="' + p + 'mot" width="6" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M0 2.5 Q1.5 .6 3 2.5 T6 2.5 M3 0 Q1.7 1.2 3 2.5 T3 5" stroke="#9a6aa6" stroke-width=".45" fill="none"/></pattern>' +
      '<radialGradient id="' + p + 'sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="' + p + 'eyeL"><ellipse cx="-10" cy="-4" rx="5.2" ry="3.4"/></clipPath>' +
      '<clipPath id="' + p + 'eyeR"><ellipse cx="10" cy="-4" rx="5.2" ry="3.4"/></clipPath>' +
      '<clipPath id="' + p + 'bagc"><rect x="371" y="296" width="48" height="56" rx="7"/></clipPath>' +
      '<clipPath id="' + p + 'ivc"><rect x="44" y="56" width="36" height="62" rx="8"/></clipPath>' +
      '</defs>' +
      // room
      '<rect width="640" height="420" fill="url(#' + p + 'wall)"/>' +
      '<rect y="372" width="640" height="48" fill="#d5dee8"/><rect y="372" width="640" height="3" fill="#c3cfdc"/>' +
      // headwall
      '<rect x="126" y="18" width="250" height="44" rx="8" fill="#d3dde8" stroke="#bccad8"/>' +
      '<circle cx="150" cy="40" r="8" fill="#2f9e44"/><circle cx="150" cy="40" r="3" fill="#e6f4ea"/><text x="150" y="58" font-size="7" text-anchor="middle" fill="#5b6b7d">O2</text>' +
      '<circle cx="176" cy="40" r="8" fill="#f1c40f"/><circle cx="176" cy="40" r="3" fill="#fff7d6"/><text x="176" y="58" font-size="7" text-anchor="middle" fill="#5b6b7d">AIR</text>' +
      '<rect x="196" y="26" width="18" height="28" rx="4" fill="#f8fbfe" stroke="#9fb0c2"/><rect x="198" y="40" width="14" height="12" rx="2" fill="#e9cfcf"/><text x="205" y="62" font-size="7" text-anchor="middle" fill="#5b6b7d">SUCT</text>' +
      '<rect x="232" y="28" width="130" height="24" rx="5" fill="#c6d2df"/><circle cx="244" cy="40" r="4" fill="#fff"/><circle cx="258" cy="40" r="4" fill="#fff"/><circle cx="272" cy="40" r="4" fill="#fff"/>' +
      // IV pole
      '<g class="pt-ivpole">' +
      '<rect x="60" y="40" width="5" height="334" rx="2" fill="url(#' + p + 'metal)"/>' +
      '<path d="M40 46h46" stroke="#8d9aa9" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M62 372 36 386M62 372l26 14M62 372v16" stroke="#7f8c9b" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="36" cy="390" r="5" fill="#4a5563"/><circle cx="88" cy="390" r="5" fill="#4a5563"/><circle cx="62" cy="392" r="5" fill="#4a5563"/>' +
      '<path d="M62 46v10" stroke="#8d9aa9" stroke-width="2"/>' +
      '<rect x="44" y="56" width="36" height="62" rx="8" fill="#eef7ff" fill-opacity=".85" stroke="#8fb3d6" stroke-width="1.5"/>' +
      '<rect class="pt-ivfluid" x="44" y="70" width="36" height="48" fill="#cfe7ff" clip-path="url(#' + p + 'ivc)"/>' +
      '<rect x="50" y="76" width="24" height="14" rx="2" fill="#fff" stroke="#c7d7e6"/><text class="pt-baglabel" x="62" y="86.5" font-size="8.5" font-weight="700" text-anchor="middle" fill="#1d4f80">' + esc(bag || 'LR') + '</text>' +
      '<rect x="57" y="118" width="10" height="18" rx="3" fill="#f3f9ff" stroke="#8fb3d6"/>' +
      '<circle class="pt-drip" cx="62" cy="122" r="1.8" fill="#7fb6e0"/>' +
      '</g>' +
      // monitor cables
      '<path d="M246 158 C300 110 420 70 640 46" fill="none" stroke="#e9ecef" stroke-width="2"/><path d="M249 181 C320 130 430 96 640 62" fill="none" stroke="#343a40" stroke-width="2"/>' +
      '<path d="M376 212 C420 170 520 120 640 86" fill="none" stroke="#5c6b7a" stroke-width="1.6"/>' +
      // bed frame
      '<ellipse cx="356" cy="378" rx="270" ry="10" fill="url(#' + p + 'sh)"/>' +
      '<rect x="104" y="118" width="14" height="214" rx="6" fill="#8796a8"/><rect x="107" y="124" width="8" height="200" rx="4" fill="#a3b0bf"/>' +
      '<rect x="592" y="186" width="14" height="146" rx="6" fill="#8796a8"/><rect x="595" y="192" width="8" height="134" rx="4" fill="#a3b0bf"/>' +
      '<rect x="112" y="270" width="488" height="15" rx="5" fill="#a9b6c4"/>' +
      '<rect x="150" y="284" width="11" height="70" fill="#8d9aa9"/><rect x="552" y="284" width="11" height="70" fill="#8d9aa9"/>' +
      '<rect x="128" y="348" width="460" height="9" rx="4" fill="#9aa7b5"/>' +
      '<circle cx="156" cy="364" r="10" fill="#3f4a56"/><circle cx="156" cy="364" r="4" fill="#9aa7b5"/><circle cx="558" cy="364" r="10" fill="#3f4a56"/><circle cx="558" cy="364" r="4" fill="#9aa7b5"/>' +
      // mattress
      '<rect x="262" y="240" width="336" height="31" rx="9" fill="url(#' + p + 'mat)" stroke="#c9d3dd"/>' +
      '<g transform="translate(128 140) rotate(35)">' +
      '<rect x="0" y="0" width="178" height="29" rx="9" fill="url(#' + p + 'mat)" stroke="#c9d3dd"/>' +
      '<ellipse cx="46" cy="-9" rx="52" ry="13" fill="#fff" stroke="#d3dbe4"/><path d="M8 -6 Q46 -2 92 -7" stroke="#e3e8ee" fill="none"/>' +
      // upper body in bed-local frame
      '<g class="pt-head" transform="translate(56 -42) rotate(-49)">' +
      '<ellipse cx="0" cy="-3" rx="30" ry="33" fill="#5a3b26"/>' +
      '<ellipse class="skin" cx="-26" cy="3" rx="4.5" ry="7.5"/><ellipse class="skin" cx="26" cy="3" rx="4.5" ry="7.5"/>' +
      '<ellipse class="skin" cx="0" cy="1" rx="25" ry="30"/>' +
      '<path d="M-26 -4 C-29 -30 -8 -38 6 -36 C25 -34 31 -16 27 -2 C24 -18 14 -25 2 -26 C-10 -26 -20 -20 -26 -4Z" fill="#6b4630"/>' +
      '<circle class="pt-blush" cx="-14" cy="9" r="5.5" fill="#e9827a"/><circle class="pt-blush" cx="14" cy="9" r="5.5" fill="#e9827a"/>' +
      '<path class="pt-sunk" d="M-15 1 Q-10 5 -5 1 M5 1 Q10 5 15 1" stroke="#6b4a5e" stroke-width="2.2" fill="none" opacity="0"/>' +
      '<g clip-path="url(#' + p + 'eyeL)"><ellipse cx="-10" cy="-4" rx="5.2" ry="3.4" fill="#fff"/><circle class="pt-iris" cx="-10" cy="-4" r="2.4" fill="#3b2a20"/><rect class="pt-lid skin" x="-16" y="-8" width="12" height="1"/></g>' +
      '<g clip-path="url(#' + p + 'eyeR)"><ellipse cx="10" cy="-4" rx="5.2" ry="3.4" fill="#fff"/><circle class="pt-iris" cx="10" cy="-4" r="2.4" fill="#3b2a20"/><rect class="pt-lid skin" x="4" y="-8" width="12" height="1"/></g>' +
      '<path class="pt-lash" d="M-15 -4 Q-10 -8 -5 -4 M5 -4 Q10 -8 15 -4" stroke="#3b2a20" stroke-width="1.1" fill="none"/>' +
      '<path class="pt-brow" d="M-15 -12 Q-10 -15 -4 -13 M4 -13 Q10 -15 15 -12" stroke="#4a2f1e" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      '<path d="M0 -3 Q-3 6 -1.5 8.5 Q1 10 3.5 8.5" stroke="#b07a5c" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
      '<ellipse class="pt-mouthopen" cx="0" cy="17" rx="3.5" ry="2.4" fill="#5a2a2a" opacity="0"/>' +
      '<path class="pt-mouth" d="M-7 15 Q0 19 7 15" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path class="pt-dry" d="M-5.5 15.9 Q0 18.6 5.5 15.9" stroke="#f6ece9" stroke-width=".8" stroke-dasharray="1.4 1.1" fill="none" opacity="0"/>' +
      '<g class="pt-sweat" opacity="0" fill="#d6eeff" stroke="#6fa8d6" stroke-width=".8">' +
      '<path d="M-13 -24 q-2.2 3.5 0 4.6 q2.2 -1.1 0 -4.6z"/><path d="M6 -27 q-2.2 3.5 0 4.6 q2.2 -1.1 0 -4.6z"/><path d="M18 -16 q-2.2 3.5 0 4.6 q2.2 -1.1 0 -4.6z"/><path d="M-21 -11 q-2.2 3.5 0 4.6 q2.2 -1.1 0 -4.6z"/><path d="M-4 -20 q-1.8 3 0 3.8 q1.8 -.8 0 -3.8z"/>' +
      '</g>' +
      // optional airway (param airway: 'nc' | 'hfnc' | 'ett'): nasal cannula / high-flow cannula / endotracheal tube + tape
      '<g class="pt-nc" opacity="0" fill="none" stroke="#7cc4e8" stroke-linecap="round"><path class="pt-nct" d="M-27 4 C-18 12 -8 12 -3 10 M27 4 C18 12 8 12 3 10" stroke-width="2"/><rect x="-5" y="8" width="10" height="3.4" rx="1.7" fill="#bfe6f8" stroke-width="1"/></g>' +
      '<g class="pt-ett" opacity="0"><path d="M-25 12 L25 12" stroke="#f1f3f5" stroke-width="5" stroke-linecap="round" opacity=".95"/><path d="M-25 12 L25 12" stroke="#ced4da" stroke-width="5" stroke-dasharray="1 3" opacity=".6"/>' +
      '<path d="M1 14 C1 26 2 36 4 48" fill="none" stroke="#e9f2f8" stroke-width="5.5" stroke-linecap="round"/><path d="M1 14 C1 26 2 36 4 48" fill="none" stroke="#8fb3cc" stroke-width="1.2"/>' +
      '<rect x="-4.5" y="13" width="11" height="5" rx="1.5" fill="#495057"/><rect x="-3" y="44" width="13" height="8" rx="2" fill="#4dabf7"/></g>' +
      // NIV (param airway 'niv'): full-face (oronasal) mask with head straps + circuit hose
      '<g class="pt-niv" opacity="0"><path d="M-15 9 L-27 1 M15 9 L27 1 M-14 20 L-26 16 M14 20 L26 16" stroke="#495057" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M0 -5 C-8 -5 -17 13 -16 22 C-15 29 15 29 16 22 C17 13 8 -5 0 -5Z" fill="#e7f5ff" fill-opacity=".55" stroke="#4dabf7" stroke-width="2"/>' +
      '<path d="M1 28 C1 36 2 42 4 48" fill="none" stroke="#e9f2f8" stroke-width="6" stroke-linecap="round"/><path d="M1 28 C1 36 2 42 4 48" fill="none" stroke="#8fb3cc" stroke-width="1.2"/></g>' +
      // O₂ face masks (param airway 'mask' | 'venturi' | 'nrb'): simple mask, + Venturi jet adaptor, + reservoir bag
      '<g class="pt-mask" opacity="0"><path d="M-14 8 L-27 3 M14 8 L27 3" stroke="#74c0fc" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M0 -3 C-7 -3 -14 12 -13 20 C-12 26 12 26 13 20 C14 12 7 -3 0 -3Z" fill="#ebfbee" fill-opacity=".5" stroke="#8ce99a" stroke-width="1.8"/>' +
      '<circle cx="-5" cy="17" r="1" fill="#8ce99a"/><circle cx="5" cy="17" r="1" fill="#8ce99a"/>' +
      '<g class="pt-vent"><path d="M9 19 L19 27" stroke="#e9f2f8" stroke-width="5" stroke-linecap="round"/><rect x="3" y="16" width="9" height="6" rx="1.6" transform="rotate(38 7.5 19)" fill="#4dabf7" stroke="#1971c2" stroke-width=".8"/><path d="M5 17.5 h5" stroke="#fff" stroke-width=".8" transform="rotate(38 7.5 19)"/></g>' +
      '<g class="pt-res"><path d="M8 20 L14 24" stroke="#b2f2bb" stroke-width="3" stroke-linecap="round"/><path d="M13 21 C24 19 32 25 31 33 C30 40 20 41 15 35 C11 30 10 24 13 21Z" fill="#d3f9d8" fill-opacity=".9" stroke="#40c057" stroke-width="1.4"/></g></g>' +
      '</g>' +
      // neck
      '<path class="skin" d="M66 -4 L70 -32 Q86 -38 100 -30 L106 -4 Z"/>' +
      '<path class="pt-trach" d="M84 -30 L86 -6" stroke="#c9a08a" stroke-width="3" stroke-linecap="round" opacity="0"/>' +
      '<path class="pt-vein" d="M74 -26 C82 -22 90 -20 100 -10" fill="none" stroke="#5f7fb8" stroke-linecap="round"/>' +
      '<g class="pt-breath">' +
      '<path d="M98 0 L96 -30 C100 -50 114 -60 132 -60 C152 -58 168 -52 184 -44 L190 0 Z" fill="url(#' + p + 'gown)" stroke="#9dbad3"/>' +
      '<circle cx="112" cy="-48" r="4.2" fill="#fff" stroke="#adb5bd"/><circle cx="112" cy="-48" r="1.6" fill="#868e96"/>' +
      '<circle cx="126" cy="-34" r="4.2" fill="#fff" stroke="#adb5bd"/><circle cx="126" cy="-34" r="1.6" fill="#868e96"/>' +
      '<path d="M130 30 L130 -63 C150 -62 166 -55 188 -46 L196 30 Z" fill="url(#' + p + 'bl)"/>' +
      '<path d="M130 -63 C150 -62 166 -55 188 -46" fill="none" stroke="#e8f2fb" stroke-width="5" stroke-linecap="round"/>' +
      '</g>' +
      '</g>' +
      // ventilator circuit (shown with airway 'ett')
      '<path class="pt-circ" opacity="0" d="M205 192 C188 214 150 214 128 186 C118 172 116 150 118 132" fill="none" stroke="#a5d8ff" stroke-width="9" stroke-linecap="round" stroke-dasharray="2.5 2"/>' +
      // legs blanket (global)
      '<path d="M294 194 C340 207 420 207 462 202 C486 199 506 203 530 208 C548 207 558 186 574 188 C588 190 594 214 597 240 L600 280 Q598 288 588 288 L276 288 L258 268 L240 250 Z" fill="url(#' + p + 'bl)"/>' +
      '<path d="M300 222 C360 230 420 228 470 222 M480 250 C520 256 560 254 590 246 M330 262 C380 270 430 268 470 262" fill="none" stroke="#5f8fbd" stroke-width="1.4" opacity=".55"/>' +
      '<path d="M276 288 L600 288" stroke="#5f8fbd" stroke-width="2"/>' +
      // crackles indicator
      '<g class="pt-crackles" opacity="0"><path d="M300 128 q6 -6 12 0 M296 120 q10 -10 20 0 M292 112 q14 -14 28 0" stroke="#e8590c" stroke-width="2.4" fill="none" stroke-linecap="round"/><text x="306" y="100" font-size="11" font-weight="700" text-anchor="middle" fill="#c2410c">crackles</text></g>' +
      // arm (on blanket): upper arm in sleeve, forearm, hand with pulse-ox
      '<g class="pt-arm">' +
      '<path class="skin" d="M222 170 C234 162 252 168 262 184 L292 222 C296 232 288 240 278 238 L246 206 C234 196 216 184 222 170Z"/>' +
      '<path d="M222 170 C234 162 252 168 262 184 L274 200 C262 208 250 206 240 198 C228 188 216 182 222 170Z" fill="url(#' + p + 'gown)" stroke="#9dbad3"/>' +
      '<path class="skin" d="M276 222 C296 214 322 208 350 207 L353 222 C326 226 302 234 284 240 C274 240 270 228 276 222Z"/>' +
      '<path d="M276 222 C296 214 322 208 350 207 L353 222 C326 226 302 234 284 240 C274 240 270 228 276 222Z" fill="' + M + '" class="pt-mot"/>' +
      '<g transform="translate(-22 0)"><g class="pt-hand">' +
      '<path class="skin" d="M368 204 C380 200 394 202 404 206 C410 208 410 214 404 214 L398 214 C404 216 404 222 398 222 L384 224 C376 226 370 224 368 220Z"/>' +
      '<path d="M368 204 C380 200 394 202 404 206 C410 208 410 214 404 214 L398 214 C404 216 404 222 398 222 L384 224 C376 226 370 224 368 220Z" fill="' + M + '" class="pt-mot"/>' +
      '<path class="pt-nail" d="M400 207.5 q4 .6 4 3.4 q-2.6 1 -4 0z"/>' +
      '<rect x="396" y="204" width="13" height="10" rx="4" fill="#d6336c" opacity=".92"/><circle cx="403" cy="209" r="2" fill="#ff8fab"/>' +
      '</g></g>' +
      // hives overlay (optional param, e.g. anaphylaxis)
      '<g class="pt-hives" opacity="0" fill="#f7a8a8" stroke="#e06666" stroke-width=".6"><ellipse cx="300" cy="222" rx="5" ry="3"/><ellipse cx="322" cy="216" rx="4" ry="2.6"/><ellipse cx="312" cy="228" rx="3.5" ry="2.2"/><ellipse cx="338" cy="214" rx="3" ry="2"/><ellipse cx="256" cy="196" rx="4" ry="2.6"/></g>' +
      // IV site (dressing on the forearm)
      '<rect x="304" y="210" width="16" height="11" rx="2" fill="#f8f9fa" fill-opacity=".9" stroke="#ced4da" transform="rotate(-8 312 216)"/>' +
      '<path d="M312 216 l-8 2" stroke="#e03131" stroke-width="2"/>' +
      '</g>' +
      // IV tubing: bag -> drip chamber -> forearm IV site
      '<path d="M62 136 C58 222 132 246 214 238 S 288 222 306 217" fill="none" stroke="#8fbde3" stroke-width="2.4" stroke-linecap="round"/>' +
      // overload labels (shown by the simulator)
      '<g class="pt-jvd" opacity="0"><path d="M226 150 l-10 10" stroke="#5f3dc4" stroke-width="2" stroke-linecap="round"/><text x="232" y="148" font-size="11" font-weight="800" fill="#5f3dc4">JVD</text></g>' +
      '<g class="pt-edema" opacity="0"><path d="M352 238 q8 4 16 0 q8 -4 16 0" stroke="#5f3dc4" stroke-width="2" fill="none"/><text x="368" y="252" font-size="11" font-weight="800" text-anchor="middle" fill="#5f3dc4">edema</text></g>' +
      // foley bag
      '<path d="M318 288 C322 300 346 300 372 300" fill="none" stroke="#e9d9a6" stroke-width="3"/>' +
      '<path d="M372 290h48" stroke="#8d9aa9" stroke-width="3"/>' +
      '<rect x="371" y="296" width="48" height="56" rx="7" fill="#fbfcfd" fill-opacity=".9" stroke="#9aa7b5" stroke-width="1.5"/>' +
      '<rect class="pt-urine" x="371" y="330" width="48" height="22" clip-path="url(#' + p + 'bagc)"/>' +
      '<path d="M376 306h8M376 316h12M376 326h8M376 336h12M376 346h8" stroke="#9aa7b5" stroke-width="1"/>' +
      '<text x="403" y="312" font-size="8" text-anchor="middle" fill="#5b6b7d" font-weight="700">UO</text>' +
      '<path d="M395 352v12" stroke="#9aa7b5" stroke-width="2"/>' +
      // side rail
      '<rect x="146" y="252" width="104" height="44" rx="11" fill="#8c9bab" fill-opacity=".12" stroke="#7f8c9b" stroke-width="4"/>' +
      '<path d="M172 254v40M198 254v40M224 254v40" stroke="#7f8c9b" stroke-width="2.5"/>' +
      '</svg>';
  }

  var MOUTHS = [
    'M-7 15 Q0 19 7 15',     // calm
    'M-7 16 Q0 17.5 7 16',   // slightly anxious
    'M-7 16.5 Q0 15 7 16.5', // anxious
    'M-6 16 Q0 18 6 15',     // confused
    'M-5 17 Q0 19.5 5 17'    // lethargic
  ];
  var BROWS = [
    'M-15 -12 Q-10 -15 -4 -13 M4 -13 Q10 -15 15 -12',
    'M-15 -12 Q-10 -15.5 -4 -14.5 M4 -14.5 Q10 -15.5 15 -12',
    'M-15 -12 Q-10 -15 -4 -17 M4 -17 Q10 -15 15 -12',
    'M-15 -14 Q-10 -17 -4 -15 M4 -12 Q10 -13 15 -11',
    'M-15 -10.5 Q-10 -12 -4 -11 M4 -11 Q10 -12 15 -10.5'
  ];
  var LIDS = [0.05, 0.02, 0, 0.45, 0.85];

  function Patient(host, opts) {
    opts = opts || {};
    var p = uid('pt');
    host.innerHTML = patientSVG(p, opts.bag);
    var svg = $('svg', host);
    if (opts.viewBox) { svg.setAttribute('viewBox', opts.viewBox); svg.setAttribute('aria-label', opts.label || 'Close-up of the patient'); }
    if (opts.decorative) { svg.setAttribute('aria-hidden', 'true'); svg.removeAttribute('role'); }
    function setAll(sel, fn) { $$(sel, svg).forEach(fn); }
    function set(s) {
      s = s || {};
      var pal = clamp(s.pallor || 0, 0, 1);
      var skin = pal < 0.6 ? mixRGB(SKIN_H, SKIN_P, pal / 0.6) : mixRGB(SKIN_P, SKIN_A, (pal - 0.6) / 0.4);
      skin = mixRGB(skin, SKIN_F, clamp(s.flush || 0, 0, 1) * 0.55);
      var cy = clamp(s.cyan || 0, 0, 1);
      skin = mixRGB(skin, [178, 188, 214], cy * 0.4);
      setAll('.skin', function (n) { n.style.fill = rgb(skin); n.style.stroke = rgb(mixRGB(skin, [120, 90, 80], 0.35)); n.style.strokeWidth = '0.8'; });
      setAll('.pt-lid', function (n) { n.style.stroke = 'none'; });
      setAll('.pt-mot', function (n) { n.style.opacity = clamp(s.mottle || 0, 0, 1) * 0.25; });
      setAll('.pt-blush', function (n) { n.style.opacity = clamp(0.35 - pal * 0.6, 0, 0.35); });
      var lip = mixRGB(mixRGB(LIP_H, LIP_P, pal), LIP_C, cy);
      var m = clamp(Math.round(s.mental || 0), 0, 4);
      var mouth = $('.pt-mouth', svg); mouth.setAttribute('d', MOUTHS[m]); mouth.style.stroke = rgb(lip);
      mouth.style.strokeWidth = 2.4 + clamp(s.lipEdema || 0, 0, 1) * 3;
      $('.pt-brow', svg).setAttribute('d', BROWS[m]);
      var lid = LIDS[m];
      setAll('.pt-lid', function (n) { n.setAttribute('height', 0.6 + lid * 7); });
      $('.pt-lash', svg).setAttribute('transform', 'translate(0 ' + (lid * 6.8) + ')');
      setAll('.pt-iris', function (n, i) { n.setAttribute('transform', m === 3 ? 'translate(' + (i ? 1.4 : 1.4) + ' -0.6)' : m === 2 ? 'translate(0 -0.4)' : ''); });
      var rr = s.rr || 16;
      $('.pt-mouthopen', svg).style.opacity = m >= 3 || rr > 28 ? 0.9 : 0;
      $('.pt-dry', svg).style.opacity = clamp(s.dry || 0, 0, 1);
      $('.pt-sunk', svg).style.opacity = clamp((s.dry || 0) * 0.55 + pal * 0.2, 0, 0.7);
      $('.pt-sweat', svg).style.opacity = clamp(s.sweat || 0, 0, 1);
      var nk = clamp(s.neck || 0, -1, 1), vein = $('.pt-vein', svg);
      vein.style.strokeWidth = nk > 0 ? 1.6 + nk * 3.2 : Math.max(0.6, 1.6 + nk * 1.2);
      vein.style.opacity = nk > 0 ? 0.55 + nk * 0.4 : Math.max(0.08, 0.4 + nk * 0.35);
      vein.style.stroke = nk > 0.3 ? '#3b5bdb' : '#5f7fb8';
      $('.pt-jvd', svg).style.opacity = nk > 0.3 ? 1 : 0;
      $('.pt-hives', svg).style.opacity = clamp(s.hives || 0, 0, 1);
      var tr = $('.pt-trach', svg); tr.style.opacity = s.trachea ? 0.9 : 0; tr.setAttribute('transform', 'translate(' + (clamp(s.trachea || 0, -1, 1) * 7) + ' 0)');
      var u = clamp(s.urine == null ? 0.5 : s.urine, 0, 1), ur = $('.pt-urine', svg);
      var hgt = 2 + u * 52; ur.setAttribute('y', 352 - hgt); ur.setAttribute('height', hgt);
      ur.style.fill = s.conc < 0 ? rgb(mixRGB(URINE_L, [253, 252, 226], clamp(-s.conc, 0, 1))) : rgb(mixRGB(URINE_L, URINE_D, clamp(s.conc || 0, 0, 1))); // conc −1 = pale as water
      var nail = mixRGB(mixRGB(NAIL_H, NAIL_P, pal), LIP_C, cy);
      $('.pt-nail', svg).style.fill = rgb(nail);
      var br = $('.pt-breath', svg);
      br.style.setProperty('--bdur', (60 / clamp(rr, 4, 60)).toFixed(2) + 's');
      br.style.setProperty('--bamp', rr > 28 ? 1.03 : 1.045);
      var ed = clamp(s.edema || 0, 0, 1);
      $('.pt-hand', svg).setAttribute('transform', 'translate(386 213) scale(' + (1 + ed * 0.14) + ') translate(-386 -213)');
      $('.pt-crackles', svg).style.opacity = clamp(s.crackles || 0, 0, 1);
      $('.pt-edema', svg).style.opacity = ed > 0.3 ? 1 : 0;
      var aw = s.airway || '';
      $('.pt-nc', svg).style.opacity = aw === 'nc' || aw === 'hfnc' ? 1 : 0;
      $('.pt-nct', svg).style.strokeWidth = aw === 'hfnc' ? 4 : 2;
      $('.pt-ett', svg).style.opacity = aw === 'ett' ? 1 : 0;
      $('.pt-niv', svg).style.opacity = aw === 'niv' ? 1 : 0;
      $('.pt-mask', svg).style.opacity = aw === 'mask' || aw === 'venturi' || aw === 'nrb' ? 1 : 0;
      $('.pt-vent', svg).style.opacity = aw === 'venturi' ? 1 : 0;
      $('.pt-res', svg).style.opacity = aw === 'nrb' ? 1 : 0;
      $('.pt-circ', svg).style.opacity = aw === 'ett' || aw === 'niv' ? 1 : 0;
      if (opts.bagLabel) $('.pt-baglabel', svg).textContent = opts.bagLabel;
    }
    return { set: set, svg: svg, setBag: function (t) { $('.pt-baglabel', svg).textContent = t; } };
  }

  /* ------------------------------------------------------------ hotspots + popover */
  function capRefillDemo(seconds) {
    var box = el('<div class="crd"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M10 52 C10 22 40 14 70 16 C98 18 112 30 112 44 C112 58 96 62 70 62 L22 62 C14 62 10 58 10 52Z" fill="#e9b898" stroke="#b98a6c"/>' +
      '<path class="crd-nail" d="M70 24 C88 24 100 30 102 42 C100 52 88 56 70 56 C62 50 62 30 70 24Z" fill="#f0a0a5" stroke="#c98a86"/></svg>' +
      '<div class="crd-ctl"><button type="button" class="btn btn-sm">' + icon('hand') + 'Press nail bed</button><span class="crd-out" aria-live="polite"></span></div></div>');
    var nail = $('.crd-nail', box), out = $('.crd-out', box), btn = $('button', box), timer = 0;
    btn.addEventListener('click', function () {
      clearInterval(timer);
      nail.style.transition = 'none'; nail.style.fill = '#fbf3ef';
      out.textContent = 'Blanched… release';
      setTimeout(function () {
        var s = Math.max(1.2, seconds), t0 = performance.now();
        nail.style.transition = reduced() ? 'none' : 'fill ' + s + 's linear';
        nail.style.fill = '#f0a0a5';
        if (reduced()) { out.textContent = 'Refill: ' + (seconds < 2 ? '< 2 s' : '~' + Math.round(seconds) + ' s'); return; }
        timer = setInterval(function () {
          var e = (performance.now() - t0) / 1000;
          out.textContent = 'Refill: ' + e.toFixed(1) + ' s';
          if (e >= s) { clearInterval(timer); out.textContent = 'Refill: ' + (seconds < 2 ? '< 2 s (normal)' : '~' + Math.round(seconds) + ' s (delayed)'); }
        }, 100);
      }, 650);
    });
    return box;
  }

  /* Hotspots(wrap, spots, getCtx, panelHost)
   *   wrap: positioned container holding the patient svg (viewBox 640x420).
   *   spots: [{id, x, y (pin position), ax, ay (optional anchor on the body: a leader line is drawn), ...}]
   *   The detail panel renders in panelHost (below the figure) so it never covers other pins.
   *   Pins are pointer targets only (aria-hidden, tabindex -1); the chip row is the keyboard / screen-reader path. */
  function Hotspots(wrap, spots, getCtx, panelHost) {
    var pop = el('<div class="pop" role="region" hidden></div>');
    (panelHost || wrap).appendChild(pop);
    var openId = null, trigger = null, seen = {};
    var lead = '<svg class="pin-leads" viewBox="0 0 640 420" aria-hidden="true" focusable="false">' + spots.map(function (s) {
      if (s.ax == null) return '';
      return '<g data-id="' + esc(s.id) + '"><line x1="' + s.x + '" y1="' + s.y + '" x2="' + s.ax + '" y2="' + s.ay + '"/><circle cx="' + s.ax + '" cy="' + s.ay + '" r="3.5"/></g>';
    }).join('') + '</svg>';
    wrap.insertAdjacentHTML('beforeend', lead);
    spots.forEach(function (s, i) {
      var b = el('<button type="button" class="pin" tabindex="-1" aria-hidden="true" style="left:' + (s.x / 640 * 100) + '%;top:' + (s.y / 420 * 100) + '%"><span>' + (i + 1) + '</span></button>');
      b.dataset.id = s.id;
      b.addEventListener('click', function () { toggle(s.id, null); });
      wrap.appendChild(b);
    });
    function render(s) {
      var ctx = getCtx();
      var now = s.now ? s.now[ctx.index] : '';
      var n = spots.indexOf(s) + 1;
      pop.innerHTML = '<button type="button" class="pop-x" aria-label="Close ' + esc(s.title) + '">' + icon('x') + '</button>' +
        '<h4 id="' + wrap.id + '-pt"><span class="hs-n">' + n + '</span>' + icon(s.icon || 'eye') + esc(s.title) + '</h4>' +
        (now ? '<p class="pop-now" style="' + sevVars(ctx.sev) + '"><span>' + esc(ctx.label) + '</span>' + esc(now) + '</p>' : '') +
        '<p class="pop-lf">Look for</p><ul class="pop-look">' + (s.look || []).map(function (l) { return '<li>' + esc(l).replace(/&lt;(\/?)(b|i|em|strong)&gt;/g, '<$1$2>') + '</li>'; }).join('') + '</ul>';
      pop.setAttribute('aria-labelledby', wrap.id + '-pt');
      if (s.demo === 'caprefill') pop.appendChild(capRefillDemo(ctx.vitals.cr || 1.5));
      $('.pop-x', pop).addEventListener('click', close);
    }
    function mark() {
      $$('.pin', wrap).forEach(function (b) { b.classList.toggle('on', b.dataset.id === openId); b.classList.toggle('seen', !!seen[b.dataset.id]); });
      $$('.pin-leads g', wrap).forEach(function (g) { g.classList.toggle('on', g.getAttribute('data-id') === openId); });
    }
    function toggle(id, trig) {
      if (openId === id) { close(); return; }
      var s = spots.filter(function (x) { return x.id === id; })[0];
      if (!s) return;
      openId = id; trigger = trig; seen[id] = true;
      mark();
      render(s); pop.hidden = false;
      wrap.dispatchEvent(new CustomEvent('hotspot', { detail: id }));
      if (trig) { $('.pop-x', pop).focus({ preventScroll: true }); }
      if (pop.scrollIntoView && pop.getBoundingClientRect().bottom > window.innerHeight) pop.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    }
    function close() {
      if (!openId) return;
      openId = null; pop.hidden = true;
      mark();
      wrap.dispatchEvent(new CustomEvent('hotspot', { detail: null }));
      if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
    }
    pop.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    return {
      open: function (id, trig) { toggle(id, trig || null); },
      refresh: function () { if (openId) { var s = spots.filter(function (x) { return x.id === openId; })[0]; render(s); } },
      current: function () { return openId; }
    };
  }

  /* ------------------------------------------------------------ bedside (stage explorer) */
  function Bedside(host, data) {
    var B = data.bedside, S = B.stages, idx = 0;
    var id = uid('bs');
    host.classList.add('bs');
    var wide = !window.matchMedia || window.matchMedia('(min-width: 981px)').matches;
    host.innerHTML =
      '<div class="bs-stage card">' +
      '<div class="bs-stage-h"><span class="eyebrow">' + esc(B.stageTitle || 'Stage') + '</span><strong class="bs-stage-name" aria-live="polite"></strong>' +
      (B.stageNote ? '<span class="bs-stage-note">' + B.stageNote + '</span>' : '') + '</div>' +
      '<div class="seg" role="group" aria-label="Choose stage">' + S.map(function (s, i) {
        return '<button type="button" class="seg-b" data-i="' + i + '" style="' + sevVars(s.sev) + '"><b>' + esc(s.short) + '</b><small>' + esc(s.sub || '') + '</small></button>';
      }).join('') + '</div>' +
      '<label class="range-wrap"><span class="sr-only">Stage slider</span><input type="range" min="0" max="' + (S.length - 1) + '" step="1" value="0" class="bs-range"></label>' +
      '<div class="bs-strip" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="bs-grid">' +
      '<figure class="bs-fig card"><div class="pt-wrap" id="' + id + '"></div>' +
      '<figcaption>' +
      (B.zoom ? '<div class="zoom">' + B.zoom.map(function (z) { return '<div class="zoom-i"><div class="zoom-svg"></div><span>' + icon(z.icon || 'eye') + esc(z.label) + '</span></div>'; }).join('') + '</div>' : '') +
      '<span class="eyebrow">' + icon('eye') + ' Tap to assess</span><div class="hs-chips"></div><div class="hs-panel"></div></figcaption></figure>' +
      '<div class="bs-side"><div class="bs-mon"></div>' +
      '<details class="bs-info card"' + (wide ? ' open' : '') + '><summary></summary><div class="bs-info-b"></div></details></div>' +
      '</div>' +
      '<div class="bs-signs card"><div class="bs-signs-h"><span class="eyebrow">' + icon(B.signsIcon || 'clock') + ' ' + esc(B.signsTitle || 'Early → late signs') + '</span>' +
      '<p class="teach">' + B.teaching + '</p></div>' +
      (B.pearls ? '<ul class="pearls">' + B.pearls.map(function (p) { return '<li>' + icon(p.icon || 'info') + '<span>' + p.text + '</span></li>'; }).join('') + '</ul>' : '') +
      (B.signs && B.signs.length ? '<div class="sg" role="table" aria-label="Signs by stage"></div>' : '') + '</div>';

    var wrap = $('.pt-wrap', host);
    var patient = Patient(wrap, { bag: B.bagLabel });
    var zooms = (B.zoom || []).map(function (z, i) { return Patient($$('.zoom-svg', host)[i], { bag: B.bagLabel, viewBox: z.viewBox, label: 'Close-up: ' + z.label }); });
    var mon = Monitor($('.bs-mon', host), { ranges: B.ranges, title: B.monitorTitle, extras: B.extras, hemo: B.hemo, mapTarget: B.mapTarget });
    var hs = Hotspots(wrap, B.hotspots, function () { var s = S[idx]; return { index: idx, label: s.label, sev: s.sev, vitals: s.vitals }; }, $('.hs-panel', host));
    var chips = $('.hs-chips', host);
    B.hotspots.forEach(function (s, i) {
      var c = el('<button type="button" class="hs-chip" aria-expanded="false"><span class="hs-n">' + (i + 1) + '</span>' + icon(s.icon || 'eye') + esc(s.short || s.title) + '</button>');
      c.addEventListener('click', function () { hs.open(s.id, c); });
      c.dataset.id = s.id;
      chips.appendChild(c);
    });
    wrap.addEventListener('hotspot', function (e) {
      $$('.hs-chip', chips).forEach(function (c) { var on = c.dataset.id === e.detail; c.classList.toggle('on', on); c.setAttribute('aria-expanded', on ? 'true' : 'false'); });
    });

    // signs grid (column header can use a short form, e.g. 'N' for Normal, via stage.col)
    var sg = $('.sg', host);   // optional: no bedside.signs = teaching + pearls only (no grid)
    if (sg) sg.style.setProperty('--cols', S.length);
    var head = '<div class="sg-r sg-head" role="row"><span class="sg-l" role="columnheader">Sign</span>' + S.map(function (s, i) {
      var c = s.col || s.short;
      return '<span role="columnheader" class="sg-c" data-i="' + i + '" title="' + esc(s.label) + '">' + (c !== s.label ? '<span aria-hidden="true">' + esc(c) + '</span><span class="sr-only">' + esc(s.label) + '</span>' : esc(c)) + '</span>';
    }).join('') + '</div>';
    if (sg) sg.innerHTML = head + B.signs.map(function (g) {
      return '<div class="sg-r' + (g.late ? ' late' : '') + '" role="row"><span class="sg-l" role="rowheader">' + esc(g.label) + (g.late ? ' <em>LATE</em>' : g.early ? ' <em class="early">EARLY</em>' : '') + '</span>' +
        S.map(function (s, i) { var on = g.at ? g.at.indexOf(i) >= 0 : i >= g.from; return '<span role="cell" class="sg-c' + (on ? ' y' : '') + '" data-i="' + i + '" style="' + sevVars(s.sev) + '">' + (on ? icon('check') + '<span class="sr-only">present</span>' : '<span class="sr-only">absent</span>') + '</span>'; }).join('') + '</div>';
    }).join('');

    function stripHTML(v) {
      var map = Math.round(v.dbp + (v.sbp - v.dbp) / 3), R = Object.assign({}, DEF_RANGES, B.ranges || {});
      function c(k, val, txt, lab) { return '<span class="st st-' + rangeStatus(R[k], val) + '"><small>' + lab + '</small><b>' + txt + '</b></span>'; }
      if (PULSELESS[v.rhythm]) return '<span class="st st-crit"><small>Rhythm</small><b>' + esc(v.rhythmLabel || RHY_LABEL[v.rhythm]) + '</b></span><span class="st st-crit"><small>Pulse</small><b>none</b></span>' + c('rr', v.rr, Math.round(v.rr), 'RR');
      return c('hr', v.hr, Math.round(v.hr), 'HR') + c('map', map, Math.round(v.sbp) + '/' + Math.round(v.dbp) + ' (' + map + ')', 'BP') +
        c('spo2', v.spo2, Math.round(v.spo2) + '%', 'SpO₂') + c('rr', v.rr, Math.round(v.rr), 'RR');
    }
    function setStage(i) {
      idx = clamp(i, 0, S.length - 1);
      var s = S[idx];
      host.style.cssText = sevVars(s.sev);
      $('.bs-stage-name', host).textContent = s.label;
      $$('.seg-b', host).forEach(function (b, j) { b.setAttribute('aria-pressed', j === idx ? 'true' : 'false'); });
      $('.bs-range', host).value = idx;
      $('.bs-range', host).setAttribute('aria-valuetext', s.label);
      mon.set(s.vitals);
      $('.bs-strip', host).innerHTML = stripHTML(s.vitals);
      var pt = Object.assign({ rr: s.vitals.rr }, s.patient);
      patient.set(pt);
      zooms.forEach(function (z) { z.set(pt); });
      $('.bs-info summary', host).innerHTML = '<span class="dot"></span><b>' + esc(s.label) + '</b>' + (B.infoTitle ? '<span class="bs-info-t">' + esc(B.infoTitle) + '</span>' : '') + (s.tag ? '<span class="tag">' + esc(s.tag) + '</span>' : '');
      $('.bs-info-b', host).innerHTML = '<dl class="kv">' + B.infoRows.map(function (r) { return '<div><dt>' + esc(r.label) + '</dt><dd>' + esc(s.info[r.key] || '—') + '</dd></div>'; }).join('') + '</dl>' +
        (B.infoNote ? '<p class="fine">' + B.infoNote + '</p>' : '');
      if (sg) $$('.sg-c', sg).forEach(function (c) { c.classList.toggle('cur', +c.dataset.i === idx); });
      hs.refresh();
    }
    $$('.seg-b', host).forEach(function (b) { b.addEventListener('click', function () { setStage(+b.dataset.i); }); });
    $('.bs-range', host).addEventListener('input', function (e) { setStage(+e.target.value); });
    setStage(0);
  }

  /* ------------------------------------------------------------ causes grid */
  function Causes(host, data) {
    host.classList.add('causes');
    if (data.causesLayout === 'list') host.classList.add('causes--list');   // optional compact rows (icon left), e.g. Standard lessons
    host.innerHTML = data.causes.map(function (g) {
      return '<div class="cg card" style="--c:' + (g.color || SEV.info) + '"><h3 class="cg-h">' + icon(g.icon || 'drop') + esc(g.group) + '</h3><ul class="cg-list">' +
        g.items.map(function (it) {
          return '<li><button type="button" class="cause" aria-expanded="false">' + '<span class="cause-ic">' + icon(it.icon) + '</span><span class="cause-l">' + esc(it.label) + '</span></button><p class="cause-n" hidden>' + esc(it.note) + '</p></li>';
        }).join('') + '</ul></div>';
    }).join('');
    $$('.cause', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var n = b.nextElementSibling, open = n.hidden;
        n.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false'); b.classList.toggle('on', open);
      });
    });
  }

  /* ------------------------------------------------------------ body map (compensation cascade) */
  var PARTS = {
    brain: 'Brain', pituitary: 'Pituitary (ADH)', baro: 'Baroreceptors', heart: 'Heart', lungs: 'Lungs (ACE)', aorta: 'Arteries',
    veins: 'Veins', kidneys: 'Kidneys', adrenals: 'Adrenals', adrenalM: 'Adrenal medulla', adrenalC: 'Adrenal cortex', gut: 'Gut',
    skin: 'Skin / periphery', liver: 'Liver', pericardium: 'Pericardium', pa: 'Pulmonary artery'
  };
  var ANCH = { brain: [180, 34], pituitary: [196, 80], baro: [204, 114], heart: [206, 214], lungs: [240, 186], aorta: [160, 232], veins: [204, 338],
    kidneys: [228, 300], adrenals: [222, 262], adrenalM: [222, 262], adrenalC: [222, 262], gut: [216, 352], skin: [296, 262], liver: [130, 250],
    pericardium: [222, 230], pa: [200, 176] };
  // gauge: {label, color} or false. Driven by state.gauge (0-1), falling back to state.vol.
  function bodySVG(p, gauge) {
    var gc = (gauge && gauge.color) || '#c92a2a';
    return '<svg class="body-svg" viewBox="0 0 360 560" role="img" aria-label="Body map showing heart, vessels, kidneys and hormone signals" style="--glow:url(#' + p + 'glow)">' +
      '<defs><filter id="' + p + 'glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<linearGradient id="' + p + 'vol" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + gc + '"/><stop offset="1" stop-color="' + gc + '" stop-opacity=".6"/></linearGradient></defs>' +
      (gauge === false ? '' :
      '<g class="bvol"><rect x="14" y="130" width="22" height="300" rx="11" fill="#f1f3f5" stroke="#ced4da"/><rect class="bvol-f" x="14" y="130" width="22" height="300" rx="11" fill="url(#' + p + 'vol)"/>' +
      '<text x="25" y="122" font-size="11" text-anchor="middle" fill="#5b6b7d" font-weight="700">' + esc((gauge && gauge.label) || 'Vol') + '</text><text class="bvol-t" x="25" y="450" font-size="12" text-anchor="middle" fill="#c92a2a" font-weight="800">100%</text></g>') +
      // silhouette
      '<g class="bp bp-skin" data-p="skin"><circle cx="180" cy="58" r="40" class="sil"/>' +
      '<path class="sil" d="M150 98 L210 98 C240 106 262 116 270 140 L296 270 C300 290 298 316 290 330 L278 328 L266 230 L262 300 C262 320 258 340 252 350 L244 540 L196 540 L184 380 L176 380 L164 540 L116 540 L108 350 C102 340 98 320 98 300 L94 230 L82 328 L70 330 C62 316 60 290 64 270 L90 140 C98 116 120 106 150 98 Z"/></g>' +
      '<g class="bp" data-p="brain"><path d="M152 52 C150 34 166 24 180 26 C196 24 210 34 208 52 C210 66 196 72 180 70 C164 72 150 66 152 52Z" fill="#f4b6c2" stroke="#d6336c" stroke-width="1.5"/><path d="M164 40 q6 6 0 12 M180 32 q-6 8 0 16 q6 8 0 16 M196 40 q-6 6 0 12" stroke="#d6336c" stroke-width="1.2" fill="none" opacity=".6"/></g>' +
      '<g class="bp" data-p="pituitary"><circle cx="180" cy="78" r="5" fill="#be4bdb" stroke="#862e9c"/></g>' +
      '<g class="bp" data-p="lungs"><path d="M168 168 C150 160 128 176 126 206 C124 232 134 246 150 244 C162 242 166 226 166 206Z M192 168 C210 160 232 176 234 206 C236 232 226 246 210 244 C198 242 194 226 194 206Z" fill="#ffd8e0" stroke="#f08ca6" stroke-width="1.5"/>' +
      '<path class="cong" d="M166 214 C150 214 132 222 128 232 C134 246 162 246 166 230Z M194 214 C210 214 228 222 232 232 C226 246 198 246 194 230Z"/></g>' +
      '<g class="bp bpa" data-p="pa"><path d="M186 186 C186 176 196 170 206 172 M186 182 C182 172 170 170 162 174" fill="none" stroke="#5c7cfa" stroke-width="4" stroke-linecap="round"/></g>' +
      '<g class="bp" data-p="liver"><path d="M146 236 C170 230 196 236 206 244 C196 262 170 268 150 262 C140 256 138 242 146 236Z" fill="#c98b6b" stroke="#a0522d" stroke-width="1.2" opacity=".85"/></g>' +
      // veins
      '<g class="bp bv" data-p="veins"><path d="M196 352 L196 222 M200 170 L200 104 M160 170 L160 104" class="vein"/><path d="M196 352 L196 222 M200 170 L200 104" class="vflow"/></g>' +
      // arteries
      '<g class="bp ba" data-p="aorta">' +
      '<path class="art per" d="M172 168 C150 160 116 156 104 180 C96 220 88 280 80 322 M186 166 C210 158 246 158 256 182 C264 220 274 280 282 322 M172 352 C166 380 156 440 150 530 M172 352 C182 380 202 440 210 530"/>' +
      '<path class="art per" d="M172 290 L154 292 M172 290 C186 290 196 292 206 292 M172 300 C180 306 184 314 182 326"/>' +
      '<path class="art cen" d="M188 192 C188 168 176 160 170 168 C166 174 172 180 172 196 L172 352 M176 166 C174 140 168 120 166 96 C166 80 172 66 180 58 M184 166 C188 140 194 120 194 96 C194 80 188 66 180 58"/>' +
      '<path class="aflow per" d="M172 168 C150 160 116 156 104 180 C96 220 88 280 80 322 M186 166 C210 158 246 158 256 182 C264 220 274 280 282 322 M172 352 C166 380 156 440 150 530 M172 352 C182 380 202 440 210 530 M172 290 L154 292 M172 290 C186 290 196 292 206 292 M172 300 C180 306 184 314 182 326"/>' +
      '<path class="aflow cen" d="M188 192 C188 168 176 160 170 168 C166 174 172 180 172 196 L172 352 M176 166 C174 140 168 120 166 96 C166 80 172 66 180 58 M184 166 C188 140 194 120 194 96 C194 80 188 66 180 58"/></g>' +
      '<g class="bp" data-p="baro"><circle cx="167" cy="112" r="5.5" fill="#ffd43b" stroke="#e67700" stroke-width="1.5"/><circle cx="193" cy="112" r="5.5" fill="#ffd43b" stroke="#e67700" stroke-width="1.5"/><circle cx="178" cy="172" r="4.5" fill="#ffd43b" stroke="#e67700" stroke-width="1.5"/></g>' +
      '<g class="bp" data-p="gut"><path d="M150 342 L150 312 C150 304 210 304 210 312 L210 362" fill="none" stroke="#d99a6c" stroke-width="8" stroke-linecap="round"/><path d="M158 320 C158 310 202 310 202 320 C202 330 162 328 162 338 C162 348 198 346 198 354" fill="none" stroke="#f0b98d" stroke-width="6" stroke-linecap="round"/></g>' +
      '<g class="bp" data-p="kidneys"><path d="M150 276 C140 276 136 286 138 296 C140 306 148 310 154 306 C158 302 154 298 156 292 C158 286 160 278 150 276Z M210 276 C220 276 224 286 222 296 C220 306 212 310 206 306 C202 302 206 298 204 292 C202 286 200 278 210 276Z" fill="#b5523b" stroke="#7a2e1f" stroke-width="1.5"/></g>' +
      '<g class="bp" data-p="adrenals" data-p2="adrenalM adrenalC"><path d="M143 277 L150 265 L158 278Z M217 277 L210 265 L202 278Z" fill="#fab005" stroke="#e67700" stroke-width="1.2"/></g>' +
      '<g class="bp bheart" data-p="heart"><g class="hb"><path d="M186 230 C158 212 158 186 173 182 C181 180 186 186 186 190 C186 186 192 180 200 182 C215 186 215 212 186 230Z" fill="#e03131" stroke="#a51111" stroke-width="1.5"/><path d="M178 196 q8 6 16 0" stroke="#ffc9c9" stroke-width="1.5" fill="none"/></g></g>' +
      '<g class="bp bperi" data-p="pericardium"><path d="M186 238 C150 216 150 180 172 176 C181 175 186 181 186 185 C186 181 193 175 202 176 C222 180 222 216 186 238Z" fill="none" stroke="#f08c00" stroke-width="2" stroke-dasharray="3 3"/></g>' +
      // leak dots along peripheral vessels (state.leak)
      '<g class="leak"><circle cx="98" cy="232" r="3"/><circle cx="268" cy="232" r="3"/><circle cx="88" cy="292" r="3"/><circle cx="278" cy="292" r="3"/><circle cx="160" cy="430" r="3"/><circle cx="204" cy="430" r="3"/></g>' +
      // signal paths
      '<path class="sig sig-sns" d="M193 112 C190 100 186 94 180 90 L180 260 M180 200 L196 204 M180 260 L150 268 M180 260 L210 268 M180 150 L104 220 M180 150 L256 220"/>' +
      '<path class="sig sig-raas" d="M150 290 C138 280 136 262 150 252 C160 240 150 220 146 206 C150 190 170 180 172 200"/>' +
      '<path class="sig sig-adh" d="M180 82 C200 120 230 200 210 286"/>' +
      '<g class="shunt"><path d="M100 300 C110 250 130 220 160 210" /><path d="M262 300 C250 250 230 220 200 210"/><path d="M170 330 C150 300 150 260 170 236"/></g>' +
      '<g class="bmarks"></g>' +
      '</svg>';
  }
  /* body = { gauge: {label,color} | false, baseline?: {hr,sv,svr,map}, steps: [{ title, text (html, one short line), parts:[ids],
   *   labels?: [{part, text (2–4 words)}]   short tags drawn ON the body map (callouts:[{part,text}] also accepted),
   *   heart?:  {hr, sv (mL), svr, map}       drives the CO = HR × SV gauge (CO is computed),
   *   state: { vol|gauge (0-1), hr, constrict (0-1), dilate (0-1), shunt (0-1), leak (0-1), congestion (0-1),
   *            contractility (0-1, 1 = normal), enlarged (0-1), fail (bool), signals: ['sns','raas','adh'] } }] }
   * One interactive slide: body map + one line of text + heart/CO gauge, Prev/Next, step dots, swipe, arrow keys. */
  var HG = [
    { k: 'hr', l: 'HR', u: 'bpm', max: 180, lo: 60, hi: 100 },
    { k: 'sv', l: 'SV', u: 'mL', max: 100, lo: 60, hi: 100 },
    { k: 'co', l: 'CO', u: 'L/min', max: 10, lo: 4, hi: 8, dec: 1 },
    { k: 'svr', l: 'SVR', u: '', max: 2400, lo: 800, hi: 1200 },
    { k: 'map', l: 'MAP', u: 'mmHg', max: 130, lo: 70, hi: 105, crit: 65 }
  ];
  function Body(host, data) {
    var B = data.body, steps = B.steps, i = 0, p = uid('bd');
    var hasHeart = steps.some(function (s) { return s.heart; });
    var base = B.baseline || { hr: 75, sv: 70, svr: 1150, map: 80 };
    host.classList.add('body-cmp', 'card');
    host.setAttribute('tabindex', '-1');
    host.innerHTML =
      '<div class="bstep-top"><span class="eyebrow bstep-n"></span><div class="dots" role="group" aria-label="Steps">' + steps.map(function (s, j) {
        return '<button type="button" class="dot" data-j="' + j + '" aria-label="Step ' + (j + 1) + ': ' + esc(s.title) + '"></button>';
      }).join('') + '</div></div>' +
      '<div class="body-fig">' + bodySVG(p, B.gauge) + '<div class="body-legend" aria-hidden="true"><span class="lg lg-sns">SNS</span><span class="lg lg-raas">RAAS</span><span class="lg lg-adh">ADH</span><span class="lg lg-shunt">Shunt</span></div></div>' +
      '<div class="body-txt" aria-live="polite"><h3 class="bstep-t"></h3><p class="bstep-x"></p><p class="sr-only bstep-sr"></p></div>' +
      (hasHeart ? '<div class="hgauge" aria-hidden="true"><div class="hg-eq"><span class="hg-heart">' + icon('heart') + '</span><b>CO = HR × SV</b><span class="hg-calc"></span></div>' +
        HG.map(function (g) {
          return '<div class="hg" data-k="' + g.k + '"><span class="hg-l">' + g.l + '</span><span class="hg-t"><span class="hg-z" style="left:' + (g.lo / g.max * 100) + '%;width:' + ((g.hi - g.lo) / g.max * 100) + '%"></span>' +
            (g.crit ? '<span class="hg-c" style="left:' + (g.crit / g.max * 100) + '%"></span>' : '') + '<i></i></span><b class="hg-v"></b><span class="hg-d"></span></div>';
        }).join('') + '</div>' : '') +
      '<div class="step-nav"><button type="button" class="btn btn-ghost bprev">' + icon('left') + 'Prev</button><span class="swipe-hint" aria-hidden="true">swipe</span><button type="button" class="btn bnext">Next' + icon('right') + '</button></div>';
    var svg = $('svg', host), marks = $('.bmarks', svg);
    function tagSVG(c) {
      var a = ANCH[c.part] || [180, 280], txt = String(c.text || PARTS[c.part] || c.part), w = Math.min(200, 14 + txt.length * 6.3);
      var right = a[0] >= 172, x = right ? a[0] + 12 : a[0] - 12 - w;
      x = clamp(x, 2, 358 - w);
      return '<g class="bmark"><circle cx="' + a[0] + '" cy="' + a[1] + '" r="6"/><rect x="' + x.toFixed(1) + '" y="' + (a[1] - 11) + '" width="' + w.toFixed(1) + '" height="22" rx="11"/>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (a[1] + 4) + '" text-anchor="middle">' + esc(txt) + '</text></g>';
    }
    function gauge(h) {
      var v = { hr: h.hr, sv: h.sv, co: h.hr * h.sv / 1000, svr: h.svr, map: h.map };
      var b = { hr: base.hr, sv: base.sv, co: base.hr * base.sv / 1000, svr: base.svr, map: base.map };
      HG.forEach(function (g) {
        var row = $('.hg[data-k="' + g.k + '"]', host), x = v[g.k];
        if (x == null) { row.hidden = true; return; }
        row.hidden = false;
        var out = (g.crit && x < g.crit) ? 'crit' : (x < g.lo || x > g.hi) ? 'warn' : 'ok';
        if (g.k === 'co' && x < g.lo) out = 'crit';
        $('i', row).style.width = clamp(x / g.max * 100, 2, 100) + '%';
        row.className = 'hg hg-' + out;
        $('.hg-v', row).textContent = (g.dec ? x.toFixed(g.dec) : Math.round(x)) + (g.u ? ' ' + g.u : '');
        var dd = x - b[g.k], rel = Math.abs(dd) / (b[g.k] || 1);
        $('.hg-d', row).textContent = rel < 0.04 ? '↔' : dd > 0 ? (rel > 0.3 ? '▲▲' : '▲') : (rel > 0.3 ? '▼▼' : '▼');
      });
      $('.hg-calc', host).textContent = Math.round(v.hr) + ' × ' + Math.round(v.sv) + ' mL = ' + v.co.toFixed(1) + ' L/min';
      $('.hgauge', host).classList.toggle('hg-fail', v.co < 4);
      $('.hg-heart', host).style.setProperty('--beat', (60 / (v.hr || 75)).toFixed(2) + 's');
      return 'Heart rate ' + Math.round(v.hr) + ', stroke volume ' + Math.round(v.sv) + ' mL, cardiac output ' + v.co.toFixed(1) + ' L/min, SVR ' + Math.round(v.svr) + ', MAP ' + Math.round(v.map) + '.';
    }
    function show(k) {
      i = clamp(k, 0, steps.length - 1);
      var s = steps[i], st = s.state || {};
      $('.bstep-n', host).textContent = 'Step ' + (i + 1) + ' / ' + steps.length;
      $$('.dots .dot', host).forEach(function (d, j) { d.className = 'dot' + (j < i ? ' done' : j === i ? ' cur' : ''); if (j === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
      $('.bstep-t', host).textContent = s.title;
      $('.bstep-x', host).innerHTML = s.text || '';
      var parts = s.parts || [];
      $$('.bp', svg).forEach(function (g) {
        var ids = [g.getAttribute('data-p')].concat((g.getAttribute('data-p2') || '').split(' '));
        g.classList.toggle('hl', ids.some(function (x) { return x && parts.indexOf(x) >= 0; }));
      });
      svg.classList.toggle('dim', parts.length > 0);
      var tags = s.labels || s.callouts || [];
      marks.innerHTML = tags.map(tagSVG).join('');
      $('.bstep-sr', host).textContent = tags.map(function (c) { return (PARTS[c.part] || c.part) + ': ' + c.text + '.'; }).join(' ') + (s.heart && hasHeart ? ' ' + gauge(s.heart) : '');
      var vol = st.vol == null ? 1 : st.vol, gv = st.gauge == null ? vol : st.gauge;
      var f = $('.bvol-f', svg);
      if (f) { f.setAttribute('y', 130 + 300 * (1 - gv)); f.setAttribute('height', 300 * gv); $('.bvol-t', svg).textContent = Math.round(gv * 100) + '%'; }
      svg.style.setProperty('--beat', (60 / (st.hr || 75)).toFixed(2) + 's');
      svg.style.setProperty('--flow', (2.4 * (75 / (st.hr || 75)) * (vol < 0.75 ? 1.4 : 1)).toFixed(2) + 's');
      svg.style.setProperty('--per-w', (5.5 - 2.8 * (st.constrict || 0) + 3.5 * (st.dilate || 0)).toFixed(2));
      svg.style.setProperty('--amp', (1 + 0.14 * (st.contractility == null ? 1 : st.contractility)).toFixed(3));
      svg.style.setProperty('--hsz', (1 + 0.22 * (st.enlarged || 0)).toFixed(3));
      svg.style.setProperty('--cong', clamp(st.congestion || 0, 0, 1));
      svg.style.setProperty('--leak', clamp(st.leak || 0, 0, 1));
      svg.style.setProperty('--per-o', (1 - 0.55 * (st.shunt || 0)).toFixed(2));
      svg.style.setProperty('--vol-o', (0.45 + 0.55 * vol).toFixed(2));
      var sig = st.signals || [];
      ['sns', 'raas', 'adh'].forEach(function (k2) { svg.classList.toggle('show-' + k2, sig.indexOf(k2) >= 0); });
      svg.classList.toggle('show-shunt', (st.shunt || 0) > 0.4);
      svg.classList.toggle('fail', !!st.fail);
      $('.bprev', host).disabled = i === 0;
      $('.bnext', host).innerHTML = i === steps.length - 1 ? 'Restart' + icon('refresh') : 'Next' + icon('right');
    }
    $('.bprev', host).addEventListener('click', function () { show(i - 1); });
    $('.bnext', host).addEventListener('click', function () { show(i === steps.length - 1 ? 0 : i + 1); });
    $$('.dots .dot', host).forEach(function (d) { d.addEventListener('click', function () { show(+d.dataset.j); }); });
    host.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
    });
    // swipe left / right on phones (vertical scrolling keeps working)
    var sx = null, sy = 0;
    host.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    host.addEventListener('touchend', function (e) {
      if (sx == null) return;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(dx < 0 ? Math.min(i + 1, steps.length - 1) : i - 1);
    }, { passive: true });
    show(0);
  }

  /* ------------------------------------------------------------ cell */
  function cellSVG() {
    var o2 = '', rbc = '', na = '', wat = '', lac = '', atp = '';
    for (var i = 0; i < 10; i++) o2 += '<g class="o2d" style="--d:' + (i * 0.32).toFixed(2) + 's;--y:' + (40 + (i * 37) % 240) + 'px"><circle r="7"/><text y="3">O₂</text></g>';
    for (i = 0; i < 6; i++) rbc += '<ellipse class="rbc" cx="50" cy="' + (i * 60) + '" rx="16" ry="9" style="--d:' + (i * 0.5) + 's"/>';
    for (i = 0; i < 6; i++) na += '<g class="nai" style="--d:' + (i * 0.4) + 's;--x:' + (290 + i * 14) + 'px"><circle r="7"/><text y="3">Na⁺</text></g>';
    for (i = 0; i < 6; i++) wat += '<path class="h2o" style="--d:' + (i * 0.55) + 's;--x:' + (120 + i * 60) + 'px" d="M0 -7 C-5 0 -5 5 0 5 C5 5 5 0 0 -7Z"/>';
    var lp = [[200, 160], [250, 260], [430, 170], [300, 120], [470, 230], [380, 260], [220, 200], [330, 230]];
    lp.forEach(function (p, j) { lac += '<g class="lac" data-n="' + j + '" transform="translate(' + p[0] + ' ' + p[1] + ')"><polygon points="0,-8 7,-4 7,4 0,8 -7,4 -7,-4"/><text y="3">La</text></g>'; });
    [[232, 98], [258, 214], [446, 104], [440, 214]].forEach(function (p, j) { atp += '<text class="atp" x="' + p[0] + '" y="' + (p[1] - 24) + '" style="--d:' + (j * 0.45) + 's">ATP</text>'; });
    function mito(x, y, r) {
      return '<g class="mito" transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><ellipse rx="34" ry="15"/><path d="M-26 0 l6 -8 l6 14 l6 -14 l6 14 l6 -14 l6 14 l6 -14 l4 8" fill="none"/></g>';
    }
    return '<svg class="cell-svg" viewBox="0 0 560 320" role="img" aria-label="Cell with mitochondria, sodium-potassium pump and lactate">' +
      '<rect x="22" y="0" width="56" height="320" rx="14" class="cap"/><g class="rbcs">' + rbc + '</g>' +
      '<text x="50" y="314" class="lbl" text-anchor="middle">capillary</text>' +
      '<g class="cellg"><ellipse class="memb" cx="330" cy="166" rx="196" ry="128"/>' +
      '<ellipse class="nuc" cx="350" cy="168" rx="48" ry="38"/><ellipse cx="356" cy="164" rx="14" ry="10" fill="#9775fa" opacity=".6"/>' +
      mito(232, 98, -15) + mito(258, 214, 12) + mito(446, 104, 18) + mito(440, 214, -10) +
      '<g class="lacs">' + lac + '</g>' + atp +
      '<g class="pump" transform="translate(330 40)"><rect x="-20" y="-14" width="40" height="28" rx="6"/><text y="4" text-anchor="middle">Na⁺/K⁺</text><path class="pump-x" d="M-14 -10 L14 10 M14 -10 L-14 10"/></g>' +
      '<g class="nas">' + na + '</g><g class="h2os">' + wat + '</g>' +
      '</g><g class="o2s">' + o2 + '</g>' +
      '<g class="frag"><path d="M150 80 l-16 -10 M520 120 l18 -6 M510 250 l16 12 M170 268 l-14 12 M330 296 l0 18"/></g>' +
      '</svg>';
  }
  function Cell(host, data) {
    var C = data.cell;
    host.classList.add('cellc');
    host.innerHTML = '<div class="cell-fig card">' + cellSVG() + '</div>' +
      '<div class="cell-panel card">' +
      '<label class="co-sl"><span>' + icon('lungs') + ' O₂ delivery to the cell <output class="cell-o">100%</output></span><input type="range" class="rng-rev" min="0" max="100" value="100" step="1" aria-label="Oxygen delivery percent"></label>' +
      '<div class="cell-phase" aria-live="polite"><b class="cp-l"></b><span class="cp-x"></span></div>' +
      '<div class="cell-meters">' +
      '<div class="meter"><span class="m-l">ATP / glucose</span><b class="m-atp"></b></div>' +
      '<div class="meter gauge"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#e9ecef" stroke-width="12"/>' +
      '<path d="M10 62 A50 50 0 0 1 30 22" fill="none" stroke="' + SEV.normal + '" stroke-width="12"/><path d="M30 22 A50 50 0 0 1 60 12" fill="none" stroke="' + SEV.mild + '" stroke-width="12"/><path d="M60 12 A50 50 0 0 1 110 62" fill="none" stroke="' + SEV.critical + '" stroke-width="12"/>' +
      '<line class="needle" x1="60" y1="62" x2="60" y2="20" stroke="#212529" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="62" r="5" fill="#212529"/></svg><span class="m-l">Lactate</span><b class="m-lac"></b></div>' +
      '<div class="meter"><span class="m-l">pH</span><b class="m-ph"></b></div>' +
      '</div><div class="chain cell-chain">' + C.phases.map(function (p, n) { return (n ? '<span class="arr" aria-hidden="true">→</span>' : '') + '<span class="chip" data-l="' + esc(p.label) + '">' + esc(p.chip || p.label) + '</span>'; }).join('') + '</div></div>';
    var svg = $('svg', host), inp = $('input', host);
    function upd() {
      var o = +inp.value;
      var ph = C.phases.filter(function (p) { return o >= p.min; })[0] || C.phases[C.phases.length - 1];
      var lac = interpPts(C.points, 'o2', o, 'lactate'), pH = interpPts(C.points, 'o2', o, 'ph');
      $('.cell-o', host).textContent = o + '%';
      $('.cp-l', host).textContent = ph.label; $('.cp-x', host).textContent = ph.text;
      $('.cell-phase', host).style.cssText = sevVars(ph.sev);
      $('.m-atp', host).textContent = ph.atp;
      $('.m-lac', host).textContent = lac.toFixed(1) + ' mmol/L';
      $('.m-lac', host).style.color = lac >= 4 ? SEV_T.critical : lac >= 2 ? SEV_T.moderate : SEV_T.normal;
      $('.m-ph', host).textContent = pH.toFixed(2);
      $('.m-ph', host).style.color = pH < 7.35 ? SEV_T.critical : SEV_T.normal;
      var ang = -90 + clamp(lac / 10, 0, 1) * 180;
      $('.needle', host).setAttribute('transform', 'rotate(' + ang + ' 60 62)');
      svg.style.setProperty('--o2n', o / 100);
      $$('.o2d', svg).forEach(function (d, j) { d.style.display = j < Math.round(o / 10) ? '' : 'none'; });
      var nl = Math.round(clamp((lac - 1) / 8, 0, 1) * 8);
      $$('.lac', svg).forEach(function (d, j) { d.style.opacity = j < nl ? 1 : 0; });
      svg.classList.toggle('mito-mixed', ph.mito === 'mixed'); svg.classList.toggle('mito-off', ph.mito === 'off');
      svg.classList.toggle('pump-fail', !!ph.pumpFail); svg.classList.toggle('lysis', !!ph.lysis);
      var sw = ph.swell || 0;
      $('.cellg', svg).setAttribute('transform', 'translate(330 166) scale(' + (1 + sw * 0.1) + ') translate(-330 -166)');
      var reached = false;
      $$('.cell-chain .chip', host).forEach(function (c) { var hit = c.getAttribute('data-l') === ph.label; if (hit) reached = true; c.classList.toggle('on', hit); });
      var order = C.phases.map(function (p) { return p.label; }), pi = order.indexOf(ph.label);
      $$('.cell-chain .chip', host).forEach(function (c, j) { c.classList.toggle('past', j < pi); });
    }
    inp.addEventListener('input', upd); upd();
  }

  /* ------------------------------------------------------------ step-through flow
   * fix = { steps: [{icon, title, bullets:[html], warn?:html, visual?:'gauges'|'plr'|'mtp', more?:html }] } */
  var VIS = {
    // relative flow through peripheral catheters: short + wide = fastest (Poiseuille). Bars are relative, not mL/min.
    gauges: function () {
      var g = [['14 G', '#f08c00', 1], ['16 G', '#868e96', 0.72], ['18 G', '#2f9e44', 0.42], ['20 G', '#e64980', 0.25]];
      return '<svg viewBox="0 0 260 120" role="img" aria-label="Relative flow: 14 gauge fastest, then 16, 18, 20 gauge slowest">' + g.map(function (x, i) {
        var y = 14 + i * 27;
        return '<rect x="6" y="' + (y - 7) + '" width="34" height="14" rx="4" fill="' + x[1] + '"/><text x="23" y="' + (y + 4) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">' + x[0] + '</text>' +
          '<rect x="46" y="' + (y - 5) + '" width="200" height="10" rx="5" fill="#eef2f7"/><rect x="46" y="' + (y - 5) + '" width="' + Math.round(200 * x[2]) + '" height="10" rx="5" fill="#4dabf7"/>';
      }).join('') + '<text x="246" y="118" text-anchor="end" font-size="9" fill="#5b6b7d">relative flow →</text></svg>';
    },
    plr: function () {
      return '<svg viewBox="0 0 260 120" role="img" aria-label="Passive leg raise: from semi-recumbent to supine with legs raised 45 degrees, a reversible test">' +
        '<g fill="none" stroke="#10233a" stroke-width="3" stroke-linecap="round"><path d="M10 96 h100"/><path d="M20 90 l34 -34"/><path d="M54 56 h0"/><path d="M20 90 h76"/></g>' +
        '<circle cx="60" cy="48" r="8" fill="#e9b898"/><text x="60" y="114" text-anchor="middle" font-size="10" fill="#5b6b7d">45° head up</text>' +
        '<path d="M118 66 h22" stroke="#1971c2" stroke-width="3" marker-end="url(#vis-ar)"/>' +
        '<defs><marker id="vis-ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#1971c2"/></marker></defs>' +
        '<g fill="none" stroke="#10233a" stroke-width="3" stroke-linecap="round"><path d="M150 96 h104"/><path d="M160 90 h50"/><path d="M210 90 l32 -32"/></g>' +
        '<circle cx="158" cy="82" r="8" fill="#e9b898"/><path d="M226 64 q8 10 2 22" stroke="#c92a2a" stroke-width="2.5" fill="none"/>' +
        '<text x="202" y="114" text-anchor="middle" font-size="10" fill="#5b6b7d">legs up 45° · ~1 min</text></svg>';
    },
    mtp: function () {
      var b = [['RBC', '#c92a2a'], ['Plasma', '#f6c343'], ['Plt', '#ffe8a3']];
      return '<svg viewBox="0 0 260 110" role="img" aria-label="Balanced transfusion: RBC to plasma to platelets 1 to 1 to 1">' + b.map(function (x, i) {
        var cx = 44 + i * 86;
        return '<rect x="' + (cx - 22) + '" y="10" width="44" height="58" rx="10" fill="#fff" stroke="#adb5bd" stroke-width="2"/><rect x="' + (cx - 19) + '" y="24" width="38" height="41" rx="8" fill="' + x[1] + '"/>' +
          '<text x="' + cx + '" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#10233a">' + x[0] + '</text>' + (i < 2 ? '<text x="' + (cx + 43) + '" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#5b6b7d">:</text>' : '');
      }).join('') + '<text x="130" y="106" text-anchor="middle" font-size="10" fill="#5b6b7d">~1 : 1 : 1 · warmed · watch iCa²⁺</text></svg>';
    }
  };
  function Steps(host, data) {
    var F = data.fix, steps = F.steps, i = 0;
    host.classList.add('flow');
    host.innerHTML = '<ol class="flow-rail" role="list">' + steps.map(function (s, n) {
      return '<li><button type="button" class="flow-b" data-i="' + n + '"><span class="flow-ic">' + icon(s.icon) + '<span class="flow-n">' + (n + 1) + '</span></span><span class="flow-t">' + esc(s.title) + '</span></button></li>';
    }).join('') + '</ol><div class="flow-card card"><div class="flow-body" aria-live="polite"></div>' +
      '<div class="step-nav"><button type="button" class="btn btn-ghost fprev">' + icon('left') + 'Prev</button><button type="button" class="btn fnext"></button></div></div>';
    var body = $('.flow-body', host), prevB = $('.fprev', host), nextB = $('.fnext', host);
    function show(k) {
      i = clamp(k, 0, steps.length - 1);
      var s = steps[i], vis = s.visual && VIS[s.visual] ? VIS[s.visual]() : '';
      $$('.flow-b', host).forEach(function (b, n) { b.setAttribute('aria-current', n === i ? 'step' : 'false'); b.classList.toggle('done', n < i); });
      body.innerHTML = '<div class="flow-ch">' + icon(s.icon) + '<div><span class="eyebrow">Step ' + (i + 1) + ' of ' + steps.length + '</span><h3 tabindex="-1">' + esc(s.title) + '</h3></div></div>' +
        '<div class="flow-cols' + (vis ? ' has-vis' : '') + '"><ul class="ticks">' + s.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' +
        (vis ? '<div class="flow-vis">' + vis + '</div>' : '') + '</div>' +
        (s.more ? '<details class="flow-more"><summary>' + icon('info') + 'Details</summary><div>' + s.more + '</div></details>' : '') +
        (s.warn ? '<p class="warnline">' + icon('warn') + '<span>' + s.warn + '</span></p>' : '');
      prevB.disabled = i === 0;
      nextB.innerHTML = i === steps.length - 1 ? 'Start over' + icon('refresh') : 'Next' + icon('right');
    }
    prevB.addEventListener('click', function () { show(i - 1); if (prevB.disabled) nextB.focus(); });
    nextB.addEventListener('click', function () { var wrapAround = i === steps.length - 1; show(wrapAround ? 0 : i + 1); if (wrapAround) $('h3', body).focus(); });
    $$('.flow-b', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
  }

  /* ------------------------------------------------------------ info tiles */
  function Tiles(host, data) {
    host.classList.add('tiles');
    host.innerHTML = data.tiles.map(function (t) {
      return '<div class="tile card" style="' + sevVars(t.sev || 'info') + '">' + '<div class="tile-h">' + icon(t.icon) + '<h4>' + esc(t.title) + '</h4></div>' +
        (t.big ? '<p class="tile-big">' + esc(t.big) + '</p>' : '') + '<p class="tile-x">' + t.text + '</p></div>';
    }).join('');
  }

  /* ------------------------------------------------------------ lethal triad */
  function Triad(host, data) {
    var T = data.triad;
    host.classList.add('triad', 'card');
    var pos = [[50, 7], [17, 86], [83, 86]];
    host.innerHTML = '<div class="triad-fig"><svg viewBox="0 0 300 260" aria-hidden="true">' +
      '<path d="M150 30 L270 230 L30 230Z" fill="#fff5f5" stroke="#e03131" stroke-width="3" stroke-linejoin="round"/>' +
      '<g class="triad-spin"><path d="M150 80 A70 70 0 0 1 208 178" fill="none" stroke="#fa5252" stroke-width="4" marker-end="url(#tri-a)"/>' +
      '<path d="M200 192 A70 70 0 0 1 100 192" fill="none" stroke="#fa5252" stroke-width="4" marker-end="url(#tri-a)"/>' +
      '<path d="M92 178 A70 70 0 0 1 142 80" fill="none" stroke="#fa5252" stroke-width="4" marker-end="url(#tri-a)"/></g>' +
      '<defs><marker id="tri-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#fa5252"/></marker></defs>' +
      '<text x="150" y="150" text-anchor="middle" font-size="15" font-weight="800" fill="#c92a2a">' + esc(T.center) + '</text>' +
      '</svg>' + T.corners.map(function (c, n) {
        return '<button type="button" class="tri-b" aria-pressed="false" style="left:' + pos[n][0] + '%;top:' + pos[n][1] + '%" data-i="' + n + '">' + icon(c.icon) + '<span>' + esc(c.label) + '</span></button>';
      }).join('') + '</div><div class="triad-txt" aria-live="polite"><h3>' + esc(T.title) + '</h3><p class="triad-x">' + esc(T.intro) + '</p></div>';
    $$('.tri-b', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var c = T.corners[+b.dataset.i];
        $$('.tri-b', host).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('.triad-txt', host).innerHTML = '<h3>' + icon(c.icon) + esc(c.label) + '</h3><ul class="ticks">' + c.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>';
      });
    });
  }

  /* ------------------------------------------------------------ fluids / treatments
   * fluids = { items:[{id,name,kind,tag,tonic,color,fill,dist?:{iv,is,ic},use[],se[],watch[],comp?{}}],
   *            scenarios:[{id,label,icon,picks[],avoid[],note}],
   *            kinds?: {myKind:['Label','#color']},   // extends crystalloid/colloid/blood/avoid
   *            labels?: {scenario, scenarioHint, dist, distNote, use, avoidUse, se, watch, compare, compareNote, ivBar} }
   * Items without `dist` (e.g. drugs) simply hide the "where does 1 L go" bar and panel. */
  var KIND = { crystalloid: ['Crystalloid', '#1971c2'], colloid: ['Colloid', '#7048e8'], blood: ['Blood product', '#c92a2a'], avoid: ['Avoid', '#495057'] };
  function Fluids(host, data) {
    var F = data.fluids, items = F.items, sel = items[0].id;
    var K = Object.assign({}, KIND, F.kinds || {});
    var Lb = Object.assign({ scenario: 'Pick a scenario', scenarioHint: 'Tap a scenario to see the best fit.', dist: 'Where does 1 L go?',
      distNote: '*Approximate distribution after equilibration (crystalloid ~1/4 stays intravascular). Real-world effect varies with capillary leak.',
      use: 'Use when', avoidUse: 'Why avoid', se: 'Side effects', watch: 'Nurse watch', compare: 'Compare composition',
      compareNote: 'Electrolytes in mEq/L (approximate; check your product label).', ivBar: 'mL stays in vessels*' }, F.labels || {});
    var hasDist = items.some(function (f) { return f.dist; }), hasComp = items.some(function (f) { return f.comp; });
    function kind(f) { return K[f.kind] || ['', '#495057']; }
    host.classList.add('fluids');
    host.innerHTML =
      (F.scenarios && F.scenarios.length ? '<div class="scn card"><span class="eyebrow">' + icon('target') + ' ' + esc(Lb.scenario) + '</span><div class="scn-b">' + F.scenarios.map(function (s) {
        return '<button type="button" class="chip-b" aria-pressed="false" data-s="' + s.id + '">' + icon(s.icon) + esc(s.label) + '</button>';
      }).join('') + '</div><p class="scn-out" aria-live="polite">' + esc(Lb.scenarioHint) + '</p></div>' : '') +
      '<div class="fl-grid">' + items.map(function (f) {
        var k = kind(f);
        return '<button type="button" class="fl ' + (f.kind === 'avoid' ? 'fl-avoid' : '') + '" data-id="' + f.id + '" style="--k:' + k[1] + '">' +
          '<span class="fl-bag" aria-hidden="true"><svg viewBox="0 0 40 56"><rect x="6" y="6" width="28" height="40" rx="7" fill="#fff" stroke="currentColor" stroke-width="2"/><rect x="8" y="' + (8 + 36 * (1 - (f.fill || 0.75))) + '" width="24" height="' + (36 * (f.fill || 0.75)) + '" rx="5" fill="' + (f.color || '#d0ebff') + '"/><path d="M20 46v8" stroke="currentColor" stroke-width="2"/></svg></span>' +
          '<span class="fl-n">' + esc(f.name) + '</span><span class="fl-k">' + (f.kind === 'avoid' ? icon('x') : '') + esc(f.tag || k[0]) + '</span>' +
          (f.dist ? '<span class="fl-iv" title="Share staying in vessels"><i style="width:' + Math.round((f.dist.iv / 1000) * 100) + '%"></i></span><span class="fl-ivt">' + f.dist.iv + ' ' + esc(Lb.ivBar) + '</span>' : '') +
          '<span class="fl-badge" aria-hidden="true"></span><span class="sr-only fl-sr"></span></button>';
      }).join('') + '</div>' +
      '<div class="fl-detail card" aria-live="polite"></div>' +
      (hasDist ? '<div class="fl-comp card"><div class="fl-comp-h"><span class="eyebrow">' + icon('drop') + ' ' + esc(Lb.dist) + '</span><span class="fl-comp-n"></span></div>' +
      '<div class="cmp3"><div class="cmpt" data-c="ic"><div class="cmpt-box"><i></i></div><b>Intracellular</b><span></span></div>' +
      '<div class="cmpt" data-c="is"><div class="cmpt-box"><i></i></div><b>Interstitial</b><span></span></div>' +
      '<div class="cmpt" data-c="iv"><div class="cmpt-box"><i></i></div><b>Intravascular</b><span></span></div></div>' +
      '<p class="fine">' + esc(Lb.distNote) + '</p></div>' : '') +
      (hasComp ? '<details class="fl-table card"><summary>' + icon('list') + ' ' + esc(Lb.compare) + '</summary><div class="tbl-wrap"><table><thead><tr><th>Fluid</th><th>Na⁺</th><th>Cl⁻</th><th>K⁺</th><th>Ca²⁺</th><th>Other</th><th>Tonicity</th></tr></thead><tbody>' +
      items.filter(function (f) { return f.comp; }).map(function (f) {
        var c = f.comp; return '<tr><th scope="row">' + esc(f.name) + '</th><td>' + esc(c.na) + '</td><td>' + esc(c.cl) + '</td><td>' + esc(c.k) + '</td><td>' + esc(c.ca) + '</td><td>' + esc(c.other) + '</td><td>' + esc(f.tonic) + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="fine">' + esc(Lb.compareNote) + '</p></details>' : '');

    function list(a) { return '<ul>' + (a || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
    function pick(id) {
      sel = id;
      var f = items.filter(function (x) { return x.id === id; })[0];
      if (!f) return;
      var k = kind(f);
      $$('.fl', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false'); });
      var d = $('.fl-detail', host);
      d.style.setProperty('--k', k[1]);
      d.innerHTML = '<div class="fd-h"><h3>' + esc(f.name) + '</h3><span class="pill" style="--k:' + k[1] + '">' + esc(f.tag || k[0]) + '</span>' + (f.tonic ? '<span class="pill pill-l">' + esc(f.tonic) + '</span>' : '') + '</div>' +
        '<div class="fd-cols">' +
        '<div class="fd-c fd-use"><h4>' + icon(f.kind === 'avoid' ? 'x' : 'check') + esc(f.kind === 'avoid' ? Lb.avoidUse : Lb.use) + '</h4>' + list(f.use) + '</div>' +
        '<div class="fd-c fd-se"><h4>' + icon('warn') + esc(Lb.se) + '</h4>' + list(f.se) + '</div>' +
        '<div class="fd-c fd-w"><h4>' + icon('eye') + esc(Lb.watch) + '</h4>' + list(f.watch) + '</div></div>';
      if (!hasDist) return;
      $('.fl-comp-n', host).textContent = f.name;
      var dist = f.dist || {};
      ['ic', 'is', 'iv'].forEach(function (c) {
        var v = dist[c] || 0, box = $('.cmpt[data-c="' + c + '"]', host);
        $('i', box).style.height = Math.max(0, v / 1000 * 100) + '%';
        $('span', box).textContent = f.dist ? v + ' mL' : '—';
        box.classList.toggle('zero', v === 0);
      });
    }
    $$('.fl', host).forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.id); }); });
    $$('.scn-b .chip-b', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var s = F.scenarios.filter(function (x) { return x.id === b.dataset.s; })[0];
        $$('.scn-b .chip-b', host).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('.fl', host).forEach(function (c) {
          var rec = s.picks.indexOf(c.dataset.id) >= 0, no = (s.avoid || []).indexOf(c.dataset.id) >= 0;
          c.classList.toggle('rec', rec); c.classList.toggle('notrec', no);
          $('.fl-badge', c).innerHTML = rec ? icon('check') + 'Best fit' : no ? icon('x') + 'Avoid here' : '';
          $('.fl-sr', c).textContent = rec ? ', best fit for ' + s.label : no ? ', avoid in this scenario' : '';
        });
        $('.scn-out', host).innerHTML = '<b>' + esc(s.label) + ':</b> ' + s.note;
        pick(s.picks[0]);
      });
    });
    pick(sel);
  }

  /* ------------------------------------------------------------ bolus simulator
   * sim = { weight, ranges, scenarios:[{id,label,sub,bag,start,...}], actions:[{id,label,icon,kind,enabled?(st)}],
   *         init(scn)->state, act(state,id)->{text,sev}, derive(state)->{vitals,patient,alerts[],labs[],totals[],overload},
   *         checks:[{label, hint: string | fn(v,st,d), test(v,st,d) -> true | false | null (neutral info)}],
   *         monitor: {extras, hemo, title}, labels: {scenario, actions, checks, labs, timeline, reset} }
   * Generic helpers for the model live in ShockUI.simKit (stageInterp, ease, map). */
  function Sim(host, data) {
    var M = data.sim, scn = M.scenarios[0], st = null, d = null, log = [], prevAlerts = [], busy = false, busyT = 0, gen = 0;
    var Lb = Object.assign({ scenario: 'Scenario', actions: 'Actions', checks: 'Reassess after every bolus', labs: 'Labs', timeline: 'Timeline', reset: 'Reset', monitor: 'Bolus simulator', changed: 'What changed' }, M.labels || {});
    var MO = M.monitor || {};
    var ranges = Object.assign({}, DEF_RANGES, M.ranges || {});
    var LOGMAX = 8;
    // physiologic display bounds: whatever the model does, the screen never shows impossible numbers
    var VB = { hr: [20, 220], sbp: [30, 240], dbp: [15, 160], spo2: [50, 100], rr: [4, 60], uo: [0, 400], cr: [1, 8], pleth: [0.02, 1.2], temp: [30, 42], lact: [0.3, 20] };
    var VDEC = { cr: 1, temp: 1, lact: 1, pleth: 2 };
    function actById(id) { for (var i = 0; i < M.actions.length; i++) if (M.actions[i].id === id) return M.actions[i]; return null; }
    var GUIDE = M.scenarios.some(function (x) { return x.steps && x.steps.length; });
    var mode = GUIDE ? 'guided' : 'free', G = null;
    host.classList.add('sim');
    host.innerHTML =
      (GUIDE ? '<div class="sim-mode"><p class="sim-intro">' + icon('info') + '<span>' + esc(Lb.intro || 'Guided: choose the best next step. Free play: experiment.') + '</span></p>' +
        '<div class="seg seg-sm sim-modes" role="group" aria-label="Simulator mode"><button type="button" class="seg-b" data-m="guided"><b>' + icon('list') + ' Guided</b></button>' +
        '<button type="button" class="seg-b" data-m="free"><b>' + icon('play') + ' Free play</b></button></div></div>' : '') +
      '<div class="sim-top card"><span class="eyebrow">' + icon('play') + ' ' + esc(Lb.scenario) + '</span><div class="seg seg-sm" role="group" aria-label="' + esc(Lb.scenario) + '">' + M.scenarios.map(function (s) {
        return '<button type="button" class="seg-b" data-s="' + esc(s.id) + '"><b>' + esc(s.label) + '</b><small>' + esc(s.sub || '') + '</small></button>';
      }).join('') + '</div><button type="button" class="btn btn-ghost sim-reset">' + icon('refresh') + esc(Lb.reset) + '</button></div>' +
      '<div class="sim-grid"><div class="sim-left"><div class="sim-mon"></div><div class="pt-wrap sim-pt card"></div></div>' +
      '<div class="sim-right">' +
      (GUIDE ? '<section class="card sim-guide" aria-label="Guided steps"><ol class="gd-track"></ol><div class="gd-fb" hidden></div><div class="gd-body"></div></section>' : '') +
      '<div class="card sim-actc"><span class="eyebrow">' + icon('syringe') + ' ' + esc(Lb.actions) + '</span><div class="sim-acts">' + M.actions.map(function (a) {
        return '<button type="button" class="act act-' + esc(a.kind || 'n') + '" data-a="' + esc(a.id) + '">' + icon(a.icon) + '<span>' + esc(a.label) + '</span><em class="act-tag" aria-hidden="true"></em></button>';
      }).join('') + '</div>' +
      '<div class="sim-diff" aria-hidden="true"><span class="sd-h">' + esc(Lb.changed) + '</span><div class="sd-body"><span class="sd-none">Pick an action. Changes show here.</span></div><i class="sd-bar"></i></div>' +
      '<div class="sim-tot"></div></div>' +
      '<div class="sim-alerts"></div>' +
      '<div class="card sim-ckc"><span class="eyebrow">' + icon('refresh') + ' ' + esc(Lb.checks) + '</span><ul class="checks"></ul></div>' +
      '<div class="card sim-labc"><span class="eyebrow">' + icon('flask') + ' ' + esc(Lb.labs) + '</span><div class="labs"></div></div>' +
      '<div class="card sim-logc"><span class="eyebrow">' + icon('list') + ' ' + esc(Lb.timeline) + '</span><ol class="slog"></ol></div>' +
      '</div></div><p class="sr-only sim-live" aria-live="polite" aria-atomic="true"></p>';
    var mon = Monitor($('.sim-mon', host), { compact: true, ranges: M.ranges, extras: MO.extras || ['pp', 'uo', 'cr', 'lact'], hemo: MO.hemo, title: MO.title || Lb.monitor, mapTarget: MO.mapTarget });
    var pt = Patient($('.sim-pt', host), { bag: scn.bag });
    var diffEl = $('.sim-diff', host);
    function plain(h) { var x = document.createElement('div'); x.innerHTML = h; return x.textContent; }
    var SEVW = { critical: 'Critical', severe: 'Warning', moderate: 'Caution', mild: 'Note', normal: 'Good', info: 'Info' };

    // Model output -> clean, rounded, bounded values. Everything on screen (monitor, checks, log, diff) uses THIS.
    function derive() {
      var r = M.derive(st) || {}, v = Object.assign({}, r.vitals || {});
      Object.keys(VB).forEach(function (k) {
        if (v[k] == null) return;
        var x = +v[k];
        if (!isFinite(x)) { warn('sim: non-finite ' + k + ' (' + v[k] + ') — clamped'); x = VB[k][0]; }
        x = clamp(x, VB[k][0], VB[k][1]);
        v[k] = VDEC[k] ? +x.toFixed(VDEC[k]) : Math.round(x);
      });
      if (v.dbp >= v.sbp) v.dbp = v.sbp - 4;            // never an inverted BP
      v.map = simKit.map(v);
      r.vitals = v;
      return r;
    }
    function snapshot(x) {
      var v = x.vitals, o = { hr: v.hr, bp: v.sbp + '/' + v.dbp, map: v.map, spo2: v.spo2, rr: v.rr, uo: v.uo };
      (x.labs || []).forEach(function (l) { o['lab:' + l.label] = l.value; });
      return o;
    }
    // "What changed" — each changed number with an arrow, green if it moved toward normal, red if away
    var DIFFK = [['hr', 'HR', 'hr'], ['bp', 'BP', null], ['map', 'MAP', 'map'], ['spo2', 'SpO₂', 'spo2'], ['rr', 'RR', 'rr'], ['uo', 'UO', 'uo']];
    function dist(r, x) { if (!r) return 0; return (r.lo != null && x < r.lo) ? r.lo - x : (r.hi != null && x > r.hi) ? x - r.hi : 0; }
    function diffList(a, b, x0, x1) {
      var out = [];
      DIFFK.forEach(function (k) {
        if (a[k[0]] === b[k[0]]) return;
        var q = 'nl';
        if (k[2]) { var d0 = dist(ranges[k[2]], a[k[0]]), d1 = dist(ranges[k[2]], b[k[0]]); q = d1 < d0 ? 'good' : d1 > d0 ? 'bad' : 'nl'; }
        else { q = (b.map > a.map && dist(ranges.map, a.map) > 0) ? 'good' : (b.map < a.map && dist(ranges.map, b.map) > 0) ? 'bad' : 'nl'; }
        out.push({ label: k[1], from: a[k[0]], to: b[k[0]], q: q });
      });
      (x1.labs || []).forEach(function (l) {
        var key = 'lab:' + l.label;
        if (a[key] == null || a[key] === b[key]) return;
        var prevL = (x0.labs || []).filter(function (p) { return p.label === l.label; })[0] || {};
        var rank = { normal: 0, mild: 1, moderate: 1, severe: 2, critical: 3 };
        var s0 = rank[prevL.sev || 'normal'], s1 = rank[l.sev || 'normal'];
        var f0 = String(a[key]).replace(/ g\/dL$/, ''), f1 = String(b[key]).replace(/ g\/dL$/, ''), up = parseFloat(f1) > parseFloat(f0);
        // abnormal lab moving back toward normal = good (dir says which side is abnormal); getting worse = bad
        var q = s1 < s0 ? 'good' : s1 > s0 ? 'bad' : s0 === 0 ? 'nl' : (l.dir === 'high' ? (up ? 'bad' : 'good') : l.dir === 'low' ? (up ? 'good' : 'bad') : 'nl');
        if (/^\s*[—–-]?\s*$/.test(f0)) { out.push({ label: l.label, from: null, to: f1, q: 'nl' }); return; }
        out.push({ label: l.label, from: f0, to: f1, q: q });
      });
      return out;
    }
    function diffHTML(list) {
      if (!list.length) return '<span class="sd-none">No change in vitals or labs.</span>';
      return list.map(function (c) {
        var up = parseFloat(c.to) > parseFloat(c.from);
        if (c.from == null) return '<span class="sd sd-nl"><small>' + esc(c.label) + '</small> <b>' + esc(c.to) + '</b> (new)</span>';
        return '<span class="sd sd-' + c.q + '"><small>' + esc(c.label) + '</small> ' + esc(c.from) + '<span aria-hidden="true">' + (up ? ' ▲ ' : ' ▼ ') + '</span><span class="sr-only"> to </span><b>' + esc(c.to) + '</b></span>';
      }).join('');
    }
    function diffText(list) { return list.map(function (c) { return c.from == null ? c.label + ' ' + c.to + ' (new)' : c.label + ' ' + c.from + '→' + c.to; }).join(', '); }

    function paintButtons() {
      $$('.act', host).forEach(function (b) {
        var a = actById(b.dataset.a), ok = a && (a.enabled ? !!a.enabled(st) : true);
        b.hidden = !!(a && a.guided && mode !== 'guided');      // guided-only actions: Free play keeps the original set
        if (a && a.only && a.only.indexOf(scn.id) < 0) b.hidden = true;   // scenario-specific action set
        if (b.hidden || (mode === 'guided' && G && G.finished)) ok = false;
        b.disabled = !ok;                                      // not applicable now (e.g. bleeding already controlled)
        b.setAttribute('aria-disabled', !ok ? 'true' : 'false');
      });
      // a keyboard user who just pressed a button that is now disabled keeps a sensible focus
      var f = document.activeElement;
      if (f && f.disabled && host.contains(f)) { var nx = $$('.act', host).filter(function (b) { return !b.disabled; })[0]; if (nx) nx.focus(); }
      host.classList.toggle('sim-busy', busy);
    }
    function render(msg, announce) {
      d = derive();
      mon.set(d.vitals, { silent: true, instant: announce === 'instant' });
      pt.set(Object.assign({ rr: d.vitals.rr }, d.patient));
      pt.setBag(st.bag || scn.bag || 'NS');
      $('.sim-tot', host).innerHTML = (d.totals || []).map(function (t) { return '<span class="tot"><b>' + esc(t.value) + '</b>' + esc(t.label) + '</span>'; }).join('');
      $('.labs', host).innerHTML = (d.labs || []).map(function (l) {
        var pend = l.value == null || /^\s*[—–-]?\s*$/.test(String(l.value));
        var sv = pend ? 'normal' : (l.sev || 'normal'), flag = sv === 'normal' ? '' : sv === 'critical' ? 'CRIT' : (l.dir === 'low' ? '▼' : l.dir === 'high' ? '▲' : '!');
        return '<span class="lab" data-lab="' + esc(l.label) + '" style="' + sevVars(sv) + '"><small>' + esc(l.label) + (flag ? ' <em class="lab-f">' + flag + '</em>' : '') + '</small><b>' + esc(l.value) + '</b>' +
          (sv !== 'normal' ? '<span class="sr-only"> (' + (sv === 'critical' ? 'critical' : 'abnormal') + ')</span>' : '') + '</span>';
      }).join('');
      $('.sim-alerts', host).innerHTML = (d.alerts || []).map(function (a) { return '<p class="alert" data-sev="' + esc(a.sev) + '" style="' + sevVars(a.sev) + '">' + icon(a.sev === 'normal' ? 'check' : 'warn') + '<span><b class="sr-only">' + SEVW[a.sev] + ': </b>' + a.text + '</span></p>'; }).join('');
      $('.checks', host).innerHTML = M.checks.map(function (c) {
        var r = c.test(d.vitals, st, d), h = typeof c.hint === 'function' ? c.hint(d.vitals, st, d) : c.hint;
        var cls = r === true ? 'ok' : r === false ? 'no' : 'na';
        return '<li class="ck ' + cls + '">' + icon(r === true ? 'check' : r === false ? 'x' : 'info') + '<span><b>' + esc(c.label) + '<span class="sr-only">: ' + (r === true ? 'met' : r === false ? 'not met' : 'information') + '</span></b><small>' + esc(h) + '</small></span></li>';
      }).join('');
      if (msg) {
        log.unshift(msg);
        if (log.length > LOGMAX) log.length = LOGMAX;
        $('.slog', host).innerHTML = log.map(function (m) {
          return '<li style="' + sevVars(m.sev || 'info') + '">' + m.text + (m.diff ? '<small class="slog-d">' + esc(m.diff) + '</small>' : '') + '</li>';
        }).join('');
      }
      paintButtons();
      // one polite announcement: the new log line + what changed + only alerts that are new since the last action
      var texts = (d.alerts || []).map(function (a) { return plain(a.text); });
      var fresh = texts.filter(function (t) { return prevAlerts.indexOf(t) < 0; });
      prevAlerts = texts;
      if (announce !== false && announce !== 'instant' && msg) $('.sim-live', host).textContent = plain(msg.text) + (msg.diff ? '. ' + msg.diff + '.' : '') + (fresh.length ? ' New alert: ' + fresh.join(' ') : '');
    }
    function endBusy() { clearTimeout(busyT); busyT = 0; if (busy) { busy = false; mon.snap(); paintButtons(); } }
    function start(s) {
      gen += 1; endBusy();
      scn = s; st = M.init(s); log = []; prevAlerts = [];
      $('.slog', host).innerHTML = '';
      $('.sd-body', diffEl).innerHTML = '<span class="sd-none">Pick an action. Changes show here.</span>';
      diffEl.classList.remove('sd-on');
      $$('.sim-top .seg-b', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.s === s.id ? 'true' : 'false'); });
      G = null;
      host.classList.toggle('sim-guided', mode === 'guided');
      $$('.sim-modes .seg-b', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === mode ? 'true' : 'false'); });
      render({ text: s.start, sev: 'info' }, start.ran ? true : 'instant');
      if (start.ran) mon.snap();               // a new scenario starts from its own numbers, not a glide from the old one
      gStart(start.ran);
      start.ran = true;
    }
    function doAct(id) {
      var a = actById(id);
      if (!a) return;
      if (a.enabled && !a.enabled(st)) return;
      // never drop a tap: a new action while the monitor is still gliding first finishes that glide, then applies
      if (busy) endBusy();
      var d0 = d, s0 = snapshot(d0), r;
      try { r = M.act(st, id) || { text: a.label, sev: 'info' }; }
      catch (e) { if (window.console) console.error('ShockUI sim action failed:', id, e); r = { text: 'That action could not be applied.', sev: 'moderate' }; }
      var nd = derive(), ch = diffList(s0, snapshot(nd), d0, nd);
      r = { text: r.text, sev: r.sev, diff: diffText(ch) };
      $('.sd-body', diffEl).innerHTML = diffHTML(ch);
      diffEl.classList.remove('sd-on'); void diffEl.offsetWidth; diffEl.classList.add('sd-on');
      var ms = mon.tweenMs();
      busy = ms > 0 && ch.length > 0;          // lock the buttons only while the monitor is gliding to the new numbers
      render(r);
      if (busy) { var g = gen; busyT = setTimeout(function () { if (g === gen) endBusy(); }, ms + 50); }
      diffEl.style.setProperty('--sd-ms', (busy ? ms : 0) + 'ms');
      return r;
    }
    /* ---------- guided mode: "What's next?" engine (generic; the steps live in the data file) */
    var gBox = $('.sim-guide', host), gFb = gBox && $('.gd-fb', gBox), gBody = gBox && $('.gd-body', gBox), gTrack = gBox && $('.gd-track', gBox);
    function val(x, a, b, c, e) { return typeof x === 'function' ? x(a, b, c, e) : x; }
    function gSteps() { return (mode === 'guided' && scn.steps) || null; }
    function gCtx(i) { return { last: G.last, done: G.prog[i].done.slice() }; }
    function gCur() { if (!G) return -1; for (var i = 0; i < G.prog.length; i++) if (!G.prog[i].ok) return i; return -1; }
    function gAcc(i) {                         // action ids that are correct for step i right now
      var sp = G.steps[i], p = G.prog[i];
      if (sp.all) return gAll(i).filter(function (x) { return p.done.indexOf(x) < 0; });
      return val(sp.accept, st, d, gCtx(i)) || [];
    }
    function gAll(i) { var sp = G.steps[i]; return (typeof sp.all === 'function' ? sp.all(st, d, gCtx(i)) : sp.all) || []; }
    function gWhy(map, id, i) { var x = map && (typeof map === 'function' ? map : map[id] != null ? map[id] : typeof map === 'string' ? map : null); return x == null ? '' : val(x, st, d, gCtx(i), id); }
    function gStart(announce) {
      if (!gBox) return;
      var S = gSteps();
      gBox.hidden = !S;
      clearMarks();
      gFb.hidden = true; gFb.innerHTML = '';
      if (!S) { G = null; paintButtons(); return; }
      G = { steps: S, prog: S.map(function () { return { ok: false, done: [], did: [], retries: 0, hints: 0, early: false }; }), last: null, retries: 0, hints: 0, finished: false };
      gPaint();
      paintButtons();
      if (announce) gSay(plain(scn.start) + '. ' + gPromptText());
    }
    function gPromptText() { var i = gCur(); if (i < 0) return ''; var sp = G.steps[i]; return 'Step ' + (i + 1) + ' of ' + G.steps.length + '. ' + val(sp.cue, st, d, gCtx(i)) + ' ' + (sp.ask || "What's next?") + gGroupNote(i, true); }
    function gGroupNote(i, txt) {
      var sp = G.steps[i]; if (!sp.all) return '';
      var left = gAcc(i).length, n = gAll(i).length;
      if (n < 2) return '';
      return txt ? ' (' + n + ' actions, any order; ' + left + ' left)' : '<small class="gd-grp">' + n + ' actions, any order · <b>' + left + ' left</b></small>';
    }
    function gSay(t) { var lv = $('.sim-live', host); lv.textContent = ''; setTimeout(function () { lv.textContent = t; }, 40); }
    function gPaint() {
      var cur = gCur();
      gTrack.innerHTML = G.steps.map(function (sp, i) {
        var stt = G.prog[i].ok ? 'done' : i === cur ? 'cur' : 'todo';
        return '<li class="gd-c" data-st="' + stt + '"' + (stt === 'cur' ? ' aria-current="step"' : '') + '><i class="gd-dot" aria-hidden="true">' + (stt === 'done' ? icon('check') : (i + 1)) + '</i><span>' + (stt === 'done' ? esc(sp.label) : '<span aria-hidden="true">' + (stt === 'cur' ? 'Now' : '?') + '</span><span class="sr-only">Step ' + (i + 1) + '</span>') +
          '<span class="sr-only">: ' + (stt === 'done' ? 'done' : stt === 'cur' ? 'current step' : 'to do') + '</span></span></li>';
      }).join('');
      var c = $('[data-st="cur"]', gTrack);
      if (c) gTrack.scrollLeft = Math.max(0, c.offsetLeft - (gTrack.clientWidth - c.offsetWidth) / 2);
      if (cur < 0) { gSummary(); return; }
      var sp = G.steps[cur];
      gBody.innerHTML = '<div class="gd-q"><p class="gd-h" tabindex="-1"><span class="gd-n">' + icon('right') + ' What\'s next? · Step ' + (cur + 1) + ' of ' + G.steps.length + '</span></p>' +
        '<p class="gd-cue">' + esc(val(sp.cue, st, d, gCtx(cur))) + '</p>' +
        '<p class="gd-ask"><b>' + esc(sp.ask || "What's next?") + '</b>' + gGroupNote(cur) + '</p>' +
        '<button type="button" class="btn btn-ghost gd-hint" aria-label="Hint: highlight the right action">' + icon('search') + ' Hint</button></div>';
      $('.gd-hint', gBody).addEventListener('click', gHint);
    }
    function clearMarks() {
      $$('.act', host).forEach(function (b) { b.classList.remove('act-wrong', 'act-right', 'act-hintme'); var t = $('.act-tag', b); if (t) t.textContent = ''; });
    }
    function gHint() {
      var i = gCur(); if (i < 0) return;
      clearMarks();
      G.hints += 1; G.prog[i].hints += 1;
      var ids = gAcc(i), names = [];
      ids.forEach(function (id) { var b = $('.act[data-a="' + id + '"]', host); if (b && !b.disabled) { b.classList.add('act-hintme'); $('.act-tag', b).textContent = '★ Hint'; names.push(actById(id).label); } });
      gSay('Hint: ' + names.join(' or '));
      var b0 = $('.act-hintme', host);
      if (b0 && b0.scrollIntoView) b0.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    }
    function gFeedback(kind, head, body, extra) {
      gFb.hidden = false;
      gFb.setAttribute('data-k', kind);
      if (kind !== 'bad') gFb.removeAttribute('data-id');
      gFb.innerHTML = '<div class="gd-fbh">' + icon(kind === 'bad' ? 'x' : kind === 'ok' ? 'check' : 'info') + '<span><b>' + esc(head) + '</b> ' + esc(body) + '</span></div>' + (extra || '');
      gFb.classList.remove('gd-pop'); void gFb.offsetWidth; gFb.classList.add('gd-pop');
    }
    // returns true when guided mode handled the tap (correct, acceptable or wrong); false = free play
    function gAct(id, btn) {
      if (!G || mode !== 'guided') return false;
      if (G.finished) return true;
      var i = gCur(), cand = [i], k, j;
      for (j = i + 1; j < G.steps.length && G.steps[j].parallel && !G.prog[j].ok; j++) { if (!G.steps[j].all && !G.steps[j].until) cand.push(j); }
      for (j = i + 1; j < G.steps.length; j++) {      // anytime steps (e.g. TXA): accepted early, whatever the position
        var sj = G.steps[j];
        if (!G.prog[j].ok && cand.indexOf(j) < 0 && !sj.all && !sj.until && sj.anytime && val(sj.anytime, st, d, gCtx(j))) cand.push(j);
      }
      var hit = -1;
      for (k = 0; k < cand.length; k++) if (gAcc(cand[k]).indexOf(id) >= 0) { hit = cand[k]; break; }
      var sp = G.steps[i], a = actById(id);
      clearMarks();
      if (hit < 0 && (val(sp.ok, st, d, gCtx(i)) || []).indexOf(id) >= 0) {     // acceptable, not the step itself
        var r0 = doAct(id) || { text: a.label, diff: '' };
        var okTxt = plain(gWhy(sp.okWhy, id, i) || r0.text).replace(/^\s*(OK|Fine)\s*:\s*/i, '');
        gFeedback('info', 'OK:', okTxt, r0.diff ? '<small class="gd-diff">' + esc(Lb.changed) + ': ' + esc(r0.diff) + '</small>' : '');
        gPaint();
        gSay('OK: ' + okTxt.replace(/[.\s]+$/, '') + '. ' + gPromptText());
        return true;
      }
      if (hit < 0) {                           // wrong: patient unchanged, counts as a retry
        // the same wrong button again while its feedback is still open (double tap, impatient taps) = same mistake
        if (!gFb.hidden && gFb.getAttribute('data-k') === 'bad' && gFb.getAttribute('data-id') === id) {
          btn.classList.add('act-wrong'); $('.act-tag', btn).textContent = '✕ Your pick';
          gFb.classList.remove('gd-pop'); void gFb.offsetWidth; gFb.classList.add('gd-pop');
          return true;
        }
        G.retries += 1; G.prog[i].retries += 1;
        var later = -1;
        for (k = i + 1; k < G.steps.length; k++) { var sk = G.steps[k]; if ((sk.all ? gAll(k) : (Array.isArray(sk.accept) ? sk.accept : [])).indexOf(id) >= 0) { later = k; break; } }
        var why = gWhy(sp.wrong, id, i) || gWhy(scn.wrong, id, i) || gWhy(M.guide && M.guide.wrong, id, i) ||
          (later >= 0 ? 'Right action, wrong time: it comes later. Deal with the current problem first.' : (Lb.wrong || 'Not the priority now. Re-read the cue and try again.'));
        btn.classList.add('act-wrong'); $('.act-tag', btn).textContent = '✕ Your pick';
        gFb.setAttribute('data-id', id);
        gFeedback('bad', 'Not the best next step.', '', '<p class="gd-you">You chose: <b>' + esc(a.label) + '</b></p><p class="gd-why">' + esc(plain(why)) + '</p>' +
          '<p class="gd-keep">' + icon('info') + ' Patient unchanged. Retries: ' + G.retries + '</p><button type="button" class="btn gd-retry">' + icon('refresh') + ' Try again</button>');
        var rb = $('.gd-retry', gFb);
        rb.addEventListener('click', function () { gFb.hidden = true; clearMarks(); var t = btn.disabled ? $$('.act', host).filter(function (x) { return !x.disabled && !x.hidden; })[0] : btn; if (t) t.focus(); });
        gSay('Not the best next step. You chose ' + a.label + '. ' + plain(why) + ' Patient unchanged. Try again.');
        rb.focus({ preventScroll: true });
        if (gFb.scrollIntoView) gFb.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
        return true;
      }
      // correct
      var P = G.prog[hit], S2 = G.steps[hit], r = doAct(id) || { text: a.label, diff: '' };
      P.done.push(id); P.did.push(a.label); G.last = id;
      if (S2.all) P.ok = gAcc(hit).length === 0;
      else if (S2.until) P.ok = !!S2.until(st, d, gCtx(hit));
      else P.ok = true;
      if (P.ok && hit !== i) P.early = true;
      var wy = plain(gWhy(S2.why, id, hit) || r.text);
      btn.classList.add('act-right'); $('.act-tag', btn).textContent = '✓';
      var nx = gCur();
      G.finished = nx < 0;
      var more = !P.ok ? (S2.all ? ' ' + gAcc(hit).length + ' more action' + (gAcc(hit).length > 1 ? 's' : '') + ' for this step (any order).' : '') : hit !== i ? ' (Step ' + (hit + 1) + ' done early: it runs alongside step ' + (i + 1) + '.)' : '';
      gFeedback('ok', 'Correct:', wy + more, r.diff ? '<small class="gd-diff">' + esc(Lb.changed) + ': ' + esc(r.diff) + '</small>' : '');
      gPaint();
      paintButtons();
      gSay('Correct: ' + wy + more + (r.diff ? ' ' + Lb.changed + ': ' + r.diff + '.' : '') + ' ' + (G.finished ? gDoneText() : gPromptText()));
      if (G.finished) {                         // focus the summary, but keep the last "Correct:" line in view above it
        var h = $('.gd-sum-h', gBody); if (h) h.focus({ preventScroll: true });
        if (gFb.scrollIntoView && (gFb.getBoundingClientRect().top < 56 || gFb.getBoundingClientRect().top > innerHeight * 0.6)) gFb.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
      }
      else if (gFb.scrollIntoView && gFb.getBoundingClientRect().top < 56) gFb.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });   // phone: result + next prompt back in view
      return true;
    }
    function gScore() { return G.prog.filter(function (p) { return p.ok && p.retries === 0; }).length; }
    function gDoneText() { return 'Scenario complete. All ' + G.steps.length + ' steps done, ' + gScore() + ' right first time, ' + G.retries + ' retr' + (G.retries === 1 ? 'y' : 'ies') + '. ' + (scn.summary ? plain(scn.summary(st, d)) : ''); }
    // recap of what was done in a step: repeated actions collapsed ("2 × LR 500 mL, 2 × Reassess")
    function gDid(p) {
      var order = [], n = {};
      p.done.forEach(function (id) { if (!n[id]) { n[id] = 0; order.push(id); } n[id] += 1; });
      return order.map(function (id) { var a = actById(id) || {}; return (n[id] > 1 ? n[id] + ' × ' : '') + (a.short || a.label || id); }).join(', ');
    }
    function gSummary() {
      var n = G.steps.length, sc = gScore(), idx = M.scenarios.indexOf(scn), nxt = M.scenarios[(idx + 1) % M.scenarios.length];
      gBody.innerHTML = '<div class="gd-sum"><p class="gd-sum-h" tabindex="-1">' + icon('star') + '<span><b>Done: all ' + n + ' steps</b>' +
        '<small class="gd-score"><b>' + sc + '/' + n + '</b> right first time · <b>' + G.retries + '</b> retr' + (G.retries === 1 ? 'y' : 'ies') + (G.hints ? ' · <b>' + G.hints + '</b> hint' + (G.hints === 1 ? '' : 's') : '') + '</small>' +
        '<small>' + (sc === n ? 'Every step right first time.' : 'Steps with a retry are marked. Replay to nail them.') + '</small></span></p>' +
        (scn.summary ? '<p class="gd-wrap">' + scn.summary(st, d) + '</p>' : '') +
        '<ol class="gd-recap">' + G.steps.map(function (sp, i) {
          var p = G.prog[i], clean = p.retries === 0;
          return '<li data-clean="' + clean + '">' + icon(clean ? 'check' : 'refresh') + '<span><b>' + esc(sp.label) + '</b> → ' + esc(gDid(p)) +
            (clean ? '<span class="sr-only"> (first try)</span>' : ' <em>(' + p.retries + ' retr' + (p.retries === 1 ? 'y' : 'ies') + ')</em>') + '</span></li>';
        }).join('') + '</ol>' +
        '<div class="gd-sum-b"><button type="button" class="btn gd-replay">' + icon('refresh') + ' Replay guided</button>' +
        '<button type="button" class="btn btn-ghost gd-free">' + icon('play') + ' Free play</button>' +
        (nxt !== scn ? '<button type="button" class="btn btn-ghost gd-next">' + icon('right') + ' Next scenario</button>' : '') + '</div></div>';
      $('.gd-replay', gBody).addEventListener('click', function () { start(scn); gFocus(); });
      $('.gd-free', gBody).addEventListener('click', function () { setMode('free'); var b = $('.sim-modes [data-m="free"]', host); if (b) b.focus(); });
      var nb = $('.gd-next', gBody); if (nb) nb.addEventListener('click', function () { start(nxt); gFocus(); });
    }
    function gFocus() { var h = $('.gd-h', gBody); if (h) { h.focus({ preventScroll: true }); if (h.scrollIntoView) h.scrollIntoView({ block: 'nearest' }); } }
    function setMode(m) { if (m === mode || !GUIDE) return; mode = m; start(scn); }
    $$('.sim-modes .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.m); }); });

    $$('.sim-top .seg-b', host).forEach(function (b) { b.addEventListener('click', function () { start(M.scenarios.filter(function (x) { return x.id === b.dataset.s; })[0]); }); });
    $('.sim-reset', host).addEventListener('click', function () { start(scn); });
    $$('.act', host).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        if (!gAct(b.dataset.a, b)) doAct(b.dataset.a);
        b.classList.remove('act-hit'); void b.offsetWidth; b.classList.add('act-hit');   // visible "got it" for every tap
      });
    });
    start(scn);
    // read-only hook for automated tests (state is a copy; the model cannot be changed through it)
    host.simTest = {
      state: function () { return JSON.parse(JSON.stringify(st)); },
      derived: function () { return JSON.parse(JSON.stringify(d)); },
      scenario: function () { return scn.id; }, busy: function () { return busy; }, log: function () { return log.slice(); },
      init: function (id) { return M.init(M.scenarios.filter(function (x) { return x.id === id; })[0]); },
      mode: function () { return mode; },
      guide: function () {
        if (!G) return null;
        return { step: gCur(), total: G.steps.length, ids: G.steps.map(function (x) { return x.id; }), retries: G.retries, hints: G.hints, finished: G.finished, score: gScore(),
          accept: gCur() >= 0 ? gAcc(gCur()) : [], recap: G.prog.map(function (p) { return { ok: p.ok, did: p.did.slice(), retries: p.retries }; }) };
      }
    };
  }

  /* ------------------------------------------------------------ quiz engine
   * quiz = [{ tag, q, options:[..], answer: index, why }                       single best answer
   *         { type:'sata', q, options:[..], answer:[indices], why }             select all that apply
   *         { type:'monitor', vitals:{hr,sbp,dbp,spo2,rr,...}, extras:[keys], q, options, answer, why } ] */
  function miniMonitor(v, keys) {
    var map = Math.round(v.dbp + (v.sbp - v.dbp) / 3);
    function t(cls, l, val) { return '<div class="qm ' + cls + '"><small>' + l + '</small><b>' + val + '</b></div>'; }
    return '<div class="qz-mon" role="img" aria-label="Monitor: HR ' + v.hr + ', BP ' + v.sbp + '/' + v.dbp + ', MAP ' + map + ', SpO2 ' + v.spo2 + ', RR ' + v.rr +
      (keys || []).map(function (k) { var d = exDef(k), r = d.calc ? d.calc(v) : v[k]; return ', ' + d.label + ' ' + exFmt0(d, r); }).join('') + '">' +
      t('qm-hr', 'HR', v.hr) + t('qm-art', 'ART', v.sbp + '/' + v.dbp + ' <i>(' + map + ')</i>') + t('qm-sp', 'SpO₂', v.spo2) + t('qm-rr', 'RR', v.rr) +
      (keys || []).map(function (k) { var d = exDef(k), r = d.calc ? d.calc(v) : v[k]; return t('qm-x', esc(d.label), exFmt0(d, r) + ' <i>' + esc(d.unit) + '</i>'); }).join('') + '</div>';
  }
  function exFmt0(d, r) { if (r == null || isNaN(r)) return '--'; if (d.fmt) return d.fmt(r); return d.dec ? r.toFixed(d.dec) : String(Math.round(r)); }
  function planLine(it) {
    if (!it.plan) return '';
    var p = Array.isArray(it.plan) ? it.plan : [it.plan];
    return '<p class="qz-plan">' + icon('book') + '<span><span class="sr-only">Exam test-plan item: </span>' + p.map(esc).join(' · ') + '</span></p>';
  }
  function Quiz(host, data) {
    var ALL = data.quiz, pool = ALL.map(function (x, n) { return n; }), i = 0, score = 0, answers = {}, sata = [];
    function perm(n) { var a = []; for (var k = 0; k < n; k++) a.push(k); for (k = n - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } return a; }
    function isOk(it, a) {
      if (it.type === 'sata') { var want = it.answer.slice().sort().join(','); return a && a.slice().sort().join(',') === want; }
      return a === it.answer;
    }
    function optsText(it, a) { return (Array.isArray(a) ? a : [a]).map(function (n) { return it.options[n]; }).join('; '); }
    host.classList.add('quiz', 'card');
    function q() {
      var it = ALL[pool[i]], multi = it.type === 'sata';
      sata = [];
      host.innerHTML = '<div class="qz-top"><span class="eyebrow">Question ' + (i + 1) + ' of ' + pool.length + '</span><span class="qz-score">' + icon('star') + '<span class="sr-only">Score </span>' + score + '</span></div>' +
        '<div class="qz-bar" aria-hidden="true"><i style="width:' + (i / pool.length * 100) + '%"></i></div>' +
        '<div class="qz-tags">' + (it.tag ? '<span class="pill pill-l">' + esc(it.tag) + '</span>' : '') + (multi ? '<span class="pill pill-sata">Select all that apply</span>' : '') + '</div>' +
        (it.type === 'monitor' ? miniMonitor(it.vitals, it.extras) : '') +
        (it.fig ? '<figure class="qz-fig">' + it.fig + (it.figCap ? '<figcaption class="fine">' + it.figCap + '</figcaption>' : '') + '</figure>' : '') +
        '<h3 class="qz-q" tabindex="-1">' + esc(it.q) + '</h3><div class="qz-opts" role="group" aria-label="Answer options">' +
        perm(it.options.length).map(function (n, pos) {
          return '<button type="button" class="qz-o' + (multi ? ' qz-multi' : '') + '" data-n="' + n + '"' + (multi ? ' aria-pressed="false"' : '') + '><span class="qz-l">' + 'ABCDEFG'[pos] + '</span><span>' + esc(it.options[n]) + '</span></button>';
        }).join('') +
        '</div><div class="qz-fb" aria-live="polite"></div><div class="qz-nav">' + (multi ? '<button type="button" class="btn qz-check" disabled>Check answer' + icon('check') + '</button>' : '') + '</div>';
      $$('.qz-o', host).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.getAttribute('aria-disabled') === 'true') return;
          if (!multi) { answer(+b.dataset.n); return; }
          var n = +b.dataset.n, at = sata.indexOf(n);
          if (at >= 0) sata.splice(at, 1); else sata.push(n);
          b.setAttribute('aria-pressed', at >= 0 ? 'false' : 'true');
          $('.qz-check', host).disabled = !sata.length;
        });
      });
      if (multi) $('.qz-check', host).addEventListener('click', function () { answer(sata.slice()); });
    }
    function answer(a) {
      var it = ALL[pool[i]], ok = isOk(it, a), right = Array.isArray(it.answer) ? it.answer : [it.answer], mine = Array.isArray(a) ? a : [a];
      if (ok) score++;
      answers[pool[i]] = a;
      $$('.qz-o', host).forEach(function (b) {
        var k = +b.dataset.n, isR = right.indexOf(k) >= 0, isM = mine.indexOf(k) >= 0;
        b.setAttribute('aria-disabled', 'true'); b.classList.add('done');
        if (isR) { b.classList.add('right'); b.insertAdjacentHTML('beforeend', icon('check', 'qz-m') + '<span class="sr-only"> (correct answer' + (isM ? ', your answer' : '') + ')</span>'); }
        else if (isM) { b.classList.add('wrong'); b.insertAdjacentHTML('beforeend', icon('x', 'qz-m') + '<span class="sr-only"> (your answer, incorrect)</span>'); }
      });
      $('.qz-score', host).innerHTML = icon('star') + '<span class="sr-only">Score </span>' + score;
      $('.qz-fb', host).innerHTML = '<p class="fb ' + (ok ? 'fb-ok' : 'fb-no') + '">' + icon(ok ? 'check' : 'x') + '<span><b>' + (ok ? 'Correct.' : 'Not quite. Correct answer: ' + esc(optsText(it, it.answer)) + '.') + '</b> ' + esc(it.why) + '</span></p>' + planLine(it);
      var last = i === pool.length - 1;
      $('.qz-nav', host).innerHTML = '<button type="button" class="btn qz-next">' + (last ? 'See score' + icon('star') : 'Next question' + icon('right')) + '</button>';
      var nb = $('.qz-next', host);
      nb.addEventListener('click', function () { if (last) { end(); } else { i++; q(); $('.qz-q', host).focus(); } });
      nb.focus({ preventScroll: true });
    }
    function end() {
      var pct = Math.round(score / pool.length * 100), r = 52, c = 2 * Math.PI * r;
      var sev = pct >= 80 ? 'normal' : pct >= 60 ? 'moderate' : 'critical';
      var missed = pool.filter(function (n) { return !isOk(ALL[n], answers[n]); });
      host.innerHTML = '<div class="qz-end"><svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="' + r + '" stroke="#e9ecef" stroke-width="12" fill="none"/>' +
        '<circle cx="60" cy="60" r="' + r + '" stroke="' + SEV[sev] + '" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="' + (c * pct / 100) + ' ' + c + '" transform="rotate(-90 60 60)"/>' +
        '<text x="60" y="66" text-anchor="middle" font-size="24" font-weight="800" fill="#12202f">' + pct + '%</text></svg>' +
        '<div><h3 tabindex="-1" class="qz-result">' + score + ' / ' + pool.length + ' correct (' + pct + '%)</h3><p>' + (pct >= 80 ? 'Strong on this topic.' : pct >= 60 ? 'Close — review the missed ones.' : 'Revisit the sections above, then retry.') + '</p>' +
        '<div class="qz-end-b"><button type="button" class="btn qz-retry">' + icon('refresh') + 'Retry all</button>' +
        (missed.length ? '<button type="button" class="btn btn-ghost qz-retry-m">' + icon('target') + 'Retry missed (' + missed.length + ')</button>' : '') + '</div></div></div>' +
        (missed.length ? '<h4 class="qz-mh">Review</h4><ol class="qz-miss">' + missed.map(function (n) {
          var it = ALL[n];
          return '<li><b>' + esc(it.q) + '</b><span class="qz-yours">' + icon('x') + 'Your answer: ' + esc(answers[n] == null ? '—' : optsText(it, answers[n])) + '</span>' +
            '<span class="qz-right">' + icon('check') + 'Correct: ' + esc(optsText(it, it.answer)) + '</span><small>' + esc(it.why) + '</small>' + planLine(it) + '</li>';
        }).join('') + '</ol>' : '');
      $('.qz-retry', host).addEventListener('click', function () { pool = ALL.map(function (x, n) { return n; }); i = 0; score = 0; answers = {}; q(); $('.qz-q', host).focus(); });
      var rm = $('.qz-retry-m', host);
      if (rm) rm.addEventListener('click', function () { pool = missed; i = 0; score = 0; answers = {}; q(); $('.qz-q', host).focus(); });
      $('h3', host).focus();
    }
    q();
  }

  /* ------------------------------------------------------------ references */
  function Refs(host, data) {
    var R = data.refs;
    host.classList.add('refs');
    host.innerHTML = '<h2>' + icon('book') + 'References</h2><ul>' + R.list.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
      (R.note ? '<p class="refs-note">' + esc(R.note) + '</p>' : '') +
      '<p class="disc">' + icon('warn') + '<span>' + esc(R.disclaimer) + '</span></p>';
  }

  /* ------------------------------------------------------------ embedded journey (3D animation in an iframe)
   * Performance: loading="lazy" + src assigned only after the host page's load event, so the iframe never
   * competes with the page's own scripts. The embedded player pauses itself when scrolled offscreen and
   * shows its own text fallback when WebGL is unavailable; the full-screen link always works. */
  function ratio(v, dflt) {
    var m = String(v || dflt).match(/([\d.]+)\s*[:\/]\s*([\d.]+)/) || String(dflt).match(/([\d.]+)\s*[:\/]\s*([\d.]+)/);
    return [+m[1], +m[2]];
  }
  function Journey(host, data) {
    var J = data.journey, a = J.aspect || {}, n = ratio(a.narrow, '9:16'), w = ratio(a.wide, '16:9');
    var full = J.href || String(J.src).replace(/([?&])embed=1&?/, '$1').replace(/[?&]$/, '');
    host.classList.add('jny');
    host.innerHTML = '<div class="jny-box" style="--an-w:' + n[0] + ';--an-h:' + n[1] + ';--aw-w:' + w[0] + ';--aw-h:' + w[1] + ';--jny-vh:' + (J.maxVh || 85) + '">' +
      '<iframe class="jny-f" title="' + esc(J.title || 'Animation') + '" loading="lazy" allow="fullscreen"></iframe>' +
      '<div class="jny-ph" aria-hidden="true">' + icon('play') + '</div></div>' +
      '<div class="jny-bar">' + (J.caption ? '<p class="jny-cap">' + J.caption + '</p>' : '') +
      '<a class="btn btn-sm btn-ghost jny-full" href="' + esc(full) + '">' + icon('play') + esc(J.openLabel || 'Open full screen') + '</a></div>';
    var f = $('iframe', host), ph = $('.jny-ph', host);
    f.addEventListener('load', function () { if (f.getAttribute('src')) ph.hidden = true; });
    function go() { f.src = J.src; }
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  }

  /* ------------------------------------------------------------ "On the exam" test-plan chips */
  function Exam(host, data) {
    var E = data.exam;
    host.classList.add('exam', 'card');
    host.innerHTML = '<h3 class="exam-h">' + icon('target') + esc(E.title || 'On the exam') + '</h3>' +
      '<div class="exam-g">' + E.groups.map(function (g) {
        return '<div class="exam-row"><span class="exam-l">' + icon(g.icon || 'list') + esc(g.label) + '</span><ul class="exam-c">' +
          g.items.map(function (x) {
            return typeof x === 'string' ? '<li>' + esc(x) + '</li>' : '<li class="exam-a"><a href="' + esc(x.href) + '">' + esc(x.text) + '<span aria-hidden="true"> →</span></a></li>';
          }).join('') + '</ul></div>';
      }).join('') + '</div>' + (E.source ? '<p class="exam-src">' + esc(E.source) + '</p>' : '');
  }

  /* ============================================================ overview components */
  function Scale(host, data) {
    var S = data.scale;
    host.classList.add('scale', 'card');
    host.innerHTML = '<svg viewBox="0 0 420 220" class="scale-svg" role="img" aria-label="Balance of oxygen delivery and oxygen demand">' +
      '<path d="M210 200 L180 214 L240 214Z" fill="#adb5bd"/><rect x="205" y="80" width="10" height="122" fill="#adb5bd"/>' +
      '<g class="beam"><rect x="60" y="74" width="300" height="10" rx="5" fill="#495057"/>' +
      '<g class="pan pan-l"><path d="M80 84 L60 140 M80 84 L100 140" stroke="#868e96" stroke-width="2"/><path d="M40 140 h80 a40 16 0 0 1 -80 0z" fill="#1971c2"/><text x="80" y="134" text-anchor="middle" fill="#1971c2" font-weight="800" font-size="13">DO₂</text><text x="80" y="176" text-anchor="middle" fill="#495057" font-size="11">Delivery</text></g>' +
      '<g class="pan pan-r"><path d="M340 84 L320 140 M340 84 L360 140" stroke="#868e96" stroke-width="2"/><path d="M300 140 h80 a40 16 0 0 1 -80 0z" fill="#e8590c"/><text x="340" y="134" text-anchor="middle" fill="#e8590c" font-weight="800" font-size="13">VO₂</text><text x="340" y="176" text-anchor="middle" fill="#495057" font-size="11">Demand</text></g>' +
      '</g><circle cx="210" cy="79" r="8" fill="#343a40"/></svg>' +
      '<div class="scale-ctl"><div class="seg seg-sm" role="group" aria-label="Balance state"><button type="button" class="seg-b" data-s="0" aria-pressed="true"><b>Balanced</b></button><button type="button" class="seg-b" data-s="1" aria-pressed="false"><b>Shock</b></button></div>' +
      '<p class="scale-x" aria-live="polite"></p><p class="fine">' + S.formula + '</p></div>';
    function set(k) {
      host.classList.toggle('tilt', k === 1);
      $$('.seg-b', host).forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.s === k ? 'true' : 'false'); });
      $('.scale-x', host).innerHTML = k ? S.shock : S.normal;
    }
    $$('.seg-b', host).forEach(function (b) { b.addEventListener('click', function () { set(+b.dataset.s); }); });
    set(0);
  }

  function Types(host, data) {
    host.classList.add('types');
    host.innerHTML = data.types.map(function (g) {
      return '<div class="tg" style="--c:' + g.color + '"><h3 class="tg-h">' + icon(g.icon) + esc(g.group) + '<small>' + esc(g.what) + '</small></h3><div class="tg-cards">' +
        g.items.map(function (t) {
          var inner = '<span class="tc-ic">' + icon(t.icon) + '</span><span class="tc-b"><b>' + esc(t.name) + '</b><small>' + esc(t.line) + '</small></span>' +
            (t.href ? '<span class="badge badge-go">' + esc(t.badge || 'Open') + icon('right') + '</span>' : '<span class="badge">Coming soon</span>');
          return t.href ? '<a class="tc tc-live" href="' + t.href + '">' + inner + '</a>' :
            '<button type="button" class="tc" data-cat="' + g.cat + '" aria-label="' + esc(t.name) + ' – coming soon. Show in pump, tank and pipes model">' + inner + '</button>';
        }).join('') + '</div></div>';
    }).join('') + (data.related ? '<p class="related card">' + icon('gland') + '<span>' + data.related + '</span></p>' : '');
    $$('.tc[data-cat]', host).forEach(function (b) {
      b.addEventListener('click', function () {
        document.dispatchEvent(new CustomEvent('shock:cat', { detail: b.dataset.cat }));
        var c = $('[data-shock="circuit"]'); if (c) c.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
      });
    });
  }

  function Circuit(host, data) {
    var C = data.circuit, cur = 'normal';
    host.classList.add('circ');
    host.innerHTML = '<div class="circ-btns seg" role="group" aria-label="Choose shock category">' + C.states.map(function (s) {
      return '<button type="button" class="seg-b" data-k="' + s.id + '" style="--sev:' + s.color + '">' + icon(s.icon) + '<b>' + esc(s.label) + '</b><small>' + esc(s.part) + '</small></button>';
    }).join('') + '</div>' +
      '<div class="circ-fig card"><svg viewBox="0 0 600 300" role="img" aria-label="Circulation as tank, pump and pipes">' +
      '<defs><marker id="ca" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#868e96"/></marker></defs>' +
      '<path class="pipe pipe-v" d="M90 200 L90 240 L510 240 L510 200"/>' +
      '<path class="pipe pipe-a" d="M90 110 L90 60 L510 60 L510 100"/>' +
      '<path class="loop" d="M90 110 L90 60 L510 60 L510 100 L510 200 L510 240 L90 240 L90 200" fill="none" stroke="none"/>' +
      '<g class="leaks"><path d="M200 76 q-4 8 0 12 q4 -4 0 -12z"/><path d="M330 76 q-4 8 0 12 q4 -4 0 -12z"/><path d="M450 76 q-4 8 0 12 q4 -4 0 -12z"/><path d="M260 222 q-4 -8 0 -12 q4 4 0 12z"/><path d="M390 222 q-4 -8 0 -12 q4 4 0 12z"/></g>' +
      '<g class="dots"></g>' +
      '<g class="tank"><rect x="50" y="100" width="80" height="110" rx="14" fill="#f8f9fa" stroke="#868e96" stroke-width="3"/><rect class="tank-f" x="53" y="120" width="74" height="87" rx="11" fill="#e03131"/><text x="90" y="268" class="ct">TANK · volume</text></g>' +
      '<g class="pump"><circle cx="300" cy="60" r="38" fill="#fff" stroke="#868e96" stroke-width="3"/><g class="pump-h"><path d="M300 82 C274 66 274 42 288 38 C296 36 300 42 300 46 C300 42 304 36 312 38 C326 42 326 66 300 82Z" fill="#e03131"/></g><text x="300" y="118" class="ct">PUMP · heart</text></g>' +
      '<g class="tissue"><rect x="470" y="100" width="80" height="100" rx="12" fill="#fff4e6" stroke="#f08c00" stroke-width="2"/><path d="M480 130 q10 -10 20 0 t20 0 t20 0 M480 150 q10 -10 20 0 t20 0 t20 0 M480 170 q10 -10 20 0 t20 0 t20 0" stroke="#e8590c" stroke-width="2" fill="none"/><text x="510" y="268" class="ct">TISSUES · O₂</text></g>' +
      '<g class="clamp"><rect x="392" y="36" width="20" height="48" rx="4" fill="#495057"/><path d="M384 40 L420 80 M420 40 L384 80" stroke="#fa5252" stroke-width="4"/><text x="402" y="104" class="ct ct-r">BLOCK</text></g>' +
      '<text x="300" y="292" class="ct">PIPES · vessels</text>' +
      '</svg><div class="circ-x" aria-live="polite"></div></div>';
    var svg = $('.circ-fig svg', host), loop = $('.loop', svg), L = loop.getTotalLength(), dotsG = $('.dots', svg), N = 26, dots = [], off = 0, raf = 0, last = 0;
    for (var k = 0; k < N; k++) { var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 5); dotsG.appendChild(c); dots.push(c); }
    function place() {
      var s = C.states.filter(function (x) { return x.id === cur; })[0];
      var n = Math.round(N * s.density);
      dots.forEach(function (d, j) {
        if (j >= n) { d.style.display = 'none'; return; }
        d.style.display = '';
        var pos = ((j / n) * L + off) % L, pt = loop.getPointAtLength(pos);
        d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y);
        d.setAttribute('fill', pos < L * 0.5 ? '#e03131' : '#5c7cfa');
      });
    }
    function frame(t) {
      var s = C.states.filter(function (x) { return x.id === cur; })[0];
      if (!last) last = t; var dt = Math.min(0.05, (t - last) / 1000); last = t;
      off = (off + dt * 90 * s.speed) % L; place();
      raf = reduced() ? 0 : requestAnimationFrame(frame);
    }
    function set(id) {
      cur = id;
      var s = C.states.filter(function (x) { return x.id === id; })[0];
      C.states.forEach(function (x) { svg.classList.toggle('st-' + x.id, x.id === id); });
      $$('.seg-b', host).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === id ? 'true' : 'false'); });
      var tk = s.tank == null ? 1 : s.tank, tf = $('.tank-f', svg); tf.setAttribute('y', 207 - 87 * tk); tf.setAttribute('height', 87 * tk);
      $('.circ-x', host).innerHTML = '<b style="color:' + s.color + '">' + esc(s.label) + ':</b> ' + s.text;
      place();
      if (!raf && !reduced()) { last = 0; raf = requestAnimationFrame(frame); }
    }
    $$('.seg-b', host).forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.k); }); });
    document.addEventListener('shock:cat', function (e) { set(e.detail); });
    set('normal');
  }

  function Profiles(host, data) {
    var P = data.profiles;
    host.classList.add('prof', 'card');
    host.innerHTML = '<div class="tbl-wrap"><table class="prof-t"><thead><tr><th scope="col">Type</th>' + P.cols.map(function (c) { return '<th scope="col">' + c.label + '</th>'; }).join('') + '</tr></thead><tbody>' +
      '<tr class="nrm"><th scope="row">Normal</th>' + P.cols.map(function (c) { return '<td>' + esc(c.normal) + '</td>'; }).join('') + '</tr>' +
      P.rows.map(function (r, n) {
        return '<tr data-n="' + n + '" style="--c:' + r.color + '"><th scope="row"><button type="button" class="prof-b">' + esc(r.name) + '</button></th>' + P.cols.map(function (c) { return '<td>' + arrowCell(r.v[c.key]) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div><p class="prof-x" aria-live="polite">Tap a type for its key clue.</p>';
    $$('.prof-b', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var tr = b.closest('tr'), r = P.rows[+tr.dataset.n];
        $$('tbody tr', host).forEach(function (x) { x.classList.toggle('on', x === tr); });
        $$('.prof-b', host).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('.prof-x', host).innerHTML = '<b style="color:' + r.color + '">' + esc(r.name) + ':</b> ' + r.clue;
      });
    });
  }

  function Guess(host, data) {
    var P = data.profiles, rows = P.rows.filter(function (r) { return r.game !== false; }), order = [], cur = 0, score = 0, n = 0;
    host.classList.add('guess', 'card');
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function next(focus) {
      if (!order.length) order = shuffle(rows.map(function (r, i) { return i; }));
      cur = order.pop(); var r = rows[cur];
      var opts = shuffle([cur].concat(shuffle(rows.map(function (x, i) { return i; }).filter(function (i) { return i !== cur && rows[i].gameName !== r.gameName; })).slice(0, 3)));
      host.innerHTML = '<div class="qz-top"><h3 class="eyebrow g-h" tabindex="-1">' + icon('target') + ' Which shock is it?</h3><span class="qz-score"><span class="sr-only">Score </span>' + score + ' / ' + n + '</span></div>' +
        '<div class="g-prof">' + P.cols.map(function (c) { return '<div class="g-c"><small>' + c.label + '</small>' + arrowCell(r.v[c.key]) + '</div>'; }).join('') + '</div>' +
        (r.hint ? '<p class="g-hint">' + icon('info') + esc(r.hint) + '</p>' : '') +
        '<div class="qz-opts g-opts">' + opts.map(function (i) { return '<button type="button" class="qz-o" data-i="' + i + '"><span>' + esc(rows[i].gameName || rows[i].name) + '</span></button>'; }).join('') + '</div>' +
        '<div class="qz-fb" aria-live="polite"></div><div class="qz-nav"></div>';
      if (focus === true) $('.g-h', host).focus({ preventScroll: true });
      $$('.g-opts .qz-o', host).forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = +b.dataset.i === cur; n++; if (ok) score++;
          $$('.g-opts .qz-o', host).forEach(function (x) { x.disabled = true; if (+x.dataset.i === cur) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
          $('.qz-score', host).innerHTML = '<span class="sr-only">Score </span>' + score + ' / ' + n;
          $('.qz-fb', host).innerHTML = '<p class="fb ' + (ok ? 'fb-ok' : 'fb-no') + '">' + icon(ok ? 'check' : 'x') + '<span><b>' + esc(r.name) + '.</b> ' + r.clue + '</span></p>';
          $('.qz-nav', host).innerHTML = '<button type="button" class="btn">Next profile' + icon('right') + '</button>';
          var nb = $('.qz-nav .btn', host); nb.addEventListener('click', function () { next(true); }); nb.focus({ preventScroll: true });
        });
      });
    }
    next();
  }

  /* ------------------------------------------------------------ page shell (hero + sections) from data
   * page = { title, lead, crumbs:[{label, href?}], hero:['#dark','#mid','#accent'],
   *          chips:[{label, dir:'up'|'down'|'nl'|..., nl:'2–6'} | 'plain text'],
   *          sections:[{id, nav, title, sub (may use {quizCount}), components:['bedside', ...],
   *                     links?:[{label, href, ghost}] }] }
   * Host: <div data-shock="page"></div>. A new shock page = this shell + a new data file. */
  /* ------------------------------------------------------------ back navigation (data-driven)
   * backnav = { back?: {label, href}  (the "← parent" button), links?: [{label, href, icon?}],
   *             crumbs?: [{label, href?}] (last = current page), end? (heading of the end-of-page bar),
 *             next?: {label, href, pre? (default 'Next')} (primary button on the end bar, e.g. the next lesson in a series),
 *             endLinks?: [{label, href, icon?}] (extra ghost buttons on the END bar only, before links; e.g. a related 3D journey) }
   * Hosts: <div data-shock="backnav" data-variant="top|crumbs|end"></div>. The page shell adds all three. */
  function BackNav(host, data) {
    var N = data.backnav, v = host.getAttribute('data-variant') || 'top';
    function lk(l, cls) { return '<a class="' + cls + '" href="' + esc(l.href) + '">' + (l.icon ? icon(l.icon) : '') + '<span>' + esc(l.label) + '</span></a>'; }
    var back = N.back ? '<a class="bn-back" href="' + esc(N.back.href) + '">' + icon('left') + '<span>' + esc(N.back.label) + '</span></a>' : '';
    if (v === 'crumbs') {
      host.outerHTML = '<nav class="crumbs" aria-label="Breadcrumb">' + (N.crumbs || []).map(function (c, i) {
        return (i ? '<span aria-hidden="true">›</span>' : '') + (c.href ? '<a href="' + esc(c.href) + '">' + esc(c.label) + '</a>' : '<span aria-current="page">' + esc(c.label) + '</span>');
      }).join('') + '</nav>';
      return;
    }
    if (v === 'end') {
      var nx = N.next;   // optional "Next: <lesson>" primary button (e.g. the next shock type); the back button then turns ghost
      host.outerHTML = '<nav class="bn-end card" aria-label="Leave this page"><p class="bn-end-h">' + esc(N.end || 'Where next?') + '</p><div class="bn-end-l">' +
        (nx ? '<a class="btn bn-next" href="' + esc(nx.href) + '"><span>' + esc(nx.pre || 'Next') + ': <b>' + esc(nx.label) + '</b></span>' + icon('right') + '</a>' : '') +
        (N.back && !(nx && nx.href === N.back.href) ? '<a class="btn' + (nx ? ' btn-ghost' : '') + '" href="' + esc(N.back.href) + '">' + icon('left') + esc(N.back.label) + '</a>' : '') +
        (N.endLinks || []).concat(N.links || []).map(function (l) { return '<a class="btn btn-ghost" href="' + esc(l.href) + '">' + (l.icon ? icon(l.icon) : '') + esc(l.label) + '</a>'; }).join('') + '</div></nav>';
      return;
    }
    // site chrome (assets/site/site.js, if loaded): ICU Training logo -> home, and the site-wide search dialog
    var ICUs = window.ICU, hasSearch = !!(ICUs && ICUs.openSearch), sid = uid('bns');
    var logo = ICUs && ICUs.logo ? '<a class="bn-logo" href="' + esc((ICUs.base || '') + 'index.html') + '" aria-label="ICU Training home">' + ICUs.logo + '</a>' : '';
    host.outerHTML = '<nav class="bnav" aria-label="Back"><div class="wrap bnav-in">' + logo + back + '<span class="bn-sp"></span>' +
      (N.links || []).map(function (l) { return lk(l, 'bn-l'); }).join('') +
      (hasSearch ? '<button type="button" class="bn-search" id="' + sid + '" aria-label="Search all topics (press /)">' + icon('search') + '<span>Search</span></button>' : '') + '</div></nav>';
    var sb = hasSearch && document.getElementById(sid);
    if (sb) sb.addEventListener('click', function () { ICUs.openSearch(); });
  }
  function heroChip(c) {
    if (typeof c === 'string') return '<span class="hchip">' + esc(c) + '</span>';
    var a = ARW[c.dir];
    return '<span class="hchip"><b>' + esc(c.label) + '</b>' + (a ? '<span class="hc-arw" aria-hidden="true">' + a[0] + '</span><span class="sr-only">' + a[1].toLowerCase() + '</span>' : '') +
      (c.nl ? '<small>(nl ' + esc(c.nl) + ')</small>' : '') + '</span>';
  }
  // Lesson-format badge (page.format). Backward-compatible: no format = no badge.
  var FMT = { full: ['Full', 'Full lesson: 3D journey, bedside, inside the body, fix it, guided simulator, test'],
    standard: ['Standard', 'Standard lesson: key picture, bedside, exam-specific sections, fix it, watch for, mini case, test'],
    quick: ['Quick', 'Quick lesson: one-screen recap, must-know points, red flags, 5 questions'] };
  function fmtBadge(f) {
    if (!f) return '';
    var k = FMT[f.type] || [f.label || f.type, ''];
    return '<span class="hero-fmt hero-fmt-' + esc(f.type || 'x') + '"' + (k[1] ? ' title="' + esc(k[1]) + '"' : '') + '><span class="sr-only">Lesson format: </span><span aria-hidden="true">Lesson format: </span><b>' + esc(f.label || k[0]) + '</b>' +
      (f.min ? ' · ~' + esc(f.min) + ' min' : '') + '</span>';
  }
  function Page(host, data) {
    var P = data.page, h = P.hero || [];
    var qn = (data.quiz || []).length;
    var BN = data.backnav;
    var html = (BN ? '<div data-shock="backnav" data-variant="top"></div>' : '') +
      '<header class="hero' + (h.length ? ' hero-data' : '') + '"' + (h.length ? ' style="--h1:' + h[0] + ';--h2:' + (h[1] || h[0]) + ';--h3:' + (h[2] || h[1] || h[0]) + '"' : '') + '><div class="wrap">' +
      (BN && BN.crumbs ? '<div data-shock="backnav" data-variant="crumbs"></div>' : P.crumbs ? '<nav class="crumbs" aria-label="Breadcrumb">' + P.crumbs.map(function (c, i) {
        return (i ? '<span aria-hidden="true">›</span>' : '') + (c.href ? '<a href="' + esc(c.href) + '">' + esc(c.label) + '</a>' : '<span aria-current="page">' + esc(c.label) + '</span>');
      }).join('') + '</nav>' : '') +
      (P.eyebrow || P.format ? '<p class="hero-tags">' + (P.eyebrow ? '<span class="hero-eyebrow">' + esc(P.eyebrow) + '</span>' : '') + fmtBadge(P.format) + '</p>' : '') +
      '<h1>' + esc(P.title) + '</h1>' + (P.lead ? '<p class="lead">' + esc(P.lead) + '</p>' : '') +
      (P.chips ? '<div class="hero-row">' + P.chips.map(heroChip).join('') + '</div>' : '') + '</div></header>' +
      '<div class="snav-wrap"><nav class="wrap" data-shock="nav"></nav></div><main id="main" class="wrap">' +
      P.sections.map(function (s, i) {
        return '<section id="' + esc(s.id) + '" data-nav="' + esc(s.nav || s.title) + '"><h2 class="sh"><span class="sh-n">' + (i + 1) + '</span>' + esc(s.title) + '</h2>' +
          (s.sub ? '<p class="sub">' + esc(String(s.sub).replace('{quizCount}', qn)) + '</p>' : '') +
          (s.components || []).map(function (c) { return '<div data-shock="' + esc(c) + '"></div>'; }).join('') +
          (s.links ? '<div class="pager">' + s.links.map(function (l) { return '<a class="btn' + (l.ghost ? ' btn-ghost' : '') + '" href="' + esc(l.href) + '">' + esc(l.label) + '</a>'; }).join('') + '</div>' : '') +
          '</section>';
      }).join('') + (BN ? '<div class="wrap"><div data-shock="backnav" data-variant="end"></div></div>' : '') + '</main><footer class="wrap"><div data-shock="refs"></div></footer>';
    host.insertAdjacentHTML('beforebegin', html);
    host.parentNode.removeChild(host);
    if (P.title && !P.keepTitle) document.title = P.title + ' · ICU Training';
  }

  /* ------------------------------------------------------------ mount */
  var REG = { backnav: BackNav, nav: Nav, journey: Journey, exam: Exam, causes: Causes, bedside: Bedside, body: Body, cell: Cell, steps: Steps, tiles: Tiles, triad: Triad, fluids: Fluids, sim: Sim, quiz: Quiz, refs: Refs,
    scale: Scale, types: Types, circuit: Circuit, profiles: Profiles, guess: Guess };
  // component -> data key it needs (a missing key is reported with console.warn instead of failing silently)
  var NEEDS = { backnav: 'backnav', journey: 'journey', exam: 'exam', causes: 'causes', bedside: 'bedside', body: 'body', cell: 'cell', steps: 'fix', tiles: 'tiles', triad: 'triad', fluids: 'fluids',
    sim: 'sim', quiz: 'quiz', refs: 'refs', scale: 'scale', types: 'types', circuit: 'circuit', profiles: 'profiles', guess: 'profiles' };
  function mount(data) {
    data = data || {};
    $$('[data-shock="page"]').forEach(function (n) {
      if (!data.page) { warn('data.page is missing for [data-shock="page"]'); return; }
      try { Page(n, data); } catch (e) { if (window.console) console.error('ShockUI page shell failed:', e); }
    });
    $$('[data-shock]').forEach(function (n) {
      // "name@key" = a 2nd instance of a component fed from data[key] (e.g. 'calc@calcAna', 'classify@warmCold')
      var name = n.getAttribute('data-shock'), at = name.indexOf('@'), key = at > 0 ? name.slice(at + 1) : '', d = data;
      if (key) name = name.slice(0, at);
      var f = REG[name];
      if (!f) { if (name !== 'page') warn('unknown component "' + name + '"'); return; }
      if (key) {
        if (!data[key]) { warn('component "' + name + '@' + key + '" needs data.' + key + ' — skipped'); return; }
        d = Object.assign({}, data); d[NEEDS[name] || name] = data[key];
      } else if (NEEDS[name] && !data[NEEDS[name]]) { warn('component "' + name + '" needs data.' + NEEDS[name] + ' — skipped'); return; }
      try { f(n, d); } catch (e) { if (window.console) console.error('ShockUI component failed:', name, e); }
    });
    // sections are built by script: re-apply a #hash jump once they exist (scroll-margin keeps them clear of the sticky bar)
    var hs = location.hash && location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    if (hs) requestAnimationFrame(function () { hs.scrollIntoView({ block: 'start', behavior: 'auto' }); });
  }
  // Add-on component packs (e.g. assets/cardio/cardio.js) register here BEFORE mount(): register(name, fn(host, data), dataKey?)
  function register(name, fn, need) { REG[name] = fn; if (need) NEEDS[name] = need; }
  function addIcons(o) { Object.keys(o || {}).forEach(function (k) { if (!IC[k]) IC[k] = o[k]; }); }
  var util = { addIcons: addIcons, $: $, $$: $$, esc: esc, el: el, uid: uid, clamp: clamp, lerp: lerp, sevVars: sevVars, reduced: reduced, warn: warn, gauss: gauss, Hotspots: Hotspots };
  window.ShockUI = { mount: mount, register: register, addRhythm: addRhythm, util: util, Monitor: Monitor, Patient: Patient, icon: icon, components: REG, SEV: SEV, SEV_T: SEV_T, simKit: simKit, ranges: DEF_RANGES };
})();
