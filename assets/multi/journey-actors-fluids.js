/*!
 * Fluid and electrolyte actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/multi/journey-actors-fluids.js';
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js). Every actor has the anchor "center".
 *   flRooms   three glass rooms of water: cell, betw, ves (0..1 how full), salts (0..1 sodium outside, potassium inside)      anchors: cell, betw, vessel
 *   flSalt    one tank, a wall with holes in the middle: salt (0..1 salt falls in on the right), shift (0..1 water follows)   anchors: left, right, wall
 *   flPump    a piece of cell wall with a turning pump: run (0..1)                                                            anchors: pump, out, inn
 *   flBrain   a brain cell in a tight skull: size (-1 shrunken .. 0 .. 1 swollen), na (0..1 sodium around it), fit (0..1)     anchors: cell, skull, water
 *   flHeart   a beating heart and its strip: k (-1 low .. 0 .. 1 high)                                                        anchors: heart, strip, k
 *   flMuscle  sliding muscle threads and a nerve: ca (0..1 calcium), fire (0..1 the nerve fires by itself)                    anchors: muscle, ca, nerve
 *   flDoor    a kidney tube with one door: open (0..1), mg (0..1 magnesium holds the door)                                    anchors: door, k, urine
 *   flBreath  two lungs over the breathing muscle: energy (0..1), move (0..1 phosphate moves into the cells)                  anchors: lung, dia, phos
 *   flLeak    a vessel with gaps: leak (0..1 water runs out), swell (0..1 the tissue is thick)                                anchors: vessel, water, skin
 *   flDrip    bag, pump and a vein: rate (0..1), go (0..1 the drip runs)                                                      anchors: bag, pump, vein
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';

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
const KIND = { na: ['#ffb066', '#d9480f', '#2b1000', 'Na⁺', 50], k: ['#e6a8ff', '#9c36b5', '#ffffff', 'K⁺', 60], ca: ['#8ec8ff', '#1864ab', '#ffffff', 'Ca²⁺', 42], mg: ['#a6f0b4', '#2b8a3e', '#06240e', 'Mg²⁺', 40], p: ['#7ff0f0', '#0b7285', '#ffffff', 'PO₄', 44] };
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

/* a block of water with a moving top */
class Water {
  constructor(G, w, h, d, x, y0, col, em) { this.h = h; this.y0 = y0; this.m = new THREE.Mesh(new THREE.BoxGeometry(w, 1, d, 24, 1, 1), new THREE.MeshPhysicalMaterial({ color: col, emissive: em, emissiveIntensity: 0.55, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.72, depthWrite: false })); this.b = this.m.geometry.attributes.position.array.slice(); this.w = w; this.m.position.set(x, 0, 0); this.m.renderOrder = 3; G.add(this.m); }
  set(f, t) { const h = Math.max(0.02, this.h * clamp(f, 0, 1.2)), a = this.m.geometry.attributes.position, b = this.b; for (let i = 0; i < a.count; i++) if (b[i * 3 + 1] > 0) a.array[i * 3 + 1] = 0.5 + (0.07 * Math.sin(b[i * 3] * 1.6 + t * 1.8 + this.w)) / h; a.needsUpdate = true; this.m.scale.y = h; this.m.position.y = this.y0 + h / 2; this.top = this.y0 + h; }
}
const frame = (G, w, h, d, x, y0, col) => { const m = solid(col, col, 0.35, { roughness: 0.8, clearcoat: 0.1 }), r = 0.09, bar = (a, b) => G.add(tube(new THREE.LineCurve3(V3(a), V3(b)), r, m, 1, 8)), X = [x - w / 2, x + w / 2], Z = [-d / 2, d / 2]; X.forEach((q) => Z.forEach((z) => bar([q, y0, z], [q, y0 + h, z]))); X.forEach((q) => bar([q, y0, Z[0]], [q, y0, Z[1]])); Z.forEach((z) => bar([X[0], y0, z], [X[1], y0, z])); const g = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glassy(col, col, 0.07, { emissiveIntensity: 0.2 })); g.position.set(x, y0 + h / 2, 0); g.renderOrder = 6; G.add(g); };
const arrow = (G, col) => { const g = new THREE.Group(), m = solid(col, col, 0.8, { transparent: true }); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.3, 14), m), b = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.8, 18), m); b.position.y = 1.0; g.add(a, b); g.userData.m = m; G.add(g); return g; };

