/*!
 * Coagulopathy actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/heme/journey-actors-coag.js';   // also loads the cardio actors (hfBody)
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 * Small signs always face the camera: violet F = clotting factor, green germ, red scissors = plasmin, D = D-dimer piece,
 * blue HEP = heparin, amber PF4, pink Y = antibody, teal ARG = argatroban. Gold discs = platelets. Ivory threads = fibrin.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   coagBody    the heart-failure hologram body (hfBody: every hfBody param and anchor still works) plus:
 *               bleed (0..1 drops from gums, IV site and urinary catheter), clot (0..1 small dark clots in fingers, toes, kidneys, brain),
 *               leg (0..1 one big clot in a leg vein). extra anchors: gums, iv, urine, toes, fingers, leg
 *   coagVessel  a see-through blood vessel with a small tear. speed (cell speed), cells (0..1 red cells), plt (0..1 free platelets),
 *               act (0..1 platelets switched on: orange, spiky), tear (0..1), leak (0..1 blood leaving), plug (0..1 platelets on the tear),
 *               mesh (0..1 fibrin net on the plug), clots (0..1 small clots all along the wall), fac (0..1 clotting factors),
 *               germ (0..1), cut (0..1 plasmin at work), dd (0..1 D-dimer pieces), hep / pf4 / ab (0..1 free in the blood),
 *               cx (0..1 the three joined together, landing on platelets), big (0..1 one clot that fills the vessel), arg (0..1)
 *               anchors: center, tear, plug, clot, clot2, blood, top, big
 *   coagBag     two IV bags above the vessel. hep (0..1), stop (0..1 red "no" sign on the heparin bag), arg (0..1). anchors: hep, arg
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';
import { HfActors } from '../cardio/journey-actors-cardio.js';

const { registerActor, BaseActor } = Journey;
const { CurveTable, CellFlow, makeWallMaterial, deformSphere, blobShape, rng, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fract = (x) => x - Math.floor(x);
const crv = (pts) => new THREE.CatmullRomCurve3(pts.map(V3), false, 'centripetal');
const ends = (u, a = 0.08, b = 0.12) => smooth(u / a) * smooth((1 - u) / b);
const solid = (color, emissive, ei = 0.5, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: ei, roughness: 0.35, clearcoat: 0.8 }, o));

/* ------------------------------------------------ signs */
const SIGN = {
  f: { bg: '#7a4be0', hi: '#c8b0ff', ink: '#ffffff', text: 'F' },
  dd: { bg: '#d8c8a0', hi: '#fff6dc', ink: '#4a3a10', text: 'D' },
  hep: { bg: '#2a84e8', hi: '#9ad0ff', ink: '#ffffff', text: 'HEP' },
  pf4: { bg: '#ffb020', hi: '#ffe08a', ink: '#5a3000', text: 'PF4' },
  ab: { bg: '#e0458a', hi: '#ffa8cc', ink: '#ffffff', y: true },
  arg: { bg: '#0fae9a', hi: '#8ff5e6', ink: '#06322c', text: 'ARG' },
  germ: { bg: '#5aa820', hi: '#c8f08a', ink: '#16300a', germ: true },
  cut: { bg: '#e0283c', hi: '#ff9aa4', ink: '#ffffff', cut: true }
};
const texCache = {};
function signTex(kind) {
  if (texCache[kind]) return texCache[kind];
  const s = SIGN[kind], S = 128, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const gr = g.createRadialGradient(48, 40, 4, 64, 64, 60); gr.addColorStop(0, s.hi); gr.addColorStop(0.55, s.bg); gr.addColorStop(1, s.bg);
  g.fillStyle = gr; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 6; g.lineCap = 'round';
  if (s.germ) {
    g.save(); g.translate(64, 64); g.rotate(-0.5);
    g.strokeStyle = s.bg; g.lineWidth = 5; for (let i = -2; i <= 2; i++) for (const y of [-1, 1]) { g.beginPath(); g.moveTo(i * 17, y * 26); g.lineTo(i * 17 + 5, y * 44); g.stroke(); }
    g.beginPath(); g.ellipse(0, 0, 52, 30, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.stroke(); g.restore();
  } else { g.beginPath(); g.arc(64, 64, 56, 0, TAU); g.fill(); g.stroke(); }
  g.fillStyle = s.ink; g.strokeStyle = s.ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (s.text) { g.font = '800 ' + (s.text.length > 2 ? 42 : 66) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; g.fillText(s.text, 64, 67); }
  if (s.y) { g.lineWidth = 13; g.beginPath(); g.moveTo(64, 100); g.lineTo(64, 64); g.moveTo(64, 64); g.lineTo(38, 34); g.moveTo(64, 64); g.lineTo(90, 34); g.stroke(); }
  if (s.cut) { g.lineWidth = 9; g.beginPath(); g.moveTo(42, 28); g.lineTo(78, 84); g.moveTo(86, 28); g.lineTo(50, 84); g.stroke(); g.lineWidth = 8; for (const x of [42, 86]) { g.beginPath(); g.arc(x, 93, 11, 0, TAU); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4;
  return (texCache[kind] = t);
}
class Signs {
  constructor(kind, max, ctx, size = 0.8) {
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
    ctx.pointMats.push(this.mat);
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 7;
  }
  begin() { this.n = 0; const c = this.ctx.camera; this.k = this.base * (c && c.aspect < 1 ? 1.2 : 1); }
  add(v, a = 1, s = 1) {
    if (a < 0.02 || this.n >= this.max) return; const i = this.n++;
    this.pos[i * 3] = v.x; this.pos[i * 3 + 1] = v.y; this.pos[i * 3 + 2] = v.z; this.alpha[i] = a; this.size[i] = this.k * s;
  }
  end() { this.geo.setDrawRange(0, this.n); const a = this.geo.attributes; a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = true; }
}
const discGeo = () => { const g = new THREE.SphereGeometry(1, 20, 12); g.scale(1, 0.4, 1); return g; };
/* a switched-on platelet: short arms in every direction */
function spikyGeo() {
  return deformSphere(new THREE.SphereGeometry(1, 26, 20), (d, o) => { const n = 0.72 + 0.75 * Math.pow(Math.max(0, Math.sin(d.x * 5 + 1) * Math.sin(d.y * 5 + 2) * Math.sin(d.z * 5 + 0.5)), 0.7); return o.set(d.x * n, d.y * n * 0.7, d.z * n); });
}
const inst = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m; };
const UP = new THREE.Vector3(0, 1, 0);

/* a clump: dark core, fibrin threads around it, platelets stuck on (used for the small clots and the big one) */
class Clump {
  constructor(r, R, M, o) {
    const g = this.g = new THREE.Group();
    const core = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 36, 26), blobShape(o.seed, R * 1.05, R * 0.9, R * 0.95, 0.16)), M.core); g.add(core); this.core = core;
    const nS = o.strands, S = this.s = inst(M.rod, M.fib, nS), m = new THREE.Matrix4(), q = new THREE.Quaternion(), a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3();
    for (let i = 0; i < nS; i++) {
      const p = () => { const z = r() * 2 - 1, t = r() * TAU, s = Math.sqrt(1 - z * z); return new THREE.Vector3(Math.cos(t) * s, z, Math.abs(Math.sin(t) * s) * 0.9).multiplyScalar(R * (1.06 + 0.3 * r())); };
      a.copy(p()); b.copy(p()); d.subVectors(b, a); const L = d.length(); q.setFromUnitVectors(UP, d.normalize());
      m.compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(o.thick, L, o.thick)); S.setMatrixAt(i, m);
    }
    g.add(S);
    const nP = o.plts, P = inst(M.spiky, M.act, nP);
    for (let i = 0; i < nP; i++) { const z = r() * 2 - 1, t = r() * TAU, s = Math.sqrt(1 - z * z); a.set(Math.cos(t) * s, z, Math.abs(Math.sin(t) * s)).multiplyScalar(R * 1.08); q.setFromAxisAngle(b.set(r(), r(), r()).normalize(), r() * TAU); m.compose(a, q, d.setScalar(o.ps * (0.8 + 0.4 * r()))); P.setMatrixAt(i, m); }
    g.add(P);
  }
}
function mats() {
  return {
    core: solid('#5a0c14', '#2a0408', 0.7, { roughness: 0.5 }), fib: solid('#fff0c8', '#c09a50', 0.55, { roughness: 0.5 }),
    act: solid('#ff9a3c', '#a84a08', 0.7), rod: new THREE.CylinderGeometry(1, 1, 1, 6), spiky: spikyGeo()
  };
}

