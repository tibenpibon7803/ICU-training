/*!
 * Sepsis actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/multi/journey-actors-sepsis.js';   // also loads the cardio actors (hfBody)
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   sepBody   the hologram body (every hfBody param and anchor still works) with a brain, bigger kidneys and a small wound on one hand:
 *             hand (0..1 wound glow), alarm (0..1 orange signals: they start at the hand and spread through every vessel),
 *             kf, lf, bf (0..1 kidneys, lungs, brain fail), fix (0..1 organs glow back)        extra anchors: hand, blood, brainTop, kidneyL
 *   sepSkin   a block of skin, cut open, with a cut in the top and a small vessel below.
 *             germs (0..1 how many), wbc (0..1 white cells crawl up from the vessel), eat (0..1 germs are eaten), swell (0..1 red and warm),
 *             spill (0..1 germs and signals get into the vessel), pus (0..1 pocket), drain (0..1 the pocket is opened and empties), close (0..1 new skin)
 *             anchors: center, cut, germs, wbc, vessel, pocket, skin
 *   sepCap    INSIDE a tiny vessel, looking along it: the wall is made of flat cells.
 *             flow (cell speed), leak (0..1 gaps open, water runs out), clot (0..1 a net of threads catches red cells)      anchors: center, wall, gap, clot
 *   sepCell   one body cell with its power plants. o2 (0..1 oxygen arrives), use (0..1 power plants work), lac (0..1 lactate leaves)
 *             anchors: center, plant, o2, lac, nucleus
 *   sepKit    the first hour on one pole: cult, abx, fluid, press (0..1 each item arrives and runs)      anchors: center, cult, abx, fluid, press
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';
import { HfActors } from '../cardio/journey-actors-cardio.js';

const { registerActor, BaseActor } = Journey;
const { CurveTable, CellFlow, GlowPoints, makeWallMaterial, deformSphere, rng, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fract = (x) => x - Math.floor(x);
const crv = (pts) => new THREE.CatmullRomCurve3(pts.map(V3), false, 'centripetal');
const ends = (u, a = 0.08, b = 0.12) => smooth(u / a) * smooth((1 - u) / b);
const solid = (color, emissive, ei = 0.5, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: ei, roughness: 0.35, clearcoat: 0.8 }, o));
const glassy = (color, emissive, op, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: 0.5, roughness: 0.15, clearcoat: 1, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide }, o));
const inst = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m; };
const tube = (c, r, m, seg = 90, rad = 20) => new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, rad, false), m);
const softBox = (seg = 16) => deformSphere(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), (d, o) => { const e = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.45); return o.set(e(d.x), e(d.y), e(d.z)); });
const lumpy = (a, f, s = 26) => deformSphere(new THREE.SphereGeometry(1, s, Math.round(s * 0.75)), (d, o) => { const n = 1 + a * Math.sin(d.x * f + 1) * Math.sin(d.y * (f - 1) + 2) * Math.cos(d.z * f); return o.set(d.x * n, d.y * n, d.z * n); });
const FONT = 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/* ============================================================ sepBody */
class SepBody extends HfActors.HfBody {
  constructor(cfg, ctx) {
    super(cfg, ctx);
    for (const k of ['hand', 'alarm', 'kf', 'lf', 'bf', 'fix']) { this.defaults[k] = 0; if (this.p[k] == null) this.p[k] = 0; }
    this.kidneys.forEach((m) => { m.scale.setScalar(1.4); m.position.z = 0.2; });
    this.bM = solid('#f2a6b4', '#6a2030', 0.7);
    this.bG = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 72, 54), (d, o) => { const n = 1 + 0.05 * Math.sin(d.x * 13 + 3 * Math.sin(d.z * 5)) * Math.cos(d.y * 11 + 2 * Math.sin(d.x * 6)) - 0.12 * Math.exp(-d.x * d.x * 90) * (d.y > -0.2 ? 1 : 0); return o.set(d.x * 0.64 * n, d.y * 0.5 * n, d.z * 0.68 * n); }), this.bM); this.bG.position.set(0, 7.95, 0.1); this.group.add(this.bG);
    const HD = this.HD = new THREE.Vector3(-2.66, -0.75, 0.3);
    this.fist = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), glassy('#5ad1ff', '#1a6a9a', 0.22)); this.fist.position.set(-2.68, -1.05, 0.2); this.fist.scale.set(0.34, 0.5, 0.24); this.group.add(this.fist);
    this.wM = solid('#e03131', '#ff2a2a', 1.4); this.w = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.3, 4, 10), this.wM); this.w.position.set(-2.7, -1.0, 0.45); this.w.rotation.z = 0.5; this.group.add(this.w);
    this.wg = new GlowPoints(1, ctx, { color: '#ff5a3a', size: 2 }); this.wg.setPos(0, new THREE.Vector3(-2.7, -1.0, 0.6)); this.group.add(this.wg.points);
    // signals: up the arm to the heart, then out to the head, the lungs, the kidneys, the legs, the other arm
    const H = this.H, up = [[-2.68, -0.9, 0.3], [-2.55, 1.6, 0.3], [-2.2, 4.4, 0.3], [-1.2, 5.5, 0.35], [-0.1, 4.9, 0.4], [H.x, H.y, 0.7]];
    const to = [[[H.x, H.y, 0.7], [0.3, 5.2, 0.5], [0.24, 6.6, 0.4], [0.1, 8.0, 0.6]], [[H.x, H.y, 0.7], [0.9, 4.3, 0.6], [1.3, 5.2, 0.5]], [[H.x, H.y, 0.7], [-0.7, 4.3, 0.6], [-1.3, 5.2, 0.5]], [[H.x, H.y, 0.7], [0.1, 2.2, 0.6], [0.88, 0.95, 0.5]], [[H.x, H.y, 0.7], [-0.1, 2.0, 0.6], [-0.88, 0.95, 0.5]], [[H.x, H.y, 0.7], [0, 0.4, 0.4], [0.7, -1.4, 0.4], [0.82, -5.5, 0.3]], [[H.x, H.y, 0.7], [0, 0.4, 0.4], [-0.7, -1.4, 0.4], [-0.82, -5.5, 0.3]], [[H.x, H.y, 0.7], [1.2, 5.5, 0.4], [2.2, 4.4, 0.3], [2.62, -0.6, 0.3]]];
    this.T0 = new CurveTable(crv(up), 120); this.T1 = to.map((q) => new CurveTable(crv(q), 100));
    this.NA = 460; this.al = new GlowPoints(this.NA, ctx, { color: '#ff9a3a', size: 0.32 }); this.group.add(this.al.points); this._sp = new THREE.Vector3(); this._c = new THREE.Color();
    this.C = { kid: this.kidMat.color.clone(), dead: new THREE.Color('#4a4244'), brain: new THREE.Color('#f2a6b4'), fog: new THREE.Color('#5b5a68') };
    Object.assign(this.anchors, { hand: new THREE.Vector3(-2.7, -0.8, 0.6), blood: new THREE.Vector3(-0.2, 5.3, 0.7), brainTop: new THREE.Vector3(0.35, 8.0, 0.7), kidneyL: new THREE.Vector3(-1.2, 0.95, 0.5), lungL: new THREE.Vector3(1.5, 4.9, 0.6) });
  }
  update(dt, ctx) {
    super.update(dt, ctx); const p = this.p, t = ctx.time, P = this._sp, A = clamp(p.alarm), hd = clamp(p.hand), beat = 0.75 + 0.25 * Math.sin(t * 4);
    this.w.visible = this.wg.points.visible = hd > 0.02; this.w.scale.setScalar(0.4 + 0.6 * hd); this.wg.size[0] = 2.2 * hd * beat; this.wg.alpha[0] = hd; this.wg.commit(1);
    const kf = clamp(p.kf), lf = clamp(p.lf), bf = clamp(p.bf), fx = clamp(p.fix);
    this.kidMat.color.copy(this.C.kid).lerp(this.C.dead, kf * 0.92); if (kf > 0.05) this.kidMat.emissive.set('#5a0a0a'), this.kidMat.emissiveIntensity = 0.5 * beat * kf;
    this.bM.color.copy(this.C.brain).lerp(this.C.fog, bf * 0.9); this.bM.emissiveIntensity = lerp(0.7, 0.12, bf) + 0.25 * fx * beat;
    if (lf > 0.01) { this.lungMat.color.lerp(this._c.set('#6a7aa8'), lf * 0.7); this.lungWet.opacity = Math.max(this.lungWet.opacity, 0.7 * lf); this.lungs.forEach((L) => { L.w.visible = true; L.w.scale.set(1.06, 0.6 + 1.0 * lf, 1.1); L.w.position.y = 3.2 + 0.7 * lf; }); }
    let n = 0; for (let i = 0; i < this.NA && A > 0.01; i++) {
      const h = hash(i + 3), first = i % 4 === 0, need = first ? h * 0.35 : 0.3 + 0.7 * h; if (A < need) continue;
      const w = smooth((A - need) * 9), T = first ? this.T0 : this.T1[i % this.T1.length], u = fract(hash(i + 71) + t * (first ? 0.2 : 0.15)); T.sample(u, P);
      P.x += (hash(i + 5) - 0.5) * 0.34; P.y += (hash(i + 9) - 0.5) * 0.34; P.z += (hash(i + 13) - 0.5) * 0.3; this.al.setPos(n, P); this.al.alpha[n++] = 0.95 * w * ends(u, 0.06, 0.1);
    } this.al.commit(n);
  }
}
registerActor('sepBody', (c, x) => new SepBody(c, x));

