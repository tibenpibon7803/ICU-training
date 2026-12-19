/*
 * Obstructive shock: "Blocked pipes" 3D journey. Scene data for Journey3D (format documented at the top of
 * assets/shock/journey3d.js). Actors: engine built-ins (dust) and shock actors (assets/shock/journey-actors-shock.js:
 * obCircuit, obTamponade, obArtLine, obChest, obPePath, obShortAxis).
 * Three short chapters share one monitor (HR, BP, MAP, CVP, SpO2): cardiac tamponade, tension pneumothorax, massive PE.
 * Teaching values only, illustrative, not to scale.
 * Sources: Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. Elsevier; 2023.
 * Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. Elsevier; 2023. American College of
 * Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. ACS; 2025 (and
 * 10th ed. ACS; 2018: preferred adult site, 2nd ICS MCL as the pediatric site). The animation shows needle decompression at
 * the adult site (4th ICS just anterior to the mid-axillary line) and the chest tube one space lower (5th ICS).
 * Adler Y, Charron P, Imazio M, et al. 2015 ESC guidelines for the diagnosis and management of pericardial diseases.
 * Eur Heart J. 2015;36(42):2921-2964. Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC guidelines for the
 * diagnosis and management of acute pulmonary embolism. Eur Heart J. 2020;41(4):543-603. Jaff MR, McMurtry MS, Archer SL,
 * et al. Management of massive and submassive pulmonary embolism, iliofemoral deep vein thrombosis, and chronic
 * thromboembolic pulmonary hypertension: a scientific statement from the AHA. Circulation. 2011;123(16):1788-1830.
 */
