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
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const MODEL = new URL('../3d/heart.glb', import.meta.url).href;
const POINTS = new URL('../3d/heart-points.json', import.meta.url).href;
const CREDIT = new URL('../../legal.html#credits-3d', import.meta.url).href;
const S = 10;                                      // metres -> scene units
const MUSCLE = new THREE.Color('#b8322a'), ISCH = new THREE.Color('#8a6fb5');
const VEIN = '#2a4fc0', VEIN_DIM = '#7a8296';            // cardiac veins are greyed while a territory is shaded
// weight attributes in heart.glb: packed 4 per normalized-byte VEC4 attribute by tools/heart3d/pack_glb.py
const WMAP = { lad: ['_wa', 0], lcx: ['_wa', 1], rca: ['_wa', 2], inf: ['_wa', 3], rv: ['_wb', 0], ant: ['_wb', 1], sept: ['_wb', 2], lat: ['_wb', 3], post: ['_wc', 0] };
const ZMIN = 0.55, ZMAX = 1.35, ANIM_MS = 4000, IDLE_FRAMES = 20, AUTOROTATE_MS = 20000, RELEASE_MS = 1500;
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
export function supported() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    return true;
  } catch (e) { return false; }
}
const COARSE = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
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
const live = new Set();
let hidden = typeof document !== 'undefined' && document.hidden;
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { hidden = document.hidden; live.forEach(v => v._loop()); });

