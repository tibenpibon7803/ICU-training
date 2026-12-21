/*!
 * Diabetic ketoacidosis actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/endo/journey-actors-dka.js';   // also loads the cardio actors (hfBody) and the ARF chest (arfChest)
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 * Molecules are drawn as small signs that always face the camera: amber hexagon = glucose, violet K⁺, red H⁺ (acid),
 * lime KET = ketones, blue H₂O, CO₂, yellow FAT, teal key = insulin.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   dkaBody    the heart-failure hologram body (hfBody: every hfBody param and anchor still works) plus:
 *              sugar (0..1 glucose in the arteries), pen (0..1 insulin pen beside the body), stop (0..1 red "no" sign on it)
 *              extra anchors: pen, sugar
 *   dkaCell    overlay for the core tissueCell (same position, radius and capillary): the insulin-gated door and what crosses it.
 *              gOut (0..1 glucose crowd outside), gIn (0..1 glucose streaming through the door), kShow (0..1 potassium shown),
 *              kIn (0..1 share of the potassium that is inside the cell), kLoss (0..1 share of the outside potassium that is gone),
 *              hShow / hIn (0..1 acid shown / inside the cell), ins (0..1 insulin arriving), open (0..1 door),
 *              ket (0..1 ketones in the capillary), dex (0..1 dextrose in the capillary), top (how far up the
 *              capillary the signs are drawn, 0..1 of its length: lower it to keep them off the scene title)
 *              anchors: door, crowd, kgate, blood, inside, insulin
 *   dkaLiver   fat → liver → ketones → blood. fat (0..1 fat released), ket (0..1 ketones made), acid (0..1 H⁺ in the blood + tint)
 *              anchors: fat, liver, blood
 *   dkaRenal   a see-through vessel feeding a kidney. vol (0..1 vessel volume), spill (0..1 glucose + water + K⁺ into the urine),
 *              iv (0..1 IV fluid bag running), sugar (0..1 glucose in the vessel), speed. anchors: center, vessel, kidney, urine, bag
 *   dkaBreath  CO₂ signs breathed out of the mouth, in step with arfChest (same position). on, amt (0..1), rate. anchor: cloud
 *   dkaPanel   a flat teaching card fixed to the screen (never cropped). show (0..1), mode (0 = potassium gate, 1 = glucose vs
 *              ketones curves), prog (0..1 how much of the curves is drawn), kval (marker on the potassium scale)
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';
import { HfActors } from '../cardio/journey-actors-cardio.js';
import '../pulm/journey-actors-arf.js';

const { registerActor, BaseActor } = Journey;
const { CurveTable, CellFlow, GlowPoints, makeWallMaterial, deformSphere, blobShape, rng, randDir, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fract = (x) => x - Math.floor(x);
const crv = (pts) => new THREE.CatmullRomCurve3(pts.map(V3), false, 'centripetal');

/* ------------------------------------------------ molecule signs */
const SIGN = {
  glucose: { bg: '#ffb020', hi: '#ffe08a', ink: '#5a3000', hex: true },
  k: { bg: '#8a4dff', hi: '#c9a8ff', ink: '#ffffff', text: 'K⁺' },
  h: { bg: '#e0283c', hi: '#ff8a90', ink: '#ffffff', text: 'H⁺' },
  ket: { bg: '#a4d820', hi: '#dcff7a', ink: '#1c2a00', text: 'KET' },
  co2: { bg: '#8fa3b5', hi: '#dbe6ef', ink: '#0c1a28', text: 'CO₂' },
  h2o: { bg: '#2a84e8', hi: '#9ad0ff', ink: '#ffffff', text: 'H₂O' },
  fat: { bg: '#f0d060', hi: '#fff3b8', ink: '#4a3800', text: 'FAT' },
  insulin: { bg: '#0fae9a', hi: '#8ff5e6', ink: '#ffffff', key: true }
};
const texCache = {};
function signTex(kind) {
  if (texCache[kind]) return texCache[kind];
  const s = SIGN[kind], S = 128, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const gr = g.createRadialGradient(S * 0.38, S * 0.32, 4, S / 2, S / 2, S * 0.5); gr.addColorStop(0, s.hi); gr.addColorStop(0.55, s.bg); gr.addColorStop(1, s.bg);
  g.beginPath();
  if (s.hex) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + TAU / 12; g.lineTo(S / 2 + Math.cos(a) * 56, S / 2 + Math.sin(a) * 56); }
  else g.arc(S / 2, S / 2, 56, 0, TAU);
  g.closePath(); g.fillStyle = gr; g.fill(); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.stroke();
  g.fillStyle = s.ink; g.strokeStyle = s.ink; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (s.text) { const px = s.text.length > 2 ? 42 : 58; g.font = '800 ' + px + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; g.fillText(s.text, S / 2, S / 2 + 3); }
  if (s.key) { g.lineWidth = 11; g.beginPath(); g.arc(44, 64, 15, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(59, 64); g.lineTo(100, 64); g.moveTo(86, 64); g.lineTo(86, 82); g.moveTo(98, 64); g.lineTo(98, 78); g.stroke(); }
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
  begin() { this.n = 0; const c = this.ctx.camera; this.k = this.base * (c && c.aspect < 1 ? 1.25 : 1); }   // a little bigger on a phone
  add(v, a = 1, s = 1) {
    if (a < 0.02 || this.n >= this.max) return; const i = this.n++;
    this.pos[i * 3] = v.x; this.pos[i * 3 + 1] = v.y; this.pos[i * 3 + 2] = v.z; this.alpha[i] = a; this.size[i] = this.k * s;
  }
  end() { this.geo.setDrawRange(0, this.n); const a = this.geo.attributes; a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = true; }
}
const glass = (color, emissive, opacity, ei = 0.5) => new THREE.MeshPhysicalMaterial({ color, emissive, emissiveIntensity: ei, roughness: 0.2, clearcoat: 1, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
const solid = (color, emissive, ei = 0.5, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: ei, roughness: 0.35, clearcoat: 0.8, transparent: true }, o));
const ends = (u, a = 0.08, b = 0.12) => smooth(u / a) * smooth((1 - u) / b);

