/*
 * Acute pulmonary embolism: "Follow the clot" 3D journey. Scene data for Journey3D (format documented at the top of
 * assets/shock/journey3d.js). Actors: engine built-in dust; peVein + peLysis (assets/pulm/journey-actors-pe.js);
 * ardsAlv with perf = dead space (assets/pulm/journey-actors-pulm.js); obPePath + obShortAxis
 * (assets/shock/journey-actors-shock.js, shared with the obstructive shock journey).
 * Teaching values only, illustrative, not to scale. Same fictional patient and numbers as the lesson
 * (assets/pulm/pulmonary-embolus-data.js, bedside + simulator A): woman, 67 years, 78 kg, day 3 after a right total hip
 * arthroplasty, 2 missed enoxaparin doses, oral estrogen.
 *   Day 2: HR 84, BP 132/78, SpO₂ 96 %, RR 16.   Day 3 PE: HR 118, BP 104/68, SpO₂ 86 % on 4 L, RR 30;
 *   ABG pH 7.48, PaCO₂ 30, PaO₂ 54.   +1 h (high risk): HR 134, BP 78/50, SpO₂ 82 %, RR 34.
 *   After clot removal: HR 104, BP 112/70, SpO₂ 93 %, RR 24.   ETCO₂ falls below PaCO₂ (dead space): illustrative values.
 *   UFH 80 units/kg + 18 units/kg/h: 78 kg → 6,240 ≈ 6,200 units, 1,404 ≈ 1,400 units/h.
 *   Hip replacement 3 days ago = major surgery < 3 weeks: absolute on the ESC 2019 list (relative on some US lists); the
 *   bleeding risk favors catheter removal (simulator A). Alteplase 100 mg over 2 h is shown as the high-risk standard, with
 *   her monitor held flat until the catheter line (she never receives alteplase); heparin scene: she got heparin at suspicion; its monitor shows her now.
 * Sources: Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC guidelines for the diagnosis and management of acute
 * pulmonary embolism. Eur Heart J. 2020;41(4):543-603. Stevens SM, et al. Antithrombotic therapy for VTE disease: second
 * update of the CHEST guideline. Chest. 2021;160(6):e545-e608. Ortel TL, et al. ASH 2020 guidelines for management of VTE:
 * treatment of DVT and PE. Blood Adv. 2020;4(19):4693-4738. Giri J, et al. Interventional therapies for acute PE: current
 * status and principles for the development of novel evidence: a scientific statement from the AHA. Circulation.
 * 2019;140(20):e774-e801. Alteplase (Activase) US prescribing information. Hartjes TM, ed. Core Curriculum for High
 * Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.
 */
