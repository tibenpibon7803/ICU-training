/*!
 * Acid-base actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/multi/journey-actors-acidbase.js';   // also loads the cardio actors (hfBody)
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   abScale   a balance: orange acid in one pan, blue bicarbonate in the other, a needle on a colored arc.
 *             acid, base (0..1 how full), tip (-1 base .. 0 level .. 1 acid)                  anchors: center, acid, base, needle
 *   abBody    the hologram body (every hfBody param and anchor still works) with breathing lungs, a stomach and a small abScale in front of the legs:
 *             rate (breaths/min), deep (0..1), co2 (0..1 CO2 in the blood), out (0..1 CO2 leaves the mouth), vom (0..1 stomach acid is lost),
 *             acid, base, tip (for the scale)                                                  extra anchors: mouth, lungR, stomach, scale
 *   abCells   body cells above, a small vessel below: make (0..1 the cells give off CO2), ride (0..1 it rides in the blood)      anchors: center, cell, co2, vessel
 *   abTubule  a kidney tube cut open, a vessel under it: save (0..1 bicarbonate goes back to the blood), dump (0..1 acid leaves with the urine)  anchors: center, save, dump, vessel
 *   abSponge  the buffer sponge: acid (0..1 falling), soak (0..1 how full it is), spill (0..1 it is full, acid stays), names (0..1 L and ketone signs)    anchors: center, sponge, acid, spill
 *   abHeart   what acid does: weak (0..1 the heart squeezes less), wide (0..1 the vessel goes slack), swap (0..1 H+ goes into the cell, K+ comes out)     anchors: center, heart, vessel, cell, k
 *   abGas     a big blood gas slip: step (0..4 lines light up one by one)                      anchors: center, l1, l2, l3, l4
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';
import { HfActors } from '../cardio/journey-actors-cardio.js';

const { registerActor, BaseActor } = Journey;
const { CurveTable, CellFlow, GlowPoints, makeWallMaterial, deformSphere, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fract = (x) => x - Math.floor(x);
const crv = (pts) => new THREE.CatmullRomCurve3(pts.map(V3), false, 'centripetal');
const ends = (u, a = 0.08, b = 0.12) => smooth(u / a) * smooth((1 - u) / b);
const solid = (color, emissive, ei = 0.5, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: ei, roughness: 0.35, clearcoat: 0.8 }, o));
const glassy = (color, emissive, op, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: 0.5, roughness: 0.15, clearcoat: 1, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide }, o));
const inst = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m; };
const tube = (c, r, m, seg = 90, rad = 20) => new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, rad, false), m);
const lumpy = (a, f, s = 26) => deformSphere(new THREE.SphereGeometry(1, s, Math.round(s * 0.75)), (d, o) => { const n = 1 + a * Math.sin(d.x * f + 1) * Math.sin(d.y * (f - 1) + 2) * Math.cos(d.z * f); return o.set(d.x * n, d.y * n, d.z * n); });
const softBox = (seg = 16) => deformSphere(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), (d, o) => { const e = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.45); return o.set(e(d.x), e(d.y), e(d.z)); });
const FONT = 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/* round signs with a letter that always face the camera */
const KIND = { co2: ['#ff8a3d', '#c44a08', '#2b1000', 'CO₂', 46], h: ['#ffb03d', '#e8590c', '#2b1000', 'H⁺', 60], b: ['#7cc4ff', '#1971c2', '#ffffff', 'HCO₃⁻', 34], k: ['#e6a8ff', '#9c36b5', '#ffffff', 'K⁺', 60], l: ['#eaff8a', '#94b80c', '#243000', 'L', 66], t: ['#ffd9a0', '#d9820a', '#2b1a00', 'Ket', 50] };
function signTex(kind) {
  const q = KIND[kind], c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(46, 40, 6, 64, 64, 62); g.addColorStop(0, q[0]); g.addColorStop(1, q[1]);
  x.fillStyle = g; x.beginPath(); x.arc(64, 64, 58, 0, TAU); x.fill(); x.fillStyle = q[2]; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 ' + q[4] + FONT; x.fillText(q[3], 64, 67); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
class Signs {
  constructor(kind, max, ctx, size, parent) {
    this.max = max; this.base = size; this.n = 0; const g = this.geo = new THREE.BufferGeometry(), dyn = (a, n) => new THREE.BufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage);
    this.pos = new Float32Array(max * 3); this.size = new Float32Array(max); this.alpha = new Float32Array(max); g.setAttribute('position', dyn(this.pos, 3)); g.setAttribute('aSize', dyn(this.size, 1)); g.setAttribute('aAlpha', dyn(this.alpha, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 500 }, uMap: { value: signTex(kind) } }, transparent: true, depthWrite: false,
      vertexShader: 'attribute float aSize; attribute float aAlpha; uniform float uScale; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(0.05, -mv.z), 0.0, 220.0); vA = aAlpha; }',
      fragmentShader: 'uniform sampler2D uMap; varying float vA;\nvoid main(){ vec4 c = texture2D(uMap, vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)); if (c.a * vA < 0.01) discard; gl_FragColor = vec4(c.rgb * 0.85, c.a * vA);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
    });
    ctx.pointMats.push(this.mat); this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 9; parent.add(this.points);
  }
  begin() { this.n = 0; }
  add(x, y, z, a = 1, k = 1) { if (a < 0.02 || this.n >= this.max) return; const i = this.n++; this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z; this.alpha[i] = a; this.size[i] = this.base * k; }
  end() { this.geo.setDrawRange(0, this.n); const a = this.geo.attributes; a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = true; }
}
const redVessel = (G, pts, R, S, len) => { const v = {}; v.T = new CurveTable(crv(pts), 140); v.m = makeWallMaterial({ R, length: len, color: '#c8202e', emissive: '#48060c', opacity: 0.38, side: THREE.FrontSide, fresAmt: 0.9, waveLen: 9 }); v.mesh = tube(v.T.curve, R, v.m, 120, 28); v.mesh.renderOrder = 5; G.add(v.mesh); v.f = new CellFlow({ table: v.T, R, max: 120, geo: S.rbcGeo, mat: S.rbcMat, scale: [R * 0.26, R * 0.34], fill: 0.7, seed: 8 }); G.add(v.f.mesh); return v; };