/* a white cell: pale lumpy body, violet lobes */
function whiteCells(G, n) {
  const b = inst(lumpy(0.13, 5), new THREE.MeshPhysicalMaterial({ color: '#f4f6ff', emissive: '#6a7ac0', emissiveIntensity: 0.4, roughness: 0.3, clearcoat: 0.8, transparent: true, opacity: 0.5, depthWrite: false }), n);
  const nu = inst(new THREE.SphereGeometry(1, 14, 10), solid('#7048e8', '#2a1080', 0.8), n * 3); b.renderOrder = 6; G.add(nu, b);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), E = new THREE.Euler();
  return { put(i, v, s, t) { const w = 1 + 0.08 * Math.sin(t * 2.4 + i * 2); E.set(t * 0.3 + i, i * 1.7, t * 0.2); Q.setFromEuler(E); S.set(s * w, s / w, s); M.compose(v, Q, S); b.setMatrixAt(i, M); for (let j = 0; j < 3; j++) { const a = i + j * 1.5 + t * 0.2; P.set(v.x + Math.cos(a) * s * 0.36, v.y + Math.sin(a) * s * 0.36, v.z + 0.1 * s); S.setScalar(Math.max(0.0001, s * 0.34)); M.compose(P, Q, S); nu.setMatrixAt(i * 3 + j, M); } }, end() { b.instanceMatrix.needsUpdate = nu.instanceMatrix.needsUpdate = true; } };
}

