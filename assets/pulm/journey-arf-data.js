/*
 * Acute respiratory failure: "Two ways to fail" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/pulm/journey-actors-arf.js: arfAlv, arfChest).
 * Teaching values only, illustrative, not to scale. Same fictional patients and numbers as the lesson
 * (modules/pulmonary/acute-respiratory-failure.html, assets/pulm/acute-respiratory-failure-data.js):
 *   Bed 9, 54-year-old man, pneumonia (type 1): RR 34, SpO₂ 84 % on a non-rebreather, ABG 7.49 / 30 / 52 (HCO₃⁻ 22).
 *     High-flow 60 L/min, FiO₂ 1.0 → SpO₂ ≈ 89 %, RR 32; at 2 h SpO₂ 88 %, RR 36 → ROX = 88 ÷ 1.0 ÷ 36 = 2.4 (< 2.85: failing).
 *     Intubation: preoxygenated to 93 %, lowest 91 %; BP 108/64 → 82/48 after RSI → 104/60 with norepinephrine;
 *     waveform ETCO₂ 38; VT 420 mL (6 mL/kg PBW of 70 kg), RR 22, PEEP 8, FiO₂ 1.0 → SpO₂ 94 %.
 *   Bed 7, COPD (type 2), HCO₃⁻ 30 throughout (pH by Henderson–Hasselbalch 6.1 + log(HCO₃⁻ ÷ 0.03·PaCO₂)):
 *     PaCO₂ 55 → 7.36; 63 → 7.30; 72 → 7.24 (room air, SpO₂ 86 %, PaO₂ 54, RR 28 and shallow, drowsy).
 *     BiPAP 12/5 → 15/5, FiO₂ 0.30 → 0.24 (SpO₂ kept 88–92 %): ABG at 1 h PaCO₂ 61 → pH 7.31, PaO₂ 58, SpO₂ 90 % (as the lesson simulator).
 * Sources: GOLD 2026 report (2027 edition published Nov 2026, not yet reviewed); Casey JD, et al. N Engl J Med. 2026;394(16):1608-1620 (RSI trial); Rochwerg B, et al. Eur Respir J. 2017;50(2):1602426 (ERS/ATS NIV); Davidson AC, et al. Thorax.
 * 2016;71(suppl 2):ii1-ii35 (BTS/ICS); O'Driscoll BR, et al. Thorax. 2017;72(suppl 1):ii1-ii90 (BTS oxygen); Oczkowski S, et al.
 * Eur Respir J. 2022;59(4):2101574 (ERS HFNC); Roca O, et al. Am J Respir Crit Care Med. 2019;199(11):1368-1376 (ROX);
 * Higgs A, et al. Br J Anaesth. 2018;120(2):323-352 (DAS critically ill intubation); Abdo WF, Heunks LM. Crit Care.
 * 2012;16(5):323; Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. 2023.
 */