/* ============================================================ abScale */
class Scale3 {
  constructor(G, o = {}) {
    const A = this.A = 4.7, steel = solid('#c9d6e6', '#3a4a60', 0.45, { metalness: 0.55 }), gold = solid('#ffd166', '#8a5a08', 0.6, { metalness: 0.4 }); this.g = new THREE.Group(); G.add(this.g);
    const cyl = (r, r2, h, m, x, y, z, p) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r, r2, h, 36), m); q.position.set(x, y, z); (p || this.g).add(q); return q; };
    cyl(0.16, 0.24, 6.6, steel, 0, -0.3, -0.3); cyl(1.7, 2.1, 0.45, steel, 0, -3.7, -0.3); cyl(1.2, 1.7, 0.3, gold, 0, -3.35, -0.3);
    this.beam = new THREE.Group(); this.beam.position.set(0, 3, 0); this.g.add(this.beam); const bm = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, A * 2, 6, 16), gold); bm.rotation.z = Math.PI / 2; this.beam.add(bm); this.g.add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), gold)); this.g.children[this.g.children.length - 1].position.set(0, 3, 0.05);
    this.pans = [-1, 1].map((s) => { const p = new THREE.Group(), col = s < 0 ? ['#ff9a4a', '#a03a00'] : ['#7cc4ff', '#0b4a8a']; const d = new THREE.Mesh(new THREE.SphereGeometry(1.95, 44, 16, 0, TAU, Math.PI * 0.62, Math.PI * 0.38), glassy(col[0], col[1], 0.5)); d.position.y = -2.0; d.renderOrder = 6; const rim = new THREE.Mesh(new THREE.TorusGeometry(1.83, 0.07, 10, 60), solid(col[0], col[1], 0.7)); rim.rotation.x = Math.PI / 2; rim.position.y = -2.72; p.add(d, rim); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + 0.5, c = crv([[0, 0, 0], [Math.cos(a) * 1.8, -2.7, Math.sin(a) * 1.8]]); p.add(tube(c, 0.03, steel, 4, 6)); } this.g.add(p); return p; });
    this.N = 26; const sph = new THREE.SphereGeometry(1, 20, 14); this.b = [solid('#ff7a2a', '#b03a00', 0.75), solid('#4aa8ff', '#0b4a9a', 0.75)].map((m, k) => { const q = inst(sph, m, this.N); this.pans[k].add(q); return q; }); this.slots = []; for (let i = 0; i < this.N; i++) { const L = i < 12 ? 0 : i < 20 ? 1 : i < 25 ? 2 : 3, j = i - [0, 12, 20, 25][L], n = [12, 8, 5, 1][L]; let r, a; if (L === 0) { r = j < 8 ? 1.22 : 0.44; a = j < 8 ? j / 8 * TAU : (j - 8) / 4 * TAU; } else if (L === 1) { r = j < 6 ? 0.86 : 0.24; a = j < 6 ? j / 6 * TAU : (j - 6) / 2 * TAU; } else { r = L === 2 ? 0.45 : 0; a = j / n * TAU; } this.slots.push([Math.cos(a) * r, -3.12 + L * 0.62 + (r > 1 ? 0.18 : 0), Math.sin(a) * r]); }
    // arc and needle
    const arc = (a0, a1, col) => { const m = new THREE.Mesh(new THREE.RingGeometry(1.75, 2.15, 40, 1, a0, a1 - a0), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, toneMapped: false })); m.position.set(0, 3.5, -0.25); this.g.add(m); }; const q = Math.PI / 2; arc(q + 0.2, q + 1.05, '#c94a14'); arc(q - 0.2, q + 0.2, '#2f9e44'); arc(q - 1.05, q - 0.2, '#1c6cc0');
    this.nd = new THREE.Group(); this.nd.position.set(0, 3.5, 0); const nm = new THREE.Mesh(new THREE.ConeGeometry(0.11, 2.05, 12), solid('#ffffff', '#c8d8ff', 0.8)); nm.position.y = 1.02; this.nd.add(nm); this.g.add(this.nd); this.M = new THREE.Matrix4(); this.t = null;
  }
  update(acid, base, tip, time) {
    const T = clamp(tip, -1, 1), a = T * 0.3 + 0.012 * Math.sin(time * 1.3), A = this.A, M = this.M; this.beam.rotation.z = a; this.nd.rotation.z = T * 0.85 + 0.02 * Math.sin(time * 1.3);
    this.pans.forEach((p, k) => { const s = k ? 1 : -1; p.position.set(s * A * Math.cos(a), 3 + s * A * Math.sin(a), 0); });
    [acid, base].forEach((v, k) => { const f = clamp(v) * this.N; for (let i = 0; i < this.N; i++) { const w = smooth(clamp(f - i)), s = this.slots[i]; M.makeScale(0.38 * w + 1e-4, 0.38 * w + 1e-4, 0.38 * w + 1e-4); M.setPosition(s[0], s[1] + (1 - w) * 2.4, s[2]); this.b[k].setMatrixAt(i, M); } this.b[k].instanceMatrix.needsUpdate = true; });
  }
  pan(k, out) { const p = this.pans[k].position; return out.set(p.x * 1, p.y - 1.6, 1.2); }
}
class AbScale extends BaseActor {
  constructor(cfg, ctx) { super(cfg, ctx, { acid: 0.5, base: 0.5, tip: 0 }); this.s = new Scale3(this.group); const v = [new THREE.Vector3(), new THREE.Vector3()]; this.anchors = { center: new THREE.Vector3(0, 1, 0), acid: () => this.s.pan(0, v[0]), base: () => this.s.pan(1, v[1]), needle: new THREE.Vector3(0, 5.8, 0) }; }
  update(dt, ctx) { this.s.update(this.p.acid, this.p.base, this.p.tip, ctx.time); }
}
registerActor('abScale', (c, x) => new AbScale(c, x));

