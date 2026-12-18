/*!
 * aorta3d.js: interactive 3D aorta for the aortic disease lesson (ES module, three.js r187 vendored in assets/vendor/three).
 * Model: assets/3d/aorta.glb + assets/3d/aorta-points.json, from Z-Anatomy / BodyParts3D (CC BY-SA 4.0), prepared
 * with tools/aorta3d/build_aorta.py. See assets/3d/CREDITS.txt and legal.html#credits-3d.
 * The viewer core (lazy start, WebGL context handling, zoom / touch rules, render loop) is view3d.js, shared with
 * the 3D heart. The page needs the "three" import map (see modules/cardiovascular/aortic.html).
 *
 *   import { mount, supported } from './aorta3d.js';
 *   const a = mount(el, { names?: {segId: label} (hover / tap tooltip), onPick?(segId), reduced?, label?, credit?: true, onError?, onReady? });
 *   a.setCase({ segs: ['asc', 'arch'], bulge?: ['asc'], look?: 'flap', tear?: 'asc', bleed?: 'abd' | 'peri' | 'chest', focus?: segId })
 *        segs  lit segments (lesson ids: root asc arch desc supra infra iliac)
 *        bulge aneurysm: the wall of these segments swells into a fusiform bulge
 *        look 'flap' + tear: dissection: a purple false lumen runs along the lit segments, growing from the entry tear
 *        bleed rupture: blood outside the aorta (retroperitoneum, pericardial sac, left pleural space)
 *        The camera turns to the key segment (tear, bleed, bulge, else the first one) and frames the lit stretch.
 *   a.focus(segId | 'all'); a.flash(segId); a.state(); a.destroy()
 * Tap / click on the aorta or an iliac (without turning it) calls onPick(segId). A tap on a branch (arch vessels,
 * visceral and renal arteries) only names it. Mouse hover tints the segment and names it.
 * Setting the same case again does not move the camera (the user's turn / zoom stay).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createView, COARSE, supported as webglOK } from './view3d.js';

const MODEL = new URL('../3d/aorta.glb', import.meta.url).href;
const POINTS = new URL('../3d/aorta-points.json', import.meta.url).href;
const S = 10;                                       // metres -> scene units
const WALL = new THREE.Color('#d49a92'), ON = new THREE.Color('#d9261c'), ON2 = new THREE.Color('#ff7466'),
  DIS = new THREE.Color('#c2255c'), HOV = new THREE.Color('#1565c0');
const LESSON = ['root', 'asc', 'arch', 'desc', 'supra', 'infra', 'iliac'];           // segments the page can light / pick
const BRANCH_NAMES = { bct: 'Brachiocephalic trunk', lcca: 'Left common carotid artery', lsa: 'Left subclavian artery',
  coeliac: 'Coeliac trunk', sma: 'Superior mesenteric artery', renal: 'Renal artery', ima: 'Inferior mesenteric artery' };
const BULGE = { root: 0.09, asc: 0.12, arch: 0.1, desc: 0.12, supra: 0.12, infra: 0.17, iliac: 0.06 };   // outward push at the bulge top, scene units (0.1 = 10 mm)
// camera directions per segment (glTF / scene frame: +x patient-left, +y cranial, +z anterior). All views are from the
// front (z > 0), so the patient's left stays on screen right, as in the flat drawing. desc / archOpen = left anterior
// oblique: the arch opens like a candy cane with the descending limb on screen right; asc = right anterior oblique.
const VIEW = { all: [0.5, 0.06, 1], root: [-0.5, 0.12, 1], asc: [-0.5, 0.12, 1], arch: [1, 0.22, 0.6], desc: [0.9, 0.1, 0.6],
  archOpen: [0.8, 0.1, 1], supra: [0.35, 0.05, 1], infra: [0.4, 0, 1], iliac: [0.2, -0.2, 1] };
const BLEED_SEG = { abd: 'infra', peri: 'asc', chest: 'desc' };
const BLEED_LBL = { abd: 'retroperitoneal bleed', peri: 'pericardium: tamponade', chest: 'L hemothorax' };
const FL_OFF = 0.4, FL_RAD = 0.5, WALL_A = 0.4, BLEND = 0.04;   // BLEND: colour fades over +-4 mm at the ends of a lit stretch      // false lumen (inside the wall): centre offset + radius x the aortic radius; dissected wall opacity

let shared = null;
export function load() {
  if (!shared) {
    shared = Promise.all([
      new GLTFLoader().loadAsync(MODEL),
      fetch(POINTS).then(r => { if (!r.ok) throw new Error('aorta-points.json HTTP ' + r.status); return r.json(); })
    ]).then(([g, pts]) => ({ scene: g.scene, pts }));
    shared.catch(() => { shared = null; });
  }
  return shared;
}
export const supported = webglOK;

function phys(c, o = {}) {
  return COARSE
    ? new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(c), roughness: .42 }, o))
    : new THREE.MeshPhysicalMaterial(Object.assign({ color: new THREE.Color(c), roughness: .38, clearcoat: .45, clearcoatRoughness: .3 }, o));
}
function ghost(c, opacity, o = {}) {
  return new THREE.MeshStandardMaterial(Object.assign({ color: new THREE.Color(c), roughness: .6, transparent: true, opacity, depthWrite: false }, o));
}
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function mount(el, opts = {}) {
  const want = { c: null, hover: null, flash: null, flashT: 0 };
  let pts = null, SEGS = [], line = [], vessels = [], parts = [], segC = {}, H = 5, bleeds = {}, fl = null, tear = null, labels = [], tip = null, tipT = 0;
  let litW = null, heartGhosts = [];
  const names = Object.assign({}, BRANCH_NAMES, opts.names || {});
  let curB = {}, fromB = {}, goalB = {}, bT0 = 0, lastCol = '';
  const ray = new THREE.Raycaster(), tmp = new THREE.Vector3();
  const v = createView(el, {
    what: 'aorta3d', label: opts.label || 'Rotatable 3D aorta', loadText: 'Loading 3D aorta…',
    credit: opts.credit, creditHref: opts.creditHref, creditText: '3D aorta: Z-Anatomy / BodyParts3D, CC BY-SA 4.0',
    hint: COARSE ? 'Drag sideways to turn · tap the aorta' : 'Drag to turn · click the aorta',
    autoRotate: false, reduced: opts.reduced, timeout: opts.timeout, onError: opts.onError, onReady: opts.onReady,
    camPos: [5, 0.6, 10], keepZoom: true, baseDist, load, build, ready, frame, after: placeLabels, tap, hover,
    state: () => ({ case: want.c, lit: want.c ? want.c.segs.slice() : [], bulge: Object.keys(goalB).filter(k => goalB[k] > 0),
      flap: !!(fl && fl.visible), tear: tear && tear.visible ? want.c.tear : null, bleed: Object.keys(bleeds).filter(k => bleeds[k].visible)[0] || null,
      labels: labels.map(l => l.el.textContent), hover: want.hover, aim: v.ctl ? v.ctl.target.toArray().map(x => +x.toFixed(2)) : null })
  });
  const { stage, pinLayer, st, reduced } = v;
  function toScene(p) { const c = pts.center; return new THREE.Vector3((p[0] - c[0]) * S, (p[2] - c[2]) * S, -(p[1] - c[1]) * S); }
  function dirS(d) { return new THREE.Vector3(d[0], d[2], -d[1]); }
  function baseDist(cam) {                          // fit the whole model (tall): vertical and horizontal
    const t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), w = pts ? Math.max(pts.size[0], pts.size[1]) * S : 1.4;
    return Math.max((H / 2) / t, (w / 2 + 0.5) / (t * cam.aspect)) * 1.08 + 0.6;
  }

  /* ---------- model */
  function build(_, m) {
    pts = m.pts; SEGS = pts.segs; H = pts.size[2] * S;
    line = pts.line.map(q => ({ p: toScene(q), r: q[3] * S, seg: SEGS[q[4]], d: dirS(q.slice(5, 8)).normalize(), s: 0, t: new THREE.Vector3() }));
    line.forEach((q, i) => { if (i) q.s = line[i - 1].s + q.p.distanceTo(line[i - 1].p); });
    // tangent smoothed over +-15 mm: the aneurysm pushes the wall out perpendicular to it, so rings on the inside of a
    // bend move in parallel instead of folding into each other (no crease in the sac)
    line.forEach((q, i) => {
      let a = i, b = i; while (a > 0 && q.s - line[a - 1].s < 0.15) a--; while (b < line.length - 1 && line[b + 1].s - q.s < 0.15) b++;
      q.t.subVectors(line[Math.min(b, line.length - 1)].p, line[Math.max(a, 0)].p).normalize();
    });
    litW = new Float32Array(line.length);
    Object.keys(pts.seg).forEach(k => { segC[k] = toScene(pts.seg[k]); });
    const g = m.scene.clone(true), c = pts.center;
    g.position.set(-c[0] * S, -c[2] * S, c[1] * S); g.scale.setScalar(S);
    v.scene.add(g); g.updateMatrixWorld(true);
    const ves = new THREE.Group(); v.scene.add(ves);
    const ctx = [];
    g.traverse(o => { if (o.isMesh) ctx.push(o); });
    ctx.forEach(o => {
      const nm = o.name.replace(/_/g, ' ').replace(/\s+\d+$/, '').replace(/\.\d+$/, ''), sa = o.geometry.attributes._sa;
      o.name = nm;
      if (sa) {   // vessel: bake to float geometry in scene space (bulge + picking need it)
        const src = o.geometry, n = src.attributes.position.count, geo = new THREE.BufferGeometry();
        const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), seg = new Uint8Array(n), bump = new Float32Array(n);
        const mw = o.matrixWorld, nm3 = new THREE.Matrix3().getNormalMatrix(mw);
        for (let i = 0; i < n; i++) {
          tmp.fromBufferAttribute(src.attributes.position, i).applyMatrix4(mw); pos.set([tmp.x, tmp.y, tmp.z], i * 3);
          tmp.fromBufferAttribute(src.attributes.normal, i).applyMatrix3(nm3).normalize(); nor.set([tmp.x, tmp.y, tmp.z], i * 3);
          seg[i] = Math.round(sa.getX(i) * 255); bump[i] = sa.getY(i);
        }
        geo.setAttribute('position', new THREE.BufferAttribute(pos.slice(), 3));
        geo.setAttribute('normal', new THREE.BufferAttribute(nor.slice(), 3));
        geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 4).fill(1), 4));   // RGBA: the dissected wall turns see-through
        geo.setIndex(src.index ? new THREE.BufferAttribute(src.index.array.slice(), 1) : null);
        geo.computeBoundingSphere();
        const mesh = new THREE.Mesh(geo, phys('#ffffff', { vertexColors: true, side: THREE.DoubleSide }));
        // aortic vertices: nearest centre-line point (soft colour ends) and the bulge direction
        let li = null, bdir = nor;
        if (Array.from(seg).every(x => x < 6)) {
          li = new Uint16Array(n); bdir = new Float32Array(n * 3);
          const d = new THREE.Vector3();
          for (let i = 0; i < n; i++) {
            tmp.fromArray(pos, i * 3); let bi = 0, bd = 1e9;
            for (let j = 0; j < line.length; j++) { const e = line[j].p.distanceToSquared(tmp); if (e < bd) { bd = e; bi = j; } }
            // push along the file's (radial) normal made perpendicular to the smoothed centre line: neighbouring rings
            // move in parallel, so the sac has no fold where the nearest centre-line point jumps; caps: radial offset
            li[i] = bi; d.fromArray(nor, i * 3); d.addScaledVector(line[bi].t, -d.dot(line[bi].t));
            if (d.lengthSq() < 0.25) { d.subVectors(tmp, line[bi].p); d.addScaledVector(line[bi].t, -d.dot(line[bi].t)); }
            if (d.lengthSq() < 1e-10) d.fromArray(nor, i * 3);
            d.normalize(); bdir.set([d.x, d.y, d.z], i * 3);
          }
        }
        if (li && bump.some(b => b > 0) && geo.index) {   // bulge field = direction x profile, smoothed over the mesh so a bend
          const I = geo.index.array, nb = Array.from({ length: n }, () => new Set());        // in the aorta does not fold the sac
          for (let f = 0; f < I.length; f += 3) { const a = I[f], b = I[f + 1], c = I[f + 2]; nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b); }
          let D = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) D[i] = bdir[i] * bump[Math.floor(i / 3)];
          for (let it = 0; it < 12; it++) {
            const E = D.slice();
            for (let i = 0; i < n; i++) {
              if (!(bump[i] > 0) || !nb[i].size) continue;
              let x = 0, y = 0, z = 0; nb[i].forEach(j => { x += D[j * 3]; y += D[j * 3 + 1]; z += D[j * 3 + 2]; });
              const k = 1 / nb[i].size; E[i * 3] = 0.5 * D[i * 3] + 0.5 * x * k; E[i * 3 + 1] = 0.5 * D[i * 3 + 1] + 0.5 * y * k; E[i * 3 + 2] = 0.5 * D[i * 3 + 2] + 0.5 * z * k;
            }
            D = E;
          }
          bdir = D;
        } else if (li) { for (let i = 0; i < n * 3; i++) bdir[i] *= bump[Math.floor(i / 3)]; }
        mesh.name = nm; mesh.userData = { pos0: pos, nor0: nor, seg, bump, li, bdir, hasBump: bump.some(b => b > 0) };
        o.parent.remove(o); ves.add(mesh); vessels.push(mesh);
      } else {    // orientation only: translucent heart, faint diaphragm, kidneys
        if (/ventricle|atrium/.test(nm)) { o.material = ghost('#c45a50', 0.32); heartGhosts.push(o); }
        else if (/Diaphragm/.test(nm)) o.material = ghost('#c8a77e', 0.07, { side: THREE.DoubleSide });
        else if (/kidney/.test(nm)) o.material = ghost('#9a4a3c', 0.42);
        else o.material = ghost('#999999', 0.3);
        o.renderOrder = 1;
        if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
        parts.push(o);
      }
    });
    // rupture: blood outside the aorta (lumpy translucent blobs; the pericardial one is a shell around the heart)
    const blob = (seed) => {
      const geo = new THREE.IcosahedronGeometry(1, 6), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { tmp.fromBufferAttribute(p, i); const k = 1 + 0.16 * Math.sin(3 * tmp.x + seed) * Math.sin(4 * tmp.y + 2 * seed) * Math.sin(5 * tmp.z + 1); p.setXYZ(i, tmp.x * k, tmp.y * k, tmp.z * k); }
      geo.deleteAttribute('normal'); return mergeVerts(geo);
    };
    const bmat = () => ghost('#b3171a', 0.55, { emissive: new THREE.Color('#4a0000'), roughness: .35 });
    const mk = (k, geo, at, sc) => { const b = new THREE.Mesh(geo, bmat()); b.position.copy(at); b.scale.set(...sc); b.visible = false; b.renderOrder = 2; v.scene.add(b); bleeds[k] = b; };
    mk('abd', blob(1), toScene(pts.bleed_abd), [0.3, 0.42, 0.28]);
    mk('chest', blob(2), toScene(pts.bleed_chest), [0.3, 0.55, 0.42]);
    bleeds.chest.material.color.set('#9e0f12');
    // pericardial sac: around the heart and up the proximal ascending aorta (where a type A ruptures into it)
    const hs = pts.heart_size, hc = toScene(pts.heart_c), up = segC.asc ? hc.clone().lerp(segC.asc, 0.28) : hc;
    mk('peri', blob(3), up, [hs[0] * S * 0.6, hs[2] * S * 0.72, hs[1] * S * 0.6]);
    // entry tear marker: white disc in a purple ring, always drawn on top
    tear = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.06, 28), new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true }));
    const rim = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.09, 32), new THREE.MeshBasicMaterial({ color: 0x5f3dc4, depthTest: false, transparent: true, side: THREE.DoubleSide }));
    const x1 = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.016), new THREE.MeshBasicMaterial({ color: 0x5f3dc4, depthTest: false, transparent: true }));
    const x2 = x1.clone(); x1.rotation.z = Math.PI / 4; x2.rotation.z = -Math.PI / 4;
    [disc, rim, x1, x2].forEach((o, i) => { o.renderOrder = 10 + i; tear.add(o); });
    tear.visible = false; v.scene.add(tear);
    tip = document.createElement('span'); tip.className = 'a3d-tip'; tip.hidden = true; pinLayer.appendChild(tip);
  }
  function ready() { if (want.c) apply(true); else { paint(performance.now(), true); v.focus(new THREE.Vector3(...VIEW.all), true, { aim: [0, 0, 0], dist: 1 }); } }

  /* ---------- false lumen: a tube along the lit stretch, offset to the outer wall, growing from the entry tear */
  function falseLumen(segs, tearSeg) {
    if (fl) { v.scene.remove(fl); fl.geometry.dispose(); fl = null; }
    const idx = line.map((q, i) => segs.indexOf(q.seg) >= 0 ? i : -1).filter(i => i >= 0);
    if (idx.length < 4) return null;
    const i0 = idx[0], i1 = idx[idx.length - 1], R = 14, n = i1 - i0 + 1;
    let it = tearSeg ? nearestLine(toScene(pts['tear_' + tearSeg] || pts.seg[tearSeg])) : i0;
    it = Math.max(i0, Math.min(i1, it));
    const pos = new Float32Array(n * R * 3), t = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    for (let i = i0; i <= i1; i++) {
      const q = line[i], a = line[Math.max(i - 1, 0)].p, z = line[Math.min(i + 1, line.length - 1)].p;
      t.subVectors(z, a).normalize(); b.crossVectors(t, q.d).normalize();
      const taper = Math.max(0.08, ss(0, 6, Math.min(i - i0, i1 - i))), rr = q.r * FL_RAD * taper;
      c.copy(q.d).multiplyScalar(q.r * FL_OFF).add(q.p);
      for (let j = 0; j < R; j++) {
        const th = j / R * Math.PI * 2, k = ((i - i0) * R + j) * 3;
        pos[k] = c.x + rr * (Math.cos(th) * q.d.x + Math.sin(th) * b.x);
        pos[k + 1] = c.y + rr * (Math.cos(th) * q.d.y + Math.sin(th) * b.y);
        pos[k + 2] = c.z + rr * (Math.cos(th) * q.d.z + Math.sin(th) * b.z);
      }
    }
    // quads ordered by distance from the tear, so a growing draw range "dissects" outward from the entry tear
    const order = []; for (let i = 0; i < n - 1; i++) order.push(i);
    order.sort((x, y) => Math.abs(x + i0 - it) - Math.abs(y + i0 - it));
    const ind = [];
    order.forEach(i => { for (let j = 0; j < R; j++) { const a = i * R + j, b2 = i * R + (j + 1) % R, c2 = a + R, d = b2 + R; ind.push(a, c2, b2, b2, c2, d); } });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(ind); geo.computeVertexNormals(); geo.computeBoundingSphere();
    fl = new THREE.Mesh(geo, phys('#7048e8', { emissive: new THREE.Color('#2b1470'), roughness: .3 }));
    fl.userData = { total: ind.length, i0, i1, it };
    v.scene.add(fl);
    return it;
  }
  function mergeVerts(geo) {                      // weld the icosphere's duplicate vertices, then smooth normals
    const p = geo.attributes.position, map = new Map(), keep = [], idx = [];
    for (let i = 0; i < p.count; i++) {
      const key = p.getX(i).toFixed(4) + ',' + p.getY(i).toFixed(4) + ',' + p.getZ(i).toFixed(4);
      let j = map.get(key); if (j === undefined) { j = keep.length / 3; map.set(key, j); keep.push(p.getX(i), p.getY(i), p.getZ(i)); }
      idx.push(j);
    }
    const out = new THREE.BufferGeometry(), src = geo.index ? geo.index.array : null, ind = [];
    for (let i = 0; i < (src ? src.length : p.count); i++) ind.push(idx[src ? src[i] : i]);
    out.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3)); out.setIndex(ind); out.computeVertexNormals(); geo.dispose();
    return out;
  }
  function nearestLine(p) { let bi = 0, bd = 1e9; line.forEach((q, i) => { const d = q.p.distanceToSquared(p); if (d < bd) { bd = d; bi = i; } }); return bi; }

  /* ---------- apply a case */
  let flT0 = 0;
  function apply(instant) {
    const c = want.c; if (!st.ready || !c) return;
    const now = performance.now();
    // lit weight along the centre line, faded over +-BLEND at the ends of each lit stretch (no hard colour ring)
    const on = c.segs || [], ind = line.map(q => on.indexOf(q.seg) >= 0 ? 1 : 0);
    let a = 0, b = 0, sum = 0;
    line.forEach((q, i) => {
      while (b < line.length && line[b].s - q.s <= BLEND) sum += ind[b++];
      while (q.s - line[a].s > BLEND) sum -= ind[a++];
      litW[i] = sum / (b - a);
    });
    SEGS.forEach(k => { fromB[k] = curB[k] || 0; goalB[k] = (c.bulge || []).indexOf(k) >= 0 ? 1 : 0; });
    bT0 = instant || reduced() ? -1e9 : now;
    // dissection
    const it = c.look === 'flap' ? falseLumen(c.segs, c.tear) : (falseLumen([], null), null);
    flT0 = instant || reduced() ? -1e9 : now;
    if (it != null && c.tear) {
      const q = line[it]; tear.position.copy(q.d).multiplyScalar(q.r * 1.08).add(q.p); tear.visible = true;
    } else tear.visible = false;
    // dissection: the involved wall becomes see-through so the false lumen inside it shows (transparent pass only then)
    vessels.forEach(m => { const tr = !!fl; if (m.material.transparent !== tr) { m.material.transparent = tr; m.material.depthWrite = !tr; m.material.needsUpdate = true; } });
    Object.keys(bleeds).forEach(k => { bleeds[k].visible = c.bleed === k; });
    heartGhosts.forEach(o => { o.material.opacity = c.bleed === 'chest' ? 0.14 : 0.32; });   // the hemothorax must not read as blood on the heart
    // labels (HTML, projected each frame)
    labels.forEach(l => l.el.remove()); labels = [];
    const lbl = (text, at, cls) => { const s = document.createElement('span'); s.className = 'a3d-lbl ' + cls; s.textContent = text; pinLayer.appendChild(s); labels.push({ el: s, at }); };
    if (tear.visible) lbl('entry tear', tear.position.clone(), 'tear');
    if (fl && !c.bleed) {    // "false lumen" well away from the entry tear (toward the far end of the flap), else no label (no overlap); a rupture labels its bleed instead
      const u = fl.userData, far = Math.abs(u.i1 - u.it) >= Math.abs(u.it - u.i0) ? u.i1 : u.i0, q = line[Math.round(u.it + (far - u.it) * 0.65)];
      if (q.p.distanceTo(line[u.it].p) > 0.25) lbl('false lumen', q.d.clone().multiplyScalar(q.r * 1.1).add(q.p), 'fl');
    }
    if (c.bleed && bleeds[c.bleed]) {
      const bl = bleeds[c.bleed], at = bl.position.clone();
      if (c.bleed === 'chest') at.x += bl.scale.x * 0.9;                // lateral edge of the left hemothorax, away from the heart
      if (c.bleed === 'abd') at.x += bl.scale.x * 0.6;
      lbl(BLEED_LBL[c.bleed], at, 'bleed');
    }
    lastCol = '';
    focusCase(instant);
    paint(now, true);
    v.animate();
  }
  function focusCase(instant) {
    const c = want.c, segs = c.segs || [];
    let key = c.focus || c.tear || BLEED_SEG[c.bleed] || (c.bulge || [])[0] || segs[0] || 'all';
    if (!c.focus && c.look === 'flap' && segs.indexOf('arch') >= 0 && segs.indexOf('desc') >= 0) key = 'archOpen';   // A / DeBakey I: show the arch open
    const lit = segs.concat(c.bleed ? [BLEED_SEG[c.bleed]] : []).filter(k => segC[k]);
    if (!lit.length) { v.focus(new THREE.Vector3(...VIEW.all), instant, { aim: [0, 0, 0], dist: 1 }); return; }
    const ys = lit.map(k => segC[k].y), lo = Math.min(...ys), hi = Math.max(...ys);
    const aim = lit.reduce((a, k) => a.add(segC[k]), new THREE.Vector3()).multiplyScalar(1 / lit.length);
    aim.y = (lo + hi) / 2; aim.x *= 0.5; aim.z *= 0.5;
    const dist = Math.max(0.58, Math.min(1, (hi - lo + 2.2) / H * 1.05));
    v.focus(new THREE.Vector3(...(VIEW[key] || VIEW.all)), instant, { aim: aim.toArray(), dist });
  }
  /* ---------- per frame: colours, bulge, false lumen growth, pulses */
  function paint(t, force) {
    const c = want.c, on = c ? c.segs : [], dis = c && c.look === 'flap', anim = v.isAnim(t);
    const pulse = anim ? 0.5 + 0.5 * Math.sin(t / 260) : 0.35, fl8 = want.flash && t < want.flashT ? want.flash : null;
    const key = on.join() + '|' + dis + '|' + want.hover + '|' + fl8 + '|' + (anim ? pulse.toFixed(2) : 's');
    if (!force && key === lastCol) return false;
    lastCol = key;
    const col = new THREE.Color(), lit = new THREE.Color(), base = dis ? DIS : ON;
    vessels.forEach(m => {
      const a = m.geometry.attributes.color, sg = m.userData.seg, li = m.userData.li;
      for (let i = 0; i < a.count; i++) {
        const k = SEGS[sg[i]], w = li ? litW[li[i]] : (on.indexOf(k) >= 0 ? 1 : 0);
        if (k === want.hover || k === fl8) col.copy(HOV);
        else if (w > 0) col.copy(WALL).lerp(lit.copy(base).lerp(ON2, dis ? pulse * 0.25 : pulse * 0.45), w);
        else col.copy(WALL);
        a.setXYZW(i, col.r, col.g, col.b, dis ? 1 - (1 - WALL_A) * w : 1);
      }
      a.needsUpdate = true;
    });
    return true;
  }
  function bulge(t, anim) {
    const k = Math.min(1, (t - bT0) / 800), e = 1 - Math.pow(1 - k, 3);
    let any = false, moving = k < 1;
    SEGS.forEach(s => { const val = (fromB[s] || 0) + ((goalB[s] || 0) - (fromB[s] || 0)) * e; if (val !== curB[s]) any = true; curB[s] = val; });
    const throb = anim && SEGS.some(s => goalB[s] > 0) ? 1 + 0.07 * Math.sin(t / 240) : 1;
    if (!any && !moving && throb === 1 && !bulge.dirty) return false;
    bulge.dirty = throb !== 1;
    vessels.forEach(m => {
      const u = m.userData; if (!u.hasBump) return;
      const p = m.geometry.attributes.position, nrm = m.geometry.attributes.normal, n = p.count;
      let changed = false;
      for (let i = 0; i < n; i++) {
        const s = SEGS[u.seg[i]], w = (u.bump[i] > 0 ? 1 : 0) * (curB[s] || 0) * (BULGE[s] || 0) * throb, i3 = i * 3, bd = u.bdir;
        if (w || p.array[i3] !== u.pos0[i3]) changed = true;
        p.array[i3] = u.pos0[i3] + bd[i3] * w; p.array[i3 + 1] = u.pos0[i3 + 1] + bd[i3 + 1] * w; p.array[i3 + 2] = u.pos0[i3 + 2] + bd[i3 + 2] * w;
      }
      if (!changed) return;
      p.needsUpdate = true;
      m.geometry.computeVertexNormals();
      for (let i = 0; i < n; i++) if (!(u.bump[i] * (curB[SEGS[u.seg[i]]] || 0))) nrm.setXYZ(i, u.nor0[i * 3], u.nor0[i * 3 + 1], u.nor0[i * 3 + 2]);   // keep the file's normals off the bulge
      nrm.needsUpdate = true; m.geometry.computeBoundingSphere();
    });
    return true;
  }
  function frame(_, t, anim) {
    let need = false;
    if (paint(t)) need = true;
    if (bulge(t, anim)) need = true;
    if (fl) {
      const k = Math.min(1, (t - flT0) / 1400), n = Math.floor(fl.userData.total / 3 * (1 - Math.pow(1 - k, 2))) * 3;
      if (fl.geometry.drawRange.count !== n) { fl.geometry.setDrawRange(0, Math.max(n, 6)); need = true; }
    }
    if (tear.visible) { tear.quaternion.copy(v.cam.quaternion); const s = anim ? 1 + 0.18 * Math.sin(t / 220) : 1; tear.scale.setScalar(s); if (anim) need = true; }
    Object.keys(bleeds).forEach(k => {
      const b = bleeds[k]; if (!b.visible) return;
      const o0 = k === 'peri' ? 0.3 : k === 'chest' ? 0.72 : 0.55;
      b.material.opacity = anim ? o0 * (0.75 + 0.25 * Math.sin(t / 300)) : o0; if (anim) need = true;
    });
    return need;
  }
  /* ---------- HTML labels + hover tip, projected after each drawn frame */
  function placeLabels() {
    const w = stage.clientWidth, h = stage.clientHeight;
    labels.forEach(l => {
      tmp.copy(l.at).project(v.cam);
      const x = Math.max(40, Math.min(w - 40, (tmp.x + 1) / 2 * w)), y = Math.max(12, Math.min(h - 12, (1 - tmp.y) / 2 * h));
      l.el.style.left = x.toFixed(1) + 'px'; l.el.style.top = y.toFixed(1) + 'px';
    });
    pinLayer.classList.add('live');
  }
  /* ---------- picking */
  function pick(ndc) {
    ray.setFromCamera(ndc, v.cam);
    const hits = ray.intersectObjects(fl ? vessels.concat([fl]) : vessels, false);
    if (!hits.length) return null;
    const h0 = hits[0];
    if (h0.object === fl) return line[nearestLine(h0.point)].seg;
    return SEGS[h0.object.userData.seg[h0.face.a]];
  }
  function showTip(text, e) {                    // name next to the pointer, kept inside the stage (flips left near the right edge)
    const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    tip.textContent = text; tip.hidden = false;
    const w = tip.offsetWidth, h = tip.offsetHeight, W = stage.clientWidth;
    let left = x + 12; if (left + w > W - 4) left = x - 12 - w; left = Math.max(4, Math.min(W - w - 4, left));
    tip.style.left = left.toFixed(0) + 'px'; tip.style.top = Math.max(4, y - h - 10).toFixed(0) + 'px';
  }
  function tap(_, ndc, e) {
    const k = pick(ndc); if (!k) return;
    flash(k);
    if (LESSON.indexOf(k) < 0) {                  // a branch: name it, no type
      if (names[k] && e) { showTip(names[k], e); clearTimeout(tipT); tipT = setTimeout(() => { tip.hidden = true; }, 1600); }
      return;
    }
    if (opts.onPick) opts.onPick(k);
  }
  function hover(_, ndc, e) {
    const k = pick(ndc);
    stage.style.cursor = k ? 'pointer' : '';
    if (k !== want.hover) { want.hover = k; v.kick(); }
    clearTimeout(tipT);
    if (k && names[k]) showTip(names[k], e); else tip.hidden = true;
  }
  stage.addEventListener('pointerleave', () => { if (tip) tip.hidden = true; if (want.hover) { want.hover = null; stage.style.cursor = ''; v.kick(); } });
  function flash(k) { want.flash = k; want.flashT = performance.now() + 700; v.kick(); setTimeout(() => v.kick(), 720); }

  const api = {
    setCase(c) {
      const n = { segs: (c && c.segs || []).slice(), bulge: (c && c.bulge || []).slice(), look: c && c.look || null, tear: c && c.tear || null, bleed: c && c.bleed || null, focus: c && c.focus || null };
      if (want.c && JSON.stringify(n) === JSON.stringify(want.c)) return api;   // same case: keep the user's view
      want.c = n; apply(false); return api;
    },
    focus(k) {
      if (!st.ready) return api;
      if (!k || k === 'all') v.focus(new THREE.Vector3(...VIEW.all), false, { aim: [0, 0, 0], dist: 1 });
      else if (segC[k]) v.focus(new THREE.Vector3(...(VIEW[k] || VIEW.all)), false, { aim: [segC[k].x * 0.5, segC[k].y, segC[k].z * 0.5], dist: 0.6 });
      return api;
    },
    flash(k) { flash(k); return api; },
    pickAt(x, y) { return st.ready ? pick(new THREE.Vector2(x, y)) : null; },   // tests: NDC -> segment id
    project(k) {                                                                  // tests: segment centre -> stage pixels
      if (!st.ready || !segC[k]) return null; tmp.copy(segC[k]).project(v.cam);
      return [(tmp.x + 1) / 2 * stage.clientWidth, (1 - tmp.y) / 2 * stage.clientHeight];
    },
    state: v.state, destroy: v.destroy, _loop: v._loop
  };
  el.aorta3d = api;
  return api;
}