/* ============================================================ dkaBody */
class DkaBody extends HfActors.HfBody {
  constructor(cfg, ctx) {
    super(cfg, ctx);
    for (const k of ['sugar', 'pen', 'stop']) { this.defaults[k] = 0; if (this.p[k] == null) this.p[k] = 0; }
    this.sg = new Signs('glucose', 150, ctx, 0.42); this.group.add(this.sg.points);
    this.tabs = this.art.map((c) => new CurveTable(c, 120)); this.sr = [];
    const r = rng(61); for (let i = 0; i < 150; i++) this.sr.push([r(), r(), r(), Math.floor(r() * this.tabs.length)]);
    // insulin pen
    const g = this.pen = new THREE.Group(); g.position.set(-4.1, 3.0, 0.8); g.rotation.z = 0.22; this.group.add(g);
    this.penM = [solid('#0fae9a', '#0a6a60', 0.7), solid('#f0f6fa', '#5a6a78', 0.35), glass('#cfeeff', '#4ab8ff', 0.5), solid('#c8d4de', '#5a6a78', 0.4, { metalness: 0.6 })];
    const cyl = (r0, r1, h, y, m) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 28), m); q.position.y = y; g.add(q); return q; };
    cyl(0.42, 0.42, 2.2, 0.9, this.penM[0]); cyl(0.3, 0.3, 0.55, 2.25, this.penM[1]); cyl(0.36, 0.36, 1.3, -0.85, this.penM[2]); cyl(0.3, 0.16, 0.4, -1.7, this.penM[1]); cyl(0.035, 0.035, 0.8, -2.25, this.penM[3]);
    // "stopped" sign
    this.noM = new THREE.MeshBasicMaterial({ color: '#ff3048', transparent: true, opacity: 0, depthTest: false, depthWrite: false });
    this.no = new THREE.Group(); this.no.position.set(-4.1, 3.0, 2.0); this.group.add(this.no);
    this.no.add(new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.16, 12, 60), this.noM));
    const bar = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.3, 0.1), this.noM); bar.rotation.z = -Math.PI / 4; this.no.add(bar);
    this.no.children.forEach((m) => { m.renderOrder = 8; });
    this.anchors.pen = new THREE.Vector3(-4.1, 5.3, 1.2); this.anchors.sugar = new THREE.Vector3(1.3, -3.2, 0.4);
    this._p = new THREE.Vector3();
  }
  update(dt, ctx) {
    super.update(dt, ctx);
    const p = this.p, t = ctx.time, P = this._p, s = clamp(p.sugar);
    this.sg.begin();
    for (let i = 0; i < 150; i++) {
      const q = this.sr[i]; if (q[1] > s) continue; const u = fract(q[0] + t * 0.05 * (0.7 + 0.6 * q[2]));
      this.tabs[q[3]].sample(u, P); P.x += (q[1] - 0.5) * 0.25; P.y += (q[2] - 0.5) * 0.25; P.z += 0.25; this.sg.add(P, 0.95 * ends(u));
    }
    this.sg.end();
    const pn = clamp(p.pen); this.pen.visible = pn > 0.01; const op = [1, 1, 0.5, 1]; this.penM.forEach((m, i) => { m.opacity = pn * op[i]; });
    const st = clamp(p.stop); this.no.visible = st > 0.01; this.noM.opacity = 0.95 * st; this.no.scale.setScalar(1 + 0.6 * (1 - smooth(st)));
    if (ctx.camera) this.no.quaternion.copy(ctx.camera.quaternion);
  }
}
registerActor('dkaBody', (c, x) => new DkaBody(c, x));

