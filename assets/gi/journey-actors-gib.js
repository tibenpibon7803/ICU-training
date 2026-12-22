/*!
 * GI hemorrhage actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/gi/journey-actors-gib.js';   // also loads the cardio actors (hfBody)
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 * Small signs always face the camera: lime H+ = stomach acid, teal OCT = octreotide.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   gibBody   the heart-failure hologram body (hfBody: every hfBody param and anchor still works) plus a stomach and bowel:
 *             blood (0..1 blood level in the stomach), black (0..1 dark stool in the bowel). extra anchors: stomach, bowel, skin, wrist
 *   gibWall   the stomach wall, cut open. mucus (0..1 gel height), gap (0..1 gel missing over the ulcer), acid (0..1), pill (0..1 two pain
 *             pills sink onto the wall), ulcer (0..1 crater depth; 1 = it reaches the artery), jet (0..1 blood shooting out), clot (0..1),
 *             scope (0..1 endoscope comes in), clip (0..1 clip comes down and closes), flow (cell speed in the artery)
 *             anchors: center, gel, surface, ulcer, artery, acid, clip
 *   gibTract  esophagus, stomach, bowel, liver and the veins between them. blood, black, stiff (0..1 scarred, knobby liver),
 *             back (0..1 pressure backing up), varix (0..1 swollen veins in the esophagus), burst (0..1), scope (0..1), band (0..1),
 *             oct (0..1 octreotide in the gut vessels)
 *             anchors: center, stomach, bowel, liver, portal, varix, esophagus
 *   gibBags   IV bags. blood (0..1), oct (0..1). anchors: blood, oct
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
const SIGN = { acid: { bg: '#7fae12', hi: '#e6ff8a', ink: '#1c2a00', text: 'H⁺' }, oct: { bg: '#0fae9a', hi: '#8ff5e6', ink: '#06322c', text: 'OCT' } };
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
/* liquid: the same shape, cut off above a level (own coordinates), so it looks filled */
function liquidMat(color, emissive) {
  const m = solid(color, emissive, 0.7, { side: THREE.DoubleSide, roughness: 0.18, clearcoat: 1 }), u = m.userData.u = { uLevel: { value: -99 }, uTime: { value: 0 } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc; uniform float uLevel; uniform float uTime;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat lv = uLevel + 0.06 * sin(vLoc.x * 3.0 + uTime * 2.0); if (vLoc.y > lv) discard;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (!gl_FrontFacing) totalEmissiveRadiance += vec3(0.32, 0.02, 0.03); totalEmissiveRadiance += vec3(0.35, 0.03, 0.04) * smoothstep(0.16, 0.0, lv - vLoc.y);');
  };
  return m;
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
/* flexible endoscope: black tube with a bright tip */
function scopeMesh(curve, r) {
  const g = new THREE.Group(), m = solid('#1c2430', '#0a1018', 0.6, { roughness: 0.4 });
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 80, r, 18, false), m));
  const tip = curve.getPointAt(1), tan = curve.getTangentAt(1), cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.08, r * 1.08, r * 0.9, 24), solid('#8a98a8', '#2a3440', 0.5)); cap.position.copy(tip); cap.quaternion.setFromUnitVectors(UP, tan); g.add(cap);
  const l = new THREE.Mesh(new THREE.SphereGeometry(r * 0.42, 18, 14), new THREE.MeshBasicMaterial({ color: '#f4fbff' })); l.position.copy(tip).addScaledVector(tan, r * 0.5); g.add(l);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3.4, r * 8, 28, 1, true), new THREE.MeshBasicMaterial({ color: '#bfe4ff', transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  cone.position.copy(tip).addScaledVector(tan, r * 4.4); cone.quaternion.setFromUnitVectors(UP, tan.clone().negate()); g.add(cone);
  return g;
}

/* ============================================================ stomach + bowel shape (shared by body and tract) */
const STOM = crv([[1.5, 4.0, 0], [2.45, 3.1, 0], [2.7, 1.5, 0], [2.1, -0.2, 0], [0.8, -1.35, 0], [-0.75, -1.35, 0]]);
const SR = (u) => (u < 0.2 ? Math.sqrt(Math.max(0, 1 - Math.pow(1 - u / 0.2, 2))) * 1.62 + 0.001 : lerp(1.62, 1.5, (u - 0.2) / 0.25) * (u < 0.45 ? 1 : 1) * (u > 0.45 ? lerp(1, 0.3, smooth((u - 0.45) / 0.55)) : 1));
const BOWEL = crv([[-0.75, -1.35, 0], [-1.9, -1.15, 0], [-2.7, -2.2, 0.1], [-2.3, -3.6, 0.2], [-0.6, -4.0, 0.3], [1.8, -3.9, 0.3], [3.2, -4.7, 0.3], [2.0, -5.7, 0.35], [-0.6, -5.5, 0.35], [-2.8, -6.2, 0.3], [-1.6, -7.3, 0.3], [1.2, -7.2, 0.3]]);
class Gut {
  constructor(group, op = 0.34) {
    this.wallM = solid('#f0a0a8', '#5a1822', 0.55, { transparent: true, opacity: op, depthWrite: false, side: THREE.FrontSide, sheen: 1, sheenColor: new THREE.Color('#ffd0d8') });
    this.stom = new THREE.Mesh(tubeR(STOM, SR, 110, 44), this.wallM); this.stom.renderOrder = 4; group.add(this.stom);
    this.liqM = liquidMat('#a00414', '#6a0008'); this.liq = new THREE.Mesh(tubeR(STOM, (u) => SR(u) * 0.96, 110, 44), this.liqM); group.add(this.liq);
    this.bw = new THREE.Mesh(tubeR(BOWEL, (u) => 0.44 + 0.03 * Math.sin(u * 90), 260, 18), this.wallM); this.bw.renderOrder = 4; group.add(this.bw);
    this.T = new CurveTable(BOWEL, 200); this.N = 190; this.bM = solid('#1a0c0c', '#050101', 0.6, { roughness: 0.4, clearcoat: 0.35 }); this.b = inst(new THREE.SphereGeometry(1, 14, 10), this.bM, this.N); group.add(this.b);
    this.c0 = new THREE.Color('#a80a1a'); this.c1 = new THREE.Color('#140808'); this.c = new THREE.Color(); for (let i = 0; i < this.N; i++) this.b.setColorAt(i, this.c1); this.bM.color.set('#ffffff');
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.P = new THREE.Vector3(); this.s = new THREE.Vector3();
  }
  update(t, blood, black) {
    const b = clamp(blood); this.liq.visible = b > 0.01; this.liqM.userData.u.uLevel.value = lerp(-2.2, 2.9, b); this.liqM.userData.u.uTime.value = t;
    const k = clamp(black); let n = 0; for (let i = 0; i < this.N && k > 0.01; i++) {   // red as it leaves the stomach, black further down
      const u = fract(i / this.N + t * 0.012); if (u > k) continue; this.T.sample(u, this.P); this.P.x += (hash(i) - 0.5) * 0.08; this.P.y += (hash(i + 5) - 0.5) * 0.08;
      this.s.setScalar(0.5 * (0.9 + 0.2 * hash(i + 9)) * smooth((k - u) * 12)); this.m.compose(this.P, this.q, this.s); this.b.setMatrixAt(n, this.m); this.b.setColorAt(n, this.c.copy(this.c0).lerp(this.c1, smooth(u * 3.2))); n++;
    }
    this.b.count = n; this.b.visible = n > 0; this.b.instanceMatrix.needsUpdate = true; this.b.instanceColor.needsUpdate = true;
  }
}

/* ============================================================ gibBody */
class GibBody extends HfActors.HfBody {
  constructor(cfg, ctx) {
    super(cfg, ctx);
    for (const k of ['blood', 'black']) { this.defaults[k] = 0; if (this.p[k] == null) this.p[k] = 0; }
    const g = this.gutG = new THREE.Group(); g.position.set(0.02, 1.1, 0.62); g.scale.setScalar(0.36); this.group.add(g); this.gut = new Gut(g, 0.3);
    Object.assign(this.anchors, { stomach: new THREE.Vector3(1.0, 1.9, 1.1), bowel: new THREE.Vector3(-0.4, -0.7, 1.0), skin: new THREE.Vector3(-2.6, 0.6, 0.4), wrist: new THREE.Vector3(2.6, -0.2, 0.4) });
  }
  update(dt, ctx) { super.update(dt, ctx); this.gut.update(ctx.time, this.p.blood, this.p.black); }
}
registerActor('gibBody', (c, x) => new GibBody(c, x));

/* ============================================================ gibWall: the cut-open stomach wall */
const W = 24, ZF = 2.2, ZB = -7;
class GibWall extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { mucus: 1, gap: 0, acid: 0, pill: 0, ulcer: 0, jet: 0, clot: 0, scope: 0, clip: 0, flow: 5 });
    this.ctx = ctx; const r = rng(17);
    const plane = (w, h) => { const g = new THREE.PlaneGeometry(1, 1, w, h); g.attributes.position.setUsage(THREE.DynamicDrawUsage); return g; };
    this.NX = 130; this.NZ = 34;
    // upper surface (heightfield), three cut layers in front, gel on top
    this.topM = solid('#e8848c', '#5a1018', 0.55, { roughness: 0.28, clearcoat: 1, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#ffc0c8') });
    this.topG = plane(this.NX, this.NZ); this.group.add(new THREE.Mesh(this.topG, this.topM));
    this.lay = [['#f0909a', '#5a141c', 0, -1.7], ['#f6cdb4', '#6a3a28', -1.7, -4.0], ['#a83440', '#3a060c', -4.0, -5.6]].map((q) => { const g = plane(this.NX, 1), m = new THREE.Mesh(g, solid(q[0], q[1], 0.5, { roughness: 0.6, clearcoat: 0.3, side: THREE.DoubleSide })); this.group.add(m); return { g, a: q[2], b: q[3] }; });
    // glands: small dark slits in the mucosa on the cut face
    const pit = inst(new THREE.CapsuleGeometry(0.09, 0.75, 4, 10), solid('#c05260', '#4a0c16', 0.6), 54), M = new THREE.Matrix4(); this.pit = pit; this.pits = []; for (let i = 0; i < 54; i++) this.pits.push([(i - 26.5) * 0.44, -0.75 - 0.1 * hash(i), 0.7 + 0.5 * hash(i + 4)]); this.group.add(pit); this._m = M;
    this.gelM = new THREE.MeshPhysicalMaterial({ color: '#a8f0e4', emissive: '#2a8a80', emissiveIntensity: 0.55, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide });
    this.gelT = plane(this.NX, this.NZ); this.gelF = plane(this.NX, 1); [this.gelT, this.gelF].forEach((g) => { const m = new THREE.Mesh(g, this.gelM); m.renderOrder = 5; this.group.add(m); });
    // artery, lying in the cut
    const AR = 0.62; this.AY = -3.15; this.aT = new CurveTable(crv([[-13, this.AY - 0.3, ZF], [-6, this.AY, ZF], [0, this.AY + 0.12, ZF], [6, this.AY, ZF], [13, this.AY - 0.3, ZF]]), 200);
    this.aM = makeWallMaterial({ R: AR, length: this.aT.length, color: '#d01828', emissive: '#4a0008', opacity: 0.42, side: THREE.FrontSide, fresAmt: 1.1, waveLen: 9 });
    const aw = new THREE.Mesh(new THREE.TubeGeometry(this.aT.curve, 160, AR, 30, false), this.aM); aw.renderOrder = 6; this.group.add(aw);
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(this.aT.curve, 120, AR * 1.02, 24, false), solid('#6a0a14', '#2a0206', 0.8, { side: THREE.BackSide })));
    this.flow = new CellFlow({ table: this.aT, R: AR, max: 170, geo: ctx.shared.rbcGeo, mat: ctx.shared.rbcMat, scale: [0.2, 0.26], fill: 0.7, seed: 5 }); this.group.add(this.flow.mesh);
    // jet
    this.NJ = 170; this.jet = inst(ctx.shared.rbcGeo, ctx.shared.rbcMat, this.NJ); const col = new THREE.Color('#d01426'); for (let i = 0; i < this.NJ; i++) this.jet.setColorAt(i, col); this.group.add(this.jet);
    this.clot = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 36, 26), (d, o) => { const n = 1 + 0.12 * Math.sin(d.x * 6) * Math.sin(d.y * 5 + 1); return o.set(d.x * 1.05 * n, d.y * 0.62 * n, d.z * 0.7 * n); }), solid('#5a0a14', '#2a0208', 0.7, { roughness: 0.5 })); this.clot.position.set(0, -2.25, ZF - 0.1); this.group.add(this.clot);
    // two capsules with a label
    const lt = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 64' + FONT; g.fillText('NSAID', 128, 50); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    this.pills = [-2.1, 2.0].map((x, i) => {
      const g = new THREE.Group(), a = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 1.5, 10, 26), solid(i ? '#e8590c' : '#d9480f', '#7a2400', 0.5)); a.rotation.z = Math.PI / 2; g.add(a);
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.72), new THREE.MeshBasicMaterial({ map: lt, transparent: true })); l.position.z = 0.66; g.add(l); g.userData.x = x; this.group.add(g); return g;
    });
    this.acid = new Signs('acid', 44, ctx, 0.85); this.group.add(this.acid.points);
    // endoscope + clip
    this.sc = scopeMesh(crv([[9, 9.5, 1.2], [6.6, 6.2, 1.6], [3.9, 3.6, 2.0]]), 0.62); this.group.add(this.sc);
    this.cl = new THREE.Group(); const steel = solid('#dfe8f2', '#5a6a7a', 0.45, { metalness: 0.75, roughness: 0.22 });
    this.jaw = [-1, 1].map((s) => { const j = new THREE.Group(), a = new THREE.Mesh(new THREE.TubeGeometry(crv([[0, 1.9, 0], [s * 0.55, 1.1, 0], [s * 0.62, 0.25, 0], [s * 0.16, -0.35, 0]]), 24, 0.13, 10, false), steel); j.add(a); this.cl.add(j); return j; });
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.9, 18), steel); st.position.y = 2.2; this.cl.add(st); this.cl.scale.setScalar(1.15); this.group.add(this.cl);
    this.anchors = { center: new THREE.Vector3(0, 0, 0), gel: new THREE.Vector3(-4.6, 0.75, ZF), surface: new THREE.Vector3(4.4, -0.8, ZF + 0.2), ulcer: new THREE.Vector3(-1.5, -0.7, ZF + 0.2), artery: new THREE.Vector3(3.6, this.AY, ZF + 0.6), acid: new THREE.Vector3(1.8, 3.6, 1.5), clip: new THREE.Vector3(0.7, -0.6, ZF + 0.4) };
    this._P = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._ax = new THREE.Vector3(); this.key = '';
  }
  surf(x, z, u) { const d2 = x * x / 3.1 + (z - ZF) * (z - ZF) / 3.4, k = Math.exp(-Math.pow(d2, 1.6)); return 0.1 * Math.sin(x * 2.7 + z) * Math.cos(z * 2.2) * (1 - k) + 0.22 * u * Math.exp(-Math.pow(Math.sqrt(x * x + (z - ZF) * (z - ZF)) - 2.5, 2) * 2.2) - 2.55 * u * k; }
  gel(x, z, mu, gap) { return Math.max(0, 1.35 * mu * (1 - gap * Math.exp(-(x * x + (z - ZF) * (z - ZF)) / 15)) + 0.07 * mu * Math.sin(x * 1.3 + z * 0.8)); }
  shape(u, mu, gap) {
    const NX = this.NX, NZ = this.NZ, T = this.topG.attributes.position, GT = this.gelT.attributes.position, xs = (i) => (i / NX - 0.5) * W;
    for (let j = 0; j <= NZ; j++) { const f = j / NZ, z = lerp(ZF, ZB, f * f * 0.75 + f * 0.25); for (let i = 0; i <= NX; i++) { const n = j * (NX + 1) + i, x = xs(i), y = this.surf(x, z, u); T.setXYZ(n, x, y, z); GT.setXYZ(n, x, y + this.gel(x, z, mu, gap) + 0.01, z + (j ? 0 : 0.02)); } }
    this.lay.forEach((L) => { const P = L.g.attributes.position; for (let i = 0; i <= NX; i++) { const x = xs(i), s = this.surf(x, ZF, u), w = 0.1 * Math.sin(x * 0.9 + L.a); P.setXYZ(i, x, L.a === 0 ? s : Math.min(s, L.a + w), ZF); P.setXYZ(NX + 1 + i, x, Math.min(s, L.b + 0.1 * Math.sin(x * 0.9 + L.b)), ZF); } P.needsUpdate = true; L.g.computeVertexNormals(); });
    const F = this.gelF.attributes.position; for (let i = 0; i <= NX; i++) { const x = xs(i), s = this.surf(x, ZF, u); F.setXYZ(i, x, s + this.gel(x, ZF, mu, gap) + 0.01, ZF + 0.02); F.setXYZ(NX + 1 + i, x, s, ZF + 0.02); } F.needsUpdate = true;
    T.needsUpdate = GT.needsUpdate = true; this.topG.computeVertexNormals(); this.gelT.computeVertexNormals(); this.gelF.computeVertexNormals();
    let k = 0; this.pits.forEach((p) => { const s = this.surf(p[0], ZF, u); if (s < -0.35) return; this._P.set(p[0], p[1] + s, ZF); this._s.set(1, p[2], 0.5); this._m.compose(this._P, this._q.identity(), this._s); this.pit.setMatrixAt(k++, this._m); }); this.pit.count = k; this.pit.instanceMatrix.needsUpdate = true;
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._P, u = clamp(p.ulcer), mu = clamp(p.mucus), gap = clamp(p.gap), key = u.toFixed(3) + mu.toFixed(3) + gap.toFixed(3);
    if (key !== this.key) { this.key = key; this.shape(u, mu, gap); }
    const au = this.aM.userData.u; au.uPhase.value = ctx.beat.phase * TAU; au.uPulseAmp.value = 0.06; this.flow.update(dt, p.flow, Math.max(0.6, ctx.quality.cells), 1);
    // acid drifts down and is stopped by the gel; where the gel is gone it reaches the wall
    const S = this.acid, ac = clamp(p.acid); S.begin(); for (let i = 0; i < 44; i++) {
      const w = smooth((ac - i / 44) * 8); if (w < 0.02) continue; const f = fract(hash(i) + t * (0.06 + 0.05 * hash(i + 3))), near = i % 3 === 0 ? 0.3 : 1, x = (hash(i + 20) - 0.5) * 15 * near, z = ZF - 0.2 - hash(i + 30) * 2.4 * near, y0 = this.surf(x, z, u) + this.gel(x, z, mu, gap) + 0.45;
      P.set(x + 0.25 * Math.sin(t + i), lerp(5.4, y0, smooth(f * 1.25)), z + 0.35); S.add(P, 0.96 * w * ends(f, 0.1, 0.12));
    } S.end();
    this.pills.forEach((g, i) => { const v = clamp(p.pill * 1.25 - i * 0.2), o = smooth(clamp(v * 3)) * (1 - smooth((p.pill - 1.4) * 2)); g.visible = v > 0.01 && o > 0.02; g.position.set(g.userData.x, lerp(8.5, 1.9 + 0.12 * Math.sin(t * 1.6 + i), smooth(v)), ZF - 0.3); g.rotation.z = (i ? 1 : -1) * 0.22 + 0.08 * Math.sin(t + i); });
    // jet: up out of the crater, then falling to both sides
    const j = clamp(p.jet); let k = 0; for (let i = 0; i < this.NJ && j > 0.01; i++) {
      if (hash(i + 60) > j) continue; const f = fract(hash(i) + t * 0.62), pu = 0.85 + 0.25 * Math.sin(ctx.beat.phase * TAU - f * 4), vx = (hash(i + 5) - 0.5) * 5.4, vy = (8.2 + 2.4 * hash(i + 8)) * pu * (0.55 + 0.45 * j), T = f * 1.5;
      P.set(vx * T * 0.75 + (hash(i + 2) - 0.5) * 0.3, -2.35 + vy * T - 4.6 * T * T, ZF - 0.15 + (hash(i + 11) - 0.35) * 1.8 * T); const fl = this.surf(P.x, P.z, u) + 0.2; if (P.y < fl && T > 0.3) P.y = fl;
      this._ax.set(hash(i) - 0.5, hash(i + 1) - 0.5, hash(i + 2) - 0.5).normalize(); this._q.setFromAxisAngle(this._ax, t * 3 + i); this._s.setScalar(0.27 * ends(f, 0.05, 0.2)); this._m.compose(P, this._q, this._s); this.jet.setMatrixAt(k++, this._m);
    } this.jet.count = k; this.jet.visible = k > 0; this.jet.instanceMatrix.needsUpdate = true;
    const c = clamp(p.clot); this.clot.visible = c > 0.01; this.clot.scale.setScalar(Math.max(0.001, c));
    const sc = clamp(p.scope); this.sc.visible = sc > 0.01; this.sc.position.set((1 - smooth(sc)) * 6, (1 - smooth(sc)) * 6, 0);
    const cl = clamp(p.clip), dn = smooth(cl / 0.65), cz = smooth((cl - 0.65) / 0.35); this.cl.visible = cl > 0.01; this.cl.position.set(lerp(3.6, 0, dn), lerp(3.4, -1.85, dn) + 1.1 * Math.sin(dn * Math.PI), ZF + 0.25); this.jaw.forEach((q, i) => { q.rotation.z = (i ? 1 : -1) * lerp(0.42, 0.0, cz); });
  }
}
registerActor('gibWall', (c, x) => new GibWall(c, x));

