/*!
 * lungs3d.js: a reusable interactive 3D lungs model (ES module, three.js r187 vendored in assets/vendor/three).
 * Model: assets/3d/lungs.glb + assets/3d/lungs-points.json, from Z-Anatomy / BodyParts3D (CC BY-SA 4.0), prepared with
 * tools/lungs3d/build_lungs.py. See assets/3d/CREDITS.txt and legal.html#credits-3d.
 * The viewer core (lazy start, WebGL context handling, zoom / touch rules, render loop) is view3d.js, shared with the
 * 3D heart and aorta. The page needs the "three" import map (see modules/shock/obstructive.html).
 *
 *   import { mount, supported } from './lungs3d.js';
 *   const L = mount(el, { onPick?(partId), reduced?, label?, credit?: true, labels?: {key: text}, onError?, onReady? });
 *   L.highlightLobes(['rll'])                 lobes: rul rml rll (right upper / middle / lower), lul (left upper incl. the
 *                                             lingula) lll; [] = none
 *   L.collapse('r', 1)                        collapse a lung toward its hilum (0..1); the air in that pleural space shows
 *   L.shiftMediastinum('l', 1)                push the heart, great vessels, carina and trachea toward a side (0..1);
 *                                             the trachea deviates most at the top; the other lung is squeezed medially
 *   L.setClot('saddle' | 'trunk' | 'rpa' | 'lpa' | lobe id | 'seg_' + lobe id | null)   clot in the pulmonary arteries; the lung
 *                                             downstream turns grey-blue (poorly perfused) and its arteries dim. 'seg_rll' etc. = a
 *                                             small segmental clot in the distal part of that lobe's artery (the lobe is only partly
 *                                             tinted: a wedge, not the whole lobe)
 *   L.setHeart(null | 'rv' | 'effusion')      heart ghost: 'rv' = dilated right ventricle (RV strain, LV under-filled);
 *                                             'effusion' = pericardial fluid shell, heart squeezed
 *   L.setPins([{ id: 'ics2_r' | 'ics4_r' | 'ics5_r' | ..._l, kind?: 'needle' | 'tube', label? }])   chest-wall sites
 *                                             (2nd ICS midclavicular line; 4th / 5th ICS just anterior to the midaxillary
 *                                             line) with a needle or chest tube and the MCL / MAL guide lines on that side
 *   L.setFluid(null | { pattern: 'dependent' | 'hilar' | 'diffuse', amount?: 0..1, prone?: bool, labels?: bool })
 *                                             fluid-filled / collapsed lung tint (schematic). 'dependent' = ARDS: the lowest
 *                                             (gravity-dependent) lung is airless, the top is the open "baby lung"; supine =
 *                                             the back, prone = the front (less, more even); a gravity arrow shows the side.
 *                                             'hilar' = cardiogenic edema around the hila (bat wing); 'diffuse' = patchy, both lungs
 *   L.focus('front' | 'right' | 'left' | 'back' | 'top' | 'rao' | 'lao' | 'heart' | 'hilum' | 'rll' (right lower lobe, from behind) | 'side' (straight from the
 *                                             patient's right: front of the chest on screen right, back on screen left))
 *   L.setCase({ lobes?, collapse?: {side, amount}, shift?: {toward, amount}, clot?, heart?, pins?, fluid?, focus? })  all at once
 *                                             (anything left out goes back to normal); the same case again keeps the view
 *   L.state(); L.project(pinId | 'clot'); L.pickAt(x, y); L.destroy()
 * Tap / click a part (without turning the model) names it and calls onPick(partId) (lobe_rul, pa_trunk, heart_rv ...,
 *   'clot', 'fluid'); the see-through lobes are named only when nothing lies behind them.
 * Teaching model: the collapse, shift, clot and fluid shapes are schematic.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createView, COARSE, supported as webglOK } from './view3d.js';

const MODEL = new URL('../3d/lungs.glb', import.meta.url).href;
const POINTS = new URL('../3d/lungs-points.json', import.meta.url).href;
const S = 10;                                       // metres -> scene units
const LOBES = ['rul', 'rml', 'rll', 'lul', 'lll'];
const SIDE = { rul: 'r', rml: 'r', rll: 'r', lul: 'l', lll: 'l' };
const COL = { lobe: '#ec948b', lit: '#ffc21a', poor: '#8f9bbb', atel: '#b8524c', pa: '#3b5bdb', paDim: '#9aa3b8', air: '#ece3cf',
  hov: '#1565c0', clot: '#6b0f1a', rv: '#e8590c', fluid: '#f59f00', pleura: '#a5d8ff', wet: '#7a1f1f' };
const NAMES = {
  lobe_rul: 'Right upper lobe', lobe_rml: 'Right middle lobe', lobe_rll: 'Right lower lobe', lobe_lul: 'Left upper lobe (with lingula)', lobe_lll: 'Left lower lobe',
  air_trachea: 'Trachea', air_rmb: 'Right main bronchus', air_lmb: 'Left main bronchus', air_rul: 'Right upper lobe bronchi', air_rml: 'Right middle lobe bronchi',
  air_rll: 'Right lower lobe bronchi', air_lul: 'Left upper lobe bronchi', air_lll: 'Left lower lobe bronchi',
  pa_trunk: 'Pulmonary trunk', pa_r: 'Right pulmonary artery', pa_l: 'Left pulmonary artery', pa_rul: 'Right upper lobe arteries', pa_rml: 'Right middle lobe arteries',
  pa_rll: 'Right lower lobe arteries', pa_lul: 'Left upper lobe arteries', pa_lll: 'Left lower lobe arteries',
  heart_rv: 'Right ventricle', heart_lv: 'Left ventricle', heart_ra: 'Right atrium', heart_la: 'Left atrium', gv_aorta: 'Aorta', gv_svc: 'Superior vena cava',
  gv_pv: 'Pulmonary veins', fluid: 'Pericardial fluid', pleura_r: 'Right pleural space', pleura_l: 'Left pleural space', diaphragm: 'Diaphragm'
};
const LBL = { dep: 'airless, fluid-filled (dependent)', baby: 'open "baby lung"', reopen: 'back reopens', front: 'front: now dependent (less)',
  gravity: 'gravity', hilar: 'fluid around the hila', patchy: 'patchy fluid, both lungs', air: 'air in the pleural space', trachea: 'trachea deviates', clot: { saddle: 'saddle clot', trunk: 'clot: pulmonary trunk', rpa: 'clot: right PA', lpa: 'clot: left PA', lobe: 'lobar clot', seg: 'segmental clot' },
  poor: 'poorly perfused', rv: 'RV dilates', fluid: 'pericardial fluid',
  ics2: 'Needle: 2nd ICS, MCL', ics4: 'Needle: 4th–5th ICS, just anterior to MAL', ics5: 'Chest tube: 5th ICS, anterior to MAL' };
// what a tap on the clot names (by clot location)
const CLOTNAME = { saddle: 'Saddle pulmonary embolus', trunk: 'Clot in the pulmonary trunk', rpa: 'Clot in the right pulmonary artery',
  lpa: 'Clot in the left pulmonary artery', lobe: 'Clot in a lobar pulmonary artery', seg: 'Clot in a segmental pulmonary artery' };
const segOf = c => (/^seg_(rul|rml|rll|lul|lll)$/.exec(c || '') || [])[1] || null;   // 'seg_rll' -> 'rll'
// camera directions (glTF / scene frame: +x patient-left, +y cranial, +z anterior). Front views keep the patient's
// right on screen left, as in the flat drawings.
const VIEW = { front: [0, 0.08, 1], right: [-1, 0.12, 0.5], left: [1, 0.12, 0.5], back: [0, 0.1, -1], top: [0, 1, 0.3],
  rao: [-0.4, 0.1, 1], lao: [0.4, 0.1, 1], heart: [0.2, 0.1, 1], hilum: [0, 0.05, 1], side: [-1, 0.06, 0.02], rll: [-0.6, 0.1, -0.8] };
const SHIFT = 0.22, TWEEN = 900;                    // full mediastinal shift: 22 mm; state changes ease over 0.9 s

let shared = null;
export function load() {
  if (!shared) {
    shared = Promise.all([
      new GLTFLoader().loadAsync(MODEL),
      fetch(POINTS).then(r => { if (!r.ok) throw new Error('lungs-points.json HTTP ' + r.status); return r.json(); })
    ]).then(([g, pts]) => ({ scene: g.scene, pts }));
    shared.catch(() => { shared = null; });
  }
  return shared;
}
export const supported = webglOK;

function solid(c, o = {}) {
  return COARSE
    ? new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(c), roughness: .45 }, o))
    : new THREE.MeshPhysicalMaterial(Object.assign({ color: new THREE.Color(c), roughness: .4, clearcoat: .35, clearcoatRoughness: .35 }, o));
}
function ghost(c, opacity, o = {}) {
  return new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(c), roughness: .6, transparent: true, opacity, depthWrite: false }, o));
}
const clamp01 = x => Math.max(0, Math.min(1, x));
const ease = k => 1 - Math.pow(1 - clamp01(k), 3);

export function mount(el, opts = {}) {
  const names = Object.assign({}, NAMES, opts.names || {}), L = Object.assign({}, LBL, opts.labels || {});
  // wanted state (what the page asked for) and the eased current values
  const want = { lobes: [], col: { r: 0, l: 0 }, sh: 0, clot: null, heart: null, pins: [], focus: null, hover: null, fluid: null };
  const cur = { cr: 0, cl: 0, sh: 0, rv: 0, eff: 0, fade: 0, fk: 1 }, from = Object.assign({}, cur), goal = Object.assign({}, cur);
  let bounds = null, arrow = null, fluidKey = 'null';
  let tw0 = -1e9, pts = null, parts = {}, deform = [], hil = {}, latX = {}, labels = [], tip = null, tipT = 0, lastKey = '';
  let clotMesh = null, clotHalo = null, clotT0 = 0, fluid = null, pinObjs = [], guide = [], H = 3, W = 3, caseKey = null;
  const ray = new THREE.Raycaster(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  const v = createView(el, {
    what: 'lungs3d', label: opts.label || 'Rotatable 3D lungs', loadText: 'Loading 3D lungs…',
    credit: opts.credit, creditHref: opts.creditHref, creditText: '3D lungs: Z-Anatomy / BodyParts3D, CC BY-SA 4.0',
    hint: COARSE ? 'Drag sideways to turn · tap a part' : 'Drag to turn · click a part',
    autoRotate: false, reduced: opts.reduced, timeout: opts.timeout, onError: opts.onError, onReady: opts.onReady,
    camPos: [0, 0.3, 10], keepZoom: true, baseDist, load, build, ready, frame, after: placeLabels, tap, hover,
    state: () => ({ fluid: want.fluid ? Object.assign({}, want.fluid) : null, lobes: want.lobes.slice(), collapse: Object.assign({}, want.col), shift: +want.sh.toFixed(2), clot: want.clot, heart: want.heart,
      pins: want.pins.map(p => p.id), labels: labels.map(l => l.el.textContent), hover: want.hover, tween: +cur.cr.toFixed(2) + ',' + cur.cl.toFixed(2) + ',' + cur.sh.toFixed(2),
      aim: v.ctl ? v.ctl.target.toArray().map(x => +x.toFixed(2)) : null })
  });
  const { stage, pinLayer, st, reduced } = v;
  pinLayer.setAttribute('aria-hidden', 'true');      // labels are projected in no reading order; the canvas label + card text say it
  const toScene = p => { const c = pts.center; return new THREE.Vector3((p[0] - c[0]) * S, (p[2] - c[2]) * S, -(p[1] - c[1]) * S); };
  function baseDist(cam) {                          // fit the chest (lungs + heart + trachea), vertical and horizontal
    const t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    // short stages (landscape phones): start a little further out so the lower lobes and the labels fit
    const sEl = el.querySelector('.h3d-stage'), sh = sEl ? sEl.clientHeight : 0, short = sh && sh < 360 ? 1 + (360 - sh) / 360 * 0.6 : 1;
    return (Math.max((H / 2 + 0.15) / t, (W / 2 + 0.35) / (t * cam.aspect)) * 1.04 + 0.4) * short;
  }

  /* ---------- model */
  function build(_, m) {
    pts = m.pts; H = pts.size[2] * S; W = pts.size[0] * S;
    const g = m.scene.clone(true), c = pts.center;
    g.position.set(-c[0] * S, -c[2] * S, c[1] * S); g.scale.setScalar(S);
    v.scene.add(g); g.updateMatrixWorld(true);
    hil = { r: toScene(pts.hilum.r), l: toScene(pts.hilum.l) };
    const meshes = []; g.traverse(o => { if (o.isMesh) meshes.push(o); });
    const root = new THREE.Group(); v.scene.add(root);
    meshes.forEach(o => {
      const id = o.name.replace(/\.\d+$/, '');
      // bake to float geometry in scene space (the page deforms it: collapse, shift, squeeze)
      const src = o.geometry, n = src.attributes.position.count, geo = new THREE.BufferGeometry();
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), mw = o.matrixWorld, nm3 = new THREE.Matrix3().getNormalMatrix(mw);
      for (let i = 0; i < n; i++) {
        tmp.fromBufferAttribute(src.attributes.position, i).applyMatrix4(mw); pos.set([tmp.x, tmp.y, tmp.z], i * 3);
        if (src.attributes.normal) { tmp.fromBufferAttribute(src.attributes.normal, i).applyMatrix3(nm3).normalize(); nor.set([tmp.x, tmp.y, tmp.z], i * 3); }
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos.slice(), 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      geo.setIndex(src.index ? new THREE.BufferAttribute(src.index.array.slice(), 1) : null);
      if (!src.attributes.normal) geo.computeVertexNormals();
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, material(id)); mesh.name = id;
      mesh.userData = { id, pos0: pos, kind: kindOf(id), side: sideOf(id), base: mesh.material.color.clone(), baseOp: mesh.material.opacity };
      mesh.renderOrder = /^lobe_/.test(id) ? 5 : /^pleura_/.test(id) ? 6 : /^(cage|diaphragm)/.test(id) ? 7 : /^(heart|gv)/.test(id) ? 3 : 0;
      if (/^pleura_/.test(id)) mesh.visible = false;
      root.add(mesh); parts[id] = mesh;
      if (mesh.userData.kind) deform.push(mesh);
    });
    g.parent.remove(g);
    // lateral extent of each lung (for the medial squeeze when the mediastinum shifts into it)
    ['r', 'l'].forEach(s => {
      const sg = s === 'l' ? 1 : -1; let mx = 0;
      LOBES.filter(k => SIDE[k] === s).forEach(k => { const p = parts['lobe_' + k].userData.pos0; for (let i = 0; i < p.length; i += 3) mx = Math.max(mx, p[i] * sg); });
      latX[s] = mx;
    });
    // pericardial fluid: a lumpy translucent shell around the heart
    const hs = pts.heart_size, geoF = new THREE.IcosahedronGeometry(1, 5), pp = geoF.attributes.position;
    for (let i = 0; i < pp.count; i++) { tmp.fromBufferAttribute(pp, i); const k = 1 + 0.07 * Math.sin(3 * tmp.x + 1) * Math.sin(4 * tmp.y + 2) * Math.sin(3 * tmp.z); pp.setXYZ(i, tmp.x * k, tmp.y * k, tmp.z * k); }
    geoF.computeVertexNormals();
    fluid = new THREE.Mesh(geoF, ghost(COL.fluid, 0.4, { emissive: new THREE.Color('#7a3c00'), emissiveIntensity: .25 }));
    fluid.position.copy(toScene(pts.heart_c)); fluid.scale.set(hs[0] * S * 0.62, hs[2] * S * 0.62, hs[1] * S * 0.6);
    fluid.visible = false; fluid.renderOrder = 4; fluid.name = 'fluid'; v.scene.add(fluid);
    // MCL / MAL guide lines (dashed), shown with the chest-wall pins of that side
    ['r', 'l'].forEach(s => ['mcl', 'mal'].forEach(k => {
      const line = (pts.lm[k + '_' + s] || []).map(toScene); if (line.length < 2) return;
      const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(line), new THREE.LineDashedMaterial({ color: k === 'mcl' ? 0x1971c2 : 0x0c8599, dashSize: 0.06, gapSize: 0.04, transparent: true, opacity: .9 }));
      ln.computeLineDistances(); ln.visible = false; ln.renderOrder = 8; ln.userData = { side: s, k }; v.scene.add(ln); guide.push(ln);
    }));
    tip = document.createElement('span'); tip.className = 'a3d-tip'; tip.hidden = true; pinLayer.appendChild(tip);
    // lung extents (scene units) for the fluid gradients, and a gravity arrow (shown with a dependent pattern)
    bounds = { y0: 1e9, y1: -1e9, z0: 1e9, z1: -1e9 };
    LOBES.forEach(k => { const p = parts['lobe_' + k].userData.pos0; for (let i = 0; i < p.length; i += 3) {
      bounds.y0 = Math.min(bounds.y0, p[i + 1]); bounds.y1 = Math.max(bounds.y1, p[i + 1]); bounds.z0 = Math.min(bounds.z0, p[i + 2]); bounds.z1 = Math.max(bounds.z1, p[i + 2]); } });
    const len = (bounds.z1 - bounds.z0) * 0.5;   // short and centred: keeps the arrowhead clear of the zoom buttons on phones
    arrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(-latX.r * 1.15, bounds.y1 - 0.1, 0), len, 0x1864ab, len * 0.3, len * 0.18);
    arrow.visible = false; arrow.renderOrder = 11;
    arrow.traverse(o => { if (o.material) { o.material.depthTest = false; o.material.transparent = true; } });
    v.scene.add(arrow);
  }
  /* ---------- fluid / consolidation: per-vertex weight 0 (aerated) .. 1 (airless) on each lobe */
  const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  function fluidW(f, x, y, z, s) {
    if (!f) return 0;
    const a = f.amount == null ? 1 : clamp01(f.amount);
    const dz = (bounds.z1 - z) / Math.max(1e-6, bounds.z1 - bounds.z0);          // 0 front .. 1 back
    const dy = (y - bounds.y0) / Math.max(1e-6, bounds.y1 - bounds.y0);           // 0 base .. 1 apex
    if (f.pattern === 'dependent') {
      const d = f.prone ? 1 - dz : dz;                                            // how "low" this point is (gravity)
      return a * smooth(0.38, 0.78, d) * (0.85 + 0.15 * (1 - dy));
    }
    if (f.pattern === 'hilar') {
      const h = hil[s], r = Math.hypot(x - h.x, (y - h.y) * 0.8, (z - h.z) * 0.9);
      return a * (1 - smooth(0.25, 0.75, r / Math.max(0.3, latX[s] * 0.95))) * 0.95;
    }
    // diffuse: patchy, both lungs, a little worse low and back
    const n = 0.5 + 0.5 * Math.sin(x * 9.1 + 1.3) * Math.sin(y * 7.3 + 0.4) * Math.sin(z * 8.7 + 2.1);
    return a * clamp01(0.25 + 0.55 * n + 0.25 * dz);
  }
  function fluidPrep() {                             // new pattern: blend from what shows now to the new weights
    LOBES.forEach(k => {
      const m = parts['lobe_' + k], u = m.userData, p0 = u.pos0, n = p0.length / 3;
      if (!u.fw1) { u.fw0 = new Float32Array(n); u.fw1 = new Float32Array(n); m.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 4).fill(1), 4)); }
      for (let i = 0; i < n; i++) {
        u.fw0[i] = u.fw0[i] + (u.fw1[i] - u.fw0[i]) * cur.fk;
        u.fw1[i] = fluidW(want.fluid, p0[i * 3], p0[i * 3 + 1], p0[i * 3 + 2], u.side);
      }
    });
  }
  const WET = new THREE.Color(COL.wet), LOBEC = new THREE.Color(COL.lobe);
  function fluidPaint() {                            // vertex colour = a multiplier on the lobe colour (white = unchanged)
    const r = WET.r / LOBEC.r, g = WET.g / LOBEC.g, b = WET.b / LOBEC.b;
    LOBES.forEach(k => {
      const m = parts['lobe_' + k], u = m.userData, mat = m.material;
      const on = !!(want.fluid || (u.fw0 && cur.fk < 1));
      if (on) u.wedgeFor = null;                     // fluid repaints the colours: rebuild the wedge next time
      if (!on && wedgeLobe() === k) return;          // segmental wedge: wedgePaint owns this lobe's vertex colours
      if (mat.vertexColors !== on) { mat.vertexColors = on; mat.needsUpdate = true; }
      if (!on || !u.fw1) return;
      const c = m.geometry.attributes.color, a = c.array, n = u.fw1.length, kk = cur.fk;
      for (let i = 0; i < n; i++) {
        const w = u.fw0[i] + (u.fw1[i] - u.fw0[i]) * kk, j = i * 4;
        a[j] = 1 + (r - 1) * w; a[j + 1] = 1 + (g - 1) * w; a[j + 2] = 1 + (b - 1) * w; a[j + 3] = 0.55 + 0.45 * w;
      }
      c.needsUpdate = true;
    });
  }
  // segmental clot: grey only the wedge downstream of the clot (apex at its distal end, widening toward the pleura)
  function wedgeLobe() { return want.fluid ? null : segOf(want.clot); }
  const POORC = new THREE.Color(COL.poor);
  function wedgePaint() {
    const k = wedgeLobe(); if (!k) return;
    const m = parts['lobe_' + k], u = m.userData, mat = m.material, p0 = u.pos0, n = p0.length / 3;
    if (!m.geometry.attributes.color) m.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 4).fill(1), 4));
    if (u.wedgeFor !== want.clot) {
      u.wedgeFor = want.clot;
      const line = pts.lines[k], A = toScene(line[line.length - 1]), B = toScene(line[Math.max(0, line.length - 6)]);
      const dir = A.clone().sub(B).normalize(), apex = A.clone().addScaledVector(dir, -0.12);
      const r = POORC.r / LOBEC.r, g = POORC.g / LOBEC.g, b = POORC.b / LOBEC.b, a = m.geometry.attributes.color.array, d = new THREE.Vector3();
      for (let i = 0; i < n; i++) {
        d.set(p0[i * 3], p0[i * 3 + 1], p0[i * 3 + 2]).sub(apex);
        const along = d.dot(dir), lat = Math.sqrt(Math.max(0, d.lengthSq() - along * along));
        const w = along <= 0 ? 0 : (1 - smooth(0.12 + along * 0.55, 0.22 + along * 0.7, lat)) * (1 - smooth(1.1, 1.5, along)), j = i * 4;
        a[j] = 1 + (r - 1) * w; a[j + 1] = 1 + (g - 1) * w; a[j + 2] = 1 + (b - 1) * w; a[j + 3] = (1 + 0.35 * w) / 1.4;   // paint() lifts opacity ×1.4 with vertex colours
      }
      m.geometry.attributes.color.needsUpdate = true;
    }
    if (!mat.vertexColors) { mat.vertexColors = true; mat.needsUpdate = true; lastKey = ''; }   // repaint: opacity follows vertexColors
  }
  function kindOf(id) {
    if (/^lobe_|^air_(r|l)(ul|ml|ll)$|^pa_(r|l)(ul|ml|ll)$/.test(id)) return 'lung';
    if (id === 'air_trachea') return 'trachea';
    if (/^heart_|^gv_|^pa_(trunk|r|l)$|^air_(rmb|lmb)$/.test(id)) return 'med';
    return null;                                     // ribs, sternum, clavicles, diaphragm, pleural shells: fixed (chest wall)
  }
  function sideOf(id) { const m = /_(r|l)(ul|ml|ll)$/.exec(id); return m ? m[1] : /_(r|l)$/.test(id) ? id.slice(-1) : null; }
  function material(id) {
    if (/^lobe_/.test(id)) return ghost(COL.lobe, 0.6, { roughness: .55, emissive: new THREE.Color('#000000') });
    if (/^air_/.test(id)) return solid(COL.air, { roughness: .5 });
    if (/^pa_/.test(id)) return solid(COL.pa, { roughness: .35 });
    if (/^heart_(r|l)v/.test(id)) return ghost('#c45a50', 0.32);
    if (/^heart_/.test(id)) return ghost('#a8433a', 0.28);
    if (id === 'gv_aorta') return ghost('#c92a2a', 0.45);
    if (id === 'gv_svc') return ghost('#364fc7', 0.45);
    if (id === 'gv_pv') return ghost('#e03131', 0.4);
    if (id === 'cage_ribs' || id === 'cage_sternum' || id === 'cage_clav') return ghost('#d9cdb4', 0.15, { side: THREE.DoubleSide });
    if (id === 'cage_cart') return ghost('#a9c4dc', 0.15, { side: THREE.DoubleSide });
    if (id === 'diaphragm') return ghost('#c8906a', 0.1);
    if (/^pleura_/.test(id)) return ghost(COL.pleura, 0, { emissive: new THREE.Color('#339af0'), emissiveIntensity: .45, roughness: .3 });
    return ghost('#999999', 0.3);
  }
  function ready() { apply(true); focusView(want.focus || 'front', true); }   // the state the page asked for while loading

  /* ---------- deformation: collapse toward the hilum, mediastinal shift (trachea deviates most at the top), squeeze */
  function deformAll() {
    const sh = cur.sh, yC = toScene(pts.carina).y, yT = toScene(pts.trachea_top).y;
    const rvC = toScene(pts.rv_c), hC = toScene(pts.heart_c);
    deform.forEach(m => {
      const u = m.userData, p0 = u.pos0, p = m.geometry.attributes.position, a = p.array, n = p.count;
      if (u.kind === 'med') {
        const rv = u.id === 'heart_rv' ? 1 + 0.22 * cur.rv : u.id === 'heart_lv' ? 1 - 0.14 * cur.rv : 1;
        const sq = /^heart_/.test(u.id) ? 1 - 0.07 * cur.eff : 1, c = u.id === 'heart_rv' ? rvC : hC, k = rv * sq;   // RV dilates around its own centre
        for (let i = 0; i < n * 3; i += 3) {
          a[i] = c.x + (p0[i] - c.x) * k + sh; a[i + 1] = c.y + (p0[i + 1] - c.y) * k; a[i + 2] = c.z + (p0[i + 2] - c.z) * k;
        }
      } else if (u.kind === 'trachea') {
        for (let i = 0; i < n * 3; i += 3) {
          const w = clamp01((p0[i + 1] - yC) / (yT - yC));
          a[i] = p0[i] + sh * (1 + 0.7 * w * w); a[i + 1] = p0[i + 1]; a[i + 2] = p0[i + 2];
        }
      } else if (u.kind === 'lung') {
        const s = u.side, sg = s === 'l' ? 1 : -1, h = hil[s], col = s === 'r' ? cur.cr : cur.cl;
        const fx = 1 - 0.58 * col, fy = 1 - 0.32 * col, fz = 1 - 0.4 * col, span = Math.max(0.2, latX[s] - h.x * sg);
        for (let i = 0; i < n * 3; i += 3) {
          const k = clamp01((latX[s] - p0[i] * sg) / span);          // 1 at the hilum, 0 at the lateral chest wall
          const qx = p0[i] + sh * k * k, hx = h.x + sh;
          a[i] = hx + (qx - hx) * fx; a[i + 1] = h.y + (p0[i + 1] - h.y) * fy; a[i + 2] = h.z + (p0[i + 2] - h.z) * fz;
        }
      }
      p.needsUpdate = true; m.geometry.computeBoundingSphere();
    });
    if (fluid) fluid.position.copy(toScene(pts.heart_c)).add(tmp.set(sh, 0, 0));
    if (clotMesh) clotMesh.position.set(sh, 0, 0);
    if (clotHalo && clotMesh) clotHalo.position.copy(clotMesh.userData.halo).setX(clotMesh.userData.halo.x + sh);
  }

  /* ---------- colours (per part material) */
  function poorLobes() {
    const c = want.clot; if (!c) return [];
    if (c === 'saddle' || c === 'trunk') return LOBES.slice();
    if (c === 'rpa') return LOBES.filter(k => SIDE[k] === 'r');
    if (c === 'lpa') return LOBES.filter(k => SIDE[k] === 'l');
    if (segOf(c)) return [segOf(c)];                // segmental: the same lobe, tinted only part-way (paint)
    return LOBES.indexOf(c) >= 0 ? [c] : [];
  }
  function dimPA(id) {
    const c = want.clot; if (!c) return false;
    const lobe = (/^pa_(rul|rml|rll|lul|lll)$/.exec(id) || [])[1];
    if (lobe) return !segOf(c) && poorLobes().indexOf(lobe) >= 0;
    if (id === 'pa_r') return c === 'saddle' || c === 'rpa';
    if (id === 'pa_l') return c === 'saddle' || c === 'lpa';
    return false;
  }
  function paint(t) {
    const anim = v.isAnim(t), pulse = anim ? 0.5 + 0.5 * Math.sin(t / 260) : 0.35, poor = poorLobes();
    const key = want.lobes.join() + '|' + poor.join() + '|' + want.clot + '|' + want.hover + '|' + cur.cr.toFixed(2) + cur.cl.toFixed(2) + cur.rv.toFixed(2) + cur.eff.toFixed(2) + '|' + fluidKey + cur.fk.toFixed(3) + '|' + (anim ? pulse.toFixed(2) : 's');
    if (key === lastKey) return false;
    lastKey = key;
    Object.keys(parts).forEach(id => {
      const m = parts[id], u = m.userData, mat = m.material;
      if (/^lobe_/.test(id)) {
        const k = id.slice(5), col = SIDE[k] === 'r' ? cur.cr : cur.cl;
        mat.color.set(COL.lobe);
        if (poor.indexOf(k) >= 0 && !(segOf(want.clot) && wedgeLobe() === k)) mat.color.set(COL.poor);   // segmental: only a wedge (wedgePaint)
        if (want.lobes.indexOf(k) >= 0) mat.color.set(COL.lit).lerp(tmpC.set('#ffe066'), pulse * 0.4);
        if (col > 0) mat.color.lerp(tmpC.set(COL.atel), col * 0.85);
        const lit = want.lobes.indexOf(k) >= 0, dim = want.lobes.length && !lit;   // a highlight: the lit lobe stands out, the rest dim
        mat.opacity = (lit ? 0.85 : dim ? 0.3 : 0.62 + 0.25 * col) * (1 - 0.62 * cur.fade);
        if (mat.vertexColors) mat.opacity = Math.min(0.95, mat.opacity * 1.4);       // fluid view: vertex alpha 0.55 (open) .. 1 (airless)
        if (lit) mat.emissive.set('#5c3d00');
        else mat.emissive.set(id === want.hover ? '#0b3a75' : '#000000');
      } else if (/^pa_/.test(id)) {
        mat.color.set(dimPA(id) ? COL.paDim : COL.pa);
        const see = !!want.clot && /^pa_(trunk|r|l)$|^pa_(r|l)(ul|ml|ll)$/.test(id);   // a clot: the arteries turn see-through so it shows inside
        if (mat.transparent !== see) { mat.transparent = see; mat.depthWrite = !see; mat.opacity = see ? 0.42 : 1; mat.needsUpdate = true; m.renderOrder = see ? 2 : 0; }
      }
      else if (/^pleura_/.test(id)) {
        const col = id === 'pleura_r' ? cur.cr : cur.cl;
        m.visible = col > 0.01; mat.opacity = col * (0.5 + (anim ? 0.08 * pulse : 0));
      } else if (id === 'heart_rv') {
        mat.color.copy(u.base).lerp(tmpC.set(COL.rv), cur.rv); mat.opacity = u.baseOp + 0.52 * cur.rv + 0.25 * cur.eff;
        // a dilated RV is drawn near-solid (writes depth, before the lungs) so its whole front surface reads, without sorting facets
        const solidRV = cur.rv > 0.5; if (mat.depthWrite !== solidRV) { mat.depthWrite = solidRV; m.renderOrder = solidRV ? 4 : 3; }
      }
      else if (/^heart_/.test(id)) mat.opacity = u.baseOp + 0.25 * cur.eff;
      if (id === want.hover && !/^lobe_/.test(id) && mat.emissive) mat.emissive.set('#0b3a75');
      else if (!/^lobe_|^pleura_/.test(id) && mat.emissive) mat.emissive.set('#000000');
    });
    if (bounds) { fluidPaint(); wedgePaint(); }
    if (arrow) arrow.visible = !!(want.fluid && want.fluid.pattern === 'dependent');
    if (fluid) { fluid.visible = cur.eff > 0.01; fluid.material.opacity = cur.eff * (0.4 + (anim ? 0.08 * pulse : 0)); }
    return true;
  }
  const tmpC = new THREE.Color();

  /* ---------- clot: a dark tube along the centre line of the blocked artery */
  function makeClot() {
    if (clotMesh) { v.scene.remove(clotMesh); clotMesh.geometry.dispose(); clotMesh.material.dispose(); clotMesh = null; }
    if (clotHalo) { v.scene.remove(clotHalo); clotHalo.geometry.dispose(); clotHalo.material.dispose(); clotHalo = null; }
    const c = want.clot; if (!c) return;
    const sg = segOf(c);
    // saddle: right arm out past the SVC (x ≤ −0.02 m) + the first half of the left PA, so both arms show beside the aorta
    const saddle = c === 'saddle' && pts.lines.rpa && pts.lines.lpa;
    const all = saddle ? (() => { const rp = pts.lines.rpa, ri = Math.max(2, rp.findIndex(q => q[0] <= -0.02)); return rp.slice(0, ri + 1).reverse().concat(pts.lines.lpa.slice(0, Math.ceil(pts.lines.lpa.length * 0.5))); })()
      : pts.lines[sg || (c === 'trunk' ? 'trunk' : c)];
    if (!all || all.length < 2) return;
    // segmental: only the distal part of the lobar artery, a little thinner
    const line = sg ? all.slice(Math.max(0, Math.floor(all.length * 0.55))) : all; if (line.length < 2) return;
    let r = 0; line.forEach(q => { r += q[3]; }); r = r / line.length * S * (sg ? 0.8 : 1);
    const curve = new THREE.CatmullRomCurve3(line.map(toScene));
    const geo = new THREE.TubeGeometry(curve, Math.max(16, line.length * 2), r * 0.9, 12, false);     // fills the lumen; the artery wall turns see-through
    // drawn after the translucent lungs (transparent pass, renderOrder 10) so the lung tint does not wash it out
    clotMesh = new THREE.Mesh(geo, solid(COL.clot, { roughness: .55, emissive: new THREE.Color('#4a0008'), transparent: true, opacity: 1, depthWrite: true }));
    const mid = curve.getPoint(0.5), fork = saddle ? toScene(pts.lines.rpa[0]) : null;
    // label point: a saddle's sits above the fork so it does not cover the left arm
    clotMesh.renderOrder = 10; clotMesh.name = 'clot'; clotMesh.userData = { total: geo.index.count, mid, halo: curve.getPoint(0.7), lbl: fork ? fork.add(new THREE.Vector3(0, 0.2, 0)) : mid };
    v.scene.add(clotMesh); clotT0 = reduced() ? -1e9 : performance.now();
    if (sg) {   // a small clot: a soft pulsing halo keeps it findable on a phone
      clotHalo = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: '#ff1744', transparent: true, opacity: 0.45, depthTest: false, depthWrite: false }));
      clotHalo.position.copy(clotMesh.userData.halo).setX(clotMesh.userData.halo.x + cur.sh); clotHalo.scale.setScalar(0.12); clotHalo.renderOrder = 12; clotHalo.name = 'clotHalo'; v.scene.add(clotHalo);
    }
  }

  /* ---------- chest-wall pins: needle / chest tube + label, MCL / MAL guides */
  function makePins() {
    pinObjs.forEach(p => { v.scene.remove(p.mesh); p.mesh.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); p.el.remove(); }); pinObjs = [];
    const sides = {};
    want.pins.forEach(pn => {
      const at = pts.lm[pn.id]; if (!at) return;
      const s = pn.id.slice(-1), sg = s === 'l' ? 1 : -1, ant = /^ics2/.test(pn.id), kind = pn.kind || (/^ics5/.test(pn.id) ? 'tube' : 'needle');
      sides[s] = 1;
      const p = toScene(at), nrm = ant ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(sg, 0, 0.25).normalize();
      // the device: a needle (thin, steel, orange hub) or a chest tube (clear, thicker) entering the chest wall
      const len = kind === 'tube' ? 0.7 : 0.42, rad = kind === 'tube' ? 0.032 : 0.009;
      const grp = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 12), kind === 'tube' ? ghost('#e9fbff', 0.75, { emissive: new THREE.Color('#0c8599'), emissiveIntensity: .25 }) : solid('#adb5bd', { metalness: .6, roughness: .3 }));
      body.position.y = len / 2 - (kind === 'tube' ? 0.2 : 0.12);
      grp.add(body);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(rad * (kind === 'tube' ? 1.4 : 3), rad * (kind === 'tube' ? 1.4 : 3), 0.07, 12), solid(kind === 'tube' ? '#0c8599' : '#f76707'));
      hub.position.y = body.position.y + len / 2; grp.add(hub);
      grp.position.copy(p); grp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nrm);
      grp.renderOrder = 9; v.scene.add(grp);
      const e = document.createElement('span'); e.className = 'l3d-pin ' + kind; e.innerHTML = '<i aria-hidden="true"></i><b></b>';
      e.querySelector('b').textContent = pn.label || L[pn.id.slice(0, 4)] || pn.id; pinLayer.appendChild(e);
      pinObjs.push({ id: pn.id, mesh: grp, el: e, at: p, nrm });
    });
    guide.forEach(g => { g.visible = !!sides[g.userData.side]; });
  }

  /* ---------- labels (HTML, projected each frame) */
  function makeLabels() {
    labels.forEach(l => l.el.remove()); labels = [];
    const lbl = (text, at, cls, follow) => { const s = document.createElement('span'); s.className = 'a3d-lbl l3d-lbl ' + cls; s.textContent = text; pinLayer.appendChild(s); labels.push({ el: s, at, follow }); };
    ['r', 'l'].forEach(s => {
      if (!want.col[s]) return;
      const up = toScene(pts.lobe[s === 'r' ? 'rul' : 'lul']), sg = s === 'l' ? 1 : -1;
      lbl(L.air, new THREE.Vector3(sg * latX[s] * 0.82, up.y + 0.1, up.z + 0.2), 'air');
    });
    if (Math.abs(want.sh) > 0.01) lbl(L.trachea, toScene(pts.trachea_top), 'trach', 'trachea');
    if (want.clot && clotMesh) {
      const ct = L.clot[want.clot] || (segOf(want.clot) ? L.clot.seg : L.clot.lobe);
      lbl(ct, clotMesh.userData.lbl, 'clot', 'clot');
      const poor = poorLobes(), k = poor.indexOf('rll') >= 0 ? 'rll' : poor[0];
      if (k) { const c = toScene(pts.lobe[k]), sg = SIDE[k] === 'l' ? 1 : -1; lbl(L.poor, new THREE.Vector3(sg * latX[SIDE[k]] * 0.6, c.y - 0.15, c.z + 0.3), 'poor'); }
    }
    const f = want.fluid;
    if (f && bounds && f.labels !== false) {
      const x = -latX.r * 0.55, ym = bounds.y0 + (bounds.y1 - bounds.y0) * 0.42, zb = bounds.z0 + (bounds.z1 - bounds.z0) * 0.12, zf = bounds.z1 - (bounds.z1 - bounds.z0) * 0.12;
      if (f.pattern === 'dependent') {
        lbl(f.prone ? L.reopen : L.dep, new THREE.Vector3(x, ym, zb), f.prone ? 'baby' : 'dep');
        lbl(f.prone ? L.front : L.baby, new THREE.Vector3(x, ym + 0.12, zf), f.prone ? 'dep' : 'baby');
        lbl(L.gravity + (f.prone ? ' (prone) →' : ' (supine) ←'), new THREE.Vector3(-latX.r * 1.15, bounds.y1 + 0.03, (bounds.z0 + bounds.z1) / 2), 'grav');
      } else lbl(f.pattern === 'hilar' ? L.hilar : L.patchy, f.pattern === 'hilar' ? toScene(pts.hilum.r).add(tmp.set(-0.15, -0.25, 0.3)) : new THREE.Vector3(x, ym, zf), 'dep');
    }
    if (want.heart === 'rv') { const c = toScene(pts.rv_c); lbl(L.rv, c.add(tmp.set(0, -0.05, 0.35)), 'rv', 'med'); }
    if (want.heart === 'effusion') { const c = toScene(pts.heart_c), hs = pts.heart_size; lbl(L.fluid, c.add(tmp.set(hs[0] * S * 0.25, -hs[2] * S * 0.55, hs[1] * S * 0.3)), 'fluid', 'med'); }
  }
  function placeLabels() {
    const w = stage.clientWidth, h = stage.clientHeight, cx = w / 2;
    const proj = p => { tmp2.copy(p).project(v.cam); return [(tmp2.x + 1) / 2 * w, (1 - tmp2.y) / 2 * h, tmp2.z]; };
    labels.forEach(l => {
      tmp.copy(l.at);
      if (l.follow === 'med' || l.follow === 'clot') tmp.x += cur.sh;
      if (l.follow === 'trachea') tmp.x += cur.sh * 1.7;
      const [x, y] = proj(tmp);
      const wd = l.el.offsetWidth || 80, hw = Math.min(w / 2, wd / 2 + 4);   // keep the whole label inside the stage (the clot label sits right of its point)
      l.el.style.left = (l.follow === 'clot' ? Math.max(4, Math.min(w - wd - 14, x)) : Math.max(hw, Math.min(w - hw, x))).toFixed(1) + 'px'; l.el.style.top = Math.max(12, Math.min(h - 12, y)).toFixed(1) + 'px';
    });
    pinObjs.forEach(p => {
      const [x, y] = proj(p.at), back = tmp.copy(v.cam.position).sub(p.at).dot(p.nrm) < 0;
      p.el.style.left = x.toFixed(1) + 'px'; p.el.style.top = y.toFixed(1) + 'px';
      // label away from the model centre, unless it would leave the stage
      const wd = p.el.offsetWidth || 120, roomL = x - wd > 4, roomR = x + wd < w - 4;
      p.el.classList.toggle('flip', x < cx ? roomL : !roomR && roomL); p.el.classList.toggle('back', back);
    });
    // a label that lands on a pin label moves above it (or below, near the top edge)
    if (pinObjs.length) {
      const sr = stage.getBoundingClientRect(), boxes = pinObjs.map(p => p.el.querySelector('b').getBoundingClientRect());
      labels.forEach(l => {
        for (let n = 0; n < 3; n++) {
          const r = l.el.getBoundingClientRect(), hit = boxes.find(q => r.left < q.right + 2 && r.right > q.left - 2 && r.top < q.bottom + 2 && r.bottom > q.top - 2);
          if (!hit) break;
          const off = r.top - sr.top - parseFloat(l.el.style.top), up = hit.top - sr.top - 4 - r.height, down = hit.bottom - sr.top + 4;
          l.el.style.top = ((up >= 2 ? up : Math.min(h - r.height - 2, down)) - off).toFixed(1) + 'px';
        }
      });
    }
    pinLayer.classList.add('live');
  }

  /* ---------- apply the wanted state */
  function apply(instant) {
    if (!st.ready) return;
    const now = performance.now();
    Object.assign(from, cur);
    goal.cr = want.col.r; goal.cl = want.col.l; goal.sh = want.sh * SHIFT;
    goal.rv = want.heart === 'rv' ? 1 : 0; goal.eff = want.heart === 'effusion' ? 1 : 0; goal.fade = want.heart === 'effusion' ? 1 : want.heart === 'rv' ? 0.5 : 0;   // tamponade / RV strain: the lungs fade so the heart shows
    const fk = JSON.stringify(want.fluid);
    if (fk !== fluidKey && bounds) { fluidPrep(); fluidKey = fk; from.fk = 0; cur.fk = 0; }
    if (arrow && want.fluid) { arrow.setDirection(new THREE.Vector3(0, 0, want.fluid.prone ? 1 : -1)); arrow.position.z = (bounds.z0 + bounds.z1) / 2 + (want.fluid.prone ? -1 : 1) * (bounds.z1 - bounds.z0) * 0.25; }
    goal.fk = 1;
    tw0 = instant || reduced() ? -1e9 : now;
    makeClot(); makePins(); makeLabels();
    lastKey = '';
    if (tw0 < 0) { Object.assign(cur, goal); deformAll(); }
    paint(now);
    v.animate();
  }
  function frame(_, t) {
    let need = false;
    if (t - tw0 < TWEEN + 50) {
      const k = ease((t - tw0) / TWEEN);
      Object.keys(cur).forEach(x => { cur[x] = from[x] + (goal[x] - from[x]) * k; });
      deformAll(); need = true;
    }
    if (paint(t)) need = true;
    if (clotMesh) {
      const k = Math.min(1, (t - clotT0) / 1100), n = Math.floor(clotMesh.userData.total / 3 * (1 - Math.pow(1 - k, 2))) * 3;
      if (clotMesh.geometry.drawRange.count !== n) { clotMesh.geometry.setDrawRange(0, Math.max(n, 3)); need = true; }
    }
    if (clotHalo) {   // pulse (static at 0.35 when motion is reduced)
      const a = reduced() ? 0.35 : 0.5 + 0.5 * Math.sin(t / 320);
      clotHalo.scale.setScalar(0.1 + 0.07 * a); clotHalo.material.opacity = 0.3 + 0.3 * (1 - a); need = need || !reduced();
    }
    return need;
  }
  function focusView(k, instant) {
    if (!st.ready) return;
    k = k || 'front';
    if (k === 'heart') { const c = toScene(pts.heart_c); v.focus(new THREE.Vector3(...VIEW.heart), instant, { aim: [c.x * 0.6 + goal.sh, c.y, c.z * 0.5], dist: 0.78 }); return; }
    if (k === 'rll') { const c = toScene(pts.lobe.rll); v.focus(new THREE.Vector3(...VIEW.rll), instant, { aim: [c.x * 0.7 + goal.sh, c.y, c.z * 0.7], dist: 0.85 }); return; }   // right lower lobe from behind
    if (k === 'hilum') { const c = toScene(pts.hilum.r).add(toScene(pts.hilum.l)).multiplyScalar(0.5); v.focus(new THREE.Vector3(...VIEW.hilum), instant, { aim: [c.x, c.y - 0.03, 0], dist: 0.8 }); return; }
    v.focus(new THREE.Vector3(...(VIEW[k] || VIEW.front)), instant, { aim: [0, 0, 0], dist: 1 });
  }

  /* ---------- picking */
  // the lobes are see-through: a tap names the first thing behind them (fluid, artery, airway, heart; a clot first of
  // all) and only names the lobe when the ray meets nothing else
  function pick(ndc) {
    ray.setFromCamera(ndc, v.cam);
    const list = Object.keys(parts).filter(id => !/^(cage|diaphragm|pleura)/.test(id)).map(id => parts[id]);
    if (clotMesh) list.push(clotMesh);
    if (fluid && fluid.visible) list.push(fluid);
    const hits = ray.intersectObjects(list, false);
    if (!hits.length) return null;
    if (hits.some(x => x.object === clotMesh)) return 'clot';               // the arteries around a clot are see-through too
    const h = hits.find(x => !/^lobe_/.test(x.object.name)) || hits[0];
    return h.object.name;
  }
  function nameOf(k) { return k === 'clot' ? CLOTNAME[want.clot] || (segOf(want.clot) ? CLOTNAME.seg : CLOTNAME.lobe) : names[k]; }
  function showTip(text, e) {
    const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    tip.textContent = text; tip.hidden = false;
    const w = tip.offsetWidth, h = tip.offsetHeight, Wd = stage.clientWidth;
    let left = x + 12; if (left + w > Wd - 4) left = x - 12 - w; left = Math.max(4, Math.min(Wd - w - 4, left));
    tip.style.left = left.toFixed(0) + 'px'; tip.style.top = Math.max(4, y - h - 10).toFixed(0) + 'px';
  }
  function tap(_, ndc, e) {
    const k = pick(ndc); if (!k) return;
    if (nameOf(k) && e) { showTip(nameOf(k), e); clearTimeout(tipT); tipT = setTimeout(() => { tip.hidden = true; }, 1600); }
    want.hover = k; lastKey = ''; v.kick(); setTimeout(() => { if (want.hover === k) { want.hover = null; lastKey = ''; v.kick(); } }, 900);
    if (opts.onPick) opts.onPick(k);
  }
  function hover(_, ndc, e) {
    const k = pick(ndc);
    stage.style.cursor = k ? 'pointer' : '';
    if (k !== want.hover) { want.hover = k; v.kick(); }
    clearTimeout(tipT);
    if (k && nameOf(k)) showTip(nameOf(k), e); else tip.hidden = true;
  }
  stage.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return;   // a touch ends with pointerleave: keep the tapped name
    if (tip) tip.hidden = true; if (want.hover) { want.hover = null; stage.style.cursor = ''; v.kick(); } });

  const side = s => (s === 'left' || s === 'l' ? 'l' : 'r');
  const api = {
    highlightLobes(ids) { want.lobes = (ids || []).filter(k => LOBES.indexOf(k) >= 0); caseKey = null; apply(false); return api; },
    collapse(s, amount = 1) { want.col[side(s)] = clamp01(+amount || 0); caseKey = null; apply(false); return api; },
    shiftMediastinum(toward, amount = 1) { want.sh = (side(toward) === 'l' ? 1 : -1) * clamp01(+amount || 0); caseKey = null; apply(false); return api; },
    setClot(loc) { want.clot = loc || null; caseKey = null; apply(false); return api; },     // saddle | rpa | lpa | trunk | lobe id | seg_<lobe>
    setHeart(mode) { want.heart = mode === 'rv' || mode === 'effusion' ? mode : null; caseKey = null; apply(false); return api; },
    setFluid(f) { want.fluid = f ? Object.assign({}, f) : null; caseKey = null; apply(false); return api; },
    setPins(list) { want.pins = (list || []).map(p => typeof p === 'string' ? { id: p } : p); caseKey = null; apply(false); return api; },
    setCase(c) {
      c = c || {};
      const key = JSON.stringify(c);
      if (key === caseKey) return api;                  // same case: keep the user's view
      caseKey = key;
      want.lobes = (c.lobes || []).slice();
      want.col = { r: 0, l: 0 }; if (c.collapse) want.col[side(c.collapse.side)] = clamp01(c.collapse.amount == null ? 1 : c.collapse.amount);
      want.sh = c.shift ? (side(c.shift.toward) === 'l' ? 1 : -1) * clamp01(c.shift.amount == null ? 1 : c.shift.amount) : 0;
      want.clot = c.clot || null; want.heart = c.heart || null; want.fluid = c.fluid ? Object.assign({}, c.fluid) : null;
      want.pins = (c.pins || []).map(p => typeof p === 'string' ? { id: p } : p);
      want.focus = c.focus || 'front';
      if (st.ready) { apply(false); focusView(want.focus, false); }
      return api;
    },
    focus(k) { want.focus = k; focusView(k, false); return api; },
    pickAt(x, y) { return st.ready ? pick(new THREE.Vector2(x, y)) : null; },
    project(id) {                                        // tests: pin / 'clot' / lobe id -> stage pixels
      if (!st.ready) return null;
      const p = id === 'clot' ? (clotMesh && clotMesh.userData.mid.clone().add(tmp2.set(cur.sh, 0, 0))) : (pinObjs.find(q => q.id === id) || {}).at || (pts.lobe[id] && toScene(pts.lobe[id]));
      if (!p) return null; tmp.copy(p).project(v.cam);
      return [(tmp.x + 1) / 2 * stage.clientWidth, (1 - tmp.y) / 2 * stage.clientHeight];
    },
    state: v.state, destroy: v.destroy, _loop: v._loop
  };
  el.lungs3d = api;
  return api;
}
