/*
 * Heart failure: "Why the lungs flood" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; HF actors in assets/cardio/journey-actors-cardio.js).
 * Teaching values only, illustrative, not to scale.
 * Sources: Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure.
 * Circulation. 2022;145(18):e895-e1032. Maddox TM, Januzzi JL Jr, Allen LA, et al. 2024 ACC Expert Consensus Decision
 * Pathway for Treatment of Heart Failure With Reduced Ejection Fraction. J Am Coll Cardiol. 2024;83(15):1444-1488.
 * Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. Elsevier; 2023.
 * Perpetua EM, Keegan P. Cardiac Nursing. 7th ed. Lippincott Williams & Wilkins; 2021.
 */
(function () {
  'use strict';

  // look presets
  var OUT = { bg: '#070206', fogColor: '#080208', fog: 0.012, head: 0, key: 1.5, rim: 3.4, hemi: 0.32, bloom: 0.7, bloomThreshold: 0.6, exposure: 1.05, alarm: 0, flash: 0 };
  var IN = { bg: '#1a0206', fogColor: '#240309', fog: 0.045, head: 1.6, key: 0.35, rim: 0.3, hemi: 0.24, bloom: 0.6, bloomThreshold: 0.62, exposure: 1.0, alarm: 0, flash: 0 };
  var LUNG = { bg: '#0a0610', fogColor: '#0c0612', fog: 0.014, head: 0.4, key: 1.6, rim: 2.6, hemi: 0.4, bloom: 0.75, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.008, head: 0.3, key: 1.5, rim: 2.2, hemi: 0.35, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var NEPH = { bg: '#0a0406', fogColor: '#0b0507', fog: 0.008, head: 0.5, key: 1.6, rim: 2.2, hemi: 0.42, bloom: 0.7, bloomThreshold: 0.6, exposure: 1.0, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  // which actors are visible in each place
  var ALL = ['lv', 'pulm', 'dustP', 'alv', 'dustA', 'body', 'bheart', 'heart', 'dustH', 'neph'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };

  var data = {
    id: 'hf',
    title: 'Heart failure: why the lungs flood',
    kicker: 'Heart failure',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1.5,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/hf/', ext: 'mp3' }
    },

    actors: {
      lv: { type: 'lvChamber', position: [0, 0, 0], efPos: [-0.6, -3.6, -1.6] },
      pulm: { type: 'pulmCircuit', position: [400, 0, 0] },
      dustP: { type: 'dust', position: [400, 0, 0], size: 40, count: 170, color: '#ff8a9a', seed: 6 },
      alv: { type: 'alveoli', position: [-400, 0, 0] },
      dustA: { type: 'dust', position: [-400, 0, 0], size: 34, count: 150, color: '#9ac8ff', seed: 7 },
      body: { type: 'hfBody', position: [0, 0, 400], heartAt: [0.25, 3.55, 0.3] },
      bheart: { type: 'hfHeart', position: [0.25, 3.3, 400.3], scale: 0.45 },
      heart: { type: 'hfHeart', position: [0, -2, -400], scale: 3 },
      dustH: { type: 'dust', position: [0, 0, -400], size: 40, count: 200, color: '#ff7a8a', seed: 5 },
      neph: { type: 'nephron', position: [0, 400, 0] }
    },

    env: OUT,

    hud: {
      title: 'Monitor',
      ecgHeight: 30,
      init: { hr: 112, sbp: 138, dbp: 86, spo2: 90, rr: 28, pawp: 14, bnp: 380, uo: 25 },
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. Sinus tachycardia is a compensatory response to low stroke volume (sympathetic drive); it shortens filling time and raises myocardial O₂ demand.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff5a6a', help: 'Arterial pressure. In acute decompensated HF, BP is often normal or high (vasoconstriction, “warm and wet”); SBP < 90 with cool skin suggests low output (“cold”), even cardiogenic shock.' },
        { key: 'spo2', label: 'SpO₂', unit: '%', color: '#6cc8ff', hot: [90, null], help: 'Pulmonary edema thickens the alveolar–capillary membrane and floods alveoli: hypoxemia. Give O₂ for SpO₂ < 90 %; CPAP/BiPAP if in respiratory distress.' },
        { key: 'rr', label: 'RR', unit: '/min', color: '#ffd166', hot: [null, 24], help: 'Tachypnea from stiff, wet lungs and hypoxemia. Orthopnea: worse lying flat (more venous return to the lungs).' },
        { key: 'pawp', label: 'PAWP', unit: 'mmHg', color: '#ffa94d', hot: [null, 18], meter: { min: 0, max: 40, mark: 18 }, help: 'Pulmonary artery wedge pressure ≈ left atrial / LV filling pressure. Normal about 8–12 mmHg. > 18 mmHg: pulmonary congestion (“wet”). The tick marks 18.' },
        { key: 'bnp', label: 'BNP', unit: 'pg/mL', color: '#c8ff4a', hot: [null, 100], meter: { min: 10, max: 5000, log: true, mark: 100 }, help: 'B-type natriuretic peptide (log scale; tick = 100 pg/mL). Released by stretched ventricular walls. Acute dyspnea: BNP < 100 pg/mL makes HF unlikely; higher values support HF and predict risk.' },
        { key: 'uo', label: 'UO', unit: 'mL/h', color: '#ffe680', hot: [30, null], meter: { min: 0, max: 300, mark: 30 }, help: 'Urine output after an IV loop diuretic. Expect a brisk response within hours; track strict I&O and daily weight (1 kg ≈ 1 L of fluid). Low output: report.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Follow the backup', duration: 12.5, still: 8,
        narration: 'Can’t breathe lying flat? Follow the backup. We are inside a weak, dilated left ventricle. Each feeble beat pushes out only a small fraction of its blood.',
        caption: [
          { at: 0, text: 'Can’t breathe lying flat? *Follow the backup.*' },
          { at: 4.2, text: 'Inside a *dilated, weak* left ventricle: low ejection fraction.' }
        ],
        chips: [
          { text: 'HFrEF: LVEF ≤ 40 %', tone: 'bad', at: 5, help: '2022 AHA/ACC/HFSA classification by LVEF: HFrEF ≤ 40 %; HF with mildly reduced EF (HFmrEF) 41–49 %; HFpEF ≥ 50 %; HF with improved EF (HFimpEF): previously ≤ 40 %, now > 40 %.' },
          { text: 'Orthopnea · PND · S3', tone: 'warn', at: 7.5, help: 'Left-sided congestion: dyspnea, orthopnea, paroxysmal nocturnal dyspnea, crackles, S3 gallop, tachypnea. Position upright (high Fowler’s, legs down) to reduce venous return to the lungs.' }
        ],
        labels: [
          { at: 'lv.wall', text: 'Dilated, thin wall', tone: 'warn', from: 4.5 },
          { at: 'lv.mitral', text: 'Mitral valve', tone: 'info', from: 1.5, to: 4.4 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr', 'bnp'],
        camera: { relativeTo: 'lv.center', pos: [[2.2, 0.6, 4.6], [1.4, 1.4, 3.8]], look: [[-1.2, 4.6, -0.2], [-1.0, -4.6, -1.8]], fov: 64,
          portrait: { pos: [[2.4, 0.4, 4.9], [1.7, 1.2, 4.3]], fov: 78 } },
        env: IN,
        actors: only(['lv'], { lv: { amp: 0.26, dilate: 1, eject: 0.16, swirl: 0.55, ef: 25, efShow: { keys: [[0, 0], [5.6, 0], [6.8, 1]] } } }),
        vitals: { hr: 112, sbp: 138, dbp: 86, spo2: 90, rr: 28, bnp: 380, pawp: 14 }
      },
      {
        id: 'backup', title: 'Backward flow', duration: 15.5, cut: true,
        narration: [
          { at: 0.3, text: 'Blood the ventricle can’t eject backs up: into the left atrium, through the pulmonary veins, and into the lung capillaries.' },
          { at: 8.6, text: 'The pressure climbs. A wedge pressure above eighteen means the lungs are congested.' }
        ],
        caption: [
          { at: 0, text: 'Backup: *left atrium → pulmonary veins → lung capillaries.*' },
          { at: 8.6, text: 'Pressure climbs: *PAWP > 18 mmHg* = congested lungs.' }
        ],
        chips: [
          { text: 'PAWP > 18 = wet', tone: 'bad', at: 9.4, help: 'PAWP (wedge) reflects left atrial and LV end-diastolic pressure; normal about 8–12 mmHg. > 18 mmHg: pulmonary congestion. With a cardiac index < 2.2 L/min/m² the patient is also “cold” (Forrester / hemodynamic profiles).' },
          { text: 'Left-sided: lungs', tone: 'warn', at: 4, help: 'Left ventricular failure backs up into the lungs: dyspnea, orthopnea, crackles, pink frothy sputum, hypoxemia. Right ventricular failure backs up into the body: JVD, hepatomegaly, edema.' }
        ],
        labels: [
          { at: 'pulm.lv', text: 'Weak LV', tone: 'bad', from: 0.8, to: 4 },
          { at: 'pulm.la', text: 'Left atrium', tone: 'warn', from: 3.8 },
          { at: 'pulm.vein', text: 'Pulmonary veins', tone: 'info', from: 5.6 },
          { at: 'pulm.cap', text: 'Lung capillaries', tone: 'bad', from: 7.2 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'pawp', 'bnp'],
        camera: { relativeTo: 'pulm.center', pos: [[0.5, -1.2, 21], [3.5, 1.2, 17], [10.5, 6.5, 11]], look: [[0, -1.5, 0], [3, 1.2, 0], [11.5, 5.6, 0]], fov: 48,
          portrait: { pos: [[0.5, -1.5, 34], [4, 1.5, 27], [11, 7, 17]], look: [[0, -1.5, 0], [3.4, 1.4, 0], [11.8, 5.8, 0]] } },
        env: LUNG,
        actors: only(['pulm', 'dustP'], { pulm: { amp: 0.3, flow: 1, press: { keys: [[0, 0.05], [4, 0.3], [9, 0.75], [14, 1]] }, leak: { keys: [[12, 0], [15, 0.35]] } } }),
        vitals: { pawp: { keys: [[0, 14], [5, 18], [10, 26], [14.5, 28]] }, spo2: [90, 89, 88], hr: [112, 114], rr: [28, 29], bnp: [380, 420] }
      },
      {
        id: 'alveoli', title: 'The lungs flood', duration: 14.5, cut: true,
        narration: [
          { at: 0.3, text: 'High capillary pressure pushes fluid out: first into the interstitium, then into the alveoli.' },
          { at: 7.2, text: 'You hear crackles. Oxygen can’t cross the wet membrane, and the saturation falls.' }
        ],
        caption: [
          { at: 0, text: 'Fluid leaks: *interstitium → alveoli.*' },
          { at: 7.2, text: '*Crackles.* O₂ can’t cross the wet membrane: SpO₂ falls.' }
        ],
        chips: [
          { text: 'Crackles · pink frothy sputum', tone: 'bad', at: 7.6, help: 'Interstitial edema: crackles, tachypnea; chest x-ray Kerley B lines, cephalization. Alveolar flooding (acute pulmonary edema): pink frothy sputum, severe hypoxemia, “bat-wing” infiltrates.' },
          { text: 'Upright · O₂ · CPAP/BiPAP', tone: 'good', at: 10.5, help: 'Sit the patient upright; give O₂ to keep SpO₂ ≥ 90 %. Noninvasive positive pressure (CPAP/BiPAP) recruits alveoli, reduces work of breathing and lowers preload and afterload; intubate if it fails.' }
        ],
        labels: [
          { at: 'alv.interst', text: 'Interstitial fluid', tone: 'info', from: 2.6 },
          { at: 'alv.fluid', text: 'Alveolar flooding', tone: 'bad', from: 6.4 },
          { at: 'alv.o2', text: 'O₂ blocked', tone: 'warn', from: 10 }
        ],
        hudShow: ['hr', 'spo2', 'rr', 'pawp', 'bnp'],
        camera: { relativeTo: 'alv.center', pos: [[1.5, 2.6, 15.5], [3.2, 2.2, 12.5]], look: [[0, 0.4, 0], [0.2, 0.2, 0]], fov: 46 },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { press: 1, flow: 0.6, leak: { keys: [[0, 0.3], [1.2, 1], [13, 0.8]] }, interst: { keys: [[0.6, 0], [5, 1]] }, flood: { keys: [[4.8, 0], [13.5, 0.78]] }, o2: { keys: [[0, 1], [7, 0.9], [12.5, 0.18]] }, crackle: { keys: [[6.8, 0], [8.4, 1]] } } }),
        vitals: { spo2: { keys: [[0, 88], [7, 87], [13, 84]] }, rr: [29, 31, 32], pawp: [28, 29, 30], hr: [114, 116], bnp: [420, 450] }
      },
      {
        id: 'fightback', title: 'The body fights back', duration: 18, cut: true,
        narration: [
          { at: 0.3, text: 'The body senses low output and fights back the wrong way. Sympathetic nerves, the renin, angiotensin, aldosterone system, and A-D-H squeeze the arteries and hold on to salt and water.' },
          { at: 13.9, text: 'More volume, more afterload: a vicious cycle.' }
        ],
        caption: [
          { at: 0, text: 'Low output sensed: *SNS + RAAS + ADH* switch on.' },
          { at: 9.8, text: 'Arteries *squeeze* (afterload ↑); kidneys *keep Na + water* (volume ↑).' },
          { at: 13.9, text: 'More volume, more afterload: *a vicious cycle.*' }
        ],
        chips: [
          { text: 'SNS · RAAS · ADH', tone: 'warn', at: 6, help: 'Low cardiac output is sensed by baroreceptors and the kidneys. Norepinephrine raises HR and constricts vessels; renin → angiotensin II (vasoconstriction) → aldosterone (Na⁺ and water retention, K⁺ loss); ADH retains free water. Short-term rescue, long-term harm: remodeling.' },
          { text: 'Na⁺ ↓ (dilutional) = bad sign', tone: 'info', at: 11.2, help: 'ADH-driven water retention causes dilutional hyponatremia, a marker of advanced HF and poor prognosis. Typical orders: fluid and sodium restriction per provider, daily weights, I&O.' },
          { text: 'Afterload ↑ → EF ↓', tone: 'bad', at: 14.3, help: 'A failing LV is very sensitive to afterload: vasoconstriction lowers stroke volume further, which triggers more neurohormones. GDMT (ARNI/ACEi/ARB, beta-blocker, MRA) breaks this cycle.' }
        ],
        labels: [
          { at: 'body.spine', text: 'SNS: norepinephrine', tone: 'warn', from: 5.2, to: 7.8 },
          { at: 'body.kidney', text: 'RAAS: angiotensin II, aldosterone', tone: 'warn', from: 7.6, to: 10.6 },
          { at: 'body.brain', text: 'ADH', tone: 'info', from: 9.2, to: 13.6 },
          { at: 'body.artery', text: 'Vasoconstriction', tone: 'bad', from: 10.6, to: 13.6 },
          { at: 'body.cycle', text: 'Vicious cycle', tone: 'bad', from: 14.2 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr', 'bnp'],
        camera: { relativeTo: 'body.center', pos: [[2.2, 0.9, 11.5], [-1.4, 0.5, 10.2], [0.2, 0.5, 11.4]], look: [[0, -0.9, 0], [0, -1.1, 0], [0, -1.0, 0]], fov: 46,
          portrait: { pos: [[3.34, 3.84, 17.5], [-2.13, 3.33, 15.5], [0.3, 3.28, 17.3]], look: [[0, 1.1, 0], [0, 0.9, 0], [0, 1.0, 0]], fov: 60 } },
        env: BODY,
        actors: only(['body', 'bheart'], {
          body: { holo: 1, wet: 0.6, venous: 1, jvd: 0.15, liver: 0, edema: 0, venodil: 0, nitro: 0, sns: { keys: [[4.8, 0], [6.2, 1]] }, raas: { keys: [[6.6, 0], [8.2, 1]] }, adh: { keys: [[8.8, 0], [10, 1]] }, kidney: { keys: [[6.6, 0], [8.2, 1]] }, constrict: { keys: [[9.8, 0], [12.5, 1]] }, retain: { keys: [[11, 0], [13.5, 1]] }, cycle: { keys: [[13.8, 0], [15.2, 1]] } },
          bheart: { dilate: 1, amp: 0.4, glow: 1.1, stretch: 0.3, rv: 0, bnp: 0, shield: 0, p1: 0, p2: 0, p3: 0, p4: 0, attack: 0 }
        }),
        vitals: { hr: { keys: [[0, 116], [6, 118], [14, 120]] }, sbp: { keys: [[0, 138], [9.8, 140], [14, 154]] }, dbp: { keys: [[0, 86], [9.8, 88], [14, 96]] }, spo2: 86, rr: 30, bnp: [450, 520, 600] }
      },
      {
        id: 'right', title: 'The right side backs up', duration: 14.5, cut: true,
        narration: 'The backup doesn’t stop at the lungs. The right ventricle strains, and blood backs up into the venae cavae: distended neck veins, a congested liver, and swollen legs.',
        caption: [
          { at: 0, text: 'The *right ventricle strains* against the high lung pressure.' },
          { at: 8.2, text: 'Backup into the venae cavae: *JVD, congested liver, leg edema.*' }
        ],
        chips: [
          { text: 'Left HF: #1 cause of right HF', tone: 'info', at: 4.5, help: 'Chronic pulmonary venous hypertension from left-sided failure raises pulmonary artery pressure and the RV fails against it. Isolated right HF: RV infarct, pulmonary hypertension, PE, cor pulmonale.' },
          { text: 'JVD · hepatomegaly · edema', tone: 'warn', at: 10, help: 'Right-sided signs: JVD (check at 45°), positive hepatojugular reflux, hepatomegaly and RUQ tenderness, ascites, anorexia, dependent pitting edema, weight gain, high CVP/RAP.' },
          { text: 'Daily weight', tone: 'good', at: 12.2, help: 'Same time, same scale, same clothing, after voiding. A gain of about 1 kg (2–3 lb) in a day or 2 kg (5 lb) in a week means fluid retention: report it.' }
        ],
        labels: [
          { at: 'bheart.rv', text: 'RV strain', tone: 'warn', from: 3.2, to: 8.2 },
          { at: 'body.jvd', text: 'JVD', tone: 'bad', from: 8.8 },
          { at: 'body.liver', text: 'Congested liver', tone: 'bad', from: 10.1 },
          { at: 'body.legs', text: 'Pitting edema', tone: 'bad', from: 11.3 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'rr', 'bnp'],
        camera: { relativeTo: 'body.center', pos: [[1.6, 1.5, 6.4], [1.5, 1.6, 7.6], [1.4, 1.0, 11.5], [0.9, -3.5, 17], [0.4, -3.5, 32]], look: [[0.25, 0.3, 0], [0.2, 0.6, 0], [0, -0.6, 0], [0, -6.2, 0], [0, -7.4, 0]], fov: 48,
          portrait: { pos: [[2.3, 2.12, 9.73], [2.18, 2.12, 11.55], [2.13, 1.83, 17.48], [1.37, -1.8, 24], [0.5, -1.8, 30]], look: [[0.25, 0.3, 0], [0.2, 0.6, 0], [0, -0.6, 0], [0, -5.6, 0], [0, -7.3, 0]], fov: 62 } },
        env: BODY,
        actors: only(['body', 'bheart'], {
          body: { sns: 0.25, raas: 0.25, adh: 0.2, kidney: 0.3, constrict: 0.6, retain: 0.4, cycle: 0, jvd: { keys: [[8.2, 0.15], [10, 1]] }, liver: { keys: [[9.6, 0], [11.4, 1]] }, edema: { keys: [[10.8, 0], [13, 1]] }, wet: 0.7 },
          bheart: { rv: { keys: [[2.5, 0], [4.8, 1]] }, dilate: 1, amp: 0.4, stretch: 0.3 }
        }),
        vitals: { hr: 118, sbp: 150, dbp: 94, spo2: 85, rr: 30, bnp: [600, 650] }
      },
      {
        id: 'bnp', title: 'BNP: the stretch signal', duration: 11, cut: true,
        narration: 'Stretched ventricular walls release B-type natriuretic peptide, or B-N-P. The more the heart is stretched, the higher it climbs.',
        caption: [
          { at: 0, text: 'Stretched ventricles release *BNP*.' },
          { at: 5.3, text: 'More stretch → *higher BNP*.' }
        ],
        chips: [
          { text: 'BNP < 100 pg/mL: HF unlikely', tone: 'info', at: 3.5, help: 'Acute dyspnea: BNP < 100 pg/mL (NT-proBNP < 300 pg/mL) makes acute HF unlikely; higher values support the diagnosis and track risk. Also raised by kidney disease, older age, AF, PE; lower with obesity.' },
          { text: 'On ARNI: follow NT-proBNP', tone: 'warn', at: 7, help: 'Sacubitril (the neprilysin inhibitor in sacubitril/valsartan) slows BNP breakdown, so BNP rises on therapy. NT-proBNP is not a neprilysin substrate: use it to follow patients on an ARNI.' }
        ],
        labels: [
          { at: 'heart.wall', text: 'Stretched wall', tone: 'warn', from: 1 },
          { at: 'heart.lv', text: 'BNP → blood', tone: 'good', from: 4 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'bnp'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 17, from: 0.55, to: 0.05, height: [3.2, 2.0] }, look: [[0.4, -2.6, 0]], fov: 44 },
        env: OUT,
        actors: only(['heart', 'dustH'], { heart: { dilate: 1, amp: 0.35, glow: 1, rv: 0.5, stretch: { keys: [[0.5, 0], [3, 1]] }, bnp: { keys: [[1.8, 0], [4, 1]] }, shield: 0, p1: 0, p2: 0, p3: 0, p4: 0, attack: 0 } }),
        vitals: { bnp: { keys: [[0, 650], [3, 720], [10.5, 1450]] }, hr: 118, sbp: 150, dbp: 94, spo2: 85, rr: 30 }
      },
      {
        id: 'diuretic', title: 'Rescue: loop diuretic', duration: 14, cut: true,
        narration: [
          { at: 0.3, text: 'Rescue starts in the kidney. An I-V loop diuretic, like furosemide, blocks salt reabsorption in the loop of Henle.' },
          { at: 8.4, text: 'Water follows the salt out, and urine output rises.' }
        ],
        caption: [
          { at: 0, text: 'IV *loop diuretic* (furosemide) → loop of Henle.' },
          { at: 4.6, text: 'Blocks the *Na⁺-K⁺-2Cl⁻ cotransporter* in the thick ascending limb.' },
          { at: 8.4, text: 'Water follows the salt: *urine output ↑*.' }
        ],
        chips: [
          { text: 'IV dose ≥ home oral dose', tone: 'good', at: 2.5, help: '2022 AHA/ACC/HFSA: for congestion, give IV loop diuretics promptly; the initial IV dose should equal or exceed the home oral dose. Furosemide, bumetanide, torsemide. Reassess urine output and symptoms within hours.' },
          { text: 'Watch K⁺, Mg²⁺, creatinine', tone: 'warn', at: 9, help: 'Loop diuretics waste K⁺ and Mg²⁺ (arrhythmias, digoxin toxicity), can cause hypovolemia, hypotension and rising creatinine. Rapid high IV doses: ototoxicity. Strict I&O, daily weight.' }
        ],
        labels: [
          { at: 'neph.loop', text: 'Loop of Henle', tone: 'info', from: 1.2, to: 6 },
          { at: 'neph.pump', text: 'Na-K-2Cl cotransporter', tone: 'good', from: 3, to: 5.6 },
          { at: 'neph.asc', text: 'Furosemide blocks it', tone: 'bad', from: 5.8 },
          { at: 'neph.urine', text: 'Urine ↑', tone: 'good', from: 9 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'uo', 'bnp'],
        camera: { relativeTo: 'neph.center', pos: [[-1.0, -0.5, 33], [2.6, 1.5, 15], [3.2, -5.0, 17], [0.5, -1.5, 31]], look: [[0.2, -3.6, 0], [1.2, -1.2, 0], [4.0, -8.0, 0], [0.4, -3.8, 0]], fov: 48 },
        env: NEPH,
        actors: only(['neph'], { neph: { flow: 1, pump: 1, drug: { keys: [[2.2, 0], [4, 1]] }, block: { keys: [[5, 0], [8, 1]] }, grad: { keys: [[6.5, 1], [13, 0.35]] }, urine: { keys: [[7, 0.12], [12.5, 1]] } } }),
        vitals: { uo: { keys: [[0, 25], [7, 30], [13, 260]] }, hr: 116, sbp: 148, dbp: 92, spo2: 86, bnp: 1450 }
      },
      {
        id: 'unload', title: 'Rescue: unload the heart', duration: 10, cut: true,
        narration: 'Nitroglycerin dilates the veins. Less blood returns to the heart, so preload and wedge pressure fall.',
        caption: [
          { at: 0, text: '*Nitroglycerin* dilates the veins: blood pools.' },
          { at: 4.4, text: 'Less venous return: *preload ↓, PAWP ↓*.' }
        ],
        chips: [
          { text: 'Nitro: hold if SBP < 90–100', tone: 'warn', at: 3, help: 'IV nitroglycerin can relieve congestion as an adjunct to diuretics when BP is adequate. Hold for SBP < 90–100 mmHg (or per order) and if a PDE-5 inhibitor (sildenafil, tadalafil) was taken recently. Expect headache; check BP often.' },
          { text: 'Preload ↓ → PAWP ↓', tone: 'good', at: 6.5, help: 'Venodilation lowers venous return (preload), so LV filling pressure and PAWP fall, and less fluid is pushed into the lungs. Diuretics lower preload too, more slowly, by removing volume.' }
        ],
        labels: [
          { at: 'body.vein', text: 'Veins dilate', tone: 'good', from: 2 },
          { at: 'body.heart', text: 'Preload ↓', tone: 'good', from: 5 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'pawp', 'uo'],
        camera: { relativeTo: 'body.center', pos: [[0, -3.0, 28], [1.4, -2.8, 26.5]], look: [[0, -5.8, 0], [0, -5.6, 0]], fov: 48 },
        env: BODY,
        actors: only(['body', 'bheart'], {
          body: { sns: 0.15, raas: 0.15, adh: 0.1, kidney: 0.5, constrict: { keys: [[0, 0.6], [8, 0.3]] }, retain: 0, cycle: 0, venodil: { keys: [[0.8, 0], [4, 1]] }, nitro: { keys: [[0.3, 0], [2, 1], [9, 0.6]] }, jvd: { keys: [[2, 1], [8, 0.35]] }, liver: { keys: [[2, 1], [9, 0.6]] }, edema: { keys: [[2, 1], [9, 0.75]] }, wet: { keys: [[3, 0.7], [9, 0.4]] } },
          bheart: { rv: { keys: [[2, 1], [9, 0.4]] }, dilate: { keys: [[3, 1], [9, 0.8]] }, fill: { keys: [[3, 1], [9, 0.92]] }, stretch: { keys: [[3, 0.3], [9, 0.1]] } }
        }),
        vitals: { pawp: { keys: [[0, 30], [3, 28], [9, 18]] }, sbp: { keys: [[0, 148], [9, 128]] }, dbp: { keys: [[0, 92], [9, 78]] }, uo: 240, hr: [116, 110], spo2: [86, 88] }
      },
      {
        id: 'clear', title: 'The lungs clear', duration: 9, cut: true,
        narration: 'Fluid moves back out of the alveoli. Gas exchange recovers, and the saturation rises.',
        caption: [
          { at: 0, text: 'Fluid leaves the alveoli: *gas exchange recovers.*' },
          { at: 4.4, text: 'O₂ crosses again: *SpO₂ ↑, crackles ↓.*' }
        ],
        chips: [
          { text: 'Reassess: lungs, SpO₂, UO, weight', tone: 'good', at: 3, help: 'Signs that decongestion works: fewer crackles, lower RR and O₂ need, rising SpO₂, good urine output, falling weight, less orthopnea. Watch for hypotension, rising creatinine, low K⁺/Mg²⁺.' }
        ],
        labels: [
          { at: 'alv.sac', text: 'Alveoli clear', tone: 'good', from: 2 },
          { at: 'alv.o2', text: 'O₂ crosses again', tone: 'good', from: 4.6 }
        ],
        hudShow: ['hr', 'spo2', 'rr', 'pawp'],
        camera: { relativeTo: 'alv.center', pos: [[-2.5, 2.4, 13], [-0.5, 2.0, 14.5]], look: [[0, 0.5, 0], [0, 0.6, 0]], fov: 46 },
        env: LUNG,
        actors: only(['alv', 'dustA'], { alv: { press: { keys: [[0, 0.8], [6, 0.15]] }, flow: { keys: [[0, 0.6], [6, 1]] }, leak: 0, interst: { keys: [[1.5, 1], [7.5, 0.1]] }, flood: { keys: [[0, 0.78], [6.5, 0]] }, o2: { keys: [[0, 0.3], [5.5, 1]] }, crackle: { keys: [[0, 0.7], [3.5, 0]] } } }),
        vitals: { spo2: { keys: [[0, 88], [7, 95]] }, rr: { keys: [[0, 28], [8, 20]] }, pawp: { keys: [[0, 18], [8, 15]] }, hr: { keys: [[0, 110], [8, 98]] } }
      },
      {
        id: 'gdmt', title: 'GDMT: the four pillars', duration: 21, cut: true,
        narration: [
          { at: 0.3, text: 'Then protect the heart for the long run, with four pillars.' },
          { at: 4.3, text: 'An A-R-N-I, or an ACE inhibitor or A-R-B.' },
          { at: 8.3, text: 'A beta-blocker.' },
          { at: 10.1, text: 'A mineralocorticoid receptor antagonist.' },
          { at: 13.8, text: 'And an S-G-L-T-2 inhibitor.' },
          { at: 16.8, text: 'Together, they block the hormones that remodel the heart.' }
        ],
        caption: [
          { at: 0, text: 'Long term: *GDMT*, the four pillars.' },
          { at: 4.3, text: '*ARNI* (or ACEi/ARB) · *beta-blocker* · *MRA* · *SGLT2i*' },
          { at: 16.8, text: 'They *block the hormones* that remodel the heart.' }
        ],
        chips: [
          { text: 'ARNI / ACEi / ARB', tone: 'info', at: 4.5, help: 'Sacubitril/valsartan (ARNI) is preferred for HFrEF (NYHA II–III); ACE inhibitor if an ARNI is not possible, ARB if ACEi-intolerant. Never give an ARNI within 36 h of an ACE inhibitor (angioedema). Watch BP, K⁺, creatinine; ACEi cough.' },
          { text: 'Beta-blocker', tone: 'good', at: 8.4, help: 'Only carvedilol, metoprolol succinate and bisoprolol reduce mortality. Start low once euvolemic and titrate; do not start in a “cold and wet” decompensated patient. Watch HR, BP, fatigue.' },
          { text: 'MRA', tone: 'warn', at: 10.3, help: 'Spironolactone or eplerenone if eGFR > 30 mL/min/1.73 m² and K⁺ < 5.0 mEq/L. Check K⁺ and creatinine closely (hyperkalemia); spironolactone can cause gynecomastia.' },
          { text: 'SGLT2i', tone: 'bad', at: 14, help: 'Dapagliflozin or empagliflozin, with or without diabetes. Watch volume status, genital mycotic infections, and euglycemic ketoacidosis (hold when NPO / before surgery per protocol).' }
        ],
        labels: [
          { at: 'heart.p1', text: 'ARNI / ACEi / ARB', tone: 'info', from: 4.6, to: 16.8 },
          { at: 'heart.p2', text: 'Beta-blocker', tone: 'good', from: 8.5, to: 16.8 },
          { at: 'heart.p3', text: 'MRA', tone: 'warn', from: 10.4, to: 16.8 },
          { at: 'heart.p4', text: 'SGLT2i', tone: 'bad', from: 14.1, to: 16.8 },
          { at: 'heart.shield', text: 'Hormones blocked', tone: 'good', from: 17.2 }
        ],
        hudShow: ['hr', 'bp', 'spo2', 'bnp'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 23, from: -0.3, to: 0.3, height: [3.4, 2.6] }, look: [[0, -1.8, 0]], fov: 46 },
        env: ext(OUT, { bloom: 0.75 }),
        actors: only(['heart', 'dustH'], { heart: { rv: { keys: [[0, 0.5], [16, 0.1]] }, stretch: { keys: [[0, 0.8], [16, 0]] }, bnp: { keys: [[0, 0.5], [14, 0]] }, attack: { keys: [[0, 0.7], [2, 1]] }, p1: { keys: [[4.3, 0], [5.6, 1]] }, p2: { keys: [[8.3, 0], [9.4, 1]] }, p3: { keys: [[10.1, 0], [11.4, 1]] }, p4: { keys: [[13.8, 0], [15, 1]] }, shield: { keys: [[16.6, 0], [18, 1]] }, dilate: { keys: [[15, 1], [20.5, 0.45]] }, amp: { keys: [[15, 0.35], [20.5, 0.8]] } } }),
        vitals: { hr: { keys: [[0, 98], [20, 84]] }, sbp: [128, 124], dbp: [78, 76], spo2: 95, rr: 20, bnp: { keys: [[0, 1450], [20, 520]] } }
      },
      {
        id: 'end', title: 'Takeaways', duration: 8, cut: true, hold: true,
        narration: 'Remember: a weak left heart floods the lungs. Drain the fluid, unload the heart, and protect it with the four pillars.',
        hudShow: ['hr', 'bp', 'spo2', 'rr', 'bnp'],
        camera: { relativeTo: 'heart.center', orbit: { radius: 21, from: 0.3, speed: 0.1, height: 2.8 }, look: [[0.3, -1.5, 0]], fov: 44 },
        env: ext(OUT, { bloom: 0.65 }),
        actors: only(['heart', 'dustH'], { heart: { dilate: 0.45, amp: 0.8, rv: 0.1, stretch: 0, bnp: 0, attack: 0.5, p1: 1, p2: 1, p3: 1, p4: 1, shield: 0.7 } }),
        vitals: { hr: 82, sbp: 122, dbp: 74, spo2: 95, rr: 18, bnp: 480 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Weak LV → backup into the lungs:* LA → pulmonary veins → capillaries. PAWP > 18 → crackles, orthopnea, SpO₂ ↓. Right side next: JVD, liver, edema.',
            '*Treat the wet:* upright, O₂/NIPPV, IV loop diuretic (≥ home dose), nitro if SBP allows. Track UO, daily weight, K⁺/Mg²⁺, creatinine.',
            '*Protect the heart:* GDMT 4 pillars: ARNI (ACEi/ARB), beta-blocker, MRA, SGLT2i. BNP tracks the stretch.'
          ],
          links: [{ text: 'Explore warm/cold, wet/dry →', href: 'heart-failure.html#profiles', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.hf = data;
})();