export function mount(el, opts = {}) {
  const reduced = opts.reduced || (() => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
  el.classList.add('h3d');
  const stage = document.createElement('div'); stage.className = 'h3d-stage';
  stage.innerHTML = '<div class="h3d-load" aria-hidden="true">Loading 3D heart…</div><div class="h3d-pins"></div><div class="h3d-hint" aria-hidden="true"></div>' +
    '<div class="h3d-zoom" role="group" aria-label="Zoom"><button type="button" data-z="1" aria-label="Zoom in">+</button><button type="button" data-z="-1" aria-label="Zoom out">−</button></div>';
  el.appendChild(stage);
  if (opts.credit !== false) {
    const cr = document.createElement('p'); cr.className = 'h3d-credit';
    cr.innerHTML = '<a href="' + (opts.creditHref || CREDIT) + '">3D heart: Z-Anatomy / BodyParts3D, CC BY-SA 4.0</a>';
    el.appendChild(cr);
  }
  const pinLayer = stage.querySelector('.h3d-pins'), hint = stage.querySelector('.h3d-hint');
  // zoom: +/- buttons and pinch (trackpad pinch arrives as a ctrl+wheel event; touch pinch goes to OrbitControls).
  // A plain mouse wheel / two-finger trackpad scroll is stopped before it reaches the canvas, so it scrolls the page.
  stage.querySelectorAll('.h3d-zoom button').forEach(b => b.addEventListener('click', () => zoomBy(b.dataset.z > 0 ? 1 / 1.2 : 1.2)));
  stage.addEventListener('wheel', e => { if (!e.ctrlKey && e.target && e.target.tagName === 'CANVAS') e.stopPropagation(); }, { capture: true, passive: true });
  hint.textContent = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ? 'Drag sideways to turn' : 'Drag to turn';

  const want = { regions: [], pulse: false, arteries: [], clot: null, focus: null, pins: [], onPick: null, sel: null };
  const st = { created: false, ready: false, failed: false, running: false, frames: 0, draws: 0, contexts: 0, lost: 0 };
  let renderer = null, scene, cam, ctl = null, root, meshes = {}, P = null, pts = null, clot, ring, io, io2, ro, near = false, onScreen = false;
  let target = null, fadeT0 = 0, fromW = null, curW = null, dirty = true, destroyed = false, autoStop = false, glowOn = [], veins = [];
  let animUntil = 0, settled = true, idle = 0, rotUntil = 0, relT = 0, loadT = 0, drag = null, unlock = 0;
  const camPos = new THREE.Vector3(0.2, 0.2, 4.2);
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();

  function toScene(p) { const c = pts.center; return new THREE.Vector3((p[0] - c[0]) * S, (p[2] - c[2]) * S, -(p[1] - c[1]) * S); }
  function stop() { autoStop = true; if (ctl) ctl.autoRotate = false; hint.classList.add('off'); }
  function animate() { if (!reduced()) { animUntil = performance.now() + ANIM_MS; settled = false; } kick(); }

  /* ---------- scene (once) + renderer (only while near the screen) */
  function create() {
    if (st.created || destroyed) return;
    st.created = true;
    scene = new THREE.Scene();
    cam = new THREE.PerspectiveCamera(32, 1, 0.01, 50); cam.position.copy(camPos);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x4a2a2a, 1.25));
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-2, 3, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffe2d8, 1.6); rim.position.set(2, 1.5, -3); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xdde6ff, 0.8); fill.position.set(3, -1, 2); scene.add(fill);
    const camLight = new THREE.PointLight(0xffffff, 1.2, 0, 0); cam.add(camLight); scene.add(cam);
    clot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), new THREE.MeshStandardMaterial({ color: 0x1a0505, roughness: .8, emissive: 0x220000 }));
    ring = new THREE.Mesh(new THREE.RingGeometry(0.09, 0.12, 40), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, side: THREE.DoubleSide, depthTest: false }));
    clot.visible = ring.visible = false; ring.renderOrder = 10; scene.add(clot, ring);
    attach();
    if (st.failed) return;
    if ('ResizeObserver' in window) { ro = new ResizeObserver(resize); ro.observe(stage); }
    loadT = setTimeout(() => { if (!st.ready) fail(new Error('3D model not ready after ' + ((opts.timeout || 20000) / 1000) + ' s')); }, opts.timeout || 20000);
    load().then(build).catch(fail);
  }
  function attach() {
    if (renderer || destroyed || st.failed || !st.created) return;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch (e) { renderer = null; fail(e); return; }
    st.contexts++;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    const cv = renderer.domElement; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', opts.label || '3D heart'); cv.className = 'h3d-cv';
    stage.insertBefore(cv, stage.firstChild);
    cv.addEventListener('webglcontextlost', onLost);
    ctl = new OrbitControls(cam, cv);
    cv.style.touchAction = 'pan-y';                // after OrbitControls (it sets 'none'): vertical swipes scroll the page
    ctl.enableDamping = true; ctl.enablePan = false; ctl.enableZoom = true; ctl.zoomSpeed = 0.6; ctl.rotateSpeed = 0.8;
    ctl.autoRotate = !!opts.autoRotate && !autoStop && !reduced(); ctl.autoRotateSpeed = 1.1;
    ctl.addEventListener('change', onChange);
    ctl.addEventListener('start', () => { drag = { az: ctl.getAzimuthalAngle(), po: ctl.getPolarAngle() }; kick(); });
    ctl.addEventListener('end', () => { drag = null; kick(); });
    // touch: turn around the vertical axis only (no vertical jiggle when a swipe that starts on the heart scrolls the page)
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'touch') { stop(); target = null; return; }   // mouse / pen: any press means "I'm turning it"
      if (target) return;
      clearTimeout(unlock); const a = ctl.getPolarAngle(); ctl.minPolarAngle = ctl.maxPolarAngle = a;
    });
    const free = e => { if (e.pointerType !== 'touch') return; clearTimeout(unlock); unlock = setTimeout(() => {
      if (!ctl) return;
      if (ctl._sphericalDelta) ctl._sphericalDelta.phi = 0;     // drop any vertical drag left over in the damping
      ctl.minPolarAngle = 0; ctl.maxPolarAngle = Math.PI;
    }, 700); };
    cv.addEventListener('pointerup', free); cv.addEventListener('pointercancel', free);
    resize();
    dirty = true; _loop();
  }
  function detach() {                              // give the WebGL context back (viewer far from the screen)
    clearTimeout(relT);
    if (!renderer) return;
    renderer.setAnimationLoop(null); st.running = false;
    const cv = renderer.domElement; cv.removeEventListener('webglcontextlost', onLost);
    if (ctl) { ctl.dispose(); ctl = null; }
    renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { /* ignore */ }
    if (cv.parentNode) cv.remove();
    renderer = null;
  }
  function onLost(e) {                             // the browser took the context (memory pressure, backgrounded app)
    e.preventDefault(); st.lost++;
    detach();
    if (st.lost > 3) { fail(new Error('WebGL context lost')); return; }
    setTimeout(() => { if (near && !destroyed && !st.failed) attach(); }, 400);
  }
  function onChange() {
    dirty = true;
    if (drag && ctl && !target && (Math.abs(ctl.getAzimuthalAngle() - drag.az) > 0.03 || Math.abs(ctl.getPolarAngle() - drag.po) > 0.03)) { stop(); target = null; }
    kick();
  }
  function fail(e) {
    if (st.failed || destroyed) return;
    st.failed = true; clearTimeout(loadT); if (window.console) console.warn('heart3d: 3D view unavailable', e && e.message || e);
    teardown();
    if (opts.onError) opts.onError(e);
  }
  function fitK() { return Math.max(1, 1 / (cam.aspect * 1.2)); }
  function resize() {
    if (!renderer) return;
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const d = baseD(); cam.position.setLength(d); if (target) target.setLength(d);
    if (ctl) { ctl.minDistance = d * ZMIN; ctl.maxDistance = d * ZMAX; }
    kick();
  }
  function baseD() { return 4.0 * (opts.zoom || 1) * fitK(); }
  function zoomBy(f) {                             // +/- buttons: dolly the camera within the same limits as pinch
    if (!st.ready || !cam) return;
    const d = baseD(), len = Math.max(d * ZMIN, Math.min(d * ZMAX, cam.position.length() * f));
    cam.position.setLength(len); if (target) target.setLength(len);
    stop(); dirty = true; kick();
  }
  function build(m) {
    if (destroyed || st.failed) return;
    clearTimeout(loadT);
    pts = m.pts; P = {};
    Object.keys(pts).forEach(k => { if (Array.isArray(pts[k]) && pts[k].length === 3) P[k] = toScene(pts[k]); });
    const g = m.scene.clone(true), c = pts.center;
    g.position.set(-c[0] * S, -c[2] * S, c[1] * S); g.scale.setScalar(S);
    root = new THREE.Group(); root.add(g); scene.add(root);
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
    st.ready = true; stage.classList.add('ready');
    const ld = stage.querySelector('.h3d-load'); if (ld) ld.remove();
    curW = {}; fromW = {};
    applyRegions(true); applyArteries(); applyClot(); if (want.focus) focus(want.focus, true);
    if (want.sel) selectPin(want.sel, true);
    positionPins(); rotUntil = performance.now() + AUTOROTATE_MS; kick();
    if (opts.onReady) opts.onReady();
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
  let lastK = -1, lastPulse = -1, lastT = 0;
  function paint(t) {
    const k = Math.min(1, (t - fadeT0) / 700), ease = 1 - Math.pow(1 - k, 3);
    const pulse = want.pulse && want.regions.length && t < animUntil && !reduced() ? 0.8 + 0.2 * Math.sin(t / 380) : 1;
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
    kick();
  }
  function applyClot() {
    if (!st.ready) return;
    const p = want.clot && P[want.clot];
    clot.visible = ring.visible = !!p;
    if (p) { clot.position.copy(p); ring.position.copy(p); }
    kick();
  }
  /* ---------- camera */
  function dirOf(x) {
    if (Array.isArray(x)) return new THREE.Vector3(x[0], x[1], x[2]);
    if (NAMED[x]) return new THREE.Vector3(...NAMED[x]);
    if (pts && pts.views && pts.views[x]) { const v = pts.views[x]; return new THREE.Vector3(v[0], v[2], -v[1]); }
    if (P && P[x]) return P[x].clone().add(new THREE.Vector3(0, 0.1, 0));
    return null;
  }
  function focus(x, instant) {
    want.focus = x;
    if (!st.ready) return;
    const d = dirOf(x); if (!d || d.lengthSq() < 1e-6) return;
    stop();
    d.normalize().multiplyScalar(cam.position.length());
    if (instant || reduced()) { cam.position.copy(d); target = null; if (ctl) ctl.update(); } else target = d;
    kick();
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
    positionPins(); kick();
  }
  function pinPos(p) {
    const a = P[p.anchor]; if (!a) return null;
    const v = a.clone();
    if (p.push) v.add(a.clone().normalize().multiplyScalar(p.push));
    if (p.offset) v.add(tmp2.set(p.offset[0], p.offset[1], p.offset[2]));
    return v;
  }
  function positionPins() {
    if (!st.ready || !want.pins.length) return;
    const w = stage.clientWidth, h = stage.clientHeight, cd = tmp2.copy(cam.position).normalize(), m = 17, GAP = 40;
    const xy = want.pins.map(p => {
      const v = p.pos || (p.pos = pinPos(p)); if (!v) { p.el.hidden = true; return null; }
      tmp.copy(v).project(cam);
      return { p, x: (tmp.x + 1) / 2 * w, y: (1 - tmp.y) / 2 * h, back: v.clone().normalize().dot(cd) < -0.2 };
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
    if (p && st.ready) { const v = p.pos || pinPos(p); if (p.view) focus(p.view, instant); else if (v) focus([v.x, v.y + 0.25, v.z + (v.z >= 0 ? 0.2 : -0.2)], instant); }
    else if (p) want.focus = null;
    kick();
  }
  /* ---------- loop: only while on screen + tab visible; draws only when something changed; stops when idle */
  function frame(t) {
    if (!renderer) return;
    st.frames++;
    let need = dirty;
    const dt = Math.min(100, lastT ? t - lastT : 16); lastT = t;
    const anim = t < animUntil && !reduced();
    if (!anim && !settled) { settled = true; need = true; }      // one last frame at the steady values
    if (ctl && ctl.autoRotate && t > rotUntil && st.ready) stop();
    if (target) {                                  // time-based ease (same speed on slow devices), done in ~1 s
      cam.position.lerp(target, 1 - Math.exp(-dt / 160));
      if (cam.position.distanceTo(target) < 0.01) { cam.position.copy(target); target = null; }
      need = true;
    }
    if (ctl && ctl.update()) need = true;
    if (st.ready && paint(t)) need = true;
    if (ring.visible) {
      ring.lookAt(cam.position);
      if (anim) { const s = 1 + 0.25 * Math.sin(t / 220); ring.scale.setScalar(s); ring.material.opacity = 0.55 + 0.35 * Math.sin(t / 220); need = true; }
      else { ring.scale.setScalar(1.1); ring.material.opacity = 0.85; }
    }
    if (glowOn.length) {
      const e = anim ? 0.45 + 0.35 * Math.sin(t / 300) : 0.6;
      glowOn.forEach(m => { m.material.emissiveIntensity = e; }); if (anim) need = true;
    }
    if (!need) {                                   // nothing moved: after a few idle frames stop the loop (kick() restarts it)
      if (++idle >= IDLE_FRAMES && !drag) { renderer.setAnimationLoop(null); st.running = false; }
      return;
    }
    idle = 0; dirty = false; st.draws++;
    renderer.render(scene, cam);
    positionPins();
  }
  function canRun() { return !!renderer && onScreen && !hidden && !destroyed && !st.failed; }
  function kick() {                                // something changed: draw (start the loop if it was idle)
    dirty = true; idle = 0;
    if (canRun() && !st.running) { st.running = true; lastT = 0; renderer.setAnimationLoop(frame); }
  }
  function _loop() {
    if (!renderer) { st.running = false; return; }
    if (canRun()) kick();
    else if (st.running) { st.running = false; renderer.setAnimationLoop(null); }
  }
  function teardown() {
    clearTimeout(loadT); clearTimeout(relT);
    detach();
    st.running = false;
  }
  const api = {
    setRegions(ids, o = {}) { want.regions = (ids || []).slice(); want.pulse = !!o.pulse; lastK = -1; applyRegions(false); if (want.regions.length && want.pulse) animate(); else kick(); return api; },
    setArteries(ids) { want.arteries = (ids || []).slice(); applyArteries(); if (want.arteries.length) animate(); return api; },
    setClot(name) { want.clot = name || null; applyClot(); if (want.clot) animate(); return api; },
    setPins, selectPin(id) { selectPin(id, false); },
    focus(x) { focus(x, false); return api; },
    state() { return { created: st.created, ready: st.ready, failed: st.failed, running: st.running, frames: st.frames, draws: st.draws, contexts: st.contexts, lost: st.lost, hasContext: !!renderer, animating: performance.now() < animUntil, regions: want.regions.slice(), pulse: want.pulse, arteries: want.arteries.slice(), clot: want.clot, focus: want.focus, pins: want.pins.length, sel: want.sel, autoRotate: !!(ctl && ctl.autoRotate), glow: glowOn.map(m => m.name), cam: cam ? cam.position.toArray().map(v => +v.toFixed(3)) : null, dist: cam ? +cam.position.length().toFixed(3) : null }; },
    destroy() { destroyed = true; if (io) io.disconnect(); if (io2) io2.disconnect(); if (ro) ro.disconnect(); live.delete(api); teardown(); el.classList.remove('h3d'); stage.remove(); const c = el.querySelector('.h3d-credit'); if (c) c.remove(); },
    _loop
  };
  live.add(api);
  el.heart3d = api;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(es => {
      es.forEach(e => {
        near = e.isIntersecting;
        if (near) { clearTimeout(relT); if (!st.created) create(); else attach(); }
        else if (renderer) { clearTimeout(relT); relT = setTimeout(() => { if (!near) detach(); }, RELEASE_MS); }
      });
    }, { rootMargin: '300px 0px' });
    io2 = new IntersectionObserver(es => { es.forEach(e => { onScreen = e.isIntersecting; _loop(); }); }, { rootMargin: '40px 0px' });
    io.observe(el); io2.observe(stage);
  } else { near = onScreen = true; create(); }
  return api;
}