/* ============================================================ flRooms */
const ROOM = [[-3.6, 6.4], [2.2, 3.6], [5.8, 2.0]];
class FlRooms extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { cell: 0.7, betw: 0.7, ves: 0.7, salts: 1 }); const G = this.group; const C = [['#4a9fe0', '#0b3a7a', '#9fd0ff'], ['#58c4dc', '#0b4a5a', '#b8f0ff'], ['#e0404c', '#5a0810', '#ff9aa2']];
    this.w = ROOM.map((r, i) => { frame(G, r[1], 6.4, 3, r[0], -3.2, C[i][2]); return new Water(G, r[1] - 0.2, 6.2, 2.8, r[0], -3.15, C[i][0], C[i][1]); });
    this.k = new Signs('k', 30, ctx, 0.95, G); this.n = new Signs('na', 40, ctx, 0.9, G); this.anchors = { center: new THREE.Vector3(0, 0, 0), cell: new THREE.Vector3(-3.6, 3.7, 1), betw: new THREE.Vector3(2.0, 3.7, 1), vessel: new THREE.Vector3(5.8, 3.7, 1) };
  }
  update(dt, ctx) { const p = this.p, t = ctx.time, F = [p.cell, p.betw, p.ves], s = clamp(p.salts); this.w.forEach((w, i) => w.set(F[i], t)); this.k.begin(); this.n.begin(); const put = (S, n, i0, r, w) => { for (let i = 0; i < n; i++) { const h = this.w[w].top + 3.15; S.add(r[0] + (hash(i + i0) - 0.5) * (r[1] - 1.1) + 0.15 * Math.sin(t * 0.7 + i), -2.6 + hash(i + i0 + 9) * Math.max(0.1, h - 1.1) + 0.12 * Math.sin(t + i * 2), 1.6, s * (h > 0.9 ? 1 : 0)); } }; put(this.k, 14, 3, ROOM[0], 0); put(this.n, 2, 60, ROOM[0], 0); put(this.n, 10, 30, ROOM[1], 1); put(this.n, 5, 44, ROOM[2], 2); this.k.end(); this.n.end(); }
}
registerActor('flRooms', (c, x) => new FlRooms(c, x));

/* ============================================================ flSalt */
class FlSalt extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { salt: 0, shift: 0 }); const G = this.group; frame(G, 11, 6.6, 3, 0, -3.3, '#9fd0ff'); this.w = [-2.8, 2.8].map((x) => new Water(G, 5.2, 6.4, 2.8, x, -3.25, '#4a9fe0', '#0b3a7a'));
    const m = solid('#ffd9a0', '#7a4a10', 0.6), n = 9; for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), m); s.position.set(0, -2.95 + i * 0.74, -1.15 + j * 0.77); G.add(s); }
    this.n = new Signs('na', 40, ctx, 1.0, G); this.d = new GlowPoints(120, ctx, { color: '#bfe8ff', size: 0.34 }); G.add(this.d.points); this.a = arrow(G, '#ffffff'); this.a.rotation.z = -Math.PI / 2; this.a.position.set(0, -1.4, 2.2); this.a.scale.setScalar(1.2); this._P = new THREE.Vector3();
    this.anchors = { center: new THREE.Vector3(0, 0, 0), left: new THREE.Vector3(-2.8, -4.1, 1), right: new THREE.Vector3(2.8, 3.9, 1), wall: new THREE.Vector3(0, 3.9, 1) };
  }
  update(dt, ctx) { const p = this.p, t = ctx.time, s = clamp(p.salt), f = clamp(p.shift), P = this._P; this.w[0].set(0.6 - 0.24 * f, t); this.w[1].set(0.6 + 0.24 * f, t); this.n.begin(); for (let i = 0; i < 20; i++) { const a = smooth(clamp(s * 22 - i)); if (a <= 0) continue; const y1 = -2.7 + hash(i + 9) * 2.9; this.n.add(0.95 + hash(i + 3) * 3.9, lerp(5.6, y1, a) + 0.12 * Math.sin(t + i), 1.7, Math.min(1, a * 3)); } this.n.end(); const q = f * (1 - f) * 4; this.a.userData.m.opacity = clamp(Math.max(q, f * 0.0)); this.a.visible = q > 0.03; for (let i = 0; i < 120; i++) { const u = fract(hash(i) + t * 0.35); P.set(lerp(-3.4, 3.4, u), -2.6 + hash(i + 5) * 3.0, 1.5); this.d.setPos(i, P); this.d.alpha[i] = 0.9 * ends(u) * smooth(q * 2); } this.d.commit(120); }
}
registerActor('flSalt', (c, x) => new FlSalt(c, x));

