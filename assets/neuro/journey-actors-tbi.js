/*!
 * Traumatic brain injury actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import '../../assets/neuro/journey-actors-tbi.js';   // also loads the stroke actors (skTissue) and the cardio actors
 * Illustrative, not to scale. The brain: assets/3d/brain.glb (Z-Anatomy / BodyParts3D, CC BY-SA 4.0), loaded through
 * assets/cardio/brain3d.js and recolored here. Everything else is procedural.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   tbHead   a glass head with a skull and the 3D brain. +x = the patient's left, +z = the face.
 *            fall (0..1 the head drops and stops on the floor), slosh (-1..1 the brain slides back / forward), hitF, hitB (0..1 bruise front / back),
 *            edh (0..1 lens clot under the right temple), sdh (0..1 thin wide clot, left side), swell (0..1), press (0..1 brainstem squeezed),
 *            csf (0..1 fluid around the brain), drain (0..1 tube into the ventricle), flap (0..1 bone window opens, right side), calm (0..1 soft glow)
 *            anchors: center, front, back, edh, sdh, stem, drain, flap, csf
 *   tbLayer  a close cut through bone, the brain's cover (dura) and the brain surface.
 *            art (0..1 artery under the bone), crack (0..1), jet (0..1), pool (0..1 clot between bone and dura), old (0..1 the brain has shrunk, the vein
 *            is stretched), vein (0..1), leak (0..1), sub (0..1 clot between dura and brain)
 *            anchors: center, bone, dura, brain, artery, tear, pool, vein, sub
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';
import './journey-actors-stroke.js';
import { load } from '../cardio/brain3d.js';

const { registerActor, BaseActor } = Journey;
const { CurveTable, CellFlow, GlowPoints, makeWallMaterial, deformSphere, canvasTex, rng, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fract = (x) => x - Math.floor(x);
const crv = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => p.isVector3 ? p : V3(p)), false, 'centripetal');
const solid = (color, emissive, ei = 0.5, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: ei, roughness: 0.4, clearcoat: 0.5 }, o));
const glassy = (color, emissive, op, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: 0.5, roughness: 0.15, clearcoat: 1, transparent: true, opacity: op, depthWrite: false }, o));
const tube = (c, r, m, seg = 90, rad = 20) => new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, rad, false), m);
const lumpy = (r, seed, amp = 0.16, seg = 36) => deformSphere(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), (d, o) => o.copy(d).multiplyScalar(r * (1 + amp * Math.sin(3 * d.x + seed) * Math.sin(4 * d.y + 2 * seed) + amp * 0.7 * Math.sin(6 * d.z + seed) * Math.sin(5 * d.x + 1))));
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _m = new THREE.Matrix4(), _c = new THREE.Color();

/* ============================================================ tbHead */
// see-through rim shader: bright at the edge, clear in the middle
const RIM_VS = `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const RIM_FS = `uniform vec3 uC; uniform float uA, uP; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uP); gl_FragColor = vec4(uC * (0.45 + 0.75 * f), uA * (0.06 + 0.94 * f));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const rim = (c, a, p) => new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color(c) }, uA: { value: a }, uP: { value: p } }, vertexShader: RIM_VS, fragmentShader: RIM_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide });
// the brain: glass, dented by a clot
const BR_VS = `uniform vec3 uD1, uD2; uniform float uE1, uE2; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ vec3 p = position; vec3 d = normalize(p - vec3(0.0, 0.75, 0.0)); p -= uD1 * uE1 * smoothstep(0.72, 0.97, dot(d, uD1)); p -= uD2 * uE2 * smoothstep(0.2, 0.75, dot(d, uD2)); vP = p;
  vec4 mv = modelViewMatrix * vec4(p, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const BR_FS = `uniform vec3 uBase; uniform float uCalm, uSw, uHF, uHB, uT; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.5); float lit = 0.5 + 0.5 * max(0.0, dot(normalize(vN), normalize(vec3(0.3, 0.8, 0.6))));
  vec3 c = uBase * (0.35 + 0.8 * lit); float a = 0.12 + 0.52 * f; c = mix(c, vec3(1.0, 0.72, 0.34) * (0.4 + 0.7 * lit), uSw * 0.55); a += 0.1 * uSw;
  float b = uHF * (1.0 - smoothstep(0.5, 1.5, distance(vP, vec3(0.5, 0.35, 2.75)))) + uHB * (1.0 - smoothstep(0.5, 1.5, distance(vP, vec3(-0.5, 0.75, -2.75)))); b = clamp(b, 0.0, 1.0);
  c = mix(c, vec3(0.62, 0.05, 0.10) * (0.6 + 0.7 * lit), b * 0.9); a = mix(a, 0.85, b * 0.85); c += vec3(1.0, 0.45, 0.35) * f * uCalm * 0.3;
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const EC = [0, 0.75, 0], ER = [3.02, 2.95, 3.8];        // the inside of the skull (ellipsoid)
const ell = (d, k, out) => out.set(EC[0] + d.x * ER[0] * k, EC[1] + d.y * ER[1] * k, EC[2] + d.z * ER[2] * k);
// a clot that lies against the inside of the skull: outer face follows the bone, inner face bulges in
class Patch {
  constructor(dir, ang, thick, prof, mat) {
    this.d = V3(dir).normalize(); this.A = ang; this.T = thick; this.prof = prof; const nr = this.nr = 20, na = this.na = 40, g = new THREE.BufferGeometry(), idx = [];
    this.u = Math.abs(this.d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0); this.u.addScaledVector(this.d, -this.u.dot(this.d)).normalize(); this.v = new THREE.Vector3().crossVectors(this.d, this.u);
    this.pos = new Float32Array(2 * (nr + 1) * (na + 1) * 3); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    for (let s = 0; s < 2; s++) for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const o = s * (nr + 1) * (na + 1), a = o + i * (na + 1) + j, b = a + na + 1; if (s) idx.push(a, b, a + 1, b, b + 1, a + 1); else idx.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setIndex(idx); this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.last = -1;
  }
  set(e) {
    this.mesh.visible = e > 0.01; if (Math.abs(e - this.last) < 0.002 || e <= 0.01) return; this.last = e; const A = this.A * lerp(0.45, 1, smooth(e)), dir = new THREE.Vector3(), o = new THREE.Vector3(); let k = 0;
    for (let s = 0; s < 2; s++) for (let i = 0; i <= this.nr; i++) for (let j = 0; j <= this.na; j++) {
      const r = i / this.nr, a = j / this.na * TAU, w = r * A * (1 + 0.06 * Math.sin(3 * a + 1)); dir.copy(this.d).multiplyScalar(Math.cos(w)).addScaledVector(this.u, Math.sin(w) * Math.cos(a)).addScaledVector(this.v, Math.sin(w) * Math.sin(a));
      ell(dir, 0.985, o); if (s) o.addScaledVector(this.prof === 'lens' ? this.d : dir, -this.T * e * (this.prof === 'lens' ? Math.sqrt(Math.max(0, 1 - r * r)) : Math.pow(Math.max(0, 1 - Math.pow(r, 4)), 0.8)));
      this.pos[k++] = o.x; this.pos[k++] = o.y; this.pos[k++] = o.z;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true; this.mesh.geometry.computeVertexNormals();
  }
}
const D_EDH = [-1, 0.02, 0.22], D_SDH = [0.93, 0.36, 0.05];
class TbHead extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { fall: 0, slosh: 0, hitF: 0, hitB: 0, edh: 0, sdh: 0, swell: 0, press: 0, csf: 0, drain: 0, flap: 0, calm: 0 });
    this.K = 40; const G = this.g = new THREE.Group(), B = this.b = new THREE.Group(); this.group.add(G); G.add(B);
    // outer head: a smooth silhouette with a forehead, nose and chin
    const head = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 72, 54), (d, o) => {
      const low = clamp(-d.y * 1.2), fr = clamp(d.z), jaw = low * smooth(fr * 1.6), nz = Math.exp(-((d.x * d.x) / 0.012 + (d.y + 0.2) * (d.y + 0.2) / 0.02)) * (d.z > 0 ? 1 : 0), br = Math.exp(-((d.x * d.x) / 0.08 + (d.y - 0.12) * (d.y - 0.12) / 0.01)) * (d.z > 0 ? 1 : 0);
      const full = Math.pow(Math.max(0.02, 1 - low * low * 0.69), -0.42 * low); o.set(d.x * 3.5 * (1 - 0.3 * low) * full, 0.75 + d.y * (3.45 + 0.75 * jaw), d.z * 4.25 * (1 - 0.12 * low * (d.z < 0 ? 1.8 : 0.4)) * (1 + (full - 1) * 0.5) + nz * 0.75 + br * 0.12);
    }), rim('#9fc4ff', 0.34, 2.6)); head.renderOrder = 9; G.add(head);
    const skin = rim('#9fc4ff', 0.3, 2.2), neck = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.15, 4.2, 48, 1, true), skin); neck.position.set(0, -4.1, -0.9); neck.rotation.x = 0.12; neck.renderOrder = 9; G.add(neck);
    [-1, 1].forEach((q) => { const ear = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), skin); ear.scale.set(0.28, 0.85, 0.5); ear.position.set(q * 3.28, 0.0, -0.2); ear.rotation.z = q * -0.14; ear.renderOrder = 9; G.add(ear); });
    this.boneM = rim('#ffe9c4', 0.62, 1.7); const sk = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40, 0, TAU, 0, Math.PI * 0.74), this.boneM); sk.scale.set(ER[0] + 0.12, ER[1] + 0.12, ER[2] + 0.12); sk.position.y = EC[1]; sk.renderOrder = 8; G.add(sk);
    this.csfM = rim('#5bb8ff', 0.5, 1.1); const cs = this.cs = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), this.csfM); cs.scale.set(ER[0] * 0.97, ER[1] * 0.97, ER[2] * 0.97); cs.position.y = EC[1]; cs.renderOrder = 7; G.add(cs);
    const blood = () => solid('#c01020', '#b00010', 0.95, { roughness: 0.7, clearcoat: 0, side: THREE.DoubleSide }); this.e = new Patch(D_EDH, 0.62, 1.55, 'lens', blood()); this.s = new Patch(D_SDH, 1.12, 0.62, 'crescent', blood()); [this.e, this.s].forEach((x) => { x.mesh.renderOrder = 2; G.add(x.mesh); });
    // bone window
    const plate = new Patch(D_EDH, 0.5, 0.3, 'crescent', solid('#f3e2bd', '#5a4a20', 0.45, { side: THREE.DoubleSide, transparent: true, roughness: 0.8, clearcoat: 0 })); plate.set(1); this.pl = plate.mesh; G.add(this.pl);
    // drain
    const dc = crv([[-7.5, 4.2, 2.4], [-4.6, 5.0, 2.2], [-2.3, 4.0, 1.7], [-1.25, 2.6, 1.0], [-0.55, 1.35, 0.55]]); this.dT = new CurveTable(dc, 160); this.dM = glassy('#dff1ff', '#2a6aa0', 0.75); this.dr = tube(dc, 0.1, this.dM, 90, 14); this.dr.renderOrder = 10; G.add(this.dr);
    this.dp = new GlowPoints(26, ctx, { color: '#7cc7ff', size: 0.42 }); G.add(this.dp.points);
    this.hit = new GlowPoints(2, ctx, { color: '#ff5a4a', size: 6.5 }); this.hit.setPos(0, V3([0.5, 0.35, 3.1])); this.hit.setPos(1, V3([-0.5, 0.75, -3.1])); B.add(this.hit.points);
    const floor = this.floor = new THREE.Mesh(new THREE.CircleGeometry(9, 60), new THREE.MeshStandardMaterial({ color: '#33415f', roughness: 0.85, transparent: true })); floor.rotation.x = -Math.PI / 2; floor.position.y = -4.75; this.group.add(floor);
    this.wait = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), glassy('#f2b8ac', '#5a2018', 0.18)); this.wait.scale.set(2.6, 2.5, 3.4); this.wait.position.y = 0.75; B.add(this.wait);
    const A = this.anchors, on = (x, y, z) => { const v = new THREE.Vector3(x, y, z); return () => { G.updateMatrix(); return v.clone().applyMatrix4(G.matrix); }; };
    A.center = new THREE.Vector3(0, 0.4, 0); A.front = on(0.3, 0.6, 3.3); A.back = on(-0.4, 0.9, -3.3); A.edh = on(-2.5, 0.9, 1.0); A.sdh = on(2.5, 2.1, 0.7); A.stem = on(0, -1.6, 0.3); A.drain = on(-3.0, 4.5, 1.9); A.flap = on(-3.9, 1.2, 1.2); A.csf = on(1.3, 3.4, 1.0);
    this.dead = false; load().then((m) => { if (!this.dead) this.build(m); }).catch(() => { /* the glass shape stays */ });
  }
  build({ scene, pts }) {
    const K = this.K, c = pts.center; this.b.remove(this.wait); scene.updateMatrixWorld(true);
    const U = this.U = { uBase: { value: new THREE.Color('#ffc4b6') }, uD1: { value: V3(D_EDH).normalize() }, uD2: { value: V3(D_SDH).normalize() }, uE1: { value: 0 }, uE2: { value: 0 }, uCalm: { value: 0 }, uSw: { value: 0 }, uHF: { value: 0 }, uHB: { value: 0 }, uT: { value: 0 } };
    this.M = { glass: new THREE.ShaderMaterial({ uniforms: U, vertexShader: BR_VS, fragmentShader: BR_FS, transparent: true, depthWrite: false }), stem: glassy('#e8b0a4', '#6a1a10', 0.5), deep: glassy('#d0989a', '#3a1010', 0.36), vent: glassy('#74c0fc', '#1b5a9a', 0.5) }; this.vent = []; this.st = [];
    scene.traverse((o) => {
      if (!o.isMesh) return; const id = o.name.replace(/\.\d+$/, ''), k = /^(hemi|cbl)_/.test(id) ? 'glass' : /^(mid|pons|med)_/.test(id) ? 'stem' : /^deep_/.test(id) ? 'deep' : id === 'vent' ? 'vent' : null; if (!k) return;
      const src = o.geometry, n = src.attributes.position.count, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { _p.fromBufferAttribute(src.attributes.position, i).applyMatrix4(o.matrixWorld); pos[i * 3] = (_p.x - c[0]) * K; pos[i * 3 + 1] = (_p.y - c[2]) * K; pos[i * 3 + 2] = (_p.z + c[1]) * K; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); if (src.index) g.setIndex(new THREE.BufferAttribute(src.index.array.slice(), 1)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, this.M[k]); m.renderOrder = { glass: 6, stem: 4, deep: 3, vent: 3 }[k]; this.b.add(m); if (k === 'vent') this.vent.push(m); if (k === 'stem') this.st.push(m);
    });
    this.ok = true;
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, e = clamp(p.edh), s = clamp(p.sdh), sw = clamp(p.swell), pr = clamp(p.press), f = clamp(p.fall), q = f > 0 ? 1 : 0, G = this.g;
    // the fall: start upright and high, end face down on the floor
    G.rotation.x = 1.15 * f; G.position.set(0, q ? lerp(3.2, -0.55, f) : 0, 0); this.floor.visible = q > 0;
    this.b.position.set(0.42 * e - 0.32 * s, -0.12 * pr, 0.42 * clamp(p.slosh, -1, 1)); const k = 1 + 0.055 * sw; this.b.scale.set(k, k, k);
    this.e.set(e * (1 - 0.0)); this.s.set(s); const pu = 0.5 + 0.5 * Math.cos(clamp(ctx.beat.phase || 0) * TAU);
    [this.e, this.s].forEach((x) => { x.mesh.material.emissiveIntensity = 0.8 + 0.3 * pu; });
    this.csfM.uniforms.uA.value = 0.5 * clamp(p.csf); this.cs.visible = p.csf > 0.02;
    this.hit.alpha[0] = 0.85 * clamp(p.hitF) * (0.75 + 0.25 * Math.sin(t * 5)); this.hit.alpha[1] = 0.85 * clamp(p.hitB) * (0.75 + 0.25 * Math.sin(t * 5 + 1)); this.hit.commit(2); this.hit.points.visible = p.hitF > 0.02 || p.hitB > 0.02;
    const fl = clamp(p.flap); this.pl.visible = fl > 0.02 && fl < 0.995; this.pl.position.set(-2.6 * smooth(fl), 0.9 * smooth(fl), 0.7 * smooth(fl)); this.pl.material.opacity = Math.min(1, (1 - fl) * 5);
    const d = clamp(p.drain); this.dr.visible = d > 0.02; this.dM.opacity = 0.75 * d; let n = 0; if (d > 0.5) for (let i = 0; i < 26; i++) { const u = fract(hash(i) + t * 0.16); this.dT.sample(1 - u, _p); this.dp.setPos(n, _p); this.dp.alpha[n++] = 0.95 * Math.min(1, u * 8, (1 - u) * 8); } this.dp.commit(n); this.dp.points.visible = n > 0;
    if (!this.ok) return; const U = this.U; U.uT.value = t; U.uE1.value = 0.95 * e; U.uE2.value = 0.3 * s; U.uCalm.value = clamp(p.calm); U.uSw.value = sw; U.uHF.value = clamp(p.hitF); U.uHB.value = clamp(p.hitB);
    this.vent.forEach((m) => { const z = 1 - 0.45 * Math.max(sw, pr, 0.6 * e); m.scale.set(z, 1 - 0.25 * (1 - z), 1); });
    const S = this.M.stem; S.emissive.setRGB(lerp(0.15, 1, pr * (0.6 + 0.4 * Math.sin(t * 4))), 0.05, 0.03); S.emissiveIntensity = lerp(0.5, 1.4, pr); S.opacity = lerp(0.5, 0.85, pr); this.st.forEach((m) => { m.position.y = -0.16 * pr; });
  }
}
registerActor('tbHead', (c, x) => new TbHead(c, x));

