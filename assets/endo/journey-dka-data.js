/*
 * Diabetic ketoacidosis: "Starving in a sea of sugar" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/endo/journey-actors-dka.js).
 * Teaching values only, illustrative, not to scale. Same fictional patient and numbers as the lesson (modules/endocrine/dka.html):
 *   Ms. A, 24 (she / her), 60 kg, type 1 diabetes, stopped her insulin.
 *   Arrival: glucose 486, pH 7.12, PaCO₂ 19, HCO₃⁻ 6, Na 130, Cl 96, K 5.4, anion gap 28, beta-hydroxybutyrate 6.8,
 *            HR 124, BP 92/54, RR 32, SpO₂ 98 %.  After fluids and 2 h of insulin: K 3.4, glucose 340,
 *            HR 106, BP 108/66. At 6 h: glucose 232, gap 15, pH 7.29, BHB 3.0. At 12 h (resolved): 190, 9, 7.33, 0.5 (table in dka-data.js).
 *   The in-between numbers and the last scene's vital signs are teaching values for this animation.
 * Narration spelling: "keytones" and "Koossmaul" are written the way the synthetic voice has to say them; captions use the real spelling.
 * Source: Umpierrez GE, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-1275:
 *   hold insulin and replace K⁺ while K⁺ < 3.5 mmol/L; replace K⁺ once it is < 5.0 (goal 4–5); recheck K⁺ 2 h after insulin starts, then
 *   every 4 h; add dextrose 5–10 % when glucose < 250 mg/dL and halve the insulin rate (0.1 → 0.05 units/kg/h); DKA is resolved when
 *   ketones are < 0.6 mmol/L and venous pH ≥ 7.3 or bicarbonate ≥ 18 mmol/L.
 */