/* ============================================================ dkaCell */
class DkaCell extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { gOut: 0, gIn: 0, kShow: 0, kIn: 0.9, kLoss: 0, hShow: 0, hIn: 0, ins: 0, open: 0, ket: 0, dex: 0, top: 0.73 });
    const R = this.R = cfg.radius || 3.6, r = rng(77);
    this.cap = new CurveTable(crv(cfg.capillary), 200);
    // ---- the door: ring + two leaves hinged at the sides + padlock, set into the membrane facing the capillary and the camera
    const d = this.dDir = new THREE.Vector3(-0.72, 0.3, 0.68).normalize();
    this.door = new THREE.Group(); this.door.position.copy(d).multiplyScalar(R); this.door.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d); this.group.add(this.door);
    this.ringM = solid('#9a4850', '#ff3048', 0.5, { envMapIntensity: 0.4 }); this.leafM = solid('#a8343c', '#7a1018', 0.5, { side: THREE.DoubleSide, metalness: 0.3 });
    this.door.add(new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.17, 14, 56), this.ringM));
    this.hinge = [-1, 1].map((s) => {
      const h = new THREE.Group(); h.position.x = s * 1.15; this.door.add(h);
      const leaf = new THREE.Mesh(new THREE.CircleGeometry(1.15, 32, s < 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI), this.leafM); leaf.position.x = -s * 1.15; h.add(leaf); return h;
    });
    this.lockM = solid('#ffd166', '#b07000', 0.5, { metalness: 0.4 }); this.shM = solid('#e8eef4', '#6a7a88', 0.4, { metalness: 0.7 });
    this.lock = new THREE.Group(); this.lock.position.z = 0.35; this.door.add(this.lock);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.7, 0.28), this.lockM); body.position.y = -0.15; this.lock.add(body);
    const kh = new THREE.Mesh(new THREE.CircleGeometry(0.11, 18), solid('#3a2400', '#000000', 0)); kh.position.set(0, -0.12, 0.15); this.lock.add(kh);
    this.sh = new THREE.Group(); this.sh.position.set(0, 0.2, 0); this.lock.add(this.sh); this.sh.add(new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.075, 10, 24, Math.PI), this.shM));
    // ---- the potassium channel: a smaller violet ring lower on the cell
    const kd = new THREE.Vector3(-0.62, -0.62, 0.55).normalize();
    this.kGate = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.13, 12, 40), this.kM = solid('#b892ff', '#7a3aff', 0.8)); this.kGate.position.copy(kd).multiplyScalar(R); this.kGate.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), kd); this.group.add(this.kGate);
    // ---- molecules
    const mk = (k, n, s) => { const q = new Signs(k, n, ctx, s); this.group.add(q.points); return q; };
    this.g = mk('glucose', 260, 0.72); this.k = mk('k', 60, 0.95); this.h = mk('h', 30, 0.85); this.i = mk('insulin', 24, 0.95); this.kt = mk('ket', 40, 0.95);
    const doorP = this.doorP = d.clone().multiplyScalar(R), kP = this.kP = kd.clone().multiplyScalar(R);
    // glucose crowd: between the capillary and the cell, beside its outline (never in front of it, where it would look like it is inside)
    this.crowd = []; for (let i = 0; i < 70; i++) { const a = lerp(1.95, 3.7, r()), q = new THREE.Vector3(Math.cos(a), Math.sin(a), 0.1 + 0.3 * r()).normalize(); this.crowd.push([q, R + 0.75 + 2.3 * r(), r(), r() * TAU]); }
    this.inP = []; for (let i = 0; i < 60; i++) { const q = randDir(r); q.z = Math.abs(q.z) * 0.8 + 0.1; this.inP.push(q.normalize().multiplyScalar(R * (0.4 + 0.42 * r()))); }
    this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this._x = new THREE.Vector3();
    this.anchors = {
      center: new THREE.Vector3(), door: doorP.clone().multiplyScalar(1.05).add(new THREE.Vector3(0, 1.35, 0)), crowd: d.clone().multiplyScalar(R + 1.6).add(new THREE.Vector3(-0.4, 1.9, 0)),
      kgate: kP.clone().add(new THREE.Vector3(0, -0.6, 0.3)), blood: this.cap.sample(0.4, new THREE.Vector3()).add(new THREE.Vector3(0, 0, 1)), inside: new THREE.Vector3(1.4, -0.9, 2.4),
      insulin: doorP.clone().add(new THREE.Vector3(0.9, 1.5, 0.6))
    };
  }
  capPt(u, i, out) { this.cap.sample(0.27 + (this.p.top - 0.27) * u, out); out.x += (hash(i + 5) - 0.5) * 1.1; out.z += 0.4 + hash(i + 9) * 0.6; return out; }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._v, Q = this._w, X = this._x, d = this.dDir, open = clamp(p.open), D = this.doorP;
    // door + padlock
    this.hinge[0].rotation.y = 1.9 * smooth(open); this.hinge[1].rotation.y = -1.9 * smooth(open);
    this.ringM.emissive.set('#ff3048').lerp(new THREE.Color('#18c878'), open); this.ringM.color.set('#9a4850').lerp(new THREE.Color('#1f8a5a'), open); this.ringM.emissiveIntensity = lerp(0.5, 0.28, open) + 0.12 * Math.sin(t * 3); this.leafM.emissive.set('#7a1018').lerp(new THREE.Color('#0a5a3a'), open); this.leafM.color.set('#a8343c').lerp(new THREE.Color('#2f9a6a'), open);
    const rel = smooth(open / 0.45); this.sh.position.y = 0.2 + 0.28 * rel; this.sh.rotation.y = 0.9 * rel;
    this.lock.visible = open < 0.75; this.lock.position.y = -1.6 * smooth((open - 0.3) / 0.45); const lo = 1 - smooth((open - 0.35) / 0.4); this.lockM.opacity = this.shM.opacity = lo;
    // glucose: waiting crowd
    const G = this.g; G.begin(); const gO = clamp(p.gOut);
    this.crowd.forEach((c, i) => {
      const a = smooth((gO - i / 70) * 12); if (a < 0.02) return;
      const bump = Math.max(0, Math.sin(t * (0.9 + 0.6 * c[2]) + c[3])) * 0.35 * (1 - open);
      P.copy(c[0]).multiplyScalar(c[1] - bump); P.x += 0.12 * Math.sin(t * 0.7 + i); P.y += 0.14 * Math.cos(t * 0.6 + i * 1.7); G.add(P, 0.97 * a);
    });
    // glucose in the capillary (its source; more with dextrose)
    const gc = Math.max(0.55 * gO, clamp(p.dex)); for (let i = 0; i < 36; i++) { if (hash(i + 60) > gc) continue; const u = fract(hash(i) + t * 0.045); this.capPt(u, i, P); G.add(P, 0.95 * ends(u), 0.9); }
    // glucose stream: capillary side → through the door → used up inside
    const gi = clamp(p.gIn); for (let i = 0; i < 22; i++) {
      if (hash(i + 200) > gi) continue; const u = fract(t * 0.16 + (i + 0.6 * hash(i + 31)) / 22), c = this.crowd[i], E = this.inP[i];
      X.copy(c[0]).multiplyScalar(c[1]);
      if (u < 0.45) P.lerpVectors(X, D, smooth(u / 0.45)); else P.lerpVectors(D, E, smooth((u - 0.45) / 0.4));
      G.add(P, 0.97 * smooth(u / 0.08) * smooth((1 - u) / 0.12));
    }
    G.end();
    // potassium: each ion crosses the violet channel when the share inside changes
    const K = this.k, ks = clamp(p.kShow), kin = clamp(p.kIn), w = 0.18; K.begin();
    for (let i = 0; i < 46; i++) {
      const th = (i + 0.5) / 46, m = smooth(((1 - kin) - th * (1 - w)) / w);   // 0 inside, 1 outside
      if (hash(i + 90) > ks + 0.001) continue;
      Q.copy(this.inP[i]); Q.x += 0.18 * Math.sin(t * 0.6 + i); Q.y += 0.18 * Math.cos(t * 0.5 + i * 2.1);
      const u = fract(hash(i + 7) + t * 0.035); this.capPt(u, i, X);
      if (m < 0.5) P.lerpVectors(Q, this.kP, m * 2); else P.lerpVectors(this.kP, X, m * 2 - 1);
      const gone = m > 0.98 && hash(i + 140) < clamp(p.kLoss) ? 0 : 1;
      K.add(P, 0.97 * smooth(ks * 3) * lerp(1, ends(u, 0.05, 0.05), smooth(m * 2 - 1)) * gone);
    }
    K.end(); this.kM.opacity = smooth(ks * 2); this.kGate.visible = ks > 0.01;
    // acid: from the blood into the cell
    const H = this.h, hs = clamp(p.hShow), hi = clamp(p.hIn); H.begin();
    for (let i = 0; i < 24; i++) {
      if (hash(i + 300) > hs) continue; const th = (i + 0.5) / 24, m = smooth((hi - th * (1 - w)) / w), u = fract(hash(i + 17) + t * 0.035);
      this.capPt(u, i + 40, X); Q.copy(this.inP[59 - i]); P.lerpVectors(X, Q, m); P.y += Math.sin(m * Math.PI) * 1.4; P.z += Math.sin(m * Math.PI) * 1.6; H.add(P, 0.95 * smooth(hs * 3) * lerp(ends(u, 0.05, 0.05), 1, smooth(m * 2)));
    }
    H.end();
    // insulin: capillary → ring; some stay docked while it works
    const I = this.i, s = clamp(p.ins); I.begin();
    if (s > 0.01) {
      for (let i = 0; i < 5; i++) { const u = fract(t * 0.14 + i / 5); if (hash(i + 400) > s) continue; this.capPt(0.8 + 0.08 * hash(i), i, X); Q.copy(D).addScaledVector(d, 0.3); Q.y += 1.35; P.lerpVectors(X, Q, smooth(u)); P.y += Math.sin(u * Math.PI) * 0.8; I.add(P, 0.97 * smooth(s * 2) * ends(u, 0.1, 0.06)); }
      const dk = smooth(open * 4); Q.copy(D).addScaledVector(d, 0.35); for (const q of [[-0.75, 1.25], [0.45, 1.5]]) { P.copy(Q); P.x += q[0]; P.y += q[1]; I.add(P, dk, 1.1); }
    }
    I.end();
    // ketones in the blood
    const T = this.kt, kt = clamp(p.ket); T.begin(); for (let i = 0; i < 32; i++) { const a = smooth((kt - i / 32) * 8); const u = fract(hash(i + 500) + t * 0.04); this.capPt(u, i + 80, P); T.add(P, 0.95 * a * ends(u)); } T.end();
  }
}
registerActor('dkaCell', (c, x) => new DkaCell(c, x));

