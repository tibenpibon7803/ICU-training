/*
 * Acute coronary syndrome: "Follow the clot" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; cardio actors in assets/cardio/journey-actors-cardio.js).
 * Teaching values only, illustrative, not to scale.
 * Sources: Rao SV, O'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients
 * With Acute Coronary Syndromes. Circulation. 2025;151:e771-e862 (J Am Coll Cardiol. 2025). Panchal AR, et al. Part 3:
 * Adult Basic and Advanced Life Support. 2020 AHA Guidelines for CPR and ECC. Circulation. 2020;142(suppl 2):S366-S468.
 * Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. Elsevier; 2023.
 */
(function () {
  'use strict';

  // look presets
  var OUT = { bg: '#070206', fogColor: '#080208', fog: 0.012, head: 0, key: 1.5, rim: 3.4, hemi: 0.32, bloom: 0.7, bloomThreshold: 0.6, exposure: 1.05, alarm: 0, flash: 0 };
  var IN = { bg: '#1a0206', fogColor: '#260309', fog: 0.04, head: 1.7, key: 0.3, rim: 0.25, hemi: 0.22, bloom: 0.6, bloomThreshold: 0.6, exposure: 0.98, alarm: 0, flash: 0 };
  var WALL = { bg: '#06030a', fogColor: '#07040c', fog: 0.012, head: 0, key: 2.0, rim: 2.6, hemi: 0.35, bloom: 0.7, bloomThreshold: 0.66, exposure: 0.95, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  // actor visibility helpers
  var HEART = { heart: { on: 1 }, dustH: { on: 1 }, lad: { on: 0 }, clot: { on: 0 }, pci: { on: 0 }, pills: { on: 0 }, wall: { on: 0 }, dustW: { on: 0 } };
  var LUMEN = { heart: { on: 0 }, dustH: { on: 0 }, lad: { on: 1 }, clot: { on: 1 }, pci: { on: 0 }, pills: { on: 0 }, wall: { on: 0 }, dustW: { on: 0 } };
  var merge = function (base, add) { var o = {}; for (var k in base) o[k] = Object.assign({}, base[k]); for (var j in add) o[j] = Object.assign(o[j] || {}, add[j]); return o; };

  var data = {
    id: 'acs',
    title: 'Follow the clot: acute coronary syndrome',
    kicker: 'Acute coronary syndrome',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.5,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/acs/', ext: 'mp3' }
    },

    actors: {
      heart: { type: 'acsHeart', position: [0, -2, 0], scale: 3, occlusionY: 0.42 },
      dustH: { type: 'dust', position: [0, 0, 0], size: 40, count: 200, color: '#ff7a8a', seed: 5 },
      lad: {
        type: 'coronaryArtery', id: 'lad', position: [0, 0, -400], radius: 3, cells: 560,
        path: [[-64, -4, 3], [-44, -0.8, 0.8], [-26, 0, 0], [-9, 0, 0], [9, 0, 0], [26, 0, 0], [44, -1.2, 1.2], [64, 2.6, -2]],
        plaqueAt: [0, 0, 0], plaqueDir: [0, -1, 0], plaqueDepth: 3.4, plaqueLength: 4.6
      },
      clot: { type: 'plateletClot', artery: 'lad', position: [0, 0, -400], count: 150, flowCount: 46 },
      pci: { type: 'pciKit', artery: 'lad', position: [0, 0, -400] },
      pills: { type: 'daptPills', artery: 'lad', position: [0, 0, -400] },
      wall: { type: 'myoWall', position: [0, 0, 400] },
      dustW: { type: 'dust', position: [0, 2, 400], size: 46, count: 170, color: '#b08cff', seed: 8 }
    },

    env: OUT,

    hud: {
      title: 'Monitor · lead V3',
      ecgHeight: 34,
      init: { hr: 92, sbp: 146, dbp: 88, spo2: 96, st: 0, trop: 4, vf: 0 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], blankWhen: 'vf', help: 'Heart rate. Pain and sympathetic drive raise it; tachycardia increases myocardial O₂ demand.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff5a6a', blankWhen: 'vf', help: 'Arterial pressure. Hypotension in ACS suggests a large infarct, RV involvement or cardiogenic shock; avoid nitrates if SBP < 90 or RV infarct is suspected.' },
        { key: 'spo2', label: 'SpO₂', unit: '%', color: '#6cc8ff', hot: [90, null], blankWhen: 'vf', help: 'Give oxygen only if SpO₂ < 90 % (or respiratory distress). Routine O₂ does not help normoxic ACS patients.' },
        { key: 'st', label: 'ST', unit: 'mm', digits: 1, color: '#ffd166', hot: [null, 0.9], blankWhen: 'vf', help: 'ST deviation in V3 (mm). STEMI: new ST elevation at the J point in ≥ 2 contiguous leads: ≥ 1 mm, except V2–V3 (≥ 2 mm men ≥ 40 y, ≥ 2.5 mm men < 40 y, ≥ 1.5 mm women). LAD occlusion → anterior leads V1–V4.' },
        { key: 'trop', label: 'hs-cTn', unit: 'ng/L', color: '#3ff0c8', hot: [null, 26], help: 'High-sensitivity cardiac troponin. Myocardial injury = a value above the 99th-percentile upper reference limit (assay-specific: e.g., ~26 ng/L for one hs-cTnI assay, shown here; hs-cTnT ~14 ng/L). MI = rise and/or fall + evidence of ischemia. Draw at arrival and again at 1–2 h.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Follow the clot', timeScale: 1.34, duration: 8.5, still: 6,
        narration: 'Chest pressure, sweating, and nausea. This is the left anterior descending artery, on the front of a beating heart. Follow the clot.',
        caption: 'Chest pressure, sweating, nausea. *Follow the clot.*',
        chips: [
          { text: '12-lead ECG within 10 min', tone: 'warn', at: 3, help: 'Suspected ACS: obtain and read a 12-lead ECG within 10 minutes of first medical contact or arrival (2025 ACC/AHA ACS guideline).' },
          { text: 'Atypical in women, older adults, diabetes', tone: 'info', at: 5, help: 'Dyspnea, fatigue, nausea, epigastric or jaw/back discomfort may be the only symptoms. Do not rule out ACS because the pain is “atypical”.' }
        ],
        labels: [{ at: 'heart.lad', text: 'LAD (front of the heart)', tone: 'info', from: 1.5 }],
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { rail: { actor: 'heart', curve: 'lad', from: 0, to: 0.62, lookAhead: 0.24 }, fov: 50, ease: 'linear' },
        env: ext(OUT, { fog: 0.008 }),
        actors: merge(HEART, { heart: { amp: 1, glow: 1, isch: 0, flow: 1, clot: 0 } }),
        vitals: { hr: 92, sbp: 146, dbp: 88, spo2: 96, st: 0 }
      },
      {
        id: 'plaque', title: 'The plaque', timeScale: 1.26, duration: 9.5, cut: true,
        narration: 'Inside the artery wall sits a plaque: a soft, lipid-rich core under a thin fibrous cap. It bulges into the lumen, and the flow narrows.',
        caption: 'Lipid-rich core + *thin fibrous cap*: the flow narrows.',
        chips: [
          { text: 'Vulnerable plaque', tone: 'warn', at: 3, help: 'Large soft lipid core, thin fibrous cap, inflammation (macrophages). These plaques rupture; their size matters less than their structure.' },
          { text: 'Culprits are often < 70 % stenosis', tone: 'info', at: 6, help: 'Many plaques that cause MI were not flow-limiting before they ruptured, which is why ACS can strike without prior angina.' }
        ],
        labels: [
          { at: 'lad.cap', text: 'Thin fibrous cap', tone: 'warn', from: 2.5 },
          { at: 'lad.lumen', text: 'Narrowed lumen', tone: 'info', from: 5.5 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { relativeTo: 'lad.center', pos: [[-26, 1.6, 0.8], [-14, 1.7, 1.1]], look: [[0, -0.6, 0], [0, -0.4, 0]], fov: 58 },
        env: IN,
        actors: merge(LUMEN, { lad: { plaque: 1, rupture: 0, stress: 0, occl: 0, speed: 11, density: 0.55, flatten: 0, rush: 0 }, clot: { flowPl: 1, stick: 0, act: 0, fibrin: 0, grow: 0, trap: 0, calm: 0, squash: 0 } }),
        vitals: { hr: 94, sbp: 148, dbp: 90 }
      },
      {
        id: 'rupture', title: 'Rupture and clot', timeScale: 1.2, duration: 14, camBlend: 2.2,
        narration: [
          { at: 0.3, text: 'Then the thin cap tears. The exposed core is intensely thrombogenic.' },
          { at: 5.4, text: 'Platelets stick, activate, and clump together. Fibrin strands mesh them into a net, and the thrombus grows.' }
        ],
        caption: [
          { at: 0, text: 'The cap *tears*: the core triggers clotting.' },
          { at: 5.4, text: 'Platelets *stick → activate → aggregate*; fibrin meshes the clot.' }
        ],
        chips: [
          { text: 'Platelets: adhere → activate → aggregate', tone: 'warn', at: 5.6, help: 'Platelets adhere to exposed collagen and von Willebrand factor, activate (change shape, release ADP and thromboxane A₂) and link to each other through GP IIb/IIIa receptors and fibrinogen. Aspirin blocks thromboxane A₂; P2Y12 inhibitors block the ADP receptor.' },
          { text: 'Fibrin stabilizes the clot', tone: 'bad', at: 9, help: 'Tissue factor from the core starts the coagulation cascade: thrombin turns fibrinogen into fibrin strands that trap red cells. Anticoagulants (e.g. heparin) target this part.' }
        ],
        labels: [
          { at: 'lad.cap', text: 'Cap rupture', tone: 'bad', from: 0.8 },
          { at: 'clot.platelet', text: 'Activated platelets', tone: 'warn', from: 6 },
          { at: 'clot.fibrin', text: 'Fibrin mesh', tone: 'info', from: 9.4 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { relativeTo: 'lad.center', pos: [[-11, 1.9, 1.3], [-9, 2.0, 1.6], [-14, 1.7, 2.0]], look: [[0.3, -0.2, 0], [0.6, 0.3, -0.1], [0.6, 0.8, 0]], fov: 58,
          portrait: { pos: [[-12.5, 1.9, 1.2], [-10.5, 2.0, 1.4], [-16, 1.7, 1.7]] } },
        env: IN,
        actors: {
          lad: { stress: { keys: [[0, 0.3], [0.8, 1], [1.4, 0]] }, rupture: { keys: [[0.6, 0], [2.2, 1]] }, occl: { keys: [[9, 0], [13.5, 0.6]] } },
          clot: { stick: { keys: [[2.4, 0], [12.5, 0.9]] }, act: { keys: [[3.4, 0], [12.8, 0.95]] }, grow: { keys: [[5, 0], [13.6, 0.72]] }, fibrin: { keys: [[8.4, 0], [13.6, 0.85]] }, trap: { keys: [[9.5, 0], [13.6, 0.6]] }, flowPl: 1 }
        },
        vitals: { hr: [94, 98, 102], sbp: [148, 150, 150], dbp: [90, 92, 92] }
      },
      {
        id: 'occlusion', title: 'Occlusion', timeScale: 1.22, duration: 14, cut: true,
        narration: [
          { at: 0.3, text: 'The clot blocks the artery. Downstream, the muscle is starved of oxygen: first ischemia, then injury.' },
          { at: 7.3, text: 'On the monitor, the S-T segments rise. This is an S-T elevation M-I. Time is muscle.' }
        ],
        caption: [
          { at: 0, text: 'The clot *blocks* the artery: ischemia → injury downstream.' },
          { at: 7.3, text: 'ST elevation = STEMI. *Time is muscle.*' }
        ],
        chips: [
          { text: 'Complete occlusion → STEMI', tone: 'bad', at: 7.6, help: 'New ST elevation in ≥ 2 contiguous leads (≥ 1 mm; V2–V3: ≥ 2 mm men ≥ 40 y, ≥ 2.5 mm men < 40 y, ≥ 1.5 mm women). LAD → anterior leads V1–V4; look for reciprocal ST depression.' },
          { text: 'Partial occlusion → NSTE-ACS', tone: 'info', at: 9, help: 'Non-occlusive or intermittent thrombus: ST depression, T-wave inversion or a normal ECG. Troponin up = NSTEMI; troponin normal = unstable angina.' }
        ],
        labels: [
          { at: 'heart.occl', text: 'Occluded LAD', tone: 'bad', from: 0.8 },
          { at: 'heart.territory', text: 'Ischemia → injury', tone: 'warn', from: 3.5 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 15, from: 0.75, to: 0.25, height: [3.5, 2.2] }, look: [[0.4, -1.4, 0]], fov: 44 },
        env: OUT,
        actors: merge(HEART, { lad: { occl: 1, rupture: 1 }, clot: { grow: 1, stick: 1, act: 1, fibrin: 1, trap: 1 }, heart: { clot: { to: 1, at: [0, 1.2] }, flow: { to: 0, at: [0.4, 2.4] }, isch: { keys: [[1.5, 0], [5.5, 0.5], [11, 0.78]] } } }),
        vitals: { st: { keys: [[2, 0], [5, 0.8], [8.5, 3.2], [12, 3.6]] }, hr: [102, 106, 108], sbp: [150, 142, 138], dbp: [92, 88, 86], spo2: [96, 95, 95] }
      },
      {
        id: 'wavefront', title: 'The wavefront', timeScale: 1.12, duration: 16, cut: true,
        narration: [
          { at: 0.3, text: 'Inside the wall, cells die first in the subendocardium, the inner layer, within about twenty to forty minutes.' },
          { at: 7.6, text: 'Over the next few hours, the wave of necrosis spreads outward until the infarct is transmural. Dying cells leak troponin into the blood.' }
        ],
        caption: [
          { at: 0, text: 'Necrosis starts in the *subendocardium* (~20–40 min).' },
          { at: 7.6, text: 'It spreads outward → *transmural* in hours. Troponin leaks.' }
        ],
        chips: [
          { text: 'Subendocardium dies first', tone: 'warn', at: 2.5, help: 'The inner layer is farthest from the epicardial arteries and is squeezed hardest during systole, so it has the least O₂ reserve.' },
          { text: 'hs-troponin at 0 and 1–2 h', tone: 'info', at: 9, help: 'Use a 0/1-h or 0/2-h high-sensitivity troponin algorithm. Do not wait for troponin to treat a STEMI: the ECG decides. Troponin can stay elevated for 1–2 weeks.' }
        ],
        labels: [
          { at: 'wall.endo', text: 'Subendocardium', tone: 'warn', from: 1 },
          { at: 'wall.epi', text: 'Epicardium', tone: 'info', from: 1.6 },
          { at: 'wall.front', text: 'Wavefront of necrosis', tone: 'bad', from: 4 },
          { at: 'wall.trop', text: 'Troponin → blood', tone: 'good', from: 9.5 }
        ],
        hudShow: ['hr', 'bp', 'st', 'trop'],
        camera: { relativeTo: 'wall.center', pos: [[-2.5, 5, 21], [2.2, 4.2, 18.5]], look: [[0, 0.6, 0], [0, 0.8, 0]], fov: 44,
          portrait: { pos: [[-4.5, 6.5, 31], [-2.2, 5.8, 28]], look: [[-1.6, 1.4, 0], [-1.4, 1.4, 0]] } },
        env: WALL,
        actors: { heart: { on: 0 }, dustH: { on: 0 }, wall: { on: 1, isch: 0.75, necro: { keys: [[0.6, 0], [6.5, 0.28], [15.5, 1]] }, minutes: { keys: [[0.6, 0], [6.5, 40], [15.5, 360]] }, trop: { keys: [[4, 0], [8, 0.6], [15, 1]] } }, dustW: { on: 1 } },
        vitals: { trop: { keys: [[0, 4], [6, 40], [15.5, 2600]] }, st: [3.6, 4, 4], hr: [108, 110, 112], sbp: [138, 134, 130], dbp: [86, 84, 82] }
      },
      {
        id: 'danger', title: 'Danger: VF', timeScale: 1.15, duration: 9, cut: true,
        narration: 'Irritable, ischemic muscle can trigger ventricular fibrillation. Defibrillate immediately, then resume C-P-R.',
        caption: 'Ventricular fibrillation: *defibrillate now*, then CPR.',
        chips: [
          { text: 'VF/pVT: shock first', tone: 'bad', at: 3, help: 'Pulseless VF or VT: start CPR and defibrillate as soon as possible (unsynchronized; biphasic at the manufacturer’s dose, often 120–200 J). Resume CPR immediately for 2 minutes, then check the rhythm (AHA ACLS).' },
          { text: 'Most early MI deaths are arrhythmic', tone: 'info', at: 6, help: 'VF risk is highest in the first hours of a STEMI. Keep continuous ECG monitoring and defibrillator pads within reach.' }
        ],
        labels: [{ at: 'heart.apex', text: 'Quivering, no output', tone: 'bad', from: 1.2 }],
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { relativeTo: 'heart.center', pos: [[2, 1.5, 15], [1.2, 1.2, 13]], look: [[0, -1.2, 0]], fov: 44 },
        env: ext(OUT, { alarm: { keys: [[0.9, 0], [1.3, 1], [5.3, 1], [5.9, 0]] }, flash: { keys: [[5.0, 0], [5.12, 1], [5.6, 0]] } }),
        actors: merge(HEART, { wall: { on: 0 }, dustW: { on: 0 }, heart: { vf: { keys: [[0.8, 0], [1.2, 1], [5.05, 1], [5.2, 0]] }, isch: 0.85, clot: 1, flow: 0 } }),
        vitals: { vf: { keys: [[0.8, 0], [1.2, 1], [5.05, 1], [5.2, 0]] }, hr: { keys: [[0, 112], [0.9, 112], [1.2, 0], [5.1, 0], [5.6, 104]] }, st: 4, sbp: { keys: [[0, 130], [1.2, 60], [5.2, 60], [7.5, 118]] }, dbp: { keys: [[0, 82], [1.2, 30], [5.2, 30], [7.5, 74]] } }
      },
      {
        id: 'rescue', title: 'Rescue: PCI', timeScale: 1.03, duration: 17, cut: true,
        narration: [
          { at: 0.3, text: 'The fix is reperfusion. A guidewire crosses the clot, a balloon opens it, and a stent holds the artery open.' },
          { at: 9.6, text: 'Flow returns. The goal for this heart attack: door to balloon in ninety minutes or less.' }
        ],
        caption: [
          { at: 0, text: '*Reperfusion*: wire → balloon → stent.' },
          { at: 9.6, text: 'Flow returns. *Door-to-balloon ≤ 90 minutes.*' }
        ],
        chips: [
          { text: 'Primary PCI', tone: 'good', at: 2, help: 'Primary PCI is the preferred reperfusion for STEMI when it can be done fast. Nursing: groin or radial site, distal pulses, bleeding, rhythm.' },
          { text: 'FMC/door-to-device ≤ 90 min', tone: 'good', at: 10, help: 'Goal: first medical contact-to-device ≤ 90 min at a PCI-capable hospital (≤ 120 min if transferred). If PCI cannot happen within 120 min: fibrinolysis within 30 min of arrival (door-to-needle), unless contraindicated.' }
        ],
        labels: [
          { at: 'pci.wire', text: 'Guidewire', tone: 'info', from: 1 },
          { at: 'pci.balloon', text: 'Balloon', tone: 'info', from: 4.4 },
          { at: 'pci.stent', text: 'Stent', tone: 'good', from: 7.6 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { relativeTo: 'lad.center', pos: [[-16, 2.0, 1.8], [-12.5, 1.9, 2.2], [-15, 1.3, 1.6]], look: [[0, 0.3, 0], [0, 0.2, 0], [5, 0, 0]], fov: 58,
          portrait: { pos: [[-18, 1.9, 1.5], [-14.5, 1.8, 1.9], [-17, 1.3, 1.4]] } },
        env: IN,
        actors: merge(LUMEN, {
          pci: { on: 1, wire: { keys: [[0.4, 0], [3.4, 1]] }, balloon: { keys: [[3, 0], [5.2, 1], [8.6, 1], [10.5, 0]] }, inflate: { keys: [[5.4, 0], [6.6, 1], [8.0, 1], [8.8, 0]] }, stent: { keys: [[3, 1]] }, expand: { keys: [[5.4, 0], [6.6, 1]] } },
          lad: { occl: { keys: [[0, 1], [7, 1], [9.8, 0]] }, flatten: { keys: [[5.4, 0], [6.8, 1]] }, rush: { keys: [[7, 0], [9, 1], [16, 0.25]] }, rupture: 1, stress: 0, density: 0.5 },
          clot: { grow: { keys: [[0, 1], [5.4, 1], [6.8, 0.12]] }, squash: { keys: [[5.4, 0], [6.8, 1]] }, stick: { keys: [[0, 1], [5.6, 1], [6.8, 0]] }, act: 1, fibrin: { keys: [[0, 1], [5.6, 1], [6.8, 0]] }, trap: { keys: [[0, 1], [5.6, 1], [6.8, 0]] }, flowPl: 1, calm: 0 }
        }),
        vitals: { st: { keys: [[0, 4], [8, 4], [12, 1.8], [16, 1.2]] }, hr: [104, 100, 96], sbp: [118, 122, 124], dbp: [74, 76, 78], spo2: [95, 96, 97] }
      },
      {
        id: 'salvage', title: 'Muscle saved', timeScale: 1.18, duration: 9.5, cut: true,
        narration: 'Muscle that was still alive pinks up again. Muscle that had already died becomes scar. Every minute saved is muscle saved.',
        caption: 'Salvaged muscle pinks up; dead muscle becomes *scar*.',
        chips: [
          { text: 'ST resolves after reperfusion', tone: 'good', at: 2, help: 'ST elevation should fall quickly after reperfusion (after a lytic: ≥ 50 % within 60–90 min). Recurrent pain or ST elevation = possible reocclusion: call the team.' },
          { text: 'Reperfusion arrhythmias', tone: 'info', at: 5, help: 'Accelerated idioventricular rhythm (AIVR) is common after reperfusion and usually benign and self-limiting. Keep monitoring.' }
        ],
        labels: [
          { at: 'heart.salvage', text: 'Salvaged', tone: 'good', from: 1.6 },
          { at: 'heart.scar', text: 'Scar', tone: 'bad', from: 3.4 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 14, from: 0.2, to: 0.55, height: [2.6, 2.0] }, look: [[0.4, -1.4, 0]], fov: 44 },
        env: OUT,
        actors: merge(HEART, { heart: { flow: { to: 1, at: [0, 2] }, clot: { to: 0, at: [0, 1] }, stent: 1, isch: 0.85, reperf: { keys: [[0.8, 0], [6, 1]] }, vf: 0 } }),
        vitals: { st: [1.2, 0.8, 0.6], hr: [96, 90, 86], sbp: [124, 122, 120], dbp: [78, 76, 74], spo2: 97 }
      },
      {
        id: 'after', title: 'Keep it open', timeScale: 1.04, duration: 11, cut: true,
        narration: 'To keep the stent open, platelets must stay quiet: dual antiplatelet therapy, aspirin plus a P-two-Y-twelve inhibitor, usually for twelve months.',
        caption: '*DAPT*: aspirin + P2Y12 inhibitor keeps the stent open.',
        chips: [
          { text: 'Aspirin', tone: 'good', at: 2.5, help: 'Load 162–325 mg (chewed, non-enteric-coated) as soon as ACS is suspected, then 75–100 mg daily, indefinitely.' },
          { text: '+ P2Y12 inhibitor, ~12 months', tone: 'good', at: 4.5, help: 'Ticagrelor or prasugrel (preferred over clopidogrel after PCI) or clopidogrel. Default DAPT about 12 months; cardiology may shorten it (or switch to ticagrelor alone after ≥ 1 month) if bleeding risk is high.' },
          { text: 'Never stop DAPT early', tone: 'bad', at: 7, help: 'Stopping early (e.g. for a procedure, cost, side effects) raises the risk of stent thrombosis: a sudden reocclusion that often presents as a new STEMI and can be fatal. Ask cardiology first.' }
        ],
        labels: [
          { at: 'pills.aspirin', text: 'Aspirin', tone: 'info', from: 1.5, to: 7.6 },
          { at: 'pills.p2y12', text: 'P2Y12 inhibitor', tone: 'warn', from: 2.5, to: 7.6 },
          { at: 'pci.stent', text: 'Stent stays open', tone: 'good', from: 7.8 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { relativeTo: 'lad.center', pos: [[-20, 1.4, 1.4], [-16.5, 1.1, 1.2]], look: [[-8, 0.2, 0], [2, -0.1, 0]], fov: 58 },
        env: IN,
        actors: merge(LUMEN, {
          pci: { on: 1, wire: 0, balloon: 0, inflate: 0, stent: 1, expand: 1 },
          pills: { on: 1, show: { keys: [[0.2, 0], [1.6, 1]] }, dissolve: { keys: [[4.6, 0], [9.6, 1]] } },
          lad: { occl: 0, flatten: 1, rush: 0, rupture: 1, plaque: 1, speed: 11, density: 0.3 },
          clot: { grow: 0, stick: 0, fibrin: 0, trap: 0, squash: 1, flowPl: 1, calm: { keys: [[4, 0], [8, 1]] } }
        }),
        vitals: { st: 0.5, hr: [86, 82, 78], sbp: [120, 118, 118], dbp: [74, 72, 72], spo2: 98 }
      },
      {
        id: 'end', title: 'Takeaways', duration: 7, cut: true, hold: true,
        narration: 'Remember: an E-C-G within ten minutes, open the artery fast, and keep the platelets quiet.',
        hudShow: ['hr', 'bp', 'spo2', 'st'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 16, from: 0.4, speed: 0.1, height: 2.4 }, look: [[0.3, -1, 0]], fov: 44 },
        env: ext(OUT, { bloom: 0.6 }),
        actors: merge(HEART, { heart: { isch: 0.85, reperf: 1, flow: 1, clot: 0, stent: 1, vf: 0 } }),
        vitals: { hr: 76, sbp: 118, dbp: 72, spo2: 98, st: 0.4 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Plaque rupture → platelets → thrombus.* Complete occlusion = STEMI; partial = NSTE-ACS.',
            '*12-lead ECG within 10 min.* ST elevation in ≥ 2 contiguous leads; serial hs-troponin.',
            '*Time is muscle:* door-to-balloon ≤ 90 min. Early VF: defibrillate immediately.',
            '*DAPT keeps the stent open:* aspirin + P2Y12 inhibitor (usually 12 months). Never stop it early.'
          ],
          links: [{ text: 'Explore the 12-lead →', href: 'acs.html#ecg', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.acs = data;
})();
