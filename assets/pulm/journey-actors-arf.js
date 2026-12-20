/*!
 * Acute respiratory failure actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/pulm/journey-actors-arf.js';   // also loads journey-actors-pulm.js (ardsAlv, airway, proneLungs)
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   arfAlv     the ARDS alveolus cluster (ardsAlv: every ardsAlv param and anchor still works) plus the CO₂ side of gas exchange:
 *              CO₂ (lime dots) crosses from the capillary blood into the sacs and is breathed out down the duct.
 *              params: co2 (0..1 CO₂ crossing out of the blood), vent (0..1 alveolar ventilation: how fast CO₂ leaves the sacs;
 *              low = it lingers and piles up), retain (0..1 CO₂ dots riding in the capillary blood = high PaCO₂),
 *              exudate (0..1 tints the alveolar fluid from protein-rich yellow to creamy pneumonia exudate)
 *              extra anchors: co2 (inside a sac), duct (the airway out), blood (a capillary carrying CO₂)
 *   arfChest   coronal chest cut-away with head and neck: ribs, two lungs, trachea, heart, diaphragm, belly, neck muscles,
 *              brain glow, and the respiratory-support devices.
 *              params: breath (0..1 breathing on), rate (breaths/min), vt (0..1 breath size), o2 (0..1 inspired O₂ dots),
 *              co2out (0..1 CO₂ breathed out), co2 (0..1 CO₂ haze held in the lungs), fatigue (0..1 tired diaphragm: dull,
 *              trembling, small excursion), para (0..1 paradoxical breathing: the belly sinks in on inspiration),
 *              access (0..1 neck accessory muscles working), consol (0..1 right lower lobe consolidation), alert (0..1 brain
 *              glow: 1 alert, 0 obtunded), hfnc (0..1 high-flow nasal cannula + jet), flow (0..1 HFNC flow), mask (0..1 BiPAP
 *              mask), ipap (0..1 inspiratory pressure push through the mask), ett (0..1 endotracheal tube insertion),
 *              etco2 (0..1 waveform capnography panel), hr (heart rate for the heart pulse)
 *              anchors: center, head, brain, nose, mouth, neck, trachea, lungR, lungL, consol, diaphragm, belly, heart,
 *              mask, prongs, tube, cuff, capno
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';
import { ArdsAlv, breathWave } from './journey-actors-pulm.js';

const { BaseActor, registerActor } = Journey;
const { CurveTable, GlowPoints, rng, canvasTex, randDir, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const CO2_COL = '#8dff1a';   // saturated lime: must read against the pink sacs and through the bloom
const crv = (pts) => new THREE.CatmullRomCurve3(pts.map(V3), false, 'centripetal');

/* ============================================================ arfAlv */
class ArfAlv extends ArdsAlv {
  constructor(cfg, ctx) {
    super(cfg, ctx);
    Object.assign(this.defaults, { co2: 1, vent: 1, retain: 0, exudate: 0 });
    for (const k of ['co2', 'vent', 'retain', 'exudate']) if (this.p[k] == null) this.p[k] = this.defaults[k];
    const r = this.r2 = rng(311);
    // CO₂ dots: 0 crossing (capillary → sac), 1 lingering in the sac, 2 leaving (sac → duct mouth → down the duct)
    this.nC = 600; this.cg = new GlowPoints(this.nC, ctx, { color: CO2_COL, size: 0.38, boost: 1.5 });
    this.cP = []; this.cV = []; this.cA = []; this.cS = new Uint8Array(this.nC); this.cL = new Float32Array(this.nC).fill(-1);
    this.cK = new Uint8Array(this.nC); this.cT = new Float32Array(this.nC); this.cN = 0; this.cAcc = 0;
    for (let i = 0; i < this.nC; i++) { this.cP.push(new THREE.Vector3()); this.cV.push(new THREE.Vector3()); this.cA.push(new THREE.Vector3()); }
    this.duct = crv([[0, -2.2, 0], [0.3, -6, 0.5], [0.4, -9.5, 0.8]]);
    // CO₂ riding in the capillary blood
    this.nB = 220; this.cb = new GlowPoints(this.nB, ctx, { color: CO2_COL, size: 0.3, boost: 1.5 });
    this.bC = new Uint16Array(this.nB); this.bU = new Float32Array(this.nB); this.bS = new Float32Array(this.nB);
    for (let i = 0; i < this.nB; i++) { this.bC[i] = Math.floor(r() * this.capCurves.length); this.bU[i] = r(); this.bS[i] = 0.7 + r() * 0.6; }
    this.cg.points.renderOrder = 5; this.cb.points.renderOrder = 5;   // draw after the transparent sacs and capillaries
    this.group.add(this.cg.points, this.cb.points);
    this._q = new THREE.Vector3();
    this.anchors.co2 = () => this._q.set(-0.4, 0.6, 1.2).add(this.S[2].c);
    this.anchors.duct = () => this.duct.getPointAt(0.45, this._q);
    this.anchors.blood = () => this.capCurves[9].getPointAt(0.5, this._q);
    // shunt label: a capillary around a flooded or collapsed sac (the dark, unoxygenated blood), not an open one
    this.anchors.shunt = () => {
      for (let ci = 0; ci < this.capCurves.length; ci++) { const sc = this.sacs[this.capSac[ci]]; if (sc.open < 0.4 || (sc.fluid.visible && sc.lev > 0.1)) return this.capCurves[ci].getPointAt(0.5, this._q); }
      return this.capCurves[2].getPointAt(0.5, this._q);
    };
    this._lime = new THREE.Color(CO2_COL);
    this._exA = new THREE.Color('#e9c25a'); this._exB = new THREE.Color('#e6dc9a');
    this._exEA = new THREE.Color('#7a4a08'); this._exEB = new THREE.Color('#6a6420');
  }
  update(dt, ctx) {
    super.update(dt, ctx);
    const p = this.p, t = ctx.time, S = this.S, n = this.n, r = this.r2;
    const vent = clamp(p.vent), ex = clamp(p.exudate);
    // pneumonia exudate tint
    this.sacs.forEach((s) => {
      s.fluid.material.color.copy(this._exA).lerp(this._exB, ex);
      s.fluid.material.emissive.copy(this._exEA).lerp(this._exEB, ex);
    });
    // retained CO₂: sacs and capillary blood tint toward lime so hypoventilation reads at a glance
    const ret = clamp(p.retain);
    if (ret > 0.01) {
      this.sacs.forEach((s) => { s.mem.emissive.lerp(this._lime, ret * 0.3); });
      this.capMat.emissive.lerp(this._lime, ret * 0.5); this.capMat.emissiveIntensity += 0.2 * ret;
    }
    // spawn CO₂ at the capillary wall of sacs that are open and not drowned
    if (p.co2 > 0.01 && dt > 0) {
      this.cAcc += dt * 55 * p.co2;
      while (this.cAcc >= 1) {
        this.cAcc -= 1;
        const ci = Math.floor(r() * this.capCurves.length), k = this.capSac[ci], s = this.sacs[k];
        if (s.open < 0.4 || (s.fluid.visible && s.lev > 0.1)) continue;
        const i = this.cN; this.cN = (this.cN + 1) % this.nC;
        this.capCurves[ci].getPointAt(r(), this.cP[i]);
        const nrm = this._w.copy(this.cP[i]).sub(S[k].c).normalize();
        this.cV[i].copy(nrm).multiplyScalar(-(0.9 + 0.6 * r()) * S[k].r * 0.5);
        this.cK[i] = k; this.cS[i] = 0; this.cL[i] = 0; this.cT[i] = 0.7 + r() * 0.4;
      }
    }
    let nc = 0;
    for (let i = 0; i < this.nC; i++) {
      if (this.cL[i] < 0) continue; this.cL[i] += dt; const k = this.cK[i], s = this.sacs[k], P = this.cP[i];
      let a = 0.95;
      if (this.cS[i] === 0) {
        P.addScaledVector(this.cV[i], dt); a *= Math.min(1, this.cL[i] / 0.25);
        if (this.cL[i] > this.cT[i]) { this.cS[i] = 1; this.cL[i] = 0; randDir(r, this.cV[i]).multiplyScalar(0.25); }
      } else if (this.cS[i] === 1) {
        // drift inside the sac; leave with a probability set by ventilation; very slow ventilation = they pile up
        this.cV[i].addScaledVector(randDir(r, this._q), dt * 0.8).multiplyScalar(1 - dt * 0.6);
        P.addScaledVector(this.cV[i], dt);
        const d = this._w.copy(P).sub(S[k].c), R = S[k].r * s.size * 0.75;
        if (d.length() > R) P.copy(S[k].c).addScaledVector(d.normalize(), R);
        if (r() < dt * (0.15 + 2.2 * vent * vent)) { this.cS[i] = 2; this.cL[i] = 0; this.cA[i].copy(P); }
        if (this.cL[i] > 22) { this.cL[i] = -1; continue; }
      } else {
        // out: to the duct mouth, then down the duct
        const L = this.cL[i], sp = 0.6 + 1.4 * vent, f1 = clamp(L * sp / 1.1);
        if (f1 < 1) { P.lerpVectors(this.cA[i], this._q.set(0, -1.6, 0), smooth(f1)); }
        else {
          const u = clamp((L - 1.1 / sp) * sp * 0.45);
          this.duct.getPointAt(u, P); P.x += 0.35 * Math.sin(i * 1.7); P.z += 0.35 * Math.cos(i * 2.3);
          if (u >= 1) { this.cL[i] = -1; continue; }
          a *= 1 - smooth((u - 0.7) / 0.3);
        }
      }
      this.cg.setPos(nc, P); this.cg.alpha[nc] = a; this.cg.size[nc] = 0.34 + 0.1 * hash(i + 17); nc++;
    }
    this.cg.commit(nc);
    // CO₂ in the blood (high PaCO₂)
    let nb = 0; const sp = 0.22 * p.flow;
    if (ret > 0.01) for (let i = 0; i < this.nB; i++) {
      this.bU[i] += dt * sp * this.bS[i]; if (this.bU[i] > 1) { this.bU[i] -= 1; this.bC[i] = Math.floor(r() * this.capCurves.length); }
      if (hash(i + 71) > ret) continue;
      const pts = this.capPts[this.bC[i]], f = this.bU[i] * 40, j = Math.min(39, f | 0);
      this._v.lerpVectors(pts[j], pts[j + 1], f - j); this._v.x += 0.06 * Math.sin(t * 3 + i);
      this.cb.setPos(nb, this._v); this.cb.alpha[nb] = 0.85 * Math.min(1, this.bU[i] * 8) * Math.min(1, (1 - this.bU[i]) * 8); this.cb.size[nb] = 0.28 + 0.06 * hash(i); nb++;
    }
    this.cb.commit(nb);
    void n;
  }
}
registerActor('arfAlv', (c, x) => new ArfAlv(c, x));