/* ---------- see-through vessel shared by the liver and kidney scenes */
class GlassVessel {
  constructor(pts, R, ctx, group, cells = 170) {
    this.R = R; this.T = new CurveTable(crv(pts), 240); this.ctx = ctx;
    this.m = makeWallMaterial({ R, length: this.T.length, color: '#c0303c', emissive: '#300008', opacity: 0.34, side: THREE.FrontSide, fresAmt: 1.0, waveLen: 10 });
    this.wall = new THREE.Mesh(new THREE.TubeGeometry(this.T.curve, 200, R, 36, false), this.m); this.wall.renderOrder = 3; group.add(this.wall);
    this.flow = new CellFlow({ table: this.T, R, max: cells, geo: ctx.shared.rbcGeo, mat: ctx.shared.rbcMat, scale: [0.34, 0.42], fill: 0.72, seed: 19 }); group.add(this.flow.mesh);
    this._N = new THREE.Vector3(); this._B = new THREE.Vector3();
  }
  update(dt, ctx, k, dens, speed, pulse = 0.05) {
    const u = this.m.userData.u; u.uScale.value = k; u.uPulseAmp.value = pulse; u.uPhase.value = ctx.beat.phase * TAU;
    this.flow.update(dt, speed, dens * Math.max(0.6, ctx.quality.cells), k);
  }
  pt(u, i, k, out) { this.T.sample(u, out, this._N, this._B); const a = hash(i + 3) * TAU, r = Math.sqrt(hash(i + 11)) * 0.7 * this.R * k; return out.addScaledVector(this._N, Math.cos(a) * r).addScaledVector(this._B, Math.sin(a) * r); }
}

