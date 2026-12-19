/*!
 * brain3d.js: a reusable 3D brain + cerebral arteries model (ES module, three.js r187 vendored in assets/vendor/three),
 * for the neurology lessons (ischaemic stroke territories, aneurysm / SAH, intracerebral haemorrhage).
 * Model: assets/3d/brain.glb + assets/3d/brain-points.json, from Z-Anatomy / BodyParts3D (CC BY-SA 4.0), prepared with
 * tools/brain3d/build_brain.py. See assets/3d/CREDITS.txt and legal.html#credits-3d.
 * The viewer core (lazy start, WebGL context handling, zoom / touch rules, render loop) is view3d.js, shared with the
 * 3D heart, aorta and lungs. The page needs the "three" import map (see modules/shock/obstructive.html).
 *
 *   import { mount, supported } from './brain3d.js';
 *   const B = mount(el, { onPick?(partId), reduced?, label?, credit?: true, creditHref?, names?: {id: text}, labels?: {key: text},
 *                         load?: () => Promise<{ scene, pts }> (another model source), onError?, onReady? });
 *   B.highlightArtery(['mca_l'])        glow arteries: ica va basilar aca acomm pcomm mca (M1 + both divisions + lenticulostriates)
 *                                       mcas mcai (MCA superior / inferior division) m1 lsa (lenticulostriate) pca sca aica pica;
 *                                       '_l' / '_r' = one side, no suffix = both; 'willis' = the circle; [] = none
 *   B.setTerritory(['mca_l'], 'ischemic' | 'at risk')   tint a territory: aca mca mcas mcai lsa (deep: lentiform + caudate)
 *                                       pca ica (= aca + mca) pica aica sca va post (posterior circulation of one side)
 *                                       with '_l' / '_r'; 'basilar' (brainstem, cerebellum, thalami, both PCA); [] = none
 *   B.setClot('mca', 'l')               clot: ica (terminal ICA) mca (M1) aca (A2) pca (P1-P2) basilar (top of the basilar:
 *                                       SCAs + both PCAs grey) va (V4); the arteries downstream turn grey; null = none
 *   B.setAneurysm('acomm' | 'pcomm' | 'mca' | 'basilar' | 'ica', { side?: 'l' | 'r', sah?: true })   saccular aneurysm at
 *                                       the site (pcomm = ICA-Pcomm junction, mca = MCA bifurcation, basilar = basilar tip),
 *                                       sah: blood in the basal cisterns + Sylvian fissures; null = none
 *   B.setBleed('putamen' | 'thalamus' | 'lobar' | 'cerebellar' | 'pons', side?)   intracerebral haematoma; null = none
 *   B.showLobes(true | ['frontal', ...]); B.showStrip(true | 'labels', side?)   lobes / motor (precentral + paracentral) and
 *                                       sensory (postcentral) strip with leg / arm / face labels on the motor strip ('labels':
 *                                       the labels only, e.g. over a territory tint; side: one hemisphere's labels)
 *   B.focus('front' | 'left' | 'right' | 'top' | 'bottom' (base view: circle of Willis) | 'back' | 'willis')
 *   B.setCase({ arteries?, territory?: {ids, style}, clot?: {artery, side}, aneurysm?: {loc, side, sah}, bleed?: {loc, side},
 *               lobes?, strip?, stripSide?, focus? })   all at once (anything left out goes back to normal; the same case keeps the view)
 *   B.state(); B.project(siteName | 'clot' | 'aneurysm' | 'bleed'); B.pickAt(x, y); B.destroy()
 * Labels: clot / aneurysm labels sit beside their anchor (away from the midline, flipped at the stage edge); labels are
 * pushed apart when they overlap. R / L markers at the stage edges (front, back, top, base views; the front and base
 * views are radiological, the top and back views are not) or "Patient's left / right side" in side views.
 * Tap / click a part (without turning the model) names it and calls onPick(partId); the see-through brain is named only
 * when no artery lies behind the tap.
 * Teaching model: territories are drawn from the atlas gyri with the usual textbook borders (they vary between people);
 * clot, aneurysm, blood and haematoma shapes are schematic.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createView, COARSE, supported as webglOK } from './view3d.js';

const MODEL = new URL('../3d/brain.glb', import.meta.url).href;
const POINTS = new URL('../3d/brain-points.json', import.meta.url).href;
const S = 10;                                       // metres -> scene units
const SIDES = ['l', 'r'];
const COL = { brain: '#efc9bf', art: '#d9302c', lit: '#ffc21a', dim: '#a7adb8', isch: '#6741d9', risk: '#f59f00', clot: '#3a0a10',
  an: '#e8590c', sah: '#7a1426', bleed: '#8f1018', edema: '#ffe066', vent: '#74c0fc', deep: '#c9a2a0', stem: '#d9aca4', cbl: '#e2b4ab',
  hov: '#1565c0', motor: '#1864ab', sensory: '#087f5b',
  lobe: { frontal: '#74c0fc', parietal: '#8ce99a', temporal: '#ffc078', occipital: '#e599f7' } };
const LOBES = ['frontal', 'parietal', 'temporal', 'occipital'];
// cortex weights in brain.glb (pack_glb: _WA = aca mcas mcai pca, _WB = frontal parietal temporal occipital, _WC = motor
// sensory); cerebellum: _WA = sca aica pica
const CTX = { aca: ['_wa', 0], mcas: ['_wa', 1], mcai: ['_wa', 2], pca: ['_wa', 3], frontal: ['_wb', 0], parietal: ['_wb', 1], temporal: ['_wb', 2],
  occipital: ['_wb', 3], motor: ['_wc', 0], sensory: ['_wc', 1] };
const CBW = { sca: 0, aica: 1, pica: 2 };
const BASE_A = 0.24, TINT_A = 0.72, TWEEN = 650;
const NAMES = {
  ica: 'Internal carotid artery', va: 'Vertebral artery', basilar: 'Basilar artery', aca: 'Anterior cerebral artery', acomm: 'Anterior communicating artery',
  pcomm: 'Posterior communicating artery', mca: 'Middle cerebral artery (M1)', lsa: 'Lenticulostriate arteries', mcas: 'MCA superior division',
  mcai: 'MCA inferior division', pca: 'Posterior cerebral artery', sca: 'Superior cerebellar artery', aica: 'Anterior inferior cerebellar artery',
  pica: 'Posterior inferior cerebellar artery', hemi: 'Cerebral hemisphere', cbl: 'Cerebellar hemisphere', mid: 'Midbrain', pons: 'Pons', med: 'Medulla',
  deep_lentiform: 'Lentiform nucleus (putamen + globus pallidus)', deep_caudate: 'Caudate nucleus', deep_thalamus: 'Thalamus', vent: 'Ventricles',
  sah: 'Subarachnoid blood (basal cisterns)', clot: 'Clot', aneurysm: 'Saccular aneurysm', bleed: 'Intracerebral haematoma'
};
const LBL = { clot: { ica: 'clot: terminal ICA', mca: 'clot: M1', aca: 'clot: ACA', pca: 'clot: PCA', basilar: 'clot: basilar', va: 'clot: vertebral' },
  an: { acomm: 'Acomm aneurysm', pcomm: 'Pcomm aneurysm', mca: 'MCA bifurcation aneurysm', basilar: 'basilar tip aneurysm', ica: 'ICA aneurysm' },
  sah: 'blood in the basal cisterns', sahSylv: 'blood in the Sylvian fissure',
  bleed: { putamen: 'putaminal bleed', thalamus: 'thalamic bleed', lobar: 'lobar bleed', cerebellar: 'cerebellar bleed', pons: 'pontine bleed' },
  leg: 'leg', arm: 'arm', face: 'face', motor: 'motor strip', sensory: 'sensory strip' };
// camera directions (scene frame: +x patient-left, +y cranial, +z anterior). Front and base views keep the patient's
// right on screen left, as in radiology.
const VIEW = { front: [0, 0.15, 1], left: [1, 0.12, 0.05], right: [-1, 0.12, 0.05], top: [0, 1, -0.22], bottom: [0, -1, 0.3], base: [0, -1, 0.3],
  back: [0, 0.15, -1], willis: [0, -1, 0.3] };
// aneurysm dome direction (atlas frame: x patient-left, -y anterior, +z cranial; 'S' = the side sign)
const AN_DIR = { acomm: [0, -1, 0.7], pcomm: ['S0.6', 0.8, -0.5], mca: ['S1', -0.2, 0.25], basilar: [0, -0.15, 1], ica: ['S-0.4', -0.3, 1] };
const MID = new Set(['basilar', 'pons']);             // midline clot / bleed sites: no side
const BLEED_R = { putamen: 0.0145, thalamus: 0.011, lobar: 0.017, cerebellar: 0.0125, pons: 0.009 };

let shared = null;
export function load() {
  if (!shared) {
    shared = Promise.all([
      new GLTFLoader().loadAsync(MODEL),
      fetch(POINTS).then(r => { if (!r.ok) throw new Error('brain-points.json HTTP ' + r.status); return r.json(); })
    ]).then(([g, pts]) => ({ scene: g.scene, pts }));
    shared.catch(() => { shared = null; });
  }
  return shared;
}
export const supported = webglOK;

function solid(c, o = {}) {
  return COARSE
    ? new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(c), roughness: .45 }, o))
    : new THREE.MeshPhysicalMaterial(Object.assign({ color: new THREE.Color(c), roughness: .38, clearcoat: .4, clearcoatRoughness: .3 }, o));
}
function ghost(c, opacity, o = {}) {
  return new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(c), roughness: .6, transparent: true, opacity, depthWrite: false }, o));
}
const clamp01 = x => Math.max(0, Math.min(1, x));
const ease = k => 1 - Math.pow(1 - clamp01(k), 3);
const sideOf = id => { const m = /_(l|r)$/.exec(id); return m ? m[1] : null; };
const baseOf = id => id.replace(/_(l|r)$/, '');
const expand = (ids, fn) => { const out = []; (ids || []).forEach(id => { const s = sideOf(id), b = s ? baseOf(id) : id; (s ? [s] : SIDES).forEach(x => fn(b, x, out)); }); return out; };

/* ---------- what a territory / artery / clot means in model parts */
const ARTERY = {                                    // lesson artery id -> vessel meshes of one side
  ica: s => ['ica_' + s], va: s => ['va_' + s], aca: s => ['aca_' + s], pcomm: s => ['pcomm_' + s], m1: s => ['mca_' + s], lsa: s => ['lsa_' + s],
  mca: s => ['mca_' + s, 'mcas_' + s, 'mcai_' + s, 'lsa_' + s], mcas: s => ['mcas_' + s], mcai: s => ['mcai_' + s], pca: s => ['pca_' + s],
  sca: s => ['sca_' + s], aica: s => ['aica_' + s], pica: s => ['pica_' + s], basilar: () => ['basilar'], acomm: () => ['acomm'],
  willis: s => ['acomm', 'basilar', 'ica_' + s, 'aca_' + s, 'mca_' + s, 'pcomm_' + s, 'pca_' + s]   // (ACA / PCA with their branches)
};
// territory id -> { ctx: cortex channels, cbl: cerebellum channels, parts: whole parts } for one side
const TERR = {
  aca: { ctx: ['aca'] }, mcas: { ctx: ['mcas'] }, mcai: { ctx: ['mcai'] }, lsa: { parts: ['deep_lentiform', 'deep_caudate'] },
  mca: { ctx: ['mcas', 'mcai'], parts: ['deep_lentiform', 'deep_caudate'] },
  ica: { ctx: ['aca', 'mcas', 'mcai'], parts: ['deep_lentiform', 'deep_caudate'] },
  pca: { ctx: ['pca'], parts: ['deep_thalamus'] },
  sca: { cbl: ['sca'], parts: ['mid'] }, aica: { cbl: ['aica'], parts: ['pons'] }, pica: { cbl: ['pica'], parts: ['med'] },
  va: { cbl: ['pica'], parts: ['med'] },
  post: { ctx: ['pca'], cbl: ['sca', 'aica', 'pica'], parts: ['mid', 'pons', 'med', 'deep_thalamus'] },
  basilar: { ctx: ['pca'], cbl: ['sca', 'aica', 'pica'], parts: ['mid', 'pons', 'deep_thalamus'] }
};
// clot -> centre line in brain-points.json + the arteries downstream that lose flow
const CLOT = {
  ica: s => ({ line: 'ica_' + s, dim: ['mca_' + s, 'mcas_' + s, 'mcai_' + s, 'lsa_' + s] }),
  mca: s => ({ line: 'mca_' + s, dim: ['mcas_' + s, 'mcai_' + s, 'lsa_' + s] }),
  aca: s => ({ line: 'aca_' + s, dim: ['aca_' + s] }),
  pca: s => ({ line: 'pca_' + s, dim: ['pca_' + s] }),
  // top of the basilar (its cranial part): no flow to the SCAs and both PCAs (a fetal Pcomm can still feed one PCA)
  basilar: () => ({ line: 'basilar', from: 0.4, dim: ['sca_l', 'sca_r', 'pca_l', 'pca_r'] }),
  va: s => ({ line: 'va_' + s, dim: ['pica_' + s] })
};