/* ============================================================ flPump */
class FlPump extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { run: 1 }); const G = this.group, m = solid('#f0b070', '#6a3408', 0.5), t = solid('#ffe0a8', '#6a4a10', 0.5); const hd = inst(new THREE.SphereGeometry(0.34, 16, 12), m, 240), tl = inst(new THREE.CapsuleGeometry(0.07, 0.7, 4, 8), t, 240), M = new THREE.Matrix4(); let n = 0; for (let i = 0; i < 30; i++) for (let r = 0; r < 2; r++) for (let z = 0; z < 4; z++) { const x = -10.4 + i * 0.72; if (Math.abs(x) < 2.3) { M.makeScale(0, 0, 0); } else M.identity().setPosition(x, (r ? -1 : 1) * 1.05, -1.4 + z * 0.75); hd.setMatrixAt(n, M); if (Math.abs(x) >= 2.3) M.setPosition(x, (r ? -1 : 1) * 0.5, -1.4 + z * 0.75); tl.setMatrixAt(n, M); n++; } G.add(hd, tl);
    const pm = solid('#4a78e0', '#122a7a', 0.6); this.h = [-1, 1].map((s) => { const q = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 40, 30), (d, o) => o.set(d.x * 0.95, d.y * 2.15, d.z * 1.5)), pm); q.position.x = s * 1.25; G.add(q); return q; });
    this.n = new Signs('na', 50, ctx, 1.05, G); this.k = new Signs('k', 50, ctx, 1.05, G); this.ph = 0; this.anchors = { center: new THREE.Vector3(0, 0, 0), pump: new THREE.Vector3(1.9, 0, 1.6), out: new THREE.Vector3(-4.4, 5.2, 1), inn: new THREE.Vector3(-4.4, -5.3, 1) };
  }
  update(dt, ctx) { const p = this.p, t = ctx.time; this.ph += dt * 0.32 * clamp(p.run); const u = fract(this.ph), out = u < 0.5, g = out ? u * 2 : (u - 0.5) * 2, tilt = 0.24 * Math.cos(u * TAU); this.h.forEach((q, i) => { q.rotation.z = (i ? -1 : 1) * tilt; }); this.n.begin(); this.k.begin(); for (let i = 0; i < 14; i++) { this.n.add(-8 + i * 1.23 + 0.2 * Math.sin(t + i), 2.6 + hash(i + 4) * 2.4, 1.2 * hash(i), 1); this.k.add(-8 + i * 1.23 + 0.2 * Math.cos(t + i), -2.6 - hash(i + 14) * 2.4, 1.2 * hash(i + 3), 1); } if (p.run > 0.02) { if (out) for (let i = 0; i < 3; i++) this.n.add((i - 1) * 0.62, lerp(-2.7, 3.0, smooth(g)) + (i === 1 ? 0.4 : 0), 1.7, ends(g, 0.15, 0.15)); else for (let i = 0; i < 2; i++) this.k.add((i - 0.5) * 0.9, lerp(2.7, -3.0, smooth(g)), 1.7, ends(g, 0.15, 0.15)); } for (let i = 0; i < 2; i++) { this.k.add(-3 + i * 7, 3.6, 0.5, 0.9); this.n.add(-5.5 + i * 9, -3.7, 0.5, 0.9); } this.n.end(); this.k.end(); }
}
registerActor('flPump', (c, x) => new FlPump(c, x));

/* ============================================================ flBrain */
class FlBrain extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { size: 0, na: 0.5, fit: 0 }); const G = this.group; this.sk = new THREE.Mesh(new THREE.TorusGeometry(5.1, 0.42, 22, 110), solid('#efe6d2', '#5a5240', 0.5)); this.sk.scale.set(1.12, 0.98, 1.4); G.add(this.sk);
    this.c = new THREE.Group(); G.add(this.c); const cm = this.cm = solid('#e8a0c0', '#6a1a4a', 0.55, { transparent: true, opacity: 0.86 }), N = 7; this.c.add(new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 72, 54), (d, o) => { const a = Math.atan2(d.y, d.x), e = Math.hypot(d.x, d.y), k = 1 + 0.32 * e * e * Math.pow(0.5 + 0.5 * Math.cos(a * N), 3); return o.set(d.x * 1.75 * k, d.y * 1.75 * k, d.z * 1.3); }), cm)); for (let i = 0; i < N; i++) { const a = i / N * TAU, r = (q, w) => [Math.cos(a + w) * q, Math.sin(a + w) * q, 0]; this.c.add(tube(crv([r(2, 0), r(2.7, 0.05), r(3.3, -0.04)]), 0.24, cm, 24, 14), tube(crv([r(3.1, 0), r(3.5, 0.13), r(3.8, 0.15)]), 0.13, cm, 16, 10), tube(crv([r(3.1, 0), r(3.5, -0.14), r(3.75, -0.2)]), 0.13, cm, 16, 10)); } const nu = new THREE.Mesh(new THREE.SphereGeometry(0.72, 30, 22), solid('#8a4ac8', '#2a0a5a', 0.7)); nu.position.z = 1.0; this.c.add(nu);
    this.n = new Signs('na', 60, ctx, 0.85, G); this.d = new GlowPoints(160, ctx, { color: '#8fd4ff', size: 0.42 }); G.add(this.d.points); this._P = new THREE.Vector3(); this.C = [new THREE.Color('#e8a0c0'), new THREE.Color('#ff6a6a'), new THREE.Color('#c89a6a')]; this.anchors = { center: new THREE.Vector3(0, 0, 0), cell: new THREE.Vector3(0, -1.6, 2), skull: new THREE.Vector3(3.6, 4.0, 1), water: new THREE.Vector3(-3.4, 2.6, 1) };
  }
  update(dt, ctx) { const p = this.p, t = ctx.time, s = clamp(p.size, -1, 1), P = this._P, sh = 0.05 * clamp(p.fit) * Math.sin(t * 31); this.c.scale.set(1 + 0.27 * s, 1 + 0.27 * s, 1 + 0.3 * s); this.c.position.set(sh, sh * 0.7, 0); this.cm.color.copy(this.C[0]).lerp(s > 0 ? this.C[1] : this.C[2], Math.abs(s) * 0.7); this.n.begin(); const N = Math.round(34 * clamp(p.na)); for (let i = 0; i < N; i++) { const a = i * 2.39996 + 0.4, r = 4.15 + 0.4 * hash(i); this.n.add(Math.cos(a) * r * 1.1 + 0.08 * Math.sin(t + i), Math.sin(a) * r * 0.96, 1.5, 1); } this.n.end(); const q = Math.abs(s) > 0.05 ? smooth(Math.abs(s) * 2) : 0; for (let i = 0; i < 160; i++) { let u = fract(hash(i) + t * 0.3); const a = hash(i + 7) * TAU, r = s > 0 ? lerp(4.3, 1.4, u) : lerp(1.2, 4.3, u); P.set(Math.cos(a) * r, Math.sin(a) * r, 1.8); this.d.setPos(i, P); this.d.alpha[i] = 0.95 * ends(u) * q; } this.d.commit(160); }
}
registerActor('flBrain', (c, x) => new FlBrain(c, x));

