/*!
 * view3d.js: the shared core of the lesson 3D viewers (heart3d.js, aorta3d.js, lungs3d.js, brain3d.js). ES module, three.js r187 vendored
 * in assets/vendor/three (the page needs an import map for "three" and "three/addons/").
 *
 *   import { createView } from './view3d.js';
 *   const v = createView(el, cfg);       // returns the core; the model module wraps it in its own small API
 *
 * cfg: { what ('3D heart'), label, loadText, credit?: false, creditHref?, creditText, hint?, autoRotate?, zoom?,
 *        reduced?: () => bool, timeout? (ms, 20 s), onError?(err), onReady?(),
 *        camPos?: [x,y,z], keepZoom? (resize keeps the zoom), baseDist?: (cam) => number (camera distance at zoom 1; default the heart's fit),
 *        load: () => Promise<model>,          // shared model promise
 *        init?(v)                             // once, when the scene exists (before the model)
 *        build(v, model)                      // the model arrived: add it to v.scene
 *        ready?(v)                            // right after the view is marked ready (apply pending state)
 *        frame?(v, t, anim) -> bool           // each loop tick before drawing: return true if something changed
 *        after?(v)                            // after each drawn frame (HTML overlays)
 *        tap?(v, ndc: THREE.Vector2, event)   // a click / tap on the canvas that did not turn the model
 *        hover?(v, ndc, event)                // mouse moved over the canvas (no button)
 *        state?(v) -> object }                // extra fields for v.state()
 *
 * Lazy: nothing heavy happens until the element comes near the viewport (IntersectionObserver); a viewer holds a
 * WebGL context only while it is near the screen (released ~1.5 s after it scrolls away, recreated on return); a
 * lost context is recreated, or the page falls back (onError). The loop only runs while the viewer is on screen and
 * the tab is visible, draws only when something changes, and stops itself when idle.
 * Zoom: +/- buttons or pinch (touch, or a trackpad pinch = ctrl+wheel). A plain mouse wheel scrolls the page.
 * Touch: the canvas keeps `touch-action: pan-y`, so a vertical swipe scrolls the page; a touch drag only turns the
 * model around its vertical axis. If the model is not ready within cfg.timeout (20 s), onError is called.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const DAMP = 0.05;                                   // OrbitControls' default damping factor at 60 fps
export const ZMIN = 0.55, ZMAX = 1.35, ANIM_MS = 4000, IDLE_FRAMES = 20, AUTOROTATE_MS = 20000, RELEASE_MS = 1500;
export const COARSE = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
export const CREDITS_URL = new URL('../../legal.html#credits-3d', import.meta.url).href;

export function supported() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    return true;
  } catch (e) { return false; }
}

const live = new Set();
let hidden = typeof document !== 'undefined' && document.hidden;
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { hidden = document.hidden; live.forEach(v => v._loop()); });

export function createView(el, cfg) {
  const reduced = cfg.reduced || (() => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
  el.classList.add('h3d');
  const stage = document.createElement('div'); stage.className = 'h3d-stage';
  stage.innerHTML = '<div class="h3d-load" aria-hidden="true"></div><div class="h3d-pins"></div><div class="h3d-hint" aria-hidden="true"></div>' +
    '<div class="h3d-zoom" role="group" aria-label="Zoom"><button type="button" data-z="1" aria-label="Zoom in">+</button><button type="button" data-z="-1" aria-label="Zoom out">−</button></div>';
  stage.querySelector('.h3d-load').textContent = cfg.loadText || 'Loading 3D model…';
  el.appendChild(stage);
  if (cfg.credit !== false) {
    const cr = document.createElement('p'); cr.className = 'h3d-credit';
    const a = document.createElement('a'); a.href = cfg.creditHref || CREDITS_URL; a.textContent = cfg.creditText || '3D model: Z-Anatomy / BodyParts3D, CC BY-SA 4.0';
    cr.appendChild(a); el.appendChild(cr);
  }
  const pinLayer = stage.querySelector('.h3d-pins'), hint = stage.querySelector('.h3d-hint');
  // zoom: +/- buttons and pinch (trackpad pinch arrives as a ctrl+wheel event; touch pinch goes to OrbitControls).
  // A plain mouse wheel / two-finger trackpad scroll is stopped before it reaches the canvas, so it scrolls the page.
  stage.querySelectorAll('.h3d-zoom button').forEach(b => b.addEventListener('click', () => zoomBy(b.dataset.z > 0 ? 1 / 1.2 : 1.2)));
  stage.addEventListener('wheel', e => { if (!e.ctrlKey && e.target && e.target.tagName === 'CANVAS') e.stopPropagation(); }, { capture: true, passive: true });
  hint.textContent = cfg.hint || (COARSE ? 'Drag sideways to turn' : 'Drag to turn');

  const st = { created: false, ready: false, failed: false, running: false, frames: 0, draws: 0, contexts: 0, lost: 0 };
  let renderer = null, ctl = null, io, io2, ro, near = false, onScreen = false, wantFocus = null;
  let target = null, aimTo = null, dirty = true, destroyed = false, autoStop = false;
  let lastBase = 0, animUntil = 0, settled = true, idle = 0, rotUntil = 0, relT = 0, loadT = 0, drag = null, unlock = 0, down = null, hovT = 0, lastT = 0;
  const camPos = new THREE.Vector3(...(cfg.camPos || [0.2, 0.2, 4.2]));
  const aim = new THREE.Vector3();                   // orbit centre (stays at the origin unless focus() moves it)
  const v = { THREE, stage, pinLayer, el, st, reduced, scene: null, cam: null, get renderer() { return renderer; }, get ctl() { return ctl; },
    kick, animate, stop, focus, fail, zoomBy, isAnim: t => t < animUntil && !reduced(), state, destroy, _loop };

  function stop() { autoStop = true; if (ctl) ctl.autoRotate = false; hint.classList.add('off'); }
  function animate() { if (!reduced()) { animUntil = performance.now() + ANIM_MS; settled = false; } kick(); }

  /* ---------- scene (once) + renderer (only while near the screen) */
  function create() {
    if (st.created || destroyed) return;
    st.created = true;
    const scene = v.scene = new THREE.Scene();
    const cam = v.cam = new THREE.PerspectiveCamera(32, 1, 0.01, 50); cam.position.copy(camPos);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x4a2a2a, 1.25));
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-2, 3, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffe2d8, 1.6); rim.position.set(2, 1.5, -3); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xdde6ff, 0.8); fill.position.set(3, -1, 2); scene.add(fill);
    const camLight = new THREE.PointLight(0xffffff, 1.2, 0, 0); cam.add(camLight); scene.add(cam);
    if (cfg.init) cfg.init(v);
    attach();
    if (st.failed) return;
    if ('ResizeObserver' in window) { ro = new ResizeObserver(resize); ro.observe(stage); }
    loadT = setTimeout(() => { if (!st.ready) fail(new Error('3D model not ready after ' + ((cfg.timeout || 20000) / 1000) + ' s')); }, cfg.timeout || 20000);
    cfg.load().then(build).catch(fail);
  }
  function attach() {
    if (renderer || destroyed || st.failed || !st.created) return;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch (e) { renderer = null; fail(e); return; }
    st.contexts++;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    const cv = renderer.domElement; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', cfg.label || cfg.what || '3D model'); cv.className = 'h3d-cv';
    stage.insertBefore(cv, stage.firstChild);
    cv.addEventListener('webglcontextlost', onLost);
    ctl = new OrbitControls(v.cam, cv);
    ctl.target.copy(aim);
    cv.style.touchAction = 'pan-y';                // after OrbitControls (it sets 'none'): vertical swipes scroll the page
    ctl.enableDamping = true; ctl.enablePan = false; ctl.enableZoom = true; ctl.zoomSpeed = 0.6; ctl.rotateSpeed = 0.8;
    ctl.autoRotate = !!cfg.autoRotate && !autoStop && !reduced(); ctl.autoRotateSpeed = 1.1;
    ctl.addEventListener('change', onChange);
    ctl.addEventListener('start', () => { drag = { az: ctl.getAzimuthalAngle(), po: ctl.getPolarAngle() }; kick(); });
    ctl.addEventListener('end', () => { drag = null; kick(); });
    // touch: turn around the vertical axis only (no vertical jiggle when a swipe that starts on the model scrolls the page)
    cv.addEventListener('pointerdown', e => {
      down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
      if (e.pointerType !== 'touch') { stop(); target = null; aimTo = null; return; }   // mouse / pen: any press means "I'm turning it"
      if (target) return;
      clearTimeout(unlock); const a = ctl.getPolarAngle(); ctl.minPolarAngle = ctl.maxPolarAngle = a;
    });
    const free = e => { if (e.pointerType !== 'touch') return; clearTimeout(unlock); unlock = setTimeout(() => {
      if (!ctl) return;
      if (ctl._sphericalDelta) ctl._sphericalDelta.phi = 0;     // drop any vertical drag left over in the damping
      ctl.minPolarAngle = 0; ctl.maxPolarAngle = Math.PI;
    }, 700); };
    cv.addEventListener('pointerup', e => {
      free(e);
      // a tap / click that did not turn the model: hand it to the model (picking)
      if (cfg.tap && down && down.id === e.pointerId && st.ready && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8 && performance.now() - down.t < 600) cfg.tap(v, ndc(e, cv), e);
      down = null;
    });
    cv.addEventListener('pointercancel', e => { down = null; free(e); });
    if (cfg.hover && !COARSE) cv.addEventListener('pointermove', e => {
      if (e.buttons || hovT || !st.ready) return;
      hovT = setTimeout(() => { hovT = 0; }, 60); cfg.hover(v, ndc(e, cv), e);
    });
    resize();
    dirty = true; _loop();
  }
  function ndc(e, cv) { const r = cv.getBoundingClientRect(); return new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); }
  function detach() {                              // give the WebGL context back (viewer far from the screen)
    clearTimeout(relT);
    if (!renderer) return;
    renderer.setAnimationLoop(null); st.running = false;
    const cv = renderer.domElement; cv.removeEventListener('webglcontextlost', onLost);
    if (ctl) { aim.copy(ctl.target); ctl.dispose(); ctl = null; }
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
    if (drag && ctl && !target && (Math.abs(ctl.getAzimuthalAngle() - drag.az) > 0.03 || Math.abs(ctl.getPolarAngle() - drag.po) > 0.03)) { stop(); target = null; aimTo = null; }
    kick();
  }
  function fail(e) {
    if (st.failed || destroyed) return;
    st.failed = true; clearTimeout(loadT); if (window.console) console.warn((cfg.what || '3D') + ': 3D view unavailable', e && e.message || e);
    teardown();
    if (cfg.onError) cfg.onError(e);
  }
  function baseD() { return cfg.baseDist ? cfg.baseDist(v.cam) * (cfg.zoom || 1) : 4.0 * (cfg.zoom || 1) * Math.max(1, 1 / (v.cam.aspect * 1.2)); }
  // the camera works relative to the orbit centre (aim); `target` = wanted camera offset from it
  function rel() { return tmpV.copy(v.cam.position).sub(ctl ? ctl.target : aim); }
  const tmpV = new THREE.Vector3();
  function setRelLen(len) { const c = ctl ? ctl.target : aim; v.cam.position.copy(rel().setLength(len).add(c)); }
  function resize() {
    if (!renderer) return;
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); v.cam.aspect = w / h; v.cam.updateProjectionMatrix();
    // heart: back to the zoom-1 distance; cfg.keepZoom (aorta): keep the user's / focus zoom, rescaled to the new size
    const b = baseD(), d = cfg.keepZoom && lastBase ? rel().length() * b / lastBase : b; lastBase = b;
    setRelLen(d); if (target) target.multiplyScalar(d / Math.max(target.length(), 1e-6));
    if (ctl) { ctl.minDistance = baseD() * ZMIN; ctl.maxDistance = baseD() * ZMAX; }
    kick();
  }
  function zoomBy(f) {                             // +/- buttons: dolly the camera within the same limits as pinch
    if (!st.ready || !v.cam) return;
    const d = baseD(), len = Math.max(d * ZMIN, Math.min(d * ZMAX, rel().length() * f));
    setRelLen(len); if (target) target.setLength(len);
    stop(); dirty = true; kick();
  }
  function build(m) {
    if (destroyed || st.failed) return;
    clearTimeout(loadT);
    try { cfg.build(v, m); } catch (e) { fail(e); return; }
    st.ready = true; stage.classList.add('ready');
    const ld = stage.querySelector('.h3d-load'); if (ld) ld.remove();
    if (wantFocus) focus(wantFocus[0], true, wantFocus[1]);
    if (cfg.ready) cfg.ready(v);                   // apply what the page asked for while the model was loading
    rotUntil = performance.now() + AUTOROTATE_MS; kick();
    if (cfg.onReady) cfg.onReady();
  }
  /* ---------- camera: turn to a direction (THREE.Vector3, any length) around the orbit centre.
   * o.aim: new orbit centre [x,y,z] (default: keep it); o.dist: distance as a factor of the zoom-1 distance (default: keep) */
  function focus(dir, instant, o) {
    wantFocus = [dir, o];
    if (!st.ready || !dir || dir.lengthSq() < 1e-6) return;
    stop();
    const c = o && o.aim ? new THREE.Vector3(...o.aim) : (ctl ? ctl.target.clone() : aim.clone());
    const len = o && o.dist ? baseD() * o.dist : rel().length();
    const d = dir.clone().normalize().multiplyScalar(len);
    if (instant || reduced()) { aim.copy(c); if (ctl) ctl.target.copy(c); v.cam.position.copy(d).add(c); target = null; aimTo = null; if (ctl) ctl.update(); }
    else { target = d; aimTo = c; }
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
      const k = 1 - Math.exp(-dt / 160), c = ctl ? ctl.target : aim;
      if (aimTo) { c.lerp(aimTo, k); if (c.distanceTo(aimTo) < 0.005) { c.copy(aimTo); } }
      const r = rel().lerp(target, k);
      v.cam.position.copy(r).add(c);
      if (r.distanceTo(target) < 0.01 && (!aimTo || c.equals(aimTo))) { v.cam.position.copy(target).add(c); target = null; if (aimTo) aim.copy(aimTo); aimTo = null; }
      need = true;
    }
    if (ctl) ctl.dampingFactor = 1 - Math.pow(1 - DAMP, dt / 16.7);   // damping per unit of time, not per frame: a slow (software-GL) device settles as fast as a 60 Hz one
    if (ctl && ctl.update()) need = true;
    if (st.ready && cfg.frame && cfg.frame(v, t, anim)) need = true;
    if (!need) {                                   // nothing moved: after a few idle frames stop the loop (kick() restarts it)
      if (++idle >= IDLE_FRAMES && !drag) { renderer.setAnimationLoop(null); st.running = false; }
      return;
    }
    idle = 0; dirty = false; st.draws++;
    renderer.render(v.scene, v.cam);
    if (cfg.after) cfg.after(v);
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
  function state() {
    const c = v.cam, base = { created: st.created, ready: st.ready, failed: st.failed, running: st.running, frames: st.frames, draws: st.draws, contexts: st.contexts, lost: st.lost,
      hasContext: !!renderer, animating: performance.now() < animUntil, autoRotate: !!(ctl && ctl.autoRotate),
      cam: c ? c.position.toArray().map(x => +x.toFixed(3)) : null, dist: c ? +rel().length().toFixed(3) : null };
    return Object.assign(base, cfg.state ? cfg.state(v) : {});
  }
  function destroy() { destroyed = true; if (io) io.disconnect(); if (io2) io2.disconnect(); if (ro) ro.disconnect(); live.delete(v); teardown(); el.classList.remove('h3d'); stage.remove(); const c = el.querySelector('.h3d-credit'); if (c) c.remove(); }
  live.add(v);
  // start lazily (after the caller has wrapped the core in its API)
  queueMicrotask(() => {
    if (destroyed) return;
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
  });
  return v;
}
