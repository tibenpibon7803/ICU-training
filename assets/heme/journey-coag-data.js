/*
 * Coagulopathies: "Clotting and bleeding at once" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/heme/journey-actors-coag.js).
 * Teaching pictures, not to scale. Same two fictional patients and the same numbers as the lesson (modules/hematology/coagulopathies.html,
 * table in assets/heme/coag-data.js):
 *   Ms. C, 47 (she / her), septic shock from a kidney infection, then DIC.
 *     arrival: HR 126, BP 84/46, platelets 142, INR 1.3, fibrinogen 310.  6 h: HR 118, BP 92/50, platelets 41, INR 1.9, fibrinogen 88.
 *     48 h: HR 88, BP 116/64, platelets 84, INR 1.3, fibrinogen 240. Values between those points are drawn, not measured.
 *   Mr. H, 63 (he / him), day 7 of heparin after hip surgery: platelets 236 on day 1, 98 on day 7; HR 104, BP 128/74; leg vein clot. INR 1.1, fibrinogen 390.
 * Scene 2 (normal repair) shows a healthy example with mid-normal values.
 * Narration spelling: "phybrin", "phybrinogen" and "arr-gattroban" are written the way the synthetic voice has to say them; captions
 * use the real spelling. "D I C", "H I T" and "P F four" are read letter by letter.
 * Sources (also in the lesson): Iba 2025 (ISTH DIC definition and score), Wada 2013 (DIC treatment guidance), Cuker 2018 (ASH HIT guideline).
 */