/* ============================================================ flHeart */
class FlHeart extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { k: 0 }); const G = this.group; this.g = new THREE.Group(); this.g.position.set(0, 2.6, 0); G.add(this.g); this.m = solid('#d9303c', '#6a0810', 0.65); this.g.add(new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 64, 48), (d, o) => { const w = 1 - 0.4 * Math.pow(Math.max(0, -d.y), 1.4); return o.set(d.x * 2.1 * w - 0.4 * Math.max(0, -d.y), d.y * 2.3 - 0.45 * Math.exp(-d.x * d.x * 9) * Math.max(0, d.y), d.z * 1.5 * w); }), this.m)); this.g.add(tube(crv([[0.2, 1.4, 0.3], [0.3, 2.7, 0.2], [-0.5, 3.3, 0], [-1.4, 2.8, -0.3]]), 0.42, solid('#e8606a', '#7a1018', 0.6), 50, 20), tube(crv([[-0.6, 1.3, 0.7], [-0.2, 2.2, 0.8], [0.9, 2.7, 0.4], [1.9, 2.5, 0]]), 0.36, solid('#5a6ad8', '#1a2070', 0.6), 40, 18));
    this.cv = document.createElement('canvas'); this.cv.width = 768; this.cv.height = 224; this.tx = new THREE.CanvasTexture(this.cv); this.tx.colorSpace = THREE.SRGBColorSpace; const pl = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 3.33), new THREE.MeshBasicMaterial({ map: this.tx, toneMapped: false })); pl.position.set(0, -2.6, 1); G.add(pl); this.s = new Signs('k', 40, ctx, 1.0, G); this.ph = 0; this.last = -1;
    this.anchors = { center: new THREE.Vector3(0, 0, 0), heart: new THREE.Vector3(1.8, 3.6, 1), strip: new THREE.Vector3(0, -4.7, 1), k: new THREE.Vector3(-3.6, 3.4, 1) };
  }
  wave(z, k, odd) { const B = (m, s, a) => a * Math.exp(-(z - m) * (z - m) / (2 * s * s)), h = clamp(k), l = clamp(-k), w = 1 + 1.6 * h, r = 0.32; if (odd) return B(0.2, 0.045, 1.0) + B(0.4, 0.07, -0.45); return B(0.16, 0.028, 0.14 * (1 - h)) + B(r - 0.03 * w, 0.012 * w, -0.1) + B(r, 0.013 * w, 1 - 0.25 * h) + B(r + 0.034 * w, 0.014 * w, -0.25) + B(0.6 - 0.02 * h, lerp(0.05, 0.034, h), 0.27 + 0.6 * h - 0.2 * l) + B(0.76, 0.03, 0.2 * l); }
  update(dt, ctx) { const p = this.p, k = clamp(p.k, -1, 1), t = ctx.time; this.ph += dt * (1.15 - 0.55 * Math.max(0, k)); const u = fract(this.ph), odd = k < -0.5 && Math.floor(this.ph) % 3 === 2, sq = Math.exp(-Math.pow((u - (odd ? 0.28 : 0.42)) / 0.1, 2)) * (1 - 0.45 * clamp(k)) * (odd ? 0.5 : 1); this.g.scale.set(1 - 0.09 * sq, 1 - 0.07 * sq, 1 - 0.09 * sq); this.g.rotation.y = 0.15 * Math.sin(t * 0.5);
    if (t - this.last > 0.04 || t < this.last) { this.last = t; const x = this.cv.getContext('2d'), W = 768, H = 224; x.fillStyle = '#04120c'; x.fillRect(0, 0, W, H); x.strokeStyle = '#0f3a28'; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= W; i += 48) { x.moveTo(i, 0); x.lineTo(i, H); } for (let i = 16; i < H; i += 48) { x.moveTo(0, i); x.lineTo(W, i); } x.stroke(); x.strokeStyle = k > 0.4 ? '#ff8a8a' : k < -0.4 ? '#ffd166' : '#5cff9a'; x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= W; i += 3) { const q = this.ph - (W - i) / 256, z = fract(q), o = k < -0.5 && ((Math.floor(q) % 3) + 3) % 3 === 2, y = 158 - 125 * this.wave(z, k, o); if (i) x.lineTo(i, y); else x.moveTo(i, y); } x.stroke(); this.tx.needsUpdate = true; }
    this.s.begin(); const n = Math.round(lerp(4, 30, (k + 1) / 2)); for (let i = 0; i < n; i++) { const a = i * 2.39996 + t * 0.12, r = 3.2 + 1.3 * hash(i); this.s.add(Math.cos(a) * r * 1.15, 2.7 + Math.sin(a) * r * 0.75, 1.3 * Math.sin(a * 2 + i), 0.95); } this.s.end(); }
}
registerActor('flHeart', (c, x) => new FlHeart(c, x));