export function mount(el, opts = {}) {
  const names = Object.assign({}, NAMES, opts.names || {}), L = Object.assign({}, LBL, opts.labels || {});
  const want = { arts: [], terr: [], style: 'ischemic', clot: null, an: null, bleed: null, lobes: [], strip: false, focus: null, hover: null };
  let pts = null, parts = {}, vessels = [], labels = [], tip = null, tipT = 0, caseKey = null, H = 1.6, W = 1.6;
  let clotMesh = null, anMesh = null, bleedMesh = null, fx0 = -1e9, tw0 = -1e9, lastKey = '';
  const ray = new THREE.Raycaster(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), tmpC = new THREE.Color(), tmpC2 = new THREE.Color();
  const loadFn = opts.load || load;
  const v = createView(el, {
    what: 'brain3d', label: opts.label || 'Rotatable 3D brain and cerebral arteries', loadText: 'Loading 3D brain…',
    credit: opts.credit, creditHref: opts.creditHref, creditText: '3D brain: Z-Anatomy / BodyParts3D, CC BY-SA 4.0',
    hint: COARSE ? 'Drag sideways to turn · tap a part' : 'Drag to turn · click a part',
    autoRotate: false, reduced: opts.reduced, timeout: opts.timeout, onError: opts.onError, onReady: opts.onReady,
    camPos: [0, 0.3, 10], keepZoom: true, baseDist, load: loadFn, build, ready, frame, after: placeLabels, tap, hover,
    state: () => ({ arteries: want.arts.slice(), territory: want.terr.slice(), style: want.style, clot: want.clot, aneurysm: want.an, bleed: want.bleed,
      lobes: want.lobes.slice(), strip: want.strip, focus: want.focus, hover: want.hover, labels: labels.map(l => l.el.textContent),
      lit: vessels.filter(m => m.userData.lit).map(m => m.name), dim: vessels.filter(m => m.userData.dim).map(m => m.name),
      tinted: Object.keys(parts).filter(k => parts[k].userData.tint) })
  });
  const { stage, pinLayer, st, reduced } = v;
  pinLayer.setAttribute('aria-hidden', 'true');
  const toScene = p => { const c = pts.center; return new THREE.Vector3((p[0] - c[0]) * S, (p[2] - c[2]) * S, -(p[1] - c[1]) * S); };
  function baseDist(cam) {                          // fit the brain, vertical and horizontal
    const t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    return Math.max((H / 2 + 0.1) / t, (W / 2 + 0.12) / (t * cam.aspect)) * 1.02 + 0.5;
  }

  /* ---------- model */
  function build(_, m) {
    pts = m.pts; H = pts.size[2] * S; W = Math.max(pts.size[0], pts.size[1]) * S;
    const g = m.scene.clone(true), c = pts.center;
    g.position.set(-c[0] * S, -c[2] * S, c[1] * S); g.scale.setScalar(S);
    v.scene.add(g); g.updateMatrixWorld(true);
    const meshes = []; g.traverse(o => { if (o.isMesh) meshes.push(o); });
    const root = new THREE.Group(); v.scene.add(root);
    meshes.forEach(o => {
      const id = o.name.replace(/\.\d+$/, '');
      // bake to float geometry in scene space (positions / normals de-quantized; weights read once)
      const src = o.geometry, n = src.attributes.position.count, geo = new THREE.BufferGeometry();
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), mw = o.matrixWorld, nm3 = new THREE.Matrix3().getNormalMatrix(mw);
      for (let i = 0; i < n; i++) {
        tmp.fromBufferAttribute(src.attributes.position, i).applyMatrix4(mw); pos.set([tmp.x, tmp.y, tmp.z], i * 3);
        if (src.attributes.normal) { tmp.fromBufferAttribute(src.attributes.normal, i).applyMatrix3(nm3).normalize(); nor.set([tmp.x, tmp.y, tmp.z], i * 3); }
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      geo.setIndex(src.index ? new THREE.BufferAttribute(src.index.array.slice(), 1) : null);
      if (!src.attributes.normal) geo.computeVertexNormals();
      geo.computeBoundingSphere();
      const kind = kindOf(id), u = { id, kind, side: sideOf(id), base: baseOf(id) };
      if (kind === 'hemi' || kind === 'cbl') {            // per-vertex weights + RGBA colours (tints fade per vertex)
        u.w = {}; ['_wa', '_wb', '_wc'].forEach(a => { const at = src.attributes[a]; if (!at) return; const arr = new Float32Array(n * 4); for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) arr[i * 4 + k] = at.getComponent(i, k); u.w[a] = arr; });
        const col = new Float32Array(n * 4); geo.setAttribute('color', new THREE.BufferAttribute(col, 4));
        u.from = new Float32Array(n * 4); u.goal = new Float32Array(n * 4);
      }
      const mesh = new THREE.Mesh(geo, material(id, kind)); mesh.name = id; mesh.userData = u;
      u.baseCol = mesh.material.color.clone(); u.baseOp = mesh.material.opacity;
      mesh.renderOrder = { hemi: 6, cbl: 5, stem: 4, vent: 3, sah: 7 }[kind] || 0;
      if (kind === 'sah') mesh.visible = false;
      root.add(mesh); parts[id] = mesh;
      if (kind === 'vessel') vessels.push(mesh);
    });
    g.parent.remove(g);
    tip = document.createElement('span'); tip.className = 'a3d-tip'; tip.hidden = true; pinLayer.appendChild(tip);
  }
  function kindOf(id) {
    if (/^hemi_/.test(id)) return 'hemi';
    if (/^cbl_/.test(id)) return 'cbl';
    if (/^(mid|pons|med)_/.test(id)) return 'stem';
    if (/^deep_/.test(id)) return 'deep';
    if (id === 'vent') return 'vent';
    if (id === 'sah') return 'sah';
    return 'vessel';
  }
  function material(id, kind) {
    if (kind === 'hemi' || kind === 'cbl') return new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .62, transparent: true, depthWrite: false });
    if (kind === 'stem') return ghost(COL.stem, 0.34);
    if (kind === 'deep') return solid(COL.deep, { roughness: .55, transparent: true, opacity: 1 });
    if (kind === 'vent') return ghost(COL.vent, 0.32);
    if (kind === 'sah') return ghost(COL.sah, 0.8, { emissive: new THREE.Color('#3d0010'), emissiveIntensity: .3, roughness: .45 });
    return solid(COL.art, { roughness: .32, emissive: new THREE.Color('#000000') });
  }
  function ready() { apply(true); focusView(want.focus || 'front', true); }

  /* ---------- colours */
  function terrParts() {                            // side -> {ctx:Set, cbl:Set}, and the whole parts tinted
    const t = { l: { ctx: new Set(), cbl: new Set() }, r: { ctx: new Set(), cbl: new Set() } }, whole = new Set();
    expand(want.terr, (b, s) => { const d = TERR[b]; if (!d) return; (d.ctx || []).forEach(k => t[s].ctx.add(k)); (d.cbl || []).forEach(k => t[s].cbl.add(k)); (d.parts || []).forEach(p => whole.add(p + '_' + s)); });
    return { t, whole };
  }
  function goalColours() {
    const { t, whole } = terrParts(), tc = new THREE.Color(want.style === 'at risk' || want.style === 'risk' ? COL.risk : COL.isch), base = new THREE.Color(COL.brain);
    const lobes = new Set(want.lobes), any = want.terr.length > 0;
    Object.values(parts).forEach(m => {
      const u = m.userData;
      if (u.kind === 'hemi' || u.kind === 'cbl') {
        const g = u.goal, n = g.length / 4, ts = t[u.side];
        for (let i = 0; i < n; i++) {
          let w = 0, r, gg, b, a;
          if (u.kind === 'hemi') {
            ts.ctx.forEach(k => { w += u.w[CTX[k][0]][i * 4 + CTX[k][1]]; });
            tmpC.copy(base);
            let lw = 0;                                   // lobes / strip under the territory tint
            if (lobes.size) LOBES.forEach(k => { if (!lobes.has(k)) return; const x = u.w._wb[i * 4 + CTX[k][1]]; if (x > 0.02) { tmpC.lerp(tmpC2.set(COL.lobe[k]), clamp01(x) * 0.9); lw = Math.max(lw, x); } });
            if (want.strip === true) ['motor', 'sensory'].forEach(k => { const x = u.w._wc[i * 4 + CTX[k][1]]; if (x > 0.02) { tmpC.lerp(tmpC2.set(COL[k]), clamp01(x * 1.4)); lw = Math.max(lw, clamp01(x * 1.4)); } });
            a = BASE_A + (0.62 - BASE_A) * lw;
          } else {
            ts.cbl.forEach(k => { w += u.w._wa[i * 4 + CBW[k]]; });
            tmpC.set(COL.cbl); a = 0.3;
          }
          w = clamp01(w * 1.15);
          if (w > 0) { tmpC.lerp(tc, w); a = a + (TINT_A - a) * w; }
          if (any && w < 0.05 && u.kind === 'hemi') a *= 0.85;
          g[i * 4] = tmpC.r; g[i * 4 + 1] = tmpC.g; g[i * 4 + 2] = tmpC.b; g[i * 4 + 3] = a;
        }
        u.tint = (u.kind === 'hemi' ? ts.ctx : ts.cbl).size > 0;
      } else if (u.kind === 'stem' || u.kind === 'deep' || u.kind === 'vent') {
        u.tint = whole.has(u.id);
        // thalamic bleed (it sits inside the thalamus): the deep nuclei and ventricles fade so the haematoma shows
        const fade = want.bleed && want.bleed.loc === 'thalamus' && (u.kind === 'vent' || u.kind === 'deep');
        u.goalCol = u.tint ? tc.clone() : u.baseCol.clone(); u.goalOp = u.tint ? (u.kind === 'stem' ? 0.75 : 1) : fade ? (u.kind === 'vent' ? 0.1 : /^deep_thalamus/.test(u.id) ? 0.28 : 0.14) : u.baseOp;
        u.fromCol = m.material.color.clone(); u.fromOp = m.material.opacity;
      }
    });
  }
  function paintBrain(k) {
    Object.values(parts).forEach(m => {
      const u = m.userData;
      if (u.goal) {
        const c = m.geometry.attributes.color, a = c.array, f = u.from, g = u.goal;
        for (let i = 0; i < a.length; i++) a[i] = f[i] + (g[i] - f[i]) * k;
        c.needsUpdate = true;
      } else if (u.goalCol) { m.material.color.copy(u.fromCol).lerp(u.goalCol, k); m.material.opacity = u.fromOp + (u.goalOp - u.fromOp) * k;
        if (u.kind === 'deep') m.material.depthWrite = m.material.opacity > 0.95; }
    });
  }
  function paintVessels(t) {
    const lit = new Set(expand(want.arts, (b, s, out) => { if (ARTERY[b]) out.push(...ARTERY[b](s)); }));
    const c = want.clot && CLOT[want.clot.artery] ? CLOT[want.clot.artery](want.clot.side) : null, dim = new Set(c ? c.dim : []);
    const anim = v.isAnim(t), pulse = anim ? 0.5 + 0.5 * Math.sin(t / 260) : 0.4;
    const key = [...lit].join() + '|' + [...dim].join() + '|' + want.hover + '|' + (anim ? pulse.toFixed(2) : 's');
    if (key === lastKey) return false;
    lastKey = key;
    vessels.forEach(m => {
      const u = m.userData, mat = m.material; u.lit = lit.has(m.name); u.dim = dim.has(m.name);
      mat.color.set(u.dim ? COL.dim : u.lit ? COL.lit : COL.art);
      mat.emissive.set(m.name === want.hover ? '#0b3a75' : u.lit ? '#7a4a00' : '#000000');
      if (u.lit) mat.emissiveIntensity = 0.6 + 0.6 * pulse; else mat.emissiveIntensity = 1;
    });
    ['hemi_l', 'hemi_r', 'cbl_l', 'cbl_r'].forEach(id => { const m = parts[id]; if (m) m.material.emissive.set(id === want.hover ? '#0b2a55' : '#000000'); });
    return true;
  }

  /* ---------- clot, aneurysm, SAH, haematoma */
  function disposeObj(o) { if (!o) return; v.scene.remove(o); o.traverse(x => { if (x.isMesh) { x.geometry.dispose(); x.material.dispose(); } }); }
  function makeClot() {
    disposeObj(clotMesh); clotMesh = null;
    const c = want.clot && CLOT[want.clot.artery] ? CLOT[want.clot.artery](want.clot.side) : null; if (!c) return;
    let line = pts.lines[c.line]; if (!line || line.length < 2) return;
    if (c.from) line = line.slice(Math.floor(line.length * c.from));
    let r = 0; line.forEach(q => { r += q[3]; }); r = r / line.length * S;
    const curve = new THREE.CatmullRomCurve3(line.map(toScene));
    // drawn a little fatter than the lumen (small arteries: a clot of true size would be a few pixels)
    const geo = new THREE.TubeGeometry(curve, Math.max(12, line.length * 2), Math.max(r * 1.35, 0.022), 12, false);
    clotMesh = new THREE.Mesh(geo, solid(COL.clot, { roughness: .6, emissive: new THREE.Color('#3a0008'), transparent: true, opacity: 1, depthWrite: true }));
    clotMesh.name = 'clot'; clotMesh.renderOrder = 10; clotMesh.userData = { mid: curve.getPoint(0.5), total: geo.index.count };
    // the end caps
    [0, 1].forEach(e => { const s = new THREE.Mesh(new THREE.SphereGeometry(Math.max(r * 1.35, 0.022), 12, 8), clotMesh.material); s.position.copy(curve.getPoint(e)); s.name = 'clot'; clotMesh.add(s); });
    v.scene.add(clotMesh);
  }
  function anSite() {
    const a = want.an; if (!a) return null;
    const s = a.side || 'r', k = a.loc === 'basilar' ? 'basilar_tip' : a.loc === 'acomm' ? 'acomm' : a.loc + '_' + s;
    return pts.site[k] ? { p: pts.site[k], s } : null;
  }
  function makeAneurysm() {
    disposeObj(anMesh); anMesh = null;
    const site = anSite(); if (!site) return;
    const sg = site.s === 'l' ? 1 : -1, d0 = AN_DIR[want.an.loc] || [0, 0, 1];
    const d = d0.map(x => typeof x === 'string' ? sg * parseFloat(x.slice(1)) : x);
    const dir = new THREE.Vector3(d[0], d[2], -d[1]).normalize();          // atlas -> scene frame
    const R = (want.an.loc === 'basilar' ? 0.0042 : 0.0036) * S, at = toScene(site.p);
    const grp = new THREE.Group(); grp.name = 'aneurysm';
    const mat = solid(COL.an, { roughness: .3, emissive: new THREE.Color('#5c1a00'), emissiveIntensity: .5, transparent: true, opacity: 1, depthWrite: true });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(R, 24, 16), mat); dome.position.copy(at).addScaledVector(dir, R * 1.25); dome.scale.set(1, 1.08, 1); dome.name = 'aneurysm';
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.45, R * 0.6, R * 1.0, 16), mat); neck.position.copy(at).addScaledVector(dir, R * 0.35);
    neck.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); neck.name = 'aneurysm';
    dome.renderOrder = neck.renderOrder = 10;
    grp.add(dome, neck); grp.userData = { mid: dome.position.clone() };
    v.scene.add(grp); anMesh = grp;
  }
  function lumpy(r, seed) {
    const geo = new THREE.IcosahedronGeometry(1, 4), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { tmp.fromBufferAttribute(p, i); const k = 1 + 0.12 * Math.sin(3 * tmp.x + seed) * Math.sin(4 * tmp.y + 2 * seed) * Math.sin(3 * tmp.z + 1); p.setXYZ(i, tmp.x * k * r, tmp.y * k * r, tmp.z * k * r); }
    geo.computeVertexNormals(); return geo;
  }
  function bleedSite() {
    const b = want.bleed; if (!b) return null;
    const s = b.side || 'l', k = b.loc === 'pons' ? 'pons' : b.loc === 'cerebellar' ? 'cerebellum_' + s : b.loc + '_' + s;
    return pts.site[k] ? { p: pts.site[k], s } : null;
  }
  function makeBleed() {
    disposeObj(bleedMesh); bleedMesh = null;
    const site = bleedSite(); if (!site) return;
    const r = (BLEED_R[want.bleed.loc] || 0.012) * S, at = toScene(site.p), grp = new THREE.Group(); grp.name = 'bleed';
    const core = new THREE.Mesh(lumpy(r, 1.7), solid(COL.bleed, { roughness: .45, emissive: new THREE.Color('#3d0006'), emissiveIntensity: .6, transparent: true, opacity: 1, depthWrite: true }));
    core.renderOrder = 9;
    core.scale.set(1, 0.85, want.bleed.loc === 'putamen' ? 1.35 : 1.1); core.name = 'bleed';           // putaminal bleeds are long front-to-back
    const halo = new THREE.Mesh(lumpy(r * 1.45, 0.4), ghost(COL.edema, 0.28, { emissive: new THREE.Color('#5c4a00'), emissiveIntensity: .3 }));
    halo.scale.copy(core.scale); halo.renderOrder = 8; halo.name = 'bleed';
    grp.add(core, halo); grp.position.copy(at); grp.userData = { mid: at.clone() };
    v.scene.add(grp); bleedMesh = grp;
  }

  /* ---------- labels (HTML, projected each frame) */
  function makeLabels() {
    labels.forEach(l => l.el.remove()); labels = [];
    // pri: 3 = clot / aneurysm (beside the anchor, placed first), 2 = haematoma, 1 = blood, 0 = strip
    const lbl = (text, at, cls, sd, pri) => { const s = document.createElement('span'); s.className = 'a3d-lbl b3d-lbl ' + cls; s.textContent = text; s.style.transform = 'none'; pinLayer.appendChild(s);
      labels.push({ el: s, at, side: sd, pri: pri != null ? pri : cls === 'bleed' ? 2 : cls === 'sah' ? 1 : 0 }); };
    if (clotMesh) lbl(L.clot[want.clot.artery] || 'clot', clotMesh.userData.mid, 'clot', null, 3);
    if (anMesh) lbl(L.an[want.an.loc] || 'aneurysm', anMesh.userData.mid, 'an', null, 3);
    if (want.an && want.an.sah) {                      // away from the aneurysm label: MCA = Sylvian fissure of that side
      const a = want.an, o = a.side === 'l' ? 'r' : 'l';
      if (a.loc === 'mca') { const q = pts.site['mca_' + a.side].slice(), c = pts.center; q[0] = c[0] + (q[0] - c[0]) * 1.45; q[2] += 0.006; lbl(L.sahSylv, toScene(q), 'sah'); }
      else lbl(L.sah, toScene(pts.site[a.loc === 'acomm' || a.loc === 'ica' ? 'basilar_tip' : 'mca_' + o]), 'sah');
    }
    if (bleedMesh) lbl(L.bleed[want.bleed.loc] || 'haematoma', bleedMesh.userData.mid, 'bleed', null, 2);
    if (want.strip) SIDES.forEach(s => {
      if (want.stripSide && want.stripSide !== s) return;
      ['leg', 'arm', 'face'].forEach(k => { const p = pts.site['strip_' + k + '_' + s]; if (p) lbl(L[k], toScene(p), 'strip', s); });
    });
  }
  function placeLabels() {
    const w = stage.clientWidth, h = stage.clientHeight;
    v.cam.getWorldDirection(tmp2); const dirx = -tmp2.x, diry = -tmp2.y;      // unit vector from the brain toward the camera
    tmp.set(0, 0, 0).project(v.cam); const mx = (tmp.x + 1) / 2 * w;            // the brain's midline on screen
    const boxes = placeOri(w, h, dirx);                // the R / L markers count as taken space
    const hit = (x, y, bw, bh) => boxes.some(q => x < q[0] + q[2] + 3 && x + bw + 3 > q[0] && y < q[1] + q[3] + 2 && y + bh + 2 > q[1]);
    labels.slice().sort((a, b) => b.pri - a.pri).forEach(l => {
      // side views: strip labels of the far hemisphere hide; base view: the strip (on the vertex) is not in sight
      if (l.side) l.el.style.visibility = ((l.side === 'l' ? dirx < -0.35 : dirx > 0.35) || diry < -0.6) ? 'hidden' : '';
      tmp.copy(l.at).project(v.cam);
      l.el.classList.toggle('back', tmp.z > 1);
      const x = (tmp.x + 1) / 2 * w, y = (1 - tmp.y) / 2 * h, bw = l.el.offsetWidth || 80, bh = l.el.offsetHeight || 16;
      let left, top;
      if (l.pri === 3) {                               // beside the anchor, on the side away from the midline; flip if it would leave the stage
        left = x < mx - 4 ? x - 10 - bw : x + 10;
        if (left + bw > w - 4) left = x - 10 - bw; if (left < 4) left = x + 10;
        top = y - bh / 2;
      } else { left = x - bw / 2; top = y - bh * 1.3; }
      left = Math.max(4, Math.min(w - bw - 4, left));
      const t0 = Math.max(4, Math.min(h - bh - 4, top));
      top = t0;
      if (l.el.style.visibility !== 'hidden') {        // de-overlap: move down / up in steps until free
        for (let i = 1; i < 9 && hit(left, top, bw, bh); i++) { const d = Math.ceil(i / 2) * (bh + 3) * (i % 2 ? 1 : -1); top = Math.max(4, Math.min(h - bh - 4, t0 + d)); }
        boxes.push([left, top, bw, bh]);
      }
      l.el.style.left = left.toFixed(1) + 'px'; l.el.style.top = top.toFixed(1) + 'px';
    });
    pinLayer.classList.add('live');
  }
  // orientation: R / L markers at the stage edges (front, back, top, base); side views: which side is facing
  let oriL = null, oriR = null, oriS = null;
  function placeOri(w, h, dirx) {
    if (!oriL) {
      const mk = (c, t, ti) => { const e = document.createElement('span'); e.className = 'b3d-ori ' + c; e.textContent = t; if (ti) e.title = ti; pinLayer.appendChild(e); return e; };
      oriL = mk('lr', 'L', "patient's left"); oriR = mk('lr', 'R', "patient's right"); oriS = mk('sd', '');
    }
    v.cam.updateMatrixWorld(); const dx = v.cam.matrixWorld.elements[0];   // camera right . patient-left (+x)
    const lr = Math.abs(dirx) < 0.7;
    oriL.hidden = oriR.hidden = !lr; oriS.hidden = lr;
    if (lr) {
      const lOnLeft = dx < 0;
      oriL.style.left = lOnLeft ? '6px' : ''; oriL.style.right = lOnLeft ? '' : '6px';
      oriR.style.left = lOnLeft ? '' : '6px'; oriR.style.right = lOnLeft ? '6px' : '';
      return [[4, h / 2 - 13, 28, 26], [w - 32, h / 2 - 13, 28, 26]];
    }
    oriS.textContent = dirx > 0 ? "Patient's left side" : "Patient's right side";
    return [[4, 4, (oriS.offsetWidth || 120) + 8, 26]];
  }

  /* ---------- apply the wanted state */
  function apply(instant) {
    if (!st.ready) return;
    Object.values(parts).forEach(m => { const u = m.userData; if (u.goal) { const c = m.geometry.attributes.color.array; u.from.set(c); } });
    goalColours();
    tw0 = instant || reduced() ? -1e9 : performance.now();
    if (tw0 < 0) paintBrain(1); else paintBrain(0);
    makeClot(); makeAneurysm(); makeBleed();
    if (parts.sah) parts.sah.visible = !!(want.an && want.an.sah);
    fx0 = reduced() ? -1e9 : performance.now();
    makeLabels(); lastKey = ''; paintVessels(performance.now());
    v.animate();
  }
  function frame(_, t) {
    let need = false;
    if (t - tw0 < TWEEN + 60) { paintBrain(ease((t - tw0) / TWEEN)); need = true; }
    if (paintVessels(t)) need = true;
    const k = clamp01((t - fx0) / 700), s = 0.3 + 0.7 * ease(k);       // clot / aneurysm / haematoma grow in
    [clotMesh, anMesh, bleedMesh].forEach(o => { if (!o) return; if (o === clotMesh) { const n = Math.floor(o.userData.total / 3 * ease(k)) * 3; if (o.geometry.drawRange.count !== n) { o.geometry.setDrawRange(0, Math.max(3, n)); need = true; } o.children.forEach(c => { c.visible = k >= 1 || c === o.children[0]; }); } else { const sc = o === bleedMesh ? s : 1; if (Math.abs(o.scale.x - sc) > 1e-3) { o.scale.setScalar(sc); need = true; } } });
    if (parts.sah && parts.sah.visible) { const op = 0.8 * ease(clamp01((t - fx0) / 900)); if (Math.abs(parts.sah.material.opacity - op) > 1e-3) { parts.sah.material.opacity = op; need = true; } }
    return need;
  }
  function focusView(k, instant) {
    if (!st.ready) return;
    k = k || 'front';
    if (k === 'bottom' || k === 'base' || k === 'willis') {      // from below, centred on the circle of Willis
      const c = toScene(pts.site.willis); v.focus(new THREE.Vector3(...VIEW.bottom), instant, { aim: [c.x, c.y * 0.5, c.z * 0.6], dist: k === 'willis' ? 0.62 : 0.9 }); return;
    }
    v.focus(new THREE.Vector3(...(VIEW[k] || VIEW.front)), instant, { aim: [0, 0, 0], dist: 1 });
  }

  /* ---------- picking */
  function pick(ndc) {
    ray.setFromCamera(ndc, v.cam);
    const list = Object.values(parts).filter(m => m.visible);
    [clotMesh, anMesh, bleedMesh].forEach(o => { if (o) list.push(o); });
    const hits = ray.intersectObjects(list, true);
    if (!hits.length) return null;
    const nm = o => { while (o && !['clot', 'aneurysm', 'bleed'].includes(o.name) && !parts[o.name]) o = o.parent; return o ? o.name : null; };
    const special = hits.map(h => nm(h.object)).find(n => n === 'clot' || n === 'aneurysm' || n === 'bleed');
    if (special) return special;
    const solidHit = hits.find(h => { const k = kindOf(nm(h.object) || ''); return k === 'vessel' || k === 'deep'; });
    return nm((solidHit || hits[0]).object);
  }
  function nameOf(k) {
    if (!k) return null;
    if (names[k]) return names[k];
    const s = sideOf(k), b = baseOf(k), n = names[b]; if (!n) return null;
    return (s === 'l' ? 'Left ' : s === 'r' ? 'Right ' : '') + (s ? n.charAt(0).toLowerCase() + n.slice(1) : n);
  }
  function showTip(text, e) {
    const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    tip.textContent = text; tip.hidden = false;
    const w = tip.offsetWidth, h = tip.offsetHeight, Wd = stage.clientWidth;
    let left = x + 12; if (left + w > Wd - 4) left = x - 12 - w; left = Math.max(4, Math.min(Wd - w - 4, left));
    tip.style.left = left.toFixed(0) + 'px'; tip.style.top = Math.max(4, y - h - 10).toFixed(0) + 'px';
  }
  function tap(_, ndc, e) {
    const k = pick(ndc);
    if (!k) { clearTimeout(tipT); if (tip) tip.hidden = true; return; }
    const nm = nameOf(k);
    if (nm && e) { showTip(nm, e); clearTimeout(tipT); tipT = setTimeout(() => { tip.hidden = true; }, 1600); }
    want.hover = k; lastKey = ''; v.kick(); setTimeout(() => { if (want.hover === k) { want.hover = null; lastKey = ''; v.kick(); } }, 900);
    if (opts.onPick) opts.onPick(k);
  }
  function hover(_, ndc, e) {
    const k = pick(ndc);
    stage.style.cursor = k ? 'pointer' : '';
    if (k !== want.hover) { want.hover = k; v.kick(); }
    clearTimeout(tipT);
    const nm = nameOf(k);
    if (nm) showTip(nm, e); else tip.hidden = true;
  }
  stage.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return;
    if (tip) tip.hidden = true; if (want.hover) { want.hover = null; stage.style.cursor = ''; v.kick(); } });

  const side = s => (s === 'left' || s === 'l' ? 'l' : s === 'right' || s === 'r' ? 'r' : null);
  const set = f => { f(); caseKey = null; apply(false); return api; };
  const api = {
    highlightArtery(ids) { return set(() => { want.arts = (Array.isArray(ids) ? ids : ids ? [ids] : []).slice(); }); },
    setTerritory(ids, style) { return set(() => { want.terr = (Array.isArray(ids) ? ids : ids ? [ids] : []).slice(); want.style = style === 'at risk' || style === 'risk' ? 'at risk' : 'ischemic'; }); },
    setClot(artery, s) { return set(() => { want.clot = artery && CLOT[artery] ? { artery, side: MID.has(artery) ? null : side(s) || 'l' } : null; }); },
    setAneurysm(loc, o = {}) { return set(() => { want.an = loc ? { loc, side: side(o.side) || 'r', sah: !!o.sah } : null; }); },
    setBleed(loc, s) { return set(() => { want.bleed = loc && BLEED_R[loc] ? { loc, side: MID.has(loc) ? null : side(s) || 'l' } : null; }); },
    showLobes(ids) { return set(() => { want.lobes = ids === true ? LOBES.slice() : (ids || []).filter(k => LOBES.indexOf(k) >= 0); }); },
    showStrip(on, s) { return set(() => { want.strip = on === 'labels' ? 'labels' : !!on; want.stripSide = side(s); }); },
    setCase(c) {
      c = c || {};
      const key = JSON.stringify(c);
      if (key === caseKey) return api;
      caseKey = key;
      want.arts = (c.arteries || []).slice();
      want.terr = c.territory ? (Array.isArray(c.territory.ids) ? c.territory.ids : [c.territory.ids]).slice() : [];
      want.style = c.territory && (c.territory.style === 'at risk' || c.territory.style === 'risk') ? 'at risk' : 'ischemic';
      want.clot = c.clot && CLOT[c.clot.artery] ? { artery: c.clot.artery, side: MID.has(c.clot.artery) ? null : side(c.clot.side) || 'l' } : null;
      want.an = c.aneurysm && c.aneurysm.loc ? { loc: c.aneurysm.loc, side: side(c.aneurysm.side) || 'r', sah: !!c.aneurysm.sah } : null;
      want.bleed = c.bleed && BLEED_R[c.bleed.loc] ? { loc: c.bleed.loc, side: MID.has(c.bleed.loc) ? null : side(c.bleed.side) || 'l' } : null;
      want.lobes = c.lobes === true ? LOBES.slice() : (c.lobes || []).slice();
      want.strip = c.strip === 'labels' ? 'labels' : !!c.strip; want.stripSide = side(c.stripSide);
      want.focus = c.focus || 'front';
      if (st.ready) { apply(false); focusView(want.focus, false); }
      return api;
    },
    focus(k) { want.focus = k; focusView(k, false); return api; },
    pickAt(x, y) { return st.ready ? pick(new THREE.Vector2(x, y)) : null; },
    project(id) {                                     // tests: 'clot' | 'aneurysm' | 'bleed' | a site name -> stage pixels
      if (!st.ready) return null;
      const p = id === 'clot' ? clotMesh && clotMesh.userData.mid : id === 'aneurysm' ? anMesh && anMesh.userData.mid : id === 'bleed' ? bleedMesh && bleedMesh.userData.mid
        : pts.site[id] && toScene(pts.site[id]);
      if (!p) return null; tmp2.copy(p).project(v.cam);
      return [(tmp2.x + 1) / 2 * stage.clientWidth, (1 - tmp2.y) / 2 * stage.clientHeight];
    },
    state: v.state, destroy: v.destroy, _loop: v._loop
  };
  el.brain3d = api;
  return api;
}
