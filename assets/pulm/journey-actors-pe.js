/*!
 * Pulmonary embolism actors for Journey3D (assets/shock/journey3d.js). ES module: import it AFTER the engine, before
 * mounting a journey that uses them (journey: modules/pulmonary/journey-pe.html, data: assets/pulm/journey-pe-data.js).
 * The PE journey also uses obPePath + obShortAxis (assets/shock/journey-actors-shock.js) and ardsAlv
 * (assets/pulm/journey-actors-pulm.js, param perf = capillary perfusion for dead space).
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   peVein    translucent deep calf vein (axis = y) with a bicuspid valve and its sinus pockets, calf muscles on both
 *             sides (the calf pump), venous blood, a slow eddy in the valve pocket, and a red clot that grows in the
 *             pocket and sends a tail up the vein; the tail breaks off and is carried away.
 *             params: flow (0..1 stream), pump (0..1 calf-muscle squeezes), stasis (0..1 slow pocket eddy, valve stays
 *             half shut), injury (0..1 glowing wall injury), hyper (0..1 platelets + fibrin sparks), grow (0..1 clot
 *             size: pocket first, then the tail), break (0..1 the tail detaches and floats up the vein)
 *             anchors: center, valve, pocket, wall, clot, tail, muscle, up
 *   peLysis   cut-away pulmonary artery (axis = x, blood flows +x) blocked by a clot: fibrin mesh, trapped red cells and
 *             bound plasminogen; heparin, alteplase and plasmin as particles.
 *             params: flow (0..1 blood), clot (0..1 clot shown), grow (0..1 new fibrin + platelets at the upstream face),
 *             hep (0..1 heparin in the blood, coating the clot face: growth stops), tpa (0..1 alteplase particles that
 *             bind to the fibrin), plasmin (0..1 share of plasminogen turned to plasmin), lyse (0..1 fibrin cut, clot
 *             dissolves, trapped cells released, flow passes)
 *             anchors: center, clot, front, fibrin, plasmin, hep, down, up
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';

const { BaseActor, registerActor } = Journey;
const { GlowPoints, rng, clamp, lerp, smooth, deformSphere, blobShape, blobTexture } = Journey.helpers;
const TAU = Math.PI * 2;
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const _c1 = new THREE.Color(), _c2 = new THREE.Color();

/* translucent shell with a fresnel rim (same look as the shock journeys' ghosts) */
const G_VS = `varying vec3 vN; varying vec3 vV; varying float vFogDepth;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
const G_FS = `uniform vec3 uCore, uRim; uniform float uOpacity, uPow, uBase, fogDensity;
varying vec3 vN; varying vec3 vV; varying float vFogDepth;
void main(){
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uPow);
  vec3 col = mix(uCore, uRim, f);
  float a = (uBase + 0.9 * f) * uOpacity;
  float fg = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col * fg, a * fg);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function ghost(core, rim, opacity, pow = 2.2, base = 0.08) {
  return new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uCore: { value: new THREE.Color(core) }, uRim: { value: new THREE.Color(rim) }, uOpacity: { value: opacity }, uPow: { value: pow }, uBase: { value: base } }]),
    vertexShader: G_VS, fragmentShader: G_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true
  });
}
const ellipsoid = (sx, sy, sz, seed = 1, amp = 0.04, seg = 40) => deformSphere(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), blobShape(seed, sx, sy, sz, amp));
function clotMaterial(seed) {
  return new THREE.MeshPhysicalMaterial({ color: '#5a0a14', roughness: 0.7, emissive: '#2a0308', emissiveIntensity: 1, bumpMap: blobTexture(seed, 50, 0.03, 0.08), bumpScale: 3, clearcoat: 0.35, clearcoatRoughness: 0.5, transparent: true, opacity: 1 });
}
/* calf pump: a squeeze every ~3.2 s */
const pumpWave = (t) => { const ph = ((t / 3.2) % 1 + 1) % 1; return ph < 0.3 ? Math.sin(Math.PI * ph / 0.3) : 0; };