/* ============================================================ tbLayer */
const W = 30, NX = 120, NZ = 26, Z1 = 3.5, DZ = 13, BONE = 3.1;   // the cut face is at z = Z1
function sheet(mat) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, NX, NZ), mat); m.frustumCulled = false; return m; }
function face(mat) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, NX, 1), mat); m.frustumCulled = false; return m; }
const gyr = (x, z) => 0.34 * Math.abs(Math.sin(x * 0.52 + 0.7 * Math.sin(z * 0.5) + 0.4)) ** 0.6 + 0.1 * Math.sin(z * 0.9 + x * 0.3);
class TbLayer extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { art: 0, crack: 0, jet: 0, pool: 0, old: 0, vein: 0, leak: 0, sub: 0 }); const G = this.group, S = ctx.shared;
    // bone: hard outside, spongy inside
    const tex = canvasTex(256, (g, n) => { g.fillStyle = '#f0dfb8'; g.fillRect(0, 0, n, n); const r = rng(4); for (let i = 0; i < 300; i++) { g.fillStyle = r() > 0.4 ? '#b98f63' : '#d8b98a'; g.beginPath(); g.ellipse(r() * n, n * (0.24 + 0.52 * r()), 2 + r() * 7, 2 + r() * 5, r() * 3, 0, TAU); g.fill(); } }, [3, 1]);
    const bf = new THREE.Mesh(new THREE.PlaneGeometry(W, 2.7), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: '#4a3a20', emissiveIntensity: 0.4 })); bf.position.set(0, BONE + 1.35, Z1); G.add(bf);
    const bm = solid('#e8d6ac', '#3a2c14', 0.4, { roughness: 0.75, clearcoat: 0.1, side: THREE.DoubleSide }); const bu = new THREE.Mesh(new THREE.PlaneGeometry(W, DZ), bm); bu.rotation.x = Math.PI / 2; bu.position.set(0, BONE, Z1 - DZ / 2); G.add(bu); const bt = new THREE.Mesh(new THREE.PlaneGeometry(W, DZ), bm); bt.rotation.x = -Math.PI / 2; bt.position.set(0, BONE + 2.7, Z1 - DZ / 2); G.add(bt);
    this.crk = new THREE.Group(); const cm = new THREE.MeshBasicMaterial({ color: '#1a0c08', transparent: true }); this.ckm = cm; [[[0.7, 5.8, 3.56], [0.2, 5.1, 3.56], [0.75, 4.5, 3.56], [0.1, 3.8, 3.56], [0.45, 3.1, 3.56]], [[0.75, 4.5, 3.56], [1.5, 4.0, 3.56], [1.4, 3.5, 3.56]]].forEach((q, i) => { this.crk.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q.map(V3), false, 'catmullrom', 0), 40, i ? 0.06 : 0.11, 6), cm)); }); G.add(this.crk);
    this.duraM = solid('#9fb8d8', '#22406a', 0.6, { side: THREE.DoubleSide, transparent: true, opacity: 0.92, roughness: 0.3 }); this.dura = sheet(this.duraM); G.add(this.dura); this.edge = face(solid('#c4d8f2', '#3a62a0', 0.8, { side: THREE.DoubleSide })); G.add(this.edge);
    const blood = () => solid('#b00f1e', '#8a0010', 0.75, { side: THREE.DoubleSide, roughness: 0.75, clearcoat: 0 }); this.pf = face(blood()); this.sf = face(blood()); G.add(this.pf, this.sf);
    const bM = solid('#f0a99f', '#5a1c18', 0.45, { side: THREE.DoubleSide, roughness: 0.8, clearcoat: 0 }); this.br = sheet(bM); this.bf = face(bM.clone()); G.add(this.br, this.bf);
    this.cs = face(glassy('#5bb8ff', '#1b5a9a', 0.34, { side: THREE.DoubleSide })); G.add(this.cs);
    // artery between bone and dura, cut open at the tear
    const c = crv([[-17, BONE - 0.62, 2.6], [-9, BONE - 0.66, 2.9], [-3, BONE - 0.7, 2.6], [0.4, BONE - 0.72, 2.9], [5, BONE - 0.66, 2.7], [11, BONE - 0.62, 2.3], [17, BONE - 0.6, 2.6]]), T = new CurveTable(c, 220), m = this.am = makeWallMaterial({ R: 0.55, length: T.length, color: '#d8202c', emissive: '#5a060c', side: THREE.FrontSide, opacity: 0.55, fresAmt: 0.8, waveLen: 7 }); this.at = tube(c, 0.55, m, 200, 26); this.at.renderOrder = 6; G.add(this.at);
    this.F = new CellFlow({ table: T, R: 0.55, max: 170, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.2, 0.26], fill: 0.75, seed: 6 }); G.add(this.F.mesh);
    this.N = 150; this.sp = new THREE.InstancedMesh(S.rbcGeo, S.rbcMat, this.N); this.sp.frustumCulled = false; for (let i = 0; i < this.N; i++) this.sp.setColorAt(i, _c.set(i % 3 ? '#c81826' : '#ee3a42')); G.add(this.sp);
    this.gl = new GlowPoints(1, ctx, { color: '#ff7a4a', size: 3.4 }); G.add(this.gl.points);
    // bridging veins (unit height, stretched between brain and dura)
    this.vm = solid('#7a2f9a', '#5a1480', 0.8, { transparent: true }); this.vs = [[0, 3.08, 0.27], [-7.4, 3.0, 0.22], [6.4, 2.8, 0.24]].map((q, i) => { const t = tube(crv([[0, 0, 0], [0.28, 0.3, 0.05], [-0.2, 0.65, 0], [0.1, 1, 0]]), q[2], this.vm, 40, 14); t.position.set(q[0], 0, q[1]); G.add(t); return t; });
    this.anchors = { center: new THREE.Vector3(0, 0, 0), bone: new THREE.Vector3(-6.5, BONE + 1.5, Z1), dura: () => new THREE.Vector3(-8.2, this.dy(-8.2, 0) - 0.1, Z1), brain: new THREE.Vector3(-6, -4.6, Z1), artery: new THREE.Vector3(-4.6, BONE - 0.7, Z1), tear: new THREE.Vector3(0.6, BONE - 0.6, Z1 + 0.3), pool: () => new THREE.Vector3(1.4, BONE - 0.9 - 1.6 * this.p.pool, Z1 + 0.2), vein: () => new THREE.Vector3(0.3, (this.dy(0, 0) + this.by(0, 0)) / 2, Z1 + 0.2), sub: () => new THREE.Vector3(4.4, this.dy(4.4, 0) - 0.5, Z1 + 0.2) };
  }
  // heights: dura and brain surface at x, depth z behind the cut face (0 = at the cut)
  dy(x, z) { const p = clamp(this.p.pool), a = lerp(3, 7.2, smooth(p)), r2 = ((x - 0.8) / a) ** 2 + (z / 6.5) ** 2; return BONE - lerp(0.12, 1.35, clamp(this.p.art)) - 4.0 * p * Math.sqrt(Math.max(0, 1 - r2)); }
  by(x, z) { const s = clamp(this.p.sub), base = lerp(1.35, -0.55, clamp(this.p.old)), r = Math.min(1, Math.sqrt((x / 13) ** 2 + (z / 11) ** 2)), sub = 1.5 * s * (1 - r ** 4); return Math.min(base - sub, this.dy(x, z) - 0.32) - 0.42 + gyr(x, z); }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, pool = clamp(p.pool), sub = clamp(p.sub), art = clamp(p.art), jet = clamp(p.jet), key = [pool, sub, p.old, art].map((v) => v.toFixed(3)).join();
    if (key !== this.key) {
      this.key = key; const D = this.dura.geometry.attributes.position, B = this.br.geometry.attributes.position; let k = 0;
      for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const x = (i / NX - 0.5) * W, z = j / NZ * DZ; D.setXYZ(k, x, this.dy(x, z), Z1 - z); B.setXYZ(k, x, this.by(x, z), Z1 - z); k++; }
      const strip = (m, top, bot, z) => { const q = m.geometry.attributes.position; for (let i = 0; i <= NX; i++) { const x = (i / NX - 0.5) * W, a = top(x), b = Math.min(a, bot(x)); q.setXYZ(i, x, a, z); q.setXYZ(i + NX + 1, x, b, z); } q.needsUpdate = true; m.geometry.computeVertexNormals(); };
      strip(this.edge, (x) => this.dy(x, 0) + 0.09, (x) => this.dy(x, 0) - 0.09, Z1 + 0.04); strip(this.pf, () => BONE, (x) => pool > 0.01 && Math.abs(x - 0.8) < lerp(3, 7.2, smooth(pool)) ? this.dy(x, 0) : BONE, Z1 + 0.01);
      const lev = (x) => sub * 1.02 * 13 > Math.abs(x) ? lerp(this.dy(x, 0), this.by(x, 0), smooth(sub * 1.5)) : this.dy(x, 0); strip(this.sf, (x) => this.dy(x, 0), lev, Z1 + 0.02); strip(this.cs, (x) => this.dy(x, 0), (x) => this.by(x, 0), Z1 - 0.01); strip(this.bf, (x) => this.by(x, 0), () => -9.5, Z1);
      [D, B].forEach((a) => { a.needsUpdate = true; }); this.dura.geometry.computeVertexNormals(); this.br.geometry.computeVertexNormals();
      this.vs.forEach((v) => { const z = Z1 - v.position.z, a = this.by(v.position.x, z) - 0.05, b = this.dy(v.position.x, z) - 0.06; v.position.y = a; v.scale.set(1, Math.max(0.05, b - a), 1); });
    }
    this.pf.visible = pool > 0.01; this.sf.visible = sub > 0.01;
    this.at.visible = this.F.mesh.visible = art > 0.02; this.am.userData.u.uPhase.value += dt * 6; this.am.userData.u.uPulseAmp.value = 0.08; this.F.update(dt, 5 * (1 - 0.3 * jet), 1);
    this.crk.visible = p.crack > 0.02; this.ckm.opacity = clamp(p.crack);
    const vn = clamp(p.vein); this.vm.opacity = vn; this.vs.forEach((v) => { v.visible = vn > 0.02; });
    const lk = clamp(p.leak), ph = clamp(ctx.beat.phase || 0), pu = Math.pow(Math.max(0, Math.cos(ph * Math.PI)), 3), o = art > 0.5 ? _s.set(0.6, BONE - 0.75, 3.3).clone() : new THREE.Vector3(0.1, (this.dy(0, 0) * 0.6 + this.by(0, 0) * 0.4), 3.4), am = Math.max(jet, lk * 0.35);
    this.sp.visible = am > 0.02; for (let i = 0; i < this.N; i++) {
      const u = fract(hash(i) + t * (jet > 0.02 ? 0.7 : 0.14)), a = hash(i + 5) * TAU, r = hash(i + 8), vis = i / this.N < am ? 1 : 0;
      if (jet > 0.02) _p.set(o.x + (r - 0.5) * 7 * u + Math.cos(a) * 0.4 * u, o.y - u * (0.7 + 2.6 * pool) * (0.4 + r), o.z + 0.25 + 0.6 * u * hash(i + 3)); else _p.set(o.x + (r - 0.5) * 5 * u, o.y - 0.2 - u * 0.8 * hash(i + 3), o.z + 0.25 + 0.3 * u);
      _q.setFromAxisAngle(_m.elements && V3([hash(i) - 0.5, 1, hash(i + 2) - 0.5]).normalize(), i + t * 2); const z = vis * 0.24 * Math.min(1, u * 8, (1 - u) * 4) * (jet > 0.02 ? 0.8 + 0.4 * pu : 1); _m.compose(_p, _q, new THREE.Vector3(1, 1, 1).multiplyScalar(Math.max(0.0001, z))); this.sp.setMatrixAt(i, _m);
    } this.sp.instanceMatrix.needsUpdate = true;
    this.gl.setPos(0, o); this.gl.alpha[0] = Math.max(jet * (0.35 + 0.4 * pu), lk * 0.4); this.gl.commit(1); this.gl.points.visible = am > 0.02;
  }
}
registerActor('tbLayer', (c, x) => new TbLayer(c, x));