/* ============================================================ abBody */
class AbBody extends HfActors.HfBody {
  constructor(cfg, ctx) {
    super(cfg, ctx); const D = { rate: 14, deep: 0.5, co2: 0.35, out: 0.5, vom: 0, acid: 0.5, base: 0.5, tip: 0 }; for (const k in D) { this.defaults[k] = D[k]; if (this.p[k] == null) this.p[k] = D[k]; }
    this.kidneys.forEach((m) => { m.scale.setScalar(1.3); m.position.z = 0.2; }); const G = this.group, H = this.H;
    this.st = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 36, 26), (d, o) => o.set(d.x * 0.62 + 0.25 * d.y * d.y - 0.1, d.y * 0.72, d.z * 0.42)), solid('#e89a8a', '#5a1a10', 0.6, { transparent: true, opacity: 0.75 })); this.st.position.set(0.72, 2.15, 0.55); this.st.rotation.z = -0.5; G.add(this.st);
    this.holdG = new THREE.Group(); this.holdG.position.set(0, -4.3, 3.0); this.holdG.scale.setScalar(0.54); G.add(this.holdG); this.s = new Scale3(this.holdG);
    this.co = new Signs('co2', 90, ctx, 0.62, G); this.hs = new Signs('h', 40, ctx, 0.6, G); this.ph = 0; this._P = new THREE.Vector3();
    const P = [[[0.7, -3, 0.5], [0.3, 0.4, 0.5], [H.x, H.y, 0.7], [-0.7, 4.3, 0.7], [-1.1, 5.0, 0.7]], [[-0.7, -3, 0.5], [-0.3, 0.4, 0.5], [H.x, H.y, 0.7], [0.9, 4.3, 0.7], [1.2, 5.0, 0.7]], [[2.6, -0.4, 0.5], [2.3, 3.5, 0.5], [1.6, 5.2, 0.6], [0.2, 4.9, 0.7], [-0.9, 4.6, 0.7]], [[-2.6, -0.4, 0.5], [-2.3, 3.5, 0.5], [-1.6, 5.2, 0.6], [0, 4.9, 0.7], [1.0, 4.6, 0.7]]]; this.TB = P.map((q) => new CurveTable(crv(q), 80));
    this.TO = [-1, 1].map((s) => new CurveTable(crv([[s * 1.0, 4.7, 0.7], [s * 0.35, 5.8, 0.6], [0, 6.7, 0.7], [0.3, 7.35, 1.2], [1.8 + s * 0.3, 7.7 + s * 0.35, 1.8], [4.0, 8.2 + s * 0.8, 2]]), 100));
    this.TV = new CurveTable(crv([[0.8, 2.2, 1.1], [0.2, 3.6, 0.9], [0, 5.6, 0.8], [0.1, 6.9, 0.9], [0.5, 7.3, 1.4], [1.7, 6.4, 1.9], [2.6, 4.2, 2.1], [3.2, 1.4, 2.1]]), 100);
    Object.assign(this.anchors, { mouth: new THREE.Vector3(2.0, 7.9, 1.6), lungR: new THREE.Vector3(-1.4, 5.1, 0.6), stomach: new THREE.Vector3(1.1, 2.2, 1), kid: new THREE.Vector3(-1.2, 0.95, 0.5), scale: new THREE.Vector3(0, -2.0, 3.2) });
  }
  update(dt, ctx) {
    super.update(dt, ctx); const p = this.p, t = ctx.time, P = this._P; this.ph += dt * p.rate / 60; const br = 0.5 - 0.5 * Math.cos(this.ph * TAU), d = lerp(0.05, 0.24, clamp(p.deep));
    this.lungs.forEach((L) => { L.m.scale.setScalar(0.97 + d * br); }); this.s.update(p.acid, p.base, p.tip, t);
    this.co.begin(); const n = Math.round(44 * clamp(p.co2)); for (let i = 0; i < n; i++) { const u = fract(hash(i + 3) + t * 0.09), T = this.TB[i % 4]; T.sample(u, P); this.co.add(P.x + (hash(i + 5) - 0.5) * 0.3, P.y, P.z + 0.3, 0.95 * ends(u, 0.08, 0.1)); }
    const o = clamp(p.out), m = Math.round(40 * o), sp = 0.1 + p.rate / 160; for (let i = 0; i < m; i++) { const u = fract(hash(i + 50) + t * sp * 0.8); this.TO[i % 2].sample(u, P); this.co.add(P.x, P.y + (hash(i + 9) - 0.5) * 0.7 * u, P.z, 0.95 * ends(u, 0.08, 0.3), 0.85 + 0.4 * u); } this.co.end();
    this.hs.begin(); const v = clamp(p.vom); for (let i = 0; i < 9 * smooth(v * 5); i++) this.hs.add(0.78 + 0.34 * Math.cos(i * 2.4) * hash(i + 2) * 1.4, 2.15 + 0.5 * Math.sin(i * 2.4) * hash(i + 7) * 1.3, 1.1, smooth(v * 5) * (1 - 0.7 * v)); for (let i = 0; i < 22 && v > 0.02; i++) { const u = fract(hash(i + 30) + t * 0.22); this.TV.sample(u, P); this.hs.add(P.x + (hash(i) - 0.5) * 0.8 * u, P.y, P.z, v * ends(u, 0.08, 0.15)); } this.hs.end();
  }
}
registerActor('abBody', (c, x) => new AbBody(c, x));

