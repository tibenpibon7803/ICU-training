/*!
 * Stroke actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/neuro/journey-actors-stroke.js';   // also loads the cardio actors (dyHeart)
 * Illustrative, not to scale. The brain and its arteries: assets/3d/brain.glb (Z-Anatomy / BodyParts3D, CC BY-SA 4.0), loaded through
 * assets/cardio/brain3d.js and recolored here. Everything else is procedural.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   skBrain   glass brain with its arteries. +x = the patient's left.
 *             ride (0..1 a clot travels up the left carotid into the left MCA), dry (0..1 left MCA branches lose their blood), core (0..1), risk (0..1 the area
 *             at risk), flow (0..1 light running in the left MCA), bleed (0..1.6 right putamen), swell (0..1 yellow swelling), press (0..1 brainstem under
 *             pressure), calm (0..1 soft healthy glow)
 *             anchors: center, neck, clot, core, risk, bleed, stem, lmca
 *   skTissue  a sheet of brain cells around one artery branch. lack (0..1), core (0..1), save (0..1 the area at risk recovers)
 *             anchors: center, core, edge, artery
 *   skVessel  the blocked artery, cut open. clot (0..1), open (0..1 blood runs again), drug (0..1), loosen (0..1), stent (0..1 in place), grip (0..1 it
 *             opens inside the clot), pull (0..1 both leave)      anchors: center, clot, before, after, stent
 *   skSmall   a small deep artery. force (0..1 hard pulse), burst (0..1), jet (0..1), pool (0..1), plug (0..1)     anchors: center, weak, pool, plug
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Journey } from '../shock/journey3d.js';
import '../cardio/journey-actors-cardio.js';
import { load } from '../cardio/brain3d.js';

const { registerActor, BaseActor } = Journey;
const { CurveTable, CellFlow, GlowPoints, makeWallMaterial, deformSphere, rng, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fract = (x) => x - Math.floor(x);
const crv = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => p.isVector3 ? p : V3(p)), false, 'centripetal');
const solid = (color, emissive, ei = 0.5, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: ei, roughness: 0.35, clearcoat: 0.7 }, o));
const glassy = (color, emissive, op, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: 0.5, roughness: 0.15, clearcoat: 1, transparent: true, opacity: op, depthWrite: false }, o));
const tube = (c, r, m, seg = 90, rad = 24) => new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, rad, false), m);
const inst = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m; };
const lumpy = (r, seed, amp = 0.16, seg = 40) => deformSphere(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), (d, o) => o.copy(d).multiplyScalar(r * (1 + amp * Math.sin(3 * d.x + seed) * Math.sin(4 * d.y + 2 * seed) + amp * 0.7 * Math.sin(6 * d.z + seed) * Math.sin(5 * d.x + 1))));
const UP = new THREE.Vector3(0, 1, 0);
// one brain cell: a round body with thin arms
function cellGeo() {
  const parts = [new THREE.SphereGeometry(1, 14, 10)], q = new THREE.Quaternion();
  [[1, 0.5, 0.2], [-0.9, 0.7, 0.3], [0.2, -1, 0.3], [-0.8, -0.7, 0.2], [0.3, 1, 0.1], [0.9, -0.6, 0.4]].forEach((d, i) => { const v = V3(d).normalize(), l = 2.4 + (i % 3) * 0.5; parts.push(new THREE.CylinderGeometry(0.05, 0.28, l, 6).applyQuaternion(q.setFromUnitVectors(UP, v)).translate(v.x * (0.8 + l / 2), v.y * (0.8 + l / 2), v.z * (0.8 + l / 2))); });
  return mergeGeometries(parts);
}
const AX = [0, 1, 2, 3, 4, 5, 6].map((i) => new THREE.Vector3(hash(i) - 0.5, hash(i + 20) - 0.5, hash(i + 40) - 0.5).normalize());
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color();

/* ============================================================ skBrain */
const GLASS_VS = `attribute float aW; varying float vW; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ vW = aW; vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const GLASS_FS = `uniform vec3 uBase, uC; uniform float uCore, uRisk, uR, uT, uCalm; varying float vW; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.6); float lit = 0.5 + 0.5 * max(0.0, dot(normalize(vN), normalize(vec3(0.3, 0.8, 0.6))));
  vec3 c = uBase * (0.35 + 0.75 * lit); float a = 0.07 + 0.5 * f; float w = clamp(vW * 1.2, 0.0, 1.0);
  float core = w * (1.0 - smoothstep(uCore * uR - 0.35, uCore * uR + 0.1, distance(vP, uC))) * step(0.01, uCore);
  float risk = w * uRisk * (0.8 + 0.2 * sin(uT * 2.4));
  c = mix(c, vec3(1.0, 0.62, 0.12) * (0.5 + 0.6 * lit), risk * 0.9); a = mix(a, 0.36 + 0.35 * f, risk);
  c = mix(c, vec3(0.16, 0.10, 0.24) * (0.6 + 0.8 * lit) + vec3(0.25, 0.12, 0.4) * f, core); a = mix(a, 0.86, core);
  c += vec3(1.0, 0.45, 0.35) * f * uCalm * 0.25;
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
class SkBrain extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { ride: 0, dry: 0, core: 0, risk: 0, flow: 0, bleed: 0, swell: 0, press: 0, calm: 0 });
    this.K = cfg.size || 40; this.g = new THREE.Group(); this.group.add(this.g);
    this.wait = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), glassy('#f2b8ac', '#5a2018', 0.16)); this.wait.scale.set(2.7, 2.6, 3.5); this.wait.position.y = 0.7; this.g.add(this.wait);
    const v = (n, x, y, z) => { this.anchors[n] = new THREE.Vector3(x, y, z); };
    v('center', 0, 0.4, 0); v('neck', 0.9, -4.6, 0.6); v('clot', 1, -0.2, 1.2); v('core', 1.4, 0.5, 0.9); v('risk', 2.5, 1.6, 0.4); v('bleed', -1.1, 0.42, 0.68); v('stem', 0, -1.4, 0); v('lmca', 1, -0.2, 1.2);
    this.dead = false; load().then((m) => { if (!this.dead) this.build(m); }).catch(() => { /* the glass shape stays */ });
  }
  build({ scene, pts }) {
    const K = this.K, c = pts.center, G = this.g, to = (p) => new THREE.Vector3((p[0] - c[0]) * K, (p[2] - c[2]) * K, -(p[1] - c[1]) * K), S = this.ctx.shared;
    G.remove(this.wait); scene.updateMatrixWorld(true);
    const at = to(pts.site.mca_l), U = this.U = { uBase: { value: new THREE.Color('#ffc4b6') }, uC: { value: at.clone().add(new THREE.Vector3(-0.1, 0.5, -0.2)) }, uR: { value: 2.1 }, uCore: { value: 0 }, uRisk: { value: 0 }, uT: { value: 0 }, uCalm: { value: 0 } };
    const glass = this.glass = new THREE.ShaderMaterial({ uniforms: U, vertexShader: GLASS_VS, fragmentShader: GLASS_FS, transparent: true, depthWrite: false });
    this.art = solid('#d8262c', '#5a0508', 0.55); this.dryM = solid('#d8262c', '#5a0508', 0.55); this.stem = glassy('#e8b0a4', '#6a1a10', 0.42); this.deep = glassy('#d0989a', '#3a1010', 0.4); this.vent = glassy('#74c0fc', '#0b3a6a', 0.26); this.mov = [];
    const cR = [new THREE.Color('#d8262c'), new THREE.Color('#5a0508'), new THREE.Color('#8d93a0'), new THREE.Color('#14161a')]; this.cR = cR;
    scene.traverse((o) => {
      if (!o.isMesh) return; const id = o.name.replace(/\.\d+$/, ''); if (id === 'sah') return;
      const src = o.geometry, n = src.attributes.position.count, pos = new Float32Array(n * 3), w = new Float32Array(n), wa = src.attributes._wa;
      for (let i = 0; i < n; i++) { _p.fromBufferAttribute(src.attributes.position, i).applyMatrix4(o.matrixWorld); pos[i * 3] = (_p.x - c[0]) * K; pos[i * 3 + 1] = (_p.y - c[2]) * K; pos[i * 3 + 2] = (_p.z + c[1]) * K; if (id === 'hemi_l' && wa) w[i] = wa.getComponent(i, 1) + wa.getComponent(i, 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aW', new THREE.BufferAttribute(w, 1)); if (src.index) g.setIndex(new THREE.BufferAttribute(src.index.array.slice(), 1)); g.computeVertexNormals();
      const k = /^(hemi|cbl)_/.test(id) ? 'glass' : /^(mid|pons|med)_/.test(id) ? 'stem' : /^deep_/.test(id) ? 'deep' : id === 'vent' ? 'vent' : /^(mcas|mcai|lsa)_l$/.test(id) ? 'dryM' : 'art';
      const m = new THREE.Mesh(g, this[k]); m.renderOrder = { glass: 6, stem: 4, deep: 3, vent: 3 }[k] || 1; G.add(m); if (k === 'vent' || k === 'deep') this.mov.push(m);
    });
    // the way of the clot: neck, carotid, M1
    const ic = pts.lines.ica_l.map(to), mc = pts.lines.mca_l.map(to), i0 = ic[0], nk = [[0.55, -9, 1.5], [0.5, -7, 0.9], [0.3, -5, 0.2], [0.1, -3, -0.2], [0.02, -1.4, -0.05]].map((d) => i0.clone().add(new THREE.Vector3(d[0], d[1], -d[2]))), way = crv(nk.concat(ic, mc));
    const mir = (p) => new THREE.Vector3(-p.x, p.y, p.z), neckL = crv(nk.concat([i0])), neckR = crv(nk.concat([i0]).map(mir)), T = this.way = new CurveTable(way, 400);
    this.neckM = glassy('#d8262c', '#5a0508', 0.42); [neckL, neckR].forEach((q) => { const m = tube(q, 0.16, this.neckM, 70, 18); m.renderOrder = 5; G.add(m); });
    // stop halfway along M1
    let best = 1, bd = 1e9; const q = mc[Math.floor(mc.length * 0.45)]; for (let i = 0; i <= 400; i++) { T.sample(i / 400, _p); const d = _p.distanceTo(q); if (d < bd) { bd = d; best = i / 400; } } this.stop = best;
    this.clotM = new THREE.Mesh(lumpy(1, 2.2, 0.18, 24), solid('#5a0a16', '#7a0a14', 0.9, { roughness: 0.6 })); G.add(this.clotM); this.halo = new GlowPoints(1, this.ctx, { color: '#ff5a4a', size: 1.7 }); G.add(this.halo.points);
    this.run = new GlowPoints(70, this.ctx, { color: '#ffb0a0', size: 0.2 }); G.add(this.run.points);
    const b = to(pts.site.putamen_r); this.bl = new THREE.Mesh(lumpy(0.62, 1.1, 0.14, 48), solid('#c01020', '#b00010', 1.1, { roughness: 0.45 })); this.bl.position.copy(b); this.bl.renderOrder = 2; G.add(this.bl);
    this.ed = new THREE.Mesh(lumpy(0.86, 2.4, 0.1, 36), glassy('#ffe066', '#5a4400', 0.16)); this.ed.position.copy(b); this.ed.renderOrder = 5; G.add(this.ed);
    this.stopP = T.sample(best, new THREE.Vector3()); const A = this.anchors; A.clot = () => this.clotM.position; A.lmca = this.stopP.clone(); A.neck = nk[2].clone(); A.bleed = b.clone().add(new THREE.Vector3(0, 0.3, 0.5)); A.core = this.U.uC.value.clone(); A.risk = to(pts.site.strip_arm_l); A.stem = to(pts.site.pons).add(new THREE.Vector3(0, -0.3, 0.3)); this.ok = true;
  }
  update(dt, ctx) {
    if (!this.ok) return; const p = this.p, t = ctx.time, U = this.U, pu = 0.5 + 0.5 * Math.cos(clamp(ctx.beat.phase || 0) * TAU);
    U.uT.value = t; U.uCore.value = clamp(p.core); U.uRisk.value = clamp(p.risk); U.uCalm.value = clamp(p.calm);
    const d = clamp(p.dry); this.dryM.color.copy(this.cR[0]).lerp(this.cR[2], d); this.dryM.emissive.copy(this.cR[1]).lerp(this.cR[3], d); this.art.emissiveIntensity = 0.45 + 0.35 * pu;
    const r = clamp(p.ride), on = r > 0.002 && r <= 1; this.clotM.visible = on; if (on) { this.way.sample(r * this.stop, this.clotM.position); const s = lerp(0.15, 0.1, smooth((r - 0.6) * 3)); this.clotM.scale.set(s, s, s); this.clotM.rotation.y = r * 14; }
    this.halo.setPos(0, this.clotM.position); this.halo.alpha[0] = 0.75; this.halo.commit(on ? 1 : 0); this.halo.points.visible = on;
    const f = clamp(p.flow); this.run.points.visible = f > 0.01; let k = 0; if (f > 0.01) for (let i = 0; i < 70 * f; i++) { const u = fract(hash(i) + t * 0.11); this.way.sample(u, _p); this.run.setPos(k, _p); this.run.alpha[k++] = 0.9 * Math.min(1, u * 8, (1 - u) * 8); } this.run.commit(k);
    const b = Math.max(0, p.bleed), sw = clamp(p.swell); this.bl.visible = b > 0.01; this.bl.scale.setScalar(Math.max(0.01, Math.cbrt(b)) * (1 + 0.015 * pu)); this.ed.visible = sw > 0.01 && b > 0.01; this.ed.scale.setScalar(Math.max(0.01, Math.cbrt(Math.max(b, 0.05)) * lerp(0.8, 1.15, sw))); this.ed.material.opacity = 0.16 * sw;
    const pr = clamp(p.press); this.mov.forEach((m) => { m.position.x = 0.32 * pr; }); this.stem.emissive.setRGB(lerp(0.15, 1, pr * (0.6 + 0.4 * Math.sin(t * 4))), 0.05, 0.03); this.stem.emissiveIntensity = lerp(0.5, 1.3, pr); this.stem.opacity = lerp(0.42, 0.7, pr);
  }
}
registerActor('skBrain', (c, x) => new SkBrain(c, x));

/* ============================================================ skTissue */
class SkTissue extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { lack: 0, core: 0, save: 0 }); const G = this.group, N = this.N = ctx.quality && ctx.quality.cells < 0.7 ? 130 : 190, r = rng(8), L = this.L = [], D = 5;
    for (let i = 0; i < N; i++) { const a = i * 2.39996, R = 10.5 * Math.sqrt((i + 0.6) / N); L.push({ p: new THREE.Vector3(Math.cos(a) * R + (r() - 0.5) * 0.7, Math.sin(a) * R * 0.72 + (r() - 0.5) * 0.7, (r() - 0.5) * 3.4), r: R / 10.5, s: 0.3 + r() * 0.12, h: r() * TAU, d: [] }); for (let k = 0; k < D; k++) L[i].d.push(new THREE.Vector3(r() - 0.5, r() - 0.5, (r() - 0.5) * 0.6).normalize()); }
    const mk = () => solid('#ffffff', '#000000', 0, { roughness: 0.4 }); this.so = inst(deformSphere(new THREE.SphereGeometry(1, 16, 12), (d, o) => o.copy(d).multiplyScalar(1 + 0.16 * Math.sin(5 * d.x) * Math.sin(5 * d.y))), mk(), N); this.de = inst(new THREE.CylinderGeometry(0.018, 0.09, 1, 6), mk(), N * D); G.add(this.so, this.de); this.D = D;
    this.gl = new GlowPoints(N, ctx, { color: '#ffffff', size: 1.4 }); G.add(this.gl.points);
    this.C = { ok: new THREE.Color('#ff9fb0'), risk: new THREE.Color('#ffb02e'), dead: new THREE.Color('#40364e') };
    const c = crv([[-14, 7.5, -2.6], [-8, 4.4, -2.2], [-3.4, 1.6, -2.2], [0, 0, -2.2], [4.5, -1.6, -2.2], [9, -4.6, -2.4], [14, -6, -2.6]]), T = this.T = new CurveTable(c, 160), m = this.wm = makeWallMaterial({ R: 0.62, length: T.length, color: '#c8202e', emissive: '#48060c', side: THREE.FrontSide, opacity: 0.45, fresAmt: 0.8, waveLen: 8 }); const w = tube(c, 0.62, m, 120, 22); w.renderOrder = 5; G.add(w);
    this.F = new CellFlow({ table: T, R: 0.62, max: 150, geo: ctx.shared.rbcGeo, mat: ctx.shared.rbcMat, scale: [0.24, 0.32], fill: 0.7, seed: 4 }); G.add(this.F.mesh);
    this.anchors = { center: new THREE.Vector3(0, 0, 0), core: new THREE.Vector3(0.4, 0.4, 1.4), edge: new THREE.Vector3(5.2, 2.6, 1.4), artery: new THREE.Vector3(-6.2, 3.6, -1.6) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, lack = clamp(p.lack), core = clamp(p.core), save = clamp(p.save), D = this.D; let k = 0;
    this.F.update(dt, lerp(4, 0.15, lack * (1 - save)), lerp(1, 0.35, lack * (1 - save))); this.wm.userData.u.uPhase.value += dt * 5;
    for (let i = 0; i < this.N; i++) {
      const c = this.L[i], dead = smooth((core * 0.62 - c.r) * 9), risk = clamp(smooth((lack * 0.95 - c.r) * 7) * (1 - save)) * (1 - dead), fl = 0.55 + 0.45 * Math.sin(t * 5 + c.h * 9) * Math.sin(t * 2.1 + c.h);
      _c.copy(this.C.ok).lerp(this.C.risk, risk).lerp(this.C.dead, dead); this.so.setColorAt(i, _c); const s = c.s * (1 - 0.35 * dead + 0.18 * risk), y = c.p.y + 0.06 * Math.sin(t * 0.9 + c.h) * (1 - dead); _s.set(s, s, s); _q.setFromAxisAngle(UP, c.h); _m.compose(_p.set(c.p.x, y, c.p.z), _q, _s); this.so.setMatrixAt(i, _m);
      for (let j = 0; j < D; j++) { const d = c.d[j], l = (0.95 + 0.25 * hash(i * 7 + j)) * (1 - 0.55 * dead), n = i * D + j; _q.setFromUnitVectors(UP, d); _s.set(1, l, 1); _m.compose(_p.set(c.p.x + d.x * (s + l / 2 - 0.1), y + d.y * (s + l / 2 - 0.1), c.p.z + d.z * (s + l / 2 - 0.1)), _q, _s); this.de.setMatrixAt(n, _m); this.de.setColorAt(n, _c); }
      const beat = Math.pow(Math.max(0, Math.sin(t * 1.6 + c.h * 3)), 8), a = (1 - dead) * lerp(0.12 + 0.6 * beat, 0.38 * fl, risk); if (a > 0.02) { _p.set(c.p.x, y, c.p.z + 0.3); this.gl.setPos(k, _p); this.gl.setColor(k, risk > 0.5 ? this.C.risk : this.C.ok); this.gl.alpha[k++] = a; }
    }
    this.gl.commit(k); [this.so, this.de].forEach((m) => { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; });
  }
}
registerActor('skTissue', (c, x) => new SkTissue(c, x));