/* ============================================================ sepSkin */
class SepSkin extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { germs: 0, wbc: 0, eat: 0, swell: 0, spill: 0, pus: 0, drain: 0, close: 0 }); const G = this.group, S = ctx.shared, W = 13, D = 5;
    // the surface: gentle waves with a V-shaped cut in the middle
    const top = (x, off) => { const wv = 0.16 * Math.sin(x * 1.1) + 0.1 * Math.sin(x * 2.3 + 1); const v = Math.max(0, 1 - Math.abs(x) / (1.35 - off * 0.12)); return 3 + wv * (1 - Math.min(1, v * 3)) - off - v * (3.3 - off * 0.35); };
    const slab = (a, b, mat) => { const s = new THREE.Shape(); let first = true; for (let i = 0; i <= 160; i++) { const x = lerp(-W, W, i / 160), y = a(x); if (first) { s.moveTo(x, y); first = false; } else s.lineTo(x, y); } for (let i = 160; i >= 0; i--) { const x = lerp(-W, W, i / 160); s.lineTo(x, b(x)); } const g = new THREE.ExtrudeGeometry(s, { depth: D, bevelEnabled: false }); g.translate(0, 0, -D); const m = new THREE.Mesh(g, mat); G.add(m); return m; };
    this.eM = solid('#e8b48e', '#5a2a12', 0.35, { roughness: 0.85, clearcoat: 0 }); this.dM = solid('#d97a78', '#4a1210', 0.45, { roughness: 0.75, clearcoat: 0.05 }); this.tM = solid('#f1c8a4', '#6a3a18', 0.35, { roughness: 0.9, clearcoat: 0 });
    slab((x) => top(x, 0), (x) => top(x, 0) - 0.32, this.tM); slab((x) => top(x, 0) - 0.32, (x) => top(x, 0) - 0.95 - 0.12 * Math.sin(x * 3.1), this.eM); slab((x) => top(x, 0) - 0.95 - 0.12 * Math.sin(x * 3.1), (x) => -4.4 + 0.25 * Math.sin(x * 0.9), this.dM);
    const fat = inst(new THREE.SphereGeometry(1, 20, 14), solid('#f3d27a', '#7a5210', 0.4), 60), M = this._m = new THREE.Matrix4(), Q = this._q = new THREE.Quaternion(), s = this._s = new THREE.Vector3(), P = this._P = new THREE.Vector3(); for (let i = 0; i < 60; i++) { const r = 0.85 + 0.35 * hash(i); P.set(-W + (i % 20) * 1.36 + 0.3 * hash(i + 4), -5 - Math.floor(i / 20) * 1.15, -0.6 - 0.5 * hash(i + 8)); s.setScalar(r); M.compose(P, Q, s); fat.setMatrixAt(i, M); } G.add(fat);
    // small vessel along the front face
    const vT = this.vT = new CurveTable(crv([[-15, -2.7, 0.5], [-7, -3.0, 0.6], [0, -2.7, 0.6], [7, -3.0, 0.6], [15, -2.7, 0.5]]), 160); this.vm = makeWallMaterial({ R: 0.95, length: vT.length, color: '#c8202e', emissive: '#48060c', opacity: 0.38, side: THREE.FrontSide, fresAmt: 0.9, waveLen: 9 });
    const vw = tube(vT.curve, 0.95, this.vm, 120, 28); vw.renderOrder = 5; G.add(vw); this.vf = new CellFlow({ table: vT, R: 0.95, max: 150, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.28, 0.36], fill: 0.7, seed: 8 }); G.add(this.vf.mesh);
    // germs: little grape bunches
    this.NG = 210; this.gm = inst(new THREE.SphereGeometry(1, 12, 9), solid('#8ce02a', '#3f8a00', 0.9), this.NG); G.add(this.gm); this.gp = []; const r = rng(5);
    for (let i = 0; i < this.NG; i++) { const c = Math.floor(i / 7), ca = hash(c + 2) * TAU, cr = Math.sqrt(hash(c + 40)) * 1; this.gp.push({ x: Math.cos(ca) * cr * lerp(0.7, 3.0, c / 30) + (r() - 0.5) * 0.42, y: -0.1 - 1.4 * hash(c + 90) * (c / 30) + Math.sin(ca) * cr * 0.6 + (r() - 0.5) * 0.42, z: 0.35 + 0.5 * hash(i + 6), o: c / 30, q: hash(c + 17), s: 0.15 + 0.05 * hash(i) }); }
    this.NW = 12; this.wc = whiteCells(G, this.NW);
    // pocket of pus
    this.pk = new THREE.Mesh(lumpy(0.06, 4, 40), solid('#f2e08a', '#8a7a10', 0.5, { roughness: 0.4 })); this.pk.position.set(0, -0.7, 0.2); G.add(this.pk); this.dr = new GlowPoints(70, ctx, { color: '#ffe97a', size: 0.5, normal: true }); G.add(this.dr.points);
    this.gc = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1, 0.1), solid('#dfe6ee', '#8a9ab0', 0.5)); // blade
    const bl = new THREE.Shape(); bl.moveTo(0, 0); bl.lineTo(0.5, 0.9); bl.lineTo(0.5, 2.0); bl.lineTo(-0.1, 2.0); bl.lineTo(-0.1, 0.3); this.bl = new THREE.Group(); const bm = new THREE.Mesh(new THREE.ExtrudeGeometry(bl, { depth: 0.08, bevelEnabled: false }), solid('#e9f0f8', '#7a8aa0', 0.6, { metalness: 0.6 })), bh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.4, 0.2), solid('#9fb2c8', '#3a4a60', 0.5)); bh.position.set(0.2, 3.6, 0.04); this.bl.add(bm, bh); G.add(this.bl);
    // new skin that fills the cut
    this.nw = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 40, 1), solid('#f7b9a2', '#8a3a28', 0.5)); this.nw.rotation.x = Math.PI; G.add(this.nw);
    this.warm = new GlowPoints(1, ctx, { color: '#ff3a1a', size: 12 }); this.warm.setPos(0, new THREE.Vector3(0, -0.4, 1.6)); G.add(this.warm.points);
    this.C = { d0: this.dM.color.clone(), d1: new THREE.Color('#e0382e'), e0: this.eM.color.clone(), e1: new THREE.Color('#e8705a') };
    this.anchors = { center: new THREE.Vector3(0, -0.6, 0), cut: new THREE.Vector3(0.9, 2.7, 0.4), germs: new THREE.Vector3(-1.2, 0.5, 1), wbc: new THREE.Vector3(2.9, -0.9, 1.4), vessel: new THREE.Vector3(-4.6, -3, 1.5), pocket: new THREE.Vector3(1.8, -0.9, 1.4), skin: new THREE.Vector3(-4.6, 2.7, 0.3) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._P, M = this._m, Q = this._q, s = this._s, g = clamp(p.germs), eat = clamp(p.eat), sp = clamp(p.spill), pu = clamp(p.pus), dr = clamp(p.drain), cl = clamp(p.close), sw = clamp(p.swell);
    this.dM.color.copy(this.C.d0).lerp(this.C.d1, sw * 0.75); this.dM.emissiveIntensity = 0.45 + 0.35 * sw; this.eM.color.copy(this.C.e0).lerp(this.C.e1, sw * 0.6); this.warm.points.visible = sw > 0.02; this.warm.alpha[0] = 0.3 * sw * (0.8 + 0.2 * Math.sin(t * 3)); this.warm.commit(1);
    Q.identity(); let k = 0; for (let i = 0; i < this.NG; i++) {
      const q = this.gp[i], a = smooth((g * 1.1 - q.o) * 7), e = 1 - smooth((eat * 1.15 - q.q) * 6), z = a * e; if (z < 0.02) continue; const dn = smooth(a), y0 = 4.2;
      P.set(q.x * dn + 0.05 * Math.sin(t * 3 + i), lerp(y0, q.y, dn) + 0.05 * Math.cos(t * 2.6 + i * 2), q.z); s.setScalar(q.s * (0.5 + 0.5 * z)); M.compose(P, Q, s); this.gm.setMatrixAt(k++, M);
    }
    // germs inside the vessel, carried away
    this.gm.count = Math.min(this.NG, k); let v = this.gm.count; for (let i = 0; i < 46 && sp > 0.02 && v < this.NG; i++) { if (i / 46 > sp) break; const u = fract(hash(i + 60) + t * 0.09); this.vT.sample(0.45 + u * 0.55, P); const r0 = 0.5; P.y += (hash(i + 3) - 0.5) * 2 * r0; P.z += 0.55; if (u < 0.12) P.y += (1 - u / 0.12) * 1.6; s.setScalar(0.15 * ends(u, 0.05, 0.1)); M.compose(P, Q, s); this.gm.setMatrixAt(v++, M); } this.gm.count = v; this.gm.instanceMatrix.needsUpdate = true;
    const wb = clamp(p.wbc); for (let i = 0; i < this.NW; i++) { const f = smooth((wb * 1.35 - i / this.NW * 0.6) * 1.6), x0 = lerp(-7, 7, hash(i + 21)), a = i / this.NW * TAU, rr = 1.1 + 1.1 * hash(i + 31); P.set(lerp(x0, Math.cos(a) * rr * 1.2, f) + 0.16 * Math.sin(t + i), lerp(-2.7, -0.3 + Math.sin(a) * rr * 0.75, f) + 0.1 * Math.cos(t * 1.2 + i), lerp(0.7, 1.25, f)); this.wc.put(i, P, Math.max(0.0001, 0.56 * smooth(wb * 6)), t); } this.wc.end();
    this.pk.visible = pu * (1 - dr) > 0.02; const pz = pu * (1 - dr); this.pk.scale.set(2.5 * pz + 0.01, 1.5 * pz + 0.01, 0.7 * pz + 0.01); this.pk.material.opacity = 1;
    let n = 0; for (let i = 0; i < 70 && dr > 0.02 && dr < 0.985; i++) { const u = fract(hash(i) + t * 0.35), y = -0.5 + 3.7 * Math.min(1, u * 1.6), o = Math.max(0, u - 0.6) * 9; P.set((hash(i + 4) - 0.5) * lerp(0.3, 1.2, Math.min(1, u * 1.6)) + o * (hash(i + 8) > 0.5 ? 1 : -1), y + 0.4 - o * o * 0.12 + 0.5 * hash(i + 14) * Math.min(1, u * 1.6), 0.7); this.dr.setPos(n, P); this.dr.alpha[n++] = 0.9 * ends(u, 0.06, 0.2) * smooth(dr * 8) * smooth((1 - dr) * 8); } this.dr.commit(n);
    const kn = dr > 0.001 && dr < 0.6 ? smooth(dr * 14) * smooth((0.6 - dr) * 8) : 0; this.bl.visible = kn > 0.02; this.bl.position.set(0.1, lerp(5, 0.4 + 0.5 * Math.sin(t * 2), kn), 0.9);
    this.nw.visible = cl > 0.02; this.nw.scale.set(1.36 * Math.sqrt(cl), 3.3 * cl + 0.01, 1.0); this.nw.position.set(0, -0.3 + 1.65 * cl, -0.55);
    this.vm.userData.u.uPhase.value = ctx.beat.phase * TAU; this.vm.userData.u.uScale.value = 1 + 0.25 * sw; this.vf.update(dt, 2.6, 0.9 * Math.max(0.6, ctx.quality.cells), 1 + 0.2 * sw);
  }
}
registerActor('sepSkin', (c, x) => new SepSkin(c, x));