/* ============================================================ flMuscle */
class FlMuscle extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { ca: 1, fire: 0 }); const G = this.group, thick = solid('#e0505a', '#6a0a14', 0.55), thin = solid('#ffc9a0', '#7a3a10', 0.5), Y = [-3.3, -1.7, -0.1, 1.5]; this.L = [new THREE.Group(), new THREE.Group()]; G.add(...this.L); const cyl = (r, l, m, x, y, g) => { const q = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 8, 18), m); q.rotation.z = Math.PI / 2; q.position.set(x, y, 0); g.add(q); return q; };
    Y.slice(0, 3).forEach((y) => { cyl(0.34, 6.6, thick, 0, y + 0.8, G); for (let i = 0; i < 12; i++) { const x = -3.2 + i * 0.58; if (Math.abs(x) < 0.5) continue; [-1, 1].forEach((s) => { const h = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), thick); h.position.set(x, y + 0.8 + s * 0.44, 0.1); G.add(h); }); } }); this.L.forEach((g, i) => { const s = i ? 1 : -1; Y.forEach((y) => cyl(0.15, 4.6, thin, s * 3.6, y, g)); const z = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.4, 1.6), solid('#ffb060', '#7a4a08', 0.5)); z.position.set(s * 6.1, -0.9, 0); g.add(z); });
    this.nv = new CurveTable(crv([[-9, 6.2, 0], [-5, 5.2, 0.4], [-1, 5.7, 0.4], [1.2, 4.6, 0.4], [1.4, 3.0, 0.4]]), 80); this.nm = solid('#ffe27a', '#8a6a08', 0.6); G.add(tube(this.nv.curve, 0.3, this.nm, 80, 18)); const e = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), this.nm); e.position.set(1.4, 2.9, 0.4); e.scale.y = 0.6; G.add(e); this.sp = new GlowPoints(60, ctx, { color: '#fff6b0', size: 1.0 }); G.add(this.sp.points); this.c = new Signs('ca', 60, ctx, 1.05, G); this._P = new THREE.Vector3(); this.x = 0; this.ph = 0;
    this.anchors = { center: new THREE.Vector3(0, 0.6, 0), muscle: new THREE.Vector3(-3.4, -4.7, 1), ca: new THREE.Vector3(4.2, 3.2, 1), nerve: new THREE.Vector3(-4.2, 5.9, 1) };
  }
  update(dt, ctx) { const p = this.p, t = ctx.time, P = this._P, f = clamp(p.fire), c = clamp(p.ca); this.ph += dt * lerp(0.42, 1.5, f); const u = fract(this.ph), pull = f > 0.5 ? 0.75 + 0.2 * Math.sin(t * 26) : c * Math.pow(Math.sin(Math.PI * clamp((u - 0.3) / 0.65)), 2); this.x += (pull - this.x) * Math.min(1, dt * 12); this.L[0].position.x = 1.35 * this.x; this.L[1].position.x = -1.35 * this.x; const n = f > 0.3 ? 5 : 1; for (let i = 0; i < 60; i++) { const g = Math.floor(i / 12), v = clamp(fract(this.ph + g / n) / 0.4), on = g < n && fract(this.ph + g / n) < 0.4; this.nv.sample(clamp(v - (i % 12) * 0.008), P); P.z += 0.4; this.sp.setPos(i, P); this.sp.alpha[i] = on ? 0.9 * (1 - (i % 12) / 13) : 0; } this.sp.commit(60); this.c.begin(); for (let i = 0; i < 26 * c; i++) this.c.add(-4.3 + 8.6 * hash(i + 2) + 0.15 * Math.sin(t * 1.2 + i), lerp(2.6, -3.1, hash(i + 11)) + 0.12 * Math.cos(t + i), 1.2, lerp(0.35, 1, smooth(this.x * 2))); this.c.end(); }
}
registerActor('flMuscle', (c, x) => new FlMuscle(c, x));