(function () {
  'use strict';

  var VES = { bg: '#0d0408', fogColor: '#0d0408', fog: 0.010, head: 0.5, key: 1.7, rim: 1.0, hemi: 0.6, bloom: 0.4, bloomThreshold: 0.78, exposure: 1.0, alarm: 0, flash: 0 };
  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.007, head: 0.35, key: 1.7, rim: 2.2, hemi: 0.5, bloom: 0.5, bloomThreshold: 0.7, exposure: 1.05, alarm: 0, flash: 0 };
  var ALL = ['body', 'dustB', 'ves', 'bag', 'dustV'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) {
    var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); });
    return o;
  };
  var V0 = { speed: 5, cells: 0.6, plt: 0.7, act: 0, tear: 0, leak: 0, plug: 0, mesh: 0, clots: 0, fac: 0, germ: 0, cut: 0, dd: 0, hep: 0, pf4: 0, ab: 0, cx: 0, big: 0, arg: 0 };
  var V = function (o) { return Object.assign({}, V0, o); };
  var B = function (o) { return Object.assign({ bleed: 0, clot: 0, leg: 0, venous: 0.5 }, o); };
  var C0 = { hr: 126, sbp: 84, dbp: 46, plt: 142, inr: 1.3, fib: 310 }, C6 = { hr: 118, sbp: 92, dbp: 50, plt: 41, inr: 1.9, fib: 88 }, C48 = { hr: 88, sbp: 116, dbp: 64, plt: 84, inr: 1.3, fib: 240 };
  var H1 = { hr: 104, sbp: 128, dbp: 74, plt: 236, inr: 1.1, fib: 390 }, H7 = { hr: 104, sbp: 128, dbp: 74, plt: 98, inr: 1.1, fib: 390 };
  var K = function (v, o) { return Object.assign({}, v, o); };
  var CAM = { relativeTo: 'ves.center', pos: [[-1.5, 0.4, 15.5], [0.4, 0, 14]], look: [[0.6, -0.5, 0], [0.7, -0.6, 0]], fov: 46,
    portrait: { pos: [[-1, 0.2, 19], [0.2, 0, 18]], look: [[0, -1.2, 0], [0, -1.4, 0]], fov: 48 } };
  var CB = { relativeTo: 'body.center', pos: [[-1, 0, 31.5], [-0.6, -1, 29.5]], look: [[0.4, -3.3, 0], [0.4, -3.2, 0]], fov: 46,
    portrait: { pos: [[-0.6, 1.5, 31], [-0.4, 0.6, 28.5]], look: [[0, -2.2, 0], [0, -2.0, 0]], fov: 52 } };

  var data = {
    id: 'coag',
    title: 'Clotting and bleeding at once',
    kicker: 'DIC and HIT',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/coag/', ext: 'mp3' }
    },

    actors: {
      body: { type: 'coagBody', position: [0, 0, 0] },
      dustB: { type: 'dust', position: [0, 0, 0], size: 40, count: 140, color: '#9ab8ff', seed: 5 },
      ves: { type: 'coagVessel', position: [300, 0, 0], radius: 2.6 },
      bag: { type: 'coagBag', position: [300, 0, 0] },
      dustV: { type: 'dust', position: [300, 0, 0], size: 40, count: 90, color: '#ffb0a0', seed: 7 }
    },

    env: BODY,

    hud: {
      title: 'Labs + vitals',
      ecgHeight: 26,
      init: C0,
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Fast from sepsis, bleeding, or a clot. In DIC, treat the cause and watch the trend.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', color: '#ff6a6a', calc: 'bp', help: 'Blood pressure. In septic DIC, low pressure and small clots starve the organs together.' },
        { key: 'plt', label: 'Platelets', unit: 'K', color: '#ffd166', hot: [100, null], help: 'Normal is about 150 to 400 (× 10³/µL). In DIC they are used up. In HIT they are switched on by an antibody, and cleared.' },
        { key: 'fib', label: 'Fibrinogen', unit: 'mg/dL', color: '#ffe8b0', hot: [150, null], help: 'The raw material of the net. Normal is about 200 to 400 mg/dL. In sepsis it is often high at first, so a falling number matters even if it is still "normal".' },
        { key: 'inr', label: 'INR', unit: '', color: '#c9a8ff', digits: 1, hot: [null, 1.5], help: 'Goes up when clotting factors are used up. A high INR in DIC does NOT protect from clots.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'How can both be true?', duration: 9.6, still: 8.6, narration: 'This woman has a severe infection. She is bleeding, and she is clotting, at the same time. How can both be true?',
        caption: [
          { at: 0, text: 'Ms. C, 47: a *severe infection*.' },
          { at: 3.1, text: 'She is *bleeding* and *clotting* at the same time.' },
          { at: 7.2, text: 'How can *both* be true?' }
        ],
        labels: [
          { at: 'body.iv', text: 'Bleeding', tone: 'bad', from: 3.3 },
          { at: 'body.fingers', text: 'Clotting', tone: 'warn', from: 4.8 }
        ],
        hudShow: ['hr', 'bp'],
        camera: CB,
        env: BODY,
        actors: only({ body: B({ bleed: { keys: [[2.6, 0], [4, 1]] }, clot: { keys: [[4.2, 0], [6, 1]] } }), dustB: 1 }),
        vitals: C6
      },
      {
        id: 'normal', title: 'A normal repair', duration: 22.6, cut: true, still: 11.8, narration: [
          { at: 0, text: 'Start with a normal repair. The vessel tears. Platelets stick to the hole and pile up. Then clotting factors weave a net called phybrin, and the net holds the plug.' },
          { at: 12.6, text: 'Once the wall heals, plasmin cuts the net into pieces, and the blood washes them away. One small clot, in the right place, for a short time.' }
        ],
        caption: [
          { at: 0, text: 'Start with a *normal repair*.' },
          { at: 2.7, text: 'The vessel *tears*.' },
          { at: 4.7, text: '*Platelets* stick to the hole and pile up.' },
          { at: 7.5, text: '*Clotting factors* weave *fibrin*: a net that holds the plug.' },
          { at: 12.7, text: 'Healed? *Plasmin* cuts the net. The blood washes it away.' },
          { at: 18.5, text: '*One small clot*, right place, short time.' }
        ],
        chips: [
          { text: 'D = D-dimer', tone: 'info', at: 14.6, help: 'D-dimer is a piece of cut fibrin. A high D-dimer says: a lot of clot is being made AND broken down. It does not say where, or why.' }
        ],
        labels: [
          { at: 'ves.tear', text: 'Tear', tone: 'bad', from: 2.8, to: 5 },
          { at: 'ves.plug', text: 'Platelet plug', tone: 'warn', from: 5.4, to: 8 },
          { at: 'ves.plug', text: 'Fibrin net', tone: 'good', from: 8.6, to: 13 },
          { at: 'ves.plug', text: 'Plasmin cuts', tone: 'info', from: 13.4, to: 19 }
        ],
        hudShow: ['plt', 'fib', 'inr'],
        camera: CAM,
        env: VES,
        actors: only({ ves: V({ tear: { keys: [[2.4, 0], [3.2, 1], [16, 1], [19.5, 0]] }, leak: { keys: [[2.8, 0], [3.6, 1], [5.4, 0.8], [9, 0]] }, plug: { keys: [[4.6, 0], [8, 1], [15, 1], [18.5, 0]] }, fac: { keys: [[7, 0], [8.2, 0.7], [12, 0.6], [14, 0.1]] }, mesh: { keys: [[7.8, 0], [11.5, 1], [13.8, 1], [17.2, 0]] }, cut: { keys: [[12.9, 0], [13.6, 1], [17.5, 1], [18.6, 0]] }, dd: { keys: [[14, 0], [16.5, 0.6], [22, 0.1]] } }), dustV: 1 }),
        vitals: { hr: 74, sbp: 118, dbp: 72, plt: 250, inr: 1.0, fib: 300 } // a healthy example (mid-normal values)
      },
      {
        id: 'switch', title: 'Sepsis flips the switch', duration: 11.4, cut: true, narration: 'Now, sepsis. Germs and damaged vessel walls switch clotting on everywhere, even where nothing is torn. Small clots fill small vessels.',
        caption: [
          { at: 0, text: 'Now: *sepsis*.' },
          { at: 2.2, text: 'Germs + damaged walls switch clotting on *everywhere*.' },
          { at: 8.3, text: '*Small clots* fill small vessels.' }
        ],
        chips: [
          { text: 'Other triggers', tone: 'warn', at: 5, help: 'Major trauma or burns, some cancers (acute promyelocytic leukemia above all), pregnancy emergencies (abruption, amniotic fluid embolism), severe pancreatitis, heat stroke, snake bite, a severe transfusion reaction. DIC is always caused by something else.' }
        ],
        labels: [
          { at: 'ves.blood', text: 'Germs', tone: 'bad', from: 2, to: 7 },
          { at: 'ves.clot', text: 'Clot, no tear', tone: 'warn', from: 6 },
          { at: 'ves.clot2', text: 'Another one', tone: 'warn', from: 8.6, portrait: false }
        ],
        hudShow: ['hr', 'bp', 'plt', 'fib'],
        camera: CAM,
        env: { bg: '#12040a', fogColor: '#12040a', fog: 0.010, head: 0.5, key: 1.7, rim: 1.0, hemi: 0.6, bloom: 0.4, bloomThreshold: 0.78, exposure: 1.0, alarm: 0.25, flash: 0 },
        actors: only({ ves: V({ germ: { keys: [[0.4, 0], [2, 1]] }, fac: { keys: [[2.4, 0.2], [5, 1]] }, act: { keys: [[2.4, 0], [6, 0.7]] }, clots: { keys: [[3.6, 0], [11, 1]] }, speed: { keys: [[3.6, 5], [11, 2.4]] } }), dustV: 1 }),
        vitals: C0
      },
      {
        id: 'organs', title: 'Tissue starves', duration: 9.8, cut: true, narration: 'Those clots starve the tissue. Her toes and fingertips turn dark. Her kidneys slow down. Her mind gets foggy.',
        caption: [
          { at: 0, text: 'Those clots *starve the tissue*.' },
          { at: 2.5, text: '*Toes and fingertips* turn dark.' },
          { at: 5.4, text: '*Kidneys* slow down.' },
          { at: 7.5, text: 'Her *mind gets foggy*.' }
        ],
        labels: [
          { at: 'body.toes', text: 'Dark toes', tone: 'bad', from: 2.6 },
          { at: 'body.fingers', text: 'Fingertips', tone: 'bad', from: 3.4 },
          { at: 'body.kidney', text: 'Low urine', tone: 'warn', from: 5.5 }
        ],
        hudShow: ['hr', 'bp', 'plt', 'fib'],
        camera: CB,
        env: BODY,
        actors: only({ body: B({ clot: { keys: [[0, 0.2], [6.5, 1]] } }), dustB: 1 }),
        vitals: { hr: 122, sbp: 88, dbp: 48, inr: { keys: [[0, 1.3], [9, 1.6]] }, plt: { keys: [[0, 142], [9, 90]] }, fib: { keys: [[0, 310], [9, 190]] } }
      },
      {
        id: 'used', title: 'All used up', duration: 10.6, cut: true, narration: 'Every clot uses up platelets, clotting factors, and phybrinogen. Soon, there is almost nothing left. And plasmin keeps cutting.',
        caption: [
          { at: 0, text: 'Every clot *uses up* platelets, factors and fibrinogen.' },
          { at: 4.9, text: 'Soon, *almost nothing is left*.' },
          { at: 8.0, text: 'And *plasmin keeps cutting*.' }
        ],
        chips: [
          { text: 'Watch the trend', tone: 'info', at: 5.4, help: 'Platelets and fibrinogen falling, INR and D-dimer rising: that pattern is DIC. One number alone is not. Repeat the labs, usually every 6 to 8 hours or as ordered.' }
        ],
        labels: [
          { at: 'ves.clot', text: 'Platelets trapped here', tone: 'warn', from: 0.8, to: 5 },
          { at: 'ves.blood', text: 'Few left in the blood', tone: 'bad', from: 5 }
        ],
        hudShow: ['plt', 'fib', 'inr'],
        camera: CAM,
        env: VES,
        actors: only({ ves: V({ clots: 1, act: 0.6, speed: 2.4, plt: { keys: [[0.4, 0.6], [6, 0.06]] }, fac: { keys: [[0.4, 0.9], [6, 0.08]] }, cut: { keys: [[7.6, 0], [8.4, 1]] }, dd: { keys: [[4, 0.3], [9.5, 1]] } }), dustV: 1 }),
        vitals: { hr: 120, sbp: 90, dbp: 49, plt: { keys: [[0.4, 90], [6.5, 41]] }, fib: { keys: [[0.4, 190], [6.5, 88]] }, inr: { keys: [[0.4, 1.6], [6.5, 1.9]] } }
      },
      {
        id: 'bleed', title: 'Now she bleeds: DIC', duration: 14.2, cut: true, still: 13, narration: 'So now she bleeds: from her IV sites, her gums, and her bladder. This is D I C. Treat the cause first. Give blood products if she bleeds, or before a procedure.',
        caption: [
          { at: 0, text: 'So now she *bleeds*: IV sites, gums, bladder.' },
          { at: 5.6, text: 'This is *DIC*.' },
          { at: 7.8, text: '*Treat the cause first.*' },
          { at: 10.0, text: 'Products *if she bleeds*, or *before a procedure*.' }
        ],
        chips: [
          { text: 'Not for the number alone', tone: 'warn', at: 10.6, help: 'If she is not bleeding and has no procedure planned, low labs alone usually do not need products. Follow the order. Thresholds are in the lesson.' }
        ],
        labels: [
          { at: 'body.iv', text: 'IV site', tone: 'bad', from: 1 },
          { at: 'body.gums', text: 'Gums', tone: 'bad', from: 2.6 },
          { at: 'body.urine', text: 'Urine', tone: 'bad', from: 3.8 }
        ],
        hudShow: ['hr', 'bp', 'plt', 'fib', 'inr'],
        camera: CB,
        env: BODY,
        actors: only({ body: B({ clot: 0.9, bleed: { keys: [[0.2, 0], [3, 1]] } }), dustB: 1 }),
        vitals: C6
      },
      {
        id: 'hit', title: 'HIT: the wrong target', duration: 12.7, cut: true, still: 12, narration: 'Now a different patient, on heparin. Heparin joins a platelet protein called P F four. In some people, antibodies grab the pair, and switch the platelets on.',
        caption: [
          { at: 0, text: 'A different patient: Mr. H, 63, *on heparin*.' },
          { at: 3.2, text: '*Heparin* joins a platelet protein, *PF4*.' },
          { at: 7.3, text: 'In some people, *antibodies* grab the pair and *switch platelets on*.' }
        ],
        chips: [
          { text: 'Day 5 to 10', tone: 'warn', at: 8.6, help: 'The antibodies usually need 5 to 10 days of heparin. If he had heparin in the last month or so, they may already be there: the platelets can fall within a day.' }
        ],
        labels: [
          { at: 'ves.blood', text: 'Heparin + PF4', tone: 'info', from: 3.6, to: 7.6 },
          { at: 'ves.blood', text: '+ antibody', tone: 'bad', from: 7.8 }
        ],
        hudShow: ['hr', 'bp', 'plt'],
        camera: CAM,
        env: VES,
        actors: only({ ves: V({ plt: 0.8, hep: { keys: [[0.4, 0], [2, 1], [7, 0.8], [11, 0.2]] }, pf4: { keys: [[2.8, 0], [4.4, 1], [7.5, 0.8], [11, 0.1]] }, ab: { keys: [[7, 0], [8.4, 1], [12, 0.2]] }, cx: { keys: [[8, 0], [11.5, 1]] }, act: { keys: [[9.4, 0], [12.5, 0.9]] }, speed: 3 }), dustV: 1 }),
        vitals: H1
      },
      {
        id: 'hitclot', title: 'HIT: he clots', duration: 13.3, cut: true, still: 12.5, narration: 'His platelet count drops by more than half. You would expect bleeding. Instead, he clots. A clot blocks a vein in his leg. This is H I T.',
        caption: [
          { at: 0, text: 'Platelets drop by *more than half*: 236 → 98.' },
          { at: 3.5, text: 'You would expect *bleeding*.' },
          { at: 5.6, text: 'Instead, he *clots*.' },
          { at: 8.1, text: 'A clot *blocks a vein in his leg*.' },
          { at: 10.9, text: 'This is *HIT*: heparin-induced thrombocytopenia.' }
        ],
        chips: [
          { text: 'Why not give platelets?', tone: 'bad', at: 6.4, help: 'He is short of platelets because they are being switched on and used in clots. More platelets can mean more fuel, so they are kept for serious bleeding or a high-risk procedure.' }
        ],
        labels: [
          { at: 'ves.big', text: 'Vein blocked', tone: 'bad', from: 8 }
        ],
        hudShow: ['hr', 'bp', 'plt'],
        camera: CAM,
        env: VES,
        actors: only({ ves: V({ act: 1, cx: { keys: [[0, 0.8], [8, 0.4]] }, plt: { keys: [[0, 0.8], [5, 0.3]] }, big: { keys: [[5, 0], [9, 1]] }, speed: { keys: [[5, 3], [9.5, 0.12]] }, cells: 0.75 }), dustV: 1 }),
        vitals: K(H7, { plt: { keys: [[0, 236], [3.4, 98]] } })
      },
      {
        id: 'stop', title: 'Stop ALL heparin', duration: 13.4, cut: true, still: 13, narration: 'Stop all heparin: the drip, the flushes, the coated lines. Then start a different blood thinner, such as arr-gattroban. And no warfarin until his platelets recover.',
        caption: [
          { at: 0, text: '*Stop ALL heparin*: drip, flushes, coated lines.' },
          { at: 5.4, text: 'Start a *different* blood thinner, such as *argatroban*.' },
          { at: 9.6, text: '*No warfarin* until his platelets recover.' }
        ],
        chips: [
          { text: 'Stopping is not enough', tone: 'bad', at: 6, help: 'The antibodies stay for weeks, so the clot risk stays high after heparin is stopped. He needs a full-dose non-heparin blood thinner, per order.' },
          { text: 'Why no warfarin yet?', tone: 'warn', at: 10, help: 'Early warfarin drops protein C (a natural clot blocker) first. In active HIT that can cost a limb. Wait until platelets are stable, usually at least 150.' }
        ],
        labels: [
          { at: 'bag.hep', text: 'Stop', tone: 'bad', from: 0.6 },
          { at: 'bag.arg', text: 'Start', tone: 'good', from: 5.6, portrait: false },
          { at: 'ves.big', text: 'Flow returns', tone: 'good', from: 10.5, portrait: false }
        ],
        hudShow: ['plt'],
        camera: { relativeTo: 'ves.center', pos: [[-1.5, 3.4, 20], [0.2, 3.0, 19.5]], look: [[0.8, 3.0, 0], [0.8, 2.9, 0]], fov: 46,
          portrait: { pos: [[-0.8, 4.0, 24], [0, 3.8, 23.5]], look: [[0, 2.6, 0], [0, 2.5, 0]], fov: 50 } },
        env: VES,
        actors: only({ ves: V({ act: { keys: [[1, 0.9], [9, 0]] }, cx: { keys: [[1, 0.5], [6, 0]] }, plt: { keys: [[7, 0.3], [13, 0.5]] }, arg: { keys: [[5.6, 0], [7, 0.8]] }, big: { keys: [[6.5, 1], [12.5, 0.4]] }, speed: { keys: [[6.5, 0.12], [12.5, 3]] } }), bag: { hep: 1, stop: { keys: [[0.3, 0], [1.1, 1]] }, arg: { keys: [[5, 0], [6, 1]] } }, dustV: 1 }),
        vitals: H7
      },
      {
        id: 'end', title: 'Takeaways', duration: 15.7, cut: true, hold: true, narration: 'Remember: in D I C, treat the cause. In H I T, stop all heparin, and still treat the clotting. When platelets fall, ask one question. Is this patient bleeding, clotting, or both?',
        hudShow: ['hr', 'bp', 'plt', 'fib', 'inr'],
        camera: { relativeTo: 'body.center', orbit: { radius: 25, from: -0.2, speed: 0.03, height: 1 }, look: [[0, -1, 0]], fov: 46 },
        env: BODY,
        actors: only({ body: B({ clot: 0.12, bleed: 0, venous: 0.8 }), dustB: 1 }),
        vitals: C48,
        endCard: {
          title: 'At the bedside',
          items: [
            '*DIC* = clots everywhere, then bleeding. *Treat the cause.* Products for bleeding or a procedure.',
            '*HIT* = platelets fall by half on heparin, and he *clots*. *Stop ALL heparin*, start a non-heparin blood thinner.',
            '*No warfarin* until platelets recover. *No routine platelets* in HIT.',
            'Low platelets? Ask: *bleeding, clotting, or both?*'
          ],
          links: [{ text: 'Back to the Coagulopathies lesson →', href: 'coagulopathies.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.coag = data;
})();
