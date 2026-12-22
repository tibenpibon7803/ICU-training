/*!
 * Acute kidney injury actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/renal/journey-actors-aki.js';   // also loads the cardio actors (hfBody)
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 * Small signs always face the camera: orange K+ = potassium, lime H+ = acid, blue Ca2+ = calcium.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   akiBody    the heart-failure hologram body (every hfBody param and anchor still works) plus ureters and a bladder:
 *              urine (0..1 drops running down), fill (0..1 bladder level), dead (0..1 kidneys turn dull), k, acid, ca (0..1 signs in the blood)
 *              extra anchors: bladder, kidneyL, blood
 *   akiGlom    one filter: artery in, knot of small vessels, artery out, capsule and the start of the tubule.
 *              flow (cell speed), squeeze (0..1 the artery in narrows), filt (0..1 filtrate)      anchors: center, in, out, knot, fluid, tube
 *   akiTubule  the tubule, cut open, with a small vessel below. flow (fluid speed), fluid (0..1), back (0..1 salt and water taken back),
 *              sick (0..1 cells swell and pale), slough (0..1 cells let go), cast (0..1 brown plug), wash (0..1 plug carried away),
 *              heal (0..1 new cells), blood (0..1)      anchors: center, cells, lumen, cast, vessel, young
 *   akiFilter  a dialysis filter: blood down through the fibers, clean fluid up around them. run (0..1), k, acid (0..1 signs crossing)
 *              anchors: center, fibers, bloodIn, bloodOut, clean, waste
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
const inst = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m; };
const UP = new THREE.Vector3(0, 1, 0);
const FONT = 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/* ------------------------------------------------ signs that face the camera */
const SIGN = { k: { bg: '#d9480f', hi: '#ffd08a', ink: '#2a0c00', text: 'K⁺' }, h: { bg: '#7fae12', hi: '#e6ff8a', ink: '#1c2a00', text: 'H⁺' }, ca: { bg: '#1971c2', hi: '#a5d8ff', ink: '#04203c', text: 'Ca²⁺' } };
const texCache = {};
function signTex(kind) {
  if (texCache[kind]) return texCache[kind];
  const s = SIGN[kind], c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(48, 40, 4, 64, 64, 60); gr.addColorStop(0, s.hi); gr.addColorStop(0.6, s.bg); gr.addColorStop(1, s.bg);
  g.fillStyle = gr; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 56, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = s.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 ' + (s.text.length > 2 ? 42 : 58) + FONT; g.fillText(s.text, 64, 67);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4;
  return (texCache[kind] = t);
}
class Signs {
  constructor(kind, max, ctx, size) {
    this.max = max; this.base = size; this.n = 0; this.ctx = ctx;
    const g = this.geo = new THREE.BufferGeometry(), dyn = (a, n) => new THREE.BufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage);
    this.pos = new Float32Array(max * 3); this.size = new Float32Array(max); this.alpha = new Float32Array(max);
    g.setAttribute('position', dyn(this.pos, 3)); g.setAttribute('aSize', dyn(this.size, 1)); g.setAttribute('aAlpha', dyn(this.alpha, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 500 }, uMap: { value: signTex(kind) } }, transparent: true, depthWrite: false,
      vertexShader: `attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(0.05, -mv.z), 0.0, 200.0); vA = aAlpha; }`,
      fragmentShader: `uniform sampler2D uMap; varying float vA;
void main(){ vec4 c = texture2D(uMap, vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)); if (c.a * vA < 0.01) discard; gl_FragColor = vec4(c.rgb * 0.8, c.a * vA);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
    });
    ctx.pointMats.push(this.mat); this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 9;
  }
  begin() { this.n = 0; const c = this.ctx.camera; this.k = this.base * (c && c.aspect < 1 ? 1.25 : 1); }
  add(v, a = 1) { if (a < 0.02 || this.n >= this.max) return; const i = this.n++; this.pos[i * 3] = v.x; this.pos[i * 3 + 1] = v.y; this.pos[i * 3 + 2] = v.z; this.alpha[i] = a; this.size[i] = this.k; }
  end() { this.geo.setDrawRange(0, this.n); const a = this.geo.attributes; a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = true; }
}

/* a tube whose radius changes along the curve: R(u) */
function tubeR(curve, R, seg = 120, rad = 36) {
  const T = new CurveTable(curve, seg), pos = [], idx = [], N = new THREE.Vector3(), B = new THREE.Vector3(), P = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) { const u = i / seg, r = R(u); T.sample(u, P, N, B); N.normalize(); B.normalize(); for (let j = 0; j <= rad; j++) { const a = j / rad * TAU, c = Math.cos(a) * r, s = Math.sin(a) * r; pos.push(P.x + N.x * c + B.x * s, P.y + N.y * c + B.y * s, P.z + N.z * c + B.z * s); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, b = a + rad + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/* light dots that run along curves */
class Swarm {
  constructor(ctx, curves, n, color, size, seed) {
    this.T = curves.map((c) => new CurveTable(c, 120)); this.n = n; this.seed = seed; this.g = new GlowPoints(n, ctx, { color, size }); this.x = 0; this.P = new THREE.Vector3();
  }
  update(dt, speed, amt) {
    this.x += dt * speed; const a = clamp(amt); let k = 0; this.g.points.visible = a > 0.01; if (a <= 0.01) return;
    for (let i = 0; i < this.n; i++) { if (i / this.n > a) break; const T = this.T[i % this.T.length], u = fract(hash(i + this.seed) + this.x / T.length); T.sample(u, this.P); this.P.x += (hash(i) - 0.5) * 0.14; this.P.y += (hash(i + 7) - 0.5) * 0.14; this.P.z += 0.12; this.g.setPos(k, this.P); this.g.alpha[k++] = 0.95 * ends(u); }
    this.g.commit(k);
  }
}

const glassy = (color, emissive, op, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: 0.5, roughness: 0.15, clearcoat: 1, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide }, o));
const tube = (c, r, m, seg = 90, rad = 24) => new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, rad, false), m);
/* soft box: a sphere pushed toward a cube */
const softBox = (seg = 18) => deformSphere(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), (d, o) => { const e = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.5); return o.set(e(d.x), e(d.y), e(d.z)); });

/* ============================================================ akiBody */
class AkiBody extends HfActors.HfBody {
  constructor(cfg, ctx) {
    super(cfg, ctx);
    for (const k of ['urine', 'fill', 'dead', 'k', 'acid', 'ca']) { this.defaults[k] = 0; if (this.p[k] == null) this.p[k] = 0; }
    this.kidneys.forEach((m) => { m.scale.setScalar(1.35); m.position.z = 0.15; });
    this.kc = [this.kidMat.color.clone(), new THREE.Color('#5a4a42')];
    const uM = glassy('#ffe08a', '#6a5210', 0.5), cs = this.uc = [-1, 1].map((s) => crv([[s * 0.72, 0.75, 0.35], [s * 0.55, 0.1, 0.5], [s * 0.36, -0.5, 0.6]])); cs.forEach((c) => this.group.add(tube(c, 0.075, uM, 40, 12)));
    const bl = this.bl = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), glassy('#ffd9c8', '#5a2a20', 0.32)); bl.position.set(0, -0.72, 0.62); bl.scale.set(1, 0.82, 0.8); bl.renderOrder = 5; this.group.add(bl);
    this.fl = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 24), solid('#ffd43b', '#8a6a00', 0.7)); this.fl.position.set(0, -0.78, 0.62); this.group.add(this.fl);
    this.ur = new Swarm(ctx, cs, 40, '#ffe680', 0.3, 11); this.group.add(this.ur.g.points);
    // signs ride up the middle of the body and circle the heart
    this.rt = [new CurveTable(crv([[-0.9, 0.9, 0.9], [-0.3, 1.8, 1.1], [0.1, 2.9, 1.3], [0.9, 3.6, 1.5], [0.3, 4.4, 1.3], [-0.5, 3.7, 1.4], [0.2, 2.8, 1.5]]), 120), new CurveTable(crv([[0.9, 0.9, 0.9], [0.5, 1.9, 1.1], [0.7, 3.0, 1.4], [0.0, 4.2, 1.4], [-0.6, 3.3, 1.4], [0.5, 2.8, 1.5]]), 120)];
    this.sg = { k: new Signs('k', 18, ctx, 0.62), acid: new Signs('h', 10, ctx, 0.52), ca: new Signs('ca', 12, ctx, 0.66) }; Object.values(this.sg).forEach((s) => this.group.add(s.points));
    this._sp = new THREE.Vector3();
    Object.assign(this.anchors, { bladder: new THREE.Vector3(0.5, -0.9, 1.1), kidneyL: new THREE.Vector3(-1.1, 1.2, 0.6), blood: new THREE.Vector3(-0.4, 2.2, 1.3) });
  }
  update(dt, ctx) {
    super.update(dt, ctx); const p = this.p, t = ctx.time, P = this._sp;
    this.kidMat.color.copy(this.kc[0]).lerp(this.kc[1], clamp(p.dead)); this.ur.update(dt, 0.7 + p.urine, p.urine);
    const f = clamp(p.fill); this.fl.visible = f > 0.02; this.fl.scale.set(lerp(0.5, 1.02, f), lerp(0.18, 0.84, f), lerp(0.4, 0.8, f)); this.fl.position.y = lerp(-1.1, -0.74, f); this.bl.scale.set(lerp(0.8, 1.05, f), lerp(0.7, 0.86, f), 0.8);
    const run = (s, amt, sp, off) => { s.begin(); for (let i = 0; i < s.max; i++) { const w = smooth((clamp(amt) - i / s.max) * 8); if (w < 0.02) continue; const T = this.rt[i % 2], u = fract(hash(i + off) + t * sp); T.sample(u, P); P.x += (hash(i + off + 3) - 0.5) * 0.7; P.y += (hash(i + off + 7) - 0.5) * 0.5; P.z += 0.4; s.add(P, 0.95 * w * ends(u)); } s.end(); };
    run(this.sg.k, p.k, 0.05, 0); run(this.sg.acid, p.acid, 0.045, 50);
    const C = this.sg.ca, H = this.H; C.begin(); for (let i = 0; i < C.max; i++) { const w = smooth((clamp(p.ca) - i / C.max * 0.6) * 5); if (w < 0.02) continue; const a = i / C.max * TAU + t * 0.25; P.set(H.x + Math.cos(a) * 1.75, H.y + Math.sin(a) * 1.75, H.z + 1.1); C.add(P, 0.95 * w); } C.end();
  }
}
registerActor('akiBody', (c, x) => new AkiBody(c, x));

/* ============================================================ akiGlom */
class AkiGlom extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { flow: 4, squeeze: 0, filt: 0 }); const G = this.group, S = ctx.shared, kn = [];
    for (let i = 0; i <= 110; i++) { const f = i / 110, b = lerp(0.55, 2.6, f), a = f * TAU * 7 + 2.6, r = 2.35 * (1 + 0.14 * Math.sin(a * 2.3 + 1)); kn.push([Math.cos(a) * Math.sin(b) * r - 0.2, Math.cos(b) * r, Math.sin(a) * Math.sin(b) * r]); }
    const s = kn[0], e = kn[kn.length - 1];
    const seg = this.seg = [['in', crv([[-13, 4.6, 0], [-8.5, 4.3, 0], [-5.2, 3.5, 0], [-3.2, 2.7, 0.1], s]), 0.82, 90, [0.26, 0.34]], ['knot', crv(kn), 0.36, 330, [0.19, 0.25]], ['out', crv([e, [-3.2, -2.7, 0.1], [-5.4, -3.5, 0], [-8.5, -4.2, 0], [-13, -4.6, 0]]), 0.6, 80, [0.24, 0.3]]].map((q, i) => {
      const T = new CurveTable(q[1], i === 1 ? 500 : 140), m = makeWallMaterial({ R: q[2], length: T.length, color: i === 1 ? '#e0404e' : '#c8202e', emissive: '#48060c', side: THREE.FrontSide, opacity: i === 1 ? 0.5 : 0.42, fresAmt: 0.8, waveLen: 8 });
      const w = tube(T.curve, q[2], m, i === 1 ? 460 : 90, i === 1 ? 14 : 28); w.renderOrder = 5; G.add(w); if (i !== 1) G.add(tube(T.curve, q[2] * 0.3, solid('#5a0812', '#1a0204', 0.4), 60, 8));
      const F = new CellFlow({ table: T, R: q[2], max: q[3], geo: S.rbcGeo, mat: S.rbcMat, scale: q[4], fill: 0.7, seed: 5 + i }); G.add(F.mesh); return { T, m, F };
    });
    // muscle rings on the artery in: they tighten
    this.rings = []; for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.13, 10, 40), solid('#ff9a5a', '#7a2a00', 0.5)), u = 0.2 + i * 0.07, P = new THREE.Vector3(), a = seg[0].T.curve.getTangentAt(u); seg[0].T.sample(u, P); r.position.copy(P); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), a); G.add(r); this.rings.push(r); }
    const cap = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 56, 40), (d, o) => o.set(d.x * 4.3 + (d.x > 0.8 ? (d.x - 0.8) * 2.4 : 0), d.y * 4.1, d.z * 3.9)), glassy('#ffd8b8', '#6a3a20', 0.2)); cap.renderOrder = 7; G.add(cap);
    const ex = crv([[4.2, 0, 0], [6.2, -0.3, 0], [8.4, -1.6, 0], [10.8, -1.2, 0], [14, -2.4, 0]]); this.ex = new CurveTable(ex, 120); const tw = tube(ex, 1.15, glassy('#ffcfa8', '#6a3a20', 0.3), 100, 30); tw.renderOrder = 7; G.add(tw);
    this.N = 260; this.fp = new GlowPoints(this.N, ctx, { color: '#ffe27a', size: 0.3 }); const cb = [new THREE.Color('#7ec8ff'), new THREE.Color('#ffe27a')]; for (let i = 0; i < this.N; i++) this.fp.setColor && this.fp.setColor(i, cb[i % 3 ? 0 : 1]); G.add(this.fp.points);
    this.anchors = { center: new THREE.Vector3(0, 0, 0), 'in': new THREE.Vector3(-6.4, 4.0, 0.9), out: new THREE.Vector3(-6.4, -3.7, 0.7), knot: new THREE.Vector3(-0.4, 1.4, 2.6), fluid: new THREE.Vector3(2.9, -1.9, 2.4), tube: new THREE.Vector3(6.6, -0.6, 1.2) };
    this._P = new THREE.Vector3(); this._D = new THREE.Vector3();
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, sq = clamp(p.squeeze), P = this._P, D = this._D, ds = Math.max(0.5, ctx.quality.cells), k = 1 - 0.58 * sq, fl = p.flow;
    this.seg.forEach((s, i) => { const u = s.m.userData.u, r = i === 0 ? k : 1 - 0.18 * sq; u.uScale.value = r; u.uPhase.value = ctx.beat.phase * TAU; u.uPulseAmp.value = 0.05 * (1 - 0.7 * sq); s.F.update(dt, fl * (i === 1 ? 0.8 : 1), ds * (i === 0 ? 1 : 1 - 0.55 * sq), r); });
    this.rings.forEach((r) => { const q = 0.86 * k + 0.1; r.scale.set(q, q, 1 + sq); });
    const F = clamp(p.filt); let n = 0; for (let i = 0; i < this.N && F > 0.01; i++) {
      if (i / this.N > F) break; const f = fract(hash(i) + t * 0.075 * (0.8 + 0.5 * hash(i + 4))); D.set(hash(i + 9) - 0.42, hash(i + 13) - 0.5, hash(i + 17) - 0.35).normalize();
      if (f < 0.3) P.copy(D).multiplyScalar(lerp(2.4, 3.5, f / 0.3)); else if (f < 0.55) { const g = smooth((f - 0.3) / 0.25); P.copy(D).lerp(UP_X, g * 0.97).normalize().multiplyScalar(lerp(3.5, 4.3, g)); } else { this.ex.sample((f - 0.55) / 0.45, P); P.y += (hash(i + 2) - 0.5) * 1.5; P.z += (hash(i + 6) - 0.5) * 1.5; }
      this.fp.setPos(n, P); this.fp.alpha[n++] = 0.95 * ends(f, 0.06, 0.08);
    } this.fp.commit(n);
  }
}
const UP_X = new THREE.Vector3(1, 0, 0);
registerActor('akiGlom', (c, x) => new AkiGlom(c, x));

/* ============================================================ akiTubule */
class AkiTubule extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { flow: 1, fluid: 1, back: 0, sick: 0, slough: 0, cast: 0, wash: 0, heal: 0, blood: 1 }); const G = this.group, S = ctx.shared;
    const NX = 17, NA = 9, R = this.R = 3.05; this.cells = [];
    for (let i = 0; i < NX; i++) for (let j = 0; j < NA; j++) { const a = lerp(62, 298, j / (NA - 1)) * Math.PI / 180, n = i * NA + j; this.cells.push({ x: (i - (NX - 1) / 2) * 1.62 + (j % 2 ? 0.4 : -0.4), a, h: hash(n + 3), h2: hash(n + 77), y: Math.sin(a), z: Math.cos(a) }); }
    const N = this.N = this.cells.length; this.cM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', emissive: '#4a1a14', emissiveIntensity: 0.55, roughness: 0.35, clearcoat: 0.8 });
    this.c = inst(softBox(), this.cM, N); this.nu = inst(new THREE.SphereGeometry(1, 14, 10), solid('#7a3aa8', '#2a0a4a', 0.6), N); this.lo = inst(deformSphere(new THREE.SphereGeometry(1, 18, 14), (d, o) => { const n = 1 + 0.16 * Math.sin(d.x * 5 + 1) * Math.sin(d.y * 4 + 2); return o.set(d.x * n, d.y * n, d.z * n); }), new THREE.MeshPhysicalMaterial({ color: '#ffffff', emissive: '#2a1408', emissiveIntensity: 0.6, roughness: 0.5, clearcoat: 0.4 }), N);
    [this.c, this.nu, this.lo].forEach((m) => G.add(m));
    // brush border: short hairs on the inner face
    this.nb = 5; this.br = inst(new THREE.CapsuleGeometry(0.075, 0.42, 3, 6), solid('#ffc9b0', '#7a3020', 0.5), N * this.nb); G.add(this.br);
    // outer sheath
    this.sh = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.0, R + 1.0, 30, 48, 1, true, 0.98, TAU - 1.96), solid('#b06a5a', '#3a120c', 0.5, { side: THREE.DoubleSide, roughness: 0.6 })); this.sh.rotation.z = Math.PI / 2; this.sh.rotation.order = 'ZYX'; G.add(this.sh);
    // plug
    this.NC = 64; this.cs = inst(this.lo.geometry, solid('#6b4320', '#2a1606', 0.55, { roughness: 0.7, clearcoat: 0.25 }), this.NC); G.add(this.cs);
    // vessel below
    const vT = this.vT = new CurveTable(crv([[-15, -5.4, 1.9], [-7, -5.7, 1.9], [0, -5.4, 1.9], [7, -5.7, 1.9], [15, -5.4, 1.9]]), 160); this.vm = makeWallMaterial({ R: 0.95, length: vT.length, color: '#c8202e', emissive: '#48060c', opacity: 0.4, side: THREE.FrontSide, fresAmt: 0.8, waveLen: 9 });
    const vw = tube(vT.curve, 0.95, this.vm, 120, 28); vw.renderOrder = 6; G.add(vw); this.vf = new CellFlow({ table: vT, R: 0.95, max: 170, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.28, 0.36], fill: 0.7, seed: 8 }); G.add(this.vf.mesh);
    this.NF = 300; this.f = new GlowPoints(this.NF, ctx, { color: '#ffe27a', size: 0.34 }); G.add(this.f.points); this.x = 0;
    this.core = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 30, 40, 1, true), glassy('#ffd43b', '#a07800', 0.2)); this.core.rotation.z = Math.PI / 2; this.core.renderOrder = 3; G.add(this.core);
    this.NB = 90; this.b = new GlowPoints(this.NB, ctx, { color: '#7ec8ff', size: 0.4 }); G.add(this.b.points);
    this.col = { ok: new THREE.Color('#f0917a'), sick: new THREE.Color('#b9b6a4'), dead: new THREE.Color('#7a5230'), young: new THREE.Color('#ffc2cc') };
    this.anchors = { center: new THREE.Vector3(0, -0.6, 0), cells: new THREE.Vector3(-3.4, 3.3, 1.6), lumen: new THREE.Vector3(-3.2, 0, 1.6), cast: new THREE.Vector3(2.4, 1.2, 2.6), vessel: new THREE.Vector3(-3.0, -5.5, 2.9), young: new THREE.Vector3(3.2, 3.3, 1.6) };
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._P = new THREE.Vector3(); this._s = new THREE.Vector3(); this._c = new THREE.Color(); this._ax = new THREE.Vector3(1, 0, 0); this._q2 = new THREE.Quaternion();
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, M = this._m, Q = this._q, P = this._P, s = this._s, C = this._c, K = this.col, R = this.R, sk = clamp(p.sick), sl = clamp(p.slough), hl = clamp(p.heal), ca = clamp(p.cast), wa = clamp(p.wash); let nl = 0, nb = 0;
    for (let i = 0; i < this.N; i++) {
      const c = this.cells[i], lost = smooth((sl * 1.12 - c.h) * 5), grow = smooth((hl * 1.15 - c.h2) * 4) * lost, sw = sk * (1 - lost), pu = 1 + 0.05 * sw * Math.sin(t * 2.2 + i), k = Math.max(1 - smooth(lost * 2.2), 0), a = c.a;
      Q.setFromAxisAngle(this._ax, -a + Math.PI / 2);   // local y points outward
      const put = (sc, th, col, n) => { const r = R + 0.42 - (th - 0.55) * 0.8; P.set(c.x, c.y * r, c.z * r); s.set(0.76 * sc * pu, th * sc, 0.68 * sc * pu); M.compose(P, Q, s); this.c.setMatrixAt(n, M); this.c.setColorAt(n, col); s.setScalar(0.27 * sc); P.set(c.x, c.y * (r + 0.05), c.z * (r + 0.05)); const zz = c.x; P.x = zz; P.y -= c.y * (th * sc + 0.02); P.z -= c.z * (th * sc + 0.02); s.set(0.3 * sc, 0.1 * sc, 0.3 * sc); M.compose(P, Q, s); this.nu.setMatrixAt(n, M); };
      if (grow > 0.01) put(grow, 0.4, C.copy(K.young).lerp(K.ok, 0.35 * smooth((hl - 0.8) * 5)), i); else put(Math.max(0.0001, k), 0.55 + 0.4 * sw, C.copy(K.ok).lerp(K.sick, sk * 0.9), i);
      const hb = (k > 0.5 ? (1 - sk) : 0) + grow * 0.5; if (hb > 0.03) for (let j = 0; j < this.nb; j++) { const dx = (j - 2) * 0.27, r = R - 0.26; P.set(c.x + dx, c.y * r, c.z * r); s.set(1, hb, 1); M.compose(P, Q, s); this.br.setMatrixAt(nb++, M); }
      // cells that let go: from the wall to the plug
      if (lost > 0.01 && wa < 0.98) {
        const g = smooth(lost), tx = 2.2 + (c.h2 - 0.5) * 4.6, rr = 1.9 * Math.sqrt(hash(i + 31)), an = hash(i + 47) * TAU, w = wa * (14 + 6 * c.h); P.set(lerp(c.x, tx, g) + w, lerp(c.y * (R - 0.3), Math.sin(an) * rr, g) + 0.08 * Math.sin(t + i), lerp(c.z * (R - 0.3), Math.cos(an) * rr, g));
        if (P.x < 14) { this._q2.setFromAxisAngle(UP, i + t * 0.2 * (1 - g)); s.setScalar(lerp(0.62, 0.5, g) * smooth(lost * 6)); M.compose(P, this._q2, s); this.lo.setMatrixAt(nl, M); this.lo.setColorAt(nl++, C.copy(K.sick).lerp(K.dead, smooth((g - 0.3) * 1.6))); }
      }
    }
    this.br.count = nb; this.lo.count = nl; [this.c, this.nu, this.br, this.lo].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
    let k = 0; for (let i = 0; i < this.NC && ca > 0.01; i++) { const w = smooth((ca * 1.1 - i / this.NC) * 6), r = 2.35 * Math.sqrt(hash(i + 5)), a = hash(i + 9) * TAU, x = 2.3 + (hash(i + 2) - 0.5) * 5.6 + wa * (13 + 5 * hash(i + 8)); if (w < 0.02 || x > 14) continue; P.set(x, Math.sin(a) * r, Math.cos(a) * r - 0.2); this._q2.setFromAxisAngle(UP, i); s.setScalar((0.6 + 0.35 * hash(i)) * w); M.compose(P, this._q2, s); this.cs.setMatrixAt(k++, M); } this.cs.count = k; this.cs.instanceMatrix.needsUpdate = true;
    // fluid: dots run to the right; a plug stops them
    this.x += dt * p.flow * 2.2; const fl = clamp(p.fluid), blk = ca * (1 - wa); let n = 0; for (let i = 0; i < this.NF && fl > 0.01; i++) { if (i / this.NF > fl) break; const u = fract(hash(i) + this.x / 28), x = lerp(-14, 14, u), r = 1.9 * Math.sqrt(hash(i + 21)), a = hash(i + 41) * TAU, stop = smooth((x + 1.2) / 1.6) * blk; P.set(x, Math.sin(a) * r + 0.1 * Math.sin(t * 2 + i), Math.cos(a) * r); this.f.setPos(n, P); this.f.alpha[n++] = 0.9 * ends(u, 0.06, 0.06) * (1 - stop); } this.f.commit(n);
    const co = fl * smooth(p.flow / 3.2) * 0.62 * (1 - blk); this.core.visible = co > 0.02; this.core.material.opacity = co; this.core.scale.set(1 + 0.04 * Math.sin(t * 3), 1, 1 + 0.04 * Math.cos(t * 2.6));
    const bk = clamp(p.back); n = 0; for (let i = 0; i < this.NB && bk > 0.01; i++) { if (i / this.NB > bk) break; const f = fract(hash(i + 3) + t * 0.16), x = lerp(-10, 10, hash(i + 15)); P.set(x + f * 0.8, lerp(-1.4, -5.3, smooth(f)), lerp(1.2, 2.6, f)); this.b.setPos(n, P); this.b.alpha[n++] = 0.95 * ends(f, 0.15, 0.2); } this.b.commit(n);
    const u = this.vm.userData.u; u.uPhase.value = ctx.beat.phase * TAU; u.uScale.value = lerp(0.62, 1, clamp(p.blood)); this.vf.update(dt, lerp(0.7, 3.6, clamp(p.blood)), lerp(0.22, 0.95, clamp(p.blood)) * Math.max(0.6, ctx.quality.cells), u.uScale.value);
  }
}
registerActor('akiTubule', (c, x) => new AkiTubule(c, x));

/* ============================================================ akiFilter */
class AkiFilter extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { run: 1, k: 0, acid: 0 }); const G = this.group, H = 5.6, R = 2.5; this.H = H; this.R = R;
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H * 2, 48, 1, true), glassy('#cfe8ff', '#2a5a88', 0.2)); shell.renderOrder = 8; G.add(shell);
    [1, -1].forEach((s) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(s > 0 ? 1.1 : R * 1.08, s > 0 ? R * 1.08 : 1.1, 1.5, 48), solid(s > 0 ? '#c92a2a' : '#c92a2a', '#5a0a0a', 0.5)); c.position.y = s * (H + 0.75); G.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(R * 1.04, 0.16, 12, 56), solid('#e8f0f8', '#5a6a7a', 0.4)); r.rotation.x = Math.PI / 2; r.position.y = s * H; G.add(r); });
    this.fb = []; const fM = glassy('#ff8a94', '#8a1420', 0.42, { side: THREE.FrontSide }), pts = [[0, 0]]; for (let i = 0; i < 6; i++) pts.push([Math.cos(i / 6 * TAU) * 0.85, Math.sin(i / 6 * TAU) * 0.85]); for (let i = 0; i < 12; i++) pts.push([Math.cos((i + 0.5) / 12 * TAU) * 1.75, Math.sin((i + 0.5) / 12 * TAU) * 1.75]);
    pts.forEach((q) => { const c = crv([[q[0], H, q[1]], [q[0], 0, q[1]], [q[0], -H, q[1]]]), m = tube(c, 0.25, fM, 20, 14); m.renderOrder = 4; G.add(m); this.fb.push(c); });
    this.bl = new Swarm(ctx, this.fb, 420, '#ff3a48', 0.34, 3); G.add(this.bl.g.points); this.cl = new Swarm(ctx, [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i / 8 * TAU + 0.2, r = i % 2 ? 1.3 : 2.15; return crv([[Math.cos(a) * r, -H + 0.4, Math.sin(a) * r], [Math.cos(a) * r, H - 0.4, Math.sin(a) * r]]); }), 150, '#7ec8ff', 0.26, 60); G.add(this.cl.g.points);
    const line = (pts2, col, em, r = 0.42) => { const c = crv(pts2); const m = tube(c, r, solid(col, em, 0.6, { transparent: true, opacity: 0.72 }), 80, 20); G.add(m); return c; };
    const a = line([[-9, 2, 0], [-6, 5.4, 0], [-3.4, 8.4, 0], [0, 8.6, 0], [0, 7.0, 0]], '#8a1020', '#3a0408'), b = line([[0, -7.0, 0], [0, -8.6, 0], [-3.4, -8.4, 0], [-6, -5.4, 0], [-9, -2, 0]], '#e02030', '#6a0a10'), c = line([[9, -7.4, 0], [6, -6.2, 0], [3.8, -4.6, 0], [R - 0.1, -4.5, 0]], '#7ec8ff', '#1a4a78'), d = this.dT = new CurveTable(line([[R - 0.1, 4.5, 0], [3.8, 4.6, 0], [6, 3.0, 0], [6.2, 0.4, 0]], '#ffd43b', '#7a5a00'), 80);
    this.ln = new Swarm(ctx, [a, b], 90, '#ff8a94', 0.4, 90); G.add(this.ln.g.points); this.lc = new Swarm(ctx, [c], 30, '#e4f4ff', 0.36, 120); G.add(this.lc.g.points); this.lw = new Swarm(ctx, [d.curve], 40, '#fff0a0', 0.36, 150); G.add(this.lw.g.points);
    const bag = new THREE.Mesh(softBox(36), glassy('#fff3c4', '#7a6010', 0.42)); bag.position.set(6.2, -1.7, 0); bag.scale.set(1.5, 2.0, 0.6); G.add(bag); const fl = new THREE.Mesh(softBox(30), solid('#ffd43b', '#8a6a00', 0.55)); fl.position.set(6.2, -2.4, 0); fl.scale.set(1.36, 1.2, 0.5); G.add(fl);
    this.sk = new Signs('k', 40, ctx, 0.95); this.sh = new Signs('h', 30, ctx, 0.85); G.add(this.sk.points, this.sh.points); this._P = new THREE.Vector3(); this._Q = new THREE.Vector3();
    this.anchors = { center: new THREE.Vector3(0, 0, 0), fibers: new THREE.Vector3(-1.2, -2.6, 2.2), bloodIn: new THREE.Vector3(-3.6, 8.2, 0.5), bloodOut: new THREE.Vector3(-3.6, -8.2, 0.5), clean: new THREE.Vector3(4.6, -5.6, 0.5), waste: new THREE.Vector3(6.2, -0.6, 0.8) };
  }
  update(dt, ctx) {
    const p = this.p, r = clamp(p.run), t = ctx.time, P = this._P, Q = this._Q, H = this.H; this.bl.update(dt, 3.4 * r, 0.3 + 0.7 * r); this.cl.update(dt, 1.6 * r, r); this.ln.update(dt, 4 * r, 0.3 + 0.7 * r); this.lc.update(dt, 2 * r, r); this.lw.update(dt, 2 * r, r);
    const go = (S, amt, off) => { S.begin(); for (let i = 0; i < S.max; i++) { const w = smooth((clamp(amt) - i / S.max) * 8); if (w < 0.02) continue; const c = this.fb[1 + Math.floor(hash(i + off) * 18)], q = c.points[0], f = fract(hash(i + off + 5) + t * 0.055), y0 = lerp(4.6, -3.2, hash(i + off + 9)), an = Math.atan2(q.z, q.x);
      if (f < 0.25) P.set(q.x, lerp(H, y0, f / 0.25), q.z + 0.1); else if (f < 0.6) { const g = (f - 0.25) / 0.35, rr = lerp(Math.hypot(q.x, q.z), 2.2, smooth(g * 2)); P.set(Math.cos(an) * rr, lerp(y0, 4.5, smooth(g)), Math.sin(an) * rr); } else { this.dT.sample((f - 0.6) / 0.4, Q); const g = smooth((f - 0.6) * 12); P.set(lerp(Math.cos(an) * 2.2, Q.x, g), lerp(4.5, Q.y, g), lerp(Math.sin(an) * 2.2, Q.z + 0.5, g)); }
      S.add(P, 0.95 * w * ends(f, 0.05, 0.08)); } S.end(); };
    go(this.sk, p.k, 0); go(this.sh, p.acid, 200);
  }
}
registerActor('akiFilter', (c, x) => new AkiFilter(c, x));

export default { AkiBody, AkiGlom, AkiTubule, AkiFilter };