/* ============================================================ flDoor */
class FlDoor extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { open: 0, mg: 1 }); const G = this.group, cg = softBox(26), cm = solid('#d98a8a', '#5a1a20', 0.45), nm = solid('#7a3a8a', '#2a0a3a', 0.6); [-8.4, -5.2, 5.2, 8.4].forEach((x) => { const m = new THREE.Mesh(cg, cm); m.position.set(x, 1.4, -0.3); m.scale.set(1.55, 3.0, 1.5); const n = new THREE.Mesh(new THREE.SphereGeometry(0.7, 20, 14), nm); n.position.set(x, 2.2, 1.1); G.add(m, n); }); const top = new THREE.Mesh(cg, cm); top.position.set(0, 3.6, -0.6); top.scale.set(3.6, 0.9, 1.2); G.add(top); const bk = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 6), new THREE.MeshBasicMaterial({ color: '#3a1420' })); bk.position.set(0, 1.4, -1.5); G.add(bk);
    [-1, 1].forEach((s) => { const w = new THREE.Mesh(cg, cm); w.position.set(s * 2.75, -1.3, -0.2); w.scale.set(1.25, 0.5, 1.5); G.add(w); }); this.d = [-1, 1].map((s) => { const g = new THREE.Group(), q = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.34, 1.9), solid('#ffd166', '#8a5a08', 0.7)); q.position.x = -s * 0.75; g.position.set(s * 1.55, -1.3, 0.2); g.add(q); G.add(g); return g; });
    const ur = new THREE.Mesh(new THREE.PlaneGeometry(34, 4.4), new THREE.MeshBasicMaterial({ color: '#5c4a12' })); ur.position.set(0, -4.0, -1.2); G.add(ur); this.fl = new GlowPoints(130, ctx, { color: '#ffe27a', size: 0.32 }); G.add(this.fl.points); this.k = new Signs('k', 60, ctx, 1.05, G); this.m = new Signs('mg', 6, ctx, 2.0, G); this._P = new THREE.Vector3(); this.anchors = { center: new THREE.Vector3(0, 0, 0), door: new THREE.Vector3(2.4, -1.3, 1.5), k: new THREE.Vector3(-2.4, 2.9, 1.4), urine: new THREE.Vector3(5.4, -5.0, 1) };
  }
  update(dt, ctx) { const p = this.p, t = ctx.time, P = this._P, o = clamp(p.open), g = clamp(p.mg); this.d[0].rotation.z = -1.25 * o; this.d[1].rotation.z = 1.25 * o; for (let i = 0; i < 130; i++) { const u = fract(hash(i) + t * 0.09); P.set(lerp(-15, 15, u), -4 + (hash(i + 4) - 0.5) * 3, 0.2); this.fl.setPos(i, P); this.fl.alpha[i] = 0.55 * ends(u); } this.fl.commit(130); this.k.begin(); const N = 18; for (let i = 0; i < N; i++) { const esc = hash(i + 31) < o * 0.8, u = fract(hash(i) + t * 0.13), x0 = -2.7 + 5.4 * hash(i + 5), y0 = -0.1 + 2.8 * hash(i + 8); if (!esc) this.k.add(x0 + 0.14 * Math.sin(t + i), y0 + 0.14 * Math.cos(t * 1.1 + i), 1.4, 1); else { let x, y; if (u < 0.35) { x = lerp(x0, 0, u / 0.35); y = lerp(y0, -1.2, u / 0.35); } else { const f = (u - 0.35) / 0.65; x = 14 * f * f; y = lerp(-1.2, -4 + (hash(i) - 0.5) * 2, smooth(f * 3)); } this.k.add(x, y, 1.6, ends(u, 0.08, 0.08)); } } this.k.end(); this.m.begin(); if (g > 0.01) this.m.add(0, lerp(-6.4, -1.3, 1) + (1 - g) * 4.5, 2.4, g); this.m.end(); }
}
registerActor('flDoor', (c, x) => new FlDoor(c, x));