/* ============================================================ dkaLiver */
class DkaLiver extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { fat: 0, ket: 0, acid: 0 });
    const r = rng(23);
    // fat tissue: a cluster of glossy yellow cells
    this.fatC = new THREE.Vector3(-4.3, 3.6, 0); this.fatM = solid('#ffd95a', '#a07000', 0.45, { roughness: 0.2 }); this.fatG = [];
    [[0, 0, 0, 1.15], [-1.5, 0.5, -0.3, 1.0], [1.3, 0.9, -0.4, 0.95], [-0.5, 1.6, -0.2, 1.0], [0.6, -1.4, 0.2, 0.9], [-1.2, -1.2, 0, 0.95], [-0.1, 0.4, 1.0, 0.8]].forEach((b) => { const m = new THREE.Mesh(new THREE.SphereGeometry(b[3], 36, 26), this.fatM); m.position.set(b[0], b[1], b[2]).add(this.fatC); this.group.add(m); this.fatG.push(m); });
    // liver: big right lobe (viewer's left), tapering to the left lobe
    this.livM = solid('#8a3020', '#3a0a04', 0.8, { transparent: false, sheen: 1, sheenColor: new THREE.Color('#ff9a80') });
    this.liv = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 72, 54), (d, o) => { const n = 1 + 0.03 * Math.sin(d.x * 6 + 1) * Math.sin(d.y * 5); return o.set(d.x * 2.9 * n, (d.y * (1.75 - 0.75 * d.x) - 0.25 * d.x * d.x) * n, d.z * 1.3 * n); }), this.livM);
    this.liv.position.set(-0.9, -1.7, 0); this.liv.rotation.z = 0.12; this.group.add(this.liv);
    // blood vessel on the right
    this.V = new GlassVessel([[4.3, 13, -0.5], [4.2, 5, 0], [4.0, 0, 0.3], [4.2, -5, 0], [4.4, -13, -0.5]], 1.25, ctx, this.group, 210);
    this.f2l = new CurveTable(crv([[-3.6, 2.8, 1.2], [-2.6, 1.2, 1.9], [-1.6, -0.7, 1.7]]), 60); this.l2v = new CurveTable(crv([[-0.4, -1.4, 1.7], [1.2, -0.9, 2.1], [2.6, -0.8, 1.6], [4.0, -1.6, 0.9]]), 60);
    const mk = (k, n, s) => { const q = new Signs(k, n, ctx, s); this.group.add(q.points); return q; };
    this.fa = mk('fat', 30, 0.95); this.kt = mk('ket', 60, 1.0); this.h = mk('h', 40, 0.85);
    this._v = new THREE.Vector3(); void r;
    this.anchors = { center: new THREE.Vector3(0, 0, 0), fat: this.fatC.clone().add(new THREE.Vector3(0, 2.6, 0.5)), liver: new THREE.Vector3(-1.4, -3.2, 1.0), blood: new THREE.Vector3(4.1, -4.4, 1.2) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._v, f = clamp(p.fat), k = clamp(p.ket), ac = clamp(p.acid);
    this.fatG.forEach((m, i) => m.scale.setScalar((1 - 0.3 * f) * (1 + 0.02 * Math.sin(t * 1.5 + i))));
    this.livM.emissive.set('#3a0a04').lerp(new THREE.Color('#5a7a00'), 0.45 * k); this.livM.emissiveIntensity = 0.8 + 0.25 * k * Math.sin(t * 3);
    this.V.update(dt, ctx, 1, 0.8, 5); this.V.m.userData.u.uFresCol.value.set('#ff2a3c').lerp(new THREE.Color('#b8e020'), 0.75 * ac);
    this.fa.begin(); for (let i = 0; i < 14; i++) { if (hash(i + 2) > f) continue; const u = fract(t * 0.2 + i / 14); this.f2l.sample(u, P); P.x += (hash(i) - 0.5) * 0.9; P.y += (hash(i + 4) - 0.5) * 0.9; this.fa.add(P, 0.97 * smooth(f * 2) * ends(u)); } this.fa.end();
    this.kt.begin();
    for (let i = 0; i < 16; i++) { if (hash(i + 40) > k) continue; const u = fract(t * 0.2 + i / 16); this.l2v.sample(u, P); P.y += (hash(i + 6) - 0.5) * 1.1; this.kt.add(P, 0.97 * smooth(k * 2) * ends(u)); }
    for (let i = 0; i < 26; i++) { const a = smooth((ac - i / 26) * 6), u = fract(hash(i + 20) + t * 0.035); this.V.pt(u, i, 0.8, P); P.z += 0.9; this.kt.add(P, 0.95 * a * ends(u), 0.9); }
    this.kt.end();
    this.h.begin(); for (let i = 0; i < 26; i++) { const a = smooth((ac - i / 26) * 6), u = fract(hash(i + 70) + t * 0.035); this.V.pt(u, i + 60, 0.8, P); P.z += 0.9; this.h.add(P, 0.95 * a * ends(u)); } this.h.end();
  }
}
registerActor('dkaLiver', (c, x) => new DkaLiver(c, x));

