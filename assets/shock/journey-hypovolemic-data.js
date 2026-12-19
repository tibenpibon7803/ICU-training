/*
 * Hypovolemic shock — "Follow the blood" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js).
 * A new journey (cardiogenic, septic...) = copy this file, keep the keys, change scenes/actors.
 * Teaching values only, illustrative. Sources: Hartjes TM, ed. Core Curriculum for High Acuity, Progressive,
 * and Critical Care Nursing. 8th ed. Elsevier; 2023. McQuillan KA, Makic MBF. Trauma Nursing: From Resuscitation
 * through Rehabilitation. 5th ed. 2019. ATLS 11th ed. 2025 and 10th ed. 2018 (American College of Surgeons);
 * the % loss classes are the classic ATLS teaching table (9th/10th ed.).
 */
(function () {
  'use strict';

  var INSIDE = { bg: '#1c0206', fogColor: '#2a0309', fog: 0.05, head: 2.2, key: 0.25, rim: 0.2, hemi: 0.2, bloom: 0.55, bloomThreshold: 0.6, exposure: 0.95 };
  var OUTSIDE = { bg: '#070103', fogColor: '#090104', fog: 0.0065, head: 0, key: 0.7, rim: 3.2, hemi: 0.18, bloom: 0.6, bloomThreshold: 0.62, exposure: 1.05 };

  var data = {
    id: 'hypovolemic',
    title: 'Follow the blood: hypovolemic shock in 3D',
    kicker: 'Hypovolemic shock',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',

    // Slower pace (owner feedback): every scene time below is stretched 1.7x by the player.
    timeScale: 1.7,

    // Male, English-speaking narrator. Scene lines live in scene.narration (numbers written the way they are said).
    // audio.enabled: false -> the browser's own voice (male en-US preferred) reads the lines.
    // Set it to true after running assets/audio/generate_narration.sh (Piper neural TTS): the player then plays
    // assets/audio/hypovolemic/<scene id>-<n>.mp3 and falls back to the browser voice if a file fails to load.
    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.5,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/hypovolemic/', ext: 'mp3' }
    },

    actors: {
      vessels: {
        type: 'vesselTree', position: [0, 0, 0], radius: 3, cells: 700, color: '#7a0914',
        trunk: [[-85, 0, 0], [-60, 4, 5], [-35, -2, -3], [-10, 3, 2], [15, -2, -2], [40, 2, 3], [65, -1, 0], [90, 3, -4]],
        baroU: 0.235,
        branches: [
          { id: 'brain', u: 0.27, dir: [0.1, 1, 0.15], length: 30, radius: 1.5, bend: [-4, 2, 0], color: '#ff6fb0', glowSize: 18 },
          { id: 'heart', u: 0.35, dir: [-0.2, 0.95, 0.3], length: 24, radius: 1.4, bend: [3, 0, 3], color: '#ff3048', glowSize: 16 },
          { id: 'gut', u: 0.57, dir: [0.1, -1, 0.35], length: 26, radius: 1.4, bend: [5, -1, 2], color: '#ff9a50', glowSize: 18 },
          { id: 'kidney', u: 0.67, dir: [0.25, -0.7, -0.6], length: 24, radius: 1.3, bend: [3, -2, -2], color: '#d0508a', glowSize: 15 },
          { id: 'skin', u: 0.8, dir: [0.2, 0.9, 0.45], length: 24, radius: 1.3, bend: [4, 2, 2], color: '#ffb39a', glowSize: 16 }
        ],
        tear: { u: 0.46, dir: [0, 0.35, 1], len: 3.4, wid: 2.8 },
        iv: [
          { kind: 'blood', u: 0.415, dir: [0, 1, 0.6], out: [-0.5, 0.9, 0.5], labelU: 0.42 },
          { kind: 'fluid', u: 0.435, dir: [0.1, 1, 0.2], out: [0.3, 1, -0.3], labelU: 0.7 }
        ]
      },
      dustV: { type: 'dust', position: [0, 0, 0], size: 220, count: 320, color: '#ff5a6c', seed: 3 },
      heart: { type: 'heart', position: [0, 0, -400] },
      dustH: { type: 'dust', position: [0, 0, -400], size: 34, count: 180, color: '#ff7080', seed: 5 },
      cell: { type: 'tissueCell', position: [0, 0, 400], radius: 3 },
      dustC: { type: 'dust', position: [0, 0, 400], size: 48, count: 200, color: '#9a7cff', seed: 8 }
    },

    env: OUTSIDE,

    hud: {
      title: 'Monitor',
      init: { hr: 80, sbp: 120, dbp: 80, loss: 0, sv: 70, lac: 1.0, uo: 1.0 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [null, 100], help: 'Heart rate. Tachycardia is one of the earliest signs of blood loss.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff5a6a', help: 'Arterial pressure, systolic/diastolic. Systolic BP often stays normal until about 30–40 % of blood volume is lost (classic ATLS teaching table).' },
        { key: 'map', label: 'MAP', unit: 'mmHg', calc: 'map', color: '#ff8f9b', hot: [65, null], help: 'Mean arterial pressure ≈ DBP + ⅓ (SBP − DBP). Usual target ≥ 65 mmHg. A normal MAP does not rule out shock.' },
        { key: 'pp', label: 'PP', unit: 'mmHg', calc: 'pp', color: '#ffd166', hot: [26, null], help: 'Pulse pressure = SBP − DBP (normal ≈ 40). It narrows early because vasoconstriction raises the diastolic pressure.' },
        { key: 'loss', label: 'Loss', unit: '%', color: '#ff9f43', hot: [null, 15], help: 'Estimated blood volume lost. Classic ATLS teaching classes (9th–10th ed.): I < 15 %, II 15–30 %, III 31–40 %, IV > 40 %. ATLS 11th ed. (2025) moves away from these percent bands toward a graded severity scale that includes the response to resuscitation.' },
        { key: 'sv', label: 'SV', unit: 'mL', color: '#7cc8ff', hot: [50, null], help: 'Stroke volume: blood ejected per beat. Falls when preload (venous return) falls.' },
        { key: 'co', label: 'CO', unit: 'L/min', calc: 'co', color: '#a8ecff', help: 'Cardiac output = HR × SV. A faster heart keeps it up for a while.' },
        { key: 'lac', label: 'Lact', unit: 'mmol/L', digits: 1, color: '#d4ff3a', hot: [null, 2], help: 'Serum lactate. > 2 mmol/L suggests tissue hypoperfusion. Trend it.' },
        { key: 'uo', label: 'UO', unit: 'mL/kg/h', digits: 1, color: '#f4d35e', hot: [0.5, null], help: 'Urine output. Target ≥ 0.5 mL/kg/h in adults: a window on kidney perfusion.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Follow the blood', duration: 7,
        narration: 'A trauma patient is bleeding. Right now his heart rate is eighty, and his blood pressure is one-twenty over eighty. Let\u2019s follow the blood.',
        caption: 'A trauma patient is bleeding. *Follow the blood.*',
        chips: [{ text: 'Normal: HR 80 · BP 120/80 · MAP 93', tone: 'info', at: 2.5 }],
        hudShow: ['hr', 'bp', 'map'],
        camera: { rail: { actor: 'vessels', from: 0.02, to: 0.15, lookAhead: 0.03, offset: [0.2, 0.15] }, fov: 64, ease: 'linear' },
        env: INSIDE,
        actors: { vessels: { on: 1, density: 1, speed: 16, radius: 1, pulse: 0.05, glow: 1, fres: 0.12, envI: 0.15 }, dustV: { on: 0 }, heart: { on: 0 }, dustH: { on: 0 }, cell: { on: 0 }, dustC: { on: 0 } },
        vitals: { hr: 80, sbp: 120, dbp: 80 }
      },
      {
        id: 'bleed', title: 'The bleed', duration: 7, cut: true,
        narration: 'Here is the problem: a torn vessel. Blood is escaping faster than the body can replace it, and with every minute the circulating volume falls.',
        caption: 'A torn vessel: blood escapes faster than the body can replace it.',
        chips: [{ text: 'Volume lost ↑', tone: 'bad', at: 2, help: 'Hemorrhage is the most common cause of hypovolemic shock after trauma (ATLS). Other causes: GI bleed, burns, vomiting/diarrhea, diuresis.' }],
        labels: [{ at: 'vessels.tear', text: 'Vessel tear', tone: 'bad', from: 1 }],
        hudShow: ['hr', 'bp', 'map', 'loss'],
        camera: { relativeTo: 'vessels.tear', pos: [[9, 6, 30], [3, 3, 15]], look: [[0, -1, 0], [0, -1.5, 0]], fov: 45 },
        env: Object.assign({}, OUTSIDE, { fog: 0.012 }),
        actors: { vessels: { on: 1, fres: 0.8, envI: 0.25, tear: { to: 1, at: [0.3, 1.6] }, bleed: { keys: [[0.6, 0], [1.8, 1]] }, density: { to: 0.72, at: [1, 7] }, speed: { to: 13, at: [1, 7] } }, dustV: { on: 1 } },
        vitals: { loss: [0, 6, 15], hr: [80, 88, 98], sbp: [120, 119, 118], dbp: [80, 82, 86] }
      },
      {
        id: 'squeeze', title: 'The squeeze', duration: 10.5, camBlend: 2.5,
        narration: [
          { at: 0.3, text: 'Baroreceptors in the aortic arch and the carotids sense the drop, and fire a sympathetic surge.' },
          { at: 4.2, text: 'Vessels clamp down. Blood is pulled away from the skin, the gut and the kidneys, and saved for the heart and the brain. Watch the pulse pressure narrow.' }
        ],
        caption: [
          { at: 0, text: 'Baroreceptors sense the drop and fire a *sympathetic surge*.' },
          { at: 4.2, text: 'Vessels clamp down: blood is saved for the *heart and brain*.' }
        ],
        chips: [
          { text: 'Narrow pulse pressure', tone: 'warn', at: 4.6, help: 'Vasoconstriction raises the diastolic pressure, so the gap between systolic and diastolic narrows (e.g. 114/94). An EARLY sign: the BP can still look “normal”.' },
          { text: 'Cool, pale skin · less urine', tone: 'warn', at: 6.1, help: 'Skin, gut and kidneys are shunted first: cool clammy skin, slow capillary refill, falling urine output. RAAS and ADH make the kidneys hold on to salt and water.' }
        ],
        labels: [
          { at: 'vessels.baro', text: 'Baroreceptors', tone: 'warn', from: 0.6 },
          { at: 'vessels.brain', text: 'Brain', tone: 'good', from: 4.2 },
          { at: 'vessels.heart', text: 'Heart', tone: 'good', from: 4.4 },
          { at: 'vessels.gut', text: 'Gut ↓', tone: 'bad', from: 5.2 },
          { at: 'vessels.kidney', text: 'Kidneys ↓', tone: 'bad', from: 5.4 },
          { at: 'vessels.skin', text: 'Skin ↓', tone: 'bad', from: 5.6 }
        ],
        hudShow: ['hr', 'bp', 'map', 'pp', 'loss'],
        camera: { relativeTo: 'vessels.center', pos: [[-38, 9, 48], [-28, 12, 84], [-4, 16, 120]], look: [[-40, 4, 0], [-30, 1, 0], [-2, -4, 0]], fov: 45,
          portrait: { pos: [[-40, 8, 50], [-32, 10, 80], [-22, 12, 112]], look: [[-40, 4, 0], [-34, 0, 0], [-24, -3, 0]] } },
        env: Object.assign({}, OUTSIDE),
        actors: {
          vessels: {
            baro: { keys: [[0.3, 0], [1, 1], [5, 1], [6.5, 0.3]] }, symp: { keys: [[1.2, 0], [2.4, 1], [7, 1], [9, 0.6]] },
            radius: { keys: [[3.6, 1], [5.6, 0.78]] }, pulse: { keys: [[3.6, 0.05], [5.6, 0.09]] }, density: 0.62, bleed: 0.55,
            'gut.glow': { keys: [[4.4, 1], [6.1, 0.2]] }, 'kidney.glow': { keys: [[4.6, 1], [6.3, 0.2]] }, 'skin.glow': { keys: [[4.8, 1], [6.5, 0.15]] },
            'gut.radius': { keys: [[4.4, 1], [6.1, 0.6]] }, 'kidney.radius': { keys: [[4.6, 1], [6.3, 0.6]] }, 'skin.radius': { keys: [[4.8, 1], [6.5, 0.55]] },
            'gut.flow': { keys: [[4.4, 1], [6.1, 0.25]] }, 'kidney.flow': { keys: [[4.6, 1], [6.3, 0.25]] }, 'skin.flow': { keys: [[4.8, 1], [6.5, 0.2]] }
          }
        },
        vitals: { hr: [98, 106, 114], sbp: [118, 116, 114], dbp: [86, 92, 94], loss: [15, 20, 25] }
      },
      {
        id: 'heart', title: 'The heart races', duration: 8, cut: true,
        narration: 'Cardiac output equals heart rate times stroke volume. With less blood coming back, each beat ejects less, so the heart races to keep the output up. For now, it works.',
        caption: '*CO = HR × SV*: the heart races to make up for less volume.',
        chips: [
          { text: 'HR ↑', tone: 'warn', at: 1 },
          { text: 'SV ↓ (less filling)', tone: 'bad', at: 2.5, help: 'Less venous return → less preload → smaller stroke volume (Frank–Starling).' },
          { text: 'CO held up, for now', tone: 'info', at: 4.5, help: 'Tachycardia compensates only so far: very fast rates shorten filling time and raise myocardial O₂ demand.' }
        ],
        labels: [
          { at: 'heart.aorta', text: 'Less blood per beat', tone: 'bad', from: 2.5 },
          { at: 'heart.lv', text: 'Under-filled ventricle', tone: 'warn', from: 4.5 }
        ],
        hudShow: ['hr', 'bp', 'map', 'sv', 'co'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 8, from: -0.95, to: -0.05, height: [2.0, 0.6] }, look: [[0.2, 0.1, 0]], fov: 42 },
        env: Object.assign({}, OUTSIDE, { bg: '#080104', fog: 0.02, key: 1.4, rim: 3.4, hemi: 0.3, bloom: 0.75 }),
        actors: { vessels: { on: 0 }, dustV: { on: 0 }, heart: { on: 1, fill: [1, 0.93, 0.86], amp: 1.15, sv: [1, 0.7, 0.55], glow: 1 }, dustH: { on: 1 } },
        vitals: { hr: [114, 124, 132], sbp: [114, 110, 108], dbp: [94, 92, 90], sv: [62, 52, 44], loss: 30 }
      },
      {
        id: 'cell', title: 'Inside a starving cell', duration: 14, cut: true,
        narration: [
          { at: 0.3, text: 'Now, inside a single cell. With less oxygen delivered, it switches to anaerobic metabolism.' },
          { at: 5, text: 'Lactate builds up, and acidosis follows. Without energy, the sodium pump fails, and water rushes in.' },
          { at: 10, text: 'The cell swells and dies. Multiply that by millions of cells, and you get organ failure.' }
        ],
        caption: [
          { at: 0, text: 'Less blood, less O₂: the cell switches to *anaerobic metabolism*.' },
          { at: 5, text: 'Lactate builds up → *acidosis*. The Na⁺ pump fails: water rushes in.' },
          { at: 10, text: 'Cells swell and die → *organ failure*.' }
        ],
        chips: [
          { text: 'Lactate ↑ → acidosis', tone: 'bad', at: 5, help: 'Without O₂, cells make ATP by anaerobic glycolysis: little ATP, lots of lactate. Lactate > 2 mmol/L = hypoperfusion until proven otherwise.' },
          { text: 'Na⁺/K⁺ pump fails', tone: 'warn', at: 7.5, help: 'No ATP → the Na⁺/K⁺-ATPase stops. Na⁺ and water flood in and the cell swells, then ruptures.' }
        ],
        labels: [
          { at: 'cell.o2', text: 'O₂ ↓', tone: 'o2', from: 0.5 },
          { at: 'cell.mito', text: 'Mitochondria', tone: 'warn', from: 1.8 },
          { at: 'cell.lactate', text: 'Lactate', tone: 'lac', from: 5 },
          { at: 'cell.influx', text: 'Na⁺ + water', tone: 'info', from: 7.5 },
          { at: 'cell.neighbor', text: 'Cell death', tone: 'bad', from: 10.5 }
        ],
        hudShow: ['hr', 'bp', 'map', 'lac', 'uo'],
        camera: { relativeTo: 'cell.center', pos: [[2, 4, 36], [0, 1.5, 19], [1, 1.8, 17]], look: [[-2, -1, 0], [-1.5, -0.5, 0], [1.2, 0, -1]], fov: 44 },
        env: Object.assign({}, OUTSIDE, { bg: '#05020c', fogColor: '#06030e', fog: 0.014, key: 2.2, rim: 2.6, hemi: 0.5, bloom: 0.85 }),
        actors: {
          heart: { on: 0 }, dustH: { on: 0 }, cell: {
            on: 1, o2: { keys: [[0, 1], [3, 0.22]] }, flow: { keys: [[0, 1], [3, 0.35]] }, mito: { keys: [[1, 1], [4.5, 0.15]] },
            lactate: { keys: [[3.5, 0], [8.5, 0.9]] }, influx: { keys: [[6.5, 0], [8, 1]] }, swell: { keys: [[7, 0], [12.5, 0.9]] },
            wobble: { keys: [[7, 0.02], [11, 0.08]] }, rupture: { keys: [[10, 0], [13.2, 1]] }
          }, dustC: { on: 1 }
        },
        vitals: { hr: 134, sbp: 106, dbp: 88, lac: [1.2, 2.6, 4.8], uo: [0.6, 0.4, 0.3], loss: 30 }
      },
      {
        id: 'decomp', title: 'Decompensation', duration: 7, cut: true,
        narration: 'Now the pressure falls: eighty over fifty, a mean arterial pressure of sixty, heart rate one-forty. Hypotension is a late sign. Don\u2019t wait for it.',
        caption: 'Hypotension is a *LATE* sign: compensation is failing.',
        chips: [
          { text: 'BP 80/50 · MAP 60', tone: 'bad', at: 1.5 },
          { text: 'HR 140', tone: 'bad', at: 2 },
          { text: 'Don’t wait for a low BP', tone: 'warn', at: 3.5, help: 'Systolic BP usually falls only after about 30–40 % blood volume loss (class III in the classic ATLS table). Act on tachycardia, narrow pulse pressure, cool skin, low urine output, altered mentation and rising lactate.' }
        ],
        labels: [{ at: 'vessels.brain', text: 'Brain ↓ (confusion)', tone: 'bad', from: 3 }, { at: 'vessels.tear', text: 'Still bleeding', tone: 'bad', from: 1.5 }],
        hudShow: ['hr', 'bp', 'map', 'loss', 'lac', 'uo'],
        camera: { relativeTo: 'vessels.center', pos: [[-30, 20, 90], [-8, 13, 78]], look: [[-12, -3, 0], [-8, -4, 0]], fov: 45,
          portrait: { relativeTo: 'vessels.tear', pos: [[-26, 12, 70], [-18, 8, 62]], look: [[-14, 2, 0], [-12, 0, 0]] } },
        env: Object.assign({}, OUTSIDE, { alarm: { keys: [[1, 0], [1.6, 1]] }, key: 0.6, rim: 2.2, exposure: 0.95 }),
        actors: {
          cell: { on: 0 }, dustC: { on: 0 }, vessels: {
            on: 1, density: 0.3, radius: 0.7, pulse: 0.03, glow: 0.55, tear: 1, bleed: 0.5, baro: 0, symp: 0.3, speed: 8,
            'brain.glow': { to: 0.45, at: [1, 4] }, 'heart.glow': { to: 0.5, at: [1, 4] }, 'gut.glow': 0.12, 'kidney.glow': 0.12, 'skin.glow': 0.1,
            'brain.flow': 0.5, 'heart.flow': 0.5, 'gut.flow': 0.15, 'kidney.flow': 0.15, 'skin.flow': 0.1,
            'gut.radius': 0.55, 'kidney.radius': 0.55, 'skin.radius': 0.5
          }, dustV: { on: 1 }
        },
        vitals: { hr: [134, 140, 140], sbp: [104, 80, 80], dbp: [86, 50, 50], loss: [30, 36, 40], lac: 6.0, uo: 0.1 }
      },
      {
        id: 'rescue', title: 'Rescue', duration: 9, cut: true,
        narration: 'Rescue starts with stopping the bleeding: direct pressure, a tourniquet, or surgery. Then restore volume, with blood products early in hemorrhage, and only a limited crystalloid bolus. Reassess after every bolus.',
        caption: '*Stop the bleeding.* Restore volume: blood products early.',
        chips: [
          { text: 'Control the source', tone: 'good', at: 0.8, help: 'Direct pressure, tourniquet, pelvic binder, surgery or interventional radiology. Fluids cannot out-run an uncontrolled bleed.' },
          { text: 'Reassess after every bolus', tone: 'info', at: 5, help: 'After each bolus recheck HR, BP/MAP, mental status, skin and capillary refill, urine output and lactate. Watch for fluid overload.' }
        ],
        labels: [
          { at: 'vessels.tear', text: 'Bleeding controlled', tone: 'good', from: 2.6 },
          { at: 'vessels.ivBlood', text: 'Blood products early for hemorrhage', tone: 'bad', from: 1.6 },
          { at: 'vessels.ivFluid', text: 'Isotonic crystalloid (limited bolus)', tone: 'info', from: 2.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'uo'],
        camera: { relativeTo: 'vessels.tear', pos: [[-30, 26, 52], [-16, 15, 36]], look: [[-6, 5, 0], [-3, 3, 0]], fov: 46 },
        env: Object.assign({}, OUTSIDE, { alarm: { to: 0, at: [2, 4] } }),
        actors: {
          vessels: {
            tear: { to: 0, at: [0.6, 2.8] }, seal: { keys: [[0.6, 0], [2.6, 1], [9, 0.55]] }, bleed: { to: 0, at: [0.2, 1.6] },
            ivBlood: { to: 1, at: [0.8, 2.2] }, ivFluid: { to: 1, at: [1.4, 2.8] }, symp: { to: 0, at: [3, 6] },
            density: { to: 0.95, at: [3, 8.5] }, radius: { to: 0.95, at: [3, 8.5] }, glow: { to: 1, at: [3, 8] }, pulse: { to: 0.05, at: [3, 8] }, speed: { to: 14, at: [3, 8] },
            'brain.glow': { to: 1, at: [3.5, 7] }, 'heart.glow': { to: 1, at: [3.5, 7] }, 'gut.glow': { to: 0.9, at: [4.5, 8.5] }, 'kidney.glow': { to: 0.9, at: [4.7, 8.7] }, 'skin.glow': { to: 0.85, at: [5, 9] },
            'brain.flow': { to: 1, at: [3.5, 7] }, 'heart.flow': { to: 1, at: [3.5, 7] }, 'gut.flow': { to: 0.9, at: [4.5, 8.5] }, 'kidney.flow': { to: 0.9, at: [4.7, 8.7] }, 'skin.flow': { to: 0.85, at: [5, 9] },
            'gut.radius': { to: 0.95, at: [4.5, 8.5] }, 'kidney.radius': { to: 0.95, at: [4.7, 8.7] }, 'skin.radius': { to: 0.9, at: [5, 9] }
          }
        },
        vitals: { hr: [140, 130, 118], sbp: [80, 90, 98], dbp: [50, 58, 64], uo: [0.1, 0.2, 0.3] }
      },
      {
        id: 'recover', title: 'Perfusion returns', duration: 8, cut: true,
        narration: 'Perfusion returns. The heart slows, the cells get oxygen again, and lactate clears. Aim for a mean arterial pressure of sixty-five or more, and a urine output of at least half a milliliter per kilo per hour.',
        caption: 'Perfusion returns: the heart slows, cells get O₂, lactate clears.',
        chips: [
          { text: 'MAP ≥ 65', tone: 'good', at: 1.5 },
          { text: 'UO ≥ 0.5 mL/kg/h', tone: 'good', at: 2.5 },
          { text: 'Lactate ↓', tone: 'good', at: 3.5, help: 'A falling lactate (lactate clearance) is a sign that tissue perfusion is improving. Recheck it.' }
        ],
        labels: [
          { at: 'cell.o2', text: 'O₂ back', tone: 'o2', from: 0.8 },
          { at: 'cell.mito', text: 'ATP restored', tone: 'good', from: 3 }
        ],
        hudShow: ['hr', 'bp', 'map', 'lac', 'uo'],
        camera: { relativeTo: 'cell.center', pos: [[-5, 3, 20], [1, 2.5, 18]], look: [[-1.5, -0.5, 0], [-1, -0.5, 0]], fov: 44 },
        env: Object.assign({}, OUTSIDE, { bg: '#04030d', fogColor: '#05040f', fog: 0.014, key: 2.4, rim: 2.6, bloom: 0.85, alarm: 0 }),
        actors: {
          vessels: { on: 0 }, dustV: { on: 0 }, cell: {
            on: 1, o2: { to: 1, at: [0, 2] }, flow: { to: 1, at: [0, 2] }, mito: { to: 1, at: [1, 3.5] }, lactate: { to: 0.12, at: [2, 7] },
            influx: { to: 0, at: [0, 2] }, swell: { to: 0, at: [1, 6] }, wobble: { to: 0.02, at: [1, 5] }, rupture: 1
          }, dustC: { on: 1 }
        },
        vitals: { hr: [118, 104, 95], sbp: [98, 106, 112], dbp: [64, 68, 70], lac: [6, 3.5, 1.9], uo: [0.3, 0.5, 0.6] }
      },
      {
        id: 'end', title: 'Takeaways', duration: 6, cut: true, hold: true,
        narration: 'Three takeaways. Tachycardia and a narrowing pulse pressure come early, while the blood pressure can still look normal. Hypotension comes late. And the fix is to stop the bleeding, and restore volume.',
        hudShow: ['hr', 'bp', 'map', 'uo'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 9, from: 0.5, speed: 0.12, height: 1.4 }, look: [[0, 0.3, 0]], fov: 42 },
        env: Object.assign({}, OUTSIDE, { bg: '#060103', fog: 0.02, key: 1.2, rim: 2.6, bloom: 0.6, alarm: 0 }),
        actors: { cell: { on: 0 }, dustC: { on: 0 }, heart: { on: 1, fill: 0.98, amp: 1, sv: 0.9 }, dustH: { on: 1 } },
        vitals: { hr: 92, sbp: 114, dbp: 72, uo: 0.7 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Early signs:* tachycardia + narrowing pulse pressure, cool pale skin, less urine. The BP can still look normal.',
            '*Hypotension is a late sign.* Don’t wait for it.',
            '*Stop the bleeding + restore volume* (blood products early in hemorrhage). Reassess after every bolus.'
          ],
          links: [{ text: 'Explore the bedside →', href: 'hypovolemic.html#bedside' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.hypovolemic = data;
})();