/* ============================================================ coagBody */
class CoagBody extends HfActors.HfBody {
  constructor(cfg, ctx) {
    super(cfg, ctx);
    for (const k of ['bleed', 'clot', 'leg']) { this.defaults[k] = 0; if (this.p[k] == null) this.p[k] = 0; }
    const M = this.M = mats(), r = rng(31);
    this.dropM = solid('#e01828', '#8a0008', 0.9); this.dropG = new THREE.SphereGeometry(1, 14, 12);
    this.drops = inst(this.dropG, this.dropM, 60); this.drops.renderOrder = 6; this.group.add(this.drops);
    // [x, y, z, how far the drops run, side]
    this.src = [[0.15, 7.15, 1.05, 1.1], [-2.5, 2.0, 0.5, 1.9], [2.62, -0.1, 0.5, 1.3], [0.25, -0.8, 0.8, 2.4]];
    this.tubeM = solid('#c8e4f4', '#3a6a88', 0.4, { transparent: true, opacity: 0.75 });
    [[[-3.9, 4.2, 0.5], [-3.2, 2.9, 0.6], [-2.5, 2.0, 0.42]], [[0.25, -0.7, 0.5], [0.3, -1.6, 0.9], [0.1, -3.2, 1.1]]].forEach((c) => this.group.add(new THREE.Mesh(new THREE.TubeGeometry(crv(c), 30, 0.07, 10, false), this.tubeM)));
    this.halo = new THREE.MeshBasicMaterial({ color: '#ff4058', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    // small clots
    this.cl = [[-2.62, -0.85, 0.35, 0.2], [2.7, -0.85, 0.35, 0.2], [-0.8, -9.0, 0.75, 0.22], [0.8, -9.0, 0.75, 0.22], [-0.88, 1.0, 0.05, 0.26], [0.88, 1.0, 0.05, 0.26], [0.25, 7.8, 0.75, 0.2], [-1.2, 4.3, 0.55, 0.22], [1.15, 4.6, 0.55, 0.22]].map((q, i) => {
      const c = new Clump(r, 1, M, { seed: i + 2, strands: 8, thick: 0.07, plts: 5, ps: 0.4 }); c.g.position.set(q[0], q[1], q[2]); c.k = q[3];
      const h = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 14), this.halo); c.g.add(h); this.group.add(c.g); return c;
    });
    this.big = new Clump(r, 1, M, { seed: 21, strands: 20, thick: 0.05, plts: 14, ps: 0.3 }); this.big.g.position.set(-0.68, -3.6, 0.32); this.group.add(this.big.g);
    this.big.g.add(new THREE.Mesh(new THREE.SphereGeometry(1.35, 20, 14), this.halo));
    Object.assign(this.anchors, { gums: new THREE.Vector3(0.5, 7.0, 1.0), iv: new THREE.Vector3(-2.7, 2.0, 0.6), urine: new THREE.Vector3(0.3, -1.9, 1.0), toes: new THREE.Vector3(0.9, -8.7, 0.8), fingers: new THREE.Vector3(2.7, -0.9, 0.5), kidney: new THREE.Vector3(0.95, 1.0, 0.3), leg: new THREE.Vector3(-0.68, -3.6, 0.6) });
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._a = new THREE.Vector3(); this._b = new THREE.Vector3();
  }
  update(dt, ctx) {
    super.update(dt, ctx);
    const p = this.p, t = ctx.time, b = clamp(p.bleed), c = clamp(p.clot), l = clamp(p.leg);
    let n = 0;
    for (let s = 0; s < 4 && b > 0.02; s++) for (let i = 0; i < 9; i++) {
      if (hash(i + s * 20) > b) continue; const S = this.src[s], u = fract(t * 0.35 + i / 9 + s * 0.27), k = 0.15 * ends(u, 0.12, 0.2) * smooth(b * 2);
      this._a.set(S[0] + (hash(i + s * 9) - 0.5) * 0.22, S[1] - S[3] * u * u, S[2] + 0.08); this._m.compose(this._a, this._q.identity(), this._b.set(k * 0.85, k * 1.3, k)); this.drops.setMatrixAt(n++, this._m);
    }
    this.drops.count = n; this.drops.visible = n > 0; this.drops.instanceMatrix.needsUpdate = true;
    this.cl.forEach((q, i) => { const a = smooth((c - i / 12) * 5); q.g.visible = a > 0.01; q.g.scale.setScalar(Math.max(0.001, q.k * a)); });
    this.big.g.visible = l > 0.01; this.big.g.scale.set(0.38 * l + 0.001, 0.85 * l + 0.001, 0.38 * l + 0.001);
    this.halo.opacity = 0.16 + 0.1 * Math.sin(t * 3);
  }
}
registerActor('coagBody', (c, x) => new CoagBody(c, x));

