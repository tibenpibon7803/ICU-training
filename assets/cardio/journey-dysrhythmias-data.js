/*
 * Dysrhythmias: "The heart's electrical system" 3D journey. Scene data for Journey3D
 * (format documented at the top of assets/shock/journey3d.js; dy* actors in assets/cardio/journey-actors-cardio.js).
 * The monitor ECG and the 3D heart share one rhythm clock: data.rhythm (below) turns each scene's `rhythm` program into
 * ctx.beat (time since the last P / QRS / pacing spike, chaos flags, CPR depth, shock) and hud.ecg draws the strip from it.
 * Teaching values only, illustrative, not to scale.
 * Sources: Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: adult basic and advanced life support: 2020 American Heart
 * Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation.
 * 2020;142(16 suppl 2):S366-S468. Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS guideline for the
 * diagnosis and management of atrial fibrillation. Circulation. 2024;149(1):e1-e156. Kusumoto FM, Schoenfeld MH,
 * Barrett C, et al. 2018 ACC/AHA/HRS guideline on the evaluation and management of patients with bradycardia and cardiac
 * conduction delay. Circulation. 2019;140(8):e382-e482. Al-Khatib SM, Stevenson WG, Ackerman MJ, et al. 2017 AHA/ACC/HRS
 * guideline for management of patients with ventricular arrhythmias and the prevention of sudden cardiac death.
 * Circulation. 2018;138(13):e272-e391. Sandau KE, Funk M, Auerbach A, et al. Update to practice standards for
 * electrocardiographic monitoring in hospital settings. Circulation. 2017;136(19):e273-e344. Hartjes TM, ed. Core
 * Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. Elsevier; 2023. American Heart Association.
 * 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care.
 * Circulation. 2025.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ rhythm clock
     scene.rhythm = [{ at (scene s), mode, slow (electrical s per scene s, default 1), off (first beat, electrical s),
                       rate | arate (P rate) | vrate (escape rate) | prate (pacer rate) | capAt (scene s: spikes capture from here),
                       seed (AF), cpr (true: chest compressions 110/min) }]
     zoom (strip magnification, e.g. in slow motion)
     modes: sinus | af | chb (complete heart block, wide ventricular escape) | paced (chb + pacer spikes) | vf | shock | asys */
  var PR_HIS = 0.13;          // P onset -> His bundle; QRS onset 0.03 s later: PR interval 0.16 s
  var NAMES = { sinus: 0, af: 1, chb: 2, paced: 3, vf: 4, shock: 5, asys: 6 };
  function hashR(i, seed) { var x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); }
  function lastOf(E, E0, off, RR) { var x = E - E0 - off; return x < 0 ? null : E0 + off + Math.floor(x / RR) * RR; }
  function segEvents(prog, Es, i, E) {
    if (i < 0) return { A: null, V: null, vw: 0, Sp: null, spN: 0, shock: null };
    var s = prog[i], E0 = Es[i], m = s.mode, o = { A: null, V: null, vw: 0, Sp: null, spN: 0, shock: null }, RR, prev = null;
    var back = function () { return prev || (prev = segEvents(prog, Es, i - 1, E0)); };
    if (m === 'sinus') {
      // cont: true = same beat train as the previous segment (only the slow-motion factor changes)
      var ref = i; while (ref > 0 && prog[ref].cont) ref--;
      var sr = prog[ref], E0r = Es[ref], off = sr.off == null ? 0.05 : sr.off;
      RR = 60 / (sr.rate || 72);
      if (ref !== i) back = function () { return prev || (prev = segEvents(prog, Es, ref - 1, E0r)); };
      var A = lastOf(E, E0r, off, RR);
      o.A = A;
      if (A != null && E - A >= PR_HIS) o.V = A + PR_HIS;
      else if (A != null && A - RR >= E0r + off - 1e-6) o.V = A - RR + PR_HIS;
      if (o.A == null) o.A = back().A;
      if (o.V == null) { o.V = back().V; o.vw = back().vw; }
    } else if (m === 'af') {
      RR = 60 / (s.rate || 110);
      var e = E0 + (s.off == null ? 0.2 : s.off), k = 0, V = null;
      while (e <= E && k < 5000) { V = e; e += RR * (0.5 + 1.0 * hashR(k, s.seed || 3)); k++; }
      o.V = V; if (V == null) { o.V = back().V; o.vw = back().vw; }
    } else if (m === 'chb' || m === 'paced') {
      o.A = lastOf(E, E0, s.offA == null ? 0.1 : s.offA, 60 / (s.arate || 80));
      if (o.A == null) o.A = back().A;
      var capE = s.capAt == null ? Infinity : E0 + (s.capAt - s.at) * (s.slow || 1);
      var esc = lastOf(Math.min(E, capE), E0, s.offV == null ? 0.6 : s.offV, 60 / (s.vrate || 35));
      o.V = esc; o.vw = 1;
      if (m === 'paced') {
        var offP = s.offP == null ? 0.3 : s.offP, RP = 60 / (s.prate || 70);
        o.Sp = lastOf(E, E0, offP, RP); o.spN = o.Sp == null ? 0 : Math.round((o.Sp - E0 - offP) / RP) + 1;
        if (o.Sp != null && o.Sp >= capE && (o.V == null || o.Sp > o.V)) o.V = o.Sp;
      }
      if (o.V == null) { o.V = back().V; o.vw = back().vw; }
    } else if (m === 'shock') {
      o.shock = E0;
    } else if (m === 'asys') {
      o.shock = back().shock;
    }
    if (m !== 'shock' && o.shock == null && (m === 'sinus')) o.shock = back().shock;
    return o;
  }
  function evalRhythm(prog, t) {
    var Es = [0], i = 0;
    for (var k = 0; k < prog.length; k++) {
      i = k;
      if (k === prog.length - 1 || t < prog[k + 1].at) break;
      Es.push(Es[k] + (prog[k + 1].at - prog[k].at) * (prog[k].slow || 1));
    }
    var s = prog[i], E = Es[i] + Math.max(0, t - s.at) * (s.slow || 1), ev = segEvents(prog, Es, i, E);
    ev.E = E; ev.seg = s; ev.spN += i * 1000;
    return ev;
  }
  var lastSpN = -1, lastShock = null;
  function rhythm(ctx, dt, info) {
    var sc = info.scene, prog = sc.rhythm || [{ at: 0, mode: 'sinus', rate: 72 }];
    var R = evalRhythm(prog, info.t), s = R.seg, b = ctx.beat, m = s.mode;
    b.E = R.E; b.slow = s.slow || 1;
    b.a = R.A == null || m === 'af' || m === 'vf' ? 99 : R.E - R.A;
    b.v = R.V == null || m === 'vf' ? 99 : R.E - R.V;
    b.vw = R.vw; b.sp = R.Sp == null ? 99 : R.E - R.Sp; b.spN = R.spN;
    b.af = m === 'af' ? 1 : 0; b.vf = m === 'vf' ? 1 : 0; b.chb = (m === 'chb' || m === 'paced') ? 1 : 0;
    b.quiet = (m === 'shock' || m === 'asys') ? 1 : 0;
    b.shock = R.shock == null ? 99 : R.E - R.shock;
    b.arate = s.arate || s.rate || 72;
    var cp = 0;
    if (s.cpr) { var ph = ((info.t - s.at) * 110 / 60) % 1; cp = 0.5 - 0.5 * Math.cos(ph * Math.PI * 2); }
    b.cpr = cp;
    var vq = b.vw ? b.v : b.v - 0.03;
    b.phase = b.vf || b.quiet ? 0.6 : Math.min(0.72, Math.max(0, vq) / 0.8);
    ctx.ecgSpeed = b.slow * (s.zoom || 1);   // zoom: magnified strip in slow motion
    ctx.vitals.rhy = NAMES[m] || 0;
    ctx.vitals.noPulse = (m === 'vf' || m === 'shock' || m === 'asys') ? 1 : 0;
  }
  // monitor trace (lead II-like): P, narrow QRS + T, wide QRS with discordant T, pacer spikes, f-waves, VF, CPR artifact, shock
  function g(x, w) { return Math.exp(-(x * x) / (2 * w * w)); }
  function ecg(ctx) {
    var b = ctx.beat, E = b.E || 0, w = 0;
    if (b.spN != null && b.spN !== lastSpN) { var fresh = lastSpN !== -1 && b.sp < 0.1; lastSpN = b.spN; if (fresh) return 1.25; }
    if (b.shock < 0.05 && lastShock !== b.E - b.shock) { lastShock = b.E - b.shock; return 1.4; }
    if (b.vf) {
      w = 0.3 + 0.36 * (Math.sin(E * 31) + 0.7 * Math.sin(E * 47 + 1.3) + 0.5 * Math.sin(E * 19 + 2.1)) * (0.6 + 0.4 * Math.sin(E * 1.7));
    } else if (!b.quiet) {
      if (b.a < 1) w += 0.14 * g(b.a - 0.05, 0.02);
      if (b.v < 1.5) {
        if (b.vw) { var u = b.v; w += 0.78 * g(u - 0.05, 0.022) - 0.42 * g(u - 0.115, 0.024) - 0.28 * g(u - 0.38, 0.07); }
        else { var q = b.v - 0.03; w += -0.12 * g(q - 0.012, 0.006) + 1.0 * g(q - 0.032, 0.0085) - 0.28 * g(q - 0.052, 0.008) + 0.25 * g(q - 0.29, 0.05); }
      }
      if (b.af) w += 0.045 * (Math.sin(E * 38.3) + 0.8 * Math.sin(E * 48.4 + 1) + 0.6 * Math.sin(E * 27 + 2) + 0.4 * Math.sin(E * 61 + 0.5));
    } else if (b.shock < 2) w -= 0.35 * Math.exp(-b.shock / 0.35);
    if (b.cpr) w += 0.55 * b.cpr - 0.25;
    return w;
  }

  // look presets
  var OUT = { bg: '#060208', fogColor: '#07020a', fog: 0.011, head: 0.2, key: 1.3, rim: 3.0, hemi: 0.3, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var IN = { bg: '#1a0206', fogColor: '#240309', fog: 0.05, head: 1.7, key: 0.35, rim: 0.3, hemi: 0.24, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.0, alarm: 0, flash: 0 };
  var CHEST = { bg: '#02060d', fogColor: '#02070f', fog: 0.006, head: 0.3, key: 1.4, rim: 2.4, hemi: 0.35, bloom: 0.85, bloomThreshold: 0.55, exposure: 1.05, alarm: 0, flash: 0 };
  var ext = function (a, b) { return Object.assign({}, a, b); };
  var ALL = ['node', 'dustN', 'heart', 'dust', 'rescue'];
  var only = function (names, add) {
    var o = {}; ALL.forEach(function (n) { o[n] = { on: names.indexOf(n) >= 0 ? 1 : 0 }; });
    for (var k in add) o[k] = Object.assign(o[k] || {}, add[k]);
    return o;
  };
  var HEART0 = { glow: 1, shell: 1, cond: 1, lead: 0, out: 1, stasis: 0, clot: 0, embolus: 0, block: 0 };
  var heartP = function (add) { return Object.assign({}, HEART0, add || {}); };

  var data = {
    id: 'dysrhythmias',
    title: 'Dysrhythmias: the heart’s electrical system',
    kicker: 'Dysrhythmias',
    noWebGL: '3D view unavailable on this device (WebGL is off). Captions, monitor and controls still work.',
    timeScale: 1,

    narrator: {
      lang: 'en-US', rate: 0.95, pitch: 0.95, pause: 0.9,
      blurb: 'Narrated (device voice) · about 2½ minutes · captions on',
      blurbAudio: 'Male narrator · about 2½ minutes · captions on',
      audio: { enabled: true, base: '../../assets/audio/dysrhythmias/', ext: 'mp3' }
    },

    rhythm: rhythm,

    actors: {
      node: { type: 'dyNode', position: [0, 300, 0], radius: 8 },
      dustN: { type: 'dust', position: [0, 300, 0], size: 11, count: 120, color: '#ffb0a0', seed: 12 },
      heart: { type: 'dyHeart', position: [0, 0, 0], scale: 3 },
      dust: { type: 'dust', position: [0, 1.5, 0], size: 44, count: 200, color: '#ff8a9a', seed: 5 },
      rescue: { type: 'dyRescue', position: [0, 0, 0] }
    },

    env: OUT,

    hud: {
      title: 'Monitor',
      ecgHeight: 34,
      ecg: ecg,
      init: { hr: 72, pulse: 72, sbp: 122, dbp: 76, rhy: 0, noPulse: 0 },
      fields: [
        { key: 'rhy', label: 'ECG', color: '#41ff8a', texts: ['Sinus rhythm', 'Atrial fib', '3° AV block', 'Paced', 'V-fib', 'Shock', 'Asystole'], help: 'Rhythm on the monitor. Read the strip, then assess the patient: is the pulse present, and is the patient stable (BP, mentation, chest pain, signs of shock or acute heart failure) or unstable? A brief flat line (asystole) right after a shock is common: resume CPR at once and check the rhythm at 2 minutes.' },
        { key: 'hr', label: 'HR', unit: 'bpm', color: '#41ff8a', hot: [50, 120], blankWhen: 'noPulse', help: 'Heart rate counted from the ECG (QRS complexes). It shows electrical activity only: a paced or organized rhythm still needs a pulse check.' },
        { key: 'pulse', label: 'Pulse', unit: '/min', color: '#6cc8ff', hot: [50, 120], blankWhen: 'noPulse', help: 'Palpated or plethysmograph pulse rate. With pacing, a pulse that matches the paced rate (and a rise in BP) confirms mechanical capture. For transcutaneous pacing, check the femoral pulse: muscle twitching makes the carotid misleading.' },
        { key: 'bp', label: 'BP', unit: 'mmHg', calc: 'bp', color: '#ff5a6a', blankWhen: 'noPulse', help: 'Arterial pressure. Hypotension with a dysrhythmia (with altered mentation, ischemic chest pain, shock or acute heart failure) means the patient is unstable: treat immediately (cardioversion for a fast rhythm, atropine/pacing/infusions for a slow one). No pulse: start CPR.' }
      ]
    },

    scenes: [
      {
        id: 'hook', title: 'The spark', duration: 12.9, still: 6.59,
        narration: [
          { at: 0.3, text: 'Every heartbeat starts with a spark. We’re inside the right atrium, at the sinus node.' },
          { at: 6.8, text: 'Its pacemaker cells fire on their own, sixty to one hundred times a minute.' }
        ],
        caption: [
          { at: 0, text: 'Inside the right atrium: the *sinus (SA) node.*' },
          { at: 6.8, text: 'Pacemaker cells fire on their own: *60–100/min.*' }
        ],
        chips: [
          { text: 'Automaticity', tone: 'info', at: 3.72, help: 'Pacemaker cells slowly depolarize on their own between beats (phase 4) until they reach threshold and fire. The fastest pacemaker controls the heart: SA node 60–100/min, AV junction 40–60/min, ventricles 20–40/min.' },
          { text: 'Backups: junction 40–60 · ventricle 20–40', tone: 'warn', at: 8.4, help: 'If the SA node fails or impulses are blocked, a slower pacemaker takes over: a junctional escape rhythm (narrow QRS, 40–60/min) or a ventricular (idioventricular) escape rhythm (wide QRS, 20–40/min).' }
        ],
        labels: [
          { at: 'node.sa', text: 'Sinus node', tone: 'warn', from: 1.59 },
          { at: 'node.svc', text: 'Superior vena cava', tone: 'info', from: 2.97, to: 6.59 }
        ],
        hudShow: ['rhy', 'hr', 'bp'],
        rhythm: [{ at: 0, mode: 'sinus', rate: 72, off: 0.4 }],
        camera: { relativeTo: 'node.center', pos: [[0.6, -0.6, 1.6], [-1.2, 1.2, -0.9], [-1.7, 1.9, -1.5]], look: [[-4.0, 4.4, -4.1], [-4.2, 4.6, -4.3], [-4.2, 4.7, -4.3]], fov: 58,
          portrait: { pos: [[0.8, -0.8, 2.0], [-0.9, 0.9, -0.5], [-1.3, 1.5, -1.0]], fov: 72 } },
        env: IN,
        actors: only(['node', 'dustN'], { node: { glow: 1, ripple: 1 } }),
        vitals: { hr: 72, pulse: 72, sbp: 122, dbp: 76 }
      },
      {
        id: 'wave', title: 'One beat, slow motion', duration: 31.5, cut: true, still: 14.97,
        narration: [
          { at: 0.3, text: 'Watch one beat in slow motion. The impulse ripples across both atria. That’s the P wave.' },
          { at: 8.2, text: 'At the A-V node it slows down, so the atria can finish filling the ventricles. That’s the P-R interval.' },
          { at: 16.1, text: 'Then it races down the bundle of His, the bundle branches, and the Purkinje fibers. That’s the Q-R-S, and the ventricles contract.' },
          { at: 26, text: 'Then the cells recover. That’s the T wave.' }
        ],
        caption: [
          { at: 0, text: 'Slow motion: the impulse spreads across the atria = *P wave.*' },
          { at: 8.2, text: 'The *AV node* holds it back: atria finish filling = *PR interval.*' },
          { at: 16.1, text: '*His bundle → bundle branches → Purkinje:* ventricles depolarize = *QRS.*' },
          { at: 26, text: 'The cells recover (repolarize) = *T wave.*' }
        ],
        chips: [
          { text: 'PR 0.12–0.20 s', tone: 'info', at: 10.46, help: 'PR interval: start of the P wave to the start of the QRS, normally 0.12–0.20 s (3–5 small boxes). Longer than 0.20 s: first-degree AV block. Measure it on every strip, along with the QRS and QT.' },
          { text: 'QRS < 0.12 s', tone: 'info', at: 20.26, help: 'A narrow QRS (normally about 0.06–0.10 s; < 0.12 s) means the impulse used the normal His–Purkinje highway. Wide (≥ 0.12 s): bundle branch block, a ventricular origin (PVC, VT, ventricular escape) or a paced beat.' },
          { text: 'Monitor: lead II / V1', tone: 'good', at: 27.4, help: 'AHA practice standards for ECG monitoring: choose leads for the clinical question (often II for P waves and V1 for wide-complex rhythms and bundle branch block), place electrodes correctly, and set alarms to the patient. Always assess the patient, not just the monitor.' }
        ],
        labels: [
          { at: 'heart.sa', text: 'SA node', tone: 'warn', from: 0.96, to: 15.65 },
          { at: 'heart.atria', text: 'Atria: P wave', tone: 'warn', from: 3.56, to: 8.2 },
          { at: 'heart.av', text: 'AV node: delay', tone: 'info', from: 8.65, to: 16.1 },
          { at: 'heart.his', text: 'Bundle of His', tone: 'info', from: 16.65, to: 22.2 },
          { at: 'heart.lbb', text: 'Bundle branches', tone: 'info', from: 18.87, to: 25.92 },
          { at: 'heart.purk', text: 'Purkinje fibers', tone: 'good', from: 21.09, to: 25.92 },
          { at: 'heart.vent', text: 'Recovery: T wave', tone: 'good', from: 26.56 }
        ],
        hudShow: ['rhy', 'hr', 'bp'],
        // one beat stretched over the narration: P (t 2.4–8.2) · AV hold = PR (t 8.2–16.1) · QRS (t 16.1–25.8) · T (t 25.8–30.2); then real time
        rhythm: [
          { at: 0, mode: 'sinus', rate: 72, off: 0.1, slow: 0.0396, zoom: 3.6 },
          { at: 2.4, mode: 'sinus', cont: true, slow: 0.0181, zoom: 3.6 },
          { at: 8.2, mode: 'sinus', cont: true, slow: 0.0038, zoom: 3.6 },
          { at: 16.1, mode: 'sinus', cont: true, slow: 0.01237, zoom: 3.6 },
          { at: 25.8, mode: 'sinus', cont: true, slow: 0.0977, zoom: 3.6 },
          { at: 30.2, mode: 'sinus', cont: true, slow: 1 }
        ],
        camera: { relativeTo: 'heart.center', pos: [[-3, 3.6, 16.5], [-1.6, 2.6, 14.5], [0.4, 0.8, 14.5], [1.0, -0.2, 15.5], [0.5, 0.6, 17]], look: [[-1.4, 2.0, 0], [-0.8, 1.4, 0], [0.2, 0.2, 0], [0.4, -0.8, 0], [0.2, -0.2, 0]], fov: 44,
          portrait: { pos: [[-3.4, 3.8, 23], [-1.8, 2.6, 21], [0.5, 0.8, 21], [1.1, -0.3, 22], [0.6, 0.6, 24]], fov: 56 } },
        env: OUT,
        actors: only(['heart', 'dust'], { heart: heartP() }),
        vitals: { hr: 72, pulse: 72, sbp: 122, dbp: 76 }
      },
      {
        id: 'af', title: 'Atrial fibrillation', duration: 17, cut: true, still: 8.34,
        narration: [
          { at: 0.3, text: 'Atrial fibrillation: hundreds of chaotic wavelets swirl across the atria. No P waves, just a wavy baseline.' },
          { at: 8.9, text: 'The A-V node is bombarded, and lets impulses through at random. The rhythm is irregularly irregular.' }
        ],
        caption: [
          { at: 0, text: '*Atrial fibrillation:* chaotic wavelets, no P waves, wavy baseline.' },
          { at: 8.9, text: 'AV node bombarded: QRS at random = *irregularly irregular.*' }
        ],
        chips: [
          { text: 'No P waves · irregular R-R', tone: 'warn', at: 3.71, help: 'AF on the strip: no discernible P waves (fibrillatory baseline), irregularly irregular R-R intervals, usually a narrow QRS. Atrial activity is about 350–600/min; the ventricular rate depends on AV conduction (rapid ventricular response if > 100/min).' },
          { text: 'Rate control · unstable → sync', tone: 'info', at: 11.68, help: 'Stable AF with rapid ventricular response: rate control (beta-blocker or nondihydropyridine calcium channel blocker such as diltiazem; avoid diltiazem/verapamil in HFrEF). Unstable (hypotension, ischemia, acute HF): synchronized cardioversion. Find and treat triggers (sepsis, hypovolemia, electrolytes, pain, post-op).' }
        ],
        labels: [
          { at: 'heart.atria', text: 'Chaotic wavelets', tone: 'bad', from: 1.85, to: 9.1 },
          { at: 'heart.av', text: 'AV node bombarded', tone: 'warn', from: 9.19 }
        ],
        hudShow: ['rhy', 'hr', 'bp'],
        rhythm: [{ at: 0, mode: 'af', rate: 118, seed: 4, off: 0.35 }],
        camera: { relativeTo: 'heart.center', pos: [[-1.5, 3.5, 13], [0.8, 2.8, 11.5], [0.2, 2.2, 10.5]], look: [[-0.4, 2.4, 0], [-0.2, 2.0, 0], [-0.3, 1.6, 0]], fov: 44,
          portrait: { pos: [[-1.8, 3.6, 19], [1, 3, 17], [0.3, 2.4, 16]], fov: 56 } },
        env: OUT,
        actors: only(['heart', 'dust'], { heart: heartP({ out: 0.6 }) }),
        vitals: { hr: { keys: [[0, 72], [1.85, 118]] }, pulse: { keys: [[0, 72], [1.85, 104]] }, sbp: { keys: [[0, 122], [2.78, 108]] }, dbp: { keys: [[0, 76], [2.78, 70]] } }
      },
      {
        id: 'clot', title: 'Stroke risk', duration: 16.4, cut: true, still: 8.97,
        narration: [
          { at: 0.3, text: 'The quivering atria don’t squeeze. Blood pools in the left atrial appendage, and a clot can form.' },
          { at: 8, text: 'If it breaks loose, it can travel to the brain: a stroke. So we weigh stroke risk and anticoagulate.' }
        ],
        caption: [
          { at: 0, text: 'No atrial kick: blood *stagnates* in the left atrial appendage → *clot.*' },
          { at: 8, text: 'Clot breaks loose → *brain: stroke.* Assess risk, anticoagulate.' }
        ],
        chips: [
          { text: 'CHA₂DS₂-VASc → anticoagulate', tone: 'info', at: 5.26, help: 'Stroke risk in AF is scored (e.g. CHA₂DS₂-VASc: CHF, HTN, age ≥ 75 [2], diabetes, prior stroke/TIA [2], vascular disease, age 65–74, female sex). Oral anticoagulation (a DOAC is preferred over warfarin for most patients) is recommended for those at elevated risk; balance bleeding risk.' },
          { text: 'AF ≥ 48 h: anticoagulate or TEE before cardioversion', tone: 'warn', at: 11.14, help: 'Restoring sinus rhythm can dislodge an atrial clot. If AF has lasted ≥ 48 h (or the duration is unknown) and the patient is stable, anticoagulate for at least 3 weeks or rule out a left atrial appendage clot with TEE before elective cardioversion, and continue anticoagulation for at least 4 weeks after.' },
          { text: 'New focal deficit? Stroke alert', tone: 'bad', at: 13.41, help: 'Watch patients in AF for sudden facial droop, arm weakness, speech change, visual loss: note the last known well time and activate the stroke team.' }
        ],
        labels: [
          { at: 'heart.laa', text: 'Left atrial appendage', tone: 'info', from: 1.05, to: 4.53 },
          { at: 'heart.clot', text: 'Clot', tone: 'bad', from: 4.63, to: 9.51 },
          { at: 'heart.emb', text: 'Embolus → brain', tone: 'bad', from: 10.16, to: 14.92 }
        ],
        hudShow: ['rhy', 'hr', 'bp'],
        rhythm: [{ at: 0, mode: 'af', rate: 112, seed: 9, off: 0.2 }],
        camera: { relativeTo: 'heart.laa', pos: [[2.4, 1.2, 6], [1.5, 0.7, 4.2], [1.5, 0.8, 4.4], [0, 2.5, 17], [-0.6, 5.5, 19]], look: [[0, 0, 0], [0, 0, 0], [0, 0.05, 0], [-1.2, 1.0, -1.8], [-1.2, 6.0, -1.8]], fov: 46,
          portrait: { pos: [[3, 1.4, 7.6], [1.9, 0.9, 5.4], [1.9, 1.0, 5.6], [0, 2.5, 24], [-0.6, 5, 27]], fov: 58 } },
        env: OUT,
        actors: only(['heart', 'dust'], { heart: heartP({ shell: { keys: [[0, 1], [2.11, 0.7], [9.51, 0.7], [11.68, 1]] }, out: 0.6, stasis: { keys: [[0, 0.2], [4.21, 1]] }, clot: { keys: [[3.58, 0], [6.95, 1], [9.08, 1], [9.73, 0.82]] }, embolus: { keys: [[9.3, 0], [15.14, 1]] }, cond: { keys: [[0, 1], [2.11, 0.35]] } }) }),
        vitals: { hr: 112, pulse: 98, sbp: 110, dbp: 70 }
      },
      {
        id: 'block', title: 'Complete heart block', duration: 17.7, cut: true, still: 11.75,
        narration: [
          { at: 0.3, text: 'Now the A-V node fails: complete heart block. Every P wave is blocked.' },
          { at: 6.6, text: 'The atria and ventricles beat on their own. A slow escape rhythm, about thirty-five a minute, keeps the ventricles going, and the blood pressure drops.' }
        ],
        caption: [
          { at: 0, text: '*Third-degree (complete) AV block:* no P wave gets through.' },
          { at: 6.6, text: 'Atria and ventricles beat *independently:* slow, wide escape ≈ 35/min → *BP drops.*' }
        ],
        chips: [
          { text: 'P waves march through · PR varies', tone: 'warn', at: 7.65, help: 'Third-degree AV block: regular P waves and regular QRS complexes with no relationship (AV dissociation): the PR interval keeps changing, atrial rate > ventricular rate. Escape is junctional (narrow, 40–60) or ventricular (wide, 20–40).' },
          { text: 'Unstable: atropine → pace or dopa/epi', tone: 'bad', at: 12.92, help: '2020 AHA bradycardia algorithm, if the bradycardia causes hypotension, altered mentation, shock, ischemic chest pain or acute HF: atropine 1 mg IV every 3–5 min (max 3 mg; often ineffective in infranodal/complete block), then transcutaneous pacing and/or dopamine (5–20 mcg/kg/min) or epinephrine (2–10 mcg/min) infusion; expert consult for transvenous pacing.' }
        ],
        labels: [
          { at: 'heart.av', text: 'AV node: blocked', tone: 'bad', from: 1.77, to: 7.07 },
          { at: 'heart.atria', text: 'Atria: own rate', tone: 'info', from: 7.3, to: 12.92 },
          { at: 'heart.vent', text: 'Ventricular escape', tone: 'warn', from: 9.64 }
        ],
        hudShow: ['rhy', 'hr', 'bp'],
        rhythm: [{ at: 0, mode: 'chb', arate: 82, vrate: 35, offA: 0.2, offV: 0.9 }],
        camera: { relativeTo: 'heart.center', pos: [[-1.2, 2.6, 10.5], [0.2, 1.8, 11], [1.4, 0.6, 14]], look: [[-0.6, 1.9, 0], [-0.3, 1.2, 0], [0.2, 0.0, 0]], fov: 44,
          portrait: { pos: [[-1.4, 2.8, 16], [0.2, 2, 17], [1.6, 0.6, 21]], fov: 56 } },
        env: ext(OUT, { alarm: { keys: [[0, 0], [10.58, 0], [11.75, 1]] } }),
        actors: only(['heart', 'dust'], { heart: heartP({ block: { keys: [[0.59, 0], [2.36, 1]] }, out: 0.55 }) }),
        vitals: { hr: { keys: [[0, 112], [1.77, 35]] }, pulse: { keys: [[0, 98], [1.77, 35]] }, sbp: { keys: [[0, 110], [7.07, 96], [14.09, 78]] }, dbp: { keys: [[0, 70], [7.07, 56], [14.09, 44]] } }
      },
      {
        id: 'pace', title: 'Rescue: pacing', duration: 21.3, cut: true, still: 15.55,
        narration: [
          { at: 0.3, text: 'Rescue: pacing. Pads on the chest, or a wire in the right ventricle, deliver an electrical spike.' },
          { at: 7.7, text: 'Turn up the current until every spike is followed by a wide Q-R-S. That’s electrical capture.' },
          { at: 14.5, text: 'Then feel for a pulse that matches the paced rate. That’s mechanical capture.' }
        ],
        caption: [
          { at: 0, text: '*Pacing:* pads (transcutaneous) or a wire in the RV (transvenous) fire a *spike.*' },
          { at: 7.7, text: 'Spike → wide QRS every time = *electrical capture.*' },
          { at: 14.5, text: 'Pulse matches the paced rate, BP rises = *mechanical capture.*' }
        ],
        chips: [
          { text: 'Spike without QRS = failure to capture', tone: 'warn', at: 5.1, help: 'Failure to capture: pacer spikes not followed by a QRS (output too low, lead displaced, ischemia, acidosis, electrolyte imbalance). Increase the output (mA) per protocol, reposition the patient/pads, check connections, notify the provider.' },
          { text: 'Electrical capture', tone: 'good', at: 9.06, help: 'Each spike is followed by a wide QRS and a T wave of opposite polarity. Set the output a safety margin above the capture threshold per protocol and recheck the threshold as ordered.' },
          { text: 'Mechanical: femoral pulse', tone: 'good', at: 15.97, help: 'Mechanical capture: a palpable pulse at the paced rate (femoral for transcutaneous pacing: skeletal muscle twitching makes the carotid unreliable), BP and perfusion improve. Transcutaneous pacing hurts: give analgesia and sedation as ordered.' }
        ],
        labels: [
          { at: 'heart.lead', text: 'Pacing lead: RV apex', tone: 'info', from: 2.49, to: 7.6 },
          { at: 'heart.lead', text: 'Spike → capture', tone: 'good', from: 8.69, to: 14.5 },
          { at: 'heart.vent', text: 'Paced beats: wide QRS', tone: 'good', from: 9.6 }
        ],
        hudShow: ['rhy', 'hr', 'pulse', 'bp'],
        rhythm: [{ at: 0, mode: 'paced', arate: 82, vrate: 35, prate: 70, offA: 0.15, offV: 0.7, offP: 3.6, capAt: 7.6 }],
        camera: { relativeTo: 'heart.center', pos: [[-3, 6, 17], [-1.5, 2, 12.5], [1.5, -1.5, 11], [1.2, -0.8, 13], [0.6, 0.4, 16]], look: [[-1.5, 3.5, 0], [-0.8, 0.5, 0], [0.2, -1.6, 0], [0.2, -1.0, 0], [0.2, 0.2, 0]], fov: 44,
          portrait: { pos: [[-3.4, 6.5, 26], [-1.8, 2.2, 22], [2, -1.6, 21], [1.5, -0.8, 23], [0.6, 0.4, 26]], fov: 58 } },
        env: ext(OUT, { alarm: { keys: [[0, 1], [9.06, 1], [9.97, 0]] } }),
        actors: only(['heart', 'dust'], { heart: heartP({ block: 1, lead: { keys: [[0.45, 0], [3.85, 1]] }, out: { keys: [[0, 0.55], [9.06, 0.9]] } }) }),
        vitals: { hr: { keys: [[0, 35], [7.78, 35], [8.69, 70]] }, pulse: { keys: [[0, 35], [8.15, 35], [9.24, 70]] }, sbp: { keys: [[0, 78], [9.06, 80], [18.7, 104]] }, dbp: { keys: [[0, 44], [9.06, 46], [18.7, 64]] } }
      },
      {
        id: 'vf', title: 'Ventricular fibrillation', duration: 7.8, cut: true, still: 5.43,
        narration: 'Ventricular fibrillation: the ventricles just quiver. No pulse, no blood pressure.',
        caption: [
          { at: 0, text: '*Ventricular fibrillation:* the ventricles quiver.' },
          { at: 3.8, text: '*No pump, no pulse, no BP:* cardiac arrest.' }
        ],
        chips: [
          { text: 'Pulseless: call a code', tone: 'bad', at: 4.07, help: 'VF and pulseless VT are shockable arrest rhythms. Confirm unresponsiveness and no normal breathing or pulse (no more than 10 s), call for help and the defibrillator, start CPR.' }
        ],
        labels: [
          { at: 'heart.vent', text: 'Ventricles quiver', tone: 'bad', from: 0.91 }
        ],
        hudShow: ['rhy', 'hr', 'pulse', 'bp'],
        rhythm: [{ at: 0, mode: 'vf' }],
        camera: { relativeTo: 'heart.center', pos: [[1.5, 0.5, 12], [0, 1.5, 20], [0, 1.5, 30]], look: [[0, -0.6, 0], [0, 0, 0], [0, 0.6, 0]], fov: 44,
          portrait: { pos: [[1.5, 0.5, 18], [0, 1.5, 28], [0, 1.5, 42]], fov: 56 } },
        env: ext(OUT, { alarm: 1 }),
        actors: only(['heart', 'dust', 'rescue'], { heart: heartP({ cond: 0.25, out: 0 }), rescue: { chest: { keys: [[3.62, 0], [7.24, 0.9]] }, pads: 0, hands: 0, arc: 0 } }),
        vitals: { hr: 0, pulse: 0, sbp: 0, dbp: 0 }
      },
      {
        id: 'rescue', title: 'Rescue: CPR + defibrillation', duration: 21.8, cut: true, still: 11.55,
        narration: [
          { at: 0.3, text: 'Start high-quality CPR now. Push hard and fast, one hundred to one hundred twenty a minute.' },
          { at: 7.5, text: 'Then defibrillate. An unsynchronized shock depolarizes every cell at once.' },
          { at: 14, text: 'Resume CPR right away. When the cells recover, the sinus node can take back control.' }
        ],
        caption: [
          { at: 0, text: '*High-quality CPR:* 100–120/min, at least 2 inches, full recoil.' },
          { at: 7.5, text: '*Defibrillate:* an unsynchronized shock depolarizes every cell at once.' },
          { at: 14, text: 'Resume CPR at once. The *sinus node* can take back control.' }
        ],
        chips: [
          { text: 'CPR 100–120/min · ≥ 2 in · recoil', tone: 'good', at: 2.68, help: '2020 AHA: push hard (at least 2 in / 5 cm) and fast (100–120/min), allow full chest recoil, minimize interruptions (pause < 10 s), avoid excessive ventilation; switch compressors every 2 min.' },
          { text: 'VF: unsynchronized shock', tone: 'bad', at: 8.67, help: 'Defibrillate VF/pulseless VT as soon as possible: biphasic per manufacturer (often 120–200 J; if unknown use the maximum), monophasic 360 J. Everyone clear, oxygen away. Resume CPR immediately for 2 min, then check the rhythm. Epinephrine 1 mg every 3–5 min; amiodarone 300 mg (then 150 mg) or lidocaine for refractory VF.' },
          { text: 'Pulse? Sync for a pulse rhythm', tone: 'info', at: 15.98, help: 'Synchronized cardioversion is for unstable tachycardia WITH a pulse (AF, flutter, SVT, monomorphic VT): the shock is timed to the R wave to avoid the vulnerable T wave (R-on-T → VF). Press SYNC, confirm the markers on each R wave, and re-sync before each shock (many devices default back to unsynchronized).' }
        ],
        labels: [
          { at: 'rescue.hands', text: 'Compressions', tone: 'good', from: 1.61, to: 7.5 },
          { at: 'rescue.padR', text: 'Pad', tone: 'info', from: 7.89, to: 11.71 },
          { at: 'rescue.padL', text: 'Pad (apex)', tone: 'info', from: 7.89, to: 11.71 },
          { at: 'heart.sa', text: 'SA node fires again', tone: 'good', from: 18.53 }
        ],
        hudShow: ['rhy', 'hr', 'pulse', 'bp'],
        rhythm: [
          { at: 0, mode: 'vf', cpr: true },
          { at: 7.7, mode: 'vf' },
          { at: 11.4, mode: 'shock' },
          { at: 11.71, mode: 'asys' },
          { at: 12.39, mode: 'asys', cpr: true },
          { at: 17.6, mode: 'sinus', rate: 92, off: 0.3 }
        ],
        camera: { relativeTo: 'heart.center', pos: [[4, 4, 30], [5, 3, 28], [2, 1.5, 27], [0, 1, 26], [-1, 1.5, 21], [-0.5, 1.8, 18]], look: [[0, 0.5, 0], [0, 0.5, 0], [0.5, 0.5, 0], [0.4, 0.4, 0], [-0.6, 1.0, 0], [-0.4, 0.8, 0]], fov: 46,
          portrait: { pos: [[5, 4, 44], [6, 3, 40], [2.5, 1.5, 40], [0, 1, 38], [-1.3, 1.6, 30], [-0.6, 1.8, 26]], fov: 58 } },
        env: ext(CHEST, { alarm: { keys: [[0, 1], [18.16, 1], [18.9, 0]] }, flash: { keys: [[11.35, 0], [11.42, 1], [11.78, 0]] } }),
        actors: only(['heart', 'dust', 'rescue'], {
          heart: heartP({ cond: { keys: [[0, 0.25], [11.4, 0.25], [11.48, 1]] }, out: { keys: [[0, 0.3], [16.88, 0.3], [19.09, 0.8]] } }),
          rescue: { chest: { keys: [[0, 0.9], [16.88, 0.9], [20.01, 0.2]] }, hands: { keys: [[0, 0], [1.07, 1], [7.29, 1], [7.89, 0], [11.86, 0], [12.47, 1], [17.24, 1], [18.16, 0]] }, pads: { keys: [[7.29, 0], [8.28, 1], [17.6, 1], [19.46, 0]] }, arc: { keys: [[11.38, 0], [11.42, 1], [11.67, 0.6], [11.78, 0]] } }
        }),
        vitals: { hr: { keys: [[0, 0], [17.6, 0], [18.71, 92]] }, pulse: { keys: [[0, 0], [18.16, 0], [19.46, 92]] }, sbp: { keys: [[0, 0], [18.16, 0], [19.46, 98], [21.87, 104]] }, dbp: { keys: [[0, 0], [18.16, 0], [19.46, 60], [21.87, 64]] } }
      },
      {
        id: 'end', title: 'Takeaways', duration: 11.3, cut: true, hold: true,
        narration: 'Remember: stable or unstable decides the treatment. Synchronize to cardiovert, don’t sync for V-fib, and confirm every paced beat with a pulse.',
        hudShow: ['rhy', 'hr', 'pulse', 'bp'],
        rhythm: [{ at: 0, mode: 'sinus', rate: 80, off: 0.3 }],
        camera: { relativeTo: 'heart.center', orbit: { radius: 17, from: 0.5, speed: 0.1, height: 2.2 }, look: [[0, 0.3, 0]], fov: 44 },
        env: ext(OUT, { bloom: 0.75 }),
        actors: only(['heart', 'dust'], { heart: heartP() }),
        vitals: { hr: 80, pulse: 80, sbp: 118, dbp: 74 },
        endCard: {
          title: 'Key takeaways',
          items: [
            '*Stable vs unstable decides treatment:* hypotension, altered mentation, ischemic chest pain, shock or acute HF = treat now (cardiovert a fast rhythm; atropine/pace a slow one).',
            '*Sync vs unsync:* synchronized cardioversion for unstable rhythms WITH a pulse (AF, flutter, SVT, VT with pulse); unsynchronized defibrillation for VF/pulseless VT, then CPR right away.',
            '*Pacing:* spike → wide QRS = electrical capture; a matching pulse and better BP = mechanical capture.'
          ],
          links: [{ text: 'Practice reading strips →', href: 'dysrhythmias.html#explorer', target: '_top' }]
        }
      }
    ]
  };

  window.JOURNEY_DATA = window.JOURNEY_DATA || {};
  window.JOURNEY_DATA.dysrhythmias = data;
})();
