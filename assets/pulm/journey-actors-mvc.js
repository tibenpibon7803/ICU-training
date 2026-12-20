/*!
 * Mechanical ventilation complications actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/pulm/journey-actors-mvc.js';   // also loads journey-actors-arf.js and journey-actors-pulm.js
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   mvcAlv     the ARF alveolus cluster (arfAlv: every arfAlv / ardsAlv param and anchor still works) plus an air leak:
 *              params: burst (0..1: 0 → 0.5 the top open sac overstretches, 0.5 it tears with a flash, → 1 it deflates),
 *              escape (0..1 air dots leaking out of the tear into the pleural space), pleura (0..1 the pleural sheet)
 *              extra anchors: tear (the torn sac), pleura (the sheet), pocket (air collected beyond it)
 *   mvcChest   the ARF chest (arfChest: every arfChest param and anchor still works) on a ventilator, plus:
 *              ptx (0..1 left pneumothorax: air pocket in the left pleural space, left lung collapses toward the hilum),
 *              leak (0..1 air pumped from the lung into the pocket with each breath), shift (0..1 trachea, tube and heart
 *              pushed to the patient's right), needle (0..1 needle decompression catheter, left 4th–5th ICS just anterior
 *              to the mid-axillary line, inserted from the side), hiss (0..1 air rushing out of the needle, streaming
 *              laterally), ctube (0..1 left chest tube, 5th ICS mid-axillary, + drain line),
 *              bag (0..1 bag-valve device on the tube in place of the vent hose; squeezed with each breath), bagA (0..1 bag opacity
 *              multiplier, default 1: fade it once the bagging point is made),
 *              disc (0..1 vent hose disconnected from the tube), puff (0..1 trapped air streaming out of the tube),
 *              trap (0..1 air trapping: hyperinflated lungs, flat diaphragm, trapped-air dots, squeezed heart),
 *              vscreen (0..1 ventilator screen: pressure–time + flow–time, volume control with a short inspiratory pause;
 *              1.35× larger in portrait), ihold (0..1 inspiratory hold: 0.6 s pause on each breath + 'Plateau n' marker),
 *              ehold (0..1 expiratory hold: no flow at end-expiration, pressure steps up to total PEEP), tiS (inspiratory
 *              time in s; 0 = auto, min(0.9, 0.35 × cycle): fixed in volume control, it doesn't stretch when the rate drops),
 *              ppk, ppl, peep (cmH₂O, drawn on the screen: peak, plateau, set PEEP), tpeep (total PEEP text, 0 = hidden),
 *              vtml (mL shown on the screen), palarm (0..1 flashing high-pressure alarm), spont (0..1 SBT: pressure support
 *              breaths, no plateau, patient-triggered)
 *              The screen's flow trace fails to return to zero before the next breath when trap is high (auto-PEEP).
 *              extra anchors: pocket, leak, needle, ctube, bag, screen, lungL (follows the collapsing lung)
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';
import { ArfAlv, ArfChest } from './journey-actors-arf.js';
import { breathWave } from './journey-actors-pulm.js';

const { registerActor } = Journey;
const { CurveTable, GlowPoints, rng, randDir, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const _c1 = new THREE.Color();
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const crv = (pts) => new THREE.CatmullRomCurve3(pts.map(V3), false, 'centripetal');
const AIR = '#e6f7ff';

/* ============================================================ mvcAlv */
class MvcAlv extends ArfAlv {
  constructor(cfg, ctx) {
    super(cfg, ctx);
    Object.assign(this.defaults, { burst: 0, escape: 0, pleura: 0 });
    for (const k of ['burst', 'escape', 'pleura']) if (this.p[k] == null) this.p[k] = this.defaults[k];
    const r = this.r3 = rng(733);
    this.K = 5;   // the top open sac (the "baby lung") is the one that tears
    this.tDir = new THREE.Vector3(1, 0.55, 0.65).normalize();
    // pleural sheet beyond the cluster
    this.plM = new THREE.MeshPhysicalMaterial({ color: '#ffe4ec', emissive: '#5a2a40', emissiveIntensity: 0.2, roughness: 0.5, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    this.pl = new THREE.Mesh(new THREE.PlaneGeometry(15, 14, 1, 1), this.plM); this.pl.rotation.y = -Math.PI / 2; this.pl.position.set(7.6, 1.4, 0); this.group.add(this.pl);
    // escaping air
    this.nE = 420; this.esc = new GlowPoints(this.nE, ctx, { color: AIR, size: 0.3, boost: 1.4 });
    this.eA = []; this.eB = []; this.eL = new Float32Array(this.nE).fill(-1); this.eN = 0; this.eAcc = 0;
    for (let i = 0; i < this.nE; i++) {
      this.eA.push(new THREE.Vector3());
      this.eB.push(new THREE.Vector3(8.6 + r() * 3.2, -2.5 + r() * 8.5, -3 + r() * 6));
    }
    // rupture flash sparks
    this.nF = 90; this.fl = new GlowPoints(this.nF, ctx, { color: '#fff0d0', size: 0.35, boost: 2 }); this.fD = [];
    for (let i = 0; i < this.nF; i++) this.fD.push(randDir(r).multiplyScalar(0.6 + r() * 1.6));
    this.esc.points.renderOrder = 6; this.fl.points.renderOrder = 6;
    this.group.add(this.esc.points, this.fl.points);
    this._t = new THREE.Vector3(); this._u = new THREE.Vector3();
    this.anchors.tear = () => this.tearPt(this._t);
    this.anchors.pleura = new THREE.Vector3(7.6, 5.2, 1.2);
    this.anchors.pocket = new THREE.Vector3(10, 1.2, 1.2);
  }
  tearPt(out) { const s = this.sacs[this.K]; return out.copy(this.tDir).multiplyScalar(this.S[this.K].r * s.size).add(this.S[this.K].c); }
  update(dt, ctx) {
    super.update(dt, ctx);
    const p = this.p, t = ctx.time, r = this.r3, s = this.sacs[this.K];
    const b = clamp(p.burst), pre = smooth(b / 0.5), post = smooth((b - 0.5) / 0.5);
    const w = breathWave(t, p.rate) * clamp(p.breath);
    // overstretch (extra bulge with each breath) → tear → deflate
    if (b > 0.001) {
      const k = b < 0.5 ? 1 + 0.22 * pre * (0.4 + 0.6 * w) : lerp(1.2, 0.8, post);
      s.g.scale.multiplyScalar(k); s.size *= k;
      if (b < 0.5) { s.mem.emissive.set('#ff3a20'); s.mem.emissiveIntensity = 0.9 + 1.4 * pre * w; }
      else {
        const fl = 1 - clamp((b - 0.5) / 0.12);
        s.mem.emissive.set('#ff5030').lerp(_c1.set('#ffffff'), fl); s.mem.emissiveIntensity = 0.6 + 3.2 * fl;
        s.mem.opacity = lerp(s.mem.opacity, 0.16, post);
      }
    }
    // flash sparks right after the tear
    let nf = 0; const fa = b > 0.5 ? 1 - clamp((b - 0.5) / 0.2) : 0;
    if (fa > 0) {
      this.tearPt(this._t);
      for (let i = 0; i < this.nF; i++) {
        this._u.copy(this.fD[i]).multiplyScalar(1 - fa + 0.15).add(this._t);
        this.fl.setPos(nf, this._u); this.fl.alpha[nf] = fa; this.fl.size[nf] = 0.25 + 0.25 * hash(i); nf++;
      }
    }
    this.fl.commit(nf);
    // pleural sheet
    const pv = clamp(p.pleura); this.plM.opacity = 0.09 * pv; this.pl.visible = pv > 0.01;
    // escaping air: tear → through the sheet → collects beyond it
    const es = clamp(p.escape);
    if (es > 0.01 && dt > 0 && b >= 0.5) {
      this.eAcc += dt * 70 * es * (0.35 + 0.65 * w);
      while (this.eAcc >= 1) {
        this.eAcc -= 1; const i = this.eN; this.eN = (this.eN + 1) % this.nE;
        this.tearPt(this.eA[i]); this.eA[i].addScaledVector(randDir(r, this._u), 0.25); this.eL[i] = 0;
      }
    }
    let ne = 0;
    for (let i = 0; i < this.nE; i++) {
      if (this.eL[i] < 0) continue; this.eL[i] += dt; const L = this.eL[i];
      if (L > 9 || (es < 0.01 && L > 2.5)) { this.eL[i] = -1; continue; }
      const u = smooth(L / 1.8);
      this._u.lerpVectors(this.eA[i], this.eB[i], u);
      this._u.y += 0.25 * Math.sin(t * 0.8 + i) * u; this._u.z += 0.25 * Math.cos(t * 0.6 + i * 1.7) * u;
      this.esc.setPos(ne, this._u); this.esc.alpha[ne] = 0.9 * Math.min(1, L * 6) * (1 - smooth((L - 7.5) / 1.5)); this.esc.size[ne] = 0.24 + 0.12 * hash(i); ne++;
    }
    this.esc.commit(ne);
  }
}
registerActor('mvcAlv', (c, x) => new MvcAlv(c, x));

/* ============================================================ mvcChest */
const EXTRA = { ptx: 0, leak: 0, shift: 0, needle: 0, hiss: 0, ctube: 0, bag: 0, bagA: 1, disc: 0, puff: 0, trap: 0, vscreen: 0, ppk: 32, ppl: 24, peep: 10, tpeep: 0, vtml: 420, palarm: 0, spont: 0, ihold: 0, ehold: 0, tiS: 0 };

class MvcChest extends ArfChest {
  constructor(cfg, ctx) {
    super(cfg, ctx);
    Object.assign(this.defaults, EXTRA);
    for (const k in EXTRA) if (this.p[k] == null) this.p[k] = EXTRA[k];
    const r = this.r4 = rng(cfg.seed2 || 419);
    // ---- mediastinum pivot: trachea, main bronchi, tube and cuff swing together (tracheal shift)
    this.medi = new THREE.Group(); this.group.add(this.medi);
    const move = [];
    this.group.children.forEach((m) => {
      const pa = m.geometry && m.geometry.parameters;
      if (!pa || !pa.path) return;
      if (pa.path === this.trachC || (pa.radius === 0.24 && pa.path.points && Math.abs(pa.path.points[0].y - 3.65) < 0.01)) move.push(m);
    });
    move.forEach((m) => this.medi.add(m));
    this.medi.add(this.ettMesh, this.cuff);
    this.heart0 = this.heart.position.clone();
    // ---- left pneumothorax: pleural air pocket + air dots
    this.pkC = new THREE.Vector3(2.65, 2.15, 0.05); this.pkS = new THREE.Vector3(1.8, 3.25, 1.95);   // stays inside the rib cage
    this.pkM = new THREE.MeshPhysicalMaterial({ color: '#d8f2ff', emissive: '#5ab8ff', emissiveIntensity: 0.55, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    this.pk = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 28), this.pkM); this.pk.position.copy(this.pkC); this.pk.scale.copy(this.pkS); this.pk.renderOrder = 2; this.group.add(this.pk);
    this.nP = 320; this.pAir = new GlowPoints(this.nP, ctx, { color: AIR, size: 0.26, boost: 1.3 }); this.pP = [];
    while (this.pP.length < this.nP) {
      const d = randDir(r).multiplyScalar(Math.cbrt(r()) * 0.95), q = new THREE.Vector3(d.x * this.pkS.x, d.y * this.pkS.y, d.z * this.pkS.z).add(this.pkC);
      if (q.x > 2.35 || q.y > 3.9) this.pP.push(q);   // lateral + apical: where the air sits around a collapsed lung
    }
    // air pumped from the lung into the pocket (one-way valve)
    this.nL = 160; this.lAir = new GlowPoints(this.nL, ctx, { color: AIR, size: 0.24, boost: 1.4 });
    this.lA = []; this.lB = new Uint16Array(this.nL); this.lL = new Float32Array(this.nL).fill(-1); this.lN = 0; this.lAcc = 0;
    for (let i = 0; i < this.nL; i++) this.lA.push(new THREE.Vector3());
    // ---- needle decompression: left (+x) 4th–5th ICS just anterior to the mid-axillary line (ATLS, preferred in adults),
    //      inserted from the side (along −x), a little above and in front of the chest tube (5th ICS mid-axillary)
    this.ndM = new THREE.MeshPhysicalMaterial({ color: '#e8f0f6', emissive: '#9ad0ff', emissiveIntensity: 0.4, metalness: 0.6, roughness: 0.25, transparent: true, opacity: 0, depthWrite: false });
    this.hubM = new THREE.MeshPhysicalMaterial({ color: '#ff9f2a', emissive: '#ff7a00', emissiveIntensity: 0.5, roughness: 0.4, transparent: true, opacity: 0, depthWrite: false });
    this.nd = new THREE.Group(); this.group.add(this.nd);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 10), this.ndM); shaft.rotation.z = Math.PI / 2; this.nd.add(shaft);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.45, 14), this.hubM); hub.rotation.z = Math.PI / 2; hub.position.x = 1.3; this.nd.add(hub);
    this.ndX = 4.3; this.ndY = 1.6; this.ndZ = 1.0;   // final group centre: tip at x ≈ 3.2 (lateral pocket), hub at x ≈ 5.6 (outside the skin)
    this.nH2 = 140; this.hissP = new GlowPoints(this.nH2, ctx, { color: AIR, size: 0.2, boost: 1.4 }); this.hU = new Float32Array(this.nH2); this.hD = [];
    for (let i = 0; i < this.nH2; i++) { this.hU[i] = r(); this.hD.push(new THREE.Vector3(1, (r() - 0.5) * 0.9, (r() - 0.5) * 0.9)); }
    // ---- chest tube (5th ICS mid-axillary, aimed at the apex) + drain line
    this.ctC = crv([[7.6, -0.9, 1.6], [5.4, 0.35, 1.1], [4.5, 0.75, 0.8], [3.8, 2.0, 0.6], [3.4, 3.7, 0.45], [3.0, 4.6, 0.35]]);
    this.ctM = new THREE.MeshPhysicalMaterial({ color: '#f4fbff', emissive: '#bfe8ff', emissiveIntensity: 0.35, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false });
    this.ctGeo = new THREE.TubeGeometry(this.ctC, 60, 0.13, 10, false); this.ctN = this.ctGeo.index.count;
    this.ct = new THREE.Mesh(this.ctGeo, this.ctM); this.ct.renderOrder = 3; this.group.add(this.ct);
    this.drM = new THREE.MeshPhysicalMaterial({ color: '#f4fbff', emissive: '#7fb8d8', emissiveIntensity: 0.3, roughness: 0.3, transparent: true, opacity: 0, depthWrite: false });
    this.dr = new THREE.Mesh(new THREE.TubeGeometry(crv([[7.6, -0.9, 1.6], [8.6, -2.6, 2.0], [8.9, -5.4, 2.2], [9.0, -7.5, 2.2]]), 30, 0.13, 8, false), this.drM); this.group.add(this.dr);
    // ---- bag-valve device on the tube connector
    this.bagM = new THREE.MeshPhysicalMaterial({ color: '#ffd9a0', emissive: '#a06420', emissiveIntensity: 0.45, roughness: 0.35, clearcoat: 0.6, transparent: true, opacity: 0, depthWrite: false });
    this.bagG = new THREE.Group(); this.group.add(this.bagG);
    const conn = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.0, 12), this.bagM); conn.rotation.x = Math.PI / 2; conn.position.set(0, 0, 0.5); this.bagG.add(conn);
    // body + reservoir lie along −x (the patient's right): seen in profile from the front / left cameras
    const elb = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.7, 12), this.bagM); elb.rotation.z = Math.PI / 2; elb.position.set(-0.3, 0, 1.0); this.bagG.add(elb);
    this.bagBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.72, 1.5, 8, 20), this.bagM); this.bagBody.rotation.z = Math.PI / 2; this.bagBody.position.set(-1.9, 0.1, 1.0); this.bagG.add(this.bagBody);
    const res = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), this.bagM); res.scale.set(1.4, 1, 1); res.position.set(-3.6, 0.15, 1.0); this.bagG.add(res);
    this.bagG.scale.setScalar(0.72);
    this.bagBase = new THREE.Vector3(0, 9.2, 3.4);
    // ---- trapped air (hyperinflation) dots in both lungs
    this.nT = 300; this.tAir = new GlowPoints(this.nT, ctx, { color: '#cfe8ff', size: 0.26, boost: 1.1 }); this.tP = [];
    for (let i = 0; i < this.nT; i++) { const side = i % 2 ? 1 : -1, d = randDir(r).multiplyScalar(Math.cbrt(r())); this.tP.push(new THREE.Vector3(side * 2.45 + d.x * 1.55, 2.1 + d.y * 2.5, d.z * 1.3)); }
    // ---- puff: air leaving the lungs up the tube and out (disconnect)
    this.puffC = [-1, 1].map((sd) => new CurveTable(crv([[sd * 1.9, 2.2, 0], [sd * 0.9, 3.0, 0], [0, 3.7, 0], [0, 6.0, 0.2], [0, 8.3, 0.36], [0, 9.0, 0.8], [0, 9.2, 1.9], [0, 9.2, 3.4], [0.2, 9.4, 5.6]]), 160));
    this.nU = 200; this.pf = new GlowPoints(this.nU, ctx, { color: AIR, size: 0.24, boost: 1.3 }); this.pfU = new Float32Array(this.nU); this.pfS = new Float32Array(this.nU);
    for (let i = 0; i < this.nU; i++) { this.pfU[i] = r(); this.pfS[i] = 0.6 + 0.6 * r(); }
    this.group.add(this.pAir.points, this.lAir.points, this.hissP.points, this.tAir.points, this.pf.points);
    [this.pAir, this.lAir, this.hissP, this.tAir, this.pf].forEach((g) => { g.points.renderOrder = 5; });
    // ---- ventilator screen (canvas, redrawn each frame while shown)
    this.vsW = 512; this.vsH = 320;
    this.vsCv = document.createElement('canvas'); this.vsCv.width = this.vsW; this.vsCv.height = this.vsH; this.vsG = this.vsCv.getContext('2d');
    this.vsTex = new THREE.CanvasTexture(this.vsCv); this.vsTex.colorSpace = THREE.SRGBColorSpace;
    this.vsP = new Float32Array(this.vsW); this.vsF = new Float32Array(this.vsW); this.vsX = 0; this.vsAcc = 0;
    this.vsM = new THREE.MeshBasicMaterial({ map: this.vsTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    this.vs = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 2.5), this.vsM); this.vs.position.set(5.4, 8.6, 4.0); this.vs.renderOrder = 8; this.vs.visible = false; this.group.add(this.vs);
    this.vsFlow = 0;   // last expiratory flow (continuity across breaths)
    // anchors
    this._a = new THREE.Vector3(); this._b = new THREE.Vector3();
    this.anchors.pocket = () => this._a.set(this.pkC.x + 1.9, this.pkC.y + 0.4, 1.2);   // lateral (lungL label sits low, at the hilum)
    this.anchors.leak = () => this.leakPt(this._a);
    this.anchors.needle = () => this._a.copy(this.nd.position).add(this._b.set(1.35, 0.3, 0.2));   // the hub
    this.anchors.ctube = new THREE.Vector3(5.6, 0.4, 1.5);
    this.anchors.bag = () => this._a.copy(this.bagG.position).add(this._b.set(-1.4, 0.7, 0.8));
    this.anchors.screen = () => this._a.copy(this.vs.position).add(this._b.set(0, 1.4 * this.vs.scale.y, 0));
    this.anchors.lungL = () => this._a.set(this.lungs[1].position.x - 0.2, 1.7, 0.9);
    this.anchors.trachea = () => this._a.set(-0.55 * clamp(this.p.shift) * 0.4, 5.6, 0.3);
    this.anchors.heart = () => this._a.copy(this.heart.position).add(this._b.set(0.1, 0.1, 0.7));
  }
  leakPt(out) { const L = this.lungs[1]; return out.set(L.position.x + 0.8 * L.scale.x, L.position.y + 0.9 * L.scale.y, 0.7); }
  /* volume control (square flow, short inspiratory pause) or pressure support; returns [pressure cmH₂O, flow −1..1] */
  sample(tt) {
    const p = this.p, rate = Math.max(4, p.rate), T = 60 / rate, ph = (tt % T) / T, x = ph * T;
    const off = Math.max(clamp(p.bag), clamp(p.disc));
    if (off > 0.5) return [0.3 * Math.sin(tt * 3), 0];
    const sp = clamp(p.spont), Ti = p.tiS > 0.05 ? Math.min(p.tiS, 0.45 * T) : Math.min(0.9, 0.35 * T), peep = p.peep, trap = clamp(p.trap);
    const Tp = sp > 0.5 ? 0 : clamp(p.ihold) > 0.5 ? Math.min(0.6, 0.3 * T) : Math.min(0.15, 0.05 * T);
    if (x < Ti) {
      const u = x / Ti;
      if (sp > 0.5) return [peep + (p.ppk - peep) * smooth(u * 4), 0.95 * Math.exp(-2.2 * u)];   // pressure support: square pressure, decaying flow
      return [peep + (p.ppk - p.ppl) * smooth(u * 10) + (p.ppl - peep) * u, 0.75];
    }
    if (x < Ti + Tp) return [p.ppl, 0];
    const te = x - Ti - Tp, Te = T - Ti - Tp, tau = lerp(0.28, 1.5, trap) * (sp > 0.5 ? 1.2 : 1);
    if (clamp(p.ehold) > 0.5 && sp <= 0.5 && te > 0.55 * Te) {   // expiratory hold: valves shut, airway pressure rises to total PEEP
      const tp = p.tpeep > 0.5 ? p.tpeep : peep;
      return [peep + (tp - peep) * smooth((te - 0.55 * Te) / Math.max(0.2, 0.2 * Te)), 0];
    }
    return [peep + (p.ppl - peep) * Math.exp(-te / 0.12), -0.95 * (1 - 0.35 * trap) * Math.exp(-te / tau)];
  }
  /* refill the trace buffer from the current settings (seek, scene cut to another patient, screen shown again) */
  reset(t) {
    if (super.reset) super.reset();
    const t0 = t != null ? t : (this._lt || 0);
    this.vsX = 0; this.vsAcc = 0;
    for (let k = 0; k < this.vsW; k++) { const s = this.sample(Math.max(0, t0 - (this.vsW - 1 - k) / 62)); this.vsP[k] = s[0]; this.vsF[k] = s[1]; }
    this.vsX = this.vsW - 1;
  }
  drawScreen(dt, t) {
    const p = this.p, g = this.vsG, W = this.vsW, H = this.vsH;
    this.vsAcc += dt * 62;
    while (this.vsAcc >= 1) {
      this.vsAcc -= 1; this.vsX = (this.vsX + 1) % W;
      const s = this.sample(t - this.vsAcc / 62); this.vsP[this.vsX] = s[0]; this.vsF[this.vsX] = s[1];
    }
    g.fillStyle = 'rgba(3,9,18,0.95)'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(120,170,220,0.5)'; g.lineWidth = 2; g.strokeRect(1, 1, W - 2, H - 2);
    const off = Math.max(clamp(p.bag), clamp(p.disc)) > 0.5;
    // header numbers
    g.font = 'bold 26px system-ui, sans-serif'; g.textBaseline = 'top';
    const tot = p.tpeep > 0.5;
    const hdr = [['Ppeak', Math.round(p.ppk), '#ffd166'], ['Pplat', clamp(p.spont) > 0.5 ? '--' : Math.round(p.ppl), '#ff7a9a'], ['PEEP', Math.round(p.peep), '#9fd0ff'],
      tot ? ['Total PEEP', Math.round(p.tpeep), '#ff9f43'] : ['VT', Math.round(p.vtml), '#7cf0d0']];
    let hx = 12;
    hdr.forEach((h) => { g.fillStyle = '#8fa8c4'; g.font = '600 17px system-ui, sans-serif'; g.fillText(h[0], hx, 8); g.fillStyle = off ? '#56677a' : h[2]; g.font = 'bold 28px system-ui, sans-serif'; g.fillText(off ? '--' : String(h[1]), hx, 27); hx += 124; });
    // panels
    const pTop = 66, pBot = 196, fTop = 206, fBot = 312, fMid = (fTop + fBot) / 2;
    const py = (v) => pBot - (pBot - pTop) * clamp(v / 60);
    g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, pBot); g.lineTo(W, pBot); g.moveTo(0, fMid); g.lineTo(W, fMid); g.stroke();
    g.setLineDash([6, 6]); g.strokeStyle = 'rgba(255,122,154,0.55)'; g.beginPath(); g.moveTo(0, py(30)); g.lineTo(W, py(30)); g.stroke(); g.setLineDash([]);
    g.font = '600 15px system-ui, sans-serif'; g.fillStyle = 'rgba(255,122,154,0.8)'; g.fillText('30', W - 30, py(30) - 18);
    g.fillStyle = '#8fa8c4'; g.fillText('Pressure', 8, pTop - 2); g.fillText('Flow', 8, fTop - 2);
    const trace = (arr, map, col) => {
      g.strokeStyle = col; g.lineWidth = 3; g.beginPath();
      for (let k = 0; k < W; k++) { const idx = (this.vsX + 1 + k) % W, y = map(arr[idx]); if (k) g.lineTo(k, y); else g.moveTo(k, y); }
      g.stroke();
    };
    const pill = (txt, cx, cy, col, bg, px) => {
      g.font = 'bold ' + px + 'px system-ui, sans-serif'; const w = g.measureText(txt).width + 28, h = px + 18;
      g.fillStyle = bg; g.beginPath(); if (g.roundRect) g.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); else g.rect(cx - w / 2, cy - h / 2, w, h); g.fill();
      g.fillStyle = col; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(txt, cx, cy + 1); g.textAlign = 'left'; g.textBaseline = 'top';
    };
    if (off) { pill(p.bag > p.disc ? 'Off the vent: bagging' : 'Disconnected', W / 2, (pTop + fBot) / 2, '#ffd0d0', 'rgba(70,14,20,0.95)', 30); this.vsTex.needsUpdate = true; return; }
    trace(this.vsP, py, '#ffd166');
    trace(this.vsF, (v) => fMid - v * (fBot - fTop) * 0.46, '#7cf0d0');
    // sweep gap
    g.fillStyle = 'rgba(3,9,18,1)'; g.fillRect(W - 6, pTop, 6, fBot - pTop);
    // badges
    if (clamp(p.ihold) > 0.5 && clamp(p.spont) <= 0.5) pill('Insp. hold: plateau ' + Math.round(p.ppl), W - 150, pTop + 18, '#10233a', '#ff9fb4', 20);
    if (clamp(p.ehold) > 0.5 && tot) pill('Exp. hold: total PEEP ' + Math.round(p.tpeep), W - 160, pTop + 18, '#10233a', '#ffc078', 20);
    if (p.palarm > 0.5 && !off && Math.sin(t * 7) > -0.2) {
      g.fillStyle = 'rgba(220,30,40,0.92)'; g.fillRect(W - 236, 70, 226, 40);
      g.fillStyle = '#fff'; g.font = 'bold 22px system-ui, sans-serif'; g.fillText('HIGH PRESSURE', W - 222, 78);
    }
    this.vsTex.needsUpdate = true;
  }
  update(dt, ctx) {
    super.update(dt, ctx);
    const p = this.p, t = ctx.time, r = this.r4;
    const w = breathWave(t, p.rate) * clamp(p.breath);
    const ptx = clamp(p.ptx), sh = clamp(p.shift), trap = clamp(p.trap);
    // ---- trapping: bigger lungs that never empty, low flat diaphragm, squeezed heart
    if (trap > 0.001) {
      this.lungs.forEach((L) => { L.scale.multiplyScalar(1 + 0.14 * trap); L.position.y -= 0.25 * trap; });
      this.dia.position.y -= 0.9 * trap; this.dia.scale.y *= 1 - 0.4 * trap;
      this.heart.scale.multiplyScalar(1 - 0.16 * trap); this.heartM.emissiveIntensity *= 1 - 0.5 * trap;
    }
    // ---- left lung collapses toward the hilum (and barely moves with the breath)
    const L = this.lungs[1], k = lerp(1, 0.5, smooth(ptx));
    if (ptx > 0.001) {
      L.scale.set(lerp(L.scale.x, 1, ptx) * k, lerp(L.scale.y, 1, ptx) * k, lerp(L.scale.z, 1, ptx) * lerp(1, 0.7, ptx));
      L.position.x = lerp(2.45, 1.6, smooth(ptx)); L.position.y = lerp(L.position.y, 2.5, ptx);
      this.lungMats[1].emissive.lerp(_c1.set('#3a1020'), 0.5 * ptx);
    } else L.position.x = 2.45;
    // pocket: swells a little with each pumped breath while under tension
    this.pkM.opacity = 0.14 * ptx; this.pk.visible = ptx > 0.01;
    this.pk.scale.copy(this.pkS).multiplyScalar(0.86 + 0.14 * ptx + 0.03 * clamp(p.leak) * w);
    this.pkM.emissiveIntensity = 0.4 + 0.6 * clamp(p.leak) * w;
    let np = 0;
    if (ptx > 0.01) for (let i = 0; i < this.nP; i++) {
      if (hash(i + 17) > ptx) continue; const q = this.pP[i];
      this._a.set(q.x + 0.12 * Math.sin(t * 0.9 + i), q.y + 0.12 * Math.cos(t * 0.7 + i * 1.3), q.z);
      this.pAir.setPos(np, this._a); this.pAir.alpha[np] = 0.55 + 0.25 * Math.sin(t * 1.4 + i); this.pAir.size[np] = 0.2 + 0.1 * hash(i + 3); np++;
    }
    this.pAir.commit(np);
    // leak: on each inspiration air is pushed from the lung surface into the pocket
    const lk = clamp(p.leak);
    if (lk > 0.01 && dt > 0 && w > 0.15 && w > (this._pw || 0)) {
      this.lAcc += dt * 80 * lk;
      while (this.lAcc >= 1) { this.lAcc -= 1; const i = this.lN; this.lN = (this.lN + 1) % this.nL; this.leakPt(this.lA[i]); this.lB[i] = Math.floor(r() * this.nP); this.lL[i] = 0; }
    }
    this._pw = w;
    let nl = 0;
    for (let i = 0; i < this.nL; i++) {
      if (this.lL[i] < 0) continue; this.lL[i] += dt; const Lf = this.lL[i]; if (Lf > 1.4) { this.lL[i] = -1; continue; }
      this._a.lerpVectors(this.lA[i], this.pP[this.lB[i]], smooth(Lf / 1.2));
      this.lAir.setPos(nl, this._a); this.lAir.alpha[nl] = 0.95 * Math.min(1, Lf * 8) * (1 - smooth((Lf - 1.1) / 0.3)); this.lAir.size[nl] = 0.22; nl++;
    }
    this.lAir.commit(nl);
    // ---- mediastinal shift: trachea + tube swing to the patient's right (−x) about the larynx; heart slides too
    const a = -0.115 * smooth(sh), pv = 8.3;
    this.medi.rotation.z = a; this.medi.position.set(pv * Math.sin(a), pv - pv * Math.cos(a), 0);
    this.heart.position.copy(this.heart0).add(this._b.set(-0.7 * smooth(sh), 0, 0));
    // ---- needle + hiss
    const nd = clamp(p.needle);
    this.ndM.opacity = 0.9 * smooth(nd * 4); this.hubM.opacity = this.ndM.opacity; this.nd.visible = nd > 0.01;
    this.nd.position.set(lerp(6.6, this.ndX, smooth(nd)), this.ndY, this.ndZ);
    let nh = 0; const hs = clamp(p.hiss);
    if (hs > 0.01 && nd > 0.9) for (let i = 0; i < this.nH2; i++) {
      this.hU[i] += dt * 1.6; if (this.hU[i] > 1) this.hU[i] -= 1; if (hash(i + 9) > hs) continue;
      const u = this.hU[i]; this._a.set(this.ndX + 1.55 + 3.0 * u, this.ndY + this.hD[i].y * u, this.ndZ + this.hD[i].z * u);
      this.hissP.setPos(nh, this._a); this.hissP.alpha[nh] = 0.9 * (1 - u); this.hissP.size[nh] = 0.16 + 0.1 * hash(i); nh++;
    }
    this.hissP.commit(nh);
    // ---- chest tube (inserted from outside in) + drain
    const ct = clamp(p.ctube);
    this.ctM.opacity = 0.85 * smooth(ct * 5); this.ct.visible = ct > 0.01; this.ctGeo.setDrawRange(0, Math.floor(this.ctN * ct / 6) * 6);
    this.drM.opacity = 0.6 * smooth((ct - 0.6) / 0.4); this.dr.visible = ct > 0.6;
    // ---- bag / disconnect: the vent hose swings away from the tube connector
    const bg = clamp(p.bag), dc = clamp(p.disc), away = smooth(Math.max(bg, dc));
    this.vent.position.set(1.6 * away, 0.6 * away, 1.0 * away);
    if (bg > 0.01) this.ventM.opacity *= 1 - 0.75 * smooth(bg);
    this.bagM.opacity = 0.75 * smooth(bg) * clamp(p.bagA); this.bagG.visible = bg > 0.01;
    this.bagG.position.copy(this.bagBase).add(this._b.set(0, 0, 1.6 * (1 - smooth(bg))));
    const sq = 1 - 0.32 * w * bg; this.bagBody.scale.set(sq, 1, sq);
    // ---- trapped air dots
    let nt = 0;
    if (trap > 0.01) for (let i = 0; i < this.nT; i++) {
      if (hash(i + 71) > trap) continue; const q = this.tP[i], s = (1 + 0.14 * trap);
      this._a.set((q.x > 0 ? 2.45 : -2.45) + (q.x - (q.x > 0 ? 2.45 : -2.45)) * s + 0.1 * Math.sin(t + i), q.y * s - 0.25 * trap + 0.1 * Math.cos(t * 0.8 + i), q.z * s);
      this.tAir.setPos(nt, this._a); this.tAir.alpha[nt] = 0.5 + 0.25 * Math.sin(t * 1.1 + i * 0.7); this.tAir.size[nt] = 0.2 + 0.1 * hash(i + 5); nt++;
    }
    this.tAir.commit(nt);
    // ---- puff of trapped air out of the open tube
    let nu = 0; const pu = clamp(p.puff);
    if (pu > 0.01) for (let i = 0; i < this.nU; i++) {
      this.pfU[i] += dt * 0.6 * this.pfS[i]; if (this.pfU[i] > 1) this.pfU[i] -= 1; if (hash(i + 31) > pu) continue;
      this.puffC[i % 2].sample(this.pfU[i], this._a); this._a.x += 0.15 * Math.sin(i + t * 2);
      this.pf.setPos(nu, this._a); this.pf.alpha[nu] = 0.85 * Math.min(1, this.pfU[i] * 6) * (1 - smooth((this.pfU[i] - 0.85) / 0.15)); this.pf.size[nu] = 0.2 + 0.08 * hash(i); nu++;
    }
    this.pf.commit(nu);
    // ---- ventilator screen (billboard)
    const vs = clamp(p.vscreen); this.vsM.opacity = 0.96 * vs;
    const wasVis = this.vs.visible; this.vs.visible = vs > 0.01;
    // portrait: a bigger screen, a little lower (clear of the HUD card)
    const por = ctx.camera && ctx.camera.aspect < 1;
    this.vs.scale.setScalar(por ? 1.35 : 1); this.vs.position.set(5.4, por ? 7.6 : 8.6, 4.0);
    // a new patient on a scene cut (PEEP / VT jump) or the screen shown again: don't keep the old trace
    const sig = Math.round(p.peep) + '/' + Math.round(p.vtml);
    if ((this._sig && sig !== this._sig) || (this.vs.visible && !wasVis)) this.reset(t);
    this._sig = sig; this._lt = t;
    if (this.vs.visible) { if (ctx.camera) this.vs.quaternion.copy(ctx.camera.quaternion); this.drawScreen(dt, t); }
  }
}
registerActor('mvcChest', (c, x) => new MvcChest(c, x));
