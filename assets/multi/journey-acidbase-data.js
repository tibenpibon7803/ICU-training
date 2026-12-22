/*
 * Acid-base: "The body's balance" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/multi/journey-actors-acidbase.js).
 * Teaching pictures, not to scale. Numbers are the same as in the lesson (modules/multisystem/acid-base.html, assets/multi/acidbase-data.js):
 *   healthy 40/24 = 7.40 · too slow 64/26 = 7.23 · too fast 26/21 = 7.53 · acid piles up 24/11 = 7.28 (lesson: practice gas 8, pneumonia with low BP, PaO2 62)
 *   acid lost by vomiting 48/38 = 7.52 (lesson: Ms. V). PaCO2 in mmHg / HCO3 in mEq/L = pH.
 *   Every pH, also on the way between two states, is calculated: pH = 6.1 + log10(HCO3 / (0.03 x PaCO2)). The heart rate only drives the picture and is not shown.
 * Sources (also in the lesson): Merck Manual (acid-base disorders), Kimmoun 2015 (heart and vessels), checked as summaries.
 */
(function () {
  'use strict';
  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.007, head: 0.5, key: 1.7, rim: 2.2, hemi: 0.6, bloom: 0.4, bloomThreshold: 0.75, exposure: 1.05, alarm: 0, flash: 0 };
  var ROOM = { bg: '#071225', fogColor: '#071225', fog: 0.007, head: 0.7, key: 1.9, rim: 1.8, hemi: 0.8, bloom: 0.3, bloomThreshold: 0.85, exposure: 1.0, alarm: 0, flash: 0 };
  var TISSUE = { bg: '#12080c', fogColor: '#12080c', fog: 0.007, head: 0.7, key: 1.8, rim: 1.6, hemi: 0.7, bloom: 0.3, bloomThreshold: 0.85, exposure: 1.0, alarm: 0, flash: 0 };
  var mood = function (base, o) { return Object.assign({}, base, o); };
  var ALL = ['scale', 'body', 'cells', 'tubule', 'sponge', 'heart', 'gas', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) { var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); }); return o; };
  var K = function () { return { keys: [].slice.call(arguments) }; };
  function ph(c, b) { return 6.1 + Math.log(b / (0.03 * c)) / Math.LN10; }
  function at(c, b) { return { hr: 76, co2: c, hco3: b, ph: ph(c, b) }; }
  // move between gases: [[time, co2, hco3], ...]; the pH is calculated at small steps
  function path(P) { var o = { hr: 76, co2: { keys: [] }, hco3: { keys: [] }, ph: { keys: [] } }; P.forEach(function (q, i) { if (i) { var a = P[i - 1]; for (var k = 1; k < 8; k++) { var f = k / 8, c = a[1] + (q[1] - a[1]) * f, b = a[2] + (q[2] - a[2]) * f, t = a[0] + (q[0] - a[0]) * f; o.co2.keys.push([t, c, 'linear']); o.hco3.keys.push([t, b, 'linear']); o.ph.keys.push([t, ph(c, b), 'linear']); } } o.co2.keys.push([q[0], q[1], 'linear']); o.hco3.keys.push([q[0], q[2], 'linear']); o.ph.keys.push([q[0], ph(q[1], q[2]), 'linear']); }); return o; }
  var B = function (o) { return Object.assign({ rate: 14, deep: 0.4, co2: 0.3, out: 0.45, vom: 0, acid: 0.5, base: 0.5, tip: 0, venous: 0.6 }, o); };
  var CB = { relativeTo: 'body.center', pos: [[-2.0, 0, 26], [0.4, -0.4, 24]], look: [[0.6, -1.5, 0], [0.6, -1.5, 0]], fov: 46, portrait: { pos: [[-1.0, 0, 28], [0.2, -0.4, 26]], look: [[0.4, -1.3, 0], [0.4, -1.3, 0]], fov: 48 } };
  var cam = function (a, y, z, pz, o) { o = o || {}; return { relativeTo: a + '.center', pos: [[-3, y + 1.6, z + 2], [0.8, y + 0.8, z]], look: [[0, y - (o.ly || 0), 0], [0, y - (o.ly || 0), 0]], fov: 44, portrait: { pos: [[-1.6, y + 1.4, pz + 2.5], [0.6, y + 0.8, pz]], look: [[o.px || 0, y - (o.dy == null ? 1.2 : o.dy), 0], [o.px || 0, y - (o.dy == null ? 1.2 : o.dy), 0]], fov: 48 } }; };
  var CS = cam('scale', 0, 19, 27, { ly: 1.3 });

  var data = {
    id: 'acidbase', title: 'The body\'s balance', kicker: 'Acid-base',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, blood gas and controls still work.', timeScale: 1,
    narrator: { lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1, blurb: 'Narrated (device voice) · about 2½ minutes · captions on', blurbAudio: 'Male narrator · about 2½ minutes · captions on', audio: { enabled: true, base: '../../assets/audio/acidbase/', ext: 'mp3' } },
    actors: {
      scale: { type: 'abScale', position: [0, 0, 0] }, d1: { type: 'dust', position: [0, 0, 0], size: 40, count: 90, color: '#a8d0ff', seed: 5 },
      body: { type: 'abBody', position: [300, 0, 0] }, d2: { type: 'dust', position: [300, 0, 0], size: 40, count: 100, color: '#9ab8ff', seed: 6 },
      cells: { type: 'abCells', position: [600, 0, 0] }, d3: { type: 'dust', position: [600, 0, 0], size: 36, count: 60, color: '#ffc8a0', seed: 7 },
      tubule: { type: 'abTubule', position: [900, 0, 0] }, d4: { type: 'dust', position: [900, 0, 0], size: 36, count: 50, color: '#ffe0a0', seed: 8 },
      sponge: { type: 'abSponge', position: [1200, 0, 0] }, d5: { type: 'dust', position: [1200, 0, 0], size: 36, count: 60, color: '#ffe0a0', seed: 9 },
      heart: { type: 'abHeart', position: [1500, 0, 0] }, d6: { type: 'dust', position: [1500, 0, 0], size: 36, count: 60, color: '#ffb0a0', seed: 10 },
      gas: { type: 'abGas', position: [1800, 0, 0], lines: [{ name: 'pH', value: '7.28', say: '1  Acid.', color: '#c92a2a' }, { name: 'HCO₃⁻', value: '11', say: '2  Low: this side caused it.', color: '#1864ab' }, { name: 'PaCO₂', value: '24', say: '3  Low: the lungs are helping.', color: '#c2410c' }, { name: 'PaO₂', value: '62', say: '4  Low: needs oxygen.', color: '#6741d9' }] }, d7: { type: 'dust', position: [1800, 0, 0], size: 40, count: 60, color: '#a8d0ff', seed: 12 }
    },
    env: ROOM,
    hud: {
      title: 'Blood gas', ecgHeight: 0.001, init: at(40, 24),
      fields: [
        { key: 'ph', label: 'pH', unit: '', digits: 2, color: '#ffffff', hot: [7.35, 7.45], help: 'Normal is 7.35 to 7.45. Lower is acid, higher is base.' },
        { key: 'co2', label: 'PaCO₂', unit: 'mmHg', color: '#ff9a4a', hot: [35, 45], help: 'The acid side. The lungs control it, breath by breath. Normal is 35 to 45.' },
        { key: 'hco3', label: 'HCO₃⁻', unit: 'mEq/L', color: '#7cc4ff', hot: [22, 26], help: 'Bicarbonate, the base side. The kidneys control it, over hours to days. Normal is 22 to 26.' }
      ]
    },
    scenes: [
      { id: 'hook', title: 'A balance', duration: 12.6, still: 8,
        narration: 'Inside you, there is a balance. Acid on one side, base on the other. When it tips too far, the heart can stop. So, who keeps it level?',
        caption: [{ at: 0, text: 'Inside you, there is *a balance*: *acid* on one side, *base* on the other.' }, { at: 6.5, text: 'When it tips too far, *the heart can stop*.' }, { at: 9.7, text: 'So *who keeps it level?*' }],
        labels: [{ at: 'scale.acid', text: 'Acid', tone: 'warn', from: 3.2 }, { at: 'scale.base', text: 'Base', tone: 'info', from: 4.9 }], hudShow: ['ph'], camera: CS, env: ROOM,
        actors: only({ scale: { acid: K([1.6, 0.05], [4, 0.5], [6.6, 0.5], [8.4, 0.85]), base: K([3.4, 0.05], [5.6, 0.5]), tip: K([1.8, 0], [3.4, 0.35], [5.6, 0], [6.6, 0], [8.6, 0.8]) }, d1: 1 }), vitals: path([[6.6, 40, 24], [8.6, 64, 26]]) },
      { id: 'cells', title: 'Acid, all day', duration: 13, cut: true, still: 8,
        narration: 'Your cells burn fuel all day. The smoke is carbon dioxide, C O 2. In the blood, it acts like acid. The blood carries it to the lungs.',
        caption: [{ at: 0, text: 'Your cells *burn fuel* all day. The smoke is *CO₂*.' }, { at: 6.7, text: 'In the blood, it *acts like acid*.' }, { at: 9.8, text: 'The blood carries it *to the lungs*.' }],
        labels: [{ at: 'cells.cell', text: 'Cells', tone: 'info', from: 0.6, to: 4 }, { at: 'cells.co2', text: 'CO₂', tone: 'warn', from: 3 }, { at: 'cells.vessel', text: 'Blood', tone: 'bad', from: 8 }], hudShow: ['ph', 'co2'], camera: cam('cells', 1.4, 20.5, 27, { ly: 1.6 }), env: TISSUE,
        actors: only({ cells: { make: K([0.4, 0.15], [4, 1]), ride: K([4, 0.1], [9.8, 1]) }, d3: 1 }), vitals: at(40, 24) },
      { id: 'lungs', title: 'The fast helper', duration: 12.3, cut: true, still: 8,
        narration: 'The lungs are the fast helper. Every breath blows C O 2 out. Too much acid? You breathe faster and deeper, within minutes, without thinking.',
        caption: [{ at: 0, text: 'The lungs are *the fast helper*. Every breath *blows CO₂ out*.' }, { at: 5.7, text: 'Too much acid? You breathe *faster and deeper, within minutes*.' }],
        labels: [{ at: 'body.lungR', text: 'Lungs: minutes', tone: 'good', from: 0.8 }, { at: 'body.mouth', text: 'CO₂ out', tone: 'warn', from: 3 }], hudShow: ['ph', 'co2'], camera: CB, env: BODY,
        actors: only({ body: B({ rate: K([5, 14], [8, 24]), deep: K([5, 0.4], [8, 0.9]), out: K([1, 0.3], [3, 0.5], [8, 0.9]) }), d2: 1 }), vitals: at(40, 24) },
      { id: 'kidney', title: 'The slow helper', duration: 13.7, cut: true, still: 9,
        narration: 'The kidneys are the slow helper. They save bicarbonate, the base, and send it back to the blood. And they dump acid into the urine. Good work, but it takes hours to days.',
        caption: [{ at: 0, text: 'The kidneys are *the slow helper*.' }, { at: 3, text: 'They *save bicarbonate*, the base.' }, { at: 7.4, text: 'They *dump acid* into the urine.' }, { at: 10, text: 'It takes *hours to days*.' }],
        labels: [{ at: 'tubule.save', text: 'Bicarbonate: back to the blood', tone: 'info', from: 3.4 }, { at: 'tubule.dump', text: 'Acid: out', tone: 'warn', from: 7.4 }], hudShow: ['ph', 'hco3'], camera: cam('tubule', 0.6, 22, 30, { ly: 2.2 }), env: TISSUE,
        actors: only({ tubule: { save: K([2.6, 0], [6, 1]), dump: K([6.8, 0], [9, 1]) }, d4: 1 }), vitals: at(40, 24) },
      { id: 'sponge', title: 'The sponge', duration: 11.1, cut: true, still: 8,
        narration: 'And for the first seconds, there is a sponge. Bicarbonate and proteins in the blood soak up new acid at once. But every sponge gets full.',
        caption: [{ at: 0, text: 'For the first seconds, there is *a sponge*.' }, { at: 3.8, text: 'Bicarbonate and proteins *soak up new acid at once*.' }, { at: 8.4, text: 'But every sponge *gets full*.' }],
        labels: [{ at: 'sponge.acid', text: 'New acid', tone: 'warn', from: 1.2 }, { at: 'sponge.sponge', text: 'Buffer', tone: 'info', from: 3 }], hudShow: ['ph'], camera: cam('sponge', 0.8, 20, 26, { ly: 1.5 }), env: ROOM,
        actors: only({ sponge: { acid: K([0.4, 0.2], [2, 0.8]), soak: K([2, 0], [10, 0.75]) }, d5: 1 }), vitals: at(40, 24) },
      { id: 'tip', title: 'Too slow, too fast', duration: 18.7, cut: true, still: 6,
        narration: 'Now it tips. Breathing gets too slow, from an opioid or tired lungs: C O 2 stays in. That is acid. Breathing gets too fast, from fear, pain, or a lung clot: too much C O 2 goes out. That is base.',
        caption: [{ at: 0, text: 'Breathing *too slow*: CO₂ *stays in*. *Acid.*' }, { at: 10, text: 'Breathing *too fast*: too much CO₂ *goes out*. *Base.*' }],
        labels: [{ at: 'body.lungR', text: 'Too slow', tone: 'bad', from: 2.2, to: 9.4 }, { at: 'body.lungR', text: 'Too fast', tone: 'warn', from: 10.4 }], hudShow: ['ph', 'co2', 'hco3'], camera: CB, env: BODY,
        actors: only({ body: B({ rate: K([1, 14], [3, 6], [9.8, 6], [11, 30]), deep: K([1, 0.4], [3, 0.1], [9.8, 0.1], [11, 0.8]), co2: K([1, 0.3], [6, 1], [10, 1], [14.6, 0.1]), out: K([1, 0.45], [3, 0.08], [9.8, 0.08], [11, 1]), acid: K([2, 0.5], [6, 0.8], [10, 0.8], [14.6, 0.32]), base: 0.5, tip: K([2, 0], [6, 0.75], [10, 0.75], [14.6, -0.7]) }), d2: 1 }), vitals: path([[2, 40, 24], [6, 64, 26], [10, 64, 26], [14.6, 26, 21]]) },
      { id: 'pile', title: 'Acid piles up', duration: 15.7, cut: true, still: 10,
        narration: 'Or acid piles up. Cells without blood flow make lactate. A body without insulin makes ketones. Failing kidneys keep acid in. The sponge is full, and bicarbonate is used up.',
        caption: [{ at: 0, text: 'Or *acid piles up*.' }, { at: 2.6, text: 'No blood flow: *lactate*. No insulin: *ketones*. Failing kidneys: *acid stays*.' }, { at: 11.5, text: 'The sponge is full. *Bicarbonate is used up.*' }],
        labels: [{ at: 'sponge.acid', text: 'Lactate, ketones', tone: 'bad', from: 3 }, { at: 'sponge.spill', text: 'Too much', tone: 'bad', from: 11.5 }], hudShow: ['ph', 'co2', 'hco3'], camera: cam('sponge', 0.8, 20, 26, { ly: 1.5 }), env: mood(ROOM, { bg: '#160a10', fogColor: '#160a10', alarm: K([4, 0], [11, 0.35]) }),
        actors: only({ sponge: { acid: 1, names: 1, soak: K([0, 0.6], [6, 1]), spill: K([6, 0], [10, 0.85]) }, d5: 1 }), vitals: path([[2, 40, 24], [11, 24, 11]]) },
      { id: 'vomit', title: 'Acid gets lost', duration: 13, cut: true, still: 8,
        narration: 'It can tip the other way. Vomiting, or a tube on suction, empties acid from the stomach. Base is left over. The breathing slows down a little, to help.',
        caption: [{ at: 0, text: 'It can tip *the other way*.' }, { at: 2.7, text: 'Vomiting or suction *empties the stomach acid*.' }, { at: 7.6, text: '*Base is left over.* Breathing slows a little, to help.' }],
        labels: [{ at: 'body.stomach', text: 'Stomach acid', tone: 'warn', from: 1.6 }], hudShow: ['ph', 'co2', 'hco3'], camera: CB, env: BODY,
        actors: only({ body: B({ vom: K([1.6, 0], [3.4, 1]), rate: K([7, 14], [10, 9]), acid: K([2.4, 0.5], [7, 0.42]), base: K([5, 0.5], [9, 0.85]), tip: K([2.4, 0], [9, -0.75]), out: K([7, 0.45], [10, 0.25]) }), d2: 1 }), vitals: path([[2.4, 40, 24], [9, 48, 38]]) },
      { id: 'harm', title: 'What acid does', duration: 15.8, cut: true, still: 13.5,
        narration: 'A lot of acid does harm. The heart squeezes weakly. The vessels go slack, and the blood pressure drops. Acid can push into the cells, and potassium comes out. That can upset the heart rhythm.',
        caption: [{ at: 0, text: 'A lot of acid: *the heart squeezes weakly*.' }, { at: 5, text: 'Vessels *go slack*. The blood pressure *drops*.' }, { at: 8.9, text: 'Acid can go *into* cells, and *potassium comes out*. Watch the rhythm.' }],
        chips: [{ text: 'Not in every acidosis', tone: 'info', at: 9.5, help: 'Potassium rises most when bicarbonate is lost or the kidneys fail. In DKA the missing insulin does it. Lactic acid alone moves it little.' }],
        labels: [{ at: 'heart.heart', text: 'Weak squeeze', tone: 'bad', from: 2.4 }, { at: 'heart.vessel', text: 'Slack vessel', tone: 'warn', from: 5 }, { at: 'heart.k', text: 'Potassium out', tone: 'bad', from: 10.6 }], hudShow: ['ph', 'co2', 'hco3'], camera: cam('heart', 0.8, 22, 28, { ly: 1.6 }), env: mood(TISSUE, { alarm: 0.3 }),
        actors: only({ heart: { weak: K([1.6, 0], [4, 1]), wide: K([4, 0], [7, 1]), swap: K([8.8, 0], [11.4, 1]) }, d6: 1 }), vitals: at(24, 11) },
      { id: 'nurse', title: 'Read, then fix', duration: 23.3, cut: true, still: 19,
        narration: 'A nurse reads one blood gas. One: the P H is low. Acid. Two: bicarbonate is low. The cause. Three: C O 2 is low. The lungs are helping. Four: oxygen is low. She calls, and asks: why is there acid?',
        caption: [{ at: 0, text: 'A nurse reads *one blood gas*.' }, { at: 3.5, text: '*1* pH low: *acid*. *2* Bicarbonate low: *the cause*.' }, { at: 11.8, text: '*3* CO₂ low: *the lungs help*. *4* Oxygen is low.' }, { at: 19, text: 'She calls, and asks: *why is there acid?*' }],
        hudShow: ['ph', 'co2', 'hco3'], camera: cam('gas', 0, 20.5, 25, { dy: 1.6, ly: 1.7 }), env: ROOM,
        actors: only({ gas: { step: K([3.4, 0], [4.2, 1], [7.3, 1], [8.1, 2], [11.7, 2], [12.5, 3], [16.2, 3], [17, 4]) }, d7: 1 }), vitals: at(24, 11) },
      { id: 'end', title: 'Takeaways', duration: 10, cut: true, hold: true,
        narration: 'Bring back the blood flow, the insulin, or the breathing, and the balance comes back. Treat the cause, not the number.',
        hudShow: ['ph', 'co2', 'hco3'], camera: { relativeTo: 'scale.center', orbit: { radius: 18, from: -0.2, speed: 0.03, height: 1 }, look: [[0, 0, 0]], fov: 46 }, env: ROOM,
        actors: only({ scale: { acid: K([1, 0.8], [6, 0.5]), base: K([1, 0.25], [6, 0.5]), tip: K([1, 0.7], [6.5, 0]) }, d1: 1 }), vitals: path([[1, 24, 11], [6.5, 40, 24]]),
        endCard: { title: 'At the bedside', items: ['*CO₂ = lungs, minutes. Bicarbonate = kidneys, hours to days.*', 'Four questions: *pH? Who caused it? Who is helping? Oxygen?*', 'Fast, deep breaths with clear lungs: *it is help. Don\'t sedate it.*', 'Fast breather gets slow and sleepy: *call now*.', '*Treat the cause, not the number.*'],
          links: [{ text: 'Back to the Acid-base lesson →', href: 'acid-base.html', target: '_top' }] } }
    ]
  };
  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.acidbase = data;
})();