/* ============================================================ flBreath */
class FlBreath extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { energy: 1, move: 0 }); const G = this.group; this.l = [-1, 1].map((s) => { const m = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 56, 44), (d, o) => { const w = d.y > 0 ? 1 - 0.38 * d.y : 1; return o.set((d.x * 1.75 - (s * d.x < 0 ? 0.25 * d.x : 0)) * w, d.y * 3.0, d.z * 1.4 * w); }), solid('#f0a0b0', '#7a2a3a', 0.5, { transparent: true, opacity: 0.88 })); m.position.set(s * 2.2, 2.0, 0); G.add(m); return m; }); const tm = solid('#d8e6f2', '#4a5a6a', 0.5); G.add(tube(crv([[0, 6.6, 0], [0, 4.4, 0]]), 0.34, tm, 6, 18), tube(crv([[0, 4.5, 0], [-0.9, 3.7, 0], [-1.6, 3.0, 0]]), 0.24, tm, 16, 14), tube(crv([[0, 4.5, 0], [0.9, 3.7, 0], [1.6, 3.0, 0]]), 0.24, tm, 16, 14)); const rm = solid('#efe6d2', '#5a5240', 0.4, { transparent: true, opacity: 0.4 }); for (let i = 0; i < 5; i++) [-1, 1].forEach((s) => G.add(tube(crv([[s * 0.9, 4.6 - i * 1.35, 1.9], [s * 3.4, 4.9 - i * 1.4, 1.5], [s * (4.5 + i * 0.12), 4.0 - i * 1.4, -0.3]]), 0.13, rm, 30, 10)));
    this.dm = solid('#c8404a', '#5a0a14', 0.6, { side: THREE.DoubleSide }); this.dg = new THREE.SphereGeometry(1, 60, 20, 0, TAU, 0, Math.PI / 2); this.d = new THREE.Mesh(this.dg, this.dm); this.d.position.y = -4.0; G.add(this.d); this.C = [new THREE.Color('#e0404c'), new THREE.Color('#7a6a78')]; this.p4 = new Signs('p', 60, ctx, 1.05, G); this.ph = 0; this.anchors = { center: new THREE.Vector3(0, 1, 0), lung: new THREE.Vector3(3.6, 4.2, 1), dia: new THREE.Vector3(3.4, -3.3, 2), phos: new THREE.Vector3(-3.6, -4.5, 2) };
  }
  update(dt, ctx) { const p = this.p, t = ctx.time, e = clamp(p.energy), mv = clamp(p.move); this.ph += dt * lerp(0.5, 0.24, e); const b = 0.5 - 0.5 * Math.cos(this.ph * TAU), a = lerp(0.12, 1, e); this.d.scale.set(4.6, 2.5 - 1.35 * a * b, 2.1); this.dm.color.copy(this.C[1]).lerp(this.C[0], e); this.l.forEach((m) => { m.scale.set(1 + 0.09 * a * b, 0.84 + 0.17 * a * b, 1 + 0.09 * a * b); m.position.y = 2.25 - 0.3 * a * b; }); this.p4.begin(); const N = 22; for (let i = 0; i < N; i++) { const A = i * 2.39996, r = 3.9 * Math.sqrt((i + 0.5) / N), x = r * Math.cos(A), y = -3.6 + 1.5 * hash(i + 2) * (1 - r / 5), gone = clamp(mv * 1.3 - hash(i + 40) * 0.5) ; this.p4.add(x * (1 + 1.1 * gone), y - 3.6 * gone * gone, 2.6, 1 - smooth(gone * 1.1)); } this.p4.end(); }
}
registerActor('flBreath', (c, x) => new FlBreath(c, x));

/* ============================================================ flLeak */
class FlLeak extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { leak: 0, swell: 0 }); const G = this.group; this.v = redVessel(G, [[-15, 1.6, 0], [-6, 2.0, 0.2], [2, 1.6, 0.2], [8, 1.9, 0.1], [15, 1.6, 0]], 1.7, ctx.shared, 30); this.v.mesh.scale.y = 1; const gm = new THREE.MeshBasicMaterial({ color: '#1a0205' }); this.g = [-6.5, -2.6, 1.4, 5.4].map((x) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), gm); m.position.set(x, 0.75, 1.35); G.add(m); return m; });
    this.sk = new THREE.Mesh(new THREE.BoxGeometry(46, 1, 3.4, 90, 1, 1), solid('#eab890', '#6a3a1a', 0.45, { roughness: 0.95, clearcoat: 0 })); this.sb = this.sk.geometry.attributes.position.array.slice(); G.add(this.sk); this.d = new GlowPoints(260, ctx, { color: '#8fd4ff', size: 0.5 }); G.add(this.d.points); this._P = new THREE.Vector3(); this.anchors = { center: new THREE.Vector3(0, 0, 0), vessel: new THREE.Vector3(3.6, 3.9, 1), water: new THREE.Vector3(-3.4, -1.4, 1.5), skin: null }; this.sa = new THREE.Vector3(); this.anchors.skin = () => this.sa.set(2.8, this.y - 1.4, 2);
    this.y = -3;
  }
  update(dt, ctx) { const p = this.p, t = ctx.time, P = this._P, l = clamp(p.leak), s = clamp(p.swell); this.v.m.userData.u.uPhase.value = ctx.beat.phase * TAU; this.v.f.update(dt, lerp(3.2, 1.3, s), 0.8, 1); this.g.forEach((m, i) => { const k = smooth(l * 1.6 - i * 0.12) + 1e-3; m.scale.set(k, k * 0.75, k * 0.6); }); this.y = lerp(-2.6, -4.6, s); this.sk.position.y = this.y; const a = this.sk.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.array[i * 3 + 1] = this.sb[i * 3 + 1] - 0.55 * s * Math.cos(this.sb[i * 3] * 0.34); a.needsUpdate = true; for (let i = 0; i < 260; i++) { const fall = i < 120; let al; if (fall) { const u = fract(hash(i) + t * 0.28), x = this.g[i % 4].position.x; P.set(x + (hash(i + 3) - 0.5) * (0.7 + 2.4 * u), lerp(0.6, this.y + 0.9, u), 1.7); al = l * ends(u, 0.05, 0.1); } else { P.set(-11 + 22 * hash(i + 5) + 0.2 * Math.sin(t + i), lerp(this.y + 0.8, 0.1, hash(i + 8) * 0.85), 1.2); al = s * 0.85; } this.d.setPos(i, P); this.d.alpha[i] = al; } this.d.commit(260); }
}
registerActor('flLeak', (c, x) => new FlLeak(c, x));

