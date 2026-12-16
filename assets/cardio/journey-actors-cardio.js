/*!
 * Cardio actors for Journey3D (assets/shock/journey3d.js). ES module: import it before mounting a journey that uses them.
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   import '../../assets/cardio/journey-actors-cardio.js';
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 *
 * ACTORS (params are scene channels; see the DATA FORMAT in journey3d.js)
 *   acsHeart        beating heart with the LAD on the anterior wall and its territory.
 *                   cfg: scale (3), occlusionY (LAD height of the clot, -1 apex .. 1 base)
 *                   params: fill, amp, glow, isch (0 red → 0.5 dusky → 1 grey, downstream territory), reperf (0..1: salvaged
 *                   area pinks up, the core stays grey = scar), flow (LAD distal flow 0..1), clot, stent, vf (0..1 quiver)
 *                   anchors: center, lad, occl, territory, salvage, scar, apex     rail curves: 'lad' (camera flies along the LAD)
 *   coronaryArtery  inside view of a coronary artery with red cells and a lipid-rich plaque.
 *                   cfg: id, radius, cells, path [[x,y,z]...], plaqueAt [x,y,z], plaqueDir, plaqueDepth, plaqueLength
 *                   params: plaque (0..1), stress (cap hot-spot), rupture (0..1 tear), occl (0..1 no flow past the plaque),
 *                   flatten (stent pushes the plaque back), rush (fast reflow), speed, density
 *                   anchors: center, cap, core, lumen, down
 *   plateletClot    platelets in the stream; stick, activate (spiky), aggregate; fibrin mesh; trapped red cells; thrombus mass.
 *                   cfg: artery (coronaryArtery id), count, flowCount
 *                   params: flowPl, stick, act, fibrin, trap, grow (0..1, 1 = occlusive), squash, calm (DAPT: quiet platelets)
 *                   anchors: platelet, fibrin, mass
 *   pciKit          guidewire, balloon with markers, stent (strut mesh).  params: wire, balloon (travel), inflate, stent, expand
 *                   anchors: wire, balloon, stent
 *   daptPills       aspirin + P2Y12 inhibitor tablets dissolving into the stream.  params: show, dissolve.  anchors: aspirin, p2y12
 *   myoWall         cutaway wedge of the LV wall: necrosis wavefront (endocardium → epicardium), troponin leak, minute counter.
 *                   params: isch, necro (0..1 of wall thickness), trop (leak rate 0..1), minutes
 *                   anchors: center, endo, epi, front, trop, lad
 */
import * as THREE from 'three';
import { Journey } from '../shock/journey3d.js';

const { BaseActor, registerActor } = Journey;
const { CurveTable, GlowPoints, rng, heartShape, blobShape, deformSphere, smoothSeams, fibreTexture, canvasTex, texClone, randDir, clamp, lerp, smooth, V3 } = Journey.helpers;
const TAU = Math.PI * 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* merge many indexed/non-indexed BufferGeometries (position + normal [+ uv]) into one */
function mergeGeos(list) {
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), idx = new Uint32Array(ni);
  let ov = 0, oi = 0;
  for (const g of list) {
    const p = g.attributes.position, n = g.attributes.normal;
    pos.set(p.array, ov * 3); nor.set(n.array, ov * 3);
    if (g.index) { const a = g.index.array; for (let k = 0; k < a.length; k++) idx[oi + k] = a[k] + ov; oi += a.length; }
    else { for (let k = 0; k < p.count; k++) idx[oi + k] = ov + k; oi += p.count; }
    ov += p.count; g.dispose();
  }
  const m = new THREE.BufferGeometry();
  m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  m.setIndex(new THREE.BufferAttribute(idx, 1));
  return m;
}
/* cylinder strut from a to b */
const _up = new THREE.Vector3(0, 1, 0);
function strut(a, b, r, seg = 6) {
  const d = new THREE.Vector3().subVectors(b, a), L = d.length();
  const g = new THREE.CylinderGeometry(r, r, L, seg, 1, false);
  const q = new THREE.Quaternion().setFromUnitVectors(_up, d.normalize());
  const m = new THREE.Matrix4().compose(new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
  g.applyMatrix4(m); g.deleteAttribute('uv'); return g;
}
/* taper the far end of a TubeGeometry to a point (vessels fade into the muscle instead of ending as cut pipes) */
function taperTube(g, curve, from = 0.82) {
  const p = g.attributes.position, T = g.parameters.tubularSegments, R = g.parameters.radialSegments, c = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= T; i++) {
    const f = i / T; if (f < from) continue;
    const k = Math.max(0.05, 1 - smooth((f - from) / (1 - from)) * 0.95); curve.getPointAt(f, c);
    for (let j = 0; j <= R; j++) { const n = i * (R + 1) + j; v.fromBufferAttribute(p, n).sub(c).multiplyScalar(k).add(c); p.setXYZ(n, v.x, v.y, v.z); }
  }
  p.needsUpdate = true; return g;
}
function frameQuat(ex, ey, ez, out = new THREE.Quaternion()) { return out.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ex, ey, ez)); }

/* ============================================================ acsHeart */
class AcsHeart extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { fill: 1, amp: 1, glow: 1, isch: 0, reperf: 0, flow: 1, clot: 0, stent: 0, vf: 0 });
    const S = ctx.shared, sc = cfg.scale || 3, yOcc = this.yOcc = cfg.occlusionY ?? 0.42;
    this.group.scale.setScalar(sc);
    const muscleTex = fibreTexture(4); muscleTex.repeat.set(3, 2);
    this.tu = { uIsch: { value: 0 }, uReperf: { value: 0 }, uYOcc: { value: yOcc } };
    const m = this.muscle = new THREE.MeshPhysicalMaterial({ color: '#8a1220', roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.18, sheen: 0.7, sheenColor: new THREE.Color('#ff7080'), sheenRoughness: 0.4, emissive: new THREE.Color('#3a0510'), emissiveIntensity: 1, bumpMap: muscleTex, bumpScale: 2.2, envMapIntensity: 1 });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.tu);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aTerr; attribute float aY; varying float vTerr; varying float vY;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTerr = aTerr; vY = aY;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uIsch, uReperf, uYOcc; varying float vTerr; varying float vY;')
        .replace('#include <color_fragment>', `#include <color_fragment>
float down = 1.0 - smoothstep(uYOcc - 0.14, uYOcc + 0.02, vY);
float terr = vTerr * down;
float core = smoothstep(0.55, 0.9, vTerr) * (1.0 - smoothstep(uYOcc - 0.62, uYOcc - 0.2, vY));
float tS = terr * uIsch * mix(1.0, core, uReperf);
vec3 dusky = vec3(0.08, 0.025, 0.2), grey = vec3(0.5, 0.52, 0.62);
diffuseColor.rgb = tS < 0.5 ? mix(diffuseColor.rgb, dusky, tS * 2.0) : mix(dusky, grey, tS * 2.0 - 1.0);
float salv = terr * uReperf * (1.0 - core) * uIsch;`)
        .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