/* ============================================================ gibTract: liver, veins, esophagus, stomach, bowel */
class GibTract extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { blood: 0, black: 0, stiff: 0, back: 0, varix: 0, burst: 0, scope: 0, band: 0, oct: 0 });
    const G = this.group; this.gut = new Gut(G, 0.26);
    // esophagus
    const eso = crv([[0, 11, -0.1], [0, 7.5, -0.1], [0.05, 5.4, -0.05], [0.55, 3.9, 0], [1.35, 3.1, 0]]);
    this.eso = new THREE.Mesh(tubeR(eso, () => 0.95, 90, 34), this.gut.wallM); this.eso.renderOrder = 4; G.add(this.eso);
    // liver, viewer's left: smooth and scarred shapes blended on the vertices
    const mk = (kn) => deformSphere(new THREE.SphereGeometry(1, 64, 48), (d, o) => {
      const lobe = 1 + 0.42 * Math.max(0, -d.x), kk = kn ? 0.93 + 0.15 * Math.abs(Math.sin(d.x * 9 + 1) * Math.sin(d.y * 9) * Math.cos(d.z * 8)) + 0.05 * Math.sin(d.x * 17) * Math.sin(d.y * 15 + 2) : 1, sz = kn ? 0.86 : 1;
      return o.set(d.x * 2.6 * lobe * kk * sz, d.y * 1.55 * kk * sz * (1 - 0.45 * Math.max(0, d.x)), d.z * 1.3 * kk * sz);
    });
    this.lA = mk(false); this.lB = mk(true).attributes.position; this.l0 = this.lA.attributes.position.clone(); this.liverM = solid('#8a3020', '#3a0a04', 0.7, { sheen: 1, sheenColor: new THREE.Color('#ff9a80') });
    this.liver = new THREE.Mesh(this.lA, this.liverM); this.liver.position.set(-4.3, 2.6, 0.1); this.liver.rotation.z = -0.12; G.add(this.liver); this.lk = -1; this.cL = [new THREE.Color('#8a3020'), new THREE.Color('#a8824a')];
    // veins (blue-violet): portal vein into the liver, side branch up to the esophagus
    const V = this.V = {}, vein = (id, pts, R, zz) => { const T = new CurveTable(crv(pts), 140), m = makeWallMaterial({ R, length: T.length, color: '#4a48c0', emissive: '#12104a', fres: '#8a8aff', pulseCol: '#a0a0ff', opacity: 0.8, side: THREE.FrontSide, fresAmt: 0.8, waveLen: 5 }); const w = new THREE.Mesh(new THREE.TubeGeometry(T.curve, 110, R, 20, false), m); w.renderOrder = zz || 6; G.add(w); V[id] = { T, m, R }; };
    vein('portal', [[0.6, -6.6, 1.3], [0.1, -4.6, 1.5], [-0.9, -2.2, 1.5], [-2.0, 0.2, 1.4], [-3.3, 1.7, 1.0]], 0.34);
    vein('side', [[-1.2, -1.5, 1.5], [-0.5, 0.2, 1.7], [0.1, 1.8, 1.6], [0.25, 3.2, 1.3], [0.1, 4.4, 1.05]], 0.2);
    vein('splen', [[5.0, 1.0, -0.6], [3.9, -0.6, 0.6], [1.6, -1.6, 1.8], [-0.4, -2.4, 1.6]], 0.2);
    // varices: winding veins on the inside of the lower esophagus
    this.vx = [-0.55, 0.05, 0.6].map((x0, i) => {
      const pts = []; for (let k = 0; k <= 9; k++) { const f = k / 9, y = lerp(3.9, 8.0 - 0.5 * i, f); pts.push([x0 + 0.34 * Math.sin(k * 1.9 + i * 2) + (y < 4.6 ? 0.35 * (4.6 - y) : 0), y, 0.55 + 0.18 * Math.cos(k * 1.5 + i)]); }
      const T = new CurveTable(crv(pts), 140), R = 0.2, m = makeWallMaterial({ R, length: T.length, color: '#6a3ac8', emissive: '#240a5a', fres: '#c08aff', side: THREE.FrontSide, fresAmt: 0.9, waveLen: 3 }); const w = new THREE.Mesh(new THREE.TubeGeometry(T.curve, 150, R, 20, false), m); G.add(w); return { m, w };
    });
    this.BP = new THREE.Vector3(0.12, 5.6, 1.15);
    this.back = new Swarm(ctx, [V.side.T.curve, V.side.T.curve, V.portal.T.curve], 90, '#ff8ad8', 0.34, 3); G.add(this.back.g.points);
    this.fwd = new Swarm(ctx, [V.portal.T.curve, V.splen.T.curve], 60, '#9ab0ff', 0.28, 40); G.add(this.fwd.g.points);
    this.NJ = 130; this.jet = inst(ctx.shared.rbcGeo, ctx.shared.rbcMat, this.NJ); const col = new THREE.Color('#d01426'); for (let i = 0; i < this.NJ; i++) this.jet.setColorAt(i, col); G.add(this.jet);
    this.oct = new Signs('oct', 16, ctx, 0.95); G.add(this.oct.points);
    this.sc = scopeMesh(crv([[-0.2, 14, 0.2], [-0.2, 11, 0.2], [-0.1, 8.6, 0.25]]), 0.42); G.add(this.sc);
    // rubber bands: a ring round a knuckle of vein
    const bM = solid('#1864ff', '#0a2a9a', 0.8, { roughness: 0.4 }), knM = solid('#7a4ad8', '#2a0a6a', 0.6); this.bands = [[-0.45, 6.7], [0.3, 5.75], [-0.2, 4.9]].map((q) => { const g = new THREE.Group(), r = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.13, 14, 36), bM), k = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 18), knM); k.position.z = 0.34; g.add(r, k); g.position.set(q[0], q[1], 0.95); G.add(g); return g; });
    this.anchors = { center: new THREE.Vector3(0, 2, 0), stomach: new THREE.Vector3(3.6, 1.6, 1.4), bowel: new THREE.Vector3(1.6, -5.8, 0.9), liver: new THREE.Vector3(-5.2, 3.6, 1.2), portal: new THREE.Vector3(-1.5, -0.8, 1.8), varix: new THREE.Vector3(0.7, 6.4, 1.2), esophagus: new THREE.Vector3(0.8, 8.2, 0.6), burst: this.BP };
    this._P = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._m = new THREE.Matrix4(); this._ax = new THREE.Vector3();
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, P = this._P, st = clamp(p.stiff), bk = clamp(p.back), bd = clamp(p.band), vx = clamp(p.varix) * (1 - 0.72 * bd);
    this.gut.update(t, p.blood, p.black);
    if (Math.abs(st - this.lk) > 0.004) { this.lk = st; const a = this.lA.attributes.position; for (let i = 0; i < a.count; i++) a.setXYZ(i, lerp(this.l0.getX(i), this.lB.getX(i), st), lerp(this.l0.getY(i), this.lB.getY(i), st), lerp(this.l0.getZ(i), this.lB.getZ(i), st)); a.needsUpdate = true; this.lA.computeVertexNormals(); this.liverM.color.copy(this.cL[0]).lerp(this.cL[1], st); }
    const set = (v, k, gl) => { const u = v.m.userData.u; u.uScale.value = k; u.uPhase.value = ctx.beat.phase * TAU; u.uPulseAmp.value = 0.03 + 0.05 * bk; u.uFresAmt.value = 0.7 + 0.7 * gl; };
    set(this.V.portal, 1 + 0.75 * bk, bk); set(this.V.splen, 1 + 0.5 * bk, bk); set(this.V.side, 0.7 + 1.1 * bk, bk);
    this.vx.forEach((v, i) => { set(v, 0.45 + 1.75 * vx * (1 + 0.04 * Math.sin(t * 3 + i)), vx); v.w.visible = p.varix > 0.02; });
    this.back.update(dt, 3.0, bk * 0.95); this.fwd.update(dt, 2.4 * (1 - 0.6 * bk), 0.7 * (1 - 0.55 * bk));
    const j = clamp(p.burst); let k = 0; for (let i = 0; i < this.NJ && j > 0.01; i++) {
      if (hash(i + 60) > j) continue; const f = fract(hash(i) + t * 0.55), T = f * 1.35, vz = 1.2 + 1.6 * hash(i + 4), vxx = (hash(i + 5) - 0.5) * 2.6;
      P.set(this.BP.x + vxx * T, this.BP.y + (1.6 + hash(i + 8) * 1.4) * T - 3.4 * T * T, this.BP.z + vz * T); this._ax.set(hash(i) - 0.5, hash(i + 1) - 0.5, hash(i + 2) - 0.5).normalize(); this._q.setFromAxisAngle(this._ax, t * 3 + i); this._s.setScalar(0.27 * ends(f, 0.05, 0.25)); this._m.compose(P, this._q, this._s); this.jet.setMatrixAt(k++, this._m);
    } this.jet.count = k; this.jet.visible = k > 0; this.jet.instanceMatrix.needsUpdate = true;
    const O = this.oct, oc = clamp(p.oct); O.begin(); for (let i = 0; i < 16; i++) { const w = smooth((oc - i / 16) * 7); if (w < 0.02) continue; const C = i % 2 ? this.V.portal.T : this.V.splen.T, f = fract(hash(i + 90) + t * 0.05); C.sample(f, P); P.z += 0.9; P.x += (hash(i) - 0.5) * 0.7; O.add(P, 0.96 * w * ends(f)); } O.end();
    const sc = clamp(p.scope); this.sc.visible = sc > 0.01; this.sc.position.y = (1 - smooth(sc)) * 6;
    this.bands.forEach((g, i) => { const a = smooth((bd * 1.15 - i * 0.3) * 4); g.visible = a > 0.01; g.children[0].scale.setScalar(lerp(1.9, 1, a)); g.children[1].scale.setScalar(Math.max(0.001, a * lerp(1, 0.72, smooth((bd - 0.8) * 5)))); g.children[1].position.z = 0.34; });
  }
}
registerActor('gibTract', (c, x) => new GibTract(c, x));