/* ============================================================ sepCap: inside a tiny vessel */
class SepCap extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { flow: 1, leak: 0, clot: 0 }); const G = this.group, S = ctx.shared, R = this.R = 3.1, NX = 22, NA = 9, L = 44; this.L = L;
    this.tl = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NA; j++) this.tl.push({ x: (i - 2) * (L / NX), a: (j + (i % 2) * 0.5) / NA * TAU, h: hash(i * NA + j) });
    this.N = this.tl.length; this.tM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', emissive: '#4a0c12', emissiveIntensity: 0.75, roughness: 0.4, clearcoat: 0.7 }); this.t = inst(softBox(18), this.tM, this.N); this.nu = inst(new THREE.SphereGeometry(1, 14, 10), solid('#8a2a5a', '#3a0a2a', 0.7), this.N); G.add(this.t, this.nu);
    // blue tissue water outside the wall
    this.out = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.3, R + 1.3, L + 6, 40, 1, true), new THREE.MeshBasicMaterial({ color: '#123a78', side: THREE.BackSide })); this.out.rotation.z = Math.PI / 2; this.out.position.x = L / 2 - 4; G.add(this.out);
    const T = this.T = new CurveTable(crv([[-6, 0, 0], [8, 0.1, 0], [22, -0.1, 0], [40, 0, 0]]), 160); this.fl = new CellFlow({ table: T, R, max: 120, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.5, 0.66], fill: 0.72, seed: 12, core: 0.15 }); G.add(this.fl.mesh);
    // net of threads across the vessel, with red cells caught in it
    this.CX = 15; const lines = this.nt = new THREE.Group(), fM = this.fM = solid('#fff1c9', '#c9a24a', 0.75); for (let i = 0; i < 70; i++) { const a = hash(i) * TAU, b = a + lerp(1.7, 4.4, hash(i + 50)), x = (hash(i + 80) - 0.5) * 3.4, x2 = x + (hash(i + 20) - 0.5) * 2.4, c = crv([[x, Math.cos(a) * R, Math.sin(a) * R], [(x + x2) / 2 - 0.4, (Math.cos(a) + Math.cos(b)) * R * 0.5 + (hash(i + 7) - 0.5) * 2, (Math.sin(a) + Math.sin(b)) * R * 0.5 + (hash(i + 9) - 0.5) * 2], [x2, Math.cos(b) * R, Math.sin(b) * R]]); const m = tube(c, 0.026 + 0.028 * hash(i + 3), fM, 30, 6); m.userData.h = i / 70; lines.add(m); } lines.position.x = this.CX; G.add(lines);
    this.NC = 74; this.ct = inst(S.rbcGeo, S.rbcMat, this.NC); G.add(this.ct); this.NP = 60; this.pl = inst(lumpy(0.2, 6, 14), solid('#e9d8ff', '#6a4ab0', 0.6), this.NP); G.add(this.pl); const c = new THREE.Color(); for (let i = 0; i < this.NC; i++) { c.setHSL(0.99, 0.85, 0.24 + 0.08 * hash(i)); this.ct.setColorAt(i, c); }
    this.NW = 240; this.wt = new GlowPoints(this.NW, ctx, { color: '#7ec8ff', size: 0.34 }); G.add(this.wt.points);
    this.anchors = { center: new THREE.Vector3(6, 0, 0), wall: new THREE.Vector3(6.5, 1.9, -2.1), gap: new THREE.Vector3(6.6, -1.8, 2.2), clot: new THREE.Vector3(this.CX - 1, 0.7, 0) };
    this.col = { ok: new THREE.Color('#d8525a'), sick: new THREE.Color('#a0606a') };
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._P = new THREE.Vector3(); this._s = new THREE.Vector3(); this._ax = new THREE.Vector3(1, 0, 0); this._c = new THREE.Color(); this._e = new THREE.Euler();
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, M = this._m, Q = this._q, P = this._P, s = this._s, R = this.R, lk = clamp(p.leak), cl = clamp(p.clot), C = this._c;
    this.tl.forEach((q, i) => { const g = lk * (0.55 + 0.45 * q.h), k = 1 - 0.3 * g, br = 1 + 0.02 * Math.sin(ctx.beat.phase * TAU); Q.setFromAxisAngle(this._ax, q.a); P.set(q.x, Math.cos(q.a) * (R + 0.45) * br, Math.sin(q.a) * (R + 0.45) * br); s.set(1.03 * k, 0.34 + 0.16 * g, 1.2 * k); M.compose(P, Q, s); this.t.setMatrixAt(i, M); this.t.setColorAt(i, C.copy(this.col.ok).lerp(this.col.sick, g).offsetHSL(0, 0, (q.h - 0.5) * 0.06)); P.set(q.x, Math.cos(q.a) * (R + 0.16), Math.sin(q.a) * (R + 0.16)); s.set(0.4 * k, 0.12, 0.3 * k); M.compose(P, Q, s); this.nu.setMatrixAt(i, M); });
    [this.t, this.nu].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
    this.fl.update(dt, p.flow * 5 * (1 - 0.85 * cl), lerp(0.62, 0.25, cl) * Math.max(0.65, ctx.quality.cells));
    this.nt.children.forEach((m) => { const w = smooth((cl * 1.3 - m.userData.h) * 6); m.visible = w > 0.02; m.scale.set(1, w, w); });
    let k = 0; for (let i = 0; i < this.NC; i++) { const w = smooth((cl * 1.25 - 0.25 - i / this.NC) * 6); if (w < 0.02) continue; const r = R * 0.86 * Math.sqrt(hash(i + 11)), a = hash(i + 23) * TAU; P.set(this.CX - 0.4 - (1 - w) * 8 + (hash(i + 31) - 0.5) * 2.4, Math.cos(a) * r, Math.sin(a) * r); this._e.set(i, i * 2.1, i * 0.7); Q.setFromEuler(this._e); s.setScalar(0.6 * w); M.compose(P, Q, s); this.ct.setMatrixAt(k++, M); } this.ct.count = k; this.ct.instanceMatrix.needsUpdate = true;
    k = 0; for (let i = 0; i < this.NP; i++) { const w = smooth((cl * 1.2 - i / this.NP) * 6); if (w < 0.02) continue; const r = R * 0.92 * Math.sqrt(hash(i + 111)), a = hash(i + 123) * TAU; P.set(this.CX - 1.3 + (hash(i + 131) - 0.5) * 2, Math.cos(a) * r, Math.sin(a) * r); Q.identity(); s.setScalar(0.24 * w); M.compose(P, Q, s); this.pl.setMatrixAt(k++, M); } this.pl.count = k; this.pl.instanceMatrix.needsUpdate = true;
    let n = 0; for (let i = 0; i < this.NW && lk > 0.02; i++) { if (i / this.NW > lk) break; const q = this.tl[Math.floor(hash(i) * this.N)], f = fract(hash(i + 9) + t * 0.22), r = lerp(1.7, R + 1.15, smooth(f)), a = q.a + Math.PI / 9; P.set(q.x + 1.0 + f * 0.7, Math.cos(a) * r, Math.sin(a) * r); this.wt.setPos(n, P); this.wt.alpha[n++] = 0.9 * ends(f, 0.12, 0.2); } this.wt.commit(n);
  }
}
registerActor('sepCap', (c, x) => new SepCap(c, x));