/* ============================================================ dkaRenal */
class DkaRenal extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { vol: 1, spill: 0, iv: 0, sugar: 1, speed: 7 });
    this.V = new GlassVessel([[-16, 3.4, -1], [-6, 3.7, 0], [0, 3.6, 0.2], [6, 3.7, 0], [16, 3.4, -1]], 1.6, ctx, this.group, 330);
    // faint outline of the full vessel, so the shrinking is visible
    this.gh = new THREE.Mesh(new THREE.TubeGeometry(this.V.T.curve, 120, 1.66, 32, false), this.ghM = new THREE.MeshBasicMaterial({ color: '#ffb0b8', transparent: true, opacity: 0, depthWrite: false, side: THREE.BackSide })); this.group.add(this.gh);
    // kidney (hilum on the right) + artery + ureter
    this.kidM = solid('#9a2a30', '#3a0608', 0.8, { transparent: false, sheen: 1, sheenColor: new THREE.Color('#ff9090') });
    this.kid = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 64, 48), (d, o) => { const a = Math.atan2(d.y, d.x), bean = 1 - 0.42 * Math.exp(-(a * a) / 0.2) * (1 - 0.3 * Math.abs(d.z)); return o.set(d.x * 1.75 * bean, d.y * 2.35, d.z * 1.15); }), this.kidM); this.kid.position.set(-1.7, -1.7, 0); this.group.add(this.kid);
    this.artC = crv([[0.6, 2.6, 0.3], [1.1, 0.9, 0.5], [0.5, -0.8, 0.5], [-0.8, -1.3, 0.4]]); this.artT = new CurveTable(this.artC, 60);
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(this.artC, 50, 0.42, 18, false), glass('#d0303c', '#6a0a12', 0.55, 0.8)));
    this.urC = crv([[-0.8, -2.1, 0.3], [0.5, -2.5, 0.6], [2.0, -3.0, 0.7], [3.7, -4.3, 0.7], [4.4, -6.4, 0.6], [4.5, -9.5, 0.4]]); this.urT = new CurveTable(this.urC, 120);
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(this.urC, 90, 0.62, 20, false), glass('#ffe07a', '#8a6a10', 0.34, 0.7)));
    // IV bag + line
    this.bag = new THREE.Group(); this.group.add(this.bag);
    this.bagM = glass('#9cc8ee', '#2a78c0', 0.3, 0.3); this.fluM = glass('#2f8ae0', '#0a4a9a', 0.6, 0.4); this.bagM.envMapIntensity = this.fluM.envMapIntensity = 0.35; this.hkM = solid('#d8e2ea', '#6a7a88', 0.4);
    const bx = new THREE.Mesh(new THREE.CapsuleGeometry(1.0, 1.3, 8, 28), this.bagM); bx.scale.z = 0.4; bx.position.set(-3.4, 8.5, 0.6); this.bag.add(bx);
    this.flu = new THREE.Mesh(new THREE.CapsuleGeometry(0.88, 1.05, 8, 24), this.fluM); this.flu.scale.z = 0.38; this.flu.position.set(-3.4, 8.35, 0.6); this.bag.add(this.flu);
    const hk = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 8, 24), this.hkM); hk.position.set(-3.4, 10.4, 0.6); this.bag.add(hk);
    this.tgM = new THREE.MeshBasicMaterial({ map: Journey.helpers.canvasTex(256, (g, S) => { g.clearRect(0, 0, S, S); g.fillStyle = '#e8f2fa'; g.beginPath(); if (g.roundRect) g.roundRect(18, 48, S - 36, S - 96, 22); else g.rect(18, 48, S - 36, S - 96); g.fill(); g.fillStyle = '#0b3a66'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 76px system-ui, sans-serif'; g.fillText('IV', S / 2, 94); g.font = '800 58px system-ui, sans-serif'; g.fillText('FLUID', S / 2, 162); }), transparent: true, opacity: 0, depthWrite: false, color: '#b0b8c0' });
    const tg = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), this.tgM); tg.position.set(-3.4, 8.7, 1.15); tg.renderOrder = 8; this.bag.add(tg);
    this.lnC = crv([[-3.4, 6.9, 0.6], [-3.4, 6.1, 0.7], [-2.9, 5.3, 0.7], [-2.0, 4.6, 0.5], [-1.2, 3.8, 0.3]]); this.lnT = new CurveTable(this.lnC, 80);
    this.bag.add(new THREE.Mesh(new THREE.TubeGeometry(this.lnC, 60, 0.22, 14, false), this.lnM = glass('#e8f6ff', '#6ac0ff', 0.4, 0.5)));
    const mk = (k, n, s) => { const q = new Signs(k, n, ctx, s); this.group.add(q.points); return q; };
    this.g = mk('glucose', 90, 0.72); this.w = mk('h2o', 90, 0.9); this.k = mk('k', 50, 0.9); this._v = new THREE.Vector3();
    this.anchors = { center: new THREE.Vector3(0, 0, 0), vessel: new THREE.Vector3(-4.2, 4.4, 1.4), kidney: new THREE.Vector3(-2.6, -3.6, 1.0), urine: new THREE.Vector3(4.3, -4.6, 1.2), bag: new THREE.Vector3(-3.4, 10.3, 1.0) };
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._v, vol = clamp(p.vol), sp = clamp(p.spill), iv = clamp(p.iv), k = lerp(0.5, 1, vol);
    this.V.update(dt, ctx, k, lerp(0.42, 0.9, vol), p.speed, 0.03 + 0.05 * vol); this.ghM.opacity = 0.16 * smooth((1 - vol) * 2);
    this.kidM.emissiveIntensity = 0.7 + 0.25 * sp * Math.sin(t * 3);
    this.g.begin(); this.w.begin(); this.k.begin();
    // in the vessel: sugar, and water that disappears as the volume falls
    for (let i = 0; i < 44; i++) { const u = 0.22 + 0.56 * fract(hash(i) + t * 0.03), a = ends((u - 0.22) / 0.56); this.V.pt(u, i, k, P); P.z += 0.8; if (hash(i + 8) < p.sugar * 0.8) this.g.add(P, 0.95 * a); }
    for (let i = 0; i < 34; i++) { const u = 0.22 + 0.56 * fract(hash(i + 50) + t * 0.03); this.V.pt(u, i + 90, k, P); P.z += 0.8; this.w.add(P, 0.95 * ends((u - 0.22) / 0.56) * smooth((vol - i / 34 * 0.95) * 10)); }
    // vessel → kidney → urine
    const put = (S, n, seed, share) => { for (let i = 0; i < n; i++) {
      if (hash(i + seed) > sp * share + 0.001 && sp < 0.999) continue; const u = fract(t * 0.1 + (i + hash(i + seed)) / n);
      if (u < 0.28) { this.artT.sample(u / 0.28, P); P.z += 0.4; S.add(P, 0.97 * sp * ends(u / 0.28)); } else { this.urT.sample((u - 0.28) / 0.72, P); P.x += (hash(i + seed + 1) - 0.5) * 0.55; P.z += 0.6; S.add(P, 0.97 * sp * ends((u - 0.28) / 0.72, 0.1, 0.1)); }
    } };
    put(this.g, 18, 600, 1); put(this.w, 16, 640, 1); put(this.k, 8, 680, 1);
    // IV fluid
    this.bag.visible = iv > 0.01; this.bagM.opacity = 0.3 * iv; this.fluM.opacity = 0.6 * iv; this.tgM.opacity = iv; this.lnM.opacity = 0.4 * iv; this.hkM.opacity = iv; this.flu.scale.y = lerp(1, 0.72, vol);
    if (iv > 0.01) for (let i = 0; i < 9; i++) { const u = fract(t * 0.28 + i / 9); this.lnT.sample(u, P); P.z += 0.4; this.w.add(P, 0.97 * iv * ends(u), 0.9); }
    this.g.end(); this.w.end(); this.k.end();
  }
}
registerActor('dkaRenal', (c, x) => new DkaRenal(c, x));