/* ============================================================ skVessel */
class SkVessel extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { clot: 0, open: 0, drug: 0, loosen: 0, stent: 0, grip: 0, pull: 0 }); const G = this.group, S = ctx.shared, R = this.R = 2.3;
    const c = crv([[-24, -1.6, 0], [-15, -0.6, 0], [-7, 0.2, 0], [0, 0.4, 0], [7, 0.1, 0], [15, 1.0, 0], [24, 2.6, 0]]), T = this.T = new CurveTable(c, 240);
    const w = this.wm = makeWallMaterial({ R, length: T.length, color: '#d0303c', emissive: '#48060c', side: THREE.BackSide, fresAmt: 0.5, waveLen: 14 }), f = this.fm = makeWallMaterial({ R, length: T.length, color: '#ff8a90', emissive: '#30040a', side: THREE.FrontSide, opacity: 0.17, fresAmt: 0.9, waveLen: 14 });
    G.add(tube(c, R, w, 200, 44)); const fr = tube(c, R * 1.02, f, 200, 44); fr.renderOrder = 8; G.add(fr);
    const mk = (max, u0, u1, seed) => { const F = new CellFlow({ table: T, R, max, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.42, 0.56], fill: 0.82, seed, u0, u1 }); G.add(F.mesh); return F; }; this.all = mk(420, 0, 1, 3); this.up = mk(230, 0, 0.46, 9);
    // the clot: dark mass, trapped cells, fibrin threads
    const K = this.K = new THREE.Group(); G.add(K); this.cm = solid('#6a0c18', '#3a0208', 0.7, { roughness: 0.55, transparent: true }); const ms = new THREE.Mesh(lumpy(1, 1.7, 0.13, 56), this.cm); ms.scale.set(2.9, 2.02, 2.02); K.add(ms);
    const r = rng(12), tr = inst(S.rbcGeo, S.rbcMat, 90); for (let i = 0; i < 90; i++) { const a = r() * TAU, b = Math.acos(2 * r() - 1), q = 0.93 + r() * 0.12; _p.set(Math.cos(a) * Math.sin(b) * 2.95 * q, Math.cos(b) * 2.05 * q, Math.sin(a) * Math.sin(b) * 2.05 * q); _q.setFromAxisAngle(new THREE.Vector3(r(), r(), r()).normalize(), r() * 6); _s.setScalar(0.4 + r() * 0.12); _m.compose(_p, _q, _s); tr.setMatrixAt(i, _m); tr.setColorAt(i, _c.set(i % 3 ? '#8a1220' : '#b3202c')); } K.add(tr); this.tr = tr;
    this.fib = new THREE.Group(); K.add(this.fib); this.fiM = solid('#ffe3b8', '#7a4a18', 0.6, { transparent: true }); for (let i = 0; i < 16; i++) { const pt = []; for (let j = 0; j < 5; j++) { const a = r() * TAU, b = Math.acos(2 * r() - 1); pt.push([Math.cos(a) * Math.sin(b) * 3.15, Math.cos(b) * 2.2, Math.abs(Math.sin(a) * Math.sin(b)) * 2.2]); } this.fib.add(tube(crv(pt), 0.045, this.fiM, 40, 6)); }
    // stent retriever on its wire
    const X = this.X = new THREE.Group(); G.add(X); const st = solid('#e6edf5', '#6a7a90', 0.35, { metalness: 0.75, roughness: 0.22 }); this.mesh = new THREE.Group(); X.add(this.mesh); for (let k = 0; k < 12; k++) { const q = []; for (let j = 0; j <= 48; j++) { const u = j / 48, a = (k < 6 ? 1 : -1) * u * TAU * 1.5 + (k % 6) / 6 * TAU, rr = Math.min(1, u * 5, (1 - u) * 9 + 0.25); q.push([lerp(-3.9, 3.7, u), Math.cos(a) * rr, Math.sin(a) * rr]); } this.mesh.add(tube(crv(q), 0.06, st, 90, 6)); }
    const wi = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 24, 10), st); wi.rotation.z = Math.PI / 2; wi.position.x = -15.8; X.add(wi); const ca = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 20, 24, 1, true), solid('#3d8fd6', '#0b3a6a', 0.5, { side: THREE.DoubleSide })); ca.rotation.z = Math.PI / 2; ca.position.x = -16.4; X.add(ca);
    this.dr = new GlowPoints(150, ctx, { color: '#7dffb0', size: 0.55 }); G.add(this.dr.points); this.bits = inst(new THREE.IcosahedronGeometry(0.2, 0), this.cm, 26); G.add(this.bits);
    this.anchors = { center: new THREE.Vector3(0, 0.4, 0), clot: () => _p.copy(K.position).add(_s.set(0, 1.5, 1.6)).clone(), before: new THREE.Vector3(-7.4, 0.8, 1.8), after: new THREE.Vector3(7.4, 0.8, 1.8), stent: () => X.position.clone().add(new THREE.Vector3(-3.2, 0.7, 1.8)) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, op = clamp(p.open), cl = clamp(p.clot), lo = clamp(p.loosen), pu = clamp(p.pull), P = _p;
    [this.wm, this.fm].forEach((m) => { m.userData.u.uPhase.value += dt * 4; }); this.all.mesh.visible = op > 0.01; this.all.update(dt, 7 * op, op); this.up.mesh.visible = op < 0.98; this.up.update(dt, 0.35 * (1 - op), 1 - op);
    const x = lerp(0, -23, pu * pu), y = 0.4 - 0.0035 * x * x, s = lerp(1, 0.8, lo); this.K.visible = cl > 0.01 && pu < 0.98; this.K.position.set(x, y, 0); this.K.scale.set(Math.max(0.01, cl) * s, Math.max(0.01, cl) * s * (1 + 0.012 * Math.sin(t * 5)), Math.max(0.01, cl) * s); this.K.rotation.x = 0.05 * lo * Math.sin(t * 2.2);
    this.fib.visible = lo < 0.97; this.fiM.opacity = 1 - lo; this.cm.opacity = lerp(1, clamp(p.grip) > 0 ? 0.55 : 0.86, Math.max(lo * 0.6, clamp(p.grip)));
    const st = clamp(p.stent); this.X.visible = st > 0.01 && pu < 0.99; this.X.position.set(lerp(-26, 0, smooth(st)) + x, y, 0); const g = lerp(0.42, 1.62, clamp(p.grip)); this.mesh.scale.set(1, g, g);
    const d = clamp(p.drug); let k = 0; if (d > 0.01) for (let i = 0; i < 150 * d; i++) { const u = fract(hash(i) + t * 0.09), e = u < 0.7 ? u / 0.7 : 1, a = hash(i + 9) * TAU, r = (0.3 + 0.65 * hash(i + 4)) * 2; P.set(lerp(-19, -3 + 4.6 * hash(i + 2), Math.sqrt(e)), 0, 0); const near = smooth((P.x + 6) / 4), ry = lerp(r, 2.15, near); P.y = 0.3 - 0.0035 * P.x * P.x + Math.cos(a) * ry; P.z = Math.abs(Math.sin(a)) * ry * 0.95 + 0.1; this.dr.setPos(k, P); this.dr.alpha[k++] = Math.min(1, u * 9, (1 - u) * 5); } this.dr.points.visible = k > 0; this.dr.commit(k);
    this.bits.visible = lo > 0.05 && pu < 0.5; for (let i = 0; i < 26; i++) { const u = fract(hash(i + 60) + t * 0.12), a = hash(i + 3) * TAU, v = lo * smooth(u * 5) * smooth((1 - u) * 3); P.set(lerp(1.5, 12, u), 0.3 + Math.cos(a) * 1.6 * hash(i + 1), Math.sin(a) * 1.6 * hash(i + 1)); _q.setFromAxisAngle(UP, t + i); _s.setScalar(Math.max(0.001, v * (0.5 + hash(i)))); _m.compose(P, _q, _s); this.bits.setMatrixAt(i, _m); } this.bits.instanceMatrix.needsUpdate = true;
  }
}
registerActor('skVessel', (c, x) => new SkVessel(c, x));

