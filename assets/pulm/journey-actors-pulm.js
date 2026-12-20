/*!
 * Pulmonary actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting a journey that uses them.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/pulm/journey-actors-pulm.js';
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   airway       inside view of a tapering airway (trachea → bronchus → bronchiole) with cartilage rings, side openings
 *                and glowing O₂ flowing down.   cfg: path [[x,y,z]...], r0 (trachea radius), r1 (end radius)
 *                params: flow (air speed), o2 (particle density 0..1), breath (0..1 swell with each breath), glow
 *                anchors: center, carina, end           rail curves: 'trunk'
 *   ardsAlv      cluster of alveoli on a capillary net, with every ARDS stage as a channel.
 *                params: o2 (O₂ crossing into blood), flow (blood), inflame (capillary inflamed, neutrophils, cytokines),
 *                leak (protein-rich fluid crossing into the alveoli), flood (alveolar fluid, dependent sacs first),
 *                surf (surfactant film 0..1), hyaline (hyaline membranes 0..1), collapse (0..1 share of sacs collapsed,
 *                dependent sacs first), breath (0..1 ventilator breaths), vt (0..1 breath size: 1 = large tidal volume),
 *                strain (0..1 overdistension glow + micro-tears on the open sacs), peep (0..1: open sacs stay a bit fuller at end-expiration), rate (breaths/min),
 *                perf (0..1 capillary perfusion, default 1; < 1 = grey, empty capillaries and O₂ that stays in the sac: PE dead space)
 *                anchors: center, cap, wall, fluid, hyaline, surf, collapsed, open, neutro, shunt, o2
 *   proneLungs   patient (translucent torso, spine, heart) with both lungs; the dependent region is dense (consolidated,
 *                gravity-driven). Turning prone moves the dense region: the large dorsal region reopens.
 *                params: dep (0..1 consolidation), prone (0 supine → 1 prone), breath, aer (0..1 air glow in open lung)
 *                anchors: center, dorsal, ventral, dependent, heart, bed
 * EXPORTS  ArdsAlv (class) and breathWave(t, rate), for actor modules that extend them (journey-actors-arf.js).
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';

const { BaseActor, registerActor } = Journey;
const { CurveTable, GlowPoints, rng, canvasTex, randDir, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* tube with a radius that varies along the curve; uv = (around, along) so horizontal stripes = rings */
function taperTube(curve, nL, nR, rFn) {
  const fr = curve.computeFrenetFrames(nL, false), P = new THREE.Vector3(), Nn = new THREE.Vector3();
  const pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i <= nL; i++) {
    const u = i / nL; curve.getPointAt(u, P); const r = rFn(u), N = fr.normals[i], B = fr.binormals[i];
    for (let j = 0; j <= nR; j++) {
      const a = j / nR * TAU;
      Nn.copy(N).multiplyScalar(-Math.cos(a)).addScaledVector(B, Math.sin(a)).normalize();
      pos.push(P.x + Nn.x * r, P.y + Nn.y * r, P.z + Nn.z * r); nor.push(Nn.x, Nn.y, Nn.z); uv.push(j / nR, u);
    }
  }
  for (let i = 0; i < nL; i++) for (let j = 0; j < nR; j++) {
    const a = i * (nR + 1) + j, b = a + nR + 1; idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
}
function ringTexture(size = 256) {
  return canvasTex(size, (g, S) => {
    g.fillStyle = '#5a5a5a'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 4; i++) {
      const y = (i + 0.5) / 4 * S, gr = g.createLinearGradient(0, y - S / 10, 0, y + S / 10);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, y - S / 10, S, S / 5);
    }
    const r = rng(41);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},0.05)`; g.beginPath(); g.arc(r() * S, r() * S, 2 + r() * 7, 0, TAU); g.fill(); }
  });
}
function mottleTexture(seed, size = 256) {
  return canvasTex(size, (g, S) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, S, S); const r = rng(seed);
    for (let i = 0; i < 140; i++) {
      const x = r() * S, y = r() * S, rad = (0.03 + r() * 0.12) * S, a = 0.25 + r() * 0.5;
      for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
        gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y + dy, rad, 0, TAU); g.fill();
      }
    }
  });
}
/* one shared "vent breath" waveform: 0 at end-expiration → 1 at end-inspiration (I:E about 1:2) */
function breathWave(t, rate) {
  const T = 60 / Math.max(4, rate), ph = (t % T) / T;
  if (ph < 0.33) return smooth(ph / 0.33);
  return 1 - smooth((ph - 0.33) / 0.45);
}

/* ============================================================ airway */
class Airway extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { flow: 1, o2: 1, breath: 0.5, glow: 1, rate: 14 });
    const path = (cfg.path || [[0, 36, 0], [0, 24, 0], [0, 14, 0.3], [2.2, 7, 0.8], [5.2, 1, 1.6], [7.4, -5, 2.2], [8.6, -11, 2.6], [9.2, -16, 2.8]]).map(V3);
    const curve = new THREE.CatmullRomCurve3(path, false, 'centripetal');
    this.T = new CurveTable(curve, 500); const L = this.T.length;
    const r0 = cfg.r0 || 2.7, r1 = cfg.r1 || 0.55;
    this.rFn = (u) => lerp(r0, r1, smooth(clamp((u - 0.28) / 0.72)) * 0.75 + clamp((u - 0.28) / 0.72) * 0.25);
    const tex = ringTexture(); tex.repeat.set(3, L / 1.6);
    // side openings (fake: dark round mouths in the wall; u along, a around, s size in world units)
    const holes = cfg.holes || [[0.36, 0.22, 2.0], [0.47, 0.71, 1.4], [0.58, 0.35, 1.1], [0.69, 0.86, 0.85], [0.79, 0.5, 0.7], [0.9, 0.12, 0.5]];
    this.u = { uHoles: { value: holes.map((h) => new THREE.Vector3(h[0], h[1], h[2])) }, uLen: { value: L }, uR0: { value: r0 }, uR1: { value: r1 }, uSwell: { value: 0 } };
    const m = this.mat = new THREE.MeshPhysicalMaterial({ color: '#e7a3ad', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.6, sheenColor: new THREE.Color('#ffd0d8'), emissive: '#3c0c14', emissiveIntensity: 1, side: THREE.DoubleSide, bumpMap: tex, bumpScale: 2.2 });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vAw; uniform float uSwell;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAw = uv; transformed += normal * uSwell * (0.3 + 0.7 * uv.y) * 0.12;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vAw; uniform vec3 uHoles[6]; uniform float uLen, uR0, uR1;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float r = mix(uR0, uR1, clamp((vAw.y - 0.28) / 0.72, 0.0, 1.0));
float dk = 0.0;
for (int i = 0; i < 6; i++) {
  vec3 h = uHoles[i];
  float da = (fract(vAw.x - h.y + 0.5) - 0.5) * 6.2831853 * r;
  float dl = (vAw.y - h.x) * uLen;
  float d = length(vec2(da, dl)) / h.z;
  dk = max(dk, 1.0 - smoothstep(0.55, 1.0, d));
  totalEmissiveRadiance += vec3(0.5, 0.12, 0.16) * (smoothstep(0.75, 0.98, d) - smoothstep(0.98, 1.2, d)) * 0.6;
}
diffuseColor.rgb *= 1.0 - 0.96 * dk;`);
    };
    m.customProgramCacheKey = () => 'pulm-airway';
    this.tube = new THREE.Mesh(taperTube(curve, 420, 48, this.rFn), m); this.group.add(this.tube);
    // O2 + air motes
    this.n = 420; this.pts = new GlowPoints(this.n, ctx, { color: '#bff2ff', size: 0.22 });
    const r = rng(13); this.pu = new Float32Array(this.n); this.pa = new Float32Array(this.n); this.pr = new Float32Array(this.n); this.ps = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) { this.pu[i] = r(); this.pa[i] = r() * TAU; this.pr[i] = Math.sqrt(r()) * 0.8; this.ps[i] = 0.6 + r() * 0.8; this.pts.size[i] = 0.1 + r() * 0.22; }
    const cW = new THREE.Color('#ffffff'), cO = new THREE.Color('#7fe0ff');
    for (let i = 0; i < this.n; i++) this.pts.setColor(i, hash(i) < 0.55 ? cO : cW);
    this.group.add(this.pts.points);
    this._P = new THREE.Vector3(); this._N = new THREE.Vector3(); this._B = new THREE.Vector3();
    this.anchors.center = this.T.sample(0.5, new THREE.Vector3());
    this.anchors.carina = this.T.sample(0.36, new THREE.Vector3());
    this.anchors.end = this.T.sample(0.97, new THREE.Vector3());
  }
  rail() { return this.T; }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, w = breathWave(t, p.rate);
    this.u.uSwell.value = p.breath * w;
    this.mat.emissiveIntensity = 0.7 + 0.5 * p.glow;
    const speed = p.flow * (0.25 + 0.75 * w) * 7 / this.T.length;
    let k = 0; const P = this._P, N = this._N, B = this._B;
    for (let i = 0; i < this.n; i++) {
      this.pu[i] += dt * speed * this.ps[i]; if (this.pu[i] > 1) this.pu[i] -= 1;
      if (hash(i + 7) > p.o2) continue;
      const u = this.pu[i]; this.T.sample(u, P, N, B); const rr = this.rFn(u) * this.pr[i], a = this.pa[i] + t * 0.2;
      P.addScaledVector(N, Math.cos(a) * rr).addScaledVector(B, Math.sin(a) * rr);
      this.pts.setPos(k, P); this.pts.alpha[k] = 0.85 * Math.min(1, u * 12) * (1 - smooth((u - 0.9) / 0.1)); this.pts.size[k] = (0.1 + 0.2 * hash(i)) * (0.5 + this.rFn(u) / 5); k++;
    }
    this.pts.commit(k);
  }
}
registerActor('airway', (c, x) => new Airway(c, x));