(function () {
  'use strict';

  var LUNG = { bg: '#0a0610', fogColor: '#0c0612', fog: 0.014, head: 0.4, key: 1.6, rim: 2.6, hemi: 0.4, bloom: 0.75, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.008, head: 0.35, key: 1.7, rim: 2.2, hemi: 0.5, bloom: 0.7, bloomThreshold: 0.6, exposure: 1.05, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  var ALL = ['alv', 'dustA', 'chest', 'dustC'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };
  // a healthy alveolus (every channel set, so any scene can be entered directly)
  var ALV0 = { o2: 1, flow: 1, inflame: 0, leak: 0, flood: 0, surf: 1, hyaline: 0, collapse: 0, breath: 0.7, vt: 0.3, strain: 0, peep: 0, rate: 14, co2: 1, vent: 1, retain: 0, exudate: 0 };
  var CHEST0 = { breath: 1, rate: 14, vt: 0.5, o2: 1, co2out: 1, co2: 0, fatigue: 0, para: 0, access: 0, consol: 0, alert: 1, hfnc: 0, flow: 1, mask: 0, ipap: 0, ett: 0, etco2: 0, hr: 80 };
  var A = function (o) { return Object.assign({}, ALV0, o); };
  var C = function (o) { return Object.assign({}, CHEST0, o); };

  var data = {
    id: 'arf',
    title: 'Acute respiratory failure: two ways to fail',
    kicker: 'Respiratory failure',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.3,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/arf/', ext: 'mp3' }
    },

    actors: {
      alv: { type: 'arfAlv', position: [0, 0, 0] },
      dustA: { type: 'dust', position: [0, 0, 0], size: 34, count: 150, color: '#9ac8ff', seed: 7 },
      chest: { type: 'arfChest', position: [400, 0, 0] },
      dustC: { type: 'dust', position: [400, 2, 0], size: 44, count: 140, color: '#9ab8ff', seed: 5 }
    },

    env: LUNG,

    hud: {
      title: 'Monitor',
      ecgHeight: 30,
      init: { hr: 80, rr: 14, spo2: 97, fio2: 21, ph: 7.4, paco2: 40, pao2: 95, loc: 0, rox: 2.4, roxhide: 1, sbp: 128, dbp: 76 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Hypoxemia, fever, work of breathing and bronchodilators all speed it up.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', color: '#ff6a6a', calc: 'bp', help: 'Blood pressure. Watch it right after intubation: sedative drugs and positive pressure (less venous return) often drop it. Have fluids and a vasopressor ready.' },
        { key: 'rr', label: 'RR', unit: '/min', color: '#ffd166', hot: [10, 24], help: 'Respiratory rate: the earliest sign of distress. A falling RR in a tired patient who is not better = fatigue, not recovery.' },
        { key: 'spo2', label: 'SpO₂', unit: '%', color: '#6cc8ff', hot: [88, null], help: 'Pulse oximetry shows oxygen only: it can look fine while the CO₂ climbs. Target 88–92 % if at risk of CO₂ retention (COPD); most others 94–98 % (BTS 2017; many ICUs use 92–96 %).' },
        { key: 'fio2', label: 'FiO₂', unit: '%', color: '#c8a8ff', help: 'Inspired O₂ (21 % = room air). A non-rebreather gives roughly 60–80 %; high-flow nasal cannula and the ventilator give a set FiO₂ up to 100 %.' },
        { key: 'ph', label: 'pH', unit: '', color: '#ffb0d0', digits: 2, hot: [7.35, 7.45], help: 'Normal 7.35–7.45. Type 2 failure: pH < 7.35 with PaCO₂ > 50 = acute respiratory acidosis. In COPD, BiPAP is indicated when pH < 7.35 (most benefit at 7.25–7.35).' },
        { key: 'paco2', label: 'PaCO₂', unit: 'mmHg', color: '#b8ff5a', hot: [35, 45], help: 'Normal 35–45. It rises when ventilation falls (tired muscles, drugs, CO₂ narcosis). Fast breathing in type 1 failure lowers it (respiratory alkalosis).' },
        { key: 'pao2', label: 'PaO₂', unit: 'mmHg', color: '#9fd0ff', hot: [60, null], help: 'Normal about 80–100 on room air. Type 1 failure: PaO₂ < 60 mmHg (SpO₂ about 90 % or less).' },
        { key: 'loc', label: 'LOC', unit: '', color: '#e0d0ff', texts: ['Alert', 'Anxious', 'Drowsy', 'Obtunded', 'Sedated'], help: 'Level of consciousness. Hypoxemia: restless, anxious. Rising CO₂: headache, drowsy, then unresponsive (CO₂ narcosis). Can they protect the airway?' },
        { key: 'rox', label: 'ROX', unit: '', color: '#7cf0d0', digits: 1, blankWhen: 'roxhide', hot: [4.88, null], help: 'ROX index = (SpO₂ ÷ FiO₂) ÷ RR, FiO₂ as a decimal (Roca 2019, pneumonia on high-flow). ≥ 4.88 at 2, 6 or 12 h = lower risk of intubation; < 2.85 at 2 h (< 3.47 at 6 h, < 3.85 at 12 h) = high risk of failure. Only meaningful on high-flow, at 2, 6 and 12 h (blank until then). Here at 2 h: 88 ÷ 1.0 ÷ 36 = 2.4.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Two jobs', duration: 10, still: 7,
        narration: 'Your lungs have two jobs: get oxygen in, and get carbon dioxide out. Respiratory failure is when one of them breaks.',
        caption: [
          { at: 0, text: 'The lung has *two jobs*.' },
          { at: 3.2, text: '*O₂ in* · *CO₂ out*. Failure = one of them breaks.' }
        ],
        labels: [
          { at: 'alv.o2', text: 'O₂ in', tone: 'good', from: 3 },
          { at: 'alv.co2', text: 'CO₂ out', tone: 'info', from: 4.5 }
        ],
        hudShow: ['hr', 'rr', 'spo2'],
        camera: { relativeTo: 'alv.center', orbit: { radius: 17, from: -0.4, speed: 0.06, height: 3 }, look: [[0, 0.4, 0]], fov: 46 },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: A({}) }),
        vitals: { hr: 80, rr: 14, spo2: 97, fio2: 21, ph: 7.4, paco2: 40, pao2: 95, loc: 0, sbp: 128, dbp: 76 }
      },
      {
        id: 'normal', title: 'Oxygen in, CO₂ out', duration: 15, cut: true,
        narration: 'Oxygen crosses the thin alveolar wall into the blood. Carbon dioxide crosses the other way, and each breath carries it out. Normal: an arterial oxygen near ninety-five, and an arterial carbon dioxide of forty.',
        caption: [
          { at: 0, text: '*O₂* crosses into the capillary: blood turns red.' },
          { at: 4.4, text: '*CO₂* crosses into the alveolus and is *breathed out*.' },
          { at: 8.6, text: 'Normal: *PaO₂ ≈ 95 · PaCO₂ 40 · pH 7.40*.' }
        ],
        chips: [
          { text: 'CO₂ = ventilation', tone: 'info', at: 5, help: 'PaCO₂ depends on how much air moves in and out of the alveoli (alveolar ventilation): less ventilation → CO₂ rises. Oxygenation depends more on matching air and blood (V/Q), FiO₂ and PEEP.' }
        ],
        labels: [
          { at: 'alv.o2', text: 'O₂ → blood', tone: 'good', from: 0.8 },
          { at: 'alv.blood', text: 'CO₂ from the blood', tone: 'info', from: 4.6 },
          { at: 'alv.duct', text: 'Breathed out', tone: 'info', from: 6.2 }
        ],
        hudShow: ['spo2', 'ph', 'paco2', 'pao2'],
        camera: { relativeTo: 'alv.center', pos: [[2.0, 3.2, 16.5], [3.4, 0.4, 13.5]], look: [[0, 0.2, 0], [0, -1.6, 0]], fov: 46,
          portrait: { pos: [[2.4, 3.2, 21], [3.8, 0.6, 18]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: A({ retain: { keys: [[3.5, 0], [5, 0.35], [8, 0.15]] } }) }),
        vitals: { hr: 80, rr: 14, spo2: 97, fio2: 21, ph: 7.4, paco2: 40, pao2: 95, loc: 0 }
      },
      {
        id: 'type1', title: 'Type 1: O₂ can\'t get in', duration: 21, cut: true,
        narration: 'Type one: oxygen can\'t get in. Pneumonia fills the alveoli with pus and fluid. Blood still flows past them, but picks up no oxygen. This is shunt. Even on a non-rebreather, the saturation stays at eighty-four percent. Breathing fast blows the carbon dioxide down to thirty.',
        caption: [
          { at: 0, text: '*Type 1 (hypoxemic): O₂ can\'t get in.*' },
          { at: 3.4, text: 'Pneumonia: alveoli *filled with exudate*.' },
          { at: 7.2, text: 'Blood passes without picking up O₂: *shunt*.' },
          { at: 11, text: 'Non-rebreather: *SpO₂ still 84 %*. Shunt barely responds to O₂.' },
          { at: 16.2, text: 'Fast breathing: *PaCO₂ 30, pH 7.49*. ABG 7.49 / 30 / 52.' }
        ],
        chips: [
          { text: 'Type 1: PaO₂ < 60', tone: 'bad', at: 8, help: 'Hypoxemic respiratory failure: PaO₂ < 60 mmHg, with a normal or low PaCO₂. Causes: V/Q mismatch (pneumonia, asthma, COPD), shunt (consolidation, ARDS, edema, atelectasis), diffusion problems; low inspired O₂ (altitude).' },
          { text: 'Shunt: FiO₂ ↑, SpO₂ ↔', tone: 'warn', at: 12, help: 'Blood that passes flooded or collapsed alveoli never meets the extra O₂, so raising the FiO₂ hardly raises the PaO₂. V/Q mismatch, by contrast, responds well to O₂. The A–a gradient is wide in both.' }
        ],
        labels: [
          { at: 'alv.fluid', text: 'Pneumonia exudate', tone: 'warn', from: 3.6 },
          { at: 'alv.neutro', text: 'Neutrophils', tone: 'warn', from: 4.5, to: 9 },
          { at: 'alv.shunt', text: 'Dark blood: shunt', tone: 'bad', from: 7.4 }
        ],
        hudShow: ['hr', 'rr', 'spo2', 'fio2', 'ph', 'paco2', 'pao2', 'loc'],
        camera: { relativeTo: 'alv.center', pos: [[-3.5, 2.4, 14], [-1, 0.6, 11.5], [2.5, 1.2, 12.5]], look: [[0, 0.4, 0], [0, -0.3, 0], [0, 0, 0]], fov: 46,
          portrait: { pos: [[-4, 2.4, 18.5], [-1.2, 0.8, 16], [2.8, 1.4, 17]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: A({ inflame: { keys: [[0.5, 0], [4, 0.8], [20, 0.6]] }, leak: { keys: [[1.5, 0], [4, 0.6], [12, 0.25]] }, flood: { keys: [[2.5, 0], [10, 0.6]] }, exudate: 1, surf: { keys: [[6, 1], [11, 0.5]] }, collapse: { keys: [[6, 0], [11, 0.3]] }, o2: { keys: [[0, 1], [10, 0.55], [12, 0.75]] }, rate: { keys: [[0, 14], [16, 34]] }, vt: 0.2, vent: 1, co2: 1 }) }),
        vitals: {
          hr: { keys: [[0, 84], [12, 124]] }, rr: { keys: [[0, 16], [12, 34]] },
          spo2: { keys: [[0, 96], [8, 86], [12, 84]] }, fio2: { keys: [[0, 21], [10.5, 21], [12, 80]] },
          pao2: { keys: [[0, 90], [8, 50], [12, 52]] }, paco2: { keys: [[0, 40], [16, 30]] }, ph: { keys: [[0, 7.4], [16, 7.49]] },
          loc: { keys: [[0, 0], [8, 1]] }
        }
      },
      {
        id: 'pump', title: 'Type 2: a tired pump', duration: 19, cut: true,
        narration: 'Type two: carbon dioxide can\'t get out. This patient with COPD has fought to breathe for three days. The diaphragm tires. Breaths get shallow and weak. The belly sinks in as the chest rises: paradoxical breathing. Exhaustion.',
        caption: [
          { at: 0, text: '*Type 2 (hypercapnic): CO₂ can\'t get out.*' },
          { at: 3.6, text: 'COPD exacerbation: *neck muscles working*, RR 28.' },
          { at: 8.4, text: 'The *diaphragm tires*: breaths get *shallow* and weak.' },
          { at: 13.2, text: 'Belly sinks in as the chest rises: *paradoxical breathing* = exhaustion.' }
        ],
        chips: [
          { text: 'Shallow + tired = failing', tone: 'bad', at: 10, help: 'Fast, shallow breaths move little fresh air (much of each breath is dead space). Later, a tired patient breathing slower without improving is about to stop. Look at the whole patient: mental status, effort, the ABG. Call for help before the SpO₂ falls.' },
          { text: 'Causes of type 2', tone: 'info', at: 14.5, help: 'Pump or drive failure: COPD or asthma exacerbation (fatigue), opioids or sedatives, neuromuscular weakness (Guillain–Barré, myasthenia), chest wall problems, severe obesity, CO₂ narcosis. Any type 1 patient who tires out can become mixed.' }
        ],
        labels: [
          { at: 'chest.neck', text: 'Accessory muscles', tone: 'warn', from: 3.8, to: 9 },
          { at: 'chest.diaphragm', text: 'Tired diaphragm', tone: 'bad', from: 8.6 },
          { at: 'chest.belly', text: 'Belly sinks in', tone: 'bad', from: 13.4 }
        ],
        hudShow: ['rr', 'spo2', 'fio2', 'ph', 'paco2', 'loc'],
        camera: { relativeTo: 'chest.center', pos: [[-4, 2.5, 25], [-2, 0, 21], [5, -3, 16]], look: [[0, 1.5, 0], [0, 0, 0], [0, -3.4, 0]], fov: 46,
          portrait: { pos: [[-4, 2, 31], [-2, 0, 27], [6, -3, 21]], fov: 56 } },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({ rate: { keys: [[0, 28], [8, 28], [16, 26]] }, vt: { keys: [[0, 0.55], [8, 0.4], [14, 0.25]] }, access: { keys: [[0, 0.9], [8, 0.9], [14, 0.35]] }, fatigue: { keys: [[6, 0], [11, 1]] }, para: { keys: [[12, 0], [14, 1]] }, co2: { keys: [[0, 0.2], [18, 0.75]] }, co2out: { keys: [[0, 0.9], [16, 0.35]] }, o2: 0.6, alert: { keys: [[0, 0.8], [18, 0.4]] }, hr: 112 }) }),
        vitals: {
          hr: 112, sbp: 154, dbp: 88, fio2: 21, rr: { keys: [[0, 28], [8, 28], [16, 26]] }, spo2: { keys: [[0, 89], [18, 86]] },
          paco2: { keys: [[0, 55], [18, 63]] }, ph: { keys: [[0, 7.36], [18, 7.3]] }, pao2: { keys: [[0, 60], [18, 56]] }, loc: { keys: [[0, 1], [14, 2]] }
        }
      },
      {
        id: 'co2', title: 'CO₂ piles up', duration: 17, cut: true,
        narration: 'Too little fresh air reaches the alveoli to wash the carbon dioxide away. It builds up in the blood. The pH falls to seven point two four, and the patient gets drowsy: carbon dioxide narcosis.',
        caption: [
          { at: 0, text: 'Too little fresh air: *CO₂ lingers in the alveoli*.' },
          { at: 4.6, text: 'It *builds up in the blood*: PaCO₂ 72.' },
          { at: 8.6, text: '*pH 7.24*, drowsy: *CO₂ narcosis*. ABG 7.24 / 72 / 54, HCO₃⁻ 30.' }
        ],
        chips: [
          { text: 'Type 2: PaCO₂ > 50 + pH < 7.35', tone: 'bad', at: 8.6, help: 'Hypercapnic respiratory failure: PaCO₂ > 50 mmHg with pH < 7.35. HCO₃⁻ 30: acute alone would be about 27 (+1 per 10), chronic about 35–37 (+3.5–4 per 10): this is acute-on-chronic.' },
          { text: 'COPD: SpO₂ 88–92 %', tone: 'warn', at: 12, help: 'Give controlled O₂ (Venturi 24–28 % or low-flow cannula) to SpO₂ 88–92 %. Too much O₂ raises the CO₂ further: worse V/Q matching (less hypoxic vasoconstriction) and the Haldane effect, plus some fall in breathing. Never withhold O₂ from a hypoxemic patient.' }
        ],
        labels: [
          { at: 'alv.co2', text: 'CO₂ trapped', tone: 'bad', from: 1.5 },
          { at: 'alv.blood', text: 'CO₂ in the blood', tone: 'bad', from: 4.8 }
        ],
        hudShow: ['rr', 'spo2', 'fio2', 'ph', 'paco2', 'pao2', 'loc'],
        camera: { relativeTo: 'alv.center', pos: [[3.5, 2.4, 13.5], [-1, 1.2, 11]], look: [[0, 0.3, 0], [0, 0.4, 0]], fov: 46,
          portrait: { pos: [[4, 2.6, 18], [-1.2, 1.4, 15.5]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: A({ vent: { keys: [[0, 0.4], [5, 0.05]] }, co2: 1, retain: { keys: [[2, 0.2], [8, 1]] }, rate: 26, vt: 0.06, breath: 0.6, o2: 0.55 }) }),
        vitals: { rr: 26, fio2: 21, spo2: 86, pao2: 54, paco2: { keys: [[0, 63], [9, 72]] }, ph: { keys: [[0, 7.3], [9, 7.24]] }, loc: 2, hr: 112 }
      },
      {
        id: 'hfnc', title: 'Type 1 rescue: high flow', duration: 19, cut: true,
        narration: 'For the pneumonia patient: heated, humidified high-flow oxygen through the nose, at sixty liters a minute and one hundred percent oxygen. Score the ROX index at two hours. Here it is two point four: high-flow is failing.',
        caption: [
          { at: 0, text: 'Type 1: *high-flow nasal cannula* (HFNC).' },
          { at: 3.6, text: '*60 L/min, FiO₂ 1.0*: heated, humidified; a little PEEP.' },
          { at: 9.4, text: '2 h: *ROX = (SpO₂ ÷ FiO₂) ÷ RR* = 88 ÷ 1.0 ÷ 36 = *2.4*.' },
          { at: 14, text: '< 2.85 at 2 h: *failing. Prepare to intubate.*' }
        ],
        chips: [
          { text: 'HFNC first for type 1', tone: 'good', at: 4.5, help: 'ERS 2022: in acute hypoxemic respiratory failure, high-flow nasal cannula is suggested over conventional O₂ and over NIV. It gives a precise high FiO₂, flushes dead space and adds a little PEEP (about 1 cmH₂O per 10 L/min with the mouth closed).' },
          { text: 'ROX ≥ 4.88 = reassuring', tone: 'info', at: 10.5, help: 'Roca 2019: ROX ≥ 4.88 at 2, 6 or 12 h predicts HFNC success; < 2.85 / 3.47 / 3.85 at 2 / 6 / 12 h predicts failure. A predictor, not an order: exhaustion, confusion or shock means intubate whatever the number. Delayed intubation after HFNC failure is linked to worse outcomes.' }
        ],
        labels: [
          { at: 'chest.prongs', text: 'High-flow prongs', tone: 'info', from: 1, to: 9 },
          { at: 'chest.consol', text: 'Consolidation (right lower lobe)', tone: 'warn', from: 5 },
          { at: 'chest.belly', text: 'Paradoxical breathing', tone: 'bad', from: 14.2 }
        ],
        hudShow: ['hr', 'rr', 'spo2', 'fio2', 'rox', 'loc'],
        camera: { relativeTo: 'chest.head', pos: [[3.2, 0.6, 8], [3.5, -1.5, 11], [4.5, -5.5, 19]], look: [[0, -0.2, 0], [0, -1.5, 0], [0, -6.5, 0]], fov: 46,
          portrait: { pos: [[3.6, 0.4, 10.5], [4, -2, 14], [5, -6, 25]], fov: 56 } },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({ hfnc: { keys: [[0, 0], [2, 1]] }, flow: 1, consol: 1, rate: { keys: [[0, 34], [6, 32], [12, 36]] }, vt: 0.35, o2: 1, co2out: 0.5, access: { keys: [[0, 0.8], [8, 0.6], [14, 0.9]] }, fatigue: { keys: [[11, 0], [15, 0.7]] }, para: { keys: [[13, 0], [15, 1]] }, alert: 0.75, hr: 124 }) }),
        vitals: {
          hr: { keys: [[0, 124], [6, 122], [12, 128]] }, sbp: 108, dbp: 64, fio2: { keys: [[0, 80], [2.5, 100]] },
          rr: { keys: [[0, 34], [6, 32], [12, 36]] }, spo2: { keys: [[0, 84], [6, 89], [12, 88]] },
          rox: 2.4, roxhide: { keys: [[0, 1], [9.3, 1], [9.4, 0]] }, loc: 1, paco2: 32, ph: 7.47, pao2: 58
        }
      },
      {
        id: 'bipap', title: 'Type 2 rescue: BiPAP', duration: 20, cut: true,
        narration: 'For the COPD patient: bye-pap. With each breath, the higher inspiratory pressure pushes a bigger breath in, and washes the carbon dioxide out. The lower expiratory pressure keeps the airways open. Recheck the blood gas in one to two hours.',
        caption: [
          { at: 0, text: 'Type 2: *BiPAP* (bilevel NIV), with nebs, steroid, antibiotic.' },
          { at: 3.6, text: '*IPAP* pushes a bigger breath in → *washes CO₂ out*.' },
          { at: 9.4, text: '*EPAP* keeps the airways open (oxygenation, easier triggering).' },
          { at: 13.6, text: 'ABG at 1–2 h: *7.31 / 61*. Better: keep going. Worse: intubate.' }
        ],
        chips: [
          { text: 'BiPAP if pH < 7.35', tone: 'good', at: 2, help: 'ERS/ATS 2017: bilevel NIV for a COPD exacerbation with acute respiratory acidosis (pH ≤ 7.35). Most evidence at pH 7.25–7.35; below 7.25, a trial only where intubation is immediately available. Here: 12/5, then 15/5; FiO₂ 0.30 → 0.24 to keep SpO₂ 88–92 %.' },
          { text: 'IPAP − EPAP = pressure support', tone: 'info', at: 6, help: 'The gap between IPAP and EPAP (pressure support) sets the breath size and so the CO₂ clearance. To lower CO₂: raise the IPAP. To raise O₂: raise the FiO₂ or EPAP. BTS/ICS 2016: raise IPAP stepwise toward 20 (up to 30 with expert input).' },
          { text: 'No NIV if…', tone: 'warn', at: 15, help: 'Can\'t protect the airway (unresponsive), vomiting or high aspiration risk, facial trauma or recent upper GI / airway surgery, hemodynamic instability, uncooperative, copious secretions. Watch for gastric distension and pressure injury from the mask.' }
        ],
        labels: [
          { at: 'chest.mask', text: 'Full-face mask', tone: 'info', from: 1.5, to: 8 },
          { at: 'chest.lungR', text: 'Bigger breaths', tone: 'good', from: 4 },
          { at: 'chest.brain', text: 'Waking up', tone: 'good', from: 14 }
        ],
        hudShow: ['rr', 'spo2', 'fio2', 'ph', 'paco2', 'loc'],
        camera: { relativeTo: 'chest.head', pos: [[-3.6, 0.8, 8.5], [-4.5, -3, 15], [-3, -6.5, 22]], look: [[0, -0.4, 0], [0, -3.5, 0], [0, -6.8, 0]], fov: 46,
          portrait: { pos: [[-4, 0.6, 11], [-5, -3, 19], [-3.5, -6.5, 28]], fov: 56 } },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({ mask: { keys: [[0, 0], [2, 1]] }, ipap: { keys: [[2, 0], [4, 1]] }, rate: { keys: [[0, 26], [4, 22], [14, 20]] }, vt: { keys: [[0, 0.2], [4.5, 0.7]] }, fatigue: { keys: [[0, 1], [12, 0.3]] }, para: { keys: [[0, 1], [5, 0]] }, access: { keys: [[0, 0.3], [6, 0.15]] }, co2: { keys: [[0, 0.8], [14, 0.25]] }, co2out: { keys: [[0, 0.4], [5, 1]] }, o2: 0.7, alert: { keys: [[0, 0.4], [16, 0.9]] }, hr: 106 }) }),
        vitals: {
          hr: { keys: [[0, 112], [14, 100]] }, sbp: 148, dbp: 84, rr: { keys: [[0, 26], [4, 22], [14, 20]] },
          fio2: { keys: [[0, 21], [2, 30], [12, 30], [15, 24]] }, spo2: { keys: [[0, 86], [6, 91], [12, 92], [16, 90]] },
          paco2: { keys: [[0, 72], [13.5, 72], [15.5, 61]] }, ph: { keys: [[0, 7.24], [13.5, 7.24], [15.5, 7.31]] }, pao2: { keys: [[0, 54], [6, 62], [12, 64], [15, 58]] },
          loc: { keys: [[0, 2], [12, 2], [15, 0]] }
        }
      },
      {
        id: 'intubate', title: 'Still failing: intubate', duration: 23, cut: true,
        narration: 'If support is failing, don\'t wait for an arrest: intubate. Preoxygenate first. After rapid sequence intubation, confirm the tube with waveform end-tidal carbon dioxide, and expect the blood pressure to drop. Then give small breaths: six to eight milliliters per kilogram of predicted body weight.',
        caption: [
          { at: 0, text: 'Failing (ROX 2.4, exhausted): *planned intubation*, not a crash one.' },
          { at: 4.2, text: '*Preoxygenate* (high-flow or NIV + BVM with PEEP).' },
          { at: 5.6, text: '→ *RSI*: high-flow left on for apneic O₂ until the tube is in.' },
          { at: 9, text: 'Confirm with *waveform ETCO₂*: sustained square waves, ETCO₂ 38.' },
          { at: 13.4, text: '*Post-intubation hypotension*: 82/48 → fluid, norepinephrine.' },
          { at: 17.4, text: 'Vent: *VT 6–8 mL/kg PBW* (420 mL), RR 22, PEEP 8, FiO₂ 1.0 → wean.' }
        ],
        chips: [
          { text: 'Intubate when…', tone: 'bad', at: 1.5, help: 'Can\'t protect the airway (GCS ≤ 8, vomiting, no cough / gag); failing NIV or high-flow (pH falling, ROX low, exhaustion, paradoxical breathing); refractory hypoxemia; shock; expected course (airway burns).' },
          { text: 'RSI drugs', tone: 'info', at: 6, help: 'Induction: etomidate or ketamine (reduced doses; pressor ready). In the 2025 RSI trial ketamine caused more peri-intubation collapse, with no mortality difference. Paralytic: rocuronium, or succinylcholine unless hyperkalemia risk (K⁺ high, burns or crush > 24 h, neuromuscular disease, prolonged immobility). Then sedation: propofol (hypotension) or dexmedetomidine (bradycardia), plus analgesia.' },
          { text: 'ETCO₂ = the gold standard', tone: 'good', at: 10, help: 'DAS 2018: waveform capnography for every intubation. No trace = not in the trachea ("no trace = wrong place"). Then breath sounds both sides, chest rise, tube depth at the teeth, chest x-ray (tip about 3–5 cm above the carina).' }
        ],
        labels: [
          { at: 'chest.tube', text: 'Endotracheal tube', tone: 'info', from: 6.6 },
          { at: 'chest.cuff', text: 'Cuff', tone: 'info', from: 8, to: 13 },
          { at: 'chest.capno', text: 'Waveform ETCO₂', tone: 'good', from: 9.4 }
        ],
        hudShow: ['hr', 'bp', 'rr', 'spo2', 'fio2', 'loc'],
        camera: { relativeTo: 'chest.head', pos: [[8.5, 0.5, 9], [9, -2, 8], [6, -5, 18]], look: [[1.2, -1.2, 0.8], [0.5, -3, 0.5], [0.5, -6, 0]], fov: 46,
          portrait: { pos: [[10, 0.5, 12], [11, -2.5, 11], [7, -5, 25]], fov: 56 } },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({ hfnc: { keys: [[0, 1], [8.6, 1], [9.3, 0]] }, consol: { keys: [[0, 1], [5, 0.3]] }, ett: { keys: [[6, 0], [8.6, 1]] }, etco2: { keys: [[8.8, 0], [9.8, 1]] }, rate: { keys: [[0, 36], [5, 36], [5.6, 4], [8.5, 4], [9.5, 22]] }, breath: { keys: [[0, 1], [5.4, 1], [5.8, 0], [8.6, 0], [9.2, 1]] }, vt: { keys: [[0, 0.3], [9, 0.45]] }, fatigue: { keys: [[0, 0.7], [6, 0]] }, para: { keys: [[0, 1], [5.5, 0]] }, access: { keys: [[0, 0.8], [5.5, 0]] }, alert: { keys: [[0, 0.7], [5.5, 0.15]] }, o2: 1, co2out: 1, hr: 118 }) }),
        vitals: {
          hr: { keys: [[0, 128], [9, 112], [20, 104]] }, rr: { keys: [[0, 36], [5, 36], [6, 0], [9, 0], [9.5, 22]] },
          spo2: { keys: [[0, 88], [4, 93], [7, 91], [9, 91], [20, 94]] }, fio2: 100,
          sbp: { keys: [[0, 108], [11, 108], [13, 82], [16.5, 82], [19, 104]] }, dbp: { keys: [[0, 64], [11, 64], [13, 48], [16.5, 48], [19, 60]] },
          loc: { keys: [[0, 1], [5.4, 1], [5.5, 4]] }
        }
      },
      {
        id: 'recover', title: 'Recovery', duration: 12, cut: true,
        narration: 'Treat the cause. As the pneumonia clears and the airways open, oxygen crosses again, carbon dioxide leaves again, and support is weaned step by step.',
        caption: [
          { at: 0, text: '*Treat the cause*: antibiotics, bronchodilators, steroid.' },
          { at: 4.4, text: 'Exudate clears: *O₂ in, CO₂ out* again → wean support.' }
        ],
        chips: [
          { text: 'Wean + prevent', tone: 'good', at: 6, help: 'Daily sedation interruption + spontaneous breathing trial; head of bed 30–45°, oral care; early mobility. COPD: inhaler technique, pulmonary rehab, smoking cessation, vaccines, follow-up.' }
        ],
        labels: [
          { at: 'alv.o2', text: 'O₂ → blood', tone: 'good', from: 5 },
          { at: 'alv.duct', text: 'CO₂ out', tone: 'good', from: 6.5 }
        ],
        hudShow: ['spo2', 'fio2', 'ph', 'paco2', 'pao2'],
        camera: { relativeTo: 'alv.center', pos: [[-2.5, 2.4, 13], [-0.5, 1.6, 15.5]], look: [[0, 0.3, 0], [0, 0.2, 0]], fov: 46,
          portrait: { pos: [[-2.8, 2.6, 17.5], [-0.6, 1.8, 20.5]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: A({ exudate: 1, inflame: { keys: [[0, 0.5], [5, 0]] }, leak: 0, flood: { keys: [[0, 0.55], [8, 0]] }, surf: { keys: [[3, 0.5], [8, 1]] }, collapse: { keys: [[2, 0.3], [8, 0]] }, o2: { keys: [[0, 0.7], [8, 1]] }, retain: 0, vent: 1, rate: 16 }) }),
        vitals: { spo2: { keys: [[0, 92], [9, 95]] }, fio2: { keys: [[0, 60], [9, 40]] }, pao2: { keys: [[0, 70], [9, 80]] }, paco2: 40, ph: 7.4, loc: 0, hr: 92, rr: 16, sbp: 122, dbp: 72 }
      },
      {
        id: 'end', title: 'Takeaways', duration: 9, cut: true, hold: true,
        narration: 'Remember: type one, oxygen can\'t get in. Type two, carbon dioxide can\'t get out. Match the support to the type, and intubate before the arrest.',
        hudShow: ['spo2', 'ph', 'paco2', 'pao2'],
        camera: { relativeTo: 'alv.center', orbit: { radius: 15, from: 0.2, speed: 0.08, height: 2.6 }, look: [[0, 1, 0]], fov: 46 },
        env: ext(LUNG, { bloom: 0.65 }),
        actors: only(['alv', 'dustA'], { alv: A({}) }),
        vitals: { spo2: 95, fio2: 40, ph: 7.4, paco2: 40, pao2: 80 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Type 1 (hypoxemic): PaO₂ < 60.* V/Q mismatch, shunt (pneumonia, edema, ARDS), diffusion. Shunt barely responds to O₂. → *High-flow nasal cannula*, treat the cause, *ROX* at 2, 6, 12 h (≥ 4.88 reassuring).',
            '*Type 2 (hypercapnic): PaCO₂ > 50 + pH < 7.35.* Tired pump or low drive. COPD: *SpO₂ 88–92 %* (Venturi), nebs + steroid, *BiPAP if pH < 7.35* (IPAP washes out CO₂), ABG at 1–2 h.',
            '*Failing? Intubate early:* preoxygenate, RSI, *waveform ETCO₂*, expect hypotension, VT 6–8 mL/kg PBW.'
          ],
          links: [{ text: 'Back to the acute respiratory failure lesson →', href: 'acute-respiratory-failure.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.arf = data;
})();