/* ============================================================ dkaBreath */
class DkaBreath extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { amt: 0, rate: 32 });
    this.s = new Signs('co2', 60, ctx, 1.05); this.group.add(this.s.points); this._v = new THREE.Vector3();
    this.anchors = { center: new THREE.Vector3(0, 9.2, 2), cloud: new THREE.Vector3(-3.4, 10.6, 3.2) };
  }
  update(dt, ctx) {
    const p = this.p, T = 60 / Math.max(4, p.rate), t = ctx.time, k0 = Math.floor(t / T), P = this._v; this.s.begin();
    // each breath sends out a puff during expiration (from 38 % of the cycle, like breathWave)
    for (let b = 0; b < 3; b++) for (let i = 0; i < 14; i++) {
      const h = hash(i * 3 + (k0 - b) * 17), age = t - ((k0 - b) * T + T * (0.38 + 0.4 * i / 14)), u = age / 2.6; if (u < 0 || u > 1 || h > clamp(p.amt)) continue;
      const e = 1 - Math.pow(1 - u, 1.8), sd = hash(i + 60) - 0.5, up = hash(i + 80) - 0.3;
      P.set(-0.2 - 4.6 * e * (0.55 + 0.6 * hash(i + 90)), 9.2 + e * (0.2 + 2.6 * up), 1.9 + 2.0 * e + sd); this.s.add(P, 0.95 * smooth(u / 0.08) * (1 - smooth((u - 0.6) / 0.4)), 0.65 + 0.5 * e);
    }
    this.s.end();
  }
}
registerActor('dkaBreath', (c, x) => new DkaBreath(c, x));

/* ============================================================ dkaPanel */
class DkaPanel extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { show: 0, mode: 0, prog: 0, kval: 5.4 });
    this.W = 720; this.H = 440; this.cv = document.createElement('canvas'); this.cv.width = this.W; this.cv.height = this.H; this.g2 = this.cv.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace;
    // drawn straight in screen space: uC = centre, uS = half size (−1..1), so it is never cropped
    this.u = { uMap: { value: this.tex }, uA: { value: 0 }, uC: { value: new THREE.Vector2() }, uS: { value: new THREE.Vector2(0.3, 0.3) } };
    const m = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'uniform vec2 uC, uS; varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(uC + position.xy * 2.0 * uS, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D uMap; uniform float uA; varying vec2 vUv;
