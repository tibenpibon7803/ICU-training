/*!
 * heart3d.js: a small, reusable 3D heart viewer (ES module, three.js r187 vendored in assets/vendor/three).
 * Model: assets/3d/heart.glb + assets/3d/heart-points.json, from Z-Anatomy / BodyParts3D (CC BY-SA 4.0),
 * prepared with tools/heart3d/build_heart.py. See assets/3d/CREDITS.txt and legal.html#credits-3d.
 *
 * The page needs an import map for "three" and "three/addons/" (see modules/cardiovascular/acs.html).
 *
 *   import { mount, supported } from './heart3d.js';
 *   const h = mount(el, { autoRotate?, zoom? (camera distance x), reduced?: () => bool, label?, credit?: true, creditHref?, onError?(err), onReady?() });
 *   h.setRegions(['inf', 'rv'], { pulse: true })   // ECG wall regions: inf rv ant sept lat post (or lad lcx rca)
 *   h.setArteries(['rca', 'pda'])                   // lesson artery ids: rca pda lad diag lcx om lcxp lm (glow)
 *   h.setClot('rcam' | null)                        // a point name from heart-points.json
 *   h.setPins([{ id, n, anchor, offset?:[x,y,z], push?, view? (camera direction when selected), sev?, el?, cls?, style?, label }], onPick(id))
 *   h.selectPin(id | null); h.focus('inf' | 'apex' | 'below' | [x,y,z]); h.state(); h.destroy()
 *
 * The viewer core (lazy start, WebGL context handling, zoom / touch rules, render loop) lives in view3d.js and is
 * shared with the 3D aorta (aorta3d.js):
 * Lazy: nothing heavy happens until the element comes near the viewport (IntersectionObserver); the GLB is
 * fetched once and shared by every viewer on the page. A viewer holds a WebGL context only while it is near
 * the screen (released ~1.5 s after it scrolls away, recreated on return), so a page with several viewers keeps
 * at most one or two contexts; a lost context is recreated, or the page falls back (onError).
 * The loop only runs while a viewer is on screen and the tab is visible, draws only when something changes,
 * and stops itself when idle. Pulse / glow / ring animations run for ~4 s after a change, then settle.
 * Zoom: +/- buttons or pinch (touch, or a trackpad pinch = ctrl+wheel). A plain mouse wheel scrolls the page.
 * Touch: the canvas keeps `touch-action: pan-y`, so a vertical swipe scrolls the page; a touch drag only turns
 * the heart around its vertical axis. If the model is not ready within opts.timeout (20 s), onError is called.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createView, COARSE, supported as webglOK } from './view3d.js';

const MODEL = new URL('../3d/heart.glb', import.meta.url).href;
const POINTS = new URL('../3d/heart-points.json', import.meta.url).href;
const CREDIT = new URL('../../legal.html#credits-3d', import.meta.url).href;
const S = 10;                                      // metres -> scene units
const MUSCLE = new THREE.Color('#b8322a'), ISCH = new THREE.Color('#8a6fb5');
const VEIN = '#2a4fc0', VEIN_DIM = '#7a8296';            // cardiac veins are greyed while a territory is shaded
// weight attributes in heart.glb: packed 4 per normalized-byte VEC4 attribute by tools/heart3d/pack_glb.py
const WMAP = { lad: ['_wa', 0], lcx: ['_wa', 1], rca: ['_wa', 2], inf: ['_wa', 3], rv: ['_wb', 0], ant: ['_wb', 1], sept: ['_wb', 2], lat: ['_wb', 3], post: ['_wc', 0] };
const VENTS = ['Left ventricle', 'Right ventricle'];
const SEV = { normal: '#2f9e44', mild: '#d9a400', moderate: '#f08c00', severe: '#e8590c', critical: '#c92a2a', info: '#1971c2' };
const ART = {                                      // lesson artery id -> mesh names
  rca: ['Right coronary artery', 'Right inferolateral branch of right coronary artery'],
  pda: ['Right inferolateral branch of right coronary artery'],
  lad: ['Anterior interventricular artery', 'Septal branches of anterior interventricular artery'],
  diag: [],                                        // no diagonal branch in the model: never light the whole LAD for it
  lcx: ['Circumflex artery of heart'], om: ['Circumflex artery of heart'], lcxp: ['Circumflex artery of heart'],
  lm: ['Left coronary artery']
};
const NAMED = {                                    // glTF frame: +x patient-left, +y cranial, +z anterior
  front: [0.15, 0.12, 1], below: [0.5, -0.7, 0.25], behind: [0.5, -0.35, -1], left: [1, 0.1, 0.2], right: [-1, 0.05, 0.45],
  rightbelow: [-0.55, -0.7, 0.8], postlat: [0.7, -0.6, -0.6], leftfront: [0.75, 0.15, 0.65], lao: [0.6, 0.12, 0.8],
  inferior: [-0.2, -0.9, 0.1], lateral: [0.95, -0.1, -0.3], crux: [-0.6, -0.3, -0.75]
};

let shared = null;
export function load() {
  if (!shared) {
    shared = Promise.all([
      new GLTFLoader().loadAsync(MODEL),
      fetch(POINTS).then(r => { if (!r.ok) throw new Error('heart-points.json HTTP ' + r.status); return r.json(); })
    ]).then(([g, pts]) => ({ scene: g.scene, pts }));
    shared.catch(() => { shared = null; });
  }
  return shared;
}
export const supported = webglOK;
function material(n) {
  // phones / tablets: plain standard material (no clearcoat / sheen: much cheaper shader on mobile GPUs)
  const phys = (c, o = {}) => COARSE
    ? new THREE.MeshStandardMaterial({ color: new THREE.Color(c), roughness: o.roughness || .42, vertexColors: !!o.vertexColors })
    : new THREE.MeshPhysicalMaterial(Object.assign({ color: new THREE.Color(c), roughness: .42, clearcoat: .35, clearcoatRoughness: .35, sheen: .4, sheenColor: new THREE.Color('#ff9a8a') }, o));
  if (VENTS.includes(n)) return phys('#ffffff', { vertexColors: true });
  if (/atrium/.test(n)) return phys('#7a1510');
  if (/coronary artery|interventricular artery|Circumflex|inferolateral branch/.test(n)) return phys('#e0140c', { roughness: .3, clearcoat: .7 });
  if (/cardiac vein|Coronary sinus/.test(n)) return phys(VEIN, { roughness: .3, clearcoat: .6 });
  if (/vena cava|pulmonary vein|Pulmonary trunk|pulmonary artery|Bifurcation of pulmonary/.test(n)) return phys('#2546a8', { roughness: .35 });
  return phys('#b3100c', { roughness: .32, clearcoat: .6 });
}

export function mount(el, opts = {}) {
  const want = { regions: [], pulse: false, arteries: [], clot: null, focus: null, pins: [], onPick: null, sel: null };
  let meshes = {}, P = null, pts = null, clot, ring, fadeT0 = 0, fromW = null, curW = null, glowOn = [], veins = [];
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  const v = createView(el, {
    what: 'heart3d', label: opts.label || '3D heart', loadText: 'Loading 3D heart…',
    credit: opts.credit, creditHref: opts.creditHref || CREDIT, creditText: '3D heart: Z-Anatomy / BodyParts3D, CC BY-SA 4.0',
    autoRotate: opts.autoRotate, zoom: opts.zoom, reduced: opts.reduced, timeout: opts.timeout, onError: opts.onError, onReady: opts.onReady,
    camPos: [0.2, 0.2, 4.2], load, init, build, ready, frame, after: positionPins,
    state: () => ({ regions: want.regions.slice(), pulse: want.pulse, arteries: want.arteries.slice(), clot: want.clot, focus: want.focus,
      pins: want.pins.length, sel: want.sel, glow: glowOn.map(m => m.name) })
  });
  const { stage, pinLayer, st, reduced } = v;

  function toScene(p) { const c = pts.center; return new THREE.Vector3((p[0] - c[0]) * S, (p[2] - c[2]) * S, -(p[1] - c[1]) * S); }

  /* ---------- scene (once): clot marker; model when it arrives */
  function init() {
    clot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), new THREE.MeshStandardMaterial({ color: 0x1a0505, roughness: .8, emissive: 0x220000 }));
    ring = new THREE.Mesh(new THREE.RingGeometry(0.09, 0.12, 40), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, side: THREE.DoubleSide, depthTest: false }));
    clot.visible = ring.visible = false; ring.renderOrder = 10; v.scene.add(clot, ring);
  }
  function build(_, m) {
    pts = m.pts; P = {};
    Object.keys(pts).forEach(k => { if (Array.isArray(pts[k]) && pts[k].length === 3) P[k] = toScene(pts[k]); });
    const g = m.scene.clone(true), c = pts.center;
    g.position.set(-c[0] * S, -c[2] * S, c[1] * S); g.scale.setScalar(S);
    const root = new THREE.Group(); root.add(g); v.scene.add(root);
    g.traverse(o => {
      if (!o.isMesh) return;
      o.name = o.name.replace(/_/g, ' ').replace(/\s+\d+$/, '').replace(/\.\d+$/, '');
      o.material = material(o.name); meshes[o.name] = o;
      if (/cardiac vein|Coronary sinus/.test(o.name)) veins.push(o.material);
      if (VENTS.includes(o.name)) {
        o.geometry = o.geometry.clone();            // per-viewer vertex colours
        const n = o.geometry.attributes.position.count;
        o.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      }
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
    });
  }
  function ready() {                               // the core has marked the view ready: apply what the page asked for
    curW = {}; fromW = {};
    applyRegions(true); applyArteries(); applyClot(); if (want.focus) focus(want.focus, true);
    if (want.sel) selectPin(want.sel, true);
    positionPins();
  }
  /* ---------- regions: per-vertex mix muscle -> ischemic, faded over ~0.7 s */
  function weights(mesh) {
    const g = mesh.geometry, n = g.attributes.position.count, out = new Float32Array(n);
    want.regions.forEach(r => {
      const wm = WMAP[r], a = wm ? g.attributes[wm[0]] : g.attributes['_' + r]; if (!a) return;
      const c = wm && g.attributes[wm[0]] ? wm[1] : 0;
      for (let i = 0; i < n; i++) { const w = a.getComponent(i, c); if (w > out[i]) out[i] = w; }
    });
    return out;
  }
  function applyRegions(instant) {
    if (!st.ready) return;
    VENTS.forEach(nm => { const m = meshes[nm]; if (!m) return; fromW[nm] = curW[nm] ? curW[nm].slice() : new Float32Array(m.geometry.attributes.position.count); m.userData.goal = weights(m); });
    veins.forEach(mt => mt.color.set(want.regions.length ? VEIN_DIM : VEIN));
    fadeT0 = (instant || reduced()) ? -1e9 : performance.now();
    paint(performance.now());
  }
  let lastK = -1, lastPulse = -1;
  function paint(t) {
    const k = Math.min(1, (t - fadeT0) / 700), ease = 1 - Math.pow(1 - k, 3);
    const pulse = want.pulse && want.regions.length && v.isAnim(t) ? 0.8 + 0.2 * Math.sin(t / 380) : 1;
    if (k === lastK && k === 1 && Math.abs(pulse - lastPulse) < 0.01) return false;
    lastK = k; lastPulse = pulse;
    VENTS.forEach(nm => {
      const m = meshes[nm]; if (!m || !m.userData.goal) return;
      const col = m.geometry.attributes.color, goal = m.userData.goal, from = fromW[nm], cur = curW[nm] || (curW[nm] = new Float32Array(goal.length));
      for (let i = 0; i < col.count; i++) {
        const w = from[i] + (goal[i] - from[i]) * ease; cur[i] = w;
        const f = Math.min(1, w * 1.4) * pulse;
        col.setXYZ(i, MUSCLE.r + (ISCH.r - MUSCLE.r) * f, MUSCLE.g + (ISCH.g - MUSCLE.g) * f, MUSCLE.b + (ISCH.b - MUSCLE.b) * f);
      }
      col.needsUpdate = true;
    });
    return true;
  }
  function applyArteries() {
    if (!st.ready) return;
    glowOn.forEach(m => { m.material.emissive.setHex(0x000000); m.material.emissiveIntensity = 1; });
    glowOn = [];
    want.arteries.forEach(a => (ART[a] || []).forEach(n => { const m = meshes[n]; if (m && glowOn.indexOf(m) < 0) { m.material.emissive.setHex(0xff9a00); m.material.emissiveIntensity = 0.6; glowOn.push(m); } }));
    v.kick();
  }
  function applyClot() {
    if (!st.ready) return;
    const p = want.clot && P[want.clot];
    clot.visible = ring.visible = !!p;
    if (p) { clot.position.copy(p); ring.position.copy(p); }
    v.kick();
  }
  /* ---------- camera */
  function dirOf(x) {
    if (Array.isArray(x)) return new THREE.Vector3(x[0], x[1], x[2]);
    if (NAMED[x]) return new THREE.Vector3(...NAMED[x]);
    if (pts && pts.views && pts.views[x]) { const w = pts.views[x]; return new THREE.Vector3(w[0], w[2], -w[1]); }
    if (P && P[x]) return P[x].clone().add(new THREE.Vector3(0, 0.1, 0));
    return null;
  }
  function focus(x, instant) {
    want.focus = x;
    if (!st.ready) return;
    const d = dirOf(x); if (!d || d.lengthSq() < 1e-6) return;
    v.focus(d, instant);
  }
  /* ---------- HTML pins, projected each drawn frame; faded + greyed when on the far side */
  function setPins(list, onPick) {
    want.pins.forEach(p => { if (p.own && p.el.parentNode) p.el.remove(); });
    want.onPick = onPick || null;
    want.pins = (list || []).map(p => {
      let b = p.el, own = false;
      if (!b) {
        own = true; b = document.createElement('button'); b.type = 'button'; b.className = 'h3d-pin' + (p.cls ? ' ' + p.cls : '');
        if (p.style) b.setAttribute('style', p.style);
        else if (p.sev) b.style.setProperty('--sev', SEV[p.sev] || p.sev);
        b.textContent = p.n != null ? p.n : ''; b.setAttribute('aria-label', (p.n != null ? p.n + '. ' : '') + (p.label || p.id));
        b.dataset.id = p.id;
      }
      if (b.parentNode !== pinLayer) pinLayer.appendChild(b);
      if (own) b.addEventListener('click', () => { if (want.onPick) want.onPick(p.id); });
      return { id: p.id, anchor: p.anchor, offset: p.offset, push: p.push, view: p.view, el: b, own };
    });
    positionPins(); v.kick();
  }
  function pinPos(p) {
    const a = P[p.anchor]; if (!a) return null;
    const w = a.clone();
    if (p.push) w.add(a.clone().normalize().multiplyScalar(p.push));
    if (p.offset) w.add(tmp2.set(p.offset[0], p.offset[1], p.offset[2]));
    return w;
  }
  function positionPins() {
    if (!st.ready || !want.pins.length) return;
    const cam = v.cam, w = stage.clientWidth, h = stage.clientHeight, cd = tmp2.copy(cam.position).normalize(), m = 17, GAP = 40;
    const xy = want.pins.map(p => {
      const q = p.pos || (p.pos = pinPos(p)); if (!q) { p.el.hidden = true; return null; }
      tmp.copy(q).project(cam);
      return { p, x: (tmp.x + 1) / 2 * w, y: (1 - tmp.y) / 2 * h, back: q.clone().normalize().dot(cd) < -0.2 };
    }).filter(Boolean);
    // declutter: push overlapping pins apart (a few relaxation passes) so every 46 px tap area stays separate
    for (let it = 0; it < 8; it++) {
      for (let i = 0; i < xy.length; i++) for (let j = i + 1; j < xy.length; j++) {
        const a = xy[i], b = xy[j]; let dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy);
        if (d >= GAP) continue;
        if (d < 0.01) { dx = 1; dy = 0; } else { dx /= d; dy /= d; }
        // the selected pin stays on its anatomy; its neighbours make room
        const as = a.p.id === want.sel, bs = b.p.id === want.sel, ka = bs ? GAP - d : as ? 0 : (GAP - d) / 2, kb = as ? GAP - d : bs ? 0 : (GAP - d) / 2;
        a.x -= dx * ka; a.y -= dy * ka; b.x += dx * kb; b.y += dy * kb;
      }
      xy.forEach(q => { q.x = Math.max(m, Math.min(w - m, q.x)); q.y = Math.max(m, Math.min(h - m, q.y)); });
    }
    xy.forEach(q => {
      q.p.el.style.left = q.x.toFixed(1) + 'px'; q.p.el.style.top = q.y.toFixed(1) + 'px';
      q.p.el.classList.toggle('back', q.back); q.p.el.classList.add('placed');
    });
    pinLayer.classList.add('live');
  }
  function selectPin(id, instant) {
    want.sel = id;
    want.pins.forEach(p => p.el.classList.toggle('sel', p.id === id));
    const p = want.pins.find(x => x.id === id);
    if (p && st.ready) { const q = p.pos || pinPos(p); if (p.view) focus(p.view, instant); else if (q) focus([q.x, q.y + 0.25, q.z + (q.z >= 0 ? 0.2 : -0.2)], instant); }
    else if (p) want.focus = null;
    v.kick();
  }
  /* ---------- per frame (called by the core loop): region pulse, clot ring, artery glow */
  function frame(_, t, anim) {
    let need = false;
    if (paint(t)) need = true;
    if (ring.visible) {
      ring.lookAt(v.cam.position);
      if (anim) { const s = 1 + 0.25 * Math.sin(t / 220); ring.scale.setScalar(s); ring.material.opacity = 0.55 + 0.35 * Math.sin(t / 220); need = true; }
      else { ring.scale.setScalar(1.1); ring.material.opacity = 0.85; }
    }
    if (glowOn.length) {
      const e = anim ? 0.45 + 0.35 * Math.sin(t / 300) : 0.6;
      glowOn.forEach(m => { m.material.emissiveIntensity = e; }); if (anim) need = true;
    }
    return need;
  }
  const api = {
    setRegions(ids, o = {}) { want.regions = (ids || []).slice(); want.pulse = !!o.pulse; lastK = -1; applyRegions(false); if (want.regions.length && want.pulse) v.animate(); else v.kick(); return api; },
    setArteries(ids) { want.arteries = (ids || []).slice(); applyArteries(); if (want.arteries.length) v.animate(); return api; },
    setClot(name) { want.clot = name || null; applyClot(); if (want.clot) v.animate(); return api; },
    setPins, selectPin(id) { selectPin(id, false); },
    focus(x) { focus(x, false); return api; },
    state: v.state, destroy: v.destroy, _loop: v._loop
  };
  el.heart3d = api;
  return api;
}