/* ============================================================ abCells */
class AbCells extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { make: 1, ride: 1 }); const G = this.group; this.c = []; const pos = [[-5.6, 3.1, -0.6], [-1.9, 3.5, 0], [1.9, 3.2, -0.3], [5.6, 3.5, -0.6], [-3.8, 6.3, -1.4], [0, 6.6, -1.2], [3.8, 6.4, -1.4]];
    pos.forEach((q, i) => { const g = new THREE.Group(); const s = new THREE.Mesh(lumpy(0.05, 4, 40), glassy('#ffc9a8', '#8a3a18', 0.34)); s.scale.set(1.85, 1.5, 1.4); s.renderOrder = 4; const n = new THREE.Mesh(lumpy(0.05, 5, 24), solid('#8a5ac8', '#2a0a5a', 0.6)); n.scale.setScalar(0.55); n.position.set(-0.3, 0.25, -0.2); g.add(n, s); for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.42, 6, 14), solid('#ffb04a', '#ff7a1a', 1)); m.position.set([0.75, -0.8, 0.5][k], [0.4, -0.6, -0.65][k], 0.5); m.rotation.z = k * 1.2 + 0.6; g.add(m); } g.position.set(...q); G.add(g); this.c.push({ g, y: q[1], q }); });
    this.v = redVessel(G, [[-15, -1.6, 0], [-6, -2.0, 0.2], [2, -1.6, 0.2], [8, -1.9, 0.1], [15, -1.5, 0]], 1.75, ctx.shared, 30); this.s = new Signs('co2', 130, ctx, 0.95, G); this._P = new THREE.Vector3();
    this.anchors = { center: new THREE.Vector3(0, 1.4, 0), cell: new THREE.Vector3(-1.9, 4.6, 1), co2: new THREE.Vector3(2.6, 1.4, 1), vessel: new THREE.Vector3(4.4, -3.6, 1) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._P, mk = clamp(p.make), r = clamp(p.ride); this.c.forEach((q, i) => { q.g.position.y = q.y + 0.08 * Math.sin(t * 0.9 + i); q.g.scale.setScalar(1 + 0.02 * Math.sin(t * 2 + i)); }); this.v.m.userData.u.uPhase.value = ctx.beat.phase * TAU; this.v.f.update(dt, 3, 0.8, 1);
    this.s.begin(); for (let i = 0; i < 44 * mk; i++) { const c = this.c[i % this.c.length].q, u = fract(hash(i) + t * 0.13), x = c[0] + (hash(i + 5) - 0.5) * 1.6 + u * u * 1.6, y = lerp(c[1] - 0.3, -1.5, u); this.s.add(x, y, 1.6, 0.95 * ends(u, 0.1, 0.12)); } for (let i = 0; i < 34 * r; i++) { const u = fract(hash(i + 90) + t * 0.075); this.v.T.sample(u, P); this.s.add(P.x, P.y + (hash(i + 7) - 0.5) * 2.2, 1.7, 0.95 * ends(u, 0.05, 0.05)); } this.s.end();
  }
}
registerActor('abCells', (c, x) => new AbCells(c, x));