(function () {
  'use strict';

  var CELL = { bg: '#0b0614', fogColor: '#0b0614', fog: 0.012, head: 0.4, key: 1.6, rim: 2.4, hemi: 0.45, bloom: 0.5, bloomThreshold: 0.72, exposure: 1.0, alarm: 0, flash: 0 };
  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.007, head: 0.35, key: 1.7, rim: 2.2, hemi: 0.5, bloom: 0.5, bloomThreshold: 0.7, exposure: 1.05, alarm: 0, flash: 0 };
  var CAP = [[-8.0, -15, 0], [-7.9, -5, 1], [-7.9, 4, 1], [-8.0, 15, 0]];   // the capillary beside the cell (shared by cell and gate)
  var ALL = ['body', 'cell', 'gate', 'dustC', 'liver', 'dustL', 'renal', 'dustR', 'chest', 'co2', 'dustB', 'kpanel', 'cpanel'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) {
    var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); });
    return o;
  };
  var TC0 = { o2: 0, mito: 0.12, lactate: 0, influx: 0, swell: 0, wobble: 0.02, rupture: 0, flow: 1 };
  var GATE0 = { gOut: 1, gIn: 0, kShow: 0, kIn: 0.9, kLoss: 0, hShow: 0, hIn: 0, ins: 0, open: 0, ket: 0, dex: 0, top: 0.73 };
  var T = function (o) { return Object.assign({}, TC0, o); };
  var G = function (o) { return Object.assign({}, GATE0, o); };
  var ARRIVAL = { hr: 124, sbp: 92, dbp: 54, rr: 32, spo2: 98, glu: 486, ph: 7.12, paco2: 19, hco3: 6, k: 5.4, ag: 28, bhb: 6.8, kbody: 0 };
  var A = function (o) { return Object.assign({}, ARRIVAL, o); };

  var data = {
    id: 'dka',
    title: 'Starving in a sea of sugar',
    kicker: 'Diabetic ketoacidosis',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/dka/', ext: 'mp3' }
    },

    actors: {
      body: { type: 'dkaBody', position: [0, 0, 0] },
      dustB: { type: 'dust', position: [0, 0, 0], size: 40, count: 140, color: '#9ab8ff', seed: 5 },
      cell: { type: 'tissueCell', position: [300, 0, 0], radius: 3.6, capillary: CAP },
      gate: { type: 'dkaCell', position: [300, 0, 0], radius: 3.6, capillary: CAP },
      dustC: { type: 'dust', position: [300, 0, 0], size: 40, count: 120, color: '#c89aff', seed: 7 },
      liver: { type: 'dkaLiver', position: [600, 0, 0] },
      dustL: { type: 'dust', position: [600, 0, 0], size: 40, count: 120, color: '#ffcf8a', seed: 8 },
      renal: { type: 'dkaRenal', position: [900, 0, 0] },
      dustR: { type: 'dust', position: [900, 0, 0], size: 40, count: 120, color: '#9ac8ff', seed: 9 },
      chest: { type: 'arfChest', position: [1200, 0, 0] },
      co2: { type: 'dkaBreath', position: [1200, 0, 0] },
      kpanel: { type: 'dkaPanel', position: [0, 0, 0], layout: { land: [0.42, -0.14, 0.42], port: [0, -0.1, 0.94] } },
      cpanel: { type: 'dkaPanel', position: [0, 0, 0], layout: { land: [0.42, -0.14, 0.42], port: [0, -0.1, 0.94] } }
    },

    env: BODY,

    hud: {
      title: 'Monitor',
      ecgHeight: 26,
      init: ARRIVAL,
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Fast here because the vessels are empty (osmotic diuresis). It settles as fluids refill them. Watch the rhythm too: potassium moves fast in DKA.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', color: '#ff6a6a', calc: 'bp', help: 'Blood pressure. Low from water lost in the urine (and often vomiting). Fluids come first.' },
        { key: 'rr', label: 'RR', unit: '/min', color: '#ffd166', hot: [null, 24], help: 'Deep AND fast = Kussmaul breathing: the lungs blow off CO₂ to make up for the metabolic acid. If she tires and the rate falls, the pH can crash.' },
        { key: 'spo2', label: 'SpO₂', unit: '%', color: '#6cc8ff', help: 'Normal here: the fast breathing is about acid, not oxygen.' },
        { key: 'glu', label: 'Glucose', unit: 'mg/dL', color: '#ffc040', hot: [70, 250], help: 'Below 250 mg/dL: add dextrose to the fluids and keep the insulin running (at a lower rate, per protocol).' },
        { key: 'k', label: 'K⁺', unit: 'mmol/L', color: '#c9a8ff', digits: 1, hot: [3.5, 5.0], help: 'Check it BEFORE insulin. Below 3.5: replace K⁺ and hold insulin. Once it is below 5.0: add K⁺ (goal 4–5). Recheck 2 h after insulin starts, then every 4 h.' },
        { key: 'kbody', label: 'Body K⁺', unit: '', color: '#ff8a98', texts: ['--', 'LOW'], help: 'Total body potassium is depleted: it was lost in the urine (and with vomiting), even when the blood level looks normal or high.' },
        { key: 'ph', label: 'pH', unit: '', color: '#ff9f43', digits: 2, hot: [7.3, null], help: 'Metabolic acidosis from ketones. Resolution: ketones < 0.6 mmol/L AND venous pH ≥ 7.3 or bicarbonate ≥ 18.' },
        { key: 'paco2', label: 'PaCO₂', unit: 'mmHg', color: '#cfe0f0', hot: [35, null], help: 'Low because she is blowing it off. Winter\'s formula: 1.5 × 6 + 8 = 17 ± 2, so 19 is the expected compensation.' },
        { key: 'hco3', label: 'HCO₃⁻', unit: 'mmol/L', color: '#7cf0d0', hot: [18, null], help: 'Used up buffering the ketone acids.' },
        { key: 'ag', label: 'Gap', unit: '', color: '#ff7ad0', hot: [null, 12], help: 'Anion gap = Na − (Cl + HCO₃⁻) = 130 − (96 + 6) = 28. The gap is the ketone acids. The 2024 consensus follows beta-hydroxybutyrate where it is available; the gap is the backup.' },
        { key: 'bhb', label: 'BHB', unit: 'mmol/L', color: '#c8f850', digits: 1, hot: [null, 0.59], help: 'Beta-hydroxybutyrate, the main ketone in DKA. Resolved when it is below 0.6 mmol/L (with pH ≥ 7.3 or bicarbonate ≥ 18).' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'She stopped her insulin', duration: 11.5, still: 9, narration: 'This woman is twenty-four, with type one diabetes. She stopped taking her insulin. Her blood is full of sugar, but her cells are starving.',
        caption: [
          { at: 0, text: 'Ms. A, 24, *type 1 diabetes*.' },
          { at: 4.7, text: 'She *stopped taking her insulin*.' },
          { at: 7.3, text: 'Blood *full of sugar*. Cells *starving*.' }
        ],
        labels: [
          { at: 'body.pen', text: 'No insulin', tone: 'bad', from: 5 },
          { at: 'body.sugar', text: 'Sugar in the blood', tone: 'warn', from: 7.5 }
        ],
        hudShow: ['hr', 'bp', 'rr', 'glu'],
        camera: { relativeTo: 'body.center', pos: [[-1, 1.5, 25], [-0.6, 0.6, 22]], look: [[-0.6, -1.4, 0], [-0.7, -0.9, 0]], fov: 46,
          portrait: { pos: [[-1, 1.5, 31], [-0.6, 0.6, 28]], look: [[-0.8, -2.2, 0], [-0.9, -2.0, 0]], fov: 52 } },
        env: BODY,
        actors: only({ body: { sugar: { keys: [[0, 0.15], [7, 0.3], [9.5, 1]] }, pen: { keys: [[2.2, 0], [3.2, 1]] }, stop: { keys: [[4.8, 0], [5.6, 1]] }, venous: 0.4 }, dustB: 1 }),
        vitals: ARRIVAL
      },
      {
        id: 'locked', title: 'The locked door', duration: 15.3, cut: true, narration: 'Glucose needs insulin to get into a muscle cell. Insulin opens the door. Without it, the door stays locked, and glucose piles up outside: four hundred eighty-six. The cell has no fuel.',
        caption: [
          { at: 0, text: 'A muscle cell needs *insulin* to take in glucose.' },
          { at: 3.9, text: '*Insulin opens the door.*' },
          { at: 6.4, text: 'No insulin: *door locked*. Glucose piles up: *486*.' },
          { at: 12.8, text: 'Inside, the cell has *no fuel*.' }
        ],
        chips: [
          { text: 'Why the door?', tone: 'info', at: 4, help: 'In muscle and fat, insulin brings GLUT4 glucose transporters to the cell surface. The brain, liver and red cells take in glucose without it. The door and lock are a teaching picture.' }
        ],
        labels: [
          { at: 'gate.door', text: 'Locked', tone: 'bad', from: 6.6 },
          { at: 'gate.blood', text: 'Glucose 486', tone: 'warn', from: 8.6 },
          { at: 'gate.inside', text: 'No fuel', tone: 'info', from: 12.8 }
        ],
        hudShow: ['glu'],
        camera: { relativeTo: 'cell.center', pos: [[-6, 1.6, 16], [-4.6, 1, 14]], look: [[-2.7, 0, 0], [-2.9, 0.1, 0]], fov: 46,
          portrait: { pos: [[-6, 1.6, 23], [-5, 1, 22.5]], look: [[-3.3, -1.2, 0], [-3.3, -1.2, 0]], fov: 52 } },
        env: CELL,
        actors: only({ cell: T({ mito: { keys: [[0, 0.7], [12, 0.6], [14.5, 0.08]] } }), gate: G({ gOut: { keys: [[0, 0.3], [6.4, 0.4], [11, 1]] } }), dustC: 1 }),
        vitals: ARRIVAL
      },
      {
        id: 'ketones', title: 'Burning fat, making acid', duration: 13.8, cut: true, narration: 'So the body burns fat instead. The liver turns fat into keytones, and keytones are acids. Her pH drops to seven point one two, and the anion gap opens to twenty-eight.',
        caption: [
          { at: 0, text: 'No glucose inside, so the body *burns fat*.' },
          { at: 2.9, text: 'Liver: *fat → ketones*. Ketones are *acids*.' },
          { at: 7.3, text: '*pH 7.12*. *Anion gap 28*.' }
        ],
        chips: [
          { text: 'Ketones: BHB 6.8', tone: 'bad', at: 5.2, help: 'Beta-hydroxybutyrate (BHB) is the main ketone in DKA and the best one to follow. Urine ketone strips miss it: they react to acetoacetate. DKA in the 2024 consensus: diabetes or glucose ≥ 200 mg/dL, ketones ≥ 3.0 mmol/L, and pH < 7.3 or bicarbonate < 18.' },
          { text: 'Gap = 130 − (96 + 6) = 28', tone: 'warn', at: 10.4, help: 'Na − (Cl + HCO₃⁻). The extra unmeasured anions are the ketone acids.' }
        ],
        labels: [
          { at: 'liver.fat', text: 'Fat', tone: 'warn', from: 0.6 },
          { at: 'liver.liver', text: 'Liver', tone: 'info', from: 2.9 },
          { at: 'liver.blood', text: 'Acid blood', tone: 'bad', from: 7.3 }
        ],
        hudShow: ['ph', 'hco3', 'ag', 'bhb'],
        camera: { relativeTo: 'liver.center', pos: [[-1.5, 1.5, 18], [0.5, 1, 17]], look: [[0, 0.2, 0], [0.2, -0.1, 0]], fov: 46,
          portrait: { pos: [[-1.5, 1.5, 24], [0.3, 1, 23.5]], look: [[-0.5, -0.8, 0], [-0.4, -0.8, 0]], fov: 52 } },
        env: Object.assign({}, CELL, { bg: '#0c0706', fogColor: '#0c0706' }),
        actors: only({ liver: { fat: { keys: [[0, 0], [1, 1]] }, ket: { keys: [[2.9, 0], [4, 1]] }, acid: { keys: [[4.5, 0], [10, 1]] } }, dustL: 1 }),
        vitals: ARRIVAL
      },
      {
        id: 'spill', title: 'Sugar pulls water out', duration: 14, cut: true, narration: 'Sugar spills into the urine, and pulls water and potassium out with it. The vessels empty. Heart rate, one hundred twenty-four. Blood pressure, ninety-two over fifty-four.',
        caption: [
          { at: 0, text: 'Sugar *spills into the urine*, and takes *water + K⁺* with it.' },
          { at: 4.9, text: 'The *vessels empty*.' },
          { at: 6.9, text: '*HR 124, BP 92/54*.' }
        ],
        chips: [
          { text: 'Osmotic diuresis', tone: 'bad', at: 2, help: 'The kidney cannot reabsorb all that glucose. Glucose left in the tubule holds water, and sodium and potassium go with it. Add vomiting, and she can be several liters behind.' }
        ],
        labels: [
          { at: 'renal.kidney', text: 'Kidney', tone: 'info', from: 0.5 },
          { at: 'renal.urine', text: 'Sugar + water + K⁺ lost', tone: 'warn', from: 2 },
          { at: 'renal.vessel', text: 'Vessel empties', tone: 'bad', from: 5 }
        ],
        hudShow: ['hr', 'bp', 'glu'],
        camera: { relativeTo: 'renal.center', pos: [[-1, 1.5, 20], [0.5, 1, 18.5]], look: [[0, 0, 0], [0.2, -0.3, 0]], fov: 46,
          portrait: { pos: [[-0.5, 1.5, 25], [0.5, 1, 24]], look: [[0, -0.6, 0], [0.2, -0.8, 0]], fov: 52 } },
        env: BODY,
        actors: only({ renal: { spill: { keys: [[0, 0.2], [1.2, 1]] }, vol: { keys: [[2.5, 0.95], [9.5, 0.12]] }, iv: 0, sugar: 1, speed: 6 }, dustR: 1 }),
        vitals: ARRIVAL
      },
      {
        id: 'kussmaul', title: 'Blowing off acid', duration: 13.5, cut: true, narration: 'Her lungs fight the acid. Deep, fast breaths, thirty-two a minute, blow off carbon dioxide. This is Koossmaul breathing. It\'s compensation, not anxiety.',
        caption: [
          { at: 0, text: 'The *lungs* fight the acid.' },
          { at: 2.6, text: '*Deep + fast (RR 32)*: blowing off *CO₂*.' },
          { at: 7.6, text: '*Kussmaul breathing* = compensation, not anxiety.' }
        ],
        chips: [
          { text: 'Don\'t sedate it away', tone: 'bad', at: 8.4, help: 'She needs this breathing. Sedation, or a ventilator set to a "normal" rate, lets CO₂ rise and the pH can crash. Tiring or getting drowsy = call for help.' },
          { text: 'PaCO₂ 19 = expected', tone: 'info', at: 5.6, help: 'Winter\'s formula: 1.5 × HCO₃⁻ + 8 (± 2) = 1.5 × 6 + 8 = 17 ± 2. PaCO₂ 19 is within range: appropriate compensation.' }
        ],
        labels: [
          { at: 'co2.cloud', text: 'CO₂ out', tone: 'info', from: 2.8 },
          { at: 'chest.diaphragm', text: 'Deep breaths', tone: 'good', from: 3.4 }
        ],
        hudShow: ['rr', 'spo2', 'ph', 'paco2'],
        camera: { relativeTo: 'chest.center', pos: [[-4, 4, 21], [-5, 4.6, 19]], look: [[-0.8, 2.6, 0], [-1, 3.0, 0]], fov: 46,
          portrait: { pos: [[-3, 4, 28], [-3.6, 4.6, 26]], look: [[-0.9, 1.6, 0], [-0.9, 1.8, 0]], fov: 52 } },
        env: BODY,
        actors: only({ chest: { breath: 1, rate: 32, vt: 1, o2: 0.7, co2out: 0.5, co2: 0, fatigue: 0, para: 0, access: 0.5, consol: 0, alert: 0.55, hfnc: 0, mask: 0, ett: 0, etco2: 0, hr: 124 }, co2: { amt: { keys: [[0, 0.3], [2.6, 1]] }, rate: 32 }, dustB: 0 }),
        vitals: ARRIVAL
      },
      {
        id: 'trap', title: 'The potassium trap', duration: 17, cut: true, still: 15.5, narration: 'Now, the potassium trap. With acid and no insulin, potassium leaves the cells. Her level reads five point four. It looks high. But she has lost potassium in her urine, and her body is running low.',
        caption: [
          { at: 0, text: 'The *potassium trap*.' },
          { at: 2.9, text: 'Acid + no insulin: *K⁺ leaves the cells*.' },
          { at: 7.3, text: 'Blood *K⁺ 5.4*. It *looks* high.' },
          { at: 11.8, text: 'But K⁺ went out in the urine: *her body is LOW*.' }
        ],
        chips: [
          { text: 'High in blood, low in body', tone: 'bad', at: 12.2, help: 'Potassium shifts out of cells because insulin is missing, the high glucose drags water and K⁺ out, and the blood is acid. Meanwhile the urine has been carrying K⁺ away. Insulin will reverse the shift, and the blood level will fall fast.' }
        ],
        labels: [
          { at: 'gate.kgate', text: 'K⁺ leaves', tone: 'warn', from: 3, to: 9 },
          { at: 'gate.blood', text: 'Blood K⁺ 5.4', tone: 'warn', from: 7.4 },
          { at: 'gate.inside', text: 'Cell runs low on K⁺', tone: 'bad', from: 12 }
        ],
        hudShow: ['k', 'kbody', 'ph'],
        camera: { relativeTo: 'cell.center', pos: [[-4, 0.6, 15.5], [-5, 0.4, 14]], look: [[-2.4, -0.2, 0], [-2.4, -0.3, 0]], fov: 46,
          portrait: { pos: [[-4.5, 0.6, 22.5], [-5, 0.4, 22.5]], look: [[-3.3, -1.2, 0], [-3.3, -1.2, 0]], fov: 52 } },
        env: CELL,
        actors: only({ cell: T({}), gate: G({ gOut: 0.12, kShow: 1, kIn: { keys: [[0, 0.95], [2.9, 0.92], [10.5, 0.2]] }, hShow: { keys: [[0, 0.4], [2.5, 1]] }, hIn: { keys: [[2.9, 0], [10, 0.75]] }, kLoss: { keys: [[11.8, 0], [15, 0.45]] } }), dustC: 1 }),
        vitals: A({ kbody: { keys: [[11.9, 0], [12, 1]] } })
      },
      {
        id: 'fluids', title: 'Fluids, then check K⁺', duration: 18.2, cut: true, still: 17, narration: 'Rescue, in order. First, fluids fill the vessels. Then check the potassium, before any insulin. Below three point five, give potassium and hold the insulin. Hers is five point four. Insulin can start.',
        caption: [
          { at: 0, text: '*1. Fluids first*: refill the vessels.' },
          { at: 5.2, text: '*2. Check K⁺ before any insulin.*' },
          { at: 8.8, text: 'K⁺ *below 3.5*: give K⁺, *hold the insulin*.' },
          { at: 13.4, text: 'Hers is *5.4*: insulin can start.' }
        ],
        chips: [
          { text: 'Isotonic fluid', tone: 'info', at: 2.4, help: 'Isotonic saline or a balanced crystalloid, by protocol. Go slower and reassess often with heart failure or kidney failure. Fluids alone already lower the glucose. In the lesson, her repeat K⁺ after 1 L is 5.1: same decision.' }
        ],
        labels: [
          { at: 'renal.bag', text: 'Fluids', tone: 'good', from: 0.8, to: 5 },
          { at: 'renal.vessel', text: 'Vessel refills', tone: 'good', from: 2.6, to: 5 }
        ],
        hudShow: ['hr', 'bp', 'k'],
        camera: { relativeTo: 'renal.center', pos: [[-2, 5.5, 19], [-1, 5.5, 18.5], [1.5, 5.5, 19]], look: [[-1, 5.2, 0], [0, 5.0, 0], [2.6, 5.0, 0]], fov: 46,
          portrait: { pos: [[-2.5, 5.5, 23], [-2.5, 5, 23], [-2.5, 4, 24]], look: [[-1.8, 4.2, 0], [-1.8, 3.2, 0], [-1.8, 1.5, 0]], fov: 52 } },
        env: BODY,
        actors: only({ renal: { spill: 0, vol: { keys: [[0.8, 0.12], [5.4, 0.8], [12, 1]] }, iv: { keys: [[0, 0], [0.6, 1]] }, sugar: 0.7, speed: 7 }, dustR: 1, kpanel: { mode: 0, kval: 5.4, show: { keys: [[5.0, 0], [5.7, 1]] } } }),
        vitals: A({ hr: { keys: [[0.8, 124], [12, 106]] }, sbp: { keys: [[0.8, 92], [12, 108]] }, dbp: { keys: [[0.8, 54], [12, 66]] } })
      },
      {
        id: 'insulin', title: 'Insulin opens the door', duration: 18.8, cut: true, still: 17.5, narration: 'Insulin opens the door. Glucose moves into the cell, and potassium goes in with it. So the level in her blood falls. Two hours later, it\'s three point four. Too low. Pause the insulin, replace potassium, and recheck.',
        caption: [
          { at: 0, text: '*3. Insulin opens the door.*' },
          { at: 2.6, text: '*Glucose* moves in. *K⁺ goes in with it*.' },
          { at: 6.6, text: 'So the *blood K⁺ falls*.' },
          { at: 9.5, text: '2 hours later: *K⁺ 3.4. Too low.*' },
          { at: 14.5, text: '*Pause insulin. Replace K⁺.* Recheck.' }
        ],
        chips: [
          { text: 'K⁺ < 3.5 on insulin', tone: 'bad', at: 11, help: 'Call the provider now. Replace K⁺, and expect to pause the insulin until K⁺ is back above 3.5 (follow your protocol). Low K⁺ can cause dangerous rhythms and weak breathing muscles. Watch for flat T waves, U waves and ectopy. Check magnesium too.' }
        ],
        labels: [
          { at: 'gate.door', text: 'Unlocked', tone: 'good', from: 1.8, to: 9.4 },
          { at: 'gate.inside', text: 'Glucose + K⁺ in', tone: 'good', from: 4 },
          { at: 'gate.blood', text: 'Blood K⁺ 3.4', tone: 'bad', from: 9.8 }
        ],
        hudShow: ['hr', 'bp', 'glu', 'k'],
        camera: { relativeTo: 'cell.center', pos: [[-6, 1.4, 14], [-4.6, 0.8, 14.5], [-5, 0.6, 14.5]], look: [[-2.4, 0.2, 0], [-2.4, 0, 0], [-2.4, -0.1, 0]], fov: 46,
          portrait: { pos: [[-6, 1.4, 22.5], [-5, 0.8, 22.5], [-5, 0.6, 22.5]], look: [[-3.3, -1.2, 0]], fov: 52 } },
        env: CELL,
        actors: only({ cell: T({ mito: { keys: [[3, 0.1], [9, 1]] } }), gate: G({ ins: { keys: [[0, 0.4], [0.8, 1], [14.5, 1], [15.8, 0]] }, open: { keys: [[1.0, 0], [2.6, 1], [14.8, 1], [17, 0.3]] }, gOut: { keys: [[2.6, 0.9], [13, 0.35]] }, gIn: { keys: [[2.4, 0], [3.6, 1], [14.5, 1], [16, 0]] }, kShow: 1, kLoss: 0.45, kIn: { keys: [[3.4, 0.25], [11, 0.88]] } }), dustC: 1 }),
        vitals: A({ hr: 106, sbp: 108, dbp: 66, glu: { keys: [[2.6, 486], [11, 340]] }, k: { keys: [[3.4, 5.4], [10.5, 3.4]] } })
      },
      {
        id: 'dextrose', title: 'Sugar down, acid lags', duration: 15.6, cut: true, still: 15, narration: 'Glucose falls faster than the acid clears. Below two hundred fifty, add dextrose, and keep the insulin running. Insulin is what stops the keytones. Keep going until they clear and the gap closes.',
        caption: [
          { at: 0, text: 'K⁺ up, insulin back on. Glucose falls *faster than the acid*.' },
          { at: 3.6, text: '*Below 250: add dextrose. Keep insulin running.*' },
          { at: 8.5, text: '*Insulin* is what stops the ketones.' },
          { at: 11.6, text: 'Until *ketones clear and the gap closes*.' }
        ],
        chips: [
          { text: 'Resolved =', tone: 'good', at: 12, help: '2024 consensus: ketones below 0.6 mmol/L AND venous pH 7.3 or higher or bicarbonate 18 or higher. No BHB test? Use the anion gap. Long-acting insulin goes in before the drip stops, with an overlap set by your protocol.' }
        ],
        labels: [
          { at: 'gate.blood', text: 'Dextrose', tone: 'warn', from: 4.4, portrait: false }
        ],
        hudShow: ['glu', 'ph', 'ag', 'bhb'],
        camera: { relativeTo: 'cell.center', pos: [[-3, 1, 17], [-2, 0.8, 17]], look: [[1.4, 0, 0], [1.4, 0, 0]], fov: 46,
          portrait: { pos: [[-5, 0, 23], [-5, 0, 23]], look: [[-3.0, -3.4, 0], [-3.0, -3.4, 0]], fov: 52 } },
        env: CELL,
        actors: only({ cell: T({ mito: 1 }), gate: G({ ins: 1, open: 1, gOut: 0.12, gIn: { keys: [[0, 0.7], [4, 0.45]] }, top: 0.67, dex: { keys: [[3.8, 0], [5.4, 0.8]] }, ket: { keys: [[0, 0.8], [7, 0.55], [14.8, 0.02]] } }), dustC: 1, cpanel: { mode: 1, show: { keys: [[0, 0], [0.6, 1]] }, prog: { keys: [[0.2, 0.02], [3.8, 0.44], [8.5, 0.66], [14.6, 1]] } } }),
        vitals: A({ hr: 96, sbp: 114, dbp: 68, glu: { keys: [[0, 335], [3.8, 248], [5, 232], [9, 205], [14.6, 190]] }, ph: { keys: [[0, 7.23], [5, 7.29], [14.6, 7.33]] }, ag: { keys: [[0, 20], [5, 15], [14.6, 9]] }, bhb: { keys: [[0, 5.1], [5, 3.0], [14.6, 0.5]] } })
      },
      {
        id: 'end', title: 'Takeaways', duration: 12.5, cut: true, hold: true, narration: 'Remember: fluids first. Potassium before insulin. Dextrose when the glucose falls. And don\'t stop the insulin until the acid has cleared.',
        hudShow: ['hr', 'bp', 'rr', 'spo2'],
        camera: { relativeTo: 'body.center', orbit: { radius: 25, from: -0.2, speed: 0.03, height: 1 }, look: [[0, -1, 0]], fov: 46 },
        env: BODY,
        actors: only({ body: { sugar: 0.08, pen: 1, stop: 0, venous: 0.8 }, dustB: 1 }),
        vitals: A({ hr: 88, sbp: 118, dbp: 72, rr: 16, spo2: 99 }),
        endCard: {
          title: 'At the bedside',
          items: [
            '*Fluids first.* The vessels are empty: isotonic fluid, then reassess.',
            '*K⁺ before insulin.* Below 3.5: replace K⁺ and hold insulin. Recheck 2 h after insulin starts, then every 4 h.',
            '*Glucose below 250: add dextrose*, keep the insulin running.',
            '*Done when the acid clears*, not when the sugar looks good: ketones < 0.6, with pH ≥ 7.3 or bicarbonate ≥ 18.'
          ],
          links: [{ text: 'Back to the DKA lesson →', href: 'dka.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.dka = data;
})();
