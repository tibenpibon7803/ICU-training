/*
 * Distributive shock: "When the pipes open wide" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js). Actors: engine built-ins (heart, dust) and shock actors
 * (assets/shock/journey-actors-shock.js: dsArteriole, dsTrigger, dsMicro).
 * Teaching values only, illustrative, not to scale. Fictional patient (septic shock), with anaphylactic and neurogenic contrasts.
 * Sources: Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. Elsevier; 2023.
 * Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and
 * septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143. Singer M, Deutschman CS, Seymour CW, et al. The Third
 * International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-810. Shaker MS,
 * Wallace DV, Golden DBK, et al. Anaphylaxis: a 2020 practice parameter update, systematic review, and GRADE analysis.
 * J Allergy Clin Immunol. 2020;145(4):1082-1123. Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care.
 * 8th ed. Elsevier; 2023.
 */
(function () {
  'use strict';

  // look presets
  var VES = { bg: '#12030a', fogColor: '#16040c', fog: 0.012, head: 0.9, key: 1.4, rim: 2.6, hemi: 0.34, bloom: 0.75, bloomThreshold: 0.58, exposure: 1.05, alarm: 0, flash: 0 };
  var TRIG = { bg: '#060410', fogColor: '#070512', fog: 0.009, head: 0.35, key: 1.6, rim: 2.6, hemi: 0.4, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var WARM = { bg: '#160604', fogColor: '#1a0806', fog: 0.02, head: 0.3, key: 1.5, rim: 3.4, hemi: 0.32, bloom: 0.8, bloomThreshold: 0.58, exposure: 1.08, alarm: 0, flash: 0 };
  var COOL = { bg: '#03081a', fogColor: '#040a1e', fog: 0.02, head: 0.3, key: 1.3, rim: 3.0, hemi: 0.3, bloom: 0.7, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var MICRO = { bg: '#08040c', fogColor: '#09040e', fog: 0.01, head: 0.4, key: 1.5, rim: 2.4, hemi: 0.4, bloom: 0.8, bloomThreshold: 0.56, exposure: 1.05, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  // which actors are visible in each place
  var ALL = ['art', 'dustV', 'trig', 'dustT', 'heart', 'dustH', 'micro', 'dustM'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };
  // camera stops for the three triggers (dsTrigger: septic x = -18, anaphylactic x = 0, neurogenic x = +18)
  var CS = [-18.3, 0.8, 13.5], CA = [1.0, 0.6, 13.5], CN = [18.8, 0.6, 14];
  var LS = [-18.3, 0, 0], LA = [1.0, 0, 0], LN = [18.8, 0.4, 0];
  var PS = [-18.3, 0.8, 22], PA = [1.0, 0.6, 22], PN = [18.8, 0.6, 22];

  var data = {
    id: 'distributive',
    title: 'Distributive shock: when the pipes open wide',
    kicker: 'Distributive shock',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.5,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/distributive/', ext: 'mp3' }
    },

    actors: {
      art: { type: 'dsArteriole', position: [0, 0, 0], length: 26, r0: 1.5, r1: 2.6 },
      dustV: { type: 'dust', position: [0, 0, 0], size: 46, count: 200, color: '#ff8a7a', seed: 41 },
      trig: { type: 'dsTrigger', position: [0, 0, -400], gap: 18 },
      dustT: { type: 'dust', position: [0, 0, -400], size: 70, count: 240, color: '#b89aff', seed: 42 },
      heart: { type: 'heart', position: [400, 0, 0] },
      dustH: { type: 'dust', position: [400, 0, 0], size: 30, count: 170, color: '#ffa07a', seed: 43 },
      micro: { type: 'dsMicro', position: [-400, 0, 0] },
      dustM: { type: 'dust', position: [-400, 0, 0], size: 44, count: 190, color: '#ff8aa8', seed: 44 }
    },

    env: VES,

    hud: {
      title: 'Monitor · lead II',
      init: { hr: 84, sbp: 122, dbp: 76, svr: 1100, temp: 37.0, lac: 1.0 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Septic and anaphylactic shock: tachycardia (the heart tries to keep cardiac output up as resistance collapses). Neurogenic shock: bradycardia, because the sympathetic drive to the heart is lost and vagal tone is unopposed.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff5a6a', help: 'Arterial pressure. Vasodilation drops the diastolic pressure first, so early septic shock often shows a wide pulse pressure (for example 100/50). Septic shock = vasopressors needed to keep MAP ≥ 65 mmHg plus lactate > 2 mmol/L despite adequate fluid.' },
        { key: 'map', label: 'MAP', unit: 'mmHg', calc: 'map', color: '#ff8f9b', hot: [65, null], meter: { min: 30, max: 110, mark: 65 }, help: 'Mean arterial pressure ≈ DBP + ⅓ (SBP − DBP), and MAP ≈ CO × SVR. Usual target ≥ 65 mmHg. The tick marks 65.' },
        { key: 'svr', label: 'SVR', unit: 'dyn·s/cm⁵', color: '#ffb347', hot: [800, null], meter: { min: 300, max: 1600, mark: 800 }, help: 'Systemic vascular resistance, set mainly by arteriolar tone. Normal 800–1200 dynes·s/cm⁵. Distributive shock: LOW (the hallmark). Hypovolemic and cardiogenic shock: high (vasoconstriction). The tick marks 800.' },
        { key: 'temp', label: 'Temp', unit: '°C', digits: 1, color: '#ff9ad5', hot: [36, 38], meter: { min: 34, max: 41, mark: 38 }, help: 'Core temperature. Sepsis: fever > 38 °C or hypothermia < 36 °C (hypothermia is a worse sign). Neurogenic shock: the patient cannot vasoconstrict or shiver below the injury, so temperature drifts toward the room (poikilothermia).' },
        { key: 'lac', label: 'Lact', unit: 'mmol/L', digits: 1, color: '#d4ff3a', hot: [null, 2], meter: { min: 0, max: 8, mark: 2 }, help: 'Serum lactate. > 2 mmol/L = tissue hypoperfusion or impaired O₂ use; ≥ 4 is a red flag. In sepsis, remeasure within 2–4 hours if the first value was high; a falling lactate means resuscitation is working.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'A toned arteriole', duration: 14, still: 6,
        narration: [
          { at: 0.3, text: 'This is an arteriole. Rings of smooth muscle keep it toned, and that tone holds blood pressure up.' },
          { at: 7.6, text: 'In distributive shock, the rings let go. The pipes open wide.' }
        ],
        caption: [
          { at: 0, text: 'An *arteriole*: a resistance vessel.' },
          { at: 3.6, text: '*Smooth-muscle rings* keep it toned → *SVR* holds the BP up.' },
          { at: 7.6, text: '*Distributive shock:* the rings let go.' }
        ],
        chips: [
          { text: 'MAP ≈ CO × SVR', tone: 'info', at: 3.8, help: 'Arterioles set systemic vascular resistance (SVR, normal 800–1200 dynes·s/cm⁵). If SVR collapses, MAP falls unless cardiac output rises enough to make up for it.' },
          { text: 'Sympathetic tone (α₁)', tone: 'info', at: 6.2, help: 'Sympathetic nerves release norepinephrine onto α₁ receptors of vascular smooth muscle: the rings contract and keep the arterioles partly closed (vasomotor tone).' }
        ],
        labels: [
          { at: 'art.ring', text: 'Smooth-muscle ring', tone: 'warn', from: 3.6 },
          { at: 'art.nerve', text: 'Sympathetic nerve', tone: 'info', from: 6.2 },
          { at: 'art.lumen', text: 'Red cells', tone: 'info', from: 1.0, to: 6.0 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'art.center', pos: [[-8.5, 1.6, 7.5], [-3, 3.2, 13], [0, 4.2, 17]], look: [[-3.5, 0, 0], [-0.8, 0.2, 0], [0, 0.6, 0]], fov: 52,
          portrait: { pos: [[-6, 1.6, 12], [-2, 3.5, 22], [0, 5, 30]], look: [[-3, 0, 0], [-0.8, 0.4, 0], [0, 1, 0]], fov: 62 } },
        env: VES,
        actors: only(['art', 'dustV'], { art: { tone: { keys: [[0, 1], [9, 1], [12.5, 0.72]] }, flow: 1, density: 1, leak: 0, edema: 0, fluid: 0, ne: 0, lock: 0, symp: { keys: [[0, 1], [8.6, 1], [12, 0.2]] }, bagF: 0, bagN: 0 } }),
        vitals: { hr: 84, sbp: 122, dbp: 76, svr: 1100, temp: 37.0, lac: 1.0 }
      },
      {
        id: 'trigger', title: 'Three triggers', duration: 20, cut: true, still: 16,
        narration: [
          { at: 0.3, text: 'Three triggers can do it. Sepsis: bacteria and their toxins set off a cytokine storm.' },
          { at: 7.0, text: 'Anaphylaxis: an allergen makes mast cells dump histamine.' },
          { at: 13.3, text: 'Neurogenic: a high spinal cord injury cuts the sympathetic signals that keep vessels toned.' }
        ],
        caption: [
          { at: 0, text: '*Septic:* bacteria + endotoxin → *cytokine storm*' },
          { at: 7.0, text: '*Anaphylactic:* allergen → mast cells release *histamine*' },
          { at: 13.3, text: '*Neurogenic:* cord injury → *no sympathetic tone*' }
        ],
        chips: [
          { text: 'Septic', tone: 'bad', at: 1.5, help: 'Sepsis = life-threatening organ dysfunction caused by a dysregulated host response to infection. Septic shock = vasopressors needed to keep MAP ≥ 65 mmHg AND lactate > 2 mmol/L despite adequate fluid resuscitation (Sepsis-3). Most common distributive shock.' },
          { text: 'Anaphylactic', tone: 'warn', at: 7.4, help: 'Usually IgE-mediated (an allergen cross-links IgE on mast cells and basophils); some triggers (iodinated contrast, vancomycin, opioids) activate mast cells directly. Same treatment either way. Mediators: histamine, leukotrienes and prostaglandins → vasodilation, capillary leak, bronchospasm, angioedema, hives. Common ICU triggers: antibiotics, contrast, blood products, latex, neuromuscular blockers. Onset minutes.' },
          { text: 'Neurogenic: T6 or above', tone: 'info', at: 13.6, help: 'Cervical or high thoracic (T6 or above) cord injury cuts sympathetic outflow (T1–L2): vasodilation, bradycardia (vagus intact, unopposed), warm dry skin, hypothermia. Different from spinal shock (temporary loss of motor, sensory and reflex function below the injury).' }
        ],
        labels: [
          { at: 'trig.bact', text: 'Bacteria + endotoxin', tone: 'bad', from: 1.2, to: 5.6 },
          { at: 'trig.storm', text: 'Cytokine storm', tone: 'bad', from: 3.4, to: 6.4 },
          { at: 'trig.mast', text: 'Mast cell', tone: 'warn', from: 7.2, to: 12.4 },
          { at: 'trig.hist', text: 'Histamine', tone: 'bad', from: 8.8, to: 12.6 },
          { at: 'trig.injury', text: 'Cord injury', tone: 'bad', from: 14.6 },
          { at: 'trig.chain', text: 'Sympathetic signals stop', tone: 'warn', from: 16.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'trig.center', pos: [CS, CS, CA, CA, CN, CN, CN], look: [LS, LS, LA, LA, LN, LN, LN], fov: 48,
          portrait: { pos: [PS, PS, PA, PA, PN, PN, PN], look: [LS, LS, LA, LA, LN, LN, LN], fov: 62 } },
        env: TRIG,
        actors: only(['trig', 'dustT'], { trig: {
          toxin: { keys: [[0, 0.3], [1.5, 1]] }, storm: { keys: [[2.2, 0], [4.2, 1]] }, abx: 0, kill: 0,
          allergen: { keys: [[4, 0], [8.2, 1]] }, degran: { keys: [[8.2, 0], [10.4, 1]] }, stab: 0, bronch: { keys: [[9, 0], [12, 0.8]] }, epi: 0,
          signal: 1, cut: { keys: [[14.4, 0], [15.4, 1]] }, vagal: { keys: [[13, 0], [14, 1]] }, vtone: 0 } }),
        vitals: { hr: { keys: [[0, 84], [20, 102]] }, sbp: { keys: [[0, 122], [20, 112]] }, dbp: { keys: [[0, 76], [20, 64]] }, svr: { keys: [[0, 1100], [20, 900]] }, temp: { keys: [[0, 37.0], [12, 38.6], [20, 38.9]] }, lac: { keys: [[0, 1.0], [20, 1.6]] } }
      },
      {
        id: 'relax', title: 'The pipes relax', duration: 14.5, cut: true, still: 12,
        narration: [
          { at: 0.3, text: 'Nitric oxide and histamine relax the smooth muscle. The vessels dilate massively.' },
          { at: 6.8, text: 'Resistance collapses. S-V-R falls, and blood pools in the periphery instead of returning to the heart.' }
        ],
        caption: [
          { at: 0, text: 'Mediators (NO, histamine) *relax the rings*.' },
          { at: 3.6, text: 'Massive *vasodilation*.' },
          { at: 6.8, text: '*SVR ↓↓* · blood *pools* in the periphery' }
        ],
        chips: [
          { text: 'SVR ↓ · CVP/PAWP ↓', tone: 'bad', at: 7.2, help: 'Distributive profile: SVR LOW, cardiac output normal or HIGH (after fluids), CVP and PAWP low or normal, SvO₂ often normal or high in sepsis. Hypovolemic and cardiogenic shock are the opposite: SVR high.' },
          { text: 'Wide pulse pressure', tone: 'info', at: 10.4, help: 'Vasodilation lowers the diastolic pressure first, so early septic shock often has a wide pulse pressure (e.g., 100/50) and bounding pulses.' }
        ],
        labels: [
          { at: 'art.ring', text: 'Rings relax', tone: 'warn', from: 1.2 },
          { at: 'art.pool', text: 'Slow, pooled blood', tone: 'bad', from: 7.6 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'art.center', pos: [[0, 4.2, 17], [-1, 3.4, 16.5], [-2, 2.6, 15.5]], look: [[0, 0.6, 0], [0, 0.3, 0], [-0.5, 0, 0]], fov: 52,
          portrait: { pos: [[0, 5, 30], [-1, 4, 29], [-1.5, 3, 27]], look: [[0, 1, 0], [0, 0.5, 0], [-0.5, 0, 0]], fov: 62 } },
        env: VES,
        actors: only(['art', 'dustV'], { art: { tone: { keys: [[0, 0.72], [1.2, 0.7], [7, 0]] }, flow: { keys: [[0, 1], [9, 0.55]] }, density: 1, leak: 0, edema: 0, fluid: 0, ne: 0, lock: 0, symp: { keys: [[0, 0.2], [3, 0]] }, bagF: 0, bagN: 0 } }),
        vitals: { hr: { keys: [[0, 102], [14.5, 112]] }, sbp: { keys: [[0, 112], [14.5, 100]] }, dbp: { keys: [[0, 64], [14.5, 50]] }, svr: { keys: [[0, 900], [3, 860], [10, 600], [14.5, 560]] }, temp: 39.1, lac: { keys: [[0, 1.6], [14.5, 2.2]] } }
      },
      {
        id: 'leak', title: 'The leak', duration: 13, cut: true, still: 11,
        narration: [
          { at: 0.3, text: 'Then the walls turn leaky. Gaps open between endothelial cells, and plasma escapes into the tissues.' },
          { at: 7.8, text: 'Edema builds, the tank is relatively empty, and blood pressure falls.' }
        ],
        caption: [
          { at: 0, text: '*Capillary leak:* gaps open between endothelial cells.' },
          { at: 4.2, text: 'Plasma escapes into the tissue → *edema*' },
          { at: 7.8, text: '*Relative hypovolemia* → preload ↓ → *BP ↓*' }
        ],
        chips: [
          { text: 'Relative hypovolemia', tone: 'warn', at: 8.2, help: 'Blood volume may be normal, but the container is bigger and plasma has leaked out of it: venous return, preload, CVP and PAWP fall. That is why fluid resuscitation comes first.' },
          { text: 'Third spacing', tone: 'info', at: 4.6, help: 'Capillary leak causes interstitial edema; in the lungs it can progress to ARDS. Reassess lung sounds, oxygenation and fluid responsiveness as you give fluid.' }
        ],
        labels: [
          { at: 'art.gap', text: 'Endothelial gaps', tone: 'bad', from: 1.6 },
          { at: 'art.tissue', text: 'Plasma → tissue (edema)', tone: 'warn', from: 4.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'art.center', pos: [[-4, 3.6, 11], [-6, 2.6, 13], [-2, 3, 16]], look: [[-3.5, -0.6, -1], [-4, -0.8, -0.5], [-1, -0.4, 0]], fov: 52,
          portrait: { pos: [[-4, 4, 19], [-5, 3, 22], [-2, 3.4, 27]], look: [[-3.5, -0.6, -1], [-4, -0.8, -0.5], [-1, -0.4, 0]], fov: 62 } },
        env: VES,
        actors: only(['art', 'dustV'], { art: { tone: 0, flow: 0.55, density: { keys: [[0, 1], [12, 0.72]] }, leak: { keys: [[0.8, 0], [3.6, 1]] }, edema: { keys: [[3, 0], [11, 1]] }, fluid: 0, ne: 0, lock: 0, symp: 0, bagF: 0, bagN: 0 } }),
        vitals: { hr: { keys: [[0, 112], [13, 122]] }, sbp: { keys: [[0, 100], [13, 84]] }, dbp: { keys: [[0, 50], [13, 44]] }, svr: { keys: [[0, 560], [13, 520]] }, temp: 39.1, lac: { keys: [[0, 2.2], [13, 2.8]] } }
      },
      {
        id: 'heart', title: 'The heart compensates', duration: 17, cut: true, still: 6,
        narration: [
          { at: 0.3, text: 'The heart fights back. Heart rate and cardiac output climb: warm shock, with flushed skin and bounding pulses.' },
          { at: 8.8, text: 'Neurogenic shock is the exception: no sympathetic drive, so the heart rate falls.' }
        ],
        caption: [
          { at: 0, text: 'Compensation: *HR ↑ · CO ↑*' },
          { at: 4.4, text: '*Warm shock:* flushed, warm skin · bounding pulses' },
          { at: 8.8, text: '*Neurogenic* is different: *HR ↓* (no sympathetic drive)' },
          { at: 12.6, text: '*Hypotension + bradycardia* · warm, dry skin' }
        ],
        chips: [
          { text: 'Warm (hyperdynamic) shock', tone: 'warn', at: 4.6, help: 'Early septic shock: tachycardia, high CO/CI, low SVR, warm flushed skin, bounding pulses, fever, wide pulse pressure. Late (hypodynamic) septic shock: CO falls, skin turns cold and mottled, and it looks like the other shock states.' },
          { text: 'Neurogenic: HR ↓ + BP ↓', tone: 'bad', at: 9.8, help: 'Neurogenic shock is the shock state with bradycardia: sympathetic input to the heart is lost and vagal tone is unopposed. Warm, dry skin below the injury; poikilothermia. Suctioning or turning can trigger severe bradycardia or asystole.' }
        ],
        labels: [
          { at: 'heart.lv', text: 'Faster, harder beats', tone: 'warn', from: 1.6, to: 8.7 },
          { at: 'heart.lv', text: 'Neurogenic: slow beats', tone: 'info', from: 10.0 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 8.5, from: -0.8, to: 0.3, height: [1.8, 0.8] }, look: [[0.2, 0.1, 0]], fov: 44 },
        env: { bg: { keys: [[0, '#160604'], [8.8, '#160604'], [10.5, '#03081a']] }, fogColor: { keys: [[0, '#1a0806'], [8.8, '#1a0806'], [10.5, '#040a1e']] }, fog: 0.02, head: 0.3, key: 1.5, rim: 3.4, hemi: 0.32, bloom: 0.8, bloomThreshold: 0.58, exposure: 1.08, alarm: 0, flash: 0 },
        actors: only(['heart', 'dustH'], { heart: { fill: 0.92, amp: { keys: [[0, 1.05], [8.8, 1.3], [11, 0.85]] }, sv: { keys: [[0, 0.9], [8.8, 1], [11, 0.7]] }, glow: { keys: [[0, 1.05], [8.8, 1.2], [11, 0.8]] }, dusky: 0 } }),
        vitals: { hr: { keys: [[0, 122], [5, 128], [9.2, 128], [12.2, 48], [17, 46]] }, sbp: { keys: [[0, 84], [5, 88], [9.2, 88], [12.2, 80], [17, 78]] }, dbp: { keys: [[0, 44], [5, 46], [9.2, 46], [12.2, 44], [17, 42]] }, svr: 520, temp: { keys: [[0, 39.1], [9.2, 39.1], [12.2, 36.1]] }, lac: 2.8 }
      },
      {
        id: 'micro', title: 'Cells starve despite flow', duration: 14, cut: true, still: 12,
        narration: [
          { at: 0.3, text: 'In the microcirculation, tiny clots plug capillaries, and blood shunts past the cells.' },
          { at: 7.0, text: 'Cells starve despite flow. They switch to anaerobic metabolism, and lactate rises.' }
        ],
        caption: [
          { at: 0, text: '*Microthrombi* plug capillaries' },
          { at: 3.4, text: 'Blood *shunts* past the cells' },
          { at: 7.0, text: 'Cells starve → anaerobic → *lactate ↑*' }
        ],
        chips: [
          { text: 'Microthrombi → DIC', tone: 'bad', at: 1.6, help: 'Sepsis activates coagulation: microvascular clots consume platelets and clotting factors (DIC: platelets and fibrinogen ↓, D-dimer ↑, PT/INR prolonged) → organ dysfunction and bleeding.' },
          { text: 'Lactate > 2 · ScvO₂ may be high', tone: 'bad', at: 8.6, help: 'Lactate reflects hypoperfusion and impaired O₂ use. Measure when sepsis is suspected and remeasure (within 2–4 h) if > 2 mmol/L. ScvO₂/SvO₂ can be normal or high in sepsis because shunting and sick mitochondria leave O₂ unused.' }
        ],
        labels: [
          { at: 'micro.clot', text: 'Microthrombus', tone: 'bad', from: 1.4 },
          { at: 'micro.shunt', text: 'Shunt: blood bypasses cells', tone: 'warn', from: 4.0 },
          { at: 'micro.lactate', text: 'Lactate', tone: 'bad', from: 8.4 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'micro.center', pos: [[-5, 4, 13], [0, 2, 17], [2, 1, 19]], look: [[-1.5, 0.6, 0], [0, 0.2, 0], [0.5, 0.2, 0]], fov: 52,
          portrait: { pos: [[-3, 3, 26], [0, 2, 31], [1, 1, 34]], look: [[-1, 0.4, 0], [0, 0.2, 0], [0.3, 0.2, 0]], fov: 64 } },
        env: MICRO,
        actors: only(['micro', 'dustM'], { micro: { flow: 1, clot: { keys: [[0.5, 0], [3, 1]] }, shunt: { keys: [[3, 0], [6, 1]] }, o2: { keys: [[0, 1], [3, 0.6], [7.5, 0.12]] }, starve: { keys: [[5.5, 0], [10.5, 1]] }, lac: { keys: [[7.5, 0], [10, 1]] } } }),
        vitals: { hr: 124, sbp: 86, dbp: 44, svr: 520, temp: 39.2, lac: { keys: [[0, 2.8], [6.5, 3.0], [13, 4.6]] } }
      },
      {
        id: 'rescue', title: 'Fill the tank, tighten the pipes', duration: 14.5, cut: true, still: 13,
        narration: [
          { at: 0.3, text: 'Rescue. First, fill the tank: thirty milliliters per kilogram of crystalloid for sepsis.' },
          { at: 7.3, text: 'Then norepinephrine. It locks onto alpha-one receptors and tightens the rings again.' }
        ],
        caption: [
          { at: 0, text: '*Fluids first:* 30 mL/kg crystalloid (sepsis)' },
          { at: 7.3, text: '*Norepinephrine* → α₁ receptors → rings *tighten*' },
          { at: 11.4, text: '*SVR ↑ · MAP ↑*' }
        ],
        chips: [
          { text: '30 mL/kg within 3 h', tone: 'good', at: 2.2, help: 'Surviving Sepsis Campaign 2021: for sepsis-induced hypoperfusion or septic shock, give at least 30 mL/kg IV crystalloid (balanced crystalloid suggested) within the first 3 hours, then reassess often (passive leg raise, stroke volume or pulse pressure variation, capillary refill, lung sounds) to avoid fluid overload.' },
          { text: 'Norepinephrine = first line', tone: 'good', at: 8.4, help: 'Start norepinephrine if MAP stays < 65 mmHg during or after fluids (it may be started peripherally rather than waiting for a central line). Add vasopressin rather than escalating norepinephrine (usually at 0.25–0.5 mcg/kg/min); epinephrine next; hydrocortisone for an ongoing vasopressor need. Arterial line for titration.' }
        ],
        labels: [
          { at: 'art.lumen', text: 'Volume back in the tank', tone: 'good', from: 4.0, to: 7.4 },
          { at: 'art.receptor', text: 'α₁ receptors lock', tone: 'good', from: 9.0 },
          { at: 'art.ring', text: 'Rings tighten', tone: 'good', from: 11.0 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'art.center', pos: [[-6, 6.5, 22], [-4.5, 6.5, 23], [2, 5, 19], [3, 3.8, 16.5]], look: [[-4, 3.8, 0], [-3, 3.6, 0], [1.5, 2, 0], [1.5, 0.6, 0]], fov: 54,
          portrait: { pos: [[-5.5, 6.5, 30], [-4, 6.5, 31], [2, 5, 29], [2.5, 4, 27]], look: [[-6, 4.6, 0], [-4.5, 4.4, 0], [2.5, 2.4, 0], [2, 0.8, 0]], fov: 66 } },
        env: VES,
        actors: only(['art', 'dustV'], { art: { tone: { keys: [[0, 0], [9.5, 0.05], [13, 0.85]] }, flow: { keys: [[0, 0.55], [6, 0.75], [13, 1]] }, density: { keys: [[0, 0.72], [6.5, 0.95]] }, leak: { keys: [[0, 0.6], [14, 0.4]] }, edema: { keys: [[0, 1], [14, 0.75]] }, fluid: { keys: [[1.4, 0], [5, 1]] }, ne: { keys: [[7.3, 0], [8.6, 1]] }, lock: { keys: [[9, 0], [11, 1]] }, symp: 0, bagF: { keys: [[0, 0], [1, 1]] }, bagN: { keys: [[6.6, 0], [7.6, 1]] } } }),
        vitals: { hr: { keys: [[0, 124], [7, 118], [14.5, 110]] }, sbp: { keys: [[0, 86], [7, 92], [14.5, 104]] }, dbp: { keys: [[0, 44], [7, 48], [14.5, 60]] }, svr: { keys: [[0, 520], [7, 560], [9.5, 580], [14.5, 860]] }, temp: 39.2, lac: 4.6 }
      },
      {
        id: 'cause', title: 'Treat the cause', duration: 24, cut: true, still: 6,
        narration: [
          { at: 0.2, text: 'Treat the cause. Sepsis: cultures, then antibiotics within the hour, and source control.' },
          { at: 7.9, text: 'Anaphylaxis: epinephrine I-M, right away. It tightens vessels and opens airways.' },
          { at: 15.4, text: 'Neurogenic: protect the spine and rule out bleeding, then fluids, vasopressors, and atropine.' }
        ],
        caption: [
          { at: 0, text: '*Sepsis:* cultures → *antibiotics within 1 h* + source control' },
          { at: 7.9, text: '*Anaphylaxis:* *IM epinephrine* now' },
          { at: 10.3, text: 'Tightens vessels · *opens airways* · stabilizes mast cells' },
          { at: 15.4, text: '*Neurogenic:* rule out bleeding · spine precautions · fluids · vasopressors · *atropine*' }
        ],
        chips: [
          { text: 'Antibiotics ≤ 1 h', tone: 'good', at: 1.6, help: 'Septic shock or probable sepsis: draw blood cultures (two sets) before antibiotics if that causes no delay, then give broad-spectrum antibiotics ideally within 1 hour of recognition. Find and control the source (drain an abscess, remove an infected line, surgery).' },
          { text: 'Epinephrine 0.5 mg IM', tone: 'good', at: 8.2, help: 'Anaphylaxis: stop the trigger; epinephrine 0.01 mg/kg IM (max 0.5 mg in adults; 1 mg/mL) in the anterolateral thigh, repeat every 5–15 min as needed. α₁: vasoconstriction; β₁: HR and contractility; β₂: bronchodilation and less mediator release from mast cells. Then O₂, airway, large-volume fluids. Antihistamines and steroids are add-ons, never instead of epinephrine.' },
          { text: 'Neuro: higher MAP goal', tone: 'info', at: 16, help: 'Neurogenic shock: spinal immobilization, airway (high cervical injury can stop the diaphragm), fluids without overload, then vasopressors (norepinephrine, ideally with some β₁ effect when bradycardic); atropine for symptomatic bradycardia. Many protocols keep MAP about 85–90 mmHg for the first days to protect spinal cord perfusion. Prevent hypothermia.' }
        ],
        labels: [
          { at: 'trig.bact', text: 'Antibiotics kill bacteria', tone: 'good', from: 1.3, to: 6.8 },
          { at: 'trig.mast', text: 'Mast cell stabilized', tone: 'good', from: 9.5, to: 14.1 },
          { at: 'trig.airway', text: 'Airway opens', tone: 'good', from: 10.4, to: 14.1 },
          { at: 'trig.vagus', text: 'Atropine blocks vagal slowing', tone: 'good', from: 17.8 },
          { at: 'trig.vessel', text: 'Vasopressor tightens', tone: 'good', from: 18.8 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'trig.center', pos: [CS, CS, CS, CS, CS, CA, CA, CA, CA, CA, CN, CN, CN, CN, CN], look: [LS, LS, LS, LS, LS, LA, LA, LA, LA, LA, LN, LN, LN, LN, LN], fov: 48,
          portrait: { pos: [PS, PS, PS, PS, PS, PA, PA, PA, PA, PA, PN, PN, PN, PN, PN], look: [LS, LS, LS, LS, LS, LA, LA, LA, LA, LA, LN, LN, LN, LN, LN], fov: 62 } },
        env: TRIG,
        actors: only(['trig', 'dustT'], { trig: {
          toxin: { keys: [[0, 1], [4.8, 0.2]] }, storm: { keys: [[0, 1], [5.9, 0.25]] }, abx: { keys: [[0.6, 0], [1.6, 1], [5.9, 1], [6.8, 0]] }, kill: { keys: [[2.1, 0], [5.9, 1]] },
          allergen: 1, degran: 1, stab: { keys: [[8.6, 0], [10.1, 1]] }, bronch: { keys: [[0, 0.8], [9.4, 0.8], [11.6, 0.05]] }, epi: { keys: [[7.7, 0], [8.5, 1], [13.1, 1], [13.8, 0]] },
          signal: 1, cut: 1, vagal: { keys: [[0, 1], [17.4, 1], [19, 0.25]] }, vtone: { keys: [[18.4, 0], [21.5, 0.85]] } } }),
        vitals: { hr: { keys: [[0, 110], [24, 104]] }, sbp: { keys: [[0, 104], [24, 106]] }, dbp: { keys: [[0, 60], [24, 62]] }, svr: { keys: [[0, 860], [24, 880]] }, temp: { keys: [[0, 39.2], [24, 38.6]] }, lac: { keys: [[0, 4.6], [24, 3.8]] } }
      },
      {
        id: 'recover', title: 'Recovery', duration: 11, cut: true, still: 9,
        narration: [
          { at: 0.3, text: 'Goals: a MAP of sixty-five or higher, urine output back, and a lactate that clears.' },
          { at: 6.8, text: 'Oxygen reaches the cells again, and lactate falls.' }
        ],
        caption: [
          { at: 0, text: 'Targets: *MAP ≥ 65* · urine ≥ 0.5 mL/kg/h' },
          { at: 6.8, text: 'O₂ back to the cells → *lactate clears*' }
        ],
        chips: [
          { text: 'MAP ≥ 65 · lactate ↓', tone: 'good', at: 1.4, help: 'Resuscitation end points: MAP ≥ 65 mmHg, urine output ≥ 0.5 mL/kg/h, better mentation and capillary refill, falling lactate. Then de-escalate: narrow antibiotics to culture results, wean vasopressors, avoid fluid overload.' }
        ],
        labels: [
          { at: 'micro.cell', text: 'Cells recover', tone: 'good', from: 6.8 }
        ],
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'micro.center', pos: [[3, 3, 18], [-1, 2.4, 16]], look: [[0.4, 0.3, 0], [-0.2, 0.2, 0]], fov: 52,
          portrait: { pos: [[2, 3, 32], [-1, 2.4, 29]], look: [[0.3, 0.3, 0], [-0.2, 0.2, 0]], fov: 64 } },
        env: ext(MICRO, { bg: '#0a050a' }),
        actors: only(['micro', 'dustM'], { micro: { flow: 1, clot: { keys: [[0, 1], [9, 0.35]] }, shunt: { keys: [[0, 1], [6, 0.1]] }, o2: { keys: [[0, 0.15], [7, 1]] }, starve: { keys: [[0, 1], [9.5, 0]] }, lac: { keys: [[0, 1], [9, 0]] } } }),
        vitals: { hr: { keys: [[0, 104], [11, 96]] }, sbp: { keys: [[0, 106], [11, 110]] }, dbp: { keys: [[0, 62], [11, 64]] }, svr: { keys: [[0, 880], [11, 920]] }, temp: { keys: [[0, 38.6], [11, 38.2]] }, lac: { keys: [[0, 3.8], [11, 1.9]] } }
      },
      {
        id: 'end', title: 'Takeaways', duration: 9, cut: true, hold: true,
        narration: 'Distributive shock: the pipes open wide. Fill the tank, tighten the pipes, and treat the cause.',
        hudShow: ['hr', 'bp', 'map', 'svr', 'temp', 'lac'],
        camera: { relativeTo: 'art.center', orbit: { radius: 17, from: -0.35, speed: 0.05, height: 3.4 }, look: [[0, 0.4, 0]], fov: 52 },
        env: ext(VES, { bloom: 0.7 }),
        actors: only(['art', 'dustV'], { art: { tone: 0.9, flow: 1, density: 1, leak: 0, edema: 0.2, fluid: 0.4, ne: 0.5, lock: 0.8, symp: 0, bagF: 0, bagN: 0 } }),
        vitals: { hr: 96, sbp: 110, dbp: 64, svr: 920, temp: 38.2, lac: 1.9 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Pipes open wide:* vasodilation → *SVR ↓*, blood pools, capillary leak (relative hypovolemia). CVP/PAWP low; CO high early (*warm shock*).',
            '*Three triggers:* sepsis (cytokines, microclots, *lactate ↑*), anaphylaxis (histamine, bronchospasm), neurogenic (cord injury T6 or above: *bradycardia*, warm dry skin).',
            '*Fix it:* fluids (30 mL/kg in sepsis), *norepinephrine* to MAP ≥ 65, antibiotics within 1 h + source control; anaphylaxis: *IM epinephrine*.'
          ],
          links: [{ text: 'Explore the causes →', href: 'distributive.html#causes', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.distributive = data;
})();
