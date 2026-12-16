/*
 * Cardiogenic shock: "When the pump fails" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js). Actors: engine built-ins, cardio actors
 * (assets/cardio/journey-actors-cardio.js: lvChamber, acsHeart, coronaryArtery, plateletClot, pciKit, pulmCircuit, alveoli,
 * hfBody, hfHeart) and shock actors (assets/shock/journey-actors-shock.js: csAkinesis, csSpiral, csInfusion, csMcs).
 * Teaching values only, illustrative, not to scale. Fictional patient.
 * Sources: Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. Elsevier; 2023.
 * van Diepen S, Katz JN, Albert NM, et al. Contemporary management of cardiogenic shock: a scientific statement from the
 * American Heart Association. Circulation. 2017;136(16):e232-e268. Rao SV, O'Donoghue ML, Ruel M, et al. 2025
 * ACC/AHA/ACEP/NAEMSP/SCAI guideline for the management of patients with acute coronary syndromes. Circulation.
 * 2025;151(13):e771-e862. Naidu SS, Baran DA, Jentzer JC, et al. SCAI SHOCK stage classification expert consensus
 * update. J Am Coll Cardiol. 2022;79(9):933-946. Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care.
 * 8th ed. Elsevier; 2023.
 */
(function () {
  'use strict';

  // look presets
  var OUT = { bg: '#070206', fogColor: '#080208', fog: 0.012, head: 0, key: 1.5, rim: 3.4, hemi: 0.32, bloom: 0.7, bloomThreshold: 0.6, exposure: 1.05, alarm: 0, flash: 0 };
  var IN = { bg: '#1a0206', fogColor: '#240309', fog: 0.045, head: 1.6, key: 0.35, rim: 0.3, hemi: 0.24, bloom: 0.6, bloomThreshold: 0.62, exposure: 1.0, alarm: 0, flash: 0 };
  var LUMEN = { bg: '#1a0206', fogColor: '#260309', fog: 0.04, head: 1.7, key: 0.3, rim: 0.25, hemi: 0.22, bloom: 0.6, bloomThreshold: 0.6, exposure: 0.98, alarm: 0, flash: 0 };
  var LUNG = { bg: '#0a0610', fogColor: '#0c0612', fog: 0.014, head: 0.4, key: 1.6, rim: 2.6, hemi: 0.4, bloom: 0.75, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.008, head: 0.3, key: 1.5, rim: 2.2, hemi: 0.35, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var VOID = { bg: '#06020a', fogColor: '#07020b', fog: 0.012, head: 0.2, key: 1.4, rim: 2.4, hemi: 0.3, bloom: 0.95, bloomThreshold: 0.5, exposure: 1.05, alarm: 0, flash: 0 };
  var LAB = { bg: '#050812', fogColor: '#060914', fog: 0.008, head: 0.4, key: 1.7, rim: 2.6, hemi: 0.4, bloom: 0.8, bloomThreshold: 0.58, exposure: 1.05, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  // which actors are visible in each place
  var ALL = ['lv', 'akin', 'heart', 'dustH', 'pulm', 'dustP', 'alv', 'dustA', 'body', 'bheart', 'spiral', 'dustS', 'lad', 'clot', 'pci', 'inf', 'heart2', 'dustI', 'mcs', 'dustM'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };

  var data = {
    id: 'cardiogenic',
    title: 'Cardiogenic shock: when the pump fails',
    kicker: 'Cardiogenic shock',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.5,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/cardiogenic/', ext: 'mp3' }
    },

    actors: {
      lv: { type: 'lvChamber', position: [0, 0, 0], efPos: [-3.0, 0.4, -2.4] },
      akin: { type: 'csAkinesis', position: [0, 0, 0], dir: [-0.8, -0.5, -0.1], radius: 1.15 },
      heart: { type: 'acsHeart', position: [0, -2, -400], scale: 3, occlusionY: 0.42 },
      dustH: { type: 'dust', position: [0, 0, -400], size: 40, count: 200, color: '#ff7a8a', seed: 5 },
      pulm: { type: 'pulmCircuit', position: [400, 0, 0] },
      dustP: { type: 'dust', position: [400, 0, 0], size: 40, count: 170, color: '#ff8a9a', seed: 6 },
      alv: { type: 'alveoli', position: [-400, 0, 0] },
      dustA: { type: 'dust', position: [-400, 0, 0], size: 34, count: 150, color: '#9ac8ff', seed: 7 },
      body: { type: 'hfBody', position: [0, 0, 400], heartAt: [0.25, 3.55, 0.3] },
      bheart: { type: 'hfHeart', position: [0.25, 3.3, 400.3], scale: 0.45 },
      spiral: { type: 'csSpiral', position: [0, 400, 0] },
      dustS: { type: 'dust', position: [0, 400, 0], size: 46, count: 200, color: '#ff6a7a', seed: 9 },
      lad: {
        type: 'coronaryArtery', id: 'lad', position: [0, -400, 0], radius: 3, cells: 560,
        path: [[-64, -4, 3], [-44, -0.8, 0.8], [-26, 0, 0], [-9, 0, 0], [9, 0, 0], [26, 0, 0], [44, -1.2, 1.2], [64, 2.6, -2]],
        plaqueAt: [0, 0, 0], plaqueDir: [0, -1, 0], plaqueDepth: 3.4, plaqueLength: 4.6
      },
      clot: { type: 'plateletClot', artery: 'lad', position: [0, -400, 0], count: 150, flowCount: 46 },
      pci: { type: 'pciKit', artery: 'lad', position: [0, -400, 0] },
      inf: { type: 'csInfusion', position: [400, 400, 0] },
      heart2: { type: 'acsHeart', position: [400, 398, 0], scale: 3, occlusionY: 0.42 },
      dustI: { type: 'dust', position: [400, 400, 0], size: 50, count: 170, color: '#9ab8ff', seed: 10 },
      mcs: { type: 'csMcs', position: [-400, 400, 0] },
      dustM: { type: 'dust', position: [-400, 400, 0], size: 46, count: 170, color: '#ff8a9a', seed: 12 }
    },

    env: OUT,

    hud: {
      title: 'Monitor · lead V3',
      ecgHeight: 30,
      init: { hr: 112, sbp: 96, dbp: 62, ci: 2.1, pawp: 19, lac: 2.4, uo: 0.4, st: 3 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Sinus tachycardia is the body trying to hold cardiac output (CO = HR × SV) up when stroke volume falls; it also shortens diastole (less coronary filling time) and raises myocardial O₂ demand.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff5a6a', help: 'Arterial pressure. Cardiogenic shock: SBP < 90 mmHg for ≥ 30 min, or vasopressors/inotropes/mechanical support needed to keep it ≥ 90, with signs of hypoperfusion. The mini ECG shows ST elevation from the anterior MI.' },
        { key: 'map', label: 'MAP', unit: 'mmHg', calc: 'map', color: '#ff8f9b', hot: [65, null], meter: { min: 30, max: 110, mark: 65 }, help: 'Mean arterial pressure ≈ DBP + ⅓ (SBP − DBP). Usual target ≥ 65 mmHg. The tick marks 65.' },
        { key: 'ci', label: 'CI', unit: 'L/min/m²', digits: 1, color: '#7cc8ff', hot: [2.2, null], meter: { min: 0, max: 4.5, mark: 2.2 }, help: 'Cardiac index = cardiac output ÷ body surface area. Normal 2.5–4.0 L/min/m². Cardiogenic shock: CI < 2.2 (classically ≤ 1.8 without support). The tick marks 2.2.' },
        { key: 'pawp', label: 'PAWP', unit: 'mmHg', color: '#ffa94d', hot: [null, 18], meter: { min: 0, max: 40, mark: 18 }, help: 'Pulmonary artery wedge pressure ≈ left atrial / LV filling pressure. Normal about 8–12 mmHg. Cardiogenic shock: high (> 15–18 mmHg) because the weak LV cannot empty. The tick marks 18.' },
        { key: 'lac', label: 'Lact', unit: 'mmol/L', digits: 1, color: '#d4ff3a', hot: [null, 2], meter: { min: 0, max: 10, mark: 2 }, help: 'Serum lactate. > 2 mmol/L suggests tissue hypoperfusion (anaerobic metabolism). Trend it: falling lactate = perfusion is improving.' },
        { key: 'uo', label: 'UO', unit: 'mL/kg/h', digits: 1, color: '#f4d35e', hot: [0.5, null], meter: { min: 0, max: 1.5, mark: 0.5 }, help: 'Urine output: a window on kidney perfusion. Target ≥ 0.5 mL/kg/h in adults. The tick marks 0.5.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'The pump fails', duration: 12, still: 8,
        narration: [
          { at: 0.3, text: 'A massive anterior heart attack. The L-A-D is blocked, and a large part of the left ventricle has stopped moving.' },
          { at: 8.2, text: 'This is cardiogenic shock: the pump fails.' }
        ],
        caption: [
          { at: 0, text: 'Large *anterior MI*: the LAD is blocked.' },
          { at: 4.2, text: 'A big part of the LV wall is *grey and akinetic*.' },
          { at: 8.2, text: '*Cardiogenic shock:* the pump fails.' }
        ],
        chips: [
          { text: 'Anterior STEMI: V1–V4', tone: 'bad', at: 2.5, help: 'An occluded LAD causes ST elevation in the anterior leads (V1–V4). Acute MI with LV failure is the most common cause of cardiogenic shock; others: RV infarct, papillary muscle rupture (acute MR), ventricular septal rupture, free-wall rupture/tamponade, myocarditis, end-stage cardiomyopathy.' },
          { text: 'Akinetic = no movement', tone: 'warn', at: 5.5, help: 'Wall-motion terms on echo: hypokinetic (moves weakly), akinetic (does not move), dyskinetic (bulges outward in systole). Losing about 40 % or more of the LV muscle is the classic set-up for cardiogenic shock.' }
        ],
        labels: [
          { at: 'akin.patch', text: 'Akinetic wall (LAD territory)', tone: 'warn', from: 4.4 },
          { at: 'lv.mitral', text: 'Mitral valve', tone: 'info', from: 1.2, to: 4.2 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'pawp'],
        camera: { relativeTo: 'lv.center', pos: [[2.2, 0.6, 4.6], [1.6, 1.2, 4.0]], look: [[-1.2, 4.6, -0.2], [-2.6, -2.4, -0.4]], fov: 64,
          portrait: { pos: [[2.4, 0.4, 4.9], [1.9, 1.0, 4.5]], fov: 78 } },
        env: IN,
        actors: only(['lv', 'akin'], { lv: { amp: 0.2, dilate: 0.94, eject: 0.08, swirl: 0.5, ef: 20, efShow: { keys: [[0, 0], [8.2, 0], [9.4, 1]] } }, akin: { amp: 0.2, dilate: 0.94, akin: { keys: [[2.6, 0], [5, 1]] } } }),
        vitals: { hr: 112, sbp: 96, dbp: 62, ci: 2.1, pawp: 19, lac: 2.4, uo: 0.4, st: 3 }
      },
      {
        id: 'squeeze', title: 'The squeeze fails', duration: 13, cut: true,
        narration: [
          { at: 0.3, text: 'A clot plugs the L-A-D. Lose about forty percent of the ventricle, and the squeeze fails.' },
          { at: 7.3, text: 'Stroke volume and cardiac output fall, and the pressure drops.' }
        ],
        caption: [
          { at: 0, text: '*Clot in the LAD* → about 40 % of the LV stops working.' },
          { at: 7.3, text: '*SV ↓ → CO/CI ↓ → MAP ↓*' }
        ],
        chips: [
          { text: 'CI < 2.2 · PAWP > 18 · SBP < 90', tone: 'bad', at: 7.4, help: 'Cardiogenic shock profile: SBP < 90 mmHg (or MAP < 65) for ≥ 30 min or needing drugs/devices to keep it up, cardiac index < 2.2 L/min/m², PAWP > 15–18 mmHg, plus hypoperfusion (cool skin, oliguria, altered mentation, lactate > 2). CVP may be high, SVR is high, SvO₂ is low.' },
          { text: 'CO = HR × SV', tone: 'info', at: 9.5, help: 'Cardiac output = heart rate × stroke volume (normal CO 4–8 L/min). In pump failure, SV falls because contractility is lost; tachycardia can only partly compensate and costs O₂.' }
        ],
        labels: [
          { at: 'heart.occl', text: 'Clot: occluded LAD', tone: 'bad', from: 0.8 },
          { at: 'heart.territory', text: 'Dead, akinetic muscle', tone: 'warn', from: 3.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'pawp'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 15, from: 0.75, to: 0.2, height: [3.5, 2.2] }, look: [[0.4, -1.4, 0]], fov: 44 },
        env: OUT,
        actors: only(['heart', 'dustH'], { heart: { clot: 1, flow: 0, isch: 1, reperf: 0, stent: 0, vf: 0, amp: { keys: [[0, 0.6], [7, 0.6], [11, 0.32]] }, glow: { keys: [[0, 1], [11, 0.75]] }, fill: 1 } }),
        vitals: { hr: [112, 116, 118], sbp: { keys: [[0, 96], [6.8, 92], [11.5, 82]] }, dbp: { keys: [[0, 62], [6.8, 60], [11.5, 54]] }, ci: { keys: [[0, 2.1], [6.8, 2.0], [11.5, 1.7]] }, pawp: [19, 21], st: 3 }
      },
      {
        id: 'backward', title: 'Backward: the lungs', duration: 9.5, cut: true,
        narration: 'Blood the weak ventricle can’t eject backs up into the lungs. The wedge pressure climbs above eighteen.',
        caption: [
          { at: 0, text: 'Backward failure: blood *backs up into the lungs*.' },
          { at: 5.2, text: '*PAWP > 18 mmHg* = pulmonary congestion.' }
        ],
        chips: [
          { text: 'PAWP ↑ = LV can’t empty', tone: 'bad', at: 5.6, help: 'The wedge pressure reflects left atrial and LV end-diastolic pressure (normal about 8–12 mmHg). In cardiogenic shock it is high; in hypovolemic shock it is low. That difference is a classic exam discriminator.' }
        ],
        labels: [
          { at: 'pulm.lv', text: 'Failing LV', tone: 'bad', from: 0.6, to: 3.6 },
          { at: 'pulm.la', text: 'Left atrium', tone: 'warn', from: 2.6 },
          { at: 'pulm.cap', text: 'Lung capillaries', tone: 'bad', from: 4.6 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'pawp'],
        camera: { relativeTo: 'pulm.center', pos: [[0.5, -1.2, 21], [3.5, 1.2, 17], [10.5, 6.5, 11]], look: [[0, -1.5, 0], [3, 1.2, 0], [11.5, 5.6, 0]], fov: 48,
          portrait: { pos: [[0.5, -1.5, 34], [4, 1.5, 27], [11, 7, 17]], look: [[0, -1.5, 0], [3.4, 1.4, 0], [11.8, 5.8, 0]] } },
        env: LUNG,
        actors: only(['pulm', 'dustP'], { pulm: { amp: 0.22, flow: 0.7, press: { keys: [[0, 0.1], [3, 0.4], [6.5, 0.85], [9.5, 1]] }, leak: { keys: [[7.5, 0], [9.8, 0.35]] } } }),
        vitals: { pawp: { keys: [[0, 21], [4, 23], [7, 27], [9.5, 28]] }, hr: [118, 120], sbp: [82, 80], dbp: [54, 52], ci: 1.7 }
      },
      {
        id: 'lungs', title: 'The alveoli flood', duration: 8.5, cut: true,
        narration: 'Fluid floods the alveoli: crackles, low oxygen, sometimes pink, frothy sputum.',
        caption: [
          { at: 0, text: 'Fluid *floods the alveoli*.' },
          { at: 3.2, text: '*Crackles*, hypoxemia, pink frothy sputum.' }
        ],
        chips: [
          { text: 'O₂ · NIPPV or intubate', tone: 'good', at: 4.2, help: 'Pulmonary edema in shock: give O₂ for SpO₂ < 90 %; noninvasive positive pressure if the patient can protect the airway and BP allows; intubate for failure or worsening mentation (positive pressure lowers preload and LV afterload, but induction can drop the BP).' }
        ],
        labels: [
          { at: 'alv.fluid', text: 'Alveolar flooding', tone: 'bad', from: 2 },
          { at: 'alv.o2', text: 'O₂ blocked', tone: 'warn', from: 4.6 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'pawp'],
        camera: { relativeTo: 'alv.center', pos: [[1.5, 2.6, 15.5], [3.2, 2.2, 12.5]], look: [[0, 0.4, 0], [0.2, 0.2, 0]], fov: 46 },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { press: 1, flow: 0.5, leak: { keys: [[0, 0.5], [1, 1], [8, 0.8]] }, interst: { keys: [[0, 0.3], [3, 1]] }, flood: { keys: [[0.8, 0], [7.8, 0.7]] }, o2: { keys: [[0, 0.9], [7.5, 0.2]] }, crackle: { keys: [[2.6, 0], [3.8, 1]] } } }),
        vitals: { pawp: [28, 30], hr: [120, 122], sbp: 80, dbp: 52, ci: 1.7 }
      },
      {
        id: 'forward', title: 'Forward: the organs starve', duration: 15.5, cut: true,
        narration: [
          { at: 0.3, text: 'Forward, too little blood reaches the organs. Confusion. Cold, clammy skin. Almost no urine.' },
          { at: 9.5, text: 'Starved cells switch to anaerobic metabolism, and lactate climbs.' }
        ],
        caption: [
          { at: 0, text: 'Forward failure: *low flow* to the organs.' },
          { at: 2.6, text: 'Brain: *confusion* · Skin: *cold, clammy* · Kidneys: *oliguria*' },
          { at: 9.5, text: 'Anaerobic metabolism: *lactate ↑*' }
        ],
        chips: [
          { text: 'Cold + wet', tone: 'bad', at: 3.4, help: 'Hemodynamic profile of cardiogenic shock: “cold” (low perfusion: cool, mottled skin, weak pulses, narrow pulse pressure, confusion, low urine output) and usually “wet” (congestion: crackles, high PAWP, JVD).' },
          { text: 'UO < 0.5 mL/kg/h', tone: 'warn', at: 6.2, help: 'Oliguria reflects low renal perfusion; acute kidney injury follows if shock persists. Track hourly urine output via an indwelling catheter.' },
          { text: 'Lactate > 2 = hypoperfusion', tone: 'bad', at: 10.2, help: 'Without enough O₂, cells make ATP by anaerobic glycolysis and lactate accumulates (metabolic acidosis). Rising lactate despite treatment is a sign of worsening shock (SCAI stage C → D/E).' }
        ],
        labels: [
          { at: 'body.brain', text: 'Confusion', tone: 'warn', from: 2.4 },
          { at: 'body.legs', text: 'Cold, clammy skin', tone: 'info', from: 3.8 },
          { at: 'body.kidney', text: 'UO ↓', tone: 'bad', from: 5.4 }
        ],
        hudShow: ['hr', 'map', 'ci', 'lac', 'uo'],
        camera: { relativeTo: 'body.center', pos: [[2.4, 0.6, 18.5], [0.3, 0.1, 17], [-1.3, -0.1, 18]], look: [[0, -1.7, 0], [0, -1.9, 0], [0, -1.9, 0]], fov: 52,
          portrait: { pos: [[3.0, 1.6, 27], [0.3, 1.3, 25], [-1.5, 1.2, 26]], look: [[0, -1.6, 0], [0, -1.6, 0], [0, -1.6, 0]], fov: 64 } },
        env: BODY,
        actors: only(['body', 'bheart'], {
          body: { holo: 1, wet: 0.7, venous: 0.6, jvd: 0.3, liver: 0, edema: 0, venodil: 0, nitro: 0, sns: 0, raas: 0, adh: 0, kidney: { keys: [[4.6, 0], [6, 0.9]] }, constrict: 0.25, retain: 0, cycle: 0 },
          bheart: { dilate: 0.3, amp: 0.25, glow: 0.8, stretch: 0.1, rv: 0, bnp: 0, shield: 0, p1: 0, p2: 0, p3: 0, p4: 0, attack: 0 }
        }),
        vitals: { lac: { keys: [[0, 2.4], [9.5, 3.2], [15, 5.2]] }, uo: { keys: [[0, 0.4], [6, 0.2]] }, hr: 122, sbp: [80, 78], dbp: [52, 50], ci: [1.7, 1.6], pawp: 30 }
      },
      {
        id: 'spiral', title: 'The death spiral', duration: 14, cut: true,
        narration: [
          { at: 0.3, text: 'Now the death spiral. Low pressure in the aorta means less blood into the coronary arteries.' },
          { at: 7.6, text: 'More ischemia, a weaker squeeze, even lower pressure: around and down.' }
        ],
        caption: [
          { at: 0, text: 'The *death spiral*.' },
          { at: 2.4, text: 'Aortic diastolic pressure ↓ → *coronary perfusion ↓*' },
          { at: 7.6, text: '*Ischemia ↑ → contractility ↓ → CO ↓ → MAP ↓*, again.' }
        ],
        chips: [
          { text: 'CPP = DBP − LVEDP', tone: 'warn', at: 4.4, help: 'The LV is perfused mainly in diastole. Coronary perfusion pressure ≈ aortic diastolic pressure − LV end-diastolic pressure (PAWP). Shock lowers the DBP while the failing LV raises LVEDP, so CPP falls from both sides; tachycardia also shortens diastole.' },
          { text: 'Break the spiral early', tone: 'good', at: 10.5, help: 'The vicious cycle explains why cardiogenic shock is so lethal and why treatment aims at all of it at once: reperfuse the culprit artery, restore MAP, support contractility, and unload the LV.' }
        ],
        labels: [
          { at: 'spiral.n1', text: 'CO ↓', tone: 'warn', from: 1.2 },
          { at: 'spiral.n2', text: 'MAP / DBP ↓', tone: 'warn', from: 2.6 },
          { at: 'spiral.n3', text: 'Coronary flow ↓', tone: 'bad', from: 4.2 },
          { at: 'spiral.n4', text: 'Ischemia ↑', tone: 'bad', from: 7.8 },
          { at: 'spiral.n5', text: 'Contractility ↓', tone: 'bad', from: 9.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'lac'],
        camera: { relativeTo: 'spiral.center', pos: [[0, 6.5, 24], [0, 1.5, 21.5], [0, -1, 19.5]], look: [[0, 1.8, 0], [0, 0.2, 0], [0, -1.6, 0]], fov: 52,
          portrait: { pos: [[0, 6, 34], [0, 2, 31], [0, -0.5, 29]], look: [[0, 1.2, 0], [0, 0, 0], [0, -1.2, 0]], fov: 62 } },
        env: VOID,
        actors: only(['spiral', 'dustS'], { spiral: { reveal: { keys: [[0.4, 0], [1.4, 0.14], [2.8, 0.3], [4.4, 0.5], [8, 0.7], [9.6, 0.9], [12, 1]] }, speed: 1, spin: 0.1, sink: 1, glow: 1 } }),
        vitals: { sbp: { keys: [[0, 78], [13, 72]] }, dbp: { keys: [[0, 50], [13, 44]] }, ci: { keys: [[0, 1.6], [13, 1.4]] }, hr: [122, 126], lac: [5.2, 6.1], pawp: 30 }
      },
      {
        id: 'fightback', title: 'The body fights back (wrong)', duration: 11.5, cut: true,
        narration: 'The body fights back the wrong way. Nerves and hormones clamp the arteries. Afterload rises, and the weak heart pumps even less.',
        caption: [
          { at: 0, text: '*SNS + RAAS* switch on: vasoconstriction.' },
          { at: 6.6, text: '*Afterload (SVR) ↑* → the weak LV ejects even less.' }
        ],
        chips: [
          { text: 'SVR ↑ (normal 800–1,200)', tone: 'warn', at: 4.6, help: 'Systemic vascular resistance is high in cardiogenic (and hypovolemic and obstructive) shock, and low in distributive shock. Normal SVR is about 800–1,200 dynes·s·cm⁻⁵. A failing LV is very sensitive to afterload: every bit of extra resistance lowers stroke volume.' },
          { text: 'Na⁺ + water kept → PAWP ↑', tone: 'bad', at: 8.6, help: 'Renin–angiotensin–aldosterone and ADH retain salt and water, which adds preload to a heart that cannot use it: more congestion, higher wedge pressure.' }
        ],
        labels: [
          { at: 'body.spine', text: 'SNS: norepinephrine', tone: 'warn', from: 2.2, to: 6 },
          { at: 'body.kidney', text: 'RAAS', tone: 'warn', from: 3.4, to: 7.4 },
          { at: 'body.artery', text: 'Vasoconstriction', tone: 'bad', from: 5.4 },
          { at: 'body.cycle', text: 'Afterload ↑', tone: 'bad', from: 7.6 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'pawp'],
        camera: { relativeTo: 'body.center', pos: [[2.2, 0.9, 11.5], [-1.4, 0.5, 10.2], [0.2, 0.5, 11.4]], look: [[0, -0.9, 0], [0, -1.1, 0], [0, -1.0, 0]], fov: 46,
          portrait: { pos: [[3.34, 3.84, 17.5], [-2.13, 3.33, 15.5], [0.3, 3.28, 17.3]], look: [[0, 1.1, 0], [0, 0.9, 0], [0, 1.0, 0]], fov: 60 } },
        env: BODY,
        actors: only(['body', 'bheart'], {
          body: { holo: 1, wet: 0.7, venous: 1, jvd: 0.3, sns: { keys: [[1.6, 0], [3, 1]] }, raas: { keys: [[3, 0], [4.4, 1]] }, adh: { keys: [[4, 0], [5.2, 0.8]] }, kidney: { keys: [[3, 0.9], [4.4, 1]] }, constrict: { keys: [[4.8, 0.25], [7.4, 1]] }, retain: { keys: [[6.6, 0], [9, 1]] }, cycle: { keys: [[7.4, 0], [8.8, 1]] } },
          bheart: { dilate: 0.3, amp: 0.25, glow: 0.8, stretch: 0.2, attack: { keys: [[6, 0], [8, 0.8]] } }
        }),
        vitals: { hr: [126, 128], sbp: { keys: [[0, 72], [7, 76], [11, 76]] }, dbp: { keys: [[0, 44], [7, 48], [11, 48]] }, ci: { keys: [[0, 1.4], [6.6, 1.4], [11, 1.3]] }, pawp: [30, 32], lac: 6.1 }
      },
      {
        id: 'cath', title: 'Rescue 1: open the artery', duration: 13.5, cut: true,
        narration: [
          { at: 0.3, text: 'Rescue one: open the artery. In the cath lab, a balloon and a stent restore flow.' },
          { at: 7.5, text: 'Early revascularization is what saves lives in cardiogenic shock.' }
        ],
        caption: [
          { at: 0, text: 'Cath lab: *wire → balloon → stent*.' },
          { at: 7.5, text: '*Emergency revascularization* saves lives.' }
        ],
        chips: [
          { text: 'Emergency PCI (or CABG)', tone: 'good', at: 2.2, help: 'MI with cardiogenic shock: emergency revascularization of the culprit artery (PCI, or CABG when PCI is not feasible) regardless of time from symptom onset (SHOCK trial; 2025 ACC/AHA ACS guideline). Transfer to a PCI-capable center if needed.' },
          { text: 'Culprit vessel only', tone: 'info', at: 8.6, help: 'In MI with cardiogenic shock, open the culprit lesion only at the first procedure; routine multivessel PCI of non-culprit arteries at that time increased death or kidney failure (CULPRIT-SHOCK) and is not recommended.' }
        ],
        labels: [
          { at: 'pci.wire', text: 'Guidewire', tone: 'info', from: 1 },
          { at: 'pci.balloon', text: 'Balloon', tone: 'info', from: 3.8 },
          { at: 'pci.stent', text: 'Stent', tone: 'good', from: 6.6 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'pawp'],
        camera: { relativeTo: 'lad.center', pos: [[-16, 2.0, 1.8], [-12.5, 1.9, 2.2], [-15, 1.3, 1.6]], look: [[0, 0.3, 0], [0, 0.2, 0], [5, 0, 0]], fov: 58,
          portrait: { pos: [[-18, 1.9, 1.5], [-14.5, 1.8, 1.9], [-17, 1.3, 1.4]] } },
        env: LUMEN,
        actors: only(['lad', 'clot', 'pci'], {
          pci: { wire: { keys: [[0.3, 0], [2.8, 1]] }, balloon: { keys: [[2.6, 0], [4.4, 1], [7.4, 1], [9.0, 0]] }, inflate: { keys: [[4.6, 0], [5.6, 1], [6.8, 1], [7.6, 0]] }, stent: { keys: [[2.6, 1]] }, expand: { keys: [[4.6, 0], [5.6, 1]] } },
          lad: { occl: { keys: [[0, 1], [6, 1], [8.4, 0]] }, flatten: { keys: [[4.6, 0], [5.8, 1]] }, rush: { keys: [[6, 0], [7.8, 1], [12.5, 0.3]] }, rupture: 1, stress: 0, plaque: 1, density: 0.5 },
          clot: { grow: { keys: [[0, 1], [4.6, 1], [5.8, 0.12]] }, squash: { keys: [[4.6, 0], [5.8, 1]] }, stick: { keys: [[0, 1], [4.8, 1], [5.8, 0]] }, act: 1, fibrin: { keys: [[0, 1], [4.8, 1], [5.8, 0]] }, trap: { keys: [[0, 1], [4.8, 1], [5.8, 0]] }, flowPl: 1, calm: 0 }
        }),
        vitals: { st: { keys: [[0, 3], [7, 3], [12, 1.4]] }, ci: { keys: [[0, 1.3], [8, 1.4], [12.5, 1.5]] }, hr: [126, 124], sbp: [76, 78], dbp: [48, 48], pawp: 30 }
      },
      {
        id: 'drugs', title: 'Rescue 2: pressure + pump', duration: 13.5, cut: true,
        narration: [
          { at: 0.3, text: 'Rescue two: support pressure and pump. Norepinephrine squeezes the vessels and brings the MAP back to sixty-five.' },
          { at: 9.4, text: 'Dobutamine makes each beat stronger.' }
        ],
        caption: [
          { at: 0, text: '*Norepinephrine:* α₁ vasoconstriction → *MAP ≥ 65*.' },
          { at: 9.4, text: '*Dobutamine:* β₁ → contractility ↑ → *CI ↑*.' }
        ],
        chips: [
          { text: 'Norepinephrine first', tone: 'good', at: 3.4, help: 'Norepinephrine is the usual first-line vasopressor in cardiogenic shock (fewer arrhythmias than dopamine). Titrate to MAP ≥ 65 mmHg. Central line preferred; watch for extravasation (phentolamine per protocol), arrhythmias, and cold limbs.' },
          { text: 'Dobutamine / milrinone', tone: 'info', at: 10, help: 'Inotropes raise contractility and CI. Dobutamine (β₁) can cause tachycardia, arrhythmias, more myocardial O₂ demand and some vasodilation (hypotension). Milrinone (PDE-3 inhibitor) also vasodilates and lowers PAWP; it is renally cleared. Avoid large fluid boluses when the lungs are wet.' }
        ],
        labels: [
          { at: 'inf.artery', text: 'α₁: vessels squeeze', tone: 'warn', from: 4.2 },
          { at: 'inf.heart', text: 'β₁: stronger beat', tone: 'info', from: 10 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'pawp'],
        camera: { relativeTo: 'inf.center', pos: [[-6, 2.5, 21], [-2.5, 1, 22.5], [3, 1.5, 21]], look: [[-6.5, -0.5, 0], [-3, 0, 0], [2.5, 0.5, 0]], fov: 52,
          portrait: { pos: [[-3, 1.5, 44], [0, 1, 46], [2.5, 1.5, 42]], look: [[-2.5, -0.5, 0], [0, 0, 0], [2, 0.5, 0]], fov: 66 } },
        env: LAB,
        actors: only(['inf', 'heart2', 'dustI'], {
          inf: { bags: { keys: [[0, 0], [1, 1]] }, ne: { keys: [[1.4, 0], [3, 1]] }, tone: { keys: [[3.6, 0], [7, 1]] }, dob: { keys: [[9, 0], [10.2, 1]] } },
          heart2: { clot: 0, flow: 1, stent: 1, isch: 0.9, reperf: 0.4, vf: 0, fill: 1, amp: { keys: [[0, 0.32], [10, 0.32], [13, 0.75]] }, glow: { keys: [[0, 0.75], [10, 0.75], [13, 1.1]] } }
        }),
        vitals: { sbp: { keys: [[0, 78], [3.6, 80], [8.4, 96], [12.5, 100]] }, dbp: { keys: [[0, 48], [3.6, 50], [8.4, 61], [12.5, 62]] }, ci: { keys: [[0, 1.5], [10, 1.6], [13, 2.0]] }, hr: [124, 122, 120], pawp: [30, 28], st: 1.2 }
      },
      {
        id: 'mcs', title: 'Rescue 3: mechanical support', duration: 21, cut: true,
        narration: [
          { at: 0.3, text: 'Rescue three: mechanical support. A small axial pump crosses the aortic valve and moves blood from the ventricle into the aorta, unloading the heart.' },
          { at: 11.2, text: 'Or a balloon pump: it inflates in diastole to push blood into the coronaries, and deflates just before systole to cut afterload.' }
        ],
        caption: [
          { at: 0, text: '*Microaxial pump* (Impella-type) across the aortic valve.' },
          { at: 5, text: 'LV → pump → aorta: *unloads the LV*, flow ↑, PAWP ↓.' },
          { at: 11.2, text: '*IABP:* inflates in diastole → coronary flow ↑' },
          { at: 15.8, text: 'Deflates just *before systole* → afterload ↓' }
        ],
        chips: [
          { text: 'Impella: position · purge · limb · hemolysis', tone: 'info', at: 5.6, help: 'Microaxial flow pump (e.g., Impella CP), usually via the femoral artery: pulls blood from the LV inlet and ejects it into the ascending aorta (continuous flow, up to about 3.5–4 L/min). The 2025 ACC/AHA ACS guideline supports it in selected STEMI patients with severe or refractory cardiogenic shock (DanGer Shock trial). Nursing: position/placement alarms, purge pressure and flow, distal limb pulses and color, bleeding, hemolysis (pink/red urine, LDH, plasma free Hb), immobile cannulated leg, HOB ≤ 30°.' },
          { text: 'IABP: inflate at dicrotic notch, deflate before upstroke', tone: 'good', at: 15.4, help: 'Intra-aortic balloon pump timing: inflation at the dicrotic notch (aortic valve closure) raises diastolic pressure and coronary perfusion (diastolic augmentation); deflation just before the next systolic upstroke lowers afterload and myocardial O₂ demand. Early inflation or late deflation increases afterload. Position: tip about 2 cm below the left subclavian artery, above the renal arteries: check the left radial pulse, urine output and distal pulses; keep the leg straight, HOB ≤ 30°. Routine IABP use in MI with cardiogenic shock is not recommended (IABP-SHOCK II); it is used selectively (e.g., mechanical complications, bridge).' },
        ],
        labels: [
          { at: 'mcs.valve', text: 'Aortic valve', tone: 'info', from: 1.2, to: 4.6 },
          { at: 'mcs.inlet', text: 'Inlet (LV)', tone: 'info', from: 4.6, to: 10.6 },
          { at: 'mcs.outlet', text: 'Outlet (aorta)', tone: 'good', from: 5.8, to: 10.6 },
          { at: 'mcs.balloon', text: 'Balloon (descending aorta)', tone: 'info', from: 12.2 },
          { at: 'mcs.coronary', text: 'Coronary flow ↑', tone: 'good', from: 14.2 }
        ],
        hudShow: ['hr', 'bp', 'map', 'ci', 'pawp'],
        camera: { relativeTo: 'mcs.center', pos: [[-1, 2, 30], [-3.5, -1.2, 17], [-2.2, -2.2, 16.5], [3.4, 3, 21.5], [2.4, 3.4, 22.5]], look: [[1, 1.5, 0], [-2.4, -2, 0], [-2.2, -2.2, 0], [2, 2.4, 0], [2, 2.6, 0]], fov: 50,
          portrait: { pos: [[-0.5, 1.5, 40], [-2.8, -1.5, 25], [-1.8, -2.4, 24], [2.8, 1.4, 35], [2.2, 1.8, 36]], look: [[1.2, 1, 0], [-1.8, -2, 0], [-1.6, -2.2, 0], [2.0, 0.6, 0], [2.0, 0.8, 0]], fov: 64 } },
        env: ext(LAB, { bloom: 0.85 }),
        actors: only(['mcs', 'dustM'], { mcs: {
          amp: 0.35, flow: { keys: [[0, 0.45], [10, 0.6]] }, unload: { keys: [[5, 0], [10, 1]] }, cor: 0.35, badge: { keys: [[12, 0], [13, 1]] },
          impella: { keys: [[0.4, 0], [3.6, 1], [10.4, 1], [11.6, 0]] }, iflow: { keys: [[3.6, 0], [5, 1], [10.4, 1], [10.9, 0]] },
          iabp: { keys: [[10.8, 0], [12.2, 1]] }, pump: { keys: [[12.2, 0], [12.6, 1]] }
        } }),
        vitals: { ci: { keys: [[0, 2.0], [4, 2.0], [10, 2.3], [20, 2.4]] }, pawp: { keys: [[0, 28], [5, 27], [10.5, 21], [20, 18]] }, sbp: { keys: [[0, 100], [10, 102], [20, 104]] }, dbp: { keys: [[0, 62], [12, 62], [14, 66], [20, 66]] }, hr: [118, 112] }
      },
      {
        id: 'recovery', title: 'Recovery', duration: 10, cut: true,
        narration: 'Flow returns. Cardiac index rises, the MAP holds, urine flows, and lactate starts to clear.',
        caption: [
          { at: 0, text: 'Reperfused muscle pinks up; *flow returns*.' },
          { at: 3.4, text: '*CI ↑ · MAP ≥ 65 · UO ↑ · lactate ↓*' }
        ],
        chips: [
          { text: 'Trend lactate, UO, CI', tone: 'good', at: 4, help: 'Signs that perfusion is coming back: lactate clearing, urine output ≥ 0.5 mL/kg/h, warmer skin, better mentation, CI ≥ 2.2, falling PAWP, then weaning of vasopressors, inotropes and support devices. Escalate early if they fail to improve (SCAI SHOCK stages; shock team).' }
        ],
        labels: [
          { at: 'heart.salvage', text: 'Salvaged muscle', tone: 'good', from: 1.4 },
          { at: 'heart.scar', text: 'Scar', tone: 'bad', from: 3.4 }
        ],
        hudShow: ['map', 'ci', 'pawp', 'lac', 'uo'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 16.5, from: 0.2, to: 0.55, height: [2.6, 2.0] }, look: [[0.4, -1.6, 0]], fov: 44 },
        env: OUT,
        actors: only(['heart', 'dustH'], { heart: { flow: 1, clot: 0, stent: 1, isch: 0.85, reperf: { keys: [[0.4, 0], [5, 1]] }, vf: 0, amp: { keys: [[0, 0.45], [8, 0.8]] }, glow: { keys: [[0, 0.8], [8, 1]] } } }),
        vitals: { ci: { keys: [[0, 2.4], [9, 2.6]] }, sbp: [104, 106, 108], dbp: [66, 66, 66], pawp: { keys: [[0, 18], [9, 16]] }, lac: { keys: [[0, 6.1], [9.5, 3.0]] }, uo: { keys: [[0, 0.2], [9.5, 0.6]] }, hr: [110, 104, 100], st: 0.6 }
      },
      {
        id: 'end', title: 'Takeaways', duration: 9, cut: true, hold: true,
        narration: 'Remember: in cardiogenic shock the pump fails. Open the artery, support the pressure and the squeeze, and unload the ventricle.',
        hudShow: ['map', 'ci', 'pawp', 'lac', 'uo'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 16, from: 0.55, speed: 0.1, height: 2.4 }, look: [[0.4, -1.4, 0]], fov: 44 },
        env: ext(OUT, { bloom: 0.65 }),
        actors: only(['heart', 'dustH'], { heart: { flow: 1, clot: 0, stent: 1, isch: 0.85, reperf: 1, vf: 0, amp: 0.8, glow: 1 } }),
        vitals: { hr: 98, sbp: 108, dbp: 66, ci: 2.6, pawp: 16, lac: 2.8, uo: 0.6, st: 0.5 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Pump fails:* SV ↓, CI < 2.2, MAP ↓, *PAWP ↑* (wet lungs), *SVR ↑*. Forward: cold skin, confusion, oliguria, lactate ↑.',
            '*Death spiral:* low DBP → coronary perfusion ↓ → more ischemia → weaker pump. SNS/RAAS raise afterload.',
            '*Fix it:* open the culprit artery, norepinephrine to MAP ≥ 65, an inotrope if output stays low, no big fluid boluses; MCS in selected patients (Impella CP; IABP only as a bridge, e.g., MR/VSR).'
          ],
          links: [{ text: 'Explore mechanical support →', href: 'cardiogenic.html#mcs', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.cardiogenic = data;
})();
