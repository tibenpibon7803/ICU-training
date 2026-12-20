/*
 * Mechanical ventilation complications: "When the ventilator hurts" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/pulm/journey-actors-mvc.js: mvcAlv, mvcChest).
 * Teaching values only, illustrative, not to scale. Same fictional patients and numbers as the lesson
 * (modules/pulmonary/mechanical-ventilation-complications.html, assets/pulm/mechanical-ventilation-complications-data.js):
 *   Bed 12, 62-year-old man (he / him), 175 cm (PBW 70.6 kg), pneumonia → ARDS, day 3 on the vent.
 *     VC-AC VT 420 (6 mL/kg PBW), RR 22, PEEP 10, FiO₂ 0.5.
 *     Stable: HR 96, BP 122/72, SpO₂ 94 %, Ppeak 32, Pplat 24 (driving pressure 14, peak − plateau 8), VT out 420, ETCO₂ 38.
 *     Left tension pneumothorax: HR 134, BP 78/48, SpO₂ 79 %, Ppeak 50, Pplat 42, VT out 420, ETCO₂ 24.
 *     After the needle: HR 112, BP 104/62, SpO₂ 88 %, Ppeak 36, Pplat 28, ETCO₂ 34. Chest tube: HR 106, BP 110/66, SpO₂ 90 %.
 *     Back on VT 420: HR 104, BP 112/66, SpO₂ 92 %, Ppeak 34, Pplat 26, ETCO₂ 36.
 *     Day 9: FiO₂ 0.40, PEEP 5, HR 88, BP 124/72, SpO₂ 96 %, RR 18; SAT → RASS 0; SBT PS 5 / PEEP 5: RR 24, VT 400 → RSBI 60;
 *     60 min: HR 96, BP 128/74, SpO₂ 95 %, cuff leak present → extubate → high-flow.
 *   Bed 4, 71-year-old woman (she / her), severe COPD. VC-AC VT 400, PEEP 5. After the mucus plug is suctioned:
 *     Ppeak 30, Pplat 19, SpO₂ 93 % (RR 16, HR 108, BP 132/76). RR raised to 26: HR 118, BP 82/46, SpO₂ 91 %, Ppeak 44,
 *     Pplat 30, ETCO₂ 34, total PEEP 15 (set 5). Disconnect: HR 104, BP 108/60, Ppeak 34, Pplat 22, ETCO₂ 40.
 *     RR 14 + albuterol: HR 96, BP 118/68, Ppeak 30, Pplat 18, ETCO₂ 46, total PEEP 7.
 * Sources (same as the lesson's reference list): Fan E, et al. Am J Respir Crit Care Med. 2017;195(9):1253-1263; Qadir N, et al.
 * Am J Respir Crit Care Med. 2024;209(1):24-36; Ouellette DR, et al. Chest. 2017;151(1):166-180; Girard TD, et al. Am J Respir
 * Crit Care Med. 2017;195(1):120-133; Devlin JW, et al. Crit Care Med. 2018;46(9):e825-e873; Lewis K, et al. Crit Care Med.
 * 2025;53(3):e711-e727; Pun BT, et al. Crit Care Med. 2019;47(1):3-14; Klompas M, et al. Infect Control Hosp Epidemiol.
 * 2022;43(6):687-713; ATLS Student Course Manual, 11th ed. 2025 (needle site); Hartjes TM, ed. Core Curriculum for High Acuity,
 * Progressive, and Critical Care Nursing. 8th ed. 2023.
 */