/* ============================================================ sepCell: one cell and its power plants */
class SepCell extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { o2: 1, use: 1, lac: 0 }); const G = this.group; const R = this.R = 4.6;
    const sh = new THREE.Mesh(lumpy(0.035, 4, 60), glassy('#ffc9a8', '#7a3418', 0.2)); sh.scale.set(R * 1.12, R * 0.92, R * 0.9); sh.renderOrder = 8; G.add(sh);
    const nu = new THREE.Mesh(lumpy(0.04, 5, 40), solid('#8a5ac8', '#2a0a5a', 0.6)); nu.scale.setScalar(1.35); nu.position.set(0.1, 0.2, -1.2); G.add(nu);
    this.ms = []; const pos = [[-2.5, 1.6, 0.7, 0.4], [-2.8, -1.1, 0.8, -0.5], [-0.5, -2.4, 1.0, 0.15], [2.0, -1.9, 0.8, 0.7], [3.0, 0.3, 0.8, -0.6], [1.9, 2.1, 0.9, 0.3], [-0.4, 2.5, 0.8, -0.2]];
    pos.forEach((q, i) => { const g = new THREE.Group(), oM = glassy('#ff9a4a', '#a03a00', 0.4), iM = solid('#ffd27a', '#ff8a1a', 1.2); const o = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 1.1, 10, 24), oM); o.rotation.z = Math.PI / 2; o.renderOrder = 6; g.add(o); const pts = []; for (let k = 0; k <= 26; k++) pts.push([lerp(-0.92, 0.92, k / 26), (k % 2 ? 1 : -1) * 0.4 * Math.sqrt(1 - Math.pow(k / 13 - 1, 2) * 0.7), 0]); const w = tube(crv(pts), 0.075, iM, 130, 8); g.add(w); g.position.set(q[0], q[1], q[2]); g.rotation.z = q[3]; G.add(g); this.ms.push({ g, oM, iM, h: i / pos.length, p: V3(q.slice(0, 3)) }); });
    this.gl = new GlowPoints(pos.length, ctx, { color: '#ff9a2a', size: 3.4 }); this.ms.forEach((m, i) => this.gl.setPos(i, m.p.clone().add(new THREE.Vector3(0, 0, 0.6)))); G.add(this.gl.points);
    this.NO = 150; this.o = new GlowPoints(this.NO, ctx, { color: '#66c8ff', size: 0.5 }); G.add(this.o.points); this.NL = 110;
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), gr = x.createRadialGradient(48, 40, 4, 64, 64, 60); gr.addColorStop(0, '#f6ffb0'); gr.addColorStop(0.6, '#b3d41a'); gr.addColorStop(1, '#a3c412'); x.fillStyle = gr; x.beginPath(); x.arc(64, 64, 56, 0, TAU); x.fill(); x.fillStyle = '#263200'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 64' + FONT; x.fillText('L', 64, 68);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; this.lm = []; for (let i = 0; i < 26; i++) { const sm = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false })); sm.renderOrder = 10; G.add(sm); this.lm.push(sm); }
    this.C = { on: new THREE.Color('#ffd27a'), off: new THREE.Color('#4c4650'), oo: new THREE.Color('#ff9a4a'), of: new THREE.Color('#57525e') };
    this.anchors = { center: new THREE.Vector3(0, 0, 0), plant: new THREE.Vector3(-2.5, 2.0, 1.4), o2: new THREE.Vector3(-6.2, 0.6, 1.2), lac: new THREE.Vector3(5.6, -1.0, 1.4), nucleus: new THREE.Vector3(0.1, 0.6, 0.4) }; this._P = new THREE.Vector3();
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._P, us = clamp(p.use), ox = clamp(p.o2), la = clamp(p.lac);
    this.ms.forEach((m, i) => { const w = smooth((us * 1.25 - m.h * 0.9) * 3.2), b = 0.85 + 0.15 * Math.sin(t * 5 + i); m.iM.color.copy(this.C.off).lerp(this.C.on, w); m.iM.emissiveIntensity = 1.4 * w * b; m.oM.color.copy(this.C.of).lerp(this.C.oo, w); m.oM.emissiveIntensity = 0.5 * w; this.gl.alpha[i] = 0.4 * w * b; m.g.position.y = m.p.y + 0.08 * Math.sin(t * 0.8 + i); }); this.gl.commit(this.ms.length);
    let n = 0; for (let i = 0; i < this.NO; i++) { if (i / this.NO > ox) break; const f = fract(hash(i) + t * 0.12), m = this.ms[i % this.ms.length], ig = hash(i + 41) > us, y0 = lerp(-3.4, 3.4, hash(i + 5)), x = lerp(-9, ig ? 9 : m.p.x, f); P.set(x, ig ? y0 + 0.5 * Math.sin(f * 7 + i) : lerp(y0, m.p.y, smooth(f)), lerp(1.8, ig ? 2.2 : m.p.z + 0.3, f) + 0.3 * hash(i + 8)); this.o.setPos(n, P); this.o.alpha[n++] = 0.95 * ends(f, 0.08, 0.1); } this.o.commit(n);
    this.lm.forEach((s, i) => { const w = smooth((la * 1.1 - i / this.lm.length) * 6), f = fract(hash(i + 200) + t * 0.085), m = this.ms[i % this.ms.length]; s.visible = w > 0.02; if (!s.visible) return; s.position.set(lerp(m.p.x, 8.4 + hash(i), f), lerp(m.p.y, lerp(-3.4, 3, hash(i + 7)), f), 2.4); s.scale.setScalar(0.72); s.material.opacity = w * ends(f, 0.1, 0.12); });
  }
}
registerActor('sepCell', (c, x) => new SepCell(c, x));

