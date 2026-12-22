/*
 * Sepsis: "One small germ, the whole body" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/multi/journey-actors-sepsis.js).
 * Teaching pictures, not to scale. Same fictional patient and the same numbers as the lesson (modules/multisystem/sepsis.html, table in
 * assets/multi/sepsis-data.js):
 *   Mr. K, 47 (he / him), 75 kg, infected cut on the hand.
 *     well             HR 76, BP 126/76, RR 14, lactate 1.0, urine 70 mL/h      (drawn, to show the start; not in the lesson)
 *     alarm in blood   HR 108, BP 108/60, RR 24, lactate 2.4, urine 40         (drawn)
 *     at the bedside   HR 128, BP 82/42 (MAP 55), RR 30, lactate 4.8, urine 15  (lesson, bedside patient 3)
 *     after the first hours  HR 104, BP 106/60 (MAP 75), RR 22, lactate 2.6, urine 40   (drawn); recovered HR 78, BP 122/74, RR 14, lactate 1.0, urine 70 (drawn)
 *   Values between these points are drawn, not measured.
 * Different story from journey-distributive.html (three triggers, vessel tone): this one follows one germ from the skin to the organs and back.
 * Sources (also in the lesson): Sepsis-3 (Singer 2016), Surviving Sepsis Campaign 2026 (Prescott 2026), Prescott and Angus 2018 (recovery).
 */