(function () {
  'use strict';

  // look presets
  var MAP = { bg: '#07040e', fogColor: '#08040f', fog: 0.012, head: 0.3, key: 1.5, rim: 2.6, hemi: 0.34, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var SAC = { bg: '#0a0308', fogColor: '#0c030a', fog: 0.011, head: 0.5, key: 1.6, rim: 3.0, hemi: 0.34, bloom: 0.7, bloomThreshold: 0.6, exposure: 1.05, alarm: 0, flash: 0 };
  var CHEST = { bg: '#03070e', fogColor: '#040810', fog: 0.008, head: 0.45, key: 1.6, rim: 2.4, hemi: 0.4, bloom: 0.75, bloomThreshold: 0.58, exposure: 1.05, alarm: 0, flash: 0 };
  var VEIN = { bg: '#05040f', fogColor: '#060410', fog: 0.009, head: 0.4, key: 1.4, rim: 2.4, hemi: 0.34, bloom: 0.9, bloomThreshold: 0.52, exposure: 1.05, alarm: 0, flash: 0 };
  var ECHO = { bg: '#04060c', fogColor: '#05070d', fog: 0.01, head: 0.25, key: 1.3, rim: 2.0, hemi: 0.45, bloom: 0.6, bloomThreshold: 0.7, exposure: 1.0, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  // which actors are visible in each place
  var ALL = ['map', 'dustMap', 'tamp', 'dustT', 'art', 'chest', 'dustC', 'pe', 'dustP', 'sax', 'dustS'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };

  var data = {
    id: 'obstructive',
    title: 'Obstructive shock: blocked pipes',
    kicker: 'Obstructive shock',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.5,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/obstructive/', ext: 'mp3' }
    },

    actors: {
      map: { type: 'obCircuit', position: [0, 0, 0] },
      dustMap: { type: 'dust', position: [0, 0, 0], size: 44, count: 190, color: '#b89aff', seed: 31 },
      tamp: { type: 'obTamponade', position: [0, 0, -400] },
      dustT: { type: 'dust', position: [0, 0, -400], size: 40, count: 180, color: '#ff7a8a', seed: 32 },
      art: { type: 'obArtLine' },
      chest: { type: 'obChest', position: [400, 0, 0] },
      dustC: { type: 'dust', position: [400, 0, 0], size: 50, count: 190, color: '#9ac8ff', seed: 33 },
      pe: { type: 'obPePath', position: [-400, 0, 0] },
      dustP: { type: 'dust', position: [-400, -4, 0], size: 50, count: 220, color: '#a89aff', seed: 34 },
      sax: { type: 'obShortAxis', position: [0, 400, 0] },
      dustS: { type: 'dust', position: [0, 400, 0], size: 36, count: 160, color: '#ff8a9a', seed: 35 }
    },

    env: MAP,

    hud: {
      title: 'Monitor · lead II',
      init: { hr: 92, sbp: 118, dbp: 74, cvp: 6, spo2: 97 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Tachycardia is the first compensation when stroke volume falls (CO = HR × SV).' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff5a6a', help: 'Arterial pressure. In obstructive shock the heart cannot fill (tamponade, tension pneumothorax) or cannot empty (massive PE), so stroke volume and BP fall even though volume and contractility are normal. A narrowing pulse pressure is common.' },
        { key: 'map', label: 'MAP', unit: 'mmHg', calc: 'map', color: '#ff8f9b', hot: [65, null], meter: { min: 30, max: 110, mark: 65 }, help: 'Mean arterial pressure ≈ DBP + ⅓ (SBP − DBP). Usual target ≥ 65 mmHg. The tick marks 65.' },
        { key: 'cvp', label: 'CVP', unit: 'mmHg', color: '#7cc8ff', hot: [null, 12], meter: { min: 0, max: 26, mark: 8 }, help: 'Central venous pressure (right atrial pressure), normal about 2–6 mmHg. High in all three obstructive causes: blood backs up behind the block (JVD). This is the opposite of hypovolemic shock (low CVP). The tick marks 8 mmHg, a clearly high value.' },
        { key: 'spo2', label: 'SpO₂', unit: '%', color: '#8ff4ff', hot: [92, null], meter: { min: 70, max: 100, mark: 92 }, help: 'Pulse oximetry. Falls in tension pneumothorax (collapsed lung) and massive PE (ventilation–perfusion mismatch, dead space). Often near normal in tamponade until late.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Blocked pipes', duration: 14.8, still: 11.5,
        narration: [
          { at: 0.3, text: 'Obstructive shock. The tank is full and the pump is strong, but the flow is blocked.' },
          { at: 6.9, text: 'Three classic blocks: tamponade, tension pneumothorax, and massive pulmonary embolism.' }
        ],
        caption: [
          { at: 0, text: 'Volume OK. Pump OK. But the *flow is blocked*.' },
          { at: 6.9, text: '*1* Tamponade · *2* Tension pneumothorax · *3* Massive PE' }
        ],
        chips: [
          { text: 'CO ↓ · CVP ↑ · SVR ↑', tone: 'bad', at: 3.6, help: 'Obstructive shock profile: cardiac output falls because blood cannot get into (tamponade, tension pneumothorax) or out of (massive PE) the heart. Pressure backs up behind the block: CVP ↑ with distended neck veins. SVR rises (compensatory vasoconstriction), SvO₂ falls. PAWP: equalized/high in tamponade, low or normal in PE.' },
          { text: 'Fix the block, not the tank', tone: 'good', at: 11.4, help: 'Fluids and vasopressors only buy time. The definitive treatment removes the obstruction: pericardiocentesis, needle decompression + chest tube, or clot removal (thrombolysis / embolectomy).' }
        ],
        labels: [
          { at: 'map.lungs', text: 'Lungs', tone: 'info', from: 1.2, to: 7.2 },
          { at: 'map.body', text: 'Body', tone: 'info', from: 1.8, to: 7.2 },
          { at: 'map.b1', text: '1 Tamponade', tone: 'warn', from: 8.0 },
          { at: 'map.b2', text: '2 Tension PTX', tone: 'info', from: 9.3 },
          { at: 'map.b3', text: '3 Massive PE', tone: 'bad', from: 10.9 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'map.center', pos: [[3, 1.5, 24], [0.5, 0.5, 21], [-1.5, 0, 20]], look: [[0, 0, 0], [0, -0.2, 0], [-0.3, -0.2, 0]], fov: 50,
          portrait: { pos: [[2, 0.5, 30], [0.5, 0, 27.5], [-1, 0, 27]], look: [[0, -1.2, 0], [0, -1.2, 0], [-0.2, -1.2, 0]], fov: 62 } },
        env: MAP,
        actors: only(['map', 'dustMap'], { map: { flow: { keys: [[0, 1], [7.5, 1], [12, 0.35]] }, amp: 0.7, b1: { keys: [[7.6, 0], [8.6, 1]] }, b2: { keys: [[8.9, 0], [9.9, 1]] }, b3: { keys: [[10.5, 0], [11.5, 1]] } } }),
        vitals: { hr: { keys: [[0, 92], [8, 92], [13, 112]] }, sbp: { keys: [[0, 118], [8, 116], [13, 92]] }, dbp: { keys: [[0, 74], [8, 74], [13, 70]] }, cvp: { keys: [[0, 6], [8, 6], [13, 14]] }, spo2: 97 }
      },
      {
        id: 'tamp', title: '1 · Tamponade: the squeeze', duration: 17.5, cut: true,
        narration: [
          { at: 0.3, text: 'One: cardiac tamponade. Blood fills the sac around the heart, and the sac can’t stretch.' },
          { at: 7.5, text: 'It squeezes the thin right heart, which collapses and can’t fill. The C-V-P rises, and the blood pressure falls.' }
        ],
        caption: [
          { at: 0, text: 'Blood fills the *pericardial sac*.' },
          { at: 4.6, text: 'The sac can’t stretch → *pressure ↑*' },
          { at: 7.5, text: 'RA + RV *collapse in diastole* → can’t fill' },
          { at: 12.6, text: '*CVP ↑ · BP ↓ · pulse pressure narrows*' }
        ],
        chips: [
          { text: 'Rate > volume', tone: 'warn', at: 4.8, help: 'The pericardium is stiff: a fast bleed of only 100–200 mL (trauma, after cardiac surgery, LV free-wall rupture) can cause tamponade, while a slow effusion can stretch the sac and reach a litre or more before it does.' },
          { text: 'CVP ≈ PAD ≈ PAWP', tone: 'bad', at: 12.4, help: 'Equalization of diastolic pressures is the classic PA-catheter clue in tamponade: RA (CVP), RV diastolic, PA diastolic and wedge pressures all rise to about the same value, because the fluid squeezes every chamber with the same pressure.' }
        ],
        labels: [
          { at: 'tamp.sac', text: 'Pericardial sac', tone: 'info', from: 0.8, to: 7.8 },
          { at: 'tamp.fluid', text: 'Blood in the sac', tone: 'bad', from: 3.2 },
          { at: 'tamp.ra', text: 'RA collapses', tone: 'warn', from: 9.0 },
          { at: 'tamp.rv', text: 'RV collapses', tone: 'warn', from: 10.0 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'tamp.center', pos: [[-6, 3, 15], [-9, 1.5, 11.5], [-8.5, 0.5, 10.5]], look: [[0, 0, 0], [-0.8, -0.2, 0.5], [-1, -0.3, 0.6]], fov: 48,
          portrait: { pos: [[-8, 3, 21], [-12, 1.5, 17], [-11.5, 0.5, 15.5]], look: [[-0.4, 0, 0], [-1, -0.2, 0.5], [-1.2, -0.3, 0.6]], fov: 62 } },
        env: SAC,
        actors: only(['tamp', 'dustT'], { tamp: { fluid: { keys: [[0.8, 0], [7.5, 1]] }, press: { keys: [[4.6, 0], [6.2, 1]] }, collapse: { keys: [[7.6, 0], [10.4, 1]] }, amp: 0.85, needle: 0, suck: 0, syringe: 0 } }),
        vitals: { hr: { keys: [[0, 98], [8, 110], [16, 124]] }, sbp: { keys: [[0, 112], [8, 104], [16, 92]] }, dbp: { keys: [[0, 74], [8, 73], [16, 70]] }, cvp: { keys: [[0, 8], [8, 13], [16, 18]] }, spo2: [96, 95] }
      },
      {
        id: 'pulsus', title: 'Pulsus paradoxus + Beck’s triad', duration: 16.1, cut: true,
        narration: [
          { at: 0.3, text: 'With every breath in, the systolic pressure drops more than ten points. That’s pulsus paradoxus.' },
          { at: 8.5, text: 'Plus Beck’s triad: low blood pressure, distended neck veins, and muffled heart sounds.' }
        ],
        caption: [
          { at: 0, text: 'Breath in → *SBP ↓ more than 10 mmHg*' },
          { at: 6.0, text: '= *pulsus paradoxus*' },
          { at: 8.5, text: '*Beck’s triad:* hypotension · JVD · muffled heart sounds' }
        ],
        chips: [
          { text: 'Why it happens', tone: 'info', at: 6.2, help: 'Inspiration pulls more blood into the right heart. Inside a tight, fixed sac the RV can only grow by pushing the septum into the LV, so LV filling and stroke volume fall: systolic pressure drops > 10 mmHg on inspiration. Also seen in severe asthma/COPD and massive PE.' },
          { text: 'ECG: low voltage, electrical alternans', tone: 'warn', at: 10.4, help: 'The heart swings in the fluid: QRS amplitude alternates beat to beat (electrical alternans) and voltage is low. Echo confirms the effusion and diastolic RA/RV collapse. Watch for sudden drop in chest tube drainage after cardiac surgery (clot = tamponade risk).' }
        ],
        labels: [
          { at: 'tamp.rv', text: 'RV collapses', tone: 'warn', from: 0.4 },
          { at: 'tamp.fluid', text: 'Effusion', tone: 'bad', from: 1.0 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'tamp.center', pos: [[-4.6, 0.4, 13.5], [0, 1.2, 14.5]], look: [[-0.8, 0.6, 0], [-0.4, 0.5, 0]], fov: 52,
          portrait: { pos: [[-3.5, -3.2, 21], [1, -2.8, 22]], look: [[0, 3.5, 0], [0.3, 3.5, 0]], fov: 64 } },
        env: SAC,
        actors: only(['tamp', 'dustT', 'art'], { tamp: { fluid: 1, press: 0.6, collapse: 1, amp: 0.8 }, art: { paradox: { keys: [[0.4, 0.75], [2, 1]] }, mark: { keys: [[4.8, 0], [5.8, 1]] }, alpha: { keys: [[0, 0], [0.6, 1]] } } }),
        vitals: { hr: [124, 126], sbp: [92, 90], dbp: [70, 68], cvp: [18, 19], spo2: 95 }
      },
      {
        id: 'tampfix', title: 'Rescue: pericardiocentesis', duration: 13, cut: true,
        narration: [
          { at: 0.3, text: 'Rescue: pericardiocentesis. A needle drains the sac.' },
          { at: 6.2, text: 'The right heart springs open and refills, and the pressure comes back.' }
        ],
        caption: [
          { at: 0, text: '*Pericardiocentesis:* subxiphoid needle, echo-guided' },
          { at: 6.2, text: 'Right heart refills → *CVP ↓ · BP ↑*' }
        ],
        chips: [
          { text: 'Meanwhile: fluids, no preload reducers', tone: 'good', at: 3.2, help: 'Until the sac is drained: IV fluid to keep preload up; avoid diuretics, nitrates and other venodilators. Positive-pressure ventilation lowers venous return and can precipitate arrest. After cardiac surgery or trauma: emergency surgical drainage (re-sternotomy / thoracotomy).' },
          { text: 'After: recurrence, dysrhythmias, PTX', tone: 'warn', at: 8.8, help: 'Post-procedure nursing: continuous ECG (dysrhythmias), vital signs and CVP trend, drain output (reaccumulation = returning tamponade), breath sounds (pneumothorax), signs of coronary or myocardial puncture.' }
        ],
        labels: [
          { at: 'tamp.needle', text: 'Needle in the sac', tone: 'info', from: 2.2, to: 8.2 },
          { at: 'tamp.syringe', text: 'Blood drained', tone: 'bad', from: 4.0, to: 9.4 },
          { at: 'tamp.rv', text: 'RV refills', tone: 'good', from: 8.8 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'tamp.center', pos: [[9, -6, 17], [9, -4, 16], [-6, 1.5, 13]], look: [[0.6, -4.4, 1.2], [0.4, -3.2, 0.8], [-0.6, 0, 0.4]], fov: 54,
          portrait: { pos: [[10, -7, 25], [10, -5, 24], [-7.5, 1.5, 19]], look: [[0.6, -4.6, 1.2], [0.4, -3.6, 0.8], [-0.6, -0.4, 0.4]], fov: 66 } },
        env: SAC,
        actors: only(['tamp', 'dustT'], { tamp: { needle: { keys: [[0.6, 0], [3.0, 1], [10.5, 1], [12.5, 0]] }, suck: { keys: [[3.4, 0], [4, 1], [9.6, 1], [10.2, 0]] }, syringe: { keys: [[3.4, 0], [9.6, 1]] }, fluid: { keys: [[3.6, 1], [9.4, 0.08]] }, press: { keys: [[3.6, 0.6], [6, 0]] }, collapse: { keys: [[4.4, 1], [8.4, 0]] }, amp: 0.95 } }),
        vitals: { hr: { keys: [[0, 126], [5, 124], [12, 102]] }, sbp: { keys: [[0, 90], [5, 90], [12, 112]] }, dbp: { keys: [[0, 68], [5, 68], [12, 72]] }, cvp: { keys: [[0, 19], [5, 17], [12, 9]] }, spo2: 96 }
      },
      {
        id: 'tpx', title: '2 · Tension pneumothorax', duration: 14, cut: true,
        narration: [
          { at: 0.3, text: 'Two: tension pneumothorax. A tear leaks air into the chest with every breath.' },
          { at: 6.7, text: 'A one-way valve: air gets in but can’t get out, and the lung collapses.' }
        ],
        caption: [
          { at: 0, text: 'Air leaks into the *pleural space* with each breath' },
          { at: 6.7, text: '*One-way valve:* air in, not out → the lung *collapses*' }
        ],
        chips: [
          { text: 'Risk: trauma · ventilator · central line', tone: 'warn', at: 3.6, help: 'Tension pneumothorax follows chest trauma (rib fractures, penetrating injury), positive-pressure ventilation (barotrauma, high PEEP), central line insertion, or a clamped/blocked chest tube in a patient with an air leak.' },
          { text: 'Absent breath sounds, same side', tone: 'bad', at: 9.8, help: 'Affected side: absent or diminished breath sounds, hyperresonance to percussion, reduced chest rise; sudden dyspnea, pleuritic chest pain, anxiety, tachycardia, falling SpO₂. On the ventilator: rising peak inspiratory and plateau pressures, falling tidal volumes (pressure modes), high-pressure alarms.' }
        ],
        labels: [
          { at: 'chest.tear', text: 'Tear: one-way valve', tone: 'info', from: 1.6 },
          { at: 'chest.air', text: 'Air trapped', tone: 'info', from: 5.6 },
          { at: 'chest.rlung', text: 'Lung collapses', tone: 'bad', from: 8.8 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'chest.center', pos: [[-9, 4, 17], [-5, 2, 19], [-2, 1.5, 22]], look: [[-3.8, 1.6, 0], [-3.2, 1.2, 0], [-1.4, 0.6, 0]], fov: 50,
          portrait: { pos: [[-7, 3, 26], [-4.5, 2, 30], [-2, 1.2, 36]], look: [[-3.6, 1.4, 0], [-3, 1, 0], [-1.2, 0.4, 0]], fov: 62 } },
        env: CHEST,
        actors: only(['chest', 'dustC'], { chest: { leak: { keys: [[0.8, 0], [1.8, 1]] }, air: { keys: [[1.6, 0], [13, 0.75]] }, collapse: { keys: [[3, 0], [13, 0.7]] }, shift: { keys: [[9, 0], [13.5, 0.15]] }, kink: 0, needle: 0, vent: 0, tube: 0, breath: 1 } }),
        vitals: { hr: { keys: [[0, 104], [13.5, 122]] }, sbp: { keys: [[0, 116], [13.5, 100]] }, dbp: { keys: [[0, 74], [13.5, 68]] }, cvp: { keys: [[0, 7], [13.5, 11]] }, spo2: { keys: [[0, 96], [13.5, 88]] } }
      },
      {
        id: 'shift', title: 'The mediastinum shifts', duration: 12.5, cut: true,
        narration: [
          { at: 0.3, text: 'Pressure builds, and shoves the heart and trachea to the other side.' },
          { at: 5.0, text: 'The great veins kink. Blood can’t get back to the heart, and the pressure crashes.' }
        ],
        caption: [
          { at: 0, text: '*Mediastinal shift:* trachea deviates *away*' },
          { at: 5.0, text: 'Venae cavae *kink* → venous return ↓ → *BP ↓↓ · CVP ↑*' }
        ],
        chips: [
          { text: 'Tracheal deviation = late sign', tone: 'warn', at: 3.4, help: 'The trachea deviates away from the affected side, but this is a late and unreliable sign. Do not wait for it: hypotension + respiratory distress + absent breath sounds on one side is enough to act.' },
          { text: 'JVD + hypotension', tone: 'bad', at: 8.6, help: 'Kinked/compressed venae cavae and high intrathoracic pressure block venous return: neck veins distend (unless also hypovolemic), CVP rises, cardiac output and BP fall. Without decompression this progresses to PEA arrest.' }
        ],
        labels: [
          { at: 'chest.trachea', text: 'Trachea pushed away', tone: 'warn', from: 1.6 },
          { at: 'chest.heart', text: 'Heart shoved left', tone: 'warn', from: 3.2 },
          { at: 'chest.svc', text: 'SVC kinks', tone: 'bad', from: 6.0 },
          { at: 'chest.ivc', text: 'IVC kinks', tone: 'bad', from: 6.8 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'chest.center', pos: [[1, 2, 25], [0, 0.5, 23], [-1.5, -0.5, 21]], look: [[0, 1.2, 0], [0, 0.4, 0], [-0.6, 0, 0]], fov: 52,
          portrait: { pos: [[1, 1, 40], [0, 0, 38], [-1, -0.5, 36]], look: [[0, 0.8, 0], [0, 0.2, 0], [-0.4, -0.2, 0]], fov: 64 } },
        env: ext(CHEST, { alarm: { keys: [[8.4, 0], [9.4, 0.7]] } }),
        actors: only(['chest', 'dustC'], { chest: { leak: 1, air: { keys: [[0, 0.75], [10, 1]] }, collapse: { keys: [[0, 0.7], [8, 0.95]] }, shift: { keys: [[0, 0.15], [6, 0.9], [11, 1]] }, kink: { keys: [[4.6, 0], [8.4, 1]] }, breath: 0.6 } }),
        vitals: { hr: { keys: [[0, 122], [11, 138]] }, sbp: { keys: [[0, 100], [5.4, 92], [11, 68]] }, dbp: { keys: [[0, 68], [5.4, 63], [11, 46]] }, cvp: { keys: [[0, 11], [11, 20]] }, spo2: { keys: [[0, 88], [11, 80]] } }
      },
      {
        id: 'tpxfix', title: 'Rescue: needle, then chest tube', duration: 14, cut: true,
        narration: [
          { at: 0.3, text: 'Don’t wait for an x-ray. Needle decompression: air rushes out, and the heart swings back.' },
          { at: 8.6, text: 'Then a chest tube, and the lung re-expands.' }
        ],
        caption: [
          { at: 0, text: '*Needle decompression* now (clinical diagnosis: no x-ray first)' },
          { at: 4.4, text: 'Air out → mediastinum back to midline → *BP ↑*' },
          { at: 8.6, text: '*Chest tube* → lung *re-expands*' }
        ],
        chips: [
          { text: '4th–5th ICS just ant. to MAL, or 2nd ICS MCL', tone: 'info', at: 2.0, help: 'Needle decompression on the affected side. Preferred site in adults (ATLS 10th ed., further supported in the 11th ed.): 4th–5th intercostal space just anterior to the midaxillary line. The 2nd intercostal space, midclavicular line, is the classic site, still accepted (and the pediatric site in ATLS). The animation shows the adult site, with the chest tube one space lower. Go over the top of the rib. A rush of air confirms; it converts the tension pneumothorax to a simple pneumothorax.' },
          { text: 'Chest tube: water seal, tidaling', tone: 'good', at: 10, help: 'Definitive treatment: chest tube (usually 4th–5th ICS, mid-axillary line) to a drainage system. Nursing: keep the system below chest level; expect tidaling in the water-seal chamber; continuous bubbling = air leak; do not clamp (a clamped tube with an ongoing leak can recreate tension); confirm with chest x-ray after placement.' }
        ],
        labels: [
          { at: 'chest.needle', text: 'Needle: 4th–5th ICS, ant. to MAL', tone: 'info', from: 1.4, to: 8.4 },
          { at: 'chest.heart', text: 'Heart back to midline', tone: 'good', from: 5.4, to: 9.6 },
          { at: 'chest.tube', text: 'Chest tube', tone: 'info', from: 9.4 },
          { at: 'chest.rlung', text: 'Lung re-expands', tone: 'good', from: 11.2 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'chest.center', pos: [[-15, 4, 15], [-7, 2.5, 21], [-3.5, 0.5, 24]], look: [[-4.4, 1.4, 0], [-1.8, 0.8, 0], [-2.4, 0.4, 0]], fov: 52,
          portrait: { pos: [[-16, 4, 25], [-7, 2, 33], [-3, 0.5, 37]], look: [[-5.2, 1.2, 0], [-1.6, 0.4, 0], [-2.2, 0.2, 0]], fov: 64 } },
        env: ext(CHEST, { alarm: { keys: [[0, 0.7], [4.4, 0]] } }),
        actors: only(['chest', 'dustC'], { chest: {
          leak: { keys: [[0, 1], [4, 0.4], [9, 0]] }, needle: { keys: [[0.6, 0], [2.4, 1], [9.4, 1], [10.4, 0]] }, vent: { keys: [[2.4, 0], [2.8, 1], [6.5, 0.6], [9.4, 0]] },
          air: { keys: [[2.6, 1], [7, 0.45], [13, 0]] }, shift: { keys: [[2.8, 1], [7, 0.12], [9, 0]] }, kink: { keys: [[2.8, 1], [6.4, 0]] },
          collapse: { keys: [[2.8, 0.95], [8.8, 0.7], [13.4, 0]] }, tube: { keys: [[8.8, 0], [10.8, 1]] }, breath: { keys: [[0, 0.6], [7, 1]] } } }),
        vitals: { hr: { keys: [[0, 138], [3, 136], [8, 116], [13.5, 104]] }, sbp: { keys: [[0, 68], [3, 70], [8, 104], [13.5, 114]] }, dbp: { keys: [[0, 46], [3, 48], [8, 66], [13.5, 72]] }, cvp: { keys: [[0, 20], [3, 19], [8, 10], [13.5, 8]] }, spo2: { keys: [[0, 80], [3, 80], [8, 88], [13.5, 95]] } }
      },
      {
        id: 'pe', title: '3 · Massive PE', duration: 14, cut: true,
        narration: [
          { at: 0.3, text: 'Three: massive pulmonary embolism. A big clot breaks off a deep vein in the leg.' },
          { at: 7.3, text: 'It rides up through the right heart, and lodges in the pulmonary artery.' }
        ],
        caption: [
          { at: 0, text: '*DVT* in a leg vein breaks loose' },
          { at: 7.3, text: 'IVC → RA → RV → *pulmonary artery*' },
          { at: 11.4, text: '*Saddle embolus:* blood can’t reach the lungs' }
        ],
        chips: [
          { text: 'Virchow: stasis · injury · hypercoagulable', tone: 'warn', at: 2.6, help: 'Virchow’s triad: venous stasis (immobility, ICU stay, obesity), endothelial injury (surgery, trauma, central lines) and hypercoagulability (cancer, estrogen, pregnancy, inherited thrombophilia). Prophylaxis: early mobility, pharmacologic VTE prophylaxis, sequential compression devices.' },
          { text: 'Massive = SBP < 90 for ≥ 15 min', tone: 'bad', at: 11.8, help: 'Massive (high-risk) PE: sustained hypotension (SBP < 90 mmHg for at least 15 minutes, or a drop ≥ 40 mmHg, or vasopressors needed), pulselessness, or persistent profound bradycardia. Submassive (AHA 2011): normal BP with RV dysfunction or troponin ↑. ESC 2019 splits it: both = intermediate-high risk, one or none = intermediate-low.' }
        ],
        labels: [
          { at: 'pe.dvt', text: 'DVT (deep leg vein)', tone: 'bad', from: 0.6, to: 4.6 },
          { at: 'pe.ra', text: 'Right atrium', tone: 'info', from: 7.4, to: 11.8 },
          { at: 'pe.rv', text: 'Right ventricle', tone: 'info', from: 8.4, to: 11.8 },
          { at: 'pe.saddle', text: 'Saddle embolus', tone: 'bad', from: 11.8 },
          { at: 'pe.lungL', text: 'No flow', tone: 'warn', from: 12.8 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'pe.clot', pos: [[6, 1, 9], [6.5, 1.5, 10], [7, 2, 12], [4, 2.5, 15], [2, 1, 20]], look: [[0, 0.5, 0], [0, 0.5, 0], [0, 0.5, 0], [0, -0.5, 0], [-0.5, -1.5, 0]], fov: 50,
          portrait: { pos: [[5, 1, 12], [6, 1.5, 13], [6.5, 2, 16], [4, 2.5, 22], [2, 1, 30]], look: [[0, 0.5, 0], [0, 0.5, 0], [0, 0.5, 0], [0, -0.5, 0], [-0.5, -1.5, 0]], fov: 64 } },
        env: VEIN,
        actors: only(['pe', 'dustP'], { pe: { clot: { keys: [[0, 0], [3.4, 0], [12, 1]] }, lyse: 0, tpa: 0, perf: { keys: [[0, 1], [11.4, 1], [13, 0.12]] }, flow: 1, rv: { keys: [[11.6, 0], [13.8, 0.35]] } } }),
        vitals: { hr: { keys: [[0, 96], [11, 104], [13.8, 122]] }, sbp: { keys: [[0, 118], [11, 116], [13.8, 94]] }, dbp: { keys: [[0, 74], [11, 74], [13.8, 64]] }, cvp: { keys: [[0, 7], [11, 7], [13.8, 14]] }, spo2: { keys: [[0, 97], [11, 96], [13.8, 87]] } }
      },
      {
        id: 'dsign', title: 'The RV fails: D sign', duration: 13.5, cut: true,
        narration: [
          { at: 0.3, text: 'The right ventricle can’t push past it. It balloons, and bows the septum into the left ventricle.' },
          { at: 7.6, text: 'The left ventricle underfills, and the pressure collapses.' }
        ],
        caption: [
          { at: 0, text: 'Short-axis view: RV can’t eject → *RV dilates*' },
          { at: 4.6, text: 'Septum flattens into the LV: *D sign*' },
          { at: 7.6, text: 'LV underfilled → *CO ↓ · BP ↓↓ · CVP ↑*' }
        ],
        chips: [
          { text: 'Hypoxemia + clear lungs', tone: 'bad', at: 3.2, help: 'Massive PE: sudden dyspnea, tachypnea, pleuritic chest pain, tachycardia, anxiety, hypoxemia with clear breath sounds (dead space, V/Q mismatch), falling ETCO₂, JVD, syncope. ECG: sinus tachycardia, new right bundle branch block, S1Q3T3, right-axis deviation. Diagnosis: CT pulmonary angiogram; bedside echo (RV dilation) if too unstable for CT.' },
          { text: 'Careful with fluids', tone: 'warn', at: 9.4, help: 'The failing RV is already overstretched: large fluid boluses push the septum further into the LV and lower output. Give at most a small, cautious challenge; norepinephrine to keep MAP (and RV coronary perfusion) up; avoid intubation if possible (induction + positive pressure can trigger collapse).' }
        ],
        labels: [
          { at: 'sax.rv', text: 'RV dilated', tone: 'bad', from: 2.4 },
          { at: 'sax.septum', text: 'Septum bows → D shape', tone: 'warn', from: 5.0 },
          { at: 'sax.lv', text: 'LV underfilled', tone: 'warn', from: 8.0 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'sax.center', pos: [[-3.5, -5.5, 13.5], [-2.5, -4.5, 14.5], [0.5, -3.5, 14.5]], look: [[-0.8, 0, 0], [-1.2, 0, 0], [-1.2, 0, 0]], fov: 50,
          portrait: { pos: [[-4, -7, 23], [-3, -6, 25], [0, -5, 25]], look: [[-1.5, 0.6, 0], [-1.8, 0.6, 0], [-1.8, 0.6, 0]], fov: 62 } },
        env: ECHO,
        actors: only(['sax', 'dustS'], { sax: { rv: { keys: [[0.4, 0.1], [7.4, 1]] }, press: { keys: [[3.8, 0], [5, 1]] }, amp: 0.85 } }),
        vitals: { hr: { keys: [[0, 122], [13, 132]] }, sbp: { keys: [[0, 94], [8, 86], [13, 72]] }, dbp: { keys: [[0, 64], [8, 60], [13, 48]] }, cvp: { keys: [[0, 14], [13, 20]] }, spo2: { keys: [[0, 87], [13, 83]] } }
      },
      {
        id: 'pefix', title: 'Rescue: dissolve the clot', duration: 13, cut: true,
        narration: [
          { at: 0.3, text: 'Rescue: a clot-busting drug, like alteplase, dissolves the clot.' },
          { at: 6.0, text: 'Blood reaches the lungs again, the right ventricle recovers, and so does the pressure.' }
        ],
        caption: [
          { at: 0, text: '*Systemic thrombolysis* (alteplase)' },
          { at: 6.0, text: 'Flow returns → RV shrinks → *BP ↑ · SpO₂ ↑*' }
        ],
        chips: [
          { text: 'tPA: bleeding precautions', tone: 'warn', at: 3.0, help: 'Massive PE without contraindications: systemic thrombolysis (alteplase 100 mg IV over 2 h) plus unfractionated heparin. Nursing: neuro checks (intracranial hemorrhage), bleeding at puncture sites, gums, urine and stool; avoid new IM injections and arterial punctures; check contraindications (recent stroke, surgery, active bleeding).' },
          { text: 'Lytics contraindicated → embolectomy', tone: 'info', at: 9.6, help: 'If thrombolysis is contraindicated or fails: catheter-directed therapy or surgical embolectomy; VA-ECMO for refractory shock or arrest. Support meanwhile: oxygen, norepinephrine for MAP, cautious fluids. Then anticoagulation and VTE prevention.' }
        ],
        labels: [
          { at: 'pe.clot', text: 'Alteplase dissolves the clot', tone: 'good', from: 1.6, to: 8.4 },
          { at: 'pe.lungL', text: 'Flow returns', tone: 'good', from: 7.4 },
          { at: 'pe.rv', text: 'RV shrinks back', tone: 'good', from: 9.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'pe.heart', pos: [[4, 5, 13], [3, 4, 16], [1, 3, 21]], look: [[0.6, 2.6, 0], [0.4, 2.4, 0], [0, 2, 0]], fov: 52,
          portrait: { pos: [[3, 5, 21], [2.5, 4, 25], [1, 3, 32]], look: [[0.5, 2.6, 0], [0.4, 2.4, 0], [0, 2.2, 0]], fov: 64 } },
        env: VEIN,
        actors: only(['pe', 'dustP'], { pe: { clot: 1, tpa: { keys: [[0.4, 0], [1.6, 1], [8.6, 1], [10, 0]] }, lyse: { keys: [[3.0, 0], [8.4, 1]] }, perf: { keys: [[6, 0.12], [10, 1]] }, flow: 1, rv: { keys: [[7, 0.6], [11.5, 0]] } } }),
        vitals: { hr: { keys: [[0, 132], [6, 128], [12.5, 104]] }, sbp: { keys: [[0, 72], [6, 76], [12.5, 110]] }, dbp: { keys: [[0, 48], [6, 50], [12.5, 70]] }, cvp: { keys: [[0, 20], [6, 19], [12.5, 10]] }, spo2: { keys: [[0, 83], [6, 84], [12.5, 94]] } }
      },
      {
        id: 'end', title: 'Takeaways', duration: 10, cut: true, hold: true,
        narration: 'Obstructive shock: find the block and remove it. Drain the sac, decompress the chest, or dissolve the clot.',
        hudShow: ['hr', 'bp', 'map', 'cvp', 'spo2'],
        camera: { relativeTo: 'map.center', orbit: { radius: 22, from: -0.25, speed: 0.06, height: 1.5 }, look: [[0, -0.3, 0]], fov: 50 },
        env: ext(MAP, { bloom: 0.7 }),
        actors: only(['map', 'dustMap'], { map: { flow: 1, amp: 0.7, b1: 0, b2: 0, b3: 0 } }),
        vitals: { hr: 96, sbp: 116, dbp: 72, cvp: 8, spo2: 96 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Blocked flow*, not an empty tank or a weak pump: CO ↓, *CVP ↑ (JVD)*, SVR ↑. Fluids and vasopressors only buy time.',
            '*Tamponade:* Beck’s triad + *pulsus paradoxus* → pericardiocentesis. *Tension PTX:* absent breath sounds, hypotension → *needle, then chest tube* (no x-ray first).',
            '*Massive PE:* hypoxemia, RV dilation (*D sign*), hypotension → *thrombolysis* (or embolectomy) + heparin; norepinephrine; avoid big fluid boluses.'
          ],
          links: [{ text: 'Explore the causes →', href: 'obstructive.html#causes', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.obstructive = data;
})();