/* ============================================================ coagVessel */
class CoagVessel extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { speed: 5, cells: 0.7, plt: 0.8, act: 0, tear: 0, leak: 0, plug: 0, mesh: 0, clots: 0, fac: 0, germ: 0, cut: 0, dd: 0, hep: 0, pf4: 0, ab: 0, cx: 0, big: 0, arg: 0 });
    const R = this.R = cfg.radius || 2.6, r = rng(47), M = this.M = mats(); this.ctx = ctx;
    this.T = new CurveTable(crv([[-18, 0.6, -1.2], [-7, 0.1, -0.1], [0, 0, 0], [7, 0.1, -0.1], [18, 0.6, -1.2]]), 260);
    this.wm = makeWallMaterial({ R, length: this.T.length, color: '#b8303c', emissive: '#2c0006', opacity: 0.3, side: THREE.FrontSide, fresAmt: 1.0, waveLen: 12 });
    this.wall = new THREE.Mesh(new THREE.TubeGeometry(this.T.curve, 200, R, 44, false), this.wm); this.wall.renderOrder = 5; this.group.add(this.wall);
    this.back = new THREE.Mesh(new THREE.TubeGeometry(this.T.curve, 160, R * 1.01, 40, false), solid('#5a0f1a', '#1c0206', 0.8, { side: THREE.BackSide })); this.group.add(this.back);
    this.flow = new CellFlow({ table: this.T, R, max: 260, geo: ctx.shared.rbcGeo, mat: ctx.shared.rbcMat, scale: [0.42, 0.5], fill: 0.76, seed: 23 }); this.group.add(this.flow.mesh);
    // free platelets: resting discs and switched-on ones
    this.NP = 90; this.pm = solid('#ffe08a', '#9a6a10', 0.55); this.free = inst(discGeo(), this.pm, this.NP); this.freeA = inst(M.spiky, M.act, this.NP); this.group.add(this.free, this.freeA);
    this.ps = []; for (let i = 0; i < this.NP; i++) this.ps.push([r(), 0.25 + 0.6 * Math.sqrt(r()), r() * TAU, 0.8 + 0.5 * r(), r() * TAU, new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize()]);
    // the tear, low on the front wall
    const d = this.d = new THREE.Vector3(0, -0.8, 0.6), C = this.C = d.clone().multiplyScalar(R);
    this.tg = new THREE.Group(); this.tg.position.copy(C); this.tg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d); this.group.add(this.tg);
    const rag = []; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, k = 1 + 0.14 * Math.sin(a * 5 + 1) + 0.08 * Math.sin(a * 9); rag.push(new THREE.Vector3(Math.cos(a) * 1.25 * k, Math.sin(a) * 0.85 * k, 0)); }
    this.rimM = solid('#ff6a70', '#ff1a2a', 0.7); this.tg.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rag, true), 120, 0.13, 10, true), this.rimM));
    const sh = new THREE.Shape(rag.map((v) => new THREE.Vector2(v.x, v.y))); const hole = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: '#1a0004' })); hole.position.z = -0.02; this.tg.add(hole);
    // blood leaving
    this.out = inst(ctx.shared.rbcGeo, ctx.shared.rbcMat, 46); const col = new THREE.Color('#c01020'); for (let i = 0; i < 46; i++) this.out.setColorAt(i, col); this.group.add(this.out);
    // plug + net on the tear
    this.NG = 46; this.plugI = inst(M.spiky, M.act, this.NG); this.tg.add(this.plugI); this.pg = [];
    for (let i = 0; i < this.NG; i++) { const f = Math.sqrt((i + 0.5) / this.NG), a = i * 2.39996; this.pg.push([Math.cos(a) * f * 1.35, Math.sin(a) * f * 0.95, 0.16 + 0.55 * (1 - f * f) * r(), 0.27 + 0.08 * r(), r() * TAU, hash(i + 3), new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize()]); }
    this.NM = 54; this.net = inst(M.rod, M.fib, this.NM); this.tg.add(this.net); this.ng = [];
    for (let i = 0; i < this.NM; i++) { const a = r() * TAU, b = a + 1.6 + 2.4 * r(), pt = (q) => new THREE.Vector3(Math.cos(q) * 1.6, Math.sin(q) * 1.15, 0.12 + 0.2 * r()); const A = pt(a), B = pt(b), mid = A.clone().add(B).multiplyScalar(0.5); mid.z = 0.62 + 0.3 * r(); this.ng.push([A, mid, B]); }
    // small clots along the wall and one big clot
    this.cl = [[-4.6, 0.9], [2.7, 2.2], [-2.6, 2.5], [4.7, 0.3], [-0.6, 1.3], [-6.6, 2.0], [6.6, 1.6], [1.3, 0.2], [-8.8, 0.7], [8.7, 2.5]].map((q, i) => {
      const c = new Clump(r, 0.92, M, { seed: i + 3, strands: 12, thick: 0.035, plts: 7, ps: 0.24 }), x = q[0], a = q[1];
      c.g.position.set(x, Math.sin(a) * R * 0.62 - (i % 2 ? 0.4 : 0), 0.4 + 0.5 * hash(i)); c.at = c.g.position.clone(); this.group.add(c.g); return c;
    });
    this.bigC = new Clump(r, 2.15, M, { seed: 33, strands: 44, thick: 0.05, plts: 46, ps: 0.34 }); this.bigC.g.position.set(1.8, 0, 0.1); this.group.add(this.bigC.g);
    const mk = (k, n, s) => { const q = new Signs(k, n, ctx, s); this.group.add(q.points); return q; };
    this.S = { f: mk('f', 40, 0.72), germ: mk('germ', 14, 1.05), dd: mk('dd', 40, 0.62), hep: mk('hep', 40, 0.95), pf4: mk('pf4', 40, 0.95), ab: mk('ab', 40, 0.95), arg: mk('arg', 20, 0.95), cut: mk('cut', 14, 0.95) };
    this.anchors = { center: new THREE.Vector3(), tear: C.clone().add(new THREE.Vector3(0, -0.7, 0.5)), plug: C.clone().add(new THREE.Vector3(0, 0.6, 0.8)), clot: this.cl[2].at.clone().add(new THREE.Vector3(0, 0.6, 0.9)), clot2: this.cl[1].at.clone().add(new THREE.Vector3(0, 0.6, 0.9)), blood: new THREE.Vector3(-3.2, -1.7, 1.8), top: new THREE.Vector3(0, R + 0.3, 0.4), big: new THREE.Vector3(1.8, 1.6, 1.8) };
    this._P = new THREE.Vector3(); this._N = new THREE.Vector3(); this._B = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._m = new THREE.Matrix4(); this._v = new THREE.Vector3(); this.x = 0;
  }
  /* a point in the stream: s = seed, u = 0..1 along the visible part */
  pt(u, i, out, rad = 0.72) { this.T.sample(lerp(0.2, 0.8, u), out, this._N, this._B); const a = hash(i + 3) * TAU, q = Math.sqrt(hash(i + 11)) * rad * this.R; out.addScaledVector(this._N, Math.cos(a) * q).addScaledVector(this._B, Math.sin(a) * q); out.z = Math.abs(out.z) * 0.7 + 0.9; return out; }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._P, m = this._m, q = this._q, s = this._s, N = this._N, B = this._B, big = clamp(p.big);
    const u0 = this.wm.userData.u; u0.uPulseAmp.value = 0.03; u0.uPhase.value = ctx.beat.phase * TAU;
    const sp = p.speed; this.x += dt * sp;
    this.flow.update(dt, sp, clamp(p.cells) * Math.max(0.6, ctx.quality.cells), 1);
    // platelets
    const act = clamp(p.act), plt = clamp(p.plt); let n0 = 0, n1 = 0;
    for (let i = 0; i < this.NP; i++) {
      const c = this.ps[i], a = smooth((plt - i / this.NP) * 14); if (a < 0.02) continue;
      const u = fract(c[0] + this.x * 0.026 * (0.8 + 0.5 * hash(i))); this.T.sample(u, P, N, B); const rr = c[1] * this.R; P.addScaledVector(N, Math.cos(c[2]) * rr).addScaledVector(B, Math.sin(c[2]) * rr);
      q.setFromAxisAngle(c[5], c[4] + t * 0.8); const on = hash(i + 50) < act; s.setScalar(0.33 * c[3] * a * (on ? 1.15 : 1)); m.compose(P, q, s);
      if (on) this.freeA.setMatrixAt(n1++, m); else this.free.setMatrixAt(n0++, m);
    }
    this.free.count = n0; this.freeA.count = n1; this.free.instanceMatrix.needsUpdate = this.freeA.instanceMatrix.needsUpdate = true;
    // tear + leak
    const tr = clamp(p.tear); this.tg.visible = tr > 0.01 || p.plug > 0.01; this.tg.scale.setScalar(Math.max(0.01, tr)); this.rimM.emissiveIntensity = 0.6 + 0.2 * Math.sin(t * 4);
    const lk = clamp(p.leak); let k = 0;
    for (let i = 0; i < 46 && lk > 0.01; i++) {
      if (hash(i + 70) > lk) continue; const u = fract(hash(i) + t * 0.3), a = (hash(i + 5) - 0.5) * 1.5;
      P.set(a * (0.6 + 0.9 * u), this.C.y - 0.1 - 3.2 * u - 1.6 * u * u, this.C.z + 0.3 + 1.2 * u + 0.5 * hash(i + 8)); q.setFromAxisAngle(this.ps[i][5], t * 2 + i); s.setScalar(0.42 * ends(u, 0.1, 0.25) * smooth(tr * 2)); m.compose(P, q, s); this.out.setMatrixAt(k++, m);
    }
    this.out.count = k; this.out.visible = k > 0; this.out.instanceMatrix.needsUpdate = true;
    // plug: platelets fly in from the stream (above) one after another
    const pl = clamp(p.plug); k = 0;
    this.pg.forEach((c, i) => { const a = smooth((pl * 1.15 - i / this.NG) * 8); if (a < 0.02) return; P.set(c[0] - (1 - a) * 2.4, c[1] + (1 - a) * 1.6, c[2] - (1 - a) * 1.6); q.setFromAxisAngle(c[6], c[4]); s.setScalar(c[3] * a); m.compose(P, q, s); this.plugI.setMatrixAt(k++, m); });
    this.plugI.count = k; this.plugI.visible = k > 0; this.plugI.instanceMatrix.needsUpdate = true;
    const ms = clamp(p.mesh); k = 0;
    this.ng.forEach((g, i) => { const a = smooth((ms * 1.1 - i / this.NM) * 9); if (a < 0.02) return; const A = i % 2 ? g[0] : g[2], M1 = g[1]; N.subVectors(M1, A); const L = N.length() * a; q.setFromUnitVectors(UP, N.normalize()); P.copy(A).addScaledVector(N, L / 2); s.set(0.045, L, 0.045); m.compose(P, q, s); this.net.setMatrixAt(k++, m); });
    this.net.count = k; this.net.visible = k > 0; this.net.instanceMatrix.needsUpdate = true;
    // clots
    const cl = clamp(p.clots); this.cl.forEach((c, i) => { const a = smooth((cl * 1.05 - i / 11) * 7); c.g.visible = a > 0.01; c.g.scale.setScalar(Math.max(0.001, a * (1 + 0.015 * Math.sin(t * 2 + i)))); });
    this.bigC.g.visible = big > 0.01; this.bigC.g.scale.setScalar(Math.max(0.001, big));
    // signs in the stream
    const S = this.S, str = (key, amt, n, seed, v = 0.03) => { const Q = S[key], a = clamp(amt); Q.begin(); for (let i = 0; i < n; i++) { const w = smooth((a - i / n) * 8); if (w < 0.02) continue; const u = fract(hash(i + seed) + t * v * (0.7 + 0.6 * hash(i + seed + 9)) * Math.min(1, 0.15 + sp / 5)); this.pt(u, i + seed, P); Q.add(P, 0.96 * w * ends(u)); } };
    str('f', p.fac, 24, 100); S.f.end();
    str('germ', p.germ, 9, 200, 0.02); S.germ.end();
    str('dd', p.dd, 22, 300, 0.045); S.dd.end();
    str('arg', p.arg, 11, 400); S.arg.end();
    str('hep', p.hep, 13, 500); str('pf4', p.pf4, 10, 600); str('ab', p.ab, 10, 700);
    // joined together: heparin + PF4 + antibody ride as one and dock on a platelet
    const cx = clamp(p.cx); for (let i = 0; i < 8; i++) {
      const w = smooth((cx - i / 8) * 7); if (w < 0.02) continue; const u = fract(hash(i + 810) + t * 0.022 * Math.min(1, 0.15 + sp / 5)); this.pt(u, i + 820, P, 0.6); const a = 0.97 * w * ends(u), o = 1.4 * (1 - w);
      this._v.copy(P); this._v.x -= 0.44 + o; S.hep.add(this._v, a); this._v.copy(P); this._v.x += 0.44 + o; S.pf4.add(this._v, a); this._v.copy(P); this._v.y += 0.72 + o; this._v.z += 0.05; S.ab.add(this._v, a);
    }
    S.hep.end(); S.pf4.end(); S.ab.end();
    // plasmin works on the net and on the clots
    const ct = clamp(p.cut), Q = S.cut; Q.begin(); if (ct > 0.01) {
      const W = [this.anchors.plug, this.cl[2].at, this.cl[1].at, this.cl[0].at, this.cl[3].at];
      for (let i = 0; i < 8; i++) { const onT = i < 3, w = onT ? tr : cl; if (w < 0.05) continue; const g = onT ? W[0] : W[1 + (i % 4)]; P.copy(g); P.x += Math.cos(i * 2.1) * (onT ? 1.3 : 1.05) + 0.16 * Math.sin(t * 5 + i); P.y += Math.sin(i * 2.1) * (onT ? 0.7 : 0.8) + 0.1 * Math.cos(t * 4 + i); P.z += onT ? 0.3 : 0.9; Q.add(P, ct * smooth(w * 3)); }
    } Q.end();
  }
}
registerActor('coagVessel', (c, x) => new CoagVessel(c, x));