/* ============================================================ ardsAlv */
const SAC_VS = 'varying vec3 vObj;';
class ArdsAlv extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { o2: 1, flow: 1, inflame: 0, leak: 0, flood: 0, surf: 1, hyaline: 0, collapse: 0, breath: 0, vt: 0.3, strain: 0, peep: 0, rate: 14, glow: 1, perf: 1 });
    const r = this.r = rng(97);
    const S = this.S = [
      { c: [0, 0, 0], r: 2.1 }, { c: [3.4, 0.6, 0.8], r: 1.85 }, { c: [-3.3, 0.4, 1.0], r: 1.9 }, { c: [0.6, 1.0, -3.3], r: 1.95 },
      { c: [-2.5, 3.2, -1.4], r: 1.7 }, { c: [2.6, 3.4, -1.0], r: 1.65 }, { c: [0.1, 3.9, 1.5], r: 1.6 }
    ].map((a) => ({ c: V3(a.c), r: a.r }));
    // dependent first: flood offsets and collapse order (low sacs first)
    this.fOff = [0, 0.12, 0.08, 0.22, 0.6, 0.72, 0.5];   // the top sacs (4, 5) stay nearly dry: the open "baby lung"
    this.order = [0, 2, 1, 3, 6, 4, 5];   // sac 5 and 4 (top) stay open longest = the "baby lung"
    this.rank = []; this.order.forEach((s, i) => { this.rank[s] = i; });
    this.n = S.length;
    // bronchiole + duct to the cluster
    const ductMat = new THREE.MeshPhysicalMaterial({ color: '#f0b8c4', roughness: 0.4, clearcoat: 0.5, transparent: true, opacity: 0.45, depthWrite: false, emissive: '#5a2030', emissiveIntensity: 0.8, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#ffe0e8') });
    const duct = new THREE.CatmullRomCurve3([V3([0.4, -9.5, 0.8]), V3([0.3, -6, 0.5]), V3([0, -2.2, 0])]);
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(duct, 30, 0.85, 24, false), ductMat));
    const hyTex = mottleTexture(23); hyTex.repeat.set(2, 2);
    this.sacs = S.map((a, k) => {
      const g = new THREE.Group(); g.position.copy(a.c); this.group.add(g);
      const mem = new THREE.MeshPhysicalMaterial({ color: '#f5b0c0', roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2, transparent: true, opacity: 0.3, depthWrite: false, emissive: '#6a1c30', emissiveIntensity: 0.7, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#ffe2ea'), sheenRoughness: 0.3 });
      const geo = new THREE.SphereGeometry(a.r, 44, 32);
      // crumple field for collapse (stored per vertex: random radial jitter)
      const pp = geo.attributes.position, cr = new Float32Array(pp.count);
      for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i); cr[i] = Math.sin(x * 3.1 + k) * Math.sin(y * 2.7 + 1.3 * k) * Math.sin(z * 3.3 + 0.7); }
      geo.setAttribute('aCr', new THREE.BufferAttribute(cr, 1));
      const cu = { uCr: { value: 0 } };
      mem.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, cu);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aCr; uniform float uCr;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += normal * aCr * uCr * 0.55;');
      };
      mem.customProgramCacheKey = () => 'pulm-sac';
      const mesh = new THREE.Mesh(geo, mem); g.add(mesh);
      // surfactant film (inner shell) and hyaline membrane (mottled pink lining)
      const sf = new THREE.MeshPhysicalMaterial({ color: '#cdeeff', roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false, emissive: '#5ab8ff', emissiveIntensity: 0.55, side: THREE.BackSide, sheen: 1, sheenColor: new THREE.Color('#e8fbff') });
      const sfm = new THREE.Mesh(new THREE.SphereGeometry(a.r * 0.95, 36, 24), sf); g.add(sfm);
      const hy = new THREE.MeshPhysicalMaterial({ color: '#e46ab8', roughness: 0.6, transparent: true, opacity: 0, depthWrite: false, emissive: '#a02a7a', emissiveIntensity: 0.6, side: THREE.BackSide, alphaMap: hyTex });
      const hym = new THREE.Mesh(new THREE.SphereGeometry(a.r * 0.92, 36, 24), hy); g.add(hym);
      // fluid, clipped at a level (object-space y / r)
      const fu = { uLev: { value: -2 } };
      const fm = new THREE.MeshPhysicalMaterial({ color: '#e9c25a', roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.2, transparent: true, opacity: 0.66, depthWrite: false, emissive: '#7a4a08', emissiveIntensity: 0.9, side: THREE.DoubleSide });
      const fr = a.r * 0.9;
      fm.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, fu);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + SAC_VS).replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position / ' + fr.toFixed(3) + ';');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uLev; ' + SAC_VS)
          .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vObj.y > uLev) discard;')
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.8, 0.3) * (1.0 - smoothstep(0.0, 0.1, uLev - vObj.y)) * 0.7;');
      };
      fm.customProgramCacheKey = () => 'pulm-fluid';
      const fluid = new THREE.Mesh(new THREE.SphereGeometry(fr, 36, 24), fm); fluid.renderOrder = 2; g.add(fluid);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 36), new THREE.MeshPhysicalMaterial({ color: '#ffd77a', roughness: 0.3, transparent: true, opacity: 0.55, depthWrite: false, emissive: '#b07010', emissiveIntensity: 0.7, side: THREE.DoubleSide }));
      disc.rotation.x = -Math.PI / 2; disc.renderOrder = 3; g.add(disc);
      return { g, mesh, mem, cu, sf, hy, fu, fluid, disc, fr, size: 1, open: 1, lev: -1.05, ox: 1 };
    });
    // capillary net (fixed: blood keeps flowing past collapsed sacs = shunt)
    const capGeos = [], capCurves = [], capSac = [];
    S.forEach((a, k) => {
      for (let q = 0; q < 8; q++) {
        const u0 = randDir(r), u1 = randDir(r).add(u0).normalize(), u2 = randDir(r).add(u1).normalize(), pts = [];
        for (let s = 0; s <= 12; s++) { const f = s / 12; const v = f < 0.5 ? u0.clone().lerp(u1, f * 2) : u1.clone().lerp(u2, (f - 0.5) * 2); pts.push(v.normalize().multiplyScalar(a.r * 1.05).add(a.c)); }
        const cc = new THREE.CatmullRomCurve3(pts); capCurves.push(cc); capSac.push(k);
        const tg = new THREE.TubeGeometry(cc, 30, 0.08, 7, false); capGeos.push(tg);
      }
    });
    this.capMat = new THREE.MeshPhysicalMaterial({ color: '#5a0a16', emissive: '#ff2a20', emissiveIntensity: 0.12, transparent: true, opacity: 0.42, depthWrite: false, roughness: 0.28, clearcoat: 1, sheen: 0.4, sheenColor: new THREE.Color('#ff7080') });
    capGeos.forEach((g) => this.group.add(new THREE.Mesh(g, this.capMat)));
    this.capCurves = capCurves; this.capSac = capSac;
    // red cells as glow points (colour = oxygenation of the sac they pass)
    this.nR = 480; this.rbc = new GlowPoints(this.nR, ctx, { color: '#ff3a30', size: 0.3, boost: 1.1 });
    this.rC = new Uint16Array(this.nR); this.rU = new Float32Array(this.nR); this.rS = new Float32Array(this.nR);
    for (let i = 0; i < this.nR; i++) { this.rC[i] = Math.floor(r() * capCurves.length); this.rU[i] = r(); this.rS[i] = 0.7 + r() * 0.6; }
    this.capPts = capCurves.map((c) => { const a = []; for (let i = 0; i <= 40; i++) a.push(c.getPointAt(i / 40)); return a; });
    // neutrophils stuck to the capillaries (inflammation)
    this.nN = 26; this.neu = new GlowPoints(this.nN, ctx, { color: '#fff3c8', size: 0.55 }); this.neuP = [];
    for (let i = 0; i < this.nN; i++) { const ci = Math.floor(r() * capCurves.length); this.neuP.push({ ci, u: r(), k: capSac[ci], ph: r() * TAU }); }
    // cytokine sparks, leak droplets, O2, surfactant dots, tear sparks
    this.nK = 140; this.cyt = new GlowPoints(this.nK, ctx, { color: '#ffb347', size: 0.12 }); this.kP = []; this.kV = []; this.kL = new Float32Array(this.nK).fill(-1); this.kN = 0; this.kAcc = 0;
    this.nL = 260; this.lk = new GlowPoints(this.nL, ctx, { color: '#ffd46a', size: 0.2 }); this.lP = []; this.lV = []; this.lL = new Float32Array(this.nL).fill(-1); this.lK = new Uint8Array(this.nL); this.lN = 0; this.lAcc = 0;
    this.nO = 240; this.o2 = new GlowPoints(this.nO, ctx, { color: '#c8f6ff', size: 0.26, boost: 1.3 }); this.oP = []; this.oV = []; this.oL = new Float32Array(this.nO).fill(-1); this.oK = new Uint8Array(this.nO); this.oN = 0; this.oAcc = 0;
    this.nT = 80; this.tear = new GlowPoints(this.nT, ctx, { color: '#ff5a3a', size: 0.25 }); this.tP = []; this.tV = []; this.tL = new Float32Array(this.nT).fill(-1); this.tN = 0; this.tAcc = 0;
    for (let i = 0; i < 260; i++) { this.kP.push(new THREE.Vector3()); this.kV.push(new THREE.Vector3()); this.lP.push(new THREE.Vector3()); this.lV.push(new THREE.Vector3()); this.oP.push(new THREE.Vector3()); this.oV.push(new THREE.Vector3()); this.tP.push(new THREE.Vector3()); this.tV.push(new THREE.Vector3()); }
    this.nS = S.length * 34; this.sfd = new GlowPoints(this.nS, ctx, { color: '#bfe9ff', size: 0.12 }); this.sD = [];
    for (let i = 0; i < this.nS; i++) this.sD.push(randDir(r));
    this.group.add(this.rbc.points, this.neu.points, this.cyt.points, this.lk.points, this.o2.points, this.tear.points, this.sfd.points);
    this._v = new THREE.Vector3(); this._w = new THREE.Vector3();
    const sacPt = (k, dir, f) => () => { const s = this.sacs[k]; return this._v.copy(dir).normalize().multiplyScalar(S[k].r * s.size * f).add(S[k].c); };
    this.anchors.center = new THREE.Vector3(0, 1.4, 0);
    this.anchors.wall = sacPt(6, V3([0.2, 0.6, 1]), 1.0);
    this.anchors.cap = () => this.capCurves[1].getPointAt(0.5, this._v);
    this.anchors.neutro = () => { const n = this.neuP[3]; return this.capCurves[n.ci].getPointAt(n.u, this._v); };
    this.anchors.fluid = () => { const s = this.sacs[0]; return this._v.set(0.3, s.lev * s.fr * s.size, S[0].r * 0.55).add(S[0].c); };
    this.anchors.hyaline = sacPt(2, V3([-0.3, 0.5, 1]), 0.92);
    this.anchors.surf = sacPt(1, V3([0.4, 0.6, 1]), 0.95);
    this.anchors.collapsed = sacPt(0, V3([0.1, -0.2, 1]), 0.6);
    this.anchors.open = sacPt(5, V3([0.4, 0.7, 0.5]), 1.0);
    this.anchors.shunt = () => this.capCurves[2].getPointAt(0.5, this._v);
    this.anchors.o2 = sacPt(6, V3([0.1, 0.8, 0.6]), 0.6);
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, r = this.r, S = this.S, n = this.n;
    const w = breathWave(t, p.rate) * clamp(p.breath);
    const amp = 0.05 + 0.3 * clamp(p.vt);
    const infl = clamp(p.inflame), strain = clamp(p.strain);
    // capillaries: inflamed = hot orange, swollen
    this.capMat.emissive.set('#ff2a20').lerp(_c1.set('#ffa030'), infl * 0.7); this.capMat.emissiveIntensity = 0.12 + 0.55 * infl;
    // perf < 1 (pulmonary embolism): capillaries empty and grey = ventilated but not perfused (dead space)
    const perf = clamp(p.perf);
    if (perf < 1) { this.capMat.emissive.lerp(_c1.set('#40465a'), 1 - perf); this.capMat.emissiveIntensity *= 0.3 + 0.7 * perf; this.capMat.color.set('#5a0a16').lerp(_c1.set('#3a3e4a'), 1 - perf); }
    else this.capMat.color.set('#5a0a16');
    // per-sac state
    this.sacs.forEach((s, k) => {
      const col = clamp(p.collapse * n - this.rank[k]);
      const fl = clamp(p.flood * 1.35 - this.fOff[k]);
      s.open = 1 - col;
      const base = lerp(1, 0.4, smooth(col)) * (1 + 0.06 * clamp(p.peep) * (1 - col));   // PEEP: open sacs stay a bit fuller
      const over = s.open > 0.5 ? strain * 0.32 : 0;
      const sz = base * (1 + (1 - col) * amp * (1 + over * 2.2) * w);
      s.size = sz; s.g.scale.setScalar(sz);
      s.g.scale.y = sz * lerp(1, 0.75, smooth(col));
      s.cu.uCr.value = smooth(col) * 0.8;
      s.mem.opacity = 0.3 + 0.2 * col;
      _c2.set('#6a1c30').lerp(_c1.set('#ff3a20'), s.open * strain * (0.4 + 0.6 * w)).lerp(_c1.set('#2a0a20'), col * 0.6);
      s.mem.emissive.copy(_c2); s.mem.emissiveIntensity = 0.7 + 0.9 * s.open * strain * w;
      s.sf.opacity = 0.22 * clamp(p.surf); s.sf.visible = p.surf > 0.01;
      s.hy.opacity = 0.75 * clamp(p.hyaline) * (0.6 + 0.4 * (1 - col)); s.hy.visible = p.hyaline > 0.01;
      const lev = lerp(-1.03, 0.3, smooth(fl)) + 0.015 * Math.sin(t * 1.7 + k);
      s.lev = lev; s.fu.uLev.value = lev; s.fluid.visible = fl > 0.005;
      const h = lev * s.fr, rad = Math.sqrt(Math.max(0, s.fr * s.fr - h * h));
      s.disc.visible = fl > 0.01 && lev > -0.98 && lev < 0.99; s.disc.position.set(0, h, 0); s.disc.scale.setScalar(Math.max(0.01, rad));
      // oxygenation of blood passing this sac: open, not flooded, membrane thin
      s.ox = clamp(s.open * (1 - 0.85 * smooth(fl)) * (1 - 0.35 * clamp(p.hyaline)) * clamp(p.o2 * 1.2));
    });
    // red cells: colour by oxygenation (dark = shunted blood)
    const sp = 0.22 * p.flow * (0.15 + 0.85 * perf);
    for (let i = 0; i < this.nR; i++) {
      this.rU[i] += dt * sp * this.rS[i]; if (this.rU[i] > 1) { this.rU[i] -= 1; this.rC[i] = Math.floor(r() * this.capCurves.length); }
      const pts = this.capPts[this.rC[i]], f = this.rU[i] * 40, j = Math.min(39, f | 0);
      this._v.lerpVectors(pts[j], pts[j + 1], f - j); this.rbc.setPos(i, this._v);
      const ox = this.sacs[this.capSac[this.rC[i]]].ox * smooth(this.rU[i] * 1.6);
      _c1.set('#5a48ff').lerp(_c2.set('#ff2a1a'), ox); this.rbc.setColor(i, _c1);
      this.rbc.alpha[i] = 0.9 * Math.min(1, this.rU[i] * 8) * Math.min(1, (1 - this.rU[i]) * 8) * (hash(i + 5) < perf ? 1 : 0); this.rbc.size[i] = 0.32 + 0.08 * hash(i);
    }
    this.rbc.commit(this.nR);
    // neutrophils
    let nn = 0;
    if (infl > 0.01) for (let i = 0; i < this.nN; i++) {
      const q = this.neuP[i]; if (hash(i + 31) > infl) continue;
      this.capCurves[q.ci].getPointAt(q.u, this._v); this.neu.setPos(nn, this._v);
      this.neu.alpha[nn] = 0.8 + 0.2 * Math.sin(t * 3 + q.ph); this.neu.size[nn] = 0.5 + 0.12 * Math.sin(t * 2 + q.ph); nn++;
    }
    this.neu.commit(nn);
    // cytokines: sparks radiating from the neutrophils
    if (infl > 0.05 && dt > 0) {
      this.kAcc += dt * 50 * infl;
      while (this.kAcc >= 1) {
        this.kAcc -= 1; const q = this.neuP[Math.floor(r() * this.nN)]; const i = this.kN; this.kN = (this.kN + 1) % this.nK;
        this.capCurves[q.ci].getPointAt(q.u, this.kP[i]); randDir(r, this.kV[i]).multiplyScalar(0.9 + r() * 0.8); this.kL[i] = 0;
      }
    }
    let nk = 0;
    for (let i = 0; i < this.nK; i++) {
      if (this.kL[i] < 0) continue; this.kL[i] += dt; const L = this.kL[i]; if (L > 1.4) { this.kL[i] = -1; continue; }
      this.kP[i].addScaledVector(this.kV[i], dt); this.cyt.setPos(nk, this.kP[i]); this.cyt.alpha[nk] = 0.9 * (1 - L / 1.4); this.cyt.size[nk] = 0.1 + 0.05 * hash(i); nk++;
    }
    this.cyt.commit(nk);
    // leak: protein-rich fluid from the capillary into the alveolus (inward), drips onto the fluid surface
    if (p.leak > 0.01 && dt > 0) {
      this.lAcc += dt * 80 * p.leak;
      while (this.lAcc >= 1) {
        this.lAcc -= 1; const ci = Math.floor(r() * this.capCurves.length), k = this.capSac[ci], i = this.lN; this.lN = (this.lN + 1) % this.nL;
        this.capCurves[ci].getPointAt(r(), this.lP[i]);
        const nrm = this._w.copy(this.lP[i]).sub(S[k].c).normalize();
        this.lV[i].copy(nrm).multiplyScalar(-(0.7 + 0.6 * r())); this.lK[i] = k; this.lL[i] = 0;
      }
    }
    let nl = 0;
    for (let i = 0; i < this.nL; i++) {
      if (this.lL[i] < 0) continue; this.lL[i] += dt; const L = this.lL[i]; if (L > 2.4) { this.lL[i] = -1; continue; }
      this.lV[i].y -= dt * 1.8; this.lV[i].multiplyScalar(1 - dt * 0.5); this.lP[i].addScaledVector(this.lV[i], dt);
      const k = this.lK[i], s = this.sacs[k], y = (this.lP[i].y - S[k].c.y) / (s.fr * s.size);
      if (s.fluid.visible && y < s.lev) { this.lL[i] = -1; continue; }
      this.lk.setPos(nl, this.lP[i]); this.lk.alpha[nl] = 0.95 * Math.min(1, L / 0.2) * (1 - smooth((L - 1.9) / 0.5)); this.lk.size[nl] = 0.15 + 0.1 * hash(i + 3); nl++;
    }
    this.lk.commit(nl);
    // O2 from the alveolar air into the capillaries (only from open, dry sacs)
    if (p.o2 > 0.01 && dt > 0) {
      this.oAcc += dt * 80 * p.o2;
      while (this.oAcc >= 1) {
        this.oAcc -= 1; const k = Math.floor(r() * n), s = this.sacs[k]; if (r() > s.ox) continue;
        const dir = randDir(r); if (dir.y < s.lev + 0.08) continue;
        const i = this.oN; this.oN = (this.oN + 1) % this.nO; this.oK[i] = k;
        this.oP[i].copy(dir).multiplyScalar(S[k].r * s.size * (0.15 + 0.4 * r())).add(S[k].c);
        this.oV[i].copy(dir).multiplyScalar(S[k].r * s.size * (0.75 + 0.3 * r()) / 1.6); this.oL[i] = 0;
      }
    }
    let no = 0;
    for (let i = 0; i < this.nO; i++) {
      if (this.oL[i] < 0) continue; this.oL[i] += dt; const L = this.oL[i]; if (L > 1.9) { this.oL[i] = -1; continue; }
      this.oP[i].addScaledVector(this.oV[i], dt);
      const k = this.oK[i], d = this._w.copy(this.oP[i]).sub(S[k].c).length() / (S[k].r * this.sacs[k].size);
      if (d > 0.9 && hash(i + 13) > perf && this._w.dot(this.oV[i]) > 0) this.oV[i].multiplyScalar(-0.8);   // dead space: no blood to take the O₂, it stays in the sac
      if (d > 1.1) { this.oL[i] = -1; continue; }
      this.o2.setPos(no, this.oP[i]); this.o2.alpha[no] = 0.95 * Math.min(1, L / 0.3) * (1 - smooth((d - 0.92) / 0.18)); this.o2.size[no] = 0.22 + 0.08 * hash(i); no++;
    }
    this.o2.commit(no);
    // overdistension micro-tears: sparks off the open sacs at peak inspiration
    if (strain > 0.05 && dt > 0 && w > 0.7) {
      this.tAcc += dt * 40 * strain;
      while (this.tAcc >= 1) {
        this.tAcc -= 1; let k = Math.floor(r() * n); if (this.sacs[k].open < 0.5) continue;
        const i = this.tN; this.tN = (this.tN + 1) % this.nT; const dir = randDir(r);
        this.tP[i].copy(dir).multiplyScalar(S[k].r * this.sacs[k].size).add(S[k].c); this.tV[i].copy(dir).multiplyScalar(1.2 + r()); this.tL[i] = 0;
      }
    }
    let nt = 0;
    for (let i = 0; i < this.nT; i++) {
      if (this.tL[i] < 0) continue; this.tL[i] += dt; const L = this.tL[i]; if (L > 0.7) { this.tL[i] = -1; continue; }
      this.tP[i].addScaledVector(this.tV[i], dt); this.tear.setPos(nt, this.tP[i]); this.tear.alpha[nt] = 1 - L / 0.7; this.tear.size[nt] = 0.2 + 0.2 * hash(i); nt++;
    }
    this.tear.commit(nt);
    // surfactant film dots on the inner wall
    let ns = 0; const sf = clamp(p.surf);
    if (sf > 0.02) for (let i = 0; i < this.nS; i++) {
      const k = Math.floor(i / 34), s = this.sacs[k]; if (hash(i + 99) > sf) continue;
      const d = this.sD[i]; if (s.fluid.visible && d.y < s.lev) continue;
      this._v.copy(d).multiplyScalar(S[k].r * 0.93 * s.size).add(S[k].c); this._v.y = S[k].c.y + d.y * S[k].r * 0.93 * s.g.scale.y;
      this.sfd.setPos(ns, this._v); this.sfd.alpha[ns] = 0.55 + 0.3 * Math.sin(t * 2 + i); this.sfd.size[ns] = 0.1; ns++;
    }
    this.sfd.commit(ns);
  }
}
registerActor('ardsAlv', (c, x) => new ArdsAlv(c, x));
export { ArdsAlv, breathWave };   // reused by assets/pulm/journey-actors-arf.js (arfAlv extends ArdsAlv)

