/*
 * Fluid and electrolytes: "The water and the salts" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/multi/journey-actors-fluids.js).
 * Teaching pictures, not to scale. The only numbers shown are sodium and potassium of the lesson (modules/multisystem/fluid-electrolytes.html, assets/multi/fluids-data.js):
 *   normal 140 and 4.0 · low sodium 114 (Mrs. L) · high sodium 162 (tonicity picture) · low potassium 2.9 (Mrs. L). High potassium is shown without a number.
 * Sources (also in the lesson): Merck Manual, Martin-Grace 2022 (sodium), Ponzo 2021 (refeeding).
 */
(function () {
  'use strict';
  var ROOM = { bg: '#071225', fogColor: '#071225', fog: 0.007, head: 0.7, key: 1.9, rim: 1.8, hemi: 0.8, bloom: 0.3, bloomThreshold: 0.85, exposure: 1.0, alarm: 0, flash: 0 };
  var TISSUE = { bg: '#12080c', fogColor: '#12080c', fog: 0.007, head: 0.7, key: 1.8, rim: 1.6, hemi: 0.7, bloom: 0.3, bloomThreshold: 0.85, exposure: 1.0, alarm: 0, flash: 0 };
  var mood = function (base, o) { return Object.assign({}, base, o); };
  var ALL = ['rooms', 'salt', 'pump', 'brain', 'heart', 'muscle', 'door', 'breath', 'leak', 'drip', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) { var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); }); return o; };
  var K = function () { return { keys: [].slice.call(arguments) }; };
  var cam = function (a, y, z, pz, o) { o = o || {}; var d = o.dy == null ? 1.2 : o.dy; return { relativeTo: a + '.center', pos: [[-3, y + 1.6, z + 2], [0.8, y + 0.8, z]], look: [[0, y - (o.ly || 0), 0], [0, y - (o.ly || 0), 0]], fov: 44, portrait: { pos: [[-1.6, y + 1.4, pz + 2.5], [0.6, y + 0.8, pz]], look: [[0, y - d, 0], [0, y - d, 0]], fov: 48 } }; };
  var V = function (na, k) { return { hr: 76, na: na, k: k }; };
  var A = {}, T = ['flRooms', 'flSalt', 'flPump', 'flBrain', 'flHeart', 'flMuscle', 'flDoor', 'flBreath', 'flLeak', 'flDrip'], DC = ['#a8d0ff', '#a8d0ff', '#ffd9a8', '#ffc8e0', '#ffb0a0', '#ffd0a0', '#ffe0a0', '#ffc8d0', '#ffb0a0', '#a8d0ff'];
  T.forEach(function (t, i) { A[ALL[i]] = { type: t, position: [300 * i, 0, 0] }; A['d' + (i + 1)] = { type: 'dust', position: [300 * i, 0, 0], size: 38, count: 60, color: DC[i], seed: 5 + i }; });

  var data = {
    id: 'fluids', title: 'The water and the salts', kicker: 'Fluids + salts',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions and controls still work.', timeScale: 1,
    narrator: { lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1, blurb: 'Narrated (device voice) · about 2½ minutes · captions on', blurbAudio: 'Male narrator · about 2½ minutes · captions on', audio: { enabled: true, base: '../../assets/audio/fluids/', ext: 'mp3' } },
    actors: A, env: ROOM,
    hud: {
      title: 'Blood', ecgHeight: 0.001, init: V(140, 4),
      fields: [
        { key: 'na', label: 'Na⁺', unit: 'mEq/L', color: '#ffb066', hot: [135, 145], help: 'Sodium. Normal is 135 to 145. It decides where the water goes.' },
        { key: 'k', label: 'K⁺', unit: 'mEq/L', digits: 1, color: '#e6a8ff', hot: [3.5, 5], help: 'Potassium. Normal is 3.5 to 5.0. Most of it is inside the cells.' }
      ]
    },
    scenes: [
      { id: 'hook', title: 'Three rooms', duration: 14.4, still: 13,
        narration: 'You are mostly water. And that water lives in three rooms. The biggest room is inside your cells. Then, the space between the cells. The smallest room is the blood vessel.',
        caption: [{ at: 0, text: 'You are mostly *water*. It lives in *three rooms*.' }, { at: 5.4, text: 'The biggest: *inside your cells*.' }, { at: 8.4, text: 'Then *between* the cells. The smallest: *the vessel*.' }],
        labels: [{ at: 'rooms.cell', text: 'In the cells', tone: 'info', from: 5.6 }, { at: 'rooms.betw', text: 'Between', tone: 'info', from: 8.6 }, { at: 'rooms.vessel', text: 'Vessel', tone: 'bad', from: 11.6 }], hudShow: [], camera: cam('rooms', 0, 17, 32), env: mood(ROOM, { rim: 0.5 }),
        actors: only({ rooms: { cell: K([4.8, 0.05], [7, 0.7]), betw: K([8.2, 0.05], [10.2, 0.7]), ves: K([11, 0.05], [12.6, 0.7]), salts: 0 }, d1: 1 }), vitals: V(140, 4) },
      { id: 'salt', title: 'Salt pulls water', duration: 10.4, cut: true, still: 7.6,
        narration: 'Water can walk through the walls. Salt decides where it goes. Put more salt on one side, and the water follows.',
        caption: [{ at: 0, text: 'Water walks *through the walls*. *Salt decides* where it goes.' }, { at: 5.2, text: 'More salt on one side: *the water follows*.' }],
        labels: [{ at: 'salt.wall', text: 'Wall with holes', tone: 'info', from: 0.6, to: 4.6 }, { at: 'salt.right', text: 'More salt', tone: 'warn', from: 5.4 }, { at: 'salt.left', text: 'Water leaves', tone: 'info', from: 7.6 }], hudShow: [], camera: cam('salt', 0, 17, 25), env: ROOM,
        actors: only({ salt: { salt: K([4.4, 0], [6.8, 1]), shift: K([6, 0], [9.6, 1]) }, d2: 1 }), vitals: V(140, 4) },
      { id: 'pump', title: 'The pump', duration: 12.3, cut: true, still: 8,
        narration: 'Every cell has tiny pumps in its wall. They throw sodium out, and they pull potassium in. So potassium lives inside, and sodium lives outside.',
        caption: [{ at: 0, text: 'Every cell has *tiny pumps*.' }, { at: 3.6, text: '*Sodium out. Potassium in.*' }, { at: 7.4, text: 'So *potassium lives inside*, sodium outside.' }],
        labels: [{ at: 'pump.pump', text: 'Pump', tone: 'info', from: 0.8, to: 7 }, { at: 'pump.out', text: 'Outside: sodium', tone: 'warn', from: 7.6 }, { at: 'pump.inn', text: 'Inside: potassium', tone: 'info', from: 7.6 }], hudShow: ['na', 'k'], camera: cam('pump', 0, 18, 24, { ly: 0.6 }), env: TISSUE,
        actors: only({ pump: { run: 1 }, d3: 1 }), vitals: V(140, 4) },
      { id: 'brain', title: 'Sodium and the brain', duration: 17, cut: true, still: 7,
        narration: 'When sodium in the blood is low, water runs into the brain cells. They swell. But the skull has no room. First confusion, then a seizure. When sodium is high, the water leaves, and the cells shrink.',
        caption: [{ at: 0, text: 'Sodium *low*: water runs *into* the brain cells. *They swell.*' }, { at: 6.5, text: 'The skull has no room: *confusion, then a seizure*.' }, { at: 11.7, text: 'Sodium *high*: water leaves. *They shrink.*' }],
        labels: [{ at: 'brain.cell', text: 'Swollen', tone: 'bad', from: 4.6, to: 11.6 }, { at: 'brain.skull', text: 'Skull', tone: 'info', from: 6.6 }, { at: 'brain.cell', text: 'Shrunken', tone: 'warn', from: 14 }], hudShow: ['na'], camera: cam('brain', 0, 18, 25), env: mood(TISSUE, { alarm: K([6, 0], [9, 0.3], [11.4, 0.3], [12.4, 0]) }),
        actors: only({ brain: { size: K([1.6, 0], [5.6, 1], [11.4, 1], [14.6, -1]), na: K([0.6, 0.6], [2.6, 0.2], [11.6, 0.2], [13.4, 1]), fit: K([7.6, 0], [8.8, 1], [11, 1], [11.8, 0]) }, d4: 1 }), vitals: { hr: 76, k: 4, na: K([0.6, 140], [2.6, 114], [11.6, 114], [13.4, 162]) } },
      { id: 'heart', title: 'Potassium and the heart', duration: 13, cut: true, still: 5,
        narration: 'Potassium sets the heartbeat. Too low, and extra beats jump in. Too high, and the beat gets wide and slow. Then, the heart can stop.',
        caption: [{ at: 0, text: 'Potassium *sets the heartbeat*.' }, { at: 3, text: 'Too *low*: extra beats jump in.' }, { at: 6.4, text: 'Too *high*: wide and slow. *The heart can stop.*' }],
        labels: [{ at: 'heart.k', text: 'Too little', tone: 'warn', from: 3.1, to: 6.2 }, { at: 'heart.k', text: 'Too much', tone: 'bad', from: 7 }], hudShow: [], camera: cam('heart', 0, 19, 25, { dy: 1 }), env: mood(TISSUE, { alarm: K([8, 0], [11, 0.4]) }),
        actors: only({ heart: { k: K([1.6, 0], [3.4, -1], [6, -1], [7.8, 1]) }, d5: 1 }), vitals: V(140, 4) },
      { id: 'muscle', title: 'Calcium and muscle', duration: 13, cut: true, still: 4,
        narration: 'Calcium makes a muscle pull. The heart too. And it keeps the nerves calm. When calcium is low, nerves fire by themselves: tingling lips, and cramps.',
        caption: [{ at: 0, text: 'Calcium makes a muscle *pull*. The heart too.' }, { at: 4.2, text: 'It also *keeps nerves calm*.' }, { at: 6.7, text: 'Low calcium: nerves *fire by themselves*. Tingling lips, cramps.' }],
        labels: [{ at: 'muscle.muscle', text: 'Muscle', tone: 'info', from: 0.6 }, { at: 'muscle.nerve', text: 'Nerve', tone: 'warn', from: 4.3 }, { at: 'muscle.ca', text: 'Calcium', tone: 'info', from: 1.4, to: 6.4 }], hudShow: [], camera: cam('muscle', 0, 19, 27), env: TISSUE,
        actors: only({ muscle: { ca: K([5.8, 1], [7.8, 0.12]), fire: K([7, 0], [8.4, 1]) }, d6: 1 }), vitals: V(140, 4) },
      { id: 'door', title: 'The quiet helper', duration: 13.6, cut: true, still: 9.5,
        narration: 'Magnesium is the quiet helper. In the kidney, it holds a door shut. Without it, the door opens, and potassium runs out with the urine. So replace magnesium too.',
        caption: [{ at: 0, text: 'Magnesium is *the quiet helper*. In the kidney, it *holds a door shut*.' }, { at: 5.9, text: 'Without it, *potassium runs out* with the urine.' }, { at: 10.5, text: 'So *replace magnesium too*.' }],
        labels: [{ at: 'door.k', text: 'Kidney cell', tone: 'info', from: 0.8, to: 5 }, { at: 'door.door', text: 'Door', tone: 'warn', from: 3.2 }, { at: 'door.urine', text: 'Urine', tone: 'warn', from: 7 }], hudShow: ['k'], camera: cam('door', 0, 19, 25, { ly: 0.5 }), env: TISSUE,
        actors: only({ door: { mg: K([4.8, 1], [6, 0], [11, 0], [12.2, 1]), open: K([5.6, 0], [7, 1], [11.6, 1], [12.6, 0]) }, d7: 1 }), vitals: { hr: 76, na: 140, k: K([6.4, 4], [10.8, 2.9]) } },
      { id: 'breath', title: 'Phosphate is energy', duration: 14.7, cut: true, still: 12.5,
        narration: 'Phosphate is energy. After days without food, a big meal pulls it out of the blood, into the cells. Then the breathing muscle runs empty. Breaths get small, and the cough gets weak.',
        caption: [{ at: 0, text: 'Phosphate is *energy*.' }, { at: 2.5, text: 'Starved, then fed too fast: it *leaves the blood*.' }, { at: 8.1, text: '*The breathing muscle runs empty.* Small breaths, weak cough.' }],
        labels: [{ at: 'breath.phos', text: 'Phosphate', tone: 'info', from: 0.6, to: 5.6 }, { at: 'breath.dia', text: 'Breathing muscle', tone: 'bad', from: 8.2 }], hudShow: [], camera: cam('breath', 0, 19, 26), env: TISSUE,
        actors: only({ breath: { move: K([3, 0], [7.4, 1]), energy: K([7, 1], [10.4, 0]) }, d8: 1 }), vitals: V(140, 4) },
      { id: 'leak', title: 'The wrong room', duration: 14.2, cut: true, still: 11,
        narration: 'In sepsis or burns, the vessel leaks. The water is still in the body, but in the wrong room. The skin swells, while the blood pressure falls. Wet outside, dry inside.',
        caption: [{ at: 0, text: 'Sepsis or burns: *the vessel leaks*.' }, { at: 3.8, text: 'The water is still there, but *in the wrong room*.' }, { at: 7.4, text: 'Skin swells, *blood pressure falls*. Wet outside, dry inside.' }],
        labels: [{ at: 'leak.vessel', text: 'Leaky vessel', tone: 'bad', from: 1.2 }, { at: 'leak.water', text: 'Water', tone: 'info', from: 3.6 }, { at: 'leak.skin', text: 'Swollen skin', tone: 'warn', from: 7.6 }], hudShow: [], camera: cam('leak', 0, 18, 24, { ly: 0.8 }), env: mood(TISSUE, { alarm: K([7, 0], [10, 0.3]) }),
        actors: only({ leak: { leak: K([0.8, 0], [3, 1]), swell: K([3, 0], [10, 1]) }, d9: 1 }), vitals: V(140, 4) },
      { id: 'nurse', title: 'The right speed', duration: 18.2, cut: true, still: 15,
        narration: 'So a nurse asks three questions. Which room is empty? Which salt is missing? And how fast is safe? Too fast can stop a heart. So it goes in slowly, by pump. And then, she checks again.',
        caption: [{ at: 0, text: 'A nurse asks: *Which room is empty? Which salt is missing?*' }, { at: 7.4, text: '*How fast is safe?* Too fast can stop a heart.' }, { at: 12.2, text: 'Slowly, *by pump*. Then *check again*.' }],
        labels: [{ at: 'drip.bag', text: 'Potassium', tone: 'info', from: 1.4 }, { at: 'drip.pump', text: 'Too fast', tone: 'bad', from: 9.6, to: 12 }, { at: 'drip.pump', text: 'Safe speed', tone: 'good', from: 12.8 }], hudShow: [], camera: cam('drip', 0, 19.5, 26, { dy: 0.9 }), env: mood(ROOM, { alarm: K([8.8, 0], [9.8, 0.35], [11.8, 0.35], [12.8, 0]) }),
        actors: only({ drip: { go: K([2, 0], [3, 1]), rate: K([8.4, 0.22], [9.8, 0.92], [11.8, 0.92], [13, 0.22]) }, d10: 1 }), vitals: V(140, 4) },
      { id: 'end', title: 'Takeaways', duration: 8.5, cut: true, hold: true,
        narration: 'The right water, the right salt, at the right speed. And always ask: why was it lost?',
        hudShow: [], camera: { relativeTo: 'rooms.center', orbit: { radius: 17, from: -0.25, speed: 0.03, height: 1.2 }, look: [[0, 0, 0]], fov: 46 }, env: ROOM,
        actors: only({ rooms: { cell: 0.7, betw: 0.7, ves: 0.7, salts: 1 }, d1: 1 }), vitals: V(140, 4),
        endCard: { title: 'At the bedside', items: ['*Water follows salt.* Sodium moves the brain, potassium the heart.', '*Low potassium? Check magnesium too.*', 'Starved patient, new food: *watch phosphate and the cough*.', 'Swollen with a low BP: *the vessel can still be dry*.', '*Never push potassium. Fix sodium slowly.* Then check again.'],
          links: [{ text: 'Back to the Fluids lesson →', href: 'fluid-electrolytes.html', target: '_top' }] } }
    ]
  };
  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.fluids = data;
})();