/* ============================================================ flDrip */
class FlDrip extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { rate: 0.3, go: 1 }); const G = this.group, st = solid('#c9d6e6', '#3a4a60', 0.45, { metalness: 0.5 }), bx = solid('#3a5a8a', '#0b2040', 0.5); G.add(tube(new THREE.LineCurve3(V3([-3.4, -4.6, -0.8]), V3([-3.4, 7, -0.8])), 0.13, st, 1, 12), tube(new THREE.LineCurve3(V3([-3.4, 6.8, -0.8]), V3([-0.6, 6.8, -0.3])), 0.12, st, 1, 12)); const bag = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 40, 30), (d, o) => { const e = (v, q) => Math.sign(v) * Math.pow(Math.abs(v), q); return o.set(e(d.x, 0.5) * 1.35, e(d.y, 0.45) * 1.7, d.z * 0.6); }), glassy('#d8ecff', '#2a5a8a', 0.42)); bag.position.set(-0.6, 4.9, 0); bag.renderOrder = 5; G.add(bag); this.w = new Water(G, 2.2, 2.6, 0.7, -0.6, 3.4, '#6ab8f0', '#0b3a7a'); G.add(tube(crv([[-0.6, 3.3, 0], [-0.6, 2.7, 0]]), 0.12, st, 4, 10)); const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.3, 24, 1, true), glassy('#e8f4ff', '#3a5a7a', 0.35)); ch.position.set(-0.6, 2.1, 0); ch.renderOrder = 6; G.add(ch);
    const b = new THREE.Mesh(softBox(30), bx); b.scale.set(2.3, 1.45, 0.9); b.position.set(-0.6, -0.5, -0.2); G.add(b); this.cv = document.createElement('canvas'); this.cv.width = 384; this.cv.height = 192; this.tx = new THREE.CanvasTexture(this.cv); this.tx.colorSpace = THREE.SRGBColorSpace; const sc = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ map: this.tx, toneMapped: false })); sc.position.set(-0.6, -0.5, 0.8); G.add(sc); this.T = new CurveTable(crv([[-0.6, 1.5, 0.2], [-0.6, 0.8, 0.4], [1.9, 0.4, 0.8], [2.6, -1.2, 0.8], [1.6, -2.8, 0.8], [0.2, -3.7, 0.9]]), 90); const tb = tube(this.T.curve, 0.13, glassy('#e8f4ff', '#6a9ac8', 0.5), 90, 12); tb.renderOrder = 6; G.add(tb); this.v = redVessel(G, [[-15, -4.8, 0], [-6, -5.1, 0], [2, -4.8, 0], [9, -5.1, 0], [15, -4.8, 0]], 1.1, ctx.shared, 30);
    this.dr = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), solid('#9fdcff', '#1a7ac0', 0.9)); G.add(this.dr); this.k = new Signs('k', 60, ctx, 0.8, G); this.ph = 0; this._P = new THREE.Vector3(); this.anchors = { center: new THREE.Vector3(0, 0.6, 0), bag: new THREE.Vector3(1.0, 5.4, 0.6), pump: new THREE.Vector3(-3.2, -0.5, 1), vein: new THREE.Vector3(3.6, -5.0, 1.4) };
  }
  update(dt, ctx) { const p = this.p, t = ctx.time, P = this._P, r = clamp(p.rate), g = clamp(p.go); this.w.set(0.86, t); this.ph += dt * lerp(0.35, 2.4, r) * g; const u = fract(this.ph); this.dr.position.set(-0.6, lerp(2.65, 1.6, u * u), 0.1); this.dr.visible = g > 0.05; this.v.m.userData.u.uPhase.value = ctx.beat.phase * TAU; this.v.f.update(dt, 3, 0.8, 1); const x = this.cv.getContext('2d'), a = Math.PI * (1 + r), ok = r < 0.5; x.fillStyle = '#04121e'; x.fillRect(0, 0, 384, 192); x.lineWidth = 26; x.strokeStyle = '#2f9e44'; x.beginPath(); x.arc(192, 158, 112, Math.PI, Math.PI * 1.5); x.stroke(); x.strokeStyle = '#d32f2f'; x.beginPath(); x.arc(192, 158, 112, Math.PI * 1.5, TAU); x.stroke(); x.strokeStyle = ok ? '#d8ffe0' : '#ffd0d0'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(192, 158); x.lineTo(192 + 98 * Math.cos(a), 158 + 98 * Math.sin(a)); x.stroke(); x.lineCap = 'butt'; this.tx.needsUpdate = true; this.k.begin(); const n = Math.round(lerp(5, 26, r)); for (let i = 0; i < n; i++) { const q = fract(i / n + t * lerp(0.07, 0.24, r)); this.T.sample(q, P); this.k.add(P.x, P.y, P.z + 0.5, g * ends(q, 0.06, 0.06), 0.85); } for (let i = 0; i < n; i++) { const q = fract(i / n + 0.02 + t * 0.09); this.v.T.sample(0.5 + 0.5 * q, P); this.k.add(P.x, P.y + (hash(i) - 0.5) * 1.1, 1.4, g * ends(q, 0.05, 0.1)); } this.k.end(); }
}
registerActor('flDrip', (c, x) => new FlDrip(c, x));