/* ============================================================ abTubule */
class AbTubule extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { save: 0, dump: 0 }); const G = this.group; // tube: a row of cells above and below a yellow channel
    const cg = softBox(26), cm = solid('#e8a07a', '#6a2a10', 0.45), nm = solid('#8a3a5a', '#3a0a2a', 0.6); for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(cg, cm); m.position.set(-11.2 + i * 2.8, r ? 0.5 : 6.2, -0.3); m.scale.set(1.36, 1.0, 1.4); const n = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 12), nm); n.position.set(m.position.x, m.position.y + (r ? -0.2 : 0.2), 1.0); G.add(m, n); }
    const back = new THREE.Mesh(new THREE.PlaneGeometry(32, 5.4), new THREE.MeshBasicMaterial({ color: '#5c4a12' })); back.position.set(0, 3.35, -1.2); G.add(back); this.fl = new GlowPoints(130, ctx, { color: '#ffe27a', size: 0.3 }); G.add(this.fl.points);
    this.v = redVessel(G, [[-15, -3.6, 0], [-6, -4, 0.2], [2, -3.6, 0.2], [8, -4, 0.1], [15, -3.6, 0]], 1.7, ctx.shared, 30); this.b = new Signs('b', 90, ctx, 1.25, G); this.h = new Signs('h', 60, ctx, 0.95, G); this._P = new THREE.Vector3();
    this.anchors = { center: new THREE.Vector3(0, 0.6, 0), save: new THREE.Vector3(-4.4, -1.2, 1.4), dump: new THREE.Vector3(5.6, 3.4, 1.2), vessel: new THREE.Vector3(5, -5.6, 1) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._P, sv = clamp(p.save), dm = clamp(p.dump); this.v.m.userData.u.uPhase.value = ctx.beat.phase * TAU; this.v.f.update(dt, 3, 0.8, 1); for (let i = 0; i < 130; i++) { const u = fract(hash(i) + t * 0.07); P.set(lerp(-14, 14, u), 3.35 + (hash(i + 4) - 0.5) * 3, 0.2); this.fl.setPos(i, P); this.fl.alpha[i] = 0.55 * ends(u); } this.fl.commit(130);
    this.b.begin(); for (let i = 0; i < 40; i++) { const u = fract(hash(i + 11) + t * 0.07), go = hash(i + 31) < sv * 1.02, x0 = lerp(-13, 1, hash(i + 2)), y0 = 3.35 + (hash(i + 8) - 0.5) * 2; let x, y; if (!go) { x = lerp(-13, 13, u); y = y0; } else if (u < 0.3) { x = lerp(-13, x0, u / 0.3); y = y0; } else if (u < 0.62) { const f = smooth((u - 0.3) / 0.32); x = x0 + 1.4 * Math.round(f * 0); y = lerp(y0, -3.8, f); } else { x = lerp(x0, x0 + 11, (u - 0.62) / 0.38); y = -3.8 + 0.5 * (hash(i) - 0.5) * 2; } this.b.add(x, y, 1.7, 0.95 * ends(u, 0.05, 0.06)); } this.b.end();
    this.h.begin(); for (let i = 0; i < 34 * dm; i++) { const u = fract(hash(i + 71) + t * 0.09), x0 = lerp(-9, 8, hash(i + 9)); let x, y; if (u < 0.4) { x = x0; y = lerp(-3.4, 3.0 + (hash(i) - 0.5) * 2, smooth(u / 0.4)); } else { x = lerp(x0, 14, (u - 0.4) / 0.6); y = 3.0 + (hash(i) - 0.5) * 2; } this.h.add(x, y, 1.9, 0.95 * ends(u, 0.06, 0.06)); } this.h.end();
  }
}
registerActor('abTubule', (c, x) => new AbTubule(c, x));