/* ============================================================ proneLungs */
const CUT = -0.7;   // body-x of the transverse cut (feet side removed) = a CT-like section facing the camera
function lungGeometry(side) {
  // side +1 = patient's left (z > 0), -1 = right. Body long axis = x (head +x); dorsal = -y.
  const g = new THREE.SphereGeometry(1, 64, 40), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ax = x;   // -1 base .. +1 apex
    const taper = 1 - 0.55 * smooth((ax - 0.15) / 0.85);
    let yy = y * (y < 0 ? 1.18 : 0.9) * taper;            // more lung mass dorsally
    let zz = z * 0.95 * taper;
    if (z * side < 0) zz *= 0.45;                          // flat medial face
    if (side > 0 && z * side < 0 && y > -0.2 && ax < 0.3) zz *= 0.55;   // cardiac notch (left lung)
    let xx = x * 2.3;
    if (ax < -0.55) xx = -2.3 * 0.55 - (-(ax) - 0.55) * 1.2 + 0.35 * (y * y);   // dome-shaped base
    p.setXYZ(i, xx, yy * 1.05, zz * 1.15 + side * 0.95);
  }
  g.computeVertexNormals();
  return g;
}
class ProneLungs extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { dep: 0, prone: 0, breath: 0.5, aer: 1, rate: 14 });
    // bed (fixed)
    const bed = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.35, 5.2), new THREE.MeshStandardMaterial({ color: '#2a4a70', roughness: 0.7, emissive: '#0a1a30', emissiveIntensity: 0.8 }));
    bed.position.set(-0.3, -2.25, 0); this.group.add(bed);
    // rotating patient
    const body = this.body = new THREE.Group(); this.group.add(body);
    const skin = new THREE.MeshPhysicalMaterial({ color: '#9ec8ff', roughness: 0.3, transparent: true, opacity: 0.13, depthWrite: false, emissive: '#1a3a6a', emissiveIntensity: 0.6, side: THREE.DoubleSide, clearcoat: 0.6 });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(1, 5.2, 12, 40), skin); torso.rotation.z = Math.PI / 2; torso.scale.set(1.45, 1, 2.05); body.add(torso);   // capsule local y = body x; local x = depth (y), z = width
    const head = new THREE.Mesh(new THREE.SphereGeometry(1.05, 32, 24), skin); head.position.set(4.6, 0.1, 0); head.scale.set(1.05, 1, 0.92); body.add(head);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 16), skin); nose.position.set(4.7, 1.15, 0); body.add(nose);   // ventral side = +y
    // spine (dorsal, -y)
    const vMat = new THREE.MeshPhysicalMaterial({ color: '#f2ead8', roughness: 0.5, emissive: '#3a3020', emissiveIntensity: 0.6 });
    for (let i = 0; i < 13; i++) { if (-2.9 + i * 0.5 < CUT) continue; const v = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 0.42), vMat); v.position.set(-2.9 + i * 0.5, -1.22, 0); body.add(v); }
    // heart (ventral, slightly left)
    this.heartMat = new THREE.MeshPhysicalMaterial({ color: '#c01830', roughness: 0.35, clearcoat: 1, emissive: '#5a0010', emissiveIntensity: 0.8 });
    this.heart = new THREE.Mesh(new THREE.SphereGeometry(0.95, 32, 24), this.heartMat); this.heart.scale.set(1.1, 0.9, 0.85); this.heart.position.set(0.1, 0.5, 0.3); body.add(this.heart);
    // lungs with a gravity-dependent density shader (world-space)
    this.u = { uDep: { value: 0 }, uThr: { value: 0.1 }, uAer: { value: 1 }, uBr: { value: 0 }, uCy: { value: 0 }, uHalf: { value: 1.25 }, uCut: { value: CUT } };
    const mk = () => {
      const m = new THREE.MeshPhysicalMaterial({ color: '#ffb2c2', roughness: 0.55, clearcoat: 0.15, emissive: '#5a1828', emissiveIntensity: 0.8, side: THREE.DoubleSide });
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, this.u);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vObj;')
          .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz; vObj = position;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vObj; uniform float uDep, uThr, uAer, uBr, uCy, uHalf, uCut;')
          .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vObj.x < uCut) discard;')
          .replace('#include <color_fragment>', `#include <color_fragment>
float gy = (vW.y - uCy) / uHalf;            // -1 = lowest (dependent) .. +1 = top
float n = sin(vW.x * 4.1) * sin(vW.z * 3.7 + vW.y * 2.3) * 0.08;
float dense = uDep * (1.0 - smoothstep(uThr - 0.25, uThr + 0.25, gy + n));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.1, 0.005, 0.03), dense);
if (!gl_FrontFacing) diffuseColor.rgb *= 0.8;
float aer = uAer * (1.0 - dense);`)
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(0.06, 0.0, 0.015), dense) + vec3(1.0, 0.6, 0.72) * aer * (0.22 + 0.3 * uBr);')
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 1.0, dense);');
      };
      m.customProgramCacheKey = () => 'pulm-prone-lung';
      return m;
    };
    this.lungs = [-1, 1].map((sd) => { const m = new THREE.Mesh(lungGeometry(sd), mk()); body.add(m); return m; });
    body.position.y = 0;
    this._v = new THREE.Vector3(); this._q = new THREE.Quaternion();
    const loc = (x, y, z) => () => this._v.set(x, y, z).applyMatrix4(this.body.matrix);
    this.anchors.center = new THREE.Vector3(0, 0, 0);
    this.anchors.dorsal = loc(CUT + 0.05, -0.85, -1.05);
    this.anchors.ventral = loc(CUT + 0.05, 0.75, -1.05);
    this.anchors.heart = loc(-0.2, 0.75, 0.35);
    this.anchors.bed = new THREE.Vector3(-3.5, -2.1, 2.4);
    this.anchors.dependent = () => this._v.set(0.2, -1.15, -1.4).add(this.body.position);
    this.anchors.open = () => this._v.set(0.2, 1.0, -1.4).add(this.body.position);
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, pr = clamp(p.prone), w = breathWave(t, p.rate) * p.breath;
    const ang = Math.PI * smooth(pr);
    this.body.rotation.x = ang;
    this.body.position.y = Math.sin(ang) * 0.55;   // clear the bed while turning
    this.body.updateMatrix(); this.body.updateMatrixWorld(true);
    this.lungs.forEach((m) => m.scale.setScalar(1 + 0.035 * w));
    this.heart.scale.set(1.1, 0.9, 0.85).multiplyScalar(1 + 0.04 * Math.max(0, Math.sin(t * 7)));
    // dense band: supine → large dorsal region; prone → smaller ventral region (less lung mass under the heart)
    this.u.uDep.value = clamp(p.dep); this.u.uThr.value = lerp(0.12, -0.55, smooth(pr)); this.u.uAer.value = p.aer; this.u.uBr.value = w;
    this.group.updateMatrixWorld(true);
    this.u.uCy.value = this._v.set(0, this.body.position.y, 0).applyMatrix4(this.group.matrixWorld).y;
  }
}
registerActor('proneLungs', (c, x) => new ProneLungs(c, x));