(function () {
  'use strict';

  var LUNG = { bg: '#0a0610', fogColor: '#0c0612', fog: 0.012, head: 0.4, key: 1.6, rim: 2.6, hemi: 0.4, bloom: 0.75, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.007, head: 0.35, key: 1.7, rim: 2.2, hemi: 0.5, bloom: 0.62, bloomThreshold: 0.62, exposure: 1.05, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  var ALL = ['alv', 'dustA', 'chest', 'dustC'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };
  // Bed 12's injured lung (pneumonia → ARDS) on lung-protective settings; every channel set so any scene can be entered directly
  var ALV0 = { o2: 0.8, flow: 1, inflame: 0.45, leak: 0.2, flood: 0.4, surf: 0.4, hyaline: 0.5, collapse: 0.5, breath: 1, vt: 0.35, strain: 0, peep: 1, rate: 22, co2: 1, vent: 1, retain: 0, exudate: 1, burst: 0, escape: 0, pleura: 0 };
  // Bed 12 on the vent: tube in, cuff up, no spontaneous effort
  var CHEST0 = { breath: 1, rate: 22, vt: 0.45, o2: 0.8, co2out: 0.8, co2: 0, fatigue: 0, para: 0, access: 0, consol: 0.5, alert: 0.3, hfnc: 0, flow: 1, mask: 0, ipap: 0, ett: 1, etco2: 0, hr: 96,
    ptx: 0, leak: 0, shift: 0, needle: 0, hiss: 0, ctube: 0, bag: 0, disc: 0, puff: 0, trap: 0, vscreen: 1, ppk: 32, ppl: 24, peep: 10, tpeep: 0, vtml: 420, palarm: 0, spont: 0 };
  var A = function (o) { return Object.assign({}, ALV0, o); };
  var C = function (o) { return Object.assign({}, CHEST0, o); };
  var BED12 = { hr: 96, sbp: 122, dbp: 72, spo2: 94, rr: 22, fio2: 50, ppk: 32, pplat: 24, peep: 10, tpeep: 0, tphide: 1, vt: 420, etco2: 38, rsbi: 60, rsbihide: 1, offvent: 0, rrhide: 0 };

  var data = {
    id: 'mvc',
    title: 'When the ventilator hurts',
    kicker: 'Ventilator complications',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.2,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/mvc/', ext: 'mp3' }
    },

    actors: {
      alv: { type: 'mvcAlv', position: [0, 0, 0] },
      dustA: { type: 'dust', position: [0, 0, 0], size: 40, count: 150, color: '#9ac8ff', seed: 7 },
      chest: { type: 'mvcChest', position: [400, 0, 0] },
      dustC: { type: 'dust', position: [400, 2, 0], size: 46, count: 140, color: '#9ab8ff', seed: 5 }
    },

    env: BODY,

    hud: {
      title: 'Monitor',
      ecgHeight: 30,
      init: BED12,
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. A sudden jump with a falling BP on the vent: think tension pneumothorax or auto-PEEP.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', color: '#ff6a6a', calc: 'bp', help: 'Blood pressure. Positive pressure lowers venous return. A sudden fall with high pressures = tension pneumothorax or trapped air (auto-PEEP) until proven otherwise.' },
        { key: 'spo2', label: 'SpO₂', unit: '%', color: '#6cc8ff', hot: [88, null], help: 'Sudden desaturation on the vent: take the patient off the vent and bag with 100 % O₂, then work through DOPES (Displacement, Obstruction, Pneumothorax, Equipment, Stacked breaths).' },
        { key: 'rr', label: 'RR', unit: '/min', color: '#ffd166', blankWhen: 'rrhide', help: 'Set rate on assist control; the patient\'s own rate during an SBT. RR > 35 during an SBT is a failure sign. In COPD a fast rate leaves too little time to breathe out (breath stacking).' },
        { key: 'fio2', label: 'FiO₂', unit: '%', color: '#c8a8ff', help: 'Inspired O₂. SBT screen: FiO₂ ≤ 40–50 % with PEEP ≤ 5–8. Bagging gives 100 %.' },
        { key: 'ppk', label: 'Ppeak', unit: 'cmH₂O', color: '#ffd166', blankWhen: 'offvent', hot: [null, 40], help: 'Peak inspiratory pressure = airways + lungs. High peak with a normal plateau = resistance (secretions, biting, kinked tube, bronchospasm). Peak and plateau both up = compliance (pneumothorax, mainstem tube, ARDS, tight belly).' },
        { key: 'pplat', label: 'Pplat', unit: 'cmH₂O', color: '#ff7a9a', blankWhen: 'offvent', hot: [null, 30], meter: { min: 0, max: 50, mark: 30 }, help: 'Plateau pressure (inspiratory hold) = what the alveoli feel. Keep ≤ 30 cmH₂O. Peak − plateau = the resistance part (32 − 24 = 8). Plateau − PEEP = driving pressure (24 − 10 = 14).' },
        { key: 'peep', label: 'PEEP', unit: 'cmH₂O', color: '#9fd0ff', help: 'Set PEEP: keeps alveoli open at the end of each breath. High PEEP can lower venous return and BP.' },
        { key: 'tpeep', label: 'Total PEEP', unit: 'cmH₂O', color: '#ff9f43', blankWhen: 'tphide', hot: [null, 8], help: 'Expiratory hold: total PEEP. Total − set PEEP = auto-PEEP (intrinsic PEEP, trapped air). Bed 4: 15 − 5 = 10. Fix: disconnect briefly, slower rate, more time to exhale, bronchodilator.' },
        { key: 'vt', label: 'VT out', unit: 'mL', color: '#7cf0d0', blankWhen: 'offvent', help: 'Exhaled tidal volume. Bed 12: 420 mL = 6 mL/kg of predicted body weight (175 cm man, PBW 70.6 kg). A low returned VT with a low-pressure alarm = leak or disconnect.' },
        { key: 'etco2', label: 'ETCO₂', unit: 'mmHg', color: '#ffe680', help: 'Waveform capnography. Lost waveform = tube out or disconnected until proven otherwise. A sudden fall with hypotension = less blood reaching the lungs (low cardiac output).' },
        { key: 'rsbi', label: 'RSBI', unit: '', color: '#7cf0d0', blankWhen: 'rsbihide', hot: [null, 104], help: 'Rapid shallow breathing index = RR ÷ VT in liters, in the first minutes of the SBT. < 105 = likely to pass. Bed 12: 24 ÷ 0.40 = 60.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Saves him, can hurt him', duration: 10, still: 7,
        narration: 'The ventilator keeps this man alive. But every breath it gives can also hurt him. Here is how, and what you do about it.',
        caption: [
          { at: 0, text: '*Bed 12*: 62-year-old man, pneumonia → ARDS, day 3 on the vent.' },
          { at: 4, text: 'The ventilator *saves* him, and can *hurt* him.' }
        ],
        labels: [
          { at: 'chest.tube', text: 'Endotracheal tube', tone: 'info', from: 1.5 },
          { at: 'chest.screen', text: 'Vent screen', tone: 'info', from: 3 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr'],
        camera: { relativeTo: 'chest.center', orbit: { radius: 27, from: -0.35, speed: 0.04, height: 4 }, look: [[1.6, 3.2, 0]], fov: 46 },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({}) }),
        vitals: BED12
      },
      {
        id: 'breath', title: 'Read the breath', duration: 17, cut: true,
        narration: 'In volume control, every breath is four hundred twenty milliliters. The peak pressure, thirty-two, is airways plus lungs. Hold the breath: the plateau, twenty-four, is what the alveoli feel. Keep it at thirty or less.',
        caption: [
          { at: 0, text: 'VC-AC: *VT 420 mL* (6 mL/kg PBW), RR 22, PEEP 10, FiO₂ 0.5.' },
          { at: 5, text: '*Peak 32* = airways + lungs.' },
          { at: 9, text: 'Inspiratory hold: *plateau 24* = what the alveoli feel.' },
          { at: 13.5, text: 'Keep the *plateau ≤ 30* cmH₂O.' }
        ],
        chips: [
          { text: 'Peak − plateau = 8 (airways)', tone: 'info', at: 6, help: 'The gap between peak and plateau is the pressure spent pushing air through the tube and airways. A gap > 10 or so points to resistance: secretions, biting, kinked tube, bronchospasm.' },
          { text: 'Plateau − PEEP = 14 (driving pressure)', tone: 'good', at: 10, help: 'Driving pressure = plateau − PEEP = 24 − 10 = 14. Lower is gentler on the lung; about 15 or more is linked with worse outcomes in observational data.' }
        ],
        labels: [
          { at: 'chest.screen', text: 'Pressure + flow', tone: 'info', from: 1 },
          { at: 'chest.cuff', text: 'Cuff 20–30 cmH₂O', tone: 'info', from: 14, portrait: false }
        ],
        hudShow: ['spo2', 'rr', 'ppk', 'pplat', 'peep', 'vt'],
        camera: { relativeTo: 'chest.head', pos: [[9, 1, 13], [7.5, -0.5, 11]], look: [[3.8, -1.3, 2], [3.4, -1.6, 2]], fov: 46,
          portrait: { pos: [[5.6, 0.4, 16.5], [5.4, 0, 15.5]], look: [[5.4, -0.6, 3], [5.4, -0.8, 3]], fov: 56 } },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({ ihold: { keys: [[8.9, 0], [9, 1], [11.5, 1], [11.6, 0]] } }) }),
        vitals: BED12
      },
      {
        id: 'stretch', title: 'Too much stretch', duration: 14, cut: true,
        narration: 'In his injured lung, a few open alveoli take every breath. Too much volume or pressure overstretches them. Collapsing and reopening hurts them too, and the inflammation spreads.',
        caption: [
          { at: 0, text: 'ARDS: a few *open alveoli take every breath*.' },
          { at: 3.9, text: 'Too much volume: *volutrauma*. Too much pressure: *barotrauma*.' },
          { at: 8.3, text: 'Collapse and reopen: *atelectrauma*. Inflammation spreads: *biotrauma*.' }
        ],
        chips: [
          { text: 'VILI', tone: 'bad', at: 4.4, help: 'Ventilator-induced lung injury: volutrauma, barotrauma, atelectrauma, biotrauma. Prevent it: VT 4–8 mL/kg PBW (start at 6), plateau ≤ 30, enough PEEP to keep alveoli open, watch the driving pressure.' }
        ],
        labels: [
          { at: 'alv.open', text: 'Overstretched', tone: 'bad', from: 4.2 },
          { at: 'alv.collapsed', text: 'Collapsed', tone: 'info', from: 0.9, to: 7.9 }
        ],
        hudShow: ['spo2', 'ppk', 'pplat', 'peep'],
        camera: { relativeTo: 'alv.center', pos: [[-2.5, 3.6, 15], [-1, 3.2, 16.5]], look: [[0.8, 1.4, 0], [1, 1.8, 0]], fov: 48,
          portrait: { pos: [[-2.8, 3.8, 20], [-1.2, 3.4, 22]], fov: 60 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: A({ vt: { keys: [[0, 0.35], [3.9, 0.9]] }, strain: { keys: [[3.9, 0], [7, 1]] }, collapse: { keys: [[7.9, 0.5], [9.6, 0.58], [10.9, 0.45], [12.2, 0.55]] } }) }),
        vitals: BED12
      },
      {
        id: 'rupture', title: 'An alveolus tears', duration: 12, cut: true,
        narration: 'Then one overstretched alveolus tears. Air escapes, tracks along the airways, and breaks into the space around the lung. A pneumothorax.',
        caption: [
          { at: 0, text: 'An overstretched alveolus *tears* (barotrauma).' },
          { at: 3.9, text: 'Air escapes into the *pleural space*: *pneumothorax*.' }
        ],
        chips: [
          { text: 'Air leak signs', tone: 'warn', at: 5.1, help: 'Crepitus under the skin (subcutaneous emphysema), sudden rise in peak AND plateau, falling SpO₂, one side quiet. On positive pressure a small pneumothorax can become a tension pneumothorax fast.' }
        ],
        labels: [
          { at: 'alv.tear', text: 'Tear', tone: 'bad', from: 2.4 },
          { at: 'alv.pleura', text: 'Pleura', tone: 'info', from: 4.1 },
          { at: 'alv.pocket', text: 'Air outside the lung', tone: 'bad', from: 6 }
        ],
        hudShow: ['spo2', 'ppk', 'pplat'],
        camera: { relativeTo: 'alv.center', pos: [[2, 4, 15], [5, 2.5, 18]], look: [[2.5, 2, 0], [5, 1.4, 0]], fov: 50,
          portrait: { pos: [[3, 4, 21], [6, 2.5, 25]], look: [[3, 2, 0], [5.5, 1.4, 0]], fov: 62 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: A({ vt: 0.9, strain: 0.8, burst: { keys: [[0, 0.1], [2.2, 0.5], [2.7, 0.62], [5.1, 1]] }, escape: { keys: [[2.2, 0], [2.7, 1]] }, pleura: { keys: [[3, 0], [4.3, 1]] } }) }),
        vitals: { spo2: { keys: [[0, 94], [10.3, 88]] }, ppk: { keys: [[0, 32], [10.3, 40]] }, pplat: { keys: [[0, 24], [10.3, 32]] } }
      },
      {
        id: 'tension', title: 'Tension on the vent', duration: 21, cut: true,
        narration: 'Each breath pumps more air into the chest, and it can\'t get out. The left lung collapses, the trachea shifts, and blood can\'t fill the heart. Peak fifty, plateau forty-two: both are up, so it\'s the lung or the chest. Blood pressure seventy-eight over forty-eight.',
        caption: [
          { at: 0, text: 'Each breath *pumps more air in*: tension pneumothorax.' },
          { at: 4.5, text: 'Left lung collapses; *trachea shifts right*; venous return falls.' },
          { at: 10, text: 'High-pressure alarm: *peak 50, plateau 42*. Both up = lung or chest.' },
          { at: 16, text: '*SpO₂ 79 %, BP 78/48*, HR 134, ETCO₂ 24.' }
        ],
        chips: [
          { text: 'Peak + plateau ↑ = compliance', tone: 'bad', at: 11, help: 'Both up: the lung or chest is stiff: pneumothorax, mainstem intubation, worsening ARDS or edema, abdominal distension. Peak up with a normal plateau = resistance (secretions, biting, kink, bronchospasm).' },
          { text: 'Hypotension + one side silent', tone: 'bad', at: 16.5, help: 'Tension pneumothorax is a clinical diagnosis: absent breath sounds on one side, hyperresonance, tracheal shift (late), distended neck veins, hypotension, high pressures. Don\'t wait for the x-ray.' }
        ],
        labels: [
          { at: 'chest.pocket', text: 'Air under tension', tone: 'bad', from: 1.5, to: 5 },
          { at: 'chest.lungL', text: 'Left lung collapsed', tone: 'bad', from: 5.2, to: 7.4 },
          { at: 'chest.pocket', text: 'Air under tension', tone: 'bad', from: 11.2 },
          { at: 'chest.heart', text: 'Less venous return', tone: 'warn', from: 7.5 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'ppk', 'pplat', 'vt', 'etco2'],
        camera: { relativeTo: 'chest.center', pos: [[6, 2.5, 22], [2, 1.5, 20], [4, 3, 23]], look: [[1.8, 2.4, 0], [1.4, 2.4, 0], [2.4, 3.4, 0]], fov: 46,
          portrait: { pos: [[5, 2, 30], [2, 1.5, 28], [4, 3, 31]], look: [[1.8, 3, 0]], fov: 58 } },
        env: ext(BODY, { alarm: { keys: [[9.5, 0], [10.5, 0.35]] } }),
        actors: only(['chest', 'dustC'], { chest: C({ ptx: { keys: [[0, 0.25], [7, 1]] }, leak: { keys: [[0, 1], [12, 1], [14, 0.4]] }, shift: { keys: [[3, 0], [9, 1]] }, o2: 0.4, co2out: 0.4, hr: 134,
          ppk: { keys: [[0, 40], [9, 50]] }, ppl: { keys: [[0, 32], [9, 42]] }, palarm: { keys: [[9.4, 0], [9.6, 1]] } }) }),
        vitals: {
          hr: { keys: [[0, 112], [14, 134]] }, sbp: { keys: [[0, 112], [8, 96], [16, 78]] }, dbp: { keys: [[0, 66], [8, 58], [16, 48]] },
          spo2: { keys: [[0, 88], [16, 79]] }, ppk: { keys: [[0, 40], [9, 50]] }, pplat: { keys: [[0, 32], [9, 42]] }, vt: 420, etco2: { keys: [[0, 36], [16, 24]] }
        }
      },
      {
        id: 'rescue', title: 'Bag, then decompress', duration: 21, cut: true,
        narration: 'Bag him with one hundred percent oxygen. The bag is stiff: it\'s him, not the machine. The tube is in place, suction passes, and the left chest is silent. Needle decompression, then a chest tube. Don\'t wait for the x-ray.',
        caption: [
          { at: 0, text: '*Off the vent: bag with 100 % O₂.* Stiff bag = patient problem.' },
          { at: 4, text: 'DOPES: tube at 23 cm, ETCO₂ present; *suction passes*.' },
          { at: 7.7, text: 'Left: *no breath sounds*, trachea shifted → *needle decompression*.' },
          { at: 11.3, text: 'Then a *chest tube*. Don\'t wait for the x-ray.' },
          { at: 15.3, text: 'Back on VT 420: *peak 34, plateau 26*, SpO₂ 92 %, BP 112/66.' }
        ],
        chips: [
          { text: 'DOPES', tone: 'info', at: 1.6, help: 'Displacement (depth at the lip, ETCO₂ waveform, mainstem = right side), Obstruction (suction, bite block, kink), Pneumothorax (silent side, shift, hypotension), Equipment (vent, circuit, O₂), Stacked breaths (auto-PEEP). Bag better = machine; bag no better = patient.' },
          { text: 'Needle sites', tone: 'warn', at: 8.5, help: 'Provider procedure: 4th–5th intercostal space just anterior to the mid-axillary line (preferred in adults, ATLS), or 2nd intercostal space at the midclavicular line. It is a bridge: a chest tube follows. Nurse: prepare, monitor, document, chest tube system set up.' },
          { text: 'Wrong moves', tone: 'bad', at: 12.1, help: 'Raising PEEP (more pressure, lower BP), more sedation (BP falls, problem unchanged), silencing the alarm, or waiting for a chest x-ray while unstable.' }
        ],
        labels: [
          { at: 'chest.bag', text: 'Bag 100 % O₂', tone: 'info', from: 0.6, to: 7.3 },
          { at: 'chest.needle', text: 'Needle: 4th–5th ICS, lateral', tone: 'warn', from: 8.5, to: 12.9 },
          { at: 'chest.ctube', text: 'Chest tube', tone: 'good', from: 11.7 },
          { at: 'chest.lungL', text: 'Re-expanding', tone: 'good', from: 13.7 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'fio2', 'ppk', 'pplat', 'etco2'],
        camera: { relativeTo: 'chest.center', pos: [[8, 6, 20], [7, 2.5, 17], [9, 0, 18], [5, 2, 22]], look: [[1.5, 5, 1], [2.4, 3, 1], [3.4, 1.4, 0.5], [2, 3, 0]], fov: 46,
          portrait: { pos: [[6, 5, 28], [5, 2.5, 25], [7, 0, 26], [4, 2, 30]], look: [[2, 4, 1], [2.4, 3, 1], [3.2, 2, 0.5], [2, 3, 0]], fov: 58 } },
        env: ext(BODY, { alarm: { keys: [[0, 0.35], [0.8, 0]] } }),
        actors: only(['chest', 'dustC'], { chest: C({
          bag: { keys: [[0, 0], [0.8, 1], [14.1, 1], [15.3, 0]] }, bagA: { keys: [[0, 1], [7.3, 1], [8.3, 0.35]] }, rate: { keys: [[0, 22], [0.8, 12], [14.5, 12], [15.3, 22]] },
          ptx: { keys: [[0, 1], [8.9, 1], [10.1, 0.45], [12.1, 0.4], [14.5, 0]] }, leak: { keys: [[0, 0.4], [8.9, 0.3], [9.7, 0]] },
          shift: { keys: [[0, 1], [8.9, 1], [10.5, 0.3], [14.5, 0]] }, needle: { keys: [[7.8, 0], [8.9, 1]] }, hiss: { keys: [[8.9, 0], [9.2, 1], [10.9, 1], [11.7, 0]] },
          ctube: { keys: [[11.3, 0], [13.3, 1]] }, o2: { keys: [[0, 0.4], [12.9, 0.5], [15.3, 0.8]] }, co2out: { keys: [[0, 0.4], [15.3, 0.8]] }, hr: 112,
          palarm: { keys: [[0, 1], [0.6, 0]] }, ppk: { keys: [[0, 50], [9.7, 36], [15.3, 34]] }, ppl: { keys: [[0, 42], [9.7, 28], [15.3, 26]] } }) }),
        vitals: {
          fio2: { keys: [[0, 50], [0.8, 100]] },
          hr: { keys: [[0, 134], [8.9, 134], [10.1, 112], [13.3, 106], [15.8, 104]] },
          sbp: { keys: [[0, 78], [8.9, 78], [10.1, 104], [13.3, 110], [15.8, 112]] }, dbp: { keys: [[0, 48], [8.9, 48], [10.1, 62], [13.3, 66]] },
          spo2: { keys: [[0, 79], [2.4, 80], [8.9, 80], [10.1, 88], [13.3, 90], [15.8, 92]] },
          ppk: { keys: [[0, 50], [8.9, 50], [10.1, 36], [15.3, 34]] }, pplat: { keys: [[0, 42], [8.9, 42], [10.1, 28], [15.3, 26]] },
          etco2: { keys: [[0, 24], [8.9, 24], [10.1, 34], [15.8, 36]] }
        }
      },
      {
        id: 'trap', title: 'Breaths that stack', duration: 22, cut: true,
        narration: 'Bed four: a woman with severe COPD, her rate raised to twenty-six. Her airways empty slowly, so each breath comes before she has breathed out. Breaths stack. The flow never returns to zero. Total peep, fifteen. Blood pressure, eighty-two over forty-six.',
        caption: [
          { at: 0, text: '*Bed 4*: 71-year-old woman, severe COPD, VT 400, PEEP 5. *RR raised to 26*.' },
          { at: 4.5, text: 'Narrow airways empty slowly: the next breath comes *before she has breathed out*.' },
          { at: 9.5, text: 'Flow *never returns to zero*: breath stacking.' },
          { at: 13, text: 'Expiratory hold: *total PEEP 15* (set 5) = *auto-PEEP 10*.' },
          { at: 17.5, text: 'Trapped air squeezes the heart: *BP 82/46*, HR 118.' }
        ],
        chips: [
          { text: 'Auto-PEEP', tone: 'bad', at: 10, help: 'Intrinsic PEEP: air trapped at the end of expiration. Clues: flow does not reach zero before the next breath, rising peak and plateau, falling BP, quiet chest, distended neck veins. Measure it with an expiratory hold (total − set PEEP).' }
        ],
        labels: [
          { at: 'chest.screen', text: 'Flow not back to zero', tone: 'bad', from: 9.6 },
          { at: 'chest.lungR', text: 'Trapped air', tone: 'warn', from: 5 },
          { at: 'chest.heart', text: 'Squeezed: BP falls', tone: 'bad', from: 17.6 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr', 'ppk', 'pplat', 'peep', 'tpeep'],
        camera: { relativeTo: 'chest.center', pos: [[10, 7, 21], [8, 6, 19], [4, 2, 21]], look: [[3.2, 5.6, 1.5], [3.4, 5.8, 1.5], [1.6, 2.6, 0]], fov: 46,
          portrait: { pos: [[5.4, 6.5, 17.5], [5.4, 6.2, 16], [5.2, 6, 16.5], [3, 2, 29]], look: [[5.4, 7.2, 3.5], [5.4, 7.2, 3.5], [5.2, 7, 3], [1.6, 3, 0]], fov: 56 } },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({ consol: 0, alert: 0.4, vt: 0.42, ptx: 0, shift: 0, needle: 0, ctube: 0, bag: 0, rate: { keys: [[0, 16], [3, 26]] },
          trap: { keys: [[3, 0], [12, 0.85]] }, hr: 118, peep: 5, vtml: 400, ppk: { keys: [[0, 30], [3, 30], [12, 44]] }, ppl: { keys: [[0, 19], [3, 19], [12, 30]] }, tpeep: { keys: [[12.9, 0], [13, 15]] }, ehold: { keys: [[12.9, 0], [13, 1], [15.8, 1], [15.9, 0]] } }) }),
        vitals: {
          hr: { keys: [[0, 108], [12, 112], [18, 118]] }, sbp: { keys: [[0, 132], [10, 112], [18, 82]] }, dbp: { keys: [[0, 76], [10, 64], [18, 46]] },
          spo2: { keys: [[0, 93], [18, 91]] }, rr: { keys: [[0, 16], [3, 26]] }, peep: 5, vt: 400,
          ppk: { keys: [[0, 30], [3, 30], [12, 44]] }, pplat: { keys: [[0, 19], [3, 19], [12, 30]] }, tpeep: 15, tphide: { keys: [[0, 1], [12.9, 1], [13, 0]] }, etco2: { keys: [[0, 44], [18, 34]] }, offvent: 0
        }
      },
      {
        id: 'release', title: 'Let it out', duration: 16, cut: true,
        narration: 'Disconnect her for a few seconds and let the air out. Her pressure comes back. Then slow the rate to fourteen for a longer exhale, and treat the bronchospasm.',
        caption: [
          { at: 0, text: '*Disconnect 10–30 s*: let the trapped air out (gentle chest pressure if needed).' },
          { at: 4.8, text: 'BP back to *108/60*.' },
          { at: 7.6, text: 'Reconnect: *RR 14*, shorter inspiration = *more time to exhale*. Albuterol in-line.' },
          { at: 12, text: 'Flow reaches zero: *total PEEP 7*, BP 118/68.' }
        ],
        chips: [
          { text: 'Don\'t: rate up, more PEEP', tone: 'bad', at: 8.8, help: 'Raising the rate for the CO₂ gives even less time to exhale: more trapped air. Accept some CO₂ rise (permissive hypercapnia) per orders. Paralysis does not open the airways.' }
        ],
        labels: [
          { at: 'chest.tube', text: 'Open to air', tone: 'info', from: 0.6, to: 5.6 },
          { at: 'chest.screen', text: 'Flow back to zero', tone: 'good', from: 11.6 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr', 'ppk', 'pplat', 'tpeep', 'etco2'],
        camera: { relativeTo: 'chest.center', pos: [[-5, 7, 21], [7, 6, 20], [9, 7, 20]], look: [[1, 5.5, 1], [3, 5.4, 1.5], [3.4, 5.8, 1.5]], fov: 46,
          portrait: { pos: [[-4, 6, 29], [5.4, 6.2, 17.5], [5.4, 6.2, 16]], look: [[1, 5, 1], [5.4, 7.2, 3.5], [5.4, 7.2, 3.5]], fov: 56 } },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({ consol: 0, alert: 0.4, vt: 0.42, peep: 5, vtml: 400, hr: 100,
          disc: { keys: [[0, 0], [0.8, 1], [6.4, 1], [7.2, 0]] }, tiS: { keys: [[0, 0.75], [7.2, 0.75], [7.3, 0.6]] }, breath: { keys: [[0, 1], [0.8, 1], [1.1, 0], [6.9, 0], [7.2, 1]] }, puff: { keys: [[0.8, 0], [1.3, 1], [4.8, 0.4], [6, 0]] },
          trap: { keys: [[0, 0.85], [4.8, 0], [7.2, 0], [9.6, 0.25]] }, rate: { keys: [[0, 26], [7.2, 14]] },
          ppk: { keys: [[0, 44], [7.1, 44], [7.2, 34], [11.2, 30]] }, ppl: { keys: [[0, 30], [7.1, 30], [7.2, 22], [11.2, 18]] }, tpeep: { keys: [[0, 15], [0.8, 15], [1, 0], [11.6, 0], [11.7, 7]] } }) }),
        vitals: {
          hr: { keys: [[0, 118], [4.8, 104], [12, 96]] }, sbp: { keys: [[0, 82], [4.8, 108], [9.6, 108], [12, 118]] }, dbp: { keys: [[0, 46], [4.8, 60], [9.6, 60], [12, 68]] },
          spo2: { keys: [[0, 91], [4.8, 91], [12.8, 93]] }, rr: { keys: [[0, 26], [7.2, 26], [7.3, 14]] }, rrhide: { keys: [[0, 0], [0.8, 0], [0.9, 1], [7.2, 1], [7.3, 0]] },
          offvent: { keys: [[0, 0], [0.8, 0], [0.9, 1], [7.2, 1], [7.3, 0]] },
          ppk: { keys: [[0, 44], [7.2, 44], [7.3, 34], [11.2, 30]] }, pplat: { keys: [[0, 30], [7.2, 30], [7.3, 22], [11.2, 18]] }, tpeep: { keys: [[0, 15], [11.6, 15], [11.7, 7]] }, tphide: { keys: [[0, 0], [0.8, 0], [0.9, 1], [11.6, 1], [11.7, 0]] },
          etco2: { keys: [[0, 34], [7.2, 40], [12.8, 46]] }
        }
      },
      {
        id: 'liberate', title: 'Off the vent', duration: 23, cut: true,
        narration: 'Prevent harm every day: small breaths, a plateau of thirty or less, and a paired awakening and breathing trial each morning. Day nine: he breathes twenty-four times a minute at four hundred milliliters. Rapid shallow breathing index: sixty. Good cough, cuff leak present. Extubate, then high-flow.',
        caption: [
          { at: 0, text: 'Every day: *VT 6 mL/kg PBW, plateau ≤ 30*, HOB 30–45°, cuff 20–30 cmH₂O.' },
          { at: 4.1, text: 'Every morning: *SAT + SBT, paired* (ABCDEF).' },
          { at: 7.8, text: 'Bed 12, day 9: FiO₂ 0.40, PEEP 5. SAT → awake. SBT on PS 5 / PEEP 5: *RR 24, VT 400*.' },
          { at: 12.4, text: '*RSBI = 24 ÷ 0.40 = 60* (< 105). Strong cough, *cuff leak present*.' },
          { at: 17.9, text: '*Extubate → high-flow* (higher risk: long course).' }
        ],
        chips: [
          { text: 'SBT failure signs', tone: 'warn', at: 9.2, help: 'Stop the SBT and rest on the vent: RR > 35, SpO₂ < 90 %, HR or BP change > 20 %, sweating, agitation, accessory muscles, paradoxical breathing.' },
          { text: 'After extubation', tone: 'info', at: 18.4, help: 'Watch for stridor: racemic epinephrine neb, call for help. Failed cuff-leak test before a planned extubation in a high-risk patient: systemic steroids at least 4 h before. High-risk patients: high-flow or NIV right after extubation.' }
        ],
        labels: [
          { at: 'chest.screen', text: 'Pressure support 5 / 5', tone: 'info', from: 8.3, to: 17.8 },
          { at: 'chest.brain', text: 'Awake (RASS 0)', tone: 'good', from: 7.9 },
          { at: 'chest.prongs', text: 'High-flow', tone: 'good', from: 19.8 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr', 'fio2', 'vt', 'rsbi'],
        camera: { relativeTo: 'chest.head', pos: [[9, -1, 15], [8, -0.5, 12], [4, -1, 10]], look: [[3, -2.5, 1.5], [3.2, -1.6, 1.8], [0.8, -1.2, 0.8]], fov: 46,
          portrait: { pos: [[6, -1, 21], [4.2, -0.3, 19.5], [4.0, -0.4, 19], [3, -1, 14]], look: [[3, -2.5, 1.5], [4.2, -1.4, 1.8], [4.0, -1.4, 1.8], [0.8, -1.5, 0.8]], fov: 58 } },
        env: BODY,
        actors: only(['chest', 'dustC'], { chest: C({ consol: 0, trap: 0, disc: 0, puff: 0, breath: 1, hr: 90, peep: 5, ppk: 10, ppl: 10, vtml: 400,
          spont: { keys: [[8.2, 0], [8.3, 1]] }, rate: { keys: [[0, 18], [7.9, 18], [8.3, 24]] }, alert: { keys: [[0, 0.3], [7.8, 0.95]] }, vt: { keys: [[0, 0.45], [8.3, 0.4]] },
          ett: { keys: [[0, 1], [17.9, 1], [19.3, 0]] }, vscreen: { keys: [[0, 0], [7.9, 0], [8.5, 1], [17.8, 1], [18.2, 0]] }, hfnc: { keys: [[19.3, 0], [20.7, 1]] }, flow: 0.6, o2: 1, co2out: 1 }) }),
        vitals: {
          hr: { keys: [[0, 88], [7.9, 88], [8.3, 92], [16.6, 96]] }, sbp: { keys: [[0, 124], [16.6, 128]] }, dbp: { keys: [[0, 72], [16.6, 74]] }, spo2: { keys: [[0, 96], [16.6, 95]] },
          rr: { keys: [[0, 18], [7.9, 18], [8.3, 24]] }, fio2: 40, peep: 5, vt: { keys: [[0, 420], [7.9, 420], [8.3, 400]] }, rsbi: 60, rsbihide: { keys: [[0, 1], [12.3, 1], [12.4, 0]] },
          offvent: { keys: [[0, 0], [19.2, 0], [19.3, 1]] }, tphide: 1
        }
      },
      {
        id: 'end', title: 'Takeaways', duration: 9, cut: true, hold: true,
        narration: 'When the saturation drops, bag first. Peak and plateau show where the problem is. Let trapped air out. And get the tube out as soon as it\'s safe.',
        hudShow: ['hr', 'bp', 'spo2', 'rr'],
        camera: { relativeTo: 'chest.center', orbit: { radius: 26, from: 0.25, speed: 0.05, height: 4 }, look: [[0.5, 3.5, 0]], fov: 46 },
        env: ext(BODY, { bloom: 0.55 }),
        actors: only(['chest', 'dustC'], { chest: C({ consol: 0, ett: 0, vscreen: 0, hfnc: 1, flow: 0.6, rate: 18, vt: 0.5, alert: 1, o2: 1, co2out: 1, hr: 90 }) }),
        vitals: { hr: 92, sbp: 126, dbp: 74, spo2: 95, rr: 18, offvent: 1 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Desat on the vent: bag with 100 % O₂*, then DOPES (Displacement, Obstruction, Pneumothorax, Equipment, Stacked breaths). Bag better = machine; no better = patient.',
            '*Peak ↑ + plateau normal = airways* (suction, bite block, bronchodilator). *Peak + plateau ↑ = lung or chest* (pneumothorax, mainstem, ARDS). Keep *plateau ≤ 30*.',
            '*Tension pneumothorax:* one side silent, shift, BP falling → needle + chest tube, no x-ray first. *Auto-PEEP:* flow not back to zero, BP falling → disconnect, slower rate.',
            '*Liberate daily:* SAT + SBT paired, RSBI < 105, cough + cuff leak, then extubate (high-flow or NIV if high risk).'
          ],
          links: [{ text: 'Back to the ventilator complications lesson →', href: 'mechanical-ventilation-complications.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.mvc = data;
})();