(function () {
  'use strict';

  // look presets
  var VEIN = { bg: '#05040f', fogColor: '#060410', fog: 0.012, head: 0.4, key: 1.4, rim: 2.4, hemi: 0.36, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var PATH = { bg: '#05040f', fogColor: '#060410', fog: 0.009, head: 0.4, key: 1.4, rim: 2.4, hemi: 0.34, bloom: 0.9, bloomThreshold: 0.52, exposure: 1.05, alarm: 0, flash: 0 };
  var LUNG = { bg: '#0a0610', fogColor: '#0c0612', fog: 0.014, head: 0.4, key: 1.6, rim: 2.6, hemi: 0.4, bloom: 0.75, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var ECHO = { bg: '#04060c', fogColor: '#05070d', fog: 0.01, head: 0.25, key: 1.3, rim: 2.0, hemi: 0.45, bloom: 0.6, bloomThreshold: 0.7, exposure: 1.0, alarm: 0, flash: 0 };
  var PA = { bg: '#06040e', fogColor: '#07040f', fog: 0.012, head: 0.45, key: 1.5, rim: 2.4, hemi: 0.4, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  // which actors are visible in each place
  var ALL = ['vein', 'dustV', 'pe', 'dustP', 'alv', 'dustA', 'sax', 'dustS', 'lys', 'dustL'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };

  var data = {
    id: 'pe',
    title: 'Acute PE: follow the clot',
    kicker: 'Pulmonary embolism',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.5,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/pe/', ext: 'mp3' }
    },

    actors: {
      vein: { type: 'peVein', position: [0, 0, 0] },
      dustV: { type: 'dust', position: [0, 2, 0], size: 36, count: 170, color: '#a89aff', seed: 51 },
      pe: { type: 'obPePath', position: [-400, 0, 0] },
      dustP: { type: 'dust', position: [-400, -4, 0], size: 50, count: 220, color: '#a89aff', seed: 52 },
      alv: { type: 'ardsAlv', position: [400, 0, 0] },
      dustA: { type: 'dust', position: [400, 0, 0], size: 34, count: 150, color: '#9ac8ff', seed: 53 },
      sax: { type: 'obShortAxis', position: [0, 400, 0] },
      dustS: { type: 'dust', position: [0, 400, 0], size: 36, count: 160, color: '#ff8a9a', seed: 54 },
      lys: { type: 'peLysis', position: [0, 0, -400] },
      dustL: { type: 'dust', position: [0, 0, -400], size: 40, count: 180, color: '#b89aff', seed: 55 }
    },

    env: VEIN,

    hud: {
      title: 'Monitor',
      init: { hr: 84, sbp: 132, dbp: 78, spo2: 96, rr: 16, etco2: 36 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Sinus tachycardia is the most common ECG finding in PE. A rising HR with a falling BP = the RV is failing.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff5a6a', help: 'Blood pressure decides the risk class. High-risk PE: SBP < 90 for ≥ 15 min or a drop ≥ 40, needs a pressor, shock, or arrest. A normal BP does not rule out a failing RV (check echo/CT + troponin).' },
        { key: 'map', label: 'MAP', unit: 'mmHg', calc: 'map', color: '#ff8f9b', hot: [65, null], meter: { min: 30, max: 110, mark: 65 }, help: 'Mean arterial pressure ≈ DBP + ⅓ (SBP − DBP). Keep ≥ 65: it also perfuses the RV’s own coronary arteries. The tick marks 65.' },
        { key: 'spo2', label: 'SpO₂', unit: '%', color: '#8ff4ff', hot: [92, null], meter: { min: 70, max: 100, mark: 92 }, help: 'Hypoxemia in PE: blood is diverted to the open lung (low V/Q), and a low cardiac output drops the venous O₂. Day 3: 86 % on 4 L nasal cannula.' },
        { key: 'rr', label: 'RR', unit: '/min', color: '#ffd166', hot: [null, 24], help: 'Tachypnea is the most common sign. Hyperventilation blows off CO₂: respiratory alkalosis (here pH 7.48, PaCO₂ 30).' },
        { key: 'etco2', label: 'ETCO₂', unit: 'mmHg', color: '#c8a8ff', help: 'End-tidal CO₂. Dead-space alveoli breathe out air with no CO₂, so ETCO₂ falls further below the PaCO₂ (the gap widens). Values shown are illustrative.' }
      ]
    },

    scenes: [
      {
        id: 'dvt', title: 'A clot is born', duration: 20.5, still: 18.5,
        narration: [
          { at: 0.3, text: 'Follow the clot. Three days after hip surgery, a woman lies still in bed. In a deep vein of her calf, blood pools behind a valve.' },
          { at: 11, text: 'Slow flow, a vessel wall injured by surgery, and blood that clots too easily: Virchow’s triad. A clot starts to grow.' }
        ],
        caption: [
          { at: 0, text: '*Follow the clot.* Day 3 after hip surgery: lying still.' },
          { at: 4.8, text: 'Deep calf vein: blood *pools behind a valve*.' },
          { at: 11, text: '*Virchow’s triad:* stasis · vessel injury · hypercoagulability' },
          { at: 16.4, text: 'A *clot grows* in the valve pocket: a *DVT*.' }
        ],
        chips: [
          { text: 'No calf pump = stasis', tone: 'warn', at: 4.2, help: 'Walking squeezes the calf muscles, which push venous blood up past one-way valves. In bed, the pump stops: blood slows and swirls in the valve pockets, where most leg clots start.' },
          { text: 'Virchow’s triad', tone: 'bad', at: 11, help: 'Stasis (immobility, ICU stay, obesity, heart failure), endothelial injury (surgery, trauma, central lines) and hypercoagulability (cancer, estrogen, pregnancy, inherited thrombophilia, dehydration). This patient: hip replacement, bed rest, oral estrogen and 2 missed enoxaparin doses.' },
          { text: 'Prevent: move, SCDs, enoxaparin on time', tone: 'good', at: 16, help: 'VTE prophylaxis: early mobility, sequential compression devices in bed, and pharmacologic prophylaxis (e.g., enoxaparin) given on time. Hip and knee replacement carry a high VTE risk.' }
        ],
        labels: [
          { at: 'vein.valve', text: 'Vein valve', tone: 'info', from: 2.4, to: 9 },
          { at: 'vein.muscle', text: 'Calf muscle (pump off)', tone: 'warn', from: 5.4, to: 10.2 },
          { at: 'vein.pocket', text: 'Stasis in the pocket', tone: 'warn', from: 7, to: 11.4 },
          { at: 'vein.wall', text: 'Vessel injury', tone: 'bad', from: 12, to: 15.4 },
          { at: 'vein.clot', text: 'Clot (DVT)', tone: 'bad', from: 15.8 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr'],
        camera: { relativeTo: 'vein.center', pos: [[9, 3.5, 20], [7, 2.6, 16], [5.5, 2.2, 13.5]], look: [[0, -0.6, 0], [0.4, -0.4, 0], [0.8, -0.2, 0]], fov: 48,
          portrait: { pos: [[9, 3.5, 27], [7, 2.8, 22], [5.6, 2.4, 18.5]], look: [[0, -0.8, 0], [0.4, -0.6, 0], [0.8, -0.4, 0]], fov: 60 } },
        env: VEIN,
        actors: only(['vein', 'dustV'], { vein: { flow: 1, pump: { keys: [[0, 1], [3.2, 1], [4.4, 0]] }, stasis: { keys: [[3.5, 0], [8, 1]] }, injury: { keys: [[11.4, 0], [12.6, 1]] }, hyper: { keys: [[13.2, 0], [14.4, 1]] }, grow: { keys: [[15, 0], [20.2, 0.5]] }, break: 0 } }),
        vitals: { hr: 84, sbp: 132, dbp: 78, spo2: 96, rr: 16, etco2: 36 }
      },
      {
        id: 'loose', title: 'It breaks loose', duration: 12, cut: true,
        narration: 'The clot grows a long tail. When she stands up to walk, a piece breaks off, and the blood carries it away.',
        caption: [
          { at: 0, text: 'The clot grows a *tail* up the vein.' },
          { at: 4.2, text: 'She stands: the calf squeezes → *a piece breaks off*.' },
          { at: 8.6, text: 'Now it is an *embolus*.' }
        ],
        chips: [
          { text: 'DVT: often silent', tone: 'info', at: 2.5, help: 'One-sided calf or thigh swelling, warmth, tenderness or pain, but many DVTs have no signs. Compression ultrasound confirms it. Most PEs come from deep veins of the legs (proximal clots embolize most).' }
        ],
        labels: [
          { at: 'vein.tail', text: 'Tail of the clot', tone: 'bad', from: 1.2, to: 6.8 },
          { at: 'vein.muscle', text: 'Calf squeezes', tone: 'info', from: 4.4, to: 8.4 },
          { at: 'vein.up', text: 'Embolus → toward the heart', tone: 'bad', from: 8.8 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr'],
        camera: { relativeTo: 'vein.center', pos: [[6.5, 3.5, 15], [6.5, 4.5, 16], [5.5, 10, 17]], look: [[0.5, 2, 0], [0.4, 3.5, 0], [0, 9, 0]], fov: 50,
          portrait: { pos: [[7, 3.5, 21], [7, 5, 22], [6, 10, 23]], look: [[0.5, 2, 0], [0.4, 3.8, 0], [0, 9, 0]], fov: 62 } },
        env: VEIN,
        actors: only(['vein', 'dustV'], { vein: { flow: 1, stasis: { keys: [[0, 1], [4.2, 1], [5, 0.3]] }, injury: { keys: [[0, 1], [5, 0.4]] }, hyper: { keys: [[0, 1], [5, 0.3]] }, grow: { keys: [[0, 0.5], [4.4, 1]] }, pump: { keys: [[0, 0], [4.2, 0], [4.8, 1]] }, break: { keys: [[5.2, 0], [11.4, 1]] } } }),
        vitals: { hr: 84, sbp: 132, dbp: 78, spo2: 96, rr: 16 }
      },
      {
        id: 'ride', title: 'The ride to the lungs', duration: 13.5, cut: true,
        narration: 'It rides up the inferior vena cava, through the right atrium and the right ventricle, and lodges where the pulmonary artery splits: a saddle embolus.',
        caption: [
          { at: 0, text: 'Leg vein → *IVC* → right atrium → right ventricle' },
          { at: 6.6, text: '→ *pulmonary artery*' },
          { at: 9.6, text: '*Saddle embolus:* across the bifurcation' }
        ],
        chips: [
          { text: 'Sudden dyspnea, pleuritic pain', tone: 'bad', at: 10, help: 'Most common: sudden dyspnea and tachypnea, tachycardia, pleuritic chest pain, anxiety. Also cough, hemoptysis, low-grade fever, syncope. Breath sounds are often clear. Here, day 3: HR 118, BP 104/68, RR 30, SpO₂ 86 % on 4 L.' },
          { text: 'Big clot ≠ high risk', tone: 'info', at: 12, help: 'Risk is judged by the blood pressure and the right ventricle, not by the size of the clot: many saddle emboli are intermediate risk.' }
        ],
        labels: [
          { at: 'pe.ra', text: 'Right atrium', tone: 'info', from: 4.4, to: 5.8 },
          { at: 'pe.rv', text: 'Right ventricle', tone: 'info', from: 5.8, to: 8.6 },
          { at: 'pe.saddle', text: 'Saddle embolus', tone: 'bad', from: 9.8 },
          { at: 'pe.lungL', text: 'No flow', tone: 'warn', from: 11 }
        ],
        hudShow: ['hr', 'bp', 'map', 'spo2', 'rr'],
        camera: { relativeTo: 'pe.clot', pos: [[6, 1, 9], [6.5, 1.5, 10], [7, 2, 12], [4, 2.5, 15], [2, 1, 20]], look: [[0, 0.5, 0], [0, 0.5, 0], [0, 0.5, 0], [0, -0.5, 0], [-0.5, -1.5, 0]], fov: 50,
          portrait: { pos: [[5, 1, 12], [6, 1.5, 13], [6.5, 2, 16], [4, 2.5, 22], [2, 1, 30]], look: [[0, 0.5, 0], [0, 0.5, 0], [0, 0.5, 0], [0, -0.5, 0], [-0.5, -1.5, 0]], fov: 64 } },
        env: PATH,
        actors: only(['pe', 'dustP'], { pe: { clot: { keys: [[0, 0.05], [10.2, 1]] }, lyse: 0, tpa: 0, perf: { keys: [[0, 1], [9.6, 1], [11.4, 0.12]] }, flow: 1, rv: { keys: [[10, 0], [13, 0.3]] } } }),
        vitals: { hr: { keys: [[0, 84], [9.8, 88], [12.8, 118]] }, sbp: { keys: [[0, 132], [9.8, 130], [12.8, 104]] }, dbp: { keys: [[0, 78], [9.8, 78], [12.8, 68]] }, spo2: { keys: [[0, 96], [9.8, 96], [12.8, 86]] }, rr: { keys: [[0, 16], [9.8, 18], [12.8, 30]] }, etco2: { keys: [[0, 36], [12.8, 30]] } }
      },
      {
        id: 'dead', title: 'Air without blood: dead space', duration: 17.5, cut: true,
        narration: [
          { at: 0.3, text: 'Downstream, the alveoli still fill with air, but no blood flows past them. Air without blood is dead space.' },
          { at: 8.8, text: 'Blood is pushed to the open lung, which cannot load it all. The oxygen falls, and she breathes faster.' }
        ],
        caption: [
          { at: 0, text: 'The alveoli still *get air*…' },
          { at: 3.6, text: '…but *no blood* flows past: *dead space* (high V/Q)' },
          { at: 8.8, text: 'Blood diverted to the open lung (*low V/Q*) → *hypoxemia*' },
          { at: 13.4, text: '*RR ↑ · PaCO₂ ↓* (respiratory alkalosis) · *ETCO₂ ↓*' }
        ],
        chips: [
          { text: 'ABG: 7.48 / 30 / 54', tone: 'bad', at: 10, help: 'pH 7.48, PaCO₂ 30, PaO₂ 54 mmHg: respiratory alkalosis (hyperventilation), hypoxemia and a wide A–a gradient. A rising PaCO₂ means she is tiring, or the dead space is huge.' },
          { text: 'Lungs often clear', tone: 'info', at: 5.2, help: 'Hypoxemia with clear breath sounds and a near-normal chest x-ray should make you think of PE. A pleural friction rub or a small effusion can appear later (infarction).' },
          { text: 'ETCO₂ falls', tone: 'warn', at: 14, help: 'Dead-space alveoli breathe out air that never met blood, so it holds no CO₂: the end-tidal CO₂ falls further below the PaCO₂.' }
        ],
        labels: [
          { at: 'alv.o2', text: 'Air in (ventilated)', tone: 'info', from: 1.2, to: 8 },
          { at: 'alv.cap', text: 'Capillary: no flow', tone: 'bad', from: 4 }
        ],
        hudShow: ['hr', 'spo2', 'rr', 'etco2'],
        camera: { relativeTo: 'alv.center', pos: [[2.0, 3.2, 16.5], [3.2, 2.2, 13], [1.5, 2.6, 14]], look: [[0, 0.2, 0], [0.2, 0.4, 0], [0, 0.6, 0]], fov: 46,
          portrait: { pos: [[2.4, 3.2, 21], [3.6, 2.4, 17.5], [1.8, 2.8, 19]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { o2: 1, flow: 1, perf: { keys: [[0, 1], [2.4, 1], [6.4, 0.08]] }, inflame: 0, leak: 0, flood: 0, surf: 1, hyaline: 0, collapse: 0, breath: 0.8, vt: 0.3, strain: 0, peep: 0, rate: 30 } }),
        vitals: { hr: 118, sbp: 104, dbp: 68, spo2: 86, rr: 30, etco2: { keys: [[0, 30], [6.4, 30], [12, 22]] } }
      },
      {
        id: 'rv', title: 'The right ventricle fails', duration: 17, cut: true,
        narration: [
          { at: 0.3, text: 'The thin-walled right ventricle must now push against the clot. It balloons.' },
          { at: 7.2, text: 'The septum bows into the left ventricle, which underfills. An hour later, she faints. Her pressure is falling.' }
        ],
        caption: [
          { at: 0, text: 'Clot → *PVR ↑*: the RV can’t eject' },
          { at: 4, text: 'Thin-walled RV *dilates*' },
          { at: 7.2, text: 'Septum bows → *LV underfilled* (D shape)' },
          { at: 12, text: '*CO ↓ · BP ↓* → RV ischemia → spiral' }
        ],
        chips: [
          { text: 'RV strain: echo, troponin, BNP', tone: 'warn', at: 3.4, help: 'Echo or CT: RV:LV > 1, McConnell sign (RV free wall akinetic, apex still moving), D-shaped septum. Labs: troponin and BNP rise. ECG: sinus tachycardia, T inversion V1–V4, new RBBB, S1Q3T3.' },
          { text: 'High risk = shock', tone: 'bad', at: 12.4, help: 'High-risk PE: SBP < 90 for ≥ 15 min or a drop ≥ 40, needs a pressor, shock, or cardiac arrest. Here: BP 78/50, HR 134, SpO₂ 82 %, syncope. Call PERT; reperfuse.' },
          { text: 'Fluids: small, if any', tone: 'warn', at: 14.6, help: 'The RV is already overstretched: a big bolus pushes the septum further into the LV and output falls. A small cautious bolus (≤ 500 mL) at most; norepinephrine first for MAP (it also perfuses the RV); dobutamine for low output. Avoid intubation if possible: induction drugs + positive pressure can trigger arrest.' }
        ],
        labels: [
          { at: 'sax.rv', text: 'RV dilated', tone: 'bad', from: 3 },
          { at: 'sax.septum', text: 'Septum bows → D shape', tone: 'warn', from: 7.6 },
          { at: 'sax.lv', text: 'LV underfilled', tone: 'warn', from: 9.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'spo2', 'rr'],
        camera: { relativeTo: 'sax.center', pos: [[-3.5, -5.5, 13.5], [-2.5, -4.5, 14.5], [0.5, -3.5, 14.5]], look: [[-0.8, 0, 0], [-1.2, 0, 0], [-1.2, 0, 0]], fov: 50,
          portrait: { pos: [[-4, -7, 23], [-3, -6, 25], [0, -5, 25]], look: [[-1.5, 0.6, 0], [-1.8, 0.6, 0], [-1.8, 0.6, 0]], fov: 62 } },
        env: ECHO,
        actors: only(['sax', 'dustS'], { sax: { rv: { keys: [[0, 0.15], [7, 1]] }, press: { keys: [[0.4, 0], [1.6, 1]] }, amp: 0.85 } }),
        vitals: { hr: { keys: [[0, 118], [10, 122], [15, 134]] }, sbp: { keys: [[0, 104], [10, 98], [15, 78]] }, dbp: { keys: [[0, 68], [10, 64], [15, 50]] }, spo2: { keys: [[0, 86], [15, 82]] }, rr: { keys: [[0, 30], [15, 34]] }, etco2: 22 }
      },
      {
        id: 'heparin', title: 'Heparin: stop the growth', duration: 14, cut: true,
        narration: [
          { at: 0.3, text: 'Heparin is started as soon as PE is suspected. It does not dissolve the clot.' },
          { at: 6.6, text: 'It stops the clot from growing, and stops new clots from forming, while the body slowly clears the old one.' }
        ],
        caption: [
          { at: 0, text: '*Heparin* (UFH): she got it on *suspicion*, day 3' },
          { at: 4, text: 'It does *not* dissolve the clot…' },
          { at: 6.6, text: '…it *stops growth* and new clots' }
        ],
        chips: [
          { text: 'UFH 80 units/kg + 18 units/kg/h', tone: 'good', at: 2.6, help: 'She was started on heparin at suspicion on day 3; the monitor shows her now. Her weight 78 kg: bolus ≈ 6,200 units, then ≈ 1,400 units/h; aPTT or anti-Xa every 6 h by nomogram. UFH (short-acting, reversed by protamine) when lysis or a procedure may follow; otherwise LMWH or a DOAC.' },
          { text: 'Boosts antithrombin', tone: 'info', at: 7.6, help: 'Heparin binds antithrombin, which then blocks thrombin (IIa) and factor Xa: no new fibrin. Clearing the existing clot is left to the body’s own plasmin, over days to weeks.' },
          { text: 'Platelets: watch for HIT', tone: 'warn', at: 11, help: 'Check platelets every 2–3 days on heparin. A fall ≥ 50 % (typically day 5–10) or a new clot on heparin = suspect heparin-induced thrombocytopenia: stop ALL heparin, including flushes.' }
        ],
        labels: [
          { at: 'lys.front', text: 'New fibrin + platelets', tone: 'bad', from: 1, to: 6 },
          { at: 'lys.hep', text: 'Heparin coats the clot', tone: 'good', from: 6.4 },
          { at: 'lys.clot', text: 'Old clot stays', tone: 'warn', from: 9.6 }
        ],
        hudShow: ['hr', 'bp', 'map', 'spo2', 'rr'],
        camera: { relativeTo: 'lys.center', pos: [[-6, 3.5, 11], [-4.5, 2.6, 9.5], [-2.5, 3, 10.5]], look: [[-2, 0, 0], [-2.6, 0, 0], [-1, 0, 0]], fov: 50,
          portrait: { pos: [[-6, 4, 17], [-4.5, 3.2, 15], [-2.5, 3.4, 16]], look: [[-2.2, 0, 0], [-2.6, 0, 0], [-1, 0, 0]], fov: 62 } },
        env: PA,
        actors: only(['lys', 'dustL'], { lys: { flow: 1, clot: 1, grow: { keys: [[0, 0.1], [5.6, 0.85]] }, hep: { keys: [[2, 0], [6, 1]] }, tpa: 0, plasmin: 0, lyse: 0 } }),
        vitals: { hr: 134, sbp: 78, dbp: 50, spo2: 82, rr: 34 }
      },
      {
        id: 'lysis', title: 'Alteplase: lyse the clot', duration: 18.5, cut: true,
        narration: [
          { at: 0.3, text: 'In high-risk PE, the clot must go now. Alteplase turns plasminogen into plasmin, and plasmin cuts the fibrin that holds the clot together.' },
          { at: 11.2, text: 'If bleeding risk is too high, as right after surgery, a catheter can remove the clot instead.' }
        ],
        caption: [
          { at: 0, text: '*How alteplase works* (not for her: surgery 3 days ago)' },
          { at: 2.6, text: '*Alteplase:* plasminogen → *plasmin*' },
          { at: 6.6, text: 'Plasmin *cuts fibrin* → the clot dissolves' },
          { at: 11.2, text: 'Surgery < 3 weeks? → *catheter* or *surgical* clot removal' }
        ],
        chips: [
          { text: 'Alteplase 100 mg IV over 2 h', tone: 'good', at: 3.2, help: 'Systemic thrombolysis for high-risk PE without contraindications. Many US protocols stop the heparin infusion during alteplase and restart it when the aPTT is ≤ 2× normal. Neuro checks and vitals every 15 min; stop the infusion for headache, neuro change or major bleeding.' },
          { text: 'Bleeding precautions', tone: 'warn', at: 8, help: 'No IM injections, arterial sticks or new central lines; pressure on puncture sites; check gums, urine, stool, wounds; two IVs; baseline neuro exam, CBC, fibrinogen, type and screen.' },
          { text: 'Screen first: contraindications', tone: 'bad', at: 12, help: 'Absolute (ESC 2019): hemorrhagic stroke or stroke of unknown origin ever, ischemic stroke in the last 6 months (3 months on US lists), CNS tumor, major trauma, surgery or head injury in the last 3 weeks (relative on some US lists), bleeding disorder, active bleeding. This patient: hip replacement 3 days ago, so the bleeding risk favors catheter-directed thrombectomy or surgical embolectomy (PERT decision); VA-ECMO if she arrests.' }
        ],
        labels: [
          { at: 'lys.front', text: 'Alteplase arrives', tone: 'info', from: 1.2, to: 5.4 },
          { at: 'lys.plasmin', text: 'Plasminogen → plasmin', tone: 'good', from: 4, to: 9.8 },
          { at: 'lys.fibrin', text: 'Fibrin cut', tone: 'good', from: 7.4, to: 12.6 },
          { at: 'lys.down', text: 'Flow returns (clot removed)', tone: 'good', from: 12.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'spo2', 'rr'],
        camera: { relativeTo: 'lys.center', pos: [[-3.5, 3, 10.5], [0, 2.6, 9], [3, 3.4, 12.5]], look: [[-1.2, 0, 0], [0, 0, 0], [1.5, 0, 0]], fov: 50,
          portrait: { pos: [[-3.5, 3.4, 16], [0, 3, 14.5], [3, 3.8, 19]], look: [[-1.2, 0, 0], [0, 0, 0], [1.5, 0, 0]], fov: 62 } },
        env: PA,
        actors: only(['lys', 'dustL'], { lys: { flow: 1, clot: 1, grow: 0.85, hep: { keys: [[0, 1], [2, 0.4]] }, tpa: { keys: [[0.4, 0], [2.6, 1], [12, 1], [15, 0.2]] }, plasmin: { keys: [[3.2, 0], [7, 1]] }, lyse: { keys: [[6.2, 0], [14.5, 1]] } } }),
        vitals: { hr: { keys: [[0, 134], [11.2, 134], [18, 120]] }, sbp: { keys: [[0, 78], [11.2, 78], [18, 94]] }, dbp: { keys: [[0, 50], [11.2, 50], [18, 60]] }, spo2: { keys: [[0, 82], [11.2, 82], [18, 88]] }, rr: { keys: [[0, 34], [11.2, 34], [18, 32]] } }
      },
      {
        id: 'recover', title: 'Flow returns', duration: 15, cut: true,
        narration: [
          { at: 0.3, text: 'Blood reaches the lungs again. The right ventricle shrinks back, and the pressure recovers.' },
          { at: 7.6, text: 'Anticoagulation continues, usually for at least three months.' }
        ],
        caption: [
          { at: 0, text: 'Flow returns → *dead space closes*' },
          { at: 3.6, text: 'RV shrinks back → *BP ↑ · SpO₂ ↑*' },
          { at: 7.6, text: 'Then anticoagulate *≥ 3 months* (DOAC or warfarin INR 2–3)' }
        ],
        chips: [
          { text: 'After reperfusion: watch for bleeding', tone: 'warn', at: 4.4, help: 'Access site and distal pulses, hip wound, neuro checks, Hgb. Heparin restarted per protocol; aPTT or anti-Xa every 6 h; platelets every 2–3 days (HIT).' },
          { text: 'Teach + prevent the next one', tone: 'good', at: 9.6, help: 'Usually ≥ 3 months of anticoagulation (apixaban or rivaroxaban preferred over warfarin for most; warfarin needs an INR of 2–3), longer if unprovoked. Fall and bleeding precautions; walk early, SCDs in bed.' }
        ],
        labels: [
          { at: 'pe.lungL', text: 'Flow returns', tone: 'good', from: 1.6 },
          { at: 'pe.rv', text: 'RV shrinks back', tone: 'good', from: 4.2 }
        ],
        hudShow: ['hr', 'bp', 'map', 'spo2', 'rr', 'etco2'],
        camera: { relativeTo: 'pe.heart', pos: [[4, 5, 13], [3, 4, 16], [1, 3, 21]], look: [[0.6, 2.6, 0], [0.4, 2.4, 0], [0, 2, 0]], fov: 52,
          portrait: { pos: [[3, 5, 21], [2.5, 4, 25], [1, 3, 32]], look: [[0.5, 2.6, 0], [0.4, 2.4, 0], [0, 2.2, 0]], fov: 64 } },
        env: PATH,
        actors: only(['pe', 'dustP'], { pe: { clot: 1, tpa: 0, lyse: { keys: [[0, 0.75], [3, 1]] }, perf: { keys: [[0.6, 0.12], [4.6, 1]] }, flow: 1, rv: { keys: [[1.6, 0.6], [6.8, 0]] } } }),
        vitals: { hr: { keys: [[0, 120], [7, 104]] }, sbp: { keys: [[0, 94], [7, 112]] }, dbp: { keys: [[0, 60], [7, 70]] }, spo2: { keys: [[0, 88], [7, 93]] }, rr: { keys: [[0, 32], [7, 24]] }, etco2: { keys: [[0, 24], [7, 32]] } }
      },
      {
        id: 'end', title: 'Takeaways', duration: 10, cut: true, hold: true,
        narration: 'Remember: a clot from the leg blocks blood flow to the lungs. Dead space drops the oxygen, and the right ventricle fails. Heparin stops the growth; reperfusion removes the clot.',
        hudShow: ['hr', 'bp', 'map', 'spo2', 'rr'],
        camera: { relativeTo: 'vein.center', orbit: { radius: 15, from: 0.3, speed: 0.07, height: 2.4 }, look: [[0, 1.2, 0]], fov: 50 },
        env: ext(VEIN, { bloom: 0.75 }),
        actors: only(['vein', 'dustV'], { vein: { flow: 1, pump: 1, stasis: 0, injury: 0, hyper: 0, grow: 0, break: 0 } }),
        vitals: { hr: 96, sbp: 118, dbp: 72, spo2: 95, rr: 20 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Virchow’s triad* (stasis, vessel injury, hypercoagulability) → DVT → *embolus* to the pulmonary arteries. Prevent: move early, SCDs, prophylaxis on time.',
            '*Dead space + hypoxemia:* tachypnea, respiratory alkalosis, ETCO₂ ↓, often clear lungs. *RV strain:* dilated RV, troponin/BNP ↑; risk = BP + RV, not clot size.',
            '*Heparin* on suspicion (stops growth). *High risk* (shock): norepinephrine, small fluids at most, avoid intubation, *alteplase 100 mg over 2 h* or catheter/surgery if lysis is contraindicated.'
          ],
          links: [{ text: 'Back to the PE lesson →', href: 'pulmonary-embolus.html', target: '_top' }, { text: 'Massive PE as obstructive shock →', href: '../shock/obstructive.html#pe', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.pe = data;
})();