/* ============================================================ gibBags */
class GibBags extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { blood: 0, oct: 0 });
    const tex = (a, bg) => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 256, 128); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let px = 56; do { g.font = '800 ' + px + FONT; px -= 2; } while (g.measureText(a).width > 232); g.fillText(a, 128, 66); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
    const mk = (pos, txt, bg, flu) => {
      const g = new THREE.Group(); g.position.fromArray(pos); this.group.add(g);
      const ms = [new THREE.MeshPhysicalMaterial({ color: '#dcecf8', emissive: '#3a5a78', emissiveIntensity: 0.4, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.45, depthWrite: false }), solid(flu, flu, 0.35, { transparent: true, opacity: 0.85 }), new THREE.MeshBasicMaterial({ map: tex(txt, bg), transparent: true }), solid(flu, flu, 0.4, { transparent: true, opacity: 0.8 })]; ms.forEach((m) => { m.userData.o = m.opacity; });
      const body = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 40, 30), (d, o) => { const e = (v, k) => Math.sign(v) * Math.pow(Math.abs(v), k); return o.set(e(d.x, 0.55) * 1.35, e(d.y, 0.55) * 1.75, d.z * 0.55); }), ms[0]); g.add(body);
      const fl = new THREE.Mesh(body.geometry, ms[1]); fl.scale.set(0.93, 0.78, 0.8); fl.position.y = -0.34; g.add(fl);
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), ms[2]); lb.position.set(0, 0, 0.72); lb.renderOrder = 10; g.add(lb);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(crv([[0, -1.7, 0], [0.05, -2.7, 0.1], [-0.05, -3.8, 0.2]]), 24, 0.09, 10, false), ms[3])); return { g, ms, y: pos[1] };
    };
    const a = cfg.blood || [-4.6, 8.4, 1.4], b = cfg.oct || [4.6, 8.4, 1.4];
    this.b = mk(a, 'RED CELLS', '#8a1020', '#c01024'); this.o = mk(b, 'OCTREOTIDE', '#0b7a6c', '#3ac8b4');
    this.anchors = { blood: new THREE.Vector3(a[0], a[1] + 1.7, a[2]), oct: new THREE.Vector3(b[0], b[1] + 1.7, b[2]) };
  }
  update() { [[this.b, this.p.blood], [this.o, this.p.oct]].forEach(([q, v]) => { v = clamp(v); q.g.visible = v > 0.01; q.ms.forEach((m) => { m.opacity = m.userData.o * v; }); q.g.position.y = q.y + 1.2 * (1 - smooth(Math.min(1, v * 2))); }); }
}
registerActor('gibBags', (c, x) => new GibBags(c, x));

export default { GibBody, GibWall, GibTract, GibBags };