material.sheenColor *= 1.0 - 0.9 * smoothstep(0.0, 0.5, tS);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance *= 1.0 - 0.9 * smoothstep(0.0, 0.5, tS);
totalEmissiveRadiance += vec3(0.05, 0.02, 0.12) * smoothstep(0.1, 0.5, tS) * (1.0 - smoothstep(0.5, 0.8, tS));
totalEmissiveRadiance += vec3(0.11, 0.12, 0.17) * smoothstep(0.5, 0.95, tS);
totalEmissiveRadiance += vec3(0.55, 0.08, 0.14) * salv * 0.55;`);
    };
    m.customProgramCacheKey = () => 'acs-heart-muscle';
    this.atriumMat = new THREE.MeshPhysicalMaterial({ color: '#6e0f22', roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.2, sheen: 0.7, sheenColor: new THREE.Color('#ff7080'), sheenRoughness: 0.4, emissive: new THREE.Color('#3a0510'), bumpMap: muscleTex, bumpScale: 2.2 });
    const heart = this.heart = new THREE.Group(); heart.rotation.set(0.08, -0.3, 0.04); this.group.add(heart);
    const pivot = new THREE.Group(); pivot.position.set(0, 0.95, 0); pivot.rotation.set(0.15, 0, 0.42); heart.add(pivot);
    // ventricles with territory attributes (computed on the unit sphere before deforming)
    const sg = new THREE.SphereGeometry(1, 112, 84), sp = sg.attributes.position;
    const aT = new Float32Array(sp.count), aY = new Float32Array(sp.count);
    for (let i = 0; i < sp.count; i++) {
      const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i), phi = Math.atan2(z, x);
      const dphi = wrapA(phi - (1.25 + 0.32 * y) + 0.22);   // centred a little toward the LV side
      const w = Math.exp(-(dphi * dphi) / (0.7 * 0.7)), apex = smooth((-0.6 - y) / 0.28);
      aT[i] = Math.max(w, apex); aY[i] = y;
    }
    sg.setAttribute('aTerr', new THREE.BufferAttribute(aT, 1)); sg.setAttribute('aY', new THREE.BufferAttribute(aY, 1));
    const vent = this.vent = new THREE.Mesh(deformSphere(sg, heartShape), m);
    vent.position.set(0, -0.95, 0); pivot.add(vent); this.vs = 1.12; vent.scale.setScalar(this.vs);
    this.atria = new THREE.Group(); heart.add(this.atria);
    const addBlob = (pos, s, seed) => { const b = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 48, 36), blobShape(seed, s[0], s[1], s[2])), this.atriumMat); b.position.fromArray(pos); this.atria.add(b); return b; };
    addBlob([-0.72, 1.0, 0.0], [0.62, 0.52, 0.6], 1.3);
    addBlob([0.42, 1.12, -0.45], [0.58, 0.44, 0.55], 2.1);
    addBlob([-0.52, 1.1, 0.5], [0.36, 0.2, 0.26], 3.7).rotation.set(0.3, 0.4, 0.4);
    addBlob([0.7, 1.05, 0.28], [0.32, 0.17, 0.22], 4.9).rotation.set(-0.2, -0.5, -0.5);
    // great vessels
    const tube = (pts, r, mat, seg = 80) => { const c = new THREE.CatmullRomCurve3(pts.map(V3)); const t = new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, 24, false), mat); heart.add(t); return t; };
    const aortaMat = new THREE.MeshPhysicalMaterial({ color: '#b0141f', emissive: '#300408', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15, sheen: 0.35, sheenColor: new THREE.Color('#ff4a5a') });
    tube([[-0.1, 0.8, 0.12], [-0.22, 1.7, 0.18], [-0.1, 2.4, -0.05], [0.35, 2.5, -0.5], [0.6, 2.0, -0.95], [0.5, 1.0, -1.3], [0.42, -0.9, -1.35]], 0.28, aortaMat, 120);
    [[[-0.02, 2.45, -0.1], [-0.1, 3.2, -0.05]], [[0.25, 2.6, -0.3], [0.28, 3.3, -0.35]], [[0.5, 2.5, -0.55], [0.65, 3.2, -0.6]]].forEach((p) => tube([p[0], [lerp(p[0][0], p[1][0], 0.5), lerp(p[0][1], p[1][1], 0.5), p[0][2]], p[1]], 0.12, aortaMat, 20));
    const blueMat = new THREE.MeshPhysicalMaterial({ color: '#2a2e7a', emissive: '#06082a', roughness: 0.3, clearcoat: 1, sheen: 0.4, sheenColor: new THREE.Color('#5060c0'), envMapIntensity: 0.5 });
    tube([[0.2, 0.75, 0.5], [0.28, 1.45, 0.45], [0.32, 1.8, 0.12], [0.8, 1.85, -0.4], [1.25, 1.8, -0.7]], 0.24, blueMat);
    tube([[-0.78, 1.0, -0.1], [-0.82, 1.9, -0.15], [-0.85, 2.9, -0.2]], 0.22, blueMat, 40);
    tube([[-0.62, -0.2, -0.3], [-0.66, -0.9, -0.35], [-0.7, -1.8, -0.4]], 0.22, blueMat, 30);
    // coronary arteries
    const corA = this.corA = new THREE.MeshPhysicalMaterial({ color: '#d0202e', emissive: '#ff1a2a', emissiveIntensity: 0.6, roughness: 0.22, clearcoat: 1 });
    const corD = this.corD = corA.clone();
    const corV = new THREE.MeshPhysicalMaterial({ color: '#4050c8', emissive: '#2030a0', emissiveIntensity: 0.35, roughness: 0.3, clearcoat: 1 });
    const phiL = (y) => 1.25 + 0.32 * y;
    const surf = this.surf = (phi, y, lift = 1.015) => { const r = Math.sqrt(Math.max(0, 1 - y * y)); return heartShape(new THREE.Vector3(Math.cos(phi) * r, y, Math.sin(phi) * r), new THREE.Vector3()).multiplyScalar(lift); };
    const line = (fn, y0, y1, n, lift = 1.015) => { const pts = []; for (let i = 0; i <= n; i++) { const y = lerp(y0, y1, i / n); pts.push(surf(fn(y, i / n), y, lift)); } return new THREE.CatmullRomCurve3(pts); };
    const cor = (curve, r, mat, seg = 60) => { const t = new THREE.Mesh(taperTube(new THREE.TubeGeometry(curve, seg, r, 10, false), curve), mat); vent.add(t); return t; };
    // LAD: proximal (bright) and distal (dims when occluded) + clot bead at yOcc
    this.ladProx = line(phiL, 0.86, yOcc, 8); cor(this.ladProx, 0.05, corA, 40);
    this.ladDist = line(phiL, yOcc, -0.95, 16); cor(this.ladDist, 0.046, corD, 90);
    cor(line((y, f) => lerp(1.15, 0.35, f), 0.45, -0.35, 10), 0.03, corA); // diagonal 1 (before the clot)
    cor(line((y, f) => lerp(1.12, 0.42, f), 0.12, -0.7, 10), 0.026, corD); // diagonal 2 (after)
    cor(line((y, f) => lerp(1.42, 1.62, f), 0.2, -0.75, 10), 0.022, corD); // septal side twig
    cor(line((y) => 1.35 + 0.32 * y, 0.75, -0.6, 12), 0.028, corV); // great cardiac vein
    const ring = (y, a0, a1, r, mat, lift) => { const pts = []; for (let i = 0; i <= 16; i++) pts.push(surf(lerp(a0, a1, i / 16), y, lift)); cor(new THREE.CatmullRomCurve3(pts), r, mat, 64); };
    ring(0.74, 1.2, -1.6, 0.04, corA, 1.02); ring(0.72, 1.45, 3.7, 0.042, corA, 1.02);
    cor(line((y, f) => lerp(2.3, 2.0, f), 0.7, -0.5, 10), 0.026, corA);
    cor(line((y, f) => lerp(-0.3, 0.1, f), 0.72, -0.55, 10), 0.026, corA);
    // clot bead + stent at the occlusion
    const oP = surf(phiL(yOcc), yOcc, 1.03), oT = this.ladDist.getTangentAt(0);
    this.clotMesh = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 24, 18), blobShape(3.3, 0.085, 0.07, 0.07, 0.15)),
      new THREE.MeshPhysicalMaterial({ color: '#3a0408', emissive: '#ff2010', emissiveIntensity: 0.25, roughness: 0.3, clearcoat: 1 }));
    this.clotMesh.position.copy(oP); vent.add(this.clotMesh);
    this.clotGlow = new GlowPoints(1, ctx, { color: '#ffb02a', size: 0.5 }); this.clotGlow.setPos(0, oP); this.clotGlow.commit(1); vent.add(this.clotGlow.points);
    const stentGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.26, 14, 5, true);
    this.stentMesh = new THREE.Mesh(stentGeo, new THREE.MeshStandardMaterial({ color: '#dfe6ee', metalness: 1, roughness: 0.2, wireframe: true, emissive: '#6c7c90', emissiveIntensity: 0.6 }));
    this.stentMesh.position.copy(surf(phiL(yOcc - 0.03), yOcc - 0.03, 1.02)); this.stentMesh.quaternion.setFromUnitVectors(_up, oT.clone().normalize()); vent.add(this.stentMesh);
    // flow glints along the LAD
    this.ladAll = line(phiL, 0.86, -0.95, 24, 1.03);
    this.gl = new GlowPoints(46, ctx, { color: '#ff6a50', size: 0.09 }); vent.add(this.gl.points);
    this.glU = new Float32Array(46).map((_, i) => i / 46);
    this.uOcc = (0.86 - yOcc) / (0.86 + 0.95);
    // camera rail: above the LAD (pos) and the LAD itself (look), in group space at rest size
    this.group.updateMatrixWorld(true);
    const toGroup = (v) => this.group.worldToLocal(vent.localToWorld(v));
    const camPts = [], lookPts = [];
    const nrm = (phi, y, o) => { const e = 0.01, a0 = surf(phi, y), dy = surf(phi, y + e).sub(surf(phi, y - e)), dp = surf(phi + e, y).sub(surf(phi - e, y)); o.crossVectors(dp, dy).normalize(); if (o.dot(a0) < 0) o.negate(); return o; };
    const nv = new THREE.Vector3();
    for (let i = 0; i <= 20; i++) {
      const f = i / 20, y = lerp(0.6, -0.62, f), h = lerp(1.25, 0.72, smooth(f));
      camPts.push(toGroup(surf(phiL(y) - 0.12, y, 1.0).addScaledVector(nrm(phiL(y) - 0.12, y, nv), h)));
      lookPts.push(toGroup(surf(phiL(y), y, 1.0)));
    }
    this.railCam = new CurveTable(new THREE.CatmullRomCurve3(camPts, false, 'centripetal'), 200);
    this.railLk = new CurveTable(new THREE.CatmullRomCurve3(lookPts, false, 'centripetal'), 200);
    // anchors (group space)
    this._t = new THREE.Vector3();
    const va = (fn) => () => { this.group.updateMatrixWorld(true); return this.group.worldToLocal(vent.localToWorld(fn(this._t))); };
    this.anchors.center = new THREE.Vector3(0, 0.6, 0);
    this.anchors.lad = va((o) => o.copy(surf(phiL(0.12), 0.12, 1.04)));
    this.anchors.occl = va((o) => o.copy(oP).multiplyScalar(1.04));
    this.anchors.territory = va((o) => o.copy(surf(phiL(-0.2) - 0.4, -0.2, 1.0)));
    this.anchors.scar = va((o) => o.copy(surf(phiL(-0.35) - 0.2, -0.35, 1.0)));
    this.anchors.salvage = va((o) => o.copy(surf(phiL(0.22) - 0.75, 0.22, 1.0)));
    this.anchors.apex = va((o) => o.set(0.0, -1.2, 0.1));
  }
  rail() { return this.railCam; }
  railLook() { return this.railLk; }
  update(dt, ctx) {
    const p = this.p, ph = ctx.beat.phase, vf = p.vf, t = ctx.time;
    const c = smooth(ph / 0.1) * (1 - smooth((ph - 0.2) / 0.25)) * (1 - vf);
    const ca = smooth((ph - 0.78) / 0.08) * (1 - smooth((ph - 0.88) / 0.1)) * (1 - vf);
    const k = 0.12 * p.amp * c, fv = p.fill * this.vs;
    const j = vf * 0.018, jx = j * (Math.sin(t * 41) + Math.sin(t * 27.3 + 1)), jy = j * (Math.sin(t * 33.7 + 2) + Math.sin(t * 19.1)), jz = j * Math.sin(t * 37.9 + 0.5);
    this.vent.scale.set(fv * (1 - k) + jx, fv * (1 - k * 0.5) + jy, fv * (1 - k) + jz);
    this.vent.rotation.y = -0.06 * c * p.amp + jz * 0.6;
    this.atria.scale.setScalar(0.98 - 0.1 * ca + jy * 0.5);
    this.tu.uIsch.value = p.isch; this.tu.uReperf.value = p.reperf;
    this.muscle.emissiveIntensity = (0.8 + 1.6 * c + 0.8 * vf * (0.5 + 0.5 * Math.sin(t * 30))) * p.glow;
    this.atriumMat.emissiveIntensity = (0.8 + 1.2 * ca) * p.glow;
    this.corA.emissiveIntensity = (0.45 + 1.0 * c) * p.glow;
    const fl = p.flow;
    this.corD.color.set('#d0202e').lerp(_c1.set('#3a1620'), 1 - fl);
    this.corD.emissiveIntensity = (0.05 + (0.4 + 1.0 * c) * fl) * p.glow;
    this.clotMesh.visible = p.clot > 0.02; this.clotMesh.scale.setScalar(Math.max(0.01, p.clot));
    this.clotGlow.alpha[0] = 0.55 * p.clot * (0.75 + 0.25 * Math.sin(t * 3)); this.clotGlow.commit(1);
    this.stentMesh.visible = p.stent > 0.02; this.stentMesh.scale.set(p.stent, 1, p.stent);
    // glints: proximal always, distal only with flow
    const P = this._t; let n = 0;
    for (let i = 0; i < this.glU.length; i++) {
      this.glU[i] = (this.glU[i] + dt * (0.16 + 0.12 * c)) % 1; const u = this.glU[i];
      let a = 0.85;
      if (u > this.uOcc) a *= fl * (u - this.uOcc < 0.02 ? 1 : 1);
      if (a < 0.02) continue;
      this.ladAll.getPointAt(u, P); this.gl.setPos(n, P); this.gl.alpha[n] = a * (0.6 + 0.4 * Math.sin(i * 1.7 + t * 2)); this.gl.size[n] = 0.08 + 0.04 * hash(i); n++;
    }
    this.gl.commit(n);
  }
}
registerActor('acsHeart', (c, x) => new AcsHeart(c, x));

/* ============================================================ coronaryArtery */
class CoronaryArtery extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { plaque: 1, stress: 0, rupture: 0, occl: 0, flatten: 0, rush: 0, speed: 11, density: 1, glow: 1 });
    const R = this.R = cfg.radius || 2, S = ctx.shared;
    const curve = new THREE.CatmullRomCurve3(cfg.path.map(V3), false, 'centripetal');
    const T = this.T = new CurveTable(curve, 600), L = this.L = T.length;
    // plaque location
    const target = V3(cfg.plaqueAt || [0, 0, 0]); let best = 1e9, bi = 0;
    for (let i = 0; i <= T.n; i++) { const d = T.P[i].distanceTo(target); if (d < best) { best = d; bi = i; } }
    const uP = this.uP = bi / T.n;
    const P0 = this.P0 = T.sample(uP, new THREE.Vector3()), tan = this.tan = new THREE.Vector3(); T.sample(uP, null, null, null, tan); tan.normalize();
    const dp = V3(cfg.plaqueDir || [0, -1, 0]); dp.addScaledVector(tan, -dp.dot(tan)).normalize();
    this.dirP = dp; this.up = dp.clone().negate(); this.side = new THREE.Vector3().crossVectors(tan, this.up).normalize();
    const d = this.d = cfg.plaqueDepth ?? R * 1.1, wL = this.wL = cfg.plaqueLength || 3.2;
    // wall geometry + plaque attributes
    const geo = new THREE.TubeGeometry(curve, 420, R, 72, false);
    const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv, n = pos.count;
    const aB = new Float32Array(n), aPl = new Float32Array(n), aAl = new Float32Array(n), aAn = new Float32Array(n);
    const disp = new Float32Array(pos.array.length), nv = new THREE.Vector3(), upv = this.up;
    for (let i = 0; i < n; i++) {
      nv.fromBufferAttribute(nor, i);
      const along = (uv.getX(i) - uP) * L;
      const ang = Math.acos(clamp(nv.dot(dp), -1, 1)) * (nv.dot(this.side) >= 0 ? 1 : -1);
      const prof = Math.exp(-Math.pow(Math.abs(along) / wL, 2.2)) * Math.exp(-Math.pow(Math.abs(ang) / 1.3, 2.4));
      const b = d * prof * (1 + 0.05 * Math.sin(along * 2.7 + ang * 4.1));
      aB[i] = b; aPl[i] = prof; aAl[i] = along; aAn[i] = ang;
      // the plaque lifts the wall toward the lumen (a mound on the floor of the artery)
      disp[i * 3] = pos.getX(i) + upv.x * b; disp[i * 3 + 1] = pos.getY(i) + upv.y * b; disp[i * 3 + 2] = pos.getZ(i) + upv.z * b;
    }
    // normals of the displaced surface by finite differences on the (length x around) grid, wrapping around the seam
    const RS = geo.parameters.radialSegments, TS = geo.parameters.tubularSegments, n2a = new Float32Array(n * 3);
    const at = (i, j, o) => { const k = (i * (RS + 1) + j) * 3; return o.set(disp[k], disp[k + 1], disp[k + 2]); };
    const pa = new THREE.Vector3(), pb = new THREE.Vector3(), pc = new THREE.Vector3(), pd = new THREE.Vector3(), du = new THREE.Vector3(), dv = new THREE.Vector3(), nn = new THREE.Vector3();
    for (let i = 0; i <= TS; i++) for (let j = 0; j <= RS; j++) {
      const jj = j % RS;
      at(Math.min(TS, i + 1), jj, pa); at(Math.max(0, i - 1), jj, pb); at(i, (jj + 1) % RS, pc); at(i, (jj - 1 + RS) % RS, pd);
      du.subVectors(pa, pb); dv.subVectors(pc, pd); nn.crossVectors(du, dv).normalize();
      const k = i * (RS + 1) + j;
      n2a[k * 3] = nn.x; n2a[k * 3 + 1] = nn.y; n2a[k * 3 + 2] = nn.z;
    }
    // one global orientation: match the analytic (outward) normals away from the plaque
    let sgn = 0; for (let k = 0; k < n; k += 7) if (aPl[k] < 0.01) sgn += n2a[k * 3] * nor.getX(k) + n2a[k * 3 + 1] * nor.getY(k) + n2a[k * 3 + 2] * nor.getZ(k);
    if (sgn < 0) for (let k = 0; k < n2a.length; k++) n2a[k] = -n2a[k];
    const n2 = new THREE.BufferAttribute(n2a, 3);
    geo.setAttribute('aN2', n2); geo.setAttribute('aB', new THREE.BufferAttribute(aB, 1)); geo.setAttribute('aPl', new THREE.BufferAttribute(aPl, 1));
    geo.setAttribute('aAl', new THREE.BufferAttribute(aAl, 1)); geo.setAttribute('aAn', new THREE.BufferAttribute(aAn, 1));
    const u = this.u = { uUp: { value: this.up.clone() }, uPlaqueG: { value: 1 }, uPlaqueC: { value: 1 }, uRupt: { value: 0 }, uStress: { value: 0 }, uTime: { value: 0 }, uPulse: { value: 0 } };
    const mat = this.mat = new THREE.MeshPhysicalMaterial({ color: '#9c0f1c', roughness: 0.36, clearcoat: 0.8, clearcoatRoughness: 0.28, sheen: 0.35, sheenColor: new THREE.Color('#ff4a5a'), sheenRoughness: 0.45, emissive: '#22030a', emissiveIntensity: 1, side: THREE.DoubleSide, bumpMap: texClone(S.wallBump, Math.round(L / 6), 4), bumpScale: 1.3, envMapIntensity: 0.6 });
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 aN2; attribute float aB, aPl, aAl, aAn; uniform float uPlaqueG, uPulse; uniform vec3 uUp; varying float vPl, vAl, vAn;`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(mix(normal, aN2, clamp(uPlaqueG, 0.0, 1.0)));\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3( tangent.xyz );\n#endif')
        .replace('#include <begin_vertex>', `vec3 transformed = position * (1.0 + uPulse) + uUp * aB * uPlaqueG;
vPl = aPl; vAl = aAl; vAn = aAn;`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
uniform float uPlaqueC, uRupt, uStress, uTime; varying float vPl, vAl, vAn;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
float pl = smoothstep(0.1, 0.6, vPl) * uPlaqueC;
// thin whitish fibrous cap; the yellow lipid core shows through where the cap is thinnest (summit)
vec3 capC = mix(vec3(0.62, 0.36, 0.26), vec3(0.8, 0.62, 0.42), smoothstep(0.35, 0.7, vPl));
capC = mix(capC, vec3(0.85, 0.6, 0.12), smoothstep(0.72, 0.98, vPl) * (0.75 + 0.25 * sin(vAl * 2.3 + vAn * 3.1)));
diffuseColor.rgb = mix(diffuseColor.rgb, capC, pl);
vec2 dd = vec2(vAl / 1.7, vAn / 0.55);
float an = atan(dd.y, dd.x);
float rag = 1.0 + 0.28 * sin(an * 5.0 + 1.3) + 0.12 * sin(an * 11.0 + 0.4);
float hd = length(dd) / rag;
float rip = (1.0 - smoothstep(uRupt * 0.92, uRupt, hd)) * step(0.001, uRupt) * uPlaqueC;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.38, 0.04), rip);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(0.4, 0.24, 0.04) * smoothstep(0.7, 1.0, vPl) * uPlaqueC * 0.12;
totalEmissiveRadiance += vec3(1.0, 0.55, 0.12) * rip * (0.8 + 0.2 * sin(uTime * 5.0 + vAl * 3.0));
if (uRupt > 0.001) totalEmissiveRadiance += vec3(1.0, 0.3, 0.08) * exp(-pow((hd - uRupt) / 0.07, 2.0)) * 1.3 * uPlaqueC;
totalEmissiveRadiance += vec3(1.0, 0.85, 0.55) * uStress * exp(-hd * hd / 0.12) * (0.6 + 0.4 * sin(uTime * 14.0));`);
    };
    mat.customProgramCacheKey = () => 'acs-coronary-wall';
    this.wall = new THREE.Mesh(geo, mat); this.group.add(this.wall);
    // red cells
    const N = this.N = cfg.cells || 520, r = rng(11);
    this.cells = new THREE.InstancedMesh(S.rbcGeo, S.rbcMat, N); this.cells.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.cells.frustumCulled = false;
    this.cu = new Float32Array(N); this.crf = new Float32Array(N); this.cth = new Float32Array(N); this.csf = new Float32Array(N); this.csc = new Float32Array(N); this.cang = new Float32Array(N); this.cspin = new Float32Array(N); this.cax = []; this.ch = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      this.cu[i] = 0.04 + 0.92 * r(); this.crf[i] = Math.sqrt(lerp(0.12, 1, r())); this.cth[i] = r() * TAU; this.csf[i] = (1.15 - 0.5 * this.crf[i] ** 2) * (0.9 + 0.2 * r());
      this.csc[i] = 0.46 + 0.14 * r(); this.cang[i] = r() * TAU; this.cspin[i] = (r() - 0.5) * 3; this.cax.push(randDir(r)); this.ch[i] = r();
      this.cells.setColorAt(i, _c1.setHSL(0.995 + (r() - 0.5) * 0.02, 0.88, 0.3 + r() * 0.1));
    }
    this.group.add(this.cells);
    this.motes = new GlowPoints(160, ctx, { color: '#ffb0a0', size: 0.14 });
    this.mu = new Float32Array(160).map(() => r()); this.mrf = new Float32Array(160).map(() => Math.sqrt(r()) * 0.9); this.mth = new Float32Array(160).map(() => r() * TAU);
    for (let i = 0; i < 160; i++) { this.motes.size[i] = 0.05 + r() * 0.1; this.motes.alpha[i] = 0.25 + r() * 0.35; }
    this.group.add(this.motes.points);
    this.mode = 0; this.lastOccl = 0;
    // shared lookup for the other lumen actors
    (S.arteries = S.arteries || {})[cfg.id || 'artery'] = this;
    // anchors
    this.summit = P0.clone().addScaledVector(dp, R - d);
    this.anchors.center = P0.clone();
    this.anchors.cap = () => this._a.copy(this.summit).addScaledVector(dp, d * (1 - this.geoPl())).addScaledVector(tan, -0.6).addScaledVector(this.side, 0.9).addScaledVector(this.up, 0.1);
    this.anchors.core = () => this._a.copy(this.summit).addScaledVector(dp, 0.5);
    this.anchors.lumen = () => this._a.copy(P0).addScaledVector(this.up, (R + (R - d * this.geoPl())) / 2 * 0.95).addScaledVector(tan, 1.2);
    this.anchors.down = T.sample(Math.min(1, uP + 0.18), new THREE.Vector3());
    this._a = new THREE.Vector3(); this._P = new THREE.Vector3(); this._N = new THREE.Vector3(); this._B = new THREE.Vector3(); this._o = new THREE.Vector3();
    this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._m = new THREE.Matrix4();
  }
  geoPl() { return this.p.plaque * (1 - 0.88 * this.p.flatten); }
  /* local plaque depth (world units) at arc position u */
  depthAt(u) { const al = (u - this.uP) * this.L; return this.d * this.geoPl() * Math.exp(-Math.pow(Math.abs(al) / this.wL, 2.2)); }
  /* place a particle in the lumen: u along, rf (0..1) radial fraction, th angle -> out (group space), squeezed past the plaque */
  place(u, rf, th, fill, out) {
    const T = this.T, N = this._N, B = this._B, R = this.R * fill;
    T.sample(u, out, N, B);
    const o = this._o.set(0, 0, 0).addScaledVector(N, Math.cos(th) * rf * R).addScaledVector(B, Math.sin(th) * rf * R);
    const dEff = this.depthAt(u) * fill;
    if (dEff > 0.01) {
      const s = o.dot(this.dirP), s2 = -R + (s + R) * (2 * R - dEff) / (2 * R);
      o.addScaledVector(this.dirP, s2 - s);
      const lat = o.dot(this.side); o.addScaledVector(this.side, -lat * (dEff / (2 * R)) * 0.5);
    }
    return out.add(o);
  }
  /* speed factor at u (continuity: faster through the narrowing; nothing moves while occluded) */
  speedAt(u) { const open = (2 * this.R - this.depthAt(u)) / (2 * this.R); return (1 / Math.max(0.4, open)) * (1 - 0.97 * this.p.occl) * (1 + 1.6 * this.p.rush); }
  /* is a particle with hash h at u visible (drained past the clot / refilling front)? */
  visibleAt(u, h) {
    const o = this.p.occl; if (o < 0.002 || u < this.uP + 0.01) return true;
    const span = 1 - this.uP, x = (u - this.uP) / span;
    return this.mode === 1 ? x > o : x < 1 - o;
  }
  /* 0..1 size factor that keeps particles off the camera lens (camera position cached each frame in group space) */
  lens(P) { const c = this._cam; if (!c) return 1; const d = P.distanceTo(c); return smooth((d - 1.0) / 3.2); }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, q = ctx.quality.cells, u = this.u;
    if (p.occl > this.lastOccl + 1e-4) this.mode = 1; else if (p.occl < this.lastOccl - 1e-4) this.mode = 2; this.lastOccl = p.occl;
    const beat = Math.pow(Math.max(0, Math.sin(ctx.beat.phase * TAU)), 4);
    u.uPlaqueG.value = this.geoPl(); u.uPlaqueC.value = p.plaque; u.uRupt.value = p.rupture; u.uStress.value = p.stress; u.uTime.value = t; u.uPulse.value = 0.012 * beat;
    const n = Math.floor(this.N * p.density * q), P = this._P;
    const cam = this._cam = this._cam || new THREE.Vector3();
    if (ctx.camera) { this.group.updateMatrixWorld(); this.group.worldToLocal(cam.copy(ctx.camera.position)); } else cam.set(1e6, 0, 0);
    let k = 0;
    for (let i = 0; i < n; i++) {
      let cu = this.cu[i] + dt * p.speed * (1 + 0.3 * beat) * this.csf[i] * this.speedAt(this.cu[i]) / this.L;
      if (cu > 0.97) cu -= 0.93; this.cu[i] = cu;
      if (!this.visibleAt(cu, this.ch[i])) continue;
      this.cth[i] += dt * 0.15 * this.cspin[i]; this.cang[i] += dt * this.cspin[i] * (1 - 0.9 * p.occl);
      this.place(cu, this.crf[i], this.cth[i], 0.84, P);
      const near = this.lens(P);  if (near < 0.02) continue;
      this._q.setFromAxisAngle(this.cax[i], this.cang[i]); const s = this.csc[i] * near; this._s.set(s, s, s);
      this._m.compose(P, this._q, this._s); this.cells.setMatrixAt(k++, this._m);
    }
    this.cells.count = k; this.cells.instanceMatrix.needsUpdate = true;
    let m = 0;
    for (let i = 0; i < 160; i++) {
      const mu = this.mu[i] = (this.mu[i] + dt * p.speed * 1.1 * this.speedAt(this.mu[i]) / this.L) % 1;
      if (mu < 0.03 || !this.visibleAt(mu, hash(i))) continue;
      this.place(mu, this.mrf[i], this.mth[i], 0.9, P); this.motes.setPos(m, P); this.motes.alpha[m] = 0.25 + 0.35 * hash(i + 3); this.motes.size[m] = 0.05 + 0.1 * hash(i + 7); m++;
    }
    this.motes.commit(m);
  }
}
registerActor('coronaryArtery', (c, x) => new CoronaryArtery(c, x));

/* lumen frame helper for actors that live inside a coronaryArtery */
function arteryOf(self) {
  if (self.art) return self.art;
  const a = self.ctx.shared.arteries && self.ctx.shared.arteries[self.cfg.artery || 'artery'];
  if (!a) return null;
  self.art = a; return a;
}

/* ============================================================ plateletClot */
function plateletGeo() { const g = new THREE.SphereGeometry(1, 22, 14); g.scale(1, 0.34, 1); return g; }
function spikyGeo() {
  const r = rng(77), spikes = []; for (let i = 0; i < 11; i++) spikes.push(randDir(r));
  return deformSphere(new THREE.SphereGeometry(1, 40, 28), (d, out) => {
    let s = 0.78; for (const k of spikes) s += 1.15 * Math.pow(Math.max(0, d.dot(k)), 26);
    return out.copy(d).multiplyScalar(s).multiply(new THREE.Vector3(1, 0.75, 1));
  });
}
class PlateletClot extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { flowPl: 1, stick: 0, act: 0, fibrin: 0, trap: 0, grow: 0, squash: 0, calm: 0 });
    this.nS = cfg.count || 150; this.nF = cfg.flowCount || 46;
    this.built = false; this.tryBuild();
  }
  tryBuild() {
    const A = arteryOf(this); if (!A || this.built) return !!A;
    this.built = true;
    const ctx = this.ctx, S = ctx.shared, r = rng(42), NS = this.nS, NF = this.nF;
    const ex = A.tan, ey = A.up, ez = A.side;
    this.q0 = frameQuat(ex, ey, ez);
    // thrombus mass (unit blob, transformed every frame)
    this.tg = new THREE.Group(); this.tg.quaternion.copy(this.q0); this.group.add(this.tg);
    const blob = deformSphere(new THREE.SphereGeometry(1, 72, 54), (d, out) => {
      const nn = 1 + 0.09 * Math.sin(d.x * 7 + 1) * Math.sin(d.y * 6 + 2) + 0.06 * Math.sin(d.z * 11 - d.x * 5) + 0.04 * Math.sin(d.y * 17 + d.z * 13);
      return out.copy(d).multiplyScalar(nn);
    });
    this.massMat = new THREE.MeshPhysicalMaterial({ color: '#6a0a12', roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.3, sheen: 0.6, sheenColor: new THREE.Color('#ff6a5a'), emissive: '#2a0204', emissiveIntensity: 1, bumpMap: S.wallBump, bumpScale: 2.4 });
    this.mass = new THREE.Mesh(blob, this.massMat); this.tg.add(this.mass);
    // fibrin strands on the blob surface (revealed by uFib)
    const strands = [];
    const fr = rng(9);
    const NFb = 90;
    for (let k = 0; k < NFb; k++) {
      const a = randDir(fr); a.y = Math.abs(a.y) * 0.8 + 0.1; a.normalize();
      const b = a.clone().add(randDir(fr).multiplyScalar(0.7 + 0.5 * fr())).normalize();
      const pts = []; for (let i = 0; i <= 8; i++) { const f = i / 8; const v = a.clone().lerp(b, f).normalize(); pts.push(v.multiplyScalar(1.05 + 0.1 * Math.sin(f * Math.PI) + 0.035 * Math.sin(f * 13 + k))); }
      const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.008 + 0.005 * fr(), 4, false); g.deleteAttribute('uv');
      const kk = new Float32Array(g.attributes.position.count).fill(k / NFb); g.setAttribute('aK', new THREE.BufferAttribute(kk, 1)); strands.push(g);
    }
    const kAttr = []; strands.forEach((g) => kAttr.push(g.attributes.aK.array));
    const fg = mergeGeos(strands.map((g) => { const h = g.clone(); h.deleteAttribute('aK'); return h; }));
    const kk = new Float32Array(fg.attributes.position.count); let o = 0; kAttr.forEach((a) => { kk.set(a, o); o += a.length; });
    fg.setAttribute('aK', new THREE.BufferAttribute(kk, 1));
    this.fu = { uFib: { value: 0 } };
    this.fibMat = new THREE.MeshStandardMaterial({ color: '#fff0c8', emissive: '#ffd896', emissiveIntensity: 0.9, roughness: 0.4 });
    this.fibMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.fu);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK; varying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = aK;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uFib; varying float vK;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vK >= uFib) discard;');
    };
    this.fibMat.customProgramCacheKey = () => 'acs-fibrin';
    this.fib = new THREE.Mesh(fg, this.fibMat); this.tg.add(this.fib);
    // platelets: stuck (discoid -> spiky) + flowing (discoid)
    this.plMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.32, clearcoat: 1, sheen: 0.5, sheenColor: new THREE.Color('#fff0b0'), emissive: '#3a3010', emissiveIntensity: 1 });
    this.actMat = new THREE.MeshPhysicalMaterial({ color: '#fff1c4', roughness: 0.3, clearcoat: 1, emissive: '#ffb640', emissiveIntensity: 0.55 });
    this.disc = new THREE.InstancedMesh(plateletGeo(), this.plMat, NS + NF); this.disc.frustumCulled = false; this.disc.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.spiky = new THREE.InstancedMesh(spikyGeo(), this.actMat, NS); this.spiky.frustumCulled = false; this.spiky.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.disc, this.spiky);
    this.sDir = []; this.sQ = []; this.sSc = new Float32Array(NS); this.sA = new Float32Array(NS);
    for (let i = 0; i < NS; i++) {
      // biased to the upstream face and the top (what the camera sees)
      const d = randDir(r); d.x = -Math.abs(d.x) * (r() < 0.8 ? 1 : -1); d.y = Math.abs(d.y) * 0.9 + 0.15; d.normalize();
      this.sDir.push(d); this.sQ.push(new THREE.Quaternion().setFromAxisAngle(randDir(r), r() * TAU)); this.sSc[i] = 0.19 + 0.06 * r(); this.sA[i] = i / NS * 0.96;
    }
    this.fU = new Float32Array(NF).map(() => r()); this.fRf = new Float32Array(NF).map(() => Math.sqrt(lerp(0.1, 1, r()))); this.fTh = new Float32Array(NF).map(() => r() * TAU);
    this.fAx = []; for (let i = 0; i < NF; i++) this.fAx.push(randDir(r));
    for (let i = 0; i < NS + NF; i++) this.disc.setColorAt(i, _c1.set('#f6e7b6'));
    // calm halo (DAPT)
    this.halo = new GlowPoints(NF, ctx, { color: '#7fd0ff', size: 0.9 }); this.group.add(this.halo.points);
    // trapped red cells
    this.nT = 70; this.trapM = new THREE.InstancedMesh(S.rbcGeo, S.rbcMat, this.nT); this.trapM.frustumCulled = false; this.trapM.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.tDir = []; this.tQ = [];
    for (let i = 0; i < this.nT; i++) { const d = randDir(r); d.x = -Math.abs(d.x); d.y = Math.abs(d.y) + 0.1; d.normalize(); this.tDir.push(d); this.tQ.push(new THREE.Quaternion().setFromAxisAngle(randDir(r), r() * TAU)); this.trapM.setColorAt(i, _c1.setHSL(0.99, 0.8, 0.22 + 0.06 * r())); }
    this.group.add(this.trapM);
    this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this._s = new THREE.Vector3(); this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion();
    this.anchors.platelet = () => this.surfPt(this._w.set(-0.75, 0.45, -0.55).normalize(), 1.05, this._v);
    this.anchors.fibrin = () => this.surfPt(this._w.set(-0.35, 0.92, 0.35).normalize(), 1.1, this._v);
    this.anchors.mass = () => this._v.copy(this.tg.position);
    return true;
  }
  /* thrombus ellipsoid for the current growth */
  shape() {
    const A = this.art, p = this.p, g = clamp(p.grow), R = A.R, K = R / 2, yS = -R + A.d * A.geoPl();
    const base = yS - 0.3 * K, top = yS + g * (R - yS) + 0.45 * K * g;
    let ay = Math.max(0.12 * K, (top - base) / 2), cy = (top + base) / 2;
    const sq = p.squash; if (sq > 0) { const ay2 = ay * (1 - 0.82 * sq); cy = lerp(cy, -R + ay2 * 0.6, sq); ay = ay2; }
    return { ax: (1.0 + 2.6 * g) * K, ay, az: (0.75 + 1.65 * g) * K, cy };
  }
  surfPt(dir, k, out) { this.tg.updateMatrix(); return out.copy(dir).multiplyScalar(k).applyMatrix4(this.tg.matrix); }
  update(dt, ctx) {
    if (!this.tryBuild()) return;
    const A = this.art, p = this.p, t = ctx.time, sh = this.shape();
    this.tg.position.copy(A.P0).addScaledVector(A.up, sh.cy);
    this.tg.scale.set(sh.ax, sh.ay, sh.az); this.tg.updateMatrix();
    const vis = smooth(p.grow / 0.06);
    this.mass.visible = vis > 0.01; this.mass.scale.setScalar(Math.max(0.01, vis));
    this.massMat.emissiveIntensity = 1 + 0.4 * Math.sin(t * 2);
    this.fu.uFib.value = p.fibrin; this.fib.visible = p.fibrin > 0.01 && vis > 0.01;
    const NS = this.nS, NF = this.nF, P = this._v;
    let kd = 0, ks = 0;
    // stuck platelets
    for (let i = 0; i < NS; i++) {
      const a = this.sA[i]; if (p.stick <= a) continue;
      const lp = smooth((p.stick - a) / 0.07);
      this.surfPt(this.sDir[i], 1.0 + 0.04 * hash(i), P);
      if (lp < 1) { this._w.copy(P).addScaledVector(A.tan, -9 * (1 - lp)).addScaledVector(A.up, 1.2 * (1 - lp)); P.lerpVectors(this._w, P, lp); }
      const ai = smooth((p.act - a) / 0.1), s = this.sSc[i] * (1 - 0.6 * p.squash);
      if (ai < 0.98) { this._s.setScalar(s * (1 - ai) + 1e-4); this._m.compose(P, this.sQ[i], this._s); this.disc.setMatrixAt(kd, this._m); this.disc.setColorAt(kd, _c1.set('#f6e7b6')); kd++; }
      if (ai > 0.02) { this._s.setScalar(s * 1.05 * ai); this._q.copy(this.sQ[i]).multiply(_qSpin.setFromAxisAngle(_up, t * 0.4 + i)); this._m.compose(P, this._q, this._s); this.spiky.setMatrixAt(ks++, this._m); }
    }
    // flowing platelets
    const nf = Math.floor(NF * p.flowPl), calm = p.calm; let kh = 0;
    _c2.set('#f6e7b6').lerp(_c1.set('#cfe9ff'), calm);
    for (let i = 0; i < nf; i++) {
      const u = this.fU[i] = this.fU[i] + dt * A.p.speed * 0.95 * A.speedAt(this.fU[i]) / A.L; if (u > 0.97) this.fU[i] -= 0.93;
      if (this.fU[i] < 0.04 || !A.visibleAt(this.fU[i], hash(i + 50))) continue;
      A.place(this.fU[i], this.fRf[i], this.fTh[i] + t * 0.1, 0.8, P);
      const near = A.lens(P); if (near < 0.02) continue;
      this._q.setFromAxisAngle(this.fAx[i], t * 1.3 + i); this._s.setScalar(0.2 * near);
      this._m.compose(P, this._q, this._s); this.disc.setMatrixAt(kd, this._m); this.disc.setColorAt(kd, _c2); kd++;
      if (calm > 0.02) { this.halo.setPos(kh, P); this.halo.alpha[kh] = 0.35 * calm; this.halo.size[kh] = 0.9; kh++; }
    }
    this.halo.commit(kh);
    this.disc.count = kd; this.disc.instanceMatrix.needsUpdate = true; if (this.disc.instanceColor) this.disc.instanceColor.needsUpdate = true;
    this.spiky.count = ks; this.spiky.instanceMatrix.needsUpdate = true;
    this.actMat.emissiveIntensity = 0.45 + 0.25 * Math.sin(t * 4);
    // trapped red cells
    let kt = 0; const nt = Math.floor(this.nT * p.trap * vis);
    for (let i = 0; i < nt; i++) { this.surfPt(this.tDir[i], 0.98, P); this._s.setScalar(0.45); this._m.compose(P, this.tQ[i], this._s); this.trapM.setMatrixAt(kt++, this._m); }
    this.trapM.count = kt; this.trapM.instanceMatrix.needsUpdate = true;
  }
}
const _qSpin = new THREE.Quaternion();
registerActor('plateletClot', (c, x) => new PlateletClot(c, x));

/* ============================================================ pciKit */
class PciKit extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { wire: 0, balloon: 0, inflate: 0, stent: 0, expand: 0 });
    this.built = false; this.tryBuild();
  }
  tryBuild() {
    const A = arteryOf(this); if (!A || this.built) return !!A;
    this.built = true; const ctx = this.ctx, K = this.K = A.R / 2;
    // guidewire along the lumen, slightly above the axis
    this.w0 = Math.max(0.02, A.uP - 0.36); this.w1 = Math.min(0.98, A.uP + 0.3);
    const pts = []; const N = this._N = new THREE.Vector3(), B = this._B = new THREE.Vector3();
    for (let i = 0; i <= 60; i++) { const u = lerp(this.w0, this.w1, i / 60); const P = A.T.sample(u, new THREE.Vector3(), N, B); P.addScaledVector(A.up, (0.35 + 0.08 * Math.sin(i * 0.4)) * K).addScaledVector(A.side, 0.1 * K * Math.sin(i * 0.23)); pts.push(P); }
    this.wireCurve = new THREE.CatmullRomCurve3(pts);
    this.wireSeg = 300; this.wireRad = 8;
    const wg = new THREE.TubeGeometry(this.wireCurve, this.wireSeg, 0.06 * K, this.wireRad, false);
    this.wire = new THREE.Mesh(wg, new THREE.MeshPhysicalMaterial({ color: '#e6edf5', metalness: 0.9, roughness: 0.22, clearcoat: 1, emissive: '#405070', emissiveIntensity: 0.5 }));
    this.group.add(this.wire);
    this.tip = new GlowPoints(1, ctx, { color: '#9fe0ff', size: 0.9 }); this.group.add(this.tip.points);
    // balloon (axis = local x)
    const prof = []; const Lb = 5.2 * K;
    for (let i = 0; i <= 40; i++) { const x = -Lb / 2 + Lb * i / 40, e = Math.abs(x) / (Lb / 2); const rr = e < 0.72 ? 1 : lerp(1, 0.08, smooth((e - 0.72) / 0.28)); prof.push(new THREE.Vector2(Math.max(0.05, rr), x)); }
    const bg = new THREE.LatheGeometry(prof, 40); bg.rotateZ(-Math.PI / 2);
    this.balloonMat = new THREE.MeshPhysicalMaterial({ color: '#a8d8ff', roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.5, emissive: '#2a78c0', emissiveIntensity: 0.35, depthWrite: false, side: THREE.DoubleSide });
    this.bG = new THREE.Group(); this.bMesh = new THREE.Mesh(bg, this.balloonMat); this.bG.add(this.bMesh);
    const mk = new THREE.MeshPhysicalMaterial({ color: '#f4f6f8', metalness: 1, roughness: 0.2, emissive: '#8090a8', emissiveIntensity: 0.4 });
    [-1.85, 1.85].forEach((x) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * K, 0.12 * K, 0.22 * K, 16), mk); m.rotation.z = Math.PI / 2; m.position.x = x * K; this.bG.add(m); });
    this.bG.quaternion.copy(frameQuat(A.tan, A.up, A.side)); this.group.add(this.bG);
    // stent struts on a unit cylinder (axis x), radius scaled at runtime
    const parts = [], rings = 10, crowns = 11, Ls = 4.8 * K, amp = Ls / rings * 0.36, rs = 0.022;
    const ringPts = [];
    for (let k = 0; k < rings; k++) {
      const xc = -Ls / 2 + Ls * (k + 0.5) / rings, list = [];
      for (let m = 0; m <= crowns * 2; m++) { const th = m / (crowns * 2) * TAU + (k % 2) * 0.15; list.push(new THREE.Vector3(xc + (m % 2 ? amp : -amp), Math.cos(th), Math.sin(th))); }
      ringPts.push(list);
      for (let m = 0; m < crowns * 2; m++) parts.push(strut(list[m], list[m + 1], rs));
    }
    for (let k = 0; k < rings - 1; k++) for (let m = (k % 2); m < crowns * 2; m += 5) { const a = ringPts[k][m], b = ringPts[k + 1][m]; if (a.x < b.x) parts.push(strut(a, b, rs * 0.8)); }
    const sgeo = mergeGeos(parts);
    this.stentMat = new THREE.MeshPhysicalMaterial({ color: '#dfe5ee', metalness: 1, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.1, emissive: '#56647a', emissiveIntensity: 0.45, envMapIntensity: 1.6 });
    this.sG = new THREE.Group(); this.sMesh = new THREE.Mesh(sgeo, this.stentMat); this.sG.add(this.sMesh);
    this.sG.quaternion.copy(this.bG.quaternion); this.group.add(this.sG);
    this._v = new THREE.Vector3();
    this.anchors.wire = () => this.wireCurve.getPointAt(clamp(lerp(0.08, 0.35, this.p.wire)), this._v);
    this.anchors.balloon = () => this._v.copy(this.bG.position).addScaledVector(A.up, (0.25 + 1.6 * this.p.inflate) * K).addScaledVector(A.tan, -1.5 * K);
    this.anchors.stent = () => this._v.copy(this.sG.position).addScaledVector(A.up, A.R * 0.9 * Math.max(0.3, this.p.expand)).addScaledVector(A.tan, -1.4 * K);
    return true;
  }
  update(dt, ctx) {
    if (!this.tryBuild()) return;
    const A = this.art, p = this.p, t = ctx.time;
    // wire reveal (drawRange on the tube index)
    const wf = clamp(p.wire);
    this.wire.visible = wf > 0.005;
    this.wire.geometry.setDrawRange(0, Math.floor(wf * this.wireSeg) * this.wireRad * 6);
    this.wireCurve.getPointAt(Math.max(0.001, wf), this._v); this.tip.setPos(0, this._v); this.tip.alpha[0] = wf > 0.005 && wf < 0.999 ? 0.9 : 0.35 * (wf > 0.005 ? 1 : 0); this.tip.commit(1);
    // balloon travel + inflation
    const bu = lerp(A.uP - 0.2, A.uP, smooth(p.balloon)), bOn = p.balloon > 0.01 && this.wire.visible;
    this.bG.visible = bOn;
    A.T.sample(bu, this.bG.position); this.bG.position.addScaledVector(A.up, 0.35 * this.K * (1 - p.inflate));
    const rb = lerp(0.2 * this.K, A.R * 0.9, smooth(p.inflate)); this.bMesh.scale.set(1, rb, rb);
    this.balloonMat.opacity = 0.34 + 0.2 * p.inflate;
    // stent: crimped on the balloon, then expanded at the plaque
    this.sG.visible = p.stent > 0.01 && (p.expand > 0.01 || bOn);
    const su = p.expand > 0.01 ? A.uP : bu;
    A.T.sample(su, this.sG.position);
    if (p.expand <= 0.01) this.sG.position.addScaledVector(A.up, 0.35 * this.K * (1 - p.inflate));
    const rs = lerp(0.24 * this.K, A.R * 0.97, smooth(p.expand)); this.sMesh.scale.set(1, rs, rs);
    this.stentMat.emissiveIntensity = 0.4 + 0.15 * Math.sin(t * 2);
  }
}
registerActor('pciKit', (c, x) => new PciKit(c, x));

/* ============================================================ daptPills */
function tabletGeo(R, H) {
  const pts = []; for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + Math.PI * i / 24, rr = R * (0.86 + 0.14 * Math.cos(a)); pts.push(new THREE.Vector2(Math.max(0.001, i === 0 || i === 24 ? 0.001 : rr * Math.pow(Math.cos(a), 0.25)), H / 2 * Math.sin(a))); }
  return new THREE.LatheGeometry(pts, 48);
}
class DaptPills extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { show: 0, dissolve: 0 });
    this.built = false; this.tryBuild();
  }
  tryBuild() {
    const A = arteryOf(this); if (!A || this.built) return !!A;
    this.built = true; const ctx = this.ctx;
    const mk = (col, emi, pos, score) => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(tabletGeo(0.62, 0.3), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.25, sheen: 0.6, sheenColor: new THREE.Color('#ffffff'), emissive: emi, emissiveIntensity: 0.35 }));
      g.add(m);
      if (score) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.05), new THREE.MeshStandardMaterial({ color: '#b8b8b0', roughness: 0.6 })); s.position.y = 0.16; g.add(s); }
      g.position.copy(pos); this.group.add(g); return g;
    };
    const K = A.R / 2, base = A.P0.clone().addScaledVector(A.tan, -7.2 * K);
    this.pA = mk('#f4f3ee', '#8a8a90', base.clone().addScaledVector(A.up, 0.55 * K).addScaledVector(A.side, 0.8 * K), true);
    this.pB = mk('#f0cf5a', '#a07a10', base.clone().addScaledVector(A.tan, 0.8 * K).addScaledVector(A.up, 0.2 * K).addScaledVector(A.side, -0.85 * K), false);
    this.pA.userData.k = this.pB.userData.k = K * 1.35;
    this.home = [this.pA.position.clone(), this.pB.position.clone()];
    this.ptsA = new GlowPoints(130, ctx, { color: '#d8f0ff', size: 0.22 }); this.ptsB = new GlowPoints(130, ctx, { color: '#ffc84a', size: 0.22 });
    this.group.add(this.ptsA.points, this.ptsB.points);
    this.ph = new Float32Array(130).map((_, i) => hash(i + 9));
    this._v = new THREE.Vector3();
    this.anchors.aspirin = () => this._v.copy(this.pA.position).addScaledVector(A.up, 1.1);
    this.anchors.p2y12 = () => this._v.copy(this.pB.position).addScaledVector(A.up, 1.1);
    return true;
  }
  update(dt, ctx) {
    if (!this.tryBuild()) return;
    const A = this.art, p = this.p, t = ctx.time, P = this._v;
    const sh = smooth(p.show), ds = clamp(p.dissolve);
    [this.pA, this.pB].forEach((g, k) => {
      g.position.copy(this.home[k]).addScaledVector(A.tan, -3 * (1 - sh)).addScaledVector(A.up, 0.12 * Math.sin(t * 1.1 + k * 2));
      g.rotation.set(0.5 + 0.3 * Math.sin(t * 0.7 + k), t * 0.45 + k * 2, 0.3 * Math.cos(t * 0.5 + k));
      const s = sh * (1 - 0.85 * ds) * g.userData.k; g.scale.setScalar(Math.max(0.001, s)); g.visible = s > 0.01;
    });
    [[this.ptsA, this.pA], [this.ptsB, this.pB]].forEach(([pts, g], k) => {
      let n = 0;
      if (ds > 0.01 && sh > 0.5) for (let i = 0; i < 130; i++) {
        const s = (this.ph[i] + t * 0.22 + k * 0.5) % 1;
        P.copy(g.position).addScaledVector(A.tan, s * 15).addScaledVector(A.up, Math.sin(i * 2.3) * s * 1.1).addScaledVector(A.side, Math.cos(i * 1.7) * s * 1.2);
        pts.setPos(n, P); pts.alpha[n] = ds * (1 - s) * 0.85; pts.size[n] = 0.12 + 0.18 * hash(i + k * 200); n++;
      }
      pts.commit(n);
    });
  }
}
registerActor('daptPills', (c, x) => new DaptPills(c, x));

/* ============================================================ myoWall */
class MyoWall extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { isch: 0, necro: 0, trop: 0, minutes: 0 });
    const Ri = 9, Th = 3, Z = 3, A0 = 0.5, C = new THREE.Vector3(0, -Ri, 0);
    this.Ri = Ri; this.Th = Th; this.Z = Z; this.A0 = A0; this.C = C;
    const P = (a, h, z) => { const ang = a * A0, rr = Ri + h * Th; return new THREE.Vector3(Math.sin(ang) * rr + C.x, Math.cos(ang) * rr + C.y, z); };
    this.P = P;
    const face = (nA, nB, fn, outward) => {
      const pos = [], dep = [], uvs = [], idx = [];
      for (let j = 0; j <= nB; j++) for (let i = 0; i <= nA; i++) { const r = fn(i / nA, j / nB); pos.push(r.p.x, r.p.y, r.p.z); dep.push(r.h); uvs.push(r.uv[0], r.uv[1]); }
      for (let j = 0; j < nB; j++) for (let i = 0; i < nA; i++) { const a = j * (nA + 1) + i, b = a + 1, c = a + nA + 1, d = c + 1; idx.push(a, b, d, a, d, c); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aDepth', new THREE.Float32BufferAttribute(dep, 1)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
      // make sure normals point outward
      const n0 = new THREE.Vector3().fromBufferAttribute(g.attributes.normal, Math.floor(g.attributes.normal.count / 2)), p0 = new THREE.Vector3().fromBufferAttribute(g.attributes.position, Math.floor(g.attributes.position.count / 2));
      if (n0.dot(outward(p0)) < 0) { const ix = g.index.array; for (let k = 0; k < ix.length; k += 3) { const tmp = ix[k + 1]; ix[k + 1] = ix[k + 2]; ix[k + 2] = tmp; } g.computeVertexNormals(); }
      return g;
    };
    const radial = (p) => new THREE.Vector3(p.x - C.x, p.y - C.y, 0).normalize();
    const geos = [
      face(64, 28, (a, h) => ({ p: P(a * 2 - 1, h, Z), h, uv: [a * 3, h * 1.2] }), () => new THREE.Vector3(0, 0, 1)),
      face(64, 28, (a, h) => ({ p: P(a * 2 - 1, h, -Z), h, uv: [a * 3, h * 1.2] }), () => new THREE.Vector3(0, 0, -1)),
      face(64, 16, (a, z) => ({ p: P(a * 2 - 1, 1, lerp(-Z, Z, z)), h: 1, uv: [a * 3, z * 2] }), radial),
      face(64, 16, (a, z) => ({ p: P(a * 2 - 1, 0, lerp(-Z, Z, z)), h: 0, uv: [a * 3, z * 2] }), (p) => radial(p).negate()),
      face(28, 16, (h, z) => ({ p: P(-1, h, lerp(-Z, Z, z)), h, uv: [h, z * 2] }), () => new THREE.Vector3(-Math.cos(A0), Math.sin(A0), 0)),
      face(28, 16, (h, z) => ({ p: P(1, h, lerp(-Z, Z, z)), h, uv: [h, z * 2] }), () => new THREE.Vector3(Math.cos(A0), Math.sin(A0), 0))
    ];
    const fib = fibreTexture(12); fib.repeat.set(1, 1);
    this.wu = { uNecro: { value: 0 }, uIsch: { value: 0 }, uTime: { value: 0 } };
    const mat = this.mat = new THREE.MeshPhysicalMaterial({ color: '#8a0f1f', roughness: 0.4, clearcoat: 0.85, clearcoatRoughness: 0.25, sheen: 0.25, sheenColor: new THREE.Color('#c84050'), emissive: '#22030a', emissiveIntensity: 1, bumpMap: fib, bumpScale: 3, envMapIntensity: 0.8 });
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.wu);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aDepth; varying float vDepth; varying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvDepth = aDepth; vOP = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNecro, uIsch, uTime; varying float vDepth; varying vec3 vOP;')
        .replace('#include <color_fragment>', `#include <color_fragment>
