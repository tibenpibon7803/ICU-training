/*
 * Acute GI hemorrhage: "The hidden bleed" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; actors in assets/gi/journey-actors-gib.js).
 * Teaching pictures, not to scale. Same two fictional patients and the same numbers as the lesson (modules/gastrointestinal/gi-hemorrhage.html,
 * table in assets/gi/gib-data.js):
 *   Mr. U, 68 (he / him), 80 kg: stomach ulcer; naproxen + apixaban + metoprolol.
 *     arrival HR 88, BP 96/58, Hgb 11.8, urine 24 mL/h.  worst HR 94, BP 78/44, Hgb 6.9, urine 8.  after the clip HR 74, BP 118/70, Hgb 8.6, urine 52.
 *   Ms. V, 54 (she / her), 62 kg: cirrhosis, bleeding varices.
 *     arrival HR 122, BP 84/48, Hgb 8.1, urine 14.  worst Hgb 6.6.  after banding HR 92, BP 106/62, Hgb 7.6, urine 40.
 *   Mr. U before the bleed: HR 70, BP 132/78 (drawn, to show the start). Values between the points above are drawn, not measured.
 * Narration spelling: "oc-treeo-tide", "varriseez" and "nuh-proxen" are written the way the synthetic voice has to say them; captions
 * use the real spelling.
 * Sources (also in the lesson): de Franchis 2022 (Baveno VII), Laine 2021 (ACG ulcer bleeding), Orpen-Palmer 2022 (review).
 */