/* ============================================================ peVein */
class PeVein extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { flow: 1, pump: 1, stasis: 0, injury: 0, hyper: 0, grow: 0, break: 0 });
    const r = rng(cfg.seed || 57);
    const R = this.R = 1.5, Y0 = -14, Y1 = 26, VH = this.VH = 2.8;   // valve base at y = 0, leaflet tips at y = VH
    this.Y0 = Y0; this.Y1 = Y1;
    this.rAt = (y) => R * (1 + 0.38 * Math.exp(-Math.pow((y - 1.5) / 1.5, 2)));   // sinus bulge behind the cusps
    // vein wall (lathe)
    const prof = []; for (let i = 0; i <= 140; i++) { const y = lerp(Y0, Y1, i / 140); prof.push(new THREE.Vector2(this.rAt(y), y)); }
    this.wall = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), ghost('#120a3a', '#8f80ff', 0.95, 1.8, 0.13)); this.group.add(this.wall);
    // valve leaflets: two half-cone shells, rebuilt on the CPU (small)
    this.NU = 28; this.NV = 12;
    this.leafMat = new THREE.MeshPhysicalMaterial({ color: '#d9ccff', roughness: 0.35, clearcoat: 0.6, transparent: true, opacity: 0.36, depthWrite: false, emissive: '#4a3a8a', emissiveIntensity: 0.8, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#f0e8ff') });
    this.leaves = [0, Math.PI].map((th0) => {
      const g = new THREE.BufferGeometry(), n = (this.NU + 1) * (this.NV + 1), idx = [];
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      for (let i = 0; i < this.NV; i++) for (let j = 0; j < this.NU; j++) { const a = i * (this.NU + 1) + j, b = a + this.NU + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
      g.setIndex(idx); const m = new THREE.Mesh(g, this.leafMat); m.renderOrder = 2; this.group.add(m);
      return { g, th0 };
    });
    this.leafOpen = -1;
    // calf muscles (gastrocnemius / soleus ghosts)
    const musG = ghost('#3a0812', '#ff8070', 0.5, 2.4, 0.04);
    this.mus = [-1, 1].map((s, k) => { const m = new THREE.Mesh(ellipsoid(2.0, 8.5, 2.2, 3 + k, 0.05), musG); m.position.set(s * 5.2, -1.5, -2.6); this.group.add(m); return m; });
    // blood: main stream + pocket eddies (both pockets) + platelets + trapped cells
    this.NB = 520; this.NE = 110; this.NP = 60; this.NT = 70;
    this.pts = new GlowPoints(this.NB + this.NE + this.NP + this.NT, ctx, { size: 0.24 }); this.group.add(this.pts.points);
    this.bu = new Float32Array(this.NB); this.ba = new Float32Array(this.NB); this.br = new Float32Array(this.NB);
    for (let i = 0; i < this.NB; i++) { this.bu[i] = r(); this.ba[i] = r() * TAU; this.br[i] = Math.sqrt(r()); }
    this.ea = new Float32Array(this.NE); for (let i = 0; i < this.NE; i++) this.ea[i] = r() * TAU;
    this.pu = new Float32Array(this.NP); for (let i = 0; i < this.NP; i++) this.pu[i] = r();
    // injury glow on the wall behind the +x cusp
    this.inj = new GlowPoints(26, ctx, { color: '#ffb040', size: 0.5 }); this.group.add(this.inj.points);
    this.injP = []; for (let i = 0; i < 26; i++) { const a = (r() - 0.5) * 0.9, y = 0.4 + r() * 2.4; this.injP.push(new THREE.Vector3(Math.cos(a) * this.rAt(y) * 0.98, y, Math.sin(a) * this.rAt(y) * 0.98)); }
    // clot: pocket part (first 6 blobs) + tail (rest), and fibrin strands between them
    this.clotMat = clotMaterial(29);
    this.K = 16; this.KP = 6; this.blobs = []; this.home = []; this.bsz = [];
    for (let i = 0; i < this.K; i++) {
      const m = new THREE.Mesh(ellipsoid(1, 0.9, 0.9, 11 + i, 0.16, 20), this.clotMat); this.group.add(m); this.blobs.push(m);
      let P;
      if (i < this.KP) {   // sit inside the sinus: |xz| + 1.16 × size (blob amp 0.16) stays 0.08 inside the wall
        const y = 0.5 + i * 0.42, z = (r() - 0.5) * 0.7, sz = 0.5 + 0.1 * r(), lim = this.rAt(y) - sz * 1.2 - 0.08;
        P = new THREE.Vector3(Math.sqrt(Math.max(0, lim * lim - z * z)), y, z); this.bsz.push(sz);
      }
      else { const k = i - this.KP, y = VH + 0.1 + k * 0.62; P = new THREE.Vector3(lerp(this.rAt(VH) * 0.55, 0.25, Math.min(1, k / 3)) + 0.12 * Math.sin(k * 1.7), y, 0.18 * Math.sin(k * 2.3)); this.bsz.push(0.42 - 0.018 * k); }
      this.home.push(P);
    }
    this.NF = 70; this.fib = []; for (let i = 0; i < this.NF; i++) { const a = Math.floor(r() * this.K), b = Math.min(this.K - 1, Math.max(0, a + Math.floor((r() - 0.5) * 5))); this.fib.push([a, b, new THREE.Vector3((r() - 0.5) * 0.7, (r() - 0.5) * 0.7, (r() - 0.5) * 0.7), new THREE.Vector3((r() - 0.5) * 0.7, (r() - 0.5) * 0.7, (r() - 0.5) * 0.7)]); }
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.NF * 6), 3));
    this.fibMat = new THREE.LineBasicMaterial({ color: '#ffe2a8', transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
    this.fibL = new THREE.LineSegments(fg, this.fibMat); this.fibL.frustumCulled = false; this.group.add(this.fibL);
    this.tOff = new Float32Array(this.NT * 3); this.tK = new Uint8Array(this.NT);
    for (let i = 0; i < this.NT; i++) { this.tK[i] = Math.floor(r() * this.K); this.tOff[i * 3] = (r() - 0.5) * 0.8; this.tOff[i * 3 + 1] = (r() - 0.5) * 0.8; this.tOff[i * 3 + 2] = (r() - 0.5) * 0.8; }
    this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this.cur = this.home.map((h) => h.clone());
    this.anchors.center = new THREE.Vector3(0, 1.5, 0);
    this.anchors.valve = new THREE.Vector3(-0.3, VH + 0.2, 0.6);
    this.anchors.pocket = () => this._v.set(this.rAt(1.4) * 0.8, 1.2, 0.9);
    this.anchors.wall = new THREE.Vector3(this.rAt(1.6) * 1.05, 2.6, 0.5);
    this.anchors.clot = () => this._v.copy(this.cur[2]).add(this._w.set(0.3, 0.3, 0.7));
    this.anchors.tail = () => this._v.copy(this.cur[this.KP + 4]).add(this._w.set(0.2, 0.2, 0.6));
    this.anchors.muscle = new THREE.Vector3(-5.2, 3.6, -1);
    this.anchors.up = new THREE.Vector3(0, 11, 0.5);
  }
  setLeaves(open) {
    const key = Math.round(open * 50); if (key === this.leafOpen) return; this.leafOpen = key;
    const tip = lerp(0.05, 0.62, open);
    for (const L of this.leaves) {
      const pa = L.g.attributes.position;
      for (let i = 0; i <= this.NV; i++) {
        const v = i / this.NV, y = v * this.VH, k = lerp(1, tip, Math.pow(v, 0.85)), rr = this.R * 0.98 * k;   // leaflets hang from the wall at the base (vein radius)
        for (let j = 0; j <= this.NU; j++) {
          const th = L.th0 + (j / this.NU - 0.5) * Math.PI * 0.985;
          pa.setXYZ(i * (this.NU + 1) + j, Math.cos(th) * rr * (1 + 0.25 * Math.sin(Math.PI * v) * (1 - open)), y, Math.sin(th) * rr);
        }
      }
      pa.needsUpdate = true; L.g.computeVertexNormals(); L.g.computeBoundingSphere();
    }
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._v;
    const st = clamp(p.stasis), pw = pumpWave(t) * clamp(p.pump), gr = clamp(p.grow), br = smooth(clamp(p.break));
    // calf pump: muscles bulge, valve opens with each squeeze; with stasis the valve stays nearly shut
    this.mus.forEach((m) => m.scale.set(1 + 0.12 * pw, 1 - 0.03 * pw, 1 + 0.1 * pw));
    this.setLeaves(clamp(0.18 + 0.75 * pw + 0.35 * (1 - st) * (1 - clamp(p.pump)) * clamp(p.flow)));
    const speed = clamp(p.flow) * (0.012 + 0.07 * pw + 0.02 * (1 - st));
    // clot
    const tipFree = (i) => i >= this.KP;
    for (let i = 0; i < this.K; i++) {
      const m = this.blobs[i], show = gr * this.K * 1.15 - i;   // pocket first, tail later
      const s = this.bsz[i] * smooth(clamp(show));
      const c = this.cur[i].copy(this.home[i]);
      if (tipFree(i) && br > 0) { const k = i - this.KP; c.y += br * 16 + 0.3 * Math.sin(t * 1.3 + k) * br; c.x += Math.sin(br * 4 + k * 0.4) * 0.5 * br; c.x *= 1 - 0.6 * br; }
      m.position.copy(c); m.scale.set(s, s * 1.15, s); m.rotation.set(i * 0.7 + (tipFree(i) ? t * 0.4 * br : 0), i * 1.3, 0);
      m.visible = s > 0.02 && c.y < this.Y1 - 0.6;
    }
    // fibrin strands
    const fp = this.fibL.geometry.attributes.position;
    for (let i = 0; i < this.NF; i++) {
      const [a, b, oa, ob] = this.fib[i], A = this.blobs[a], B = this.blobs[b];
      const ok = A.visible && B.visible && (tipFree(a) === tipFree(b) || br < 0.02);
      const pa = ok ? A.position : this.home[0], pb = ok ? B.position : this.home[0];
      fp.setXYZ(i * 2, pa.x + oa.x * A.scale.x, pa.y + oa.y * A.scale.y, pa.z + oa.z * A.scale.z);
      fp.setXYZ(i * 2 + 1, pb.x + ob.x * B.scale.x, pb.y + ob.y * B.scale.y, pb.z + ob.z * B.scale.z);
    }
    fp.needsUpdate = true; this.fibMat.opacity = 0.75 * smooth(gr * 2) * (0.85 + 0.15 * Math.sin(t * 2));
    // main stream (up the vein, between the leaflets)
    let n = 0; const tip = lerp(0.05, 0.62, this.leafOpen / 50);
    _c1.set('#7f8cff');
    for (let i = 0; i < this.NB; i++) {
      let u = this.bu[i] + dt * speed * (0.75 + 0.5 * hash(i)); if (u > 1) u -= 1; this.bu[i] = u;
      const y = lerp(this.Y0, this.Y1, u);
      let rr = this.br[i] * this.R * 0.78;
      if (y > -0.2 && y < this.VH + 0.2) { const v = clamp(y / this.VH); rr *= Math.max(0.18, lerp(1, tip, Math.pow(v, 0.85))) * 0.9; }
      const a = this.ba[i];
      P.set(Math.cos(a) * rr, y, Math.sin(a) * rr);
      this.pts.setPos(n, P); this.pts.setColor(n, _c1);
      this.pts.alpha[n] = 0.85 * smooth(u / 0.04) * (1 - smooth((u - 0.95) / 0.05)); this.pts.size[n] = 0.22 + 0.06 * hash(i + 3); n++;
    }
    // pocket eddies (stasis: slow, darker)
    _c2.set('#a0607a').lerp(_c1.set('#5a1030'), st);
    for (let i = 0; i < this.NE; i++) {
      const side = i % 2 ? -1 : 1, w = (0.25 + 1.6 * (1 - st)) * clamp(p.flow + 0.2) * (0.8 + 0.4 * hash(i));
      this.ea[i] += dt * w; const a = this.ea[i], y = 1.35 + Math.sin(a) * (0.95 + 0.2 * hash(i + 9));
      const rr = this.rAt(y) * (0.74 + 0.16 * Math.cos(a) * (0.6 + 0.4 * hash(i + 2)));
      const th = (side > 0 ? 0 : Math.PI) + (hash(i + 5) - 0.5) * 1.6;
      P.set(Math.cos(th) * rr, y, Math.sin(th) * rr);
      this.pts.setPos(n, P); this.pts.setColor(n, _c2); this.pts.alpha[n] = 0.8; this.pts.size[n] = 0.22; n++;
    }
    // platelets / fibrin sparks drifting into the +x pocket and sticking to the clot
    const hy = clamp(p.hyper);
    _c1.set('#fff0b0');
    for (let i = 0; i < this.NP; i++) {
      if (hash(i + 41) > hy) continue;
      this.pu[i] = (this.pu[i] + dt * 0.18) % 1; const u = this.pu[i], tgt = this.cur[i % this.KP];
      P.set(lerp(-0.3, tgt.x, smooth(u)), lerp(-3, tgt.y, smooth(u)) + 0.3 * Math.sin(i), lerp(0.2 * Math.sin(i * 3), tgt.z, u)).add(this._w.set(Math.sin(i * 7) * 0.4 * u, Math.cos(i * 5) * 0.3 * u, Math.sin(i * 11) * 0.3 * u));
      this.pts.setPos(n, P); this.pts.setColor(n, _c1); this.pts.alpha[n] = 0.95 * (0.5 + 0.5 * Math.sin(t * 6 + i)); this.pts.size[n] = 0.18; n++;
    }
    // red cells trapped in the clot (a "red" venous clot)
    _c1.set('#ff3040');
    for (let i = 0; i < this.NT; i++) {
      const b = this.blobs[this.tK[i]]; if (!b.visible) continue;
      P.set(this.tOff[i * 3], this.tOff[i * 3 + 1], this.tOff[i * 3 + 2]).multiplyScalar(b.scale.x * 1.3).add(b.position);
      this.pts.setPos(n, P); this.pts.setColor(n, _c1); this.pts.alpha[n] = 0.75; this.pts.size[n] = 0.16; n++;
    }
    this.pts.commit(n);
    // wall injury
    const ij = clamp(p.injury);
    for (let i = 0; i < 26; i++) { this.inj.setPos(i, this.injP[i]); this.inj.alpha[i] = ij * (0.45 + 0.35 * Math.sin(t * 3 + i)); this.inj.size[i] = 0.4 + 0.25 * hash(i); }
    this.inj.commit(ij > 0.01 ? 26 : 0);
  }
}
registerActor('peVein', (c, x) => new PeVein(c, x));