(function () {
  'use strict';

  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.007, head: 0.4, key: 1.7, rim: 2.2, hemi: 0.5, bloom: 0.5, bloomThreshold: 0.7, exposure: 1.05, alarm: 0, flash: 0 };
  var SKIN = { bg: '#0b0a14', fogColor: '#0b0a14', fog: 0.006, head: 0.75, key: 1.9, rim: 1.4, hemi: 0.8, bloom: 0.3, bloomThreshold: 0.85, exposure: 1.0, alarm: 0, flash: 0 };
  var CAP = { bg: '#0a1230', fogColor: '#1a0a18', fog: 0.03, head: 1.5, key: 1.2, rim: 1.2, hemi: 0.75, bloom: 0.35, bloomThreshold: 0.8, exposure: 1.05, alarm: 0, flash: 0 };
  var CELL = { bg: '#0a0710', fogColor: '#0a0710', fog: 0.008, head: 0.6, key: 1.7, rim: 1.8, hemi: 0.6, bloom: 0.5, bloomThreshold: 0.7, exposure: 1.0, alarm: 0, flash: 0 };
  var KIT = { bg: '#050a14', fogColor: '#050a14', fog: 0.008, head: 0.6, key: 1.8, rim: 1.8, hemi: 0.7, bloom: 0.35, bloomThreshold: 0.8, exposure: 1.0, alarm: 0, flash: 0 };
  var mood = function (base, o) { return Object.assign({}, base, o); };
  var ALL = ['body', 'dustB', 'skin', 'dustS', 'cap', 'cell', 'dustC', 'kit', 'dustK'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) { var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); }); return o; };
  var B = function (o) { return Object.assign({ hand: 0, alarm: 0, kf: 0, lf: 0, bf: 0, fix: 0, wet: 0, venous: 0.8, constrict: 0, edema: 0 }, o); };
  var S = function (o) { return Object.assign({ germs: 0, wbc: 0, eat: 0, swell: 0, spill: 0, pus: 0, drain: 0, close: 0 }, o); };
  var W = { hr: 76, sbp: 126, dbp: 76, rr: 14, lac: 1.0, uo: 70 }, V1 = { hr: 108, sbp: 108, dbp: 60, rr: 24, lac: 2.4, uo: 40 }, V2 = { hr: 128, sbp: 82, dbp: 42, rr: 30, lac: 4.8, uo: 15 };
  var ramp = function (a, b, t0, t1) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = { keys: [[t0, a[k]], [t1, b[k]]] }; }); return o; };
  var CB = { relativeTo: 'body.center', pos: [[-2.0, 1.6, 20], [-0.4, 1.4, 17.5]], look: [[0.2, 1.4, 0], [0.2, 1.4, 0]], fov: 44, portrait: { pos: [[-1.0, 1.0, 25], [-0.2, 0.9, 22.5]], look: [[0, 0.4, 0], [0, 0.4, 0]], fov: 48 } };
  var CS = { relativeTo: 'skin.center', pos: [[-3.4, 3.4, 17], [0.8, 2.4, 14.5]], look: [[0, -0.2, 0], [0.1, -0.3, 0]], fov: 44, portrait: { pos: [[-1.6, 3.2, 21], [0.6, 2.4, 18]], look: [[0, -1.2, 0], [0.1, -1.3, 0]], fov: 48 } };

  var data = {
    id: 'sepsis', title: 'One small germ, the whole body', kicker: 'Sepsis',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.', timeScale: 1,
    narrator: { lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1, blurb: 'Narrated (device voice) · about 2½ minutes · captions on', blurbAudio: 'Male narrator · about 2½ minutes · captions on', audio: { enabled: true, base: '../../assets/audio/sepsis/', ext: 'mp3' } },
    actors: {
      body: { type: 'sepBody', position: [0, 0, 0] }, dustB: { type: 'dust', position: [0, 0, 0], size: 40, count: 120, color: '#9ab8ff', seed: 5 },
      skin: { type: 'sepSkin', position: [300, 0, 0] }, dustS: { type: 'dust', position: [300, 0, 4], size: 30, count: 50, color: '#ffe0c0', seed: 7 },
      cap: { type: 'sepCap', position: [600, 0, 0] },
      cell: { type: 'sepCell', position: [900, 0, 0] }, dustC: { type: 'dust', position: [900, 0, 0], size: 36, count: 70, color: '#ffc8a0', seed: 9 },
      kit: { type: 'sepKit', position: [1200, 0, 0] }, dustK: { type: 'dust', position: [1200, 0, 0], size: 40, count: 70, color: '#a8d0ff', seed: 12 }
    },
    env: BODY,
    hud: {
      title: 'Monitor', ecgHeight: 30, init: W,
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. It races to keep blood moving. A beta-blocker or old age can hide this.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff6a6a', help: 'Blood pressure falls late. A normal pressure does not rule out sepsis.' },
        { key: 'rr', label: 'RR', unit: '/min', color: '#7fd4ff', hot: [10, 21], help: 'Breaths per minute. Fast breathing is often one of the first signs. Count it yourself.' },
        { key: 'lac', label: 'Lactate', unit: 'mmol/L', digits: 1, color: '#d4ff3a', hot: [null, 2], help: 'Over 2 is high. It means stress in the cells, most often poor blood flow. Other causes exist: the liver, seizures, epinephrine, metformin.' },
        { key: 'uo', label: 'Urine', unit: 'mL/h', color: '#ffe08a', hot: [37, null], help: 'Under 0.5 mL per kg per hour is low. For this man of 75 kg: under about 38 mL an hour.' }
      ]
    },
    scenes: [
      { id: 'hook', title: 'A cut from the garden', duration: 12, still: 9,
        narration: 'A few days ago, this man cut his hand in the garden. A small thing. Now he is fighting for his life. How can one small germ hurt the whole body?',
        caption: [{ at: 0, text: 'A few days ago he *cut his hand* in the garden.' }, { at: 5.9, text: 'Now he is *fighting for his life*.' }, { at: 8.4, text: 'How can one small germ hurt *the whole body?*' }],
        labels: [{ at: 'body.hand', text: 'The cut', tone: 'bad', from: 1 }], hudShow: ['hr', 'bp', 'rr'], camera: CB, env: BODY,
        actors: only({ body: B({ hand: { keys: [[0.4, 0], [1.6, 1]] } }), dustB: 1 }), vitals: W },
      { id: 'door', title: 'An open door', duration: 13, cut: true, still: 9,
        narration: 'Skin is a wall. A cut is an open door. Germs slip in, and they multiply fast. The lungs, the bladder, or an I V line can be the door, too.',
        caption: [{ at: 0, text: 'Skin is *a wall*. A cut is *an open door*.' }, { at: 4.6, text: 'Germs slip in and *multiply fast*.' }, { at: 8.2, text: 'Lungs, bladder or an IV line can be *the door, too*.' }],
        labels: [{ at: 'skin.cut', text: 'Open door', tone: 'warn', from: 2.2, to: 4.6 }, { at: 'skin.germs', text: 'Germs', tone: 'bad', from: 6 }], hudShow: ['hr', 'bp', 'rr'], camera: CS, env: SKIN,
        actors: only({ skin: S({ germs: { keys: [[4.2, 0], [9, 1]] } }), dustS: 1 }), vitals: W },
      { id: 'answer', title: 'The defenders', duration: 14.4, cut: true, still: 8.6,
        narration: 'White cells leave the blood, crawl to the germs, and eat them. The skin turns red, warm, and swollen. That is a good fight, in one place. Most of the time, we win.',
        caption: [{ at: 0, text: '*White cells* leave the blood and *eat the germs*.' }, { at: 4.6, text: 'Red, warm, swollen: *a good fight*, in one place.' }, { at: 11.5, text: 'Most of the time, *we win*.' }],
        labels: [{ at: 'skin.vessel', text: 'Small vessel', tone: 'info', from: 0.6, to: 4.2 }, { at: 'skin.wbc', text: 'White cells', tone: 'good', from: 2.8 }], hudShow: ['hr', 'bp', 'rr'], camera: CS, env: SKIN,
        actors: only({ skin: S({ germs: 1, wbc: { keys: [[0.4, 0.1], [4.4, 1]] }, eat: { keys: [[3.4, 0], [12, 0.85]] }, swell: { keys: [[4.4, 0], [8, 1]] } }), dustS: 1 }), vitals: ramp(W, { hr: 84, sbp: 124, dbp: 74, rr: 16, lac: 1.0, uo: 68 }, 3, 10) },
      { id: 'alarm', title: 'The alarm spreads', duration: 16, cut: true, still: 12.5,
        narration: 'But this time, the alarm gets into the blood, and it reaches every organ. He breathes fast. His heart races. He gets confused. The germ is not in his brain. It is the alarm.',
        caption: [{ at: 0, text: 'This time the alarm *gets into the blood*.' }, { at: 3.2, text: 'It reaches *every organ*.' }, { at: 5.5, text: 'He *breathes fast*. His heart *races*. He gets *confused*.' }, { at: 11.5, text: 'The germ is not in his brain. *It is the alarm.*' }],
        labels: [{ at: 'body.hand', text: 'It starts here', tone: 'bad', from: 0.6, to: 4.6 }, { at: 'body.blood', text: 'Alarm in the blood', tone: 'warn', from: 4.8 }], hudShow: ['hr', 'bp', 'rr', 'lac'], camera: CB, env: mood(BODY, { alarm: { keys: [[4, 0], [8, 0.35]] } }),
        actors: only({ body: B({ hand: 1, alarm: { keys: [[0.6, 0], [3, 0.32], [8, 1]] }, bf: { keys: [[9, 0], [11, 0.35]] } }), dustB: 1 }), vitals: ramp(W, V1, 3, 11) },
      { id: 'leak', title: 'Inside a tiny vessel', duration: 12.4, cut: true, still: 11.4,
        narration: 'Now we are inside a tiny vessel, far from his hand. The wall cells let go of each other, and water leaks out. Then tiny clots form a net, and block the way.',
        caption: [{ at: 0, text: 'Inside a tiny vessel, *far from his hand*.' }, { at: 4.1, text: 'The wall cells *let go of each other*. Water *leaks out*.' }, { at: 8.1, text: '*Tiny clots* form a net and *block the way*.' }],
        chips: [{ text: 'Clots can lead to bleeding', tone: 'bad', at: 8.6, help: 'Clots everywhere use up platelets and clotting factors. Then the patient can bleed: that is DIC. Watch platelets, oozing IV sites and dark fingers.' }],
        labels: [{ at: 'cap.gap', text: 'Gap: water leaks out', tone: 'warn', from: 5.6, to: 8.2 }, { at: 'cap.clot', text: 'Net of clots', tone: 'bad', from: 9.4 }], hudShow: ['hr', 'bp', 'rr', 'lac'],
        camera: { relativeTo: 'cap.center', pos: [[-6.6, 0.4, 0.4], [0.6, 0.2, 0.2]], look: [[6, 0, 0], [12, 0, 0]], fov: 62, portrait: { pos: [[-6.6, 0.4, 0.4], [-0.6, 0.2, 0.2]], look: [[6, -0.6, 0], [12, -0.8, 0]], fov: 68 } }, env: CAP,
        actors: only({ cap: { flow: 1, leak: { keys: [[3.8, 0], [7.4, 1]] }, clot: { keys: [[8, 0], [11.6, 1]] } } }), vitals: ramp(V1, { hr: 118, sbp: 94, dbp: 50, rr: 27, lac: 3.4, uo: 26 }, 3, 13) },
      { id: 'cells', title: 'Cells lose power', duration: 13, cut: true, still: 11,
        narration: 'Less oxygen arrives. And the power plants in the cell are sick, so they cannot use it well. The cell switches to emergency power. Lactate climbs.',
        caption: [{ at: 0, text: '*Less oxygen* arrives.' }, { at: 2.9, text: 'The cell\'s power plants are sick: they *cannot use it well*.' }, { at: 7.3, text: 'The cell switches to *emergency power*. *Lactate climbs.*' }],
        labels: [{ at: 'cell.o2', text: 'Oxygen', tone: 'info', from: 0.6, to: 6.8 }, { at: 'cell.plant', text: 'Power plants', tone: 'warn', from: 2.8 }, { at: 'cell.lac', text: 'Lactate', tone: 'bad', from: 9.4 }], hudShow: ['hr', 'bp', 'rr', 'lac'],
        camera: { relativeTo: 'cell.center', pos: [[-3, 1.8, 17], [0.8, 1, 15]], look: [[0, -0.6, 0], [0.4, -0.6, 0]], fov: 44, portrait: { pos: [[-2, 1.6, 27], [0.6, 1, 24]], look: [[0, -1.8, 0], [0.3, -1.8, 0]], fov: 48 } }, env: CELL,
        actors: only({ cell: { o2: { keys: [[0, 1], [3.4, 0.45]] }, use: { keys: [[2.4, 1], [8, 0.08]] }, lac: { keys: [[8, 0], [11.4, 1]] } }, dustC: 1 }), vitals: ramp({ hr: 118, sbp: 94, dbp: 50, rr: 27, lac: 3.4, uo: 26 }, { hr: 124, sbp: 86, dbp: 44, rr: 29, lac: 4.4, uo: 20 }, 2, 12) },
      { id: 'organs', title: 'One by one', duration: 15, cut: true, still: 11.6,
        narration: 'Now the organs fail, one by one. The kidneys stop making urine. The lungs fill with water. The mind goes dark. This is sepsis: the body\'s own answer hurts the body.',
        caption: [{ at: 0, text: 'Now the organs fail, *one by one*.' }, { at: 3.4, text: '*Kidneys:* almost no urine. *Lungs:* full of water. *Brain:* dark.' }, { at: 10, text: 'This is *sepsis*: the body\'s own answer *hurts the body*.' }],
        labels: [{ at: 'body.kidneyL', text: 'Kidneys', tone: 'bad', from: 3.6 }, { at: 'body.lungL', text: 'Lungs', tone: 'bad', from: 6 }, { at: 'body.brainTop', text: 'Brain', tone: 'bad', from: 8.2 }], hudShow: ['hr', 'bp', 'rr', 'lac', 'uo'], camera: CB, env: mood(BODY, { bg: '#0a0408', fogColor: '#0a0408', alarm: { keys: [[0, 0.2], [8, 0.5]] } }),
        actors: only({ body: B({ hand: 1, alarm: 0.75, kf: { keys: [[3.4, 0], [5, 1]] }, lf: { keys: [[5.8, 0], [7.4, 1]] }, bf: { keys: [[8, 0.35], [9.6, 1]] } }), dustB: 1 }), vitals: ramp({ hr: 124, sbp: 86, dbp: 44, rr: 29, lac: 4.4, uo: 20 }, V2, 1, 8) },
      { id: 'nurse', title: 'The nurse catches it', duration: 18, cut: true, still: 16.5,
        narration: 'Then a nurse adds it up: fast breathing, new confusion, a red hand. She calls. Blood cultures first. Then the antibiotic, right away. Fluid to fill the tank. And a pressor, to hold the pressure.',
        caption: [{ at: 0, text: 'A nurse adds it up: *fast breathing, new confusion, a red hand*.' }, { at: 5.6, text: '*She calls.* Blood cultures first.' }, { at: 9.6, text: 'Then *the antibiotic, right away*.' }, { at: 12.4, text: '*Fluid* fills the tank. A *pressor* holds the pressure.' }],
        chips: [{ text: 'Hard stick? Don\'t wait', tone: 'warn', at: 8, help: 'Cultures come first if they are quick. If they are not, the antibiotic goes first. With shock, or when sepsis is likely: within 1 hour.' }],
        labels: [{ at: 'kit.cult', text: '1', tone: 'info', from: 7.6 }, { at: 'kit.abx', text: '2', tone: 'good', from: 10.4 }, { at: 'kit.fluid', text: '3', tone: 'info', from: 13 }, { at: 'kit.press', text: '4', tone: 'warn', from: 15.2 }], hudShow: ['hr', 'bp', 'rr', 'lac', 'uo'],
        camera: { relativeTo: 'kit.center', pos: [[-3.4, 1.4, 23], [0.8, 0.6, 21]], look: [[0, -0.2, 0], [0, -0.3, 0]], fov: 44, portrait: { pos: [[-1.4, 1.4, 36], [0.8, 0.8, 33]], look: [[0.4, 0.9, 0], [0.4, 0.9, 0]], fov: 48 } }, env: KIT,
        actors: only({ kit: { cult: { keys: [[6.6, 0], [9, 1]] }, abx: { keys: [[9.6, 0], [11.4, 1]] }, fluid: { keys: [[12.4, 0], [14, 1]] }, press: { keys: [[14.6, 0], [16, 1]] } }, dustK: 1 }), vitals: ramp(V2, { hr: 112, sbp: 102, dbp: 58, rr: 26, lac: 4.0, uo: 24 }, 13, 17.5) },
      { id: 'source', title: 'Empty the source', duration: 16.6, cut: true, still: 7.4,
        narration: 'But in his hand, there is still a pocket of pus. Drugs hardly get in. A surgeon opens it, and washes it out. Then the wound can close. Always ask: where does it come from, and is it out?',
        caption: [{ at: 0, text: 'In his hand there is still *a pocket of pus*.' }, { at: 6, text: 'A surgeon *opens it* and washes it out.' }, { at: 9.5, text: 'Then the wound *can close*.' }, { at: 11.7, text: 'Always ask: *where does it come from? Is it out?*' }],
        labels: [{ at: 'skin.pocket', text: 'Pus: drugs hardly get in', tone: 'bad', from: 0.8, to: 6 }, { at: 'skin.cut', text: 'Open and clean', tone: 'good', from: 7.4 }], hudShow: ['hr', 'bp', 'rr', 'lac', 'uo'], camera: CS, env: SKIN,
        actors: only({ skin: S({ germs: 1, wbc: 0.5, pus: 1, eat: { keys: [[6.4, 0.4], [10, 1]] }, swell: { keys: [[8, 1], [14, 0.15]] }, drain: { keys: [[6, 0], [9.8, 1]] }, close: { keys: [[9.8, 0], [14, 1]] } }), dustS: 1 }), vitals: ramp({ hr: 112, sbp: 102, dbp: 58, rr: 26, lac: 4.0, uo: 24 }, { hr: 104, sbp: 106, dbp: 60, rr: 22, lac: 2.6, uo: 40 }, 7, 16) },
      { id: 'repair', title: 'The slow way back', duration: 14.5, cut: true, still: 10,
        narration: 'The alarm goes quiet. The organs wake up. But healing takes weeks or months. Weak legs, bad sleep, and foggy thinking are common. Tell him, and his family.',
        caption: [{ at: 0, text: 'The alarm *goes quiet*. The organs *wake up*.' }, { at: 4.7, text: 'Healing takes *weeks or months*.' }, { at: 7.4, text: '*Weak legs, bad sleep, foggy thinking* are common. Tell him and his family.' }],
        labels: [{ at: 'body.kidneyL', text: 'Urine is back', tone: 'good', from: 5 }, { at: 'body.brainTop', text: 'Clearer', tone: 'good', from: 6.4 }], hudShow: ['hr', 'bp', 'rr', 'lac', 'uo'], camera: CB, env: BODY,
        actors: only({ body: B({ hand: { keys: [[0, 0.5], [5, 0.12]] }, alarm: { keys: [[0, 0.6], [4, 0]] }, kf: { keys: [[2.5, 1], [6, 0]] }, lf: { keys: [[3, 0.9], [7, 0]] }, bf: { keys: [[4, 1], [7.5, 0]] }, fix: { keys: [[6, 0], [9, 1]] } }), dustB: 1 }), vitals: ramp({ hr: 104, sbp: 106, dbp: 60, rr: 22, lac: 2.6, uo: 40 }, { hr: 78, sbp: 122, dbp: 74, rr: 14, lac: 1.0, uo: 70 }, 2, 12) },
      { id: 'end', title: 'Takeaways', duration: 10, cut: true, hold: true,
        narration: 'Remember: infection, plus an organ in trouble, is sepsis. Call early. And find the source.',
        hudShow: ['hr', 'bp', 'rr', 'lac', 'uo'], camera: { relativeTo: 'body.center', orbit: { radius: 21, from: -0.2, speed: 0.03, height: 1 }, look: [[0, 0.6, 0]], fov: 46 }, env: BODY,
        actors: only({ body: B({ venous: 0.9, fix: 0.6 }), dustB: 1 }), vitals: { hr: 78, sbp: 122, dbp: 74, rr: 14, lac: 1.0, uo: 70 },
        endCard: { title: 'At the bedside', items: ['*Infection + an organ in trouble* = sepsis.', '*Count the breaths. Ask him a question.* These two change early.', 'Shock, or sepsis is likely: *antibiotic within 1 hour*. Cultures first if quick.', 'Fluid in steps, look after each one. *Pressor early.*', '*Find the source and get it out.*'],
          links: [{ text: 'Back to the Sepsis lesson →', href: 'sepsis.html', target: '_top' }] } }
    ]
  };
  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.sepsis = data;
})();