/* ============================================================ sepKit: the first hour on one pole */
function label(lines, bg, ink) { const c = document.createElement('canvas'); c.width = 256; c.height = 160; const g = c.getContext('2d'); g.fillStyle = bg; g.beginPath(); g.roundRect(4, 4, 248, 152, 18); g.fill(); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((l, i) => { g.font = '800 ' + (lines.length > 1 || lines[0].length > 8 ? 44 : 54) + FONT; g.fillText(l, 128, 80 + (i - (lines.length - 1) / 2) * 56); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
class SepKit extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { cult: 0, abx: 0, fluid: 0, press: 0 }); const G = this.group, steel = solid('#b8c6d6', '#3a4a5e', 0.4, { metalness: 0.5 });
    const cyl = (r, h, m, x, y, z = 0) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), m); q.position.set(x, y, z); return q; };
    G.add(cyl(0.12, 13, steel, 0, 0.6)); const bar = cyl(0.1, 7.2, steel, 0, 6.8); bar.rotation.z = Math.PI / 2; G.add(bar);
    const mk = (tx, w, h, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false })); m.position.set(0, y, z); return m; };
    const item = (x, y) => { const g = new THREE.Group(); g.position.set(x, y, 0.2); G.add(g); g.userData.y = y; return g; };
    const bag = (g, w, h, col, em, tx) => { const s = new THREE.Mesh(softBox(34), glassy('#eef6ff', '#5a7a9a', 0.3)); s.scale.set(w, h, 0.45); s.renderOrder = 7; const f = new THREE.Mesh(softBox(30), solid(col, em, 0.6, { transparent: true, opacity: 0.85 })); f.scale.set(w * 0.9, h * 0.78, 0.36); f.position.y = -h * 0.14; g.add(f, s, mk(tx, w * 1.45, w * 0.9, 0, 0.52)); g.add(cyl(0.07, 0.7, steel, 0, h + 0.25)); return f; };
    const ab = this.ab = item(-2.7, 4.2), fl = this.fl = item(2.6, 3.8); this.abF = bag(ab, 1.15, 1.45, '#8ce0a8', '#1a8a4a', label(['Antibiotic'], '#0b7a3b', '#ffffff')); this.flF = bag(fl, 1.45, 2.1, '#8cc8ff', '#1a5aa8', label(['Fluid'], '#1864ab', '#ffffff'));
    const pr = this.pr = item(0, 0.1), box = new THREE.Mesh(softBox(34), solid('#e4ebf3', '#5a6a80', 0.35)); box.scale.set(1.5, 1.15, 0.6); pr.add(box, mk(label(['Pressor'], '#7a1f8a', '#ffffff'), 2.0, 1.25, 0.12, 0.66)); this.lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), solid('#51cf66', '#2bff5a', 1.5)); this.lamp.position.set(1.05, -0.78, 0.6); pr.add(this.lamp);
    const cu = this.cu = item(-4.4, -2.7); this.bt = [-0.75, 0.75].map((x, i) => { const g = new THREE.Group(); g.position.x = x; g.add(cyl(0.58, 1.9, glassy('#ffe9b0', '#7a5a10', 0.35), 0, 0), cyl(0.24, 0.6, glassy('#ffe9b0', '#7a5a10', 0.4), 0, 1.2), cyl(0.3, 0.32, solid(i ? '#f08c00' : '#1971c2', i ? '#7a4400' : '#0a3060', 0.6), 0, 1.6)); const f = cyl(0.5, 1, solid('#a3121c', '#5a0408', 0.7), 0, 0); g.add(f); cu.add(g); return f; }); cu.add(mk(label(['Cultures'], '#a61e2b', '#ffffff'), 2.3, 1.4, -1.9, 0.3));
    // lines run together and into the vein
    const lM = glassy('#e8f4ff', '#6a8ab0', 0.4), J = [2.6, -4.0, 0.5]; this.ln = [[[-2.7, 2.7, 0.2], [-2.5, 0.6, 0.6], [-0.6, -2.6, 0.7], J], [[2.6, 1.6, 0.2], [3.0, -0.6, 0.5], [3.0, -2.6, 0.6], J], [[0.6, -1.1, 0.5], [1.0, -2.4, 0.7], J]].map((q) => { const c = crv(q); G.add(tube(c, 0.09, lM, 70, 10)); return new CurveTable(c, 80); }); const c2 = crv([J, [3.4, -5.2, 0.6], [5.4, -5.8, 0.4], [8.5, -5.6, 0.2]]); G.add(tube(c2, 0.13, lM, 60, 10)); this.l2 = new CurveTable(c2, 80);
    this.vM = makeWallMaterial({ R: 0.9, length: 16, color: '#4a50c0', emissive: '#10144a', fres: '#6a7aff', pulseCol: '#5a6aff', opacity: 0.45, side: THREE.FrontSide, fresAmt: 0.8, pulseGlow: 0 }); const vc = crv([[-9, -6.6, -0.4], [0, -6.2, -0.4], [9, -6.0, -0.2]]); G.add(tube(vc, 0.9, this.vM, 80, 24)); this.vT = new CurveTable(vc, 80); this.vf = new CellFlow({ table: this.vT, R: 0.9, max: 90, geo: ctx.shared.rbcGeo, mat: ctx.shared.rbcMat, scale: [0.26, 0.34], fill: 0.7, seed: 4 }); G.add(this.vf.mesh);
    this.g = new GlowPoints(170, ctx, { color: '#ffffff', size: 0.4 }); G.add(this.g.points); this.cc = [new THREE.Color('#7affa0'), new THREE.Color('#7ec8ff'), new THREE.Color('#e08aff')];
    this.anchors = { center: new THREE.Vector3(0, 0, 0), cult: new THREE.Vector3(-4.4, -1.0, 0.8), abx: new THREE.Vector3(-2.7, 6.0, 0.8), fluid: new THREE.Vector3(2.6, 6.2, 0.8), press: new THREE.Vector3(1.5, 0.9, 0.8) }; this._P = new THREE.Vector3();
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._P, pop = (g, v) => { const w = smooth(clamp(v) * 1.6); g.visible = w > 0.02; g.scale.setScalar(0.4 + 0.6 * w); g.position.y = g.userData.y + (1 - w) * 1.6; };
    pop(this.cu, p.cult); pop(this.ab, p.abx); pop(this.fl, p.fluid); pop(this.pr, p.press); const f = clamp(p.cult * 1.4 - 0.4); this.bt.forEach((m) => { m.scale.y = Math.max(0.01, 1.1 * f); m.position.y = -0.85 + 0.55 * f; });
    this.lamp.material.emissiveIntensity = 0.6 + 1.2 * (Math.sin(t * 5) > 0 ? 1 : 0.2); let n = 0; [p.abx, p.fluid, p.press].forEach((a, k) => { const w = clamp(a * 2 - 1); if (w < 0.02) return; for (let i = 0; i < 52; i++) { const u = fract(hash(i + k * 60) + t * 0.16); if (u < 0.5) this.ln[k].sample(u * 2, P); else this.l2.sample((u - 0.5) * 2, P); P.z += 0.15; this.g.setPos(n, P); this.g.setColor(n, this.cc[k]); this.g.alpha[n++] = 0.95 * w * ends(u, 0.04, 0.06); } }); this.g.commit(n); this.vf.update(dt, 2.4, 0.85, 1);
  }
}
registerActor('sepKit', (c, x) => new SepKit(c, x));

export default { SepBody, SepSkin, SepCap, SepCell, SepKit };