/* ============================================================ peLysis */
class PeLysis extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { flow: 1, clot: 1, grow: 0, hep: 0, tpa: 0, plasmin: 0, lyse: 0 });
    const r = rng(cfg.seed || 73);
    const R = this.R = 2.2, X0 = this.X0 = -13, X1 = this.X1 = 13, CL = this.CL = 2.7;   // clot core spans x = -CL..CL
    // artery wall: lathe along y, turned to lie along x
    const prof = []; for (let i = 0; i <= 60; i++) { const x = lerp(X0, X1, i / 60); prof.push(new THREE.Vector2(R * (1 + 0.03 * Math.sin(x * 0.7)), x)); }
    const wall = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), ghost('#1c0c44', '#a68cff', 0.95, 1.7, 0.14)); wall.rotation.z = -Math.PI / 2; this.group.add(wall);
    // clot core: blobs filling the lumen
    this.clotMat = clotMaterial(31);
    this.K = 26; this.blobs = []; this.bh = []; this.bthr = new Float32Array(this.K);
    for (let i = 0; i < this.K; i++) {
      // size first, then a radius that keeps the blob (amp 0.16 + 3% pulse) inside the wall (R − 3% wobble)
      const s = 0.9 + 0.35 * r(), x = lerp(-CL + 0.5, CL - 0.5, r()), a = r() * TAU, lim = Math.max(0.01, R - 0.2 - 1.2 * s), rr = Math.sqrt(r()) * lim;
      const m = new THREE.Mesh(ellipsoid(1, 0.9, 0.95, 40 + i, 0.16, 28), this.clotMat); this.group.add(m); this.blobs.push(m);
      this.bh.push({ P: new THREE.Vector3(x, Math.cos(a) * rr, Math.sin(a) * rr), s });
      this.bthr[i] = 0.15 + 0.35 * (rr / lim) + 0.35 * r() * 0.6;   // outer blobs dissolve first
    }
    // growth at the upstream face: extra blobs that appear with grow
    this.KG = 8; this.gb = []; this.gh = [];
    for (let i = 0; i < this.KG; i++) {
      const m = new THREE.Mesh(ellipsoid(1, 0.9, 0.9, 70 + i, 0.18, 18), this.clotMat); this.group.add(m); this.gb.push(m);
      const a = r() * TAU, rr = Math.sqrt(r()) * (R - 1.2);
      this.gh.push({ P: new THREE.Vector3(-CL - 0.3 - r() * 1.6, Math.cos(a) * rr, Math.sin(a) * rr), s: 0.55 + 0.25 * r(), k: i / this.KG });
    }
    // fibrin mesh + plasminogen (bound to fibrin)
    this.NF = 150; this.fA = []; this.fB = []; this.fthr = new Float32Array(this.NF); this.fGrow = new Uint8Array(this.NF);
    const inClot = (out, grow) => { const a = r() * TAU, rr = Math.sqrt(r()) * (R - 0.35); return out.set(grow ? -CL - 0.2 - r() * 1.9 : lerp(-CL, CL, r()), Math.cos(a) * rr, Math.sin(a) * rr); };
    for (let i = 0; i < this.NF; i++) {
      const g = i >= 120 ? 1 : 0; this.fGrow[i] = g;
      const A = inClot(new THREE.Vector3(), g), B = A.clone().add(new THREE.Vector3((r() - 0.5) * 2.2, (r() - 0.5) * 2.2, (r() - 0.5) * 2.2));
      const lim = (v) => { const q = Math.hypot(v.y, v.z); if (q > R - 0.3) { v.y *= (R - 0.3) / q; v.z *= (R - 0.3) / q; } };
      lim(B); this.fA.push(A); this.fB.push(B); this.fthr[i] = r();
    }
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.NF * 6), 3));
    fg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.NF * 6), 3));
    this.fibMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending });
    this.fibL = new THREE.LineSegments(fg, this.fibMat); this.fibL.frustumCulled = false; this.fibL.renderOrder = 3; this.group.add(this.fibL);
    // particles: blood | trapped red cells | plasminogen/plasmin | heparin | alteplase
    this.NB = 320; this.NT = 90; this.NPg = 80; this.NH = 110; this.NA = 90;
    this.pts = new GlowPoints(this.NB + this.NT + this.NPg + this.NH + this.NA, ctx, { size: 0.26 }); this.group.add(this.pts.points);
    const lumen = (out) => { const a = r() * TAU, rr = Math.sqrt(r()) * (R - 0.4); return out.set(0, Math.cos(a) * rr, Math.sin(a) * rr); };
    this.bu = new Float32Array(this.NB); this.bo = []; for (let i = 0; i < this.NB; i++) { this.bu[i] = r(); this.bo.push(lumen(new THREE.Vector3())); }
    this.tP = []; this.tx = new Float32Array(this.NT).fill(0); for (let i = 0; i < this.NT; i++) { const v = lumen(new THREE.Vector3()); v.x = lerp(-CL + 0.3, CL - 0.3, r()); v.multiply(new THREE.Vector3(1, 0.85, 0.85)); this.tP.push(v); }
    this.pgF = new Uint16Array(this.NPg); this.pgT = new Float32Array(this.NPg); for (let i = 0; i < this.NPg; i++) { this.pgF[i] = Math.floor(r() * 120); this.pgT[i] = 0.25 + 0.55 * r(); }
    this.hu = new Float32Array(this.NH); this.ho = []; for (let i = 0; i < this.NH; i++) { this.hu[i] = r(); this.ho.push(lumen(new THREE.Vector3())); }
    this.au = new Float32Array(this.NA); this.ao = []; for (let i = 0; i < this.NA; i++) { this.au[i] = r(); this.ao.push(lumen(new THREE.Vector3())); }
    this._v = new THREE.Vector3(); this._w = new THREE.Vector3();
    this.anchors.center = new THREE.Vector3(0, 0, 0);
    this.anchors.clot = new THREE.Vector3(0.4, R - 0.2, 1.0);
    this.anchors.front = () => this._v.set(this.front() - 0.2, 1.2, 1.4);
    this.anchors.fibrin = new THREE.Vector3(1.2, 0.6, 1.7);
    this.anchors.plasmin = new THREE.Vector3(-0.8, -1.2, 1.7);
    this.anchors.hep = () => this._v.set(this.front() - 0.5, -1.2, 1.2);   // on the heparin layer (front − 0.35…0.6)
    this.anchors.down = new THREE.Vector3(8, 0.6, 1.2);
    this.anchors.up = new THREE.Vector3(-8, 0.6, 1.2);
  }
  front() { return -this.CL - 2.1 * smooth(clamp(this.p.grow)) * (1 - smooth(clamp(this.p.lyse) * 1.4)); }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._v, R = this.R, CL = this.CL;
    const cl = clamp(p.clot), gr = smooth(clamp(p.grow)), ly = clamp(p.lyse), hep = clamp(p.hep), tpa = clamp(p.tpa), pl = clamp(p.plasmin);
    // clot blobs: outer ones dissolve first; whole clot fades at the end
    for (let i = 0; i < this.K; i++) {
      const b = this.bh[i], k = 1 - smooth((ly * 1.25 - this.bthr[i] * 0.8) / 0.35);
      const s = b.s * cl * Math.max(0, k) * (1 + 0.03 * Math.sin(t * 1.5 + i));
      const m = this.blobs[i]; m.position.copy(b.P); m.scale.set(s, s * 0.95, s); m.rotation.set(i, i * 0.6, 0); m.visible = s > 0.03;
    }
    for (let i = 0; i < this.KG; i++) {
      const g = this.gh[i], k = clamp(gr * 1.3 - g.k) * (1 - smooth(ly * 1.6)), s = g.s * cl * smooth(k);
      const m = this.gb[i]; m.position.copy(g.P); m.scale.setScalar(Math.max(0.001, s)); m.visible = s > 0.03;
    }
    this.clotMat.opacity = 1 - 0.5 * smooth((ly - 0.7) / 0.3);
    // fibrin: grows at the face, cut by plasmin (strands vanish as lyse passes their threshold); flash yellow-white when cut
    const fp = this.fibL.geometry.attributes.position, fc = this.fibL.geometry.attributes.color;
    for (let i = 0; i < this.NF; i++) {
      const A = this.fA[i], B = this.fB[i], g = this.fGrow[i];
      const vis = cl * (g ? smooth(gr * 1.4 - this.fthr[i] * 0.4) * (1 - smooth(ly * 1.8)) : 1);
      const cut = ly * 1.15 - this.fthr[i];
      const keep = vis * (cut > 0 ? 0 : 1);
      // a cut strand snaps: both halves retract
      const mid = this._w.copy(A).add(B).multiplyScalar(0.5);
      const ret = cut > 0 ? 1 : 0;
      fp.setXYZ(i * 2, A.x, A.y, A.z);
      fp.setXYZ(i * 2 + 1, ret ? mid.x : B.x, ret ? mid.y : B.y, ret ? mid.z : B.z);
      const flash = cut > 0 ? Math.max(0, 1 - cut * 8) : 0;
      _c1.set('#ffe2a8').multiplyScalar(keep * (0.8 + 0.2 * Math.sin(t * 2 + i)));
      if (flash > 0) _c1.setRGB(flash, flash * 0.95, flash * 0.6);
      fc.setXYZ(i * 2, _c1.r, _c1.g, _c1.b); fc.setXYZ(i * 2 + 1, _c1.r, _c1.g, _c1.b);
    }
    fp.needsUpdate = true; fc.needsUpdate = true;
    let n = 0;
    // blood: piles up before the clot, flows again as it dissolves
    const front = this.front(), back = CL, block = cl * (1 - smooth((ly - 0.45) / 0.45));
    const sp = 0.06 * clamp(p.flow);
    _c1.set('#8a7cff');
    for (let i = 0; i < this.NB; i++) {
      let u = this.bu[i], x = lerp(this.X0, this.X1, u);
      const slow = 1 - 0.85 * block * smooth((x - (front - 4)) / 3.5);
      u += dt * sp * slow * (0.8 + 0.4 * hash(i)); x = lerp(this.X0, this.X1, u);
      const pass = hash(i + 17) > block * 1.05;   // share of cells that get through
      if (!pass && x > front - 0.3 && x < back + 0.5) { u = 0; x = this.X0; }
      if (u > 1) { u -= 1; x = lerp(this.X0, this.X1, u); }
      this.bu[i] = u;
      const o = this.bo[i];
      if (block > 0.05 && x > front - 0.3 && x < back + 0.3) { const q = Math.hypot(o.y, o.z) || 1, rr = R - 0.45; P.set(x, o.y / q * rr, o.z / q * rr); }   // squeezes past along the wall
      else P.set(x, o.y, o.z);
      this.pts.setPos(n, P); this.pts.setColor(n, _c1); this.pts.alpha[n] = 0.85 * smooth(u / 0.04) * (1 - smooth((u - 0.95) / 0.05)) * (x > back + 0.5 ? 1 - 0.85 * block : 1); this.pts.size[n] = 0.26; n++;   // little blood beyond a blocking clot
    }
    // trapped red cells: released downstream as the clot dissolves
    _c1.set('#ff3a48');
    for (let i = 0; i < this.NT; i++) {
      const thr = hash(i + 23) * 0.8 + 0.1; if (cl < 0.05) continue;
      if (ly > thr) this.tx[i] += dt * 2.4 * clamp(p.flow); else this.tx[i] = 0;
      const v = this.tP[i]; P.set(v.x + this.tx[i], v.y, v.z);
      if (P.x > this.X1 - 0.5) continue;
      this.pts.setPos(n, P); this.pts.setColor(n, _c1); this.pts.alpha[n] = 0.85 * cl; this.pts.size[n] = 0.22; n++;
    }
    // plasminogen bound on fibrin → plasmin (green, bright, pulsing)
    for (let i = 0; i < this.NPg; i++) {
      const f = this.pgF[i]; if (ly * 1.15 - this.fthr[f] > 0.05 || cl < 0.05) continue;
      P.copy(this.fA[f]).lerp(this.fB[f], this.pgT[i]);
      const on = hash(i + 61) < pl;
      if (on) { _c1.set('#7dffb0'); this.pts.size[n] = 0.42 + 0.12 * Math.sin(t * 7 + i); this.pts.alpha[n] = 1; }
      else { _c1.set('#b07cff'); this.pts.size[n] = 0.26; this.pts.alpha[n] = 0.85; }
      this.pts.setPos(n, P); this.pts.setColor(n, _c1); n++;
    }
    // heparin: flows in, coats the upstream face (antithrombin shield)
    _c1.set('#5ad0ff');
    for (let i = 0; i < this.NH; i++) {
      if (hash(i + 71) > hep) continue;
      const coat = i % 2 === 0 && block > 0.3;
      if (coat) {
        const o = this.ho[i], a = t * 0.6 + i;
        P.set(front - 0.35 - 0.25 * Math.abs(Math.sin(a)), o.y, o.z);
      } else {
        this.hu[i] = (this.hu[i] + dt * 0.05) % 1; const x = lerp(this.X0, this.X1, this.hu[i]);
        if (block > 0.3 && x > front - 0.5 && x < back) { this.hu[i] = 0; continue; }
        P.set(x, this.ho[i].y, this.ho[i].z);
      }
      this.pts.setPos(n, P); this.pts.setColor(n, _c1); this.pts.alpha[n] = 0.9; this.pts.size[n] = 0.24; n++;
    }
    // alteplase: rides in and binds to the fibrin inside the clot
    _c1.set('#ffd166');
    for (let i = 0; i < this.NA; i++) {
      if (hash(i + 83) > tpa) continue;
      this.au[i] = (this.au[i] + dt * 0.11) % 1; const u = this.au[i];
      if (u < 0.55) { const x = lerp(this.X0, front - 0.2, u / 0.55); P.set(x, this.ao[i].y, this.ao[i].z); }
      else {
        const f = this.pgF[i % this.NPg], q = smooth((u - 0.55) / 0.2);
        this._w.copy(this.fA[f]).lerp(this.fB[f], 0.5).add(P.set(Math.sin(t * 3 + i) * 0.2, Math.cos(t * 2.4 + i) * 0.2, Math.sin(t * 2 + i * 0.7) * 0.2));
        P.set(lerp(front - 0.2, this._w.x, q), lerp(this.ao[i].y, this._w.y, q), lerp(this.ao[i].z, this._w.z, q));
      }
      this.pts.setPos(n, P); this.pts.setColor(n, _c1); this.pts.alpha[n] = 0.95; this.pts.size[n] = 0.3; n++;
    }
    this.pts.commit(n);
  }
}
registerActor('peLysis', (c, x) => new PeLysis(c, x));
