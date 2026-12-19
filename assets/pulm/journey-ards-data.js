/*
 * ARDS: "Follow the oxygen" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; ARDS actors in assets/pulm/journey-actors-pulm.js).
 * Teaching values only, illustrative, not to scale. Same fictional patient as the ARDS lesson (bedside + simulator A):
 *   man, 175 cm, 100 kg → PBW = 50 + 0.91 × (175 − 152.4) ≈ 70.6 kg.
 *   Before:  VT 600 mL (set by actual weight; ≈ 8.5 mL/kg PBW), PEEP 5, Pplat 35 → driving pressure 30, Cstat 600/30 = 20 mL/cmH₂O; FiO₂ 0.8, PaO₂ 64 → P/F 80.
 *   Small breaths first (PEEP 5): VT 420, Pplat 5 + 420/20 = 26 → DP 21 (same Cstat 20).
 *   Then PEEP per table: VT 420 mL (≈ 6 mL/kg), PEEP 14, Cstat 30 → Pplat 28, DP 14; FiO₂ 0.8, PaO₂ 88 → P/F 110.
 *   Prone:   VT 420, PEEP 10, Pplat 24 → DP 14; FiO₂ 0.6, PaO₂ 92 → P/F 153.   Recovery: FiO₂ 0.4, PaO₂ 80 → 104, P/F 200 → 260.
 *   (PEEP/FiO₂ pairs follow the ARDSNet lower-PEEP/higher-FiO₂ table: 0.8 → 14, 0.6 → 10.)
 * Sources: ARDS Definition Task Force. Acute respiratory distress syndrome: the Berlin Definition. JAMA. 2012;307(23):2526-2533.
 * Matthay MA, et al. A new global definition of acute respiratory distress syndrome. Am J Respir Crit Care Med. 2024;209(1):37-47.
 * Fan E, et al. An official ATS/ESICM/SCCM clinical practice guideline: mechanical ventilation in adult patients with ARDS.
 * Am J Respir Crit Care Med. 2017;195(9):1253-1263. Qadir N, et al. An update on management of adult patients with ARDS: an official
 * ATS clinical practice guideline. Am J Respir Crit Care Med. 2024;209(1):24-36. ARDS Network. N Engl J Med. 2000;342(18):1301-1308.
 * Guérin C, et al. (PROSEVA). N Engl J Med. 2013;368(23):2159-2168. NHLBI ARDS Network (FACTT). N Engl J Med. 2006;354(24):2564-2575.
 * Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.
 */