float front = uNecro * 1.08 - 0.04 + 0.045 * (sin(vOP.x * 1.9 + vOP.z * 0.7) + 0.6 * sin(vOP.z * 2.6 - vOP.x * 1.1 + 1.0));
float nec = (1.0 - smoothstep(front - 0.035, front + 0.035, vDepth)) * step(0.005, uNecro);
vec3 dusky = vec3(0.14, 0.035, 0.15), grey = vec3(0.3, 0.29, 0.31);
diffuseColor.rgb = mix(diffuseColor.rgb, dusky, uIsch * 0.85);
diffuseColor.rgb = mix(diffuseColor.rgb, grey, nec);
float band = exp(-pow((vDepth - front) / 0.045, 2.0)) * step(0.005, uNecro) * step(front, 1.02);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance *= 1.0 - 0.7 * nec - 0.4 * uIsch;
totalEmissiveRadiance += vec3(0.05, 0.05, 0.06) * nec;
totalEmissiveRadiance += vec3(1.0, 0.32, 0.12) * band * (0.75 + 0.25 * sin(uTime * 4.0));`);
    };
    mat.customProgramCacheKey = () => 'acs-myo-wall';
    for (const g of geos) this.group.add(new THREE.Mesh(g, mat));
    // epicardial LAD (occluded) + vein, running along z on top
    const top = P(-0.12, 1, 0), topV = P(0.2, 1, 0);
    const lad = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, Z * 2 + 1.4, 24, 1, false), new THREE.MeshPhysicalMaterial({ color: '#5a0d16', roughness: 0.25, clearcoat: 1, emissive: '#200206', sheen: 0.5, sheenColor: new THREE.Color('#ff5060') }));
    lad.rotation.x = Math.PI / 2; lad.position.copy(top).addScaledVector(radial(top), 0.38); this.group.add(lad);
    const vein = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, Z * 2 + 1.2, 20, 1, false), new THREE.MeshPhysicalMaterial({ color: '#2a2e7a', roughness: 0.3, clearcoat: 1, emissive: '#06082a' }));
    vein.rotation.x = Math.PI / 2; vein.position.copy(topV).addScaledVector(radial(topV), 0.28); this.group.add(vein);
    this.ladPos = lad.position.clone();
    // LV cavity blood under the endocardium
    this.blood = new GlowPoints(160, ctx, { color: '#ff3048', size: 0.35 }); this.group.add(this.blood.points);
    const r = rng(31); this.bP = []; for (let i = 0; i < 160; i++) { this.bP.push(new THREE.Vector3((r() - 0.5) * 12, -1.2 - r() * 4.5, (r() - 0.5) * 7)); this.blood.size[i] = r() < 0.1 ? 1.2 + r() * 1.2 : 0.2 + r() * 0.3; this.blood.alpha[i] = this.blood.size[i] > 1 ? 0.05 : 0.55; }
    this.a0 = this.blood.alpha.slice();
    // troponin particles
    this.nTr = 240; this.tr = new GlowPoints(this.nTr, ctx, { color: '#3ff0c8', size: 0.24 }); this.group.add(this.tr.points);
    this.trP = []; this.trV = []; this.trL = new Float32Array(this.nTr).fill(-1); this.trAcc = 0; this.trNext = 0; this.trR = rng(5);
    for (let i = 0; i < this.nTr; i++) { this.trP.push(new THREE.Vector3()); this.trV.push(new THREE.Vector3()); }
    // minute counter (canvas sprite)
    this.cc = document.createElement('canvas'); this.cc.width = 512; this.cc.height = 192;
    this.ctex = new THREE.CanvasTexture(this.cc); this.ctex.colorSpace = THREE.SRGBColorSpace;
    this.counter = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.ctex, transparent: true, depthWrite: false, toneMapped: false, color: '#b8b8b8' }));
    this.counter.scale.set(5.2, 1.95, 1); this.counter.position.set(-5.2, 5.6, 1.5); this.group.add(this.counter);
    this.lastLbl = '';
    this._v = new THREE.Vector3();
    this.anchors.center = new THREE.Vector3(0, 1.2, 0);
    this.anchors.endo = P(0.62, 0.06, Z);
    this.anchors.epi = P(0.55, 1, Z * 0.6);
    this.anchors.front = () => this._v.copy(P(-0.35, clamp(this.p.necro * 1.04 - 0.02, 0.04, 0.98), Z));
    this.anchors.trop = () => this._v.copy(P(-0.05, clamp(this.p.necro * 0.5, 0.15, 0.6), Z + 2.2));
    this.anchors.lad = this.ladPos.clone().add(new THREE.Vector3(0, 0.5, 2));
    this.drawCounter(0);
  }
  drawCounter(min) {
    const m = Math.round(min);
    const lbl = m < 60 ? `${m} min` : (m % 60 < 3 || m % 60 > 57 ? `${Math.round(m / 60)} h` : `${Math.floor(m / 60)} h ${String(Math.round(m % 60 / 5) * 5).padStart(2, '0')}`);
    if (lbl === this.lastLbl) return; this.lastLbl = lbl;
    const g = this.cc.getContext('2d'), W = 512, H = 192;
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(8,4,12,0.72)'; g.strokeStyle = 'rgba(255,209,102,0.85)'; g.lineWidth = 4;
    g.beginPath(); g.roundRect ? g.roundRect(6, 6, W - 12, H - 12, 34) : g.rect(6, 6, W - 12, H - 12); g.fill(); g.stroke();
    // clock icon
    g.strokeStyle = '#ffd166'; g.lineWidth = 9; g.beginPath(); g.arc(92, 96, 50, 0, TAU); g.stroke();
    const a = (m / 60) * TAU - Math.PI / 2; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(92, 96); g.lineTo(92 + Math.cos(a) * 36, 96 + Math.sin(a) * 36); g.stroke();
    g.beginPath(); g.moveTo(92, 96); g.lineTo(92, 66); g.stroke();
    g.fillStyle = '#fff'; g.font = '800 78px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'; g.textBaseline = 'middle'; g.fillText(lbl, 170, 84);
    g.fillStyle = '#ffd9a0'; g.font = '600 30px system-ui, -apple-system, Segoe UI, Roboto, sans-serif'; g.fillText('since occlusion', 172, 146);
    this.ctex.needsUpdate = true;
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time;
    this.wu.uNecro.value = p.necro; this.wu.uIsch.value = p.isch; this.wu.uTime.value = t;
    this.drawCounter(p.minutes);
    const P = this._v;
    for (let i = 0; i < 160; i++) { const b = this.bP[i]; P.set(b.x + Math.sin(t * 0.3 + i) * 0.6 + ((t * 0.8 + i * 0.37) % 12) - 6, b.y + Math.sin(t * 0.5 + i * 2) * 0.2, b.z); P.x = ((P.x + 6) % 12 + 12) % 12 - 6; this.blood.setPos(i, P); }
    this.blood.commit(160);
    // troponin: spawn from the necrotic zone of the front face, drift out toward the viewer and up/down into the blood
    const rr = this.trR;
    if (p.trop > 0.01 && p.necro > 0.02 && dt > 0) {
      this.trAcc += dt * 70 * p.trop;
      while (this.trAcc >= 1) {
        this.trAcc -= 1; const i = this.trNext; this.trNext = (this.trNext + 1) % this.nTr;
        this.trP[i].copy(this.P(rr() * 1.7 - 0.85, rr() * Math.min(1, p.necro) * 0.95, this.Z + 0.05));
        this.trV[i].set((rr() - 0.5) * 0.6, -0.35 - rr() * 0.6, 0.8 + rr() * 1.2);
        this.trL[i] = 0;
      }
    }
    let n = 0;
    for (let i = 0; i < this.nTr; i++) {
      if (this.trL[i] < 0) continue; this.trL[i] += dt; const L = this.trL[i];
      if (L > 4) { this.trL[i] = -1; continue; }
      this.trP[i].addScaledVector(this.trV[i], dt); this.trV[i].y -= dt * 0.25;
      this.tr.setPos(n, this.trP[i]); this.tr.alpha[n] = 0.95 * Math.min(1, L / 0.3) * (1 - smooth((L - 3) / 1)); this.tr.size[n] = 0.16 + 0.12 * hash(i); n++;
    }
    this.tr.commit(n);
    this.counter.material.opacity = 1;
  }
}
registerActor('myoWall', (c, x) => new MyoWall(c, x));

export default { AcsHeart, CoronaryArtery, PlateletClot, PciKit, DaptPills, MyoWall };