void main(){ vec4 c = texture2D(uMap, vUv); gl_FragColor = vec4(c.rgb * 0.66, c.a * uA);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; this.group.add(this.mesh); this.sig = '';
    this.lay = Object.assign({ land: [-0.6, 0.2, 0.36], port: [0, -0.02, 0.94] }, cfg.layout || {});   // [centre x, centre y, width as a share of the frame]
  }
  frame(g, title) {
    const W = this.W, H = this.H; g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(6,14,28,0.94)'; g.strokeStyle = 'rgba(140,190,240,0.7)'; g.lineWidth = 3;
    g.beginPath(); if (g.roundRect) g.roundRect(3, 3, W - 6, H - 6, 26); else g.rect(3, 3, W - 6, H - 6); g.fill(); g.stroke();
    g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = '#ffffff'; g.font = this.f(36); g.fillText(title, 30, 56);
  }
  f(px, w = 800) { return `${w} ${px}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; }
  gate(g, k) {
    this.frame(g, 'Potassium FIRST, then insulin');
    const X0 = 30, X1 = 690, v = (x) => X0 + (X1 - X0) * (x - 2.5) / 4;   // scale 2.5 → 6.5
    const y = 190, h = 54, seg = [[2.5, 3.5, '#d8344a'], [3.5, 5.0, '#d89a1c'], [5.0, 6.5, '#1f9a5c']];
    seg.forEach((s) => { g.fillStyle = s[2]; g.fillRect(v(s[0]) + 2, y, v(s[1]) - v(s[0]) - 4, h); });
    g.textAlign = 'center'; g.fillStyle = '#dfe9f4'; g.font = this.f(30); g.fillText('3.5', v(3.5), y + h + 36); g.fillText('5.0', v(5), y + h + 36);
    // what to do in each zone
    const txt = (cx, l, c) => { g.fillStyle = c; g.font = this.f(27); l.forEach((s, i) => g.fillText(s, cx, 328 + i * 33)); };
    txt(v(3.0) + 6, ['HOLD insulin', 'Give K⁺'], '#ff8a98'); txt(v(4.25), ['Insulin', '+ K⁺ in fluids'], '#ffd27a'); txt(v(5.75), ['Insulin', 'Recheck K⁺', 'in 2 h'], '#7cf0b0');
    // her value
    const x = clamp(v(k), X0 + 80, X1 - 90); g.fillStyle = '#ffffff'; g.font = this.f(34); g.fillText('Hers: ' + k.toFixed(1), x, 128); g.beginPath(); g.moveTo(v(k) - 18, 146); g.lineTo(v(k) + 18, 146); g.lineTo(v(k), 180); g.closePath(); g.fill();
  }
  curves(g, pr) {
    this.frame(g, 'Glucose falls first. Acid lags.');
    const x0 = 40, x1 = 680, yT = 90, yB = 320, X = (u) => x0 + (x1 - x0) * u, Y = (v) => yB - (yB - yT) * v;
    const gl = (u) => 0.95 * Math.exp(-2.4 * Math.min(u, 0.44)) + (u > 0.44 ? 0.012 * Math.sin((u - 0.44) * 30) : 0), kt = (u) => 0.86 - 0.8 * smooth((u - 0.06) / 0.9), th = gl(0.44);
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, yT); g.lineTo(x0, yB); g.lineTo(x1, yB); g.stroke();
    g.setLineDash([10, 8]); g.strokeStyle = 'rgba(255,176,32,0.8)'; g.beginPath(); g.moveTo(x0, Y(th)); g.lineTo(x1, Y(th)); g.stroke(); g.setLineDash([]);
    g.font = this.f(26); g.fillStyle = '#ffc860'; g.textAlign = 'left'; g.fillText('250', x0 + 8, Y(th) + 28);
    const line = (fn, c) => { g.strokeStyle = c; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 80; i++) { const u = pr * i / 80; if (i) g.lineTo(X(u), Y(fn(u))); else g.moveTo(X(u), Y(fn(u))); } g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(X(pr), Y(fn(pr)), 9, 0, TAU); g.fill(); };
    line(kt, '#b8ec30'); line(gl, '#ffb020');
    g.font = this.f(28); g.fillStyle = '#ffc040'; g.fillText('Glucose', 52, Y(0.95) + 118 > 300 ? 300 : 210); g.fillStyle = '#c8f850'; g.fillText('Ketones (acid)', 330, 122);
    // bars: insulin all the way, dextrose from 250
    const bar = (y, a, b, c, s) => { if (b <= a) return; g.fillStyle = c; g.fillRect(X(a), y, X(b) - X(a), 38); g.fillStyle = '#04121e'; g.font = this.f(25); if (X(b) - X(a) > g.measureText(s).width + 20) g.fillText(s, X(a) + 12, y + 28); else { g.fillStyle = c; g.fillText(s, X(b) + 10, y + 28); } };
    bar(338, 0, pr, '#2fd8c0', 'Insulin keeps running'); bar(384, 0.44, pr, '#ffb020', '+ Dextrose');
  }
  update(dt, ctx) {
    const p = this.p, s = clamp(p.show); this.mesh.visible = s > 0.01; if (!this.mesh.visible) return;
    const c1 = p.mode > 0.5, sig = c1 ? 'c' + clamp(p.prog, 0.001).toFixed(3) : 'k' + p.kval.toFixed(1);
    if (sig !== this.sig) { this.sig = sig; if (c1) this.curves(this.g2, clamp(p.prog, 0.001)); else this.gate(this.g2, p.kval); this.tex.needsUpdate = true; }
    const asp = ctx.camera ? ctx.camera.aspect : 1.6, L = asp < 1 ? this.lay.port : this.lay.land, k = 0.94 + 0.06 * smooth(s);
    this.u.uA.value = smooth(s); this.u.uC.value.set(L[0], L[1]); this.u.uS.value.set(L[2] * k, L[2] * k * asp * this.H / this.W);
  }
}
registerActor('dkaPanel', (c, x) => new DkaPanel(c, x));