(function () {
  'use strict';

  var BODY = { bg: '#02060d', fogColor: '#02070f', fog: 0.007, head: 0.35, key: 1.7, rim: 2.2, hemi: 0.5, bloom: 0.5, bloomThreshold: 0.7, exposure: 1.05, alarm: 0, flash: 0 };
  var WALL = { bg: '#12060a', fogColor: '#12060a', fog: 0.010, head: 0.5, key: 1.8, rim: 1.2, hemi: 0.7, bloom: 0.35, bloomThreshold: 0.8, exposure: 1.0, alarm: 0, flash: 0 };
  var GUT = { bg: '#070814', fogColor: '#070814', fog: 0.008, head: 0.5, key: 1.8, rim: 1.6, hemi: 0.65, bloom: 0.4, bloomThreshold: 0.75, exposure: 1.0, alarm: 0, flash: 0 };
  var ALL = ['body', 'dustB', 'wall', 'dustW', 'gut', 'bags', 'dustG'];
  // every actor on / off for this scene, so any scene can be entered directly
  var only = function (set) {
    var o = {}; ALL.forEach(function (n) { o[n] = Object.assign({ on: set[n] ? 1 : 0 }, set[n] === 1 ? {} : set[n]); });
    return o;
  };
  var B = function (o) { return Object.assign({ blood: 0, black: 0, venous: 0.8, constrict: 0, sns: 0 }, o); };
  var W = function (o) { return Object.assign({ mucus: 1, gap: 0, acid: 0, pill: 0, ulcer: 0, jet: 0, clot: 0, scope: 0, clip: 0, flow: 5 }, o); };
  var G = function (o) { return Object.assign({ blood: 0, black: 0, stiff: 0, back: 0, varix: 0, burst: 0, scope: 0, band: 0, oct: 0 }, o); };
  var U0 = { hr: 70, sbp: 132, dbp: 78, hgb: 13.6, uo: 55 }, U1 = { hr: 88, sbp: 96, dbp: 58, hgb: 11.8, uo: 24 }, U3 = { hr: 74, sbp: 118, dbp: 70, hgb: 8.6, uo: 52 };
  var V1 = { hr: 122, sbp: 84, dbp: 48, hgb: 8.1, uo: 14 };
  var CB = { relativeTo: 'body.center', pos: [[-1.5, 0.6, 21], [-0.4, 0.2, 18]], look: [[0.3, -0.7, 0], [0.4, -0.9, 0]], fov: 46,
    portrait: { pos: [[-0.6, 0.6, 25], [-0.3, 0.2, 21.5]], look: [[0, -1.0, 0], [0.1, -1.2, 0]], fov: 50 } };
  var CW = { relativeTo: 'wall.center', pos: [[-2, 3.0, 17.5], [0.4, 2.6, 16]], look: [[0, -0.6, 0], [0, -0.7, 0]], fov: 46,
    portrait: { pos: [[-1, 3.2, 20], [0.2, 2.8, 18.5]], look: [[0, -1.0, 0], [0, -1.1, 0]], fov: 50 } };
  var CG = { relativeTo: 'gut.center', pos: [[-1.5, 1, 26], [0.2, 0.4, 24.5]], look: [[-0.6, -0.6, 0], [-0.6, -0.8, 0]], fov: 46,
    portrait: { pos: [[-1, 1, 33], [-0.4, 0.4, 31.5]], look: [[-0.7, -1.6, 0], [-0.7, -1.8, 0]], fov: 50 } };

  var data = {
    id: 'gib',
    title: 'The hidden bleed',
    kicker: 'Acute GI hemorrhage',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 1,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/gib/', ext: 'mp3' }
    },

    actors: {
      body: { type: 'gibBody', position: [0, 0, 0] },
      dustB: { type: 'dust', position: [0, 0, 0], size: 40, count: 140, color: '#9ab8ff', seed: 5 },
      wall: { type: 'gibWall', position: [300, 0, 0] },
      dustW: { type: 'dust', position: [300, 3, 0], size: 36, count: 70, color: '#ffd0c0', seed: 7 },
      gut: { type: 'gibTract', position: [600, 0, 0] },
      bags: { type: 'gibBags', position: [600, 0, 0] },
      dustG: { type: 'dust', position: [600, 0, 0], size: 40, count: 110, color: '#b0b8ff', seed: 9 }
    },

    env: BODY,

    hud: {
      title: 'Monitor + labs',
      ecgHeight: 26,
      init: U1,
      fields: [
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 100], help: 'Heart rate. It usually climbs as blood is lost. A beta-blocker can hold it down and hide the loss.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', color: '#ff6a6a', calc: 'bp', help: 'Blood pressure. It can stay close to normal for a long time, then drop fast. It is a late sign.' },
        { key: 'hgb', label: 'Hgb', unit: 'g/dL', color: '#ffb0a0', digits: 1, hot: [7, null], help: 'Hemoglobin. Red cells and plasma are lost together, so the first value can look fine. It drops after hours, or after fluids. Repeat it as ordered.' },
        { key: 'uo', label: 'Urine', unit: 'mL/h', color: '#ffe08a', hot: [30, null], help: 'Urine output: a cheap, honest sign of blood flow to the kidneys.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'Where is the blood?', duration: 10, still: 9, narration: 'This man is weak and dizzy, and his stool is black. Nobody has seen a drop of red blood. So where is it going?',
        caption: [
          { at: 0, text: 'Mr. U, 68: *weak, dizzy*, and his stool is *black*.' },
          { at: 4.6, text: 'Nobody has seen a drop of *red blood*.' },
          { at: 7.8, text: 'So *where is it going?*' }
        ],
        labels: [
          { at: 'body.stomach', text: 'Bleeding inside', tone: 'bad', from: 5 },
          { at: 'body.bowel', text: 'Black stool', tone: 'warn', from: 2.4 }
        ],
        hudShow: ['hr', 'bp'],
        camera: CB, env: BODY,
        actors: only({ body: B({ black: { keys: [[1, 0], [5, 1]] }, blood: { keys: [[4.4, 0], [8, 0.75]] } }), dustB: 1 }),
        vitals: U1
      },
      {
        id: 'mucus', title: 'The shield', duration: 10.2, cut: true, narration: 'The stomach makes strong acid. A thick layer of mucus coats the wall, and keeps the acid away. That mucus is the shield.',
        caption: [
          { at: 0, text: 'The stomach makes *strong acid*.' },
          { at: 3.0, text: 'A thick layer of *mucus* coats the wall.' },
          { at: 7.4, text: 'That mucus is *the shield*.' }
        ],
        labels: [
          { at: 'wall.acid', text: 'Acid (H⁺)', tone: 'warn', from: 1 },
          { at: 'wall.gel', text: 'Mucus', tone: 'good', from: 3 },
          { at: 'wall.artery', text: 'Artery', tone: 'info', from: 5.6 }
        ],
        hudShow: ['hr', 'bp'],
        camera: CW, env: WALL,
        actors: only({ wall: W({ acid: { keys: [[0.2, 0.2], [2, 1]] } }), dustW: 1 }),
        vitals: U0
      },
      {
        id: 'ulcer', title: 'A hole in the shield', duration: 13.4, cut: true, still: 12.6, narration: 'He takes nuh-proxen for his knees. Pills like that weaken the shield. Acid reaches the wall, and digs a hole: an ulcer. If the hole reaches an artery, it bleeds.',
        caption: [
          { at: 0, text: 'He takes *naproxen* for his knees.' },
          { at: 3.2, text: 'NSAIDs *weaken the shield*.' },
          { at: 5.7, text: 'Acid reaches the wall and digs a hole: *an ulcer*.' },
          { at: 9.5, text: 'If the hole reaches an *artery*, it bleeds.' }
        ],
        chips: [
          { text: 'Other cause: H. pylori', tone: 'warn', at: 6.6, help: 'H. pylori is a germ that lives in the stomach and also weakens the shield. NSAIDs, aspirin and H. pylori are the usual causes of ulcers. Blood thinners do not make the hole, but they make it bleed more.' }
        ],
        labels: [
          { at: 'wall.gel', text: 'Shield is thin', tone: 'warn', from: 3.4, to: 7 },
          { at: 'wall.ulcer', text: 'Ulcer', tone: 'bad', from: 7.2, to: 10.2 },
          { at: 'wall.artery', text: 'Artery open', tone: 'bad', from: 10.4 }
        ],
        hudShow: ['hr', 'bp'],
        camera: CW, env: WALL,
        actors: only({ wall: W({ acid: 1, pill: { keys: [[0.2, 0], [2.8, 1.3], [5, 2]] }, gap: { keys: [[3.2, 0], [5.8, 1]] }, mucus: { keys: [[3.2, 1], [5.8, 0.7]] }, ulcer: { keys: [[5.8, 0], [9.8, 1]] }, jet: { keys: [[10.2, 0], [11.2, 1]] } }), dustW: 1 }),
        vitals: { hr: { keys: [[10.4, 70], [13, 78]] }, sbp: { keys: [[10.4, 132], [13, 122]] }, dbp: { keys: [[10.4, 78], [13, 74]] }, hgb: 13.6, uo: 55 }
      },
      {
        id: 'fill', title: 'Red up, black down', duration: 13.2, cut: true, still: 12.6, narration: 'Blood fills the stomach. Some may come up, bright red, or dark like coffee grounds. The rest moves down the bowel, and turns black and sticky. That is melena.',
        caption: [
          { at: 0, text: 'Blood *fills the stomach*.' },
          { at: 2.4, text: 'Up: *bright red*, or dark like *coffee grounds*.' },
          { at: 7.1, text: 'Down: it turns *black and sticky*.' },
          { at: 11.0, text: 'That is *melena*.' }
        ],
        chips: [
          { text: 'Iron is black too', tone: 'info', at: 9, help: 'Iron pills and bismuth also make stool dark. Melena is black, sticky like tar, and has a strong, foul smell.' }
        ],
        labels: [
          { at: 'gut.stomach', text: 'Blood', tone: 'bad', from: 1 },
          { at: 'gut.bowel', text: 'Melena', tone: 'warn', from: 9 }
        ],
        hudShow: ['hr', 'bp'],
        camera: CG, env: GUT,
        actors: only({ gut: G({ blood: { keys: [[0.3, 0.1], [6, 0.85]] }, black: { keys: [[5.6, 0], [11, 1]] } }), dustG: 1 }),
        vitals: { hr: { keys: [[0, 78], [12, 88]] }, sbp: { keys: [[0, 122], [12, 96]] }, dbp: { keys: [[0, 74], [12, 58]] }, hgb: { keys: [[0, 13.6], [12, 11.8]] }, uo: { keys: [[0, 55], [12, 24]] } }
      },
      {
        id: 'hide', title: 'The body hides it, then fails', duration: 19.4, cut: true, still: 18.8, narration: 'His body hides the loss. Vessels tighten, and his skin turns cool. His heart should race, but his beta blocker holds it back. His first hemoglobin looks almost fine. Then the reserve runs out. Pressure falls, and urine almost stops.',
        caption: [
          { at: 0, text: 'His body *hides the loss*: vessels tighten, skin turns *cool*.' },
          { at: 6.4, text: 'His heart should race. His *beta-blocker holds it back*.' },
          { at: 10.5, text: 'His *first hemoglobin* looks almost fine.' },
          { at: 13.9, text: 'Then the reserve *runs out*.' },
          { at: 16.1, text: '*Pressure falls. Urine almost stops.*' }
        ],
        chips: [
          { text: 'HR 88 is not calm', tone: 'bad', at: 7.6, help: 'HR ÷ systolic BP = shock index. Here 88 ÷ 96 = 0.92. Above about 0.9, look for hidden bleeding, even when the heart rate looks normal.' }
        ],
        labels: [
          { at: 'body.skin', text: 'Cool skin', tone: 'warn', from: 3.4 },
          { at: 'body.heart', text: 'Held back', tone: 'warn', from: 6.8, to: 13 },
          { at: 'body.kidney', text: 'Low urine', tone: 'bad', from: 17 }
        ],
        hudShow: ['hr', 'bp', 'hgb', 'uo'],
        camera: CB,
        env: { bg: '#0a0408', fogColor: '#0a0408', fog: 0.007, head: 0.35, key: 1.7, rim: 2.2, hemi: 0.5, bloom: 0.5, bloomThreshold: 0.7, exposure: 1.05, alarm: { keys: [[13.6, 0], [16, 0.4]] }, flash: 0 },
        actors: only({ body: B({ blood: 0.85, black: 1, constrict: { keys: [[0.6, 0], [3, 1]] }, sns: { keys: [[0.6, 0], [3, 0.9]] }, venous: { keys: [[2, 0.8], [15, 0.15]] } }), dustB: 1 }),
        vitals: { hr: { keys: [[13.9, 88], [18, 94]] }, sbp: { keys: [[13.9, 96], [18, 78]] }, dbp: { keys: [[13.9, 58], [18, 44]] }, hgb: { keys: [[13.9, 11.8], [18.6, 6.9]] }, uo: { keys: [[13.9, 24], [18, 8]] } }
      },
      {
        id: 'portal', title: 'A stiff liver backs it up', duration: 15, cut: true, still: 14.4, narration: 'Now a different patient. Her liver is scarred and stiff. Blood coming from the gut cannot get through. The pressure backs up into thin veins in the esophagus, and they swell. These are varriseez.',
        caption: [
          { at: 0, text: 'A different patient: Ms. V, 54. Her liver is *scarred and stiff*.' },
          { at: 5.1, text: 'Blood from the gut *cannot get through*.' },
          { at: 7.9, text: 'Pressure *backs up* into thin veins in the esophagus.' },
          { at: 12.4, text: 'These are *varices*.' }
        ],
        labels: [
          { at: 'gut.liver', text: 'Stiff liver', tone: 'bad', from: 2.6 },
          { at: 'gut.portal', text: 'Pressure backs up', tone: 'warn', from: 6 },
          { at: 'gut.varix', text: 'Varices', tone: 'bad', from: 11 }
        ],
        hudShow: ['hr', 'bp'],
        camera: CG, env: GUT,
        actors: only({ gut: G({ stiff: { keys: [[1.4, 0], [4.8, 1]] }, back: { keys: [[4.8, 0], [9, 1]] }, varix: { keys: [[7.9, 0.05], [12, 1]] } }), dustG: 1 }),
        vitals: { hr: 92, sbp: 106, dbp: 62, hgb: 9.8, uo: 40 }
      },
      {
        id: 'burst', title: 'One bursts', duration: 10.8, cut: true, still: 8.5, narration: 'One bursts. She vomits bright red blood, a lot of it, and she is getting drowsy. Protect her airway first, before the scope.',
        caption: [
          { at: 0, text: 'One *bursts*.' },
          { at: 2.0, text: 'She vomits *a lot of bright red blood*, and she is getting *drowsy*.' },
          { at: 6.8, text: '*Protect her airway first*, before the scope.' }
        ],
        chips: [
          { text: 'Set up now', tone: 'bad', at: 7, help: 'Head of bed up, suction on, oxygen, and call for help. Blood in the lungs is a leading danger here. A drowsy patient who is vomiting blood usually needs a breathing tube before the scope. In shock, the sedation can drop the BP: have blood and a pressor ready first.' }
        ],
        labels: [
          { at: 'gut.burst', text: 'Burst varix', tone: 'bad', from: 0.8 },
          { at: 'gut.stomach', text: 'Filling fast', tone: 'bad', from: 4.6 }
        ],
        hudShow: ['hr', 'bp', 'hgb', 'uo'],
        camera: { relativeTo: 'gut.center', pos: [[-1, 5, 20], [0.4, 4.2, 18]], look: [[0, 3.0, 0], [0.2, 2.8, 0]], fov: 46,
          portrait: { pos: [[-0.6, 4.5, 25], [0.2, 4, 23]], look: [[0, 2.0, 0], [0, 1.8, 0]], fov: 50 } },
        env: { bg: '#10050a', fogColor: '#10050a', fog: 0.008, head: 0.5, key: 1.8, rim: 1.6, hemi: 0.65, bloom: 0.4, bloomThreshold: 0.75, exposure: 1.0, alarm: 0.35, flash: 0 },
        actors: only({ gut: G({ stiff: 1, back: 1, varix: 1, burst: { keys: [[0.2, 0], [1.2, 1]] }, blood: { keys: [[1.2, 0], [9, 0.8]] } }), dustG: 1 }),
        vitals: { hr: { keys: [[0.4, 92], [6, 122]] }, sbp: { keys: [[0.4, 106], [6, 84]] }, dbp: { keys: [[0.4, 62], [6, 48]] }, hgb: { keys: [[0.4, 9.8], [8, 8.1]] }, uo: { keys: [[0.4, 40], [6, 14]] } }
      },
      {
        id: 'rescue', title: 'Lower the pressure, then band it', duration: 21, cut: true, still: 20, narration: [
          { at: 0, text: 'Give red cells, but not too many. Overfilling raises the pressure, and can start the bleeding again. Oc-treeo-tide lowers the flow to the gut.' },
          { at: 11.4, text: 'Then the scope goes in, and small rubber bands close the veins. Antibiotics matter too: they save lives here.' }
        ],
        caption: [
          { at: 0, text: 'Give *red cells*, but *not too many*.' },
          { at: 3.3, text: '*Overfilling* raises the pressure and can restart the bleed.' },
          { at: 8.0, text: '*Octreotide* lowers the flow to the gut.' },
          { at: 11.4, text: 'Then the *scope*: small *rubber bands* close the veins.' },
          { at: 16.6, text: '*Antibiotics* matter too: they save lives here.' }
        ],
        chips: [
          { text: 'Hgb goal 7 to 8', tone: 'info', at: 3.4, help: 'For varices, most guidelines aim for a hemoglobin of about 7 to 8 g/dL once she is out of shock. The goal is personal: heart disease, age, and ongoing bleeding change it. Follow the order.' }
        ],
        labels: [
          { at: 'bags.blood', text: 'Not too much', tone: 'warn', from: 0.8, to: 7 },
          { at: 'gut.portal', text: 'Less flow', tone: 'good', from: 8.6, to: 13 },
          { at: 'gut.varix', text: 'Bands', tone: 'good', from: 14 }
        ],
        hudShow: ['hr', 'bp', 'hgb', 'uo'],
        camera: { relativeTo: 'gut.center', pos: [[-0.6, 4.6, 24], [0, 4.6, 22.5]], look: [[0, 3.4, 0], [0, 3.4, 0]], fov: 46,
          portrait: { pos: [[-0.4, 4.4, 30], [0, 4.4, 28.5]], look: [[0, 2.4, 0], [0, 2.4, 0]], fov: 50 } },
        env: GUT,
        actors: only({ gut: G({ stiff: 1, back: { keys: [[7.6, 1], [12, 0.35]] }, varix: { keys: [[7.6, 1], [12, 0.8]] }, burst: { keys: [[0, 0.9], [8, 0.7], [15, 0.2], [17, 0]] }, blood: { keys: [[0, 0.8], [16, 0.8], [21, 0.35]] }, oct: { keys: [[7.4, 0], [9, 1], [14, 0.6]] }, scope: { keys: [[11.2, 0], [13.4, 1]] }, band: { keys: [[13.6, 0], [17.6, 1]] } }), bags: { blood: { keys: [[0, 0], [1, 1]] }, oct: { keys: [[7, 0], [8, 1]] } }, dustG: 1 }),
        vitals: { hr: { keys: [[1, 122], [20, 92]] }, sbp: { keys: [[1, 84], [20, 106]] }, dbp: { keys: [[1, 48], [20, 62]] }, hgb: { keys: [[0, 6.6], [9, 7.6]] }, uo: { keys: [[1, 14], [20, 40]] } }
      },
      {
        id: 'heal', title: 'Clip it, then heal it', duration: 15, cut: true, still: 14.2, narration: 'Back to his ulcer. The scope finds the artery, and a small metal clip closes it. Then acid medicine gives the wall time to heal. No more nuh-proxen, and a test for the germ that causes ulcers.',
        caption: [
          { at: 0, text: 'Back to his ulcer: a small *metal clip* closes the artery.' },
          { at: 6.4, text: '*Acid medicine (PPI)* gives the wall time to heal.' },
          { at: 9.8, text: '*No more naproxen.*' },
          { at: 11.2, text: 'And a test for *H. pylori*, the germ that causes ulcers.' }
        ],
        chips: [
          { text: 'It can bleed again', tone: 'warn', at: 6.4, help: 'The first 3 days carry the highest risk. Watch for new black or red output, a fast heart, a falling pressure, or a hemoglobin that drops again.' }
        ],
        labels: [
          { at: 'wall.clip', text: 'Clip', tone: 'good', from: 4, to: 9 },
          { at: 'wall.gel', text: 'Shield returns', tone: 'good', from: 10 }
        ],
        hudShow: ['hr', 'bp', 'hgb', 'uo'],
        camera: CW, env: WALL,
        actors: only({ wall: W({ scope: { keys: [[0.2, 0], [1.8, 1], [6.4, 1], [8, 0]] }, clip: { keys: [[1.6, 0], [4.4, 1]] }, jet: { keys: [[0, 0.8], [3.4, 0.6], [4.4, 0]] }, clot: { keys: [[4.2, 0], [6, 0.8], [11, 0.8], [15, 0.2]] }, ulcer: { keys: [[8, 1], [14.4, 0.42]] }, gap: { keys: [[8, 1], [14, 0.15]] }, mucus: { keys: [[8, 0.7], [14, 1]] }, acid: { keys: [[0, 0.9], [6, 0.9], [9, 0.25]] } }), dustW: 1 }),
        vitals: { hr: { keys: [[2, 94], [14, 74]] }, sbp: { keys: [[2, 78], [14, 118]] }, dbp: { keys: [[2, 44], [14, 70]] }, hgb: { keys: [[0, 6.9], [12, 8.6]] }, uo: { keys: [[2, 8], [14, 52]] } }
      },
      {
        id: 'end', title: 'Takeaways', duration: 11, cut: true, hold: true, narration: 'Remember: a bleed can hide. Trust the patient, not the first hemoglobin. Protect the airway, give blood with a goal, and get to the scope.',
        hudShow: ['hr', 'bp', 'hgb', 'uo'],
        camera: { relativeTo: 'body.center', orbit: { radius: 23, from: -0.2, speed: 0.03, height: 1 }, look: [[0, -1, 0]], fov: 46 },
        env: BODY,
        actors: only({ body: B({ venous: 0.9 }), dustB: 1 }),
        vitals: U3,
        endCard: {
          title: 'At the bedside',
          items: [
            'A bleed can *hide*: black stool, cool skin, low urine. A beta-blocker hides the fast heart.',
            'The *first hemoglobin* can look fine. Trust the patient and the trend.',
            '*Airway first* if the patient vomits blood and is drowsy.',
            'Blood *with a goal*. Varices: *octreotide + antibiotics + bands*. Ulcer: *clip + PPI*, stop the NSAID.'
          ],
          links: [{ text: 'Back to the GI hemorrhage lesson →', href: 'gi-hemorrhage.html', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.gib = data;
})();