/* ============================================================ arfChest */
function lungGeo(side) {
  // side -1 = patient's right (viewer's left in this front view), +1 = left. Apex up (+y), medial face toward x = 0.
  const g = new THREE.SphereGeometry(1, 48, 32), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const taper = 1 - 0.55 * smooth((y - 0.1) / 0.9);
    let xx = x * 2.05 * taper, zz = z * 1.9 * taper, yy = y * 3.0;
    if (x * side < 0) xx *= 0.55;                                     // flat medial face
    if (y < -0.55) yy += 0.9 * (1 - Math.abs(x)) * smooth((-0.55 - y) / 0.45);   // base sits concave on the dome
    if (side > 0 && x < 0 && y > -0.7 && y < 0.2) xx *= 0.7;          // cardiac notch (left lung)
    p.setXYZ(i, xx, yy, zz);
  }
  g.computeVertexNormals();
  return g;
}
function mottle(seed) {
  return canvasTex(128, (g, S) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, S, S); const r = rng(seed);
    for (let i = 0; i < 70; i++) {
      const x = r() * S, y = r() * S, rad = (0.05 + r() * 0.14) * S, a = 0.35 + r() * 0.55;
      for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
        gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y + dy, rad, 0, TAU); g.fill();
      }
    }
  });
}
const ghostMat = (color, emissive, opacity, ei = 0.6) => new THREE.MeshPhysicalMaterial({ color, emissive, emissiveIntensity: ei, roughness: 0.35, clearcoat: 0.6, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, sheen: 0.6, sheenColor: new THREE.Color('#ffffff') });