/* ============================================================ abSponge */
class AbSponge extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { acid: 1, soak: 0, spill: 0, names: 0 }); const G = this.group; this.m = solid('#ffe066', '#8a6a08', 0.4, { roughness: 0.95, clearcoat: 0 }); this.g = new THREE.Group(); this.g.position.y = -2.2; G.add(this.g);
    const b = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 90, 66), (d, o) => { const e = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.32), n = 1 + 0.025 * Math.sin(d.x * 17) * Math.sin(d.y * 15 + 1) * Math.sin(d.z * 16); return o.set(e(d.x) * 4.9 * n, e(d.y) * 1.75 * n, e(d.z) * 2.1 * n); }), this.m); this.g.add(b);
    const hm = solid('#8a6410', '#3a2600', 0.4, { roughness: 1, clearcoat: 0 }); for (let i = 0; i < 64; i++) { const top = i > 44, r = 0.12 + 0.22 * hash(i), h = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), hm); if (top) { h.position.set((hash(i + 3) - 0.5) * 8.2, 1.72, (hash(i + 9) - 0.5) * 3.2); h.scale.y = 0.3; } else { h.position.set((hash(i + 3) - 0.5) * 8.4, (hash(i + 9) - 0.5) * 2.7, 2.06); h.scale.z = 0.3; } this.g.add(h); }
    this.h = new Signs('h', 130, ctx, 0.95, G); this.l = new Signs('l', 60, ctx, 1.05, G); this.k = new Signs('t', 60, ctx, 1.05, G); this.C = [new THREE.Color('#ffe066'), new THREE.Color('#ff8a3a')];
    this.anchors = { center: new THREE.Vector3(0, 0.8, 0), sponge: new THREE.Vector3(-3.6, -4.2, 2.2), acid: new THREE.Vector3(3.4, 4.4, 1), spill: new THREE.Vector3(5.6, -1.2, 1.5) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, so = clamp(p.soak), sp = clamp(p.spill), nm = clamp(p.names); this.m.color.copy(this.C[0]).lerp(this.C[1], so * 0.8); this.g.scale.set(1 + 0.06 * so, 1 + 0.12 * so + 0.015 * Math.sin(t * 2.4), 1 + 0.05 * so);
    [this.h, this.l, this.k].forEach((s) => s.begin()); for (let i = 0; i < 60 * clamp(p.acid); i++) { const u = fract(hash(i) + t * 0.14), S = nm > 0.5 ? (i % 3 === 0 ? this.h : i % 3 === 1 ? this.l : this.k) : this.h, x = (hash(i + 7) - 0.5) * 9, side = x > 0 ? 1 : -1, away = hash(i + 19) < sp; let X = x, Y, a = 0.95 * ends(u, 0.08, 0.1); if (u < 0.55 || !away) { Y = lerp(7.4, away ? 0.6 : -1.2, Math.min(1, u / (away ? 0.55 : 1))); if (!away) a *= 1 - smooth((u - 0.82) * 7); } else { const f = (u - 0.55) / 0.45; X = lerp(x, side * 8.2, f); Y = 0.6 + 1.2 * Math.sin(f * 3) - 5.4 * f * f; } S.add(X, Y, 2.5, a); } 
    for (let i = 0; i < 26 * so; i++) this.h.add((hash(i + 43) - 0.5) * 8, -2.2 + (hash(i + 47) - 0.5) * 2.4, 2.5, 0.7, 0.62); [this.h, this.l, this.k].forEach((s) => s.end());
  }
}
registerActor('abSponge', (c, x) => new AbSponge(c, x));

