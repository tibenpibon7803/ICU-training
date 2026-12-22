/*
 * Stroke: "Time is brain" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/neuro/journey-actors-stroke.js).
 * Teaching pictures, not to scale. Same two fictional patients and the same numbers as the lesson (modules/neurological/stroke.html, table in
 * assets/neuro/stroke-data.js):
 *   Mrs. L, 68 (she), AF, clot in the left MCA:  HR 104, BP 192/104, GCS 11 -> BP 174/92 before the drug -> artery open, BP 156/84, GCS 14.
 *   Mr. K, 74 (he), AF on apixaban, bleed in the right putamen:  HR 88, BP 212/108, GCS 13 -> worse: HR 56, BP 178/84, GCS 9 -> treated: HR 74, BP 134/74, GCS 10.
 *   (The lesson's simulator shows the steps in between.) Values between these points are drawn, not measured.
 * Sources (also in the lesson): AHA/ASA ischemic stroke guideline 2026, AHA/ASA intracerebral hemorrhage guideline 2026.
 */
(function () {
  'use strict';

  var OUT = { bg: '#060208', fogColor: '#07020a', fog: 0.011, head: 0.2, key: 1.3, rim: 3.0, hemi: 0.3, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var BRAIN = { bg: '#050713', fogColor: '#050713', fog: 0.008, head: 0.45, key: 1.7, rim: 2.2, hemi: 0.6, bloom: 0.45, bloomThreshold: 0.75, exposure: 1.05, alarm: 0, flash: 0 };
  var TISS = { bg: '#0c0610', fogColor: '#0c0610', fog: 0.008, head: 0.6, key: 1.8, rim: 1.4, hemi: 0.7, bloom: 0.4, bloomThreshold: 0.75, exposure: 1.0, alarm: 0, flash: 0 };
  var mood = function (base, o) { return Object.assign({}, base, o); };
  var ALL = ['brain', 'dustB', 'heart', 'dustH', 'tissue', 'dustT', 'vessel', 'dustV', 'small', 'dustS'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) {
    var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); });
    return o;
  };
  var B = function (o) { return Object.assign({ ride: 0, dry: 0, core: 0, risk: 0, flow: 0, bleed: 0, swell: 0, press: 0, calm: 0 }, o); };
  var H = function (o) { return Object.assign({ glow: 1, shell: 1, cond: 1, lead: 0, out: 0.6, stasis: 0, clot: 0, embolus: 0, block: 0 }, o); };
  var T = function (o) { return Object.assign({ lack: 0, core: 0, save: 0 }, o); };
  var C = function (o) { return Object.assign({ clot: 1, open: 0, drug: 0, loosen: 0, stent: 0, grip: 0, pull: 0 }, o); };
  var S = function (o) { return Object.assign({ force: 1, burst: 0, jet: 0, pool: 0, plug: 0 }, o); };
  var L0 = { hr: 104, sbp: 192, dbp: 104, gcs: 11 }, K0 = { hr: 88, sbp: 212, dbp: 108, gcs: 13 };
  var CV = { relativeTo: 'vessel.center', pos: [[-3.5, 2.6, 15], [0.8, 1.8, 13.5]], look: [[-0.6, -0.6, 0], [0, -0.7, 0]], fov: 46,
    portrait: { pos: [[-3, 2.6, 21], [0, 1.8, 19]], look: [[-0.3, -1.4, 0], [0, -1.5, 0]], fov: 50 } };
  var CS = { relativeTo: 'small.center', pos: [[2.5, 1.4, 19], [3.4, 0.8, 17]], look: [[0.9, -0.7, 0], [1.2, -0.8, 0]], fov: 46,
    portrait: { pos: [[2, 1.4, 25], [2.2, 0.8, 23]], look: [[0.9, -1.8, 0], [1.1, -1.9, 0]], fov: 50 } };

  // atrial fibrillation: one clock for the monitor and the heart
  function hashR(i) { var x = Math.sin(i * 127.1 + 2805.3) * 43758.5453; return x - Math.floor(x); }
  function rhythm(ctx, dt, info) {
    var b = ctx.beat, E = info.t + 3, RR = 60 / Math.max(40, ctx.vitals.hr || 100), e = 0.2, v = 0, k = 0;
    while (e <= E && k < 400) { v = e; e += RR * (0.62 + 0.76 * hashR(k)); k++; }
    b.E = E; b.slow = 1; b.a = 99; b.v = E - v; b.vw = 0; b.sp = 99; b.spN = 0; b.af = 1; b.vf = 0; b.chb = 0; b.quiet = 0; b.shock = 99; b.arate = 72; b.cpr = 0;
    b.phase = Math.min(0.72, Math.max(0, b.v - 0.03) / 0.8);
  }
  function g(x, w) { return Math.exp(-(x * x) / (2 * w * w)); }
  function ecg(ctx) {
    var b = ctx.beat, E = b.E || 0, q = (b.v || 0) - 0.03;
    return -0.12 * g(q - 0.012, 0.006) + g(q - 0.032, 0.0095) - 0.28 * g(q - 0.054, 0.008) + 0.22 * g(q - 0.29, 0.05) + 0.045 * (Math.sin(E * 38.3) + 0.8 * Math.sin(E * 48.4 + 1) + 0.6 * Math.sin(E * 27 + 2));
  }

  var data = {
    id: 'stroke',
    title: 'Time is brain',
    kicker: 'Stroke',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,
    rhythm: rhythm,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/stroke/', ext: 'mp3' }
    },

    actors: {
      brain: { type: 'skBrain', position: [0, 0, 0] },
      dustB: { type: 'dust', position: [0, 0, 0], size: 34, count: 120, color: '#9ab8ff', seed: 5 },
      heart: { type: 'dyHeart', position: [300, 0, 0], scale: 3 },
      dustH: { type: 'dust', position: [300, 1.5, 0], size: 44, count: 160, color: '#ff8a9a', seed: 5 },
      tissue: { type: 'skTissue', position: [600, 0, 0] },
      dustT: { type: 'dust', position: [600, 0, 0], size: 36, count: 70, color: '#d0b8ff', seed: 9 },
      vessel: { type: 'skVessel', position: [900, 0, 0] },
      dustV: { type: 'dust', position: [900, 0, 0], size: 40, count: 70, color: '#ffb0b8', seed: 12 },
      small: { type: 'skSmall', position: [1200, 0, 0] },
      dustS: { type: 'dust', position: [1200, 0, 0], size: 40, count: 70, color: '#ffc0b0', seed: 14 }
    },

    env: BRAIN,

    hud: {
      title: 'Monitor',
      ecgHeight: 30,
      init: L0,
      ecg: ecg,
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 120], help: 'Heart rate. Both patients are in atrial fibrillation: irregular, no P waves. A slow pulse with a high blood pressure in a sleepy patient can mean pressure in the head.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', color: '#ff6a6a', calc: 'bp', help: 'The goal depends on the stroke. Clot: under 185/110 before treatment, 180/105 or less for 24 hours after. Brain bleed: top number 130 to 140, per order.' },
        { key: 'gcs', label: 'GCS', unit: 'of 15', color: '#ffe08a', hot: [13, null], help: 'Glasgow Coma Scale. A drop of 2 points is a reason to call. A patient who cannot speak loses points without being sleepy, so describe what you see.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Two kinds of stroke', duration: 13.2, still: 10.2,
        narration: 'A stroke is an emergency of the brain. It comes in two kinds. A clot closes an artery. Or an artery bursts. Let us follow both.',
        caption: [
          { at: 0, text: 'A stroke is an *emergency of the brain*.' },
          { at: 3.6, text: 'It comes in *two kinds*.' },
          { at: 6.1, text: 'A clot *closes* an artery.' },
          { at: 8.6, text: 'Or an artery *bursts*. Let us follow both.' }
        ],
        labels: [
          { at: 'brain.lmca', text: 'Clot', tone: 'bad', from: 6.2 },
          { at: 'brain.bleed', text: 'Bleed', tone: 'warn', from: 8.7 }
        ],
        hudShow: [],
        camera: { relativeTo: 'brain.center', pos: [[-3.5, 1.6, 13.5], [1.6, 1.2, 12]], look: [[0, -0.3, 0], [0, -0.3, 0]], fov: 44,
          portrait: { pos: [[-3.5, 1.6, 18], [1.4, 1.2, 16.5]], look: [[0, -1.0, 0], [0, -1.0, 0]], fov: 48 } },
        env: BRAIN,
        actors: only({ brain: B({ calm: 1, ride: { keys: [[5.8, 0], [6.3, 0.94], [7, 1]] }, bleed: { keys: [[8.4, 0], [9.6, 0.8]] } }), dustB: 1 }),
        vitals: L0
      },
      {
        id: 'heart', title: 'A clot in the heart', duration: 16.2, cut: true, still: 10,
        narration: 'This is Mrs. L. Her heart is in atrial fibrillation. The left atrium only quivers. Blood stands still, and a clot forms. One day, it breaks loose.',
        caption: [
          { at: 0, text: 'Mrs. L, 68, has *atrial fibrillation*.' },
          { at: 6.2, text: 'The left atrium only *quivers*.' },
          { at: 9.1, text: 'Blood stands still, and *a clot forms*.' },
          { at: 12.5, text: 'One day, it *breaks loose*.' }
        ],
        labels: [
          { at: 'heart.laa', text: 'Left atrium, side pocket', tone: 'info', from: 5.4, to: 9.3 },
          { at: 'heart.clot', text: 'Clot', tone: 'bad', from: 9.6, to: 12.7 },
          { at: 'heart.emb', text: 'To the brain', tone: 'bad', from: 13.4 }
        ],
        hudShow: ['hr', 'bp'],
        camera: { relativeTo: 'heart.laa', pos: [[2.4, 1.2, 6], [1.5, 0.7, 4.2], [1.5, 0.8, 4.4], [0, 2.5, 17], [-0.6, 5.5, 19]], look: [[0, 0, 0], [0, 0, 0], [0, 0.05, 0], [-1.2, 1.0, -1.8], [-1.2, 5.0, -1.8]], fov: 46,
          portrait: { pos: [[3, 1.4, 7.6], [1.9, 0.9, 5.4], [1.9, 1.0, 5.6], [0, 2.5, 24], [-0.6, 5, 27]], look: [[0, -0.6, 0], [0, -0.5, 0], [0, -0.5, 0], [-1.2, 0, -1.8], [-1.2, 3, -1.8]], fov: 58 } },
        env: OUT,
        actors: only({ heart: H({ shell: { keys: [[0, 1], [2.8, 0.7], [11.8, 0.7], [13.6, 1]] }, stasis: { keys: [[0, 0.3], [5.9, 1]] }, clot: { keys: [[7.5, 0], [10.7, 1], [12.3, 1], [12.9, 0.82]] }, embolus: { keys: [[12.4, 0], [16.2, 1]] }, cond: { keys: [[0, 1], [2.8, 0.35]] } }), dustH: 1 }),
        vitals: { hr: 104, sbp: { keys: [[0, 138], [12.9, 142]] }, dbp: 84, gcs: 15 }
      },
      {
        id: 'ride', title: 'Up the neck', duration: 11.4, cut: true, still: 9.4,
        narration: 'It rides up the big artery in the neck. The arteries get smaller and smaller. In the left middle cerebral artery, it gets stuck.',
        caption: [
          { at: 0, text: 'It rides up the *big artery in the neck*.' },
          { at: 3.1, text: 'The arteries get *smaller and smaller*.' },
          { at: 6.1, text: 'In the *left middle cerebral artery (MCA)*, it gets stuck.' }
        ],
        labels: [
          { at: 'brain.neck', text: 'Carotid artery', tone: 'info', from: 0.5, to: 3.7 },
          { at: 'brain.clot', text: 'Clot', tone: 'bad', from: 1, to: 7.3 },
          { at: 'brain.lmca', text: 'Stuck: left MCA', tone: 'bad', from: 7.8 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: { relativeTo: 'brain.center', pos: [[4.5, -4.2, 11], [4, -1.8, 9.5], [4.2, 0.4, 8.6]], look: [[0.7, -4, 0.6], [0.8, -1.6, 0.6], [0.9, -0.5, 0.6]], fov: 46,
          portrait: { pos: [[4.5, -4.2, 14], [4.2, -1.8, 12.5], [4.4, 0.4, 12]], look: [[0.7, -4.6, 0.6], [0.8, -2.3, 0.6], [0.7, -1.3, 0.6]], fov: 48 } },
        env: BRAIN,
        actors: only({ brain: B({ ride: { keys: [[0.4, 0.12], [3.4, 0.62], [7.6, 1]] }, dry: { keys: [[7.6, 0], [9.4, 1]] }, flow: { keys: [[6.2, 1], [7.8, 0]] } }), dustB: 1 }),
        vitals: { hr: 104, sbp: { keys: [[7.6, 142], [10.4, 192]] }, dbp: { keys: [[7.6, 84], [10.4, 104]] }, gcs: { keys: [[7.8, 15], [9.8, 11]] } }
      },
      {
        id: 'core', title: 'Core and edge', duration: 17.6, cut: true, still: 13.7,
        narration: 'Behind the clot, no oxygen. In the center, cells die within minutes. Around them, cells are silent, but still alive. They wait. They are the brain we can save. Every minute, we lose more of them.',
        caption: [
          { at: 0, text: 'Behind the clot: *no oxygen*.' },
          { at: 3, text: 'In the center, cells *die within minutes*.' },
          { at: 6.5, text: 'Around them, cells are silent, but *still alive*.' },
          { at: 10.3, text: 'They wait. They are *the brain we can save*.' },
          { at: 14, text: 'Every minute, *we lose more* of them.' }
        ],
        chips: [
          { text: 'Edge = penumbra', tone: 'info', at: 7.2, help: 'The dead center is called the core. The silent but living edge is called the penumbra. It lives on pressure from small side arteries: a sudden drop in blood pressure can kill it.' }
        ],
        labels: [
          { at: 'tissue.core', text: 'Core: dead', tone: 'bad', from: 4.1 },
          { at: 'tissue.edge', text: 'Edge: can be saved', tone: 'warn', from: 7.2 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: { relativeTo: 'tissue.center', pos: [[-2, 2, 13], [0.6, 0.6, 16.5]], look: [[0, -0.8, 0], [0, -1, 0]], fov: 46,
          portrait: { pos: [[-1, 1.6, 15], [0.4, 0.6, 19]], look: [[0, -1.6, 0], [0, -2, 0]], fov: 50 } },
        env: mood(TISS, { alarm: 0.15 }),
        actors: only({ tissue: T({ lack: { keys: [[0.5, 0], [3.6, 1]] }, core: { keys: [[2.9, 0], [5.8, 0.45], [13.1, 0.5], [17.2, 0.85]] } }), dustT: 1 }),
        vitals: L0
      },
      {
        id: 'drug', title: 'The clot-buster', duration: 18.8, cut: true, still: 13.6,
        narration: 'First, a CT. No blood on it. Then the blood pressure goes under 185 over 110. Now the clot-busting drug can start. It loosens the threads that hold the clot together. But a big clot often stays.',
        caption: [
          { at: 0, text: 'First, a *CT*: no blood on it.' },
          { at: 4.2, text: 'BP goes *under 185/110*.' },
          { at: 9.3, text: 'Now the *clot-busting drug* can start.' },
          { at: 12.1, text: 'It *loosens the threads* that hold the clot together.' },
          { at: 15.5, text: 'But a big clot *often stays*.' }
        ],
        chips: [
          { text: 'No CT, no drug', tone: 'bad', at: 1.4, help: 'A clot and a bleed look the same at the bedside. If it is a bleed, this drug can kill. The drug, the dose and the time window are always an order after the CT.' }
        ],
        labels: [
          { at: 'vessel.clot', text: 'Clot', tone: 'bad', from: 0.8, to: 8.7 },
          { at: 'vessel.before', text: 'Clot-buster', tone: 'good', from: 9.7 },
          { at: 'vessel.after', text: 'Still no blood here', tone: 'warn', from: 15.7 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: CV, env: TISS,
        actors: only({ vessel: C({ drug: { keys: [[8.7, 0], [11, 1]] }, loosen: { keys: [[11.7, 0], [16.3, 0.8]] } }), dustV: 1 }),
        vitals: { hr: { keys: [[4.2, 104], [8.7, 92]] }, sbp: { keys: [[4.2, 192], [8.7, 174]] }, dbp: { keys: [[4.2, 104], [8.7, 92]] }, gcs: 11 }
      },
      {
        id: 'pull', title: 'Pull it out', duration: 15.2, cut: true, still: 7.3,
        narration: 'So nobody waits. A thin tube goes from the groin up to the brain. A small wire net opens inside the clot, and pulls it out. Blood rushes back. The edge wakes up.',
        caption: [
          { at: 0, text: 'So *nobody waits*.' },
          { at: 2.5, text: 'A thin tube goes *from the groin up to the brain*.' },
          { at: 5.8, text: 'A small wire net opens *inside the clot*, and pulls it out.' },
          { at: 10, text: '*Blood rushes back.*' },
          { at: 11.9, text: 'The edge *wakes up*.' }
        ],
        chips: [
          { text: 'After: 180/105 or less, not under 140', tone: 'warn', at: 10.2, help: 'For 24 hours after treatment the usual limit is 180/105. After a good thrombectomy, drugs that push the top number under 140 did harm in trials. Follow the written goal.' }
        ],
        labels: [
          { at: 'vessel.stent', text: 'Wire net (stent retriever)', tone: 'info', from: 4.2, to: 8.3 },
          { at: 'vessel.after', text: 'Open', tone: 'good', from: 10.4 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: CV, env: TISS,
        actors: only({ vessel: C({ loosen: 0.8, stent: { keys: [[2.1, 0], [5.6, 1]] }, grip: { keys: [[5.8, 0], [7.1, 1]] }, pull: { keys: [[7.6, 0], [10, 1]] }, open: { keys: [[9.2, 0], [10.9, 1]] } }), dustV: 1 }),
        vitals: { hr: { keys: [[8.7, 92], [13.5, 88]] }, sbp: { keys: [[8.7, 174], [13.5, 156]] }, dbp: { keys: [[8.7, 92], [13.5, 84]] }, gcs: { keys: [[10.6, 11], [14, 14]] } }
      },
      {
        id: 'burst', title: 'The other stroke', duration: 14.4, cut: true, still: 12.2,
        narration: 'Now the other stroke. Mr. K takes a blood thinner, and his pressure is very high. Deep in his brain, a small artery is worn out. It bursts.',
        caption: [
          { at: 0, text: 'Now *the other stroke*.' },
          { at: 2.3, text: 'Mr. K, 74, takes a *blood thinner*. His pressure is *very high*.' },
          { at: 7.8, text: 'Deep in his brain, a small artery is *worn out*.' },
          { at: 11.7, text: 'It *bursts*.' }
        ],
        labels: [
          { at: 'small.weak', text: 'Weak spot', tone: 'warn', from: 8, to: 11.6 },
          { at: 'small.pool', text: 'Bleed', tone: 'bad', from: 12.2 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: CS, env: { bg: '#120608', fogColor: '#120608', fog: 0.008, head: 0.6, key: 1.8, rim: 1.4, hemi: 0.7, bloom: 0.4, bloomThreshold: 0.75, exposure: 1.0, alarm: { keys: [[11.3, 0], [12.2, 0.4]] }, flash: 0 },
        actors: only({ small: S({ force: { keys: [[1.1, 0.3], [7.5, 1]] }, burst: { keys: [[11.3, 0], [11.9, 1]] }, jet: { keys: [[11.5, 0], [12, 1]] }, pool: { keys: [[11.7, 0], [14.2, 0.35]] } }), dustS: 1 }),
        vitals: K0
      },
      {
        id: 'press', title: 'No room', duration: 14.6, cut: true, still: 12.5,
        narration: 'The skull is closed. The blood has nowhere to go, so it pushes. The bleed grows. The brainstem is squeezed. He gets sleepier. That is your alarm.',
        caption: [
          { at: 0, text: 'The skull is *closed*.' },
          { at: 2.5, text: 'The blood has nowhere to go, so *it pushes*.' },
          { at: 6, text: 'The bleed *grows*. The brainstem is *squeezed*.' },
          { at: 10.2, text: 'He gets *sleepier*. That is *your alarm*.' }
        ],
        chips: [
          { text: 'Sleepier + one big pupil: call now', tone: 'bad', at: 10.6, help: 'Rapid response, airway, head up 30 degrees, CT. A drain (EVD), strong salt water or mannitol, or surgery may follow, per order.' }
        ],
        labels: [
          { at: 'brain.bleed', text: 'Bleed grows', tone: 'bad', from: 3.2 },
          { at: 'brain.stem', text: 'Brainstem', tone: 'warn', from: 8 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: { relativeTo: 'brain.center', pos: [[-3.4, 1.4, 11.5], [-1.2, 0.8, 10.5]], look: [[-0.4, -0.5, 0], [-0.2, -0.7, 0]], fov: 46,
          portrait: { pos: [[-3.4, 1.4, 15.5], [-1.2, 0.8, 14.5]], look: [[-0.3, -1.3, 0], [-0.1, -1.4, 0]], fov: 48 } },
        env: mood(BRAIN, { alarm: { keys: [[8.5, 0.1], [11.4, 0.55]] } }),
        actors: only({ brain: B({ bleed: { keys: [[0, 0.7], [10.8, 1.7]] }, swell: { keys: [[2.7, 0.3], [10.8, 1]] }, press: { keys: [[5.6, 0], [10.8, 1]] } }), dustB: 1 }),
        vitals: { hr: { keys: [[6, 88], [12.4, 56]] }, sbp: { keys: [[6, 212], [12.4, 178]] }, dbp: { keys: [[6, 108], [12.4, 84]] }, gcs: { keys: [[8, 13], [12.3, 9]] } }
      },
      {
        id: 'stop', title: 'Stop the growth', duration: 14.8, cut: true, still: 12.6,
        narration: 'Two things stop it. Bring the pressure down, smoothly, to 130 to 140. And reverse the blood thinner. Now his own blood can clot. The leak is sealed.',
        caption: [
          { at: 0, text: 'Two things *stop it*.' },
          { at: 2.2, text: 'Bring the pressure down, *smoothly, to 130–140*.' },
          { at: 7.4, text: 'And *reverse the blood thinner*.' },
          { at: 9.6, text: 'Now his own blood *can clot*. The leak is *sealed*.' }
        ],
        chips: [
          { text: 'First: airway, head up, CT, drain', tone: 'warn', at: 0.6, help: 'High BP with a slow pulse in a sleepy patient means pressure in the head. The team treats that first, then lowers the BP to the ordered goal.' },
          { text: 'Which thinner? Last dose when?', tone: 'info', at: 7.6, help: 'Warfarin: 4-factor PCC and vitamin K. Apixaban or rivaroxaban: 4-factor PCC per protocol. Dabigatran: idarucizumab. Heparin: protamine. All are high-alert orders.' }
        ],
        labels: [
          { at: 'small.pool', text: 'Bleed', tone: 'bad', from: 0.7, to: 6.9 },
          { at: 'small.plug', text: 'Sealed', tone: 'good', from: 11.6 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: CS, env: { bg: '#120608', fogColor: '#120608', fog: 0.008, head: 0.6, key: 1.8, rim: 1.4, hemi: 0.7, bloom: 0.4, bloomThreshold: 0.75, exposure: 1.0, alarm: 0, flash: 0 },
        actors: only({ small: S({ burst: 1, force: { keys: [[2.2, 1], [6.9, 0.15]] }, jet: { keys: [[2.2, 1], [6.9, 0.35], [11.1, 0]] }, pool: { keys: [[0, 0.5], [6.9, 0.56]] }, plug: { keys: [[7.8, 0], [11.6, 1]] } }), dustS: 1 }),
        vitals: { hr: { keys: [[2.2, 56], [8, 74]] }, sbp: { keys: [[2.2, 178], [8, 134]] }, dbp: { keys: [[2.2, 84], [8, 74]] }, gcs: { keys: [[9, 9], [13.7, 10]] } }
      },
      {
        id: 'end', title: 'Takeaways', duration: 14, cut: true, hold: true,
        narration: 'Recovery starts now, and the brain can relearn. Remember: when was the last normal minute? CT first. And you, at the bedside, are the first to see a change.',
        hudShow: ['hr', 'bp', 'gcs'],
        camera: { relativeTo: 'brain.center', orbit: { radius: 13.5, from: 0.5, speed: 0.04, height: 1.2 }, look: [[0, -0.2, 0]], fov: 46 },
        env: BRAIN,
        actors: only({ brain: B({ calm: 1, flow: 1, core: 0.35 }), dustB: 1 }),
        vitals: { hr: 88, sbp: 156, dbp: 84, gcs: 14 },
        endCard: {
          title: 'At the bedside',
          items: [
            '*Last known well*, glucose, CT. Then the drug.',
            'Clot: under *185/110* before, *180/105* or less after. Don\'t wait to pull it out.',
            'Bleed: top number *130–140*, reverse the thinner, call for *sleepier*.',
            '*Nothing by mouth* before a swallow screen.',
            'You see the change first. *Say it early.*'
          ],
          links: [{ text: 'Back to the stroke lesson →', href: 'stroke.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.stroke = data;
})();