class ArfChest extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { breath: 1, rate: 14, vt: 0.5, o2: 1, co2out: 1, co2: 0, fatigue: 0, para: 0, access: 0, consol: 0, alert: 1, hfnc: 0, flow: 1, mask: 0, ipap: 0, ett: 0, etco2: 0, hr: 80 });
    const r = this.r = rng(cfg.seed || 29);
    // ---- body shell (very faint), ribs, spine
    const skin = new THREE.Mesh(new THREE.CapsuleGeometry(4.6, 8.6, 8, 32), ghostMat('#f2c9b8', '#3a1a14', 0.06, 0.4));
    skin.scale.set(1, 1, 0.62); skin.position.set(0, -0.6, -0.2); this.group.add(skin);
    const bone = new THREE.MeshPhysicalMaterial({ color: '#efe2cc', roughness: 0.6, emissive: '#2a2418', transparent: true, opacity: 0.2, depthWrite: false });
    this.ribs = new THREE.Group(); this.group.add(this.ribs);
    const A = [3.0, 3.8, 4.3, 4.6, 4.75, 4.7, 4.5];
    for (let k = 0; k < A.length; k++) {
      const y = 5.4 - k * 1.05, a = A[k], b = 2.7;
      for (const side of [-1, 1]) {
        const pts = []; for (let i = 0; i <= 14; i++) { const ph = lerp(0.12, Math.PI - 0.5, i / 14); pts.push(new THREE.Vector3(side * a * Math.sin(ph), y - 0.9 * (1 - Math.cos(ph)) / 2, -b * Math.cos(ph) * 0.92)); }
        this.ribs.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.13, 7, false), bone));
      }
    }
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 13, 12), bone); spine.position.set(0, 0.5, -2.6); this.group.add(spine);
    const stern = new THREE.Mesh(new THREE.BoxGeometry(0.7, 4.4, 0.25), bone); stern.position.set(0, 3.6, 2.35); this.group.add(stern);
    // ---- lungs
    this.lungMats = []; this.lungs = [];
    for (const side of [-1, 1]) {
      const m = ghostMat('#f4a6b6', '#6a1c30', 0.34, 0.7);
      const L = new THREE.Mesh(lungGeo(side), m); L.position.set(side * 2.45, 2.2, 0); L.renderOrder = 1;
      this.group.add(L); this.lungs.push(L); this.lungMats.push(m);
    }
    // consolidation (right lower lobe = viewer's left)
    const cm = new THREE.MeshPhysicalMaterial({ color: '#efe08a', emissive: '#8a7a18', emissiveIntensity: 0.9, roughness: 0.5, transparent: true, opacity: 0, depthWrite: false, alphaMap: mottle(5) });
    this.consolM = cm; this.consolMesh = new THREE.Mesh(new THREE.SphereGeometry(1.35, 28, 20), cm);
    this.consolMesh.scale.set(1.05, 0.95, 0.9); this.consolMesh.position.set(-2.9, 0.75, 0.3); this.consolMesh.renderOrder = 1;   // same as the lungs: sorted by depth, not always on top this.group.add(this.consolMesh);
    // ---- airway: trachea + main bronchi
    const tr = ghostMat('#f0b8c4', '#5a2030', 0.5, 0.8);
    this.trachC = crv([[0, 8.3, 0.35], [0, 6.6, 0.25], [0, 4.6, 0.1], [0, 3.6, 0]]);
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(this.trachC, 30, 0.34, 16, false), tr));
    for (const side of [-1, 1]) this.group.add(new THREE.Mesh(new THREE.TubeGeometry(crv([[0, 3.65, 0], [side * 0.9, 3.0, 0], [side * 1.9, 2.2, 0]]), 16, 0.24, 12, false), tr));
    // ---- heart
    this.heartM = new THREE.MeshPhysicalMaterial({ color: '#b01a2a', emissive: '#ff2a30', emissiveIntensity: 0.25, roughness: 0.4, clearcoat: 0.8, transparent: true, opacity: 0.45, depthWrite: false });
    this.heart = new THREE.Mesh(new THREE.SphereGeometry(0.95, 28, 20), this.heartM); this.heart.scale.set(1.1, 1.25, 0.9); this.heart.rotation.z = 0.55; this.heart.position.set(0.9, 0.3, 0.9); this.group.add(this.heart);
    // ---- diaphragm dome + belly wall
    this.diaM = new THREE.MeshPhysicalMaterial({ color: '#c8323e', emissive: '#7a1018', emissiveIntensity: 0.6, roughness: 0.45, clearcoat: 0.4, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
    this.dia = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 18, 0, TAU, 0, Math.PI / 2), this.diaM); this.dia.scale.set(4.6, 1.7, 2.6); this.diaY = -2.0; this.dia.position.set(0, this.diaY, 0); this.group.add(this.dia);
    this.bellyM = ghostMat('#f2c0a8', '#5a2a1a', 0.2, 0.5);
    this.belly = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), this.bellyM); this.belly.scale.set(3.6, 2.4, 1.0); this.belly.position.set(0, -4.4, 1.6); this.group.add(this.belly);
    // ---- neck + accessory muscles (sternocleidomastoid)
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.25, 2.6, 24, 1, true), ghostMat('#f2c9b8', '#3a1a14', 0.08, 0.4)); neck.position.set(0, 7.5, 0); this.group.add(neck);
    this.scmM = new THREE.MeshPhysicalMaterial({ color: '#c04050', emissive: '#ff3040', emissiveIntensity: 0.1, roughness: 0.5, transparent: true, opacity: 0.55, depthWrite: false });
    this.scm = [];
    for (const side of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.TubeGeometry(crv([[side * 1.05, 8.9, -0.5], [side * 0.85, 7.6, 0.4], [side * 0.45, 6.3, 1.4]]), 20, 0.2, 10, false), this.scmM);
      this.group.add(m); this.scm.push(m);
    }
    // ---- head + brain
    const head = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), ghostMat('#f2c9b8', '#3a1a14', 0.14, 0.5)); head.scale.set(1.45, 1.85, 1.6); head.position.set(0, 9.9, 0); this.group.add(head);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.7, 14), ghostMat('#f2c9b8', '#3a1a14', 0.3, 0.5)); nose.rotation.x = Math.PI / 2 + 0.25; nose.position.set(0, 9.85, 1.62); this.group.add(nose);
    this.brainM = new THREE.MeshPhysicalMaterial({ color: '#ffd0e0', emissive: '#6fd3ff', emissiveIntensity: 0.8, roughness: 0.5, transparent: true, opacity: 0.55, depthWrite: false, bumpMap: mottle(9), bumpScale: 3 });
    this.brain = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), this.brainM); this.brain.scale.set(1.15, 0.95, 1.25); this.brain.position.set(0, 10.55, -0.15); this.group.add(this.brain);
    // ---- devices: BiPAP mask (+ hose + strap)
    this.dev = new THREE.Group(); this.group.add(this.dev);
    const maskG = new THREE.LatheGeometry([[0.18, 0], [0.55, 0.12], [0.92, 0.42], [1.12, 0.8], [1.2, 1.15]].map((a) => new THREE.Vector2(a[0], a[1])), 36);
    this.maskM = new THREE.MeshPhysicalMaterial({ color: '#dff4ff', emissive: '#5ab8ff', emissiveIntensity: 0.3, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    this.maskG = new THREE.Group(); this.dev.add(this.maskG);
    const mask = new THREE.Mesh(maskG, this.maskM); mask.rotation.x = -Math.PI / 2; mask.scale.set(1, 1, 1.18); this.maskG.add(mask);
    const strap = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.07, 8, 40), this.maskM); strap.position.set(0, 0.3, -1.6); strap.scale.set(0.95, 0.75, 1); strap.rotation.x = 0.15; this.maskG.add(strap);
    this.maskBase = new THREE.Vector3(0, 9.45, 2.95); this.maskG.position.copy(this.maskBase);
    this.hoseM = new THREE.MeshPhysicalMaterial({ color: '#cfe6f5', emissive: '#3a6a8a', emissiveIntensity: 0.4, roughness: 0.3, transparent: true, opacity: 0, depthWrite: false });
    this.hoseC = crv([[0, 9.45, 3.0], [0.9, 8.7, 3.7], [2.6, 7.4, 4.1], [4.4, 6.2, 4.0]]);
    this.hose = new THREE.Mesh(new THREE.TubeGeometry(this.hoseC, 40, 0.26, 12, false), this.hoseM); this.dev.add(this.hose);
    // ---- HFNC: prongs + wide-bore tubing over the ears
    this.hfM = new THREE.MeshPhysicalMaterial({ color: '#e8f7ff', emissive: '#7fd8ff', emissiveIntensity: 0.15, roughness: 0.25, transparent: true, opacity: 0, depthWrite: false });
    this.hfG = new THREE.Group(); this.dev.add(this.hfG);
    this.hfG.add(new THREE.Mesh(new THREE.TubeGeometry(crv([[-0.55, 9.5, 1.72], [0, 9.47, 1.85], [0.55, 9.5, 1.72]]), 12, 0.07, 8, false), this.hfM));
    for (const side of [-1, 1]) {
      this.hfG.add(new THREE.Mesh(new THREE.TubeGeometry(crv([[side * 0.14, 9.48, 1.8], [side * 0.13, 9.62, 1.66]]), 4, 0.05, 6, false), this.hfM));
      this.hfG.add(new THREE.Mesh(new THREE.TubeGeometry(crv([[side * 0.55, 9.5, 1.72], [side * 1.35, 9.6, 1.05], [side * 1.6, 9.95, -0.1], [side * 1.45, 8.6, -0.55], [side * 0.35, 7.3, 0.9], [0.2, 6.4, 2.4]]), 40, 0.1, 8, false), this.hfM));
    }
    this.hfG.add(new THREE.Mesh(new THREE.TubeGeometry(crv([[0.2, 6.4, 2.4], [0.9, 5.2, 3.4], [2.4, 4.4, 3.9], [4.2, 3.8, 3.9]]), 30, 0.22, 10, false), this.hfM));
    // ---- endotracheal tube (revealed from the mouth down = insertion) + cuff + vent hose
    this.ettC = crv([[0, 9.2, 3.4], [0, 9.2, 1.9], [0, 9.0, 0.8], [0, 8.3, 0.36], [0, 6.6, 0.25], [0, 5.0, 0.12], [0, 4.25, 0.06]]);
    this.ettM = new THREE.MeshPhysicalMaterial({ color: '#f4fbff', emissive: '#9ad8ff', emissiveIntensity: 0.35, roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.85, depthWrite: false });
    this.ettGeo = new THREE.TubeGeometry(this.ettC, 80, 0.17, 10, false); this.ettMesh = new THREE.Mesh(this.ettGeo, this.ettM); this.ettMesh.renderOrder = 3; this.dev.add(this.ettMesh);
    this.ettN = this.ettGeo.index.count;
    this.cuffM = new THREE.MeshPhysicalMaterial({ color: '#cdeeff', emissive: '#5ab8ff', emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false });
    this.cuff = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 12), this.cuffM); this.cuff.scale.set(1, 1.6, 1); this.cuff.position.set(0, 4.75, 0.09); this.dev.add(this.cuff);
    this.ventM = new THREE.MeshPhysicalMaterial({ color: '#cfe6f5', emissive: '#3a6a8a', emissiveIntensity: 0.4, roughness: 0.3, transparent: true, opacity: 0, depthWrite: false });
    this.ventC = crv([[0, 9.2, 3.35], [0.6, 9.3, 4.0], [2.4, 8.6, 4.3], [4.4, 7.4, 4.1]]);
    this.vent = new THREE.Mesh(new THREE.TubeGeometry(this.ventC, 30, 0.26, 12, false), this.ventM); this.dev.add(this.vent);
    // ---- capnography panel (canvas, redrawn each frame while shown)
    this.capCv = document.createElement('canvas'); this.capCv.width = 256; this.capCv.height = 128; this.capG = this.capCv.getContext('2d');
    this.capTex = new THREE.CanvasTexture(this.capCv); this.capHist = new Float32Array(256); this.capX = 0; this.capAcc = 0;
    this.capM = new THREE.MeshBasicMaterial({ map: this.capTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    this.capno = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.4), this.capM); this.capno.position.set(1.8, 8.2, 3.8); this.dev.add(this.capno);
    // ---- air: inspired O₂ (cyan) and expired CO₂ (lime) travel mouth ↔ lung along these curves
    const way = (side) => crv([[0, 9.2, 4.4], [0, 9.2, 2.2], [0, 9.0, 0.8], [0, 8.3, 0.36], [0, 6.0, 0.2], [0, 3.7, 0], [side * 0.9, 3.0, 0], [side * 1.9, 2.2, 0]]);
    this.way = [new CurveTable(way(-1), 200), new CurveTable(way(1), 200)];
    this.wayMask = [new CurveTable(crv([[4.4, 6.2, 4.0], [2.6, 7.4, 4.1], [0.9, 8.7, 3.7], [0, 9.3, 2.6], [0, 9.0, 0.8], [0, 8.3, 0.36], [0, 6.0, 0.2], [0, 3.7, 0], [-0.9, 3.0, 0], [-1.9, 2.2, 0]]), 220),
      new CurveTable(crv([[4.4, 6.2, 4.0], [2.6, 7.4, 4.1], [0.9, 8.7, 3.7], [0, 9.3, 2.6], [0, 9.0, 0.8], [0, 8.3, 0.36], [0, 6.0, 0.2], [0, 3.7, 0], [0.9, 3.0, 0], [1.9, 2.2, 0]]), 220)];
    this.nA = 360; this.air = new GlowPoints(this.nA, ctx, { size: 0.24, boost: 1.2 });
    this.aU = new Float32Array(this.nA); this.aL = new Float32Array(this.nA).fill(-1); this.aK = new Uint8Array(this.nA); this.aS = new Uint8Array(this.nA); this.aM = new Uint8Array(this.nA);
    this.aJ = []; for (let i = 0; i < this.nA; i++) this.aJ.push(randDir(r).multiplyScalar(0.5 + r() * 1.3));
    this.aN = 0; this.aAccI = 0; this.aAccE = 0; this.prevW = 0;
    // HFNC jet into the nose
    this.nJ = 120; this.jet = new GlowPoints(this.nJ, ctx, { color: '#bff2ff', size: 0.16, boost: 1.2 }); this.jU = new Float32Array(this.nJ); this.jS = new Float32Array(this.nJ);
    for (let i = 0; i < this.nJ; i++) { this.jU[i] = r(); this.jS[i] = 0.7 + 0.6 * r(); }
    this.jetC = [crv([[-0.14, 9.48, 1.85], [-0.12, 9.66, 1.5], [-0.05, 9.7, 0.6], [0, 9.1, 0.35], [0, 8.2, 0.36]]), crv([[0.14, 9.48, 1.85], [0.12, 9.66, 1.5], [0.05, 9.7, 0.6], [0, 9.1, 0.35], [0, 8.2, 0.36]])].map((c) => new CurveTable(c, 60));
    // retained CO₂ haze inside the lungs
    this.nH = 260; this.haze = new GlowPoints(this.nH, ctx, { color: CO2_COL, size: 0.3 }); this.hP = [];
    for (let i = 0; i < this.nH; i++) { const side = i % 2 ? 1 : -1, d = randDir(r).multiplyScalar(Math.cbrt(r())); this.hP.push(new THREE.Vector3(side * 2.45 + d.x * 1.5 * (1 - 0.3 * (d.x * side < 0)), 2.0 + d.y * 2.4, d.z * 1.3)); }
    this.group.add(this.air.points, this.jet.points, this.haze.points);
    this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this._o2 = new THREE.Color('#bff2ff'); this._co2 = new THREE.Color(CO2_COL);
    // anchors
    this.anchors.center = new THREE.Vector3(0, 2.6, 0);
    this.anchors.head = new THREE.Vector3(0, 9.9, 0.6);
    this.anchors.brain = new THREE.Vector3(0.6, 11.3, 0.4);
    this.anchors.nose = new THREE.Vector3(0, 9.85, 1.9);
    this.anchors.mouth = new THREE.Vector3(0, 9.2, 1.7);
    this.anchors.neck = new THREE.Vector3(0.9, 7.4, 0.7);
    this.anchors.trachea = new THREE.Vector3(0, 5.6, 0.3);
    this.anchors.lungR = new THREE.Vector3(-2.8, 3.4, 0.6);
    this.anchors.lungL = new THREE.Vector3(2.8, 3.4, 0.6);
    this.anchors.consol = () => this._w.copy(this.consolMesh.position).add(this._v.set(-0.3, 0.2, 1.0));
    this.anchors.diaphragm = () => this._w.set(2.4, this.dia.position.y + 1.2, 1.2);
    this.anchors.belly = () => this._w.set(0, -4.2, 1.6 + this.belly.scale.z);
    this.anchors.heart = new THREE.Vector3(1.0, 0.4, 1.6);
    this.anchors.mask = () => this._w.copy(this.maskG.position).add(this._v.set(0.6, 0.4, 0.2));
    this.anchors.prongs = new THREE.Vector3(0.9, 9.3, 1.7);
    this.anchors.tube = new THREE.Vector3(0, 6.6, 0.4);
    this.anchors.cuff = new THREE.Vector3(0, 4.75, 0.3);
    this.anchors.capno = new THREE.Vector3(1.8, 8.9, 3.8);
  }
  drawCapno(dt, w, on) {
    if (!on) return;
    this.capAcc += dt * 38;   // ~6.7 s across the panel: 3–4 breaths at RR 22–30
    while (this.capAcc >= 1) { this.capAcc -= 1; this.capX = (this.capX + 1) % 256; this.capHist[this.capX] = w; }
    const g = this.capG; g.fillStyle = 'rgba(4,10,20,0.92)'; g.fillRect(0, 0, 256, 128);
    g.strokeStyle = 'rgba(255,230,120,0.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 100); g.lineTo(256, 100); g.stroke();
    g.strokeStyle = '#ffe680'; g.lineWidth = 3; g.beginPath();
    for (let k = 0; k < 256; k++) { const x = k, idx = (this.capX + 1 + k) % 256, y = 100 - 62 * this.capHist[idx]; if (k) g.lineTo(x, y); else g.moveTo(x, y); }
    g.stroke(); g.fillStyle = '#ffe680'; g.font = 'bold 20px system-ui, sans-serif'; g.fillText('ETCO\u2082', 8, 24);
    this.capTex.needsUpdate = true;
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, r = this.r;
    const fat = clamp(p.fatigue), para = clamp(p.para);
    const w = breathWave(t, p.rate) * clamp(p.breath);
    const amp = clamp(p.vt) * (1 - 0.35 * fat);
    const trem = fat * 0.035 * Math.sin(t * 37) * Math.sin(t * 11.3);
    // diaphragm: moves down on inspiration (less when tired), dull and trembling when fatigued
    const down = 1.1 * amp * w;
    this.dia.position.y = this.diaY - down + trem; this.dia.scale.y = 1.7 * (1 - 0.25 * amp * w);
    this.diaM.color.set('#c8323e').lerp(_c1.set('#6a5a74'), fat); this.diaM.emissive.set('#7a1018').lerp(_c1.set('#2a2040'), fat);
    this.diaM.emissiveIntensity = 0.6 + 0.5 * (1 - fat) * w;
    // lungs inflate with the diaphragm
    this.lungs.forEach((L, k) => {
      L.scale.set(1 + 0.06 * amp * w, 1 + 0.12 * amp * w, 1 + 0.05 * amp * w); L.position.y = 2.2 - 0.25 * down;
      const m = this.lungMats[k]; m.emissive.set('#6a1c30').lerp(_c1.set('#3e5a10'), 0.6 * clamp(p.co2)); m.emissiveIntensity = 0.7 + 0.25 * w;
    });
    this.ribs.position.y = 0.12 * amp * w + 0.18 * clamp(p.access) * w; this.ribs.scale.setScalar(1 + 0.02 * amp * w);
    // belly: out on inspiration normally; sinks in when paradoxical
    this.belly.scale.z = 1.0 * (1 + 0.32 * amp * w * (1 - 2 * para)); this.belly.position.y = -4.4 - 0.2 * down;
    // accessory muscles
    const acc = clamp(p.access);
    this.scmM.emissiveIntensity = 0.1 + 1.4 * acc * (0.4 + 0.6 * w); this.scm.forEach((m) => { m.scale.set(1 + 0.4 * acc * w, 1, 1 + 0.4 * acc * w); });
    this.scmM.opacity = 0.35 + 0.45 * acc;
    // consolidation
    const cs = clamp(p.consol); this.consolM.opacity = 0.8 * cs; this.consolMesh.visible = cs > 0.01;
    // heart beat
    const hb = Math.pow(Math.max(0, Math.sin(t * TAU * p.hr / 60)), 6); this.heart.scale.set(1.1 * (1 - 0.06 * hb), 1.25 * (1 - 0.05 * hb), 0.9); this.heartM.emissiveIntensity = 0.12 + 0.3 * hb;
    // brain: bright cyan when alert → dim violet, slow fade-pulse when obtunded
    const al = clamp(p.alert);
    this.brainM.emissive.set('#6fd3ff').lerp(_c1.set('#4a2a7a'), 1 - al);
    this.brainM.emissiveIntensity = lerp(0.18 + 0.12 * Math.sin(t * 0.9), 0.85 + 0.15 * Math.sin(t * 4), al);
    // devices
    const mk = clamp(p.mask), hf = clamp(p.hfnc), et = clamp(p.ett), ip = clamp(p.ipap);
    this.maskM.opacity = 0.3 * mk; this.maskG.visible = mk > 0.01; this.maskG.position.copy(this.maskBase).add(this._v.set(0, 0, 2.5 * (1 - smooth(mk))));
    this.maskM.emissiveIntensity = 0.15 + 0.35 * ip * w * mk;   // capped: a bright mask blooms over the whole face
    this.hoseM.opacity = 0.55 * smooth((mk - 0.5) * 2); this.hose.visible = mk > 0.5;
    this.hfM.opacity = 0.75 * hf; this.hfG.visible = hf > 0.01;
    this.ettMesh.visible = et > 0.01; this.ettGeo.setDrawRange(0, Math.floor(this.ettN * clamp(et) / 6) * 6);
    this.cuffM.opacity = 0.7 * smooth((et - 0.9) / 0.1); this.cuff.visible = et > 0.9;
    this.ventM.opacity = 0.55 * smooth((et - 0.95) / 0.05); this.vent.visible = et > 0.95;
    const cap = clamp(p.etco2); this.capM.opacity = 0.95 * cap; this.capno.visible = cap > 0.01;
    if (this.capno.visible && ctx.camera) this.capno.quaternion.copy(ctx.camera.quaternion);   // billboard: always readable (actor group is not rotated)
    // capnogram: CO₂ rises during expiration (plateau), drops to 0 on inspiration
    const raw = breathWave(t, p.rate), ph = (t % (60 / Math.max(4, p.rate))) / (60 / Math.max(4, p.rate));
    const capV = ph < 0.33 ? Math.max(0, 1 - ph / 0.06) * 0 : smooth((ph - 0.36) / 0.08) * (0.9 + 0.1 * (ph - 0.36));
    this.drawCapno(dt, cap > 0.01 && et > 0.95 ? clamp(capV) : 0, cap > 0.01); void raw;
    // air dots: spawn inspired O₂ on the rising limb, expired CO₂ on the falling limb
    const rising = w > this.prevW + 1e-5, falling = w < this.prevW - 1e-5; this.prevW = w;
    const viaMask = mk > 0.6 && et < 0.5;
    if (dt > 0 && p.breath > 0.01) {
      if (rising) this.aAccI += dt * 90 * p.o2 * (0.25 + amp) * (1 + 1.2 * ip * mk);
      if (falling) this.aAccE += dt * 70 * p.co2out * (0.25 + amp);
      const spawn = (exp) => {
        const i = this.aN; this.aN = (this.aN + 1) % this.nA; this.aK[i] = r() < 0.5 ? 0 : 1; this.aS[i] = exp ? 1 : 0; this.aM[i] = viaMask ? 1 : 0;
        this.aU[i] = exp ? 1 : 0; this.aL[i] = 0; this.air.setColor(i, exp ? this._co2 : this._o2);
      };
      while (this.aAccI >= 1) { this.aAccI -= 1; spawn(false); }
      while (this.aAccE >= 1) { this.aAccE -= 1; spawn(true); }
    }
    let na = 0;
    for (let i = 0; i < this.nA; i++) {
      if (this.aL[i] < 0) continue; this.aL[i] += dt;
      const sp = 0.55 + 0.4 * amp;
      this.aU[i] += (this.aS[i] ? -1 : 1) * dt * sp; const u = this.aU[i];
      if (u > 1.15 || u < -0.05 || this.aL[i] > 4) { this.aL[i] = -1; continue; }
      const T = this.aM[i] ? this.wayMask[this.aK[i]] : this.way[this.aK[i]];
      T.sample(clamp(u), this._v);
      const deep = smooth((u - 0.82) / 0.3); this._v.addScaledVector(this.aJ[i], deep * 1.4);
      this.air.setPos(na, this._v);
      // copy colour (spawn wrote colour at slot i; compact to slot na)
      this.air.col[na * 3] = this.aS[i] ? this._co2.r : this._o2.r; this.air.col[na * 3 + 1] = this.aS[i] ? this._co2.g : this._o2.g; this.air.col[na * 3 + 2] = this.aS[i] ? this._co2.b : this._o2.b;
      const edge = this.aS[i] ? Math.min(1, (1.15 - u) * 6) * Math.min(1, (u + 0.05) * 10) : Math.min(1, (u + 0.05) * 10) * (1 - smooth((u - 0.95) / 0.2));
      this.air.alpha[na] = 0.9 * edge; this.air.size[na] = 0.2 + 0.1 * hash(i); na++;
    }
    this.air.commit(na);
    // HFNC jet: continuous, faster with more flow
    let nj = 0;
    if (hf > 0.05) for (let i = 0; i < this.nJ; i++) {
      this.jU[i] += dt * (0.5 + 1.3 * clamp(p.flow)) * this.jS[i]; if (this.jU[i] > 1) this.jU[i] -= 1;
      if (hash(i + 3) > 0.3 + 0.7 * clamp(p.flow)) continue;
      this.jetC[i % 2].sample(this.jU[i], this._v); this.jet.setPos(nj, this._v);
      this.jet.alpha[nj] = 0.9 * hf * (1 - smooth((this.jU[i] - 0.75) / 0.25)); this.jet.size[nj] = 0.12 + 0.06 * hash(i); nj++;
    }
    this.jet.commit(nj);
    // retained CO₂ haze in the lungs
    let nh = 0; const c2 = clamp(p.co2);
    if (c2 > 0.01) for (let i = 0; i < this.nH; i++) {
      if (hash(i + 41) > c2) continue;
      const q = this.hP[i]; this._v.set(q.x + 0.15 * Math.sin(t * 0.7 + i), q.y * (1 + 0.1 * amp * w) - 0.25 * down + 0.15 * Math.cos(t * 0.5 + i * 1.3), q.z);
      this.haze.setPos(nh, this._v); this.haze.alpha[nh] = 0.45 + 0.25 * Math.sin(t * 1.3 + i); this.haze.size[nh] = 0.24 + 0.12 * hash(i + 2); nh++;
    }
    this.haze.commit(nh);
  }
}
registerActor('arfChest', (c, x) => new ArfChest(c, x));
export { ArfAlv, ArfChest };   // reused by assets/pulm/journey-actors-mvc.js (mvcAlv, mvcChest extend them)