(function () {
  'use strict';

  // look presets
  var AIR = { bg: '#1a0508', fogColor: '#22060b', fog: 0.035, head: 1.8, key: 0.3, rim: 0.25, hemi: 0.25, bloom: 0.6, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var LUNG = { bg: '#0a0610', fogColor: '#0c0612', fog: 0.014, head: 0.4, key: 1.6, rim: 2.6, hemi: 0.4, bloom: 0.75, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.008, head: 0.3, key: 1.7, rim: 2.2, hemi: 0.45, bloom: 0.7, bloomThreshold: 0.6, exposure: 1.05, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  // which actors are visible in each place
  var ALL = ['air', 'alv', 'dustA', 'prone', 'dustP'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };

  var data = {
    id: 'ards',
    title: 'ARDS: follow the oxygen',
    kicker: 'ARDS',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.5,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/ards/', ext: 'mp3' }
    },

    actors: {
      air: { type: 'airway', position: [0, 0, 0] },
      alv: { type: 'ardsAlv', position: [-400, 0, 0] },
      dustA: { type: 'dust', position: [-400, 0, 0], size: 34, count: 150, color: '#9ac8ff', seed: 7 },
      prone: { type: 'proneLungs', position: [0, 0, 400] },
      dustP: { type: 'dust', position: [0, 0, 400], size: 40, count: 160, color: '#9ab8ff', seed: 4 }
    },

    env: AIR,

    hud: {
      title: 'Monitor',
      ecgHeight: 30,
      init: { hr: 88, rr: 16, spo2: 97, fio2: 21 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Tachycardia: fever, sepsis, hypoxemia, work of breathing.' },
        { key: 'rr', label: 'RR', unit: '/min', color: '#ffd166', hot: [null, 24], help: 'Respiratory rate. Early ARDS: tachypnea, dyspnea, accessory muscles. On the ventilator with small breaths the set rate is raised (ARDSNet: up to 35/min) to keep minute ventilation.' },
        { key: 'spo2', label: 'SpO₂', unit: '%', color: '#6cc8ff', hot: [88, null], help: 'ARDSNet oxygenation goal: SpO₂ 88–95 % (PaO₂ 55–80 mmHg). With shunt, raising FiO₂ alone barely moves it: refractory hypoxemia.' },
        { key: 'fio2', label: 'FiO₂', unit: '%', color: '#c8a8ff', help: 'Fraction of inspired O₂ (21 % = room air). Lower it as oxygenation allows: prolonged FiO₂ > 0.6 risks O₂ toxicity.' },
        { key: 'pf', label: 'P/F', unit: 'mmHg', color: '#ff9f6a', hot: [300, null], meter: { min: 0, max: 500, mark: 300 }, help: 'PaO₂ ÷ FiO₂ (FiO₂ as a decimal). Berlin 2012, on PEEP/CPAP ≥ 5 cmH₂O: mild 201–300, moderate 101–200, severe ≤ 100 mmHg. Here: PaO₂ 64 on FiO₂ 0.8 = 80; PaO₂ 88 on 0.8 = 110; PaO₂ 92 on 0.6 = 153. The tick marks 300.' },
        { key: 'vt', label: 'VT', unit: 'mL', color: '#7cf0d0', help: 'Tidal volume, set from predicted body weight (PBW): men 50 + 0.91 × (height cm − 152.4); women 45.5 + 0.91 × (height cm − 152.4). This man, 175 cm, 100 kg: PBW ≈ 70.6 kg. 600 mL (6 mL × actual weight) ≈ 8.5 mL/kg PBW: too big; 420 mL ≈ 6 mL/kg.' },
        { key: 'peep', label: 'PEEP', unit: 'cmH₂O', color: '#9fd0ff', help: 'Positive end-expiratory pressure: holds alveoli open at the end of each breath (less collapse and reopening, less shunt). ARDSNet PEEP/FiO₂ table (lower-PEEP arm): FiO₂ 0.6 → PEEP 10; 0.8 → 14.' },
        { key: 'pplat', label: 'Pplat', unit: 'cmH₂O', color: '#ff6a8a', hot: [null, 30], meter: { min: 0, max: 45, mark: 30 }, help: 'Plateau pressure (inspiratory hold): the pressure the alveoli feel. Keep ≤ 30 cmH₂O (ARDSNet). The tick marks 30.' },
        { key: 'dp', label: 'ΔP', unit: 'cmH₂O', color: '#ffe680', hot: [null, 15], help: 'Driving pressure = Pplat − PEEP: 35 − 5 = 30 → 28 − 14 = 14 → 24 − 10 = 14. Static compliance = VT ÷ (Pplat − PEEP): 600 ÷ 30 = 20 → 420 ÷ 14 = 30 mL/cmH₂O. Higher driving pressure (above about 15) is linked with higher mortality in observational data.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Follow the oxygen', duration: 14, still: 9,
        narration: 'Follow the oxygen. With every breath, air flows down the trachea and the bronchi, through smaller and smaller branches, all the way to the tiny air sacs: the alveoli.',
        caption: [
          { at: 0, text: '*Follow the oxygen.*' },
          { at: 3.4, text: 'Air flows down: *trachea → bronchi → bronchioles → alveoli.*' }
        ],
        chips: [
          { text: 'Room air: FiO₂ 21 %', tone: 'info', at: 4, help: 'Room air is 21 % O₂. A healthy lung brings the alveolar O₂ almost into balance with the blood within a fraction of a second.' }
        ],
        labels: [
          { at: 'air.carina', text: 'Carina: bronchi split', tone: 'info', from: 4.5, to: 8.5 }
        ],
        hudShow: ['hr', 'rr', 'spo2'],
        camera: { rail: { actor: 'air', from: 0.03, to: 0.86, lookAhead: 0.05, offset: [0.25, 0.2] }, fov: 66, ease: 'linear' },
        env: AIR,
        actors: only(['air'], { air: { flow: 1, o2: 1, breath: 0.6, rate: 14 } }),
        vitals: { hr: 88, rr: 16, spo2: 97, fio2: 21 }
      },
      {
        id: 'healthy', title: 'A healthy alveolus', duration: 16, cut: true,
        narration: 'Here, in a healthy alveolus, the wall is thinner than a cell. Oxygen crosses it in a fraction of a second, and the blood turns bright red. A thin film of surfactant keeps the sacs from collapsing.',
        caption: [
          { at: 0, text: 'A healthy alveolus: *the wall is thinner than a cell.*' },
          { at: 5.2, text: 'O₂ crosses into the capillary: *blood turns bright red.*' },
          { at: 10.6, text: '*Surfactant* lowers surface tension: the sacs stay open.' }
        ],
        chips: [
          { text: 'Surfactant: type II cells', tone: 'good', at: 11, help: 'Type II alveolar cells make surfactant, which lowers surface tension so small alveoli do not collapse at the end of expiration. Type I cells form the thin gas-exchange wall.' }
        ],
        labels: [
          { at: 'alv.cap', text: 'Capillary', tone: 'info', from: 1.5, to: 10 },
          { at: 'alv.o2', text: 'O₂ → blood', tone: 'good', from: 5.6 },
          { at: 'alv.surf', text: 'Surfactant film', tone: 'info', from: 10.8 }
        ],
        hudShow: ['hr', 'rr', 'spo2'],
        camera: { relativeTo: 'alv.center', pos: [[2.0, 3.2, 16.5], [3.2, 2.2, 13]], look: [[0, 0.2, 0], [0.2, 0.4, 0]], fov: 46,
          portrait: { pos: [[2.4, 3.2, 21], [3.6, 2.4, 17.5]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { o2: 1, flow: 1, inflame: 0, leak: 0, flood: 0, surf: 1, hyaline: 0, collapse: 0, breath: 0.6, vt: 0.25, strain: 0, peep: 0, rate: 14 } }),
        vitals: { hr: 88, rr: 16, spo2: 97, fio2: 21 }
      },
      {
        id: 'injury', title: 'The injury', duration: 15, cut: true,
        narration: 'Now, sepsis or pneumonia strikes. The capillary becomes inflamed. Neutrophils stick to its wall and release toxic signals, and the barrier between blood and air breaks down.',
        caption: [
          { at: 0, text: '*Sepsis or pneumonia*: inflammation hits the capillary.' },
          { at: 5.8, text: 'Neutrophils + cytokines: *the barrier breaks down.*' }
        ],
        chips: [
          { text: 'Direct or indirect lung injury', tone: 'warn', at: 2.5, help: 'Direct (pulmonary): pneumonia (most common), aspiration of gastric contents, inhalation injury, lung contusion, near drowning. Indirect (extrapulmonary): sepsis (most common), pancreatitis, major trauma, massive transfusion (TRALI), burns, drug overdose.' },
          { text: 'Onset within 1 week', tone: 'info', at: 9, help: 'Berlin definition (2012): within 1 week of a known clinical insult or new or worsening respiratory symptoms.' }
        ],
        labels: [
          { at: 'alv.cap', text: 'Inflamed capillary', tone: 'bad', from: 2.2, to: 8 },
          { at: 'alv.neutro', text: 'Neutrophils', tone: 'warn', from: 5.2 }
        ],
        hudShow: ['hr', 'rr', 'spo2'],
        camera: { relativeTo: 'alv.center', pos: [[-3.5, 2.4, 13.5], [-1.5, 1.6, 10.5]], look: [[0, 0.4, 0], [0.3, 0.2, 0]], fov: 46,
          portrait: { pos: [[-4, 2.4, 18], [-2, 1.8, 15]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { inflame: { keys: [[0.8, 0], [4.5, 1]] }, leak: { keys: [[9, 0], [13, 0.25]] }, o2: { keys: [[0, 1], [14, 0.8]] }, breath: 0.6, vt: 0.25 } }),
        vitals: { hr: { keys: [[0, 92], [14, 112]] }, rr: { keys: [[0, 18], [14, 28]] }, spo2: { keys: [[0, 96], [14, 92]] } }
      },
      {
        id: 'leak', title: 'The leak', duration: 17, cut: true,
        narration: 'Protein-rich fluid pours into the alveoli. This is not heart failure: the heart is fine, but the capillaries leak. The protein inactivates surfactant, and lines the walls as hyaline membranes.',
        caption: [
          { at: 0, text: '*Protein-rich* fluid floods the alveoli.' },
          { at: 4.4, text: 'Not heart failure: *leaky capillaries* (noncardiogenic edema).' },
          { at: 9.8, text: 'Surfactant inactivated · *hyaline membranes* line the walls.' }
        ],
        chips: [
          { text: 'Leak, not high pressure', tone: 'warn', at: 5, help: 'ARDS is a permeability (noncardiogenic) pulmonary edema: the fluid is rich in protein. In cardiogenic edema, high capillary pressure (PAWP > 18 mmHg) pushes out watery fluid. The Berlin definition (2012) dropped the old PAWP cutoff: respiratory failure must not be fully explained by cardiac failure or fluid overload (echocardiography if no risk factor).' },
          { text: 'Bilateral opacities', tone: 'bad', at: 8, help: 'Chest x-ray or CT: bilateral opacities not fully explained by effusions, lobar or lung collapse, or nodules. The 2024 global definition also accepts lung ultrasound (bilateral B-lines and/or consolidations) by a trained operator.' }
        ],
        labels: [
          { at: 'alv.fluid', text: 'Protein-rich fluid', tone: 'warn', from: 2.6 },
          { at: 'alv.surf', text: 'Surfactant lost', tone: 'bad', from: 9.8, to: 13 },
          { at: 'alv.hyaline', text: 'Hyaline membrane', tone: 'bad', from: 12 }
        ],
        hudShow: ['hr', 'rr', 'spo2'],
        camera: { relativeTo: 'alv.center', pos: [[1.5, 2.8, 15], [3.4, 1.6, 12]], look: [[0, 0.2, 0], [0, 0, 0]], fov: 46,
          portrait: { pos: [[1.8, 2.8, 19.5], [3.8, 1.8, 16]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { inflame: 0.9, leak: { keys: [[0, 0.4], [1.5, 1], [14, 0.8]] }, flood: { keys: [[0.8, 0], [13, 0.62]] }, surf: { keys: [[8.5, 1], [12.5, 0.1]] }, hyaline: { keys: [[10.5, 0], [14, 1]] }, o2: { keys: [[0, 0.8], [15, 0.5]] }, breath: 0.6, vt: 0.25 } }),
        vitals: { hr: { keys: [[0, 112], [16, 118]] }, rr: { keys: [[0, 28], [16, 34]] }, spo2: { keys: [[0, 92], [16, 88]] } }
      },
      {
        id: 'shunt', title: 'Collapse and shunt', duration: 17, cut: true,
        narration: 'Without surfactant, the alveoli collapse. Blood still flows past them, but picks up no oxygen. This is shunt. Even pure oxygen barely raises the saturation: the hypoxemia is refractory.',
        caption: [
          { at: 0, text: 'No surfactant: *alveoli collapse.*' },
          { at: 4.2, text: 'Blood flows past closed sacs: *no O₂ picked up = shunt.*' },
          { at: 10.2, text: 'More FiO₂ barely helps: *refractory hypoxemia.*' }
        ],
        chips: [
          { text: 'Shunt: FiO₂ ↑, SpO₂ ↔', tone: 'bad', at: 7, help: 'Blood passing collapsed or flooded alveoli never meets oxygen, so raising FiO₂ hardly raises PaO₂. The fix is to reopen alveoli (PEEP, prone position), not just more O₂.' },
          { text: 'Berlin: P/F ≤ 300 on PEEP ≥ 5', tone: 'info', at: 11, help: 'Berlin (2012), with PEEP or CPAP ≥ 5 cmH₂O: mild P/F 201–300, moderate 101–200, severe ≤ 100 mmHg. The 2024 global definition adds patients on high-flow nasal O₂ ≥ 30 L/min and accepts SpO₂/FiO₂ ≤ 315 (when SpO₂ ≤ 97 %).' }
        ],
        labels: [
          { at: 'alv.collapsed', text: 'Collapsed alveolus', tone: 'bad', from: 2 },
          { at: 'alv.shunt', text: 'Dark blood: shunt', tone: 'bad', from: 5.2 }
        ],
        hudShow: ['hr', 'rr', 'spo2', 'fio2'],
        camera: { relativeTo: 'alv.center', pos: [[3.6, 1.0, 12.5], [1.2, -0.6, 11.5]], look: [[0, 0, 0], [0, -0.4, 0]], fov: 46,
          portrait: { pos: [[4, 1.4, 17], [1.4, -0.2, 16]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { inflame: 0.7, leak: 0.45, flood: 0.62, surf: 0.1, hyaline: 1, collapse: { keys: [[0.6, 0], [5, 0.72]] }, o2: { keys: [[0, 0.5], [10, 0.6]] }, breath: 0.6, vt: 0.25 } }),
        vitals: { hr: 118, rr: 34, spo2: { keys: [[0, 88], [5, 86], [10, 86], [16, 87]] }, fio2: { keys: [[0, 60], [9.5, 60], [13, 100]] } }
      },
      {
        id: 'volutrauma', title: 'The baby lung', duration: 17, cut: true,
        narration: 'On the ventilator, only a few alveoli are still open: a baby lung. A large breath rushes into them, and they overstretch and tear. This is volutrauma, and it spreads the injury.',
        caption: [
          { at: 0, text: 'Few alveoli left open: *the baby lung.*' },
          { at: 4.8, text: 'A big breath *overstretches* the open sacs.' },
          { at: 10, text: '*Volutrauma*: the injury spreads.' }
        ],
        chips: [
          { text: 'VT 600 mL ≈ 8.5 mL/kg PBW', tone: 'bad', at: 5, help: 'Size breaths by predicted body weight (height and sex), never actual weight (6 mL × 100 kg = 600 mL). This man, 175 cm: PBW = 50 + 0.91 × (175 − 152.4) ≈ 70.6 kg, so 600 mL ≈ 8.5 mL/kg: too big for a baby lung.' },
          { text: 'ΔP = 35 − 5 = 30', tone: 'bad', at: 9.5, help: 'Driving pressure = Pplat − PEEP = 35 − 5 = 30 cmH₂O. Static compliance = VT ÷ (Pplat − PEEP) = 600 ÷ 30 = 20 mL/cmH₂O: stiff lungs. Pplat 35 is above the 30 limit.' }
        ],
        labels: [
          { at: 'alv.open', text: 'Overstretched', tone: 'bad', from: 5.2 },
          { at: 'alv.collapsed', text: 'Collapsed', tone: 'info', from: 1.5, to: 9 }
        ],
        hudShow: ['spo2', 'vt', 'pplat', 'peep', 'dp'],
        camera: { relativeTo: 'alv.center', pos: [[-2.5, 3.6, 13], [-1, 2.6, 11.5]], look: [[0.6, 1.2, 0], [0.8, 1.6, 0]], fov: 48,
          portrait: { pos: [[-2.8, 3.8, 17.5], [-1.2, 3, 15.5]], fov: 60 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { inflame: 0.6, leak: 0.35, flood: 0.62, surf: 0.1, hyaline: 1, collapse: 0.72, o2: 0.6, breath: 1, rate: 16, vt: { keys: [[0, 0.4], [4.5, 1]] }, strain: { keys: [[4.5, 0], [8, 1]] }, peep: 0 } }),
        vitals: { spo2: 88, fio2: 80, pf: 80, vt: 600, peep: 5, pplat: 35, dp: 30, hr: 118, rr: 18 }
      },
      {
        id: 'protect', title: 'Protect the lung', duration: 19, cut: true,
        narration: 'So protect the lung. Give small breaths: six milliliters per kilogram of predicted body weight. Keep the plateau pressure at thirty or less. And add PEEP: pressure that holds the alveoli open at the end of each breath.',
        caption: [
          { at: 0, text: 'Small breaths: *VT 6 mL/kg PBW* (range 4–8).' },
          { at: 8, text: 'Keep *Pplat ≤ 30* cmH₂O.' },
          { at: 11.4, text: 'Add *PEEP*: alveoli stay open at end-expiration.' }
        ],
        chips: [
          { text: 'VT 420 mL ≈ 6 mL/kg', tone: 'good', at: 3, help: 'ARDSNet (2000): VT 6 mL/kg PBW with Pplat ≤ 30 cmH₂O lowered mortality from 39.8 % to 31.0 % versus 12 mL/kg. Same man, PBW 70.6 kg: 6 × 70.6 ≈ 420 mL. Accept some CO₂ rise (permissive hypercapnia; ARDSNet pH goal 7.30–7.45, rate up to 35/min).' },
          { text: 'PEEP 14 · ΔP 28 − 14 = 14', tone: 'good', at: 12, help: 'ARDSNet lower-PEEP/higher-FiO₂ table: FiO₂ 0.8 → PEEP 14. Driving pressure 28 − 14 = 14 cmH₂O; compliance 420 ÷ 14 = 30 mL/cmH₂O (better than 20: alveoli recruited). 2024 ATS update: higher PEEP suggested in moderate–severe ARDS; prolonged recruitment maneuvers not recommended.' },
          { text: 'PEEP ↑: watch BP', tone: 'warn', at: 15.5, help: 'Higher intrathoracic pressure lowers venous return: hypotension, lower cardiac output. Barotrauma: sudden rise in peak and plateau pressure, falling SpO₂, absent breath sounds on one side → think pneumothorax.' }
        ],
        labels: [
          { at: 'alv.open', text: 'Gentle breaths', tone: 'good', from: 2.5 },
          { at: 'alv.collapsed', text: 'PEEP: reopening', tone: 'good', from: 12 }
        ],
        hudShow: ['spo2', 'vt', 'pplat', 'peep', 'dp'],
        camera: { relativeTo: 'alv.center', pos: [[-1, 2.6, 11.5], [2.5, 1.6, 13.5]], look: [[0.8, 1.6, 0], [0.2, 0.6, 0]], fov: 48,
          portrait: { pos: [[-1.2, 3, 15.5], [2.8, 2, 18]], fov: 60 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { inflame: 0.5, leak: 0.25, flood: { keys: [[0, 0.62], [18, 0.5]] }, surf: 0.1, hyaline: 1, o2: 0.7, breath: 1, rate: 24, vt: { keys: [[0.5, 1], [4.5, 0.3]] }, strain: { keys: [[0.5, 1], [4.5, 0]] }, collapse: { keys: [[11.5, 0.72], [16, 0.45]] }, peep: { keys: [[11.5, 0], [14, 1]] } } }),
        vitals: {
          vt: { keys: [[0.5, 600], [4.5, 420]] },
          peep: { keys: [[11.5, 5], [14, 14]] },
          pplat: { keys: [[0.5, 35], [4.5, 26], [11.5, 26], [14, 28]] },
          dp: { keys: [[0.5, 30], [4.5, 21], [11.5, 21], [14, 14]] },
          spo2: { keys: [[0, 88], [12, 88], [18, 92]] }, fio2: 80, pf: { keys: [[0, 80], [12, 80], [17, 110]] }, rr: 26, hr: 114
        }
      },
      {
        id: 'prone', title: 'Turn prone', duration: 20, cut: true,
        narration: 'Lying on the back, the heavy, wet lung presses down on itself, and the heart adds its weight. The back of the lungs closes. Turn the patient prone, for at least sixteen hours a day, and the back of the lungs opens up.',
        caption: [
          { at: 0, text: 'Supine: the weight of wet lung + heart *closes the back (dorsal) lung.*' },
          { at: 8.6, text: '*Prone ≥ 16 h/day*: the large dorsal lung reopens.' },
          { at: 15, text: 'Air and blood flow match better: *SpO₂ ↑, P/F ↑*.' }
        ],
        chips: [
          { text: 'PROSEVA: P/F < 150 → prone', tone: 'good', at: 9.5, help: 'PROSEVA (2013): early prone positioning ≥ 16 h/day in severe ARDS (P/F < 150 mmHg on FiO₂ ≥ 0.6 and PEEP ≥ 5) cut 28-day mortality from 32.8 % to 16.0 %. 2017 ATS/ESICM/SCCM guideline: prone > 12 h/day in severe ARDS (strong recommendation).' },
          { text: 'Prone safely', tone: 'warn', at: 13.5, help: 'Trained team; secure the airway and lines first. Risks: tube dislodgement or kinking, line loss, pressure injuries (face, chest, knees), eye and nerve injury, vomiting. Pad and reposition; know the emergency supine plan.' }
        ],
        labels: [
          { at: 'prone.dorsal', text: 'Back (dorsal) lung', tone: 'bad', from: 2.5, to: 8 },
          { at: 'prone.heart', text: 'Heart weight', tone: 'warn', from: 4.5, to: 8 },
          { at: 'prone.dorsal', text: 'Dorsal lung reopens', tone: 'good', from: 13.5 }
        ],
        hudShow: ['spo2', 'fio2', 'pf', 'peep', 'dp'],
        camera: { relativeTo: 'prone.center', pos: [[-10.5, 2.6, 4.5], [-10, 1.8, 3.2]], look: [[0, -0.2, 0], [0, -0.1, 0]], fov: 44,
          portrait: { pos: [[-13, 2.8, 5], [-12.5, 2, 3.8]], look: [[0, -0.2, 0], [0, -0.1, 0]], fov: 54 } },
        env: BODY,
        actors: only(['prone', 'dustP'], { prone: { dep: 1, prone: { keys: [[8.4, 0], [13, 1]] }, breath: 1, aer: 1, rate: 24 } }),
        vitals: {
          spo2: { keys: [[0, 92], [13, 92], [19, 95]] }, fio2: { keys: [[0, 80], [13, 80], [19, 60]] }, pf: { keys: [[0, 110], [13, 110], [19, 153]] },
          peep: { keys: [[0, 14], [13, 14], [19, 10]] }, pplat: { keys: [[0, 28], [13, 28], [19, 24]] }, dp: 14, vt: 420
        }
      },
      {
        id: 'recover', title: 'Recovery', duration: 14, cut: true,
        narration: 'Over the following days, the inflammation settles. The fluid is cleared, surfactant returns, and the alveoli reopen. Oxygen reaches the blood again.',
        caption: [
          { at: 0, text: 'Days later: *inflammation settles, fluid clears.*' },
          { at: 6.4, text: 'Surfactant returns: *alveoli reopen, O₂ crosses again.*' }
        ],
        chips: [
          { text: 'Conservative fluids (FACTT)', tone: 'good', at: 3, help: 'FACTT (2006): once shock has resolved, a conservative fluid strategy (diuretics, avoid a positive balance) gave more ventilator-free days without more kidney failure. Daily weights, strict I&O.' },
          { text: 'Daily SAT + SBT', tone: 'info', at: 8.5, help: 'As oxygenation improves: daily sedation interruption paired with a spontaneous breathing trial, head of bed elevated, early mobility (ABCDEF bundle).' }
        ],
        labels: [
          { at: 'alv.collapsed', text: 'Reopened', tone: 'good', from: 7 },
          { at: 'alv.o2', text: 'O₂ → blood', tone: 'good', from: 8 }
        ],
        hudShow: ['spo2', 'fio2', 'pf'],
        camera: { relativeTo: 'alv.center', pos: [[-2.5, 2.4, 13], [-0.5, 2.6, 15]], look: [[0, 0.3, 0], [0, 0.6, 0]], fov: 46,
          portrait: { pos: [[-2.8, 2.6, 17.5], [-0.6, 2.8, 20]], fov: 58 } },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { inflame: { keys: [[0, 0.5], [5, 0]] }, leak: { keys: [[0, 0.2], [3, 0]] }, flood: { keys: [[0, 0.5], [7, 0]] }, hyaline: { keys: [[2, 1], [8, 0]] }, surf: { keys: [[5.5, 0.1], [9, 1]] }, collapse: { keys: [[5, 0.45], [9.5, 0]] }, o2: { keys: [[0, 0.7], [9, 1]] }, breath: 0.7, vt: 0.25, strain: 0, peep: 0.5, rate: 16 } }),
        vitals: { spo2: { keys: [[0, 92], [10, 95]] }, fio2: 40, pf: { keys: [[0, 200], [10, 260]] } }
      },
      {
        id: 'end', title: 'Takeaways', duration: 9, cut: true, hold: true,
        narration: 'Remember: leaky capillaries flood and collapse the alveoli, and shunt drops the oxygen. Small breaths, PEEP, and prone position protect the lung.',
        hudShow: ['spo2', 'fio2', 'pf'],
        camera: { relativeTo: 'alv.center', orbit: { radius: 15, from: 0.2, speed: 0.08, height: 2.6 }, look: [[0, 1, 0]], fov: 46 },
        env: ext(LUNG, { bloom: 0.65 }),
        actors: only(['alv', 'dustA'], { alv: { inflame: 0, leak: 0, flood: 0, hyaline: 0, surf: 1, collapse: 0, o2: 1, breath: 0.6, vt: 0.25 } }),
        vitals: { spo2: 95, fio2: 40, pf: 260 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Leaky capillaries, not a weak heart:* protein-rich fluid, surfactant lost, hyaline membranes, collapse → *shunt*: hypoxemia that FiO₂ alone does not fix.',
            '*Berlin (PEEP ≥ 5):* bilateral opacities, within 1 week, not explained by heart failure or fluid overload. P/F 201–300 mild · 101–200 moderate · ≤ 100 severe.',
            '*Protect the lung:* VT 6 mL/kg PBW, Pplat ≤ 30, low driving pressure, PEEP/FiO₂ table, prone ≥ 16 h/day if P/F < 150, conservative fluids once shock resolves.'
          ],
          links: [{ text: 'Back to the ARDS lesson →', href: 'ards.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.ards = data;
})();