/* ============================================================ skSmall */
class SkSmall extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { force: 0, burst: 0, jet: 0, pool: 0, plug: 0 }); const G = this.group, S = ctx.shared, R = this.R = 1.35;
    const c = crv([[-5, -13, -1], [-3.4, -7.5, -0.4], [-2.2, -3, 0], [-1.6, 0, 0], [-2.0, 3.4, 0], [-3.4, 7.6, -0.4], [-3.6, 13, -1]]), T = this.T = new CurveTable(c, 200), m = this.m = makeWallMaterial({ R, length: T.length, color: '#c8202e', emissive: '#48060c', side: THREE.DoubleSide, opacity: 0.66, fresAmt: 0.8, waveLen: 7 }); this.w = tube(c, R, m, 220, 40); this.w.renderOrder = 5; G.add(this.w);
    this.F = new CellFlow({ table: T, R, max: 260, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.36, 0.46], fill: 0.78, seed: 6 }); G.add(this.F.mesh);
    // weak spot: middle of the tube, on the +x side
    let bu = 0, bv = 0, bd = 1e9; const po = this.w.geometry.attributes.position, uv = this.w.geometry.attributes.uv, H = this.H = new THREE.Vector3(-1.6 + R, 0, 0.35); for (let i = 0; i < po.count; i++) { _p.fromBufferAttribute(po, i); const d = _p.distanceTo(H); if (d < bd) { bd = d; bu = uv.getX(i); bv = uv.getY(i); } } m.userData.u.uHole.value.set(bu, bv, 0.036, 0.13);
    this.bulge = new THREE.Mesh(lumpy(0.92, 0.6, 0.12, 30), glassy('#ff6a5a', '#7a0a08', 0.6)); this.bulge.position.copy(H).x -= 0.15; this.bulge.renderOrder = 6; G.add(this.bulge); this.gl = new GlowPoints(1, ctx, { color: '#ff7a4a', size: 4 }); this.gl.setPos(0, H); G.add(this.gl.points);
    this.N = 170; this.sp = inst(S.rbcGeo, S.rbcMat, this.N); for (let i = 0; i < this.N; i++) this.sp.setColorAt(i, _c.set(i % 3 ? '#c81826' : '#e2303a')); G.add(this.sp);
    this.pm = glassy('#8a0d18', '#4a0208', 0.86, { roughness: 0.4, depthWrite: true }); this.pool = new THREE.Mesh(lumpy(1, 1.4, 0.17, 60), this.pm); this.pool.renderOrder = 4; G.add(this.pool);
    const r = rng(17), n = this.nN = 90; this.nb = []; for (let i = 0; i < n; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 12; const v = new THREE.Vector3(Math.cos(a) * q + 2, Math.sin(a) * q, -2.6 - r() * 2.4); this.nb.push({ v, h: r() * 6, s: 0.26 + r() * 0.14 }); } this.ns = inst(cellGeo(), solid('#ffffff', '#2a0a10', 0.3), n); G.add(this.ns); this.C = [new THREE.Color('#ff9fb0'), new THREE.Color('#584a68')];
    this.pl = inst(lumpy(0.34, 0.9, 0.25, 12), solid('#ffe3b8', '#8a5a18', 0.7), 60); G.add(this.pl);
    this.anchors = { center: new THREE.Vector3(1, 0, 0), weak: H.clone().add(new THREE.Vector3(0.6, 0.5, 0.8)), pool: () => this.pool.position.clone().add(new THREE.Vector3(0.6, this.pool.scale.y * 0.45, this.pool.scale.z * 0.8)), plug: H.clone().add(new THREE.Vector3(0.5, 0.2, 1.4)) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, ph = clamp(ctx.beat.phase || 0), pu = Math.pow(Math.max(0, Math.cos(ph * Math.PI)), 3), fo = clamp(p.force), bu = clamp(p.burst), jet = clamp(p.jet), pl = clamp(p.plug), po = Math.max(0, p.pool), u = this.m.userData.u, H = this.H;
    u.uPhase.value += dt * 6; u.uPulseAmp.value = 0.03 + 0.1 * fo; u.uHoleOpen.value = bu; this.F.update(dt, lerp(3.4, 6.5, fo) * (1 - 0.35 * jet), 1);
    this.bulge.visible = bu < 0.5; this.bulge.scale.setScalar((0.55 + 0.45 * fo) * (1 + 0.14 * fo * pu)); this.gl.points.visible = fo > 0.05 && bu < 0.4; this.gl.alpha[0] = 0.5 * fo * (0.5 + 0.5 * pu); this.gl.commit(1);
    const s = Math.cbrt(po) * 4.1; this.pool.visible = po > 0.005; this.pool.scale.set(s * 0.98, s * 1.05, s * 0.8).multiplyScalar(1 + 0.012 * pu * jet); this.pool.position.set(H.x + 0.3 + s * 0.86, H.y - 0.25 * s * 0.3, 0.1);
    this.sp.visible = jet > 0.02; for (let i = 0; i < this.N; i++) { const q = fract(hash(i) + t * 0.55), a = hash(i + 5) * TAU, w = hash(i + 8) * 1.5, L = lerp(2.6, 6.5, hash(i + 2)); _p.set(H.x - 0.6 + q * L, H.y + Math.cos(a) * w * q * 1.6 - q * q * 0.5, H.z + Math.sin(a) * w * q); _q.setFromAxisAngle(AX[i % 7], i + t * 3); _s.setScalar(i / this.N < jet ? 0.42 * Math.min(1, q * 8, (1 - q) * 4) : 0.0001); _m.compose(_p, _q, _s); this.sp.setMatrixAt(i, _m); } this.sp.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < this.nN; i++) { const n = this.nb[i], dx = n.v.x - this.pool.position.x, dy = n.v.y - this.pool.position.y, d = Math.hypot(dx, dy) || 1, sh = smooth((s * 1.5 - d) / 2.5) * clamp(po * 3), k = Math.max(0, s * 1.12 - d) * 0.8; _p.set(n.v.x + dx / d * k, n.v.y + dy / d * k, n.v.z); _q.setFromAxisAngle(UP, n.h); _s.set(n.s * (1 + 0.2 * sh), n.s * (1 - 0.35 * sh), n.s); _m.compose(_p, _q, _s); this.ns.setMatrixAt(i, _m); this.ns.setColorAt(i, _c.copy(this.C[0]).lerp(this.C[1], sh)); } this.ns.instanceMatrix.needsUpdate = true; this.ns.instanceColor.needsUpdate = true;
    this.pl.visible = pl > 0.01; for (let i = 0; i < 60; i++) { const a = i * 2.4, r = Math.sqrt(i / 60) * 1.15, w = smooth((pl * 1.25 - i / 60) * 4); _p.set(H.x + 0.1 + 0.35 * hash(i), H.y + Math.cos(a) * r, H.z + Math.sin(a) * r).lerp(new THREE.Vector3(H.x + 5, H.y + Math.cos(a) * 5, 3), 1 - w); _q.setFromAxisAngle(UP, i); _s.setScalar(Math.max(0.001, w)); _m.compose(_p, _q, _s); this.pl.setMatrixAt(i, _m); } this.pl.instanceMatrix.needsUpdate = true;
  }
}
registerActor('skSmall', (c, x) => new SkSmall(c, x));