/* ============================================================ abHeart */
class AbHeart extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { weak: 0, wide: 0, swap: 0 }); const G = this.group; this.hg = new THREE.Group(); this.hg.position.set(-3.6, 3.7, 0); this.hM = solid('#d9303c', '#6a0810', 0.65);
    const hb = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 64, 48), (d, o) => { const y = d.y, w = 1 - 0.42 * Math.pow(Math.max(0, -y), 1.4), c = 0.16 * Math.exp(-d.x * d.x * 9) * Math.max(0, y); return o.set(d.x * 2.0 * w - 0.35 * Math.max(0, -y), y * 2.25 - c * 3, d.z * 1.5 * w); }), this.hM); this.hg.add(hb); const ao = solid('#e8606a', '#7a1018', 0.6), vb = solid('#5a6ad8', '#1a2070', 0.6); this.hg.add(tube(crv([[0.2, 1.5, 0.3], [0.2, 2.9, 0.2], [-0.6, 3.5, 0], [-1.5, 2.8, -0.3], [-1.6, 1.6, -0.8]]), 0.42, ao, 50, 20), tube(crv([[-0.5, 1.4, 0.7], [-0.2, 2.4, 0.8], [0.9, 2.9, 0.4], [1.8, 2.7, 0]]), 0.36, vb, 40, 18), tube(crv([[-1.3, 1.2, 0.1], [-1.45, 3.6, 0.1]]), 0.3, vb, 10, 16));
    G.add(this.hg); this.v = redVessel(G, [[-15, -3.6, 0], [-6, -3.9, 0], [2, -3.6, 0], [9, -3.9, 0], [15, -3.6, 0]], 1, ctx.shared, 30);
    this.cell = new THREE.Mesh(lumpy(0.04, 4, 50), glassy('#ffe0b0', '#8a5a18', 0.3)); this.cell.position.set(3.9, 3.4, -0.4); this.cell.scale.set(2.9, 2.6, 2.0); this.cell.renderOrder = 4; const nu = new THREE.Mesh(lumpy(0.05, 5, 24), solid('#8a5ac8', '#2a0a5a', 0.6)); nu.position.set(3.9, 3.6, -1); nu.scale.setScalar(0.85); G.add(this.cell, nu);
    this.k = new Signs('k', 70, ctx, 0.95, G); this.h = new Signs('h', 50, ctx, 0.95, G); this.ph = 0;
    this.anchors = { center: new THREE.Vector3(0, 0.8, 0), heart: new THREE.Vector3(-3.6, 1.0, 1.6), vessel: new THREE.Vector3(-4.4, -5.7, 1), cell: new THREE.Vector3(3.9, 6.2, 0.4), k: new THREE.Vector3(4.6, -1.4, 1.4) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, w = clamp(p.weak), wd = clamp(p.wide), sw = clamp(p.swap), b = Math.pow(Math.max(0, Math.sin(ctx.beat.phase * TAU)), 2); this.hg.scale.setScalar(1.0 + 0.12 * w - lerp(0.17, 0.035, w) * b); this.hM.emissiveIntensity = lerp(0.75, 0.2, w); this.hM.color.set('#d9303c').lerp(new THREE.Color('#7a5058'), w * 0.7);
    const u = this.v.m.userData.u; u.uPhase.value = ctx.beat.phase * TAU; u.uScale.value = 1 + 0.85 * wd; this.v.f.update(dt, lerp(4, 1.3, wd), 0.75, 1 + 0.75 * wd);
    this.k.begin(); this.h.begin(); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(hash(i + 3)) * 1.9, x = 3.9 + Math.cos(a) * r * 1.1, y = 3.4 + Math.sin(a) * r, go = hash(i + 13) < sw * 0.75; if (!go) { this.k.add(x + 0.06 * Math.sin(t + i), y, 1.7, 0.95); continue; } const f = fract(hash(i + 23) + t * 0.12); this.k.add(lerp(x, 1 + 9 * hash(i + 37), f), lerp(y, -3.7 + (hash(i) - 0.5) * 1.6 * (1 + wd), smooth(f)), 1.7, 0.95 * ends(f, 0.08, 0.1)); }
    for (let i = 0; i < 26 * sw; i++) { const f = fract(hash(i + 63) + t * 0.12), a = i * 2.1; this.h.add(lerp(9.6 + hash(i), 3.9 + Math.cos(a) * 1.5, f), lerp(-3 + 8 * hash(i + 5), 3.4 + Math.sin(a) * 1.4, f), 1.9, 0.95 * ends(f, 0.08, 0.12)); } this.k.end(); this.h.end();
  }
}
registerActor('abHeart', (c, x) => new AbHeart(c, x));