/* ============================================================ coagBag */
function labelTex(lines, bg, ink) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 256, 128); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; let px = 56; do { g.font = '800 ' + px + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; px -= 2; } while (g.measureText(lines).width > 232);
  g.fillText(lines, 128, 66); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
class CoagBag extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { hep: 0, stop: 0, arg: 0 });
    const mk = (x, txt, bg, flu) => {
      const g = new THREE.Group(); g.position.set(x, 6.6, 0.6); this.group.add(g);
      const ms = [new THREE.MeshPhysicalMaterial({ color: '#dcecf8', emissive: '#3a5a78', emissiveIntensity: 0.4, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.45, depthWrite: false }), solid(flu, flu, 0.35, { transparent: true, opacity: 0.8 }), new THREE.MeshBasicMaterial({ map: labelTex(txt, bg, '#ffffff'), transparent: true }), solid('#c8e4f4', '#3a6a88', 0.4, { transparent: true })];
      ms.forEach((m) => { m.userData.o = m.opacity; });
      const body = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 40, 30), (d, o) => { const e = (v, k) => Math.sign(v) * Math.pow(Math.abs(v), k); return o.set(e(d.x, 0.55) * 1.35, e(d.y, 0.55) * 1.75, d.z * 0.55); }), ms[0]); g.add(body);
      const fl = new THREE.Mesh(body.geometry, ms[1]); fl.scale.set(0.93, 0.72, 0.8); fl.position.y = -0.42; g.add(fl);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), ms[2]); lb.position.set(0, 0, 0.72); lb.renderOrder = 6; g.add(lb);
      const ln = new THREE.Mesh(new THREE.TubeGeometry(crv([[0, -1.7, 0], [0.05, -2.9, 0.1], [-0.05, -4.3, 0.2]]), 24, 0.08, 10, false), ms[3]); g.add(ln);
      return { g, ms };
    };
    this.h = mk(-1.75, 'HEPARIN', '#1864ab', '#4a9ae8'); this.a = mk(1.75, 'ARGATROBAN', '#0b7a6c', '#3ac8b4');
    this.noM = new THREE.MeshBasicMaterial({ color: '#ff3048', transparent: true, opacity: 0, depthTest: false, depthWrite: false });
    this.no = new THREE.Group(); this.no.position.set(-1.75, 6.6, 1.9); this.group.add(this.no);
    this.no.add(new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.15, 12, 60), this.noM)); const bar = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.28, 0.1), this.noM); bar.rotation.z = -Math.PI / 4; this.no.add(bar); this.no.children.forEach((m) => { m.renderOrder = 8; });
    this.anchors = { hep: new THREE.Vector3(-1.9, 8.6, 0.6), arg: new THREE.Vector3(2.2, 8.6, 0.6) };
  }
  update(dt, ctx) {
    const p = this.p, st = clamp(p.stop);
    [[this.h, clamp(p.hep) * (1 - 0.55 * st)], [this.a, clamp(p.arg)]].forEach(([b, v]) => { b.g.visible = v > 0.01; b.ms.forEach((m) => { m.opacity = m.userData.o * v; }); b.g.position.y = 6.6 + 1.2 * (1 - smooth(Math.min(1, v * 2))); });
    this.no.visible = st > 0.01; this.noM.opacity = 0.95 * st; this.no.scale.setScalar(1 + 0.6 * (1 - smooth(st))); if (ctx.camera) this.no.quaternion.copy(ctx.camera.quaternion);
  }
}
registerActor('coagBag', (c, x) => new CoagBag(c, x));

export default { CoagBody, CoagVessel, CoagBag };
