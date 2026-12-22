/*
 * Acute kidney injury: "The filter that stopped" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/renal/journey-actors-aki.js).
 * Teaching pictures, not to scale. Same fictional patient and the same numbers as the lesson (modules/renal/aki-atn.html, table in
 * assets/renal/aki-data.js):
 *   Mr. N, 64 (he / him), 80 kg, pneumonia with septic shock.
 *     shock, day 0   HR 118, BP 82/44, K+ 4.8, urine 20 mL/h.   day 2  HR 104, BP 104/56, K+ 6.8, urine 8.   on CRRT  HR 92, BP 110/60, K+ 5.0.
 *   Drawn, to show the start, the flood and the end (not in the lesson): before HR 84, BP 124/72, K+ 4.2, urine 65; flood HR 104, BP 102/60, K+ 3.3,
 *   urine 280; recovered HR 82, BP 122/70, K+ 4.2, urine 90. Values between these points are drawn, not measured.
 *   vitals.tw (0..1) shapes the drawn EKG: 0 = normal, 0.5 = tall T, 1 = flat P and wide QRS.
 * Sources (also in the lesson): KDIGO 2012 (AKI guideline), STARRT-AKI 2020 and AKIKI 2016 (when to start), Gautam 2022 (CRRT complications).
 */
(function () {
  'use strict';

  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.007, head: 0.35, key: 1.7, rim: 2.2, hemi: 0.5, bloom: 0.5, bloomThreshold: 0.7, exposure: 1.05, alarm: 0, flash: 0 };
  var TISS = { bg: '#100608', fogColor: '#100608', fog: 0.008, head: 0.55, key: 1.8, rim: 1.4, hemi: 0.7, bloom: 0.35, bloomThreshold: 0.8, exposure: 1.0, alarm: 0, flash: 0 };
  var MACH = { bg: '#050a14', fogColor: '#050a14', fog: 0.008, head: 0.5, key: 1.8, rim: 1.8, hemi: 0.65, bloom: 0.4, bloomThreshold: 0.75, exposure: 1.0, alarm: 0, flash: 0 };
  var mood = function (base, o) { return Object.assign({}, base, o); };
  var ALL = ['body', 'dustB', 'glom', 'dustG', 'tub', 'dustT', 'fil', 'dustF'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) {
    var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); });
    return o;
  };
  var B = function (o) { return Object.assign({ urine: 0, fill: 0, dead: 0, k: 0, acid: 0, ca: 0, wet: 0, edema: 0, kidney: 0, venous: 0.8, constrict: 0 }, o); };
  var G = function (o) { return Object.assign({ flow: 4, squeeze: 0, filt: 1 }, o); };
  var T = function (o) { return Object.assign({ flow: 1, fluid: 1, back: 0, sick: 0, slough: 0, cast: 0, wash: 0, heal: 0, blood: 1 }, o); };
  var V0 = { hr: 84, sbp: 124, dbp: 72, k: 4.2, uo: 65, tw: 0 }, V1 = { hr: 118, sbp: 82, dbp: 44, k: 4.8, uo: 20, tw: 0 }, V2 = { hr: 104, sbp: 104, dbp: 56, k: 6.8, uo: 8, tw: 0.5 };
  var CB = { relativeTo: 'body.center', pos: [[-1.6, 1.0, 17], [-0.4, 0.8, 14.5]], look: [[0.2, 0.9, 0], [0.2, 0.9, 0]], fov: 46,
    portrait: { pos: [[-0.8, 0.8, 21], [-0.2, 0.6, 18.5]], look: [[0, 0.1, 0], [0, 0.1, 0]], fov: 50 } };
  var CG = { relativeTo: 'glom.center', pos: [[-3, 1.6, 20], [0.6, 1.0, 17.5]], look: [[-0.6, -0.4, 0], [-0.2, -0.5, 0]], fov: 46,
    portrait: { pos: [[-2, 1.4, 29], [0.2, 1, 26.5]], look: [[-0.6, -1.6, 0], [-0.4, -1.7, 0]], fov: 50 } };
  var CT = { relativeTo: 'tub.center', pos: [[-2.4, 2.2, 18], [0.6, 1.4, 16.4]], look: [[0, -1.2, 0], [0.4, -1.3, 0]], fov: 46,
    portrait: { pos: [[-1, 1.8, 24], [0.6, 1.4, 22]], look: [[0, -1.9, 0], [0.4, -2.0, 0]], fov: 50 } };

  var data = {
    id: 'aki',
    title: 'The filter that stopped',
    kicker: 'AKI and ATN',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1,
      blurb: 'Narrated (device voice) · about 2 minutes · captions on',
      blurbAudio: 'Male narrator · about 2 minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/aki/', ext: 'mp3' }
    },

    actors: {
      body: { type: 'akiBody', position: [0, 0, 0] },
      dustB: { type: 'dust', position: [0, 0, 0], size: 40, count: 130, color: '#9ab8ff', seed: 5 },
      glom: { type: 'akiGlom', position: [300, 0, 0] },
      dustG: { type: 'dust', position: [300, 0, 0], size: 36, count: 70, color: '#ffd0c0', seed: 7 },
      tub: { type: 'akiTubule', position: [600, 0, 0] },
      dustT: { type: 'dust', position: [600, 0, 0], size: 36, count: 60, color: '#ffd8b0', seed: 9 },
      fil: { type: 'akiFilter', position: [900, 0, 0] },
      dustF: { type: 'dust', position: [900, 0, 0], size: 40, count: 90, color: '#a8d0ff', seed: 12 }
    },

    env: BODY,

    hud: {
      title: 'Monitor + labs',
      ecgHeight: 30,
      init: V2,
      ecg: function (ctx) {
        var p = ctx.beat.phase, d = ((p + 0.5) % 1) - 0.5, tw = Math.max(0, Math.min(1, ctx.vitals.tw || 0)), wide = Math.max(0, tw * 2 - 1), tall = Math.min(1, tw * 2), g = function (x, w) { return Math.exp(-(x * x) / w); };
        var q = 0.00008 + 0.0011 * wide;
        return (1 - 0.2 * wide) * g(d, q) - 0.2 * g(d - 0.024 - 0.05 * wide, q) + (0.2 + 0.62 * tall) * g(p - 0.3 - 0.03 * wide, 0.0034 - 0.0014 * tall + 0.003 * wide) + 0.1 * (1 - wide) * (1 - 0.4 * tall) * g(p - 0.86, 0.0012);
      },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 110], help: 'Heart rate. High potassium can also make it slow: a slow, wide rhythm with high potassium is an emergency.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', color: '#ff6a6a', calc: 'bp', help: 'Blood pressure pushes blood through the filter. A common goal is a mean pressure of 65 or more, or the goal your provider orders.' },
        { key: 'k', label: 'K⁺', unit: 'mEq/L', color: '#ffb454', digits: 1, hot: [3.5, 5.5], help: 'Potassium. Usual range about 3.5 to 5.0. Look at the EKG too, but a normal EKG does not make a high potassium safe.' },
        { key: 'uo', label: 'Urine', unit: 'mL/h', color: '#ffe08a', hot: [30, null], help: 'Urine output each hour. A usual goal is 0.5 mL for each kg of body weight per hour. A sudden zero with a catheter: check the tube first.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'The bag is almost empty', duration: 11.2, still: 9.4,
        narration: 'This man survived septic shock. His blood pressure is back. But his urine bag is almost empty. What happened inside his kidneys?',
        caption: [
          { at: 0, text: 'Mr. N, 64, *survived septic shock*.' },
          { at: 3.2, text: 'His *blood pressure is back*.' },
          { at: 5.4, text: 'But his urine bag is *almost empty*.' },
          { at: 8.3, text: 'What happened *inside his kidneys?*' }
        ],
        labels: [
          { at: 'body.bladder', text: 'Almost no urine', tone: 'bad', from: 5.6 },
          { at: 'body.kidneyL', text: 'Kidneys', tone: 'warn', from: 8.5 }
        ],
        hudShow: ['hr', 'bp', 'uo'],
        camera: CB, env: BODY,
        actors: only({ body: B({ fill: 0.08, dead: { keys: [[7.5, 0.2], [10, 1]] }, kidney: { keys: [[7.8, 0], [9.4, 0.8]] } }), dustB: 1 }),
        vitals: V2
      },
      {
        id: 'filter', title: 'One tiny filter', duration: 10.7, cut: true, still: 9.8,
        narration: 'Each kidney is packed with tiny filters. Blood comes in under pressure. Water and waste are pushed out. The blood cells stay behind.',
        caption: [
          { at: 0, text: 'Each kidney is packed with *tiny filters*.' },
          { at: 3.4, text: 'Blood comes in *under pressure*.' },
          { at: 5.8, text: '*Water and waste* are pushed out.' },
          { at: 8.2, text: 'The *blood cells* stay behind.' }
        ],
        labels: [
          { at: 'glom.in', text: 'Artery in', tone: 'info', from: 3.4 },
          { at: 'glom.fluid', text: 'Filtered fluid', tone: 'good', from: 6 },
          { at: 'glom.out', text: 'Artery out', tone: 'info', from: 8.4 }
        ],
        hudShow: ['hr', 'bp', 'uo'],
        camera: CG, env: TISS,
        actors: only({ glom: G({ filt: { keys: [[2, 0.1], [7, 1]] } }), dustG: 1 }),
        vitals: V0
      },
      {
        id: 'tube', title: 'The small tube', duration: 10.6, cut: true, still: 9.8,
        narration: 'The fluid then runs down a small tube. Living cells line the wall. They take back what the body needs. What is left is urine.',
        caption: [
          { at: 0, text: 'The fluid runs down a *small tube*.' },
          { at: 3.3, text: '*Living cells* line the wall.' },
          { at: 5.8, text: 'They *take back* what the body needs.' },
          { at: 8.5, text: 'What is left is *urine*.' }
        ],
        labels: [
          { at: 'tub.lumen', text: 'Fluid', tone: 'info', from: 0.8, to: 5.4 },
          { at: 'tub.cells', text: 'Tubule cells', tone: 'good', from: 3.4 },
          { at: 'tub.vessel', text: 'Back to the blood', tone: 'info', from: 6 }
        ],
        hudShow: ['hr', 'bp', 'uo'],
        camera: CT, env: TISS,
        actors: only({ tub: T({ back: { keys: [[5, 0], [7, 1]] } }), dustT: 1 }),
        vitals: V0
      },
      {
        id: 'squeeze', title: 'Pressure falls', duration: 14.3, cut: true, still: 13,
        narration: 'Then came the shock. Pressure fell, and the small artery squeezed down. The filter ran almost dry. But the kidney was still alive. If the flow comes back now, it can recover.',
        caption: [
          { at: 0, text: 'Then came *the shock*.' },
          { at: 2.2, text: 'Pressure fell, and the small artery *squeezed down*.' },
          { at: 5.8, text: 'The filter ran *almost dry*.' },
          { at: 8.3, text: 'But the kidney was *still alive*.' },
          { at: 10.7, text: 'If the flow comes back *now*, it can recover.' }
        ],
        chips: [
          { text: 'NSAIDs make it worse', tone: 'bad', at: 6, help: 'NSAIDs such as ibuprofen or ketorolac tighten the artery in. ACE inhibitors and ARBs open the artery out, so the pressure inside the filter falls. In shock or kidney injury, ask about holding them.' }
        ],
        labels: [
          { at: 'glom.in', text: 'Squeezed', tone: 'bad', from: 3.4 },
          { at: 'glom.fluid', text: 'Almost dry', tone: 'warn', from: 6, to: 10.4 }
        ],
        hudShow: ['hr', 'bp', 'uo'],
        camera: CG,
        env: mood(TISS, { alarm: { keys: [[1.6, 0], [3.6, 0.35]] } }),
        actors: only({ glom: G({ flow: { keys: [[1.8, 4], [5, 1.3]] }, squeeze: { keys: [[2.4, 0], [5.4, 1]] }, filt: { keys: [[2.6, 1], [7, 0.08]] } }), dustG: 1 }),
        vitals: { hr: { keys: [[1.4, 84], [5, 118]] }, sbp: { keys: [[1.4, 124], [5, 82]] }, dbp: { keys: [[1.4, 72], [5, 44]] }, k: { keys: [[2, 4.2], [8, 4.8]] }, uo: { keys: [[2.4, 65], [7, 20]] }, tw: 0 }
      },
      {
        id: 'starve', title: 'The cells starve', duration: 9.2, cut: true, still: 8.6,
        narration: 'The low flow went on. These cells work hard, so they starve early. They swell, and they let go of the wall.',
        caption: [
          { at: 0, text: 'The low flow *went on*.' },
          { at: 2.4, text: 'These cells work hard, so they *starve early*.' },
          { at: 6.0, text: 'They *swell*, and they *let go* of the wall.' }
        ],
        labels: [
          { at: 'tub.vessel', text: 'Low flow', tone: 'bad', from: 0.8 },
          { at: 'tub.cells', text: 'Starving cells', tone: 'warn', from: 4, to: 7 },
          { at: 'tub.lumen', text: 'Letting go', tone: 'bad', from: 7.2 }
        ],
        hudShow: ['hr', 'bp', 'uo'],
        camera: CT, env: mood(TISS, { alarm: 0.25 }),
        actors: only({ tub: T({ flow: { keys: [[0, 0.7], [4, 0.3]] }, fluid: { keys: [[0, 0.6], [5, 0.25]] }, blood: { keys: [[0, 0.6], [2.4, 0.12]] }, sick: { keys: [[2.4, 0], [6.4, 1]] }, slough: { keys: [[6.6, 0], [9.2, 0.42]] } }), dustT: 1 }),
        vitals: V1
      },
      {
        id: 'cast', title: 'The plug', duration: 13.3, cut: true, still: 10,
        narration: 'Dead cells clump together, and plug the tube. In the urine, they look like muddy brown casts. This is acute tubular necrosis. More fluid will not wake dead cells.',
        caption: [
          { at: 0, text: 'Dead cells clump together and *plug the tube*.' },
          { at: 3.9, text: 'In the urine, they look like *muddy brown casts*.' },
          { at: 7.4, text: 'This is *acute tubular necrosis (ATN)*.' },
          { at: 10.4, text: 'More fluid *will not wake* dead cells.' }
        ],
        chips: [
          { text: 'Thirsty or ATN?', tone: 'info', at: 7.6, help: 'A thirsty kidney saves salt: low urine sodium, strong urine, and urine returns with fluid. In ATN the cells are dead: high urine sodium, weak urine, muddy brown casts, and no answer to fluid.' }
        ],
        labels: [
          { at: 'tub.cast', text: 'Plug of dead cells', tone: 'bad', from: 2.2 },
          { at: 'tub.cells', text: 'Bare wall', tone: 'warn', from: 7.6 }
        ],
        hudShow: ['hr', 'bp', 'k', 'uo'],
        camera: CT, env: mood(TISS, { alarm: 0.2 }),
        actors: only({ tub: T({ flow: { keys: [[0, 0.3], [4, 0.1]] }, fluid: 0.3, blood: { keys: [[0, 0.15], [9, 0.5]] }, sick: 1, slough: { keys: [[0, 0.42], [3.6, 0.72]] }, cast: { keys: [[0.4, 0], [4, 1]] } }), dustT: 1 }),
        vitals: { hr: { keys: [[0, 118], [10, 104]] }, sbp: { keys: [[0, 82], [10, 104]] }, dbp: { keys: [[0, 44], [10, 56]] }, k: { keys: [[0, 4.8], [12, 6.2]] }, uo: { keys: [[0, 20], [5, 8]] }, tw: { keys: [[7, 0], [12, 0.3]] } }
      },
      {
        id: 'heart', title: 'The heart feels it', duration: 17, cut: true, still: 11.6,
        narration: 'Now nothing gets out. Water fills his lungs. Acid climbs. Potassium climbs too, and the heart feels it: tall T waves, then wide beats. Calcium protects the heart, but the potassium is still there.',
        caption: [
          { at: 0, text: 'Now *nothing gets out*. Water fills *his lungs*.' },
          { at: 4.7, text: '*Acid* climbs. *Potassium* climbs too.' },
          { at: 8.4, text: 'The heart feels it: *tall T waves*, then *wide beats*.' },
          { at: 12.7, text: '*Calcium protects the heart*, but the potassium is still there.' }
        ],
        chips: [
          { text: 'Then: shift, remove', tone: 'info', at: 13, help: 'After calcium: insulin with dextrose and albuterol push potassium into the cells for a few hours. Check glucose often for at least 6 hours. Only the gut, the kidney or dialysis removes potassium from the body. All of it per order or protocol.' }
        ],
        labels: [
          { at: 'body.lungs', text: 'Wet lungs', tone: 'warn', from: 2.6, to: 8 },
          { at: 'body.heart', text: 'Potassium', tone: 'bad', from: 7, to: 12.6 },
          { at: 'body.heart', text: 'Calcium: shield', tone: 'good', from: 13 }
        ],
        hudShow: ['hr', 'bp', 'k', 'uo'],
        camera: { relativeTo: 'body.center', pos: [[-1.4, 2.4, 14], [0, 2.6, 11.5]], look: [[0.2, 1.9, 0], [0.2, 2.3, 0]], fov: 46,
          portrait: { pos: [[-0.8, 2.0, 18], [0, 2.2, 15.5]], look: [[0, 0.9, 0], [0, 1.3, 0]], fov: 50 } },
        env: mood(BODY, { bg: '#0a0408', fogColor: '#0a0408', alarm: { keys: [[7, 0], [11, 0.5], [13.4, 0.5], [15.5, 0.1]] } }),
        actors: only({ body: B({ dead: 1, fill: 0.04, wet: { keys: [[2.2, 0], [4.6, 0.9]] }, edema: { keys: [[1, 0], [5, 0.6]] }, acid: { keys: [[4.6, 0], [6.4, 0.8]] }, k: { keys: [[6.4, 0], [9, 1]] }, ca: { keys: [[12.6, 0], [14.2, 1]] } }), dustB: 1 }),
        vitals: { hr: 104, sbp: 104, dbp: 56, k: { keys: [[2, 6.2], [9, 6.8]] }, uo: 8, tw: { keys: [[6, 0.3], [9.4, 0.55], [12.2, 1], [13.2, 1], [15.4, 0.25]] } }
      },
      {
        id: 'machine', title: 'The machine', duration: 15.3, cut: true, still: 10.4,
        narration: 'So a machine takes over. His blood runs through thin fibers. Potassium, acid and water cross into the clean fluid, and leave. This buys time. It does not heal the kidney.',
        caption: [
          { at: 0, text: 'So *a machine* takes over.' },
          { at: 2.8, text: 'His blood runs through *thin fibers*.' },
          { at: 5.9, text: '*Potassium, acid and water* cross into the clean fluid, and leave.' },
          { at: 11.1, text: 'This *buys time*. It does not heal the kidney.' }
        ],
        chips: [
          { text: 'Not too early', tone: 'info', at: 11.2, help: 'Large trials found no survival benefit from starting dialysis very early. It is started for danger: severe acid, high potassium, some poisons, fluid overload that diuretics do not clear, or signs of uremia.' }
        ],
        labels: [
          { at: 'fil.bloodIn', text: 'Blood in', tone: 'info', from: 1 },
          { at: 'fil.fibers', text: 'Fibers', tone: 'info', from: 3.2, to: 9 },
          { at: 'fil.waste', text: 'Out', tone: 'good', from: 8 },
          { at: 'fil.bloodOut', text: 'Clean blood back', tone: 'good', from: 9.4 }
        ],
        hudShow: ['hr', 'bp', 'k', 'uo'],
        camera: { relativeTo: 'fil.center', pos: [[-4, 2, 25], [1.4, 0.8, 23]], look: [[0.2, -1.0, 0], [0.4, -1.0, 0]], fov: 46,
          portrait: { pos: [[-3, 2, 32], [1, 0.8, 30]], look: [[0.8, -2.6, 0], [0.9, -2.6, 0]], fov: 50 } },
        env: MACH,
        actors: only({ fil: { run: { keys: [[0, 0.1], [2.4, 1]] }, k: { keys: [[4.6, 0], [7, 1]] }, acid: { keys: [[5.4, 0], [8, 1]] } }, dustF: 1 }),
        vitals: { hr: { keys: [[2, 104], [13, 92]] }, sbp: { keys: [[2, 104], [13, 110]] }, dbp: { keys: [[2, 56], [13, 60]] }, k: { keys: [[5, 6.1], [14, 5.0]] }, uo: 8, tw: { keys: [[4, 0.25], [11, 0]] } }
      },
      {
        id: 'flood', title: 'New cells, then a flood', duration: 16, cut: true, still: 10.6,
        narration: 'Day by day, new cells cover the wall, and the plug washes out. Then the urine comes back, often as a flood. The young cells cannot hold salt and water yet. Now he can dry out, and his potassium can fall too low.',
        caption: [
          { at: 0, text: 'Day by day, *new cells* cover the wall, and the plug *washes out*.' },
          { at: 4.9, text: 'Then the urine comes back, often as *a flood*.' },
          { at: 8.3, text: 'The young cells *cannot hold salt and water* yet.' },
          { at: 11.9, text: 'Now he can *dry out*, and his potassium can fall *too low*.' }
        ],
        chips: [
          { text: 'Same danger after a blockage', tone: 'warn', at: 8.4, help: 'A flood can also follow a blocked bladder or catheter. About 200 mL an hour or more for 2 hours is a common alarm line. Call, check BP, potassium and magnesium, and replace part of the urine as ordered.' }
        ],
        labels: [
          { at: 'tub.young', text: 'New cells', tone: 'good', from: 1.6 },
          { at: 'tub.lumen', text: 'Flood', tone: 'warn', from: 6 }
        ],
        hudShow: ['hr', 'bp', 'k', 'uo'],
        camera: CT, env: TISS,
        actors: only({ tub: T({ sick: { keys: [[0, 1], [4, 0]] }, slough: 0.72, cast: 1, wash: { keys: [[2.2, 0], [5.4, 1]] }, heal: { keys: [[0.6, 0], [5, 1]] }, blood: { keys: [[0, 0.5], [4, 1]] }, flow: { keys: [[2.4, 0.2], [7, 3.4]] }, fluid: { keys: [[2.4, 0.3], [6.5, 1]] } }), dustT: 1 }),
        vitals: { hr: { keys: [[4, 88], [14, 104]] }, sbp: { keys: [[4, 116], [14, 102]] }, dbp: { keys: [[4, 66], [14, 60]] }, k: { keys: [[4, 4.4], [15, 3.3]] }, uo: { keys: [[3, 20], [8, 280]] }, tw: 0 }
      },
      {
        id: 'end', title: 'Takeaways', duration: 12, cut: true, hold: true,
        narration: 'Remember: watch the urine every hour. No urine? Check the tube first. Keep the pressure up, stop the poisons, and respect the potassium.',
        hudShow: ['hr', 'bp', 'k', 'uo'],
        camera: { relativeTo: 'body.center', orbit: { radius: 19, from: -0.2, speed: 0.03, height: 1 }, look: [[0, 0.4, 0]], fov: 46 },
        env: BODY,
        actors: only({ body: B({ venous: 0.9, urine: 0.8, fill: 0.7 }), dustB: 1 }),
        vitals: { hr: 82, sbp: 122, dbp: 70, k: 4.2, uo: 90, tw: 0 },
        endCard: {
          title: 'At the bedside',
          items: [
            '*Urine every hour.* Sudden zero? *Check the tube first.*',
            '*Keep the pressure up*, and ask to stop the poisons: NSAIDs first.',
            'Muddy brown casts and no answer to fluid = *ATN*. More fluid only fills the lungs.',
            'High potassium with EKG changes: *calcium* guards, insulin *shifts*, dialysis *removes*.',
            'When the urine floods back: watch *BP and low potassium*.'
          ],
          links: [{ text: 'Back to the AKI and ATN lesson →', href: 'aki-atn.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.aki = data;
})();