/* ============================================================ abGas */
class AbGas extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { step: 0 }); const G = this.group, W = 9.4, H = 11.2, paper = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.2), new THREE.MeshStandardMaterial({ color: '#f4f7fb', emissive: '#5a6a80', emissiveIntensity: 0.35, roughness: 0.9 })); G.add(paper);
    const L = cfg.lines || [], tex = (q, i, on) => { const c = document.createElement('canvas'); c.width = 860; c.height = 220; const x = c.getContext('2d'); x.fillStyle = on ? q.color : '#dfe7f0'; x.beginPath(); x.roundRect(6, 6, 848, 208, 34); x.fill(); const ink = on ? '#ffffff' : '#7a8798'; x.fillStyle = ink; x.textBaseline = 'middle'; x.textAlign = 'left'; x.font = '800 84' + FONT; x.fillText(q.name, 40, on ? 76 : 112); x.textAlign = 'right'; x.font = '800 104' + FONT; x.fillText(q.value, 816, on ? 80 : 114); if (on) { x.textAlign = 'left'; x.font = '700 50' + FONT; x.fillText(q.say, 40, 168); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
    this.r = L.map((q, i) => { const y = 3.95 - i * 2.62, mk = (on) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 2.2), new THREE.MeshBasicMaterial({ map: tex(q, i, on), transparent: true, toneMapped: false })); m.position.set(0, y, on ? 0.16 : 0.13); G.add(m); return m; }; return { off: mk(false), on: mk(true), y }; }); this.anchors = { center: new THREE.Vector3(0, 0, 0) }; this.r.forEach((q, i) => { this.anchors['l' + (i + 1)] = new THREE.Vector3(4.4, q.y, 0.3); });
  }
  update(dt, ctx) { const s = this.p.step; this.group.rotation.y = 0.1 * Math.sin(ctx.time * 0.5); this.r.forEach((q, i) => { const w = smooth(clamp((s - i) * 2)); q.on.material.opacity = w; q.on.visible = w > 0.01; const cur = clamp(1 - Math.abs(s - i - 1) * 2); q.on.position.z = 0.16 + 0.35 * cur; }); }
}
registerActor('abGas', (c, x) => new AbGas(c, x));

export default { AbScale, AbBody, AbCells, AbTubule, AbSponge, AbHeart, AbGas };
