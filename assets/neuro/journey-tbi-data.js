/*
 * Traumatic brain injury: "The second injury" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/neuro/journey-actors-tbi.js).
 * Teaching pictures, not to scale. The same two fictional patients and the same numbers as the lesson (modules/neurological/tbi.html, table in
 * assets/neuro/tbi-data.js):
 *   Mr. R, 24 (he), bike fall, right epidural:  HR 92, BP 134/78, GCS 15 -> HR 60, BP 166/84, GCS 12 -> HR 48, BP 188/84, GCS 7 -> after surgery HR 86, BP 124/70.
 *   Mrs. W, 79 (she), apixaban, left subdural:  HR 88, BP 104/58, GCS 13.
 *   Values between these points are drawn, not measured. The monitor is hidden where a scene shows no patient.
 * Sources: also in the lesson.
 */
(function () {
  'use strict';

  var BRAIN = { bg: '#050713', fogColor: '#050713', fog: 0.008, head: 0.45, key: 1.7, rim: 2.2, hemi: 0.6, bloom: 0.42, bloomThreshold: 0.78, exposure: 1.05, alarm: 0, flash: 0 };
  var CUT = { bg: '#0b0a12', fogColor: '#0b0a12', fog: 0.006, head: 0.7, key: 1.9, rim: 1.4, hemi: 0.8, bloom: 0.32, bloomThreshold: 0.8, exposure: 1.0, alarm: 0, flash: 0 };
  var TISS = { bg: '#0c0610', fogColor: '#0c0610', fog: 0.008, head: 0.6, key: 1.8, rim: 1.4, hemi: 0.7, bloom: 0.4, bloomThreshold: 0.75, exposure: 1.0, alarm: 0, flash: 0 };
  var mood = function (base, o) { return Object.assign({}, base, o); };
  var ALL = ['head', 'dustB', 'layer', 'dustL', 'tissue', 'dustT'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) {
    var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); });
    return o;
  };
  var H = function (o) { return Object.assign({ fall: 0, slosh: 0, hitF: 0, hitB: 0, edh: 0, sdh: 0, swell: 0, press: 0, csf: 0.7, drain: 0, flap: 0, calm: 0 }, o); };
  var L = function (o) { return Object.assign({ art: 0, crack: 0, jet: 0, pool: 0, old: 0, vein: 0, leak: 0, sub: 0 }, o); };
  var T = function (o) { return Object.assign({ lack: 0, core: 0, save: 0 }, o); };
  var CL = { relativeTo: 'layer.center', pos: [[-3.5, 1.6, 20], [1.2, 0.4, 17]], look: [[0, 0.2, 0], [0.6, -0.1, 0]], fov: 46,
    portrait: { pos: [[-2.5, 1.6, 25], [0.8, 0.4, 22.5]], look: [[0, -1.4, 0], [0.6, -1.7, 0]], fov: 50 } };

  var data = {
    id: 'tbi',
    title: 'The second injury',
    kicker: 'Traumatic brain injury',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/tbi/', ext: 'mp3' }
    },

    actors: {
      head: { type: 'tbHead', position: [0, 0, 0] },
      dustB: { type: 'dust', position: [0, 0, 0], size: 34, count: 120, color: '#9ab8ff', seed: 5 },
      layer: { type: 'tbLayer', position: [300, 0, 0] },
      dustL: { type: 'dust', position: [300, 0, 0], size: 40, count: 60, color: '#ffd0b8', seed: 7 },
      tissue: { type: 'skTissue', position: [600, 0, 0] },
      dustT: { type: 'dust', position: [600, 0, 0], size: 36, count: 70, color: '#d0b8ff', seed: 9 }
    },

    env: BRAIN,

    hud: {
      title: 'Monitor',
      ecgHeight: 30,
      init: { hr: 92, sbp: 134, dbp: 78, gcs: 15 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [60, 120], help: 'Heart rate. A slow pulse with a rising blood pressure in a sleepy patient means pressure in the head.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', color: '#ff6a6a', calc: 'bp', help: 'Low blood pressure is a second injury. Common floor for the top number: 110, or 100 at age 50 to 69. Follow your order.' },
        { key: 'gcs', label: 'GCS', unit: 'of 15', color: '#ffe08a', hot: [13, null], help: 'Glasgow Coma Scale. A drop of 2 points is a reason to call at once.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Two injuries', duration: 14.5, still: 11.5,
        narration: 'A head injury is really two injuries. The first one takes a second. Nobody can undo it. The second one takes hours, or days. That one, you can fight.',
        caption: [
          { at: 0, text: 'A head injury is really *two injuries*.' },
          { at: 3.7, text: 'The first one takes *a second*. Nobody can undo it.' },
          { at: 8.4, text: 'The second one takes *hours or days*.' },
          { at: 11.9, text: 'That one, *you can fight*.' }
        ],
        hudShow: [],
        camera: { relativeTo: 'head.center', pos: [[-6, 1.8, 13.5], [4.6, 1.4, 13]], look: [[0, -0.2, 0], [0, -0.2, 0]], fov: 46,
          portrait: { pos: [[-6, 1.8, 18.5], [4.6, 1.4, 18]], look: [[0, -1.3, 0], [0, -1.3, 0]], fov: 48 } },
        env: BRAIN,
        actors: only({ head: H({ calm: 1 }), dustB: 1 })
      },
      {
        id: 'fall', title: 'The first injury', duration: 14.5, cut: true, still: 8.8,
        narration: 'A young man falls off his bike. The skull stops. The brain keeps moving. It hits the front. Then it swings back, and hits the other side.',
        caption: [
          { at: 0, text: 'Mr. R, 24, *falls off his bike*. No helmet.' },
          { at: 3.1, text: 'The skull stops. *The brain keeps moving.*' },
          { at: 7.2, text: 'It hits *the front*.' },
          { at: 9.2, text: 'Then it swings back, and hits *the other side*.' }
        ],
        labels: [
          { at: 'head.front', text: 'Hit 1', tone: 'bad', from: 7.4 },
          { at: 'head.back', text: 'Hit 2', tone: 'bad', from: 10.8 }
        ],
        hudShow: [],
        camera: { relativeTo: 'head.center', pos: [[15.5, 1.4, 4.5], [13.5, 0.6, 3.4]], look: [[0, 0.2, 0.6], [0, -0.5, 0.4]], fov: 46,
          portrait: { pos: [[20.5, 1.6, 5.5], [18.5, 0.8, 4.5]], look: [[0, -0.8, 0.6], [0, -1.5, 0.4]], fov: 50 } },
        env: mood(BRAIN, { flash: { keys: [[4.5, 0], [4.6, 0.25], [5, 0]] } }),
        actors: only({ head: H({ csf: 0.5, fall: { keys: [[0.6, 0.02], [3.2, 0.3], [4.5, 1]] }, slosh: { keys: [[4.5, 0], [7, 1], [8.9, 1], [10.6, -1], [12.6, 0]] }, hitF: { keys: [[6.6, 0], [7.8, 1]] }, hitB: { keys: [[10.4, 0], [11.4, 1]] } }), dustB: 1 })
      },
      {
        id: 'tear', title: 'An artery tears', duration: 13.5, cut: true, still: 12.5,
        narration: 'His skull is cracked at the temple. Under the crack, an artery tears. With every heartbeat, it pumps blood between the bone and the cover of the brain.',
        caption: [
          { at: 0, text: 'His skull is *cracked at the temple*.' },
          { at: 3.2, text: 'Under the crack, *an artery tears*.' },
          { at: 6.4, text: 'Every heartbeat *pumps blood* between the bone and the brain\'s cover.' }
        ],
        chips: [
          { text: 'Epidural', tone: 'bad', at: 9.5, help: 'Blood between the skull and the dura. Usually an artery, often with a broken temple. On CT it looks like a lens. It can grow within minutes to hours.' }
        ],
        labels: [
          { at: 'layer.bone', text: 'Skull', tone: 'info', from: 0.6, to: 6 },
          { at: 'layer.dura', text: 'Cover (dura)', tone: 'info', from: 0.9, to: 6 },
          { at: 'layer.brain', text: 'Brain', tone: 'info', from: 1.2 },
          { at: 'layer.pool', text: 'Clot', tone: 'bad', from: 8.5 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: CL, env: CUT,
        actors: only({ layer: L({ art: 1, crack: { keys: [[0.8, 0], [1.6, 1]] }, jet: { keys: [[3.6, 0], [4.4, 1]] }, pool: { keys: [[4.4, 0], [13, 0.85]] } }), dustL: 1 }),
        vitals: { hr: 92, sbp: 134, dbp: 78, gcs: 15 }
      },
      {
        id: 'talk', title: 'He says he is fine', duration: 15, cut: true, still: 12.8,
        narration: 'He was out for a minute. Now he talks. He says he is fine. But the clot is still growing. Then, his head hurts more, and he gets sleepy. That is your alarm.',
        caption: [
          { at: 0, text: 'He was out for a minute. *Now he talks.*' },
          { at: 4.2, text: 'He says he is *fine*.' },
          { at: 6.2, text: 'But the clot is *still growing*.' },
          { at: 8.5, text: 'His head hurts more, and he gets *sleepy*.' },
          { at: 12.5, text: 'That is *your alarm*.' }
        ],
        chips: [
          { text: 'Talks, then sleepy: call now', tone: 'bad', at: 12.6, help: 'The awake time is called the lucid interval. Not everyone has it. Neuro checks catch the change: rapid response, neurosurgery, CT.' }
        ],
        labels: [{ at: 'head.edh', text: 'Clot grows', tone: 'bad', from: 5.4 }],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: { relativeTo: 'head.center', pos: [[-5.5, 1.4, 12.5], [-2.2, 1.0, 12.5]], look: [[-0.2, -0.3, 0], [-0.2, -0.4, 0]], fov: 46,
          portrait: { pos: [[-5.5, 1.4, 17.5], [-2.2, 1.0, 17.5]], look: [[-0.2, -1.3, 0], [-0.2, -1.4, 0]], fov: 48 } },
        env: mood(BRAIN, { alarm: { keys: [[10.5, 0], [12.8, 0.4]] } }),
        actors: only({ head: H({ edh: { keys: [[0, 0.25], [5, 0.4], [13.5, 1]] }, csf: { keys: [[4, 0.6], [13, 0.2]] }, press: { keys: [[9.5, 0], [13.5, 0.4]] } }), dustB: 1 }),
        vitals: { hr: { keys: [[8, 92], [12.8, 60]] }, sbp: { keys: [[8, 134], [12.8, 166]] }, dbp: { keys: [[8, 78], [12.8, 84]] }, gcs: { keys: [[8.4, 15], [12, 12]] } }
      },
      {
        id: 'vein', title: 'The slow leak', duration: 19, cut: true, still: 17,
        narration: 'Mrs. W is seventy-nine, and takes a blood thinner. With age, the brain gets smaller, and small veins are stretched. After a simple fall, one leaks. Slowly. For hours, days, or even weeks.',
        caption: [
          { at: 0, text: 'Mrs. W, 79, takes a *blood thinner*.' },
          { at: 5.6, text: 'With age, the brain gets smaller. *Small veins are stretched.*' },
          { at: 10.3, text: 'After a simple fall, *one leaks*.' },
          { at: 13.3, text: 'Slowly. For *hours, days, or even weeks*.' }
        ],
        chips: [
          { text: 'Subdural', tone: 'bad', at: 13.5, help: 'Blood between the dura and the brain. Usually torn bridging veins. On CT it looks like a crescent. In older adults it can look like slow confusion, a bad walk or a stroke.' }
        ],
        labels: [
          { at: 'layer.vein', text: 'Stretched vein', tone: 'warn', from: 7.6, to: 12.4 },
          { at: 'layer.sub', text: 'Thin, wide clot', tone: 'bad', from: 14.4 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: CL, env: CUT,
        actors: only({ layer: L({ vein: 1, old: { keys: [[5.6, 0.1], [9.6, 1]] }, leak: { keys: [[11.4, 0], [12.4, 1]] }, sub: { keys: [[12.2, 0], [18.4, 0.9]] } }), dustL: 1 }),
        vitals: { hr: { keys: [[0, 88]] }, sbp: { keys: [[0, 104]] }, dbp: { keys: [[0, 58]] }, gcs: { keys: [[0, 13]] } }
      },
      {
        id: 'room', title: 'No room', duration: 18.5, cut: true, still: 16.6,
        narration: 'Back to Mr. R. The skull is a closed box. The clot takes up room, and the brain swells. At first, fluid and blood move out. Then, the room is gone. The pressure shoots up.',
        caption: [
          { at: 0, text: 'Back to Mr. R. The skull is *a closed box*.' },
          { at: 6.1, text: 'The clot takes up room, and *the brain swells*.' },
          { at: 9.7, text: 'At first, *fluid and blood move out*.' },
          { at: 12.7, text: 'Then the room is gone. *The pressure shoots up.*' }
        ],
        chips: [
          { text: 'BP up, pulse down, odd breathing', tone: 'bad', at: 14.8, help: 'Cushing triad: a late sign that the brainstem is being pressed. With one big pupil this is herniation. Rapid response, airway, head up, osmotic drug per order, surgery.' }
        ],
        labels: [
          { at: 'head.csf', text: 'Fluid', tone: 'info', from: 9.4, to: 12.4 },
          { at: 'head.stem', text: 'Brainstem', tone: 'bad', from: 13.8 }
        ],
        hudShow: ['hr', 'bp', 'gcs'],
        camera: { relativeTo: 'head.center', pos: [[-3, 1.2, 13], [0.6, 0.6, 11.5]], look: [[0, -0.3, 0], [0, -0.5, 0]], fov: 46,
          portrait: { pos: [[-3, 1.2, 18], [0.6, 0.6, 16.5]], look: [[0, -1.3, 0], [0, -1.5, 0]], fov: 48 } },
        env: mood(BRAIN, { alarm: { keys: [[13, 0.1], [16, 0.6]] } }),
        actors: only({ head: H({ edh: { keys: [[0, 0.8], [12, 1]] }, swell: { keys: [[6.2, 0], [13, 1]] }, csf: { keys: [[3.8, 0.8], [9.4, 0.8], [12.8, 0]] }, press: { keys: [[12.6, 0.2], [15.6, 1]] } }), dustB: 1 }),
        vitals: { hr: { keys: [[0, 60], [12, 60], [16, 48]] }, sbp: { keys: [[0, 166], [12, 166], [16, 188]] }, dbp: { keys: [[0, 84], [16, 84]] }, gcs: { keys: [[0, 12], [12, 12], [15.6, 7]] } }
      },
      {
        id: 'starve', title: 'The second injury', duration: 16.5, cut: true, still: 13.5,
        narration: 'Now blood can hardly get in. Brain cells that survived the fall go silent. They wait. If oxygen drops now, or the blood pressure falls, they die. This is the second injury.',
        caption: [
          { at: 0, text: 'Now blood can *hardly get in*.' },
          { at: 3, text: 'Cells that *survived the fall* go silent. They wait.' },
          { at: 7.6, text: 'If *oxygen drops* now, or the *blood pressure falls*, they die.' },
          { at: 12.4, text: 'This is *the second injury*.' }
        ],
        chips: [
          { text: 'Low O₂ and low BP: never', tone: 'bad', at: 9, help: 'SpO₂ under 90 percent is the line never to cross; most teams want 94 or more. Top BP number: 110 or more, 100 or more at age 50 to 69 (Brain Trauma Foundation).' }
        ],
        labels: [
          { at: 'tissue.edge', text: 'Alive, waiting', tone: 'warn', from: 4.4 },
          { at: 'tissue.core', text: 'Dying', tone: 'bad', from: 10.4 }
        ],
        hudShow: [],
        camera: { relativeTo: 'tissue.center', pos: [[-2, 2, 13], [0.6, 0.6, 16.5]], look: [[0, -0.8, 0], [0, -1, 0]], fov: 46,
          portrait: { pos: [[-1, 1.6, 15], [0.4, 0.6, 19]], look: [[0, -1.6, 0], [0, -2, 0]], fov: 50 } },
        env: mood(TISS, { alarm: { keys: [[9, 0], [12, 0.35]] } }),
        actors: only({ tissue: T({ lack: { keys: [[0.4, 0], [4, 1]] }, core: { keys: [[8.4, 0], [15.6, 0.85]] } }), dustT: 1 })
      },
      {
        id: 'protect', title: 'You protect', duration: 17.5, cut: true, still: 14,
        narration: 'This is where you come in. Head up. Neck straight, so the veins can empty. Good oxygen. Good blood pressure. Normal carbon dioxide. No fever. And eyes on the pupils.',
        caption: [
          { at: 0, text: 'This is where *you* come in.' },
          { at: 2.5, text: '*Head up. Neck straight*, so the veins can empty.' },
          { at: 6.8, text: '*Good oxygen. Good blood pressure.*' },
          { at: 10.3, text: '*Normal carbon dioxide. No fever.*' },
          { at: 14.3, text: 'And *eyes on the pupils*.' }
        ],
        chips: [
          { text: 'Head of bed 30°', tone: 'good', at: 2.7, help: 'Head midline, collar and tube ties not tight. If the spine is not cleared, tilt the whole bed instead of bending the patient.' },
          { text: 'CO₂ 35–45', tone: 'good', at: 10.5, help: 'High CO₂ widens the brain vessels and raises pressure. Very low CO₂ narrows them and starves the brain. High-ICP plans often use a tighter goal, such as 35 to 40.' }
        ],
        hudShow: [],
        camera: { relativeTo: 'tissue.center', pos: [[1, 0.8, 17], [-1.6, 1.6, 12.5]], look: [[0, -1, 0], [0, -0.8, 0]], fov: 46,
          portrait: { pos: [[0.6, 0.8, 19.5], [-1, 1.4, 15]], look: [[0, -2, 0], [0, -1.6, 0]], fov: 50 } },
        env: TISS,
        actors: only({ tissue: T({ lack: 1, core: 0.35, save: { keys: [[2, 0], [14, 1]] } }), dustT: 1 })
      },
      {
        id: 'space', title: 'The team makes room', duration: 15, cut: true, still: 11.2,
        narration: 'And the team makes room. For Mr. R, the surgeon opens the bone, and takes the clot out. For others, a drain lets fluid out. The brain can breathe again.',
        caption: [
          { at: 0, text: 'And the team *makes room*.' },
          { at: 2.4, text: 'Mr. R: the surgeon *opens the bone* and *takes the clot out*.' },
          { at: 8.5, text: 'Others: *a drain* lets fluid out.' },
          { at: 11.6, text: 'The brain can *breathe again*.' }
        ],
        labels: [
          { at: 'head.edh', text: 'Clot out', tone: 'good', from: 6.6, to: 9 },
          { at: 'head.drain', text: 'Drain (EVD)', tone: 'info', from: 9.6 }
        ],
        hudShow: ['hr', 'bp'],
        camera: { relativeTo: 'head.center', pos: [[-7, 2.4, 12], [-3.5, 2.6, 13]], look: [[-0.4, 0.1, 0], [-0.4, 0.2, 0]], fov: 46,
          portrait: { pos: [[-7, 2.4, 17.5], [-3.5, 2.6, 18.5]], look: [[-0.4, -0.9, 0], [-0.4, -0.9, 0]], fov: 48 } },
        env: BRAIN,
        actors: only({ head: H({ edh: { keys: [[0, 1], [6.2, 1], [8.4, 0]] }, flap: { keys: [[4, 0.01], [6.4, 1]] }, swell: { keys: [[6.4, 1], [13.5, 0.25]] }, press: { keys: [[6, 0.8], [9, 0]] }, drain: { keys: [[8.8, 0], [9.8, 1]] }, csf: { keys: [[8.8, 0], [14, 0.7]] }, calm: { keys: [[10.5, 0], [14, 1]] } }), dustB: 1 }),
        vitals: { hr: { keys: [[5.5, 48], [9.5, 86]] }, sbp: { keys: [[5.5, 188], [9.5, 124]] }, dbp: { keys: [[5.5, 84], [9.5, 70]] }, gcs: 7 }
      },
      {
        id: 'end', title: 'Takeaways', duration: 15, cut: true, hold: true,
        narration: 'Healing takes time. He may be confused, or angry, before he is himself again. Nobody can undo the first injury. But you can stop the second one.',
        hudShow: [],
        camera: { relativeTo: 'head.center', orbit: { radius: 14.5, from: 0.5, speed: 0.04, height: 1.2 }, look: [[0, -0.2, 0]], fov: 46 },
        env: BRAIN,
        actors: only({ head: H({ calm: 1 }), dustB: 1 }),
        endCard: {
          title: 'At the bedside',
          items: [
            '*Talks, then sleepy* = call, CT, surgeon.',
            'Never let *oxygen* or *blood pressure* drop.',
            'Head *up*, neck *straight*, CO₂ *normal*, no *fever*.',
            'Blood thinner? *Which one, last dose when?* Even after a small fall.',
            'You see the change first. *Say it early.*'
          ],
          links: [{ text: 'Back to the head injury lesson →', href: 'tbi.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.tbi = data;
})();
